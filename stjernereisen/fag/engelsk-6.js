/* Stjernereisen: engelsk, 6. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-6.js. */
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
  rett: (l, sp = "Det er én feil i setningen. Skriv den riktig.") => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(rettbare(x)); return TE(sp, [hel(x.s), ...x.og.map(o => o[0] === "=" ? o.slice(1) : medFeil(x.s, o))], [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...vis(x)], { ...EN, start: medFeil(x.s, f), hint: x.hint }); },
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

/* ============================================================ 6. TRINN ============================================================ */
const T6 = { trinn: 6 };
/* ---------- Reise ---------- */
const REISE = bank(`
We went to Scotland [by|with|on] train.|by
I go to school [on|by|with] foot.|fot
We [arrived at|arrived to|came at] the airport at six.|arr
They arrived [in|to|on] London last night.|arr
Get [on|in|up] the bus at the next stop.|on
Get [in|on|at] the car, please!|in
The plane takes [off|up|on] in ten minutes.|off
How long does it [take|use|need]?|tar
We [missed|lost|dropped] the bus by one minute.|mist
I [lost|missed|dropped off] my passport somewhere in the airport.|tapt
The [trip|travel|travels] to Dublin was great.|trip
We are going [on|to|at] holiday tomorrow.|hol
Can you tell me the [way|road|street] to the station?|vei
We stayed [at|by|on] a small hotel near the sea.|at
`, { by: "Hvordan du reiser: <by> bus, <by> train, <by> car.", fot: "«Til fots» er <on foot>.", arr: "<arrive at> et sted (<the airport>), og <arrive in> en by eller et land (<London>). Aldri <arrive to>.", on: "Inn i noe stort du kan stå i: <get on the bus/train/plane>.", in: "Inn i en bil: <get in the car>.", off: "<take off> er å ta av (om fly), og <land> er å lande.", tar: "«Hvor lang tid tar det?» er <How long does it take?>", mist: "Å ikke rekke bussen er <miss the bus>.", tapt: "Å miste en ting er <lose>. I fortid: <lost>.", trip: "En reise er <a trip>. <Travel> er som regel et verb: <I like to travel.>", hol: "«På ferie» er <on holiday> (på amerikansk <on vacation>).", vei: "Veien å gå er <the way>. En vei biler kjører på, er <a road>.", at: "Vi bor <at a hotel> når vi er på ferie." }, "Hvilke ord hører fast sammen? Prøv å høre dem for deg.");
gloser({
  ...T6, id: "e6-reise", kap: "Ord for verden", navn: "Travel", ikon: "✈️", om: "Tog, fly, hotell og veien fram.",
  forklar: () => [
    { t: "Reiseord henger ofte fast sammen i par. Lær hele uttrykket, ikke bare ordet.", f: tab([["Norsk", "Engelsk"], ["med toget", "<by train>"], ["til fots", "<on foot>"], ["på ferie", "<on holiday>"], ["komme fram til", "<arrive at / in>"]]) },
    { t: "<Get on> brukes når du går inn i noe du kan stå oppreist i. En bil må du krype inn i: <get in>.", f: spalter([["get on / off", "bla", ["<the bus>", "<the train>", "<the plane>"]], ["get in / out of", "oransje", ["<the car>", "<a taxi>"]]]) },
    { t: "**Miss eller lose?** Du kan ikke miste bussen i lomma! Rekker du den ikke, er det <miss>. Blir en ting borte, er det <lose>.", f: feilrett([["I lost the bus.", "I missed the bus."], ["I missed my phone in the park.", "I lost my phone in the park."]]) },
    { t: "Britisk og amerikansk er ulike på reise. Begge er riktige.", f: tab([["Norsk", "Britisk", "Amerikansk"], ["ferie", "<holiday>", "<vacation>"], ["lastebil", "<lorry>", "<truck>"], ["heis", "<lift>", "<elevator>"]]) }
  ]
}, `
ticket|billett|You need a [ticket|suitcase|map] to get on the train.|a piece of paper or a code that lets you travel or go in|🎫
airport|flyplass|The plane is waiting at the [airport|harbour|station].|the place where planes leave and land|🛫
suitcase|koffert|I put all my clothes in a big [suitcase|passport|ticket].|a big box or bag with a handle for your clothes|🧳
map|kart|Look at the [map|key|bill] to find the museum.|a drawing that shows where places are|🗺️
beach|strand|We built a sandcastle on the [beach|road|bridge].|the sand next to the sea|🏖️
bridge|bru|We walked over the [bridge|island|corner] to the other side of the river.|something you use to cross a river|🌉
island|øy|You need a boat to get to the [island|bridge|corner].|land with water all around it|🏝️
passport|pass|Show your [passport|suitcase|map] when you travel to another country.|a small book that shows who you are when you travel|🛂
harbour/port|havn|The boats are waiting in the [harbour|airport|street].|a safe place for boats near land|⚓
platform|perrong|The train to Leeds leaves from [platform|corner|flight] nine.|the place where you wait for a train
journey/trip|reise|The [journey|luggage|gate] took eight hours, so we were tired.|when you travel from one place to another
luggage/baggage|bagasje|Please don't leave your [luggage|flight|delay] here. Somebody might take it.|all the bags you travel with
flight|flytur|Our [flight|harbour|corner] to Dublin takes two hours.|a trip by plane
abroad|i utlandet|She has never been [abroad|at home|upstairs], so this is her first trip out of Norway.|in or to another country
delayed/late|forsinket|The bus is [delayed|early|empty], so we must wait twenty minutes more.|later than it should be
return ticket/round-trip ticket/return|tur-returbillett|We are coming back on Sunday, so we need a [return ticket|single ticket|parking ticket].|a ticket for going to a place and coming back
sightseeing|sightseeing|On the first day we went [sightseeing|sleeping|delaying] and saw the old castle.|visiting famous places in a town
customs|toll (på grensen)|They opened my bag at [customs|breakfast|the pool] to see what I had brought.|the place where they check what you bring into a country
book/reserve|å bestille (rom, billett)|We must [book|read|lose] a room before the summer, or the hotel will be full.|to order a room or a ticket before you travel
crowded/full of people|full av folk|The beach was so [crowded|empty|quiet] that we couldn't find a place to sit.|full of people
crossroads/crossroad/crossing/intersection/junction|veikryss|Turn left at the [crossroads|platform|suitcase], where the two roads meet.|a place where two roads meet
departure|avgang|The board shows the time of [departure|delay|arrival]: our plane leaves at 8.15.|when a plane, train or bus leaves
arrival|ankomst|Her time of [arrival|departure|luggage] is 9.30. We will meet her at the airport then.|when a plane, train or bus comes in
guest house/guesthouse|pensjonat|We stayed in a small [guest house|harbour|airport] with only five rooms.|a small, cheap hotel in someone's house
`, `
Steder du reiser fra|airport, station, harbour, platform, bus stop
Ting du har med|suitcase, passport, map, ticket, luggage
Ting du kan reise med|train, plane, boat, bus, bike
`, [B.fyll(REISE), B.velg(REISE), B.rett(REISE)]);

/* ---------- Natur ---------- */
const VAER = bank(`
It is [raining|rain|rainy] a lot today.|ing
The wind is very [strong|heavy|hard] tonight.|vind
We had [heavy|strong|big] rain all day.|regn
It was a [windy|wind|winding] day, so we flew our kites.|y
There was thick [fog|foggy|frog] in the valley.|s
It's minus ten [degrees|grades|gradings] outside.|grad
The sun [rises|raises|goes up on] in the east.|sol
We could see [lightning|lightening|lighting] in the sky.|lyn
The [thunder|lightning|thunders] was so loud that the dog hid under the bed.|tor
How is the [weather|whether|wether] today?|vaer
It's [getting|coming|doing] dark. Let's go home.|blir
The leaves [fall|falls|falling] from the trees every autumn.|fall
The river was [frozen|freezing in|froze] all winter, so we could skate on it.|is
`, { ing: "Det som skjer nå: <it is raining>. <Rainy> beskriver: <a rainy day>.", vind: "Vind er <strong>: <a strong wind>.", regn: "Regn er «tungt» på engelsk: <heavy rain>.", y: "Adjektiv om vær slutter ofte på <-y>: <sun – sunny, wind – windy>.", s: "Her trengs et substantiv: <fog>. <Foggy> er adjektivet, og <frog> er en frosk.", grad: "Grader er <degrees>. <Grades> er karakterer på skolen.", sol: "Sola står opp: <the sun rises>, og går ned: <the sun sets>.", lyn: "Lyn er <lightning>. Tenk på <light>, men uten e.", tor: "Torden er <thunder>. Det er det du hører. Lynet er det du ser.", vaer: "Vær er <weather>. <Whether> betyr «om».", blir: "«Det blir mørkt» er <it's getting dark>.", fall: "Flere blader: <the leaves fall>, uten <-s>. Ett blad: <the leaf falls>.", is: "Frosset til is er <frozen>." }, "Hvilken form trenger setningen, og hvilke ord hører fast sammen?");
gloser({
  ...T6, id: "e6-natur", kap: "Ord for verden", navn: "Nature and weather", ikon: "🌲", om: "Landskap, dyr og vær.",
  forklar: () => [
    { t: "Mange værord lages av et substantiv og <-y>: <rain> blir <rainy>.", f: tab([["Ting", "Slik er det"], ["<sun>", "<sunny>"], ["<wind>", "<windy>"], ["<fog>", "<foggy>"], ["<cloud>", "<cloudy>"]]) },
    { t: "Det som skjer akkurat nå, har <-ing>. Bruk alltid <it> foran.", f: linjer([[["It", "bla", "alltid med"], ["is raining", "gronn", "skjer nå"], "."], [["It", "bla"], "is a", ["rainy", "oransje", "slik er dagen"], "day."]]) },
    { t: "Regn er «tungt» og vind er «sterk» på engelsk. Slike ord som hører sammen, må du lære som par.", f: spalter([["heavy", "bla", ["<rain>", "<snow>", "<traffic>"]], ["strong", "gronn", ["<wind>", "<coffee>"]]]) },
    { t: "**Vanlig feil:** <Grades> er karakterer. Temperatur måles i <degrees>.", f: feilrett([["It is five grades today.", "It is five degrees today."]]) }
  ]
}, `
forest/wood/woods|skog|There are thousands of trees in the [forest|desert|sky].|a big place with lots of trees|🌲
mountain|fjell|They climbed the highest [mountain|valley|lake] in the country.|very high land with a top|⛰️
river|elv|The [river|desert|hill] runs from the mountains to the sea.|water that runs through the land to the sea
lake|innsjø|You can swim in the [lake|leaf|cloud]. The water is not salty.|water with land all around it
leaf|blad|A [leaf|root|stone] fell from the tree.|a flat green thing that grows on a tree|🍃
storm|storm|The [storm|leaf|river] broke three trees in our garden.|very bad weather with strong wind
bear|bjørn|The [bear|squirrel|owl] sleeps all winter and is bigger than a man.|a big, strong animal that sleeps in winter|🐻
wolf|ulv|A [wolf|bee|seal] looks like a big grey dog.|a wild animal that looks like a dog|🐺
owl|ugle|The [owl|bear|fox] is a bird that hunts at night.|a bird with big eyes that hunts at night|🦉
squirrel|ekorn|A red [squirrel|wolf|whale] ran up the tree with a nut.|a small animal with a big tail that eats nuts|🐿️
bee|bie|The [bee|owl|bear] makes honey.|a small insect that makes honey|🐝
seed|frø|Put the [seed|leaf|branch] in the soil, and it will grow into a flower.|a small thing that a plant grows from|🌱
desert|ørken|It almost never rains in the [desert|forest|harbour].|a very dry place with sand or stones|🏜️
valley|dal|The village lies in a [valley|branch|cave] between two mountains.|low land between hills or mountains
waterfall|foss|The [waterfall|desert|seed] is so loud that we can't hear each other.|water that falls down from a high place
branch|grein|The bird sat on a [branch|cave|wave] high up in the tree.|a part of a tree that leaves grow on
cave|hule|It was dark and cold inside the [cave|cloud|branch].|a big hole in a mountain or under the ground
wild|vill|The horses on the island are [wild|tame|wooden]. Nobody owns them.|living in nature, not with people
thunder|torden|First we saw the lightning, and then we heard the [thunder|snow|fog].|the loud sound after lightning
flood|flom|After five days of heavy rain, there was a [flood|desert|seed] in the town.|when water covers land that is usually dry
soil/earth|jord (til å dyrke i)|Plants need water, light and good [soil|sand castles|thunder].|the top part of the ground, where plants grow
wildlife|dyre- og planteliv|Don't leave rubbish on the beach. It is dangerous for the [wildlife|weather|waves].|animals and plants that live in nature
protect|å beskytte|We must [protect|hunt|forget] the bees, because plants need them.|to keep someone or something safe
endangered/threatened|truet (av utryddelse)|There are few of these animals left. They are [endangered|dangerous|tame].|in danger of disappearing from the earth
`, `
Dyr|bear, wolf, owl, squirrel, bee
Vann i naturen|river, lake, waterfall, sea, pond
Vær|storm, thunder, fog, wind, lightning
Steder på land|mountain, valley, desert, hill, cave
`, [B.fyll(VAER), B.velg(VAER), B.rett(VAER)]);

/* ---------- Kropp og helse ---------- */
const HELSE = bank(`
I [have a|am|got] headache.|have
She [has|is|gets] a fever, so she must stay in bed.|have
My foot [hurts|hurtes|hurting].|hurt
He [broke|broken|break] his arm last week.|broke
You [should|must to|shall] drink more water.|should||must/need to
What's [the matter|the wrong|the problem with]?|matter||wrong/the problem/up
I [feel|feel me|am feeling me] sick.|feel||am feeling
Wash your [hands|hand's|handes] before you eat.|kropp
She [brushes her|brushes the|brushes] teeth twice a day.|kropp
I hope you get [well|good|fine] soon!|well||better
He has a [cold|colds|coldness], so his nose is running.|cold
You look tired. You should [go to bed|go to the bed|lie you] early tonight.|bed
I [cut|cutted|have cut me] my finger yesterday.|cut
`, { have: "Smerter og sykdom «har» man på engelsk: <I have a headache>, <she has a fever>.", hurt: "«Det gjør vondt i foten» er <my foot hurts>. Kroppsdelen er subjektet.", broke: "Å brekke i fortid er <broke>.", should: "Et godt råd: <You should …> uten <to> etter.", matter: "«Hva er i veien?» er <What's the matter?> eller <What's wrong?>", feel: "<I feel sick.> Vi sier ikke «meg» på engelsk.", kropp: "Kroppsdeler får <my, your, his, her>: <brush your teeth>. På norsk sier vi bare «pusse tennene».", well: "<Get well soon!> betyr «god bedring».", cold: "<a cold> er en forkjølelse.", bed: "Å legge seg er <go to bed>, uten <the>.", cut: "<Cut> er likt i nåtid og fortid. Vi sier ikke «meg» på engelsk." }, "Kroppsdeler får ofte <my, your, his, her>. Og hva «har» man når man er syk?");
gloser({
  ...T6, id: "e6-helse", kap: "Ord for verden", navn: "Body and health", ikon: "💪", om: "Fortell hvordan du har det, og gi gode råd.",
  forklar: () => [
    { t: "Når noe er galt med kroppen, bruker engelsk oftest <have>: <I have a headache>.", f: prat("Doctor: What's the matter?\nNoah: I have a sore throat, and my head hurts.") },
    { t: "Med <hurt> er det kroppsdelen som «gjør» noe.", f: linjer([[["My knee", "bla", "kneet mitt"], ["hurts", "rod", "gjør vondt"], "."], [["My legs", "bla", "beina mine"], ["hurt", "rod"], "."]]) },
    { t: "Gode råd gir du med <should>: <You should drink some water.> Verbet etterpå står helt uten endelse.", f: linjer([["You", ["should", "gronn", "bør"], ["rest", "bla", "ingen «to»"], "."]]) },
    { t: "**Vanlig feil:** På norsk pusser vi «tennene». På engelsk sier vi **hvem** sine tenner det er.", f: feilrett([["I brush the teeth.", "I brush my teeth."], ["I washed the hands.", "I washed my hands."]]) }
  ]
}, `
head|hode|Put the helmet on your [head|elbow|heel].|the part of your body above your neck
stomach/tummy/belly|mage|I ate too much, so my [stomach|elbow|neck] hurts.|the part of your body where food goes
knee|kne|She fell and hurt her [knee|hair|neck]. Now she can't bend her leg.|the middle of your leg, where it bends
shoulder|skulder|He put the bag over his [shoulder|toe|eyebrow].|where your arm meets your body
elbow|albue|Your [elbow|knee|heel] is in the middle of your arm.|the place where your arm bends
heart|hjerte|Your [heart|skin|bone] beats faster when you run.|it pumps blood around your body|🫀
bone|knokkel, bein|There are 206 [bones|teeth|muscles] in a grown-up body.|a hard white part inside your body|🦴
tooth|tann|The dentist looked at my [tooth|toe|thumb].|a hard white thing in your mouth|🦷
medicine|medisin|Take this [medicine|plaster|muscle] three times a day.|something you take to get well|💊
plaster/band-aid|plaster|I cut my finger. Can I have a [plaster|pill|scarf]?|a small thing you put on a cut|🩹
ill/sick|syk|He is [ill|well|fit], so he can't come to school today.|not well
fever/temperature|feber|She is very hot. I think she has a [fever|cough|plaster].|when your body is too hot because you are ill|🤒
headache|hodepine|The music was so loud that I got a [headache|stomach|muscle].|when your head hurts|🤕
cough|å hoste|You should cover your mouth when you [cough|sleep|listen].|to push air out of your throat with a loud sound
healthy|sunn, frisk|Vegetables are [healthy|ill|sore].|good for your body
muscle|muskel|You need strong [muscles|bones|teeth] in your arms to climb.|a part of the body that makes it move
skin|hud|Use sun cream to protect your [skin|heart|bones].|it covers the outside of your body
sore throat|sår hals|I can't sing today, because I have a [sore throat|sore toe|broken arm].|when it hurts to swallow
dizzy|svimmel|I turned round and round until I felt [dizzy|healthy|hungry].|feeling that everything is moving around you
sleep|søvn|Children your age need about ten hours of [sleep|exercise|medicine] every night.|what your body does at night
exercise/training|mosjon, trening|Dancing is good [exercise|medicine|sleep]. It makes your heart stronger.|when you move your body to be strong and healthy
breathe|å puste|Close your eyes and [breathe|cough|sneeze] slowly in and out.|to take air in and let it out
appointment|time (hos lege, tannlege)|I have an [appointment|exercise|ambulance] with the dentist at two o'clock.|a time you have agreed to meet a doctor or a dentist
recover/get well/get better|å bli frisk igjen|It took him two weeks to [recover|cough|breathe] after the operation.|to get well again
`, `
Inni kroppen|heart, stomach, brain, lungs
På armen eller hånda|elbow, thumb, finger, wrist
Tegn på at du er syk|fever, cough, headache, sore throat
Bra for helsa|sleep, exercise, vegetables, fresh air
`, [B.fyll(HELSE), B.velg(HELSE), B.rett(HELSE)]);

/* ---------- Spill, teknologi og musikk ---------- */
const TEKNO = bank(`
[Turn off|Shut|Close down of] the light, please.|turn||Switch off
Please [turn on|open|put up] the TV. The match starts now.|turn||switch on/put on
Can you turn the music [down|under|low]? It's too loud.|down
I spend an hour [on|by|in] my computer every day.|on
She [takes|does|makes] a lot of photos with her phone.|take
Did you [log in|log inn|login in] with the right password?|log
I'll send you a message [on|by the|at] my phone.|on||from/with
We [play|are gaming with|do] this game online with our cousins.|play
Don't [share|part|divide] your password with anyone.|share
My phone is dead. I need to [charge|load|fill] it.|charge
He [practises|trains on|exercises] the drums every day.|pract||plays
This song [was written|has written|wrote] in 1965.|pass
I [made|did|took] a mistake in the last level.|make
Save your work, or you will [lose|loose|miss] it.|lose
`, { turn: "Å skru av og på strøm er <turn off> og <turn on>. <Open> og <close> brukes om dører, bøker og apper.", down: "Å skru ned lyden er <turn down>, og opp er <turn up>.", on: "Vi er <on the computer>, <on the phone> og <on the internet>.", take: "Å ta bilder er <take photos>.", log: "Verbet er to ord: <log in>.", play: "Spill er <play a game>.", share: "Å dele noe med andre er <share>.", charge: "Å lade er <charge>. <Load> er å laste.", pract: "Å øve på et instrument er <practise the drums>.", pass: "Noe som **ble gjort**: <was written>.", make: "Å gjøre en feil er <make a mistake>.", lose: "Å miste er <lose>. <Loose> med to o-er betyr «løs»." }, "Hvilket verb hører til denne tingen?");
gloser({
  ...T6, id: "e6-spill", kap: "Ord for verden", navn: "Games, screens and sound", ikon: "🎮", om: "Spill, teknologi, film og musikk.",
  forklar: () => [
    { t: "Strøm skrus **på og av**, men dører **åpnes og lukkes**. På engelsk må du skille mellom dem.", f: spalter([["turn on / off", "bla", ["<the light>", "<the TV>", "<your phone>"]], ["open / close", "gronn", ["<the door>", "<the app>", "<your book>"]]]) },
    { t: "Noen verb hører fast til bestemte ord. Lær dem sammen.", f: tab([["Norsk", "Engelsk"], ["ta et bilde", "<take a photo>"], ["gjøre en feil", "<make a mistake>"], ["øve på piano", "<practise the piano>"], ["lade telefonen", "<charge the phone>"]]) },
    { t: "**Trygt på nett:** Et passord er som en tannbørste. Du deler det ikke med noen, og du bytter det hvis andre har fått tak i det.", f: prat("Player77: What's your password? I can give you free coins!\nNora: No way. I never share my password.") },
    { t: "**Vanlig feil:** <Lose> (miste, tape) har én o. <Loose> (løs) har to.", f: feilrett([["Don't loose the game!", "Don't lose the game!"]]) }
  ]
}, `
screen|skjerm|My eyes hurt because I looked at the [screen|speaker|keyboard] too long.|the flat part of a phone or computer that you look at|📱
keyboard|tastatur|I spilled juice on my [keyboard|screenshot|wifi], and now the letter A doesn't work.|you type on it|⌨️
headphones|hodetelefoner|Use [headphones|passwords|chargers], please. I don't want to hear your music.|you wear them on your ears to listen to music|🎧
camera|kamera|Smile at the [camera|message|level]!|you take photos with it|📷
printer|skriver|There is no paper in the [printer|mouse|speaker].|a machine that puts text and pictures on paper|🖨️
password|passord|Your [password|username|speaker] must be secret.|a secret word you use to log in|🔑
message/text|melding|Send me a [message|screen|charger] when you get home.|a short text you send to someone|💬
player|spiller|This game is for one [player|level|sound] or two.|a person who takes part in a game
level|nivå|I can't get past the last [level|player|song].|a part of a game that gets harder each time
song|sang|My favourite [song|screen|file] is three minutes long.|music with words
singer|sanger|The [singer|gamer|printer] has a beautiful voice.|a person who sings|🎤
loud|høy (lyd)|The music is too [loud|quiet|slow]. Turn it down!|with a lot of sound
charger|lader|My phone is almost dead. Where is the [charger|password|file]?|you use it to give your phone power
download|å laste ned|You can [download|print|sing] the game to your phone for free.|to move something from the internet to your phone or computer
search/look|å søke|You can [search|charge|clap] for the answer on the internet.|to look for something
upload|å laste opp|Ask your friends before you [upload|download|delete] a photo of them.|to put something from your computer on the internet
file|fil|Save the [file|singer|level] in the right folder.|a document or a picture on a computer
delete|å slette|I will [delete|save|send] the photo, because it is terrible.|to take something away so it is gone
update|oppdatering|There is a new [update|player|singer] of the app. It fixes some mistakes.|a newer version of an app or game
connection|tilkobling|I can't open the page. The internet [connection|update|keyboard] is too slow.|what links your computer to the internet
lyrics|sangtekst|I know the melody, but not the [lyrics|headphones|instruments].|the words of a song
record|å spille inn, ta opp|The band wants to [record|delete|charge] a new song next week.|to save sound or video so you can play it later
fake/false|falsk|That photo is [fake|true|loud]. Nobody can jump over a house.|not real, made to trick you
track/song|spor, låt|The last [track|charger|level] on the album is the best one.|one song or piece of music on an album
`, `
Ting på pulten|keyboard, mouse, screen, printer
Dette kan du gjøre med en fil|save, delete, upload, download, share
Musikk|singer, lyrics, concert, melody, drums
`, [B.fyll(TEKNO), B.velg(TEKNO), B.rett(TEKNO)]);

/* ---------- Ordfamilier ----------  nytt ord|norsk|utgangspunkt|setning|endelse */
const FAM = R(`
teacher|lærer|teach|Our [teacher|teach|teaching] is very kind.|er
singer|sanger|sing|She is a famous [singer|sing|singing].|er
unhappy|ulykkelig|happy|He is [unhappy|happiness|happily] because he lost his dog.|un
helpful|hjelpsom|help|Thanks! You are very [helpful|helper|helpless].|ful
careful|forsiktig|care|Be [careful|careless|care]! The plate is hot.|ful
driver|sjåfør|drive|The bus [driver|drive|driving] waited for us.|er
unkind|uvennlig|kind|Don't be [unkind|kindness|kindly] to your brother.|un
useful|nyttig|use|A knife is [useful|user|useless] when you make food.|ful
useless|ubrukelig|use|An umbrella with a big hole is [useless|useful|user].|less
winner|vinner|win|The [winner|win|winning] got a gold medal.|er
unsafe|utrygg|safe|The old bridge is [unsafe|safety|safely]. Don't walk on it!|un
careless|uforsiktig|care|He was [careless|careful|care] and dropped the eggs.|less
unusual|uvanlig|usual|Snow in June is very [unusual|usual|usually].|un
wonderful|vidunderlig|wonder|What a [wonderful|wonder|wondering] day! I will never forget it.|ful
homeless|hjemløs|home|After the fire, the family was [homeless|homely|home].|less
writer|forfatter|write|The [writer|write|writing] of this book lives in Wales.|er
runner|løper|run|The first [runner|run|running] crossed the line.|er
unlock|å låse opp|lock|I need the key to [unlock|unlocked|locker] the door.|un
painful|smertefull|pain|My broken toe is very [painful|painless|pain].|ful
endless|endeløs|end|The road seemed [endless|ending|ended]. We walked for hours.|less
unfair|urettferdig|fair|He got two cakes and I got none. That's [unfair|fairness|fairly]!|un
impossible|umulig|possible|You can't lift a house. It's [impossible|possible|unpossible].|im
inventor|oppfinner|invent|The [inventor|invent|invention] of this machine was only twelve.|er
unlucky|uheldig|lucky|We were [unlucky|luck|luckily]. The ice cream shop closed one minute ago.|un
fearless|fryktløs|fear|The [fearless|fearful|fear] climber wasn't afraid of anything.|less
colourful|fargerik|colour|The birds are red, blue and yellow. They are very [colourful|colourless|colour].|ful
`).map(([w, no, a, s, k]) => ({ w, no, a, s, k }));
const END = { er: "<-er> (noen ganger <-or>) lager en person som gjør noe: <teach – teacher>.", un: "<un-> foran betyr «ikke», akkurat som u- på norsk: <unhappy> – ulykkelig.", ful: "<-ful> betyr «full av»: <careful> er full av omtanke. Husk: bare én l til slutt!", less: "<-less> betyr «uten», som -løs på norsk: <homeless> – hjemløs.", im: "<im-> foran betyr også «ikke», og brukes foran p: <impossible, impolite>." };
const FAMV = R(`happy|un\nkind|un\nsafe|un\nfriendly|un\nable|un\ntidy|un\nhealthy|un\npossible|im\npolite|im\npatient|im`), EVNE = R(`help|helpful, helpless, helper\nuse|useful, useless, user\ncare|careful, careless, carer\nplay|player, playful, replay\nwrite|writer, rewrite, writing\nhope|hopeful, hopeless, hoping\ncolour|colourful, colourless, colouring\npain|painful, painless, painkiller\nsleep|sleepy, sleepless, sleeper\nfriend|friendly, unfriendly, friendship`).map(([a, o]) => ({ a, o: o.split(", ") }));
const FA = {
  setn: (r, n) => { const x = r.av(vindu(FAM, n)); return FY("Hvilket ord i familien passer?", x.s, [{ t: `<${x.w}> (${x.no}) kommer av <${x.a}>.` }, { t: END[x.k] }], { hint: "Trenger setningen en person, en egenskap eller det motsatte?" }); },
  setn2: (r, n) => { const l = r.trekk(vindu(FAM, n), n > 4 ? 3 : 2); return FY("Fyll ut alle hullene.", l.map(x => x.s).join("\n"), l.map(x => ({ t: `<${x.w}> (${x.no}). ${END[x.k]}` }))); },
  betyr: (r, n) => { const x = r.av(vindu(FAM, n)); return V(`Du vet kanskje hva <${x.a}> betyr. Hva betyr da <${x.w}>?`, x.no, andre(r, FAM.map(y => y.no), x.no), [{ t: `<${x.w}> = ${x.no}` }, { t: END[x.k] }], { hint: "Del ordet i biter: Hva er grunnordet, og hva er lagt til?" }); },
  lag: (r, n) => { const x = r.av(vindu(FAM, n)), sp = { er: "personen som gjør dette", un: "det motsatte (legg til noe foran)", im: "det motsatte (legg til noe foran)", ful: "ordet med <-ful> av", less: "ordet med <-less> av" }[x.k]; return TE(`Skriv ${sp}: <${x.a}>${n < 5 ? `\n(${x.no})` : ""}`, x.w, [{ t: `<${x.w}> (${x.no})` }, { t: END[x.k] }], { ...EN, hint: n < 5 ? `Se på <${x.a}>. Hva legger du til foran eller bak?` : `Det betyr «${x.no}».` }); },
  mots: (r, n) => { const l = r.trekk(FAMV, 6), a = l.filter(x => x[1] === "un"), b = l.filter(x => x[1] === "im"); if (!a.length || !b.length) return FA.mots(r, n); return SO("Hvordan lager vi det motsatte av ordene?", ["un-", "im-"], l.map(([w, k]) => [w, k === "un" ? 0 : 1]), [{ t: `<${a.map(x => "un" + x[0]).join(", ")}> og <${b.map(x => "im" + x[0]).join(", ")}>.` }, { t: "<im-> brukes foran ord som begynner på p (og m)." }], { ...EN, hint: "Si ordet med <un-> foran. Er det tungt å si foran p, er det nok <im->." }); },
  slekt: (r, n) => { const x = r.av(EVNE), y = r.trekk(EVNE.filter(z => z !== x), 2); return FV(`Hvilke ord er i familie med <${x.a}>?`, x.o, y.map(z => z.o[0]), [{ t: `Familien til <${x.a}>: <${x.o.join(", ")}>` }], { ...EN, hint: "Let etter grunnordet inni de lange ordene." }); },
  kurv: (r, n) => { const k = r.trekk(["er", "un", "ful", "less"], n > 3 ? 3 : 2), N = { er: "en person", un: "«ikke»", ful: "«full av»", less: "«uten»" }, l = k.flatMap((q, i) => r.trekk(FAM.filter(x => x.k === q), n > 3 ? 2 : 3).map(x => [x.w, i])); return SO("Hva forteller den delen som er lagt til?", k.map(q => N[q]), l, k.map(q => ({ t: END[q] })), { ...EN, hint: "Se på starten og slutten av ordet." }); },
  finn: (r, n) => { const x = r.av(vindu(FAM, n)), f = r.av(feilene(x.s)), s = medFeil(x.s, f); return TE("Ett ord har feil form. Skriv setningen riktig.", hel(x.s), [{ t: `Feilen er <${f}>. Det skal være <${x.w}> (${x.no}).` }, { t: END[x.k] }], { ...EN, start: s, hint: `Ordet er i familie med <${x.a}>.` }); }
};
ferdighet({
  ...T6, id: "e6-ordfamilier", kap: "Ord for verden", navn: "Word families", ikon: "🧩", om: "Lag nye ord med un-, -ful, -less og -er.",
  forklar: () => [
    { t: "Kan du ett ord, kan du ofte fem! Engelsk lager nye ord ved å legge til noe foran eller bak.", f: spalter([["help", "bla", ["<helper>", "<helpful>", "<helpless>", "<unhelpful>"]], ["use", "gronn", ["<user>", "<useful>", "<useless>"]]]) },
    { t: "**Bak ordet:** <-er> lager en person, <-ful> betyr «full av», og <-less> betyr «uten», som **-løs** på norsk.", f: tab([["Ord", "Betyr"], ["<teach + er>", "lærer"], ["<care + ful>", "forsiktig"], ["<home + less>", "hjemløs"]]) },
    { t: "**Foran ordet:** <un-> snur betydningen. Det gjør u- på norsk også! Foran p heter det gjerne <im->.", f: linjer([[["un", "rod", "ikke"], ["happy", "bla", "lykkelig"]], [["im", "rod", "ikke"], ["possible", "bla", "mulig"]]]) },
    { t: "**Vanlig feil:** Å skrive <-ful> med to l-er. Ordet <full> har to, men endelsen har bare én.", f: feilrett([["carefull", "careful"], ["beautifull", "beautiful"]]) }
  ],
  oppgave: grader([[FA.betyr, FA.setn, FA.kurv], [FA.betyr, FA.setn, FA.kurv, FA.slekt], [FA.setn, FA.lag, FA.slekt, FA.kurv, FA.mots], [FA.lag, FA.setn2, FA.mots, FA.finn, FA.kurv], [FA.lag, FA.finn, FA.setn2, FA.slekt, FA.lag]]),
  rask: (r, n) => { const x = r.av(vindu(FAM, n)); return { q: `<${x.w}>`, svar: x.no, feil: andre(r, FAM.map(y => y.no), x.no) }; }
});
/* ---------- Uregelrette verb i fortid ----------  grunnform|fortid|norsk|setning med ____|feil former */
const UR = R(`
go|went|gikk, dro|We ____ to the cinema last night.|goed, wented
have|had|hadde|I ____ a dog when I was little.|haved, hadded
see|saw|så|She ____ a fox in the garden this morning.|seed, sawed
eat|ate|spiste|We ____ pizza yesterday.|eated, aten
get|got|fikk|He ____ a new bike for his birthday.|getted, gotted
come|came|kom|They ____ home at ten o'clock last night.|comed, camed
make|made|lagde|Dad ____ a cake for the party.|maked, maded
take|took|tok|She ____ a photo of the bridge.|taked, tooked
say|said|sa|"I'm hungry," ____ Leo.|sayed, sayd
give|gave|ga|Grandma ____ me a book for Christmas.|gived, gaved
run|ran|løp|The dog ____ after the ball.|runned, runed
write|wrote|skrev|Mei ____ a letter to her aunt last week.|writed, wroted
drink|drank|drakk|I ____ two glasses of water after the race.|drinked, dranked
swim|swam|svømte|We ____ in the lake all day.|swimmed, swimed
sing|sang|sang|The choir ____ three songs at the concert.|singed, sanged
win|won|vant|Our team ____ the match 2–1.|winned, wonned
buy|bought|kjøpte|He ____ a new phone last week.|buyed, boughted
find|found|fant|I ____ a coin on the beach.|finded, founded
tell|told|fortalte|She ____ us a funny story.|telled, tolded
think|thought|tenkte, trodde|I ____ it was Friday, but it was Thursday.|thinked, thoughted
know|knew|visste|He ____ all the answers in the quiz.|knowed, knewed
sleep|slept|sov|The baby ____ for ten hours.|sleeped, sleept
leave|left|forlot (dro fra)|The train ____ at six o'clock sharp.|leaved, lefted
lose|lost|tapte, mistet|We ____ the match, but we had fun.|losed, losted
begin|began|begynte|It ____ to rain when we got there.|beginned, beganned
fly|flew|fløy|The bird ____ over the house.|flyed, flied
break|broke|knuste, brakk|I ____ my arm when I fell off my bike.|breaked, broked
speak|spoke|snakket|She ____ to the head teacher yesterday.|speaked, spoked
feel|felt|følte|I ____ very tired after the trip.|feeled, felted
bring|brought|tok med|Omar ____ his guitar to the party.|bringed, brang
teach|taught|lærte bort|My uncle ____ me how to swim.|teached, taughted
catch|caught|fanget|The goalkeeper ____ the ball.|catched, caughted
fall|fell|falt|He ____ off the ladder, but he was fine.|falled, felled
build|built|bygde|They ____ a tree house last summer.|builded, buildt
drive|drove|kjørte|Mum ____ us to the airport.|drived, droved
choose|chose|valgte|She ____ the blue one.|choosed, chosed
forget|forgot|glemte|I ____ my lunch at home today.|forgetted, forgat
steal|stole|stjal|Somebody ____ my bike last night.|stealed, stoled
throw|threw|kastet|He ____ the ball to me.|throwed, threwed
hide|hid|gjemte|We ____ behind the big tree.|hided, hidded
`).map(([v, p, no, s, f]) => ({ v, p, no, s, f: f.split(", ").filter(x => !/'/.test(x)) }));
const URG = R(`sing, swim, drink, begin|i blir a: <sing – sang, swim – swam>.\nbuy, bring, think, teach, catch|De slutter på <-ght>: <buy – bought, think – thought, catch – caught>.\nsleep, feel, leave|Vokalen blir kort, og det kommer en t: <sleep – slept, feel – felt, leave – left>.\nwrite, drive, speak, break, steal, choose|Fortid har o: <write – wrote, speak – spoke, break – broke>.\nknow, fly, throw|Fortid slutter på <-ew>: <know – knew, fly – flew>.`).map(([o, h]) => ({ o: o.split(", "), h }));
const huskUr = v => (URG.find(g => g.o.includes(v)) || { h: "Dette verbet følger ikke noe mønster. Lær det sammen med setningen." }).h;
const UV = {
  fyll: (r, n) => { const x = r.av(vindu(UR, n, 14)); return FY("Hva er riktig i fortid?", x.s.replace("____", `[${x.p}|${[x.v, ...x.f].slice(0, 2).join("|")}]`), [{ t: `<${x.v} – ${x.p}> (${x.no}).` }, { t: huskUr(x.v) }], { hint: `Verbet er uregelrett, så det får ikke <-ed>.`, hvis: { [x.f[0]]: `<-ed> passer bare på regelrette verb. <${stor(x.v)}> er uregelrett.` } }); },
  skriv: (r, n) => { const x = r.av(vindu(UR, n, 14)); return TE(`Skriv <${x.v}> i fortid.\n\n<${x.s}>`, x.p, [{ t: `<${x.s.replace("____", x.p)}>` }, { t: `<${x.v} – ${x.p}>. ${huskUr(x.v)}` }], { ...EN, hint: `Det begynner på **${x.p.slice(0, n < 4 ? 2 : 1)}** og har ${x.p.length} bokstaver.` }); },
  par: (r, n) => { const l = r.trekk(vindu(UR, n, 14), n < 3 ? 4 : 5); return PA("Koble verbet til fortidsformen.", l.map(x => [x.v, x.p]), l.map(x => ({ t: `<${x.v} – ${x.p}> (${x.no})` })), { ...EN, hint: "Den første bokstaven er oftest den samme. Si dem høyt." }); },
  betyr: (r, n) => { const x = r.av(vindu(UR, n, 14)); return V(`Hva betyr <${x.p}>?`, x.no, andre(r, UR.map(y => y.no), x.no), [{ t: `<${x.p}> er fortid av <${x.v}>, og betyr «${x.no}».` }], { hint: `Tenk på en setning: <${x.s.replace("____", x.p)}>` }); },
  grunn: (r, n) => { const x = r.av(vindu(UR, n, 14)); return TE(`<${x.s.replace("____", x.p)}>\n\nHva er grunnformen av <${x.p}>?`, [x.v, "to " + x.v], [{ t: `<${x.p}> er fortid av <${x.v}>.` }], { ...EN, hint: "Det er formen du finner i ordboka, og den du bruker etter <did> og <can>." }); },
  rett: (r, n) => { const x = r.av(vindu(UR, n, 14)), f = r.av([x.f[0], x.f[0], x.v]); return TE("Verbet skal stå i fortid. Skriv setningen riktig.", x.s.replace("____", x.p), [{ t: `Feilen er <${f}>. <${stor(x.v)}> heter <${x.p}> i fortid.` }, { t: huskUr(x.v) }], { ...EN, start: x.s.replace("____", f), hint: "Verbet er uregelrett." }); },
  sorter: (r, n) => { const g = r.trekk(URG, 2), N = { sing: "i blir til a", buy: "-ght", sleep: "kort e og -t", write: "o i fortid", know: "-ew" }, l = g.flatMap((q, i) => r.trekk(q.o, 3).map(w => [w, i])); return SO("Hva skjer med verbet i fortid?", g.map(q => N[q.o[0]]), l, g.map(q => ({ t: q.h })), { ...EN, hint: "Si verbet i fortid høyt." }); },
  regel: (r, n) => { const reg = [["walk", "walked"], ["play", "played"], ["clean", "cleaned"], ["ask", "asked"], ["open", "opened"], ["help", "helped"], ["wait", "waited"], ["laugh", "laughed"], ["climb", "climbed"], ["travel", "travelled"]], a = r.trekk(reg, 3), b = r.trekk(vindu(UR, n, 14), 3); return SO("Regelrett eller uregelrett?", ["får -ed", "uregelrett"], [...a.map(x => [x[0], 0]), ...b.map(x => [x.v, 1])], [{ t: `Med <-ed>: <${a.map(x => x[1]).join(", ")}>.` }, { t: `Uregelrette: ${b.map(x => `<${x.v} – ${x.p}>`).join(", ")}.` }], { ...EN, hint: "Prøv å si dem med <-ed>. Høres det riktig ut?" }); },
  tekst: (r, n) => { const l = r.trekk(vindu(UR, n, 14), 3); return FY("Fyll ut alle hullene med fortid.", l.map(x => x.s.replace("____", `[${x.p}|${x.f[0]}|${x.v}]`)).join("\n"), l.map(x => ({ t: `<${x.v} – ${x.p}>: <${x.s.replace("____", x.p)}>` }))); }
};
ferdighet({
  ...T6, id: "e6-preteritum", kap: "Verb og tid", navn: "Went, saw, bought: irregular verbs", ikon: "⏪", om: "Verb som går sine egne veier i fortid.",
  forklar: () => [
    { t: "De vanligste verbene i engelsk er **uregelrette**. De får ikke <-ed>, men bytter form.", f: tab([["Nå", "I går"], ["<go>", "<went>"], ["<see>", "<saw>"], ["<buy>", "<bought>"], ["<take>", "<took>"]]) },
    { t: "Norsk gjør det samme! Vi sier ikke «drikkte», men **drakk**. Mange av verbene er i slekt.", f: tab([["Engelsk", "Norsk"], ["<drink – drank>", "drikke – drakk"], ["<sing – sang>", "synge – sang"], ["<come – came>", "komme – kom"], ["<find – found>", "finne – fant"]]) },
    { t: "Se etter **mønstre**. Da er det færre å huske.", f: spalter([["i → a", "bla", ["<sing – sang>", "<swim – swam>"]], ["-ght", "gronn", ["<buy – bought>", "<teach – taught>"]], ["-ew", "oransje", ["<know – knew>", "<fly – flew>"]]]) },
    { t: "Formen er **lik for alle**: <I went, she went, they went>. Ingen ekstra s.", f: linjer([["I", ["went", "rod"], "home."], ["She", ["went", "rod"], "home."]]) },
    { t: "**Vanlig feil:** Å legge til <-ed> likevel.", f: feilrett([["We goed to the beach.", "We went to the beach."], ["He buyed a hat.", "He bought a hat."]]) }
  ],
  oppgave: grader([[UV.fyll, UV.par, UV.betyr, UV.fyll], [UV.fyll, UV.par, UV.betyr, UV.regel, UV.skriv], [UV.skriv, UV.fyll, UV.sorter, UV.grunn, UV.regel], [UV.skriv, UV.rett, UV.sorter, UV.grunn, UV.tekst], [UV.rett, UV.skriv, UV.tekst, UV.grunn, UV.skriv]]),
  rask: (r, n) => { const x = r.av(vindu(UR, n, 14)); return { q: `<${x.v}> i fortid`, svar: x.p, feil: x.f.slice(0, 2) }; }
});

/* ---------- Did: spørsmål og nekting i fortid ---------- */
const DID = bank(`
Did you [see|saw|seen] the film?|grunn
[Did|Do|Does] they win the match yesterday?|did
She [didn't go|didn't went|not went] to school on Friday.|grunn
I [didn't like|didn't liked|not liked] the soup.|grunn
Where [did you find|did you found|you found] my keys?|orden
[Did|Was|Were] he call you last night?|did
[Was|Did|Were] she at home yesterday?|was
We [weren't|didn't|wasn't] tired after the walk.|was
What [did|do|was] you do last weekend?|did
He [didn't have|didn't had|not had] time to eat breakfast.|grunn
When [did the film start|did the film started|started the film]?|orden
They [didn't buy|didn't bought|bought not] anything in the shop.|grunn
Why [were|did|was] you late this morning?|was
Did she [take|took|taken] the bus or the train?|grunn
How [did you get|did you got|got you] here so fast?|orden
[Were|Did|Was] there many people at the concert?|was
Who [won|did won|win] the race?|who
What [happened|did happened|happen] to your arm?|who
`, { grunn: "<Did> viser at det er fortid. Da står hovedverbet i grunnform: <Did you see …?>, <didn't go>.", did: "Spørsmål i fortid lages med <did>, samme form for alle personer.", was: "Med <was/were> trenger vi ikke <did>. Verbet bytter bare plass: <Was she …?>", orden: "Spørreord + <did> + hvem + verb i grunnform.", who: "Spør vi etter **hvem eller hva som gjorde det**, trenger vi ikke <did>: <Who won?>" }, "Hvem viser at det er fortid? Bare ett verb kan gjøre den jobben.");
const DB = byggbank(`
Did / you / sleep / well?|slept, Do|Sov du godt?
We / didn't / see / the dog.|saw, not|Vi så ikke hunden.
Where / did / you / go / yesterday?|went, goed|Hvor dro du i går?
She / didn't / eat / her dinner.|ate, not|Hun spiste ikke middagen sin.
Did / they / win / the match?|won, Do|Vant de kampen?
What / did / he / say?|said, says|Hva sa han?
I / didn't / know / the answer.|knew, don't|Jeg visste ikke svaret.
When / did / you / come / home?|came, do|Når kom du hjem?
Why / did / she / leave / the party / so early?|left, does|Hvorfor dro hun så tidlig fra festen?
How many books / did / you / read / last summer?|do, readed|Hvor mange bøker leste du i fjor sommer?
`, "<Did> tar over fortiden. Hovedverbet står i grunnform.");
const ID = {
  sporre: (r, n) => { const x = r.av(vindu(UR.filter(y => !/"|, but|__ (a dog|home)/.test(y.s) && /^(We|He|They|She|I) /.test(y.s) && y.v !== "hide"), n, 9)), sub = x.s.split(" ")[0], hale = x.s.slice(sub.length + 6).replace(/[.!]$/, ""), q = sub === "I" ? "you" : liten(sub), h = sub === "I" ? hale.replace(/\bmy\b/g, "your").replace(/\bI\b/g, "you") : hale; return TE(`Lag et ja/nei-spørsmål av setningen.\n\n<${x.s.replace("____", x.p)}>${sub === "I" ? `\nBegynn slik: <Did you …>` : ""}`, [`Did ${q} ${x.v} ${h}?`, `Did ${sub === "We" ? "you" : q} ${x.v} ${h.replace(/\b(me|us)\b/, "you")}?`], [{ t: `<Did ${q} ${x.v} ${h}?>` }, { t: `<Did> tar over fortiden, så <${x.p}> blir <${x.v}> igjen.` }], { ...EN, hint: `<Did> + hvem + grunnformen av <${x.p}>.` }); },
  nekt: (r, n) => { const x = r.av(vindu(UR.filter(y => /^(We|He|They|She|I|Dad|Mum) ____/.test(y.s) && !/, but/.test(y.s) && !["know", "sing"].includes(y.v)), n, 9)); return TE(`Gjør setningen nektende (ikke).\n\n<${x.s.replace("____", x.p)}>`, x.s.replace("____", "didn't " + x.v), [{ t: `<${x.s.replace("____", "didn't " + x.v)}>` }, { t: `<Didn't> viser fortid og «ikke» på én gang. Derfor blir <${x.p}> til <${x.v}>.` }], { ...EN, hint: "<didn't> + grunnformen av verbet." }); },
  svar: (r, n) => { const l = [["Did you like the film?", "Yes, I did.", "Yes, I liked.", "Yes, I was."], ["Did she win?", "No, she didn't.", "No, she wasn't.", "No, she doesn't."], ["Were they at home?", "Yes, they were.", "Yes, they did.", "Yes, they was."], ["Was he angry?", "No, he wasn't.", "No, he didn't.", "No, he weren't."], ["Did the bus come?", "Yes, it did.", "Yes, it came did.", "Yes, it was."], ["Did they see you?", "No, they didn't.", "No, they weren't.", "No, they don't."], ["Was the water cold?", "Yes, it was.", "Yes, it did.", "Yes, it were."], ["Did your brother help you?", "Yes, he did.", "Yes, he was.", "Yes, he does."], ["Were you late?", "No, I wasn't.", "No, I didn't.", "No, I weren't."], ["Did you and Leo take the train?", "Yes, we did.", "Yes, we were.", "Yes, you did."]], x = r.av(vindu(l, n, 6)); return V(`Velg det korte svaret som passer.\n\n<${x[0]}>`, x[1], x.slice(2), [{ t: `<${x[0]} – ${x[1]}>` }, { t: "Svaret bruker det samme hjelpeverbet som spørsmålet." }], { ...EN, hint: "Se på det første ordet i spørsmålet." }); }
};
ferdighet({
  ...T6, id: "e6-did", kap: "Verb og tid", navn: "Did you see it?", ikon: "❔", om: "Spør om det som har skjedd, og si at noe ikke skjedde.",
  forklar: () => [
    { t: "I spørsmål om fortid tar <did> over. Hovedverbet hviler i **grunnform**.", f: linjer([["You", ["saw", "rod", "fortid"], "the film."], [["Did", "rod", "fortid"], "you", ["see", "bla", "grunnform"], "the film?"]]) },
    { t: "Det samme skjer når noe **ikke** skjedde: <didn't> + grunnform.", f: linjer([["She", ["went", "rod"], "home."], ["She", ["didn't", "rod", "fortid + ikke"], ["go", "bla", "grunnform"], "home."]]) },
    { t: "Hvorfor? Fordi fortiden bare skal vises **ett** sted. <Did> har alt gjort jobben.", f: feilrett([["Did you saw him?", "Did you see him?"], ["I didn't went.", "I didn't go."]]) },
    { t: "Med <was> og <were> trenger du ikke <did>. De klarer seg selv.", f: linjer([["You", ["were", "gronn"], "late."], [["Were", "gronn"], "you late?"], ["You", ["weren't", "gronn"], "late."]]) }
  ],
  oppgave: grader([[B.fyll(DID), ID.svar, byggSetn(DB), B.velg(DID)], [B.fyll(DID), ID.svar, byggSetn(DB), B.velg(DID), B.finn(DID)], [byggSetn(DB), ID.sporre, ID.nekt, B.velg(DID), B.fylle(DID, 2)], [ID.sporre, ID.nekt, B.rett(DID), byggSetn(DB), B.flere(DID)], [ID.sporre, ID.nekt, B.rett(DID), B.flere(DID), B.fylle(DID, 3)]])
});

/* ---------- Framtid ---------- */
const FRAM = bank(`
I [am going to|going to|am go to] visit my cousin on Saturday.|gt
We [are going to|is going to|are go to] move to a new house in June.|gt
Look at those clouds! It [is going to|goes to|go to] rain.|ser||will
She [is going to|are going to|going to] play in the final tomorrow.|gt
"The phone is ringing!" – "I [will|am|was] get it!"|naa
I think people [will|are|does] live on Mars one day.|tror
Don't worry. I [will|am|do] help you.|lov
They [aren't going to|don't going to|not going to] come to the party.|gtn
[Are you going to|Do you going to|Will you going to] join the team?|gtsp||Will you
I'm sure you [will|are|have] win tomorrow!|tror
We [won't|willn't|don't will] be late. I promise!|wont
Will he [come|comes|coming] to the match tonight?|grunn
She has bought the tickets. She [is going to|will to|goes to] fly to Rome in May.|plan||will
Perhaps it [will|does|is] snow at Christmas.|tror
What [are you going to|do you going to|you are going to] do this weekend?|gtsp
"I'm cold." – "Wait, I [will|did|am] close the window."|naa
In 2100, most cars [will|are|does] probably drive themselves.|tror
Be careful! You [are going to|will to|go to] fall!|ser||will
`, { gt: "En plan: <am/is/are + going to> + verb.", ser: "Du **ser** at det er i ferd med å skje: <is going to>.", naa: "Du bestemmer deg akkurat nå: <will>.", tror: "Noe du tror eller spår: <will> (ofte etter <I think, I'm sure, perhaps, probably>).", lov: "Et løfte: <I will …>.", gtn: "Ikke en plan: <am/is/are + not going to>.", gtsp: "Spørsmål om planer: <Are you going to …?> Verbet <be> kommer først.", wont: "<will not> blir <won't>.", grunn: "Etter <will> står verbet i grunnform, uten s: <he will come>.", plan: "Hun har alt bestemt seg og kjøpt billett: en plan, altså <is going to>." }, "Er det en plan, noe du ser, noe du tror, eller noe du bestemmer akkurat nå?");
const FRB = byggbank(`
We / are going to / play / tennis / tomorrow.|will to, playing|Vi skal spille tennis i morgen.
I / will / help / you.|am, helping|Jeg skal hjelpe deg.
She / is going to / buy / a new bike.|are, buys|Hun skal kjøpe en ny sykkel.
Are / you / going to / come / with us?|Do, coming|Skal du bli med oss?
It / will / be / cold / tomorrow.|is, being|Det blir kaldt i morgen.
They / aren't / going to / sell / the house.|don't, sells|De skal ikke selge huset.
I / think / she / will / win / the race.|wins, is|Jeg tror hun vinner løpet.
What / are / you / going to / do / this summer?|do you, does|Hva skal du gjøre i sommer?
He / won't / be / at home / tonight.|don't, is|Han kommer ikke til å være hjemme i kveld.
When / will / the train / arrive?|does it, arrives|Når kommer toget fram?
`, "<going to> har alltid <am, is> eller <are> foran. <Will> er lik for alle.");
const FV6 = R(`I'm going to visit my aunt in July.|0\nLook out! The glass is going to fall!|1\nCan I choose? Then I'll take the red one.|2\nI think it will be sunny tomorrow.|3\nWe're going to paint my room this weekend.|0\nMy tooth is loose. It's going to fall out soon.|1\nThe doorbell! I'll open the door.|2\nPerhaps robots will cook our dinner one day.|3\nShe's going to study in Bergen next year. She has a flat there.|0\nThat tower of blocks is going to fall down!|1\nYou're thirsty? I'll get you some water.|2\nI'm sure you'll love the film.|3\nThey're going to build a new school here in 2030.|0\nThose dark clouds! We're going to get wet.|1\nOh, you forgot your lunch. I'll share mine with you.|2\nYou'll probably find it under the bed.|3`);
const FRN = ["en plan", "vi ser at det snart skjer", "bestemmes akkurat nå", "noe vi tror"];
const FU = {
  hva: (r, n) => { const x = r.av(vindu(FV6, n, 9)); return V(`Hva forteller setningen?\n\n<${x[0]}>`, FRN[+x[1]], FRN.filter((_, i) => i !== +x[1]), [{ t: ["En plan man har lagt på forhånd: <going to>.", "Vi ser tegn på at det skjer: <going to>.", "Man bestemmer seg der og da: <will>.", "Noe vi tror: <will>."][+x[1]] }], { hint: "Har noen planlagt det på forhånd? Kan du se det? Eller er det en tanke?" }); },
  sorter: (r, n) => { const k = r.trekk([0, 1, 2, 3], 2), l = k.flatMap((g, i) => r.trekk(FV6.filter(x => +x[1] === g), 3).map(x => [x[0], i])); return SO("Sorter setningene.", k.map(g => FRN[g]), l, k.map((g, i) => ({ t: `**${stor(FRN[g])}:** <${l.filter(x => x[1] === i).map(x => x[0]).join(" ")}>` })), { ...EN, hint: "Se etter ord som <Look out>, <I think> og tidspunkter." }); },
  be: (r, n) => { const q = r.av(R(`I|am\nYou|are\nWe|are\nThey|are\nHe|is\nShe|is\nMy friends|are\nOmar|is\nMei and Leo|are\nThe train|is`)), h = q[0] === "The train" ? "stop here" : r.av(["watch a film tonight", "bake bread tomorrow", "learn the drums", "travel to Wales in May", "clean the kitchen", "play in the match on Sunday"]); return r.sjanse(.5) ? FY("<Am>, <is> eller <are>?", `${q[0]} [${q[1]}|${["am", "is", "are"].filter(x => x !== q[1]).join("|")}] going to ${h}.`, [{ t: `<${q[0]} ${q[1]} going to ${h}.>` }], { hint: "Det samme som ellers: <I am, he is, they are>." }) : TE(`Det er en plan. Skriv de to ordene som mangler.\n\n<${q[0]} ____ to ${h}.>`, `${q[1]} going`, [{ t: `<${q[0]} ${q[1]} going to ${h}.>` }], { ...EN, hint: "<am, is> eller <are>, og så …" }); }
};
ferdighet({
  ...T6, id: "e6-framtid", kap: "Verb og tid", navn: "Going to and will", ikon: "⏩", om: "Planer, løfter og det du tror vil skje.",
  forklar: () => [
    { t: "Engelsk har to vanlige måter å snakke om framtiden på. <Going to> er for **planer**, og for det du **ser** er på vei.", f: tidslinje([[25, "now", "bla"], [85, "I'm going to play", "gronn"]], { naa: 25, lapp: "" }) },
    { t: "<Will> bruker du når du **bestemmer deg nå**, **lover** noe eller **tror** noe.", f: prat("Leo: Oh no, I forgot my lunch!\nAisha: Don't worry. I'll share mine with you.") },
    { t: "<Going to> trenger alltid <am, is> eller <are>. <Will> er likt for alle, og verbet etter står i grunnform.", f: tab([["<going to>", "<will>"], ["<I am going to win.>", "<I will win.>"], ["<She is going to win.>", "<She will win.>"], ["<They are going to win.>", "<They will win.>"]]) },
    { t: "**Vanlig feil:** <Will> og «vil» er falske venner! Har du **lyst på** noe, bruker du <want>: «Jeg vil ha en hund» er <I want a dog>.", f: feilrett([["I will have a dog! It's my biggest wish.", "I want a dog! It's my biggest wish."], ["We going to play.", "We are going to play."]]) }
  ],
  oppgave: grader([[FU.be, B.fyll(FRAM), byggSetn(FRB), FU.be], [FU.be, B.fyll(FRAM), byggSetn(FRB), FU.hva, B.velg(FRAM)], [FU.hva, B.fyll(FRAM), byggSetn(FRB), B.velg(FRAM), B.finn(FRAM)], [FU.sorter, B.rett(FRAM), byggSetn(FRB), B.flere(FRAM), FU.hva], [B.rett(FRAM), B.fylle(FRAM, 3), FU.sorter, B.flere(FRAM), B.velg(FRAM)]])
});

/* ---------- Modale hjelpeverb ---------- */
const MODAL = bank(`
I [can|cans|can to] speak three languages.|form
She [can|cans|can to] run very fast.|form
You [must|musts|must to] wear a helmet when you climb here.|form
[Can|Are|Cans] you swim?|sp
You [shouldn't|don't should|shouldn't to] eat so much sugar.|nei
[May|Am|Will to] I use your phone, please?|lov||Can/Could
When I was five, I [couldn't|can't|couldn't to] swim.|could
You [mustn't|don't must|must not to] touch the painting. It is not allowed!|mustnt||can't/shouldn't
You [don't have to|mustn't|haven't to] come, but you can if you like.|dht||don't need to/needn't
We [had to|must to|haved to] walk home, because there was no bus.|hadto
It [might|mights|might to] rain later. Take a jacket.|might
He [has to|have to|must to] get up at five every day.|hasto||must
[Could|Are|Should to] you help me with this, please?|lov||Can/Would/Will
You [should|must to|ought] see a doctor about that cough.|rad||must/ought to
[Shall|Does|Are] we go to the beach?|shall||Should/Can
She [might|musts|can to] be ill. She isn't here today.|might||must/may/could/can
Pupils [don't have to|mustn't|not have to] wear a uniform in Norway. They can choose.|dht
You [mustn't|don't have to|haven't to] open the door while the train is moving. It's dangerous!|mustnt
`, { form: "Hjelpeverb er like for alle personer: ingen <-s>, og ingen <to> etter.", sp: "I spørsmål kommer hjelpeverbet først: <Can you …?>", nei: "Nekting: <shouldn't, can't, mustn't>. Ingen <don't> foran.", lov: "Å spørre om lov eller hjelp: <Can I …?>, <May I …?>, <Could you …?>", could: "<Can> i fortid er <could>.", mustnt: "<Mustn't> betyr at det er **forbudt**.", dht: "<Don't have to> betyr at du **slipper**. Du kan, hvis du vil.", hadto: "<Must> har ingen fortid. Da bruker vi <had to>.", might: "<Might> betyr «kanskje»: Det er mulig, men ikke sikkert.", hasto: "<Has to> med <he, she, it>: «må».", rad: "Et råd: <should>.", shall: "<Shall we …?> er et forslag: «Skal vi …?»" }, "Er det noe man kan, må, bør, får lov til eller kanskje gjør?");
const MBET = R(`You must wear a helmet.|Du må ha hjelm.|Du bør kanskje ha hjelm.|Du får lov til å ha hjelm.\nYou should drink more water.|Du bør drikke mer vann.|Du må drikke mer vann nå.|Du kan drikke vann.\nYou mustn't run here.|Du har ikke lov til å løpe her.|Du trenger ikke å løpe her.|Du klarer ikke å løpe her.\nYou don't have to run.|Du trenger ikke å løpe.|Du får ikke lov til å løpe.|Du klarer ikke å løpe.\nIt might snow.|Det kan hende det snør.|Det må snø.|Det snør hver dag.\nMay I come in?|Får jeg lov til å komme inn?|Må jeg komme inn?|Kommer jeg inn?\nI couldn't sleep.|Jeg fikk ikke sove.|Jeg burde ikke sove.|Jeg får ikke lov til å sove.\nShe can't drive.|Hun kan ikke kjøre bil.|Hun må ikke kjøre bil hver dag.|Hun bør kjøre bil.\nWe had to wait.|Vi måtte vente.|Vi har ventet.|Vi ville vente.\nHe has to work on Sunday.|Han må jobbe på søndag.|Han har jobbet på søndag.|Han får jobbe på søndag.\nCould you open the window?|Kan du åpne vinduet?|Klarte du å åpne vinduet?|Må du åpne vinduet?\nShe might be at home.|Hun er kanskje hjemme.|Hun må være hjemme.|Hun var hjemme.`);
const SKILTM = R(`🚭|You mustn't smoke here.|You don't have to smoke here.|You should smoke here.|Skiltet forbyr noe: <mustn't>.\n🚷|You mustn't walk here.|You must walk here.|You might walk here.|En strek over en som går: forbudt å gå.\n🚯|You mustn't throw rubbish here.|You can throw rubbish here.|You have to throw rubbish here.|Det er forbudt å kaste søppel her.\n📵|You mustn't use your phone here.|You should use your phone here.|You may use your phone here.|Mobil er ikke lov her.\n♿|People in wheelchairs can park or sit here.|People in wheelchairs mustn't come here.|You must sit down here.|Skiltet viser hvor det er plass for folk i rullestol.\n🚳|You mustn't cycle here.|You must have a bike here.|You don't have to cycle here.|Sykling er forbudt her.\n🔞|You must be eighteen to go in.|You must be under eighteen to go in.|Eighteen people can go in.|Skiltet viser aldersgrense.\n🤫|You should be quiet here.|You must shout here.|You can't be quiet here.|Bildet ber deg være stille.\n🛗|You can take the lift here.|You mustn't take the lift here.|You had to take the lift.|Skiltet viser hvor heisen er.\n♻️|You can recycle things here.|You mustn't recycle things here.|You couldn't recycle things here.|Her kan ting gjenvinnes.`);
const MO = {
  betyr: (r, n) => { const x = r.av(vindu(MBET, n, 7)); return V(`Hva betyr setningen?\n\n<${x[0]}>`, x[1], x.slice(2), [{ t: `<${x[0]}> = ${x[1]}` }, ...(/mustn't|don't have/.test(x[0]) ? [{ t: "<Mustn't> = forbudt. <Don't have to> = du slipper." }] : [])], { hint: "Finn hjelpeverbet. Hvor sterkt er det?" }); },
  skilt: (r, n) => { const x = r.av(SKILTM); return V("Hva forteller skiltet?", x[1], [x[2], x[3]], [{ t: `<${x[1]}> ${x[4]}` }], { ...EN, fig: F.emoji(x[0], 1), hint: "Er det forbudt, lov eller et råd?" }); },
  raad: (r, n) => { const l = R(`I'm so tired.|You should go to bed early.\nMy tooth hurts.|You should see a dentist.\nI'm thirsty.|You should drink some water.\nI can't find my phone.|You should look in your bag.\nI have a test tomorrow.|You should read through your notes.\nI broke my friend's pen.|You should say sorry.\nIt's very cold outside.|You should put on a hat.\nThe music is too loud.|You should turn it down.\nI don't understand this word.|You should use a dictionary.\nMy room is a mess.|You should tidy it.`), v = r.trekk(l, n < 4 ? 3 : 4); return PA("Koble problemet til det beste rådet.", v, v.map(([a, b]) => ({ t: `<${a} – ${b}>` })), { ...EN, hint: "Hva ville hjulpet i hver situasjon?" }); },
  skala: () => RE("Sett setningene fra **svakest** til **sterkest**.", ["You can go.", "You should go.", "You must go."], [{ t: "<can> = du kan hvis du vil, <should> = du bør, <must> = du må." }], { ...EN, hint: "Hvilken gir deg flest valg?" }),
  sorter: (r, n) => { const a = r.trekk(["You mustn't swim here.", "You can't park in front of the hospital.", "You mustn't feed the birds.", "You mustn't open this door.", "You can't bring food into the library."], 3), b = r.trekk(["You don't have to pay. It's free.", "You don't have to cook. We have pizza.", "We don't have to get up early. It's Sunday.", "You don't have to answer now. Think about it.", "He doesn't have to wear a tie."], 3); return SO("Er det forbudt, eller er det bare ikke nødvendig?", ["forbudt", "ikke nødvendig"], [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], [{ t: "<Mustn't> og <can't> på et skilt betyr forbudt." }, { t: "<Don't have to> betyr at du slipper, men du får lov." }], { ...EN, hint: "Kunne du gjort det likevel hvis du ville?" }); }
};
ferdighet({
  ...T6, id: "e6-modal", kap: "Verb og tid", navn: "Can, must, should, might", ikon: "🚦", om: "Regler, råd, lov og kanskje.",
  forklar: () => [
    { t: "Hjelpeverbene forteller **hvor sterkt** noe er: Kan du, bør du eller må du?", f: bokser([["<You can go.>", "Du kan gå. Velg selv!", "gronn"], ["<You should go.>", "Du bør gå. Et godt råd.", "gul"], ["<You must go.>", "Du må gå. Ikke noe valg.", "rod"]]) },
    { t: "De er lette å bruke: Samme form for alle, ingen <-s>, og verbet etter står i grunnform **uten** <to>.", f: linjer([["She", ["can", "gronn", "ingen s"], ["swim", "bla", "ingen «to»"], "."]]) },
    { t: "**Pass på!** <Mustn't> betyr **ikke** «må ikke» i betydningen «slipper». Det betyr forbudt.", f: spalter([["mustn't", "rod", ["forbudt", "<You mustn't smoke.>"]], ["don't have to", "gronn", ["du slipper", "<You don't have to pay.>"]]]) },
    { t: "<Must> har ingen fortid. Bruk <had to>. <Can> blir <could>.", f: tab([["Nå", "I går"], ["<I must go.>", "<I had to go.>"], ["<I can swim.>", "<I could swim.>"]]) },
    { t: "**Vanlige feil:**", f: feilrett([["He cans swim.", "He can swim."], ["You must to go.", "You must go."]]) }
  ],
  oppgave: grader([[B.fyll(MODAL), MO.betyr, MO.skilt, MO.raad], [B.fyll(MODAL), MO.betyr, MO.skilt, MO.raad, B.velg(MODAL)], [B.velg(MODAL), MO.betyr, MO.sorter, B.finn(MODAL), MO.raad, MO.skala], [B.rett(MODAL), MO.sorter, B.fylle(MODAL, 2), MO.betyr, B.flere(MODAL)], [B.rett(MODAL), B.fylle(MODAL, 3), B.flere(MODAL), MO.sorter, B.velg(MODAL)]])
});
/* ---------- Gradbøying ----------  adjektiv|komparativ|superlativ|norsk|type */
const ADJ = R(`
old|older|oldest|gammel|er\ntall|taller|tallest|høy|er\ncold|colder|coldest|kald|er\nfast|faster|fastest|rask|er\nsmall|smaller|smallest|liten|er\nstrong|stronger|strongest|sterk|er\ncheap|cheaper|cheapest|billig|er
big|bigger|biggest|stor|dob\nhot|hotter|hottest|varm|dob\nthin|thinner|thinnest|tynn|dob\nnice|nicer|nicest|fin, hyggelig|e\nlarge|larger|largest|stor|e\nbrave|braver|bravest|modig|e
easy|easier|easiest|lett|y\nhappy|happier|happiest|glad|y\nfunny|funnier|funniest|morsom|y\nheavy|heavier|heaviest|tung|y\nearly|earlier|earliest|tidlig|y\nnoisy|noisier|noisiest|bråkete|y
good|better|best|god|u\nbad|worse|worst|dårlig|u\nfar|further|furthest|langt|u
expensive|more expensive|most expensive|dyr|mer\nbeautiful|more beautiful|most beautiful|vakker|mer\ndangerous|more dangerous|most dangerous|farlig|mer\nexciting|more exciting|most exciting|spennende|mer\ninteresting|more interesting|most interesting|interessant|mer\ncomfortable|more comfortable|most comfortable|behagelig|mer\ndifficult|more difficult|most difficult|vanskelig|mer\npopular|more popular|most popular|populær|mer
`).map(([a, k, s, no, t]) => ({ a, k, s, no, t }));
const ADH = { er: "Korte adjektiv får <-er> og <-est>.", dob: "Kort vokal og én konsonant: Konsonanten dobles: <big – bigger>.", e: "Slutter ordet på e, legger vi bare til <-r> og <-st>.", y: "Konsonant + y blir til i: <easy – easier – easiest>.", u: "Dette ordet er uregelrett og må læres: <good – better – best, bad – worse – worst>.", mer: "Lange adjektiv får <more> og <most> foran." };
const KOMP = bank(`
My brother is [taller|tallest|more tall] than me.|k
This is the [biggest|bigger|most big] pizza in town!|s
A lion is [stronger|strongest|strong] than a cat.|k
Today is [colder|coldest|more cold] than yesterday.|k
She is the [fastest|faster|most fast] runner in the class.|s
My bag is [heavier|heavyer|more heavy] than yours.|k
This film is [better|gooder|more good] than the last one.|u
It was the [worst|baddest|worse] day of my life.|u
This phone is [more expensive|expensiver|most expensive] than that one.|m
It's the [most exciting|excitingest|more exciting] match I have ever seen.|ms
He is older [than|then|as] his cousin.|than
I am as tall [as|than|like] my mum.|as
Mount Everest is the [highest|higher|most high] mountain in the world.|s
My sister is [funnier|funnyer|funniest] than me.|k
Maths is not as difficult [as|than|like] I thought.|as
Which is [bigger|biger|more big], an elephant or a whale?|k
Your drawing is [more beautiful|beautifuller|most beautiful] than mine.|m
This is the [easiest|easyest|easier] question in the test.|s
`, { k: "Når vi sammenligner **to**, bruker vi <-er> (og <than>).", s: "Den fremste av **alle**: <the> + <-est>.", u: "<Good – better – best> og <bad – worse – worst> er uregelrette.", m: "Lange adjektiv får <more> når vi sammenligner to.", ms: "Lange adjektiv får <the most> når det gjelder alle.", than: "«Enn» er <than>. <Then> betyr «så» eller «da».", as: "«Like … som» er <as … as>." }, "Sammenlignes det to, eller er det den fremste av alle?");
const TING6 = R(`An elephant|a dog|big;heavy;strong\nA car|a bike|fast;expensive\nA mouse|a horse|small\nGold|silver|expensive\nThe sun|the moon|big;hot\nA plane|a train|fast;expensive\nA shark|a goldfish|dangerous;big\nThe summer in Norway|the winter|hot\nA giraffe|a sheep|tall\nA motorbike|a skateboard|fast;expensive;heavy`);
const REKORD = R(`cheetah|land animal|fast|Geparden er det raskeste landdyret.\ngiraffe|animal|tall|Sjiraffen er det høyeste dyret i verden.\nblue whale|animal|big|Blåhvalen er det største dyret som finnes.\nPacific|ocean|large|Stillehavet er det største havet.\nMount Everest|mountain|high|Everest er det høyeste fjellet over havet.\nRussia|country|large|Russland er det største landet i areal.\nVatican City|country|small|Vatikanstaten er det minste landet i verden.\nostrich|bird|big|Strutsen er den største fuglen.\nJupiter|planet in our solar system|big|Jupiter er den største planeten i solsystemet.`);
const superl = a => (ADJ.find(x => x.a === a) || { s: a + "est", k: a + "er" }).s, kompA = a => (ADJ.find(x => x.a === a) || { k: a + "er" }).k;
const GB = {
  skriv: (r, n) => { const x = r.av(n < 3 ? ADJ.slice(0, 19) : ADJ), k = r.sjanse(.5); return TE(k ? `Skriv formen som passer.\n\n<${x.a}> → <${x.t === "mer" ? "… than" : "____ than"}> (sammenligner to)` : `Skriv formen som passer.\n\n<${x.a}> → <the ____> (den fremste av alle)`, k ? x.a === "far" ? ["further", "farther"] : [x.k, x.k + " than"] : x.a === "far" ? ["furthest", "farthest"] : [x.s, "the " + x.s], [{ t: `<${x.a} – ${x.k} – ${x.s}> (${x.no})` }, { t: ADH[x.t] }], { ...EN, hint: x.a.length > 6 ? "Det er et langt ord. Hva setter vi foran?" : "Se på slutten av ordet: e, y eller kort vokal?" }); },
  velg: (r, n) => { const x = r.av(vindu(ADJ, n, 14)), g = x.t === "mer" ? [x.s, x.a + "er", `more ${x.a}er`] : ["more " + x.a, x.s, x.a + (x.t === "er" ? x.a.slice(-1) : "") + "er"]; return V(`Hva er riktig når du sammenligner to?\n\n<${x.a}>`, x.k, g, [{ t: `<${x.a} – ${x.k} – ${x.s}>` }, { t: ADH[x.t] }], { ...EN, hint: "Kort ord: endelse. Langt ord: <more>. Noen få er uregelrette." }); },
  sorter: (r, n) => { const a = r.trekk(ADJ.filter(x => x.t === "mer"), 3), b = r.trekk(ADJ.filter(x => /^(er|dob|e|y)$/.test(x.t)), 3); return SO("Hva bruker vi når vi sammenligner?", ["-er", "more …"], [...b.map(x => [x.a, 0]), ...a.map(x => [x.a, 1])], [{ t: `<${b.map(x => x.k).join(", ")}>` }, { t: `<${a.map(x => x.k).join(", ")}>` }, { t: "Ord med tre stavelser eller mer får <more>." }], { ...EN, hint: "Klapp stavelsene. Hvor mange er det?" }); },
  to: (r, n) => { const [a, b, l] = r.av(TING6), x = r.av(l.split(";")), k = kompA(x); return TE(`Sammenlign! Bruk ordet <${x}>.\n\n<${a} is ____ ${b}.> (to eller flere ord)`, k + " than", [{ t: `<${a} is ${k} than ${b}.>` }, { t: "Når vi sammenligner to: <-er> eller <more>, og så <than>." }], { ...EN, hint: `Husk ordet for «enn». ${x.length > 6 ? "Langt adjektiv får <more>." : ""}` }); },
  rekord: (r, n) => { const [a, g, x, h] = r.av(REKORD), s = superl(x), navn = /^(Pacific|Russia|Vatican City|Mount Everest|Jupiter)$/.test(a) ? a === "Pacific" ? "The Pacific" : a : "The " + a; return FY("Verdensrekord! Velg riktig form.", `${navn} is the [${s}|${kompA(x)}|${x === "big" || x === "large" ? "more " + x : "most " + x}] ${g}${/planet/.test(g) ? "" : " in the world"}.`, [{ t: `<${navn} is the ${s} ${g}${/planet/.test(g) ? "" : " in the world"}.> ${h}` }], { hint: "Den fremste av alle: <the> + <-est>." }); },
  tall: (r, n) => { const nv = r.trekk(["Leo", "Mei", "Omar", "Nora", "Kofi", "Aisha", "Sam", "Priya", "Ella", "Noah"], 3), h = r.trekk([138, 142, 145, 149, 151, 154, 158, 160], 3), l = nv.map((x, i) => [x, h[i]]).sort((a, b) => a[1] - b[1]); const [u, m, o] = l, q = r.av([[`${o[0]} is the tallest.`, `${m[0]} is the tallest.`, `${m[0]} is taller than ${o[0]}.`], [`${m[0]} is taller than ${u[0]}.`, `${u[0]} is taller than ${m[0]}.`, `${m[0]} is the shortest.`], [`${u[0]} is the shortest.`, `${u[0]} is taller than ${m[0]}.`, `${o[0]} is as tall as ${m[0]}.`], [`${u[0]} is not as tall as ${m[0]}.`, `${u[0]} is as tall as ${o[0]}.`, `${u[0]} is the tallest.`]]); return V("Hvilken setning stemmer med tabellen?", q[0], q.slice(1), [{ t: `<${q[0]}>` }, { t: `Fra lavest til høyest: ${l.map(x => `${x[0]} (${x[1]} cm)`).join(", ")}.` }], { ...EN, fig: F.tabell([["Name", "Height"], ...r.bland(l).map(x => [x[0], x[1] + " cm"])], { topp: true }), hint: "Finn den høyeste og den laveste i tabellen først." }); }
};
ferdighet({
  ...T6, id: "e6-gradboy", kap: "Bygg gode setninger", navn: "Bigger, better, the best", ikon: "🏆", om: "Sammenlign ting og sett rekorder.",
  forklar: () => [
    { t: "Sammenligner du **to**, bruker du <-er> og <than>. Er noe fremst av **alle**, bruker du <the> og <-est>.", f: linjer([["Mei is", ["taller", "gronn"], ["than", "oransje", "enn"], "Leo."], ["Omar is", ["the tallest", "rod"], "in the class."]]) },
    { t: "**Lange ord** ville bli tunge med en endelse. De får <more> og <the most> foran, akkurat som «mer» og «mest».", f: tab([["Kort", "Langt"], ["<fast>", "<exciting>"], ["<faster>", "<more exciting>"], ["<the fastest>", "<the most exciting>"]]) },
    { t: "Skrivemåten følger de samme mønstrene som <-ing> og <-ed>.", f: tab([["<big>", "<bigger>", "dobbel g"], ["<nice>", "<nicer>", "e fra før"], ["<easy>", "<easier>", "y blir i"]], { topp: false }) },
    { t: "Noen få er uregelrette, på norsk også: god – bedre – best.", f: tab([["<good>", "<better>", "<the best>"], ["<bad>", "<worse>", "<the worst>"]], { topp: false }) },
    { t: "**Vanlige feil:** <Than> betyr «enn». <Then> betyr «så».", f: feilrett([["She is older then me.", "She is older than me."], ["This is more better.", "This is better."]]) }
  ],
  oppgave: grader([[GB.velg, GB.rekord, B.fyll(KOMP), GB.sorter], [GB.velg, GB.rekord, B.fyll(KOMP), GB.sorter, GB.tall, GB.skriv], [GB.skriv, GB.to, B.velg(KOMP), GB.tall, GB.sorter], [GB.skriv, GB.to, B.rett(KOMP), GB.tall, B.fylle(KOMP, 2)], [B.rett(KOMP), GB.to, B.fylle(KOMP, 3), B.flere(KOMP), GB.skriv]]),
  rask: (r, n) => { const x = r.av(ADJ), k = r.sjanse(.5); return { q: `<${x.a}, ${k ? "…" : x.k}, ${k ? x.s : "…"}>`, svar: k ? x.k : x.s, feil: (k ? ["more " + x.a, x.a + "er", x.a + "r"] : ["most " + x.a, x.a + "est", x.a + "st"]).filter(y => y !== x.k && y !== x.s).slice(0, 2) }; }
});

/* ---------- Mengde: some/any, much/many, a few/a little ---------- */
const MENGDE = bank(`
There is [some|any|many] milk in the fridge.|some||a lot of/lots of
We [don't have any|don't have some|don't have no] bread.|any||have no
Are there [any|some of|much] apples left?|anysp||many/some
Would you like [some|many|much of] tea?|tilbud||any/more/a little
How [many|much|lot] books do you have?|many
How [much|many|lot] water do you drink?|much
There are [many|much|a little] people on the bus.|many||a few/a lot of/lots of
We don't have [much|many|a few] time.|much
She has [a few|a little|much] friends in Wales.|few||many/some/few/a lot of
There is [a little|a few|many] soup left.|little||some/much/a lot of
How [much|many|few] is this T-shirt?|pris
There are too [many|much|lot of] cars in the street.|many
I drank too [much|many|few] lemonade.|much
Can I have [some|many|a few] water, please?|tilbud||a little
There [aren't any|aren't some|aren't no] tickets left.|any||are no
We need [a lot of|a lot|much of] eggs for this cake.|lot||lots of/many
Is there [anybody|somebody not|nobody not] at home?|noen
I have [nothing|anything|not nothing] in my bag. It's empty.|noen
Give me [a few|a little|much] minutes, please.|few
I [didn't say anything|didn't say nothing|said not anything].|noen||said nothing
`, { some: "<Some> i vanlige setninger: Det finnes noe.", any: "<Any> når setningen er nektende: <not … any>.", anysp: "<Any> i spørsmål: <Are there any …?>", tilbud: "<Some> når vi tilbyr noe eller ber om noe, også i spørsmål.", many: "<Many> med ting vi kan telle: <many books>.", much: "<Much> med det vi ikke kan telle: <much water, much time>.", pris: "Pris: <How much is it?> Penger teller vi som «mengde».", few: "<A few> med ting vi kan telle.", little: "<A little> med det vi ikke kan telle.", lot: "<A lot of> passer med alt, men husk <of>.", noen: "<Some-> i vanlige setninger, <any-> i spørsmål og etter <not>. <No-> er nektende alene, så aldri to nektinger." }, "Kan du telle det? Og er setningen et spørsmål, nektende eller vanlig?");
const TELL = [R(`apple|epler\nbook|bøker\nfriend|venner\ncar|biler\negg|egg\nticket|billetter\ncoin|mynter\nidea|ideer\nquestion|spørsmål\ngame|spill`).map(x => x[0] + "s"), ["water", "milk", "money", "time", "bread", "music", "snow", "homework", "sugar", "information"]];
const ME6 = {
  sorter: (r, n) => { const a = r.trekk(TELL[0], 4), b = r.trekk(TELL[1], 4), k = r.sjanse(.5); return SO(k ? "<How many> eller <how much>?" : "<A few> eller <a little>?", k ? ["How many …?", "How much …?"] : ["a few", "a little"], [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], [{ t: `Kan telles: <${a.join(", ")}>` }, { t: `Kan ikke telles: <${b.join(", ")}>` }, { t: "Penger kan telles i kroner, men selve ordet <money> har ikke flertall." }], { ...EN, hint: "Kan du si «ett, to, tre …» foran ordet?" }); },
  many: (r, n) => { const t = r.sjanse(.5), w = r.av(TELL[t ? 0 : 1]), h = t ? `How [many|much] ${w} do you have?` : `How [much|many] ${w} do you have?`; return FY("<Much> eller <many>?", h, [{ t: `<How ${t ? "many" : "much"} ${w}?> ${t ? "Vi kan telle dem." : `Vi kan ikke telle <${w}>.`}` }], { hint: "Prøv å sette et tall foran ordet." }); },
  feil: r => { const l = r.trekk([["information", "informations"], ["homework", "homeworks"], ["money", "moneys"], ["furniture", "furnitures"], ["advice", "advices"], ["news", "newses"]], 1)[0]; return V(`Dette ordet kan ikke telles på engelsk. Hvordan er det riktig å skrive <some …>?`, `some ${l[0]}`, [`some ${l[1]}`, `a ${l[0]}`], [{ t: `<${stor(l[0])}> har ikke flertall på engelsk, selv om det norske ordet kan ha det.` }], { ...EN, hint: "Ingen flertalls-s, og ikke <a> foran." }); }
};
ferdighet({
  ...T6, id: "e6-mengde", kap: "Bygg gode setninger", navn: "Some, any, much, many", ikon: "⚖️", om: "Snakk om hvor mye og hvor mange.",
  forklar: () => [
    { t: "Engelsk skiller mellom det du kan **telle**, og det du ikke kan telle. Det gjør norsk også: **mange** epler, men **mye** vann.", f: spalter([["many – mange", "bla", ["<books>", "<friends>", "<coins>"]], ["much – mye", "gronn", ["<water>", "<time>", "<money>"]]]) },
    { t: "Det samme gjelder for litt: <a few> av det du kan telle, <a little> av det du ikke kan telle. <A lot of> passer til alt!", f: tab([["Kan telles", "Kan ikke telles"], ["<a few eggs>", "<a little milk>"], ["<a lot of eggs>", "<a lot of milk>"]]) },
    { t: "<Some> i vanlige setninger. <Any> i spørsmål og med <not>.", f: linjer([["There is", ["some", "gronn"], "cake."], ["Is there", ["any", "oransje", "spørsmål"], "cake?"], ["There isn't", ["any", "rod", "ikke noe"], "cake."]]) },
    { t: "**Ett unntak:** Når du **tilbyr** eller **ber om** noe, bruker du <some> i spørsmålet også. Du håper jo på ja!", f: prat("Dad: Would you like some juice?\nElla: Yes, please. And can I have some bread, too?") },
    { t: "**Vanlig feil:** To nektinger på én gang.", f: feilrett([["I don't have no money.", "I don't have any money."], ["I have much friends.", "I have many friends."]]) }
  ],
  oppgave: grader([[ME6.many, ME6.sorter, B.fyll(MENGDE), ME6.many], [ME6.many, ME6.sorter, B.fyll(MENGDE), B.velg(MENGDE)], [B.fyll(MENGDE), ME6.sorter, B.velg(MENGDE), B.finn(MENGDE), ME6.feil], [B.rett(MENGDE), B.fylle(MENGDE, 2), B.flere(MENGDE), ME6.feil, ME6.sorter], [B.rett(MENGDE), B.fylle(MENGDE, 3), B.flere(MENGDE), B.velg(MENGDE)]]),
  rask: (r, n) => { const t = r.sjanse(.5), w = r.av(TELL[t ? 0 : 1]); return { q: `<how … ${w}>`, svar: t ? "many" : "much", feil: [t ? "much" : "many", "a lot"] }; }
});

/* ---------- Genitiv ---------- */
const GEN = bank(`
This is my [sister's|sisters|sister] bike.|en||sisters'
[Leo's|Leos|Leos'] dog is very old.|en
The [boys'|boys|boyses] changing room is on the left. Twelve boys use it.|fl
My [parents'|parents|parentses] bedroom is upstairs. Mum and Dad are asleep.|fl
The [children's|childrens|childrens'] books are over there.|ufl
Where is the [dog's|dogs|dog] bowl? It has lost it.|en
We stayed at my [grandmother's|grandmothers|grandmother] house.|en||grandmothers'
The dog is wagging [its|it's|his's] tail.|its
[It's|Its|Its'] raining again!|det
[Whose|Who's|Who is] jacket is this?|whose
[Who's|Whose|Whos] that boy over there?|whos
The [women's|womens|womans'] team won the cup.|ufl
Look at the colour [of the sky|sky's|on the sky]!|of
I can't remember the name [of the song|songs|to the song].|of
The house has lost [its|it's|its'] roof in the storm.|its
The [teachers'|teachers|teacheres] room is for all the teachers.|fl
That car is my [uncle's|uncles|uncle].|en||uncles'
`, { en: "Én eier: <-'s>: <Leo's dog>.", fl: "Flere eiere som alt slutter på s: bare apostrof: <the boys' room>.", ufl: "Flertall uten s får <-'s>: <children's, women's>.", its: "<Its> uten apostrof betyr «dens, dets, sin».", det: "<It's> med apostrof er kort for <it is>.", whose: "<Whose> betyr «hvem sin».", whos: "<Who's> er kort for <who is>.", of: "Ting eier vanligvis med <of>: <the name of the song>." }, "Hvem eier, og er det én eller flere? Er eieren en ting?");
const EIER = R(`the bike|Nora|1\nthe phone|my dad|1\nthe room|the girls|2\nthe toys|the children|3\nthe ball|the dog|1\nthe house|my grandparents|2\nthe idea|Kofi|1\nthe shoes|the women|3\nthe car|our neighbours|2\nthe drums|my cousin|1\nthe classroom|the teachers|2\nthe voice|the singer|1`);
const eie = ([t, e, k]) => `${e}${k === "2" ? "'" : "'s"} ${t.replace(/^the /, "")}`;
const GE = {
  skriv: (r, n) => { const x = r.av(vindu(EIER, n, 8)); return TE(`Skriv kortere, med apostrof.\n\n<${x[0]} that belong${/s$/.test(x[0]) ? "" : "s"} to ${x[1]}> = …`, eie(x), [{ t: `<${eie(x)}>` }, { t: x[2] === "1" ? "Én eier: <-'s>." : x[2] === "2" ? "Flere eiere som slutter på s: bare apostrof etter." : "Flertall uten s: <-'s>." }], { ...EN, noye: false, hint: "Eieren først, så apostrofen, så tingen." }); },
  velg: (r, n) => { const x = r.av(vindu(EIER, n, 8)), u = x[1].replace(/s$/, ""), t = x[0].replace(/^the /, ""), alle = [`${x[1]}'s ${t}`, `${x[1]}' ${t}`, `${x[1]} ${t}`, x[2] === "1" ? `${x[1]}s ${t}` : `${u}'s ${t}`].filter(y => y !== eie(x)); return V(`Hva er riktig?\n\n<${x[0]} that belong${/s$/.test(x[0]) ? "" : "s"} to ${x[1]}>`, eie(x), [...new Set(alle)].slice(0, 3), [{ t: `<${eie(x)}>` }, { t: x[2] === "1" ? "Én eier: <-'s>." : x[2] === "2" ? "Flere eiere som slutter på s: bare apostrof etter." : "<Children> og <women> er flertall uten s. De får <-'s>." }], { ...EN, hint: "Er det én eller flere som eier? Slutter ordet på s fra før?" }); },
  hvor: (r, n) => { const l = R(`the girl's room|én jente\nthe girls' room|flere jenter\nmy brother's friends|én bror\nmy brothers' friends|flere brødre\nthe dog's food|én hund\nthe dogs' food|flere hunder\nthe teacher's books|én lærer\nthe teachers' books|flere lærere\nmy cousin's house|ett søskenbarn\nmy cousins' house|flere søskenbarn`), x = r.av(l), i = l.indexOf(x), y = l[i % 2 ? i - 1 : i + 1]; return V(`Hvor mange eiere er det?\n\n<${x[0]}>`, x[1], [y[1], "det kan vi ikke vite"], [{ t: i % 2 ? "Apostrofen står **etter** s-en: Det er flere eiere." : "Apostrofen står **før** s-en: Det er én eier." }], { hint: "Se nøye på om apostrofen står før eller etter s-en." }); },
  its: (r, n) => { const l = bank(`[It's|Its] a beautiful day.|a\nThe cat is washing [its|it's] face.|b\nI think [it's|its] too late.|a\nThe tree has lost [its|it's] leaves.|b\n[It's|Its] been a long day.|c\nThe team played [its|it's] best match ever.|b\nThe book is old. [Its|It's] pages are yellow.|b\nListen! [It's|Its] our song!|a\nThe robot can clean [its|it's] own wheels.|b\n[It's|Its] got four legs and a tail.|c`, { a: "<It's> = <it is>. Prøv å bytte: Passer <it is>, skal det være apostrof.", b: "Noe som tilhører den eller det: <its> uten apostrof.", c: "<It's> kan også være <it has>: <it's been, it's got>." }, "Prøv å si <it is> eller <it has> i stedet."); return r.sjanse(n < 4 ? .6 : .2) ? B.fyll(l, "<Its> eller <it's>?")(r, n) : B.velg(l)(r, n); }
};
ferdighet({
  ...T6, id: "e6-genitiv", kap: "Bygg gode setninger", navn: "Whose is it? 's and s'", ikon: "🔑", om: "Vis hvem som eier noe, og skill its fra it's.",
  forklar: () => [
    { t: "På norsk skriver vi **Leos hund** uten apostrof. På engelsk må apostrofen være med: <Leo's dog>.", f: linjer([["Leo", ["'s", "rod", "Leo eier"], "dog"], ["my sister", ["'s", "rod"], "bike"]]) },
    { t: "Er det **flere** eiere, og ordet alt slutter på s? Da kommer bare apostrofen, bak s-en.", f: spalter([["én gutt", "bla", ["<the boy's room>"]], ["flere gutter", "gronn", ["<the boys' room>"]], ["uten s fra før", "oransje", ["<the children's room>"]]]) },
    { t: "Er eieren en **ting**, bruker vi oftest <of>: <the name of the song>, <the end of the road>.", f: linjer([["the end", ["of", "gronn"], "the film"], ["the colour", ["of", "gronn"], "the sky"]]) },
    { t: "**Den store fella:** <It's> er kort for <it is>. <Its> betyr «sin» eller «dens». Prøv å si <it is>. Passer det, skal apostrofen med.", f: feilrett([["The dog ate it's food.", "The dog ate its food."], ["Its cold today.", "It's cold today."]]) }
  ],
  oppgave: grader([[GE.velg, B.fyll(GEN), GE.its, GE.velg], [GE.velg, B.fyll(GEN), GE.its, GE.hvor], [GE.skriv, GE.hvor, B.velg(GEN), GE.its, B.finn(GEN)], [GE.skriv, B.rett(GEN), GE.its, B.flere(GEN), GE.hvor], [B.rett(GEN), GE.skriv, B.fylle(GEN, 3), B.flere(GEN), GE.its]])
});

/* ---------- Setningsledd: subjekt, verbal og objekt ----------  biter med S V O A (andre opplysninger) */
const LED6 = R(`
The cat:S / caught:V / a mouse:O.
My brother:S / plays:V / the drums:O.
We:S / ate:V / pizza:O / yesterday:A.
Omar and Mei:S / built:V / a snowman:O.
The dog:S / followed:V / us:O / home:A.
The old man:S / is reading:V / a newspaper:O.
Every morning:A / she:S / feeds:V / the birds:O.
Our teacher:S / told:V / a funny story:O.
In the summer:A / my cousins:S / visit:V / us:O.
The girl in the red coat:S / has lost:V / her keys:O.
Yesterday:A / I:S / bought:V / a new book:O.
My aunt and uncle:S / sell:V / vegetables:O / at the market:A.
Somebody:S / has eaten:V / my sandwich:O!
The storm:S / destroyed:V / three houses:O / last night:A.
After school:A / Kofi:S / will help:V / his grandmother:O.
Those two boys:S / are painting:V / the fence:O.
`.replace(/\n/g, "\n")).map(([s]) => { const t = /[.!]$/.exec(s)[0]; return { b: s.replace(/[.!]$/, "").split(" / ").map(x => { const i = x.lastIndexOf(":"); return [x.slice(0, i), x.slice(i + 1)]; }), t }; });
const LN = { S: ["subjektet", "Hvem eller hva gjør det?"], V: ["verbalet", "Hva gjør subjektet? Alle verbene som hører sammen."], O: ["objektet", "Hvem eller hva går det ut over?"], A: ["tid eller sted", "Når, hvor eller hvordan?"] };
const setnL = x => x.b.map(y => y[0]).join(" ") + x.t, losL = x => [{ t: `<${setnL(x)}>` }, ...["S", "V", "O"].map(k => ({ t: `**${stor(LN[k][0])}:** <${x.b.find(y => y[1] === k)[0]}>. ${LN[k][1]}` }))];
const ORDST = bank(`
I like [football very much|very much football].|ord||=I very much like football.
She [always eats|eats always] breakfast.|ofte
We went [home yesterday|yesterday home].|stedtid
Yesterday [we went|went we] to the beach.|v2||=We went to the beach yesterday.
In the summer [I play|play I] outside every day.|v2||=I play outside every day in the summer.
He [never forgets|forgets never] my birthday.|ofte
She speaks [English well|well English].|ord
Now [I understand|understand I]!|v2||=I understand now!
They play [tennis in the park|in the park tennis].|ord
Last week [my dad bought|bought my dad] a boat.|v2||=My dad bought a boat last week.
I [have never seen|have seen never] a whale.|ofte
We were [in London in May|in May in London].|stedtid
After dinner [we washed|washed we] the dishes.|v2||=We washed the dishes after dinner.
Sometimes [she sings|sings she] in the shower.|v2||=She sometimes sings in the shower.
I [can also play|can play also] the flute.|ofte
`, { ord: "Verb og objekt holder sammen på engelsk. Ikke sett noe mellom dem.", ofte: "<Always, never, often, also> står foran hovedverbet, men etter det første hjelpeverbet: <I have never seen>.", stedtid: "Sted kommer før tid: <in London in May>.", v2: "På norsk bytter verb og subjekt plass: «I går **dro vi**». På engelsk står subjektet alltid først: <Yesterday we went>." }, "Finn subjektet og verbet. I vanlige setninger kommer subjektet før verbet på engelsk.");
const LBY = byggbank(`
Yesterday / I / saw / a big ship.|see|I går så jeg et stort skip.
My sister / often / plays / chess.|play|Søsteren min spiller ofte sjakk.
We / have never / been / to Ireland.|never have|Vi har aldri vært i Irland.
Last night / the dog / ate / my shoes.|eat|I går kveld spiste hunden skoene mine.
After school / we / always / buy / an apple.|buys|Etter skolen kjøper vi alltid et eple.
They / sold / their car / last week.|sell|De solgte bilen sin forrige uke.
In the winter / my grandparents / live / in Spain.|lives|Om vinteren bor besteforeldrene mine i Spania.
Tomorrow / she / will / show / us / the town.|shows|I morgen skal hun vise oss byen.
Next year / my family / is going to / visit / New Zealand.|are go to|Neste år skal familien min besøke New Zealand.
`, "Subjektet står foran verbet på engelsk, også når setningen begynner med tid eller sted.");
const LX = {
  finn: (r, n) => { const x = r.av(vindu(LED6, n)), k = r.av(n < 3 ? ["S", "V"] : ["S", "V", "O"]), i = x.b.findIndex(y => y[1] === k); return { type: "merk", sp: `Trykk på **${LN[k][0]}**.`, biter: x.b.map((y, j) => y[0] + (j === x.b.length - 1 ? x.t : "")), svar: [i], ...EN, losning: losL(x), hint: LN[k][1] }; },
  hva: (r, n) => { const x = r.av(vindu(LED6, n)), y = r.av(x.b); return V(`<${setnL(x)}>\n\nHva slags ledd er <${y[0]}>?`, LN[y[1]][0], Object.keys(LN).filter(k => k !== y[1]).map(k => LN[k][0]), losL(x), { hint: "Finn verbet først. Spør så: Hvem gjør det? Og hva går det ut over?" }); },
  par: (r, n) => { const x = r.av(vindu(LED6, n).filter(z => new Set(z.b.map(y => y[1])).size === z.b.length)); return PA("Koble delen av setningen til navnet på leddet.", x.b.map(y => [`<${y[0]}>`, LN[y[1]][0]]), losL(x), { hint: "Begynn med verbalet. Det er ordet eller ordene som sier hva som skjer." }); },
  sorter: (r, n) => { const l = r.trekk(vindu(LED6, n), 2), t = l.flatMap(x => x.b.filter(y => y[1] !== "A").map(y => [y[0], "SVO".indexOf(y[1])])); if (new Set(t.map(y => y[0])).size < t.length) return LX.par(r, n); return SO(`Sorter delene av disse setningene.\n\n<${setnL(l[0])}>\n<${setnL(l[1])}>`, ["subjekt", "verbal", "objekt"], t, l.flatMap(losL), { ...EN, hint: "Ta én setning om gangen." }); }
};
ferdighet({
  ...T6, id: "e6-ledd", kap: "Bygg gode setninger", navn: "Subject, verb, object", ikon: "🧱", om: "Finn delene i setningen, og sett dem i riktig rekkefølge.",
  forklar: () => [
    { t: "Nesten alle engelske setninger er bygget slik: **Subjekt** (hvem gjør det), **verbal** (hva skjer) og **objekt** (hvem eller hva går det ut over).", f: setn([["The cat", "bla", "subjekt"], ["caught", "rod", "verbal"], ["a mouse", "gronn", "objekt"], "."]) },
    { t: "Rekkefølgen er viktigere på engelsk enn på norsk. Bytter du plass, bytter du mening!", f: linjer([[["The dog", "bla"], ["chased", "rod"], ["the boy", "gronn"], "."], [["The boy", "bla"], ["chased", "rod"], ["the dog", "gronn"], "."]]) },
    { t: "**Den vanligste norske feilen:** Når vi begynner med tid eller sted, bytter norsk om på verb og subjekt. Det gjør **ikke** engelsk.", f: feilrett([["Yesterday went we to the beach.", "Yesterday we went to the beach."], ["Now understand I!", "Now I understand!"]]) },
    { t: "Ord som <always, often> og <never> står foran hovedverbet.", f: linjer([["She", ["always", "oransje", "alltid"], ["eats", "rod", "spiser"], "breakfast."]]) }
  ],
  oppgave: grader([[LX.finn, B.velg(ORDST), byggSetn(LBY), LX.finn], [LX.finn, LX.hva, B.velg(ORDST), byggSetn(LBY)], [LX.finn, LX.hva, LX.par, B.velg(ORDST), byggSetn(LBY)], [LX.par, LX.sorter, B.rett(ORDST), byggSetn(LBY), LX.finn], [LX.sorter, B.rett(ORDST), B.flere(ORDST), LX.hva, byggSetn(LBY)]])
});

/* ---------- Ord som likner ---------- */
const LIK = bank(`
[They're|Their|There] playing football outside.|theyre
[Their|There|They're] house is yellow.|their
[There|Their|They're] is a spider in my bed!|there
I want to go, [too|to|two].|too
I have [two|to|too] brothers.|two
We are going [to|too|two] the park.|to
[You're|Your] my best friend.|youre
Is this [your|you're] pencil?|your
The soup is [too|to|two] hot to eat.|too
[Where|Were|We're] is my hat?|where
[Were|Where|We're] you at home yesterday?|were
[We're|Were|Where] ready to go!|were2
I can [hear|here] the birds.|hear
Come over [here|hear], please!|here
I [know|no] the answer.|know
[Which|Witch] colour do you like best?|which
The [weather|whether] is lovely today.|weather
She [threw|through] the ball to me.|threw
We walked [through|threw] the forest.|through
Can I have a [piece|peace] of cake?|piece
I like the [quiet|quite] room at the library.|quiet
He [won|one] the race.|won
My foot is stuck in a [hole|whole].|hole
I can't [wear|where] this shirt. It's too small.|wear
Do you want to [write|right] a letter?|write
[There|Their|They're] are three cats on [the roof|the roofs'].|there
`.split("\n").filter(x => !/the roofs/.test(x)).join("\n"), { theyre: "<They're> = <they are> («de er»).", their: "<Their> betyr «deres». Se etter ordet <heir> (arving) inni!", there: "<There> betyr «der» eller «det (er)». Inni står <here>.", too: "<Too> betyr «også» eller «for» (for mye). Den har én o **for mye**!", two: "<Two> er tallet 2.", to: "<To> betyr «til» eller «å».", youre: "<You're> = <you are>.", your: "<Your> betyr «din, ditt, dine».", where: "<Where> betyr «hvor». <Here> ligger inni.", were: "<Were> er fortid av <are>.", were2: "<We're> = <we are>.", hear: "<Hear> betyr «høre». Du hører med <ear> (øret)!", here: "<Here> betyr «her».", know: "<Know> betyr «vite».", which: "<Which> betyr «hvilken». <Witch> er en heks.", weather: "<Weather> er vær. <Whether> betyr «om».", threw: "<Threw> er fortid av <throw> (kaste).", through: "<Through> betyr «gjennom».", piece: "<Piece> er et stykke: <a PIEce of PIE>. <Peace> er fred.", quiet: "<Quiet> er stille. <Quite> betyr «ganske».", won: "<Won> er fortid av <win>.", hole: "<Hole> er et hull. <Whole> betyr «hel».", wear: "<Wear> er å ha på seg.", write: "<Write> er å skrive. <Right> er riktig eller høyre." }, "Ordene høres like ut. Tenk på hva ordet skal bety her.");
const HOM = R(`sea|see|havet|se\nsun|son|sola|sønn\nmeat|meet|kjøtt|møte\nhour|our|time|vår\nblue|blew|blå|blåste\nflower|flour|blomst|mel\nbear|bare|bjørn|bar (naken)\nate|eight|spiste|åtte\nnight|knight|natt|ridder\nwait|weight|vente|vekt\nbuy|by|kjøpe|ved\nsail|sale|seile|salg\ntail|tale|hale|fortelling\nroad|rode|vei|red, syklet\nweek|weak|uke|svak\nbreak|brake|brekke|bremse\nplane|plain|fly|vanlig, enkel\nstairs|stares|trapp|stirrer`);
const LI = {
  par: (r, n) => { const l = r.trekk(vindu(HOM, n), 2); return PA("Ordene høres like ut to og to, men betyr noe ulikt. Koble dem til betydningen.", l.flatMap(x => [[`<${x[0]}>`, x[2]], [`<${x[1]}>`, x[3]]]), l.map(x => ({ t: `<${x[0]}> = ${x[2]}, <${x[1]}> = ${x[3]}` })), { hint: "Begynn med de to du er sikrest på." }); },
  velg: (r, n) => { const x = r.av(vindu(HOM, n)), s = r.sjanse(.5) ? 0 : 1; return V(`Hvilket ord betyr «${x[2 + s]}»?`, x[s], [x[1 - s], ...andre(r, HOM.flatMap(y => [y[0], y[1]]), [x[0], x[1]], 1)], [{ t: `<${x[s]}> = ${x[2 + s]}. <${x[1 - s]}> høres likt ut, men betyr «${x[3 - s]}».` }], { ...EN, ...hor(x[s], `Skrivemåten avgjør her, for ordene høres like ut.`), hint: "Du kan ikke høre forskjell. Se på bokstavene." }); },
  skriv: (r, n) => { const x = r.av(vindu(HOM, n)), s = r.sjanse(.5) ? 0 : 1; return TE(`Skriv ordet som høres ut som <${x[s]}>, men betyr «${x[3 - s]}».`, x[1 - s], [{ t: `<${x[s]}> (${x[2 + s]}) og <${x[1 - s]}> (${x[3 - s]}) høres like ut.` }], { ...EN, ...hor(x[s], "Si ordet inni deg, og tenk på en annen måte å skrive lyden på."), hint: `Det begynner på **${x[1 - s][0]}** og har ${x[1 - s].length} bokstaver.` }); }
};
ferdighet({
  ...T6, id: "e6-lignende", kap: "Bygg gode setninger", navn: "There, their, they're", ikon: "👯", om: "Ord som høres like ut, men skrives ulikt.",
  forklar: () => [
    { t: "Noen ord **høres** helt like ut, men betyr forskjellige ting. Da er det skrivemåten som forteller hva du mener.", f: bokser([["there", "der, det (<there is a cat>)", "bla"], ["their", "deres (<their cat>)", "gronn"], ["they're", "de er (<they are happy>)", "oransje"]]) },
    { t: "Finn små ord inni ordene. Da husker du dem lettere.", f: tab([["Ord", "Huskeregel"], ["<hear>", "<ear> er øret"], ["<there>", "<here> ligger inni"], ["<piece>", "<a piece of pie>"], ["<too>", "én o **for mye**"]]) },
    { t: "Er det apostrof, kan du bytte: <you're> = <you are>. Passer ikke <you are>, skal det være <your>.", f: feilrett([["Is this you're bike?", "Is this your bike?"], ["Your late!", "You're late!"]]) },
    { t: "Folk som har engelsk som morsmål, gjør også disse feilene! De hører jo ikke forskjell. Derfor er dette noe du kan bli bedre på enn dem." }
  ],
  oppgave: grader([[B.fyll(LIK), LI.par, LI.velg, B.fyll(LIK)], [B.fyll(LIK), LI.par, LI.velg, B.velg(LIK)], [B.fyll(LIK), B.finn(LIK), LI.velg, LI.skriv, LI.par], [B.rett(LIK), LI.skriv, B.fylle(LIK, 3), B.flere(LIK), LI.par], [B.rett(LIK), LI.skriv, B.fylle(LIK, 4), B.flere(LIK), B.finn(LIK)]]),
  rask: (r, n) => { const x = r.av(vindu(HOM, n)), s = r.sjanse(.5) ? 0 : 1; return { q: x[2 + s], svar: x[s], feil: [x[1 - s], r.av(HOM.filter(y => y !== x))[s]] }; }
});
/* ---------- Samtaler ute i verden ---------- */
const SAM6 = samtaler(`
@ Du er på kafé i Edinburgh og vil bestille.
Waiter: Hi there! What can I get you?
You: …
= I'd like a hot chocolate, please. | I want hot chocolate now. | Give me the hot chocolate. || <I'd like …, please> er den vanlige høflige måten å bestille på.
@ Du finner en genser du liker, men den er for liten.
You: …
Shop assistant: Of course. I'll go and check.
= Excuse me, do you have this in a bigger size? | This jumper is bad. Get another. | Why is it so small? || <Do you have this in …?> brukes når du vil ha en annen størrelse eller farge.
@ Du har spist på restaurant og vil betale.
You: …
Waiter: Certainly. Would you like to pay by card?
= Could we have the bill, please? | I'm done with paying, thanks. | Excuse me, how expensive are you? || Regningen heter <the bill>. På amerikansk heter den <the check>.
@ En turist spør deg om veien i Bergen.
Tourist: Excuse me, how do I get to the harbour?
You: …
= Go straight ahead, and then take the second street on the left. | It is somewhere down there, by the sea. | The harbour has many boats and a fish market. || Gi korte steg: <go straight ahead>, <take the second street on the left>.
@ Du vil at faren til vennen din skal kjøre litt roligere.
You: …
Mr Khan: Oh, sorry! Of course.
= Excuse me, would you mind driving a little more slowly? | Why are you such a bad driver, Mr Khan? | Slow down, man! Are you crazy? || <Would you mind …-ing?> er en ekstra høflig måte å be om noe på.
@ Suppa di er helt kald.
Waiter: Is everything all right?
You: …
= I'm sorry, but my soup is a bit cold. Could you heat it up, please? | This soup is disgusting! Who made it? | Everything is all right, but the soup is a disaster. || Du kan klage og være hyggelig samtidig. <A bit> gjør kritikken mildere.
@ Du ringer og vil snakke med Priya.
Man: Hello?
You: …
= Hello, this is Noah. Could I speak to Priya, please? | Who are you? Where is Priya? | Hello, I am speaking Priya, please. || I telefonen sier vi <This is Noah>, ikke <I am Noah>.
@ Billettøren finner ikke bestillingen din.
Conductor: I'm sorry, I can't find your name on the list.
You: …
= That's strange. Could you check again, please? It's Lie, L-I-E. | You need new glasses. Look at the list again! | My name is not a list. My name is Lie. || Hold deg rolig, og gi mer informasjon. Å stave navnet er ofte lurt.
@ Noen sitter på plassen du har billett til.
You: …
Woman: Oh, I'm so sorry! You're right.
= Excuse me, I think this is my seat. | That's MY seat. Up! | Are you sitting well? || <I think …> gjør beskjeden mildere, selv om du er sikker.
@ Vertsmoren byr deg på mer mat, men du er mett.
Mrs Evans: Would you like some more pie?
You: …
= No, thank you. It was delicious, but I'm full. | No. Take it away. I can't look at it. | No, I'm not liking pie so much. || Si takk, si noe hyggelig og forklar kort.
@ Du skal hilse på rektoren på en skole i Irland.
Head teacher: Good morning. Welcome to our school.
You: …
= Good morning. Thank you for having us. | Hiya! What's up? How are things? | Morning. Nice hair. I like it. || Til voksne du ikke kjenner, bruker du en mer formell tone.
@ Du vil prøve en jakke i butikken.
You: …
Shop assistant: Sure! The changing rooms are over there.
= Can I try this on, please? | Can I test this jacket? | Can I taste this jacket? || Å prøve klær er <try on>. Å smake er <taste>.
@ Du forstår ikke prisen selgeren sier.
Seller: That'll be fourteen ninety-nine.
You: …
= Sorry, was that fourteen or forty? | What? Can't you speak clearly? | Do you have a number? || Spør om akkurat det du er usikker på. <Fourteen> og <forty> er lette å blande.
@ Vennen din sier noe du er uenig i.
Omar: This is the most boring film ever made.
You: …
= Really? I actually liked it. What didn't you like about it? | No, you are boring. Why do you watch films? | I don't care. Can we talk about me now? || Si din egen mening, og vis at du vil høre den andres.
@ Du må avbryte to voksne som snakker sammen.
You: …
Teacher: Yes, what is it?
= I'm sorry to interrupt, but the fire alarm is flashing. | Stop talking! I have something to say. | Hello, hello! Listen to me now! || <I'm sorry to interrupt> betyr «unnskyld at jeg avbryter».
@ Det er lang kø, og en eldre dame står bak deg.
You: …
Old lady: How kind of you! Thank you, dear.
= Would you like to go first? | Why are you so slow? | Can you stop standing so close? || <Would you like to …?> er et høflig tilbud.
@ Du kjøper togbillett til York og tilbake.
Clerk: Single or return?
You: …
= Return, please. I'm coming back on Sunday. | Single, please. I'm coming back on Sunday. | One train, please. I'm going to York. || <Single> er én vei, og <return> er tur-retur.
@ Selgeren spør om du trenger hjelp, men du vil bare se.
Shop assistant: Can I help you with anything?
You: …
= No, thanks. I'm just looking. | No, I can walk by myself. | I look good, thank you. || <I'm just looking> er det folk sier når de bare titter.
@ Du skal takke for gaven fra tanten i Canada.
Aunt Kate: Did you get my present?
You: …
= Yes, I did! Thank you so much. The scarf is lovely and warm. | Yes. It was in a box. | Yes, but I wanted money or a new phone. || Si takk, og fortell hva du liker ved gaven.
@ Du skal si nei til å dele nummeret ditt med noen du ikke kjenner.
Stranger online: Hey, what's your phone number?
You: …
= Sorry, I don't share that with people I don't know. | It's 555 1234. What's yours? | Why not? I'll send it to you now! || Du kan være høflig og bestemt på en gang. Du skylder ingen en forklaring.
`);
const REK6 = samtaler2(`
@ På kafeen.
Waiter: Hello! Are you ready to order?
Ella: Yes, please. I'd like a cheese sandwich.
Waiter: Anything to drink?
Ella: Just some water, thanks.
Waiter: That's five pounds fifty, please.
Ella: Here you are.
@ I klesbutikken.
Shop assistant: Can I help you?
Kofi: Yes, I'm looking for a pair of gloves.
Shop assistant: What size do you need?
Kofi: Medium, I think. Can I try these on?
Shop assistant: Of course. How do they fit?
Kofi: They're perfect. I'll take them.
@ På gata.
Tourist: Excuse me, how do I get to the castle?
Mei: Go straight ahead until you see a bank.
Tourist: OK, and then?
Mei: Then turn right. The castle is at the top of the hill.
Tourist: Great, thanks for your help!
@ På togstasjonen.
Leo: Hello. A ticket to Brighton, please.
Clerk: Single or return?
Leo: Return, please. When is the next train?
Clerk: In ten minutes, from platform two.
Leo: Oh, I'd better run. Thank you!
@ På telefonen til tannlegen.
Receptionist: Good morning, Green Street Dentist. How can I help you?
Dad: Hello, I'd like to make an appointment for my son.
Receptionist: Certainly. Is Thursday at three all right?
Dad: Thursday is difficult. Do you have anything on Friday?
Receptionist: Yes, Friday at half past nine.
Dad: That's perfect. Thank you very much.
@ På hotellet.
Receptionist: Good evening. Do you have a booking?
Mum: Yes, two rooms for three nights. The name is Berg.
Receptionist: Ah, here you are. Could I see your passports, please?
Mum: Of course. What time is breakfast?
Receptionist: From seven to ten. Enjoy your stay!
@ To venner skal velge film.
Zoe: What shall we watch tonight?
Sam: How about the one with the talking parrot?
Zoe: I've already seen it. Is there anything else?
Sam: There's a new one about two girls who sail around the world.
Zoe: Oh, that sounds good. Let's watch that!
@ En klage.
Aisha: Excuse me, I bought these headphones yesterday, but they don't work.
Shop assistant: Oh, I'm sorry to hear that. Do you have the receipt?
Aisha: Yes, here it is.
Shop assistant: Thank you. Would you like a new pair, or your money back?
Aisha: A new pair, please.
`);
const TONE = R(`Give me a glass of water.|Could I have a glass of water, please?|Can I water a glass?|I water, please.\nWhat?|Sorry, could you repeat that, please?|Repeat you, please?|Say what, please?\nOpen the window.|Could you open the window, please?|Can the window open me, please?|You open the window, right?\nI want to pay.|Could I have the bill, please?|Money now, please?|Am I paid, please?\nMove your bag.|Would you mind moving your bag?|Would your bag mind you?|Do you have a bag to move, or what?\nWhere's the toilet?|Excuse me, could you tell me where the toilet is?|Excuse me, are you the toilet?|You must tell me the toilet, please.\nI don't want any more.|No, thank you. I've had enough.|No more, stop it, please.|Enough is enough, thank you.\nYou're wrong.|I'm not sure that's right.|I'm right, please.|Sorry, but you know nothing.\nBe quiet!|Could you please be a little quieter?|Could you please shut it?|You are loud, thank you.\nWait!|Could you wait a moment, please?|Can you wait me, please?|I wait you, please.\nTell me the time.|Could you tell me what time it is, please?|Do you have a clock, or what?|Time me, please.\nHelp me with this.|Would you be able to help me with this?|You will help, please and thanks.|Are you help, please?`);
const HB = byggbank(`
Could / I / have / the bill, / please?|must, paying|Kan jeg få regningen?
I'd / like / a cup of tea, / please.|want, will|Jeg vil gjerne ha en kopp te.
Excuse me, / where / is / the nearest bus stop?|sorry for, are|Unnskyld, hvor er nærmeste busstopp?
Can / I / try / these shoes / on, / please?|taste, in|Kan jeg prøve disse skoene?
Would / you / mind / closing / the door?|close, to|Har du noe imot å lukke døra?
Could / you / tell / me / where / the library / is?|are, says|Kan du si meg hvor biblioteket er?
Take / the second street / on / the left.|in, take you|Ta den andre gata til venstre.
Do / you / have / this / in a bigger size?|are, big|Har du denne i en større størrelse?
How much / are / these gloves?|is, many|Hvor mye koster disse hanskene?
I'm afraid / I / can't / come / tomorrow.|don't can, comes|Jeg kan dessverre ikke komme i morgen.
`, "Høflige setninger begynner ofte med <Could I …?>, <Could you …?>, <I'd like …> eller <Would you mind …?>");
const HOL = R(`I'd like|Jeg vil gjerne ha\nCould I have|Kan jeg få\nExcuse me|Unnskyld (når du vil ha oppmerksomhet)\nI'm afraid|Dessverre\nWould you mind|Har du noe imot å\nNo worries|Ikke noe problem\nHow about|Hva med\nThe bill|Regningen\nChange|Vekslepenger\nThe receipt|Kvitteringen\nStraight ahead|Rett fram\nOn the corner|På hjørnet`);
const HOS6 = R(`I'd ____ a hot chocolate, please.|like/love|Du bestiller på kafé.\nCan I try these shoes ____, please?|on|Du vil prøve sko i butikken.\nCould I have the ____, please?|bill/check/cheque|Du vil betale på restaurant.\n____ me, is this seat free?|Excuse/Pardon|Du snakker til en fremmed på toget.\nA return ____ to York, please.|ticket|Du skal reise til York og tilbake.\nHow much ____ these gloves?|are|Du spør om prisen.\nNo, thanks. I'm just ____.|looking/browsing|Du vil bare se deg om i butikken.\nGo straight ____ and then turn left.|ahead/on/forward|Du forklarer veien.\nDo you have this in a bigger ____?|size|Genseren er for liten.\nHello, ____ is Noah. Could I speak to Priya, please?|this/it|Du ringer til noen.\nWould you ____ closing the window?|mind|Du ber om noe på en ekstra høflig måte.\nI'm ____ I can't come tomorrow.|afraid/sorry|Du må si nei til noe.\nCould you tell me where the toilet ____?|is|Du spør om veien til toalettet.\nI'm sorry to ____ you, but the alarm is flashing.|interrupt/disturb/bother/trouble|Du må avbryte noen.\nThank you for ____ us.|having/hosting/welcoming/inviting/helping|Du takker for at dere fikk komme på besøk.`);
const hofSkriv = (r, n) => { const [s, v, h] = r.av(vindu(HOS6, n)); const l = v.split("/"); return TE(`${h} Skriv ordet som mangler.\n\n<${s}>`, l, [{ t: `<${s.replace("____", l[0])}>${l.length > 1 ? ` Du kan også bruke <${l.slice(1).join(", ")}>.` : ""}` }], { ...EN, hint: `Det kan begynne på **${l[0][0]}** og ha ${l[0].length} bokstaver.` }); };
const omForm = (r, n) => { const x = r.av(vindu(TONE, n)); return V(`Gjør det høfligere! Hva kan du si i stedet?\n\n<${x[0]}>`, x[1], x.slice(2), [{ t: `<${x[1]}>` }, { t: "Spørsmål med <could> eller <would> høres mildere ut enn en ordre." }], { ...EN, hint: "Den må både være høflig og riktig engelsk." }); };
ferdighet({
  ...T6, id: "e6-hoflig", kap: "Snakke og lytte", navn: "Out and about: polite English", ikon: "🛎️", om: "Bestill, handle, spør om veien og klag høflig.",
  forklar: () => [
    { t: "På norsk kan «Jeg vil ha en kakao» være helt greit. På engelsk høres <I want> brått ut. Bruk <I'd like …, please>.", f: prat("Waiter: What can I get you?\nLeo: I'd like a hot chocolate, please.") },
    { t: "Jo mer du ber om, jo mildere spør du. Det er som en trapp.", f: bokser([["<Can you …?>", "vanlig, til venner og familie", "bla"], ["<Could you …, please?>", "høflig, til alle", "gronn"], ["<Would you mind …-ing?>", "ekstra høflig, når det er litt å be om", "oransje"]]) },
    { t: "Når du er misfornøyd, hjelper små ord: <I'm sorry, but …>, <a bit>, <I think …>. Da får du som regel hjelp raskere.", f: prat("Nora: I'm sorry, but my soup is a bit cold.\nWaiter: Oh! I'll get you a new one.") },
    { t: "**Vanlig feil:** Å oversette «Unnskyld» likt hver gang. <Excuse me> er **før** du forstyrrer, og <I'm sorry> er **etter** at noe gikk galt.", f: spalter([["Excuse me", "bla", ["<… is this seat free?>"]], ["I'm sorry", "rod", ["<… I'm late.>"]]]) }
  ],
  oppgave: grader([[replikk(SAM6), (r, n) => { const l = r.trekk(HOL, 4); return PA("Koble uttrykket til betydningen.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `<${x[0]}>: ${x[1]}` })), { hint: "Tenk på hvor du har hørt uttrykket: i butikken, på gata eller på kafé?" }); }, samtaleRekke(REK6), replikk(SAM6)], [replikk(SAM6), omForm, samtaleRekke(REK6), byggSetn(HB)], [replikk(SAM6), omForm, samtaleRekke(REK6), byggSetn(HB)], [hofSkriv, omForm, samtaleRekke(REK6), byggSetn(HB), replikk(SAM6)], [hofSkriv, omForm, byggSetn(HB), samtaleRekke(REK6), hofSkriv, replikk(SAM6)]])
});

/* ---------- Lytte ---------- */
const lytte = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), i = l.findIndex(x => /^[?NFMRTOS] /.test(x)); return { om: l[0].slice(1).trim(), tekst: l.slice(1, i).join(" "), q: l.slice(i).map(lesSp) }; });
const lytteoppg = l => (r, n) => { const x = r.av(vindu(l, n)), q = r.av(x.q); return { ...q, sp: `🎧 ${x.om}\n\n${q.sp}`, ...hor(x.tekst), hint: "Hør en gang til, og lytt bare etter det spørsmålet handler om.", losning: [{ t: `Dette ble sagt: <${x.tekst}>` }, ...(q.losning ? [{ t: q.losning }] : [])] }; };
const diktat = l => (r, n) => { const s = r.av(vindu(l, n, 12)); return TE("Lytt, og skriv setningen du hører.", s, [{ t: `<${s}>` }], { ...EN, ...hor(s, `Kan du ikke høre? Bygg setningen av disse ordene: <${r.bland(s.replace(/[.,!?]/g, "").split(" ")).join(" / ")}>`), hint: `Den har ${tallord(s.split(" ").length)} ord. Hør den så mange ganger du vil.` }); };
const LYTT6 = lytte(`
@ På flyet
Good afternoon, ladies and gentlemen. We will be landing in Dublin in about twenty minutes. The weather is cloudy, and the temperature is twelve degrees.
? Where is the plane going? | to Dublin | to London | to Berlin || <We will be landing in Dublin>
? When will the plane land? | in about twenty minutes | in twelve minutes | in an hour || <in about twenty minutes>
? What is the weather like? | cloudy | sunny | rainy || <The weather is cloudy>
@ En oppskrift
First, wash the potatoes and cut them into small pieces. Then boil them for fifteen minutes. Finally, add butter and a little salt, and mash them with a fork.
? What are they making? | mashed potatoes | potato soup | chips || Potetene kokes og moses med smør og salt: <mash them>.
? How long must the potatoes boil? | fifteen minutes | fifty minutes | five minutes || <boil them for fifteen minutes>
? What do you do last? | mash the potatoes | boil the potatoes | wash the potatoes || <Finally … mash them with a fork>
@ Telefonsvareren til tannlegen
You have reached Green Street Dentist. We are open from nine to four, Monday to Friday. If you have very bad toothache, please call our emergency number.
? When is the dentist closed? | on Saturdays | on Mondays | on Fridays || De har åpent mandag til fredag. Da er det stengt på lørdag.
? When does it open? | at nine | at four | at ten || <open from nine to four>
? What should you do if your tooth hurts very badly? | call another number | wait until Monday | send an email || <please call our emergency number>
@ Trenerens plan
Listen, team. In the first half we play it safe. Pass the ball, and don't shoot until you are close. In the second half, when they are tired, we attack from the left.
? What is the plan for the first half? | to play it safe | to attack all the time | to shoot from far away || <In the first half we play it safe.>
? Why will they attack in the second half? | The other team will be tired. | Their own team will be tired. | There is more light then. || <when they are tired, we attack>
? Which side will they attack from? | the left | the right | both sides || <we attack from the left>
@ En guide i dyreparken
These are our red pandas. They sleep for most of the day, so you are lucky to see them awake. Please don't knock on the glass, because loud sounds make them afraid.
? Why are the visitors lucky? | The pandas are awake. | They can feed the pandas. | The zoo is free today. || <you are lucky to see them awake>
? What must the visitors not do? | knock on the glass | take photos | speak || <Please don't knock on the glass>
? What do red pandas do most of the day? | sleep | eat | climb || <They sleep for most of the day>
@ Nyheter på radio
Two boys from Wales found an old gold coin on the beach yesterday. A museum says that it is more than a thousand years old. The boys will get a reward, but they don't know how much yet.
? What did the boys find? | a gold coin | a gold ring | an old boat || <found an old gold coin>
? How old is it? | more than a thousand years | about a hundred years | nobody knows || <more than a thousand years old>
? What don't the boys know? | how much money they will get | where they found it | how old it is || <they don't know how much yet>
@ En stemme fra høyttaleren i butikken
Attention, please. A small boy in a yellow raincoat is waiting for his mother at the information desk. He says his name is Tim, and he would like some ice cream.
? Why is there a message? | A boy can't find his mother. | The shop is closing. | Someone has lost a raincoat. || Gutten venter på moren sin ved informasjonen.
? What is the boy wearing? | a yellow raincoat | a yellow hat | a blue jacket || <in a yellow raincoat>
? Where should his mother go? | to the information desk | to the ice cream shop | to the car park || <waiting … at the information desk>
@ Kofi lager en plan
We could go to the cinema, but it's quite expensive. The pool is cheaper, but it closes at four. I think we should go skating. It's free, and I've got an extra pair of skates.
? What does Kofi want to do? | go skating | go to the cinema | go to the pool || <I think we should go skating.>
? What is the problem with the pool? | It closes early. | It's too expensive. | It's too cold. || <it closes at four>
? Why is skating a good idea? | It costs nothing. | The ice is warm. | He has won a ticket. || <It's free>
@ Et værvarsel for fjellet
Tomorrow will start with sunshine and light winds. But from two o'clock, strong winds and heavy snow will come in from the west. If you are planning a trip, go early and be back before lunch.
? When is the best time to go on a trip? | in the morning | after two o'clock | in the evening || Været er fint om morgenen og blir dårlig fra klokka to.
? What will come from the west? | snow and strong winds | sunshine | rain || <strong winds and heavy snow will come in from the west>
? When will the weather change? | at two o'clock | at noon | at ten o'clock || <from two o'clock>
@ Aisha forteller om jobben til moren
My mum drives an ambulance. Sometimes she works all night and comes home when I'm eating breakfast. I miss her in the evenings, but I'm proud of her, too. She has helped hundreds of people.
? What does Aisha's mum do? | She drives an ambulance. | She is a doctor. | She makes breakfast. || <My mum drives an ambulance.>
? How does Aisha feel about it? | proud, but she also misses her | angry and sad | she doesn't care || <I miss her in the evenings, but I'm proud of her, too.>
? When does her mum sometimes come home? | in the morning | at midnight | in the afternoon || <comes home when I'm eating breakfast>
@ Et intervju med en spillutvikler
People think I play games all day. In fact, I spend most of my time looking for mistakes. If a player walks through a wall, somebody like me has to find out why. It's like being a detective.
? What does she do most of the day? | looks for mistakes | plays games | builds walls || <I spend most of my time looking for mistakes.>
? What does she compare her job to? | being a detective | being a player | being a builder || <It's like being a detective.>
? What is wrong if a player walks through a wall? | There is a mistake in the game. | The player is very good. | The wall is too thin. || Da er det en feil noen må finne.
@ Beskjed om en endring
The school concert was going to be on Wednesday, but the singer has lost her voice. The new date is Tuesday next week. Your tickets are still good, so please don't throw them away.
? Why has the date changed? | The singer can't sing now. | The hall is too small. | Nobody bought tickets. || <the singer has lost her voice>
? When is the concert now? | on Tuesday next week | on Wednesday | on Tuesday this week || <The new date is Tuesday next week.>
? What should people do with their tickets? | keep them | throw them away | sell them || <please don't throw them away>
@ En vandretur
We thought the walk would take two hours. After three hours we were still walking, and nobody wanted to say that we were lost. Then my little brother said, "Haven't we passed that red stone twice already?" He was right. We had walked in a circle.
? What had happened? | They had walked in a circle. | They had found a shortcut. | They had lost their food. || <We had walked in a circle.>
? Who noticed the problem? | the little brother | the father | a stranger || <my little brother said>
? What helped him understand it? | a red stone | a map | the sun || <Haven't we passed that red stone twice already?>
@ To meninger om lekser
Some pupils say that homework helps them remember what they learned. Others say that they are too tired after school. Our school will try something new: no homework on Mondays and Fridays. After Christmas, we will ask you what you think.
? What will the school try? | no homework on two days a week | no homework at all | more homework on Mondays || <no homework on Mondays and Fridays>
? What will happen after Christmas? | The school will ask the pupils. | The homework will stop. | There will be a test. || <After Christmas, we will ask you what you think.>
? Why do some pupils like homework? | It helps them remember. | It is easy. | They get money for it. || <homework helps them remember what they learned>
`);
const DIK6 = L(`
I would like a cup of tea.
We went home early.
She bought two tickets.
How much is this jacket?
It is going to rain today.
They didn't see the bus.
My brother is taller than me.
We must leave before six o'clock.
The weather was much better yesterday.
Have you got any brothers or sisters?
He couldn't find his passport.
There were too many people on the beach.
Whose shoes are these?
I think she will win the race.
You should drink more water.
The children's room is upstairs.
Where did you buy that hat?
Their dog is bigger than yours.
We don't have to get up early tomorrow.
Turn left at the traffic lights.
The train was late because of the snow.
I have never been to Scotland.
She told us a very funny story.
Would you like to come with us?
`);
const HV6 = R(`She was thirteen.|She was thirty.|She has thirteen.\nWe'll see them.|We see them.|We saw them.\nHe can drive.|He can't drive.|He can dive.\nI want to live here.|I want to leave here.|I went to live here.\nThey bought a boat.|They brought a boat.|They built a boat.\nShe's my best friend.|She was my best friend.|He's my best friend.\nHow old is he?|How cold is he?|Who told him?\nIt's a bit wet.|It's a big vet.|It's a bit red.\nThat's a nice price.|That's a nice prize.|That's an ice price.\nThere's a fly in my soup.|There's a fly in my soap.|There's a flea in my soup.\nI'd like some more.|I like it more.|I'd like some milk.\nYou should have asked.|You shouldn't have asked.|You should have passed.\nThe ship is very old.|The sheep is very old.|The ship is very cold.\nHe walked for an hour.|He works for an hour.|He walked for four hours.\nWho's that girl?|Whose is that girl's?|Where's that girl?`);
const hvilken = l => (r, n) => { const x = r.av(vindu(l, n)); return V("Lytt. Hvilken setning hører du?", x[0], x.slice(1), [{ t: `Du hørte: <${x[0]}>` }], { ...EN, ...hor(x[0]), hint: "Setningene er nesten like. Se hva som skiller dem, og hør etter akkurat det." }); };
ferdighet({
  ...T6, id: "e6-lytt", kap: "Snakke og lytte", navn: "Listen for details", ikon: "🎧", om: "Hør beskjeder, oppskrifter og nyheter, og finn det viktige.",
  forklar: () => [
    { t: "Før du lytter: Hva slags tekst er det? En værmelding, en oppskrift og en telefonbeskjed er bygget ulikt. Da vet du hva som kommer.", f: tab([["Tekst", "Lytt etter"], ["værmelding", "<when, where>"], ["oppskrift", "<first, then, finally>"], ["togmelding", "tid og plattform"]]) },
    { t: "Ord som <but> og <so> er signaler. Etter <but> kommer ofte det viktigste.", f: linjer([["The pool is cheaper,", ["but", "rod", "nå!"], "it closes at four."], ["It's free,", ["so", "gronn", "derfor"], "let's go skating."]]) },
    { t: "I vanlig tale smelter ordene sammen. <Want to> kan høres ut som «wanna», og <I would> blir <I'd>.", f: tab([["Skrevet", "Høres ut som"], ["<What do you …>", "«Wotdju …»"], ["<going to>", "«gonna»"], ["<I would like>", "«I'd like»"]]) },
    { t: "**Vanlig feil:** Å velge et svar fordi du hørte ordet. Kanskje ble det nevnt, men som noe de **ikke** skulle gjøre. Hør hele setningen." }
  ],
  oppgave: grader([[lytteoppg(LYTT6), lytteoppg(LYTT6), hvilken(HV6)], [lytteoppg(LYTT6), lytteoppg(LYTT6), hvilken(HV6), diktat(DIK6)], [lytteoppg(LYTT6), lytteoppg(LYTT6), hvilken(HV6), diktat(DIK6)], [lytteoppg(LYTT6), lytteoppg(LYTT6), diktat(DIK6)], [lytteoppg(LYTT6), lytteoppg(LYTT6), diktat(DIK6), hvilken(HV6)]])
});

/* ---------- Trykk, uttale og tungekrøll ---------- */
// ord|stavelser delt med -|hvilken stavelse har trykk|norsk
const TRYKK = R(`banana|ba-na-na|2|banan\ntomato|to-ma-to|2|tomat\nhotel|ho-tel|2|hotell\ncomputer|com-pu-ter|2|datamaskin\nchocolate|choc-o-late|1|sjokolade\nelephant|el-e-phant|1|elefant\nguitar|gui-tar|2|gitar\nfamily|fam-i-ly|1|familie\nmusic|mu-sic|1|musikk\npolice|po-lice|2|politi\nvegetable|vege-ta-ble|1|grønnsak\nmuseum|mu-se-um|2|museum\ntelephone|tel-e-phone|1|telefon\nphotographer|pho-tog-ra-pher|2|fotograf\nJapan|Ja-pan|2|Japan\nuniform|u-ni-form|1|uniform\nadventure|ad-ven-ture|2|eventyr\nbeautiful|beau-ti-ful|1|vakker\ndifferent|dif-fer-ent|1|forskjellig\nimportant|im-por-tant|2|viktig\nyesterday|yes-ter-day|1|i går\ntomorrow|to-mor-row|2|i morgen\nengineer|en-gi-neer|3|ingeniør\nafternoon|af-ter-noon|3|ettermiddag\nunderstand|un-der-stand|3|forstå\ninformation|in-for-ma-tion|3|informasjon\neducation|ed-u-ca-tion|3|utdanning`).map(([w, d, t, no]) => ({ w, d: d.split("-"), t: +t, no }));
const vtr = (x, i) => x.d.map((s, j) => j === i ? s.toUpperCase() : s).join("-");
const LYDS = R(`oo|book, look, good, foot, cook|food, moon, school, boots, spoon|kort lyd som i <book>|lang lyd som i <food>\nea|bread, head, breakfast, weather, heavy|eat, read, clean, teacher, speak|<e> som i <bread>|lang <i> som i <eat>\now|cow, now, brown, town, flower|snow, know, yellow, window, slow|som i <now>|som i <snow>\nch|chair, lunch, church, much, chips|school, stomach, chemist, Christmas, echo|som i <chair>|k-lyd som i <school>\nth|this, that, mother, they, weather|think, three, bath, mouth, thank|med stemme, som i <this>|uten stemme, som i <think>\nc|cat, cold, clean, crisps, cup|city, cinema, pencil, ice, dance|k-lyd|s-lyd (foran e, i, y)\ng|go, girl, game, good, glass|giraffe, gym, orange, page, giant|hard g som i <go>|som j i <jump>`).map(([navn, a, b, na, nb]) => ({ navn, a: a.split(", "), b: b.split(", "), na, nb }));
const TUNGE = L(`
She sells sea shells on the sea shore.
Red lorry, yellow lorry, red lorry, yellow lorry.
Three free throws, three free throws.
Six thick thistle sticks.
Which witch wished which wicked wish?
Fred fed Ted bread, and Ted fed Fred bread.
Four fine fresh fish for you.
Thirty thirsty thieves thought about water.
A proper copper coffee pot.
I scream, you scream, we all scream for ice cream.
`);
const UT = {
  trykk: (r, n) => { const x = r.av(vindu(TRYKK, n, 12)); return V(`Lytt til <${x.w}> (${x.no}). Hvor ligger trykket?`, vtr(x, x.t - 1), x.d.map((_, i) => i).filter(i => i !== x.t - 1).map(i => vtr(x, i)), [{ t: `Trykket ligger på **${tallord(x.t) === "én" || x.t === 1 ? "første" : x.t === 2 ? "andre" : "tredje"}** stavelse: <${vtr(x, x.t - 1)}>.` }], { ...EN, ...hor(x.w, `Trykket er på den stavelsen vi sier tydeligst og lengst. På norsk: ${x.no}.`), hint: "Si ordet høyt og klapp. Hvor klapper du hardest?" }); },
  sorterT: (r, n) => { const k = n < 4 ? [1, 2] : [1, 2, 3], l = k.flatMap((g, i) => r.trekk(TRYKK.filter(x => x.t === g), n < 4 ? 3 : 2).map(x => [x.w, i])); return SO("Si ordene høyt. Hvilken stavelse har trykket?", k.map(g => `${g}. stavelse`), l, l.map(([w]) => TRYKK.find(x => x.w === w)).map(x => ({ t: `<${vtr(x, x.t - 1)}>` })), { ...EN, hint: "Prøv å legge trykket på hver stavelse. Bare én av dem høres riktig ut." }); },
  sorterL: (r, n) => { const x = r.av(vindu(LYDS, n, 4)), a = r.trekk(x.a, 3), b = r.trekk(x.b, 3); return SO(`Bokstavene **${x.navn}** kan uttales på to måter. Si ordene, og sorter dem.`, [e(x.na), e(x.nb)], [...a.map(w => [w, 0]), ...b.map(w => [w, 1])], [{ t: `${stor(x.na)}: <${a.join(", ")}>` }, { t: `${stor(x.nb)}: <${b.join(", ")}>` }], { ...EN, hint: "Si alle ordene høyt etter hverandre, og hør etter to grupper." }); },
  annen: (r, n) => { const x = r.av(vindu(LYDS, n, 4)), s = r.sjanse(.5), a = r.trekk(s ? x.a : x.b, 3), b = r.av(s ? x.b : x.a); return V(`Tre av ordene har samme lyd for **${x.navn}**. Hvilket er annerledes?`, b, a, [{ t: `<${a.join(", ")}> – ${s ? x.na : x.nb}. <${b}> – ${s ? x.nb : x.na}.` }], { ...EN, hint: "Si ordene høyt, ett om gangen." }); },
  tunge: (r, n) => { const s = r.av(vindu(TUNGE, n, 7)), w = s.replace(/[.,?!]/g, "").split(" ").filter((x, i, a) => a.indexOf(x) === i && x.length > 3), u = r.av(w), i = s.search(new RegExp("\\b" + u + "\\b")), g = [...new Set(TUNGE.join(" ").replace(/[.,?!]/g, "").split(" "))].filter(x => x.length > 3 && !s.includes(x)); return FY("Tungekrøll! Hør, og velg ordet som mangler. Prøv så å si den tre ganger.", s.slice(0, i) + `[${u}|${r.trekk(g, 2).join("|")}]` + s.slice(i + u.length), [{ t: `<${s}>` }, { t: "Begynn sakte. Øk farten når tunga har lært bevegelsene." }], { ...hor(s, "Se på lydene i de andre ordene. Mange begynner likt, eller rimer."), hint: "Hvilken lyd går igjen?" }); },
  brikker: (r, n) => { const x = r.av(vindu(TRYKK, n, 12)); if (new Set(x.d).size < x.d.length) return UT.trykk(r, n); return { type: "bygg", sp: `Bygg ordet for «${x.no}» av stavelsene.`, svar: x.d, ekstra: r.trekk(andre(r, TRYKK.flatMap(y => y.d), x.d, 6), 2), ...EN, ...hor(x.w, `På norsk: ${x.no}`), skille: "", hint: "Si ordet sakte, og del det opp.", losning: [{ t: `<${x.w}>. Trykket er slik: <${vtr(x, x.t - 1)}>.` }] }; }
};
ferdighet({
  ...T6, id: "e6-uttale", kap: "Snakke og lytte", navn: "Say it right: stress and sounds", ikon: "👄", om: "Trykk, lyder som skifter, og tungekrøll.",
  forklar: () => [
    { t: "I alle lange ord er det **én** stavelse som får trykket. Den sies tydeligere og lengre enn de andre.", f: tab([["Engelsk", "Norsk"], ["<ba-NA-na>", "ba-NAN"], ["<MU-sic>", "mu-SIKK"], ["<TEL-e-phone>", "te-le-FON"]]) },
    { t: "På norsk ligger trykket i lånord ofte på slutten: mu-SIKK. Engelsk flytter det gjerne **framover**: <MU-sic>. Derfor kan et kjent ord høres fremmed ut.", f: linjer([[["MU", "rod", "trykk"], ["sic", "graa"]], [["to", "graa"], ["MA", "rod", "trykk"], ["to", "graa"]]]) },
    { t: "Samme bokstaver kan ha flere lyder. <Read> kan til og med uttales på to måter: som <reed> i nåtid og som <red> i fortid!", f: spalter([["ea som i eat", "bla", ["<clean>", "<teacher>"]], ["ea som i bread", "oransje", ["<head>", "<weather>"]]]) },
    { t: "**Slik øver du:** Hør, herm og ta opp deg selv. Tungekrøller er styrketrening for munnen. Alle snubler, og det er helt greit!", f: arket("<Red lorry, yellow lorry, red lorry, yellow lorry.>", { farge: "oransje" }) }
  ],
  oppgave: grader([[UT.trykk, UT.tunge, UT.brikker], [UT.trykk, UT.tunge, UT.sorterL, UT.brikker], [UT.trykk, UT.sorterT, UT.sorterL, UT.annen, UT.tunge], [UT.sorterT, UT.annen, UT.sorterL, UT.trykk, UT.tunge], [UT.sorterT, UT.annen, UT.sorterL, UT.trykk]])
});
/* ---------- Fortellinger ---------- */
lesing({
  ...T6, id: "e6-fortelling", kap: "Lese og skrive", navn: "Stories: read between the lines", ikon: "📖", om: "Fortellinger der ikke alt blir sagt rett ut.",
  forklar: () => [
    { t: "Gode forfattere forteller ikke alt. De **viser** det, og lar deg finne ut resten.", f: linjer([["He was nervous."], [["His hands were shaking.", "gronn", "viser det samme, men sterkere"]]]) },
    { t: "Slik leser du mellom linjene: Ta det som **står**, legg til det du **vet**, og tenk deg til svaret.", f: bokser([["Teksten", "<She put two plates on the table, looked at them, and took one away.>", "bla"], ["Det du vet", "Man dekker til så mange som skal spise.", "gul"], ["Du skjønner", "Noen som pleide å spise der, er borte.", "gronn"]]) },
    { t: "Hold styr på hvem som er hvem: <he, she, they> peker tilbake på noen. Spør deg selv: Hvem er det?", f: linjer([[["Mei", "bla"], "gave", ["Leo", "oransje"], "the key."], [["She", "bla", "= Mei"], "smiled at", ["him", "oransje", "= Leo"], "."]]) },
    { t: "**Vanlig feil:** Å svare på det første du kjenner igjen. Les setningen før og etter også." }
  ]
}, tekster(`
# The last ticket
There was only one ticket left for the concert. Omar had saved his money for two months. So had the girl next to him in the queue.

"You were here first," said Omar.

"No, we came at the same time," said the girl.

They looked at the ticket. They looked at each other. Then the woman in the ticket office leaned forward. "The band needs somebody to help carry the drums tonight," she said quietly. "It isn't paid. But you can stand right next to the stage."

Omar smiled at the girl. "You take the ticket," he said. "I'm good at carrying things."
? How many tickets were left? | one | two | none || <There was only one ticket left>
? Who had saved money for the concert? | both Omar and the girl | only Omar | only the girl || <So had the girl next to him> betyr at hun også hadde spart.
? What did the woman in the ticket office offer? | a way to hear the concert without a ticket | a free ticket | money for carrying drums || Den som hjelper til, kan stå ved scenen. Jobben er ikke betalt.
? How did Omar see the concert? | from next to the stage | from a seat | on TV || Han bar trommene og fikk stå rett ved scenen.
O queue | kø | klokke | kjøkken || Folk som venter på billetter, står i kø.
? What kind of person is Omar? | kind | greedy | shy || Han lar jenta få billetten.
# Grandpa's garden
Every spring, Ella and Grandpa planted sunflowers. This year, Grandpa's back hurt too much. He sat on a chair by the window and looked out at the empty garden.

"It's all right," he said. "We can plant them next year."

On Saturday, Grandpa heard voices outside. Ella was there with her whole class. Some of them had never held a spade before. One boy planted three seeds upside down.

"Can a seed be upside down?" laughed Grandpa. He opened the window and started to shout: "Not so deep! More water over there!" He shouted all afternoon. When it got dark, he was so tired that he fell asleep in the chair, with a big smile on his face.
? Why didn't Grandpa plant the sunflowers this year? | He had problems with his back. | He didn't like flowers. | It was still winter. || <Grandpa's back hurt too much>
? Who came to the garden on Saturday? | Ella and her class | Ella and her parents | the neighbours || <Ella was there with her whole class.>
? Did the pupils know a lot about gardening? | No, some of them had never tried it before. | Yes, they were experts. | The text doesn't say. || <Some of them had never held a spade before.>
? Why did Grandpa shout from the window? | He wanted to help. | He was angry. | He was afraid. || Han ga råd: <Not so deep! More water over there!> Han var glad.
O spade | spade | frø | hagestol || <Spade> er nesten likt på norsk. Den graver du med.
M Trykk på setningen som viser at Grandpa var lei seg i starten. | He sat on a chair by the window and looked out at the empty garden. / Some of them had never held a spade before. / He shouted all afternoon. | 0 || Han sitter stille og ser på den tomme hagen. Da skjønner vi hvordan han har det.
# The new girl
On her first day, nobody asked Zoe anything. They looked at her wheelchair and then quickly looked away. At lunch she sat alone.

In PE, the teacher put a basketball hoop on the wall. "Who wants to go first?" he asked. Nobody moved.

Zoe rolled to the middle of the floor. She threw the ball. It went straight in. She threw it again, from further away. In. The third time, she closed her eyes.

"How did you do that?" asked a boy called Sam.

"I play for my county," said Zoe. "Do you want me to show you?"

The next day, she did not sit alone. In fact, it was hard to find a free place at her table.
? Why did the others look away on the first day? | They didn't know what to say. | They were angry with her. | They were watching a match. || De stirret og ble flaue. Det står ikke rett ut, men måten de ser bort på, viser det.
? What was Zoe good at? | basketball | swimming | singing || Hun traff kurven flere ganger, og hun spiller for fylket sitt.
? What does "I play for my county" tell us? | She is a very good player. | She has never played before. | She is a teacher. || Bare de beste får spille for fylket eller området sitt.
? What had changed the next day? | Many people wanted to sit with her. | She had moved to another school. | Nobody came to lunch. || <it was hard to find a free place at her table>
O hoop | kurv(ring) | hopp | hette || Ballen skal gjennom <a hoop> i basketball.
S Zoe scored three times. | The text doesn't say || Hun traff to ganger. Den tredje gangen lukket hun øynene, men det står ikke om ballen gikk inn.
# The message in the snow
The three friends had been in the cabin for two days. The snow was up to the windows, and the phone had no signal. There was enough food, but Leo's little sister had a fever, and the medicine was in the car, far down the road.

"If only someone could see us," said Mei. She looked out at the big white field behind the cabin. Then she put on her boots.

"What are you doing?" asked Leo.

"Writing a letter," said Mei.

They walked for two hours, back and forth, back and forth. When they were finished, their legs were shaking. The next morning they heard a sound from the sky. The pilot had read all four letters.
? What was the problem? | A child was ill, and the medicine was far away. | They had no food. | The cabin was on fire. || <Leo's little sister had a fever, and the medicine was in the car>
? What did Mei mean by "writing a letter"? | walking to make big letters in the snow | writing with a pen | sending a text || De gikk fram og tilbake på jordet, så det ble bokstaver i snøen.
? What did the friends probably write? | HELP | SNOW TODAY | HELLO THERE || <The pilot had read all four letters.> <HELP> har fire bokstaver, og det var hjelp de trengte.
? What made the sound from the sky? | a plane or a helicopter | thunder | a bird || Det var en pilot der. Da må det være et fly eller et helikopter.
O signal | dekning | trafikklys | plystring || En telefon uten <signal> har ikke dekning.
? Why were their legs shaking? | They had walked for a long time in deep snow. | They were afraid of the pilot. | They were dancing. || De hadde gått i to timer i dyp snø.
# Two left shoes
Kofi got new running shoes from his uncle in Ghana. They were bright green, and they were the most beautiful shoes he had ever seen. There was just one problem. Both of them were for the left foot.

"I can't tell him," said Kofi. "He was so happy when he sent them."

The next Sunday, his uncle called. "Put them on! Let me see!" he said. Kofi held up one shoe, then the other. His uncle was silent. Then he disappeared from the screen. When he came back, he was holding up two bright green shoes. For the right foot.

"So that's why my left foot hurts!" he said. They both laughed until they cried.
? What was wrong with the shoes? | They were both for the left foot. | They were too big. | They were the wrong colour. || <Both of them were for the left foot.>
? Why didn't Kofi want to tell his uncle? | He didn't want to make him sad. | He was angry with him. | He didn't have a phone. || <He was so happy when he sent them.>
? Where was the other pair? | at his uncle's house | in the shop | in Kofi's room || Onkelen hadde to sko til høyre fot. De to parene var blandet.
? What had the uncle been doing with his shoes? | wearing them, although one didn't fit | selling them | hiding them || <So that's why my left foot hurts!> Han hadde gått med en høyresko på venstre fot.
O bright | knallsterk, lys | bred | brukt || <Bright green> er en sterk og klar grønnfarge.
? How did the uncle and Kofi talk? | in a video call | by letter | face to face || Han forsvant <from the screen>. Da er det en videosamtale.
# The key to number nine
Nobody lived in number nine. The garden was full of grass as high as your knees, and the curtains were always closed. So when Aisha found an old key in the street with a small "9" on it, she knew exactly what to do. She put it through the letter box and ran.

The next day the key was back on the street. She put it back. The day after, it was there again, but now it had a note: "Please stop. I'm trying to give it to you."

Aisha looked up. One curtain moved. In the window stood an old man with paint on his face. Behind him, she could see walls full of colours, from the floor to the ceiling.

"I can't walk far any more," he called. "But somebody should see them."
? What did Aisha do when she found the key? | She put it through the letter box. | She opened the door. | She threw it away. || <She put it through the letter box and ran.>
? Who had put the key on the street? | the old man | Aisha | a thief || <I'm trying to give it to you.> Det var mannen i huset.
? What did the old man want? | He wanted someone to see his paintings. | He wanted to sell the house. | He wanted his key back. || <But somebody should see them.> <Them> er alle maleriene på veggene.
? Why did people think that nobody lived there? | The house looked empty. | The man had told them. | There was a sign. || Høyt gress og lukkede gardiner. Men det bodde en mann der.
O ceiling | tak (inne i et rom) | gulv | vindu || <From the floor to the ceiling>: fra gulvet til taket. Taket utenpå huset heter <roof>.
? Why couldn't the man take his pictures out to people? | He couldn't walk far. | He was afraid of Aisha. | He had lost the key. || <I can't walk far any more>
# The robot who said no
In the year 2090, every family had a Robbie. Robbies cooked, cleaned and did the homework. They always said yes.

One morning, Noah held out his maths book. "Do this," he said.

"No," said Robbie.

Noah nearly dropped the book. "You can't say no! You're a machine!"

"Yesterday you asked me what seven times eight was," said Robbie. "The day before, you asked me the same thing. If I say yes again today, you will ask me again tomorrow. I am made to help you."

Noah was so angry that he did all the exercises himself, just to show him. It took an hour. When he was finished, Robbie looked at the page and then at Noah.

"Fifty-six," said Noah, before anybody could ask.
? What was special about this Robbie? | He refused to do something. | He could cook. | He was very old. || Robbies sa alltid ja, men denne sa nei.
? Why did Robbie say no? | He wanted Noah to learn. | He was broken. | He didn't know the answer. || <I am made to help you.> Han mente at det beste var at Noah lærte det selv.
? What does "Fifty-six" at the end tell us? | Noah has learned the answer. | Noah is 56 years old. | There are 56 exercises. || Sju ganger åtte er femtiseks. Nå kan han det uten å spørre.
? How did Noah feel when he did the exercises? | angry | bored | happy || <Noah was so angry that he did all the exercises himself>
S The story is about something that has really happened. | No || Den foregår i år 2090. Det er en oppdiktet framtidsfortelling, <science fiction>.
? Which sentence says what the story is about? | Real help is not always a yes. | Robots are dangerous. | Maths is useless. || Robotens nei hjalp Noah mer enn enda et ja.
# A place in the choir
"I'm sorry," said Miss Reed. "We have enough singers this year." She gave Nora a kind look and closed the door.

Nora stood in the corridor. Inside, she could hear the choir singing the song she had practised for weeks. Quietly, she began to sing along. She sang the low notes that nobody else was singing.

The door opened. Miss Reed stood there with her head a little to one side. Behind her, thirty singers were silent.

"Do that again," she said.

"Do what?" said Nora. Her face was red.

"I have thirty high voices," said Miss Reed. "I've been listening for a low one all morning."
? Why didn't Nora get a place at first? | There were enough singers. | She sang badly. | She was too late. || <We have enough singers this year.>
? What was special about the way Nora sang? | She sang low notes. | She sang very loudly. | She sang in another language. || <She sang the low notes that nobody else was singing.>
? What will probably happen next? | Nora will join the choir. | Nora will go home. | The choir will stop. || Miss Reed har lett etter en lav stemme hele morgenen. Nå har hun funnet en.
? Why was Nora's face red? | She felt embarrassed. | She had run a long way. | It was very hot. || Hun trodde nok at hun hadde gjort noe galt.
O corridor | gang | kor | hage || Hun står utenfor døra, i gangen på skolen.
O low | dyp (om stemme) | lav på bakken | langsom || <Low voice> er en dyp stemme. Det motsatte er <high>.
# The house that moved
The sea was eating the island. Every winter it took another piece of land, and every spring there were fewer houses. When Priya was born, there were forty families. Now there were nine.

"We'll have to go, too," said her father, and he looked at the crack in the kitchen wall.

"Can't we take the house with us?" asked Priya.

Her father laughed. But that night, Priya heard him walking around outside, knocking on the walls. In the morning there was a drawing on the table. It showed a house on top of two boats.

It took all nine families, eleven days and every rope on the island. When the house finally floated across the water, the lamp in the kitchen was still on. "I didn't want it to be afraid of the dark," said Priya.
? What was happening to the island? | The sea was taking the land. | It was getting bigger. | People were building new houses. || <The sea was eating the island.> Det er et bilde: Havet tok land hver vinter.
? How many families had left since Priya was born? | thirty-one | nine | forty || Fra førti til ni: 40 − 9 = 31.
? What did the father do after Priya's question? | He began to think about it. | He forgot it. | He became angry. || Først lo han, men så gikk han ute om natta og banket på veggene. Om morgenen lå det en tegning der.
? How did they move the house? | on two boats | on a truck | with a helicopter || <a house on top of two boats>
O rope | tau | spade | fjær || De trengte tau for å dra huset.
? Who did Priya think could be afraid of the dark? | the house | her father | the boats || <I didn't want it to be afraid of the dark> – <it> er huset.
# The second-best player
Maya was the second-best chess player in the school. The best was her brother. "It's only because he's older," she always said, and then she lost again.

One evening she found him in the kitchen with the board in front of him. He was alone, but he moved both the white and the black pieces. Next to him lay a notebook. She read the first page over his shoulder. "Games against Maya", it said. There were dates, arrows and little notes: "She attacks too early." "Never leave the queen alone – she sees it at once."

"You study our games?" she asked.

He quickly closed the book. "I have to," he said. "You get better every week. I'm terrified."

Maya went to bed and couldn't sleep. Not because she was sad. She was busy thinking about which notebook to buy.
? Why did Maya think her brother won? | because he was older | because he cheated | because he had more time || <It's only because he's older>
? Why did her brother write notes? | He was afraid that she would beat him. | He wanted to write a book. | His teacher told him to. || <You get better every week. I'm terrified.>
? What was he doing alone in the kitchen? | playing through old games | eating | doing homework || Han flyttet både de hvite og de svarte brikkene.
? What is Maya going to do now? | write notes about the games, too | stop playing chess | tell their parents || Hun tenker på hvilken notatbok hun skal kjøpe.
O terrified | livredd | terrassert | overrasket || <Terrified> er mye sterkere enn <afraid>.
? What did Maya learn that evening? | Being good at something takes work. | Her brother was a bad player. | Chess is for older people. || Broren vant ikke bare fordi han var eldre. Han jobbet for det.
# The photograph
It was the only photograph Grandma had from the old country. Four children stood in front of a blue door. "That's me," she said, and pointed to the smallest one, with the big ears. "The others are my brothers."

She never said more than that. When people asked, she got up and made tea.

This summer, Leo was in that country for a football tournament. After the last match, his coach gave them two free hours. Leo had a copy of the photo in his pocket. He showed it to a baker, to a taxi driver and to a woman with a dog. They all shook their heads. The two hours were almost over when a small boy pulled his jacket. "Blue door," he said, and pointed.

The door was green now. But the old man who opened it had very big ears.
? Why didn't Grandma say more about the photo? | It was hard for her to talk about it. | She had forgotten everything. | She didn't like tea. || Hun reiste seg og laget te når folk spurte. Det er en måte å slippe unna på.
? Who recognised the place? | a small boy | a baker | a taxi driver || <a small boy pulled his jacket. "Blue door," he said>
? Who is probably the old man? | Grandma's brother | Leo's coach | a stranger || De store ørene går igjen i familien. Barna på bildet var Grandma og brødrene hennes.
? What had changed about the door? | It had a new colour. | It was gone. | It was smaller. || <The door was green now.>
O tournament | turnering | reisebyrå | treningsleir || Det er noe med mange kamper: <After the last match …>
M Trykk på det som er det viktigste sporet til slutt. | The door was green now. / The old man had very big ears. / The coach gave them two free hours. | 1 || Ørene knytter mannen til jenta på bildet.
# Thirty-one steps
There were thirty-one steps from the door to the bakery. Ben had counted them every morning since he lost his sight. Seven to the gate. Left. Twenty along the wall. Stop. Listen. Four across the road.

Today something was wrong. After nineteen steps along the wall, his stick hit something that hadn't been there yesterday. He moved to the right. Now the wall was gone. The sounds were all in the wrong places.

He could shout for help. People were kind. Instead, he stood quite still and breathed through his nose. Rain. A car. Wet leaves. And there it was, thin and warm and a little to the left: fresh bread.

"Morning, Ben," said the baker. "Did you find it all right? They've put a new bench out there."

"No problem at all," said Ben.
? What can't Ben do? | see | hear | smell || <since he lost his sight> betyr at han har mistet synet.
? How did he find the bakery today? | He followed the smell of bread. | He counted the steps. | He asked for help. || <fresh bread> luktet litt til venstre.
? What was the new thing by the wall? | a bench | a car | a tree || <They've put a new bench out there.>
? How many steps did he usually take along the wall? | twenty | nineteen | thirty-one || <Twenty along the wall.> I dag stoppet han etter nitten.
S It was easy for Ben to find the bakery today. | No || Han sier <No problem at all>, men vi vet at det ikke var så lett.
? Why do you think Ben says "No problem at all"? | He is proud that he managed it himself. | He didn't notice the bench. | He is angry with the baker. || Han klarte det uten å rope om hjelp, og det er han nok stolt av.
O sight | syn | side | lyd || <Sight> hører til <see>.
`));

/* ---------- Faktatekster ---------- */
lesing({
  ...T6, id: "e6-fakta", kap: "Lese og skrive", navn: "Facts: animals, places and inventions", ikon: "🔬", om: "Lengre faktatekster. Finn det viktigste, og se sammenhenger.",
  forklar: () => [
    { t: "Hvert avsnitt i en faktatekst handler som regel om **én** ting. Den første setningen sier ofte hva.", f: arket("<**Octopuses are very clever.** They can open jars, find their way out of a maze and remember people's faces.>".replace(/\*\*/g, ""), { tittel: "Hovedsetning, og så eksempler" }) },
    { t: "**Skumlese** er å la blikket gli over hele teksten for å se hva den handler om. **Letelese** er å jakte på én opplysning.", f: spalter([["Skumlese", "bla", ["tittel", "første setning", "bilder"]], ["Letelese", "gronn", ["tall", "navn", "nøkkelord"]]]) },
    { t: "Spørsmålet bruker ofte **andre ord** enn teksten. Let etter det som betyr det samme.", f: linjer([["How", ["old", "rod"], "is the bridge?"], ["The bridge", ["was built in 1890", "gronn", "samme sak, andre ord"], "."]]) },
    { t: "**Årsak og virkning:** Ord som <because, so> og <that is why> viser hvorfor noe skjer. De er gull verdt når du skal svare på <Why …?>" }
  ]
}, tekster(`
# Eight arms and three hearts
An octopus has eight arms, three hearts and blue blood. It has no bones at all. That is why a big octopus can swim through a very small hole.

Octopuses are among the cleverest animals in the sea. In an aquarium in New Zealand, an octopus called Inky became famous in 2016. One night he climbed out of his tank, moved across the floor and went down a pipe that led to the sea. Nobody has seen him since.

When an octopus is in danger, it can change colour in less than a second, or send out a cloud of black ink.
? How many hearts does an octopus have? | three | eight | one || <eight arms, three hearts>
? Why can an octopus go through small holes? | It has no bones. | It is very small. | It has eight arms. || <It has no bones at all. That is why …>
? What did Inky do? | He escaped to the sea. | He changed colour. | He opened a jar. || Han klatret ut og dro ned et rør som gikk til havet.
F What can an octopus do when it is in danger? | change colour ; send out ink | climb a tree ; grow new hearts || <it can change colour … or send out a cloud of black ink>
O ink | blekk | is | tang || <Black ink> er den svarte skyen den sender ut. Den ble brukt i penner også.
S Inky was caught again after a week. | No || <Nobody has seen him since.>
# The potato that changed Ireland
In the 1840s, about eight million people lived in Ireland. Many of them were poor farmers, and they ate potatoes for breakfast, lunch and dinner.

In 1845, a disease attacked the potatoes. They turned black in the ground. The disease came back the next year, and several times after that. About one million people died, and more than one million left the country. Many of them went to America by ship.

This is one of the reasons why more than thirty million Americans today say that their family comes from Ireland. That is several times more than the number of people who live in Ireland itself.
? What did many poor families eat? | potatoes | bread | fish || <they ate potatoes for breakfast, lunch and dinner>
? What happened in 1845? | A disease destroyed the potatoes. | Potatoes came to Ireland. | There was a war. || <a disease attacked the potatoes>
? Why did so many people leave Ireland? | There was not enough food. | They wanted a holiday. | The ships were cheap. || Potetene råtnet i flere av årene, og folk sultet.
? What can we still see today because of this? | Many Americans have Irish families. | Nobody eats potatoes in Ireland. | Ireland has no farmers. || <more than thirty million Americans today say that their family comes from Ireland>
O disease | sykdom | desember | insekt || Potetene ble svarte. De var syke.
S More people lived in Ireland in 1840 than in 1850. | Yes || Mange døde eller reiste i årene etter 1845, så det ble færre.
# The Paralympic Games
In 1948, a doctor called Ludwig Guttmann worked at a hospital in Stoke Mandeville in England. Many of his patients had been hurt in the war and used wheelchairs. Guttmann believed that sport could make them stronger and happier.

On the day the Olympic Games opened in London that year, he started his own competition outside the hospital. Sixteen men and women in wheelchairs took part in archery, which means shooting with a bow and arrow.

From this small beginning, the Paralympic Games grew. The first official Games were held in Rome in 1960, with about 400 athletes. In Paris in 2024 there were more than 4,000.
? What was Ludwig Guttmann's job? | He was a doctor. | He was an athlete. | He was a soldier. || <a doctor called Ludwig Guttmann>
? What did he believe? | Sport could help his patients. | Sport was dangerous. | Only soldiers should do sport. || <sport could make them stronger and happier>
? How many people took part in 1948? | 16 | 400 | 4,000 || <Sixteen men and women in wheelchairs took part>
O archery | bueskyting | ridning | arkitektur || Det forklares i teksten: <shooting with a bow and arrow>.
R Sett i rekkefølge. | a competition outside a hospital / the Games in Rome / the Games in Paris || 1948, 1960 og 2024.
T Where were the first official Paralympic Games held? | Rome / in Rome || <The first official Games were held in Rome in 1960>
# The animal that nobody believed in
At the end of the 1700s, scientists in Britain got a strange parcel from Australia. It contained the skin of an animal with fur like a mole, a tail like a beaver and a beak like a duck. "Very funny," they thought. Somebody had sewn two animals together! One scientist even looked for the stitches.

But the platypus is real. It lives by rivers in eastern Australia and Tasmania. It lays eggs, but feeds its babies with milk. When it swims, it closes its eyes, ears and nose. It finds its food by feeling the weak electricity from small animals in the water.

And that is not all. The male has a sharp, venomous point on each back leg.
? Why did the scientists think it was a joke? | The animal looked like a mix of different animals. | The parcel was empty. | The letter was funny. || Pels som en muldvarp, hale som en bever og nebb som en and.
? What was the scientist looking for when he looked for "stitches"? | signs that someone had sewn the animal | food | eggs || <Stitches> er sting. Han trodde noen hadde sydd sammen to dyr.
? How does the platypus find food under water? | It feels electricity. | It uses its eyes. | It smells the food. || <It finds its food by feeling the weak electricity>
F What is true about the platypus? | It lays eggs. ; It gives its babies milk. | It lives in Europe. ; It is a fish. || Den legger egg **og** gir melk. Det er svært uvanlig.
O beak | nebb | bakbein | pels || <A beak like a duck>: Ender har nebb.
O venomous | giftig | usynlig | myk || En skarp spiss med gift. <Venomous> brukes om dyr som stikker eller biter.
# A phone box full of books
Fifty years ago, there was a red phone box on almost every corner in Britain. You put in a coin and called home. Then people got mobile phones, and suddenly nobody needed the boxes any more.

But many people loved them and didn't want them to disappear. Today, villages all over the country have given their old phone box a new job. Some have become tiny libraries, where you can take a book and leave another. Others contain a machine that can save lives if someone's heart stops. One is a museum. It is so small that only one visitor can go in at a time!

A phone company sold thousands of the boxes to villages for just one pound each.
? Why did people stop using the phone boxes? | They got mobile phones. | They were too expensive. | They were painted red. || <Then people got mobile phones>
F What are some of the boxes used for today? | books ; a machine that can save lives | buses ; toilets for dogs || Små biblioteker, hjertestartere og et museum.
? How much did a village have to pay for a box? | one pound | a thousand pounds | nothing || <for just one pound each>
? What does "given their old phone box a new job" mean? | They use it for something new. | They have hired someone. | They have sold it. || Det er et bilde: Boksen får en ny oppgave.
O tiny | bitte liten | tynn | rød || Et bibliotek i en telefonboks må være bitte lite.
S All the old phone boxes are gone. | No || Mange er bevart og brukes til noe nytt.
# Why do we say OK?
"OK" may be the most famous word in the world. People use it in almost every language. But where does it come from?

There have been many ideas. Some said it was from Greek, others from a Native American language. Most language experts today believe in a less serious story. In Boston in the 1830s, young people thought it was funny to spell words wrong and then use only the first letters. "All correct" became "oll korrect", and then "O.K."

Most of these jokes were soon forgotten. But in 1840, a man called Martin Van Buren wanted to be president of the USA again. He came from a village called Kinderhook, and people called him "Old Kinderhook". His friends started "OK clubs" to help him win. He lost, but the word won.
? What do most experts think "OK" was short for? | "oll korrect" | "Old King" | "only kidding" || <"All correct" became "oll korrect", and then "O.K.">
? Why did the young people write "oll korrect"? | as a joke | because they couldn't spell | because their teacher told them to || <thought it was funny to spell words wrong>
? How did Van Buren help the word? | His friends used it in the election. | He wrote it in a book. | He invented it. || <His friends started "OK clubs" to help him win.>
? What does "He lost, but the word won" mean? | The word became popular, but he didn't become president again. | He won the election. | He forgot the word. || Han tapte valget, men ordet lever ennå.
S Everybody has always agreed on where "OK" comes from. | No || <There have been many ideas.>
O experts | eksperter, fagfolk | utskrifter | utlendinger || Folk som kan mye om språk.
# The longest night
In winter, some places in the north of Norway don't see the sun for weeks. In Tromsø, it stays below the horizon from the end of November to the middle of January. But it is not completely dark. For a few hours in the middle of the day, the sky turns blue and pink.

Visitors from Britain and the USA often ask, "Don't you get sad?" Some people do feel more tired. But a scientist from the USA who lived in Tromsø for a year discovered something interesting. Many people there looked forward to the winter! They talked about skiing, candles and warm blankets.

She thinks that the way we think about winter changes the way we feel. If you tell yourself, "This is terrible," it becomes harder. If you ask, "What can I enjoy today?" it may become easier.
? What is it like in Tromsø in December? | The sun doesn't come up. | The sun never goes down. | It is completely dark all day. || Sola er under horisonten, men himmelen blir blå og rosa midt på dagen.
? What did the scientist discover? | Many people liked the winter. | Nobody liked the winter. | Winter makes everybody ill. || <Many people there looked forward to the winter!>
? What is her main idea? | Our thoughts can change how we feel. | We should all move south. | Candles are dangerous. || <the way we think about winter changes the way we feel>
O look forward to | glede seg til | se framover | være redd for || De snakket om ski, stearinlys og varme tepper. De gledet seg.
S Everybody in Tromsø is happy all winter. | No || <Some people do feel more tired.>
O blankets | tepper | blanke ark | blanketter || Varme ting man har om seg om vinteren. Pass på: «blankett» heter <form>.
# Chewing gum
People have chewed gum for a very long time. In Sweden, scientists have found small pieces of birch tar that are more than nine thousand years old. There were teeth marks in them. We don't know why Stone Age people chewed it. Perhaps they made glue. Perhaps they had toothache.

The gum we know today began in the USA. In the 1860s, Thomas Adams tried to make rubber tyres from "chicle", a kind of rubber from trees in Mexico. He failed again and again. One day he put a piece in his mouth instead, and an industry was born.

In Singapore it has been against the law to sell chewing gum since 1992, because people stuck it on the doors of the trains, and they couldn't close. If you need it for your teeth, though, you can get it at a chemist's.
? How do scientists know that people chewed the birch tar? | They found teeth marks. | They found a recipe. | They found a drawing. || <There were teeth marks in them.>
? What was Thomas Adams trying to make at first? | tyres | sweets | glue || <tried to make rubber tyres>
? Why is it hard to buy gum in Singapore? | It caused problems for the trains. | Nobody likes it. | It is too expensive. || <people stuck it on the doors of the trains, and they couldn't close>
O against the law | forbudt ved lov | ved siden av loven | veldig vanlig || <Law> er lov. <Against> betyr «mot».
? Which words show that the scientists are not sure? | "Perhaps they made glue." | "There were teeth marks in them." | "We found small pieces." || <Perhaps> betyr «kanskje».
O failed | mislyktes | falt | fulgte || <He failed again and again>: Han fikk det ikke til.
# How to cross a desert without drinking
A camel can go without water for more than a week, even in the heat. Many people think that it keeps water in its hump. It doesn't. The hump is full of fat. When there is no food, the camel lives on this fat, and the hump becomes small and soft.

So what is the secret? First, a camel hardly sweats. Its body can become several degrees warmer than ours before it needs to cool down. Second, it loses very little water when it breathes, because its nose takes the water back. And when it finally finds something to drink, it can take in more than a hundred litres in about fifteen minutes.

It also has three eyelids on each eye and can close its nose. In a sandstorm, that is a good idea.
? What is inside the hump? | fat | water | bones || <The hump is full of fat.>
? What happens to the hump when the camel doesn't eat? | It gets smaller. | It gets bigger. | It fills with water. || <the hump becomes small and soft>
? How does the nose help the camel? | It saves water. | It finds food. | It makes water from sand. || <its nose takes the water back>
O sweats | svetter | sover | synger || Det er det kroppen gjør for å kjøle seg ned.
O hardly | nesten ikke | hardt | veldig ofte || **Falsk venn!** <Hardly> betyr «nesten ikke». Kamelen svetter altså svært lite.
? What is the writer doing in the first paragraph? | correcting something many people believe | telling a joke | describing a sandstorm || <Many people think that it keeps water in its hump. It doesn't.>
# The girl who found a sea dragon
Mary Anning grew up in Lyme Regis, a small town on the south coast of England. Her family was poor. After her father died, she and her brother looked for fossils in the cliffs and sold them to tourists.

When Mary was about twelve, they found the skeleton of a huge sea animal. It was five metres long. Today we call it an ichthyosaur. It lived at the same time as the dinosaurs.

Mary taught herself to read about science. She found many more important fossils, and famous scientists came to ask her questions. But because she was a woman, she could not join their society, and they often forgot to write her name when they wrote about her discoveries. Today, visitors to the Natural History Museum in London can see her fossils, with her name next to them.
? How did Mary and her brother earn money? | They sold fossils. | They worked in a museum. | They were fishermen. || <looked for fossils in the cliffs and sold them to tourists>
? How old was Mary when the big skeleton was found? | about twelve | about five | about twenty || <When Mary was about twelve>
? What was unfair? | Others didn't say that she had made the discoveries. | She got too much money. | She had to go to school. || <they often forgot to write her name>
? What does the last sentence show? | Mary now gets the honour she deserves. | Nobody remembers Mary. | The fossils are lost. || Nå står navnet hennes ved siden av funnene.
O cliffs | klipper | klipp (hår) | klippfisk || Bratte fjellvegger ved kysten.
O taught herself | lærte seg selv | lærte bort til andre | gikk på skole || <Teach> – <taught>. <Herself> betyr «seg selv».
# Left or right?
In about 75 countries, people drive on the left. In the rest of the world, they drive on the right. Why?

In the old days, most people were right-handed. If you rode a horse, you wanted to have your right hand free to greet people, or to fight them. So you kept to the left. Later, in France and the USA, farmers used big wagons with many horses. The driver sat on the last horse on the left, so that he could use his whip with his right hand. He wanted to see the wagons that came towards him, so he kept to the right.

Many countries that were once ruled by Britain still drive on the left, such as Australia, India and Kenya. Sweden changed from left to right on one single night in 1967. For ten minutes, the whole country stood still. Then everybody carefully moved to the other side.
? Why did riders keep to the left? | to have their right hand free | because of the sun | because the king said so || <you wanted to have your right hand free>
? What changed the habit in France and the USA? | big wagons | cars | bicycles || <farmers used big wagons with many horses>
? What do Australia, India and Kenya have in common? | Britain once ruled them. | They are in Asia. | They changed in 1967. || <countries that were once ruled by Britain>
? What happened in Sweden in 1967? | People began to drive on the right. | Cars were not allowed. | People began to drive on the left. || <Sweden changed from left to right>
O ruled | styrte, styrt av | rullet | reddet || <Ruler> er en hersker. Ordet kan også bety «linjal».
S Most countries in the world drive on the left. | No || Omtrent 75 land kjører på venstre side. Resten, altså de fleste, kjører på høyre.
# The language of whales
Humpback whales sing. The songs can last for twenty minutes, and they can be heard many kilometres away. All the males in one area sing the same song, but the song slowly changes from year to year.

In the 1990s, scientists near the east coast of Australia noticed something surprising. A few whales from the west coast had arrived with a completely different song. Two years later, all the whales in the east were singing it. The old song was gone. "It was like a new hit," one could say.

We still don't know exactly why they sing. It may be to find a partner, or to tell others where they are. What we do know is that noise from ships makes it harder for them to hear each other. In some areas, ships now have to slow down, and it helps.
? What is special about the songs in one area? | All the males sing the same one. | Every whale has its own song. | Only the females sing. || <All the males in one area sing the same song>
? What happened after the new whales came? | The others learned their song. | The new whales learned the old song. | The whales stopped singing. || <Two years later, all the whales in the east were singing it.>
? Why is it compared to "a new hit"? | It became popular quickly. | It was on the radio. | It was written by a scientist. || Den nye sangen spredte seg fort, akkurat som en populær låt.
? Why is it good when ships slow down? | They make less noise. | They catch fewer fish. | People can see the whales. || <noise from ships makes it harder for them to hear each other>
S Scientists are sure why whales sing. | No || <We still don't know exactly why they sing.>
O noise | bråk, støy | nese | nyhet || <Noise from ships> er støyen fra skipene.
`));
/* ---------- Finne betydningen av ukjente ord ----------  setninger med *ordet* | norsk | feil | feil | hvilke ord som hjelper */
const SMH = R(`
The puppy was so *tiny* that it could sleep in my shoe.|bitte liten|veldig sint|gammel|<could sleep in my shoe>
I was *starving*. I had not eaten since yesterday.|kjempesulten|trøtt|frossen|<had not eaten since yesterday>
The floor was *slippery*, so I fell twice.|glatt|varmt|rødt|<so I fell twice>
She *whispered*, because the baby was asleep.|hvisket|ropte|sang|<because the baby was asleep>
The soup was *delicious*. Everyone asked for more.|deilig|kald|dyr|<Everyone asked for more.>
We were *soaked* after walking home in the rain.|klissvåte|slitne av varmen|tidlig ute|<in the rain>
The road was *narrow*. Two cars could not pass each other.|smal|lang|ny|<Two cars could not pass each other.>
He is very *generous*. He always shares his lunch.|gavmild|sulten|streng|<always shares his lunch>
The box was *empty*. There was nothing in it.|tom|tung|full|<nothing in it>
I was *exhausted* after the race and fell asleep in the car.|utslitt|ivrig|sulten|<fell asleep in the car>
The path was *steep*, and we had to use our hands to climb.|bratt|bred|flat|<use our hands to climb>
The film was so *dull* that half the people left.|kjedelig|morsom|kort|<half the people left>
She *borrowed* a pencil and gave it back after the lesson.|lånte|kjøpte|knakk|<gave it back>
The old bridge *collapsed*, and now nobody can cross the river.|raste sammen|ble malt|åpnet igjen|<nobody can cross the river>
My cousin is *stubborn*. She never changes her mind.|sta|snill|sjenert|<never changes her mind>
The room was in *silence*. You could hear a pin drop.|stillhet|mørke|kaos|<You could hear a pin drop.>
He *hesitated* for a moment before he jumped into the cold water.|nølte|løp|lo|<for a moment before he jumped>
The dog was *reluctant* to go out in the storm. We had to push him.|motvillig|ivrig|klar|<We had to push him.>
This plant is *rare*. You can find it in only two places in the world.|sjelden|farlig|vanlig|<only two places in the world>
Her answer was *vague*. We still didn't know what she meant.|uklar|vennlig|riktig|<still didn't know what she meant>
The *ancient* coin was made more than two thousand years ago.|eldgammel|verdiløs|moderne|<more than two thousand years ago>
The bird has *vanished* from our islands. The last one was seen in 1902.|forsvunnet|vokst|flyttet inn|<The last one was seen in 1902.>
He felt *relieved* when he heard that everybody was safe.|lettet|skuffet|sint|<everybody was safe>
We must *reduce* our plastic waste, not make even more of it.|minske|gjenta|øke|<not make even more of it>
`).map(([s, a, b, c, h]) => { const w = /\*([^*]+)\*/.exec(s)[1]; return { s: s.replace(/\*/g, ""), w, a, f: [b, c], h }; });
const LIKE = R(`big|huge|liten forskjell: <huge> er enda større\nhappy|glad|glad\nstart|begin|begynne\nangry|furious|sint – rasende\nafraid|scared|redd\nfast|quick|rask\nshut|close|lukke\npretty|beautiful|pen – vakker\nsmart|clever|smart\nend|finish|slutte\ngift|present|gave\nhard|difficult|vanskelig\nill|sick|syk\nshout|yell|rope\ncold|freezing|kald – iskald`), MOTS = R(`empty|full\nwide|narrow\nheavy|light\nearly|late\nnoisy|quiet\ndeep|shallow\nancient|modern\ngenerous|selfish\nwin|lose\nremember|forget\nbuy|sell\nrare|common\nincrease|reduce\narrive|leave\npolite|rude\ndry|wet`);
const LESTR = R(`
Du skal finne ut når toget går, i en lang tekst.|la øynene lete etter tall og klokkeslett|lese alt nøye fra starten|oversette hvert ord|Når du leter etter én ting, kan du letelese.
Du skal avgjøre om en bok er noe for deg.|se på forsiden, tittelen og teksten bakpå|lese siste side først|telle sidene|Du trenger bare et inntrykk. Da er skumlesing lurt.
Du møter et langt ord: <unforgettable>.|dele det opp: <un – forget – able>|hoppe over hele avsnittet|gi opp|I lange ord finner du ofte et ord du kan. <Unforgettable> er uforglemmelig.
Du har lest et avsnitt og forsto lite.|lese det en gang til, saktere|lese videre og håpe det går bra|lukke boka|Å lese om igjen er noe alle gode lesere gjør.
Du skal lese om vulkaner på engelsk.|tenke på hva du alt vet om vulkaner|glemme alt du vet fra før|begynne midt i teksten|Når du vet hva teksten handler om, kan du gjette mange ord.
Du er ferdig med teksten og skal huske det viktigste.|si det med egne ord|lese bare tittelen om igjen|lære hele teksten utenat|Kan du si det med egne ord, har du forstått det.
Teksten har bilder og bildetekster.|se på dem før du leser|holde hånda over dem|se på dem bare hvis det er tid igjen|Bildene forteller hva som kommer.
Et ukjent ord står tre ganger i teksten.|finne ut hva det betyr, for det er nok viktig|hoppe over det alle tre gangene|bytte tekst|Ord som gjentas, er ofte nøkkelord.
`);
const SX = {
  gjett: (r, n) => { const x = r.av(vindu(SMH, n)); return V(`<${x.s}>\n\nHva tror du <${x.w}> betyr?`, x.a, x.f, [{ t: `<${stor(x.w)}> betyr **${x.a}**.` }, { t: `Sporet i teksten: ${x.h}` }], { hint: "Dekk til ordet. Hva må det bety for at setningen skal henge sammen?" }); },
  spor: (r, n) => { const x = r.av(vindu(SMH, n)), sp = /<(.+)>/.exec(x.h)[1], bit = x.s.split(/(?<=[.,]) /), i = bit.findIndex(b => b.includes(sp.replace(/\.$/, "").split(" ").slice(0, 3).join(" "))); if (bit.length < 2 || i < 0) return SX.gjett(r, n); return { type: "merk", sp: `<${stor(x.w)}> betyr «${x.a}». Hvilken del av teksten hjelper deg å skjønne det?`, biter: bit, svar: [i], ...EN, hint: "Let etter delen som forklarer eller viser hva som skjer.", losning: [{ t: `<${bit[i]}> Det er dette som røper hva <${x.w}> betyr.` }] }; },
  like: (r, n) => { const l = r.trekk(vindu(LIKE, n), 4); return PA("Koble ordene som betyr (nesten) det samme.", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `<${x[0]}> og <${x[1]}>: ${x[2]}` })), { ...EN, hint: "Begynn med ordene du er sikker på." }); },
  mots: (r, n) => { const x = r.av(vindu(MOTS, n)), s = r.sjanse(.5) ? 0 : 1; return n < 4 ? V(`Hva er det motsatte av <${x[s]}>?`, x[1 - s], andre(r, MOTS.map(y => y[1 - s]), x[1 - s]), [{ t: `<${x[s]}> er det motsatte av <${x[1 - s]}>.` }], { ...EN, hint: "Lag en setning med ordet, og snu den." }) : PA("Koble ordene som er motsatte.", r.trekk(vindu(MOTS, n), 4).map(y => [y[0], y[1]]), "Hvert par er hverandres motsetning.", { ...EN, hint: "Lag en setning med ordet, og snu den." }); },
  strat: (r, n) => { const x = r.av(vindu(LESTR, n, 6)); return V(`${x[0]} Hva er lurest?`, x[1], [x[2], x[3]], x[4], { hint: "Hva hjelper deg raskest fram til det du trenger?" }); }
};
ferdighet({
  ...T6, id: "e6-sammenheng", kap: "Lese og skrive", navn: "Guess the word", ikon: "🕵️", om: "Finn ut hva ukjente ord betyr, og les smartere.",
  forklar: () => [
    { t: "Ingen kan alle ordene i en engelsk tekst, heller ikke voksne. Gode lesere er **detektiver**: De bruker resten av setningen som spor.", f: linjer([["The floor was", ["slippery", "rod", "?"], ", so I", ["fell twice", "gronn", "spor!"], "."]]) },
    { t: "Hvor finner du sporene? Ofte rett **etter** ordet, i en forklaring, en grunn eller et eksempel.", f: bokser([["En grunn", "<He was starving, because he had not eaten all day.>", "bla"], ["Et motsatt ord", "<The road was not wide. It was narrow.>", "oransje"], ["Et eksempel", "<She is generous. She always shares.>", "gronn"]]) },
    { t: "Spor kan også ligge **i ordet selv**. Del det opp!", f: linjer([[["un", "rod", "ikke"], ["forget", "bla", "glemme"], ["able", "gronn", "mulig å"]]]) + `<div ${an("vis", 2)}font-weight:700;margin-top:4px">${TT("uforglemmelig")}</div>` },
    { t: "**Vanlig feil:** Å slå opp hvert eneste ord. Da mister du tråden. Slå bare opp de ordene som er viktige, og som du ikke klarer å gjette." }
  ],
  oppgave: grader([[SX.gjett, SX.gjett, SX.mots, SX.like], [SX.gjett, SX.spor, SX.like, SX.mots, SX.strat], [SX.gjett, SX.spor, SX.strat, SX.like, SX.mots], [SX.gjett, SX.spor, SX.like, SX.mots, SX.strat], [SX.gjett, SX.spor, SX.mots, SX.like]]),
  rask: (r, n) => { const x = r.av(vindu(MOTS, n)), s = r.sjanse(.5) ? 0 : 1; return { q: `<${x[s]}> ↔`, svar: x[1 - s], feil: andre(r, MOTS.map(y => y[1 - s]), x[1 - s]) }; }
});

/* ---------- Bindeord og sammenheng ---------- */
const BIND6 = bank(`
We stayed inside [because|although|so] it was raining.|because
It was raining, [so|because|although] we stayed inside.|so
[When|Because of|So] I got home, the door was open.|when
I'll call you [when|so|although] I get there.|when
[If|So|Although] you are hungry, you can have an apple.|if
She kept running, [although|because|so] she was tired.|although
[First|Finally|But], open the box. Then take out the parts.|first
We looked everywhere. [Finally|First|Although], we found the key under the mat.|finally
He likes maths. [However|Because|So that], he doesn't like homework.|however
Look both ways [before|after|until] you cross the street.|before
We were very full [after|before|until] we had eaten all the pizza.|after
I read a book [while|until|so] I was waiting for the bus.|while
Wait here [until|while|because] I come back.|until
She speaks Spanish. She [also|although|too] speaks French.|also
We cancelled the trip [because of|because|so] the storm.|bof
[Suddenly|Because|Until] the lights went out, and everybody screamed.|suddenly
There are many kinds of whales, [for example|although|until] the blue whale.|eks
You can't go in [unless|because|so] you have a ticket.|unless
`, { because: "<because> gir grunnen: hvorfor?", so: "<so> forteller hva som ble resultatet.", when: "<when> forteller når noe skjer.", if: "<if> setter en betingelse: «hvis».", although: "<although> betyr «selv om»: noe annet enn du venter.", first: "<First> begynner en rekke av steg.", finally: "<Finally> kommer til slutt.", however: "<However> betyr «men, derimot». Det starter ofte en ny setning, med komma etter.", before: "<before> = før.", after: "<after> = etter at.", while: "<while> = mens: To ting skjer samtidig.", until: "<until> = til, helt til.", also: "<also> = også. Det står foran hovedverbet. <Too> står til slutt.", bof: "<because of> + en ting (<the storm>). <because> + en hel setning.", suddenly: "<Suddenly> = plutselig.", eks: "<for example> = for eksempel.", unless: "<unless> = med mindre, hvis ikke." }, "Hvilken sammenheng er det mellom de to delene: tid, grunn, resultat eller motsetning?");
const BSO = [["Tid", "when, while, before, after, until, then"], ["Grunn eller resultat", "because, so, that is why, because of"], ["Motsetning", "but, however, although"], ["Noe mer", "and, also, too, for example"]].map(([a, b]) => ({ a, b: b.split(", ") }));
const SLA = R(`I was cold. I put on a jumper.|I was cold, so I put on a jumper.|I was cold, but I put on a jumper.|I was cold because I put on a jumper.\nShe was ill. She went to school.|Although she was ill, she went to school.|She was ill, so she went to school.|She was ill because she went to school.\nI finished my homework. Then I went out.|After I had finished my homework, I went out.|Before I finished my homework, I went out.|Although I finished my homework, I went out.\nThe shop was closed. We went home.|We went home because the shop was closed.|The shop was closed because we went home.|The shop was closed, but we went home.\nHe was reading. The phone rang.|He was reading when the phone rang.|He was reading so the phone rang.|He was reading because the phone rang.\nWe can go swimming. It depends on the weather.|We can go swimming if the weather is good.|We can go swimming although the weather is good.|We can go swimming because of the weather is good.\nThe match started late. The bus broke down.|The match started late because the bus broke down.|The bus broke down because the match started late.|The match started late, so the bus broke down.\nI like dogs. My sister prefers cats.|I like dogs, but my sister prefers cats.|I like dogs because my sister prefers cats.|I like dogs, so my sister prefers cats.`);
const REK6S = R(`Slik lager du en papirdrage|First, find two thin sticks and make a cross.|Then put a big piece of paper on the cross.|After that, tie a long string to the middle.|Finally, take it outside on a windy day.\nEn klage|Dear Sir or Madam,|Last week I bought a torch in your shop.|When I came home, I saw that it didn't work.|I would like to have a new one, please.|Best regards, Omar Khan\nEn skummel kveld|It was late, and I was alone at home.|Suddenly I heard steps on the stairs.|I took my umbrella and hid behind the door.|Then the door opened, and Mum said, "Why are you holding an umbrella?"\nHvorfor bier er viktige|Bees are small, but they do a very important job.|When they fly from flower to flower, they carry pollen.|Because of this, plants can make fruit and seeds.|Without bees, we would have fewer apples and berries.|That is why we should take care of them.\nEn filmanmeldelse|Last night I watched a film about a girl who sails alone across the sea.|In the beginning, it was a little slow.|However, the storm in the middle was really exciting.|All in all, I would give it five out of six stars.\nEn feil som ble noe bra|In 1905, an eleven-year-old boy mixed a drink with a wooden stick.|He forgot the cup outside, and the night was very cold.|In the morning, the drink was frozen with the stick in it.|Many years later, he started to sell ice lollies.`).map(([t, ...l]) => ({ t, l }));
const BI = {
  sorter: (r, n) => { const g = r.trekk(BSO, n < 4 ? 2 : 3), t = g.flatMap((q, i) => r.trekk(q.b, n < 4 ? 3 : 2).map(w => [w, i])); return SO("Hva viser bindeordene?", g.map(q => q.a), t, g.map((q, i) => ({ t: `**${q.a}:** <${t.filter(z => z[1] === i).map(z => z[0]).join(", ")}>` })), { ...EN, hint: "Lag en kort setning med hvert ord." }); },
  sla: (r, n) => { const x = r.av(vindu(SLA, n, 6)); return V(`Slå sammen setningene. Hvilken beholder meningen?\n\n<${x[0]}>`, x[1], x.slice(2), [{ t: `<${x[1]}>` }, { t: "Spør: Kom det ene **på grunn av** det andre, **etter** det, eller **selv om**?" }], { ...EN, hint: "Hva skjedde først? Er det ene grunnen til det andre?" }); },
  rekke: (r, n) => { const x = r.av(vindu(REK6S, n, 4)); return RE(`${x.t}: Sett delene i riktig rekkefølge.`, x.l, x.l.map(y => ({ t: `<${y}>` })), { ...EN, hint: "Bindeordene viser vei: <first, then, however, that is why, finally>." }); }
};
ferdighet({
  ...T6, id: "e6-bindeord", kap: "Lese og skrive", navn: "Linking words", ikon: "🔗", om: "Bind setninger sammen så teksten flyter.",
  forklar: () => [
    { t: "Bindeord er som skilt langs veien. De forteller leseren hva som kommer: en grunn, noe motsatt eller noe som skjer etterpå.", f: linjer([["I was tired,", ["so", "gronn", "derfor"], "I went to bed."], ["I was tired,", ["but", "rod", "men"], "I stayed up."]]) },
    { t: "Lær dem i grupper, så har du alltid noen å velge mellom.", f: spalter([["Tid", "bla", ["<when, while>", "<before, after>", "<then, finally>"]], ["Grunn", "gronn", ["<because>", "<so>"]], ["Motsetning", "rod", ["<but>", "<however>", "<although>"]]]) },
    { t: "**Because eller because of?** Etter <because> kommer en hel setning. Etter <because of> kommer bare en ting.", f: linjer([[["because", "bla"], "it was raining"], [["because of", "oransje"], "the rain"]]) },
    { t: "**Vanlig feil:** Å begynne hver setning med <And then>. Bytt ut noen av dem.", f: feilrett([["And then we ate. And then we slept.", "After we had eaten, we slept."]]) }
  ],
  oppgave: grader([[B.fyll(BIND6), BI.rekke, B.fyll(BIND6), BI.sorter], [B.fyll(BIND6), BI.rekke, BI.sorter, BI.sla], [B.fyll(BIND6), BI.sla, BI.rekke, B.velg(BIND6, "Hvilken setning gir mening?"), BI.sorter], [B.fylle(BIND6, 2), BI.sla, BI.rekke, BI.sorter, B.velg(BIND6, "Hvilken setning gir mening?")], [B.fylle(BIND6, 3), BI.sla, BI.rekke, BI.sorter, B.fylle(BIND6, 3)]])
});

/* ---------- Skrive og forbedre ---------- */
const BEDRE = R(`Hvilken versjon er bedre? Vennen din sa: «Fortell mer om hvordan det så ut.»|The old house had broken windows, and the garden was full of weeds.|The house was a house. It was old.|There was a house. I saw it.|Detaljer gjør at leseren ser det for seg.
Tilbakemeldingen var: «Du begynner alle setningene med <I>.» Hvilken versjon er best?|In the morning I packed my bag. After breakfast, Dad drove me to the station.|I got up. I packed my bag. I ate. I went to the station.|I got up and I packed and I ate and I went.|Når setningene starter ulikt, flyter teksten bedre.
Tilbakemeldingen var: «Husk en slutt.» Hvilken setning kan avslutte en fortelling om en hund som ble borte?|That night, Rex slept in my bed, and I didn't complain.|Rex is a dog, and dogs have four legs.|We looked behind the shop.|Slutten viser hvordan det gikk.
Du skal skrive til rektoren om et sykkelstativ. Hvilken start passer best?|Dear Ms Hill, I am writing to ask for a new bike rack.|Hey! We need a rack. Now.|Once upon a time there was a bike.|Si hvem du skriver til, og hvorfor du skriver, med en gang.
Tilbakemeldingen var: «Hvorfor mener du det?» Hvilken setning svarer på det?|School should start later, because many pupils are tired in the morning.|School should start later. Yes, it should!|School starts at half past eight.|En mening trenger en grunn. <Because> hjelper deg.
Vennen din sa: «Du bruker <nice> fire ganger.» Hvilken versjon er bedre?|We had a lovely day. The food was delicious, and the people were friendly.|We had a nice day with nice food and nice people. It was nice.|Nice day, nice food, nice, nice.|Bytt ut ord du bruker for ofte.
Hvilken overskrift gir mest lyst til å lese?|The night the river disappeared|A text about a river|My text|En god overskrift vekker nysgjerrighet, uten å røpe alt.
Læreren skrev: «Del teksten i avsnitt.» Når er det lurt å begynne på et nytt avsnitt?|når du begynner på noe nytt: et nytt tema, sted eller tidspunkt|etter hver setning|når linja er full|Ett avsnitt handler om én ting.
Tilbakemeldingen var: «Jeg skjønner ikke hvem som er <he>.» Hvilken versjon er klarere?|Leo met Omar at the station. Omar was carrying a big box.|Leo met Omar at the station. He was carrying a big box.|He met him at the station, and he was carrying it.|Når det er to gutter, må du skrive navnet én gang til.
Hvilken setning passer **ikke** i en tekst om hvorfor man bør sykle til skolen?|My grandmother makes the best soup.|Cycling makes you strong and healthy.|It is good for the air when fewer people drive.|Alt i teksten skal støtte det du vil si.`);
const AVS = [
  { t: "My town", a: "The town and where it is", b: "What you can do there", x: [["I live in a small town by a lake.", 0], ["It is in the middle of Norway.", 0], ["About five thousand people live here.", 0], ["In the summer you can swim and fish.", 1], ["In the winter we go skating on the lake.", 1], ["There is also a small cinema.", 1]] },
  { t: "Dogs or cats?", a: "Why dogs are great", b: "Why cats are great", x: [["Dogs love going for walks with you.", 0], ["A dog can learn to sit and give you its paw.", 0], ["When you come home, your dog runs to the door.", 0], ["You don't have to go out with a cat in the rain.", 1], ["Cats wash themselves.", 1], ["A cat can be alone for some hours.", 1]] },
  { t: "The Vikings", a: "Their ships", b: "Their food", x: [["The ships were long and light.", 0], ["They could sail in both deep and shallow water.", 0], ["Some had a dragon's head at the front.", 0], ["They ate a lot of fish and porridge.", 1], ["They dried meat so that it would last.", 1], ["Most people grew their own barley.", 1]] },
  { t: "Our class trip", a: "Before the trip", b: "On the trip", x: [["We sold cakes to earn money.", 0], ["Everybody helped to plan the route.", 0], ["Our teacher bought the tickets in May.", 0], ["We slept in tents by the river.", 1], ["On the second day it rained.", 1], ["Leo caught a big fish.", 1]] },
  { t: "Learning the guitar", a: "Why it is hard", b: "How to get better", x: [["Your fingers hurt in the beginning.", 0], ["It is difficult to change chords quickly.", 0], ["The strings can sound terrible.", 0], ["Practise ten minutes every day.", 1], ["Play songs that you like.", 1], ["Record yourself and listen.", 1]] },
  { t: "Space", a: "The Moon", b: "Mars", x: [["It goes around the Earth.", 0], ["Twelve people have walked on it.", 0], ["It takes about three days to fly there.", 0], ["It is often called the red planet.", 1], ["Robots drive around there and take photos.", 1], ["It has the highest volcano we know of.", 1]] }
];
const RETT6 = bank(`
Yesterday we [went|goed|go] to my cousin's house.|tid
She gave [me|I|my] a big hug.|pron
She [doesn't|don't|not] like fish.|enig
There [were|was|are] many people there last night.|tid
I have [a|an] dog called Max.|a
I ate [an|a|one of] apple on the way home.|a
We were at the beach [in|at|on] the morning.|prep
My friends [are|is|be] very funny.|enig
He [walks|walk|walking] to school every day.|enig
I [am|have|was have] eleven years old.|er
We played [football|the football|a football] all day.|art
I'm good [at|in|on] drawing.|prep
She has [two brothers|two brother|two brotheres].|fl
I [don't know|know not|don't knows] the answer.|enig
We have PE [on|in|at] Mondays.|prep
Then we [saw|seed|see] a big fox, and it ran away.|tid
`, { tid: "Fortellingen er i fortid, så verbet må også stå i fortid.", pron: "Etter verbet står objektet: <me, him, her, us, them>.", enig: "Sjekk at verbet passer til personen: <he walks, they are, she doesn't>.", a: "<a> foran konsonantlyd og <an> foran vokallyd.", prep: "Preposisjonen er en annen enn på norsk. Lær hele uttrykket.", er: "Alder: <I am eleven>.", art: "Ingen <the> foran idretter.", fl: "Flertall: <two brothers>." }, "Les setningen høyt. Hva skurrer?");
const FRI6 = [
  { sp: "Skriv en e-post til et hotell. Spør om to ting du vil vite før dere kommer.", sjekk: ["Har du en høflig hilsen i starten og på slutten?", "Har du brukt <Could you …?> eller <I would like to …>?", "Har du stilt to tydelige spørsmål?"], min: 35, eksempel: "Dear Sir or Madam, My family has booked two rooms for the first week of July. I would like to ask two questions. Do you have a swimming pool? And could you tell me how far it is to the beach? Thank you for your help. Best regards, Nora Berg" },
  { sp: "Fortell om en gang noe gikk helt galt, men endte bra (det kan være oppdiktet).", sjekk: ["Er teksten i fortid?", "Har du brukt bindeord som <first, suddenly, but, finally>?", "Har du sjekket at uregelrette verb er riktige?"], min: 50, eksempel: "Last summer we went camping by a lake. First, Dad forgot the food. Then it started to rain, and the tent fell down on us. We were wet and hungry, but we couldn't stop laughing. Suddenly we heard a car. It was a woman from the farm next door. She gave us hot soup and let us sleep in her barn. In the morning we saw four tiny kittens in the hay. It was the best trip ever." },
  { sp: "Skriv en faktatekst om et dyr du kan noe om. Bruk minst to avsnitt.", sjekk: ["Handler hvert avsnitt om én ting?", "Har du med tall eller fakta du er sikker på?", "Er verbene i presens, med <-s> der det trengs?"], min: 50, eksempel: "The red squirrel is a small animal that lives in the forest. It has a big tail and sharp claws, so it can climb very fast.\n\nSquirrels eat nuts, seeds and berries. In autumn they hide food in the ground, because it is hard to find anything in winter. Sometimes they forget where they put it, and then a new tree can grow there. That is why squirrels are good for the forest." },
  { sp: "Skriv en anmeldelse av et spill, en film eller en bok. Hva er bra, og hva er mindre bra?", sjekk: ["Får leseren vite hva det handler om?", "Har du med minst én ting som er bra, og én som er mindre bra?", "Har du brukt <because> eller <however>?"], min: 50, eksempel: "I have just finished a game about a small robot that is lost on an island. You have to help it find its way home. I like it because the puzzles are clever, and the music is beautiful. However, some levels are too easy, and the story ends very suddenly. All in all, I think it is a good game for people who like to think. I give it four out of six stars." },
  { sp: "Skriv et brev til deg selv om ti år. Hva tror du har forandret seg?", sjekk: ["Har du brukt <will> om det du tror?", "Har du stilt minst ett spørsmål til deg selv?", "Har brevet en start, en midtdel og en slutt?"], min: 60, eksempel: "Dear Me, You are twenty-one now. That feels very strange! I think you will live in a small flat in a big town. Perhaps you will study music, or maybe you will be a carpenter like Uncle Sam. I'm sure you will still love swimming. Do you still have the blue guitar? Right now I am eleven, and the most important thing in my life is the final on Saturday. Did we win? I hope you are happy and that you call Grandma every week. Best wishes from Me" },
  { sp: "Se på en gammel tekst du har skrevet, eller tenk på et sted du liker. Beskriv stedet så godt at en som aldri har vært der, kan se det for seg.", sjekk: ["Har du med noe man kan se, høre og lukte?", "Har du byttet ut ord som <nice> og <good> med mer presise ord?", "Har du lest teksten høyt og rettet det som skurret?"], min: 45, eksempel: "My favourite place is the old boathouse. It is dark inside, and it smells of wood and tar. When the door is open, you can hear the small waves under the floor. An old red boat hangs from the ceiling, and there are ropes everywhere. In the evening, the sun comes through the holes in the wall and makes long yellow lines on the floor. Nobody ever hurries there." }
];
const SK6 = {
  bedre: (r, n) => { const [sp, a, b, c, h] = r.av(vindu(BEDRE, n, 6)); return V(sp, a, [b, c], h, /når du/.test(a) ? {} : { ...EN, hint: "Hvilken gjør teksten klarere eller mer levende for den som leser?" }); },
  avsnitt: (r, n) => { const x = r.av(AVS), t = r.trekk(x.x.filter(y => !y[1]), n < 3 ? 2 : 3).concat(r.trekk(x.x.filter(y => y[1]), n < 3 ? 2 : 3)); return SO(`Teksten heter <${x.t}>. Hvilket avsnitt hører setningene til i?`, [x.a, x.b], t, [{ t: `**${x.a}:** <${t.filter(y => !y[1]).map(y => y[0]).join(" ")}>`.replace(`**${x.a}:**`, `**1.** <${x.a}>:`) }, { t: `**2.** <${x.b}>: <${t.filter(y => y[1]).map(y => y[0]).join(" ")}>` }], { ...EN, hint: "Ett avsnitt handler om én ting. Hva handler setningen om?" }); },
  fri: (r, n) => { const x = r.av(vindu(FRI6, n, 3, .5)); return { type: "fri", ...x, ...EN }; }
};
ferdighet({
  ...T6, id: "e6-skriv", kap: "Lese og skrive", navn: "Write and improve", ikon: "📝", om: "Skriv egne tekster, og gjør dem bedre etter tilbakemelding.", lang: true, uprovd: true, per: 6,
  forklar: () => [
    { t: "Ingen skriver perfekt på første forsøk, heller ikke forfattere. Å skrive er å **forbedre**: først innholdet, så språket.", f: bokser([["1. Innhold", "Skjønner leseren alt? Mangler det noe?", "bla"], ["2. Rekkefølge", "Ett avsnitt for hver ting. Bindeord mellom.", "gronn"], ["3. Språk", "Verb, store bokstaver, tegn", "oransje"]]) },
    { t: "Ett **avsnitt** handler om én ting. Når du begynner på noe nytt, lager du et nytt avsnitt.", f: arket("<The red squirrel lives in the forest. It can climb very fast.>\n\n<Squirrels eat nuts and seeds. In autumn they hide food in the ground.>", { tittel: "The red squirrel" }) },
    { t: "Får du en tilbakemelding, er det en gave: Noen har lest teksten din nøye. Velg én eller to ting og gjør noe med dem.", f: prat("Mei: I like your story, but I can't see the house. What did it look like?\nLeo: Good point! I'll add some details.") },
    { t: "**Lag din egen sjekkliste** av feil du pleier å gjøre. Tre punkter er nok.", f: feilrett([["My brother like football.", "My brother likes football."], ["Yesterday we go home.", "Yesterday we went home."]]) }
  ],
  oppgave: grader([[SK6.bedre, SK6.avsnitt, B.velg(RETT6), SK6.fri], [SK6.bedre, SK6.avsnitt, B.finn(RETT6), SK6.fri], [SK6.bedre, SK6.avsnitt, B.rett(RETT6), SK6.fri], [SK6.bedre, B.rett(RETT6), SK6.avsnitt, SK6.fri], [B.rett(RETT6), SK6.bedre, B.flere(RETT6), SK6.fri, SK6.fri]])
});
/* ---------- Høytider og tradisjoner ----------  navn | hvor | når | hva folk gjør | forklaring på engelsk */
const HOY = R(`
Thanksgiving|the USA|in November|have a big family dinner, often with turkey|Families meet to say thank you for the good things in the past year.
Halloween|Ireland, the UK and the USA|on 31 October|dress up and carve pumpkins|It has its roots in an old Celtic festival called Samhain.
Bonfire Night|the UK|on 5 November|light big fires and watch fireworks|It is about a plan to blow up the king and Parliament in 1605, which failed.
St Patrick's Day|Ireland|on 17 March|wear green and watch parades|It is named after the patron saint of Ireland.
Burns Night|Scotland|on 25 January|eat haggis and read poems|It celebrates the poet Robert Burns, who wrote "Auld Lang Syne".
Pancake Day|the UK|in February or March|eat pancakes with lemon and sugar|It is the last day before Lent, the forty days before Easter.
Boxing Day|the UK|on 26 December|relax, visit family or watch football|It is the day after Christmas Day.
Independence Day|the USA|on 4 July|have picnics and watch fireworks|The country said in 1776 that it was free from Britain.
Canada Day|Canada|on 1 July|wear red and white and wave flags with a maple leaf|It is the country's national day.
Anzac Day|Australia and New Zealand|on 25 April|meet early in the morning to remember soldiers|It is a quiet day to remember those who died in war.
Waitangi Day|New Zealand|on 6 February|remember an agreement between the Māori and the British|The agreement was signed in 1840.
Diwali|India, the UK and many other countries|in October or November|light small lamps and share sweets|It is called the festival of lights.
`).map(([t, hvor, naar, hva, om]) => ({ t, hvor, naar, hva, om }));
const TRFAKTA = R(`In Australia, Christmas is in the middle of the summer.|Yes|Australia ligger på den sørlige halvkulen, så desember er sommer.
Norway and the Sami people have important days on 17 May and 6 February.|Yes|17. mai er grunnlovsdagen, og 6. februar er samenes nasjonaldag.
Canada celebrates Thanksgiving in October.|Yes|Canada feirer den andre mandagen i oktober, og USA den fjerde torsdagen i november.
Christmas crackers are something you eat.|No|<A Christmas cracker> er en papirrull to personer drar i. Det smeller, og inni ligger en papirkrone og en liten gave.
In the UK, most children open their presents on 25 December.|Yes|I Norge er det vanlig på julaften, 24. desember.
Many pupils in the UK wear a school uniform.|Yes|I Norge er det uvanlig.
Pumpkins were used for Halloween in Ireland long before people in America did it.|No|I Irland brukte de neper (<turnips>). I Amerika var gresskar lettere å få tak i.
6 February is a special day in both New Zealand and Sápmi.|Yes|Waitangi Day på New Zealand og samenes nasjonaldag er samme dato.
Everybody in the USA celebrates Christmas.|No|Folk har ulike religioner og tradisjoner. Mange feirer for eksempel hanukka, id eller ingen av delene.
"Boxing Day" is about the sport boxing.|No|Navnet kommer trolig av esker (<boxes>) med gaver til tjenestefolk og fattige.
In Britain, tea can also mean an evening meal.|Yes|I deler av landet sier de <tea> om middagen.
The Māori have their own New Year, called Matariki.|Yes|Matariki er stjernehopen Pleiadene. New Zealand har hatt en egen fridag for det siden 2022.`);
const TRSAM = samtaler(`
@ Liam i Edinburgh spør om 17. mai.
Liam: What do you do on your national day?
You: …
= We walk in a parade, wave flags and eat a lot of ice cream. | We are Norwegian, and we live in Norway. | It is a day in the month of May. || Fortell hva dere **gjør**. Det var det han spurte om.
@ Ava i USA inviterer deg til Thanksgiving.
Ava: Would you like to come to our Thanksgiving dinner?
You: …
= I'd love to! Can I bring anything? | What a strange day. | Do I have to say thanks? || <Can I bring anything?> er en hyggelig ting å spørre om når du er bedt på middag.
@ Vennen din fra London, Bilal, feirer id.
Bilal: Tomorrow is Eid. We're all going to my grandparents' house.
You: …
= Eid Mubarak! What do you usually eat? | But it isn't Christmas! | Why don't you have a normal party? || <Eid Mubarak> er en vanlig hilsen. Et nysgjerrig spørsmål viser respekt.
@ Mia fra Australia forteller om jula.
Mia: On Christmas Day we usually go to the beach.
You: …
= That sounds great! It's cold and dark here in December. | That's wrong. Christmas is in winter. | You should buy some snow. || Når noe er annerledes, er det ikke feil. Fortell gjerne hvordan det er hos deg.
@ Du skal forklare hva brunost er.
Emily: What is that brown thing on your bread?
You: …
= It's a kind of cheese. It tastes a bit like caramel. Would you like to try? | It's brown. Can't you see that? | You wouldn't understand. Can we eat now? || <It's a kind of …> og <It tastes a bit like …> er gode setninger når du skal forklare noe.
@ Ngaire fra New Zealand spør om samene.
Ngaire: Do you know anything about the Sami people?
You: …
= Yes, they are an indigenous people. Their national day is 6 February. | No, and I don't care. Ask someone else. | Yes, they are people from Samoa in the Pacific. || <Indigenous people> betyr urfolk. Samene bor i Norge, Sverige, Finland og Russland.
@ Dere spiser hos Fergus i Skottland, og du får haggis.
Fergus: Have you tried haggis before?
You: …
= No, never. What is it made of? | Yuck! | Is it a dog? || <What is it made of?> betyr «Hva er det laget av?». Haggis lages av innmat fra sau, havre og krydder.
@ Tyler lurer på hvorfor du ikke har skoleuniform.
Tyler: Don't you wear a uniform at school?
You: …
= No, we wear our own clothes. What do you think of your uniform? | No, uniforms are ugly. Why do you wear them? | No, I am not a police officer. Are you? || Svar, og spør tilbake uten å dømme.
`);
const tk = [["Thanksgiving", "🦃"], ["Halloween", "🎃"], ["Bonfire Night", "🎆"], ["St Patrick's Day", "☘️"], ["Pancake Day", "🥞"], ["Diwali", "🪔"], ["Canada Day", "🍁"]];
const HO = {
  hva: (r, n) => { const x = r.av(vindu(HOY, n, 6)); const g = y => /Bonf|Indep|Canada/.test(y.t) ? 1 : /Thanks|Boxing/.test(y.t) ? 2 : y.t; return V(`<What do many people do on ${x.t} in ${x.hvor}?>`, stor(x.hva) + ".", andre(r, HOY.filter(y => g(y) !== g(x)).map(y => stor(y.hva) + "."), stor(x.hva) + "."), [{ t: `<On ${x.t}, many people ${x.hva}.>` }, { t: `<${x.om}>` }], { ...EN, hint: "Se på navnet på dagen. Gir det deg et spor?" }); },
  naar: (r, n) => { const l = r.trekk(vindu(HOY, n, 7), 4); return PA("Koble dagen til datoen eller måneden.", l.map(x => [x.t, x.naar]), l.map(x => ({ t: `<${x.t}> – <${x.naar}>` })), { ...EN, hint: "Begynn med dem du er sikker på." }); },
  hvem: (r, n) => { const x = r.av(vindu(HOY, n, 7)); return V(`<${x.om}>\n\nHvilken dag er det?`, x.t, andre(r, HOY.map(y => y.t), x.t), [{ t: `<${x.t}: ${x.om}>` }, { t: `Feires i <${x.hvor}>, <${x.naar}>.` }], { ...EN, hint: "Se etter årstall, navn eller nøkkelord i teksten." }); },
  sant: (r, n) => { const x = r.av(vindu(TRFAKTA, n, 7)); return V(`<${x[0]}>\n\nEr det riktig?`, x[1] === "Yes" ? "Ja" : "Nei", [x[1] === "Yes" ? "Nei" : "Ja"], x[2], { hint: "Tenk på hvor i verden landet ligger, og hva du har hørt før." }); },
  lik: (r, n) => { const g = [["Vanlig i Norge", ["celebrate the national day on 17 May", "open presents on 24 December", "wear a bunad", "light a bonfire on Midsummer's Eve"]], ["Vanlig i Storbritannia", ["light a bonfire on 5 November", "open presents on 25 December", "wear a school uniform", "pull Christmas crackers"]], ["Vanlig i USA", ["have a turkey dinner in November", "celebrate the national day on 4 July", "eat pumpkin pie at Thanksgiving", "ride in a yellow school bus"]]], k = r.trekk([0, 1, 2], n < 4 ? 2 : 3), l = k.flatMap((i, j) => r.trekk(g[i][1], n < 4 ? 3 : 2).map(t => [t, j])); return SO("Hvor er dette mest vanlig?", k.map(i => g[i][0]), l, [{ t: "Dette er vanlige skikker, men folk gjør det forskjellig i alle land." }, ...k.map((i, j) => ({ t: `**${g[i][0]}:** <${l.filter(x => x[1] === j).map(x => x[0]).join("; ")}>` }))], { ...EN, hint: "Datoene er gode spor." }); },
  fyll: (r, n) => { const x = r.av(vindu(HOY, n, 7)), w = x.naar.split(" ")[0], f = ["on", "in", "at"].filter(y => y !== w); return FY("Hvilken preposisjon passer?", `People celebrate ${x.t} [${w}|${f.join("|")}] ${x.naar.slice(w.length + 1)}.`, [{ t: `<${x.t}> – <${x.naar}>` }, { t: "Dato: <on>. Måned: <in>." }], { hint: "Er det en bestemt dato eller en måned?" }); }
};
ferdighet({
  ...T6, id: "e6-tradisjoner", kap: "Språk og verden", navn: "Traditions and everyday life", ikon: "🎆", om: "Høytider og hverdag i engelskspråklige land og i Norge.",
  forklar: () => [
    { t: "Hver høytid har en historie. Når du kjenner den, skjønner du hvorfor folk gjør som de gjør.", f: tab([["Dag", "Hva folk gjør"], ["🎃 <Halloween>", "kler seg ut"], ["🎆 <Bonfire Night>", "tenner bål"], ["🥞 <Pancake Day>", "spiser pannekaker"]]) },
    { t: "Samme dag kan være ulik i ulike land. <Thanksgiving> er i november i USA, men i oktober i Canada. Lenger nord er innhøstingen ferdig tidligere.", f: tidslinje([[28, "Canada: October", "rod"], [68, "the USA: November", "bla"]], { naa: 98, lapp: "" }) },
    { t: "Når du forteller om noe norsk, må du ofte **forklare** det. Da er disse gode å kunne:", f: linjer([[["It's a kind of", "bla"], "cheese."], [["It tastes a bit like", "gronn"], "caramel."], [["We usually", "oransje"], "eat it on bread."]]) },
    { t: "**Vanlig feil:** Å si «alle i England …». Ingen gjør alt likt. Bruk <many people> eller <most people>.", f: feilrett([["All English people drink tea.", "Many people in England drink tea."]]) }
  ],
  oppgave: grader([[HO.hva, HO.sant, HO.naar, replikk(TRSAM)], [HO.hva, HO.sant, HO.naar, HO.lik, replikk(TRSAM)], [HO.hvem, HO.sant, HO.lik, replikk(TRSAM), HO.fyll, HO.naar], [HO.hvem, HO.lik, HO.sant, replikk(TRSAM), HO.naar], [HO.hvem, HO.lik, HO.naar, HO.sant, replikk(TRSAM)]])
});

/* ---------- Kilder ----------  adresse | tittel | hvem | når | tekst */
const NETT = R(`
museum|Natural history museum|What did dinosaurs eat?|written by the museum's scientists|updated this year|Some dinosaurs ate plants, and others ate meat. We can tell from their teeth.|god|Fagfolk ved et museum har skrevet det, og siden er oppdatert.
blogg|A blog called "Cool Dino Facts!!!"|Dinosaurs could fly to the Moon|nobody has signed it|no date|I read somewhere that T. rex could fly. It's 100% true, trust me!!!|svak|Ingen har skrevet under, det er ingen dato, og forfatteren har bare «lest det et sted».
butikk|A shop that sells vitamins|You need ten vitamin pills every day|written by the shop|updated last week|Children who don't take our pills are always tired. Buy three boxes today!|svak|Butikken tjener penger på at du tror på dette.
helse|The national health service|How much sleep do children need?|written by doctors|updated last month|Most children between 6 and 12 need between 9 and 12 hours of sleep.|god|Leger har skrevet det, og de prøver ikke å selge noe.
avis|A national newspaper|New library opens in York|written by a journalist, with her name|published yesterday|More than 300 people came to the opening on Saturday, the city council says.|god|Journalisten står med navn, og hun forteller hvor tallet kommer fra.
forum|A comment in a game forum|How to get free coins|written by "xX_dragon_Xx"|two years ago|Just send me your password and I'll fix it for you.|svak|Dette er et forsøk på å lure deg. Gi aldri bort passordet ditt.
leksikon|An online encyclopedia|Mount Everest|written by many people, with a list of sources|updated this month|Mount Everest is 8,849 metres high.|god|Teksten har kildeliste, så du kan sjekke opplysningen.
video|A short video with music|This fruit makes you smarter in one day|no name|no date|Scientists are shocked! Share this before they remove it!|svak|Store ord, ingen navn og «del dette!» er klassiske varselsignaler.
fan|A fan page for a football club|Our team is the best in the world|written by a fan called Tom|updated today|Nobody plays better than us. Everyone knows that.|svak|Det er en mening, ikke fakta. En fan er ikke nøytral.
romfart|A space agency|How long does it take to fly to the Moon?|written by the agency|updated this year|The first astronauts who landed there needed a little more than three days to get there.|god|De som har gjort jobben selv, vet hvor lang tid det tar.
gammel|A travel guide from 1998|Prices in London|written by a travel writer|published in 1998|A bus ticket costs less than one pound.|svak|Den var kanskje riktig i 1998, men prisene er for gamle nå.
bakeri|A bakery's own website|When are we open?|written by the bakery|updated this week|We are open from 7 to 4, Monday to Saturday.|god|Ingen vet bedre når bakeriet er åpent, enn bakeriet selv.
`).map(([id, hvor, tit, hvem, naar, tekst, k, h]) => ({ id, hvor, tit, hvem, naar, tekst, k, h }));
const side = x => F.ark(e(`<${x.tekst}>\n\n<${stor(x.hvem)}. ${stor(x.naar)}.>`), { tittel: `{en:${x.tit}}`, farge: "bla" });
const FAKTM = R(`The Thames runs through London.|f\nLondon is the most exciting city in the world.|m\nA blue whale is bigger than an elephant.|f\nWhales are more interesting than elephants.|m\nThe film lasts two hours.|f\nThe film was far too long.|m\nThere are eleven players in a football team.|f\nFootball is a boring sport.|m\nIreland is an island.|f\nIreland has the most beautiful nature in Europe.|m\nWater freezes at zero degrees.|f\nWinter is the best time of the year.|m\nThe book has 240 pages.|f\nEverybody should read this book.|m\nCanberra is the capital of Australia.|f\nIt would be wonderful to live in Australia.|m\nChocolate is made from cocoa beans.|f\nDark chocolate tastes better than milk chocolate.|m\nThe school has 300 pupils.|f\nThe school should have a bigger playground.|m`);
const VKILDE = R(`You want to know when the swimming pool opens tomorrow.|the pool's own website|a book about swimming|a friend who went there two years ago|Bassenget selv vet det best, og siden er oppdatert.
You are writing about how volcanoes work.|a science website made by a university|a film about a volcano monster|an advert for trips to a volcano|Fagfolk ved et universitet forklarer hvordan det virker.
You want to know what children in your class think about homework.|ask the pupils in your class|read a book from 1950|look at a map|Vil du vite hva noen mener, må du spørre dem.
You want to know what it was like to go to school sixty years ago.|interview someone who went to school then|look at the school's website today|ask a five-year-old|En som var der, kan fortelle. Spør gjerne flere.
You want to know if a new game is fun.|read reviews from several players|read only what the maker says|look at the price|De som lager spillet, vil selge det. Flere spillere gir et bedre bilde.
You need the height of the highest mountain in Scotland.|an encyclopedia|a poem about mountains|a comment under a video|Et leksikon har slike fakta, og de er kontrollert.
You read something shocking about an animal, and want to know if it is true.|check if other good sources say the same|share it quickly|count how many likes it has|Står det samme flere steder, uavhengig av hverandre, er sjansen større for at det stemmer.
You want to know what the weather will be like on Saturday.|today's weather forecast|last year's calendar|a painting of the sun|Været endrer seg, så du trenger noe helt nytt.`);
const KSP = R(`Who wrote it?|Hvem har skrevet det?\nWhen was it written?|Når ble det skrevet?\nWhy was it written?|Hvorfor ble det skrevet?\nWhere do the facts come from?|Hvor kommer opplysningene fra?\nDo other sources say the same?|Sier andre kilder det samme?\nIs it a fact or an opinion?|Er det fakta eller en mening?\nIs someone trying to sell me something?|Prøver noen å selge meg noe?`);
const KI = {
  vurder: (r, n) => { const x = r.av(vindu(NETT, n, 6)); return { ...V(`Du finner dette på nettet: <${x.hvor}>. Hva tenker du?`, x.k === "god" ? "Dette virker til å stole på." : "Dette må jeg være skeptisk til.", [x.k === "god" ? "Dette må jeg være skeptisk til." : "Dette virker til å stole på."], [{ t: x.h }, { t: "Sjekk alltid: **hvem**, **når** og **hvorfor**." }], { hint: "Hvem står bak? Når ble det laget? Vil de selge noe?" }), fig: side(x) }; },
  hvorfor: (r, n) => { const x = r.av(vindu(NETT, n, 6)); return { ...V(`<${x.hvor}>. Hva er den beste begrunnelsen for å ${x.k === "god" ? "stole på" : "være skeptisk til"} dette?`, x.h, r.trekk(["Teksten er kort og lett å lese.", "Siden har fine farger.", "Jeg har aldri sett siden før.", "Det står på engelsk.", "Overskriften er spennende."], 2), x.h, { hint: "Farger og lengde sier ingenting om det er sant." }), fig: side(x) }; },
  fakta: (r, n) => { const a = r.trekk(FAKTM.filter(x => x[1] === "f"), 3), b = r.trekk(FAKTM.filter(x => x[1] === "m"), 3); return SO("<Fact or opinion?> Sorter setningene.", ["{en:Fact}", "{en:Opinion}"], [...a.map(x => [x[0], 0]), ...b.map(x => [x[0], 1])], [{ t: "Fakta kan **sjekkes**. En mening kan andre være uenige i." }, { t: `Meninger: <${b.map(x => x[0]).join(" ")}>` }], { ...EN, hint: "Kan du sjekke det i et leksikon? Da er det fakta. Ord som <best>, <boring> og <should> viser en mening." }); },
  velg: (r, n) => { const x = r.av(vindu(VKILDE, n, 6)); return V(`<${x[0]}>\n\nHvilken kilde er best?`, stor(x[1]), [stor(x[2]), stor(x[3])], x[4], { ...EN, hint: "Hvem vet dette best, og er det nytt nok?" }); },
  sporsmal: (r, n) => { const l = r.trekk(KSP, 4); return PA("Gode spørsmål til en kilde. Koble engelsk og norsk.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `<${x[0]}> – ${x[1]}` })), { hint: "Spørreordene avslører mye: <who, when, why, where>." }); },
  tegn: (r, n) => { const x = r.trekk(NETT.filter(y => y.k === "god"), 1)[0], b = r.trekk(NETT.filter(y => y.k === "svak"), 2); return V("Du skal skrive en faktatekst. Hvilken side ville du brukt?", `${x.tit} (${liten(x.hvor)})`, b.map(y => `${y.tit} (${liten(y.hvor)})`), [{ t: x.h }, ...b.map(y => ({ t: `<${y.tit}>: ${y.h}` }))], { ...EN, hint: "Hvem står bak siden, og hva vil de?" }); }
};
ferdighet({
  ...T6, id: "e6-kilder", kap: "Språk og verden", navn: "Can I trust it?", ikon: "🔍", om: "Finn ut hvem som står bak en nettside, og skill fakta fra meninger.",
  forklar: () => [
    { t: "På nettet kan **hvem som helst** skrive hva som helst. Derfor stiller gode lesere tre spørsmål før de stoler på noe.", f: bokser([["Who?", "Hvem har skrevet det? Kan de noe om dette?", "bla"], ["When?", "Når ble det skrevet? Er det gammelt?", "oransje"], ["Why?", "Vil de forklare, selge eller overtale?", "gronn"]]) },
    { t: "Se på denne siden. Ingen navn, ingen dato, store ord og mange utropstegn. Da ringer varselklokka!", f: side(NETT[1]) },
    { t: "En **fact** kan sjekkes. En **opinion** er noe noen mener. Begge deler er lov, men du må vite hva du leser.", f: spalter([["Fact", "bla", ["<The film lasts two hours.>"]], ["Opinion", "oransje", ["<The film was far too long.>"]]]) },
    { t: "**Vanlig feil:** Å tro at noe er sant fordi mange har delt det. Finn heller **én god kilde til** som sier det samme." }
  ],
  oppgave: grader([[KI.vurder, KI.fakta, KI.sporsmal, KI.velg], [KI.vurder, KI.fakta, KI.velg, KI.hvorfor], [KI.hvorfor, KI.fakta, KI.velg, KI.tegn, KI.vurder], [KI.hvorfor, KI.tegn, KI.velg, KI.fakta, KI.vurder], [KI.hvorfor, KI.tegn, KI.velg, KI.fakta]])
});

/* ---------- Riktig ord ----------  norsk ord: engelsk|betydning|setning med […] / … */
const TOB = `
lys: light|lampe, dagslys|Turn off the [light|candle], please. / candle|stearinlys|We lit a [candle|light] on the cake.
gift: poison|noe farlig å svelge|Rat [poison|married] is dangerous for dogs, too. / married|har ektefelle|My uncle is [married|poison] to a nurse.
skatt: treasure|gull og edelstener|The pirates buried the [treasure|tax] on the island. / tax/taxes|penger til staten|Grown-ups pay [tax|treasure] on the money they earn.
stemme: voice|det du snakker med|She has a beautiful singing [voice|vote]. / vote|si hva man velger|You must be eighteen to [vote|voice] in Norway.
blad: leaf|på et tre|A yellow [leaf|magazine] fell from the tree. / magazine|til å lese i|I read a [magazine|leaf] about horses at the dentist's.
får: sheep|dyr med ull|The farmer has fifty [sheep|get]. / get/receive|mottar|I always [get|sheep] a book for my birthday.
lag: team|gruppe som spiller sammen|Our [team|layer] won the cup. / layer|noe som ligger oppå noe annet|A thick [layer|team] of snow covered the car.
regning: bill/check/cheque|noe du skal betale|Could we have the [bill|maths], please? / maths|skolefag|We had [maths|bill] in the first lesson.
tur: trip/tour/journey|reise|We went on a [trip|turn] to Bergen. / turn|når du skal gjøre noe|It's your [turn|trip] to throw the dice.
drage: dragon|dyr i eventyr|The [dragon|kite] breathed fire. / kite|leke du flyr med|It's windy, so let's fly a [kite|dragon].
rett: right|riktig|You were [right|dish] about the weather. / dish|mat som serveres|My favourite [dish|right] is fish soup.
bønner: beans|mat|We had [beans|prayers] on toast. / prayers|ord til en gud|They said their [prayers|beans] before dinner.
kran: tap/faucet|der vannet kommer ut|Drink water from the [tap|crane]. / crane|stor løftemaskin|The [crane|tap] lifted the boat out of the water.
låne: borrow|få låne av noen|Can I [borrow|lend] your pen? / lend|låne ut til noen|Could you [lend|borrow] me your pen?
tid: time|det klokka viser|I don't have much [time|tense] today. / tense|bøying av verb|The past [tense|time] of "go" is "went".
fjær: feather|på en fugl|I found a white [feather|spring] on the beach. / spring|metallspiral|There is a small [spring|feather] inside the pen.
`.trim().split("\n").map(l => { const i = l.indexOf(":"); return { no: l.slice(0, i), b: l.slice(i + 1).split(" / ").map(x => { const [en, bet, s] = x.split("|").length > 3 ? [x.split("|")[0], x.split("|")[1], x.split("|").slice(2).join("|")] : x.split("|"); const alle = en.trim().split("/"); return { en: alle[0], alle, bet, s }; }) }; });
const KOLL = R(`make|a mistake|gjøre en feil\nmake|breakfast|lage frokost\nmake|a phone call|ta en telefon\nmake|friends|få venner\nmake|a plan|legge en plan\nmake|noise|bråke\ndo|your homework|gjøre lekser\ndo|the shopping|handle\ndo|the washing-up|ta oppvasken\ndo|a puzzle|legge puslespill\ndo|your best|gjøre ditt beste\ntake|a photo|ta et bilde\ntake|a shower|ta en dusj\ntake|the bus|ta bussen\nhave|a good time|ha det gøy\nhave|a cold|være forkjølet\nplay|the drums|spille trommer\ntell|the truth|si sannheten\ntell|a joke|fortelle en vits\ntell|a lie|lyve\npay|attention|følge med\nride|a bike|sykle`);
const PROG = R(`Jeg har det bra.|I'm fine.|I have it good.|<I'm fine> er det folk sier. Ord for ord blir det rart på engelsk.
Hva heter du?|What's your name?|What do you hate?|«Heter» og <hate> ligner, men <hate> betyr å hate!
Det er synd at du er syk.|It's a pity that you are ill.|It's a sin that you are ill.|«Synd» kan være <a pity> (så dumt) eller <a sin> (noe galt mot en gud).
Kan du ta av deg skoene?|Can you take off your shoes?|Can you take of you the shoes?|«Ta av seg» er <take off>.
Jeg har lyst på is.|I'd like some ice cream.|I have light on ice.|«Lyst» er ikke <light> her. «Å ha lyst på» er <would like>.
Han har rett.|He is right.|He has a dish.|«Å ha rett» heter <to be right>.
Jeg gleder meg til ferien.|I'm looking forward to the holidays.|I am happy me to the holidays.|<Look forward to> er et fast uttrykk.
Hun går i sjette klasse.|She is in sixth grade.|She walks in sixth class.|«Å gå i» en klasse er <to be in>. I England teller de fra <Year 1>, så sjette klasse svarer omtrent til <Year 7>.
Lykke til!|Good luck!|Happiness to!|Faste uttrykk kan ikke oversettes ord for ord.
Det er min tur.|It's my turn.|It's my trip.|«Tur» er <turn> når det er du som skal gjøre noe, og <trip> når du reiser.
Vi rekker bussen.|We'll catch the bus.|We reach out the bus.|Å rekke bussen er <catch the bus>. Å miste den er <miss the bus>.
Kan jeg få vite hvorfor?|Can I ask why?|Can I get white why?|Et program kan velge feil ord når det tar ett og ett. Se på hele setningen.`);
const OB6 = {
  velg: (r, n) => { const o = r.av(vindu(TOB, n)), x = r.av(o.b); return FY(`Ordet «${o.no}» har flere oversettelser. Hvilken passer her?`, x.s, [{ t: `«${stor(o.no)}» som i «${x.bet}» heter <${x.en}>.` }, { t: `«${stor(o.no)}» som i «${o.b.find(y => y !== x).bet}» heter <${o.b.find(y => y !== x).en}>.` }], { hint: "Hva handler setningen om? Slå gjerne opp begge ordene i hodet." }); },
  bet: (r, n) => { const o = r.av(vindu(TOB, n)), x = r.av(o.b), y = o.b.find(z => z !== x); return { ...V(`Du slår opp «${o.no}». Hvilket ord skal du bruke når du mener «${x.bet}»?`, x.en, [y.en], [{ t: `<${x.en}> = ${o.no} (${x.bet}). <${y.en}> = ${o.no} (${y.bet}).` }], { ...EN, hint: "Les forklaringen i parentes i ordboka. Den er der for å hjelpe deg." }), fig: F.ark(r.bland(o.b).map((z, i) => `${i + 1}. {en:${z.en}} (${z.bet})`).join("\n"), { tittel: o.no, farge: "gronn" }) }; },
  koll: (r, n) => { const x = r.av(vindu(KOLL, n)), f = ["make", "do", "take", "have", "tell", "play"].filter(v => v !== x[0] && !(x[1] === "a phone call" && v === "take") && !(x[1] === "breakfast" && v === "have") && !(x[1] === "a shower" && v === "have") && !(x[1] === "a plan" && v === "have") && !(x[1] === "friends" && v === "have") && !(x[1] === "a puzzle") && !(x[1] === "a photo" && v === "have") && !(x[1] === "a joke" && v === "make") && !(x[1] === "a bike")), g = f.length > 1 ? r.trekk(f, 2) : ["say", "go"]; return FY(`Hvilket verb hører sammen med uttrykket? («${x[2]}»)`, `[${x[0]}|${g.join("|")}] ${x[1]}`, [{ t: `<${x[0]} ${x[1]}> = ${x[2]}.` }, { t: "Slike faste par må læres sammen. Slår du opp substantivet i en god ordbok, står verbet i eksemplene." }], { hint: "Si uttrykket høyt. Hva har du hørt før?" }); },
  kollPar: (r, n) => { const f = r.bland([...new Set(KOLL.map(x => x[0]))]).filter(v => v !== "have").slice(0, 4), l = f.map(v => r.av(KOLL.filter(x => x[0] === v && !["a phone call", "breakfast", "a puzzle", "a joke", "a plan", "friends", "the bus"].includes(x[1])))); return PA("Hvilke ord hører sammen?", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `<${x[0]} ${x[1]}> = ${x[2]}` })), { ...EN, hint: "Prøv dem høyt etter hverandre." }); },
  prog: (r, n) => { const x = r.av(vindu(PROG, n, 7)); return V(`Hvordan sier du «${x[0]}» på engelsk?`, x[1], [x[2]], [{ t: x[3] }, { t: "Oversettelsesprogrammer er mye bedre enn før, men les alltid gjennom og sjekk om det gir mening." }], { ...EN, hint: "Oversett **meningen**, ikke ett og ett ord." }); },
  sett: (r, n) => { const o = r.av(vindu(TOB, n)), x = r.av(o.b), s = x.s.replace(/\[([^|]+)\|[^\]]+\]/, "____"); return TE(`Skriv ordet som mangler. Det betyr «${o.no}».\n\n<${s}>`, x.alle, [{ t: `<${s.replace("____", x.en)}>` }, { t: `Ikke <${o.b.find(y => y !== x).en}>, for det betyr «${o.no}» som i «${o.b.find(y => y !== x).bet}».` }], { ...EN, hint: `Tenk på «${x.bet}». Ordet begynner på **${x.en[0]}** og har ${x.en.length} bokstaver.` }); }
};
ferdighet({
  ...T6, id: "e6-ordbok", kap: "Språk og verden", navn: "The right word", ikon: "📚", om: "Velg riktig oversettelse, og bruk ordbok og oversettelsesprogram med hodet.",
  forklar: () => [
    { t: "Ett norsk ord kan ha flere engelske. Ordboka viser alle, men det er **du** som må velge.", f: F.ark("1. {en:light} (lampe, dagslys)\n2. {en:candle} (stearinlys)", { tittel: "lys", farge: "gronn" }) },
    { t: "Slik velger du: Les forklaringen i parentes, og prøv ordet i setningen din. Er du usikker, så slå opp **motsatt vei**, fra engelsk til norsk.", f: bokser([["1", "Slå opp det norske ordet", "bla"], ["2", "Velg etter meningen i setningen", "oransje"], ["3", "Sjekk ved å slå opp det engelske ordet", "gronn"]]) },
    { t: "Noen ord hører sammen i **faste par**. På norsk «gjør» vi både lekser og feil, men på engelsk skilles det.", f: linjer([[["do", "bla"], "your homework"], [["make", "rod"], "a mistake"], [["take", "gronn"], "a photo"]]) },
    { t: "**Vanlig feil:** Å oversette ord for ord. «Lykke til» blir ikke <Happiness to>. Oversett meningen: <Good luck!>" }
  ],
  oppgave: grader([[OB6.velg, OB6.bet, OB6.koll, OB6.prog], [OB6.velg, OB6.bet, OB6.koll, OB6.prog], [OB6.velg, OB6.sett, OB6.koll, OB6.prog, OB6.kollPar], [OB6.sett, OB6.velg, OB6.kollPar, OB6.koll, OB6.prog], [OB6.sett, OB6.koll, OB6.sett, OB6.kollPar]]),
  rask: (r, n) => { const x = r.av(KOLL.filter(y => ["a mistake", "noise", "your homework", "your best", "the truth", "a lie", "the bus", "a good time", "the drums", "the shopping", "the washing-up"].includes(y[1]))); return { q: `<… ${x[1]}>`, svar: x[0], feil: r.trekk(["make", "do", "take", "have", "tell", "play"].filter(v => v !== x[0]), 2) }; }
});
}
