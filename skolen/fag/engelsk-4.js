/* Stjernereisen: engelsk, 4. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-4.js. */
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
const SA = "Snakk sammen", SB = "Lyd og stavemåte", SC = "Ord rundt deg", SD = "Tall og tid", SE = "Slik er språket bygd", SF = "Finn ut og forstå", SG = "Verden og deg";
const SAMT = lagSam({
  svar: `1#I've got a new bike!#Cool! What colour is it?#I've got a cold.|Goodbye, bike.|It's Monday.#viser at du er interessert, og stiller et spørsmål tilbake.#1
1#I love drawing.#Me too! What do you draw?#No, thank you.|I'm from Norway.|Yes, it is.#{en:Me too!} betyr «Jeg også!»#1
1#I don't like horror films.#Me neither. They're scary.#Me too, I love them.|Yes, please.|You're welcome.#{en:Me neither} betyr «Ikke jeg heller». Det sier vi når den andre har sagt noe med «ikke».#2
1#What did you do at the weekend?#I went swimming with my dad.#I'm going to swim on Saturday.|I like it, thanks.|It's a long week.#Spørsmålet handler om helga som *var*.#3
1#Do you want to join us?#Yes, I'd love to!#Yes, I am.|No, it isn't.|I joined yesterday.#{en:Join us} betyr «bli med oss».#4
2#My dog is ill today.#Oh no, I'm sorry to hear that.#Great! Well done! He must be happy.|Me too, I like dogs.|You're welcome.#sier vi når noen forteller noe trist.#5
2#I came first in the race!#Well done! You must be proud.#Oh dear, poor you. Does it hurt?|Hurry up!|I don't think so.#{en:Well done!} betyr «Bra jobba!»#6
2#I think this game is boring.#Shall we try another one?#Yes, it's a game.|I'm bored of you.|It's nine o'clock.#kommer med et forslag i stedet for å bli sur.#7
2#What's your favourite sport?#I like handball best. What about you?#Yes, I do. I play it every single day.|It's a ball.|No, I'm not.#svarer og sender spørsmålet tilbake med {en:What about you?}#8
2#Can I say something?#Of course. Go ahead.#No, it's my turn for ever.|Yes, you're something.|I said nothing yesterday.#{en:Go ahead} betyr «Vær så god» eller «Bare snakk i vei».#9
3#Guess what! We're getting a kitten!#Really? What are you going to call it?#Yes, I guess.|It's a cat.|I had fish for dinner.#{en:Really?} betyr «Er det sant?» og viser at du hører etter.#10
3#I think summer is better than winter.#I see what you mean, but I prefer winter.#You're wrong. Everybody knows summer is best.|Summer is in June.|I prefer, thank you.#sier at du er uenig på en vennlig måte.#11
3#Sorry, were you talking to me?#Yes, I asked if you want to play.#No, I'm not sorry.|Yes, I can talk in two languages.|I was in Spain.#forteller hva du sa, siden den andre ikke hørte det.#12
3#I'm a bit nervous about the play tonight.#You'll be great. I'll clap for you!#Yes, it's a play.|You should be. It's a very hard play.|I'm nervous of plays.#er vennlig og gir mot.#13
3#Anyway, I have to go now. My mum is waiting.#OK, talk to you later!#No, you don't have a mum.|Who is waiting for what?|Nice to meet you.#{en:Anyway, I have to go} er en høflig måte å avslutte på. Da sier du ha det.#14
4#I've never tried skiing.#You should! It's great fun. I can show you.#Never again.|I've tried it never.|Yes, please. It was very good yesterday.#gir et råd og tilbyr hjelp.#15
4#Would you rather have a dragon or a robot?#A dragon, because I want to fly. And you?#Yes, I would.|I rather a lot.|Neither is a robot.#velger, sier hvorfor med {en:because} og spør tilbake.#16
4#My brother broke my model plane.#That's a pity. Can you fix it?#Good for him! He must be very happy.|Planes are fast.|That's a pretty.#{en:That's a pity} betyr «Så synd».#17
4#I'm sorry I shouted at you.#That's OK. Let's be friends again.#You're welcome to shout at me every day.|I'm fine, how old are you?|Yes, I shouted it.#godtar unnskyldningen.#18
5#In my opinion, homework should be shorter.#Good point. But it helps me remember.#My opinion is long.|Shorter than who?|In my opinion, yes it is.#{en:Good point} betyr «Godt poeng». Så kan du si hva du selv mener.#19
5#You look a bit quiet today. Is everything all right?#Not really. I had an argument with my best friend.#Yes, everything is on the right side of my desk.|Quiet, please.|I look with my eyes.#er ærlig og forteller hva som er galt.#20
5#Speaking of holidays, where are you going this summer?#We're going to visit my aunt in Bergen.#I speak Norwegian.|This summer is a holiday.|We went to my aunt in Bergen last summer.#{en:Speaking of …} bruker vi når vi vil over på noe som ligner. Spørsmålet handler om sommeren som *kommer*.#21`,
  fraser: `1#Me [too|two|to]!#Jeg også!
1#What [about|at|around] you?#Hva med deg?
1#That sounds [fun|sun|run]!#Det høres gøy ut!
2#[Really|Ready|Early]? Tell me more!#Er det sant? Fortell mer!
2#I [think|thing|thank] you're right.#Jeg tror du har rett.
2#It's your [turn|town|tune].#Det er din tur.
2#Let's [play|please|place] something else.#La oss leke noe annet.
3#Well [done|do|gone]!#Bra jobba!
3#I don't [agree|angry|argue] with you.#Jeg er ikke enig med deg.
3#What do you [mean|mine|men]?#Hva mener du?
3#[Guess|Guest|Dress] what I found!#Gjett hva jeg fant!
3#I'm sorry to [hear|here|hair] that.#Det var leit å høre.
4#I'd [rather|father|other] stay at home.#Jeg vil heller være hjemme.
4#Can I [join|jump|joke] in?#Kan jeg bli med?
4#Sorry, I didn't [mean|meet|mind] to.#Beklager, det var ikke meningen.
4#In my [opinion|onion|open], cats are the best pets.#Etter min mening er katter de beste kjæledyrene.
5#Please don't [interrupt|interest|invite] me.#Vær så snill, ikke avbryt meg.
5#Could you [explain|expect|explode] the rules again?#Kan du forklare reglene en gang til?
5#I've [changed|charged|chased] my mind.#Jeg har ombestemt meg.
5#It was nice [talking|taking|walking] to you.#Det var hyggelig å snakke med deg.`,
  sit: `2#Vennen din forteller om helga. Du vil vise at du er interessert.#Really? What happened then?#Stop talking, please.|My weekend was much better than yours.#er et oppfølgingsspørsmål. Det viser at du lytter.
2#To andre leker, og du vil være med.#Can I join in?#Give me that ball!|Go away!#betyr «Kan jeg bli med?»
3#Du er uenig, men vil være vennlig.#I'm not sure I agree. I think it's too big.#That's stupid.|You're always wrong. Nobody agrees with you.#betyr «Jeg er ikke sikker på om jeg er enig».
3#En i gruppa har ikke sagt noe ennå. Du vil at alle skal få snakke.#What do you think, Amir?#Amir, you never talk.|Nobody asked Amir.#inviterer en annen inn i samtalen. Det er en fin samtaleregel.
3#Dere begynte å snakke samtidig.#Sorry, you go first.#Quiet! I'm talking!|I go, you sorry.#lar den andre få ordet.
4#Du må gå, men vil avslutte samtalen på en fin måte.#I have to go now, but it was nice talking to you.#Bye. You talk too much.|I'm going to be nice.#sier at du må gå, og at det var hyggelig.
4#Vennen din har mistet favorittlua si og er lei seg.#Oh no! Shall I help you look for it?#It was an ugly hat anyway. Forget about it!|I have two hats.#viser at du bryr deg, og tilbyr hjelp.
4#Du kom til å si noe som gjorde vennen din lei seg.#I'm sorry. I didn't mean to hurt you.#It was only a joke. Don't be such a baby!|You're welcome.#er en ordentlig unnskyldning.
5#Du forstod ikke helt hva den andre mente.#Do you mean that we should start again?#Whatever.|You are not clear, so I'm leaving.#sjekker om du har forstått riktig.
5#Du vil bytte tema på en naturlig måte.#By the way, did you see the snow this morning?#Snow. Now.|Stop. New thing.#{en:By the way} betyr «forresten».`,
  dialog: `2#Etter helga#Hi, B! How was your weekend?#It was great! I went to the zoo.#Really? What did you like best?#The penguins. They walked right past me!#Wow! I love penguins, too.
2#Kan jeg bli med?#Hi! What are you playing?#It's a treasure hunt. Do you want to join in?#Yes, please! What do I do?#You have to find the next clue.#OK. Let's look under the tree!
3#Uenige om filmen#Did you like the film?#No, not really. It was too long.#I see what you mean, but the ending was funny!#That's true. The dancing cow was great.#Shall we watch it again?#Ha ha, no thanks!
3#En trist dag#Hi, A. You look sad. What's wrong?#My best friend is moving to another town.#Oh, I'm sorry to hear that.#Thanks. I'm going to miss her.#You can still call her every day.#Yes, that's a good idea.
4#Planer for lørdag#Would you like to come to my house on Saturday?#I'd love to, but I'm busy in the morning.#What about two o'clock?#Two o'clock is perfect. Shall I bring a game?#Yes, bring the one with the frogs!
4#Hvem begynner?#Whose turn is it?#I think it's yours.#No, I started last time.#Oh, you're right. Then I'll go first.#Good luck!
5#Etter krangelen#Can I talk to you for a minute?#OK. What is it?#I'm sorry I laughed at your drawing. It wasn't kind.#Thank you for saying that. I was a bit hurt.#Can we be friends again?#Of course. Do you want to draw something together?
5#Forslag til klassetur#I think we should go to the science museum.#Why do you think so?#Because you can try everything yourself.#Good point. But is it open on Mondays?#I'm not sure. Let's check the website.`
});
ferdighet({
  id: "e4-samtale", fag: "engelsk", trinn: 4, kap: SA, navn: "En god samtale", ikon: "💬", om: "Vis at du lytter, spør tilbake og vær uenig på en fin måte.",
  forklar: () => [
    { t: "En samtale er som å kaste ball. Den ene kaster, og den andre kaster *tilbake*. Svarer du bare {en:Yes}, stopper ballen!", f: chat([["Ella", "Do you like football?"], ["Kofi", "Yes."], ["Ella", "…"]]) },
    { t: "Send ballen tilbake med {en:What about you?} eller {en:And you?}", f: chat([["Ella", "Do you like football?"], ["Kofi", "Yes, I play every day. What about you?"], ["Ella", "I like it, but I prefer dancing!"]]) },
    { t: "Vis at du lytter! {en:Really?} betyr «Er det sant?», og {en:Me too!} betyr «Jeg også!»", f: chat([["Sam", "We saw a moose in the garden!"], ["Ivy", "Really? What did you do?"]]) },
    { t: "Har den andre sagt noe med *ikke*, svarer du {en:Me neither}. Det betyr «Ikke jeg heller».", f: F.tabell([["Den andre sier", "Du sier"], [en("I like snow."), en("Me too!")], [en("I don't like snow."), en("Me neither.")]]) },
    { t: "Det er lov å være uenig! Si det bare vennlig: {en:I see what you mean, but …} betyr «Jeg skjønner hva du mener, men …»", f: rett("You're wrong!", "I see what you mean, but …", 22) },
    { t: "Tre gode samtaleregler: Snakk etter tur. Hør på den andre. Still et spørsmål til.", f: punkter(["Snakk etter tur", "Hør på den andre", "Still et spørsmål til"], { f: "gronn" }) }
  ],
  oppgave: (n, r) => samOppg(SAMT, n, r)
});

/* ---------- Butikk og kafé ---------- */
const VARE = R(`🥪#a cheese sandwich#cheese sandwich#3#et smørbrød med ost
🍲#a bowl of soup#bowl of soup#4#en skål suppe
🍕#a slice of pizza#slice of pizza#3#et pizzastykke
🍰#a piece of cake#piece of cake#2#et kakestykke
🧃#an orange juice#orange juice#2#en appelsinjuice
🥛#a glass of milk#glass of milk#1#et glass melk
☕#a hot chocolate#hot chocolate#2#en varm sjokolade
🍎#an apple#apple#1#et eple
🍦#an ice cream#ice cream#2#en is
🥗#a salad#salad#5#en salat
🍟#a bag of chips#bag of chips#3#en pose pommes frites
🧁#a muffin#muffin#2#en muffins`);
const pund = v => "£" + (v % 1 ? v.toFixed(2) : v), meny = (l, pr) => F.tabell([["Menu", ""], ...l.map((x, i) => [x[0] + " " + en(stor1(x[2])), pund(pr[i])])]);
const menyOpp = k => r => {
  const l = r.trekk(VARE, k < 3 ? 4 : 5), pr = l.map(x => +x[3] + (k > 1 && r.sjanse(.5) ? .5 : 0)), [a, b] = r.trekk(l.map((_, i) => i), 2), f = meny(l, pr), nv = r.av(NAVN), sum = pr[a] + pr[b], ant = s => [...new Set([s + 1, s - 1, s + .5, s + 2].filter(v => v > 0 && v !== s))].slice(0, 3).map(pund), ord = i => l[i][2];
  const pris = () => ({ type: "valg", sp: en(`How much is ${l[a][1]}?`).replace("is a ", "is the ").replace("is an ", "is the "), fig: f, svar: pund(pr[a]), feil: [...new Set(pr.filter(v => v !== pr[a]).map(pund))].concat(ant(pr[a])).filter((v, i, m) => v !== pund(pr[a]) && m.indexOf(v) === i).slice(0, 3), hint: `Finn ${en(ord(a))} i menyen.`, losning: `${stor1(l[a][4])} koster ${pund(pr[a])}. £ er tegnet for pund.` });
  const to2 = () => ({ type: "valg", sp: `${nv} bestiller: ${en(`Can I have ${l[a][1]} and ${l[b][1]}, please?`)} Hvor mye koster det?`, fig: f, svar: pund(sum), feil: ant(sum), hint: "Finn de to prisene, og legg dem sammen.", losning: `${pund(pr[a])} + ${pund(pr[b])} = ${pund(sum)}.` });
  const billig = () => { const m = Math.min(...pr), M = Math.max(...pr), bi = r.sjanse(.5), v = bi ? m : M; if (pr.filter(x => x === v).length > 1) return pris(); const i = pr.indexOf(v); return { type: "valg", sp: en(bi ? "What is the cheapest thing on the menu?" : "What is the most expensive thing on the menu?"), fig: f, svar: stor1(ord(i)), feil: r.trekk(l.map((_, j) => j).filter(j => j !== i), 3).map(j => stor1(ord(j))), sprak: "en", hint: bi ? "{en:Cheapest} betyr «billigst»." : "{en:Most expensive} betyr «dyrest».", losning: `${stor1(l[i][4])} koster ${pund(v)}. Det er ${bi ? "billigst" : "dyrest"}.` }; };
  const igjen = () => { const bet = sum <= 5 ? 5 : 10; if (sum >= bet) return to2(); const rest = bet - sum; return { type: "valg", sp: en(`${nv} buys ${l[a][1]} and ${l[b][1]}, and pays with a £${bet} note. How much change does ${nv} get?`), fig: f, svar: pund(rest), feil: [...new Set([rest + 1, rest - 1, sum, rest + .5].filter(v => v > 0 && v !== rest))].slice(0, 3).map(pund), hint: "{en:Note} er seddel, og {en:change} er vekslepenger.", losning: `Det koster ${pund(pr[a])} + ${pund(pr[b])} = ${pund(sum)}. ${pund(bet)} − ${pund(sum)} = ${pund(rest)}.` }; };
  const bestill = () => ({ type: "tekst", sp: `Du vil ha ${l[a][4]}. Bestill høflig på engelsk. Begynn med ${en("Can I have")}`, fig: em(l[a][0]), svar: [`Can I have ${l[a][1]}, please?`, `Can I have ${l[a][1]} please?`, `Please can I have ${l[a][1]}?`, `Can I please have ${l[a][1]}?`], sprak: "en", hint: `Det heter ${en(l[a][1])}. Husk {en:please} til slutt.`, losning: en(`Can I have ${l[a][1]}, please?`) });
  return r.av({ 1: [pris, pris, billig], 2: [pris, billig, to2], 3: [to2, billig, to2], 4: [to2, bestill, igjen], 5: [igjen, bestill, igjen] }[k])();
};
const BUTIKK = lagSam({
  svar: `1#Can I help you?#Yes, please. I'm looking for a cap.#You're welcome.|Yes, I can help you with your homework.|No, it's a cap.#{en:Can I help you?} er det de som jobber i butikken, sier først.#1
1#How much is this ball?#It's four pounds.#It's four years old.|It's blue and white.|It's on Friday.#{en:How much} spør om prisen.#2
1#Anything else?#No, that's all, thank you.#No, I'm not.|Yes, it is.|I'm nine.#{en:Anything else?} betyr «Noe annet?»#3
1#Here you are.#Thank you very much!#Here I am, by the door.|You are here.|How much is me?#Når du får noe, sier du takk.#4
2#What would you like to drink?#Apple juice, please.#A sandwich, please.|I drink every day.|Yes, I would.#{en:Drink} betyr «drikke», så svaret må være noe å drikke.#5
2#What size are you?#I'm a medium.#I'm nine years old.|It's too expensive.|I'm in Norway.#{en:Size} betyr «størrelse». {en:Medium} er middels.#6
2#Would you like milk in your tea?#Yes, please. Just a little.#Yes, I would tea.|No, I'm a coffee.|It's in the cup.#{en:Just a little} betyr «bare litt».#7
2#Can I try it on?#Of course. The changing room is over there.#Of course. It's in the bag with the chips.|No, it's Monday.|Yes, you can fly.#{en:Try on} er å prøve klær. {en:Changing room} er prøverom.#8
3#Is this bag too expensive?#Yes, a bit. Have you got a cheaper one?#Yes, it's very cheap. I'll take two!|No, it's on Monday.|It's a bag.#{en:Expensive} er dyr, og {en:cheaper} er billigere.#9
3#Do these shoes fit?#No, they're too small.#No, they're too green.|Yes, they're feet.|Yes, it fits a shoe.#{en:Fit} betyr «passe» i størrelse.#10
3#Is it for here or to take away?#To take away, please.#It's Tuesday.|I'm here.|Take it easy.#{en:Take away} betyr at du tar maten med deg.#11
3#Would you like to pay by card?#No, I'll pay in cash.#Yes, I like cards.|No, I'll pay tomorrow, bye.|It's a birthday card.#{en:Cash} er kontanter, altså sedler og mynter.#12
4#I'm afraid we're out of strawberry ice cream.#That's OK. I'll have vanilla instead.#Don't be afraid. It's only ice cream.|Let's go outside.|Strawberries are red.#{en:We're out of …} betyr «vi er tomme for». {en:Instead} betyr «i stedet».#13
4#Excuse me, this isn't what I ordered.#I'm so sorry. I'll change it for you.#You're welcome.|Yes, it's in order.|Excuse you.#{en:Ordered} betyr «bestilte». Da må det byttes.#14
4#Could I have the bill, please?#Certainly. I'll be right back with it.#Bill isn't here today. He is on holiday.|Yes, he can.|It's a nice name.#{en:The bill} er regningen. Det er ikke en person her!#15
5#Do you have any allergies?#Yes, I can't eat nuts.#Yes, I like nuts.|No, I'm not hungry.|I have two, thank you.#{en:Allergies} er allergier. Da sier du hva du ikke tåler.#16
5#There's a hole in this jumper. Can I have my money back?#Have you got the receipt?#Have you got a jumper?|Yes, it's very warm and soft.|No, it's my money.#{en:Receipt} betyr «kvittering».#17`,
  fraser: `1#How [much|many|long] is it?#Hvor mye koster det?
1#Can I [have|has|hat] a glass of water, please?#Kan jeg få et glass vann, takk?
1#Here you [are|is|am].#Vær så god.
2#I'd [like|look|lick] a sandwich, please.#Jeg vil gjerne ha et smørbrød, takk.
2#It's too [expensive|explain|sensitive].#Det er for dyrt.
2#That's [all|tall|ball], thank you.#Det var alt, takk.
3#Keep the [change|chance|chain].#Behold vekslepengene.
3#What [size|sign|side] is this T-shirt?#Hvilken størrelse er denne T-skjorta?
3#Can I [try|cry|fly] these shoes on?#Kan jeg prøve disse skoene?
3#Is there a [table|cable|label] for four?#Er det et bord til fire?
4#The soup [smells|smiles|sells] delicious!#Suppa lukter kjempegodt!
4#Could we have the [bill|ball|bell], please?#Kan vi få regningen, takk?
4#Is this [cheaper|cheeper|chapter] than the red one?#Er denne billigere enn den røde?
5#I'm [allergic|electric|alarming] to eggs.#Jeg er allergisk mot egg.
5#Have you got this in a [bigger|begin|beggar] size?#Har dere denne i en større størrelse?`,
  sit: `2#Du finner ikke det du leter etter i butikken.#Excuse me, where can I find the pencils?#Where are you, pencils?|Pencils! Now!#er høflig og sier hva du leter etter.
3#Du vil vite hva brusen koster.#How much is the lemonade?#How many is the lemonade?|How old is the lemonade?#Vi bruker {en:how much} når vi spør om pris.
3#Buksa er for stor.#Have you got a smaller size?#Have you got a cheaper size?|Have you got a bigger size?#{en:Smaller} betyr «mindre».
4#Du er på kafé med tre venner og vil sitte.#A table for four, please.#Four tables, please.|A table for three, please.#Du og tre venner er fire personer.
4#Du er mett, og servitøren spør om du vil ha mer.#No, thank you. I'm full.#No, thank you. I'm hungry.|Yes, I'm fool.#{en:Full} betyr «mett» her.
5#Du fikk feil pizza.#Excuse me, I think I ordered the one without onions.#This pizza is stupid.|I'm a pizza without onions.#forklarer feilen på en høflig måte.`,
  dialog: `2#I lekebutikken#Hello! Can I help you?#Yes, please. I'm looking for a present for my sister.#How old is she?#She's six.#What about this puzzle? It's five pounds.#Perfect! I'll take it.
2#På kafeen#Hi! What would you like?#I'd like a hot chocolate, please.#Anything else?#Yes, a muffin, please.#That's four pounds, please.#Here you are.
3#I skobutikken#Excuse me, can I try these boots on?#Of course. What size are you?#I think I'm a size 34.#Here you are. Do they fit?#No, they're a bit too small.#I'll find you a bigger pair.
4#På restauranten#Are you ready to order?#Yes. Can I have the tomato soup, please?#Would you like bread with that?#Yes, please. Are there any nuts in it?#No, there are no nuts in our bread.#Great, then I'll have some bread, too.
5#Et bytte i butikken#Hello, I bought this torch yesterday, but it doesn't work.#Oh dear. Have you got the receipt?#Yes, here it is.#Thank you. Would you like a new one or your money back?#A new one, please. We're going camping!`,
  egne: { 1: [menyOpp(1)], 2: [menyOpp(2)], 3: [menyOpp(3)], 4: [menyOpp(4)], 5: [menyOpp(5)] }
});
ferdighet({
  id: "e4-butikk", fag: "engelsk", trinn: 4, kap: SA, navn: "I butikken og på kafé", ikon: "🛍️", om: "Bestill mat, spør om prisen og les menyen.",
  forklar: () => [
    { t: "Når du skal bestille, sier du {en:Can I have …, please?} eller {en:I'd like …, please.} Glem ikke {en:please}, det sier de nesten alltid i Storbritannia!", f: chat([["Waiter", "What would you like?"], ["You", "Can I have a hot chocolate, please?"]]) },
    { t: "Vil du vite prisen? Spør {en:How much is it?} Det betyr «Hvor mye koster det?»", f: chat([["You", "How much is this ball?"], ["Shop assistant", "It's four pounds."]]) },
    { t: "I Storbritannia betaler de med **pund** (£) og **pence** (p). Hundre pence er ett pund. £2.50 leser vi {en:two pounds fifty}.", f: kort([["£2.50", ["two pounds fifty"]]], { s: 20 }) },
    { t: "En vanlig feil er å si {en:I want a sandwich!} Det høres ut som en ordre. {en:I'd like …} er mye høfligere.", f: rett("I want a sandwich!", "I'd like a sandwich, please.", 21) },
    { t: "Gir noen deg noe, sier de {en:Here you are}. Da svarer du {en:Thank you!}", f: chat([["Waiter", "Here you are."], ["You", "Thank you!"]]) }
  ],
  oppgave: (n, r) => samOppg(BUTIKK, n, r)
});

/* ---------- Byen og veien ---------- */
const BY = lagTema(`🏥#hospital#sykehus#b#The ambulance is driving to the [hospital|bakery|cinema].#Ambulansen kjører til sykehuset.#Doctors and nurses work here and help people who are ill.
🏫#school#skole#b#We learn to read and write at [school|the station|the beach].#Vi lærer å lese og skrive på skolen.#Children go here to learn.
🏦#bank#bank#b#You can keep your money in a [bank|bakery|library].#Du kan ha pengene dine i en bank.#People keep their money here.
📚#library#bibliotek#b#You can borrow books at the [library|supermarket|pool].#Du kan låne bøker på biblioteket.#You can borrow books here, but please be quiet.
🎬#cinema#kino#b#We are going to watch a film at the [cinema|chemist|station].#Vi skal se en film på kino.#You sit in the dark here and watch a film on a big screen.
🛒#supermarket#dagligvarebutikk#b#Dad buys milk and bread at the [supermarket|hospital|museum].#Pappa kjøper melk og brød i dagligvarebutikken.#You can buy all kinds of food here.
🚉#station#stasjon#b#The train leaves from the [station|airport|church].#Toget går fra stasjonen.#You wait for the train here.
✈️#airport#flyplass#b#Our plane lands at the [airport|station|bridge].#Flyet vårt lander på flyplassen.#Planes land here.
⛪#church#kirke#b#The bells are ringing in the old [church|bus|chemist].#Klokkene ringer i den gamle kirka.#This old building often has a tower with bells.
🏛️#museum#museum#b#There is a dinosaur skeleton in the [museum|bakery|taxi].#Det er et dinosaurskjelett på museet.#You can look at very old things here.
🥐#bakery#bakeri#b#It smells of fresh bread in the [bakery|bank|station].#Det lukter nybakt brød i bakeriet.#Somebody makes bread and buns here early in the morning.
💊#chemist/pharmacy#apotek#b#Mum is buying medicine at the [chemist|cinema|school].#Mamma kjøper medisin på apoteket.#You can buy medicine here.
🚌#bus#buss#t#We wait for the [bus|bridge|boat] at the bus stop.#Vi venter på bussen på busstoppet.#It is big, and it takes many people through the town. It stops so that they can get on and off.
🚆#train#tog#t#The [train|taxi|bike] goes on rails.#Toget går på skinner.#It is long and goes on rails.
🚲#bike/bicycle#sykkel#t#Remember your helmet when you ride your [bike|bus|train].#Husk hjelmen når du sykler.#It has two wheels, and you use your legs to make it go.
🚕#taxi/cab#drosje#t#Grandma took a [taxi|bridge|station] home because it was late.#Bestemor tok drosje hjem fordi det var sent.#It is a car. You pay the driver to take you home.
⛴️#ferry#ferge#t#The [ferry|train|taxi] takes cars across the fjord.#Ferga frakter biler over fjorden.#It is a big boat that carries cars and people.
🚦#traffic lights#trafikklys#v#Stop! The [traffic lights|streets|corners] are red.#Stopp! Trafikklyset er rødt.#They are red, yellow and green, and they tell the cars when to stop.
🌉#bridge#bru#v#We walked across the [bridge|bakery|corner] to the other side of the river.#Vi gikk over brua til den andre siden av elva.#It takes you over a river without getting wet.
#street#gate#v#There are many shops in this [street|bike|ferry].#Det er mange butikker i denne gata.#It is a road in a town, with houses on both sides.
#pavement/sidewalk#fortau#v#Walk on the [pavement|roof|train], not in the road.#Gå på fortauet, ikke i veien.#People walk here, next to the road. In the USA they call it a sidewalk.
#corner#hjørne#v#The café is on the [corner|cooker|bridge] of the street.#Kafeen er på hjørnet av gata.#Two streets meet here.
#zebra crossing#fotgjengerfelt#v#Always cross the road at the [zebra crossing|bus stop|corner].#Gå alltid over veien i fotgjengerfeltet.#It has black and white stripes on the road, but it isn't an animal.`);
const STEDER = R("🏥#hospital#sykehuset\n🏫#school#skolen\n🏦#bank#banken\n📚#library#biblioteket\n🎬#cinema#kinoen\n🏊#swimming pool#svømmehallen\n🚉#station#stasjonen\n🌳#park#parken\n🥐#bakery#bakeriet\n🏛️#museum#museet\n⛪#church#kirka\n🛒#supermarket#butikken");
// Kart sett ovenfra: en hovedgate opp, tre tverrgater, og et sted i hver ende
const bykart = (l, vei = -1) => { const y = [196, 126, 56], v = '#8d89a6', x0 = 170; let s = `<rect x="150" y="14" width="40" height="252" fill="${v}"/>` + y.map(q => `<rect x="74" y="${q - 14}" width="192" height="28" fill="${v}"/>`).join("") + `<path d="M170 20 V262" stroke="#fff" stroke-width="2.5" stroke-dasharray="9 8" opacity=".8"/>`; l.forEach((e, i) => { const h = i % 2, q = y[Math.floor(i / 2)]; s += `<rect x="${h ? 270 : 6}" y="${q - 31}" width="64" height="62" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="${h ? 302 : 38}" y="${q + 14}" font-size="38" text-anchor="middle">${e}</text>`; }); s += `<circle cx="170" cy="258" r="11" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="3"/><path d="M170 240 l-9 11 h18 Z" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="2.5"/>`; if (vei >= 0) { const q = y[Math.floor(vei / 2)]; s += A.tegn(`<path d="M170 238 V${q} H${vei % 2 ? 258 : 82}" fill="none" stroke="${FARGE.rod}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`, .3, 1.8); } return F.svg(340, 274, s, { alt: "Et kart med en hovedgate og tre tverrgater. Du står nederst.", maks: 380 }); };
const NTE = ["first", "second", "third"], NTN = ["første", "andre", "tredje"];
const kartOpp = k => r => {
  const l = r.trekk(STEDER, 6), i = k < 2 ? r.hel(0, 3) : r.hel(0, 5), g = Math.floor(i / 2), h = i % 2, side = h ? "right" : "left", rute = r.av([`Take the ${NTE[g]} street on the ${side}.`, g === 0 ? `Turn ${side} at the first corner.` : `Go straight on and take the ${NTE[g]} street on the ${side}.`]), andre = l.filter((_, j) => j !== i), f = bykart(l.map(x => x[0])), los = { t: `${en(rute)} Det er den ${NTN[g]} gata til ${h ? "høyre" : "venstre"}. Der ligger ${l[i][2]}.`, f: bykart(l.map(x => x[0]), i) };
  if (k < 3 || k === 3 && r.sjanse(.5)) return { type: "valg", sp: `Du står ved den gule prikken. Følg veien. Hvor kommer du?\n${en(rute)}`, fig: f, svar: `The ${l[i][1]}`, feil: r.trekk(andre, 3).map(x => `The ${x[1]}`), sprak: "en", hint: `{en:Left} er venstre, og {en:right} er høyre. ${en(stor1(NTE[g]))} betyr «${NTN[g]}».`, losning: los };
  if (k === 3) { const m = l[h ? i - 1 : i + 1]; return { type: "valg", sp: en(`What is opposite the ${m[1]}?`), fig: f, svar: `The ${l[i][1]}`, feil: r.trekk(l.filter(x => x !== l[i] && x !== m), 3).map(x => `The ${x[1]}`), sprak: "en", hint: "{en:Opposite} betyr «rett overfor», på den andre siden.", losning: `${stor1(l[i][2])} ligger på den andre siden av hovedgata: ${en(`The ${l[i][1]} is opposite the ${m[1]}.`)}` }; }
  if (k === 4) return { type: "valg", sp: `Du vil til ${l[i][2]}. Hvilken veibeskrivelse er riktig?`, fig: f, svar: `Take the ${NTE[g]} street on the ${side}.`, feil: [`Take the ${NTE[g]} street on the ${h ? "left" : "right"}.`, `Take the ${NTE[(g + 1) % 3]} street on the ${side}.`, `Take the ${NTE[(g + 2) % 3]} street on the ${h ? "left" : "right"}.`], sprak: "en", hint: "Hvor mange gater må du gå forbi? Og er det til venstre eller til høyre?", losning: los };
  return { type: "fyll", sp: `Noen spør deg om veien til ${l[i][2]}. Skriv det som mangler.`, fig: f, tekst: `Take the [${NTE[g]}] street on the [${side}].`, sprak: "en", hint: "Bruk {en:first, second} eller {en:third}, og {en:left} eller {en:right}.", losning: los };
};
ferdighet({
  id: "e4-vei", fag: "engelsk", trinn: 4, kap: SA, navn: "Byen og veien", ikon: "🗺️", om: "Steder i byen, og hvordan du finner fram.",
  forklar: () => [
    { t: "Har du gått deg bort? Spør {en:Excuse me, how do I get to the station?} Det betyr «Unnskyld, hvordan kommer jeg meg til stasjonen?»", f: chat([["You", "Excuse me, how do I get to the station?"], ["Mr Khan", "Take the second street on the left."]]) },
    { t: "{en:Left} er venstre, og {en:right} er høyre. Triks: Hold opp venstre hånd med håndbaken mot deg og tommelen rett ut. Den lager en **L** for {en:left}!", f: F.svg(330, 92, F.linje(120, 46, 30, 46, { f: "bla", b: 8, pil: true }) + F.linje(210, 46, 300, 46, { f: "rod", b: 8, pil: true }) + F.tx(75, 26, "left", { s: 24, f: "bla" }) + F.tx(255, 26, "right", { s: 24, f: "rod" }) + F.tx(75, 80, "venstre", { s: 18 }) + F.tx(255, 80, "høyre", { s: 18 })) },
    { t: "Her er veien: {en:Take the second street on the left.} Gå forbi den første gata, og ta den andre til venstre.", f: bykart(["🏥", "🏦", "🚉", "📚", "🎬", "🌳"], 2) },
    { t: "{en:Straight on} betyr «rett fram», og {en:opposite} betyr «rett overfor». På kartet er stasjonen {en:opposite the library}.", f: bykart(["🏥", "🏦", "🚉", "📚", "🎬", "🌳"]) },
    { t: "Vær høflig: Begynn med {en:Excuse me}, og takk for hjelpen til slutt!", f: chat([["You", "Thank you for your help!"], ["Mr Khan", "You're welcome. Have a nice day!"]]) }
  ],
  oppgave: (n, r) => ordOppg(BY, n, r, { gr: { b: "Bygninger", t: "Kjøretøy og båter", v: "Veien" }, unna: ["street pavement corner zebra_crossing", "supermarket bakery chemist", "station airport", "bus train taxi bike ferry"], p: .5, egne: { 1: [kartOpp(1)], 2: [kartOpp(2)], 3: [kartOpp(3)], 4: [kartOpp(4)], 5: [kartOpp(5)] } }),
  rask: ordRask(BY)
});

/* ---------- Engelsk på nettet ---------- */
const NETTORD = lagTema(`🖥️#screen#skjerm#t#Don't sit so close to the [screen|password|email].#Ikke sitt så nær skjermen.#You look at this part of a computer, a tablet or a phone.
⌨️#keyboard#tastatur#t#You type letters on the [keyboard|screen|link].#Du skriver bokstaver på tastaturet.#It has all the letters on it, and you type with it.
🖱️#mouse#datamus#t#Click on the picture with the [mouse|printer|password].#Klikk på bildet med datamusa.#You move it with your hand to point at things on the screen. It is also the name of a small animal.
🖨️#printer#skriver#t#Our [printer|mouse|website] has no more paper.#Skriveren vår har ikke mer papir.#It puts your text and pictures on paper.
🔑#password#passord#n#Never tell anyone your [password|keyboard|screen].#Fortell aldri passordet ditt til noen.#It is a secret word that opens your account.
📧#email#e-post#n#I wrote an [email|mouse|screen] to my pen friend in Wales.#Jeg skrev en e-post til brevvennen min i Wales.#It is a letter that you send with a computer.
🔗#link#lenke#n#Click on the [link|printer|keyboard] to open the page.#Trykk på lenken for å åpne siden.#You click on it, and a new page opens.
🌐#website#nettsted#n#The zoo has a [website|mouse|keyboard] with photos of all the animals.#Dyreparken har et nettsted med bilder av alle dyrene.#You can visit it on the internet, and it has many pages.
🔍#to search#å søke#g#You can [search|save|delete] for new words in the online dictionary.#Du kan søke etter nye ord i nettordboka.#You do this when you want to find something on the internet.
💾#to save#å lagre#g#Remember to [save|search|send] your text before you close it.#Husk å lagre teksten før du lukker den.#You do this so that you don't lose your work.
🗑️#to delete#å slette#g#If you [delete|save|send] the photo, it is gone.#Hvis du sletter bildet, er det borte.#You do this when you want something to be gone.
📤#to send#å sende#g#I will [send|save|search] you a message tonight.#Jeg skal sende deg en melding i kveld.#You do this with a message when it is ready, and your friend gets it.
📥#to download#å laste ned#g#[Download|Delete|Click] the film before the trip, so we can watch it without internet.#Last ned filmen før turen, så kan vi se den uten internett.#You do this to get a file from the internet onto your computer.
👆#to click#å klikke#g#[Click|Send|Save] on the green button to start.#Klikk på den grønne knappen for å starte.#You do this with a mouse, and it makes a small sound.`);
NETTORD.forEach(x => { if (/^to /.test(x.o)) { x.alle = [...x.alle, ...x.alle.map(o => o.replace(/^to /, ""))]; } });
// Norsk setning # ordet det gjelder # riktig engelsk # oversetterens feil | feil # forklaring
const OVER = R(`Vi har time hos tannlegen.#time#appointment#hour|lesson#{en:Hour} er 60 minutter. En avtale hos tannlegen heter {en:appointment}.
Det er ni lys på kaka.#lys#candles#lights|lamps#{en:Lights} er lamper. Lys med veke, som på ei kake, heter {en:candles}.
Jeg fyller ti år i dag.#fyller#turn#fill|pour#{en:Fill} er å fylle noe i et glass. Når du fyller år, sier vi {en:I turn ten today.}
Vi sitter under et tre.#tre#tree#three|wood#{en:Three} er tallet tre. {en:Tree} er et tre med blader.
Pappa lager en god rett til middag.#rett#dish#right|straight#{en:Right} og {en:straight} er også «rett», men en matrett heter {en:dish}.
Reven rev i stykker avisa.#rev (andre gang)#tore#fox|roof#{en:Fox} er dyret. Å rive i stykker heter {en:tear}, og i fortid {en:tore}.
Hun har langt hår.#langt#long#far|away#{en:Far} er langt unna. Hår er {en:long}.
Kan du slå på lyset?#slå på#turn on#hit on|beat on#{en:Hit} er å slå noen. Å slå på lyset heter {en:turn on the light}.
Vi spiser en is på stranda.#is#ice cream#ice|is#{en:Ice} er isen på vannet. Den du spiser, heter {en:ice cream}.
Tennene mine er hvite, men en tann er løs.#løs#loose#solve|lose#{en:Lose} er å miste. En løs tann er {en:loose}, med to o-er.
Vi går på ski i fjellet.#går på ski#go skiing#walk on skis|leave ski#{en:Walk} er å gå til fots. Vi sier {en:go skiing}.
Han er høy, og broren hans er liten.#høy (om en person)#tall#hay|loud#{en:Hay} er høy til kuene. Mennesker er {en:tall}.
Musikken er for høy.#høy (om lyd)#loud#tall|hay#{en:Tall} bruker vi om mennesker og trær. Lyd er {en:loud}.`);
const overOpp = r => { const x = r.av(OVER); return { type: "valg", sp: `En oversetter på nettet gir flere forslag. Hvilket passer for **${x[1]}** her?\n«${x[0]}»`, svar: x[2], feil: L(x[3]), sprak: "en", hint: "Slå opp hvert forslag den andre veien. Hva betyr det på norsk?", losning: x[4] }; };
const NVETT = R(`2#Du leser engelsk på nettet og vil høre hvordan et ord uttales. Hva gjør du?#Trykker på høyttaleren i nettordboka#Gjetter og går videre|Skriver ordet baklengs|Spør i en åpen gruppe med fremmede#De fleste ordbøkene på nettet har en høyttalerknapp ved ordet.
3#En oversetter gir deg en rar setning. Hva er lurt?#Slå opp de viktigste ordene i en ordbok og sjekke#Bruke setningen uten å lese den|Tro at den alltid har rett|Slette hele teksten din#Oversettere kan velge feil betydning. Du må sjekke om det gir mening.
1#Noen du ikke kjenner, skriver: {en:Hi! What is your address?} Hva gjør du?#Svarer ikke, og forteller det til en voksen#Skriver adressen|Sender bilde av huset|Spør om adressen deres, så det blir rettferdig#Du skal aldri gi adresse, passord eller telefonnummer til fremmede på nettet.
3#Du vil finne ut mer om pandaer på engelsk. Hvilket søk er best?#{en:giant panda food facts}#{en:animal}|{en:black and white}|{en:hello panda please}#Bruk to til fire ord som sier akkurat hva du lurer på.
4#Du skal bruke et bilde fra nettet i en presentasjon. Hva må du gjøre?#Sjekke at du har lov, og skrive hvem som har laget det#Si at du har laget det selv|Ingenting|Skrive navnet på læreren#Den som har laget bildet, bestemmer over det. Vi oppgir alltid kilden.
1#Hvordan begynner du en e-post til en engelsk venn?#{en:Hi Oliver,}#{en:Goodbye Oliver,}|{en:Best wishes,}|{en:From me,}#Først en hilsen, så teksten, og til slutt navnet ditt.
2#Hvordan kan du avslutte en vennlig e-post?#{en:Best wishes, Nora}#{en:Dear Nora,}|{en:Once upon a time}|{en:Hello again}#{en:Best wishes} betyr «vennlig hilsen».
1#Du er blitt sint for noe noen skrev. Hva er lurt?#Vente litt, og snakke med noen før du svarer#Svare med en gang med STORE bokstaver|Dele det med alle|Skrive noe enda verre#Skriver du med bare store bokstaver, føles det som om du roper.
2#Hva er {en:subject} i en e-post?#Emnet: noen få ord om hva e-posten handler om#Navnet på den som får den|Et vedlegg|Passordet#{en:Subject} fyller du ut øverst, for eksempel {en:My birthday party}.
5#Du finner to nettsider som sier forskjellige ting om isbjørner. Hva gjør du?#Sjekker en tredje kilde, for eksempel et leksikon#Velger den som har flest bilder og finest farger|Velger den som er kortest|Tror på begge#Alle kan skrive på nettet. Det er lurt å sammenligne flere kilder.
3#Hva betyr {en:BTW} i en melding?#{en:By the way} (forresten)#{en:Big top winner}|{en:Back to work}|{en:Bring the wood}#Folk forkorter vanlige uttrykk når de skriver meldinger.
4#Du skal svare på en engelsk e-post som har tre spørsmål. Hva er viktigst?#Å svare på alle tre spørsmålene#Å bruke mange emojier|Å skrive minst en side|Å svare på det letteste#Les e-posten en gang til før du svarer, så ingen spørsmål blir glemt.`);
const vettOpp = k => r => { const x = r.av(NVETT.filter(y => Math.abs(y[0] - k) < 2)); return { type: "valg", sp: x[1], svar: x[2], feil: L(x[3]), hint: "Hva er tryggest, og hva hjelper deg mest?", losning: x[4] }; };
const epostDel = r => { const l = [["Emnet", "Subject: "], ["Hilsenen", "Hi "], ["Avslutningen", "Best wishes,"], ["Spørsmålet", "Do you have any pets?"]], [a, b] = to(r), dyr = r.av(R("rabbit#kanin#grey\ncat#katt#black\ndog#hund#brown\nhamster#hamster#white")), D = { "Emnet": `Subject: My new ${dyr[0]}`, "Hilsenen": `Hi ${a},`, "Spørsmålet": "Do you have any pets?", "Avslutningen": "Best wishes," }, k = r.av(Object.keys(D)); return r.sjanse(.5) ? { type: "valg", sp: `Hvilken del av e-posten er **${k.toLowerCase()}**?`, fig: F.ark(en(`Subject: My new ${dyr[0]}`) + "\n" + en(`Hi ${a},`) + "\n" + en(`I have a new ${dyr[0]}! It is ${dyr[2]} and very soft.`) + "\n" + en("Do you have any pets?") + "\n" + en("Best wishes,") + "\n" + b, { tittel: "📧" }), svar: D[k], feil: Object.values(D).filter(x => x !== D[k]), sprak: "en", hint: "{en:Subject} står øverst, hilsenen kommer før teksten, og avslutningen kommer rett før navnet.", losning: `${k}: ${en(D[k])}` } : { type: "rekke", sp: "Sett e-posten i riktig rekkefølge.", svar: [`Hi ${a},`, `I have a new ${dyr[0]}! It is ${dyr[2]}.`, "Do you have any pets?", "Best wishes,", b], sprak: "en", hint: "Begynn med hilsenen.", losning: "Først hilsenen, så nyheten, så spørsmålet, så avslutningen og til slutt navnet." }; };
const EPOSTER = [
  { t: "Email from a pen friend", e: "📧", x: `Subject: Hello from Ireland!
Hi Hanna,
Thank you for your email. I'm so happy to have a pen friend in Norway!
I live in a small village by the sea. We have two donkeys and a very lazy cat. In winter it rains a lot, but we almost never have snow.
Can you ski? What do you eat for lunch at school?
Write back soon!
Liam`, q: [
    FV("Hvilke spørsmål må Hanna svare på?", "Can you ski?|What do you eat for lunch at school?", "Do you have a donkey?|Where is Ireland?", "Liam stiller to spørsmål nesten til slutt."),
    Qe("What is the weather like in winter?", "It rains a lot.", "It snows every day.|It is hot and dry.|It never rains.", "{en:In winter it rains a lot, but we almost never have snow.}"),
    Qn("Hva er {en:a pen friend}?", "En du skriver til", "En som selger penner|En i klassen|En nabo", "{en:Pen} er penn. En brevvenn er en du skriver til."),
    Qn("Hva betyr {en:lazy}?", "Lat", "Snill|Rask|Sulten", "En {en:lazy} katt gjør ikke så mye.")] },
  { t: "Group chat", e: "📱", x: `Zara: Hi all! Who can bring what to the picnic tomorrow?
Leo: I can bring bread and cheese.
Ivy: I'll bring lemonade. BTW, is it going to rain?
Zara: No, I checked. Sunny all day!
Leo: Great. Where do we meet?
Zara: At the fountain at 11. Don't be late, Leo! 😄`, q: [
    Qe("What is Leo going to bring?", "Bread and cheese", "Lemonade|A fountain|Nothing", "Leo skriver {en:I can bring bread and cheese.}"),
    Qe("Where do they meet?", "At the fountain", "At school|At Leo's house|At the shop", "Zara skriver {en:At the fountain at 11.} Det er en fontene."),
    Qn("Hva tror du Leo pleier å gjøre?", "Komme for sent", "Glemme maten|Komme for tidlig|Bli hjemme", "Zara skriver {en:Don't be late, Leo!} med et smil. Han kommer nok ofte for sent."),
    Qn("Hvordan vet Zara at det blir sol?", "Hun har sjekket værmeldingen.", "Hun ser ut av vinduet.|Leo sa det.|Hun gjetter.", "{en:I checked} betyr «jeg sjekket».")] },
  { t: "Online safety tips", e: "🔒", x: `Be smart online!
1. Keep your password secret. Only tell a grown-up you trust.
2. Don't share your address or phone number with strangers.
3. Think before you post. Would you say it face to face?
4. If something makes you feel sad or scared, tell an adult. It is never your fault.`, q: [
    Qn("Hva er {en:a stranger}?", "En du ikke kjenner", "En som er streng|En sterk person|En venn", "Du skal ikke gi adressen til noen du ikke kjenner. Merk at ordet ligner på «streng», men det er en falsk venn!"),
    Qe("Who can you tell your password to?", "A grown-up you trust", "Your whole class|A stranger|Nobody at all", "{en:Only tell a grown-up you trust.} {en:Trust} betyr «stole på»."),
    Qn("Hva betyr {en:face to face}?", "Ansikt til ansikt", "Dag etter dag|To ansikter|På skjermen", "Tenk: Ville du sagt det hvis dere sto rett overfor hverandre?"),
    Qe("What should you do if something online scares you?", "Tell an adult", "Post it again|Say nothing|Share your address", "{en:Tell an adult. It is never your fault.} Det er aldri din skyld.")] },
  { t: "How to use the online dictionary", e: "📖💻", x: `Type the word in the search box and press Enter.
Look at the small letters after the word: n. means noun, and v. means verb.
If the word has more than one meaning, they have numbers. Read all of them before you choose.
Press the loudspeaker to hear the word.
The example sentences show you how people use it.`, q: [
    Qn("Hva betyr det når det står {en:n.} etter ordet?", "Ordet er et substantiv.", "Ordet er nytt.|Ordet er et verb.|Ordet er norsk.", "{en:n. means noun}, og {en:noun} er substantiv."),
    Qn("Hvorfor har noen ord flere tall?", "De har flere betydninger.", "De er vanskelige.|De har mange bokstaver.|De er feil.", "Hver betydning får sitt eget tall. Les alle før du velger."),
    RK("Hva gjør du først, og hva gjør du etterpå?", "Type the word.|Read all the meanings.|Choose the best one.", "Skriv ordet, les betydningene, og velg den som passer."),
    Qe("How can you hear the word?", "Press the loudspeaker", "Press Enter two times|Read it backwards|Click on the number", "{en:Loudspeaker} betyr «høyttaler».")] },
  { t: "A message from the football team", e: "⚽", x: `Subject: Saturday's match
Dear players,
The match on Saturday starts at 11.30, not at 10.30. Please be at the pitch one hour before.
We are going to wear the green shirts. Bring water and a warm jacket.
If you can't come, reply to this email before Friday.
Coach Amy`, q: [
    Qe("When must the players be at the pitch?", "At half past ten", "At half past eleven|At half past nine|On Friday", "Kampen begynner 11.30, og de skal komme en time før: 10.30."),
    Qn("Hva skal du gjøre hvis du ikke kan komme?", "Svare på e-posten før fredag", "Ringe til treneren på lørdag|Komme uansett|Kjøpe grønn drakt", "{en:Reply} betyr «svare»."),
    Qn("Hva er {en:a pitch} her?", "En fotballbane", "En trøye|En ball|Et lag", "Spillerne skal møtes der før kampen, så det må være banen."),
    FV("Hva skal spillerne ta med?", "water|a warm jacket", "a green ball|an email", "{en:Bring water and a warm jacket.}")] }
];
ferdighet({
  id: "e4-nett", fag: "engelsk", trinn: 4, kap: SA, navn: "Engelsk på nettet", ikon: "💻", om: "E-post, meldinger, nettordbok og oversetter. Og hvordan du er trygg.",
  forklar: () => [
    { t: "På nettet kan du øve på engelsk, slå opp ord og skrive med barn i andre land. Mange ord kjenner du fra før: {en:link}, {en:email}, {en:click}.", f: kort([["🔗", ["link"]], ["📧", ["email"]], ["👆", ["click"]]]) },
    { t: "En e-post har faste deler: {en:Subject} (emnet), en hilsen, teksten, en avslutning og navnet ditt.", f: F.ark(en("Subject: My new rabbit") + "\n" + en("Hi Oliver,") + "\n" + en("I have got a new rabbit!") + "\n" + en("Best wishes,") + "\nNora", { tittel: "📧" }) },
    { t: "En **oversetter** er til god hjelp, men den kan velge feil ord. Den vet ikke alltid hva du *mener*!", f: rett("There are nine lights on the cake.", "There are nine candles on the cake.", 18) },
    { t: "Derfor bør du sjekke i en **ordbok**. Der ser du alle betydningene, du ser eksempler, og du kan høre ordet.", f: F.ark("1. lampe, lys: " + en("Turn on the light.") + "\n2. lett: " + en("This bag is light."), { tittel: "light 🔊", farge: "gronn" }) },
    { t: "Vær trygg: Ikke gi navn, adresse eller passord til fremmede. Er noe ekkelt, sier du det til en voksen. Det er aldri din feil.", f: punkter(["Passordet er hemmelig", "Ikke gi adressen til fremmede", "Snakk med en voksen"], { f: "rod" }) }
  ],
  oppgave(n, r) {
    if (n > 1 && r.sjanse(.25)) return lesT(EPOSTER, 3, r, n < 3 ? 2 : 3, 1);
    return ordOppg(NETTORD, n, r, { gr: { t: "Ting på pulten", n: "På nettet", g: "Noe du gjør" }, unna: ["screen keyboard mouse printer", "link website email", "to_send to_save to_download to_click"], p: .6, egne: { 1: [vettOpp(1), epostDel], 2: [vettOpp(2), epostDel], 3: [overOpp, vettOpp(3), epostDel], 4: [overOpp, vettOpp(4)], 5: [overOpp, overOpp, vettOpp(5)] } });
  }
});

/* ============================================================
   LYD OG STAVEMÅTE
   ============================================================ */
const STUME = lagLyd(`🎂#c[a]ke#kake#a#We have a chocolate [cake|cube|kite] with nine candles.
📛#n[a]me#navn#a#My [name|nose|nine] is Kofi.
🎮#g[a]me#spill#a#Do you want to play a [game|gate|time]?
✈️#pl[a]ne#fly#a#The [plane|plate|phone] flies over the clouds.
🐍#sn[a]ke#slange#a#A [snake|smile|stone] has no legs.
#l[a]ke#innsjø#a#We swim in the [lake|like|joke] in summer.
🍽️#pl[a]te#tallerken#a#Put the pizza on your [plate|plane|slide].
⛸️#sk[a]te#å gå på skøyter#a#In winter we [skate|snake|smile] on the ice.
🚲#b[i]ke#sykkel#i#I ride my [bike|bake|bone] to school.
🪁#k[i]te#drage (til å fly med)#i#It is windy, so we can fly my [kite|cake|nine].
5️⃣#f[i]ve#fem#i#I have [five|face|fire] fingers on each hand.
9️⃣#n[i]ne#ni#i#Eight, [nine|name|nose], ten.
😊#sm[i]le#smil#i#She has a big [smile|snake|stone] on her face.
🧊#[i]ce#is (frosset vann)#i#The [ice|use|five] on the lake is thick and strong.
🛝#sl[i]de#sklie#i#The children go down the [slide|skate|stone].
🏆#pr[i]ze#premie#i#The winner gets a [prize|plane|price].
👃#n[o]se#nese#o#An elephant has a very long [nose|name|nine].
🏠#h[o]me#hjem#o#After school I go [home|huge|time].
🦴#b[o]ne#bein (til hunden)#o#The dog hides its [bone|bake|bite] in the garden.
🌹#r[o]se#rose#o#A [rose|rice|race] is a flower.
🪨#st[o]ne#stein#o#He throws a [stone|snake|state] into the water.
📱#ph[o]ne#telefon#o#Grandma calls me on the [phone|plane|bone].
🪢#r[o]pe#tau#o#We need a strong [rope|rose|ripe] to climb down.
#j[o]ke#vits#o#Dad told a funny [joke|jake|bike].
🧊#c[u]be#terning, kube#u#A [cube|cake|cone] has six sides.
#h[u]ge#kjempestor#u#A blue whale is [huge|home|name].
🎵#t[u]ne#melodi#u#I can play this [tune|tube|time] on the piano.
📅#J[u]ne#juni#u#School ends in [June|Jane|July].`.replace("🧊#c[u]be", "#c[u]be"));
const STUMPAR = R("cap#lue med skjerm#cape#kappe\nkit#utstyr#kite#drage til å fly med\nhop#å hoppe#hope#å håpe\ncub#dyreunge#cube#kube\ntap#vannkran#tape#teip\npin#nål#pine#furu\nplan#plan#plane#fly\nrob#å rane#robe#morgenkåpe\nnot#ikke#note#lapp, beskjed\nhug#klem#huge#kjempestor\nmad#gal, sint#made#lagde\nbit#bit#bite#å bite\nhid#gjemte#hide#å gjemme\ncut#å klippe#cute#søt\nus#oss#use#å bruke\nman#mann#mane#manke på en hest\nfin#finne på en fisk#fine#fint, bra\nrip#å rive#ripe#moden\ncan#kan#cane#spaserstokk");
const stumPar = r => { const x = r.av(STUMPAR), e = r.sjanse(.6), [o, no, g, gn] = e ? [x[2], x[3], x[0], x[1]] : [x[0], x[1], x[2], x[3]]; return r.av([
  () => ({ type: "valg", sp: `Hva betyr ${en(o)}?`, svar: no, feil: [gn, ...r.trekk(STUMPAR.filter(y => y !== x).map(y => y[r.sjanse(.5) ? 1 : 3]), 2)], hint: e ? "Den stumme e-en gjør at vokalen sier *navnet sitt*." : "Her er det ingen stum e, så vokalen er kort.", losning: `${en(o)} betyr **${no}**, men ${en(g)} betyr **${gn}**.` }),
  () => ({ type: "valg", sp: "Lytt godt. Hvilket ord hører du?", ...lytt(o, `Ordet betyr «${no}».`), svar: o, feil: [g, ...(e ? [] : []), ...r.trekk(STUMPAR.filter(y => y !== x).map(y => y[2]), 1)], sprak: "en", hint: "Er vokalen kort, eller sier den navnet sitt?", losning: `Du hørte ${en(o)}, som betyr **${no}**. ${en(g)} betyr **${gn}**.` })
])(); };
const stumTrylle = r => { const l = r.trekk(STUMPAR, 4); return { type: "par", sp: "Sett en stum **e** bakerst i ordet. Hva betyr det nye ordet?", par: l.map(x => [en(x[0] + " + e"), x[3]]), hint: "Les det nye ordet høyt. Nå sier vokalen navnet sitt.", losning: l.map(x => `${en(x[2])} = ${x[3]}`).join("\n") }; };
const stumUnntak = r => { const lang = "cake bike home nose nine game bone smile huge name kite rope".split(" "), kort = "have give come some love one done gone".split(" "), a = r.trekk(lang, 3), u = r.av(kort); return { type: "valg", sp: "I ett av ordene følger vokalen *ikke* regelen om stum e. Hvilket?", svar: u, feil: a, sprak: "en", hint: "Si alle ordene høyt. I hvilket ord sier vokalen *ikke* navnet sitt?", losning: `${en(u)} er et unntak: Vokalen sier ikke navnet sitt, selv om ordet slutter på **e**. I ${og(a.map(en))} virker regelen.` }; };
ferdighet({
  id: "e4-stum-e", fag: "engelsk", trinn: 4, kap: SB, navn: "Den stumme e-en", ikon: "🤫", om: "En e du ikke hører, men som forandrer hele ordet: cap og cape.",
  forklar: () => [
    { t: "Les {en:cap}. Så setter vi en **e** bakerst: {en:cape}. Du hører ikke e-en, men **a** får en helt ny lyd!", f: kort([["🧢", ["c", ["a", "bla"], "p"]], "→", ["🦸", ["c", ["a", "rod"], "p", ["e", "graa"]]]]) },
    { t: "Den stumme e-en gjør at vokalen sier *navnet sitt* i alfabetet: A heter «ei», I heter «ai», og O heter «ou».", f: kort([["🎂", ["c", ["a", "rod"], "ke"]], ["🚲", ["b", ["i", "rod"], "ke"]], ["👃", ["n", ["o", "rod"], "se"]]]) },
    { t: "Hvorfor er det slik? For lenge siden uttalte folk i England e-en. Lyden forsvant, men bokstaven ble stående!", f: F.brikker(["n", "a", "m", "e"], { farger: ["bla", "rod", "bla", "graa"] }) },
    { t: "En vanlig feil er å glemme e-en når du skriver, fordi du ikke hører den.", f: rett("I ride my bik.", "I ride my bike.") },
    { t: "Noen få vanlige ord følger ikke regelen: {en:have}, {en:give}, {en:come}, {en:some}, {en:love}. Dem må du bare huske.", f: setn(["have · give · ", ["come", "rod"], " · some · love"], 24) }
  ],
  oppgave: (n, r) => lydOppg(n < 2 ? STUME.filter(x => x.o.length < 6) : STUME, n, r, { alt: ["a", "e", "i", "o", "u"], gal: x => [x.o.replace(/e$/, ""), ...({ a: [x.m.replace("[a]", "ei").replace(/e$/, "")], i: [x.m.replace("[i]", "ai").replace(/e$/, "")], o: [x.m.replace("[o]", "ou").replace(/e$/, "")], u: [x.m.replace("[u]", "oo").replace(/e$/, "")] })[x.g]].filter(y => !["tim", "nin", "plan", "ston", "tun", "ros", "bon", "hom"].includes(y) || y !== "plan"), gr: { a: "**a** som i cake", i: "**i** som i bike", o: "**o** som i home" }, p: .4, SE: R(`Trykk på ordene der **a** sier navnet sitt.#The [snake] had a [cake] in its hat.#Slangen hadde ei kake i hatten sin.
Trykk på ordene der **i** sier navnet sitt.#They [like] big fish and [nine] pink pigs.#De liker store fisker og ni rosa griser.
Trykk på ordene der **o** sier navnet sitt.#The dog took the [bone] [home] from the shop.#Hunden tok med seg beinet hjem fra butikken.
Trykk på ordene der **i** sier navnet sitt.#His [bike] is quick, and he has [five] tickets.#Sykkelen hans er rask, og han har fem billetter.
Trykk på ordene der **a** sier navnet sitt.#Dad and Ann [made] a hat for the [game].#Pappa og Ann lagde en hatt til kampen.
Trykk på ordene der **o** sier navnet sitt.#Tom got a [rose] and a red [phone] in a box.#Tom fikk en rose og en rød telefon i en eske.
Trykk på ordene der **i** sier navnet sitt.#Six little kids [ride] on the [slide].#Seks små unger sklir på sklia.
Trykk på ordene der **a** sier navnet sitt.#We [skate] on the [lake] after Jack.#Vi går på skøyter på vannet etter Jack.`), egne: { 1: [stumPar], 2: [stumPar], 3: [stumTrylle, stumPar], 4: [stumTrylle, stumUnntak], 5: [stumUnntak, r => { const x = r.av(R(`I [hope|hop] you like the [cake|cak].#Jeg håper du liker kaka.
The [cute|cut] dog wants to [bite|bit] the bone.#Den søte hunden vil bite i beinet.
Can I [use|us] your red [bike|bik]?#Kan jeg bruke den røde sykkelen din?
He [made|mad] a [plan|plane] for the summer.#Han lagde en plan for sommeren.
The [huge|hug] bear has [five|fiv] [cubs|cubes].#Den kjempestore bjørnen har fem unger.
Do [not|note] [hide|hid] my [cap|cape] again.#Ikke gjem lua mi igjen.
She wrote a [note|not] and stuck it up with [tape|tap].#Hun skrev en lapp og hengte den opp med teip.
We [came|cam] [home|hom] at [nine|nin].#Vi kom hjem klokka ni.
The [pine|pin] tree is next to the [gate|gat].#Furua er ved siden av porten.
The banana is [ripe|rip], and it tastes [fine|fin].#Bananen er moden, og den smaker fint.`)); return { type: "fyll", sp: `Trenger ordene en stum e? «${x[1]}»`, tekst: x[0], sprak: "en", hint: "Les hvert forslag høyt. Skal vokalen være kort, eller skal den si navnet sitt?", losning: en(hel(x[0])) }; }] } }),
  rask: r => { const x = r.av(STUMPAR), e = r.sjanse(.5); return { q: e ? x[3] : x[1], svar: e ? x[2] : x[0], feil: [e ? x[0] : x[2], ...r.trekk(STUMPAR.filter(y => y !== x), 2).map(y => y[r.sjanse(.5) ? 0 : 2])], sprak: "en" }; }
});

/* ---------- Lydhusene: samme lyd, ulik stavemåte ---------- */
const HUS = lagLyd(`🌳#tr[ee]#tre#e#The birds live in the [tree|train|tray].
#gr[ee]n#grønn#e#The grass is [green|grain|grow].
😴#sl[ee]p#å sove#e#Bears [sleep|slip|sing] all winter.
#str[ee]t#gate#e#There are many shops in our [street|straight|train].
🍬#sw[ee]t#søt#e#This cake is very [sweet|sweat|swim].
🌊#s[ea]#sjø, hav#e#The fish swim in the [sea|say|sky].
#[ea]t#å spise#e#Rabbits [eat|it|eight] a lot of grass every day.
💭#dr[ea]m#drøm#e#I had a strange [dream|drum|train] last night.
🏖️#b[ea]ch#strand#e#We build sandcastles on the [beach|bake|boat].
🧼#cl[ea]n#ren#e#Wash your hands so they are [clean|clay|green].
#f[ie]ld#jorde, åker#e#The cows are in the [field|feel|flight].
#p[ie]ce#stykke, bit#e#Can I have a [piece|pie|price] of paper?
🌧️#r[ai]n#regn#a#Take an umbrella. It is going to [rain|run|road].
🚆#tr[ai]n#tog#a#The [train|tree|toe] leaves at six.
🎨#p[ai]nt#å male#a#We [paint|point|play] the fence blue.
🐌#sn[ai]l#snegl#a#The [snail|snow|smile] carries its house on its back.
#w[ai]t#å vente#a#Please [wait|white|weigh] for me!
#d[ay]#dag#a#Have a nice [day|dry|they]!
#pl[ay]#å leke, å spille#a#Let's [play|ply|plan] outside!
#holid[ay]#ferie#a#We go to the mountains on [holiday|birthday|boat].
#st[ay]#å bli værende#a#Can you [stay|sty|sky] for dinner?
8️⃣#[eigh]t#åtte#a#An octopus has [eight|eat|night] arms.
⚖️#w[eigh]#å veie#a#How much does the suitcase [weigh|why|wait]?
💡#l[igh]t#lys, lampe#i#Turn off the [light|late|lie], please.
🌙#n[igh]t#natt#i#Owls hunt at [night|neat|day].
#r[igh]t#riktig, høyre#i#Yes, that is the [right|rate|rain] answer!
#h[igh]#høy#i#That is a very [high|hay|boat] mountain.
#fl[igh]t#flytur#i#The [flight|field|fly] to London takes two hours.
#sk[y]#himmel#i#There are no clouds in the [sky|sea|snow].
🪰#fl[y]#flue, å fly#i#There is a [fly|flow|pie] in my soup!
😭#cr[y]#å gråte#i#Don't [cry|crow|green]. It will be all right.
#dr[y]#tørr#i#My towel is wet. I need a [dry|day|sweet] one.
👔#t[ie]#slips#i#Grandad wears a [tie|toe|tea] at Christmas.
🥧#p[ie]#pai#i#Mum has made an apple [pie|pay|pea].
⛵#b[oa]t#båt#o#We cross the lake in a [boat|bite|beach].
🐐#g[oa]t#geit#o#The [goat|gate|road] is standing on the roof.
🛣️#r[oa]d#vei#o#Look both ways before you cross the [road|rain|snow].
🧼#s[oa]p#såpe#o#Wash your hands with [soap|soup|sleep].
🧥#c[oa]t#frakk, kåpe#o#It is cold. Put on your [coat|cat|goat].
❄️#sn[ow]#snø#o#We made a snowman out of [snow|snail|sky].
🟡#yell[ow]#gul#o#Bananas are [yellow|dry|high].
🪟#wind[ow]#vindu#o#Please open the [window|rainbow|soap].
🌈#rainb[ow]#regnbue#o#After the rain we saw a [rainbow|birthday|window].
#sl[ow]#langsom#o#A tortoise is very [slow|sky|low].
🌱#gr[ow]#å vokse#o#Plants need water to [grow|green|cry].
🦶#t[oe]#tå#o#Ouch! I hit my [toe|tie|tea] on the door.`);
HUS.filter(x => x.o === "clean").forEach(x => { x.e = ""; });
const HALT = { e: ["ee", "ea", "ie"], a: ["ai", "ay", "eigh"], i: ["igh", "y", "ie"], o: ["oa", "ow", "oe"] }, HNAVN = { e: "**ee** som i tree", a: "**ay** som i day", i: "**i** som i night", o: "**o** som i boat" }, HTIPS = { e: "**ee** og **ea** er vanligst for denne lyden.", a: "**ai** står som regel *inni* ordet, og **ay** står *bakerst*.", i: "**y** står ofte bakerst i korte ord, og **igh** har stum gh.", o: "**oa** står som regel *inni* ordet, og **ow** står ofte *bakerst*." };
const HUS1 = HUS.filter(x => !/holiday|yellow|window|rainbow/.test(x.o));
const husSorter = k => r => { const g = r.trekk(Object.keys(HNAVN), k > 3 ? 3 : 2), l = r.bland(g.flatMap((q, i) => r.trekk(HUS1.filter(x => x.g === q), g.length > 2 ? 2 : 3).map(x => [x.o, i]))); return { type: "sorter", sp: "Hvert ord bor i et *lydhus*. Si ordene høyt, og legg dem i huset med samme lyd.", kurver: g.map(q => HNAVN[q]), ting: l, sprak: "en", hint: "Ikke se på bokstavene. Lytt etter lyden!", losning: g.map((q, i) => `${HNAVN[q]}: ${l.filter(x => x[1] === i).map(x => en(x[0])).join(", ")}`).join("\n") }; };
const husUtenfor = r => { const [a, b] = r.trekk(Object.keys(HNAVN), 2), l = r.trekk(HUS1.filter(x => x.g === a), 3), u = r.av(HUS1.filter(x => x.g === b)); return { type: "valg", sp: "Tre av ordene har samme vokallyd. Hvilket ord har en *annen* lyd?", svar: u.o, feil: l.map(x => x.o), sprak: "en", hint: "Si ordene høyt. Lytt, og ikke stol på bokstavene.", losning: `${og(l.map(x => en(x.o)))} har lyden ${HNAVN[a]}. ${en(u.o)} har lyden ${HNAVN[b]}.` }; };
const husRim = r => { const x = r.av(R(`tree#sea|three|key#day|they|pie
day#they|weigh|play#dry|key|see
sky#pie|high|my#day|key|they
snow#toe|go|slow#now|cow|two
night#kite|bite|white#eight|neat|coat
rain#plane|chain|Jane#mean|line|run
boat#note|goat|wrote#foot|got|out
eight#late|wait|plate#night|height|meet
green#mean|clean|queen#rain|ten|nine
train#plane|lane|Spain#tree|line|green`)), a = r.trekk(L(x[1]), 2), f = r.trekk(L(x[2]), 2); return { type: "flervalg", sp: `Hvilke ord rimer på ${en(x[0])}? Pass på: De kan staves helt ulikt!`, riktige: a, feil: f, sprak: "en", hint: "Si ordene høyt. Det er lyden som teller.", losning: `${og(a.map(en))} rimer på ${en(x[0])}. Det gjør ikke ${og(f.map(en))}.` }; };
ferdighet({
  id: "e4-lydhus", fag: "engelsk", trinn: 4, kap: SB, navn: "Lydhusene", ikon: "🏘️", om: "Én lyd, mange stavemåter: rain, day og eight.",
  forklar: () => [
    { t: "Tenk deg et *lydhus*. Der bor alle ordene med samme lyd, selv om de staves ulikt. I dette huset bor {en:tree}, {en:sea} og {en:field}.", f: kort([["🌳", ["tr", ["ee", "rod"]]], ["🌊", ["s", ["ea", "rod"]]], ["🐄", ["f", ["ie", "rod"], "ld"]]]) },
    { t: "I neste hus bor lyden i {en:day}. **ay** står som regel *bakerst*, og **ai** står *inni* ordet.", f: kort([["📅", ["d", ["ay", "bla"]]], ["🌧️", ["r", ["ai", "bla"], "n"]], ["8️⃣", [["eigh", "bla"], "t"]]]) },
    { t: "**igh** ser rart ut, men er enkelt: *gh* er stum. {en:Night} høres ut som «nait».", f: kort([["🌙", ["n", ["igh", "gronn"], "t"]], ["💡", ["l", ["igh", "gronn"], "t"]], ["🥧", ["p", ["ie", "gronn"]]]]) },
    { t: "Lyden i {en:boat} kan skrives **oa** inni ordet og **ow** bakerst.", f: kort([["⛵", ["b", ["oa", "oransje"], "t"]], ["❄️", ["sn", ["ow", "oransje"]]], ["🦶", ["t", ["oe", "oransje"]]]]) },
    { t: "En vanlig feil er å skrive ordet slik det høres ut på norsk. Lær deg heller hvilket hus ordet bor i, og hvordan det staves.", f: rett("I plei in the rein.", "I play in the rain.") }
  ],
  oppgave(n, r) {
    if (r.sjanse(n === 1 ? .15 : .35)) return r.av(n < 2 ? [husSorter(1)] : n < 4 ? [husSorter(n), husUtenfor, husRim] : [husSorter(4), husUtenfor, husRim])(r);
    const g = r.av(Object.keys(HNAVN)), W = HUS.filter(x => x.g === g && (n > 1 || x.o.length < 6)), o = lydOppg(W, n, r, { alt: HALT[g] }); if (o.type === "fyll" && /bokstaver mangler/.test(o.sp)) o.hint = HTIPS[g]; return o;
  }
});

/* ---------- Stumme bokstaver og ord som høres like ut ---------- */
const STUMB = R(`🔪#[k]nife#kniv#n f i#Cut the bread with a [knife|night|knee].
🦵#[k]nee#kne#n e#I fell and hurt my [knee|knife|key].
#[k]now#å vite, å kunne#n o#Do you [know|now|knee] the answer?
✊#[k]nock#å banke på#n o#Please [knock|know|clock] before you come in.
🏰#[k]night#ridder#n i t#The [knight|knife|knock] has a horse and a sword.
✍️#[w]rite#å skrive#r i t#Please [write|wait|wrong] your name here.
❌#[w]rong#feil, galt#r o#Oh no, this is the [wrong|write|strong] bus!
🐑#lam[b]#lam#l a m#The little [lamb|lamp|lab] follows its mother.
👍#thum[b]#tommel#m u#You have four fingers and a [thumb|drum|comb] on each hand.
🧗#clim[b]#å klatre#c l i m#Can you [climb|comb|crime] that tree?
#com[b]#kam#c o m#I need a [comb|come|climb] for my hair.
🏰#cas[t]le#slott, borg#c a s l#The king lives in a [castle|candle|carrot].
👂#lis[t]en#å lytte#l i s n#Be quiet and [listen|lesson|little].
🚶#wa[l]k#å gå#w k a#We [walk|talk|work] to school every day.
💬#ta[l]k#å snakke#t k a#Don't [talk|chalk|tall] with food in your mouth.
#ha[l]f#halv#h f a#Can I have [half|hall|calf] of your apple?
⏳#[h]our#time#o u#There are sixty minutes in an [hour|house|our].
🏝️#i[s]land#øy#i l n d#There is water all around an [island|animal|England].
🍂#autum[n]#høst#t m u#In [autumn|animal|answer] the leaves turn red and yellow.
⚔️#s[w]ord#sverd#s d o#The knight has a shield and a [sword|word|saw].
👻#g[h]ost#spøkelse#g o s t#A [ghost|goat|guest] says boo!
#ans[w]er#svar#a n s#I know the [answer|animal|ankle] to this question.
🪧#si[g]n#skilt#s i n#The [sign|sing|sun] says STOP.
#We[d]nesday#onsdag#W n s#After Tuesday comes [Wednesday|Thursday|Wendy].`).map(x => ({ e: x[0], m: x[1], o: x[1].replace(/[[\]]/g, ""), b: x[1].match(/\[(.)\]/)[1], no: x[2], k: x[3].split(" "), s: x[4] }));
STUMB.filter(x => x.o === "castle").forEach(x => { x.e = ""; }); STUMB.filter(x => x.o === "lamb").forEach(x => { x.e = ""; });
const TVILL = R(`sea#hav#The fish live in the [sea|see].#see#å se#I can [see|sea] a rainbow.
two#to (2)#I have [two|too] brothers.#too#også, for (mye)#The soup is [too|two] hot.
write#å skrive#[Write|Right] your name here.#right#riktig, høyre#Turn [right|write] at the bank.
son#sønn#Their [son|sun] is four years old.#sun#sol#The [sun|son] is shining.
meet#å møte#Let's [meet|meat] at the station.#meat#kjøtt#Vegetarians don't eat [meat|meet].
hear#å høre#I can't [hear|here] you!#here#her#Come [here|hear], please!
there#der#Look over [there|their]!#their#deres#The children love [their|there] dog.
where#hvor#[Where|Wear] are my socks?#wear#å ha på seg#I always [wear|where] a helmet.
no#nei#[No|Know], thank you.#know#å vite#I don't [know|no] the answer.
flower#blomst#A rose is a [flower|flour].#flour#mel#You need [flour|flower] to make bread.
week#uke#There are seven days in a [week|weak].#weak#svak#I was ill, and I still feel [weak|week].
ate#spiste#We [ate|eight] pizza yesterday.#eight#åtte#A spider has [eight|ate] legs.
pear#pære#I'd like an apple and a [pear|pair].#pair#et par#I need a new [pair|pear] of shoes.
hole#hull#There is a [hole|whole] in my sock.#whole#hel#He ate the [whole|hole] cake!
blue#blå#The sky is [blue|blew].#blew#blåste#She [blew|blue] out the candles.
one#en, ett (1)#I only have [one|won] ticket.#won#vant#Our team [won|one] the match!
buy#å kjøpe#We [buy|by] milk at the shop.#by#ved, av#The hotel is [by|buy] the sea.
bear#bjørn#The [bear|bare] eats berries.#bare#bar, naken#Don't walk on the ice with [bare|bear] feet.
tail#hale#The dog wags its [tail|tale].#tale#fortelling#It is an old [tale|tail] about a dragon.
night#natt#It is dark at [night|knight].#knight#ridder#The [knight|night] rides a black horse.
hour#time#The film lasts an [hour|our].#our#vår#This is [our|hour] house.
nose#nese#The clown has a red [nose|knows].#knows#vet#She [knows|nose] my name.
eye#øye#The pirate has only one [eye|I].#I#jeg#My brother and [I|eye] share a room.`);
const stumOpp = {
  bokstav: r => { const x = r.av(STUMB); return { type: "valg", sp: `Hvilken bokstav er *stum* i ${en(x.o)}? (${x.no})`, fig: x.e ? em(x.e) : undefined, svar: x.b, feil: r.trekk(x.k.filter(b => b !== x.b), 3), sprak: "en", hint: "Trykk på ordet og lytt. Hvilken bokstav hører du *ikke*?", losning: `I ${en(x.o)} hører du ikke **${x.b}**.` }; },
  mangler: r => { const x = r.av(STUMB.filter(y => y.o !== "Wednesday")), f = r.trekk("k w b t l h g".split(" ").filter(b => b !== x.b), 2); return { type: "fyll", sp: `Hvilken stum bokstav mangler? Ordet betyr **${x.no}**.`, fig: x.e ? em(x.e) : undefined, tekst: x.m.replace(/\[(.)\]/, (_, b) => `[${[b, ...f].join("|")}]`), sprak: "en", hint: `Ordet uttales ${en(x.o)}. Trykk og hør.`, losning: `**${stor1(x.no)}** skrives ${en(x.o)}, med stum **${x.b}**.` }; },
  betyr: r => { const x = r.av(STUMB); return { type: "valg", sp: `Hva betyr ${en(x.o)}?`, svar: x.no, feil: r.trekk(STUMB.filter(y => y !== x), 3).map(y => y.no), hint: `Bokstaven **${x.b}** er stum. Ligner ordet på et norsk ord?`, losning: `${en(x.o)} betyr **${x.no}**.` }; },
  setn: r => { const x = r.av(STUMB); return { type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: x.s, sprak: "en", hint: `Du skal bruke ordet som betyr «${x.no}».`, losning: `${en(hel(x.s))} ${en(x.o)} betyr **${x.no}**.` }; },
  finn: r => { const k = r.av(["k", "w", "b"]), a = STUMB.filter(x => x.b === k), v = r.trekk(a, r.hel(2, Math.min(3, a.length))), F1 = { k: "kite king keep kind kiss key", w: "water winter wolf week wind", b: "bird boat table baby rabbit cab" }[k].split(" "); return { type: "flervalg", sp: `Hvilke ord har en **stum ${k}**?`, riktige: v.map(x => x.o), feil: r.trekk(F1, 3), sprak: "en", hint: `Si ordene høyt. Hvor hører du *ikke* ${k}?`, losning: `Du hører ikke **${k}** i ${og(v.map(x => en(x.o)))}.` }; },
  skriv: r => { const x = r.av(STUMB); return { type: "tekst", sp: `Skriv **${x.no}** på engelsk. Husk den stumme bokstaven!`, fig: x.e ? em(x.e) : undefined, svar: medTo(x.o, x.no), sprak: "en", hint: `Ordet begynner på **${x.o[0]}**, og den stumme bokstaven er **${x.b}**.`, losning: `**${stor1(x.no)}** skrives ${en(x.o)}: **${[...x.o].join("-")}**.` }; },
  diktat: r => { const x = r.av(STUMB); return { type: "tekst", sp: "Lytt, og skriv ordet. Det har en stum bokstav!", ...lytt(x.o, `Ordet betyr «${x.no}».`), svar: medTo(x.o, x.no), sprak: "en", hint: `Ordet betyr «${x.no}», og bokstaven **${x.b}** er stum.`, losning: `Ordet er ${en(x.o)}: **${[...x.o].join("-")}**.` }; }
};
const tvill = r => { const x = r.av(TVILL), i = r.sjanse(.5) ? 0 : 3; return { o: x[i], no: x[i + 1], s: x[i + 2], b: x[3 - i], bn: x[4 - i], x }; };
const tvillOpp = {
  fyll: r => { const t = tvill(r); return { type: "fyll", sp: "Ordene høres like ut. Hvilket passer her?", tekst: t.s, sprak: "en", hint: `Her trenger du ordet som betyr «${t.no}».`, losning: `${en(t.o)} betyr **${t.no}**, og ${en(t.b)} betyr **${t.bn}**. ${en(hel(t.s))}` }; },
  betyr: r => { const t = tvill(r); return { type: "valg", sp: `Hvilket ord betyr **${t.no}**?`, svar: t.o, feil: [t.b, ...r.trekk(TVILL.filter(y => y !== t.x), 1).map(y => y[0])], sprak: "en", hint: "Ordene høres like ut, så se på bokstavene.", losning: `${en(t.o)} betyr **${t.no}**, og ${en(t.b)} betyr **${t.bn}**.` }; },
  par: r => { const l = r.trekk(TVILL.filter(x => !/^(there|no|one|eye)$/.test(x[0])), 4); return { type: "par", sp: "Finn ordene som høres *like* ut.", par: l.map(x => [x[0], x[3]]), sprak: "en", hint: "Les ordene høyt. De staves ulikt, men lyden er den samme.", losning: l.map(x => `${en(x[0])} = ${x[1]}, ${en(x[3])} = ${x[4]}`).join("\n") }; },
  lytt: r => { const t = tvill(r); return { type: "valg", sp: "Lytt til setningen. Hvordan staves ordet som mangler?", fig: F.ark(en(hull(t.s))), ...lytt(hel(t.s), `Ordet betyr «${t.no}».`), svar: t.o, feil: [t.b], sprak: "en", hint: `Ordet betyr «${t.no}».`, losning: `${en(hel(t.s))} ${en(t.o)} betyr **${t.no}**.` }; },
  feil: r => { const t = tvill(r), b = rette(t.s)[1]; return { type: "merk", sp: "Ett ord høres riktig ut, men er skrevet feil. Trykk på det.", tekst: med(t.s, `[${b}]`), sprak: "en", hint: `${en(t.b)} betyr «${t.bn}». Passer det?`, losning: `Det skal stå ${en(rette(t.s)[0])}: ${en(hel(t.s))}` }; },
  skriv: r => { const t = tvill(r), o = rette(t.s)[0]; return { type: "fyll", sp: `Skriv ordet som betyr «${t.no}». Det høres ut som ${en(t.b)}, men staves annerledes.`, tekst: med(t.s, `[${o}]`), sprak: "en", hint: `Det begynner på **${o[0]}** og har ${o.length === 1 ? "én bokstav" : tallord(o.length) + " bokstaver"}.`, losning: en(hel(t.s)) }; },
  dobbel: r => { const x = r.av(R(`I [know|no] that the answer is [no|know].#Jeg vet at svaret er nei.
We can [see|sea] the [sea|see] from our window.#Vi kan se havet fra vinduet vårt.
[Two|Too] biscuits are not [too|two] many!#To kjeks er ikke for mange!
Can you [hear|here] the music from [here|hear]?#Kan du høre musikken herfra?
[Their|There] cat is over [there|their].#Katten deres er der borte.
We [won|one] [one|won] game and lost three.#Vi vant ett spill og tapte tre.
She [ate|eight] [eight|ate] strawberries.#Hun spiste åtte jordbær.
[Where|Wear] do you [wear|where] that hat?#Hvor bruker du den hatten?
You are [right|write]. I must [write|right] it again.#Du har rett. Jeg må skrive det på nytt.
The rabbit ate the [whole|hole] carrot in its [hole|whole].#Kaninen spiste hele gulrota i hullet sitt.
The [knight|night] slept all [night|knight].#Ridderen sov hele natta.
He [blew|blue] up a [blue|blew] balloon.#Han blåste opp en blå ballong.`)); return { type: "fyll", sp: `Like lyder, ulike ord! «${x[1]}»`, tekst: x[0], sprak: "en", hint: "Ta ett hull om gangen. Hva skal ordet bety?", losning: en(hel(x[0])) }; }
};
ferdighet({
  id: "e4-lumske", fag: "engelsk", trinn: 4, kap: SB, navn: "Lumske ord", ikon: "🦊", om: "Stumme bokstaver i knife og lamb, og ord som høres helt like ut.",
  forklar: () => [
    { t: "Noen bokstaver *gjemmer seg* i engelske ord. Du ser dem, men du hører dem ikke. De er **stumme**.", f: kort([["🔪", [["k", "rod"], "nife"]], ["✍️", [["w", "rod"], "rite"]], ["👍", ["thum", ["b", "rod"]]]]) },
    { t: "Her er norsk til hjelp! Vi sier fortsatt k-en i **kn**iv og **kn**e. Det gjorde folk i England også for lenge siden: {en:knife}, {en:knee}.", f: F.tabell([["Norsk", "Engelsk"], ["**k**niv", en("knife")], ["**k**ne", en("knee")], ["**k**jenne, kunne", en("know")]]) },
    { t: "Andre ord er *tvillinger*. De høres helt like ut, men staves ulikt og betyr ulike ting.", f: kort([["🌊", ["s", ["ea", "bla"]]], "=", ["👀", ["s", ["ee", "rod"]]]]) },
    { t: "Hvordan vet du hvilken tvilling du skal bruke? Tenk på hva ordet **betyr** i setningen: {en:I can see the sea.}", f: setn(["I can ", ["see", "rod"], " the ", ["sea", "bla"], "."]) },
    { t: "En vanlig feil er å blande {en:their} og {en:there}. Husk: I {en:there} finner du {en:here}, og begge handler om *sted*.", f: kort([["📍", ["t", ["here", "gronn"]]], "≠", ["👨‍👩‍👧", ["the", ["ir", "rod"]]]]) }
  ],
  oppgave: (n, r) => r.av({ 1: [stumOpp.bokstav, stumOpp.betyr, tvillOpp.betyr, stumOpp.bokstav], 2: [stumOpp.mangler, stumOpp.setn, tvillOpp.fyll, tvillOpp.par, stumOpp.finn], 3: [tvillOpp.fyll, tvillOpp.lytt, stumOpp.finn, stumOpp.mangler, tvillOpp.feil], 4: [stumOpp.skriv, tvillOpp.feil, tvillOpp.skriv, tvillOpp.dobbel, stumOpp.diktat], 5: [tvillOpp.dobbel, tvillOpp.skriv, stumOpp.diktat, tvillOpp.feil] }[n])(r),
  rask: r => { const t = tvill(r); return { q: t.no, svar: t.o, feil: [t.b, ...r.trekk(TVILL.filter(y => y !== t.x), 2).map(y => y[r.sjanse(.5) ? 0 : 3])], sprak: "en" }; }
});

/* ---------- Ord du bruker hele tiden ---------- */
const VO = R(`bec[au]se#fordi#because#I'm happy [because|before|become] it's Friday.#becouse|becos|becaus
fr[ie]nd#venn#friend#Ella is my best [friend|front|field].#frend|freind|frind
p[eo]ple#mennesker, folk#people#There are many [people|purple|pupil] on the bus.#peple|poeple|pepole
s[ai]d#sa#said#"Hello!" [said|sad|salt] the parrot.#sed|sayd|siad
th[ey]#de#they#Where are Tom and Mia? [They|There|Then] are in the garden.#thay|thei|dey
col[ou]r/color#farge#colour#What [colour|corner|cooler] is your new bike?#coulor|coler|colur
fav[ou]rite/favorite#favoritt, yndlings-#favourite#Pizza is my [favourite|fourteen|forest] food.#favorit|favurite|favoritte
b[eau]tiful#vakker#beautiful#What a [beautiful|because|before] sunset!#beutiful|butiful|beautifull
sch[oo]l#skole#school#We walk to [school|shoal|cool] every day.#skool|scool|schol
al[wa]ys#alltid#always#I [always|away|all] brush my teeth before bed.#allways|alwais|olways
wh[ich]#hvilken, som#which#[Which|Witch|With] cake do you want, the big or the small one?#wich|whitch|whish
w[ou]ld#ville#would#[Would|World|Wood] you like some tea?#wuld|woud|wold
c[ou]ld#kunne#could#We [could|cold|cloud] hear the sea from our tent.#cud|coud|culd
l[augh]#å le#laugh#Clowns make me [laugh|lunch|later].#laf|lauf|laught
en[ough]#nok#enough#No, thanks. I have had [enough|even|engine].#enuf|enof|enogh
birth[day]#bursdag#birthday#Happy [birthday|bathroom|bird]!#birtday|bithday|brithday
tog[e]ther#sammen#together#We always walk to school [together|tomorrow|different].#togheter|togethere|tugether
tom[orr]ow#i morgen#tomorrow#Today is Friday, so [tomorrow|yesterday|tonight] is Saturday.#tommorow|tomorow|tommorrow
diff[er]ent#forskjellig#different#The twins look the same, but they are very [different|drinking|dinner].#diffrent|diferent|differnt
d[augh]ter#datter#daughter#Mum and Dad have one [daughter|doctor|dinner] and two sons.#dauther|dawter|doughter
min[ute]#minutt#minute#Wait a [minute|mouse|mountain], please!#minit|minutt|minite
b[e]fore#før#before#Wash your hands [before|because|between] dinner.#befor|bifore|beforr
int[e]resting#interessant#interesting#This book about space is very [interesting|internet|inside].#intresting|interessting|interestin
Febr[ua]ry#februar#February#[February|Friday|Fairy] is the shortest month.#Febuary|February's|Februar
[eigh]t#åtte#eight#An octopus has [eight|eat|light] arms.#eigth|eihgt|aight
lang[ua]ge#språk#language#Which [language|luggage|sandwich] do they speak in Spain?#langauge|languige|langage
m[ou]ntain#fjell#mountain#There is snow on top of the [mountain|minute|month].#montain|mountan|mauntain
neighb[ou]r/neighbor#nabo#neighbour#Our [neighbour|number|night] has a trampoline.#nabour|neigbour|nieghbour
c[ou]ntry#land#country#Norway is a long and narrow [country|corner|counter].#contry|countrie|countri
child[re]n#barn (flere)#children#There are twenty [children|chicken|kitchen] in my class.#childen|childrens|childern
bel[ie]ve#å tro#believe#I don't [believe|begin|balloon] in ghosts.#beleive|belive|beleve
imp[or]tant#viktig#important#It is [important|interested|inside] to wear a helmet.#importent|inportant|importand
r[ea]lly#virkelig#really#Your drawing is [really|ready|early] good!#realy|relly|reely
an[y]thing#noe (når vi spør eller sier nei)#anything#I can't see [anything|angry|animal] in the dark.#anyting|enything|anythink
q[u]estion#spørsmål#question#Can I ask you a [question|queen|quarter]?#qestion|questoin|kwestion
s[ur]prise#overraskelse#surprise#Close your eyes. I have a [surprise|sunrise|summer] for you!#suprise|surprice|surprisse
th[ough]t#tenkte, trodde#thought#I [thought|through|though] you were at home.#thougt|thougth|tought
w[ate]r#vann#water#Can I have a glass of [water|winter|waiter]?#watter|wather|woter
s[i]ster#søster#sister#My little [sister|system|six] is three years old.#sisster|sistar|syster
[ea]rly#tidlig#early#I got up very [early|easy|ear] this morning.#erly|earley|urly`).map((x, i) => { const [m, alt] = x[0].split("/"), o = m.replace(/[[\]]/g, ""); return { e: "", m, o, alle: alt ? [o, alt] : undefined, no: x[1], g: "", s: x[3], p: [m.match(/\[([^\]]+)\]/)[1]], f: L(x[4]), i }; }).filter(x => x.o !== "February");
const HUSK = R(`friend#Vennskap skal vare til slutten: fri**end**. {en:End} betyr «slutt».#🤝#«Vennskap skal vare til slutten. Se etter det engelske ordet for *slutt*.»
because#Pass på **au** i midten. Si det rart for deg selv: «be-ca-use».#🧠#«Si det rart, i tre biter, og bruk (*use*) den siste.»
people#Si det som «pe-o-ple» inni deg når du skriver.#👥#«Det gjemmer seg en *o* mellom to e-er.»
beautiful#Det begynner med **beau**, som er fransk for «vakker».#🌸#«Det begynner med et fransk ord med tre vokaler på rad.»
together#Del det i tre: **to-get-her**.#👭#«Del det i tre små engelske ord: *til – få – hennes*.»
believe#Se etter ordet **lie** inni: be-**lie**-ve.#🔎#«Det gjemmer seg en *løgn* inni ordet.»
island#Et {en:island} **is land** med vann rundt!#🏝️#«Ordet *er land*, sier det selv, men s-en er stum.»
hear#Du hører med øret: h**ear**. {en:Ear} betyr «øre».#👂#«Det har et *øre* inni seg.»
said#Selv om det høres ut som «sed», skrives det med **ai**.#💬#«Det høres ut som *sed*, men du skal skrive ai.»
different#Husk e-en du nesten ikke hører: diff**e**rent.#🍎#«Det har dobbel *f* og en e du nesten ikke hører.»
tomorrow#Én **m** og to **r**-er.#📅#«Én *m*, to *r*-er.»
question#Etter **q** kommer det nesten alltid en **u** på engelsk.#❓#«Etter den sjeldne første bokstaven kommer det en *u*.»
enough#**gh** høres ut som f her: «inaff».#🖐️#«De to siste bokstavene høres ut som *f*.»
Wednesday#Si det slik du skriver det: «Wed-nes-day».#📆#«Hver uke har én, og d-en i midten er stum.»`);
const voFeil = r => { const x = r.av(VO.filter(y => rette(y.s)[0].toLowerCase() === y.o)), o = rette(x.s)[0], f0 = r.av(x.f), f = o[0] === x.o[0] ? f0 : stor1(f0); return { type: "merk", sp: "Ett ord er stavet feil. Trykk på det.", tekst: med(x.s, `[${f}]`), sprak: "en", hint: `Se etter ordet som betyr «${x.no}».`, losning: `**${f}** skal skrives **${o}**: ${en(hel(x.s))}` }; };
const voHusk = r => { const x = r.av(HUSK); return { type: "valg", sp: `Hvilket ord passer dette husketrikset til?\n${x[3]}`, svar: x[0], feil: r.trekk(HUSK.filter(y => y !== x && !(/laugh|enough/.test(y[0] + x[0]) && /laugh/.test(y[0]))), 3).map(y => y[0]), sprak: "en", hint: "Se på hvert ord. Hvor finner du det trikset snakker om?", losning: `${en(x[0])}: ${x[1]}` }; };
const voRett = r => { const l = r.trekk(VO, 3), rk = l.map(x => x.o), i = r.hel(0, 2); return { type: "valg", sp: "I hvilken rad er *alle* ordene stavet riktig?", svar: rk.join(", "), feil: [0, 1, 2].map(j => rk.map((o, k) => k === (i + j) % 3 ? l[k].f[j % l[k].f.length] : o).join(", ")), sprak: "en", hint: "Ta ett ord om gangen, og sammenlign radene.", losning: `Riktig er ${og(rk.map(en))}.` }; };
ferdighet({
  id: "e4-vanlige-ord", fag: "engelsk", trinn: 4, kap: SB, navn: "Ord du bruker hele tiden", ikon: "⭐", om: "Lær å stave ord som because, friend, people og said.",
  forklar: () => [
    { t: "Noen ord dukker opp *overalt*, men de er vanskelige å stave. Kan du dem, blir det mye lettere å lese og skrive engelsk!", f: F.brikker(["because", "friend", "people", "said"], { farger: ["rod", "bla", "gronn", "lilla"] }) },
    { t: "Slik lærer du et ord: **Se** på det, **si** det, **dekk** det til, **skriv** det og **sjekk**.", f: punkter(["1. Se", "2. Si", "3. Dekk til", "4. Skriv", "5. Sjekk"]) },
    { t: "Lag husketriks! I {en:friend} står {en:end} til slutt. Vennskap skal vare til slutten.", f: setn(["fri", ["end", "rod"]], 44) },
    { t: "En vanlig feil er å skrive slik det høres ut. {en:Said} høres ut som «sed», men skrives med **ai**.", f: rett('"Hi!" sed Tom.', '"Hi!" said Tom.') },
    { t: "Noen ord staves ulikt i ulike land. Britene skriver {en:colour}, og amerikanerne skriver {en:color}. Begge er riktige, men hold deg til én av dem i samme tekst.", f: kort([["🇬🇧", ["colo", ["u", "bla"], "r"]], ["🇺🇸", ["color"]]]) }
  ],
  oppgave: (n, r) => lydOppg(VO.filter(x => n > 1 ? n > 2 || x.o.length < 8 : x.o.length < 7), n, r, { gal: x => x.f, p: .35, egne: { 1: [voHusk], 2: [voFeil, voHusk], 3: [voFeil, voHusk], 4: [voFeil, voRett], 5: [voRett, voFeil] } }),
  rask: r => { const x = r.av(VO); return { q: x.no, svar: x.o, feil: x.f.slice(0, 3), sprak: "en" }; }
});

/* ============================================================
   ORD RUNDT DEG
   ============================================================ */
const HJEM = lagTema(`🍳#kitchen#kjøkken#r#Dad is making pancakes in the [kitchen|bathroom|garage].#Pappa lager pannekaker på kjøkkenet.#We cook food in this room.
🛁#bathroom#bad#r#I brush my teeth in the [bathroom|kitchen|garden].#Jeg pusser tennene på badet.#You wash and brush your teeth in this room.
#bedroom#soverom#r#I sleep in my [bedroom|kitchen|fridge].#Jeg sover på soverommet mitt.#You sleep in this room.
🛋️#living room#stue#r#We watch films on the sofa in the [living room|bathroom|garage].#Vi ser film i sofaen i stua.#The family sits together here, often on a sofa.
#garage#garasje#r#The car is parked in the [garage|bedroom|cupboard].#Bilen står parkert i garasjen.#This is the car's room.
#garden/yard#hage#r#Grandma grows roses in her [garden|sink|bathroom].#Bestemor dyrker roser i hagen sin.#It is outside the house. You can grow flowers and vegetables here.
🛏️#bed#seng#m#The cat is asleep on my [bed|sink|window].#Katten sover på senga mi.#It is soft, and you lie on it all night.
#table#bord#m#Put the plates on the [table|lamp|curtain].#Sett tallerkenene på bordet.#It has four legs, but it can't walk. We eat dinner at it.
🪑#chair#stol#m#Sit down on this [chair|lamp|oven].#Sett deg på denne stolen.#It has four legs and a back, and you sit on it.
#shelf#hylle#m#My books are on the [shelf|bath|toilet].#Bøkene mine står i hylla.#It is on the wall, and you can put books on it.
#cupboard#skap (med hyller)#m#The cups are in the kitchen [cupboard|curtain|carpet].#Koppene er i kjøkkenskapet.#It has doors, and we keep cups and plates in it.
💡#lamp#lampe#m#It is dark. Can you turn on the [lamp|chair|bath]?#Det er mørkt. Kan du skru på lampa?#It gives us light in the evening.
🪞#mirror#speil#m#I can see my face in the [mirror|carpet|shelf].#Jeg kan se ansiktet mitt i speilet.#When you look at it, you see yourself.
#carpet#teppe (på gulvet)#m#There is a soft [carpet|ceiling|fridge] on the floor.#Det er et mykt teppe på gulvet.#It is soft and lies on the floor.
#curtains#gardiner#m#Close the [curtains|stairs|chairs], please. The sun is in my eyes.#Trekk for gardinene, er du snill. Jeg har sola i øynene.#They hang in front of the window.
🚪#door#dør#h#Somebody is knocking on the [door|lamp|bed].#Noen banker på døra.#You open it to go into a room.
🪟#window#vindu#h#Look out of the [window|cupboard|mirror]! It's snowing.#Se ut av vinduet! Det snør.#It is made of glass, and you can look out through it.
#roof#tak (utenpå huset)#h#There is snow on the [roof|sofa|shelf] of our house.#Det er snø på taket av huset vårt.#It is on top of the house and keeps the rain out.
#wall#vegg#h#There is a picture on the [wall|floor|roof].#Det henger et bilde på veggen.#A room has four of these, and you can hang pictures on them.
#floor#gulv, etasje#h#I dropped my sandwich on the [floor|ceiling|wall].#Jeg mistet smørbrødet mitt på gulvet.#You walk on it when you are inside.
🪜#stairs#trapp#h#We go up the [stairs|windows|walls] to the bedrooms.#Vi går opp trappa til soverommene.#You walk on them to go up or down in a house.
#fridge#kjøleskap#m#Put the milk back in the [fridge|oven|sink].#Sett melka tilbake i kjøleskapet.#It is cold inside, and it keeps the milk fresh.
#oven#stekeovn#m#The bread is baking in the [oven|fridge|bath].#Brødet stekes i ovnen.#It gets very hot, and you bake bread in it.
#sink#vask#m#Wash the cups in the [sink|bed|cupboard].#Vask koppene i vasken.#You wash your hands or the cups in it.`.replace("There is a picture on the [wall|floor|roof]", "A picture is hanging on the [wall|floor|bath]"));
const ROM = [["kitchen", "🍳", "kjøkkenet"], ["bathroom", "🛁", "badet"], ["bedroom", "🛏️", "soverommet"], ["living room", "🛋️", "stua"], ["garage", "🚗", "garasjen"], ["garden", "🌳", "hagen"]], HDYR = R("🐱#cat#katten\n🐶#dog#hunden\n🐰#rabbit#kaninen\n🐭#mouse#musa\n🐸#frog#frosken\n🦔#hedgehog#pinnsvinet");
const husFig = inn => { let s = `<path d="M10 62 L150 8 L290 62 Z" fill="${FARGE.rod}" stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"/>`; ROM.forEach(([, e], i) => { const ute = i > 3, x = ute ? 300 : 14 + (i % 2) * 136, y = ute ? 66 + (i - 4) * 96 : 66 + Math.floor(i / 2) * 96, w = ute ? 128 : 136; s += `<rect x="${x}" y="${y}" width="${w}" height="96" fill="${i === 5 ? "#bfe6b0" : "var(--felt)"}" stroke="${i === 5 ? "#1d1a2f" : FARGE.ink}" stroke-width="3"/><text x="${x + 38}" y="${y + 58}" font-size="40" text-anchor="middle">${e}</text>`; (inn[i] || []).forEach((d, j) => { const m = inn[i].length > 2; s += `<text x="${x + (m ? 60 + j * 26 : 78 + j * 28)}" y="${y + 86}" font-size="${m ? 24 : inn[i].length > 1 ? 26 : 34}" text-anchor="middle">${d}</text>`; }); }); return F.svg(436, 264, s, { alt: "Et hus med kjøkken, bad, soverom og stue. Ved siden av er det en garasje og en hage.", maks: 430 }); };
const husOpp = k => r => {
  const D = r.trekk(HDYR, 3), P = r.trekk([0, 1, 2, 3, 4, 5], 3), inn = {}; D.forEach((d, i) => { inn[P[i]] = [d[0]]; }); const i = r.hel(0, 2), [d, rom] = [D[i], ROM[P[i]]], f = husFig(inn), los = `${stor1(d[2])} er ${/kjøkken|bad|soverom/.test(rom[2]) ? "på" : "i"} ${rom[2]}: ${en(`The ${d[1]} is in the ${rom[0]}.`)}`, andre = r.trekk(ROM.filter(x => x !== rom), 3);
  if (k === 1) return { type: "valg", sp: en(`Where is the ${d[1]}?`), fig: f, svar: `In the ${rom[0]}.`, feil: andre.map(x => `In the ${x[0]}.`), sprak: "en", hint: `${en(stor1(d[1]))} er ${d[2]}. Hva slags rom er det i?`, losning: los };
  if (k === 2) { const j = r.hel(1, 2), a = D[(i + j) % 3], b = D[(i + 3 - j) % 3], ra = ROM[P[(i + j) % 3]], rb = ROM[P[(i + 3 - j) % 3]]; return { type: "valg", sp: "Hvilken setning passer til bildet?", fig: f, svar: `The ${d[1]} is in the ${rom[0]}.`, feil: [`The ${d[1]} is in the ${ra[0]}.`, `The ${a[1]} is in the ${rb[0]}.`, `The ${b[1]} is in the ${rom[0]}.`], sprak: "en", hint: "Finn ett dyr om gangen, og se hvilket rom det er i.", losning: los }; }
  const n1 = r.hel(1, 3), n2 = r.hel(2, 3), [q, w] = r.trekk(HDYR.filter(x => x[1] !== "mouse"), 2), m = {}; m[P[0]] = Array(n1).fill(q[0]); m[P[1]] = Array(n2).fill(w[0]); const g = husFig(m), ro = ROM[P[0]][0], ord = n => ["", "one", "two", "three"][n], s = n1 === 1 ? `There is a ${q[1]} in the ${ro}.` : `There are ${ord(n1)} ${q[1]}s in the ${ro}.`;
  if (k === 3) return { type: "valg", sp: "Hvilken setning passer til bildet?", fig: g, svar: s, feil: [n1 === 1 ? `There are a ${q[1]} in the ${ro}.` : `There is ${ord(n1)} ${q[1]}s in the ${ro}.`, n1 === 1 ? `There is a ${w[1]} in the ${ro}.` : `There are ${ord(n1)} ${w[1]}s in the ${ro}.`, `There are ${ord(n1 === 3 ? 2 : n1 + 1)} ${q[1]}s in the ${ro}.`], sprak: "en", hint: "{en:There is} når det er én, {en:there are} når det er flere.", losning: `${n1 === 1 ? "Det er én, så vi sier {en:there is}." : "Det er flere, så vi sier {en:there are}."} ${en(s)}` };
  return { type: "tekst", sp: `Skriv en setning om det du ser ${/kitchen|bath|bed/.test(ro) ? "på" : "i"} ${ROM[P[0]][2]}. Begynn med ${en("There is")} eller ${en("There are")}.`, fig: g, svar: n1 === 1 ? [s, s.replace("There is a", "There is one"), s.replace("There is", "There's")] : [s, s.replace(ord(n1), String(n1))], sprak: "en", hint: `Rommet heter ${en("the " + ro)}. Er det ett dyr, eller er det flere?`, losning: en(s) };
};
ferdighet({
  id: "e4-hjem", fag: "engelsk", trinn: 4, kap: SC, navn: "Hjemme hos oss", ikon: "🏠", om: "Rom, møbler og ting i huset, og there is og there are.",
  forklar: () => [
    { t: "Mange rom slutter på {en:-room}, som betyr «rom»: {en:bedroom} er sengerom, og {en:bathroom} er baderom.", f: kort([["🛏️", [["bed", "bla"], ["room", "rod"]]], ["🛁", [["bath", "bla"], ["room", "rod"]]]]) },
    { t: "Vil du fortelle hva som finnes et sted, bruker du {en:there is} om *én* og {en:there are} om *flere*.", f: F.tabell([["Én", "Flere"], [en("There is a cat."), en("There are two cats.")]]) },
    { t: "Se på huset! {en:There is a dog in the garden, and there are two frogs in the bathroom.}", f: husFig({ 5: ["🐶"], 1: ["🐸", "🐸"] }) },
    { t: "En vanlig feil er å si {en:It is a cat in the garden} fordi vi sier «det er» på norsk. Når noe *finnes*, må du si {en:there}.", f: rett("It is a cat in the garden.", "There is a cat in the garden.", 21) },
    { t: "Pass på {en:roof} og {en:ceiling}! {en:Roof} er taket *utenpå*, og {en:ceiling} er taket *inne* i rommet.", f: kort([["🏠", [["roof", "rod"]]], "≠", ["💡", [["ceiling", "bla"]]]]) }
  ],
  oppgave: (n, r) => ordOppg(HJEM, n, r, { gr: { r: "Rom og plasser", m: "Møbler og ting", h: "Vegger, dører og tak" }, unna: ["bed bedroom", "table chair shelf", "carpet floor", "window door", "living_room bedroom", "curtains window", "cupboard shelf fridge", "roof wall floor"], p: .4, egne: { 1: [husOpp(1)], 2: [husOpp(2)], 3: [husOpp(3)], 4: [husOpp(4)], 5: [husOpp(4)] } }),
  rask: ordRask(HJEM)
});

/* ---------- Fritid ---------- */
const FRITID = lagTema(`⚽#play football#spille fotball#s#We [play football|play chess|play the piano] with eleven players in each team.#Vi spiller fotball med elleve spillere på hvert lag.#You kick a ball and try to score a goal.
🏊#swim#svømme#s#You need goggles when you [swim|read|bake].#Du trenger svømmebriller når du svømmer.#You do this in a pool or in the sea.
🚲#ride a bike#sykle#s#Wear a helmet when you [ride a bike|play cards|draw].#Bruk hjelm når du sykler.#You do this on two wheels.
⛷️#ski#gå på ski#s#Many Norwegians [ski|swim|bake] in the snow at Easter.#Mange nordmenn går på ski i snøen i påsken.#You do this on snow, with something long and thin on your feet.
⛸️#skate#gå på skøyter#s#We [skate|ski|swim] on the ice behind the school.#Vi går på skøyter på isen bak skolen.#You do this on ice.
🧗#climb#klatre#s#Use a rope when you [climb|paint|dance] up the wall.#Bruk tau når du klatrer opp veggen.#You use your hands and feet to go up a wall or a tree.
🏃#run#løpe#s#[Run|Read|Sleep], or we'll miss the bus!#Løp, ellers rekker vi ikke bussen!#It is faster than walking.
💃#dance#danse##I love music, so I like to [dance|fish|read] to it.#Jeg elsker musikk, så jeg liker å danse til den.#You move your body to music.
🎤#sing#synge#k#My sister and I [sing|skate|cook] in a choir.#Søsteren min og jeg synger i et kor.#You make music with your voice.
🎨#paint#male#k#I need a brush and three colours to [paint|run|swim] a sunset.#Jeg trenger en pensel og tre farger for å male en solnedgang.#You do this with a brush and many colours.
🎹#play the piano#spille piano#k#Can you [play the piano|play football|ski] with both hands?#Kan du spille piano med begge hendene?#You make music on black and white keys.
🎸#play the guitar#spille gitar#k#I need new strings before I can [play the guitar|ride a bike|play chess].#Jeg trenger nye strenger før jeg kan spille gitar.#You make music on six strings.
#draw#tegne#k#Give me a pencil, and I will [draw|swim|ride] a dragon.#Gi meg en blyant, så skal jeg tegne en drage.#You make a picture with a pencil.
📖#read#lese#r#I [read|sing|run] a book in bed every night.#Jeg leser ei bok i senga hver kveld.#You need a book or a comic to do this.
🎮#play computer games#spille dataspill#r#My brother and I [play computer games|play the piano|go fishing] on the big screen.#Broren min og jeg spiller dataspill på den store skjermen.#You sit in front of a screen and try to get to the next level.
♟️#play chess#spille sjakk##We [play chess|play football|play the guitar] on a board with 64 squares.#Vi spiller sjakk på et brett med 64 ruter.#You need a king, a queen and a board with black and white squares.
🎣#go fishing#dra på fisketur#u#We [go fishing|go shopping|play cards] in Grandad's boat and catch our dinner.#Vi drar på fisketur i båten til bestefar og fanger middagen vår.#You need a rod, a hook and some water.
🏕️#go camping#dra på telttur#u#We [go camping|play chess|go shopping] in the forest and sleep in a tent.#Vi drar på telttur i skogen og sover i telt.#You sleep in a tent when you do this.
🧁#bake#bake#r#On Sundays we [bake|climb|skate] buns in the oven.#På søndager baker vi boller i ovnen.#You make bread or cakes in the oven.
🎬#watch films#se på film##We [watch films|ride horses|go swimming] on the big screen and eat popcorn.#Vi ser på film på storskjermen og spiser popkorn.#You sit on the sofa or in the cinema, look at a screen and eat popcorn.
🐴#ride a horse#ri#s#You need a saddle when you [ride a horse|play cards|go fishing].#Du trenger sal når du rir.#You sit on an animal's back when you do this.`);
const UKER = "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" "), HOFTE = [["always", "alltid", 7], ["often", "ofte", 5], ["sometimes", "noen ganger", 2], ["never", "aldri", 0]], AKT = R("swim#svømmer#swims\nread a book#leser ei bok#reads a book\nplay chess#spiller sjakk#plays chess\nbake#baker#bakes\ndance#danser#dances\nplay football#spiller fotball#plays football\npaint#maler#paints\nclimb#klatrer#climbs");
const oftFig = l => { const w = 118, c = 33, h = 38; let s = "MTWTFSS".split("").map((d, i) => F.tx(w + c * i + c / 2, 24, d, { s: 17, f: "graa" })).join(""); l.forEach(([a, v], j) => { const y = 34 + j * h; s += `<rect x="2" y="${y}" width="${w + 7 * c}" height="${h - 6}" rx="8" fill="var(--felt)"/><text x="10" y="${y + 22}" font-size="16" font-weight="700" fill="${FARGE.ink}">${escT(a)}</text>`; for (let i = 0; i < 7; i++) s += `<circle cx="${w + c * i + c / 2}" cy="${y + 16}" r="10" fill="${v.includes(i) ? FARGE.gronn : "none"}" stroke="${v.includes(i) ? FARGE.gronn : FARGE.graa}" stroke-width="2" ${v.includes(i) ? "" : 'opacity=".45"'}/>`; }); return F.svg(w + 7 * c + 4, 34 + l.length * h, s, { alt: "Ei uke fra mandag til søndag. Grønne prikker viser dagene.", maks: 430 }); };
const ofteOpp = k => r => {
  const nv = r.av(NAVN), A = r.trekk(AKT, 3), H = r.trekk(HOFTE, 3), V = H.map(h => r.trekk([0, 1, 2, 3, 4, 5, 6], h[2])), i = r.hel(0, 2), f = oftFig(A.map((a, j) => [a[0], V[j]])), los = `${nv} gjør det ${H[i][2]} av 7 dager: ${en(`${nv} ${H[i][0]} ${A[i][2]}.`)}`;
  if (k < 4) return { type: "valg", sp: `Tabellen viser uka til ${nv}. Hvilken setning er riktig?`, fig: f, svar: `${nv} ${H[i][0]} ${A[i][2]}.`, feil: HOFTE.filter(h => h !== H[i]).map(h => `${nv} ${h[0]} ${A[i][2]}.`), sprak: "en", hint: "{en:Always} = alltid, {en:often} = ofte, {en:sometimes} = noen ganger, {en:never} = aldri.", losning: los };
  return { type: "fyll", sp: `Tabellen viser uka til ${nv}. Skriv {en:always, often, sometimes} eller {en:never}.`, fig: f, tekst: `${nv} [${H[i][0]}] ${A[i][2]}.`, sprak: "en", hint: `Tell prikkene ved ${en(A[i][0])}. Er det alle dagene, mange, noen få eller ingen?`, losning: los };
};
const likerIng = r => { const x = r.av(R(`swim#swimming#swiming|swims#Jeg liker å svømme.#I like
run#running#runing|run#Hun elsker å løpe.#She loves
dance#dancing#danceing|dances#Vi liker å danse.#We like
read#reading#readding|read#Jeg elsker å lese.#I love
bake#baking#bakeing|bake#Han liker å bake.#He likes
climb#climbing#climming|climbs#De elsker å klatre.#They love
ski#skiing#sking|skis#Vi elsker å gå på ski.#We love
skate#skating#skateing|skates#Jeg liker å gå på skøyter.#I like
draw#drawing#drawwing|draws#Han liker å tegne.#He likes
sing#singing#singging|sings#Hun elsker å synge.#She loves`)); return { type: "fyll", sp: `Hvilken form passer? «${x[3]}»`, tekst: `${x[4]} [${x[1]}|${x[2]}].`, sprak: "en", hint: "Etter {en:like} og {en:love} kan verbet få **-ing**. Pass på stavemåten.", losning: `${en(`${x[4]} ${x[1]}.`)} ${/([a-z])\1ing/.test(x[1]) && !/skiing/.test(x[1]) ? "Siste bokstav blir dobbel fordi vokalen er kort." : /e$/.test(x[0]) ? "Den stumme e-en forsvinner før -ing." : "Vi setter bare -ing bakerst."}` }; };
ferdighet({
  id: "e4-fritid", fag: "engelsk", trinn: 4, kap: SC, navn: "Fritid og hobbyer", ikon: "⚽", om: "Fortell hva du liker å gjøre, og hvor ofte du gjør det.",
  forklar: () => [
    { t: "«Hva liker du å gjøre?» heter {en:What do you like doing?} Etter {en:like} og {en:love} kan verbet få **-ing**.", f: chat([["Zara", "What do you like doing?"], ["Max", "I love climbing! And you?"], ["Zara", "I like reading comics."]]) },
    { t: "Vi sier {en:play} om ball og spill, og {en:play the} om instrumenter: {en:play football}, men {en:play the guitar}.", f: F.tabell([["Ball og spill", "Instrument"], [en("play football"), en("play the guitar")], [en("play chess"), en("play the piano")]]) },
    { t: "Hvor ofte gjør du det? {en:Always} er alltid, {en:often} er ofte, {en:sometimes} er noen ganger, og {en:never} er aldri.", f: oftFig([["always", [0, 1, 2, 3, 4, 5, 6]], ["often", [0, 1, 3, 4, 6]], ["sometimes", [1, 5]], ["never", []]]) },
    { t: "Ordet står *før* verbet: {en:I often swim.} En vanlig feil er å følge den norske rekkefølgen.", f: rett("I swim often on Mondays.", "I often swim on Mondays.") },
    { t: "Vær med i samtalen: Si hva du liker, og hvorfor!", f: setn(["I like skating ", ["because", "rod"], " it's fast."], 26) }
  ],
  oppgave: (n, r) => ordOppg(FRITID, n, r, { gr: { s: "Sport og bevegelse", k: "Kunst og musikk" }, unna: ["paint draw", "ski skate", "play_computer_games play_chess", "play_the_piano play_the_guitar", "swim go_fishing"], p: .4, egne: { 2: [ofteOpp(2)], 3: [ofteOpp(3), likerIng], 4: [ofteOpp(4), likerIng], 5: [ofteOpp(4), r => { const x = r.av(R(`often#I|play chess|after school#Jeg spiller ofte sjakk etter skolen.
never#We|watch films|on Mondays#Vi ser aldri på film på mandager.
always#They|sing|in the car#De synger alltid i bilen.
sometimes#I|bake|with my grandad#Jeg baker noen ganger sammen med bestefar.
often#My sister|reads|in the bath#Søsteren min leser ofte i badekaret.
never#He|swims|in cold water#Han svømmer aldri i kaldt vann.
always#Mum|runs|in the morning#Mamma løper alltid om morgenen.
sometimes#We|go camping|in the garden#Vi camper noen ganger i hagen.
often#You|laugh|at my jokes#Du ler ofte av vitsene mine.
never#I|draw|with a red pencil#Jeg tegner aldri med rød blyant.`)), [a, b, c] = L(x[1]), s = `${a} ${x[0]} ${b} ${c}.`, bi = s.split(" "); return { type: "bygg", sp: `Bygg setningen: «${x[2]}»`, svar: bi, skille: " ", ogsaa: /often|sometimes/.test(x[0]) ? [`${a} ${b} ${x[0]} ${c}.`] : undefined, sprak: "en", hint: `${en(stor1(x[0]))} står rett før verbet.`, losning: `${en(s)} På engelsk står ${en(x[0])} *før* verbet.` }; }] } }),
  rask: ordRask(FRITID)
});

/* ---------- Kropp og helse ---------- */
const HELSE = lagTema(`#head#hode#k#Put this hat on your [head|foot|elbow].#Sett denne hatten på hodet.#Your eyes, ears and nose are on it, and you wear a hat on it.
👁️#eye#øye#k#Close one [eye|tooth|toe] when you look through the telescope.#Lukk ett øye når du ser gjennom teleskopet.#You see with it.
👂#ear#øre#k#She whispers a secret in my [ear|knee|back].#Hun hvisker en hemmelighet i øret mitt.#You hear with it.
👃#nose#nese#k#I have a cold, and my [nose|elbow|neck] is running.#Jeg er forkjølet, og nesa renner.#You smell with it.
👄#mouth#munn#k#Open your [mouth|foot|back] and say "aah".#Gap opp og si «aaa».#You eat and talk with it.
🦷#tooth#tann#k#My front [tooth|toe|ear] is loose. I can move it with my tongue!#Fortanna mi er løs. Jeg kan bevege den med tunga!#It is white and hard, and you bite with it.
#neck#hals, nakke#k#A giraffe has a very long [neck|nose|toe].#En giraff har veldig lang hals.#You wear a scarf around it.
#shoulder#skulder#k#The parrot is sitting on the pirate's [shoulder|tooth|tongue].#Papegøyen sitter på skulderen til piraten.#It is between your neck and your arm.
💪#arm#arm#k#She held the baby in her [arms|ears|toes].#Hun holdt babyen i armene sine.#It is long, and there is a hand at the end of it.
#elbow#albue#k#You bend your arm at the [elbow|knee|neck].#Du bøyer armen i albuen.#It is in the middle of your arm, where you can bend it.
✋#hand#hånd#k#Put your [hand|knee|nose] up if you know the answer.#Rekk opp hånda hvis du vet svaret.#It has five fingers.
#stomach/tummy#mage#k#I ate too many buns, and now my [stomach|elbow|hair] hurts.#Jeg spiste for mange boller, og nå har jeg vondt i magen.#The food goes here when you have eaten it.
#back#rygg#k#He carries the rucksack on his [back|foot|nose].#Han bærer sekken på ryggen.#You can't see it without a mirror. You carry your school bag on it.
🦵#leg#bein#k#A flamingo often stands on one [leg|arm|ear].#En flamingo står ofte på ett bein.#You have two of these, and you walk with them.
#knee#kne#k#I fell off my bike and hurt my [knee|hair|cold].#Jeg falt av sykkelen og slo kneet.#It is in the middle of your leg, where you can bend it.
🦶#foot#fot#k#Which [foot|ear|tooth] do you kick the ball with?#Hvilken fot sparker du ballen med?#You put a sock and a shoe on it.
#headache#hodepine#s#The music is too loud. I'm getting a [headache|plaster|thumb].#Musikken er for høy. Jeg får hodepine.#When you have this, your head hurts.
#a cold#forkjølelse#s#I'm sneezing because I have got [a cold|a plaster|an elbow].#Jeg nyser fordi jeg er forkjølet.#You sneeze and your nose runs when you have this.
🌡️#fever/temperature#feber#s#You're very hot. I think you have a [fever|plaster|shoulder].#Du er veldig varm. Jeg tror du har feber.#Your body is too hot, and you should stay in bed.
🩹#plaster/band-aid#plaster#h#There is blood on your finger. You need a [plaster|headache|cold].#Det er blod på fingeren din. Du trenger et plaster.#You put it on a small cut.
💊#medicine#medisin#h#The doctor gave me some [medicine|fever|stairs] for my cough.#Legen ga meg medisin mot hosten.#You take it when you are ill, so that you get better.
🩺#doctor#lege#h#If you are very ill, you should see a [doctor|plaster|fever].#Hvis du er veldig syk, bør du gå til legen.#This person helps you when you are ill.`);
const KDEL = [["head", "hode", 150, 30], ["neck", "hals, nakke", 150, 67], ["shoulder", "skulder", 116, 84], ["elbow", "albue", 86, 122], ["hand", "hånd", 72, 164], ["stomach", "mage", 150, 136], ["knee", "kne", 134, 214], ["foot", "fot", 126, 262], ["leg", "bein (nederst)", 0, 0]].slice(0, 8);
const kroppFig = i => { const h = "#c98a5e", b = `<path d="M112 84 L84 124 L72 164 M188 84 L216 124 L228 164" fill="none" stroke="${h}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M134 170 V258 M166 170 V258" stroke="${h}" stroke-width="19" stroke-linecap="round"/><path d="M134 262 h-14 M166 262 h14" stroke="#1d1a2f" stroke-width="16" stroke-linecap="round"/><rect x="142" y="54" width="16" height="26" fill="${h}"/><path d="M118 76 h64 l14 14 -12 18 -4 -2 v62 h-60 v-62 l-4 2 -12 -18 Z" fill="${FARGE.bla}" stroke="#1d1a2f" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 164 h60 v34 h-26 l-4 -14 -4 14 h-26 Z" fill="${FARGE.lilla}" stroke="#1d1a2f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="150" cy="32" r="27" fill="${h}" stroke="#1d1a2f" stroke-width="2.5"/><path d="M124 26 a27 27 0 0 1 52 0 q-26 -12 -52 0" fill="#3a2417"/><circle cx="141" cy="34" r="3" fill="#1d1a2f"/><circle cx="159" cy="34" r="3" fill="#1d1a2f"/><path d="M141 45 q9 7 18 0" fill="none" stroke="#1d1a2f" stroke-width="2.5" stroke-linecap="round"/>`, [, , x, y] = KDEL[i]; return F.svg(300, 278, b + `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${FARGE.rod}" stroke-width="5"/>` + F.linje(x < 140 ? 14 : 286, y < 50 ? 20 : y - 14, x < 140 ? x - 22 : x + 22, y - 3, { f: "rod", b: 5, pil: true }), { alt: "En tegnet person. En rød ring viser én del av kroppen.", maks: 300 }); };
const kroppOpp = k => r => { const i = r.hel(0, 7), x = KDEL[i], los = `Pilen peker på ${x[1]}: ${en(x[0])}.`; return k < 3 ? { type: "valg", sp: "Hva heter den delen av kroppen som pilen peker på?", fig: kroppFig(i), svar: x[0], feil: r.trekk(KDEL.filter(y => y !== x), 3).map(y => y[0]), sprak: "en", hint: `På norsk heter det «${x[1]}».`, losning: los } : { type: "tekst", sp: "Hva heter den delen av kroppen som pilen peker på? Skriv på engelsk.", fig: kroppFig(i), svar: x[0] === "stomach" ? ["stomach", "tummy", "belly"] : x[0] === "neck" ? ["neck", "throat"] : x[0], sprak: "en", hint: `Ordet begynner på **${x[0][0]}** og har ${x[0].length} bokstaver.`, losning: los }; };
const legeOpp = k => r => { const x = r.av(R(`I have a headache.#Drink some water and lie down.#Put a plaster on your toe.|Eat more sweets.|Go to a loud concert.#{en:Headache} er hodepine. Hvile og vann hjelper ofte.
I cut my finger.#Wash it and put a plaster on it.#Drink hot tea.|Go to bed for a week.|Brush your teeth.#{en:Cut} betyr å kutte seg. Et lite kutt vasker vi og setter plaster på.
My tooth hurts.#You should see a dentist.#You should see a baker.|Eat some toffee.|Put on a hat.#{en:Tooth} er tann. Da er det tannlegen, {en:the dentist}, som hjelper.
I'm very tired today.#Go to bed early tonight.#Stay up all night.|Put on sunglasses.|See a dentist.#{en:Tired} betyr trøtt eller sliten. Da trenger du søvn.
I have a sore throat.#Drink something warm.#Shout as loud as you can.|Put a plaster on your knee.|Wash your hair.#{en:Sore throat} betyr vondt i halsen.
I think I'm going to be sick.#Here's a bucket. Sit down.#Here's some cake.|Let's go on the roller coaster!|Put on your skates.#{en:Be sick} betyr å kaste opp her. {en:Bucket} er ei bøtte.
I'm freezing!#Put on a warm jumper.#Open all the windows.|Eat an ice cream.|Take off your socks.#{en:I'm freezing} betyr «Jeg fryser».
I twisted my ankle.#Sit down and put some ice on it.#Run around the school.|Brush your teeth.|Put it in your ear.#{en:Ankle} er ankel. {en:Twisted} betyr at den er vridd.
A bee stung me!#Put something cold on it.#Hug the bee.|Go to sleep in the garden.|Put honey in your ears.#{en:Stung} betyr «stakk». Noe kaldt demper smerten. Blir du dårlig, må en voksen få vite det med en gang.
My eyes are tired from the screen.#Take a break and look out of the window.#Move closer to the screen.|Read in the dark.|Put a plaster on them.#{en:Take a break} betyr «ta en pause».`)); return k === 5 && r.sjanse(.5) ? { type: "valg", sp: `Hvem fikk dette rådet?\n${en(x[1])}`, svar: x[0], feil: ["I can't find my shoes.", "I'm hungry.", "It's my birthday."], sprak: "en", hint: "Hva hjelper rådet mot?", losning: x[3] } : { type: "valg", sp: "Hva er et godt råd?", fig: F.chat([[r.av(NAVN), en(x[0])], ["You", "…"]]), svar: x[1], feil: L(x[2]), sprak: "en", hint: "Finn ut hva som er galt først.", losning: x[3] }; };
ferdighet({
  id: "e4-helse", fag: "engelsk", trinn: 4, kap: SC, navn: "Kropp og helse", ikon: "🩹", om: "Si hvor det gjør vondt, og gi gode råd på engelsk.",
  forklar: () => [
    { t: "Mange ord om kroppen ligner på norske: {en:arm}, {en:hand}, {en:finger}, {en:foot}, {en:knee}.", f: kort([["✋", ["hand"]], ["💪", ["arm"]], ["🦶", ["foot"]]]) },
    { t: "Gjør noe vondt, sier du {en:My … hurts.} Det betyr «Jeg har vondt i …»", f: chat([["Nurse", "What's wrong?"], ["You", "My stomach hurts."]]) },
    { t: "{en:-ache} betyr «vondt, verk»: {en:headache}, {en:stomach ache}, {en:toothache}. Det uttales omtrent som «eik».", f: kort([["🤕", ["head", ["ache", "rod"]]], ["🦷", ["tooth", ["ache", "rod"]]]]) },
    { t: "Vil du gi et råd, bruker du {en:should}: {en:You should rest.} betyr «Du bør hvile».", f: chat([["Leo", "I have a fever."], ["Mum", "You should stay in bed today."]]) },
    { t: "En vanlig feil er å si {en:I have pain in the head}. Vi sier heller {en:I have a headache} eller {en:My head hurts}.", f: rett("I have pain in the head.", "I have a headache.") }
  ],
  oppgave: (n, r) => ordOppg(HELSE, n, r, { gr: { k: "Kroppen", s: "Når du er syk", h: "Til hjelp" }, unna: ["leg foot knee", "arm hand elbow shoulder", "neck shoulder head", "fever medicine a_cold headache", "head headache", "back shoulder"], p: .45, egne: { 1: [kroppOpp(1)], 2: [kroppOpp(2), legeOpp(2)], 3: [legeOpp(3), kroppOpp(3)], 4: [kroppOpp(4), legeOpp(4)], 5: [legeOpp(5), kroppOpp(5)] } }),
  rask: ordRask(HELSE)
});

/* ---------- Yrker ---------- */
const YRKE = lagTema(`#doctor#lege#h#The [doctor|baker|pilot] listens to my heart.#Legen lytter på hjertet mitt.#I help people who are ill, and I work at a hospital or a surgery.
#nurse#sykepleier#h#The [nurse|farmer|painter] at the hospital brings me my medicine.#Sykepleieren på sykehuset kommer med medisinen min.#I look after patients at the hospital, day and night, together with the doctors.
#dentist#tannlege#h#The [dentist|vet|builder] looks at my teeth.#Tannlegen ser på tennene mine.#Open your mouth, please! I look after your teeth.
#vet#dyrlege#h#Our dog is ill, so we take him to the [vet|dentist|pilot].#Hunden vår er syk, så vi tar ham med til dyrlegen.#My patients can't talk. Some of them bark!
👩‍🏫#teacher#lærer#p#The [teacher|plumber|farmer] writes the homework on the board.#Læreren skriver leksene på tavla.#I work at a school and help children learn.
👩‍🚒#firefighter#brannkonstabel##The [firefighter|baker|hairdresser] rescued the cat from the burning house.#Brannkonstabelen reddet katten ut av det brennende huset.#I drive a big red engine and put out fires.
👮#police officer#politibetjent##The [police officer|cook|dentist] stopped the car because it drove too fast.#Politibetjenten stoppet bilen fordi den kjørte for fort.#I help to keep people safe, and I catch thieves.
🧑‍🍳#cook/chef#kokk#m#The [cook|vet|pilot] tastes the soup before she serves it.#Kokken smaker på suppa før hun serverer den.#I make food in a restaurant.
#baker#baker#m#The [baker|driver|dentist] gets up at four o'clock to make fresh bread.#Bakeren står opp klokka fire for å lage ferskt brød.#I get up very early to make bread and buns.
👨‍🌾#farmer#bonde#m#The [farmer|singer|teacher] milks the cows every morning.#Bonden melker kuene hver morgen.#I have cows, sheep and a tractor.
#fisherman/fisher#fisker#m#The [fisherman|teacher|hairdresser] goes out in his boat before the sun is up.#Fiskeren drar ut i båten sin før sola står opp.#I work on a boat and use a net.
👷#builder#bygningsarbeider#b#The [builder|nurse|singer] is making a new wall for the house.#Bygningsarbeideren lager en ny vegg til huset.#I wear a hard hat and build houses.
#carpenter#snekker#b#The [carpenter|baker|vet] made this table out of wood.#Snekkeren lagde dette bordet av tre.#I make tables, doors and stairs out of wood.
#plumber#rørlegger#b#There is water all over the floor! Call a [plumber|painter|singer]!#Det er vann over hele gulvet! Ring en rørlegger!#Is your sink broken? I repair pipes, toilets and showers.
#electrician#elektriker#b#The [electrician|farmer|dentist] is putting in new lights.#Elektrikeren setter inn nye lamper.#I work with cables and lights, and I know what is safe.
🧑‍🔧#mechanic#mekaniker#b#The car won't start, so we need a [mechanic|nurse|cook].#Bilen vil ikke starte, så vi trenger en mekaniker.#I repair cars and engines.
🧑‍🎤#singer#sanger#k#The [singer|driver|builder] sings three songs on the stage.#Sangeren synger tre sanger på scenen.#I use my voice on a stage.
🧑‍🎨#artist#kunstner#k#The [artist|plumber|pilot] is painting a picture of the sea.#Kunstneren maler et bilde av havet.#I paint, draw or make things that people look at in a gallery.
#actor#skuespiller#k#The [actor|farmer|dentist] has to remember every word in the play.#Skuespilleren må huske hvert ord i stykket.#Today I'm a king, and tomorrow I'm a pirate. I work in films and at the theatre.
🧑‍✈️#pilot#pilot#t#The [pilot|cook|vet] landed the plane in the fog.#Piloten landet flyet i tåka.#I fly planes all over the world.
#bus driver#bussjåfør#t#The [bus driver|baker|dentist] waits until everybody has sat down.#Bussjåføren venter til alle har satt seg.#I drive many people through the town every day.
👩‍🚀#astronaut#astronaut#t#The [astronaut|farmer|teacher] can see the whole Earth from her window.#Astronauten kan se hele jorda fra vinduet sitt.#I work very far away from home, up in space.
#hairdresser#frisør#p#The [hairdresser|plumber|pilot] cuts my hair every summer.#Frisøren klipper håret mitt hver sommer.#I work with scissors and a comb.`);
const hvemHjelper = r => { const x = r.av(R(`Your cat has eaten something strange.#vet#dentist|plumber|teacher#Dyrlegen, {en:the vet}, hjelper syke dyr.
There is a smell of smoke in the house.#firefighter#hairdresser|baker|farmer#{en:Smoke} er røyk. Da ringer vi brannvesenet.
Somebody has stolen your bike.#police officer#mechanic|cook|nurse#{en:Stolen} betyr «stjålet». Politiet hjelper når noe er stjålet.
The toilet won't stop running.#plumber#electrician|artist|vet#{en:Running} betyr her at vannet renner. Rørleggeren reparerer det.
You have a hole in your tooth.#dentist#vet|carpenter|builder#Hull i tennene tar tannlegen seg av.
All the lamps in the kitchen have stopped working.#electrician#plumber|painter|fisherman#Elektrikeren kan kabler og lys.
The car makes a strange noise.#mechanic#singer|pilot|baker#Mekanikeren reparerer biler. {en:Noise} betyr «støy, lyd».
Your hair is in your eyes all the time.#hairdresser#dentist|farmer|carpenter#Frisøren klipper håret ditt.
You need a big cake for a party.#baker#builder|nurse|mechanic#Bakeren lager kaker.
You don't understand the homework.#teacher#fisherman|plumber|pilot#Læreren kan forklare det en gang til.
You want new wooden stairs in your house.#carpenter#electrician|cook|vet#{en:Wooden} betyr «av tre». Snekkeren jobber med tre.`)); return { type: "valg", sp: `Hvem kan hjelpe?\n${en(x[0])}`, svar: `A ${x[1]}`.replace("A e", "An e"), feil: L(x[2]).map(y => `A ${y}`.replace(/^A ([aeiou])/, "An $1")), sprak: "en", hint: "Finn det viktigste ordet i setningen først.", losning: x[3] }; };
const erOrd = k => r => { const x = r.av(R(`teach#teacher#lærer#underviser\nbake#baker#baker#baker\ndrive#driver#sjåfør#kjører\nsing#singer#sanger#synger\nbuild#builder#bygningsarbeider#bygger\npaint#painter#maler#maler\nwrite#writer#forfatter#skriver\ndance#dancer#danser#danser\nfarm#farmer#bonde#driver gård\nplay#player#spiller#spiller\nclean#cleaner#renholder#gjør rent\nrun#runner#løper#løper\nswim#swimmer#svømmer#svømmer`)), gal = [x[0] + (/e$/.test(x[0]) ? "er" : /^(run|swim)$/.test(x[0]) ? "er" : "or"), x[0] + "ing", x[0] + "s"]; return k < 4 ? { type: "valg", sp: `${en(stor1(x[0]))} er noe man *gjør*. Hva heter *den som gjør det*?`, svar: x[1], feil: gal, sprak: "en", hint: "På engelsk setter vi ofte **-er** bakerst, akkurat som på norsk: bake – bak**er**.", losning: `${en(x[0])} → ${en(x[1])} (${x[2]}).${/^(run|swim)$/.test(x[0]) ? " Siste bokstav blir dobbel." : /e$/.test(x[0]) ? " Ordet slutter på e fra før, så vi setter bare til **-r**." : ""}` } : { type: "fyll", sp: "Skriv ordet for den som gjør det.", tekst: `A person who ${x[0] === "teach" ? "teaches" : x[0] + "s"} is a [${x[1]}].`, sprak: "en", hint: `Det norske ordet er «${x[2]}». Det engelske slutter på **-er**.`, losning: `${en(x[0])} → ${en(x[1])}.` }; };
const drom = r => { const nv = r.av(NAVN), x = r.av(R(`I love animals, and I'm not afraid of blood.#a vet#a pilot|a singer|a plumber
I like flour, sugar and early mornings.#a baker#a dentist|an astronaut|a vet
I'm good at maths, and I want to go to space.#an astronaut#a hairdresser|a farmer|a singer
I love old cars, and I like to fix things.#a mechanic#a nurse|a singer|a teacher
I like wood, hammers and nails.#a carpenter#a nurse|a pilot|a cook
I can cook twenty different kinds of soup.#a cook#a mechanic|a pilot|an actor
I sing in the shower, on the bus and at school.#a singer#a plumber|a vet|a dentist
I like helping my little brother with his homework.#a teacher#a fisherman|a mechanic|a pilot
I love flying, and I'm always calm.#a pilot#a baker|a farmer|a dentist
I like tractors, cows and working outside.#a farmer#an actor|a dentist|a hairdresser`)); return { type: "valg", sp: `Hva tror du ${nv} vil bli?`, fig: F.chat([[nv, en(x[0])]]), svar: `${nv} wants to be ${x[1]}.`, feil: L(x[2]).map(y => `${nv} wants to be ${y}.`), sprak: "en", hint: "{en:Wants to be} betyr «vil bli». Finn et ord som hører til ett yrke.", losning: en(`${nv} wants to be ${x[1]}.`) }; };
ferdighet({
  id: "e4-yrker", fag: "engelsk", trinn: 4, kap: SC, navn: "Hva vil du bli?", ikon: "👩‍🚒", om: "Yrker, hva folk gjør på jobben, og hva du drømmer om.",
  forklar: () => [
    { t: "Hva vil du bli når du blir stor? På engelsk: {en:What do you want to be when you grow up?}", f: chat([["Hanna", "What do you want to be when you grow up?"], ["Amir", "I want to be a vet, because I love animals."]]) },
    { t: "Mange yrker slutter på **-er**: den som *gjør* noe. Slik er det på norsk også: å bake, en bak**er**.", f: F.tabell([["Gjør", "Den som gjør det"], [en("teach"), en("teacher")], [en("build"), en("builder")], [en("sing"), en("singer")]]) },
    { t: "En vanlig feil er å glemme **a**. På norsk sier vi «Hun er lege», men på engelsk {en:She is a doctor.}", f: rett("She is doctor.", "She is a doctor.") },
    { t: "Alle yrker passer for alle! Derfor sier vi {en:firefighter} og {en:police officer}. De ordene passer uansett hvem som gjør jobben.", f: kort([["👩‍🚒", ["firefighter"]], ["👨‍🚒", ["firefighter"]]], { s: 18 }) }
  ],
  oppgave: (n, r) => ordOppg(YRKE, n, r, { gr: { h: "Hjelper syke og skadde", m: "Skaffer oss mat", b: "Bygger og reparerer", k: "På scenen eller i galleriet" }, unna: ["doctor nurse vet dentist", "builder carpenter", "plumber electrician mechanic", "cook baker", "singer actor artist", "pilot bus_driver", "police_officer firefighter"], p: .4, egne: { 1: [erOrd(1)], 2: [hvemHjelper, erOrd(2)], 3: [hvemHjelper, drom], 4: [erOrd(4), drom], 5: [drom, erOrd(5)] } }),
  rask: ordRask(YRKE)
});

/* ---------- Dyr og natur ---------- */
const NATUR = lagTema(`🦊#fox#rev#s#The [fox|whale|bee] has a long, red tail.#Reven har en lang, rød hale.#It looks like a small, red dog with a big tail.
🐻#bear#bjørn#s#A brown [bear|bird|crab] sleeps in its den all winter.#En brunbjørn sover i hiet hele vinteren.#It is big and strong, loves honey and berries, and sleeps all winter.
🐺#wolf#ulv#s#The [wolf|snail|sheep] howls at night.#Ulven uler om natta.#It lives in a pack and howls at night.
🐿️#squirrel#ekorn#s#The [squirrel|shark|seal] hides nuts for the winter.#Ekornet gjemmer nøtter til vinteren.#It jumps from tree to tree and loves nuts.
🦔#hedgehog#pinnsvin#s#The [hedgehog|horse|eagle] rolls into a ball when it is afraid.#Pinnsvinet ruller seg sammen til en ball når det er redd.#It is small and has thousands of spines on its back.
🐋#whale#hval#v#The blue [whale|bat|wolf] is the biggest animal in the world.#Blåhvalen er verdens største dyr.#It lives in the sea and looks like a fish, but it isn't one. It must come up to breathe.
🦭#seal#sel#v#The [seal|owl|spider] is lying on a rock by the sea.#Selen ligger på en stein ved sjøen.#It is fat and grey, swims very well, and rests on the rocks.
🦈#shark#hai#v#The [shark|fox|snail] has many rows of sharp teeth.#Haien har mange rader med skarpe tenner.#It is a big fish with many sharp teeth.
🐙#octopus#blekksprut#v#An [octopus|eagle|ant] has eight arms and three hearts.#En blekksprut har åtte armer og tre hjerter.#It has eight arms and lives in the sea.
🦀#crab#krabbe#v#The [crab|bee|bear] walks sideways on the beach.#Krabben går sidelengs på stranda.#It has a hard shell and claws, and it walks sideways.
🦉#owl#ugle#f#The [owl|crab|seal] hunts for mice at night.#Ugla jakter på mus om natta.#It is a bird that hunts at night and can turn its head almost all the way round.
🦅#eagle#ørn#f#The [eagle|hedgehog|frog] catches fish with its strong claws.#Ørnen fanger fisk med de sterke klørne sine.#It is a very big bird with sharp eyes and strong claws.
🦇#bat#flaggermus#f#A [bat|owl|bee] sleeps upside down.#En flaggermus sover opp ned.#It can fly, but it isn't a bird. It sleeps upside down.
🐝#bee#bie#f#A [bee|seal|wolf] makes honey.#En bie lager honning.#It is small and yellow and black, and it makes honey.
🦋#butterfly#sommerfugl#f#The caterpillar turns into a [butterfly|spider|snail].#Larven blir til en sommerfugl.#First it is a caterpillar, and then it gets beautiful wings.
🌲#forest#skog#l#There are many tall trees in the [forest|desert|sky].#Det er mange høye trær i skogen.#It is a place with a lot of trees.
⛰️#mountain#fjell#l#We could see for miles from the top of the [mountain|river|valley].#Vi kunne se milevis fra toppen av fjellet.#It is very high, and there may be snow on the top.
#river#elv#l#The boat sails down the [river|forest|hill].#Båten seiler nedover elva.#It is long, full of water, and it runs to the sea.
🏝️#island#øy#l#We took a boat to the [island|sky|desert].#Vi tok båt til øya.#It is land with water all around it.
🏜️#desert#ørken#l#It almost never rains in the [desert|sea|forest].#Det regner nesten aldri i ørkenen.#It is very dry. There may be a lot of sand and a few camels.
#sky#himmel##The stars are shining in the night [sky|sea|leaf].#Stjernene skinner på nattehimmelen.#You see it when you look up. It is blue when the weather is good.
🍃#leaf#blad, løv#p#A green [leaf|stone|wave] fell from the tree.#Et grønt blad falt fra treet.#It is green and grows on a tree. In autumn it falls down.
🌸#flower#blomst#p#The bee is sitting on a yellow [flower|river|wave].#Bien sitter på en gul blomst.#It grows in the garden, and it often smells nice.
#grass#gress, gras##The sheep are eating [grass|sand|stones] in the field.#Sauene spiser gress på jordet.#It is green, and cows and sheep eat it.
🍄#mushroom#sopp#p#Don't eat that [mushroom|mountain|river] unless a grown-up says it is safe!#Ikke spis den soppen med mindre en voksen sier at den er trygg!#It is not a plant and not an animal. It grows in the forest in autumn, and some of them are poisonous.`);
const FAKTA = R(`big#bigger#biggest#størst#whale|bear|fox|mouse
fast#faster#fastest#raskest#cheetah|horse|dog|snail
tall#taller#tallest#høyest#giraffe|horse|sheep|rabbit
small#smaller#smallest#minst#ant|mouse|cat|cow
heavy#heavier#heaviest#tyngst#elephant|horse|dog|bird
slow#slower#slowest#langsomst#snail|dog|horse|cheetah`);
const DYRE = { whale: ["🐋", "hvalen"], bear: ["🐻", "bjørnen"], fox: ["🦊", "reven"], mouse: ["🐭", "musa"], cheetah: ["🐆", "geparden"], horse: ["🐴", "hesten"], dog: ["🐶", "hunden"], snail: ["🐌", "sneglen"], giraffe: ["🦒", "giraffen"], sheep: ["🐑", "sauen"], rabbit: ["🐰", "kaninen"], ant: ["🐜", "mauren"], cat: ["🐱", "katten"], cow: ["🐮", "kua"], elephant: ["🐘", "elefanten"], bird: ["🐦", "fuglen"] };
const sammenlign = k => r => { const x = r.av(FAKTA), l = L(x[4]), [i, j] = r.trekk([0, 1, 2, 3], 2).sort((a, b) => a - b), a = l[i], b = l[j]; if (r.sjanse(.4)) { const d = r.bland(l); return { type: "valg", sp: en(`Which animal is the ${x[2]}?`), fig: em(d.map(q => DYRE[q][0]).join(""), 44), svar: "The " + l[0], feil: l.slice(1).map(q => "The " + q), sprak: "en", hint: `${en(stor1(x[2]))} betyr «${x[3]}».`, losning: `${stor1(DYRE[l[0]][1])} er ${x[3]} av disse: ${en(`The ${l[0]} is the ${x[2]}.`)}` }; } const bi = `The ${a} is ${x[1]} than the ${b}.`; return k < 4 ? { type: "valg", sp: "Hvilken setning er *sann*?", fig: em(DYRE[a][0] + DYRE[b][0], 54), svar: bi, feil: [`The ${b} is ${x[1]} than the ${a}.`, `The ${a} is the ${x[0]} than the ${b}.`], sprak: "en", hint: `${en(x[1] + " than")} sammenligner to dyr. Hvilket dyr skal stå først?`, losning: `${en(bi)} Når vi sammenligner to, får ordet **-er**: ${en(x[0])} → ${en(x[1])}.` } : { type: "fyll", sp: `Skriv riktig form av ${en(x[0])}.`, fig: em(DYRE[a][0] + DYRE[b][0], 54), tekst: `The ${a} is [${x[1]}] than the ${b}.`, sprak: "en", hint: `Når vi sammenligner to, setter vi til **-er**.${x[0] === "big" ? " Siste bokstav blir dobbel." : x[0] === "heavy" ? " **y** blir til **i**." : ""}`, losning: `${en(bi)} (${x[0]} → ${x[1]})` }; };
const dyreQuiz = r => { const x = r.av(R(`A bat is a bird.#Usant#Flaggermusa kan fly, men den er et pattedyr. {en:A bat is a mammal.}
A spider has eight legs.#Sant#Edderkopper har åtte bein, og insekter har seks.
A whale is a fish.#Usant#Hvalen er et pattedyr. Den må opp til overflaten for å puste.
Penguins can fly.#Usant#Pingviner er fugler, men de svømmer i stedet for å fly.
A butterfly starts its life as an egg.#Sant#Egget blir til en larve, larven blir en puppe, og så blir den en sommerfugl.
Polar bears live at the South Pole.#Usant#Isbjørner lever i nord, i Arktis. Nesten alle pingviner lever på den sørlige halvkulen.
Squirrels hide nuts for the winter.#Sant#Ekorn gjemmer nøtter og frø. Noen av dem glemmer de, og så kan det vokse opp et tre!
A snake has four short legs.#Usant#Slanger har ingen bein.
A hedgehog sleeps through the winter.#Sant#Pinnsvinet går i dvale. {en:It hibernates.}
An octopus has three hearts.#Sant#Ja, det er sant! Og blodet er blått.
Trees make their own food from sunlight.#Sant#Bladene lager sukker av vann og luft med energi fra sola.
A frog can live on land and in water.#Sant#Frosken er et amfibium. Den kan leve begge steder.
The sun is a planet.#Usant#Sola er en stjerne. {en:The sun is a star.}
A tomato grows under the ground.#Usant#Tomater vokser over bakken. Poteter vokser under.`)); return { type: "valg", sp: `Sant eller usant?\n${en(x[0])}`, svar: x[1], feil: [x[1] === "Sant" ? "Usant" : "Sant"], hint: "Finn ut hva setningen betyr først. Hva vet du om det?", losning: x[2] }; };
ferdighet({
  id: "e4-natur", fag: "engelsk", trinn: 4, kap: SC, navn: "Dyr og natur", ikon: "🦊", om: "Ville dyr, skog og hav, og ord som bigger og fastest.",
  forklar: () => [
    { t: "Natur-ord er fine å kunne når du vil fortelle om Norge: {en:forest} er skog, {en:mountain} er fjell, og {en:river} er elv. {en:Fjord} heter det samme på engelsk!", f: kort([["🌲", ["forest"]], ["⛰️", ["mountain"]], ["🏝️", ["island"]]]) },
    { t: "Noen dyrenavn er som små bilder. {en:Butterfly} er *smør* + *flue*, og {en:hedgehog} er *hekk* + *gris*!", f: kort([["🧈", [["butter", "oransje"]]], "+", ["🪰", [["fly", "bla"]]], "→", ["🦋", [["butter", "oransje"], ["fly", "bla"]]]], { s: 19 }) },
    { t: "Vil du sammenligne *to*, setter du til **-er** og sier {en:than}: {en:The bear is bigger than the fox.}", f: kort([["🐻", ["big", ["ger", "rod"]]], ">", ["🦊", [""]]]) },
    { t: "Er det flere, bruker du **-est**: {en:The whale is the biggest.}", f: F.tabell([["Ett dyr", "To dyr", "Av alle"], [en("big"), en("bigger"), en("the biggest")], [en("fast"), en("faster"), en("the fastest")]]) },
    { t: "En vanlig feil er å si {en:more big}. Korte ord får **-er** i stedet.", f: rett("The bear is more big.", "The bear is bigger.") }
  ],
  oppgave: (n, r) => ordOppg(NATUR, n, r, { gr: { s: "Dyr med fire bein", v: "Dyr i havet", f: "Dyr som kan fly", l: "Landskap" }, unna: ["owl eagle bat", "whale shark seal", "fox wolf", "bee butterfly", "forest mountain", "leaf grass flower"], p: .4, egne: { 1: [sammenlign(1)], 2: [sammenlign(2), dyreQuiz], 3: [dyreQuiz, sammenlign(3)], 4: [sammenlign(4), dyreQuiz], 5: [sammenlign(5)] } }),
  rask: ordRask(NATUR)
});

/* ============================================================
   TALL OG TID
   ============================================================ */
const hTall = (n, og1 = true) => n < 100 ? eTall(n) : n === 1000 ? "one thousand" : T20[Math.floor(n / 100)] + " hundred" + (n % 100 ? (og1 ? " and " : " ") + eTall(n % 100) : "");
const hSvar = n => [...new Set([hTall(n), hTall(n, false), hTall(n).replace(/-/g, " "), hTall(n, false).replace(/-/g, " "), ...(n >= 100 && n < 200 || n === 1000 ? [hTall(n).replace(/^one/, "a"), hTall(n, false).replace(/^one/, "a"), hTall(n).replace(/^one/, "a").replace(/-/g, " ")] : [])])];
const ORDT = "first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth twenty-first twenty-second twenty-third twenty-fourth twenty-fifth twenty-sixth twenty-seventh twenty-eighth twenty-ninth thirtieth thirty-first".split(" "), ORDK = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"), MND = "January February March April May June July August September October November December".split(" "), MNO = "januar februar mars april mai juni juli august september oktober november desember".split(" ");
const PLASS = n => F.tabell([[en("hundreds"), en("tens"), en("ones")], [String(Math.floor(n / 100)), String(Math.floor(n / 10) % 10), String(n % 10)]]);
const TALLHIST = R(`The library has {a} books about animals and {b} books about space. How many books is that?#+#bøker#{en:How many … is that?} spør om hvor mange det er til sammen.
There are {a} children at the school. {b} of them are ill today. How many are at school?#-#barn#{en:Ill} betyr syke. De er ikke på skolen.
A blue train has {a} seats. {b} people are sitting down. How many seats are free?#-#seter#{en:Seats are free} betyr at setene er ledige.
Mia has {a} stickers. Her cousin gives her {b} more. How many has she got now?#+#klistremerker#{en:Gives her … more} betyr «gir henne … til».
The mountain hut is {a} metres away. We have walked {b} metres. How far is it now?#-#meter#{en:We have walked} er det dere allerede har gått.
There are {a} red apples and {b} green apples on the farm. How many apples are there?#+#epler#Rød pluss grønn: Du skal finne alle eplene.
The baker made {a} buns and sold {b}. How many are left?#-#boller#{en:Sold} betyr «solgte», og {en:left} betyr her «igjen».
The first book has {a} pages, and the second has {b} pages. How many pages are there in both books?#+#sider#{en:Both} betyr «begge».`);
ferdighet({
  id: "e4-tall", fag: "engelsk", trinn: 4, kap: SD, navn: "Tall til tusen", ikon: "🔢", om: "Si, les og skriv tall til tusen, og tall som first, second og third.",
  forklar: () => [
    { t: "Hundre heter {en:hundred}. Si hvor mange hundre det er: {en:three hundred} er 300. Ti hundre er tusen: {en:one thousand}.", f: kort([["300", ["three hundred"]], ["1000", ["one thousand"]]], { s: 19 }) },
    { t: "Kommer det noe etter hundre, setter britene inn {en:and}: 342 er {en:three hundred **and** forty-two}.".replace("**and**", "and"), f: F.brikker(["three hundred", "and", "forty-two"], { farger: ["bla", "graa", "rod"] }) },
    { t: "En vanlig feil er å si {en:three hundreds}. {en:Hundred} får *ikke* -s når det står et tall foran.", f: rett("three hundreds", "three hundred") },
    { t: "Pass på nullen i midten! 305 er {en:three hundred and five}. Det er ingen tiere, så du hopper rett til enerne.", f: PLASS(305) },
    { t: "Når noe står i rekkefølge, sier vi {en:first, second, third}. Etter det slutter tallene på **-th**: {en:fourth, fifth, sixth}. Vi skriver 1st, 2nd, 3rd, 4th.", f: F.tabell([["1st", "2nd", "3rd", "4th"], [en("first"), en("second"), en("third"), en("fourth")]]) }
  ],
  oppgave(n, r) {
    const trekk = () => n === 1 ? r.hel(1, 9) * 100 + (r.sjanse(.4) ? 0 : r.hel(1, 9) * 10) : n === 2 ? r.hel(1, 9) * 100 + r.hel(1, 99) : r.sjanse(.35) ? r.hel(1, 9) * 100 + r.hel(1, 9) : r.hel(1, 9) * 100 + r.hel(11, 99);
    const v = trekk(), h = Math.floor(v / 100), t = Math.floor(v / 10) % 10, e = v % 10, naer = [...new Set([h * 100 + e * 10 + t, t * 100 + h * 10 + e, v + 10, v - 10, v + 100, e * 100 + t * 10 + h, v + 1, h * 100 + e].filter(x => x !== v && x > 99 && x < 1000))], f3 = r.trekk(naer.slice(0, 6), 3), los = `${v} = ${h} hundre${v % 100 ? ` og ${v % 100}` : ""}: ${en(hTall(v))}.`;
    const ord = () => ({ type: "valg", sp: `Hvordan sier du **${v}** på engelsk?`, svar: hTall(v), feil: f3.map(x => hTall(x)), sprak: "en", hint: `Begynn med hundrerne: ${h} hundre.`, losning: los });
    const siffer = () => ({ type: "tall", sp: `Skriv tallet med sifre: ${en(hTall(v))}`, svar: v, hint: `${en(stor1(T20[h]) + " hundred")} er ${h}00. Legg til resten.`, losning: los });
    const hor = () => ({ type: "tall", sp: "Lytt. Hvilket tall hører du?", ...lytt(hTall(v)), svar: v, hint: "Hør først etter hundrerne, så tierne og enerne.", losning: los });
    const par = () => { const l = [...new Set([v, ...naer])].slice(0, 4); return { type: "par", sp: "Finn tallet som hører til.", par: l.map(x => [en(hTall(x)), String(x)]), hint: "Se på det første ordet: Hvor mange hundre er det?", losning: l.map(x => `${en(hTall(x))} = ${x}`).join("\n") }; };
    const skriv = () => ({ type: "tekst", sp: `Skriv **${v}** med bokstaver på engelsk.`, svar: hSvar(v), sprak: "en", hint: `Begynn med ${en(T20[h] + " hundred")}${v % 100 ? ", og husk {en:and}" : ""}.`, losning: los });
    const storst = () => { const l = [...new Set([v, ...naer])].slice(0, 4), s = Math.max(...l); return { type: "valg", sp: en("Which number is the biggest?"), svar: hTall(s), feil: l.filter(x => x !== s).map(x => hTall(x)), sprak: "en", hint: "Skriv tallene med sifre på et ark først.", losning: l.slice().sort((a, b) => b - a).map(x => `${en(hTall(x))} = ${x}`).join("\n") }; };
    const rekke = () => { const l = [...new Set([v, ...naer])].slice(0, 4).sort((a, b) => a - b); return { type: "rekke", sp: "Sett tallene i rekkefølge fra minst til størst.", svar: l.map(x => hTall(x)), sprak: "en", hint: "Hundrerne bestemmer først, så tierne, så enerne.", losning: l.join(" < ") }; };
    const neste = () => { const s = r.av([10, 50, 100, 5]), a = r.hel(2, s === 100 ? 5 : 8) * (s === 100 ? 100 : 100) + (s === 100 ? r.hel(0, 9) * 10 : 0), l = [a, a + s, a + 2 * s]; return { type: "valg", sp: `Hvilket tall kommer etterpå?\n${en(l.map(x => hTall(x)).join(", "))}, …`, svar: hTall(a + 3 * s), feil: [a + 4 * s, a + 2 * s + 1, a + 3 * s + (s === 100 ? 10 : 100)].map(x => hTall(x)), sprak: "en", hint: "Hvor mye øker tallene med hver gang?", losning: `Tallene øker med ${s}: ${l.join(", ")}, ${a + 3 * s}.` }; };
    const orden = () => { const i = n > 3 ? r.hel(3, 30) : r.hel(0, 11), o = ORDT[i]; return r.sjanse(.5) ? { type: "valg", sp: `Hvilken kortform hører til ${en(o)}?`, svar: ORDK(i + 1), feil: [...new Set([(i + 1) + "th", (i + 1) + "st", (i + 1) + "nd", (i + 1) + "rd"])].filter(x => x !== ORDK(i + 1)).slice(0, 3), sprak: "en", hint: "Kortformen har de to siste bokstavene i ordet.", losning: `${en(o)} = ${ORDK(i + 1)}. Det er de to siste bokstavene i ordet.` } : { type: "valg", sp: `Hva heter **nummer ${i + 1}** i rekka på engelsk?`, svar: o, feil: [eTall(i + 1), ...r.trekk(ORDT.filter((x, j) => j !== i && Math.abs(j - i) < 6), 2)], sprak: "en", hint: "Tallet får ofte **-th** bakerst når det viser rekkefølge.", losning: `${eTall(i + 1) === o ? "" : `${en(eTall(i + 1))} → ${en(o)}`} (${ORDK(i + 1)}).` }; };
    const dato = () => { const d = r.hel(1, 28), m = r.hel(0, 11), i = d - 1, no = `${d}. ${MNO[m]}`; return { type: "valg", sp: `Hvordan leser du datoen **${no}** på engelsk?`, svar: `the ${ORDT[i]} of ${MND[m]}`, feil: [`the ${eTall(d)} of ${MND[m]}`, `the ${ORDT[i]} of ${MND[(m + 5) % 12]}`, `the ${ORDT[(i + 10) % 31]} of ${MND[m]}`], sprak: "en", hint: "Datoer bruker rekkefølgetall: {en:first, second, third …}", losning: `${stor1(no)} er ${en(`the ${ORDT[i]} of ${MND[m]}`)}.` }; };
    const hist = () => { const x = r.av(TALLHIST), pl = x[1] === "+", a = r.hel(2, 6) * 100 + r.hel(1, 9) * 10, b = pl ? r.hel(1, 3) * 100 + r.hel(0, 4) * 10 : r.hel(1, Math.floor(a / 100) - 1) * 100, s = pl ? a + b : a - b; return { type: "tall", sp: en(x[0].replace("{a}", n > 4 ? hTall(a) : a).replace("{b}", n > 4 ? hTall(b) : b)).replace(/en:([a-z])/, (_, c) => "en:" + c.toUpperCase()).replace(/\. ([a-z])/g, (_, c) => ". " + c.toUpperCase()), svar: s, enhet: x[2], hint: x[3], losning: `${a} ${pl ? "+" : "−"} ${b} = ${s}` }; };
    return r.av({ 1: [ord, siffer, siffer, par], 2: [ord, siffer, hor, par, orden], 3: [ord, hor, storst, orden, neste, siffer], 4: [skriv, rekke, orden, hist, dato, hor], 5: [skriv, hist, dato, rekke, skriv] }[n])();
  },
  rask: (r, n) => { const v = r.hel(1, 9) * 100 + (n > 1 ? r.hel(1, 9) : r.hel(1, 9) * 10), h = Math.floor(v / 100); return { q: String(v), svar: hTall(v), feil: n > 1 ? [hTall(h * 100 + v % 100 * 10), hTall(v < 900 ? v + 100 : v - 100)] : [hTall(h * 100 + v % 100 / 10), hTall(v < 900 ? v + 100 : v - 100)], sprak: "en" }; }
});

/* ---------- Klokka ---------- */
const klTall = x => x === 1 ? "ett" : tallord(x);
const n12 = t => t % 12 + 1, MNEN = { 5: "five", 10: "ten", 15: "quarter", 20: "twenty", 25: "twenty-five" };
const ekl = (t, m) => m === 0 ? `${T20[t]} o'clock` : m === 30 ? `half past ${T20[t]}` : m < 30 ? `${MNEN[m]} past ${T20[t]}` : `${MNEN[60 - m]} to ${T20[n12(t)]}`;
const nokl = (t, m) => { const a = klTall(t), b = klTall(n12(t)); return { 0: `klokka ${a}`, 5: `fem over ${a}`, 10: `ti over ${a}`, 15: `kvart over ${a}`, 20: `ti på halv ${b}`, 25: `fem på halv ${b}`, 30: `halv ${b}`, 35: `fem over halv ${b}`, 40: `ti over halv ${b}`, 45: `kvart på ${b}`, 50: `ti på ${b}`, 55: `fem på ${b}` }[m]; };
const dig = (t, m) => `${t}.${String(m).padStart(2, "0")}`, eklSvar = (t, m) => { const s = ekl(t, m), l = [s, "It's " + s, "It is " + s]; if (m === 15 || m === 45) l.push("a " + s, "It's a " + s, "It is a " + s); const u = T20[t] + (m === 0 ? "" : m < 10 ? " oh " + eTall(m) : " " + eTall(m)); l.push(u, "It's " + u, "It is " + u); if (m && m !== 30) l.push(...l.slice().filter(x => / (past|to) /.test(x)).map(x => x.replace(" past ", " after ").replace(" to ", " till "))); return [...new Set(l.flatMap(x => [x, x.replace(/(twenty|thirty|forty|fifty)-five/, "$1 five")]))]; };
const RUTE = R("Riverton#Seaview\nHilltop#Applewood\nGreenfield#Stonebridge\nFoxley#Owlham\nSandport#Millbrook\nWindyhill#Lakeside");
ferdighet({
  id: "e4-klokka", fag: "engelsk", trinn: 4, kap: SD, navn: "Klokka og timeplanen", ikon: "⏰", om: "Quarter past, ten to, am og pm. Les timeplaner og togtabeller.",
  forklar: () => [
    { t: "{en:Past} betyr «over», og {en:to} betyr «på». Her er klokka kvart over tre: {en:quarter past three}.", f: F.klokke(3, 15) },
    { t: "Her er klokka kvart *på* fire. Det er et kvarter igjen *til* fire: {en:quarter to four}.", f: F.klokke(3, 45) },
    { t: "Slik er det enkelt: På høyre side av klokka sier du {en:past}. På venstre side sier du {en:to}.", f: F.svg(300, 200, `<circle cx="150" cy="100" r="88" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="4"/>` + A.inn(`<path d="M150 14 A86 86 0 0 1 150 186 Z" fill="${FARGE.bla}" opacity=".3"/>` + F.tx(194, 108, "past", { s: 28, f: "bla" }), .3) + A.inn(`<path d="M150 14 A86 86 0 0 0 150 186 Z" fill="${FARGE.rod}" opacity=".3"/>` + F.tx(106, 108, "to", { s: 28, f: "rod" }), 1) + `<line x1="150" y1="14" x2="150" y2="186" stroke="${FARGE.ink}" stroke-width="3" stroke-dasharray="7 7"/>`, { maks: 300 }) },
    { t: "En norsk felle! Vi sier «ti på halv fire» når klokka er 3.20. Engelsk teller bare fra hele timer: {en:twenty past three}.", f: rett("ten to half past three", "twenty past three", 21) },
    { t: "**am** er fra midnatt til klokka tolv om dagen, og **pm** er fra klokka tolv til midnatt. {en:7 am} er morgen, {en:7 pm} er kveld.", f: kort([["🌅", ["7 ", ["am", "oransje"]]], ["🌙", ["7 ", ["pm", "lilla"]]]]) }
  ],
  oppgave(n, r) {
    const t = r.hel(1, 12), m = r.av({ 1: [15, 45, 0, 30], 2: [15, 45, 10, 50, 30], 3: [5, 10, 20, 40, 50, 55], 4: [20, 25, 35, 40, 5, 55], 5: [20, 25, 35, 40, 10, 45] }[n]), s = ekl(t, m), alt = [...new Set([ekl(t, m && 60 - m), m > 30 ? ekl(n12(t), 60 - m) : m ? ekl(t === 1 ? 12 : t - 1, 60 - m) : ekl(n12(t), 0), m > 30 ? ekl(n12(t), m) : ekl(n12(t), m), ekl(t, (m + 15) % 60 || 15)])].filter(x => x !== s).slice(0, 3), kl = m === 0 ? `Den lange viseren peker rett opp.` : m === 30 ? "Den lange viseren peker rett ned." : m < 30 ? `Den lange viseren er på høyre side, ${tallord(m)} minutter **over** ${klTall(t)}.` : `Den lange viseren er på venstre side. Det er ${tallord(60 - m)} minutter igjen **til** ${klTall(n12(t))}.`, los = `${kl} Klokka er ${dig(t, m)}: ${en(s)}. På norsk: ${nokl(t, m).replace("klokka ", "")}.`;
    const les = () => ({ type: "valg", sp: en("What time is it?"), fig: F.klokke(t, m, { anim: false }), svar: s, feil: alt, sprak: "en", hint: "Er den lange viseren på {en:past}-siden (høyre) eller {en:to}-siden (venstre)?", losning: los });
    const still = () => ({ type: "klokke", sp: `Still klokka: ${en(`It's ${s}.`)}`, svar: [t, m], steg: n > 1 ? 5 : 15, hint: m === 0 ? "Den lange viseren skal peke rett opp." : m === 30 ? "Den lange viseren skal peke rett ned." : m < 30 ? "{en:Past} betyr «over». Den lange viseren skal være på høyre side." : "{en:To} betyr «på». Den lange viseren skal være på venstre side, og den korte har nesten nådd timen.", losning: los });
    const hor = () => ({ type: "klokke", sp: "Lytt, og still klokka.", ...lytt(`It's ${s}.`), svar: [t, m], steg: n > 1 ? 5 : 15, hint: "Hørte du {en:past} eller {en:to}?", losning: los });
    const digi = () => ({ type: "valg", sp: `Hva betyr ${en(`It's ${s}`)}?`, svar: dig(t, m), feil: [...new Set([dig(t, m ? 60 - m : 30), dig(n12(t), m), dig(m > 30 ? n12(t) : t === 1 ? 12 : t - 1, m ? 60 - m : 0), dig(n12(n12(t)), m)])].filter(x => x !== dig(t, m)).slice(0, 3), hint: "{en:Past} er over, og {en:to} er på.", losning: los });
    const parr = () => { const l = []; for (let i = 0; i < 30 && l.length < 4; i++) { const a = r.hel(1, 12), b = r.av(n < 3 ? [15, 45, 30, 0] : [5, 10, 20, 25, 35, 40, 50, 55]); if (!l.some(q => q[0] === a && q[1] === b)) l.push([a, b]); } return { type: "par", sp: "Finn klokkeslettene som er like.", par: l.map(([a, b]) => [en(ekl(a, b)), dig(a, b)]), hint: "{en:To} betyr at timen ikke er helt framme ennå.", losning: l.map(([a, b]) => `${en(ekl(a, b))} = ${dig(a, b)}`).join("\n") }; };
    const norsk = () => { const feller = { 20: `ten to half past ${T20[t]}`, 25: `five to half past ${T20[t]}`, 35: `five past half past ${T20[t]}`, 40: `ten past half past ${T20[t]}` }[m]; return { type: "valg", sp: `Hvordan sier du «${nokl(t, m)}» på engelsk?`, svar: s, feil: [...new Set([feller, ...alt].filter(Boolean))].slice(0, 3), sprak: "en", hint: `Klokka er ${dig(t, m)}. Tell minuttene fra nærmeste hele time.`, losning: los }; };
    const skriv = () => ({ type: "tekst", sp: r.sjanse(.5) ? "Hva er klokka? Skriv det på engelsk." : `Skriv klokkeslettet på engelsk. (På norsk: ${nokl(t, m)})`, fig: F.klokke(t, m, { anim: false }), svar: eklSvar(t, m), sprak: "en", hint: m === 0 ? "Det slutter med {en:o'clock}." : m === 30 ? "Bruk {en:half past}." : `Bruk ${en(m < 30 ? "past" : "to")}, og timen ${en(T20[m < 30 ? t : n12(t)])}.`, losning: los });
    const ampm = () => { const x = r.av(R(`eat breakfast#7#am#spise frokost\nstart school#8#am#begynne på skolen\neat dinner#5#pm#spise middag\ngo to bed#9#pm#legge seg\nwatch the stars#11#pm#se på stjernene\nhave lunch#11#am#spise lunsj\ndo your homework#4#pm#gjøre lekser\nwake up#6#am#våkne\nplay in the sunshine after school#3#pm#leke i sola etter skolen\nhave an evening bath#8#pm#ta et kveldsbad`)); return { type: "fyll", sp: `Er det {en:am} eller {en:pm}? (${x[3]})`, tekst: `You ${x[0]} at ${x[1]} [${x[2]}|${x[2] === "am" ? "pm" : "am"}].`, sprak: "en", hint: "**am** er fra midnatt til klokka tolv om dagen. **pm** er resten av dagen.", losning: `${x[1]} ${x[2]} er klokka ${x[2] === "am" ? x[1] : +x[1] + 12}. ${x[2] === "am" ? "Det er før klokka tolv om dagen." : "Det er etter klokka tolv om dagen."}` }; };
    const tog = () => { const [a, b] = r.av(RUTE), st = r.hel(7, 11), av = [0, 1, 2, 3].map(i => [st + i, r.av([5, 10, 15, 20, 25])]), d = r.av([25, 30, 35, 40]), an = av.map(([h, q]) => q + d >= 60 ? [h + 1, q + d - 60] : [h, q + d]), D = ([h, q]) => `${h}.${String(q).padStart(2, "0")}`, f = F.tabell([[en(a), en(b)], ...av.map((x, i) => [D(x), D(an[i])])]), i = r.hel(0, 2); return r.av([
      () => ({ type: "valg", sp: en(`The train leaves ${a} at ${D(av[i])}. When does it arrive in ${b}?`), fig: f, svar: "At " + D(an[i]), feil: an.filter((_, j) => j !== i).map(x => "At " + D(x)), sprak: "en", hint: "{en:Leaves} betyr «går fra», og {en:arrive} betyr «kommer fram».", losning: `Toget går ${D(av[i])} og er framme ${D(an[i])}.` }),
      () => { const [h, q] = av[i], etter = [h, q + r.av([3, 4, 8, 12])]; return { type: "valg", sp: en(`You get to the station in ${a} at ${D(etter)}. Which is the next train you can take?`), fig: f, svar: `The ${D(av[i + 1])} train`, feil: av.filter((_, j) => j !== i + 1).map(x => `The ${D(x)} train`), sprak: "en", hint: "Har toget alt gått, må du ta det neste.", losning: `Klokka ${D(etter)} har toget ${D(av[i])} alt gått. Neste tog går ${D(av[i + 1])}.` }; },
      () => ({ type: "tall", sp: en(`How many minutes does it take from ${a} to ${b}?`), fig: f, svar: d, enhet: "minutter", hint: "Tell fra avgangen til toget er framme.", losning: `Fra ${D(av[0])} til ${D(an[0])} er det ${d} minutter.` })
    ])(); };
    const plan = () => { const T0 = r.av([[[8, 30], [9, 15], [10, 20], [12, 5]], [[8, 15], [9, 10], [11, 30], [12, 45]], [[8, 45], [10, 0], [11, 5], [12, 50]], [[9, 0], [9, 55], [11, 20], [1, 15]], [[8, 40], [9, 30], [10, 45], [12, 10]]]), F1 = r.trekk(R("Maths#matte\nEnglish#engelsk\nMusic#musikk\nPE#kroppsøving\nArt#kunst og håndverk\nScience#naturfag\nNorwegian#norsk"), 4), f = F.tabell([["Time", "Subject"], ...F1.map((x, i) => [dig(...T0[i]), en(x[0])])]), i = r.hel(0, 3), x = F1[i], q = T0[i]; return { type: "valg", sp: en(r.sjanse(.5) ? `When does the ${x[0]} lesson start?` : `What time is ${x[0]}?`), fig: f, svar: "At " + ekl(...q), feil: [...T0.filter((_, j) => j !== i).map(y => "At " + ekl(...y)), "At " + ekl(q[0], 60 - q[1] || 30)].filter(y => y !== "At " + ekl(...q)).slice(0, 3), sprak: "en", hint: `${en(stor1(x[0]))} betyr ${x[1]}. Finn faget i timeplanen.`, losning: `${stor1(x[1])} begynner ${dig(...q)}: ${en(ekl(...q))}.` }; };
    const varer = () => { const a = r.hel(1, 9), b = r.av([0, 15, 30]), d = r.av([30, 45, 60, 75, 90]), sl = b + d, e = [a + Math.floor(sl / 60), sl % 60], [en1, no1] = r.av([["The music lesson", "Musikktimen"], ["The game", "Spillet"], ["The party", "Festen"], ["The swimming lesson", "Svømmetimen"], ["The show", "Forestillingen"]]); return { type: "tall", sp: en(`${en1} starts at ${ekl(a, b)} and ends at ${ekl(...e)}. How many minutes is that?`), svar: d, enhet: "minutter", hint: `Den begynner ${dig(a, b)}. Når slutter den?`, losning: `${no1} varer fra ${dig(a, b)} til ${dig(...e)}. Det er ${d} minutter.` }; };
    const omLitt = () => { const a = r.hel(1, 11), b = r.av([0, 15, 30]), d = r.av([10, 15, 20]), e = b + d === 60 ? [a + 1, 0] : [a, b + d], ok = e[1] % 5 === 0; return ok ? { type: "tekst", sp: en(`It's ${ekl(a, b)}. The bus comes in ${eTall(d)} minutes. What time does the bus come?`), svar: [...eklSvar(...e), ...eklSvar(...e).filter(x => !/^It/.test(x)).map(x => "At " + x)], sprak: "en", hint: `Klokka er ${dig(a, b)} nå. Legg til ${d} minutter.`, losning: `${dig(a, b)} + ${d} minutter = ${dig(...e)}: ${en(ekl(...e))}.` } : skriv(); };
    return r.av({ 1: [les, les, still, parr, digi, ampm], 2: [les, still, hor, digi, ampm, parr], 3: [les, hor, norsk, plan, tog, still], 4: [norsk, skriv, tog, varer, hor], 5: [skriv, omLitt, varer, tog, norsk] }[n])();
  },
  rask: (r, n) => { const t = r.hel(1, 12), m = r.av(n > 2 ? [5, 10, 20, 25, 35, 40, 50, 55] : [15, 30, 45]), s = ekl(t, m); return { q: dig(t, m), svar: s, feil: [...new Set([ekl(t, 60 - m), ekl(n12(t), m), m > 30 ? ekl(n12(t), 60 - m) : ekl(n12(t), (m + 15) % 60 || 15)])].filter(x => x !== s).slice(0, 3), sprak: "en" }; }
});
}
