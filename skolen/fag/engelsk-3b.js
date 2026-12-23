/* Stjernereisen: engelsk, 3. trinn (del 2). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-3.js. */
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
   BYGG SETNINGER
   ============================================================ */
const SE = "Bygg setninger", SF = "Lytt, les og skriv";
/* ---------- Én eller flere ---------- */
// bilde # entall # flertall # norsk entall # norsk flertall # regel (s, es, ies, x = uregelmessig)
const FLT = R(`🐱#cat#cats#katt#katter#s
🐶#dog#dogs#hund#hunder#s
🚗#car#cars#bil#biler#s
📖#book#books#bok#bøker#s
🌳#tree#trees#tre#trær#s
🍎#apple#apples#eple#epler#s
🥚#egg#eggs#egg#egg#s
🎈#balloon#balloons#ballong#ballonger#s
🔑#key#keys#nøkkel#nøkler#s
🐘#elephant#elephants#elefant#elefanter#s
🍊#orange#oranges#appelsin#appelsiner#s
☂️#umbrella#umbrellas#paraply#paraplyer#s
🐙#octopus#octopuses#blekksprut#blekkspruter#es
🚌#bus#buses#buss#busser#es
📦#box#boxes#eske#esker#es
🦊#fox#foxes#rev#rever#es
👗#dress#dresses#kjole#kjoler#es
🥪#sandwich#sandwiches#smørbrød#smørbrød#es
⌚#watch#watches#armbåndsur#armbåndsur#es
🍑#peach#peaches#fersken#ferskener#es
🍓#strawberry#strawberries#jordbær#jordbær#ies
👶#baby#babies#baby#babyer#ies
🍒#cherry#cherries#kirsebær#kirsebær#ies
🦷#tooth#teeth#tann#tenner#x
🦶#foot#feet#fot#føtter#x
🐭#mouse#mice#mus#mus#x
🧒#child#children#barn#barn#x
👩#woman#women#kvinne#kvinner#x
👨#man#men#mann#menn#x
🐑#sheep#sheep#sau#sauer#x`);
const VOK = /^[aeiou]/, art = o => VOK.test(o) ? "an" : "a", REGEL = { s: "De fleste ord får bare **-s** i flertall.", es: "Ord som slutter på **s, x, ch** eller **sh**, får **-es**. Da går det an å si dem.", ies: "Når ordet slutter på konsonant + **y**, blir **y** til **ies**.", x: "Dette ordet er spesielt. Det må du lære utenat." };
const galFlt = x => [...new Set({ s: [x[2] + "es", x[1] + "z", x[1] + "'s"], es: [x[1] + "s", x[1], x[1] + "ies"], ies: [x[1] + "s", x[1].slice(0, -1) + "is", x[1] + "es"], x: [x[1] + "s", x[1] + "es", x[2] + "s"] }[x[5]])].filter(y => y !== x[2] && y !== x[1]);
const AAN = R(`I have [a|an] red bike.#Jeg har en rød sykkel.
She is eating [an|a] apple.#Hun spiser et eple.
There is [an|a] egg in the box.#Det er et egg i esken.
He has got [a|an] dog.#Han har en hund.
I can see [an|a] elephant.#Jeg kan se en elefant.
This is [a|an] banana.#Dette er en banan.
Take [an|a] umbrella with you.#Ta med deg en paraply.
We live in [an|a] old house.#Vi bor i et gammelt hus.
It is [a|an] yellow car.#Det er en gul bil.
Would you like [an|a] orange?#Vil du ha en appelsin?
My aunt is [a|an] teacher.#Tanta mi er lærer.
We saw [an|a] owl in the tree.#Vi så en ugle i treet.
He wears [an|a] orange jumper.#Han har på seg en oransje genser.
It was [a|an] big surprise.#Det var en stor overraskelse.
There is [an|a] ant on my hand.#Det er en maur på hånda mi.
I'd like [an|a] ice cream, please.#Jeg vil gjerne ha en is, takk.
She tells [a|an] funny story.#Hun forteller en morsom historie.
That is [an|a] easy question.#Det er et lett spørsmål.
My uncle drives [a|an] big lorry.#Onkelen min kjører en stor lastebil.
Is it [an|a] island?#Er det en øy?`).map(x => [x[0], x[1], /\[an\|/.test(x[0]) ? "Ordet etter begynner med en vokallyd. Da bruker vi {en:an}." : "Ordet etter begynner med en konsonantlyd. Da bruker vi {en:a}."]);
ferdighet({
  id: "e3-flertall", fag: "engelsk", trinn: 3, kap: SE, navn: "Én eller flere", ikon: "🐈", om: "a cat, an apple, two foxes. Slik lager du flertall.",
  forklar: () => [
    { t: "Når det er *én* ting, bruker vi {en:a}. Det betyr «en», «ei» eller «et». Engelsk har bare ett ord for alt!", f: kort([["🐱", [["a ", "rod"], "cat"]], ["🚗", [["a ", "rod"], "car"]]]) },
    { t: "Begynner ordet med en **vokallyd** (a, e, i, o, u), blir det {en:an}. Prøv å si {en:a apple}. Det stopper i munnen! {en:An apple} glir lett.", f: kort([["🍎", [["an ", "rod"], "apple"]], ["🥚", [["an ", "rod"], "egg"]]]) },
    { t: "Når det er flere, setter vi **-s** bak ordet: {en:one cat, two cats}.", f: kort([["🐱", ["cat"]], "→", ["🐱🐱", ["cat", ["s", "rod"]]]]) },
    { t: "Slutter ordet på **s**, **x**, **ch** eller **sh**, setter vi **-es**: {en:foxes}. Prøv å si «foxs». Det er nesten umulig!", f: kort([["🦊", ["fox"]], "→", ["🦊🦊", ["fox", ["es", "rod"]]]]) },
    { t: "Noen få ord er helt spesielle: {en:foot} blir {en:feet}, og {en:tooth} blir {en:teeth}. Ligner det ikke på fot og *føtter*, tann og *tenner*?", f: F.tabell([["Én", "Flere"], [en("foot"), en("feet")], [en("tooth"), en("teeth")], [en("mouse"), en("mice")], [en("child"), en("children")]]) }
  ],
  oppgave(n, r) {
    const l = FLT.filter(x => n < 2 ? x[5] === "s" : n < 3 ? "s es".includes(x[5]) : n < 4 ? x[5] !== "x" || r.sjanse(.5) : true), x = r.av(n > 3 ? l.filter(y => y[5] !== "s" || r.sjanse(.25)) : l), k = r.hel(2, 6), los = `${en("one " + x[1])}, ${en(eTall(k) + " " + x[2])}. ${REGEL[x[5]]}`;
    const antall = () => { const e = r.sjanse(.35) && n < 3, q = e ? 1 : k; return { type: "valg", sp: "Hva passer til bildet?", fig: F.emoji(x[0], q, { anim: false }), svar: e ? `${art(x[1])} ${x[1]}` : `${eTall(q)} ${x[2]}`, feil: e ? [`two ${x[2]}`, `three ${x[2]}`, `${art(x[1]) === "a" ? "an" : "a"} ${x[1]}`] : [`${art(x[1])} ${x[1]}`, `${eTall(q)} ${galFlt(x)[0]}`, `${eTall(q + 1)} ${x[2]}`].filter(y => y !== `${eTall(q)} ${x[2]}`), sprak: "en", hint: "Tell først. Er det én eller flere?", losning: e ? `Det er én, så vi sier ${en(`${art(x[1])} ${x[1]}`)}.` : los }; };
    const fler = () => ({ type: "valg", sp: `Hva heter ${en(x[1])} i flertall?`, svar: x[2] === x[1] ? x[2] + " (samme ord)" : x[2], feil: x[1] === "sheep" ? ["sheeps", "sheepes", "shoops"] : galFlt(x).slice(0, 3), hint: x[5] === "x" ? "Dette er et av de spesielle ordene." : `Se på slutten av ordet: **${x[1].slice(-1)}**.`, losning: los });
    const aan = () => { const y = r.av(vindu(AAN, n, .7)); return { type: "fyll", sp: "Skal det være {en:a} eller {en:an}?", tekst: y[0], sprak: "en", hint: "Hvilken lyd begynner ordet *etter* hullet med?", losning: `${y[2]} ${en(hel(y[0]))}` }; };
    const sortA = () => { const v = r.trekk(FLT.filter(y => VOK.test(y[1])), 3), c = r.trekk(FLT.filter(y => !VOK.test(y[1])), 3); return { type: "sorter", sp: "Skal det være {en:a} eller {en:an} foran ordet?", kurver: ["a …", "an …"], ting: [...c.map(y => [y[1], 0]), ...v.map(y => [y[1], 1])], sprak: "en", hint: "Begynner ordet med en vokal?", losning: `${en("an")} foran ${og(v.map(y => en(y[1])))}. De begynner med en vokallyd.` }; };
    const sortS = () => { const a = r.trekk(FLT.filter(y => y[5] === "s"), 3), b = r.trekk(FLT.filter(y => y[5] === "es"), 3); return { type: "sorter", sp: "Får ordet **-s** eller **-es** i flertall?", kurver: ["-s", "-es"], ting: [...a.map(y => [y[1], 0]), ...b.map(y => [y[1], 1])], sprak: "en", hint: "Slutter ordet på s, x, ch eller sh?", losning: [...a, ...b].map(y => en(y[2])).join(", ") + "." }; };
    const skriv = () => { const y = r.av(["I can see", "We have", "There are", "Look at the"]); return { type: "fyll", sp: `Skriv ${en(x[1])} i flertall.`, fig: F.emoji(x[0], k, { anim: false, s: 34 }), tekst: `${y} ${y === "Look at the" ? "" : eTall(k) + " "}[${x[2]}].`, sprak: "en", hint: `Én heter ${en(x[1])}. ${x[5] === "x" ? "Dette er et av de spesielle ordene." : ""}`, losning: los }; };
    const parx = () => { const q = r.trekk(FLT.filter(y => y[5] === "x" && y[1] !== "sheep"), 4); return { type: "par", sp: "Finn flertallet til de spesielle ordene.", par: q.map(y => [en(y[1]), en(y[2])]), hint: "Noen av dem ligner på de norske ordene.", losning: q.map(y => `${y[3]}: ${en(y[1])} → ${en(y[2])}`).join("\n") }; };
    const rettf = () => { const g = r.av(galFlt(x).filter(y => !/'/.test(y))), y = r.av(["I can see two %.", "There are three % here.", "We have five %.", "Look at the six %!"]); return { type: "merk", sp: "Ett ord er skrevet feil. Trykk på det.", tekst: y.replace("%", `[${g}]`), sprak: "en", hint: "Se på ordet som står i flertall.", losning: `Det skal stå ${en(x[2])}, ikke ${en(g)}. ${REGEL[x[5]]}` }; };
    const sheep = () => fler();
    return r.av({ 1: [antall, antall, aan, fler, sortA], 2: [antall, fler, sortS, sortA, aan], 3: [sortS, fler, aan, skriv, antall], 4: [skriv, parx, rettf, fler, skriv], 5: [skriv, rettf, skriv, parx, () => ({ ...skriv(), sp: "Skriv riktig flertall av ordet.", fig: undefined, tekst: `One ${x[1]}, ${eTall(k)} [${x[2]}].` })] }[n])();
  },
  rask: r => { const x = r.av(FLT.filter(y => y[1] !== "sheep")); return { q: `one ${x[1]}, two …`, svar: x[2], feil: galFlt(x).slice(0, 2), sprak: "en" }; }
});

/* ---------- am, is, are ---------- */
const ER = R(`I [am|is|are] nine years old.#Jeg er ni år gammel.#Etter {en:I} bruker vi alltid {en:am}.
You [are|is|am] my friend.#Du er vennen min.#Etter {en:you} bruker vi alltid {en:are}.
He [is|are|am] tall.#Han er høy.#Etter {en:he}, {en:she} og {en:it} bruker vi {en:is}.
She [is|are|am] happy today.#Hun er glad i dag.#Etter {en:he}, {en:she} og {en:it} bruker vi {en:is}.
It [is|are|am] cold.#Det er kaldt.#Etter {en:he}, {en:she} og {en:it} bruker vi {en:is}.
We [are|is|am] in the same class.#Vi går i samme klasse.#Etter {en:we} bruker vi {en:are}.
They [are|is|am] at school.#De er på skolen.#Etter {en:they} bruker vi {en:are}.
I [am|is|are] from Norway.#Jeg er fra Norge.#Etter {en:I} bruker vi alltid {en:am}.
You [are|is|am] very kind.#Du er veldig snill.#Etter {en:you} bruker vi alltid {en:are}.
We [are|is|am] hungry.#Vi er sultne.#Etter {en:we} bruker vi {en:are}.
He [is|are|am] my brother.#Han er broren min.#Etter {en:he}, {en:she} og {en:it} bruker vi {en:is}.
It [is|are|am] a big dog.#Det er en stor hund.#Etter {en:he}, {en:she} og {en:it} bruker vi {en:is}.
The dog [is|are|am] black.#Hunden er svart.#Én hund er {en:it}, og da bruker vi {en:is}.
The dogs [are|is|am] black.#Hundene er svarte.#Flere hunder er {en:they}, og da bruker vi {en:are}.
My mum [is|are|am] a doctor.#Moren min er lege.#{en:My mum} er {en:she}, og da bruker vi {en:is}.
The shoes [are|is|am] dirty.#Skoene er skitne.#Flere sko er {en:they}, og da bruker vi {en:are}.
Tom [is|are|am] at the beach.#Tom er på stranda.#Tom er én person, og da bruker vi {en:is}.
The soup [is|are|am] too hot.#Suppa er for varm.#Suppa er {en:it}, og da bruker vi {en:is}.
My eyes [are|is|am] blue.#Øynene mine er blå.#Øyne er flertall, og da bruker vi {en:are}.
The film [is|are|am] very funny.#Filmen er veldig morsom.#Filmen er {en:it}, og da bruker vi {en:is}.
My friends [are|is|am] here.#Vennene mine er her.#Venner er flertall, og da bruker vi {en:are}.
Ella and I [are|am|is] in the garden.#Ella og jeg er i hagen.#Ella og jeg er {en:we}, og da bruker vi {en:are}.
Tom and Mia [are|is|am] late.#Tom og Mia er sene.#To personer er {en:they}, og da bruker vi {en:are}.
My cat and my dog [are|is|am] friends.#Katten min og hunden min er venner.#To dyr er {en:they}, og da bruker vi {en:are}.
The children [are|is|am] outside.#Barna er ute.#{en:Children} er flertall, og da bruker vi {en:are}.
I [am not|is not|are not] tired.#Jeg er ikke trøtt.#Etter {en:I} bruker vi {en:am}, også når vi sier «ikke».
She [isn't|aren't|amn't] at home.#Hun er ikke hjemme.#{en:Isn't} er kort for {en:is not}.
We [aren't|isn't|amn't] ready.#Vi er ikke klare.#{en:Aren't} er kort for {en:are not}.
[Is|Are|Am] he your brother?#Er han broren din?#I spørsmål kommer {en:is} først, og {en:he} etterpå.
[Are|Is|Am] you ready?#Er du klar?#{en:You} og {en:are} hører sammen, også i spørsmål.
[Are|Is|Am] they your shoes?#Er det skoene dine?#{en:They} og {en:are} hører sammen, også i spørsmål.
[Am|Is|Are] I too late?#Er jeg for sen?#{en:I} og {en:am} hører sammen, også i spørsmål.
[Is|Are|Am] your sister at home?#Er søsteren din hjemme?#Søsteren er {en:she}, og da bruker vi {en:is}.
Where [is|are|am] my bag?#Hvor er veska mi?#Veska er {en:it}, og da bruker vi {en:is}.
Where [are|is|am] my gloves?#Hvor er hanskene mine?#Hanskene er {en:they}, og da bruker vi {en:are}.
The people in this town [are|is|am] friendly.#Folkene i denne byen er vennlige.#{en:People} er flertall på engelsk, og da bruker vi {en:are}.
My brother's shoes [are|is|am] wet.#Skoene til broren min er våte.#Det er *skoene* som er våte, og de er flere: {en:are}.
The box of pencils [is|are|am] on the desk.#Esken med blyanter ligger på pulten.#Det er *esken* det handler om, og den er bare én: {en:is}.
Everyone [is|are|am] happy.#Alle er glade.#{en:Everyone} regnes som én på engelsk: {en:is}.`);
const PRON = R(`Tom#he#gutt eller mann
my sister#she#jente eller kvinne
the car#it#en ting
Mia and Ben#they#flere personer
my friend and I#we#jeg og noen til
the books#they#flere ting
my dad#he#gutt eller mann
Ella#she#jente eller kvinne
the weather#it#en ting
the children#they#flere personer
my grandma#she#jente eller kvinne
you and I#we#jeg og noen til
the cats#they#flere dyr
my uncle#he#gutt eller mann
the house#it#en ting
Leo and I#we#jeg og noen til
the teachers#they#flere personer
Mrs Hill#she#jente eller kvinne
Mr Khan#he#gutt eller mann
the pizza#it#en ting`), PNO = { he: "han", she: "hun", it: "den / det", they: "de", we: "vi" };
const pronOpp = r => { const x = r.av(PRON); return { type: "valg", sp: `Hvilket ord kan du bruke i stedet for ${en(x[0])}?`, svar: x[1], feil: r.trekk(["he", "she", "it", "they", "we"].filter(y => y !== x[1]), 3), sprak: "en", hint: "Er det én eller flere? En person eller en ting?", losning: `${en(stor1(x[0]))} er ${x[2]}. Da sier vi ${en(x[1])}, altså «${PNO[x[1]]}».` }; };
const erSort = r => { const l = r.trekk(PRON, 6).map(x => [x[0], /he|she|it/.test(x[1]) && x[1] !== "they" ? 0 : 1]); if (l.every(x => x[1]) || l.every(x => !x[1])) return pronOpp(r); return { type: "sorter", sp: "Skal det være {en:is} eller {en:are} etter?", kurver: ["is", "are"], ting: l, sprak: "en", hint: "Er det én eller flere?", losning: `Én person eller ting får {en:is}. Flere får {en:are}: ${l.filter(x => x[1]).map(x => en(x[0])).join(", ")}.` }; };
const KORT = R("I am#I'm\nyou are#you're\nhe is#he's\nshe is#she's\nit is#it's\nwe are#we're\nthey are#they're\nis not#isn't\nare not#aren't"), kortOpp = r => { const l = r.trekk(KORT, 4); return { type: "par", sp: "Finn kortformene som hører sammen.", par: l.map(x => [en(x[0]), en(x[1])]), hint: "Apostrofen (') står der en bokstav er borte.", losning: l.map(x => `${en(x[0])} → ${en(x[1])}`).join(", ") + "." }; };
const kortSkriv = r => { const x = r.av(KORT.slice(0, 7)), y = r.av(["happy", "at home", "in the kitchen", "late", "ready", "very tired"]); return { type: "tekst", sp: `Skriv setningen med kortform: ${en(`${stor1(x[0])} ${y}.`)}`, svar: `${stor1(x[1])} ${y}.`, sprak: "en", hint: "Bytt ut den første bokstaven i {en:am}, {en:is} eller {en:are} med en apostrof (').", losning: `${en(x[0])} blir ${en(x[1])}: ${en(`${stor1(x[1])} ${y}.`)}` }; };
ferdighet({
  id: "e3-er", fag: "engelsk", trinn: 3, kap: SE, navn: "am, is, are", ikon: "🙋", om: "På norsk sier vi bare «er». Engelsk har tre ord for det.",
  forklar: () => [
    { t: "På norsk er det lett: jeg **er**, du **er**, vi **er**. På engelsk finnes det *tre* ord for «er»: {en:am}, {en:is} og {en:are}.", f: F.brikker(["am", "is", "are"], { farger: ["rod", "bla", "gronn"] }) },
    { t: "{en:I} får {en:am}. Det ordet er bare for «jeg»!", f: setn([["I am", "rod"], " happy."], 34) },
    { t: "Én person eller ting får {en:is}: {en:he, she, it}.", f: F.tabell([["Hvem?", "er"], [en("he"), en("is")], [en("she"), en("is")], [en("it"), en("is")], [en("my dog"), en("is")]]) },
    { t: "Flere får {en:are}: {en:we, they}. Og {en:you} får også {en:are}, selv om det bare er deg!", f: F.tabell([["Hvem?", "er"], [en("you"), en("are")], [en("we"), en("are")], [en("they"), en("are")], [en("my dogs"), en("are")]]) },
    { t: "Når vi snakker, trekker vi ordene sammen: {en:I am} blir {en:I'm}. Apostrofen viser at en bokstav er borte.", f: kort([["🙂", ["I ", ["a", "rod"], "m"]], "→", ["🙂", ["I", ["'", "rod"], "m"]]]) },
    { t: "Pass på når det er to: {en:Tom and Mia} er *to* personer. Da er det {en:are}, ikke {en:is}.", f: rett("Tom and Mia is here.", "Tom and Mia are here.") }
  ],
  oppgave: (n, r) => setOppg(ER, n, r, { hint: "Hvem handler det om? Kan du bytte det ut med {en:he, she, it, we} eller {en:they}?", bred: .65, p: .32, egne: { 1: [pronOpp], 2: [pronOpp, kortOpp], 3: [erSort, kortOpp], 4: [erSort, kortSkriv], 5: [kortSkriv] } }),
  rask: r => { const x = r.av([...PRON.map(y => [y[0], /^(he|she|it)$/.test(y[1]) ? "is" : "are"]), ["I", "am"], ["you", "are"], ["we", "are"], ["he", "is"], ["they", "are"], ["it", "is"]]); return { q: stor1(x[0]) + " …", svar: x[1], feil: ["am", "is", "are"].filter(y => y !== x[1]), sprak: "en" }; }
});

/* ---------- can ---------- */
const KAN = R(`I [can|cans|am] swim.#Jeg kan svømme.#{en:Can} er likt for alle: {en:I can, he can, they can}.
She can [ride|rides|riding] a bike.#Hun kan sykle.#Etter {en:can} kommer ordet helt uten ending.
A bird [can|can't|cans] fly.#En fugl kan fly.#Fugler har vinger, så de *kan* fly.
Fish [can't|can|cans] walk.#Fisker kan ikke gå.#Fisker har ikke bein, så her må det være {en:can't}.
We [can|cans|are] speak Norwegian.#Vi kan snakke norsk.#{en:Can} er likt for alle.
He [can|cans|is] play the piano.#Han kan spille piano.#{en:Can} får aldri -s.
My dog can [jump|jumps|jumping] very high.#Hunden min kan hoppe veldig høyt.#Etter {en:can} kommer ordet helt uten ending.
A baby [can't|can|cans] drive a car.#En baby kan ikke kjøre bil.#Babyer er for små, så her må det være {en:can't}.
[Can|Cans|Is] you help me?#Kan du hjelpe meg?#I spørsmål kommer {en:can} først.
I can [see|sees|seeing] the moon.#Jeg kan se månen.#Etter {en:can} kommer ordet helt uten ending.
A snake [can't|can|cans] ride a bike.#En slange kan ikke sykle.#Slanger har verken armer eller bein.
They can [sing|sings|singing] very well.#De kan synge veldig bra.#Etter {en:can} kommer ordet helt uten ending.
[Can|Cans|Are] I open the window?#Kan jeg åpne vinduet?#Vi bruker {en:Can I …?} når vi spør om lov.
Mia can [draw|draws|drawing] horses.#Mia kan tegne hester.#Etter {en:can} kommer ordet helt uten ending.
A monkey can [climb|climbs|climbing] trees.#En ape kan klatre i trær.#Etter {en:can} kommer ordet helt uten ending.
I [can't|can|cans] find my shoes. Where are they?#Jeg finner ikke skoene mine. Hvor er de?#Den som spør hvor skoene er, finner dem *ikke*.
We [can't|can|cans] play outside. The storm is too strong.#Vi kan ikke leke ute. Stormen er for sterk.#Stormen er for sterk, så det går *ikke*.
[Can|Cans|Is] your sister skate?#Kan søsteren din gå på skøyter?#{en:Can} får ikke -s, heller ikke i spørsmål.
Penguins [can|cans|are] swim, but they can't fly.#Pingviner kan svømme, men de kan ikke fly.#{en:But} betyr «men», så det første *kan* de.
He can [cook|cooks|cooking] pasta.#Han kan lage pasta.#Etter {en:can} kommer ordet helt uten ending.
What can you [hear|hears|hearing]?#Hva kan du høre?#Etter {en:can} kommer ordet helt uten ending.
She can [speak|speaks|speaking] three languages.#Hun kan snakke tre språk.#Etter {en:can} kommer ordet helt uten ending.
You [can't|can|cans] eat this soup. It's too hot!#Du kan ikke spise denne suppa. Den er for varm!#Suppa er for varm, så det går *ikke*.
Where can I [buy|buys|buying] a ticket?#Hvor kan jeg kjøpe billett?#Etter {en:can} kommer ordet helt uten ending.
My grandfather can [tell|tells|telling] funny stories.#Bestefaren min kan fortelle morsomme historier.#Etter {en:can} kommer ordet helt uten ending.
I'm sorry, I [can't|can|cans] come. I'm ill.#Beklager, jeg kan ikke komme. Jeg er syk.#Den som er syk, må bli hjemme.
A camel can [live|lives|living] many days without water.#En kamel kan leve mange dager uten vann.#Etter {en:can} kommer ordet helt uten ending.
Who can [answer|answers|answering] the question?#Hvem kan svare på spørsmålet?#Etter {en:can} kommer ordet helt uten ending.`);
const DYRK = R(`🐟#fish#fisk#swim#walk,sing,climb trees
🦅#eagle#ørn#fly#drive,read,count
🐒#monkey#ape#climb#fly,write,ride a horse
🐸#frog#frosk#jump,swim#fly,read,sing songs
🐧#penguin#pingvin#swim,walk#fly,drive,climb trees
🦆#duck#and#swim,fly,walk#read,write,cook
🐘#elephant#elefant#walk,swim#fly,climb trees,jump over a house
🐎#horse#hest#run,jump#fly,climb trees,speak
🐍#snake#slange#swim#fly,run,ride a bike
🦇#bat#flaggermus#fly#swim like a fish,drive,read
🐬#dolphin#delfin#swim,jump#walk,fly,climb trees
🐱#cat#katt#climb,jump,run#fly,cook,read
🐌#snail#snegle#crawl#fly,run fast,jump
🐔#hen#høne#walk,run#swim like a fish,read,sing songs`);
const HNO = { swim: "svømme", walk: "gå", fly: "fly", climb: "klatre", "climb trees": "klatre i trær", run: "løpe", jump: "hoppe", crawl: "krype" };
const dyrkan = r => { const x = r.av(DYRK), k = L(x[3].replace(/,/g, "|")), i = L(x[4].replace(/,/g, "|")), a = r.av(k), ok = r.sjanse(.5); return ok ? { type: "valg", sp: en(`What can a ${x[1]} do?`).replace("a e", "an e"), fig: em(x[0]), svar: `It can ${a}.`, feil: r.trekk(i, Math.min(3, i.length)).map(y => `It can ${y}.`), sprak: "en", hint: `${en(stor1(x[1]))} er ${x[2]}.`, losning: `${stor1(x[2])} kan ${HNO[a]}: ${en(`It can ${a}.`)}` } : { type: "valg", sp: en(`Can a ${x[1]} ${i[0]}?`).replace("a e", "an e"), fig: em(x[0]), svar: "No, it can't.", feil: ["Yes, it can.", "No, I'm not.", "Yes, it cans."], sprak: "en", hint: "Kan dyret det i virkeligheten? Svaret bruker samme ord som spørsmålet: {en:can}.", losning: `Nei, det kan ikke dyret: {en:No, it can't.}` }; };
const kanTab = r => { const nv = r.trekk(NAVN, 3), a = r.trekk(R("🏊#swim#svømme\n🚲#ride a bike#sykle\n🎹#play the piano#spille piano\n⛸️#skate#gå på skøyter\n🎨#paint#male\n🍳#cook#lage mat\n♟️#play chess#spille sjakk\n🎤#sing#synge"), 3); let m; do m = nv.map(() => a.map(() => r.sjanse(.5))); while (!a.some((_, j) => m.filter(x => x[j]).length === 1)); const fig = F.tabell([["", ...a.map(x => x[0])], ...nv.map((v, i) => [v, ...m[i].map(y => y ? "✅" : "❌")])]), j = r.av([0, 1, 2].filter(q => m.filter(x => x[q]).length === 1)), i = m.findIndex(x => x[j]), t = r.hel(0, 2), u = r.hel(0, 2); return r.sjanse(.5) ? { type: "valg", sp: en(`Who can ${a[j][1]}?`), fig, svar: nv[i], feil: nv.filter(v => v !== nv[i]), hint: `${a[j][0]} betyr ${en(a[j][1])}. Hvem har ✅?`, losning: `Bare ${nv[i]} har ✅ under ${a[j][0]}: ${en(`${nv[i]} can ${a[j][1]}.`)}` } : { type: "fyll", sp: "Se i tabellen. Hva passer?", fig, tekst: `${nv[t]} [${m[t][u] ? "can|can't" : "can't|can"}] ${a[u][1]}.`, sprak: "en", hint: "✅ betyr {en:can}, og ❌ betyr {en:can't}.", losning: `${nv[t]} har ${m[t][u] ? "✅" : "❌"} under ${a[u][0]}: ${en(`${nv[t]} ${m[t][u] ? "can" : "can't"} ${a[u][1]}.`)}` }; };
ferdighet({
  id: "e3-kan", fag: "engelsk", trinn: 3, kap: SE, navn: "can og can't", ikon: "💪", om: "Fortell hva du kan, og spør om lov.",
  forklar: () => [
    { t: "{en:Can} betyr «kan». Det er et snilt ord: Det er helt likt for alle!", f: F.tabell([["Hvem?", "kan"], [en("I"), en("can")], [en("he"), en("can")], [en("they"), en("can")]]) },
    { t: "Kan du *ikke*, sier du {en:can't}. Det er kort for {en:cannot}.", f: kort([["🐦", [["can", "gronn"], " fly"]], ["🐟", [["can't", "rod"], " walk"]]]) },
    { t: "Ordet etter {en:can} skal være helt nakent, uten ending: {en:She can swim}. Det er akkurat som på norsk: hun kan *svømme*, ikke «hun kan svømmer».", f: rett("She can swims.", "She can swim.", 28) },
    { t: "I spørsmål bytter {en:can} plass og kommer først: {en:Can you swim?} Svaret er {en:Yes, I can} eller {en:No, I can't}.", f: chat([["Noah", "Can you swim?"], ["Sofia", "Yes, I can! Can you?"], ["Noah", "No, I can't."]]) },
    { t: "Vi bruker {en:can} når vi spør om lov også: {en:Can I have an apple, please?}", f: chat([["Lily", "Can I have an apple, please?"], ["Grandpa", "Of course you can!"]]) }
  ],
  oppgave: (n, r) => setOppg(KAN, n, r, { bred: .7, p: .4, hint: "Les hele setningen. Går det an, eller går det ikke?", egne: { 1: [dyrkan, kanTab], 2: [dyrkan, kanTab], 3: [dyrkan, kanTab], 4: [kanTab], 5: [r => { const x = r.av(DYRK), k = r.av(L(x[3].replace(/,/g, "|"))), i = r.av(L(x[4].replace(/,/g, "|"))), a = /^[aeiou]/.test(x[1]) ? "An" : "A"; return { type: "tekst", sp: `Skriv på engelsk. Bruk ordene ${en(k)} og ${en(i)}.\n«${a === "A" || a === "An" ? "En" : ""} ${x[2]} kan …, men den kan ikke …»`, fig: em(x[0]), svar: [`${a} ${x[1]} can ${k}, but it can't ${i}.`, `${a} ${x[1]} can ${k}, but it cannot ${i}.`, `${a} ${x[1]} can ${k} but it can't ${i}.`, `${a} ${x[1]} can ${k} but it cannot ${i}.`, `${a} ${x[1]} can ${k}, but it can not ${i}.`, `${a} ${x[1]} can ${k} but it can not ${i}.`], sprak: "en", hint: `Begynn slik: ${en(`${a} ${x[1]} can …`)} «Men» heter {en:but}.`, losning: en(`${a} ${x[1]} can ${k}, but it can't ${i}.`) }; }] } })
});

/* ---------- Preposisjoner ---------- */
const PREP = R(`The cat is [on|at|between] the roof.#Katten er på taket.#{en:On} betyr at noe er oppå noe annet.
Put the milk [in|on|under] the fridge, or it will get warm.#Sett melka i kjøleskapet, ellers blir den varm.#{en:In} betyr at noe er inne i noe annet.
The ball rolled [under|between|in front] the bed.#Ballen trillet under senga.#{en:Under} betyr «under». Akkurat som på norsk!
There is a picture [on|in|under] the wall.#Det henger et bilde på veggen.#Vi sier {en:on the wall}, akkurat som «på veggen».
My pencils are [in|between|at] my pencil case.#Blyantene mine er i pennalet.#{en:In} betyr at noe er inne i noe annet.
The dog lies [under|between|of] the table and waits for food.#Hunden ligger under bordet og venter på mat.#{en:Under} betyr «under».
Your dinner is [on|in|under] the table. Come and eat!#Middagen din står på bordet. Kom og spis!#{en:On} betyr at noe er oppå noe annet.
The fish swim [in|on|at] the sea.#Fiskene svømmer i havet.#{en:In} betyr at noe er inne i noe annet.
Ella sits [between|in|at] Tom and Mia.#Ella sitter mellom Tom og Mia.#{en:Between} betyr «mellom», og da må det være én på hver side.
The bank is [next to|between|with] the school.#Banken ligger ved siden av skolen.#{en:Next to} betyr «ved siden av».
The moon is [behind|in front|between] the clouds. We can't see it.#Månen er bak skyene. Vi kan ikke se den.#{en:Behind} betyr «bak».
The teacher stands [in front of|behind of|next] the class.#Læreren står foran klassen.#{en:In front of} betyr «foran». Det er tre ord.
Come and sit [next to|between|under] me!#Kom og sett deg ved siden av meg!#{en:Next to} betyr «ved siden av».
The mouse is hiding [behind|between|in front] the curtain.#Musa gjemmer seg bak gardinen.#{en:Behind} betyr «bak».
The letter B is [between|behind|under] A and C.#Bokstaven B er mellom A og C.#{en:Between} betyr «mellom», og da må det være én på hver side.
There is a big tree [in front of|between|in front] our house.#Det er et stort tre foran huset vårt.#{en:In front of} betyr «foran». Husk {en:of}!
The plane flies [over|under|on] the mountains.#Flyet flyr over fjellene.#{en:Over} betyr «over». Akkurat som på norsk!
The boat goes [under|in|on] the bridge.#Båten går under brua.#{en:Under} betyr «under».
We go [to|at|on] school by bus.#Vi tar bussen til skolen.#{en:To} betyr «til» og viser hvor vi er på vei.
This letter is [from|of|at] my grandmother.#Dette brevet er fra bestemoren min.#{en:From} betyr «fra».
I play football [with|at|of] my friends.#Jeg spiller fotball med vennene mine.#{en:With} betyr «med».
The present is [for|from the|to] you. Happy birthday!#Gaven er til deg. Gratulerer med dagen!#Vi sier {en:for you} når noen skal få noe, selv om det er «til deg» på norsk.
We have music [on|in|at] Mondays.#Vi har musikk på mandager.#Foran dager bruker vi {en:on}.
My birthday is [in|on|at] June.#Bursdagen min er i juni.#Foran måneder bruker vi {en:in}.
School starts [at|on|in] eight o'clock.#Skolen begynner klokka åtte.#Foran klokkeslett bruker vi {en:at}.
We go swimming [in|on|at] the summer.#Vi bader om sommeren.#Foran årstider bruker vi {en:in}.
I am good [at|in|on] drawing.#Jeg er flink til å tegne.#På engelsk er man {en:good **at**} noe.
We are waiting [for|on|to] the bus.#Vi venter på bussen.#På engelsk *venter* man alltid {en:for} noe.
Look [at|on|to] this picture!#Se på dette bildet!#På engelsk *ser* man {en:at} noe.
Listen [to|on|at] me, please.#Hør på meg, er du snill.#På engelsk *lytter* man {en:to} noe.`).map(x => [x[0], x[1], x[2].replace("{en:good **at**}", "{en:good at}")]);
const PLASS = R(`on#oppå#🐱
in#oppi#🐱
under#under#🐱
behind#bak#🐱
in front of#foran#🐱
next to#ved siden av#🐱
between#mellom#🐱`);
// Et dyr og en eller to esker. Eska tegnes åpen når dyret er oppi.
const plassFig = (p, e, anim = false) => { const boks = (x, c = "oransje") => `<rect x="${x}" y="70" width="86" height="66" rx="8" fill="${FARGE[c]}" stroke="#1d1a2f" stroke-width="3"/><path d="M${x} 92 H${x + 86}" stroke="#1d1a2f" stroke-width="2.5" opacity=".5"/>`, dyr = (x, y, s = 54) => { const t = `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`; return anim ? A.inn(t, .7) : t; }, gulv = F.linje(10, 178, 290, 178, { b: 3, f: "graa" }), bord = `<rect x="88" y="78" width="124" height="16" rx="5" fill="${FARGE.oransje}" stroke="#1d1a2f" stroke-width="3"/><rect x="98" y="94" width="12" height="84" fill="${FARGE.oransje}" stroke="#1d1a2f" stroke-width="3"/><rect x="190" y="94" width="12" height="84" fill="${FARGE.oransje}" stroke="#1d1a2f" stroke-width="3"/>`, b = x => `<g transform="translate(0 40)">${boks(x)}</g>`;
  const T0 = { on: b(107) + dyr(150, 104), in: `<g transform="translate(0 40)"><rect x="107" y="70" width="86" height="66" fill="${FARGE.brun || "#8a5a2b"}" stroke="#1d1a2f" stroke-width="3"/></g>` + dyr(150, 134) + `<g transform="translate(0 40)"><path d="M107 88 V136 H193 V88 Z" fill="${FARGE.oransje}" stroke="#1d1a2f" stroke-width="3"/></g>`, under: bord + dyr(150, 170), behind: dyr(150, 128, 66) + `<g transform="translate(0 40)"><rect x="100" y="84" width="100" height="54" rx="8" fill="${FARGE.oransje}" stroke="#1d1a2f" stroke-width="3"/></g>`, "in front of": `<g transform="translate(0 30)">${boks(107)}</g>` + dyr(150, 180, 52), "next to": b(70) + dyr(200, 170), between: b(18) + b(196) + dyr(150, 170) };
  return F.svg(300, 146, `<g transform="translate(0 -43)">${gulv + T0[p]}</g>`, { alt: "Et dyr og en eske eller et bord", maks: 340 }); };
const plassSetn = (p, dyr) => `The ${dyr} is ${p} the ${p === "under" ? "table" : p === "between" ? "boxes" : "box"}.`;
const DYR3 = R("🐱#cat#katten\n🐶#dog#hunden\n🐰#rabbit#kaninen\n🐸#frog#frosken\n🐥#chick#kyllingen\n🐭#mouse#musa\n🐻#bear#bjørnen\n🐧#penguin#pingvinen\n🦊#fox#reven\n🐼#panda#pandaen");
const plassOpp = k => r => { const U = k < 2 ? PLASS.filter(x => !/behind|front/.test(x[0])) : PLASS, x = r.av(U), d = r.av(DYR3), nær = { on: ["in", "under"], in: ["on", "behind"], under: ["on", "next to"], behind: ["in front of", "next to"], "in front of": ["behind", "on"], "next to": ["between", "on"], between: ["on", "behind"] }[x[0]], fig = plassFig(x[0], d[0]), los = `${stor1(d[2])} er ${x[1]} ${x[0] === "under" ? "bordet" : x[0] === "between" ? "eskene" : "eska"}: ${en(plassSetn(x[0], d[1]))}`;
  return k < 3 || r.sjanse(.3) ? { type: "valg", sp: en(`Where is the ${d[1]}?`), fig, svar: stor1(x[0]) + " the " + (x[0] === "under" ? "table" : x[0] === "between" ? "boxes" : "box") + ".", feil: nær.map(y => stor1(y) + " the " + (x[0] === "under" ? "table" : x[0] === "between" ? "boxes" : "box") + "."), sprak: "en", hint: "{en:Where} betyr «hvor».", losning: los } : k < 4 ? { type: "bygg", sp: `Hvor er ${d[2]}? Bygg setningen.`, fig, svar: plassSetn(x[0], d[1]).split(" "), ekstra: r.trekk(["on", "in", "under", "behind"].filter(y => y !== x[0]), 2), skille: " ", sprak: "en", hint: `«${stor1(x[1])}» heter ${en(x[0])}.`, losning: los } : { type: "tekst", sp: `Hvor er ${d[2]}? Skriv hele setningen. Begynn med ${en(`The ${d[1]} is`)}`, fig, svar: [plassSetn(x[0], d[1]), ...(x[0] === "in" ? [`The ${d[1]} is inside the box.`] : x[0] === "on" ? [`The ${d[1]} is on top of the box.`] : x[0] === "next to" ? [`The ${d[1]} is beside the box.`, `The ${d[1]} is by the box.`] : x[0] === "between" ? [`The ${d[1]} is between the two boxes.`, `The ${d[1]} is between two boxes.`] : [])], sprak: "en", hint: `«${stor1(x[1])}» heter ${en(x[0])}. Bruk {en:the}, og ordet ${en(x[0] === "under" ? "table" : x[0] === "between" ? "boxes" : "box")}.`, losning: los }; };
ferdighet({
  id: "e3-prep", fag: "engelsk", trinn: 3, kap: SE, navn: "Hvor er den?", ikon: "📦", om: "in, on, under, behind, between og andre små ord.",
  forklar: () => [
    { t: "Små ord forteller *hvor* ting er. {en:In} betyr «oppi» eller «i».", f: plassFig("in", "🐱", true) },
    { t: "{en:On} betyr «oppå» eller «på».", f: plassFig("on", "🐱", true) },
    { t: "{en:Under} er lett: Det betyr «under»!", f: plassFig("under", "🐱", true) },
    { t: "{en:Behind} er «bak», og {en:in front of} er «foran». Husk at {en:in front of} er **tre** ord.", f: plassFig("behind", "🐻", true) },
    { t: "{en:Between} er «mellom». Da må det være én ting på hver side.", f: plassFig("between", "🐰", true) },
    { t: "De små ordene passer ikke alltid med de norske. Vi venter *på* bussen, men på engelsk er det {en:wait for the bus}. Slike lærer du best som hele biter.", f: rett("I wait on the bus.", "I wait for the bus.") }
  ],
  oppgave: (n, r) => setOppg(PREP, n, r, { bred: .6, p: .5, hint: "Lag et bilde i hodet. Hvor er tingen?", egne: { 1: [plassOpp(1)], 2: [plassOpp(2)], 3: [plassOpp(3)], 4: [plassOpp(4)], 5: [plassOpp(4)] } }),
  rask: r => { const x = r.av(PLASS); return { q: x[1], svar: x[0], feil: r.trekk(PLASS.filter(y => y !== x), 3).map(y => y[0]), sprak: "en" }; }
});

/* ---------- Ordstilling ---------- */
// setning # norsk # vanlig feil # hvorfor
const ORDST = R(`I like pizza.#Jeg liker pizza.#I pizza like.#Først hvem, så hva de gjør, og så resten.
She has a cat.#Hun har en katt.#She a cat has.#Først hvem, så hva de gjør, og så resten.
We play football.#Vi spiller fotball.#We football play.#Først hvem, så hva de gjør, og så resten.
My brother can swim.#Broren min kan svømme.#Can my brother swim.#Vanlige setninger begynner med *hvem*.
I have a red bike.#Jeg har en rød sykkel.#I have a bike red.#Fargen står foran tingen, akkurat som på norsk.
He eats an apple.#Han spiser et eple.#He an apple eats.#Først hvem, så hva de gjør, og så resten.
They live in London.#De bor i London.#They in London live.#Stedet kommer til slutt.
I read a book.#Jeg leser en bok.#Read I a book.#Vanlige setninger begynner med *hvem*.
The dog is big.#Hunden er stor.#The dog big is.#{en:Is} står rett etter det setningen handler om.
We go to school.#Vi går på skolen.#We to school go.#Stedet kommer til slutt.
I drink milk every day.#Jeg drikker melk hver dag.#I every day drink milk.#Tiden kommer som regel til slutt på engelsk.
She is my best friend.#Hun er bestevennen min.#She my best friend is.#{en:Is} står rett etter {en:she}.
Is it cold today?#Er det kaldt i dag?#It is cold today?#I spørsmål bytter {en:it} og {en:is} plass.
Are you happy?#Er du glad?#You are happy?#I spørsmål bytter {en:you} og {en:are} plass.
Can you help me?#Kan du hjelpe meg?#You can help me?#I spørsmål kommer {en:can} først.
Where is my bag?#Hvor er veska mi?#Where my bag is?#Spørreordet først, så {en:is}.
What is your name?#Hva heter du?#What your name is?#Spørreordet først, så {en:is}.
How old are you?#Hvor gammel er du?#How old you are?#Spørreordet først, så {en:are}.
Tom plays the drums on Fridays.#Tom spiller trommer på fredager.#Tom on Fridays plays the drums.#Tiden kommer som regel til slutt på engelsk.
We eat lunch at school.#Vi spiser lunsj på skolen.#We eat at school lunch.#Først hva, så hvor.
I don't like rain.#Jeg liker ikke regn.#I like not rain.#På engelsk setter vi {en:don't} foran det vi ikke gjør.
She can't find her shoes.#Hun finner ikke skoene sine.#She can find not her shoes.#{en:Not} hører sammen med {en:can}: {en:can't}.
In summer we swim in the sea.#Om sommeren bader vi i havet.#In summer swim we in the sea.#På engelsk kommer *hvem* foran det de gjør, også når setningen begynner med noe annet.
Today I am tired.#I dag er jeg trøtt.#Today am I tired.#På norsk bytter vi plass etter «i dag». På engelsk gjør vi ikke det: {en:Today I am …}
On Mondays we have music.#På mandager har vi musikk.#On Mondays have we music.#På norsk bytter vi plass etter «på mandager». På engelsk gjør vi ikke det.
Now I can see the bus.#Nå kan jeg se bussen.#Now can I see the bus.#På norsk bytter vi plass etter «nå». På engelsk gjør vi ikke det.
Every day he walks to school.#Hver dag går han til skolen.#Every day walks he to school.#På norsk bytter vi plass etter «hver dag». På engelsk gjør vi ikke det.
At six o'clock we have dinner.#Klokka seks spiser vi middag.#At six o'clock have we dinner.#På engelsk kommer *hvem* foran det de gjør, også når setningen begynner med noe annet.
In winter the lake is frozen.#Om vinteren er vannet frosset.#In winter is the lake frozen.#På engelsk bytter vi ikke plass etter «om vinteren».
Tomorrow we are going to the zoo.#I morgen skal vi i dyreparken.#Tomorrow are we going to the zoo.#På engelsk bytter vi ikke plass etter «i morgen».
I always brush my teeth.#Jeg pusser alltid tennene.#I brush always my teeth.#{en:Always} står foran det du gjør.
He never eats fish.#Han spiser aldri fisk.#He eats never fish.#{en:Never} står foran det han gjør.
My little sister has two white rabbits.#Lillesøsteren min har to hvite kaniner.#My sister little has two rabbits white.#Ordene som beskriver, står foran.
Why are they laughing?#Hvorfor ler de?#Why they are laughing?#Spørreordet først, så {en:are}, og så {en:they}.`);
// «Today I am tired» og «I am tired today» er begge riktige når eleven skriver selv
const TID = "In summer|Today|On Mondays|On Fridays|Now|Every day|At six o'clock|In winter|Tomorrow", stokkOm = t => { let m = new RegExp(`^(${TID}) (.*)\\.$`).exec(t); if (m) return [t, `${m[1]}, ${m[2]}.`, `${stor1(m[2])} ${m[1][0].toLowerCase() + m[1].slice(1)}.`]; m = new RegExp(`^(.*) (${TID})\\.$`, "i").exec(t); if (!m) return [t]; const s = /^(I|Tom|Mia) /.test(m[1]) ? m[1] : m[1][0].toLowerCase() + m[1].slice(1); return [t, `${m[1]}, ${m[2]}.`, `${stor1(m[2])} ${s}.`, `${stor1(m[2])}, ${s}.`]; };
ferdighet({
  id: "e3-setning", fag: "engelsk", trinn: 3, kap: SE, navn: "Ordene på rekke", ikon: "🚂", om: "Rekkefølgen i setninger og spørsmål.",
  forklar: () => [
    { t: "En engelsk setning er som et tog. Først **hvem**, så **hva de gjør**, og så **resten**.", f: F.brikker(["I", "like", "pizza."], { farger: ["bla", "rod", "gronn"] }) },
    { t: "Ord som beskriver, står foran tingen, akkurat som på norsk: {en:a red bike}.", f: setn(["a ", ["red", "rod"], " bike"], 34) },
    { t: "I spørsmål med {en:is}, {en:are} og {en:can} bytter de to første plass: {en:You are happy.} blir {en:Are you happy?}", f: kort([["🙂", [["You", "bla"], " ", ["are", "rod"]]], "→", ["❓", [["Are", "rod"], " ", ["you", "bla"]]]]) },
    { t: "Her er en felle! På norsk sier vi «I dag **er jeg** trøtt». Vi bytter plass. På engelsk bytter vi *ikke*: {en:Today I am tired.}", f: rett("Today am I tired.", "Today I am tired.") },
    { t: "Husk stor bokstav først, og punktum eller spørsmålstegn til slutt. {en:I} (jeg) har *alltid* stor bokstav.", f: setn([["I", "rod"], " think ", ["I", "rod"], " can do it", [".", "rod"]], 30) }
  ],
  oppgave(n, r) {
    const l = vindu(ORDST, n, .55), x = r.av(l), b = x[0].split(" "), andre = r.trekk(ORDST.filter(y => y !== x), 2), sporsmaal = x[0].endsWith("?"), w = x[0].slice(0, -1).split(" "), rot = [w[0], w[w.length - 1], ...w.slice(1, -1)].join(" ") + x[0].slice(-1);
    const riktig = () => ({ type: "valg", sp: `Hvilken engelsk setning passer til den norske?\n«${x[1]}»`, svar: x[0], feil: [...new Set([x[2], rot, ...(n < 3 ? [andre[0][0]] : [])])].filter(q => q !== x[0]), sprak: "en", hint: sporsmaal ? "I spørsmål kommer {en:is, are} eller {en:can} før den det gjelder." : "Hvem handler setningen om? Hva gjør de?", losning: `${x[3]} ${en(x[0])}` });
    const bygg = () => ({ type: "bygg", sp: `Bygg setningen: «${x[1]}»`, svar: b, skille: " ", ekstra: n > 4 ? [r.av(["not", "do", "it", "the", "an"].filter(q => !b.map(z => z.toLowerCase()).includes(q)))] : [], sprak: "en", hint: `Den begynner med ${en(b[0])}.`, losning: `${en(x[0])} ${x[3]}` });
    const hva = () => ({ type: "valg", sp: `Hva betyr setningen? ${en(x[0])}`, svar: x[1], feil: r.trekk(ORDST.filter(y => y !== x), 3).map(y => y[1]), hint: "Finn ut hvem det handler om først.", losning: `${en(x[0])} betyr «${x[1]}»` });
    const spm = () => { const [a, c, no] = r.av(R(`You are cold.#Are you cold?#Fryser du?
It is a dog.#Is it a dog?#Er det en hund?
She is at home.#Is she at home?#Er hun hjemme?
You can swim.#Can you swim?#Kan du svømme?
They are ready.#Are they ready?#Er de klare?
He is your brother.#Is he your brother?#Er han broren din?
Tom can cook.#Can Tom cook?#Kan Tom lage mat?
The soup is hot.#Is the soup hot?#Er suppa varm?
We are late.#Are we late?#Er vi sene?
Your cat is black.#Is your cat black?#Er katten din svart?
I can come too.#Can I come too?#Kan jeg bli med også?
The shops are open.#Are the shops open?#Er butikkene åpne?
Mia is in the garden.#Is Mia in the garden?#Er Mia i hagen?
Penguins can fly.#Can penguins fly?#Kan pingviner fly?`)); return n < 4 ? { type: "bygg", sp: `Gjør setningen om til et spørsmål.\n${en(a)}`, svar: c.split(" "), skille: " ", sprak: "en", hint: `Spørsmålet betyr «${no}» Begynn med ${en(c.split(" ")[0])}.`, losning: `De to delene bytter plass: ${en(c)}` } : { type: "tekst", sp: `Skriv setningen om til et spørsmål.\n${en(a)}`, svar: [c], sprak: "en", hint: `Spørsmålet betyr «${no}»`, losning: `De to delene bytter plass: ${en(c)}` }; };
    const skriv = () => ({ type: "tekst", sp: `Rekkefølgen er feil. Skriv setningen riktig: «${x[1]}»`, start: x[2], svar: stokkOm(x[0]).flatMap(former), sprak: "en", hint: `Den begynner med ${en(b.slice(0, 2).join(" "))}.`, losning: `${x[3]} ${en(x[0])}` });
    const tegn = () => { const q = r.trekk(ORDST.filter(y => y[0].endsWith("?")), 3), s = r.trekk(ORDST.filter(y => y[0].endsWith(".")), 3), t = r.bland([...q.map(y => [y[0].slice(0, -1), 1]), ...s.map(y => [y[0].slice(0, -1), 0])]); return { type: "sorter", sp: "Punktum eller spørsmålstegn?", kurver: [". punktum", "? spørsmålstegn"], ting: t, sprak: "en", hint: "Begynner setningen med *hvem*, eller med et spørreord eller {en:is, are, can}?", losning: `Spørsmålene er ${og(q.map(y => en(y[0])))}.` }; };
    return r.av({ 1: [riktig, bygg, hva, bygg], 2: [bygg, riktig, spm, hva], 3: [bygg, riktig, spm, tegn], 4: [bygg, riktig, spm, skriv], 5: [skriv, bygg, riktig, skriv] }[n])();
  }
});
/* ============================================================
   LYTT, LES OG SKRIV
   ============================================================ */
/* ---------- Lytt og forstå ---------- */
const FARGER = R("red#rod#rød\nblue#bla#blå\ngreen#gronn#grønn\nyellow#gul#gul\npink#rosa#rosa\npurple#lilla#lilla\norange#oransje#oransje\nbrown#brun#brun\ngrey#graa#grå");
// En liten figur med lue, genser og bukse i valgte farger
const figurmann = (h, g, b, sk) => F.svg(110, 170, `<rect x="36" y="108" width="17" height="44" rx="6" fill="${FARGE[b]}" stroke="#1d1a2f" stroke-width="2.5"/><rect x="57" y="108" width="17" height="44" rx="6" fill="${FARGE[b]}" stroke="#1d1a2f" stroke-width="2.5"/><path d="M34 74 L18 104 M76 74 L92 104" stroke="${FARGE[g]}" stroke-width="13" stroke-linecap="round"/><rect x="31" y="66" width="48" height="50" rx="12" fill="${FARGE[g]}" stroke="#1d1a2f" stroke-width="2.5"/><circle cx="55" cy="46" r="21" fill="${sk}" stroke="#1d1a2f" stroke-width="2.5"/><circle cx="48" cy="47" r="2.6" fill="#1d1a2f"/><circle cx="62" cy="47" r="2.6" fill="#1d1a2f"/><path d="M48 55 q7 6 14 0" fill="none" stroke="#1d1a2f" stroke-width="2.5" stroke-linecap="round"/><path d="M32 38 Q34 14 55 14 Q76 14 78 38 Z" fill="${FARGE[h]}" stroke="#1d1a2f" stroke-width="2.5"/><rect x="28" y="33" width="54" height="10" rx="5" fill="${FARGE[h]}" stroke="#1d1a2f" stroke-width="2.5"/><ellipse cx="42" cy="157" rx="13" ry="7" fill="#1d1a2f"/><ellipse cx="68" cy="157" rx="13" ry="7" fill="#1d1a2f"/>`, { maks: 130, alt: "En figur med lue, genser og bukse" });
const an = o => (/^[aeiou]/.test(o) ? "an " : "a ") + o;
const lyttKler = k => r => { const [a, b, c, d] = r.trekk(FARGER.filter(f => f[1] !== "brun"), 4), sk = r.av(["#f4c9a0", "#c98d5c", "#8a5a34", "#ffe0c0"]), T1 = k < 3 ? `I am wearing ${an(a[0])} hat and ${an(b[0])} jumper.` : `I am wearing ${an(b[0])} jumper, ${c[0]} trousers and ${an(a[0])} hat.`; const nær = k < 3 ? [[b, a, c], [a, c, c], [c, b, c]] : [[a, c, b], [b, a, c], [a, b, d]]; return { type: "valg", sp: "Lytt. Hvem er det som snakker?", ...lytt(T1), svar: { f: figurmann(a[1], b[1], c[1], sk) }, feil: r.trekk(nær, k < 2 ? 2 : 3).map(x => ({ f: figurmann(x[0][1], x[1][1], x[2][1], sk) })), hint: "{en:Hat} er lue, {en:jumper} er genser, og {en:trousers} er bukse.", losning: `${en(T1)} Lua er ${a[2]}, og genseren er ${b[2]}${k < 3 ? "" : `, og buksa er ${c[2]}`}.` }; };
const lyttKurv = k => r => { const l = r.trekk(R("🍎#apple#apples#epler\n🍌#banana#bananas#bananer\n🥕#carrot#carrots#gulrøtter\n🥚#egg#eggs#egg\n🍋#lemon#lemons#sitroner\n🍅#tomato#tomatoes#tomater\n🧅#onion#onions#løk\n🍐#pear#pears#pærer"), k < 3 ? 2 : 3), m = l.map(() => r.hel(1, 4)), d = i => m[i] === 1 ? an(l[i][1]) : `${eTall(m[i])} ${l[i][2]}`, t = "We need " + (l.length < 3 ? `${d(0)} and ${d(1)}` : `${d(0)}, ${d(1)} and ${d(2)}`) + ", please.", bilde = n => ({ f: F.svg(200, l.length * 42 + 4, l.map((x, i) => Array.from({ length: n[i] }, (_, j) => `<text x="${100 + (j - (n[i] - 1) / 2) * 40}" y="${i * 42 + 34}" font-size="32" text-anchor="middle">${x[0]}</text>`).join("")).join(""), { maks: 220 }) }), ulik = [m.map((x, i) => i ? x : x + 1), m.map((x, i) => i === 1 ? (x > 1 ? x - 1 : x + 2) : x), m.map((x, i) => i ? x : (x > 1 ? x - 1 : x + 2))]; return { type: "valg", sp: "Lytt. Hvilken kurv er riktig?", ...lytt(t), svar: bilde(m), feil: ulik.slice(0, k < 2 ? 2 : 3).map(bilde), hint: "Lytt etter tallene, og skriv dem ned.", losning: `${en(t)} Det er ${og(l.map((x, i) => `${m[i]} ${x[3]}`))}.` }; };
const lyttPlass = r => { const d = r.av(DYR3), x = r.av(PLASS), f = r.trekk(PLASS.filter(y => y !== x), 2); return { type: "valg", sp: "Lytt. Hvilket bilde passer?", ...lytt(plassSetn(x[0], d[1])), svar: { f: plassFig(x[0], d[0]) }, feil: f.map(y => ({ f: plassFig(y[0], d[0]) })), hint: `Lytt etter det lille ordet som forteller hvor ${d[2]} er.`, losning: `${en(plassSetn(x[0], d[1]))} ${en(x[0])} betyr «${x[1]}».` }; };
// Det som leses # spørsmål # svar # feil # forklaring
const LYTT = R(`Hi! My name is Amir. I am nine. I have a dog called Rocket.#Hva heter hunden til Amir?#Rocket#Amir|Nine|Dog#Han sier {en:a dog called Rocket}. {en:Called} betyr «som heter».
My name is Lily. I live in a small town. I go to school by bus.#Hvordan kommer Lily seg til skolen?#Med buss#Hun går|Hun sykler|Med bil#{en:By bus} betyr «med buss».
My favourite animal is the penguin. It can swim, but it can't fly.#Hvilket dyr liker hun best?#Pingvin#Fugl|Fisk|Panda#{en:Favourite} betyr «favoritt», og {en:penguin} er pingvin.
It's cold and windy today. Take your hat and your gloves.#Hva skal du ta med?#Lue og hansker#Lue og skjerf|Paraply|Hansker og støvler#{en:Hat} er lue, og {en:gloves} er hansker.
I'm hungry! Can I have a cheese sandwich, please?#Hva vil han ha?#Et smørbrød med ost#En skål suppe|Et eple|Et glass melk#{en:Cheese} er ost.
My bike is new. It's green, and it has a big bell.#Hvordan er sykkelen?#Den er grønn og ny.#Den er gul og ny.|Den er grønn og gammel.|Den er stor og rød.#{en:New} betyr «ny», og {en:green} betyr «grønn».
Mum, where are my shoes? They're under the stairs, Tom.#Hvor er skoene til Tom?#Under trappa#Under senga|I sekken|På trappa#{en:Under the stairs} betyr «under trappa».
We have swimming on Tuesdays and music on Fridays.#Når har de musikk?#På fredag#På tirsdag|På torsdag|På mandag#{en:Friday} er fredag. På tirsdag har de svømming.
The film starts at half past six. Please be here at six o'clock.#Når begynner filmen?#Halv sju#Klokka seks|Halv seks|Klokka sju#{en:Half past six} er en halvtime over seks, altså halv sju. Klokka seks skal man *komme*.
I don't want ice cream today. I have a sore throat.#Hvorfor vil hun ikke ha is?#Hun har vondt i halsen.#Hun er mett.|Hun liker ikke is.|Det er for kaldt ute.#{en:A sore throat} er vondt i halsen.
Look at that dark cloud! Quick, let's run home.#Hvorfor vil de løpe hjem?#Det kommer snart regn.#De er sultne.|De er sene til skolen.|De leker sisten.#{en:Dark cloud} er en mørk sky. Da kommer det ofte regn.
Leo has two brothers and one sister. He is the youngest.#Hva vet du om Leo?#Han er yngst.#Han er eldst.|Han har to søstre.|Han har ingen søsken.#{en:The youngest} betyr «den yngste».
Grandma's cat sleeps all day, but at night it runs around the house.#Når er katten våken?#Om natta#Om dagen|Om morgenen|Aldri#{en:At night} betyr «om natta».
The museum is closed on Mondays. Come back tomorrow!#Hvilken dag er det i dag?#Mandag#Tirsdag|Søndag|Lørdag#Museet er stengt på mandager, og det er stengt nå. Da er det mandag i dag.
First we went to the shop, then to the library, and then we had lunch.#Hva gjorde de til slutt?#De spiste lunsj.#De var på biblioteket.|De var i butikken.|De gikk hjem.#{en:First … then … and then} forteller rekkefølgen.
I'd like to ride the horse, but I'm a little scared.#Hvordan føler gutten seg?#Litt redd#Sint|Lei seg|Trøtt#{en:Scared} betyr «redd», og {en:a little} betyr «litt».
Zara is taller than Ben, but Noah is taller than Zara.#Hvem er høyest?#Noah#Zara|Ben|De er like høye.#Noah er høyere enn Zara, og Zara er høyere enn Ben.
Don't open the box! It's a surprise for your dad.#Hvorfor kan han ikke åpne esken?#Det er en overraskelse til pappa.#Den er tom.|Den er for tung.|Det er noe farlig i den.#{en:A surprise} betyr «en overraskelse».
My tooth fell out at school today! I put it in my pocket.#Hvor er tanna nå?#I lomma#På skolen|Under puta|I munnen#{en:Pocket} betyr «lomme».
We looked for the key everywhere. In the end, the dog had it.#Hvem hadde nøkkelen?#Hunden#Pappa|Naboen|Ingen#{en:In the end} betyr «til slutt».
It's my birthday on Saturday, not on Sunday. Will you come?#Når er bursdagen?#På lørdag#På søndag|På fredag|I dag#{en:Saturday} er lørdag. Hun sier {en:not on Sunday}: *ikke* søndag.
The red bus goes to the beach. The blue bus goes to the zoo.#Du skal til stranda. Hvilken buss tar du?#Den røde#Den blå|Den grønne|Begge går dit#{en:Beach} er strand, og {en:zoo} er dyrepark.
I wanted to play outside, but it rained all day, so we made a fort with blankets.#Hva gjorde de?#De lagde en hytte av tepper.#De lekte ute.|De så på film.|De lagde mat.#{en:Blankets} er tepper. De var inne fordi det regnet.
Turn off the light when you leave the room, please.#Hva skal du gjøre når du går ut av rommet?#Slå av lyset#Lukke vinduet|Rydde rommet|Slå på lyset#{en:Turn off} betyr «slå av».
Ella plays the violin. Her brother plays the drums, so their house is never quiet!#Hvordan er det hjemme hos Ella?#Det er mye lyd.#Det er helt stille.|Det er rotete.|Det er kaldt.#{en:Never quiet} betyr «aldri stille».
I can hear it, but I can't see it. It says meow behind the door.#Hva er bak døra?#En katt#En hund|En fugl|En baby#Bare en katt sier {en:meow}, altså «mjau».
You can borrow my scissors, but not the blue ones. They are my sister's.#Hvilken saks kan du *ikke* låne?#Den blå#Den røde|Den største|Alle#{en:Not the blue ones}: ikke den blå.
We were late because the train stopped. There was a sheep on the track!#Hvorfor stoppet toget?#Det sto en sau i veien.#Det var for mye snø.|Toget var ødelagt.|Det var feil tog.#{en:A sheep on the track} er en sau på sporet.`);
const lyttTekst = n => r => { const x = r.av(vindu(LYTT, n, .55)); return { type: "valg", sp: `Lytt, og svar på spørsmålet.\n${x[1]}`, ...lytt(x[0]), svar: x[2], feil: L(x[3]), hint: "Hør en gang til. Du trenger ikke forstå hvert eneste ord.", losning: `${en(x[0])}\n${x[4]}` }; };
const lyttDiktat = r => { const [t, no] = r.av(R(`I have a red book.#Jeg har en rød bok.
The cat is black.#Katten er svart.
We like fish.#Vi liker fisk.
She can swim.#Hun kan svømme.
My dog is big.#Hunden min er stor.
It is cold today.#Det er kaldt i dag.
He has two cats.#Han har to katter.
I am ten years old.#Jeg er ti år gammel.
This is my mum.#Dette er moren min.
You are my friend.#Du er vennen min.
The sun is hot.#Sola er varm.
We play in the snow.#Vi leker i snøen.
I can see a ship.#Jeg kan se et skip.
Open the door, please.#Åpne døra, er du snill.`)); return { type: "tekst", sp: "Lytt, og skriv setningen du hører.", ...lytt(t, `Skriv på engelsk: «${no}»`), svar: former(t), sprak: "en", hint: `Den betyr «${no}» Første ord er ${en(t.split(" ")[0])}.`, losning: `${en(t)} betyr «${no}»` }; };
const lyttRekke = r => { const l = L(r.av([
  "I get up.|I eat breakfast.|I walk to school.|I come home.", "We make a big snowball.|We put a small ball on top.|We find a carrot for the nose.|The snowman is ready!", "The egg is in the nest.|The egg cracks.|A little bird looks out.|The bird flies away.", "Dad finds the tent.|We put up the tent.|We sleep in the tent.|We take down the tent.", "I put a seed in the soil.|I give it some water.|A little green plant comes up.|A yellow flower opens.", "The cat sees a box.|The cat jumps into the box.|The cat falls asleep.|The box starts to snore."])); return { type: "rekke", sp: "Lytt til historien, og sett bitene i riktig rekkefølge.", ...lytt(l.join(" "), "Les bitene. Hva skjer først?"), svar: l, sprak: "en", hint: "Hør en gang til, og finn den første biten.", losning: `Rekkefølgen er: ${l.map(en).join(" ")}` }; };
ferdighet({
  id: "e3-lytt", fag: "engelsk", trinn: 3, kap: SF, navn: "Lytt og forstå", ikon: "🎧", om: "Hør små historier og beskjeder på engelsk.",
  forklar: () => [
    { t: "Når du lytter til engelsk, trenger du *ikke* å forstå alt. Let etter ord du kjenner!", f: F.brikker(["bla bla", "dog", "bla", "red", "bla"], { farger: ["graa", "gronn", "graa", "gronn", "graa"] }) },
    { t: "Hva hørte du? {en:dog} og {en:red}. Da vet du alt at det handler om noe med en hund og noe rødt.", f: kort([["🐶", ["dog"]], "+", ["🟥", ["red"]]]) },
    { t: "Les spørsmålet **før** du lytter. Da vet du hva du skal lytte etter: et tall, et navn eller et sted?", f: punkter(["1. Les spørsmålet.", "2. Lytt.", "3. Lytt en gang til.", "4. Svar."]) },
    { t: "Pass på små ord som {en:not} og {en:but}. De kan snu hele meningen: {en:It's on Saturday, **not** on Sunday.}".replace("**not**", "not"), f: setn(["Saturday, ", ["not", "rod"], " Sunday"], 32) },
    { t: "Du kan alltid høre en gang til. Det gjør voksne også når de lærer et språk!", f: em("👂🔁") }
  ],
  oppgave: (n, r) => r.av({ 1: [lyttKler(1), lyttKurv(1), lyttTekst(1), lyttPlass], 2: [lyttKler(2), lyttKurv(2), lyttTekst(2), lyttPlass], 3: [lyttKler(3), lyttKurv(3), lyttTekst(3), lyttRekke], 4: [lyttTekst(4), lyttTekst(4), lyttDiktat, lyttRekke, lyttKler(4)], 5: [lyttTekst(5), lyttTekst(5), lyttDiktat, lyttKurv(5)] }[n])(r)
});

/* ---------- Små tekster ---------- */
const LES3 = [
  { t: "My cat", e: "🐈‍⬛", x: `This is my cat. Her name is Pepper. She is black, and she has green eyes. Pepper sleeps on my bed. She likes milk, but she doesn't like dogs.`, q: [
    Qe("What colour is the cat?", "Black", "Green|White|Brown", "Det står {en:She is black}. Det er *øynene* som er grønne."),
    Qn("Hvor sover Pepper?", "I senga til den som forteller", "I en kurv|Under senga|Ute", "{en:On my bed} betyr «på senga mi»."),
    JN("Does Pepper like dogs?", false, "Det står {en:she doesn't like dogs}: hun liker *ikke* hunder."),
    FY("Hva passer?", "Pepper is a [cat|dog|girl].", "{en:This is my cat.} Pepper er en katt.")] },
  { t: "Welcome to the pool", e: "🏊", x: `Open: 10–6 every day
Children: £2. Adults: £4.
Don't run!
Shower before you swim.
No food or drink in the pool.`, q: [
    Qn("Hvor er dette skiltet?", "Ved et basseng", "Ved en butikk|I et bibliotek|På en buss", "{en:Pool} betyr «basseng», og {en:swim} betyr «svømme»."),
    Qe("How much does it cost for a child?", "£2", "£4|£6|£10", "Det står {en:Children: £2}. {en:Adults} er voksne."),
    FV("Hva får du *ikke* gjøre her?", "run|eat in the pool", "swim|shower", "{en:Don't run!} betyr «Ikke løp!», og {en:No food} betyr «ingen mat»."),
    Qn("Hva må du gjøre før du bader?", "Dusje", "Spise|Løpe|Betale fire pund", "{en:Shower before you swim} betyr «Dusj før du svømmer».")] },
  { t: "A note from Dad", e: "📝", x: `Hi Mia!
I am at the shop. There is soup in the fridge.
Please feed the fish and close the window.
I will be home at five o'clock.
Love, Dad`, q: [
    Qe("Where is Dad?", "At the shop", "In the garden|At school|At home", "Pappa skriver {en:I am at the shop.}"),
    FV("Hva skal Mia gjøre?", "feed the fish|close the window", "go to the shop|cook soup", "{en:Feed the fish} er å gi fisken mat, og {en:close the window} er å lukke vinduet."),
    Qn("Når kommer pappa hjem?", "Klokka fem", "Klokka fire|Om en time|I morgen", "{en:At five o'clock} betyr «klokka fem»."),
    Qe("Where is the soup?", "In the fridge", "On the table|At the shop|In the window", "{en:Fridge} er kort for {en:refrigerator}, altså kjøleskap.")] },
  { t: "Who am I?", e: "❓", x: `I live in the sea. I have eight arms and a very big head. I have no bones, so I can hide in small holes. I can change colour, too! When I am scared, I make a cloud of ink.`, q: [
    { type: "valg", sp: "Hvem er det som snakker?", svar: { f: em("🐙") }, feil: [{ f: em("🦈") }, { f: em("🦀") }, { f: em("🐋") }], losning: "Åtte armer, stort hode og ingen bein: Det er en blekksprut, {en:an octopus}.", hint: "Hvor mange armer har dyret?" },
    Qn("Hva betyr {en:no bones}?", "Ingen knokler", "Ingen armer|Ingen farger|Ingen venner", "Uten knokler er dyret mykt. Derfor kan det gjemme seg i små hull."),
    Qe("What can it change?", "Its colour", "Its name|Its head|Its arms", "Det står {en:I can change colour.}"),
    Qn("Hva gjør dyret når det er redd?", "Lager en sky av blekk", "Svømmer opp til overflaten|Bytter arm|Synger", "{en:A cloud of ink} er en sky av blekk. Da er det vanskelig å se dyret!")] },
  { t: "Fruit salad", e: "🍓🍌🍎", x: `You need: two apples, two bananas, ten strawberries and some orange juice.
1. Wash the apples and the strawberries.
2. Cut the fruit into small pieces.
3. Put everything in a big bowl.
4. Pour the juice over the fruit. Enjoy!`, q: [
    RK("Sett det du gjør, i rekkefølge.", "Wash the apples|Cut the fruit|Put it in a bowl|Pour the juice", "Følg tallene i oppskriften: vaske, kutte, legge i bolle og helle over."),
    Qe("How many strawberries do you need?", "Ten", "Two|Four|Twelve", "Det står {en:ten strawberries}."),
    Qn("Hva er {en:a bowl}?", "En bolle eller skål", "En ball|En kniv|Et glass", "Du legger alt oppi den, så det må være en bolle."),
    FY("Hva passer?", "Cut the fruit into small [pieces|bananas|knives].", "{en:Small pieces} betyr «små biter».")] },
  { t: "Lost!", e: "🐢", x: `Have you seen Speedy? He is a small, green tortoise. He is very slow, but he walked out of our garden on Sunday.
He has a white spot on his shell, and he loves strawberries.
Please call Ella: 555 0142`, q: [
    Qn("Hvorfor er plakaten laget?", "Skilpadda er borte.", "Noen vil selge en skilpadde.|Noen har mistet jordbær.|Det er loppemarked.", "{en:Lost} betyr «mistet» eller «borte»."),
    Qe("What is on his shell?", "A white spot", "A strawberry|A name|A green leaf", "Det står {en:He has a white spot on his shell.}"),
    Qn("Hva er morsomt med navnet Speedy?", "Det betyr «den raske», men skilpadda er treg.", "Det betyr «den grønne», men skilpadda er brun.|Det er et navn på en by.|Det betyr «jordbær».", "{en:Speed} betyr «fart». Og {en:slow} betyr «treg»!"),
    Qe("When did he walk out of the garden?", "On Sunday", "On Monday|Today|At night", "Det står {en:on Sunday}.")] },
  { t: "The little robot", e: "🤖", x: `Bip is a little robot. He lives in a school. Every night he cleans the floor. One night he finds a red mitten under a table.
"Who are you?" asks Bip. The mitten doesn't answer.
"You are shy," says Bip. "I am shy, too."
He puts the mitten on the teacher's desk and draws a heart next to it.`, q: [
    Qe("What does Bip do every night?", "He cleans the floor.", "He draws hearts on the desks.|He sleeps.|He reads books.", "{en:Every night he cleans the floor.}"),
    Qn("Hvorfor svarer ikke votten?", "En vott kan ikke snakke.", "Den er sint.|Den sover.|Den snakker bare norsk.", "Bip tror at votten er sjenert, men *vi* vet at votter ikke kan snakke. Det er det som er morsomt!"),
    Qn("Hva betyr {en:shy}?", "Sjenert", "Sint|Sulten|Rød", "Den som ikke tør svare, er kanskje sjenert. Det er det Bip tror."),
    RK("Hva skjer først, og hva skjer etterpå?", "Bip cleans the floor.|Bip finds a mitten.|Bip talks to the mitten.|Bip draws a heart.", "Følg fortellingen fra begynnelsen.")] },
  { t: "Postcard from Scotland", e: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", x: `Dear Grandad,
We are in Scotland! It is windy, and it rains every day, but it is beautiful here.
Yesterday we saw an old castle and lots of sheep. A man in a kilt played the bagpipes. It was very loud!
See you on Friday.
Love, Oscar`, q: [
    Qe("What is the weather like?", "Windy and rainy", "Hot and sunny|Cold and snowy|Dry and warm", "Oscar skriver {en:It is windy, and it rains every day.}"),
    Qn("Hvordan var lyden av sekkepipa?", "Veldig høy", "Veldig lav|Trist|Den virket ikke.", "{en:Loud} betyr at lyden er høy."),
    FV("Hva så Oscar i Skottland?", "a castle|sheep", "a lion|a snowman", "Han skriver {en:we saw an old castle and lots of sheep}."),
    Qe("Who gets the postcard?", "Oscar's grandfather", "Oscar's teacher|Oscar|A man in a kilt", "Kortet begynner med {en:Dear Grandad}, altså «Kjære bestefar».")] },
  { t: "Why do cats have whiskers?", e: "🐱", x: `Cats have long hairs on their faces. They are called whiskers.
Whiskers help the cat in the dark. The cat can feel things with them, even when it can't see.
A cat also uses its whiskers to check a small hole. If the whiskers touch both sides, the hole is too small!`, q: [
    Qn("Hva er {en:whiskers}?", "Værhår", "Poter|Ører|Klør", "Det står at de er lange hår i ansiktet: {en:long hairs on their faces}."),
    Qn("Når er værhårene ekstra nyttige?", "Når det er mørkt", "Når det er varmt|Når katten sover|Når katten er mett", "{en:In the dark} betyr «i mørket»."),
    JN("Is the hole big enough if the whiskers touch both sides?", false, "Da er hullet for lite: {en:too small}."),
    FY("Hva passer?", "The cat can [feel|read|cook] things with its whiskers.", "{en:Feel} betyr «føle».")] },
  { t: "Ben's first day", e: "🎒", x: `Today is Ben's first day at his new school. He doesn't know anyone. At break he stands next to the wall.
A girl with a yellow scarf comes over.
"Do you like marbles?" she asks. "I have twenty, but nobody to play with."
Ben smiles. "I love marbles!"`, q: [
    Qn("Hvordan tror du Ben har det først i friminuttet?", "Han er alene og litt usikker.", "Han er sint på jenta med det gule skjerfet.|Han er kjempeglad.|Han er syk.", "Han kjenner ingen og står alene ved veggen."),
    Qe("What does the girl ask him?", "Do you like marbles?", "What's your name?|Do you like my scarf?|Are you new here?", "Hun spør {en:Do you like marbles?} {en:Marbles} er klinkekuler."),
    Qe("How many marbles has the girl got?", "Twenty", "Twelve|Two|None", "Hun sier {en:I have twenty.}"),
    Qn("Hva kommer nok til å skje etterpå?", "De leker sammen med klinkekuler.", "Ben går hjem.|Jenta gir bort skjerfet.|De begynner å krangle om klinkekulene.", "Ben smiler og sier at han elsker klinkekuler. Da leker de nok sammen.")] },
  { t: "The moon", e: "🌕", x: `The moon goes around the Earth. It takes about a month.
There is no air on the moon, and there is no weather. So there is no wind and no rain.
The first people walked on the moon in 1969. Their footprints are still there today, because no wind can blow them away!`, q: [
    Qn("Hvorfor er fotsporene der fortsatt?", "Det er ingen vind som kan blåse dem bort.", "Noen passer på dem.|De er malt på.|Regnet på månen har gjort dem harde.", "Det står {en:no wind can blow them away}."),
    Qe("How long does it take the moon to go around the Earth?", "About a month", "About a day|About a year|About an hour", "{en:It takes about a month}: det tar omtrent en måned."),
    FV("Hva finnes *ikke* på månen?", "wind|rain|air", "footprints", "Det er ingen luft, og da blir det ikke vind og regn heller."),
    Qn("Hva betyr {en:footprints}?", "Fotspor", "Føtter|Bilder|Steiner", "{en:Foot} er fot, og {en:print} er avtrykk eller merke.")] },
  { t: "Nora's day", e: "📆", x: `7.00  Get up and feed the rabbit
8.30  School starts
12.00  Lunch
2.00  Walk home with Ivy
4.30  Football
6.00  Dinner at Dad's
8.30  Bed`, q: [
    Qe("When does Nora play football?", "At half past four", "At half past five|At four o'clock|At six o'clock", "Det står 4.30. Det er {en:half past four}, altså halv fem."),
    Qe("Who does Nora walk home with?", "Ivy", "Her dad|The rabbit|Her teacher", "Det står {en:Walk home with Ivy.}"),
    Qn("Hva må Nora gjøre før skolen?", "Gi kaninen mat", "Spille fotball|Spise middag|Gå tur med Ivy", "{en:Feed the rabbit} betyr «gi kaninen mat»."),
    Qn("Hvor spiser Nora middag i dag?", "Hos pappa", "På skolen|Hos Ivy|På fotballbanen", "{en:Dinner at Dad's} betyr «middag hos pappa».")] },
  { t: "Grandma's phone", e: "📱", x: `Grandma has a new phone. She sends me a message: "Hello Tom! I love my new phone! 🐸"
I write back: "Why did you send a frog?"
Grandma answers: "It is not a frog. It is a flower!"
Grandma needs new glasses, too.`, q: [
    Qn("Hva ville bestemor sende?", "En blomst", "En frosk|Et hjerte|Et par briller", "Bestemor sier {en:It is a flower!}"),
    Qe("What did Tom see in the message?", "A frog", "A flower|A phone|Glasses", "Tom spør {en:Why did you send a frog?}"),
    Qn("Hvorfor trenger bestemor nye briller?", "Hun ser ikke forskjell på en frosk og en blomst.", "Brillene er knust.|Hun mistet dem da hun kjøpte den nye telefonen.|Tom har lånt dem.", "Hun trodde at frosken var en blomst. Da ser hun nok dårlig!"),
    Qn("Hva betyr {en:message}?", "Melding", "Massasje|Telefon|Bilde", "Det er noe hun sender med telefonen: en melding.")] },
  { t: "The library is a quiet place", e: "📚", x: `Library rules
• Please be quiet.
• You can borrow five books at a time.
• Bring your books back after three weeks.
• No dogs, please. Guide dogs are welcome.
• Ask us if you need help. We love questions!`, q: [
    Qe("How many books can you borrow?", "Five", "Three|Four|Ten", "Det står {en:five books at a time}. Tre er antall uker."),
    Qn("Hvor lenge kan du låne bøkene?", "Tre uker", "Fem uker|Tre dager|En måned", "{en:After three weeks} betyr «etter tre uker»."),
    Qn("Hvilke hunder får komme inn?", "Førerhunder", "Små hunder|Ingen hunder|Hunder som er stille", "{en:Guide dogs} hjelper folk som ikke ser. {en:To guide} betyr «å lede»."),
    Qe("What should you do if you need help?", "Ask the people who work there", "Be quiet|Go home|Borrow a book", "Det står {en:Ask us if you need help.}")] },
  { t: "The fox and the ladder", e: "🦊🪜", x: `A fox saw some red apples high up in a tree. He jumped and jumped, but he couldn't reach them.
"I don't want them," said the fox. "They are probably sour."
A mouse looked at him. "There is a ladder behind the tree," she said.
Two minutes later the fox was eating. "Not sour at all!" he said, and he gave the biggest apple to the mouse.`, q: [
    Qn("Hvorfor sa reven at eplene var sure?", "Han var skuffet fordi han ikke nådde dem.", "Han hadde smakt på dem.|Musa sa det.|De var grønne.", "Han hadde ikke smakt! Han sa det bare fordi han ikke klarte å få tak i dem."),
    Qe("What was behind the tree?", "A ladder", "A mouse|An apple|A house", "Musa sier {en:There is a ladder behind the tree.}"),
    Qn("Hva betyr {en:reach}?", "Nå opp til", "Spise|Se|Plukke ned", "Han hoppet, men eplene hang for høyt. Han *nådde* dem ikke."),
    Qe("What did the mouse get?", "The biggest apple", "The ladder|A sour apple|Nothing", "Reven ga musa det største eplet. Det var takken for hjelpen.")] },
  { t: "A letter to the king", e: "👑", x: `Dear King,
My name is Sofia, and I am nine. I have three questions.
1. Is your crown heavy?
2. Do you have to make your own bed?
3. Can I borrow your garden for my birthday? There will be only thirty children and one donkey.
Please answer soon. My birthday is on Saturday!
Best wishes, Sofia`, q: [
    Qe("How many questions does Sofia ask?", "Three", "Nine|One|Thirty", "Hun skriver {en:I have three questions.}"),
    Qn("Hva vil Sofia låne?", "Hagen til kongen", "Krona til kongen|Et esel|Senga til kongen", "{en:Can I borrow your garden?} betyr «Kan jeg låne hagen din?»"),
    Qn("Hva betyr {en:heavy}?", "Tung", "Fin|Dyr|Gammel", "Hun lurer på krona. Gull veier mye, så hun spør om den er tung."),
    Qe("Why must the king answer soon?", "Her birthday is on Saturday.", "She is leaving.|The donkey is ill.|She is only nine years old.", "{en:Please answer soon. My birthday is on Saturday!}")] },
  { t: "Night in the tent", e: "⛺", x: `Kofi and his mum were in a tent in the forest. It was dark. Suddenly they heard a noise. Crunch, crunch, crunch!
"Is it a bear?" whispered Kofi.
Mum took the torch and opened the tent very slowly.
Outside sat a little hedgehog. It was eating their biscuits.
"Good night, bear," said Kofi, and he laughed.`, q: [
    Qe("What was the noise?", "A hedgehog eating biscuits", "A bear eating fish|The wind in the trees|Mum eating biscuits", "Det satt et pinnsvin utenfor og spiste kjeksene deres."),
    Qn("Hva betyr {en:whispered}?", "Hvisket", "Ropte|Sang|Lo", "Når du er redd og ikke vil bli hørt, *hvisker* du."),
    Qn("Hva er {en:a torch} her?", "En lommelykt", "En stokk|En telefon|Et bål", "Det var mørkt, og mamma ville se. Da trenger hun en lommelykt."),
    Qn("Hvorfor sier Kofi {en:Good night, bear}?", "Han tuller fordi han først trodde det var en bjørn.", "Pinnsvinet heter Bear.|Han ser en bjørn bak pinnsvinet.|Han har glemt hva pinnsvin heter.", "Først var han redd for en bjørn. Nå ler han av det.")] },
  { t: "Ask the zookeeper", e: "🦒", x: `Q: How long does a giraffe sleep?
A: Not very long! Giraffes in the wild often sleep less than two hours a day.
Q: How tall is a baby giraffe?
A: About 1.8 metres. That is taller than many grown-ups!
Q: What does a giraffe eat?
A: Leaves, mostly. It has a very long tongue, and it uses it to pull the leaves from the trees.`, q: [
    Qe("What do giraffes eat?", "Mostly leaves", "Mostly fish|Mostly meat|Mostly bananas", "{en:Leaves, mostly.} Det betyr «blader, for det meste»."),
    Qn("Hva betyr {en:tongue}?", "Tunge", "Hals|Tann|Hale", "Sjiraffen bruker den til å dra blader av trærne. Ordet ligner på det norske."),
    Qn("Hva er overraskende med en nyfødt sjiraff?", "Den er høyere enn mange voksne mennesker.", "Den sover hele dagen.|Den har ingen tunge.|Den spiser fisk.", "{en:Taller than many grown-ups}: høyere enn mange voksne."),
    JN("Do wild giraffes sleep a lot?", false, "De sover ofte mindre enn to timer om dagen: {en:less than two hours}.")] },
  { t: "The rainy picnic", e: "🧺🌧️", x: `Aisha packed sandwiches, juice and a chocolate cake. "It's going to be a perfect picnic!" she said.
But when they got to the park, it started to rain. It poured down.
Aisha looked at the wet grass and sighed. Then her brother had an idea.
They ran home, put a blanket on the living room floor and opened the basket there.
"No ants and no wasps," said Aisha. "This is better!"`, q: [
    Qn("Hvorfor kunne de ikke spise i parken?", "Det regnet kraftig.", "De glemte maten.|Det var for mange maur.|Parken var stengt.", "{en:It poured down} betyr at det pøsregnet."),
    Qe("Who had a good idea?", "Aisha's brother", "Aisha|The ants|Aisha's mum", "{en:Her brother had an idea.}"),
    Qn("Hva betyr {en:sighed}?", "Sukket", "Lo|Sang|Løp", "Hun så på det våte gresset og var skuffet. Da sukker man."),
    Qn("Hvorfor var det bedre inne?", "Det var ingen maur og veps der.", "Kaka var større.|De hadde mer mat.|Det var varmere enn i sola.", "{en:No ants and no wasps}: ingen maur og ingen veps.")] },
  { t: "The boy who counted stars", e: "🌌", x: `Yusuf couldn't sleep, so he counted the stars outside his window. He counted to ninety-nine. Then a cloud came.
The next night he started again. This time his little sister asked him a question, and he forgot the number.
On the third night he had a better plan. He took a pencil and made one dot for each star.
In the morning, there were hundreds of dots on the paper. "Now I have the sky in my room," said Yusuf.`, q: [
    RK("Sett det som skjer, i rekkefølge.", "Yusuf counts to ninety-nine.|His sister asks a question.|Yusuf makes dots on paper.|He has the sky in his room.", "Første natt teller han til 99, andre natt blir han forstyrret, og tredje natt tegner han prikker."),
    Qe("Why did he stop the first night?", "A cloud came.", "He fell asleep.|His sister talked to him.|He had no paper.", "{en:Then a cloud came.} Da så han ikke stjernene lenger."),
    Qn("Hva var så lurt med den nye planen?", "Han trengte ikke huske tallet.", "Han fikk sove lenge.|Søsteren kunne telle for ham.|Skyen ble borte.", "Han lagde én prikk for hver stjerne, så han kunne ikke glemme noe."),
    Qn("Hva mener Yusuf med {en:Now I have the sky in my room}?", "Arket med prikker er som en stjernehimmel.", "Det er hull i taket.|Han har fanget en stjerne.|Vinduet er åpent.", "Prikkene på arket er stjernene han så på himmelen.")] }
];
ferdighet({
  id: "e3-les", fag: "engelsk", trinn: 3, kap: SF, navn: "Små engelske tekster", ikon: "📖", om: "Fortellinger, skilt, beskjeder og fakta. Du kan mer enn du tror!", lang: true,
  forklar: () => [
    { t: "Når du skal lese engelsk, så se på *overskriften* og *bildet* først. Hva tror du teksten handler om?", f: F.ark(en("Have you seen Speedy? He is a small, green tortoise."), { tittel: "Lost! 🐢", farge: "gronn" }) },
    { t: "Les hele teksten én gang uten å stoppe, selv om det er ord du ikke kan.", f: punkter(["1. Se på bildet og overskriften.", "2. Les alt en gang.", "3. Les spørsmålet.", "4. Finn stedet der svaret står."]) },
    { t: "Møter du et ukjent ord? Se på ordene *rundt*. {en:He is very slow, but he walked out of our garden.} Et dyr som er {en:slow}, med skall … Da må {en:tortoise} være ei skilpadde!", f: kort([["🐢", [["tortoise", "rod"]]], "=", ["🐌", ["slow"]], "+", ["🛡️", ["shell"]]], { s: 20 }) },
    { t: "Svaret står nesten alltid i teksten. Finn det, og pek på det med fingeren før du svarer.", f: setn(["He has ", ["a white spot", "gronn"], " on his shell."], 26) },
    { t: "Trykk på høyttaleren hvis du vil høre teksten mens du leser. Det er ikke juks, det er en smart måte å lære på!", f: em("📖👂") }
  ],
  oppgave: (n, r) => lesT(LES3, n, r, n < 3 ? 3 : 4, .5)
});

/* ---------- Rim og regler (alle er gamle folkerim eller falt i det fri) ---------- */
// t tittel, e bilde, l linjer med [rimordet|feil|feil], no hva linjene betyr, om hva rimet handler om, rim: ord som rimer
const RIM = [
  { t: "Twinkle, Twinkle, Little Star", e: "⭐", l: ["Twinkle, twinkle, little star,", "How I wonder what you [are|am|do]!", "Up above the world so high,", "Like a diamond in the [sky|sea|tree]."], no: ["Blink, blink, lille stjerne", "Som jeg undrer på hva du er!", "Høyt der oppe over verden", "Som en diamant på himmelen"], om: "en stjerne som blinker på himmelen", rim: ["star", "are"], rim2: ["high", "sky"] },
  { t: "Humpty Dumpty", e: "🥚", l: ["Humpty Dumpty sat on a wall,", "Humpty Dumpty had a great [fall|time|egg].", "All the king's horses and all the king's men", "Couldn't put Humpty together [again|today|now]."], no: ["Humpty Dumpty satt på en mur", "Humpty Dumpty falt stygt ned", "Alle hestene og mennene til kongen", "Klarte ikke å sette Humpty sammen igjen"], om: "en som falt ned fra en mur og gikk i stykker", rim: ["wall", "fall"], rim2: ["men", "again"] },
  { t: "Jack and Jill", e: "🪣", l: ["Jack and Jill went up the [hill|road|tree]", "To fetch a pail of water.", "Jack fell down and broke his [crown|leg|bike],", "And Jill came tumbling after."], no: ["Jack og Jill gikk opp på bakken", "For å hente ei bøtte med vann", "Jack falt ned og slo seg i hodet", "Og Jill kom trillende etter"], om: "to som skulle hente vann på en bakke", rim: ["Jill", "hill"], rim2: ["down", "crown"] },
  { t: "Hickory, Dickory, Dock", e: "🐭🕐", l: ["Hickory, dickory, dock,", "The mouse ran up the [clock|wall|tree].", "The clock struck one,", "The mouse ran down."], no: ["Hikkeri, dikkeri, dokk", "Musa løp opp på klokka", "Klokka slo ett", "Musa løp ned"], om: "ei mus som løp opp på ei klokke", rim: ["dock", "clock"] },
  { t: "Baa, Baa, Black Sheep", e: "🐑", l: ["Baa, baa, black sheep,", "Have you any [wool|milk|grass]?", "Yes, sir, yes, sir,", "Three bags [full|big|red]."], no: ["Bæ, bæ, svarte sau", "Har du noe ull?", "Ja, herre, ja, herre", "Tre fulle sekker"], om: "en sau som har tre sekker med ull", rim: ["wool", "full"] },
  { t: "Row, Row, Row Your Boat", e: "🚣", l: ["Row, row, row your boat,", "Gently down the [stream|river|sea].", "Merrily, merrily, merrily, merrily,", "Life is but a [dream|boat|game]."], no: ["Ro, ro, ro båten din", "Rolig nedover bekken", "Muntert, muntert, muntert, muntert", "Livet er bare en drøm"], om: "å ro rolig nedover en bekk", rim: ["stream", "dream"] },
  { t: "Hey Diddle Diddle", e: "🐄🌙", l: ["Hey diddle diddle,", "The cat and the [fiddle|piano|mouse],", "The cow jumped over the [moon|house|sun].", "The little dog laughed to see such fun,", "And the dish ran away with the [spoon|fork|cup]."], no: ["Hei diddeli did", "Katten og fela", "Kua hoppet over månen", "Den lille hunden lo da den så noe så gøy", "Og fatet rømte sammen med skjeen"], om: "ei ku som hoppet over månen", rim: ["moon", "spoon"], rim2: ["diddle", "fiddle"] },
  { t: "One, Two, Buckle My Shoe", e: "👞", l: ["One, two, buckle my [shoe|hat|coat];", "Three, four, knock at the [door|wall|window];", "Five, six, pick up [sticks|stones|leaves];", "Seven, eight, lay them [straight|down|here];", "Nine, ten, a big fat [hen|dog|cow]."], no: ["En, to, spenn skoen min", "Tre, fire, bank på døra", "Fem, seks, plukk opp pinner", "Sju, åtte, legg dem rett", "Ni, ti, ei stor og feit høne"], om: "å telle til ti med noe som rimer på tallene", rim: ["two", "shoe"], rim2: ["ten", "hen"] },
  { t: "Mary Had a Little Lamb", e: "👧🐑", l: ["Mary had a little lamb,", "Its fleece was white as [snow|milk|wool];", "And everywhere that Mary went,", "The lamb was sure to [go|run|sleep]."], no: ["Mary hadde et lite lam", "Ulla var hvit som snø", "Og overalt der Mary gikk", "Kom alltid lammet også"], om: "et lam som fulgte etter jenta si overalt", rim: ["snow", "go"] },
  { t: "London Bridge Is Falling Down", e: "🌉", l: ["London Bridge is falling [down|up|in],", "Falling down, falling down.", "London Bridge is falling down,", "My fair [lady|king|bridge]."], no: ["London Bridge ramler ned", "Ramler ned, ramler ned", "London Bridge ramler ned", "Min vakre dame"], om: "ei bru som holder på å ramle ned", ikkeRekke: true },
  { t: "Rain, Rain, Go Away", e: "🌧️", l: ["Rain, rain, go [away|home|up],", "Come again another [day|time|week]."], no: ["Regn, regn, gå din vei", "Kom igjen en annen dag"], om: "å be regnet komme en annen dag", rim: ["away", "day"], ikkeRekke: true },
  { t: "Star Light, Star Bright", e: "🌟", l: ["Star light, star bright,", "First star I see [tonight|today|again],", "I wish I may, I wish I might,", "Have the wish I wish tonight."], no: ["Stjernelys, klare stjerne", "Den første stjerna jeg ser i kveld", "Jeg ønsker at jeg kan, jeg ønsker at jeg må", "Få det ønsket jeg ønsker meg i kveld"], om: "å ønske seg noe når du ser den første stjerna", rim: ["bright", "tonight"] },
  { t: "Little Miss Muffet", e: "🕷️", l: ["Little Miss Muffet sat on a [tuffet|chair|wall],", "Eating her curds and whey;", "There came a big spider, who sat down [beside|behind|under] her,", "And frightened Miss Muffet away."], no: ["Lille frøken Muffet satt på en tue", "Og spiste ostemasse og myse", "Så kom det en stor edderkopp som satte seg ved siden av henne", "Og skremte bort frøken Muffet"], om: "ei jente som ble skremt av en edderkopp", rim: ["Muffet", "tuffet"], rim2: ["whey", "away"] },
  { t: "Pussycat, Pussycat", e: "🐈👑", l: ["Pussycat, pussycat, where have you been?", "I've been to London to visit the [Queen|king|zoo].", "Pussycat, pussycat, what did you there?", "I frightened a little mouse under her [chair|bed|table]."], no: ["Pus, pus, hvor har du vært?", "Jeg har vært i London og besøkt dronninga", "Pus, pus, hva gjorde du der?", "Jeg skremte ei lita mus under stolen hennes"], om: "en katt som besøkte dronninga i London", rim: ["been", "Queen"], rim2: ["there", "chair"] },
  { t: "One, Two, Three, Four, Five", e: "🐟☝️", l: ["One, two, three, four, five,", "Once I caught a fish [alive|today|asleep].", "Six, seven, eight, nine, ten,", "Then I let it go [again|home|now]."], no: ["En, to, tre, fire, fem", "En gang fanget jeg en levende fisk", "Seks, sju, åtte, ni, ti", "Så slapp jeg den fri igjen"], om: "en som fanget en fisk og slapp den fri igjen", rim: ["five", "alive"], rim2: ["ten", "again"] },
  { t: "The Grand Old Duke of York", e: "🪖⛰️", l: ["The grand old Duke of York,", "He had ten thousand [men|cats|boats];", "He marched them up to the top of the hill,", "And he marched them down [again|later|home]."], no: ["Den store, gamle hertugen av York", "Han hadde ti tusen menn", "Han marsjerte dem opp på toppen av bakken", "Og så marsjerte han dem ned igjen"], om: "en hertug som gikk opp og ned en bakke med mennene sine", rim: ["men", "again"] }
];
const RIMORD = ["star are car far", "wall fall ball tall", "hill Jill will pill", "clock sock rock lock", "stream dream cream team", "moon spoon soon June", "snow go toe grow", "day away play say", "bright night light kite", "chair there bear hair", "ten hen men pen", "shoe two blue zoo", "door four floor more", "six sticks mix pics", "eight gate late plate", "sky high my pie", "bee tree sea key", "cat hat bat mat", "house mouse", "five alive dive hive"].map(s => s.split(" "));
const TUNGE = R(`She sells seashells on the seashore.#s og sh#Hun selger skjell på stranda.
Peter Piper picked a peck of pickled peppers.#p#Peter Piper plukket et mål med syltet paprika.
How much wood would a woodchuck chuck if a woodchuck could chuck wood?#w og ch#Hvor mye ved ville et skogmurmeldyr kastet hvis det kunne kaste ved?
Betty Botter bought some butter.#b#Betty Botter kjøpte litt smør.
Six silly sheep slept in a ship.#s og sh#Seks tullete sauer sov i et skip.
Three thirsty thrushes think of tea.#th#Tre tørste troster tenker på te.
Fred fried five flat fish on Friday.#f#Fred stekte fem flate fisker på fredag.
Ten tiny turtles took a taxi to town.#t#Ti bittesmå skilpadder tok en taxi til byen.
Betty's big blue balloon blew away.#b#Den store, blå ballongen til Betty blåste bort.
Willy the whale wants warm water.#w#Hvalen Willy vil ha varmt vann.
Greta the goat grows green grapes.#g#Geita Greta dyrker grønne druer.
Charlie chews cheese and cherries on a chair.#ch#Charlie tygger ost og kirsebær på en stol.`);
ferdighet({
  id: "e3-rim", fag: "engelsk", trinn: 3, kap: SF, navn: "Rim og regler", ikon: "🎶", om: "Gamle engelske rim som barn har sunget i flere hundre år.",
  forklar: () => [
    { t: "Barn i England har sunget {en:nursery rhymes} i flere hundre år. Det er små rim, som «Bæ, bæ, lille lam» på norsk. Hør på dette!", f: F.ark(["Twinkle, twinkle, little star,", "How I wonder what you are!", "Up above the world so high,", "Like a diamond in the sky."].map(en).join("\n"), { tittel: "⭐", farge: "bla" }) },
    { t: "To ord **rimer** når de slutter med samme *lyd*. Da hjelper rimet deg å huske det neste ordet!", f: kort([["⭐", ["st", ["ar", "rod"]]], "~", ["❓", [["are", "rod"]]]]) },
    { t: "Merk at rimord kan **skrives** ulikt: {en:shoe} og {en:two}, {en:sky} og {en:high}. Du må lytte, ikke bare se!", f: F.tabell([["Rimer", "Rimer også"], [en("two"), en("shoe")], [en("four"), en("door")], [en("eight"), en("straight")]]) },
    { t: "En {en:tongue twister} er en setning som krøller tunga. Si denne tre ganger fort: {en:Six silly sheep slept in a ship.}", f: em("👅🌀") },
    { t: "Noen ord i rimene er veldig gamle. {en:Pail} er ei bøtte, og {en:fiddle} er ei fele. Du trenger ikke forstå alt for å synge med!", f: kort([["🪣", ["pail"]], ["🎻", ["fiddle"]]]) }
  ],
  oppgave(n, r) {
    const x = r.av(RIM), andre = k => r.trekk(RIM.filter(y => y !== x), k), hull = r.av(x.l.filter(q => /\[/.test(q))), hi = x.l.indexOf(hull), heleL = x.l.map(hel), ark = (skjul) => F.ark(x.l.map((q, i) => i === skjul ? "…" : en(hel(q))).join("\n"), { tittel: x.e, farge: "lilla" });
    const fyllR = () => ({ type: "fyll", sp: `Hvilket ord rimer og passer?\n(${x.no.slice(Math.max(0, hi - 1), hi + 1).map(pkt).join(" ")})`, fig: em(x.e), tekst: (hi && !/\[/.test(x.l[hi - 1]) ? x.l[hi - 1] + "\n" : hi && hi !== 0 ? hel(x.l[hi - 1]) + "\n" : "") + hull, sprak: "en", hint: "Si linjene høyt. Hvilket ord gir samme lyd på slutten?", losning: `Fra {en:${x.t}}: ${en(hel(hull))}` });
    const skrivR = () => { const q = rette(hull)[0]; return { type: "fyll", sp: `Skriv ordet som mangler i rimet${antB({ o: q })}.\n(${x.no.slice(Math.max(0, hi - 1), hi + 1).map(pkt).join(" ")})`, tekst: (hi ? hel(x.l[hi - 1]) + "\n" : "") + med(hull, `[${q}]`), sprak: "en", hint: `Ordet begynner på **${q[0]}** og har ${q.length} bokstaver.`, losning: `Fra {en:${x.t}}: ${en(hel(hull))}` }; };
    const hvilket = () => ({ type: "valg", sp: `Hvilket rim handler om ${x.om}?`, svar: x.t, feil: andre(3).map(y => y.t), sprak: "en", hint: "Let etter et ord du kjenner i titlene.", losning: `{en:${x.t}} handler om ${x.om}.` });
    const lyttR = () => { const i = r.hel(0, x.l.length - 1), y = r.trekk(x.no.filter((_, j) => j !== i && x.no.indexOf(x.no[j]) === j && x.no[j] !== x.no[i]), 2), z = andre(1)[0].no[1]; return { type: "valg", sp: "Lytt til linja. Hva betyr den?", ...lytt(heleL[i]), svar: pkt(x.no[i]), feil: [...new Set([...y, z])].filter(q => q !== x.no[i]).map(pkt), hint: "Lytt etter ett ord du kjenner.", losning: `${en(heleL[i])} betyr omtrent: ${pkt(x.no[i])}` }; };
    const rekkeR = () => { const q = r.av(RIM.filter(y => !y.ikkeRekke)); return { type: "rekke", sp: `Sett linjene i rimet i riktig rekkefølge.`, fig: em(q.e), svar: q.l.map(hel), sprak: "en", hint: `Rimet begynner slik: ${en(hel(q.l[0]))}`, losning: `Slik går {en:${q.t}}:\n${q.l.map(z => en(hel(z))).join("\n")}` }; };
    const rimer = () => { const g = r.av(RIMORD), [a, b] = r.trekk(g, 2), f = r.trekk(RIMORD.filter(q => q !== g), 3).map(q => r.av(q)); return { type: "valg", sp: `Hvilket ord rimer på ${en(a)}?`, svar: b, feil: f, sprak: "en", hint: "Si ordene høyt. Lytt til slutten av ordet, ikke bare se på bokstavene.", losning: `${en(a)} og ${en(b)} slutter med samme lyd.` }; };
    const parR = () => { const g = r.trekk(RIMORD, 4).map(q => r.trekk(q, 2)); return { type: "par", sp: "Finn ordene som rimer.", par: g.map(q => [en(q[0]), en(q[1])]), hint: "Si ordene høyt.", losning: g.map(q => `${en(q[0])} – ${en(q[1])}`).join(", ") + "." }; };
    const ikke = () => { const g = r.av(RIMORD.filter(q => q.length > 2)), a = r.trekk(g, 3), u = r.av(r.av(RIMORD.filter(q => q !== g))); return { type: "valg", sp: "Hvilket ord rimer **ikke** med de andre?", svar: u, feil: a, sprak: "en", hint: "Tre av ordene slutter med samme lyd.", losning: `${og(a.map(en))} rimer. Det gjør ikke ${en(u)}.` }; };
    const tunge = () => { const y = r.av(TUNGE); return r.sjanse(.5) ? { type: "valg", sp: `Hva betyr denne tungekrølleren? Prøv å si den fort!\n${en(y[0])}`, svar: y[2], feil: r.trekk(TUNGE.filter(q => q !== y), 3).map(q => q[2]), hint: "Let etter ett ord du kjenner.", losning: `${en(y[0])} betyr «${y[2]}»` } : { type: "bygg", sp: `Bygg tungekrølleren: «${y[2]}»`, svar: y[0].split(" ").length > 11 ? ["How much wood", "would a woodchuck chuck", "if a woodchuck", "could chuck wood?"] : y[0].split(" "), skille: " ", sprak: "en", hint: `Mange av ordene har lyden **${y[1]}**.`, losning: `${en(y[0])} Prøv å si den tre ganger fort!` }; };
    const fakta = () => { const [q, s, f, h] = r.av(R(`Hva er {en:hot cross buns}, som har sin egen sang?#Boller med et kors på, som mange spiser i påsken#Varme pølser med brød|Pannekaker med sirup|Sokker med rutemønster#{en:Bun} betyr «bolle», og {en:cross} betyr «kors».
Hva er {en:nursery rhymes}?#Gamle barnerim og barnesanger#Nye popsanger|Sanger som bare voksne synger|Rim om sykehus#Barn har lært dem av voksne i flere hundre år.
Hva er {en:a tongue twister}?#En setning som er vanskelig å si fort#En dans med tunga|En rask bil|En sang uten ord#{en:Tongue} er tunge, og {en:twist} er å vri.
Hvilket norsk rim ligner på {en:Baa, Baa, Black Sheep}?#Bæ, bæ, lille lam#Ro, ro til fiskeskjær|Fader Jakob|Lille Petter Edderkopp#Begge handler om en sau eller et lam som har ull.
Humpty Dumpty blir nesten alltid tegnet som noe som lett går i stykker. Hva?#Et egg#En vase|En ballong|En snømann#Et egg går i stykker når det faller, og ingen kan sette det sammen igjen.
London Bridge finnes på ordentlig. Hvilken elv går den over?#Themsen#Nilen|Glomma|Seinen#Themsen heter {en:the Thames} på engelsk og renner gjennom London.
Hva er {en:fleece} i {en:Mary Had a Little Lamb}?#Ulla til lammet#Halen til lammet|Mora til lammet|Bjella til lammet#Ulla var hvit som snø: {en:white as snow}. I dag kaller vi også en varm jakke for fleece!`)); return { type: "valg", sp: q, svar: s, feil: L(f), hint: "Tenk på hva ordene i rimet betyr.", losning: h }; };
    return r.av({ 1: [rimer, parR, fyllR, hvilket], 2: [fyllR, rimer, lyttR, hvilket, parR], 3: [fyllR, rekkeR, lyttR, ikke, fakta], 4: [rekkeR, tunge, skrivR, ikke, fyllR], 5: [skrivR, skrivR, tunge, rekkeR, fakta] }[n])();
  },
  rask: r => { const g = r.av(RIMORD), [a, b] = r.trekk(g, 2); return { q: a, svar: b, feil: r.trekk(RIMORD.filter(q => q !== g), 3).map(q => r.av(q)), sprak: "en" }; }
});

/* ---------- Fester og hverdag ---------- */
// bilde # navn # når (norsk) # måned (engelsk) # hvor # setning på engelsk # norsk forklaring
const FEST = R(`🎄#Christmas Day#25. desember#December#Storbritannia, USA og mange andre land#Children open their presents in the morning and find small gifts in a big stocking.#I Storbritannia og USA åpner barna gavene om morgenen 25. desember. I Norge gjør de fleste det kvelden før.
🎁#Boxing Day#26. desember#December#Storbritannia, Canada og Australia#It is the day after Christmas Day. Many people visit family, go for a walk or watch football.#Dagen heter andre juledag på norsk. Den har ingenting med boksing å gjøre!
🎆#Bonfire Night#5. november#November#Storbritannia#People light big fires and watch fireworks in the dark.#{en:Bonfire} er et stort bål. Kvelden heter også {en:Guy Fawkes Night}.
🎃#Halloween#31. oktober#October#USA, Irland, Storbritannia og Norge#Children wear costumes, knock on doors and say "Trick or treat!"#Halloween kommer fra gamle skikker i Irland og Skottland.
🦃#Thanksgiving#den fjerde torsdagen i november#November#USA#Families eat a big dinner with turkey and say thank you for the good things in life.#{en:Thanks} betyr «takk», og {en:giving} betyr «å gi». Canada har også {en:Thanksgiving}, men i oktober.
☘️#St Patrick's Day#17. mars#March#Irland#People wear green clothes and watch big parades in Dublin.#Irland blir kalt «den grønne øya», og mange har på seg noe grønt.
🥞#Pancake Day#en tirsdag i februar eller mars#February#Storbritannia og Irland#People eat pancakes with lemon and sugar. Some run races with a frying pan!#Dagen heter fetetirsdag på norsk. Da var det om å gjøre å bruke opp egg og melk før fasten.
🇺🇸#Independence Day#4. juli#July#USA#It is the birthday of the USA. Families have picnics and watch fireworks.#Mange sier bare {en:the Fourth of July}.
🍁#Canada Day#1. juli#July#Canada#People wear red and white, and the flag has a big red leaf on it.#Rødt og hvitt er fargene i det canadiske flagget, som har et lønneblad i midten.
🇳🇴#Constitution Day#17. mai#May#Norge#Children walk in long parades, wave flags and eat lots of ice cream.#Det er den norske grunnlovsdagen. {en:Constitution} betyr «grunnlov».
💌#Valentine's Day#14. februar#February#Storbritannia, USA og mange andre land#People send cards with red hearts to someone they like. Many cards have no name on them.#I Storbritannia er det vanlig at kortet er hemmelig. Da må du gjette hvem det er fra!
🎊#New Year's Eve#31. desember#December#nesten hele verden#People stay up until midnight and say goodbye to the old year.#I Skottland heter kvelden {en:Hogmanay}. {en:Eve} betyr «kvelden før».
🪔#Diwali#i oktober eller november#October#India og mange andre land#Families light many small lamps, share sweets and watch fireworks.#Diwali er hinduenes lysfest. Den feires også av mange i Storbritannia og Norge.
🐣#Easter#i mars eller april#April#mange land#Children look for chocolate eggs in the garden.#I Storbritannia og USA er eggejakt i hagen vanlig. I Norge drar mange på fjellet og spiser appelsiner.
🕯️#St Lucia's Day#13. desember#December#Norge og Sverige#Children wear white, carry lights and sing early in the morning.#I barnehager og på skoler går barna i tog og deler ut lussekatter.
🌙#Eid#når måneden ramadan er over#Eid#mange land#Muslim families wear their best clothes, visit each other and eat good food together.#Id, eller {en:Eid}, feires av muslimer i hele verden. Datoen flytter seg fra år til år.`);
const HVD = R(`Mange skoler i England har noe som er uvanlig i Norge. Hva?#Skoleuniform#Friminutt|Bibliotek|Mattetimer#{en:School uniform} er like klær til alle elevene. Det er vanlig i Storbritannia.
På hvilken side av veien kjører bilene i Storbritannia?#På venstre side#På høyre side|Midt i veien|Det bestemmer de selv.#I Storbritannia, Irland, Australia og New Zealand kjører de på venstre side.
Hvilken farge har de vanlige skolebussene i USA?#Gul#Rød|Blå|Grønn#De store, gule skolebussene er lette å se i trafikken.
Hva heter pengene i Storbritannia?#{en:Pounds} (pund)#{en:Dollars} (dollar)|{en:Kroner}|{en:Euros} (euro)#Tegnet for pund er £. Det er hundre {en:pence} i ett pund.
Hva heter pengene i USA?#{en:Dollars} (dollar)#{en:Pounds} (pund)|{en:Kroner}|{en:Euros} (euro)#Tegnet for dollar er $. Det er hundre {en:cents} i én dollar.
Hvordan er været i Australia i jula?#Varmt, for det er sommer der#Kaldt, med mye snø|Helt mørkt hele dagen|Akkurat som i Norge#Australia ligger på den andre siden av jordkloden. Når vi har vinter, har de sommer.
Hva sier engelske barn på Halloween når noen åpner døra?#{en:Trick or treat!}#{en:Merry Christmas!}|{en:Good night!}|{en:Happy birthday!}#{en:Trick} er en skøyerstrek, og {en:treat} er noe godt.
Hva er {en:a packed lunch}?#Matpakke#Middag på restaurant|Frokost på senga|En lukket butikk#Barn i Norge har ofte matpakke. I England spiser mange varm mat på skolen, men noen har med seg {en:a packed lunch}.
Hva heller mange i Storbritannia i teen sin?#Melk#Brus|Kakao|Suppe#Te med melk er veldig vanlig i Storbritannia.
Hva betyr det å stå i {en:a queue}?#Stå i kø#Stå på hodet|Stå på scenen|Stå opp tidlig#Folk i Storbritannia er kjent for å stå pent i kø.
Hva er {en:fish and chips}?#Stekt fisk med pommes frites#Fisk med potetgull|Fiskesuppe|Fiskekaker med ris#{en:Chips} i Storbritannia er varme pommes frites. Potetgull heter {en:crisps}.
Hvor henger mange britiske barn julestrømpen sin?#Ved senga eller peisen#Ute på gata|På skolen|I bilen#Strømpen heter {en:a stocking}. Barna håper at den er full neste morgen.
Hva skjer når to britiske barn drar i hver sin ende av {en:a Christmas cracker}?#Den smeller, og det er en liten ting og en papirkrone inni.#Den lyser i mørket.|Den begynner å synge.|Den blir til en kjeks.#{en:Christmas crackers} ligger på bordet når de spiser julemiddag.
Hva er brunost kjent for i engelsktalende land?#Å være typisk norsk#Å være typisk skotsk|Å være laget av nøtter|Å være sjokolade#Den blir ofte kalt {en:brown cheese}, og mange synes den er søt og rar!
Hvilken idrett med ball og flatt balltre er veldig populær i England, India og Australia?#{en:Cricket}#{en:Baseball}|{en:Ice hockey}|{en:Skiing}#{en:Cricket} betyr også «siriss»!
Hvilken idrett med rundt balltre er veldig populær i USA?#{en:Baseball}#{en:Cricket}|{en:Handball}|{en:Skiing}#{en:Base} er stedet du løper til, og {en:ball} er ball.
Hva tar de fleste i Norge av seg når de kommer inn i et hus?#Skoene#Brillene|Genseren|Sokkene#I Storbritannia og USA er det mange som beholder skoene på inne.
Hvor gamle er barn i England når de begynner på skolen?#Fire eller fem år#Sju år|Åtte år|Tre år#I Norge begynner barna det året de fyller seks.
Hva heter flagget til Storbritannia?#{en:The Union Jack}#{en:The Maple Leaf}|{en:The Stars and Stripes}|{en:The Big Ben}#Det er rødt, hvitt og blått. {en:The Stars and Stripes} er flagget til USA.
Hva er {en:Big Ben}?#Ei stor klokke i London#Kongen av England|Et fjell i Skottland|En rød buss#{en:Big Ben} er egentlig navnet på den store klokka i tårnet, men mange kaller hele tårnet det.`);
const FTEKST = [
  { t: "Two Christmases", e: "🎄", x: `Emma lives in England, and her cousin Jonas lives in Norway.
Jonas opens his presents on Christmas Eve, after dinner. Then the family walks around the Christmas tree and sings.
Emma must wait! She hangs up a stocking and goes to bed. She opens her presents on Christmas morning.
"You are so lucky," says Emma. "You get your presents first!"
"But you get a stocking," says Jonas.`, q: [
    Qe("When does Jonas open his presents?", "On Christmas Eve", "On Christmas Day|On Boxing Day|On his birthday", "{en:Christmas Eve} er julaften, 24. desember."),
    Qn("Hvorfor synes Emma at Jonas er heldig?", "Han får gavene sine først.", "Han får flere gaver.|Han har en strømpe.|Han får mest middag.", "{en:You get your presents first!}"),
    FV("Hva gjør familien til Jonas?", "They walk around the tree.|They sing.", "They hang up stockings.|They open presents in the morning.", "I Norge går mange rundt juletreet og synger."),
    Qe("What does Emma hang up?", "A stocking", "A tree|A present|A bell", "{en:Stocking} er en lang strømpe.")] },
  { t: "The pancake race", e: "🥞🏃", x: `On Pancake Day there is a race in Sam's village. Everybody runs with a frying pan. In the pan there is a pancake.
You must toss the pancake three times before the finish line.
Sam tosses his pancake high up in the air. It doesn't come down!
It is on the head of the man behind him.`, q: [
    Qn("Hva må du gjøre før du kommer i mål?", "Kaste pannekaka opp i lufta tre ganger", "Spise tre pannekaker|Steke en pannekake|Løpe tre runder", "{en:Toss the pancake three times}: kaste den opp tre ganger."),
    Qe("Where is Sam's pancake?", "On a man's head", "In the pan|In a tree|On the ground", "{en:It is on the head of the man behind him.}"),
    Qn("Hva er {en:a frying pan}?", "En stekepanne", "En kjele|Et flagg|En løpesko", "Pannekaka ligger i den, så det er en stekepanne."),
    JN("Does the pancake come down in the pan?", false, "Nei, den landet på hodet til mannen bak ham.")] },
  { t: "Christmas at the beach", e: "🏖️🎅", x: `Hi! I'm Ruby, and I live in Australia. It is the 25th of December, and it is 32 degrees!
Here, Christmas is in the summer holiday. We don't have snow. We have sand!
This morning we made a snowman out of sand. We gave him sunglasses and a bucket on his head.
For dinner we have prawns and cold fruit.`, q: [
    Qn("Hvorfor er det så varmt?", "Det er sommer i Australia i desember.", "De har varmt på badet.|De bor ved en vulkan.|Det er feil dato.", "{en:Christmas is in the summer holiday}: jula er i sommerferien."),
    Qe("What is the snowman made of?", "Sand", "Snow|Fruit|Paper", "{en:We made a snowman out of sand.}"),
    FV("Hva fikk snømannen på seg?", "sunglasses|a bucket", "a scarf|gloves", "{en:Bucket} er ei bøtte."),
    Qe("What do they eat?", "Prawns and fruit", "Turkey and soup|Porridge|Pancakes", "{en:Prawns} er reker.")] },
  { t: "The seventeenth of May", e: "🇳🇴🍦", x: `Dear Oliver,
Today is the 17th of May. It is Norway's national day, and everybody wears nice clothes. Many people wear a bunad. It is an old kind of dress or suit from the place your family comes from.
In the morning all the schools walk in a parade. We sing, wave flags and shout "Hurra!"
And do you know the best thing? I can eat as much ice cream as I like. I am on number four!
Your friend, Hanna`, q: [
    Qn("Hvordan forklarer Hanna hva en bunad er?", "Gamle typer klær fra stedet familien kommer fra", "En ny jakke|En slags is|Et flagg", "{en:An old kind of dress or suit from the place your family comes from.}"),
    Qe("What does Hanna like best?", "The ice cream", "The parade|The flags|The songs", "Hun skriver {en:the best thing}, og så forteller hun om isen."),
    Qe("How many ice creams has she had?", "Three or four", "None|One|Ten", "{en:I am on number four!} Hun holder på med den fjerde."),
    FV("Hva gjør barna i toget?", "sing|wave flags", "sleep|swim", "{en:We sing, wave flags and shout.}")] },
  { t: "Remember, remember", e: "🎆🔥", x: `It is the 5th of November. In the park there is a huge bonfire, and the air smells of smoke.
Zara is wearing two jumpers and a woolly hat. She holds a hot potato in her hands. It is her dinner, and it keeps her fingers warm!
Then the fireworks start. Whizz! Bang! Red, gold and green stars fill the sky.
"Wow!" says everybody at the same time. Only Zara's dog is not happy. He is at home, under the sofa, with the radio on.`, q: [
    Qn("Hvilken kveld er det?", "Bonfire Night", "Halloween|New Year's Eve|Christmas Eve", "5. november med stort bål og fyrverkeri er {en:Bonfire Night}.", { sprak: "en" }),
    Qn("Hvorfor er radioen på hjemme?", "For at hunden ikke skal høre smellene så godt", "Hunden liker nyhetene.|Zara glemte å slå den av.|Naboen vil høre på den.", "Mange hunder er redde for smell. Musikk og prat kan hjelpe."),
    FV("Hva bruker Zara poteten til?", "She eats it.|It keeps her fingers warm.", "She throws it.|She gives it to the dog.", "{en:It is her dinner, and it keeps her fingers warm!}"),
    Qn("Hva betyr {en:huge}?", "Veldig stor", "Varm|Liten|Farlig", "Det er et stort bål: {en:a huge bonfire}. {en:Huge} er enda større enn {en:big}.")] }
];
// Dager som kan forveksles når man bare ser bildet eller hører setningen
const uklar = (a, b) => [/Christmas|Boxing/, /Bonfire|New Year|Independence|Diwali/, /Diwali|Lucia/].some(q => q.test(a[1]) && q.test(b[1]));
ferdighet({
  id: "e3-fester", fag: "engelsk", trinn: 3, kap: SF, navn: "Fester og hverdag", ikon: "🎃", om: "Hva feirer de i England, USA og Australia? Og hva gjør vi i Norge?",
  forklar: () => [
    { t: "Barn i andre land feirer mye av det samme som oss, men ikke alltid på samme måte. I England henger mange opp en {en:stocking} i jula.", f: kort([["🇳🇴🎄", ["24 December"]], ["🇬🇧🎄", ["25 December"]]], { s: 18 }) },
    { t: "{en:Pancake Day}, {en:Bonfire Night} og {en:Boxing Day} er vanlige i Storbritannia. De har vi ikke i Norge på samme måte.", f: kort([["🥞", ["Pancake Day"]], ["🎆", ["Bonfire Night"]]], { s: 17 }) },
    { t: "I USA feirer de {en:Thanksgiving} i november og nasjonaldagen den {en:4th of July}.", f: kort([["🦃", ["Thanksgiving"]], ["🇺🇸", ["4th of July"]]], { s: 17 }) },
    { t: "Hverdagen kan også være ulik. I England har mange barn {en:school uniform}, og bilene kjører på **venstre** side!", f: F.tabell([["", "🇳🇴", "🇬🇧"], ["Klær på skolen", "egne klær", "ofte uniform"], ["Bilene kjører", "til høyre", "til venstre"], ["Penger", "kroner", "pund"]]) },
    { t: "Ingen måte er riktigere enn en annen. Det er det som er så spennende med andre land! Og familier i samme land gjør det også ulikt.", f: em("🌍💛") }
  ],
  oppgave(n, r) {
    if (n > 2 && r.sjanse(.3)) return lesT(FTEKST, r.av([1, 3, 5]), r, 3, .8);
    const x = r.av(FEST), M = r.av(FEST.filter(y => y[3] !== "Eid")), andre = (k, f = () => true) => r.trekk(FEST.filter(y => y !== x && f(y)), k), los = `{en:${x[1]}} er ${x[2]}. ${x[6]}`;
    const bilde = () => { const l = [x, ...andre(2, y => !uklar(x, y))]; return { type: "valg", sp: `Hva passer til bildet?`, fig: em(x[0]), svar: x[1], feil: l.slice(1).map(y => y[1]), sprak: "en", hint: `Det skjer ${x[2]}.`, losning: los }; };
    const hvem = () => ({ type: "valg", sp: `Hvilken dag er dette?\n${en(x[5].replace(/"/g, ""))}`, svar: x[1], feil: andre(3, y => !uklar(x, y)).map(y => y[1]), sprak: "en", hint: "Let etter ett eller to ord du kjenner.", losning: los });
    const naar = () => ({ type: "valg", sp: `Når er {en:${x[1]}}?`, svar: stor1(x[2]), feil: andre(3, y => y[2] !== x[2]).map(y => stor1(y[2])), hint: en(x[5].replace(/"/g, "")), losning: los });
    const mnd = () => ({ type: "fyll", sp: "Hvilken måned passer?", tekst: `${M[1]} is ${/eller/.test(M[2]) ? "often " : ""}in [${[M[3], ...r.trekk(["January", "March", "May", "June", "July", "August", "September", "October", "November", "December"].filter(q => q !== M[3] && !(M[1] === "Easter" && q === "March") && !(M[1] === "Diwali" && q === "November") && !(M[1] === "Pancake Day" && q === "March")), 2)].join("|")}].`, sprak: "en", hint: `På norsk: ${M[2]}.`, losning: `{en:${M[1]}} er ${M[2]}.` });
    const hverdag = () => { const y = r.av(n < 3 ? HVD.slice(0, 13) : HVD); return { type: "valg", sp: y[0], svar: y[1], feil: L(y[2]), hint: "Tenk på hva ordene betyr, eller på hva du har sett på film og i bøker.", losning: y[3] }; };
    const parF = () => { const l = r.trekk(FEST, 4); return { type: "par", sp: "Når er festene?", par: l.map(y => [en(y[1]), y[2]]).filter((y, i, a) => a.findIndex(z => z[1] === y[1]) === i), hint: "Ta dem du er sikker på først.", losning: l.map(y => `{en:${y[1]}}: ${y[2]}`).join("\n") }; };
    const land = () => { const q = { "Storbritannia": "🇬🇧", USA: "🇺🇸", Norge: "🇳🇴" }, l = [["Bonfire Night", 0], ["Boxing Day", 0], ["school uniforms", 0], ["pounds and pence", 0], ["fish and chips", 0], ["yellow school buses", 1], ["the Fourth of July", 1], ["dollars and cents", 1], ["Thanksgiving in November", 1], ["the 17th of May", 2], ["brown cheese", 2], ["kroner", 2], ["presents on Christmas Eve", 2]], t = [0, 1, 2].flatMap(i => r.trekk(l.filter(y => y[1] === i), 2)); return { type: "sorter", sp: "Hvilket land er dette *typisk* for?", kurver: ["🇬🇧 Storbritannia", "🇺🇸 USA", "🇳🇴 Norge"], ting: r.bland(t), sprak: "en", hint: "Begynn med dem du er helt sikker på.", losning: ["Storbritannia", "USA", "Norge"].map((k, i) => `**${k}:** ${t.filter(y => y[1] === i).map(y => en(y[0])).join(", ")}`).join("\n") }; };
    const hilsen = () => { const y = r.av(R(`Det er 25. desember.#Merry Christmas!
Det er 1. januar.#Happy New Year!
Vennen din fyller ti år.#Happy birthday!
Det er 31. oktober, og du står utkledd ved døra til naboen.#Trick or treat!
Det er påske.#Happy Easter!
Vennen din skal spille kamp i dag.#Good luck!
Broren din har vunnet en premie.#Congratulations!
En muslimsk venn feirer slutten på ramadan.#Eid Mubarak!`)); return { type: "valg", sp: `Hva passer å si?\n${y[0]}`, svar: y[1], feil: r.trekk(["Merry Christmas!", "Happy New Year!", "Happy birthday!", "Trick or treat!", "Happy Easter!", "Good luck!", "Congratulations!"].filter(q => q !== y[1] && !(y[1] === "Happy birthday!" && q === "Congratulations!")), 3), sprak: "en", hint: "{en:Merry} og {en:happy} betyr begge «glad».", losning: `Da sier vi ${en(y[1])}` }; };
    const skrivF = () => { const y = r.av(R("🎄#Vi skriver «God jul!» på engelsk.#Merry Christmas!|Happy Christmas!\n🎊#Vi skriver «Godt nytt år!» på engelsk.#Happy New Year!\n🎂#Vi skriver «Gratulerer med dagen!» på engelsk.#Happy birthday!\n🐣#Vi skriver «God påske!» på engelsk.#Happy Easter!\n🎃#Vi skriver «Knask eller knep!» på engelsk.#Trick or treat!\n🥞#Vi skriver «Pannekakedagen» på engelsk.#Pancake Day|Pancake Tuesday|Shrove Tuesday")); return { type: "tekst", sp: y[1].replace("Vi skriver", "Skriv"), fig: em(y[0]), svar: L(y[2]), sprak: "en", hint: `Det begynner på **${y[2].slice(0, 2)}**.`, losning: en(L(y[2])[0]) }; };
    const tekstF = () => { const ST = FEST.filter(y => /Bonfire|Thanks|Patrick|Indep|Canada|Consti|Lucia/.test(y[1])), i = r.hel(0, 1), d = r.av(i ? ST : FEST.filter(y => !/Easter|Eid|Diwali|Pancake/.test(y[1]))); return i ? { type: "valg", sp: `Hvilket sted passer best til {en:${d[1]}}?`, svar: stor1(d[4]), feil: r.trekk(ST.filter(y => y !== d && !(/Thanks/.test(d[1]) && /Canada/.test(y[4])) && !y[4].split(" og ").some(z => d[4].includes(z)) && !d[4].split(" og ").some(z => y[4].includes(z))).map(y => stor1(y[4])).filter((y, k, a) => a.indexOf(y) === k), 3), hint: `Det skjer ${d[2]}.`, losning: `{en:${d[1]}} feires i ${d[4]}. ${d[6]}` } : { type: "valg", sp: "Lytt. Hvilken dag er det?", ...lytt(d[5].replace(/"/g, "")), svar: d[1], feil: r.trekk(FEST.filter(y => y !== d && !uklar(d, y)), 3).map(y => y[1]), sprak: "en", hint: `Det skjer ${d[2]}.`, losning: `${en(d[5].replace(/"/g, ""))} Det er {en:${d[1]}}.` }; };
    return r.av({ 1: [bilde, hverdag, hilsen, bilde], 2: [hvem, hverdag, hilsen, mnd, naar], 3: [hvem, land, parF, hverdag, mnd], 4: [tekstF, naar, land, hverdag, hvem], 5: [skrivF, tekstF, naar, land, hverdag, parF] }[n])();
  }
});

/* ---------- Skriv selv ---------- */
// bilde # hva du skal skrive om # nyttige ord # tre setninger som eksempel
const SKR3 = R(`🐶#et dyr du liker#dog, brown, run, play#I like dogs.#My dog is brown.#He can run very fast.
🏠#huset eller leiligheten du bor i#house, big, small, room#I live in a red house.#It has a small garden.#My room is next to the kitchen.
🍕#favorittmaten din#like, love, cheese, dinner#I love pizza.#I like it with cheese and tomato.#We eat pizza on Fridays.
👪#familien din#mum, dad, sister, brother#I have a mum and two sisters.#My sisters are funny.#We play cards together.
⚽#noe du liker å gjøre#play, football, swim, draw#I like football.#I play with my friends.#We play in the park.
🌧️#været i dag#today, rainy, cold, sunny#It is rainy today.#I am wearing my boots.#I can jump in the puddles.
🎒#skolen din#school, teacher, friends, read#My school is big.#I have a nice teacher.#I like reading and art.
🎂#bursdagen din#birthday, cake, friends, May#My birthday is in May.#I have a party with my friends.#We eat cake and play games.
🧑‍🤝‍🧑#en venn#friend, name, funny, together#My friend is called Adam.#He is ten years old.#We build things together.
🐱#en katt du finner på#cat, green eyes, black, sleep#The cat is black.#It has green eyes.#It sleeps in a box.
❄️#vinteren#snow, ski, cold, snowman#I like winter.#We make a snowman.#My hands are cold.
🏖️#sommeren#summer, swim, sun, ice cream#Summer is warm.#I swim in the sea.#I eat a lot of ice cream.
🤖#en robot#robot, can, clean, dance#My robot is called Zip.#It can clean my room.#It can dance, too.
🧸#en ting du er glad i#old, teddy bear, soft, bed#I have an old teddy bear.#It is very soft.#It sits on my bed.
🚲#noe du kan#can, ride a bike, swim, sing#I can ride a bike.#I can swim, too.#I can't play the piano.
🍎#hva du har i matboksen#lunch box, bread, apple, water#I have bread and an apple.#The bread has cheese on it.#I drink water.
👕#hva du har på deg#wearing, blue, trousers, T-shirt#I am wearing a blue T-shirt.#My trousers are black.#My socks are yellow.
🌳#et sted ute#tree, forest, river, birds#I like the forest.#There are many big trees.#I can hear the birds.
😀#hvordan du har det i dag#happy, tired, because, today#I am happy today.#I am happy because it is Friday.#I am a little tired, too.
📚#ei bok du liker#book, about, funny, read#My favourite book is about a dragon.#It is very funny.#I read it with my dad.
🦁#et dyr i dyreparken#lion, big, zoo, roar#The lion is big.#It lives in the zoo.#It can roar very loudly.
🛏️#rommet ditt#room, bed, desk, wall#My room is small.#There is a bed and a desk.#I have posters on the wall.
🎵#musikk du liker#music, song, sing, dance#I like music.#I sing in the shower.#My favourite song is very fast.
🌙#hva du gjør om kvelden#dinner, homework, teeth, bed#I eat dinner at five.#Then I do my homework.#I go to bed at half past eight.`);
const MELD3 = R(`📮#et postkort til en venn fra ferien. Fortell hvor du er, hvordan været er, og hva du gjør#Dear Leo, I am in Denmark with my family. It is sunny and warm. We swim in the sea every day. See you soon! Love, Maja
🎉#en invitasjon til bursdagen din. Fortell når og hvor den er#Dear Zara, please come to my birthday party! It is on Saturday at two o'clock. The party is at my house. We will play games and eat cake. From Ben
📱#en melding til en venn. Spør om vennen vil leke, og foreslå noe dere kan gjøre#Hi Amir! Do you want to play today? We can build a snowman in the park. I have a carrot for the nose! Meet me at four o'clock. From Ella
📝#en lapp til mamma, pappa eller en annen voksen. Fortell hvor du er, og når du kommer hjem#Hi Dad! I am at the library with Noah. We are reading comics. I will be home at five o'clock. Can we have soup for dinner? Love, Lily
💌#et takkekort for en gave. Fortell hva du fikk, og hvorfor du liker den#Dear Aunt Rose, thank you for the book! It is about a girl and a dragon. I like it because it is funny. I read it every night. Love, Sam
👋#et brev til en ny brevvenn i England. Fortell hvem du er, og still et spørsmål#Hello! My name is Nora, and I am nine years old. I live in Norway. I have a rabbit, and I like football. What do you like to do? From Nora
🐈#en plakat om en katt som er blitt borte. Fortell hvordan den ser ut#Lost cat! Her name is Pepper. She is small and black, and she has one white foot. She likes fish. Have you seen her? Please call me!
🏫#en lapp til en ny elev i klassen. Ønsk velkommen, og fortell noe om skolen#Hi, and welcome to our class! My name is Oscar. Our school has a big playground. We have music on Mondays. Do you want to play with me at break?
🤒#en melding til en venn som er syk#Hi Mia! I am sorry that you are ill. We had art today, and I made a card for you. I hope you feel better soon. Your friend, Kofi
🍪#en liten oppskrift på noe du kan lage, med tre ting man skal gjøre#You need bread, butter and cheese. First, put butter on the bread. Then, put the cheese on top. Eat it with a glass of milk. Enjoy your sandwich!
🐾#en beskjed til naboen som skal passe dyret ditt#Hello! Thank you for helping with my fish. Please give them a little food every morning. Don't give them bread! The food is on the shelf. From Ivy
🏕️#et postkort fra en telttur#Dear Grandma, we are sleeping in a tent. Last night we heard an owl. It was dark, but I was not scared. We eat sausages every day. Love, Jack
🎄#et julekort til noen i et annet land#Dear Emma, Merry Christmas from Norway! It is snowing today. We are making biscuits, and the house smells good. What are you doing? Love, Hanna
🧭#en veibeskrivelse til en skatt i rommet ditt#Walk to the window. Look under the big chair. There is a small box. Open the box slowly. The treasure is a chocolate coin, and it is for you!
⚽#en melding til laget ditt før en kamp#Hello, team! We have a match on Sunday at ten o'clock. Remember your shoes and a bottle of water. It is cold, so wear a jumper. We can do it!`);
const HIST3 = R(`🥚#One morning I found a green egg in my bed.#One morning I found a green egg in my bed. It was warm. Suddenly it went crack! A tiny dragon looked at me and said hello. I gave it my breakfast. Now we are best friends, and nobody at school believes me.
🚪#There is a small door behind my bookcase.#There is a small door behind my bookcase. Yesterday I opened it. Inside I saw a forest with blue trees. A mouse with a hat asked me for directions. I didn't know the way, so we had tea together. Then I went home.
🐸#The frog wanted to be a singer.#The frog wanted to be a singer. Every night he sang by the lake, but nobody listened. One night the moon came out from behind a cloud. All the other frogs woke up and sang with him. Now they are a band.
🤖#My teacher is a robot, but nobody knows it.#My teacher is a robot, but nobody knows it. Yesterday it rained, and she started to spin around. I dried her with my scarf. "Thank you," she said. "Please don't tell anyone!" Now I never get homework.
🎩#I bought an old hat at the market.#I bought an old hat at the market. When I put it on, I could talk to animals. My cat said she was bored. The dog next door told me a joke. In the evening I took off the hat, and it was quiet again.
🚀#We built a rocket out of a cardboard box.#We built a rocket out of a cardboard box. My sister was the captain. Three, two, one, go! The box flew out of the window. We saw the whole town from the sky. Then we landed in the neighbour's apple tree.
🧦#One of my socks is always missing.#One of my socks is always missing. Last night I stayed awake. At midnight a little green man came out of the wall. He took a red sock and put it on his head. "It's a perfect hat," he said. So I gave him one more.
🐋#When I looked out of the window, there was a whale in the garden.#When I looked out of the window, there was a whale in the garden. It was sad and dry. We called everyone in the street. They came with buckets of water. Together we pulled it to the sea. It said thank you with a big splash.
🍪#Someone is eating our biscuits at night.#Someone is eating our biscuits at night. I put flour on the floor to find out who it was. In the morning there were tiny footprints. They went under the fridge. A mouse family with six tiny children lives there. Now we bake more biscuits.
⏰#The clock on the wall stopped, and so did everything else.#The clock on the wall stopped, and so did everything else. My dad stood still with a spoon in his hand. Only my cat and I could move. We ate all the ice cream. Then I started the clock again, and nobody understood what had happened.
🗺️#Grandad gave me an old map.#Grandad gave me an old map. There was a red cross on it. We walked for two hours and found a big stone. Under the stone there was a box. In the box there was a letter from Grandad. It said: The best treasure is a day with you.
🌧️#It rained strawberries on Tuesday.#It rained strawberries on Tuesday. Everyone ran out with bowls and buckets. We made jam all day, and the whole street smelled sweet. On Wednesday it rained potatoes. That was not so much fun, so we stayed inside and waited for ice cream.`);
const MALSETN = { 1: "Skriv **en** setning på engelsk om", 2: "Skriv **to** setninger på engelsk om", 3: "Skriv **tre** setninger på engelsk om" };
ferdighet({
  id: "e3-skriv", fag: "engelsk", trinn: 3, kap: SF, navn: "Skriv på engelsk", ikon: "✍️", om: "Setninger, kort, meldinger og små historier.", lang: true, uprovd: true, unike: 12,
  forklar: () => [
    { t: "Å skrive på engelsk er ikke så vanskelig. Begynn med en setning du *kan*: {en:I like …}, {en:I have …} eller {en:My … is …}", f: F.brikker(["I like", "dogs."], { farger: ["bla", "gronn"] }) },
    { t: "Bygg på med flere ord: *Hvordan er den? Hva gjør den? Hvor er den?*", f: punkter(["I like dogs.", "My dog is brown.", "He can run very fast."]) },
    { t: "Bruk {en:and} (og), {en:but} (men) og {en:because} (fordi) når du vil henge setninger sammen. Da blir teksten finere å lese.", f: setn(["I am happy ", ["because", "rod"], " it is Friday."], 26) },
    { t: "Kan du ikke et ord? Skriv det på norsk først, eller velg et annet ord du kan. {en:Beautiful} er vanskelig, men {en:nice} går fint!", f: kort([["🌸", ["beautiful"]], "→", ["🌸", ["nice"]]], { s: 22 }) },
    { t: "Et kort eller en melding begynner med en **hilsen** og slutter med **navnet ditt**.", f: F.ark(en("Dear Leo,") + "\n" + en("I am in Denmark. It is sunny.") + "\n" + en("Love, Maja"), { tittel: "📮", farge: "bla" }) },
    { t: "Sjekk til slutt: Stor bokstav først? Stor {en:I}? Punktum? Så er du ferdig!", f: punkter(["✓ Stor bokstav først", "✓ «I» med stor bokstav", "✓ Punktum til slutt"]) }
  ],
  oppgave(n, r) {
    const sj = ["Jeg begynner hver setning med stor bokstav.", "Jeg har punktum eller spørsmålstegn til slutt.", "Ordet {en:I} har stor bokstav."];
    if (n < 4) { const x = r.av(SKR3), e = x.slice(3, 3 + n).join(" "); return { type: "fri", sp: `${MALSETN[n]} ${x[1]}.\nDu kan bruke: ${x[2].split(", ").map(en).join(", ")}`, fig: em(x[0]), sjekk: [...sj, ...(n > 2 ? ["Jeg har skrevet tre ulike setninger."] : [])], eksempel: en(e), min: n === 1 ? 3 : n === 2 ? 7 : 11 }; }
    if (n === 4) { const x = r.av(MELD3); return { type: "fri", sp: `Skriv ${x[1]}. Skriv på engelsk.`, fig: em(x[0]), sjekk: ["Leseren får vite det viktigste.", ...sj.slice(0, 2), "Jeg har lest gjennom teksten en gang."], eksempel: en(x[2]), min: 18 }; }
    const x = r.av(HIST3); return { type: "fri", sp: `Historien begynner slik. Skriv hva som skjer!\n${en(x[1])}`, fig: em(x[0]), start: x[1] + " ", sjekk: ["Det skjer noe i historien.", "Historien har en slutt.", "Jeg har brukt minst ett av ordene {en:and, but, then} eller {en:because}.", "Jeg har stor bokstav og punktum i setningene."], eksempel: en(x[2]), min: 25 };
  }
});
}
