/* Stjernereisen: naturfag, 5. trinn, del 1: forskning, stoffer og livet i naturen. Formatet står i OPPSKRIFT.md, og planen i plan/natur-5.js. */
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
// Merker figurer med tall fra oppdiktede forsøk, så ingen tror det er ekte målinger
const tenkt = (...l) => { for (const k of l) { const f = FIG[k]; FIG[k] = () => `<div style="width:100%">${f()}<div style="text-align:center;font-size:.8rem;opacity:.75;margin-top:2px">Tenkte tall, laget for øving</div></div>`; } };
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

/* ---------- Variabler og rettferdige forsøk ---------- */
// Forsøkene: e = det de endrer, m = det de måler, l = det som må være likt. Verdiene i klammer brukes i tabellen der to oppsett sammenlignes
const FORSOK = [
  { q: "Spirer karsefrø raskere når det er varmt?", e: ["temperaturen i rommet", "8 °C", "22 °C"], m: "antall dager til frøene spirer", l: [["antall frø", "20 frø", "8 frø"], ["mengden vann", "50 ml", "120 ml"], ["typen frø", "karse", "reddik"]] },
  { q: "Løser sukkeret seg raskere i varmt vann?", e: ["temperaturen i vannet", "10 °C", "40 °C"], m: "tiden til sukkeret ikke synes lenger", l: [["mengden sukker", "10 g", "25 g"], ["mengden vann", "200 ml", "350 ml"], ["hvor mye de rører", "ikke rørt", "rørt hele tiden"]] },
  { q: "Smelter en isbit raskere på svart papir enn på hvitt papir i sola?", e: ["fargen på papiret", "hvitt", "svart"], m: "tiden til isbiten har smeltet", l: [["størrelsen på isbiten", "20 g", "35 g"], ["hvor isbiten ligger", "i sola", "i skyggen"], ["typen papir", "tykt", "tynt"]] },
  { q: "Flyr papirflyet lenger med brede vinger?", e: ["bredden på vingene", "4 cm", "8 cm"], m: "hvor langt flyet flyr", l: [["typen papir", "tynt", "tykt"], ["hvor hardt de kaster", "løst", "hardt"], ["høyden de kaster fra", "1 m", "2 m"]] },
  { q: "Spretter ballen høyere når den slippes fra større høyde?", e: ["høyden ballen slippes fra", "50 cm", "100 cm"], m: "hvor høyt ballen spretter", l: [["ballen", "tennisball", "sprettball"], ["gulvet", "tregulv", "teppe"], ["hvordan ballen starter", "slippes", "kastes ned"]] },
  { q: "Ruller lekebilen lenger på tregulv enn på teppe?", e: ["underlaget", "tregulv", "teppe"], m: "hvor langt bilen ruller", l: [["bilen", "rød bil", "lastebil"], ["høyden på rampen", "20 cm", "35 cm"], ["hvor bilen starter", "øverst", "midt på"]] },
  { q: "Holder kakaoen seg varm lenger med lokk?", e: ["lokket", "på", "ikke på"], m: "temperaturen etter 20 minutter", l: [["mengden kakao", "150 ml", "300 ml"], ["typen kopp", "papp", "metall"], ["temperaturen i starten", "60 °C", "45 °C"]] },
  { q: "Blir en ballong mindre når den ligger kaldt?", e: ["temperaturen rundt ballongen", "4 °C", "24 °C"], m: "hvor mange centimeter ballongen er rundt magen", l: [["luften i ballongen", "4 pust", "6 pust"], ["typen ballong", "rund", "avlang"], ["tiden den ligger der", "30 min", "5 min"]] },
  { q: "Stiger pulsen mer når du hopper enn når du går?", e: ["aktiviteten", "å gå", "å hoppe"], m: "antall pulsslag på ett minutt", l: [["hvem som er med", "Iben", "Marius"], ["hvor lenge de holder på", "2 min", "6 min"], ["hvilen før de starter", "5 min", "ingen"]] },
  { q: "Får bønneplanter flere blader når de får mer lys?", e: ["antall timer med lys", "4 timer", "12 timer"], m: "antall blader etter tre uker", l: [["mengden vann", "50 ml", "20 ml"], ["typen frø", "bønne", "ert"], ["jorda i potta", "hagejord", "sand"]] },
  { q: "Drar magneten like godt gjennom mange ark papir?", e: ["antall ark mellom", "1 ark", "10 ark"], m: "antall binders som henger fast", l: [["magneten", "stor", "liten"], ["typen binders", "små", "store"], ["typen papir", "kopipapir", "papp"]] },
  { q: "Tørker en våt klut raskere når det blåser?", e: ["vinden", "vindstille", "vifte på"], m: "tiden til kluten er tørr", l: [["størrelsen på kluten", "20 cm", "40 cm"], ["vannet i kluten", "50 ml", "90 ml"], ["temperaturen", "20 °C", "26 °C"]] }
];
const ROLLER = ["Det vi endrer", "Det vi måler", "Det vi holder likt"];
const VAR = {
  e: (n, r) => { const f = r.av(FORSOK); return { type: "valg", sp: `Noen elever lurer på dette:\n\n«${f.q}»\n\nHva skal de **endre** i forsøket?`, svar: stor1(f.e[0]), feil: [f.m, ...r.trekk(f.l, 2).map(x => x[0])].map(stor1), hint: "Hvilken ting spør de om betydningen av?", losning: `Spørsmålet handler om ${f.e[0]}. Derfor er det dette de endrer. De måler ${f.m}, og alt annet skal være likt.`, hvis: { [stor1(f.m)]: "Det er resultatet. Det skal de måle, ikke bestemme selv." } }; },
  m: (n, r) => { const f = r.av(FORSOK); return { type: "valg", sp: `Noen elever lurer på dette:\n\n«${f.q}»\n\nHva skal de **måle** for å få svar?`, svar: stor1(f.m), feil: [f.e[0], ...r.trekk(f.l, 2).map(x => x[0])].map(stor1), hint: "Hva er resultatet som gir svar på spørsmålet?", losning: `Svaret på spørsmålet finner de ved å måle ${f.m}. De endrer ${f.e[0]}.`, hvis: { [stor1(f.e[0])]: "Det er det de endrer. Hva ser de etter når de har endret det?" } }; },
  l: (n, r) => { const f = r.av(FORSOK); return { type: "flervalg", sp: `Noen elever lurer på dette:\n\n«${f.q}»\n\nHva må de holde **likt** hver gang?`, riktige: f.l.slice(0, n < 4 ? 2 : 3).map(x => stor1(x[0])), feil: [f.e[0], f.m].map(stor1), hint: "Ta bort det de endrer, og det de måler. Resten skal være likt.", losning: `De endrer ${f.e[0]}, og de måler ${f.m}. Alt annet som kan påvirke resultatet, må være likt. Ellers vet de ikke hva som ga forskjellen.` }; },
  p: (n, r) => { const f = r.av(FORSOK); return { type: "sorter", sp: `«${f.q}»\n\nHvilken rolle har hver ting i forsøket?`, kurver: ROLLER, ting: r.bland([[stor1(f.e[0]), 0], [stor1(f.m), 1], ...f.l.slice(0, n < 3 ? 2 : 3).map(x => [stor1(x[0]), 2])]), hint: "Finn først det de lurer på betydningen av. Det er det de endrer.", losning: `**Endrer:** ${f.e[0]}.\n**Måler:** ${f.m}.\n**Holder likt:** ${og(f.l.map(x => x[0]))}.` }; },
  // To oppsett i en tabell. Noen ganger er det en feil i dem
  u: (n, r) => {
    const f = r.av(FORSOK), feil = r.sjanse(n > 2 ? .7 : .8) ? r.hel(0, 2) : -1, bytt = r.sjanse(.5), rad = [f.e, ...f.l], tab = r.bland(rad).map(x => { const a = x === f.e || x === f.l[feil] ? [x[1], x[2]] : r.sjanse(.5) ? [x[1], x[1]] : [x[2], x[2]]; return [stor1(x[0]), ...(bytt && x === f.e ? [a[1], a[0]] : a)]; });
    const ingen = "Ingenting. Det er rettferdig", valg = [stor1(f.e[0]), ...f.l.map(x => stor1(x[0])), ingen], svar = feil < 0 ? ingen : stor1(f.l[feil][0]);
    return { type: "valg", sp: `«${f.q}»\n\nHer er planen for forsøket. Hva må elevene rette på?`, fig: F.tabell([["", "Oppsett 1", "Oppsett 2"], ...tab]), svar, feil: valg.filter(x => x !== svar).slice(0, 4), hint: "Hvor mange rader er forskjellige? Bare det de vil undersøke, skal være forskjellig.",
      losning: feil < 0 ? `Bare ${f.e[0]} er forskjellig, og det er nettopp det de vil undersøke. Resten er likt. Forsøket er rettferdig.` : `To ting er forskjellige: ${f.e[0]} og ${f.l[feil][0]}. Da vet de ikke hva som ga resultatet. Den siste må være den samme i begge oppsettene.`,
      hvis: { [stor1(f.e[0])]: "Den skal være forskjellig, for det er den de vil undersøke.", ...(feil < 0 ? {} : { [ingen]: `Se på raden «${stor1(f.l[feil][0])}» en gang til.` }) } };
  },
  // Hvilke to forsøk kan sammenlignes?
  k: (n, r) => {
    const T0 = r.av([{ t: "lekebilen", s: "langt bilen ruller", v: [["rampen", "20 cm", "40 cm"], ["lasten", "ingen", "100 g"], ["gulvet", "tre", "teppe"]] }, { t: "pendelen", s: "lang tid én svingning tar", v: [["snora", "30 cm", "60 cm"], ["loddet", "20 g", "80 g"], ["utslaget", "10°", "30°"]] }, { t: "planten", s: "mange blader planten får", v: [["lyset", "4 timer", "12 timer"], ["vannet", "20 ml", "50 ml"], ["jorda", "sand", "hagejord"]] }, { t: "papirflyet", s: "langt flyet flyr", v: [["vingene", "4 cm", "8 cm"], ["papiret", "tynt", "tykt"], ["høyden", "1 m", "2 m"]] }]), k = r.hel(0, 2);
    let rad, par; do { rad = r.trekk([0, 1, 2, 3, 4, 5, 6, 7], 4).map(x => [x & 1, x >> 1 & 1, x >> 2 & 1]); par = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const d = [0, 1, 2].filter(q => rad[i][q] !== rad[j][q]); par.push({ n: `${"ABCD"[i]} og ${"ABCD"[j]}`, ok: d.length === 1 && d[0] === k, d }); } } while (par.filter(p => p.ok).length !== 1);
    const ok = par.find(p => p.ok), f = r.trekk(par.filter(p => !p.ok), 3), nv = T0.v.map(x => x[0]);
    return { type: "valg", sp: `Tabellen viser fire forsøk med ${T0.t}. Vi vil vite om **${nv[k]}** har noe å si for hvor ${T0.s}.\n\nHvilke to forsøk bør vi sammenligne?`, fig: F.tabell([["Forsøk", ...nv.map(stor1)], ...rad.map((x, i) => ["ABCD"[i], ...x.map((q, j) => T0.v[j][q + 1])])]), svar: ok.n, feil: f.map(p => p.n), hint: `Finn to rader der bare «${nv[k]}» er forskjellig.`, losning: `I ${ok.n} er det bare «${nv[k]}» som er forskjellig. Da må det være den som gir forskjellen i resultatet.`, hvis: Object.fromEntries(f.map(p => [p.n, `Her er dette forskjellig: ${og(p.d.map(q => nv[q]))}.`])) };
  },
  // Gjennomsnitt av tre målinger
  g: (n, r) => { const t = r.av([["Papirflyet fløy så langt i tre kast", "cm", 250, 420, 10], ["Lekebilen rullet så langt i tre forsøk", "cm", 80, 190, 1], ["Tre isbiter smeltet på så lang tid", "minutter", 18, 40, 1], ["Ballen spratt så høyt i tre forsøk", "cm", 40, 75, 1]]), m = Math.round(r.hel(t[2], t[3]) / t[4]) * t[4], a = r.hel(1, 5) * t[4], b = r.hel(1, 4) * t[4] * (r.sjanse(.5) ? 1 : -1), l = r.bland([m + a, m + b, m - a - b]); return { type: "tall", sp: `${t[0]}: ${og(l.map(x => tall(x)))} ${t[1]}.\n\nHva er gjennomsnittet?`, svar: m, enhet: t[1], hint: "Legg sammen de tre tallene, og del på 3.", losning: `${l.map(x => tall(x)).join(" + ")} = ${tall(3 * m)}\n${tall(3 * m)} : 3 = **${tall(m)}** ${t[1]}\nMed gjennomsnittet teller alle tre målingene like mye.` }; },
  // En måling som skiller seg ut
  a: (n, r) => { const t = r.av([["hvor langt bilen ruller", "cm", 80, 160], ["hvor lenge isbitene varer", "min", 25, 50], ["hvor høyt ballen spretter", "cm", 45, 70], ["hvor mange pulsslag hun har på ett minutt i ro", "slag", 72, 90]]), m = r.hel(t[2], t[3]), l = r.trekk([-3, -2, -1, 0, 1, 2, 3], 4).map(d => m + d), rar = r.sjanse(.5) ? Math.round(m * .4) : Math.round(m * 1.8), alle = r.bland([...l, rar]); return { type: "valg", sp: `En gruppe måler ${t[0]}. De gjør det samme fem ganger. Hvilken måling bør de sjekke på nytt?`, fig: F.soyler(alle.map((x, i) => [`${i + 1}.`, x, "bla"]), { over: true, enhet: t[1] }), svar: `${rar} ${t[1]}`, feil: r.trekk(l, 3).map(x => `${x} ${t[1]}`), hint: "Fire av søylene er nesten like høye.", losning: `Fire av målingene ligger tett sammen, rundt ${m} ${t[1]}. ${rar} ${t[1]} er langt unna. Da kan noe ha gått galt, og de bør måle på nytt. De skal ikke bare late som om den ikke finnes.` }; },
  // Pendelen: bare snora betyr noe
  s: (n, r) => { const [L, T] = r.av([[.3, 1.1], [.5, 1.4], [.8, 1.8], [1.3, 2.3], [1.7, 2.6], [2, 2.9]]), start = L < 1 ? 1.5 : .6; return { type: "sim", sp: `Én hel svingning skal ta omtrent **${tall(T)} sekunder**. Still inn pendelen så periode T passer.`, sim: "pendel", start: { L: start, m: r.av([.3, .8, 1.2]), a: 20 }, vis: ["L", "m"], maal: { periode: [T - .08, T + .08] }, riktige: { L }, hint: "Prøv én glider om gangen. Bare den ene av dem endrer tiden.", losning: `Massen på kula endrer ikke tiden. Det gjør lengden på snora: Lengre snor gir langsommere svingninger. Med ${tall(L)} m snor tar én svingning omtrent ${tall(T)} sekunder.` }; }
};
FIG.v_is = () => F.soyler([["Svart papir", 14, "graa"], ["Hvitt papir", 22, "gul"]], { over: true, enhet: "minutter til isen har smeltet" });
FIG.v_lys = () => F.soyler([["0 timer", 0, "graa"], ["6 timer", 5, "gronn"], ["12 timer", 9, "gronn"], ["18 timer", 9, "gronn"]], { over: true, enhet: "antall blader" });
FIG.v_ark = () => F.tabell([["Ark mellom", "Binders"], ["0", "14"], ["10", "9"], ["20", "6"], ["30", "4"]]);
FIG.v_lokk = () => F.tabell([["", "Start", "Etter 20 min"], ["Med lokk", "60 °C", "49 °C"], ["Uten lokk", "60 °C", "38 °C"]]);
FIG.v_ball = () => F.graf({ x: [0, 100], y: [0, 70], steg: 20, stegY: 10, xnavn: "slippes fra (cm)", ynavn: "spretter (cm)", punkt: [[20, 11], [40, 22], [60, 33], [80, 45]].map(([x, y]) => ({ x, y, farge: "rod" })) });
tenkt("v_is", "v_lys", "v_ark", "v_lokk", "v_ball");
const varQ = lesQ(`
12 # Hva er en **variabel** i et forsøk? # Noe som kan være forskjellig fra gang til gang # Svaret som læreren har skrevet på forhånd|En ting som aldri kan forandre seg|Utstyret vi rydder bort etterpå # En variabel er noe som kan variere, altså være forskjellig. Temperatur, tid, mengde og farge er eksempler. # Ordet ligner på «variere».
12 # Når er et forsøk **rettferdig**? # Når bare én ting er forskjellig # Når alle på gruppa får prøve like mye ~ Det er rettferdig mot elevene, men her handler det om det vi sammenligner.|Når resultatet blir slik vi håpet|Når alt i forsøket er forskjellig # Hvis bare én ting er forskjellig, vet vi at det er den som ga forskjellen i resultatet. # Tenk på hva vi må vite for å stole på resultatet.
12 # Du vil finne ut om lys har noe å si for hvor fort karse vokser. Hva må du gjøre? # Gi skålene ulikt lys og ellers behandle dem likt # Gi begge skålene like mye lys og like mye vann ~ Da er ingenting forskjellig, og du får ikke vite noe om lyset.|Gi den ene både mer lys og mer vann ~ Da vet du ikke om det var lyset eller vannet.|Se på én skål i vinduet i en uke ~ Da har du ingenting å sammenligne med. # Lyset er det du undersøker. Det må være forskjellig. Alt annet må være likt.
23 # To elever kaster hvert sitt papirfly. Det ene har brede vinger og blir kastet hardt. Det andre har smale vinger og blir kastet løst. Det første flyr lengst. Hva kan de si? # Vi vet ikke om det var vingene eller kastet # Brede vinger er best, for flyet kom lengst ~ Kanskje var det det harde kastet som gjorde det.|Smale vinger er best, for de er lettere|Det første flyet var laget av den flinkeste # To ting var forskjellige: vingene og kastet. Da kan vi ikke vite hvilken av dem som ga resultatet. # Hvor mange ting var forskjellige?
23 # Hvorfor er det lurt å gjøre den samme målingen flere ganger? # Fordi én måling kan bli feil ved et uhell # Fordi den siste målingen alltid er riktig ~ Den siste kan være like feil som den første.|Fordi vi da slipper å skrive ned tallene|Fordi resultatet blir større for hver gang # Hånda kan skjelve, eller klokka kan startes for sent. Med flere målinger oppdager vi slike uhell. # Hva kan gå galt når du måler én eneste gang?
23 # I et forsøk får én plante gjødsel, og en helt lik plante får ingenting. Hvorfor trenger de planten som ikke får noe? # For å ha noe å sammenligne med # For å ha en i reserve hvis den andre dør|For å spare penger på gjødsel|For at forsøket skal vare lenger # Uten planten uten gjødsel vet de ikke hvordan den andre ville ha vokst uten hjelp. En slik kalles en kontroll. # Hva ville de visst hvis de bare hadde planten med gjødsel?
3 # Hva viser dette forsøket? # Isen på svart papir smeltet raskest # Isen på hvitt papir smeltet raskest ~ Høy søyle betyr lang tid her.|Isen smeltet like fort på begge papirene|Svart papir er alltid varmere enn sola # Søylene viser tiden. Svart: 14 minutter. Hvitt: 22 minutter. Kortest tid betyr raskest. # Hva betyr det når søylen er kort? # v_is
4 # Søylene viser blader på planter som fikk ulikt lys. Hva passer best med tallene? # Mer enn 12 timer lys ga ikke flere blader # Jo mer lys, jo flere blader, uansett ~ Se på 12 og 18 timer. Der er det like mange.|Lyset hadde ingenting å si for plantene ~ Planten uten lys fikk ingen blader.|Planten med 6 timer lys fikk flest blader # Fra 0 til 12 timer økte antallet. Fra 12 til 18 timer sto det stille på 9 blader. # Sammenlign de to siste søylene. # v_lys
4 # Tabellen viser hvor mange binders magneten løfter gjennom papir. Hva passer med tallene? # Magneten virker svakere jo flere ark det er # Papir stopper magneten med en gang ~ Med 10 ark løftet den fortsatt 9 binders.|Antall ark har ingenting å si for magneten|Magneten blir sterkere av tykt papir # 14, 9, 6 og 4 binders: Tallet går ned for hvert skritt. Magneten virker gjennom papir, men svakere når avstanden øker. # Hva skjer med tallet nedover i tabellen? # v_ark
34 # Hva forteller tabellen om lokket? # Kakaoen holdt seg varmere med lokk # Kakaoen ble varmere av å få lokk på ~ Den ble kaldere der også, bare saktere.|Lokket hadde ingenting å si for varmen|Kakaoen med lokk var varmest fra start ~ Begge startet på 60 grader. # Begge startet på 60 °C. Med lokk falt temperaturen 11 grader, uten lokk 22 grader. # Regn ut hvor mange grader hver kopp falt. # v_lokk
45 # Hvor høyt vil ballen omtrent sprette hvis den slippes fra 100 cm? # Omtrent 55 cm # Omtrent 45 cm ~ Så høyt spratt den fra 80 cm.|Omtrent 100 cm ~ Ballen spretter aldri like høyt som den slippes fra.|Omtrent 25 cm # Punktene ligger på en rett linje. For hver 20 cm høyere spretter ballen omtrent 11 cm mer. Etter 45 kommer derfor omtrent 56. # Følg punktene videre med øyet. # v_ball
45 # En gruppe skriver: «Ballen vår spratt høyest på tregulv. Derfor spretter alle baller best på tregulv.» Hva er galt? # De har bare prøvd én ball # De skulle ha brukt et teppe til ~ Det hjelper ikke mot at de bare har brukt én ball.|Baller kan ikke sprette på tregulv|De skulle ha målt vekta på gulvet # Forsøket sier noe om den ballen de prøvde. For å si noe om «alle baller» må de prøve mange ulike. # Hva har de egentlig prøvd?
45 # Du vil vite om planter vokser bedre av musikk. Hvilket opplegg er best? # Ti like planter med musikk og ti uten # Én plante med musikk og én uten ~ Da kan forskjellen skyldes at frøene var ulike.|Ti planter med musikk og ingen uten ~ Da har du ingenting å sammenligne med.|Ti planter med musikk og ti uten vann ~ Da er to ting forskjellige. # Mange planter i hver gruppe gjør at én svak plante ikke ødelegger. Og de som ikke får musikk, trengs for å sammenligne. # Du trenger noe å sammenligne med, og helst mange av hver.
5 # En elev målte hvor fort sukker løste seg. I det varme glasset brukte hun knust sukker, i det kalde en sukkerbit. Det varme var raskest. Hva bør hun gjøre nå? # Gjøre det på nytt med samme slags sukker # Skrive at varmt vann løser sukker raskest ~ Det kan være riktig, men dette forsøket viser det ikke.|Skrive at knust sukker løser seg raskest ~ Det kan være riktig, men dette forsøket viser det ikke.|Slå sammen de to tidene og dele på to # Både varmen og sukkeret var forskjellig. Hun kan ikke vite hvilken av dem som ga forskjellen, så hun må prøve på nytt. # Hvor mange ting var forskjellige?
5 # En gruppe får tre målinger: 41 cm, 40 cm og 12 cm. Hva er ærligst? # Skrive ned alle tre og måle på nytt # Slette 12 cm og ikke si noe om det ~ Da får ingen vite at noe skjedde.|Forandre 12 til 42 så det passer bedre ~ Det er juks. Målinger skal aldri diktes opp.|Bare bruke 12 cm, siden den er lavest # Forskere skriver ned alt de måler, også det som virker rart. Så prøver de å finne ut hva som skjedde. # Hva ville du ønsket å få vite hvis du leste om forsøket?
5 # Hvilket spørsmål kan du undersøke med et rettferdig forsøk hjemme? # Smelter store isbiter saktere enn små? # Er sommer finere enn vinter? ~ Det er en mening. Det finnes ikke noe å måle.|Hvorfor finnes det is i verden?|Hvilken farge på isbiter er penest? ~ Det er en mening. Folk er uenige. # Her kan du endre én ting (størrelsen) og måle én ting (tiden). De andre er meninger eller altfor store spørsmål. # Leter du etter noe du kan måle?
`), varP = lesP(`
12 # En variabel er noe som kan være forskjellig # En variabel er noe som alltid er likt
12 # I et rettferdig forsøk endrer vi én ting om gangen # I et rettferdig forsøk endrer vi så mye som mulig
123 # Vi må bestemme på forhånd hva vi skal måle # Vi kan vente med å tenke på hva vi skal måle
123 # Vi skriver ned alle målingene, også de rare # Vi skriver bare ned målingene vi liker
234 # Gjentar vi målingen, oppdager vi lettere uhell # Gjentar vi målingen, blir den første gal
234 # Er to ting forskjellige, vet vi ikke hvilken som virket # Er to ting forskjellige, får vi vite dobbelt så mye
345 # En kontroll er den vi sammenligner med # En kontroll er en voksen som passer på forsøket
345 # Et forsøk kan vise at vi tok feil, og da har vi lært noe # Et forsøk er mislykket hvis svaret ikke er som vi trodde
45 # Resultatet gjelder bare det vi faktisk har prøvd # Resultatet fra ett forsøk gjelder alltid for alt
45 # Mange like forsøk gjør oss sikrere på svaret # Ett godt forsøk er alltid nok til å være helt sikker
`);
femte({
  id: "nf5-variabler", kap: "Forske som en forsker", navn: "Rettferdige forsøk", ikon: "🧪", om: "Endre én ting, mål én ting og hold resten likt.",
  forklar: () => [
    { t: "To papirfly skal konkurrere. Det ene har brede vinger og blir kastet **hardt**. Det andre har smale vinger og blir kastet **løst**. Flyet med brede vinger vinner. Var det vingene som gjorde det, eller kastet? Det kan vi ikke vite!", f: F.tabell([["", "Fly 1", "Fly 2"], ["Vinger", "brede", "smale"], ["Kast", "hardt", "løst"], ["Fløy", "9 m", "5 m"]]) },
    { t: "Alt som kan være forskjellig i et forsøk, kaller vi **variabler**. Vinger, kast, papir og vind er variabler. I et **rettferdig forsøk** er bare **én** av dem forskjellig. Da vet vi hva som ga resultatet.", f: F.tabell([["", "Fly 1", "Fly 2"], ["**Vinger**", "**brede**", "**smale**"], ["Kast", "løst", "løst"], ["Papir", "tynt", "tynt"]]) },
    { t: "Alle variabler får en rolle. Du **endrer** én, du **måler** én, og du **holder resten lik**. Skal du finne ut om isen smelter raskere på svart papir, endrer du fargen, måler tiden og holder isbitene, papiret og sola like.", f: F.flyt(["Endre: fargen", "Mål: tiden", "Hold likt: alt annet"]) },
    { t: "Nå er det din tur. Denne kula svinger fram og tilbake. **Periode T** er tiden én hel svingning tar. Dra i **én** glider om gangen. Hvilken av dem endrer tiden mest?", f: F.sim("pendel", { L: 1, m: .5, a: 20 }) },
    { t: "Så du det? Lengden på snora betyr mye. Massen på kula betyr ingenting. Hadde du dratt i begge samtidig, kunne du ha trodd at massen også hjalp. Derfor endrer forskere **én ting om gangen**.", f: F.soyler([["Kort snor, lett kule", 1.1, "bla"], ["Kort snor, tung kule", 1.1, "bla"], ["Lang snor, lett kule", 2.8, "oransje"], ["Lang snor, tung kule", 2.8, "oransje"]], { over: true, enhet: "sekunder per svingning" }) },
    { t: "Én måling kan bli gal ved et uhell. Mål derfor **flere ganger**. Er én måling helt annerledes, skriver du den ned likevel og måler på nytt. Så kan du regne ut **gjennomsnittet**: Legg sammen og del på antall målinger.", f: F.steg(["41+43+42=126", ["126:3=42", "gjennomsnittet er 42 cm"]]) },
    { t: "Vil du vite om gjødsel virker, trenger du også en plante som **ikke** får gjødsel. Den er en **kontroll**: noe å sammenligne med. Uten den vet du ikke hvordan planten ville ha vokst uten hjelp.", f: F.svg(300, 150, A.voks(`<rect x="70" y="70" width="8" height="50" fill="#3f8f35"/><ellipse cx="60" cy="78" rx="15" ry="7" fill="#5fc04a"/><ellipse cx="89" cy="88" rx="15" ry="7" fill="#5fc04a"/>`, "opp", .3) + A.voks(`<rect x="220" y="34" width="8" height="86" fill="#3f8f35"/><ellipse cx="209" cy="44" rx="17" ry="8" fill="#5fc04a"/><ellipse cx="240" cy="56" rx="17" ry="8" fill="#5fc04a"/><ellipse cx="208" cy="72" rx="17" ry="8" fill="#5fc04a"/><ellipse cx="241" cy="86" rx="17" ry="8" fill="#5fc04a"/>`, "opp", .7) + `<path d="M50 118h48l-7 24H57z" fill="#c9793a"/><path d="M200 118h48l-7 24h-34z" fill="#c9793a"/>` + F.tx(74, 22, "kontroll", { s: 15 }) + F.tx(224, 22, "med gjødsel", { s: 15 }), { alt: "En liten plante merket kontroll og en større plante merket med gjødsel", maks: 380 }) },
    { t: "Husk: **Endre én ting. Mål én ting. Hold resten likt. Gjenta målingen.** Og et forsøk er ikke mislykket om svaret ble et annet enn du trodde. Da har du lært noe nytt!" }
  ],
  oppgave: blanding(["eemmttqqp", "eemluuqtp", "lpuuqtasg", "kkgqqtsap", "kkqqqqtgsa"], { ...VAR, q: spm(varQ, "Bare én ting skal være forskjellig."), t: sanne(varP, "Tenk på to papirfly som skal sammenlignes på en rettferdig måte.") }),
  rask: raskAv(`
Kan være forskjellig # variabel
Bare én ting endres # rettferdig
Noe å sammenligne med # kontroll
Det vi finner ut # resultat
Måle flere ganger # gjenta
Sum delt på antall # gjennomsnitt
Måler tid # stoppeklokke
Måler varme og kulde # termometer
Måler lengde # målebånd
Måler masse # vekt
`)
});

/* ---------- Observasjon og slutning ---------- */
FIG.o_temp = () => F.graf({ x: [6, 22], y: [0, 20], steg: 2, stegY: 5, xnavn: "klokka", ynavn: "°C", linje: [[8, 6, 10, 9], [10, 9, 12, 14], [12, 14, 14, 17], [14, 17, 16, 16], [16, 16, 18, 12], [18, 12, 20, 8]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, farge: "bla" })), punkt: [[8, 6], [10, 9], [12, 14], [14, 17], [16, 16], [18, 12], [20, 8]].map(([x, y]) => ({ x, y, farge: "rod" })) });
FIG.o_brett = () => F.soyler([["Kjøttmeis", 14, "gul"], ["Blåmeis", 9, "bla"], ["Dompap", 3, "rod"], ["Skjære", 2, "graa"]], { over: true, enhet: "besøk på fuglebrettet på 20 minutter" });
FIG.o_uke = () => F.tabell([["Dag", "Regn (mm)", "Meitemark på plenen"], ["Mandag", "0", "1"], ["Tirsdag", "12", "14"], ["Onsdag", "8", "11"], ["Torsdag", "0", "2"]]);
tenkt("o_temp", "o_brett", "o_uke");
FIG.o_spor = () => F.bilde("spor", { alt: "Seks slags dyrespor i snøen" });
const obsK = kurvene(["Observasjon", "Slutning"], `
0 # Gata er våt. # Det kan du se. # 123
0 # Termometeret viser 4 °C. # Det leser du av. # 123
0 # Det lukter røyk i gangen. # Det kjenner du med nesa. # 123
0 # Det ligger tre fjær under treet. # Det kan du se og telle. # 123
0 # Hunden står ved døra og bjeffer. # Det kan du se og høre. # 123
0 # Isbiten er 2 cm bred. # Det måler du med linjal. # 1234
0 # Bladene på planten er gule. # Det kan du se. # 1234
0 # Det er ni kjøttmeiser på fuglebrettet. # Du har telt dem. # 234
0 # Vannet i glasset er kaldere enn hånda. # Det kjenner du med huden. # 234
0 # Sporet i snøen er 5 cm langt. # Det er målt. # 345
0 # Ballongen ble 6 cm mindre rundt magen. # Det er målt før og etter. # 345
0 # Fem av ti frø har spiret etter tre dager. # Det er telt. # 345
0 # Det var 14 meitemark på plenen etter regnet. # Det er telt. # 345
0 # Kula falt på 1,2 sekunder. # Det er målt med klokke. # 45
0 # Vekta viser det samme før og etter at isen smeltet. # Det leser du av på vekta. # 45
1 # Det må ha regnet i natt. # Ingen så regnet. Det er noe man tenker seg til fordi gata er våt. # 123
1 # Katten har tatt en fugl her. # Ingen så det skje. Det er en tanke om hvorfor det ligger fjær der. # 123
1 # Hunden vil ut på tur. # Vi kan ikke se hva hunden tenker. Vi slutter det av det den gjør. # 123
1 # Noen har brent maten sin. # Du kjente røyklukt. Resten har du tenkt deg til. # 123
1 # Planten har fått for lite vann. # Gule blader kan ha flere årsaker. Dette er én forklaring. # 1234
1 # Det har gått en rev her i natt. # Du ser sporet, ikke reven. # 1234
1 # Fuglene er sultne fordi det er kaldt. # Du ser at de spiser. Hvorfor de gjør det, har du tenkt deg til. # 234
1 # Mark kommer opp når det regner. # Det er en regel du har funnet ut fra det du telte. # 345
1 # Frøene liker varme bedre enn kulde. # Det er en forklaring på det du telte. # 345
1 # Lufta i ballongen trekker seg sammen i kulda. # Du målte ballongen. Hva lufta gjør, er en forklaring. # 345
1 # Isen blir ikke lettere av å smelte. # Det er en regel du trekker ut av målingen på vekta. # 45
1 # Bratte ramper gir alltid større fart. # Det er en regel som må prøves flere ganger. # 45
`, { sp: "Hva er observasjon, og hva er slutning?", en: t => `${sit(t)}\n\nHva er dette?`, alle: (navn, k) => `Trykk på alle som er **${k ? "slutninger" : "observasjoner"}**.`, hint: "Kan du se, høre, lukte, kjenne eller måle det? Da er det en observasjon." });
const SPOR = delene("spor", `
hare # haren # To lange avtrykk ved siden av hverandre og to små etter hverandre bak dem
rev # reven # Små poter med klør, satt nesten på én rett linje
elg # elgen # To store, spisse klover og to små merker bak
ekorn # ekornet # Fire små avtrykk tett sammen, med fingre og tær som spriker
gaupe # gaupa # Store, runde poter uten merker av klør
rype # rypa # Tre tær framover, som en liten pil
`, { om: "sporkartet", jobb: "Hvilket spor er dette?", hva: "Hvem har laget sporet med spørsmålstegnet?", trykk: x => `Trykk på sporet etter **${x}**.`, hint: "Se på formen. Er det klover, poter eller fugleføtter?" });
const HIST = [
  { t: ["Kjøkkenvinduet står åpent.", "Det ligger smuler på benken.", "En fugl har vært inne og spist.", "Brødposen har et hull på 3 cm."], s: [2], h: "Hvem så fuglen?" },
  { t: ["Isen på vannet er 4 cm tykk.", "Termometeret viser −6 °C.", "Isen kommer til å holde en voksen.", "Det er sprekker nær land."], s: [2], h: "Hva kan du måle, og hva tror du bare?", mer: " Den kan være farlig feil! Gå aldri ut på isen før en voksen har sjekket at den er trygg." },
  { t: ["Potta er lett å løfte.", "Bladene henger ned.", "Planten har stått uten vann lenge.", "Jorda er lysebrun på toppen."], s: [2], h: "Hvilken setning forteller om noe ingen har sett?" },
  { t: ["Det er spor med tre tær i snøen.", "Sporene stopper midt på jordet.", "Mellom avtrykkene er det 10 cm.", "En fugl gikk her og fløy opp."], s: [3], h: "Var det noen som så fuglen?" },
  { t: ["Glasset er kaldt.", "Det er små dråper utenpå glasset.", "Dråpene har kommet fra lufta.", "Vannet inni når like høyt som før."], s: [2], h: "Tre av setningene kan sjekkes med øyne og hender." },
  { t: ["Skoene står i gangen.", "Sykkelen er borte.", "Broren min er ute på tur.", "Hjelmen henger ikke på knaggen."], s: [2], h: "Hva er tenkt ut fra alt det andre?" },
  { t: ["To av pærene er brune.", "Den ene lukter søtt.", "Pærene har ligget for lenge.", "Skallet er mykt."], s: [2], h: "Hva kan du ikke vite bare ved å se, lukte og kjenne?" }
];
const OBS = {
  k: (n, r) => { const h = r.av(HIST), om = r.sjanse(.5), l = r.bland(h.t.map((t, i) => [t, h.s.includes(i)])); return om ? { type: "merk", sp: "Tre av setningene er observasjoner. Trykk på den som er en **slutning**.", biter: l.map(x => x[0]), svar: l.map((x, i) => x[1] ? i : -1).filter(i => i >= 0), hint: h.h, losning: `«${h.t[h.s[0]]}» er en slutning, altså noe man har tenkt seg til. De andre setningene kan man se, kjenne, lukte eller måle.${h.mer || ""}` } : { type: "merk", sp: "Trykk på alle setningene som er **observasjoner**.", biter: l.map(x => x[0]), svar: l.map((x, i) => x[1] ? -1 : i).filter(i => i >= 0), hint: h.h, losning: `«${h.t[h.s[0]]}» er en slutning, altså noe man har tenkt seg til. De andre tre er observasjoner.${h.mer || ""}` }; },
  t: (n, r) => { const v = n < 3 ? r.hel(1, 9) * 5 - 15 : r.hel(-18, 38); return { type: "tall", sp: "Les av termometeret. Hvor mange grader er det?", fig: F.termometer(v, { min: -20, maks: 40 }), svar: v, enhet: "°C", hint: "Hver lille strek er én grad. Tell fra det nærmeste tallet. Er det under null, trenger du minustegn.", losning: `Den røde væsken når til ${tall(v)}. Temperaturen er **${tall(v)} °C**. Nå har du gjort en observasjon med et måleinstrument.` }; },
  b: (n, r) => { const N = [["Kjøttmeis", "gul"], ["Blåmeis", "bla"], ["Dompap", "rod"], ["Skjære", "graa"], ["Svarttrost", "brun"]], v = r.trekk([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 14, 15], 4), l = r.trekk(N, 4).map((x, i) => [x[0], v[i], x[1]]), [a, b] = r.trekk(l, 2).sort((x, y) => y[1] - x[1]), alle = r.sjanse(.4), sum = l.reduce((q, x) => q + x[1], 0); return { type: "tall", sp: alle ? "Søylene viser hvor mange fugler en klasse talte på fuglebrettet. Hvor mange fugler var det i alt?" : `Søylene viser hvor mange fugler en klasse talte på fuglebrettet. Hvor mange flere var det av **${a[0].toLowerCase()}** enn av **${b[0].toLowerCase()}**?`, fig: F.soyler(l, { over: n < 4, enhet: "antall fugler" }), svar: alle ? sum : a[1] - b[1], hint: alle ? "Legg sammen alle søylene." : "Finn begge søylene, og trekk det minste tallet fra det største.", losning: alle ? `${l.map(x => x[1]).join(" + ")} = **${sum}**` : `${a[1]} − ${b[1]} = **${a[1] - b[1]}**` }; }
};
const obsQ = lesQ(`
12 # Hva er en **observasjon**? # Noe du ser, hører, kjenner eller måler # Noe du tror har skjedd ~ Det er en slutning.|Noe du håper skal skje til slutt|Noe læreren har bestemt # Å observere er å legge merke til noe med sansene eller med et måleinstrument. # Hva bruker du når du observerer?
12 # Hva er en **slutning**? # Noe du tenker deg til ut fra det du har sett # Det siste du gjør i et forsøk|Et tall du leser av på et termometer ~ Det er en observasjon.|Noe du ser helt tydelig rett foran deg ~ Det er en observasjon. # Du ser at gata er våt, og du slutter at det har regnet. Slutningen er tankearbeid. # Det har noe med å tenke å gjøre.
12 # Du ser at det er is på vannpytten. Hvilken slutning passer best? # Det har vært under null grader # Isen er hvit og litt ru å ta på ~ Det er en observasjon til.|Pytten ligger ved siden av skuret ~ Det er en observasjon.|Vann kan ikke fryse ute i naturen # Vann fryser til is når det er kaldt nok, under 0 °C. Du så ikke kulda, men du kan slutte at den har vært der. # Hva må ha skjedd for at det skulle bli is?
23 # Hvilken setning er mest nøyaktig? # Planten vokste 3 cm på fem dager # Planten vokste ganske mye ~ Hvor mye er «ganske mye»? Folk mener ulike ting.|Planten ble skikkelig fin og stor|Planten vokste akkurat som den skulle # Med tall og enhet vet alle hva du mener. «Ganske mye» kan bety hva som helst. # Hvilken setning kan andre sjekke?
23 # Du finner fjær på plenen og sier: «Katten har tatt en fugl.» Hva bør du gjøre for å bli sikrere? # Lete etter flere spor rundt på plenen # Si det høyere så alle hører det|Bestemme at det er riktig, siden det er vanlig|Kaste fjærene så ingen tråkker i dem # Én observasjon kan ha mange forklaringer. Kanskje fuglen bare mistet fjær. Flere observasjoner gjør slutningen sikrere. # Hvordan jobber en detektiv?
23 # Gata er våt, men gresset og biltakene er tørre. Hvilken slutning passer best? # Noen har spylt gata # Det har regnet hele natten ~ Da ville gresset og bilene også vært våte.|Det kommer til å regne snart|Gresset tåler ikke vann # Regn faller på alt. Når bare gata er våt, må vannet ha kommet på en annen måte. # Hva ville ha vært vått hvis det hadde regnet?
3 # Klokka 8 var det 6 °C. Hva var temperaturen klokka 14? # 17 °C # 14 °C ~ Så varmt var det klokka 12.|16 °C ~ Så varmt var det klokka 16.|12 °C # Finn 14 på den vannrette aksen, og gå rett opp til punktet. Det ligger på 17. # Finn klokkeslettet nederst først. # o_temp
34 # Hvilken setning er en **slutning** ut fra grafen? # Sola må ha varmet opp lufta # Det var varmest klokka 14 ~ Det leser du rett av. Det er en observasjon.|Klokka 20 var det 8 °C ~ Det leser du rett av.|Temperaturen falt etter klokka 14 ~ Det kan du se på grafen. # Grafen viser bare temperaturen. At det var sola som gjorde det, er en forklaring du tenker deg til. # Tre av setningene kan du lese rett av grafen. # o_temp
34 # Hvilken setning er en **observasjon** ut fra søylene? # Det kom tolv færre skjærer enn kjøttmeiser # Kjøttmeis liker frø best av alle fuglene ~ Diagrammet sier ingenting om hva de liker.|Dompapen er redd for de andre fuglene ~ Det kan være sant, men det står ikke her.|Skjæra kommer mest om natta # 14 − 2 = 12. Det kan du regne ut fra tallene. De andre er forklaringer eller gjetning. # Hva kan du lese eller regne ut fra søylene? # o_brett
4 # Hva er det tabellen viser? # Det var flest mark de dagene det regnet # Regn lager nye meitemark i jorda ~ Tabellen viser ikke hvor de kom fra.|Meitemark liker ikke mandager|Det regnet mest den dagen det var færrest mark # Tirsdag og onsdag regnet det, og da var det 14 og 11 mark. De tørre dagene var det 1 og 2. # Sammenlign dagene med regn og dagene uten. # o_uke
45 # En elev skriver etter fire dager: «Regn får alltid mark til å komme opp.» Hva er den beste kommentaren? # Du trenger flere dager før du skriver «alltid» # Riktig! Fire dager er nok til å være helt sikker ~ Fire dager er lite. Kanskje var det tilfeldig.|Du kan ikke telle mark, for de er for små|Regnet har helt sikkert ingenting å si for mark ~ Tabellen tyder på at det har noe å si. # Tallene tyder på det, men «alltid» er et sterkt ord. Slutningen blir sikrere med flere målinger. # Hvor mange dager er med? # o_uke
45 # Termometeret henger i sola og viser 31 °C. Et termometer i skyggen viser 22 °C. Hva er den beste slutningen? # Sola varmer selve termometeret # Lufta er alltid 9 grader varmere enn man tror|Det ene termometeret må være ødelagt ~ Det kan ikke utelukkes, men sola er en mye enklere forklaring.|Begge tallene viser temperaturen i lufta ~ Da skulle de ha vært like. # Skal du måle lufttemperaturen, må termometeret henge i skyggen. Slike ting som gjør målingen gal, kaller vi feilkilder. # Hva er forskjellig for de to termometrene?
45 # To forskere ser det samme sporet. Den ene sier hund, den andre sier rev. Hva er klokest? # Måle sporet og se etter flere tegn rundt det # La den eldste av dem bestemme|Skrive «hund», for det er vanligst|Slutte å se på sporet # Samme observasjon kan gi ulike slutninger. Da må de finne flere observasjoner som kan skille mellom dem. # Hva trenger de mer av?
5 # Du skal finne ut om fuglene spiser mer når det er kaldt. Hvilken tabell trenger du? # Temperatur og antall fugler for hver dag # Navnene på fuglene og fargene deres|Bare temperaturen, målt hver time|Bare antall fugler, uten dato # Du må ha begge delene for de samme dagene. Ellers kan du ikke se om de henger sammen. # Spørsmålet handler om to ting.
5 # En gruppe teller fugler på fuglebrettet bare når skolen har friminutt og alle leker rett ved. Hva er problemet? # Bråket kan skremme bort fuglene # Fugler kan ikke telles når det er lyst|De burde ha veid fuglene i stedet|Det er ikke lov å telle i friminuttene # De får trolig færre fugler enn det som er vanlig. Slike ting må man tenke på før man trekker slutninger. # Hva gjør småfugler når det er mye bråk?
`), obsP = lesP(`
12 # Å lese av et termometer er å observere # Å lese av et termometer er å gjette
12 # «Det lukter røyk» er en observasjon # «Det lukter røyk» er en slutning
12 # Vi observerer med alle sansene, ikke bare øynene # Vi kan bare observere med øynene
123 # En slutning bygger på observasjoner # En slutning trenger ingen observasjoner
234 # Samme observasjon kan ha flere forklaringer # En observasjon har alltid bare én forklaring
234 # Tall gjør observasjoner mer nøyaktige # «Ganske mye» er mer nøyaktig enn et tall
345 # En slutning kan vise seg å være feil # En slutning er alltid riktig
345 # Flere observasjoner gjør en slutning sikrere # Én observasjon er nok til å være helt sikker
45 # En tabell ordner det vi har observert # En tabell forklarer hvorfor ting skjer
45 # Vi skiller mellom det vi så og det vi tror # Vi bør blande sammen det vi så og det vi tror
`);
femte({
  id: "nf5-observasjon", kap: "Forske som en forsker", navn: "Observasjon og slutning", ikon: "🔍", om: "Skill mellom det du ser og det du tror, og les tabeller og grafer.",
  forklar: () => [
    { t: "Du ser ut av vinduet om morgenen. **Gata er våt.** «Det har regnet i natt», tenker du. Men så du egentlig regnet? Nei! Du så bare at gata var våt. Resten tenkte du deg til.", f: F.flyt(["Jeg ser: Gata er våt", "Jeg tenker: Det har regnet"]) },
    { t: "Det du ser, hører, lukter, kjenner eller måler, er en **observasjon**. Det du tenker deg til ut fra observasjonene, er en **slutning**. Begge er viktige, men de er ikke det samme.", f: F.tabell([["Observasjon", "Slutning"], ["Det lukter røyk", "Noen har brent maten"], ["4 °C på termometeret", "Vinteren er på vei"], ["Tre fjær på bakken", "En katt har vært her"]]) },
    { t: "En slutning kan være feil. Kanskje noen spylte gata? Se etter **flere observasjoner**: Er gresset vått? Er biltakene våte? Er alt vått, er regn den beste forklaringen. Slik jobber både detektiver og forskere." },
    { t: "Trykk på sporene i snøen. Først observerer du: Hvor mange tær? Er det merker av klør? Er det klover? Så slutter du: Hvem har gått her?", f: F.bilde("spor", { utforsk: true }) },
    { t: "Gode observasjoner er **nøyaktige**. «Planten vokste mye» sier lite. «Planten vokste 3 cm på fem dager» kan andre sjekke. Bruk tall, enhet og tid, og skriv det i en tabell med en gang.", f: F.tabell([["Dag", "Høyde"], ["Mandag", "4 cm"], ["Onsdag", "5 cm"], ["Lørdag", "7 cm"]]) },
    { t: "I en graf ser du fort hvordan noe forandrer seg. Her er temperaturen målt annenhver time. «Det var 17 °C klokka 14» er en observasjon. «Sola varmet opp lufta» er en slutning.", f: FIG.o_temp() },
    { t: "Pass på! Henger termometeret i sola, viser det for mye. Da er observasjonen gal, og slutningen blir gal. Noe som kan gjøre en måling gal, kaller vi en **feilkilde**.", f: kol(F.termometer(22, { min: 0, maks: 40 }), F.termometer(31, { min: 0, maks: 40 })) },
    { t: "Husk: **Observasjon** er det du merker eller måler. **Slutning** er det du tenker ut fra det. Spør deg selv: Så jeg det, eller tror jeg det?" }
  ],
  oppgave: blanding(["svqqtTgk", "sfqtTgkb", "sfkqqtbTj", "skqqqbtf", "skqqqqtb"], { s: obsK.s, v: obsK.v, f: obsK.f, g: SPOR.s, j: SPOR.g, k: OBS.k, T: OBS.t, b: OBS.b, q: spm(obsQ, "Hva har noen faktisk sett eller målt?"), t: sanne(obsP, "Tenk på eksemplet med den våte gata.") }),
  rask: raskAv(`
Det du ser og måler # observasjon
Det du tenker deg til # slutning
Gjør en måling gal # feilkilde
Rader og kolonner # tabell
Søyler eller linjer # diagram
Grader celsius # termometer
Snuse inn røyk # lukt
Høre bjeffing # hørsel
`)
});

/* ---------- Partikkelmodellen ---------- */
// Kuler i en boks: n prikker, vid 0–1. Samme antall i liten og stor boks viser at en gass kan presses sammen
const spr = (vid, d = 0) => { const L = 30 + vid * 150; let s = ""; const P = [[.12, .2], [.4, .7], [.68, .25], [.9, .75], [.22, .85], [.55, .4], [.83, .5], [.3, .45]]; P.forEach(([x, y], i) => { s += A.inn(`<circle cx="${rd(14 + x * (L - 8))}" cy="${rd(22 + y * 38)}" r="6" fill="#8a7fe0" stroke="#1d1a2f" stroke-width="1.6"/>`, d + i * .06); }); return `<rect x="4" y="14" width="196" height="52" rx="8" fill="#eef6ff" stroke="#6f97b4" stroke-width="2.5"/>${s}<rect x="${rd(10 + L)}" y="16" width="10" height="48" rx="3" fill="#4a5168"/><rect x="${rd(20 + L)}" y="35" width="${rd(226 - L)}" height="10" fill="#8d95ab"/><rect x="246" y="20" width="9" height="40" rx="3" fill="#4a5168"/>`; };
FIG.p_sproyte = () => F.svg(262, 180, F.tx(100, 12, "luft før", { s: 13 }) + `<g transform="translate(0 6)">${spr(1)}</g><g transform="translate(0 100)">${spr(.35, .9)}</g>` + F.tx(100, 98, "luft som er presset sammen", { s: 13 }), { alt: "To sprøyter med like mange partikler. I den nederste er stempelet skjøvet inn, og partiklene er tettere", maks: 400 });
FIG.p_vekt = () => F.tabell([["", "Is", "Vann"], ["Masse", "250 g", "?"]]);
const PO = { alt: "Tre bokser med partikler" };
const partK = kurvene(["Fast stoff", "Væske", "Gass"], `
0 # Partiklene sitter på faste plasser. # Det gjør at stoffet beholder formen. # 123
0 # Partiklene rister, men bytter ikke plass. # De er aldri helt i ro, men de slipper ikke taket i naboene. # 1234
0 # Stoffet beholder formen sin. # Partiklene holder hverandre på plass. # 123
0 # En stein på bakken # Stein er fast stoff. # 12
0 # Isbiter i fryseren # Is er vann i fast form. # 12
0 # Partiklene ligger ofte i et fast mønster. # I is og salt ligger de pent på rekke. # 345
1 # Partiklene ligger tett, men glir forbi hverandre. # Derfor kan en væske renne. # 123
1 # Stoffet får form etter glasset, men fyller bare bunnen. # Partiklene glir ned og legger seg tett. # 123
1 # Melk i en mugge # Melk renner, og den er en væske. # 12
1 # Olje i en flaske # Olje renner, selv om den er tykk. # 12
1 # Overflaten blir vannrett når karet står i ro. # Partiklene glir til de ligger så lavt som mulig. # 45
1 # Stoffet kan renne, men er vanskelig å presse sammen. # Partiklene ligger allerede tett. # 345
2 # Partiklene farer fritt rundt. # Det er stor avstand mellom dem. # 123
2 # Det er stor avstand mellom partiklene. # Derfor kan stoffet presses sammen. # 123
2 # Stoffet fyller hele rommet det er i. # Partiklene farer rundt til de treffer veggene. # 1234
2 # Lufta i et sykkeldekk # Luft er en blanding av gasser. # 12
2 # Stoffet kan lett presses sammen. # Det er mye tomrom mellom partiklene. # 345
2 # Partiklene krasjer i veggene i ballongen og holder den spent. # Slik lager gassen trykk. # 45
`, { sp: "Fast stoff, væske eller gass?", en: t => `${sit(t)}\n\nHva passer det til?`, alle: navn => `Trykk på alt som passer til **${navn.toLowerCase()}**.`, hint: "Tenk på hvor tett partiklene er, og om de kan flytte seg." });
const partD = delene("partikler", `
fast # fast stoff # Partiklene sitter tett på faste plasser og rister bare litt
vaske # væske # Partiklene ligger tett, men glir forbi hverandre
gass # gass # Partiklene farer rundt med stor avstand mellom seg
`, { o: PO, om: "tegningen", hva: "Hva viser boksen med spørsmålstegnet?" });
const PART = {
  tr: trykkene("partikler", `
12 # I hvilken boks er partiklene **lengst fra hverandre**? Trykk på den. # gass # Hvor er det mest tomrom? # I en gass er det stor avstand mellom partiklene.
12 # I hvilken boks **sitter partiklene på faste plasser**? Trykk på den. # fast # Se etter partikler på rekke og rad. # I et fast stoff holder partiklene hverandre på plass.
123 # Hvilken boks kan vise **vann i et glass**? Trykk på den. # vaske # Vann renner og får form etter glasset. # Vann i et glass er en væske. Partiklene ligger tett, men glir forbi hverandre.
123 # Hvilken boks kan vise **luft i en ballong**? Trykk på den. # gass # Luft er gass. # Luft er gass. Partiklene farer fritt rundt og krasjer i ballongen.
123 # Hvilken boks kan vise **en spiker av jern**? Trykk på den. # fast # Beholder spikeren formen? # En spiker beholder formen. Den er et fast stoff.
234 # Hvilken boks viser best hvorfor noe kan **renne**? Trykk på den. # vaske # Partiklene må ligge tett og likevel kunne flytte seg. # I en væske glir partiklene forbi hverandre. Da renner den.
345 # Du presser et stempel inn i en sprøyte, og stoffet blir **mye mindre**. Hvilken boks viser stoffet? Trykk på den. # gass # Hvor er det plass til å komme nærmere hverandre? # I en gass er det mye tomrom. Da kan partiklene presses nærmere hverandre.
345 # Et stoff i en krukke **fyller bare bunnen**, og det får form etter krukka. Hvilken boks viser stoffet? Trykk på den. # vaske # Stoffet har ikke egen form, men det sprer seg ikke opp i lufta. # En væske får form etter karet, men fyller ikke hele rommet slik en gass gjør.
345 # Vann **fryser**. Hvilken boks viser partiklene etterpå? Trykk på den. # fast # Hva heter vann som har frosset? # Is er et fast stoff. Partiklene har fått faste plasser.
45 # Du kjenner **lukta av kanelboller** i hele huset. Hvilken boks viser best partiklene som bærer lukta? Trykk på den. # gass # Hvordan kommer lukt gjennom rommet? # Luktpartiklene er i gassform og farer rundt i lufta.
`, PO),
  s: (n, r) => { const [t, m, re, los] = r.av([
    ["vannet blir til **gass**", { fase: 2 }, { t: r.hel(21, 38) * 5 }, "Over 100 °C er vannet damp. Partiklene farer fritt rundt."], ["vannet blir til **is**", { fase: 0 }, { t: -r.hel(2, 18) * 5 }, "Under 0 °C er vannet is. Partiklene rister på plassen sin."], ["vannet er **flytende**", { fase: 1 }, { t: r.hel(2, 18) * 5 }, "Mellom 0 °C og 100 °C er vannet flytende. Partiklene glir forbi hverandre."],
    ["partiklene **bare rister på plassen sin**", { fase: 0 }, { t: -r.hel(2, 18) * 5 }, "Partiklene sitter fast når vannet er is, altså under 0 °C."], ["partiklene **farer langt fra hverandre**", { fase: 2 }, { t: r.hel(21, 38) * 5 }, "Partiklene slipper hverandre når vannet blir damp, over 100 °C."], ["partiklene **ligger tett, men glir forbi hverandre**", { fase: 1 }, { t: r.hel(2, 18) * 5 }, "Slik er partiklene i flytende vann, mellom 0 °C og 100 °C."]].filter((_, i) => n < 3 ? i < 3 : i > 2 || n > 4)), k = m.fase, st = r.av([[-60, -40, -20], [30, 50, 80], [120, 150, 180]].filter((_, i) => i !== k).flat());
    return { type: "sim", sp: `Dra i temperaturen til ${t}.`, sim: "partikkelsim", start: { t: st }, maal: m, riktige: re, avlesning: n < 3 ? undefined : false, hint: "Vann fryser ved 0 °C og koker ved 100 °C.", losning: los }; },
  v: (n, r) => { const [sp, sv, hint, los] = r.av([
    () => { const a = r.hel(4, 40) * 10; return [`Is ligger i en tett boks. Isen veier ${a} g. Så smelter den helt. Hvor mye veier vannet?`, a, "Forsvinner det noen partikler når isen smelter?", `Partiklene er de samme, og det er like mange av dem. Vannet veier **${a} g**.`]; },
    () => { const v = r.hel(4, 12) * 50, s = r.hel(1, 9) * 5; return [`Du rører ${s} g sukker ut i ${v} g vann. Sukkeret synes ikke lenger. Hvor mye veier sukkervannet?`, v + s, "Sukkerpartiklene er der fortsatt.", `Sukkeret er ikke borte. Partiklene har bare spredt seg mellom vannpartiklene. ${v} + ${s} = **${v + s} g**.`]; },
    () => { const v = r.hel(4, 12) * 50, s = r.hel(1, 9) * 5; return [`Et glass saltvann veier ${v + s} g uten glasset. Du lar alt vannet fordampe, og ${s} g salt ligger igjen. Hvor mye vann har fordampet?`, v, "Trekk saltet fra det hele.", `${v + s} − ${s} = **${v} g**. Vannet er ikke blitt borte. Partiklene er i lufta.`]; },
    () => { const a = r.hel(5, 30); return [`En modell viser ${a} partikler i en isbit. Isbiten smelter. Hvor mange partikler er det i modellen da?`, a, "Blir partiklene borte, eller flytter de bare på seg?", `Det er fortsatt **${a}** partikler. De har bare begynt å gli forbi hverandre.`]; },
    () => { const a = r.hel(5, 30); return [`En modell viser ${a} luftpartikler i en ballong. Ballongen varmes opp og blir større. Hvor mange partikler er det i ballongen da?`, a, "Kom det noe nytt inn i ballongen?", `Det er fortsatt **${a}** partikler. De farer fortere og tar mer plass, men det blir ikke flere av dem.`]; }].slice(0, n < 3 ? 4 : 5))(); return { type: "tall", sp, svar: sv, enhet: /partikler/.test(sp) ? undefined : "g", hint, losning: los }; },
  f: (n, r) => { const [t, h, l] = r.av([["I et fast stoff sitter partiklene [tett|langt fra hverandre], og de [rister på plassen|farer rundt|står helt stille].", "Tenk på en stein.", "Partiklene i et fast stoff sitter tett og rister på plassen sin."], ["I en gass er det [stor|liten|ingen] avstand mellom partiklene, og de [farer fritt rundt|sitter fast|ligger i ro].", "Tenk på luft.", "I en gass er partiklene langt fra hverandre og farer fritt rundt."], ["Når et stoff blir varmere, beveger partiklene seg [fortere|saktere], og stoffet tar som oftest [mer|mindre] plass.", "Tenk på en varm ballong.", "Varme betyr at partiklene beveger seg fortere. Da trenger de som oftest mer plass."], ["En væske kan renne fordi partiklene [glir forbi hverandre|sitter fast i hverandre|er blitt våte].", "Hva må partiklene kunne gjøre for at noe skal renne?", "Partiklene ligger tett, men de har ikke faste plasser."], ["Når sukker løser seg i vann, blir sukkerpartiklene [spredt i vannet|borte|til vann].", "Hvordan smaker sukkervann?", "Partiklene sprer seg mellom vannpartiklene. Derfor smaker alt vannet søtt."], ["En modell er en [forenkling|kopi] av virkeligheten. Ekte partikler er [mye mindre|litt større] enn kulene på tegningen.", "Kan du se partiklene i et glass vann?", "Modellen viser det viktigste, men ikke alt. Ekte partikler er altfor små til å se."]]); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; }
};
const partQ = lesQ(`
12 # Hva er alle stoffer bygd opp av? # Bittesmå partikler # Bittesmå dråper med vann ~ Bare noen stoffer inneholder vann.|Luft med litt støv i|Små kuler av plast ~ Kulene er bare en modell. # Alt rundt deg er bygd av partikler som er for små til å se. # Det gjelder både luft, vann, stein og deg.
12 # Hvorfor kan vi ikke se partiklene i et glass vann? # De er altfor små # De er gjennomsiktige, men store ~ Størrelsen er grunnen. Ikke engang et vanlig mikroskop viser dem.|De gjemmer seg nederst i glasset|De finnes bare når vannet er frosset # Én eneste dråpe har over tusen milliarder milliarder vannpartikler. # Hvor stor tror du én partikkel er?
12 # Hva gjør partiklene når et stoff blir varmere? # De beveger seg fortere # De vokser og blir tyngre ~ Partiklene selv er like store. Det er avstanden og farten som endrer seg.|De smelter til mindre partikler ~ Stoffet kan smelte, men ikke partiklene.|De slutter å bevege seg # Jo varmere et stoff er, jo fortere beveger partiklene seg. # Tenk på modellen der du dro i temperaturen.
123 # Hvorfor beholder en stein formen sin? # Partiklene holder hverandre på plass # Partiklene i en stein er ekstra store|Partiklene i en stein er helt døde og stille ~ De rister hele tiden, også i en stein.|Det er ikke partikler i en stein ~ Alle stoffer er bygd av partikler. # I faste stoffer sitter partiklene på faste plasser. De rister, men bytter ikke plass. # Se for deg partikler på rekke og rad.
23 # Du åpner en appelsin, og snart kjenner alle i rommet lukta. Hva har skjedd? # Luktpartikler har spredt seg i lufta # Lufta har blitt til appelsin|Lukta er en slags lyd|Appelsinen har laget ny luft # Noen partikler fra appelsinen blir gass og farer rundt mellom luftpartiklene. Til slutt når de nesa di. # Lukt er også stoff.
23 # Hvorfor kan du presse sammen lufta i en sprøyte, men nesten ikke vannet? # Det er stor avstand mellom luftpartiklene # Luftpartiklene er mykere enn vannpartiklene ~ Partiklene blir ikke klemt flate. Det er avstanden som blir mindre.|Vannpartiklene er limt fast til sprøyta|Det finnes ingen partikler i luft # I luft er det mye tomrom, så partiklene kan komme nærmere hverandre. I vann ligger de tett fra før. # Sammenlign boksene med væske og gass. # p_sproyte
23 # Hva er det mellom partiklene i en gass? # Ingenting, bare tomrom # Luft ~ Luft er selv partikler. Mellom dem er det tomt.|Vann som er usynlig|Støv og små dyr # Luft er en gass, og den består av partikler. Mellom partiklene er det helt tomt. # Hva er luft laget av?
34 # En isbit smelter. Hva skjer med partiklene? # De begynner å gli forbi hverandre # De smelter og blir til vann ~ Hver partikkel er akkurat den samme som før. Det er bare plassen og farten som endrer seg.|De krymper til de blir borte|Det blir færre av dem # Partiklene er de samme før og etter. Forskjellen er at de ikke lenger sitter på faste plasser. # Blir hver enkelt partikkel forandret?
34 # Hvorfor blir en ballong større når den ligger i sola? # Partiklene farer fortere og trenger mer plass # Det kommer inn flere partikler ~ Knuten er tett. Det er like mange partikler.|Hver partikkel vokser i varmen ~ Partiklene er like store hele tiden.|Sola blåser luft inn i ballongen # Når lufta blir varm, krasjer partiklene hardere i gummien og skyver den utover. # Er det kommet noe inn i ballongen?
34 # Du slipper en dråpe konditorfarge i varmt vann og en i kaldt vann. Hva skjer? # Fargen sprer seg raskest i det varme # Fargen sprer seg raskest i det kalde ~ Partiklene beveger seg saktere i kaldt vann.|Fargen sprer seg like fort i begge|Fargen sprer seg bare hvis du rører ~ Partiklene beveger seg av seg selv. # I varmt vann beveger partiklene seg fortere. Derfor blandes fargen raskere. # Hva gjør varme med partiklene?
4 # Hva er **ikke** riktig i modellen med kuler i en boks? # Ekte partikler har ikke farge slik kulene har # Partiklene er i bevegelse ~ Det er riktig i virkeligheten også.|Det er mer plass mellom partiklene i en gass ~ Det er riktig i virkeligheten også.|Partiklene ligger tett i fast stoff ~ Det er riktig i virkeligheten også. # En modell viser noe riktig, men aldri alt. Én enkelt partikkel har ikke farge, og den er mye mindre. # Hva har tegneren funnet på for at det skal bli lett å se?
4 # Et glass vann står i vinduet. Etter en uke er halvparten borte. Hvor er partiklene? # I lufta rundt oss # De finnes ikke lenger ~ Partikler blir ikke borte.|De har gått inn i glasset|De har krympet til halv størrelse # Noen partikler slipper løs fra overflaten og blir med lufta. Vannet har fordampet. # Partikler kan flytte seg, men de blir ikke borte.
45 # En elev tegner vann og is. I isen er kulene mindre enn i vannet. Hva er feil? # Partiklene er like store i is og vann # Is har ikke partikler ~ Alle stoffer har partikler.|Kulene i isen skulle ha vært firkantede|Det skulle ha vært færre kuler i vannet # Partiklene er de samme. Det er bare måten de ligger på, som er forskjellig. # Er en vannpartikkel den samme før og etter at vannet fryser?
45 # Hvorfor er det lettere å løpe gjennom luft enn gjennom vann? # Du må skyve bort færre partikler i lufta # Luftpartiklene flytter seg selv|Vannpartiklene er mye skarpere|Det finnes ingen partikler i luft ~ Da ville du ikke ha kjent vinden. # I vann ligger partiklene tett. I luft er det langt mellom dem, så det er mye mindre å skyve unna. # Tenk på hvor tett partiklene er.
5 # Sand kan renne ut av en bøtte. Er sand en væske? # Nei, hvert korn er et fast stoff # Ja, alt som renner, er væske ~ Se på ett korn. Beholder det formen?|Nei, sand er en gass med tunge partikler|Ja, men bare når den er tørr # Hvert sandkorn beholder formen sin og har mange, mange partikler på faste plasser. Det er kornene som ruller, ikke partiklene. # Se på ett eneste sandkorn.
5 # Hvilket forsøk viser best at partikler beveger seg av seg selv? # Farge sprer seg i vann som står helt i ro # Farge sprer seg når du rører med en skje ~ Da er det skjea som flytter vannet.|Farge blir borte når du heller ut vannet|Farge i et tomt glass ligger på bunnen # Ingen rører, og likevel sprer fargen seg. Da må partiklene selv være i bevegelse. # Hvilket forsøk er uten hjelp fra deg?
`), partP = lesP(`
12 # Alle stoffer er bygd av partikler # Bare vann er bygd av partikler
12 # Partiklene i en stein rister hele tiden # Partiklene i en stein står helt stille
123 # Partiklene er for små til å se # Partiklene kan ses med et forstørrelsesglass
123 # I en gass er det langt mellom partiklene # I en gass ligger partiklene helt tett
234 # Partiklene beveger seg fortere når det blir varmere # Partiklene blir større når det blir varmere
234 # Når is smelter, er partiklene de samme som før # Når is smelter, smelter også hver partikkel
345 # Mellom partiklene i luft er det tomt # Mellom partiklene i luft er det mer luft
345 # Sukkervann veier like mye som sukkeret og vannet til sammen # Sukkervann veier like mye som vannet alene
45 # En modell er en forenkling # En modell er helt lik virkeligheten
45 # Lukt sprer seg fordi partikler farer rundt # Lukt sprer seg bare når det er vind
`);
femte({
  id: "nf5-partikler", kap: "Stoffer og partikler", navn: "Partikkelmodellen", ikon: "🫧", om: "Alt er bygd av bittesmå partikler som aldri er i ro.",
  forklar: () => [
    { t: "Rør en skje salt ut i et glass vann. Saltet blir borte for øynene, men vannet smaker salt. Hvor ble det av? Tegningen viser det sett tett på: Saltet ble delt opp i biter som er så små at ingen kan se dem.", f: F.bilde("losning", { alt: "Salt som løser seg i vann, sett tett på" }) },
    { t: "Alle stoffer er bygd av slike biter. Vi kaller dem **partikler**. Én dråpe vann har over **tusen milliarder milliarder** partikler. Derfor tegner vi en **modell** med store kuler." },
    { t: "Trykk på boksene. I et **fast stoff** sitter partiklene på faste plasser. I en **væske** ligger de tett, men glir forbi hverandre. I en **gass** er de langt fra hverandre og farer rundt.", f: F.bilde("partikler", { utforsk: true }) },
    { t: "Dra i temperaturen, og følg med på partiklene. Hva skjer når det blir varmere? Finn ut når de slipper taket i hverandre.", f: F.sim("partikkelsim", { t: -40 }) },
    { t: "**Varmere betyr at partiklene beveger seg fortere.** Partiklene selv blir ikke større, og de smelter ikke. En vannpartikkel er akkurat den samme i is, vann og damp." },
    { t: "Modellen forklarer mye. Hvorfor kan luft presses sammen? Fordi det er **tomrom** mellom partiklene. I vann ligger de tett fra før. Derfor er vann nesten umulig å presse sammen.", f: FIG.p_sproyte() },
    { t: "Hvorfor kjenner du lukta av vafler i hele huset? Partikler fra vaflene farer rundt og blander seg med lufta. Trykk på «Spill av», og se hvordan partikler sprer seg helt av seg selv.", f: F.sim("diffusjon", {}) },
    { t: "Husk: Fast stoff: **på plass**. Væske: **glir**. Gass: **farer rundt**. Partiklene blir aldri borte. De flytter bare på seg. Og kulene er en modell, ikke virkeligheten." }
  ],
  oppgave: blanding(["rrsvkqqtdgf", "rrskqqtdvfgg", "rsqqtvmfkg", "rrqqqtvskfkg", "rqqqtskvgrtq"], { r: PART.tr, s: PART.s, g: PART.v, f: PART.f, v: partK.v, k: partK.s, m: partK.f, d: partD.s, q: spm(partQ, "Tenk på kulene i modellen."), t: sanne(partP, "Se for deg de tre boksene med kuler.") }),
  rask: raskAv(`
Partikler på fast plass # fast stoff
Partikler som glir # væske
Partikler langt unna # gass
Is # fast stoff
Melk # væske
Luft # gass
Vanndamp # gass
En spiker # fast stoff
Olje # væske
Enkel tegning av noe # modell
`)
});

/* ---------- Faser og faseoverganger ---------- */
const VKURVE = [[0, -20], [2, 0], [10, 0], [20, 100], [26, 100]];
FIG.f_kurve = () => F.graf({ x: [0, 28], y: [-20, 120], steg: 2, stegY: 20, xnavn: "minutter", ynavn: "°C", h: 300, linje: VKURVE.slice(1).map(([x, y], i) => ({ x1: VKURVE[i][0], y1: VKURVE[i][1], x2: x, y2: y, farge: ["bla", "gronn", "oransje", "rod"][i], b: 4 })), punkt: [["A", 1, -10], ["B", 6, 0], ["C", 15, 50], ["D", 23, 100]].map(([navn, x, y]) => ({ x, y, navn, farge: "ink", dy: navn === "C" ? 4 : navn === "A" ? 14 : -11, dx: navn === "C" ? 11 : navn === "A" ? 7 : -5, d: .2 })) });
FIG.f_flekk = () => F.tabell([["Klut", "Tid til den var tørr"], ["I sola, brettet ut", "35 min"], ["I skyggen, brettet ut", "80 min"], ["I skyggen, i en ball", "over 4 timer"]]);
FIG.f_salt = () => F.soyler([["Rent vann", 0, "bla"], ["Litt salt", -4, "turkis"]].map(([a, b, c]) => [a, -b, c]), { over: true, enhet: "grader under null før vannet frøs" });
tenkt("f_flekk");
const FASEO = ["Smelter", "Størkner", "Fordamper", "Kondenserer"];
const faseK = kurvene(FASEO, `
0 # Snømannen blir til en sølepytt. # Fast stoff blir til væske. # 123
0 # Iskremen renner nedover kjeksen. # Fast stoff blir til væske. # 123
0 # Smør blir flytende i en varm panne. # Fast stoff blir til væske. # 123
0 # Sjokoladen i lomma blir myk og renner. # Fast stoff blir til væske. # 1234
0 # Stearinen rundt flammen på et lys blir flytende. # Fast stearin blir til væske. # 345
0 # I et støperi blir jern så varmt at det renner. # Fast jern blir til væske ved omtrent 1538 °C. # 45
1 # Vannet i isbitbrettet blir til isbiter. # Væske blir til fast stoff. For vann sier vi at det fryser. # 123
1 # Vannpytten får et lokk av is. # Væske blir til fast stoff. # 123
1 # Flytende sjokolade på boller blir hard. # Væske blir til fast stoff. # 1234
1 # Stearin som har rent ned på bordet, blir stivt. # Væske blir til fast stoff. # 1234
1 # Lava kjølner og blir til stein. # Flytende stein blir til fast stein. # 345
2 # Klesvasken tørker på snora. # Flytende vann blir til gass i lufta. # 123
2 # Pytten i skolegården blir borte på en varm dag. # Vannet blir til vanndamp. # 123
2 # Håret ditt tørker etter dusjen. # Vannet i håret blir til gass i lufta. # 1234
2 # Det blir mindre vann i kjelen mens den koker. # Vannet blir til vanndamp. # 1234
2 # Svetten på panna blir borte, og du blir avkjølt. # Vannet i svetten blir til gass og tar med seg varme. # 345
2 # Håndspriten kjennes kald og er borte på noen sekunder. # Spriten blir raskt til gass og tar varme fra huden. # 45
3 # Speilet på badet dugger når du dusjer. # Vanndamp blir til små dråper på det kalde speilet. # 123
3 # Det kommer dråper utenpå et glass med iskaldt vann. # Vanndamp i lufta blir til vann på det kalde glasset. # 123
3 # Brillene dugger når du kommer inn fra kulda. # Vanndamp blir til dråper på det kalde glasset. # 1234
3 # Gresset er vått av dugg en klar morgen. # Vanndamp i lufta blir til dråper på det kalde gresset. # 345
3 # Skyer blir til når fuktig luft stiger og blir kald. # Vanndamp blir til små dråper. # 45
`, { sp: "Hvilken faseovergang er dette?", en: t => `${sit(t)}\n\nHva skjer med stoffet?`, alle: navn => `Hvor er det noe som **${navn.toLowerCase()}**?`, hint: "Hva var stoffet først: fast, flytende eller gass? Hva ble det til?", fler: 0 });
const FO = { alt: "Fast stoff, væske og gass med piler mellom" };
const faseD = delene("faser", `
smelte # smelter # Fra fast stoff til væske. Stoffet tar opp varme
storkne # størkner # Fra væske til fast stoff. Stoffet gir fra seg varme
fordampe # fordamper # Fra væske til gass. Stoffet tar opp varme
kondensere # kondenserer # Fra gass til væske. Stoffet gir fra seg varme
sublimere # sublimerer # Fra fast stoff rett til gass. Stoffet tar opp varme # 45
deponere # avsettes # Fra gass rett til fast stoff, slik det blir rim på en kald rute # 45
`, { o: FO, om: "fasene", jobb: "Hvilken pil viser dette?", hva: "Hva skjer med stoffet ved pila med spørsmålstegnet?", stem: "Hva stemmer om pila med spørsmålstegnet?", trykk: x => `Trykk på pila som viser at stoffet **${x}**.`, hint: "Følg pila. Hvor starter den, og hvor ender den?" });
const STOFF = [["Vann", 0, 100], ["Etanol (sprit)", -114, 78], ["Kvikksølv", -39, 357], ["Oksygen", -219, -183], ["Bly", 328, 1749], ["Jern", 1538, 2861]], fase = (s, T) => T < s[1] ? "Fast stoff" : T < s[2] ? "Væske" : "Gass", gr = T => `${tall(T)} °C`;
const STAB = l => F.tabell([["Stoff", "Smelter ved", "Koker ved"], ...l.map(s => [s[0], gr(s[1]), gr(s[2])])]);
const FASE = {
  // Finn fasen ut fra tabellen
  t: (n, r) => { const s = r.av(n < 4 ? STOFF.slice(0, 3) : STOFF), m = Math.max(12, Math.round((s[2] - s[1]) * .08)), k = r.hel(0, 2), T = 5 * Math.round((k === 0 ? s[1] - r.hel(m, 3 * m) : k === 1 ? r.hel(s[1] + m, s[2] - m) : s[2] + r.hel(m, 3 * m)) / 5), T1 = Math.max(-270, T), svar = fase(s, T1); return { type: "valg", sp: `Hva er **${s[0].toLowerCase()}** når temperaturen er **${gr(T1)}**?`, fig: STAB([s]), valg: ["Fast stoff", "Væske", "Gass"], svar, hint: "Er det kaldere enn smeltepunktet, varmere enn kokepunktet eller midt imellom?", losning: svar === "Væske" ? `${gr(T1)} ligger mellom ${gr(s[1])} og ${gr(s[2])}. Da er stoffet flytende.` : svar === "Gass" ? `${gr(T1)} er varmere enn kokepunktet på ${gr(s[2])}. Da er stoffet en gass.` : `${gr(T1)} er kaldere enn smeltepunktet på ${gr(s[1])}. Da er stoffet fast.` }; },
  // Hvilket av stoffene er i en bestemt fase?
  h: (n, r) => { let l, T, k, tr; do { l = r.trekk(STOFF, 4); T = r.av([-200, -150, -60, -20, 20, 60, 90, 200, 340, 400, 1000, 1700, 2000]); k = r.av(["Fast stoff", "Væske", "Gass"]); tr = l.filter(s => fase(s, T) === k); } while (tr.length !== 1); const x = tr[0]; return { type: "valg", sp: `Bare ett av stoffene er **${{ "Fast stoff": "fast", "Væske": "flytende", Gass: "en gass" }[k]}** ved **${gr(T)}**. Hvilket?`, fig: STAB(l), svar: x[0], feil: l.filter(s => s !== x).map(s => s[0]), hint: "Sammenlign temperaturen med begge tallene for hvert stoff.", losning: l.map(s => `${s[0]}: ${fase(s, T).toLowerCase()} ved ${gr(T)}.`).join("\n"), hvis: Object.fromEntries(l.filter(s => s !== x).map(s => [s[0], `${s[0]} smelter ved ${gr(s[1])} og koker ved ${gr(s[2])}. Ved ${gr(T)} er det ${fase(s, T).toLowerCase()}.`])) }; },
  s: (n, r) => { const T = r.av([25, 50, 75]), [sp, maal, riktige, st, los] = r.av([
    ["Isen er i ferd med å **smelte**. Still inn varmen.", { del: 2 }, { q: 25 }, r.av([0, 5, 50, 95]), "Mens isen smelter, står temperaturen stille på 0 °C. All varmen går til å løsne partiklene fra plassene sine."], ["All isen er smeltet, og vannet blir varmere, men det **koker ikke ennå**. Still inn varmen.", { del: 3 }, { q: 48 }, r.av([0, 5, 20, 95]), "Når all isen er borte, stiger temperaturen fra 0 °C mot 100 °C."], ["Vannet **koker**. Still inn varmen.", { del: 4 }, { q: 75 }, r.av([0, 20, 45]), "Mens vannet koker, står temperaturen stille på 100 °C."], ["Isen er **kaldere enn 0 grader** og har ikke begynt å smelte. Still inn varmen.", { del: 1 }, { q: 6 }, r.av([25, 50, 75]), "Først må isen varmes opp til 0 °C. Så kan den smelte."],
    [`Still inn varmen så vannet er omtrent **${T} °C**.`, { temperatur: [T - 5, T + 5] }, { q: 36 + Math.round(T * .24) }, r.av([0, 20, 90]), `Temperaturen stiger bare når all isen er smeltet. Så kommer den til ${T} °C.`]].slice(0, n < 4 ? 4 : 5)); return { type: "sim", sp, sim: "oppvarming", start: { q: st }, maal, riktige, avlesning: n < 3 ? undefined : false, hint: "Se på grafen. Den er flat når stoffet smelter eller koker.", losning: los }; },
  // Lese smeltekurven
  g: (n, r) => { const [sp, svar, feil, los] = r.av([["Hva skjer ved punkt **B**?", "Isen smelter", ["Isen blir varmere", "Vannet koker", "Vannet fryser"], "Ved B er temperaturen 0 °C, og den står stille. Da smelter isen."], ["Hva skjer ved punkt **D**?", "Vannet koker", ["Isen smelter", "Vannet blir varmere", "Dampen blir til is"], "Ved D er temperaturen 100 °C, og den står stille. Da koker vannet."], ["Hva er i kjelen ved punkt **C**?", "Bare flytende vann", ["Bare is", "Is og vann blandet", "Vann som koker"], "Ved C er temperaturen 50 °C. All isen er smeltet, og vannet koker ikke ennå."], ["Hva er i kjelen ved punkt **A**?", "Bare is", ["Bare flytende vann", "Is og vann blandet", "Vann som koker"], "Ved A er det 10 grader under null. Isen har ikke begynt å smelte."], ["Hvorfor er grafen **flat** ved punkt B?", "Varmen brukes til å smelte isen", ["Noen har skrudd av plata", "Termometeret har sluttet å virke", "Isen tar ikke imot varme"], "Så lenge det er is igjen, går varmen til å løsne partiklene fra hverandre. Temperaturen stiger ikke før all isen er borte."], ["Hvilken temperatur har **blandingen** av is og vann?", "0 °C", ["20 °C", "100 °C", "−20 °C"], "Mens isen smelter, er både isen og vannet 0 °C."]]); return { type: "valg", sp: `En kjele med is står på en varm plate. Grafen viser temperaturen.\n\n${sp}`, fig: FIG.f_kurve(), svar, feil, hint: "Finn punktet på grafen. Hvilken temperatur er det, og stiger den eller står den stille?", losning: los }; },
  // Regne ut tid fra grafen
  m: (n, r) => { const [sp, svar, los] = r.av([["Hvor mange minutter tok det å **smelte** isen?", 8, "Grafen er flat på 0 °C fra 2 til 10 minutter. 10 − 2 = **8** minutter."], ["Etter hvor mange minutter var **all isen smeltet**?", 10, "Grafen begynner å stige igjen etter **10** minutter. Da var all isen borte."], ["Etter hvor mange minutter begynte vannet å **koke**?", 20, "Grafen når 100 °C etter **20** minutter."], ["Etter hvor mange minutter begynte isen å **smelte**?", 2, "Grafen når 0 °C etter **2** minutter."], ["Hvor mange minutter tok det fra all isen var smeltet, til vannet begynte å koke?", 10, "Fra 10 til 20 minutter steg temperaturen fra 0 °C til 100 °C. 20 − 10 = **10** minutter."], ["Hvor mange grader steg temperaturen fra 10 til 20 minutter?", 100, "Den steg fra 0 °C til 100 °C, altså **100** grader."]]); return { type: "tall", sp: `En kjele med is står på en varm plate. Grafen viser temperaturen.\n\n${sp}`, fig: FIG.f_kurve(), svar, enhet: /grader steg/.test(sp) ? "grader" : "min", hint: "Finn stedet der grafen skifter retning, og gå rett ned til tallet for minutter.", losning: los }; },
  r: rekkene(`
123 # Du tar en isbit ut av fryseren og legger den i en varm panne. Hva skjer først, og hva skjer til slutt? # Is|Vann|Vanndamp # Hva blir isen til først? # Is smelter til vann. Så fordamper vannet og blir til vanndamp.
234 # Sorter det som skjer når du dusjer varmt på et kaldt bad. # Vann fordamper i dusjen|Dampen blander seg med lufta|Dampen treffer det kalde speilet|Det blir dråper på speilet # Hvor kommer dråpene på speilet fra? # Vannet fordamper, sprer seg i lufta og kondenserer på det kalde speilet.
345 # Isen fra fryseren varmes opp til den blir damp. Sorter det som skjer med temperaturen. # Stiger mot 0 °C|Står stille på 0 °C|Stiger mot 100 °C|Står stille på 100 °C # Når smelter isen, og når koker vannet? # Temperaturen står stille mens isen smelter, og mens vannet koker.
45 # Sorter stoffene etter smeltepunktet. Begynn med det laveste. # Oksygen, −219 °C|Etanol, −114 °C|Kvikksølv, −39 °C|Vann, 0 °C|Bly, 328 °C # Det kaldeste tallet har størst tall etter minustegnet. # Oksygen må bli kaldest før det smelter eller fryser, og bly må bli varmest.
1234 # Slik lages sjokoladefigurer. Sorter det som skjer. # Fast sjokolade varmes|Sjokoladen smelter|Flytende sjokolade helles i former|Sjokoladen størkner|Figurene løsnes fra formen # Hva må du gjøre før du kan helle sjokoladen? # Først smelter sjokoladen, og så størkner den i ny form. Den er samme stoff hele tiden.
`)
};
const faseQ = lesQ(`
12 # Hva heter det når is blir til vann? # Smelte # Størkne ~ Det er den andre veien, fra væske til fast.|Fordampe ~ Det er fra væske til gass.|Kondensere ~ Det er fra gass til væske. # Fra fast stoff til væske heter det å smelte. # Hva sier du om snøen om våren?
12 # Hva heter det når vanndamp blir til dråper? # Kondensere # Fordampe ~ Det er den andre veien, fra væske til gass.|Smelte ~ Det er fra fast til væske.|Størkne ~ Det er fra væske til fast. # Fra gass til væske heter det å kondensere. Dråpene på et kaldt vindu kalles kondens. # Hva kalles vannet på innsiden av et kaldt vindu?
12 # Ved hvilken temperatur fryser vanlig rent vann? # 0 °C # 100 °C ~ Da koker det.|10 °C|−20 °C ~ Det er vanlig i en fryser, men vannet fryser før det blir så kaldt. # Vann fryser og is smelter ved den samme temperaturen: 0 °C. # Hva viser termometeret når det legger seg is på pyttene?
12 # Hva er vanndamp? # Vann som er gass # Røyk fra varmt vann ~ Røyk er noe annet. Den kommer fra noe som brenner.|Veldig varm luft uten vann i|Små isbiter som svever # Vanndamp er vann i gassform. Den er usynlig og finnes i lufta rundt deg hele tiden. # Vann kan være fast, flytende og …
23 # Hvor kommer dråpene utenpå et glass med iskaldt vann fra? # Fra vanndamp i lufta # Vannet siver ut gjennom glasset ~ Glass er tett. Prøv med farget saft, så ser du at dråpene er klare.|Glasset svetter når det blir kaldt|Isbitene spruter ut små dråper # Lufta inneholder usynlig vanndamp. Når den treffer det kalde glasset, kondenserer den. # Hva er det rundt glasset?
23 # Pytten i skolegården er borte etter en solrik dag, men det var bare 15 °C. Hvordan er det mulig? # Vann fordamper også når det ikke koker # Vannet må ha kokt en liten stund ~ Vann koker først ved 100 °C.|Vannet ble til vanlig luft|Pytten størknet til asfalt # Noen partikler slipper alltid løs fra overflaten. Derfor tørker både pytter, klær og hår uten å koke. # Må klesvasken koke for å bli tørr?
23 # Hva har snø, elvevann og vanndamp til felles? # De er samme stoff # De har samme temperatur ~ Snø er kald, og damp kan være varm.|De har samme form|De har ingenting til felles # Alle tre er vann. Fasen er forskjellig, men partiklene er de samme. # Hva blir snø til når den smelter?
23 # Du legger smør i en varm panne. Hva gjør smøret med varmen? # Det tar opp varme og smelter # Det gir fra seg varme og smelter ~ Et stoff må ta opp varme for å smelte.|Det gir fra seg varme og størkner|Det tar opp varme og størkner ~ Når noe størkner, gir det fra seg varme. # Partiklene trenger varme for å slippe fra plassene sine. # Hvilken vei går varmen: fra panna til smøret eller motsatt?
34 # Hvorfor blir du kald når du går ut av dusjen? # Vannet på huden fordamper og tar varme fra deg # Vannet på huden fryser til is|Vannet slipper kulde inn i kroppen ~ Kulde er ikke noe stoff. Det er varmen som forlater deg.|Vannet kondenserer og blir varmt # For å fordampe trenger vannet varme. Den tar det fra huden din. # Hva blir vannet på huden til?
34 # Hvorfor smelter sjokolade i hånda, men ikke på bordet? # Hånda er varmere enn smeltepunktet # Den smelter av å bli tatt på ~ Med kalde votter skjer det ikke. Det er varmen som teller.|Bordet er et kaldt stoff|Hånda er våt og løser den opp # Sjokolade smelter ved litt over 30 °C. Hånda er ofte varmere enn det, mens bordet er omtrent 20 °C. # Hvor varm er kroppen din?
4 # Hva forteller tabellen om klutene? # Varme og stor flate gir rask tørking # Kluten i ball tørket raskest|Skyggen har ingenting å si ~ Sammenlign de to klutene som var brettet ut.|Alle klutene tørket like fort # I sola tok det 35 minutter, i skyggen 80. I en ball tok det over fire timer, fordi lite av kluten møtte lufta. # Sammenlign to og to rader. # f_flekk
4 # To kjeler med vann koker. Under den ene skrur du opp varmen. Hva skjer med temperaturen i den? # Den er fortsatt 100 °C # Den stiger til over 150 °C ~ Vannet blir ikke varmere enn kokepunktet.|Den synker litt under 100 °C|Den stiger til den når plata # Mer varme gir mer damp, ikke varmere vann. Vannet holder seg på omtrent 100 °C så lenge det koker. # Se for deg den flate delen av grafen.
45 # På høye fjell koker vann ved lavere temperatur. Hva betyr det for den som koker poteter der? # Potetene må koke lenger # Potetene blir ferdige fortere ~ Vannet er jo ikke like varmt.|Potetene fryser i vannet|Potetene blir kokt ved akkurat 100 °C # Vannet er mindre varmt når det koker. På Galdhøpiggen koker det ved litt over 90 °C. Da trenger potetene lengre tid. # Er kokende vann på fjellet varmere eller kaldere enn hjemme?
45 # Hvorfor kan en full glassflaske med vann sprekke i fryseren? # Vann tar større plass når det fryser # Vann blir tyngre når det fryser ~ Det veier akkurat det samme.|Glasset smelter i kulda|Vann trekker seg sammen når det fryser ~ Det gjør de fleste stoffer, men vann gjør det motsatte. # Is tar omtrent en tidel mer plass enn vannet den ble laget av. Derfor flyter også isen på vannet. # Hvor ligger isbitene i et glass vann, øverst eller nederst?
45 # Et stoff er flytende ved 20 °C. Hva kan du være sikker på? # Smeltepunktet er lavere enn 20 °C # Smeltepunktet er høyere enn 20 °C ~ Da ville det ha vært fast.|Kokepunktet er lavere enn 20 °C ~ Da ville det ha vært gass.|Stoffet må være vann ~ Både olje og kvikksølv er flytende ved 20 °C. # Er stoffet flytende, har det alt smeltet. Da er 20 °C varmere enn smeltepunktet og kaldere enn kokepunktet. # Prøv med vann. Hva er smeltepunktet der?
5 # Vann blir varmet i en kjele. Etter 5 minutter er det 60 °C, etter 10 minutter 100 °C og etter 15 minutter fortsatt 100 °C. Hva venter du etter 17 minutter? # 100 °C, hvis det er vann igjen # Omtrent 116 °C ~ Temperaturen stiger ikke så lenge vannet koker.|Omtrent 60 °C|0 °C, siden vannet er brukt opp # Vannet koker. Da går varmen til å lage damp, og temperaturen står stille. # Hva har skjedd med temperaturen de siste fem minuttene?
5 # En elev sier: «Dampen fra kjelen er borte. Altså finnes ikke vannet lenger.» Hvordan kan du vise at det er feil? # Holde et kaldt speil over dampen fra kjelen # Måle hvor varm kjelen er ~ Det viser ikke hvor vannet er.|Koke bort resten av vannet også|Se nøyere på lufta over kjelen ~ Vanndamp er usynlig. # På det kalde speilet kondenserer dampen, og vannet blir synlig igjen. La en voksen hjelpe til, for damp er varm. # Hvordan kan du gjøre dampen om til dråper?
`, "Tenk på hva stoffet er før, og hva det blir til."), faseP = lesP(`
12 # Is, vann og vanndamp er samme stoff # Is, vann og vanndamp er tre ulike stoffer
12 # Is smelter ved 0 °C # Is smelter ved 10 °C
123 # Vann kan fordampe uten å koke # Vann kan bare fordampe når det koker
123 # Dugg på ruta er vanndamp som har blitt til vann # Dugg på ruta er vann som har sivet gjennom glasset
234 # Et stoff må ta opp varme for å smelte # Et stoff må gi fra seg varme for å smelte
234 # Når vann fryser, tar det større plass # Når vann fryser, tar det mindre plass
345 # Mens is smelter, holder temperaturen seg på 0 °C # Mens is smelter, stiger temperaturen hele tiden
345 # Kokende vann blir ikke varmere av mer varme # Kokende vann blir varmere jo mer det koker
45 # Også jern kan smelte og koke # Jern er fast uansett hvor varmt det blir
45 # Massen er den samme når et stoff smelter # Stoffet blir lettere når det smelter
`);
femte({
  id: "nf5-faser", kap: "Stoffer og partikler", navn: "Faser og faseoverganger", ikon: "🧊", om: "Smelte, størkne, fordampe og kondensere.",
  forklar: () => [
    { t: "Vann kan være is i fryseren, vann i glasset og usynlig damp i lufta. Det er **samme stoff** hele tiden. Fast, flytende og gass kaller vi **faser**.", f: F.bilde("faser", { utforsk: true, navn: ["fast", "vaske", "gass"] }) },
    { t: "Når et stoff bytter fase, skjer en **faseovergang**. Den har et navn for hver vei: **smelte** og **størkne**, **fordampe** og **kondensere**. Når vann størkner, sier vi at det **fryser**.", f: F.tabell([["Fra", "Til", "Navn"], ["fast", "væske", "smelte"], ["væske", "fast", "størkne"], ["væske", "gass", "fordampe"], ["gass", "væske", "kondensere"]]) },
    { t: "Partiklene trenger **varme** for å slippe taket i hverandre. Derfor **tar** stoffet opp varme når det smelter og fordamper. Når det størkner og kondenserer, **gir** det fra seg varme." },
    { t: "Dra i varmen, og følg grafen. Legg merke til de flate delene: Der smelter isen, og der koker vannet. **Temperaturen står stille** så lenge det skjer, for all varmen går til å løsne partiklene.", f: F.sim("oppvarming", { q: 10 }) },
    { t: "Mange tror at vann må koke for å bli til gass. Men klær tørker på snora i 10 °C! Noen partikler slipper alltid løs fra overflaten. Det heter å **fordampe**. Å **koke** er når det bobler av damp inne i hele vannet, ved 100 °C." },
    { t: "Hvor kommer dråpene på et kaldt glass fra? Ikke fra vannet inni! Lufta er full av usynlig vanndamp. Når dampen treffer det kalde glasset, **kondenserer** den til dråper.", f: F.bilde("faser", { navn: ["gass", "kondensere", "vaske"], lys: ["kondensere", "gass", "vaske"] }) },
    { t: "Noen ganger hopper stoffet over væsken. Rim på en iskald rute er vanndamp som ble rett til is. Vi sier at den **avsettes**. Går det motsatt vei, rett fra fast stoff til gass, heter det å **sublimere**. Slik kan snø bli mindre selv om det er kuldegrader.", f: F.bilde("faser", { navn: ["sublimere", "deponere", "fast", "gass"], lys: ["sublimere", "deponere", "fast", "gass"] }) },
    { t: "Alle stoffer har sitt eget **smeltepunkt** og **kokepunkt**. Ved 20 °C er jern fast, vann flytende og oksygen en gass. Er det varmere enn smeltepunktet og kaldere enn kokepunktet, er stoffet flytende.", f: STAB([STOFF[3], STOFF[0], STOFF[5]]) },
    { t: "Husk: En faseovergang lager **ikke noe nytt stoff**. Is, vann og damp er bygd av de samme partiklene. Varme inn: smelter og fordamper. Varme ut: størkner og kondenserer." }
  ],
  oppgave: blanding(["kvqqdqtGr", "kvdqqDptrs", "kfgDqqtsTr", "Tgmqqthks", "hgmqqqDkth"], { k: faseK.s, v: faseK.v, f: faseK.f, d: faseD.s, G: faseD.t, D: faseD.g, p: faseD.m, T: FASE.t, h: FASE.h, s: FASE.s, g: FASE.g, m: FASE.m, r: FASE.r, q: spm(faseQ, "Tenk på hva stoffet er før, og hva det blir til."), t: sanne(faseP, "Tenk på vann: is, vann og damp.") }),
  rask: raskAv(`
Is til vann # smelte
Vann til is # fryse
Vann til damp # fordampe
Damp til dråper # kondensere
Flytende stoff # væske
Vann koker ved # 100 °C
Is smelter ved # 0 °C
Stoffet i isbiter # vann
Lava til stein # størkne
`)
});

/* ---------- Faremerker ---------- */
const FARE = { eksplosjonsfarlig: ["eksplosjonsfarlig", "Kan eksplodere"], brannfarlig: ["brannfarlig", "Tar lett fyr"], oksiderende: ["oksiderende", "Får andre stoffer til å brenne kraftigere"], gass: ["gass under trykk", "Beholderen kan eksplodere hvis den blir varm"], etsende: ["etsende", "Kan skade huden og øynene for alltid"], giftig: ["akutt giftig", "Livsfarlig å svelge, puste inn eller få på huden"], helsefare: ["helsefare", "Kan svi eller irritere hud, øyne og hals"], kronisk: ["kronisk helsefare", "Kan gi varig sykdom, som kreft eller allergi i lungene"], miljofare: ["miljøfare", "Skader dyr og planter i naturen"] };
const FID = Object.keys(FARE), fbilde = (id, b = 120) => F.fare(id, { b, alt: "Et faremerke" }), LETTE = ["brannfarlig", "etsende", "giftig", "miljofare", "helsefare", "gass"];
const flere = (...l) => `<div style="display:flex;gap:10px;justify-content:center">${l.map(x => `<div style="width:92px">${fbilde(x, 92)}</div>`).join("")}</div>`;
for (const i of FID) FIG["m_" + i] = () => fbilde(i, 150);
FIG.m_spray = () => flere("brannfarlig", "gass"); FIG.m_klor = () => flere("etsende", "miljofare"); FIG.m_tynner = () => flere("brannfarlig", "kronisk", "miljofare");
const MERK = {
  // Hva betyr merket?
  b: (n, r) => { const U = n < 2 ? LETTE : FID, x = r.av(U), f = r.trekk(U.filter(y => y !== x), 3), navn = r.sjanse(.5), k = navn ? 0 : 1, s = y => stor1(FARE[y][k]); return { type: "valg", sp: navn ? "Hva heter dette faremerket?" : "Hva advarer dette merket mot?", fig: fbilde(x, 150), svar: s(x), feil: f.map(s), hint: "Se nøye på tegningen inne i ruten. Hva viser den?", losning: `Merket betyr **${FARE[x][0]}**. ${pkt(FARE[x][1])}`, hvis: Object.fromEntries(f.map(y => [s(y), `Det merket ser annerledes ut: ${MERKTEGN[y]}.`])) }; },
  // Velg riktig merke
  v: (n, r) => { const U = n < 2 ? LETTE : FID, x = r.av(U), f = r.trekk(U.filter(y => y !== x), 3), navn = r.sjanse(.5), b = y => ({ f: fbilde(y, 96) }); return { type: "valg", sp: navn ? `Hvilket merke betyr **${FARE[x][0]}**?` : `Hvilket merke passer her?\n\n«${pkt(FARE[x][1])}»`, svar: b(x), feil: f.map(b), hint: `Se etter ${MERKTEGN[x]}.`, losning: `Merket med ${MERKTEGN[x]} betyr **${FARE[x][0]}**. ${pkt(FARE[x][1])}` }; },
  // Koble merket og betydningen
  p: (n, r) => { const l = r.trekk(n < 3 ? LETTE : FID, n < 3 ? 3 : 4); return { type: "par", sp: "Koble merket til riktig forklaring.", par: l.map(x => [{ f: fbilde(x, 84) }, FARE[x][n < 4 ? 0 : 1]]), hint: "Begynn med det merket du kjenner best.", losning: l.map(x => `**${stor1(FARE[x][0])}** har ${MERKTEGN[x]}. ${pkt(FARE[x][1])}`).join("\n") }; },
  // Trykk på alle merkene som passer
  f: (n, r) => { const [sp, ja, h] = r.av([["Trykk på merkene som advarer om **brann eller eksplosjon**.", ["brannfarlig", "eksplosjonsfarlig", "oksiderende", "gass"], "Se etter flammer, noe som sprekker, og en gassflaske."], ["Trykk på merkene som sier at stoffet kan skade **kroppen din** når du får det på deg eller i deg.", ["etsende", "giftig", "helsefare", "kronisk"], "Se etter hånd, hodeskalle, utropstegn og en person."]]), a = r.trekk(ja, r.hel(2, 3)), b = r.trekk(FID.filter(x => !ja.includes(x) && x !== "miljofare"), 3); return { type: "flervalg", sp, riktige: a.map(x => ({ f: fbilde(x, 84) })), feil: b.map(x => ({ f: fbilde(x, 84) })), hint: h, losning: a.map(x => `Merket med ${MERKTEGN[x]}: ${FARE[x][0]}.`).join("\n") }; }
};
const MERKTEGN = { eksplosjonsfarlig: "noe som sprenges i biter", brannfarlig: "en flamme", oksiderende: "en flamme over en ring", gass: "en gassflaske", etsende: "væske som drypper på en hånd og en metallbit", giftig: "en hodeskalle", helsefare: "et utropstegn", kronisk: "en person med en stjerne på brystet", miljofare: "et dødt tre og en død fisk" };
const mD = delene("faremerker", FID.map(k => `${k} # ${FARE[k][0]} # ${FARE[k][1]}`).join("\n"), { om: "plansjen", o: { alt: "Ni faremerker" }, jobb: "Hvilket merke advarer om dette?", hva: "Hva heter merket med spørsmålstegnet?", stem: "Hva advarer merket med spørsmålstegnet mot?", trykk: x => `Trykk på merket som betyr **${x}**.`, hint: "Tegningen inne i ruten forteller mye." });
const gjorK = kurvene(["Trygt og lurt", "Farlig"], `
0 # La stoffet stå i flasken det kom i # Da følger faremerket og bruksanvisningen med. # 1234
0 # Ha rengjøringsmidler høyt oppe eller låst inn # Da når ikke små barn dem. # 1234
0 # Lese etiketten før flasken brukes # Der står det hva som er farlig, og hva man skal gjøre. # 1234
0 # Spørre en voksen når du ikke kjenner merket # Voksne kan lese etiketten sammen med deg. # 123
0 # Bruke hansker når etiketten sier det # Hansker hindrer at stoffet kommer på huden. # 2345
0 # Levere malingsrester der de tar imot farlig avfall # Da havner de ikke i naturen. # 2345
0 # Lufte godt når etiketten sier det # Da puster man inn mindre av stoffet. # 345
0 # Skylle lenge med vann ved søl på huden # Vannet fører stoffet bort. Rop på en voksen samtidig. # 345
1 # Helle rengjøringsmiddel over i en brusflaske # Noen kan tro at det er brus og drikke det. # 1234
1 # La spraybokser ligge i sola # Boksen kan eksplodere når den blir varm. # 2345
1 # Lukte rett ned i flasken for å finne ut hva det er # Dampen kan skade nesa og lungene. # 1234
1 # Blande to rengjøringsmidler for å få det ekstra rent # Det kan bli giftig gass. # 2345
1 # Helle malingsrester i sluket # Stoffene kan havne i elver og fjorder. # 2345
1 # Bruke noe med flammemerke ved siden av levende lys # Det tar lett fyr. # 123
1 # Smake på et stoff du ikke kjenner # Noen stoffer er livsfarlige i små mengder. # 123
1 # Rive av etiketten fordi den er stygg # Da vet ingen hva som er i flasken. # 345
`, { sp: "Hva er trygt, og hva er farlig?", en: t => `${sit(t)}\n\nEr det trygt eller farlig?`, alle: (navn, k) => `Trykk på alt som er **${k ? "farlig" : "trygt og lurt"}**.`, hint: "Hva kan skje med deg, med andre eller med naturen?" });
const mQ = lesQ(`
12 # Hvorfor har noen flasker og bokser faremerker? # For å advare oss om noe som er farlig # For å vise hvem som lagde det|For at flasken skal se finere ut|For å vise at det er for gammelt # Merkene sier fra hva som er farlig, slik at vi kan bruke produktet trygt. # Hva gjør en varseltrekant?
12 # Hvilken form og farge har faremerkene? # Rød ramme som står på spissen # Grønn sirkel med hvit kant|Blå firkant med gult lyn|Gul trekant med svart kant ~ Slik ser varselskilt ut, for eksempel skiltet for glatt gulv. # Alle ni merkene er hvite firkanter som står på hjørnet, med rød ramme og svart tegning. # Se for deg ruter i en kortstokk.
12 # Du finner en flaske med hodeskalle på. Hva gjør du? # Lar den stå og sier fra til en voksen # Lukter på den for å kjenne etter ~ Dampen kan være farlig.|Skrur av korken og ser nedi|Heller det over i et glass # Hodeskallen betyr akutt giftig. Slike flasker skal du aldri røre. # Hva betyr hodeskallen? # m_giftig
12 # Denne flasken står på vaskerommet. Hva må du passe på? # Ikke få det på huden eller i øynene # Ikke la det bli for kaldt|Ikke bruke det når det er mørkt|Ikke ha det nær en magnet # Merket betyr etsende. Stoffet kan gi sår på huden og skade øynene for alltid. # Hva skjer med hånda på tegningen? # m_etsende
123 # Lillebroren din har drukket av en flaske med faremerke. Hva gjør du **først**? # Roper på en voksen med en gang # Venter for å se om han blir syk ~ Noen skader kommer sent. Det haster å få hjelp.|Prøver å få ham til å kaste opp ~ Det kan gjøre skaden verre.|Gjemmer flasken så ingen ser den ~ Hjelperne trenger å vite hva som var i den. # En voksen ringer Giftinformasjonen på 22 59 13 00. Er det livsfare, ringer dere 113. Ta vare på flasken. # Hvem kan hjelpe raskest?
23 # Hvilket nummer ringer dere hvis noen har fått i seg noe giftig, men er våken og puster vanlig? # Giftinformasjonen, 22 59 13 00 # Brannvesenet, 110 ~ De hjelper ved brann.|Politiet, 112 ~ De hjelper ved ulykker i trafikken, eller når noen truer andre.|Alarmtelefonen for barn, 116 111 ~ Den er for barn som har det vanskelig hjemme eller andre steder. # Giftinformasjonen svarer hele døgnet og sier hva dere skal gjøre. Er noen bevisstløse eller har pusteproblemer, ringer dere 113. # Navnet på tjenesten forteller hva den vet mye om.
23 # En sprayboks har disse to merkene. Hvor skal den **ikke** ligge? # I vinduskarmen i sola # I et skap uten varme|På en hylle i boden|I en skuff i gangen # Innholdet tar lett fyr, og boksen er under trykk. Blir den varm, kan den eksplodere. # Hva skjer med en gass som blir varm? # m_spray
23 # Hvorfor skal du aldri helle vaskemiddel over i en saftflaske? # Noen kan tro at det er saft # Vaskemiddelet blir til saft|Flasken blir for tung å bære|Vaskemiddelet slutter å virke etter en dag # Uten faremerke og riktig flaske vet ingen hva det er. Slik har mange barn blitt forgiftet. # Tenk på hvem som kan finne flasken.
34 # Hva er forskjellen på merket med **flamme** og merket med **flamme over en ring**? # Det ene brenner selv, det andre gir næring til brann # Det ene er for bål og det andre for stearinlys|Det ene er farlig, det andre er helt trygt ~ Begge er faremerker.|Det ene er for voksne og det andre for barn # Brannfarlige stoffer tar lett fyr. Oksiderende stoffer gir fra seg oksygen, så andre ting brenner kraftigere. # Ringen er bokstaven O, for oksygen. # m_oksiderende
34 # Hva er forskjellen på **akutt giftig** og **kronisk helsefare**? # Akutt skader med en gang, kronisk skader over tid # Akutt er for dyr, kronisk er for mennesker|Akutt kommer sakte, kronisk med en gang ~ Det er omvendt: Akutt betyr at det skjer raskt.|Det er to navn på samme fare # «Akutt» betyr at det skjer fort. «Kronisk» betyr at skaden kan vare, og den kommer ofte etter lang tids bruk. # Hva mener legen med et «akutt» problem?
34 # Hvorfor skal et middel med dette merket ikke helles i sluket? # Det kan skade livet i elver og fjorder # Det kan tette røret|Det kan lukte vondt på badet|Det kan farge vannet blått # Merket betyr miljøfare. Vannet fra sluket renner videre, og ikke alt blir renset bort. # Se på fisken og treet på merket. # m_miljofare
34 # Et middel har disse merkene. Hva passer best når en voksen skal bruke det? # Hansker på, og ikke noe i sluket etterpå # Bare hender, og resten i sluket etterpå ~ Det er etsende for huden og farlig for naturen.|Hansker på, og resten ut i hagen|Bare hender, men langt unna levende lys # Det første merket er etsende: Beskytt huden og øynene. Det andre er miljøfare: Rester leveres som farlig avfall. # Ta ett merke om gangen. # m_klor
45 # En boks har disse tre merkene. Hvor skal en tom boks med rester leveres? # Der de tar imot farlig avfall # I papiravfallet sammen med esker|I matavfallet, så det råtner bort|I naturen, langt fra husene # Restene er brannfarlige, farlige for helsa og skadelige for naturen. Gjenbruksstasjoner og mange butikker tar imot farlig avfall. # Hva sier merket med treet og fisken? # m_tynner
45 # To midler gjør komfyren like ren. Det ene har merket under. Det andre har ingen faremerker. Hva er klokest å velge? # Det uten faremerker # Det med merket, for det virker sikkert best ~ De gjør komfyren like ren.|Begge to, blandet i en bøtte ~ Å blande midler kan gi giftig gass.|Det spiller ingen rolle for noen # Når to ting gjør samme jobb, er det lurt å velge det som er minst farlig for deg og for naturen. # Trenger du et farlig middel når et ufarlig gjør jobben? # m_etsende
45 # En flaske mangler etikett. Bror sier: «Det er ikke noe faremerke på den, så den er trygg.» Hva er feil? # Merket kan ha falt av # Alle flasker uten etikett er giftige ~ Det vet vi ikke.|Faremerker finnes ikke lenger i Norge|Trygge flasker har grønne merker ~ Det finnes ingen grønne «trygg»-merker i dette systemet. # Uten etikett vet vi ikke hva som er i flasken. Da skal vi la den stå og spørre en voksen. # Hva kan ha skjedd med etiketten?
5 # En klasse finner fire produkter med faremerke: Tre er etsende, og to er brannfarlige. Ett av dem er altså begge deler. Hvor mange produkter er **bare** etsende? # To # Tre ~ Ett av de tre er også brannfarlig.|Ett|Fire # Tre er etsende, men ett av dem er også brannfarlig. 3 − 1 = 2 er bare etsende. # Tegn fire prikker, og sett ring rundt dem som er etsende.
5 # Hvorfor er merkene **tegninger** og ikke bare ord? # De kan forstås på alle språk # Tegninger er billigere å trykke enn ord|Voksne liker tegninger bedre enn ord|Det er ikke plass til ord på en flaske ~ På etiketten står det også mye tekst. # Den samme tegningen betyr det samme i mange land. Også små barn og folk som ikke leser språket, blir advart. # Tenk på en turist på ferie i Norge.
5 # Et stoff er merket med utropstegn. Hva vet du da? # Det kan irritere hud, øyne eller hals # Det er livsfarlig å røre det ~ Da ville det ha hatt hodeskallen.|Det er helt ufarlig for alle ~ Alle ni merkene advarer om noe.|Det kan eksplodere når som helst # Utropstegnet er en mildere advarsel enn hodeskallen og etsemerket, men du skal likevel være forsiktig. # Det finnes et eget merke for det som er livsfarlig. # m_helsefare
`), mP = lesP(`
12 # Hodeskallen betyr akutt giftig # Hodeskallen betyr at noe er for sjørøvere
12 # Faremerker står i en rød ramme # Faremerker står i en grønn ramme
12 # Flammen betyr brannfarlig # Flammen betyr at noe skal varmes før bruk
123 # Et produkt kan ha flere faremerker # Et produkt kan bare ha ett faremerke
123 # Ukjente stoffer skal du aldri smake på # Ukjente stoffer kan du smake litt på
234 # Giftinformasjonen har nummer 22 59 13 00 # Giftinformasjonen har nummer 110
234 # Spraybokser skal ikke bli varme # Spraybokser bør ligge varmt
345 # Etsende stoffer kan skade både hud og metall # Etsende stoffer kan bare skade metall
345 # Rester av farlige stoffer leveres som farlig avfall # Rester av farlige stoffer kan helles i vasken
45 # Kronisk helsefare er skade som kan vare lenge # Kronisk helsefare er kløe som går over på en time
45 # Å blande vaskemidler kan lage giftig gass # Å blande vaskemidler gjør dem alltid tryggere
`);
femte({
  id: "nf5-faremerker", kap: "Stoffer og partikler", navn: "Faremerker", ikon: "⚠️", om: "Ni merker som advarer, og hva du gjør når du ser dem.",
  forklar: () => [
    { t: "Se under vasken på kjøkkenet sammen med en voksen. På noen av flaskene er det en **hvit firkant med rød ramme**. Den står på spissen. Det er et **faremerke**, og det betyr: Pass på!", f: flere("etsende", "miljofare") },
    { t: "Det finnes ni faremerker. Trykk på dem, og les hva de advarer mot. Hvilke av dem har du sett hjemme?", f: F.bilde("faremerker", { utforsk: true }) },
    { t: "Tegningen gir et hint. **Flammen**: tar lett fyr. **Hånda med dråper**: etser hull i huden. **Hodeskallen**: livsfarlig gift. **Fisken og treet**: skader naturen.", f: flere("brannfarlig", "etsende", "giftig") },
    { t: "To merker ligner på hverandre. **Flamme** betyr at stoffet selv tar lett fyr. **Flamme over en ring** betyr at stoffet får **andre** ting til å brenne kraftigere. Ringen er en O, for oksygen.", f: flere("brannfarlig", "oksiderende") },
    { t: "Et annet par: **Utropstegnet** betyr at stoffet kan svi og irritere. **Personen med stjerne på brystet** betyr at stoffet kan gi sykdom som varer. **Kronisk** betyr nettopp at noe varer lenge.", f: flere("helsefare", "kronisk") },
    { t: "Slik er dere trygge: Les etiketten. La stoffet stå i sin egen flaske. **Bland aldri** to midler, for det kan bli giftig gass. Lever rester som farlig avfall. Kjenner du ikke merket? Spør en voksen." },
    { t: "Har noen fått i seg noe farlig? Rop på en voksen **med en gang**. Giftinformasjonen svarer hele døgnet på **22 59 13 00**. Er det livsfare, ringer dere **113**. Ta vare på flasken, så hjelperne vet hva det er." },
    { t: "Husk: **Rød ramme betyr pass på.** Tegningen forteller hva faren er. Mangler flasken etikett, vet du ikke om den er trygg. La den stå." }
  ],
  oppgave: blanding(["bvvqqpTGk", "bvqqqTSpGk", "vpqqqGJktf", "bpqqqtJkGf", "qqqqftkJbpv"], { ...MERK, q: spm(mQ, "Se på tegningen inne i merket."), t: sanne(mP, "Tenk på merkene ett for ett."), k: gjorK.s, T: mD.t, G: mD.g, S: mD.s, J: mD.j }),
  rask: raskAv(`
Hodeskalle # giftig
Flamme # brannfarlig
Dråper på en hånd # etsende
Død fisk og tre # miljøfare
Utropstegn # helsefare
Noe som sprenges # eksplosiv
Flaske # gass
Flamme over ring # oksiderende
`)
});

/* ---------- Celler ---------- */
FIG.c_dyr = () => F.bilde("dyrecelle", { alt: "En celle sett tett på" }); FIG.c_plante = () => F.bilde("plantecelle", { alt: "En celle sett tett på" }); FIG.c_blad = () => F.bilde("celler", { spor: "blad", alt: "Seks slags celler, og en av dem er merket" });
FIG.c_del = () => F.svg(330, 90, [[40, 1], [128, 2], [240, 4]].map(([x, n], i) => A.inn(Array.from({ length: n }, (_, k) => { const dx = n === 1 ? 0 : (k % 2 ? 15 : -15), dy = n < 4 ? 0 : (k < 2 ? -15 : 15); return `<circle cx="${x + dx}" cy="${45 + dy}" r="14" fill="#ffd9c2" stroke="#b5542c" stroke-width="2.4"/><circle cx="${x + dx}" cy="${45 + dy}" r="5" fill="#8a4fd6"/>`; }).join(""), .2 + i * .8)).join("") + [[64, 96], [164, 204]].map(([a, b], i) => A.vis(F.linje(a, 45, b, 45, { b: 3, pil: true }), .7 + i * .8)).join(""), { alt: "Én celle blir til to, og to blir til fire", maks: 460 });
const celD = delene("dyrecelle", `
membran # cellemembranen # Den tynne hinnen rundt cellen. Den slipper noe inn og ut og stenger annet ute
plasma # cytoplasma # Geleen som fyller cellen. Her ligger de andre delene
kjerne # cellekjernen # Her ligger DNA-et, oppskriften på alt cellen lager
mito # mitokondriet # Cellens kraftverk. Det henter energi ut av næringen
`, { o: { alt: "En dyrecelle" }, om: "dyrecellen" });
const celP = delene("plantecelle", `
vegg # celleveggen # Det stive skallet ytterst. Det holder cellen i form
membran # cellemembranen # Den tynne hinnen rett innenfor veggen. Den slipper noe inn og ut
vakuole # vakuolen # Et stort rom med vann. Det holder cellen spent, så planten ikke henger
kloro # grønnkornet # Fanger sollys og lager sukker. Det gjør bladene grønne
kjerne # cellekjernen # Her ligger DNA-et, oppskriften på alt cellen lager
mito # mitokondriet # Cellens kraftverk. Det henter energi ut av sukkeret # 345
`, { o: { alt: "En plantecelle" }, om: "plantecellen", trykk: x => `Trykk på **${x}** i plantecellen.` });
const celS = delene("celler", `
nerve # nervecellen # Lang og tynn med mange greiner. Den sender beskjeder raskt gjennom kroppen
muskel # muskelcellen # Avlang og full av tråder. Den kan trekke seg sammen
blod # de røde blodcellene # Flate, runde skiver. De frakter oksygen
tarm # tarmcellen # Har små totter på toppen. Den suger opp næring fra maten
blad # bladcellen # Full av grønne korn. Den fanger lys
rot # rothårcellen # Har et langt hår ut i jorda. Den suger opp vann
`, { o: { alt: "Seks slags celler" }, om: "cellene", jobb: "Hvilken celle er dette?", hva: "Hva heter cellen med spørsmålstegnet?", stem: "Hva stemmer om cellen med spørsmålstegnet?", hint: "Formen på cellen passer til jobben den gjør." });
const celV = delene("vev", `
celle # en celle # Den minste levende delen
vev # et vev # Mange like celler som gjør samme jobb
organ # et organ # Flere slags vev som sammen gjør en jobb, som hjertet
system # et organsystem # Flere organer som samarbeider, som hjertet og blodårene
organisme # en organisme # Et helt levende vesen
`, { o: { alt: "Fem bilder, fra det minste til det største" }, om: "rekken", hva: "Hva viser bildet med spørsmålstegnet?", stem: "Hva stemmer om bildet med spørsmålstegnet?", jobb: "Hvilket bilde passer til dette?" });
const celM = delene("mikroskop", `
okular # okularet # Linsen du ser gjennom
objektiv # objektivet # Linsen som er nærmest prøven
preparat # preparatet # Prøven du skal se på, i en dråpe vann på et glass
bord # objektbordet # Her ligger prøven, festet med klemmer
lampe # lampa # Sender lys opp gjennom prøven
skrue # grovskruen og finskruen # Gjør bildet skarpt
`, { o: { alt: "Et mikroskop" }, om: "mikroskopet" });
const celK = kurvene(["Planteceller, men ikke dyreceller", "Både plante- og dyreceller"], `
0 # Cellevegg # Dyreceller har bare en myk membran.
0 # Grønnkorn (kloroplaster) # Dyr lager ikke mat av sollys.
0 # Én stor vakuole full av vann # Dyreceller kan ha små blærer, men ikke ett så stort rom.
0 # Et stivt skall som holder formen # Det er celleveggen.
0 # Deler som lager sukker av sollys # Det er grønnkornene.
1 # Cellekjerne # Begge har DNA-et samlet i en kjerne.
1 # Cellemembran # Alle celler har en hinne rundt seg.
1 # Cytoplasma # Alle celler er fylt av en geléaktig masse.
1 # Mitokondrier # Både planter og dyr må hente energi ut av næringen. # 345
1 # DNA # Alt levende har en oppskrift i DNA. # 2345
1 # En hinne som slipper stoffer inn og ut # Det er cellemembranen.
`, { sp: "Hvor finner du disse delene?", en: t => `Hvor finner du dette?\n\n**${t}**`, alle: (navn, k) => k ? "Hvilke deler har **både** planteceller og dyreceller?" : "Hvilke deler har planteceller, men **ikke** dyreceller?", hint: "Tenk på hva en plante trenger som ikke et dyr trenger." });
const celE = kurvene(["Én celle", "Mange celler", "Ingen celler"], `
0 # En bakterie # Hele bakterien er én eneste celle.
0 # Et tøffeldyr # Det er et bittelite vesen av én celle som svømmer i vann. # 2345
0 # En amøbe # Den er én celle som kan endre form. # 2345
0 # En gjærcelle som får bollene til å heve # Gjær er en sopp der hver organisme er én celle. # 345
1 # En maur # Selv en liten maur har svært mange celler.
1 # En løvetann # Planten er bygd av svært mange planteceller.
1 # Et menneske # Et barn på ti år har rundt 17 000 milliarder celler.
1 # En meitemark # Marken er et dyr med mange slags celler.
1 # En fluesopp # Soppen er bygd av lange rekker med celler. # 2345
2 # En stein # Stein er ikke levende og har ingen celler.
2 # En spiker # Jern har partikler, men ikke celler.
2 # Vannet i en elv # Selve vannet har ingen celler, men det kan leve noe i det. # 2345
2 # Et saltkorn # Salt er ikke levende.
2 # En plastkopp # Plast har partikler, men ikke celler.
`, { sp: "Hvor mange celler har de?", en: t => `**${t}**\n\nHvor mange celler er det bygd av?`, alle: (navn, k) => ["Hvem består av **bare én** celle?", "Hvem er bygd av **mange** celler?", "Hva har **ingen** celler?"][k], hint: "Alt levende har celler. Er det levende, og er det så lite at du trenger mikroskop?", fler: 0 });
const CEL = {
  d: (n, r) => { const k = r.hel(2, n < 4 ? 4 : 6), st = n < 5 ? 1 : r.hel(2, 5); return { type: "tall", sp: `${st === 1 ? "Én celle deler seg til to. Så deler begge seg, og slik fortsetter det." : `${st} celler deler seg, og alle de nye deler seg også.`} Hvor mange celler er det når alle har delt seg **${["", "", "to", "tre", "fire", "fem", "seks"][k]}** ganger?`, fig: k === 3 && st === 1 ? FIG.c_del() : undefined, svar: st * 2 ** k, hint: "Antallet dobles hver gang.", losning: `${Array.from({ length: k + 1 }, (_, i) => st * 2 ** i).join(" → ")}\nDet er **${st * 2 ** k}** celler. Slik vokser vi: Vi får flere celler, ikke større.` }; },
  f: (n, r) => { const o = r.av([10, 10, 10, 5, 15]), b = r.av([4, 10, 20, 40]); return { type: "tall", sp: `Et mikroskop har et okular som forstørrer **${o}** ganger, og et objektiv som forstørrer **${b}** ganger. Hvor mange ganger forstørrer de til sammen?`, svar: o * b, enhet: "ganger", hint: "Gang de to tallene med hverandre.", losning: `Først gjør objektivet bildet ${b} ganger større. Så gjør okularet det bildet ${o} ganger større. ${o} · ${b} = **${o * b}** ganger.` }; },
  m: (n, r) => { const l = r.av([1, 2, 3, 4, 5, 10]), c = 50; return { type: "tall", sp: `Omtrent ${c} vanlige celler på rad blir 1 millimeter. Omtrent hvor mange celler må til for å fylle en strek på **${l} mm**?`, svar: l * c, enhet: "celler", hint: `Det er ${c} celler på hver millimeter.`, losning: `${l} · ${c} = **${l * c}** celler. Derfor trenger vi mikroskop for å se dem.` }; },
  r: rekkene(`
123 # Sorter fra det minste til det største. # Celle|Vev|Organ|Organsystem|Organisme # Begynn med den minste levende delen. # Like celler danner vev. Vev danner organer. Organer danner organsystemer, og alle sammen er en organisme.
234 # Sorter fra det minste til det største. # Muskelcelle i hjertet|Hjertemuskel|Hjerte|Blodomløp|Menneske # En celle er minst. Hva er størst? # Muskelcellene danner hjertemuskelen, som er en del av hjertet. Hjertet er en del av blodomløpet i et menneske.
2345 # Du skal se på løkceller i mikroskop. Hva gjør du? # Legge en tynn løkhinne på glasset|Dryppe på vann og legge på dekkglass|Feste glasset på objektbordet|Skru til bildet er skarpt|Tegne cellene du ser # Hva må være klart før du kan se noe? # Prøven må først være tynn og flat. Så legger du den på bordet og skrur til bildet blir skarpt. Da kan du tegne det du ser.
45 # Sorter fra det minste til det største. # Vannpartikkel|Bakterie|Dyrecelle|Maur|Mus # Partikler er mye mindre enn celler. # Selv en bakterie er bygd av et enormt antall partikler. En dyrecelle er større enn en bakterie, og en maur har svært mange celler.
`)
};
const celQ = lesQ(`
12 # Hva er alt levende bygd opp av? # Celler # Blod ~ Planter og sopp har ikke blod.|Muskler ~ Planter har ikke muskler.|Blader ~ Dyr har ikke blader. # Alt levende er bygd av celler: planter, dyr, sopp og bakterier. # Hva har en maur, en bjørk og du til felles?
12 # Hva trenger du for å se en celle? # Mikroskop # Kikkert ~ Kikkerten gjør ting som er langt borte, tydeligere.|Speil|Solbriller # De aller fleste celler er så små at rundt 50 av dem på rad blir 1 millimeter. # Hvilket redskap forstørrer bittesmå ting?
12 # Hva gjør **cellekjernen**? # Tar vare på oppskriften, DNA-et # Fanger sollys og lager sukker ~ Det gjør grønnkornene i planteceller.|Pumper blod rundt i cellen|Holder cellen stiv som en vegg ~ Det gjør celleveggen. # Kjernen er som et bibliotek med oppskrifter på alt cellen skal lage. # Den er som sjefens kontor.
123 # Hvilken farge har grønnkornene, og hva gjør de? # Grønne, og de fanger lys # Grønne, og de lagrer vann ~ Vannet er i vakuolen.|Røde, og de frakter oksygen ~ Det er røde blodceller.|Hvite, og de sluker bakterier ~ Det gjør hvite blodceller. # Grønnkornene, eller kloroplastene, inneholder et grønt stoff som fanger sollyset. Derfor er blader grønne. # Navnet sier halve svaret.
23 # Er dette en plantecelle eller en dyrecelle? Hvordan ser du det? # Plantecelle, den har en stiv cellevegg # Dyrecelle, den har en cellekjerne ~ Det har planteceller også.|Dyrecelle, den er rund og myk ytterst|Plantecelle, den har en cellekjerne ~ Den er en plantecelle, men kjerne har dyreceller også. # Den har cellevegg, grønnkorn og en stor vakuole. Det har ikke dyreceller. # Se på kanten og på de grønne delene. # c_plante
23 # Er dette en plantecelle eller en dyrecelle? Hvordan ser du det? # Dyrecelle, den mangler cellevegg og grønnkorn # Plantecelle, den har en stor cellekjerne ~ Kjerne har begge.|Plantecelle, den har en stiv cellevegg|Dyrecelle, den er den eneste med cellekjerne ~ Kjerne har planteceller også. # Den har bare en myk membran ytterst, og det er ingen grønne korn. # Hva mangler her som en plantecelle har? # c_dyr
23 # En elefant er mye større enn en mus. Hva er forskjellen på cellene deres? # Elefanten har mange flere celler # Elefanten har mye større celler ~ Cellene er omtrent like store.|Musa har ikke celler, bare elefanten|Musa har cellevegg, det har ikke elefanten # Store dyr har ikke større celler. De har flere av dem. # Hvordan blir et barn større?
23 # Hvordan vokser du? # Cellene deler seg, så du får flere av dem # Hver celle blåser seg opp ~ En celle kan bare bli litt større før den deler seg.|Nye celler kommer inn med maten ~ Maten gir byggeklosser og energi, men cellene lager kroppen selv.|Skjelettet strekker seg av seg selv # En celle deler seg i to, de to blir fire, og slik fortsetter det. # Hva skjer på denne tegningen? # c_del
34 # Et skrubbsår gror. Hva har skjedd? # Cellene ved såret har delt seg # Cellene ved såret har vokst seg kjempestore|Huden har strukket seg og limt seg sammen|Det har kommet celler utenfra, fra plasteret # Nye hudceller lages når celler deler seg. Slik blir hullet fylt. # Hvor kommer nye celler fra?
34 # Denne cellen er merket. Hva er den spesielt god til? # Å fange sollys # Å frakte oksygen ~ Det gjør de røde blodcellene.|Å trekke seg sammen ~ Det gjør muskelcellen.|Å sende beskjeder ~ Det gjør nervecellen. # Cellen er full av grønnkorn. Den kommer fra et blad. # Se etter noe grønt. # c_blad
34 # Hvorfor er nerveceller lange og tynne? # De skal sende beskjeder over lange avstander # De skal fylle mest mulig plass|De er blitt strukket når vi har vokst|De skal holde skjelettet sammen ~ Det gjør leddbånd. # Formen passer til jobben. En nervecelle kan gå helt fra ryggen og ned til foten. # Hva må til for at du skal kjenne en stein i skoen?
34 # Hvorfor blir en plante uten vann slapp? # Vakuolene mister vann, så cellene blir slappe # Celleveggene smelter når det er tørt|Cellekjernene flytter seg ned i røttene|Grønnkornene drikker opp cellene # Fulle vakuoler presser mot celleveggen, som luft i et sykkeldekk. Uten vann blir trykket borte. # Hvilken del av cellen er full av vann?
45 # En forsker finner en celle med kjerne og membran, men uten cellevegg og grønnkorn. Hvor kan den komme fra? # Fra et dyr # Fra et grønt blad ~ Da ville den ha hatt både cellevegg og grønnkorn.|Fra en rot ~ Rotceller har cellevegg.|Fra en stein ~ Steiner har ingen celler. # Alle planteceller har cellevegg. En celle uten vegg og grønnkorn passer med et dyr. # Hva har alle planteceller?
45 # En celle fra en gulrot, som vokser i mørk jord, har cellevegg, men ikke grønnkorn. Hvorfor? # Det er ikke lys der den vokser # Gulrot er ikke en plante|Dyr har spist opp grønnkornene|Gulrøtter er for gamle til å ha grønnkorn # Grønnkorn trengs bare der det er lys. Rota lagrer sukker som bladene har laget. # Hvor er gulrota mens den vokser?
45 # Hvorfor må store dyr ha blodomløp, mens en bakterie klarer seg uten? # Cellene langt inne får ellers ikke oksygen # Store dyr er mer levende|Bakterier trenger ikke næring|Blodet holder cellene på plass # En bakterie er én celle og får det den trenger rett gjennom membranen. I et stort dyr er de fleste cellene langt fra lufta og maten. # Hvordan får en celle midt inne i låret ditt oksygen?
5 # En elev ser på en vanndråpe fra en dam. Noe lite beveger seg, tar opp mat og deler seg i to. Hva er den beste slutningen? # Det er levende og kan være én celle # Det er en luftboble som beveger seg|Det er en vannpartikkel ~ Partikler er altfor små til å ses i et vanlig mikroskop.|Det er et sandkorn som går i stykker # Å bevege seg, ta opp mat og formere seg er tegn på liv. Mange slike små vesener er bare én celle. # Hva kjennetegner noe som lever?
5 # En elev sier: «Celler er for dyr. Planter har fibrer.» Hvordan kan du best vise at det er feil? # Se på en løkhinne i mikroskop # Veie en løk og en mus ~ Vekta sier ikke noe om hva de er bygd av.|Se nøye på en løk med bare øynene ~ Cellene er for små til det.|Vanne en løk og se om den vokser # I mikroskop ser du at løkhinnen er bygd av celler med vegger, som murstein. # Hvordan kan du se det som er for lite for øyet?
`), celPs = lesP(`
12 # Alt levende er bygd av celler # Bare dyr er bygd av celler
12 # De fleste celler er for små til å se med øyet # De fleste celler er store som erter
123 # Planteceller har en stiv cellevegg # Dyreceller har en stiv cellevegg
123 # Både planter og dyr har cellekjerner # Bare dyr har cellekjerner
234 # Store dyr har flere celler enn små dyr # Store dyr har større celler enn små dyr
234 # Vi vokser fordi cellene deler seg # Vi vokser fordi cellene blåser seg opp
345 # En bakterie er bare én celle # En bakterie er bygd av mange celler
345 # Celler har ulik form fordi de har ulike jobber # Alle celler i kroppen er helt like
45 # Mange like celler sammen kalles vev # Mange like celler sammen kalles en kjerne
45 # Også planteceller må hente energi ut av sukker # Planteceller trenger ikke energi i det hele tatt
`);
femte({
  id: "nf5-celler", kap: "Livet i naturen", navn: "Celler", ikon: "🔬", om: "De små byggesteinene i alt som lever.",
  forklar: () => [
    { t: "Hva har du, en maur og en løvetann til felles? Dere er bygd av de samme små byggesteinene: **celler**. En ti år gammel kropp har rundt **17 000 milliarder** av dem.", f: F.bilde("celler", { alt: "Seks slags celler fra dyr og planter" }) },
    { t: "Celler er bittesmå. Rundt 50 på rad blir 1 millimeter. Derfor trenger vi et **mikroskop**. Trykk på delene, og finn ut hvordan lyset går fra lampa, gjennom prøven og opp til øyet.", f: F.bilde("mikroskop", { utforsk: true }) },
    { t: "Slik er en **dyrecelle**. **Cellemembranen** er en tynn hinne rundt. Inni er **cytoplasma**, som en gelé. **Cellekjernen** gjemmer DNA-et, oppskriften på alt cellen lager. **Mitokondriene** er små kraftverk.", f: F.bilde("dyrecelle", { navn: ["membran", "plasma", "kjerne", "mito"] }) },
    { t: "En **plantecelle** har alt dette og tre ting til: en stiv **cellevegg**, **grønnkorn** (kloroplaster) som fanger sollys, og en stor **vakuole** full av vann. Trykk på delene!", f: F.bilde("plantecelle", { utforsk: true, navn: ["vegg", "kloro", "vakuole"] }) },
    { t: "Hvorfor den forskjellen? En plante kan ikke gå og hente mat. Den lager maten selv med grønnkornene. Den har heller ikke skjelett. Celleveggene og vannet i vakuolene holder den oppe." },
    { t: "Cellene i kroppen har ulike jobber, og **formen passer til jobben**. Nerveceller er lange og sender beskjeder. Røde blodceller er små og flate og frakter oksygen.", f: F.bilde("celler", { navn: ["nerve", "blod", "muskel", "tarm"] }) },
    { t: "Hvordan vokser du? Ikke ved at cellene blir kjempestore. En celle **deler seg i to**, de to blir fire, og så åtte. En elefant har altså ikke større celler enn en mus. Den har **flere**.", f: FIG.c_del() },
    { t: "Mange like celler danner et **vev**. Flere vev danner et **organ**, som hjertet. Organer som samarbeider, er et **organsystem**. Alt sammen er en **organisme**, for eksempel deg.", f: F.bilde("vev", { navn: true }) },
    { t: "Husk: **Alt levende har celler.** Både planteceller og dyreceller har membran og kjerne. Planteceller har også cellevegg, grønnkorn og stor vakuole. Det har ikke dyreceller." }
  ],
  oppgave: blanding(["abqqktecS", "abABqqktexrM", "qqkABXJtdfrWm", "qqqtXCWfdkVrM", "qqqqtCVdfrWk"], { a: celD.t, A: celD.g, b: celP.t, B: celP.g, C: celP.j, S: celS.t, x: celS.s, X: celS.g, J: celS.j, V: celV.g, W: celV.m, M: celM.t, k: celK.s, c: celK.v, e: celE.s, d: CEL.d, f: CEL.f, m: CEL.m, r: CEL.r, q: spm(celQ, "Alt levende er bygd av celler."), t: sanne(celPs, "Tenk på forskjellen mellom en plantecelle og en dyrecelle.") }),
  rask: raskAv(`
Hinnen rundt cellen # membran
Her ligger DNA-et # kjerne
Stivt i planteceller # cellevegg
Fanger sollys # grønnkorn
Stort rom med vann # vakuole
Forstørrer bittesmått # mikroskop
Cellens kraftverk # mitokondrie
Mange like celler # vev
Hjertet er et … # organ
Bare én celle # bakterie
`)
});

/* ---------- Virveldyr og virvelløse dyr ---------- */
// id på tegningen # navn # gruppe # grad # litt om dyret
const DYR = R(`
rev # Rev # pattedyr # 12345 # Reven har pels, og ungene dier.
elg # Elg # pattedyr # 12345 # Elgkua har pels og melk til kalven.
hare # Hare # pattedyr # 12345 # Haren har pels, og ungene dier.
ekorn # Ekorn # pattedyr # 12345 # Ekornet har pels, og ungene dier.
pinnsvin # Pinnsvin # pattedyr # 2345 # Piggene er stive hår. Ungene dier.
flaggermus # Flaggermus # pattedyr # 2345 # Flaggermusa flyr, men den har pels og ikke fjær. Ungene dier.
spekkhogger # Spekkhogger # pattedyr # 2345 # Hvaler puster med lunger, og kalven dier. De er ikke fisk.
sel # Sel # pattedyr # 2345 # Selen har pels, puster med lunger, og ungen dier.
nise # Nise # pattedyr # 345 # Nisa er en liten hval. Den puster med lunger, og kalven dier.
kjottmeis # Kjøttmeis # fugl # 12345 # Den har fjær og nebb og legger egg.
kongeorn # Kongeørn # fugl # 12345 # Den har fjær og nebb og legger egg.
stokkand # Stokkand # fugl # 12345 # Den har fjær og nebb og legger egg.
lunde # Lunde # fugl # 12345 # Den dykker i havet, men har fjær og nebb og legger egg.
pingvin # Pingvin # fugl # 2345 # Pingvinen kan ikke fly, men den har fjær og nebb og legger egg.
hubro # Hubro # fugl # 12345 # Den har fjær og nebb og legger egg.
laks # Laks # fisk # 12345 # Den puster med gjeller og har finner og skjell.
torsk # Torsk # fisk # 12345 # Den puster med gjeller og har finner og skjell.
abbor # Abbor # fisk # 12345 # Den puster med gjeller og har finner og skjell.
gjedde # Gjedde # fisk # 2345 # Den puster med gjeller og har finner og skjell.
hai # Hai # fisk # 2345 # Haien puster med gjeller. Den er en fisk, selv om den er stor.
hoggorm # Hoggorm # krypdyr # 12345 # Den har tørr hud med skjell og puster med lunger.
staalorm # Stålorm # krypdyr # 2345 # Den er en firfisle uten bein, med tørr hud og skjell.
firfisle # Firfisle # krypdyr # 12345 # Den har tørr hud med skjell og puster med lunger.
krokodille # Krokodille # krypdyr # 12345 # Den har tørr hud med skjell, og den legger egg på land.
skilpadde # Skilpadde # krypdyr # 2345 # Den har tørr hud med skjell og puster med lunger.
frosk # Frosk # amfibium # 12345 # Den har tynn, fuktig hud, og rumpetrollene lever i vann.
padde # Padde # amfibium # 12345 # Ungene er rumpetroll i vann. De voksne lever mest på land.
salamander # Salamander # amfibium # 2345 # Den ligner en firfisle, men har tynn, fuktig hud, og ungene lever i vann.
bie # Bie # insekt # 12345 # Den har seks bein og tre kroppsdeler.
maur # Maur # insekt # 12345 # Den har seks bein og tre kroppsdeler.
marihone # Marihøne # insekt # 12345 # Den har seks bein, og vingene ligger under dekkvingene.
sommerfugl # Sommerfugl # insekt # 12345 # Den har seks bein og fire vinger. Den er ikke en fugl.
flue # Flue # insekt # 12345 # Den har seks bein og tre kroppsdeler.
gresshoppe # Gresshoppe # insekt # 2345 # Den har seks bein, og de bakerste er lange hoppebein.
edderkopp # Edderkopp # edderkoppdyr # 12345 # Den har åtte bein og ingen antenner. Den er ikke et insekt.
flaatt # Flått # edderkoppdyr # 2345 # Den voksne flåtten har åtte bein, slik edderkoppen har.
krabbe # Krabbe # krepsdyr # 12345 # Den har ti bein og et hardt skall.
reke # Reke # krepsdyr # 12345 # Den har ti gangbein og to par antenner.
hummer # Hummer # krepsdyr # 2345 # Den har ti bein, og det første paret er klør.
skolopender # Skolopender # mangefoting # 345 # Den har mange kroppsledd med ett par bein på hvert.
snegle # Snegle # bløtdyr # 12345 # Den har myk kropp uten ledd og bein, og ofte et hus av kalk.
blaaskjell # Blåskjell # bløtdyr # 2345 # Den myke kroppen er gjemt mellom to skall.
blekksprut # Blekksprut # bløtdyr # 2345 # Den har myk kropp og lange armer med sugekopper.
meitemark # Meitemark # leddorm # 12345 # Den har en lang kropp av mange ringer og verken bein eller skjelett.
sjostjerne # Sjøstjerne # pigghud # 2345 # Den har armer rundt en midte og små pigger i huden.
kraakebolle # Kråkebolle # pigghud # 2345 # Den er rund med lange pigger.
brennmanet # Brennmanet # nesledyr # 2345 # Den har tråder som svir.
`).map(([id, navn, gr, g, h]) => ({ id, navn, gr, g, h, v: ["pattedyr", "fugl", "fisk", "krypdyr", "amfibium"].includes(gr) }));
const GRN = { pattedyr: "Pattedyr", fugl: "Fugler", fisk: "Fisker", krypdyr: "Krypdyr", amfibium: "Amfibier", insekt: "Insekter", edderkoppdyr: "Edderkoppdyr", krepsdyr: "Krepsdyr", mangefoting: "Mangefotinger", "bløtdyr": "Bløtdyr", leddorm: "Leddormer", pigghud: "Pigghuder", nesledyr: "Nesledyr" };
const VG = ["pattedyr", "fugl", "fisk", "krypdyr", "amfibium"], UG = ["insekt", "edderkoppdyr", "krepsdyr", "bløtdyr"], dyrf = (x, b = 84) => ({ f: F.dyr(x.id, { b, alt: x.navn }), t: x.navn }), dyrAv = (n, f) => DYR.filter(x => x.g.includes(n) && f(x));
FIG.g_fordel = () => F.soyler([["Virveldyr", 4, "oransje"], ["Virvelløse", 96, "bla"]], { over: true, enhet: "av 100 kjente dyrearter" });
FIG.g_tab = () => F.tabell([["Dyr", "Hud", "Puster med", "Ungene"], ["A", "fjær", "lunger", "egg med skall"], ["B", "tynn og fuktig", "lunger og hud", "egg i vann"], ["C", "tørr med skjell", "lunger", "egg på land"], ["D", "pels", "lunger", "dier"]]);
FIG.g_ukjent = () => F.tabell([["Kjennetegn", "Dyret"], ["Ryggrad", "nei"], ["Bein", "8"], ["Antenner", "nei"], ["Mat", "blod"]]);
for (const x of ["salamander", "flaggermus", "staalorm", "edderkopp", "spekkhogger"]) FIG["g_" + x] = () => F.dyr(x, { b: 200, alt: "Et dyr" });
const nv = l => stor1(og(l.map(x => x.navn.toLowerCase())));
const GR = {
  // Hvilken gruppe hører dyret til?
  g: (n, r) => { const v = r.sjanse(n < 3 ? .65 : .45), x = r.av(dyrAv(n, y => y.v === v && (v || UG.includes(y.gr)))), U = v ? VG : UG, s = GRN[x.gr], valg = r.trekk(U.filter(y => y !== x.gr), 3).map(y => GRN[y]); return { type: "valg", sp: `**${x.navn}**\n\nHvilken gruppe hører dyret til?`, fig: F.dyr(x.id, { b: 190, alt: x.navn }), svar: s, feil: valg, hint: v ? "Se på huden. Er det fjær, pels, tørre skjell eller fuktig hud?" : "Tell beina. Har kroppen skall, eller er den myk?", losning: `${x.navn} hører til **${s.toLowerCase()}**. ${x.h}` }; },
  // Sorter dyr i virveldyr og virvelløse
  v: (n, r) => { const k = n < 3 ? 4 : 6, a = r.hel(1, k - 1), l = [...r.trekk(dyrAv(n, x => x.v), a), ...r.trekk(dyrAv(n, x => !x.v), k - a)]; return { type: "sorter", sp: "Har dyret ryggrad eller ikke?", kurver: ["Virveldyr", "Virvelløse dyr"], ting: r.bland(l).map(x => [dyrf(x), x.v ? 0 : 1]), hint: "Pattedyr, fugler, fisker, krypdyr og amfibier har ryggrad. Ingen andre har det.", losning: `**Virveldyr:** ${og(l.filter(x => x.v).map(x => x.navn.toLowerCase()))}.\n**Virvelløse:** ${og(l.filter(x => !x.v).map(x => x.navn.toLowerCase()))}.\n${r.trekk(l, 2).map(x => `${x.navn}: ${x.h}`).join("\n")}` }; },
  // Sorter i grupper
  s: (n, r) => { const v = n < 2 || r.sjanse(n < 3 ? .8 : .5), br = r.trekk(v ? VG : UG, n < 2 ? 2 : 3), l = br.flatMap(b => r.trekk(dyrAv(n, x => x.gr === b), n < 3 ? 2 : r.hel(1, 2))); return { type: "sorter", sp: "Hvilken gruppe hører hvert dyr til?", kurver: br.map(b => GRN[b]), ting: r.bland(l).map(x => [dyrf(x), br.indexOf(x.gr)]), hint: v ? "Tenk på hud, unger og hvordan dyret puster." : "Insekter har seks bein, edderkoppdyr åtte og krepsdyr ofte ti. Bløtdyr har myk kropp.", losning: l.map(x => `**${x.navn}:** ${x.h}`).join("\n") }; },
  // Velg alle i en gruppe
  f: (n, r) => { const b = r.av(n < 3 ? VG : [...VG, "insekt", "krepsdyr", "bløtdyr"]), ja = r.trekk(dyrAv(n, x => x.gr === b), r.hel(2, 3)), nei = r.trekk(dyrAv(n, x => x.gr !== b && x.v === VG.includes(b)), n < 3 ? 2 : 3); return { type: "flervalg", sp: `Trykk på alle som er **${GRN[b].toLowerCase()}**.`, riktige: ja.map(x => dyrf(x)), feil: nei.map(x => dyrf(x)), hint: { pattedyr: "Se etter pels og unger som dier. Noen pattedyr lever i vann.", fugl: "Se etter fjær og nebb.", fisk: "Se etter gjeller og finner. Pass på dem som puster med lunger!", krypdyr: "Se etter tørr hud med skjell.", amfibium: "Se etter tynn, fuktig hud.", insekt: "Tell beina. Det skal være seks.", krepsdyr: "Se etter hardt skall og to par antenner.", "bløtdyr": "Se etter myk kropp, ofte med skall." }[b], losning: `${nv(ja)} er ${GRN[b].toLowerCase()}.\n` + nei.map(x => `${x.navn} er ikke med, for den hører til ${GRN[x.gr].toLowerCase()}. ${x.h}`).join("\n") }; },
  // Tell bein
  b: (n, r) => { const B = [["maur", "maur", 6], ["bier", "bie", 6], ["marihøner", "marihøne", 6], ["edderkopper", "edderkopp", 8], ["flått", "flått", 8], ["krabber", "krabbe", 10], ["snegler", "snegle", 0], ["meitemark", "meitemark", 0], ["kjøttmeiser", "kjøttmeis", 2], ["ekorn", "ekorn", 4]], l = r.trekk(B, n < 4 ? 2 : 3).map(x => [...x, r.hel(1, n < 4 ? 3 : 5)]); const sum = l.reduce((a, x) => a + x[2] * x[3], 0); return { type: "tall", sp: `På tur i skogen og fjæra finner klassen ${og(l.map(x => `**${x[3]} ${x[3] === 1 ? x[1] : x[0]}**`))}. Hvor mange bein har de til sammen?`, svar: sum, enhet: "bein", hint: "Insekter har 6 bein, edderkoppdyr 8 og krabber 10. Noen dyr har ingen.", losning: l.map(x => `${stor1(x[1])}: ${x[2]} bein · ${x[3]} = ${x[2] * x[3]}`).join("\n") + `\nTil sammen: **${sum}** bein.` }; },
  // Hvem passer ikke inn?
  u: (n, r) => { const b = r.av([...VG, "insekt", "krepsdyr", "bløtdyr"]), l = dyrAv(n, x => x.gr === b); if (l.length < 3) return GR.g(n, r); const a = r.trekk(l, 3), x = r.av(dyrAv(n, y => y.gr !== b && (n < 4 || y.v === VG.includes(b)))); return { type: "valg", sp: "Tre av dyrene er i samme gruppe. Hvem hører **ikke** til der?", svar: dyrf(x, 96), feil: a.map(y => dyrf(y, 96)), hint: "Finn noe som tre av dem har felles: hud, bein, skall eller måten de puster på.", losning: `${nv(a)} er ${GRN[b].toLowerCase()}. ${x.navn} hører til ${GRN[x.gr].toLowerCase()}. ${x.h}` }; }
};
const GN = { hva: "Hva heter gruppen med spørsmålstegnet?", stem: "Hva stemmer om gruppen med spørsmålstegnet?" };
const vD = delene("virveldyr", `
fisk # fisker # Puster med gjeller og har finner
amfibium # amfibier # Tynn, fuktig hud, og ungene lever i vann
krypdyr # krypdyr # Tørr hud med skjell, og de puster med lunger
fugl # fugler # Fjær, nebb og egg med hardt skall
pattedyr # pattedyr # Hår eller pels, og ungene dier
`, { o: { alt: "Fem slags virveldyr" }, om: "tegningen", jobb: "Hvem har disse kjennetegnene?", trykk: x => `Trykk på dyret som hører til **${x}**.`, ...GN });
const lD = delene("leddyr", `
insekt # insekter # Seks bein og tre kroppsdeler
edderkoppdyr # edderkoppdyr # Åtte bein og ingen antenner
krepsdyr # krepsdyr # Hardt skall, to par antenner og ofte ti bein
mangefoting # mangefotinger # Lang kropp med bein på nesten hvert ledd
`, { o: { alt: "Fire slags leddyr" }, om: "tegningen", jobb: "Hvem har disse kjennetegnene?", trykk: x => `Trykk på dyret som hører til **${x}**.`, ...GN });
const iD = delene("insekt", `
hode # hodet # Her sitter øynene, antennene og munnen
bryst # brystet # Midterste del. Her sitter alle beina og vingene
bakkropp # bakkroppen # Bakerste del, med tarm og hjerte
antenne # antennen # Insektet lukter og føler med den
bein # et bein # Insektet har seks av dem
forvinge # forvingen # Det fremste vingeparet
`, { o: { alt: "Et insekt" }, om: "insektet" });
const gQ = lesQ(`
12 # Hva har alle virveldyr som virvelløse dyr ikke har? # Ryggrad # Øyne ~ Fluer har også øyne, og de er virvelløse.|Bein ~ Maur har bein, men ingen ryggrad. Slanger har ryggrad, men ingen bein.|Blod # Ryggraden er bygd av små knokler som heter virvler. Derfor heter det virveldyr. # Kjenn deg på ryggen, midt på.
12 # Hvilke fem grupper er virveldyrene delt i? # Pattedyr, fugler, fisker, krypdyr og amfibier # Pattedyr, fugler, fisker, insekter og ormer ~ Insekter og ormer har ingen ryggrad.|Fugler, fisker, edderkopper, krypdyr og snegler ~ Edderkopper og snegler har ingen ryggrad.|Ville dyr, husdyr, fugler, fisker og kryp # Alle fem gruppene har ryggrad. Resten av dyrene er virvelløse. # Hvilken liste har bare dyr med ryggrad?
12 # Hva kjennetegner et pattedyr? # Hår eller pels, og unger som dier # Fjær, nebb og egg med skall ~ Det er en fugl.|Gjeller, finner og skjell ~ Det er en fisk.|Seks bein og tre kroppsdeler ~ Det er et insekt. # «Patte» er et gammelt ord for å die. Alle pattedyr får melk av moren sin. # Se på navnet. Hva betyr «patte»?
12 # Hvor mange bein har et insekt? # 6 # 8 ~ Det har edderkoppen.|10 ~ Det har krabben.|4 ~ Det har mange pattedyr. # Alle insekter har seks bein, og alle sitter på brystet. # Tell beina på en maur.
123 # Hvorfor er **ikke** edderkoppen et insekt? # Den har åtte bein og to kroppsdeler # Den kan lage nett av silke ~ Larvene til noen insekter spinner også silke.|Den kan være giftig ~ Veps har også gift.|Den er mye større enn insekter # Insekter har seks bein, tre kroppsdeler og antenner. Edderkoppen har åtte bein, to kroppsdeler og ingen antenner. # Tell beina. # g_edderkopp
23 # Hvorfor er spekkhoggeren et pattedyr og ikke en fisk? # Den puster med lunger, og kalven dier # Den er større enn alle fisker|Den lever i vann og har finner ~ Det passer på fisker også.|Den har bare små gjeller ~ Hvaler har ingen gjeller. # Hvalen må opp til overflaten for å puste, og kalven får melk. Da er den et pattedyr. # Hvorfor må hvalen opp til overflaten? # g_spekkhogger
23 # Hva er flaggermusa? # Et pattedyr som kan fly # En fugl med pels ~ Fugler har fjær.|Et insekt med store vinger ~ Den har ryggrad og fire lemmer.|Et krypdyr med vinger # Den har pels, og ungene dier. Vingene er hud mellom lange fingre. # Har den fjær eller pels? # g_flaggermus
23 # Hvilken gruppe hører salamanderen til? # Amfibier # Krypdyr ~ Den ligner en firfisle, men huden er tynn og fuktig, ikke tørr med skjell.|Fisker ~ Ungene har gjeller, men de voksne puster med lunger og hud.|Pattedyr # Den har tynn, fuktig hud, og ungene lever i vann. Da er den et amfibium, som frosken. # Er huden tørr eller fuktig? # g_salamander
34 # Søylene viser hvor mange av 100 kjente dyrearter som er virveldyr og virvelløse. Hva forteller de? # Nesten alle dyrearter mangler ryggrad # Nesten alle dyrearter har ryggrad ~ Bare 4 av 100 har det.|Det er like mange av hvert slag|Virvelløse dyr er mye større enn virveldyr ~ Søylene viser antall arter, ikke størrelse. # 96 av 100 kjente dyrearter er virvelløse. De fleste er små, som insekter, så vi legger ikke merke til dem. # Hvilken søyle er høyest? # g_fordel
34 # Stålormen har ingen bein. Forskere sier likevel at den er en firfisle og ikke en slange. Hvordan kan de vite det? # De ser på flere kjennetegn enn beina # De har spurt en som eier slange|Slanger er aldri så blanke|Alle dyr uten bein er firfisler ~ Meitemarken har heller ingen bein. # Stålormen kan blunke og miste halen, slik firfisler kan. Slanger kan ingen av delene. Ett kjennetegn er sjelden nok. # Holder det å se på én ting? # g_staalorm
34 # Hvilket dyr i tabellen er et **amfibium**? # B # A ~ Fjær har bare fugler.|C ~ Tørr hud med skjell har krypdyr.|D ~ Pels og unger som dier, har pattedyr. # Amfibier har tynn, fuktig hud og legger egg i vann. Det passer på B. # Tenk på frosken. # g_tab
34 # Hvilket dyr i tabellen er et **krypdyr**? # C # A ~ Fjær har bare fugler.|B ~ Tynn og fuktig hud har amfibier.|D ~ Pels og unger som dier, har pattedyr. # Krypdyr har tørr hud med skjell og legger egg på land. Det passer på C. # Tenk på firfisla. # g_tab
34 # Meitemarken er lang og tynn og uten bein, akkurat som hoggormen. Hvorfor er de i helt ulike grupper? # Hoggormen har skjelett, det har ikke marken # Hoggormen er mye lengre enn marken ~ Størrelsen avgjør ikke gruppen.|Marken lever i jord og hoggormen i gress|Marken er rosa, og hoggormen er brun # Forskere ser på hvordan kroppen er bygd, ikke på hvor lang den er. Hoggormen har ryggrad og mange ribbein. # Hva finnes inni hoggormen?
45 # Du finner et dyr og fyller ut tabellen. Hvilket dyr kan det være? # En flått # En maur ~ Den har seks bein og antenner.|En krabbe ~ Den har ti bein og antenner.|En frosk ~ Den har ryggrad. # Åtte bein og ingen antenner passer på edderkoppdyr. Flåtten er et av dem, og den lever av blod. # Hvem har åtte bein? # g_ukjent
45 # Hvorfor deler vi dyrene inn etter kroppsbygning og ikke etter hvor de bor? # Slektninger ligner hverandre i kroppen # Ingen vet hvor dyrene bor|Alle dyr på samme sted er i slekt ~ Sel og torsk bor i havet, men er ikke nære slektninger.|Dyr bytter kropp når de flytter # Dyr som er i slekt, har arvet den samme grunnformen. Hai og hval bor begge i havet, men hvalen er nærmere i slekt med deg. # Sammenlign en hai og en hval.
45 # Insekter har skjelettet **utenpå** kroppen, som en rustning. Hva må de gjøre når de vokser? # Skifte skall flere ganger # Strekke skallet til det passer ~ Skallet er hardt og kan ikke strekkes stort.|Slutte å spise til skallet løsner|Gro et nytt skjelett inni kroppen # Når skallet blir for trangt, sprekker det, og et nytt og større har vokst fram under. Krabber gjør det samme. # Hva gjør du når skoene blir for små?
5 # En elev lager denne regelen: «Dyr som flyr, er fugler.» Hvilke dyr viser at regelen er dårlig? # Humle og flaggermus # Kråke og måke ~ De er fugler, og de passer med regelen.|Kongeørn og hubro ~ De er fugler, og de passer med regelen.|Gjedde og torsk ~ De flyr ikke, så de sier ikke noe om regelen. # Humla er et insekt og flaggermusa et pattedyr. Begge flyr. Pingvinen er dessuten en fugl som ikke flyr. # Finn dyr som flyr uten å være fugler.
5 # Du har lov til å stille **ett** spørsmål for å finne ut om et dyr er et insekt eller et edderkoppdyr. Hvilket er best? # Hvor mange bein har det? # Hvor stort er det? ~ Begge gruppene har små og store dyr.|Er det farlig for oss? ~ Det finnes både farlige og ufarlige i begge gruppene.|Hvilken farge har det? ~ Begge gruppene har mange farger. # Seks bein betyr insekt, åtte bein betyr edderkoppdyr. Et godt spørsmål skiller gruppene sikkert. # Hva er alltid forskjellig på de to?
`), gP = lesP(`
12 # Virveldyr har ryggrad # Virveldyr har skall utenpå kroppen
12 # Fugler har fjær # Fugler har pels
12 # Insekter har seks bein # Insekter har åtte bein
123 # Hvaler er pattedyr # Hvaler er fisker
123 # Pingvinen er en fugl # Pingvinen er et pattedyr
234 # Frosken har tynn, fuktig hud # Frosken har tørr hud med skjell
234 # Krabber og reker er krepsdyr # Krabber og reker er fisker
345 # De fleste dyrearter er virvelløse # De fleste dyrearter er virveldyr
345 # Slanger har ryggrad # Slanger har ikke skjelett
45 # Insekter er også dyr # Insekter er ikke dyr
45 # Insekter, edderkoppdyr og krepsdyr er leddyr # Bare insekter er leddyr
`);
femte({
  id: "nf5-grupper", kap: "Livet i naturen", navn: "Virveldyr og virvelløse", ikon: "🦊", om: "Hvordan vi ordner alle dyrene i grupper.",
  forklar: () => [
    { t: "Kjenn midt på ryggen din. De små knottene er **virvler**. Til sammen lager de **ryggraden**. Dyr med ryggrad heter **virveldyr**. Dyr uten ryggrad heter **virvelløse dyr**.", f: F.bilde("virveldyr", { navn: ["ryggrad"], alt: "Virveldyr med ryggrad" }) },
    { t: "Virveldyrene er delt i **fem** grupper. Trykk på dem, og finn ut hva som er spesielt med hver.", f: F.bilde("virveldyr", { utforsk: true, navn: ["fisk", "amfibium", "krypdyr", "fugl", "pattedyr"] }) },
    { t: "To grupper blandes ofte. **Krypdyr**, som firfisla, har tørr hud med skjell. **Amfibier**, som salamanderen, har tynn og fuktig hud, og ungene lever i vann. De ligner, men er ikke i samme gruppe.", f: kol(F.dyr("firfisle", { b: 150 }), F.dyr("salamander", { b: 150 })) },
    { t: "Ikke la deg lure av utseendet! **Hvalen** lever i havet, men puster med lunger, og kalven dier. Den er et pattedyr. **Flaggermusa** flyr, men har pels. Også den er et pattedyr.", f: kol(F.dyr("spekkhogger", { b: 170 }), F.dyr("flaggermus", { b: 150 })) },
    { t: "Av 100 kjente dyrearter er rundt **96 virvelløse**. Snegler og blåskjell er **bløtdyr**, meitemarken er en **leddorm**, og sjøstjerna er en **pigghud**.", f: FIG.g_fordel() },
    { t: "Den største gruppen er **leddyrene**. De har skjelettet utenpå, som en rustning, og bein med ledd. Tell beina: insekter **6**, edderkoppdyr **8**, krabber **10**. Trykk på dem!", f: F.bilde("leddyr", { utforsk: true, navn: true }) },
    { t: "Et insekt har alltid tre deler: **hode**, **bryst** og **bakkropp**. Alle beina sitter på brystet. Derfor er ikke edderkoppen et insekt.", f: F.bilde("insekt", { navn: ["hode", "bryst", "bakkropp", "bein", "antenne"] }) },
    { t: "Husk: Se på **hvordan kroppen er bygd**, ikke på hvor dyret bor eller hvor stort det er. Ryggrad? Fjær, pels, skjell eller fuktig hud? Hvor mange bein?" }
  ],
  oppgave: blanding(["ggvvsqqtaA", "gvsfqqtuAl", "gsfuqqtblAi", "sfubqqqtLi", "sfubqqqqt"], { ...GR, a: vD.t, A: vD.g, l: lD.t, L: lD.j, i: iD.g, q: spm(gQ, "Se på hvordan kroppen er bygd."), t: sanne(gP, "Tenk på kjennetegnene til hver gruppe.") }),
  rask: raskAv(`
Frosk # amfibium
Hoggorm # krypdyr
Pingvin # fugl
Spekkhogger # pattedyr
Laks # fisk
Maur # insekt
Edderkopp # edderkoppdyr
Krabbe # krepsdyr
Snegle # bløtdyr
Flaggermus # pattedyr
Skilpadde # krypdyr
Sommerfugl # insekt
Torsk # fisk
Padde # amfibium
`)
});
}
