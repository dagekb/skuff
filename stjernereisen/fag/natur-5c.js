/* Stjernereisen: naturfag, 5. trinn, del 3: magneter og strøm, kroppen og design. Formatet står i OPPSKRIFT.md, og planen i plan/natur-5.js. */
{
/* ---------- Hjelpere (de samme står i alle natur-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !/^(Oslo|Tromsø|Merkur|Venus|Mars|Jupiter|Saturn|Uranus|Neptun|Norge|Tellus)(?![a-zæøå])/.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; if (!FIG[f]) throw new Error("Ukjent figur: " + f); return FIG[f](); };
const femte = o => ferdighet({ fag: "natur", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1, vis = t => t }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => String(x.t).replace(/^\w+=/, ""), bit = x => vis(x.t);
  return {
    s: (n, r) => { const l = av(n), br = r.bland([...new Set(l.map(x => x.k))]), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(bit), feil: nei.map(bit), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}** betyr: ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?", stem = "Hva stemmer om delen med spørsmålstegnet?", trykk = x => `Trykk på **${x}**.` } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: trykk(x.navn), bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: stem, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Trykk på tegningen, skrevet for hånd: grad # spørsmål # nøkkel (eller nøkkel|nøkkel) # hint # forklaring
const trykkene = (bilde, tekst, o = {}, blant) => { const L = R(tekst); return (n, r) => { const [, sp, k, hint, los] = r.av(L.filter(x => x[0].includes(n))), l = D(k); return { type: "trykk", sp, bilde, svar: l.length > 1 ? l : l[0], ...(blant && { blant }), o, hint, losning: { t: los, f: F.bilde(bilde, { ...o, navn: l, lys: l }) } }; }; };
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
}
