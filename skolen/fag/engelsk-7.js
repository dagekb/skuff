/* Stjernereisen: engelsk, 7. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-7.js. */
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
// «I have lost» kan også skrives «I've lost»
const ha = l => l.map(s => s.replace(/ (?='(?:ve|s|re|m) )/g, "")).flatMap(s => [s, s.replace(/\b(I|you|we|they) have (?=(?:\w+(?:ed|en|wn|ght)|lost|found|made|done|had|drunk)\b)/gi, "$1've ")]).filter((x, i, m) => m.indexOf(x) === i);
const B = {   // lager oppgaver av en setningsbank l
  fyll: (l, sp = "Velg det som passer.") => (r, n) => { const x = r.av(vindu(l, n)); return FY(sp, x.s, vis(x), { hint: x.hint, hvis: Object.fromEntries(feilene(x.s).map(f => [f, `Les setningen en gang til med <${f}>. ${x.regel}`])) }); },
  fylle: (l, k = 2, sp = "Fyll ut alle hullene.") => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(sp, v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` }))); },
  velg: (l, sp = "Hvilken setning er riktig?") => (r, n) => { const x = r.av(vindu(l, n)); return V(sp, hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...EN, hint: x.hint }); },
  rett: (l, sp = "Det er én feil i setningen. Skriv den riktig.") => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(rettbare(x)); return TE(sp, ha([hel(x.s), ...x.og.map(o => o[0] === "=" ? o.slice(1) : medFeil(x.s, o))]), [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...vis(x)], { ...EN, start: medFeil(x.s, f), hint: x.hint }); },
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

/* ============================================================ 7. TRINN ============================================================ */
const T7 = { trinn: 7 };
/* ---------- Miljø og klima ---------- */
const MILJO = bank(`
We must [reduce|less|small] the amount of plastic we use.|verb||cut/lower/limit/decrease
There is too much [rubbish|rubbishes|a rubbish] on the beach.|utall
We should [turn off|close|shut up] the lights when we leave the room.|av||switch off/turn out/put out
[Throw|Cast|Put out] the paper in the recycling bin, please.|kast||Put
The ice is [melting|smelting|melted now] faster than before.|smelt||now melting/=The ice melts faster than before./=The ice is melting faster now than before.
It is getting [warmer|warmier|more warm] every year.|grad
[The environment|The ambient|The milieu] needs our help.|miljo
We should take [care of|care about to|care on] the animals.|care
Many people [cycle|go bike|drive bicycle] to work instead of driving.|sykle||bike/go by bike/ride a bike/ride their bikes/ride bikes/ride a bicycle/go by bicycle
Plastic is bad [for|to|at] the animals in the sea.|for
We can save water [by|with|of] taking shorter showers.|by
These birds are in danger [of dying out|to die out|for die out].|of
Solar panels make electricity [from|of the|by] sunlight.|from||out of
Planting trees [makes|make|are making] a difference.|ing||is making/can make/will make
`, { verb: "Du trenger et verb etter <must>: <reduce>.", utall: "<Rubbish> kan ikke telles: aldri <a> foran, og aldri -s.", av: "Lys og maskiner: <turn on> og <turn off>. Dører: <open> og <close>.", kast: "Å kaste noe er <throw (away)>. <Cast> brukes nesten bare om fiskesnører og trylleformler.", smelt: "Is som smelter, er <melting>. <Smelt> er å smelte metall.", grad: "<Warm> er kort: <warm – warmer>.", miljo: "Miljøet i naturen er <the environment>.", care: "Å ta vare på er <take care of>.", sykle: "Å sykle er <cycle> eller <ride a bike>. En sykkel kjører man ikke.", for: "<Bad for> = skadelig for.", by: "<By> + -ing forteller **hvordan**: <by taking shorter showers>.", of: "<In danger of> + -ing.", from: "<Make something from> …: laget av.", ing: "«Å plante trær» er én ting her, så verbet får s: <planting trees makes …>." }, "Oversett meningen, ikke ord for ord.");
gloser({
  ...T7, id: "e7-miljo", kap: "Ord for det store og viktige", navn: "Our planet", ikon: "🌍", om: "Klima, natur i fare og hva folk gjør med det.",
  forklar: () => [
    { t: "Tre ord som alle begynner på <re->: <reduce> (bruk mindre), <reuse> (bruk igjen) og <recycle> (gjenvinn). Rekkefølgen er viktig: Det beste er å bruke mindre.", f: bokser([["1. Reduce", "Trenger jeg det egentlig?", "gronn"], ["2. Reuse", "Kan det brukes en gang til?", "bla"], ["3. Recycle", "Kan det bli til noe nytt?", "oransje"]]) },
    { t: "Vær og klima er ikke det samme. <Weather> er det du ser ut av vinduet i dag. <Climate> er hvordan været pleier å være over mange år.", f: spalter([["weather", "bla", ["<It's raining today.>"]], ["climate", "gronn", ["<Winters are wetter than before.>"]]]) },
    { t: "Vil du si **hvordan** man kan hjelpe, er <by> + <-ing> nyttig.", f: linjer([["We can save energy", ["by turning off", "gronn", "ved å slå av"], "the lights."]]) },
    { t: "**Vanlig feil:** <Close the light>. Dører lukkes, men lys slås av.", f: feilrett([["Close the light, please.", "Turn off the light, please."]]) }
  ]
}, `
environment|miljø|We must look after the [environment|forecast|headline].|the air, water and land around us
climate|klima|The [climate|clothes|cinema] in the desert is hot and dry.|what the weather is usually like in a place|🌡️
rubbish/trash/garbage/litter|søppel|Please put your [rubbish|energy|climate] in the bin.|things you throw away|🗑️
plastic|plast|The bottle is made of [plastic|weather|smoke].|a light material used for bags and bottles|🧴
recycle|å gjenvinne|We [recycle|melt|flood] old newspapers and make new paper.|to use old things to make something new|♻️
energy|energi|The wind gives us clean [energy|rubbish|seeds].|the power that makes machines work|⚡
earthquake|jordskjelv|The [earthquake|climate|drought] shook all the houses in the town.|when the ground shakes
volcano|vulkan|Hot stone and smoke came out of the [volcano|glacier|forest].|a mountain that can send out hot, melted rock|🌋
pollution|forurensning|Cars cause a lot of air [pollution|protection|population] in big cities.|dirt in the air, water or soil
protect|å beskytte|There are laws that [protect|destroy|pollute] rare animals.|to keep someone or something safe
species|art (dyr eller plante)|The blue whale is the largest [species|space|spice] on Earth.|a kind of animal or plant
flood|flom|After a week of rain, there was a [flood|drought|desert], and water came into the houses.|when a lot of water covers dry land|🌊
drought|tørke|It hasn't rained for a year. The [drought|flood|storm] has killed the plants.|a long time without rain
glacier|isbre|The [glacier|volcano|desert] is made of snow that has slowly turned into ice.|a huge river of ice that moves very slowly
solar panel|solcellepanel|The [solar panel|coal|engine] on the roof makes electricity from sunlight.|a thing that turns sunlight into electricity
endangered|truet (av utryddelse)|There are only a few hundred of these tigers left. They are [endangered|common|dangerous].|in danger of disappearing for ever
extinct|utdødd|The dodo is [extinct|endangered|alive]. The last one died more than three hundred years ago.|no longer living anywhere
melt|å smelte|The ice will [melt|freeze|burn] when the sun comes out.|to change from ice to water
waste|å sløse med|Don't [waste|save|taste] water. Turn off the tap!|to use more than you need
coal|kull|People used to burn [coal|cool|call] to heat their houses.|a black stone that can burn
habitat|leveområde|When we cut down the forest, many animals lose their [habitat|habit|holiday].|the place where an animal or plant lives naturally
renewable|fornybar|Wind and sun are [renewable|endangered|extinct]. They never run out.|something that will not be used up
greenhouse gas|drivhusgass|Carbon dioxide is a [greenhouse gas|solar panel|fossil bone] that keeps the heat near the Earth.|a gas that keeps heat near the Earth
sustainable|bærekraftig|We must find a more [sustainable|terrible|expensive] way to live, so that there is something left for our grandchildren.|good for the Earth for a long time
`, `
Naturkatastrofer|earthquake, flood, drought, hurricane
Ting som er bra for miljøet|recycling, solar panels, cycling, planting trees
Ting som skader miljøet|pollution, plastic waste, burning coal, oil spills
`, [B.fyll(MILJO), B.velg(MILJO), B.rett(MILJO)]);

/* ---------- Jobb og framtid ---------- */
const JOBB = bank(`
My mum works [as|like|at] a nurse.|as
She is [a|an|the one] carpenter.|a
He wants to become [an|a|one] engineer.|an
What do you [do|work|job]? – I'm a baker.|do||do for a living
She [earns|deserves|wins] thirty pounds an hour in her new job.|tjen||makes/gets
He has a [part-time|half-time's|part-times] job in a shop.|del||half-time
Dad is [at work|on work|at job] now.|atw
I'm going to [apply for|search on|ask on] the job.|sok
She works [for|to|by] a big company.|for||in/at
They work [from|between|at] nine to five.|fra||=They work between nine and five.
My aunt is in charge [of|for|over] ten people.|charge
He is [responsible for|responsible of|answerable on] the keys.|ansv
I'd like to work [with|by|on] animals.|with
Our neighbour is out [of|from|for] work.|out
She has worked there [for|in|since] ten years.|perf
`, { as: "Yrket ditt: <work as a nurse>. <Like a nurse> betyr «på samme måte som en sykepleier».", a: "Yrker har alltid <a> eller <an> på engelsk: <She is a carpenter>. På norsk: «Hun er snekker».", an: "<Engineer> begynner med vokallyd: <an engineer>.", do: "«Hva jobber du med?» heter <What do you do?>.", tjen: "Å tjene penger er <earn>. Å fortjene er <deserve>.", del: "Deltidsjobb: <a part-time job>. Heltid: <full-time>.", atw: "På jobb: <at work>.", sok: "Å søke på en jobb er <apply for>.", for: "<Work for> et firma eller en person.", fra: "<From nine to five> = fra ni til fem.", charge: "<In charge of> = har ansvaret for, er leder for.", ansv: "<Responsible for> = ansvarlig for.", with: "<Work with> dyr, barn, datamaskiner.", out: "<Out of work> = arbeidsløs.", perf: "Hvor lenge: <for ten years>. <Since> brukes med et tidspunkt: <since 2015>." }, "Tenk på hele uttrykket, ikke ett og ett ord.");
gloser({
  ...T7, id: "e7-jobb", kap: "Ord for det store og viktige", navn: "Jobs and dreams", ikon: "🛠️", om: "Yrker, penger og det du kanskje vil bli.",
  forklar: () => [
    { t: "På norsk sier vi «Hun er snekker». På engelsk må <a> eller <an> være med: <She is a carpenter>.", f: linjer([["She is", ["a", "rod", "må med!"], "carpenter."], ["He is", ["an", "rod", "vokallyd"], "engineer."]]) },
    { t: "Mange yrker lages av verbet og <-er>, <-or> eller <-ist>.", f: tab([["Verb eller fag", "Yrke"], ["<drive>", "<driver>"], ["<act>", "<actor>"], ["<science>", "<scientist>"], ["<art>", "<artist>"]]) },
    { t: "Bruk navn på yrker som passer for alle: <firefighter> i stedet for <fireman>, og <police officer> i stedet for <policeman>.", f: spalter([["Før", "rod", ["<fireman>", "<policeman>"]], ["Nå", "gronn", ["<firefighter>", "<police officer>"]]]) },
    { t: "**Vanlig feil:** <What do you work with?> Folk forstår deg, men det vanlige spørsmålet er kortere.", f: feilrett([["What do you work with?", "What do you do?"]]) }
  ]
}, `
nurse|sykepleier|The [nurse|baker|pilot] at the hospital gave me my medicine.|someone who takes care of ill people|🧑‍⚕️
baker|baker|The [baker|vet|judge] gets up at three to make bread.|someone who makes bread and cakes|🥖
farmer|bonde|The [farmer|cook|pilot] has fifty cows.|someone who grows food or keeps animals|🧑‍🌾
firefighter/fireman/firewoman|brannkonstabel|The [firefighter|hairdresser|lawyer] carried the cat out of the burning house.|someone who puts out fires|🧑‍🚒
vet/veterinarian/animal doctor|dyrlege|Our dog is ill, so we must take her to the [vet|baker|teacher].|a doctor for animals
carpenter|snekker|The [carpenter|singer|nurse] built us a new staircase.|someone who makes things of wood|🪚
hairdresser/hairstylist/barber|frisør|The [hairdresser|plumber|farmer] cut my hair too short.|someone who cuts people's hair|💇
scientist/researcher|forsker|The [scientist|waiter|driver] looked at the blood through a microscope.|someone who studies how things in the world work|🧑‍🔬
plumber|rørlegger|Water is running from the sink! Call a [plumber|vet|baker]!|someone who repairs water pipes
electrician|elektriker|An [electrician|author|artist] put in new lights in the kitchen.|someone who works with electricity
engineer|ingeniør|An [engineer|actor|author] planned the new bridge.|someone who plans machines, roads or bridges
lawyer/attorney/solicitor|advokat|She is a [lawyer|carpenter|nurse] and helps people in court.|someone who knows the law and helps people with it
customer/client|kunde|The [customer|boss|judge] wanted to buy a pair of boots.|someone who buys things in a shop
boss/manager/chief|sjef|My [boss|customer|pupil] decides when I can go home from work.|the person who decides at work
earn/make|å tjene (penger)|How much do you [earn|learn|spend] when you walk the neighbour's dog?|to get money for your work
skill|ferdighet|Listening is an important [skill|skull|skirt] in many jobs.|something you have learned to do well
colleague/co-worker/workmate|kollega|I have lunch with a [colleague|customer|stranger] from my office every day.|someone you work with
experience|erfaring|She has twenty years of [experience|expense|exercise] as a pilot, so she stays calm.|what you have learned by doing something
interview|intervju|I was nervous before the job [interview|receipt|holiday].|a meeting where someone asks you questions
volunteer|frivillig|He is a [volunteer|customer|boss] at the food bank, so he doesn't get any money.|someone who works without getting paid
wage/pay/salary/wages|lønn|The [wage|wave|cage] is low, but I love the job.|the money you get for a job
education|utdanning|You need a long [education|vacation|station] to become a doctor.|what you learn at school and university
employ/hire|å ansette|The factory is going to [employ|enjoy|explore] fifty new people.|to give someone a job
retire|å gå av med pensjon|Grandpa wants to [retire|return|repair] when he is sixty-seven.|to stop working when you get old
`, `
Yrker med dyr eller planter|vet, farmer, gardener, forester
Yrker på en byggeplass|carpenter, plumber, electrician, bricklayer
Yrker på et sykehus|nurse, doctor, surgeon, midwife
`, [B.fyll(JOBB), B.velg(JOBB), B.rett(JOBB)]);

/* ---------- Nyheter og samfunn ---------- */
const NYHET = bank(`
The news [is|are|were] on at seven.|news||was
I read it [in|on|at] the newspaper.|in
I heard it [on|in|at] the radio.|on
[According to|After|Follow] the police, nobody was hurt.|acc
The police [are|is|be] looking for a blue car.|police||were
Three people were [injured|damaged|broken] in the accident.|hurt||hurt
The storm [damaged|injured|hurt up] many houses.|dam||destroyed
In a democracy, people can [vote|voice|choose up] in elections.|vote
I [agree|am agree|agreed am] with you.|agree
In [my opinion|my meaning|me opinion], the law is unfair.|men
They want to [raise|rise|rice] money for the hospital.|raise||collect
Two people were [rescued|saved up|safed] from the river.|resc||saved
It [says|stands|writes] in the paper that the bridge will close.|says||=The paper says that the bridge will close./=It says in the newspaper that the bridge will close.
The journalist asked [the minister a question|a question the minister|to the minister question].|ord
`, { news: "<News> ser ut som flertall, men er entall: <The news is …>.", in: "I avisa: <in the newspaper>.", on: "På radio, tv og nettet: <on>.", acc: "«Ifølge» er <according to>.", police: "<The police> er alltid flertall på engelsk: <the police are …>.", hurt: "Folk blir <injured> eller <hurt>. Ting blir <damaged>.", dam: "Ting blir <damaged>. Folk blir <injured>.", vote: "Å stemme ved valg er <vote>.", agree: "<Agree> er et verb: <I agree>, ikke «I am agree».", men: "«Etter min mening» er <in my opinion>. <Meaning> er hva et ord betyr.", raise: "<Raise money> = samle inn penger. <Rise> = stige av seg selv: <The sun rises>.", resc: "Å redde noen ut av fare er <rescue>.", says: "«Det står i avisa» er <It says in the paper>.", ord: "<Ask> + hvem + hva: <ask the minister a question>." }, "Tenk på om det handler om folk eller ting, entall eller flertall.");
gloser({
  ...T7, id: "e7-nyheter", kap: "Ord for det store og viktige", navn: "In the news", ikon: "📰", om: "Overskrifter, valg, redninger og rekorder.",
  forklar: () => [
    { t: "En nyhet svarer på seks spørsmål. Finner du dem, har du fått med deg det viktigste.", f: tab([["Spørsmål", "Eksempel"], ["<Who? What?>", "<A girl found a coin>"], ["<Where? When?>", "<on a beach yesterday>"], ["<Why? How?>", "<She was looking for shells>"]]) },
    { t: "Overskrifter er korte. Små ord som <the> og <is> sløyfes, og det som har skjedd, står ofte i **nåtid**.", f: tab([["Overskrift", "Det betyr"], ["<Boy finds gold ring>", "<A boy has found a gold ring.>"], ["<Bridge to close in May>", "<The bridge will close in May.>"]]) },
    { t: "Mennesker blir <injured>, men ting blir <damaged>.", f: spalter([["injured", "rod", ["<two people>", "<a dog>"]], ["damaged", "oransje", ["<the car>", "<the roof>"]]]) },
    { t: "**Vanlig feil:** <News> ser ut som flertall, men er entall. <The police> er omvendt: alltid flertall!", f: feilrett([["The news are good.", "The news is good."], ["The police is here.", "The police are here."]]) }
  ]
}, `
newspaper/paper|avis|Grandpa reads the [newspaper|weather|rescue] every morning.|paper with news that comes out every day|📰
headline|overskrift|The [headline|handbag|witness] was in big, black letters at the top of the page.|the title of a news story
weather forecast/forecast|værmelding|The [weather forecast|headline|law] says that it will snow tomorrow.|it tells you what the weather will be like|🌦️
law|lov|There is a [law|low|lawn] against driving too fast.|a rule for everyone in a country|⚖️
vote|å stemme|In Norway, you can [vote|sleep|travel] in a national election from the year you turn eighteen.|to choose someone in an election|🗳️
police officer/policeman/policewoman|politibetjent|The [police officer|headline|witness stand] stopped the car and asked to see my dad's driving licence.|someone who works for the police|👮
rescue/save|å redde|The helicopter flew out to [rescue|refuse|repeat] the two climbers.|to help someone out of danger|🚁
record|rekord|She ran faster than anyone before her and set a new world [record|reward|receipt].|the best result ever|🏅
election|valg|The party won the [election|direction|collection], and now they will run the country.|when people vote for who will decide
government|regjering|The [government|garden|apartment] has decided to build a new hospital.|the group of people who run a country
prime minister|statsminister|The [prime minister|witness|reporter] is the leader of the government in Norway and in the UK.|the leader of the government
witness|vitne|A [witness|thief|headline] saw the accident and called the police.|someone who saw what happened
injured/hurt|skadet (om folk)|Two people were [injured|elected|painted] when the car hit the tree.|having a wound or a broken bone
survive|å overleve|All the passengers managed to [survive|surprise|serve] the crash.|to stay alive after something dangerous
opinion|mening|Everybody has the right to their own [opinion|union|onion].|what you think about something
discover|å oppdage|Scientists hope to [discover|cover|recover] life on other planets.|to find something nobody knew about
citizen|borger|He was born in Kenya, but now he is a Norwegian [citizen|city|season].|someone who belongs to a country
human rights|menneskerettigheter|Freedom of speech is one of the [human rights|road signs|tax laws].|things every person in the world should have
refugee|flyktning|She came here as a [refugee|refund|receipt], because there was war in her country.|someone who had to leave their country because of danger
peace|fred|After ten years of war, there was finally [peace|piece|noise].|when there is no war|🕊️
demonstration/protest/march|demonstrasjon|Hundreds of people walked through the streets in a [demonstration|decoration|definition] against the new road.|when many people walk together to show what they think
according to|ifølge|[According to|Because of|Instead of] the newspaper, more than 500 people came.|as someone says or writes
raise money/collect money|å samle inn penger|We sold cakes to [raise money|save time|waste money] for the animal hospital.|to get many people to give money to something
reliable/trustworthy|pålitelig|I trust her, because she is always [reliable|careless|late].|you can trust it or them
`, `
Folk som bestemmer|president, prime minister, minister, mayor
Ulykker og redning|crash, ambulance, injured, rescue
Medier|newspaper, radio, headline, website
`, [B.fyll(NYHET), B.velg(NYHET), B.rett(NYHET)]);

/* ---------- Uttrykk ---------- */
// uttrykk | betyr | det ordene sier | setning med […]
const IDI = R(`
It's raining cats and dogs.|Det bøtter ned.|Det regner katter og hunder.|Take an umbrella! It's raining [cats and dogs|fish and chips|cups and plates].
It's a piece of cake.|Det er kjempelett.|Det er et stykke kake.|The test was a piece of [cake|bread|cheese]. I finished in ten minutes.
Break a leg!|Lykke til!|Brekk et bein!|You're going on stage now. Break a [leg|chair|promise]!
I'm all ears.|Jeg lytter spent.|Jeg er bare ører.|Tell me what happened! I'm all [ears|hands|toes].
It costs an arm and a leg.|Det er kjempedyrt.|Det koster en arm og et bein.|That bike costs an arm and a [leg|head|bag].
Hold your horses!|Vent litt!|Hold hestene dine!|Hold your [horses|cows|keys]! We haven't finished yet.
I've got butterflies in my stomach.|Jeg er nervøs.|Jeg har sommerfugler i magen.|The concert starts in five minutes. I've got [butterflies|worms|mice] in my stomach.
Better late than never.|Bedre sent enn aldri.|Bedre sent enn aldri.|You're here at last! Better [late|early|slow] than never.
Once in a blue moon.|Svært sjelden.|En gang i en blå måne.|We eat out once in a blue [moon|sky|house], maybe every second year.
Let the cat out of the bag.|Røpe en hemmelighet.|Slippe katten ut av sekken.|It was a secret, but Tom let the [cat|dog|fish] out of the bag.
Under the weather.|Ikke helt frisk.|Under været.|I'm staying at home. I feel a bit under the [weather|bed|clouds].
Kill two birds with one stone.|Slå to fluer i en smekk.|Drepe to fugler med én stein.|If we cycle there, we kill two [birds|flies|cats] with one stone: we save money and get some exercise.
When pigs fly.|Det kommer aldri til å skje.|Når griser flyr.|My brother will clean his room when [pigs|birds|planes] fly.
Get up on the wrong side of the bed.|Være sur fra morgenen av.|Stå opp på feil side av senga.|You're so grumpy! Did you get up on the wrong side of the [bed|road|table]?
The ball is in your court.|Nå er det din tur til å bestemme.|Ballen er på din banehalvdel.|I've said what I think. Now the ball is in your [court|pocket|garden].
Don't judge a book by its cover.|Ikke døm noen etter utseendet.|Ikke døm en bok etter omslaget.|He looks strict, but he is really funny. Don't judge a [book|film|person] by its cover.
`);
const FRV = bank(`
Please [turn off|turn on|turn up] the TV. I'm trying to sleep.|skru||switch off/turn down
Can you [turn up|turn off|turn away] the music? I can't hear it.|skru
I [get up|get on|get over] at seven every day.|get
We have run [out of|away from|over] milk. Can you buy some?|run
[Look for|Look after|Look at] your keys in the kitchen. Maybe they are there.|look
I [look after|look for|look like] my little sister when Mum is at work.|look||take care of
You [look like|look for|look after] your grandmother. You have the same eyes!|look
Don't [give up|give in to|give away]! You're almost there.|give||give in
Take your shoes [off|on|out] before you come in.|take
The plane takes [off|on|up] at noon.|take
[Put on|Put off|Put away] your jacket. It's cold outside.|put
We had to put [off|on|up] the match because of the snow. We'll play next week instead.|put||back
My car broke [down|up|off] on the motorway.|break
She grew [up|down|over] in a small town.|grow
Hurry [up|at|under]! The bus is leaving.|hurry
I came [across|after|under] an old photo in the attic.|come||upon/=I found an old photo in the attic.
I'm looking forward [to|for|at] the summer.|fwd
Let's find [out|up|off] what happened.|find
How do you get [along|away|over] with your new neighbours? – Very well!|get||on
`, { skru: "<Turn on/off> = skru på/av. <Turn up/down> = skru opp/ned lyden.", get: "<Get up> = stå opp. <Get along with> = komme godt overens med.", run: "<Run out of> = gå tom for.", look: "<Look for> = lete etter. <Look after> = passe på. <Look like> = ligne på.", give: "<Give up> = gi opp.", take: "<Take off> = ta av seg klær, eller lette (om fly).", put: "<Put on> = ta på seg. <Put off> = utsette. <Put away> = rydde bort.", break: "<Break down> = slutte å virke, få motorstopp.", grow: "<Grow up> = vokse opp.", hurry: "<Hurry up> = skynd deg.", come: "<Come across> = finne noe tilfeldig.", fwd: "<Look forward to> = glede seg til.", find: "<Find out> = finne ut." }, "Det lille ordet etter verbet bytter hele meningen. Hva handler setningen om?");
const PV = R(`give up|gi opp\nlook after|passe på\nlook for|lete etter\nturn off|skru av\nget up|stå opp\nfind out|finne ut\nput off|utsette\nput on|ta på seg\nrun out of|gå tom for\ntake off|ta av seg\ngrow up|vokse opp\nbreak down|slutte å virke\nhurry up|skynde seg\ncome across|finne tilfeldig\nlook like|ligne på\nget along with|komme godt overens med`);
const NORI = R(`Å være midt i smørøyet|in the middle of the butter eye|et godt og heldig sted|to be in the best place\nÅ svelge en kamel|swallow a camel|godta noe man ikke liker|to accept something you don't like\nDet er helt Texas!|It's completely Texas!|det er vilt og kaotisk|It's totally wild!\nÅ ha en høne å plukke med noen|have a hen to pluck with someone|ha noe å snakke alvorlig med noen om|to have something serious to talk about with someone\nÅ snakke rett fra levra|speak straight from the liver|si det man mener, rett ut|to say exactly what you think\nÅ kjøpe katta i sekken|buy the cat in the sack|kjøpe noe uten å ha sett det|to buy something without looking at it first\nÅ være på bærtur|be on a berry trip|ta helt feil|to be completely wrong\nÅ ha is i magen|have ice in your stomach|holde seg rolig og vente|to stay calm and wait`);
const UK = {
  bety: (r, n) => { const x = r.av(vindu(IDI, n)); return V(`Hva mener vi når vi sier <${x[0]}>`.replace(/([.!])>$/, ">$1").replace(/>[.!]$/, ">?"), x[1], [...(x[2] === x[1] ? [] : [x[2]]), ...andre(r, IDI.map(y => y[1]), x[1], 2)], [{ t: `<${x[0]}> = ${x[1]}` }, ...(x[2] === x[1] ? [{ t: "Dette uttrykket er helt likt på norsk." }] : [{ t: `Ord for ord: «${x[2]}» Slike uttrykk kan ikke oversettes ord for ord.` }])], { hint: "Det er ikke det ordene sier. Hva passer det å si i en vanlig samtale?" }); },
  fyll: (r, n) => { const x = r.av(vindu(IDI, n)); return FY("Fullfør uttrykket.", x[3], [{ t: `<${x[0]}> = ${x[1]}` }], { hint: `Det skal bety: «${x[1]}»` }); },
  par: (r, n) => { const l = r.trekk(vindu(IDI, n), 4); return PA("Koble uttrykket til det det betyr.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `<${x[0]}> = ${x[1]}` })), { hint: "Tenk på hvilket bilde uttrykket lager." }); },
  pvPar: (r, n) => { const l = r.trekk(vindu(PV, n), 4); return PA("Koble verbet til betydningen.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `<${x[0]}> = ${x[1]}` })), { hint: "Lag en kort setning med hvert verb." }); },
  pvV: (r, n) => { const x = r.av(vindu(PV, n)); return V(`Hva betyr <${x[0]}>?`, x[1], andre(r, PV.map(y => y[1]), x[1]), [{ t: `<${x[0]}> = ${x[1]}.` }], { hint: "Det lille ordet etter verbet er viktig." }); },
  pvS: (r, n) => { const x = r.av(vindu(PV, n)), [v, ...p] = x[0].split(" "); return TE(`Skriv det som mangler.\n\n<${v} ____> = ${x[1]}`, [p.join(" "), ...({ "get along with": ["on with"], "put off": ["back"], "turn off": ["out"], "take off": ["away"] }[x[0]] || [])], [{ t: `<${x[0]}> = ${x[1]}.` }], { ...EN, hint: `${p.length > 1 ? "To ord. Det første" : "Det"} begynner på **${p[0][0]}**.` }); },
  norsk: (r, n) => { const x = r.av(NORI); return V(`En venn i Wales spør hva «${x[0]}» betyr. Hvilket svar hjelper mest?`, `It means ${x[3].replace(/^It's/, "that something is").replace("totally wild!", "totally wild")}.`, [`It means ${x[1].replace(/^It's/, "that it is").replace("Texas!", "Texas")}.`], [{ t: `«${x[0]}» betyr ${x[2]}. Ord for ord skjønner ingen det på engelsk, så du må forklare meningen.` }], { ...EN, hint: "Hvis du oversetter ord for ord, blir vennen din bare forvirret." }); }
};
ferdighet({
  ...T7, id: "e7-uttrykk", kap: "Ord for det store og viktige", navn: "It's raining cats and dogs", ikon: "🐈", om: "Faste uttrykk og verb med små ord etter.",
  forklar: () => [
    { t: "Regner det katter og hunder i England? Nei! **Idiomer** er uttrykk som betyr noe annet enn ordene sier.", f: bokser([["It's raining cats and dogs.", "Ord for ord: Det regner katter og hunder.", "rod"], ["Det betyr", "Det bøtter ned!", "gronn"]]) },
    { t: "Norsk har mange slike også. «Å ha is i magen» høres vondt ut på engelsk! Der sier de <keep your cool>.", f: tab([["Norsk", "Engelsk"], ["slå to fluer i en smekk", "<kill two birds with one stone>"], ["ha is i magen", "<keep your cool>"]]) },
    { t: "Mange verb får ny mening av et lite ord bak. Se hva som skjer med <look>:", f: linjer([[["look", "bla"], ["for", "oransje", "lete etter"], "your keys"], [["look", "bla"], ["after", "gronn", "passe på"], "your sister"], [["look", "bla"], ["like", "rod", "ligne på"], "your dad"]]) },
    { t: "**Slik lærer du dem:** Skriv ned hele setningen der du møtte uttrykket. Da husker du både hva det betyr og når det brukes." }
  ],
  oppgave: grader([[UK.bety, UK.fyll, UK.pvV, UK.par], [UK.bety, UK.fyll, UK.pvPar, B.fyll(FRV)], [UK.bety, UK.fyll, B.fyll(FRV), UK.norsk, UK.pvPar, UK.par], [B.fyll(FRV), UK.pvS, UK.fyll, UK.bety, UK.norsk, B.velg(FRV)], [B.rett(FRV), UK.pvS, B.fylle(FRV, 3), UK.par, UK.fyll]]),
  rask: (r, n) => { const x = r.av(vindu(PV, n)); return { q: `<${x[0]}>`, svar: x[1], feil: andre(r, PV.map(y => y[1]), x[1]) }; }
});
/* ---------- Presens perfektum ----------  grunnform|fortid|perfektum partisipp|norsk (har …) */
const UP = R(`be|was|been|vært
do|did|done|gjort
see|saw|seen|sett
go|went|gone|gått
eat|ate|eaten|spist
have|had|had|hatt
make|made|made|laget
take|took|taken|tatt
write|wrote|written|skrevet
break|broke|broken|knust
lose|lost|lost|mistet
find|found|found|funnet
buy|bought|bought|kjøpt
give|gave|given|gitt
come|came|come|kommet
run|ran|run|løpt
speak|spoke|spoken|snakket
forget|forgot|forgotten|glemt
drink|drank|drunk|drukket
swim|swam|swum|svømt
know|knew|known|visst
fly|flew|flown|fløyet
begin|began|begun|begynt
fall|fell|fallen|falt
drive|drove|driven|kjørt
sing|sang|sung|sunget
steal|stole|stolen|stjålet
ride|rode|ridden|ridd`);
const PERF = bank(`
I [have|has|am] lost my keys.|have||had/=I lost my keys.
She [has|have|is] eaten all the biscuits.|has||had/=She ate all the biscuits.
They have [bought|buyed|buy] a new car.|part
We have never [been|was|are] to India.|part
Have you [seen|saw|see] my glasses?|part
He has [broken|broke|breaked] his arm.|part
I [haven't|hasn't|don't] finished yet.|have||=I'm not finished yet.
[Has|Have|Is] your brother done his homework?|has||=Did your brother do his homework?
I have just [made|maked|make] some tea.|part
She has [written|wrote|writed] three books.|part
The bus [hasn't|haven't|isn't] come yet.|has||=The bus isn't coming yet.
Have they [gone|went|goed] home?|part
Have you ever [ridden|rode|rided] a camel?|part
Somebody has [taken|took|taked] my umbrella!|part
We [have|has|are] known each other for years.|have
He has already [drunk|drank|drinked] his milk.|part
I've never [flown|flew|flied] in a helicopter.|part
[Have|Has|Did] you ever been to Wales?|have
`, { have: "<Have> med <I, you, we, they>.", has: "<Has> med <he, she, it> og én person eller ting.", part: "Etter <have/has> står den **tredje** formen av verbet: <see – saw – seen>." }, "Finn først hvem det handler om. Se så om <have> eller <has> er på plass.");
const PBY = byggbank(`
I / have / never / eaten / snails.|has, ate|Jeg har aldri spist snegler.
She / has / just / left.|have, leave|Hun har akkurat dratt.
Have / you / ever / been / to London?|has, was|Har du noen gang vært i London?
We / have / already / seen / that film.|saw, has|Vi har allerede sett den filmen.
He / hasn't / written / the letter / yet.|wrote, haven't|Han har ikke skrevet brevet ennå.
They / have / lived / here / for ten years.|has, live|De har bodd her i ti år.
My phone / has / disappeared.|have, disappear|Telefonen min har forsvunnet.
Has / your sister / found / her cat?|have, finded|Har søsteren din funnet katten sin?
I / have / known / him / since 2020.|knew, has|Jeg har kjent ham siden 2020.
The children / have / taken / the dog / for a walk.|has, took|Barna har tatt med hunden på tur.
`, "<Have/has> + tredje form av verbet. <Ever, never, just, already> står rett etter <have/has>.");
const SMAAORD = bank(`
I have lived here [for|since] six years.|for
I have lived here [since|for] 2019.|since
She has been ill [since|for] Monday.|since
We have waited [for|since] two hours!|for
He has played the violin [since|for] he was five.|since
Have you done your homework [yet|ever|never]?|yet||already
Mum has [just|yet|ever] come home. She is still wearing her coat.|just||already/finally
I have [already|yet|ever] read this book. I know how it ends.|already
Have you [ever|ago|for] seen a shooting star?|ever
I have [never|ever|yet] tried sushi, but I want to.|never||not/=I haven't tried sushi, but I want to./=I haven't tried sushi yet, but I want to.
The film hasn't started [yet|already|just].|yet
They have been friends [for|since] a long time.|for
We haven't seen her [since|for] last summer.|since
It hasn't rained [for|since] three weeks.|for
`, { for: "<For> + hvor lenge: <for six years>.", since: "<Since> + når det begynte: <since 2019>.", yet: "<Yet> i spørsmål og med <not>: «ennå», «alt». Står til slutt.", just: "<Just> = nettopp.", already: "<Already> = allerede.", ever: "<Ever> i spørsmål: «noen gang».", never: "<Never> = aldri." }, "Er det et tidspunkt eller en lengde? Er det spørsmål, nekting eller vanlig setning?");
const PE = {
  par: (r, n) => { const l = r.trekk(vindu(UP, n), 4); return PA("Koble verbet til formen som står etter <have>.", l.map(x => [x[0], x[2]]), l.map(x => ({ t: `<${x[0]} – ${x[1]} – ${x[2]}> (har ${x[3]})` })), { ...EN, hint: "Si høyt: <I have …>" }); },
  rekke: (r, n) => { const x = r.av(vindu(UP, n).filter(y => new Set(y.slice(0, 3)).size === 3)); return RE("Sett formene i rekkefølge: grunnform, fortid, og formen etter <have>.", x.slice(0, 3), [{ t: `<${x[0]} – ${x[1]} – ${x[2]}>` }, { t: `<I ${x[0] === "be" ? "am" : x[0]}> – <I ${x[1]}> – <I have ${x[2]}>` }], { ...EN, hint: "Grunnformen er den som passer etter <to>." }); },
  skriv: (r, n) => { const x = r.av(vindu(UP, n)); return TE(`Skriv formen som mangler.\n\n<${x[0]} – ${x[1]} – ____>\n(har ${x[3]})`, x[2], [{ t: `<${x[0]} – ${x[1]} – ${x[2]}>` }], { ...EN, hint: `Den begynner på **${x[2][0]}**. ${x[1] === x[2] ? "Den er lik fortidsformen." : x[0] === x[2] ? "Den er lik grunnformen." : /n$/.test(x[2]) ? "Den slutter på n." : "Den har en annen vokal enn fortid."}` }); },
  fella: (r, n) => { const x = r.av(vindu(UP, n).filter(y => y[1] !== y[2] && y[0] !== y[2])); return V(`Hvilken form passer etter <have>?\n\n<I have ____> (har ${x[3]})`, x[2], [x[1], x[0]], [{ t: `<I have ${x[2]}>` }, { t: `<${stor(x[1])}> brukes alene, uten <have>: <I ${x[1]} …>` }], { ...EN, hint: "Si den høyt i en setning du har hørt før." }); }
};
ferdighet({
  ...T7, id: "e7-perfektum", kap: "Verb og presise setninger", navn: "Have you ever …?", ikon: "⏳", om: "Si at du har gjort noe: presens perfektum.",
  forklar: () => [
    { t: "«Jeg **har mistet** nøklene mine.» På engelsk lages dette nesten likt: <have> eller <has>, og så verbet.", f: linjer([["I", ["have", "bla", "har"], ["lost", "rod", "mistet"], "my keys."], ["She", ["has", "bla", "har"], ["lost", "rod", "mistet"], "her keys."]]) },
    { t: "Mange verb har **tre former**. Den tredje brukes etter <have>. Vanlige verb får bare <-ed>.", f: tab([["Nå", "I går", "Har …"], ["<see>", "<saw>", "<seen>"], ["<eat>", "<ate>", "<eaten>"], ["<play>", "<played>", "<played>"]]) },
    { t: "Hvorfor bruker vi den? For å snakke om noe som har betydning **nå**, uten å si når det skjedde. <I have lost my keys> = Nå får jeg ikke låst opp!", f: tidslinje([[30, "lost", "rod"], [70, "no keys!", "bla"]], { naa: 70 }) },
    { t: "Små ord å kjenne: <ever> (noen gang), <never> (aldri), <just> (nettopp), <already> (allerede) og <yet> (ennå).", f: linjer([["Have you", ["ever", "bla"], "been to Wales?"], ["No, I have", ["never", "rod"], "been there."]]) },
    { t: "**Vanlig feil:** Å bruke fortidsformen etter <have>.", f: feilrett([["I have saw that film.", "I have seen that film."], ["She has went home.", "She has gone home."]]) }
  ],
  oppgave: grader([[B.fyll(PERF), PE.par, B.fyll(PERF), PE.fella], [B.fyll(PERF), PE.par, PE.fella, byggSetn(PBY), PE.rekke], [B.velg(PERF), PE.skriv, byggSetn(PBY), B.fyll(SMAAORD), PE.rekke, B.finn(PERF)], [B.rett(PERF), PE.skriv, B.fyll(SMAAORD), byggSetn(PBY), B.flere(PERF)], [B.rett(PERF), PE.skriv, B.fylle(SMAAORD, 3), B.rett(SMAAORD), B.fylle(PERF, 3)]]),
  rask: (r, n) => { const x = r.av(vindu(UP, n).filter(y => y[1] !== y[2])); return { q: `<${x[0]} – ${x[1]} – …>`, svar: x[2], feil: [...new Set([x[1], x[0], ...andre(r, UP.map(y => y[2]), x[2], 2)])].filter(y => y !== x[2]).slice(0, 3) }; }
});

/* ---------- Perfektum eller preteritum ---------- */
const PP = bank(`
I [saw|have seen|see] her yesterday.|naar
I [have seen|saw yesterday|seen] that film three times.|ant||saw
We [went|have gone|go] to Italy last year.|naar
[Did you see|Have you seen|Do you saw] the match on Saturday?|naar
[Have you ever tried|Did you ever tried|Are you ever tried] skiing?|ever||Did you ever try
She [was|has been|is] born in 2014.|naar
He [has lived|lived|lives] here since 2018, and he loves it.|fort||has been living
My grandfather [worked|has worked|works] on a ship when he was young.|naar
I can't open the door. I [have lost|was losing|had lose] my key.|naa||lost/'ve lost
The Vikings [sailed|have sailed|sail] to North America about a thousand years ago.|naar
We [have known|knew|know] each other for ten years, and we still talk every day.|fort
When [did you buy|have you bought|do you bought] that jacket?|naar
Look! It [has snowed|snowed last week|snows yesterday]! Everything is white.|naa||snowed/has been snowing/is snowing
I [ate|have eaten|eat] breakfast at seven o'clock this morning.|naar||had
She [has never been|was never been|never have been] to the USA, but she is going there next year.|ever
Columbus [died|has died|dies] in 1506.|naar
They [moved|have moved|move] to Leeds two years ago.|naar
You look different! [Have you cut|Did you cutted|Are you cut] your hair?|naa||Did you cut
`, { naar: "Setningen sier **når** det skjedde, og det er over. Da må det være vanlig fortid.", ant: "Den sier **ikke når**, bare at det har skjedd flere ganger til nå. Da bruker vi <have/has>.", ever: "<Ever> og <never> om hele livet fram til nå: <have/has>.", fort: "Det begynte før og er **slik fortsatt**: <have/has> med <for> eller <since>.", naa: "Det viktige er hva det betyr **nå**: <have/has>." }, "Let etter tidsuttrykk: <yesterday, last year, ago, in 1506>. Finner du et, er det vanlig fortid.");
const TIDU = [["Fortid (I went)", "yesterday, last week, two days ago, in 1999, when I was five, last night, an hour ago"], ["Perfektum (I have gone)", "ever, never, yet, since 2020, so far, just, already"]].map(([a, b]) => ({ a, b: b.split(", ") }));
const PPB = R(`She has lived in Oslo for ten years.|Hun bor i Oslo nå.|Hun har flyttet fra Oslo.|Hun skal flytte til Oslo.\nShe lived in Oslo for ten years.|Hun bor ikke der lenger.|Hun bor i Oslo nå.|Hun flytter dit snart.\nI have lost my phone.|Telefonen er fortsatt borte.|Telefonen er funnet igjen.|Telefonen er knust.\nI lost my phone last week, but Dad found it.|Telefonen er funnet igjen.|Telefonen er fortsatt borte.|Dad mistet telefonen sin.\nThe train has just left.|Toget dro for et øyeblikk siden.|Toget dro i går.|Toget står på stasjonen.\nHe has gone to the shop.|Han er på butikken eller på vei dit.|Han kom hjem fra butikken i går.|Han vil gå til butikken senere.\nI haven't eaten yet.|Jeg er antakelig sulten.|Jeg er mett.|Jeg spiser aldri.\nWe have been friends since first grade.|Vi er venner nå også.|Vi er ikke venner lenger.|Vi ble venner i går.\nWe were friends in first grade.|Det var før. Setningen sier ikke at vi er det nå.|Vi er helt sikkert venner nå.|Vi blir venner snart.\nShe has never seen the sea.|Hun har ikke sett havet noen gang i livet.|Hun så ikke havet i går.|Hun vil aldri se havet.`);
const PQ = {
  tid: (r, n) => { const k = n < 4 ? 3 : 4, a = r.trekk(TIDU[0].b, k), b = r.trekk(TIDU[1].b, k); return SO("Hvilken tid hører uttrykket sammen med?", ["fortid (I went)", "perfektum (I have gone)"], [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], [{ t: `Med vanlig fortid: <${a.join(", ")}>. De sier **når**.` }, { t: `Med <have/has>: <${b.join(", ")}>. De handler om tiden **fram til nå**.` }], { ...EN, hint: "Forteller uttrykket akkurat når det skjedde?" }); },
  bety: (r, n) => { const x = r.av(vindu(PPB, n, 7)); return V(`<${x[0]}>\n\nHva vet du da?`, x[1], x.slice(2), [{ t: `<${stor(/ha(s|ve)|haven't/.test(x[0]) ? "have/has" : "fortid")}>`.replace("<Fortid>", "Vanlig fortid") + (/ha(s|ve)|haven't/.test(x[0]) ? " viser at det henger sammen med **nå**." : " viser at det er **over**.") }], { hint: "Er verbet i vanlig fortid, eller står <have/has> foran?" }); },
  naar: (r, n) => { const x = r.av(vindu(PP, n)), P = { naar: "Setningen sier når det skjedde.", ant: "Den sier at det har skjedd, men ikke når.", ever: "Den handler om hele livet fram til nå.", fort: "Det er slik fortsatt.", naa: "Det viktige er hvordan det er nå." }, k = Object.keys(P).find(q => PPR[q] === x.regel); return V(`Hvorfor er verbet riktig her?\n\n<${hel(x.s)}>`, P[k], [P[k === "naar" ? "fort" : "naar"], "Alle verb kan brukes slik når som helst."], x.regel, { hint: "Se etter tidsuttrykk i setningen." }); }
};
const PPR = { naar: "Setningen sier **når** det skjedde, og det er over. Da må det være vanlig fortid.", ant: "Den sier **ikke når**, bare at det har skjedd flere ganger til nå. Da bruker vi <have/has>.", ever: "<Ever> og <never> om hele livet fram til nå: <have/has>.", fort: "Det begynte før og er **slik fortsatt**: <have/has> med <for> eller <since>.", naa: "Det viktige er hva det betyr **nå**: <have/has>." };
ferdighet({
  ...T7, id: "e7-perf-pret", kap: "Verb og presise setninger", navn: "I saw or I have seen?", ikon: "⚖️", om: "Velg mellom fortid og perfektum.",
  forklar: () => [
    { t: "På norsk kan du si både «Jeg så ham i går» og «Jeg har sett ham i går». På engelsk går bare den **første**!", f: feilrett([["I have seen him yesterday.", "I saw him yesterday."]]) },
    { t: "Regelen er enkel: Sier setningen **når** det skjedde, og det er over, bruker du vanlig fortid.", f: tidslinje([[30, "I saw him", "rod"]], { naa: 78 }) },
    { t: "Er det noe som varer **fram til nå**, eller sier du ikke når, bruker du <have/has>.", f: spalter([["I went …", "rod", ["<yesterday>", "<last year>", "<two days ago>"]], ["I have gone …", "bla", ["<ever, never>", "<since 2020>", "<already, just>"]]]) },
    { t: "Én liten forskjell kan bety mye. <She has lived here for ten years>: Hun bor her nå. <She lived here for ten years>: Hun har flyttet.", f: bokser([["She has lived here for ten years.", "Hun bor her ennå.", "bla"], ["She lived here for ten years.", "Hun bor et annet sted nå.", "rod"]]) }
  ],
  oppgave: grader([[PQ.tid, B.fyll(PP), PQ.bety, B.fyll(PP)], [PQ.tid, B.fyll(PP), PQ.bety, B.velg(PP), PQ.naar], [B.fyll(PP), PQ.bety, B.velg(PP), PQ.naar, PQ.tid], [B.rett(PP), PQ.bety, B.fylle(PP, 2), PQ.naar, PQ.tid, B.velg(PP)], [B.rett(PP), B.fylle(PP, 3), B.flere(PP), PQ.bety, PQ.naar]])
});

/* ---------- Alle tidene ---------- */
// person | verb (grunnform, fortid, partisipp, ing) | resten
const TV = R(`Maya|write|wrote|written|writing|a letter\nBilal|drive|drove|driven|driving|to work\nthe children|eat|ate|eaten|eating|soup\nmy brother|take|took|taken|taking|the bus\nwe|play|played|played|playing|chess\nElla|make|made|made|making|dinner\nthe dog|chase|chased|chased|chasing|cats\nthey|sing|sang|sung|singing|in a choir\nKofi|ride|rode|ridden|riding|his bike\nmy parents|buy|bought|bought|buying|fruit\nMei|swim|swam|swum|swimming|in the lake\nNora|speak|spoke|spoken|speaking|to the teacher`).map(([p, g, f, q, i, o]) => ({ p, g, f, q, i, o, fl: /children|we|they|parents/.test(p) }));
const TN = { p: "som regel, vanlig (presens)", ing: "akkurat nå (presens med -ing)", f: "før, ferdig (fortid)", h: "har skjedd (perfektum)", w: "framtid" };
const tf = (x, k) => ({ p: x.fl ? x.g : /(ss|sh|ch|x|o)$/.test(x.g) ? x.g + "es" : x.g === "buy" || !/[^aeiou]y$/.test(x.g) ? x.g + "s" : x.g.slice(0, -1) + "ies", ing: `${x.fl ? "are" : "is"} ${x.i}`, f: x.f, h: `${x.fl ? "have" : "has"} ${x.q}`, w: `will ${x.g}` })[k];
const TX = { p: ["on Fridays", "on Mondays"], ing: ["right now", "at the moment"], f: ["yesterday", "last night"], h: ["already", "every day since Monday"], w: ["tomorrow", "next week"] };
const setnT = (x, k, u) => k === "h" && u === "already" ? `${stor(x.p)} ${x.fl ? "have" : "has"} already ${x.q} ${x.o}.` : `${stor(x.p)} ${tf(x, k)} ${x.o} ${u}.`;
const TI = {
  finn: (r, n) => { const x = r.av(TV), k = r.av(Object.keys(TX)), u = r.av(TX[k]); return V(`Når skjer det?\n\n<${setnT(x, k, u)}>`, TN[k], r.trekk(Object.keys(TN).filter(y => y !== k), 3).map(y => TN[y]), [{ t: `Se på verbet: <${tf(x, k)}>. Tidsuttrykket <${u}> passer til.` }], { hint: "Se både på verbet og på tidsuttrykket til slutt." }); },
  fyll: (r, n) => { const x = r.av(TV), k = r.av(Object.keys(TX)), u = r.av(TX[k].filter(y => y !== "already")), f = k === "p" ? (x.fl ? [tf({ ...x, fl: false }, "p"), `is ${x.g}`] : [x.g, `is ${x.g}`]) : r.trekk(({ ing: ["p", "f", "h"], f: ["p", "ing", "h", "w"], h: ["p", "ing", "f"], w: ["f", "h"] })[k], 2).map(y => tf(x, y)); return FY("Hvilken form av verbet passer?", `${stor(x.p)} [${tf(x, k)}|${f.join("|")}] ${x.o} ${u}.`, [{ t: `<${setnT(x, k, u)}>` }, { t: `<${stor(u)}> → ${TN[k]}.` }], { hint: "Tidsuttrykket til slutt bestemmer." }); },
  skriv: (r, n) => { const x = r.av(TV), k = r.av(n < 5 ? ["p", "ing", "f"] : ["ing", "f", "h", "w"]), u = k === "h" ? "every day since Monday" : r.av(TX[k]), t = setnT(x, k, u), v = tf(x, k); return TE(`Skriv riktig form av <${x.g}>.\n\n<${t.replace(v, "____")}>${k === "p" ? "\n(Slik er det hver uke.)" : ""}`, k === "w" ? [v, `${x.fl ? "are" : "is"} going to ${x.g}`, tf(x, "ing")] : k === "h" ? [v, `${x.fl ? "have" : "has"} been ${x.i}`] : k === "f" ? [v, `${x.fl ? "were" : "was"} ${x.i}`] : v, [{ t: `<${t}>` }, { t: `Tidsuttrykket er <${u}>: ${TN[k]}.` }], { ...EN, hint: `${v.split(" ").length === 1 ? "Ett ord." : "Flere ord: Du trenger et hjelpeverb."} Se på <${u}>.` }); },
  sorter: (r, n) => { const ks = r.trekk(Object.keys(TX), 3), t = ks.flatMap((k, i) => r.trekk(TV, 2).map(x => [`${stor(x.p)} ${tf(x, k)} ${x.o}.`, i])); if (new Set(t.map(y => y[0])).size < 6) return TI.finn(r, n); return SO("Sorter setningene etter tid.", ks.map(k => TN[k].replace(/ \(.*/, "")), t, ks.map((k, i) => ({ t: `**${stor(TN[k])}:** <${t.filter(z => z[1] === i).map(z => z[0]).join(" ")}>` })), { ...EN, hint: "Se bare på verbet, og på ordet rett foran det." }); },
  par: (r, n) => { const x = r.av(TV), uten = r.av(["ing", "w"]), ks = r.bland(Object.keys(TX).filter(k => k !== uten)), us = ks.map(k => r.av(TX[k].filter(y => y !== "already"))); return PA("Koble starten av setningen til riktig slutt.", ks.map((k, i) => [`${stor(x.p)} ${tf(x, k)} ${x.o} …`, `… ${us[i]}.`]), ks.map((k, i) => ({ t: `<${setnT(x, k, us[i])}>` })), { ...EN, hint: "Finn tidsuttrykket som passer til verbformen." }); }
};
const TIDM = bank(`
When I got home, my sister [was cooking|is cooking|cooks] dinner.|bak||had cooked/cooked
I was reading when the phone [rang|rings|has rung].|avb
While we [were playing|play|have played], it started to rain.|bak||played
She fell while she [was skating|is skating|skates].|bak
Every summer we [visit|are visiting now|have visit] my aunt.|van||visited/have visited
Listen! Somebody [is singing|sings yesterday|sang].|naa||'s singing
Tomorrow we [are going to|go to|went to] clean the garage.|fram||will/have to
He [didn't come|doesn't came|hasn't come] to school yesterday.|for
They [were sleeping|sleep|have slept] when the alarm went off.|bak||slept
I [have finished|finish|was finish] my homework, so now I can go out.|perf||finished
I [was watching|watch|have watched] TV when you called.|bak
In 1969, two people [walked|have walked|were walk] on the Moon for the first time.|for
`, { bak: "Det var i gang da noe annet skjedde: <was/were> + <-ing>.", avb: "Det korte som avbryter, står i vanlig fortid: <the phone rang>.", van: "Vaner: vanlig presens.", naa: "Akkurat nå: <is/are> + <-ing>.", fram: "Planer: <going to>.", for: "Setningen sier når: vanlig fortid.", perf: "Det viktige er hva det betyr nå: <have/has>." }, "Hva var i gang først, og hva skjedde plutselig?");
ferdighet({
  ...T7, id: "e7-tider", kap: "Verb og presise setninger", navn: "Time travel with verbs", ikon: "🕰️", om: "Hold styr på nå, før, har vært og framtid.",
  forklar: () => [
    { t: "Du kan nå fem måter å bruke et verb på. Her er de med <write>:", f: tab([["Når", "Slik"], ["som regel", "<she writes>"], ["akkurat nå", "<she is writing>"], ["i går", "<she wrote>"], ["har skjedd", "<she has written>"], ["i morgen", "<she will write>"]]) },
    { t: "Tidsuttrykket er nøkkelen. Finn det først, så gir verbet seg nesten selv.", f: linjer([["She", ["wrote", "rod"], "a letter", ["yesterday", "gul", "nøkkelen!"], "."], ["She", ["is writing", "bla"], "a letter", ["right now", "gul", "nøkkelen!"], "."]]) },
    { t: "Nytt i år: Noe **var i gang** da noe annet skjedde. Da bruker vi <was/were> + <-ing>.", f: linjer([["I", ["was reading", "bla", "var i gang"], "when the phone", ["rang", "rod", "plutselig"], "."]]) },
    { t: "**Vanlig feil:** Å hoppe fram og tilbake mellom nåtid og fortid i en fortelling. Velg én, og hold deg til den.", f: feilrett([["He opened the door and sees a dog.", "He opened the door and saw a dog."]]) }
  ],
  oppgave: grader([[TI.finn, TI.fyll, TI.par, TI.finn], [TI.finn, TI.fyll, TI.par, TI.sorter], [TI.fyll, TI.sorter, TI.skriv, B.fyll(TIDM), TI.par], [TI.skriv, B.fyll(TIDM), B.velg(TIDM), TI.sorter, TI.fyll], [TI.skriv, B.rett(TIDM), B.fylle(TIDM, 3), TI.skriv, B.flere(TIDM)]])
});

/* ---------- Adverb ---------- */
const ADV = R(`quick|quickly|rask|y\nslow|slowly|langsom|y\nquiet|quietly|stille|y\ncareful|carefully|forsiktig|y\nbad|badly|dårlig|y\nhappy|happily|glad|ily\neasy|easily|lett|ily\nangry|angrily|sint|ily\ngood|well|god|u\nfast|fast|rask|u\nhard|hard|hard|u\nnervous|nervously|nervøs|y\nbeautiful|beautifully|vakker|y\nsudden|suddenly|plutselig|y\nlucky|luckily|heldig|ily\nbrave|bravely|modig|y\npolite|politely|høflig|y\nhungry|hungrily|sulten|ily\nserious|seriously|alvorlig|y\nperfect|perfectly|perfekt|y`);
const ADR = { y: "De fleste får <-ly>: <quick – quickly>.", ily: "Slutter ordet på konsonant + y, blir y til i: <happy – happily>.", u: "Uregelrett: <good – well>. <Fast> og <hard> er like i begge." };
const ADVB = bank(`
She sings [beautifully|beautiful].|adv
She has a [beautiful|beautifully] voice.|adj
He drives too [fast|fastly].|fast
You speak English very [well|good|goodly].|well
Your English is very [good|well|goodly].|adj
The dog barked [loudly|loudness|noise] at the postman.|adv
Please close the door [quietly|quiet].|adv||softly/carefully/gently
It was a [quiet|quietly] evening.|adj
They worked [hard|hardly] all day, and now they are tired.|hard
I can [hardly|hard] hear you. Speak up, please!|hardly||barely
The soup tastes [good|well].|sans
You look [happy|happily] today!|sans
She looked [carefully|careful] at the old map.|se||closely
She answered the question [correctly|correct].|adv
That smells [wonderful|wonderfully]!|sans
We [easily|easy] won the match.|adv||=We won the match easily.
Drive [carefully|careful]! The road is icy.|adv
He is a [careful|carefully] driver.|adj
The team played [badly|bad] in the first half.|adv||poorly
[Luckily|Lucky], nobody was hurt.|hele||Fortunately
`, { adv: "Ordet forteller **hvordan noe gjøres**: adverb, ofte med <-ly>.", adj: "Ordet beskriver en ting eller person: adjektiv, uten <-ly>.", fast: "<Fast> er likt som adjektiv og adverb. <Fastly> finnes ikke.", well: "<Good> beskriver ting. <Well> forteller hvordan: <You speak well>.", hard: "<Work hard> = jobbe hardt. <Hardly> betyr «nesten ikke»!", hardly: "<Hardly> = nesten ikke.", sans: "Etter <look, taste, smell, feel, sound> beskriver ordet tingen. Da er det **adjektiv**.", se: "Her er <look> noe hun gjør aktivt (ser på noe), så vi trenger adverb.", hele: "Adverbet kan si noe om hele setningen: <Luckily, …> = heldigvis." }, "Spør: Forteller ordet hvordan noe **gjøres**, eller hvordan noen eller noe **er**?");
const AD = {
  lag: (r, n) => { const x = r.av(vindu(ADV, n)); return TE(`Gjør om til adverb, så det forteller **hvordan** noe gjøres.\n\n<${x[0]}> → ____`, x[1], [{ t: `<${x[0]} – ${x[1]}>` }, { t: ADR[x[3]] }], { ...EN, hint: "De fleste får <-ly>, men pass på ord som slutter på y, og på de tre uregelrette." }); },
  par: (r, n) => { const l = r.trekk(vindu(ADV, n).filter(x => x[0] !== x[1]), 4); return PA("Koble adjektivet til adverbet.", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `<${x[0]} – ${x[1]}>. ${ADR[x[3]]}` })), { ...EN, hint: "Ett av dem kan være helt annerledes." }); },
  sorter: (r, n) => { const a = r.trekk(ADV.filter(x => x[0] !== x[1]), 6), t = a.map((x, i) => i % 2 ? [x[1], 1] : [x[0], 0]); return SO("Adjektiv eller adverb?", ["adjektiv (<a … dog>)", "adverb (<He runs …>)"].map(e), t, [{ t: "Adjektiv beskriver ting og personer. Adverb forteller hvordan noe gjøres." }, { t: `Adverb: <${t.filter(y => y[1]).map(y => y[0]).join(", ")}>` }], { ...EN, hint: "Prøv ordet i de to eksemplene over kurvene." }); },
  hvilket: (r, n) => { const l = R(`The girl carefully opened the old box.|carefully|open\nHe quickly finished his soup.|quickly|finish\nThe old lady walked slowly to the shop.|slowly|walk\nThey happily shared the big cake.|happily|share\nThe small boy bravely climbed the tall tree.|bravely|climb\nMy brother plays the drums badly.|badly|play\nThe new teacher speaks clearly.|clearly|speak\nThe tired runner drank the cold water greedily.|greedily|drink\nThe young pilot landed the plane perfectly.|perfectly|land\nShe quietly closed the heavy door.|quietly|close`), x = r.av(vindu(l, n, 7)); return { type: "merk", sp: "Trykk på adverbet: ordet som forteller **hvordan** det gjøres.", tekst: x[0].replace(x[1], `[${x[1]}]`), ...EN, hint: "Finn verbet først. Spør så: Hvordan gjorde de det?", losning: [{ t: `<${stor(x[1])}> forteller hvordan (<${x[2]}>).` }, { t: "De fleste adverb av denne typen slutter på <-ly>." }] }; }
};
ferdighet({
  ...T7, id: "e7-adverb", kap: "Verb og presise setninger", navn: "Quick or quickly?", ikon: "🏃", om: "Fortell hvordan noe gjøres, med adverb.",
  forklar: () => [
    { t: "Et **adjektiv** beskriver en ting eller person. Et **adverb** forteller hvordan noe **gjøres**. De fleste adverb får <-ly>.", f: linjer([["He is a", ["slow", "bla", "hvordan er han?"], "runner."], ["He runs", ["slowly", "rod", "hvordan løper han?"], "."]]) },
    { t: "Det likner på norsk! Der får ordet ofte <-t>: «en rask løper», men «han løper rask**t**».", f: tab([["Adjektiv", "Adverb", "Norsk"], ["<quick>", "<quickly>", "raskt"], ["<happy>", "<happily>", "glad"], ["<good>", "<well>", "godt"]]) },
    { t: "Etter <look, taste, smell, feel> og <sound> beskriver du **tingen**. Da er det adjektiv: <The soup tastes good>.", f: linjer([["The soup", ["tastes", "gronn"], ["good", "bla"], "."], ["She", ["cooks", "gronn"], ["well", "rod"], "."]]) },
    { t: "**Vanlige feil:** <Good> i stedet for <well>, og <hardly>, som betyr «nesten ikke»!", f: feilrett([["You speak English good.", "You speak English well."], ["We worked hardly.", "We worked hard."]]) }
  ],
  oppgave: grader([[AD.par, B.fyll(ADVB), AD.hvilket, AD.lag], [AD.lag, B.fyll(ADVB), AD.hvilket, AD.sorter], [AD.lag, B.fyll(ADVB), B.velg(ADVB), AD.sorter, AD.hvilket], [AD.lag, B.rett(ADVB), B.fylle(ADVB, 2), AD.sorter, B.velg(ADVB)], [B.rett(ADVB), B.fylle(ADVB, 3), B.flere(ADVB), AD.lag]]),
  rask: (r, n) => { const x = r.av(vindu(ADV, n).filter(y => y[0] !== y[1])); return { q: `<${x[0]} →>`, svar: x[1], feil: [...new Set([x[0], x[0] + "ly", x[0].replace(/y$/, "") + "ely", x[0] + "ily"])].filter(y => y !== x[1]).slice(0, 3) }; }
});

/* ---------- Who, which, that, whose ---------- */
const WHO = bank(`
The girl [who|which|what] lives next door plays the trumpet.|who||that/=The girl next door plays the trumpet.
This is the book [which|who|what] I told you about.|which||that/=This is the book I told you about.
The man [whose|who|who's] car was stolen called the police.|whose
A vet is a person [who|which|whose] takes care of animals.|who||that
I like films [that|who|what] make me laugh.|that||which
The house [where|which|who] I grew up is yellow.|where||in which/=The house which I grew up in is yellow./=The house that I grew up in is yellow./=The house I grew up in is yellow.
The dog [that|who's|what] bit me was tiny.|that||which/who
Do you know the boy [who|which|what] won the race?|who||that
I'll never forget the day [when|which|who] we met.|when||that/on which/=I'll never forget the day we met.
She has a friend [whose|who's|which] father is an astronaut.|whose
Everything [that|what|who] she said was true.|that||=Everything she said was true.
The phone [which|who|whose] is on the table is mine.|which||that/=The phone on the table is mine.
That's the shop [where|which|who] I bought my shoes.|where||=That's the shop which I bought my shoes in./=That's the shop that I bought my shoes in./=That's the shop I bought my shoes in.
People [who|which|whose] read a lot learn many words.|who||that
It rained all day, [which|what|who] was a pity.|which2||and that/and it
All [that|what|who] glitters is not gold.|that||which
`, { who: "<Who> om **personer**.", which: "<Which> om **ting og dyr**.", whose: "<Whose> viser hvem som eier: «hvis», «som sin».", that: "<That> kan brukes om både ting og personer. Etter <all, everything, nothing> bruker vi <that>, aldri <what>.", where: "<Where> om **steder**: «der».", when: "<When> om **tid**: «da».", which2: "Når <which> peker på hele setningen foran, betyr det «noe som»." }, "Hva peker ordet tilbake på: en person, en ting, et sted eller noe noen eier?");
const SLW = R(`I have a friend. She can speak five languages.|I have a friend who can speak five languages.|I have a friend which can speak five languages.|I have a friend she who can speak five languages.
This is the bike. I bought it last week.|This is the bike that I bought last week.|This is the bike who I bought last week.|This is the bike that I bought it last week.
That's the boy. His dog can dance.|That's the boy whose dog can dance.|That's the boy who his dog can dance.|That's the boy which dog can dance.
We visited a castle. It was built in 1200.|We visited a castle which was built in 1200.|We visited a castle who was built in 1200.|We visited a castle which it was built in 1200.
I know a café. They make great pancakes there.|I know a café where they make great pancakes.|I know a café which they make great pancakes.|I know a café who make great pancakes there.
The woman was very kind. She helped us.|The woman who helped us was very kind.|The woman which helped us was very kind.|The woman helped us who was very kind.
He told a joke. Nobody understood it.|He told a joke that nobody understood.|He told a joke that nobody understood it.|He told a joke who nobody understood.
The film was sad. We watched it yesterday.|The film we watched yesterday was sad.|The film what we watched yesterday was sad.|The film we watched it yesterday was sad.`);
const DEF = R(`a dentist|a person who takes care of your teeth|a thing that takes care of your teeth\na kettle|a thing that you boil water in|a person who boils water\na library|a place where you can borrow books|a person who borrows books\na referee|a person who decides in a football match|a place where you play football\na passport|a thing that shows who you are when you travel|a person who travels a lot\na bakery|a place where they make and sell bread|a thing that makes bread\nan only child|a child who has no brothers or sisters|a child who is always first\na vegetarian|a person who doesn't eat meat|a shop where they sell vegetables\na compass|a thing that shows you where north is|a place where you find north\na stadium|a place where many people watch sport|a person who watches sport\na twin|a person who was born together with a brother or sister|a thing that comes in pairs\na recipe|a text that tells you how to make food|a place where you eat food`);
const WH = {
  sla: (r, n) => { const x = r.av(vindu(SLW, n, 6)); return V(`Slå sammen til én setning.\n\n<${x[0]}>`, x[1], x.slice(2), [{ t: `<${x[1]}>` }, { t: "Når <who, which> eller <that> kommer inn, skal <she, he, it> og <them> **ut**. Ellers blir det sagt to ganger." }], { ...EN, hint: "Er det en person, en ting, et sted, eller noe noen eier? Pass på at ingenting sies to ganger." }); },
  def: (r, n) => { const x = r.av(vindu(DEF, n, 7)); return V(`Du har glemt ordet, men kan forklare det. Hva er <${x[0]}>?`, x[1], [x[2], ...andre(r, DEF.map(y => y[1]), x[1], 1)], [{ t: `<${stor(x[0])} is ${x[1]}.>` }, { t: "**Trikset:** <It's a person who …>, <It's a thing that …>, <It's a place where …>. Da kommer du alltid videre i en samtale!" }], { ...EN, hint: "Person, ting eller sted?" }); },
  bort: (r, n) => { const l = R(`The book that I read was good.|kan sløyfes|I read the book: that = objekt\nThe girl who won is my cousin.|må være med|the girl won: who = subjekt\nThe cake that Mum made was delicious.|kan sløyfes|Mum made the cake: that = objekt\nThe dog that barked was old.|må være med|the dog barked: that = subjekt\nThe man who we met was from Wales.|kan sløyfes|we met the man: who = objekt\nThe car that hit the tree was red.|må være med|the car hit the tree: that = subjekt\nThe song that she sang was sad.|kan sløyfes|she sang the song: that = objekt\nPeople who smile a lot live longer, some say.|må være med|people smile: who = subjekt`), x = r.av(l); return V(`Kan du sløyfe <${/who/.test(x[0]) ? "who" : "that"}> i denne setningen?\n\n<${x[0]}>`, x[1] === "kan sløyfes" ? "Ja, det går fint uten." : "Nei, det må være med.", [x[1] === "kan sløyfes" ? "Nei, det må være med." : "Ja, det går fint uten."], [{ t: x[1] === "kan sløyfes" ? "Det står et nytt subjekt rett etter, så ordet kan sløyfes. På norsk er det likt: «boka (som) jeg leste»." : "Ordet er subjektet for verbet som kommer etter. Uten det blir setningen ødelagt. På norsk er det likt: «jenta **som** vant»." }], { hint: "Oversett til norsk. Kan du sløyfe «som»?" }); }
};
ferdighet({
  ...T7, id: "e7-who", kap: "Verb og presise setninger", navn: "Who, which, that, whose", ikon: "🪝", om: "Hekt setninger sammen, og forklar ord du har glemt.",
  forklar: () => [
    { t: "Det norske ordet «som» har flere varianter på engelsk. **Personer** får <who>, **ting** får <which>, og <that> kan brukes om begge.", f: spalter([["who", "bla", ["<the girl who won>"]], ["which", "gronn", ["<the book which I read>"]], ["that", "oransje", ["<the girl that won>", "<the book that I read>"]]]) },
    { t: "Slik hekter du to setninger sammen. Se at <she> forsvinner!", f: linjer([["I have a friend.", ["She", "rod"], "can juggle."], ["I have a friend", ["who", "gronn", "i stedet for she"], "can juggle."]]) },
    { t: "<Whose> viser hvem som **eier** noe, og <where> peker på et **sted**.", f: linjer([["the boy", ["whose", "bla", "hvis"], "dog can dance"], ["the café", ["where", "gronn", "der"], "we met"]]) },
    { t: "**Vanlig feil:** <What> betyr «hva», aldri «som».", f: feilrett([["The film what I saw was good.", "The film that I saw was good."]]) },
    { t: "**Supertriks:** Har du glemt et ord? Forklar det! <It's a thing that you boil water in.> Da skjønner alle at du mener en kjele til tevann.", f: prat("Max: I need a … It's a thing that you boil water in.\nMr Hill: A kettle? Here you are!") }
  ],
  oppgave: grader([[B.fyll(WHO), WH.def, B.fyll(WHO), WH.sla], [B.fyll(WHO), WH.def, WH.sla, B.velg(WHO)], [B.fyll(WHO), WH.sla, WH.def, B.finn(WHO), WH.bort], [B.rett(WHO), WH.sla, B.fylle(WHO, 2), WH.bort, WH.def], [B.rett(WHO), WH.bort, B.fylle(WHO, 3), B.flere(WHO), WH.sla]])
});
/* ---------- Setningsledd og setningstyper ----------  S V O A P (P = predikativ, hvordan/hva subjektet er) */
const LED7 = R(`
The old captain:S / told:V / us:I / a strange story:O.
My cousin:S / is:V / a carpenter:P.
Last winter:A / the river:S / froze:V.
The children:S / were:V / very tired:P.
The girl with the red bag:S / has forgotten:V / her umbrella:O.
Grandma:S / gave:V / me:I / her old camera:O.
The soup:S / smells:V / wonderful:P.
During the night:A / somebody:S / had moved:V / the boat:O.
Everyone in our class:S / wants to visit:V / the museum:O.
Kofi and his sister:S / became:V / good friends:P.
On Monday:A / the head teacher:S / will show:V / the parents:I / the new library:O.
The book on the top shelf:S / belongs to:V / my uncle:O.
My little brother:S / is feeding:V / the ducks:O / in the park:A.
A tall woman in a blue coat:S / opened:V / the door:O / slowly:A.
Suddenly:A / the lights:S / went out:V.
Our neighbours:S / have sent:V / us:I / a postcard:O / from Kenya:A.
`).map(([s]) => { const t = /[.!]$/.exec(s)[0]; return { b: s.replace(/[.!]$/, "").split(" / ").map(x => { const i = x.lastIndexOf(":"); return [x.slice(0, i), x.slice(i + 1)]; }), t }; });
const LN7 = { S: ["subjektet", "Hvem eller hva gjør eller er noe?"], V: ["verbalet", "Alle verbene som hører sammen."], O: ["det direkte objektet", "Hva eller hvem går det ut over?"], I: ["det indirekte objektet", "Hvem får det?"], P: ["predikativet", "Hva eller hvordan er subjektet?"], A: ["adverbialet", "Når, hvor eller hvordan?"] };
const sL = x => x.b.map(y => y[0]).join(" ") + x.t, lL = x => [{ t: `<${sL(x)}>` }, ...x.b.map(y => ({ t: `**${stor(LN7[y[1]][0])}:** <${y[0]}>. ${LN7[y[1]][1]}` }))];
const VRI = R(`You are ready.|Are you ready?|You aren't ready.
She plays the drums.|Does she play the drums?|She doesn't play the drums.
They went home.|Did they go home?|They didn't go home.
He can swim.|Can he swim?|He can't swim.
Mei has eaten.|Has Mei eaten?|Mei hasn't eaten.
We will win.|Will we win?|We won't win.
Bilal likes cheese.|Does Bilal like cheese?|Bilal doesn't like cheese.
The bus was late.|Was the bus late?|The bus wasn't late.
You saw the film.|Did you see the film?|You didn't see the film.
Your parents work here.|Do your parents work here?|Your parents don't work here.
The dog has found the ball.|Has the dog found the ball?|The dog hasn't found the ball.
Ella wrote the letter.|Did Ella write the letter?|Ella didn't write the letter.
It is raining.|Is it raining?|It isn't raining.
They should wait.|Should they wait?|They shouldn't wait.
He takes the bus to school.|Does he take the bus to school?|He doesn't take the bus to school.
She bought a new guitar.|Did she buy a new guitar?|She didn't buy a new guitar.`);
const lang = s => s.replace(/won't/, "will not").replace(/can't/, "cannot").replace(/n't/, " not");
const ORD7 = bank(`
Yesterday [I bought|bought I] a new book.|v2||=I bought a new book yesterday.
Do you know [where she lives|where lives she|where does she live]?|ind
I don't know [what time it is|what time is it|what is time it].|ind
[Never have I|I never have been|Never I have] seen such a big cake!|never
She always [reads|is read] before she goes to bed.|van
Can you tell me [how old you are|how old are you|how you are old]?|ind
In 2024 [my family moved|moved my family] to Norway.|v2||=My family moved to Norway in 2024.
He asked [if I was hungry|if was I hungry|was I hungry if].|ind||whether I was hungry/me if I was hungry
I [really like|like really] this song.|midt
We [have already eaten|have eaten already the|already have eat] lunch.|midt||already have eaten/have eaten/=We have eaten lunch already./=We have already eaten the lunch.
She gave [him the book|the book him|him to the book].|io||the book to him
She gave [the book to him|to him the book it|the book for him].|io||him the book/it to him
First [we visited|visited we] the castle.|v2||=We visited the castle first./=We first visited the castle.
I wonder [why the door is open|why is the door open|why open is the door].|ind
They [play tennis every Friday|play every Friday tennis|every Friday play tennis they].|ordn||=Every Friday they play tennis.
`.split("\n").filter(x => !/^\[Never have|^She always \[/.test(x)).join("\n"), { v2: "Begynner setningen med tid, står subjektet likevel **foran** verbet: <Yesterday I bought>. På norsk snur vi.", ind: "Spørsmål **inni** en setning har vanlig ordstilling: <where she lives>. Ingen <do>, og ikke snu.", midt: "Ord som <really, already, always> står foran hovedverbet, men etter det første hjelpeverbet.", io: "To måter: <give him the book> eller <give the book to him>.", ordn: "Verb + objekt + tid. Ikke sett noe mellom verbet og objektet." }, "Finn subjektet først. Står det foran verbet?");
const LB7 = byggbank(`
Do you know / where / she / lives?|does she, live|Vet du hvor hun bor?
Last summer / we / rented / a small boat.|rent|I fjor sommer leide vi en liten båt.
My grandmother / gave / me / her old watch.|to me|Bestemor ga meg den gamle klokka si.
I / have never / seen / such / a big fish.|never have, saw|Jeg har aldri sett en så stor fisk.
Can / you / tell me / what time / it is?|is it|Kan du si meg hvor mye klokka er?
On Saturdays / my dad / usually / makes / pancakes.|make|På lørdager lager pappa vanligvis pannekaker.
I don't know / why / he / is / so angry.|does he|Jeg vet ikke hvorfor han er så sint.
Did / your team / win / the match / yesterday?|won|Vant laget ditt kampen i går?
She / always / forgets / her keys.|forget|Hun glemmer alltid nøklene sine.
After the film / everybody / was / very quiet.|were|Etter filmen var alle veldig stille.
We / showed / the tourists / the way / to the harbour.|to them|Vi viste turistene veien til havna.
`, "Subjekt foran verbal, også når setningen starter med tid. Spørsmål inni en setning snur ikke.");
const L7 = {
  finn: (r, n) => { const x = r.av(vindu(LED7, n)), k = r.av(x.b.map(y => y[1]).filter(q => n > 2 || q !== "I")), i = x.b.findIndex(y => y[1] === k); return { type: "merk", sp: `Trykk på **${LN7[k][0]}**.`, biter: x.b.map((y, j) => y[0] + (j === x.b.length - 1 ? x.t : "")), svar: [i], ...EN, losning: lL(x), hint: LN7[k][1] }; },
  hva: (r, n) => { const x = r.av(vindu(LED7, n)), y = r.av(x.b); return V(`<${sL(x)}>\n\nHva slags ledd er <${y[0]}>?`, LN7[y[1]][0], r.trekk(Object.keys(LN7).filter(k => k !== y[1] && !(k === "I" && y[1] === "O") && !(k === "O" && y[1] === "I" && n < 3)), 3).map(k => LN7[k][0]), lL(x), { hint: "Finn verbalet først. Still så spørsmålene: Hvem? Hva? Når, hvor, hvordan?" }); },
  par: (r, n) => { const x = r.av(vindu(LED7, n).filter(z => z.b.length > 2)); return PA("Koble delen av setningen til navnet på leddet.", x.b.map(y => [`<${y[0]}>`, LN7[y[1]][0]]), lL(x), { hint: "Begynn med verbalet." }); },
  spor: (r, n) => { const x = r.av(vindu(VRI, n)); return TE(`Gjør om til et spørsmål.\n\n<${x[0]}>`, x[1], [{ t: `<${x[1]}>` }, { t: /^(Do|Does|Did)/.test(x[1]) ? "Uten hjelpeverb henter vi <do, does> eller <did>. Hovedverbet blir da i grunnform." : "Hjelpeverbet eller <be> flyttes fram foran subjektet." }], { ...EN, hint: /^(Do|Does|Did)/.test(x[1]) ? "Her er det ikke noe hjelpeverb. Hva må du hente?" : "Hvilket verb kan flyttes helt fram?" }); },
  nekt: (r, n) => { const x = r.av(vindu(VRI, n)); return TE(`Si det motsatte med <not>.\n\n<${x[0]}>`, [x[2], lang(x[2]), lang(x[2]).replace("cannot", "can not"), ...(/^(You|It|We|They|He|She) (aren't|isn't) /.test(x[2]) ? [x[2].replace(/ (aren't) /, "'re not ").replace(/ (isn't) /, "'s not ")] : [])], [{ t: `<${x[2]}>` }, { t: /(do|does|did)n't/.test(x[2]) ? "Uten hjelpeverb trengs <don't, doesn't> eller <didn't> + grunnform." : "<Not> eller <n't> rett etter hjelpeverbet eller <be>." }], { ...EN, hint: "Er det et hjelpeverb der? Hvis ikke, trenger du <do, does> eller <did>." }); },
  type: (r, n) => { const x = r.trekk(VRI, 6), g = r.trekk(R(`Close the window, please.|3\nLook out!|3\nDon't touch that!|3\nWait for me!|3\nPass me the salt, please.|3`), 2), t = [...x.slice(0, 2).map(y => [y[0], 0]), ...x.slice(2, 4).map(y => [y[1], 1]), ...g.map(y => [y[0], 2])]; return SO("Hva slags setning er det?", ["forteller noe", "spør om noe", "ber om noe"], t, [{ t: "Forteller: subjekt først. Spør: hjelpeverb først. Ber om noe: verbet først, uten subjekt." }], { ...EN, hint: "Se på det første ordet i setningen." }); }
};
ferdighet({
  ...T7, id: "e7-ledd", kap: "Riktig og ryddig språk", navn: "Inside the sentence", ikon: "🧩", om: "Finn leddene, og bygg ulike typer setninger.",
  forklar: () => [
    { t: "Du kjenner subjekt, verbal og objekt. Nå kommer to nye: Den som **får** noe, er det indirekte objektet, og det du **er**, er predikativet.", f: linjer([[["Grandma", "bla", "subjekt"], ["gave", "rod", "verbal"], ["me", "oransje", "ind. objekt"], ["a camera", "gronn", "dir. objekt"], "."], [["The soup", "bla", "subjekt"], ["smells", "rod", "verbal"], ["wonderful", "oransje", "predikativ"], "."]]) },
    { t: "Tre typer setninger, og tre ulike starter:", f: tab([["Setningen …", "Starter med"], ["forteller noe", "subjektet: <She can swim.>"], ["spør om noe", "hjelpeverbet: <Can she swim?>"], ["ber om noe", "verbet: <Swim faster!>"]]) },
    { t: "Er det ikke noe hjelpeverb? Da henter vi <do, does> eller <did>. Det tar over tiden, så hovedverbet blir i grunnform.", f: linjer([["She", ["went", "rod"], "home."], [["Did", "gronn", "tar fortiden"], "she", ["go", "rod", "grunnform"], "home?"]]) },
    { t: "**En lumsk feil:** Spørsmål *inni* en setning skal **ikke** snus.", f: feilrett([["Do you know where lives she?", "Do you know where she lives?"], ["I don't know what is it.", "I don't know what it is."]]) }
  ],
  oppgave: grader([[L7.finn, L7.type, B.fyll(ORD7), L7.finn], [L7.finn, L7.hva, L7.type, byggSetn(LB7), B.fyll(ORD7)], [L7.hva, L7.par, L7.spor, byggSetn(LB7), B.velg(ORD7)], [L7.par, L7.spor, L7.nekt, B.rett(ORD7), byggSetn(LB7), L7.finn], [L7.par, L7.spor, L7.nekt, B.rett(ORD7), B.flere(ORD7)]])
});

/* ---------- Typiske norske feil ---------- */
const NFEIL = bank(`
I am [looking forward|gladding me|happy me] to the party.|glede
It is [me who|I that|me which] must go.|som
I [think|mean] it's going to rain.|mean||believe/hope/guess/suppose/know/bet/'m sure/am sure
What does this word [mean|think]?|mean2
She [learned|taught] to ski when she was four.|laere
My uncle [taught|learned] me to ski.|laere2
Can I [borrow|lend] your bike?|laane||use/have/take/ride/=Can you lend me your bike?
I'll [lend|borrow] you my bike.|laane||loan/give/=You can borrow my bike.
He is [good at|good in|flink to] maths.|flink
I [have|am] a headache.|vondt||'ve got/have got/had/got/'ve
[It|There] is a dog in the garden.|there
There were [three|three pieces] people in the car.|stk
I'm [bored|boring]. There is nothing to do.|ed
The film was so [boring|bored] that I fell asleep.|ed||long
We have [the same|same the] opinion.|same
There are twenty [people|persons|peoples] here.|folk
[In|On] the picture you can see a boat.|bilde
He has [a lot to do|very to do|much to make].|mye||much to do/lots to do/a lot of things to do/very much to do/so much to do/a lot of work to do/plenty to do
I want [you to help|that you help|you help] me.|want
She said [that|at] she was tired.|at||=She said she was tired.
They live [near|in the near of] the school.|naer||close to/by/next to/nearby/near to
I'm [afraid of|afraid for|scared for] spiders.|redd||scared of/frightened of/terrified of/frightened by
What [is the time|is the clock]?|klokka||time is it/'s the time
I've got [toothache|pain in tooth].|vondt||a toothache/a pain in my tooth/pain in my tooth/pain in a tooth/=I have toothache./=I have a toothache.
[There are|It is|They is] many cars in the street.|there
I [remember|remind] my first day at school.|rem
Can you [remind|remember] me to buy milk?|rem
It [depends on|comes on|depends of] the weather.|kommer||depends upon/=That depends on the weather.
`.split("\n").filter(x => !/^It is \[me who|^\[It\|There\] is a dog/.test(x)).join("\n") + "\n[There|It] is a dog in the garden.|there", { glede: "«Å glede seg til» er <look forward to>.", mean: "«Jeg mener/tror» er <I think>. <Mean> brukes om hva noe betyr.", mean2: "<Mean> = bety: <What does it mean?>", laere: "Å lære noe **selv** er <learn>.", laere2: "Å lære bort til **andre** er <teach – taught>.", laane: "<Borrow> = få låne. <Lend> = låne bort.", flink: "Flink i/til = <good at>.", vondt: "Vondt: <I have (got) a headache / toothache>.", there: "«Det er» + noe nytt = <there is> (én) eller <there are> (flere).", stk: "<Three people>. Vi sier aldri <pieces> om folk.", ed: "<Bored> er slik du **føler** deg. <Boring> er det som **gjør** deg det.", same: "Samme = <the same>, alltid med <the> foran.", folk: "Flere mennesker er nesten alltid <people>.", bilde: "«På bildet» er <in the picture>.", mye: "«Mye å gjøre» = <a lot to do>.", want: "<Want> + noen + <to>: <I want you to help me>.", at: "«At» heter <that>. Det engelske <at> betyr «ved».", naer: "«I nærheten av» er rett og slett <near>.", redd: "Redd for = <afraid of> eller <scared of>.", klokka: "<What time is it?> eller <What is the time?>", rem: "<Remember> = huske. <Remind> = minne noen på noe.", kommer: "«Det kommer an på» = <it depends on>." }, "Ikke oversett ord for ord. Hva har du hørt engelsktalende si?");
const TOB7 = R(`Jeg gleder meg til sommeren.|I'm looking forward to the summer.|I'm glad me to the summer.|I'm looking forward at the summer.
Det er tre bøker på bordet.|There are three books on the table.|It is three books on the table.|They are three books on the table.
Kan du lære meg å spille gitar?|Can you teach me to play the guitar?|Can you learn me to play the guitar?|Can you teach me play guitar?
Hun er flink til å tegne.|She is good at drawing.|She is good to draw.|She is flink in drawing.
Jeg vil at du skal komme.|I want you to come.|I want that you shall come.|I will that you come.
Han er tolv år gammel.|He is twelve years old.|He has twelve years.|He is twelve year old.
Det kommer an på været.|It depends on the weather.|It comes on the weather.|It depends from the weather.
Vi var fire stykker.|There were four of us.|We were four pieces.|It was four of us pieces.
Jeg bryr meg ikke.|I don't care.|I don't bry me.|I care me not.
Ha det bra!|Goodbye! Take care!|Have it good!|Has it well!
Hvordan ser han ut?|What does he look like?|How does he look out?|How looks he out?
Unnskyld at jeg er sen.|I'm sorry I'm late.|Excuse that I am late.|Sorry that I be late.
Jeg har ikke råd til den sykkelen.|I can't afford that bike.|I haven't advice to that bike.|I don't have council for that bike.
Vi hadde det gøy.|We had fun.|We had it fun.|We had a funny.`);
const NF = {
  tob: (r, n) => { const x = r.av(vindu(TOB7, n, 8)); return V(`Hva er god engelsk for «${x[0]}»?`, x[1], x.slice(2), [{ t: `<${x[1]}>` }, { t: "De andre er oversatt ord for ord fra norsk, og da blir det rart." }], { ...EN, hint: "Tenk på meningen, og på setninger du har hørt på engelsk." }); },
  brev: (r, n) => { const l = R(`Hi Ben! I am twelve years old. I am good [in] football. See you soon!|in|at|Flink i = <good at>.\nHello! My big brother [learned] me to swim. It was fun.|learned|taught/helped|Han lærte bort: <taught>.\nThe film was three hours long. I was so [boring]!|boring|bored|Slik han følte seg: <bored>.\nWe went to a zoo. [It] were many animals there.|It|There|«Det var» + noe nytt = <there were>.\nCan I [lend] your pencil? I forgot mine.|lend|borrow/use/have/take|Få låne = <borrow>.\nThere were twelve [persons] at my party, and we ate pizza.|persons|people|Flere mennesker = <people>.\nShe said [at] she liked my drawing. I was very happy.|at|that|«At» = <that>.\nI am looking forward [for] your visit. We can go fishing.|for|to|<Look forward to>.\nI don't like snakes. I am afraid [for] them.|for|of|Redd for = <afraid of>.\nWe can go swimming. It depends [of] the weather.|of|on/upon|Kommer an på = <depends on>.\n[On] this picture you can see my grandparents.|On|In|På bildet = <in the picture>.\nDid you [remind] your swimsuit? We are going to the pool.|remind|remember/bring/pack/forget|Huske = <remember>.`), y = r.av(vindu(l, n, 8)), ok = y[2].split("/"), x = [y[0], y[1], ok[0], y[3]]; return n > 3 ? TE(`Ett ord i meldingen er feil. Skriv det riktige ordet i stedet.\n\n<${x[0].replace(/[[\]]/g, "")}>`, ok, [{ t: `Feilen er <${x[1]}>. Det skal være <${x[2]}>.` }, { t: x[3] }], { ...EN, hint: "Les én setning om gangen. Er noe oversatt rett fra norsk?" }) : { type: "merk", sp: "Trykk på ordet som er feil i meldingen.", tekst: x[0], ...EN, hint: "Er noe oversatt rett fra norsk?", losning: [{ t: `Feilen er <${x[1]}>. Det skal være <${x[2]}>.` }, { t: x[3] }] }; }
};
ferdighet({
  ...T7, id: "e7-feil", kap: "Riktig og ryddig språk", navn: "Norwenglish: stop it!", ikon: "🇳🇴", om: "Finn feilene nordmenn ofte gjør på engelsk.",
  forklar: () => [
    { t: "Når vi oversetter ord for ord, blir det «norwenglish». Folk skjønner oss som regel, men noen ganger blir det ganske morsomt.", f: feilrett([["We were four pieces.", "There were four of us."], ["I'm looking forward at it.", "I'm looking forward to it."]]) },
    { t: "Norsk har ett ord der engelsk har to. Lær dem som par:", f: tab([["Norsk", "Den ene", "Den andre"], ["lære", "<learn> (selv)", "<teach> (bort)"], ["låne", "<borrow> (få)", "<lend> (gi)"], ["huske", "<remember>", "<remind> (minne på)"]]) },
    { t: "«Det er» blir <there is> når du forteller at noe **finnes**. <It is> brukes når noe alt er kjent.", f: linjer([[["There is", "gronn", "det finnes"], "a cat on the roof."], [["It is", "bla", "katten"], "very old."]]) },
    { t: "**Bored eller boring?** <-ed> er følelsen, <-ing> er grunnen til den. Sier du <I am boring>, sier du at du er en kjedelig person!", f: feilrett([["I am boring.", "I am bored."]]) }
  ],
  oppgave: grader([[B.fyll(NFEIL), NF.tob, NF.brev, B.fyll(NFEIL)], [B.fyll(NFEIL), NF.tob, NF.brev, B.velg(NFEIL)], [B.fyll(NFEIL), NF.tob, NF.brev, B.velg(NFEIL), B.finn(NFEIL)], [B.rett(NFEIL), NF.tob, NF.brev, B.fylle(NFEIL, 2), B.finn(NFEIL)], [B.rett(NFEIL), NF.brev, B.fylle(NFEIL, 3), B.flere(NFEIL), NF.tob]])
});

/* ---------- Tegnsetting og direkte tale ----------  riktig | feil | feil | regel */
const TGN = R(`
"I'm hungry," said Max.|"I'm hungry", said Max.|"I'm hungry" said Max.|I'm hungry, "said Max."|tale1
"Where is my hat?" asked Mei.|"Where is my hat"? asked Mei.|"Where is my hat?", asked Mei.|"Where is my hat." asked Mei?|tale2
Bilal said, "Let's go home."|Bilal said "let's go home".|Bilal said: – Let's go home.|Bilal said, Let's go home.|tale3
"Stop!" shouted the guard.|"Stop"! shouted the guard.|"Stop!" Shouted the guard.|"Stop, shouted the guard!"|tale2
We bought apples, bread and milk.|We bought apples bread and milk.|We bought, apples, bread and milk.|We bought apples; bread; and milk.|liste
I live in Oslo, but I was born in India.|I live in Oslo. but I was born in India.|I live in oslo, but I was born in India.|I live in Oslo but, I was born in India.|men
We have English on Tuesdays.|We have english on Tuesdays.|We have English on tuesdays.|we have English on Tuesdays.|stor
My birthday is in March.|My birthday is in march.|My Birthday is in March.|my birthday is in March.|stor
She speaks French and Norwegian.|She speaks french and norwegian.|She speaks French and norwegian.|she speaks French and Norwegian.|stor
It's raining, isn't it?|Its raining, isn't it?|It's raining isnt it?|It's raining, is'nt it?|apo
We don't know the answer.|We do'nt know the answer.|We dont know the answer.|We dont' know the answer.|apo
The dog wagged its tail.|The dog wagged it's tail.|The dog wagged its' tail.|The dog wagged his's tail.|its
However, the shop was closed.|However the shop, was closed.|However; the shop was closed.|, However the shop was closed.|innl
"Can I come in?" she asked quietly.|"Can I come in"? she asked quietly.|"Can I come in?" She asked quietly.|"Can I come in," she asked quietly?|tale2
"No," he said, "I won't tell you."|"No, he said, I won't tell you."|"No" he said "I won't tell you."|"No," He said, "I won't tell you."|tale4
Mr Hill, our teacher, is from Wales.|Mr Hill our teacher, is from Wales.|mr hill, our teacher, is from Wales.|Mr Hill our teacher is, from Wales.|innskudd
If it rains, we'll stay at home.|If it rains we'll, stay at home.|If, it rains we'll stay at home.|If it rains. We'll stay at home.|if
My friends' house is near the school. (two friends)|My friend's house is near the school. (two friends)|My friends's house is near the school. (two friends)|My friends house is near the school. (two friends)|eier
`);
const TGR = { tale1: "Det som blir sagt, står i anførselstegn, og kommaet kommer **inni** dem.", tale2: "Spørsmålstegn og utropstegn står **inni** anførselstegnene. <Said, asked> får liten bokstav.", tale3: "Kommer <said> først, setter du komma, og så anførselstegn og stor bokstav. På norsk kan vi bruke tankestrek, men det gjør vi ikke på engelsk.", tale4: "Når replikken deles i to, må anførselstegnene lukkes og åpnes igjen. <He> får liten bokstav.", liste: "Komma mellom tingene i en liste. Foran <and> er det valgfritt.", men: "Komma foran <but> når det kommer en ny hel setning.", stor: "Språk, land, ukedager og måneder har **stor** bokstav på engelsk. Det er annerledes enn på norsk!", apo: "Apostrofen står der bokstaver er **borte**: <do not – don't>.", its: "<Its> uten apostrof betyr «sin».", innl: "Komma etter ord som <However, Finally> og <First> når de starter setningen.", innskudd: "En ekstra opplysning midt i setningen får komma på **begge** sider.", if: "Starter setningen med <If> eller <When>, kommer komma etter den delen.", eier: "Flere eiere som slutter på s: bare apostrof." };
const STORB = R(`on monday|on Monday|1\nin the morning|in the morning|0\nin july|in July|1\nin the summer|in the summer|0\nenglish food|English food|1\nmy cousin|my cousin|0\nuncle sam|Uncle Sam|1\na scottish song|a Scottish song|1\nthe river thames|the River Thames|1\na big city|a big city|0\nmr khan|Mr Khan|1\nour teacher|our teacher|0\nan indian restaurant|an Indian restaurant|1\nat christmas|at Christmas|1\nin spring|in spring|0\na polish car|a Polish car|1`);
const TALE = R(`I am tired|Max|said|.\nWhere are we going|Mei|asked|?\nWatch out|the driver|shouted|!\nI like your hat|Nora|said|.\nCan you help me|the old man|asked|?\nWe won|Kofi|shouted|!\nIt is getting late|Grandma|said|.\nWho wants cake|Bilal|asked|?\nDon't touch it|Mum|shouted|!\nI have never been here before|Ella|said|.`);
const TG = {
  velg: (r, n) => { const x = r.av(vindu(TGN, n)); return V("Hvilken setning er riktig skrevet?", x[0], n < 3 ? [x[1], x[2]] : [x[1], x[2], x[3]], [{ t: `<${x[0]}>` }, { t: e(TGR[x[4]]) }], { ...EN, hint: "Sjekk ett tegn om gangen: store bokstaver, komma, apostrof, anførselstegn." }); },
  rett: (r, n) => { const l = vindu(TGN.filter(x => !/^tale/.test(x[4]) && !/two friends/.test(x[0]) && !["liste", "innskudd"].includes(x[4])), n), x = r.av(l), f = r.av([x[1], x[2]]); return TE("Skriv setningen riktig.", x[4] === "men" ? [x[0], x[0].replace(", but", ". But"), x[0].replace(", but", " but")] : x[0], [{ t: `<${x[0]}>` }, { t: TGR[x[4]] }], { ...EN, noye: true, start: f, hint: "Se etter store bokstaver, komma og apostrofer." }); },
  tale: (r, n) => { const [t, h, v, z] = r.av(vindu(TALE, n, 7)), s = `"${t}${z === "." ? "," : z}" ${v} ${h}.`; return V(`${/^the /.test(h) ? `<${stor(h)}>` : h} sier: <${t}${z}> Hvordan skriver du det i en fortelling?`, s, [`"${t}"${z === "." ? "," : z} ${v} ${h}.`, `${t}${z === "." ? "," : z} "${v} ${h}."`, `"${t}${z === "." ? "," : z}" ${stor(v)} ${h}.`], [{ t: `<${s}>` }, { t: TGR[z === "." ? "tale1" : "tale2"] }], { ...EN, hint: "Alt som blir sagt, også tegnet til slutt, står inni anførselstegnene." }); },
  bygg: (r, n) => { const [t, h, v, z] = r.av(vindu(TALE, n, 7)), k = z === "." ? "," : z; return { type: "bygg", sp: `Hvem sier hva? Bygg setningen med riktig tegnsetting.\n\n${stor(h.replace(/^the /, "<The> ").replace(/> (.*)$/, " $1>"))}: ${t}${z}`, svar: [`"${t}${k}"`, v, `${h}.`], ekstra: [`"${t}"${k}`, `${stor(v)}`], skille: " ", ...EN, hint: "Tegnet som hører til replikken, står inni anførselstegnene. Hva med bokstaven i verbet?", losning: [{ t: `<"${t}${k}" ${v} ${h}.>` }, { t: TGR[z === "." ? "tale1" : "tale2"] }] }; },
  store: (r, n) => { const a = r.trekk(STORB.filter(x => x[2] === "1"), 3), b = r.trekk(STORB.filter(x => x[2] === "0"), 3); return SO("Trenger uttrykket en stor bokstav på engelsk?", ["ja", "nei"], [...a.map(x => [x[0], 0]), ...b.map(x => [x[0], 1])], [{ t: `Slik skal det være: <${a.map(x => x[1]).join(", ")}>.` }, { t: "Navn, titler, språk, folk, ukedager, måneder og høytider har stor bokstav. Årstider har liten." }], { ...EN, hint: "På norsk skriver vi «engelsk» og «mandag» med liten bokstav. Det gjelder ikke på engelsk!" }); },
  skrivStor: (r, n) => { const x = r.av(vindu(STORB.filter(y => y[2] === "1"), n, 7)); return TE(`Skriv riktig, med store bokstaver der de trengs.\n\n<${x[0]}>`, [x[1], stor(x[1])], [{ t: `<${x[1]}>` }, { t: "Navn, titler, språk, folk, ukedager, måneder og høytider har stor bokstav på engelsk." }], { ...EN, noye: true, hint: "Navn, språk, folk, dager og måneder." }); }
};
ferdighet({
  ...T7, id: "e7-tegn", kap: "Riktig og ryddig språk", navn: "Commas, capitals and quotes", ikon: "❝", om: "Tegnsetting, store bokstaver og direkte tale.",
  forklar: () => [
    { t: "Når noen snakker i en engelsk fortelling, bruker vi **anførselstegn**. Alle tegn som hører til replikken, står **inni**.", f: linjer([[["\"I'm hungry,\"", "bla", "replikken"], "said Max."], [["\"Where is it?\"", "gronn", "spørsmålstegn inni"], "asked Mei."]]) },
    { t: "Engelsk er rausere med store bokstaver enn norsk: språk, folk, ukedager og måneder skal ha det.", f: tab([["Norsk", "Engelsk"], ["på mandag", "<on Monday>"], ["i juli", "<in July>"], ["engelsk mat", "<English food>"]]) },
    { t: "Komma er en liten pause. Du trenger det i lister, foran <but> med en ny setning, og etter <First, However> og <If …>-delen.", f: linjer([["If it rains", [",", "rod"], "we'll stay at home."], ["I called him", [",", "rod"], "but he didn't answer."]]) },
    { t: "**Vanlig feil:** Ny replikk uten ny linje. Når en ny person snakker, begynner du på en ny linje.", f: arket("<\"Are you ready?\" asked Dad.>\n\n<\"Almost,\" said Ella.>") }
  ],
  oppgave: grader([[TG.velg, TG.store, TG.tale, TG.velg], [TG.velg, TG.store, TG.tale, TG.skrivStor], [TG.velg, TG.rett, TG.tale, TG.bygg, TG.store], [TG.rett, TG.velg, TG.bygg, TG.tale, TG.skrivStor], [TG.rett, TG.velg, TG.rett, TG.bygg]])
});
/* ---------- Samtaler om det du er opptatt av ---------- */
const SAM7 = samtaler(`
@ Du har fått en ny elev fra Canada i klassen.
You: …
Emily: Yes, we moved here last week. It's a bit strange, but everyone is kind.
= Hi! I'm Jonas. Are you new here? | You are from Canada, right? Say something! | Who are you? What do you want? || Si hvem du er, og still et enkelt spørsmål. Da er samtalen i gang.
@ Samtalen holder på å stoppe.
Ben: I play ice hockey.
You: …
= Cool! How long have you played? | OK. Is that all? | I don't. Can we go and get some food now? || Et **oppfølgingsspørsmål** holder samtalen i gang. Spørsmål med <how> og <why> gir lengre svar enn ja og nei.
@ Du er uenig, men vil være grei.
Aisha: I think zoos should be closed.
You: …
= I see what you mean, but some zoos help endangered animals. | That's wrong. You don't know anything about wild animals. | Stop it! Zoos are fun, so I'm right. || <I see what you mean, but …> viser at du har lyttet, før du sier din egen mening.
@ Du må gå, men vil ikke være uhøflig.
Bilal: … and then we went to the lake, and then …
You: …
= That sounds great! I have to run, but tell me more tomorrow. | Stop talking now. I don't want to hear any more. | I'm leaving. This is boring, I'm hungry, and you never stop. || Slik avslutter du fint: Si noe hyggelig, forklar at du må gå, og nevn neste gang.
@ Du skjønte ikke et ord vennen din brukte.
Skye: My brother is really stubborn.
You: …
= What does "stubborn" mean? | Really? Is he good at it? | Oh, how nice! Can I try it? || Å spørre er ikke flaut. Later du som du forstår, kan svaret ditt bli helt feil. <Stubborn> betyr sta.
@ Dere snakker om klima.
Max: I don't think one person can change anything.
You: …
= Maybe not alone, but together we can. What do you think we could do? | I don't care about it. Can we talk about football? | You're wrong. Why do you always say things like that? || Si din mening, gi en grunn, og spør tilbake.
@ Vennen din forteller noe trist.
Nora: My grandpa is in hospital.
You: …
= Oh no, I'm sorry to hear that. How is he? | Oh, really? Is the food good there? | OK. My grandpa is fine. Do you want to play? || <I'm sorry to hear that> betyr ikke at du har skyld. Det betyr «så leit å høre».
@ Du husker ikke hva ordet «fyrstikk» heter.
Mr Hill: What do you need?
You: …
= I need a … I don't know the word. It's a small stick that you use to light a candle. | I need a thing. You know, the thing that I need right now. | I need … never mind. I can't say it, so just forget it. || Mangler du ordet, kan du forklare det: Hva ser det ut som, og hva brukes det til?
@ Vennen din har øvd lenge og vant endelig.
Mei: We won the final!
You: …
= Congratulations! You must be so proud. | Good for you, I guess. We won last year. | Happy birthday! I hope you get a cake. || <Congratulations> = gratulerer med noe man har klart. Til bursdag sier vi <Happy birthday>.
@ Du vil dra en stille person med i samtalen.
Kofi: … and that's why I love science fiction.
You: …
= What about you, Ella? What do you like to read? | Why don't you ever say anything, Ella? Are you asleep? | Shall we talk without Ella? || <What about you?> slipper en ny person inn i samtalen.
@ Dere er flere som skal bestemme noe sammen.
Sam: Should we do the project about bees or whales?
You: …
= I'd prefer bees, because we can study them here. What do the rest of you think? | Bees. That's final. Can we start now? | I don't care. Can you do the project without me? || Si hva du vil og hvorfor, og la de andre bli med på å bestemme.
@ Du har misforstått, og vil rydde opp.
Priya: No, I said Thursday, not Tuesday.
You: …
= Oh, I got it wrong. So we're meeting on Thursday at six, right? | No, you said Tuesday! Why don't you ever listen to yourself? | Thursday? Can't you make up your mind? || Gjenta det du nå har forstått. Da er dere sikre på at dere mener det samme.
@ Du skal forklare hvorfor du ikke spiser kjøtt.
Tom: Why don't you eat the chicken?
You: …
= I'm a vegetarian, but the vegetables are delicious! | Because it's a chicken. It has wings. | Why do you eat it? That's horrible. Poor little chicken! || Forklar kort og vennlig. Man kan være uenige om mat uten å kritisere hverandre.
@ Noen på nettet vil møte deg.
Player99: You're nice! Let's meet at the station. Don't tell your parents.
You: …
= No. I don't meet people from the internet. | OK, I won't tell anyone. See you at six. | I'll come, but only if you are nice, too. || Ber noen deg om å holde noe hemmelig for de voksne, skal du **alltid** si nei og fortelle det til en voksen du stoler på.
`);
const REK7 = samtaler2(`
@ To venner diskuterer telefoner i friminuttet.
Ella: Do you think we should be allowed to use phones at break?
Sam: No, I don't. People stop talking to each other.
Ella: That's true, but what if you need to call home?
Sam: You could ask a teacher. That's what they did before.
Ella: Fair point. Maybe one phone day a week would be a good solution.
Sam: Now that's an idea I like!
@ Et intervju med en ung sykkelrytter.
Reporter: Congratulations on your win! How do you feel?
Rider: Thank you! I'm tired, but very happy.
Reporter: When did you start cycling?
Rider: When I was six. My sister taught me.
Reporter: And what is your next goal?
Rider: Right now, my goal is to sleep for ten hours.
@ Bilal har glemt en avtale.
Mei: Where were you yesterday? We waited for an hour!
Bilal: Oh no, I completely forgot. I'm so sorry.
Mei: You could at least have sent a message.
Bilal: You're right. Can I make it up to you?
Mei: Well, you could buy me an ice cream.
Bilal: Deal! Tomorrow after school?
@ Du ringer til et museum.
Museum: City Museum, good morning. How can I help you?
Caller: Good morning. I'd like to bring my class next week. Is that possible?
Museum: Of course. How many of you are there?
Caller: Twenty-four pupils and two teachers.
Museum: That's fine. Would Wednesday at ten suit you?
Caller: Wednesday is perfect. Thank you for your help.
@ En ny nabo.
Mrs Lund: Hello! Are you the family who moved in last week?
Mr Ali: Yes, we are. I'm Hassan, and this is my daughter Amina.
Mrs Lund: Nice to meet you both. I'm Kari. Do you play the violin, Amina?
Amina: Yes, I do. Oh dear, can you hear it through the wall?
Mrs Lund: I can, and I love it. I used to play, too.
Amina: Really? We could play something together one day!
`);
const FASE = [["Starte", ["Hi! Is this seat free?", "Have you been here before?", "I like your T-shirt. Is that a band?", "Did you see the match last night?", "Hello, I don't think we've met."]], ["Holde i gang", ["Really? What happened then?", "How did you learn that?", "That's interesting. Tell me more!", "What about you?", "Why do you think that is?"]], ["Avslutte", ["I have to go now. See you tomorrow!", "It was nice talking to you.", "Let's talk more later.", "Anyway, I'd better go home.", "Thanks for the chat. Take care!"]]];
const OPPF = R(`I've just started playing the cello.|What made you choose the cello?|I have a bike.|Is it?
My family comes from Somalia.|Have you ever been there?|My family comes from a house.|Do you?
I read a really strange book last week.|What was it about?|I read, too, sometimes.|Is it raining?
We're moving to another town in August.|How do you feel about that?|August comes after July and before September.|Is August a month?
I built my own computer.|Wow, was it difficult?|I have a computer in my room.|What is a computer?
I volunteer at a dog shelter on Saturdays.|What do you do there?|Saturday is my favourite day.|Is it Saturday today?
I don't really like football.|What do you like to do instead?|Football is a sport.|Do you like football?
I slept in a tent in the garden last night.|Weren't you cold?|I sleep in a bed.|What is a garden?
My sister wants to become an astronaut.|What does she need to study for that?|My sister is nine years old and has a bike.|Are you an astronaut?
I speak three languages.|Which ones do you speak?|Languages are hard.|Do you speak a language?`);
const MEN = bank(`
In my [opinion|meaning], school should start later.|men||view
I [agree|am agree] with Maya.|agr
I don't think [so|it so].|so
[On the one hand|On one arm], phones are useful. On the other hand, they can disturb us.|hand||On one hand
That's a good [point|dot|spot].|point||question/idea/argument
I see what you [mean|think of], but I still like winter better.|mean||'re saying/are saying/think
What do you think [about|on|at] the new timetable?|about||of
I'd rather [stay|to stay|staying] at home tonight.|rather
It [depends|comes on]. If it's sunny, let's go out.|dep
I'm not [sure|safe] about that.|sure||certain/so sure
You're right, [but|because of|so that] it's also expensive.|but||and/although/though
I couldn't agree [more|much|very]!|more
`, { men: "<In my opinion> = etter min mening.", agr: "<Agree> er et verb: <I agree>.", so: "<I don't think so> = jeg tror ikke det.", hand: "<On the one hand … on the other hand> = på den ene siden … på den andre siden.", point: "<That's a good point> = godt poeng.", mean: "<I see what you mean> = jeg skjønner hva du mener.", about: "<Think about> = synes om.", rather: "<I'd rather> + grunnform = jeg vil heller.", dep: "<It depends> = det kommer an på.", sure: "<Sure> = sikker på noe. <Safe> = trygg.", but: "Du gir den andre rett, og så kommer innvendingen: <but>.", more: "<I couldn't agree more> = jeg er helt enig!" }, "Har du hørt uttrykket før? Prøv å si det høyt.");
const SA7 = {
  fase: (r, n) => { const t = FASE.flatMap(([, l], i) => r.trekk(l, 2).map(x => [x, i])); return SO("Hvor i samtalen passer replikkene?", FASE.map(x => x[0]), t, FASE.map(([a], i) => ({ t: `**${a}:** <${t.filter(y => y[1] === i).map(y => y[0]).join(" ")}>` })), { ...EN, hint: "Åpner replikken noe nytt, spør den videre, eller sier den ha det?" }); },
  oppf: (r, n) => { const x = r.av(vindu(OPPF, n, 7)); return { ...V("Hva kan du si for å holde samtalen i gang?", x[1], x.slice(2), [{ t: `<${x[1]}>` }, { t: "Et godt oppfølgingsspørsmål handler om det den andre **nettopp sa**, og kan ikke bare besvares med ja eller nei." }], { ...EN, hint: "Hvilket svar viser at du har lyttet og er nysgjerrig?" }), fig: prat(`Friend: ${x[0]}\nYou: …`) }; }
};
SA7.oppf = (g => (r, n) => { const o = g(r, n); o.losning[1].t = "Et godt oppfølgingsspørsmål handler om det den andre **nettopp sa**. Da kjenner den andre seg hørt."; return o; })(SA7.oppf);
ferdighet({
  ...T7, id: "e7-samtale", kap: "Snakke og lytte", navn: "Keep the conversation going", ikon: "💬", om: "Start, hold i gang og avslutt samtaler om det du er opptatt av.",
  forklar: () => [
    { t: "En samtale er som pingpong. Svarer du bare <Yes>, faller ballen i gulvet. Slå den tilbake med et **spørsmål**.", f: prat("Ben: I play ice hockey.\nYou: Cool! How long have you played?\nBen: Since I was five. What about you?") },
    { t: "Alle samtaler har tre deler. Lær deg to eller tre setninger til hver.", f: bokser([["Starte", "<Hi! Is this seat free?>", "bla"], ["Holde i gang", "<Really? What happened then?>", "gronn"], ["Avslutte", "<It was nice talking to you.>", "oransje"]]) },
    { t: "Er du uenig? Vis først at du har lyttet. Så kommer **din** mening med en grunn.", f: linjer([[["I see what you mean,", "gronn", "jeg har lyttet"], ["but", "rod"], ["I think …", "bla", "min mening"]]]) },
    { t: "Mangler du et ord, så stopp ikke! Bruk <It's a thing that …>, pek, eller spør: <What's the word for …?> Det gjør voksne også." }
  ],
  oppgave: grader([[replikk(SAM7), SA7.oppf, SA7.fase, samtaleRekke(REK7)], [replikk(SAM7), SA7.oppf, SA7.fase, samtaleRekke(REK7), B.fyll(MEN)], [replikk(SAM7), SA7.oppf, B.fyll(MEN), samtaleRekke(REK7), SA7.fase], [replikk(SAM7), B.fyll(MEN), samtaleRekke(REK7), SA7.oppf, B.fylle(MEN, 2)], [replikk(SAM7), B.rett(MEN), samtaleRekke(REK7), SA7.oppf, B.fylle(MEN, 3)]])
});

/* ---------- Tilpasse språket til mottakeren ----------  uformelt | nøytralt eller formelt | norsk */
const FORM = R(`Hi!|Good morning.|hilsen\nSee ya!|Goodbye.|avskjed\nThanks a lot!|Thank you very much.|takk\nWhat's up?|How are you?|spørre hvordan det går\nCheers, Bilal|Yours sincerely, Bilal Khan|slutt på en melding\nHey Ben,|Dear Mr Hill,|start på en melding\nCan you help me?|Could you please help me?|be om hjelp\nSorry!|I apologise for this.|unnskyldning\nI wanna know …|I would like to know …|si at du vil vite noe\nNo problem!|You're welcome.|svare på takk\nkids|children|barn\nawesome|excellent|kjempebra\nI can't come.|Unfortunately, I am unable to come.|si at du ikke kan\nGimme a sec.|Please wait a moment.|be noen vente\nWrite back soon!|I look forward to hearing from you.|be om svar`);
const MOTT = R(`
Du skriver til en hotellsjef for å få tilbake en genser du glemte.|Dear Sir or Madam, I left a blue jumper in room 12 last weekend. Could you please look for it?|Hey! Room 12 here. I left my jumper. Can u send it???|My jumper is blue, and I like it very much. It was a gift from my grandma, and I miss it every day.|Hotellsjefen kjenner deg ikke. Vær høflig, og ta med det sjefen trenger å vite: hva, hvor og når.
Du sender melding til bestevennen din om kino.|Hey! Wanna see a film tonight? Starts at 7.|Dear Mr Bilal Khan, I am writing to invite you to the cinema.|To whom it may concern: There is a film.|Til en venn kan du være kort og uformell. Et formelt brev ville virket rart.
Du skriver til en forfatter du liker.|Dear Ms Evans, I have just finished your book, and I loved the ending. May I ask you two questions?|Yo! Ur book was ok. Can u answer me?|Dear Ms Evans, Your book has 212 pages and a green cover. It is written in English. That was all.|Vær høflig, fortell hva du likte, og si hvorfor du skriver.
Du skriver takkekort til tanten din i Skottland.|Dear Auntie Fiona, Thanks for the lovely scarf! I wear it every day. Love, Ella|Dear Sir or Madam, I have received one scarf. Yours faithfully, Ella Berg|Scarf ok. Bye.|Til familie er du varm og personlig: <Love, Ella>.
Du søker om å få hjelpe til på et dyresenter.|I am twelve, and I would like to help on Saturdays. I have looked after my neighbour's dog for two years.|I want to pet dogs. When can I come?|Dogs are the best animals in the world!!! Big dogs, small dogs, brown dogs: I love them all, every day.|Fortell hvem du er, hva du kan, og hva du ønsker.
Du legger igjen en lapp til familien på kjøkkenet.|Gone to Max's. Back at 6. Love, Mei|Dear family, I am writing to inform you that I have left the house.|I was here, but now I am not here.|En lapp skal være kort. Hvor er du, og når kommer du?
Du skal klage på et spill som ikke virker.|I bought this game on 3 May, but it stops after five minutes. I would like a refund, please.|This game is rubbish, and so are you!|I like games. My favourite is chess.|Du får lettere hjelp når du er saklig og sier hva du vil: <a refund> er å få pengene tilbake.
Du skriver til rektoren for å foreslå noe.|Dear Ms Hill, I am writing on behalf of class 7B. We would like to suggest a book swap in the library.|Hi! Book swap. Good idea, right?|Hey Ms Hill! The library is boring, lol. We want a book swap. Can u fix it before Friday? Thx! 7B|Si hvem du skriver for, og hva du foreslår. <On behalf of> betyr «på vegne av».
Du svarer en fremmed som har rettet på engelsken din på nettet.|Thanks for the help! I'm still learning.|Mind your own business!!!|Your English is bad, too. Who asked you, anyway?|Rolig og vennlig er alltid lurt på nettet. Mange lærer engelsk, akkurat som du.
Du skriver manus til et rollespill der dronninga kommer på besøk.|Welcome, Your Majesty. Please take a seat.|Hey, Queen! Grab a chair and make yourself at home.|Sit down, lady.|En dronning tiltales <Your Majesty>. Svært formelt.
`);
const TEGNK = R(`lol|laughing out loud: jeg ler\nbtw|by the way: forresten\nidk|I don't know: jeg vet ikke\nbrb|be right back: straks tilbake\ncu|see you: ses\nasap|as soon as possible: så snart som mulig\nthx|thanks: takk\nfyi|for your information: til orientering\nnvm|never mind: glem det\nafk|away from keyboard: borte fra tastaturet`);
const UFORM = /^(See ya|What's up|Cheers|Hey|I wanna|awesome|Gimme|Write back)/, FORMELT = /^(Thank you|Yours|Dear|Could|I apol|I would|Unfort|Please wait|I look)/;
const likt = (a, b) => [/hilsen|start|hvordan/, /avskjed|slutt|svar/].some(q => q.test(a[2]) && q.test(b[2]));   // «Good morning» og «Dear Mr Hill» kan begge erstatte «Hi!»
// To feilsvar, og minst ett er av samme sort (spørsmål eller utsagn) som svaret
const uformL = (r, x) => { const sp = s => /\?$/.test(s), l = FORM.filter(y => !likt(x, y)).map(y => y[1]), a = andre(r, l.filter(s => sp(s) === sp(x[1])), x[1], 1); return [...a, ...andre(r, l, [x[1], ...a], 1)]; };
const MO = {
  sorter: (r, n) => { const p = r.trekk(FORM.filter(x => UFORM.test(x[0])), 3), q = r.trekk(FORM.filter(x => FORMELT.test(x[1]) && !p.includes(x)), 3), l = [...p, ...q], t = [...p.map(x => [x[0], 0]), ...q.map(x => [x[1], 1])]; return SO("Hva passer best til en venn, og hva passer best til en voksen du ikke kjenner?", ["til en venn", "til en du ikke kjenner"], t, l.map(x => ({ t: `${stor(x[2])}: <${x[0]}> til en venn, <${x[1]}> når du vil være mer formell.` })), { ...EN, hint: "Lange, hele setninger er ofte mer formelle enn korte." }); },
  par: (r, n) => { const l = r.trekk(vindu(FORM, n), 4); return PA("Koble det uformelle til det formelle som betyr det samme.", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `${stor(x[2])}: <${x[0]}> – <${x[1]}>` })), { ...EN, hint: "Hva brukes uttrykket til? Finn det andre med samme oppgave." }); },
  velg: (r, n) => { const x = r.av(vindu(MOTT, n, 7)); return V(`${x[0]} Hva passer best?`, x[1], [x[2], x[3]], x[4], { ...EN, hint: "Hvem skal lese det? Kjenner dere hverandre? Hva trenger leseren å vite?" }); },
  om: (r, n) => { const x = r.av(vindu(FORM, n)); return V(`Du skriver til en du ikke kjenner. Hva passer i stedet for dette?\n\n<${x[0]}>`, x[1], uformL(r, x), [{ t: `Det gjelder å ${x[2].replace(/^hilsen$/, "hilse").replace(/^avskjed$/, "si ha det").replace(/^takk$/, "takke").replace(/^start på en melding$/, "begynne en melding").replace(/^slutt på en melding$/, "avslutte en melding").replace(/^unnskyldning$/, "be om unnskyldning").replace(/^barn$/, "snakke om barn").replace(/^kjempebra$/, "si at noe er kjempebra")}: <${x[1]}>` }], { ...EN, hint: "Den må bety det samme, men være litt mer høflig." }); },
  kort: (r, n) => { const l = r.trekk(TEGNK, 4); return PA("Forkortelser på nett. Koble dem til betydningen.", l.map(x => [`<${x[0]}>`, T1(x[1])]), l.map(x => ({ t: `<${x[0]}> = <${x[1].split(": ")[0]}> (${x[1].split(": ")[1]})` })), { hint: "Bokstavene er de første i hvert ord. Slike forkortelser hører hjemme i meldinger til venner, ikke i e-poster til voksne du ikke kjenner." }); },
  feil: (r, n) => { const l = R(`Dear Mr Hill, | I am writing to ask about the school trip. | Can u tell me when we leave? | Yours sincerely, Nora Lie|2|Bruk hele ord: <Can you …> eller <Could you …>.\nDear Ms Khan, | Thank you for the interview last week. | It was awesome lol. | I look forward to hearing from you.|2|<Awesome lol> er for uformelt her. Skriv heller <I enjoyed it very much>.\nHey dude, | I would like to apologise for the broken window. | It was an accident, and I will pay for it. | Yours sincerely, Bilal Khan|0|<Hey dude> passer ikke til resten. Skriv <Dear Mr Lund,>.\nDear Sir or Madam, | We would like to visit your farm in May. | Could you tell me what it costs? | Bye bye, kisses, Max|3|Til en du ikke kjenner, avslutter du med <Yours faithfully> eller <Best regards>.\nDear Dr Evans, | I have read your article about whales. | Gimme more info. | Best regards, Mei Chen|2|<Gimme> er veldig uformelt. Skriv <Could you please send me more information?>\nHi Grandma! | Thank you for the lovely book. | I hereby confirm that I have started reading it. | Lots of love, Ella|2|<I hereby confirm> er kjempeformelt. Til bestemor skriver du <I've started reading it already!>`).map(x => ({ b: x.slice(0, 4).map(y => y.trim()), i: +x[4], h: x[5] })), x = r.av(l); return { type: "merk", sp: "Én del passer ikke med tonen i resten av teksten. Hvilken?", biter: x.b, svar: [x.i], ...EN, losning: x.h, hint: "Er teksten formell eller uformell? Finn delen som ikke passer inn." }; }
};
const T1 = s => { const [a, b] = s.split(": "); return e(`<${a}> (${b})`); };
ferdighet({
  ...T7, id: "e7-mottaker", kap: "Snakke og lytte", navn: "Friend or stranger?", ikon: "🎭", om: "Velg ord som passer til den du snakker med eller skriver til.",
  forklar: () => [
    { t: "Du kler deg ikke likt på stranda og i et bryllup. Slik er det med språk også: Du velger ord etter **hvem** du snakker med.", f: spalter([["Til en venn", "bla", ["<Hey Ben!>", "<Thanks!>", "<See ya!>"]], ["Til en du ikke kjenner", "gronn", ["<Dear Mr Hill,>", "<Thank you very much.>", "<Yours sincerely,>"]]]) },
    { t: "Norsk har nesten bare «du», og vi er ganske direkte. Engelsk har også bare <you>, så der ligger høfligheten i **resten** av setningen.", f: linjer([[["Give me", "rod", "brått"], "the form."], [["Could you please give me", "gronn", "høflig"], "the form?"]]) },
    { t: "Et formelt brev har faste deler: hilsen, hvorfor du skriver, det du lurer på, takk, og en avslutning.", f: arket("<I am writing to ask about the summer camp. Could you please tell me what it costs?>\n\n<I look forward to hearing from you.>\n\n<Yours sincerely, Nora Lie>", { tittel: "{en:Dear Ms Hill,}" }) },
    { t: "**Vanlig feil:** Å blande stilene, for eksempel <Dear Mr Hill, can u help me lol>. Bestem deg først, og hold tonen hele veien." }
  ],
  oppgave: grader([[MO.sorter, MO.velg, MO.par, MO.kort], [MO.sorter, MO.velg, MO.par, MO.kort, MO.om], [MO.velg, MO.om, MO.feil, MO.sorter, MO.par], [MO.velg, MO.feil, MO.om, MO.par, replikk(SAM7.slice(2, 12))], [MO.velg, MO.feil, MO.om, MO.sorter, MO.par]])
});

/* ---------- Lytte ---------- */
const lytte = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), i = l.findIndex(x => /^[?NFMRTOS] /.test(x)); return { om: l[0].slice(1).trim(), tekst: l.slice(1, i).join(" "), q: l.slice(i).map(lesSp) }; });
const lytteoppg = l => (r, n) => { const x = r.av(vindu(l, n)), q = r.av(x.q); return { ...q, sp: `🎧 ${x.om}\n\n${q.sp}`, ...hor(x.tekst), hint: "Hør en gang til, og lytt bare etter det spørsmålet handler om.", losning: [{ t: `Dette ble sagt: <${x.tekst}>` }, ...(q.losning ? [{ t: q.losning }] : [])] }; };
const diktat = l => (r, n) => { const s = r.av(vindu(l, n, 12)); return TE("Lytt, og skriv setningen du hører.", s, [{ t: `<${s}>` }], { ...EN, ...hor(s, `Kan du ikke høre? Bygg setningen av disse ordene: <${r.bland(s.replace(/[.,!?]/g, "").split(" ")).join(" / ")}>`), hint: `Den har ${tallord(s.split(" ").length)} ord. Hør den så mange ganger du vil.` }); };
const LYTT7 = lytte(`
@ En podkast om søvn
Welcome back to Brain Snacks, the podcast for curious people. Today's question is: Why do we dream? The honest answer is that nobody knows for sure. Some scientists think that dreams help us sort our memories. Others believe that they are training for real life.
? What is the podcast about today? | why we dream | why we eat | how to sleep better || <Why do we dream?>
? Do scientists know why we dream? | No, they have different ideas. | Yes, dreams sort our memories. | Yes, dreams are training. || <nobody knows for sure>
? Who is the podcast made for? | curious people | doctors | tired parents || <the podcast for curious people>
@ En klassekamerat holder presentasjon
Hi everyone. I'm going to talk about sign language. Many people think that there is only one sign language in the world, but there are more than a hundred. A deaf person from Norway and a deaf person from Britain can't automatically understand each other.
? What is the talk about? | sign language | English grammar | famous people || <I'm going to talk about sign language.>
? What do many people get wrong? | They think there is only one sign language. | They think you can learn it in only a few days. | They think it is new. || <Many people think that there is only one>
? How many sign languages are there? | more than a hundred | exactly one | about ten || <there are more than a hundred>
@ En beskjed fra kapteinen
This is your captain speaking. We have some bad weather ahead of us, so please go back to your seats and fasten your seat belts. It may get a little bumpy, but there is no danger. We will serve hot drinks when we are through it.
? What should the passengers do now? | sit down and put on their seat belts | order hot drinks before the bad weather comes | look out of the window || <go back to your seats and fasten your seat belts>
? Is it dangerous? | No, only uncomfortable. | Yes, very. | The captain doesn't know. || <there is no danger>
? What does "bumpy" mean here? | The plane will shake. | It will be cold in the plane. | It will be quiet. || Uvær får flyet til å riste.
@ Et intervju med en ung kokk
I started cooking when I was nine, because my dad always burned the food. At first I made pancakes for my little brothers. Last month I cooked for eighty people at a wedding. The secret? Taste everything, and clean as you go.
? Why did she start cooking? | Her dad's food was burned. | She wanted to earn money. | Her school told her to. || <because my dad always burned the food>
? What did she do last month? | cooked at a wedding | got married | opened a restaurant || <I cooked for eighty people at a wedding>
? What advice does she give? | Taste the food and tidy up while you work. | Always make pancakes. | Never let your dad cook alone in the kitchen. || <Taste everything, and clean as you go.>
@ Sportsnyheter
It was a dramatic evening at Hill Park. The home team were two goals down at half-time, but they never gave up. With only one minute left, seventeen-year-old Amina Yusuf scored her third goal. The final score: four–three.
? What was the score at half-time like? | The home team were losing. | The home team were winning. | It was equal. || <two goals down at half-time>
? How many goals did Amina score? | three | one | four || <scored her third goal>
? When was the last goal scored? | just before the end | just after half-time | in the first minute || <With only one minute left>
@ To venner planlegger
OK, so the bus leaves at ten past eight, but it takes almost an hour. If we take the train at half past, we'll be there at nine, too. And there's Wi-Fi on the train. It costs two pounds more, though. Hmm, let's save the money and take the bus.
? How will they travel? | by bus | by train | by car || <let's … take the bus>
? What is better about the train? | It leaves later and has Wi-Fi. | It is cheaper. | It is empty. || Toget går kvart… nei, halv ni og har nett, men koster mer.
? Why don't they choose the train? | It is more expensive. | It is slower. | It is full in the morning. || <It costs two pounds more>
@ En guide på en gård på New Zealand
There are more than four times as many sheep as people in New Zealand. In the 1980s there were more than twenty for every person! This dog here is called Moss. He understands more than thirty different whistles, and he can move two hundred sheep without barking once.
? What was different in the 1980s? | There were many more sheep per person. | There were no dogs. | There were more people than sheep. || <more than twenty for every person>
? How does the farmer tell Moss what to do? | by whistling | by shouting | by ringing a bell || <He understands more than thirty different whistles>
? What is special about the way Moss works? | He doesn't bark. | He sleeps all day. | He is afraid of sheep. || <without barking once>
@ En klage på telefonen
I ordered a pair of size 38 shoes from you two weeks ago. Yesterday I finally got a parcel. The box says 38, but inside there's one 38 and one 39. I don't want my money back. I'd just like to be able to walk straight.
? What is wrong? | The shoes are two different sizes. | The shoes are more expensive than last year. | The parcel never came. || <one 38 and one 39>
? What does the customer want? | a pair of shoes that fit | the money back | a new box || <I don't want my money back.>
? How does the customer sound? | annoyed, but with some humour | very sad | extremely happy || <I'd just like to be able to walk straight> er en spøk.
@ En værmelder forklarer
People often ask me why I was wrong. Well, a forecast is not a promise. When I say there's a seventy per cent chance of rain, it also means that three times out of ten it will stay dry. So don't throw away your umbrella, but don't cancel your picnic either.
? What does the weather forecaster want people to understand? | A forecast is about chances. | A forecast is always right. | Nobody should have picnics. || <a forecast is not a promise>
? How often will it stay dry with a 70% chance of rain? | three times out of ten | seven times out of ten | never || Hundre minus sytti er tretti prosent: tre av ti.
? What should you do about the picnic? | plan it, but bring an umbrella | cancel it, because it will rain | move it to next year || <don't throw away your umbrella, but don't cancel your picnic either>
@ En eldre dame forteller om barndommen
When I was your age, we had one telephone in the whole street. It was in Mrs Brown's house. If somebody called you, she would run out into the street and shout your name. Of course, she knew everybody's secrets. We were very polite to Mrs Brown.
? How many telephones were there in the street? | one | none | one in every house || <we had one telephone in the whole street>
? Why did Mrs Brown know everybody's secrets? | People talked on the phone in her house. | She opened and read everybody's letters. | She was a police officer. || Alle samtalene foregikk hjemme hos henne.
? Why were people so polite to her? | She knew a lot about them. | She was very old and very rich. | She gave them sweets. || Hun kjente alle hemmelighetene deres.
@ En åpningstale på en skole
Some of you have practised for this evening for months. Some of you started yesterday. I won't ask for names. What I do know is that everybody behind this curtain is nervous, and that's a good sign. It means you care.
? Where are they? | at a school show | at a football match | in a shop || <behind this curtain> og <practised for this evening> tyder på en forestilling.
? What does the speaker think about being nervous? | It shows that you care. | It is a problem. | It is childish. || <that's a good sign. It means you care.>
? What does the speaker joke about? | that some have practised very little | that the curtain is ugly | that nobody has come || <Some of you started yesterday. I won't ask for names.>
@ Et råd om nettvett
Before you post a picture of a friend, ask yourself three things. Did they say yes? Would I be happy if it was me? And would I show it to their grandmother? If the answer to one of them is no, don't post it. It takes one second to share and years to forget.
? What is the advice about? | sharing pictures of others | taking better photos | visiting your grandmother || <Before you post a picture of a friend>
? When should you not post the picture? | if one of the answers is no | if it is a good photo | if it is evening || <If the answer to one of them is no, don't post it.>
? What does the last sentence mean? | It's easy to share, but hard to undo. | Sharing takes longer than people think. | People forget quickly. || <one second to share and years to forget>
`.replace("Toget går kvart… nei, halv ni og har nett, men koster mer.", "Toget går senere (<half past> = halv ni) og har nett, men koster mer."));
const DIK7 = L(`
We have already seen that film twice.
She speaks three languages very well.
Could you please close the window?
They were late because of the heavy traffic.
I have never eaten anything so strange.
The government has decided to build a new school.
He asked me if I wanted to join the team.
You should always wear a helmet when you cycle.
My grandmother used to live on a farm.
We're looking forward to seeing you next week.
If it rains tomorrow, we will stay at home.
The people who live here are very friendly.
I'd rather walk than take the bus.
She has lived in this house since she was born.
There aren't as many birds here as before.
Nobody knew what had happened to the key.
Whose turn is it to wash the dishes?
He quickly hid the letter under his pillow.
The weather was so bad that we had to turn back.
It depends on how much time we have.
Do you know where they keep the towels?
Neither of them had been on a plane before.
`);
const TONEF = R(`Oh, great. It's raining again.|skuffet, men sier det motsatte (ironi)|kjempeglad|redd|Regn «igjen» er sjelden <great>. Personen sier det motsatte av det han mener. Det kalles **ironi**.
I can't believe it! We actually won!|glad og overrasket|sint|kjeder seg|<Actually> viser at de ikke hadde ventet det.
Well, I suppose we could go to the museum.|ikke særlig begeistret|jublende glad|rasende|<I suppose> betyr «jeg antar». Det høres ikke ut som førstevalget.
How many times do I have to tell you?|irritert|takknemlig|nysgjerrig|Det er ikke et ekte spørsmål. Personen har sagt det mange ganger før.
Did you hear that? There's something in the attic.|litt redd|stolt|sulten|Noen hører en uventet lyd.
No, no, it's fine. I like cold soup.|prøver å være høflig|vil klage høylytt på maten|kjempeglad|Personen vil ikke lage bråk, selv om suppa er kald.
You did this all by yourself? It's wonderful!|imponert|skuffet|trøtt|<All by yourself> = helt alene.
I'm so sorry. I should have called you.|angrer|er stolt|er sulten|<I should have> = jeg burde ha.
Are we there yet?|utålmodig|fornøyd med alt|overrasket|Det er det barn spør om på lange bilturer.
Guess what I've got in this box!|spent og ivrig|lei seg|redd|<Guess what> = gjett hva.`);
const tone = (r, n) => { const x = r.av(vindu(TONEF, n, 7)); return V("Lytt. Hvordan har den som snakker det?", x[1], [x[2], x[3]], [{ t: `Det ble sagt: <${x[0]}>` }, { t: x[4] }], { ...hor(x[0]), hint: "Se for deg situasjonen. Hvorfor sier noen akkurat dette?" }); };
ferdighet({
  ...T7, id: "e7-lytt", kap: "Snakke og lytte", navn: "Listen between the lines", ikon: "🎧", om: "Podkaster, intervjuer og nyheter. Hva blir sagt, og hva menes?",
  forklar: () => [
    { t: "Folk som snakker, bruker mange små ord som ikke betyr så mye: <well, so, you know, actually>. La dem bare gli forbi, og vent på innholdet.", f: linjer([[["Well,", "graa"], ["you know,", "graa"], "the bus", ["was late", "gronn", "innholdet"], ["again.", "graa"]]]) },
    { t: "Hør etter **vendepunkter**. Ord som <but, however, though> varsler at noe annet kommer. Ofte er det svaret!", f: linjer([["The train has Wi-Fi.", ["But", "rod", "vendepunkt"], "it costs more."]]) },
    { t: "Noen ganger mener folk det motsatte av det de sier. Det heter **ironi**. Tonen og situasjonen avslører det.", f: prat("Dad: Oh, great. It's raining again.\nElla: Lovely weather for a picnic!") },
    { t: "**Slik trener du:** Hør én gang for å få med hovedsaken. Les spørsmålet. Hør så en gang til for å finne detaljen." }
  ],
  oppgave: grader([[lytteoppg(LYTT7), lytteoppg(LYTT7), tone], [lytteoppg(LYTT7), lytteoppg(LYTT7), tone, diktat(DIK7)], [lytteoppg(LYTT7), lytteoppg(LYTT7), tone, diktat(DIK7)], [lytteoppg(LYTT7), lytteoppg(LYTT7), diktat(DIK7), tone], [lytteoppg(LYTT7), diktat(DIK7), lytteoppg(LYTT7)]])
});
}
