/* Stjernereisen: engelsk, 5. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-5.js. */
{
/* ---------- Skrivemåten i denne filen ----------
   <engelsk> i spørsmål, hint, løsninger og forklaringer blir {en:engelsk}. Tekster, valg og svar som er engelske i seg selv, står uten merke, med sprak: "en".
   Listene går fra lett til vanskelig, og vindu() gir hver grad sitt utsnitt. Skriftlige svar godtas med korte og lange former, britisk og amerikansk (godta()). */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);                       // én ting per linje
const R = t => L(t).map(x => x.split(/\|(?![^[\]]*\])/).map(y => y.trim()));                  // én rad per linje, felt skilt med | (ikke inni [a|b])
const stor = s => s[0].toUpperCase() + s.slice(1), liten = s => s[0].toLowerCase() + s.slice(1);
const e = s => typeof s === "string" ? s.replace(/<([^<>]+)>/g, "{en:$1}") : s, EN = { sprak: "en" };
const dyp = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(dyp) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k === "f" ? k : e(k), k === "f" ? v : dyp(v)])) : x;
const vask = o => { if (o.deler) return { ...o, deler: o.deler.map(vask) }; const { fig, tekst, ...m } = o, ut = dyp(m); if (fig) ut.fig = fig; if (tekst) ut.tekst = tekst; return ut; };
const ferdighet = f => globalThis.ferdighet({ fag: "engelsk", ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
// Et utsnitt av en liste som går fra lett til vanskelig: grad 1 får starten, grad 5 slutten
const vindu = (l, n, min = 10, del = .5) => { const b = Math.min(l.length, Math.max(min, Math.ceil(l.length * del))), k = Math.round((n - 1) / 4 * (l.length - b)); return l.slice(k, k + b); };
const andre = (r, l, ikke, k = 3) => r.trekk([...new Set(l)].filter(x => ![].concat(ikke).includes(x)), k);
const grader = g => (n, r) => r.av(g[n - 1])(r, n);                                            // grader([[lag, lag], …]): en liste med oppgavelagere per grad

/* ---------- Godtatte skrivemåter ---------- */
const KORT = Object.entries({ "I am": "I'm", "you are": "you're", "we are": "we're", "they are": "they're", "he is": "he's", "she is": "she's", "it is": "it's", "that is": "that's", "there is": "there's", "what is": "what's", "where is": "where's", "who is": "who's", "I will": "I'll", "you will": "you'll", "he will": "he'll", "she will": "she'll", "it will": "it'll", "we will": "we'll", "they will": "they'll", "I would": "I'd", "let us": "let's",
  "is not": "isn't", "are not": "aren't", "was not": "wasn't", "were not": "weren't", "do not": "don't", "does not": "doesn't", "did not": "didn't", "cannot": "can't", "can not": "can't", "could not": "couldn't", "should not": "shouldn't", "must not": "mustn't", "will not": "won't", "would not": "wouldn't", "have not": "haven't", "has not": "hasn't", "had not": "hadn't",
  "I have not": "I've not", "I have never": "I've never", "I have already": "I've already", "I have just": "I've just", "I have been": "I've been", "we have been": "we've been", "they have been": "they've been", "she has been": "she's been", "he has been": "he's been", "we have just": "we've just", "they have just": "they've just", "she has just": "she's just", "he has just": "he's just", "it has just": "it's just" });
const USA = "colour color,favourite favorite,neighbour neighbor,neighbours neighbors,centre center,theatre theater,metres meters,litres liters,grey gray,travelling traveling,travelled traveled,traveller traveler,practise practice,practised practiced,practises practices,practising practicing,favourites favorites,colours colors,colourful colorful,flavour flavor,neighbourhood neighborhood,theatres theaters,OK okay,organise organize,organised organized,realise realize,realised realized,recognise recognize,apologise apologize,jewellery jewelry,humour humor,harbour harbor,behaviour behavior,mum mom,mum's mom's,maths math,pyjamas pajamas,learnt learned,dreamt dreamed,burnt burned,spelt spelled,cosy cozy,programme program,towards toward".split(",").map(x => x.split(" "));
const bytt = (s, a, b, mer = "") => { const re = new RegExp("(^|[^A-Za-z'])" + a.replace(/'/g, "['’]") + "(?![A-Za-z'’])" + mer, "gi"); return s.replace(re, (m, f) => f + (/[A-Z]/.test(m.slice(f.length)[0]) && !/^I\b/.test(b) ? stor(b) : b)); };
// Alle måtene et svar kan skrives på. «Yes, I am.» kortes ikke: kortformen må ha noe etter seg.
const godta = svar => { const ut = [...new Set([].concat(svar))]; for (let i = 0; i < ut.length && ut.length < 60; i++) { const s = ut[i], nye = []; KORT.forEach(([a, b]) => { nye.push(bytt(s, a, b, /not$|cannot/.test(a) ? "" : "(?= [A-Za-z])")); if (!/n't$/.test(b) || !new RegExp("^" + b + (b === "don't" ? " (I|you|we|they)" : ""), "i").test(s)) nye.push(bytt(s, b, a)); }); USA.forEach(([a, b]) => { nye.push(bytt(s, a, b), bytt(s, b, a)); }); nye.forEach(x => { if (x !== s && !ut.includes(x)) ut.push(x); }); } return ut; };

/* ---------- Oppgaver ---------- */
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });
const FV = (sp, riktige, feil, losning, mer) => ({ type: "flervalg", sp, riktige, feil, losning, ...mer });
// Komma teller ikke der oppgaven handler om noe annet: med og uten, også etter «Today», «In the summer» og liknende
const komma = l => [...new Set(l.flatMap(s => [s, s.replace(/,/g, ""), s.replace(/^((?:Today|Yesterday|Tomorrow|Now|Maybe|Sometimes|Usually|Suddenly|Then|(?:This|One) (?:day|morning|evening|week|summer)|(?:In|On|At|After|Before|Last|Next|Every) (?:[A-Z][a-z]+|[a-z]+(?: [a-z]+){0,3}?))) (?=(?:I|you|he|she|it|we|they|my|his|her|our|the|there|[A-Z][a-z]+)\b)/, "$1, ")]))];
const TE = (sp, svar, losning, mer) => ({ type: "tekst", sp, svar: mer && mer.noye ? godta(svar) : komma(godta(svar)), losning, ...mer });
const FY = (sp, tekst, losning, mer) => ({ type: "fyll", sp, tekst, losning, ...EN, ...mer });
const RE = (sp, svar, losning, mer) => ({ type: "rekke", sp, svar, losning, ...mer });
const PA = (sp, par, losning, mer) => ({ type: "par", sp, par, losning, ...mer });
const SO = (sp, kurver, ting, losning, mer) => ({ type: "sorter", sp, kurver, ting, losning, ...mer });
const hor = (s, tekst) => ({ lyd: `<${s}>`, lydtekst: tekst || `<${s}>` });                     // «Hør»-knapp, og teksten for enheter uten stemme

/* ---------- Setningsbank ----------  «She [plays|play] chess.|s3»: første i klammen er riktig. Så kommer koden, norsk (kan sløyfes) og andre riktige ord med / mellom. regler[kode] = forklaringen, hint = hjelp som ikke røper svaret */
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), feilene = s => { const m = /\[([^\]]+)\]/.exec(s); return m[1].split("|").slice(1); }, medFeil = (s, f) => f === "–" ? s.replace(/\[[^\]]+\] ?/, "") : s.replace(f[0] === "'" ? / ?\[[^\]]+\]/ : /\[[^\]]+\]/, f), rett1 = s => /\[([^|\]]+)/.exec(s)[1];
const bank = (tekst, regler, hint) => R(tekst).map(([s, k, no, og]) => { if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + s); return { s, no, og: og ? og.split("/") : [], regel: regler[k], hint: hint || "Les hele setningen. Se etter ordene som bestemmer formen." }; });
// Feil som bare kan rettes på én måte: ikke «She liking pizza» (She is liking) eller «Are they play» (Are they playing)
const rettbare = x => { const b = rett1(x.s), l = feilene(x.s), g = l.filter(f => !(/ing$/.test(f) && !/ing/.test(b)) && !(/^(am|is|are|am not|isn't|aren't)$/i.test(f) && /^do(es)?(n't)?$/i.test(b))); return g.length ? g : l; };
const vis = x => [{ t: `<${hel(x.s)}>` + (x.no ? ` (${x.no})` : "") }, { t: x.regel }];
const B = {   // lager oppgaver av en setningsbank l
  fyll: (l, sp = "Velg det som passer.") => (r, n) => { const x = r.av(vindu(l, n)); return FY(sp, x.s, vis(x), { hint: x.hint, hvis: Object.fromEntries(feilene(x.s).map(f => [f, `Les setningen en gang til med <${f}>. ${x.regel}`])) }); },
  fylle: (l, k = 2, sp = "Fyll ut alle hullene.") => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(sp, v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` }))); },
  velg: (l, sp = "Hvilken setning er riktig?") => (r, n) => { const x = r.av(vindu(l, n)); return V(sp, hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...EN, hint: x.hint }); },
  rett: (l, sp = "Det er én feil i setningen. Skriv den riktig.") => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(rettbare(x)); return TE(sp, [hel(x.s), ...x.og.map(o => medFeil(x.s, o))], [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...vis(x)], { ...EN, start: medFeil(x.s, f), hint: x.hint }); },
  finn: (l, sp = "Ett ord er feil. Trykk på det.") => (r, n) => { const ett = f => !/ /.test(f), x = r.av(vindu(l.filter(x => ett(rett1(x.s)) && feilene(x.s).some(ett)), n)), f = r.av(feilene(x.s).filter(ett)); return { type: "merk", sp, tekst: medFeil(x.s, `[${f}]`), ...EN, hint: x.hint, losning: [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...vis(x)] }; },
  flere: (l, sp = "Hvilke setninger er riktige?") => (r, n) => { const v = r.trekk(vindu(l, n), 5), k = r.hel(2, 3); return FV(sp, v.slice(0, k).map(x => hel(x.s)), v.slice(k).map(x => medFeil(x.s, r.av(feilene(x.s)))), v.slice(k).map(x => ({ t: `Riktig: <${hel(x.s)}> ${x.regel}` })), { ...EN, hint: "Les hver setning sakte. Se på ordet som skifter form." }); },
  skriv: (l, sp = "Skriv det som mangler.") => (r, n) => { const x = r.av(vindu(l, n)); return TE(`${sp}\n\n<${medFeil(x.s, "____")}>${x.no ? `\n(${x.no})` : ""}`, [rett1(x.s), ...x.og], vis(x), { ...EN, hint: x.hint }); }
};
// Setninger som skal bygges: «Maya / usually / walks / to school.|ekstra brikke, ekstra brikke|norsk|annen rekkefølge». kode: forklaringen
const byggbank = (tekst, forklaring) => R(tekst).map(([s, x, no, ogsaa]) => ({ svar: s.split("/").map(y => y.trim()), ekstra: x ? x.split(",").map(y => y.trim()) : [], no, ogsaa: ogsaa ? ogsaa.split(";").map(y => y.trim()) : undefined, forklaring }));
const byggSetn = (l, sp) => (r, n) => { const x = r.av(vindu(l, n)); return { type: "bygg", sp: `${sp || "Bygg setningen på engelsk."}${x.no ? `\n\n«${x.no}»` : ""}`, svar: x.svar, ekstra: n > 1 ? x.ekstra : [], ogsaa: x.ogsaa, skille: " ", ...EN, hint: `Setningen begynner med <${x.svar[0]}>.`, losning: [{ t: `<${x.svar.join(" ")}>` }, ...(x.forklaring ? [{ t: x.forklaring }] : [])] }; };

/* ---------- Gloser ----------  «engelsk/annet godtatt|norsk|Setning med [ordet|feil|feil].|forklaring på engelsk|emoji» */
const gloser = (o, tekst, grupper = "", ekstra) => {
  const O = R(tekst).map(([a, no, s, d, b]) => ({ en: a.split("/")[0], alle: a.split("/"), no, s, d, b })), G = R(grupper).map(([navn, ...o]) => ({ navn, o: o.join(",").split(",").map(x => x.trim()).filter(Boolean) }));
  const ovs = x => `<${x.en}> betyr **${x.no}**.`, sv = x => [{ t: ovs(x) }, { t: `<${hel(x.s)}>` }], hintB = x => `Ordet begynner på **${x.en[0]}**${/ /.test(x.en) ? ` og er ${tallord(x.en.split(" ").length)} ord` : ` og har ${x.en.length} bokstaver`}.`, hintS = x => { const b = rett1(x.s); return hintB(b.toLowerCase() === x.en.toLowerCase() ? x : { en: b }); };
  const godtaOrd = x => { const v = x.alle.flatMap(w => [w, ...(/^å /.test(x.no) ? ["to " + w] : ["a " + w, "an " + w, "the " + w])]); return godta(v); };
  const f = {
    norsk: (r, n) => { const x = r.av(vindu(O, n)); return V(`Hva betyr <${x.en}>?`, x.no, andre(r, vindu(O, n).map(y => y.no), x.no), sv(x), { hint: `Se om setningen hjelper: <${hel(x.s)}>` }); },
    engelsk: (r, n) => { const x = r.av(vindu(O, n)); return V(`Hva heter «${x.no}» på engelsk?`, x.en, andre(r, vindu(O, n).map(y => y.en), x.en), sv(x), { ...EN, hint: `Ordet begynner på **${x.en[0]}**.` }); },
    bilde: (r, n) => { const l = O.filter(y => y.b), x = r.av(l); return V("Hva heter dette på engelsk?", x.en, andre(r, l.map(y => y.en), x.en), sv(x), { ...EN, fig: F.emoji(x.b, 1), hint: `Ordet begynner på **${x.en[0]}**.` }); },
    hor: (r, n) => { const x = r.av(vindu(O, n)); return V("Lytt til ordet. Hva betyr det?", x.no, andre(r, vindu(O, n).map(y => y.no), x.no), sv(x), { ...hor(x.en), hint: "Trykk på knappen og hør ordet en gang til." }); },
    par: k => (r, n) => { const l = r.trekk(vindu(O, n), k); return PA("Finn ordene som hører sammen.", l.map(x => [`<${x.en}>`, x.no]), l.map(x => ({ t: ovs(x) })), { hint: "Begynn med dem du er sikker på." }); },
    parDef: k => (r, n) => { const l = r.trekk(vindu(O, n), k); return PA("Koble ordet til riktig forklaring.", l.map(x => [x.en, x.d]), l.map(x => ({ t: `<${x.en}: ${x.d}> (${x.no})` })), { ...EN, hint: "Let etter ett ord i forklaringen som du kjenner." }); },
    setning: (r, n) => { const x = r.av(vindu(O, n)); return FY("Hvilket ord passer i setningen?", x.s, sv(x), { hint: `Vi er på jakt etter ordet for «${x.no}».` }); },
    setninger: k => (r, n) => { const l = r.trekk(vindu(O, n), k); return FY("Fyll ut alle hullene.", l.map(x => x.s).join("\n"), l.map(x => ({ t: `<${hel(x.s)}> (${x.no})` }))); },
    forklaring: (r, n) => { const x = r.av(vindu(O, n)); return V(`Hvilket ord passer til forklaringen?\n\n<${x.d}>`, x.en, andre(r, vindu(O, n).map(y => y.en), x.en), [{ t: `<${x.en}: ${x.d}>` }, { t: ovs(x) }], { ...EN, hint: "Finn de viktigste ordene i forklaringen først." }); },
    skriv: (r, n) => { const x = r.av(vindu(O, n)); return TE(`Skriv på engelsk: **${x.no}**`, godtaOrd(x), sv(x), { ...EN, hint: hintB(x) }); },
    skrivSetn: (r, n) => { const x = r.av(vindu(O, n)); return TE(`Skriv ordet som mangler${n < 5 ? ` (${x.no})` : ""}.\n\n<${medFeil(x.s, "____")}>${n < 5 ? "" : `\n${hintS(x)}`}`, [rett1(x.s), ...x.alle.slice(1).filter(() => rett1(x.s) === x.en)], sv(x), { ...EN, hint: n < 5 ? hintS(x) : `Det betyr «${x.no}».` }); },
    skrivDef: (r, n) => { const x = r.av(vindu(O, n)); return TE(`Hvilket ord er dette? ${hintB(x)}\n\n<${stor(x.d)}>`, godtaOrd(x), [{ t: `<${x.en}: ${x.d}>` }, { t: ovs(x) }], { ...EN, hint: `Det betyr «${x.no}».` }); },
    diktat: (r, n) => { const x = r.av(vindu(O, n)); return TE("Lytt og skriv ordet du hører.", godtaOrd(x), sv(x), { ...EN, ...hor(x.en, `Skriv på engelsk: ${x.no}`), hint: hintB(x) }); },
    sorter: (r, n) => { const g = r.trekk(G, Math.min(G.length, n > 3 ? 3 : 2)), t = r.bland(g.flatMap((q, i) => r.trekk(q.o, g.length > 2 ? 2 : 3).map(w => [w, i]))); return SO("Sorter ordene.", g.map(q => q.navn), t, g.map((q, i) => ({ t: `**${q.navn}:** <${t.filter(z => z[1] === i).map(z => z[0]).join(", ")}>` })), { ...EN, hint: "Si ordet inni deg, og tenk på hva det betyr på norsk." }); },
    utenfor: (r, n) => { const [a, b] = r.trekk(G, 2), x = r.av(b.o.filter(w => !a.o.includes(w))), l = r.trekk(a.o, 3); return V(`Hvilket ord hører **ikke** til «${a.navn}»?`, x, l, [{ t: `<${l.join(", ")}> hører til «${a.navn}». <${x}> hører til «${b.navn}».` }], { ...EN, hint: "Prøv ordene under overskriften, ett for ett." }); }
  };
  if (G.length < 2) f.sorter = f.par(4), f.utenfor = f.engelsk;
  const std = [[f.norsk, f.engelsk, f.hor, f.par(4), ...(O.filter(x => x.b).length > 5 ? [f.bilde] : [])], [f.setning, f.engelsk, f.hor, f.par(5), f.utenfor, f.setning], [f.setning, f.forklaring, f.skriv, f.parDef(3), f.sorter, f.diktat], [f.skrivSetn, f.forklaring, f.setninger(2), f.skriv, f.sorter, f.diktat], [f.skrivDef, f.skrivSetn, f.setninger(3), f.parDef(4), f.skrivDef]];
  ferdighet({ ...o, oppgave: (n, r) => ekstra && r.sjanse(.28) ? r.av([].concat(ekstra))(r, n) : r.av(std[n - 1])(r, n),
    rask: (r, n) => { const l = vindu(O, n), x = r.av(l), a = n < 3 || r.sjanse(.4); return a ? { q: `<${x.en}>`, svar: x.no, feil: andre(r, l.map(y => y.no), x.no) } : { q: x.no, svar: x.en, feil: andre(r, l.map(y => y.en), x.en) }; } });
};

/* ---------- Samtaler ----------
   @ Hva som skjer (norsk)
   Sam: Hi!
   Maya: …                     «…» er replikken som mangler
   = riktig | feil | feil || hvorfor */
const rep = s => L(s).map(x => [x.slice(0, x.indexOf(":")), x.slice(x.indexOf(":") + 1).trim()]);
const prat = (l, o) => F.chat((typeof l === "string" ? rep(l) : l).map(([n, t]) => [n, t === "…" ? "…" : `{en:${t}}`]), o);
const samtaler = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), s = l.find(x => x[0] === "="), [v, h] = s.slice(1).split("||"), [svar, ...feil] = v.split("|").map(x => x.trim()); return { om: l[0].slice(1).trim(), l: rep(l.slice(1).filter(x => x[0] !== "=").join("\n")), svar, feil, h: e((h || "").trim()) }; });
const replikk = (l, sp = "Hva passer best å si?") => (r, n) => { const x = r.av(vindu(l, n)); return V(`${x.om} ${sp}`, x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: x.h }], { ...EN, fig: prat(x.l), hint: "Les hele samtalen. Hva svarer man på, og hvem snakker man til?" }); };
// Hele samtaler som skal settes i rekkefølge. Første linje: @ hva som skjer
const samtaleRekke = l => (r, n) => { const x = r.av(vindu(l, n)); return RE(`${x.om} Sett samtalen i riktig rekkefølge.`, x.l.map(([a, b]) => `${a}: ${b}`), x.l.map(([a, b]) => ({ t: `${a}: <${b}>` })), { ...EN, hint: "Finn hilsenen eller det første spørsmålet. Se så etter svar som hører til spørsmålene." }); };
const samtaler2 = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b); return { om: l[0].slice(1).trim(), l: rep(l.slice(1).join("\n")) }; });

/* ---------- Lesetekster ----------
   # Tittel, så avsnitt skilt med tom linje, så spørsmål, ett per linje. «||» skiller ut forklaringen (norsk, med «…» rundt sitater).
   ? engelsk spørsmål | riktig | feil | feil      N det samme på norsk      F alle som passer: spørsmål | a ; b | c ; d
   M spørsmål (norsk) | setning / setning / setning | nummer på den riktige (fra 0)      R spørsmål | først / så / til slutt
   T spørsmål (engelsk) | svar / annet svar      O ord fra teksten | betydning (norsk) | feil | feil      S påstand | Yes, No eller Not in the text */
const TF = ["Yes", "No", "The text doesn't say"];
const lesSp = linje => {
  const k = linje[0], [a, h = ""] = linje.slice(1).split("||"), [sp, svar, ...feil] = a.split("|").map(x => x.trim()), los = h.trim() || undefined, D = (s, d) => s.split(d).map(x => x.trim());
  switch (k) {
    case "?": return V(`<${sp}>`, svar, feil, los, EN);
    case "N": return V(sp, svar, feil, los);
    case "F": return FV(`<${sp}>`, D(svar, " ; "), D(feil[0], " ; "), los, EN);
    case "M": return { type: "merk", sp, biter: D(svar, " / "), svar: [+feil[0]], losning: los, ...EN };
    case "R": return RE(sp, D(svar, " / "), los, EN);
    case "T": return TE(`<${sp}>`, D(svar, " / "), los, EN);
    case "O": return V(`Hva betyr <${sp}> i teksten?`, svar, feil, los);
    case "S": return { type: "valg", sp: `Stemmer dette med teksten?\n\n<${sp}>`, valg: TF, svar, losning: los, ...EN };
  }
  throw new Error("Ukjent spørsmål: " + linje);
};
const tekster = t => t.trim().split(/\n(?=#)/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), i = l.findIndex(x => /^[?NFMRTOS] /.test(x)); return { tittel: l[0].slice(1).trim(), x: l.slice(1, i).join("\n").trim(), q: l.slice(i).filter(Boolean).map(lesSp) }; });
// Hver tekst har fem–seks spørsmål, og eleven får fire av dem, i den rekkefølgen de står
const velgSp = (r, q, k = 4) => { const i = r.trekk(q.map((_, j) => j), k); return q.filter((_, j) => i.includes(j)); };
const lesing = (o, l, ekstra, vb = 4) => ferdighet({ lang: true, ...o, oppgave(n, r) { if (ekstra && r.sjanse(.25)) return ekstra(r, n); const k = Math.round((n - 1) / 4 * (l.length - vb)), x = r.av(l.slice(k, k + vb)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: x.fig, ...EN }, deler: velgSp(r, x.q) }; } });

/* ---------- Figurer til forklaringene (HTML, så linjene brytes på mobil) ---------- */
const TT = s => T(e(s)), hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:4px 10px;border-radius:11px;border:2.5px solid ${hx(f)};background:${hx(f)}2b;line-height:1.3;vertical-align:top">${T(`{en:${t}}`)}${under ? `<small style="display:block;font-size:13px;font-weight:700;opacity:.85">${TT(under)}</small>` : ""}</span>`;
// Engelsk setning av biter: "tekst" eller ["ord", farge, merkelapp på norsk]
const setn = (l, { d = .2, p = .5, s = 19 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:700;line-height:2.1;text-align:center;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{en:${x}}`) : brik(x[0], x[1], x[2], n += p)).join(" ") + "</div>"; };
const linjer = (l, { d = .2, p = .8, s = 18 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …]
const bokser = (l, { d = .2, p = .7 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:12px;border-left:8px solid ${hx(f)};background:${hx(f)}22;font-size:16px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
// Vanlige feil: [[feil, riktig], …]
const feilrett = (l, { d = .2, p = .9 } = {}) => l.map(([a, b], i) => `<div ${an("vis", d + i * p)}margin:8px auto;max-width:480px;text-align:left;font-size:17px;font-weight:700;line-height:1.5"><div style="color:var(--rod)">✗ <s style="text-decoration-thickness:2px">${T(`{en:${a}}`)}</s></div><div ${an("inn", d + i * p + .4)}color:var(--gronn)">✓ ${T(`{en:${b}}`)}</div></div>`).join("");
// Kolonner: [[overskrift, farge, [linjer]], …]
const spalter = (l, { d = .1, p = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-start">${l.map(([t, f, o]) => `<div ${an("inn", d + k++ * p)}flex:1 1 110px;max-width:210px;border:2.5px solid var(--kant);border-radius:12px;overflow:hidden;background:var(--felt);font-size:16px;line-height:1.4;font-weight:600"><b style="display:block;padding:4px 6px;background:${hx(f)};color:${f === "gul" ? "#1d1a2f" : "#fff"}">${TT(t)}</b>${o.map(x => `<span ${an("vis", d + k++ * p)}display:block;padding:3px 8px">${TT(x)}</span>`).join("")}</div>`).join("")}</div>`; };
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under"], …]
const tidslinje = (l, { naa = 70, d = .3, lapp = "now" } = {}) => F.svg(440, 132, F.linje(10, 66, 430, 66, { pil: true }) + F.linje(20 + naa * 4, 52, 20 + naa * 4, 80, { b: 4 }) + F.tx(20 + naa * 4, 100, lapp, { s: 16 }) + l.map(([x, t, f, o], i) => A.inn(`<circle cx="${20 + x * 4}" cy="66" r="9" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(20 + x * 4, o === "under" ? 124 : 40, t, { s: 17, f, a: x > 85 ? "end" : x < 15 ? "start" : "middle" }), d + i * .7)).join(""), { alt: "Tidslinje", maks: 520 });
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o), arket = (t, o) => F.ark(e(t), o);

/* ============================================================ 5. TRINN ============================================================ */
const T5 = { trinn: 5 };

/* ---------- Skolen ---------- */
gloser({
  ...T5, id: "e5-skole", kap: "Ord fra hverdagen", navn: "At school", ikon: "🏫", om: "Ord om fag, ting og folk på skolen.",
  forklar: () => [
    { t: "Her er ord du trenger hver dag på skolen. Trykk på de engelske ordene for å høre dem.", f: tab([["Ting", "Steder", "Fag"], ["<ruler> linjal", "<library> bibliotek", "<maths> matte"], ["<rubber> viskelær", "<gym> gymsal", "<science> naturfag"], ["<rucksack> ryggsekk", "<canteen> kantine", "<art> kunst og håndverk"]]) },
    { t: "**To ord for å lære:** <learn> er å lære noe selv. <teach> er å lære bort til andre. På norsk bruker vi samme ord, så her er det lett å bomme.", f: linjer([[["I", "bla"], ["learn", "rod", "lærer selv"], "English."], [["My teacher", "bla"], ["teaches", "gronn", "lærer bort"], "me English."]]) },
    { t: "**To ord for å låne:** <borrow> er å få låne av noen. <lend> er å låne bort til noen.", f: prat("Adam: Can I borrow your ruler, please?\nMaya: Sure. I can lend you my pen, too.") },
    { t: "Noen ord er ulike i Storbritannia og USA. Begge er riktige, men hold deg til én av dem i samme tekst.", f: tab([["Britisk", "Amerikansk", "Norsk"], ["<rubber>", "<eraser>", "viskelær"], ["<break>", "<recess>", "friminutt"], ["<maths>", "<math>", "matte"], ["<timetable>", "<schedule>", "timeplan"]]) }
  ]
}, `
pencil|blyant|I write with a [pencil|rubber|ruler] in maths.|a thing you write and draw with|✏️
ruler|linjal|Use a [ruler|rubber|pencil case] to draw a straight line.|a thing you use to draw straight lines|📏
scissors|saks|I need some [scissors|rulers|notebooks] to cut the paper.|a tool you use to cut paper|✂️
book|bok|Open your [book|school|break] on page 12.|something with pages that you can read|📖
rucksack/backpack/schoolbag/school bag|ryggsekk|My [rucksack|pencil|test] is heavy, because all my books are in it.|a bag you carry on your back|🎒
desk|pult|Sit down at your [desk|break|lesson], please.|a table where you sit and work
rubber/eraser|viskelær|I made a mistake. Can I use your [rubber|ruler|test]?|a thing you use to remove pencil marks
pencil case|pennal|I keep my pens in my [pencil case|homework|lesson].|a small bag for your pens and pencils
notebook/exercise book|skrivebok|Write the new words in your [notebook|canteen|gym].|a book with empty pages that you write in
maths/math/mathematics|matte|In [maths|history|music] we learn to add and divide numbers.|the subject where you work with numbers|🧮
music|musikk (faget)|We sing and play the drums in [music|maths|history].|the subject where you sing and play instruments|🎵
art/arts and crafts/art and crafts|kunst og håndverk|We paint and draw in [art|maths|PE].|the subject where you paint, draw and make things|🎨
break/recess/playtime/break time|friminutt|We play football outside in the [break|classroom|homework].|a short time between lessons when you can play
homework|lekser|I do my [homework|desk|classmate] before dinner.|work your teacher gives you to do at home
library|bibliotek|You can borrow books from the [library|canteen|gym].|a place where you can borrow books|📚
gym/gym hall/sports hall|gymsal|We play handball in the [gym|library|canteen].|a big room where you do sports
canteen/cafeteria|kantine|We buy lunch in the [canteen|library|playground].|a room at school where you can buy food
playground/schoolyard/school yard|skolegård|The [playground|library|desk] is full of children in the break.|the place outside the school where children play
science|naturfag|In [science|history|art] we learn about plants, the body and space.|the subject about nature, the body and how things work|🔬
history|historie|[History|Science|Maths] is about people who lived long ago.|the subject about things that happened in the past
PE/physical education|kroppsøving|We run, jump and climb in [PE|maths|art].|the subject where you move and do sports
subject|fag|My favourite [subject|desk|break] is science.|something you learn at school, like maths or music
pupil/student|elev|There are 24 [pupils|subjects|gyms] in my class.|a child who goes to school
classmate|klassekamerat|Karim is my [classmate|classroom|subject]. We sit next to each other.|someone who is in the same class as you
timetable/schedule|timeplan|Look at the [timetable|playground|scissors] to see when we have music.|a plan that shows when your lessons are
lesson/class|skoletime|The first [lesson|desk|ruler] starts at half past eight.|the time when you are taught one subject
learn|å lære (selv)|Many children [learn|teach|borrow] to read when they are six.|to get new knowledge or a new skill
teach|å lære bort|Mr Hill [teaches|learns|borrows] us history. He is a great teacher.|to help other people learn something
borrow|å låne (av noen)|Can I [borrow|lend|teach] your pen, please?|to take something for a short time and then give it back
lend|å låne bort|Can you [lend|borrow|learn] me a pen, please?|to let someone use your things for a short time
spell|å stave|How do you [spell|learn|lend] your name? – It's M-A-Y-A.|to say or write the letters in a word
quiet/silent|stille|Be [quiet|loud|late], please. The others are reading.|making very little noise
late|for sen|Run! We are [late|early|quiet] for school!|after the time you should be there
difficult/hard|vanskelig|This task is too [difficult|easy|quiet]. I need some help.|not easy to do or understand
test|prøve|We have a spelling [test|break|desk] on Friday, so I must practise.|questions that show what you know
head teacher/headteacher/principal/headmaster|rektor|The [head teacher|classmate|pupil] is the leader of the whole school.|the person who is in charge of a school
`, `
Ting i sekken|pencil, ruler, rubber, notebook, scissors
Fag|maths, science, history, art, PE
Steder på skolen|library, canteen, playground, classroom
Noe man gjør|learn, teach, borrow, lend, spell
`, [B.fyll(bank(`
My teacher [teaches|learns|teach] us English.|t
I want to [learn|teach|teaching] to play the piano.|l
Can you [teach|learn|borrow] me to swim? I can't do it yet.|t
We [learn|teach|lend] a lot of new words every week.|l
Can I [borrow|lend|loan] your ruler? I forgot mine.|b
I can [lend|borrow|learn] you my rubber. I have two.|le
You can [borrow|lend|teach] three books from the library.|b
My sister never [lends|borrows|learns] me her bike.|le
Who [taught|learned|borrowed] you to play chess?|t
I [learned|taught|lent] to ride a bike when I was five.|l
`, { t: "<teach> er å lære bort til noen andre.", l: "<learn> er å lære noe selv.", b: "<borrow> er å få låne av noen: Du tar imot.", le: "<lend> er å låne bort: Du gir fra deg." }, "<learn> er å lære selv, og <teach> er å lære bort. <borrow> er å få låne, og <lend> er å låne bort."), "Lære eller lære bort? Låne eller låne bort?")]);

/* ---------- Venner og familie ---------- */
const VENNER = bank(`
She [has|is|does] brown eyes.|har
He [has|is|can] short, black hair.|har
My cousin [is|has|does] very tall.|er
Maya [is|has|have] eleven years old.|er
My grandfather [has|is|does] a grey beard.|har
They [are|have|is] kind and funny.|er
My aunt [wears|wear|is] glasses.|baer
Adam [is|has|can] good at listening.|er
Aisha [has|is|does] a great sense of humour.|har
Our dog [is|has|does] three years old.|er
I [am|have|is] ten years old.|er
He [is wearing|is having on|has wearing] a blue jacket today.|baer
`, { har: "Hår, øyne og skjegg er noe man **har**: <have/has>.", er: "Hvordan noen er, og hvor gamle de er, bruker <am/is/are>: <I am ten>, ikke <I have ten>.", baer: "Klær og briller <wear> man. Akkurat nå: <is wearing>." }, "Er det noe personen **er**, eller noe personen **har**?");
gloser({
  ...T5, id: "e5-venner", kap: "Ord fra hverdagen", navn: "Friends and family", ikon: "🤝", om: "Fortell hvem folk er, og hvordan de er.",
  forklar: () => [
    { t: "Når du forteller om noen, kan du si **hvem** det er, **hvordan de ser ut** og **hvordan de er**.", f: spalter([["Hvem?", "bla", ["<my cousin>", "<my best friend>", "<my neighbour>"]], ["Ser ut?", "oransje", ["<tall>", "<curly hair>", "<blue eyes>"]], ["Er?", "gronn", ["<kind>", "<funny>", "<honest>"]]]) },
    { t: "Alder og personlighet bruker <is>. Hår og øyne bruker <has>.", f: linjer([["Sam", ["is", "rod"], "eleven. He", ["is", "rod"], "kind."], ["He", ["has", "bla"], "curly hair and he", ["has", "bla"], "green eyes."]]) },
    { t: "**Vanlig feil:** Å skrive <I have ten years>. På engelsk **er** man ti år, akkurat som på norsk.", f: feilrett([["I have ten years.", "I am ten years old."], ["He have black hair.", "He has black hair."]]) },
    { t: "Engelsk skiller ikke mellom fetter og kusine: Begge er <cousin>. Og <aunt> er tante, <uncle> er onkel.", f: prat("Nora: Is Karim your brother?\nAisha: No, he's my cousin. His mum is my aunt.") }
  ]
}, `
sister|søster|My [sister|brother|uncle] is a girl in my class. We are twins.|a girl who has the same parents as you
brother|bror|He is my [brother|sister|aunt]. We have the same mum and dad.|a boy who has the same parents as you
parents|foreldre|My [parents|cousins|neighbours] are called Mum and Dad.|your mother and father
friend|venn|A good [friend|uncle|parent] plays with you and helps you at school.|someone you like and spend time with
grandmother/grandma/granny|bestemor|My [grandmother|sister|cousin] is my mum's mum.|the mother of your mother or father
uncle|onkel|My dad's brother is my [uncle|aunt|cousin].|the brother of your mother or father
aunt/auntie|tante|My mum's sister is my [aunt|uncle|grandmother].|the sister of your mother or father
cousin|fetter eller kusine|My uncle's daughter is my [cousin|aunt|sister].|the child of your aunt or uncle
twins|tvillinger|Ella and Emma are [twins|parents|aunts]. They were born on the same day.|two children born on the same day to the same mother
kind/nice|snill|Adam is [kind|angry|lazy]. He always helps other people.|nice and helpful to other people
funny|morsom|Zoe is so [funny|shy|tired]. She makes everyone laugh.|making people laugh
tall|høy (om en person)|My brother is very [tall|short|young]. He can touch the ceiling.|with a long body from head to feet
curly|krøllete|My hair isn't straight. It's [curly|tall|kind].|with lots of small round shapes, like some people's hair
hair|hår|She has long, black [hair|eyes|ears].|what grows on your head
neighbour/neighbor|nabo|Our [neighbour|grandmother|twin] lives in the house next to ours.|someone who lives next to you
shy|sjenert|Karim is [shy|funny|loud]. He doesn't say much to new people.|a little afraid of talking to new people
clever/smart|flink og smart|Mei is very [clever|shy|lazy]. She learns new things quickly.|quick to learn and understand things
lazy|lat|My cat is [lazy|clever|honest]. She sleeps all day.|not wanting to work or move
brave|modig|The [brave|shy|lazy] girl ran into the cold water to save the dog.|not afraid to do dangerous or difficult things
honest|ærlig|Be [honest|lazy|curly]. Tell me the truth.|always telling the truth
angry/mad/cross|sint|Dad was [angry|funny|shy] because I broke his phone.|feeling that you want to shout at someone
lonely|ensom|He felt [lonely|brave|twin] because nobody talked to him.|sad because you have nobody to be with
argue/quarrel/fight|å krangle|My brothers [argue|laugh|share] about who can use the computer.|to talk angrily with someone you don't agree with
trust|å stole på|You can [trust|argue|laugh] me. I will not tell anyone.|to believe that someone is honest and good
share|å dele (med noen)|We [share|argue|trust] a room, so we have two beds in it.|to let someone else use what you have
laugh|å le|We always [laugh|argue|share] when he tells jokes.|to make a happy sound because something is funny
get on/get along/get on well/get along well|å komme godt overens|I [get on|get up|get off] well with my new classmates. We like each other.|to like someone and be friendly with them
make friends|å få venner|It is easy to [make friends|do friends|get on friends] when you join a team.|to start to know and like new people
make up/become friends again/be friends again/make friends again|å bli venner igjen|They had a fight, but now they want to [make up|make it|get up] and play again.|to be friends again after a fight
helpful|hjelpsom|Thank you for carrying the bags. You are very [helpful|lazy|angry].|always ready to do something for others
patient|tålmodig|Our coach is [patient|lonely|angry]. She explains everything three times without getting cross.|able to wait and stay calm
stepmother/stepmum/stepmom|stemor|My dad's wife is my [stepmother|cousin|grandmother], and I like her a lot.|the woman who is married to your father, but is not your mother
`, `
Familie|uncle, aunt, cousin, brother, parents
Slik er noen|kind, funny, honest, brave, helpful
Slik ser noen ut|tall, curly, short, thin, blond
Dette kan venner gjøre|argue, laugh, share, trust, make up
`, [B.fyll(VENNER, "<is>, <has> eller noe annet?"), B.velg(VENNER)]);

/* ---------- Sport, musikk og fritid ---------- */
const PDG = bank(`
We [play|do|go] football after school.|play
They [play|go|do] chess every Friday.|play
I [go|play|do] swimming with my dad.|go
He [plays|does|goes] the guitar in a band.|inst
She [goes|does|plays] skiing in the winter.|go
My sister [does|plays|goes] judo on Mondays.|do
Do you [play|do|go] the piano?|inst
We [go|do|play] skating when the lake is frozen.|go
Kofi [does|goes|plays] gymnastics twice a week.|do
I want to [go|do|play] climbing this weekend.|go
Can you [play|make|do] the drums?|inst
They [do|play|go] athletics in the summer. Karim is good at the long jump.|do
Do you want to [play|go|do] table tennis?|play
Grandma [goes|plays|makes] fishing every Sunday.|go
Zoe [does|plays|goes] karate, and she has a green belt.|do
We [play|do|make] volleyball in the gym.|play
Last summer we [went|played|did] sailing.|go
He [does|goes|plays] yoga to relax.|do
`, { play: "Ball og spill: <play>. <We play football.>", inst: "Instrumenter: <play the …>. <I play the guitar.>", go: "Aktiviteter som slutter på <-ing>: <go>. <We go swimming.>", do: "Kampsport, turn og friidrett: <do>. <She does judo.>" }, "Ballspill og instrumenter, noe som slutter på <-ing>, eller kampsport og turn?");
gloser({
  ...T5, id: "e5-fritid", kap: "Ord fra hverdagen", navn: "Sport, music and hobbies", ikon: "🎸", om: "Snakk om det du gjør på fritida.",
  forklar: () => [
    { t: "På norsk **spiller** og **driver** vi med ting. På engelsk må du velge mellom tre verb: <play>, <go> og <do>.", f: spalter([["play", "bla", ["<football>", "<chess>", "<the piano>"]], ["go", "gronn", ["<swimming>", "<skiing>", "<climbing>"]], ["do", "oransje", ["<judo>", "<gymnastics>", "<athletics>"]]]) },
    { t: "**Regelen:** Ballspill, spill og instrumenter har <play>. Slutter aktiviteten på <-ing>, bruker du <go>. Kampsport, turn og friidrett har <do>.", f: linjer([["We", ["go", "gronn"], ["skiing", "gronn", "slutter på -ing"], "in January."], ["She", ["does", "oransje"], "karate."]]) },
    { t: "Instrumenter har som regel <the> foran: <I play the guitar.> Idretter og spill har det ikke.", f: feilrett([["We play the football.", "We play football."], ["She plays the chess.", "She plays chess."]]) },
    { t: "**Pass på:** En <match> er en kamp, og en <game> er et spill eller en kamp. Å vinne er <win>, og å slå noen er <beat>: <We won! We beat them 3–1!>", f: prat("Sam: Did you win the match?\nNora: Yes! We beat them three–one.") }
  ]
}, `
football/soccer|fotball|[Football|Tennis|Swimming] is played with eleven players on each team.|a game where you kick a ball into a goal|⚽
skiing|ski (aktiviteten)|We go [skiing|swimming|cycling] when there is snow.|moving over snow with something long on your feet|⛷️
swimming|svømming|You need water to go [swimming|climbing|running].|moving through water with your arms and legs|🏊
team|lag|There are seven players on a handball [team|goal|coach].|a group of people who play together
drums|trommer|She hits the [drums|flute|violin] with two sticks.|round instruments you hit with sticks|🥁
guitar|gitar|A [guitar|drum|trumpet] usually has six strings.|an instrument with strings that you play with your fingers|🎸
violin|fiolin|You play the [violin|drums|piano] with a bow.|a small instrument with four strings, played with a bow|🎻
chess|sjakk|In [chess|football|judo] you have a king and a queen.|a board game with kings, queens and horses|♟️
cycling/biking/bike riding|sykling|You need a helmet and a bike to go [cycling|sailing|skating].|riding a bike|🚴
ride|å ri eller sykle|I can [ride|drive|play] a horse.|to sit on a horse or a bike and make it move
drawing|tegning|I love [drawing|singing|running]. I always have a pencil with me.|making pictures with a pencil
choir|kor|I sing in a [choir|team|goal] with twenty other children.|a group of people who sing together
goal|mål|She scored a [goal|match|team] in the last minute!|what you get when the ball goes into the net|🥅
match/game|kamp|The [match|coach|goal] ended 2–2.|a game between two teams or players
coach/trainer|trener|Our [coach|referee|fan] tells us how to train.|a person who trains a team
referee/ref|dommer (i sport)|The [referee|coach|goalkeeper] blew the whistle and showed him a red card.|the person who makes sure players follow the rules
goalkeeper/goalie/keeper|målvakt|The [goalkeeper|referee|coach] stopped the ball with her hands.|the player who protects the goal
practise/train|å øve|You must [practise|win|score] every day to play the piano well.|to do something many times to get better at it
win|å vinne|If we [win|lose|draw] this match, we get the gold medal.|to be the best or first in a game
lose|å tape|They were sad because they [lost|won|scored] the match.|not to win
race|kappløp|Ella came first in the 100-metre [race|goal|team].|a competition to see who is the fastest
spare time/free time/leisure time|fritid|What do you do in your [spare time|football|half time]?|the time when you don't have to work or go to school
join|å bli med i|Do you want to [join|win|beat] our team? We need one more player.|to become part of a group
score|å score|He [scored|won|joined] two goals in the first half.|to get a point or a goal in a game
instrument|instrument|The flute is an [instrument|audience|athlete] you blow into.|something you use to make music
audience/crowd/spectators|publikum|The [audience|stage|band] clapped when the concert was over.|the people who watch a concert or a play
stage|scene|The singer walked onto the [stage|ticket|audience] and took the microphone.|the place where actors and musicians perform
athlete/sportsperson|idrettsutøver|An [athlete|audience|instrument] trains hard to run fast or jump far.|a person who is good at sports
beat|å slå (vinne over)|We [beat|won|lost] the best team in town 4–1!|to win against someone
draw/tie|uavgjort|The match was a [draw|win|goal]: 1–1.|when both teams have the same score at the end
competition/contest|konkurranse|There were sixty singers in the [competition|half time|choir practice], and Mei came third.|an event where people try to be the best
tournament|turnering|Sixteen teams played in the [tournament|goal|spare time] last weekend.|a sports event with many matches
`, `
play …|football, chess, the guitar, volleyball, the drums
go …|swimming, skiing, climbing, skating, fishing
do …|judo, gymnastics, athletics, karate, yoga
Mennesker i sporten|coach, referee, goalkeeper, athlete
`, [B.fyll(PDG, "<play>, <go> eller <do>?"), B.velg(PDG), B.rett(PDG)]);

/* ---------- Mat ---------- */
const MATKJOP = samtaler(`
@ Du er på en kafé og vil ha en kopp te.
Waiter: Hello! What would you like?
You: …
= I'd like a cup of tea, please. | I want a cup of tea, and I want it now. | Give me one tea, fast. || <I'd like …, please> er den høflige måten å bestille på.
@ Kelneren spør om du vil ha noe å drikke.
Waiter: Would you like something to drink?
You: …
= Yes, please. A glass of water. | Yes, I drink water and milk every day. | No, I am not a drink. || Når noen spør <Would you like …?>, svarer du <Yes, please> eller <No, thank you>.
@ Du er mett og vil ikke ha mer kake.
Aunt: Would you like some more cake?
You: …
= No, thank you. I'm full. | No. I don't like you or your cake. | Yes, I am fine. || <I'm full> betyr «jeg er mett». Med <thank you> blir det høflig.
@ Du vil betale på restauranten.
Waiter: Was everything OK?
You: …
= Yes, it was delicious. Could we have the bill, please? | Yes. How do I pay my food? | Give me money, please. || <The bill> er regningen. Man spør høflig med <Could we have …?>
@ Du tåler ikke nøtter.
Waiter: Are you ready to order?
You: …
= Are there any nuts in the soup? I'm allergic. | I am nuts. | Do you like nuts in your soup? I like them a lot. || <Are there any … in …?> spør om noe er i maten. <I'm allergic (to nuts)> betyr at du ikke tåler det.
@ Du vil vite prisen på et eple.
Shop assistant: Can I help you?
You: …
= Yes, please. How much is this apple? | Yes, please. How many is this apple? | How old is this apple? || Pris spør vi om med <How much …?>
@ Noen byr på en matrett du aldri har smakt.
Friend: Would you like to try some curry?
You: …
= Yes, please. I've never tried it before. | Yes, I am a curry. | No, I try never. || <try> er å smake eller prøve. <I've never tried it before> betyr «jeg har aldri smakt det før».
@ Suppa er kald.
Waiter: Is everything all right?
You: …
= Excuse me, my soup is a bit cold. | This soup is bad. You are bad. | I am cold soup. || Når noe er feil, begynner man høflig med <Excuse me>, og sier hva som er galt.
`);
gloser({
  ...T5, id: "e5-mat", kap: "Ord fra hverdagen", navn: "Food and drink", ikon: "🍎", om: "Mat, måltider og å bestille på kafé.",
  forklar: () => [
    { t: "Måltidene på engelsk heter <breakfast> (frokost), <lunch> (lunsj) og <dinner> (middag).", f: tab([["Når", "Måltid", "Eksempel"], ["<in the morning>", "<breakfast>", "<bread and cheese>"], ["<at noon>", "<lunch>", "<a sandwich>"], ["<in the evening>", "<dinner>", "<fish and potatoes>"]]) },
    { t: "**Pass på:** I Storbritannia er <chips> varme, og det vi kaller potetgull, heter <crisps>. I USA er det annerledes: Der er <chips> potetgull, og det varme heter <fries>.", f: tab([["", "🍟", "potetgull"], ["Storbritannia", "<chips>", "<crisps>"], ["USA", "<fries>", "<chips>"]]) },
    { t: "Når du bestiller mat, er <I want …> litt brått. Si heller <I'd like …, please>.", f: prat("Waiter: What would you like?\nPriya: I'd like the soup, please.\nWaiter: Would you like some bread with it?\nPriya: Yes, please.") },
    { t: "**Vanlig feil:** <Please> betyr ikke «vær så god». Når du gir noe til noen, sier du <Here you are>. Når noen takker, sier du <You're welcome>.", f: prat("Karim: Here you are.\nElla: Thank you!\nKarim: You're welcome.") }
  ]
}, `
bread|brød|I put cheese on my [bread|milk|soup].|food made from flour, water and yeast|🍞
cheese|ost|[Cheese|Bread|Juice] is made from milk.|yellow or white food made from milk|🧀
egg/eggs|egg|A hen lays an [egg|onion|apple].|a hen lays this, and you can boil it or fry it|🥚
carrot|gulrot|A [carrot|tomato|pear] is long and orange, and it grows in the ground.|a long orange vegetable|🥕
strawberry/strawberries|jordbær|A [strawberry|potato|carrot] is a small red berry.|a sweet red berry|🍓
grapes|druer|[Grapes|Potatoes|Onions] can be green or purple, and we eat them one by one.|small round fruits that grow together|🍇
potato|potet|You need a [potato|strawberry|grape] to make chips.|a round vegetable that grows under the ground|🥔
mushroom|sopp|We found a [mushroom|chicken|cheese] in the forest.|it grows in the forest and looks like a small umbrella|🍄
breakfast|frokost|I have porridge for [breakfast|dinner|dessert] before I go to school.|the first meal of the day
dinner|middag|We eat [dinner|breakfast|butter] together at six o'clock in the evening.|the big meal later in the day
chicken|kylling|[Chicken|Fish|Beef] is meat from a bird.|a bird, and the meat from it|🍗
butter|smør|Put some [butter|juice|rice] on the bread first.|yellow food made from milk that you put on bread|🧈
juice|juice|I drink a glass of orange [juice|butter|honey] every morning.|a drink made from fruit|🧃
vegetables|grønnsaker|Carrots, onions and peas are [vegetables|fruits|drinks].|plants we eat, like carrots and peas
fruit/fruits|frukt|Apples and bananas are [fruit|meat|vegetables].|apples, pears and bananas are this
meat|kjøtt|A vegetarian doesn't eat [meat|bread|fruit].|food that comes from animals
hungry|sulten|I haven't eaten all day. I'm so [hungry|thirsty|full]!|when you need food
thirsty|tørst|Can I have some water? I'm [thirsty|hungry|full].|when you need something to drink
full|mett|No more cake, thank you. I'm [full|hungry|thirsty].|when you can't eat any more
knife|kniv|Cut the meat with a [knife|spoon|cup].|a sharp tool you cut with|🔪
fork|gaffel|You eat spaghetti with a [fork|knife|glass].|a tool with three or four points that you eat with
spoon|skje|You eat soup with a [spoon|fork|plate].|a tool you eat soup with|🥄
plate|tallerken|Put the food on your [plate|fork|bottle].|a flat round thing you eat from
delicious/tasty/yummy|kjempegod (om mat)|This cake is [delicious|terrible|thirsty]! Can I have some more?|tasting very, very good
sour|sur (om smak)|Lemons are [sour|sweet|salty].|with a taste like lemons
sweet|søt (om smak)|Honey and sugar are [sweet|sour|salty].|with a taste like sugar
crisps/chips/potato chips|potetgull|We bought a bag of [crisps|soup|milk] for the film.|thin, dry pieces of fried potato from a bag
recipe|oppskrift|Follow the [recipe|menu|receipt] step by step to make the pancakes.|it tells you how to cook something
menu|meny|Can we see the [menu|recipe|kitchen], please? We want to order.|a list of the food you can buy in a restaurant
bill/check|regning (på restaurant)|Could we have the [bill|menu|table], please? We want to pay.|a piece of paper that says how much you must pay
boil/cook|å koke|[Boil|Fry|Bake] the potatoes in water for twenty minutes.|to cook something in very hot water
bake|å bake|We [bake|boil|drink] bread in the oven.|to cook bread or cakes in the oven
starving/very hungry|skrubbsulten|I haven't eaten since yesterday. I'm [starving|sour|sweet]!|very, very hungry
`, `
Frukt og bær|apple, strawberry, grapes, pear, banana
Grønnsaker|carrot, potato, onion, peas, cabbage
Det man spiser med|knife, fork, spoon, plate
Smaker|sweet, sour, salty, bitter
`, [replikk(MATKJOP), (r, n) => replikk(MATKJOP)(r, n)]);

/* ---------- Klokka, dager og datoer ---------- */
const TALLEN = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const NOTALL = ["", "ett", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve", "tolv"];
const DAGER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], DAGNO = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"];
const MND = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], MNDNO = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
const ORDEN = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth", "twenty-first", "twenty-second", "twenty-third", "twenty-fourth", "twenty-fifth", "twenty-sixth", "twenty-seventh", "twenty-eighth", "twenty-ninth", "thirtieth", "thirty-first"];
const kortOrden = d => d + (d % 100 > 10 && d % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][d % 10] || "th");
const nesteT = h => h % 12 + 1;
const klEn = (h, m) => { const t = m === 15 || m === 45 ? "quarter" : m < 30 ? m < 21 ? TALLEN[m] : "twenty-five" : m === 35 ? "twenty-five" : TALLEN[60 - m]; return m === 0 ? TALLEN[h] + " o'clock" : m === 30 ? "half past " + TALLEN[h] : m < 30 ? `${t} past ${TALLEN[h]}` : `${t} to ${TALLEN[nesteT(h)]}`; };
const klNo = (h, m) => { const n = NOTALL[nesteT(h)], d = NOTALL[h]; return { 0: d, 5: "fem over " + d, 10: "ti over " + d, 15: "kvart over " + d, 20: "ti på halv " + n, 25: "fem på halv " + n, 30: "halv " + n, 35: "fem over halv " + n, 40: "ti over halv " + n, 45: "kvart på " + n, 50: "ti på " + n, 55: "fem på " + n }[m]; };
const digi = (h, m) => h + "." + String(m).padStart(2, "0");
const klGodta = (h, m) => { const s = klEn(h, m), mt = { 5: "oh five", 10: "ten", 20: "twenty", 25: "twenty-five", 35: "thirty-five", 40: "forty", 50: "fifty", 55: "fifty-five" }[m], ut = [s, s.replace("quarter", "a quarter"), s.replace("twenty-five", "twenty five")]; if (m === 0) ut.push(TALLEN[h]); if (m === 30) ut.push(TALLEN[h] + " thirty"); if (m % 15 && m !== 30) ut.push(s.replace(/ (past|to) /, " minutes $1 ")); if (m === 15) ut.push(TALLEN[h] + " fifteen"); if (m === 45) ut.push(TALLEN[h] + " forty-five"); if (mt) ut.push(TALLEN[h] + " " + mt); ut.push(...ut.filter(x => / (past|to) /.test(x)).map(x => x.replace(" past ", " after ").replace(" to ", " till "))); return [...ut, ...ut.map(x => "it's " + x), ...ut.map(x => "it is " + x)]; };
const klFasit = (h, m) => [{ t: `Klokka er ${klNo(h, m)}. På engelsk: <${klEn(h, m)}>.`, f: F.klokke(h % 12, m, { s: 170 }) }, { t: m === 0 ? "Hele timer: <o'clock>." : m === 30 ? `På norsk sier vi halv ${NOTALL[nesteT(h)]}, og ser **framover**. På engelsk ser man **bakover**: Det er en halvtime **over** ${NOTALL[h]}: <half past ${TALLEN[h]}>.` : m < 30 ? `De første 30 minuttene sier man hvor mye det er **over** timen: <past ${TALLEN[h]}>.` : `Etter halv sier man hvor mye det er igjen **til** neste time: <to ${TALLEN[nesteT(h)]}>.` }];
const tidspunkt = (r, n) => [r.hel(1, 12), r.av(n === 1 ? [0, 30] : n === 2 ? [0, 15, 30, 30, 45] : [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55])];
const klFeil = (r, h, m) => [...new Set([klEn(nesteT(h), m), klEn(h, (60 - m) % 60), m === 30 ? klEn(nesteT(h), 15) : klEn(h, 30), klEn(h === 1 ? 12 : h - 1, m)])].filter(x => x !== klEn(h, m)).slice(0, 3);
const KL = {
  velg: (r, n) => { const [h, m] = tidspunkt(r, n); return V("Hva er klokka på engelsk?", klEn(h, m), klFeil(r, h, m), klFasit(h, m), { ...EN, fig: F.klokke(h % 12, m, { s: 170 }), hint: "Se først på den lange viseren: Har den passert halv ennå?" }); },
  stille: (r, n) => { const [h, m] = tidspunkt(r, n); return { type: "klokke", sp: `Still klokka: <It's ${klEn(h, m)}.>`, svar: [h, m], start: [h === 12 ? 6 : 12, 0], losning: klFasit(h, m), hint: "<past> betyr over, og <to> betyr at det er igjen til." }; },
  norsk: (r, n) => { const [h, m] = tidspunkt(r, Math.max(2, n)); return V(`Hva betyr <${klEn(h, m)}>?`, klNo(h, m), [...new Set([klNo(nesteT(h), m), klNo(h === 1 ? 12 : h - 1, m), klNo(h, (60 - m) % 60), klNo(h, m === 30 ? 15 : 30)])].filter(x => x !== klNo(h, m)).slice(0, 3), klFasit(h, m), { hint: "<half past> ser bakover. Halv på norsk ser framover." }); },
  skriv: (r, n) => { const [h, m] = tidspunkt(r, n); return TE(`Skriv klokkeslettet på engelsk med ord: **${klNo(h, m)}** (${digi(h, m)})`, klGodta(h, m), klFasit(h, m), { ...EN, hint: m === 30 ? "Start med <half past>." : m === 0 ? "Slutt med <o'clock>." : "Bruk <past> eller <to>." }); },
  dag: (r, n) => { const i = r.hel(0, 6), k = n < 3 ? r.av([1, -1]) : r.av([2, -2, 3]), s = (i + k + 7) % 7; return V(k === 1 ? `Which day comes after ${DAGER[i]}?`.replace(/.*/, x => `<${x}>`) : k === -1 ? `<Which day comes before ${DAGER[i]}?>` : `<Today is ${DAGER[i]}. Which day is it ${k === 2 ? "in two days" : k === 3 ? "in three days" : "was it two days ago"}?>`.replace("is it was it", "was it"), DAGER[s], andre(r, DAGER, [DAGER[s], DAGER[i]]), [{ t: `<${DAGER[i]}> er ${DAGNO[i]}. Svaret er ${DAGNO[s]}: <${DAGER[s]}>.` }], { ...EN, hint: "Si dagene i rekkefølge: <Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday>." }); },
  mndRekke: (r, n) => { const i = r.hel(0, 7), l = MND.slice(i, i + 5).filter((_, j) => n > 2 || j < 4); return RE("Sett månedene i rekkefølge.", l, [{ t: `<${l.join(", ")}>` }], { ...EN, hint: "Månedene likner på de norske. Pass på <May>, <June> og <July>." }); },
  dagRekke: r => { const i = r.hel(0, 3), l = DAGER.slice(i, i + 4); return RE("Sett ukedagene i rekkefølge.", l, [{ t: `<${l.join(", ")}>` }], { ...EN, hint: "Mandag, fredag og søndag likner på norsk. Tirsdag er <Tuesday>, og torsdag er <Thursday>." }); },
  orden: (r, n) => { const d = n < 4 ? r.hel(1, 12) : r.hel(1, 31); return V(`Hvilket ord er det samme som <${kortOrden(d)}>?`, ORDEN[d], [TALLEN[d] || ORDEN[d - 1], ORDEN[d === 1 ? 2 : d - 1], ORDEN[Math.min(31, d + 1)]].filter((x, i, a) => x && x !== ORDEN[d] && a.indexOf(x) === i), [{ t: `<${kortOrden(d)}> leses <${ORDEN[d]}>. Det er ordenstallet «${d}.»` }, { t: "De tre første er spesielle: <first, second, third>. De går igjen i 21, 22, 23 og 31. Resten slutter på <-th>." }], { ...EN, hint: "Se på de to bokstavene etter tallet." }); },
  dato: (r, n) => { const d = r.hel(1, 28), m = r.hel(0, 11), s = `the ${ORDEN[d]} of ${MND[m]}`, g = MND[(m + r.hel(1, 11)) % 12]; return V(`Hvordan leser du datoen **${d}. ${MNDNO[m]}** på engelsk?`, s, [`the ${TALLEN[d] || ORDEN[d + 1]} of ${MND[m]}`, `the ${ORDEN[d + 1]} of ${MND[m]}`, `the ${ORDEN[d]} of ${g}`].filter((x, i, a) => x !== s && a.indexOf(x) === i), [{ t: `${d}. = <${ORDEN[d]}>, og ${MNDNO[m]} = <${MND[m]}>. Altså <${s}>.` }, { t: "Måneder og ukedager har stor forbokstav på engelsk." }], { ...EN, hint: "Datoer bruker ordenstall: første, andre, tredje." }); },
  datoSkriv: (r, n) => { const d = r.hel(1, 31), m = r.hel(0, 11); if (m === 1 && d > 28 || [3, 5, 8, 10].includes(m) && d > 30) return KL.datoSkriv(r, n); return TE(`Skriv måneden som mangler, slik den skal skrives på engelsk.\n\n${d}. ${MNDNO[m]} = <the ${kortOrden(d)} of ____>`, MND[m], [{ t: `${stor(MNDNO[m])} heter <${MND[m]}>, med stor forbokstav.` }], { ...EN, noye: true, hint: `Den begynner på stor **${MND[m][0]}**.` }); },
  plan: (r, n) => { const h = r.hel(3, 7), m = r.av([0, 15, 30, 45]), v = r.av(n > 4 ? [45, 75, 90, 105, 100] : [30, 45, 60, 90]), hva = r.av(["The film", "The match", "The concert", "Football practice", "The swimming lesson", "The party"]), t = h * 60 + m + v, H = Math.floor(t / 60), M = t % 60, lengde = { 30: "half an hour", 45: "forty-five minutes", 60: "one hour", 75: "an hour and fifteen minutes", 90: "an hour and a half", 105: "an hour and forty-five minutes", 100: "an hour and forty minutes" }[v]; return V(`<${hva} starts at ${klEn(h, m)} and lasts ${lengde}. When does it end?>`, "At " + klEn(H, M), [klEn(H, (M + 30) % 60), klEn(nesteT(H), M), klEn(h, m)].filter((x, i, a) => x !== klEn(H, M) && a.indexOf(x) === i).map(x => "At " + x), [{ t: `Start: ${digi(h, m)}. Det varer ${v} minutter. ${digi(h, m)} pluss ${v} minutter er ${digi(H, M)}.` }, { t: `${digi(H, M)} er <${klEn(H, M)}> på engelsk (${klNo(H, M)}).`, f: F.klokke(H % 12, M, { s: 130 }) }], { ...EN, hint: "Finn starttiden i tall først, og legg til." }); },
  hor: (r, n) => { const [h, m] = tidspunkt(r, n), s = r.av(["The bus leaves at", "Let's meet at", "The lesson starts at", "We have dinner at", "The shop opens at"]); return V("Lytt. Hvilken tid hører du?", digi(h, m), [digi(nesteT(h), m), digi(h === 1 ? 12 : h - 1, m), digi(h, m === 0 ? 30 : (60 - m) % 60)].filter((x, i, a) => x !== digi(h, m) && a.indexOf(x) === i), klFasit(h, m), { ...hor(`${s} ${klEn(h, m)}.`), hint: "Hør etter <past>, <to> eller <o'clock>." }); }
};
ferdighet({
  ...T5, id: "e5-tid", kap: "Ord fra hverdagen", navn: "Time, days and dates", ikon: "🕗", om: "Klokka, ukedagene, månedene og datoer.",
  forklar: () => [
    { t: "Hele timer er lett: <It's eight o'clock.> Etter timen sier du <past>, og før neste time sier du <to>.", f: `<div style="display:flex;gap:10px;justify-content:center">${[[8, 0], [8, 15], [8, 45]].map(([h, m], i) => `<div ${an("inn", i * .6)}flex:1 1 0;min-width:0;max-width:150px;text-align:center;font-weight:700">${F.klokke(h, m, { s: 170 })}${TT(`<${klEn(h, m)}>`)}</div>`).join("")}</div>` },
    { t: "**Fella for alle nordmenn er halv.** På norsk er halv ni en halvtime **før** ni. På engelsk er <half past eight> en halvtime **etter** åtte. Det er samme klokkeslett!", f: `<div style="display:flex;gap:18px;justify-content:center;align-items:center;flex-wrap:wrap;font-weight:700">${F.klokke(8, 30, { s: 140 })}<div ${an("inn", .8)}text-align:left;line-height:1.8">8.30<br>norsk: halv <b style="color:var(--rod)">ni</b><br>${TT("engelsk: <half past eight>")}</div></div>` },
    { t: "Ukedager og måneder har **stor forbokstav** på engelsk: <Monday>, <May>. Mange blander <Tuesday> (tirsdag) og <Thursday> (torsdag).", f: tab([["mandag", "<Monday>"], ["tirsdag", "<Tuesday>"], ["onsdag", "<Wednesday>"], ["torsdag", "<Thursday>"]], { topp: false }) },
    { t: "Datoer bruker ordenstall. De tre første er spesielle, også i <twenty-first>. Resten slutter på <-th>.", f: tab([["Kort", "Leses"], ["<1st>", "<first>"], ["<2nd>", "<second>"], ["<3rd>", "<third>"], ["<4th>", "<fourth>"], ["<12th>", "<twelfth>"]]) },
    { t: "Slik leser du en hel dato: 17. mai er <the seventeenth of May>. Man skriver den ofte <17th May> eller <May 17th>.", f: setn([["the", "graa"], ["seventeenth", "lilla", "ordenstall"], ["of", "graa"], ["May", "gronn", "stor forbokstav"]]) }
  ],
  oppgave: grader([[KL.velg, KL.stille, KL.dag, KL.dagRekke, KL.velg], [KL.velg, KL.stille, KL.norsk, KL.mndRekke, KL.hor, KL.dag], [KL.velg, KL.norsk, KL.skriv, KL.orden, KL.dato, KL.hor, KL.dag], [KL.skriv, KL.stille, KL.dato, KL.datoSkriv, KL.plan, KL.dag, KL.orden], [KL.plan, KL.skriv, KL.norsk, KL.datoSkriv, KL.plan, KL.hor]]),
  rask: (r, n) => { const [h, m] = tidspunkt(r, n + 1), f = klFeil(r, h, m); return { q: klNo(h, m), svar: `<${klEn(h, m)}>`, feil: f.map(x => `<${x}>`) }; }
});
/* ---------- Verb: grunnform | han/hun | -ing | fortid | det man gjør (skilt med ;) | norsk ---------- */
const VB = R(`
play|plays|playing|played|football;the guitar;chess|spiller
walk|walks|walking|walked|to school;in the park|går
clean|cleans|cleaning|cleaned|the kitchen;the bathroom|vasker
help|helps|helping|helped|at home;in the garden|hjelper til
cook|cooks|cooking|cooked|dinner;pasta|lager
listen|listens|listening|listened|to music;to the radio|hører på
talk|talks|talking|talked|to friends;on the phone|snakker
paint|paints|painting|painted|pictures;the fence|maler
call|calls|calling|called|Grandma;a friend|ringer
work|works|working|worked|in the garden;in a shop|jobber
wash|washes|washing|washed|the car;the dishes|vasker
watch|watches|watching|watched|the news;a film|ser på
brush|brushes|brushing|brushed|the dog;the horse|børster
finish|finishes|finishing|finished|the homework;the game|gjør ferdig
fix|fixes|fixing|fixed|bikes;old computers|reparerer
study|studies|studying|studied|maths;English|leser på
carry|carries|carrying|carried|heavy bags;the food inside|bærer
tidy|tidies|tidying|tidied|the living room;the garage|rydder
bake|bakes|baking|baked|bread;a cake|baker
dance|dances|dancing|danced|in the living room;with friends|danser
practise|practises|practising|practised|the piano;judo|øver på
skate|skates|skating|skated|on the lake;in the park|går på skøyter
shop|shops|shopping|shopped|for food;for clothes|handler
jog|jogs|jogging|jogged|in the forest;on the beach|jogger
`).map(([v, s, ing, ed, o, no]) => ({ v, s, ing, ed, o: o.split(";"), no }));
const SUBJ = R(`I|0|jeg\nYou|0|du\nWe|0|vi\nThey|0|de\nMy friends|0|vennene mine\nMaya and Adam|0|to personer = de\nHe|1|han\nShe|1|hun\nMy brother|1|broren min = han\nAisha|1|hun\nMy uncle|1|onkelen min = han\nOur neighbour|1|naboen vår = han eller hun`).map(([s, t, no]) => ({ s, t: +t, no }));
const NAAR = ["every day", "every morning", "after school", "on Saturdays", "every weekend", "in the evening"];
const formN = (v, q) => q.t ? v.s : v.v, erS = (v, q) => q.t ? `<${q.s}> er én person (${q.no}), altså <he/she/it>. Da får verbet <-s>: <${v.s}>.` : `<${q.s}> er ikke <he/she/it>. Da får verbet ingen <-s>: <${v.v}>.`;
const stavS = v => v.s.endsWith("ies") ? `<${v.v}> slutter på konsonant + y. Da blir y til i, og vi legger til <-es>: <${v.s}>.` : v.s === v.v + "es" ? `<${v.v}> slutter på <${/(sh|ch|x|ss|o)$/.exec(v.v)[0]}>. Da legger vi til <-es>: <${v.s}>.` : `Vanligvis legger vi bare til <-s>: <${v.v} – ${v.s}>.`;

/* ---------- Presens ---------- */
const PRES = bank(`
She [likes|like|liking] pizza.|s
I [like|likes|liking] apples.|0
My dad [works|work|working] in a school.|s
They [live|lives|living] in Bergen.|0
We [have|has|having] two cats.|0
He [has|have|haves] a new bike.|har
The dog [sleeps|sleep|sleeping] on the sofa every night.|s
Kofi [speaks|speak|speaking] three languages.|s
My cousins [live|lives|living] in London.|0
The shop [opens|open|opening] at nine every day.|s
My sister [goes|go|gos] to bed at nine.|es
She [does|do|dos] her homework before dinner.|es
The bus [stops|stop|stopping] here every ten minutes.|s
Water [freezes|freeze|freezing] at zero degrees.|s
Karim and Sam [play|plays|playing] in the same band.|0
The baby [cries|crys|cry] at night.|ies
Mr Brown [teaches|teachs|teach] maths.|es
A plane [flies|flys|fly] faster than a bird.|ies
My parents [drink|drinks|drinking] coffee every morning.|0
Everybody [knows|know|knowing] this song.|ev
The children in my class [wear|wears|wearing] slippers indoors.|0
One of my friends [has|have|haves] a snake.|en
My teacher [runs|run|running] three times a week.|s
Nobody in my family [plays|play|playing] tennis.|ev
My aunt never [watches|watchs|watch] horror films.|es
The Earth [goes|go|gos] round the sun.|es
`, { s: "Én person eller ting (<he/she/it>): Verbet får <-s>.", 0: "<I, you, we, they> og flere personer: Verbet får ingen <-s>.", har: "<have> blir til <has> med <he/she/it>.", es: "Etter <o, ch, sh, x> og <ss> legger vi til <-es>: <goes, teaches, washes>.", ies: "Konsonant + y blir til <-ies>: <cry – cries, fly – flies>.", ev: "<Everybody> og <nobody> regnes som én person: Verbet får <-s>.", en: "Her er det <one> som bestemmer: én av vennene. Verbet får <-s>." }, "Spør deg: Kan du bytte ut med <he, she> eller <it>? Da skal verbet ha <-s>.");
const PR = {
  fyll: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), t = r.av(NAAR), a = formN(v, q), b = q.t ? v.v : v.s; return FY("Velg riktig form av verbet.", `${q.s} [${a}|${b}|${v.ing}] ${o} ${t}.`, [{ t: erS(v, q) }, { t: `<${q.s} ${a} ${o} ${t}.>` }], { hint: "Bytt ut personen med <he, she, it> eller <they>. Hva passer?", hvis: { [b]: erS(v, q), [v.ing]: "Formen med <-ing> trenger <am, is> eller <are> foran seg." } }); },
  skriv: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), t = r.av(NAAR); return TE(`Skriv riktig form av <${v.v}>.\n\n<${q.s} ____ ${o} ${t}.>`, formN(v, q), [{ t: erS(v, q) }, ...(q.t ? [{ t: stavS(v) }] : [])], { ...EN, hint: "Det handler om noe som skjer ofte. Se på hvem som gjør det." }); },
  stav: (r, n) => { const v = r.av(n < 3 ? VB.slice(0, 18) : VB.slice(8)), gale = [v.v + "s", v.v + "es", v.v.replace(/y$/, "i") + "es", v.v.replace(/y$/, "ys"), v.v].filter((x, i, a) => x !== v.s && a.indexOf(x) === i).slice(0, 3); return V(`Hvordan skriver vi <${v.v}> etter <she>?\n\n<She ____ ${v.o[0]}.>`, v.s, gale, [{ t: stavS(v) }], { ...EN, hint: "Se på den siste bokstaven i verbet, og bokstaven foran." }); },
  hvem: (r, n) => { const v = r.av(vindu(VB, n)), en = r.sjanse(.5), a = SUBJ.filter(q => !!q.t === en), b = SUBJ.filter(q => !!q.t !== en), l = r.trekk(a, 2); return FV(`Hvem kan stå først i setningen?\n\n<____ ${en ? v.s : v.v} ${r.av(v.o)} ${r.av(NAAR)}.>`, l.map(q => q.s), r.trekk(b, 3).map(q => q.s), [{ t: en ? `<${v.s}> slutter på <-s>, så det må være én person: <${l.map(q => q.s).join(", ")}>.` : `<${v.v}> har ingen <-s>, så det må være <I, you, we, they> eller flere personer: <${l.map(q => q.s).join(", ")}>.` }], { ...EN, hint: en ? "Verbet har <-s>. Hva betyr det?" : "Verbet har ikke <-s>. Hva betyr det?" }); },
  sorter: (r, n) => { const v = r.trekk(vindu(VB, n), 3), w = r.trekk(VB.filter(x => !v.includes(x)), 3); return SO("Hvilke former hører til hvem?", ["I / we / they …", "he / she / it …"], [...v.map(x => [x.v, 0]), ...w.map(x => [x.s, 1])], [{ t: `Med <-s>: <${w.map(x => x.s).join(", ")}>. De hører til <he/she/it>.` }], { ...EN, hint: "<-s> på verbet hører til <he, she> og <it>." }); }
};
ferdighet({
  ...T5, id: "e5-presens", kap: "Verb og setninger", navn: "Every day: she plays", ikon: "+s", om: "Fortell hva folk pleier å gjøre, med riktig verb.",
  forklar: () => [
    { t: "Når noe skjer **ofte** eller **alltid**, bruker vi verbet i presens. Det er samme form for nesten alle.", f: tab([["<I>", "<play>"], ["<you>", "<play>"], ["<we>", "<play>"], ["<they>", "<play>"]], { topp: false }) },
    { t: "Men med <he, she> og <it> får verbet en **-s**. Det gjelder ikke <I> og <you>, selv om det også er én person.", f: linjer([["I", ["play", "bla"], "football."], ["She", ["plays", "rod", "+ s"], "football."], ["My brother", ["plays", "rod", "min bror = he"], "football."]]) },
    { t: "Noen ganger må vi skrive litt mer enn bare s, så ordet blir lett å si.", f: tab([["Slutter på", "Regel", "Eksempel"], ["ch, sh, x, ss, o", "+ es", "<watch – watches>"], ["konsonant + y", "y blir til ies", "<study – studies>"], ["have", "uregelrett", "<have – has>"]]) },
    { t: "**Vanlig feil:** Norske verb er like for alle: jeg spiller, hun spiller. Derfor glemmer mange s-en på engelsk.", f: feilrett([["She play football.", "She plays football."], ["My dad work here.", "My dad works here."]]) }
  ],
  oppgave: grader([[PR.fyll, PR.fyll, PR.sorter, PR.hvem], [PR.fyll, PR.skriv, PR.hvem, PR.sorter, B.velg(PRES)], [PR.skriv, PR.stav, B.fyll(PRES), B.velg(PRES), B.finn(PRES)], [PR.skriv, PR.stav, B.rett(PRES), B.finn(PRES), B.flere(PRES)], [B.rett(PRES), B.fylle(PRES, 3), B.flere(PRES), PR.skriv]]),
  rask: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), a = formN(v, q); return { q: `<${q.s} … (${v.v})>`, svar: a, feil: [q.t ? v.v : v.s, v.ing] }; }
});

/* ---------- Akkurat nå: -ing ---------- */
const BE = q => q.s === "I" ? "am" : q.t ? "is" : "are";
const stavIng = v => v.ing === v.v + "ing" ? `<${v.v}> + <ing> = <${v.ing}>.` : v.v.endsWith("e") ? `<${v.v}> slutter på en stum e. Den faller bort: <${v.ing}>.` : `Kort vokal og én konsonant til slutt: Konsonanten dobles: <${v.v} – ${v.ing}>.`;
const ING = bank(`
Look! It [is raining|rains|is rain].|n
I [am reading|read|am read] a book right now.|n
Be quiet! The baby [is sleeping|sleeps|is sleep].|n
They [are playing|is playing|are play] outside now.|n
She [is writing|is writeing|is writting] a letter.|e
He [is running|is runing|runing] very fast!|dob
We [are having|is having|are haveing] lunch at the moment.|e
Where is Dad? He [is making|makes|is makeing] dinner.|e
Listen! Somebody [is singing|sings|is sing].|n
I [am sitting|am siting|sitting] next to Karim.|dob
What [are you doing|do you do|you are doing] right now?|sp
[Are you listening|Do you listening|You are listen] to me now?|sp
My sister [isn't sleeping|don't sleeping|doesn't sleeping]. She is reading.|nei
They [are swimming|are swiming|swim] in the lake right now.|dob
We usually walk to school, but today we [are taking|take|are takeing] the bus.|naa
I [play|am playing|playing] tennis every Tuesday.|vane
Adam always [wears|is wear|wearing] a cap.|vane
I [am not watching|not watching|don't watching] TV. You can turn it off.|nei
She [wants|is wanting|want] a new phone.|til
I [know|am knowing|knows] the answer!|til
Do you [like|liking|are liking] this song?|til
He normally drinks tea, but now he [is drinking|drinks|drinking] coffee.|naa
`, { n: "Noe skjer akkurat nå: <am/is/are> + verb med <-ing>.", e: "Stum e til slutt faller bort før <-ing>: <write – writing>.", dob: "Kort vokal og én konsonant: doble konsonanten: <run – running>.", sp: "I spørsmål bytter <am/is/are> plass med personen: <Are you …ing?>", nei: "Nekting: Sett <not> etter <am/is/are>: <She isn't sleeping.>", naa: "<today> og <now> viser at dette er noe som skjer akkurat nå, ikke det vanlige.", vane: "<every Tuesday> og <always> viser at det er en vane. Da bruker vi presens uten <-ing>.", til: "<want, know, like> er noe man føler eller tenker, ikke noe man holder på med. Da bruker vi vanligvis ikke <-ing>." }, "Skjer det akkurat nå, eller er det en vane? Se etter tidsord.");
const NAADA = R(`now|0\nright now|0\nat the moment|0\nevery day|1\non Mondays|1\nevery weekend|1\nafter school every day|1`);
const IN = {
  fyll: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), b = BE(q); return FY("Hva passer? Det skjer akkurat nå.", `${q.s} [${b}|${b === "is" ? "are" : "is"}|${b === "am" ? "are" : "am"}] ${v.ing} ${o} right now.`, [{ t: `<${q.s}> bruker <${b}>: <${q.s} ${b} ${v.ing} ${o} right now.>` }], { hint: "<I am, you are, he/she/it is, we/they are>." }); },
  skriv: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), b = BE(q); return TE(`Skriv <${v.v}> med <-ing>.\n\n<${q.s} ${b} ____ ${o} right now.>`, v.ing, [{ t: stavIng(v) }, { t: `<${q.s} ${b} ${v.ing} ${o} right now.>` }], { ...EN, hint: "Slutter verbet på e? Eller på kort vokal og én konsonant?" }); },
  hele: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), b = BE(q); return TE(`Skriv om setningen, så den handler om akkurat nå.\n\n<${q.s} ${formN(v, q)} ${o} every day.>\n<${q.s} ____ ${o} right now.>\n\nSkriv det som mangler (to ord).`, `${b} ${v.ing}`, [{ t: `Akkurat nå: <${b}> + <${v.ing}>.` }, { t: stavIng(v) }], { ...EN, hint: "Du trenger <am, is> eller <are>, og verbet med <-ing>." }); },
  tid: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), [t, vane] = r.av(NAADA), a = formN(v, q), c = `${BE(q)} ${v.ing}`; return FY("Vane eller akkurat nå?", `${q.s} [${+vane ? a : c}|${+vane ? c : a}] ${o} ${t}.`, [{ t: +vane ? `<${t}> er en vane. Da bruker vi <${a}>.` : `<${t}> betyr at det skjer nå. Da bruker vi <${c}>.` }], { hint: `Hva forteller <${t}>?` }); },
  stav: (r, n) => { const v = r.av(vindu(VB.filter(x => x.ing !== x.v + "ing").concat(n < 4 ? VB.slice(0, 8) : [{ v: "swim", ing: "swimming", o: ["in the lake"] }, { v: "write", ing: "writing", o: ["a letter"] }, { v: "run", ing: "running", o: ["in the park"] }, { v: "sit", ing: "sitting", o: ["on a bench"] }, { v: "drive", ing: "driving", o: ["to work"] }, { v: "win", ing: "winning", o: ["the match"] }]), n, 12)), k = v.v.replace(/e$/, ""), gale = [v.v + "ing", k + "ing", k + k.slice(-1) + "ing"].filter((x, i, a) => x !== v.ing && a.indexOf(x) === i); return V(`Hvordan skriver du <${v.v}> med <-ing>?`, v.ing, gale.length > 1 ? gale : [...gale, v.v + "eing"], [{ t: stavIng(v) }], { ...EN, hint: "Stum e faller bort. Kort vokal og én konsonant: doble." }); },
  sorter: (r, n) => { const l = r.trekk(R(`every day|0\nright now|1\nat the moment|1\non Sundays|0\nusually|0\nLook!|1\nalways|0\nnow|1\nListen!|1\nevery summer|0\noften|0\nnever|0`), n < 3 ? 6 : 8); if (!l.some(x => x[1] === "0") || !l.some(x => x[1] === "1")) return IN.sorter(r, n); return SO("Hvilke tidsord hører til hva?", ["she plays (vane)", "she is playing (nå)"], l.map(([a, b]) => [a, +b]), [{ t: `Vaner: <${l.filter(x => x[1] === "0").map(x => x[0]).join(", ")}>` }, { t: `Akkurat nå: <${l.filter(x => x[1] === "1").map(x => x[0]).join(", ")}>` }], { ...EN, hint: "Når noen roper <Look!> eller <Listen!>, skjer det noe akkurat nå." }); }
};
ferdighet({
  ...T5, id: "e5-ing", kap: "Verb og setninger", navn: "Right now: -ing", ikon: "-ing", om: "Fortell hva som skjer akkurat nå.",
  forklar: () => [
    { t: "Når noe skjer **akkurat nå**, bruker engelsk to ord: <am, is> eller <are>, og verbet med <-ing>. På norsk sier vi bare «jeg leser» eller «jeg holder på å lese».", f: linjer([["I", ["am", "bla"], [`reading`, "rod"], "a book."], ["She", ["is", "bla"], ["sleeping", "rod"], "."], ["They", ["are", "bla"], ["playing", "rod"], "outside."]]) },
    { t: "Sammenlign: Det du **pleier** å gjøre, og det du gjør **nå**.", f: spalter([["Vane", "oransje", ["<I read every day.>", "<She plays on Mondays.>"]], ["Akkurat nå", "gronn", ["<I am reading now.>", "<She is playing right now.>"]]]) },
    { t: "**Skrivemåten:** Stum e faller bort. Etter kort vokal dobles konsonanten.", f: tab([["Verb", "Med -ing", "Hvorfor"], ["<play>", "<playing>", "bare legg til"], ["<write>", "<writing>", "e faller bort"], ["<run>", "<running>", "n dobles"]]) },
    { t: "**Vanlig feil:** Å glemme <am/is/are>, eller å bruke <-ing> om en vane.", f: feilrett([["I reading a book.", "I am reading a book."], ["I am playing tennis every Monday.", "I play tennis every Monday."]]) }
  ],
  oppgave: grader([[IN.fyll, IN.fyll, IN.skriv, B.velg(ING), IN.sorter], [IN.fyll, IN.skriv, IN.stav, IN.sorter, B.fyll(ING)], [IN.skriv, IN.tid, IN.stav, B.velg(ING), B.rett(ING)], [IN.hele, IN.tid, IN.stav, B.rett(ING), B.flere(ING)], [IN.hele, B.fylle(ING, 3), B.rett(ING), B.flere(ING), IN.tid]]),
  rask: (r, n) => { const v = r.av(n < 3 ? VB : VB.slice(8)), k = v.v.replace(/e$/, ""), g = [v.v + "ing", k + "ing", k + k.slice(-1) + "ing", v.v + "eing"].filter((x, i, a) => x !== v.ing && a.indexOf(x) === i); return { q: `<${v.v}> + -ing`, svar: v.ing, feil: g.slice(0, 2) }; }
});

/* ---------- Do, does og don't ---------- */
const DOB = bank(`
[Do|Does|Are] you like fish?|do
[Does|Do|Is] she live here?|does
I [don't|doesn't|am not] like spiders.|do
He [doesn't|don't|isn't] eat meat.|does
[Do|Does|Are] they play in a band?|do
We [don't|doesn't|aren't] go to school on Sundays.|do
[Does|Do|Is] your brother play tennis?|does
Where [do|does|are] you live?|do
What time [does|do|is] the film start?|does
Does he [like|likes|liking] music?|g
She doesn't [drink|drinks|drinking] coffee.|g
What [does|do|is] this word mean?|does
Why [don't|doesn't|aren't] you ask the teacher?|do
My parents [don't|doesn't|aren't] speak French.|do
Does the bus [stop|stops|stopping] here?|g
How often [do|does|are] your cousins visit you?|do
[Are|Do|Does] you hungry?|be
[Is|Does|Do] your sister at home?|be
How much [does|do|is] it cost?|does
Nora doesn't [have|has|having] any pets.|g
When [does|do|is] your aunt get up?|does
The dog doesn't [bite|bites|biting].|g
We [aren't|don't|doesn't] tired yet.|be
Does anybody [know|knows|knowing] the answer?|g
`, { do: "<I, you, we, they> og flere: <do> eller <don't>.", does: "<He, she, it> og én person: <does> eller <doesn't>.", g: "Når <does> er med, har <does> alt fått s-en. Da skal hovedverbet stå uten <-s>.", be: "Når setningen har <am/is/are>, trenger vi ikke <do>. Vi bytter bare plass eller legger til <not>." }, "Hvem handler det om? Én person: <does>. Ellers: <do>. Og se om setningen har et vanlig verb.");
const HV = R(`Where|hvor\nWhen|når\nWhat|hva\nWho|hvem\nWhy|hvorfor\nHow often|hvor ofte\nHow many|hvor mange`);
const DO = {
  til: (r, n) => { const q = r.av(SUBJ.filter(x => x.s !== "I")), v = r.av(vindu(VB, n)), o = r.av(v.o), t = r.av(NAAR), d = q.t ? "Does" : "Do", s = q.s.replace(/^(You|We|They|He|She|My|Our)\b/, liten); return TE(`Gjør setningen om til et spørsmål.\n\n<${q.s} ${formN(v, q)} ${o} ${t}.>`, [s, s.replace(/^(my|our) /, "your ")].map(z => `${d} ${z} ${v.v} ${o} ${t}?`), [{ t: `Sett <${d}> først: <${d} ${s} ${v.v} ${o} ${t}?>` }, { t: q.t ? `<Does> tar s-en, så <${v.s}> blir til <${v.v}>.` : "Resten av setningen er helt lik." }], { ...EN, hint: "Begynn med <Do> eller <Does>. Verbet skal stå i grunnform." }); },
  nei: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), t = r.av(NAAR), d = q.t ? "doesn't" : "don't"; return TE(`Skriv at det **ikke** er slik.\n\n<${q.s} ${formN(v, q)} ${o} ${t}.>`, `${q.s} ${d} ${v.v} ${o} ${t}.`, [{ t: `<${d}> kommer foran verbet: <${q.s} ${d} ${v.v} ${o} ${t}.>` }, ...(q.t ? [{ t: `<doesn't> tar s-en, så <${v.s}> blir til <${v.v}>.` }] : [])], { ...EN, hint: "Bruk <don't> eller <doesn't> og verbet i grunnform." }); },
  fyll: (r, n) => { const q = r.av(SUBJ.filter(x => x.s !== "I")), v = r.av(vindu(VB, n)), o = r.av(v.o), a = q.t ? "Does" : "Do", s = q.s.replace(/^(You|We|They|He|She|My|Our)\b/, liten); return FY("<Do> eller <does>?", `[${a}|${q.t ? "Do" : "Does"}|${q.t ? "Is" : "Are"}] ${s} ${v.v} ${o}?`, [{ t: `<${q.s}>: ${q.t ? "én person (<he/she/it>) bruker <does>" : "bruker <do>"}. <${a} ${s} ${v.v} ${o}?>` }], { hint: "<he/she/it>: <does>. Ellers: <do>." }); },
  svar: (r, n) => { const q = r.av([["Do you", "I", "do", "don't"], ["Does she", "she", "does", "doesn't"], ["Does your dad", "he", "does", "doesn't"], ["Do they", "they", "do", "don't"], ["Do your friends", "they", "do", "don't"], ["Does Mei", "she", "does", "doesn't"], ["Are you", "I", "am", "'m not"], ["Is Karim", "he", "is", "isn't"], ["Can they", "they", "can", "can't"]]), be = /^(Are|Is)/.test(q[0]), kan = /^Can/.test(q[0]), h = be ? r.av(["at home", "tired", "ready"]) : r.av(["play tennis", "speak English", "live near here", "like fish"].map(x => x)), ja = r.sjanse(.5); const sv = ja ? `Yes, ${q[1]} ${q[2]}.` : q[3][0] === "'" ? `No, ${q[1]}'m not.` : `No, ${q[1]} ${q[3]}.`; const g = [ja ? `Yes, ${q[1]} ${be ? "do" : "am"}.` : `No, ${q[1]} ${q[3] === "doesn't" ? "do " : ""}not.`, `${ja ? "Yes" : "No"}, ${q[1] === "I" ? "you" : "I"} ${ja ? q[2] : q[1] === "I" ? be ? "isn't" : q[3] : be ? "isn't" : q[3]}.`, ja ? `Yes, ${q[1]} ${kan ? "does" : "can"}.` : `No, ${q[1]} ${kan ? "doesn't" : "can't"}.`]; return V(`Velg det korte svaret som passer.\n\n<${q[0]} ${h}?> (${ja ? "ja" : "nei"})`, sv, g.filter((x, i) => x !== sv && g.indexOf(x) === i), [{ t: `Korte svar bruker samme hjelpeverb som spørsmålet: <${q[0]} …?> – <${sv}>` }], { ...EN, hint: "Hvilket ord begynner spørsmålet med? Det går igjen i svaret." }); },
  hv: (r, n) => { const x = r.av(R(`Where do you live?|In Bergen.|Hvor\nWhen do you get up?|At seven o'clock.|Når\nWhat do you have for lunch?|Bread and cheese.|Hva\nWho do you sit next to?|Karim.|Hvem\nWhy do you like football?|Because it's fun.|Hvorfor\nHow often do you train?|Twice a week.|Hvor ofte\nHow many brothers do you have?|Two.|Hvor mange\nWhere does she work?|At the hospital.|Hvor\nWhen does the shop open?|At nine.|Når\nWhat does he do after school?|He plays chess.|Hva\nWhy does she take the bus?|Because it's far to walk.|Hvorfor\nHow often does it snow here?|Two or three times a year.|Hvor ofte`)), a = x[0].split(" ").slice(0, /^How/.test(x[0]) ? 2 : 1).join(" "), resten = x[0].slice(a.length); return FY(`Hvilket spørreord passer til svaret?`, `[${a}|${andre(r, HV.map(y => y[0]), a, 3).join("|")}]${resten}\n– ${x[1]}`, [{ t: `<${a}> betyr «${x[2].toLowerCase()}». Svaret <${x[1]}> passer til det.` }], { hint: "Se på svaret først: Er det et sted, en tid, en grunn eller et antall?" }); },
  bygg: byggSetn(byggbank(`
Do / you / like / cats?|Are, liking|Liker du katter?
Where / do / you / live?|are, living|Hvor bor du?
She / doesn't / like / milk.|don't, likes|Hun liker ikke melk.
What / do / you / eat / for breakfast?|does, are|Hva spiser du til frokost?
We / don't / have / a dog.|doesn't, not|Vi har ikke hund.
Does / your sister / play / the piano?|Do, plays|Spiller søsteren din piano?
When / does / the match / start?|do, starts|Når begynner kampen?
My dad / doesn't / drink / coffee.|don't, drinks|Pappaen min drikker ikke kaffe.
Why / do / you / walk / to school?|does, are|Hvorfor går du til fots til skolen?
How often / do / they / train?|does, are|Hvor ofte trener de?
What / does / this word / mean?|do, means|Hva betyr dette ordet?
What time / does / he / go / to bed?|do, goes|Når legger han seg?
Karim and Sam / don't / know / the answer.|doesn't, knows|Karim og Sam vet ikke svaret.
Why / doesn't / she / want / to join us?|don't, wants|Hvorfor vil hun ikke bli med oss?
`, "Spørsmål: (spørreord) + <do/does> + person + verb. Nekting: person + <don't/doesn't> + verb. Verbet står alltid i grunnform."))
};
ferdighet({
  ...T5, id: "e5-do", kap: "Verb og setninger", navn: "Do, does and don't", ikon: "❓", om: "Still spørsmål, og si at noe ikke er slik.",
  forklar: () => [
    { t: "På norsk snur vi bare setningen: «Du liker fisk» blir til «Liker du fisk?». Engelsk gjør ikke det. Der setter vi et hjelpeord foran: <Do>.", f: linjer([["You like fish."], [["Do", "rod", "hjelpeord"], "you like fish?"]]) },
    { t: "Med <he, she> og <it> heter det <does>. Se hva som skjer med s-en: Den **flytter** fra verbet til <does>.", f: linjer([["She like", ["s", "rod"], "fish."], ["Doe", ["s", "rod", "s-en flyttet hit"], "she like fish?"]]) },
    { t: "Nekting lages på samme måte: <don't> eller <doesn't> foran verbet.", f: linjer([["I", ["don't", "rod"], "like spiders."], ["He", ["doesn't", "rod"], "like spiders."]]) },
    { t: "Har setningen <am, is, are> eller <can>, trenger du ikke <do>.", f: prat("Nora: Are you hungry?\nSam: No, I'm not. Can you cook?\nNora: Yes, I can.") },
    { t: "**Vanlige feil:**", f: feilrett([["Like you fish?", "Do you like fish?"], ["She doesn't likes fish.", "She doesn't like fish."], ["I like not fish.", "I don't like fish."]]) }
  ],
  oppgave: grader([[DO.fyll, B.fyll(DOB), DO.svar, DO.bygg], [DO.fyll, DO.hv, B.fyll(DOB), DO.bygg, B.velg(DOB)], [DO.nei, DO.til, B.fyll(DOB), DO.svar, B.finn(DOB), DO.bygg], [DO.til, DO.nei, B.rett(DOB), DO.hv, DO.bygg, B.flere(DOB)], [DO.til, DO.nei, B.rett(DOB), B.fylle(DOB, 3), B.flere(DOB)]]),
  rask: (r, n) => { const q = r.av(SUBJ.filter(x => x.s !== "I")), nei = n > 2 && r.sjanse(.5), a = q.t ? nei ? "doesn't" : "does" : nei ? "don't" : "do"; return { q: nei ? `<${q.s} … like it.> (ikke)` : `<… ${q.s.replace(/^(You|We|They|He|She|My|Our)\b/, liten)} like it?>`, svar: a, feil: [q.t ? nei ? "don't" : "do" : nei ? "doesn't" : "does", nei ? "isn't" : "is"] }; }
});

/* ---------- Fortid: -ed, was og were ---------- */
const FOR = ["yesterday", "last weekend", "last week", "two days ago", "last night", "last Friday"];
const stavEd = v => v.ed === v.v + "ed" ? `<${v.v}> + <ed> = <${v.ed}>.` : v.ed === v.v + "d" ? `<${v.v}> slutter på e. Da legger vi bare til <-d>: <${v.ed}>.` : /ied$/.test(v.ed) ? `<${v.v}>: Konsonant + y blir til <-ied>: <${v.ed}>.` : `Kort vokal og én konsonant til slutt: Konsonanten dobles: <${v.v} – ${v.ed}>.`;
const FORT = bank(`
I [was|were|am] at home yesterday.|was
We [were|was|are] on holiday last week.|were
She [was|were|is] ill on Monday, but now she is fine.|was
They [were|was|are] very happy after the match.|were
It [was|were|is] cold last night.|was
You [were|was|are] late yesterday.|were
Yesterday we [played|play|plays] chess.|ed
Last night I [watched|watch|watching] a film.|ed
My friends [were|was|is] at the party.|were
He [lived|live|livde] in Oslo five years ago.|ed
The bus [stopped|stoped|stop] and we got on.|dob
She [tried|tryed|try] to open the door, but it was locked.|ied
We [travelled|travels|travel] to Scotland last summer.|ed
The baby [cried|cryed|cries] all night.|ied
I [dropped|droped|drop] my phone in the snow.|dob
[Were|Was|Did] you at school yesterday?|sp
There [was|were|is] a lot of snow last winter.|was
There [were|was|are] fifty people in the room when the lights went out.|were
Nora [wasn't|weren't|didn't] tired after the race.|nei
We [weren't|wasn't|didn't] ready when the taxi came.|nei
He [planned|planed|plans] the trip for months.|dob
She [hurried|hurryed|hurry] home because it was late.|ied
`, { was: "<I, he, she, it>: <was> i fortid. Med <there> er det som kommer etter, som bestemmer: <was> om én ting eller noe man ikke kan telle.", were: "<You, we, they> og flere: <were> i fortid.", ed: "Det er ferdig, så verbet skal stå i fortid: <-ed>.", dob: "Kort vokal og én konsonant: Konsonanten dobles før <-ed>: <stop – stopped>.", ied: "Konsonant + y blir til <-ied>: <try – tried>.", sp: "Spørsmål med <was/were>: Verbet kommer først: <Were you …?>", nei: "Nekting: <wasn't> med <I/he/she/it>, <weren't> med <you/we/they>." }, "Det handler om noe som er ferdig. Se på hvem det gjelder.");
const LYDED = R(`wanted|2\nneeded|2\nstarted|2\nwaited|2\npainted|2\nvisited|2\ndecided|2\nshouted|2\nplayed|1\ncleaned|1\nlived|1\nopened|1\ncalled|1\nlistened|1\nwalked|0\nwashed|0\nstopped|0\ncooked|0\nwatched|0\nlaughed|0\nhelped|0\ndanced|0`);
const galeEd = v => { const w = v.v, u = w.slice(0, -1); return (/e$/.test(w) ? [w + "ed", u + "d", u + "t"] : /[^aeiou]y$/.test(w) ? [w + "ed", w + "d", u + "ed"] : [w + "d", w + "ed", w + "t", w + w.slice(-1) + "ed"]).filter(x => x !== v.ed); };
const FO = {
  skriv: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), t = r.av(FOR); return TE(`Skriv <${v.v}> i fortid.\n\n<${q.s} ____ ${o} ${t}.>`, v.ed, [{ t: stavEd(v) }, { t: `I fortid er formen lik for alle: <${q.s} ${v.ed} ${o} ${t}.>` }], { ...EN, hint: "Legg til <-ed>. Se på slutten av verbet: e, y eller kort vokal?" }); },
  fyll: (r, n) => { const q = r.av(SUBJ), v = r.av(vindu(VB, n)), o = r.av(v.o), for0 = r.sjanse(.65), t = for0 ? r.av(FOR) : r.av(["every day", "every morning", "every weekend"]), a = for0 ? v.ed : formN(v, q), b = for0 ? formN(v, q) : v.ed; return FY("Nåtid eller fortid? Se på tidsordet.", `${q.s} [${a}|${b}|${v.ing}] ${o} ${t}.`, [{ t: for0 ? `<${t}> er fortid. Da bruker vi <${v.ed}>.` : `<${t}> er en vane. Da bruker vi presens: <${a}>.` }], { hint: `Hva betyr <${t}>?` }); },
  stav: (r, n) => { const v = r.av(n < 3 ? VB : VB.slice(9)), g = galeEd(v).slice(0, 3); return V(`Hvordan skriver du <${v.v}> i fortid?`, v.ed, g, [{ t: stavEd(v) }], { ...EN, hint: "Se på de to siste bokstavene i verbet." }); },
  waswere: (r, n) => { const q = r.av([...SUBJ, { s: "It", t: 1 }, { s: "The weather", t: 1 }, { s: "The children", t: 0 }]), en = q.t || q.s === "I", h = q.s === "It" || q.s === "The weather" ? r.av(["very cold", "nice", "terrible"]) : r.av(["at home", "tired", "at the cinema", "in the park", "very happy", "ready"]); return FY("<Was> eller <were>?", `${q.s} [${en ? "was" : "were"}|${en ? "were" : "was"}|${en ? "are" : "is"}] ${h} ${r.av(["yesterday", "last night", "last Sunday"])}.`, [{ t: en ? `<${q.s}> bruker <was>. Husk: <I was, he was, she was, it was>.` : `<${q.s}> bruker <were>. Husk: <you were, we were, they were>.` }], { hint: "<I, he, she, it>: <was>. Alle andre: <were>." }); },
  lyd: (r, n) => { const k = n < 4 ? [1, 2] : [0, 1, 2], l = k.flatMap(g => r.trekk(LYDED.filter(x => g === 1 && k.length === 2 ? x[1] !== "2" : +x[1] === g), k.length === 2 ? 3 : 2).map(x => [x[0], k.indexOf(g)])); return SO(k.length === 2 ? "Si ordene. Hører du en ekstra stavelse til slutt?" : "Si ordene. Hvordan høres <-ed> ut?", k.length === 2 ? ["ingen ekstra: play'd", "ekstra: want-ed"] : ["t: walk't", "d: play'd", "ekstra: want-ed"], l, [{ t: "Etter t og d høres <-ed> som en ekstra stavelse: <wanted, needed>." }, { t: "Etter stemte lyder høres det som d: <played, cleaned>. Etter ustemte lyder som k, p, s og ch høres det som t: <walked, stopped>." }], { ...EN, hint: "Se på lyden rett foran <-ed>. Er det t eller d, blir det en ekstra stavelse." }); }
};
ferdighet({
  ...T5, id: "e5-fortid", kap: "Verb og setninger", navn: "Yesterday: -ed, was, were", ikon: "⏪", om: "Fortell om noe som er ferdig.",
  forklar: () => [
    { t: "Når noe er **ferdig**, bruker vi fortid. De fleste verb får <-ed>. Formen er lik for alle: Ingen ekstra s!", f: tidslinje([[20, "I played", "rod"], [70, "I play", "bla"]], { naa: 70 }) },
    { t: "<Be> er spesielt og har to former i fortid: <was> og <were>.", f: spalter([["was", "bla", ["<I was>", "<he was>", "<she was>", "<it was>"]], ["were", "oransje", ["<you were>", "<we were>", "<they were>"]]]) },
    { t: "**Skrivemåten:** De samme mønstrene som før går igjen.", f: tab([["Verb", "Fortid", "Hvorfor"], ["<clean>", "<cleaned>", "+ ed"], ["<bake>", "<baked>", "e fra før: + d"], ["<study>", "<studied>", "y blir til i"], ["<stop>", "<stopped>", "p dobles"]]) },
    { t: "Vi sier ikke alltid e-en. <Played> høres ut som <play'd>. Bare etter t og d kommer det en ekstra stavelse: <wanted>, <needed>.", f: spalter([["t-lyd", "gronn", ["<walked>", "<stopped>"]], ["d-lyd", "bla", ["<played>", "<lived>"]], ["ekstra stavelse", "rod", ["<wanted>", "<needed>"]]]) },
    { t: "**Vanlige feil:**", f: feilrett([["We was at home yesterday.", "We were at home yesterday."], ["Yesterday I play football.", "Yesterday I played football."]]) }
  ],
  oppgave: grader([[FO.waswere, FO.fyll, FO.skriv, B.fyll(FORT)], [FO.waswere, FO.skriv, FO.stav, B.velg(FORT), FO.fyll], [FO.skriv, FO.stav, FO.lyd, B.fyll(FORT), B.finn(FORT), FO.fyll], [FO.skriv, FO.stav, FO.lyd, B.rett(FORT), B.flere(FORT)], [B.rett(FORT), B.fylle(FORT, 3), B.flere(FORT), FO.skriv, FO.lyd]]),
  rask: (r, n) => { const v = r.av(vindu(VB, n)), g = galeEd(v); return { q: `<${v.v}> i fortid`, svar: v.ed, feil: g.slice(0, 2) }; }
});
/* ---------- Flertall, a og an ---------- */
const FLT = R(`
book|books|s|bok
dog|dogs|s|hund
friend|friends|s|venn
car|cars|s|bil
game|games|s|spill
tree|trees|s|tre
apple|apples|s|eple
bus|buses|es|buss
box|boxes|es|eske
watch|watches|es|klokke
dish|dishes|es|fat
glass|glasses|es|glass
class|classes|es|klasse
brush|brushes|es|børste
sandwich|sandwiches|es|smørbrød
baby|babies|ies|baby
city|cities|ies|by
story|stories|ies|historie
family|families|ies|familie
party|parties|ies|fest
country|countries|ies|land
boy|boys|ys|gutt
key|keys|ys|nøkkel
monkey|monkeys|ys|ape
day|days|ys|dag
man|men|u|mann
woman|women|u|kvinne
child|children|u|barn
foot|feet|u|fot
tooth|teeth|u|tann
mouse|mice|u|mus
person|people|u|person
sheep|sheep|u|sau
knife|knives|v|kniv
wolf|wolves|v|ulv
leaf|leaves|v|blad
life|lives|v|liv
half|halves|v|halvdel
shelf|shelves|v|hylle
potato|potatoes|o|potet
tomato|tomatoes|o|tomat
hero|heroes|o|helt
`).map(([en, fl, k, no]) => ({ en, fl, k, no }));
const FLREG = { s: "De fleste ord får bare <-s>.", es: "Slutter ordet på <s, x, ch> eller <sh>, legger vi til <-es>, så det går an å si det.", ies: "Konsonant + y blir til <-ies>.", ys: "Er det en vokal foran y-en, får ordet bare <-s>.", u: "Dette ordet er uregelrett og må læres utenat.", v: "Mange ord på <-f> og <-fe> får <-ves> i flertall.", o: "Noen ord på <-o> får <-es>: <potatoes, tomatoes, heroes>." };
const flFeil = x => [x.en + "s", x.en + "es", x.en.replace(/y$/, "i") + "es", x.en.replace(/(f|fe)$/, "v") + "es", x.k === "u" ? x.fl + "s" : x.en, x.en].filter((y, i, a) => y !== x.fl && y !== "persons" && a.indexOf(y) === i);
const AAN = R(`an apple|vokallyd\na dog|konsonantlyd\nan egg|vokallyd\na pencil|konsonantlyd\nan orange|vokallyd\na cat|konsonantlyd\nan idea|vokallyd\nan umbrella|vokallyd\na banana|konsonantlyd\nan old car|vokallyd: Det er ordet rett etter som teller, her <old>\na big egg|konsonantlyd: Det er ordet rett etter som teller, her <big>\nan elephant|vokallyd\na new idea|konsonantlyd: Det er <new> som kommer rett etter\nan English book|vokallyd\nan interesting film|vokallyd\na house|konsonantlyd: h-en høres\nan hour|vokallyd: h-en er stum, så vi hører «aur»\na university|konsonantlyd: Det begynner med en j-lyd\na uniform|konsonantlyd: Det begynner med en j-lyd\nan honest answer|vokallyd: h-en er stum\na European country|konsonantlyd: Det begynner med en j-lyd\na useful tool|konsonantlyd: Det begynner med en j-lyd\nan unusual name|vokallyd\na one-way street|konsonantlyd: <one> begynner med en w-lyd`).map(([t, h]) => { const [a, ...o] = t.split(" "); return { a, o: o.join(" "), h }; });
const FLS = bank(`
I have two [dogs|dog|doges].|s
She has three [cats|cat|cates].|s
There are five [boxes|boxs|box] on the floor.|es
We waited for two [buses|buss|buss's].|es
How many [children|childs|childrens] are there in your class?|u
The [women|womans|womens] are talking.|u
My [feet|foots|feets] are cold.|u
Brush your [teeth|tooths|teeths] twice a day.|u
Two [people|persons's|peoples] are waiting outside.|u
We visited three [cities|citys|citis].|ies
The [babies|babys|babyes] are asleep.|ies
I can't find my [keys|keies|key's].|ys
These [knives|knifes|knive] are very sharp.|v
There were ten [sheep|sheeps|sheepes] in the field.|u
The [leaves|leafs|leafes] are falling from the trees.|v
We need six [tomatoes|tomatos|tomato] for the soup.|o
Farmers don't like [mice|mouses|mices].|u
I can see two [wolves|wolfs|wolfes] in the snow.|v
There are many [families|familys|famylies] in our street.|ies
I'd like some [information|informations|an information] about the trip.|t
Can you give me some [money|moneys|money's]?|t
All the [men|mans|mens] in the picture have hats.|u
`, { ...FLREG, t: "<information> og <money> kan ikke telles på engelsk. De har ingen flertallsform." }, "Se på slutten av ordet i entall. Eller er det et av de uregelrette?");
const FL = {
  velg: (r, n) => { const x = r.av(vindu(FLT, n, 16)); return V(`Hva heter <${x.en}> i flertall?\n\n<one ${x.en}, two ____>`, x.fl, flFeil(x).slice(0, 3), [{ t: `<one ${x.en}, two ${x.fl}>. ${FLREG[x.k]}` }], { ...EN, hint: "Se på de siste bokstavene. Eller må det læres utenat?" }); },
  skriv: (r, n) => { const x = r.av(vindu(FLT, n, 16)), k = r.hel(2, 9); return TE(`Skriv i flertall.\n\n<${TALLEN[k]} ____ (${x.en})>`, x.fl === "people" ? ["people", "persons"] : x.fl, [{ t: `<${TALLEN[k]} ${x.fl}>. ${FLREG[x.k]}` }], { ...EN, hint: "Bare s, <-es>, <-ies>, <-ves> eller noe helt eget?" }); },
  sorter: (r, n) => { const k = n < 3 ? ["s", "es"] : n < 4 ? ["es", "ies"] : ["ies", "u", "v"], N = { s: "+ s", es: "+ es", ies: "y blir ies", u: "uregelrett", v: "f blir ves" }; const l = k.flatMap((g, i) => r.trekk(FLT.filter(x => x.k === g && x.en !== x.fl), k.length > 2 ? 2 : 3).map(x => [x.en, i])); return SO("Hvordan lages flertall av disse ordene?", k.map(g => N[g]), l, l.map(([w]) => FLT.find(x => x.en === w)).map(x => ({ t: `<${x.en} – ${x.fl}>` })), { ...EN, hint: "Si ordet i flertall inni deg først." }); },
  ent: (r, n) => { const x = r.av(vindu(FLT.filter(y => y.en !== y.fl), n, 14)); return TE(`Hva heter ordet i entall?\n\n<many ${x.fl}, one ____>`, x.en, [{ t: `<one ${x.en}, many ${x.fl}>` }, { t: `<${x.en}> betyr ${x.no}.` }], { ...EN, hint: `Det betyr «${x.no}».` }); },
  a: (r, n) => { const x = r.av(vindu(AAN, n, 12)); return FY("<A> eller <an>?", `[${x.a}|${x.a === "a" ? "an" : "a"}] ${x.o}`, [{ t: `<${x.a} ${x.o}>: Neste ord begynner med ${x.h}.` }], { hint: "Si ordet høyt. Begynner det med en vokallyd? Det er lyden som teller, ikke bokstaven." }); },
  aSorter: (r, n) => { const l = vindu(AAN, n, 14), t = [...r.trekk(l.filter(x => x.a === "a"), 3).map(x => [x.o, 0]), ...r.trekk(l.filter(x => x.a === "an"), 3).map(x => [x.o, 1])]; return SO("Skal det være <a> eller <an> foran?", ["a", "an"], t, l.filter(x => t.some(y => y[0] === x.o)).map(x => ({ t: `<${x.a} ${x.o}>: ${x.h}` })), { ...EN, hint: "<an> kommer foran vokallyd, så ordene glir lettere sammen." }); }
};
ferdighet({
  ...T5, id: "e5-flertall", kap: "Ordene i setningen", navn: "One and many, a and an", ikon: "👣", om: "Én fot, to føtter: slik lages flertall.",
  forklar: () => [
    { t: "De fleste engelske ord får <-s> i flertall. Noen får <-es>, fordi det ellers er umulig å si dem. Prøv å si <boxs>!", f: tab([["Én", "Flere", "Regel"], ["<dog>", "<dogs>", "+ s"], ["<box>", "<boxes>", "+ es etter s, x, ch, sh"], ["<city>", "<cities>", "konsonant + y blir ies"], ["<key>", "<keys>", "vokal + y får bare s"], ["<knife>", "<knives>", "f/fe blir ves"]]) },
    { t: "Noen få ord har helt egne former. De er veldig vanlige, så de må du kunne utenat.", f: tab([["<man>", "<men>"], ["<woman>", "<women>"], ["<child>", "<children>"], ["<foot>", "<feet>"], ["<tooth>", "<teeth>"], ["<mouse>", "<mice>"], ["<person>", "<people>"]], { topp: false }) },
    { t: "<A> og <an> betyr begge «en». Bruk <an> når neste ord begynner med en **vokallyd**. Da slipper du å stoppe opp.", f: linjer([[["a", "bla"], "dog"], [["an", "rod"], "egg"], [["an", "rod"], "hour", ["our", "graa", "h-en er stum"]], [["a", "bla"], "uniform", ["you…", "graa", "begynner med j-lyd"]]]) },
    { t: "**Vanlig feil:** Noen ord har ikke flertall på engelsk. «Penger» er flertall på norsk, men <money> er entall. Og flertalls-s har **aldri** apostrof.", f: feilrett([["The money are on the table.", "The money is on the table."], ["I have many informations.", "I have a lot of information."], ["two dog's", "two dogs"]]) }
  ],
  oppgave: grader([[FL.velg, FL.velg, FL.a, FL.sorter, B.fyll(FLS)], [FL.velg, FL.skriv, FL.a, FL.aSorter, FL.sorter, B.fyll(FLS)], [FL.skriv, FL.velg, FL.aSorter, FL.sorter, B.velg(FLS), B.finn(FLS)], [FL.skriv, FL.ent, FL.a, FL.sorter, B.rett(FLS), B.flere(FLS)], [FL.skriv, FL.ent, B.rett(FLS), B.fylle(FLS, 3), B.flere(FLS), FL.a]]),
  rask: (r, n) => { const x = r.av(vindu(FLT, n, 16)); return { q: `<one ${x.en}, two …>`, svar: x.fl, feil: flFeil(x).slice(0, 3) }; }
});

/* ---------- Pronomen ---------- */
const PRON = R(`I|me|my|mine|jeg, meg, min\nyou|you|your|yours|du, deg, din\nhe|him|his|his|han, ham, hans\nshe|her|her|hers|hun, henne, hennes\nwe|us|our|ours|vi, oss, vår\nthey|them|their|theirs|de, dem, deres`);
const PB = bank(`
This is Maya. [She|Her|He] is my friend.|s
That is Adam. I like [him|he|his].|o
[We|Us|Our] are in the same class.|s
Can you help [me|I|my]?|o
Karim has a dog. [His|He|Him] dog is called Rex.|e
Aisha lost [her|she|hers] keys.|sin
They live here. This is [their|they|them] house.|e
Give the ball to [us|we|our], please.|o
Where is my phone? [It|He|That's] is on the table.|it
I can see Nora and Sam, but they can't see [me|I|mine].|o
This book is [mine|my|me]. It has my name in it.|a
My brother cleaned [his|he|him] room.|sin
Look at the car! [Its|It's|His] lights are on.|its
[They|Them|Their] are waiting for us.|s
We saw [them|they|their] at the cinema yesterday.|o
Is this pen [yours|your|you]?|a
The robot has lost [its|it's|it] arm.|its
[It's|Its|It] cold outside today.|its2
Priya and [I|me|my] play in the same band.|s
Our house is red, and [theirs|their|them] is blue.|a
Kofi called [his|he|hers] grandmother yesterday.|sin
That isn't my jacket. It's [hers|her|she].|a
Mum loves [her|she|hers] new job.|sin
The tree has lost all [its|it's|his] leaves.|its
`, { s: "Den som **gjør** noe, har subjektsformen: <I, he, she, we, they>.", o: "Den som noe gjøres **med** eller **til**, har objektsformen: <me, him, her, us, them>.", e: "Foran det man eier: <my, your, his, her, our, their>.", a: "Når eieordet står alene: <mine, yours, his, hers, ours, theirs>.", sin: "Engelsk har ikke «sin». Er eieren en gutt: <his>. Er eieren ei jente: <her>.", it: "Ting er alltid <it> på engelsk, også når vi sier «den» på norsk.", its: "<its> uten apostrof betyr «dens» eller «sin» om ting og dyr. <it's> betyr <it is>.", its2: "<It's> er kortform av <it is>. <Its> betyr «dens»." }, "Gjør personen noe, skjer det noe med personen, eller eier personen noe?");
const PN = R(`Maya|she\nKarim|he\nMy mum|she\nMy uncle|he\nThe book|it\nThe phone|it\nMy friends|they\nMaya and I|we\nThe car|it\nNora and Sam|they\nMy grandmother|she\nThe keys|they\nYou and Adam|you\nThe house|it\nMy brother|he\nThe scissors|they\nMy sister and I|we\nThe weather|it`);
const PO = {
  bytt: (r, n) => { const [a, b] = r.av(PN), v = b === "it" ? ["is", "new"] : b === "he" || b === "she" ? ["is", "here"] : ["are", "here"], c = b === "it" && a === "The weather" ? "nice" : b === "they" && /keys|scissors/.test(a) ? "on the table" : v[1]; return V(`Bytt ut navnet med riktig pronomen.\n\n<${a} ${v[0]} ${c}.>`, `${stor(b)} ${v[0]} ${c}.`, ["he", "she", "it", "they", "we", "you"].filter(x => x !== b).sort((x, y) => (["it", "he", "they"].includes(y) ? 1 : 0) - (["it", "he", "they"].includes(x) ? 1 : 0)).slice(0, 3).map(x => `${stor(x)} ${v[0]} ${c}.`), [{ t: `<${a}> = <${b}>. ${b === "it" ? "En ting er alltid <it>." : b === "we" ? "Jeg og noen andre: <we>." : b === "they" ? "Flere enn én: <they>. Det gjelder ting også." : b === "you" ? "Du og noen andre: <you>." : ""}` }], { ...EN, hint: "Er det én person, flere, eller en ting? Er du selv med?" }); },
  tabell: (r, n) => { const x = r.av(PRON), k = r.hel(1, 3), hva = ["", "objektsformen (<Can you see ___?>)", "eieordet foran noe (<___ dog>)", "eieordet som står alene (<It is ___.>)"][k], alle = PRON.flatMap(y => y.slice(0, 4)); return V(`<${x[0]}>: Hva er ${hva}?`, x[k], [...new Set([...x.slice(0, 4), ...r.bland(alle)])].filter(y => y !== x[k]).slice(0, 3), [{ t: `<${x.slice(0, 4).join(" – ")}> (${x[4]})` }], { ...EN, hint: "Prøv formen i setningen i parentesen." }); },
  par: (r, n) => { const k = r.av([[0, 1], [0, 2], [0, 3]].slice(0, n < 3 ? 2 : 3)), l = r.trekk(PRON, 4); return PA("Koble formene som hører til samme person.", l.map(x => [x[k[0]], x[k[1]]]), l.map(x => ({ t: `<${x.slice(0, 4).join(" – ")}>` })), { ...EN, hint: "<I – me – my – mine>. Hvordan går det for de andre?" }); },
  sin: (r, n) => { const [navn, m] = r.av([["Adam", "his"], ["Maya", "her"], ["Karim", "his"], ["Aisha", "her"], ["My brother", "his"], ["My aunt", "her"], ["My sister", "her"], ["Mr Hill", "his"], ["Grandpa", "his"], ["Mum", "her"]]), [v, t] = r.av([["washed", "bike"], ["lost", "jacket"], ["found", "phone"], ["forgot", "lunch box"], ["called", "best friend"], ["cleaned", "shoes"], ["painted", "old boat"], ["fed", "cat"]]); return FY("«Sin, si, sitt» finnes ikke på engelsk. Hvem er eieren?", `${navn} ${v} [${m}|${m === "his" ? "her" : "his"}|its] ${t}.`, [{ t: `Eieren er <${navn}>, altså ${m === "his" ? "han: <his>" : "hun: <her>"}. Det er **eieren** som bestemmer, ikke tingen.` }], { hint: "Se på hvem som eier tingen: han eller hun?" }); }
};
ferdighet({
  ...T5, id: "e5-pronomen", kap: "Ordene i setningen", navn: "I, me, my, mine", ikon: "👤", om: "Bruk riktig pronomen, også der norsk sier «sin».",
  forklar: () => [
    { t: "Pronomen står i stedet for navn. De skifter form etter hvilken jobb de gjør i setningen.", f: tab([["Gjør noe", "Får noe", "Eier + ting", "Eier alene"], ["<I>", "<me>", "<my>", "<mine>"], ["<you>", "<you>", "<your>", "<yours>"], ["<he>", "<him>", "<his>", "<his>"], ["<she>", "<her>", "<her>", "<hers>"], ["<we>", "<us>", "<our>", "<ours>"], ["<they>", "<them>", "<their>", "<theirs>"]]) },
    { t: "Samme person, tre jobber:", f: linjer([[["She", "bla", "gjør noe"], "is my cousin."], ["I like", ["her", "rod", "får noe"], "."], ["This is", ["her", "gronn", "eier noe"], "bike."]]) },
    { t: "**Ting er alltid <it>.** På norsk sier vi «Hvor er boka? Den er her». På engelsk: <Where is the book? It is here.>", f: feilrett([["Where is my phone? He is here.", "Where is my phone? It is here."]]) },
    { t: "**Engelsk har ikke «sin».** Se på eieren: Er det en gutt, bruker du <his>. Er det ei jente, bruker du <her>.", f: linjer([[["Adam", "bla"], "washed", ["his", "bla"], "bike."], [["Maya", "rosa"], "washed", ["her", "rosa"], "bike."]]) }
  ],
  oppgave: grader([[PO.bytt, PO.bytt, B.fyll(PB), PO.par], [PO.bytt, PO.tabell, PO.par, B.fyll(PB), PO.sin], [PO.tabell, PO.sin, B.fyll(PB), B.velg(PB), PO.par], [PO.sin, B.rett(PB), B.finn(PB), B.flere(PB), PO.tabell], [B.rett(PB), B.fylle(PB, 3), B.flere(PB), B.finn(PB), B.fylle(PB, 4)]]),
  rask: (r, n) => { const x = r.av(PRON), k = r.hel(1, n < 3 ? 2 : 3), g = [...new Set([...x.slice(0, 4), ...r.bland(PRON.flatMap(y => y.slice(1, 4)))])].filter(y => y !== x[k]).slice(0, 3); return { q: ["", `<${x[0]}: Look at …>`, `<${x[0]}: … house>`, `<${x[0]}: It's …>`][k], svar: x[k], feil: g }; }
});

/* ---------- Preposisjoner ---------- */
const STEDF = {   // ballen er plassert i forhold til esken
  in: [180, 118, "foran"], on: [180, 52, "foran"], under: [180, 172, "foran"], behind: [214, 84, "bak"], "in front of": [180, 150, "stor"], "next to": [282, 124, "foran"], above: [180, 20, "foran"], between: [180, 124, "to"]
};
const boksen = (x, b = 96, h = 74, f = "#d9a066") => `<rect x="${x - b / 2}" y="${148 - h}" width="${b}" height="${h}" rx="5" fill="${f}" stroke="#1d1a2f" stroke-width="3"/>`;
const ball = (x, y, s = 21) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${FARGE.rod}" stroke="#1d1a2f" stroke-width="3"/><path d="M${x - s * .7} ${y - s * .5} Q${x} ${y} ${x - s * .7} ${y + s * .5}" fill="none" stroke="#fff" stroke-width="3"/>`;
const stedFig = p => { const [x, y, m] = STEDF[p], alt = { alt: "En ball og en eske", maks: 340 }; if (p === "in") return F.svg(360, 190, `<path d="M124 78 L132 148 H228 L236 78" fill="#b97f45" stroke="#1d1a2f" stroke-width="3"/>` + ball(180, 92) + `<path d="M128 104 L132 148 H228 L232 104 Z" fill="#d9a066" stroke="#1d1a2f" stroke-width="3"/>`, alt); if (p === "under") return F.svg(360, 210, `<rect x="104" y="60" width="152" height="16" rx="4" fill="#d9a066" stroke="#1d1a2f" stroke-width="3"/><rect x="114" y="76" width="12" height="92" fill="#b97f45" stroke="#1d1a2f" stroke-width="3"/><rect x="234" y="76" width="12" height="92" fill="#b97f45" stroke="#1d1a2f" stroke-width="3"/>` + ball(180, 146), { ...alt, alt: "En ball og et bord" }); if (p === "on") return F.svg(360, 190, boksen(180) + ball(180, 53), alt); if (p === "between") return F.svg(360, 190, boksen(90) + boksen(270, 96, 74, "#8fbf7f") + ball(180, 127), { ...alt, alt: "En ball og to esker" }); if (m === "bak") return F.svg(360, 190, ball(222, 86, 26) + boksen(180), alt); if (m === "stor") return F.svg(360, 210, boksen(180, 130, 104) + ball(180, 158, 26), alt); if (p === "above") return F.svg(360, 190, boksen(180) + ball(180, 26, 18), alt); return F.svg(360, 190, boksen(150) + ball(224, 127), alt); };
const PREP = bank(`
There is some milk [in|on|at] the glass.|inni|Det er litt melk i glasset.|inside
Your phone is [on|in|at] the table.|paa|Telefonen din ligger på bordet.|on top of
See you [on|in|at] Monday!|dag|Vi ses på mandag!
The film starts [at|on|in] six o'clock.|kl|Filmen begynner klokka seks.
My birthday is [in|on|at] May.|mnd|Jeg har bursdag i mai.
We have PE [on|in|at] Fridays.|dag|Vi har kroppsøving på fredager.
I get up [at|on|in] half past seven.|kl|Jeg står opp klokka halv åtte.
The picture is [on|in|at] the wall.|paa|Bildet henger på veggen.
It often snows [in|on|at] the winter.|mnd|Det snør ofte om vinteren.|during
My cousin lives [in|on|at] Canada.|land|Kusina mi bor i Canada.
The cat is hiding [under|through|over] the bed.|under|Katten gjemmer seg under senga.|underneath/beneath
The bank is [next to|next|next at] the school.|ved|Banken ligger ved siden av skolen.|beside
I do my homework [in|on|at] the afternoon.|del|Jeg gjør lekser om ettermiddagen.|during
We don't work [at|in|on] night.|natt|Vi jobber ikke om natta.
She was born [in|on|at] 2015.|mnd|Hun ble født i 2015.
Karim is waiting [at|in|on] the bus stop.|punkt|Karim venter på bussholdeplassen.|by
There is a small park [between|under|in] the school and the library.|mellom|Det ligger en liten park mellom skolen og biblioteket.|in between
Our flat is [on|in|at] the top floor.|et|Leiligheten vår ligger i øverste etasje.
We go to the cabin [at|in|to] the weekend.|helg|Vi drar på hytta i helga.|on/for/over/during
The match is [on|in|at] the 3rd of June.|dag|Kampen er 3. juni.
I'm good [at|in|on] maths.|fast|Jeg er flink i matte.
She is afraid [of|for|from] spiders.|fast2|Hun er redd for edderkopper.
We are waiting [for|at|to] the bus.|fast3|Vi venter på bussen.
Listen [to|on|at] me, please.|fast4|Vær så snill å høre på meg.
I'm interested [in|on|for] history.|fast5|Jeg er interessert i historie.
He went [to|on|at] London last summer.|til|Han dro til London i fjor sommer.
Look [at|on|to] that bird!|fast6|Se på den fuglen!
We came home [by|with|on] bus.|med|Vi kom hjem med buss.
Turn left [at|on|in] the traffic lights.|punkt|Sving til venstre ved trafikklysene.
I saw it [on|in|at] TV.|tv|Jeg så det på TV.
`, { inni: "Inni noe: <in>.", paa: "På en flate: <on>.", dag: "Dager og datoer: <on>.", kl: "Klokkeslett: <at>.", mnd: "Måneder, årstider og år: <in>.", land: "Land og byer: <in>, også når vi sier «på Island» på norsk.", under: "<under> betyr det samme på engelsk og norsk.", ved: "<next to> betyr «ved siden av».", del: "Deler av dagen: <in the morning, in the afternoon, in the evening>.", natt: "Unntaket: <at night>.", punkt: "Et punkt på veien, der man møtes, venter eller svinger: <at>.", mellom: "<between> betyr «mellom».", et: "Etasjer: <on the top floor, on the second floor>.", helg: "På britisk engelsk: <at the weekend>. (I USA sier de <on the weekend>.)", fast: "Fast uttrykk: <good at> = flink i.", fast2: "Fast uttrykk: <afraid of> = redd for.", fast3: "Fast uttrykk: <wait for> = vente på.", fast4: "Fast uttrykk: <listen to> = høre på.", fast5: "Fast uttrykk: <interested in> = interessert i.", fast6: "Fast uttrykk: <look at> = se på.", til: "Når man reiser til et sted: <to>.", med: "Hvordan man reiser: <by bus, by car, by train>.", tv: "<on TV>, <on the radio>, <on the internet>." }, "Er det en tid, et sted eller et fast uttrykk? <at> klokkeslett, <on> dager, <in> måneder og år.");
const TIDP = R(`eight o'clock|at\nMonday|on\nJuly|in\n2012|in\nthe morning|in\nmidnight|at\nChristmas Day|on\nthe summer|in\nmy birthday|on\nhalf past two|at\n1st May|on\nthe evening|in\nlunchtime|at\nSunday morning|on\nMarch|in\nTuesday evening|on\nnight|at\nthe 1990s|in`);
const PP = {
  bilde: (r, n) => { const p = r.av(Object.keys(STEDF).slice(0, n < 2 ? 6 : 8)), hva = p === "under" ? "the table" : p === "between" ? "the boxes" : "the box", nm = Object.keys(STEDF).filter(x => x !== p && !(p === "on" && x === "above") && !(p === "above" && x === "on")); return V(`Hvor er ballen?\n\n<The ball is ____ ${hva}.>`, p, r.trekk(nm.filter(x => x !== "between" && !(p === "between" && x === "next to")), 3), [{ t: `<The ball is ${p} ${hva}.> ${{ in: "Den ligger inni.", on: "Den ligger oppå.", under: "Den ligger under.", behind: "Den er bak.", "in front of": "Den er foran.", "next to": "Den er ved siden av.", above: "Den svever over, uten å ta borti.", between: "Den er mellom to esker." }[p]}` }], { ...EN, fig: stedFig(p), hint: "Er ballen inni, oppå, under, bak, foran eller ved siden av?" }); },
  skrivBilde: (r, n) => { const p = r.av(["in", "on", "under", "behind", "between", "next to"]), hva = p === "under" ? "the table" : p === "between" ? "the boxes" : "the box"; return TE(`Skriv det som mangler.\n\n<The ball is ____ ${hva}.>`, p === "next to" ? ["next to", "beside", "by", "near", "close to"] : p === "between" ? ["between", "in between"] : p === "on" ? ["on", "on top of"] : p === "in" ? ["in", "inside"] : p === "under" ? ["under", "underneath", "below", "beneath"] : p, [{ t: `<The ball is ${p} ${hva}.>` }], { ...EN, fig: stedFig(p), hint: p === "next to" ? "To ord som betyr «ved siden av»." : `Ordet begynner på **${p[0]}**.` }); },
  tid: (r, n) => { const [t, p] = r.av(TIDP); return FY("<In, on> eller <at>?", `[${p}|${["in", "on", "at"].filter(x => x !== p).join("|")}] ${t}`, [{ t: `<${p} ${t}>. Klokkeslett: <at>. Dager og datoer: <on>. Måneder, årstider og år: <in>.` }], { hint: "Klokkeslett, dag, eller noe lengre?" }); },
  sorter: (r, n) => { const k = n < 3 ? ["at", "on"] : ["at", "on", "in"], l = k.flatMap((p, i) => r.trekk(TIDP.filter(x => x[1] === p && x[0] !== "night"), n < 3 ? 3 : 2).map(x => [x[0], i])); return SO("Hvilken preposisjon skal stå foran?", k, l, k.map((p, i) => ({ t: `**${p}:** <${l.filter(x => x[1] === i).map(x => x[0]).join(", ")}>` })), { ...EN, hint: "<at> klokkeslett, <on> dager, <in> måneder, årstider og år." }); }
};
ferdighet({
  ...T5, id: "e5-preposisjoner", kap: "Ordene i setningen", navn: "In, on, at", ikon: "📍", om: "Småordene som sier hvor og når.",
  forklar: () => [
    { t: "**Sted:** <in> er inni, <on> er oppå en flate, og <at> er ved et punkt, for eksempel et møtested.", f: `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">${["in", "on", "under", "next to"].map((p, i) => `<div ${an("inn", i * .5)}width:150px;text-align:center;font-weight:700;font-size:18px">${stedFig(p)}${TT(`<${p}>`)}</div>`).join("")}</div>` },
    { t: "**Tid:** Tenk på en trakt: <in> er vid, <on> er smalere, og <at> er helt nøyaktig.", f: bokser([["in", "Store biter: <in 2015, in May, in the summer, in the morning>", "bla"], ["on", "Dager: <on Monday, on 17th May, on my birthday>", "gronn"], ["at", "Nøyaktig: <at six o'clock, at midnight>", "rod"]]) },
    { t: "**Små unntak:** <at night> og <at the weekend>. De må du bare huske." },
    { t: "Mange ord har en fast preposisjon, og den er ofte en annen enn på norsk. Lær dem som ett uttrykk.", f: tab([["Norsk", "Engelsk"], ["vente **på**", "<wait for>"], ["høre **på**", "<listen to>"], ["flink **i**", "<good at>"], ["redd **for**", "<afraid of>"]]) }
  ],
  oppgave: grader([[PP.bilde, PP.bilde, PP.tid, B.fyll(PREP)], [PP.bilde, PP.tid, PP.sorter, B.fyll(PREP), PP.skrivBilde], [PP.skrivBilde, PP.sorter, B.fyll(PREP), B.velg(PREP), PP.tid], [PP.sorter, B.fyll(PREP), B.rett(PREP), B.finn(PREP), B.flere(PREP), B.skriv(PREP.filter(x => !/next|beside/.test(x.s)))], [B.fylle(PREP, 3), B.rett(PREP), B.flere(PREP), B.skriv(PREP.filter(x => !/next|under|over/.test(x.s)))]]),
  rask: (r, n) => { const [t, p] = r.av(TIDP); return { q: `<… ${t}>`, svar: p, feil: ["in", "on", "at"].filter(x => x !== p) }; }
});

/* ---------- Setningsledd: subjekt og verbal. Ordstilling ---------- */
// Setning delt i ledd: S subjekt, V verbal, X resten
const SV = R(`
Birds/S sing/V.|Fugler synger.
My dog/S barks/V a lot.|Hunden min bjeffer mye.
Maya/S plays/V the guitar.|Maya spiller gitar.
The children/S are playing/V outside.|Barna leker ute.
I/S like/V pancakes.|Jeg liker pannekaker.
The old man/S walked/V home.|Den gamle mannen gikk hjem.
We/S live/V in a small town.|Vi bor i en liten by.
My best friend/S is/V funny.|Bestevennen min er morsom.
The red car/S stopped/V suddenly.|Den røde bilen stoppet plutselig.
She/S is writing/V a letter.|Hun skriver et brev.
Adam and Sam/S have/V a band.|Adam og Sam har et band.
Yesterday my sister/S baked/V a cake.|I går bakte søsteren min ei kake.
Every morning the bus/S stops/V here.|Hver morgen stopper bussen her.
The boy with the blue cap/S scored/V two goals.|Gutten med den blå capsen skåret to mål.
My brother and I/S share/V a room.|Broren min og jeg deler rom.
After school we/S are going/V to the library.|Etter skolen drar vi til biblioteket.
Nobody/S answered/V the phone.|Ingen svarte på telefonen.
The film about space/S was/V exciting.|Filmen om verdensrommet var spennende.
On Sundays Grandma/S makes/V waffles.|På søndager lager bestemor vafler.
The girls in my team/S are training/V hard.|Jentene på laget mitt trener hardt.
In the winter the lake/S freezes/V.|Om vinteren fryser vannet til is.
A loud noise/S woke/V me.|En høy lyd vekket meg.
`).map(([s, no]) => { const m = /^(.*?)([A-Za-z' ]+)\/S ([A-Za-z' ]+)\/V(.*)$/.exec(s); let pre = m[1], S = m[2]; const fl = /^(Yesterday|Every morning|After school|On Sundays|In the winter) (.*)$/.exec(pre + S); if (fl) { pre = fl[1]; S = fl[2]; } else { S = pre + S; pre = ""; } return { pre, S, V: m[3], etter: m[4].trim(), no, hel: `${pre ? pre + " " : ""}${S} ${m[3]}${m[4][0] === "." ? "." : m[4]}` }; });
const svBiter = x => [x.pre, x.S, x.V, x.etter === "." ? "" : x.etter].filter(Boolean).map((t, i, a) => i === a.length - 1 && !/[.]$/.test(t) ? t + "." : t);
const ORDST = byggbank(`
We / play / football / after school.|playing|Vi spiller fotball etter skolen.
My sister / reads / a book / every week.|reading|Søsteren min leser ei bok hver uke.
Today / we / are going / to the museum.|is|I dag skal vi på museet.
Yesterday / I / visited / my cousin.|visit|I går besøkte jeg kusina mi.
She / always / drinks / tea / for breakfast.|drink|Hun drikker alltid te til frokost.
I / never / eat / fish.|eats|Jeg spiser aldri fisk.
In the summer / they / go / to Denmark.|goes|Om sommeren reiser de til Danmark.
He / often / walks / to school.|walk|Han går ofte til skolen.
Now / it / is raining.|raining|Nå regner det.
After dinner / we / usually / watch / a film.|watches|Etter middag ser vi vanligvis en film.
Next week / the class / is visiting / a farm.|visit|Neste uke besøker klassen en gård.
My parents / sometimes / cook / together.|cooks|Foreldrene mine lager mat sammen av og til.
On Fridays / my dad / makes / pizza.|make|På fredager lager pappaen min pizza.
Maybe / she / is / ill.|are|Kanskje hun er syk.
Last night / the dog / barked / at the neighbour.|bark|I går kveld bjeffet hunden mot naboen.
I / really / like / your new jacket.|liking|Jeg liker virkelig den nye jakka di.
`, "På engelsk kommer **subjektet før verbet**, også når setningen begynner med <Today> eller <Yesterday>. Ord som <always, often> og <never> står foran hovedverbet.");
const ORDF = bank(`
Today [we play|play we|plays we] football.|v2
Yesterday [I saw|saw I|I see] a fox.|v2
Now [it is|is it|it] cold outside.|v2
She [always eats|eats always|always eat] breakfast.|adv
I [never drink|drink never|not drink] coffee.|adv
In the summer [they swim|swim they|swims they] every day.|v2
He [often plays|plays often|often play] chess.|adv
On Mondays [we have|have we|we has] music.|v2
[It is raining|Is raining|Raining it is] today.|sub
Maybe [he is|is he|he] at home.|v2
After school [Karim goes|goes Karim|Karim go] to the gym.|v2
[It is|Is|There] cold today.|sub
We [usually walk|walk usually|usually walks] to school.|adv
Last year [my family moved|moved my family|my family moving] to Oslo.|v2
She [is always|always is|always be] happy.|be
You [are never|never are|never is] late.|be
In my room [there is|is there|it is] a big window.|der
[There are|It is|There is] ten players in our team.|der
`, { v2: "Subjektet står alltid **foran** verbet: <Today we play>, ikke <Today play we>.", adv: "<always, often, usually> og <never> står foran hovedverbet.", sub: "En engelsk setning må ha et subjekt. Mangler det, setter vi inn <it>.", be: "Med <am/is/are> står <always> og <never> **etter** verbet: <She is always happy.>", der: "Når noe finnes et sted, bruker engelsk <there is> (én) eller <there are> (flere). På norsk sier vi bare «det er»." }, "Finn subjektet og verbet. Hvem av dem skal stå først?");
const LE = {
  subj: (r, n) => { const x = r.av(vindu(SV, n)), b = svBiter(x); return { type: "merk", sp: `Trykk på **subjektet**: Hvem eller hva handler verbet om?`, biter: b, svar: [b.findIndex(y => y.replace(/\.$/, "") === x.S)], ...EN, hint: `Finn verbet først. Spør så: Hvem eller hva <${x.V}>?`, losning: [{ t: `<${x.hel}>` }, { t: `Verbalet er <${x.V}>. Hvem eller hva? <${x.S}>. Det er subjektet.` }] }; },
  verb: (r, n) => { const x = r.av(vindu(SV, n)), b = svBiter(x); return { type: "merk", sp: `Trykk på **verbalet**: Hva skjer eller hva er?`, biter: b, svar: [b.findIndex(y => y.replace(/\.$/, "") === x.V)], ...EN, hint: "Verbalet kan være to ord, for eksempel <is reading>.", losning: [{ t: `<${x.hel}>` }, { t: `Verbalet er <${x.V}>.${/ /.test(x.V) ? " Det består av to ord som hører sammen." : ""}` }] }; },
  hva: (r, n) => { const x = r.av(vindu(SV, n)), s = r.sjanse(.5); return V(`Hva er <${s ? x.S : x.V}> i denne setningen?\n\n<${x.hel}>`, s ? "subjekt" : "verbal", [s ? "verbal" : "subjekt", "verken subjekt eller verbal"], [{ t: `Subjektet er <${x.S}>, og verbalet er <${x.V}>.` }, { t: `På norsk: ${x.no}` }], { hint: "Subjektet er den eller det som gjør noe. Verbalet er det som gjøres." }); },
  par: (r, n) => { const v = r.trekk(vindu(VB, n), 3).map(x => `${x.ing} ${r.av(x.o)}.`), l = r.bland([["I", "am " + v[0]], [r.av(SUBJ.filter(q => q.t)).s, "is " + v[1]], [r.av(SUBJ.filter(q => !q.t && q.s !== "I")).s, "are " + v[2]]]); return PA("Koble subjektet til resten av setningen.", l, l.map(x => ({ t: `<${x.join(" ")}>` })), { ...EN, hint: "<I am, he/she/it is, we/you/they are>. Passer verbet til én eller flere?" }); }
};
ferdighet({
  ...T5, id: "e5-ledd", kap: "Ordene i setningen", navn: "Subject and verb", ikon: "🧱", om: "Finn subjekt og verbal, og sett ordene i riktig rekkefølge.",
  forklar: () => [
    { t: "En engelsk setning trenger et **subjekt** (hvem eller hva) og et **verbal** (det som skjer). Finn verbet først, og spør: Hvem eller hva?", f: linjer([[["My brother", "bla", "subjekt"], ["is playing", "rod", "verbal"], "the piano."]]) },
    { t: "På norsk bytter subjekt og verb plass når setningen begynner med noe annet: «I dag **spiller vi**». Engelsk gjør ikke det i fortellende setninger: Subjektet står foran verbet.", f: linjer([["Today", ["we", "bla", "subjekt"], ["play", "rod", "verbal"], "football."], ["Yesterday", ["I", "bla", "subjekt"], ["saw", "rod", "verbal"], "a fox."]]) },
    { t: "<Always, often, usually, never> står foran hovedverbet, men etter <am/is/are>.", f: linjer([["She", ["always", "gronn"], ["eats", "rod"], "breakfast."], ["She", ["is", "rod"], ["always", "gronn"], "happy."]]) },
    { t: "**Vanlige feil** når vi tenker på norsk:", f: feilrett([["Today play we football.", "Today we play football."], ["I eat always breakfast.", "I always eat breakfast."], ["It is ten players in the team.", "There are ten players in the team."]]) }
  ],
  oppgave: grader([[LE.subj, LE.verb, byggSetn(ORDST), LE.par], [LE.subj, LE.verb, LE.hva, byggSetn(ORDST), B.fyll(ORDF)], [LE.subj, LE.verb, byggSetn(ORDST), B.velg(ORDF), B.fyll(ORDF)], [byggSetn(ORDST), B.rett(ORDF), B.velg(ORDF), LE.hva, LE.subj], [B.rett(ORDF), B.flere(ORDF), byggSetn(ORDST), B.fylle(ORDF, 3), LE.verb]])
});
/* ---------- Samtaler ---------- */
const SAM5 = samtaler(`
@ Du møter en ny gutt på leirskolen.
Sam: Hi! I'm Sam. What's your name?
You: …
= Hi, Sam! I'm Noah. Nice to meet you. | I'm fine, thank you. How are you, Sam? | You are Sam, and it's nice. || Når noen presenterer seg, sier du navnet ditt og <Nice to meet you>.
@ Noen spør hvordan det går.
Mei: Hi! How are you?
You: …
= I'm fine, thanks. And you? | I'm eleven years old. And you? | How do you do it? || <How are you?> betyr «hvordan går det?». Det er hyggelig å spørre tilbake: <And you?>
@ Du takker for hjelpen, og Zoe svarer.
You: Thank you for helping me!
Zoe: …
= You're welcome. | Yes, please. | Here you are. || Når noen takker, svarer man <You're welcome>. <Please> brukes når man **ber** om noe.
@ Du gir boka til læreren.
Teacher: Can I see your book, please?
You: …
= Here you are. | You're welcome. | Yes, please. || <Here you are> sier man når man **gir** noe til noen.
@ Du dulter borti noen i gangen.
Boy: Ouch!
You: …
= I'm so sorry! Are you all right? | Hey! Why are you standing there? | You're welcome! Are you happy? || <I'm sorry> sier vi når vi har gjort noe galt. <Are you all right?> viser at du bryr deg.
@ Du hørte ikke hva hun sa.
Aisha: We're meeting at the gate at ten.
You: …
= Sorry, could you say that again, please? | What? | Say it one more time, and not so fast! || <Could you say that again, please?> er høflig når du ikke hørte eller forsto.
@ Det er kveld, og du skal legge deg.
Dad: It's late. Time for bed.
You: …
= Good night, Dad! | Good morning, Dad! | Good afternoon, Dad! || <Good night> sier man når noen skal sove. Når man **møter** noen om kvelden, sier man <Good evening>.
@ Vennen din har bursdag.
Kofi: It's my birthday today!
You: …
= Happy birthday, Kofi! | Congratulations with the day, Kofi! | Good birthday, Kofi! || «Gratulerer med dagen» heter <Happy birthday> på engelsk.
@ Du vil spørre om en fremmed på gata kan hjelpe deg.
You: …
Woman: Yes, of course. It's just round the corner.
= Excuse me, do you know where the library is? | Hey you! Library? | I'm sorry, but are you the library or not? || <Excuse me> bruker vi for å få noen til å høre på oss. <I'm sorry> er for å si unnskyld.
@ Adam spør om du vil være med på kino.
Adam: Do you want to come to the cinema with us tonight?
You: …
= I'd love to, but I have to do my homework. | No, I don't want to be with you. | I love you, but I must do my homework. || Når man sier nei til en invitasjon, er det vennlig å si hvorfor: <I'd love to, but …>
@ Nora forteller at hun har vært syk.
Nora: I was ill all weekend.
You: …
= Oh no! Are you feeling better now? | Oh, that's great! Was it fun? | I was at the beach. Do you like swimming? || Vis at du har hørt etter. <Are you feeling better?> passer til noen som har vært syk.
@ Priya forteller noe gøy.
Priya: Guess what! We got a puppy yesterday!
You: …
= Wow, that's so exciting! What's his name? | Oh no, that's terrible! Are you all right? | OK. Can we talk about my cat now? || Vis interesse og still et spørsmål. Da går samtalen videre.
@ Du møter naboen klokka to på dagen.
You: …
Mrs Hill: Hello, dear! Lovely weather today, isn't it?
= Good afternoon, Mrs Hill! | Good night, Mrs Hill! | Good evening, Mrs Hill! || Etter klokka tolv sier man <Good afternoon>, og om kvelden <Good evening>.
@ Du vil låne en blyant av læreren.
You: …
Teacher: Yes, here you are.
= Could I borrow a pencil, please? | Can you borrow me a pencil? | Give me your pencil now, will you? || <Could I …, please?> er høflig. <borrow> er å få låne av noen.
@ Karim skryter av tegningen din.
Karim: Your drawing is amazing!
You: …
= Thank you! I worked on it for a long time. | No, it's not. Don't look at it! | Yes, please. I would like a drawing. || Når du får et kompliment, sier du <Thank you>. Fortell gjerne litt mer.
@ Dere skal si ha det på fredag.
Ella: That was fun. See you on Monday!
You: …
= Bye! Have a nice weekend! | Hello! Nice to meet you! | Good morning! || <Have a nice weekend!> betyr «ha en fin helg». Det sier vi når vi går hver til vårt.
@ Du forstår ikke et ord læreren bruker.
Teacher: Please hand in your essay by Friday.
You: …
= Excuse me, what does "essay" mean? | What is mean essay? | I don't like the word "essay" at all. || <What does … mean?> spør om hva et ord betyr.
@ Liam spør hva du liker.
Liam: I'm really into basketball. What about you?
You: …
= I like handball. I play twice a week. | I am twelve years old, and you? | What about me? I don't know. || <What about you?> betyr «hva med deg?». Svar på det samme temaet, og fortell litt mer.
@ Bestemor kommer hjem fra butikken med tunge poser.
Grandma: These bags are so heavy.
You: …
= Would you like me to carry them for you? | Why do you buy so much food? | Do you like to carry so many heavy bags? || <Would you like me to …?> betyr «Vil du at jeg skal …?». Det er en høflig måte å tilby hjelp på.
@ Du skal svare på telefonen hjemme.
Caller: Hello. Can I speak to your mum, please?
You: …
= Just a moment, please. I'll get her. | No, you can't speak to my mum. | She is my mum. What do you want? || <Just a moment, please> betyr «et øyeblikk».
@ Aisha er lei seg etter kampen.
Aisha: We lost again. I played terribly.
You: …
= Never mind. That last pass was great! | Yes, you did. You should stop playing. | I won once, and I played very well. || <Never mind> betyr «det gjør ikke noe». Et vennlig og ærlig ord hjelper.
@ Du er uenig med Sam.
Sam: I think cats are better than dogs.
You: …
= I'm not sure I agree. Dogs are so friendly! | You are wrong. Don't talk to me! | I think not so. Dogs are more good. || Man kan være uenig og høflig på samme tid: <I'm not sure I agree.>
`);
const REK5 = samtaler2(`
@ To elever møtes første skoledag.
Maya: Hi! Are you new here?
Tom: Yes, I am. My name is Tom.
Maya: Nice to meet you, Tom. I'm Maya.
Tom: Nice to meet you, too!
@ I kiosken.
Seller: Hello! Can I help you?
Adam: Yes, please. How much is an ice cream?
Seller: It's two pounds.
Adam: OK. One ice cream, please.
Seller: Here you are.
@ På telefonen.
Mrs Hill: Hello?
Karim: Hello, Mrs Hill. This is Karim. Is Sam there?
Mrs Hill: No, he isn't. He's at football practice.
Karim: OK. Can you tell him I called?
Mrs Hill: Of course. Bye, Karim!
@ To venner lager en avtale.
Ella: Do you want to go swimming on Saturday?
Kofi: Saturday? Sorry, I can't. I'm visiting my grandmother.
Ella: What about Sunday, then?
Kofi: Sunday is perfect!
Ella: Great. See you at the pool at eleven!
@ På biblioteket.
Mei: Excuse me, where can I find books about space?
Librarian: They are over there, next to the window.
Mei: Thank you. How long can I keep a book?
Librarian: You can keep it for four weeks.
@ På gata i London.
Tourist: Excuse me, is there a post office near here?
Girl: Yes, there is. Go straight on and turn left.
Tourist: Is it far?
Girl: No, it's only five minutes.
Tourist: Thank you very much!
@ To elever snakker om fritid.
Priya: What do you do in your spare time?
Noah: I play the drums.
Priya: Cool! How long have you played?
Noah: For three years. Do you play anything?
Priya: No, but I sing in a choir.
@ Hos legen.
Doctor: Good morning. What's the matter?
Zoe: I have a sore throat.
Doctor: I see. Open your mouth, please.
Zoe: Aaaah!
Doctor: It's a bit red. Drink lots of water and rest for two days.
@ Etter en feil.
Sam: Nora, I'm really sorry. I broke your pen.
Nora: Oh! How did it happen?
Sam: I sat on it.
Nora: Don't worry. It was an old one.
@ Hjemme hos Aisha.
Aisha's mum: Would you like to stay for dinner, Adam?
Adam: Yes, please! What are we having?
Aisha's mum: Fish and rice. Do you like fish?
Adam: I love it. Can I help you set the table?
Aisha's mum: That's very kind of you. The plates are over there.
`);
const FRASER = R(`How are you?|I'm fine, thanks.\nThank you!|You're welcome.\nWhat's your name?|My name is Karim.\nHow old are you?|I'm eleven.\nI'm sorry I'm late!|Don't worry. We haven't started yet.\nWould you like some tea?|Yes, please. With some milk.\nWhere are you from?|I'm from Norway.\nSee you tomorrow!|Bye! See you!\nCan I help you?|Yes, please. I'm looking for a hat.\nWhat time is it?|It's half past three.\nHow much is it?|It's five pounds.\nHappy birthday!|Thank you! I'm eleven today.\nMay I use your phone?|Of course. Here you are.\nWhat's the matter?|I have a headache.\nHave a nice weekend!|Thanks. You too!\nI have a test tomorrow.|Good luck!\nI don't feel well.|Oh dear. Do you want to lie down?\nDo you mind if I open the window?|No, not at all.`);
const HOF5 = R(`Could you help me, please?|0\nHelp me now!|1\nWould you like some more?|0\nEat more.|1\nExcuse me, may I sit here?|0\nMove! I want to sit.|1\nI'm sorry I'm late.|0\nI don't care that I'm late.|1\nCould you say that again, please?|0\nWhat did you say, huh?|1\nI'd like a sandwich, please.|0\nGive me a sandwich.|1\nThank you, that was very kind of you.|0\nIt's about time.|1\nCan I borrow your pen, please?|0\nI'm taking your pen.|1\nNo, thank you. I'm full.|0\nYuck, no!|1\nWould you mind waiting a moment?|0\nJust wait!|1`);
const parFraser = (r, n) => { const l = r.trekk(vindu(FRASER, n), n < 3 ? 3 : 4); return PA("Koble replikken til svaret som passer.", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `<${x[0]}> – <${x[1]}>` })), { ...EN, hint: "Hvilke spørreord ser du? <How old> spør om alder, og <where> spør om sted." }); };
const hofSorter = (r, n) => { const a = r.trekk(HOF5.filter(x => x[1] === "0"), n < 4 ? 3 : 4), b = r.trekk(HOF5.filter(x => x[1] === "1"), n < 4 ? 2 : 3); return SO("Hva høres høflig ut, og hva høres brått ut?", ["Høflig", "Brått"], [...a, ...b].map(x => [x[0], +x[1]]), [{ t: "Høflige setninger har ofte <please, could, would, excuse me, thank you> eller <sorry>." }, { t: `Høflig: <${a.map(x => x[0]).join(" ")}>` }], { ...EN, hint: "Se etter <please, could, would> og <sorry>." }); };
const HOFSKRIV = R(`____ me, where is the bus stop?|Excuse/Pardon|Du vil ha oppmerksomheten til en fremmed.\nNice to ____ you!|meet|Du hilser på noen for første gang.\nHow ____ you?|are|Du spør hvordan det går.\nYou're ____!|welcome|Noen har takket deg.\nHere you ____.|are|Du gir noe til noen.\nHappy ____!|birthday|Noen fyller år.\nHave a nice ____!|weekend|Det er fredag, og du ønsker noen en fin helg.\nI'm ____ I'm late.|sorry|Du kom for sent og ber om unnskyldning.\n____ I borrow your pen, please?|Can/Could/May|Du spør om å få låne noe.\nCould you ____ me, please?|help|Du trenger hjelp.\nSee you ____!|tomorrow|Dere skal møtes igjen i morgen.\nGood ____ with your test!|luck|Du ønsker noen lykke til.\nCould you say that ____, please?|again/louder|Du hørte ikke hva som ble sagt.\nWhat ____ you?|about|Du spør «hva med deg?».\nJust a ____, please.|moment/minute/second/sec|Du ber noen vente litt.\nI'd ____ to, but I can't.|love/like|Du takker nei til noe du egentlig har lyst til.`);
const hofSkriv = (r, n) => { const [s, v, h] = r.av(vindu(HOFSKRIV, n)); const l = v.split("/"); return TE(`${h} Skriv ordet som mangler.\n\n<${s}>`, l, [{ t: `<${s.replace("____", l[0])}>${l.length > 1 ? ` Du kan også bruke <${l.slice(1).join(", ")}>.` : ""}` }], { ...EN, hint: `Det kan begynne på **${l[0][0]}**.` }); };
ferdighet({
  ...T5, id: "e5-samtale", kap: "Snakke og lytte", navn: "Start a conversation", ikon: "💬", om: "Hils, spør, svar og vær høflig på engelsk.",
  forklar: () => [
    { t: "En god samtale er som å spille ball: Du tar imot, og så sender du ballen tilbake. Svar på spørsmålet, og still et nytt.", f: prat("Mei: Hi! How are you?\nKarim: I'm fine, thanks. And you?\nMei: Great! What did you do at the weekend?") },
    { t: "Engelsk har noen faste høflighetsord. De små ordene betyr mye.", f: tab([["Når du …", "sier du"], ["ber om noe", "<please>"], ["gir noe", "<Here you are.>"], ["svarer på takk", "<You're welcome.>"], ["vil ha oppmerksomhet", "<Excuse me, …>"], ["har gjort noe galt", "<I'm sorry.>"]]) },
    { t: "**Forstår du ikke?** Det er helt vanlig. Da kan du be om hjelp på en høflig måte.", f: prat("Guide: The museum closes at a quarter to five.\nNora: Sorry, could you say that again, please?\nGuide: Of course. It closes at 4.45.") },
    { t: "**Vanlig feil:** «Vær så god» heter <Here you are> når du gir noe, og <You're welcome> når noen har takket. <Please> bruker du bare når du **ber** om noe.", f: feilrett([["Thank you! – Please.", "Thank you! – You're welcome."], ["Please, your book.", "Here you are. This is your book."]]) }
  ],
  oppgave: grader([[replikk(SAM5), replikk(SAM5), parFraser, samtaleRekke(REK5)], [replikk(SAM5), parFraser, hofSorter, samtaleRekke(REK5), hofSkriv], [replikk(SAM5), hofSkriv, samtaleRekke(REK5), hofSorter, parFraser], [replikk(SAM5), hofSkriv, samtaleRekke(REK5), hofSorter], [replikk(SAM5), hofSkriv, samtaleRekke(REK5), parFraser]])
});

/* ---------- Lytte ----------  Blokker: «@ hva du hører», så teksten som leses, så spørsmål (samme koder som i lesetekstene) */
const lytte = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), i = l.findIndex(x => /^[?NFMRTOS] /.test(x)); return { om: l[0].slice(1).trim(), tekst: l.slice(1, i).join(" "), q: l.slice(i).map(lesSp) }; });
const lytteoppg = l => (r, n) => { const x = r.av(vindu(l, n)), q = r.av(x.q); return { ...q, sp: `🎧 ${x.om}\n\n${q.sp}`, ...hor(x.tekst), hint: "Hør en gang til, og lytt bare etter det spørsmålet handler om.", losning: [{ t: `Dette ble sagt: <${x.tekst}>` }, ...(q.losning ? [{ t: q.losning }] : [])] }; };
const diktat = l => (r, n) => { const s = r.av(vindu(l, n, 12)); return TE("Lytt, og skriv setningen du hører.", [s, s.replace(/\b(two|five)\b/, w => TALLEN.indexOf(w))], [{ t: `<${s}>` }], { ...EN, ...hor(s, `Kan du ikke høre? Bygg setningen av disse ordene: <${r.bland(s.replace(/[.,!?]/g, "").split(" ")).join(" / ")}>`), hint: `Den har ${tallord(s.split(" ").length)} ord. Hør den så mange ganger du vil.` }); };
const hvilken = l => (r, n) => { const x = r.av(vindu(l, n)); return V("Lytt. Hvilken setning hører du?", x[0], x.slice(1), [{ t: `Du hørte: <${x[0]}>` }], { ...EN, ...hor(x[0]), hint: "Setningene er nesten like. Se hva som skiller dem, og hør etter akkurat det." }); };
const LYTT5 = lytte(`
@ Beskjed på telefonen fra Adam
Hi, it's Adam. I'm at the park now. Can you bring a football? See you at four o'clock!
N Hvor er Adam? | i parken | hjemme | på skolen || <I'm at the park now.>
N Hva skal du ta med? | en fotball | en jakke | mat || <Can you bring a football?>
N Når skal dere møtes? | klokka fire | klokka fem | klokka to || <See you at four o'clock!>
@ Læreren gir en beskjed
Good morning, everyone! Tomorrow we are going to the museum. Remember to bring lunch and a warm jacket.
N Hvor skal klassen? | på museum | på kino | i skogen || <we are going to the museum>
N Når skal de dra? | i morgen | i dag | neste uke || <tomorrow> betyr «i morgen».
F What must they bring? | lunch ; a warm jacket | a book ; money || <Remember to bring lunch and a warm jacket.>
@ En beskjed på togstasjonen
The train to Oxford leaves from platform six at ten past nine. Please keep behind the yellow line.
N Hvilken plattform går toget fra? | 6 | 9 | 10 || <platform six>
N Når går toget? | 9.10 | 9.50 | 10.09 || <ten past nine> er ti over ni.
? Where is the train going? | to Oxford | to Cambridge | to London || <The train to Oxford>
@ Ella forteller om familien sin
My name is Ella, and I live in Dublin with my dad and my two brothers. We have a small dog called Biscuit.
N Hvor mange brødre har Ella? | to | en | tre || <my two brothers>
? Who is Biscuit? | the dog | her brother | her dad || <a small dog called Biscuit>
N Hvilken by bor hun i? | Dublin | London | Belfast || <I live in Dublin>
@ Værmeldingen
It will be cloudy in the morning, but the sun will come out after lunch. In the evening there will be some rain.
N Når kommer sola? | etter lunsj | om morgenen | om kvelden || <the sun will come out after lunch>
? What will the weather be like in the evening? | rainy | sunny | snowy || <there will be some rain>
? What will the weather be like in the morning? | cloudy | sunny | windy || <It will be cloudy in the morning>
@ I svømmehallen
Hello, everyone. The big pool closes in fifteen minutes. The small pool is open until seven o'clock.
N Når stenger det store bassenget? | om femten minutter | om fem minutter | klokka sju || <in fifteen minutes>
? How long is the small pool open? | until seven o'clock | until eleven o'clock | for fifteen minutes || <open until seven o'clock>
@ Karim forteller om helga
On Saturday I went to the beach with my cousins. The water was too cold, so we didn't swim. We played volleyball instead.
? Why didn't they swim? | The water was too cold. | They can't swim. | It was raining. || <The water was too cold, so we didn't swim.>
? What did they do? | They played volleyball. | They went home. | They built a boat. || <We played volleyball instead.>
? Who was with Karim? | his cousins | his class | his parents || <with my cousins>
@ Mamma ringer
Hi, sweetie. I'm going to be late today. There is some soup in the fridge. Please feed the cat before you go to football practice.
? What must you do before football practice? | feed the cat | make soup | clean your room || <Please feed the cat before you go to football practice.>
? Why is she calling? | She will be late. | She is ill. | She can't find the cat. || <I'm going to be late today.>
? Where is the soup? | in the fridge | on the table | in the oven || <some soup in the fridge>
@ Hos sportsbutikken
Today only! All football boots are half price. Buy two T-shirts and get one free. The shop closes at eight tonight.
? What is half price? | football boots | T-shirts | footballs || <All football boots are half price.>
? How many T-shirts do you get if you pay for two? | three | two | four || <Buy two T-shirts and get one free>: To pluss én gratis er tre.
? When can you get this offer? | only today | all week | tomorrow || <Today only!> betyr «bare i dag».
@ Priya snakker om musikk
I started to play the violin when I was seven. At first it sounded terrible, and even the dog left the room. Now I play in an orchestra, and I love it.
? How old was Priya when she started? | seven | eleven | six || <when I was seven>
? Why did the dog leave the room? | It didn't like the sound. | It was hungry. | It wanted to play. || <it sounded terrible, and even the dog left the room>
? Where does she play now? | in an orchestra | in a rock band | only at home || <Now I play in an orchestra>
@ En vei å gå
Go straight on until you see a church. Turn left there. The library is the second building on the right, just after the bakery.
? Where must you turn left? | at the church | at the bakery | at the library || <Go straight on until you see a church. Turn left there.>
? What is next to the library? | a bakery | a church | a school || <just after the bakery>
? Which building is the library? | the second one on the right | the first one on the left | the second one on the left || <the second building on the right>
@ Et intervju med en klatrer
I climbed my first mountain when I was nine, with my grandfather. I was afraid all the way up. But when we reached the top, I knew I wanted to do it again.
? How did she feel on the way up? | afraid | happy | bored || <I was afraid all the way up.>
? Who was with her? | her grandfather | her teacher | nobody || <with my grandfather>
? What did she think at the top? | "I want to do this again." | "I never want to climb again." | "I want to go home now." || <I knew I wanted to do it again>
@ En beskjed fra treneren
There is no practice on Thursday, because the gym is closed. We'll meet on Friday instead, half an hour earlier than usual, so be there at half past four.
? When is the next practice? | on Friday at 4.30 | on Thursday at 4.30 | on Friday at 5.00 || <We'll meet on Friday instead … at half past four.>
? When does practice usually start? | at 5.00 | at 4.30 | at 4.00 || Fredag starter de en halvtime **tidligere** enn vanlig, 4.30. Vanlig tid er altså 5.00.
? Why is there no practice on Thursday? | The gym is closed. | The coach is ill. | There is a match. || <because the gym is closed>
@ På flyplassen
This is a message for all passengers flying to Edinburgh. Because of the snow, your plane will leave two hours late. Please go to gate twelve at a quarter past five.
? What is the problem? | The plane is late. | The airport is closed. | The plane is full. || <your plane will leave two hours late>
? Why is the plane late? | because of the snow | because of the wind | because the pilot is ill || <Because of the snow>
? Where must the passengers go at 5.15? | to gate twelve | to gate two | to the café || <Please go to gate twelve at a quarter past five.>
`);
const HV5 = R(`
I like cats.|I like cards.|I like cars.
She has a red hat.|She had a red hat.|She has a wet hat.
He lives in a big house.|He leaves the big house.|He lives in a big horse.
We walk to school.|We work at school.|We walked to school.
This is my brother.|This is my mother.|These are my brothers.
There are thirteen boys.|There are thirty boys.|There are three boys.
Can you see the ship?|Can you see the sheep?|Can you see the shop?
I can swim.|I can't swim.|I can't sing.
They are playing outside.|They were playing outside.|They play outside.
He was very angry.|He was very hungry.|He is very hungry.
She teaches English.|She speaks English.|She teaches in English.
The train leaves at two.|The train leaves at ten.|The rain leaves us at two.
I think it's fifteen pounds.|I think it's fifty pounds.|I think it's five pounds.
We want to win.|We went to win.|We want to swim.
He doesn't like tea.|He does like tea.|He doesn't like cheese.
I'll live with my aunt.|I live with my aunt.|I leave with my aunt.
Where is your bag?|Where is your back?|Where was your bag?
She thinks it's cold.|She thinks he's old.|She thought it was cold.
`);
const DIK5 = L(`
I have a dog.
She is my friend.
We like music.
He can swim.
They are happy.
I live in Norway.
My name is Adam.
It is cold today.
We play football.
She has two brothers.
Where do you live?
I don't like fish.
He goes to school by bus.
The cat is under the bed.
What time is it?
My sister plays the piano.
We were at home yesterday.
Can I borrow your pen, please?
They are playing outside now.
I watched a film last night.
Do you want to come with us?
She always eats breakfast.
There are five apples on the table.
My favourite subject is science.
He didn't know the answer.
We are going to the beach on Sunday.
`);
ferdighet({
  ...T5, id: "e5-lytt", kap: "Snakke og lytte", navn: "Listen and understand", ikon: "🎧", om: "Hør beskjeder og samtaler, og finn det du trenger å vite.",
  forklar: () => [
    { t: "Du trenger ikke forstå hvert eneste ord når du lytter. Det viktigste er å få tak i **det du trenger**.", f: bokser([["1. Les spørsmålet først", "Da vet du hva du skal lytte etter: et sted, en tid eller en person?", "bla"], ["2. Hør hele beskjeden", "Få med deg hva den handler om.", "gronn"], ["3. Hør en gang til", "Lytt bare etter svaret.", "oransje"]]) },
    { t: "Noen ord blir sagt tydeligere enn andre. Det er som regel de viktige ordene.", f: setn([["Can", "graa"], ["you", "graa"], ["BRING", "rod", "ta med"], ["a", "graa"], ["FOOTBALL", "rod", "fotball"], ["?", "graa"]], { p: .4 }) },
    { t: "Pass på tallene. <Thirteen> (13) og <thirty> (30) likner. Trykket ligger på slutten i <thirTEEN> og i starten i <THIRty>.", f: tab([["<thirteen> 13", "<thirty> 30"], ["<fourteen> 14", "<forty> 40"], ["<fifteen> 15", "<fifty> 50"]], { topp: false }) },
    { t: "**Vanlig feil:** Å stoppe opp ved et ord du ikke kan, og miste resten. La det gå, og fortsett å lytte." }
  ],
  oppgave: grader([[lytteoppg(LYTT5), lytteoppg(LYTT5), hvilken(HV5)], [lytteoppg(LYTT5), lytteoppg(LYTT5), hvilken(HV5), diktat(DIK5)], [lytteoppg(LYTT5), lytteoppg(LYTT5), hvilken(HV5), diktat(DIK5)], [lytteoppg(LYTT5), lytteoppg(LYTT5), diktat(DIK5)], [lytteoppg(LYTT5), lytteoppg(LYTT5), diktat(DIK5)]])
});

/* ---------- Lyder, rim og rytme ---------- */
const RIM5 = R(`
cat|hat|car|cut|cap
day|play|die|boy|key
night|light|eight|knit|nice
see|tea|say|set|sew
blue|shoe|blow|show|bow
bed|red|bead|bad|bird
snow|go|now|cow|new
rain|plane|ran|run|ring
sun|one|soon|on|seen
door|four|dog|do|deer
chair|bear|cheer|ear|near
my|high|me|may|day
cow|now|low|slow|know
said|head|paid|rain|side
school|pool|skull|shell|wool
bird|word|board|beard|lord
make|break|speak|mask|milk
two|who|toe|low|town
here|ear|her|there|where
phone|own|town|gone|done
wait|great|white|wheat|what
bought|caught|boat|about|shout
enough|stuff|though|through|cough
heart|start|hurt|heat|earth
`);
const STUM = R(`knife|k|kniv\nwrite|w|skrive\nlisten|t|lytte\nclimb|b|klatre\nhour|h|time\nknow|k|vite\nisland|s|øy\nwalk|l|gå\nlamb|b|lam\ntalk|l|snakke\nanswer|w|svar\nknee|k|kne\ncastle|t|slott\nwrong|w|feil\nhalf|l|halv\ncomb|b|kam\nsign|g|skilt\nghost|h|spøkelse\nthumb|b|tommel\nscissors|c|saks\nautumn|n|høst\nhonest|h|ærlig\nsword|w|sverd\nsalmon|l|laks`);
const PAR5 = R(`three|tre (3)|tree|tre (i skogen)\nthink|tenke|sink|vask (kum)\nship|skip|sheep|sau\nthank|takke|tank|tank\nlive|bo|leave|dra\nchair|stol|share|dele\nmouth|munn|mouse|mus\nwest|vest (retning)|vest|vest (plagg)\nice|is|eyes|øyne\nchip|pommes frites|ship|skip\nthin|tynn|tin|boks\nprice|pris (på en vare)|prize|premie\nwatch|se på|wash|vaske\nfull|full|fool|tosk\nhit|slå|heat|varme\nbath|bad|bat|flaggermus\nthey|de|day|dag\nwet|våt|vet|dyrlege`);
const VERS5 = L(`
I have a little yellow duck, / he likes to travel in a [truck|car|boat].
The cat sat down upon the mat, / and on its head it had a [hat|cap|bow].
We ran outside to have some fun / and played for hours in the [sun|snow|park].
Twinkle, twinkle, little star, / how I wonder what you [are|be|do]!
Up above the world so high, / like a diamond in the [sky|night|air].
Hickory dickory dock, / the mouse ran up the [clock|wall|house].
One, two, buckle my shoe. / Three, four, knock at the [door|wall|gate].
Row, row, row your boat gently down the stream. / Merrily, merrily, merrily, merrily, life is but a [dream|sleep|game].
At night I look up at the sky / and see an aeroplane go [by|past|down].
The snow came down without a sound / and made a blanket on the [ground|floor|street].
I packed my bag, I closed the door. / I'd never travelled there [before|again|alone].
We climbed the hill, we reached the top, / and no one asked if we could [stop|rest|wait].
The moon was bright, the night was still, / the owl was calling from the [hill|tree|wood].
I tried to bake a birthday cake. / The kitchen shook. My first [mistake|problem|error]!
The guitar was old, the strings were few, / but still it sounded good as [new|gold|before].
My robot sweeps, my robot talks, / and now he goes for long, long [walks|trips|runs].
`).map(x => x.replace(" / ", "\n"));
const LIKLYD = w => ({ said: "bed", two: "blue" }[w] || w);
const LY = {
  rim: (r, n) => { const x = r.av(vindu(RIM5, n)); return V(`Hvilket ord rimer på <${x[0]}>?`, x[1], r.trekk(x.slice(2), 3), [{ t: `<${x[0]}> og <${x[1]}> slutter med samme lyd, selv om de kan skrives ulikt.` }], { ...EN, ...hor(x[0]), hint: "Se ikke bare på bokstavene. Si ordene høyt, og hør på slutten." }); },
  rimSkjer: (r, n) => { const x = []; r.bland(vindu(RIM5, n)).forEach(y => { if (x.length < 4 && !x.some(z => LIKLYD(z[0]) === LIKLYD(y[0]))) x.push(y); }); return PA("Finn ordene som rimer.", x.map(y => [y[0], y[1]]), x.map(y => ({ t: `<${y[0]} – ${y[1]}>` })), { ...EN, hint: "Si ordene høyt. Lik skrivemåte betyr ikke alltid lik lyd." }); },
  stum: (r, n) => { const [w, b, no] = r.av(vindu(STUM, n)); return V(`Hvilken bokstav i <${w}> er stum? Den skrives, men høres ikke.`, b, r.trekk([...new Set(w)].filter(x => !"erw".includes(x) && x !== b && !(w === "wrong" && x === "g") && !(w === "thumb" && x === "h")), 3), [{ t: `Vi hører ikke **${b}** i <${w}> (${no}).` }], { ...EN, ...hor(w), hint: "Hør ordet, og følg bokstavene med øynene. Hvilken mangler det en lyd til?" }); },
  stumSkriv: (r, n) => { const [w, b, no] = r.av(vindu(STUM, n)); return TE(`Lytt, og skriv ordet. Det har en stum bokstav.\n(${no})`, w, [{ t: `<${w}>. Den stumme bokstaven er **${b}**.` }], { ...EN, ...hor(w, `Skriv på engelsk: ${no}`), hint: `Den stumme bokstaven er ${b}.` }); },
  hor: (r, n) => { const [a, na, b, nb] = r.av(vindu(PAR5, n)), s = r.sjanse(.5), w = s ? a : b, no = s ? na : nb; return V("Lytt nøye. Hvilket ord hører du?", w, [s ? b : a, ...andre(r, PAR5.map(x => x[0]), [a, b], 1)], [{ t: `Du hørte <${w}> (${no}). Ordet som likner, er <${s ? b : a}> (${s ? nb : na}).` }], { ...EN, ...hor(w, `Ordet betyr: ${no}`), hint: "Hør ordet flere ganger. Hermer du etter, kjenner du forskjellen i munnen." }); },
  vers: (r, n) => { const s = r.av(vindu(VERS5, n)); return FY("Hvilket ord må stå til slutt for at verset skal rime?", s, [{ t: `<${hel(s).replace(/\n/g, " / ")}>` }], { hint: "Les verset høyt. Slutten skal høres lik ut i begge linjene." }); }
};
ferdighet({
  ...T5, id: "e5-lyder", kap: "Snakke og lytte", navn: "Sounds, rhymes and silent letters", ikon: "👂", om: "Rim, stumme bokstaver og lyder som likner.",
  forklar: () => [
    { t: "Engelsk skrives ikke slik det høres ut. Derfor kan ord rime selv om de ser ulike ut. Trykk på ordene og hør!", f: tab([["<blue>", "<shoe>", "<two>"], ["<bear>", "<chair>", "<where>"], ["<said>", "<bed>", "<head>"]], { topp: false }) },
    { t: "Andre ord ser like ut, men rimer **ikke**. <Cow> rimer på <now>, men ikke på <snow>.", f: spalter([["Rimer på <now>", "gronn", ["<cow>", "<how>"]], ["Rimer på <go>", "bla", ["<snow>", "<know>"]]]) },
    { t: "**Stumme bokstaver** skrives, men høres ikke. For lenge siden ble mange av dem uttalt.", f: `<div style="font-size:26px;font-weight:800;line-height:1.8">${[["k", "nife"], ["w", "rite"], ["", "clim", "b"], ["", "lis", "t", "en"]].map((x, i) => `<span ${an("inn", i * .4)}display:inline-block;margin:0 12px">${x.map(b => /^(k|w|b|t)$/.test(b) ? `<span style="color:var(--rod);opacity:.75">${b}</span>` : b).join("")}</span>`).join("")}</div>` },
    { t: "**Th-lyden** finnes ikke på norsk. Sett tungespissen lett mellom tennene og blås: <three>. Uten tunga mellom tennene blir det <tree>.", f: tab([["<three> – tallet tre", "<tree> – et tre"], ["<think> – tenke", "<sink> – en vask"], ["<they> – de", "<day> – dag"]], { topp: false }) }
  ],
  oppgave: grader([[LY.rim, LY.vers, LY.hor, LY.rim], [LY.rim, LY.stum, LY.hor, LY.vers, LY.rimSkjer], [LY.rim, LY.stum, LY.hor, LY.rimSkjer, LY.vers], [LY.stumSkriv, LY.rim, LY.hor, LY.vers, LY.stum], [LY.stumSkriv, LY.rimSkjer, LY.rim, LY.vers]]),
  rask: (r, n) => { const x = r.av(vindu(RIM5, n)); return { q: `<${x[0]}> rimer på …`, svar: x[1], feil: r.trekk(x.slice(2), 3) }; }
});
/* ---------- Fortellinger ---------- */
lesing({
  ...T5, id: "e5-lesing", kap: "Lese og skrive", navn: "Read a story", ikon: "📖", om: "Korte fortellinger med spørsmål.",
  forklar: () => [
    { t: "Se på **tittelen** før du leser. Hva tror du teksten handler om? Da er hjernen klar til å kjenne igjen ord.", f: arket("<Sam looked at the clock. It was half past eight. \"Oh no!\" he shouted, and he ran out of the door with one shoe on.>", { tittel: "Late again" }) },
    { t: "Møter du et ord du ikke kan, så **les videre**. Setningen rundt forklarer ofte ordet.", f: linjer([["The soup was so", ["spicy", "rod", "?"], "that Adam drank three glasses of water."]]) + `<div ${an("vis", 1.6)}font-weight:700;margin-top:6px">${TT("Han måtte drikke mye vann. <Spicy> må bety sterk!")}</div>` },
    { t: "Noen svar står rett i teksten. Andre må du finne **mellom linjene**: Se på hva personen gjør og sier.", f: linjer([["Mia smiled and hugged the dog."], [["Mia is happy.", "gronn", "Det står ikke, men vi forstår det"]]]) },
    { t: "Finn alltid beviset i teksten før du svarer. Du kan bla tilbake så mange ganger du vil." }
  ]
}, tekster(`
# Where is Whiskers?
Emma has a cat. Her name is Whiskers. She is black and white, and she is very lazy.

One evening, Emma can't find her. She looks under the bed. She looks behind the sofa. She looks in the garden. No Whiskers!

Emma is sad. She sits down to take off her boots. Then she hears a small sound: "Meow!" It comes from the big box with winter clothes. Whiskers is sleeping on Dad's hat!
N Hva slags dyr er Whiskers? | en katt | en hund | en kanin || <Emma has a cat.>
N Hvor finner Emma Whiskers? | i esken med vinterklær | under senga | i hagen || <It comes from the big box with winter clothes.>
F Where does Emma look? | under the bed ; behind the sofa | on the roof ; in the car || Hun leter under senga, bak sofaen og i hagen.
N Hvordan er Whiskers? | lat | farlig | redd || <she is very lazy>. <Lazy> betyr lat.
S Whiskers is black and white. | Yes || <She is black and white>
O garden | hage | garderobe | garasje || <Garden> er hage. Det er et ord som er lett å blande.
# The new drums
Karim gets a drum kit for his birthday. He is very happy. He plays in the morning, he plays after school, and he plays in the evening.

His neighbour, Mrs Hill, is not happy. She knocks on the door.

"Karim," she says, "do you like chocolate cake?"

"Yes, I love it!" says Karim.

"Good," says Mrs Hill. "Come to my house every day at five o'clock. You can have cake and tea. But you can't eat cake and play drums at the same time!"
N Hva får Karim til bursdagen? | trommer | ei kake | en gitar || <Karim gets a drum kit for his birthday.>
N Hvorfor er ikke Mrs Hill glad? | Karim bråker for mye. | Karim har glemt bursdagen hennes. | Karim har spist kaka hennes. || Han spiller morgen, ettermiddag og kveld. Da får ikke naboen fred.
? When can Karim come for cake? | at five o'clock | in the morning | at six o'clock || <Come to my house every day at five o'clock.>
N Hvorfor byr Mrs Hill på kake? | Da blir det stille en stund. | Hun har bakt for mye. | Hun vil lære å spille trommer. || Man kan ikke spise kake og spille trommer samtidig. Det er en lur plan!
? What does Mrs Hill do first? | She knocks on the door. | She shouts at Karim. | She calls the police. || <She knocks on the door.>
S Mrs Hill is angry and shouts at Karim. | No || Hun er ikke glad, men hun snakker vennlig og byr på kake.
# The wrong bus
Adam takes the number 7 bus to school every day. Today he is tired, and he is looking at his phone. A bus stops, and he gets on.

After ten minutes he looks out of the window. He can see boats and the sea. "Wait," he thinks, "there is no sea near my school!"

He asks the driver, "Excuse me, is this the number 7?"

"No," says the driver, "this is number 17. We're going to the beach."

Adam calls his teacher. Then he looks at the blue sea and smiles. It is a sunny day, and the next bus back is in half an hour.
N Hvilken buss skulle Adam ha tatt? | nummer 7 | nummer 17 | nummer 10 || <Adam takes the number 7 bus to school every day.>
? Why does Adam take the wrong bus? | He is looking at his phone. | The driver tells him to. | He wants to go to the beach. || <he is looking at his phone. A bus stops, and he gets on.>
? What can Adam see from the window? | the sea | his school | a mountain || <He can see boats and the sea.>
R Sett hendelsene i rekkefølge. | Adam gets on a bus. / He sees the sea. / He talks to the driver. / He calls his teacher. || Først går han på bussen, så ser han havet, så spør han sjåføren, og til slutt ringer han.
? How does Adam feel at the end? | not too bad | very angry | very afraid || Han ser på havet og smiler. Da er han nok ikke så lei seg.
? How long must Adam wait for the next bus? | thirty minutes | ten minutes | one hour || <the next bus back is in half an hour>: en halvtime er tretti minutter.
# Two homes, one bike
Nora lives with her mum one week and with her dad the next week. She has two beds, two desks and two toothbrushes. But she only has one bike.

"It is always in the wrong place," she says. "When I'm at Dad's, it's at Mum's!"

Her parents talk on the phone. On Saturday, Nora's grandfather comes. He has an old blue bike in his car. "It was your mum's when she was your age," he says. "It needs some new paint."

Nora and Grandpa work all afternoon. In the evening, the bike is yellow with black spots. "Now I have a bike in both homes," Nora laughs, "and this one is a leopard!"
? How many bikes does Nora have at the beginning? | one | two | none || <But she only has one bike.>
? What is Nora's problem? | Her bike is often in the other home. | Her bike is too small for her now. | She can't ride a bike. || <It is always in the wrong place>
? Who had the blue bike before? | Nora's mum | Nora's dad | Nora's friend || <It was your mum's when she was your age>
? What do Nora and Grandpa do? | They paint the bike. | They buy a new bike. | They sell the old bike. || <It needs some new paint.> Om kvelden er sykkelen gul med svarte flekker.
? Why does she call the bike a leopard? | It is yellow with black spots. | It is as fast as a leopard. | It can bite. || En leopard er gul med svarte flekker.
O paint | maling | pedal | bremser || Sykkelen får en ny farge. <Paint> er maling.
# The goalkeeper
"We need a goalkeeper," says the coach. Everyone looks down at their shoes. Nobody wants to stand in the goal.

"I can try," says Aisha quietly. She is new in the team.

In the first five minutes the ball goes past her twice. Some of the other players look at each other. Aisha's face gets hot, but she doesn't give up. She stops the next ball. Then she stops another one.

Now the score is 2–2, and there is one minute left. A tall girl shoots. The ball flies towards the corner. Aisha jumps. She feels it touch her fingers, and then she hears her whole team shouting her name.
? Why does everyone look at their shoes? | Nobody wants to be the goalkeeper. | Their shoes are dirty and wet. | They are tired. || <Nobody wants to stand in the goal.> De håper at treneren ikke skal se på dem.
? How many goals does the other team score in the first minutes? | two | one | none || <the ball goes past her twice>: to ganger.
? How does Aisha feel after five minutes? | embarrassed, but she keeps trying | proud and happy | bored and tired || <Aisha's face gets hot, but she doesn't give up.> Når man blir varm i ansiktet, er man ofte flau.
? What happens at the end? | Aisha saves the ball. | The tall girl scores. | Aisha leaves the team. || Hun tar borti ballen, og laget roper navnet hennes. De er glade!
O give up | gi opp | gi bort | gi tilbake || <she doesn't give up> betyr at hun fortsetter.
M Trykk på setningen som viser at laget er stolt av Aisha. | Some of the other players look at each other. / A tall girl shoots. / Then she hears her whole team shouting her name. | 2 || At hele laget roper navnet hennes, viser at de er glade og stolte.
# The pancake problem
Sam and his little sister Lily want to surprise their parents with breakfast. They find a recipe for pancakes. It says: flour, eggs, milk and a little salt.

"How much is a little?" asks Lily.

"I don't know," says Sam. "Perhaps one cup?"

The pancakes look perfect. They are round and golden. The parents sit down and take a big bite. Dad's eyes get very big. Mum drinks a whole glass of water. Nobody says a word.

Then Lily tastes hers. "Yuck!" she shouts. "It tastes like the sea!"

Everybody starts laughing. Half an hour later they are all eating bread and jam.
? What mistake do Sam and Lily make? | They use too much salt. | They forget the eggs. | They burn the pancakes. || De bruker en hel kopp salt. Lily sier at det smaker som havet.
? Why does Mum drink a whole glass of water? | The pancakes are very salty. | She is always thirsty. | The pancakes are much too hot. || Salt mat gjør oss tørste.
? Why does nobody say a word? | They want to be kind. | They are asleep. | They are too angry to talk. || Foreldrene vil være snille. Det står ikke, men vi forstår det.
? What do they eat in the end? | bread and jam | pancakes | fish || <Half an hour later they are all eating bread and jam.>
S The pancakes look bad. | No || <The pancakes look perfect.> De **ser** fine ut, men smaker ille.
O taste | å smake | å teste | å hate || <Then Lily tastes hers> betyr at hun smaker på sin.
# A night in the tent
"I'm not afraid of the dark," said Kofi. He and his cousin Ben were in a tent in Ben's garden. It was the first night of the summer holidays.

At eleven o'clock they turned off the torch. It was very quiet. Then they heard it: scratch, scratch, scratch.

"What was that?" whispered Ben.

"Just the wind," said Kofi, but his voice was not very steady.

Scratch, scratch. Something moved outside. The boys could see a small shadow on the tent. Ben held Kofi's arm. Slowly, the zip opened a little, and a wet nose came in. It was Biscuit, Ben's dog, and he wanted to sleep in the tent, too.

"I told you," said Kofi. "Nothing to be afraid of." But he let Biscuit sleep right next to him all night.
? Where was the tent? | in Ben's garden | in the forest | on the beach || <in a tent in Ben's garden>
? What made the scratching sound? | a dog | the wind | a bear || <It was Biscuit, Ben's dog>
? Was Kofi afraid? | Yes, a little. | No, not at all. | We can't know anything about it. || <his voice was not very steady> viser at han var litt redd, selv om han ikke sa det.
? Why did Kofi let Biscuit sleep next to him? | He felt safer that way. | Biscuit was ill. | Ben told him to do it. || Kofi var nok mer redd enn han ville si. Det var trygt å ha hunden der.
O whispered | hvisket | ropte | plystret || Det var stille og litt skummelt. Da hvisker man.
O torch | lommelykt | tennkule | telt || De skrur av <the torch>, og da blir det mørkt. På amerikansk heter det <flashlight>.
# The map in the book
Priya loved old books. One rainy Tuesday she found a dusty one at the back of the library. It was called "Birds of the North". When she opened it, a yellow piece of paper fell out.

It was a map of the library! There was a red cross behind shelf number nine. Priya looked around. Nobody was watching. She walked to shelf nine and put her hand behind the books. There was a small tin box.

In the box she found a note: "Well done! You are the first person to find this since 1998. Put something you like in the box, and hide the map in another book."

Priya thought for a long time. Then she put her favourite pencil in the box, wrote the date on the note, and hid the map in the most boring book she could find.
? What fell out of the book? | a map | a letter from a friend | some money || <a yellow piece of paper fell out. It was a map of the library!>
? Where was the box? | behind the books on shelf nine | in a book about birds | under a table || <She walked to shelf nine and put her hand behind the books.>
? What did Priya put in the box? | a pencil | a book | a bird || <she put her favourite pencil in the box>
? Why did she choose a boring book for the map? | So it would be hard to find. | Because she liked boring books. | Because it was the only book there. || Få låner en kjedelig bok. Da blir kartet godt gjemt. Det må vi tenke oss til.
R Sett hendelsene i rekkefølge. | Priya found an old book. / A map fell out. / She found a tin box. / She hid the map in another book. || Se på rekkefølgen i avsnittene.
O dusty | støvete | tung | fargerik || Boka sto bakerst og var gammel. Da blir den støvete.
# Runner number 45
The race was five kilometres. Ella had trained for three months, and she felt strong. At four kilometres she was in second place. She could see the back of the girl in front of her: number 12.

Then number 12 fell. She sat on the ground and held her foot.

Ella could hear the people near the finish line. She could win! She ran past the girl. After ten steps she stopped, turned around and ran back.

"Can you stand?" she asked. "Put your arm around me."

They walked the last kilometre together. More than thirty runners passed them. When they crossed the line, the clapping was louder than it had been for the winner.
? How long was the race? | five kilometres | four kilometres | twelve kilometres || <The race was five kilometres.>
? What happened to number 12? | She fell and hurt her foot. | She won the race. | She got lost. || <Then number 12 fell. She sat on the ground and held her foot.>
? What did Ella do first when the girl fell? | She ran past her. | She helped her. | She shouted for help. || <She ran past the girl. After ten steps she stopped …> Først løp hun forbi, og så ombestemte hun seg.
? Why did people clap so loudly for them? | Ella had done something kind. | They were the first to finish. | People wanted to go home. || Ella ga fra seg sjansen til å vinne for å hjelpe. Det syntes folk var flott.
S Ella won the race. | No || Mer enn tretti løpere passerte dem.
O crossed the line | kom i mål | gikk over gata | kom for sent || <The line> er mållinja, <the finish line>.
# The school play
Zoe had the smallest part in the school play. She was a tree. She had no words to say. "All I have to do is stand still," she told her mum.

On the night of the play, the hall was full. Everything went well until the king walked onto the stage. He opened his mouth, but nothing came out. He had forgotten his words. It was terribly quiet.

Zoe knew all the parts, because she had listened every day for weeks. Very quietly, without moving her lips too much, the tree whispered: "Where is my crown?"

"Where is my crown?" shouted the king, and the play went on.

Afterwards the king came over to Zoe. "Best tree ever," he said.
? What was Zoe's part in the play? | a tree | a king | a queen || <She was a tree.>
? What was the king's problem? | He forgot his words. | He lost his crown. | He was too late. || <He had forgotten his words.>
? How did Zoe help him? | She whispered his line to him. | She found his crown. | She said the words to the audience. || <the tree whispered: "Where is my crown?"> Så ropte kongen den samme replikken.
? Why did Zoe know the king's words? | She had listened every day. | She had written the play. | She had been the king last year. || <she had listened every day for weeks>
O part | rolle | del av kroppen | fest || I et skuespill er <part> en rolle. Ordet kan også bety «del», men det passer ikke her.
? What does the story show? | Even a small part can be important. | You must always be a king. | It's easy to be a tree. || Zoe hadde den minste rollen, men hun reddet hele stykket.
# The voice on the radio
Every night, Noah listened to an old radio he had found in his grandfather's garage. Mostly there was only noise. But one night in November, he heard a voice.

"Hello? Is anybody there?" It was a girl. She sounded tired.

Noah pressed the red button. "I can hear you!" he said. "Who are you?"

"My name is Ingrid. I'm on a boat. We have lost our way in the fog, and our phones don't work here. Can you see any lights?"

Noah looked out of his window. From his room he could see the lighthouse on Gull Island. "Go towards the light that blinks twice," he said. "But stay on the left side. There are rocks on the right."

An hour later the radio spoke again. "We're safe," said Ingrid. "Thank you, whoever you are."
? Where did Noah find the radio? | in his grandfather's garage | on a boat | in a shop || <an old radio he had found in his grandfather's garage>
? What was Ingrid's problem? | Her boat was lost in the fog. | She couldn't sleep. | Her radio was broken. || <We have lost our way in the fog>
F What did Noah tell her? | Go towards the light that blinks twice. ; Stay on the left side. | Turn off your phone. ; Wait until the morning. || Han fortalte om lyset, og om steinene på høyre side.
? Why must they stay on the left side? | There are rocks on the right. | The water is warmer there. | There is another boat. || <There are rocks on the right.>
O fog | tåke | frost | bølger || Når man ikke ser veien på sjøen, er det ofte tåke.
S Noah and Ingrid were old friends. | No || <Thank you, whoever you are> betyr «hvem du enn er». De kjente ikke hverandre.
# The bridge builders
The river between the two villages was not wide, but the people on each side had not spoken for years. Nobody remembered why. "They started it," said the people on the north side. "They started it," said the people on the south side.

Mei lived in the north. Tom lived in the south. Every day they sat on each side of the river and shouted jokes to each other. One day Mei threw a stone into the water. Tom threw one, too. The next day they threw two each.

"What are you doing?" asked Mei's father.

"Nothing," said Mei. "Just throwing stones."

By the end of the summer, the stones reached above the water. On the first of September, Mei's father saw a boy from the south drinking juice in his kitchen. He opened his mouth to say something. Then he looked at the wet shoes by the door, and he went to find some biscuits instead.
? Why didn't the two villages talk to each other? | Nobody remembered the reason. | They spoke different languages. | The river was too wide. || <Nobody remembered why.>
? What were Mei and Tom really doing? | building a way across | trying to hit fish | having a competition || Steinene nådde til slutt over vannet. Da kunne de gå over.
? How did Tom get to Mei's house? | He walked on the stones. | He swam. | He came by boat. || Skoene var våte, og steinene var høye nok til å gå på.
? What does it mean that Mei's father went to find biscuits? | Tom was welcome. | He was hungry. | He was angry with Mei. || Han kunne ha blitt sint, men hentet kjeks til gjesten i stedet.
S "They started it" was said on both sides of the river. | Yes || Både de i nord og de i sør sa det. Det er litt av poenget.
? Which title could also fit the story? | How two children ended an old fight | The most dangerous river | Why you should never throw stones || Barna gjorde det de voksne ikke klarte: De ble venner over elva.
`));

/* ---------- Faktatekster ---------- */
lesing({
  ...T5, id: "e5-fakta", kap: "Lese og skrive", navn: "Read facts", ikon: "🔎", om: "Finn opplysninger i korte faktatekster.",
  forklar: () => [
    { t: "I en faktatekst leser du ofte for å **finne noe bestemt**. Da kan du lete med øynene i stedet for å lese alt like nøye.", f: arket("<The blue whale is the biggest animal in the world. It can be thirty metres long. It eats very small animals called krill.>", { tittel: "Blue whale" }) },
    { t: "Finn først **nøkkelordet** i spørsmålet. Let så etter det samme ordet, eller et ord som betyr det samme, i teksten.", f: linjer([["How", ["long", "rod"], "can a blue whale be?"], ["It can be", ["thirty metres long", "gronn"], "."]]) },
    { t: "**Tall, navn og stor forbokstav** er lette å finne når du lar blikket gli over teksten.", f: spalter([["When?", "bla", ["1969", "<in July>"]], ["Where?", "gronn", ["<Scotland>", "<London>"]], ["How many?", "oransje", ["12", "<two hundred>"]]]) },
    { t: "**Vanlig feil:** Å svare det du tror fra før, i stedet for det som står. Finn setningen som beviser svaret." }
  ]
}, tekster(`
# The biggest animal
The blue whale is the biggest animal in the world. It can be thirty metres long. That is as long as three buses!

Blue whales live in the sea, but they are not fish. They must come up to breathe air.

The biggest animal eats some of the smallest: krill. Krill are only a few centimetres long. A blue whale can eat several tonnes of krill in one day.
N Hvor lang kan en blåhval bli? | tretti meter | tre meter | tretten meter || <It can be thirty metres long.> <Thirty> er 30.
N Hvorfor må blåhvalen opp til overflaten? | for å puste | for å spise | for å sove || <They must come up to breathe air.>
? What does a blue whale eat? | krill | big fish | plants || <The biggest animal eats some of the smallest: krill.>
S A blue whale is a fish. | No || <they are not fish>
O breathe | puste | drikke | bade || Hvalen trenger luft (<air>). <Breathe> er å puste.
? How big are krill? | a few centimetres | a few metres | as long as a bus || <Krill are only a few centimetres long.>
# Life as a sloth
Sloths are the slowest mammals in the world. They live in the forests of Central and South America, and they spend almost all their time in the trees. They eat leaves, sleep and hang upside down.

About once a week, a sloth climbs down to the ground. Why? To go to the toilet!

Sloths move so slowly that small green plants, called algae, grow in their fur. That is useful, because a green sloth is hard to see in a green tree.
N Hvor bor dovendyr? | i Mellom- og Sør-Amerika | i Afrika | i Australia || <the forests of Central and South America>
N Hvor ofte klatrer de ned på bakken? | omtrent én gang i uka | hver dag | omtrent én gang i året || <About once a week>
? Why do sloths climb down? | to go to the toilet | to find food | to play || <To go to the toilet!>
? Why is it useful to be green? | It is harder to see. | It makes the sloth faster. | It tastes good. || <a green sloth is hard to see in a green tree>
O upside down | opp ned | ned på bakken | inne i treet || Dovendyr henger med hodet ned.
? What grows in the sloth's fur? | algae | leaves | flowers || <small green plants, called algae>
# Big Ben
Many people think that Big Ben is the name of the famous clock tower in London. In fact, Big Ben is the name of the big bell inside it. The tower is called Elizabeth Tower.

The bell weighs more than thirteen tonnes. That is more than two elephants. It rings every hour, and it first rang in 1859.

Nobody is quite sure why it is called Ben. Some people think it is named after Sir Benjamin Hall, a tall man who was in charge of the building work.
? What is Big Ben? | a bell | a tower | a man in London today || <Big Ben is the name of the big bell inside it.>
? What is the tower called? | Elizabeth Tower | Ben Tower | London Tower || <The tower is called Elizabeth Tower.>
? How often does the bell ring? | every hour | every day | every minute || <It rings every hour>
T In which year did the bell first ring? | 1859 / in 1859 || <it first rang in 1859>
S Everybody knows for sure why it is called Ben. | No || <Nobody is quite sure why it is called Ben.>
O weighs | veier | er høy | koster || <more than thirteen tonnes> handler om vekt.
# School uniforms
In many countries, pupils wear their own clothes to school. But in the United Kingdom, Ireland and Australia, most pupils wear a school uniform. It is often a shirt, a sweater and trousers or a skirt in the school's colours. Many schools also have a tie.

Some pupils like it. "I never have to think about what to wear," says one girl. "And nobody can see who has expensive clothes."

Others don't agree. "I want to show who I am," says one boy. "In a uniform, we all look the same."
F In which countries do most pupils wear a uniform? | Ireland ; Australia | Norway ; Sweden || <in the United Kingdom, Ireland and Australia>
? What does the girl like about uniforms? | She doesn't have to choose clothes. | They are warm. | They are free. || <I never have to think about what to wear>
? Why doesn't the boy like uniforms? | Everybody looks the same. | They are too expensive. | He doesn't like the tie. || <In a uniform, we all look the same.>
O tie | slips | bukse | skolesekk || <Tie> er slips. Det hører til klærne som er nevnt.
S A uniform is better than your own clothes. | The text doesn't say || Teksten gir begge sider ordet, men sier ikke selv hva som er best.
? What does "their own clothes" mean? | clothes they choose themselves | clothes from the school | old clothes from their parents || <Own> betyr «egne».
# From bean to bar
Chocolate comes from a tree. The cacao tree grows in hot, wet places near the equator. Its fruits are full of beans, and the beans taste bitter.

More than a thousand years ago, the Maya people in Central America made a drink from cacao. It wasn't sweet like hot chocolate today. They often mixed it with chilli!

Chocolate came to Europe in the 1500s, and people started to add sugar. For a long time, chocolate was only a drink. The first modern chocolate bar was made in England in 1847.
? Where do cacao trees grow? | in hot, wet places | in cold, dark places | in dry deserts || <The cacao tree grows in hot, wet places near the equator.>
? What did the Maya people put in their chocolate drink? | chilli | sugar | milk || <They often mixed it with chilli!>
? When was the first modern chocolate bar made? | in 1847 | in 1500 | a thousand years ago || <The first modern chocolate bar was made in England in 1847.>
R Hva kom først? Sett i rekkefølge. | The Maya people drink cacao. / Chocolate comes to Europe. / The first modern chocolate bar is made. || For over tusen år siden, så 1500-tallet, så 1847.
O bitter | bittert | søtt | bedre || <Bitter> er nesten likt på norsk. Det er det motsatte av søtt.
S Cacao beans taste sweet. | No || <the beans taste bitter>
# Footprints on the Moon
On 20 July 1969, two astronauts landed on the Moon. A few hours later, Neil Armstrong became the first person to walk there. Since then, only eleven other people have done the same.

The Moon is about 384,000 kilometres away. It took the astronauts more than three days to get there.

There is no wind and no rain on the Moon. That is why the footprints from 1969 are probably still there. You weigh less on the Moon, too. If you weigh 42 kilos on Earth, it feels like 7 kilos on the Moon!
? How many people have walked on the Moon in total? | twelve | eleven | two || Armstrong var den første, og <eleven other people> har gjort det siden: 1 + 11 = 12.
? How long did the trip to the Moon take? | more than three days | a few hours | about half a month || <more than three days>
? Why are the footprints probably still there? | There is no wind or rain. | Somebody looks after them. | They are made of stone. || <There is no wind and no rain on the Moon. That is why …>
S You feel lighter on the Moon. | Yes || <You weigh less on the Moon>
O footprints | fotspor | fotballsko | føtter || <Foot> er fot, og <print> er et avtrykk.
? Who was the first person on the Moon? | Neil Armstrong | the text doesn't tell us | eleven people || <Neil Armstrong became the first person to walk there>
# The Tube
London has the oldest underground railway in the world. It opened in 1863. The first trains were pulled by steam engines, so the tunnels were full of smoke. Passengers coughed all the way to work!

Today the trains are electric, and Londoners call the railway "the Tube", because many of the tunnels are round like a tube. There are more than 270 stations.

When you get on or off, you often hear a voice say: "Mind the gap!" It means that you must be careful, because there is an open space between the train and the platform.
? Why did passengers cough in the old days? | The tunnels were full of smoke. | Everybody was ill. | It was very cold. || <the tunnels were full of smoke>
? Why is it called "the Tube"? | Many of the tunnels are round. | It was built by Mr Tube. | It is very long. || <many of the tunnels are round like a tube>
O mind the gap | se opp for åpningen | skynd deg | hold deg fast || Man må passe seg for åpningen mellom toget og plattformen.
T When did it open? Write the year. | 1863 / in 1863 || <It opened in 1863.>
S The trains use steam engines today. | No || <Today the trains are electric>
? What is London's underground railway compared to others? | the oldest | the smallest | the newest || <the oldest underground railway in the world>
# Nessie
Loch Ness is a long, deep and dark lake in Scotland. "Loch" is the Scottish word for lake. Many people travel there every year, hoping to see a monster.

The stories about "Nessie" became famous in the 1930s. In 1934, a newspaper printed a photo of a long neck coming out of the water. People all over the world believed it. Sixty years later, the truth came out: The photo showed a toy submarine with a model of a neck on it!

Scientists have looked for a monster with cameras and sound equipment, but nobody has ever found one. The tourists still come, and the shops still sell little green Nessies.
? What is a "loch"? | a lake | a monster | a mountain || <"Loch" is the Scottish word for lake.>
? What did the famous photo really show? | a toy | a real animal | a fish || <The photo showed a toy submarine with a model of a neck on it!>
? When did people learn the truth about the photo? | in the 1990s | in 1934 | in the 1930s || 1934 pluss seksti år er 1994.
S Scientists have found a monster in the lake. | No || <nobody has ever found one>
? Why are the shops probably happy about Nessie? | Tourists buy things. | They like green. | The monster eats there. || Turistene kommer på grunn av historien, og da selger butikkene mer.
O the truth | sannheten | tauet | feilen || <the truth came out> betyr at sannheten kom fram.
# Surfing on the street
In the 1950s, some surfers in California had a problem. On days without waves, they had nothing to do. So they put wheels on wooden boards and "surfed" on the pavement. That was the beginning of skateboarding.

The first wheels were made of metal or clay, and a small stone could throw you off the board. In the 1970s, softer plastic wheels made skateboards much safer and faster.

One dry summer in the 1970s, many people in California had to empty their swimming pools. The skaters jumped over the fences and learned to ride on the curved walls! Today, many skateparks look like empty pools. In 2021, skateboarding was an Olympic sport for the first time.
? Why did the surfers start skateboarding? | There were days without waves. | They were afraid of water. | They wanted to win a medal. || <On days without waves, they had nothing to do.>
? What was wrong with the first wheels? | They were not safe. | They were too soft. | They were too expensive. || <a small stone could throw you off the board>
? Why were the swimming pools empty? | It was a dry summer. | Nobody liked swimming. | The skaters emptied them. || <One dry summer … many people in California had to empty their swimming pools.>
T When was skateboarding an Olympic sport for the first time? Write the year. | 2021 / in 2021 || <In 2021, skateboarding was an Olympic sport for the first time.>
O curved | buet | bratt | ødelagt || Veggene i et basseng kan være runde, altså buede.
O pavement | fortau | asfaltmaskin | strand || <Pavement> er fortau på britisk engelsk. På amerikansk heter det <sidewalk>.
# Born as small as a bean
A baby kangaroo is called a joey. When it is born, it is only about two centimetres long, has no fur and can't see. Still, it climbs all alone through its mother's fur and into her pouch. There it drinks milk and grows for months.

A red kangaroo leaves the pouch for good when it is about eight months old. But long before that, you can see its little head looking out.

Kangaroos live in Australia. They use their strong tail for balance when they jump, and a red kangaroo can jump about eight metres in one leap. But there is one thing they find very difficult: moving backwards.
? What is a "joey"? | a baby kangaroo | a mother kangaroo | a pocket || <A baby kangaroo is called a joey.>
? What does the joey do first, right after it is born? | It climbs into the pouch. | It jumps about eight metres. | It opens its eyes. || <it climbs all alone through its mother's fur and into her pouch>
O pouch | pung på magen | pels på ryggen | hule i bakken || Ungen klatrer inn i den og drikker melk der. Det er pungen til moren.
? What do kangaroos use their tail for? | balance | digging | fighting || <They use their strong tail for balance when they jump>
? What is difficult for a kangaroo? | moving backwards | jumping | climbing into a pouch || <one thing they find very difficult: moving backwards>
S A joey leaves the pouch for good after two months. | No || <when it is about eight months old>
# The dinner that became a word
The word "sandwich" is the name of a town in the south-east of England. It is also the name of a type of food. How did that happen?

In the 1700s there was a nobleman called the Earl of Sandwich. The story says that he loved playing cards so much that he didn't want to stop for dinner. So he asked for some meat between two pieces of bread. Then he could eat with one hand and hold his cards with the other. His friends began to order "the same as Sandwich!"

We don't know if the story about the cards is true. Some people think he was simply working late at his desk. And he was not the first person to put food between bread. People had done that for hundreds of years. But he got the name.
? Why did the Earl want his food between bread? | He wanted to keep playing. | He didn't like forks. | He was in a hurry to go home. || Han ville ikke stoppe kortspillet for å spise middag.
S Everyone agrees that the story about the cards is true. | No || <We don't know if the story about the cards is true.>
S The Earl was the first person to put food between bread. | No || <he was not the first person>
O nobleman | adelsmann | snill mann | kokk || <Earl> er en adelstittel, omtrent som «jarl».
? What did his friends say? | "The same as Sandwich!" | "One sandwich, please." | "Stop eating!" || <His friends began to order "the same as Sandwich!">
? What are the two meanings of "Sandwich" in the first lines? | a town and a type of food | a man and a game | a famous town and a card game || <the name of a town … also the name of a type of food>
# Talking with your hands
There are more than a hundred sign languages in the world. They are real languages with their own grammar, and they are not the same everywhere. A deaf person from London uses British Sign Language, but a deaf person from New York uses American Sign Language. If they meet, they can't understand everything the other one signs, although they both read English!

In sign language, you use your hands, but your face is just as important. If you lift your eyebrows, a sentence can become a question.

Babies with deaf parents learn to sign at about the same age as other babies learn to talk. They even "babble" with their hands, just like other babies say "ba-ba-ba".
? What is the main point of the first paragraph? | There are many different sign languages. | Sign language is easy to learn. | All deaf people live in London or New York. || Avsnittet handler om at det finnes mange tegnspråk, og at de er ulike.
? How can you make a sentence into a question? | by lifting your eyebrows | by closing both your eyes | by speaking louder || <If you lift your eyebrows, a sentence can become a question.>
S British and American Sign Language are the same. | No || De to kan ikke forstå alt den andre sier.
O deaf | døv | død | stille || <Deaf> betyr døv. <Dead> betyr død. Se på bokstavene!
O babble | bable | boble | brøle || Babyer sier «ba-ba-ba». På norsk sier vi også bable.
? What is surprising about babies with deaf parents? | They "babble" with their hands. | They never learn to talk. | They learn to read first. || <They even "babble" with their hands>
`));
/* ---------- Rettskriving ---------- */
const STAV5 = R(`
because|becouse|becaus|becuse|fordi
friend|frend|freind|frind|venn
school|shool|skool|schol|skole
people|peopel|pepole|peaple|folk
with|whit|wiht|vith|med
what|wath|vhat|whot|hva
write|wriet|wryte|writte|skrive
could|cood|coud|kould|kunne
beautiful|beutiful|beautifull|butiful|vakker
because of|becouse of|becaus off|beacause of|på grunn av
tomorrow|tomorow|tommorow|tommorrow|i morgen
favourite|favorit|favourit|favuorite|favoritt
really|realy|relly|reely|virkelig
different|diffrent|differnt|diferent|forskjellig
which|wich|whitch|wihch|hvilken
believe|beleive|belive|beliefe|tro
every|evry|everey|evrey|hver
answer|anser|awnser|ansver|svar
enough|enuogh|enouf|enaugh|nok
Wednesday|Wensday|Wednsday|Wendesday|onsdag
interesting|intresting|interessting|interresting|interessant
usually|usualy|ussually|usally|vanligvis
always|allways|alwais|alwys|alltid
bought|bougth|bouht|boght|kjøpte
though|thoug|thougth|thogh|selv om
together|togheter|togehter|to gether|sammen
breakfast|breakfest|brekfast|breackfast|frokost
language|languege|langauge|lanugage|språk
February|Febuary|Februrary|Febuary|februar
necessary|neccessary|necesary|neccesary|nødvendig
`).map(x => ({ w: x[0], g: [...new Set(x.slice(1, 4))], no: x[4] }));
// Setninger der bare store bokstaver, tegn eller apostrof er feil: riktig | feil | regel
const TEGN5 = R(`
I like dogs.|i like dogs.|I
Adam and I are friends.|Adam and i are friends.|I
We live in Norway.|we live in norway.|N
My birthday is in May.|My birthday is in may.|D
See you on Monday!|See you on monday!|D
Do you speak English?|Do you speak english?|S
Where do you live?|Where do you live.|sp
I don't know.|I dont know.|ap
She can't swim.|She cant swim.|ap
It's raining.|Its raining.|ap
We have cats, dogs and birds.|We have cats dogs and birds.|k
On Friday I play tennis.|On friday i play tennis.|D
My uncle speaks French and Spanish.|My uncle speaks french and spanish.|S
What time is it?|what time is it.|sp
They aren't at home.|They arent at home.|ap
Mrs Hill lives in Scotland.|Mrs hill lives in scotland.|N
I'm eleven years old.|Im eleven years old.|ap
In December I visit my Norwegian grandmother.|In december i visit my norwegian grandmother.|S
I bought milk, bread, eggs and cheese.|I bought milk bread eggs and cheese.|k
Isn't it cold in January?|Isnt it cold in january.|sp
Let's meet on Saturday, OK?|Lets meet on saturday, OK?|ap
Yes, I think it's Tuesday today.|Yes, i think its tuesday today.|D
`);
const TREG = { I: "<I> (jeg) har alltid stor bokstav, også midt i setningen.", N: "Setningen begynner med stor bokstav, og navn på personer og land har stor bokstav.", D: "Ukedager og måneder har stor bokstav på engelsk: <Monday, May>. På norsk har de liten.", S: "Språk og nasjonaliteter har stor bokstav på engelsk: <English, Norwegian>. På norsk har de liten.", sp: "Et spørsmål slutter med spørsmålstegn.", ap: "Apostrofen viser at en bokstav er borte: <do not – don't, it is – it's, I am – I'm>.", k: "I en liste setter vi komma mellom tingene, og <and> før den siste." };
const KORTE = R(`I am|I'm\ndo not|don't\nit is|it's\ncannot|can't\nyou are|you're\nis not|isn't\nthey are|they're\ndoes not|doesn't\nwe are|we're\nare not|aren't\nshe is|she's\nI will|I'll\ndid not|didn't\nwill not|won't\nwas not|wasn't\nhave not|haven't\nlet us|let's\nwould not|wouldn't`);
const ST = {
  velg: (r, n) => { const x = r.av(vindu(STAV5, n)); return V(`Hvordan skrives ordet for «${x.no}»?`, x.w, x.g.slice(0, 3), [{ t: `<${x.w}> betyr ${x.no}. Se på hele ordet, og prøv å huske den vanskelige delen.` }], { ...EN, hint: "Dekk til ordene, og prøv å se det riktige for deg først." }); },
  diktat: (r, n) => { const x = r.av(vindu(STAV5, n)); return TE("Lytt, og skriv ordet.", x.w, [{ t: `<${x.w}> betyr ${x.no}.` }], { ...EN, ...hor(x.w, `Skriv på engelsk: ${x.no} (begynner på ${x.w[0]})`), hint: `Det betyr «${x.no}», og begynner på **${x.w[0]}**.` }); },
  finn: (r, n) => { const l = r.trekk(vindu(STAV5, n).filter(x => !/ /.test(x.w)), 5), f = l[0], g = r.av(f.g.filter(x => !/ /.test(x))), alle = r.bland([[g, 1], ...l.slice(1).map(x => [x.w, 0])]); return { type: "merk", sp: "Ett av ordene er skrevet feil. Trykk på det.", tekst: alle.map(([w, k]) => k ? `[${w}]` : w).join(", "), ...EN, hint: "Se på vokalene midt i ordet, og på doble bokstaver.", losning: [{ t: `Riktig skrivemåte er <${f.w}> (${f.no}).` }] }; },
  tegn: (r, n) => { const [a, b, k] = r.av(vindu(TEGN5, n)); return TE("Rett setningen. Se på store bokstaver og tegn.", [a, a.replace(/^((?:On|In) \w+) /, "$1, "), a.replace(/(, \w+) and /, "$1, and ")], [{ t: `<${a}>` }, { t: TREG[k] }], { ...EN, noye: true, start: b, hint: "Sjekk: store bokstaver, apostrof, komma og tegnet til slutt." }); },
  tegnVelg: (r, n) => { const [a, b, k] = r.av(vindu(TEGN5, n)), c = [a.toLowerCase() === a ? null : a[0] + a.slice(1).toLowerCase(), a.replace(/[.?!]$/, m => m === "?" ? "." : "")].filter(x => x && x !== a && x !== b); return V("Hvilken setning er skrevet helt riktig?", a, [...new Set([b, ...c])].slice(0, 3), [{ t: `<${a}>` }, { t: TREG[k] }], { ...EN, hint: "Se på hver store bokstav, apostrof og tegnet til slutt." }); },
  kort: (r, n) => { const [a, b] = r.av(vindu(KORTE, n)), s = n > 3 && r.sjanse(.5); return TE(s ? `Skriv den lange formen av <${b}>.` : `Skriv den korte formen av <${a}>.`, s ? a === "cannot" ? ["cannot", "can not"] : /^(she|it) is$/.test(a) ? [a, a.replace("is", "has")] : a : b, [{ t: `<${a}> = <${b}>. ${a === "will not" ? "Denne er uregelrett!" : "Apostrofen står der en eller flere bokstaver er borte."}` }], { ...EN, noye: false, hint: s ? "Hvilke bokstaver er borte der apostrofen står?" : "Ta bort bokstaver, og sett apostrof der de var." }); },
  regel: (r, n) => { const l = r.trekk(["monday|1", "english|1", "london|1", "december|1", "norwegian|1", "maya|1", "canada|1", "tuesday|1", "summer|0", "school|0", "dog|0", "teacher|0", "winter|0", "football|0", "brother|0", "week|0"].map(x => x.split("|")), 7); if (new Set(l.map(x => x[1])).size < 2) return ST.regel(r, n); return SO("Hvilke av disse ordene skal ha stor bokstav på engelsk?", ["stor bokstav", "liten bokstav"], l.map(([w, k]) => [w, 1 - k]), [{ t: `Stor bokstav: <${l.filter(x => x[1] === "1").map(x => stor(x[0])).join(", ")}>.` }, { t: "Navn, land, byer, språk, ukedager og måneder har stor bokstav. Årstider har liten: <summer>." }], { ...EN, hint: "Tenk på navn, språk, dager og måneder." }); }
};
ferdighet({
  ...T5, id: "e5-staving", kap: "Lese og skrive", navn: "Spelling and capital letters", ikon: "✏️", om: "Vanskelige ord, store bokstaver og apostrof.",
  forklar: () => [
    { t: "Engelsk har flere ord med **stor bokstav** enn norsk: <I>, ukedager, måneder, språk og nasjonaliteter.", f: tab([["Norsk", "Engelsk"], ["Adam og jeg", "<Adam and I>"], ["på mandag i mai", "<on Monday in May>"], ["jeg snakker norsk", "<I speak Norwegian>"]]) },
    { t: "**Apostrofen** er et tegn på at noe er borte. Den står akkurat der bokstavene var.", f: linjer([["do n", ["o", "rod", "bort"], "t"], [["don't", "gronn"]], ["it", ["i", "rod", "bort"], "s"], [["it's", "gronn"]]]) },
    { t: "Noen ord må du huske med øynene. Lag en huskeregel!", f: bokser([["because", "<Big Elephants Can Always Understand Small Elephants>", "bla"], ["friend", "<There is an END in friEND.>", "gronn"], ["believe", "<Never beLIEve a LIE.>", "oransje"]]) },
    { t: "**Vanlig feil:** Å skrive ordet slik det høres ut. Skriv det, se på det, og spør: Har jeg sett det slik før?" }
  ],
  oppgave: grader([[ST.velg, ST.velg, ST.tegnVelg, ST.regel], [ST.velg, ST.finn, ST.tegnVelg, ST.kort, ST.regel], [ST.diktat, ST.finn, ST.tegn, ST.kort, ST.velg], [ST.diktat, ST.tegn, ST.finn, ST.kort, ST.tegn], [ST.diktat, ST.tegn, ST.diktat, ST.kort, ST.finn]]),
  rask: (r, n) => { const x = r.av(vindu(STAV5, n)); return { q: x.no, svar: x.w, feil: x.g.slice(0, 3) }; }
});

/* ---------- Skrive ---------- */
const BIND5 = bank(`
I like cats [and|but|because] dogs.|and
I like cats, [but|or|because] my sister likes dogs.|but||and
I'm tired [because|so|but] I went to bed late.|because
It was raining, [so|because|but] we stayed inside.|so||and
Do you want tea [or|but|so] juice?|or
He is small, [but|because|so] he is very strong.|but||yet
We were hungry, [so|because|or] we made some pancakes.|so||and
Everyone cheered [because|but|or] their team had won.|because||when/after/as
I have a bike [and|so|because] a skateboard.|and
Hurry up, [or|and|because] we will miss the bus!|or
I called him, [but|so|because] he didn't answer.|but
The shop was closed, [so|because|or] we went home.|so||and
I love winter [because|so|but] I can go skiing.|because||when/as
Is it a dog [or|but|so] a wolf?|or
They played well, [but|because|so] they lost the match.|but||yet
My phone was dead, [so|because|but] I couldn't call you.|so||and
`, { and: "<and> legger noe til.", but: "<but> viser en motsetning: noe annet enn du venter.", because: "<because> forteller hvorfor. Grunnen kommer etter.", so: "<so> forteller hva som skjedde på grunn av det første.", or: "<or> brukes når man velger, eller når noe ellers vil skje." }, "Hva er sammenhengen: noe mer, noe motsatt, en grunn eller et resultat?");
const REKS5 = R(`
En tekst om deg selv|Hi! My name is Noah and I am eleven years old.|I live in Trondheim with my mum and my sister Ida.|Ida and I play handball in our spare time.|What about you? Please write back!
Et postkort|Dear Grandma,|We are in Scotland now. It is rainy, but beautiful.|There are many old castles here. Yesterday we saw a big one!|Love from Ella
En dag på skolen|First we had maths.|Then we had a break and played outside.|After lunch we had music.|Finally, we went home.
Slik lager du te|First, boil some water.|Then put the tea bag in a cup.|After that, pour the hot water into the cup.|Finally, wait three minutes and take out the tea bag.
En fortelling|One cold night, Kofi heard a strange sound outside.|He opened the door and saw a small fox in the snow.|The fox looked at him and ran into the forest.|Kofi closed the door and smiled. Nobody would believe him.
En invitasjon|Dear Karim,|I'm having a birthday party on Friday, and I'd love you to come.|It starts at five o'clock. We are going to have pizza.|Please tell me if you can come. Best wishes, Mei
En e-post til en ny venn|Hi Sam!|Thank you for your email. It was fun to read about your school.|My school is quite small. There are only eighty pupils.|How many pupils are there in your school? Write soon! Adam
En bokanmeldelse|I have just read a book called "The Night Train".|It is about two sisters who find a secret train.|I liked it because it was exciting and a bit scary.|If you like mysteries, you should read it, too.
Et uhell|Last Saturday I tried to bake bread for the first time.|I forgot the bread because my friend called me.|Suddenly there was smoke in the kitchen.|Dad opened all the windows, and we ordered pizza instead.
Et leserinnlegg|I think our school needs more bike racks.|Every morning, many pupils have to leave their bikes on the grass.|If we had more racks, the grass would look better and the bikes would be safe.|That is why I hope the head teacher will read this.
`).map(([t, ...l]) => ({ t, l }));
const BEST5 = R(`Du skriver til læreren din. Hvilken hilsen passer?|Dear Mrs Brown,|Yo, teacher!|Hey you,|<Dear …> er høflig og passer i brev og e-post til voksne.
Du skriver en melding til bestevennen din. Hvilken start passer?|Hi, Adam! Guess what happened today!|Dear Sir or Madam,|To whom it may concern,|Til en venn kan du skrive slik du snakker.
Du skriver et postkort til besteforeldre. Hvilken avslutning passer?|Love from Nora|Bye, whatever.|The end.|<Love from …> er vanlig til familie og nære venner.
Hvilken setning passer best som start på en fortelling?|One dark evening, the lights went out in the whole town.|My story is about something and it is good.|And then it was finished.|En god start gjør at leseren vil vite mer.
Hvilken setning forteller mest?|The small, wet dog was shaking under the table.|There was a dog.|The dog was there and it was a dog.|Ord som <small, wet> og <shaking> gjør at vi ser det for oss.
Hvilken setning passer best som slutt på en e-post til en ny venn?|I hope to hear from you soon!|I don't care if you answer.|Finished now.|<I hope to hear from you soon> er vennlig og gir leseren lyst til å svare.
Du vil fortelle hvorfor du liker svømming. Hvilken setning er best?|I like swimming because I feel free in the water.|I like swimming. It is swimming.|Swimming is a sport in water.|<because> gir en grunn. Da får leseren vite hvorfor.
Hvilken overskrift passer til en tekst om hvordan man lager popcorn?|How to make popcorn|My summer holiday|I like corn, do you?|Overskriften skal fortelle hva teksten handler om.
Hvilken setning hører **ikke** til i en tekst om hunden din?|My favourite food is pizza.|He is brown and very clever.|He sleeps next to my bed.|Alt i teksten skal handle om temaet. Pizza har ikke noe med hunden å gjøre.
Hvordan kan du slå sammen <I was cold> og <I put on a jumper>?|I was cold, so I put on a jumper.|I was cold, or I put on a jumper.|I was cold because I put on a jumper.|<so> viser at det andre skjer på grunn av det første.
Hvilken setning passer i en invitasjon?|I'd love you to come to my party on Saturday.|I went to a party once.|Parties are loud.|En invitasjon må si hva, når og at du vil at den andre skal komme.
Du skal skrive en beskjed til mamma. Hva mangler i <I'm at Karim's. See you!>?|når du kommer hjem|hvor du er|hvem du er hos|En nyttig beskjed forteller hvor du er **og** når du kommer hjem.`);
const FRI5 = [
  { sp: "Presenter deg selv på engelsk til en klasse i Irland. Fortell navn, alder, hvor du bor og hva du liker.", sjekk: ["Har du med navn, alder og sted?", "Begynner hver setning med stor bokstav?", "Har <I> stor bokstav overalt?"], min: 20, start: "", eksempel: "Hi! My name is Noah, and I am ten years old. I live in Bergen with my mum and two brothers. It rains a lot here! I like football and comics. What do you like?" },
  { sp: "Skriv en melding til en venn. Inviter vennen til å gjøre noe sammen på lørdag. Si hva, hvor og når.", sjekk: ["Står det hva, hvor og når?", "Har <Saturday> stor bokstav?", "Er det et spørsmål til vennen, med spørsmålstegn?"], min: 15, eksempel: "Hi, Mei! Do you want to go swimming on Saturday? We can meet at the pool at eleven o'clock. Remember to bring lunch! Karim" },
  { sp: "Beskriv en person du liker (ikke skriv etternavn). Hvordan ser personen ut, og hvordan er han eller hun?", sjekk: ["Har du brukt <is> om hvordan personen er, og <has> om hår og øyne?", "Har verbene <-s> med <he> eller <she>?", "Har du minst to adjektiver?"], min: 25, eksempel: "My cousin is thirteen years old. She is tall and has short, curly hair. She is very funny, and she always helps me with my homework. We play table tennis every Sunday." },
  { sp: "Skriv en huskelapp på engelsk til noen som skal passe et dyr for deg i helga. Hva må de gjøre?", sjekk: ["Kommer det tydelig fram hva de må gjøre?", "Har du skrevet når eller hvor ofte?", "Har du takket for hjelpen?"], min: 20, eksempel: "Dear Mrs Hill! Please feed the cat twice a day. The food is in the blue box in the kitchen. She likes to sleep on the sofa. Give her fresh water every morning. Thank you very much!" },
  { sp: "Fortell hva du gjorde i går. Skriv i fortid.", sjekk: ["Står verbene i fortid (<played, was, went>)?", "Har du brukt minst to av ordene <first, then, after that, finally>?", "Har du lest teksten høyt for deg selv?"], min: 30, eksempel: "Yesterday I was at school until two o'clock. First, I walked home with Adam. Then we played computer games and had some bread. After that, I practised the piano. Finally, I watched a film with my family." },
  { sp: "Hva er den beste årstiden? Skriv hva du mener, og gi to grunner.", sjekk: ["Har du sagt hva du mener med en gang?", "Har du to grunner, og minst én <because>?", "Har årstidene liten bokstav (<summer, winter>)?"], min: 30, eksempel: "I think winter is the best season. I like it because I can go skiing every day. It is also nice to come home and drink hot chocolate. Some people think winter is too dark, but I like the stars." },
  { sp: "Skriv en kort fortelling som begynner slik: <When I opened the door, …>", sjekk: ["Skjer det noe spennende eller overraskende?", "Står verbene i fortid?", "Har fortellingen en slutt?"], min: 40, start: "When I opened the door, ", eksempel: "When I opened the door, there was a big box on the stairs. It had my name on it, but there was no letter. I heard a sound from the box. Slowly, I opened it. Inside there was a small robot. \"Hello,\" it said. \"I am your new neighbour. My family is waiting next door. Can I borrow some milk?\"" },
  { sp: "Skriv en e-post til en ny venn i Canada. Fortell om skolen din, og still to spørsmål.", sjekk: ["Har du en hilsen i starten og på slutten?", "Har du stilt to spørsmål med <Do you …?> eller <What …?>", "Har du sjekket at verbet passer til personen?"], min: 45, eksempel: "Hi Zoe! My name is Aisha, and I'm in Year 5 in Norway. There are twenty pupils in my class. School starts at half past eight, and my favourite subject is science. We always go outside in the break, even when it rains. What is your favourite subject? Do you have a lot of snow in Canada? I hope to hear from you soon! Best wishes, Aisha" }
];
const SK5 = {
  rekke: (r, n) => { const x = r.av(vindu(REKS5, n, 5)); return RE(`${x.t}: Sett delene i riktig rekkefølge.`, x.l, x.l.map(y => ({ t: `<${y}>` })), { ...EN, hint: "Finn starten først: en hilsen, <First>, eller setningen som forteller hva det handler om." }); },
  best: (r, n) => { const [sp, a, b, c, h] = r.av(vindu(BEST5, n)); return V(sp, a, [b, c], h, /når du/.test(a) ? {} : { ...EN, hint: "Tenk på hvem som skal lese teksten, og hva de trenger å vite." }); },
  fri: (r, n) => { const x = r.av(vindu(FRI5, n, 3, .4)); return { type: "fri", ...x, ...EN }; }
};
ferdighet({
  ...T5, id: "e5-skriv", kap: "Lese og skrive", navn: "Write your own texts", ikon: "📝", om: "Meldinger, e-poster og små fortellinger.", lang: true, uprovd: true, per: 6,
  forklar: () => [
    { t: "Før du skriver: **Hvem** skal lese det, og **hva** trenger de å vite? En melding til en venn er annerledes enn en e-post til en lærer.", f: spalter([["Til en venn", "bla", ["<Hi, Adam!>", "<See you!>"]], ["Til en voksen", "gronn", ["<Dear Mrs Brown,>", "<Best wishes, Adam>"]]]) },
    { t: "Lag en **plan** med tre stikkord. Da vet du alltid hva neste setning skal handle om.", f: bokser([["1. Start", "Hilsen, eller hva teksten handler om", "bla"], ["2. Midten", "To eller tre ting du vil fortelle", "gronn"], ["3. Slutt", "Et spørsmål eller en hilsen", "oransje"]]) },
    { t: "Korte setninger er helt fint. Bind dem sammen med <and, but, because> og <so>, så flyter teksten bedre.", f: linjer([["I was tired.", "I went to bed."], ["I was tired,", ["so", "rod", "derfor"], "I went to bed."]]) },
    { t: "**Les gjennom til slutt.** Se etter tre ting: store bokstaver, verb med <-s>, og punktum. Alle som skriver, gjør feil i første utkast.", f: feilrett([["my sister like dogs and i like cats", "My sister likes dogs, and I like cats."]]) }
  ],
  oppgave: grader([[SK5.rekke, SK5.best, B.fyll(BIND5), SK5.fri], [SK5.rekke, SK5.best, B.fyll(BIND5), B.velg(BIND5, "Hvilken setning gir mening?"), SK5.fri], [SK5.rekke, SK5.best, B.fylle(BIND5, 2), SK5.fri], [SK5.rekke, B.skriv(BIND5, "Hvilket bindeord passer best: <and, but, because, so> eller <or>?"), SK5.best, SK5.fri], [B.fylle(BIND5, 3), SK5.rekke, B.skriv(BIND5, "Hvilket bindeord passer best: <and, but, because, so> eller <or>?"), SK5.fri, SK5.fri]])
});
/* ---------- Ord i slekt ---------- */
const SLEKT = R(`
house|hus|u\nmouse|mus|u\nout|ut|u\nbrown|brun|u\nship|skip|sk\nfish|fisk|sk\nshirt|skjorte|sk\nshoe|sko|sk\nshine|skinne|sk\nthing|ting|t\nthank|takke|t\nthree|tre|t\nthink|tenke|t\nthat|det|t\nmother|mor|e\nwater|vann|v\nwinter|vinter|v\nwind|vind|v\nweek|uke|0\nwhat|hva|hv\nwhere|hvor|hv\nwhite|hvit|hv\nwhale|hval|hv\ncow|ku|u\nmilk|melk|0\nbread|brød|0\nknife|kniv|0\nnight|natt|gh\nlight|lys|0\nright|rett|gh\ndaughter|datter|gh\neight|åtte|gh\nbridge|bru|0\nchurch|kirke|ch\nchin|kinn|0\nstone|stein|0\nbone|bein|0\nhome|hjem|0`).filter(x => !["light", "week", "chin", "bridge"].includes(x[0]));
const MONSTER = { u: "Engelsk <ou/ow> er ofte **u** på norsk: <house> – hus, <mouse> – mus.", sk: "Engelsk <sh> er ofte **sk** på norsk: <ship> – skip, <fish> – fisk.", t: "Engelsk <th> er ofte **t** eller **d** på norsk: <three> – tre, <that> – det.", v: "Engelsk <w> er ofte **v** på norsk: <winter> – vinter.", hv: "Engelsk <wh> er ofte **hv** på norsk: <what> – hva.", gh: "Engelsk <ght> er ofte **tt** på norsk: <night> – natt.", ch: "Engelsk <ch> er noen ganger **k** på norsk: <church> – kirke.", e: "Familieord er ofte i slekt: <mother> – mor, <father> – far.", 0: "Ordene har samme opphav, for engelsk og norsk er språk i slekt." };
const FALSK = R(`
gift|gave|gift (noe giftig)|The [gift|poison|wedding] was wrapped in blue paper.
barn|låve|barn (unge)|The cows sleep in the [barn|child|school].
sky|himmel|sky (på himmelen)|There were no clouds in the [sky|cloud|fog].
time|tid|time (på skolen)|I don't have [time|hour|clock] to play now.
fast|rask|fast (ikke løs)|A cheetah is very [fast|stuck|solid].
dress|kjole|dress (til menn)|She wore a red [dress|suit|tie] to the party.
chef|kokk|sjef|The [chef|boss|driver] made a wonderful soup.
bad|dårlig|bad (baderom)|I feel [bad|bath|bathroom] about what I said.
kind|snill|kinn|Thank you! You are so [kind|cheek|child].
brand|merke (på klær)|brann|What [brand|fire|burn] of shoes do you like?
novel|roman|novelle|A [novel|short story|poem] can have more than three hundred pages.
eventually|til slutt|eventuelt|We waited for hours, but [eventually|perhaps|if necessary] the train came.
fabric|stoff|fabrikk|This [fabric|factory|machine] is soft, so it is good for shirts.
map|kart|mappe|Look at the [map|folder|briefcase] to find the way.
announce|kunngjøre|annonse (reklame)|They will [announce|advertise|sell] the winner on Friday.
pest|skadedyr|pest (sykdom)|The farmer says rabbits are a [pest|disease|fever], because they eat his carrots.
blanket|teppe (å ha over seg)|blankett|It was cold, so I took a [blanket|form|paper].
actual|faktisk|aktuell|The [actual|current|modern] price was much higher than we thought.
`).map(([w, no, f, s]) => ({ w, no, f, s }));
const SPRAK = R(`
mother|mor|Mutter|madre
night|natt|Nacht|noche
three|tre|drei|tres
school|skole|Schule|escuela
music|musikk|Musik|música
name|navn|Name|nombre
nose|nese|Nase|nariz
sun|sol|Sonne|sol
six|seks|sechs|seis
cat|katt|Katze|gato
family|familie|Familie|familia
January|januar|Januar|enero
animal|dyr|Tier|animal
hand|hånd|Hand|mano
winter|vinter|Winter|invierno
flower|blomst|Blume|flor
number|nummer|Nummer|número
new|ny|neu|nuevo
`);
const OS = {
  gjett: (r, n) => { const x = r.av(vindu(SLEKT, n)); return V(`Du har aldri sett ordet før, men det likner på et norsk ord. Hva betyr <${x[0]}>?`, x[1], andre(r, SLEKT.map(y => y[1]), x[1]), [{ t: `<${x[0]}> = ${x[1]}. ${MONSTER[x[2]]}` }], { hint: "Si ordet høyt, og bytt ut lydene som pleier å skifte." }); },
  par: (r, n) => { const l = r.trekk(vindu(SLEKT, n), 5); return PA("Finn ordene som er i slekt.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `<${x[0]}> – ${x[1]}` })), { hint: "Se på bokstavene som er like, og hør på lyden." }); },
  monster: (r, n) => { const k = r.trekk(["u", "sk", "t", "hv", "gh"].slice(0, n < 4 ? 4 : 5), 2), N = { u: "<ou/ow> blir u", sk: "<sh> blir sk", t: "<th> blir t/d", hv: "<wh> blir hv", gh: "<ght> blir tt" }, l = k.flatMap((g, i) => r.trekk(SLEKT.filter(x => x[2] === g), 3).map(x => [x[0], i])); return SO("Hvilket mønster følger ordene når de blir norske?", k.map(g => N[g]), l, l.map(([w]) => SLEKT.find(x => x[0] === w)).map(x => ({ t: `<${x[0]}> – ${x[1]}` })), { hint: "Oversett ordet til norsk, og se hva som skjer med bokstavene." }); },
  falskV: (r, n) => { const x = r.av(vindu(FALSK, n)); return V(`Pass på, dette er en «falsk venn»! Hva betyr <${x.w}>?`, x.no, [x.f, ...andre(r, FALSK.map(y => y.no), x.no, 2)], [{ t: `<${x.w}> betyr **${x.no}**. Det likner på det norske ordet «${x.f.replace(/ \(.*/, "")}», men betyr noe annet.` }, { t: `<${hel(x.s)}>` }], { hvis: { [x.f]: `Det er det norske ordet som likner. Det engelske <${x.w}> betyr noe annet.` }, hint: `Se på setningen: <${hel(x.s)}>` }); },
  falskF: (r, n) => { const x = r.av(vindu(FALSK, n)); return FY("Hvilket ord passer?", x.s, [{ t: `<${x.w}> betyr **${x.no}**, ikke «${x.f.replace(/ \(.*/, "")}».` }], { hint: "Et ord som likner på norsk, kan bety noe helt annet. Hva trenger setningen?" }); },
  falskP: (r, n) => { const l = r.trekk(vindu(FALSK, n), 4); return PA("Falske venner: Finn det ordene virkelig betyr.", l.map(x => [`<${x.w}>`, x.no]), l.map(x => ({ t: `<${x.w}> betyr ${x.no}, ikke «${x.f}».` })), { hint: "Det norske ordet som likner mest, er feil her." }); },
  sprak: (r, n) => { const x = r.av(vindu(SPRAK, n)), k = /January|hand/.test(x[0]) ? 2 : x[0] === "animal" ? 3 : r.hel(2, 3), navn = k === 2 ? "tysk" : "spansk"; return V(`Ordet **${x[k]}** er ${navn}. Hva tror du det heter på engelsk?`, x[0], andre(r, SPRAK.map(y => y[0]), x[0]), [{ t: `**${x[k]}** (${navn}) = <${x[0]}> (engelsk) = ${x[1]} (norsk). ${k === 2 ? "Tysk, engelsk og norsk er alle germanske språk." : "Mange ord likner fordi språkene har lånt fra hverandre, eller har samme opphav langt tilbake."}` }], { ...EN, hint: `Likner det på et norsk ord? Den første lyden er ofte lik.` }); },
  sprakPar: (r, n) => { const l = r.trekk(vindu(SPRAK, n), 4), k = r.hel(2, 3); return PA(`Koble det engelske ordet til det ${k === 2 ? "tyske" : "spanske"}.`, l.map(x => [x[0], x[k]]), l.map(x => ({ t: `<${x[0]}> – ${x[k]} – ${x[1]}` })), { ...EN, hint: "Let etter lyder og bokstaver som er like." }); }
};
ferdighet({
  ...T5, id: "e5-ordslekt", kap: "Språk og verden", navn: "Words in the family", ikon: "🌳", om: "Bruk norsk og andre språk til å forstå engelske ord, og se opp for falske venner.",
  forklar: () => [
    { t: "Engelsk, norsk og tysk er **i slekt**. For over tusen år siden var de mye likere. Derfor kjenner du igjen mange ord uten å ha lært dem.", f: tab([["Engelsk", "Norsk", "Tysk"], ["<mother>", "mor", "Mutter"], ["<night>", "natt", "Nacht"], ["<winter>", "vinter", "Winter"]]) },
    { t: "Lydene skifter ofte på samme måte. Kan du mønsteret, kan du gjette nye ord.", f: tab([["Mønster", "Eksempel"], ["<sh> – sk", "<ship> – skip"], ["<ou> – u", "<house> – hus"], ["<th> – t", "<three> – tre"], ["<wh> – hv", "<white> – hvit"]]) },
    { t: "Men pass på **falske venner**: ord som ser like ut, men betyr noe annet.", f: spalter([["Ordet", "bla", ["<gift>", "<barn>", "<sky>"]], ["Betyr", "gronn", ["gave", "låve", "himmel"]], ["Ikke", "rod", ["gift", "barn", "sky"]]]) },
    { t: "**Trikset:** Gjett, og sjekk så om det gir mening i setningen. <There is a cow in the barn>: Ei ku i et barn? Nei, i en låve!", f: linjer([["There is a cow in the", ["barn", "rod", "låve"], "."]]) }
  ],
  oppgave: grader([[OS.gjett, OS.par, OS.gjett, OS.sprak], [OS.gjett, OS.monster, OS.falskV, OS.par, OS.sprak], [OS.falskV, OS.falskF, OS.monster, OS.sprak, OS.falskP], [OS.falskF, OS.falskP, OS.sprakPar, OS.monster, OS.gjett], [OS.falskF, OS.falskV, OS.falskP, OS.sprakPar, OS.sprak]]),
  rask: (r, n) => { if (n > 2 && r.sjanse(.6)) { const x = r.av(vindu(FALSK, n)); return { q: `<${x.w}>`, svar: x.no, feil: [x.f, ...andre(r, FALSK.map(y => y.no), x.no, 2)] }; } const x = r.av(vindu(SLEKT, n)); return { q: `<${x[0]}>`, svar: x[1], feil: andre(r, SLEKT.map(y => y[1]), x[1]) }; }
});

/* ---------- Ordbok ----------  ord: [[ordklasse, betydning, setning], …] */
const ORDB = `
match: n|kamp|We won the match 3–1. / n|fyrstikk|He used a match to light the candle. / v|passe til|Your socks don't match your shoes.
letter: n|brev|I got a letter from my aunt. / n|bokstav|There are 26 letters in the English alphabet.
light: n|lys|Turn off the light, please. / adj|lett (ikke tung)|This bag is very light.
watch: n|armbåndsur|My watch says half past ten. / v|se på|We watch films on Fridays.
bat: n|flaggermus|A bat can fly in the dark. / n|balltre|She hit the ball with a bat.
train: n|tog|The train to London was late. / v|trene|We train twice a week.
ring: n|ring (smykke)|She has a gold ring on her finger. / v|ringe|The phones ring all day at Dad's office.
left: adj|venstre|I write with my left hand. / v|dro (fortid av leave)|They left the party at nine.
cold: adj|kald|The water is too cold. / n|forkjølelse|I have a cold, so I'm staying in bed.
play: v|spille|I play the piano. / n|skuespill|The class is making a play about pirates.
fly: v|fly (gjennom lufta)|Some birds can't fly. / n|flue|There is a fly in my soup!
kind: adj|snill|Our neighbour is very kind. / n|slag, type|What kind of music do you like?
can: v|kan|My baby brother can walk now. / n|boks (av metall)|We opened a can of beans.
wave: n|bølge|A big wave hit the boat. / v|vinke|Wave to Grandma!
nail: n|negl|I broke a nail on my left hand. / n|spiker|He hit the nail with a hammer.
park: n|park|We had a picnic in the park. / v|parkere|You can't park your car here.
point: n|poeng|Our team needs one more point. / v|peke|It's rude to point at people.
bark: v|bjeffe|My dog likes to bark at cats. / n|bark (på et tre)|The bark of the tree was wet.
bank: n|bank|She put her money in the bank. / n|elvebredd|We sat on the bank and watched the boats.
fall: v|falle|Be careful, or you will fall! / n|høst (amerikansk)|In New York the trees are red in the fall.
rock: n|stein|He sat down on a big rock. / n|rock (musikk)|My dad plays rock in a band.
hard: adj|hard|The ground was as hard as stone. / adj|vanskelig|That was a hard question.
`.trim().split("\n").map(l => { const i = l.indexOf(":"); return { w: l.slice(0, i), b: l.slice(i + 1).split(" / ").map(x => { const [k, no, s] = x.split("|").map(y => y.trim()); return { k, no, s }; }) }; });
const KLN = { n: "substantiv (n)", v: "verb (v)", adj: "adjektiv (adj)" };
const oppslag = o => F.ark(o.b.map((x, i) => `${i + 1}. *${x.k}* ${x.no}`).join("\n"), { tittel: `{en:${o.w}}`, farge: "gronn" });
const GRUNN = R(`played|play\ncats|cat\nstories|story\nrunning|run\nboxes|box\nbigger|big\nmade|make\nchildren|child\nwent|go\nwriting|write\nhappiest|happy\nknives|knife\nstopped|stop\nfeet|foot\nswimming|swim\ncried|cry\neasier|easy\nmice|mouse\ntaught|teach\nleaves|leaf\nbought|buy\nworst|bad\ndied|die\nlying|lie`);
const ALFA = R(`dog, cat, fish, bird, lion\nred, blue, green, yellow, white\nblue, black, brown, bird, box\ntable, chair, train, tree, cake\nhouse, horse, hour, home, hot\nthink, thank, three, there, thing\nspoon, sport, spell, speak, spring\nstar, start, stamp, stand, stair\nread, really, ready, real, red\nother, order, orange, open, onion\nwinter, window, wind, wing, wine\nmany, map, man, make, march`);
const HJELP5 = R(`
Du skriver en tekst og er usikker på hvordan <beautiful> staves.|slå opp ordet i ei ordbok|gjette og håpe det beste|velge et annet språk|Ordboka viser skrivemåten på et øyeblikk.
Ordboka gir tre norske ord for <match>. Hva gjør du?|leser setningen og velger det som passer|tar alltid det første|skriver alle tre|Et ord kan ha flere betydninger. Setningen avgjør.
Du finner ikke <went> i ordboka.|slå opp grunnformen <go>|gi opp, for ordet finnes ikke|slå opp <wented>|Ordboka har grunnformen. <Went> er fortid av <go>.
Du vil vite hvordan et ord uttales.|trykke på høyttaleren i en nettordbok|telle bokstavene|se på bildet i boka|Nettordbøker har ofte lyd, så du kan høre ordet.
Du lurer på om <run> er et verb.|se på forkortelsen etter ordet: v|se om ordet er kort|se om det har stor bokstav|I ordboka står <v> for verb, <n> for substantiv og <adj> for adjektiv.
Et oversettelsesprogram gir deg en rar setning. Hva er lurt?|sjekke de viktigste ordene i en ordbok|stole på den, for maskiner tar aldri feil|skrive den med store bokstaver|Programmer kan velge feil betydning. Sjekk selv.
Du leser og møter et ukjent ord som ikke er viktig for handlingen.|lese videre|slutte å lese|slå opp alle ordene på siden|Du trenger ikke kunne hvert ord. Slå opp dem som er viktige.
Du vil huske et nytt ord. Hva hjelper mest?|skrive ordet i en egen setning|se på det én gang|skrive det bare på norsk|Når du bruker ordet selv, husker du det bedre.`);
const OB = {
  bet: (r, n) => { const o = r.av(vindu(ORDB, n)), x = r.av(o.b); return V(`Hvilken betydning av <${o.w}> passer her?\n\n<${x.s}>`, x.no, [...new Set([...o.b.filter(y => y !== x).map(y => y.no), ...(n > 3 ? [] : andre(r, ORDB.flatMap(q => q.b.map(z => z.no)), o.b.map(z => z.no), 1))])], [{ t: `<${x.s}>` }, { t: `Her betyr <${o.w}> **${x.no}**. Det er et ${KLN[x.k]}.` }], { fig: oppslag(o), hint: "Prøv betydningene én og én i setningen. Hvilken gir mening?" }); },
  setn: (r, n) => { const o = r.av(vindu(ORDB, n)), x = r.av(o.b); return V(`I hvilken setning betyr <${o.w}> «${x.no}»?`, x.s, o.b.filter(y => y !== x).map(y => y.s).slice(0, 2), [{ t: `<${x.s}> Her er ordet et ${KLN[x.k]}.` }], { ...EN, hint: "Oversett setningene inni deg, og prøv det norske ordet." }); },
  klasse: (r, n) => { const o = r.av(vindu(ORDB, n)), x = r.av(o.b); return V(`Hva slags ord er <${o.w}> i denne setningen?\n\n<${x.s}>`, KLN[x.k], Object.values(KLN).filter(y => y !== KLN[x.k]), [{ t: `Her betyr <${o.w}> «${x.no}». Det er et ${KLN[x.k]}.` }], { hint: "Er det noe man gjør (verb), en ting eller person (substantiv), eller hvordan noe er (adjektiv)?" }); },
  grunn: (r, n) => { const [a, b] = r.av(vindu(GRUNN, n)); return TE(`Du vil slå opp <${a}>. Hvilket ord leter du etter i ordboka?`, a === "leaves" ? [b, "leave"] : b, [{ t: `Ordboka har grunnformen. <${a}> kommer av <${b}>.` }], { ...EN, hint: "Ta bort endelsen, eller tenk på hva det heter i nåtid eller entall." }); },
  grunnV: (r, n) => { const [a, b] = r.av(vindu(GRUNN, n)); return V(`Hvilket ord må du slå opp for å finne <${a}>?`, b, andre(r, GRUNN.map(x => x[1]), b), [{ t: `<${a}> kommer av <${b}>. I ordboka står verb i grunnform, substantiv i entall og adjektiv uten <-er> og <-est>.` }], { ...EN, hint: "Hva er ordet uten bøying?" }); },
  alfa: (r, n) => { const l = r.av(vindu(ALFA, n, 4)).join("|").split(/[,|]/).map(x => x.trim()), v = r.trekk(l, n < 3 ? 4 : 5).sort(); return RE("Sett ordene i den rekkefølgen de står i ordboka.", v, [{ t: `<${v.join(", ")}>` }, { t: "Er de første bokstavene like, ser du på den neste, og så den neste igjen." }], { ...EN, hint: "Sammenlign bokstav for bokstav fra venstre." }); },
  hjelp: (r, n) => { const [sp, a, b, c, h] = r.av(vindu(HJELP5, n, 6)); return V(`${sp} Hva er lurest?`.replace("? Hva er lurest?", "?").replace("Hva er lurt? Hva er lurest?", "Hva er lurt?"), a, [b, c], h, { hint: "Hva gir et sikkert svar uten at du mister tråden?" }); }
};
ferdighet({
  ...T5, id: "e5-ordbok", kap: "Språk og verden", navn: "Use a dictionary", ikon: "📗", om: "Finn riktig ord og riktig betydning i ordboka.",
  forklar: () => [
    { t: "Et oppslag i ordboka forteller mer enn oversettelsen. Bokstavene etter ordet sier hva slags ord det er: *n* er substantiv, *v* er verb og *adj* er adjektiv.", f: oppslag(ORDB[0]) },
    { t: "Mange ord har **flere betydninger**. Ta aldri bare den første! Prøv dem i setningen din.", f: linjer([["He lit the candle with a", ["match", "rod", "fyrstikk"], "."], ["Our team won the", ["match", "gronn", "kamp"], "."]]) },
    { t: "Ordboka har bare **grunnformen**. Du finner ikke <went>, men du finner <go>.", f: tab([["I teksten", "Slå opp"], ["<stories>", "<story>"], ["<went>", "<go>"], ["<bigger>", "<big>"]]) },
    { t: "En nettordbok kan også **lese ordet høyt**. Oversettelsesprogrammer er raske, men de gjetter. Sjekk de viktige ordene selv." }
  ],
  oppgave: grader([[OB.bet, OB.grunnV, OB.alfa, OB.bet], [OB.bet, OB.grunnV, OB.alfa, OB.klasse, OB.hjelp], [OB.bet, OB.grunn, OB.setn, OB.klasse, OB.hjelp, OB.alfa], [OB.setn, OB.grunn, OB.klasse, OB.bet, OB.alfa, OB.hjelp], [OB.setn, OB.grunn, OB.klasse, OB.bet]])
});

/* ---------- Den engelskspråklige verden ---------- */
const LAND = R(`
the United Kingdom|London|Europe|pounds|Storbritannia
Ireland|Dublin|Europe|euros|Irland
the USA|Washington, D.C.|North America|US dollars|USA
Canada|Ottawa|North America|Canadian dollars|Canada
Australia|Canberra|Oceania|Australian dollars|Australia
New Zealand|Wellington|Oceania|New Zealand dollars|New Zealand
India|New Delhi|Asia|rupees|India
Jamaica|Kingston|North America (the Caribbean)|Jamaican dollars|Jamaica
Nigeria|Abuja|Africa|naira|Nigeria
Kenya|Nairobi|Africa|shillings|Kenya
`).map(([l, h, k, p, no]) => ({ l, h, k, p, no }));
const FAKTA5 = R(`
Folk kjører på venstre side av veien i Storbritannia.|1|I Storbritannia, Irland, Australia, New Zealand, India og flere andre land kjører man på venstre side.
Hovedstaden i Australia er Sydney.|0|Sydney er den største byen, men hovedstaden er Canberra.
I Australia er det sommer i desember.|1|Australia ligger på den sørlige halvkula. Der er årstidene motsatt av våre.
England, Skottland, Wales og Nord-Irland utgjør til sammen Storbritannia (<the UK>).|1|Det fulle navnet er <the United Kingdom of Great Britain and Northern Ireland>.
Irland bruker pund.|0|Republikken Irland bruker euro. Nord-Irland, som er en del av Storbritannia, bruker pund.
I Canada er både engelsk og fransk offisielle språk.|1|Mange canadiere, særlig i provinsen Quebec, har fransk som morsmål.
New York er hovedstaden i USA.|0|Hovedstaden er Washington, D.C. New York er den største byen.
Wales har sitt eget språk i tillegg til engelsk.|1|Walisisk (<Welsh>) er et keltisk språk. Skiltene i Wales er på to språk.
Alle i India har engelsk som morsmål.|0|I India snakkes det hundrevis av språk. Engelsk er mye brukt i skole og arbeid, men er sjelden morsmål.
Skottland ligger nord for England.|1|Skottland er den nordligste delen av Storbritannia.
Nigeria er det landet i Afrika der det bor flest mennesker.|1|Det bor over 200 millioner mennesker i Nigeria. Engelsk er det offisielle språket.
New Zealand har færre innbyggere enn Storbritannia.|1|Det bor omtrent fem millioner mennesker på New Zealand, omtrent som i Norge. I Storbritannia bor det over 65 millioner.
Kenya ligger i Sør-Amerika.|0|Kenya ligger i Øst-Afrika. Der er både engelsk og swahili offisielle språk.
`);
const HVERDAG5 = samtaler(`
@ Du er på besøk i London, og en venn tilbyr deg <tea> klokka seks om kvelden.
Sam: Would you like to stay for tea?
You: …
= Yes, please! What are you having? | No, thank you. I don't drink tea. | Tea? Isn't it too late for a hot drink? || Mange steder i Storbritannia er <tea> også et ord for middag. Vennen spør om du vil spise der.
@ Du skal gå over veien i Dublin sammen med Aoife.
You: The road is clear. Let's go!
Aoife: …
= Wait! Look right first. The cars drive on the left here. | Wait! Look left first. The cars drive on the right here. | Yes, let's go! Cars always stop in Ireland. || I Irland kjører man på venstre side. Da kommer de nærmeste bilene fra **høyre**.
@ Du snakker med Jack i Australia i juli.
You: We're going to the beach today! What about you?
Jack: …
= No beach for me. It's winter here! | Me too! It's summer here, too. | We can't. We have no sea in Australia. || Årstidene er motsatte på den sørlige halvkula. I juli er det vinter i Australia.
@ Du har kjøpt en is i USA. På skiltet sto det tre dollar.
You: Three dollars, right?
Seller: …
= Three dollars plus tax, so it's a bit more. | Three euros, please. We don't take dollars. | No, three kroner. It's the same thing. || I mange delstater i USA er ikke avgiften (<tax>) med i prisen på skiltet. Den legges til når du betaler.
@ Maja viser vennen fra Canada en brødskive med brunost.
Liam: Is this chocolate?
Maja: …
= No, it's brown cheese. It's sweet. Try it! | No, it's an old cheese. Don't look at it, please. | Yes, it's a chocolate bar. || Brunost er en norsk tradisjon mange utlendinger ikke kjenner. Forklar kort, og by på en smak.
@ Emily fra England lurer på hvorfor alle går i tog 17. mai.
Emily: Why is everybody wearing special clothes today?
You: …
= It's our national day. Some people wear a "bunad", a traditional costume. | It's Halloween, so everybody wears a scary costume. | It's cold in May, so we need a lot of extra clothes. || Når noe ikke finnes på engelsk, forklarer du det: <a "bunad", a traditional costume>.
@ Priya i India feirer noe i dag.
Priya: Happy Diwali! There are lights everywhere here.
You: …
= Happy Diwali! How does your family celebrate? | What is wrong with your lamps? Why are they all on? | Merry Christmas, Priya! || <Diwali> er lysfesten som feires av mange i India og i Norge. Det er hyggelig å ønske tilbake og spørre.
@ Du er på skole i Skottland, og alle har skoleuniform.
Isla: Don't you wear a uniform at home?
You: …
= No, in Norway we wear our own clothes. Do you like yours? | Yes, I am a soldier. Are you a soldier, too? | No, we don't wear clothes in Norway. Do you? || Sammenlign gjerne, og spør hva den andre synes.
`);
const LA = {
  hoved: (r, n) => { const x = r.av(vindu(LAND, n, 6)), s = r.sjanse(.5); return s ? V(`Hva heter hovedstaden ${/Jamaica|Zealand/.test(x.no) ? "på" : "i"} ${x.no}?`, x.h, andre(r, [...LAND.map(y => y.h), "Sydney", "New York", "Toronto", "Edinburgh"], x.h), [{ t: `<The capital of ${x.l} is ${x.h.replace(/\.$/, "")}.>` }], { ...EN, hint: "Hovedstaden er ikke alltid den største eller mest kjente byen." }) : V(`<${x.h} is the capital of …>`, x.l, andre(r, LAND.map(y => y.l), x.l), [{ t: `<${x.h} is the capital of ${x.l}.>` }], { ...EN, hint: "Tenk på hvor i verden byen ligger." }); },
  par: (r, n) => { const l = r.trekk(vindu(LAND, n, 6), 4), k = r.sjanse(.7) ? "h" : "p"; return PA(k === "h" ? "Koble landet til hovedstaden." : "Hva betaler man med i disse landene?", l.map(x => [x.l, x[k]]), l.map(x => ({ t: `<${x.l}: ${x[k]}>` })), { ...EN, hint: "Begynn med de landene du kjenner best." }); },
  kont: (r, n) => { const v = ["Europe", "North America", "Oceania", "Africa"], k = r.trekk(v, n < 3 ? 2 : 3), E2 = { Europe: ["the United Kingdom", "Ireland", "Scotland", "Wales", "Malta"], "North America": ["the USA", "Canada", "Jamaica"], Oceania: ["Australia", "New Zealand", "Fiji"], Africa: ["Nigeria", "Kenya", "Ghana", "South Africa"] }, l = k.flatMap((q, i) => r.trekk(E2[q], n < 3 ? 3 : 2).map(w => [w, i])); return SO("I hvilken verdensdel ligger landene der mange snakker engelsk?", k, l, k.map((q, i) => ({ t: `**${q}:** <${l.filter(x => x[1] === i).map(x => x[0]).join(", ")}>` })), { ...EN, hint: "Se for deg verdenskartet." }); },
  sant: (r, n) => { const [s, k, h] = r.av(vindu(FAKTA5, n)); return { type: "valg", sp: `Er dette riktig?\n\n${s}`, valg: ["Ja", "Nei"], svar: k === "1" ? "Ja" : "Nei", losning: h, hint: "Tenk på kartet, og på hva du har hørt om landet." }; },
  hvilke: (r, n) => { const k = r.sjanse(.5), a = r.trekk(FAKTA5.filter(x => (x[1] === "1") === k), 2), b = r.trekk(FAKTA5.filter(x => (x[1] === "1") !== k), 2); return FV(k ? "Hvilke av disse er riktige?" : "Hvilke av disse er **feil**?", a.map(x => x[0]), b.map(x => x[0]), [...a, ...b].filter(x => x[1] === "0").map(x => ({ t: x[2] })), { hint: "Ta én om gangen, og let etter det ene ordet som ikke stemmer." }); },
  setn: (r, n) => { const x = r.av(vindu(LAND, n, 6)); return FY("Fyll ut faktasetningen.", `The capital of ${x.l} is [${[x.h, ...andre(r, LAND.map(y => y.h), x.h, 2)].map(y => y.replace(/\.$/, "")).join("|")}]. People pay with [${x.p}|${andre(r, LAND.map(y => y.p), x.p, 2).join("|")}].`, [{ t: `<The capital of ${x.l} is ${x.h.replace(/\.$/, "")}. People pay with ${x.p}.>` }], { hint: "Se på navnet på landet. Mange penger har navn etter landet." }); }
};
ferdighet({
  ...T5, id: "e5-land", kap: "Språk og verden", navn: "The English-speaking world", ikon: "🌍", om: "Land der folk snakker engelsk, og hvordan de lever.",
  forklar: () => [
    { t: "Engelsk snakkes i alle verdensdeler. I noen land er det morsmålet til de fleste, og i andre er det et felles språk for mange folkegrupper.", f: tab([["Verdensdel", "Noen av landene"], ["<Europe>", "<the UK, Ireland>"], ["<North America>", "<the USA, Canada, Jamaica>"], ["<Oceania>", "<Australia, New Zealand>"], ["<Africa>", "<Nigeria, Kenya>"], ["<Asia>", "<India>"]]) },
    { t: "**The UK** er fire land i ett: England, Skottland, Wales og Nord-Irland. Irland er et eget land.", f: spalter([["The UK", "bla", ["<England>", "<Scotland>", "<Wales>", "<Northern Ireland>"]], ["Eget land", "gronn", ["<Ireland>"]]]) },
    { t: "**Vanlig feil:** Å tro at den mest kjente byen er hovedstaden. Det er Canberra, ikke Sydney, og Washington, ikke New York.", f: feilrett([["Sydney is the capital of Australia.", "Canberra is the capital of Australia."]]) },
    { t: "Folk lever ulikt, og mye er likt også. Når noe er nytt for deg, kan du spørre med interesse: <How do you celebrate it?>", f: prat("Isla: We wear a uniform at school.\nYou: Really? In Norway we wear our own clothes. Do you like yours?") }
  ],
  oppgave: grader([[LA.hoved, LA.par, LA.sant, LA.kont], [LA.hoved, LA.par, LA.sant, LA.kont, replikk(HVERDAG5)], [LA.hoved, LA.setn, LA.sant, LA.kont, replikk(HVERDAG5), LA.hvilke], [LA.setn, LA.hvilke, LA.kont, replikk(HVERDAG5), LA.sant, LA.par], [LA.setn, LA.hvilke, replikk(HVERDAG5), LA.hvilke, LA.hoved]]),
  rask: (r, n) => { const x = r.av(vindu(LAND, n, 6)); return { q: `Hovedstaden ${/Jamaica|Zealand/.test(x.no) ? "på" : "i"} ${x.no}`, svar: x.h, feil: andre(r, LAND.map(y => y.h), x.h) }; }
});

/* ---------- Engelsk i hverdagen ---------- */
const SKILT = R(`
Game over. Try again?|Spillet er slutt. Vil du prøve en gang til?|Spillet starter på nytt om litt.|Du har vunnet! Vil du hente premien din nå?|i et spill
Exit|utgang|inngang|billetter|på en vegg
Push|dytt|dra|ikke åpne|på en dør
Pull|dra|dytt|lukk|på en dør
Closed|stengt|åpent|for kaldt|på en butikkdør
Low battery|Det er lite strøm igjen.|Batteriet er for gammelt.|Batteriet er fullt.|på en skjerm
Sale! 50% off|Halv pris på varene.|Alt koster 50 kroner.|Butikken er stengt halve dagen.|i et vindu
No entry|ingen adgang|ingen utgang|gratis inngang|på et skilt
Loading …|Noe blir lastet inn.|Du har tapt spillet.|Lyden er av.|på en skjerm
Out of order|virker ikke|ute av butikken|bestill her|på en automat
New message|ny melding|nytt passord|ny meny|på en skjerm
Wet floor|vått gulv|hvit dør|varmt gulv|på et skilt
Sold out|utsolgt|på salg|solgt ute|på en plakat
Save changes?|Vil du lagre endringene?|Vil du bytte penger?|Vil du slette alt du har skrevet?|på en skjerm
Keep off the grass|Ikke gå på gresset.|Klipp gresset.|Ta vare på glasset.|på et skilt
Press any key to continue|Trykk på en tast for å fortsette.|Finn nøkkelen for å komme videre.|Pressen kommer snart.|på en skjerm
Mind your head|Pass på hodet.|Bruk hodet.|Ta av deg hatten.|over en lav dør
Do not feed the animals|Ikke gi mat til dyrene.|Dyrene er mette.|Husk å mate dyrene hver dag.|i en dyrepark
Handle with care|Behandle forsiktig.|Hold i håndtaket.|Ta den med deg.|på en pakke
Password must have at least 8 characters|Passordet må ha minst åtte tegn.|Passordet må ha åtte personer.|Passordet kan ha høyst åtte tegn.|på en skjerm
Best before 12 March|best før 12. mars|best etter 12. mars|laget 12. mars|på en matvare
Keep out of reach of children|Oppbevares utilgjengelig for barn.|Bare for barn.|Ha den nær barna.|på en flaske
No service today due to bad weather|Ingen avganger på grunn av dårlig vær.|Ingen betjening på grunn av sykdom.|Været er for varmt i dag.|på en ferge
Please queue here|Still deg i kø her.|Snakk her.|Betal her.|i en butikk
Your account will be deleted if you do not log in within 30 days|Kontoen blir slettet hvis du ikke logger inn innen 30 dager.|Kontoen blir slettet om 30 minutter.|Du kan ikke logge inn på 30 dager.|i en e-post
Free admission for children under 12|Gratis inngang for barn under 12 år.|Barn under 12 år kommer ikke inn.|Alle over 12 kommer gratis inn.|på en plakat
`);
const STRAT5 = R(`
Du leser en melding fra et spill og forstår alt bortsett fra ett ord.|Se på resten av setningen og gjett.|Slå av spillet.|Trykk på en tilfeldig knapp.|Ofte forklarer resten av setningen det ene ordet.
Du snakker med en turist og husker ikke ordet for «paraply».|Forklar: <the thing you use when it rains>.|Slutt å snakke.|Si ordet høyere på norsk.|Når du mangler et ord, kan du forklare det med andre ord.
Du vil lære flere engelske ord av musikk. Hva er lurt?|Les teksten mens du hører på.|Hør på den så lavt som mulig.|Hør bare på sanger uten tekst.|Når du ser og hører ordene samtidig, husker du dem bedre.
Noen snakker veldig fort på engelsk.|Si: <Could you speak a bit more slowly, please?>|Late som om du forstår alt.|Gå din vei.|Det er høflig og helt vanlig å be om at noen snakker saktere.
Du skal huske ti nye gloser til fredag. Hva virker best?|Øve litt hver dag.|Øve en time rett før prøven.|Skrive dem én gang.|Litt øving mange ganger gjør at ordene sitter lenger.
Du er redd for å si noe feil på engelsk.|Prøv likevel.|Vent til du kan alt.|Snakk bare med deg selv.|Alle som lærer et språk, gjør feil. Det er slik man blir bedre.
Du ser en engelsk film med norsk tekst. Hvordan kan du lære mer?|Bytt til engelsk tekst.|Slå av lyden.|Se bare på bildene i filmen.|Da ser du ordene du hører.
Du har skrevet en engelsk tekst. Hva gjør du før du leverer?|Leser gjennom og retter feil.|Leverer med en gang.|Skriver hele teksten om til norsk.|De fleste finner flere feil når de leser en gang til, sakte.
En bruksanvisning finnes bare på engelsk.|Se på bildene og finn ordene du kjenner først.|Kast bruksanvisningen.|Gjett alt uten å lese.|Bilder og kjente ord gir deg det meste. Resten kan du slå opp.
`);
const LAANEORD = R(`fair play|ærlig spill\nweekend|helg\nbabysitter|barnevakt\ncomeback|å komme tilbake\noffline|uten nett\nupdate|oppdatering\nplayer|spiller\nlevel|nivå\nscore|poengsum\nskills|ferdigheter\nbackup|sikkerhetskopi\ndownload|laste ned\nstream|strømme\nlive|direkte\nfake|falsk\nhighscore|rekord\nsupport|hjelp, støtte\ndeadline|frist`);
const ME = {
  skilt: (r, n) => { const x = r.av(vindu(SKILT, n)); return V(`Du ser dette ${x[4]}. Hva betyr det?`, x[1], [x[2], x[3]], [{ t: `<${x[0]}>: ${x[1]}` }], { fig: F.ark(`{en:${x[0]}}`, { farge: r.av(["bla", "rod", "gronn", "oransje"]) }), hint: "Se etter ord du kjenner, og tenk på hvor teksten står." }); },
  hvor: (r, n) => { const l = r.trekk(vindu(SKILT, n), 3); return PA("Koble teksten til betydningen.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `<${x[0]}>: ${x[1]}` })), { hint: "Begynn med den du er sikker på." }); },
  strat: (r, n) => { const x = r.av(vindu(STRAT5, n, 7)); return V(`${x[0]}${/\?$/.test(x[0]) ? "" : " Hva er lurest?"}`, x[1], [x[2], x[3]], x[4], { hint: "Hva hjelper deg å komme videre, og å lære noe samtidig?" }); },
  laan: (r, n) => { const x = r.av(vindu(LAANEORD, n)); return V(`Mange bruker det engelske ordet <${x[0]}> på norsk. Hvilket norsk uttrykk betyr det samme?`, x[1], andre(r, LAANEORD.map(y => y[1]), x[1]), [{ t: `<${x[0]}> = ${x[1]}` }], { hint: "Tenk på hvor du har hørt ordet." }); },
  laanS: (r, n) => { const [w, no] = r.av(vindu(LAANEORD, n)); return TE(`Hvilket engelsk ord har mange begynt å bruke i stedet for «${no}»?`, w === "highscore" ? ["highscore", "high score", "record"] : w === "download" ? ["download"] : w === "weekend" ? ["weekend", "the weekend"] : [w, "a " + w, "to " + w, ...(w === "backup" ? ["back-up", "back up"] : w === "fair play" ? ["fairplay"] : w === "offline" ? ["off-line"] : [])], [{ t: `<${w}> = ${no}` }], { ...EN, hint: `Det begynner på **${w[0]}** og har ${w.replace(/ /g, "").length} bokstaver.` }); }
};
ferdighet({
  ...T5, id: "e5-hverdag", kap: "Språk og verden", navn: "English around me", ikon: "📱", om: "Skilt, skjermer og spill: engelsk du møter hver dag.",
  forklar: () => [
    { t: "Hvor møter du engelsk? I spill, i musikk, på skilt, i apper og på reise. Kanskje kan du mer enn du tror!", f: `<div style="display:grid;gap:8px;max-width:420px;margin:0 auto">${[["Game over. Try again?", "rod"], ["Low battery", "oransje"], ["Sale! 50% off", "gronn"]].map(([t, f], i) => `<div ${an("inn", i * .5)}">${F.ark(`{en:${t}}`, { farge: f })}</div>`).join("")}</div>` },
    { t: "Korte tekster på skilt og skjermer mangler ofte småord. <Wet floor> er kort for <The floor is wet>.", f: linjer([[["Wet floor", "bla", "skiltet"]], ["Be careful!", "The floor is wet."]]) },
    { t: "Mangler du et ord når du snakker? **Forklar det** med ord du kan.", f: prat("Karim: I need a … hmm … the thing you use when it rains.\nMei: Oh, an umbrella! Here you are.") },
    { t: "**Vanlig feil:** Å slutte å prøve når man ikke kan alt. Engelsk er et felles språk for mange som har et annet morsmål. De fleste er mest opptatt av å forstå hva du mener." }
  ],
  oppgave: grader([[ME.skilt, ME.skilt, ME.laan, ME.hvor], [ME.skilt, ME.laan, ME.hvor, ME.strat], [ME.skilt, ME.strat, ME.laan, ME.hvor], [ME.skilt, ME.strat, ME.laanS, ME.hvor], [ME.skilt, ME.laanS, ME.hvor, ME.strat]])
});
}
