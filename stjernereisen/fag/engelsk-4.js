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
const setOppg = (l, n, r, { sp = "Hvilket ord passer?", egne = {}, p = .35, bred = .6, hint = "Si setningen høyt med hvert av ordene." } = {}) => {
  if (egne[n] && r.sjanse(p)) { const x = r.av(egne[n]); return typeof x === "function" ? x(r) : x; }
  const x = r.av(vindu(l, n, bred)), [ok, ...f] = rette(x[0]), H = hel(x[0]), los = `${x[2] || ""} ${en(H)} («${x[1]}»)`.trim(), g = r.av(f);
  const G = {
    velg: () => ({ type: "fyll", sp, tekst: x[0], sprak: "en", hint: n > 1 ? hint : `Setningen betyr: «${x[1]}»`, losning: los }),
    riktig: () => { const a = r.av(l.filter(y => y !== x)), fe = [...new Set([...f.map(o => med(x[0], o)), med(a[0], rette(a[0])[1])])].filter(t => t !== H).slice(0, 3); return { type: "valg", sp: "Hvilken setning er riktig?", svar: H, feil: fe, sprak: "en", hint, losning: los }; },
    finn: () => ({ type: "merk", sp: "Ett ord er feil. Trykk på det.", tekst: med(x[0], g.includes(" ") ? g : `[${g}]`), sprak: "en", hint: `Setningen skal bety: «${x[1]}»`, losning: `Det skal stå ${en(ok)}, ikke ${en(g)}. ${los}` }),
    rett: () => ({ type: "tekst", sp: `Det er en feil i setningen. Rett den.\n«${x[1]}»`, start: med(x[0], g), svar: [H], sprak: "en", hint: `Se på ordet ${en(g)}.`, losning: `Det skal stå ${en(ok)}, ikke ${en(g)}. ${los}` }),
    bygg: () => { const b = H.split(" "); return { type: "bygg", sp: `Bygg setningen: «${x[1]}»`, svar: b, skille: " ", ekstra: n > 3 ? f.filter(o => !/ /.test(o)).slice(0, 2).map(o => b[0] === ok ? stor1(o) : o) : [], sprak: "en", hint: `Den begynner med ${en(b[0])}.`, losning: los }; },
    skriv: () => ({ type: "fyll", sp: `Skriv ordet som mangler: «${x[1]}»`, tekst: med(x[0], `[${ok}]`), sprak: "en", hint: `Velg mellom ${og([...new Set([ok, ...f])].sort().map(en)).replace(" og ", " eller ")}.`, losning: los }),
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
   SNAKK SAMMEN
   ============================================================ */
const SA = "Snakk sammen", SB = "Lyd og stavemåte", SC = "Ord rundt deg", SD = "Tall og tid", SE = "Slik er språket bygd", SF = "Finn ut og forstå", SG = "Verden og deg";
const SAMT = lagSam({
  svar: `1#I've got a new bike!#Cool! What colour is it?#I've got a cold.|Goodbye, bike.|It's Monday.#viser at du er interessert, og stiller et spørsmål tilbake.#1
1#I love drawing.#Me too! What do you draw?#No, thank you.|I'm from Norway.|Yes, it is.#{en:Me too!} betyr «Jeg også!»#1
1#I don't like horror films.#Me neither. They're scary.#Me too, I love them.|Yes, please.|You're welcome.#{en:Me neither} betyr «Ikke jeg heller». Det sier vi når den andre har sagt noe med «ikke».#2
1#What did you do at the weekend?#I went swimming with my dad.#I'm going to be ten.|I like it, thanks.|It's on Saturday.#Spørsmålet handler om helga som *var*.#3
1#Do you want to join us?#Yes, I'd love to!#Yes, I am.|No, it isn't.|I joined yesterday.#{en:Join us} betyr «bli med oss».#4
2#My dog is ill today.#Oh no, I'm sorry to hear that.#Great! Well done!|Me too, I like dogs.|You're welcome.#sier vi når noen forteller noe trist.#5
2#I came first in the race!#Well done! You must be proud.#Oh dear, poor you.|Hurry up!|I don't think so.#{en:Well done!} betyr «Bra jobba!»#6
2#I think this game is boring.#Shall we try another one?#Yes, it's a game.|I'm bored of you.|It's nine o'clock.#kommer med et forslag i stedet for å bli sur.#7
2#What's your favourite sport?#I like handball best. What about you?#Yes, I do.|It's a ball.|No, I'm not.#svarer og sender spørsmålet tilbake med {en:What about you?}#8
2#Can I say something?#Of course. Go ahead.#No, it's my turn for ever.|Yes, you're something.|I said nothing yesterday.#{en:Go ahead} betyr «Vær så god» eller «Bare snakk i vei».#9
3#Guess what! We're getting a kitten!#Really? What are you going to call it?#Yes, I guess.|It's a cat.|I had fish for dinner.#{en:Really?} betyr «Er det sant?» og viser at du hører etter.#10
3#I think summer is better than winter.#I see what you mean, but I prefer winter.#You're wrong. Be quiet.|Summer is in June.|I prefer, thank you.#sier at du er uenig på en vennlig måte.#11
3#Sorry, were you talking to me?#Yes, I asked if you want to play.#No, I'm not sorry.|Yes, I can talk.|I was in Spain.#forteller hva du sa, siden den andre ikke hørte det.#12
3#I'm a bit nervous about the play tonight.#You'll be great. I'll clap for you!#Yes, it's a play.|You should be. It's hard.|I'm nervous of plays.#er vennlig og gir mot.#13
3#Anyway, I have to go now. My mum is waiting.#OK, talk to you later!#No, you don't have a mum.|Who is waiting for what?|Nice to meet you.#{en:Anyway, I have to go} er en høflig måte å avslutte på. Da sier du ha det.#14
4#I've never tried skiing.#You should! It's great fun. I can show you.#Never again.|I've tried it never.|Yes, you have.#gir et råd og tilbyr hjelp.#15
4#Would you rather have a dragon or a robot?#A dragon, because I want to fly. And you?#Yes, I would.|I rather a lot.|Neither is a robot.#velger, sier hvorfor med {en:because} og spør tilbake.#16
4#My brother broke my model plane.#That's a pity. Can you fix it?#Good for him!|Planes are fast.|That's a pretty.#{en:That's a pity} betyr «Så synd».#17
4#I'm sorry I shouted at you.#That's OK. Let's be friends again.#You're welcome to shout.|I'm fine, how old are you?|Yes, I shouted it.#godtar unnskyldningen.#18
5#In my opinion, homework should be shorter.#Good point. But it helps me remember.#My opinion is long.|Shorter than who?|In my opinion, yes it is.#{en:Good point} betyr «Godt poeng». Så kan du si hva du selv mener.#19
5#You look a bit quiet today. Is everything all right?#Not really. I had an argument with my best friend.#Yes, it's all right-handed.|Quiet, please.|I look with my eyes.#er ærlig og forteller hva som er galt.#20
5#Speaking of holidays, where are you going this summer?#We're going to visit my aunt in Bergen.#I speak Norwegian.|This summer is a holiday.|I went there last year.#{en:Speaking of …} bruker vi når vi vil over på noe som ligner. Spørsmålet handler om sommeren som *kommer*.#21`,
  fraser: `1#Me [too|two|to]!#Jeg også!
1#What [about|at|around] you?#Hva med deg?
1#That sounds [fun|sun|gun]!#Det høres gøy ut!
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
  sit: `2#Vennen din forteller om helga. Du vil vise at du er interessert.#Really? What happened then?#Stop talking, please.|I had pasta for lunch.#er et oppfølgingsspørsmål. Det viser at du lytter.
2#To andre leker, og du vil være med.#Can I join in?#Give me that ball!|Go away!#betyr «Kan jeg bli med?»
3#Du er uenig, men vil være vennlig.#I'm not sure I agree. I think it's too big.#That's stupid.|You're always wrong.#betyr «Jeg er ikke sikker på om jeg er enig».
3#En i gruppa har ikke sagt noe ennå. Du vil at alle skal få snakke.#What do you think, Amir?#Amir, you never talk.|Nobody asked Amir.#inviterer en annen inn i samtalen. Det er en fin samtaleregel.
3#Dere begynte å snakke samtidig.#Sorry, you go first.#Quiet! I'm talking!|I go, you sorry.#lar den andre få ordet.
4#Du må gå, men vil avslutte samtalen på en fin måte.#I have to go now, but it was nice talking to you.#Bye. You talk too much.|I'm going to be nice.#sier at du må gå, og at det var hyggelig.
4#Vennen din har mistet favorittlua si og er lei seg.#Oh no! Shall I help you look for it?#It was an ugly hat anyway.|I have two hats.#viser at du bryr deg, og tilbyr hjelp.
4#Du kom til å si noe som gjorde vennen din lei seg.#I'm sorry. I didn't mean to hurt you.#It was only a joke, crybaby.|You're welcome.#er en ordentlig unnskyldning.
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
    { t: "En samtale er som å kaste ball. Den ene kaster, og den andre kaster *tilbake*. Svarer du bare {en:Yes.}, stopper ballen!", f: chat([["Ella", "Do you like football?"], ["Kofi", "Yes."], ["Ella", "…"]]) },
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
  svar: `1#Can I help you?#Yes, please. I'm looking for a cap.#You're welcome.|I'm fine, thanks.|No, it's a cap.#{en:Can I help you?} er det de som jobber i butikken, sier først.#1
1#How much is this ball?#It's four pounds.#It's four years old.|It's blue and white.|It's on Friday.#{en:How much} spør om prisen.#2
1#Anything else?#No, that's all, thank you.#No, I'm not.|Yes, it is.|I'm nine.#{en:Anything else?} betyr «Noe annet?»#3
1#Here you are.#Thank you very much!#Here I am.|You are here.|How much is me?#Når du får noe, sier du takk.#4
2#What would you like to drink?#Apple juice, please.#A sandwich, please.|I drink every day.|Yes, I would.#{en:Drink} betyr «drikke», så svaret må være noe å drikke.#5
2#What size are you?#I'm a medium.#I'm nine years old.|It's too expensive.|I'm in Norway.#{en:Size} betyr «størrelse». {en:Medium} er middels.#6
2#Would you like milk in your tea?#Yes, please. Just a little.#Yes, I would tea.|No, I'm a coffee.|It's in the cup.#{en:Just a little} betyr «bare litt».#7
2#Can I try it on?#Of course. The changing room is over there.#Of course. It's in the bag of chips.|No, it's Monday.|Yes, you can fly.#{en:Try on} er å prøve klær. {en:Changing room} er prøverom.#8
3#Is this bag too expensive?#Yes, a bit. Have you got a cheaper one?#Yes, it's very cheap.|No, it's too big.|It's a bag.#{en:Expensive} er dyr, og {en:cheaper} er billigere.#9
3#Do these shoes fit?#No, they're too small.#No, they're too green.|Yes, they're feet.|Yes, it fits a shoe.#{en:Fit} betyr «passe» i størrelse.#10
3#Is it for here or to take away?#To take away, please.#It's for my mum.|I'm here.|Take it easy.#{en:Take away} betyr at du tar maten med deg.#11
3#Would you like to pay by card?#No, I'll pay in cash.#Yes, I like cards.|No, I'll pay tomorrow, bye.|It's a birthday card.#{en:Cash} er kontanter, altså sedler og mynter.#12
4#I'm afraid we're out of strawberry ice cream.#That's OK. I'll have vanilla instead.#Don't be afraid.|Let's go outside.|Strawberries are red.#{en:We're out of …} betyr «vi er tomme for». {en:Instead} betyr «i stedet».#13
4#Excuse me, this isn't what I ordered.#I'm so sorry. I'll change it for you.#You're welcome.|Yes, it's in order.|Excuse you.#{en:Ordered} betyr «bestilte». Da må det byttes.#14
4#Could I have the bill, please?#Certainly. I'll be right back with it.#Bill isn't here today.|Yes, he can.|It's a nice name.#{en:The bill} er regningen. Det er ikke en person her!#15
5#Do you have any allergies?#Yes, I can't eat nuts.#Yes, I like nuts.|No, I'm not hungry.|I have two, thank you.#{en:Allergies} er allergier. Da sier du hva du ikke tåler.#16
5#This jumper is broken. Can I have my money back?#Have you got the receipt?#Have you got a jumper?|Yes, it's warm.|No, it's my money.#{en:Receipt} betyr «kvittering».#17`,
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
    { t: "Når du skal bestille, sier du {en:Can I have …, please?} eller {en:I'd like …, please.} Glem ikke {en:please}, det betyr mye for engelskmenn!", f: chat([["Waiter", "What would you like?"], ["You", "Can I have a hot chocolate, please?"]]) },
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
🚌#bus#buss#t#We wait for the [bus|bridge|boat] at the bus stop.#Vi venter på bussen på busstoppet.#It is big, and it takes many people through the town. It stops at every bus stop.
🚆#train#tog#t#The [train|taxi|bike] goes on rails.#Toget går på skinner.#It is long and goes on rails.
🚲#bike/bicycle#sykkel#t#Remember your helmet when you ride your [bike|bus|train].#Husk hjelmen når du sykler.#It has two wheels, and you use your legs to make it go.
🚕#taxi/cab#drosje#t#Grandma took a [taxi|bridge|plane] home because it was late.#Bestemor tok drosje hjem fordi det var sent.#It is a car. You pay the driver to take you home.
⛴️#ferry#ferge#t#The [ferry|train|taxi] takes cars across the fjord.#Ferga frakter biler over fjorden.#It is a big boat that carries cars and people.
🚦#traffic lights#trafikklys#v#Stop! The [traffic lights|streets|corners] are red.#Stopp! Trafikklyset er rødt.#They are red, yellow and green, and they tell the cars when to stop.
🌉#bridge#bru#v#We walked across the [bridge|bakery|corner] to the other side of the river.#Vi gikk over brua til den andre siden av elva.#It takes you over a river without getting wet.
#street#gate#v#There are many shops in this [street|bike|ferry].#Det er mange butikker i denne gata.#It is a road in a town, with houses on both sides.
#pavement/sidewalk#fortau#v#Walk on the [pavement|roof|bridge], not in the road.#Gå på fortauet, ikke i veien.#People walk here, next to the road. In the USA they call it a sidewalk.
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
    { t: "{en:Left} er venstre, og {en:right} er høyre. Triks: Hold opp venstre hånd med tommelen ut. Den lager en **L** for {en:left}!", f: F.svg(330, 92, F.linje(120, 46, 30, 46, { f: "bla", b: 8, pil: true }) + F.linje(210, 46, 300, 46, { f: "rod", b: 8, pil: true }) + F.tx(75, 26, "left", { s: 24, f: "bla" }) + F.tx(255, 26, "right", { s: 24, f: "rod" }) + F.tx(75, 80, "venstre", { s: 18 }) + F.tx(255, 80, "høyre", { s: 18 })) },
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
🗑️#to delete#å slette#g#Oh no, I will [delete|save|download] the wrong photo if I press this button!#Å nei, jeg kommer til å slette feil bilde hvis jeg trykker på denne knappen!#You do this when you want something to be gone.
📤#to send#å sende#g#I will [send|save|search] you a message tonight.#Jeg skal sende deg en melding i kveld.#You do this with a message when it is ready, and your friend gets it.
📥#to download#å laste ned#g#It takes a long time to [download|delete|click] the film.#Det tar lang tid å laste ned filmen.#You do this to get a file from the internet onto your computer.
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
1#Noen du ikke kjenner, skriver: {en:Hi! What is your address?} Hva gjør du?#Svarer ikke, og forteller det til en voksen#Skriver adressen|Sender bilde av huset|Spør om adressen deres#Du skal aldri gi adresse, passord eller telefonnummer til fremmede på nettet.
3#Du vil finne ut mer om pandaer på engelsk. Hvilket søk er best?#{en:giant panda food facts}#{en:animal}|{en:black and white}|{en:hello panda please}#Bruk to til fire ord som sier akkurat hva du lurer på.
4#Du skal bruke et bilde fra nettet i en presentasjon. Hva må du gjøre?#Sjekke at du har lov, og skrive hvem som har laget det#Si at du har laget det selv|Ingenting|Skrive navnet på læreren#Den som har laget bildet, bestemmer over det. Vi oppgir alltid kilden.
1#Hvordan begynner du en e-post til en engelsk venn?#{en:Hi Oliver,}#{en:Goodbye Oliver,}|{en:Best wishes,}|{en:From me,}#Først en hilsen, så teksten, og til slutt navnet ditt.
2#Hvordan kan du avslutte en vennlig e-post?#{en:Best wishes, Nora}#{en:Dear Nora,}|{en:Once upon a time}|{en:Hello again}#{en:Best wishes} betyr «vennlig hilsen».
1#Du er blitt sint for noe noen skrev. Hva er lurt?#Vente litt, og snakke med noen før du svarer#Svare med en gang med STORE bokstaver|Dele det med alle|Skrive noe enda verre#Skriver du med bare store bokstaver, føles det som om du roper.
2#Hva er {en:subject} i en e-post?#Emnet: noen få ord om hva e-posten handler om#Navnet på den som får den|Et vedlegg|Passordet#{en:Subject} fyller du ut øverst, for eksempel {en:My birthday party}.
5#Du finner to nettsider som sier forskjellige ting om isbjørner. Hva gjør du?#Sjekker en tredje kilde, for eksempel et leksikon#Velger den med finest farger|Velger den som er kortest|Tror på begge#Alle kan skrive på nettet. Det er lurt å sammenligne flere kilder.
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
    Qn("Hva skal du gjøre hvis du ikke kan komme?", "Svare på e-posten før fredag", "Ringe på lørdag|Komme uansett|Kjøpe grønn drakt", "{en:Reply} betyr «svare»."),
    Qn("Hva er {en:a pitch} her?", "En fotballbane", "En trøye|En ball|Et lag", "Spillerne skal møtes der før kampen, så det må være banen."),
    FV("Hva skal spillerne ta med?", "water|a warm jacket", "a green ball|an email", "{en:Bring water and a warm jacket.}")] }
];
ferdighet({
  id: "e4-nett", fag: "engelsk", trinn: 4, kap: SA, navn: "Engelsk på nettet", ikon: "💻", om: "E-post, meldinger, nettordbok og oversetter. Og hvordan du er trygg.",
  forklar: () => [
    { t: "På nettet kan du øve på engelsk, slå opp ord og skrive med barn i andre land. Mange ord kjenner du fra før: {en:link}, {en:email}, {en:click}.", f: kort([["🔗", ["link"]], ["📧", ["email"]], ["👆", ["click"]]]) },
    { t: "En e-post har faste deler: {en:Subject} (emnet), en hilsen, teksten, en avslutning og navnet ditt.", f: F.ark(en("Subject: My new rabbit") + "\n" + en("Hi Oliver,") + "\n" + en("I have got a new rabbit!") + "\n" + en("Best wishes,") + "\nNora", { tittel: "📧" }) },
    { t: "En **oversetter** er til god hjelp, men den kan velge feil ord. Den vet ikke alltid hva du *mener*!", f: rett("There are nine lights on the cake.", "There are nine candles on the cake.", 18) },
    { t: "Derfor bør du sjekke i en **ordbok**. Der ser du alle betydningene, du ser eksempler, og du kan høre ordet.", f: F.ark("**1.** lampe, lys: " + en("Turn on the light.") + "\n**2.** lett: " + en("This bag is light."), { tittel: "light 🔊", farge: "gronn" }) },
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
🦴#b[o]ne#bein (til hunden)#o#The dog hides its [bone|bike|cone] in the garden.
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
    { t: "Hvorfor er det slik? For lenge siden sa engelskmenn e-en høyt. Lyden forsvant, men bokstaven ble stående!", f: F.brikker(["n", "a", "m", "e"], { farge: ["bla", "rod", "bla", "graa"] }) },
    { t: "En vanlig feil er å glemme e-en når du skriver, fordi du ikke hører den.", f: rett("I ride my bik.", "I ride my bike.") },
    { t: "Noen få vanlige ord følger ikke regelen: {en:have}, {en:give}, {en:come}, {en:some}, {en:love}. Dem må du bare huske.", f: setn(["have · give · ", ["come", "rod"], " · some · love"], 24) }
  ],
  oppgave: (n, r) => lydOppg(n < 2 ? STUME.filter(x => x.o.length < 6) : STUME, n, r, { alt: ["a", "e", "i", "o", "u"], gal: x => [x.o.replace(/e$/, ""), ...({ a: [x.m.replace("[a]", "ei").replace(/e$/, "")], i: [x.m.replace("[i]", "ai").replace(/e$/, "")], o: [x.m.replace("[o]", "ou").replace(/e$/, "")], u: [x.m.replace("[u]", "oo").replace(/e$/, "")] })[x.g]].filter(y => !["tim", "nin", "plan", "ston", "tun", "ros", "bon", "hom"].includes(y) || y !== "plan"), gr: { a: "**a** som i cake", i: "**i** som i bike", o: "**o** som i home" }, p: .4, SE: R(`Trykk på ordene der **a** sier navnet sitt.#The [snake] had a [cake] in its hat.#Slangen hadde ei kake i hatten sin.
Trykk på ordene der **i** sier navnet sitt.#I [like] big fish and [nine] pink pigs.#Jeg liker store fisker og ni rosa griser.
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
#gr[ee]n#grønn#e#The grass is [green|grain|bright].
😴#sl[ee]p#å sove#e#Bears [sleep|slay|sing] all winter.
#str[ee]t#gate#e#There are many shops in our [street|straight|train].
🍬#sw[ee]t#søt#e#This cake is very [sweet|sweat|swim].
🌊#s[ea]#sjø, hav#e#The fish swim in the [sea|say|sky].
#[ea]t#å spise#e#Rabbits [eat|it|ate] a lot of grass every day.
💭#dr[ea]m#drøm#e#I had a strange [dream|drum|train] last night.
🏖️#b[ea]ch#strand#e#We build sandcastles on the [beach|bake|boat].
🧼#cl[ea]n#ren#e#Wash your hands so they are [clean|clay|green].
#f[ie]ld#jorde, åker#e#The cows are in the [field|fold|flight].
#p[ie]ce#stykke, bit#e#Can I have a [piece|pie|price] of paper?
🌧️#r[ai]n#regn#a#Take an umbrella. It is going to [rain|run|road].
🚆#tr[ai]n#tog#a#The [train|tree|toe] leaves at six.
🎨#p[ai]nt#å male#a#We [paint|point|play] the fence blue.
🐌#sn[ai]l#snegl#a#The [snail|snow|smile] carries its house on its back.
#w[ai]t#å vente#a#Please [wait|white|weigh] for me!
#d[ay]#dag#a#Have a nice [day|die|dry]!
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
💬#ta[l]k#å snakke#t k a#Don't [talk|walk|take] with food in your mouth.
#ha[l]f#halv#h f a#Can I have [half|hall|calf] of your apple?
⏳#[h]our#time#o u#There are sixty minutes in an [hour|house|our].
🏝️#i[s]land#øy#i l n d#There is water all around an [island|animal|England].
🍂#autum[n]#høst#t m u#The leaves fall in [autumn|August|winter].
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
  mangler: r => { const x = r.av(STUMB.filter(y => y.o !== "Wednesday")), f = r.trekk("k w b t l h n g".split(" ").filter(b => b !== x.b), 2); return { type: "fyll", sp: `Hvilken stum bokstav mangler? Ordet betyr **${x.no}**.`, fig: x.e ? em(x.e) : undefined, tekst: x.m.replace(/\[(.)\]/, (_, b) => `[${[b, ...f].join("|")}]`), sprak: "en", hint: `Ordet uttales ${en(x.o)}. Trykk og hør.`, losning: `**${stor1(x.no)}** skrives ${en(x.o)}, med stum **${x.b}**.` }; },
  betyr: r => { const x = r.av(STUMB); return { type: "valg", sp: `Hva betyr ${en(x.o)}?`, svar: x.no, feil: r.trekk(STUMB.filter(y => y !== x), 3).map(y => y.no), hint: `Bokstaven **${x.b}** er stum. Ligner ordet på et norsk ord?`, losning: `${en(x.o)} betyr **${x.no}**.` }; },
  setn: r => { const x = r.av(STUMB); return { type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: x.s, sprak: "en", hint: `Du skal bruke ordet som betyr «${x.no}».`, losning: `${en(hel(x.s))} ${en(x.o)} betyr **${x.no}**.` }; },
  finn: r => { const k = r.av(["k", "w", "b"]), a = STUMB.filter(x => x.b === k), v = r.trekk(a, r.hel(2, Math.min(3, a.length))), F1 = { k: "kite king keep kind kiss key", w: "water winter window week wind", b: "bird boat table baby rabbit cab" }[k].split(" "); return { type: "flervalg", sp: `Hvilke ord har en **stum ${k}**?`, riktige: v.map(x => x.o), feil: r.trekk(F1, 3), sprak: "en", hint: `Si ordene høyt. Hvor hører du *ikke* ${k}?`, losning: `Du hører ikke **${k}** i ${og(v.map(x => en(x.o)))}.` }; },
  skriv: r => { const x = r.av(STUMB); return { type: "tekst", sp: `Skriv **${x.no}** på engelsk. Husk den stumme bokstaven!`, fig: x.e ? em(x.e) : undefined, svar: x.o, sprak: "en", hint: `Ordet begynner på **${x.o[0]}**, og den stumme bokstaven er **${x.b}**.`, losning: `**${stor1(x.no)}** skrives ${en(x.o)}: **${[...x.o].join("-")}**.` }; },
  diktat: r => { const x = r.av(STUMB); return { type: "tekst", sp: "Lytt, og skriv ordet. Det har en stum bokstav!", ...lytt(x.o, `Ordet betyr «${x.no}».`), svar: x.o, sprak: "en", hint: `Ordet betyr «${x.no}», og bokstaven **${x.b}** er stum.`, losning: `Ordet er ${en(x.o)}: **${[...x.o].join("-")}**.` }; }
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
    { t: "Her er norsk til hjelp! Vi sier fortsatt k-en i **kn**iv og **kn**e. Det gjorde engelskmenn også for lenge siden: {en:knife}, {en:knee}.", f: F.tabell([["Norsk", "Engelsk"], ["**k**niv", en("knife")], ["**k**ne", en("knee")], ["**k**jenne, kunne", en("know")]]) },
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
p[eo]ple#mennesker, folk#people#There are many [people|purple|police] on the bus.#peple|poeple|pepole
s[ai]d#sa#said#"Hello!" [said|sad|salt] the parrot.#sed|sayd|siad
th[ey]#de#they#Where are Tom and Mia? [They|There|Then] are in the garden.#thay|thei|dey
col[ou]r/color#farge#colour#What [colour|corner|cooler] is your new bike?#coulor|coler|colur
fav[ou]rite/favorite#favoritt, yndlings-#favourite#Pizza is my [favourite|fourteen|forest] food.#favorit|favurite|favoritte
b[eau]tiful#vakker#beautiful#What a [beautiful|because|before] sunset!#beutiful|butiful|beautifull
sch[oo]l#skole#school#We walk to [school|shoal|cool] every day.#skool|scool|schol
al[wa]ys#alltid#always#I [always|away|also] brush my teeth before bed.#allways|alwais|olways
wh[ich]#hvilken, som#which#[Which|Witch|With] cake do you want, the big or the small one?#wich|whitch|whish
w[ou]ld#ville#would#[Would|World|Wood] you like some tea?#wuld|woud|wold
c[ou]ld#kunne#could#We [could|cold|cloud] hear the sea from our tent.#cud|coud|culd
l[augh]#å le#laugh#Clowns make me [laugh|lunch|later].#laf|lauf|laught
en[ough]#nok#enough#No, thanks. I have had [enough|even|engine].#enuf|enof|enogh
birth[day]#bursdag#birthday#Happy [birthday|bathroom|bird]!#birtday|bithday|brithday
tog[e]ther#sammen#together#Let's do it [together|tomorrow|today]!#togheter|togethere|tugether
tom[orr]ow#i morgen#tomorrow#Today is Friday, so [tomorrow|yesterday|tonight] is Saturday.#tommorow|tomorow|tommorrow
diff[er]ent#forskjellig#different#The twins look the same, but they are very [different|difficult|dinner].#diffrent|diferent|differnt
d[augh]ter#datter#daughter#Their [daughter|doctor|dinner] is called Zara.#dauther|dawter|doughter
min[ute]#minutt#minute#Wait a [minute|month|mountain], please!#minit|minutt|minuet
b[e]fore#før#before#Wash your hands [before|because|between] dinner.#befor|bifore|beforr
int[e]resting#interessant#interesting#This book about space is very [interesting|internet|inside].#intresting|interessting|interestin
Febr[ua]ry#februar#February#[February|Friday|Fairy] is the shortest month.#Febuary|February's|Februar
[eigh]t#åtte#eight#An octopus has [eight|eat|light] arms.#eigth|eihgt|aight
lang[ua]ge#språk#language#Which [language|luggage|sandwich] do they speak in Spain?#langauge|languige|langage
m[ou]ntain#fjell#mountain#There is snow on top of the [mountain|minute|month].#montain|mountan|mauntain
neighb[ou]r/neighbor#nabo#neighbour#Our [neighbour|number|night] has a trampoline.#nabour|neigbour|nieghbour
c[ou]ntry#land#country#Norway is a long and narrow [country|corner|counter].#cuntry|contry|countrie
child[re]n#barn (flere)#children#There are twenty [children|chicken|kitchen] in my class.#childen|childrens|childern
bel[ie]ve#å tro#believe#I don't [believe|begin|balloon] in ghosts.#beleive|belive|beleve
imp[or]tant#viktig#important#It is [important|impossible|interested] to wear a helmet.#importent|inportant|importand
r[ea]lly#virkelig#really#Your drawing is [really|ready|early] good!#realy|relly|reely
an[y]thing#noe (i spørsmål og nektelser)#anything#I can't see [anything|angry|animal] in the dark.#anyting|enything|anythink
q[u]estion#spørsmål#question#Can I ask you a [question|queen|quarter]?#qestion|questoin|kwestion
s[ur]prise#overraskelse#surprise#Close your eyes. I have a [surprise|sunrise|supper] for you!#suprise|surprice|surprize
th[ough]t#tenkte, trodde#thought#I [thought|through|though] you were at home.#thougt|thot|tought
w[ate]r#vann#water#Can I have a glass of [water|winter|waiter]?#watter|wather|woter
s[i]ster#søster#sister#My little [sister|system|six] is three years old.#sisster|sistar|syster
[ea]rly#tidlig#early#I got up very [early|easy|ear] this morning.#erly|earley|urly`).map((x, i) => { const [m, alt] = x[0].split("/"), o = m.replace(/[[\]]/g, ""); return { e: "", m, o, alle: alt ? [o, alt] : undefined, no: x[1], g: "", s: x[3], p: [m.match(/\[([^\]]+)\]/)[1]], f: L(x[4]), i }; }).filter(x => x.o !== "February");
VO.forEach(x => { x.f = x.f.filter(y => y !== "cuntry"); });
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
    { t: "Noen ord dukker opp *overalt*, men de er vanskelige å stave. Kan du dem, blir det mye lettere å lese og skrive engelsk!", f: F.brikker(["because", "friend", "people", "said"], { farge: ["rod", "bla", "gronn", "lilla"] }) },
    { t: "Slik lærer du et ord: **Se** på det, **si** det, **dekk** det til, **skriv** det og **sjekk**.", f: punkter(["1. Se", "2. Si", "3. Dekk til", "4. Skriv", "5. Sjekk"]) },
    { t: "Lag husketriks! I {en:friend} står {en:end} til slutt. Vennskap skal vare til slutten.", f: setn(["fri", ["end", "rod"]], 44) },
    { t: "En vanlig feil er å skrive slik det høres ut. {en:Said} høres ut som «sed», men skrives med **ai**.", f: rett('"Hi!" sed Tom.', '"Hi!" said Tom.') },
    { t: "Noen ord staves ulikt i ulike land. Britene skriver {en:colour}, og amerikanerne skriver {en:color}. Begge er riktige, men hold deg til én av dem i samme tekst.", f: kort([["🇬🇧", ["colo", ["u", "bla"], "r"]], ["🇺🇸", ["color"]]]) }
  ],
  oppgave: (n, r) => lydOppg(VO.filter(x => n > 1 ? n > 2 || x.o.length < 8 : x.o.length < 7), n, r, { gal: x => x.f, p: .35, egne: { 1: [voHusk], 2: [voFeil, voHusk], 3: [voFeil, voHusk], 4: [voFeil, voRett], 5: [voRett, voFeil] } }),
  rask: r => { const x = r.av(VO); return { q: x.no, svar: x.o, feil: x.f.slice(0, 3), sprak: "en" }; }
});
}
