/* Stjernereisen: engelsk, 4. trinn (del 2). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-4.js. */
{
/* ---------- Hjelpere ---------- */
// Lister skrives som linjer med felt skilt av #. I setninger er [riktig|feil|feil] hullet.
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const L = s => s.split("|").map(x => x.trim());
const en = s => "{en:" + s + "}";
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const hel = t => t.replace(/\[([^|\]]+)[^\]]*\]/g, "$1");              // hele setningen, riktig
const hull = t => t.replace(/\[[^\]]*\]/g, "____");                    // setningen med strek
const rette = t => /\[([^\]]+)\]/.exec(t)[1].split("|");               // [riktig, feil, feil]
const med = (t, o) => t.replace(/\[[^\]]*\]/, o);                      // setningen med et annet ord i hullet
const rimdel = o => /[aeiou].*/.exec(o)[0];
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .5) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(4, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
const em = (e, s = 62) => { const k = [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length; return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
const bryt = (t, m) => { const ut = [""]; String(t).split(" ").forEach(o => { const l = ut[ut.length - 1]; if (l && (l + " " + o).length > m) ut.push(o); else ut[ut.length - 1] = l ? l + " " + o : o; }); return ut; };
const erE = t => /\p{Extended_Pictographic}|\u20e3/u.test(t);
// Kort med bilde og ord på rad: [["🏠", ["h", ["ou", "rod"], "se"]], "→", …]
const kort = (l, { d = .1, p = .55, s = 25 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 64, k, { s: 30, f: "graa" }), d + i * p); x += 36; return; }
    const [e, o] = k, dl = (Array.isArray(o) ? o : [o || ""]).map(q => Array.isArray(q) ? q : [q]), fler = dl.some(q => q[0]), w = Math.max(84, erE(e) ? [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length * 52 + 16 : 0, dl.reduce((a, q) => a + q[0].length, 0) * s * .6 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${fler ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (erE(e) ? `<text x="${rd(x + w / 2)}" y="63" font-size="46" text-anchor="middle">${e}</text>` : F.tx(x + w / 2, 62, e, { s: Math.min(44, w / Math.max(1, e.length) * 1.4), f: "lilla" })) + (o ? `<text x="${rd(x + w / 2)}" y="104" font-size="${s}" font-weight="800" text-anchor="middle">${dl.map(([t, f]) => `<tspan fill="${fv(f)}">${escT(t)}</tspan>`).join("")}</text>` : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1] && [].concat(k[1]).some(q => [].concat(q)[0])) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// En setning med fargede ord, på så mange linjer som trengs: setn(["I ", ["am", "rod"], " happy."])
const setn = (d, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.4;text-align:center;max-width:480px;margin:0 auto">${d.map(x => Array.isArray(x) ? `<span style="color:${FARGE[x[1]]}">${escT(x[0])}</span>` : escT(x)).join("")}</div>`;
// Feil over, strøket ut, og riktig under
const bredde = (t, s) => [...t].reduce((a, c) => a + (c === " " ? .27 : /[ijl.,:;!'|]/.test(c) ? .3 : /[rtf()-]/.test(c) ? .4 : /[mwMW]/.test(c) ? .88 : c.codePointAt(0) > 9000 ? 1.3 : /[A-ZÆØÅ]/.test(c) ? .68 : .58), 0) * s;
const rett = (feil, ok, s = 24) => { const b = Math.max(bredde(feil, s), bredde(ok, s)) + 64; return F.svg(b, s * 3.4, F.tx(44, s * 1.25, feil, { s, f: "rod", a: "start" }) + F.tx(20, s * 1.25, "✗", { s, f: "rod" }) + A.tegn(F.linje(40, s * .95, 46 + bredde(feil, s), s * .95, { f: "rod", b: 3 }), .7, .5) + A.inn(F.tx(44, s * 2.75, ok, { s, f: "gronn", a: "start" }) + F.tx(20, s * 2.75, "✓", { s, f: "gronn" }), 1.4), { alt: `Feil: ${feil}. Riktig: ${ok}.`, maks: Math.min(520, b * 1.2) }); };
// Punkter som kommer inn ett for ett
const punkter = (l, { s = 21, f = "bla" } = {}) => { const H = 46, b = Math.max(...l.map(t => bredde(t, s))) + 60; return F.svg(b, l.length * H + 6, l.map((t, i) => A.inn(`<rect x="3" y="${i * H + 4}" width="${rd(b - 6)}" height="${H - 9}" rx="11" fill="${FARGE[f]}" opacity=".16"/><circle cx="22" cy="${i * H + 22.5}" r="6" fill="${FARGE[f]}"/>` + F.tx(40, i * H + 30, t, { s, a: "start" }), i * .7)).join(""), { maks: Math.min(500, b * 1.15) }); };
const pkt = t => /[.!?]$/.test(t) ? t : t + ".";
const chat = l => F.chat(l.map(([a, b]) => [a, b === "…" ? b : en(b)]));
const NAVN = "Emma Leo Amir Nora Oliver Maja Yusuf Ella Noah Sofia Ben Lily Oscar Zara Tom Mia Aisha Jack Ivy Kofi Hanna Sam".split(" ");
const to = (r, l = NAVN) => r.trekk(l, 2);
// Lyd: teksten vises på enheter uten stemme
const lytt = (s, vis) => ({ lyd: en(s), lydtekst: vis || en(s) });
const ordbit = s => s.split(" ");

/* ---------- Motor 1: ordforråd ----------
   Linjer: bilde # engelsk (flere skrivemåter med /) # norsk # gruppe # setning med [ordet|feil|feil] # setningen på norsk # gåte på engelsk */
const lagTema = t => R(t).map(([e, o, no, g, s, sno, q]) => ({ e, o: o.split("/")[0], alle: o.split("/"), no, g, s, sno, q }));
const ordOppg = (T0, n, r, { gr = {}, unna = [], egne = {}, p = .3, skjul = "" } = {}) => {
  if (egne[n] && r.sjanse(p)) { const x = r.av(egne[n]); return typeof x === "function" ? x(r) : x; }
  const w = r.av(T0), lik = (a, b) => a.no === b.no || a.o === b.o || a.e && a.e === b.e || unna.some(u => { const l = u.split(" "); return l.includes(a.o.replace(/ /g, "_")) && l.includes(b.o.replace(/ /g, "_")); });
  const bil = T0.filter(x => x.e && !/^[a-z]/i.test(x.e)), b = bil.length > 5 ? r.av(bil) : null;
  const flere = (l, k) => r.trekk(l, k);
  const ulikeOrd = (l, k, start = []) => { const ut = [...start]; for (const x of r.bland(l)) if (ut.length < k && !ut.some(y => lik(x, y))) ut.push(x); return ut; };
  const andre = (x, k, l = T0) => ulikeOrd(l, k + 1, [x]).slice(1);
  const s = r.av(T0.filter(x => x.s)), q = r.av(T0.filter(x => x.q)), los = x => `${en(x.o)} betyr **${x.no}**.` + (x.s ? ` Eksempel: ${en(hel(x.s))}` : "");
  const forst = x => `Ordet begynner på **${x.o[0]}**.`, eks = x => x.s ? `Tenk på setningen: ${en(hel(x.s))}` : "Si ordet høyt. Ligner det på et norsk ord?";
  const gn = Object.keys(gr), G = {
    bildeord: () => ({ type: "valg", sp: r.av(["Hva heter dette på engelsk?", "Hvilket ord passer til bildet?"]), fig: em(b.e), svar: b.o, feil: andre(b, n > 1 ? 3 : 2).map(x => x.o), sprak: "en", hint: forst(b), losning: los(b) }),
    ordbilde: () => ({ type: "valg", sp: `Finn bildet som passer til ${en(b.o)}.`, svar: { f: em(b.e) }, feil: andre(b, 3, bil).map(x => ({ f: em(x.e) })), hint: "Si ordet høyt. Ligner det på et norsk ord?", losning: { t: los(b), f: em(b.e) } }),
    parbilde: () => ({ type: "par", sp: "Finn ordet til hvert bilde.", par: ulikeOrd(bil, 4).map(x => [{ f: em(x.e) }, x.o]), sprak: "en", hint: "Begynn med ordene du er sikker på.", losning: "Les ordet høyt og se på bildet. Trykk på ordene for å høre dem." }),
    enno: () => ({ type: "valg", sp: `Hva betyr ${en(w.o)}?`, svar: w.no, feil: andre(w, 3).map(x => x.no), hint: eks(w), losning: los(w) }),
    noen: () => ({ type: "valg", sp: `Hva er **${w.no}** på engelsk?`, svar: w.o, feil: andre(w, 3).map(x => x.o), sprak: "en", hint: forst(w), losning: los(w) }),
    lydord: () => ({ type: "valg", sp: "Lytt til ordet. Hva betyr det?", ...lytt(w.o), svar: w.no, feil: andre(w, 3).map(x => x.no), hint: eks(w), losning: los(w) }),
    bygg: () => { const k = r.av(T0.filter(x => /^[a-z]{3,8}$/.test(x.o))); return { type: "bygg", sp: `Bygg det engelske ordet for **${k.no}**.`, fig: k.e ? em(k.e) : undefined, svar: [...k.o], ekstra: r.trekk([..."aeiostnrlm"].filter(c => !k.o.includes(c)), n > 2 ? 3 : 1), hint: forst(k) + ` Det har ${k.o.length} bokstaver.`, losning: `Ordet staves **${[...k.o].join("-").replace(/- -/g, " ")}**: ${en(k.o)}.` }; },
    parord: () => { const l = ulikeOrd(T0, 5); return { type: "par", sp: "Hvilke ord hører sammen?", par: l.map(x => [en(x.o), x.no]), hint: "Begynn med ordene du er sikker på.", losning: l.map(x => `${en(x.o)} = ${x.no}`).join(", ") + "." }; },
    sorter: () => { const g = r.trekk(gn.filter(k => T0.filter(x => x.g === k).length >= 3), n > 2 && gn.length > 2 ? 3 : 2), l = r.bland(g.flatMap((k, i) => flere(T0.filter(x => x.g === k), g.length > 2 ? 2 + r.hel(0, 1) : 3 + r.hel(0, 1)).map(x => [x.o, i]))); return { type: "sorter", sp: "Legg ordene i riktig kurv.", kurver: g.map(k => gr[k]), ting: l, sprak: "en", hint: "Hva betyr ordet på norsk?", losning: l.map(([o]) => `${en(o)} = ${T0.find(x => x.o === o).no}`).join(", ") + "." }; },
    utenfor: () => { const g = r.trekk(gn.filter(k => !skjul.includes(k) && T0.filter(x => x.g === k).length >= 3), 2), a = flere(T0.filter(x => x.g === g[0]), 3), u = r.av(T0.filter(x => x.g === g[1])); return { type: "valg", sp: "Hvilket ord hører ikke sammen med de andre?", svar: u.o, feil: a.map(x => x.o), sprak: "en", hint: "Tre av ordene handler om det samme.", losning: `${og(a.map(x => en(x.o)))} hører sammen (${gr[g[0]].toLowerCase()}). ${en(u.o)} betyr **${u.no}** (${gr[g[1]].toLowerCase()}).` }; },
    alle: () => { const g = r.av(gn.filter(k => T0.filter(x => x.g === k).length >= 3)), a = flere(T0.filter(x => x.g === g), r.hel(2, 3)), f = flere(T0.filter(x => x.g && x.g !== g), 3); return { type: "flervalg", sp: `Finn alle ordene i gruppa «${gr[g].toLowerCase()}».`, riktige: a.map(x => x.o), feil: f.map(x => x.o), sprak: "en", hint: `Du skal finne ${tallord(a.length)} ord.`, losning: a.map(x => `${en(x.o)} = ${x.no}`).join(", ") + ". " + f.map(x => `${en(x.o)} = ${x.no}`).join(", ") + "." }; },
    fyll: () => ({ type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: s.s, sprak: "en", hint: `Setningen betyr: «${s.sno.replace(/\*/g, "")}»`, losning: `${en(hel(s.s))} Det betyr: ${s.sno}` }),
    gaate: () => ({ type: "valg", sp: `${en(q.q)}`, svar: q.o, feil: andre(q, n > 3 ? 4 : 3).map(x => x.o), sprak: "en", hint: "Finn ett ord i gåten du kjenner. Hva handler den om?", losning: `Svaret er ${en(q.o)}, som betyr **${q.no}**.` }),
    skriv: () => { const l = T0.filter(x => n > 4 ? x.o.length > 5 : x.o.length < 7), w = r.av(l.length > 5 ? l : T0); return { type: "tekst", sp: `Skriv **${w.no}** på engelsk${antB(w)}.`, fig: w.e && n < 5 ? em(w.e) : undefined, svar: medTo(w.alle, w.no), sprak: "en", hint: `Ordet begynner på **${w.o.slice(0, 2)}** og har ${w.o.replace(/[^a-z]/gi, "").length} bokstaver.`, losning: `**${stor1(w.no)}** heter ${en(w.o)} på engelsk. Det staves ${[...w.o].join("-").replace(/- -/g, " ")}.` }; },
    skrivsetn: () => { const o = rette(s.s)[0], kilde = T0.find(x => x.s === s.s); return { type: "fyll", sp: `Skriv ordet som mangler${antB({ o })}: «${s.sno}»`, tekst: med(s.s, `[${o}]`), sprak: "en", hint: `Ordet begynner på **${o[0]}** og har ${o.replace(/[^a-z]/gi, "").length} bokstaver.`, losning: `${en(hel(s.s))} ${kilde.o === o ? `${stor1(kilde.no)} heter ${en(o)}.` : `Her står ordet slik: ${en(o)}.`}` }; },
    gaateskriv: () => ({ type: "tekst", sp: `Hvilket ord er det? Skriv det på engelsk${antB(q)}.\n${en(q.q)}`, svar: medTo(q.alle, q.no), sprak: "en", hint: `På norsk heter det «${q.no}».`, losning: `Svaret er ${en(q.o)}, som betyr **${q.no}**. Det staves ${[...q.o].join("-").replace(/- -/g, " ")}.` }),
    lydsetn: () => { const f = andre(s, 6).filter(x => x.s && x.sno !== s.sno).slice(0, 3); return { type: "valg", sp: "Lytt til setningen. Hva betyr den?", ...lytt(hel(s.s)), svar: s.sno.replace(/\*/g, ""), feil: f.map(x => x.sno.replace(/\*/g, "")), hint: "Lytt etter ett ord du kjenner.", losning: `${en(hel(s.s))} Det betyr: ${s.sno}` }; },
    feilord: () => { const [o, ...f] = rette(s.s), f1 = f.filter(y => !/ /.test(y)), x = r.av(f1.length ? f1 : f); return { type: "merk", sp: "Ett ord er byttet ut, så setningen er blitt rar. Trykk på ordet som er feil.", tekst: med(s.s, `[${x}]`), sprak: "en", hint: `Setningen skulle bety: «${s.sno.replace(/\*/g, "")}»`, losning: `${en(x)} passer ikke her. Det skal stå ${en(o)}: ${en(hel(s.s))}` }; }
  };
  const v = { 1: ["enno", ...(b ? ["bildeord", "ordbilde", "bildeord", "parbilde"] : ["noen", "parord"])], 2: ["lydord", "noen", "bygg", "parord", ...(gn.length > 1 ? ["sorter"] : ["fyll"])], 3: ["fyll", "fyll", "gaate", ...(gn.length > 1 ? ["alle", "utenfor"] : ["parord"]), "bygg"], 4: ["skriv", "skrivsetn", "gaate", "lydsetn", ...(gn.length > 2 ? ["sorter"] : [])], 5: ["gaateskriv", "skrivsetn", "feilord", "skriv"] }[n];
  return G[r.av(v)]();
};
const ordRask = T0 => r => { const w = r.av(T0), l = []; for (const x of r.bland(T0)) if (l.length < 3 && x.no !== w.no && x.o !== w.o && !l.some(y => y.o === x.o)) l.push(x); return { q: w.no, svar: w.o, feil: l.map(x => x.o), sprak: "en" }; };

/* ---------- Motor 2: samtaler og fraser ----------
   svar:    nivå # det noen sier # riktig svar # feil|feil|feil # hvorfor # gruppe (samme gruppe kan forveksles) # navnene på de to som snakker, når de er nevnt
   fraser:  nivå # setning, gjerne med [ok|feil|feil] # norsk
   sit:     nivå # situasjon på norsk # riktig # feil|feil # hvorfor
   dialog:  nivå # tittel # A: … # B: … # … (navnene settes inn for A og B; «tittel@Tom|Ida» gir faste navn) */
// Replikker som også kunne passet: [riktig replikk, replikk som ikke skal være feilsvar der]
const PASSER = [[/thank/i, /thank/i], [/^I'm nine too|Come on, let's go|^Me too/, /Let's go swimming|^I have to go home|^Come with me|^Oh no! Come on/], [/^Yes, I|^Yes!|^Of course\. She/, /^Yes, very|^Come with me/], [/^You're welcome/, /glad you like/], [/^I'm a bit tired/, /^I have to go home/], [/^They are next/, /^Here you are/], [/^Here you are\.$/, /^Sure! But|glad you like/], [/^I will\. Thank/, /^Don't worry/], [/^Oh, now I get it/, /^I don't understand/], [/^Can you say that/, /speak up|What did you say/], [/glad you like/, /^You're welcome/], [/^Yes, it is\. Please/, /^Sure!/], [/^Don't worry|^Sure! But|^Open it/, /^Here you are|^Yes, it is|^Don't worry|^Sure! But/], [/^Wow, a kite/, /thank/i], [/^Yes, please\. It smells/, /thank/i],
  [/^I don't understand|^I can't do/, /^I don't understand|^I can't do/], [/^Oh, I see|^Oh, now I get it|cool name/, /^Oh, I see|^Oh, now I get it/], [/What is it\?|What's the problem\?|speak up/, /What is it\?|What's the problem\?/], [/^I said/, /^(Sure\. )?Butterfly|^S-I|^I'm Siobhan|^I can't|^I don't/],
  [/Let's look under/, /check the website|good idea|^Good luck|Then I'll go first/], [/^I see what you mean/, /sorry to hear|Then I'll go first/], [/^Shall we watch|^Of course\. Do you/, /^Of course\. Do you|^Yes, please! What/], [/^Ha ha|^I'd love to|^Yes, bring|^Good luck|^I think it's yours|^No, I started/, /good idea|check the website|^I'd love to|^Ha ha/], [/sorry to hear/, /^Good luck/], [/good idea/, /thank|Then I'll go first|^Ha ha|^I'd love to|check the website/i], [/^I'm sorry I laughed/, /^My best friend|^I think we should/],
  [/looking for a present|^I'd like a hot|^Yes, a muffin/, /looking for a present|bought this torch|^A new one/], [/^Perfect! I'll|^Here you are\.$|^Yes, here it is|^Great, then|^A new one|bigger pair/, /^Perfect! I'll|^Here you are\.$|^Yes, here it is|^Great, then/], [/^Anything else|^Would you like bread/, /^Anything else|^Would you like bread/]];
const lagSam = o => { const L3 = t => t ? R(t) : [], naer = n => l => l.filter(x => Math.abs(+x[0] - n) <= (n === 1 ? 0 : 1)); return { svar: L3(o.svar), fraser: L3(o.fraser), sit: L3(o.sit), dialog: L3(o.dialog), naer, egne: o.egne || {} }; };
const samOppg = (S, n, r) => {
  if (S.egne[n] && r.sjanse(.3)) { const x = r.av(S.egne[n]); return typeof x === "function" ? x(r) : x; }
  const u = S.naer(n), nf = l => { const k = u(l), v = l.filter(x => +x[0] <= n + 1); return k.length > 3 ? k : v.length > 3 ? v : l; }, [A1, B1] = to(r), S0 = nf(S.svar), F0 = nf(S.fraser), Q0 = nf(S.sit), D0 = nf(S.dialog);
  const sv = r.av(S0), fr = r.av(F0), si = Q0.length ? r.av(Q0) : null, di = D0.length ? r.av(D0) : null, ulikFr = (x, k) => r.bland(S.fraser.filter(y => y[2] !== x[2] && hel(y[1]) !== hel(x[1]))).slice(0, k);
  const [Sa, Sb] = sv[6] ? L(sv[6]) : [A1, B1], tit = di ? di[1].split("@")[0].toLowerCase() : "", dl = d => { const [a, b] = d[1].includes("@") ? L(d[1].split("@")[1]) : [A1, B1]; return d.slice(2).map((t, i) => [i % 2 ? b : a, t.replace(/\bA\b(?=[!?,.])/g, a).replace(/\bB\b(?=[!?,.])/g, b)]); };
  const G = {
    svar: () => ({ type: "valg", sp: r.av([`Hva passer det at ${Sb} svarer?`, "Hvilket svar passer best?"]), fig: F.chat([[Sa, en(sv[1])], [Sb, "…"]]), svar: sv[2], feil: L(sv[3]), sprak: "en", hint: "Finn først ut hva spørsmålet eller setningen betyr.", losning: `${en(sv[2])} ${sv[4]}` }),
    frase: () => ({ type: "valg", sp: `Hva betyr dette? ${en(hel(fr[1]))}`, svar: fr[2], feil: ulikFr(fr, 3).map(x => x[2]), hint: "Let etter ett ord du kjenner.", losning: `${en(hel(fr[1]))} betyr «${fr[2]}»` }),
    noen: () => ({ type: "valg", sp: `Hvordan sier du «${fr[2]}» på engelsk?`, svar: hel(fr[1]), feil: ulikFr(fr, 3).map(x => hel(x[1])), sprak: "en", hint: "Let etter ett ord du kjenner.", losning: `«${fr[2]}» er ${en(hel(fr[1]))}` }),
    lyd: () => ({ type: "valg", sp: "Lytt. Hva betyr det?", ...lytt(hel(fr[1])), svar: fr[2], feil: ulikFr(fr, 3).map(x => x[2]), hint: "Lytt en gang til, og let etter ett ord du kjenner.", losning: `${en(hel(fr[1]))} betyr «${fr[2]}»` }),
    par: () => { const l = []; r.bland(F0).forEach(x => { if (l.length < 4 && !l.some(y => y[2] === x[2])) l.push(x); }); return { type: "par", sp: "Hva betyr det samme?", par: l.map(x => [en(hel(x[1])), x[2]]), hint: "Begynn med dem du er sikker på.", losning: l.map(x => `${en(hel(x[1]))} = ${x[2]}`).join("\n") }; },
    parsvar: () => { const l = []; r.bland(S0).forEach(x => { if (l.length < 4 && !l.some(y => y[2] === x[2] || y[5] && y[5] === x[5])) l.push(x); }); const k = l.length > 3 ? l : l.slice(0, 3); return { type: "par", sp: "Finn svaret som passer til det som blir sagt.", par: k.map(x => [x[1], x[2]]), sprak: "en", hint: "Ta det du er sikrest på først.", losning: k.map(x => `${en(x[1])} → ${en(x[2])}`).join("\n") }; },
    bygg: () => { const k = r.av(F0.filter(x => { const m = hel(x[1]).split(" ").length; return m > 2 && m < 9; })), b = ordbit(hel(k[1])), f = /\|/.test(k[1]) ? rette(k[1]).slice(1) : []; return { type: "bygg", sp: `Bygg setningen på engelsk: «${k[2]}»`, svar: b, skille: " ", ekstra: n > 2 ? f.slice(0, n > 3 ? 2 : 1).filter(x => !/ /.test(x)) : [], sprak: "en", hint: `Den begynner med ${en(b[0])}.`, losning: `${en(hel(k[1]))} betyr «${k[2]}»` }; },
    fyll: () => { const k = r.av((F0.some(x => /\|/.test(x[1])) ? F0 : S.fraser).filter(x => /\|/.test(x[1]))); return { type: "fyll", sp: `Hva mangler? «${k[2]}»`, tekst: k[1], sprak: "en", hint: "Si setningen høyt med hvert av ordene. Hva høres riktig ut?", losning: `${en(hel(k[1]))} betyr «${k[2]}»` }; },
    skriv: () => { const k = r.av((F0.some(x => /\|/.test(x[1])) ? F0 : S.fraser).filter(x => /\|/.test(x[1]))), o = rette(k[1])[0]; return { type: "fyll", sp: `Skriv ordet som mangler${antB({ o })}: «${k[2]}»`, tekst: med(k[1], `[${o}]`), sprak: "en", hint: `Det begynner på **${o[0]}** og har ${o.replace(/[^a-z]/gi, "").length} bokstaver.`, losning: `${en(hel(k[1]))} betyr «${k[2]}»` }; },
    sit: () => ({ type: "valg", sp: si[1], svar: si[2], feil: L(si[3]), sprak: "en", hint: "Hva er det du vil få fram? Prøv å oversette hvert forslag.", losning: `${en(si[2])} ${si[4]}` }),
    rekke: () => { const l = dl(di).slice(0, 6); return { type: "rekke", sp: `Sett samtalen i rekkefølge (${tit}).`, svar: l.map(([a, t]) => `${a}: ${t}`), sprak: "en", hint: `Samtalen begynner med: ${en(l[0][1])}`, losning: { t: "Et spørsmål får alltid svaret sitt rett etterpå.", f: chat(l) } }; },
    mangler: () => { const l = dl(di), i = r.hel(1, l.length - 1), f = [], sp = t => /\?$/.test(t) === /\?$/.test(l[i][1]); r.bland(S.dialog.flatMap(d => dl(d).map(x => x[1]))).sort((a, b) => sp(b) - sp(a)).forEach(t => { if (f.length < 3 && !/say that again|you spell it|two o'clock\?|think so|again\?|hot chocolate|tomato soup|muffin/.test(t) && !l.some(x => x[1] === t) && !f.includes(t) && !PASSER.some(([a, b]) => a.test(l[i][1]) && b.test(t))) f.push(t); }); return { type: "valg", sp: `Hva sier ${l[i][0]} her?`, fig: F.chat(l.map(([a, t], j) => [a, j === i ? "…" : en(t)])), svar: l[i][1], feil: f, sprak: "en", hint: "Les det som blir sagt rett før og rett etter.", losning: { t: `${en(l[i][1])} passer med det som blir sagt før og etter.`, f: chat(l) } }; }
  };
  const har = { rekke: di, mangler: di, sit: si };
  const v = { 1: ["frase", "svar", "svar", "par", "noen"], 2: ["svar", "bygg", "lyd", "noen", "fyll"], 3: ["svar", "parsvar", "fyll", "sit", "sit", "bygg"], 4: ["rekke", "skriv", "mangler", "sit", "bygg"], 5: ["mangler", "skriv", "sit", "rekke", "svar"] }[n].filter(k => !(k in har) || har[k]);
  return G[r.av(v)]();
};

/* ---------- Motor 3: setninger med en grammatisk regel ----------
   Linjer: setning med [ok|feil|feil] # norsk # hvorfor */
const setOppg = (l, n, r, { sp = "Hvilket ord passer?", egne = {}, p = .35, bred = .6, hint = "Si setningen høyt med hvert av ordene.", vis = false, ogsaa = former } = {}) => {
  if (egne[n] && r.sjanse(p)) { const x = r.av(egne[n]); return typeof x === "function" ? x(r) : x; }
  const x = r.av(vindu(l, n, bred)), [ok, ...f] = rette(x[0]), H = hel(x[0]), los = `${x[2] || ""} ${en(H)} («${x[1]}»)`.trim(), g = r.av(f);
  const G = {
    velg: () => ({ type: "fyll", sp: vis ? `${sp} «${x[1]}»` : sp, tekst: x[0], sprak: "en", hint: n > 1 ? hint : `Setningen betyr: «${x[1]}»`, losning: los }),
    riktig: () => { const a = r.av(l.filter(y => y !== x)), fe = [...new Set([...f.map(o => med(x[0], o)), med(a[0], rette(a[0])[1])])].filter(t => t !== H).slice(0, 3); return { type: "valg", sp: "Hvilken setning er riktig?", svar: H, feil: fe, sprak: "en", hint, losning: los }; },
    finn: () => ({ type: "merk", sp: `Ett ord er feil. Trykk på det.${vis ? ` «${x[1]}»` : ""}`, tekst: med(x[0], g.includes(" ") ? g : `[${g}]`), sprak: "en", hint: `Setningen skal bety: «${x[1]}»`, losning: `Det skal stå ${en(ok)}, ikke ${en(g)}. ${los}` }),
    rett: () => ({ type: "tekst", sp: `Det er en feil i setningen. Rett den.\n«${x[1]}»`, start: med(x[0], g), svar: ogsaa(H), sprak: "en", hint: `Se på ordet ${en(g)}.`, losning: `Det skal stå ${en(ok)}, ikke ${en(g)}. ${los}` }),
    bygg: () => { const b = H.split(" "); return { type: "bygg", sp: `Bygg setningen: «${x[1]}»`, svar: b, skille: " ", ekstra: n > 3 ? f.filter(o => !/ /.test(o)).slice(0, 2).map(o => b[0] === ok ? stor1(o) : o) : [], sprak: "en", hint: `Den begynner med ${en(b[0])}.`, losning: los }; },
    skriv: () => ({ type: "fyll", sp: `Skriv ordet som mangler${antB({ o: ok })}: «${x[1]}»`, tekst: med(x[0], `[${ok}]`), sprak: "en", hint: `Velg mellom ${og([...new Set([ok, ...f])].sort().map(en)).replace(" og ", " eller ")}.`, losning: los }),
    betyr: () => { const a = r.bland(l.filter(y => y[1] !== x[1])).slice(0, 3); return { type: "valg", sp: `Hva betyr dette? ${en(H)}`, svar: x[1], feil: a.map(y => y[1]), hint: "Let etter ett ord du kjenner.", losning: los }; },
    lyd: () => { const a = r.bland(l.filter(y => y[1] !== x[1])).slice(0, 3); return { type: "valg", sp: "Lytt til setningen. Hva betyr den?", ...lytt(H), svar: x[1], feil: a.map(y => y[1]), hint: "Lytt etter ett ord du kjenner.", losning: los }; }
  };
  const kanBygg = H.split(" ").length > 2 && H.split(" ").length < 10 && !x[3], enkelt = !g.includes(" ");
  const v = { 1: ["velg", "velg", "betyr"], 2: ["velg", "riktig", "bygg", "lyd"], 3: ["riktig", "finn", "velg", "bygg"], 4: ["skriv", "finn", "bygg", "rett"], 5: ["rett", "skriv", "bygg", "finn"] }[n].filter(k => (k !== "bygg" || kanBygg) && (k !== "finn" || enkelt));
  return G[r.av(v)]();
};

/* ---------- Motor 4: lesetekster ----------  {t, e/f, x, q: [oppgaver]} */
const HT = "Les teksten en gang til. Let etter ord fra spørsmålet.";
const Qn = (sp, svar, feil, losning, x = {}) => ({ type: "valg", sp, svar, feil: L(feil), losning, hint: HT, ...x });         // norske svar
const Qe = (sp, svar, feil, losning, x = {}) => ({ type: "valg", sp: /^[A-Z].*[?.]$/.test(sp) && !/[æøåÆØÅ{]/.test(sp) ? en(sp) : sp, svar, feil: L(feil), losning, hint: HT, sprak: "en", ...x });   // engelsk spørsmål og svar
const JN = (sp, ja, losning) => ({ type: "valg", sp, valg: ["Yes", "No"], svar: ja ? "Yes" : "No", losning, hint: HT, sprak: "en" });
const RK = (sp, l, losning) => ({ type: "rekke", sp, svar: L(l), losning, hint: "Finn det første som skjer, og følg teksten.", sprak: "en" });
const FV = (sp, ok, feil, losning) => ({ type: "flervalg", sp, riktige: L(ok), feil: L(feil), losning, hint: "Det er flere enn ett riktig svar.", sprak: "en" });
const SK = (sp, svar, losning) => ({ type: "tekst", sp, svar: L(svar), losning, hint: HT, sprak: "en" });
const FY = (sp, tekst, losning) => ({ type: "fyll", sp, tekst, losning, hint: HT, sprak: "en" });
const lesT = (l, n, r, maks = 4, b = .5) => { const t = r.av(vindu(l, n, b)), nr = r.trekk(t.q.map((_, i) => i), maks); return { passasje: { tittel: t.t, tekst: t.x.trim(), fig: t.f ? t.f() : t.e ? em(t.e) : undefined, sprak: "en" }, deler: t.q.filter((_, i) => nr.includes(i)) }; };

// Tall på engelsk
const T20 = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), TI = " ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const eTall = n => n < 20 ? T20[n] : n < 100 ? TI[Math.floor(n / 10)] + (n % 10 ? "-" + T20[n % 10] : "") : n === 100 ? "one hundred" : String(n);
const tallSvar = n => { const t = eTall(n); return [...new Set([t, t.replace("-", " "), ...(n === 100 ? ["a hundred", "hundred"] : [])])]; };
// Hvor mange bokstaver svaret har, så et annet riktig ord ikke blir feil
const antB = w => w.alle && w.alle.length > 1 ? "" : / /.test(w.o) ? ` (${tallord(w.o.split(" ").length)} ord)` : ` (${tallord(w.o.replace(/[^a-z]/gi, "").length)} bokstaver${/'/.test(w.o) ? " og en apostrof" : ""})`;
// Kortform og langform er like riktige når eleven skriver en hel setning: «I am» og «I'm», «can't» og «cannot»
// Verb kan skrives både med og uten «to»
const medTo = (svar, no) => /^å /.test(no) ? [].concat(svar).flatMap(s => /^to /.test(s) ? [s, s.slice(3)] : [s, "to " + s]) : svar;
const KORTF = [["I am", "I'm"], ...["you", "we", "they"].map(x => [x + " are", x + "'re"]), ...["he", "she", "it", "that", "what", "where", "who", "there"].map(x => [x + " is", x + "'s"]), ...["is", "are", "do", "does", "did", "was", "were", "have", "has"].map(x => [x + " not", x + "n't"]), ["cannot", "can't"], ["can not", "can't"]];
const former = t => { const ut = [t]; KORTF.forEach(([a, b]) => [[a, b], [b, a]].forEach(([x, y]) => ut.slice().forEach(q => { const z = q.replace(new RegExp("\\b" + x + "(?= (?!got)[a-z])", "gi"), y); if (!ut.includes(z)) ut.push(z); }))); return [...new Set(ut.flatMap(q => /, please/.test(q) ? [q, q.replace(", please", " please")] : [q]))]; };

/* ---------- Motor 5: uttale og stavemønstre ----------
   Linjer: bilde # ord der mønsteret står i [] # norsk # lydgruppe # setning med [ordet|feil|feil]
   alt: mønstrene man velger mellom, gal(x): egne feilstavinger, lik: { ship: "chip sheep" } ord som høres nesten likt ut
   SE:  gruppe (eller et helt spørsmål) # setning med [ordene] som har lyden # norsk */
const STYGG = /^(chink|dick|sex|sherry|cock|shit|bum|fag|poop|puss|sux|fux|tit|tits|rape|raped|hell|slag|slut|ass|arse|crap|wank|twat|turd|whore|hore|hoar|pee|pees|bich|bitch|damn|dam|nude|kuk|fitte)$/;   // feilstavinger som ikke skal vises
const lagLyd = t => R(t).map(([e, m, no, g, s]) => ({ e, m, o: m.replace(/[[\]]/g, ""), no, g, s, p: [...m.matchAll(/\[([^\]]+)\]/g)].map(x => x[1]) }));
const lydOppg = (W, n, r, { alt = [], gal, lik = {}, gr = {}, SE = [], egne = {}, p = .35 } = {}) => {
  if (egne[n] && r.sjanse(p)) { const x = r.av(egne[n]); return typeof x === "function" ? x(r) : x; }
  const w = r.av(W), b = r.av(W.filter(x => x.e)) || w, bytt = (x, a) => x.m.replace(/\[([^\]]+)\]/, a).replace(/[[\]]/g, "");
  const feil = x => r.bland([...new Set((gal ? gal(x) : []).concat(alt.filter(a => a !== x.p[0]).map(a => bytt(x, a))))].filter(y => y !== x.o && !STYGG.test(y))).slice(0, 3);
  const andre = (x, k) => r.bland(W.filter(y => y.no !== x.no && y.o !== x.o)).slice(0, k), los = x => `${en(x.o)} betyr **${x.no}**, og staves **${[...x.o].join("-").replace(/- -/g, " ")}**.`, tips = x => `Ordet har **${x.p.join("** og **")}** i seg.`;
  const gn = Object.keys(gr).filter(k => W.some(x => x.g === k)), G = {
    hull: () => { const q = n > 2 ? w : b; return { type: "fyll", sp: `Hvilke bokstaver mangler? Ordet betyr **${q.no}**.`, fig: q.e ? em(q.e) : undefined, tekst: q.m.replace(/\[([^\]]+)\]/, `<${q.p[0]}>`).replace(/[[\]]/g, "").replace(/<([^>]+)>/, `[${[q.p[0], ...r.bland(alt.filter(a => a !== q.p[0] && !STYGG.test(bytt(q, a)))).slice(0, 2)].join("|")}]`), sprak: "en", hint: "Si ordet sakte. Hvilken lyd hører du?", losning: los(q) }; },
    stav: () => { const q = n > 2 ? w : b; return { type: "valg", sp: `Hvordan skriver du **${q.no}** på engelsk?`, fig: q.e ? em(q.e) : undefined, svar: q.o, feil: feil(q), sprak: "en", hint: "Si ordet høyt og lytt etter lyden.", losning: los(q) }; },
    sorter: () => { const g = r.trekk(gn, Math.min(gn.length, n > 3 ? 3 : 2)), l = r.bland(g.flatMap((k, i) => r.trekk(W.filter(x => x.g === k), g.length > 2 ? 2 : 3).map(x => [x.o, i]))); return { type: "sorter", sp: "Si ordene høyt, og sorter dem etter lyden.", kurver: g.map(k => gr[k]), ting: l, sprak: "en", hint: "Si ordet høyt, og lytt til deg selv.", losning: g.map((k, i) => `**${gr[k].replace(/\*/g, "")}:** ${l.filter(x => x[1] === i).map(x => en(x[0])).join(", ")}`).join("\n") }; },
    lyd: () => { const a = [...(lik[w.o] || "").split(" ").filter(Boolean), ...andre(w, 3).map(x => x.o)].filter((x, i, l) => l.indexOf(x) === i).slice(0, 3); return { type: "valg", sp: "Lytt. Hvilket ord hører du?", ...lytt(w.o, `Ordet betyr «${w.no}».`), svar: w.o, feil: a, sprak: "en", hint: `Ordet betyr «${w.no}».`, losning: los(w) }; },
    par: () => { const l = []; r.bland(W).forEach(x => { if (l.length < 4 && !l.some(y => y.no === x.no)) l.push(x); }); return { type: "par", sp: "Les ordene. Hva betyr de?", par: l.map(x => [en(x.o), x.no]), hint: "Les ordet høyt. Ligner det på et norsk ord?", losning: l.map(x => `${en(x.o)} = ${x.no}`).join(", ") + "." }; },
    bygg: () => { const bit = w.m.split(/(\[[^\]]+\])/).flatMap(x => x[0] === "[" ? [x.slice(1, -1)] : [...x]), ekte = alt.filter(x => !bit.includes(x) && !STYGG.test(bytt(w, x))); return { type: "bygg", sp: `Bygg ordet som betyr **${w.no}**.`, fig: w.e ? em(w.e) : undefined, svar: bit, ekstra: r.trekk(ekte, 1).concat(n > 3 ? r.trekk([..."aeioulnst"].filter(c => !bit.includes(c)), 1) : []), hint: `Ordet begynner på **${w.o[0]}**.`, losning: los(w) }; },
    setn: () => { const q = r.av(W.filter(x => x.s)); return { type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: q.s, sprak: "en", hint: `Du skal bruke ordet som betyr «${q.no}».`, losning: `${en(hel(q.s))} ${los(q)}` }; },
    skriv: () => ({ type: "tekst", sp: `Skriv **${w.no}** på engelsk${antB(w)}.`, fig: w.e ? em(w.e) : undefined, svar: medTo(w.alle || w.o, w.no), sprak: "en", hint: `${tips(w)} Det begynner på **${w.o[0]}**.`, losning: los(w) }),
    diktat: () => ({ type: "tekst", sp: "Lytt, og skriv ordet du hører.", ...lytt(w.o, `Ordet betyr «${w.no}».`), svar: medTo(w.alle || w.o, w.no), sprak: "en", hint: `Ordet betyr «${w.no}». ${tips(w)}`, losning: los(w) }),
    merk: () => { const x = r.av(SE); return { type: "merk", sp: gr[x[0]] ? `Trykk på ordene med lyden «${gr[x[0]].replace(/\*/g, "")}».` : x[0], tekst: x[1], sprak: "en", hint: "Si setningen høyt, ett ord om gangen.", losning: `Ordene er ${og([...x[1].matchAll(/\[([^\]]+)\]/g)].map(m => en(m[1])))}. Setningen betyr: «${x[2]}»` }; },
    feilstav: () => { const q = r.av(W.filter(x => x.s && !x.alle && rette(x.s)[0].toLowerCase() === x.o.toLowerCase())), f = feil(q)[0], o = rette(q.s)[0]; return { type: "fyll", sp: `Noen har skrevet **${f}** her, men det er feil. Skriv ordet riktig.`, tekst: med(q.s, `[${o}]`), sprak: "en", hint: `Ordet betyr «${q.no}». ${tips(q)}`, losning: `${en(hel(q.s))} ${los(q)}` }; }
  };
  const v = { 1: ["hull", "stav", "par"], 2: ["hull", "sorter", "lyd", "bygg", "stav"], 3: ["bygg", "setn", "sorter", "merk", "hull"], 4: ["skriv", "diktat", "bygg", "sorter", "merk"], 5: ["feilstav", "skriv", "diktat", "merk"] }[n].filter(k => (k !== "sorter" || gn.length > 1) && (k !== "merk" || SE.length) && (k !== "hull" || alt.length > 2));
  return G[r.av(v)]();
};

/* ============================================================
   SLIK ER SPRÅKET BYGD
   ============================================================ */
const SE = "Slik er språket bygd", SF = "Finn ut og forstå", SG = "Verden og deg";
/* ---------- Ordklasser ---------- */
const KLASSE = { s: ["Substantiv", "noun", "navn på noe: en ting, et dyr, en person eller et sted"], v: ["Verb", "verb", "noe man gjør"], a: ["Adjektiv", "adjective", "forteller hvordan noe er"], p: ["Pronomen", "pronoun", "står i stedet for et navn"] };
const KORD = { s: R("dog#hund\nhouse#hus\nteacher#lærer\ncity#by\nflower#blomst\nmonkey#ape\nbridge#bru\nqueen#dronning\nsandwich#smørbrød\nriver#elv\nfriend#venn\nisland#øy\nkitchen#kjøkken\nspider#edderkopp\nmoon#måne"), v: R("eat#spise\nsing#synge\nwrite#skrive\nknow#vite\nhear#høre\nspeak#snakke\nbring#ta med\nlisten#lytte\ncarry#bære\nsell#selge\nforget#glemme\nlearn#lære\nchoose#velge\nsend#sende\nbuild#bygge"), a: R("happy#glad\nbig#stor\ngreen#grønn\nold#gammel\nyoung#ung\nfunny#morsom\nbrave#modig\nbeautiful#vakker\nangry#sint\ntired#trøtt\nstrong#sterk\nhungry#sulten\nsmall#liten\nheavy#tung\ntall#høy"), p: R("I#jeg\nyou#du\nhe#han\nshe#hun\nit#den, det\nwe#vi\nthey#de\nme#meg\nhim#ham\nus#oss\nthem#dem") };
// s = [ordet] som er substantiv osv.: setning med merkene s:, v:, a:, p: foran ordene # norsk
const KSETN = R(`The a:small s:dog v:sleeps.#Den lille hunden sover.
p:She v:reads a s:book.#Hun leser ei bok.
The a:old s:man v:laughs.#Den gamle mannen ler.
p:We v:eat a:green s:apples.#Vi spiser grønne epler.
A a:big s:bear v:climbs the s:tree.#En stor bjørn klatrer i treet.
p:They v:play in the s:garden.#De leker i hagen.
The a:brave s:girl v:swims in the a:cold s:lake.#Den modige jenta svømmer i den kalde innsjøen.
p:He v:drives a a:red s:bus.#Han kjører en rød buss.
The a:hungry s:monkey v:steals a s:banana.#Den sultne apen stjeler en banan.
p:I v:write a a:long s:letter.#Jeg skriver et langt brev.
The s:teacher v:tells a a:funny s:story.#Læreren forteller ei morsom historie.
p:It v:jumps over the a:high s:wall.#Den hopper over den høye muren.
The a:tired s:children v:go to s:bed.#De trøtte barna går til sengs.
p:You v:draw a:beautiful s:horses.#Du tegner vakre hester.
The a:tiny s:mouse v:hides under the a:brown s:sofa.#Den bitte lille musa gjemmer seg under den brune sofaen.
p:They v:build a a:strong s:bridge.#De bygger ei sterk bru.
A a:cold s:wind v:blows from the s:sea.#En kald vind blåser fra havet.
p:She v:finds a a:strange s:key.#Hun finner en merkelig nøkkel.`);
const ksDel = t => t.split(" ").map(x => { const m = x.match(/^([svap]):(.*?)([.,!?]*)$/); return m ? { k: m[1], o: m[2], z: m[3] } : { o: x, z: "" }; });
const klFinn = k => r => { const x = r.av(KSETN), d = ksDel(x[0]), har = "svap".split("").filter(q => d.some(y => y.k === q)), q = r.av(k < 3 ? har.filter(y => y !== "p" || k > 1) : har), a = d.filter(y => y.k === q), [no, , f] = KLASSE[q]; return { type: "merk", sp: `Trykk på ${a.length > 1 ? "alle " : ""}${{ s: a.length > 1 ? "substantivene" : "substantivet", v: "verbet", a: a.length > 1 ? "adjektivene" : "adjektivet", p: "pronomenet" }[q]}.`, tekst: d.map(y => (y.k === q ? `[${y.o}]` : y.o) + y.z).join(" "), sprak: "en", hint: `${no}: ${f}.`, losning: `${og(a.map(y => en(y.o)))} er ${no.toLowerCase()}. Setningen betyr: «${x[1]}»` }; };
const klSorter = k => r => { const g = k < 3 ? r.trekk(["s", "v", "a"], 2) : k < 5 ? ["s", "v", "a"] : ["s", "v", "a", "p"], l = r.bland(g.flatMap((q, i) => r.trekk(KORD[q], g.length === 2 ? 3 : 2).map(x => [x[0], i]))); return { type: "sorter", sp: "Sorter ordene etter ordklasse.", kurver: g.map(q => KLASSE[q][0]), ting: l, sprak: "en", hint: g.map(q => `${KLASSE[q][0]}: ${KLASSE[q][2]}.`).join(" "), losning: g.map((q, i) => `**${KLASSE[q][0]}:** ${l.filter(x => x[1] === i).map(x => en(x[0])).join(", ")}`).join("\n") }; };
const klHva = r => { const q = r.av(["s", "v", "a", "s", "v", "a", "p"]), x = r.av(KORD[q]); return { type: "valg", sp: `Hvilken ordklasse er ${en(x[0])}?`, svar: KLASSE[q][0], feil: Object.keys(KLASSE).filter(y => y !== q).map(y => KLASSE[y][0]), hint: `Ordet betyr «${x[1]}». Er det noe man gjør, navnet på noe, eller hvordan noe er? Eller står det i stedet for et navn?`, losning: `${en(x[0])} betyr «${x[1]}». Det er ${KLASSE[q][0].toLowerCase()}: ${KLASSE[q][2]}.` }; };
const klPron = r => { const x = r.av(R(`My sister#She#He|They|It#en jente eller kvinne
Grandad#He#She|It|We#en mann eller gutt
Tom and Zara#They#We|He|She#flere andre
My friends and I#We#They|He|You#deg selv og andre
The table#It#He|She|They#en ting
The birds#They#It|We|He#flere
Mrs Brown#She#He|It|They#en kvinne
The key#It#He|They|We#en ting
Your brother#He#She|They|It#en gutt eller mann
You and I#We#They|He|She#oss to
The twins#They#She|We|It#to personer`)); return { type: "valg", sp: `Hvilket pronomen kan stå i stedet for ${en(x[0])}?`, svar: x[1], feil: L(x[2]), sprak: "en", hint: "Hvem er det: én, flere, eller en ting? Er du selv med?", losning: `${en(x[0])} er ${x[4]}. Da sier vi ${en(x[1])}.`.replace("undefined", x[3]) }; };
const klDobbel = r => { const x = r.av(R(`I [water] the flowers every day.#Verb#Jeg vanner blomstene hver dag.#{en:Water} er noe man gjør her: å vanne.
Can I have some [water], please?#Substantiv#Kan jeg få litt vann?#Her er {en:water} en ting: vann.
We [play] cards on Fridays.#Verb#Vi spiller kort på fredager.#Her er {en:play} noe man gjør.
I have a part in the school [play].#Substantiv#Jeg har en rolle i skolestykket.#Her er {en:play} navnet på noe: et teaterstykke.
She [smiles] at the baby.#Verb#Hun smiler til babyen.#Her er {en:smiles} noe hun gjør.
He has a friendly [smile].#Substantiv#Han har et vennlig smil.#Her er {en:smile} en ting du kan ha: et smil.
Let's go for a [walk].#Substantiv#La oss gå en tur.#Det står {en:a} foran, og da er det et substantiv: en tur.
They [walk] to school.#Verb#De går til skolen.#Her er {en:walk} noe de gjør.
This box is very [light].#Adjektiv#Denne esken er veldig lett.#{en:Light} forteller hvordan esken er: lett.
Turn off the [light], please.#Substantiv#Slå av lyset, er du snill.#{en:The light} er en ting: lyset.
Mum is making a [drink].#Substantiv#Mamma lager en drikk.#Det står {en:a} foran, så det er et substantiv.
Birds [drink] from the pond.#Verb#Fugler drikker av dammen.#Her er {en:drink} noe fuglene gjør.
We sat in the [cold] tent.#Adjektiv#Vi satt i det kalde teltet.#{en:Cold} forteller hvordan teltet er.
Achoo! I've got a [cold].#Substantiv#Atsjo! Jeg er forkjølet.#{en:A cold} er noe du kan ha: en forkjølelse.
Can you [help] me?#Verb#Kan du hjelpe meg?#Her er {en:help} noe man gjør.
Thank you for your [help].#Substantiv#Takk for hjelpen.#{en:Your help} er noe du kan få: hjelp.`)); return { type: "valg", sp: `Ordet **${x[0].match(/\[(.*?)\]/)[1]}** kan brukes på flere måter. Hvilken ordklasse er det her?`, fig: F.ark(en(x[0].replace(/[[\]]/g, ""))), svar: x[1], feil: ["Substantiv", "Verb", "Adjektiv"].filter(y => y !== x[1]), hint: `Setningen betyr: «${x[2]}»`, losning: x[3] }; };
const klNavn = r => { const q = r.av(["s", "a", "p"]), e = r.sjanse(.5), a = Object.keys(KLASSE).filter(y => y !== q); return { type: "valg", sp: e ? `Hva heter **${KLASSE[q][0].toLowerCase()}** på engelsk?` : `I en engelsk ordbok står det {en:${KLASSE[q][1]}} ved et ord. Hva betyr det?`, svar: e ? KLASSE[q][1] : KLASSE[q][0], feil: a.map(y => KLASSE[y][e ? 1 : 0]), sprak: e ? "en" : undefined, hint: e ? "Flere av ordene ligner på de norske." : "Hvilket norsk ord ligner mest?", losning: `${KLASSE[q][0]} heter ${en(KLASSE[q][1])}: ${KLASSE[q][2]}.` }; };
const klFyll = k => r => { const x = r.av(KSETN), d = ksDel(x[0]), q = r.av(d.filter(y => y.k && y.k !== "p")), H = d.map(y => y.o + y.z).join(" "), a = "sva".split("").filter(y => y !== q.k).map(y => r.av(KORD[y].filter(z => !d.some(w => w.o === z[0]))) [0]); return { type: "fyll", sp: `Setningen mangler ${{ s: "et substantiv", v: "et verb", a: "et adjektiv" }[q.k]}. Hvilket ord kan stå der?`, tekst: d.map(y => (y === q ? `[${[y.o, ...a].join("|")}]` : y.o) + y.z).join(" "), sprak: "en", hint: `${KLASSE[q.k][0]}: ${KLASSE[q.k][2]}.`, losning: `${en(q.o)} er ${KLASSE[q.k][0].toLowerCase()}. ${en(H)} («${x[1]}»)` }; };
ferdighet({
  id: "e4-ordklasser", fag: "engelsk", trinn: 4, kap: SE, navn: "Ordklasser", ikon: "🧩", om: "Substantiv, verb, adjektiv og pronomen i engelske setninger.",
  forklar: () => [
    { t: "Ordene i en setning har ulike jobber. Vi sorterer dem i **ordklasser**, akkurat som på norsk.", f: F.brikker(["The", "small", "dog", "sleeps."], { farger: ["graa", "oransje", "bla", "rod"] }) },
    { t: "**Substantiv** ({en:noun}) er navn på noe: {en:dog, house, teacher}. **Verb** ({en:verb}) er noe man gjør: {en:sleep, eat, run}.", f: kort([["🐶", [["dog", "bla"]]], ["🏠", [["house", "bla"]]], ["🏃", [["run", "rod"]]]]) },
    { t: "**Adjektiv** ({en:adjective}) forteller *hvordan* noe er: {en:small, green, funny}. På engelsk er de like enkle alltid: {en:a green car, two green cars}.", f: F.tabell([["Norsk", "Engelsk"], ["en grønn bil", en("a green car")], ["et grønt hus", en("a green house")], ["to grønne biler", en("two green cars")]]) },
    { t: "En vanlig feil er å bøye adjektivet, slik vi gjør på norsk. På engelsk får det aldri **-s**.", f: rett("two greens cars", "two green cars") },
    { t: "**Pronomen** ({en:pronoun}) står i stedet for et navn, så vi slipper å gjenta det: {en:Mia is nine. She likes chess.}", f: kort([["👧", ["Mia"]], "→", ["👧", [["She", "lilla"]]]]) },
    { t: "Samme ord kan ha ulike jobber! {en:I drink water} (ting) og {en:I water the flowers} (noe jeg gjør). Se alltid på hele setningen.", f: setn(["I ", ["water", "rod"], " the flowers."]) }
  ],
  oppgave: (n, r) => r.av({ 1: [klHva, klSorter(1), klFinn(1), klHva], 2: [klPron, klSorter(2), klFinn(2), klNavn], 3: [klFinn(3), klFyll(3), klSorter(3), klPron, klNavn], 4: [klFinn(4), klFyll(4), klDobbel, klSorter(4)], 5: [klDobbel, klSorter(5), klFinn(5), klFyll(5)] }[n])(r)
});

/* ---------- Ordjakt: ordklasser i små tekster ---------- */
// tekst med merker # hva pronomenene viser til (pronomen=svar)
const KTXT = R(`The s:girl v:has a a:new s:kite. p:It v:is a:red. p:She v:runs on the a:long s:beach.#It=the kite|She=the girl
The s:dog v:finds a a:big s:bone. p:He v:takes p:it into the s:garden.#He=the dog|it=the bone
A a:grey s:mouse v:lives in the s:kitchen. p:She v:eats s:cheese and v:sleeps in an a:old s:shoe.#She=the mouse
p:We v:build a a:small s:boat. The s:boat v:sinks in the s:lake, but p:we v:laugh.#
The s:king v:wears a a:heavy s:crown. p:It v:hurts, so p:he v:sits on p:it.#It=the crown|he=the king
The s:teacher v:opens the s:window. A a:little s:bird v:flies in and v:sings a a:beautiful s:song.#
p:They v:walk through the a:dark s:forest. A a:strange s:sound v:comes from the s:trees.#
The a:old s:farmer v:drives a a:yellow s:tractor. The s:cows v:watch p:him.#him=the farmer
p:I v:have a a:loud s:clock. p:It v:wakes p:me and the s:neighbours.#It=the clock
The a:hungry s:bear v:smells s:honey. The s:bees v:are a:angry. p:They v:chase p:him to the s:river.#They=the bees|him=the bear
The s:moon v:is a:full. A a:white s:owl v:sits on the s:roof and v:looks at p:us.#
p:You v:open the a:green s:door. Behind p:it p:you v:see a a:tiny s:room with a a:blue s:lamp.#it=the door
The s:children v:paint a a:huge s:picture. p:They v:give p:it to the a:new s:baker.#They=the children|it=the picture
The a:clever s:fox v:takes an s:egg. The s:hens v:see p:her and v:shout.#her=the fox
The a:brave s:sailor v:climbs the a:tall s:mast. p:She v:sees a a:green s:island.#She=the sailor
The a:warm s:bread v:smells a:good. p:We v:cut p:it and v:share p:it with the s:birds.#it=the bread`);
const KFL = { s: "substantivene", v: "verbene", a: "adjektivene", p: "pronomenene" }, KFLU = { s: "substantiv", v: "verb", a: "adjektiv", p: "pronomen" }, ktRen = d => d.map(y => y.o + y.z).join(" ");
const joMerk = k => r => { const q = r.av(k < 2 ? ["s", "a"] : k < 3 ? ["s", "a", "v"] : ["s", "v", "a", "p"]), x = r.av(KTXT.filter(y => y[0].split(q + ":").length > 2 && (k > 2 || y[0].split(q + ":").length < 5))), d = ksDel(x[0]), a = d.filter(y => y.k === q); return { type: "merk", sp: `Finn alle ${KFL[q]} i teksten.`, tekst: d.map(y => (y.k === q ? `[${y.o}]` : y.o) + y.z).join(" "), sprak: "en", hint: `${KLASSE[q][0]}: ${KLASSE[q][2]}. Det er ${tallord(a.length)} av dem.`, losning: `${stor1(KFL[q])} er ${og(a.map(y => en(y.o)))}.` }; };
const joTell = r => { const q = r.av(["s", "v", "a", "p"]), x = r.av(KTXT.filter(y => y[0].includes(q + ":"))), d = ksDel(x[0]), a = d.filter(y => y.k === q); return { type: "tall", sp: `Hvor mange ${KFLU[q]} er det i teksten?${a.some((y, i) => a.findIndex(z => z.o.toLowerCase() === y.o.toLowerCase()) < i) ? " (Står et ord to ganger, teller du det to ganger.)" : ""}`, fig: F.ark(en(ktRen(d))), svar: a.length, hint: `${KLASSE[q][0]}: ${KLASSE[q][2]}. Les ett og ett ord.`, losning: `${og(a.map(y => en(y.o)))}. Det er ${a.length}.` }; };
const joSort = k => r => { const x = r.av(KTXT), d = ksDel(x[0]).filter(y => y.k), g = (k < 3 ? ["s", "v"] : ["s", "v", "a"]).filter(q => d.some(y => y.k === q)), l = g.flatMap((q, i) => r.trekk([...new Set(d.filter(y => y.k === q).map(y => y.o.toLowerCase()))], k < 3 ? 3 : 2).map(o => [o, i])); return { type: "sorter", sp: "Ordene er hentet fra teksten. Sorter dem.", fig: F.ark(en(ktRen(ksDel(x[0])))), kurver: g.map(q => KLASSE[q][0]), ting: r.bland(l), sprak: "en", hint: g.map(q => `${KLASSE[q][0]}: ${KLASSE[q][2]}.`).join(" "), losning: g.map((q, i) => `**${KLASSE[q][0]}:** ${l.filter(y => y[1] === i).map(y => en(y[0])).join(", ")}`).join("\n") }; };
const joBeskriv = r => { const x = r.av(KTXT), d = ksDel(x[0]), p = d.map((y, i) => [y, d[i + 1]]).filter(([y, z]) => y.k === "a" && !y.z && z && z.k === "s"); if (!p.length) return joSort(3)(r); const [a, s] = r.av(p), f = [...new Set(d.filter(y => y.k && !(y.k === "a" && !p.some(q => q[0] === y)) && y !== a && y !== s && y.o.toLowerCase() !== s.o).map(y => y.o.toLowerCase()))]; return { type: "valg", sp: `Hvilket adjektiv beskriver ${en(s.o)} i teksten?`, fig: F.ark(en(ktRen(d))), svar: a.o, feil: r.trekk(f, 3), sprak: "en", hint: "Finn ordet i teksten. På engelsk står adjektivet ofte rett foran substantivet.", losning: `Det står ${en(a.o + " " + s.o)}. ${en(a.o)} forteller hvordan ${en("the " + s.o)} er.` }; };
const joRef = r => { const x = r.av(KTXT.filter(y => y[1])), [p, sv] = r.av(L(x[1])).split("="), d = ksDel(x[0]), f = [...new Set(d.filter(y => y.k === "s").map(y => "the " + y.o))].filter(y => y !== sv); return { type: "valg", sp: `Hvem eller hva er ${en(p)} i teksten?`, fig: F.ark(en(ktRen(d))), svar: sv, feil: r.trekk(f, 3), sprak: "en", hint: "Et pronomen står i stedet for et ord som er nevnt før. Prøv å bytte det ut.", losning: `${en(stor1(p))} står i stedet for ${en(sv)}.` }; };
const joUt = r => { const [q, u] = r.trekk(["s", "v", "a"], 2), l = r.trekk(KORD[q], 3).map(y => y[0]), x = r.av(KORD[u]); return { type: "valg", sp: "Tre av ordene er samme ordklasse. Hvilket ord hører *ikke* hjemme?", svar: x[0], feil: l, sprak: "en", hint: "Hva betyr ordene? Er de ting, noe man gjør, eller noe som beskriver?", losning: `${en(x[0])} er ${KFLU[u]}. ${og(l.map(en))} er ${KFLU[q]}.` }; };
ferdighet({
  id: "e4-ordjakt", fag: "engelsk", trinn: 4, kap: SE, navn: "Ordjakt i teksten", ikon: "🔦", om: "Finn substantivene, verbene, adjektivene og pronomenene i små tekster.",
  forklar: () => [
    { t: "Nå kan du ordklassene. Kan du finne dem i en *hel tekst* også?", f: F.ark(en("The dog finds a big bone. He takes it into the garden."), { farge: "bla" }) },
    { t: "Finn **verbene** først. Spør: *Hva gjør de?* Hunden {en:finds}, og så {en:takes} han det med seg.", f: setn(["The dog ", ["finds", "rod"], " a bone. He ", ["takes", "rod"], " it."], 24) },
    { t: "Finn så **substantivene**. Foran dem står det ofte {en:a, an} eller {en:the}. Det er et godt spor!", f: setn(["the ", ["dog", "bla"], ", a big ", ["bone", "bla"], ", the ", ["garden", "bla"]], 24) },
    { t: "**Adjektivene** står gjerne mellom {en:a/the} og substantivet: {en:a big bone}.", f: F.brikker(["a", "big", "bone"], { farger: ["graa", "oransje", "bla"] }) },
    { t: "Husk at {en:is, are} og {en:has} også er verb, selv om ingen «gjør» noe. Det er lett å glemme dem!", f: setn(["The moon ", ["is", "rod"], " full."], 32) },
    { t: "**Pronomenene** peker tilbake på noe som er nevnt før. {en:He} er hunden, og {en:it} er beinet.", f: kort([["🐶", [["He", "lilla"]]], ["🦴", [["it", "lilla"]]]]) }
  ],
  oppgave: (n, r) => r.av({ 1: [joMerk(1), joSort(1), joUt, joBeskriv], 2: [joMerk(2), joSort(2), joUt, joBeskriv, joRef], 3: [joMerk(3), joSort(3), joRef, joBeskriv, joTell], 4: [joMerk(4), joTell, joRef, joSort(4)], 5: [joMerk(5), joMerk(5), joTell, joRef] }[n])(r)
});

/* ---------- Presens med -s, have og has ---------- */
const HARS = R(`She [likes|like|liking] cats.#Hun liker katter.#{en:She} er én person. Da får verbet **-s**.
He [plays|play|playing] football.#Han spiller fotball.#{en:He} er én person. Da får verbet **-s**.
I [like|likes|liking] pizza.#Jeg liker pizza.#{en:I} får aldri **-s**.
They [live|lives|living] in Wales.#De bor i Wales.#{en:They} er flere. Da er det ingen **-s**.
My dog [eats|eat|eating] everything.#Hunden min spiser alt.#{en:My dog} kan byttes ut med {en:it}. Da får verbet **-s**.
I [have|has|haves] two sisters.#Jeg har to søstre.#{en:I} får {en:have}.
She [has|have|haves] a red bike.#Hun har en rød sykkel.#{en:He, she} og {en:it} får {en:has}.
We [have|has|haves] a big garden.#Vi har en stor hage.#{en:We} er flere. Da er det {en:have}.
Tom [sings|sing|singing] in the bath.#Tom synger i badekaret.#{en:Tom} er det samme som {en:he}. Da får verbet **-s**.
You [draw|draws|drawing] very well.#Du tegner veldig bra.#{en:You} får aldri **-s**.
The cat [has|have|haves] green eyes.#Katten har grønne øyne.#{en:The cat} er det samme som {en:it}. Da er det {en:has}.
Mia and Leo [walk|walks|walking] to school.#Mia og Leo går til skolen.#Det er to personer: {en:they}. Da er det ingen **-s**.
Grandma [bakes|bake|baking] buns on Sundays.#Bestemor baker boller på søndager.#{en:Grandma} er det samme som {en:she}.
My parents [work|works|working] at a hospital.#Foreldrene mine jobber på et sykehus.#{en:My parents} er to. Da er det ingen **-s**.
The bus [stops|stop|stopping] here.#Bussen stopper her.#{en:The bus} er det samme som {en:it}.
He [watches|watchs|watch] the birds.#Han ser på fuglene.#Etter **ch** setter vi **-es**, for ellers er det umulig å si.
She [goes|gos|go] to bed at nine.#Hun legger seg klokka ni.#{en:Go} får **-es**: {en:goes}.
Dad [washes|washs|wash] the car.#Pappa vasker bilen.#Etter **sh** setter vi **-es**.
The baby [cries|crys|cry] at night.#Babyen gråter om natta.#Når det står en konsonant foran **y**, blir y til **-ies**.
Ella [does|dos|do] her homework in the kitchen.#Ella gjør leksene sine på kjøkkenet.#{en:Do} får **-es**: {en:does}.
Our teacher [teaches|teachs|teach] music, too.#Læreren vår underviser i musikk også.#Etter **ch** setter vi **-es**.
The plane [flies|flys|fly] over the mountains.#Flyet flyr over fjellene.#**y** blir til **-ies** etter en konsonant.
My brother [studies|studys|study] maths.#Broren min studerer matte.#**y** blir til **-ies** etter en konsonant.
He [plays|plaies|play] the drums.#Han spiller trommer.#Her står det en vokal foran **y** (a), så vi setter bare til **-s**.
Everybody [has|have|haves] a dream.#Alle har en drøm.#{en:Everybody} regnes som *én* på engelsk. Da er det {en:has}.
The children in my class [have|has|haves] a secret club.#Barna i klassen min har en hemmelig klubb.#Det er {en:the children} det handler om, og de er flere.
One of my friends [speaks|speak|speaking] Polish.#En av vennene mine snakker polsk.#Det handler om {en:one}, altså én.
Neither my cat nor my dog [likes|like|liking] baths.#Verken katten eller hunden min liker å bade.#Her regner vi med én om gangen: {en:likes}.`).slice(0, 27);
const VS = R("like#likes\nplay#plays\nrun#runs\nread#reads\nsleep#sleeps\nwatch#watches\nwash#washes\nteach#teaches\ncatch#catches\nbrush#brushes\nkiss#kisses\nfix#fixes\ngo#goes\ndo#does\ncry#cries\nfly#flies\ntry#tries\ncarry#carries\nstudy#studies\nsay#says\nbuy#buys\nenjoy#enjoys\nhave#has"), slag = x => /ies$/.test(x[1]) ? 2 : /[^i]es$/.test(x[1]) && !/e$/.test(x[0]) ? 1 : 0;
const sSorter = r => { const g = [0, 1, 2].map(k => r.trekk(VS.filter(x => slag(x) === k && x[0] !== "have"), 2)); return { type: "sorter", sp: "Hva skjer med verbet etter {en:he, she} og {en:it}?", kurver: ["bare **-s**", "**-es**", "**y** blir **-ies**"], ting: r.bland(g.flatMap((l, i) => l.map(x => [x[0], i]))), sprak: "en", hint: "Se på slutten av ordet. Slutter det på sh, ch, x, s eller o? Eller på en konsonant og y?", losning: g.flat().map(x => `${en(x[0])} → ${en(x[1])}`).join(", ") + "." }; };
const sSkriv = r => { const x = r.av(VS), p = r.av(["He", "She", "It"]); return { type: "tekst", sp: `{en:I ${x[0]}}, men {en:${p.toLowerCase()} …} Skriv verbet.`, svar: [x[1], `${p} ${x[1]}`], sprak: "en", hint: x[0] === "have" ? "Dette er helt spesielt. Tenk på: {en:She … a cat.}" : ["Sett til **-s**.", "Ordet slutter på sh, ch, ss, x eller o. Hva trenger du da?", "Det står en konsonant foran y. Hva skjer med y-en?"][slag(x)], losning: `${en("I " + x[0])}, ${en(p.toLowerCase() + " " + x[1])}.` }; };
const sProfil = k => r => { const [a, b] = to(r), D = r.trekk([["lives in", R("Scotland#Skottland\nCanada#Canada\nIreland#Irland")], ["likes", R("chess#sjakk\nhorses#hester\ncomics#tegneserier")], ["has", R("a parrot#en papegøye\ntwo sisters#to søstre\na blue scooter#en blå sparkesykkel")], ["plays", R("the drums#trommer\nbasketball#basketball\nthe flute#fløyte")]], 3).map(([v, l]) => [v, ...r.av(l)]), g = v => ({ "lives in": "live in", likes: "like", has: "have", plays: "play" })[v], i = r.hel(0, 2), x = D[i], f = F.chat([[a, en(`Hi! I'm ${a}. ` + D.map(y => `I ${g(y[0])} ${y[1]}.`).join(" "))]]), s = `${a} ${x[0]} ${x[1]}.`; return k < 4 ? { type: "valg", sp: `${b} forteller om ${a}. Hva er riktig?`, fig: f, svar: s, feil: [`${a} ${g(x[0])} ${x[1]}.`, `${a} ${x[0]} ${r.av({ "lives in": ["Norway", "Wales"], likes: ["spiders", "maths"], has: ["a snake", "a horse"], plays: ["the piano", "football"] }[x[0]])}.`], sprak: "en", hint: `Når ${a} sier {en:I}, må ${b} si {en:he}, {en:she} eller navnet. Hva skjer med verbet?`, losning: `${en(`I ${g(x[0])} …`)} blir ${en(s)}` } : { type: "fyll", sp: `Skriv om ${a}. Hvilken form skal verbet ha?`, fig: f, tekst: D.map(y => `${a} [${y[0].split(" ")[0]}] ${y[0].split(" ").slice(1).concat(y[1]).join(" ")}.`).join("\n"), sprak: "en", hint: "Når du skriver om én annen person, får verbet **-s**. {en:Have} blir {en:has}.", losning: D.map(y => en(`${a} ${y[0]} ${y[1]}.`)).join(" ") }; };
ferdighet({
  id: "e4-har-s", fag: "engelsk", trinn: 4, kap: SE, navn: "Den viktige s-en", ikon: "🐍", om: "I play, men she plays. Og når det skal være have eller has.",
  forklar: () => [
    { t: "På norsk er verbet likt for alle: jeg spiller, hun spiller, de spiller. Engelsk har *én* liten forskjell.", f: F.tabell([["Hvem?", "Verb"], [en("I, you, we, they"), en("play")], [en("he, she, it"), "{en:plays}"]]) },
    { t: "Med {en:he, she} og {en:it} får verbet en **-s**. Tenk: *én* person, én **s**!", f: setn(["She play", ["s", "rod"], " football."], 34) },
    { t: "{en:Have} er spesielt. Da sier vi {en:has}: {en:I have a cat. She has a cat.}", f: F.tabell([["Hvem?", "har"], [en("I, you, we, they"), en("have")], [en("he, she, it"), en("has")]]) },
    { t: "Noen ord trenger litt hjelp. Etter **sh, ch, s, x** og **o** blir det **-es**. Og **y** etter en konsonant blir til **-ies**.", f: kort([["👀", ["watch", ["es", "rod"]]], ["🚶", ["go", ["es", "rod"]]], ["😭", ["cr", ["ies", "rod"]]]]) },
    { t: "Pass på! {en:My dog} er det samme som {en:it}, så den får også **-s**. En vanlig feil er å glemme den.", f: rett("My dog like bones.", "My dog likes bones.") }
  ],
  oppgave: (n, r) => setOppg(HARS, n, r, { sp: "Hvilken form er riktig?", hint: "Hvem handler det om? Kan du bytte det ut med {en:he, she} eller {en:it}?", p: .32, bred: .62, egne: { 1: [sProfil(1)], 2: [sProfil(2)], 3: [sSorter, sProfil(3)], 4: [sSkriv, sSorter, sProfil(4)], 5: [sSkriv, sProfil(5)] } }),
  rask: r => { const x = r.av(VS); return r.sjanse(.6) ? { q: `she … (${x[0]})`, svar: x[1], feil: [x[0], x[0] + (slag(x) ? "s" : x[0] === "have" ? "s" : "es")].filter((y, i, l) => y !== x[1] && l.indexOf(y) === i), sprak: "en" } : { q: `they … (${x[0]})`, svar: x[0], feil: [x[1], x[0].replace(/([^aeiou])e$/, "$1") + "ing"], sprak: "en" }; }
});

/* ---------- ing-form ---------- */
const INGL = R(`I am [reading|read|reads] a book.#Jeg leser ei bok (akkurat nå).#Det skjer *nå*, så verbet får **-ing**.
She is [singing|sing|sings].#Hun synger (nå).#Etter {en:is} får verbet **-ing** når det skjer nå.
Look! The dog [is|are|am] swimming!#Se! Hunden svømmer!#Hunden er {en:it}, og da er det {en:is}.
We [are|is|am] eating lunch now.#Vi spiser lunsj nå.#{en:We} får {en:are}.
He is [sleeping|sleep|sleeps] on the sofa.#Han sover på sofaen.#Etter {en:is} får verbet **-ing**.
They are [playing|play|plays] outside.#De leker ute.#Etter {en:are} får verbet **-ing**.
It [is|are|am] raining again.#Det regner igjen.#{en:It} får {en:is}.
I [am|is|are] looking for my shoes.#Jeg leter etter skoene mine.#{en:I} får {en:am}.
Mum is [talking|talk|talks] on the phone.#Mamma snakker i telefonen.#Etter {en:is} får verbet **-ing**.
You [are|is|am] standing on my foot!#Du står på foten min!#{en:You} får alltid {en:are}.
The birds are [building|build|builds] a nest.#Fuglene bygger et rede.#Etter {en:are} får verbet **-ing**.
Dad is [making|makeing|make] pancakes.#Pappa lager pannekaker.#Den stumme e-en forsvinner: {en:make} → {en:making}.
We are [dancing|danceing|dance] in the rain.#Vi danser i regnet.#Den stumme e-en forsvinner: {en:dance} → {en:dancing}.
The horse is [running|runing|run] fast.#Hesten løper fort.#Kort vokal gir dobbel konsonant: {en:run} → {en:running}.
She is [writing|writeing|writting] a letter.#Hun skriver et brev.#Den stumme e-en forsvinner: {en:write} → {en:writing}. Bare én t!
Be quiet! The baby [is sleeping|sleeping|sleep].#Vær stille! Babyen sover.#Du trenger både {en:is} og **-ing**.
I'm [sitting|siting|sit] next to Ella.#Jeg sitter ved siden av Ella.#Kort vokal gir dobbel konsonant: {en:sit} → {en:sitting}.
Tom and Zara [are|is|am] riding their bikes.#Tom og Zara sykler.#To personer: {en:they are}.
Are you [listening|listen|listens] to me?#Hører du på meg?#Også i spørsmål får verbet **-ing** når det gjelder akkurat nå.
What [are|is|do] you doing?#Hva gjør du?#{en:You} får {en:are}, og {en:doing} har alt **-ing**.
The girls are not [swimming|swiming|swim] today.#Jentene svømmer ikke i dag.#Kort vokal gir dobbel konsonant: {en:swim} → {en:swimming}.
He [isn't|aren't|doesn't] wearing a hat.#Han har ikke på seg lue.#{en:Isn't} er kort for {en:is not}. Verbet har **-ing**.
Why [is|are|does] she crying?#Hvorfor gråter hun?#{en:She} får {en:is} når verbet har **-ing**.
Look, the bus is [coming|comeing|comming]!#Se, bussen kommer!#Den stumme e-en forsvinner: {en:come} → {en:coming}. Bare én m!
They're [putting|puting|put] up the tent.#De setter opp teltet.#Kort vokal gir dobbel konsonant: {en:put} → {en:putting}.
Usually he walks, but today he [is taking|take|taking] the bus.#Vanligvis går han, men i dag tar han bussen.#{en:Today} viser at det gjelder nå. Da er det {en:is} + **-ing**.
I [am brushing|brush|brushing] my teeth right now.#Jeg pusser tennene akkurat nå.#{en:Right now} betyr «akkurat nå». Da er det {en:am} + **-ing**.
She [reads|is reading|reading] every night before bed.#Hun leser hver kveld før hun legger seg.#{en:Every night} er en vane, ikke akkurat nå. Da bruker vi vanlig presens med **-s**.`);
const GJNA = R("🏊#swimming#svømmer\n🚴#cycling#sykler\n🏃#running#løper\n💃#dancing#danser\n🧗#climbing#klatrer\n🤸#doing gymnastics#turner\n🏋️#lifting weights#løfter vekter\n🚣#rowing a boat#ror\n🛀#having a bath#bader i badekaret\n🎣#fishing#fisker\n🏇#riding a horse#rir\n🧘#sitting on the floor#sitter på gulvet"), INGO = R("swim#swimming\nrun#running\nsit#sitting\nput#putting\nstop#stopping\nget#getting\nmake#making\nwrite#writing\ndance#dancing\ncome#coming\nride#riding\nsmile#smiling\nplay#playing\nsleep#sleeping\neat#eating\nread#reading\ntalk#talking\nfly#flying"), ingS = x => x[1] === x[0] + "ing" ? 0 : /e$/.test(x[0]) ? 1 : 2;
const ingBilde = k => r => { const x = r.av(GJNA), a = r.trekk(GJNA.filter(y => y !== x), 3); return k < 3 ? { type: "valg", sp: en("What is happening in the picture?"), fig: em(x[0], 84), svar: `Somebody is ${x[1]}.`, feil: a.map(y => `Somebody is ${y[1]}.`), sprak: "en", hint: "{en:Somebody} betyr «noen». Hva gjør personen på bildet?", losning: `${en(`Somebody is ${x[1]}.`)} Noen ${x[2]}.` } : { type: "valg", sp: "Lytt. Hvilket bilde passer?", ...lytt(`Somebody is ${x[1]}.`), svar: { f: em(x[0]) }, feil: a.map(y => ({ f: em(y[0]) })), hint: "Hør etter ordet som slutter på {en:-ing}.", losning: { t: `${en(`Somebody is ${x[1]}.`)} Noen ${x[2]}.`, f: em(x[0]) } }; };
const ingSorter = r => { const g = [0, 1, 2].map(k => r.trekk(INGO.filter(x => ingS(x) === k), 2)); return { type: "sorter", sp: "Hva skjer når verbet får **-ing**?", kurver: ["bare **-ing**", "**e** forsvinner", "dobbel bokstav"], ting: r.bland(g.flatMap((l, i) => l.map(x => [x[0], i]))), sprak: "en", hint: "Slutter ordet på en stum e? Er vokalen kort, med én konsonant etter?", losning: g.flat().map(x => `${en(x[0])} → ${en(x[1])}`).join(", ") + "." }; };
const ingSkriv = r => { const x = r.av(INGO); return { type: "tekst", sp: `Skriv ${en(x[0])} med **-ing**.`, svar: x[1], sprak: "en", hint: ["Her skjer det ikke noe spesielt. Sett bare til **-ing**.", "Ordet slutter på en stum e. Hva skjer med den?", "Vokalen er kort. Hva må du gjøre med siste bokstav?"][ingS(x)], losning: `${en(x[0])} → ${en(x[1])}` }; };
ferdighet({
  id: "e4-ing", fag: "engelsk", trinn: 4, kap: SE, navn: "Akkurat nå", ikon: "🎬", om: "I am reading: slik forteller du hva som skjer akkurat nå.",
  forklar: () => [
    { t: "Når noe skjer *akkurat nå*, bruker engelsk to deler: {en:am, is} eller {en:are}, og et verb med **-ing**.", f: setn(["She ", ["is", "bla"], " swimm", ["ing", "rod"], "."], 34) },
    { t: "På norsk sier vi «Hun svømmer» både når hun gjør det *nå*, og når hun gjør det *hver uke*. Engelsk skiller mellom dem!", f: F.tabell([["Når?", "Engelsk"], ["akkurat nå", en("She is swimming.")], ["hver uke", en("She swims.")]]) },
    { t: "Stavemåten: En stum **e** forsvinner. {en:Make} blir {en:making}, og {en:dance} blir {en:dancing}.", f: kort([["💃", ["danc", ["e", "rod"]]], "→", ["💃", ["danc", ["ing", "gronn"]]]]) },
    { t: "Er vokalen kort, dobler vi siste bokstav: {en:run} blir {en:running}, og {en:swim} blir {en:swimming}.", f: kort([["🏃", ["run"]], "→", ["🏃", ["run", ["n", "rod"], ["ing", "gronn"]]]]) },
    { t: "En vanlig feil er å glemme {en:am, is} eller {en:are}. Begge delene må være med!", f: rett("I reading a book.", "I am reading a book.") }
  ],
  oppgave: (n, r) => setOppg(INGL, n, r, { sp: "Hvilken form er riktig?", hint: "Skjer det akkurat nå? Da trenger du {en:am, is} eller {en:are} og **-ing**.", p: .32, bred: .6, egne: { 1: [ingBilde(1)], 2: [ingBilde(2)], 3: [ingBilde(3), ingSorter], 4: [ingSkriv, ingSorter], 5: [ingSkriv, ingSkriv] } }),
  rask: r => { const x = r.av(INGO), f = [x[0] + "ing", x[0].replace(/e$/, "") + "ing", x[0] + x[0].slice(-1) + "ing", x[0] + "s"].filter((y, i, l) => y !== x[1] && l.indexOf(y) === i); return { q: `${x[0]} + ing`, svar: x[1], feil: f, sprak: "en" }; }
});

/* ---------- Fortid ---------- */
const FORT = R(`I [was|were|am] tired yesterday.#Jeg var trøtt i går.#{en:I} får {en:was} i fortid.
We [were|was|are] at the zoo last week.#Vi var i dyreparken forrige uke.#{en:We} får {en:were}.
She [was|were|is] ill on Monday, but today she is fine.#Hun var syk på mandag, men i dag er hun frisk.#{en:She} får {en:was}.
They [were|was|are] late yesterday.#De kom for sent i går.#{en:They} får {en:were}.
He [played|play|plays] chess last night.#Han spilte sjakk i går kveld.#{en:Last night} er fortid. De fleste verb får **-ed**.
I [walked|walk|walks] home yesterday.#Jeg gikk hjem i går.#De fleste verb får **-ed** i fortid.
We [watched|watch|watches] a film last Friday.#Vi så en film forrige fredag.#De fleste verb får **-ed** i fortid.
She [helped|help|helps] her brother yesterday.#Hun hjalp broren sin i går.#De fleste verb får **-ed** i fortid.
Dad [cooked|cook|cooks] dinner last night.#Pappa lagde middag i går kveld.#De fleste verb får **-ed** i fortid.
We [danced|danceed|dance] all evening yesterday.#Vi danset hele kvelden i går.#Ordet slutter på **e** fra før, så vi setter bare til **-d**.
I [went|goed|go] to Bergen last summer.#Jeg dro til Bergen i fjor sommer.#{en:Go} er uregelmessig: {en:went}.
She [had|haved|has] a cold last week.#Hun var forkjølet forrige uke.#{en:Have} og {en:has} blir {en:had}.
We [saw|seed|see] a moose yesterday!#Vi så en elg i går!#{en:See} er uregelmessig: {en:saw}.
He [ate|eated|eat] three buns this morning.#Han spiste tre boller i dag tidlig.#{en:Eat} er uregelmessig: {en:ate}.
I [found|finded|find] a coin on the beach yesterday.#Jeg fant en mynt på stranda i går.#{en:Find} er uregelmessig: {en:found}.
The bus [stopped|stoped|stop] suddenly last time.#Bussen stoppet plutselig forrige gang.#Kort vokal gir dobbel konsonant: {en:stopped}.
They [came|comed|come] home late last night.#De kom hjem sent i går kveld.#{en:Come} er uregelmessig: {en:came}.
My sister [made|maked|makes] this bowl last year.#Søsteren min lagde denne skåla i fjor.#{en:Make} er uregelmessig: {en:made}.
The baby [cried|cryed|cries] all evening yesterday.#Babyen gråt hele kvelden i går.#**y** blir til **-ied** etter en konsonant.
We [ran|runned|run] to the bus this morning.#Vi løp til bussen i dag tidlig.#{en:Run} er uregelmessig: {en:ran}.
He [said|sayed|says] goodbye and left yesterday.#Han sa ha det og dro i går.#{en:Say} er uregelmessig: {en:said}.
I [bought|buyed|buy] a present for you last week.#Jeg kjøpte en gave til deg forrige uke.#{en:Buy} er uregelmessig: {en:bought}.
She [took|taked|takes] the train yesterday.#Hun tok toget i går.#{en:Take} er uregelmessig: {en:took}.
The dog [hid|hided|hides] my shoe last night.#Hunden gjemte skoen min i går kveld.#{en:Hide} er uregelmessig: {en:hid}.
Long ago a king [lived|live|living] in this castle.#For lenge siden bodde det en konge i dette slottet.#{en:Long ago} betyr «for lenge siden». Da er det fortid.
We [swam|swimmed|swim] in the sea last summer.#Vi svømte i havet i fjor sommer.#{en:Swim} er uregelmessig: {en:swam}.
I [thought|thinked|thoughts] it was Saturday yesterday!#Jeg trodde det var lørdag i går!#{en:Think} er uregelmessig: {en:thought}.
We [didn't|don't|weren't] see any whales yesterday.#Vi så ingen hvaler i går.#Når noe *ikke* skjedde, sier vi {en:didn't} og verbet uten **-ed**.
She [wasn't|weren't|isn't] at school last Tuesday.#Hun var ikke på skolen forrige tirsdag.#{en:Wasn't} er kort for {en:was not}.
Did you [have|had|has] fun at the party?#Hadde du det gøy på festen?#{en:Did} viser at det er fortid. Da skal verbet stå helt vanlig: {en:have}.`);
const VERBF = R("go#went#dro, gikk\nsee#saw#så\neat#ate#spiste\nhave#had#hadde\nmake#made#lagde\ncome#came#kom\nrun#ran#løp\nfind#found#fant\ntake#took#tok\nsay#said#sa\nget#got#fikk\ngive#gave#ga\nbuy#bought#kjøpte\nswim#swam#svømte\nsing#sang#sang\ndrink#drank#drakk\nwrite#wrote#skrev\ntell#told#fortalte\nplay#played#spilte\nwalk#walked#gikk\nhelp#helped#hjalp\njump#jumped#hoppet\ndance#danced#danset\ncry#cried#gråt\nstop#stopped#stoppet\nlaugh#laughed#lo\nopen#opened#åpnet\nvisit#visited#besøkte"), REG = x => /ed$/.test(x[1]);
const tidPar = r => { const l = r.trekk(VERBF, 5); return { type: "par", sp: "Finn verbet i fortid.", par: l.map(x => [x[0], x[1]]), sprak: "en", hint: "Begynn med dem som slutter på **-ed**. Se så etter samme første bokstav.", losning: l.map(x => `${en(x[0])} → ${en(x[1])} (${x[2]})`).join("\n") }; };
const tidSorter = r => { const a = r.trekk(R("yesterday#i går\nlast week#forrige uke\ntwo days ago#for to dager siden\nlast night#i går kveld\nlong ago#for lenge siden\nin 2015#i 2015"), 3), b = r.trekk(R("now#nå\ntoday#i dag\nright now#akkurat nå\nat the moment#for øyeblikket\nthis minute#i dette øyeblikk"), 3); return { type: "sorter", sp: "Er det nå, eller er det fortid?", kurver: ["Fortid", "Nå"], ting: r.bland([...a.map(x => [x[0], 0]), ...b.map(x => [x[0], 1])]), sprak: "en", hint: "{en:Last} betyr «forrige», og {en:ago} betyr «for … siden».", losning: [...a, ...b].map(x => `${en(x[0])} = ${x[1]}`).join(", ") + "." }; };
const tidSkriv = r => { const x = r.av(VERBF); return { type: "tekst", sp: `Skriv ${en(x[0])} i fortid.`, svar: x[1] === "got" ? ["got"] : x[1], sprak: "en", hint: REG(x) ? "Dette verbet får **-ed**. Pass på stavemåten." : `Dette verbet er uregelmessig. På norsk: «${x[2]}». Det begynner på **${x[1][0]}**.`, losning: `${en(x[0])} → ${en(x[1])} (${x[2]}). For eksempel: {en:Yesterday I ${x[1]} …}` }; };
const tidReg = r => { const l = r.bland([...r.trekk(VERBF.filter(REG), 3).map(x => [x[0], 0]), ...r.trekk(VERBF.filter(x => !REG(x)), 3).map(x => [x[0], 1])]); return { type: "sorter", sp: "Får verbet **-ed** i fortid, eller er det uregelmessig?", kurver: ["får **-ed**", "uregelmessig"], ting: l, sprak: "en", hint: "Prøv å si {en:Yesterday I …} foran hvert ord.", losning: l.map(([q]) => { const x = VERBF.find(y => y[0] === q); return `${en(x[0])} → ${en(x[1])}`; }).join(", ") + "." }; };
const tidTekst = r => { const x = r.av(R(`Yesterday I [went|go] to the beach. I [found|find] a shell and [took|take] it home.#I går dro jeg til stranda. Jeg fant et skjell og tok det med hjem.
Last night we [saw|see] a fox. It [was|is] in our garden, and it [ate|eats] an apple.#I går kveld så vi en rev. Den var i hagen vår, og den spiste et eple.
Long ago a dragon [lived|lives] in a cave. Every night it [flew|flies] over the village.#For lenge siden bodde det en drage i ei hule. Hver natt fløy den over landsbyen.
Last summer Ivy [learned|learns] to swim. She [was|is] very proud!#I fjor sommer lærte Ivy å svømme. Hun var veldig stolt!
On Saturday we [baked|bake] buns. Dad [forgot|forgets] the sugar, and they [tasted|taste] awful!#På lørdag bakte vi boller. Pappa glemte sukkeret, og de smakte forferdelig!
Two days ago my tooth [fell|falls] out. I [put|puts] it in a box.#For to dager siden falt tanna mi ut. Jeg la den i en boks.
Yesterday it [rained|rains], so we [stayed|stay] at home and [played|play] cards.#I går regnet det, så vi ble hjemme og spilte kort.
Last week Sam [lost|loses] his cap. Ella [found|finds] it on the bus.#Forrige uke mistet Sam lua si. Ella fant den på bussen.`)); return { type: "fyll", sp: `Gjør historien ferdig i fortid.\n«${x[1]}»`, tekst: x[0], sprak: "en", hint: "Alt har alt skjedd. Velg fortid i alle hullene.", losning: en(hel(x[0])) }; };
ferdighet({
  id: "e4-fortid", fag: "engelsk", trinn: 4, kap: SE, navn: "I går", ikon: "⏪", om: "Fortell om det som har skjedd: was, played og went.",
  forklar: () => [
    { t: "Når noe *har skjedd*, bruker vi fortid. {en:Yesterday} betyr «i går», {en:last week} er «forrige uke», og {en:ago} er «for … siden».", f: F.tabell([["Nå", "Fortid"], [en("I am"), en("I was")], [en("you are"), en("you were")], [en("he is"), en("he was")], [en("we are"), en("we were")]]) },
    { t: "De fleste verb får **-ed**: {en:play} blir {en:played}. Det ligner på norsk: hopp**et**, dans**et**.", f: kort([["♟️", ["play"]], "→", ["♟️", ["play", ["ed", "rod"]]]]) },
    { t: "Noen vanlige verb er **uregelmessige**. Det er de på norsk også: gå – gikk, spise – spiste. Dem må du lære én for én.", f: F.tabell([["Nå", "Fortid"], [en("go"), en("went")], [en("see"), en("saw")], [en("eat"), en("ate")], [en("have"), en("had")]]) },
    { t: "En vanlig feil er å sette **-ed** på de uregelmessige verbene. Engelske barn gjør også den feilen når de er små!", f: rett("I goed to the park.", "I went to the park.") },
    { t: "Vil du si at noe *ikke* skjedde, bruker du {en:didn't}. Da står verbet helt vanlig: {en:I didn't see it.}", f: setn(["I ", ["didn't", "rod"], " see it."], 32) }
  ],
  oppgave: (n, r) => setOppg(FORT, n, r, { sp: "Hvilken form er riktig?", hint: "Når skjedde det? Let etter et tidsord, for eksempel {en:yesterday} eller {en:last}.", p: .35, bred: .55, egne: { 1: [tidSorter], 2: [tidPar, tidSorter], 3: [tidPar, tidReg], 4: [tidSkriv, tidTekst, tidReg], 5: [tidTekst, tidSkriv] } }),
  rask: r => { const x = r.av(VERBF); return { q: `${x[0]} → i går`, svar: x[1], feil: [...new Set([x[0], REG(x) ? x[0] + "ing" : x[0] + (/e$/.test(x[0]) ? "d" : "ed"), r.av(VERBF.filter(y => y !== x))[1]])].filter(y => y !== x[1]), sprak: "en" }; }
});

/* ---------- Eiendomsord og genitiv ---------- */
const EIE = R(`This is [my|me|I] bag.#Dette er sekken min.#{en:My} betyr «min, mi, mitt» og «mine».
Is this [your|you|yours] pencil?#Er dette blyanten din?#{en:Your} betyr «din, di, ditt» og «dine».
Tom loves [his|her|he] rabbit.#Tom elsker kaninen sin.#Det er Tom som eier kaninen. Da er det {en:his}.
Mia can't find [her|his|she] phone.#Mia finner ikke telefonen sin.#Det er Mia som eier telefonen. Da er det {en:her}.
We love [our|us|we] new school.#Vi elsker den nye skolen vår.#{en:Our} betyr «vår, vårt» og «våre».
They ride [their|they|there] bikes to school.#De sykler til skolen på syklene sine.#{en:Their} betyr «deres» eller «sine» om flere.
The cat washes [its|it's|it] tail.#Katten vasker halen sin.#Om et dyr vi ikke kjenner, sier vi {en:its}, uten apostrof.
My grandma lives with [her|his|she] sister.#Bestemor bor sammen med søsteren sin.#Det er bestemors søster: {en:her}.
Is that [Amir's|Amirs|Amir] jacket?#Er det jakka til Amir?#Når noe tilhører noen, setter vi **'s** bak navnet.
Where is [Ella's|Ellas|Ella] dog?#Hvor er hunden til Ella?#På engelsk må apostrofen være med: **'s**.
Leo and Ivy lost [their|his|her] tickets.#Leo og Ivy mistet billettene sine.#Leo og Ivy er to. Da er det {en:their}.
My brother broke [his|her|him] arm.#Broren min brakk armen.#Det er brorens arm: {en:his}.
Put [your|you're|you] shoes on!#Ta på deg skoene dine!#{en:You're} er kort for {en:you are}. Her trenger vi {en:your}.
Mrs Hill parks [her|she|its] car outside.#Fru Hill parkerer bilen sin utenfor.#{en:Mrs} brukes om en kvinne: {en:her}.
Can we borrow [your|yours|you] ladder?#Kan vi låne stigen deres?#Foran en ting bruker vi {en:your}.
My [dad's|dads|dad] car is green.#Bilen til pappa er grønn.#Bilen tilhører pappa: {en:dad's}.
The dog is wagging [its|it's|it] tail.#Hunden logrer med halen.#{en:It's} er kort for {en:it is}. Her trenger vi {en:its}.
[Our|Are|Us] teacher plays the banjo.#Læreren vår spiller banjo.#{en:Our} betyr «vår». {en:Are} er et verb.
[Their|They're|There] house has a red roof.#Huset deres har rødt tak.#{en:They're} er kort for {en:they are}. Her trenger vi {en:their}.
This is my [sister's|sisters|sister] room.#Dette er rommet til søsteren min.#Rommet tilhører søsteren: {en:sister's}.
This pen is [mine|my|me].#Denne pennen er min.#Når det ikke står en ting etter, sier vi {en:mine}.
That bike is not [yours|your|you]!#Den sykkelen er ikke din!#Når det ikke står en ting etter, sier vi {en:yours}.
The red scarf is [hers|her|she].#Det røde skjerfet er hennes.#Når det ikke står en ting etter, sier vi {en:hers}.
[It's|Its|It] cold, and the bird fluffs up its feathers.#Det er kaldt, og fuglen bruser med fjærene.#{en:It's} betyr «det er».
The last piece of cake is [ours|our|us]!#Det siste kakestykket er vårt!#Når det ikke står en ting etter, sier vi {en:ours}.
[You're|Your|Yours] standing on your scarf.#Du står på skjerfet ditt.#{en:You're} er kort for {en:you are}.`);
const EIP = R("I#my#min\nyou#your#din\nhe#his#hans\nshe#her#hennes\nit#its#dens\nwe#our#vår\nthey#their#deres"), eiPar = r => { const l = r.trekk(EIP, 4); return { type: "par", sp: "Hvilke ord hører sammen?", par: l.map(x => [x[0], x[1]]), sprak: "en", hint: "{en:I have a cat. It is my cat.}", losning: l.map(x => `${en(x[0])} → ${en(x[1])} (${x[2]})`).join(", ") + "." }; };
const eiSkap = k => r => { const T0 = R("⚽#ball#ballen\n🎸#guitar#gitaren\n☂️#umbrella#paraplyen\n🎒#bag#sekken\n🧢#cap#lua\n🚲#bike#sykkelen\n🔑#key#nøkkelen\n📖#book#boka"), t = r.trekk(T0, 3), nv = r.trekk(NAVN, 3), f = F.tabell(nv.map((a, i) => [a, t[i][0]])), i = r.hel(0, 2); return k < 4 ? { type: "valg", sp: en(`Whose ${t[i][1]} is it?`), fig: f, svar: `It's ${nv[i]}'s ${t[i][1]}.`, feil: [`It's ${nv[(i + 1) % 3]}'s ${t[i][1]}.`, `It's ${nv[(i + 2) % 3]}'s ${t[i][1]}.`, `It's ${nv[i]} ${t[i][1]}.`], sprak: "en", hint: "{en:Whose} betyr «hvem sin». Finn tingen i tabellen.", losning: `${stor1(t[i][2])} tilhører ${nv[i]}: ${en(`It's ${nv[i]}'s ${t[i][1]}.`)}` } : { type: "tekst", sp: `Hvem eier ${t[i][2]}? Skriv ferdig: ${en("It's … " + t[i][1] + ".")}`, fig: f, svar: [`It's ${nv[i]}'s ${t[i][1]}.`, `It is ${nv[i]}'s ${t[i][1]}.`, `${nv[i]}'s`, `${nv[i]}'s ${t[i][1]}`], sprak: "en", hint: "Skriv navnet, en apostrof og en s.", losning: en(`It's ${nv[i]}'s ${t[i][1]}.`) }; };
const eiKort = r => { const x = r.av(R(`its#it's#The bird hurt [its|it's] wing.#Fuglen skadet vingen sin.
its#it's#[It's|Its] a beautiful day!#Det er en vakker dag!
your#you're#[You're|Your] my best friend.#Du er bestevennen min.
your#you're#I like [your|you're] new haircut.#Jeg liker den nye frisyren din.
their#they're#[They're|Their] playing upstairs.#De leker oppe.
their#they're#Have you seen [their|they're] tree house?#Har du sett trehytta deres?
its#it's#I think [it's|its] broken.#Jeg tror den er ødelagt.
your#you're#Tell me when [you're|your] ready.#Si fra når du er klar.
their#they're#[Their|They're] cat had kittens.#Katten deres fikk kattunger.`)); return { type: "fyll", sp: `Apostrof eller ikke? «${x[3]}»`, tekst: x[2], sprak: "en", hint: `${en(stor1(x[1]))} er kort for to ord. Prøv å si begge ordene i setningen.`, losning: `${en(hel(x[2]))} ${en(stor1(x[1]))} er en kortform, og ${en(x[0])} forteller hvem som eier noe.` }; };
ferdighet({
  id: "e4-eie", fag: "engelsk", trinn: 4, kap: SE, navn: "Min, din og vår", ikon: "🎒", om: "Hvem eier hva? my, your, his, her, our, their og 's.",
  forklar: () => [
    { t: "Hvem sin er det? På engelsk står eierordet *foran* tingen: {en:my bag} er «sekken min».", f: F.tabell([["Hvem?", "Eier"], [en("I"), en("my")], [en("you"), en("your")], [en("he"), en("his")], [en("she"), en("her")], [en("we"), en("our")], [en("they"), en("their")]]) },
    { t: "Norsk har ordet «sin». Det har ikke engelsk! Du må tenke på *hvem som eier*: Tom → {en:his}, Mia → {en:her}.", f: kort([["👦", ["Tom: ", ["his", "bla"]]], ["👧", ["Mia: ", ["her", "rod"]]]], { s: 20 }) },
    { t: "Etter et navn setter vi en apostrof og en **s**: {en:Ella's dog} er hunden til Ella. På norsk trenger vi ikke apostrofen, men på engelsk *må* den være med.", f: rett("Ellas dog", "Ella's dog", 32) },
    { t: "En lumsk felle: {en:its} betyr «sin, dens», men {en:it's} er kort for {en:it is}.", f: F.tabell([[en("its tail"), "halen sin"], [en("it's cold"), "det er kaldt"]]) },
    { t: "Står det ingen ting etter, bytter ordet form: {en:This is my bag. It is mine.}", f: setn(["It is ", ["mine", "rod"], "!"], 36) }
  ],
  oppgave: (n, r) => setOppg(EIE, n, r, { vis: true, hint: "Hvem er det som eier noe her?", p: .35, bred: .6, egne: { 1: [eiPar, eiSkap(1)], 2: [eiPar, eiSkap(2)], 3: [eiSkap(3), eiKort], 4: [eiKort, eiSkap(4)], 5: [eiKort] } }),
  rask: r => { const x = r.av(EIP); return { q: `${x[0]} → … bag`, svar: x[1], feil: r.trekk(EIP.filter(y => y !== x), 3).map(y => y[1]), sprak: "en" }; }
});

/* ---------- Spørsmål og nektelse ---------- */
const SPOR = R(`[Do|Does|Are] you like fish?#Liker du fisk?#{en:You} får {en:do} i spørsmål.
[Does|Do|Is] she play the piano?#Spiller hun piano?#{en:He, she} og {en:it} får {en:does}.
I [don't|doesn't|not] like rain.#Jeg liker ikke regn.#{en:I} får {en:don't} når vi sier nei.
He [doesn't|don't|not] eat meat.#Han spiser ikke kjøtt.#{en:He} får {en:doesn't}.
[Do|Does|Is] they live here?#Bor de her?#{en:They} får {en:do}.
[Are|Do|Is] you hungry?#Er du sulten?#«Er» blir {en:are} med {en:you}. Da trenger vi ikke {en:do}.
[Is|Does|Do] he your brother?#Er han broren din?#«Er» blir {en:is} med {en:he}.
We [don't|doesn't|aren't] have a dog.#Vi har ikke hund.#{en:We} får {en:don't}.
[Can|Is|Are] you swim?#Kan du svømme?#«Kan» er {en:can}. Det trenger ingen hjelp av {en:do}.
[Does|Do|Is] your cat like milk?#Liker katten din melk?#{en:Your cat} er det samme som {en:it}: {en:does}.
Does he [live|lives|living] in Oslo?#Bor han i Oslo?#{en:Does} har alt tatt **s**-en. Da står verbet uten **-s**.
She doesn't [speak|speaks|speaking] French.#Hun snakker ikke fransk.#{en:Doesn't} har alt tatt **s**-en.
Where [do|does|are] you live?#Hvor bor du?#Spørreordet først, så {en:do}, så {en:you}.
What [does|do|is] it mean?#Hva betyr det?#{en:It} får {en:does}.
When [does|do|is] the film start?#Når begynner filmen?#{en:The film} er det samme som {en:it}: {en:does}.
They [don't|doesn't|aren't] know the way.#De kan ikke veien.#{en:They} får {en:don't}.
Why [are|do|is] you laughing?#Hvorfor ler du?#Verbet har **-ing**, så her trenger vi {en:are}.
My brother [doesn't|don't|isn't] want any soup.#Broren min vil ikke ha suppe.#{en:My brother} er det samme som {en:he}: {en:doesn't}.
How [do|does|are] you spell that?#Hvordan staver du det?#Spørreordet først, så {en:do}, så {en:you}.
Does the shop [open|opens|opening] at nine?#Åpner butikken klokka ni?#{en:Does} har alt tatt **s**-en.
[Did|Do|Was] you see the rainbow yesterday?#Så du regnbuen i går?#{en:Yesterday} er fortid. Da spør vi med {en:did}.
[Were|Was|Did] you at home last night?#Var du hjemme i går kveld?#«Var» blir {en:were} med {en:you}.
Which one [do|does|is] they want?#Hvilken vil de ha?#{en:They} får {en:do}.
How much [does|do|is] it cost?#Hvor mye koster det?#{en:It} får {en:does}, og verbet {en:cost} står uten **-s**.
Doesn't she [have|has|had] a key?#Har hun ikke nøkkel?#{en:Doesn't} har alt tatt **s**-en, så {en:has} blir {en:have}.
Why didn't you [call|called|calls] me?#Hvorfor ringte du meg ikke?#{en:Didn't} viser fortid. Da står verbet helt vanlig.`);
const LAGSP = R(`She likes tea.#Does she like tea?#Liker hun te?
You play tennis.#Do you play tennis?#Spiller du tennis?
They live here.#Do they live here?#Bor de her?
He is tired.#Is he tired?#Er han trøtt?
You are ready.#Are you ready?#Er du klar?
We can go now.#Can we go now?#Kan vi gå nå?
Tom needs a pen.#Does Tom need a pen?#Trenger Tom en penn?
The dog wants a bone.#Does the dog want a bone?#Vil hunden ha et bein?
It is raining.#Is it raining?#Regner det?
They were late.#Were they late?#Kom de for sent?
Mia speaks Spanish.#Does Mia speak Spanish?#Snakker Mia spansk?
You know the answer.#Do you know the answer?#Vet du svaret?`), nektSp = (s, j) => { const m = s.match(/^(She|He|Tom|Mia|The dog) (likes|needs|wants|speaks) (.*)$/); if (j) return m ? `${m[1]} doesn't ${{ likes: "like", needs: "need", wants: "want", speaks: "speak" }[m[2]]} ${m[3]}` : s.replace(/ (is|are|were|can) /, (_, v) => ` ${v === "can" ? "can't" : v + "n't"} `).replace(/^(You|They) (play|live|know) /, "$1 don't $2 "); return s; };
const spLag = r => { const x = r.av(LAGSP), b = x[1].split(" "), galt = /^Do(es)? /.test(x[1]) ? [x[1].replace(/^Do(es)? (the dog|\w+) (\w+)/, (_, e, h, v) => `${stor1({ like: "likes", need: "needs", want: "wants", speak: "speaks" }[v] && e ? { like: "likes", need: "needs", want: "wants", speak: "speaks" }[v] : v)} ${h}`), /^Does/.test(x[1]) ? x[1].replace("Does", "Do") : x[1].replace("Do", "Does"), /^Does/.test(x[1]) ? x[1].replace("Does", "Is") : x[1].replace("Do", "Are")] : [x[0].replace(".", "?").replace(/^/, "Do ").replace(/Do ([A-Z])/, (_, c) => "Do " + c.toLowerCase()), "Does " + x[1][0].toLowerCase() + x[1].slice(1), x[1].replace(/^(Is|Are|Can|Were)/, m => ({ Is: "Are", Are: "Is", Can: "Do", Were: "Was" })[m])]; return { type: "valg", sp: `Lag et spørsmål av ${en(x[0])}`, svar: x[1], feil: galt.filter((y, i, l) => y !== x[1] && l.indexOf(y) === i), sprak: "en", hint: "Er det {en:am, is, are, was, were} eller {en:can} i setningen? Da bytter ordene plass. Ellers trenger du {en:do} eller {en:does}.", losning: `${en(x[1])} betyr «${x[2]}»` }; };
const spSkriv = r => { const x = r.av(LAGSP); return r.sjanse(.5) ? { type: "tekst", sp: `Gjør setningen til et spørsmål: ${en(x[0])}`, svar: [x[1]], sprak: "en", hint: `Spørsmålet begynner med ${en(x[1].split(" ")[0])}.`, losning: `${en(x[1])} betyr «${x[2]}»` } : { type: "tekst", sp: `Legg til «ikke» i setningen: ${en(x[0])}`, svar: [...new Set([nektSp(x[0], true), nektSp(x[0], true).replace("n't", " not").replace("ca not", "cannot"), ...(/ (is|are)n't/.test(nektSp(x[0], true)) ? [nektSp(x[0], true).replace(" isn't", "'s not").replace(" aren't", "'re not")] : [])].flatMap(former))], sprak: "en", hint: /(is|are|were|can) /.test(x[0]) ? "Sett {en:not} rett etter verbet, eller trekk dem sammen: {en:isn't, aren't, weren't, can't}." : "Bruk {en:don't} eller {en:doesn't}. Husk at verbet skal stå uten **-s**.", losning: en(nektSp(x[0], true)) }; };
const spSvar = r => { const x = r.av(R(`Do you like snow?#Yes, I do.#Yes, I am.|Yes, I does.|Yes, I can.#do
Does he live in York?#No, he doesn't.#No, he isn't.|No, he don't.|No, he can't.#does
Are you cold?#Yes, I am.#Yes, I do.|Yes, I are.|Yes, I can.#are
Can she skate?#Yes, she can.#Yes, she is.|Yes, she does.|Yes, she cans.#can
Is it your turn?#No, it isn't.#No, it doesn't.|No, it don't.|No, it aren't.#is
Do they have a boat?#Yes, they do.#Yes, they are.|Yes, they does.|Yes, they has.#do
Does Mia play golf?#Yes, she does.#Yes, she do.|Yes, she is.|Yes, she plays golfs.#does
Were you at the match?#Yes, I was.#Yes, I did.|Yes, I were.|Yes, I am.#were
Did you sleep well?#Yes, I did.#Yes, I do.|Yes, I was.|Yes, I sleep.#did`)); return { type: "valg", sp: "Hvilket kort svar passer?", fig: F.chat([[r.av(["Ben", "Zara", "Lily"]), en(x[0])], ["You", "…"]]), svar: x[1], feil: L(x[2]), sprak: "en", hint: "Svaret bruker *samme hjelpeord* som spørsmålet begynner med.", losning: `Spørsmålet begynner med ${en(stor1(x[3]))}, så svaret er ${en(x[1])}` }; };
ferdighet({
  id: "e4-sporsmal", fag: "engelsk", trinn: 4, kap: SE, navn: "Spør og si nei", ikon: "❔", om: "Do you …? Does she …? I don't … Slik lager du spørsmål og nektelser.",
  forklar: () => [
    { t: "På norsk bytter vi bare om på ordene: «Liker du fisk?» Det går *ikke* på engelsk!", f: rett("Like you fish?", "Do you like fish?") },
    { t: "Engelsk trenger et *hjelpeord* først: {en:Do} eller {en:Does}. Det betyr ingenting på norsk, men det forteller at nå kommer det et spørsmål.", f: F.brikker(["Do", "you", "like", "fish?"], { farger: ["rod", "graa", "graa", "graa"] }) },
    { t: "Med {en:he, she} og {en:it} blir det {en:does}. Hjelpeordet tar **s**-en, så verbet står uten: {en:Does she like fish?}", f: setn([["Does", "rod"], " she like fish?"], 32) },
    { t: "Vil du si nei, bruker du {en:don't} eller {en:doesn't}: {en:I don't like fish. He doesn't like fish.}", f: F.tabell([["Hvem?", "ikke"], [en("I, you, we, they"), en("don't")], [en("he, she, it"), en("doesn't")]]) },
    { t: "Er det {en:am, is, are} eller {en:can} i setningen? Da er det som på norsk, og du bytter bare om: {en:Are you happy? Can you swim?}", f: chat([["Ben", "Can you swim?"], ["Aisha", "Yes, I can. Are you coming?"]]) }
  ],
  oppgave: (n, r) => setOppg(SPOR, n, r, { hint: "Hvem handler det om? {en:He, she} og {en:it} får {en:does}. De andre får {en:do}.", p: .35, bred: .6, egne: { 1: [spSvar], 2: [spSvar, spLag], 3: [spLag, spSvar], 4: [spLag, spSkriv], 5: [spSkriv] } }),
  rask: r => { const x = r.av(R("you like …?#Do\nshe like …?#Does\nthey live …?#Do\nhe play …?#Does\nyour dog want …?#Does\nwe need …?#Do\nyou hungry?#Are\nhe tired?#Is\nI late?#Am\nit cold?#Is\nTom know …?#Does\nyour friends know …?#Do\nthey happy?#Are")); return { q: "… " + x[0], svar: x[1], feil: r.trekk(["Do", "Does", "Are", "Is"].filter(y => y !== x[1]), 3), sprak: "en" }; }
});

/* ============================================================
   FINN UT OG FORSTÅ
   ============================================================ */
/* ---------- Ordboka ---------- */
// Ordlister i alfabetisk rekkefølge, fra lett til vanskelig
const ABC1 = R("apple#dog#house#moon#tree\nball#cat#fish#lion#sun\negg#game#king#nose#rain\nbird#duck#horse#milk#wolf\narm#car#flower#island#queen\nbed#egg#jam#river#water\ncake#door#garden#pig#snow\nant#boat#girl#orange#zoo\nday#friend#hat#lake#story\nboy#green#kite#music#train"),
  ABC2 = R("bag#car#dog#egg#fox#goat\nhat#ice#jam#key#leg#map\nlamp#mouse#nest#orange#pen#queen\nrain#sock#tent#umbrella#van#window\ncow#day#elbow#farm#girl#hand\npig#queen#ring#ship#toy#uncle\njuice#king#lemon#milk#night#onion"),
  ABC3 = R("bag#bed#big#box#bus\ncat#cheese#city#clock#cold#cup\nsad#sea#ship#sky#snow#spoon#star\ntable#tea#think#time#toy#tree\nface#feet#fish#flower#food#frog#fun\nmap#meat#milk#moon#mum\nhand#head#hill#hot#hungry\npage#pen#pig#plane#potato#present\nwall#week#window#word#write"),
  ABC4 = R("star#step#stick#stone#study\nshadow#sheep#ship#shoe#shut\ncabin#cake#call#car#cat\ntrain#tree#trip#trousers#true\nchair#cheese#child#chocolate#church\nwhale#wheel#white#whole#why\nbrain#bread#bridge#brown#brush\nthank#then#think#those#thumb\nclass#clever#climb#cloud#club\nflag#flea#flight#flower#flute"),
  ABC5 = R("stable#stage#stairs#stamp#star#station\ncard#care#carpet#carrot#carry\nplace#plain#plane#plant#plate#play\nshoe#shop#short#shout#show\nbeach#bean#bear#beat#beautiful\nhead#health#heart#heat#heavy\nwin#wind#window#wing#winter\nparent#park#parrot#part#party\nmoney#monkey#monster#month#monument");
const ABCL = [0, ABC1, ABC2, ABC3, ABC4, ABC5], abcHint = k => k < 3 ? "Si alfabetet stille for deg selv. Hvilken bokstav kommer først?" : k < 4 ? "Den første bokstaven er lik. Se på den **andre** bokstaven." : k < 5 ? "De to første bokstavene er like. Se på den **tredje**." : "Flere bokstaver er like. Se på den **første** som er ulik.";
const abcRekke = k => r => { const g = r.av(ABCL[k]), l = r.trekk(g, Math.min(g.length, k < 2 ? 4 : 5)).sort((a, b) => g.indexOf(a) - g.indexOf(b)); return { type: "rekke", sp: "Sett ordene i samme rekkefølge som i en ordbok.", svar: l, sprak: "en", hint: abcHint(k), losning: `${l.map(en).join(", ")}. ${abcHint(k).replace("Si alfabetet stille for deg selv. Hvilken bokstav kommer først?", "Den første bokstaven bestemmer.")}` }; };
// Et oppslag i ei bok, med de to ordene som står øverst på siden
const sideFig = (a, b) => { const W = 330, s = 24; return F.svg(W, 150, `<path d="M${W / 2} 22 Q${W * .3} 4 10 16 V136 Q${W * .3} 124 ${W / 2} 142 Z" fill="${FARGE.papir}" stroke="#1d1a2f" stroke-width="2.5"/><path d="M${W / 2} 22 Q${W * .7} 4 ${W - 10} 16 V136 Q${W * .7} 124 ${W / 2} 142 Z" fill="${FARGE.papir}" stroke="#1d1a2f" stroke-width="2.5"/>${F.tx(26, 48, a, { s, a: "start", f: "rod", v: 800 })}${F.tx(W - 26, 48, b, { s, a: "end", f: "rod", v: 800 })}${[66, 82, 98, 114].map(y => `<path d="M26 ${y} H${W / 2 - 18} M${W / 2 + 18} ${y} H${W - 26}" stroke="#b9b4a4" stroke-width="4" stroke-linecap="round"/>`).join("")}`, { maks: 360, alt: `Ei ordbok. Øverst står det ${a} og ${b}.` }); };
const abcSide = k => r => { const g = r.av(ABCL[k].filter(x => x.length > 4)), i = r.hel(0, g.length - 3), a = g[i], b = g[i + 2], ok = g[i + 1], andre = [...g.filter((_, j) => j < i || j > i + 2), ...(k < 3 ? [] : [])], f = r.trekk(andre, Math.min(3, andre.length)); return { type: "valg", sp: `I ordboka står det første og det siste ordet på siden øverst. Hvilket ord finner du på *denne* siden?`, fig: sideFig(a, b), svar: ok, feil: f, sprak: "en", hint: `Ordet må komme **etter** ${en(a)} og **før** ${en(b)}.`, losning: `Rekkefølgen er ${[a, ok, b].map(en).join(", ")}. ${f.length ? `${en(f[0])} kommer ${g.indexOf(f[0]) < i ? "før" : "etter"} denne siden.` : ""}` }; };
// ord i teksten # oppslagsord # feil # forklaring
const OPPSL = R(`dogs#dog#dogses|doggy#{en:Dogs} er flertall. I ordboka står entall.
boxes#box#boxe|boxs#Flertall med **-es**: Ta bort **-es**.
cities#city#citie|citys#{en:Cities} er flertall av {en:city}.
stories#story#storie|storey#{en:Stories} er flertall av {en:story}.
children#child#childs|childre#{en:Children} er flertall av {en:child}.
mice#mouse#mices|mous#{en:Mice} er flertall av {en:mouse}.
feet#foot#feets|fot#{en:Feet} er flertall av {en:foot}.
teeth#tooth#teeths|tooths#{en:Teeth} er flertall av {en:tooth}.
knives#knife#knive|knif#{en:Knives} er flertall av {en:knife}.
women#woman#womans|womens#{en:Women} er flertall av {en:woman}.
running#run#runn|runs#Verbet er {en:run}. N-en er doblet fordi vokalen er kort.
making#make#mak|makes#Verbet er {en:make}. Den stumme e-en forsvant foran **-ing**.
dancing#dance#danc|danceing#Verbet er {en:dance}. Den stumme e-en forsvant foran **-ing**.
swimming#swim#swimm|swims#Verbet er {en:swim}. M-en er doblet fordi vokalen er kort.
carries#carry#carrie|carrys#Etter {en:he, she} og {en:it} blir **y** til **-ies**.
watches#watch#watche|watchs#Ta bort **-es**.
goes#go#goe|gos#Ta bort **-es**.
stopped#stop#stopp|stoped#Ta bort **-ed** og den ekstra p-en.
cried#cry#crie|cryed#**y** ble til **i** foran **-ed**.
went#go#wents|gone#{en:Went} er fortid av {en:go}.
bought#buy#boughts|buyed#{en:Bought} er fortid av {en:buy}.
swam#swim#swams|swimmed#{en:Swam} er fortid av {en:swim}.
found#find#founds|finded#{en:Found} er fortid av {en:find}.
thought#think#thoughts|thinked#{en:Thought} er fortid av {en:think}.
bigger#big#bigg|bige#{en:Bigger} betyr «større». Oppslagsordet er «stor».
funnier#funny#funnie|funn#{en:Funnier} betyr «morsommere». Oppslagsordet er «morsom».
happiest#happy#happi|happier#{en:Happiest} betyr «gladest». Oppslagsordet er «glad».
nicest#nice#nic|nicer#{en:Nicest} betyr «finest». Oppslagsordet er «fin».`);
const oppsl = k => r => { const x = r.av(k < 4 ? OPPSL.slice(0, 18) : OPPSL); return k < 4 || r.sjanse(.35) ? { type: "valg", sp: `I ei bok står ordet ${en(x[0])}. Hvilket ord må du slå opp i ordboka?`, svar: x[1], feil: L(x[2]), sprak: "en", hint: "I ordboka står ordet i den enkleste formen: *én* ting, eller verbet uten endelse.", losning: `Slå opp ${en(x[1])}. ${x[3]}` } : { type: "tekst", sp: `I ei bok står ordet ${en(x[0])}. Skriv ordet du må slå opp i ordboka.`, svar: x[1], sprak: "en", hint: "Skriv den enkleste formen: *én* ting, eller verbet uten endelse.", losning: `Slå opp ${en(x[1])}. ${x[3]}` }; };
// ord # betydninger «klasse: norsk» # setning som passer til hver betydning
const BETY = R(`bat#n.: flaggermus|n.: balltre#The bat sleeps upside down in a cave.|He hit the ball with the bat.
letter#n.: bokstav|n.: brev#There are 26 letters in the English alphabet.|I got a letter from Grandma. She wrote it by hand.
ring#n.: ring, smykke|v.: ringe#She has a gold ring on her finger.|The phones ring all day in this office.
wave#n.: bølge|v.: vinke#A big wave hit our boat.|Wave to Grandad! The train is leaving.
watch#n.: armbåndsur|v.: se på#My watch says ten past four.|We watch a film every Friday.
fly#n.: flue|v.: fly, flyge#There is a fly in my soup!|Penguins can't fly.
park#n.: park|v.: parkere#We played football in the park.|You can't park your car here.
bark#n.: bark på et tre|v.: bjeffe#The bark of the old oak is brown and rough.|Our dogs bark when someone is at the door.
kind#adj.: snill|n.: slag, type#The nurse was very kind to me.|What kind of ice cream do you want?
nail#n.: negl|n.: spiker#She painted every nail on her left hand.|Hit the nail with the hammer.
match#n.: kamp|n.: fyrstikk|v.: passe sammen#Our team won the match 3–1.|Dad lit the candle with a match.|Your socks don't match! One is blue, and one is red.
light#n.: lys|adj.: lett#Turn off the light and go to sleep.|This bag is so light that a baby could carry it.
right#adj.: riktig|n.: høyre side#Well done! That's the right answer.|Turn to the right after the bridge.
spring#n.: vår|n.: metallfjær#In spring the flowers come out.|The spring in my pen is broken.
trunk#n.: snabel|n.: trestamme#The elephant drinks with its trunk.|The trunk of this tree is two metres wide.
chest#n.: bryst|n.: kiste#The pirates' chest was full of gold.#
palm#n.: palme|n.: håndflate#A monkey sat at the top of the palm.|He held the ladybird in his palm.
row#n.: rad|v.: ro#We sat in the first row at the cinema.|Let's row the boat to the island.
pupil#n.: elev|n.: pupill#Every pupil in our class has a library card.|The pupil is the black part of your eye.
land#n.: land|v.: lande#After ten days at sea they saw land.|The planes land here every hour.
point#n.: poeng|v.: peke#You get one point for each right answer.|Point to the picture of the dog.
back#n.: rygg|adv.: tilbake#The cat jumped onto the horse's back.|I'll be back in five minutes.
can#v.: kan|n.: boks av metall#I can stand on my hands.|We need a can of tomatoes for the soup.
jam#n.: syltetøy|n.: kø av biler#I have strawberry jam on my bread.|We were stuck in a jam on the motorway for an hour.
cold#adj.: kald|n.: forkjølelse#Put on a hat. It's cold today.|I have a cold, and my nose is running.
star#n.: stjerne på himmelen|n.: kjendis#The brightest star in the night sky is called Sirius.|She became a film star when she was twelve.`).filter(x => x[2] && !x[3] && L(x[1]).length === L(x[2]).length);
const oppslag = (ord, l) => F.ark(l.map((x, i) => `${i + 1}) ${x}`).join("\n"), { tittel: ord });
const betyr2 = r => { const x = r.av(BETY), b = L(x[1]), s = L(x[2]), i = r.hel(0, b.length - 1), no = y => y.split(": ")[1]; return r.sjanse(.6) ? { type: "valg", sp: `${en(s[i])}\nHvilken betydning har ${en(x[0])} her?`, fig: oppslag(x[0], b), svar: stor1(no(b[i])), feil: b.filter((_, j) => j !== i).map(y => stor1(no(y))), hint: "Prøv hver betydning i setningen. Hvilken gir mening? {en:n.} er substantiv, og {en:v.} er verb.", losning: `Her betyr ${en(x[0])} «${no(b[i])}».` } : { type: "valg", sp: `I hvilken setning betyr ${en(x[0])} «${no(b[i])}»?`, fig: oppslag(x[0], b), svar: s[i], feil: s.filter((_, j) => j !== i), sprak: "en", hint: "Se for deg hver setning. Hva handler den om?", losning: s.map((y, j) => `${en(y)} → ${no(b[j])}`).join("\n") }; };
// setningen man vil skrive # det norske ordet # oppslag «engelsk = når» # riktig
const VELGO = R(`Kan du lære meg å jonglere?#lære#learn = lære noe selv|teach = lære bort til andre#teach
Jeg vil lære å svømme.#lære#learn = lære noe selv|teach = lære bort til andre#learn
Kan jeg få låne pennen din?#låne#borrow = låne av noen|lend = låne bort til noen#borrow
Jeg kan låne deg sykkelen min.#låne#borrow = låne av noen|lend = låne bort til noen#lend
Broren min er veldig høy.#høy#tall = om mennesker og trær|high = om fjell|loud = om lyd#tall
Musikken er for høy!#høy#tall = om mennesker og trær|high = om fjell|loud = om lyd#loud
Det er et høyt fjell bak skolen.#høy#tall = om mennesker og trær|high = om fjell|loud = om lyd#high
Hunden gnager på et bein.#bein#leg = kroppsdelen du går med|bone = knokkel#bone
Jeg har vondt i beinet etter løpeturen.#bein#leg = kroppsdelen du går med|bone = knokkel#leg
Vi tente et lys på kaka.#lys#light = lys fra ei lampe eller sola|candle = stearinlys#candle
Slå på lyset, er du snill!#lys#light = lys fra ei lampe eller sola|candle = stearinlys#light
Katten sitter på taket av huset.#tak#roof = taket utenpå et hus|ceiling = taket inne i et rom#roof
Det henger ei lampe i taket på rommet mitt.#tak#roof = taket utenpå et hus|ceiling = taket inne i et rom#ceiling
Klokka på veggen har stoppet.#klokke#clock = på veggen eller bordet|watch = på armen|bell = som ringer#clock
Skoleklokka ringer! Vi må inn.#klokke#clock = på veggen eller bordet|watch = på armen|bell = som ringer#bell
Jeg fikk ei klokke til å ha på armen.#klokke#clock = på veggen eller bordet|watch = på armen|bell = som ringer#watch
Vi satt i skyggen fordi sola var så varm.#skygge#shade = et sted uten sol|shadow = den mørke formen etter deg på bakken#shade
Skyggen min er lengre enn meg!#skygge#shade = et sted uten sol|shadow = den mørke formen etter deg på bakken#shadow
Jeg har mistet et kort fra kortstokken.#kort#card = spillkort, bursdagskort|short = ikke lang#card
Den skjorta er for kort.#kort#card = spillkort, bursdagskort|short = ikke lang#short
Vi tok et fly til Skottland.#fly#plane = tingen med vinger og motor|fly = det fugler gjør#plane
Ørner kan fly høyt.#fly#plane = tingen med vinger og motor|fly = det fugler gjør#fly
Jeg spiste ei skål med suppe.#skål#bowl = til mat|cheers = det man sier når man skåler#bowl`);
const velgO = r => { const x = r.av(VELGO), l = L(x[2]).map(y => y.split(" = ")), ok = l.find(y => y[0] === x[3]); return { type: "valg", sp: `Du vil skrive på engelsk: «${x[0]}» Hvilket ord velger du fra ordboka?`, fig: oppslag(x[1], l.map(y => `${en(y[0])}: ${y[1]}`)), svar: x[3], feil: l.filter(y => y !== ok).map(y => y[0]), sprak: "en", hint: "Les forklaringen bak hvert ord. Hvilken passer i setningen din?", losning: `Du trenger ${en(ok[0])}: ${ok[1]}.` }; };
const LURT = R(`Du finner ikke {en:mice} i ordboka. Hva er lurt å prøve?#Slå opp entall: {en:mouse}#Gi opp|Slå opp {en:mices}|Lese hele ordboka fra A til Å#I ordboka står ordene i entall.
Ordboka gir tre betydninger av et ord. Hva gjør du?#Leser alle og velger den som passer i setningen#Tar alltid den første|Tar alltid den lengste|Skriver alle tre ved siden av hverandre i setningen#Det er setningen din som bestemmer hvilken betydning som er riktig.
I ordboka står det {en:run (v.)}. Hva betyr {en:v.}?#At ordet er et verb#At ordet er veldig vanskelig|At ordet er vanlig|At ordet er en vits#{en:v.} er kort for {en:verb}.
I ordboka står det {en:cat (n.)}. Hva betyr {en:n.}?#At ordet er et substantiv#At ordet er nytt i engelsk|At ordet er norsk|At ordet er et verb#{en:n.} er kort for {en:noun}, altså substantiv.
Du leser ei bok på engelsk og møter et ukjent ord. Hva bør du gjøre *først*?#Se om du forstår det ut fra setningen#Legge bort boka|Slå opp alle ordene på siden, ett for ett|Begynne på nytt#Ofte kan du gjette riktig. Slå opp når du *må* ha det nøyaktig.
Et nettsted oversetter {en:I am hot} til «Jeg er het». Hva tenker du?#Oversettelsen ble rar, så jeg sjekker et sted til#Alt på nettet er riktig|Jeg må lære et nytt norsk ord|Engelsk går ikke an å oversette#Oversettere kan ta feil. Vi ville sagt «Jeg er varm».
Du vil høre hvordan et ord uttales. Hva er best?#Bruke en ordbok på nettet med lyd#Bruke ei gammel ordbok av papir|Uttale det som på norsk|Spørre katten#Mange ordbøker på nettet har en høyttaler du kan trykke på.
Du skal slå opp {en:knee}. Hvilken bokstav leter du under?#K#N|E|C#Den første bokstaven er stum når vi *sier* ordet, men i ordboka står det under **K**.
Du skal slå opp {en:phone}. Hvilken bokstav leter du under?#P#F|O|V#Det høres ut som en f, men ordet staves med **ph**.
Du skal slå opp {en:write}. Hvilken bokstav leter du under?#W#R|V|I#Den første bokstaven er stum når vi *sier* ordet, men i ordboka står det under **W**.`);
const lurt = r => { const x = r.av(LURT); return { type: "valg", sp: x[0], svar: x[1], feil: L(x[2]), hint: "Tenk på hvordan ei ordbok er bygd opp.", losning: x[3] }; };
ferdighet({
  id: "e4-ordbok", fag: "engelsk", trinn: 4, kap: SF, navn: "Ordboka", ikon: "📕", om: "Finn fram i ordboka, og velg den riktige betydningen.",
  forklar: () => [
    { t: "I ei ordbok står ordene i **alfabetisk rekkefølge**. {en:Cat} kommer før {en:dog}, fordi C kommer før D.", f: F.brikker(["ant", "bee", "cat", "dog"], { farger: ["rod", "bla", "gronn", "oransje"] }) },
    { t: "Hva om første bokstav er lik? Da ser du på den *neste*: {en:s**h**ip}, {en:s**k**y}, {en:s**n**ow}.".replace(/\*\*/g, ""), f: kort([["🚢", ["s", ["h", "rod"], "ip"]], ["🌌", ["s", ["k", "rod"], "y"]], ["❄️", ["s", ["n", "rod"], "ow"]]]) },
    { t: "Øverst på siden står ofte det første og det siste ordet på siden. Da ser du fort om du er på rett sted.", f: sideFig("cheese", "clock") },
    { t: "Ordboka har bare den *enkleste* formen. Leter du etter {en:children}, må du slå opp {en:child}. Leter du etter {en:running}, må du slå opp {en:run}.", f: kort([["🧒🧒", ["children"]], "→", ["🧒", [["child", "gronn"]]]]) },
    { t: "Mange ord har flere betydninger. Ikke ta bare den første! Prøv hver av dem i setningen din.", f: oppslag("bat", ["n.: flaggermus", "n.: balltre"]) },
    { t: "På nettet finnes det også ordbøker. De kan lese ordet høyt for deg. Nettsider som oversetter hele setninger, er nyttige, men de tar noen ganger feil.", f: em("💻🔊") }
  ],
  oppgave: (n, r) => r.av({ 1: [abcRekke(1), abcRekke(1), abcSide(1), lurt], 2: [abcRekke(2), abcSide(2), betyr2, lurt, abcRekke(3)], 3: [abcRekke(3), abcSide(3), oppsl(3), betyr2], 4: [abcRekke(4), abcSide(4), oppsl(4), velgO, betyr2], 5: [abcRekke(5), abcSide(5), oppsl(5), velgO, betyr2] }[n])(r)
});

/* ---------- Gjett ordet ut fra sammenhengen ---------- */
// tekst # ordet # betydning # feil # hva som røper det
const SMH = R(`The puppy is so tiny that it can sleep in my shoe.#tiny#bitte liten#veldig gammel|våt|sulten#En valp som får plass i en sko, må være veldig liten.
She was so thirsty that she drank three glasses of water.#thirsty#tørst#trøtt|rik|sint#Hun drakk tre glass vann. Da var hun tørst.
The bag was so heavy that I couldn't lift it.#lift#løfte#åpne|male|høre#Når noe er for tungt, klarer du ikke å løfte det.
The squirrel ran up the tree with a nut in its mouth.#squirrel#ekorn#slange|gris|frosk#Hvilket dyr løper opp i trær med nøtter i munnen?
The soup was too hot, so I blew on it.#blew#blåste#tråkket|sang|satt#Når suppa er for varm, blåser vi på den.
It was dark in the cellar, so we needed a torch.#torch#lommelykt#paraply|stige|ball#Når det er mørkt, trenger man noe som lyser.
The road was slippery because of the ice.#slippery#glatt#lang|varm|ny#Is gjør veien glatt.
Grandad snores so loudly that the windows shake!#snores#snorker#hvisker|leser|smiler#Hva lager så mye lyd når bestefar sover?
We were late, so we had to hurry.#hurry#skynde oss#vente|sove|betale#Når man er sen, må man skynde seg.
The shop is shut today. Come back tomorrow.#shut#stengt#åpen|ny|rød#Du må komme tilbake i morgen. Da er butikken stengt i dag.
Wipe your feet before you come in! The floor is clean.#wipe#tørk av#klipp|tell|glem#Gulvet er rent, så du må ha rene sko.
The kite flew high above the trees until the string broke.#kite#drage (leke i snor)#ørn|ballongkurv|gutt#Den flyr, og den er festet i en snor.
Ivy shared her sandwich, because Sam had forgotten his lunch.#shared#delte#mistet|gjemte|kastet#Sam hadde ingen mat, så Ivy delte med ham.
Don't whisper! I can't hear you.#whisper#hviske#rope|løpe|skrive#Når noen hvisker, er det vanskelig å høre dem.
Dad was exhausted after the long trip and went straight to bed.#exhausted#utslitt#sulten|uthvilt|flau#Han gikk rett til sengs, så han var veldig sliten.
The film was so dull that two people fell asleep.#dull#kjedelig#spennende|kort|skummel#Når folk sovner, er filmen kjedelig.
The bridge was so narrow that only one person could cross it at a time.#narrow#smal#bred|gammel|lav#Bare én om gangen fikk plass, så brua var smal.
I was furious when my brother ate my whole birthday cake.#furious#rasende#stolt|mett|lettet#Hvordan ville du følt deg hvis noen spiste hele kaka di?
The castle is ancient. It was built almost a thousand years ago.#ancient#eldgammel#splitter ny|liten|tom#Nesten tusen år! Da er det veldig gammelt.
The puddle was so deep that the water went over my boots.#puddle#vanndam#gjørmete sko|snøfonn|trapp#Noe med vann som du kan tråkke oppi med støvler.
The coat was too big last year, but now it fits perfectly.#fits#passer#koster|henger|sover#Jakka var for stor, men nå er den akkurat riktig.
Mind the step! You could trip and fall.#trip#snuble#synge|hoppe høyt|hvile#Du kan falle hvis du ikke ser trinnet.
I dropped the plate, and it smashed into a hundred pieces.#smashed#knuste#fløy|smeltet|trillet#Tallerkenen ble til hundre biter.
He is very stubborn. He never changes his mind.#stubborn#sta#snill|rask|redd#En som aldri ombestemmer seg, er sta.
The path was blocked by a fallen tree, so we had to turn around.#path#sti#båt|himmel|vegg#De gikk på den, og et tre lå over den.
The owl is awake at night and asleep during the day.#awake#våken#syk|svart|borte#{en:Awake} er det motsatte av {en:asleep}, altså «sover».
Don't waste water! Turn off the tap when you brush your teeth.#waste#sløse med#drikke|varme|spare på#Når vannet renner uten at du bruker det, sløser du.
The crowd cheered when the last runner finally crossed the line.#cheered#jublet#sovnet|gråt av sinne|gikk hjem#Folk var glade for at den siste også kom i mål.
The old house was abandoned. Nobody had lived there for years.#abandoned#forlatt#nymalt|fullt av folk|billig#Ingen hadde bodd der på mange år.
At dawn, when the sun came up, the birds began to sing.#dawn#daggry, soloppgang#midnatt|kveld|middagstid#Det står rett etterpå: da sola kom opp.
The stew was bland, so Mum added more salt and pepper.#bland#uten særlig smak#altfor salt|glovarm|brent#Mamma måtte ha i mer salt og pepper.
The twins are identical. Even their grandma can't tell them apart.#identical#helt like#helt ulike|veldig høye|sinte#Ikke engang bestemor ser forskjell på dem.
She glanced at the clock for just a second and ran on.#glanced#kikket raskt#stirret lenge|kastet noe|pekte sint#Det tok bare et sekund.
Camels can survive for many days without water.#survive#klare seg, overleve#drukne|svømme|fryse#Kameler lever videre selv om de ikke får vann.
The explorer was brave, but even she trembled when she heard the roar.#trembled#skalv#lo|sovnet|danset#Selv den modige ble redd. Hva gjør kroppen da?
It rarely snows here. I have seen snow only once in my life.#rarely#sjelden#ofte|alltid|snart#Snø bare én gang i livet: Da er det sjelden.
The task seemed impossible at first, but together we managed it.#managed#klarte#glemte|ødela|gjemte#{en:But} snur meningen: Det så umulig ut, *men* de klarte det.
He tried to be polite, so he said the cake was delicious and hid it in his napkin.#polite#høflig#frekk|ærlig|sulten#Han likte ikke kaka, men sa noe hyggelig.
The bread was a week old and so stale that I couldn't bite it.#stale#tørt og hardt#ferskt og mykt|søtt|varmt#Brødet var en uke gammelt og umulig å bite i.
I meant to call you, but it slipped my mind.#slipped my mind#gikk i glemmeboka#falt på gulvet|gjorde vondt|ble for dyrt#Den som snakker, *ville* ringe, *men* gjorde det ikke, for det ble glemt.`);
const smh = k => r => { const x = r.av(vindu(SMH, k, .38)); return { type: "valg", sp: `Hva betyr ordet ${en(x[1])} her?`.replace("ordet", / /.test(x[1]) ? "uttrykket" : "ordet"), fig: F.ark(en(x[0])), svar: stor1(x[2]), feil: L(x[3]).map(stor1), hint: "Se på ordene *rundt*. Hva handler setningen om?", losning: `${x[4]} ${en(stor1(x[1]))} betyr «${x[2]}».` }; };
// Tulleord: setning # tulleord # det ekte ordet # feil # norsk
const TULL = R(`It's raining! Don't forget your blimby.#blimby#umbrella#pillow|piano|fish#paraply
I brushed my zoogs before I went to bed.#zoogs#teeth#books|windows|trees#tenner
The flombit says meow and drinks milk.#flombit#cat#dog|cow|baby#katt
We slept in a glonka in the forest. It almost blew away in the wind!#glonka#tent#car|cave|lake#telt
Can you cut the bread with this snirp?#snirp#knife#spoon|cup|plate#kniv
My zumble has two wheels and a bell.#zumble#bike#boat|horse|car#sykkel
I'm so flimpy! Can I have a sandwich?#flimpy#hungry#tired|cold|late#sulten
Turn on the wibber, please. It's too dark in here.#wibber#light#radio|water|oven#lys
She wears a tolfy on her head when it is cold.#tolfy#hat#boot|scarf|sock#lue
He opened the door with a small tronk.#tronk#key#egg|flower|shoe#nøkkel
Let's build a snibbit out of snow. It needs a carrot for the nose!#snibbit#snowman#castle|boat|bridge#snømann
The drum was so zorpy that I put my hands over my ears.#zorpy#loud#quiet|small|green#høylytt
We climbed up the crikle to get the apples.#crikle#ladder#river|bed|road#stige
I sent a wozzet to my friend, but I forgot the stamp.#wozzet#letter#message|cat|song#brev
The bimble sat in her nest and looked after her eggs.#bimble#bird#fish|horse|mouse#fugl
At night you can see thousands of plims in the sky.#plims#stars#clouds|planes|birds#stjerner
The baby gorped all night, so nobody could sleep.#gorped#cried#smiled|slept|ate#gråt
Put the milk back in the frobble, or it will go bad.#frobble#fridge#oven|cupboard|bath#kjøleskap
I dropped my ice cream in the sand. I was so splonky!#splonky#sad#happy|proud|early#lei seg
He runs faster than everyone else. He always drabs the race.#drabs#wins#loses|forgets|watches#vinner`);
const tull = r => { const x = r.av(TULL), a = r.trekk(TULL.filter(y => y !== x && !L(x[3]).includes(y[2])), 1)[0]; return { type: "valg", sp: `${en(x[1])} er et tulleord! Hvilket ekte ord skal det være?`, fig: F.ark(en(x[0])), svar: x[2], feil: L(x[3]), sprak: "en", hint: "Les hele setningen. Hva ville gitt mening?", losning: `${en(x[0].replace(x[1], x[2]))} ${en(stor1(x[2]))} betyr «${x[4]}». Du forsto det uten å kjenne ordet!` }; };
// ord # deler # betydning # feil
const DELER = R(`raincoat#rain + coat#regnjakke#paraply|regnbue|badedrakt
bedtime#bed + time#leggetid#soverom|sengetøy|morgen
doorbell#door + bell#ringeklokke ved døra#nøkkelhull|dørmatte|klokketårn
snowstorm#snow + storm#snøstorm#snøball|regnskur|vindmølle
toothache#tooth + ache#tannpine#tannbørste|tannlege|tannkrem
sunglasses#sun + glasses#solbriller#solstråler|solkrem|vinduer
lighthouse#light + house#fyrtårn#lyspære|lekehus|lett hus
waterfall#water + fall#foss#vannglass|høst|svømmehall
footprint#foot + print#fotspor#fotball|sokk|fotlenke
firefighter#fire + fighter#brannkonstabel#bålplass|fyrverkeri|bokser
bookcase#book + case#bokhylle#bokmerke|bokhandel|ryggsekk
haircut#hair + cut#hårklipp#hårbørste|parykk|saks
handwriting#hand + writing#håndskrift#håndtrykk|håndkle|bok
unhappy#un- + happy#ikke glad#veldig glad|glad igjen|gladest
unkind#un- + kind#uvennlig#ganske snill|snillere|snill igjen
unlock#un- + lock#låse opp#låse igjen|lage en lås|banke på
unlucky#un- + lucky#uheldig#superheldig|modig|rik
untidy#un- + tidy#rotete#ryddig|tom|liten
unfair#un- + fair#urettferdig#helt rettferdig|gøy|langt unna
homeless#home + -less#uten hjem#på vei hjem|med to hjem|husvert
endless#end + -less#uten slutt#nesten ferdig|kort|til slutt
fearless#fear + -less#uten frykt#livredd|uten venner|skummel
colourful#colour + -ful#full av farger#uten farger|svart og hvit|malekost
helpful#help + -ful#hjelpsom#hjelpeløs|sulten|full av feil
singer#sing + -er#en som synger#en sang|et kor|synger nå
driver#drive + -er#en som kjører#en bil|en vei|kjørte
dislike#dis- + like#ikke like#like godt|like bedre|bli likt
disappear#dis- + appear#bli borte#dukke opp|komme igjen|vente
rewrite#re- + write#skrive på nytt#skrive feil|skrive under|lese høyt
rebuild#re- + build#bygge opp igjen#rive ned|bygge høyt|en bygning
eyelash#eye + lash#øyevipp#øyebryn|øyelege|brille
wheelchair#wheel + chair#rullestol#gyngestol|sykkelhjul|kontorpult`);
const deler = k => r => { const x = r.av(vindu(DELER, k, .5)); return { type: "valg", sp: `Et langt ord kan deles opp. Hva betyr ${en(x[0])}?`, fig: F.brikker(x[1].split(" + "), { farger: ["bla", "oransje"] }), svar: stor1(x[2]), feil: L(x[3]).map(stor1), hint: /un-|dis-/.test(x[1]) ? "Den første delen gjør ordet til det *motsatte*." : /-less/.test(x[1]) ? "{en:-less} betyr «uten»." : /-ful/.test(x[1]) ? "{en:-ful} betyr «full av»." : /-er$/.test(x[1]) ? "{en:-er} bakerst betyr ofte «en som gjør noe»." : /re-/.test(x[1]) ? "{en:Re-} foran betyr «en gang til»." : "Hva betyr hver del for seg? Sett dem sammen.", losning: `${en(x[1].replace(" + ", " + "))} blir ${en(x[0])}: ${x[2]}.` }; };
// ord # ord som betyr nesten det samme # feil # norsk
const SYN = R(`tiny#very small#very big|very fast|very old#bitte liten
furious#very angry#very happy|very tired|very hungry#rasende
exhausted#very tired#very angry|very rich|very small#utslitt
ancient#very old#very new|very cold|very tall#eldgammel
freezing#very cold#very hot|very wet|very dark#iskald
enormous#very big#very small|very slow|very quiet#enorm
delicious#very tasty#very dirty|very heavy|very cheap#deilig
shut#closed#open|empty|clean#stengt
dull#boring#exciting|funny|new#kjedelig
at once#right away#never|next week|very slowly#med en gang
hurry#be quick#sit down|be quiet|sleep well#skynde seg
speak#talk#listen|sleep|read#snakke
begin#start#stop|wait|forget#begynne
glad#happy#sad|sleepy|empty#glad
present#gift#card|party|candle#gave
frightened#scared#brave|bored|hungry#redd
ill#sick#well|strong|lazy#syk
choose#pick#lose|break|carry#velge
clever#smart#silly|lazy|noisy#flink, smart
rarely#not often#always|every day|very soon#sjelden`);
const syn = r => { const x = r.av(SYN); return r.sjanse(.5) ? { type: "valg", sp: `Hvilket uttrykk betyr nesten det samme som ${en(x[0])}?`, svar: x[1], feil: L(x[2]), sprak: "en", hint: `På norsk: «${x[3]}».`, losning: `${en(x[0])} = ${en(x[1])} («${x[3]}»)` } : (() => { const l = r.trekk(SYN, 4).filter((y, i, a) => a.findIndex(z => z[1] === y[1]) === i); return { type: "par", sp: "Hva betyr nesten det samme?", par: l.map(y => [y[0], y[1]]), sprak: "en", hint: "Ta dem du er sikker på først.", losning: l.map(y => `${en(y[0])} = ${en(y[1])} («${y[3]}»)`).join("\n") }; })(); };
// Hva i teksten hjelper deg?
const SPOR4 = R(`The torch#It was dark in the cellar, so we needed a torch.#It was dark#we needed#lommelykt
exhausted#After the long trip Dad was exhausted and went straight to bed.#went straight to bed#Dad was#utslitt
slippery#The road to school was slippery because of the ice.#because of the ice#to school#glatt
furious#My brother ate my whole birthday cake, and I was furious.#ate my whole birthday cake#and I was#rasende
ancient#The castle by the lake is ancient. It was built almost a thousand years ago.#almost a thousand years ago#by the lake#eldgammel
narrow#The old bridge was so narrow that only one person could cross it at a time.#only one person could cross it#The old bridge#smal
dawn#At dawn, when the sun came up, the birds in the garden began to sing.#when the sun came up#in the garden#daggry
identical#The twins next door are identical. Even their grandma can't tell them apart.#can't tell them apart#next door#helt like
stubborn#My uncle Bob is very stubborn. He never changes his mind.#He never changes his mind#My uncle Bob#sta
bland#On Monday the stew was bland, so Mum added more salt and pepper.#added more salt and pepper#On Monday#uten særlig smak
thirsty#Ella came home and was so thirsty that she drank three glasses of water.#she drank three glasses of water#Ella came home#tørst
starving#Tom came in from the garden. He was starving and ate four sandwiches.#ate four sandwiches#from the garden#skrubbsulten
soaked#It poured down on the way to the match, and we were soaked.#It poured down#to the match#gjennomvåt`);
const sporO = r => { const x = r.av(SPOR4), o = x[0].replace("The ", ""), a = r.av(SPOR4.filter(y => y !== x)); return { type: "valg", sp: `Du kan ikke ordet ${en(o)}. Hvilken del av teksten hjelper deg *mest* å forstå det?`, fig: F.ark(en(x[1])), svar: x[2], feil: [x[3]], sprak: "en", hint: "Hvilken del forteller noe om hva ordet betyr?", losning: `${en(stor1(x[2]))} viser at ${en(o)} betyr «${x[4]}».` }; };
ferdighet({
  id: "e4-sammenheng", fag: "engelsk", trinn: 4, kap: SF, navn: "Ordetektiven", ikon: "🕵️", om: "Forstå ord du aldri har sett før, ved hjelp av ordene rundt.",
  forklar: () => [
    { t: "Ingen kan alle ordene i et språk. De som er gode til å lese, er gode **detektiver**: De bruker spor!", f: em("🕵️🔎") },
    { t: "{en:It's raining! Don't forget your blimby.} Hva er en {en:blimby}? Det er et tulleord, men du vet det likevel: Det regner, og du trenger den … En paraply!", f: kort([["🌧️", ["raining"]], "→", ["☂️", [["blimby", "rod"], " = umbrella"]]], { s: 20 }) },
    { t: "**Spor 1:** ordene rundt. {en:The road was slippery because of the ice.} Hva gjør is med en vei? Den blir glatt.", f: kort([["🧊", ["ice"]], "→", ["🛣️", [["slippery", "rod"]]]]) },
    { t: "**Spor 2:** delene i ordet. {en:Tooth} er tann, og {en:ache} er vondt. Da må {en:toothache} være tannpine!", f: F.brikker(["tooth", "ache"], { farger: ["bla", "oransje"] }) },
    { t: "**Spor 3:** små deler foran og bak. {en:Un-} snur ordet: {en:unhappy} er *ikke* glad. {en:-less} betyr «uten»: {en:endless} er uten slutt.", f: F.tabell([["Del", "Betyr"], [en("un-"), "ikke"], [en("-less"), "uten"], [en("-ful"), "full av"], [en("re-"), "en gang til"]]) },
    { t: "Pass på når ordet *ligner* på et norsk ord. {en:Trip} kan bety «tur», men i {en:You could trip and fall} betyr det «snuble». Setningen bestemmer!", f: setn(["You could ", ["trip", "rod"], " and fall."], 28) }
  ],
  oppgave: (n, r) => r.av({ 1: [smh(1), tull, tull, deler(1)], 2: [smh(2), tull, deler(2), smh(2)], 3: [smh(3), deler(3), syn, sporO], 4: [smh(4), smh(4), deler(4), syn, sporO], 5: [smh(5), smh(5), deler(5), sporO] }[n])(r)
});

/* ---------- Fortellinger ---------- */
const LES4 = [
  { t: "The cat on the bus", e: "🐈🚌", x: `Every morning a grey cat waits at the bus stop. When the bus comes, she jumps on and sits by the window.
The driver knows her well. "Good morning, Smoky," he says.
Smoky gets off at the fish market. She never pays for her ticket!`, q: [
    Qe("Where does the cat sit?", "By the window", "Next to the driver|Under a seat|On the roof", "Det står {en:she jumps on and sits by the window}."),
    Qn("Hvor går Smoky av bussen?", "Ved fisketorget", "Ved skolen|Hjemme|Ved sjøen", "{en:Gets off} betyr «går av», og {en:fish market} er et sted der de selger fisk."),
    Qn("Hvorfor drar hun dit, tror du?", "Hun liker fisk.", "Hun jobber der.|Hun skal møte sjåføren.|Hun har gått seg bort.", "Katter liker fisk. Teksten sier det ikke rett ut, men vi kan tenke oss til det."),
    JN("Does Smoky buy a ticket?", false, "{en:She never pays for her ticket!} {en:Never} betyr «aldri»."),
    FY("Hva passer?", "Smoky is a [grey|green|new] cat. She takes the bus every [morning|evening|week].", "{en:Every morning a grey cat waits at the bus stop.}")] },
  { t: "One rabbit, two homes", e: "🐰🏠🏠", x: `Lily has a rabbit called Biscuit. Lily lives with Mum one week and with Dad the next week, and Biscuit always comes too.
At Mum's flat, Biscuit sleeps in the kitchen. At Dad's house, he has a big garden.
"Which home does he like best?" asks Ben.
Lily thinks for a moment. "He likes the one with me in it," she says.`, q: [
    Qe("Who is Biscuit?", "Lily's rabbit", "Lily's brother|A kind of cake|Dad's dog", "{en:Lily has a rabbit called Biscuit.}"),
    Qn("Hvor er Biscuit når Lily er hos pappa?", "Sammen med Lily", "Hos mamma|Hos Ben|Alene i leiligheten", "{en:Biscuit always comes too.} {en:Always} betyr «alltid», og {en:too} betyr «også»."),
    { type: "sorter", sp: "Hva hører til hvor?", kurver: ["Hos mamma", "Hos pappa"], ting: [["a flat", 0], ["the kitchen", 0], ["a house", 1], ["a big garden", 1]], sprak: "en", hint: HT, losning: "Mamma har leilighet ({en:flat}), og der sover Biscuit på kjøkkenet. Pappa har hus med stor hage." },
    Qn("Hva mener Lily med svaret sitt?", "Biscuit er fornøyd når han er sammen med henne.", "Biscuit vil bare bo i hagen.|Biscuit vil helst bo hos Ben.|Biscuit trenger et nytt bur.", "{en:The one with me in it} betyr «det hjemmet der jeg er»."),] },
  { t: "The very small giant", e: "🧌", x: `Once there was a giant called Bob. He was the smallest giant in the world. He was no taller than a chair!
The other giants laughed at him. "You can't pull up trees," they said. "You can't throw rocks!"
One day the giants' baby fell into a deep, narrow hole. The big giants couldn't get down to him, but Bob could.
After that, nobody laughed at Bob again.`, q: [
    Qe("How tall is Bob?", "Like a chair", "Like a tree|Like a house|Like a mountain", "{en:He was no taller than a chair!}"),
    Qn("Hvorfor var det bare Bob som kunne hjelpe?", "Hullet var smalt, og Bob var liten.", "Bob var sterkest.|De andre sov.|Bob hadde en stige.", "{en:Narrow} betyr «smalt». De store kjempene fikk ikke plass."),
    Qe("What did the other giants do first?", "They laughed at Bob.", "They helped Bob.|They fell into a hole.|They threw Bob.", "{en:The other giants laughed at him.}"),
    Qn("Hva kan vi lære av fortellingen?", "Det kan være bra å være annerledes.", "Man må ikke gå ut alene.|Det er alltid best å være størst.|Man bør dra opp trær.", "Det de lo av, ble til slutt det som reddet babyen."),
    FY("Fortid! Hva passer?", "The baby [fell|falls|fall] into a hole, and Bob [went|goes|go] down to him.", "Historien har skjedd, så vi bruker fortid.")] },
  { t: "Nobody wants the green pear", e: "🍐", x: `There was a green pear on the table.
"I don't want it," said Mum. "It's too hard."
"I don't want it," said Tom. "It's too sour."
"I don't want it," said the parrot. "It's too green!"
The pear waited one day, two days, three days. It became soft, sweet and yellow.
"Oh!" said Mum. "Yum!" said Tom. But the parrot was faster.`, q: [
    { type: "par", sp: "Hvem sa hva om pæra?", par: [["Mum", "It's too hard."], ["Tom", "It's too sour."], ["The parrot", "It's too green!"]], sprak: "en", hint: HT, losning: "{en:Hard} er hard, {en:sour} er sur, og {en:green} er grønn." },
    Qe("Why did the pear change?", "It became ripe after three days.", "Tom painted it while Mum was out.|It was very cold.|Mum cooked it.", "{en:Ripe} betyr «moden». Pæra ble myk, søt og gul da den fikk ligge."),
    Qn("Hvem spiste pæra til slutt?", "Papegøyen", "Tom|Mamma|Ingen", "{en:The parrot was faster}: Papegøyen var raskere enn de andre."),
    Qn("Hva er det motsatte av {en:hard} i teksten?", "soft", "sour|sweet|yellow", "Først var pæra {en:hard}, og så ble den {en:soft}, altså myk.", { sprak: "en" }),] },
  { t: "The crow and the jug", e: "🐦‍⬛🏺", x: `This is a very old story from Greece.
A thirsty crow found a jug with a little water at the bottom. He put his beak inside, but he couldn't reach the water.
The crow thought for a while. Then he picked up a small stone and dropped it into the jug. He dropped another, and another.
Slowly the water came up. At last the crow could drink.`, q: [
    RK("Sett det som skjer, i rekkefølge.", "The crow finds a jug.|He can't reach the water.|He drops stones into the jug.|The crow can drink.", "Først finner han mugga, så når han ikke vannet, så slipper han steiner oppi, og til slutt kan han drikke."),
    Qe("What was the crow's problem?", "He couldn't reach the water.", "The jug was empty.|He was hungry.|He couldn't find any stones.", "{en:He couldn't reach the water}: Han nådde ikke ned til vannet."),
    Qn("Hvorfor steg vannet?", "Steinene tok plass i mugga.", "Det begynte å regne.|Kråka helte mer vann i mugga.|Mugga ble mindre.", "Når steinene ligger i bunnen, må vannet flytte seg oppover."),
    Qe("Which word describes the crow best?", "Clever", "Lazy|Angry|Shy", "Han *tenkte* og fant en løsning. {en:Clever} betyr «smart».")] },
  { t: "A new friend", e: "👋", x: `Yara came to our class in October. She spoke Arabic, and she only knew three words of English: "hello", "thank you" and "football".
At break she stood alone by the wall. I didn't know what to say, so I pointed at the ball. "Football?" I asked.
Yara smiled. She was the best goalkeeper we had ever seen!
Now she knows hundreds of English words, and I know ten words of Arabic.`, q: [
    FV("Hvilke engelske ord kunne Yara da hun kom?", "hello|thank you|football", "goalkeeper|goodbye|ball", "{en:She only knew three words of English.} De står rett etterpå."),
    Qn("Hvordan spurte fortelleren om hun ville være med?", "Pekte på ballen og sa ett ord", "Skrev en lapp til henne på arabisk|Ropte navnet hennes|Spurte læreren", "{en:I pointed at the ball.} {en:Point} betyr «peke»."),
    Qe("What was Yara very good at?", "Keeping goal", "Writing|Standing still|Speaking English", "{en:She was the best goalkeeper}: Hun var den beste målvakta."),
    Qn("Hva har fortelleren lært?", "Litt arabisk", "Å stå i mål|Å være stille|Hundre arabiske ord", "{en:I know ten words of Arabic.} Begge har lært noe!")] },
  { t: "Breakfast for a dragon", e: "🐉🥣", x: `"What do dragons eat for breakfast?" asked Ella.
The little dragon on her windowsill sneezed. Her curtain caught fire.
"Not curtains!" said Ella, and she poured a glass of water over the flames.
She tried toast. The dragon turned it black. She tried milk. It boiled.
Then she gave him three red chillies. The dragon purred like a kitten and fell asleep on her pillow.`, q: [
    RK("Hva prøvde Ella? Sett tingene i rekkefølge.", "toast|milk|chillies", "Først ristet brød, så melk, og til slutt chili."),
    Qn("Hva skjedde med gardina?", "Den tok fyr.", "Den falt ned.|Den ble våt av melk.|Dragen spiste den.", "{en:Caught fire} betyr «tok fyr». {en:Flames} er flammer."),
    Qe("How did the dragon feel in the end?", "Happy and sleepy", "Angry|Hungry|Scared", "Han {en:purred like a kitten} (malte som en kattunge) og sovnet."),
    Qn("Hva betyr {en:it boiled}?", "Den kokte.", "Den frøs til is.|Den smakte godt.|Den ble borte.", "Dragen er glovarm, så melka begynte å koke.")] },
  { t: "The goat who ate the homework", e: "🐐📄", x: `"Where is your homework, Jack?" asked Miss Green.
"A goat ate it," said Jack. The whole class laughed.
"Really, Jack? A goat?"
"Yes, Miss. It came in through the kitchen door. First it ate my homework. Then it ate Dad's newspaper and half a chair."
Just then there was a noise in the corridor. The door opened slowly, and a goat looked in. It had a page of the newspaper in its mouth.`, q: [
    Qe("Did the class believe Jack?", "No, they laughed.", "Yes, they were scared.|Yes, they had seen the goat.|No, they were asleep.", "{en:The whole class laughed.} De trodde det var tull."),
    FV("Hva hadde geita spist?", "Jack's homework|a newspaper|half a chair", "a kitchen door|Miss Green's bag", "Alt står i svaret til Jack."),
    Qn("Hvordan fikk læreren vite at Jack snakket sant?", "Geita kom inn i klasserommet.", "Pappa ringte.|Jack fant leksa.|Læreren så geita hjemme hos Jack.", "Til slutt kikker geita inn døra med en avisside i munnen."),
    Qn("Hva betyr {en:corridor}?", "Gang", "Kjeller|Skap|Skolegård", "Lyden kommer fra {en:the corridor}, og så åpnes døra. Det må være rett utenfor.")] },
  { t: "The lion and the mouse", e: "🦁🐭", x: `This is another old story from Greece.
A lion caught a little mouse. "Please let me go!" said the mouse. "One day I will help you."
The lion laughed. How could a mouse help a lion? But he was in a good mood, so he let her go.
A week later the lion was caught in a hunter's net. He roared and pulled, but the ropes were too strong.
The mouse heard him. She chewed through the ropes with her tiny teeth, and the lion was free.`, q: [
    Qe("Why did the lion laugh?", "He thought a mouse was too small to help.", "The mouse told a joke.|The mouse danced.|He was caught in a net.", "{en:How could a mouse help a lion?} Han trodde ikke på det."),
    RK("Sett det som skjer, i rekkefølge.", "The lion catches the mouse.|The lion lets her go.|The lion is caught in a net.|The mouse chews the ropes.", "Først er musa fanget, så er det løven."),
    Qn("Hva betyr {en:chewed through}?", "Gnagde over", "Hoppet over|Klippet av med saks|Bandt sammen", "Hun brukte tennene: {en:with her tiny teeth}."),
    Qn("Hva kan vi lære av fabelen?", "Små venner kan også være til stor hjelp.", "Mus er farlige.|Løver bør ikke le.|Man må aldri gå i skogen.", "Den store og sterke trengte hjelp av den lille.")] },
  { t: "The lost mitten", e: "🧤📔", x: `Monday. I have lost one of my red mittens. Grandma made them for me. I am so sad.
Tuesday. I looked on the bus, in the library and in the playground. No mitten.
Wednesday. It is minus ten today. One hand is warm, and one hand is in my pocket.
Thursday. I saw it! It is on top of the fence by the school. Someone has put it there so that I can find it.
Friday. A little bird was sleeping in it. I think I will wait until spring.`, q: [
    Qn("Hva slags tekst er dette?", "Ei dagbok", "En oppskrift|Et eventyr|Et skilt", "Den som forteller, skriver litt hver dag: {en:Monday, Tuesday …}"),
    SK("{en:When did the writer find the mitten?} Skriv dagen på engelsk.", "Thursday|On Thursday|On Thursday.", "{en:Thursday. I saw it!}"),
    Qn("Hvorfor tar ikke barnet med seg votten på fredag?", "En fugl sover i den.", "Den er for liten.|Den er våt.|Den tilhører noen andre.", "{en:A little bird was sleeping in it.} Barnet vil vente til våren."),
    Qe("Who made the mittens?", "Grandma", "The school|A bird|The writer", "{en:Grandma made them for me.}"),
    Qn("Hva slags person er dette, tror du?", "En som er snill mot dyr", "En som hater vinteren|En som aldri leter|En som er sint på bestemor", "Barnet lar fuglen få beholde votten selv om det er kaldt.")] },
  { t: "The library at night", e: "📚🌙", x: `When the last person has gone home and the lights are off, the books begin to talk.
"I'm the heaviest," says the dictionary. "I know every word."
"I'm the funniest," says the joke book. "Nobody laughs at you!"
"I'm the sweetest," says the cookbook, and it opens at the page with chocolate cake.
A thin little book at the bottom says nothing. But every morning it is gone, because the children always choose it first.`, q: [
    { type: "par", sp: "Hvilken bok sier hva?", par: [["the dictionary", "I'm the heaviest."], ["the joke book", "I'm the funniest."], ["the cookbook", "I'm the sweetest."]], sprak: "en", hint: HT, losning: "Ordboka er tyngst, vitseboka er morsomst, og kokeboka er søtest." },
    Qe("When do the books talk?", "At night, when everybody has gone home", "In the morning|When the children are there|On Sundays only", "{en:When the last person has gone home and the lights are off}."),
    Qn("Hvorfor er den tynne boka borte om morgenen?", "Barna låner den først.", "Den er flau.|Noen har kastet den.|Den går en tur.", "{en:The children always choose it first.}"),
    Qn("Hvorfor sier den tynne boka ingenting, tror du?", "Den trenger ikke å skryte.", "Den kan ikke engelsk.|Den sover.|Den er redd for ordboka.", "Alle de andre skryter, men det er den stille boka barna velger.")] },
  { t: "The boy who collected sounds", e: "👂🫙", x: `Some people collect stamps. Kofi collects sounds. He keeps them in glass jars on a shelf.
There is rain on a tent, a cat drinking milk, and the last bell before the summer holiday.
One evening his baby sister couldn't sleep. Mum sang. Dad walked up and down. Nothing helped.
Kofi took down a small blue jar and opened the lid. Out came the sound of the sea.
The baby closed her eyes. "I'll have to go back to the beach for a new one," Kofi whispered.`, q: [
    Qe("What does Kofi collect?", "Sounds", "Stamps|Jars of jam|Shells", "{en:Some people collect stamps. Kofi collects sounds.}"),
    FV("Hvilke lyder har Kofi på hylla?", "rain on a tent|a cat drinking milk|a school bell", "a dog barking|a train", "De tre lydene står i andre avsnitt."),
    Qe("What helped the baby?", "The sound of the sea", "Mum's song|Warm milk|A walk with Dad", "Den blå krukka hadde lyden av havet i seg."),
    Qn("Hvorfor må Kofi tilbake til stranda?", "Han har brukt opp lyden.", "Han har glemt krukka der.|Søsteren vil bade.|Han vil samle skjell.", "Lyden slapp ut da han åpnet krukka, så nå trenger han en ny.")] },
  { t: "Stone soup", e: "🪨🍲", x: `This is an old folk tale. People tell it in many countries.
A hungry traveller came to a village. "We have no food," said the people, and they closed their doors.
"Then I'll make stone soup for everyone," said the traveller. She put a stone in a big pot of water. "Mmm! It only needs a carrot."
A man found a carrot. A girl ran home for potatoes. Soon there were onions, beans and herbs in the pot.
That evening the whole village ate together. "And all from a stone!" they said.`, q: [
    Qn("Hva sa folk da den reisende kom?", "At de ikke hadde mat", "At hun var velkommen|At de var mette|At suppa var klar", "{en:We have no food}, sa de, og lukket dørene."),
    Qn("Folk sa {en:We have no food}. Var det sant?", "Nei, de hadde mat hjemme.", "Ja, landsbyen var tom for mat.|Ja, de hadde bare steiner.|Nei, de hadde bare kaker.", "Senere kom de med gulrot, poteter, løk og bønner. Da hadde de mat likevel."),
    FV("Hva havnet i gryta?", "a stone|a carrot|potatoes|onions", "fish|bread", "Se på avsnittet med mannen og jenta."),
    Qe("What is the story about?", "Sharing", "Losing something|Being the strongest|How to find stones", "{en:Sharing} betyr «å dele». Da alle ga litt, ble det nok til alle."),
    Qn("Hva var så lurt med steinen?", "Hun fikk alle til å gi litt hver.", "Hun fant en magisk stein.|Hun stjal maten.|Hun kjøpte grønnsaker.", "Steinen smakte ingenting! Det var alt det andre som gjorde suppa god.")] },
  { t: "One wish too many", e: "🧞💧", x: `Zara found an old bottle on the beach. When she opened it, a very small genie climbed out. He yawned.
"You get three wishes. Be quick, I'm tired."
"I wish for a dog!" said Zara. Woof! There was a dog.
"I wish that he could talk!" said Zara.
"Finally!" said the dog. "I have so much to tell you. First of all, sand is terrible. And why is the sea so wet? And who are you? And when is lunch?"
He talked for three hours. Zara looked at the genie. "I still have one wish, don't I?"`, q: [
    RK("Sett det som skjer, i rekkefølge.", "Zara opens a bottle.|A dog appears.|The dog starts to talk.|Zara thinks about her last wish.", "Først kommer ånden, så hunden, og så begynner hunden å snakke."),
    Qe("How many wishes has Zara used?", "Two", "One|Three|None", "Hun har ønsket seg en hund og at han kunne snakke. Hun har ett ønske igjen."),
    Qn("Hva kommer Zara til å ønske seg nå, tror du?", "At hunden slutter å snakke", "Enda en hund|Mer sand|At det blir lunsj for ånden", "Hunden har snakket i tre timer. Tittelen, {en:One wish too many}, er også et spor."),
    Qn("Hva betyr {en:he yawned}?", "Han gjespet.", "Han nøs.|Han lo.|Han vinket.", "Ånden sier at han er trøtt: {en:I'm tired.}")] },
  { t: "The slowest runner", e: "🏃🥉", x: `Sam was always last. Last at school, last on the stairs, last in every race.
On sports day he ran as fast as he could, but soon he was alone on the track. Then he saw Amir, the fastest boy in the class. Amir was sitting on the grass and holding his foot.
Sam stopped. He put Amir's arm around his shoulders, and together they walked to the finish line.
They were last. But nobody had ever heard such loud cheering.
"Being last is not so bad," said Amir. "The view is good," said Sam.`, q: [
    Qe("Why was Amir sitting on the grass?", "He had hurt his foot.", "He was lazy.|He had finished the race.|He was waiting for Sam.", "Han {en:was holding his foot}. Da har han vondt i foten."),
    Qe("What did Sam do?", "He helped Amir to the finish line.", "He ran past Amir.|He won the race.|He went home.", "{en:Together they walked to the finish line.}"),
    Qn("Hvorfor jublet folk så høyt?", "De syntes Sam gjorde noe fint.", "De trodde Sam vant.|De ville hjem.|Løpet var over i tide.", "De kom sist, men Sam stoppet for å hjelpe."),
    Qn("Hva betyr {en:the view}?", "Utsikten", "Premien|Farten|Været", "Når man er bakerst, ser man alle de andre. Sam lager en vits!")] },
  { t: "The bridge troll's birthday", e: "🌉🧌🎂", x: `Under the old bridge lived a troll. Whenever somebody crossed, he shouted, "Who's that on my bridge?" Everyone ran away.
One Tuesday a girl stopped. "It's Ivy," she said. "Why do you always shout?"
Nobody had ever asked him that before. "I like visitors," the troll mumbled, "but they never stay."
"Maybe you could try hello," said Ivy.
Next day a sign hung on the bridge: HELLO. IT IS MY BIRTHDAY ON SATURDAY. PLEASE BRING CAKE.
On Saturday there was a queue all the way to the church.`, q: [
    Qe("Why did people run away?", "The troll shouted.", "The bridge was broken.|Ivy scared them.|There was no cake.", "Han ropte {en:Who's that on my bridge?}, og folk ble redde."),
    Qn("Hva ville trollet egentlig?", "Ha besøk", "Være alene|Skremme folk|Flytte", "{en:I like visitors, but they never stay.}"),
    Qe("What was Ivy's advice?", "Say hello", "Shout louder|Bake a cake|Close the bridge", "{en:Maybe you could try hello.} {en:Advice} betyr «råd»."),
    Qn("Kom det mange på bursdagen?", "Ja, det var en lang kø.", "Nei, bare Ivy kom.|Nei, ingen torde.|Det står ikke noe om det.", "{en:A queue all the way to the church}: en kø helt til kirka.")] },
  { t: "Message in a bottle", e: "🍾🌊", x: `Dear finder,
My name is Erin, and I am ten years old. I live on an island in Scotland with 60 people and 900 sheep. I threw this bottle into the sea on the 4th of March.
Please write to me and tell me where you found it!
Best wishes, Erin

Dear Erin,
I found your bottle on the 20th of August. I was walking my dog on a beach in the north of Norway. My dog wanted to eat the letter, so one corner is missing. Sorry!
We have more reindeer than people here. Do you want to be pen friends?
Best wishes, Aslak`, q: [
    Qe("Where did Aslak find the bottle?", "On a beach in Norway", "On an island in Scotland|In a shop|On a boat", "{en:On a beach in the north of Norway.}"),
    Qn("Omtrent hvor lenge var flaska i havet?", "Fem–seks måneder", "En uke|Seksten dager|Over et år", "Fra 4. mars til 20. august er det mellom fem og seks måneder."),
    FY("Hva passer?", "There are more [sheep|people|reindeer] than [people|sheep|dogs] on Erin's island.", "Det er 900 sauer og 60 mennesker på øya."),
    Qn("Hvorfor mangler det et hjørne av brevet?", "Hunden bet av det.", "Det ble ødelagt av vannet.|Erin rev det av.|Et reinsdyr spiste det.", "{en:My dog wanted to eat the letter, so one corner is missing.}"),
    Qn("Hva har Erin og Aslak til felles?", "De bor steder der det er flere dyr enn folk.", "De har begge hund.|De bor i samme land.|De er begge ti år.", "Erin har 900 sauer rundt seg, og Aslak skriver at de har flere reinsdyr enn folk.")] },
  { t: "The shadow", e: "🌇👤", x: `One evening my shadow didn't follow me home.
I walked back and found it at the skatepark. It was doing a trick that I'm too scared to try.
"Come on," I said. "It's late."
My shadow shook its head and rolled down the ramp once more. It didn't fall.
So I borrowed a board. My knees were shaking. I went down slowly, then a little faster. When I reached the bottom, my shadow was back under my feet, right where it belongs.`, q: [
    Qe("Where was the shadow?", "At the skatepark", "At home|In the forest|At school", "{en:I walked back and found it at the skatepark.}"),
    Qn("Hvordan føler fortelleren seg før turen ned?", "Redd", "Sint|Trøtt|Sulten", "{en:My knees were shaking}: Knærne skalv. Det gjør de ofte når man er redd."),
    RK("Sett det som skjer, i rekkefølge.", "The shadow stays behind.|The writer finds it at the skatepark.|The writer borrows a board.|The shadow comes back.", "Skyggen kommer tilbake først når fortelleren har turt å prøve."),
    Qn("Hva handler historien egentlig om?", "Å tørre noe man er redd for", "Å komme hjem for sent|Å miste brettet sitt|Å være uvenner", "Skyggen gjør det fortelleren *ikke* tør. Når fortelleren prøver selv, er skyggen på plass igjen.")] },
  { t: "Grandad's shed", e: "🛖🔧", x: `Grandad's shed is full of broken things: clocks without hands, a radio with no sound and a chair with three legs.
"Why don't you throw them away?" I asked.
"Broken is not the same as finished," said Grandad, and he gave me a screwdriver.
All winter we worked in the shed on Sundays. By April the radio could sing again, and the chair could stand.
This summer I broke my arm. "Well," said Grandad with a smile, "you know what I always say."`, q: [
    { type: "par", sp: "Hva er galt med tingene?", par: [["the clocks", "They have no hands."], ["the radio", "It has no sound."], ["the chair", "It has only three legs."]], sprak: "en", hint: HT, losning: "{en:Hands} på ei klokke er viserne. {en:Without} betyr «uten»." },
    Qn("Hva betyr {en:hands} når det handler om ei klokke?", "Viserne", "Hendene|Tallene|Glasset", "Et ord kan ha flere betydninger. Ei klokke har ikke hender, men visere!"),
    Qe("When did they work in the shed?", "On Sundays in the winter", "Every day in the summer|On Saturdays|At night", "{en:All winter we worked in the shed on Sundays.}"),
    Qn("Hva er det bestefar *alltid sier*?", "At noe som er ødelagt, kan bli bra igjen", "At man skal kaste gamle ting|At man må være forsiktig|At radioen er for høy", "{en:Broken is not the same as finished.} Det gjelder også en brukket arm!")] }
];
ferdighet({
  id: "e4-les", fag: "engelsk", trinn: 4, kap: SF, navn: "Fortellinger på engelsk", ikon: "📚", om: "Korte fortellinger med drager, geiter, gamle fabler og litt å tenke på.", lang: true,
  forklar: () => [
    { t: "Når du leser ei fortelling på engelsk, kan du begynne med tre spørsmål: **Hvem? Hvor? Hva skjer?**", f: punkter(["Who?", "Where?", "What happens?"]) },
    { t: "Les hele teksten først. Du trenger ikke å stoppe ved hvert nye ord.", f: F.ark(en("Every morning a grey cat waits at the bus stop. When the bus comes, she jumps on …"), { tittel: "The cat on the bus" }) },
    { t: "Noen svar står *rett i teksten*. Da finner du stedet og leser det en gang til.", f: setn(["She sits ", ["by the window", "gronn"], "."], 28) },
    { t: "Andre svar må du *tenke deg til*. Smoky går av ved fisketorget. Teksten sier ikke hvorfor, men du vet hva katter liker!", f: kort([["🐈", ["cat"]], "+", ["🐟", ["fish market"]], "→", ["😋", ["…!"]]], { s: 19 }) },
    { t: "En vanlig feil er å velge et svar bare fordi du *kjenner igjen et ord* fra teksten. Sjekk at hele svaret stemmer.", f: F.tabell([[en("The boy fell into the river."), "Hvem falt?"], [en("The girl saw it."), "Ikke hun!"]]) },
    { t: "Noen av fortellingene er **fabler**: gamle historier om dyr som lærer oss noe. De finnes på nesten alle språk.", f: em("🦁🐭") }
  ],
  oppgave: (n, r) => lesT(LES4, n, r, n < 3 ? 3 : 4, .42)
});

/* ---------- Fakta og hverdagstekster ---------- */
const FAKTA4 = [
  { t: "The Blue Kettle Café", e: "🫖🍰", x: `Tomato soup with bread   £4.50
Cheese sandwich   £3.80
Baked potato with beans   £5.20
Carrot cake   £2.90
Tea   £1.80
Hot chocolate   £2.40

Children eat for half price on Wednesdays.
Please tell us if you have an allergy.`, q: [
    Qe("What is the cheapest thing on the menu?", "Tea", "Carrot cake|Hot chocolate|Cheese sandwich", "{en:Cheapest} betyr «billigst». Te koster £1.80, og det er minst."),
    { type: "tall", sp: "Hvor mange pund koster gulrotkake og varm sjokolade til sammen?", svar: 5.3, enhet: "£", hint: "Finn {en:carrot cake} og {en:hot chocolate} på menyen, og legg sammen.", losning: "£2.90 + £2.40 = £5.30" },
    Qn("Når er det lurt for barn å spise her?", "På onsdager", "På søndager|Om morgenen|På tirsdager", "{en:Children eat for half price on Wednesdays}: halv pris på onsdager."),
    Qn("Du tåler ikke nøtter. Hva ber kafeen deg om?", "Å si fra", "Å gå et annet sted|Å ta med egen mat|Å betale mer", "{en:Please tell us if you have an allergy.}")] },
  { t: "Today at the zoo", e: "🐧🦓", x: `10.00   Meet the keepers at the gate
11.30   Feeding time: penguins
13.00   Elephant bath
14.15   Feeding time: lions
15.30   Reptile talk (Can you hold a snake?)
17.00   The zoo closes

Please don't feed the animals. Don't knock on the glass.`, q: [
    { type: "klokke", sp: "Når får pingvinene mat? Still klokka.", svar: [11, 30], steg: 15, hint: "{en:Feeding time} betyr «matetid».", losning: "Det står {en:11.30 Feeding time: penguins}." },
    Qn("Hva kan du lære om klokka halv fire?", "Krypdyr", "Elefanter|Fugler|Løver", "Halv fire er 15.30. {en:Reptile} betyr «krypdyr», for eksempel slanger."),
    FV("Hva får du *ikke* lov til?", "feed the animals|knock on the glass", "hold a snake|talk to the keepers", "{en:Please don't feed …} og {en:Don't knock …}"),
    Qe("How long is the zoo open after the elephant bath?", "Four hours", "Two hours|One hour|Seven hours", "Badet begynner 13.00, og dyreparken stenger 17.00. Det er fire timer.")] },
  { t: "Lost and found", e: "🧣🔍", x: `FOUND in the school hall:
- one blue umbrella with white dots
- a pair of glasses in a green case
- a lunch box with a very old sandwich
- one football boot, size 34

Ask Mr Khan in room 12. He is there every day from 8.30 to 9.
On Friday we will give the rest to charity. (Not the sandwich.)`, q: [
    Qe("Where can you get your things back?", "In room 12", "In the school hall|At the shop|In the library", "{en:Ask Mr Khan in room 12.}"),
    Qn("Hva er funnet?", "Briller, en paraply, en matboks og en fotballsko", "Briller, ei lue, en matboks og to fotballsko|En paraply, en jakke og et eple|Et par votter og ei bok", "{en:Glasses} er briller, og {en:one football boot} er *én* fotballsko."),
    Qn("Hva skjer med tingene på fredag?", "De blir gitt bort.", "De blir kastet.|De blir solgt på skolen.|De blir liggende.", "{en:Charity} er å gi til noen som trenger det."),
    Qn("Hva er vitsen i den siste setningen?", "Ingen vil ha det gamle smørbrødet.", "Smørbrødet er det beste.|Herr Khan er sulten.|Smørbrødet er dyrt.", "{en:Not the sandwich} betyr at de ikke gir bort det gamle smørbrødet.")] },
  { t: "The weather this weekend", e: "🌦️", x: `Friday evening: Heavy rain and strong wind in the west. Stay at home if you can!
Saturday: The rain stops in the morning. Cloudy, 12 degrees.
Sunday: Sunny and warm, 19 degrees. A perfect day for the beach, but remember your sun cream.
Monday: Fog in the morning. Drive carefully.`, q: [
    Qn("Du vil på stranda. Hvilken dag velger du?", "Søndag", "Fredag|Lørdag|Mandag", "{en:Sunday: Sunny and warm … A perfect day for the beach.}"),
    FY("Hva passer?", "It is [cloudy|sunny|snowy] on Saturday and [foggy|sunny|windy] on Monday morning.", "Lørdag: {en:cloudy}. Mandag: {en:fog in the morning}."),
    Qe("How warm is it on Saturday?", "12 degrees", "19 degrees|7 degrees|2 degrees", "{en:Saturday: … Cloudy, 12 degrees.}"),
    Qn("Hvorfor må man kjøre forsiktig på mandag?", "Det er tåke.", "Det er is på veien.|Det regner kraftig.|Sola blender.", "{en:Fog} betyr «tåke». Da ser man ikke så langt.")] },
  { t: "Grow a bean in a jar", e: "🫘🌱", x: `You need: a glass jar, kitchen paper, water and one dry bean.
1. Fold the paper and put it inside the jar.
2. Pour in a little water, so that the paper is wet.
3. Put the bean between the paper and the glass.
4. Place the jar by a window. Keep the paper wet.
After a few days you can see a small root. It always grows down, even if you turn the jar upside down!`, q: [
    RK("Sett det du gjør, i rekkefølge.", "Fold the paper.|Pour in water.|Put in the bean.|Place the jar by a window.", "Følg tallene i oppskriften."),
    FV("Hva trenger du?", "a jar|paper|water|a bean", "soil|a spoon", "Du trenger ikke jord ({en:soil}) for å få bønna til å spire."),
    Qn("Hvor skal bønna ligge?", "Mellom papiret og glasset", "Under glasset|I ei potte med våt jord|Oppå lokket", "{en:Between the paper and the glass.} Da kan du se den vokse!"),
    Qe("Which way does the root grow?", "Down", "Up|Towards the window|It doesn't grow", "{en:It always grows down.} Roten vet hvor «ned» er.")] },
  { t: "Animals that never meet", e: "🐻‍❄️🐧", x: `In cartoons, polar bears and penguins are sometimes friends. In real life they never meet.
Polar bears live in the Arctic, in the far north. You can find them on Svalbard, for example.
Almost all wild penguins live in the southern half of the world. Many live in Antarctica, but some live in warmer places like South Africa.
So why don't polar bears eat penguins? Because they live at opposite ends of the Earth!`, q: [
    { type: "sorter", sp: "Hva passer til hvilket dyr?", kurver: ["🐻‍❄️ Polar bears", "🐧 Penguins"], ting: [["the Arctic", 0], ["Svalbard", 0], ["Antarctica", 1], ["South Africa", 1]], sprak: "en", hint: HT, losning: "Isbjørnen lever i nord: i Arktis og på Svalbard. Pingvinene lever i sør: i Antarktis og Sør-Afrika." },
    Qe("Why don't polar bears eat penguins?", "They live far away from each other.", "Penguins are too fast.|They are good friends.|Polar bears only eat plants and fish.", "{en:They live at opposite ends of the Earth!}"),
    Qn("Hva betyr {en:in real life}?", "I virkeligheten", "I en tegneserie|På Nordpolen|I gamle dager", "Det er det motsatte av {en:in cartoons}, altså i tegneserier."),
    JN("Do all penguins live in cold places?", false, "{en:Some live in warmer places like South Africa.}")] },
  { t: "Busy bees", e: "🐝🍯", x: `A honeybee is small, but she works hard. On one trip she can visit 50 to 100 flowers.
When she finds a good place, she flies home and dances! The dance tells the other bees where the flowers are.
One bee makes less than a teaspoon of honey in her whole life. So a jar of honey is the work of many, many bees.
Bees also help plants to make fruit. Without them we would have fewer apples and strawberries.`, q: [
    Qe("Why does the bee dance?", "To tell the others where the flowers are", "To keep warm|To scare birds|To show the others that she is the queen", "{en:The dance tells the other bees where the flowers are.}"),
    Qn("Hvor mye honning lager ei bie i løpet av livet?", "Mindre enn ei teskje", "Omtrent et helt syltetøyglass|Femti teskjeer|Ingenting", "{en:Less than a teaspoon} betyr «mindre enn ei teskje»."),
    Qn("Hvorfor er biene viktige for oss?", "De hjelper plantene med å lage frukt.", "De spiser epler.|De vanner blomstene.|De passer på dyrene som bor i skogen.", "{en:Bees also help plants to make fruit.}"),
    FY("Hva passer?", "On one trip a bee can visit up to [100|5|1,000] flowers.", "{en:50 to 100 flowers} på én tur.")] },
  { t: "Talent show!", e: "🎤🎪", x: `Can you sing, juggle or burp the alphabet?
The school talent show is on Friday the 14th of March at 6 p.m. in the gym.
You can be alone or in a group, but no more than five people. You have three minutes.
Write your name on the list outside the office before the 7th of March.
Tickets: £1 at the door. All the money goes to new library books.`, q: [
    Qn("Når må du melde deg på?", "Før 7. mars", "Samme dag som showet|Før 14. april|Klokka seks", "{en:Write your name on the list … before the 7th of March.}"),
    Qe("How many people can be in a group?", "Five or fewer", "Six|As many as you like|Only one", "{en:No more than five people} betyr «ikke mer enn fem»."),
    Qn("Hva skal pengene brukes til?", "Nye bøker", "Premier|Mat|En ny gymsal", "{en:All the money goes to new library books.}"),
    Qe("When does the show start?", "At six in the evening", "At six in the morning|At three o'clock|At five o'clock", "{en:6 p.m.} er klokka seks om kvelden.")] },
  { t: "Why is the sea salty?", e: "🌊🧂", x: `Have you ever tasted sea water? It is very salty!
When it rains, the water runs over rocks and picks up tiny bits of salt. Rivers carry the salt to the sea.
The sun warms the sea, and some of the water rises into the air. But the salt can't fly! It stays in the sea.
This has happened for millions of years, so there is a lot of salt in the sea today.`, q: [
    RK("Hvordan havner saltet i havet? Sett det i rekkefølge.", "Rain falls on rocks.|The water picks up salt.|Rivers carry it to the sea.|The salt stays in the sea.", "Regnet tar med seg salt fra steinene, og elvene frakter det ut."),
    Qn("Hvorfor blir ikke saltet borte?", "Bare vannet stiger opp i lufta.", "Fiskene passer på det.|Det er for kaldt.|Det synker inn i steinene.", "Sola varmer vannet, så noe av det stiger. Saltet blir igjen."),
    Qn("Hva betyr {en:tiny bits}?", "Bitte små biter", "Store steiner|Lange elver|Mye vann", "{en:Tiny} betyr «bitte liten»."),
    Qe("How long have the rivers carried salt to the sea?", "For millions of years", "For a hundred years|Since last year|For one day", "{en:This has happened for millions of years.}")] },
  { t: "Email from the school kitchen", e: "🍽️📧", x: `Subject: New lunch menu
Dear pupils,
Next week we start with a new menu. You asked for less soup and more fruit, and we listened!
Monday: pasta. Tuesday: fish and rice. Wednesday: vegetable soup (sorry, we still love soup). Thursday: chicken wraps. Friday: YOU decide!
Send us your idea for Friday before tomorrow at noon. It must be healthy, and it must have at least one vegetable.
Best wishes, Rosa and Bill`, q: [
    Qe("Who wrote the email?", "The people who make the food", "The pupils|The head teacher|A farmer", "Den er fra skolekjøkkenet, og Rosa og Bill har skrevet under."),
    Qn("Hva hadde elevene bedt om?", "Mindre suppe og mer frukt", "Mer suppe og mindre frukt|Pizza hver dag|Lengre friminutt", "{en:You asked for less soup and more fruit.}"),
    FV("Hva må matideen til fredag være?", "healthy|with a vegetable", "sweet|cheap", "{en:It must be healthy, and it must have at least one vegetable.}"),
    Qn("Når er fristen for å sende inn forslag?", "Klokka tolv i morgen", "På fredag|I kveld|Neste uke", "{en:Before tomorrow at noon.} {en:Noon} er klokka tolv midt på dagen.")] },
  { t: "The slowest animal", e: "🦥", x: `The sloth lives high up in the trees in Central and South America. It is one of the slowest animals in the world.
A sloth eats leaves, and leaves don't give much energy. That is why it moves so slowly.
Tiny green algae grow in its fur. They make the sloth look green, so it is hard to see among the leaves. Clever!
On the ground a sloth can hardly walk, but in water it is a good swimmer.`, q: [
    Qn("Hvorfor er dovendyret så tregt?", "Maten gir lite energi.", "Det er alltid trøtt av å svømme.|Det er for tungt.|Det er redd for å falle.", "{en:Leaves don't give much energy. That is why it moves so slowly.}"),
    Qe("What makes the sloth look green?", "Algae in its fur", "The leaves it eats|Green eyes|Green paint", "{en:Tiny green algae grow in its fur.} {en:Algae} betyr «alger»."),
    Qn("Hvorfor er det lurt for dovendyret å være litt grønt?", "Da er det vanskelig å få øye på.", "Da blir det varmere.|Da kan det klatre mye raskere i trærne.|Da smaker bladene bedre.", "{en:It is hard to see among the leaves.} Rovdyr finner det ikke så lett."),
    FY("Hva passer?", "The sloth is a good [swimmer|walker|jumper], but it can hardly [walk|swim|eat] on the ground.", "{en:Can hardly} betyr «kan nesten ikke».")] },
  { t: "Book review: The Moon Dog", e: "🌙🐕⭐⭐⭐⭐", x: `The Moon Dog is about Ada, who finds a silver dog in her garden. The dog comes from the moon, and it wants to go home.
I liked this book because it is exciting and a little sad. My favourite character is Ada's grandad. He builds a rocket out of an old bath!
I didn't like the beginning. It was too slow, and nothing happened for twenty pages.
I give it four stars out of five. Read it if you like space and animals.
Written by Noah, 10`, q: [
    Qn("Hva slags tekst er dette?", "En bokanmeldelse", "Ei oppskrift|En nyhet|Et brev til Ada", "{en:Review} betyr «anmeldelse». Noah skriver hva han synes om boka."),
    { type: "sorter", sp: "Hva likte Noah, og hva likte han ikke?", kurver: ["👍 Likte", "👎 Likte ikke"], ting: [["It is exciting.", 0], ["Grandad builds a rocket.", 0], ["It is a little sad.", 0], ["The beginning is slow.", 1]], sprak: "en", hint: "Let etter {en:I liked} og {en:I didn't like}.", losning: "Han likte at den er spennende og litt trist, og han likte bestefaren. Begynnelsen var for treg." },
    Qe("What does the dog want?", "To go home to the moon", "To live with Ada for ever|A new bath|To find a friend", "{en:The dog comes from the moon, and it wants to go home.}"),
    Qn("Hvem bør lese boka, ifølge Noah?", "De som liker verdensrommet og dyr", "De som liker matematikk|Alle under fem år|De som liker trege bøker", "{en:Read it if you like space and animals.}")] },
  { t: "Interview with a baker", e: "🥖👩‍🍳", x: `Q: When do you get up?
A: At three o'clock in the morning! The bread must be ready before people go to work.
Q: Isn't that hard?
A: It was at first. Now I love it. The town is quiet, and I can watch the sun rise.
Q: What is the most difficult thing to bake?
A: Croissants. They need three days if you want to do it properly.
Q: Do you eat a lot of cake?
A: No! I work with cake all day. When I come home, I want soup.`, q: [
    Qn("Hvorfor må bakeren stå opp så tidlig?", "Brødet må være klart før folk skal på jobb.", "Bakeren får ikke sove.|Det er for varmt om dagen.|Butikken stenger før folk går på jobb.", "{en:The bread must be ready before people go to work.}"),
    Qe("What does the baker like about the early mornings?", "It is quiet.", "The shop is full.|There is free cake.|It is cold.", "{en:The town is quiet, and I can watch the sun rise.}"),
    Qe("What does the baker want after work?", "Soup", "Cake|Croissants|Bread", "{en:When I come home, I want soup.}"),
    Qn("Hva betyr {en:do it properly}?", "Gjøre det skikkelig", "Gjøre det fort|La være|Gjøre det om natta", "Croissanter trenger tre dager hvis de skal bli *skikkelig* gode.")] },
  { t: "The northern lights", e: "🌌💚", x: `On clear winter nights in the north, green light sometimes dances across the sky. These are the northern lights.
The light begins with the sun. The sun sends out tiny particles, and some of them hit the air high above us. Then the air glows.
Green is the most common colour, but the lights can also be pink, purple or red.
Long ago people had many stories about them. In some places children were told not to wave at the lights, or the lights would come and take them!`, q: [
    Qn("Når er det lettest å se nordlys?", "På klare vinternetter", "På lyse sommernetter|Når det regner|Midt på dagen", "{en:On clear winter nights in the north.} Det må være mørkt og klart."),
    Qe("Where does the light begin?", "With the sun", "With the moon|In the sea|On the ground", "{en:The light begins with the sun.}"),
    Qe("Which colour is most common?", "Green", "Pink|Red|Purple", "{en:Green is the most common colour.}"),
    Qn("Hva fikk barn høre i gamle dager?", "At de ikke måtte vinke til nordlyset", "At de skulle telle lysene|At de måtte synge|At nordlyset var farlig for øynene", "{en:Children were told not to wave at the lights.}")] },
  { t: "For sale and wanted", e: "🏷️", x: `FOR SALE: Red bike for ages 8–11. New tyres, old bell. £25. Call Nina after 5 p.m.
FREE: Three kittens, two black and one white. They need a home with a garden. Ask at number 9.
WANTED: Somebody who can teach me the drums. I can teach you chess. My neighbours say please hurry. Oliver, flat 4
FOR SALE: 200 comics. £15 for all of them or 10p each. My mum says I must choose between the comics and my bed.`, q: [
    { type: "par", sp: "Hvem bør svare på hvilken annonse?", par: [["En som vil ha et kjæledyr", en("Three kittens")], ["En som kan spille trommer", en("Oliver, flat 4")], ["En som har vokst fra sykkelen sin", en("Red bike")]], hint: "{en:Wanted} betyr «ønskes».", losning: "Kattungene trenger et hjem, Oliver vil lære trommer, og Nina selger en sykkel." },
    { type: "tall", sp: "Hvor mange pund sparer du hvis du kjøper *alle* tegneseriene samlet, og ikke én og én?", svar: 5, enhet: "£", hint: "10p er ti pence. Det er 100 pence i et pund. Hva koster 200 blader à 10p?", losning: "200 · 10p = 2000p = £20. Alle samlet koster £15. Du sparer £5." },
    Qn("Hva får den som lærer Oliver å spille trommer?", "Sjakktimer", "En sykkel|Femten pund|En kattunge", "{en:I can teach you chess.}"),
    Qn("Hvorfor må tegneseriene selges?", "Det er ikke plass til dem.", "De er kjedelige.|Selgeren skal flytte til et annet land.|De er ødelagte.", "Mamma sier at selgeren må velge mellom bladene og senga si.")] },
  { t: "How to be a good pen friend", e: "✉️🌍", x: `Many children learn English by writing to a pen friend. Here are five tips:
1. Tell your friend about ordinary things. Your lunch may be exciting to somebody on the other side of the world!
2. Always ask a question. Then it is easier to answer.
3. Don't be afraid of mistakes. Your friend is learning, too.
4. Never write your address, your password or your phone number without asking an adult.
5. Be patient. A good letter takes time.`, q: [
    Qn("Hvorfor skal du alltid stille et spørsmål?", "Da er det lettere å svare.", "Da blir brevet kortere.|Da får du flere frimerker.|Da slipper du å skrive selv.", "{en:Always ask a question. Then it is easier to answer.}"),
    FV("Hva skal du *ikke* skrive uten å spørre en voksen?", "your address|your password|your phone number", "what you eat|a question", "Dette er tips nummer 4."),
    Qn("Hva betyr {en:be patient}?", "Vær tålmodig", "Vær syk|Vær rask|Vær morsom", "{en:A good letter takes time.} Da må du vente."),
    Qe("What does tip 3 say?", "It's OK to make mistakes.", "Never make mistakes.|Write very fast.|Only write in your own language.", "{en:Don't be afraid of mistakes.}")] },
  { t: "A city under the ground", e: "🐜🏙️", x: `An ants' nest is like a city. There are roads, bedrooms, a nursery for the babies and rooms full of food.
Every ant has a job. Some look for food, some clean, and some look after the eggs.
Ants can carry things that are many times heavier than themselves. If you could do the same, you could lift a cow!
They don't have ears like we do. Instead, they feel the ground shake with their feet. And they talk with smells. When an ant finds sugar, it leaves a trail of smell all the way home, so the others can follow it.`, q: [
    { type: "par", sp: "Hva hører sammen?", par: [["a nursery", "a room for babies"], ["a trail", "something you can follow"], ["a nest", "a home for ants"]], sprak: "en", hint: "Let etter ordene i teksten, og se hva som står rundt dem.", losning: "{en:Nursery} er et rom for de små, {en:trail} er et spor, og {en:nest} er bolet til maurene." },
    Qn("Hvordan forteller en maur at den har funnet sukker?", "Den lager et spor av lukt.", "Den roper.|Den danser rundt i maurtua.|Den banker med beina.", "{en:It leaves a trail of smell all the way home.}"),
    Qe("How do ants hear?", "They feel the ground shake.", "With big ears|With their eyes|They ask each other.", "{en:They feel the ground shake with their feet.}"),
    Qn("Hvorfor sammenligner teksten maurtua med en by?", "Alle har en jobb, og det finnes veier og rom.", "Det bor mennesker der.|Den er bygd av hus.|Det er butikker der.", "Første og andre avsnitt forklarer hva som ligner.")] },
  { t: "Sunshine in the shade", e: "🏔️🪞☀️", x: `In the town of Rjukan in Norway the mountains are so high that the sun can't reach the town in winter. For almost six months, people lived in the shade.
In 2013 they found a solution. They put three big mirrors high up on the mountain. The mirrors turn with the sun and send the light down to the square.
Now people can sit in the sunshine in the middle of winter and drink hot chocolate.
A man had this idea already in 1913. It took a hundred years before it came true!`, q: [
    Qn("Hva var problemet i byen?", "Sola nådde ikke ned om vinteren.", "Det var for varmt om sommeren.|Det regnet hele tida.|Fjellene raste.", "{en:The mountains are so high that the sun can't reach the town in winter.}"),
    Qe("What did they put on the mountain?", "Three mirrors", "Three lamps|A big window|A new sun", "{en:They put three big mirrors high up on the mountain.} {en:Mirror} betyr «speil»."),
    Qn("Hvor lang tid gikk det fra ideen kom, til speilene var på plass?", "Hundre år", "Seks måneder|Tretten år|Tre år", "Fra 1913 til 2013 er det hundre år."),
    Qn("Hva betyr {en:it came true}?", "Det ble virkelighet.", "Det ble glemt.|Det ble dyrt.|Det ble feil.", "Ideen fra 1913 ble til noe ekte i 2013."),
    Qn("Hva betyr {en:the square} her?", "Torget", "Kvadratet|Fjelltoppen|Skolen", "{en:Square} kan bety både «firkant» og «torg». Folk sitter der og drikker sjokolade, så det må være torget.")] }
];
ferdighet({
  id: "e4-fakta", fag: "engelsk", trinn: 4, kap: SF, navn: "Fakta, skilt og menyer", ikon: "🗞️", om: "Les det folk leser hver dag: menyer, programmer, værmeldinger, e-poster og faktatekster.", lang: true,
  forklar: () => [
    { t: "Ikke alt vi leser er fortellinger! Skilt, menyer, værmeldinger og oppskrifter er også tekster.", f: em("🗺️🍽️🌦️📧") },
    { t: "Se først på *formen*. Er det en liste med priser? Da er det en meny. Er det klokkeslett? Da er det et program.", f: F.tabell([[en("Tomato soup"), "£4.50"], [en("Carrot cake"), "£2.90"], [en("Tea"), "£1.80"]]) },
    { t: "I slike tekster trenger du ikke å lese alt. **Let** etter akkurat det du lurer på: et tall, en dag eller et navn.", f: F.ark("11.30   " + en("Feeding time: penguins") + "\n14.15   " + en("Feeding time: lions"), { tittel: en("Today at the zoo") }) },
    { t: "I en **faktatekst** bør du lese saktere. Se etter ord som forklarer: {en:because} (fordi), {en:so} (så) og {en:that is why} (det er derfor).", f: setn(["Leaves don't give much energy. ", ["That is why", "rod"], " it is slow."], 21) },
    { t: "Pass på! {en:Before the 7th} er ikke det samme som {en:on the 7th}. Små ord bestemmer mye.", f: F.tabell([[en("before"), "før"], [en("after"), "etter"], [en("at least"), "minst"], [en("no more than"), "ikke mer enn"]]) }
  ],
  oppgave: (n, r) => lesT(FAKTA4, n, r, n < 3 ? 3 : 4, .42)
});

/* ---------- Lytt ---------- */
// Et lite romvesen med valgfri farge, øyne, armer og horn
const vesen = (f, oy, ar, ho) => { const W = 150, y0 = 34, arm = (i, v) => { const h = 78 + i * 18, s = v ? -1 : 1, x = 75 + s * 38; return `<path d="M${x} ${h} q${s * 12} ${-4 - i * 2} ${s * 24} 6" fill="none" stroke="${FARGE[f]}" stroke-width="9" stroke-linecap="round"/><circle cx="${x + s * 25}" cy="${h + 7}" r="5.5" fill="${FARGE[f]}"/>`; }; return F.svg(W, 158, `${Array.from({ length: ho }, (_, i) => { const x = 75 + (i - (ho - 1) / 2) * 20; return `<path d="M${x - 6} ${y0 + 10} L${x} 8 L${x + 6} ${y0 + 10} Z" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="2.5" stroke-linejoin="round"/>`; }).join("")}${Array.from({ length: ar }, (_, i) => arm(i >> 1, i % 2)).join("")}<rect x="54" y="126" width="14" height="24" rx="6" fill="${FARGE[f]}"/><rect x="82" y="126" width="14" height="24" rx="6" fill="${FARGE[f]}"/><rect x="33" y="${y0}" width="84" height="100" rx="38" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="2.5"/>${Array.from({ length: oy }, (_, i) => { const x = 75 + (i - (oy - 1) / 2) * 19; return `<circle cx="${x}" cy="66" r="8.5" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><circle cx="${x}" cy="67" r="3.6" fill="#1d1a2f"/>`; }).join("")}<path d="M58 96 q17 16 34 0" fill="none" stroke="#1d1a2f" stroke-width="3" stroke-linecap="round"/>`, { maks: 140, alt: "Et romvesen" }); };
const VF = R("green#gronn#grønt\nblue#bla#blått\npurple#lilla#lilla\norange#oransje#oransje\npink#rosa#rosa"), ant = (n, a, b) => `${eTall(n)} ${n === 1 ? a : b}`;
const lyttVesen = k => r => { const c = r.av(VF), c2 = r.av(VF.filter(x => x !== c)), oy = r.hel(1, 4), ar = r.hel(2, 6), ho = r.hel(1, 3), an2 = (v, l, h) => r.av([v - 1, v + 1].filter(x => x >= l && x <= h)), T1 = k < 3 ? `My alien is ${c[0]}. It has ${ant(oy, "eye", "eyes")} and ${ant(ar, "arm", "arms")}.` : `This is my friend from space. It has ${ant(ar, "arm", "arms")}, ${ant(oy, "eye", "eyes")} and ${ant(ho, "horn", "horns")}. It is not ${c2[0]}. It is ${c[0]}.`, H = k < 3 ? 0 : ho, v = [[c, an2(oy, 1, 4), ar, H], [c, oy, an2(ar, 2, 6), H], k < 3 ? [c2, oy, ar, H] : r.av([[c2, oy, ar, H], [c, oy, ar, an2(ho, 1, 3)]])]; return { type: "valg", sp: "Lytt. Hvilket romvesen er det?", ...lytt(T1), svar: { f: vesen(c[1], oy, ar, H) }, feil: v.slice(0, k < 2 ? 2 : 3).map(x => ({ f: vesen(x[0][1], x[1], x[2], x[3]) })), hint: `{en:Eyes} er øyne, og {en:arms} er armer.${k < 3 ? "" : " {en:Horns} er horn."} Tell nøye!`, losning: `${en(T1)} Romvesenet er ${c[2]} med ${og([`${oy} ${oy > 1 ? "øyne" : "øye"}`, `${ar} armer`, ...(k < 3 ? [] : [`${ho} horn`])])}.` }; };
// Beskjed over høyttaler: tog, spor og tid
const lyttTog = k => r => { const st = r.av(["Redhill Bay", "Foxbridge", "Mossford", "Applecombe", "Greenwick", "Sandy Cove"]), sp0 = r.hel(2, 12), t = r.hel(7, 11), m = r.av(k < 4 ? [15, 30, 45] : [5, 10, 20, 25, 35, 40, 50, 55]), ny = r.av([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== sp0)), sent = r.av([5, 10, 15, 20]), tid = `${eTall(t)} ${m === 5 ? "oh five" : eTall(m)}`, T1 = k < 4 ? `The train to ${st} leaves from platform ${eTall(sp0)} at ${tid}.` : `Attention, please! The ${tid} train to ${st} does not leave from platform ${eTall(sp0)} today. It leaves from platform ${eTall(ny)}. The train is ${eTall(sent)} minutes late.`; if (k < 4 && r.sjanse(.5)) return { type: "klokke", sp: `Du er på togstasjonen. Når går toget til ${st}?`, ...lytt(T1), svar: [t, m], steg: 15, hint: "Lytt etter tallene helt til slutt: først timen, så minuttene.", losning: `${en(T1)} Toget går ${t}.${String(m).padStart(2, "0")}.` }; const hv = k >= 4 && r.sjanse(.5); return { type: "tall", sp: hv ? "Hvor mange minutter forsinket er toget?" : "Hvilken plattform går toget fra?", ...lytt(T1), svar: hv ? sent : k < 4 ? sp0 : ny, hint: hv ? "{en:Late} betyr «sen, forsinket»." : k < 4 ? "Tallet kommer rett etter {en:platform}." : "Du hører to plattformer. Lytt etter {en:not}!", losning: `${en(T1)} ${hv ? `Toget er ${sent} minutter forsinket.` : `Toget går fra plattform ${k < 4 ? sp0 : ny}.`}` }; };
const LYTT4 = R(`Hello, Mia. This is Grandma. I have made too many buns. Can you come and eat some?#Hvorfor ringer bestemor?#Hun har bakt for mange boller.#Hun er syk.|Hun vil låne en bolle.|Hun har glemt oppskriften.#{en:Too many buns} betyr «for mange boller».
Good morning, class. Please open your books at page thirty-two.#Hvilken side skal dere slå opp på?#32#23|30|22#{en:Thirty-two} er 32.
I have a cat and a fish. I want a dog, but Dad says no.#Hvilke kjæledyr har jenta?#En katt og en fisk#En katt og en hund|Bare en hund|En fisk og en hund#Hun *ønsker* seg en hund ({en:I want}), men hun *har* katt og fisk.
It's half past seven. Hurry up, or you will miss the bus!#Hva må du gjøre?#Skynde deg#Vente|Gå og legge deg|Ringe bussen#{en:Hurry up} betyr «skynd deg», og {en:miss the bus} er å komme for sent til bussen.
Can I pay by card? No, sorry. Only cash today.#Hvordan kan man betale?#Bare med kontanter#Bare med kort|Med kort eller mobil|Det er gratis#{en:Only cash} betyr «bare kontanter», altså mynter og sedler.
The library closes in ten minutes. Please bring your books to the desk.#Hva skal skje om ti minutter?#Biblioteket stenger.#Biblioteket åpner.|Det blir høytlesing.|Bøkene blir solgt.#{en:Closes} betyr «stenger».
I like the blue shoes, but they are too small. I'll take the brown ones.#Hvilke sko kjøper han?#De brune#De blå|Begge parene|Ingen#De blå er for små. {en:I'll take the brown ones}: Han tar de brune.
My brother is twelve, my sister is seven, and I am in the middle.#Hvor gammel kan den som snakker, være?#Ni#Tolv|Fem|Fjorten#{en:In the middle} betyr «i midten». Da er alderen mellom sju og tolv.
We went camping last weekend. It rained the whole time, but it was still fun.#Hvordan var turen?#Våt, men gøy#Tørr og kjedelig|Våt og kjedelig|Solrik og gøy#{en:It rained the whole time, but it was still fun.}
Please take off your shoes and leave them by the door.#Hva skal du gjøre med skoene?#Sette dem ved døra#Ta dem på|Bære dem med deg|Vaske dem#{en:Take off} betyr «ta av», og {en:by the door} betyr «ved døra».
The match was very close. We scored in the last minute and won three–two.#Hvordan gikk kampen?#De vant 3–2.#De tapte 3–2.|Den endte 2–2.|De vant 3–0.#{en:Won} er fortid av {en:win}, altså «vant».
You can have the red one or the green one, but not both.#Hvor mange kan du få?#Én#To|Ingen|Så mange du vil#{en:Not both} betyr «ikke begge».
First turn left, then go straight on. The museum is next to the church.#Hvor ligger museet?#Ved siden av kirka#Bak kirka|Rett over gata for skolen|Til venstre for parken#{en:Next to} betyr «ved siden av».
I was going to bake a cake, but we had no eggs, so I made biscuits instead.#Hva lagde hun?#Kjeks#Kake|Egg|Ingenting#{en:Instead} betyr «i stedet». Hun hadde ikke egg til kaka.
Do you want to come to the cinema on Saturday? I'd love to, but I'm visiting my dad then.#Kommer vennen på kino?#Nei, vennen skal til pappaen sin.#Ja, på lørdag.|Ja, men på søndag.|Nei, vennen er syk.#{en:I'd love to, but …} er en høflig måte å si nei på.
Remember your swimsuit and a towel tomorrow. You don't need any food.#Hva skal dere i morgen, tror du?#Svømme#Gå på ski|Lage mat|Dra på kino#{en:Swimsuit} er badedrakt eller badebukse, og {en:towel} er håndkle.
It isn't Tom's bike. Tom's bike has a basket. This one belongs to Zara.#Hvem eier sykkelen?#Zara#Tom|Ingen vet det|Begge to#{en:Belongs to} betyr «tilhører».
When I was little, I was afraid of dogs. Now I have three!#Hva har endret seg?#Hun liker hunder nå.#Hun er blitt redd for hunder.|Hun har solgt hundene.|Hun vil ha katt.#{en:When I was little} betyr «da jeg var liten». {en:Now} betyr «nå».
If it rains tomorrow, the sports day will be on Thursday instead.#Når er idrettsdagen hvis det er *sol* i morgen?#I morgen#På torsdag|Den blir avlyst|Neste uke#{en:If it rains} betyr «hvis det regner». Bare da blir den flyttet til torsdag.
There were ten biscuits in the box this morning. Now there are only two, and the dog looks very happy.#Hva har skjedd?#Hunden har spist åtte kjeks.#Hunden har spist to kjeks.|Hunden har bakt kjeks.|Noen har kjøpt flere kjeks.#Ti minus to er åtte. Og hunden ser fornøyd ut!
I don't mind snakes, and spiders are fine. But please keep that chicken away from me!#Hva er han redd for?#Høner#Slanger|Edderkopper|Alt#{en:I don't mind} betyr «det gjør meg ikke noe». {en:Chicken} er ei høne.
Everybody in my family plays an instrument except Dad. He plays football.#Hvem i familien spiller *ikke* et instrument?#Pappa#Mamma|Alle|Ingen#{en:Except Dad} betyr «unntatt pappa».
You should have told me earlier! I have already bought the tickets.#Hvorfor er hun litt oppgitt?#Hun fikk vite det for sent.#Hun mistet billettene.|Hun er for tidlig ute.|Billettene var utsolgt.#{en:Earlier} betyr «tidligere», og {en:already bought} betyr «allerede kjøpt».
Grandad says he is seventy in the head, but only seven in the legs.#Hva synes bestefar om beina sine?#At de er spreke#At de er gamle|At de er for korte|At de gjør vondt#{en:Only seven in the legs}: Han mener at beina er som på en sjuåring.
Leave your bags here. We'll come back for them after the film.#Når skal de hente sekkene?#Etter filmen#Før filmen|I morgen|Med en gang#{en:After the film} betyr «etter filmen».
The doctor says I can go back to school on Wednesday if my cough is gone.#Hva må til for at gutten kan gå på skolen på onsdag?#At hosten er borte#At legen kommer|At det er sol|At han tar bussen#{en:If my cough is gone} betyr «hvis hosten min er borte».`);
const lytt4 = k => r => { const x = r.av(vindu(LYTT4, k, .42)); return { type: "valg", sp: `Lytt. ${x[1]}`, ...lytt(x[0]), svar: x[2], feil: L(x[3]), hint: "Lytt en gang til. Let etter ett eller to ord som passer til spørsmålet.", losning: `${en(x[0])}\n${x[4]}` }; };
// Hør et spørsmål, velg det som passer å svare
const SVAR4 = R(`Where is the bathroom?#It's upstairs, on the left.#It's half past three.|Yes, I have one.|I take a bath.
How old is your sister?#She's six.#She's fine, thanks.|She's called Ivy.|She's at school.
What time does the film start?#At seven o'clock.#On Friday and Saturday.|It's very funny.|Two hours.
Would you like some more soup?#No, thank you. I'm full.#Yes, I like you.|It's in the bowl.|I made it yesterday.
Whose jacket is this?#I think it's Leo's.#It's cold outside.|It's in the hall.|It costs twenty pounds.
How was your weekend?#Great! We went skiing.#On Saturday and Sunday.|I'm nine.|It is next week.
Can you help me carry this box?#Of course. Where do you want it?#It's a box.|No, I can't swim.|You're welcome.
Why are you late?#I missed the bus.#At nine o'clock.|Yes, I am.|By bus, please.
How do you get to school?#I usually walk.#At half past eight.|I like maths.|It's a big school.
What's the matter?#I've lost my key.#It's Monday.|That's my mother.|I'm from Norway.
How much are these apples?#One pound for six.#There are ten.|They're red and sweet.|I like apples.
What does your dad look like?#He's tall, and he has a beard.#He likes football.|He's at work.|He's very well, thanks.
Shall we play outside?#Good idea! I'll get my boots.#Yes, I played.|It's in the garden.|Outside is green.
Did you enjoy the party?#Yes, the cake was amazing!#It's on Saturday.|Yes, please.|I'm coming at five.`);
const lyttSvar = r => { const x = r.av(SVAR4); return { type: "valg", sp: "Lytt til spørsmålet. Hva passer det å svare?", ...lytt(x[0]), svar: x[1], feil: L(x[2]), sprak: "en", hint: "Lytt etter det første ordet: Er det {en:where, when, who, why, how} eller noe annet?", losning: `${en(x[0])} – ${en(x[1])}` }; };
const DIKT4 = R(`I have a new blue bike.#Jeg har en ny, blå sykkel.
She likes milk and bread.#Hun liker melk og brød.
We can play in the park.#Vi kan leke i parken.
My brother is nine years old.#Broren min er ni år.
There are three birds in the tree.#Det er tre fugler i treet.
He went to school by bus.#Han dro til skolen med buss.
It is cold and windy today.#Det er kaldt og vindfullt i dag.
Where is your green book?#Hvor er den grønne boka di?
They are eating lunch now.#De spiser lunsj nå.
I can see the moon at night.#Jeg kan se månen om natta.
My teacher tells good stories.#Læreren min forteller gode historier.
Please close the door.#Lukk døra, er du snill.`);
const lyttDikt = r => { const x = r.av(DIKT4), b = x[0].split(" "); return r.sjanse(.5) ? { type: "tekst", sp: "Lytt, og skriv hele setningen.", ...lytt(x[0], `Skriv på engelsk: «${x[1]}»`), svar: former(x[0]), sprak: "en", hint: `Setningen betyr: «${x[1]}» Den har ${eNo(b.length)} ord.`, losning: en(x[0]) } : { type: "bygg", sp: "Lytt, og bygg setningen.", ...lytt(x[0], `Bygg setningen: «${x[1]}»`), svar: b, skille: " ", ekstra: r.trekk(["the", "are", "is", "a", "not", "in"].filter(y => !b.includes(y)), 2), sprak: "en", hint: `Setningen betyr: «${x[1]}»`, losning: `${en(x[0])} («${x[1]}»)` }; };
const eNo = n => ["null", "ett", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti"][n];
const HLYTT = R(`I woke up early.|I packed my bag.|I took the train.|I saw the sea.
We drew a map.|We walked to the big oak.|We dug a deep hole.|We found an old tin box.
Tom heard a noise.|He opened the window.|A bird flew in.|It landed on his head.
Ivy planted a seed.|She watered it every day.|A sunflower grew.|It was taller than the house.
The alarm rang at six.|Dad burnt the toast.|We ran to the bus.|It was Sunday!
The teacher lost her glasses.|We looked under every table.|We looked in the cupboard.|They were on her head.
A dog followed me home.|Mum called the number on its collar.|A boy came to our door.|The dog jumped into his arms.`);
const lyttHist = r => { const l = L(r.av(HLYTT).join("|")); return { type: "rekke", sp: "Lytt til historien, og sett bitene i riktig rekkefølge.", ...lytt(l.join(" "), "Les bitene. Hvilken rekkefølge gir en god historie?"), svar: l, sprak: "en", hint: "Hva skjer aller først? Lytt gjerne en gang til.", losning: l.map((x, i) => `${i + 1}. ${en(x)}`).join("\n") }; };
ferdighet({
  id: "e4-lytt", fag: "engelsk", trinn: 4, kap: SF, navn: "Spiss ørene", ikon: "👂", om: "Forstå beskjeder, samtaler og små historier du hører.",
  forklar: () => [
    { t: "Når noen snakker engelsk, går det ofte fort. Det er helt vanlig å ikke få med seg alt første gang!", f: em("👂💨") },
    { t: "Les spørsmålet først. Skal du finne et **tall**, et **sted** eller en **grunn**? Da vet du hva du lytter etter.", f: F.tabell([["Spørsmålet", "Lytt etter"], ["Hvor …?", en("in, on, next to")], ["Når …?", en("at, on, before")], ["Hvorfor …?", en("because, so")]]) },
    { t: "Pass på ordene som *snur* meningen: {en:not, but, instead} og {en:except}. {en:I like the blue shoes, **but** …} Da kommer det noe viktig etterpå!".replace(/\*\*/g, ""), f: setn(["I like it, ", ["but", "rod"], " it's too small."], 26) },
    { t: "I samtaler får du ofte et svar som ikke er rett fram. {en:I'd love to, but …} er en høflig måte å si *nei* på.", f: chat([["Ben", "Do you want to play?"], ["Lily", "I'd love to, but I'm ill today."]]) },
    { t: "Hvis du møter noen og ikke forstår, kan du alltid si: {en:Sorry, can you say that again, please?} Det er slik man lærer.", f: F.ark(en("Sorry, can you say that again, please?"), { farge: "bla" }) }
  ],
  oppgave: (n, r) => r.av({ 1: [lyttVesen(1), lytt4(1), lyttSvar, lytt4(1)], 2: [lyttVesen(2), lytt4(2), lyttSvar, lyttTog(2)], 3: [lyttVesen(3), lytt4(3), lyttSvar, lyttTog(3), lyttHist], 4: [lytt4(4), lytt4(4), lyttTog(4), lyttHist, lyttDikt], 5: [lytt4(5), lytt4(5), lyttDikt, lyttDikt, lyttTog(5)] }[n])(r)
});

/* ============================================================
   VERDEN OG DEG
   ============================================================ */
/* ---------- Land der de snakker engelsk ---------- */
// navn på engelsk # norsk # flagg # hovedstad # penger # noe typisk (gåte) # kjennetegn på norsk
const LAND4 = R(`the United Kingdom#Storbritannia#🇬🇧#London#pounds#Red buses, tea with milk and a king.#røde busser, te med melk og en konge
Ireland#Irland#🇮🇪#Dublin#euros#A green island with a harp on its coins.#ei grønn øy med en harpe på myntene
the United States#USA#🇺🇸#Washington, D.C.#dollars#Yellow school buses and fifty stars on the flag.#gule skolebusser og femti stjerner i flagget
Canada#Canada#🇨🇦#Ottawa#dollars#Ice hockey, maple syrup and a red leaf on the flag.#ishockey, lønnesirup og et rødt blad i flagget
Australia#Australia#🇦🇺#Canberra#dollars#Kangaroos, koalas and Christmas on the beach.#kenguruer, koalaer og jul på stranda
New Zealand#New Zealand#🇳🇿#Wellington#dollars#Lots of sheep, and a bird that can't fly: the kiwi.#mange sauer og kiwien, en fugl som ikke kan fly
South Africa#Sør-Afrika#🇿🇦##rand#Twelve official languages, and lions and penguins in the same country.#tolv offisielle språk, og både løver og pingviner
India#India#🇮🇳#New Delhi#rupees#Tigers, cricket and many, many languages.#tigre, cricket og veldig mange språk
Jamaica#Jamaica#🇯🇲#Kingston#dollars#A sunny island where reggae music comes from.#ei solrik øy der reggaemusikken kommer fra
Kenya#Kenya#🇰🇪#Nairobi#shillings#Wild elephants, giraffes and thousands of pink flamingos.#ville elefanter, sjiraffer og tusenvis av rosa flamingoer`);
const HVD4 = R(`Hvilken side av veien kjører de på i Storbritannia?#Venstre side#Høyre side|Midt på|Det er ikke lov å kjøre bil#De kjører på venstre side i Storbritannia, og også i for eksempel Irland, Australia og India.
Du skal gå over gata i London. Hvilken vei bør du se *først*?#Til høyre#Til venstre|Opp|Bakover#Bilene kjører på venstre side, så de nærmeste kommer fra høyre.
Hva har mange elever på seg i britiske skoler?#Skoleuniform#Badetøy|Hatt og slips av gull|Bunad#{en:School uniform} er vanlig i Storbritannia, Irland, Australia og flere andre land.
Hva kaller de te med kake, {en:scones} og små smørbrød om ettermiddagen i England?#{en:Afternoon tea}#{en:Midnight snack}|{en:Breakfast}|{en:Brunch}#{en:Afternoon tea} er te med noe godt til. Noen gjør det til en liten fest.
Hvilken idrett med ball, balltre og hvite klær er veldig populær i England, India og Australia?#{en:Cricket}#{en:Skiing}|{en:Ice hockey}|{en:Handball}#En {en:cricket}-kamp kan vare i fem dager!
Hva betyr det når noen i Storbritannia spør {en:How are you?}#Det er en vanlig hilsen. Svar gjerne kort.#De vil vite alt om helsa di.|De vil vite navnet ditt.|De er lege.#Et vanlig svar er {en:I'm fine, thanks. And you?}
Hvilke to ord bruker britene veldig ofte?#{en:please} og {en:sorry}#{en:snow} og {en:ice}|{en:king} og {en:queen}|{en:left} og {en:right}#Det regnes som høflig å si {en:please, thank you} og {en:sorry} ofte.
Hvilket nummer ringer du i Storbritannia hvis det haster og noen trenger hjelp?#999#911|113|123#I Storbritannia er nødnummeret 999. 112 virker også der. I USA er det 911.
Hvilket nummer ringer man i USA hvis det haster og noen trenger hjelp?#911#999|113|110#I USA og Canada er nødnummeret 911.
Hva gjør mange barn i USA om sommeren?#Drar på {en:summer camp}#Går på skole til klokka åtte|Står på ski|Feirer jul#{en:Summer camp} er en leir der barn bor, leker og lærer noe nytt. Sommerferien er omtrent ti uker lang mange steder.
Når er det sommer i Australia?#I desember, januar og februar#I juni, juli og august|Hele året|I mars og april#Australia ligger på den sørlige halvkula. Der er det sommer når vi har vinter.
Hvilket urfolk bodde i New Zealand før europeerne kom?#Maoriene#Samene|Inuittene|Vikingene#{en:Māori} er også et offisielt språk i New Zealand. {en:Kia ora!} betyr «hei».
Hva heter urfolket i Norge?#Samene#Maoriene|Aboriginene|Inuittene#Samene er Norges urfolk. På engelsk heter de {en:the Sami}. 6. februar er samenes dag.
Hvilket språk ser du på skilt i Wales, i tillegg til engelsk?#Walisisk#Norsk|Spansk|Japansk#I Wales er skiltene på både engelsk og walisisk ({en:Welsh}).
Hvor mange mennesker i verden kan snakke engelsk, omtrent?#Over en milliard#Omtrent fem millioner|Omtrent ti tusen|Alle#De fleste av dem har *lært* engelsk i tillegg til et annet språk. Akkurat som deg!
Du er i USA. Hva heter mynten som er verdt ett hundredels dollar?#{en:A cent}#{en:A penny pound}|{en:A krone}|{en:A euro}#Det er 100 {en:cents} i en dollar.
Du er på besøk hos en familie i England. De tar ikke av seg skoene inne. Hva gjør du?#Ser hva de andre gjør, eller spør#Ler av dem|Sier at de gjør feil|Går hjem#Vaner er forskjellige fra hjem til hjem. {en:Should I take off my shoes?} er et fint spørsmål.
Hva kan være uvant for en engelsk elev som kommer til en norsk skole?#At elevene kaller læreren ved fornavn#At læreren kan lese|At det er bøker der|At skolen har dører#I England sier elevene ofte {en:Miss, Sir} eller {en:Mr} og etternavnet til læreren.`);
// norsk # britisk # amerikansk
const UKUS = R(`heis#lift#elevator
høst#autumn#fall
leilighet#flat#apartment
godteri#sweets#candy
søppel#rubbish#trash
kjeks#biscuit#cookie
film#film#movie
fotball#football#soccer
bukse#trousers#pants
viskelær#rubber#eraser
fortau#pavement#sidewalk
ferie#holiday#vacation
pommes frites#chips#fries
kø#queue#line
butikk#shop#store
farge#colour#color
favoritt#favourite#favorite
mamma#mum#mom
grå#grey#gray
pysjamas#pyjamas#pajamas`);
const brand = l => l[2] + " " + stor1(l[0].replace(/^the /, ""));
const laGaate = r => { const x = r.av(LAND4), afr = /Kenya|South Africa/, nær = r.trekk(LAND4.filter(y => y !== x && !(afr.test(x[0]) && afr.test(y[0]))), 3); return { type: "valg", sp: `${r.sjanse(.5) ? "Hvilket land er dette?" : en("Which country is this?")}`, fig: F.ark(en(x[5])), svar: brand(x), feil: nær.map(brand), sprak: "en", hint: `På norsk: ${x[6]}.`, losning: `Det er ${x[1]}: ${x[6]}.` }; };
const laPar = r => { const l = r.trekk(LAND4.filter(y => y[0] !== stor1(y[1]) && y[0] !== "New Zealand"), 4); return { type: "par", sp: "Hva heter landet på engelsk?", par: l.map(y => [y[1], y[0]]), hint: "Si det norske navnet høyt. Hvilket ligner?", losning: l.map(y => `${y[1]}: ${en(y[0])}`).join("\n") }; };
const laBy = r => { const l = LAND4.filter(y => y[3]), x = r.av(l), i = r.sjanse(.5); return i ? { type: "valg", sp: `Hva er hovedstaden i ${x[1]}?`, svar: x[3], feil: r.trekk(l.filter(y => y !== x), 3).map(y => y[3]), sprak: "en", hint: `Tenk på ${x[6]}. Hovedstaden begynner på ${x[3][0]}.`, losning: `${en("The capital of " + x[0] + " is " + x[3])}. {en:Capital} betyr «hovedstad».` } : { type: "par", sp: "Finn hovedstaden.", par: r.trekk(l, 4).map(y => [y[2] + " " + y[1], y[3]]), hint: "Ta de du kjenner, først.", losning: "{en:Capital} betyr «hovedstad»." }; };
const laPenger = r => { const g = r.trekk([["pounds", ["the United Kingdom"]], ["dollars", ["the United States", "Canada", "Australia", "New Zealand"]], ["euros", ["Ireland"]], ["rupees", ["India"]], ["kroner", ["Norway"]]], 1)[0], ok = r.av(g[1]); return { type: "valg", sp: `Hva betaler de med i ${{ "the United Kingdom": "Storbritannia", "the United States": "USA", Ireland: "Irland", Norway: "Norge" }[ok] || ok}?`, svar: g[0], feil: r.trekk(["pounds", "dollars", "euros", "rupees", "kroner"].filter(y => y !== g[0]), 3), sprak: "en", hint: "Se for deg sedlene og myntene.", losning: `${en(`In ${ok} people pay with ${g[0]}.`)}` }; };
const laHv = k => r => { const x = r.av(k < 3 ? HVD4.slice(0, 11) : HVD4); return { type: "valg", sp: x[0], svar: x[1], feil: L(x[2]), hint: "Tenk på hva du har sett, hørt eller lest.", losning: x[3] }; };
const laUk = k => r => { const x = r.av(UKUS); if (k < 4 || r.sjanse(.4)) { if (r.sjanse(.5)) { const l = r.trekk(UKUS, 4); return { type: "par", sp: "Britisk og amerikansk engelsk: Hva betyr det samme?", par: l.map(y => ["🇬🇧 " + y[1], "🇺🇸 " + y[2]]), sprak: "en", hint: "Noen er nesten like. Andre er helt ulike ord.", losning: l.map(y => `${en(y[1])} = ${en(y[2])} (${y[0]})`).join("\n") }; } const i = r.hel(1, 2), a = r.trekk(UKUS.filter(y => y !== x), 2); return { type: "valg", sp: /farge|favoritt|grå|pysj|mamma/.test(x[0]) ? `Hvordan skriver de «${x[0]}» i ${i === 1 ? "Storbritannia" : "USA"}?` : `Hvilket ord for «${x[0]}» er vanligst i ${i === 1 ? "Storbritannia" : "USA"}?`, svar: x[i], feil: [x[3 - i], ...a.map(y => y[i])], sprak: "en", hint: "To av ordene betyr det samme. Hvilket av dem hører til i det landet?", losning: `🇬🇧 ${en(x[1])}, 🇺🇸 ${en(x[2])}` }; } const l = r.trekk(UKUS, 3); return { type: "sorter", sp: "Britisk eller amerikansk?", kurver: ["🇬🇧 Britisk", "🇺🇸 Amerikansk"], ting: r.bland(l.flatMap(y => [[y[1], 0], [y[2], 1]])), sprak: "en", hint: `Ordene hører sammen to og to: ${og(l.map(y => y[0]))}.`, losning: l.map(y => `${y[0]}: 🇬🇧 ${en(y[1])}, 🇺🇸 ${en(y[2])}`).join("\n") }; };
// Fortell om Norge på engelsk: riktig forklaring til hva
const NORGE = R(`matpakke#A simple lunch, often bread with cheese, that you bring from home.#A place where you buy food.|A bag of sweets.|A hot lunch that the teachers make for everybody in the school.
bunad#Traditional clothes that people wear on special days.#A kind of boat.|A warm soup.|Warm clothes that children wear when they play in snow.
brunost#Brown cheese that tastes a little sweet.#A brown bear.|Dark chocolate cake with nuts and brown sugar.|A kind of bread.
søttende mai#Norway's national day. Children walk in parades and eat ice cream.#The first day of the summer holiday.|A day when everybody goes skiing.|The day before Christmas.
hytte#A small house in the mountains or by the sea.#A hat made of wool.|A big hotel in the city with a swimming pool.|A tent for one person.
påske på fjellet#Going skiing and eating oranges in the Easter holiday.#Swimming in the sea in July.|A party in the city in winter.|A film about Easter.
midnattssol#In the north the sun doesn't go down at night in summer.#A lamp for dark evenings.|In the north it is dark all day in the middle of winter.|A song about the moon.
fjord#A long, deep arm of the sea between mountains.#A small lake in the forest where people go fishing.|A river under the ground.|A car from the west coast.
lefse#Soft, thin and flat bread, often with butter and sugar.#A fish from the north.|A kind of wool.|A glass of milk.
lussekatt#A yellow bun that people eat on the 13th of December.#A black cat that brings presents on the 13th of December.|A cold drink in the summer.|A doll made of paper.
dugnad#People work together for free to clean or fix something.#A game with a ball.|A kind of bus.|A day when nobody has to work and everybody sleeps late.
barnetog#Schoolchildren walk together with flags and music.#A small train for children that drives around in the zoo.|A bus to school.|A race for babies.
friluftsliv#Spending time outside in nature, in all kinds of weather.#Playing computer games.|Flying to another country in the summer to find warm weather.|Sleeping all day.`);
const laNorge = r => { const x = r.av(NORGE); return r.sjanse(.6) ? { type: "valg", sp: `En engelsk venn spør: Hva er «${x[0] === "søttende mai" ? "17. mai" : x[0]}»? Hva svarer du?`, svar: x[1], feil: L(x[2]), sprak: "en", hint: "Let etter ett ord i hvert svar som du kjenner.", losning: en(x[1]) } : { type: "valg", sp: "Hva er det som blir forklart på engelsk?", fig: F.ark(en(x[1])), svar: stor1(x[0]).replace("Søttende mai", "17. mai"), feil: r.trekk(NORGE.filter(y => y !== x && !(/søtt|barnetog/.test(x[0]) && /søtt|barnetog/.test(y[0]))), 3).map(y => stor1(y[0]).replace("Søttende mai", "17. mai")), hint: "Hvilke ord kjenner du igjen i forklaringen?", losning: `${en(x[1])}` }; };
const laSkoledag = [
  { t: "Lunch around the world", e: "🥪🍛", x: `Ruby, Australia: "We eat outside. We must wear a hat when we play in the sun. No hat, no play!"
Arjun, India: "My lunch box has three floors: rice, vegetables and flat bread. I share it with my friends."
Jack, England: "I have a hot lunch at school. On Fridays it's fish and chips."
Ingrid, Norway: "I bring a packed lunch from home. It's bread with brown cheese."`, q: [
    { type: "par", sp: "Hvem spiser hva?", par: [["Arjun", "rice and vegetables"], ["Jack", "fish and chips on Fridays"], ["Ingrid", "bread with brown cheese"]], sprak: "en", hint: HT, losning: "Finn navnet, og les det som står rett etter." },
    Qn("Hvorfor må Ruby ha hatt?", "Sola er sterk.", "Det er kaldt.|Det er skoleuniform.|Det er karneval.", "{en:We must wear a hat when we play in the sun.}"),
    Qn("Hva betyr {en:three floors} om matboksen?", "At den har tre etasjer", "At den ligger på gulvet|At den er tre år gammel|At den er til tre personer", "{en:Floor} er gulv eller etasje. Matboksen har tre lag oppå hverandre."),
    Qe("Who gets hot food from the school?", "Jack", "Ruby|Arjun|Ingrid", "{en:I have a hot lunch at school.}")] },
  { t: "Two schools", e: "🏫🏫", x: `Hanna moved from Norway to England last year. "In England I wear a uniform: a grey skirt and a red jumper," she says. "It's strange, but I never have to think about what to wear!"
In her old school, everybody went outside at break, even in the rain. In her new school they stay inside when it rains.
"In Norway I called my teacher Lars. Here I say Mr Patel. Once I called him Mum by mistake. That happens in every country!"`, q: [
    { type: "sorter", sp: "Hvor er det slik?", kurver: ["🇳🇴 Den norske skolen", "🇬🇧 Den engelske skolen"], ting: [["a uniform", 1], ["outside in the rain", 0], ["Mr Patel", 1], ["Lars", 0]], sprak: "en", hint: HT, losning: "I Norge gikk alle ut selv om det regnet, og læreren het Lars. I England har Hanna uniform og sier {en:Mr Patel}." },
    Qn("Hva liker Hanna med uniformen?", "Hun slipper å tenke på hva hun skal ha på seg.", "Den er varm.|Den er blå.|Den er norsk.", "{en:I never have to think about what to wear!}"),
    Qn("Hva betyr {en:by mistake}?", "Ved en feil", "Med vilje|For moro skyld|Hver dag", "Hun mente ikke å kalle læreren {en:Mum}. Det glapp ut!"),
    Qn("Hva mener Hanna skjer i alle land?", "At noen kaller læreren «mamma»", "At det regner i friminuttet|At alle har uniform|At læreren heter Lars", "{en:That happens in every country!}")] },
  { t: "A letter from Jamaica", e: "🇯🇲🥁", x: `Hi Oscar,
Greetings from Jamaica! It is 30 degrees today, and it is January.
You asked about our language. At school we speak and write English. At home and with friends I speak Patois. It has many English words, but it sounds very different. "Mi deh yah" means "I'm here" or "I'm fine".
Do you speak like your books, or do you have a dialect, too?
Your friend, Shanice`, q: [
    Qe("When does Shanice speak Patois?", "At home and with friends", "Only at school|Never|When she writes to Oscar", "{en:At home and with friends I speak Patois.}"),
    Qn("Hva er rart for en nordmann i brevet?", "At det er 30 grader i januar", "At hun går på skole|At hun har venner|At hun skriver brev", "I Norge er det vinter i januar. På Jamaica er det varmt hele året."),
    Qn("Hva lurer Shanice på?", "Om Oscar har en dialekt", "Om Oscar liker bøker|Om Oscar kan svømme|Om Oscar vil flytte", "{en:Do you speak like your books, or do you have a dialect, too?}"),
    Qn("Hvor bor Shanice?", "På Jamaica", "I England|I Norge|I Australia", "{en:Greetings from Jamaica!}")] },
  { t: "Kia ora!", e: "🇳🇿🥝", x: `Did you know that "kiwi" has three meanings in New Zealand?
First, it is a brown bird with a long beak. It can't fly, and it sleeps during the day.
Second, people from New Zealand call themselves Kiwis.
And third, it is a fruit, but in New Zealand they usually say kiwifruit. If you say "I ate a kiwi", people may look at you in a funny way!
The word comes from the Māori language, and so does the greeting "Kia ora".`, q: [
    FV("Hva kan {en:kiwi} bety?", "a bird|a person from New Zealand|a fruit", "a greeting|a language", "Teksten nevner tre betydninger: {en:First … Second … And third …}"),
    Qn("Hvorfor kan folk se rart på deg hvis du sier {en:I ate a kiwi}?", "De kan tro at du har spist en fugl.", "Kiwi er giftig.|Ingen liker kiwi.|De forstår ikke engelsk.", "{en:Kiwi} er først og fremst fuglen i New Zealand."),
    Qe("When does the bird sleep?", "During the day", "At night|All winter|Never", "{en:It sleeps during the day.}"),
    Qn("Hvilket språk kommer ordet {en:kiwi} fra?", "Maori", "Engelsk|Norsk|Fransk", "{en:The word comes from the Māori language.}")] }
];
const laLes = r => lesT(laSkoledag, 3, r, 4, 1);
ferdighet({
  id: "e4-land", fag: "engelsk", trinn: 4, kap: SG, navn: "Jorda rundt på engelsk", ikon: "🌍", om: "Land der de snakker engelsk, og hvordan de lever der. Og hva kan du fortelle om Norge?",
  forklar: () => [
    { t: "Engelsk snakkes i *veldig* mange land. I noen er det det vanligste språket, og i andre bruker folk engelsk sammen med flere språk.", f: em("🇬🇧🇮🇪🇺🇸🇨🇦"), },
    { t: "Folk lever ikke likt selv om de snakker samme språk. I Australia feirer mange jul på *stranda*, for der er det sommer i desember!", f: kort([["🎅", ["December"]], "+", ["🏖️", ["beach"]]]) },
    { t: "Også språket er litt forskjellig. En heis er {en:a lift} i London og {en:an elevator} i New York. Begge er riktige!", f: F.tabell([["🇬🇧", "🇺🇸"], [en("lift"), en("elevator")], [en("autumn"), en("fall")], [en("sweets"), en("candy")]]) },
    { t: "I Storbritannia kjører de på **venstre** side. Se til *høyre* først når du skal over gata, og så til venstre!", f: em("👀➡️🚗") },
    { t: "Folk er forskjellige i alle land, så ikke alle briter drikker te, og ikke alle nordmenn går på ski! Når du møter noen, er det best å *spørre*.", f: chat([["You", "Do you like tea?"], ["Jack", "No, I hate it! Do you ski?"], ["You", "I always fall!"]]) }
  ],
  oppgave: (n, r) => r.av({ 1: [laGaate, laHv(1), laPar, laGaate, laPenger], 2: [laGaate, laHv(2), laUk(2), laPenger, laNorge], 3: [laBy, laHv(3), laUk(3), laNorge, laGaate], 4: [laLes, laUk(4), laHv(4), laNorge, laBy], 5: [laLes, laLes, laNorge, laUk(5), laHv(5)] }[n])(r)
});

/* ---------- Ord på reise ---------- */
// ord # norsk # språk # hva det betød eller hvorfor # bilde
const REISE4 = R(`robot#robot#tsjekkisk#Ordet ble brukt i et tsjekkisk teaterstykke for rundt hundre år siden. Det kommer av et ord for hardt arbeid.#🤖
karate#karate#japansk#På japansk betyr det «tom hånd». Du kjemper uten våpen.#🥋
emoji#emoji#japansk#På japansk er det satt sammen av «bilde» og «skrifttegn».#😀
sushi#sushi#japansk#Ris med for eksempel fisk er en japansk rett.#🍣
origami#origami#japansk#Det betyr «å brette papir».#🦢
tsunami#tsunami#japansk#Det er satt sammen av «havn» og «bølge».#🌊
kindergarten#barnehage#tysk#På tysk betyr det «barnehage», akkurat som på norsk.#🧒
hamburger#hamburger#tysk#Det betyr «fra byen Hamburg».#🍔
sauna#badstue#finsk#Badstuer er veldig vanlige i Finland.#🧖
yoghurt#yoghurt#tyrkisk#Ordet har å gjøre med å bli tykk.#🥣
ski#ski#norsk#Engelsk har lånt ordet av oss!#🎿
fjord#fjord#norsk#Engelsk har lånt ordet av oss!#🏞️
slalom#slalåm#norsk#Det kommer av «sla» (skrå bakke) og «låm» (spor).#⛷️
shampoo#sjampo#hindi#Det kommer av et ord for å massere.#🧴
pyjamas#pysjamas#hindi#Der betyr det omtrent «klær til beina».#🛌
bungalow#bungalow#hindi#Det betydde et hus fra Bengal.#🏡
pizza#pizza#italiensk#Mange matord kommer fra Italia.#🍕
spaghetti#spagetti#italiensk#Det betyr «små snorer».#🍝
piano#piano#italiensk#På italiensk kan {en:piano} også bety «svakt». Pianoet kan spille både svakt og sterkt.#🎹
umbrella#paraply#italiensk#Det kommer av et ord som betyr «liten skygge».#☂️
ballet#ballett#fransk#Mange ord om dans kommer fra fransk.#🩰
restaurant#restaurant#fransk#Ordet er det samme på mange språk.#🍽️
kangaroo#kenguru#et aboriginsk språk i Australia#Et urfolk nordøst i landet kalte en stor kenguru noe som lignet på «gangurru».#🦘
koala#koala#et aboriginsk språk i Australia#Språket ble snakket der byen Sydney ligger i dag.#🐨
chocolate#sjokolade#nahuatl i Mexico#Aztekerne snakket nahuatl. De drakk sjokolade!#🍫
tomato#tomat#nahuatl i Mexico#Tomaten kom til Europa fra Amerika.#🍅
guitar#gitar#spansk#Ordet har reist fra gresk, via spansk.#🎸
mosquito#mygg#spansk#Det betyr «liten flue».#🦟
sofa#sofa#arabisk#Det var først en benk med puter.#🛋️
giraffe#sjiraff#arabisk#Det arabiske ordet er omtrent {en:zarafa}.#🦒`);
const SPRAAK = ["japansk", "tysk", "finsk", "tyrkisk", "norsk", "hindi", "italiensk", "fransk", "spansk", "arabisk", "nahuatl i Mexico", "et aboriginsk språk i Australia"];
// På de første nivåene: bare ord der tingen selv gir et hint om språket
const LETT4 = /^(karate|sushi|origami|emoji|kindergarten|hamburger|sauna|ski|fjord|slalom|pizza|spaghetti|ballet|kangaroo|koala|tsunami)$/;
const oFra = lett => r => { const x = r.av(lett ? REISE4.filter(y => LETT4.test(y[0])) : REISE4), k = r.trekk(SPRAAK.filter(y => y !== x[2] && !(x[0] === "guitar" && /arab/.test(y)) && !(x[0] === "sofa" && /tyrk|fransk|italiensk/.test(y)) && !(x[0] === "giraffe" && /fransk|italiensk/.test(y)) && !(/ballet/.test(x[0]) && y === "italiensk") && !(x[0] === "chocolate" && y === "spansk") && !(x[0] === "tomato" && y === "spansk") && !(x[0] === "pyjamas" && /arab|tyrk/.test(y))), 3); return { type: "valg", sp: `Hvilket språk har engelsk fått ordet ${en(x[0])} fra?`, fig: em(x[4]), svar: stor1(x[2]), feil: k.map(stor1), hint: "Hvor i verden er tingen vanlig, eller hvor ble den først kjent?", losning: `${en(stor1(x[0]))} kommer fra ${x[2]}. ${x[3]}` }; };
const oNorsk = r => { const l = r.trekk(REISE4.filter(x => x[0] !== x[1]), 4); return { type: "par", sp: "Finn det norske ordet.", par: l.map(x => [en(x[0]), x[1]]), hint: "Si det engelske ordet høyt. Noen ligner på norsk. Ta dem først.", losning: l.map(x => `${en(x[0])} = ${x[1]} (fra ${x[2]})`).join("\n") }; };
const oHvorfor = r => { const x = r.av(R(`karate#tom hånd#lang pinne|rød jakke|stor fot#japansk
origami#å brette papir#å male bilder|å drikke te|å gå tur#japansk
spaghetti#små snorer#varm suppe|rød saus|store fat#italiensk
umbrella#liten skygge#stor regnbue|våt hatt|lang stokk#italiensk
mosquito#liten flue#stor fugl|varm natt|lang nese#spansk
hamburger#fra byen Hamburg#kjøtt av skinke|rundt brød|fra en kafé#tysk
kindergarten#barnehage#kjøkkenhage|barnebok|leketøysbutikk#tysk
tsunami#havnebølge#stor vind|dyp grop|varmt hav#japansk
shampoo#å massere#å bade|å tørke håret|å klippe seg#hindi`)); return { type: "valg", sp: `Ordet ${en(x[0])} kommer fra ${x[3]}. Hva betydde det der?`, svar: stor1(x[1]), feil: L(x[2]).map(stor1), hint: "Tenk på hvordan tingen ser ut, eller hva man gjør med den.", losning: `På ${x[3]} betyr det omtrent «${x[1]}».` }; };
// norsk # engelsk # tysk # svensk # nederlandsk
const SLEKT4 = R(`hus#house#Haus#hus#huis
vann#water#Wasser#vatten#water
mor#mother#Mutter#mor, moder#moeder
finger#finger#Finger#finger#vinger
fisk#fish#Fisch#fisk#vis
sommer#summer#Sommer#sommar#zomer
bok#book#Buch#bok#boek
eple#apple#Apfel#äpple#appel
sol#sun#Sonne#sol#zon
arm#arm#Arm#arm#arm
natt#night#Nacht#natt#nacht
melk#milk#Milch#mjölk#melk
katt#cat#Katze#katt#kat
grønn#green#grün#grön#groen
ni#nine#neun#nio#negen
navn#name#Name#namn#naam
stein#stone#Stein#sten#steen
snø#snow#Schnee#snö#sneeuw`);
const oSlekt = r => { const x = r.av(SLEKT4), rx = r.hel(0, 1), a = r.trekk(SLEKT4.filter(y => y !== x), 3); return rx ? { type: "valg", sp: "Ord i samme «familie» ligner. Hva betyr ordene?", fig: F.tabell([["Tysk", x[2]], ["Svensk", x[3]], ["Nederlandsk", x[4]]]), svar: x[1], feil: a.map(y => y[1]), sprak: "en", hint: "Les ordene høyt. Hvilket norsk eller engelsk ord ligner?", losning: `De betyr «${x[0]}», på engelsk ${en(x[1])}. Språkene er i slekt!` } : (() => { const l = r.trekk(SLEKT4, 4); return { type: "par", sp: "Hvilket tysk ord hører til det engelske?", par: l.map(y => [en(y[1]), y[2]]), hint: "Se på første bokstav, og si ordene høyt.", losning: l.map(y => `${en(y[1])} = ${y[2]} = ${y[0]}`).join("\n") }; })(); };
const VIK = R(`wing#vinge#wing|tail|beak
root#rot#root|leaf|branch
skin#skinn#skin|hair|bone
skirt#skjorte#skirt|shoe|hat
knife#kniv#knife|spoon|cup
window#vindauga (vind-øye)#window|door|wall
leg#legg#leg|arm|ear
husband#husbond#husband|uncle|friend
Thursday#Torsdag, dagen til guden Tor#Thursday|Tuesday|Saturday
Friday#Fredag, dagen til gudinnen Frigg#Friday|Monday|Sunday
cake#kake#cake|bread|soup
ugly#uggelig, skummel#ugly|pretty|funny`);
const oVik = r => { const x = r.av(VIK); return /day$/.test(x[0]) ? { type: "valg", sp: `Hvilken dag er oppkalt etter ${/Tor,|Tor$/.test(x[1]) ? "guden **Tor**" : "gudinnen **Frigg**"}?`, svar: x[0], feil: L(x[2]).slice(1), sprak: "en", hint: "Hva heter dagen på norsk? Si dagene på engelsk høyt.", losning: `${en(x[0])} er ${x[1].split(",")[0].toLowerCase()} på norsk. Engelsk brukte et lignende gudenavn.` } : { type: "valg", sp: `Vikingene tok med seg ord til England. Hvilket engelsk ord er i slekt med «${x[1]}»?`, svar: x[0], feil: L(x[2]).filter(y => y !== x[0]), sprak: "en", hint: "Hvilket ord ligner mest?", losning: `${en(x[0])} har samme opphav som «${x[1]}»${x[0] === "skirt" ? ", men i dag betyr det «skjørt»" : ""}. For over tusen år siden bodde det mange fra Norden i England.` }; };
const NOYT = R(`computer#datamaskin
weekend#helg
team#lag
quiz#spørrelek
smoothie#fruktdrikk
keeper#målvakt
skateboard#rullebrett
sandwich#smørbrød
email#e-post
baby#spedbarn
online#på nett`);
const oLaan = r => { const x = r.av(NOYT), l = r.trekk(NOYT, 4); return r.sjanse(.5) ? { type: "par", sp: "Vi låner mange ord fra engelsk. Finn det norske ordet som betyr det samme.", par: l.map(y => [en(y[0]), y[1]]), hint: "Hva ville du sagt hvis du ikke fikk bruke det engelske ordet?", losning: l.map(y => `${en(y[0])} – ${y[1]}`).join("\n") } : { type: "valg", sp: `Hvilket norsk ord kan du bruke i stedet for ${en(x[0])}?`, svar: stor1(x[1]), feil: r.trekk(NOYT.filter(y => y !== x), 3).map(y => stor1(y[1])), hint: "Hva betyr ordet? Prøv å si det helt på norsk.", losning: `${en(stor1(x[0]))} er det samme som ${x[1]}.` }; };
const LUMSK4 = R(`I got a gift from my aunt.#Gift betyr «gave» på engelsk.#gift#gave#gift (farlig stoff)|ekteskap|god kake
He is a chef in a big hotel.#Sjef heter {en:boss} på engelsk.#chef#kokk#sjef|gjest|vaskehjelp
The rabbit is in the barn.#Barn heter {en:children} på engelsk.#barn#låve#barn|bur|skog
Please wait. I'll be there eventually.#Eventuelt heter {en:possibly} på engelsk.#eventually#til slutt#eventuelt|aldri|med en gang
She has a pain in her back.#Bekk heter {en:stream}, og bak heter {en:behind}.#back#rygg#bak|bekk|sekk
What a nice blanket!#Blank heter {en:shiny} på engelsk.#blanket#teppe#blankt ark|flagg|bord
The boys are in the hall.#Hal heter {en:slippery} på engelsk.#hall#gang eller sal#glatt is|hall av speil|hull
I sat on a stool.#Stol heter {en:chair}. En {en:stool} har ikke ryggstøtte.#stool#krakk#stol|sofa|stige
The fabric is soft.#Fabrikk heter {en:factory} på engelsk.#fabric#stoff#fabrikk|farge|fjær`).filter(x => x[2] !== "hall");
const oLumsk = r => { const x = r.av(LUMSK4); return { type: "valg", sp: `Pass på, dette ordet er en lurendreier! Hva betyr ${en(x[2])}?`, fig: F.ark(en(x[0])), svar: stor1(x[3]), feil: L(x[4]).map(stor1), hint: "Ordet ligner på et norsk ord, men det betyr noe annet. Se på setningen.", losning: `${en(stor1(x[2]))} betyr «${x[3]}». ${x[1].replace(/^Gift betyr «gave» på engelsk\.$/, "På norsk er gift noe farlig, så ikke bland dem!")}` }; };
ferdighet({
  id: "e4-ordreise", fag: "engelsk", trinn: 4, kap: SG, navn: "Ord på reise", ikon: "🧳", om: "Ord reiser fra språk til språk. Hvor kommer robot, sjampo og kenguru fra?",
  forklar: () => [
    { t: "Ord kan reise! Når folk møtes, handler og flytter, tar de med seg ord fra sitt eget språk.", f: em("🧳🌍💬") },
    { t: "Engelsk har lånt ord fra hele verden. {en:Karate} er japansk, {en:sauna} er finsk, og {en:ski} er **norsk**!", f: kort([["🥋", ["karate"]], ["🧖", ["sauna"]], ["🎿", ["ski"]]]) },
    { t: "Vikingene tok med seg ord til England for over tusen år siden. {en:Window} er egentlig «vindauga», altså *vind-øye*. Det var et hull i taket eller veggen.", f: kort([["💨", ["wind"]], "+", ["👁️", ["øye"]], "→", ["🪟", [["window", "rod"]]]]) },
    { t: "Noen språk er i **slekt**, akkurat som mennesker. Norsk, engelsk, tysk, svensk og nederlandsk har samme «oldemor». Derfor ligner ordene.", f: F.tabell([["Norsk", "hus"], ["Engelsk", en("house")], ["Tysk", "Haus"], ["Nederlandsk", "huis"]]) },
    { t: "Pass på lurendreierne! {en:Gift} ligner på et norsk ord, men betyr «gave».", f: kort([["🎁", [["gift", "gronn"]]], ["☠️", [["poison", "rod"]]]]) }
  ],
  oppgave: (n, r) => r.av({ 1: [oNorsk, oFra(true), oLaan, oSlekt], 2: [oFra(true), oLaan, oVik, oNorsk, oSlekt], 3: [oFra(), oHvorfor, oSlekt, oLumsk, oVik], 4: [oFra(), oHvorfor, oLumsk, oSlekt], 5: [oFra(), oLumsk, oHvorfor, oVik] }[n])(r)
});

/* ---------- Skriv selv ---------- */
// bilde # hva du skal skrive om # nyttige ord # fire setninger som eksempel
const SKR4 = R(`🌞#en vanlig dag i livet ditt#get up, breakfast, after school, go to bed#I get up at seven o'clock.#After breakfast I walk to school with my brother.#In the afternoon I play football.#I go to bed at nine.
🧑‍🤝‍🧑#en venn eller en i familien#is called, tall, funny, likes#My cousin is called Amir.#He is ten, and he is very funny.#He likes chess and spicy food.#We always laugh when we are together.
🏘️#stedet der du bor#village, city, near, there is#I live in a small village.#There is a shop and a football pitch.#My school is near the river.#In winter we have a lot of snow.
🍲#en rett du kan lage, eller vil lære å lage#cut, mix, put, delicious#I can make tomato soup.#First, I cut the onions and tomatoes.#Then I put everything in a big pot.#It is delicious with bread.
🦉#et dyr du vet noe om#lives, eats, can, has#The owl lives in the forest.#It has big eyes and soft wings.#It can turn its head almost all the way around.#It eats mice at night.
⛄#den beste årstiden#favourite, because, weather, wear#My favourite season is winter.#I like it because we can go skiing.#The weather is cold, so I wear a thick jumper.#In the evening we drink hot chocolate.
🎮#noe du er god til, og noe du vil bli bedre til#good at, better, practise, want to#I am good at drawing dragons.#I want to be better at swimming.#I practise every Tuesday.#My dad helps me.
🏖️#den siste ferien din#went, saw, ate, was#Last summer we went to my grandma's house.#We saw a fox in the garden.#I ate ice cream every day.#It was the best holiday ever.
👩‍🚀#det du vil bli når du blir stor#want to be, because, work, help#I want to be a vet when I grow up.#I like animals, and I want to help them.#A vet must know a lot about medicine.#Maybe I will have my own dog, too.
🏠#rommet ditt, eller drømmerommet ditt#bed, window, wall, next to#My dream room is in a tree.#There is a round window next to my bed.#I have a slide instead of stairs.#On the wall there is a map of the stars.
🎂#en feiring i familien din#celebrate, food, guests, sing#In my family we celebrate Eid.#We wear nice clothes and visit our cousins.#There is a lot of good food.#The children get presents.
🤖#en oppfinnelse du skulle ønske fantes#invention, can, help, button#My invention is a homework hat.#When I press the button, it helps me to think.#It can also play music.#It can't do my homework for me.
😡#noe som gjør deg glad, og noe som gjør deg sint#happy, angry, when, because#I am happy when I play with my dog.#I am angry when people are unfair.#Then I go for a walk.#After that I feel better.
📚#ei bok, en film eller en serie du liker#about, main character, exciting, ending#I like a book about a girl and a wolf.#The main character is brave and a bit shy.#It is exciting because they get lost.#The ending made me cry.
🌍#et land du vil besøke#visit, want to see, people speak, food#I want to visit New Zealand.#I want to see a real kiwi.#People speak English and Māori there.#It is very far away, so I must sleep on the plane.
🧘#hva du gjør når du er lei deg#sad, talk to, listen, feel better#When I am sad, I talk to my mum.#Sometimes I listen to quiet music.#My cat sits on my lap.#Then I feel better.`);
const MELD4 = R(`📧#en e-post til en brevvenn i Irland. Fortell om skolen din, og still to spørsmål#Subject: Hello from Norway! Dear Liam, I am ten years old, and I am in Year 5. My school has two hundred pupils and a big playground. We often have lessons outside. My favourite subject is art. What is your favourite subject? Do you wear a uniform? Best wishes, Hanna
🎉#en invitasjon til en klassefest. Fortell når, hvor og hva dere skal gjøre#Dear parents and friends, please come to our class party on Friday the 12th of June at six o'clock. The party is in the school garden. We will sing three songs and play games. Please bring something to eat. We hope to see you! Class 4B
🐕#en plakat om en hund som er blitt borte. Beskriv hunden, og fortell hva folk skal gjøre#Lost dog! Our dog Muffin ran away on Sunday. She is small and brown with white ears. She is very friendly, but she is afraid of bikes. If you see her, please don't run after her. Call us, and we will come at once. Thank you!
🙏#en melding der du sier unnskyld til en venn#Dear Zara, I am sorry that I was angry yesterday. It was not your fault that we lost the game. I was tired and hungry, but that is not a good excuse. Do you want to play again tomorrow? I will bring biscuits. Your friend, Noah
📋#regler for klasserommet ditt, minst fem#Our classroom rules: 1. Be kind to everybody. 2. Raise your hand when you want to speak. 3. Listen when others are talking. 4. Tidy up before you go home. 5. Don't eat in the reading corner. If you forget a rule, just try again!
🏪#en meny til din egen kafé, med navn, retter, priser og en liten beskjed#Welcome to The Hungry Troll! Pancakes with blueberries, £3. Hot soup with bread, £4. Fish cakes and potatoes, £6. Apple juice, £1. We are open from ten to five every day except Mondays. If you are not hungry when you come, you will be when you see our cakes!
⭐#en anmeldelse av noe du har lest, sett eller spilt#My review: I have read a funny book about a boy and a goat. The goat eats everything, even the boy's bed. I liked it because the pictures are great, and I laughed on every page. The ending was a little too fast. I give it four stars out of five.
🗺️#en veibeskrivelse fra skolen til et sted du liker#Go out of the school gate and turn left. Walk past the shop and cross the street. Then go straight on until you see a red house. Turn right after the house. The skatepark is behind the trees. It takes about ten minutes to walk there.
💬#en samtale mellom to som møtes for første gang#Hi! What's your name? – I'm Ella. What's yours? – I'm Kofi. Are you new here? – Yes, we moved here last week. – Do you like football? – Not really, but I love chess. – Me too! Shall we play at lunch? – Great, see you there!
🎁#et takkebrev til noen som har hjulpet deg#Dear Mrs Hill, thank you for helping me when I fell off my bike. You gave me a plaster and a glass of water, and you called my dad. My knee is much better now. My bike is fine, too. I have made a drawing for you. Best wishes, Tom
🇳🇴#en tekst til en turist om hva man bør gjøre i Norge#Welcome to Norway! You should walk in the mountains, but remember good shoes and a warm jumper. Try brown cheese, even if it looks strange. In summer the evenings are very long and light. In winter you can go skiing. People are friendly, but some of us are a bit shy.
📰#en nyhet om noe rart som skjedde på skolen#Goat visits school! Yesterday a goat walked into Oak Hill School during a maths lesson. It ate two books and a pencil case. Nobody was hurt, but the children laughed for an hour. The headteacher gave the goat an apple and called the farmer. Today there is a new sign on the door: No goats.`);
const HIST4 = R(`🔦#The lights went out, and somebody knocked on the window.#The lights went out, and somebody knocked on the window. I held my breath. We live on the third floor! I took my torch and opened the curtain. Outside sat an owl with a small letter in its beak. "Wrong address," said the owl when it saw me. It flew away, but it dropped the letter. Now I have a map to a place that doesn't exist.
🏝️#When I woke up, my bed was floating on the sea.#When I woke up, my bed was floating on the sea. My cat sat on my pillow and looked very angry. I used my blanket as a sail, and the wind took us to a small island. There we met a crab who sold hot chocolate. "One sock, please," he said. I paid with my left sock. Then the wind turned and blew us home.
🐘#Nobody believed me when I said there was an elephant in our garage.#Nobody believed me when I said there was an elephant in our garage. "Very funny," said Dad, and he went out to get the car. A minute later he came back. He was wet from head to toe. "There is an elephant in our garage," he said. We gave her all our apples and called the zoo. They came with a big lorry, and she waved goodbye with her trunk.
⏳#I found a watch that could stop time.#I found a watch that could stop time. I tried it at school, right before the test. Everybody stood as still as stones. I had time to read the whole book! But it was lonely when nobody could laugh at my jokes. So I started time again and gave the watch to my teacher. She has never been late since.
🧙#The new neighbour had a hat, a broom and eleven cats.#The new neighbour had a hat, a broom and eleven cats. We were sure that she was a witch. My sister and I hid behind the fence and watched her. She used the broom to sweep the stairs. She used the hat to keep the sun out of her eyes. How boring! But when it got dark, all the cats began to sing.
📦#A big box stood outside our door, and it was breathing.#A big box stood outside our door, and it was breathing. There was no name on it, only the words THIS WAY UP. I put my ear to the side. Somebody inside was humming a song. I opened the lid slowly. It was my grandad! He had travelled all the way from Scotland because he wanted to surprise me. "I need tea," he said.
🌲#In the middle of the forest there was a red telephone box, and the phone was ringing.#In the middle of the forest there was a red telephone box, and the phone was ringing. I looked around, but I was alone. So I answered it. "Hello, this is the forest," said a deep voice. "Somebody left a plastic bag by the river. Can you help me?" I found the bag and took it home. The next day the phone box was gone, but there were strawberries on my stairs.
🧊#The snowman I built yesterday was standing in the kitchen.#The snowman I built yesterday was standing in the kitchen. "It's freezing outside," he said, and he opened the fridge. I told him that it was warm in here and that he would melt. He thought about it for a while. Then he climbed into the freezer, between the peas and the ice cream. He still lives there. In July he comes out to play for five minutes.
🎻#The old violin could only play one song, but it was magic.#The old violin could only play one song, but it was magic. Everybody who heard it began to tell the truth. The baker said that his bread was from yesterday. My brother said that he had eaten my chocolate. The mayor said that she was afraid of ducks. We laughed a lot that day. Then I put the violin back in its case, just to be safe.
🐟#My goldfish looked at me and said, "We need to talk."#My goldfish looked at me and said, "We need to talk." I dropped my toast. "It's about the castle in my bowl," said the fish. "It's too small, and it is pink." So we went to the shop together. I carried him in a jar. He chose a blue castle with a tower. Since then he hasn't said a word, but he smiles every morning.`);
const MAL4 = { 1: ["Skriv **to** setninger på engelsk om", 2, 7], 2: ["Skriv **tre** setninger på engelsk om", 3, 12], 3: ["Skriv en liten tekst (minst **fire** setninger) på engelsk om", 4, 18] };
ferdighet({
  id: "e4-skriv", fag: "engelsk", trinn: 4, kap: SG, navn: "Skriv din egen tekst", ikon: "🖊️", om: "Fortell om deg selv, skriv e-poster og finn på historier på engelsk.", lang: true, uprovd: true, unike: 10,
  forklar: () => [
    { t: "Når du skal skrive, begynner du med **ideene**, ikke med skrivereglene. Hva vil du fortelle? Skriv noen stikkord først.", f: punkter(["my cousin Amir", "funny, ten years old", "chess + spicy food"]) },
    { t: "Lag *en setning* av hvert stikkord. Korte setninger er helt fint!", f: F.ark(en("My cousin is called Amir. He is ten. He is funny. He likes chess."), { farge: "bla" }) },
    { t: "Bind så noen av setningene sammen med {en:and, but, because} eller {en:so}. Da blir teksten finere å lese.", f: setn(["He is ten, ", ["and", "rod"], " he is very funny."], 25) },
    { t: "Vis rekkefølgen med små ord: {en:first, then, after that, in the end}.", f: F.brikker(["First", "Then", "In the end"], { farger: ["bla", "gronn", "oransje"] }) },
    { t: "Fortell gjerne hva du **synes**: {en:I think …} (jeg synes), {en:My favourite … is …}. Det er *din* tekst!", f: chat([["You", "I think the ending was too sad."], ["Ella", "Really? I loved it!"]]) },
    { t: "Les til slutt høyt for deg selv. Hører du at noe mangler? Sjekk {en:he/she + -s}, stor {en:I} og punktum.", f: F.tabell([["Sjekk", "Eksempel"], ["**-s** etter {en:he, she, it}", en("She likes")], ["stor {en:I}", en("and I like")], ["fortid", en("Yesterday we went")]]) }
  ],
  oppgave(n, r) {
    const sj = ["Hver setning begynner med stor bokstav og slutter med punktum, spørsmålstegn eller utropstegn.", "Ordet {en:I} har stor bokstav."], s3 = "Verbet har **-s** når jeg skriver om {en:he, she} eller {en:it}.";
    if (n < 4) { const x = r.av(SKR4), [m, ant2, min] = MAL4[n]; return { type: "fri", sp: `${m} ${x[1]}.\nDu kan bruke: ${x[2].split(", ").map(en).join(", ")}`, fig: em(x[0]), sjekk: [...sj, ...(n > 1 ? [s3] : []), ...(n > 2 ? ["Jeg har bundet sammen minst to setninger med {en:and, but, because} eller {en:so}."] : [])], eksempel: en(x.slice(3, 3 + ant2).join(" ")), min }; }
    if (n === 4) { const x = r.av(MELD4); return { type: "fri", sp: `Skriv ${x[1]}. Skriv på engelsk.`, fig: em(x[0]), sjekk: ["Den som leser, får vite alt det viktigste.", ...sj.slice(0, 1), s3, "Jeg har lest teksten høyt for meg selv."], eksempel: en(x[2]), min: 30 }; }
    const x = r.av(HIST4); return { type: "fri", sp: `Historien begynner slik. Skriv resten!\n${en(x[1])}`, fig: em(x[0]), start: x[1] + " ", sjekk: ["Historien har en begynnelse, noe som skjer, og en slutt.", "Jeg bruker fortid, for eksempel {en:was, went} og {en:said}.", "Jeg har brukt minst to av ordene {en:first, then, suddenly, but, because, in the end}.", sj[0]], eksempel: en(x[2]), min: 45 };
  }
});
}
