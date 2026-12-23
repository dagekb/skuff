/* Stjernereisen: engelsk, 3. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-3.js. */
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
   SNAKK SAMMEN
   ============================================================ */
const SA = "Snakk sammen", SB = "Lyder og bokstaver", SC = "Ord rundt deg", SD = "Tall, tid og vær", SE = "Bygg setninger", SF = "Lytt, les og skriv";
const ALDER = [["seven", 7], ["eight", 8], ["nine", 9], ["ten", 10], ["eleven", 11], ["twelve", 12]], BYER = [["Oslo", "Norway"], ["London", "England"], ["Bergen", "Norway"], ["Dublin", "Ireland"], ["Edinburgh", "Scotland"], ["Cardiff", "Wales"], ["Tromsø", "Norway"], ["New York", "the USA"], ["Sydney", "Australia"], ["Toronto", "Canada"]];
const NOLAND = { Norway: "Norge", England: "England", Ireland: "Irland", Scotland: "Skottland", Wales: "Wales", "the USA": "USA", Australia: "Australia", Canada: "Canada" };
const HILSE = lagSam({
  svar: `1#Hello!#Hi!#Goodbye!|Good night!|Eight.#er en hilsen, akkurat som {en:Hello}.
1#What's your name?#My name is Leo.#I'm nine.|I'm fine.|Goodbye!#Spørsmålet betyr «Hva heter du?»##Mia|Leo
1#How are you?#I'm fine, thank you.#I'm nine.|I'm Mia.|I'm from Oslo.#Spørsmålet betyr «Hvordan har du det?»
1#How old are you?#I'm nine years old.#I'm fine.|I'm Emma.|I'm from Norway.#Spørsmålet betyr «Hvor gammel er du?»
1#Where are you from?#I'm from Norway.#I'm ten.|I'm fine.|I'm Oliver.#Spørsmålet betyr «Hvor kommer du fra?»
1#Goodbye!#See you!#Hello!|I'm fine.|My name is Tom.#er noe vi sier når vi går fra hverandre. Det betyr «Ses!»
2#Nice to meet you!#Nice to meet you too!#I'm from Oslo.|Good night!|I'm nine.#Når noen sier «hyggelig å møte deg», svarer vi «hyggelig å møte deg også».
2#Good morning! How are you today?#Good morning! I'm very well, thanks.#Good night! See you tomorrow.|I'm ten years old.|My name is Ella.#svarer både på hilsenen og på spørsmålet.
2#Where do you live?#I live in Bergen.#I live with my cat.|I'm nine years old.|I like football.#{en:Where} spør etter et sted.
2#See you tomorrow!#Yes, see you!#Nice to meet you!|I'm eight.|Good morning!#Den som snakker, går hjem nå. Da sier vi «ses».
2#Is your name Mia?#No, it's Maja.#No, I'm nine.|Yes, I'm from Norway.|I like Mia.#Spørsmålet handler om navnet.##Ben|Maja
2#Hi, I'm Ella. And you?#I'm Yusuf. Hi!#I'm fine, bye!|Yes, you are.|It's a dog.#{en:And you?} betyr «og du?». Ella vil vite hva den andre heter.##Ella|Yusuf
3#How old is your brother?#He's six.#I'm six.|She's six.|It's Tom.#Spørsmålet handler om broren, så svaret begynner med {en:He's}.
3#What's your best friend's name?#Her name is Zara.#My name is Zara.|She's nine.|Nice to meet you.#Spørsmålet handler om navnet til bestevennen, ikke ditt eget.
3#Are you from England?#No, I'm from Norway.#Yes, I'm from Norway.|No, I'm nine.|I'm fine, thanks.#Sier du nei, passer det å fortelle hvor du er fra.
3#Do you speak English?#Yes, a little.#Yes, I'm little.|No, I'm from England.|I'm English book.#{en:A little} betyr «litt».
3#Good night! Sleep well!#Good night!#Good morning!|Good afternoon!|I'm sleeping.#{en:Good night} sier vi når noen skal sove.
4#Long time no see! How have you been?#I've been great, thanks! And you?#I'm from long time.|Yes, I can see you.|It's eleven o'clock.#{en:Long time no see} betyr «lenge siden sist». Så spør vennen din hvordan du har hatt det.
4#Let me introduce my cousin, Kofi.#Hi, Kofi! Nice to meet you.#Hi, cousin! I'm Kofi.|Bye, Kofi! Good night.|No, I haven't got a cousin.#Når du blir kjent med noen, sier du «hyggelig å møte deg».##Lily|Ben
4#Have a nice weekend!#Thanks, you too!#Yes, I have.|No, thank you.|Nice to meet you!#{en:You too} betyr «i like måte».
4#I'm sorry, what was your name again?#It's Amir.#It's again.|You're welcome.|I'm sorry too.#Den andre har glemt navnet ditt og spør en gang til.##Ivy|Amir
5#How do you spell your name?#Z-A-R-A.#It's a nice name.|I'm Zara, nine years.|I can read.#{en:Spell} betyr «stave». Da sier du bokstavene.##Tom|Zara
5#Which class are you in?#I'm in Year 4.#I'm four years old.|I have four friends.|It's four o'clock.#{en:Which class} spør om klassen. I England heter klassen {en:Year 4}.`,
  fraser: `1#My [name|game|same] is Emma.#Jeg heter Emma.
1#[Good|God|Food] morning!#God morgen!
1#Good [night|light|right]!#God natt!
1#[How|Who|Now] are you?#Hvordan har du det?
1#I'm [fine|five|nine], thank you.#Jeg har det bra, takk.
1#See you [later|letter|late]!#Vi ses senere!
2#How [old|cold|big] are you?#Hvor gammel er du?
2#I am ten [years|ears|year] old.#Jeg er ti år gammel.
2#Where are you [from|form|for]?#Hvor kommer du fra?
2#I am [from|form|of] Norway.#Jeg er fra Norge.
2#[Nice|Mice|Rice] to meet you!#Hyggelig å møte deg!
2#I [live|love|leave] in Oslo.#Jeg bor i Oslo.
3#[This|These|Them] is my friend Noah.#Dette er vennen min Noah.
3#I [like|look|lick] football and music.#Jeg liker fotball og musikk.
3#What do you [like|look|lick] to do?#Hva liker du å gjøre?
3#See you [tomorrow|today|yesterday]!#Vi ses i morgen!
4#I [speak|eat|sleep] Norwegian and a little English.#Jeg snakker norsk og litt engelsk.
4#Have a nice [weekend|weather|week]!#Ha en fin helg!
4#She is my [best|better|good] friend.#Hun er bestevennen min.
4#It's great to [see|sea|say] you again!#Det er kjempefint å se deg igjen!
5#Let me [introduce|interest|invite] my sister.#La meg presentere søsteren min.
5#How do you [spell|spill|speak] your name?#Hvordan staver du navnet ditt?
5#What was your [name|game|number] again?#Hva var det du het igjen?
5#Say [hello|hallo|help] to your family from me!#Hils familien din fra meg!`,
  sit: `2#Klokka er åtte om morgenen, og du møter læreren.#Good morning!#Good night!|Goodbye!#betyr «God morgen!»
2#Du skal legge deg og sier fra til de andre.#Good night!#Good morning!|Hello!#betyr «God natt!»
3#Du møter en ny gutt i klassen og vil vite navnet hans.#What's your name?#How old are you?|What's my name?#betyr «Hva heter du?»
3#Du vil vite om vennen din har det bra.#How are you?#Who are you?|Where are you?#betyr «Hvordan har du det?» {en:Who are you?} betyr «Hvem er du?»
3#Skolen er slutt, og du skal treffe vennen din igjen i morgen.#See you tomorrow!#Nice to meet you!|See you yesterday!#betyr «Vi ses i morgen!»
4#Du har akkurat møtt tanta til en venn for første gang.#Nice to meet you!#Long time no see!|See you later!#sier vi første gang vi møter noen.
4#Klokka er tre på dagen, og du hilser på en dame i butikken.#Good afternoon!#Good night!|Good morning!#bruker vi fra klokka tolv og til kvelden.
4#Du skal vise fram hunden din Pip til en ny venn.#This is my dog, Pip.#I am my dog, Pip.|My name is dog.#{en:This is …} bruker vi når vi viser fram noen eller noe.
5#Du vil si at du er ni år. Hva er riktig engelsk?#I am nine years old.#I have nine years.|I am nine year.#På engelsk sier vi «jeg *er* ni år gammel», med {en:am}.
5#Du vil si at du heter Ivy. Hva er riktig engelsk?#My name is Ivy.#I name is Ivy.|Me name Ivy.#{en:My name is …} betyr «navnet mitt er …».`,
  dialog: `4#To som blir kjent#Hi! What's your name?#I'm B. What's your name?#My name is A. How old are you?#I'm nine. And you?#I'm nine too!
4#På vei til skolen#Good morning, B!#Good morning! How are you?#I'm great, thanks. And you?#I'm a bit tired.#Oh no! Come on, let's go.
4#På ferie#Hello! Where are you from?#I'm from Norway. And you?#I'm from Ireland. Do you like it here?#Yes, I love the beach!#Me too. Let's go swimming!
4#Farvel#I have to go home now.#Okay. Did you have fun?#Yes! Thank you for today.#You're welcome. See you on Monday!#See you!
5#Den nye i klassen#Excuse me, are you new here?#Yes, I am. It's my first day.#Welcome! My name is A.#Hi, I'm B. Where is the classroom?#Come with me. I can show you.
5#På besøk#Hi, B! Come in. Are you hungry?#Yes, very!#Good. My grandma has made pancakes.#Yum! Can I say hello to her first?#Of course. She is in the kitchen.`,
  egne: {
    1: [r => { const [a, t] = r.av(ALDER), nv = r.av(NAVN); return { type: "valg", sp: `Hvor gammel er ${nv}?`, fig: chat([["?", "How old are you?"], [nv, `I'm ${a} years old.`]]), svar: `${t} år`, feil: r.trekk(ALDER.filter(x => x[1] !== t), 3).map(x => x[1] + " år"), hint: "Let etter tallet i svaret.", losning: `${en(a)} er ${t}. ${nv} er ${t} år gammel.` }; }],
    2: [r => { const [by, land] = r.av(BYER), nv = r.av(NAVN); return { type: "valg", sp: `Hvor kommer ${nv} fra?`, fig: chat([["?", "Where are you from?"], [nv, `I'm from ${by} in ${land}.`]]), svar: NOLAND[land], feil: r.trekk(Object.values(NOLAND).filter(x => x !== NOLAND[land]), 3), hint: "Se etter ordet {en:from}, som betyr «fra».", losning: `${by} ligger i ${en(land)}, som er ${NOLAND[land]} på norsk.` }; }],
    3: [r => { const [a] = r.av(ALDER), [by, land] = r.av(BYER), [nv, v2] = to(r), q = r.hel(0, 2); return { type: "valg", sp: en([`What is the child's name?`, `Where is ${nv} from?`, `How old is ${nv}?`][q]), fig: F.ark(en(`Hello! My name is ${nv}. I am ${a} years old. I come from ${by} in ${land}. My best friend is ${v2}.`), { tittel: "Hello!", farge: "rosa" }), svar: [nv, stor1(land), stor1(a)][q], feil: [[v2, by, stor1(a)], [stor1(a), v2], [v2, by]][q], sprak: "en", hint: ["{en:Name} betyr «navn».", "{en:Where} betyr «hvor».", "{en:How old} betyr «hvor gammel»."][q], losning: `Det står ${en([`My name is ${nv}.`, `I come from ${by} in ${land}.`, `I am ${a} years old.`][q])}` }; }],
    4: [r => { const nv = r.av(NAVN); return { type: "tekst", sp: `Skriv på engelsk: «Jeg heter ${nv}.»`, svar: [`My name is ${nv}.`, `I'm ${nv}.`, `I am ${nv}.`, `My name's ${nv}.`, `I'm called ${nv}.`], sprak: "en", hint: "{en:My name} betyr «navnet mitt».", losning: `${en(`My name is ${nv}.`)} Du kan også si ${en(`I'm ${nv}.`)}` }; },
        r => { const [a, t] = r.av(ALDER); return { type: "tekst", sp: `Skriv på engelsk: «Jeg er ${tallord(t)} år gammel.»`, svar: [`I am ${a} years old.`, `I'm ${a} years old.`, `I am ${t} years old.`, `I'm ${t} years old.`, `I am ${a}.`, `I'm ${a}.`], sprak: "en", hint: "Husk {en:years old} på slutten.", losning: `${en(`I am ${a} years old.`)} Vi sier {en:years} fordi det er flere enn ett år.` }; }],
    5: [r => { const [by, land] = r.av(BYER.filter(x => x[0] !== "New York")), j = r.sjanse(.5); return { type: "tekst", sp: `Skriv på engelsk: «Jeg ${j ? "bor i " + by : "er fra " + NOLAND[land]}.»`, svar: j ? [`I live in ${by}.`] : [`I am from ${land}.`, `I'm from ${land}.`, `I come from ${land}.`], sprak: "en", hint: j ? "Å bo heter {en:live}." : "«Fra» heter {en:from}.", losning: j ? `${en(`I live in ${by}.`)}` : `${en(`I am from ${land}.`)}` }; },
        r => { const nv = r.av(NAVN), [a] = r.av(ALDER), [by] = r.av(BYER), l = [[`My name is ${nv}.`, `My name are ${nv}.`], [`I am ${a} years old.`, `I have ${a} years old.`], [`I live in ${by}.`, `I live at ${by} in.`], ["I like football.", "I am like football."]], i = r.hel(0, 3); return { type: "merk", sp: "Én av setningene er feil. Trykk på den.", biter: l.map((x, j) => x[j === i ? 1 : 0]), svar: [i], sprak: "en", hint: "Les én og én setning høyt.", losning: `Det skal stå ${en(l[i][0])}` }; }]
  }
});
ferdighet({
  id: "e3-hilse", fag: "engelsk", trinn: 3, kap: SA, navn: "Hils og fortell om deg", ikon: "👋", om: "Si hei, og fortell hvem du er.",
  forklar: () => [
    { t: "Når du møter noen, sier du {en:Hello!} eller {en:Hi!} Så kan du si hva du heter: {en:My name is Mia.}", f: chat([["Mia", "Hi! My name is Mia."], ["Tom", "Hello! I'm Tom."]]) },
    { t: "Vil du vite mer? Her er fire spørsmål du får bruk for hele tiden.", f: F.tabell([["Engelsk", "Norsk"], [en("What's your name?"), "Hva heter du?"], [en("How are you?"), "Hvordan har du det?"], [en("How old are you?"), "Hvor gammel er du?"], [en("Where are you from?"), "Hvor er du fra?"]]) },
    { t: "Se opp for to spørsmål som ligner! {en:How are you?} spør hvordan du har det. {en:How old are you?} spør hvor gammel du er.", f: chat([["Mia", "How are you?"], ["Tom", "I'm fine."], ["Mia", "How old are you?"], ["Tom", "I'm nine."]]) },
    { t: "En vanlig feil er å glemme {en:old}. På engelsk sier vi at vi *er* så og så mange år *gamle*.", f: rett("I am nine year.", "I am nine years old.") },
    { t: "Når du går, sier du {en:Bye!} eller {en:See you!} Det betyr «Ha det!» og «Ses!»", f: chat([["Tom", "Bye, Mia!"], ["Mia", "See you tomorrow!"]]) }
  ],
  oppgave: (n, r) => samOppg(HILSE, n, r)
});

const HOFLIG = lagSam({
  svar: `1#Thank you!#You're welcome.#Yes, please.|Goodbye.|I'm fine.#betyr «vær så god» når noen takker deg.#t
1#Would you like some juice?#Yes, please.#Yes, sorry.|You're welcome.|Excuse me.#Når du vil ha noe, sier du {en:please}.#p
1#Here you are.#Thank you!#Please!|Sorry!|You're welcome.#{en:Here you are} sier vi når vi gir noen noe. Da takker du.#k
1#Sorry!#That's all right.#Yes, please.|You're welcome.|Good night.#betyr «Det går bra».#s
1#Would you like more cake?#No, thank you.#No, please.|No, sorry me.|You're welcome.#er en høflig måte å si nei på.#p
2#Can I have an apple, please?#Yes, of course. Here you are.#Yes, thank you.|You're welcome, goodbye.|I'm sorry, thank you.#Den andre spør om å få et eple. Da gir du det og sier {en:Here you are}.#g
2#Oh no! I dropped your pencil. Sorry!#Don't worry.#Yes, please.|Happy birthday!|No, thank you.#betyr «Ikke tenk på det».#s
2#Thank you for the present!#You're welcome.#Yes, please.|Here I am.|I'm sorry.#er det vi svarer når noen takker.#t
2#Excuse me, is this your bag?#Yes, it is. Thank you!#Yes, please bag.|You're welcome.|No, I'm a bag.#Noen har funnet sekken din. Da er det fint å takke.#k
2#May I sit here?#Yes, of course.#You're welcome to me.|Here you sit.|Thank you, no please.#{en:Of course} betyr «selvfølgelig».#g
3#Could you open the window, please?#Sure, no problem.#You're welcome.|Thank you, I'm fine.|Yes, I open.#Noen ber deg om hjelp. {en:Sure} betyr «ja visst».#g
3#I'm sorry I'm late.#That's okay. Come in!#Yes, you're welcome to be late.|Happy late!|Excuse me, thank you.#Den andre sier unnskyld. Du kan svare at det går bra.#s
3#Would you like tea or milk?#Milk, please.#Yes, please.|No, tea.|Thank you, you're welcome.#Du blir spurt om hva du vil ha, så du må velge én ting.#p
3#Can I help you?#Yes, please. I can't find my shoes.#You're welcome.|Yes, I can help.|No, sorry, please.#{en:Can I help you?} betyr «Kan jeg hjelpe deg?»#p
4#Do you mind if I borrow your ruler?#Not at all. Here you are.#Yes, I'm a ruler.|You're welcome, bye.|No, you're not.#{en:Do you mind if …} betyr «Har du noe imot at …». {en:Not at all} betyr «slett ikke».#g
4#Bless you!#Thank you.#You're welcome.|I'm sorry for you.|Bless me!#{en:Bless you!} sier folk når noen nyser. Da takker du.#k
4#It was my fault. I'm really sorry.#Don't worry about it.#It was my pleasure.|Congratulations!|Yes, please.#Den andre sier unnskyld. Du kan svare «ikke tenk på det».#s
4#Congratulations!#Thank you so much!#I'm sorry.|You're welcome.|No, thank you.#{en:Congratulations} betyr «gratulerer». Da takker du.#k
5#Would you mind passing the salt, please?#Of course not. Here you are.#Yes, I would. Thank you.|You're welcome salt.|No, thank you, I'm full.#{en:Would you mind …?} er en veldig høflig måte å be om noe på. {en:Of course not} betyr «selvfølgelig ikke», altså «klart det».#g
5#I'm afraid we have no pancakes left.#That's a pity. Can I have toast, please?#Don't be afraid!|You're welcome.|Yes, please, a pancake.#{en:I'm afraid …} betyr her «jeg er redd for at», altså «dessverre».#u`,
  fraser: `1#[Thank|Think|Tank] you!#Takk!
1#Yes, [please|place|peace].#Ja, takk.
1#No, [thank|think|thing] you.#Nei, takk.
1#I'm [sorry|story|sunny]!#Unnskyld, jeg er lei for det!
1#Here you [are|is|am].#Vær så god (når du gir noe).
1#You're [welcome|well|coming].#Bare hyggelig (når noen takker).
2#[Excuse|Excited|Except] me!#Unnskyld, kan jeg komme forbi?
2#Can I [have|has|am] some water, please?#Kan jeg få litt vann?
2#Thank you very [much|many|must].#Tusen takk.
2#Would you [like|look|lick] an apple?#Vil du ha et eple?
3#Can you [help|hello|hold] me, please?#Kan du hjelpe meg?
3#Can I [borrow|bring|broken] your pencil, please?#Kan jeg få låne blyanten din?
3#May I go to the [toilet|table|ticket], please?#Kan jeg få gå på do?
3#Don't [worry|sorry|hurry] about it.#Ikke tenk på det.
4#Could you [open|over|own] the door, please?#Kunne du åpne døra?
4#Thank you for [helping|help|helped] me.#Takk for at du hjalp meg.
4#I would [like|look|love it] a sandwich, please.#Jeg vil gjerne ha en brødskive.
4#After [you|your|yours]!#Etter deg!
5#I'm [sorry|sure|story] I forgot your birthday.#Jeg er lei for at jeg glemte bursdagen din.
5#It's very [kind|kindly|child] of you.#Det er veldig snilt av deg.
5#Would you like to [join|joy|jam] us?#Vil du være med oss?`,
  sit: `2#Du vil ha et glass melk. Hva er høfligst?#Can I have some milk, please?#Give me milk!|I want milk now!#{en:Please} gjør spørsmålet høflig.
2#Du dulter borti noen på bussen.#Sorry!#Please!|You're welcome!#betyr «Unnskyld!»
3#Du vil spørre en fremmed dame om veien. Hva sier du først?#Excuse me!#Hey you!|I'm sorry for you!#{en:Excuse me} bruker vi når vi vil snakke med noen vi ikke kjenner.
3#En venn gir deg halve bollen sin.#Thank you!#You're welcome!|Excuse me!#betyr «Takk!»
3#Du gir bestefar kaffekoppen hans.#Here you are.#Thank you.|Yes, please.#sier vi når vi gir noen noe.
4#Du får tilbud om fisk, men er mett.#No, thank you. I'm full.#No! I don't want it!|Yes, please. I'm full.#er et høflig nei, og du forklarer hvorfor.
4#Du må forbi noen som står i veien.#Excuse me, please.#Go away, please.|You're welcome.#betyr «Unnskyld, kan jeg komme forbi?»
4#Læreren takker deg fordi du ryddet.#You're welcome.#Please.|Here you are.#er svaret på {en:Thank you}.
5#Du vil be om noe på aller høfligste måte.#Could I have a biscuit, please?#Biscuit, please, now.|I want to have a biscuit.#{en:Could I …, please?} er høfligere enn {en:I want}.
5#Vennen din vant en konkurranse.#Congratulations!#I'm sorry!|Excuse me!#betyr «Gratulerer!»`,
  dialog: `4#Ved bordet#Would you like some soup?#Yes, please. It smells good!#Here you are.#Thank you very much.#You're welcome.
4#På bussen#Excuse me, is this seat free?#Yes, it is. Please sit down.#Thank you.#You're welcome.
4#Et lite uhell#Oh no, I spilled my juice! I'm so sorry.#Don't worry. I can help you.#Thank you! Where are the paper towels?#They are next to the sink.
5#Lån av sykkel#Can I borrow your bike, please?#Sure! But be careful.#I will. Thank you so much!#No problem. When will you be back?#At five o'clock.
5#Gave til en venn#Happy birthday! This is for you.#Oh, thank you! What is it?#Open it and see!#Wow, a kite! It's perfect!#I'm glad you like it.`,
  egne: {
    1: [r => { const [e, o, no] = r.av([["🍎", "an apple", "et eple"], ["🥛", "some milk", "litt melk"], ["🍌", "a banana", "en banan"], ["✏️", "a pencil", "en blyant"], ["🍪", "a biscuit", "en kjeks"], ["💧", "some water", "litt vann"], ["📕", "a book", "en bok"], ["🧃", "some juice", "litt juice"]]); return { type: "fyll", sp: "Hvilket høflig ord mangler?", fig: em(e), tekst: `Can I have ${o}, [please|sorry|hello]?`, sprak: "en", hint: "Ordet gjør spørsmålet høflig.", losning: `${en("Please")} gjør spørsmålet høflig: «Kan jeg få ${no}?»` }; }],
    2: [r => { const l = r.bland([["Du får en gave.", "Thank you!"], ["Du tråkker noen på foten.", "Sorry!"], ["Du vil ha mer saft.", "Yes, please!"], ["Noen takker deg.", "You're welcome!"], ["Du gir noen en bok.", "Here you are!"], ["Du vil spørre en fremmed.", "Excuse me!"]]).slice(0, 4); return { type: "par", sp: "Hva sier du når dette skjer?", par: l, sprak: "en", hint: "Begynn med dem du er sikker på.", losning: l.map(x => `${x[0]} ${en(x[1])}`).join("\n") }; }],
    3: [r => { const l = r.trekk([["Can I have a pen, please?", 0], ["Thank you very much.", 0], ["Excuse me, where is the bus?", 0], ["Could you help me, please?", 0], ["I'm sorry I broke it.", 0], ["After you!", 0]], 3).concat(r.trekk([["Give me that!", 1], ["Move!", 1], ["I want it now!", 1], ["Hey, you! Come here!", 1]], 3)); return { type: "sorter", sp: "Er det høflig eller ikke?", kurver: ["Høflig", "Ikke høflig"], ting: l, sprak: "en", hint: "Let etter {en:please}, {en:thank you} og {en:sorry}.", losning: `Høflige setninger bruker ofte {en:please}, {en:thank you}, {en:sorry} eller {en:excuse me}.` }; }],
    4: [r => { const [o, no] = r.av([["a glass of water", "et glass vann"], ["a cup of tea", "en kopp te"], ["an ice cream", "en is"], ["a pencil", "en blyant"], ["an orange", "en appelsin"], ["some help", "litt hjelp"]]); return { type: "bygg", sp: `Bygg et høflig spørsmål: «Kan jeg få ${no}, er du snill?»`, svar: ["Can", "I", "have", ...`${o},`.split(" "), "please?"], skille: " ", sprak: "en", hint: "Det begynner med {en:Can I …}", losning: `${en(`Can I have ${o}, please?`)}` }; }],
    5: [r => { const [a, b, no] = r.av([["Give me some water!", "water", "vann"], ["I want bread!", "bread", "brød"], ["Give me some paper!", "paper", "papir"], ["I want soup!", "soup", "suppe"], ["Give me some juice!", "juice", "juice"], ["I want rice!", "rice", "ris"]]); return { type: "tekst", sp: `Dette er ikke høflig: ${en(a)}\nSkriv et høflig spørsmål som begynner med ${en("Can I")} og slutter med ${en("please?")}`, svar: [`Can I have some ${b}, please?`, `Can I have some ${b} please?`, `Can I have ${b}, please?`, `Can I have ${b} please?`], sprak: "en", hint: `«Kan jeg få litt ${no}» begynner med {en:Can I have some …}`, losning: `${en(`Can I have some ${b}, please?`)}` }; }]
  }
});
ferdighet({
  id: "e3-hoflig", fag: "engelsk", trinn: 3, kap: SA, navn: "Vær høflig på engelsk", ikon: "🙏", om: "Please, thank you, sorry og excuse me.",
  forklar: () => [
    { t: "På engelsk er små høflige ord ekstra viktige. Det viktigste er {en:please}. Vi har ikke noe eget ord for det på norsk, så det er lett å glemme!", f: chat([["Ivy", "Can I have an apple, please?"], ["Dad", "Of course! Here you are."]]) },
    { t: "Når du *vil ha* noe, sier du {en:Yes, please.} Når du *ikke* vil ha, sier du {en:No, thank you.}", f: chat([["Dad", "Would you like some juice?"], ["Ivy", "Yes, please."], ["Sam", "No, thank you."]]) },
    { t: "«Vær så god» er to ting på engelsk. Når du *gir* noe: {en:Here you are.} Når noen *takker*: {en:You're welcome.}", f: chat([["Dad", "Here you are."], ["Ivy", "Thank you!"], ["Dad", "You're welcome."]]) },
    { t: "«Unnskyld» er også to ting. {en:Sorry!} når du har gjort noe dumt. {en:Excuse me!} når du vil spørre noen eller komme forbi.", f: kort([["🦶💥", [["Sorry!", "rod"]]], ["🙋", [["Excuse me!", "bla"]]]]) },
    { t: "En vanlig feil er bare å si hva man vil ha. På engelsk høres det surt ut uten {en:please}.", f: rett("I want milk.", "Can I have some milk, please?", 22) }
  ],
  oppgave: (n, r) => samOppg(HOFLIG, n, r)
});

const HJELP = lagSam({
  svar: `1#Do you understand?#No, sorry. Can you help me?#Yes, I'm nine.|No, thank you.|You're welcome.#Når du ikke forstår, kan du be om hjelp.
1#What's this in English?#It's a dog.#It's Monday.|I'm fine.|Yes, please.#Spørsmålet betyr «Hva heter dette på engelsk?»
1#Are you okay?#Yes, I'm okay. Thanks.#It's a book.|My name is okay.|See you!#Den andre lurer på om det går bra med deg.
1#Can I help you?#Yes, please!#Yes, I can.|You're welcome.|Good night!#Den andre tilbyr hjelp. Da sier du {en:Yes, please}.
2#What does "sky" mean?#It means "himmel".#It's blue mean.|Yes, I do.|I'm in the sky.#{en:What does … mean?} betyr «Hva betyr …?»
2#How do you spell "cat"?#C-A-T.#It's an animal.|Meow!|I have a cat.#{en:Spell} betyr «stave».
2#How do you say "bok" in English?#You say "book".#I like bok.|Yes, you can.|It's on the table.#Spørsmålet betyr «Hvordan sier du bok på engelsk?»
2#Can you say that again, please?#Of course. My name is Yusuf.#Yes, I am.|Again and again.|No, it's not mine.#Den andre hørte ikke hva du sa, så du sier det en gang til.##Hanna|Yusuf
3#Turn to page twelve, please.#Sorry, which page?#Yes, I'm twelve.|Turn around.|I like pages.#Hørte du ikke tallet, spør du {en:Which page?}
3#I don't understand this word.#Let's look it up.#You're welcome.|I like that word.|Say goodbye.#{en:Look it up} betyr «slå det opp», for eksempel i ei ordbok.
3#Is it "a" or "an" apple?#It's "an apple".#Yes, it is.|Apple is red.|A or an.#Spørsmålet har to valg, så du må svare med ett av dem.
3#Do you speak Norwegian?#Yes, I do. Do you need help?#No, I'm from Norway.|Yes, I am Norwegian book.|I speak Oslo.#Den som spør, trenger kanskje hjelp.
4#Could you speak more slowly, please?#Sure. Is this better?#Yes, I speak English.|I'm not slow.|No, thank you.#{en:More slowly} betyr «saktere».
4#I can't read your handwriting. What does it say?#It says "Meet me at three".#It can't talk.|I write with a pen.|It means nice.#{en:What does it say?} betyr her «Hva står det?»
4#What's the opposite of "big"?#Small.#Bigger.|Very big.|Yes, it is.#{en:The opposite} betyr «det motsatte».
5#I'm lost. Can you tell me where the toilets are?#Yes, they're down the hall, on the left.#You are not lost, you are here.|Yes, I can tell.|No, thanks, I'm fine.#{en:I'm lost} betyr «Jeg har gått meg bort».
5#What's another word for "happy"?#Glad.#Sad.|Unhappy.|Yes, I'm happy.#Du skal finne et ord som betyr det samme.`,
  fraser: `1#Can you [help|hello|have] me, please?#Kan du hjelpe meg?
1#I don't [understand|under|stand].#Jeg forstår ikke.
1#I don't [know|no|now].#Jeg vet ikke.
1#What's [this|these|those] in English?#Hva er dette på engelsk?
1#[Wait|What|Water] a minute, please!#Vent litt!
2#How do you [say|see|sit] "hund" in English?#Hvordan sier du «hund» på engelsk?
2#What does this word [mean|man|moon]?#Hva betyr dette ordet?
2#Can you say that [again|against|a game], please?#Kan du si det en gang til?
2#How do you [spell|speak|spill] it?#Hvordan staver du det?
3#Can you speak more [slowly|slow|snowy], please?#Kan du snakke saktere?
3#Can you [write|white|right] it down, please?#Kan du skrive det ned?
3#I have a [question|station|quarter].#Jeg har et spørsmål.
3#Which [page|cage|pay] is it?#Hvilken side er det?
4#Can you [show|shoe|snow] me how to do it?#Kan du vise meg hvordan jeg gjør det?
4#I [forgot|fork|forest] the word.#Jeg glemte ordet.
4#Let's look it up in the [dictionary|direction|dinosaur].#La oss slå det opp i ordboka.
4#Is this [right|light|write]?#Er dette riktig?
5#Could you [explain|expensive|explore] the rules, please?#Kunne du forklare reglene?
5#Do you know [what|that|who] I mean?#Skjønner du hva jeg mener?
5#I think I made a [mistake|milkshake|mist].#Jeg tror jeg gjorde en feil.`,
  sit: `2#Du vil vite hva «eple» heter på engelsk.#How do you say "eple" in English?#What does "eple" English?|Where is the apple?#{en:How do you say …?} betyr «Hvordan sier du …?»
2#Du ser ordet {en:cloud} og vet ikke hva det betyr.#What does "cloud" mean?#How do you say "cloud" in English?|Who is cloud?#Ordet er alt engelsk. Du vil vite hva det *betyr*, og da spør du {en:What does … mean?}
3#Læreren snakker altfor fort.#Can you speak more slowly, please?#Can you be quiet?|Can you speak more, please?#{en:Slowly} betyr «sakte».
3#Du skal skrive navnet til en ny venn, men vet ikke hvilke bokstaver det har.#How do you spell your name?#How do you say your name?|What does your name mean?#{en:Spell} betyr «stave».
3#Du hørte ikke hva hun sa.#Sorry, can you say that again?#Sorry, can you go again?|Sorry, are you again?#{en:Say that again} betyr «si det en gang til».
4#Du trenger tid til å tenke før du svarer.#Let me think.#Let me go.|I think not.#betyr «La meg tenke».
4#Du tror svaret er riktig, men er ikke sikker.#I think it's right, but I'm not sure.#I know it's right.|It's wrong, I'm sure.#{en:I'm not sure} betyr «Jeg er ikke sikker».
4#Du husker ikke det engelske ordet for «skje», men vil forklare det.#It's the thing you eat soup with.#It's the thing you sit on.|I don't like soup.#Når du mangler et ord, kan du forklare det med andre ord. Det er et lurt triks!
5#Du mangler ordet for «paraply». Hvordan kan du forklare det?#You use it when it rains, so you don't get wet.#You use it when it rains, so you get wet.|It is a kind of rain.#Forklaringen sier hva tingen brukes til, og da forstår folk deg selv om du mangler ordet.
5#Du mangler ordet for «sykehus». Hvordan kan du forklare det?#It's a big house where doctors help people.#It's a big house where you buy bread.|It's a sick house with no people.#Doktorer hjelper folk på sykehuset. {en:Sick house} er ikke et engelsk ord.`,
  dialog: `4#I klasserommet#Excuse me, can you help me?#Of course. What's the problem?#I don't understand this word.#It means "tired".#Oh, I see. Thank you!
4#Et ord på engelsk#How do you say "sommerfugl" in English?#Butterfly.#Can you say that again, please?#Sure. Butterfly.#Butterfly. Thanks!
4#Et vanskelig navn@Noah|Siobhan#What's your name?#I'm Siobhan.#Sorry, how do you spell it?#S-I-O-B-H-A-N.#Thank you! That's a cool name.
5#Hjelp med leksene#Are you busy? I need some help.#No, I'm not. What is it?#I can't do number five.#Let me see. You forgot this letter.#Oh, now I get it!
5#På telefonen#Hello? Can you hear me?#Not very well. Can you speak up?#Is this better?#Yes, much better. What did you say?#I said: happy birthday!`,
  egne: {
    3: [r => { const [o, no, f] = r.av([["cloud", "sky", "The cloud is white and brings rain."], ["bridge", "bro", "We walk over the bridge to cross the river."], ["shy", "sjenert", "He is shy, so he hides behind his mum."], ["wet", "våt", "It rained, and my socks are wet."], ["loud", "høy (om lyd)", "The music is so loud that my ears hurt."], ["empty", "tom", "There is no milk. The bottle is empty."]]); return { type: "valg", sp: `Du spør ${en(`What does "${o}" mean?`)} Læreren sier: ${en(f)} Hva betyr ordet?`, svar: no, feil: r.trekk(["sulten", "grønn", "blyant", "fort", "sint", "hage", "gammel"], 3), hint: "Bruk setningen til å gjette.", losning: `${en(o)} betyr **${no}**. Setningen hjelper deg: ${en(f)}` }; }],
    5: [r => { const l = r.trekk([["You wear them on your feet when it snows.", "boots"], ["You use it to open a door.", "key"], ["You read it. It has many pages.", "book"], ["You sleep in it.", "bed"], ["You look at it to see what time it is.", "clock"], ["You use it to cut paper.", "scissors"], ["It is white, and it comes from a cow.", "milk"], ["You sit on it.", "chair"]], 4); return { type: "par", sp: "Vennene dine har glemt ordene og forklarer dem i stedet. Hvilket ord mener de?", par: l, sprak: "en", hint: "Hva bruker man tingen til?", losning: l.map(x => `${en(x[0])} → ${en(x[1])}`).join("\n") }; }]
  }
});
ferdighet({
  id: "e3-hjelp", fag: "engelsk", trinn: 3, kap: SA, navn: "Når du ikke forstår", ikon: "🆘", om: "Be om hjelp, og finn ut hva ord betyr.",
  forklar: () => [
    { t: "Ingen kan alle ordene, heller ikke voksne. Derfor er setningene som gir deg *hjelp*, noe av det nyttigste du kan lære.", f: chat([["Kofi", "I don't understand."], ["Nora", "Can I help you?"], ["Kofi", "Yes, please!"]]) },
    { t: "Ser du et engelsk ord du ikke kan, spør du {en:What does … mean?} Vet du det norske ordet, spør du {en:How do you say … in English?}", f: chat([["Kofi", "What does \"butterfly\" mean?"], ["Nora", "It means \"sommerfugl\"."], ["Kofi", "How do you say \"regn\" in English?"], ["Nora", "Rain!"]]) },
    { t: "Gikk det for fort? Da kan du si dette:", f: F.tabell([["Engelsk", "Norsk"], [en("Can you say that again, please?"), "Kan du si det en gang til?"], [en("Can you speak more slowly, please?"), "Kan du snakke saktere?"], [en("How do you spell it?"), "Hvordan staver du det?"]]) },
    { t: "Mangler du et ord, kan du *forklare* det. Hva er tingen, og hva bruker man den til?", f: chat([["Kofi", "I need the thing you eat soup with."], ["Nora", "Oh, a spoon!"]]) },
    { t: "En vanlig feil er å glemme {en:does}. Lær hele spørsmålet som én lang bit.", f: rett("What means cloud?", "What does cloud mean?") }
  ],
  oppgave: (n, r) => samOppg(HJELP, n, r)
});

/* ---------- Følelser og behov ---------- */
const FOL = lagTema(`😊#happy/glad#glad#g#I am [happy|sad|angry] because it is my birthday.#Jeg er glad fordi jeg har bursdag.#You feel this way when something good happens. You smile.
😢#sad#lei seg#v#She is [sad|happy|hungry] because her cat is lost.#Hun er lei seg fordi katten er borte.#You feel this way when you cry.
😠#angry#sint#v#Dad is [angry|happy|sleepy] because we broke the window.#Pappa er sint fordi vi knuste vinduet.#You feel this way when someone is unfair. Your face can turn red.
😴#tired#trøtt#k#I am [tired|thirsty|hungry]. I want to go to bed.#Jeg er trøtt. Jeg vil legge meg.#You feel this way when you need to sleep.
🍽️#hungry#sulten#k#I'm [hungry|tired|cold]. Can I have a sandwich?#Jeg er sulten. Kan jeg få en brødskive?#You feel this way when you need food.
🥤#thirsty#tørst#k#I'm [thirsty|hungry|sad]. Can I have some water?#Jeg er tørst. Kan jeg få litt vann?#You feel this way when you need a drink.
😨#scared#redd#v#The little dog is [scared|hungry|proud] of the thunder.#Den lille hunden er redd for tordenen.#You feel this way when you see a big, angry bear.
🥶#cold#kald#k#I'm [cold|hot|thirsty]. Where is my jumper?#Jeg fryser. Hvor er genseren min?#You feel this way when you play in the snow without a jacket.
🥵#hot#varm#k#I'm [hot|cold|hungry]! Can we open the window?#Jeg er varm! Kan vi åpne vinduet?#You feel this way in a sauna.
🤒#ill/sick#syk#k#Amir is [ill|happy|proud] today, so he is at home in bed.#Amir er syk i dag, så han er hjemme i senga.#You feel this way when you have a fever and stay in bed.
😮#surprised#overrasket##We were [surprised|bored|thirsty] when the lights went out.#Vi ble overrasket da lyset gikk.#You feel this way when something happens and you did not know about it.
🥱#bored#som kjeder seg#v#I'm [bored|excited|scared]. There is nothing to do.#Jeg kjeder meg. Det er ingenting å gjøre.#You feel this way when nothing is fun.
🤩#excited#spent#g#I'm so [excited|bored|tired]! We are going to the zoo tomorrow!#Jeg gleder meg så! Vi skal i dyreparken i morgen!#You feel this way the day before your holiday starts.
😌#calm#rolig#g#The sea is quiet, and I feel [calm|angry|scared].#Havet er stille, og jeg føler meg rolig.#You feel this way when you breathe slowly and relax.
#shy#sjenert##He is [shy|angry|hungry], so he hides behind his mum.#Han er sjenert, så han gjemmer seg bak mammaen sin.#You feel this way when you do not dare to talk to new people.
🏅#proud#stolt#g#I'm [proud|scared|cold] of my little sister. She can swim now!#Jeg er stolt av lillesøsteren min. Hun kan svømme nå!#You feel this way when you or your friend have done something very well.
😟#worried#bekymret#v#Mum is [worried|excited|thirsty] because the bus is so late.#Mamma er bekymret fordi bussen er så sen.#You feel this way when you think something bad may happen.
#lonely#ensom#v#Come and play with us, so you don't feel [lonely|full|hot]!#Kom og lek med oss, så du ikke føler deg ensom!#You feel this way when you have no one to be with.
🤕#hurt#skadet#k#Ella fell off her bike, and her knee is [hurt|hungry|shy].#Ella falt av sykkelen, og kneet hennes er skadet.#
🥴#dizzy#svimmel#k#I feel [dizzy|proud|shy] after ten turns on the roundabout.#Jeg blir svimmel etter ti runder på karusellen.#You feel this way when you spin round and round.
#full#mett#k#No more food, thank you. I'm [full|hungry|cold].#Ikke mer mat, takk. Jeg er mett.#You feel this way after a very big dinner.`);
ferdighet({
  id: "e3-folelser", fag: "engelsk", trinn: 3, kap: SA, navn: "Hvordan har du det?", ikon: "😊", om: "Fortell hva du føler, og hva du trenger.",
  forklar: () => [
    { t: "Med {en:I'm …} kan du fortelle hvordan du har det. {en:I'm} er kort for {en:I am}, «jeg er».", f: kort([["😊", [["happy", "gronn"]]], ["😢", [["sad", "bla"]]], ["😠", [["angry", "rod"]]]]) },
    { t: "Du kan også si hva du *trenger*. Er du {en:hungry}, trenger du mat. Er du {en:thirsty}, trenger du noe å drikke.", f: chat([["Zara", "I'm hungry!"], ["Mum", "Would you like a sandwich?"], ["Zara", "Yes, please. And I'm thirsty too."]]) },
    { t: "Pass på {en:hungry} og {en:angry}. De høres nesten like ut, men betyr helt forskjellige ting!", f: kort([["🍽️", [["h", "rod"], "ungry"]], ["😠", [["a", "rod"], "ngry"]]]) },
    { t: "Se på en venn og spør {en:Are you okay?} Sier vennen {en:I'm sad}, kan du svare {en:Oh no! What's wrong?}", f: chat([["Ben", "Are you okay?"], ["Aisha", "I'm sad."], ["Ben", "Oh no! What's wrong?"], ["Aisha", "I can't find my cat."]]) },
    { t: "På norsk sier vi «jeg fryser». På engelsk er det {en:I'm cold}, altså «jeg *er* kald».", f: rett("I freeze.", "I'm cold.") }
  ],
  oppgave: (n, r) => ordOppg(FOL, n, r, { gr: { g: "Gode følelser", v: "Vanskelige følelser", k: "Kroppen sier fra" }, unna: ["bored tired calm", "sad lonely worried hurt scared shy", "surprised scared shy excited", "ill hurt dizzy", "happy excited proud calm full"], p: .4, egne: {
    1: FOLCHAT(1), 2: FOLCHAT(1), 3: FOLCHAT(2), 4: FOLCHAT(3), 5: FOLCHAT(4) } }),
  rask: ordRask(FOL)
});
function FOLCHAT(k) {
  const D = R(`1#I'm hungry.#Would you like a banana?#Go to bed!|Put on a jacket!|Congratulations!#Den som er sulten, trenger mat.
1#I'm thirsty.#Here is some water.#Here is a jumper.|Here is my bike.|Good night!#Den som er tørst, trenger noe å drikke.
1#I'm cold.#Here is your jacket.#Here is an ice cream.|Let's open the window.|Happy birthday!#En jakke hjelper når man fryser.
1#I'm tired.#You need to sleep.#You need a pencil.|You need to shout.|You are welcome.#Den som er trøtt, trenger å sove.#hvile
1#I'm hot.#Let's go for a swim.#Put on your hat and scarf.|Here is some hot soup.|Good night.#Et bad er godt når man er varm.#bad
2#I'm sad today.#Oh no! What's wrong?#Great! Me too!|You're welcome.|How old are you?#Når noen er lei seg, spør vi hva som er galt.#trist
2#I'm so happy!#That's great! Why?#Oh no! I'm sorry.|What's wrong?|Go to the doctor.#Når noen er glad, kan du bli glad sammen med dem og spørre hvorfor.
2#I feel ill.#Oh dear. You should lie down.#Let's run a race!|That's fantastic!|Yes, please.#Den som er syk, trenger ro.#hvile
2#I'm bored.#Shall we play a game?#You should do nothing.|Oh no, call a doctor!|I'm nine.#Når noen kjeder seg, kan dere finne på noe.#lek
3#I'm scared of the dark.#I can leave the light on.#I can turn off the light.|Congratulations!|Dark is a colour.#Et lys hjelper når man er redd for mørket.
3#I'm nervous about the test tomorrow.#Don't worry. I can help you practise.#Great! Tests are over.|You should be angry.|I'm not a test.#{en:Nervous} betyr nervøs. Å øve sammen hjelper.
3#I won the race today!#Wow, you must be proud!#Oh no, you must be sad!|What a pity!|Don't be scared!#Den som vinner, er gjerne stolt.
3#No one wants to play with me.#You can play with us!#That's fantastic!|I'm full, thank you.|You must be excited.#Den andre føler seg ensom. Da er det fint å invitere til lek.#lek
4#My best friend is moving to another town.#I'm sorry. You must be sad.#Congratulations! How exciting for you!|You're welcome.|I'm full, thanks.#Når noe er trist, viser vi at vi forstår.#trist
4#I shouted at my brother, and now I feel bad.#You can tell him you are sorry.#You can shout one more time.|You must be proud!|He is not hungry.#{en:I feel bad} betyr her «jeg angrer». Da hjelper det å si unnskyld.
4#We're going to the beach tomorrow, and I can't sleep!#You must be really excited!#You must be really bored!|Oh no, what's wrong with you?|Sleep is a beach.#Den som gleder seg veldig, kan ha vanskelig for å sove.`).filter(x => +x[0] === k || +x[0] === k - 1);
  return [r => { const x = r.av(D), [a, b] = to(r); return { type: "valg", sp: `${a} forteller hvordan det går. Hva er det fint at ${b} svarer?`, fig: F.chat([[a, en(x[1])], [b, "…"]]), svar: x[2], feil: L(x[3]), sprak: "en", hint: "Hva trenger den som snakker først?", losning: `${x[4]} ${en(x[2])}` }; },
    r => { const l = []; r.bland(D).forEach(x => { if (l.length < 4 && !l.some(y => y[5] && y[5] === x[5])) l.push(x); }); return { type: "par", sp: "Hvilket svar er til hjelp?", par: l.map(x => [x[1], x[2]]), sprak: "en", hint: "Hva trenger den som snakker?", losning: l.map(x => `${en(x[1])} → ${en(x[2])}`).join("\n") }; }];
}

/* ---------- Spørreord ---------- */
const WH = { What: "hva", Who: "hvem", Where: "hvor", When: "når", Why: "hvorfor", How: "hvordan", "How many": "hvor mange", "How old": "hvor gammel", Whose: "hvem sin", Which: "hvilken" };
const SPM = R(`[What|Who|Where] is your name?#Hva heter du?#Vi spør etter navnet, altså *hva*.
[What|Who|When] is this? It's a frog.#Hva er dette? Det er en frosk.#Svaret er en ting eller et dyr.
[Who|What|Where] is that girl? That's my sister.#Hvem er den jenta? Det er søsteren min.#Svaret er en person, altså *hvem*.
[Where|Who|When] is my shoe? It's under the bed.#Hvor er skoen min? Den er under senga.#Svaret er et sted, altså *hvor*.
[Where|What|Why] do you live? In Bergen.#Hvor bor du? I Bergen.#Svaret er et sted, altså *hvor*.
[How|Who|When] are you? I'm fine.#Hvordan har du det? Bra.#{en:How are you?} betyr «hvordan har du det?»
[When|Where|Who] is your birthday? In May.#Når har du bursdag? I mai.#Svaret er en tid, altså *når*.
[Who|Where|When] is at the door? It's Grandpa.#Hvem er på døra? Det er bestefar.#Svaret er en person, altså *hvem*.
[What|Who|Why] colour is your bike? It's green.#Hvilken farge har sykkelen din? Den er grønn.#Når vi spør om farge, bruker vi {en:What colour}.
[When|What|Who] do you go to bed? At nine o'clock.#Når legger du deg? Klokka ni.#Svaret er en tid, altså *når*.
[How many|How old|Who] cats have you got? Two cats.#Hvor mange katter har du? To katter.#Svaret er et antall, altså *hvor mange*.
[How old|How many|Where] is your brother? He's six.#Hvor gammel er broren din? Han er seks.#Svaret er en alder, altså *hvor gammel*.
[Why|When|Who] are you crying? Because I lost my toy.#Hvorfor gråter du? Fordi jeg har mistet leken min.#Svaret begynner med {en:Because}, «fordi». Da er spørsmålet *hvorfor*.
[Why|What|Where] is he happy? Because it's snowing.#Hvorfor er han glad? Fordi det snør.#Svaret begynner med {en:Because}. Da er spørsmålet *hvorfor*.
[Who|What|How] wrote this book? A woman from Wales.#Hvem skrev denne boka? En kvinne fra Wales.#Svaret er en person, altså *hvem*.
[Where|When|Why] are my glasses? On your nose!#Hvor er brillene mine? På nesa di!#Svaret er et sted, altså *hvor*.
[When|How|Where] does the film start? At six o'clock.#Når begynner filmen? Klokka seks.#Svaret er en tid, altså *når*.
[How|Who|What] do you get to school? By bus.#Hvordan kommer du deg til skolen? Med buss.#Svaret sier på hvilken måte, altså *hvordan*.
[Whose|Who|What] hat is this? It's Tom's.#Hvem sin hatt er dette? Den er Toms.#Svaret sier hvem som eier noe, altså *hvem sin*.
[Why|How|Who] do birds fly south? Because it gets cold.#Hvorfor flyr fugler sørover? Fordi det blir kaldt.#Svaret begynner med {en:Because}. Da er spørsmålet *hvorfor*.
[Which|Who|When] one do you want, the red or the blue?#Hvilken vil du ha, den røde eller den blå?#Du skal velge mellom to. Da spør vi *hvilken*.
[How many|How old|How] days are there in a week? Seven days.#Hvor mange dager er det i en uke? Sju dager.#Svaret er et antall, altså *hvor mange*.
[Whose|Which|Where] bag is on the floor? It's my sister's bag.#Hvem sin sekk ligger på gulvet? Det er sekken til søsteren min.#Svaret sier hvem som eier sekken.
[How|What|Which] do you make pancakes? First you mix eggs and milk.#Hvordan lager du pannekaker? Først blander du egg og melk.#Svaret forklarer framgangsmåten, altså *hvordan*.`);
const SV3 = R(`Who#hvem#Mr Green.|My teacher.|My cousin Leo.|Grandma and Grandpa.
Where#hvor#In the kitchen.|Under the table.|At school.|In Australia.
When#når#At ten o'clock.|On Friday.|In December.|Tomorrow morning.
Why#hvorfor#Because I'm tired.|Because it's raining.|Because it's fun!
How many#hvor mange#Three.|Twenty-five.|Only one.
What#hva#A sandwich.|A red kite.|A book about sharks.`);
ferdighet({
  id: "e3-sporreord", fag: "engelsk", trinn: 3, kap: SA, navn: "Spørreordene", ikon: "❓", om: "What, who, where, when, why og how.",
  forklar: () => [
    { t: "Vil du finne ut noe, trenger du et *spørreord*. På norsk begynner de fleste på **hv**. På engelsk begynner de fleste på **wh**.", f: kort([["👤", [["wh", "rod"], "o"]], ["📍", [["wh", "rod"], "ere"]], ["🕒", [["wh", "rod"], "en"]]]) },
    { t: "Her er de viktigste. Trykk på dem og hør.", f: F.tabell([["Engelsk", "Norsk", "Svaret er"], [en("what"), "hva", "en ting"], [en("who"), "hvem", "en person"], [en("where"), "hvor", "et sted"], [en("when"), "når", "en tid"], [en("why"), "hvorfor", "en grunn"], [en("how"), "hvordan", "en måte"]]) },
    { t: "**Se på svaret!** Er svaret et sted, må spørsmålet være {en:where}. Er svaret en person, må det være {en:who}.", f: chat([["Ella", "Where is my shoe?"], ["Oscar", "Under the bed."], ["Ella", "Who put it there?"], ["Oscar", "The dog!"]]) },
    { t: "Pass på denne fella: {en:who} ligner på det norske «hvor», men betyr **hvem**. Og {en:where} ligner på «hver», men betyr **hvor**.", f: kort([["👤", [["who", "rod"]]], "=", ["🗣️", ["hvem"]]]) },
    { t: "{en:How} kan få et ord til med seg: {en:How many?} er «hvor mange?», og {en:How old?} er «hvor gammel?»", f: chat([["Sam", "How many cats have you got?"], ["Lily", "Three!"], ["Sam", "How old are they?"], ["Lily", "They are two."]]) }
  ],
  oppgave: (n, r) => setOppg(SPM, n, r, { sp: "Hvilket spørreord passer?", hint: "Se på svaret. Er det en person, et sted, en tid eller en grunn?", p: .5, egne: {
    1: [r => { const [e, no] = r.av(Object.entries(WH).slice(0, 7)), f = r.trekk(Object.values(WH).filter(x => x !== no), 3); return r.sjanse(.5) ? { type: "valg", sp: `Hva betyr ${en(e.toLowerCase())}?`, svar: no, feil: f, hint: "Tenk på et spørsmål du kjenner, for eksempel {en:What is your name?}", losning: `${en(e.toLowerCase())} betyr **${no}**.` } : { type: "valg", sp: `Hva heter **${no}** på engelsk?`, svar: e, feil: r.trekk(Object.keys(WH).filter(x => x !== e), 3), sprak: "en", hint: "De fleste spørreordene begynner på **wh**.", losning: `${stor1(no)} heter ${en(e.toLowerCase())}.` }; }, r => { const l = r.trekk(Object.entries(WH).slice(0, 6), 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [en(x[0].toLowerCase()), x[1]]), hint: "Pass på {en:who} og {en:where}.", losning: l.map(x => `${en(x[0].toLowerCase())} = ${x[1]}`).join(", ") + "." }; }],
    2: [r => { const [a, b] = r.trekk(SV3, 2), l = [...r.trekk(L(a[2]), 3).map(x => [x, 0]), ...r.trekk(L(b[2]), 3).map(x => [x, 1])]; return { type: "sorter", sp: "Hvilket spørsmål svarer disse på?", kurver: [a[0] + "?", b[0] + "?"], ting: l, sprak: "en", hint: `${en(a[0])} betyr ${a[1]}, og ${en(b[0])} betyr ${b[1]}.`, losning: `${en(a[0])} (${a[1]}): ${en(L(a[2]).join(" "))}\n${en(b[0])} (${b[1]}): ${en(L(b[2]).join(" "))}` }; }],
    3: [r => { const l = r.bland(SPM.filter(x => /\? .+/.test(x[0]))).filter((x, i, a) => a.findIndex(y => rette(y[0])[0] === rette(x[0])[0]) === i).slice(0, 4).map(x => { const h = hel(x[0]), i = h.indexOf("?"); return [h.slice(0, i + 1), h.slice(i + 2)]; }); return { type: "par", sp: "Finn svaret til hvert spørsmål.", par: l, sprak: "en", hint: "Hva slags svar ber spørreordet om?", losning: l.map(x => `${en(x[0])} ${en(x[1])}`).join("\n") }; }],
    4: [r => { const x = r.av(SPM.filter(x => /\? .+/.test(x[0]))), h = hel(x[0]), i = h.indexOf("?"), andre = r.trekk(SPM.filter(y => y !== x && rette(y[0])[0] !== rette(x[0])[0]).map(y => hel(y[0])).map(t => t.slice(0, t.indexOf("?") + 1)), 3); return { type: "valg", sp: `Svaret er ${en(h.slice(i + 2))} Hva var spørsmålet?`, svar: h.slice(0, i + 1), feil: andre, sprak: "en", hint: "Er svaret en person, en ting, et sted, en tid eller en grunn?", losning: `${x[2]} ${en(h)}` }; }],
    5: [r => { const [t, q] = r.av([["Tom lost his red hat at the beach on Sunday because it was windy.", [["Who lost a hat?", "Tom."], ["What did he lose?", "His red hat."], ["Where did he lose it?", "At the beach."], ["When did he lose it?", "On Sunday."], ["Why did he lose it?", "Because it was windy."]]], ["On Friday Zara baked a cake in the kitchen because it was her dad's birthday.", [["Who baked a cake?", "Zara."], ["What did she bake?", "A cake."], ["Where did she bake it?", "In the kitchen."], ["When did she bake it?", "On Friday."], ["Why did she bake it?", "Because it was her dad's birthday."]]], ["In July Kofi found an old coin in the garden because his dog dug a hole.", [["Who found a coin?", "Kofi."], ["What did he find?", "An old coin."], ["Where did he find it?", "In the garden."], ["When did he find it?", "In July."], ["Why did he find it?", "Because his dog dug a hole."]]], ["At midnight the baby cried in her bed because she was hungry.", [["Who cried?", "The baby."], ["Where did she cry?", "In her bed."], ["When did she cry?", "At midnight."], ["Why did she cry?", "Because she was hungry."]]]]), l = r.trekk(q, 4); return { type: "par", sp: `Les setningen, og finn svarene:\n${en(t)}`, par: l, sprak: "en", hint: "{en:Because} betyr «fordi» og svarer på {en:why}.", losning: l.map(x => `${en(x[0])} ${en(x[1])}`).join("\n") }; },
      r => { const x = r.av(SPM.filter(y => !/colour/.test(y[0]))), [ok] = rette(x[0]), no = x[1].slice(0, x[1].indexOf("?") + 1), h = hel(x[0]), q = h.slice(0, h.indexOf("?") + 1); return q.length < 12 || /name|Which|Whose|wrote|start|get to/.test(q) ? { type: "fyll", sp: `Skriv spørreordet: «${no}»`, tekst: q.replace(ok, `[${ok}]`), sprak: "en", hint: `«${stor1(WH[ok] || "hva")}» på engelsk.`, losning: `${en(q)} ${x[2]}` } : { type: "tekst", sp: `Skriv på engelsk: «${no}»`, svar: /^What is/.test(q) ? [q, q.replace("What is", "What's")] : /^(Who|Where|How|When|Why) is/.test(q) ? [q, q.replace(/^(\w+) is/, "$1's")] : [q, q.replace("have you got", "do you have")], sprak: "en", hint: `Spørreordet er ${en(ok)}.`, losning: `${en(q)} ${x[2]}` }; }]
  } }),
  rask: r => { const [e, no] = r.av(Object.entries(WH)), f = r.trekk(Object.keys(WH).filter(x => x !== e), 3); return { q: no, svar: e, feil: f, sprak: "en" }; }
});
/* ============================================================
   LYDER OG BOKSTAVER
   ============================================================ */
const BOKST = { A: "ei", B: "bi", C: "si", D: "di", E: "i", F: "eff", G: "dsji", H: "eitsj", I: "ai", J: "dsjei", K: "kei", L: "ell", M: "em", N: "en", O: "ou", P: "pi", Q: "kju", R: "ar", S: "ess", T: "ti", U: "ju", V: "vi", W: "dabbel-ju", X: "eks", Y: "uai", Z: "sedd" };
const ABC = Object.keys(BOKST), LETTB = [..."ABCDFGHKLMNOPQSTVW"];
const STAVORD = R(`🐱#cat#katt
🐶#dog#hund
🐷#pig#gris
☀️#sun#sol
🚌#bus#buss
🐮#cow#ku
👁️#eye#øye
🥚#egg#egg
🔑#key#nøkkel
🎩#hat#hatt
🧊#ice#is
📦#box#boks
🛏️#bed#seng
🐟#fish#fisk
🚢#ship#skip
🐸#frog#frosk
🍰#cake#kake
🌳#tree#tre
🐦#bird#fugl
⚽#ball#ball
🦆#duck#and
🪁#kite#drage
🍎#apple#eple
🐎#horse#hest
🏠#house#hus
👑#queen#dronning
🦓#zebra#sebra
🐭#mouse#mus`);
const lydstav = o => [...o.toUpperCase()].map(c => BOKST[c]).join(" – ");
const ALFORD = "ant apple bag ball bear bed bird boat book bread bus cake car cat chair cow dog door duck ear egg eye farm fish flag foot frog game goat grass green hand hat hen horse house ice jam king kite lamp leaf lion milk moon mouse nest nose orange paper pen pig plum queen rain ring road salt school ship snow star sun table tiger train tree umbrella van water whale window wolf yellow zebra black blue boy brown call can cap cold corn day desk dish doll down fall farmer fast film find fire first floor food girl glass glove goose grape ham happy heart hill hot jacket jump lake leg lemon light lip long man map meat mother mouth mud name neck nine nut park party pear pink pizza plant plate pond potato rabbit red rice ride river room rope run sand sea seal seven shark sheep shoe shop shoulder sing sister sit six skirt sleep small snake snail soup spoon sport spring square stone stop strong sugar summer swan swim tail tall tea team tent three toe tomato toy tractor travel truck uncle under violin wall warm watch week west wet wheel white wind wing winter woman wood word work world yard year yes young zoo".split(" ");
const alfaLik = (r, k, antall) => { const g = {}; ALFORD.forEach(o => { const q = o.slice(0, k); (g[q] = g[q] || []).push(o); }); const l = Object.values(g).filter(x => new Set(x.map(o => o[k])).size >= antall); const v = r.av(l), ut = []; r.bland(v).forEach(o => { if (ut.length < antall && !ut.some(y => y[k] === o[k])) ut.push(o); }); return ut; };
ferdighet({
  id: "e3-alfabet", fag: "engelsk", trinn: 3, kap: SB, navn: "Det engelske alfabetet", ikon: "ABC", om: "Stav navn og ord, og finn rekkefølgen.",
  forklar: () => [
    { t: "Det engelske alfabetet har 26 bokstaver. Det er de samme som våre, men uten **æ**, **ø** og **å**.", f: `<div style="font-size:26px;font-weight:800;letter-spacing:3px;text-align:center;line-height:1.5">A B C D E F G H I<br>J K L M N O P Q R<br>S T U V W X Y Z<br><span style="color:${FARGE.rod};text-decoration:line-through">Æ</span> <span style="color:${FARGE.rod};text-decoration:line-through">Ø</span> <span style="color:${FARGE.rod};text-decoration:line-through">Å</span></div>` },
    { t: "Bokstavene ser like ut, men *heter* noe annet. Trykk og hør: {en:A} heter «ei», {en:B} heter «bi», og {en:C} heter «si».", f: kort([["A", ["«ei»"]], ["B", ["«bi»"]], ["C", ["«si»"]]]) },
    { t: "Pass på disse! Engelsk {en:E} heter «i», og engelsk {en:I} heter «ai». Engelsk {en:A} heter «ei», og {en:R} heter «ar».", f: kort([["E", [["«i»", "rod"]]], ["I", [["«ai»", "bla"]]], ["A", [["«ei»", "rod"]]], ["R", [["«ar»", "bla"]]]]) },
    { t: "Når noen spør {en:How do you spell it?}, sier du én og én bokstav.", f: chat([["Mia", "What's your dog's name?"], ["Ben", "It's Pip."], ["Mia", "How do you spell it?"], ["Ben", "P – I – P."]]) },
    { t: "Alfabetet hjelper deg å finne ord i ordboka. Der står {en:ant} før {en:bee}. Er første bokstav lik, ser du på den neste: {en:cat} før {en:cow}.", f: F.brikker(["ant", "bee", "cat", "cow"], { s: 26 }) }
  ],
  oppgave(n, r) {
    const c = r.av(n < 3 ? LETTB : ABC), i = ABC.indexOf(c), [e, o, no] = r.av(STAVORD.filter(x => n < 3 ? x[1].length < 4 : n < 5 ? x[1].length < 5 : x[1].length > 3));
    const navn = () => { const f = r.trekk(ABC.filter(x => x !== c), 3); return { type: "valg", sp: `Hvilken bokstav heter «${BOKST[c]}» på engelsk?`, svar: c, feil: f, sprak: "en", hint: "Si alfabetet på engelsk: {en:A, B, C, D, E, F, G …}", losning: `{en:${c}} heter «${BOKST[c]}». ${en(f[0])} heter «${BOKST[f[0]]}».` }; };
    const hor = () => { const lure = { E: "IAY", I: "EYA", A: "EIR", R: "AIH", G: "JCD", J: "GKY", K: "QAC", Q: "KUW", Y: "IWU", W: "VUY", V: "WBF" }[c], f = lure ? [...lure] : r.trekk(ABC.filter(x => x !== c), 3); return { type: "valg", sp: "Lytt. Hvilken bokstav hører du?", ...lytt(c, `Bokstaven heter «${BOKST[c]}» på engelsk.`), svar: c, feil: f, sprak: "en", hint: `Den heter «${BOKST[c]}».`, losning: `{en:${c}} heter «${BOKST[c]}» på engelsk.` }; };
    const etter = () => { const j = r.hel(1, 22), fo = r.sjanse(.4) && n > 1, q = ABC.slice(j, j + 3), s = ABC[fo ? j - 1 : j + 3]; return { type: "valg", sp: fo ? "Hvilken bokstav kommer rett **før** disse?" : "Hvilken bokstav kommer rett **etter** disse?", fig: F.brikker(fo ? ["?", ...q] : [...q, "?"].slice(0, 4), { anim: false }), svar: s, feil: r.trekk(ABC.filter(x => x !== s && !q.includes(x)), 3), sprak: "en", hint: "Si alfabetet fra begynnelsen, eller fra en bokstav du er sikker på.", losning: `Rekkefølgen er ${en((fo ? [s, ...q] : [...q, s]).join(", "))}.` }; };
    const stavbilde = () => ({ type: "valg", sp: "Noen staver et ord. Hvilket bilde passer?", ...lytt([...o.toUpperCase()].join(". ") + ".", lydstav(o)), svar: { f: em(e) }, feil: r.trekk(STAVORD.filter(x => x[1] !== o), 3).map(x => ({ f: em(x[0]) })), hint: `Bokstavene heter ${lydstav(o)}.`, losning: `${en([...o.toUpperCase()].join(", "))} blir ${en(o)}, som betyr **${no}**.` });
    const stavskriv = () => ({ type: "tekst", sp: `Skriv ordet: «${lydstav(o)}»`, svar: o, sprak: "en", hint: `Det første er **${o[0]}**. Ordet betyr «${no}».`, losning: `${lydstav(o)} er ${en([...o.toUpperCase()].join(", "))}. Ordet er ${en(o)}, som betyr **${no}**.` });
    const stavvalg = () => { const f = r.trekk(STAVORD.filter(x => x[1] !== o && x[1].length === o.length), 3); return { type: "valg", sp: `Hvilket ord staves «${lydstav(o)}»?`, svar: o, feil: f.map(x => x[1]), sprak: "en", hint: `Den første bokstaven er {en:${o[0].toUpperCase()}}.`, losning: `«${lydstav(o)}» er ${en([...o.toUpperCase()].join(", "))}, altså ${en(o)}.` }; };
    const ordne = (k, a) => { const l = alfaLik(r, k, a), s = l.slice().sort(); return { type: "rekke", sp: "Sett ordene i alfabetisk rekkefølge.", svar: s, liggende: true, sprak: "en", hint: k ? `Begynner de likt, må du se på bokstav nummer ${tallord(k + 1)}.` : "Se på den første bokstaven i hvert ord.", losning: `${k ? `De begynner likt, så vi ser på bokstav nummer ${tallord(k + 1)}: ${s.map(x => x[k]).join(", ")}. ` : `De første bokstavene er ${s.map(x => x[0]).join(", ")}. `}Rekkefølgen er ${s.map(en).join(", ")}.` }; };
    const bokside = () => { const l = r.trekk(ALFORD, 3).sort(), sv = l[1], fr = r.bland(ALFORD.filter(x => (x < l[0] || x > l[2]) && !l.includes(x))).slice(0, 3); return fr.length < 3 ? ordne(1, 3) : { type: "valg", sp: `På en side i ordboka er det første ordet ${en(l[0])}, og det siste er ${en(l[2])}. Hvilket ord finner du på den siden?`, svar: sv, feil: fr, sprak: "en", hint: `Ordet må komme etter ${en(l[0])} og før ${en(l[2])} i alfabetet.`, losning: `Alfabetisk rekkefølge er ${l.map(en).join(", ")}. Derfor står ${en(sv)} på siden.` }; };
    const store = () => { const l = r.trekk(LETTB, 4); return { type: "par", sp: "Hva heter bokstavene på engelsk?", par: l.map(x => [en(x), "«" + BOKST[x] + "»"]), hint: "Si alfabetet på engelsk.", losning: l.map(x => `${en(x)} heter «${BOKST[x]}»`).join(", ") + "." }; };
    const ikkemed = () => { const q = r.av(["Æ", "Ø", "Å"]); return { type: "valg", sp: "Hvilken bokstav finnes **ikke** i det engelske alfabetet?", svar: q, feil: r.trekk(ABC, 3), hint: "Den er en av de siste i det norske alfabetet.", losning: `Engelsk har ikke æ, ø og å. Alfabetet slutter med {en:X, Y, Z}.` }; };
    const lure = () => { const [a, b, x] = r.av([["E", "I", "Pete"], ["I", "E", "Ivy"], ["A", "E", "Ava"], ["G", "J", "Gigi"], ["J", "G", "Jo"], ["Y", "I", "Yui"], ["W", "V", "Wim"], ["K", "Q", "Kai"], ["R", "A", "Rory"]]); return { type: "valg", sp: `${x} staver navnet sitt og sier «${[...x.toUpperCase()].map(k => BOKST[k]).join(" – ")}». Hva skal du skrive?`, svar: x, feil: [...new Set([x.replace(new RegExp(a, "gi"), m => m === a ? b : b.toLowerCase()), [...x].reverse().join("").toLowerCase().replace(/^./, m => m.toUpperCase()), x + x.slice(-1), x.slice(0, 1) + "h" + x.slice(1)])].filter(q => q !== x).slice(0, 3), sprak: "en", hint: `«${BOKST[a]}» er {en:${a}}, ikke {en:${b}}.`, losning: `${[...x.toUpperCase()].map(k => `«${BOKST[k]}» er {en:${k}}`).join(", ")}. Navnet er ${en(x)}.` }; };
    return r.av({ 1: [navn, hor, etter, ikkemed, store], 2: [navn, hor, etter, stavbilde, store], 3: [stavvalg, stavbilde, () => ordne(0, 4), hor, stavskriv], 4: [() => ordne(1, 3), stavskriv, lure, () => ordne(0, 5)], 5: [() => ordne(1, 4), () => ordne(2, 3), stavskriv, bokside, bokside, lure] }[n])();
  },
  rask: r => { const c = r.av(ABC); return { q: `«${BOKST[c]}»`, svar: c, feil: r.trekk(ABC.filter(x => x !== c), 3), sprak: "en" }; }
});

/* ---------- Korte ord ---------- */
const KORTORD = lagLyd(`🐱#c[a]t#katt#a#The [cat|cup|bed] is asleep on my bed.
🎩#h[a]t#hatt#a#Dad has a black [hat|hot|hit] on his head.
👜#b[a]g#veske#a#My books are in my [bag|big|bug].
🗺️#m[a]p#kart#a#Look at the [map|mop|mum] to find the way.
🚐#v[a]n#varebil#a#The baker drives a white [van|ten|vet].
🦇#b[a]t#flaggermus#a#A [bat|but|bed] flies at night.
🛏️#b[e]d#seng#e#I sleep in my [bed|bad|bid].
🐔#h[e]n#høne#e#The [hen|hat|hut] gives us eggs.
🖊️#p[e]n#penn#e#I write my name with a [pen|pan|pin].
🕸️#w[e]b#spindelvev#e#The spider sits in its [web|wig|wet].
🔟#t[e]n#ti#e#I have [ten|tan|tin] fingers.
🐷#p[i]g#gris#i#The pink [pig|pen|pot] likes mud.
6️⃣#s[i]x#seks#i#A bee has [six|sax|sun] legs.
🗑️#b[i]n#søppelbøtte#i#Put the paper in the [bin|bun|ben], please.
📌#p[i]n#knappenål#i#She sews with a needle and a [pin|pan|pen].
👄#l[i]p#leppe#i#Your top [lip|lap|leg] is under your nose.
🐶#d[o]g#hund#o#The [dog|dig|dug] says woof.
🦊#f[o]x#rev#o#A red [fox|fix|fog] lives in the forest.
📦#b[o]x#boks#o#The new shoes are in a [box|bug|fox].
🪵#l[o]g#tømmerstokk#o#We sit on a [log|leg|lid] by the fire.
🍲#p[o]t#gryte#o#The soup is in the big [pot|pet|pat].
☀️#s[u]n#sol#u#The [sun|sit|sip] is yellow and hot.
🚌#b[u]s#buss#u#We go to school by [bus|bes|bag].
☕#c[u]p#kopp#u#Grandma drinks tea from a [cup|cap|cat].
🐛#b[u]g#insekt#u#A little [bug|big|bed] sits on the leaf.
🥜#n[u]t#nøtt#u#The squirrel eats a [nut|net|not].
🐸#fr[o]g#frosk#o#The green [frog|flag|log] can jump very far.
🚩#fl[a]g#flagg#a#The Norwegian [flag|frog|fig] is red, white and blue.
🥁#dr[u]m#tromme#u#Bang, bang! He plays the [drum|dram|drop].
🥛#m[i]lk#melk#i#The calf drinks [milk|mud|mint] from the cow.
✋#h[a]nd#hånd#a#Hold my [hand|hen|end] when we cross the road.
💡#l[a]mp#lampe#a#It's dark. Turn on the [lamp|lump|limp].
🪺#n[e]st#rede#e#The bird has three eggs in its [nest|next|net].
⛺#t[e]nt#telt#e#We sleep in a [tent|ten|tin] in the forest.
🦆#d[u]ck#and#u#The [duck|dock|desk] swims on the lake.`);
const SMAA = R(`The fat [cat|dog] sat on a mat.#🐱#Den tykke katten satt på en matte.
A red [fox|bus] ran in the sun.#🦊#En rød rev løp i sola.
Ten [pigs|hens] sit in the mud.#🐷#Ti griser sitter i gjørma.
The [dog|cat] dug in the wet sand.#🐶#Hunden gravde i den våte sanden.
Mum has a big pot on the [bus|van].#🚌#Mamma har en stor gryte på bussen.
The [frog|duck] is on top of the log.#🐸#Frosken er oppå tømmerstokken.
The [duck|frog] has a hat and a drum.#🦆#Anda har en hatt og en tromme.
The [hen|pig] is in the box with an egg.#🐔#Høna er i boksen med et egg.
The [bat|bug] did not get in the net.#🦇#Flaggermusa kom ikke inn i nettet.
A [bug|bat] is on the rim of my cup.#🐛#Et insekt er på kanten av koppen min.`);
const RIM3 = "cat hat bat mat rat|bed red fed led|hen pen ten men|pig big wig dig|bin pin win tin|dog log fog frog|hot pot not dot|sun run fun bun|bug mug hug rug|cut nut hut but|cap map tap nap|sand hand land band|tent went sent bent|bell well shell tell".split("|").map(x => x.split(" "));
ferdighet({
  id: "e3-lydrett", fag: "engelsk", trinn: 3, kap: SB, navn: "Korte ord du kan lyde ut", ikon: "🐱", om: "Cat, bed, pig, dog og sun. Les og skriv dem.",
  forklar: () => [
    { t: "Mange korte engelske ord kan du *lyde ut*, akkurat som på norsk. Si lydene og trekk dem sammen: {en:p} – {en:i} – {en:g} blir {en:pig}!", f: F.brikker(["p", "i", "g"], { farger: ["bla", "rod", "bla"] }) },
    { t: "Men to vokaler lurer oss. Engelsk **a** høres ut nesten som norsk **æ**: {en:cat} sier vi «kætt».", f: kort([["🐱", ["c", ["a", "rod"], "t"]], "=", ["🗣️", ["k", ["æ", "rod"], "tt"]]]) },
    { t: "Og engelsk kort **u** høres ut nesten som norsk **a**: {en:bus} sier vi «bass».", f: kort([["🚌", ["b", ["u", "rod"], "s"]], "=", ["🗣️", ["b", ["a", "rod"], "ss"]]]) },
    { t: "Bytter du *én* bokstav, får du et helt nytt ord. Det er en fin måte å lære mange ord på.", f: kort([["🐱", [["c", "rod"], "at"]], "→", ["🎩", [["h", "rod"], "at"]], "→", ["🦇", [["b", "rod"], "at"]]]) },
    { t: "En vanlig feil er å skrive ordet slik det *høres* ut på norsk. Husk hvilken bokstav som lager lyden.", f: rett("bass", "bus", 40) }
  ],
  oppgave: (n, r) => lydOppg(KORTORD.filter((_, i) => n > 2 || i < 26), n, r, { alt: [..."aeiou"], gr: { a: "a som i cat", e: "e som i bed", i: "i som i pig", o: "o som i dog", u: "u som i sun" }, lik: { cat: "cut hat", cup: "cap cub", bat: "but bet", pen: "pan pin", bug: "bag big", hat: "hut hot", map: "mop mat", bed: "bad bid", pin: "pen pan", ten: "tin tan", pot: "pet put", nut: "not net", lamp: "lump limp", duck: "dock deck" }, p: .4, SE: R(`Trykk på ordene med a-lyden fra {en:cat}.#The [cat] sleeps on my [hat].#Katten sover på hatten min.
Trykk på ordene med a-lyden fra {en:cat}.#[Dad] put the [map] in his [bag].#Pappa la kartet i veska si.
Trykk på ordene med u-lyden fra {en:sun}.#The [duck] sits in the [sun].#Anda sitter i sola.
Trykk på ordene med u-lyden fra {en:sun}.#A [bug] fell into my [cup].#Et insekt falt ned i koppen min.
Trykk på ordene med o-lyden fra {en:dog}.#The [fox] sleeps in a [box].#Reven sover i en boks.
Trykk på ordene med o-lyden fra {en:dog}.#The [pot] is [hot].#Gryta er varm.
Trykk på ordene med i-lyden fra {en:pig}.#The [big] [pig] has a [wig].#Den store grisen har en parykk.
Trykk på ordene med i-lyden fra {en:pig}.#The [big] [pig] wants [milk].#Den store grisen vil ha melk.
Trykk på ordene med e-lyden fra {en:bed}.#The [hen] has a [red] [pen].#Høna har en rød penn.
Trykk på ordene med e-lyden fra {en:bed}.#[Ten] birds sat on the [tent].#Ti fugler satt på teltet.`), egne: {
    1: [r => { const f = r.av(RIM3), o = f[0], s = r.av(f.slice(1)), an = r.trekk(RIM3.filter(x => x !== f), 3).map(x => r.av(x)); return { type: "valg", sp: `Hvilket ord rimer på ${en(o)}?`, svar: s, feil: an, sprak: "en", hint: "Ord som rimer, slutter med samme lyd.", losning: `${en(o)} og ${en(s)} slutter begge på **${rimdel(o)}**.` }; }],
    2: [r => { const f = r.av(RIM3), g = r.av(RIM3.filter(x => x !== f)); const a = r.trekk(f, 3), b = r.trekk(g, 3); return { type: "sorter", sp: "Hvilke ord rimer? Legg dem sammen.", kurver: [`rimer på ${a[0]}`, `rimer på ${b[0]}`], ting: [...a.slice(1).map(x => [x, 0]), ...b.slice(1).map(x => [x, 1])], sprak: "en", hint: "Si ordene høyt og lytt til slutten.", losning: `${og(a.map(en))} rimer. ${og(b.map(en))} rimer.` }; }],
    3: [r => { const x = r.av(SMAA), f = r.trekk(SMAA.filter(y => y !== x), 3); return { type: "valg", sp: `Les setningen. Hvilket bilde passer?\n${en(hel(x[0]))}`, svar: { f: em(x[1]) }, feil: f.map(y => ({ f: em(y[1]) })), hint: "Lyd ut ordene ett og ett.", losning: `Setningen betyr: «${x[2]}»` }; }],
    4: [r => { const x = r.av(SMAA), h = hel(x[0]), b = h.split(" "); return { type: "bygg", sp: `Bygg setningen: «${x[2]}»`, svar: b, skille: " ", sprak: "en", hint: `Den begynner med ${en(b[0] + " " + b[1])}.`, losning: `${en(h)} betyr «${x[2]}»` }; },
        r => { const [a, b, na, nb] = r.av([["pin", "pen", "knappenål", "penn"], ["hat", "hot", "hatt", "varm"], ["bug", "bag", "insekt", "veske"], ["bad", "bed", "dårlig", "seng"], ["ran", "run", "løp (i går)", "løpe"], ["dog", "dig", "hund", "grave"], ["fan", "fun", "vifte", "gøy"], ["big", "bug", "stor", "insekt"], ["nut", "net", "nøtt", "nett"], ["sit", "sat", "sitte", "satt"], ["pot", "pet", "gryte", "kjæledyr"]]), d = [...a].findIndex((c, i) => c !== b[i]); return { type: "tekst", sp: `${en(a)} betyr «${na}». Bytt ut én bokstav, så ordet betyr «${nb}».`, svar: b, sprak: "en", hint: `Bytt vokalen **${a[d]}**.`, losning: `Bytt **${a[d]}** med **${b[d]}**: ${en(a)} blir ${en(b)}.` }; }],
    5: [r => { const l = r.av(RIM3), s = l[0]; return { type: "flervalg", sp: `Finn alle ordene som rimer på ${en(s)}.`, riktige: l.slice(1), feil: r.trekk(RIM3.filter(x => x !== l), 3).map(x => r.av(x)), sprak: "en", hint: "Ord som rimer, slutter med samme lyd.", losning: `${og(l.map(en))} slutter alle på **${rimdel(s)}**.` }; },
        r => { const x = r.av(SMAA), h = hel(x[0]), b = h.replace(/\.$/, "").split(" "), k = b.map((o, i) => i).filter(i => KORTORD.some(w => w.o === b[i] || w.o + "s" === b[i])); return { type: "fyll", sp: `Skriv ordene som mangler: «${x[2]}»`, tekst: b.map((o, i) => k.includes(i) ? `[${o}]` : o).join(" ") + ".", sprak: "en", hint: `Ordene begynner på ${og(k.map(i => "**" + b[i][0] + "**"))}.`, losning: `${en(h)}` }; }]
  } })
});

/* ---------- sh, ch og th ---------- */
const SHCH = lagLyd(`🚢#[sh]ip#skip#sh#The [ship|chip|thip] sails across the sea.
🐟#fi[sh]#fisk#sh#A [fish|chip|bath] lives in water.
👟#[sh]oe#sko#sh#I can't find my left [shoe|chew|three].
🐑#[sh]eep#sau#sh#We get wool from a [sheep|cheap|tooth].
🐚#[sh]ell#skjell#sh#She found a white [shell|bench|thumb] on the beach.
🦈#[sh]ark#hai#sh#A [shark|chair|bath] has very sharp teeth.
👕#[sh]irt#skjorte#sh#Dad wears a white [shirt|chart|third] to work.
🚿#[sh]ower#dusj#sh#I take a [shower|chimney|thunder] after football.
🛍️#[sh]op#butikk#sh#We buy milk in the [shop|chop|moth].
🖌️#bru[sh]#pensel#sh#Paint the wall with a big [brush|branch|bath].
🪑#[ch]air#stol#ch#Sit down on this [chair|share|three].
🧀#[ch]eese#ost#ch#I like [cheese|shoes|teeth] on my bread.
🐔#[ch]icken#kylling#ch#The [chicken|ship|tooth] eats corn in the yard.
🍒#[ch]erry#kirsebær#ch#I ate a sweet red [cherry|shelf|thumb].
⛪#[ch]ur[ch]#kirke#ch#The bells ring in the old [church|shirt|moth].
🍟#[ch]ips#pommes frites#ch#We had fish and [chips|ships|maths] for dinner.
🧒#[ch]ild#barn#ch#The [child|shield|path] is six years old.
🏖️#bea[ch]#strand#ch#We build a sandcastle on the [beach|brush|bath].
👩‍🏫#tea[ch]er#lærer#ch#Our [teacher|washer|feather] helps us read.
🥪#sandwi[ch]#smørbrød#ch#I have a cheese [sandwich|splash|moth] in my lunch box.
3️⃣#[th]ree#tre (3)#th#One, two, [three|tree|cheese]!
👍#[th]umb#tommel#th#You have four fingers and one [thumb|chum|shell].
🛁#ba[th]#badekar#th#The baby plays with a duck in the [bath|bench|bush].
👄#mou[th]#munn#th#Open your [mouth|much|mush], says the dentist.
🦷#too[th]#tann#th#My brother has lost a [tooth|torch|shoe].
🦋#mo[th]#møll#th#A [moth|match|mash] flies to the lamp at night.
🧮#ma[th]s#matematikk#th#We count and add in [maths|match|shells].
🤔#[th]ink#tenke#th#Be quiet, please. I have to [think|chin|shine].
🙏#[th]ank#takke#th#I want to [thank|shake|check] you for your help.
🥖#[th]in#tynn#th#The old dog is very [thin|chin|shin].`);
const SHSE = R(`sh#The [shark] has a [shiny] [shell].#Haien har et blankt skjell.
sh#[She] [washed] the [dishes].#Hun vasket opp.
sh#A [sheep] went into the [shop].#En sau gikk inn i butikken.
sh#The [fish] swims under the [ship].#Fisken svømmer under skipet.
ch#The [children] eat [cheese] on the [beach].#Barna spiser ost på stranda.
ch#My [teacher] sits on a [chair].#Læreren min sitter på en stol.
ch#The [chicken] ate my [lunch].#Kyllingen spiste lunsjen min.
ch#We had [chips] at the [beach].#Vi spiste pommes frites på stranda.
th#I [think] he has [three] cats.#Jeg tror han har tre katter.
th#Open your [mouth] and show me your [teeth].#Gap opp og vis meg tennene dine.
th#A [moth] sat on my [thumb].#En møll satt på tommelen min.
th#We have [maths] on [Thursday].#Vi har matte på torsdag.`);
ferdighet({
  id: "e3-sh-ch-th", fag: "engelsk", trinn: 3, kap: SB, navn: "Sh, ch og th", ikon: "sh", om: "To bokstaver, én lyd: ship, chips og three.",
  forklar: () => [
    { t: "Noen ganger lager *to bokstaver* én lyd sammen. **sh** er lyden du lager når noen skal være stille: «sjjj!»", f: kort([["🚢", [["sh", "rod"], "ip"]], ["🐟", ["fi", ["sh", "rod"]]], ["👟", [["sh", "rod"], "oe"]]]) },
    { t: "**ch** er som et lite tog: «tsj, tsj, tsj». Du kjenner lyden fra {en:chips}.", f: kort([["🪑", [["ch", "bla"], "air"]], ["🧀", [["ch", "bla"], "eese"]], ["🏖️", ["bea", ["ch", "bla"]]]]) },
    { t: "**th** har vi ikke på norsk. Legg tungespissen mellom tennene og blås: {en:three}, {en:think}, {en:bath}.", f: kort([["3️⃣", [["th", "gronn"], "ree"]], ["👍", [["th", "gronn"], "umb"]], ["🛁", ["ba", ["th", "gronn"]]]]) },
    { t: "Lyden er viktig, for den kan gi et helt annet ord. {en:Ship} er et skip, men {en:chip} er en potetbit!", f: kort([["🚢", [["sh", "rod"], "ip"]], "≠", ["🍟", [["ch", "bla"], "ip"]]]) },
    { t: "En vanlig feil er å si «tri» når man mener tre. Da sier man {en:tree}, og det er noe helt annet!", f: kort([["3️⃣", [["th", "gronn"], "ree"]], "≠", ["🌳", [["t", "rod"], "ree"]]]) }
  ],
  oppgave: (n, r) => lydOppg(SHCH.filter((_, i) => n > 1 || SHCH[i].o.length < 6), n, r, { alt: ["sh", "ch", "th"], gr: { sh: "**sh** som i ship", ch: "**ch** som i chips", th: "**th** som i three" }, lik: { ship: "chip sheep", three: "tree free", sheep: "cheap ship", chair: "share hair", thin: "tin chin", think: "sink pink", thank: "tank sank", moth: "moss match", mouth: "mouse south", tooth: "two shoe", shoe: "chew two", chips: "ships tips", bath: "bash bat", shop: "chop top", cheese: "sheets trees" }, SE: SHSE, p: .25, egne: {
    2: [r => { const [a, b, na, nb] = r.av([["ship", "chip", "skip", "potetbit"], ["three", "tree", "tre (3)", "et tre"], ["thin", "chin", "tynn", "hake"], ["sheep", "cheap", "sau", "billig"], ["shoes", "choose", "sko", "velge"], ["wash", "watch", "vaske", "klokke"], ["think", "sink", "tenke", "synke"], ["mouth", "mouse", "munn", "mus"]]), k = r.sjanse(.5), [x, nx, f] = k ? [a, na, b] : [b, nb, a]; return { type: "valg", sp: `To ord som ligner. Hvilket betyr **${nx}**?`, svar: x, feil: [f], sprak: "en", hint: "Si ordene høyt. Hører du forskjellen i begynnelsen eller slutten?", losning: `${en(x)} betyr **${nx}**. ${en(f)} betyr **${k ? nb : na}**.` }; }],
    3: [r => { const l = r.trekk(R(`🌳#A tree in the park.
3️⃣#The number three.
🚢#A big ship.
🐑#A white sheep.
🍟#A bag of chips.
👟#A shoe.
🧀#Some cheese.
🦷#A tooth.
🛁#A bath.
🪑#A chair.
👍#A thumb.
🏖️#A sunny beach.`), 4); return { type: "par", sp: "Les, og finn riktig bilde.", par: l.map(x => [x[1], { f: em(x[0]) }]), sprak: "en", hint: "Se nøye på bokstavene **sh**, **ch** og **th**.", losning: "Les ordene høyt: " + l.map(x => en(x[1])).join(" ") }; }],
    5: [r => { const x = r.av(R(`I [think|sink|shink] that [sheep|cheep|theep] are cute.#Jeg synes at sauer er søte.
The [children|shildren|thildren] eat [fish|fich|fith] for lunch.#Barna spiser fisk til lunsj.
My [teacher|teasher|teather] has [three|shree|chree] cats.#Læreren min har tre katter.
Wash your [teeth|teesh|teech] after [lunch|lunsh|lunth].#Puss tennene etter lunsj.
There is a [moth|mosh|moch] on the [chair|shair|thair].#Det er en møll på stolen.
She has a [shell|chell|thell] from the [beach|beash|beath].#Hun har et skjell fra stranda.
The [shop|chop|thop] sells [cheese|sheese|theese].#Butikken selger ost.
Brush your hair in the [bathroom|bashroom|bachroom], not in the [kitchen|kitshen|kitthen].#Gre håret på badet, ikke på kjøkkenet.`.replace("Wash your", "Brush your"))); return { type: "fyll", sp: `Velg riktig skrivemåte: «${x[1]}»`, tekst: x[0], sprak: "en", hint: "Si hvert ord høyt. Hører du «sj», «tsj» eller tunga mellom tennene?", losning: en(hel(x[0])) }; }, r => { const [t, c, k, no] = r.av([["She sells seashells on the seashore.", "sh", 3, "Hun selger skjell ved sjøkanten."], ["Three thin thieves think.", "th", 4, "Tre tynne tyver tenker."], ["Charlie chews cherries and cheese.", "ch", 4, "Charlie tygger kirsebær og ost."], ["Shy Sheila shares her shoes.", "sh", 4, "Sjenerte Sheila deler skoene sine."], ["The three brothers thank their mother.", "th", 6, "De tre brødrene takker moren sin."], ["A cheap chair chops cheese.", "ch", 4, "En billig stol hakker ost."]]), tel = t.toLowerCase().split(c).length - 1; return { type: "tall", sp: `Tungekrøll! Les den høyt tre ganger. Hvor mange ganger står **${c}** i den?\n${en(t)}`, svar: tel, hint: "Se på ett ord om gangen.", losning: `Det er ${tel} i ${en(t)} Det betyr: «${no}»` }; }]
  } })
});

/* ---------- ee og oo ---------- */
const EEOO = lagLyd(`🐝#b[ee]#bie#ee#A [bee|tree|moon] makes honey.
🌳#tr[ee]#tre (i skogen)#ee#There is an apple [tree|bee|spoon] in the garden.
🐑#sh[ee]p#sau#ee#The [sheep|tooth|wheel] eats grass and says baa.
🦶#f[ee]t#føtter#ee#I have ten toes on my [feet|teeth|tree].
🟢#gr[ee]n#grønn#ee#Grass is [green|queen|sleep].
3️⃣#thr[ee]#tre (3)#ee#Two and one is [three|green|feet].
😴#sl[ee]p#sove#ee#Good night! It's time to [sleep|sheep|sweet].
👀#s[ee]#se#ee#I can [see|bee|feet] the sea from my window.
👑#qu[ee]n#dronning#ee#The [queen|green|wheel] has a gold crown.
🧀#ch[ee]se#ost#ee#Mice like [cheese|teeth|trees].
🦷#t[ee]th#tenner#ee#I brush my [teeth|feet|sheep] every night.
🛞#wh[ee]l#hjul#ee#A bike has two of them: [wheels|weeks|queens].
🗓️#w[ee]k#uke#ee#There are seven days in a [week|wheel|sheep].
🍬#sw[ee]t#søt#ee#Honey is very [sweet|sheep|feet].
🌙#m[oo]n#måne#lang#The [moon|spoon|school] shines at night.
🥄#sp[oo]n#skje#lang#I eat soup with a [spoon|moon|roof].
🏫#sch[oo]l#skole#lang#We learn to read at [school|moon|tooth].
🦁#z[oo]#dyrehage#lang#We saw lions at the [zoo|boot|spoon].
👢#b[oo]t#støvel#lang#There is water in my left [boot|moon|pool].
🎈#ball[oo]n#ballong#lang#The red [balloon|school|broom] flew up into the sky.
🏊#p[oo]l#svømmebasseng#lang#We swim in the [pool|roof|spoon].
🦷#t[oo]th#tann#lang#My baby sister has only one [tooth|room|zoo].
🧹#br[oo]m#feiekost#lang#Sweep the floor with a [broom|school|boot].
🍽️#f[oo]d#mat#lang#I'm hungry. Is there any [food|moon|zoo]?
📖#b[oo]k#bok#kort#I read a [book|foot|hook] in bed.
🦶#f[oo]t#fot#kort#I kicked the ball with my left [foot|book|cook].
👨‍🍳#c[oo]k#kokk#kort#The [cook|look|foot] works in a big kitchen.
👍#g[oo]d#god#kort#This cake is very [good|foot|book]!
🔍#l[oo]k#se på#kort#[Look|Cook|Good]! There's a deer in the garden!
🪵#w[oo]d#treverk#kort#The table is made of [wood|food|foot].`);
const EESE = R(`ee#The [queen] can [see] a [sheep].#Dronninga kan se en sau.
ee#[Three] [bees] [sleep] in the [tree].#Tre bier sover i treet.
ee#I brush my [teeth] for [three] minutes.#Jeg pusser tennene i tre minutter.
ee#My [feet] are [green].#Føttene mine er grønne.
lang#The [moon] is over the [school].#Månen er over skolen.
lang#There is a [balloon] in the [pool].#Det er en ballong i bassenget.
lang#The [broom] is in my [room].#Feiekosten er på rommet mitt.
lang#I eat my [food] with a [spoon].#Jeg spiser maten min med skje.
kort#[Look] at my [foot].#Se på foten min.
kort#This is a [good] [book].#Dette er en god bok.
kort#The [cook] has a [wooden] spoon.#Kokken har en skje av tre.`);
ferdighet({
  id: "e3-ee-oo", fag: "engelsk", trinn: 3, kap: SB, navn: "Dobbel e og dobbel o", ikon: "oo", om: "Bee, tree, moon og book.",
  forklar: () => [
    { t: "Ser du **ee** i et engelsk ord, skal du si en lang norsk **i**. {en:Bee} høres ut som «bii», og {en:tree} som «trii».", f: kort([["🐝", ["b", ["ee", "rod"]]], ["🌳", ["tr", ["ee", "rod"]]], ["🟢", ["gr", ["ee", "rod"], "n"]]]) },
    { t: "Ser du **oo**, skal du nesten alltid si en norsk **o**, som i «sol». I {en:moon} er lyden *lang*.", f: kort([["🌙", ["m", ["oo", "bla"], "n"]], ["🥄", ["sp", ["oo", "bla"], "n"]], ["🏫", ["sch", ["oo", "bla"], "l"]]]) },
    { t: "I noen få ord er **oo** *kort*. Dem må du bare lære: {en:book}, {en:foot}, {en:good}, {en:look}, {en:cook}.", f: kort([["📖", ["b", ["oo", "gronn"], "k"]], ["🦶", ["f", ["oo", "gronn"], "t"]], ["👍", ["g", ["oo", "gronn"], "d"]]]) },
    { t: "Kult! I noen få ord bytter **oo** til **ee** når det blir flere: én {en:foot}, to {en:feet}. Én {en:tooth}, mange {en:teeth}.", f: kort([["🦶", ["f", ["oo", "bla"], "t"]], "→", ["🦶🦶", ["f", ["ee", "rod"], "t"]]]) },
    { t: "En vanlig feil er å skrive **i** fordi du hører «i». Men {en:ship} er et skip. Sauen heter {en:sheep}.", f: kort([["🐑", ["sh", ["ee", "rod"], "p"]], "≠", ["🚢", ["sh", ["i", "bla"], "p"]]]) }
  ],
  oppgave: (n, r) => lydOppg(EEOO, n, r, { alt: ["ee", "oo", "ea", "ou"], gal: x => [x.m.replace(/\[ee\]/, "i").replace(/\[oo\]/, "u").replace(/[[\]]/g, "")].filter(y => !/^(shi|shu)$/.test(y)), gr: { ee: "**ee** som i tree", lang: "lang **oo** som i moon", kort: "kort **oo** som i book" }, lik: { sheep: "ship cheap", feet: "fit foot", tooth: "teeth two", teeth: "tooth three", foot: "feet food", food: "foot good", look: "luck book", pool: "pull school", sleep: "slip sheep", week: "wheel weak".replace(" weak", " wood"), see: "bee zoo", moon: "man spoon" }, SE: EESE, p: .22, egne: {
    3: [r => { const [a, b, na, nb] = r.av([["foot", "feet", "en fot", "to føtter"], ["tooth", "teeth", "en tann", "to tenner"], ["sheep", "ship", "en sau", "et skip"], ["bee", "tree", "en bie", "et tre"], ["moon", "spoon", "en måne", "ei skje"], ["food", "foot", "mat", "en fot"], ["green", "queen", "grønn", "ei dronning"], ["pool", "school", "et basseng", "en skole"]]), k = r.sjanse(.5), [x, nx, y, ny] = k ? [a, na, b, nb] : [b, nb, a, na]; return { type: "valg", sp: `Hvilket ord betyr **${nx}**?`, svar: x, feil: [y], sprak: "en", hint: "Se nøye på bokstavene i midten.", losning: `${en(x)} betyr **${nx}**, og ${en(y)} betyr **${ny}**.` }; }],
    4: [r => { const l = r.trekk(R("bee#tree\nmoon#spoon\nbook#cook\nsheep#sleep\ngreen#queen\nfeet#sweet\npool#school\nboot#root\nroom#broom\nwood#good\nweek#seek"), 4); return { type: "par", sp: "Finn ordene som rimer.", par: l, sprak: "en", hint: "Si ordene høyt og lytt til slutten.", losning: l.map(x => `${en(x[0])} – ${en(x[1])}`).join(", ") + "." }; }],
    5: [r => { const x = r.av(R(`The [queen|quin|quoon] has a sweet [tooth|teeth|tuth].#Dronninga er glad i søtsaker (har en «søt tann»).
Three [bees|bes|boos] sleep in a [boot|beet|but].#Tre bier sover i en støvel.
Look! The [moon|mun|meen] is over the [trees|tris|troos].#Se! Månen er over trærne.
There are [green|grin|groon] sheep at the [zoo|zee|zu].#Det er grønne sauer i dyrehagen.
I have two left [feet|foots|fits] and one good [book|beek|buk].#Jeg har to venstreføtter og én god bok.
We eat [cheese|chis|choose] with a [spoon|speen|spun].#Vi spiser ost med skje.
Every [week|wik|wook] we go to the [pool|peel|pul].#Hver uke går vi i svømmebassenget.`)); return { type: "fyll", sp: `Velg riktig skrivemåte: «${x[1]}»`, tekst: x[0], sprak: "en", hint: "**ee** høres ut som norsk «i». **oo** høres ut som «o» i «sol».", losning: en(hel(x[0])) }; }]
  } })
});
/* ============================================================
   ORD RUNDT DEG
   ============================================================ */
/* ---------- Familien ---------- */
const FAM = lagTema(`👩#mother/mum/mom#mor#k#My [mother|uncle|son] is a doctor, and she works at night.#Moren min er lege, og hun jobber om natta.#She is a woman, and you are her child.
👨#father/dad#far#m#My [father|aunt|sister] has a beard, and he sings in the shower.#Faren min har skjegg, og han synger i dusjen.#He is a man, and you are his child.
#sister#søster#k#My [sister|brother|father] is six, and she has red hair.#Søsteren min er seks, og hun har rødt hår.#She is a girl. She has the same parents as you.
#brother#bror#m#My [brother|sister|aunt] is ten, and he plays the drums.#Broren min er ti, og han spiller trommer.#He is a boy. He has the same parents as you.
👵#grandmother/grandma/granny#bestemor#k#My [grandmother|grandfather|baby] is eighty years old, and she loves dancing.#Bestemoren min er åtti år gammel, og hun elsker å danse.#She is your mother's mother or your father's mother.
👴#grandfather/grandpa/granddad/grandad#bestefar#m#My [grandfather|grandmother|daughter] tells funny stories about when he was a boy.#Bestefaren min forteller morsomme historier om da han var gutt.#He is your mother's father or your father's father.
#aunt/auntie#tante#k#My [aunt|uncle|cousin] Maria is my mum's sister.#Tanta mi Maria er søsteren til mamma.#She is your mum's sister or your dad's sister.
#uncle#onkel#m#My [uncle|aunt|son] Ali is my dad's brother.#Onkelen min Ali er broren til pappa.#He is your mum's brother or your dad's brother.
#cousin#fetter eller kusine#b#Leo is my [cousin|parent|uncle]. His mum is my aunt.#Leo er fetteren min. Moren hans er tanta mi.#This is your aunt's child or your uncle's child.
👶#baby#baby#b#The [baby|grandmother|uncle] is only three months old.#Babyen er bare tre måneder gammel.#This person is very small and cannot walk or talk yet.
#parents#foreldre##My [parents|children|babies] are at work, and I am at school.#Foreldrene mine er på jobb, og jeg er på skolen.#These are the two people who take care of you: for example your mum and dad.
🧒#child#barn#b#The [child|father|aunt] is five years old and starts school tomorrow.#Barnet er fem år gammelt og begynner på skolen i morgen.#This is a person who is not grown up.
#son#sønn#m#Mr Hill has one [son|daughter|mother]. His name is Jack.#Herr Hill har én sønn. Han heter Jack.#He is a boy, and he is his parents' child.
#daughter#datter#k#Mrs Khan has one [daughter|son|father]. Her name is Zara.#Fru Khan har én datter. Hun heter Zara.#She is a girl, and she is her parents' child.
👯#twins#tvillinger#b#Ida and Mia are [twins|parents|uncles]. They have the same birthday.#Ida og Mia er tvillinger. De har samme bursdag.#They are two children with the same mother and the same birthday.
🧑‍🤝‍🧑#friend#venn#b#Amir is my best [friend|family|parents]. We play together every day.#Amir er bestevennen min. Vi leker sammen hver dag.#You like this person and you play together, but you are not family.
#neighbour/neighbor#nabo#b#Our [neighbour|baby|twins] lives in the yellow house next door.#Naboen vår bor i det gule huset ved siden av.#This person lives in the house next to yours.
👨‍👩‍👧#family#familie##There are five people in my [family|father|friend].#Det er fem personer i familien min.#This is all of you together: parents, children, grandparents, aunts and uncles.
👦#boy#gutt#m#The [boy|girl|mother] wants to find his red cap.#Gutten vil finne den røde capsen sin.#
👧#girl#jente#k#The [girl|boy|father] is playing with her toy robot.#Jenta leker med leketøysroboten sin.#
#stepbrother#stebror#m#My mum is married to Oscar's dad, so Oscar is my [stepbrother|grandfather|aunt].#Mamma er gift med Oscars pappa, så Oscar er stebroren min.#He is the son of your mum's or your dad's new partner.`);
// Et slektstre med navn. Alle spørsmålene leses av treet.
function slekt(r) {
  const J = "Emma Mia Ella Nora Zara Lily Ivy Maja Hanna Sofia Aisha Rose Kate Lucy Amy".split(" "), G = "Leo Tom Ben Sam Oscar Jack Kofi Noah Amir Oliver Adam Finn Max Theo Yusuf".split(" "), j = r.bland(J), g = r.bland(G);
  const N = { bm: j[0], bf: g[0], mor: j[1], far: g[1], onk: r.sjanse(.5) ? [g[2], "uncle", "onkel"] : [j[5], "aunt", "tante"], s: j[2], b: g[3], k: r.sjanse(.5) ? j[3] : g[4], hoved: null };
  const boks = (x, y, t, f, d) => A.inn(`<rect x="${x - 38}" y="${y}" width="76" height="34" rx="10" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="2.5"/><text x="${x}" y="${y + 23}" font-size="17" font-weight="800" text-anchor="middle" fill="${f === "gul" ? "#1d1a2f" : "#fff"}">${t}</text>`, d);
  const fig = d => F.svg(360, 196, [[100, 40, 180, 40], [140, 40, 140, 70], [140, 70, 290, 70], [290, 70, 290, 82], [140, 70, 140, 82], [60, 100, 140, 100], [100, 100, 100, 132], [55, 132, 145, 132], [55, 132, 55, 146], [145, 132, 145, 146], [290, 116, 290, 146]].map(q => F.linje(...q, { b: 2.5 })).join("") + boks(100, 22, N.bm, "lilla", d * 0) + boks(180, 22, N.bf, "lilla", d * .3) + boks(60, 82, N.far, "bla", d * .6) + boks(140, 82, N.mor, "rosa", d * .9) + boks(290, 82, N.onk[0], "gronn", d * 1.2) + boks(55, 146, N.s, "oransje", d * 1.5) + boks(145, 146, N.b, "oransje", d * 1.8) + boks(290, 146, N.k, "turkis", d * 2.1), { alt: "Et slektstre med tre rader", maks: 460 });
  // [hvem, hvem sin, slektskap på engelsk, norsk, forklaring]
  const l = [[N.mor, N.s, "mother", "mor"], [N.far, N.b, "father", "far"], [N.s, N.b, "sister", "søster"], [N.b, N.s, "brother", "bror"], [N.bm, N.s, "grandmother", "bestemor"], [N.bf, N.b, "grandfather", "bestefar"], [N.onk[0], N.s, N.onk[1], N.onk[2]], [N.onk[0], N.b, N.onk[1], N.onk[2]], [N.k, N.b, "cousin", "søskenbarn"], [N.k, N.s, "cousin", "søskenbarn"], [N.s, N.mor, "daughter", "datter"], [N.b, N.far, "son", "sønn"]];
  return { fig, l, N };
}
const SLEKTORD = ["mother", "father", "sister", "brother", "grandmother", "grandfather", "uncle", "aunt", "cousin", "son", "daughter"], gen = s => s + "'s";
const slektOppg = k => r => { const T1 = slekt(r), f = T1.fig(0), x = r.av(k < 3 ? T1.l.slice(0, 8) : T1.l); if (k === 1 || r.sjanse(.4)) return { type: "valg", sp: `Se på familien. Hvem er ${en(gen(x[1]) + " " + x[2])}?`, fig: f, svar: x[0], feil: r.trekk([T1.N.bm, T1.N.bf, T1.N.mor, T1.N.far, T1.N.s, T1.N.b, T1.N.k, T1.N.onk[0]].filter(q => q !== x[0] && q !== x[1]), 3), sprak: "en", hint: `${en(x[2])} betyr «${x[3]}». Foreldrene står over barna.`, losning: `${en(`${x[0]} is ${gen(x[1])} ${x[2]}.`)} (${x[3]})` }; const vv = SLEKTORD.filter(o => o !== x[2]); return k < 4 ? { type: "fyll", sp: "Se på familien. Hva passer?", fig: f, tekst: `${x[0]} is ${gen(x[1])} [${[x[2], ...r.trekk(vv, 2)].join("|")}].`, sprak: "en", hint: `Finn ${x[0]} og ${x[1]} på tegningen. Hvem står øverst?`, losning: `${en(`${x[0]} is ${gen(x[1])} ${x[2]}.`)} ${stor1(x[3])} heter ${en(x[2])}.` } : { type: "fyll", sp: "Se på familien. Skriv ordet som mangler.", fig: f, tekst: `${x[0]} is ${gen(x[1])} [${x[2]}].`, sprak: "en", hint: `På norsk er det «${x[3]}». Ordet begynner på **${x[2][0]}**.`, losning: `${en(`${x[0]} is ${gen(x[1])} ${x[2]}.`)}` }; };
ferdighet({
  id: "e3-familie", fag: "engelsk", trinn: 3, kap: SC, navn: "Familien min", ikon: "👪", om: "Mother, brother, aunt og cousin. Hvem er hvem?",
  forklar: () => [
    { t: "Mange familieord ligner på norsk: {en:mother} er mor, {en:father} er far, {en:sister} er søster, og {en:brother} er bror.", f: F.tabell([["Engelsk", "Norsk"], [en("mother"), "mor"], [en("father"), "far"], [en("sister"), "søster"], [en("brother"), "bror"]]) },
    { t: "«Beste-» på norsk blir {en:grand} på engelsk: {en:grandmother} og {en:grandfather}. Hjemme sier mange {en:Grandma} og {en:Grandpa}.", f: kort([["👵", [["grand", "rod"], "mother"]], ["👴", [["grand", "rod"], "father"]]]) },
    { t: "Her er et slektstre. De eldste står øverst, og barna står nederst.", f: slekt(tilfeldig(12)).fig(1) },
    { t: "{en:'s} viser hvem noen hører til: {en:Mia's brother} betyr «broren til Mia».", f: setn(["Mia", ["'s", "rod"], " brother = broren til Mia"], 24) },
    { t: "Engelsk er enklere enn norsk her: Både *fetter* og *kusine* heter {en:cousin}. Tante heter {en:aunt}, og onkel heter {en:uncle}.", f: kort([["👧", ["cousin"]], ["👦", ["cousin"]]]) },
    { t: "Familier er forskjellige! Noen har to mødre, to hjem, steforeldre eller bor med besteforeldrene. {en:This is my family} passer for alle.", f: kort([["👩‍👩‍👦", [""]], ["👨‍👧", [""]], ["👨‍👩‍👧‍👦", [""]], ["👵👦", [""]]]) }
  ],
  oppgave: (n, r) => ordOppg(FAM, n, r, { gr: { k: "Bare jenter og kvinner", m: "Bare gutter og menn", b: "Både gutter og jenter" }, skjul: "b", unna: ["mother grandmother family girl aunt parents", "father grandfather family boy uncle parents stepbrother brother", "child baby son daughter girl boy cousin twins", "friend neighbour", "sister brother cousin stepbrother", "sister girl daughter twins aunt", "brother boy son twins stepbrother uncle"], p: .45, egne: { 1: [slektOppg(1)], 2: [slektOppg(2)], 3: [slektOppg(3)], 4: [slektOppg(4)], 5: [slektOppg(5), r => { const T1 = slekt(r), N = T1.N, [a, b, c, no] = r.av([["mother", "mother", "grandmother", "bestemor"], ["father", "father", "grandfather", "bestefar"], ["mother", "sister", "aunt", "tante"], ["father", "brother", "uncle", "onkel"], ["aunt", "son", "cousin", "søskenbarn"], ["uncle", "daughter", "cousin", "søskenbarn"], ["mother", "father", "grandfather", "bestefar"], ["father", "mother", "grandmother", "bestemor"], ["father", "sister", "aunt", "tante"], ["mother", "brother", "uncle", "onkel"]]); return { type: "tekst", sp: `Hvem er det? Skriv ett engelsk ord.\n${en(`My ${a}'s ${b} is my …`)}`, svar: { grandmother: ["grandmother", "grandma", "granny", "gran", "nan", "nana"], grandfather: ["grandfather", "grandpa", "granddad", "grandad"], aunt: ["aunt", "auntie", "aunty"], uncle: ["uncle"], cousin: ["cousin"] }[c], sprak: "en", hint: `Tenk på norsk først: ${{ mother: "moren til", father: "faren til", sister: "søsteren til", brother: "broren til", son: "sønnen til", daughter: "datteren til" }[b]} ${{ mother: "mor", father: "far", aunt: "tante", uncle: "onkel" }[a]}.`, losning: `Det er ${no}, og det heter ${en(c)}.` }; }] } }),
  rask: ordRask(FAM)
});

/* ---------- Skolen ---------- */
const SKOLE = lagTema(`📖#book#bok#t#Open your [book|chair|ruler] on page ten.#Åpne boka på side ti.#It has many pages, and you read it.
✏️#pencil#blyant#t#I draw with my [pencil|desk|clock].#Jeg tegner med blyanten min.#You write and draw with it. You can rub it out.
🖊️#pen#penn#t#Please write your name with a blue [pen|chair|bag].#Skriv navnet ditt med en blå penn.#You write with it. It has ink inside.
📏#ruler#linjal#t#You need a [ruler|bell|book] to draw a straight line.#Du trenger en linjal for å tegne en rett strek.#It is long and flat, and it shows centimetres.
✂️#scissors#saks#t#Cut the paper with the [scissors|pencils|chairs].#Klipp papiret med saksa.#You use them to cut paper.
🎒#school_bag#skolesekk##My lunch box is in my [school bag|pencil|clock].#Matboksen min er i skolesekken.#You wear it on your back and carry your books in it.
#rubber/eraser#viskelær#t#I made a mistake. Can I borrow your [rubber|ruler|desk]?#Jeg skrev feil. Kan jeg få låne viskelæret ditt?#You use it when you write something wrong with a pencil.
#glue#lim#t#We need [glue|a ruler|chalk] to stick the pictures on the paper.#Vi trenger lim for å feste bildene på papiret.#It is sticky. You use it to put two pieces of paper together.
🪑#chair#stol#r#Sit down on your [chair|book|bell], please.#Sett deg på stolen din.#It has four legs and a back, and you sit on it.
#desk#pult#r#There are two books on my [desk|bell|rubber].#Det ligger to bøker på pulten min.#You sit at it when you work at school.
🕐#clock#klokke##Look at the [clock|glue|desk]! It's time for lunch.#Se på klokka! Det er tid for lunsj.#It hangs on the wall and shows the time.
🚪#door#dør#r#Close the [door|pen|book], please. It's cold.#Lukk døra. Det er kaldt.#You open it when you want to go into the room.
🪟#window#vindu#r#It is hot in here. Can you open the [window|pencil|chair]?#Det er varmt her inne. Kan du åpne vinduet?#It is made of glass, and you can look out of it.
#board#tavle#r#The teacher writes on the [board|chair|bell].#Læreren skriver på tavla.#It is big and hangs in front of the class. The teacher writes on it.
👩‍🏫#teacher#lærer#p#Our [teacher|pupil|window] helps us with maths.#Læreren vår hjelper oss med matte.#This person works at school and helps you learn.
🧑‍🎓#pupil/student#elev#p#There are twenty [pupils|teachers|doors] in my class, and we are all nine years old.#Det er tjue elever i klassen min, og vi er alle ni år gamle.#This is a child who goes to school.
👭#classmates#klassekamerater#p#My [classmates|windows|rulers] and I are singing a song.#Klassekameratene mine og jeg synger en sang.#These are the children in your class.
🛝#playground#skolegård#s#We play football in the [playground|pencil case|board].#Vi spiller fotball i skolegården.#You are outside here at break time.
📚#library#bibliotek#s#Be quiet in the [library|playground|lunch]. People are reading.#Vær stille på biblioteket. Folk leser.#You can borrow books here.
#classroom#klasserom#s#Our [classroom|rubber|teacher] has big windows and thirty chairs.#Klasserommet vårt har store vinduer og tretti stoler.#Your class sits in this room.
🤸#gym#gymsal#s#We climb and run in the [gym|library|desk].#Vi klatrer og løper i gymsalen.#You run, jump and climb in this big room.
🔔#bell#skoleklokke##The [bell|glue|ruler] rings, and we run outside.#Skoleklokka ringer, og vi løper ut.#It rings when the lesson is over.
#break#friminutt##At [break|board|desk] we play outside for twenty minutes.#I friminuttet leker vi ute i tjue minutter.#This is the time between two lessons.`.replace("school_bag", "school bag"));
const BESKJ = R(`Sit down, please.#Sett deg.#🪑
Stand up, please.#Reis deg.#🧍
Open your books.#Åpne bøkene.#📖
Close the door, please.#Lukk døra.#🚪
Be quiet, please.#Vær stille.#🤫
Listen to me.#Hør på meg.#👂
Raise your hand.#Rekk opp hånda.#🙋
Look at the board.#Se på tavla.#👀
Write your name.#Skriv navnet ditt.#✍️
Work in pairs.#Jobb to og to.#👭
Line up by the door.#Still dere på rekke ved døra.#🧍🧍🧍
Turn to page twenty.#Bla til side tjue.#📄
Tidy your desk.#Rydd pulten din.#🧹
Take out your pencil.#Finn fram blyanten.#✏️
Wash your hands.#Vask hendene.#🧼
Put on your jackets.#Ta på dere jakkene.#🧥
Hand in your homework.#Lever leksene.#📥
Wait for your turn.#Vent på tur.#⏳`);
const beskjed = k => r => { const x = r.av(BESKJ), an = r.trekk(BESKJ.filter(y => y !== x), 3); return k === 1 ? { type: "valg", sp: `Læreren sier: ${en(x[0])} Hva skal du gjøre?`, svar: x[1], feil: an.map(y => y[1]), hint: "Det første ordet sier hva du skal gjøre.", losning: `${en(x[0])} betyr «${x[1]}»` } : k === 2 ? { type: "valg", sp: "Lytt til beskjeden. Hva skal du gjøre?", ...lytt(x[0]), svar: x[1], feil: an.map(y => y[1]), hint: "Det første ordet sier hva du skal gjøre.", losning: `${en(x[0])} betyr «${x[1]}»` } : k === 3 ? { type: "bygg", sp: `Bygg beskjeden: «${x[1]}»`, svar: x[0].split(" "), skille: " ", sprak: "en", hint: `Den begynner med ${en(x[0].split(" ")[0])}.`, losning: `${en(x[0])} betyr «${x[1]}»` } : { type: "par", sp: "Hva betyr beskjedene?", par: [x, ...an].map(y => [en(y[0]), y[1]]), hint: "Begynn med dem du er sikker på.", losning: [x, ...an].map(y => `${en(y[0])} = ${y[1]}`).join("\n") }; };
ferdighet({
  id: "e3-skole", fag: "engelsk", trinn: 3, kap: SC, navn: "På skolen", ikon: "🏫", om: "Ting i klasserommet, og beskjeder fra læreren.",
  forklar: () => [
    { t: "Her er noen ting du bruker hver dag. Trykk på ordene og hør!", f: kort([["📖", ["book"]], ["✏️", ["pencil"]], ["📏", ["ruler"]]]) },
    { t: "Når du snakker om *én* ting, setter du {en:a} foran: {en:a book}, {en:a pencil}. Saksa er rar: Den har alltid **s**, fordi den har to blader. {en:The scissors are red.}", f: kort([["✂️", ["scissor", ["s", "rod"]]]]) },
    { t: "Læreren gir mange beskjeder. De begynner alltid med det du skal *gjøre*: {en:Open}, {en:Listen}, {en:Sit}.", f: chat([["Teacher", "Open your books, please."], ["Teacher", "Listen to me."], ["Leo", "Which page, please?"]]) },
    { t: "Bruk gjerne ordene du kan, i en setning: {en:Can I borrow your ruler, please?}", f: chat([["Mia", "Can I borrow your ruler, please?"], ["Sam", "Yes, here you are."]]) },
    { t: "Pass på! {en:Rubber} er viskelær i England. I USA sier de {en:eraser}. Begge er riktige.", f: kort([["🇬🇧", ["rubber"]], "=", ["🇺🇸", ["eraser"]]]) }
  ],
  oppgave: (n, r) => ordOppg(SKOLE, n, r, { gr: { t: "Ting i sekken", r: "Møbler og deler av rommet", p: "Personer", s: "Steder" }, unna: ["pen pencil rubber ruler", "teacher pupil classmates", "library classroom gym playground break", "clock bell", "chair desk", "door window"], p: .35, egne: { 1: [beskjed(1)], 2: [beskjed(2), beskjed(4)], 3: [beskjed(3), beskjed(2)], 4: [beskjed(3), r => { const [a, b, k] = r.av(R(`How many pupils are there? There are twelve girls and ten boys.#22#12 + 10
There are twenty pupils, but five are ill. How many are at school?#15#20 − 5
Each table has four chairs. There are five tables. How many chairs?#20#5 · 4
I have three pencils, and Ella has six. How many have we got together?#9#3 + 6
The book has fifty pages. I have read thirty. How many pages are left?#20#50 − 30
We have two boxes with ten pens in each. How many pens?#20#2 · 10
Lunch is at twelve. It is ten o'clock now. How many hours is it until lunch?#2#12 − 10
There are eighteen books. Nine pupils take one book each. How many books are left?#9#18 − 9
There are seven days in a week. We go to school for five of them. How many days are we at home?#2#7 − 5
Six pupils have two rulers each. How many rulers are there?#12#6 · 2`)); return { type: "tall", sp: `Matte på engelsk!\n${en(a)}`, svar: +b, hint: "Finn tallordene, og finn ut om tallene skal legges sammen, trekkes fra eller ganges.", losning: `Regnestykket er ${k} = ${b}.` }; }], 5: [r => { const l = r.trekk(R(`Take out your pencil.|Write your name on the paper.|Hand in the paper.
Stand up.|Line up by the door.|Walk to the gym.
Wash your hands.|Open your lunch box.|Eat your lunch.
Open your book.|Turn to page five.|Read the story.
Cut out the picture.|Put glue on the back.|Stick it in your book.
The bell rings.|We put on our jackets.|We play in the playground.`), 1)[0], b = L(l[0]); return { type: "rekke", sp: "Hva skal du gjøre først, og hva kommer etterpå?", svar: b, sprak: "en", hint: "Hva må du ha gjort før du kan gjøre det neste?", losning: `Rekkefølgen er: ${b.map(en).join(" ")}` }; }, r => { const x = r.av(BESKJ), [nr] = [x[0]]; return { type: "tekst", sp: `Skriv beskjeden på engelsk: «${x[1]}»\nBegynn med ${en(nr.split(/[ ,.]/)[0])}.`, svar: [...new Set([nr, nr.replace(", please", ""), nr.replace(/, please/, "").replace(/\.$/, ", please."), "Please " + nr.replace(", please", "").replace(/^./, m => m.toLowerCase()), ...(/^Wait/.test(nr) ? ["Wait your turn."] : /^Tidy/.test(nr) ? ["Tidy up your desk."] : /^Listen/.test(nr) ? ["Listen to me, please."] : [])])], sprak: "en", hint: `Den begynner med ${en(nr.split(" ").slice(0, 2).join(" "))}, og har ${tallord(nr.replace(", please", "").split(" ").length)} ord${/please/.test(nr) ? " og {en:please}" : ""}.`, losning: `${en(nr)} betyr «${x[1]}»` }; }] } }),
  rask: ordRask(SKOLE)
});

/* ---------- Mat og drikke ---------- */
const MAT = lagTema(`🍎#apple#eple#f#An [apple|biscuit|pizza] a day keeps the doctor away.#Et eple om dagen holder legen borte.#It is a round fruit. It can be red or green.
🍌#banana#banan#f#The monkey peels a yellow [banana|carrot|biscuit].#Apen skreller en gul banan.#It is a long, yellow fruit. Monkeys love it.
🍊#orange#appelsin#f#I drink juice made from a fresh [orange|potato|egg].#Jeg drikker juice laget av en fersk appelsin.#It is a fruit, and it is also the name of a colour.
🍓#strawberry#jordbær#f#The [strawberry|potato|cheese] is red and has small seeds on the outside.#Jordbæret er rødt og har små frø på utsiden.#It is a small, red summer berry with tiny seeds on the outside.
🍇#grapes#druer#f#Raisins are dried [grapes|carrots|apples].#Rosiner er tørkede druer.#They are small, round fruits that grow close together. You can make raisins from them.
🥕#carrot#gulrot#g#The rabbit is eating an orange [carrot|cake|steak].#Kaninen spiser en oransje gulrot.#It is a long, orange vegetable. Rabbits like it.
🥔#potato#potet#g#You can make chips from a [potato|banana|tomato].#Du kan lage pommes frites av en potet.#It grows under the ground. We make chips from it.
🍅#tomato#tomat#g#Ketchup is made from [tomatoes|potatoes|eggs].#Ketsjup er laget av tomater.#It is red and round, and we make ketchup from it.
🧅#onion#løk#g#I always cry when I cut an [onion|apple|egg].#Jeg gråter alltid når jeg skjærer løk.#It can make you cry when you cut it.
🍞#bread#brød#a#We make sandwiches with [bread|soup|juice].#Vi lager smørbrød med brød.#You bake it in the oven and make sandwiches with it.
🧀#cheese#ost#a#The mouse loves [cheese|tea|salt].#Musa elsker ost.#It is made from milk. It is yellow and sometimes has holes.
🥚#egg#egg#a#The hen lays an [egg|onion|orange] every morning.#Høna legger et egg hver morgen.#It comes from a hen, and you can boil it.
🐟#fish#fisk#a#We caught a big [fish|sausage|potato] in the lake.#Vi fanget en stor fisk i vannet.#It swims in the sea, and we can eat it for dinner.
🌭#sausage#pølse#a#At the bonfire we grill a [sausage|soup|juice].#På bålet griller vi en pølse.#It is long and round, and you can grill it and put it in bread.
🍚#rice#ris#a#People in many countries eat [rice|cake|sweets] every day.#Folk i mange land spiser ris hver dag.#It is small and white, and it grows in water.
🥣#soup#suppe#a#Eat your [soup|bread|fish] with a spoon.#Spis suppa di med skje.#It is hot and wet, and you eat it with a spoon.
🥛#milk#melk#d#The calf drinks [milk|tea|lemonade] from its mother.#Kalven drikker melk fra moren sin.#It is a white drink that comes from cows.
💧#water#vann#d#Plants need [water|coffee|milk] to grow.#Planter trenger vann for å vokse.#It is a drink with no colour. It also falls from the sky.
🧃#juice#juice#d#Would you like a glass of orange [juice|rice|bread]?#Vil du ha et glass appelsinjuice?#It is a drink made from fruit.
🍵#tea#te#d#Grandad drinks a cup of hot [tea|rice|butter].#Bestefar drikker en kopp varm te.#It is a hot drink. People in Britain drink it a lot.
🍦#ice_cream#iskrem#s#Eat your [ice cream|soup|bread] before it melts!#Spis isen før den smelter!#It is cold and sweet, and it melts in the sun.
🍰#cake#kake#s#There are nine candles on my birthday [cake|soup|cheese].#Det er ni lys på bursdagskaka mi.#You eat it at birthday parties, and you can put candles on it.
🍪#biscuit/cookie#kjeks#s#I dip my [biscuit|soup|juice] in the milk.#Jeg dypper kjeksen min i melka.#It is small, flat, dry and sweet. In the USA they call it a cookie.
🍬#sweets/candy#godteri#s#We only eat [sweets|bread|potatoes] on Saturdays.#Vi spiser bare godteri på lørdager.#They are small and full of sugar. They are not good for your teeth.`.replace("ice_cream", "ice cream"));
const likerMat = R("🍎#apples#epler\n🍌#bananas#bananer\n🥕#carrots#gulrøtter\n🧀#cheese#ost\n🐟#fish#fisk\n🍚#rice#ris\n🥚#eggs#egg\n🍅#tomatoes#tomater\n🥔#potatoes#poteter\n🍓#strawberries#jordbær\n🍇#grapes#druer\n🥣#soup#suppe\n🍞#bread#brød\n🍰#cake#kake");
const liker = k => r => { const [a, b, c] = r.trekk(likerMat, 3), nv = r.av(NAVN), t = [["love", "elsker"], ["like", "liker"]][r.hel(0, 1)], tx = `I ${t[0]} ${a[1]}, but I don't like ${b[1]}.`; if (k < 3) return { type: "valg", sp: `Hva liker ${nv} **${k === 2 && r.sjanse(.5) ? "" : ""}ikke**?`, fig: F.chat([[nv, en(tx)]]), svar: { f: em(b[0]) }, feil: [{ f: em(a[0]) }, { f: em(c[0]) }], hint: "{en:I don't like} betyr «jeg liker ikke».", losning: `${en(`I don't like ${b[1]}`)} betyr «jeg liker ikke ${b[2]}».` }; if (k === 3) return { type: "bygg", sp: `Bygg setningen: «Jeg liker ${a[2]}, men jeg liker ikke ${b[2]}.»`, svar: ["I", "like", a[1] + ",", "but", "I", "don't", "like", b[1] + "."], skille: " ", sprak: "en", hint: "{en:But} betyr «men».", losning: en(`I like ${a[1]}, but I don't like ${b[1]}.`) }; const nei = r.sjanse(.5); return { type: "tekst", sp: `Skriv på engelsk: «Jeg liker ${nei ? "ikke " : ""}${a[2]}.»`, svar: [a[1], ...({ eggs: ["egg"], cake: ["cakes"], soup: ["soups"], cheese: ["cheeses"] }[a[1]] || [])].flatMap(m => nei ? [`I don't like ${m}.`, `I do not like ${m}.`] : [`I like ${m}.`]), sprak: "en", hint: nei ? "«Jeg liker ikke» er {en:I don't like}." : "Husk stor {en:I}.", losning: en(nei ? `I don't like ${a[1]}.` : `I like ${a[1]}.`) }; };
ferdighet({
  id: "e3-mat", fag: "engelsk", trinn: 3, kap: SC, navn: "Mat og drikke", ikon: "🍎", om: "Fortell hva du liker å spise og drikke.",
  forklar: () => [
    { t: "Mye mat heter nesten det samme på norsk og engelsk. Si ordene høyt!", f: kort([["🍌", ["banana"]], ["🍅", ["tomato"]], ["🥔", ["potato"]]]) },
    { t: "Andre må du lære. {en:Apple} er eple, {en:orange} er appelsin, og {en:cheese} er ost.", f: kort([["🍎", ["apple"]], ["🍊", ["orange"]], ["🧀", ["cheese"]]]) },
    { t: "{en:I like …} betyr «jeg liker». {en:I don't like …} betyr «jeg liker ikke».", f: chat([["Kofi", "I like carrots, but I don't like fish."], ["Lily", "I love fish!"]]) },
    { t: "Måltidene heter {en:breakfast} (frokost), {en:lunch} (lunsj) og {en:dinner} (middag).", f: F.tabell([["Når", "Engelsk", "Norsk"], ["🌅", en("breakfast"), "frokost"], ["☀️", en("lunch"), "lunsj"], ["🌙", en("dinner"), "middag"]]) },
    { t: "En vanlig feil er å si {en:I like not}, slik vi gjør på norsk. På engelsk må du ha med {en:don't}.", f: rett("I like not fish.", "I don't like fish.") }
  ],
  oppgave: (n, r) => ordOppg(MAT, n, r, { gr: { f: "Frukt og bær", g: "Grønnsaker", d: "Drikke", s: "Søtsaker" }, unna: ["biscuit cake sweets", "juice orange", "apple tomato orange grapes"], p: .3, egne: { 1: [liker(1)], 2: [liker(2)], 3: [liker(3), r => { const x = r.av(R(`breakfast#frokost#We eat it in the morning, before school.
lunch#lunsj#We eat it at school, in the middle of the day.
dinner#middag#We eat it in the afternoon or evening. It is often hot food.
snack#et lite mellommåltid#It is a little food between the meals, like a carrot or a biscuit.
packed lunch#matpakke#You make it at home and take it to school in a box.`)); return { type: "valg", sp: `Hvilket måltid er det?\n${en(x[2])}`, svar: x[0], feil: ["breakfast", "lunch", "dinner", "snack", "packed lunch"].filter(y => y !== x[0] && !(/lunch/.test(x[0]) && /lunch/.test(y))).slice(0, 3), sprak: "en", hint: "{en:Morning} betyr «morgen», og {en:evening} betyr «kveld».", losning: `${en(x[0])} betyr **${x[1]}**.` }; }], 4: [liker(4)], 5: [liker(5), r => { const [a, b, c, d] = r.trekk(likerMat, 4), [x, y] = to(r), sp = r.hel(0, 3), t = `${x} likes ${a[1]} and ${b[1]}. ${y} likes ${b[1]}, but not ${a[1]}. ${y} loves ${c[1]}. They both hate ${d[1]}.`, Q = [[`What do they both like?`, b[1], `Begge liker ${b[2]}.`], [`What does ${x} like, but not ${y}?`, a[1], `${x} liker ${a[2]}, men det gjør ikke ${y}.`], [`What does ${y} love?`, c[1], `Det står ${en(`${y} loves ${c[1]}.`)}`], [`What must you not give them?`, d[1], `{en:They both hate} betyr «begge hater». De vil ikke ha ${d[2]}.`]][sp]; return { type: "valg", sp: en(Q[0]), fig: F.ark(en(t), { tittel: "Dinner for two", farge: "oransje" }), svar: Q[1], feil: [a, b, c, d].map(q => q[1]).filter(q => q !== Q[1]), sprak: "en", hint: "{en:Both} betyr «begge». Lag gjerne en liste for hver av dem.", losning: Q[2] }; }] } }),
  rask: ordRask(MAT)
});

/* ---------- Ord som ligner ---------- */
const LIKE = R(`hand#hånd
arm#arm
finger#finger
ring#ring
winter#vinter
summer#sommer
house#hus
mouse#mus
milk#melk
fish#fisk
cat#katt
ball#ball
book#bok
glass#glass
name#navn
night#natt
sun#sol
snow#snø
ice#is
apple#eple
egg#egg
butter#smør
green#grønn
blue#blå
brown#brun
white#hvit
young#ung
old#gammel
cold#kald
warm#varm
sing#synge
drink#drikke
help#hjelpe
come#komme
say#si
under#under
over#over
seven#sju
nine#ni
ten#ti
ship#skip
boat#båt
sheep#sau
wolf#ulv
bear#bjørn
storm#storm
wind#vind
grass#gress
garden#hage
knee#kne
foot#fot
nose#nese
father#far
mother#mor
sister#søster
friend#venn
bread#brød
water#vann
stone#stein
door#dør
key#nøkkel
star#stjerne
heart#hjerte
earth#jorda`).filter(x => !["butter", "sun", "old", "sheep", "garden", "key", "friend", "earth"].includes(x[0]));
// Falske venner: engelsk ord # betyr # ser ut som (norsk) # setning # norsk setning # det engelske ordet for det norske
const FALSK = R(`gift#gave#gift (noe farlig å spise)#Thank you for the birthday gift!#Takk for bursdagsgaven!#poison
sky#himmel#sky (hvit og myk)#The sky is blue today.#Himmelen er blå i dag.#cloud
barn#låve#barn (små mennesker)#The cows sleep in the barn.#Kuene sover i låven.#children
time#tid#time (60 minutter)#We don't have time!#Vi har ikke tid!#hour
hat#hatt#hat (det motsatte av kjærlighet)#Grandad wears a black hat.#Bestefar går med svart hatt.#hate
mat#matte#mat (noe å spise)#The cat sits on the mat.#Katten sitter på matta.#food
fire#ild / brann#fire (tallet 4)#The fire is hot.#Ilden er varm.#four
sent#sendte#sent (ikke tidlig)#She sent me a letter.#Hun sendte meg et brev.#late
rope#tau#rope (snakke høyt)#The boat is tied with a rope.#Båten er bundet med et tau.#shout
smell#lukt#smell (høy lyd)#What is that smell? Pizza!#Hva er den lukta? Pizza!#bang
tall#høy#tall (1, 2, 3)#My brother is very tall.#Broren min er veldig høy.#number
kind#snill#kinn (del av ansiktet)#Our teacher is very kind.#Læreren vår er veldig snill.#cheek
her#henne / hennes#her (på dette stedet)#I like her new bike.#Jeg liker den nye sykkelen hennes.#here
men#menn#men (som i «jeg vil, men …»)#Two men carry the piano.#To menn bærer pianoet.#but
under#under#undre (lure på)#The ball is under the bed.#Ballen er under senga.#wonder
from#fra#from (god og snill)#I am from Norway.#Jeg er fra Norge.#good
dust#støv#dust (en som gjør noe dumt)#There is dust under the sofa.#Det er støv under sofaen.#fool
brand#merke#brann (når det brenner)#Which brand are your shoes?#Hvilket merke er skoene dine?#fire
rest#hvile#rest (det som er igjen)#I'm tired. I need a rest.#Jeg er sliten. Jeg trenger en hvil.#leftovers
chef#kokk#sjef (den som bestemmer)#The chef makes good soup.#Kokken lager god suppe.#boss
spill#søle#spill (som et brettspill)#Don't spill the juice!#Ikke søl med juicen!#game
art#kunst#art (et slags dyr)#We paint in the art lesson.#Vi maler i kunsttimen.#species
bare#bar / naken#bare (ikke mer enn)#He walks on bare feet.#Han går på bare føtter.#only
wall#vegg#voll (av jord)#There is a picture on the wall.#Det henger et bilde på veggen.#bank
stole#stjal#stole (på en venn)#The fox stole an egg.#Reven stjal et egg.#trust`).filter(x => !["under", "from", "wall", "bare", "rest"].includes(x[0]));
ferdighet({
  id: "e3-likord", fag: "engelsk", trinn: 3, kap: SC, navn: "Ord som ligner", ikon: "👯", om: "Ord som er like på norsk og engelsk, og ord som lurer deg.",
  forklar: () => [
    { t: "Norsk og engelsk er *slektninger*. For lenge siden snakket folk nesten samme språk. Derfor er mange ord like!", f: kort([["✋", ["hand"]], ["🏠", ["house"]], ["🐟", ["fish"]]]) },
    { t: "Noen ord er helt like, som {en:arm} og {en:ring}. Andre er bare litt annerledes, som {en:winter} og «vinter».", f: F.tabell([["Engelsk", "Norsk"], [en("winter"), "vinter"], [en("milk"), "melk"], [en("cold"), "kald"], [en("night"), "natt"]]) },
    { t: "Finner du et ord du ikke kan, så si det høyt. Ligner det på et norsk ord? Da kan du ofte gjette!", f: kort([["❓", ["storm"]], "→", ["🌬️", ["storm"]]]) },
    { t: "Men pass på **falske venner**! De ser ut som norske ord, men betyr noe helt annet. {en:Gift} betyr *gave*!", f: kort([["🎁", [["gift", "rod"]]], "≠", ["☠️", ["gift"]]]) },
    { t: "Setningen rundt ordet hjelper deg. Ingen sier takk for gift! {en:Thank you for the gift!} må bety «Takk for gaven!»", f: chat([["Ella", "This is a gift for you."], ["Jack", "Wow! Thank you!"]]) }
  ],
  oppgave(n, r) {
    const x = r.av(LIKE.filter(q => q[0] !== q[1])), y = r.av(FALSK), ff = (k, l = FALSK) => r.trekk(l.filter(q => q !== y), k), los = `${en(y[0])} betyr **${y[1]}**. Det ligner på det norske ordet «${y[2].split(" (")[0]}», men er noe helt annet. ${en(y[3])}`;
    const gjett = () => ({ type: "valg", sp: `Hva tror du ${en(x[0])} betyr?`, svar: x[1], feil: r.trekk(LIKE.filter(q => q !== x), 3).map(q => q[1]), hint: "Si ordet høyt. Hvilket norsk ord ligner det på?", losning: `${en(x[0])} betyr **${x[1]}**. Hører du at de ligner?` });
    const parlik = () => { const l = r.trekk(LIKE, 5); return { type: "par", sp: "Finn ordene som er i slekt.", par: l.map(q => [en(q[0]), q[1]]), hint: "Se på den første bokstaven, og si ordene høyt.", losning: l.map(q => `${en(q[0])} = ${q[1]}`).join(", ") + "." }; };
    const omvendt = () => ({ type: "valg", sp: `Hvilket engelsk ord er i slekt med **${x[1]}**?`, svar: x[0], feil: r.trekk(LIKE.filter(q => q !== x), 3).map(q => q[0]), sprak: "en", hint: "Hvilket ligner mest når du sier det høyt?", losning: `${stor1(x[1])} heter ${en(x[0])}.` });
    const like = () => { const l = r.trekk(LIKE.filter(q => q[0] === q[1]), 3), a = r.trekk(FALSK.filter(q => q[2].split(" (")[0] === q[0]), 3); return { type: "sorter", sp: "Betyr ordet det samme på norsk og engelsk?", kurver: ["Samme betydning", "Falsk venn"], ting: [...l.map(q => [q[0], 0]), ...a.map(q => [q[0], 1])], sprak: "en", hint: "Prøv å huske en engelsk setning med ordet.", losning: `Like: ${l.map(q => en(q[0])).join(", ")}. ${a.map(q => `${en(q[0])} betyr ${q[1]}`).join(". ")}.` }; };
    const falsk = () => ({ type: "valg", sp: `Hva betyr ${en(y[0])} her?\n${en(y[3])}`, svar: y[1], feil: [y[2].split(" (")[0], ...ff(2).map(q => q[1])].filter((q, i, l) => q !== y[1] && l.indexOf(q) === i), hint: "Ordet er en falsk venn! Les hele setningen. Hva gir mening?", losning: los, hvis: { [y[2].split(" (")[0]]: `Ordet ser norsk ut, men det er en falsk venn. ${en(y[0])} betyr ${y[1]}.` } });
    const setning = () => { const a = y[4].replace(/[.!?]$/, ""), feil = ff(3).map(q => q[4]); return { type: "valg", sp: `Hva betyr setningen?\n${en(y[3])}`, svar: y[4], feil, hint: `Pass på ordet ${en(y[0])}. Det er en falsk venn.`, losning: los }; };
    const hvilket = () => ({ type: "valg", sp: `Du vil si **${y[2]}** på engelsk. Hvilket ord må du bruke?`, svar: y[5], feil: [y[0], ...ff(2).map(q => q[5])], sprak: "en", hint: `Det er ikke ${en(y[0])}! Det betyr ${y[1]}.`, losning: `${stor1(y[2].split(" (")[0])} heter ${en(y[5])}. ${en(y[0])} betyr ${y[1]}.`, hvis: { [y[0]]: `Det er en falsk venn: ${en(y[0])} betyr ${y[1]}.` } });
    const skriv = () => ({ type: "tekst", sp: `Skriv **${x[1]}** på engelsk. Det ligner!`, svar: x[0], sprak: "en", hint: `Ordet har ${x[0].length} bokstaver og begynner på **${x[0][0]}**.`, losning: `${stor1(x[1])} heter ${en(x[0])}. Det staves ${[...x[0]].join("-")}.` });
    const parfalsk = () => { const l = r.trekk(FALSK, 4); return { type: "par", sp: "Falske venner! Hva betyr de *egentlig*?", par: l.map(q => [en(q[0]), q[1]]), hint: "Ikke stol på det første du tenker på.", losning: l.map(q => `${en(q[0])} = ${q[1]}`).join(", ") + "." }; };
    const misf = () => { const [a, b, c, f] = r.av(R(`Tom says: "I ate a gift."#Han har spist en gave.#På engelsk betyr {en:gift} «gave», så det høres ut som om han spiste gaven sin.#Han har spist en god middag.|Han har spist noe giftig.
Mia says: "I have two barn."#Hun har to låver.#{en:Barn} betyr «låve». Barn heter {en:children}.#Hun har to barn.|Hun har to dyr.
Ben says: "I like mat."#Han liker matter.#{en:Mat} betyr «matte». Mat heter {en:food}.#Han liker å spise.|Han liker matte på skolen.
Leo says: "My mum is a chef."#Moren hans er kokk.#{en:Chef} betyr «kokk». Sjef heter {en:boss}.#Moren hans er sjef.|Moren hans er sjåfør.
Ivy says: "There is a sky over the sun."#Det er en himmel over sola.#{en:Sky} betyr «himmel». Sky heter {en:cloud}.#Det er en sky foran sola.|Det er regn over sola.`)); return { type: "valg", sp: `Hva har den som snakker, *egentlig* sagt på engelsk?\n${a.replace(/"([^"]+)"/, (m, q) => en(q)).replace(" says", " sier")}`, svar: b, feil: L(f), hint: "Finn den falske vennen i setningen.", losning: c }; };
    return r.av({ 1: [gjett, gjett, parlik, omvendt], 2: [omvendt, parlik, falsk, gjett], 3: [falsk, falsk, like, parfalsk, setning], 4: [skriv, hvilket, setning, like, falsk], 5: [hvilket, misf, skriv, parfalsk] }[n])();
  },
  rask: r => { const y = r.av(FALSK); return { q: en(y[0]), svar: y[1], feil: [y[2].split(" (")[0], ...r.trekk(FALSK.filter(q => q !== y), 2).map(q => q[1])].filter((q, i, l) => q !== y[1] && l.indexOf(q) === i) }; }
});
/* ============================================================
   TALL, TID OG VÆR
   ============================================================ */
const FLERE = R("🍎#apple#apples#epler\n🐱#cat#cats#katter\n⚽#ball#balls#baller\n🌟#star#stars#stjerner\n🐟#fish#fish#fisker\n🚗#car#cars#biler\n🎈#balloon#balloons#ballonger\n🌼#flower#flowers#blomster\n🥚#egg#eggs#egg\n🐝#bee#bees#bier");
ferdighet({
  id: "e3-tall", fag: "engelsk", trinn: 3, kap: SD, navn: "Tall til 100", ikon: "42", om: "Les, hør og skriv tallene på engelsk.",
  forklar: () => [
    { t: "Tallene fra 13 til 19 slutter på **-teen**. Det betyr «ti»: {en:fourteen} er fire + ti.", f: F.tabell([["Tall", "Engelsk"], ["13", en("thirteen")], ["14", en("fourteen")], ["15", en("fifteen")], ["16", en("sixteen")], ["19", en("nineteen")]]) },
    { t: "Tierne slutter på **-ty**: {en:twenty}, {en:thirty}, {en:forty}, {en:fifty} …", f: F.tabell([["Tall", "Engelsk"], ["20", en("twenty")], ["30", en("thirty")], ["40", en("forty")], ["50", en("fifty")], ["80", en("eighty")]]) },
    { t: "Så setter du sammen: først tieren, så eneren, med en strek mellom. 42 er {en:forty-two}.", f: F.brikker(["forty", "-", "two"], { farger: ["bla", "graa", "rod"] }) },
    { t: "Lytt godt! {en:Thirteen} (13) og {en:thirty} (30) høres nesten like ut. {en:-teen} er *langt*, og {en:-ty} er *kort*.", f: kort([["13", [["thir"], ["teen", "rod"]]], "≠", ["30", [["thir"], ["ty", "bla"]]]]) },
    { t: "En vanlig feil er å skrive {en:fourty}. **Fire** har u, men **førti** har ikke: {en:four}, men {en:forty}.", f: rett("fourty", "forty", 34) }
  ],
  oppgave(n, r) {
    const N = { 1: [1, 20], 2: [11, 40], 3: [20, 100], 4: [13, 100], 5: [21, 100] }[n], x = r.hel(...N), t = eTall(x), i10 = x < 20 && x > 12 ? (x - 10) * 10 : x % 10 === 0 && x > 20 && x < 100 ? x / 10 + 10 : null;
    const nær = () => [...new Set([i10, x > 20 && x % 10 && x < 100 ? (x % 10) * 10 + Math.floor(x / 10) : null, x + 10 <= 100 ? x + 10 : x - 10, x > 10 ? x - 10 : x + 3, x + 1, x > 2 ? x - 1 : x + 2])].filter(q => q !== null && q > 0 && q <= 100 && q !== x).slice(0, 3), los = `${x} er ${en(t)}` + (x > 20 && x % 10 && x < 100 ? `: ${en(TI[Math.floor(x / 10)])} (${Math.floor(x / 10) * 10}) og ${en(T20[x % 10])} (${x % 10}).` : ".");
    const ordTilTall = () => ({ type: "tall", sp: `Hvilket tall er ${en(t)}?`, svar: x, hint: x > 20 ? "Ta tieren først, så eneren." : x > 10 ? "Tell på engelsk fra {en:ten}." : "Tell på fingrene: {en:one, two, three …}", losning: los });
    const tallTilOrd = () => ({ type: "valg", sp: `Hvordan sier du **${x}** på engelsk?`, svar: t, feil: nær().map(eTall), sprak: "en", hint: x < 20 ? "Tell på engelsk: {en:ten, eleven, twelve, thirteen …}" : "Tieren kommer først.", losning: los, hvis: i10 ? { [eTall(i10)]: `${en(eTall(i10))} er ${i10}. Se på slutten av ordet.` } : undefined });
    const hor = () => ({ type: "tall", sp: "Lytt. Hvilket tall hører du?", ...lytt(t), svar: x, hint: x < 13 ? "Tell på engelsk fra {en:one}." : "Slutter det på {en:-teen} eller {en:-ty}?", losning: los, hvis: i10 ? { [String(i10)]: `Nesten! ${i10} er ${en(eTall(i10))}. Du hørte ${en(t)}.` } : undefined });
    const tellb = () => { const [e, , f, no] = r.av(FLERE), k = r.hel(3, n > 1 ? 20 : 12); return { type: "valg", sp: `Hvor mange ${no} er det?`, fig: F.emoji(e, k, { anim: false, s: 34 }), svar: `${eTall(k)} ${f}`, feil: r.bland([k + 1, k - 1, k + 2]).map(q => `${eTall(q)} ${f}`), sprak: "en", hint: "Tell på engelsk, én og én. Det er fem i hver rad.", losning: `Det er ${k}, altså ${en(`${eTall(k)} ${f}`)}.` }; };
    const skriv = () => ({ type: "tekst", sp: `Skriv tallet **${x}** med engelske bokstaver.`, svar: tallSvar(x), sprak: "en", hint: x < 20 ? `Ordet begynner på **${t.slice(0, 3)}**.` : `Tieren er ${en(TI[Math.floor(x / 10)] || "one hundred")}.`, losning: los + (/^forty/.test(t) ? " Husk at {en:forty} ikke har **u**." : "") });
    const rekken = () => { const s = r.av(n < 3 ? [1, 2, 5] : [2, 3, 5, 10]), a = r.hel(1, n < 3 ? 8 : 30), l = [0, 1, 2, 3].map(i => a + i * s), sv = a + 4 * s; return { type: "valg", sp: `Hvilket tall kommer etterpå?\n${en(l.map(eTall).join(", ") + ", …")}`, svar: eTall(sv), feil: [...new Set([sv + 1, sv - 1, sv + s, sv + 2])].filter(q => q !== sv).slice(0, 3).map(eTall), sprak: "en", hint: `Skriv tallene med sifre: ${l.join(", ")} …`, losning: `Tallene øker med ${s}: ${l.join(", ")}, **${sv}**. Det er ${en(eTall(sv))}.` }; };
    const regne = () => { const a = r.hel(n > 4 ? 12 : 5, n > 4 ? 60 : 30), b = r.hel(2, n > 4 ? 30 : 12), pl = r.sjanse(.5) || a - b < 1, sv = pl ? a + b : a - b; return r.sjanse(.5) ? { type: "tekst", sp: `Skriv svaret med engelske bokstaver.\n${en(`What is ${eTall(a)} ${pl ? "plus" : "minus"} ${eTall(b)}?`)}`, svar: [...tallSvar(sv), String(sv)], sprak: "en", hint: `Regnestykket er ${a} ${pl ? "+" : "−"} ${b}.`, losning: `${a} ${pl ? "+" : "−"} ${b} = ${sv}, altså ${en(eTall(sv))}.` } : { type: "tall", sp: en(`What is ${eTall(a)} ${pl ? "plus" : "minus"} ${eTall(b)}?`), svar: sv, hint: `${en(eTall(a))} er ${a}, og ${en(eTall(b))} er ${b}.`, losning: `${a} ${pl ? "+" : "−"} ${b} = ${sv}, altså ${en(eTall(sv))}.` }; };
    const storst = () => { const l = r.trekk(Array.from({ length: 88 }, (_, i) => i + 13), 4).sort((a, b) => a - b); return { type: "rekke", sp: "Sett tallene i rekkefølge, fra minst til størst.", svar: l.map(eTall), sprak: "en", hint: "Skriv tallene med sifre på et ark.", losning: l.map(q => `${en(eTall(q))} = ${q}`).join(", ") + "." }; };
    const partall = () => { const s = n > 1 && r.sjanse(.5) ? [[13, 30], [14, 40], [15, 50], [16, 60], [17, 70], [18, 80], [19, 90]] : null, l = s ? r.trekk(s, 2).flat() : r.trekk(Array.from({ length: N[1] - N[0] }, (_, i) => i + N[0]), 4); return { type: "par", sp: "Finn tallet som hører til.", par: l.map(q => [en(eTall(q)), String(q)]), hint: n === 1 ? "Ta tallene du er sikker på først." : "{en:-teen} er tallene fra 13 til 19. {en:-ty} er tierne.", losning: l.map(q => `${en(eTall(q))} = ${q}`).join(", ") + "." }; };
    const historie = () => { const nv = r.av(NAVN), a = r.hel(12, 60), b = r.hel(3, 20), j = r.hel(0, 2), T9 = [[`${nv} has ${eTall(a)} stickers. ${nv} gets ${eTall(b)} more. How many stickers is that?`, a + b, `${a} + ${b}`], [`There are ${eTall(a)} cows on the farm. ${stor1(eTall(b > a - 1 ? 5 : b))} cows are in the barn. How many cows are outside?`, a - (b > a - 1 ? 5 : b), `${a} − ${b > a - 1 ? 5 : b}`], [`A bus has ${eTall(10 + b)} children on it. ${stor1(eTall(5))} children get off, and ${eTall(8)} get on. How many children are on the bus now?`, 13 + b, `${10 + b} − 5 + 8`]][j]; return { type: "tall", sp: en(T9[0]), svar: T9[1], hint: ["{en:More} betyr «flere til».", "{en:In the barn} betyr «i låven».", "{en:Get off} betyr «gå av», og {en:get on} betyr «gå på»."][j], losning: `${T9[2]} = ${T9[1]}, altså ${en(eTall(T9[1]))}.` }; };
    return r.av({ 1: [ordTilTall, tallTilOrd, tellb, hor, partall], 2: [ordTilTall, tallTilOrd, hor, rekken, partall], 3: [ordTilTall, hor, rekken, storst, tallTilOrd], 4: [skriv, regne, hor, storst, partall], 5: [skriv, historie, historie, regne, rekken] }[n])();
  },
  rask: (r, n) => { const x = r.hel(n > 2 ? 13 : 1, n > 2 ? 100 : 30), f = r.trekk([x + 1, x + 10 > 100 ? x - 10 : x + 10, x > 1 ? x - 1 : x + 2, x < 20 && x > 12 ? (x - 10) * 10 : x + 2].filter(q => q > 0 && q <= 100), 3); return { q: String(x), svar: eTall(x), feil: [...new Set(f)].map(eTall), sprak: "en" }; }
});

/* ---------- Kalender ---------- */
const DAG = R("Monday#mandag\nTuesday#tirsdag\nWednesday#onsdag\nThursday#torsdag\nFriday#fredag\nSaturday#lørdag\nSunday#søndag"), MND = R("January#januar\nFebruary#februar\nMarch#mars\nApril#april\nMay#mai\nJune#juni\nJuly#juli\nAugust#august\nSeptember#september\nOctober#oktober\nNovember#november\nDecember#desember");
const ORDEN = "first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth".split(" "), NORD = "første andre tredje fjerde femte sjette sjuende åttende niende tiende ellevte tolvte".split(" ");
const AKT = R(`football#fotball
swimming#svømming
music#musikk
maths#matte
art#kunst og håndverk
the library#bibliotektime
a party#fest
chess#sjakk`);
ferdighet({
  id: "e3-kalender", fag: "engelsk", trinn: 3, kap: SD, navn: "Dager og måneder", ikon: "📅", om: "Monday, Tuesday, January, February … og når du har bursdag.",
  forklar: () => [
    { t: "Alle dagene på engelsk slutter på **-day**, akkurat som de norske slutter på «-dag».", f: F.tabell([["Engelsk", "Norsk"], ...DAG.map(x => [en(x[0]), x[1]])]) },
    { t: "Månedene ligner veldig på de norske. Bare {en:May} (mai), {en:June} (juni) og {en:July} (juli) må du passe litt ekstra på.", f: F.tabell([["Engelsk", "Norsk"], ...MND.slice(4, 8).map(x => [en(x[0]), x[1]])]) },
    { t: "Viktig! På engelsk har dager og måneder alltid **stor forbokstav**. På norsk har de liten.", f: rett("on monday", "on Monday", 34) },
    { t: "Vi sier {en:on} foran dager og {en:in} foran måneder: {en:on Friday}, {en:in June}.", f: setn([["on", "rod"], " Friday   –   ", ["in", "bla"], " June"], 28) },
    { t: "Slik spør du når noen har bursdag: {en:When is your birthday?} Svaret er {en:It's in May.}", f: chat([["Mia", "When is your birthday?"], ["Tom", "It's in May. And yours?"], ["Mia", "It's in October."]]) }
  ],
  oppgave(n, r) {
    const dg = r.sjanse(.5), L0 = dg ? DAG : MND, i = r.hel(0, L0.length - 1), [e, no] = L0[i], andre = (k, l = L0) => r.trekk(l.filter(x => x[0] !== e), k), nest = (j, d) => L0[(j + d + L0.length) % L0.length], hva = dg ? "dag" : "måned", kom = `${stor1(no)} heter ${en(e)}.`;
    const nyno = () => r.sjanse(.5) ? { type: "valg", sp: `Hva er **${no}** på engelsk?`, svar: e, feil: andre(3).map(x => x[0]), sprak: "en", hint: "Si de engelske navnene høyt. Hvilket ligner?", losning: kom } : { type: "valg", sp: `Hvilken ${hva} er ${en(e)}?`, svar: no, feil: andre(3).map(x => x[1]), hint: dg ? "Si dagene på engelsk fra {en:Monday}." : "De fleste månedene ligner på norsk.", losning: kom };
    const etter = () => { const d = r.sjanse(.5) ? 1 : -1, s = nest(i, d); return { type: "valg", sp: d > 0 ? `Hva kommer rett **etter** ${en(e)}?` : `Hva kommer rett **før** ${en(e)}?`, svar: s[0], feil: r.trekk(L0.filter(x => x !== s && x[0] !== e), 3).map(x => x[0]), sprak: "en", hint: `${en(e)} er ${no}.`, losning: `${stor1(d > 0 ? no : s[1])} kommer før ${d > 0 ? s[1] : no}. ${stor1(s[1])} heter ${en(s[0])}.` }; };
    const parr = () => { const l = r.trekk(L0, 5); return { type: "par", sp: "Hvilke ord betyr det samme?", par: l.map(x => [en(x[0]), x[1]]), hint: "Ta dem som ligner mest på norsk først.", losning: l.map(x => `${en(x[0])} = ${x[1]}`).join(", ") + "." }; };
    const rekk = () => { const k = n > 2 ? 5 : 4, s = r.hel(0, L0.length - k), l = n > 3 ? r.trekk(L0.map((_, j) => j), 5).sort((a, b) => a - b) : Array.from({ length: k }, (_, j) => s + j); return { type: "rekke", sp: dg ? "Sett dagene i rekkefølge. Uka begynner på mandag." : "Sett månedene i rekkefølge, fra begynnelsen av året.", svar: l.map(j => L0[j][0]), sprak: "en", hint: `Den første er ${en(L0[l[0]][0])}.`, losning: l.map(j => `${en(L0[j][0])} (${L0[j][1]})`).join(", ") + "." }; };
    const horr = () => ({ type: "valg", sp: `Lytt. Hvilken ${hva} hører du?`, ...lytt(e), svar: no, feil: andre(3).map(x => x[1]), hint: "Lytt på begynnelsen av ordet.", losning: kom });
    const byggd = () => { const b = dg ? [e.slice(0, -3), "day"] : [...e]; if (dg || e.length > 7) { const m = r.trekk(DAG, 4), y = r.sjanse(.5) ? m[0] : m[1]; return { type: "bygg", sp: `Bygg ordet for **${y[1]}**.`, svar: [y[0].slice(0, -3), "day"], ekstra: m.filter(q => q !== y).map(q => q[0].slice(0, -3)), hint: "Alle dagene slutter på {en:day}.", losning: `${stor1(y[1])} heter ${en(y[0])}.` }; } return { type: "bygg", sp: `Bygg ordet for **${no}**.`, svar: b, ekstra: [e[0].toLowerCase()].filter(q => !b.includes(q)), sprak: "en", hint: "Månedene har stor forbokstav på engelsk.", losning: `${kom} Den har stor forbokstav.` }; };
    const onin = () => { const nv = r.av(NAVN), [a, ano] = r.av(AKT); return dg ? { type: "fyll", sp: `Hva passer? «${nv} har ${ano} på ${no}.»`, tekst: `${nv} has ${a === "the library" ? "library time" : a} [on|in|at] ${e}.`, sprak: "en", hint: "Er det en dag eller en måned?", losning: `Foran dager bruker vi {en:on}: ${en("on " + e)}.` } : { type: "fyll", sp: `Hva passer? «${nv} har bursdag i ${no}.»`, tekst: `${nv}'s birthday is [in|on|at] ${e}.`, sprak: "en", hint: "Er det en dag eller en måned?", losning: `Foran måneder bruker vi {en:in}: ${en("in " + e)}.` }; };
    const stor = () => ({ type: "tekst", sp: "Setningen mangler stor bokstav to steder. Rett den.", start: dg ? `my birthday is on ${e.toLowerCase()}.` : `my birthday is in ${e.toLowerCase()}.`, svar: dg ? `My birthday is on ${e}.` : `My birthday is in ${e}.`, noye: true, sprak: "en", hint: "Den første bokstaven i setningen skal være stor. Hvilket ord til?", losning: `${dg ? "Dager" : "Måneder"} har alltid stor forbokstav på engelsk: ${en(e)}.` });
    const skriv = () => ({ type: "tekst", sp: `Skriv **${no}** på engelsk. Husk stor forbokstav!`, svar: e, noye: true, sprak: "en", hint: `Det begynner på **${e.slice(0, 2)}** og har ${e.length} bokstaver.`, losning: `${kom} Det staves ${[...e].join("-")}.` });
    const plan = () => { const nv = r.av(NAVN), d = r.trekk(DAG.map((_, j) => j).slice(0, 5), 4).sort((a, b) => a - b), a = r.trekk(AKT.map(x => x[0]).filter(x => !/^(a|the) /.test(x)), 4), q = r.hel(0, 3), tb = F.tabell([["Day", stor1(nv) + "'s week"], ...d.map((x, j) => [en(DAG[x][0]), en(a[j])])]), f = d.filter(x => x !== d[q]).map(x => DAG[x][0]); return r.sjanse(.5) ? { type: "valg", sp: en(`When does ${nv} have ${a[q]}?`), fig: tb, svar: "On " + DAG[d[q]][0], feil: f.map(x => "On " + x), sprak: "en", hint: `Finn ${en(a[q])} i tabellen.`, losning: `${en(a[q])} står ved ${en(DAG[d[q]][0])}, som er ${DAG[d[q]][1]}.` } : { type: "valg", sp: en(`What does ${nv} have on ${DAG[d[q]][0]}?`), fig: tb, svar: stor1(a[q]), feil: a.filter(x => x !== a[q]).map(stor1), sprak: "en", hint: `${en(DAG[d[q]][0])} er ${DAG[d[q]][1]}.`, losning: `Ved ${en(DAG[d[q]][0])} står det ${en(a[q])}.` }; };
    const orden = () => { const j = r.hel(0, 11), m = MND[j]; return { type: "fyll", sp: `Hvilken måned er den ${NORD[j]} i året?`, tekst: `The ${ORDEN[j]} month of the year is [${[m[0], ...r.trekk(MND.filter(x => x !== m), 3).map(x => x[0])].join("|")}].`, sprak: "en", hint: `${en(ORDEN[j])} betyr «${NORD[j]}». Tell fra {en:January}.`, losning: `Måned nummer ${j + 1} er ${m[1]}, altså ${en(m[0])}.` }; };
    const tenk = () => { const j = r.hel(0, 6), T9 = r.av([[`Today is ${DAG[j][0]}. What day is it tomorrow?`, 1, "{en:Tomorrow} betyr «i morgen»."], [`Today is ${DAG[j][0]}. What day was it yesterday?`, -1, "{en:Yesterday} betyr «i går»."], [`Today is ${DAG[j][0]}. What day is it in three days?`, 3, "{en:In three days} betyr «om tre dager»."], [`Yesterday was ${DAG[j][0]}. What day is it tomorrow?`, 2, "I går pluss to dager blir i morgen."], [`Tomorrow is ${DAG[j][0]}. What day was it yesterday?`, -2, "I morgen minus to dager blir i går."]]), s = DAG[(j + T9[1] + 7) % 7]; return { type: "tekst", sp: en(T9[0]), svar: [s[0], "It's " + s[0], "It is " + s[0], "It was " + s[0]], sprak: "en", hint: T9[2] + ` ${en(DAG[j][0])} er ${DAG[j][1]}.`, losning: `${T9[2]} Svaret er ${s[1]}, altså ${en(s[0])}.` }; };
    const feir = () => { const x = r.av(R(`In Norway, people celebrate their national day on the 17th of …#May#Den norske grunnlovsdagen er i mai.
Christmas Day is in …#December#Jul feires i desember.
Halloween is on the last day of …#October#Halloween er 31. oktober.
New Year's Day is the first day of …#January#Nyttårsdag er 1. januar.
Valentine's Day is on the 14th of …#February#Valentinsdagen er 14. februar.
The shortest month of the year is …#February#Februar har 28 eller 29 dager.
The first month of autumn holiday from school in Norway is often …#October#Høstferien er ofte i oktober.
In Norway, the longest day of the year is in …#June#Dagen er lengst rundt 21. juni.`).filter(x => !/autumn holiday/.test(x[0]))); return { type: "fyll", sp: "Hvilken måned er det?", tekst: x[0].replace("…", `[${[x[1], ...r.trekk(MND.filter(m => m[0] !== x[1]), 3).map(m => m[0])].join("|")}].`), sprak: "en", hint: "Tenk på når det skjer i Norge.", losning: `${x[2]} På engelsk: ${en(x[1])}.` }; };
    return r.av({ 1: [nyno, nyno, etter, parr], 2: [horr, byggd, rekk, parr, onin], 3: [onin, plan, rekk, etter, feir], 4: [skriv, stor, plan, orden, rekk], 5: [tenk, tenk, skriv, stor, orden, feir] }[n])();
  },
  rask: r => { const l = r.sjanse(.5) ? DAG : MND, x = r.av(l); return { q: x[1], svar: x[0], feil: r.trekk(l.filter(y => y !== x), 3).map(y => y[0]), sprak: "en" }; }
});

/* ---------- Klokka: hel og halv ---------- */
const klTall = x => x === 1 ? "ett" : tallord(x);
const kl = (t, m) => m === 0 ? `${T20[t]} o'clock` : `half past ${T20[t]}`, no12 = t => t % 12 + 1, noKl = (t, m) => m === 0 ? `klokka ${klTall(t)}` : `halv ${klTall(no12(t))}`;
const GJOR = R(`get up#står opp#7#0
have breakfast#spiser frokost#7#30
go to school#går til skolen#8#0
start school#begynner på skolen#8#30
have lunch#spiser lunsj#11#0
go home#går hjem#1#30
play football#spiller fotball#4#0
have dinner#spiser middag#5#0
do my homework#gjør lekser#5#30
have a shower#dusjer#7#30
read a book#leser en bok#8#0
go to bed#legger meg#8#30`);
ferdighet({
  id: "e3-klokka", fag: "engelsk", trinn: 3, kap: SD, navn: "Hva er klokka?", ikon: "🕒", om: "Hele og halve timer på engelsk: o'clock og half past.",
  forklar: () => [
    { t: "Vil du vite hva klokka er, spør du {en:What time is it?} På hele timer svarer du med {en:o'clock}: {en:It's three o'clock.}", f: F.klokke(3, 0) },
    { t: "På halve timer sier vi {en:half past}. Det betyr «halvtime **over**». Her er det {en:half past two}: en halvtime over to.", f: F.klokke(2, 30) },
    { t: "Dette lurer nesten alle nordmenn! Vi sier «halv **tre**», for vi tenker på timen som *kommer*. Engelsk tenker på timen som *var*: {en:half past **two**}.".replace("**two**}", "two}"), f: F.tabell([["Klokka", "Norsk", "Engelsk"], ["2.30", "halv tre", en("half past two")], ["6.30", "halv sju", en("half past six")], ["12.30", "halv ett", en("half past twelve")]]) },
    { t: "Trikset er å gå **én time tilbake**: halv åtte → én mindre enn åtte er sju → {en:half past seven}.", f: rett("halv åtte = half past eight", "halv åtte = half past seven", 20) },
    { t: "Vi sier {en:at} når noe skjer på et klokkeslett: {en:I go to bed at half past eight.}", f: chat([["Dad", "When do you go to bed?"], ["Ivy", "At half past eight."]]) }
  ],
  oppgave(n, r) {
    const t = r.hel(1, 12), hv = n > 1 && r.sjanse(n > 2 ? .75 : .6), m = hv ? 30 : 0, s = kl(t, m), felle = kl(no12(t), 30), los = hv ? `Klokka er en halvtime over ${klTall(t)}. På engelsk: ${en(s)}. På norsk: ${noKl(t, m)}.` : `Klokka er ${klTall(t)}. På engelsk: ${en(s)}.`, forr = t === 1 ? 12 : t - 1;
    const feil = () => hv ? [felle, kl(t, 0), kl(forr, 30)] : [kl(no12(t), 0), kl(forr, 0), kl(t, 30)], hvis = hv ? { [felle]: `Det er den norske måten å tenke på! {en:Half past} betyr «halvtime **over**». Gå én time tilbake.` } : undefined;
    const lesk = () => ({ type: "valg", sp: en("What time is it?"), fig: F.klokke(t, m, { anim: false }), svar: s, feil: feil(), sprak: "en", hint: hv ? "Hvilken time har klokka *passert*?" : "Den lange viseren peker rett opp. Se på den korte.", losning: los, hvis });
    const still = () => ({ type: "klokke", sp: `Still klokka: ${en(`It's ${s}.`)}`, svar: [t, m], steg: n > 2 ? 5 : 30, hint: hv ? `Den lange viseren skal peke rett ned. Den korte skal stå midt mellom ${t} og ${no12(t)}.` : "Den lange viseren skal peke rett opp.", losning: los });
    const norsk = () => ({ type: "valg", sp: `Hva betyr ${en(`It's ${s}`)}?`, svar: `Klokka er ${hv ? noKl(t, m) : klTall(t)}.`, feil: hv ? [`Klokka er halv ${klTall(t)}.`, `Klokka er ${klTall(t)}.`, `Klokka er halv ${klTall(no12(no12(t)))}.`] : [`Klokka er ${klTall(no12(t))}.`, `Klokka er halv ${klTall(t)}.`, `Klokka er ${klTall(forr)}.`], hint: hv ? "{en:Half past} betyr «en halvtime over»." : "{en:O'clock} bruker vi bare på hele timer.", losning: los, hvis: hv ? { [`Klokka er halv ${klTall(t)}.`]: `{en:Half past ${T20[t]}} er en halvtime *over* ${klTall(t)}. Da sier vi halv ${klTall(no12(t))} på norsk.` } : undefined });
    const hor = () => ({ type: "klokke", sp: "Lytt, og still klokka.", ...lytt(`It's ${s}.`), svar: [t, m], steg: n > 2 ? 5 : 30, hint: "Hørte du {en:o'clock} eller {en:half past}?", losning: los });
    const parr = () => { const l = r.trekk([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 4).map((x, i) => [x, n === 1 || i === 3 ? 0 : 30]); return { type: "par", sp: "Finn klokkeslettene som er like.", par: l.map(([a, b]) => [en(kl(a, b)), `${a}.${b ? 30 : "00"}`]), hint: "{en:Half past four} er 4.30.", losning: l.map(([a, b]) => `${en(kl(a, b))} = ${a}.${b ? 30 : "00"}`).join(", ") + "." }; };
    const over = () => { const nn = noKl(t, 30); return { type: "valg", sp: `Hvordan sier du «${nn}» på engelsk?`, svar: kl(t, 30), feil: [felle, kl(forr, 30), kl(no12(t), 0)], sprak: "en", hint: "Gå én time tilbake fra den norske timen.", losning: `«${stor1(nn)}» er en halvtime over ${klTall(t)}: ${en(kl(t, 30))}.`, hvis: { [felle]: "Husk trikset: én time tilbake!" } }; };
    const skriv = () => ({ type: "tekst", sp: r.sjanse(.5) ? "Skriv klokkeslettet på engelsk." : `Hva er klokka? Skriv det på engelsk. (På norsk: ${noKl(t, m)})`, fig: F.klokke(t, m, { anim: false }), svar: [s, `It's ${s}`, `It is ${s}`, ...(hv ? [`${T20[t]} thirty`, `It's ${T20[t]} thirty`, `${T20[t]}-thirty`] : [T20[t], `It's ${T20[t]}`])], sprak: "en", hint: hv ? "Det begynner med {en:half past}." : "Det slutter med {en:o'clock}.", losning: los });
    const dag = () => { const l = r.trekk(GJOR, 4).sort((a, b) => GJOR.indexOf(a) - GJOR.indexOf(b)), x = r.av(l), nv = r.av(NAVN), f = l.filter(y => y !== x), tk = y => kl(+y[2], +y[3]); return { type: "valg", sp: en(`When does ${nv} ${x[0].replace("my ", "").replace("brush teeth", "brush teeth")}?`), fig: F.tabell([["Time", "What?"], ...l.map(y => [`${y[2]}.${y[3] === "0" ? "00" : y[3]}`, en("I " + y[0])])]), svar: "At " + tk(x), feil: [...new Set([...(x[3] === "30" ? ["At " + kl(no12(+x[2]), 30)] : []), ...f.map(y => "At " + tk(y))])].filter(q => q !== "At " + tk(x)).slice(0, 3), sprak: "en", hint: `Finn ${en(x[0])} i tabellen.`, losning: `Det står ${x[2]}.${x[3] === "0" ? "00" : x[3]}, altså ${en("at " + tk(x))}.` }; };
    const hvorlenge = () => { const a = r.hel(1, 9), d = r.hel(1, 3), am = r.sjanse(.5) ? 30 : 0, b = a + d, [x, no, v] = r.av([["The film", "filmen", "starts"], ["The match", "kampen", "starts"], ["The party", "festen", "starts"], ["The lesson", "timen", "starts"]]); return { type: "tall", sp: en(`${x} starts at ${kl(a, am)} and ends at ${kl(b, am)}. How many hours is it?`), enhet: d === 1 ? "time" : "timer", svar: d, hint: "{en:Starts} betyr «begynner», og {en:ends} betyr «slutter».", losning: `Fra ${a}.${am || "00"} til ${b}.${am || "00"} er det ${d} ${d === 1 ? "time" : "timer"}.` }; };
    const halvtime = () => { const j = r.sjanse(.5), a = r.hel(1, 11); return { type: "tekst", sp: j ? en(`It's ${kl(a, 0)} now. What time is it in thirty minutes?`) : en(`It's ${kl(a, 30)} now. What time is it in thirty minutes?`), svar: j ? [kl(a, 30), "It's " + kl(a, 30), "It is " + kl(a, 30), T20[a] + " thirty", "It's " + T20[a] + " thirty"] : [kl(a + 1, 0), "It's " + kl(a + 1, 0), "It is " + kl(a + 1, 0), T20[a + 1]], sprak: "en", hint: "{en:In thirty minutes} betyr «om tretti minutter». Det er en halvtime.", losning: j ? `En halvtime over ${klTall(a)} er ${en(kl(a, 30))}.` : `Fra ${a}.30 går det en halvtime til ${a + 1}.00: ${en(kl(a + 1, 0))}.` }; };
    const setning = () => { const x = r.av(GJOR), maate = [x[0], ...({ "go to school": ["walk to school"], "go home": ["walk home"], "start school": ["begin school"], "have a shower": ["take a shower", "shower"], "do my homework": ["do homework"] }[x[0]] || []), ...(/^have (break|lunch|din)/.test(x[0]) ? [x[0].replace("have", "eat")] : [])]; return { type: "tekst", sp: `Skriv på engelsk: «Jeg ${x[1]} ${x[3] === "0" ? "klokka " + klTall(+x[2]) : noKl(+x[2], 30)}.»`, svar: maate.flatMap(q => [`I ${q} at ${kl(+x[2], +x[3])}.`, `I ${q} at ${T20[+x[2]]}${x[3] === "0" ? "" : " thirty"}.`]), sprak: "en", hint: `Begynn med ${en("I " + x[0] + " at …")}`, losning: en(`I ${x[0]} at ${kl(+x[2], +x[3])}.`) }; };
    return r.av({ 1: [lesk, still, norsk, parr], 2: [lesk, still, norsk, hor, parr], 3: [lesk, over, hor, dag, still], 4: [over, skriv, dag, norsk, still], 5: [skriv, setning, halvtime, hvorlenge, over] }[n])();
  },
  rask: (r, n) => { const t = r.hel(1, 12), m = n > 1 && r.sjanse(.6) ? 30 : 0; return { q: `${t}.${m || "00"}`, svar: kl(t, m), feil: [kl(no12(t), 30), kl(t === 1 ? 12 : t - 1, m), kl(t, m ? 0 : 30)].filter((x, i, l) => x !== kl(t, m) && l.indexOf(x) === i), sprak: "en" }; }
});

/* ---------- Klær og vær ---------- */
const KV = lagTema(`👕#T-shirt#T-skjorte#k#It is hot today, so I wear a [T-shirt|scarf|jacket].#Det er varmt i dag, så jeg har på meg T-skjorte.#You wear it on your body in the summer. It has short sleeves.
👖#trousers/pants#bukser#k#My blue [trousers|gloves|hats] have two pockets.#Den blå buksa mi har to lommer.#You wear them on your legs. In the USA they are called pants.
👗#dress#kjole#k#She wears a yellow [dress|boot|sock] to the party.#Hun har på seg en gul kjole på festen.#It looks like a long T-shirt and a skirt together.
🧥#jacket/coat#jakke#k#It's cold outside. Put on your [jacket|shorts|sandals]!#Det er kaldt ute. Ta på deg jakka!#You wear it over your jumper when you go outside.
🧦#socks#sokker#k#First you put on your [socks|gloves|hats], and then your shoes.#Først tar du på deg sokkene, og så skoene.#You wear them on your feet, inside your shoes.
👟#shoes#sko#k#Tie your [shoes|trousers|jumper], or you will fall!#Knyt skoene dine, ellers faller du!#You wear them on your feet when you walk outside.
🥾#boots#støvler#k#My [boots|gloves|socks] keep my feet dry in the rain.#Støvlene mine holder føttene tørre i regnet.#You wear them on your feet when it is wet or snowy.
🧣#scarf#skjerf#k#I have a warm [scarf|dress|sock] around my neck.#Jeg har et varmt skjerf rundt halsen.#You wear it around your neck when it is cold.
🧤#gloves#hansker#k#My fingers are cold. Where are my [gloves|boots|shorts]?#Fingrene mine er kalde. Hvor er hanskene mine?#You wear them on your hands when it is cold.
🧢#cap#caps#k#He wears a red [cap|sock|boot] on his head.#Han har en rød caps på hodet.#You wear it on your head, and it keeps the sun out of your eyes.
#jumper/sweater#genser#k#Grandma knitted this warm [jumper|boot|sandal] for me.#Bestemor har strikket denne varme genseren til meg.#It is warm and often made of wool. You wear it over your T-shirt.
🩳#shorts#shorts#k#In summer I wear [shorts|a scarf|gloves] and a T-shirt.#Om sommeren går jeg i shorts og T-skjorte.#They are short trousers for hot days.
☀️#sunny#sol / solfylt#v#It's [sunny|snowy|foggy]. Don't forget your sunglasses!#Det er sol. Ikke glem solbrillene!#The sky is blue, and you need sunglasses.
🌧️#rainy#regn / regnfullt#v#It's [rainy|sunny|hot], so take your umbrella.#Det er regnvær, så ta med paraplyen.#Water falls from the sky, and you need an umbrella.
❄️#snowy#snø / snøvær#v#It's [snowy|hot|sunny]. Let's build a snowman!#Det snør. La oss lage en snømann!#Everything is white, and you can go skiing.
💨#windy#mye vind#v#It's so [windy|sunny|dry] that my hat blew away!#Det blåser så mye at hatten min fløy av gårde!#The trees are moving, and it is a good day to fly a kite.
☁️#cloudy#overskyet#v#It's [cloudy|sunny|clear]. I can't see the sun.#Det er overskyet. Jeg kan ikke se sola.#The sky is grey, and you cannot see the sun, but it is not raining.
🌫️#foggy#tåkete#v#It's so [foggy|sunny|hot] that I can't see the house over there.#Det er så tåkete at jeg ikke kan se huset der borte.#You can almost not see anything. It is like walking in a cloud.
#winter#vinter#a#In [winter|summer|autumn] the lake is frozen, and we can skate.#Om vinteren er vannet frosset, og vi kan gå på skøyter.#It is the coldest season. December and January are in it.
🌱#spring#vår#a#In [spring|autumn|winter] the snow melts and the first flowers come.#Om våren smelter snøen, og de første blomstene kommer.#It is the season after winter. Many lambs are born.
#summer#sommer#a#In [summer|winter|autumn] the school is closed, and we swim in the sea.#Om sommeren er skolen stengt, og vi bader i havet.#It is the hottest season. June and July are in it.
🍂#autumn/fall#høst#a#In [autumn|spring|summer] the leaves turn red and yellow and fall down.#Om høsten blir bladene røde og gule og faller ned.#It is the season between summer and winter. In the USA they call it fall.`);
const KLED = R(`It's raining a lot today.#boots and a raincoat#sandals and shorts|a T-shirt and a cap|a swimsuit#Når det regner, trenger du støvler og regnjakke.
It's snowing, and it's very cold.#a warm jacket, a hat and gloves#shorts and a T-shirt|sandals and a cap|a swimsuit#Når det er snø og kaldt, trenger du varm jakke, lue og hansker.
It's thirty degrees, and the sun is shining.#shorts, a T-shirt and a cap#a jacket and a scarf|boots and gloves|a warm jumper#Tretti grader er veldig varmt. Da trenger du lette klær.
We are going skiing in the mountains.#warm trousers, gloves and a hat#a dress and sandals|shorts and a cap|a swimsuit#På ski trenger du varme klær og hansker.
We are going to swim in the sea.#a swimsuit and a towel#a scarf and gloves|boots and a jacket|a jumper and trousers#{en:Swimsuit} er badetøy, og {en:towel} er håndkle.
It's cold and windy, but it isn't raining.#a jacket and a scarf#shorts and sandals|a swimsuit|a T-shirt and a cap#Når det er kaldt og blåser, er jakke og skjerf lurt.
The grass is wet, and we are going for a walk.#boots#sandals|socks and no shoes|a swimsuit#I vått gress holder støvler deg tørr.`);
const vaerkart = r => { const S = r.trekk(["London", "Oslo", "Dublin", "Cardiff", "Bergen", "Edinburgh", "Belfast", "Tromsø"], 4), W = r.trekk(R("☀️#sunny#sol\n🌧️#rainy#regn\n❄️#snowy#snø\n💨#windy#vind\n☁️#cloudy#skyer\n🌫️#foggy#tåke"), 4); return { S, W, t: F.tabell([["City", "Weather"], ...S.map((s, i) => [s, W[i][0]])]) }; };
const vaerOpp = k => r => { const { S, W, t } = vaerkart(r), i = r.hel(0, 3); return k < 3 ? { type: "valg", sp: `Se på værkartet. ${en(`What's the weather like in ${S[i]}?`)}`, fig: t, svar: `It's ${W[i][1]}.`, feil: W.filter((_, j) => j !== i).map(x => `It's ${x[1]}.`), sprak: "en", hint: "{en:What's the weather like?} betyr «Hvordan er været?»", losning: `I ${S[i]} er det ${W[i][2]}: ${en(`It's ${W[i][1]}.`)}` } : k === 3 ? { type: "par", sp: "Se på værkartet. Hvordan er været i byene?", fig: t, par: S.map((s, j) => [s, `It's ${W[j][1]}.`]), sprak: "en", hint: "Finn byen i tabellen først.", losning: S.map((s, j) => `${s}: ${W[j][2]} = ${en(W[j][1])}`).join(", ") + "." } : { type: "tekst", sp: `Se på værkartet. Svar med en hel setning som begynner med ${en("It's")}\n${en(`What's the weather like in ${S[i]}?`)}`, fig: t, svar: [`It's ${W[i][1]}.`, `It is ${W[i][1]}.`, `It's ${W[i][1]} in ${S[i]}.`, `It is ${W[i][1]} in ${S[i]}.`, ...(W[i][1] === "snowy" ? ["It's snowing.", "It is snowing."] : W[i][1] === "rainy" ? ["It's raining.", "It is raining."] : [])], sprak: "en", hint: `Ordet begynner på **${W[i][1][0]}** og slutter på **y**.`, losning: en(`It's ${W[i][1]}.`) }; };
const kledOpp = k => r => { const x = r.av(KLED); return k < 4 || r.sjanse(.4) ? { type: "valg", sp: `Hva bør du ha på deg?\n${en(x[0])}`, svar: x[1], feil: L(x[2]), sprak: "en", hint: "Hvordan er været? Er det varmt, kaldt eller vått?", losning: x[3] } : (() => { const nv = r.av(NAVN), F1 = r.av(["red", "blue", "green", "yellow", "black", "white"]), F2 = r.av(["orange", "brown", "grey", "pink", "purple"]), [a, b, c] = r.trekk(["jacket", "scarf", "cap", "jumper", "T-shirt"], 3), t = `${nv} has a ${F1} ${a} and ${F2 === "orange" ? "an" : "a"} ${F2} ${b}. The ${c} is ${F1} too.`; const q = r.hel(0, 2); return { type: "valg", sp: en([`What colour is the ${b}?`, `What colour is the ${c}?`, `Which two things have the same colour?`][q]), fig: F.ark(en(t), { farge: "lilla" }), svar: [stor1(F2), stor1(F1), `The ${a} and the ${c}`][q], feil: [[stor1(F1), "It has no colour"], [stor1(F2), "It has no colour"], [`The ${a} and the ${b}`, `The ${b} and the ${c}`]][q], sprak: "en", hint: "{en:Too} betyr «også».", losning: `${en(t)} {en:Too} betyr at plagg nummer tre har samme farge som det første: ${en(F1)}.` }; })(); };
ferdighet({
  id: "e3-klar-ver", fag: "engelsk", trinn: 3, kap: SD, navn: "Klær, vær og årstider", ikon: "🌦️", om: "Hvordan er været, og hva skal du ha på deg?",
  forklar: () => [
    { t: "På engelsk begynner vi ofte med {en:It's …} når vi snakker om været. {en:It's sunny.} betyr «det er sol».", f: kort([["☀️", ["sunn", ["y", "rod"]]], ["🌧️", ["rain", ["y", "rod"]]], ["💨", ["wind", ["y", "rod"]]]]) },
    { t: "Se på mønsteret: Sett **y** bak {en:rain}, {en:wind}, {en:snow} og {en:cloud}, så har du værordet!", f: F.tabell([["Ting", "Vær"], [en("rain"), en("rainy")], [en("wind"), en("windy")], [en("snow"), en("snowy")], [en("cloud"), en("cloudy")]]) },
    { t: "De fire årstidene heter {en:spring}, {en:summer}, {en:autumn} og {en:winter}.", f: kort([["🌱", ["spring"]], ["☀️", ["summer"]], ["🍂", ["autumn"]], ["❄️", ["winter"]]], { s: 21 }) },
    { t: "Når du forteller hva du har på deg, sier du {en:I'm wearing …}: {en:I'm wearing a blue jacket.}", f: chat([["Ben", "It's cold today!"], ["Zara", "Yes, so I'm wearing a scarf and gloves."]]) },
    { t: "En vanlig feil er å si {en:a trousers}. Buksa har to bein, så på engelsk er ordet alltid i flertall.", f: rett("a trousers", "trousers", 34) }
  ],
  oppgave: (n, r) => ordOppg(KV, n, r, { gr: { k: "Klær", v: "Vær", a: "Årstider" }, unna: ["jacket jumper", "shoes boots socks", "trousers shorts", "rainy cloudy foggy windy snowy"], p: .4, egne: { 1: [vaerOpp(1), kledOpp(1)], 2: [vaerOpp(2), kledOpp(2)], 3: [vaerOpp(3), kledOpp(3)], 4: [kledOpp(4), vaerOpp(3)], 5: [vaerOpp(5), kledOpp(5)] } }),
  rask: ordRask(KV.filter(x => !/\//.test(x.no)))
});
}
