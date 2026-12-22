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
const ordOppg = (T0, n, r, { gr = {}, unna = [], egne = {}, p = .3 } = {}) => {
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
    bygg: () => { const k = r.av(T0.filter(x => /^[a-z]{3,8}$/.test(x.o))); return { type: "bygg", sp: `Bygg det engelske ordet for **${k.no}**.`, fig: k.e ? em(k.e) : undefined, svar: [...k.o], ekstra: r.trekk([..."aeiostnrlm"].filter(c => !k.o.includes(c)), n > 2 ? 3 : 1), hint: forst(k) + ` Det har ${k.o.length} bokstaver.`, losning: `Ordet staves **${[...k.o].join("-")}**: ${en(k.o)}.` }; },
    parord: () => { const l = ulikeOrd(T0, 5); return { type: "par", sp: "Hvilke ord hører sammen?", par: l.map(x => [en(x.o), x.no]), hint: "Begynn med ordene du er sikker på.", losning: l.map(x => `${en(x.o)} = ${x.no}`).join(", ") + "." }; },
    sorter: () => { const g = r.trekk(gn.filter(k => T0.filter(x => x.g === k).length >= 3), n > 2 && gn.length > 2 ? 3 : 2), l = r.bland(g.flatMap((k, i) => flere(T0.filter(x => x.g === k), g.length > 2 ? 2 + r.hel(0, 1) : 3 + r.hel(0, 1)).map(x => [x.o, i]))); return { type: "sorter", sp: "Legg ordene i riktig kurv.", kurver: g.map(k => gr[k]), ting: l, sprak: "en", hint: "Hva betyr ordet på norsk?", losning: l.map(([o]) => `${en(o)} = ${T0.find(x => x.o === o).no}`).join(", ") + "." }; },
    utenfor: () => { const g = r.trekk(gn.filter(k => T0.filter(x => x.g === k).length >= 3), 2), a = flere(T0.filter(x => x.g === g[0]), 3), u = r.av(T0.filter(x => x.g === g[1])); return { type: "valg", sp: "Hvilket ord hører ikke sammen med de andre?", svar: u.o, feil: a.map(x => x.o), sprak: "en", hint: "Tre av ordene handler om det samme.", losning: `${og(a.map(x => en(x.o)))} hører sammen (${gr[g[0]].toLowerCase()}). ${en(u.o)} betyr **${u.no}** (${gr[g[1]].toLowerCase()}).` }; },
    alle: () => { const g = r.av(gn.filter(k => T0.filter(x => x.g === k).length >= 3)), a = flere(T0.filter(x => x.g === g), r.hel(2, 3)), f = flere(T0.filter(x => x.g && x.g !== g), 3); return { type: "flervalg", sp: `Finn alle ordene i gruppa «${gr[g].toLowerCase()}».`, riktige: a.map(x => x.o), feil: f.map(x => x.o), sprak: "en", hint: `Du skal finne ${tallord(a.length)} ord.`, losning: a.map(x => `${en(x.o)} = ${x.no}`).join(", ") + ". " + f.map(x => `${en(x.o)} = ${x.no}`).join(", ") + "." }; },
    fyll: () => ({ type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: s.s, sprak: "en", hint: `Setningen betyr: «${s.sno.replace(/\*/g, "")}»`, losning: `${en(hel(s.s))} Det betyr: ${s.sno}` }),
    gaate: () => ({ type: "valg", sp: `${en(q.q)}`, svar: q.o, feil: andre(q, n > 3 ? 4 : 3).map(x => x.o), sprak: "en", hint: "Finn ett ord i gåten du kjenner. Hva handler den om?", losning: `Svaret er ${en(q.o)}, som betyr **${q.no}**.` }),
    skriv: () => { const l = T0.filter(x => n > 4 ? x.o.length > 5 : x.o.length < 7), w = r.av(l.length > 5 ? l : T0); return { type: "tekst", sp: `Skriv **${w.no}** på engelsk${antB(w)}.`, fig: w.e && n < 5 ? em(w.e) : undefined, svar: w.alle, sprak: "en", hint: `Ordet begynner på **${w.o.slice(0, 2)}** og har ${w.o.replace(/[^a-z]/gi, "").length} bokstaver.`, losning: `**${stor1(w.no)}** heter ${en(w.o)} på engelsk. Det staves ${[...w.o].join("-")}.` }; },
    skrivsetn: () => { const o = rette(s.s)[0], kilde = T0.find(x => x.s === s.s); return { type: "fyll", sp: `Skriv ordet som mangler${antB({ o })}: «${s.sno}»`, tekst: med(s.s, `[${o}]`), sprak: "en", hint: `Ordet begynner på **${o[0]}** og har ${o.replace(/[^a-z]/gi, "").length} bokstaver.`, losning: `${en(hel(s.s))} ${kilde.o === o ? `${stor1(kilde.no)} heter ${en(o)}.` : `Her står ordet slik: ${en(o)}.`}` }; },
    gaateskriv: () => ({ type: "tekst", sp: `Hvilket ord er det? Skriv det på engelsk.\n${en(q.q)}`, svar: q.alle, sprak: "en", hint: `På norsk heter det «${q.no}».`, losning: `Svaret er ${en(q.o)}, som betyr **${q.no}**. Det staves ${[...q.o].join("-")}.` }),
    lydsetn: () => { const f = andre(s, 6).filter(x => x.s && x.sno !== s.sno).slice(0, 3); return { type: "valg", sp: "Lytt til setningen. Hva betyr den?", ...lytt(hel(s.s)), svar: s.sno.replace(/\*/g, ""), feil: f.map(x => x.sno.replace(/\*/g, "")), hint: "Lytt etter ett ord du kjenner.", losning: `${en(hel(s.s))} Det betyr: ${s.sno}` }; },
    feilord: () => { const [o, ...f] = rette(s.s), x = r.av(f); return { type: "merk", sp: "Ett ord er byttet ut, så setningen er blitt rar. Trykk på ordet som er feil.", tekst: med(s.s, `[${x}]`), sprak: "en", hint: `Setningen skulle bety: «${s.sno.replace(/\*/g, "")}»`, losning: `${en(x)} passer ikke her. Det skal stå ${en(o)}: ${en(hel(s.s))}` }; }
  };
  const v = { 1: ["enno", ...(b ? ["bildeord", "ordbilde", "bildeord", "parbilde"] : ["noen", "parord"])], 2: ["lydord", "noen", "bygg", "parord", ...(gn.length > 1 ? ["sorter"] : ["fyll"])], 3: ["fyll", "fyll", "gaate", ...(gn.length > 1 ? ["alle", "utenfor"] : ["parord"]), "bygg"], 4: ["skriv", "skrivsetn", "gaate", "lydsetn", ...(gn.length > 2 ? ["sorter"] : [])], 5: ["gaateskriv", "skrivsetn", "feilord", "skriv"] }[n];
  return G[r.av(v)]();
};
const ordRask = T0 => r => { const w = r.av(T0), l = []; for (const x of r.bland(T0)) if (l.length < 3 && x.no !== w.no && x.o !== w.o && !l.some(y => y.o === x.o)) l.push(x); return { q: w.no, svar: w.o, feil: l.map(x => x.o), sprak: "en" }; };

/* ---------- Motor 2: samtaler og fraser ----------
   svar:    nivå # det noen sier # riktig svar # feil|feil|feil # hvorfor
   fraser:  nivå # setning, gjerne med [ok|feil|feil] # norsk
   sit:     nivå # situasjon på norsk # riktig # feil|feil # hvorfor
   dialog:  nivå # tittel # A: … # B: … # … (navnene settes inn for A og B) */
const lagSam = o => { const L3 = t => t ? R(t) : [], naer = n => l => l.filter(x => Math.abs(+x[0] - n) <= (n === 1 ? 0 : 1)); return { svar: L3(o.svar), fraser: L3(o.fraser), sit: L3(o.sit), dialog: L3(o.dialog), naer, egne: o.egne || {} }; };
const samOppg = (S, n, r) => {
  if (S.egne[n] && r.sjanse(.3)) { const x = r.av(S.egne[n]); return typeof x === "function" ? x(r) : x; }
  const u = S.naer(n), nf = l => { const k = u(l), v = l.filter(x => +x[0] <= n + 1); return k.length > 3 ? k : v.length > 3 ? v : l; }, [A1, B1] = to(r), S0 = nf(S.svar), F0 = nf(S.fraser), Q0 = nf(S.sit), D0 = nf(S.dialog);
  const sv = r.av(S0), fr = r.av(F0), si = Q0.length ? r.av(Q0) : null, di = D0.length ? r.av(D0) : null, ulikFr = (x, k) => r.bland(S.fraser.filter(y => y[2] !== x[2] && hel(y[1]) !== hel(x[1]))).slice(0, k);
  const bob = q => F.chat([[A1, en(q)], [B1, "…"]]), dl = d => d.slice(2).map((t, i) => [i % 2 ? B1 : A1, t.replace(/\bA\b(?=[!?,.])/g, A1).replace(/\bB\b(?=[!?,.])/g, B1)]);
  const G = {
    svar: () => ({ type: "valg", sp: r.av([`Hva passer det at ${B1} svarer?`, "Hvilket svar passer best?"]), fig: bob(sv[1]), svar: sv[2], feil: L(sv[3]), sprak: "en", hint: "Finn først ut hva spørsmålet eller setningen betyr.", losning: `${en(sv[2])} ${sv[4]}` }),
    frase: () => ({ type: "valg", sp: `Hva betyr dette? ${en(hel(fr[1]))}`, svar: fr[2], feil: ulikFr(fr, 3).map(x => x[2]), hint: "Let etter ett ord du kjenner.", losning: `${en(hel(fr[1]))} betyr «${fr[2]}»` }),
    noen: () => ({ type: "valg", sp: `Hvordan sier du «${fr[2]}» på engelsk?`, svar: hel(fr[1]), feil: ulikFr(fr, 3).map(x => hel(x[1])), sprak: "en", hint: "Let etter ett ord du kjenner.", losning: `«${fr[2]}» er ${en(hel(fr[1]))}` }),
    lyd: () => ({ type: "valg", sp: "Lytt. Hva betyr det?", ...lytt(hel(fr[1])), svar: fr[2], feil: ulikFr(fr, 3).map(x => x[2]), hint: "Lytt en gang til, og let etter ett ord du kjenner.", losning: `${en(hel(fr[1]))} betyr «${fr[2]}»` }),
    par: () => { const l = []; r.bland(F0).forEach(x => { if (l.length < 4 && !l.some(y => y[2] === x[2])) l.push(x); }); return { type: "par", sp: "Hva betyr det samme?", par: l.map(x => [en(hel(x[1])), x[2]]), hint: "Begynn med dem du er sikker på.", losning: l.map(x => `${en(hel(x[1]))} = ${x[2]}`).join("\n") }; },
    parsvar: () => { const l = []; r.bland(S0).forEach(x => { if (l.length < 4 && !l.some(y => y[2] === x[2] || y[5] && y[5] === x[5])) l.push(x); }); const k = l.length > 3 ? l : l.slice(0, 3); return { type: "par", sp: "Finn svaret som passer til det som blir sagt.", par: k.map(x => [x[1], x[2]]), sprak: "en", hint: "Ta det du er sikrest på først.", losning: k.map(x => `${en(x[1])} → ${en(x[2])}`).join("\n") }; },
    bygg: () => { const k = r.av(F0.filter(x => { const m = hel(x[1]).split(" ").length; return m > 2 && m < 9; })), b = ordbit(hel(k[1])), f = /\|/.test(k[1]) ? rette(k[1]).slice(1) : []; return { type: "bygg", sp: `Bygg setningen på engelsk: «${k[2]}»`, svar: b, skille: " ", ekstra: n > 2 ? f.slice(0, n > 3 ? 2 : 1).filter(x => !/ /.test(x)) : [], sprak: "en", hint: `Den begynner med ${en(b[0])}.`, losning: `${en(hel(k[1]))} betyr «${k[2]}»` }; },
    fyll: () => { const k = r.av((F0.some(x => /\|/.test(x[1])) ? F0 : S.fraser).filter(x => /\|/.test(x[1]))); return { type: "fyll", sp: `Hva mangler? «${k[2]}»`, tekst: k[1], sprak: "en", hint: "Si setningen høyt med hvert av ordene. Hva høres riktig ut?", losning: `${en(hel(k[1]))} betyr «${k[2]}»` }; },
    skriv: () => { const k = r.av((F0.some(x => /\|/.test(x[1])) ? F0 : S.fraser).filter(x => /\|/.test(x[1]))), o = rette(k[1])[0]; return { type: "fyll", sp: `Skriv ordet som mangler${antB({ o })}: «${k[2]}»`, tekst: med(k[1], `[${o}]`), sprak: "en", hint: `Det begynner på **${o[0]}** og har ${o.replace(/[^a-z]/gi, "").length} bokstaver.`, losning: `${en(hel(k[1]))} betyr «${k[2]}»` }; },
    sit: () => ({ type: "valg", sp: si[1], svar: si[2], feil: L(si[3]), sprak: "en", hint: "Hva er det du vil få fram? Prøv å oversette hvert forslag.", losning: `${en(si[2])} ${si[4]}` }),
    rekke: () => { const l = dl(di).slice(0, 6); return { type: "rekke", sp: `Sett samtalen i rekkefølge (${di[1].toLowerCase()}).`, svar: l.map(([a, t]) => `${a}: ${t}`), sprak: "en", hint: `Samtalen begynner med: ${en(l[0][1])}`, losning: { t: "Et spørsmål får alltid svaret sitt rett etterpå.", f: chat(l) } }; },
    mangler: () => { const l = dl(di), i = r.hel(1, l.length - 1), f = []; r.bland(S.dialog.flatMap(d => dl(d).map(x => x[1]))).forEach(t => { if (f.length < 3 && !l.some(x => x[1] === t) && !f.includes(t) && /\?$/.test(t) !== /\?$/.test(l[i][1])) f.push(t); }); return { type: "valg", sp: `Hva sier ${l[i][0]} her?`, fig: F.chat(l.map(([a, t], j) => [a, j === i ? "…" : en(t)])), svar: l[i][1], feil: f, sprak: "en", hint: "Les det som blir sagt rett før og rett etter.", losning: { t: `${en(l[i][1])} passer med det som blir sagt før og etter.`, f: chat(l) } }; }
  };
  const har = { rekke: di, mangler: di, sit: si };
  const v = { 1: ["frase", "svar", "svar", "par", "noen"], 2: ["svar", "bygg", "lyd", "noen", "fyll"], 3: ["svar", "parsvar", "fyll", "sit", "sit", "bygg"], 4: ["rekke", "skriv", "mangler", "sit", "bygg"], 5: ["mangler", "skriv", "sit", "rekke", "svar"] }[n].filter(k => !(k in har) || har[k]);
  return G[r.av(v)]();
};

/* ---------- Motor 3: setninger med en grammatisk regel ----------
   Linjer: setning med [ok|feil|feil] # norsk # hvorfor */
const setOppg = (l, n, r, { sp = "Hvilket ord passer?", egne = {}, p = .35, bred = .6, hint = "Si setningen høyt med hvert av ordene.", vis = false } = {}) => {
  if (egne[n] && r.sjanse(p)) { const x = r.av(egne[n]); return typeof x === "function" ? x(r) : x; }
  const x = r.av(vindu(l, n, bred)), [ok, ...f] = rette(x[0]), H = hel(x[0]), los = `${x[2] || ""} ${en(H)} («${x[1]}»)`.trim(), g = r.av(f);
  const G = {
    velg: () => ({ type: "fyll", sp: vis ? `${sp} «${x[1]}»` : sp, tekst: x[0], sprak: "en", hint: n > 1 ? hint : `Setningen betyr: «${x[1]}»`, losning: los }),
    riktig: () => { const a = r.av(l.filter(y => y !== x)), fe = [...new Set([...f.map(o => med(x[0], o)), med(a[0], rette(a[0])[1])])].filter(t => t !== H).slice(0, 3); return { type: "valg", sp: "Hvilken setning er riktig?", svar: H, feil: fe, sprak: "en", hint, losning: los }; },
    finn: () => ({ type: "merk", sp: `Ett ord er feil. Trykk på det.${vis ? ` «${x[1]}»` : ""}`, tekst: med(x[0], g.includes(" ") ? g : `[${g}]`), sprak: "en", hint: `Setningen skal bety: «${x[1]}»`, losning: `Det skal stå ${en(ok)}, ikke ${en(g)}. ${los}` }),
    rett: () => ({ type: "tekst", sp: `Det er en feil i setningen. Rett den.\n«${x[1]}»`, start: med(x[0], g), svar: [H], sprak: "en", hint: `Se på ordet ${en(g)}.`, losning: `Det skal stå ${en(ok)}, ikke ${en(g)}. ${los}` }),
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
const antB = w => w.alle && w.alle.length > 1 || / /.test(w.o) ? "" : ` (${tallord(w.o.replace(/[^a-z]/gi, "").length)} bokstaver)`;

/* ---------- Motor 5: uttale og stavemønstre ----------
   Linjer: bilde # ord der mønsteret står i [] # norsk # lydgruppe # setning med [ordet|feil|feil]
   alt: mønstrene man velger mellom, gal(x): egne feilstavinger, lik: { ship: "chip sheep" } ord som høres nesten likt ut
   SE:  gruppe (eller et helt spørsmål) # setning med [ordene] som har lyden # norsk */
const STYGG = /^(chink|dick|sex|sherry|cock|shit|bum|fag|poop|puss)$/;   // feilstavinger som ikke skal vises
const lagLyd = t => R(t).map(([e, m, no, g, s]) => ({ e, m, o: m.replace(/[[\]]/g, ""), no, g, s, p: [...m.matchAll(/\[([^\]]+)\]/g)].map(x => x[1]) }));
const lydOppg = (W, n, r, { alt = [], gal, lik = {}, gr = {}, SE = [], egne = {}, p = .35 } = {}) => {
  if (egne[n] && r.sjanse(p)) { const x = r.av(egne[n]); return typeof x === "function" ? x(r) : x; }
  const w = r.av(W), b = r.av(W.filter(x => x.e)) || w, bytt = (x, a) => x.m.replace(/\[([^\]]+)\]/, a).replace(/[[\]]/g, "");
  const feil = x => r.bland([...new Set((gal ? gal(x) : []).concat(alt.filter(a => a !== x.p[0]).map(a => bytt(x, a))))].filter(y => y !== x.o && !STYGG.test(y))).slice(0, 3);
  const andre = (x, k) => r.bland(W.filter(y => y.no !== x.no && y.o !== x.o)).slice(0, k), los = x => `${en(x.o)} betyr **${x.no}**, og staves **${[...x.o].join("-")}**.`, tips = x => `Ordet har **${x.p.join("** og **")}** i seg.`;
  const gn = Object.keys(gr).filter(k => W.some(x => x.g === k)), G = {
    hull: () => { const q = n > 2 ? w : b; return { type: "fyll", sp: `Hvilke bokstaver mangler? Ordet betyr **${q.no}**.`, fig: q.e ? em(q.e) : undefined, tekst: q.m.replace(/\[([^\]]+)\]/, `<${q.p[0]}>`).replace(/[[\]]/g, "").replace(/<([^>]+)>/, `[${[q.p[0], ...r.bland(alt.filter(a => a !== q.p[0] && !STYGG.test(bytt(q, a)))).slice(0, 2)].join("|")}]`), sprak: "en", hint: "Si ordet sakte. Hvilken lyd hører du?", losning: los(q) }; },
    stav: () => { const q = n > 2 ? w : b; return { type: "valg", sp: `Hvordan skriver du **${q.no}** på engelsk?`, fig: q.e ? em(q.e) : undefined, svar: q.o, feil: feil(q), sprak: "en", hint: "Si ordet høyt og lytt etter lyden.", losning: los(q) }; },
    sorter: () => { const g = r.trekk(gn, Math.min(gn.length, n > 3 ? 3 : 2)), l = r.bland(g.flatMap((k, i) => r.trekk(W.filter(x => x.g === k), g.length > 2 ? 2 : 3).map(x => [x.o, i]))); return { type: "sorter", sp: "Si ordene høyt, og sorter dem etter lyden.", kurver: g.map(k => gr[k]), ting: l, sprak: "en", hint: "Si ordet høyt, og lytt til deg selv.", losning: g.map((k, i) => `**${gr[k].replace(/\*/g, "")}:** ${l.filter(x => x[1] === i).map(x => en(x[0])).join(", ")}`).join("\n") }; },
    lyd: () => { const a = [...(lik[w.o] || "").split(" ").filter(Boolean), ...andre(w, 3).map(x => x.o)].filter((x, i, l) => l.indexOf(x) === i).slice(0, 3); return { type: "valg", sp: "Lytt. Hvilket ord hører du?", ...lytt(w.o, `Ordet betyr «${w.no}».`), svar: w.o, feil: a, sprak: "en", hint: `Ordet betyr «${w.no}».`, losning: los(w) }; },
    par: () => { const l = []; r.bland(W).forEach(x => { if (l.length < 4 && !l.some(y => y.no === x.no)) l.push(x); }); return { type: "par", sp: "Les ordene. Hva betyr de?", par: l.map(x => [en(x.o), x.no]), hint: "Les ordet høyt. Ligner det på et norsk ord?", losning: l.map(x => `${en(x.o)} = ${x.no}`).join(", ") + "." }; },
    bygg: () => { const bit = w.m.split(/(\[[^\]]+\])/).flatMap(x => x[0] === "[" ? [x.slice(1, -1)] : [...x]), ekte = alt.filter(x => !bit.includes(x) && !STYGG.test(bytt(w, x))); return { type: "bygg", sp: `Bygg ordet som betyr **${w.no}**.`, fig: w.e ? em(w.e) : undefined, svar: bit, ekstra: r.trekk(ekte, 1).concat(n > 3 ? r.trekk([..."aeioulnst"].filter(c => !bit.includes(c)), 1) : []), hint: `Ordet begynner på **${w.o[0]}**.`, losning: los(w) }; },
    setn: () => { const q = r.av(W.filter(x => x.s)); return { type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: q.s, sprak: "en", hint: `Du skal bruke ordet som betyr «${q.no}».`, losning: `${en(hel(q.s))} ${los(q)}` }; },
    skriv: () => ({ type: "tekst", sp: `Skriv **${w.no}** på engelsk${antB(w)}.`, fig: w.e ? em(w.e) : undefined, svar: w.alle || w.o, sprak: "en", hint: `${tips(w)} Det begynner på **${w.o[0]}**.`, losning: los(w) }),
    diktat: () => ({ type: "tekst", sp: "Lytt, og skriv ordet du hører.", ...lytt(w.o, `Ordet betyr «${w.no}».`), svar: w.alle || w.o, sprak: "en", hint: `Ordet betyr «${w.no}». ${tips(w)}`, losning: los(w) }),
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
const KORD = { s: R("dog#hund\nhouse#hus\nteacher#lærer\ncity#by\nflower#blomst\nmonkey#ape\nbridge#bru\nqueen#dronning\nsandwich#smørbrød\nriver#elv\nfriend#venn\nisland#øy\nkitchen#kjøkken\nspider#edderkopp\nmoon#måne"), v: R("eat#spise\nsing#synge\nwrite#skrive\nthink#tenke\nsleep#sove\nspeak#snakke\nbring#ta med\nlisten#lytte\ncarry#bære\nbuy#kjøpe\nforget#glemme\nlearn#lære\nlaugh#le\nclimb#klatre\nfind#finne"), a: R("happy#glad\nbig#stor\ngreen#grønn\nold#gammel\ncold#kald\nfunny#morsom\nbrave#modig\nbeautiful#vakker\nangry#sint\ntired#trøtt\nstrong#sterk\nhungry#sulten\nsmall#liten\nheavy#tung\nround#rund"), p: R("I#jeg\nyou#du\nhe#han\nshe#hun\nit#den, det\nwe#vi\nthey#de\nme#meg\nhim#ham\nus#oss\nthem#dem") };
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
The a:tired s:children v:walk home.#De trøtte barna går hjem.
p:You v:draw a:beautiful s:horses.#Du tegner vakre hester.
The a:tiny s:mouse v:hides under the a:brown s:sofa.#Den bitte lille musa gjemmer seg under den brune sofaen.
p:They v:build a a:strong s:bridge.#De bygger ei sterk bru.
A a:cold s:wind v:blows from the s:sea.#En kald vind blåser fra havet.
p:She v:finds a a:strange s:key.#Hun finner en merkelig nøkkel.`);
const ksDel = t => t.split(" ").map(x => { const m = x.match(/^([svap]):(.*?)([.,!?]*)$/); return m ? { k: m[1], o: m[2], z: m[3] } : { o: x, z: "" }; });
const klFinn = k => r => { const x = r.av(KSETN), d = ksDel(x[0]), har = "svap".split("").filter(q => d.some(y => y.k === q)), q = r.av(k < 3 ? har.filter(y => y !== "p" || k > 1) : har), a = d.filter(y => y.k === q), [no, , f] = KLASSE[q]; return { type: "merk", sp: `Trykk på ${a.length > 1 ? "alle " : ""}${{ s: a.length > 1 ? "substantivene" : "substantivet", v: "verbet", a: a.length > 1 ? "adjektivene" : "adjektivet", p: "pronomenet" }[q]}.`, tekst: d.map(y => (y.k === q ? `[${y.o}]` : y.o) + y.z).join(" "), sprak: "en", hint: `${no}: ${f}.`, losning: `${og(a.map(y => en(y.o)))} er ${no.toLowerCase()}. Setningen betyr: «${x[1]}»` }; };
const klSorter = k => r => { const g = k < 3 ? r.trekk(["s", "v", "a"], 2) : k < 5 ? ["s", "v", "a"] : ["s", "v", "a", "p"], l = r.bland(g.flatMap((q, i) => r.trekk(KORD[q], g.length === 2 ? 3 : 2).map(x => [x[0], i]))); return { type: "sorter", sp: "Sorter ordene etter ordklasse.", kurver: g.map(q => KLASSE[q][0]), ting: l, sprak: "en", hint: g.map(q => `${KLASSE[q][0]}: ${KLASSE[q][2]}.`).join(" "), losning: g.map((q, i) => `**${KLASSE[q][0]}:** ${l.filter(x => x[1] === i).map(x => en(x[0])).join(", ")}`).join("\n") }; };
const klHva = r => { const q = r.av(["s", "v", "a", "s", "v", "a", "p"]), x = r.av(KORD[q]); return { type: "valg", sp: `Hvilken ordklasse er ${en(x[0])}?`, svar: KLASSE[q][0], feil: Object.keys(KLASSE).filter(y => y !== q).map(y => KLASSE[y][0]), hint: `Ordet betyr «${x[1]}». Er det noe man gjør, navnet på noe, eller hvordan noe er?`, losning: `${en(x[0])} betyr «${x[1]}». Det er ${KLASSE[q][0].toLowerCase()}: ${KLASSE[q][2]}.` }; };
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
Usually he walks, but today he [is taking|takes|taking] the bus.#Vanligvis går han, men i dag tar han bussen.#{en:Today} viser at det gjelder nå. Da er det {en:is} + **-ing**.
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
The baby [cried|cryed|cries] all night yesterday.#Babyen gråt hele natta i går.#**y** blir til **-ied** etter en konsonant.
We [ran|runned|run] to the bus this morning.#Vi løp til bussen i dag tidlig.#{en:Run} er uregelmessig: {en:ran}.
He [said|sayed|says] goodbye and left yesterday.#Han sa ha det og dro i går.#{en:Say} er uregelmessig: {en:said}.
I [bought|buyed|buy] a present for you last week.#Jeg kjøpte en gave til deg forrige uke.#{en:Buy} er uregelmessig: {en:bought}.
She [took|taked|takes] the train yesterday.#Hun tok toget i går.#{en:Take} er uregelmessig: {en:took}.
The dog [hid|hided|hides] my shoe last night.#Hunden gjemte skoen min i går kveld.#{en:Hide} er uregelmessig: {en:hid}.
Long ago a king [lived|live|living] in this castle.#For lenge siden bodde det en konge i dette slottet.#{en:Long ago} betyr «for lenge siden». Da er det fortid.
We [swam|swimmed|swim] in the sea last summer.#Vi svømte i havet i fjor sommer.#{en:Swim} er uregelmessig: {en:swam}.
I [thought|thinked|think] it was Saturday yesterday!#Jeg trodde det var lørdag i går!#{en:Think} er uregelmessig: {en:thought}.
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
[Can|Do|Are] you swim?#Kan du svømme?#«Kan» er {en:can}. Det trenger ingen hjelp av {en:do}.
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
Tom has a sister.#Does Tom have a sister?#Har Tom en søster?
The dog wants a bone.#Does the dog want a bone?#Vil hunden ha et bein?
It is raining.#Is it raining?#Regner det?
They were late.#Were they late?#Kom de for sent?
Mia speaks Spanish.#Does Mia speak Spanish?#Snakker Mia spansk?
You know the answer.#Do you know the answer?#Vet du svaret?`), nektSp = (s, j) => { const m = s.match(/^(She|He|Tom|Mia|The dog) (likes|has|wants|speaks) (.*)$/); if (j) return m ? `${m[1]} doesn't ${{ likes: "like", has: "have", wants: "want", speaks: "speak" }[m[2]]} ${m[3]}` : s.replace(/ (is|are|were|can) /, (_, v) => ` ${v === "can" ? "can't" : v + "n't"} `).replace(/^(You|They) (play|live|know) /, "$1 don't $2 "); return s; };
const spLag = r => { const x = r.av(LAGSP), b = x[1].split(" "), galt = /^Do(es)? /.test(x[1]) ? [x[1].replace(/^Do(es)? (the dog|\w+) (\w+)/, (_, e, h, v) => `${stor1({ like: "likes", have: "has", want: "wants", speak: "speaks" }[v] && e ? { like: "likes", have: "has", want: "wants", speak: "speaks" }[v] : v)} ${h}`), /^Does/.test(x[1]) ? x[1].replace("Does", "Do") : x[1].replace("Do", "Does"), /^Does/.test(x[1]) ? x[1].replace("Does", "Is") : x[1].replace("Do", "Are")] : [x[0].replace(".", "?").replace(/^/, "Do ").replace(/Do ([A-Z])/, (_, c) => "Do " + c.toLowerCase()), "Does " + x[1][0].toLowerCase() + x[1].slice(1), x[1].replace(/^(Is|Are|Can|Were)/, m => ({ Is: "Are", Are: "Is", Can: "Do", Were: "Was" })[m])]; return { type: "valg", sp: `Lag et spørsmål av ${en(x[0])}`, svar: x[1], feil: galt.filter((y, i, l) => y !== x[1] && l.indexOf(y) === i), sprak: "en", hint: "Er det {en:am, is, are, was, were} eller {en:can} i setningen? Da bytter ordene plass. Ellers trenger du {en:do} eller {en:does}.", losning: `${en(x[1])} betyr «${x[2]}»` }; };
const spSkriv = r => { const x = r.av(LAGSP); return r.sjanse(.5) ? { type: "tekst", sp: `Gjør setningen til et spørsmål: ${en(x[0])}`, svar: [x[1]], sprak: "en", hint: `Spørsmålet begynner med ${en(x[1].split(" ")[0])}.`, losning: `${en(x[1])} betyr «${x[2]}»` } : { type: "tekst", sp: `Legg til «ikke» i setningen: ${en(x[0])}`, svar: [...new Set([nektSp(x[0], true), nektSp(x[0], true).replace("n't", " not").replace("ca not", "cannot"), ...(/ (is|are)n't/.test(nektSp(x[0], true)) ? [nektSp(x[0], true).replace(" isn't", "'s not").replace(" aren't", "'re not")] : [])])], sprak: "en", hint: /(is|are|were|can) /.test(x[0]) ? "Sett {en:not} rett etter verbet, eller trekk dem sammen: {en:isn't, aren't, weren't, can't}." : "Bruk {en:don't} eller {en:doesn't}. Husk at verbet skal stå uten **-s**.", losning: en(nektSp(x[0], true)) }; };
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
const sideFig = (a, b) => { const W = 330, s = 24; return F.svg(W, 150, `<path d="M${W / 2} 22 Q${W * .3} 4 10 16 V136 Q${W * .3} 124 ${W / 2} 142 Z" fill="${FARGE.papir}" stroke="#1d1a2f" stroke-width="2.5"/><path d="M${W / 2} 22 Q${W * .7} 4 ${W - 10} 16 V136 Q${W * .7} 124 ${W / 2} 142 Z" fill="${FARGE.papir}" stroke="#1d1a2f" stroke-width="2.5"/>${F.tx(24, 46, a, { s, anker: "start", farge: FARGE.rod, vekt: 800 })}${F.tx(W - 24, 46, b, { s, anker: "end", farge: FARGE.rod, vekt: 800 })}${[66, 82, 98, 114].map(y => `<path d="M26 ${y} H${W / 2 - 18} M${W / 2 + 18} ${y} H${W - 26}" stroke="#b9b4a4" stroke-width="4" stroke-linecap="round"/>`).join("")}`, { maks: 360, alt: `Ei ordbok. Øverst står det ${a} og ${b}.` }); };
const abcSide = k => r => { const g = r.av(ABCL[k].filter(x => x.length > 4)), i = r.hel(0, g.length - 3), a = g[i], b = g[i + 2], ok = g[i + 1], andre = [...g.filter((_, j) => j < i || j > i + 2), ...(k < 3 ? [] : [])], f = r.trekk(andre, Math.min(3, andre.length)); return { type: "valg", sp: `Øverst på siden i ordboka står det første og det siste ordet på siden. Hvilket ord finner du på *denne* siden?`, fig: sideFig(a, b), svar: ok, feil: f, sprak: "en", hint: `Ordet må komme **etter** ${en(a)} og **før** ${en(b)}.`, losning: `Rekkefølgen er ${[a, ok, b].map(en).join(", ")}. ${f.length ? `${en(f[0])} kommer ${g.indexOf(f[0]) < i ? "før" : "etter"} denne siden.` : ""}` }; };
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
const oppslag = (ord, l) => F.ark(l.map((x, i) => `**${i + 1}** ${x}`).join("\n"), { tittel: ord });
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
const LURT = R(`Du finner ikke {en:mice} i ordboka. Hva er lurt å prøve?#Slå opp entall: {en:mouse}#Gi opp|Slå opp {en:mices}|Lese hele ordboka#I ordboka står ordene i entall.
Ordboka gir tre betydninger av et ord. Hva gjør du?#Leser alle og velger den som passer i setningen#Tar alltid den første|Tar alltid den lengste|Skriver alle tre#Det er setningen din som bestemmer hvilken betydning som er riktig.
I ordboka står det {en:run (v.)}. Hva betyr {en:v.}?#At ordet er et verb#At ordet er veldig vanskelig|At ordet er vanlig|At ordet er en vits#{en:v.} er kort for {en:verb}.
I ordboka står det {en:cat (n.)}. Hva betyr {en:n.}?#At ordet er et substantiv#At ordet er nytt|At ordet er norsk|At ordet er et verb#{en:n.} er kort for {en:noun}, altså substantiv.
Du leser ei bok på engelsk og møter et ukjent ord. Hva bør du gjøre *først*?#Se om du forstår det ut fra setningen#Legge bort boka|Slå opp alle ordene på siden|Begynne på nytt#Ofte kan du gjette riktig. Slå opp når du *må* ha det nøyaktig.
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
I meant to call you, but it slipped my mind.#slipped my mind#gikk i glemmeboka#falt på gulvet|gjorde vondt|ble for dyrt#Han *ville* ringe, *men* gjorde det ikke. Han glemte det.`);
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
firefighter#fire + fighter#brannperson#bålplass|fyrverkeri|bokser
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
dull#boring#exciting|funny|shiny red#kjedelig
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
}
