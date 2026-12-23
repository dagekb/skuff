/* Stjernereisen: engelsk, 7. trinn, del 2. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-7.js. */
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
/* ---------- Fortellinger ---------- */
lesing({
  ...T7, id: "e7-fortelling", kap: "Lese og gjenfortelle", navn: "Stories: who, why and what next?", ikon: "📖", om: "Fortellinger, dagbøker og science fiction. Forstå personene og vendepunktene.",
  forklar: () => [
    { t: "De fleste fortellinger er bygget som et fjell: En vanlig dag, så et **problem**, så stiger spenningen til et **vendepunkt**, og til slutt løser det seg (eller ikke!).", f: bokser([["Start", "Hvem, hvor og når?", "bla"], ["Problem", "Noe går galt eller mangler.", "oransje"], ["Vendepunkt", "Alt kan skje. Hva velger personen?", "rod"], ["Slutt", "Hva er forandret?", "gronn"]]) },
    { t: "**Hvem forteller?** Står det <I>, er fortelleren selv med. Da får du bare vite det hen vet, og hen kan ta feil. Står det <he> eller <she>, ser vi personen utenfra.", f: spalter([["I …", "bla", ["<I heard a noise.>"]], ["She / he …", "gronn", ["<She heard a noise.>"]]]) },
    { t: "Vil du forstå en person, så se på hva hen **gjør**, ikke bare hva hen sier.", f: linjer([["\"I'm not scared,\" said Max,", ["and held on to the door", "rod", "handlingen røper ham"], "."]]) },
    { t: "**Vanlig feil:** Å tro at tema og handling er det samme. Handlingen er **hva som skjer**. Temaet er hva fortellingen egentlig **handler om**, for eksempel mot, vennskap eller savn." }
  ]
}, tekster(`
# The wrong bag
At the airport in Bergen, all black suitcases look the same. I was so tired that I took the first one I saw. It was not until I got home that I opened it.

Inside there were forty-two pairs of tiny knitted socks, a book about whales and a letter. "Dear Grandpa," it began. "I hope the babies like the socks."

I called the airport. An hour later I stood in front of an old man with *my* suitcase in his hand. "I'm sorry," he said, "I looked inside. You have very funny pyjamas."

"And you have a lot of babies," I said.

He laughed. "I knit for the hospital. For the ones who are born too early. My granddaughter helps me." Then he looked at me for a moment. "Do you know how to knit?"

I didn't. But I do now.
? What was the problem? | The narrator took the wrong suitcase. | The narrator missed the plane. | The narrator lost some socks at the airport. || <I took the first one I saw.>
? Who are the socks for? | babies who are born too early | the man's grandchildren at home | whales || <For the ones who are born too early.>
? Why do we know that the man had opened the other suitcase? | He knew about the pyjamas. | He had lost the key. | He was wearing the socks. || <I looked inside. You have very funny pyjamas.>
? What does the last line tell us? | The narrator learned to knit. | The narrator hates knitting. | The narrator bought new pyjamas. || <I didn't. But I do now.> = Jeg kunne ikke strikke, men nå kan jeg.
O knitted | strikkede | knyttede | knuste || Sokker som er strikket. <Knit> uttales uten k.
? Who tells the story? | the person who took the wrong suitcase | the old man | someone at the airport || Fortelleren sier <I>, altså den som tok feil koffert.
# Diary of a goalkeeper
**Monday.** Our goalkeeper has broken her finger. The coach looked at me. "No," I said. I'm a striker. I score goals. I don't stop them.

**Tuesday.** First training in goal. I let in eleven. Maryam said that my grandmother could do better. My grandmother is eighty-four, so that says a lot.

**Thursday.** Our old goalkeeper came to training with her big bandage. She stood behind the net and talked to me the whole time. "Don't look at the ball. Look at the foot." I let in four.

**Saturday.** The match. Two minutes left, and we were winning 1–0. Penalty. My legs felt like spaghetti. I looked at the foot.

**Sunday.** My hands hurt. I can't stop smiling. The coach says that I can be a striker again next week.

I told her I need to think about it.
? Why did the narrator become goalkeeper? | The goalkeeper was hurt. | She asked for it. | She was a bad striker. || <Our goalkeeper has broken her finger.>
? What helped her most? | the advice about the foot | new gloves | playing with her grandmother || <Don't look at the ball. Look at the foot.> Etter det slapp hun inn bare fire.
? What happened in the last two minutes of the match? | She saved the penalty. | She scored a goal. | She broke her finger. || Det står ikke rett ut, men hendene gjør vondt, og hun kan ikke slutte å smile.
? What does "My legs felt like spaghetti" mean? | She was very nervous. | She was hungry. | She had run too far. || Det er en **sammenligning**: beina føltes myke og svake.
? How has the narrator changed? | She may want to stay in goal. | She wants to stop playing football. | She is angry with the coach. || På mandag sa hun nei. Nå må hun <think about it>.
O striker | spiss | keeper | dommer || <I score goals.> Spissen er den som skal score.
# Two of everything
I have two toothbrushes, two pairs of slippers and two beds. When people hear that my parents live in different places, they often make a sad face. I wish they wouldn't.

At Dad's flat, there is always music, and we eat dinner on the floor when there is a match on TV. At Mum's house, there's a garden, a grumpy cat and a rule about phones at the table.

The only thing I had just one of was Bear. He is old and has only one ear. Every Friday I put him in my bag. One Friday I forgot. I lay awake and thought of him, alone in the other bed.

At half past nine the doorbell rang. Mum stood outside in her raincoat, with Bear under her arm. Dad made her a cup of tea.

I'm twelve now, and I don't need a bear to sleep. But he still travels with me every Friday. I think he likes it.
? How does the narrator feel about having two homes? | It is normal and mostly fine. | It is terrible. | The narrator wants to move. || <I wish they wouldn't> (gjøre et trist ansikt). Fortelleren har det fint begge steder.
? What is different at Mum's house? | They can't use phones at the table. | They eat on the floor during matches. | There is always music. || <a rule about phones at the table>
? Why did Mum come at half past nine? | to bring Bear | to pick up the narrator | to watch a match || <with Bear under her arm>
? What does it tell us that Dad made her a cup of tea? | The parents are kind to each other. | The parents don't speak. | Mum was very thirsty. || En liten handling viser at de kommer godt overens.
O grumpy | gretten | grønn | gammel || En <grumpy cat> er en sur katt.
? What does the narrator really mean by "I think he likes it"? | The narrator likes having the bear with them. | The bear can talk. | The bear gets tired of travelling every Friday. || Det er nok fortelleren selv som liker det, men det er litt flaut å si når man er tolv.
# Room 14
The hotel had thirteen rooms. That is what the sign said, and that is what the woman at the desk told us. So when I woke up in the middle of the night and saw a door with the number 14 on it, I rubbed my eyes.

There was light under the door. I heard music, very soft, like from an old radio. I should have gone back to bed. I knocked.

"Finally," said a voice. "I've been waiting since 1952."

I ran so fast that I lost one slipper.

At breakfast, I looked along the corridor. Eleven, twelve, thirteen, and then a wall with flowery wallpaper. "Did you sleep well?" asked the woman at the desk. She smiled a little too much. Then she put something on the counter.

It was my slipper.

"You left this," she said, "upstairs. You should have gone in, you know. She only wants someone to dance with."
? How many rooms did the hotel have, according to the sign? | thirteen | fourteen | twelve || <The hotel had thirteen rooms. That is what the sign said>
? What was strange about room 14 in the morning? | It was gone. | It was open. | It was full of people. || Der døra hadde vært, var det bare en vegg med tapet.
? Why is the slipper important? | It proves that it wasn't a dream. | It was very expensive. | It belonged to the woman. || Hadde det vært en drøm, ville tøffelen ligget på rommet.
? What did the woman at the desk know? | who was in room 14 | nothing at all | that the narrator had a bad dream || <She only wants someone to dance with.> Hun visste godt hvem det var.
O wallpaper | tapet | veggavis | papirpose || Papiret på veggen: <wall> + <paper>.
S The voice in the room sounded angry. | The text doesn't say || Den sa <Finally> og at den hadde ventet, men vi får ikke vite hvordan den hørtes ut.
# The last library
Nobody had borrowed a book for eleven days. Zara, who was ninety and had looked after the library for sixty-six years, turned the sign on the door. CLOSED. Everyone had screens now. What did they need her for?

Then the storm came. The lights went out in the whole town, and every screen went black. One day passed. Two days. On the third evening, Zara heard a knock. It was a girl with a torch. "Is it true that you have stories that work without electricity?"

"Several thousand," said Zara.

The next evening there were nine children on the floor. On the fifth evening there were forty people, and some of them had brought candles and soup. Zara read until her voice was gone. Then the girl took the book out of her hands and read on.

On the seventh day the power came back. People went home to their screens. Zara sighed and picked up the sign.

There was a queue outside.
? Why did Zara close the library? | Nobody used it any more. | She was ill. | There was a fire in the town. || <Nobody had borrowed a book for eleven days.>
? What did the girl mean by "stories that work without electricity"? | books | radio plays | films || Bøker trenger ikke strøm.
? What happened when Zara lost her voice? | The girl read instead. | Everybody went home. | They began to sing. || <the girl took the book out of her hands and read on>
? What does the last sentence show? | People still wanted books. | People were angry. | The shops were still closed. || En kø utenfor biblioteket, selv om strømmen var tilbake.
O sighed | sukket | sang | signerte || Hun trodde at alt var som før igjen.
? What is the story mainly about? | People may forget what is valuable until they need it. | Storms are dangerous. | Old people should not work. || Temaet er at bøker og fellesskap fortsatt har verdi.
# The boy who sold rain
A long time ago, in a village where it had not rained for a year, a boy came walking with a blue bottle around his neck. "I sell rain," he said.

People laughed. Then they stopped laughing and asked for the price.

"One story from each of you," said the boy. "It must be true, and you must never have told it before."

So they came, one after another. The baker told him that he was afraid of the dark. Two brothers who hadn't spoken for ten years told the same story, but from two sides. The richest woman in the village cried when she told hers. Soon people were not only talking to the boy. They were talking to each other.

When the last story had been told, the boy opened the blue bottle. It was empty. "It was always empty," he said, and he looked up. "But you were so quiet and dry in this village that not even the clouds wanted to stop here."

The first drop fell on his nose.
? What did the boy want for the rain? | true stories | money | bread || <One story from each of you. It must be true>
? What happened to the people when they told their stories? | They began to talk to each other. | They became angry. | They left the village. || <They were talking to each other.>
? Why is the story of the two brothers important? | They may become friends again. | They were rich. | They stole the bottle from the boy. || De fortalte den samme historien fra hver sin side. Da kan de begynne å forstå hverandre.
? What kind of text is this? | a fairy tale with a message | a news article about the weather | a diary || <A long time ago, in a village …> er en typisk eventyrstart.
? What does "dry" mean in the boy's last words? | There was no warmth or talk between people. | The clothes were not wet. | The bread was old. || Ordet har **to** betydninger: Det manglet regn, og det manglet varme mellom folk.
S There was water in the blue bottle. | No || <It was always empty>
# Message from Mars
"Day 400," I say to the camera. "The potatoes are growing. I'm fine."

I always say that I'm fine. It takes about twelve minutes for my words to reach Earth today, and then twelve minutes for the answer to come back. You can't really have a conversation like that. You throw a sentence into the dark and wait.

I'm the only one awake in the station. The other five sleep in their cold beds, and next month it will be my turn to sleep. I talk to the potatoes. I have given all of them names.

This morning there was a message from my little brother. He held something up to the camera. It was a flower pot. "I'm growing potatoes, too," he said. "They're the same kind as yours. I'll say good morning to mine every day at eight. If you do it at the same time, then we're doing it together. OK?"

I looked at the clock. It was two minutes to eight.
? Why can't the narrator have a normal conversation with Earth? | The messages take a long time. | The camera doesn't always work. | Nobody wants to talk. || <It takes about twelve minutes for my words to reach Earth>
? What are the other five people doing? | sleeping | growing potatoes | walking outside || <The other five sleep in their cold beds>
? Is the narrator really fine? | Probably not. The narrator is lonely. | Yes, everything is perfect on Mars. | The narrator is very ill. || <I always say that I'm fine> og at hen snakker med potetene, tyder på at hen er ensom.
? What is the brother's idea? | They can do the same thing at the same time. | He will travel to Mars. | He will send potatoes with the next rocket. || <If you do it at the same time, then we're doing it together.>
? What will probably happen after the last sentence? | The narrator will talk to the potatoes. | The narrator will go back to sleep. | The narrator will call the police. || Klokka er to minutter på åtte. Da skal de si god morgen sammen.
T How many minutes must the narrator wait, at least, for an answer from Earth? | 24 / twenty-four / 24 minutes / twenty-four minutes || Tolv minutter dit og tolv minutter tilbake: 24.
# A very polite burglar
Mrs Bird was eighty-one, and she was reading in bed when she heard someone in the kitchen. She put on her dressing gown and went downstairs.

A young man in a black hat was standing there with her silver teapot in his hands.

"Good evening," said Mrs Bird. "If you're making tea, that one leaks. Take the blue one."

The young man's mouth opened, but nothing came out.

"Sit down," she said. "You look frozen. Milk? Sugar?"

Half an hour later, Mrs Bird knew that his name was Ricky, that he had lost his job, that he was good with his hands and that he had never done anything like this before. "I can see that," she said. "You came in through the only window that is always open. Everybody knows you should use the door. It isn't locked, either."

The next morning, the neighbours saw a young man on Mrs Bird's roof. He was repairing it. "My new helper," she told them. "He just dropped in."
? Why was Ricky in the kitchen? | He wanted to steal something. | He was a friend. | He wanted to repair the roof. || Han hadde sølvkanna i hendene midt på natta. Tittelen røper det også: <burglar> er en innbruddstyv.
? How did Mrs Bird react? | She offered him tea. | She screamed. | She called the police. || <If you're making tea, that one leaks. Take the blue one.>
? What did she find out about Ricky? | He had lost his job. | He was rich. | He was her neighbour's son. || <he had lost his job, that he was good with his hands>
? Why is "He just dropped in" funny? | It usually means a friendly visit. | He fell from the roof. | He was very late. || <Drop in> betyr å stikke innom. Naboene vet ikke hvordan han egentlig kom inn!
O leaks | lekker | leker | liker || Ei tekanne som lekker, er ikke god å lage te i.
? What does the story say about Mrs Bird? | She sees the person behind the mistake. | She is easy to fool. | She is afraid of strangers. || Hun gir ham en ny sjanse i stedet for å ringe politiet.
# The apology
I had written it eleven times. "Dear Sam, I'm sorry." Then I always stopped, because what came next was the hard part. *Why.*

I could write that everybody laughed. That it was only a joke. That I didn't know he was standing behind me. All of it was true, and none of it was any good. If you step on somebody's foot, you don't start explaining why your shoes are so heavy.

In the end, I didn't write anything. I waited by the bicycle shed until he came.

"What I said about you was mean," I said. "It wasn't even true. I said it because I wanted the others to like me. I've told them that, too."

Sam looked at his bicycle for a long time. I had expected him to say "It's OK," like people do.

"It isn't OK," he said. Then he got on his bike. "But thanks."

He was right. It wasn't OK. But the next day, he had put his bike next to mine.
? What had the narrator done? | said something mean about Sam | stolen Sam's bike | stepped on Sam's foot || <What I said about you was mean>
? What does the part about the heavy shoes mean? | Don't make excuses when you say sorry. | Buy lighter shoes. | Sam had hurt his foot. || Det er et **bilde**: Den som har gjort noe galt, skal ikke begynne med unnskyldninger.
? Why had the narrator said it? | to be liked by the others | because it was true | because Sam had asked for it || <I wanted the others to like me>
? What does the narrator do that makes the apology a good one? | tells the truth and takes the blame | gives Sam a present and a long letter | writes eleven letters || Hen sier hva som var galt, hvorfor, og har rettet det opp hos de andre.
? What does the last sentence suggest? | They may become friends again. | Sam has moved away. | Someone has stolen the bikes. || Sam satte sykkelen ved siden av. Det er et stille tegn.
S Sam said that everything was OK. | No || <It isn't OK,> sa han. Men han sa også takk.
# Forty seconds
The lift stopped between the seventh and the eighth floor. There were three of us: me, a man with a huge bunch of roses and a woman in a wedding dress.

Nobody said anything at first. Then the man said, "I'm on my way to a wedding." "So am I," said the woman. They looked at each other. "Is it … in this building?" "Room 803," she said. "I'm supposed to be there in three minutes. I came down here to breathe."

The man looked at his roses. "I used to know the bride," he said slowly. "A long time ago. She doesn't know that I'm coming." The woman turned very pale, and then very red. "Thomas?" she said.

I'm twelve. I was only going to visit my aunt. I looked at the numbers above the door and tried to be invisible.

Forty seconds later the lift began to move again. I have never in my life seen two people talk so fast. At the eighth floor, the doors opened. At the end of the corridor, music was playing.

One of them got out.
? Why was the woman in the lift? | She needed some air. | She was going home. | She was looking for Thomas. || <I came down here to breathe.>
? What do the man and the woman have in common? | They knew each other years ago. | They are brother and sister. | They live on the eighth floor. || <I used to know the bride> – og hun kjenner igjen ham: <Thomas?>
? What does the narrator do? | keeps quiet and watches | asks them questions | calls for help || <tried to be invisible>
? What do we NOT get to know? | who got out of the lift | where the wedding was | how old the narrator is || <One of them got out.> Forfatteren lar oss lure. Det kalles en **åpen slutt**.
O pale | blek | full | glad || Først ble hun hvit i ansiktet, så rød.
? Why do you think the writer ends the story like this? | so that the reader must imagine the rest | because the writer forgot the ending | because the story is true || En åpen slutt får deg til å tenke videre selv.
# What the river took
In our village we don't say that somebody has moved away. We say that the river took them. It isn't as sad as it sounds. The river runs past the last house and out into the world, and that is where the young people go.

It took my uncle to Canada and my cousin to Cork. They write, at first. Then they only call. My grandmother keeps all the letters in a tin box that once had biscuits in it, and when it rains she reads them to the hens.

This year, the river wants me. I have a place at a school in the city, a room with a view of a car park and a suitcase that is too small. "What do I take?" I asked Grandmother. I thought she would say warm socks.

She put the tin box into my hands. "I know them by heart," she said. "And you should know what it looks like when people miss home, so that you don't think there's something wrong with you when it happens."
? What does "the river took them" mean in this village? | They have moved away. | They have gone swimming. | They have gone fishing. || <In our village we don't say that somebody has moved away. We say that the river took them.>
? Why is the narrator leaving? | to go to school in the city | to find the uncle in Canada | to work on a boat || <I have a place at a school in the city>
? What is in the tin box? | letters from people who left | biscuits | money || <keeps all the letters in a tin box>
O know them by heart | kan dem utenat | har dem i hjertet av boksen | har glemt dem || <By heart> = utenat.
? Why does Grandmother give the box to the narrator? | It will help when the narrator misses home. | She needs more space. | She doesn't like the letters. || Brevene viser at alle savner hjemme. Da føler man seg ikke rar.
? What is the main theme? | leaving home and still belonging | how to write letters | the danger of rivers || Temaet er å reise ut og likevel høre til.
# The translator
When we came to this country, I learned the language first. Children do. So I became the voice of my family. I was nine when I explained to my mother what the doctor said, and ten when I told the bank that my father's name had been spelled wrong for the third time.

I didn't always translate everything. When a man on the bus said something ugly, my mother asked me what it was. "He says that we have to hold on tight," I said. When my teacher said that I was tired and needed more time to play, I told my parents that she was very pleased with my maths.

Last week my mother had her final language exam. She wouldn't let me come. When she got home, she sat down at the kitchen table, took both my hands, and said slowly, in the new language, "I have known for a long time what the man on the bus said."

I didn't know what to say. In any language.

"Go outside and play," said my mother. "I can take it from here."
? Why did the narrator become the "voice" of the family? | The narrator learned the language first. | The narrator spoke louder than the others. | The parents were ill. || <I learned the language first. Children do.>
? Why did the narrator not translate what the man on the bus said? | to protect the mother | because the bus was noisy | because it was a joke || Det var noe stygt, og barnet ville skåne moren.
? What did the teacher really say? | The narrator needed more time to play. | The narrator was the best in maths. | The narrator was often late. || <my teacher said that I was tired and needed more time to play>
? What did the mother show when she came home? | that she had understood the whole time | that she had failed the final exam | that she was angry || <I have known for a long time what the man on the bus said.>
? What does "I can take it from here" mean? | You don't have to carry this any more. | I will take the bus to work from here. | Give me your books. || Nå overtar moren ansvaret, så barnet kan få være barn.
? What is the best way to describe the narrator's feelings about the job? | proud, but it was also heavy | only fun | only boring || Hen klarte en viktig jobb, men det var mye ansvar for en på ni–ti år.
`));

/* ---------- Dikt og sang ---------- */
const DIKT = tekster(`
# Rain (a poem)
The rain is a drummer that never sits still.
It drums on the roof and the window sill.

It taps on my hat and it splashes my shoe.
It sings to the ducks, and it's singing to you.

And when it is tired and packs up its song,
the sun wipes the street, and the puddles are gone.
? What is the rain compared to? | a drummer | a duck | a hat || <The rain is a drummer>
? Which word rhymes with "still"? | sill | sits | roof || <still – sill>
? What does the sun do at the end? | dries the street | starts to rain | plays the drums || <the sun wipes the street, and the puddles are gone>
N Regnet «synger» og «pakker sammen». Hva kalles det når noe som ikke lever, gjør ting mennesker gjør? | besjeling (personifikasjon) | rim | refreng || Dikteren gir regnet menneskelige egenskaper. På engelsk: <personification>.
O puddles | sølepytter | puter | poser || Vannet som ligger igjen på gata etter regnet.
? How does the poem sound when you read it aloud? | It has a steady beat, like a drum. | It has no beat at all. | It is only one word. || Les det høyt og slå takten på bordet!
# Who has seen the wind? (Christina Rossetti, 1872)
Who has seen the wind?
Neither I nor you:
But when the leaves hang trembling
The wind is passing through.

Who has seen the wind?
Neither you nor I:
But when the trees bow down their heads
The wind is passing by.
? Who has seen the wind, according to the poem? | nobody | only the poet | the trees || <Neither I nor you>: verken jeg eller du.
? How do we know that the wind is there? | We see what it does to the leaves and trees. | We can see its colour. | Somebody tells us. || Bladene skjelver, og trærne bøyer seg.
O trembling | skjelvende | trommende | syngende || Bladene henger og skjelver når vinden kommer.
? Which two words rhyme in the last verse? | I and by | wind and heads | trees and leaves || <Neither you nor I – The wind is passing by>
? Which line comes in both verses? | Who has seen the wind? | Neither you nor I | The wind is passing by. || Når en linje gjentas, blir den viktig. Det kalles **gjentakelse**.
N Trærne «bøyer hodet». Hva mener dikteren? | Toppene bøyer seg i vinden. | Trærne er triste. | Trærne er trøtte og vil sove. || Dikteren lar trærne oppføre seg som mennesker.
# The Swing (Robert Louis Stevenson, 1885)
How do you like to go up in a swing,
Up in the air so blue?
Oh, I do think it the pleasantest thing
Ever a child can do!
? What is the poem about? | going up in a swing | flying in a small plane | singing a song || <go up in a swing>
? How does the speaker feel about it? | It is the nicest thing a child can do. | It is a bit scary. | It is boring. || <the pleasantest thing ever a child can do>
? Which word rhymes with "blue"? | do | thing | air || <blue – do>
? Which word rhymes with "swing"? | thing | think | up || <swing – thing>
O the pleasantest | det hyggeligste | det farligste | det høyeste || <Pleasant> = hyggelig, behagelig. I dag sier vi oftere <the most pleasant>.
N Hvorfor kjennes diktet litt som en huske når du leser det høyt? | Rytmen går opp og ned. | Alle ordene er lange. | Det har ingen rytme. || De sterke og svake stavelsene veksler, akkurat som huska som går fram og tilbake.
# My brother's room (a limerick)
My brother has something that crawls
in the space between bed and the walls.
He says, "It's my sock,"
but it opens the lock,
and it eats all my tennis balls.
? What is funny in the poem? | The "sock" is alive. | The brother is very tidy. | The walls are pink. || En sokk kan ikke åpne låser eller spise tennisballer!
? Which words rhyme with "crawls"? | walls and balls | sock and lock | bed and space || Linje 1, 2 og 5 rimer.
? Which words rhyme in the two short lines? | sock and lock | bed and walls | says and eats || Linje 3 og 4 er korte og rimer med hverandre.
N Hvilket rimmønster har en limerick? | aabba | abab | aaaa || Linje 1, 2 og 5 rimer (a), og linje 3 og 4 rimer (b).
O crawls | kryper | gråter | krangler || Noe som kryper under senga.
? What is special about a limerick? | It has five lines and is usually silly. | It has two lines and is sad. | It never rhymes. || Tell linjene: fem. Og en sokk som spiser tennisballer, er ganske tullete.
# Bus 9 (a song)
**Verse 1**
Rain on the window, my head on the glass,
everyone's talking, the streetlights go past.
Somebody's bag is a bit in my way.
Nobody asks me, "How was your day?"

**Chorus**
Bus number nine, oh, take me home,
past the bridge and the telephone.
I'm in a crowd, but I'm all alone
on bus number nine, going home.

**Verse 2**
You sat down beside me and gave me a grin,
one half of your earphones, and then we joined in.
Now I know your music, and you know my name,
and bus number nine will not be the same.
? How does the singer feel in the first verse? | lonely | proud | angry || <Nobody asks me> og <I'm all alone>.
? What changes in verse 2? | The singer makes a friend. | The bus stops. | The singer gets off. || <You sat down beside me and gave me a grin>
N Hva kalles delen av en sang som gjentas, med samme tekst hver gang? | refreng | vers | rim || På engelsk: <chorus>. Den norske og den engelske typen sang er bygget likt.
? What does "I'm in a crowd, but I'm all alone" mean? | You can be lonely with people around you. | The bus is empty. | The singer likes to be alone. || Det høres umulig ut, men mange kjenner det igjen.
O a grin | et bredt smil | en tåre | en gave || <Grin> er ikke å gråte («grine»)! Det er å smile bredt. En falsk venn.
? Which word rhymes with "name"? | same | home | way || <name – same>
# If I were a word (a poem)
If I were a word, I would not be a shout.
I wouldn't be *never* or *no* or *get out*.

I'd be a small word that you say at the door,
a word that means somebody's been there before.

I'd wait on your tongue till your shoes were untied.
I'd smell like the kitchen. I'd pull you inside.

I'd fit in the mouth of a child or a king.
If I were a word, I'd be *welcome*. Come in.
? What word does the speaker want to be? | welcome | never | home || <I'd be welcome.>
? Which words does the speaker NOT want to be? | never, no and get out | child and king | small and kitchen || <I wouldn't be never or no or get out.>
? What does "I'd fit in the mouth of a child or a king" mean? | Everyone can use the word. | The word is very long. | Kings eat a lot, and so do children. || Ordet passer for alle, uansett hvem de er.
? What feeling does the poem give? | warmth | fear | anger || Kjøkkenlukt, sko av og noen som venter på deg.
O untied | knyttet opp | uryddige | utslitte || <Un-> gjør det motsatte: <tie> = knyte, <untie> = knyte opp.
N «<If I were> …» handler om noe som ikke er virkelig. Hva betyr det? | Hvis jeg var … | Da jeg var … | Når jeg blir … || Når vi tenker oss noe som ikke er sant, bruker engelsk ofte <were>: <If I were you …>
`);
const RIMO = R(`night|light, kite, white, bite|eight, wait, hit\nmoon|soon, spoon, June, tune|son, phone, gone\nblue|two, shoe, knew, through|though, sew, low\nbed|said, head, red, bread|bead, made, bad\nbear|chair, where, hair, share|near, hear, beer\nway|they, weigh, grey, play|key, quay, tie\nfour|door, more, roar, poor|sour, our, tour guide\nword|bird, heard, third, nerd|lord, sword, cord\nrain|train, plane, reign, again and again|ran, pine, wine\nfly|high, eye, goodbye, why|they, key, fee\ndone|sun, run, one, son|bone, gone, stone\nplace|face, race, space, case|glass, peace, pass`).map(([w, a, b]) => ({ w, a: a.split(", ").filter(x => !/ /.test(x) && x !== "poor"), b: b.split(", ").filter(x => !/ /.test(x)) }));
const VIRK = R(`simile|sammenligning med <like> eller <as>|She runs like the wind.\nmetaphor|sier at noe ER noe annet|The classroom was a zoo.\npersonification|ting oppfører seg som mennesker|The wind whispered my name.\nalliteration|flere ord begynner på samme lyd|Peter's parrot packed a purple parcel.\nrepetition|samme ord eller linje gjentas|Home, home, home at last.\nrhyme|ordene slutter likt|The cat in the hat.`);
const VEKS = R(`Her voice was as soft as wool.|simile\nHe is a night owl.|metaphor\nThe old door complained when I opened it.|personification\nSilly Sally sold seven soft socks.|alliteration\nRun, run, run! The bus is leaving!|repetition\nThe test was like a long, dark tunnel.|simile\nMy little sister is a tornado.|metaphor\nThe stars winked at us.|personification\nBig brown bears bake blueberry bread.|alliteration\nHe swims like a fish.|simile\nTime is money.|metaphor\nThe moon looked kindly down on the beach.|personification\nWait, wait, wait for me.|repetition\nMy pillow is a cloud.|metaphor\nThe phone screamed from the kitchen.|personification\nYour hands are as cold as ice.|simile`);
const DV = {
  rim: (r, n) => { const x = r.av(vindu(RIMO, n, 7)), k = r.trekk(x.a, Math.min(3, x.a.length)); return FV(`Hvilke ord rimer med <${x.w}>? Si dem høyt!`, k, r.trekk(x.b, 2), [{ t: `Rimer med <${x.w}>: <${k.join(", ")}>` }, { t: "Rim handler om **lyd**, ikke skrivemåte." }], { ...EN, hint: "Ikke stol på øynene. Si ordene høyt." }); },
  virk: (r, n) => { const x = r.av(vindu(VEKS, n)), f = VIRK.find(y => y[0] === x[1]); return V(`<${x[0]}>\n\nHvilket virkemiddel er dette?`, `${stor(x[1])}: ${e(f[1])}`, r.trekk(VIRK.filter(y => y !== f && y[0] !== "rhyme" && !(x[1] === "repetition" && y[0] === "alliteration")), 3).map(y => `${stor(y[0])}: ${e(y[1])}`), [{ t: `**${stor(x[1])}** = ${f[1]}.` }, { t: `Et eksempel til: <${f[2]}>` }], { hint: "Står det <like> eller <as>? Gjør en ting noe bare mennesker gjør? Begynner ordene likt?" }); },
  par: (r, n) => { const l = r.trekk(VIRK, 4); return PA("Koble navnet på virkemiddelet til forklaringen.", l.map(x => [`<${x[0]}>`, e(x[1])]), l.map(x => ({ t: `<${x[0]}>: ${x[1]}. <${x[2]}>` })), { hint: "Flere av navnene likner på de norske." }); }
};
ferdighet({
  ...T7, id: "e7-dikt", kap: "Lese og gjenfortelle", navn: "Poems, songs and rhythm", ikon: "🎵", om: "Rim, rytme og bilder i dikt og sanger.", lang: true,
  forklar: () => [
    { t: "Dikt og sanger er laget for å **høres**. Les dem høyt, og slå takten. Da merker du hvilke stavelser som får trykk.", f: arket("<HOW do you LIKE to go UP in a SWING,\nUP in the AIR so BLUE?>", { tittel: "Slå på de store" }) },
    { t: "Rim handler om **lyd**, ikke bokstaver. <Blue> og <through> rimer, men <though> og <through> gjør det ikke!", f: spalter([["Rimer", "gronn", ["<blue – through>", "<bear – chair>"]], ["Rimer ikke", "rod", ["<though – through>", "<bear – near>"]]]) },
    { t: "Diktere maler med ord. En <simile> sammenligner med <like> eller <as>. En <metaphor> sier at noe **er** noe annet.", f: linjer([["She runs", ["like the wind", "bla", "simile"], "."], ["The classroom", ["was a zoo", "oransje", "metaphor"], "."], ["The wind", ["whispered", "gronn", "personification"], "."]]) },
    { t: "En sang har ofte **vers** (<verse>) der historien går videre, og et **refreng** (<chorus>) som kommer igjen. Å synge med er en av de beste måtene å øve uttale på!" }
  ],
  oppgave(n, r) {
    if (r.sjanse(n < 3 ? .4 : .45)) return r.av([DV.rim, DV.virk, DV.par, DV.virk])(r, n);
    const x = r.av(vindu(DIKT, n, 4)); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q) };
  }
});

/* ---------- Sakprosa ---------- */
lesing({
  ...T7, id: "e7-sakprosa", kap: "Lese og gjenfortelle", navn: "Non-fiction: science, history, people", ikon: "🧭", om: "Artikler om vitenskap, historie og folk. Finn hovedsak, årsak og forfatterens mening.",
  forklar: () => [
    { t: "Sakprosa skal **opplyse**, **forklare** eller **overbevise**. Spør alltid: Hva vil den som skrev dette?", f: bokser([["Opplyse", "<The bridge was built in 1932.>", "bla"], ["Forklare", "<It moves because steel grows when it is hot.>", "gronn"], ["Overbevise", "<We must save the bees!>", "rod"]]) },
    { t: "Finn **hovedsaken** ved å spørre: Hva ville jeg sagt hvis jeg bare fikk én setning? Resten er detaljer og eksempler.", f: arket("<Bees are in trouble.> ← hovedsak\n<Their flowers disappear.> ← grunn\n<In one area, half of them are gone.> ← eksempel") },
    { t: "Se etter ord som viser **årsak** (<because, so, that is why>) og ord som viser at noe er **usikkert** (<may, perhaps, scientists believe>).", f: linjer([["Dogs", ["may", "gul", "usikkert"], "feel jealous."], ["The ice melts,", ["so", "gronn", "virkning"], "the sea rises."]]) },
    { t: "**Vanlig feil:** Å svare med det du vet fra før, i stedet for det som **står i teksten**. Gå tilbake og pek på linja." }
  ]
}, tekster(`
# Why do we yawn?
You see someone yawn, and suddenly you yawn, too. Perhaps you are yawning right now, just because you are reading about it. But why?

For a long time, people believed that we yawn to get more oxygen. That sounds clever, but tests have shown that it is wrong. People who were given extra oxygen yawned just as much as before.

A newer idea is that yawning cools down the brain. A big yawn pulls in air and moves blood around in your head, a bit like opening a window in a hot room.

And why is it so easy to catch a yawn from others? Scientists think that it has something to do with empathy, which is our ability to feel what others feel. You are more likely to yawn with your best friend than with a stranger.
? What did people use to believe about yawning? | It gives us more oxygen. | It cools the brain. | It makes us sleep better. || <people believed that we yawn to get more oxygen>
? How do we know that the old idea was wrong? | Extra oxygen didn't help. | People stopped yawning. | Nobody has tested it. || <People who were given extra oxygen yawned just as much as before.>
? What is "opening a window in a hot room" an example of? | a comparison | a scientific test | a joke || Forfatteren sammenligner hjernen med et varmt rom, så det blir lettere å forstå.
O empathy | evnen til å føle det andre føler | evnen til å gjespe | en sykdom som gjør at du gjesper || Det forklares i teksten: <our ability to feel what others feel>.
? Who are you most likely to "catch" a yawn from? | your best friend | a stranger | a scientist || <more likely to yawn with your best friend than with a stranger>
S Scientists know exactly why we yawn. | No || Ord som <a newer idea is> og <Scientists think> viser at de ikke er helt sikre.
# The accident that saved millions
In September 1928, the scientist Alexander Fleming came back to his messy laboratory in London after a holiday. On his table were some small dishes with bacteria that he had forgotten to wash.

In one of them, something strange had happened. Mould, the blue-green stuff you find on old bread, was growing there. And around the mould, all the bacteria were dead.

Other people would have thrown the dish away. Fleming said, "That's funny," as the story goes, and began to study it. The mould made something that killed dangerous bacteria. He called it penicillin.

It took more than ten years, and the hard work of many other scientists, before it became a medicine that could be used. Since then it has saved millions of lives. Not bad for a man who didn't do the washing-up.
? What had Fleming forgotten to do? | wash the dishes | go on holiday | lock the door || <some small dishes with bacteria that he had forgotten to wash>
? What was special about the area around the mould? | The bacteria were dead. | It was blue. | It smelled like old bread. || <around the mould, all the bacteria were dead>
O mould | mugg | form | muld (jord) || <the blue-green stuff you find on old bread>
? Did Fleming make the medicine alone? | No, many others worked on it for years. | Yes, in one night. | Yes, but it took him more than ten years. || <the hard work of many other scientists>
? What is the tone of the last sentence? | humorous | angry | sad || Forfatteren spøker med at rotet til Fleming ble til noe bra.
R Sett i riktig rekkefølge. | Fleming goes on holiday. / He finds a strange dish. / He calls it penicillin. / It becomes a medicine. || Følg teksten avsnitt for avsnitt.
# The parrot who kept a secret
Imagine that your parrot suddenly starts to say "Hiya, Gary!" every time the phone rings. It even uses your sister's voice. The strange thing is that nobody in your family has ever talked about anyone called Gary.

Parrots don't understand everything they say, but they are fantastic at copying sounds. Many species live in big groups in the wild and have to learn the calls of their group. A parrot who lives with people sees the people as its group. So it learns *their* sounds: words, laughter, the microwave and the doorbell.

Some parrots do more than copy. An African grey parrot called Alex was trained for thirty years by the American scientist Irene Pepperberg. He could name colours, shapes and numbers up to six. When he was tired of the exercises, he said, "Wanna go back."

So be careful what you say if you have a parrot. It may not tell your secret on purpose, but it might tell it loudly.
? What would be strange about "Hiya, Gary!"? | Nobody in the family has talked about a Gary. | Parrots can't say names. | The phone is broken. || <nobody in your family has ever talked about anyone called Gary>. Kanskje har søsteren en hemmelig venn?
? Why do parrots copy people? | They see them as their group. | They are bored. | They want more food from people. || <A parrot who lives with people sees the people as its group.>
? What could Alex do that was special? | name colours, shapes and numbers | use a phone | read books || <He could name colours, shapes and numbers up to six.>
O on purpose | med vilje | på purpur | til slutt || Papegøyen røper det ikke **med vilje**.
? What is the main idea of the second paragraph? | why parrots copy sounds | how to buy a parrot | what microwaves sound like || Avsnittet forklarer hvorfor papegøyer hermer.
F Which sounds might a parrot learn at home? | laughter ; the doorbell | the smell of food ; the colour red || Den lærer **lyder**. Lukt og farger er ikke lyder.
# Letters that are read with fingers
Louis Braille was three years old when he hurt his eye in his father's workshop in France. The infection spread, and by the time he was five, he was completely blind.

At his school for blind children in Paris, there were some books with big, raised letters. They were heavy, expensive and very slow to read. Then the school heard of a new system with small raised dots, made by a man called Charles Barbier. The signs stood for sounds, not letters. It was clever, but too complicated.

Louis began to work on it. He was only twelve. Three years later, he had a system with just six dots. Each letter could be felt with one fingertip.

The teachers were not interested at first, and for a while the system was not allowed at the school. The pupils used it in secret. They didn't need anyone to tell them that it was better. Today, about two hundred years later, braille is used all over the world. Have you noticed the small dots on medicine boxes and in lifts?
? How did Louis become blind? | He had an accident. | He was born blind. | He looked at the sun. || <he hurt his eye in his father's workshop>
? What was the problem with the old books? | They were slow to read. | They were too small. | They were written in secret. || <heavy, expensive and very slow to read>
? What was the problem with Barbier's system? | It was too complicated. | It had no dots. | It was too big for a book. || <It was clever, but too complicated.>
T How old was Louis when his system was ready? | 15 / fifteen || Han var tolv da han begynte, og systemet var klart tre år senere.
O raised | opphøyde | gamle | malte || Prikker som stikker litt opp, så man kan kjenne dem.
? What does the fourth paragraph show? | The pupils knew what worked best for them. | The teachers were always right. | The system was too difficult for the pupils. || Elevene brukte det i hemmelighet, fordi det var bedre.
# The bridge that grows
On a hot summer day, the Forth Bridge in Scotland is longer than on a cold winter day. It isn't magic. It's physics.

Steel, like most materials, gets a little bigger when it is warm and a little smaller when it is cold. You can't see it on a spoon. But the steel part of this bridge is more than one and a half kilometres long. The engineers made room for it to grow by 42 centimetres!

If they hadn't thought of this, the bridge could bend or break. That is why long bridges have special gaps, called expansion joints. When you drive over them, you hear a sound: ba-dunk, ba-dunk. Railway tracks used to have small gaps for the same reason.

The same thing happens to the Eiffel Tower in Paris. In summer, it can be up to fifteen centimetres taller than in winter. So if you want to climb as high as possible, go in July.
? Why does the bridge get longer in summer? | Steel grows when it is warm. | People build more of it in summer. | The water rises. || <Steel … gets a little bigger when it is warm>
? Why do long bridges have gaps? | to give the steel space to grow | to save money | to make music || Uten mellomrom ville brua bøye seg eller brekke.
? What does the sound "ba-dunk" come from? | cars driving over the gaps | the engine | the wind under the bridge || <When you drive over them, you hear a sound>
O gaps | mellomrom | gaver | gjester || Små åpninger der stålet kan utvide seg.
? What is the main purpose of the text? | to explain something | to sell a trip to Paris | to tell a sad story || Teksten forklarer hvorfor broer og tårn forandrer lengde.
S The Eiffel Tower is taller in winter than in summer. | No || Om sommeren kan det være opptil 15 cm høyere.
# Should schools have animals?
A school in the north of England has a dog called Biscuit. He is not a guide dog, and he can't do any tricks. His job is to listen.

Children who find reading difficult can read to Biscuit for ten minutes a day. He never laughs, he never corrects them, and he never looks at the clock. "I used to feel sick when I had to read aloud," says one of the pupils. "Biscuit just puts his head on my foot."

Of course, not everybody thinks that it is a good idea. Some pupils are allergic, and others are afraid of dogs. And a dog needs breaks, water and someone who is responsible for him.

In my opinion, more schools should try it. The school with Biscuit has solved the problems in a simple way: He has his own room, and nobody has to go there. When children start to enjoy reading, it is worth some dog hair on the carpet.
? What is Biscuit's job? | to listen to children read | to guard the school | to do tricks for the children || <His job is to listen.>
? Why do the children like to read to him? | He doesn't laugh at them or correct them. | He gives them biscuits. | He can read, too. || <He never laughs, he never corrects them>
? Which arguments AGAINST the idea does the writer mention? | allergies and fear of dogs | the price of new books and dog food | too much homework || Forfatteren tar med motargumenter. Da blir teksten mer troverdig.
? Which part is the writer's opinion? | more schools should try it | Biscuit has his own room | Some pupils are allergic || <In my opinion> viser at det er en mening. De andre kan sjekkes.
O worth | verdt | varmt | verre || <It is worth some dog hair on the carpet>: Det er verdt litt hundehår.
? What does the writer do in the last paragraph? | gives an opinion and answers the arguments against | tells a joke about cats | asks for money || Først meningen, så en løsning på problemene, til slutt en konklusjon.
# The woman who sat down
On 1 December 1955, Rosa Parks was on her way home from work in Montgomery, Alabama, in the USA. At that time, the laws there separated black and white people. On the buses, black passengers had to give their seats to white passengers when the bus was full.

The driver told Rosa Parks to stand up. She said no. She was arrested.

She was not the first person to do this. Nine months before, a fifteen-year-old girl called Claudette Colvin had done the same thing. But this time the black people of Montgomery decided to stop using the buses until the rule was changed. They walked, cycled and shared cars, in all kinds of weather, for 381 days. The bus company lost a lot of money.

In the end, the Supreme Court decided that the bus law was against the constitution. Later, people often said that Rosa Parks didn't stand up because her feet were tired. She corrected them. "The only tired I was, was tired of giving in," she wrote.
? What did Rosa Parks refuse to do? | give up her seat | pay for her ticket | leave her job || <The driver told Rosa Parks to stand up. She said no.>
? What did the people of Montgomery do to protest? | They stopped using the buses. | They bought their own buses. | They moved away. || <decided to stop using the buses until the rule was changed>
? How long did the protest last? | more than a year | nine months | one day || 381 dager er litt mer enn ett år (365 dager).
? What did Rosa Parks mean by "tired of giving in"? | She was tired of unfair rules. | Her feet hurt. | She wanted to go home and sleep. || <Give in> = gi etter. Hun var lei av å finne seg i urett.
? Why does the writer mention Claudette Colvin? | to show that several people fought against the rule | because she drove the bus | because she was a judge || Det var mange som kjempet, ikke bare den mest kjente.
O arrested | arrestert | overrasket | hjulpet || Politiet tok henne med.
# A plastic problem
In 1997, a sailor called Charles Moore took a short cut across the Pacific Ocean on his way home to California. For a whole week, he saw plastic every time he went on deck: bottles, toothbrushes, caps. He had sailed into what we now call the Great Pacific Garbage Patch.

Many people think it is an island of rubbish that you can walk on. It isn't. Most of the pieces are smaller than a fingernail, and you can sail through it without noticing. That makes it harder to clean up.

Sun and waves break plastic into tiny bits, but it doesn't disappear. Fish and birds eat it because it looks like food.

What can we do? The best thing is to stop the plastic before it reaches the sea. Much of it comes from fishing gear, and much of it is carried there by rivers. One man can't clean the ocean. But most of us can pick up a bottle.
? How did Charles Moore find the plastic? | He sailed through it. | He was looking for it. | He saw it from a plane. || <took a short cut across the Pacific Ocean on his way home>
? What do many people get wrong? | They think it is an island. | They think it is in the Atlantic. | They think it is new. || <Many people think it is an island of rubbish that you can walk on. It isn't.>
? Why is it hard to clean up? | The pieces are very small. | It is too deep. | It is not allowed by law. || <Most of the pieces are smaller than a fingernail>
O short cut | snarvei | hårklipp | kort tur || En kortere vei hjem.
? Why do fish and birds eat plastic? | It looks like food. | It tastes good. | They are thirsty. || <because it looks like food>
? What does the last sentence mean? | Small actions matter, too. | Bottles are heavy. | Only sailors can help us. || Ingen kan gjøre alt, men alle kan gjøre litt.
# How do you measure happiness?
Every year, thousands of people in more than 140 countries are asked the same question: Imagine a ladder with steps from 0 to 10. The top is the best possible life for you. Which step are you standing on?

The answers become a list of the "happiest" countries. The Nordic countries usually do very well, and Finland has been at the top for many years. Many Finns were surprised. "We don't even smile on the bus!" said one of them.

That is perhaps the point. The question is not about how often you laugh, but how satisfied you are with your life. People who have someone to call when they are in trouble, who trust others and who feel free to choose, often answer with a high number. Money helps too, especially if you have very little.

But be careful with lists like this. Can a whole country really be put on one step of a ladder? Behind the number eight there are people who say three.
? What are people asked to do? | choose a step on a ladder | count how often they laugh | choose the best country || <Which step are you standing on?>
? Why were many Finns surprised? | They don't think they look very happy. | They had never heard of the list before. | They wanted to be last. || <We don't even smile on the bus!>
? What does the list really measure? | how satisfied people are with their lives | how much people smile | how rich people are || <how satisfied you are with your life>
F What often goes together with a high number? | trusting others ; having someone to call | smiling on the bus ; living far away || Se i tredje avsnitt.
O satisfied | fornøyd | mett | overrasket || <Satisfied with your life> = fornøyd med livet.
? What does the writer want us to remember about the list? | An average hides big differences. | The list is always right. | Nobody should ask such questions. || <Behind the number eight there are people who say three.> Et gjennomsnitt skjuler forskjeller.
# The code talkers
During the Second World War, the American forces had a problem. The enemy often managed to break their secret codes. Then a man called Philip Johnston, who had grown up on a Navajo reservation, had an idea. Why not use a language that almost nobody else in the world could understand?

In 1942, twenty-nine young Navajo men made a code based on their own language. There were no Navajo words for things like tanks and submarines, so they used animals. A tank was a "tortoise", and a submarine was an "iron fish". In one battle, six code talkers sent more than 800 messages without a single mistake. The enemy never broke the code.

There is something bitter in this story. Many of these men had gone to schools where they were punished for speaking Navajo. The language that others had tried to take away from them helped to win the war.

The code was secret until 1968, and it was not until 2001 that the first twenty-nine were given gold medals. By then, most of them were dead.
? What was the problem? | The enemy could read their messages. | They had no radios. | They didn't have enough soldiers. || <The enemy often managed to break their secret codes.>
? Why did they use animal names? | Navajo had no words for modern weapons. | The soldiers liked animals. | The enemy was afraid of fish. || <There were no Navajo words for things like tanks and submarines>
? What is "bitter" about the story? | They had been punished for the language that later helped. | The code didn't work. | The food was bad. || <schools where they were punished for speaking Navajo>
O submarine | ubåt | dykker | havfrue || <Iron fish> – en jernfisk er et godt navn på en ubåt!
? How long did it take before the first twenty-nine got their gold medals? | almost sixty years | ten years | one year || Fra 1942 til 2001 er 59 år.
N Hva har dette til felles med samisk historie i Norge? | Barn fikk ikke bruke språket på skolen. | Samene laget en hemmelig kode i krigen. | Samisk ble forbudt i 2001. || Under fornorskingen fikk samiske barn lenge ikke bruke samisk på skolen.
# The race that nobody won
In 1910, two teams set out for a place where no human had ever been: the South Pole. One was led by the Norwegian Roald Amundsen, the other by the Briton Robert Falcon Scott.

Amundsen had learned from the Netsilik Inuit in Canada. He wore clothes made of fur and used sledges pulled by dogs. Scott used ponies, motor sledges and some dogs, but for most of the way his men pulled the sledges themselves.

On 14 December 1911, Amundsen and four others reached the Pole. Scott's team arrived 34 days later and found a Norwegian flag. "Great God! This is an awful place," Scott wrote in his diary. On the way back, all five men in his group lost their lives.

For a long time, Scott was a greater hero in Britain than Amundsen. Today, many people ask other questions. Why did it matter so much to be first? And why do we so seldom hear about the Inuit, who taught Amundsen how to stay alive?
? What did Amundsen learn from the Inuit? | how to dress and travel in the cold | how to use ponies and motor sledges | how to draw maps || Pelsklær og hundespann lærte han av netsilik-inuittene.
? Who reached the South Pole first? | Amundsen's team | Scott's team | the Inuit || <On 14 December 1911, Amundsen and four others reached the Pole.>
? What did Scott find when he arrived? | a Norwegian flag | a house made of ice | a group of Inuit || <found a Norwegian flag>
? What does the title mean? | It ended in tragedy, and maybe it shouldn't have been a race. | The race was stopped. | Both teams came at the same time. || Amundsen kom først, men Scotts gruppe døde. Forfatteren spør om det egentlig var noe å vinne.
O seldom | sjelden | alltid | selvsagt || Vi hører **sjelden** om inuittene.
? What does the writer want us to think about? | whose knowledge we forget to mention | which flag is prettiest | how cold ponies get || Det siste spørsmålet i teksten peker på inuittene, som kunne dette fra før.
# Is it OK to be bored?
You are waiting for the bus. Three minutes. What do you do? If you are like most people, you pick up your phone before you have even noticed that you are bored.

Boredom feels unpleasant, and that is exactly why we have it. It is the brain's way of saying: "Do something else!" In an experiment in Britain, one group had to do something very boring first: copy numbers from a phone book. Afterwards, they came up with more creative ideas for using two plastic cups than the group that hadn't been bored.

When nothing happens, your thoughts begin to walk by themselves. They visit yesterday, next summer and that strange dream you had. That is often when good ideas turn up. In the shower, for example, where you can't bring your phone.

I'm not saying that you should copy phone books. But next time you wait for the bus, try to leave your phone in your pocket. It will be boring. That's the whole point.
? What do most people do when they get bored? | They pick up their phone. | They go for a walk. | They copy numbers from a book. || <you pick up your phone before you have even noticed>
? What did the experiment show? | Boredom can make you creative. | Phone books are interesting. | Plastic cups are useful. || <they came up with more creative ideas>
? What does "your thoughts begin to walk by themselves" mean? | You start to think freely. | You go for a walk by yourself. | You fall asleep. || Et bilde på at tankene får vandre fritt.
? Why does the writer mention the shower? | You can't use your phone there. | It is boring to be clean. | Water makes people more creative. || <where you can't bring your phone>
O unpleasant | ubehagelig | uvanlig | ulovlig || <Un-> + <pleasant> (behagelig).
? What does the writer want the reader to do? | wait without the phone sometimes | throw the phone away | copy a phone book || <try to leave your phone in your pocket>
`));
/* ---------- Gjenfortelle og oppsummere ---------- */
const GJEN = tekster(`
# The lost phone
Ella was on the train to Trondheim when she found a phone under her seat. It was ringing. "Hello?" she said. An old man answered. He was calling his own phone from a café at the last station, and he sounded worried. All the pictures of his late wife were on it. Ella got off at the next station, took a train back and gave him the phone. She was two hours late for her cousin's birthday, but nobody was angry when they heard why.
? What is the best summary? | Ella found an old man's phone and travelled back to give it to him. | Ella went to a birthday party in Trondheim with her cousin. | An old man sat in a café and looked at pictures of his late wife. || En oppsummering skal ha med **hvem**, **hva som skjedde** og **hvordan det gikk**.
? Which detail can you leave out of a short summary? | The phone was under her seat. | Ella found a phone on the train. | She gave it back. || Hvor telefonen lå, er ikke viktig for å skjønne historien.
R Gjenfortell i riktig rekkefølge. | Ella finds a phone on the train. / The owner calls. / She takes a train back. / She arrives late at a birthday. || Hva skjedde først? Følg handlingen.
? You tell the story to a friend. How can you begin? | Did you hear what happened to Ella on the train? | Dear Sir or Madam, | And so they all lived happily ever after. The end. || Til en venn kan du starte med et spørsmål som vekker nysgjerrighet.
# How honey is made
Honey begins with a flower. A bee visits a flower and drinks nectar, a sweet liquid, which it carries home in a special stomach. In the hive, the nectar is passed from bee to bee, and it slowly changes. Then the bees put it into small wax cells. It is still thin like water, so the bees beat their wings to make a warm wind that dries it. When the honey is thick enough, they close each cell with a lid of wax. One bee makes only about one twelfth of a teaspoon of honey in her whole life.
? What is the best summary? | Bees collect nectar from flowers and turn it into honey in the hive. | Bees are sweet insects that love tea. | Honey is yellow and sweet, and many people like it on bread or in tea. || Hovedsaken er **hvordan** nektar blir til honning.
R Forklar i riktig rekkefølge. | A bee drinks nectar from a flower. / The nectar is passed from bee to bee. / The bees dry it with their wings. / They close the cells with wax. || Se etter <then> og <when> i teksten.
? You explain it to a six-year-old. What is best? | Bees fetch sweet juice from flowers and turn it into honey. | Nectar is transformed into honey by means of evaporation. | It's complicated. || Til små barn: korte setninger og kjente ord.
N Hvilken opplysning er et tall det er lurt å sjekke før du bruker den? | en tolvdels teskje per bie | at bier har vinger | at honning er søt || Tall bør alltid sjekkes i en kilde til.
# The new rule
From next Monday, all bicycles must be parked behind the school, not in front of it. The reason is that the fire engine needs the space if something happens. Last month, 43 bicycles were blocking the main door during a fire drill. Bikes that are left in front of the school will be moved to the gym, and their owners must collect them after half past three. New racks with a roof will be ready in April.
? What is the best summary? | From Monday, bikes must be parked behind the school, because of the fire engine. | There was a fire at the school last month, and 43 bicycles were blocking the door. | The school will get a new gym in April. || Ta med **hva**, **når** og **hvorfor**.
? Your friend was ill. What is most important to tell? | Park your bike behind the school from Monday. | There were 43 bicycles in front of the main door. | The racks will have a roof. || Det viktigste er det vennen må **gjøre**.
F Which facts can you leave out in a short message? | 43 bicycles were in the way ; the racks will have a roof | the rule starts on Monday ; the bikes go behind the school || Spør deg selv: Hva må mottakeren vite?
N Hva betyr <a fire drill> her? | en brannøvelse | en brannbil | et bor || Man øver på hva man skal gjøre hvis det brenner.
# Maya's choice
Maya had practised for the violin competition for a whole year. The same morning, her little brother broke his arm. Dad was at sea, so Mum had to take the little boy to the hospital. "Go to the competition," said Mum. "Aunt Lily will take you." In the car, Maya thought about how scared her brother had looked. "Can we turn round?" she asked. At the hospital, she played for her brother, very softly. A nurse opened the door so that the other children could hear, too.
? What is the best summary? | Maya gives up a competition to play for her injured brother. | Maya wins a violin competition. | A nurse plays the violin for sick children at a hospital. || Vendepunktet er at hun ber tanta snu bilen.
? What is the theme? | choosing what matters most | learning to drive | being afraid of hospitals || Handlingen er det som skjer. Temaet er det den **handler om**.
R Gjenfortell i riktig rekkefølge. | Maya practises for a year. / Her brother breaks his arm. / She asks her aunt to turn round. / She plays at the hospital. || Start med bakgrunnen.
? How would the brother tell the story? | I was scared, but then I heard a violin. | I practised for a year. | I drove Maya to the hospital. || Når du bytter forteller, må du tenke på hva **den** personen vet og føler.
# The town that turned off its lights
Every spring, millions of birds fly over the USA at night. They find their way with the help of the stars. But strong lights from tall buildings confuse them, and many crash into the windows. In several cities, people have therefore started to turn off lights they don't need during the weeks when most birds pass. In Chicago, scientists counted the dead birds outside one large building for many years. On nights when half of the windows were dark, far fewer birds died.
? What is the best summary? | City lights confuse birds at night, so some cities turn them off. | Chicago is a large city with many tall buildings and many windows. | Birds like to look at the stars. || Problem + løsning. Det er kjernen i teksten.
? Which sentence says the same in other words? | Birds get lost because of bright buildings. | Birds build their nests in tall buildings. | Bright buildings are beautiful. || <Strong lights … confuse them> = de blir forvirret og finner ikke veien.
R Sett i rekkefølge: problem, grunn, løsning, resultat. | Many birds crash into windows. / Strong lights confuse them. / Cities turn off lights. / Fewer birds die. || Slik er mange sakprosatekster bygget.
N Hvorfor nevner teksten Chicago? | Som bevis på at tiltaket virker | Fordi forfatteren bor der | Fordi det er mange stjerner der || Eksempelet støtter hovedsaken. I en kort oppsummering kan du kutte det.
# The interview
"I didn't choose climbing," says Kofi Mensah, 13. "It chose me." When he was five, he climbed onto the roof of his grandmother's house and couldn't get down. "She didn't shout. She just said, 'You found a way up. Now find the way down.' It took me an hour." Today he trains four days a week. He has fallen many times, and he is still nervous before every climb. "People think that brave means not afraid," he says. "I think it means that you're afraid and you look for the next hold anyway."
? What is the best summary? | Kofi, 13, talks about how he started climbing and what courage means to him. | Kofi's grandmother was angry because he climbed onto the roof of her house. | Kofi is never afraid when he climbs. || Et intervju oppsummeres med **hvem** og **hva det handler om**.
? How can you retell what Kofi said about being brave? | He said that you can be brave and afraid at the same time. | He said that brave people are never afraid. | He said that he is not brave. || Når du gjenforteller, bruker du <He said that …>, og meningen må være den samme.
? What did the grandmother mean? | You can solve this yourself. | I can't see you. | Never climb up there again. || <You found a way up. Now find the way down.>
? Which headline fits best? | "Brave means afraid, but climbing anyway" | Boy falls from roof | How to build a house || Overskriften skal treffe hovedsaken og vekke nysgjerrighet.
# Water from fog
In some dry places near the sea, it almost never rains, but there is a lot of fog. People in Chile and Morocco have learned to catch it. They hang up large nets on the mountains. When the wind blows the fog through the nets, tiny drops stick to the threads, grow bigger and run down into a pipe. There are no engines, and it needs no electricity. A large net can give hundreds of litres on a good day. Then girls and women, who often had to walk for hours to fetch water, get time for other things, such as school.
? What is the best summary? | In dry places, people catch fog with nets, and it makes life easier. | It never rains in Chile and Morocco. | Fishermen in Chile and Morocco use large nets to catch fish in the fog. || Ta med **metoden** og **hvorfor den er viktig**.
? Which sentence says the same in other words? | The system works without power. | The system is very noisy. | The system is only for engineers. || <There are no engines, and it needs no electricity.>
R Forklar i riktig rekkefølge. | The wind blows fog through the net. / Tiny drops stick to the threads. / The drops grow bigger. / The water runs into a pipe. || Følg vanndråpen fra lufta til røret.
N Hva er virkningen for jenter og kvinner, ifølge teksten? | De får tid til andre ting, som skole. | De må gå enda lenger for å hente vann. | De får jobb som fiskere. || <get time for other things, such as school>
# A letter in a bottle
In 2011, two brothers were walking on a beach in Scotland when they found a green bottle. Inside there was a letter in Portuguese. They couldn't read a word of it, so they took it to school, where a girl in the older brother's class had a grandmother from Brazil. The letter was written by a fisherman's daughter. "If you find this," it said, "tell me what your sea looks like." It had no year, only an address. The brothers wrote back and put in a photo of a grey, stormy sea. Seven weeks later they got an answer. "I am sixty-one now," it said. "Thank you. I always wondered."
? What is the best summary? | Two brothers find an old letter in a bottle, answer it and hear from the woman who wrote it. | Two brothers learn Portuguese at school. | A fisherman loses his bottle on a beach. || Ta med begynnelsen, vendepunktet og slutten.
? Why is the ending a surprise? | The letter was written when she was a child. | She doesn't like the photo. | The brothers are sixty-one. || <I am sixty-one now.> Flaska hadde drevet i mange tiår.
R Gjenfortell i riktig rekkefølge. | A fisherman's daughter writes a letter. / The brothers find the bottle. / Someone helps them to read it. / They get an answer. || Det som skjedde aller først, fortelles ikke først i teksten!
? Which detail is important if you want to keep the surprise for the end? | Don't tell her age too early. | Say that the bottle was green. | Say that the sea was stormy. || En god forteller sparer overraskelsen til slutten.
`);
const PARAF = R(`The film was so boring that I nearly fell asleep.|I almost slept because the film wasn't interesting.|I slept well after an exciting film.|I was too tired to go to the cinema with my friends.
She couldn't have done it without her friends.|Her friends helped her to manage it.|She did it all alone.|Her friends couldn't do it.
It took them ages to find the hotel.|They looked for the hotel for a long time.|The hotel was very old.|They found the hotel after a few minutes.
Only a few people came to the meeting.|Not many people came to the meeting.|A lot of people came to the meeting.|Nobody came to the meeting.
The match was cancelled because of the storm.|There was no match, because the weather was too bad.|They played in the storm.|The storm came after the match.
He is not as patient as his sister.|His sister is more patient than he is.|He is more patient than his sister.|They are equally patient.
The shop had run out of milk.|There was no milk left in the shop.|Someone ran out of the shop with the milk.|The shop never sells milk.
I would rather walk than take the bus.|I prefer walking to taking the bus.|I missed the bus, so I walked.|I like the bus better than walking.
Hardly anyone knew the answer.|Almost nobody knew the answer.|Everybody knew the answer.|The answer was hard to spell.
She finally gave up.|In the end, she stopped trying.|She gave us a present at last.|She stood up in the end.
The price has gone up twice this year.|It has become more expensive two times this year.|It costs half as much now.|It has become cheaper this year.
You can't miss it.|It's very easy to find.|You mustn't be late.|You won't feel sad about it.
He kept his promise.|He did what he had said he would do.|He forgot what he had promised to do.|He didn't tell anyone.
We ought to leave soon.|We should go in a few minutes.|We left the place a short time ago.|We don't want to leave.`);
const GJ = {
  paraf: (r, n) => { const x = r.av(vindu(PARAF, n)); return V(`Hvilken setning sier det samme med andre ord?\n\n<${x[0]}>`, x[1], x.slice(2), [{ t: `<${x[0]}>` }, { t: `Det betyr det samme som <${x[1]}>` }], { ...EN, hint: "Se på hele meningen, ikke på enkeltord som går igjen." }); }
};
ferdighet({
  ...T7, id: "e7-gjenfortell", kap: "Lese og gjenfortelle", navn: "Sum it up and tell it", ikon: "🗜️", om: "Finn det viktigste, og fortell det videre med egne ord.", lang: true,
  forklar: () => [
    { t: "En **oppsummering** er teksten kokt ned. Vannet damper bort, og smaken er igjen. Spør: Hvem? Hva skjedde? Hvordan gikk det, eller hvorfor er det viktig?", f: bokser([["Hvem?", "Ella", "bla"], ["Hva?", "found a phone", "gronn"], ["Og så?", "travelled back with it", "oransje"]]) },
    { t: "Detaljer som tall, farger og eksempler kan du ofte kutte. Test: Skjønner man historien **uten** denne opplysningen?", f: linjer([["Ella found a phone", ["under her seat", "graa", "kan kuttes"], "on the train."]]) },
    { t: "Bruk **egne ord**. Da viser du at du har forstått, og du slipper å skrive av. Lær deg å si det samme på en ny måte.", f: tab([["I teksten", "Med egne ord"], ["<It took them ages.>", "<It took a long time.>"], ["<Hardly anyone knew.>", "<Almost nobody knew.>"]]) },
    { t: "Når du forteller hva noen **sa**, bruker du <He said that …>. Skal du fortelle til en seksåring eller en lærer? Velg ord etter hvem som hører på." }
  ],
  oppgave(n, r) { if (r.sjanse(.3)) return GJ.paraf(r, n); const x = r.av(vindu(GJEN, n, 4)); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q) }; }
});

/* ---------- Skrive meningstekster ----------  påstand | for (to) | mot (to) */
const ARG = R(`Schools should start later|Many pupils are tired in the morning.; Sleep helps you to remember what you learn.; You can eat breakfast without hurrying.|The school day will end later, too.; Parents have to go to work early.; There is less time for sports in the afternoon.
Everyone should learn to cook at school|You will need food all your life.; It is cheaper to make your own food.; You learn to read recipes and measure.|It takes time from other subjects.; Kitchens are expensive for the school.; Many learn it at home already.
Phones should stay in a box during the school day|It is easier to concentrate.; People talk more to each other at break.; Nobody can take pictures in secret.|Some need the phone if they are ill.; You can use it to look up words.; Pupils must learn to control it themselves.
Zoos should close|Many animals need more space.; Animals belong in nature.; You can watch films about animals instead.|Some zoos save species that are dying out.; Children learn to care about animals there.; Hurt animals get help there.
Every town should have a skate park|It's a place to meet for free.; You get exercise and fresh air.; Skaters don't have to use the streets.|It can be noisy for the neighbours.; It costs money to build.; Not everybody likes skating.
We should eat less meat|It is better for the climate.; Beans and lentils are cheap and healthy.; You discover new dishes.|Meat has important iron.; Farmers need to earn money.; Many traditional dishes contain meat.
Homework is a good idea|You practise what you have learned.; Parents can see what you are doing.; You learn to plan your time.|Not everyone can get help at home.; You need time for friends and hobbies.; You are tired after a long school day.
Children should decide their own bedtime|You learn to take responsibility.; People need different amounts of sleep.; You know best when you are tired.|Many will stay up too late.; You get grumpy if you sleep too little.; Adults know more about health.`).map(([p, f, m]) => ({ p, f: f.split("; "), m: m.split("; ") }));
const AVSN = R(`I think our school should have a garden.|First of all, we would learn where food comes from.|For example, we could grow carrots and potatoes and use them in cooking lessons.|That is why a small garden would be a great classroom.
In my opinion, everyone should learn first aid.|You never know when someone needs help.|Last summer, my cousin saved her neighbour because she knew what to do.|A few hours of training can save a life.
Many people believe that computer games are a waste of time, but I disagree.|Games can teach you to solve problems and work together.|When I play with my friends, for instance, we have to plan everything carefully.|So the next time someone says that you are wasting your time, tell them what you have learned.
The library is the most important building in our town.|It is open to everybody, and it costs nothing.|My little sister goes there to listen to stories, and my grandfather reads the newspaper there.|Without it, many people would have nowhere to meet.
We should all walk or cycle more.|It is good for your body, and it doesn't pollute the air.|In my class, ten people started to cycle to school last spring, and now nobody wants to stop.|Try it for one week, and see how you feel.
Football teams should mix boys and girls.|In the first place, everyone would get to play with more people.|Our team tried it at a tournament last year, and it was great fun.|For these reasons, I think that more clubs should do the same.`);
const BINDA = bank(`
[First of all|For the first|At first of], I would like to say thank you.|start
School is important. [However|For example|Because], we also need time to rest.|mot
It is cheap. [In addition|However|Instead], it is good for the environment.|mer
There are many ways to help. [For example|However|In conclusion], you can pick up litter.|eks
[In conclusion|First of all|For instance], I believe that the skate park should be built. (last paragraph)|slutt
Some people hate winter. [Others|Other|Another ones] love it.|andre
It was raining. [Therefore|In conclusion|For example], we took the bus.|derfor
[On the other hand|For example|Because of], some people think that it is too expensive.|mot
I like the idea [because|because of|so that] it is simple.|grunn
We couldn't sleep [because of|because|so] the noise.|grunn2
[Although|However|But] it was late, nobody wanted to go home.|selvom
It is both useful [and|or|but] fun.|both
`, { start: "<First of all> = for det første, når du starter.", mot: "<However, on the other hand> varsler en motsetning.", mer: "<In addition> = i tillegg. Du legger til et argument av samme slag.", eks: "<For example> innleder et eksempel.", slutt: "<In conclusion> = til slutt, når du oppsummerer.", andre: "<Some … others …> = noen … andre …", derfor: "<Therefore> = derfor. Det viser et resultat.", grunn: "<Because> + en hel setning (med verb).", grunn2: "<Because of> + et substantiv (uten verb).", selvom: "<Although> = selv om. Det binder to setninger sammen.", both: "<Both … and …> = både … og …" }, "Hvordan henger de to delene sammen: tillegg, motsetning, grunn, eksempel eller slutt?");
const DELN = ["mening (<topic sentence>)", "grunn (<reason>)", "eksempel (<example>)", "avslutning (<conclusion>)"].map(e);
const STY = R(`Dogs are great because they get you out of the house every day.|Dogs are great because they are the best.|Dogs are great, and everyone who disagrees is completely wrong.|Den første gir en grunn som kan forklares og sjekkes. De andre gjentar bare påstanden.
We need a new bus stop. Today, twenty children have to cross a busy road.|We need a new bus stop. The old one is so ugly!|We need a new bus stop, and we need it now! Everybody I know agrees!!!|Et konkret problem overbeviser mer enn utropstegn.
The pool should be open on Sundays, when families have time to go together.|The pool should be open on Sundays because I say so, and I am always right.|The pool should be open on Sundays, or we will be very angry.|Argumentet gjelder mange, ikke bare den som skriver.
Reading aloud is useful. In our class, seven of ten said that it made them more confident.|Reading aloud is useful, because it is useful to read aloud.|Reading aloud is useful, and only silly people disagree.|Et tall fra en undersøkelse er et godt eksempel. Å kalle andre dumme svekker deg.
I understand that a new hall is expensive, but we can share the cost with the sports club.|It isn't expensive at all. Money doesn't matter.|If you think it's expensive, you're wrong.|Forfatteren svarer på et motargument med en **løsning**.
We should have a longer break, because it takes ten minutes just to get dressed in winter.|We should have a longer break. Please, please, please!|We should have a longer break because breaks are breaks.|Et konkret, sant eksempel fra hverdagen er sterkt.
Leave your car at home on short trips. A cold engine pollutes more.|Leave your car at home. Nobody likes cars.|Leave your car at home, because my uncle says so.|Første setning forklarer **hvorfor**. En onkel er ikke nok som kilde.`);
const ME = {
  sorter: (r, n) => { const x = r.av(vindu(ARG, n, 4)), k = n < 3 ? 2 : 3, a = r.trekk(x.f, k), b = r.trekk(x.m, k); return SO(`<${x.p}.> Er argumentene for eller mot?`, ["for", "mot"], [...a.map(y => [y, 0]), ...b.map(y => [y, 1])], [{ t: `**For:** <${a.join(" ")}>` }, { t: `**Mot:** <${b.join(" ")}>` }], { ...EN, hint: "Tenk deg at du er enig i påstanden. Ville du brukt dette argumentet?" }); },
  rekke: (r, n) => { const x = r.av(vindu(AVSN, n, 4)); return RE("Sett setningene i rekkefølge så de blir et godt avsnitt: mening, grunn, eksempel, avslutning.", x, x.map((y, i) => ({ t: `**${stor(DELN[i].replace(/ \(.*/, ""))}:** <${y}>` })), { ...EN, hint: "Start med meningen. Hvilken setning runder av?" }); },
  del: (r, n) => { const x = r.av(vindu(AVSN, n, 4)), i = r.hel(0, 3); return V(`Hva gjør den uthevede setningen i avsnittet?\n\n${x.map((y, j) => j === i ? `**<${y}>**` : `<${y}>`).join(" ")}`, DELN[i], DELN.filter((_, j) => j !== i), [{ t: "Et godt avsnitt har fire deler: mening, grunn, eksempel og avslutning." }, { t: `Denne setningen er: ${DELN[i]}.` }], { hint: "Sier den hva forfatteren mener, hvorfor, viser den et eksempel, eller runder den av?" }); },
  sterk: (r, n) => { const x = r.av(vindu(STY, n, 5)); return V("Hvilket argument er sterkest?", x[0], [x[1], x[2]], x[3], { ...EN, hint: "Et godt argument har en grunn eller et eksempel som andre kan sjekke." }); },
  svar: (r, n) => { const l = R(`School lunches are too expensive.|That may be true, but a healthy lunch helps pupils to learn.|Lunch is at twelve o'clock, and we eat in the big hall.\nNobody will use the new library.|Last year, more than 2,000 people visited the old one.|Libraries have many books, and some of them are very old.\nA class pet is too much work.|We can share the work, so that everyone helps for one week.|Pets are cute, and my favourite animal is the rabbit.\nYoung people can't cook.|In our class, eight pupils make dinner every week.|Dinner is a meal, and so are breakfast and lunch.\nIt always rains on sports day.|Then we can use the hall, like we did last year.|Rain is wet, and snow is cold.\nMusic lessons are a waste of time.|Studies show that playing an instrument trains your memory and patience.|I play the drums.`).filter(x => !/^Music/.test(x[0])), x = r.av(l); return V(`Noen sier: <${x[0]}> Hvilket svar møter motargumentet best?`, x[1], [x[2], r.av(["You are wrong, and everybody knows that.", "That's just silly. Nobody thinks like you do.", "I don't care what you think about this."])], [{ t: `<${x[1]}>` }, { t: "Å møte et motargument betyr å ta det på alvor og svare på akkurat **det**." }], { ...EN, hint: "Hvilket svar handler om det personen faktisk sa?" }); }
};
ferdighet({
  ...T7, id: "e7-mening", kap: "Skrive og bli bedre", navn: "Say what you think", ikon: "📣", om: "Skriv avsnitt med mening, grunn, eksempel og avslutning.",
  forklar: () => [
    { t: "«Fordi jeg synes det» overbeviser ingen. Et godt avsnitt er som en burger: **meningen** øverst, **grunn** og **eksempel** i midten, og en **avslutning** nederst.", f: bokser([["Mening", "<In my opinion, …>", "bla"], ["Grunn", "<… because …>", "gronn"], ["Eksempel", "<For example, …>", "oransje"], ["Avslutning", "<That is why …>", "lilla"]]) },
    { t: "Vis at du kjenner **motargumentene**, og svar på dem. Da virker du klokere, ikke svakere.", f: linjer([[["It is expensive,", "graa", "motargument"], ["but", "rod"], ["we can share the cost.", "gronn", "svar"]]]) },
    { t: "Bindeordene er veiskilt for leseren: <first of all, in addition, however, therefore, in conclusion>.", f: tab([["Hva skjer nå?", "Bindeord"], ["mer av det samme", "<in addition>"], ["motsetning", "<however>"], ["resultat", "<therefore>"], ["avslutning", "<in conclusion>"]]) },
    { t: "**Vanlig feil:** <because> og <because of>. Kommer det en setning med verb, bruker du <because>. Kommer det bare et substantiv, bruker du <because of>.", f: feilrett([["because of it rained", "because it rained"], ["because the rain", "because of the rain"]]) }
  ],
  oppgave: grader([[ME.sorter, B.fyll(BINDA), ME.sterk, ME.sorter], [ME.sorter, B.fyll(BINDA), ME.sterk, ME.rekke], [ME.del, ME.rekke, B.fyll(BINDA), ME.sterk, ME.sorter], [ME.del, ME.rekke, B.velg(BINDA), ME.svar, B.fylle(BINDA, 2)], [ME.del, ME.svar, B.fylle(BINDA, 3), ME.rekke, ME.sterk]])
});

/* ---------- Bearbeide etter tilbakemelding ----------  tilbakemelding | bedre | feil | feil | hvorfor */
const TILB = R(`
Show, don't tell. How do we see that he is nervous?|His hands were shaking, and he dropped the key twice.|He was very, very nervous.|He was very nervous, more nervous than he had ever been.|I stedet for å **si** hvordan han har det, viser du hva han gjør.
You use "said" in every line. Can you vary it?|"Run!" shouted Mei. "I can't," whispered Max.|"Run!" said Mei. "I can't do it," said Max.|"Run!" Mei. "I can't," Max.|<Shouted> og <whispered> forteller oss også **hvordan** det blir sagt.
The beginning is a bit slow. Start in the middle of the action!|The door slammed behind us, and the light went out.|My name is Max, I am twelve, and I have brown hair.|This is a story about a door.|En start midt i handlingen drar leseren rett inn.
You jump between past and present. Choose one.|She opened the box and looked inside.|She opened the box and looks inside.|She opens the box and looked inside.|Hold deg til én tid når du forteller. Her er begge verbene i fortid.
This sentence is too long. Can you split it?|We took the bus to the lake. Then we swam until it got dark.|We took the bus to the lake and we swam and it got dark and we went home and we ate and we slept.|We bus lake swam dark.|Et punktum gir leseren en pust i bakken.
Too many short sentences. Can you join some of them?|When the rain stopped, we ran outside and jumped in the puddles.|The rain stopped. We ran. We went outside. We jumped.|The rain stopped we ran outside we jumped in the puddles it was fun.|Bruk <when> og <and> for å binde sammen. Men husk tegnene!
I don't understand why she left. Can you explain?|She left because she had promised to call her grandmother at six.|She left. She just left.|She left, and then she was gone, and nobody ever saw her again.|Nå får vi grunnen: <because …>.
"Nice" doesn't tell me much. Find a more precise word.|The soup was hot and spicy.|The soup was very nice.|The soup was nice, nice, nice.|<Hot and spicy> lar oss nesten smake suppa.
Your ending comes too suddenly. What did he learn?|After that day, Bilal never laughed at anyone's accent again.|And then it was over. The end.|Bilal had a blue jacket.|Slutten viser hva som har forandret seg.
This is a formal letter. Look at the tone.|Could you please let me know when the hall is free?|Hey, when's the hall free? We wanna play there, OK?|Tell me when the hall is free!!!|Høflig og rolig passer i et formelt brev.
You repeat the same information twice.|The lake is deep and full of fish.|The lake is deep. It is a deep lake, and the water is deep.|The lake lake is deep.|Si det én gang, og legg heller til noe nytt.
Who is "they"? I get confused.|The twins waved to the neighbours, and the neighbours waved back.|They waved to them, and they waved back.|They waved, and them, too.|Når to grupper er med, må du bruke navn eller substantiv.
`);
const RETT7 = bank(`
When I [came|come|comed] home, the door was open.|tid||got/arrived
She has [written|wrote|write] three letters this week.|perf
My brother and I [were|was|is] late again.|enig||are
He plays the piano very [well|good|goodly].|adv
I have known her [since|for|from] 2020.|since
The boy [who|which|he] lives next door is from Ghana.|who||that/=The boy next door is from Ghana.
There [were|was|is] no lights in the house.|enig||are
[Their|There|They're] dog barks all night.|lik||The
You should [be|to be|being] more careful.|modal
It was the [best|goodest|most good] day of my life.|grad||very best
We didn't [see|saw|seen] anybody.|did
She is [taller|more tall|more taller] than her father.|grad
I bought it [yesterday|since yesterday|for yesterday].|tidsord
He doesn't have [any|no|some] money left.|any||=He has no money left./=He doesn't have money left./=He hasn't any money left.
The [children's|childrens|childrens'] shoes were wet.|eier
I'm not [used to|use to|used for] getting up so early.|used
`.split("\n").filter(x => !/^I bought it/.test(x)).join("\n"), { tid: "Fortellingen er i fortid: <came>.", perf: "Etter <has> og <have> kommer 3. form: <written>.", enig: "Verbet må passe til subjektet: Er det én eller flere?", adv: "Hvordan gjør han det? Da trengs et adverb: <well>.", since: "<Since> + når det startet. <For> + hvor lenge.", who: "<Who> om folk og <which> om ting. Ingen <he> i tillegg.", lik: "<Their> = deres. <There> = der. <They're> = de er.", modal: "Etter <should> kommer grunnformen uten <to>.", grad: "Bruk én måte å gradbøye på: <-er/-est> eller <more/most>, og husk <good – better – best>.", did: "Etter <didn't> kommer grunnformen.", any: "Én nektelse er nok på engelsk: <doesn't … any>.", eier: "<Children> er flertall uten s: <children's>.", used: "<Be used to> = være vant til." }, "Les setningen høyt, ett ord om gangen.");
const BYTT = R(`The food was [good].|delicious|busy|sharp\nWe [went] slowly along the beach.|walked|ran|flew\nIt was a [big] mountain.|enormous|tiny|wooden\nShe was [very tired] after the race.|exhausted|bored|early\n"Help!" he [said].|screamed|whispered|agreed\nThe film was [very funny].|hilarious|terrible|short\nHe [looked] at the tiny letters through his glasses.|stared|listened|smiled\nI was [very hungry] when I came home.|starving|thirsty|sleepy\nThe water was [very cold].|freezing|boiling|salty\nMy room was [very dirty].|filthy|tidy|bright\nIt was a [bad] storm.|terrible|gentle|short\nThe old woman was [very happy] when she saw the letter.|delighted|worried|surprised`).map(([s, a, b, c]) => { const w = /\[(.+)\]/.exec(s)[1]; return { s: s.replace(/[[\]]/g, ""), w, a, f: [b, c] }; });
const UTK = R(`Last summer we [go] to a farm in Wales. I fed the lambs every morning. It was fun.|went|Teksten er i fortid, så <go> må bli <went>.\nMy best friend is called Amina. [He] is the funniest person I know. She can make anyone laugh.|She|Amina omtales som <she> i resten av teksten.\nThe museum opens at ten. [Its] free for children. You can buy lunch there.|It's|<It is> forkortes med apostrof.\nFirst we washed the potatoes. Then we [cutted] them and boiled them.|cut|<Cut – cut – cut> er uregelrett.\nI have two sisters. They [is] older than me, and they always borrow my clothes.|are|<They are>.\nThe wind was strong, and the boat moved [quick]. We held on tight.|quickly/fast|Hvordan beveget den seg? Adverb: <quickly>.\nWe have lived here [since] ten years. I know everyone in the street.|for|Hvor lenge: <for ten years>.\nThere were hardly any [peoples] on the beach. We had it all to ourselves.|people|Flere mennesker: <people>.\nMy uncle, [which] is a pilot, has been to sixty countries.|who|Om folk: <who>.\nI asked her where [was she] going. She didn't answer.|she was|Spørsmål inni en setning snur ikke.\nThis book is [more better] than the first one. I read it in two days.|better/much better/even better|<Better> er nok alene.\nShe told me a secret. I didn't [told] anyone.|tell|Etter <didn't> kommer grunnformen.`).map(([s, a, h]) => ({ s, f: /\[(.+)\]/.exec(s)[1], a: a.split("/")[0], alle: a.split("/"), h }));
const PLAN7 = R(`Les teksten høyt for deg selv, og hør om noe skurrer.|Sjekk innhold og rekkefølge: Er alt med?|Rett grammatikk og rettskriving.|Lever den ferdige teksten.
Skriv et utkast.|Be en venn om tilbakemelding.|Velg to ting du vil gjøre bedre.|Skriv teksten på nytt.`);
const BE = {
  tilb: (r, n) => { const x = r.av(vindu(TILB, n, 6)); return { ...V("Du har fått denne tilbakemeldingen. Hvilken setning viser at du har brukt den?", x[1], [x[2], x[3]], [{ t: `<${x[1]}>` }, { t: x[4] }], { ...EN, hint: "Hva ber tilbakemeldingen deg egentlig om å gjøre?" }), fig: arket(`<${x[0]}>`, { tittel: "{en:Feedback}" }) }; },
  bytt: (r, n) => { const x = r.av(vindu(BYTT, n, 7)); return V(`<${x.s}>\n\nHvilket ord er mer presist enn <${x.w}> og beholder meningen?`, x.a, x.f, [{ t: `<${x.s.replace(x.w, x.a)}>` }, { t: `<${stor(x.a)}> sier det samme som <${x.w}>, men tydeligere.` }], { ...EN, hint: "Sett ordet inn i setningen. Betyr den fortsatt det samme, bare sterkere?" }); },
  finn: (r, n) => { const x = r.av(vindu(UTK, n, 7)); return { type: "merk", sp: "Du leser korrektur på et utkast. Trykk på feilen.", tekst: x.s, ...EN, losning: [{ t: `<${x.f}> → <${x.a}>. ${x.h}` }], hint: "Les én setning om gangen. Sjekk verbene først." }; },
  skriv: (r, n) => { const x = r.av(vindu(UTK, n, 7)); return TE(`Det er én feil i utkastet. Skriv det som skal stå **i stedet for** feilen.\n\n<${x.s.replace(/[[\]]/g, "")}>`, x.alle, [{ t: `<${x.f}> → <${x.a}>. ${x.h}` }], { ...EN, hint: `Feilen er i setning nummer ${tallord(x.s.slice(0, x.s.indexOf("[")).split(/[.!?] /).length)}.` }); },
  god: (r, n) => { const l = R(`I like the way you describe the storm. Could you tell us more about how Max feels?|It's not very good. Can you write another one?|It's good. Is it long?|Den sier hva som er bra, og foreslår **én** konkret ting.\nYour reasons are clear. Maybe you can add an example in paragraph two?|I don't like it. Why did you write about this and not about football?|Perfect! Don't change anything!|Konkret, vennlig og lett å gjøre noe med.\nThe ending surprised me! I got a bit lost in the middle, though. Who is Sam?|You should write better. Don't you agree?|It's OK, I guess. I have read better texts.|Leseren forteller hvor hen falt av. Det er nyttig for den som skriver.\nGreat title! Check the verbs in the first paragraph. Some are in the present tense.|There are lots of mistakes in this text. Find them!|Your handwriting is ugly, so I stopped reading.|Den sier akkurat **hvor** og **hva** du skal se etter.\nI could almost smell the kitchen. What if you started with that sentence?|Why did you write about a kitchen?|My text is better. Do you want to read it?|Ros + et forslag. Da får den som skriver, lyst til å fortsette.`), x = r.av(l); return V("Hvilken tilbakemelding er mest til hjelp for den som har skrevet?", x[0], [x[1], x[2]], [{ t: `<${x[0]}>` }, { t: x[3] }], { ...EN, hint: "Hvilken kan du gjøre noe med etterpå?" }); }
};
ferdighet({
  ...T7, id: "e7-bearbeid", kap: "Skrive og bli bedre", navn: "From draft to final text", ikon: "🛠️", om: "Bruk tilbakemeldinger, finn feil og velg bedre ord.",
  forklar: () => [
    { t: "Det første du skriver, heter et **utkast** (<a draft>). Det skal ikke være perfekt! Jobben etterpå er det som gjør teksten god.", f: bokser([["Draft", "Få ned ideene.", "gul"], ["Feedback", "Hva ser en annen?", "bla"], ["Edit", "Endre innhold, så språk.", "oransje"], ["Final text", "Les én gang til.", "gronn"]]) },
    { t: "<Show, don't tell>: Vis hva personen gjør, så skjønner leseren følelsen selv.", f: linjer([[["He was nervous.", "rod", "sier det"]], [["His hands were shaking.", "gronn", "viser det"]]]) },
    { t: "Bytt slappe ord med presise. <Very cold> blir <freezing>, og <went slowly> blir <walked> eller <crept>.", f: tab([["Slapt", "Presist"], ["<very tired>", "<exhausted>"], ["<very funny>", "<hilarious>"], ["<very hungry>", "<starving>"]]) },
    { t: "**Gi god tilbakemelding til andre:** Si én ting som virker, still ett spørsmål, og foreslå én ting.", f: prat("Mei: I love the first line! Who is Sam? Maybe you can tell us earlier.\nMax: Oh, right! I'll fix it.") }
  ],
  oppgave: grader([[BE.tilb, BE.bytt, B.velg(RETT7), BE.finn, BE.god], [BE.tilb, BE.bytt, B.finn(RETT7), BE.finn, BE.god], [BE.tilb, BE.bytt, B.finn(RETT7), BE.skriv, BE.god], [BE.tilb, BE.skriv, B.rett(RETT7), BE.bytt], [BE.tilb, BE.skriv, B.rett(RETT7), B.flere(RETT7)]])
});

/* ---------- Skrive egne tekster ---------- */
const FRI7 = [
  { sp: "Skriv spørsmål til et intervju. Velg en person du er nysgjerrig på, for eksempel en brannkonstabel, en bestemor eller en spillutvikler. Skriv hvem det er, og minst seks gode spørsmål.", sjekk: ["Begynner de fleste spørsmålene med <who, what, when, where, why> eller <how>?", "Har du <do, does> eller <did> der det trengs?", "Kan spørsmålene gi lengre svar enn ja og nei?"], min: 35, eksempel: "I would like to interview a firefighter. Why did you choose this job? What was the first fire like? How do you stay calm when everything is burning? What do you do on quiet days at the station? Have you ever been really scared? What should every child know about fire? What do you eat when you come back at night?" },
  { sp: "Skriv et innlegg til skoleavisa om en ting i nærmiljøet som du ville gjort bedre.", sjekk: ["Skjønner leseren hva problemet er?", "Har du foreslått en løsning?", "Har du en overskrift som vekker interesse?"], min: 50, eksempel: "Give us a light!\n\nEvery morning in winter, about thirty of us walk through the little forest behind the shop. It is completely dark, and the path is full of ice. Last week two people fell. I think the town should put up five lamps and throw some sand on the path. It isn't expensive, and we would all feel safer. If you agree, write your name on the list outside the library." },
  { sp: "Skriv en dagbokside fra en annen person: en astronaut, en viking, en keeper eller hvem du vil.", sjekk: ["Skriver du <I> hele veien?", "Får vi vite hva personen føler, ikke bare hva som skjer?", "Holder du deg til én tid når du forteller?"], min: 50, eksempel: "Day 12 at sea. The wind has gone, and the sail hangs like a wet blanket. We have rowed since the sun came up, and my hands are full of blisters. Nobody says it, but we all think it: Are we lost? This evening Astrid saw a bird with a small branch in its mouth. She shouted so loudly that I nearly fell into the water. A bird means land. I'm so tired that I can hardly write, but tonight I will sleep with a smile." },
  { sp: "Lag en oppskrift eller en bruksanvisning for noe du kan godt: en rett, et triks, et spill eller en ting du kan bygge.", sjekk: ["Kommer trinnene i riktig rekkefølge, med ord som <first, then, finally>?", "Bruker du verb som gir beskjed (<mix, cut, turn>)?", "Kunne en som aldri har prøvd, fått det til?"], min: 45, eksempel: "How to make a paper boat. You need one sheet of paper. First, fold the paper in half. Then fold the two top corners down to the middle, so that it looks like a roof. After that, fold up the paper at the bottom on both sides. Now you have a hat! Open the hat, press it flat into a square and fold up the corners. Finally, pull the two sides gently apart. Try it in the sink before you take it to the river." },
  { sp: "Skriv et brev til en på din alder i et engelskspråklig land. Fortell om en vanlig dag, og still spørsmål.", sjekk: ["Har brevet hilsen, innhold og avslutning?", "Har du stilt minst tre spørsmål?", "Har du fortalt noe som er annerledes enn i det andre landet?"], min: 60, eksempel: "Dear Aroha, My name is Jonas, and I live in the north of Norway. In December the sun doesn't come up at all, so we use head torches when we walk to school. I start at half past eight, and I always bring my own lunch, which is bread with brown cheese. After school I play table tennis. What is the weather like in New Zealand now? Do you wear a school uniform? And what do you like to do with your friends? I hope you will write back. Best wishes, Jonas" },
  { sp: "Skriv et kort dikt eller en sangtekst om noe du er glad i, sint på eller lurer på. Det må ikke rime.", sjekk: ["Har du med minst ett bilde, for eksempel med <like> eller <as>?", "Har du lest det høyt og kjent på rytmen?", "Har du gjentatt et ord eller en linje med vilje?"], min: 25, eksempel: "My town is asleep,\nbut the snow is awake.\nIt walks on the roofs\nlike a cat on a cake.\n\nIt covers the cars,\nand it covers the street.\nMy town is asleep\nwith the snow on its feet." },
  { sp: "Gjenfortell en bok, en film eller en sang du liker, for en som ikke kjenner den. Ikke røp slutten!", sjekk: ["Får leseren vite hvem det handler om, og hva problemet er?", "Har du brukt egne ord?", "Har du latt være å røpe slutten?"], min: 50, eksempel: "I have just read a book about a girl called Lin who lives in a lighthouse with her grandfather. One night, the light goes out, and a ship is on its way towards the rocks. Lin has never been allowed to touch the big lamp, and her grandfather is ill in bed. She only has a small torch and an old boat. What can she do? I won't tell you how it ends, but I read the last forty pages without moving. If you like the sea and stories about brave people, you should read it." },
  { sp: "Skriv en melding og en e-post om det samme: Du kan ikke komme på trening på torsdag. Meldingen er til en venn, e-posten er til en trener du ikke kjenner så godt.", sjekk: ["Er meldingen kort og uformell?", "Har e-posten hilsen, grunn og avslutning?", "Er det tydelig **når** du ikke kan komme?"], min: 45, eksempel: "Hey Sam! Can't come on Thursday, my cousins are here. Save me a spot on Saturday!\n\nDear Mr Lund, Unfortunately, I can't come to training on Thursday, because we have visitors from Poland. I will practise at home instead, and I will be back on Saturday. Could you please tell me if there is anything special I should practise? Best regards, Mei Chen" },
  { sp: "Hva mener du: Bør alle barn få bestemme leggetiden sin selv? Skriv ett eller to avsnitt.", sjekk: ["Står meningen din tidlig i teksten?", "Har du minst én grunn og ett eksempel?", "Har du svart på et motargument med <However> eller <but>?"], min: 60, eksempel: "In my opinion, children should decide their own bedtime at the weekend, but not on school days. First of all, we need to learn to feel when we are tired. For example, I once stayed up until midnight, and the next day I fell asleep during a film I really wanted to see. After that, I went to bed earlier. Some people say that children will always stay up too late. That may be true at first, but I think that most of us learn quickly. In conclusion, two free evenings a week would be a good start." },
  { sp: "Forklar en norsk tradisjon eller et norsk ord for en på din alder i et annet land. Velg selv, for eksempel 17. mai, dugnad, joik eller matpakke.", sjekk: ["Skjønner en som aldri har vært i Norge, hva det er?", "Har du sagt hvorfor det er viktig, eller hva du selv synes?", "Har du store bokstaver på måneder, språk og folk?"], min: 55, eksempel: "In Norway we have a word that is hard to translate: dugnad. It means that people come together to do a job for free, for example to clean the schoolyard or paint the clubhouse. Nobody has to come, but almost everybody does. Afterwards we often eat waffles together. When I was little, I thought it was boring to pick up leaves in the rain. Now I like it, because you get to know your neighbours, and the place looks much better when you are finished." },
  { sp: "Skriv en fortelling som begynner slik: <The letter had been under the floor for sixty years.>", start: "The letter had been under the floor for sixty years. ", sjekk: ["Skjer det noe uventet?", "Har du med minst én replikk med riktige anførselstegn?", "Er hele fortellingen i fortid?"], min: 70, eksempel: "The letter had been under the floor for sixty years. We found it when Dad was repairing the kitchen. The paper was yellow, and the ink was almost gone. \"Read it,\" whispered my sister.\n\nIt was a recipe for an apple cake, and at the bottom somebody had written: \"To the next person who lives here. This is the best thing about this house. Please bake it.\"\n\nSo we did. The whole house smelled of cinnamon. When the cake was finished, Dad took a clean piece of paper and copied the recipe. Before he put the last board back, he put both letters under the floor." },
  { sp: "Skriv om hvem du er. Hva har gjort deg til den du er: folk, steder, språk, ting du liker? Du bestemmer selv hva du vil ha med.", sjekk: ["Har du med minst to ting som er viktige for deg, og sagt hvorfor?", "Har du brukt et eksempel, ikke bare en liste?", "Har du lest gjennom og byttet ut minst ett ord med et mer presist?"], min: 60, eksempel: "I am a mix of many things. From my grandfather I got my big ears and my love for old radios. From my mother I got two languages, and I dream in both of them. I live in a small town where the wind never stops, so I have learned to shout and to laugh at the weather. I'm shy with new people, but not when I have a saxophone in my hands. My best friend says that I am slow. I say that I'm careful. I don't know what I want to become, but I know that there will be music in it." }
];
const FRI7F = (r, n) => ({ type: "fri", ...r.av(vindu(FRI7, n, 3, .5)), ...EN });
ferdighet({
  ...T7, id: "e7-skriv", kap: "Skrive og bli bedre", navn: "Your own texts", ikon: "✍️", om: "Skriv til en venn, til en trener og til verden. Vurder teksten din etterpå.", lang: true, uprovd: true, per: 5,
  forklar: () => [
    { t: "Før du skriver, svar på tre spørsmål: **Hvem** skriver du til? **Hva** vil du at de skal vite, føle eller gjøre? **Hvordan** bør teksten se ut?", f: bokser([["Hvem?", "Venn, trener, alle", "bla"], ["Hva?", "Fortelle, spørre, overbevise", "gronn"], ["Hvordan?", "Melding, brev, fortelling", "oransje"]]) },
    { t: "Lag en liten plan med stikkord. Fire ord er nok til å komme i gang, og da slipper du å stirre på et tomt ark.", f: arket("1. letter – floor\n2. recipe\n3. we bake\n4. two letters back", { tittel: "Plan" }) },
    { t: "Mangler du et ord? Skriv det på en annen måte, eller slå det opp i en ordbok. Skriv helst <a small bird> enn å stoppe helt fordi du ikke vet hva «meis» heter." },
    { t: "Når du er ferdig: Vent litt, les høyt, og sammenlign med sjekklista. Teksten får du se ved siden av et eksempel, men det finnes mange gode svar. Ditt skal være **ditt**." }
  ],
  oppgave: grader([[FRI7F, BE.bytt, ME.sterk, BE.tilb], [FRI7F, BE.tilb, ME.rekke, BE.bytt], [FRI7F, FRI7F, BE.tilb, ME.rekke, BE.skriv], [FRI7F, FRI7F, BE.tilb, BE.skriv, B.rett(RETT7)], [FRI7F, FRI7F, BE.skriv, B.rett(RETT7)]])
});
/* ---------- Kilder ----------  hva du vil vite | best | dårligere | dårligst | hvorfor */
const KILD7 = R(`
You want to know what the Sámi national day means to Sámi people.|an interview with a Sámi writer|a travel blog written after a weekend in the north|an advertisement for winter jackets|Den som har opplevd det selv, vet mest. Det kalles en **førstehåndskilde**.
You want to know if a new phone is good.|a test by a magazine that compared ten phones|the company that sells it|a famous person who was paid to say that it is great|De som tjener penger på telefonen, er ikke nøytrale.
You want to know how many people live in New Zealand.|New Zealand's official statistics|an old geography book from 1985|a comment under a video|Offisielle tall som er nye, er det beste her. Boka er for gammel.
You want to know what happened in a football match.|a match report that quotes both teams|a post by an angry fan|a rumour from a friend of a friend|Rapporten viser begge sider. En sint fan ser det bare fra sin side.
You want to know if a picture of a pink dolphin is real.|a fact-checking website|the person who shared it|the number of likes|Antall likerklikk sier hvor mange som liker noe, ikke om det er sant.
You want to know how to help someone who has fainted.|the Red Cross|a scene from an action film|a chatbot that gives no sources|Når det gjelder helse, må du bruke kilder med fagfolk.
You want to know what school was like in Britain in 1950.|letters and interviews with people who went to school then|a fantasy film about a school|a story your classmate made up|Brev og intervjuer fra tiden er førstehåndskilder.
You want to know what a law says.|the government's own website|a joke on social media|a film about a police officer|Gå til den som lager loven.
You want to know the opening hours of a museum today.|the museum's website|an old brochure|a review from three years ago|Nærmest kilden og nyest mulig.
You want to know what other people thought about a book.|reviews by several readers|the text on the back of the book|the writer's mother|Baksiden er reklame. Flere ulike lesere gir et riktigere bilde.
`);
const PAR7 = [
  ["Two texts about sharks", "Sharks attack thousands of people every week! Never go swimming!", "sharksRscary.example", "About 60 to 70 unprovoked shark bites are recorded in the whole world in a normal year.", "a university museum", 1, "Den andre teksten har tall, og et universitet står bak. Den første bruker utropstegn og skremsler."],
  ["Two texts about sleep", "Most children between six and twelve need nine to twelve hours of sleep.", "a health service, updated this year", "Buy our pillow, and you will only need three hours of sleep!", "a pillow company", 0, "Putefirmaet vil selge puter. Helsetjenesten tjener ingenting på at du tror dem."],
  ["Two texts about a new skate park", "The park will open in June, says the mayor. Some neighbours are worried about noise.", "the local newspaper", "EVERYBODY hates the new park. Share if you agree!!!", "an anonymous account", 0, "Avisa har snakket med flere og viser flere sider. <Everybody> er nesten aldri sant."],
  ["Two pictures of a storm", "This photo was taken by our reporter in the harbour at 8 a.m. today.", "a news website", "WOW! Look at this wave today! (The same photo was posted in 2014.)", "a page with funny videos", 0, "Et bildesøk kan vise at et bilde er gammelt. Den første sier hvem som tok det, hvor og når."],
  ["Two texts about chocolate", "Chocolate makes you clever, says a new study. The study was paid for by a chocolate factory.", "a chocolate magazine", "There is no proof that chocolate makes you clever. We looked at twenty studies.", "a group of scientists", 1, "Tjue studier veier mer enn én, og sjokoladefabrikken har noe å tjene på svaret."],
  ["Two answers about Uluru", "Uluru is a very large rock in Australia. The Anangu people are its traditional owners.", "the national park", "Uluru is a mountain in New Zealand.", "a chatbot that didn't give a source", 0, "Uluru ligger i Australia. Samtaleroboter kan høres sikre ut og likevel ta feil. Sjekk alltid."]
].map(([t, a, ak, b, bk, i, h]) => ({ t, x: [[a, ak], [b, bk]], i, h }));
const VARS = R(`The headline is written in capital letters with five exclamation marks.|1\nThe text says who wrote it and when.|0\nNo other website says the same.|1\nThere is a list of sources at the end.|0\nIt says "Share this before they delete it!"|1\nThe writer has talked to people who disagree.|0\nThe web address is almost like a famous newspaper's, but one letter is wrong.|1\nThe facts are the same in an encyclopedia.|0\nThe hands in the picture have seven fingers.|1\nMistakes are corrected, and the page says so.|0\nYou must pay or give your password to read the "secret".|1\nThe writer explains how they found the numbers.|0`);
const SOK = R(`Hvor gammel kan en skilpadde bli?|how old can a tortoise get|turtle|please tell me something about old animals, thank you|Korte, presise ord. <Tortoise> er landskilpadde.
Hva spiser folk til frokost i India?|typical breakfast in India|India|why is breakfast good for you|Søket har med **både** land og måltid.
Hvordan var det å være barn i London under krigen?|children in London during World War II|war|London today|Ta med hvem, hvor og når.
Hvorfor feirer man Bonfire Night?|why do people celebrate Bonfire Night|fire|night in Britain|Et spørsmål med det riktige navnet gir best treff.
Hvor mange språk snakkes i Sør-Afrika?|official languages in South Africa|South Africa animals|languages|Smalt nok, men ikke for smalt.
Hvordan lages papir av gamle aviser?|how to recycle newspaper into paper|newspaper today|how to make paper planes from newspaper|<Recycle> er nøkkelordet.`);
const OMSK = R(`The kiwi is a bird that can't fly. It sleeps during the day and hunts at night.|Kiwis can't fly. They are awake at night and look for food then.|The kiwi is a bird that can't fly. It sleeps during the day and hunts at night. (without a source)|Kiwis fly at night and sleep on the ground.|Samme innhold med **dine** ord. Å kopiere uten å si hvor det er fra, er plagiat.
In 1893, New Zealand became the first self-governing country where all women could vote in national elections.|Women in New Zealand got the right to vote in 1893, before women in any other self-governing country.|In 1893, New Zealand became the first self-governing country where all women could vote in national elections. By me.|Women in New Zealand couldn't vote in 1893.|Årstall og fakta må være riktige, men setningen skal være din egen.
The Great Barrier Reef is so large that it can be seen from space.|You can see the Great Barrier Reef from space, because it is so big.|The Great Barrier Reef is so large that it can be seen from space. I wrote this.|The Great Barrier Reef is in space.|Bytt rekkefølge og ord, men behold meningen.
Most Icelanders learn to swim at school, even though the water outside is freezing.|The sea around Iceland is very cold, but nearly everyone there learns to swim at school.|Most Icelanders learn to swim at school, even though the water outside is freezing. (copied)|Icelanders never swim, because it is too cold.|Nå er setningen snudd, men alt er med.`);
const KI7 = {
  velg: (r, n) => { const x = r.av(vindu(KILD7, n, 6)); return V(`<${x[0]}>\n\nHvilken kilde er best?`, stor(x[1]), [stor(x[2]), stor(x[3])], x[4], { ...EN, hint: "Hvem vet dette best? Er det nytt nok? Tjener noen penger på svaret?" }); },
  to: (r, n) => { const x = r.av(PAR7), [a, b] = r.bland([0, 1]); return { ...V("To kilder sier ulike ting. Hvilken stoler du mest på?", stor(x.x[x.i][1]), [stor(x.x[1 - x.i][1])], [{ t: x.h }, { t: "Spør: **Hvem** sier det, **hvordan vet de det**, og **hva vil de oppnå**?" }], { ...EN, hint: "Hvem står bak, og hva kan de vise til?" }), fig: arket(`**1.** <${x.x[a][0]}>\n<– ${x.x[a][1]}>\n\n**2.** <${x.x[b][0]}>\n<– ${x.x[b][1]}>`, { tittel: `{en:${x.t}}` }) }; },
  tegn: (r, n) => { const a = r.trekk(VARS.filter(x => x[1] === "0"), 3), b = r.trekk(VARS.filter(x => x[1] === "1"), 3); return SO("Hva gjør en kilde sterkere, og hva er et varselsignal?", ["gjør den sterkere", "varselsignal"], [...a.map(x => [x[0], 0]), ...b.map(x => [x[0], 1])], [{ t: `**Sterkere:** <${a.map(x => x[0]).join(" ")}>` }, { t: `**Varselsignal:** <${b.map(x => x[0]).join(" ")}>` }], { ...EN, hint: "Ærlige kilder viser hvem de er, og hvordan de vet det." }); },
  sok: (r, n) => { const x = r.av(vindu(SOK, n, 5)); return V(`Du lurer på: «${x[0]}» Hva bør du søke etter på engelsk?`, x[1], [x[2], x[3]], x[4], { ...EN, hint: "Ett ord gir for mange treff. For lange setninger gir for få." }); },
  egne: (r, n) => { const x = r.av(OMSK); return V(`I kilden står det: <${x[0]}>\n\nHvordan bruker du det på en god måte i teksten din?`, x[1], [x[2], x[3]], x[4], { ...EN, hint: "Riktig innhold, men dine egne ord." }); },
  fm: (r, n) => { const l = R(`The film lasts 104 minutes.|f\nThe film is far too long.|m\nWellington is the capital of New Zealand.|f\nWellington is a lovely city.|m\nThe team lost its last three matches.|f\nThe team needs a better coach.|m\nThe book was published in 2019.|f\nIt is the best book of the year.|m\nIreland is an island.|f\nEveryone should visit Ireland.|m\nThe school has 340 pupils.|f\nThe school is too big.|m\nCricket is played with a bat and a ball.|f\nCricket is hard to understand.|m`), a = r.trekk(l.filter(x => x[1] === "f"), 3), b = r.trekk(l.filter(x => x[1] === "m"), 3); return SO("Fakta eller mening?", ["fakta", "mening"], [...a.map(x => [x[0], 0]), ...b.map(x => [x[0], 1])], [{ t: "Fakta kan sjekkes. En mening kan andre være uenige i." }, { t: `**Meninger:** <${b.map(x => x[0]).join(" ")}>` }], { ...EN, hint: "Kan du slå det opp eller telle det? Da er det fakta." }); }
};
ferdighet({
  ...T7, id: "e7-kilder", kap: "Verden på engelsk", navn: "Can you trust it?", ikon: "🔍", om: "Velg gode kilder, avslør falske nyheter og bruk egne ord.",
  forklar: () => [
    { t: "Det meste på nettet står på engelsk. Da har du mye mer å velge i, og mye mer å være skeptisk til! Tre spørsmål hjelper deg.", f: bokser([["Who?", "Hvem står bak?", "bla"], ["How do they know?", "Tall, kilder, intervjuer?", "gronn"], ["Why?", "Vil de opplyse, selge eller skremme?", "rod"]]) },
    { t: "En **førstehåndskilde** var der selv: et brev, et intervju, et bilde. En **andrehåndskilde** forteller om det etterpå, slik en lærebok gjør. Begge kan være gode.", f: spalter([["Førstehånd", "bla", ["<a letter from 1950>", "<an interview>"]], ["Andrehånd", "gronn", ["<an encyclopedia>", "<a documentary>"]]]) },
    { t: "En samtalerobot (KI) kan forklare godt, men den kan også finne på ting og høres helt sikker ut. Sjekk svaret i en annen kilde før du bruker det.", f: prat("You: Who built this bridge?\nChatbot: Captain Bob, in 1066.\nYou: Hmm. I'll check that in two other places.") },
    { t: "Når du bruker noe du har lest, skriver du det med **egne ord** og sier hvor du fant det: <According to the museum, …> betyr «ifølge museet»." }
  ],
  oppgave: grader([[KI7.velg, KI7.fm, KI7.tegn, KI7.to], [KI7.velg, KI7.fm, KI7.tegn, KI7.to, KI7.sok], [KI7.velg, KI7.to, KI7.tegn, KI7.sok, KI7.egne], [KI7.velg, KI7.to, KI7.egne, KI7.sok, KI7.tegn], [KI7.to, KI7.egne, KI7.velg, KI7.tegn]])
});

/* ---------- Urfolk ---------- */
const URF = tekster(`
# Kia ora! Māori in New Zealand
Māori are the indigenous people of New Zealand, which is called *Aotearoa* in their language. Their ancestors came in large canoes from islands in the Pacific about seven hundred years ago.

"Kia ora" means hello, and many New Zealanders use it every day, whether they are Māori or not. When Māori greet each other in the traditional way, they press their noses together. It is called a *hongi*, and it means that you share the same breath.

For a long time, children were punished if they spoke Māori at school. In the 1980s, grandparents started "language nests", where small children heard only Māori. In 1987 it became an official language.
? What does "Aotearoa" mean? | It is the Māori name for New Zealand. | It is a kind of canoe. | It is a greeting used by all Māori. || <New Zealand, which is called Aotearoa in their language>
? What is a hongi? | a greeting where you press noses together | a dance where you shout and stamp your feet | a boat || <they press their noses together>
? What were the "language nests"? | places where small children heard only Māori | nests for birds | schools where grandparents learned English || <where small children heard only Māori>
S Only Māori people say "Kia ora". | No || <many New Zealanders use it every day, whether they are Māori or not>
O ancestors | forfedre og formødre | naboer | barnebarn || De som levde før oss i samme slekt.
# Matariki: a new year in the stars
In June or July, when it is winter in New Zealand, a small group of stars comes back to the morning sky. Māori call it *Matariki*. In English it is called the Pleiades, and in Norway it is known as «Pleiadene» or «Sjustjernen».

When Matariki rises, the Māori new year begins. Families get up before sunrise to look at the stars. They remember those who have died during the past year, give thanks for food and talk about their hopes for the year to come. Then they eat together.

Since 2022, Matariki has been a public holiday for everybody in the country. It was the first public holiday in New Zealand based on Māori tradition.
? When does the Māori new year begin? | when a group of stars returns in winter | on 1 January | on the first day of spring || <When Matariki rises, the Māori new year begins.>
? Why is June a winter month there? | New Zealand is in the southern half of the world. | New Zealand is near Norway. | The stars make it cold. || På den sørlige halvkulen er årstidene motsatt av våre.
F What do families do at Matariki? | remember people who have died ; share a meal | throw tomatoes ; sleep all day || Se i andre avsnitt.
? What was new in 2022? | It became a public holiday for all. | The stars were discovered. | It was celebrated for the first time ever. || <Since 2022, Matariki has been a public holiday for everybody>. Tradisjonen er mye eldre.
O a public holiday | en offentlig fridag | en ferietur | en folkefest på stranda || En dag da de fleste har fri.
# The oldest stories in the world
Aboriginal people have lived in Australia for at least 50,000 years, perhaps much longer. Their cultures are among the oldest living cultures on Earth. The people of the Torres Strait Islands, in the north, have their own cultures and languages.

There isn't just one Aboriginal people. When the Europeans came to live there in 1788, more than 250 different languages were spoken in Australia. Many have disappeared, but today young people in several places are learning the language of their great-grandparents again.

Their stories tell how the land was made, where to find water and how people should live together. Some of them describe how the sea rose and covered the coast. Some scientists think that these stories may be memories of something that really happened more than 7,000 years ago.
? How long have Aboriginal people lived in Australia? | at least 50,000 years | since 1788 | for about 700 years || <for at least 50,000 years, perhaps much longer>
S All Aboriginal people spoke the same language. | No || <more than 250 different languages>
? What are the stories used for? | to teach people about the land and how to live | only to make children sleep | to sell things || <where to find water and how people should live together>
? What do scientists think about the stories of the rising sea? | They may be true memories. | They are jokes. | They come from an old film. || <may be memories of something that really happened>. <May> viser at de ikke er helt sikre.
N Hvordan kunne historiene overleve så lenge uten bøker? | De ble fortalt videre fra voksne til barn. | De ble gravd ned. | De ble skrevet ned og sendt til Europa. || Det kalles **muntlig tradisjon**. Eventyrene våre og joiken er også overlevert slik.
# Uluru: please don't climb
In the middle of Australia, a huge red rock rises 348 metres above the flat desert. The Anangu people, who have lived there for thousands of years, call it *Uluru*. It is a sacred place for them.

For many years, tourists climbed the rock. The Anangu put up a sign: "Please don't climb." They explained that it was against their law and that they felt responsible when people got hurt. Some visitors listened. Many didn't.

The land was given back to the Anangu in 1985, and now they run the national park together with the government. In October 2019, climbing was finally forbidden. "It is an extremely important place, not a playground," said one of the leaders. Visitors can still walk around the rock with a guide and hear some of its stories. Not all of them, though. Some are only for the Anangu.
? What is Uluru to the Anangu? | a sacred place | a playground | a hotel || <It is a sacred place for them.>
F Why did the Anangu ask people not to climb? | It was against their law. ; They felt responsible if anyone was hurt. | They wanted to sell tickets. ; The rock was too small. || Begge grunnene står i andre avsnitt.
? What happened in 2019? | Climbing was forbidden. | The rock was painted. | The land was sold. || <In October 2019, climbing was finally forbidden.>
O sacred | hellig | hemmelig | skummel || Et sted som er svært viktig i troen og kulturen til noen.
? What can visitors learn from this text? | Ask what a place means to the people who live there. | Always climb early in the morning. | Rocks are dangerous. || Respekt handler om å lytte til dem som hører til på stedet.
# Life in Nunavut
Nunavut is the largest and northernmost territory in Canada. The name means "our land" in Inuktitut, the main language of the Inuit who live there. It is more than five times as big as Norway, but only a little more than 40,000 people live there. There are almost no roads between the towns, so people travel by plane, boat or snowmobile.

Older books often use the word "Eskimo". Most Inuit in Canada don't like it, because other people gave them that name. *Inuit* is their own word, and it simply means "people".

Kayak and igloo are words that English, and Norwegian, have borrowed from the Inuit. Nobody in Nunavut lives in an igloo today. They have houses, schools and TikTok like everyone else. But many still know how to build one, and on a hunting trip in a storm that can save your life.
? What does "Nunavut" mean? | our land | people | snow house || <The name means "our land">
? Why should we say Inuit and not "Eskimo"? | It is their own word for themselves. | It is much easier to say in English. | It is an English word. || <Inuit is their own word>. Folk bør få bestemme hva de selv vil kalles.
? How do people travel between the towns? | by plane, boat or snowmobile | by train | by bus on long, straight roads || <There are almost no roads between the towns>
S People in Nunavut live in igloos today. | No || <Nobody in Nunavut lives in an igloo today.>
F Which words come from the Inuit? | kayak ; igloo | tent ; storm || <Kayak and igloo are words that English … have borrowed>
# The orange shirt
In 1973, a six-year-old girl called Phyllis got a new orange shirt from her grandmother. She was a member of a First Nation in British Columbia, Canada, and she was going to start at a boarding school. She was proud and excited. On the first day, the school took her clothes away. She never got the shirt back.

For more than a hundred years, indigenous children in Canada were sent to such schools, often far from home. They were not allowed to speak their own languages, and many were treated very badly. In 2008 the prime minister said sorry on behalf of the country.

When Phyllis Webstad grew up, she told her story. Today, on 30 September, people all over Canada wear orange shirts. On the shirts it says: *Every Child Matters.*
? Why was the shirt special to Phyllis? | It was a present from her grandmother. | It was very expensive. | Everybody had one. || <got a new orange shirt from her grandmother>
? What happened on her first day at school? | Her clothes were taken away. | She got a new shirt. | She learned her own language. || <the school took her clothes away>
? Why do people wear orange on 30 September? | to remember the children | because it is autumn | to support a hockey team || <Every Child Matters>
N Hva likner dette på i norsk historie? | fornorskingen av samer og kvener | da alle fikk gratis skolebøker | da Norge fikk fjernsyn || Samiske og kvenske barn fikk ikke bruke språket sitt på skolen. Også i Norge har myndighetene bedt om unnskyldning.
O a boarding school | en skole der man også bor | en skole om bord på en båt | en skole for snekkere || Barna bodde der, langt fra familien.
# Sequoyah's talking leaves
In the early 1800s, a Cherokee man called Sequoyah saw that white people could send messages on paper. Some Cherokee called the papers "talking leaves". Sequoyah couldn't read or write in any language, but he decided to find a way to write Cherokee.

First he tried to make one sign for each word, but there were far too many. Then he had a better idea: one sign for each *syllable*, such as "ga" or "li". It took him about twelve years, and he ended up with 85 or 86 signs. People laughed at him, so he taught his young daughter, Ayoka, to read. When the leaders tested them, they stood far apart and sent each other messages. It worked!

After 1821 thousands of Cherokee learned to read in a short time, and in 1828 they started their own newspaper. Today you can write Cherokee on your phone.
? What were the "talking leaves"? | papers with writing | leaves from a tree | small birds || <send messages on paper. Some Cherokee called the papers "talking leaves".>
? What was his best idea? | one sign for each syllable | one sign for each word | using English letters only || <one sign for each syllable, such as "ga" or "li">
? How did Ayoka help him? | She showed that the system worked. | She drew the signs. | She started a newspaper in Cherokee. || <they stood far apart and sent each other messages>
O a syllable | en stavelse | et symbol | en setning || Stavelser er bitene du klapper når du deler opp et ord.
R Sett i riktig rekkefølge. | He tries one sign for each word. / He tries one sign for each syllable. / He teaches his daughter to read. / A newspaper is started. || Se etter <first>, <then> og årstallene.
# Buorre beaivi! The Sámi
The Sámi are an indigenous people. Their homeland, *Sápmi*, covers parts of Norway, Sweden, Finland and Russia. They lived there long before there were any borders. "Buorre beaivi" means "good day" in North Sámi, one of several Sámi languages.

Many people think that all Sámi keep reindeer. In fact, only a small part of them do. Sámi people are teachers, nurses, fishermen, footballers and rappers. Some speak a Sámi language, and others lost it because their grandparents were not allowed to use it at school.

On 6 February, the Sámi celebrate their national day. It is in memory of a large meeting in Trondheim in 1917, where Sámi from Norway and Sweden met to work together. Many wear the *gákti*, the traditional clothes, which can tell you where a person comes from. You may also hear *joik*, a special kind of singing. You don't joik about somebody, people say. You joik *them*.
? In how many countries do the Sámi traditionally live? | four | one | two || <Norway, Sweden, Finland and Russia>
S Most Sámi keep reindeer. | No || <In fact, only a small part of them do.>
? What happened in 1917? | a big Sámi meeting in Trondheim | the first joik was written down | the border was moved || <a large meeting in Trondheim in 1917>
? What can a gákti tell you? | where a person comes from | how old a person is | how many reindeer a person has || <which can tell you where a person comes from>
N Hvorfor er samene et **urfolk**? | De bodde i området før grensene ble trukket, og har egen kultur og egne språk. | De bor i nord. | De har mange reinsdyr. || Det er slik med maorier, aboriginske folk, inuitter og samer: De var der først, før statene ble til.
`);
const UFOLK = R(`Māori|New Zealand|maorier\nInuit|Canada, Greenland and Alaska|inuitter\nCherokee and Navajo|the USA|to av mange folk\nAboriginal peoples and Torres Strait Islanders|Australia|urfolk i Australia\nSámi|Norway, Sweden, Finland and Russia|samer`);
const ULAAN = R(`kayak|Inuit languages|kajakk\nboomerang|an Aboriginal language|bumerang\nkangaroo|an Aboriginal language|kenguru\nkiwi|Māori|kiwi\nmoose|a Native American language|elg\nCanada|an Iroquoian word for "village"|landet Canada\ntundra|Sámi (through Russian)|tundra\nhaka|Māori|en dans med tramping og rop\nskunk|a Native American language|stinkdyr\nchocolate|Nahuatl, in Mexico (through Spanish)|sjokolade`);
const RESP = R(`You take a photo of a man in traditional clothes at a festival. What is best?|Ask him first.|Take it secretly.|Tell him to dance.|Folk er ikke turistattraksjoner. Spør, akkurat som du selv ville likt å bli spurt.
You want to dress up as "an Indian" at a party. What should you think about?|It can hurt people when their culture is used as a costume.|It is fine as long as the costume looks really expensive.|It might rain.|Fjærpryden er noe man må gjøre seg fortjent til hos noen av folkene. Da blir det sårende som morsomt kostyme.
A friend says that all Sámi people have reindeer. What can you answer?|Actually, most Sámi have other jobs.|Yes, all Sámi people live from reindeer.|Nobody knows.|De fleste samer driver ikke med rein.
You don't know what a group of people want to be called. What do you do?|Find out which name they use themselves.|Make up a name.|Use the name from the oldest book you can find.|Navnet folk bruker om seg selv, er det tryggeste.
You read that "the Aboriginal language" has a word for snow. What is strange about that sentence?|There isn't just one Aboriginal language.|Languages don't have words for weather.|Snow is not a word.|Det var over 250 språk i Australia, ikke ett.
You are going to write about the Māori. What makes your text better?|using Māori writers as sources, too|using only films|writing that they lived long ago|Maorier lever i dag, og de forteller best om seg selv.`);
const UR = {
  hvor: (r, n) => { const l = r.trekk(UFOLK, n < 3 ? 4 : 5); return PA("Koble folkene til landene de hører til i.", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `<${x[0]}>: <${x[1]}> (${x[2]})` })), { ...EN, hint: "Begynn med det folket du kjenner best." }); },
  ord: (r, n) => { const x = r.av(vindu(ULAAN, n, 6)), f = r.trekk([...new Set(ULAAN.map(y => y[1]))].filter(y => y !== x[1] && !(/Iroq|Native|Nahuatl|Inuit/.test(y) && /Iroq|Native|Nahuatl|Inuit/.test(x[1]))), 2); return V(`Hvor kommer ordet <${x[0]}> fra?`, x[1], f, [{ t: `<${stor(x[0])}> (${x[2]}) kommer fra <${x[1]}>.` }, { t: "Når folk møtes, låner de ord for dyr, ting og steder de ikke har sett før." }], { ...EN, hint: "Hvor i verden finnes dette dyret, stedet eller denne tingen?" }); },
  resp: (r, n) => { const x = r.av(vindu(RESP, n, 5)); return V(`<${x[0]}>`, x[1], [x[2], x[3]], x[4], { ...EN, hint: "Hvordan ville du selv likt å bli møtt?" }); }
};
ferdighet({
  ...T7, id: "e7-urfolk", kap: "Verden på engelsk", navn: "Indigenous peoples", ikon: "🌏", om: "Maorier, aboriginske folk, inuitter, cherokee og samer: språk, tradisjoner og historie.", lang: true,
  forklar: () => [
    { t: "Et **urfolk** (<an indigenous people>) bodde i et område før dagens stater ble til, og har egen kultur og egne språk. Samene er urfolk i Norge.", f: tab([["Folk", "Hvor"], ["<Māori>", "New Zealand"], ["<Inuit>", "Canada, Grønland, Alaska"], ["<Sámi>", "Norge, Sverige, Finland, Russland"]]) },
    { t: "Mange har noe vondt til felles: Barna fikk ikke bruke språket sitt på skolen. I dag jobber folk for å få språkene **tilbake**.", f: tidslinje([[12, "Brukes fritt", "gronn"], [48, "Forbudt", "rod"], [82, "Læres på nytt", "bla"]], { naa: 98, lapp: "" }) },
    { t: "Bruk navnet folk bruker **om seg selv**: <Inuit>, ikke «eskimo», og <Sámi>, ikke «lapp». Og husk at de lever i dag, med mobil og fotballtrening." },
    { t: "**Vanlig feil:** Å si «indianerne» om alle. I USA er det over 570 anerkjente stammer og folk, med ulike språk. Bruk det riktige navnet når du kan: <Cherokee, Navajo, Lakota>." }
  ],
  oppgave(n, r) { if (r.sjanse(.35)) return r.av([UR.hvor, UR.ord, UR.resp, UR.ord])(r, n); const x = r.av(vindu(URF, n, 4)); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q) }; }
});

/* ---------- Engelsk i livet mitt, og hvem jeg er ---------- */
const LIV = tekster(`
# Amara, 12, Lagos (Nigeria)
"At home we speak Yoruba, at school we speak English, and in the street everybody speaks Pidgin. If I tell a joke, I choose the language that makes it funniest. Nigeria has more than 500 languages, so we need English to understand each other. People from other countries sometimes ask me why my English is so good. I tell them that it's mine, too."
? Why do Nigerians need English? | because there are so many languages in the country | because nobody speaks Yoruba | because it is a small country || <Nigeria has more than 500 languages, so we need English to understand each other.>
? What does Amara mean by "it's mine, too"? | English belongs to all who grow up with it. | She has bought it. | She doesn't like the question about jokes. || Engelsk tilhører ikke bare Storbritannia og USA.
? How does she choose a language for a joke? | She uses the one that makes it funniest. | She always uses English. | She asks her teacher. || <I choose the language that makes it funniest>
# Cian, 13, Galway (Ireland)
"Most people in Ireland speak English every day. But I go to a school where everything is in Irish, even maths. My great-grandmother spoke Irish all her life. My granddad understands it, but he never uses it. My mum learned it at school and forgot it. So when I call my great-grandmother, we talk about the hens and the weather, and Mum just stands there and smiles. I feel like a bridge."
? What is special about Cian's school? | All the lessons are in Irish. | It is only for grandparents. | They keep hens there. || <a school where everything is in Irish, even maths>
? Why does Cian feel like a bridge? | He connects old and young in the family. | He is very tall. | He lives between a river and a big lake. || Han og oldemoren snakker språket som falt bort hos dem imellom.
? Which language do most people in Ireland use every day? | English | Irish | French || <Most people in Ireland speak English every day.>
# Priya, 12, Leicester (England)
"I'm British, and I'm Indian. People ask me which one I am *most*. That's like asking if you like your left foot or your right foot best. On Fridays we eat fish and chips. On Sundays Grandma makes dosas for the whole family. At Diwali, the festival of lights, the streets near us are so full that the buses can't get through. I play the tabla, and I support a rugby team that always loses."
? What does Priya think about the question "which one are you most?" | You don't have to choose. | It's a very good question. | She is most Indian. || <That's like asking if you like your left foot or your right foot best.> Man trenger begge!
? What is Diwali? | the festival of lights | a kind of food from India | a rugby team || <Diwali, the festival of lights>
? What does this text show? | A person can belong to several cultures. | Rugby is popular in India. | Fish and chips is healthy. || Identitet er sammensatt.
# Jack, 13, a sheep station (Australia)
"My nearest neighbour lives 60 kilometres away. For six years, I went to School of the Air. I sat at the kitchen table, and my teacher was 400 kilometres away, on a screen. Three times a year we all met and slept in tents. My best mates are people I have only met nine or ten times. Now I'm at a boarding school in town. There are 300 of us, and it's so noisy that I can't hear myself think. I miss my dog."
? What was School of the Air? | school at home on a screen | a school for young pilots | a summer camp || <I sat at the kitchen table, and my teacher was 400 kilometres away, on a screen.>
? What does Jack find hard about his new school? | It is noisy, and he misses home. | The lessons are boring. | He has no friends or teachers there. || <it's so noisy that I can't hear myself think. I miss my dog.>
N Hva betyr <mates> på australsk (og britisk) engelsk? | venner | matvarer | naboer || <Mate> = kompis, venn. Ikke mat!
# Sofie, 12, Bodø (Norway)
"I have never lived in an English-speaking country, but I use English every day. I play games with a girl in Poland and a boy in Brazil. None of us is perfect, and nobody cares. I learned the word 'stubborn' because they called me that. I knit from English patterns, and I sing in English in the shower. When I'm angry, though, it all comes out in Norwegian, with a lot of northern dialect."
? What does Sofie use English for? | games, knitting patterns and singing | homework and tests, but nothing else | talking to her parents || Hun bruker det til ting hun liker, ikke bare på skolen.
? How did she learn the word "stubborn"? | Her friends used it about her. | She read it in a school book. | Her teacher taught her. || <because they called me that>. <Stubborn> = sta.
? What is the message about making mistakes? | You can communicate well without being perfect. | You should wait until you are perfect. | Only people from England speak well. || <None of us is perfect, and nobody cares.>
# Thandi, 13, Durban (South Africa)
"South Africa has twelve official languages, and one of them is sign language. I speak Zulu with my family and English at school. My surname is Dlamini, but when old people greet me, they often use another name, the clan name, which tells them about my family long ago. On Heritage Day in September, we come to school in traditional clothes, and there is a braai, which is what we call a barbecue. My brother is deaf, so I sign, too. That's four ways to say 'pass the ketchup'!"
? How many official languages does South Africa have? | twelve | two | four || <South Africa has twelve official languages>
? What is a braai? | a barbecue | a dance | a name || <a braai, which is what we call a barbecue>
? Why does Thandi use sign language? | Her brother is deaf. | She doesn't like to talk. | Her school told her to. || <My brother is deaf, so I sign, too.>
`);
const FORKN = R(`17. mai|Our national day. Children walk in a parade with flags, and many wear a bunad.|A quiet day when all the children stay at home and nobody is allowed to eat ice cream.|The last day of school, when pupils get their books.|Den feirer Grunnloven fra 1814.
dugnad|When neighbours or a club do a job together for free.|A kind of fish soup that people eat at Christmas.|When you get a day off work, but still get paid by your boss.|Det finnes ikke ett engelsk ord for det, så du må forklare.
matpakke|A simple packed lunch, usually slices of bread.|A big box of food that a shop brings to your door.|A bag for your gym clothes and your towel.|<Packed lunch> er det nærmeste.
allemannsretten|The right to walk and camp in nature, even on land you don't own.|The right to drive your car everywhere, even in the forest.|A rule that says you must go skiing on Sundays.|Retten gjelder utmark, og du må ta hensyn og rydde etter deg.
brunost|A sweet, brown cheese that many people put on bread or waffles.|An old cheese that has gone bad, so nobody can eat it.|A chocolate cake that many Norwegian families bake for birthday parties.|Den er brun fordi myse kokes lenge, så melkesukkeret blir til karamell.
joik|A traditional Sámi way of singing, often about a person, an animal or a place.|A Sámi dish made of reindeer meat, potatoes and onions, often eaten in the cold winter.|A long walk in the mountains with a dog.|Joiken er en gammel tradisjon hos samene, og den er fortsatt levende.
bunad|Traditional clothes that often show which part of the country your family comes from.|A uniform for people who drive buses and trains in Norway.|A small wooden house where people keep their skis and boots.|Mange bruker bunad på 17. mai, i konfirmasjoner og i bryllup.
koselig|A warm, friendly feeling, for example with candles and good company.|A very cold day, for example in January or February.|Something that costs a lot of money.|<Cosy> er nærmest, men <koselig> brukes om mer.
friluftsliv|Spending time outdoors in nature for fun, in all kinds of weather.|A school without a roof, where the pupils are outside all day in any weather.|A month when nobody has to go to work.|Ordrett: <open-air life>.
påskekrim|Crime stories that many Norwegians read or watch at Easter.|A law against stealing Easter eggs from children.|A yellow cream that people put on cakes and buns in the week before Easter.|En ganske spesiell norsk tradisjon!`);
const BRUK = R(`You are stuck in a game, and the only help is a video in English.|Watch it with English subtitles and stop when you need to.|Give up and play something else.|Watch it without sound or subtitles, and guess what to do.|Teksting på **engelsk** hjelper deg å koble lyd og skrift.
You want to learn the words of a song you love.|Read the lyrics, look up three words and sing along.|Listen to it once and hope for the best.|Learn the title and forget the rest.|Få ord om gangen fester seg best, og sangen gjentar dem for deg.
You want to try a recipe from a British website.|Look up the words for the ingredients and measurements first.|Guess what all the words mean.|Use twice as much of everything, just to be sure.|<Tablespoon> (spiseskje) og <teaspoon> (teskje) bør man ikke blande!
Someone in an online game writes something mean to you in English.|Don't answer. Block the person and tell an adult.|Write something even worse, and ask your friends to do the same.|Give them your address and ask them to come.|Du skylder ingen et svar.
You meet a family of tourists who look lost.|Ask if you can help, and where they are going.|Look at your shoes and walk past them.|Speak Norwegian, but much louder than usual.|Enkel engelsk er mer enn nok.
You want to become better at speaking, but you are shy.|Talk to yourself in English when you are alone.|Wait until you are grown up, and start speaking then.|Only write, and never say anything.|Å øve alene er en god start. Munnen må få trene!
You are reading an English book and meet a new word on every line.|Choose an easier book, or listen while you read.|Look up every single word, and write a list of all of them.|Stop reading in English for a year.|Fem nye ord per side er passe. Da holder du lysten oppe.
You don't understand a joke in an English film.|Ask someone, or search for the expression.|Laugh loudly, so nobody notices that you didn't understand it.|Turn off the film and find another one.|Vitser bygger ofte på faste uttrykk eller dobbel betydning.`);
const LSPR = R(`Nigeria|English, Yoruba, Igbo, Hausa and many more\nIreland|Irish and English\nWales|Welsh and English\nNew Zealand|English, Māori and sign language\nCanada|English and French\nIndia|Hindi, English and more than 20 others\nKenya|Swahili and English\nSouth Africa|Zulu, Xhosa, Afrikaans, English and more`);
const JEG = bank(`
I'm proud [of|over|for] my grandmother.|of
I grew [up|out|over] in two countries.|up
I feel at [home|house|the home] in this town.|home
I [belong|belong me|am belonging] to a choir and a football club.|bel
What is typical [of|with|about the] your family?|of2||for
We [celebrate|celebration|celebrated us] both Eid and the first day of summer.|cel
I am [half|a half|halfly] Danish and half Norwegian.|half
My name [means|is meaning|mean] "star" in our language.|mean||meant
I take [after|from after|on] my mother: we both talk a lot.|after
It is important to me [to be|be|that being] honest.|tobe
I used [to be|being|be] afraid of dogs, but not any more.|used
My [roots|foots|root ends] are in Chile, but Norway is my home.|roots
`, { of: "Stolt av = <proud of>.", up: "Vokse opp = <grow up>.", home: "Føle seg hjemme = <feel at home>.", bel: "Høre til = <belong to>, uten noe «meg».", of2: "Typisk for = <typical of>.", cel: "Feire = <celebrate>.", half: "<Half Danish and half Norwegian>, uten <a>.", mean: "Noe som alltid er slik, står i presens med <-s>.", after: "<Take after> = ligne på noen i familien.", tobe: "<It is important to me to be …>", used: "<I used to be> = jeg pleide å være / jeg var før.", roots: "<Roots> = røtter, både på trær og hos folk." }, "Hva heter det i faste uttrykk på engelsk?");
const ID7 = {
  fork: (r, n) => { const x = r.av(vindu(FORKN, n, 6)); return V(`En gjest fra Canada spør hva «${x[0]}» er. Hva er den beste forklaringen?`, x[1], [x[2], x[3]], [{ t: `<${x[1]}>` }, { t: x[4] }], { ...EN, hint: "Forklar så en som aldri har vært i Norge, skjønner det." }); },
  bruk: (r, n) => { const x = r.av(vindu(BRUK, n, 5)); return V(`<${x[0]}> Hva er lurest?`, x[1], [x[2], x[3]], x[4], { ...EN, hint: "Hva hjelper deg både nå og neste gang?" }); },
  spraak: (r, n) => { const l = r.trekk(vindu(LSPR, n, 5), 4); return PA("Hvilke språk hører til i hvilket land?", l.map(x => [x[0], x[1]]), l.map(x => ({ t: `<${x[0]}>: <${x[1]}>` })), { ...EN, hint: "Engelsk er med overalt. Se på de **andre** språkene." }); }
};
ferdighet({
  ...T7, id: "e7-identitet", kap: "Verden på engelsk", navn: "English and me", ikon: "🪞", om: "Hvem er vi, hva hører vi til i, og hva bruker du engelsk til?", lang: true,
  forklar: () => [
    { t: "**Identitet** er svaret på «Hvem er jeg?». Språk, familie, steder, tro, musikk og fotballag kan alle være med. Ingen har bare én bit.", f: linjer([[["family", "bla"], ["languages", "gronn"], ["places", "oransje"]], [["music", "lilla"], ["friends", "rod"], ["ME", "gul", "alt sammen"]]]) },
    { t: "Engelsk er ikke bare språket til Storbritannia og USA. For mange er det **ett av flere** språk. Flere snakker engelsk som andrespråk enn som morsmål!", f: tab([["Land", "Noen av språkene"], ["Nigeria", "<English, Yoruba, Igbo, Hausa>"], ["Irland", "<Irish, English>"], ["Kenya", "<Swahili, English>"]]) },
    { t: "Noen ord lar seg ikke oversette, som «dugnad» og «koselig». Da **forklarer** du: Hva er det, når skjer det, og hvordan føles det?", f: prat("Guest: What's a dugnad?\nYou: It's when people meet to do a job together for free. Then we eat waffles!") },
    { t: "Du blir bedre av å bruke engelsk til noe **du** bryr deg om: spill, strikking, sanger, oppskrifter. Feil er en del av veien." }
  ],
  oppgave(n, r) { if (r.sjanse(.5)) return r.av([ID7.fork, ID7.bruk, ID7.spraak, n < 4 ? B.fyll(JEG) : B.rett(JEG)])(r, n); const x = r.av(vindu(LIV, n, 4)); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q) }; }
});

/* ---------- Språk i slekt ---------- */
const HVWH = R(`hvit|white\nhval|whale\nhvete|wheat\nhva|what\nhvor|where\nhjul|wheel`);
const TTH = R(`ting|thing\ntre (tallet)|three\ntynn|thin\ntykk|thick\ntorn|thorn\ntenke|think\ntakke|thank\ntusen|thousand\nbad|bath\nnord|north\njord|earth\nsør|south\nbror|brother`);
const EIO = R(`stein|stone\nbein (i kroppen)|bone\nheim (nynorsk)|home\ngeit|goat\neik|oak\nreip|rope\nbåt|boat\nvei|way\nråd (som i trussel)|road`).filter(x => !/vei|råd/.test(x[0]));
const VIK = R(`window|vindauga (vind + øye)|vindu\nhusband|húsbóndi (husbonde)|ektemann\negg|egg|egg\nknife|knífr|kniv\nsky|ský (som betydde «sky»)|himmel\nugly|uggligr (skremmende)|stygg\nskin|skinn|hud\nskirt|skyrta (skjorte)|skjørt\nanger|angr (sorg)|sinne\ncake|kaka|kake\nthey|þeir|de\nlaw|lǫg (lov)|lov\ntake|taka|ta\nget|geta|få`);
const IENG = R(`jobb|job\ntøff|tough\nkul|cool\nbaby|baby\nteam|team\nsnacks|snacks\nsjekke|check\nstreame|stream\ngamer|gamer\nkeeper|goalkeeper\ncornflakes|cornflakes\nslogan|slogan`);
const FNO = R(`ski|Norwegian\nfjord|Norwegian\nslalom|Norwegian\ntungsten|Swedish\nombudsman|Swedish\nkindergarten|German\nballet|French\npiano|Italian\nyoghurt|Turkish\npyjamas|Hindi and Urdu\nrobot|Czech\nsauna|Finnish\nkaraoke|Japanese\nalgebra|Arabic\ncoffee|Arabic, through Turkish\nketchup|probably Chinese\ntattoo|Polynesian languages\nshampoo|Hindi\ngeyser|Icelandic\nmosquito|Spanish`);
const FALSK7 = R(`eventually|til slutt|eventuelt|possibly\nactual|virkelig, faktisk|aktuell|relevant\ngift|gave|gift (ektepar)|married\nsky|himmel|sky (på himmelen)|cloud\nchef|kokk|sjef|boss\nart|kunst|art (dyreart)|species\nbarn|låve|barn (et menneske)|child\nsensible|fornuftig|sensibel (følsom)|sensitive\nnovel|roman|novelle|short story\nbrand|merke|brann|fire\nfabric|stoff|fabrikk|factory\ngymnasium|gymsal|gymnas|upper secondary school\nbranch|gren, avdeling|bransje|industry\noffer|tilby, tilbud|offer (i en ulykke)|victim\nmarmalade|syltetøy av appelsin|marmelade (all slags)|jam`).filter(x => x[0] !== "marmalade" && x[0] !== "gymnasium");
const SLEKT3 = R(`house|hus|Haus|casa\nwater|vann|Wasser|agua\nmother|mor|Mutter|madre\nnight|natt|Nacht|noche\nnew|ny|neu|nuevo\nhand|hånd|Hand|mano\nbread|brød|Brot|pan\ngood|god|gut|bueno\nmilk|melk|Milch|leche\nfish|fisk|Fisch|pescado\nbook|bok|Buch|libro\nsun|sol|Sonne|sol\napple|eple|Apfel|manzana`).filter(x => x[0] !== "sun");
const LAT = R(`family|familie|familia|famille\nmusic|musikk|música|musique\nhospital|hospital (sykehus)|hospital|hôpital\nproblem|problem|problema|problème\nanimal|dyr|animal|animal\nfruit|frukt|fruta|fruit\ntemperature|temperatur|temperatura|température\nhistory|historie|historia|histoire`);
const monster = [["<hv-> på norsk er ofte <wh-> på engelsk", HVWH.slice(0, 5)], ["<t> på norsk er ofte <th> på engelsk", TTH.slice(0, 8)], ["<ei> på norsk er ofte en o-lyd (<o, oa>) på engelsk", EIO.filter(x => x[0] !== "båt")]].map(([a, l]) => [a.replace(/<(hv-|t|ei)>/, "«$1»"), l]);
const SP7 = {
  monster: (r, n) => { const [m, l] = r.av(monster), a = r.trekk(l, 3), x = a[2]; return TE(`Finn mønsteret:\n\n${a.slice(0, 2).map(y => `${y[0]} → <${y[1]}>`).join("\n")}\n${x[0]} → ?`, x[1], [{ t: `${stor(m)}.` }, { t: `${x[0]} → <${x[1]}>` }], { ...EN, hint: `${stor(m)}.` }); },
  vik: (r, n) => { const x = r.av(vindu(VIK, n)); return V(`Et engelsk ord kommer fra det norrøne «${x[1]}». Hvilket?`, x[0], andre(r, VIK.map(y => y[0]), x[0], 3), [{ t: `«${stor(x[1])}» ble til <${x[0]}>, som betyr ${x[2]}.` }, { t: "Vikinger bosatte seg i England fra 800-tallet, og mange av ordene deres ble værende." }], { ...EN, hint: "Si det norrøne ordet høyt. Hva ligner det på?" }); },
  vikpar: (r, n) => { const l = r.trekk(VIK, 5); return PA("Ord vikingene tok med til England. Koble det engelske ordet til det norrøne.", l.map(x => [`<${x[0]}>`, x[1]]), l.map(x => ({ t: `«${x[1]}» → <${x[0]}> (${x[2]})` })), { hint: "Se på konsonantene først. De forandrer seg minst." }); },
  laan: (r, n) => { const x = r.av(vindu(FNO, n)); return V(`Hvilket språk har engelsk fått ordet <${x[0]}> fra?`, x[1], andre(r, [...new Set(FNO.map(y => y[1]))].filter(y => !(/Hindi/.test(y) && /Hindi/.test(x[1])) && !(/Arabic/.test(y) && /Arabic/.test(x[1])) && !(/Turkish/.test(y) && /Turkish/.test(x[1]))), x[1], 3), [{ t: `<${stor(x[0])}> kommer fra <${x[1]}>.` }, { t: "Ord reiser sammen med mennesker, varer og oppfinnelser." }], { ...EN, hint: "Hvor kom tingen fra? Og hvordan høres ordet ut?" }); },
  falsk: (r, n) => { const x = r.av(vindu(FALSK7, n)); return r.sjanse(.5) ? V(`Hva betyr <${x[0]}>?`, x[1], [x[2], ...andre(r, FALSK7.map(y => y[1]), x[1], 1)], [{ t: `<${stor(x[0])}> = **${x[1]}**. «${stor(x[2])}» heter <${x[3]}> på engelsk.` }], { hint: "Det ligner på et norsk ord. Det er nettopp derfor du må passe på!" }) : V(`Hva heter «${x[2]}» på engelsk?`, x[3], [x[0], ...andre(r, FALSK7.map(y => y[3]), x[3], 1)], [{ t: `«${stor(x[2])}» = <${x[3]}>. <${stor(x[0])}> betyr ${x[1]}.` }], { ...EN, hint: "Ikke velg det som ser likest ut." }); },
  slekt: (r, n) => { const a = r.trekk(SLEKT3, 3), l = a.map((x, i) => [x, i]); const t = l.flatMap(([x, i]) => [[x[0], 0], [x[2], 1], [x[3], 2]]); return SO("Hvilket språk er ordene på?", ["engelsk", "tysk", "spansk"], t, [...a.map(x => ({ t: `${stor(x[1])}: <${x[0]}> (engelsk), ${x[2]} (tysk), ${x[3]} (spansk)` })), { t: "Engelsk, norsk og tysk er **germanske** språk. Derfor ligner de. Spansk kommer fra latin." }], { hint: "Tyske substantiv har stor bokstav. Spanske ord slutter ofte på vokal." }); },
  latin: (r, n) => { const x = r.av(LAT), f = r.trekk(LAT.filter(y => y !== x), 2); return V(`På spansk heter det «${x[2]}» og på fransk «${x[3]}». Hva heter det på engelsk?`, x[0], f.map(y => y[0]), [{ t: `<${stor(x[0])}> (${x[1]})` }, { t: "Etter 1066 styrte normannerne England, og de snakket fransk. Derfor har engelsk tusenvis av ord som ligner på fransk og spansk." }], { ...EN, hint: "Si ordene høyt. De er nesten like." }); },
  hvilken: (r, n) => { const a = r.trekk(IENG, 3).map(x => [x[0], 0]), b = r.trekk(R(`ski|1\nfjord|1\nslalom|1\negg|1\nwindow|1\nhusband|1\nknife|1`), 3).map(x => [x[0], 1]); return SO("Hvem lånte av hvem?", ["norsk lånte fra engelsk", "engelsk lånte fra norsk eller norrønt"], [...a, ...b], [{ t: `Fra engelsk til norsk: ${a.map(x => x[0]).join(", ")}.` }, { t: `Andre veien: <${b.map(x => x[0]).join(", ")}>.` }], { hint: "Nye ord om sport, mote og data kom ofte fra engelsk. Vintersport og vikingord gikk andre veien." }); }
};
ferdighet({
  ...T7, id: "e7-sprak", kap: "Verden på engelsk", navn: "Words that travel", ikon: "🧬", om: "Vikingord, låneord, falske venner og mønstre mellom språk.",
  forklar: () => [
    { t: "Norsk og engelsk er **søskenbarn**. Begge er germanske språk, og derfor finnes det mønstre du kan bruke som en hemmelig nøkkel.", f: tab([["Norsk", "Engelsk", "Mønster"], ["hval", "<whale>", "hv → wh"], ["ting", "<thing>", "t → th"], ["stein", "<stone>", "ei → o"]]) },
    { t: "For over tusen år siden slo vikinger seg ned i England. De tok med seg ord som ble så vanlige at ingen i dag tenker på dem som nordiske.", f: linjer([[["vindauga", "bla", "vind + øye"], "→", ["window", "gronn"]], [["húsbóndi", "bla", "husbonde"], "→", ["husband", "gronn"]]]) },
    { t: "I 1066 kom normannerne, som snakket fransk. Derfor heter dyret <cow> og <pig> (gamle engelske ord), men maten <beef> og <pork> (fra fransk). Bøndene stelte dyrene, og herrene spiste dem!", f: spalter([["På gården", "gronn", ["<cow>", "<pig>", "<sheep>"]], ["På bordet", "oransje", ["<beef>", "<pork>", "<mutton>"]]]) },
    { t: "**Falske venner** ser kjente ut, men betyr noe annet. <Eventually> betyr «til slutt», ikke «eventuelt».", f: feilrett([["Eventually we can take the bus. (eventuelt)", "Or we could take the bus."], ["My mum is a chef. (sjef)", "My mum is a boss."]]) }
  ],
  oppgave: grader([[SP7.monster, SP7.hvilken, SP7.falsk, SP7.latin], [SP7.monster, SP7.vik, SP7.falsk, SP7.slekt, SP7.latin], [SP7.monster, SP7.vik, SP7.falsk, SP7.laan, SP7.hvilken], [SP7.vikpar, SP7.falsk, SP7.laan, SP7.slekt, SP7.monster], [SP7.vikpar, SP7.falsk, SP7.laan, SP7.falsk]]),
  rask: (r, n) => { const x = r.av(vindu(FALSK7, n)); return { q: `<${x[0]}>`, svar: x[1], feil: [x[2], ...andre(r, FALSK7.map(y => y[1]), x[1], 1)] }; }
});
}
