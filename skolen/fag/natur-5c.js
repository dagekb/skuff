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

/* ---------- Magneter ---------- */
const maD = delene("magnet", `
nord # nordpolen # Den røde enden, merket med N
sor # sørpolen # Den blå enden, merket med S
linjer # feltlinjene # Viser hvordan magnetfeltet går rundt magneten # 2345
sterk # stedet der magneten er sterkest # Her ligger linjene tettest, helt ute ved polen # 2345
kompass # kompassnåla # En liten magnet som snur seg etter feltet
`, { o: { alt: "En stavmagnet med linjer rundt og tre små kompass" }, om: "magneten", jobb: "Hva er dette?", hva: "Hva er merket med spørsmålstegnet?", stem: "Hva stemmer om det som er merket med spørsmålstegnet?", hint: "N står for nord og S for sør. Linjene er tettest der magneten er sterkest." });
const MTING = R(`
spiker # Spiker av stål # 1 # Stål er mest jern, og jern blir trukket på av magneter.
binders # Binders av stål # 1 # Stål er mest jern, og jern blir trukket på av magneter.
nokkel # Nøkkel av messing # 0 # Messing er kobber og sink. Det er metall, men blir ikke trukket på.
kobbertrad # Kobbertråd # 0 # Kobber er et metall, men blir ikke trukket på av magneter.
trepinne # Trepinne # 0 # Tre blir ikke trukket på av magneter.
korkpropp # Kork # 0 # Kork blir ikke trukket på av magneter.
glasskule # Glasskule # 0 # Glass blir ikke trukket på av magneter.
stein # Vanlig gråstein # 0 # De fleste steiner blir ikke trukket på av magneter.
viskelaer # Viskelær # 0 # Gummi og plast blir ikke trukket på av magneter.
badeand # Badeand av plast # 0 # Plast blir ikke trukket på av magneter.
`).map(([id, navn, m, h]) => ({ id, navn, m: +m, h })), tf = (x, b = 84) => ({ f: F.ting(x.id, { b, alt: x.navn }), t: x.navn });
const stav = (x, y, v, a = "") => { const f = { N: "#e0412f", S: "#2f6fd0" }, d = v === "N" ? ["N", "S"] : ["S", "N"]; return d.map((p, i) => `<rect x="${x + i * 52}" y="${y}" width="52" height="38" fill="${a && a === String(i) ? "#8a94a6" : f[p]}" stroke="#1d2434" stroke-width="2"/><text x="${x + i * 52 + 26}" y="${y + 27}" font-size="22" font-weight="800" fill="#fff" text-anchor="middle">${a && a === String(i) ? "?" : p}</text>`).join(""); };
// To stavmagneter ved siden av hverandre: v og h er polen helt til venstre på hver av dem
const toStaver = (v, h, { skjul = "", pil = "" } = {}) => F.svg(330, 92, stav(20, 14, v) + stav(206, 14, h, skjul) + (pil ? `<g stroke="#1f9d55" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">` + (pil === "inn" ? `<path d="M52 72H98M88 64L98 72L88 80M278 72H232M242 64L232 72L242 80"/>` : `<path d="M98 72H52M62 64L52 72L62 80M232 72H278M268 64L278 72L268 80"/>`) + "</g>" : ""));
const mot = p => p === "N" ? "S" : "N", polN = p => p === "N" ? "nordpol" : "sørpol";
FIG.m_ark = () => F.graf({ x: [0, 40], y: [0, 14], steg: 10, stegY: 2, xnavn: "ark papir", ynavn: "binders", h: 240, linje: [[0, 12], [10, 9], [20, 6], [30, 4], [40, 3]].slice(1).map(([x, y], i, l) => ({ x1: i ? l[i - 1][0] : 0, y1: i ? l[i - 1][1] : 12, x2: x, y2: y, farge: "rod", b: 3.5 })), punkt: [[0, 12], [10, 9], [20, 6], [30, 4], [40, 3]].map(([x, y]) => ({ x, y, farge: "rod" })) });
FIG.m_tre = () => F.soyler([["Magnet A", 14, "rod"], ["Magnet B", 5, "bla"], ["Magnet C", 9, "gronn"]], { over: true, enhet: "binders som ble løftet" });
FIG.m_sted = () => F.tabell([["Sted på magneten", "Binders"], ["Nordpolen", "11"], ["Midten", "1"], ["Sørpolen", "11"]]);
tenkt("m_ark", "m_tre", "m_sted");
FIG.m_like = () => toStaver("S", "N"); FIG.m_komp = () => F.bilde("kompass", { alt: "Jorda med magnetfelt og et kompass" });
const MA = {
  p: (n, r) => { const v = r.av(["N", "S"]), h = r.av(["N", "S"]), a = mot(v), trekk = a !== h, sv = ["De trekker på hverandre", "De skyver hverandre bort", "Ingenting skjer"]; return { type: "valg", sp: "Hva skjer når disse to magnetene kommer nær hverandre?", fig: toStaver(v, h), valg: sv, svar: trekk ? sv[0] : sv[1], hint: "Se bare på de to endene som peker mot hverandre i midten.", losning: { t: `I midten møtes en ${polN(a)} og en ${polN(h)}. ${trekk ? "**Ulike** poler trekker på hverandre." : "**Like** poler skyver hverandre bort."}`, f: toStaver(v, h, { pil: trekk ? "inn" : "ut" }) } }; },
  u: (n, r) => { const v = r.av(["N", "S"]), h = r.av(["N", "S"]), a = mot(v), trekk = a !== h; return { type: "valg", sp: `Magnetene ${trekk ? "**trekker på** hverandre" : "**skyver** hverandre bort"}. Hvilken pol er skjult bak spørsmålstegnet?`, fig: toStaver(v, h, { skjul: "0", pil: trekk ? "inn" : "ut" }).replace(new RegExp(`(<rect x="258"[^>]*fill=")[^"]*`), "$1#8a94a6").replace(/(<text x="284"[^>]*>)[NS]/, "$1 "), valg: ["Nordpol (N)", "Sørpol (S)"], svar: h === "N" ? "Nordpol (N)" : "Sørpol (S)", hint: `Den andre enden i midten er en ${polN(a)}.`, losning: `I midten står en ${polN(a)}. Magnetene ${trekk ? "trekker på" : "skyver"} hverandre${trekk ? "" : " bort"}, så polene må være **${trekk ? "ulike" : "like"}**. Den skjulte er en **${polN(h)}**.` }; },
  f: (n, r) => { const ja = MTING.filter(x => x.m), nei = r.trekk(MTING.filter(x => !x.m && (n < 3 || true)), n < 3 ? 3 : 4), metall = MTING.filter(x => ["nokkel", "kobbertrad"].includes(x.id)); const l = n > 2 ? [...metall, ...nei.filter(x => !metall.includes(x)).slice(0, 2)] : nei, om = n > 2 && r.sjanse(.4); return om ? { type: "flervalg", sp: "Trykk på alt som er av **metall**, men som magneten **ikke** trekker på.", riktige: metall.map(x => tf(x)), feil: [...ja, ...r.trekk(MTING.filter(x => !x.m && !metall.includes(x)), 2)].map(x => tf(x)), hint: "Jern og stål blir trukket på. Hvilke andre metaller ser du?", losning: "Messing og kobber er metaller, men magneter trekker ikke på dem. Spikeren og bindersen er av stål, og stål er mest jern." } : { type: "flervalg", sp: "Trykk på alt magneten **trekker på**.", riktige: ja.map(x => tf(x)), feil: l.map(x => tf(x)), hint: "Magneter trekker på jern og stål, men ikke på alle metaller.", losning: [...ja, ...l].map(x => `**${x.navn}:** ${x.h}`).join("\n") }; },
  s: (n, r) => { const v = r.av([
    ["Prøv tingene, og finn **én** som magneten trekker på.", { magnetisk: [1, 1] }, "spiker", ["ting"], "Spikeren og bindersen er av stål. Stål er mest jern, og jern blir trukket på av magneter.", "magnet"],
    ["Finn en ting som **leder strøm**, men som magneten **ikke** trekker på.", { leder: [1, 1], magnetisk: [0, 0] }, "kobbertrad", ["test", "ting"], "Kobbertråden, messingnøkkelen og blyantstiften leder strøm uten å være magnetiske. Alle metaller leder strøm, men bare noen få er magnetiske.", "magnet"],
    ["Finn en ting som verken er magnetisk eller leder strøm, og som **synker** i vann.", { leder: [0, 0], magnetisk: [0, 0], flyter: [0, 0] }, "glasskule", ["test", "ting"], "Glasskula, steinen og viskelæret synker, er ikke magnetiske og leder ikke strøm.", "vann"]
  ].slice(0, n < 3 ? 1 : 3)); return { type: "sim", sp: v[0], sim: "materialtest", start: { test: v[5], ting: r.av(["korkpropp", "badeand", "trepinne"]) }, vis: v[3], maal: v[1], riktige: { ting: v[2] }, hint: "Bytt ting, og les hva som skjer. Du kan prøve så mange du vil.", losning: v[4] }; },
  a: (n, r) => { const a = r.hel(3, 9), k = r.hel(3, 8), b = r.hel(2, 6); return r.sjanse(.5) ? { type: "tall", sp: `En magnet løfter **${a * k} binders**. Hver gang du legger **ett tykt ark** mellom, løfter den **${a}** færre. Hvor mange ark må til før den ikke løfter noen?`, svar: k, enhet: "ark", hint: `Hvor mange ganger kan du trekke ${a} fra ${a * k}?`, losning: `${a * k} : ${a} = **${k} ark**. Kraften blir svakere når avstanden øker.` } : { type: "tall", sp: `Tre forsøk med samme magnet ga **${a + 4}**, **${a + 4 + b}** og **${a + 4 - b}** binders. Hva er **gjennomsnittet**?`, svar: a + 4, enhet: "binders", hint: "Legg sammen de tre tallene, og del på 3.", losning: `${a + 4} + ${a + 4 + b} + ${a + 4 - b} = ${3 * (a + 4)}\n${3 * (a + 4)} : 3 = **${a + 4} binders**. Flere forsøk gjør resultatet sikrere.` }; },
  t: (n, r) => { const [t, h, l] = r.av([["To nordpoler [skyver|trekker på] hverandre. En nordpol og en sørpol [trekker på|skyver] hverandre.", "Like eller ulike?", "Like poler skyver, og ulike poler trekker."], ["Magneter trekker på [jern|kobber|gull], men ikke på [aluminium|stål].", "Stål er mest jern.", "Jern og stål blir trukket på. Kobber, gull og aluminium blir det ikke."], ["Et kompass peker mot [nord|sola|nærmeste fjell] fordi [jorda|månen] virker som en stor magnet.", "Hva bruker folk kompass til?", "Kompassnåla er en liten magnet som snur seg etter magnetfeltet til jorda."], ["Magneten er sterkest [ved polene|på midten]. Lenger unna blir kraften [svakere|sterkere].", "Hvor fester bindersene seg?", "Feltet er tettest ved polene og blir svakere med avstanden."], ["Deler du en magnet i to, får du [to magneter|én magnet og ett jernstykke] med [to poler hver|én pol hver].", "Kan en magnet ha bare nordpol?", "Hver bit får sin egen nordpol og sørpol."]].slice(0, n < 3 ? 4 : 5)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; }
};
const mK = kurvene(["Magneten trekker på den", "Magneten trekker ikke på den"], `
0 # Spiker av stål # Stål er mest jern. # 1234
0 # Nål av stål # Stål er mest jern. # 1234
0 # Stålboks til hermetikk # Boksen er av stål. Derfor kan magneter sortere den ut i avfallet. # 2345
0 # Skrue av jern # Jern blir trukket på. # 12345
0 # Bit av nikkel # Nikkel er et av de få andre metallene som blir trukket på. # 345
1 # Brusboks av aluminium # Aluminium er et metall, men blir ikke trukket på. # 12345
1 # Kobberrør # Kobber er et metall, men blir ikke trukket på. # 2345
1 # Gullring # Gull er et metall, men blir ikke trukket på. # 2345
1 # Plastlinjal # Plast blir ikke trukket på. # 123
1 # Treskje # Tre blir ikke trukket på. # 123
1 # Glassflaske # Glass blir ikke trukket på. # 1234
1 # Sølvskje # Sølv er et metall, men blir ikke trukket på. # 345
`, { sp: "Trekker magneten på den?", en: t => `**${t}**\n\nTrekker en magnet på den?`, alle: (navn, k) => k ? "Hva trekker magneten **ikke** på?" : "Hva **trekker** magneten på?", hint: "Det holder ikke at det er metall. Er det jern eller stål?" });
const maQ = lesQ(`
12 # Hvilket stoff trekker en magnet på? # Jern # Alle metaller ~ Kobber, gull og aluminium er metaller, men blir ikke trukket på.|Plast|Tre # Magneter trekker på jern, nikkel og kobolt, og på stål, som er mest jern. # Hva er en spiker laget av?
12 # Hva heter de to endene på en magnet? # Nordpol og sørpol # Pluss og minus ~ Det er på et batteri.|Øst og vest|Foran og bak # De er ofte merket med N og S. # Bokstavene er N og S.
12 # Hva skjer når du holder to nordpoler mot hverandre? # De skyver hverandre bort # De trekker på hverandre ~ Det skjer når polene er ulike.|De blir til en sørpol|Ingenting # Like poler frastøter hverandre. Du kan kjenne det i hendene. # Er de like eller ulike?
12 # Hva bruker vi et kompass til? # Finne himmelretninger # Måle temperatur ~ Det gjør et termometer.|Se hvor mye klokka er|Måle hvor tungt noe er # Nåla er en liten magnet. Den røde enden peker mot nord. # Hva har turgåere med seg i skogen?
23 # Du deler en stavmagnet på midten. Hva får du? # To magneter med to poler hver # Én nordpol og én sørpol ~ Man skulle tro det! Men hver bit får begge polene.|To biter som ikke er magnetiske|Én magnet og ett batteri # Det finnes ingen magneter med bare én pol. Del en bit én gang til, og det skjer igjen. # Finnes det en magnet med bare nordpol?
23 # Hva kjennetegner magnetkraften? # Den virker uten at tingene er borti hverandre # Den virker bare når tingene er borti hverandre ~ Prøv å føre en magnet sakte mot en binders. Den hopper!|Den virker bare i lys|Den virker bare når tingene er varme # Rundt magneten er det et magnetfelt. Det går også gjennom papir, tre og vann. # Hva skjer rett før magneten når bindersen?
23 # Hvor fester de fleste bindersene seg på en stavmagnet? # Ved polene # Midt på ~ Der er kraften svakest.|Like mye overalt ~ Feltlinjene ligger tettest noen steder.|Bare på nordpolen ~ Sørpolen er like sterk. # Kraften er størst ved endene, der feltlinjene ligger tettest. # Hvor er linjene tettest på tegningen?
23 # Hvorfor peker kompassnåla mot nord? # Jorda virker som en stor magnet # Det er kaldt i nord|Nåla er tyngst i den ene enden|Sola står alltid i nord ~ Sola står høyest i sør hos oss. # Flytende jern dypt inne i jorda lager et magnetfelt. Nåla snur seg etter det. # Hva må til for å snu en magnet? # m_komp
34 # Hva viser grafen? # Flere ark mellom gjør magneten svakere å merke # Flere ark mellom gjør magneten sterkere ~ Se på linjen. Den går nedover.|Papir stopper magnetkraften helt ~ Med 40 ark løftet den fortsatt 3 binders.|Antall ark har ingen betydning # Fra 0 til 40 ark falt tallet fra 12 til 3 binders. Større avstand gir mindre kraft. # Går linjen opp eller ned? # m_ark
34 # Hvor mange binders løftet magneten med **20 ark** mellom? # 6 # 9 ~ Det var med 10 ark.|4 ~ Det var med 30 ark.|20 ~ 20 er antall ark. # Gå opp fra 20 på den vannrette linjen til punktet, og så bort til tallene. # Finn 20 nederst først. # m_ark
34 # Hvor på magneten er kraften svakest, etter tabellen? # Midt på # Ved nordpolen|Ved sørpolen|Den er like sterk overalt # Midten løftet bare 1 binders, mens hver pol løftet 11. # Hvor var det færrest binders? # m_sted
34 # En elev sier at magneter trekker på alle metaller. Hvilket forsøk viser best at det er feil? # En magnet mot en brusboks av aluminium # En magnet mot en spiker ~ Det passer jo med påstanden.|En magnet mot en treskje ~ Tre er ikke metall, så det sier ingenting om metaller.|To magneter mot hverandre # For å vise at «alle» er feil, holder det med ett metall som ikke blir trukket på. # Du må finne et metall magneten ikke bryr seg om.
45 # Et anlegg for avfall har en stor magnet over båndet. Hva sorterer den ut? # Stålbokser # Brusbokser av aluminium ~ De må sorteres på en annen måte.|Glassflasker|All plast # Stål er mest jern, så boksene hopper opp til magneten. Resten går videre på båndet. # Hva trekker magneter på?
45 # Du har mistet en liten stålnål i sanda. Hva er smartest? # Dra en magnet gjennom sanda # Dra en kobbertråd gjennom sanda ~ Kobber er ikke en magnet.|Helle på vann, så nåla flyter opp ~ Stål er tyngre enn vann og synker.|Lete med et kompass i lufta # Magneten trekker på stål, men ikke på vanlig sand. # Hva er nåla laget av?
45 # Et kompass peker feil når det ligger ved siden av en høyttaler. Hvorfor? # Høyttaleren har en magnet inni seg # Lyden blåser på nåla|Kompass virker bare ute ~ De virker inne også, hvis det ikke er magneter i nærheten.|Høyttaleren er for varm # Nåla snur seg etter det sterkeste feltet i nærheten. Magneten er mye nærmere enn jordas kjerne. # Hva kan forstyrre en liten magnet?
5 # Dere vil finne ut hvilken magnet som er sterkest. Hva må være likt i alle forsøkene? # Bindersene og måten dere løfter på # Hvilken magnet dere bruker ~ Det er den dere undersøker. Den skal være forskjellig.|Hvor mange binders den løfter ~ Det er det dere måler.|Fargen på bordet # Bare magneten skal være forskjellig. Da vet dere at det er den som gir forskjellen. # Hva undersøker dere, og hva måler dere? # m_tre
5 # Søylene viser hvor mange binders tre magneter løftet. Magnet B er størst av dem. Hva kan vi slutte? # En stor magnet er ikke alltid sterkest # Den største er alltid sterkest ~ Magnet B er størst, men løftet færrest.|Alle magneter er like sterke|Magnet B er ikke en magnet ~ Den løftet 5 binders. # Magnet B løftet bare 5, enda den er størst. Hva den er laget av, betyr mye. # Se på søylen til den største magneten. # m_tre
5 # To like metallstaver ligger på bordet. Ende A trekker på begge endene av den andre staven. Hva kan du **ikke** vite helt sikkert ennå? # Hvilken av de to stavene som er magnet # Om stavene påvirker hverandre ~ Det ser vi jo at de gjør.|Om det er en kraft mellom dem ~ De trekker på hverandre, så det er en kraft.|Om stavene er av metall # Var begge magneter, ville to like poler ha skjøvet hverandre bort. Bare én er altså en magnet, og den andre er av jern. For å finne ut hvilken må du prøve midten av stavene. # Hva ville ha skjedd hvis begge var magneter?
`), maP = lesP(`
12 # Ulike poler trekker på hverandre # Ulike poler skyver hverandre bort
12 # Magneter trekker på jern # Magneter trekker på alle metaller
123 # En magnet har alltid to poler # Noen magneter har bare nordpol
123 # Magnetkraften virker gjennom papir # Papir stopper magnetkraften helt
234 # Magneten er sterkest ved polene # Magneten er sterkest på midten
234 # Kompassnåla er en liten magnet # Kompassnåla er laget av tre
345 # Jorda har et magnetfelt # Bare små magneter har et magnetfelt
345 # Kraften blir svakere når avstanden øker # Kraften blir sterkere når avstanden øker
45 # Aluminium er et metall som magneter ikke trekker på # Aluminium er ikke et metall
45 # Store magneter er ikke alltid sterkest # Store magneter er alltid sterkest
`);
femte({
  id: "nf5-magneter", kap: "Magneter og strøm", navn: "Magneter", ikon: "🧲", om: "Poler, magnetfelt, kompass og hva magneter trekker på.",
  forklar: () => [
    { t: "Før en magnet sakte mot en binders. Plutselig **hopper** bindersen! Magneten trekker på den **uten å være borti den**. Rundt magneten er det nemlig et usynlig **magnetfelt**.", f: F.bilde("magnet", { navn: ["linjer"], demp: false }) },
    { t: "En magnet har to ender: **nordpol** og **sørpol**. Der er den sterkest. Trykk på delene, og se på de små kompassene. De snur seg etter feltet.", f: F.bilde("magnet", { utforsk: true }) },
    { t: "Hold to magneter mot hverandre. **Ulike poler trekker** på hverandre. **Like poler skyver** hverandre bort. Du kan kjenne kraften i hendene!", f: F.bilde("magnetpar", { navn: true }) },
    { t: "Hva trekker magneten på? Prøv selv! Pass på messingnøkkelen og kobbertråden. De er av metall, men hva skjer?", f: F.sim("materialtest", { test: "magnet", ting: "spiker" }, { vis: ["ting"] }) },
    { t: "Magneter trekker på **jern** og **stål** (som er mest jern), og på nikkel og kobolt. **De trekker ikke på alle metaller.** Kobber, gull, sølv og aluminium bryr de seg ikke om." },
    { t: "Deler du en magnet i to, får du **to nye magneter**. Hver av dem har både nordpol og sørpol. Det går ikke an å lage en magnet med bare én pol.", f: F.svg(330, 124, stav(113, 6, "S") + `<path d="M165 50V68M157 60L165 69L173 60" stroke="#8a94a6" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + `<g transform="translate(28 0)">${[0, 1].map(i => `<g transform="translate(${28 + i * 122} 78)"><rect width="46" height="38" fill="#2f6fd0" stroke="#1d2434" stroke-width="2"/><rect x="46" width="46" height="38" fill="#e0412f" stroke="#1d2434" stroke-width="2"/><text x="23" y="27" font-size="22" font-weight="800" fill="#fff" text-anchor="middle">S</text><text x="69" y="27" font-size="22" font-weight="800" fill="#fff" text-anchor="middle">N</text></g>`).join("")}</g>`) },
    { t: "Jorda er også en stor magnet! Dypt inne i den er det flytende jern som lager et magnetfelt. **Kompassnåla** er en liten magnet som snur seg etter det og peker mot nord.", f: F.bilde("kompass", { navn: ["felt", "kompass"] }) },
    { t: "Husk: **Ulike poler trekker, like poler skyver.** Magneter trekker på jern og stål. Kraften blir svakere når avstanden øker. Og viktig: Små magneter skal **aldri** i munnen. Det er farlig å svelge dem." }
  ],
  oppgave: blanding(["apqqqfvt", "abpqqqfvtks", "bjpuqqqfkts", "jpuqqqqtsaKf", "uqqqqqatKsf"], { a: maD.t, b: maD.s, j: maD.j, p: MA.p, u: MA.u, f: MA.f, s: MA.s, t: (n, r) => r.sjanse(.5) ? MA.t(n, r) : sanne(maP, "Like poler skyver, ulike trekker. Jern og stål blir trukket på.")(n, r), k: mK.s, K: mK.f, v: mK.v, q: spm(maQ, "Tenk på hva som skjer ved polene."), ...{ a: (n, r) => n < 4 ? maD.t(n, r) : MA.a(n, r) } }),
  rask: raskAv(`
Den røde enden # nordpol
Den blå enden # sørpol
Like poler … hverandre # skyver
Ulike poler … hverandre # trekker
Metall magneter trekker på # jern
Metall de ikke trekker på # kobber
Peker mot nord # kompass
Usynlig område rundt magneten # magnetfelt
`)
});

/* ---------- Strøm i en krets ---------- */
const stD = delene("stromkrets", `
batteri # batteriet # Dytter elektronene rundt i kretsen
bryter # bryteren # Åpner og lukker kretsen, så vi kan slå av og på
paere # lyspæra # Gjør energien i strømmen om til lys og varme
ledning # ledningen # Kobber som leder strømmen, med plast utenpå
elektroner # elektronene # Bittesmå partikler som flytter seg rundt i kretsen # 2345
`, { o: { alt: "En krets med batteri, ledning, bryter og lyspære" }, om: "kretsen", hint: "Følg kretsen rundt med fingeren. Hva gjør hver del?" });
const krF = (serie, o = {}) => F.krets({ serie, spenning: 4.5, alt: "Koblingsskjema med batteri, brytere og lyspærer", ...o });
FIG.k_maal = () => krF(["amperemeter", "paere", "amperemeter"], { lys: true, maal: true, alt: "En krets med en strømmåler på hver side av lyspæra. Begge viser det samme." });
FIG.k_paerer = () => F.tabell([["Pærer etter hverandre", "Hvor sterkt lyser de?"], ["1", "sterkt"], ["2", "svakere"], ["3", "svakt"]]);
FIG.k_batt = () => F.soyler([["1 batteri", 20, "gul"], ["2 batterier", 55, "oransje"], ["3 batterier", 100, "rod"]], { over: true, enhet: "lysstyrke målt med lysmåler" });
FIG.k_test = () => F.tabell([["Ting i kretsen", "Pæra"], ["Skje av stål", "lyser"], ["Viskelær", "lyser ikke"], ["Aluminiumsfolie", "lyser"], ["Ispinne av tre", "lyser ikke"], ["Kobbermynt", "lyser"]]);
tenkt("k_batt");
FIG.k_apen = () => F.bilde("stromkrets", { apen: true, alt: "En krets der bryteren er åpen" });
FIG.k_ball = () => F.bilde("statisk", { alt: "En ballong ved siden av et hode. Håret strekker seg mot ballongen." });
FIG.k_ut = () => F.bilde("serieparallell", { loes: true, alt: "To kretser. I hver av dem er én pære skrudd ut." });
const LTING = MTING.map(x => ({ ...x, l: ["spiker", "binders", "nokkel", "kobbertrad"].includes(x.id) ? 1 : 0 }));
const lK = kurvene(["Leder strøm", "Leder ikke strøm"], `
0 # Kobbertråd # Kobber er et metall, og alle metaller leder strøm. # 12345
0 # Spiker av stål # Stål er et metall. # 1234
0 # Aluminiumsfolie # Aluminium er et metall. # 12345
0 # Gullring # Gull er et metall og leder svært godt. # 345
0 # Sølvskje # Sølv er et metall, og det leder best av alle. # 2345
0 # Blyantstift av grafitt # Grafitt er ikke et metall, men leder strøm likevel. Det er sjelden! # 45
1 # Plastlinjal # Plast leder ikke strøm. Derfor er det plast rundt ledninger. # 12345
1 # Tørr trepinne # Tørt tre leder ikke strøm. # 1234
1 # Viskelær # Gummi leder ikke strøm. # 1234
1 # Glasskule # Glass leder ikke strøm. # 2345
1 # Ullvott # Tørr ull leder ikke strøm. # 2345
1 # Kork # Kork leder ikke strøm. # 345
`, { sp: "Leder tingen strøm fra et batteri?", en: t => `**${t}**\n\nLeder den strøm, så pæra lyser?`, alle: (navn, k) => k ? "Hva leder **ikke** strøm?" : "Hva **leder** strøm?", hint: "Alle metaller leder strøm." });
const ST = {
  l: (n, r) => { const to = n > 1 && r.sjanse(.6), b1 = r.sjanse(.5), b2 = to ? r.sjanse(.6) : true, S = l => krF([b1 ? "bryter" : "apenbryter", "paere", ...(to ? [b2 ? "bryter" : "apenbryter"] : [])], l ? { lys: true } : {}), ok = b1 && b2; return { type: "valg", sp: "Lyser pæra?", fig: S(false), valg: ["Ja", "Nei"], svar: ok ? "Ja" : "Nei", hint: "Følg streken med fingeren fra batteriet og hele veien rundt. Er det et hull noe sted?", losning: { t: ok ? "Ja. Alle bryterne er lukket, så kretsen er **hel** hele veien rundt." : (!b1 && !b2 ? "Nei. Begge bryterne er **åpne**. Ett hull i kretsen er nok til at strømmen stopper overalt." : "Nei. En bryter er **åpen**, og da er det et hull i kretsen. Strømmen stopper overalt med en gang."), f: S(true) } }; },
  p: (n, r) => { let g, h; do { g = Array.from({ length: n < 5 ? 2 : 3 }, () => r.sjanse(.55)); h = n > 3 ? r.sjanse(.75) : true; } while (!h && !g.some(Boolean)); const S = l => krF([...(n > 3 ? [h ? "bryter" : "apenbryter"] : []), { parallell: g.map(x => [x ? "bryter" : "apenbryter", "paere"]) }], l ? { lys: true } : {}), ant = h ? g.filter(Boolean).length : 0; return { type: "valg", sp: "Hver pære har sin egen vei fra batteriet. Hvor mange pærer lyser?", fig: S(false), valg: ["Ingen", "1", "2", ...(n < 5 ? [] : ["3"])], svar: ant ? String(ant) : "Ingen", hint: "Følg veien fra batteriet til hver pære og tilbake. Er alle bryterne på veien lukket?", losning: { t: !h ? "Den første bryteren er åpen, og den ligger på veien til **alle** pærene. Ingen lyser." : ant === 0 ? "Alle pærene har en åpen bryter på veien sin. Ingen lyser." : `${ant === 1 ? "Én pære" : ant === 2 ? "To pærer" : "Tre pærer"} har en hel vei fra batteriet og tilbake.`, f: S(true) } }; },
  h: (n, r) => { const ja = r.trekk(LTING.filter(x => x.l), n < 3 ? 2 : 3), nei = r.trekk(LTING.filter(x => !x.l), 3); return { type: "flervalg", sp: "Det er et hull i kretsen. Hva kan du sette i hullet for at pæra skal **lyse**?", riktige: ja.map(x => tf(x)), feil: nei.map(x => tf(x)), hint: "Alle metaller leder strøm.", losning: `Metaller leder strøm: ${og(ja.map(x => liten1(x.navn)))}.\nTre, plast, gummi, glass, stein og kork leder ikke strøm fra et batteri.` }; },
  s: (n, r) => { const v = r.av([["Prøv tingene i kretsen, og finn én som får pæra til å **lyse**.", { leder: [1, 1] }, "kobbertrad", ["ting"], "Alle tingene av metall får pæra til å lyse. Det gjør blyantstiften også, for den er av grafitt."], ["Finn en ting som **leder strøm**, men som **ikke** er magnetisk. Prøv både strøm og magnet.", { leder: [1, 1], magnetisk: [0, 0] }, "nokkel", ["test", "ting"], "Kobbertråden, messingnøkkelen og blyantstiften leder strøm, men er ikke magnetiske."], ["Finn en ting som **ikke** leder strøm, men som **flyter** på vann. Prøv både strøm og vann.", { leder: [0, 0], flyter: [1, 1] }, "korkpropp", ["test", "ting"], "Kork, trepinne og badeand flyter og leder ikke strøm."]].slice(0, n < 3 ? 1 : 3)); return { type: "sim", sp: v[0], sim: "materialtest", start: { test: "strom", ting: v[2] === "korkpropp" ? r.av(["spiker", "stein"]) : r.av(["glasskule", "stein", "viskelaer", "badeand"]) }, vis: v[3], maal: v[1], riktige: { ting: v[2] }, hint: "Bytt ting, og se om pæra lyser.", losning: v[4] }; },
  f: (n, r) => { const [t, h, l] = r.av([["Strømmen går bare når kretsen er [lukket|åpen]. En åpen [bryter|pære] lager et hull.", "Hva må til for at strømmen skal komme helt rundt?", "Kretsen må være hel fra den ene polen på batteriet til den andre."], ["Kobber [leder|leder ikke] strøm. Plast [leder ikke|leder] strøm. Derfor er ledninger laget av kobber med [plast|jern] utenpå.", "Hva har du på utsiden av en ledning?", "Kobberet leder strømmen, og plasten holder den inne."], ["Strømmen er [like stor|mye mindre] etter pæra som før pæra. Det er [energi|elektroner] pæra får fra batteriet.", "Tenk på en sykkelkjede som går rundt.", "Elektronene blir ikke brukt opp. De går videre, akkurat som leddene i en sykkelkjede."], ["Et batteri blir [flatt|tyngre] når det har gitt fra seg [energien sin|alle elektronene sine].", "Hva er det batteriet har lagret?", "Batteriet har lagret energi. Når den er gitt bort, klarer det ikke å dytte elektronene rundt lenger."], ["Gnir du en ballong mot håret, får de [ulik|lik] ladning. Da [trekker|skyver] de på hverandre.", "Hvilken vei går håret?", "Ballongen tar elektroner fra håret og blir negativ. Håret blir positivt, og ulike ladninger trekker på hverandre."]].slice(0, n < 3 ? 4 : 5)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; },
  b: (n, r) => { const v = r.av(n < 4 ? [1.5] : [1.5, 1.2, 4.5]), k = r.hel(2, v > 4 ? 3 : 6); return r.sjanse(.6) ? { type: "tall", sp: `Batterier merket **${tall(v)} volt** settes etter hverandre. Hvor mange volt gir **${k} batterier** til sammen?`, svar: Math.round(v * k * 10) / 10, enhet: "volt", hint: `Regn ${k} ganger ${tall(v)}.`, losning: `${tall(v)} · ${k} = **${tall(Math.round(v * k * 10) / 10)} volt**. Når batteriene står etter hverandre, legger vi sammen.` } : { type: "tall", sp: `En lykt trenger **${tall(Math.round(v * k * 10) / 10)} volt**. Hvor mange batterier på **${tall(v)} volt** må den ha etter hverandre?`, svar: k, enhet: "batterier", hint: `Legg sammen ${tall(v)} til du når ${tall(Math.round(v * k * 10) / 10)}.`, losning: `${tall(v)} · ${k} = ${tall(Math.round(v * k * 10) / 10)}, så lykta trenger **${k} batterier**.` }; }
};
const stQ = lesQ(`
12 # Hva må til for at en lyspære skal lyse? # En hel krets fra pol til pol # Bare én ledning fra batteriet ~ Strømmen må ha en vei tilbake også.|Et batteri i nærheten|En magnet # Strømmen må kunne gå fra den ene polen på batteriet, gjennom pæra og tilbake til den andre polen. # Hvor mange poler har batteriet?
12 # Hva gjør bryteren? # Åpner og lukker kretsen # Lager strøm ~ Det er batteriets jobb.|Lagrer lys|Gjør ledningen varm # Når bryteren er åpen, er det et hull i kretsen. Da stopper strømmen. # Hva skjer når du skrur av lommelykta?
12 # Hvorfor er det plast rundt ledningen? # Plast leder ikke strøm # Plast leder strøm bedre enn kobber ~ Det er motsatt.|Plast er en magnet|Bare for at den skal være fin # Plasten holder strømmen inne i kobberet og beskytter oss. # Hva ville skje om to bare ledninger kom borti hverandre?
12 # Hva skal du bruke når du gjør forsøk med strøm? # Små batterier # Stikkontakten ~ Aldri! Strømmen der er livsfarlig.|Strømledningene ute ~ Aldri! De er livsfarlige.|Et bilbatteri ~ Det kan gi stygge brannskader. # Strømmen i veggen er livsfarlig. Forsøk gjør vi bare med små, vanlige batterier. # Hva er trygt?
23 # Hvorfor lyser ikke pæra på bildet? # Bryteren er åpen # Batteriet er for stort|Ledningen har feil farge ~ Fargen har ingenting å si.|Pæra er snudd opp ned # Når bryteren er åpen, er det et hull i kretsen, og strømmen stopper overalt. # Følg ledningen rundt med øynene. # k_apen
23 # En elev sier: «Pæra bruker opp strømmen.» Hva er riktig? # Pæra bruker energi, men strømmen går videre # Ja, det er ingen strøm igjen etter pæra ~ Da ville ikke strømmen kommet rundt.|Ja, halve strømmen forsvinner|Nei, pæra lager mer strøm ~ Det er batteriet som dytter elektronene rundt. # Tenk på en sykkelkjede: Leddene går rundt og rundt uten å bli brukt opp, men de fører energi fra pedalene til hjulet. # Hva går rundt, og hva blir gitt bort?
23 # Hva har et batteri lagret? # Energi # Lys ~ Lyset blir til i pæra.|Varme|Magneter # Stoffene inne i batteriet har energi. Når den er gitt bort, er batteriet flatt. # Hva er det som tar slutt når batteriet er flatt?
23 # Hva er det som flytter seg i ledningen når det går strøm? # Elektroner # Kobberbiter|Vann|Lys # Elektroner er bittesmå partikler med negativ ladning. De finnes i kobberet hele tiden. Batteriet dytter dem rundt. # Det er noe som er mye mindre enn et sandkorn.
34 # Det er en strømmåler på hver side av pæra. Hva viser målingen? # Strømmen er like stor før og etter pæra # Pæra har brukt opp strømmen ~ Da ville den ene måleren ha vist 0.|Strømmen er størst etter pæra|Strømmålerne er ødelagt # Begge viser det samme. Elektronene blir ikke brukt opp. De gir fra seg energi og går videre. # Sammenlign de to tallene. # k_maal
34 # Hva er felles for tingene som fikk pæra til å lyse? # De er av metall # De er tunge ~ Aluminiumsfolie er svært lett.|De er magnetiske ~ Aluminium og kobber er ikke magnetiske.|De er runde # Stål, aluminium og kobber er metaller, og alle metaller leder strøm. # Hva er skjeen, folien og mynten laget av? # k_test
34 # Hva skjer med lyset når du setter flere pærer etter hverandre i samme krets? # Hver pære lyser svakere # Hver pære lyser sterkere ~ Se på tabellen.|Bare den første pæra lyser ~ Strømmen er like stor i alle, så de lyser likt.|Batteriet blir sterkere # Pærene må dele på energien fra batteriet, og strømmen blir mindre. # Les nedover i tabellen. # k_paerer
34 # Du gnir en ballong mot tørt hår, og håret strekker seg mot den. Hvorfor? # Ballongen og håret har fått ulik ladning # Ballongen er blitt en magnet ~ Magneter trekker på jern, ikke på hår.|Lufta suger håret opp|Ballongen er blitt varm # Elektroner har flyttet seg fra håret til ballongen. Ulike ladninger trekker på hverandre. # Hva har flyttet seg over til ballongen? # k_ball
45 # En pære er skrudd ut i hver krets. Hvorfor lyser den andre pæra bare i kretsen til høyre? # Der har hver pære sin egen vei # Batteriet er sterkere der ~ Batteriene er like.|Pæra er større der|Strømmen går fortere der # Til venstre er det bare én vei, og den er brutt. Til høyre er det en hel vei gjennom den andre pæra. # Følg ledningen fra batteriet og rundt i hver krets. # k_ut
45 # Lysene i et hus er koblet slik at hvert lys har sin egen vei. Hva er lurt med det? # Ryker én pære, lyser resten # Lysene blir billigere å lage|Alle lysene må være på samtidig ~ Det er motsatt. Hvert lys kan ha sin egen bryter.|Da trengs det ingen brytere # Med bare én felles vei ville hele huset blitt mørkt om én pære røk. # Hva skjer når det blir hull ett sted?
45 # Hva viser søylene om lykta? # Flere batterier gir sterkere lys # Flere batterier gir svakere lys|Antall batterier har ingen betydning|Tre batterier varer tre ganger så lenge ~ Det sier ikke målingene noe om. Her er bare lysstyrken målt. # Lysstyrken økte fra 20 til 55 til 100. Flere batterier etter hverandre gir flere volt. # Hva er målt her? # k_batt
45 # Lommelykta virker ikke. Du bytter batteri, og da virker den. Hva var trolig feil? # Batteriet var flatt # Pæra var ødelagt ~ Da ville ikke et nytt batteri ha hjulpet.|Bryteren var ødelagt ~ Da ville ikke et nytt batteri ha hjulpet.|Ledningen var brutt ~ Da ville ikke et nytt batteri ha hjulpet. # Du endret bare én ting, og da virket den. Det er god feilsøking! # Hva var det eneste du endret?
5 # Pæra i kretsen din lyser ikke. Hvordan finner du feilen på smartest måte? # Bytte én del om gangen # Bytte alle delene samtidig ~ Da vet du ikke hvilken del det var.|Vente til i morgen|Koble til flere pærer # Endrer du én ting om gangen, vet du hva som var feil. Det er samme regel som i et rettferdig forsøk. # Hvordan finner du ut hvilken del det var?
5 # En elev kobler begge endene av ledningen til samme pol på batteriet. Lyser pæra? # Nei, strømmen må fra den ene polen til den andre # Ja, for ledningen går i ring ~ Ringen må gå gjennom batteriet også, fra pol til pol.|Ja, men bare svakt|Nei, for ledningen er for kort # Elektronene går fra minuspolen, gjennom kretsen og til plusspolen. Uten begge polene er det ingenting som dytter. # Hvorfor har et batteri to poler?
5 # Hvorfor skal du aldri koble en ledning rett fra pluss til minus på batteriet uten noe imellom? # Strømmen blir stor, og det blir svært varmt # Batteriet blir en magnet|Batteriet får for mye energi ~ Det blir tvert imot fort tomt.|Da går strømmen baklengs # Det heter kortslutning. Ledningen og batteriet kan bli så varme at du brenner deg. La alltid strømmen gå gjennom en pære eller motor. # Hva bremser strømmen til vanlig?
`), stP = lesP(`
12 # Strømmen trenger en hel krets # Strømmen klarer seg med én ledning
12 # Metaller leder strøm # Plast leder strøm
123 # En åpen bryter stopper strømmen # En åpen bryter slipper strømmen fram
123 # Forsøk med strøm gjør vi bare med små batterier # Forsøk med strøm kan vi gjøre med stikkontakten
234 # Strømmen er like stor før og etter pæra # Strømmen blir brukt opp i pæra
234 # Et flatt batteri har gitt fra seg energien # Et flatt batteri har gitt fra seg alle elektronene
345 # Pæra gjør energi om til lys og varme # Pæra lager energi av ingenting
345 # Ulike ladninger trekker på hverandre # Ulike ladninger skyver hverandre bort
45 # Med hver sin vei lyser den andre pæra videre # Med hver sin vei slukker alle når én ryker
45 # Kobber leder strøm uten å være magnetisk # Alt som leder strøm, er magnetisk
`);
femte({
  id: "nf5-strom", kap: "Magneter og strøm", navn: "Strøm i en krets", ikon: "🔋", om: "Batteri, bryter og pære. Og strømmen blir ikke brukt opp!",
  forklar: () => [
    { t: "Skru på en lommelykt. Klikk, så lyser den! Inni er det en **krets**: en hel vei fra den ene polen på batteriet, gjennom pæra og tilbake til den andre polen. Trykk på delene.", f: F.bilde("stromkrets", { utforsk: true }) },
    { t: "Er det et **hull** i kretsen, stopper strømmen overalt med en gang. Bryteren lager et slikt hull når du slår av.", f: F.bilde("stromkrets", { apen: true, navn: ["bryter"] }) },
    { t: "Hva er det som går rundt? **Elektroner**, bittesmå partikler som finnes i kobberet hele tiden. Batteriet dytter dem rundt.", f: F.bilde("stromkrets", { navn: ["elektroner", "batteri"] }) },
    { t: "Mange tror at pæra bruker opp strømmen. Det gjør den **ikke**! Tenk på en sykkelkjede: Den går rundt og rundt uten å bli borte, men den fører **energi** til hjulet. Strømmåleren viser like mye før og etter pæra.", f: FIG.k_maal() },
    { t: "Hva leder strøm? Prøv tingene i kretsen. Alle **metaller** leder. Plast, tørt tre, gummi og glass gjør det ikke. Derfor er det kobber inni ledningen og plast utenpå.", f: F.sim("materialtest", { test: "strom", ting: "spiker" }, { vis: ["ting"] }) },
    { t: "Vi tegner kretser med **symboler**, så alle kan lese dem. To streker er batteriet, ringen med kryss er pæra, og streken som kan løftes, er bryteren.", f: kol(F.krets({ serie: ["bryter", "paere"], spenning: 4.5, lys: true, maks: 170 }), F.krets({ serie: ["apenbryter", "paere"], spenning: 4.5, lys: true, maks: 170 })) },
    { t: "Elektroner kan også hoppe fra én ting til en annen. Gni en ballong mot håret! Ballongen får elektroner fra håret. **Ulike ladninger trekker på hverandre**, så håret reiser seg.", f: F.bilde("statisk", { navn: ["ballong", "har", "kraft"] }) },
    { t: "Vær trygg: Forsøk gjør du bare med **små batterier**. **Aldri** med stikkontakten, for den strømmen er livsfarlig. Koble aldri pluss rett til minus. Da blir det brennvarmt. Knappebatterier må aldri i munnen." },
    { t: "Husk: **Strømmen trenger en hel krets.** Batteriet gir energien, elektronene går rundt, og pæra gjør energien om til lys og varme. Strømmen blir ikke brukt opp." }
  ],
  oppgave: blanding(["alqqqvhtf", "ablqqqhtfsk", "bjlpqqqtfskB", "jpqqqqtfBsKl", "ppqqqqqBtfK"], { a: stD.t, b: stD.s, j: stD.j, l: ST.l, p: ST.p, h: ST.h, s: ST.s, f: ST.f, B: ST.b, k: lK.s, K: lK.f, v: lK.v, q: spm(stQ, "Følg kretsen rundt fra den ene polen til den andre."), t: sanne(stP, "Tenk på sykkelkjeden som går rundt.") }),
  rask: raskAv(`
Gir energi til kretsen # batteri
Åpner og lukker kretsen # bryter
Gjør strøm om til lys # lyspære
Leder strøm i ledningen # kobber
Holder strømmen inne # plast
Små partikler i ledningen # elektroner
Hel vei fra pol til pol # krets
Batteri uten energi # flatt
Alle disse leder strøm # metaller
`)
});

/* ---------- Fordøyelsen ---------- */
const foD = delene("fordoyelse", `
munn # munnen # Her blir maten tygget og blandet med spytt
spiseror # spiserøret # Muskler i dette røret skyver maten nedover
magesekk # magesekken # Knar maten sammen med sur magesaft
tynntarm # tynntarmen # Her går det meste av næringen over i blodet
tykktarm # tykktarmen # Suger opp vann fra det som er igjen
endetarm # endetarmen # Lagrer avføringen til du går på do
lever # leveren # Lager galle og tar imot næringen fra tarmen # 2345
galle # galleblæren # Lagrer galle, som deler fettet i små dråper # 2345
bukspytt # bukspyttkjertelen # Lager stoffer som bryter ned maten i tynntarmen # 345
`, { o: { alt: "Fordøyelsen i kroppen" }, om: "fordøyelsen", hint: "Følg veien til maten fra munnen og nedover." });
FIG.fo_tid = () => F.tabell([["Sted", "Omtrent så lenge er maten der"], ["Munnen", "½ minutt"], ["Spiserøret", "10 sekunder"], ["Magesekken", "2–4 timer"], ["Tynntarmen", "3–6 timer"], ["Tykktarmen", "1–2 døgn"]]);
FIG.fo_sukker = () => F.soyler([["Hel bit", 105, "bla"], ["To biter", 80, "gronn"], ["Knust", 25, "oransje"]], { over: true, enhet: "sekunder før sukkerbiten var løst opp" });
tenkt("fo_sukker");
FIG.fo_brod = () => F.tabell([["Så lenge tygget vi brødet", "Slik smakte det"], ["5 sekunder", "ikke søtt"], ["30 sekunder", "litt søtt"], ["1 minutt", "søtt"]]);
FIG.fo_tott = () => F.bilde("tarmtott", { navn: ["naering", "harror"], alt: "En tarmtott i tynntarmen, sterkt forstørret" });
const foK = kurvene(["Munnen", "Magesekken", "Tynntarmen", "Tykktarmen"], `
0 # Tennene deler maten i små biter # Tygging gir små biter som er lettere å bryte ned. # 123
0 # Maten blandes med spytt # Spytt gjør maten myk og begynner å bryte ned stivelse. # 1234
0 # Brød begynner å smake søtt når du tygger lenge # Spyttet gjør stivelse om til sukker. # 345
1 # Maten knas sammen med sur saft # Magesaften er sur og bryter ned maten. # 1234
1 # Syre dreper bakterier # Magesyren tar knekken på mange bakterier. # 2345
1 # Maten er som en grøt i en pose av muskler # Musklene i veggen knar og blander. # 234
2 # Næringen går over i blodet # Her er veggen tynn og full av tarmtotter. # 12345
2 # Veggen er full av bittesmå tarmtotter # De gir stor overflate, så mye næring går inn samtidig. # 2345
2 # Galle deler fettet i små dråper # Gallen kommer inn øverst i tynntarmen. # 345
3 # Vann suges opp fra restene # Det som er igjen, blir tykkere. # 1234
3 # Milliarder av nyttige bakterier spiser rester # De lager også noen vitaminer til oss. # 345
3 # Det som er igjen, blir til avføring # Så går det til endetarmen og ut. # 1234
`, { sp: "Hvor skjer det?", en: t => `**${t}**\n\nHvor skjer det?`, alle: navn => `Hva skjer i **${navn.toLowerCase()}**?`, hint: "Maten går munnen, magesekken, tynntarmen og tykktarmen." });
const foR = "Munnen|Spiserøret|Magesekken|Tynntarmen|Tykktarmen|Endetarmen".split("|");
const FO = {
  r: (n, r) => { const l = n < 2 ? r.trekk([0, 1, 2, 3, 4, 5], 4).sort() : n < 4 ? [0, 1, 2, 3, 4, 5] : null; if (l) return { type: "rekke", sp: "Følg en bit brød gjennom kroppen. Sett stedene i rekkefølge.", svar: l.map(i => foR[i]), hint: "Den tynne tarmen kommer før den tykke.", losning: `${foR.join(" → ")}.` }; return rekkene(`
45 # Sorter det som skjer med et stykke brød. # Tennene deler det i små biter|Spyttet begynner på stivelsen|Magesyren blander seg med det|Næringen går over i blodet|Vannet suges opp fra restene # Hva skjer i munnen, magesekken, tynntarmen og tykktarmen? # Først små biter, så sur grøt, så næring til blodet, og til slutt tar tykktarmen vannet.
45 # Følg sukkeret fra maten til en muskel i beinet. # Maten kommer til tynntarmen|Sukkeret går gjennom tarmveggen|Blodet tar med seg sukkeret|Hjertet pumper blodet ut|Muskelen bruker sukkeret som energi # Hva er det som frakter næringen rundt i kroppen? # Tarmen tar opp næringen, og blodet frakter den. Slik virker organene sammen.
`)(n, r); },
  k: (n, r) => { const s = r.hel(7, 12), m = r.hel(2, 4), t = r.hel(3, 5), slutt = s + m + t; return n < 4 || r.sjanse(.5) ? { type: "tall", sp: `Du spiser et måltid klokka **${s}**. Maten er i magesekken i **${m} timer** og så i tynntarmen i **${t} timer**. Hva er klokka når den kommer til **tykktarmen**?`, svar: slutt, hint: `Legg timene til klokka ${s}.`, losning: `${s} + ${m} + ${t} = **${slutt}**. Klokka er ${slutt}.00.` } : { type: "tall", sp: `Maten kom til tykktarmen klokka **${slutt}**. Den hadde vært **${m} timer** i magesekken og **${t} timer** i tynntarmen. Hva var klokka da du spiste?`, svar: s, hint: "Gå bakover: Trekk fra timene.", losning: `${slutt} − ${t} − ${m} = **${s}**. Du spiste klokka ${s}.00.` }; },
  f: (n, r) => { const [t, h, l] = r.av([["Tennene [deler|løser opp|lagrer] maten i små biter. Spyttet begynner å bryte ned [stivelse|vann].", "Hva finnes det mye av i brød?", "Små biter er lettere å bryte ned. Spyttet gjør stivelse om til sukker."], ["Det meste av næringen går over i blodet i [tynntarmen|magesekken|munnen].", "Hvor er det tarmtotter?", "Tynntarmen er lang og har tynn vegg med mange tarmtotter."], ["[Blodet|Lufta|Spyttet] frakter næringen til alle [cellene|tennene] i kroppen.", "Hvem er kroppens frakterute?", "Blodet tar imot næringen i tarmen og tar den med rundt i hele kroppen."], ["Musklene i [spiserøret|leveren] skyver maten nedover. Derfor kan astronauter spise [uten|bare med] tyngdekraft.", "Er det tyngden som drar maten ned?", "Musklene trekker seg sammen bak maten og skyver den videre. Det virker også uten tyngdekraft."], ["Leveren lager [galle|spytt], som deler [fettet|vannet] i små dråper.", "Tenk på hvordan såpe virker på fett.", "Fett og vann blander seg dårlig. Gallen deler fettet i små dråper, så det blir lettere å bryte ned."], ["Tykktarmen suger opp [vann|sukker|luft]. Får den ikke tid til det, blir avføringen [tynn|hard].", "Hva skjer når du har diaré?", "Går det for fort gjennom tykktarmen, blir for mye vann igjen."]].slice(0, n < 3 ? 4 : 6)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; }
};
const foB = begreper(`
Spytt # Gjør maten myk og begynner å bryte ned stivelse # 1234
Magesaft # Sur væske som bryter ned maten # 1234
Galle # Deler fett i små dråper # 345
Tarmtott # Liten fold i tynntarmen som tar opp næring # 2345
Næringsstoff # Noe i maten som kroppen kan bruke # 1234
Fiber # Del av planter som vi ikke bryter ned, men som hjelper tarmen # 2345
Avføring # Det som er igjen når næring og vann er tatt opp # 1234
Enzym # Stoff som klipper maten i mindre deler # 45
Protein # Næringsstoff kroppen bruker som byggestein # 345
`);
const foQ = lesQ(`
12 # Hva er **fordøyelsen**? # Kroppen deler opp maten vi spiser # Kroppen puster inn oksygen ~ Det gjør lungene.|Kroppen lagrer all maten i magen ~ Maten er bare noen timer i magesekken.|Hjertet pumper blodet rundt # Maten må bli til bittesmå deler før den kan gå over i blodet og ut til cellene. # Hva må skje med et eple før kroppen kan bruke det?
12 # Hvor starter fordøyelsen? # I munnen # I magesekken ~ Mye skjer før det.|I tykktarmen ~ Den kommer nesten sist.|I hjertet # Tennene deler maten, og spyttet begynner å bryte den ned. # Hva skjer først når du tar en bit av eplet?
12 # Hvorfor er det lurt å tygge maten godt? # Små biter er lettere å bryte ned # Da blir maten varmere|Da får du færre tenner ~ Tygging er bra for tennene, så lenge du pusser dem.|Da går maten rett i blodet # Små biter har mer overflate, og magesaften kommer lettere til. # Hva løses fortest opp, en hel sukkerbit eller en knust?
12 # I hvilken del av kroppen går det meste av næringen over i blodet? # I tynntarmen # I magesekken ~ Mange tror det. Der blir maten knadd og blandet med syre.|I spiserøret ~ Det er bare en vei videre.|I endetarmen ~ Da er næringen alt tatt opp. # Tynntarmen er flere meter lang, og veggen er tynn og full av små tarmtotter. # Hvor er maten lenge nok, og hvor er veggen tynn?
23 # Astronauter svever rundt i romstasjonen. Kan de likevel svelge maten? # Ja, musklene skyver den videre # Nei, maten blir svevende i munnen ~ Det er ikke tyngden som gjør jobben.|Nei, da stopper magen|Ja, men bare flytende mat # Musklene i spiserøret trekker seg sammen bak maten og skyver den mot magesekken. Det virker også uten tyngdekraft. Her på jorda bør du sitte når du spiser, så maten ikke havner i luftrøret. # Hva gjør musklene i spiserøret?
23 # Hvorfor har tynntarmen så mange små tarmtotter? # De gir stor overflate som tar opp mye næring # De holder maten fast så den blir værende|De tygger maten ~ Tennene tygger.|De varmer opp maten # Jo større overflate, jo mer næring kan gå gjennom veggen samtidig. # Et håndkle med løkker tar opp mer vann enn et glatt. Hvorfor? # fo_tott
23 # Hva gjør magesyren? # Hjelper til å bryte ned maten og dreper bakterier # Gjør maten søt|Lager energi av ingenting|Suger opp vann ~ Det gjør tarmene. # Innsiden av magesekken er dekket av slim, så syren ikke skader den. # Er magesaften sur, søt eller salt?
23 # Hvorfor er fiber bra, enda vi ikke klarer å bryte det ned? # Det hjelper tarmen med å få maten videre # Det gjør avføringen steinhard ~ Det er motsatt, når du drikker nok vann.|Det blir til muskler|Det er det samme som sukker # Fiber finnes i grovt brød, grønnsaker, frukt og bønner. Nyttige bakterier i tykktarmen lever også av det. # Hva får fart på tarmen?
34 # Hva viser forsøket med sukkerbitene? # Små biter løses fortest opp # Store biter løses fortest opp ~ Den hele biten brukte 105 sekunder.|Størrelsen har ingen betydning|Knust sukker løses ikke opp # Knust sukker brukte 25 sekunder, og hel bit 105. Slik er det med maten også. Derfor er tygging lurt. # Lav søyle betyr kort tid. # fo_sukker
34 # Hvor er maten **lengst**? # I tykktarmen # I magesekken ~ Der er den i noen timer.|I tynntarmen ~ Den er lang, men maten bruker bare noen timer.|I munnen # 1–2 døgn er mye lenger enn noen timer. Der suges vannet sakte opp. # Et døgn er 24 timer. # fo_tid
34 # Hvorfor begynner brødet å smake søtt når du tygger lenge? # Spyttet gjør stivelse om til sukker # Tunga blir sliten|Det blandes sukker i brødet på fabrikken ~ Da hadde det smakt søtt med en gang.|Brødet blir varmere # Fordøyelsen starter altså i munnen. Prøv selv med en bit brød! # Hva blir blandet inn mens du tygger? # fo_brod
34 # Hva frakter næringen fra tarmen til resten av kroppen? # Blodet # Lufta ~ Den er i lungene.|Spyttet ~ Det er bare i munnen.|Nervene ~ De sender beskjeder. # I tarmtottene er det bittesmå blodårer som tar imot næringen. # Hva når fram til hver celle i kroppen?
45 # Når du har diaré, mister du mye vann. Hvilken del får ikke gjort jobben sin? # Tykktarmen # Spiserøret|Munnen|Galleblæren # Maten går for fort gjennom, og tykktarmen rekker ikke å suge opp vannet. Derfor er det viktig å drikke når du er syk. # Hvem suger opp vannet til vanlig?
45 # Hvordan virker fordøyelsen og blodet sammen? # Tarmen gir næring til blodet, som bringer den til cellene # Blodet lager maten som tarmen trenger|Blodet skyver maten gjennom tarmen ~ Det gjør musklene i tarmveggen.|De har ingenting med hverandre å gjøre # Uten blod hadde næringen blitt værende i tarmen. Uten tarm hadde blodet ikke hatt noe å bringe. # Hvem tar opp, og hvem frakter?
45 # Hvorfor kan det være tungt å løpe rett etter en stor middag? # Både magen og musklene trenger mye blod # Maten faller ned i beina ~ Maten er i magesekken og tarmen.|Hjertet slutter å slå når du spiser|Lungene er fulle av mat ~ Maten går i spiserøret, ikke i luftrøret. # Etter et måltid trenger fordøyelsen ekstra blod. Når du løper, trenger musklene det også. # Hvem vil ha blod når du har spist, og hvem vil ha det når du løper?
5 # Dere skal undersøke om varmt vann løser opp sukker raskere enn kaldt. Hva må være likt? # Mengden vann og sukkerbitene # Temperaturen på vannet ~ Det er den dere undersøker.|Hvor lang tid det tar ~ Det er det dere måler.|Bare fargen på glasset # Bare temperaturen skal være forskjellig. Kroppen holder 37 grader, og det gjør at maten løses opp raskere enn i kaldt vann. # Hva er det eneste som skal være forskjellig?
5 # En elev påstår: «Magen er tom to timer etter middag, så da er all maten borte.» Hva er feil? # Maten er bare kommet videre til tarmen # Magen blir aldri tom ~ Magesekken blir tom, men tarmene har fortsatt mat.|Maten blir liggende i spiserøret|Maten blir til luft # Hele turen tar ofte mer enn et døgn. Magesekken er bare en av stasjonene på veien. # Se på tabellen. Hva kommer etter magesekken? # fo_tid
5 # Hva ville skje hvis tynntarmen var helt glatt inni og bare én meter lang? # Kroppen ville få mindre næring # Kroppen ville få mer næring ~ Overflaten blir jo mye mindre.|Maten ville komme tilbake opp|Ingenting ville endre seg # Mindre overflate og kortere tid gir mindre opptak. Mye næring ville gå rett ut. # Hva betyr overflaten for hvor mye som går gjennom?
`), foP = lesP(`
12 # Fordøyelsen starter i munnen # Fordøyelsen starter i magesekken
12 # Tynntarmen kommer før tykktarmen # Tykktarmen kommer før tynntarmen
123 # Næringen går over i blodet i tynntarmen # Næringen går over i blodet i spiserøret
123 # Magesaften er sur # Magesaften er søt
234 # Muskler skyver maten nedover # Bare tyngden får maten nedover
234 # Tykktarmen suger opp vann # Tykktarmen tygger maten
345 # Gode bakterier i tarmen hjelper oss # Alle bakterier i tarmen er farlige
345 # Tynntarmen er lengre enn tykktarmen # Tykktarmen er lengre enn tynntarmen
45 # Stor overflate gjør at tarmen tar opp mer # Stor overflate gjør at tarmen tar opp mindre
45 # Leveren lager galle # Hjertet lager galle
`);
femte({
  id: "nf5-fordoyelse", kap: "Kroppen", navn: "Fordøyelsen", ikon: "🍎", om: "Den lange reisen fra munnen til do, og hva kroppen henter ut på veien.",
  forklar: () => [
    { t: "Ta en bit av et eple. Det du svelger nå, er på vei ut på en reise som tar mer enn et døgn. Trykk på delene, og følg veien nedover.", f: F.bilde("fordoyelse", { utforsk: true }) },
    { t: "Hvorfor må maten deles opp? Cellene i kroppen er bittesmå. Maten må bli til **ørsmå biter** før den kan gå over i blodet og inn i cellene. Det er dette vi kaller **fordøyelse**." },
    { t: "Det starter i **munnen**. Tennene deler maten, og spyttet begynner å bryte den ned. Små biter går fortest. Se på sukkerbiten i vann!", f: FIG.fo_sukker() },
    { t: "**Spiserøret** skyver maten ned med muskler. Det er ikke tyngden som gjør det. Derfor kan astronauter spise selv om de svever! I **magesekken** blir maten knadd sammen med sur magesaft.", f: F.bilde("fordoyelse", { navn: ["spiseror", "magesekk"], lys: ["spiseror", "magesekk"] }) },
    { t: "Mange tror at kroppen tar opp maten i magesekken. Det meste skjer i **tynntarmen**! Den er flere meter lang, og veggen er full av små **tarmtotter**. Der går næringen over i blodet.", f: FIG.fo_tott() },
    { t: "**Tykktarmen** suger opp vann fra det som er igjen. Der bor det milliarder av nyttige bakterier. Resten blir til avføring og går ut gjennom **endetarmen**.", f: F.bilde("fordoyelse", { navn: ["tynntarm", "tykktarm", "endetarm"], lys: ["tynntarm", "tykktarm", "endetarm"] }) },
    { t: "**Leveren**, **galleblæren** og **bukspyttkjertelen** ligger ved siden av veien. Maten går ikke gjennom dem, men de sender væsker som hjelper til i tynntarmen.", f: F.bilde("fordoyelse", { navn: ["lever", "galle", "bukspytt"], lys: ["lever", "galle", "bukspytt"] }) },
    { t: "Husk veien: **munn, spiserør, magesekk, tynntarm, tykktarm, endetarm.** Maten deles opp, næringen går over i blodet i tynntarmen, og blodet tar den med til alle cellene." }
  ],
  oppgave: blanding(["aabrqqqtvf", "abgrqqqtsfm", "bjgrqqqtskfm", "bjgrqqqtkfsK", "jqqqqqtkKrfm"], { a: foD.t, g: foD.g, b: foD.s, j: foD.j, r: FO.r, f: FO.f, k: FO.k, K: foK.f, s: foK.s, v: foK.v, m: foB.p, q: spm(foQ, "Følg maten fra munnen og nedover."), t: sanne(foP, "Følg maten fra munnen og nedover.") }),
  rask: raskAv(`
Her starter fordøyelsen # munnen
Skyver maten ned # spiserøret
Knar maten med syre # magesekken
Gir næring til blodet # tynntarmen
Suger opp vann # tykktarmen
Lager galle # leveren
Små folder i tarmen # tarmtotter
Gjør maten myk i munnen # spytt
Frakter næringen rundt # blodet
`)
});

/* ---------- Hjertet og lungene ---------- */
const hjD = delene("hjerte", `
hforkammer # høyre forkammer # Tar imot blodet som kommer fra kroppen
hkammer # høyre hjertekammer # Pumper blodet til lungene
vforkammer # venstre forkammer # Tar imot blodet som kommer fra lungene
vkammer # venstre hjertekammer # Pumper blodet ut til hele kroppen
skillevegg # skilleveggen # Holder de to sidene av hjertet fra hverandre # 2345
aorta # hovedpulsåren # Den største blodåren i kroppen
`, { o: { alt: "Et hjerte, sett forfra og åpnet" }, om: "hjertet", hint: "Vi ser hjertet forfra. Derfor er høyre side av hjertet til venstre på tegningen, som når noen står foran deg." });
const luD = delene("lunger", `
strupehode # strupehodet # Her sitter stemmebåndene
luftror # luftrøret # Fører lufta ned mot lungene
bronkioler # de små luftrørene # Deler seg som greinene på et tre
alveoler # lungeblærene # Bittesmå blærer der oksygen går over i blodet
mellomgulv # mellomgulvet # Den viktigste muskelen når du puster
`, { o: { alt: "Lungene med luftrøret og mellomgulvet" }, om: "lungene", hint: "Følg lufta fra halsen og helt ut i lungene." });
const omD = delene("blodomlop", `
lunger # lungene # Her får blodet nytt oksygen
hjerte # hjertet # Pumper blodet rundt i hele kroppen
arterier # arteriene # Årer som fører blodet bort fra hjertet
vener # venene # Årer som fører blodet tilbake til hjertet
kapillar # hårrørene # De tynneste årene, der oksygen går ut til cellene # 2345
`, { o: { alt: "Blodets vei gjennom hjertet, lungene og kroppen" }, om: "blodomløpet", hint: "Rødt viser blod med mye oksygen, og blått viser blod med lite." });
FIG.h_puls = () => F.soyler([["Sitter", 82, "bla"], ["Går", 108, "gronn"], ["Løper", 168, "rod"], ["2 min etter", 104, "oransje"]], { over: true, enhet: "slag i minuttet" });
tenkt("h_puls");
FIG.h_luft = () => F.tabell([["Gass", "Luft du puster inn", "Luft du puster ut"], ["Oksygen", "21 %", "16 %"], ["Karbondioksid", "nesten 0 %", "4 %"], ["Nitrogen", "78 %", "78 %"]]);
FIG.h_tren = () => F.tabell([["Uke", "Puls i ro", "Puls etter 1 min løping"], ["1", "86", "174"], ["5", "82", "165"], ["10", "78", "157"]]);
tenkt("h_tren");
FIG.h_dyr = () => F.tabell([["Dyr", "Slag i minuttet i ro"], ["Mus", "ca. 600"], ["Katt", "ca. 130"], ["Voksent menneske", "ca. 70"], ["Hest", "ca. 35"]]);
FIG.h_omlop = () => F.bilde("blodomlop", { alt: "Blodets vei gjennom hjertet, lungene og kroppen" });
const HJ = {
  p: (n, r) => { const s = r.av(n < 3 ? [30, 30, 20] : [15, 10, 20, 30]), g = 60 / s, a = Math.round(r.hel(75, 170) / g); return { type: "tall", sp: `Du teller **${a} slag** på **${s} sekunder**. Hva er pulsen, altså antall slag på **ett minutt**?`, svar: a * g, enhet: "slag i minuttet", hint: `Hvor mange ganger får ${s} sekunder plass i 60 sekunder?`, losning: `60 : ${s} = ${g}. Da regner vi ${a} · ${g} = **${a * g} slag i minuttet**.` }; },
  d: (n, r) => { const P = [["sitter", 82], ["går", 108], ["løper", 168]], [a, b] = r.trekk(P, 2).sort((x, y) => y[1] - x[1]); return { type: "tall", sp: `Hvor mange **flere** slag i minuttet slår hjertet når eleven ${a[0]}, enn når eleven ${b[0]}?`, fig: FIG.h_puls(), svar: a[1] - b[1], enhet: "slag", hint: "Les av de to søylene, og trekk fra.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]} slag** flere i minuttet.` }; },
  s: (n, r) => { const v = r.av([
    ["puls", "En elev på 10 år skal varme opp. Still inn hvor hardt eleven jobber, til pulsen er mellom **120 og 135**.", { i: 0, a: 10 }, ["i"], { puls: [120, 135] }, { i: 35 }, "Da jobber eleven omtrent en tredel så hardt som mulig. Musklene trenger mer oksygen, og hjertet slår fortere."],
    ["puls", "En elev på 10 år spurter! Still inn til pulsen er **over 180**.", { i: 10, a: 10 }, ["i"], { puls: [180, 210] }, { i: 90 }, "Når du spurter, trenger musklene svært mye oksygen. Hjertet må slå mye fortere."],
    ["pust", "Kroppen trenger **24 liter luft** i minuttet. Still inn hvor mye og hvor ofte du puster.", { v: .5, f: 16 }, ["v", "f"], { minutt: [23.5, 24.5] }, { v: 1, f: 24 }, "For eksempel 1 liter i hvert pust, 24 ganger i minuttet. 1 · 24 = 24 liter. Du kan puste dypere, oftere eller begge deler."],
    ["pust", "Du sitter rolig og puster **16 ganger** i minuttet. Still inn hvert pust så du får **8 liter** luft i minuttet.", { v: 1.5, f: 16 }, ["v"], { minutt: [7.9, 8.1] }, { v: .5 }, "0,5 liter i hvert pust, 16 ganger: 0,5 · 16 = 8 liter."]
  ].slice(0, n < 3 ? 2 : 4)); return { type: "sim", sp: v[1], sim: v[0], start: v[2], vis: v[3], maal: v[4], riktige: v[5], avlesning: n < 4 || v[0] === "pust" ? undefined : false, hint: v[0] === "puls" ? "Dra i glideren, og følg med på hjertet." : "Luft per minutt er luft i hvert pust ganger antall pust.", losning: v[6] }; },
  f: (n, r) => { const [t, h, l] = r.av([["Hjertet er en [muskel|knokkel|kjertel] som [pumper|lager|renser] blodet rundt i kroppen.", "Hva kan trekke seg sammen?", "Hjertet er en muskel. Den trekker seg sammen og presser blodet ut i årene."], ["I lungene får blodet [oksygen|sukker] og blir kvitt [karbondioksid|næring].", "Hva puster du inn, og hva puster du ut?", "Oksygen går fra lufta til blodet, og karbondioksid går motsatt vei."], ["Når du løper, slår hjertet [fortere|saktere] fordi musklene trenger mer [oksygen|karbondioksid].", "Hva skjer med pulsen i en spurt?", "Musklene bruker mye energi. Da må blodet komme oftere med oksygen og næring."], ["Når du puster inn, trekker mellomgulvet seg [ned|opp], og lungene blir [større|mindre].", "Hva må skje for at lufta skal få plass?", "Mellomgulvet er en muskel under lungene. Når den strammes, går den ned og gir plass."], ["Venstre side av hjertet pumper blodet til [hele kroppen|lungene]. Høyre side pumper det til [lungene|hele kroppen].", "Hvilken side har den tykkeste veggen?", "Venstre side må sende blodet lengst og har derfor den tykkeste muskelen."], ["Arterier fører blodet [bort fra|tilbake til] hjertet. Vener fører det [tilbake til|bort fra] hjertet.", "Arterie begynner på a. Det gjør «av sted» også.", "Arterier av sted, vener vender tilbake."]].slice(0, n < 3 ? 4 : 6)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; },
  r: rekkene(`
12 # Følg lufta når du puster inn. # Nesen|Strupehodet|Luftrøret|De små luftrørene|Lungeblærene # Rørene blir mindre og mindre. # Luftrøret deler seg som et tre. Ytterst sitter lungeblærene.
234 # Følg oksygenet fra lufta til en muskel. # Lufta kommer inn i lungeblærene|Oksygenet går over i blodet|Blodet kommer til hjertet|Hjertet pumper blodet ut|Muskelen tar imot oksygenet # Hvor må blodet innom før det sendes ut i kroppen? # Fra lungene går blodet alltid tilbake til hjertet først. Så pumpes det ut i kroppen.
345 # Følg blodet. Begynn når det kommer tilbake fra kroppen. # Høyre forkammer|Høyre hjertekammer|Lungene|Venstre forkammer|Venstre hjertekammer|Kroppen # Høyre side sender blodet til lungene. # Blodet går gjennom hjertet to ganger på én runde: først på høyre side, så på venstre.
345 # Hva skjer når du begynner å løpe? Sett det i rekkefølge. # Musklene jobber hardere|Musklene bruker mer oksygen|Hjertet slår fortere, og du puster raskere|Mer blod og oksygen når fram til musklene # Hva er det som starter det hele? # Musklene trenger mer, og hjertet og lungene svarer på det. Slik virker organene sammen.
`)
};
const hjK = kurvene(["Hjertet", "Lungene", "Blodet"], `
0 # Er en muskel som pumper # Hjertet er en muskel som aldri tar pause. # 1234
0 # Har fire rom # To forkamre og to hjertekamre. # 2345
0 # Lager lyden du hører med et stetoskop # Lyden kommer når klaffene lukker seg. # 345
0 # Er omtrent så stort som en knyttet hånd # Hånden din er et godt mål på ditt eget hjerte. # 1234
1 # Har millioner av små blærer # Lungeblærene gir en enorm overflate. # 2345
1 # Fylles med luft # Du har én på hver side av brystet. # 123
1 # Her går oksygen over i blodet # Det skjer gjennom den tynne veggen i lungeblærene. # 2345
1 # Blir større når mellomgulvet strammes # Da trekkes lufta inn. # 345
2 # Frakter oksygen og næring # Det er kroppens frakterute. # 1234
2 # Inneholder røde og hvite celler # De røde frakter oksygen, de hvite kjemper mot sykdom. # 2345
2 # Tetter hull når du får et sår # Blodplatene klumper seg og lager skorpe. # 345
2 # Henter avfall hos cellene # Karbondioksid blir fraktet til lungene. # 345
`, { sp: "Hører det til hjertet, lungene eller blodet?", en: t => `**${t}**\n\nHva passer det på?`, alle: navn => `Hva stemmer om **${navn.toLowerCase()}**?`, hint: "Hvem pumper, hvem tar inn luft, og hvem frakter?" });
const hjQ = lesQ(`
12 # Hva er jobben til hjertet? # Pumpe blodet rundt i kroppen # Lage mat til kroppen|Puste inn luft ~ Det gjør lungene.|Tenke og huske ~ Det gjør hjernen. # Hjertet er en muskel som slår dag og natt, også når du sover. # Hva kjenner du når du holder fingrene mot halsen?
12 # Hva er **puls**? # Hvor mange ganger hjertet slår i minuttet # Hvor mange ganger du puster i minuttet ~ Det heter pustefrekvens.|Hvor mye blod du har|Hvor sterk du er # Du kan kjenne pulsen på halsen eller håndleddet. # Hva er det som dunker?
12 # Hva henter kroppen fra lufta du puster inn? # Oksygen # Karbondioksid ~ Den vil kroppen bli kvitt.|Nitrogen ~ Det er mest av den, men den går rett ut igjen.|Sukker ~ Det kommer fra maten. # Cellene bruker oksygen for å få energi ut av maten. # Hvilken gass lager plantene til oss?
12 # Hvor i kroppen sitter hjertet? # Midt i brystet, litt mot venstre # Helt til venstre, under armen ~ Mange peker der, men det sitter nesten midt i.|I magen|Helt til høyre # Det ligger mellom lungene, og spissen peker mot venstre. # Hvor kjenner du slagene best?
23 # Hvorfor slår hjertet fortere når du løper? # Musklene trenger mer oksygen og næring # Hjertet blir redd for å falle ut|Beina pumper blodet i stedet ~ Hjertet gjør fortsatt jobben.|Blodet blir tynnere # Blodet må komme oftere med oksygen og næring og ta med seg avfallet. # Hva er det musklene bruker mer av?
23 # Er blodet i venene blått? # Nei, det er mørkerødt # Ja, det er blått til det møter luft ~ Det er en myte. Blod er alltid rødt.|Ja, men bare hos voksne|Nei, det er grønt # Årene **ser** blå ut gjennom huden på grunn av lyset. På tegninger bruker vi blått for å vise blod med lite oksygen. # Hvilken farge har blodet når du skraper deg?
23 # Hva skjer i lungeblærene? # Oksygen går inn i blodet, karbondioksid går ut # Blodet blir pumpet ut i kroppen ~ Det gjør hjertet.|Lufta blir til blod ~ Lufta blir ikke til blod. Oksygenet blir med blodet.|Maten blir delt opp ~ Det skjer i fordøyelsen. # Veggen er så tynn at gassene slipper gjennom. # Hva er byttet som skjer mellom luft og blod?
23 # Hvorfor er det så mange små blærer i lungene, og ikke to store poser? # Da blir overflaten mye større # Da veier lungene mindre|Da kan vi holde pusten evig|Da blir lufta varmere # Større overflate betyr at mer oksygen kan gå over i blodet på én gang. Det er samme triks som i tarmen. # Husk tarmtottene. Hvorfor er de der?
34 # Hva viser tabellen om lufta du puster ut? # Den har fortsatt oksygen i seg # Den er helt uten oksygen ~ Se på tabellen. Det er 16 % igjen.|Den er bare karbondioksid ~ Bare 4 % er karbondioksid.|Den er helt lik lufta du puster inn # Bare noe av oksygenet blir tatt opp. Derfor kan man hjelpe andre med å blåse luft inn i lungene deres. # Hvor mange prosent oksygen er det i lufta ut? # h_luft
34 # Hvilken gass er det **like mye** av i lufta inn og ut? # Nitrogen # Oksygen|Karbondioksid|Alle tre # Kroppen bruker ikke nitrogenet i lufta. Det går inn og ut igjen. # Sammenlign de to kolonnene, rad for rad. # h_luft
34 # Hva forteller søylen «2 min etter»? # Pulsen er på vei ned igjen # Pulsen er lavere enn da eleven satt ~ 104 er høyere enn 82.|Pulsen er høyest nå ~ Den er høyest når eleven løper.|Hjertet har stoppet # Etter to minutter er pulsen 104. Den er ikke helt nede på 82 ennå. # Sammenlign med «Sitter» og «Løper». # h_puls
34 # Hvorfor er veggen tykkest i venstre hjertekammer? # Det må pumpe blodet ut i hele kroppen # Det må pumpe blodet til lungene ~ Det er høyre side som gjør det, og lungene ligger like ved.|Det lagrer blodet om natta|Det er der maten kommer inn # Lang vei krever mye kraft. Jo tykkere muskel, jo mer kraft. # Hvilken side har den lengste veien?
45 # En klasse løp litt hver uke i ti uker. Hva viser tabellen? # Hjertet deres klarer jobben med færre slag # Hjertet deres er blitt svakere ~ Det er motsatt. Et sterkt hjerte pumper mer i hvert slag.|Pulsen økte uke for uke|Løping påvirker ikke hjertet # Pulsen falt både i ro og etter løping. Hjertet er en muskel og blir sterkere når du bruker det. # Går tallene opp eller ned nedover i tabellen? # h_tren
45 # Hva er mønsteret i tabellen over dyr? # Små dyr har raskere puls enn store # Store dyr har raskere puls enn små ~ Sammenlign musa og hesten.|Alle dyr har lik puls|Bare mennesker har puls # Små dyr mister varme fort og må bruke mye energi hele tiden. Da må hjertet slå fort. # Sorter dyrene etter størrelse. # h_dyr
45 # Røyking skader veggene i lungeblærene, så det blir færre og større blærer. Hva fører det til? # Mindre oksygen kommer over i blodet # Mer oksygen kommer over i blodet ~ Overflaten blir mindre når det blir færre blærer.|Hjertet kan ta seg en pause|Lungene blir til muskler # Mindre overflate gir mindre oksygen. Da blir man fort andpusten. # Hva skjer med overflaten?
45 # Hvordan virker lungene, hjertet og blodet sammen? # Lungene gir blodet oksygen, og hjertet pumper det ut # Hjertet lager oksygen, og lungene pumper blodet ~ Her er jobbene byttet om.|Blodet pumper seg selv, og hjertet varmer det|Lungene lager blodet, og hjertet renser det # Ett organ alene klarer ikke jobben. Sammen er de et **organsystem**. # Hvem henter, hvem frakter, og hvem pumper?
5 # Dere vil finne ut om musikk gjør at pulsen går opp. Hva bør dere gjøre? # Måle hver elev både med og uten musikk # Måle bare med musikk på ~ Da har dere ingenting å sammenligne med.|La halvparten løpe mens de hører på ~ Da vet dere ikke om det er løpingen eller musikken.|Spørre hva de tror # Bare musikken skal være forskjellig. Alle bør sitte rolig og måles likt begge gangene. # Hva skal dere sammenligne?
5 # Fire elever teller pulsen til den samme eleven i 15 sekunder. De får 21, 20, 21 og 12. Hva er mest sannsynlig? # Den siste telte feil # Hjertet slo saktere for den siste|Alle fire telte feil|Pulsen er 12 i minuttet ~ Det er 15 sekunder. Vi må gange med 4. # Tre målinger er nesten like, og én skiller seg ut. Da bør de måle på nytt. # Hvilket tall passer ikke med de andre?
5 # På toppen av et høyt fjell er det mindre oksygen i hvert pust. Hva gjør kroppen? # Puster raskere og øker pulsen # Puster saktere og senker pulsen ~ Da ville den fått enda mindre oksygen.|Slutter å bruke oksygen|Får oksygen fra maten i stedet # Kroppen må hente og frakte mer luft og blod for å få nok oksygen til cellene. # Hva gjør du når du trenger mer oksygen i en spurt?
`), hjP = lesP(`
12 # Hjertet er en muskel # Hjertet er en knokkel
12 # Lungene henter oksygen fra lufta # Lungene henter oksygen fra maten
123 # Pulsen øker når du løper # Pulsen synker når du løper
123 # Hjertet slår også når du sover # Hjertet tar pause når du sover
234 # Blodet er alltid rødt # Blodet er blått inne i kroppen
234 # Mellomgulvet er en muskel # Mellomgulvet er en blodåre
345 # Blodet går gjennom hjertet to ganger på én runde # Blodet går gjennom hjertet én gang på én runde
345 # Lufta du puster ut, har fortsatt oksygen i seg # Lufta du puster ut, er uten oksygen
45 # Hjertet blir sterkere når du trener # Hjertet blir slitt ut når du trener
45 # Røde blodceller frakter oksygen # Hvite blodceller frakter oksygen
`);
femte({
  id: "nf5-hjerteoglunger", kap: "Kroppen", navn: "Hjertet og lungene", ikon: "🫀", om: "Pumpa og blåsebelgen som gir hver celle det den trenger.",
  forklar: () => [
    { t: "Legg to fingre på siden av halsen. Kjenner du dunkingen? Det er **hjertet** ditt. Det er en muskel, omtrent så stor som den knyttede hånden din, og det slår over 100 000 ganger i døgnet.", f: F.bilde("hjerte", { navn: ["muskel", "aorta"] }) },
    { t: "Hvorfor må det slå? Hver eneste celle i kroppen trenger **oksygen** og **næring**, hele tiden. Det er **blodet** som frakter det, og hjertet er pumpa." },
    { t: "Oksygenet kommer fra lufta. Trykk på delene, og følg lufta ned i **lungene**. Rørene deler seg som et tre, og ytterst sitter millioner av små **lungeblærer**.", f: F.bilde("lunger", { utforsk: true }) },
    { t: "Veggen i lungeblæra er så tynn at gassene slipper gjennom. **Oksygen** går fra lufta til blodet. **Karbondioksid** går motsatt vei, og det puster du ut.", f: F.bilde("alveole", { navn: ["oksygen", "karbondioksid", "vegg"] }) },
    { t: "Hjertet er to pumper i én. **Høyre side** sender blodet til lungene. **Venstre side** sender det ut i hele kroppen. (Høyre side er til venstre på tegningen, som når noen står foran deg.)", f: F.bilde("hjerte", { navn: ["hkammer", "vkammer", "skillevegg"] }) },
    { t: "Følg pilene rundt. Rødt betyr mye oksygen, og blått betyr lite. Det er bare for at vi skal se forskjell! Ekte blod er **aldri blått**. Med lite oksygen er det mørkerødt.", f: F.bilde("blodomlop", { navn: ["lunger", "hjerte", "arterier", "vener"] }) },
    { t: "Hva skjer når du løper? Dra i «Hvor hardt», og se på **pulsen**: antall slag i minuttet. Musklene trenger mer oksygen, så hjertet slår fortere.", f: F.sim("puls", { i: 0, a: 10 }) },
    { t: "Husk: **Lungene henter oksygen. Blodet frakter det. Hjertet pumper.** Hjertet er en muskel, og den blir sterkere når du er i bevegelse." }
  ],
  oppgave: blanding(["alorqqqftv", "abloqqqfprtks", "bjLoqqqprdstf", "bjLqqqqprtdskKf", "qqqqqpprskjtK"], { a: hjD.t, b: hjD.g, j: hjD.j, l: luD.t, L: luD.j, o: (n, r) => r.av([omD.t, omD.s, omD.j].slice(0, n < 2 ? 1 : 3))(n, r), p: HJ.p, d: HJ.d, s: HJ.s, f: HJ.f, r: HJ.r, k: hjK.s, K: hjK.f, v: hjK.v, q: spm(hjQ, "Lungene henter, blodet frakter, hjertet pumper."), t: sanne(hjP, "Lungene henter, blodet frakter, hjertet pumper.") }),
  rask: raskAv(`
Pumper blodet # hjertet
Henter oksygen fra lufta # lungene
Slag i minuttet # puls
Gass kroppen trenger # oksygen
Gass du puster ut # karbondioksid
Små blærer i lungene # lungeblærer
Pustemuskel under lungene # mellomgulvet
Årer bort fra hjertet # arterier
Årer til hjertet # vener
Rom i hjertet # fire
`)
});

/* ---------- Sansene ---------- */
const oyD = delene("oye", `
hornhinne # hornhinnen # Den klare ruta helt foran på øyet
pupill # pupillen # Hullet der lyset går inn
iris # regnbuehinnen # Den fargede ringen som gjør hullet stort eller lite
linse # linsen # Bøyer lyset så bildet blir skarpt
netthinne # netthinnen # Her sitter sansecellene som fanger lyset
nerve # synsnerven # Sender beskjeder fra øyet til hjernen
`, { o: { alt: "Et øye sett fra siden, åpnet" }, om: "øyet", hint: "Følg lyset forfra og innover i øyet." });
const orD = delene("ore", `
ytre # det ytre øret # Fanger opp lyden og sender den innover
gang # øregangen # En trang gang der ørevoks beskytter
trommehinne # trommehinnen # En tynn hinne som skjelver når lyden treffer den
snegle # sneglehuset # Her blir skjelvingene til beskjeder til hjernen
buegang # buegangene # Hjelper deg å holde balansen # 2345
nerve # hørselsnerven # Sender beskjedene videre til hjernen
`, { o: { alt: "Øret, åpnet så vi ser innover" }, om: "øret", hint: "Følg lyden utenfra og innover." });
const huD = delene("hud", `
overhud # overhuden # Det ytterste laget, som beskytter resten
svette # svettekjertelen # Lager væske som kjøler deg ned
folelegeme # følelegemet # Sansecelle som kjenner lett berøring
trykk # trykklegemet # Sansecelle som kjenner hardt trykk
underhud # underhuden # Fettlag som holder på varmen
haar # et hår # Kjenner når noe kommer nær huden, og holder på varmen
`, { o: { alt: "Et snitt gjennom huden" }, om: "huden", hint: "Se etter hvor dypt i huden delen ligger." });
const pup = (x, r, m) => `<ellipse cx="${x}" cy="62" rx="72" ry="42" fill="#fff" stroke="#3b2a20" stroke-width="3.5"/><circle cx="${x}" cy="62" r="34" fill="#4a90c2" stroke="#234d6e" stroke-width="2.5"/><circle cx="${x}" cy="62" r="${r}" fill="#101018"/><circle cx="${x + 10}" cy="50" r="5" fill="#fff"/>` + F.tx(x, 130, m, { s: 18 });
FIG.sa_pup = () => F.svg(340, 142, pup(86, 9, "A") + pup(254, 25, "B"));
FIG.sa_strek = () => { const L = (y, v) => F.linje(80, y, 260, y, { b: 3.5 }) + [[80, 1], [260, -1]].map(([x, s]) => F.linje(x, y, x + s * v * 22, y - 18, { b: 3.5 }) + F.linje(x, y, x + s * v * 22, y + 18, { b: 3.5 })).join(""); return F.svg(340, 130, L(32, 1) + L(98, -1) + F.tx(24, 38, "A", { s: 18 }) + F.tx(24, 104, "B", { s: 18 })); };
FIG.sa_nese = () => F.soyler([["Med åpen nese", 9, "gronn"], ["Med klype på nesa", 3, "oransje"]], { over: true, enhet: "riktige svar av 10 smaksprøver" });
tenkt("sa_nese");
FIG.sa_to = () => F.tabell([["Sted på kroppen", "Omtrent så langt må det være mellom to tupper før du kjenner to"], ["Fingertuppen", "3 mm"], ["Håndflaten", "10 mm"], ["Underarmen", "35 mm"], ["Ryggen", "40 mm"]]);
FIG.sa_lyd = () => F.soyler([["Hvisking", 30, "gronn"], ["Vanlig prat", 60, "gronn"], ["Støvsuger", 75, "gul"], ["Konsert", 100, "rod"]], { over: true, enhet: "desibel (dB), omtrent" });
const saK = kurvene(["Synet", "Hørselen", "Lukt og smak", "Følesansen"], `
0 # Pupillen blir liten i sterkt lys # Pupillen er hullet der lyset går inn i øyet. # 1234
0 # Netthinnen fanger lyset # Den ligger bakerst i øyet. # 2345
0 # Du ser at himmelen er rød # Sanseceller i øyet skiller farger. # 123
1 # Trommehinnen skjelver # Lyden er skjelvinger i lufta, og trommehinnen skjelver med. # 1234
1 # Beskjeden blir laget i sneglehuset # Sneglehuset ligger inne i øret. # 345
1 # Du merker at en bil kommer bakfra # Ørene virker i alle retninger, også der du ikke ser. # 1234
2 # Du kjenner at melka er sur # Tunga og nesa jobber sammen. # 123
2 # Små molekyler i lufta når øverst i nesehulen # Der sitter sansecellene for lukt. # 345
2 # Sanseceller ligger samlet i små løker på tunga # De heter smaksløker. # 2345
3 # Du kjenner at badevannet er for varmt # Huden har sanseceller for varme og kulde. # 123
3 # Du kjenner et insekt på armen # Huden har sanseceller for lett berøring. # 1234
3 # Du finner nøkkelen i lomma uten å se # Fingertuppene har svært mange sanseceller. # 2345
`, { sp: "Hvilken sans er det?", en: t => `**${t}**\n\nHvilken sans er det?`, alle: navn => `Hva hører til **${navn.toLowerCase()}**?`, hint: "Er det øyet, øret, nesa og tunga eller huden som er i arbeid?" });
const SA = {
  r: rekkene(`
123 # Følg lyset inn i øyet. # Hornhinnen|Pupillen|Linsen|Netthinnen|Synsnerven # Begynn helt foran på øyet. # Lyset går gjennom hornhinnen, pupillen og linsen og treffer netthinnen. Synsnerven sender beskjeden til hjernen.
234 # Følg lyden inn i øret. # Øregangen|Trommehinnen|De tre små beina|Sneglehuset|Hørselsnerven # Hva er det lyden treffer innerst i øregangen? # Trommehinnen skjelver, de små beina fører skjelvingene videre, og sneglehuset lager beskjeder til hjernen.
345 # Du tar på noe varmt. Sett det som skjer, i rekkefølge. # Huden blir varm|Sansecellene i huden merker det|Nerven sender en beskjed|Hjernen forstår at det er varmt # Hvor blir varmen merket først? # Sansecellene merker det, nerven sender beskjeden, og hjernen tolker den. (Hånden rykker ofte til seg selv før du har tenkt, som en refleks.)
1234 # Hvordan lukter du en blomst? # Blomsten slipper ut duftstoffer|Lufta tar dem med inn i nesa|Sansecellene øverst i nesa merker dem|Hjernen kjenner igjen lukten # Hva må komme fra blomsten til nesa? # Lukt er bittesmå molekyler fra blomsten. De må helt inn i nesa for at du skal merke dem.
`),
  f: (n, r) => { const [t, h, l] = r.av([["I et mørkt rom blir pupillen [stor|liten], så mer [lys|lyd|luft] slipper inn.", "Når trenger øyet mest hjelp?", "Pupillen åpner seg i mørket og lukker seg i sterkt lys."], ["Sansecellene sender beskjeder gjennom [nervene|blodårene] til [hjernen|hjertet].", "Hva er kroppens ledninger?", "Hjernen setter sammen beskjedene, så du forstår hva du ser, hører og kjenner."], ["Lyd er [skjelvinger|farger|små dyr] i lufta. De får [trommehinnen|netthinnen] til å skjelve.", "Hva skjer med en tromme når du slår på den?", "Trommehinnen virker som skinnet på en tromme."], ["Når du er forkjølet, smaker maten [mindre|mer] fordi du ikke [lukter|ser] den så godt.", "Hva er tett når du er forkjølet?", "Mye av det vi kaller smak, er egentlig lukt."], ["[Regnbuehinnen|Netthinnen] er den fargede delen av øyet. Den styrer størrelsen på [pupillen|øret].", "Hvilken farge har øynene dine?", "Regnbuehinnen er en ring av små muskler."], ["Du kan smake søtt, surt, salt, bittert og [umami|varmt|mykt] på [hele tunga|bare tuppen av tunga].", "Den femte smaken finner du i ost og tomat.", "Det gamle kartet med faste plasser for hver smak er feil."]].slice(0, n < 3 ? 4 : 6)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; },
  g: (n, r) => { const a = r.hel(5, 9), b = r.hel(1, 4), k = r.av([10, 20]); return { type: "tall", sp: `I en smakstest får dere **${k} prøver**. Med åpen nese blir **${a + (k - 10)}** riktige. Med klype på nesa blir **${b}** riktige. Hvor mange **flere** ble riktige med åpen nese?`, svar: a + k - 10 - b, enhet: "prøver", hint: "Trekk det minste tallet fra det største.", losning: `${a + k - 10} − ${b} = **${a + k - 10 - b}**. Nesa hjelper altså tunga mye.` }; },
  s: delene("smaker", `
sott # søtt # Smaken av sukker, for eksempel i frukt og honning
surt # surt # Smaken av syre, for eksempel i sitron
salt # salt # Smaken i potetgull og sjøvann
bittert # bittert # Smaken i kaffe. Den kan advare mot gift
umami # umami # Den fyldige smaken i ost, sopp og kjøtt
`, { o: { alt: "Et jordbær, en sitron, en saltbøsse, en kopp kaffe og en sopp" }, om: "smakene", jobb: "Hvilken av de fem smakene er dette?", hva: "Hvilken smak viser bildet med spørsmålstegnet?", stem: "Hva stemmer om smaken med spørsmålstegnet?", trykk: x => `Trykk på maten som smaker **${x}**.`, hint: "Tenk på hvordan maten på bildet smaker." })
};
const saQ = lesQ(`
12 # Hvilken del av kroppen forstår hva du ser? # Hjernen # Øynene ~ Øynene fanger lyset, men det er hjernen som lager bildet av det.|Hjertet|Pupillen ~ Den er bare et hull der lyset går inn. # Sansene sender beskjeder, og hjernen tolker dem. # Hvor går synsnerven?
12 # Hva er **pupillen**? # Et hull som slipper inn lys # En svart prikk som er malt på øyet ~ Den ser svart ut fordi det er mørkt inni øyet.|Den fargede ringen i øyet ~ Det er regnbuehinnen.|Et bein i øret # Pupillen ser svart ut, akkurat som åpningen til en mørk hule. # Hvordan kommer lyset inn i øyet?
12 # Hvorfor smaker maten mindre når du er tett i nesa? # Mye av smaken er egentlig lukt # Tunga blir også forkjølet ~ Den virker som før.|Maten blir kaldere|Tennene blir følsomme # Når nesa er tett, når ikke duftstoffene fram til sansecellene. # Hva er det som ikke virker så godt når du er tett?
12 # Hva skjer med trommehinnen når du hører en lyd? # Den skjelver # Den lyser|Den blir større og større|Den lager lyden ~ Lyden kommer utenfra. # Lyd er skjelvinger i lufta. De får trommehinnen til å skjelve i samme takt. # Tenk på skinnet på en tromme.
23 # Hvilket øye er i et **mørkt** rom? # B # A ~ Liten pupill slipper inn lite lys. Det passer i sterkt lys.|Begge|Ingen av dem # I mørket åpner pupillen seg og slipper inn så mye lys som mulig. # Når trenger øyet å slippe inn mest lys? # sa_pup
23 # Stemmer det at du bare kan smake søtt på tuppen av tunga? # Nei, du kan smake alt over hele tunga # Ja, hver smak har sin egen plass ~ Det gamle «smakskartet» er feil. Prøv selv med litt sukker!|Ja, men bare hos barn|Nei, søtt smaker du med ganen alene # Smaksløkene kjenner igjen alle de fem smakene, uansett hvor på tunga de sitter. # Prøv å legge litt sukker lenger bak på tunga.
23 # Hvorfor blir du svimmel når du har snurret rundt? # Væsken i buegangene beveger seg fortsatt # Øynene er blitt tørre|Trommehinnen har sprukket|Hjertet har stoppet litt # Buegangene i øret er fulle av væske og hjelper deg med balansen. Væsken fortsetter å skvulpe når du stopper. # Hvilket organ hjelper deg med balansen?
23 # Hvordan kan du best ta vare på hørselen? # Skru ned lyden og ta pauser # Rense øregangen med pinner ~ Ikke stikk noe inn i øret. Det kan skade trommehinnen.|Høre på høy musikk, så ørene blir trent ~ Høy lyd kan ødelegge sansecellene for alltid.|Sove med lue # Sansecellene i sneglehuset vokser ikke ut igjen når de er ødelagt. # Hva tåler sansecellene dårlig?
34 # Hvilken strek er lengst, A eller B? Mål gjerne med en papirkant. # De er like lange # A|B ~ Den ser lengst ut, men mål den!|Det går ikke an å måle # Øynene ser strekene riktig, men hjernen blir lurt av pilene i endene. Det heter et synsbedrag. # Ikke stol på det du tror. Mål! # sa_strek
34 # Hva viser smakstesten? # Nesa er viktig for hva vi synes maten smaker # Tunga virker bare når nesa er lukket ~ Det ble færre riktige med klype.|Lukt har ingenting med smak å gjøre ~ Se på forskjellen: 9 og 3.|Klypa gjorde at flere svarte riktig # Med åpen nese ble 9 av 10 riktige, med klype bare 3. # Hva var det eneste som var forskjellig? # sa_nese
34 # Hvor på kroppen kjenner du best at det er **to** tupper? # På fingertuppen # På ryggen ~ Der må det være 40 mm mellom dem.|På underarmen|På håndflaten ~ Den er god, men ikke best. # På fingertuppen holder det med 3 mm. Der sitter sansecellene svært tett. # Lite tall betyr at du kjenner små forskjeller. # sa_to
34 # Lyd på over 85 desibel kan skade hørselen hvis du hører på den lenge. Hvilken lyd i grafen er det? # Konserten # Støvsugeren ~ Den er på omtrent 75.|Vanlig prat ~ Den er på omtrent 60.|Hviskingen # En konsert kan være på 100 desibel. Da er det lurt med ørepropper. # Hvilken søyle er høyere enn 85? # sa_lyd
45 # Hvorfor leser blinde blindeskrift med fingertuppene og ikke med albuen? # Der sitter sansecellene tett # Fingertuppene er varmere ~ Varme hjelper ikke til å skille små prikker.|Albuen har ikke hud|Fingertuppene kan se ~ De kjenner, de ser ikke. # Prikkene i blindeskrift står med bare et par millimeter mellomrom. # Hvor på kroppen kan du kjenne to tupper som er nær hverandre?
45 # En hund lukter mye bedre enn oss. Hva er en god forklaring? # Den har flere luktesanseceller # Den har kald og våt nese hele dagen|Den puster aldri ut|Den ser lukten # En hund har mange ganger så mange luktesanseceller som et menneske. # Hva er det som fanger duftstoffene?
45 # Du sitter i et tog og toget ved siden av begynner å kjøre. Du føler at det er **du** som beveger deg. Hvorfor? # Hjernen tolker synet feil # Øynene slutter å virke|Setet flytter seg|Ørene lager bilder ~ Ørene hjelper med balansen, men lager ikke bilder. # Hjernen gjetter ut fra det øynene ser. Når du ser ned i bakken, forstår den at du står stille. # Hvem er det som gjetter?
5 # Dere skal teste om folk kjenner forskjell på eple og pære uten å lukte. Hva er viktigst at dere gjør? # Stenger for både syn og lukt # Forteller dem hva de får først ~ Da er det ingen test.|Lar dem se bitene først ~ Da gjetter de med øynene.|Gir den ene mye og den andre lite ~ Mengden må være lik. # Da er det bare smaken på tunga som er igjen. Bitene må også være like store og like harde. # Hvilke sanser må dere stenge ute?
5 # To elever sier at badevannet er 38 grader. Den ene synes det er varmt, den andre at det er kaldt. Hvordan er det mulig? # Den ene kom inn frosset, den andre var varm # Termometeret viser to tall|En av dem lyver ~ Begge kan ha rett i det de føler.|Vannet er varmere for den ene ~ Vannet er 38 grader for begge. # Huden kjenner **forskjeller** i temperatur. Derfor måler vi med termometer når vi vil vite det sikkert. # Hvordan kjennes lunkent vann når du har iskalde hender?
5 # Hvorfor sier vi at vi har **flere** enn fem sanser? # Vi merker også balanse og smerte # Vi har to øyne, to ører og to hender ~ De teller som én sans hver.|Noen har ekstra lange armer|Vi kan drømme # Du merker også hvor armene og beina er uten å se. De fem sansene er bare de mest kjente. # Hva kjenner du når du snubler eller slår deg?
`), saP = lesP(`
12 # Hjernen tolker det øynene ser # Øynene forstår alt alene
12 # Huden er et sanseorgan # Håret er det eneste sanseorganet i huden
123 # Pupillen blir liten i sterkt lys # Pupillen blir stor i sterkt lys
123 # Nervene sender beskjeder til hjernen # Blodårene sender beskjeder til hjernen
234 # Du kan smake søtt over hele tunga # Du kan bare smake søtt på tuppen av tunga
234 # Høy lyd kan skade sansecellene for alltid # Sansecellene i øret vokser alltid ut igjen
345 # Øret hjelper deg med balansen # Nesa hjelper deg med balansen
345 # Lukt og smak jobber sammen # Lukt og smak har ingenting med hverandre å gjøre
45 # Hjernen kan bli lurt av det vi ser # Det vi ser, er alltid helt riktig
45 # Vi har flere enn fem sanser # Vi har nøyaktig fem sanser og ikke flere
`);
femte({
  id: "nf5-sansene", kap: "Kroppen", navn: "Sansene", ikon: "👁️", om: "Øyet, øret, nesa, tunga og huden. Og hjernen som setter alt sammen.",
  forklar: () => [
    { t: "Se deg rundt. Hva ser du, hører du, lukter du og kjenner du akkurat nå? **Sansene** er kroppens måte å finne ut hva som skjer rundt den.", f: F.bilde("sanser", { navn: true }) },
    { t: "Alle sansene virker på samme måte: En **sansecelle** merker noe. En **nerve** sender beskjed. **Hjernen** tolker den. Uten hjernen ville du ikke forstått hva du så!", f: F.flyt(["Sansecelle", "Nerve", "Hjernen"]) },
    { t: "Slik ser du: Lyset går inn gjennom **pupillen**, blir bøyd i **linsen** og treffer **netthinnen**. Trykk på delene, og følg lyset innover.", f: F.bilde("oye", { utforsk: true }) },
    { t: "Pupillen er bare et hull. I sterkt lys (A) blir det lite, så øyet ikke blendes. I mørket (B) blir det stort. Prøv foran speilet med lyset av og på!", f: FIG.sa_pup() },
    { t: "Lyd er skjelvinger i lufta. **Trommehinnen** skjelver med, tre bittesmå bein fører det videre, og i **sneglehuset** blir det til beskjeder. Høy lyd ødelegger sansecellene **for alltid**. Så skru ned!", f: F.bilde("ore", { navn: ["trommehinne", "snegle", "nerve"] }) },
    { t: "Tunga kjenner fem smaker: søtt, surt, salt, bittert og umami. Kanskje du har hørt at de har hver sin plass på tunga? **Det er feil.** Du smaker alt over hele tunga.", f: F.bilde("smaker", { navn: true }) },
    { t: "Hold deg for nesa og smak på en eplebit. Mye av smaken forsvinner! Det vi kaller smak, er nemlig mest **lukt**. Se hvordan det gikk i en smakstest.", f: FIG.sa_nese() },
    { t: "**Huden** er ditt største sanseorgan. Den kjenner berøring, trykk, varme, kulde og smerte. Smerte er ikke gøy, men den advarer deg så du ikke skader deg mer.", f: F.bilde("hud", { navn: ["folelegeme", "trykk", "overhud"] }) },
    { t: "Husk: **Sansecelle, nerve, hjerne.** Hjernen kan bli lurt. Derfor måler forskere i stedet for å stole på det de tror de ser eller kjenner." }
  ],
  oppgave: blanding(["alsqqqtvfr", "abLsqqqtvkfr", "jJhqqqrtkfgL", "jJHqqqqrtkfK", "qqqqqjJHtrfK"], { a: oyD.t, b: oyD.g, j: oyD.j, l: orD.t, L: orD.g, J: orD.j, h: huD.g, H: huD.j, s: (n, r) => r.av([SA.s.t, SA.s.s])(n, r), r: SA.r, f: SA.f, g: SA.g, k: saK.s, K: saK.f, v: saK.v, q: spm(saQ, "Sansecelle, nerve, hjerne."), t: sanne(saP, "Sansecelle, nerve, hjerne.") }),
  rask: raskAv(`
Hullet der lyset går inn # pupillen
Den fargede ringen i øyet # regnbuehinnen
Fanger lyset bakerst i øyet # netthinnen
Skjelver når lyden kommer # trommehinnen
Hjelper med balansen # buegangene
Kjenner smaker på tunga # smaksløker
Største sanseorgan # huden
Tolker alle beskjedene # hjernen
Sender beskjeder # nerver
`)
});

/* ---------- Design: lage noe noen trenger ---------- */
const teD = delene("termos", `
kork # korken # Hindrer at varm luft og damp slipper ut
vakuum # tomrommet # Nesten ingen luft mellom veggene, så varmen kommer ikke gjennom
blank # den blanke veggen # Speiler varmen tilbake til drikken
ytter # den ytre veggen # Den du holder i. Den blir ikke varm
`, { o: { alt: "En termos, åpnet så vi ser inni" }, om: "termosen", hint: "Tenk på hvilken jobb hver del har for at drikken skal holde seg varm." });
const bruT = (x, y, type) => { const p = type === "flat" ? `<path d="M${x} ${y} Q${x + 70} ${y + 30} ${x + 140} ${y}" fill="none" stroke="#5b8bd0" stroke-width="5"/>` : `<path d="M${x} ${y}` + Array.from({ length: 14 }, (_, i) => `L${x + (i + 1) * 10} ${y - (i % 2 ? 0 : 14)}`).join("") + `" fill="none" stroke="#5b8bd0" stroke-width="4" stroke-linejoin="round"/>`; return `<rect x="${x - 26}" y="${y + 2}" width="40" height="54" rx="3" fill="#c2703d" stroke="#7a3f1c" stroke-width="2"/><rect x="${x + 126}" y="${y + 2}" width="40" height="54" rx="3" fill="#c2703d" stroke="#7a3f1c" stroke-width="2"/>` + p; };
const mynt = (x, y, n) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - i * 6}" rx="16" ry="5" fill="#f2c230" stroke="#9a7407" stroke-width="1.6"/>`).join("");
FIG.de_bru = () => F.svg(400, 140, bruT(34, 60, "flat") + mynt(104, 68, 2) + bruT(238, 60, "brett") + mynt(286, 43, 5) + mynt(326, 43, 5) + F.tx(104, 134, "A: flatt ark", { s: 15 }) + F.tx(308, 134, "B: brettet ark", { s: 15 }));
FIG.de_mynt = () => F.soyler([["Flatt ark", 4, "bla"], ["Kanter brettet opp", 22, "gronn"], ["Brettet som trekkspill", 48, "oransje"]], { over: true, enhet: "mynter brua tålte" });
FIG.de_sek = () => F.tabell([["Versjon", "Endring", "Så mye tåler sekken"], ["1", "tynn tråd i stroppene", "2 kg"], ["2", "tykk tråd i stroppene", "5 kg"], ["3", "tykk tråd og dobbel bunn", "8 kg"]]);
FIG.de_kopp = () => F.tabell([["Kopp", "Vann etter 20 min"], ["Uten noe rundt", "48 °C"], ["Med avispapir", "57 °C"], ["Med ull", "63 °C"]]);
FIG.de_spor = () => F.soyler([["Lett å åpne", 9, "gronn"], ["Fin farge", 3, "bla"], ["Får plass i sekken", 13, "oransje"], ["Har musikk", 1, "graa"]], { over: true, enhet: "elever som synes dette er viktigst for en matboks" });
tenkt("de_mynt", "de_sek", "de_kopp", "de_spor");
const deK = kurvene(["Behov", "Løsning", "Test"], `
0 # Bestefar får ikke opp lokket på glasset # Det er et problem noen har. # 12345
0 # Lillebror når ikke opp til lysbryteren # Det er et problem noen har. # 1234
0 # Sykkelen blir borte i mørket # Det er noe som trengs: å bli sett. # 2345
0 # Nøklene blir alltid borte # Det er et problem noen har. # 123
0 # En som sitter i rullestol, kommer ikke opp trappa # Det er et problem noen har. # 345
1 # En gummilapp som gir godt grep # Det er en idé som kan hjelpe. # 1234
1 # En rampe ved siden av trappa # Det er en idé som kan hjelpe. # 12345
1 # En krok med lys ved døra # Det er en idé som kan hjelpe. # 2345
1 # En lang pinne med krok i enden # Det er en idé som kan hjelpe. # 345
2 # Fem personer prøver å åpne glasset # Du finner ut om det virker. # 1234
2 # Vi måler hvor mange kilo hylla tåler # Du finner ut om det virker. # 12345
2 # Vi teller hvor ofte lykta slår seg av # Du finner ut om det virker. # 345
2 # Lillebror prøver, og vi ser hva som er vanskelig # Du lærer av at brukeren prøver. # 2345
`, { sp: "Er det et behov, en løsning eller en test?", en: t => `**${t}**\n\nEr det et behov, en løsning eller en test?`, alle: navn => ({ Behov: "Hva er **behov** som noen har?", "Løsning": "Hva er **løsninger**?", Test: "Hva er **tester**?" })[navn], hint: "Behov: et problem noen har. Løsning: en idé som hjelper. Test: vi finner ut om det virker." });
const deB = begreper(`
Behov # Noe en person trenger eller sliter med # 1234
Bruker # Den som skal bruke det du lager # 1234
Krav # Noe løsningen **må** klare # 2345
Skisse # Rask tegning av en idé # 1234
Prototype # En første utgave du kan prøve ut # 12345
Test # Prøve om det virker, og måle # 1234
Forbedring # Endring som gjør neste versjon bedre # 2345
Materiale # Stoffet du bygger av # 1234
`);
const maV = kurvene(["Gummi", "Glass", "Ull", "Metall"], `
0 # Dekk på sykkelen # Gummi gir godt grep og demper støt. # 1234
0 # Såle som ikke glir # Gummi gir godt grep. # 2345
0 # Strikk som skal strekkes og trekke seg sammen # Gummi er elastisk. # 345
1 # Vindu som slipper inn lys # Glass er gjennomsiktig og hardt. # 1234
1 # Krukke der du skal se innholdet # Glass er gjennomsiktig og tar ikke smak. # 2345
2 # Lue som holder på varmen # Ull er full av luft og isolerer godt. # 1234
2 # Varme votter # Ull er full av luft og isolerer godt. # 2345
3 # Stekepanne som skal lede varme fra plata # Metall leder varme godt og tåler høy varme. # 1234
3 # Ledning som skal lede strøm # Metaller som kobber leder strøm. # 2345
3 # Sterk ramme til en sykkel # Metall er sterkt og stivt. # 345
`, { sp: "Hvilket materiale passer best til jobben?", en: t => `**${t}**\n\nHvilket materiale passer best?`, alle: navn => `Hva passer det best å lage av **${navn.toLowerCase()}**?`, hint: "Tenk på hva materialet må tåle eller klare." });
const DE = {
  // Hvilken prototype oppfyller alle kravene?
  k: (n, r) => { const K = [r.hel(3, 6), r.hel(3, 6) * 100, r.hel(4, 9) * 10], god = [K[0] + r.hel(1, 3), K[1] - r.hel(1, 2) * 50, K[2] - r.hel(1, 3) * 5], l = [god]; for (let i = 0; i < 3; i++) { const p = [K[0] + r.hel(1, 4), K[1] - r.hel(1, 2) * 50, K[2] - r.hel(1, 3) * 5]; if (i === 0) p[0] = K[0] - r.hel(1, 2); if (i === 1) p[1] = K[1] + r.hel(1, 3) * 50; if (i === 2) p[2] = K[2] + r.hel(1, 4) * 5; l.push(p); } const m = r.bland(l.slice(0, n < 4 ? 3 : 4)).map((p, i) => ({ p, navn: "ABCD"[i] })), rett = m.find(x => x.p === god), hvorfor = p => p[0] < K[0] ? `tåler bare ${p[0]} kg` : p[1] > K[1] ? `veier ${p[1]} g, og det er for mye` : `koster ${p[2]} kr, og det er for dyrt`; return { type: "valg", sp: `${r.av(["En handlepose", "Et bærenett", "En gymbag", "En eske til leker"])} skal **tåle minst ${K[0]} kg**, **veie mindre enn ${K[1]} g** og **koste under ${K[2]} kr**. Hvilken prototype oppfyller **alle** kravene?`, fig: F.tabell([["Prototype", "Tåler", "Veier", "Koster"], ...m.map(x => [x.navn, x.p[0] + " kg", x.p[1] + " g", x.p[2] + " kr"])]), valg: m.map(x => "Prototype " + x.navn), svar: "Prototype " + rett.navn, hint: "Ta ett krav om gangen, og stryk dem som ikke klarer det.", losning: `**${rett.navn}** klarer alle tre kravene.\n` + m.filter(x => x !== rett).map(x => `${x.navn} ${hvorfor(x.p)}.`).join("\n") }; },
  // Poeng i en valgtabell
  p: (n, r) => { let P, S; do { P = [0, 1, 2].map(() => [r.hel(1, 5), r.hel(1, 5), r.hel(1, 5)]); S = P.map(p => p[0] + p[1] + p[2]); } while (new Set(S).size < 3); const N = ["Idé A", "Idé B", "Idé C"], b = S.indexOf(Math.max(...S)), tab = F.tabell([["", "Lett å bruke", "Sterk", "Billig"], ...P.map((p, i) => [N[i], ...p.map(String)])]); return r.sjanse(.6) ? { type: "valg", sp: "Gruppa gir hver idé fra 1 til 5 poeng. Hvilken idé får **flest poeng til sammen**?", fig: tab, valg: N, svar: N[b], hint: "Legg sammen de tre tallene på hver rad.", losning: P.map((p, i) => `${N[i]}: ${p.join(" + ")} = **${S[i]}**`).join("\n") } : { type: "tall", sp: `Gruppa gir hver idé fra 1 til 5 poeng. Hvor mange poeng får **${N[b]}** til sammen?`, fig: tab, svar: S[b], enhet: "poeng", hint: `Legg sammen tallene på raden til ${N[b]}.`, losning: `${P[b].join(" + ")} = **${S[b]} poeng**.` }; },
  g: (n, r) => { const m = r.hel(10, 30), a = r.hel(1, 4), b = r.hel(1, 4), t = [m - a, m + a + b, m - b]; return { type: "tall", sp: `Dere tester papirbrua tre ganger. Den tåler **${t[0]}**, **${t[1]}** og **${t[2]}** mynter. Hva er **gjennomsnittet**?`, svar: m, enhet: "mynter", hint: "Legg sammen de tre tallene, og del på 3.", losning: `${t.join(" + ")} = ${3 * m}\n${3 * m} : 3 = **${m} mynter**` }; },
  s: (n, r) => { const v = r.av([
    ["Du skal lage en liten båt. Finn en ting av et materiale som **flyter**.", { flyter: [1, 1] }, "korkpropp", ["ting"], "vann", "Kork, tre og hul plast flyter."],
    ["Du skal lage en bryter. Du trenger noe som **leder strøm**, men som **ikke er magnetisk**.", { leder: [1, 1], magnetisk: [0, 0] }, "kobbertrad", ["test", "ting"], "strom", "Kobbertråden og messingnøkkelen passer. De er metaller som leder strøm, men de er ikke magnetiske."],
    ["Du skal lage et anker til en lekebåt med kompass om bord. Det må **synke**, men det må **ikke** være noe magneter trekker på, for slikt kan forstyrre kompasset.", { magnetisk: [0, 0], flyter: [0, 0] }, "stein", ["test", "ting"], "vann", "Steinen passer. Den synker, og magneter trekker ikke på den. Glasskula, viskelæret, messingnøkkelen og kobbertråden klarer også begge kravene."]
  ].slice(0, n < 3 ? 1 : 3)); return { type: "sim", sp: v[0], sim: "materialtest", start: { test: v[4], ting: v[4] === "vann" ? r.av(v[2] === "stein" ? ["badeand", "trepinne"] : ["stein", "spiker"]) : r.av(["trepinne", "badeand", "korkpropp"]) }, vis: v[3], maal: v[1], riktige: { ting: v[2] }, hint: "Test tingene én for én. Husk alle kravene.", losning: v[5] }; },
  r: rekkene(`
12 # Sett stegene i rekkefølge når du skal lage noe nytt. # Finne et behov|Tegne ideer|Bygge en prototype|Teste den|Gjøre den bedre # Hva må du vite før du kan få en god idé? # Vi begynner alltid med behovet. Så tegner, bygger, tester og forbedrer vi.
234 # Dere skal lage en matboks for klassen. Sett det dere gjør, i rekkefølge. # Spørre elevene hva de trenger|Lage en liste med krav|Tegne flere forslag|Velge ett og bygge det i papp|La elevene prøve boksen # Hvem må dere høre på først? # Svarene fra brukerne blir til krav. Kravene hjelper dere å velge mellom forslagene.
345 # Lykta slukker når sykkelen humper. Sett arbeidet i rekkefølge. # Finne ut når den slukker|Gjette hva som er årsaken|Endre én ting|Teste på samme humpete vei|Sammenligne med før # Hva må dere vite før dere endrer noe? # Endrer dere bare én ting og tester på samme vei, vet dere om endringen hjalp.
`),
  f: (n, r) => { const [t, h, l] = r.av([["Vi begynner med [behovet|fargen|prisen] til [brukeren|butikken].", "Hvem skal bruke det vi lager?", "Vet vi hva brukeren trenger, blir det lettere å lage noe som hjelper."], ["En [prototype|skisse] er en første utgave vi kan prøve. En [skisse|prototype] er en rask tegning.", "Hvilken av dem kan du holde i hånda og teste?", "Først skisse på papir, så prototype."], ["Når testen viser en feil, bør vi [endre og teste på nytt|gi opp|skjule feilen].", "Hva gjør en oppfinner når noe ikke virker?", "Feil i en test er nyttig. Da vet vi hva neste versjon må klare."], ["Vi endrer [én ting|alt] om gangen. Da vet vi hva som [hjalp|var billigst].", "Det er samme regel som i et rettferdig forsøk.", "Endrer vi alt på en gang, vet vi ikke hvilken endring som virket."], ["Et godt krav kan [måles|males]. «Den skal tåle 5 kilo» er [bedre|dårligere] enn «den skal være sterk».", "Hvilket av kravene kan du teste?", "Da kan alle være enige om kravet er oppfylt eller ikke."]].slice(0, n < 3 ? 4 : 5)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: t, hint: h, losning: l }; }
};
const deQ = lesQ(`
12 # Hva bør du finne ut **først** når du skal lage noe til noen? # Hva de trenger # Hva det skal koste i butikken ~ Det kan være viktig senere.|Hvilken farge du liker best ~ Det er ikke du som skal bruke det.|Hvor stort papiret ditt er # Alt starter med behovet til brukeren. # Hvem skal bruke det?
12 # Hva er en **prototype**? # En første utgave du kan prøve ut # Den ferdige varen i butikken ~ Den kommer mye senere.|En liste over feil|En person som tester # Den kan være av papp og teip. Det viktigste er at du kan prøve den. # Hva bygger du før du lager det helt ferdig?
12 # Hvorfor tester vi det vi har laget? # For å finne ut om det virker # For å bli fortere ferdig ~ Det tar litt lenger tid, men det blir bedre.|For å slippe å spørre brukeren|For å bruke opp materialene # Testen viser hva som er bra, og hva som må bli bedre. # Hva vet du ikke før du har prøvd?
12 # Prototypen din går i stykker i testen. Hva har du nå? # Nyttig kunnskap til neste versjon # En dårlig idé som må kastes ~ Ofte er det bare én del som må endres.|Bevis på at du ikke kan bygge|Et ferdig produkt # Nå vet du hvor den er svak. Mange av tingene du bruker hver dag, gikk i stykker flere ganger før de ble bra. # Hva lærte du da den røk?
23 # Hvilket krav er lettest å teste? # Sekken skal tåle 5 kilo # Sekken skal være fin ~ Folk er uenige om hva som er fint.|Sekken skal være ganske god|Sekken skal være litt sterk ~ Hvor mye er «litt»? # Et godt krav kan måles. Da vet alle om det er oppfylt. # Hvilket krav har et tall i seg?
23 # Hvorfor lager vi flere skisser før vi bygger? # Den første ideen er ikke alltid den beste # Papir må brukes opp|Skissene er sterkere enn prototypen|Brukeren vil ha tegningene på veggen # Det tar bare et minutt å tegne en ny idé. Å bygge tar lang tid. Derfor er det lurt å tenke på papir. # Hva koster minst: å tegne om eller å bygge om?
23 # Du har laget en gripepinne til bestemor. Hvem bør teste den? # Bestemor # Bare du selv ~ Du har kanskje sterkere hender enn hun har.|Læreren, for læreren vet mest|Ingen, den ser jo bra ut # Bare brukeren kan vise om løsningen passer behovet. # Hvem er pinnen laget for?
23 # Hvorfor bærer et brettet papir mer enn et flatt? # Brettene gjør arket stivere # Brettene gjør papiret tyngre ~ Vekten er den samme.|Brettene gjør papiret til tre|Brettene suger opp vekten # Formen betyr mye. Bølgepapp er sterk av samme grunn: Det er brettet papir inni. # Sammenlign A og B. # de_bru
34 # Hva er den tryggeste slutningen fra målingene av papirbrua? # Formen betyr mye for styrken # Alle papirbruer tåler 48 mynter ~ Bare den ene formen gjorde det.|Papir er sterkere enn stål|Flere brett gir finere farge # Arket er det samme hver gang. Bare formen er endret, og styrken går fra 4 til 48 mynter. # Hva er endret, og hva er målt? # de_mynt
34 # Først ble tråden tykkere, og så ble bunnen dobbel. Hva hjalp? # Begge deler ga 3 kilo mer # Bare den tykke tråden ~ Se også på forskjellen mellom versjon 2 og 3.|Bare den doble bunnen ~ Se også på forskjellen mellom versjon 1 og 2.|Ingen av delene # Fra 2 til 5 kg er 3 kg. Fra 5 til 8 kg er også 3 kg. # Regn ut forskjellen mellom versjonene. # de_sek
34 # Hvilket materiale holdt vannet varmest? # Ull # Avispapir ~ Det hjalp, men ikke mest.|Ingenting rundt var best ~ Den koppen ble kaldest.|Begge var like gode # Ull er full av luft. Luft som står stille, slipper varmen sakte ut. # Hvor var det høyeste tallet? # de_kopp
34 # Hva bør dere legge mest vekt på når dere lager matboksen? # At den får plass i sekken # At den har musikk ~ Bare 1 elev synes det er viktigst.|At den har fin farge|At den er størst mulig ~ Det passer dårlig med det elevene svarte. # 13 elever mener at plassen i sekken er viktigst. Nest viktigst er at den er lett å åpne. # Hvilken søyle er høyest? # de_spor
45 # Hvorfor er en rampe ved siden av trappa et eksempel på god design? # Den hjelper mange ulike brukere # Den er billigere enn alle andre løsninger ~ Det vet vi ikke noe om.|Den gjør at trappa kan rives|Den er bare for dem som sitter i rullestol ~ Mange flere har nytte av den! # Rullestol, barnevogn, rullator, trillekoffert og sykkel: alle kan bruke den. Det kalles universell utforming. # Hvem flere enn én har nytte av rampen?
45 # Boksen din er tett, men bestefar får ikke åpnet den. Hva må du gjøre? # Lage en som er tett og lett å åpne # Be bestefar trene hendene ~ Det er tingen som skal passe brukeren.|Fjerne lokket ~ Da er den ikke tett lenger.|Si at kravet om tett boks er viktigst ~ Er den umulig å åpne, hjelper den ikke. # Ofte trekker to krav i hver sin retning. God design finner en løsning som klarer begge. # Kan du klare begge kravene samtidig?
45 # To grupper tester hver sin papirbru. Gruppe 1 bruker tykt ark og 20 cm mellom bøkene, gruppe 2 bruker tynt ark og 10 cm. Hvorfor kan de ikke sammenligne formen på bruene? # Mer enn formen er ulik # Mynter kan ikke telles|Begge gruppene har brukt papir ~ Det er jo likt, og det er bra.|Bruer kan ikke testes # Både tykkelsen og avstanden er forskjellig. Da vet de ikke hva som gjør at den ene er sterkest. # Hvor mange ting er ulike?
5 # Hvilken ting er best for miljøet, hvis alle gjør jobben like godt? # Den som varer lenge og kan repareres # Den som må kastes etter én gang ~ Da blir det mye avfall.|Den som er pakket i mest plast|Den som har flest farger # Når en ting kan repareres, trenger vi ikke lage en ny. Det sparer både materialer og energi. # Hvilken av dem trenger du bare å lage én gang?
5 # Versjon 3 av sekken tåler 8 kg. Kravet er 6 kg, men den ble også mye tyngre å bære. Hva er en lur versjon 4? # Lettere stoff og fortsatt over 6 kg # Enda tykkere tråd og trippel bunn ~ Den er alt sterk nok, og da blir den bare tyngre.|Tilbake til versjon 1 ~ Den tålte bare 2 kg.|Ingen stropper # Kravet er alt oppfylt med god margin. Da kan dere bruke litt av styrken til å gjøre den lettere. # Hvilket krav er oppfylt, og hva er blitt et nytt problem? # de_sek
5 # Fem elever i klassen prøvde å åpne boksen, og alle fem klarte det. Er den da lett å åpne for alle? # Ikke sikkert, vi må teste flere # Ja, for ingen av de fem hadde problemer ~ Alle fem går i samme klasse og har unge hender.|Nei, den er umulig å åpne|Ja, tester har alltid rett ~ En test sier bare noe om dem som var med. # Hvem vi tester på, betyr mye. Bestefar har kanskje svakere hender. # Hvem var med i testen, og hvem var ikke med?
`), deP = lesP(`
12 # God design starter med et behov # God design starter med å male
12 # En prototype kan lages av papp og teip # En prototype må være helt perfekt
123 # Brukeren bør få prøve løsningen # Bare den som laget løsningen, bør prøve den
123 # Feil i en test hjelper oss videre # Feil i en test betyr at vi må gi opp
234 # Et godt krav kan måles # Et godt krav er så uklart som mulig
234 # Materialet må passe til jobben # Alle materialer passer til alle jobber
345 # Vi endrer helst én ting om gangen # Vi endrer helst alt på en gang
345 # Formen på en ting har betydning for styrken # Bare vekten har betydning for styrken
45 # Noen krav trekker i hver sin retning # Alle krav er alltid lette å oppfylle samtidig
45 # Ting som kan repareres, sparer materialer # Ting som kan repareres, gir mer avfall
`);
femte({
  id: "nf5-design", kap: "Lage noe selv", navn: "Design: lag noe noen trenger", ikon: "🛠️", om: "Finn et behov, bygg en prototype, test den og gjør den bedre.",
  forklar: () => [
    { t: "Nesten alle tingene rundt deg er tenkt ut av noen: glidelåsen, matboksen og blyantspisseren. Det begynte med at noen hadde et **behov**. Hva irriterer deg eller noen du kjenner i hverdagen?" },
    { t: "Slik jobber de som lager nye ting. Det går i **runder**: Etter testen vet du mer, og så lager du en ny og bedre versjon.", f: F.flyt(["Finn behovet", "Lag krav og skisser", "Bygg en prototype", "Test med brukeren", "Gjør den bedre"]) },
    { t: "Først må du **spørre brukeren**. Her har elevene i en klasse svart på hva som er viktigst for en matboks. Uten å spørre kunne du ha brukt tiden på å bygge inn musikk!", f: FIG.de_spor() },
    { t: "Så lager du **krav** som kan måles. «Den skal være sterk» er vanskelig å teste. «Den skal tåle 5 kilo» er lett å teste." },
    { t: "Velg **materiale** etter jobben. Gummi gir grep, glass slipper inn lys, ull holder på varmen, og metall er sterkt og leder strøm og varme.", f: kol(F.materiale("gummi"), F.materiale("glass"), F.materiale("ull"), F.materiale("metall")) },
    { t: "Også **formen** betyr mye. Legg et ark mellom to bøker, og legg mynter på. Brett så arket som et trekkspill, og prøv igjen. Samme papir, men mye sterkere!", f: FIG.de_bru() },
    { t: "Her er en løsning på behovet «drikken min blir kald». Trykk på delene, og se at hver av dem har en jobb.", f: F.bilde("termos", { utforsk: true }) },
    { t: "Går prototypen i stykker? Fint! Nå vet du hva neste versjon må klare. Endre **én ting om gangen**, så du vet hva som hjalp.", f: FIG.de_sek() },
    { t: "Husk: **Behov, krav, skisse, prototype, test, forbedring.** Den som skal bruke tingen, er den viktigste dommeren." }
  ],
  oppgave: blanding(["bmqqqftrsv", "bmvkqqqftrpk", "mvkpqqqrftsjg", "kpjgqqqrftsBk", "kkpgqqqqtBrf"], { b: deK.v, B: deK.f, m: (n, r) => r.av([deB.p, deB.o, deB.h].slice(0, n < 2 ? 1 : 3))(n, r), v: (n, r) => n < 2 ? maV.v(n, r) : r.av([maV.v, maV.s])(n, r), j: (n, r) => r.av([teD.g, teD.j])(n, r), k: DE.k, p: DE.p, g: DE.g, s: DE.s, r: DE.r, f: DE.f, t: sanne(deP, "Tenk på brukeren, testen og neste versjon."), q: spm(deQ, "Hva trenger brukeren, og hva viser testen?") }),
  rask: raskAv(`
Noe noen trenger # behov
Den som skal bruke tingen # bruker
Rask tegning av en idé # skisse
Første utgave å prøve # prototype
Noe løsningen må klare # krav
Finne ut om det virker # test
Neste og bedre utgave # ny versjon
Stoffet du bygger av # materiale
`)
});
}
