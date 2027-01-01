/* Kunst og håndverk, 6. trinn, del 1: perspektiv, kontraster, portrett, abstrakt kunst og symboler. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-6.js.
   Del 2 (kunst-6b.js) er stereotypier, skrift, infografikk og reklame, del 3 (kunst-6c.js) metall, tekstilfarge, bruer, duodji og kulturarv, og del 4 (kunst-6d.js) levetid, design, modell, animasjon og interaktiv kunst. */
{
/* ---------- Hjelpere (de samme står i alle kunst-6-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Kitty|Edvard|Kandinskij|Mondrian|Klee|Popova|Hilma|Malevitsj|Hellesen|Keyser|Rembrandt|Leonardo|Vincent|Käthe|Duodji|Gákti|Guksi|Sankofa|Iver|Outi|Hardangerbrua|Laura|Paris|London|Stockholm|Kristiania|Marie|Bolette|Mari|Adélaïde|Gustav|Julia|Francisco|Anubis|Osiris|Cindy|Linda|Artemisia|Preus|Britta|Bernt|Borgund|Setesdals|Nidaros|Bryggen|Baldishol|Sámi|Máret)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const sjette = o => ferdighet({ fag: "kunst", trinn: 6, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting med bilde: «@drill=drill» er verktøyet, «!bjork=bjørk» materialprøven, «%guksi=kopp» gjenstanden og «&kilt=kilt» drakten
const TEGNET = { "@": k => F.verktoy(k, { b: 84, alt: F.VERKTOY[k].navn }), "!": k => F.stoffprove(k, { b: 92, alt: F.STOFF[k].navn }), "%": k => F.gjenstand(k, { b: 96, alt: F.GJENSTAND[k].navn }), "&": k => F.drakt(k, { b: 92, alt: F.DRAKT[k].navn }) };
const bit = t => { const m = /^([@!%&])(\w+)=(.+)$/.exec(t); return m ? { f: TEGNET[m[1]](m[2]), t: m[3] } : t; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => x.t.replace(/^[@!%&]\w+=/, "");
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ").replace(/([.!?]»)?$/, (m, e) => e || ".")}`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => bit(x.t)), feil: nei.map(x => bit(x.t)), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva passer til «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}:** ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?" } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  const merket = x => F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: merket(x), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva stemmer om delen med spørsmålstegnet?", fig: merket(x), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Stegene i en teknikk: b legg bildene i rekkefølge, n hva er neste steg på bildet
const TILT = (id, i, b = 150) => F.teknikk(id, i, { b, nr: false, alt: "Et steg i arbeidet" });
const stegene = ider => ({
  b: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, l = [...Array(m).keys()], v = m > 4 ? r.trekk(l, 4).sort((a, b) => a - b) : l; return { type: "rekke", sp: `Slik gjør du det: **${T.navn}**. Legg bildene i riktig rekkefølge.`, svar: v.map(i => ({ f: TILT(id, i + 1) })), hint: "Se på hva som er ferdig på hvert bilde. Det minst ferdige kommer først.", losning: v.map((i, j) => `${j + 1}. ${T.steg[i]}`).join("\n") }; },
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikk: **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
});
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
// En regneoppgave. hvis: [[galt svar, kommentar], …]
const regnut = (sp, svar, enhet, hint, losning, hvis = [], mer = {}) => ({ type: "tall", sp, svar, enhet, hint, losning, hvis: Object.fromEntries(hvis.filter(x => Math.abs(x[0] - svar) > 1e-9).map(([v, t]) => [tall(v), t])), ...mer });
// Tegne og lage selv, uten at siden kan rette: eleven krysser av
const tegnsel = l => (n, r) => { const x = r.av(l.filter(y => y.g.includes(n))); return { type: "tegnfelt", ...x.o, sp: x.sp, sjekk: x.sjekk, hint: x.hint, losning: x.los }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:center">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
// Mållinje med strek i begge ender
const STREK = (x1, y1, x2, y2) => { const v = x1 === x2; return F.linje(x1, y1, x2, y2, { b: 2 }) + [[x1, y1], [x2, y2]].map(([x, y]) => v ? F.linje(x - 5, y, x + 5, y, { b: 2 }) : F.linje(x, y - 5, x, y + 5, { b: 2 })).join(""); };
/* ---------- Kunstverk, og figurer vi tegner selv ---------- */
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = (id, alt) => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: alt || F.KUNST[id].alt }) });
const TITTEL = id => `«${F.KUNST[id].t}»${F.KUNST[id].k ? " av " + F.KUNST[id].k : ""}`;
FIG.verk = id => VERK(id);
const flett = (G, k) => (n, r) => r.av(G)[k](n, r);
// Bokstaver oppå et ferdig bilde: [[x, y, "A"], …]
const MERK = (svg, l) => svg.replace("</svg>", l.map(([x, y, b]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#1d1a2f">${b}</text>`).join("") + "</svg>");

/* ---------- Ettpunktsperspektiv ---------- */
FIG.per = (m, x = 190, y = 120, l = "") => F.perspektiv(m, { x: +x, y: +y, linjer: l === "l" });
const epDel = delene("perspektivrom", `
horisont # horisontlinjen # Ligger i høyde med øynene dine. # 12345
punkt # forsvinningspunktet # Her møtes linjene som går innover i rommet. # 12345
dybde # en dybdelinje # Går innover i bildet mot forsvinningspunktet. # 12345
loddrett # en loddrett linje # Blir stående rett opp og ned, også når den er langt unna. # 12345
`, { om: "et rom i perspektiv", jobb: "Finn dette i rommet.", hint: "Følg listene der gulvet og veggene møtes. Hvor peker de?" });
const epPunkt = (n, r) => { const m = r.av(["rom", "gate", "kasser"]), x = r.av([100, 130, 160, 220, 250, 280]), y = r.av([90, 110, 130, 150]), S = [[x, y], [380 - x, y + (y < 120 ? 46 : -46)], [x < 190 ? x + 150 : x - 150, y], [x, y > 120 ? 40 : 210]], l = r.bland([0, 1, 2, 3]), B = "ABCD"; return { type: "valg", sp: `Bildet er tegnet i ettpunktsperspektiv.\n\nHvor er **forsvinningspunktet**?`, fig: MERK(F.perspektiv(m, { x, y, linjer: false }), l.map((i, j) => [...S[i], B[j]])), valg: [...B], svar: B[l.indexOf(0)], hint: { rom: "Følg listene mellom gulv og vegg innover med fingeren.", gate: "Følg fortauskanten og taket på husene innover.", kasser: "Følg kantene som går bakover på kassene." }[m], losning: { t: "Linjene innover møtes i ett punkt. Her er de tegnet inn.", f: F.perspektiv(m, { x, y, linjer: true }) } }; };
const epHoyde = (n, r) => { const m = r.av(["rom", "gate", "kasser"]), hoy = [66, 74, 82], lav = [172, 182, 192], mid = [116, 122, 128], x = r.av([150, 190, 230]), v = r.av(["høyt oppe, for eksempel på en stige", "nede ved gulvet eller bakken"]), op = v[0] === "h"; return { type: "valg", sp: `Hvilket bilde er tegnet av en som har øynene **${v}**?`, svar: { f: F.perspektiv(m, { x, y: r.av(op ? hoy : lav) }) }, feil: [{ f: F.perspektiv(m, { x, y: r.av(op ? lav : hoy) }) }, { f: F.perspektiv(m, { x, y: r.av(mid) }) }], liten: true, hint: "Horisontlinjen ligger alltid i høyde med øynene. Hvor er den i hvert bilde?", losning: op ? "Når øynene er høyt oppe, ligger horisonten høyt i bildet. Da ser vi mye av bakken eller gulvet." : "Når øynene er lavt nede, ligger horisonten lavt i bildet. Da ser vi lite av bakken og mye oppover." }; };
const epSim = (n, r) => { const m = r.av(["rom", "gate", "kasser"]), M = { hoyt: [`Still inn **horisonten** så vi ser alt **høyt ovenfra**.`, { y: [60, 94] }, { vy: r.av([70, 80]) }, ["vy"], "Horisonten følger øynene. Er øynene høyt oppe, er horisonten høyt i bildet."], lavt: [`Still inn **horisonten** så vi ser alt **lavt nedenfra**, som en katt.`, { y: [160, 200] }, { vy: r.av([170, 185]) }, ["vy"], "Når øynene er nær gulvet, ligger horisonten lavt i bildet."], hoyre: [`Flytt **forsvinningspunktet** så vi ser mest av **høyre** side.`, { x: [60, 164] }, { vx: r.av([80, 110]) }, ["vx"], "Når punktet flyttes mot venstre, blir høyre side bredere, og vi ser mer av den."], venstre: [`Flytt **forsvinningspunktet** så vi ser mest av **venstre** side.`, { x: [216, 320] }, { vx: r.av([270, 300]) }, ["vx"], "Når punktet flyttes mot høyre, blir venstre side bredere, og vi ser mer av den."] }; const k = r.av(n < 4 ? ["hoyt", "lavt", "hoyre", "venstre"] : ["to1", "to2"]); if (k[0] === "t") { const h = k === "to1"; return { type: "sim", sim: "perspektiv1", sp: `Still inn bildet så vi står **${h ? "høyt oppe" : "lavt nede"}** og ser mest av **${h ? "venstre" : "høyre"}** side.`, start: { motiv: m, vx: 190, vy: 120, linjer: "ja" }, vis: ["vx", "vy"], avlesning: false, maal: { x: h ? [216, 320] : [60, 164], y: h ? [60, 94] : [160, 200] }, riktige: { vx: h ? 280 : 100, vy: h ? 75 : 180 }, hint: "Ta én ting om gangen: først horisonten, så punktet.", losning: h ? "Horisonten skal høyt opp, og punktet skal mot høyre." : "Horisonten skal langt ned, og punktet skal mot venstre." }; } const [sp, maal, riktige, vis, los] = M[k]; return { type: "sim", sim: "perspektiv1", sp, start: { motiv: m, vx: 190, vy: 125, linjer: n < 3 ? "ja" : "nei" }, vis, avlesning: n < 2, maal, riktige, hint: vis[0] === "vy" ? "Dra i horisonten. Når ser du mest av gulvet eller bakken?" : "Dra punktet til den ene siden og se hva som skjer.", losning: los }; };
const epLinje = kurvene(["Går mot forsvinningspunktet", "Står loddrett", "Ligger vannrett på tvers"], `
0 # listen mellom gulvet og sideveggen # Den går innover i rommet. # 12345
0 # gulvbordene som ligger innover # De blir smalere mot punktet. # 12345
0 # fortauskanten langs gata # Den går bort fra deg. # 12345
0 # mønet på en rekke hus langs gata # Det går innover, akkurat som gata. # 2345
0 # toppen av en bokhylle langs sideveggen # Hylla følger veggen innover. # 345
0 # den øverste kanten på vinduet i sideveggen # Veggen går innover, og det gjør kanten av vinduet også. # 345
0 # jernbaneskinnene som går bort fra deg # I virkeligheten er de like langt fra hverandre hele veien. # 1234
1 # lyktestolpene langs gata # De blir kortere lenger unna, men de står rett opp. # 12345
1 # hjørnet mellom to vegger # Det går fra gulv til tak. # 12345
1 # sidene på døra # Dørkarmen står rett opp og ned på alle veggene. # 12345
1 # beina på bordet # De går rett ned. # 1234
1 # hjørnene på husene langs gata # Alle hushjørner står rett opp. # 2345
2 # listen nederst på veggen rett foran deg # Den veggen ser rett på deg, så linjen blir vannrett. # 2345
2 # toppen av døra på veggen rett foran deg # Veggen går ikke innover. # 345
2 # den fremste kanten på et teppe som ligger rett foran deg # Den går på tvers av blikket ditt. # 345
2 # bordkanten som er nærmest deg # Den går fra side til side. # 2345
2 # striper som er malt på tvers av gata # De går fra fortau til fortau. # 12345
`, { sp: "Du tegner et rom eller en gate med ett forsvinningspunkt, og ser rett fram. Hvilken vei går linjene?", en: t => `Du tegner med ett forsvinningspunkt og ser rett fram. Hvilken vei går **${t}**?`, alle: k => ({ "Går mot forsvinningspunktet": "Velg linjene som går **mot forsvinningspunktet**.", "Står loddrett": "Velg linjene som står **loddrett**.", "Ligger vannrett på tvers": "Velg linjene som ligger **vannrett på tvers**." })[k], hint: "Går linjen bort fra deg, opp og ned eller fra side til side?" });
const epBegr = begreper(`
horisontlinje # linjen i høyde med øynene til den som ser # 12345
forsvinningspunkt # stedet der linjene innover møtes # 12345
dybdelinje # en linje som går innover i bildet # 12345
loddrett # rett opp og ned # 123
vannrett # rett bortover, som vannflaten # 123
fugleperspektiv # sett høyt ovenfra # 12345
froskeperspektiv # sett lavt nedenfra # 12345
overlapping # noe foran dekker litt av noe bak # 12345
luftperspektiv # fjerne ting blir lysere, blåere og mindre skarpe # 2345
sentralperspektiv # et annet ord for perspektiv med ett forsvinningspunkt # 345
hjelpelinje # en tynn strek du visker bort når tegningen er ferdig # 1234
forgrunn # det som er nærmest i bildet # 1234
`);
const epRegn = lista([
  { g: "123", f: (n, r) => { const h = 2 * r.hel(3, 9); return regnut(`Forrest i gata tegner du en stolpe som er **${h} cm** høy. En like stor stolpe står **halvveis** inn mot forsvinningspunktet på arket.\n\nHvor høy tegner du den?`, h / 2, "cm", "Se for deg to linjer fra toppen og bunnen av stolpen, helt inn til punktet. Hva har skjedd med avstanden mellom dem på midten?", `Halvveis til punktet er avstanden mellom linjene halvert: ${h} : 2 = **${tall(h / 2)} cm**.`, [[h, "Den må bli mindre når den står lenger inn."]]); } },
  { g: "345", f: (n, r) => { const h = 4 * r.hel(2, 6); return regnut(`Den fremste stolpen er **${h} cm** på arket. Du skal tegne en like stor stolpe **tre firedeler** av veien inn mot forsvinningspunktet.\n\nHvor høy blir den på arket?`, h / 4, "cm", "Tre firedeler av veien er gått. Hvor stor del av høyden er igjen?", `Det er en firedel igjen til punktet, så stolpen blir en firedel så høy: ${h} : 4 = **${h / 4} cm**.`, [[h * 3 / 4, "Det er den delen du har mistet. Hvor mye er igjen?"], [h / 2, "Halve høyden er det halvveis. Denne står lenger inn."]]); } },
  { g: "2345", f: (n, r) => { const b = 10 * r.hel(12, 28), a = r.av([2, 4, 5]); return regnut(`Den fremste kanten av gulvet er **${tall(b / 10)} cm** på arket. Du deler den i **${a}** like brede gulvbord før du trekker linjene mot forsvinningspunktet.\n\nHvor bredt er hvert bord forrest?`, b / a / 10, "cm", "Del bredden på antall bord.", `${tall(b / 10)} : ${a} = **${tall(b / a / 10)} cm**. Fra merkene trekker du linjer inn til punktet, og da blir bordene smalere av seg selv.`); } },
  { g: "45", f: (n, r) => { const l = 2 * r.hel(12, 20), f = r.hel(2, l / 2 - 2); return regnut(`Arket er **${l} cm** bredt. Forsvinningspunktet skal stå **${f} cm til venstre** for midten.\n\nHvor langt er det fra venstre kant til punktet?`, l / 2 - f, "cm", "Finn midten av arket først.", `Midten er ${l} : 2 = ${l / 2} cm. ${l / 2} − ${f} = **${l / 2 - f} cm**.`, [[l / 2 + f, "Da står punktet til høyre for midten."], [l / 2, "Det er midten."]]); } }
]);
const epVerkQ = (n, r) => { const [id, los, h] = r.av([["taj_mahal", "Det lange vannspeilet blir smalere og leder blikket rett inn mot bygningen.", "Se etter kanter som går mot hverandre."], ["hine", "Hyllene med spoler, gulvet og vinduene går alle mot samme sted langt inne.", "Se etter mange linjer som peker mot samme sted."]]); return { type: "valg", sp: "I hvilket bilde ser du tydelig at **linjer møtes** langt inne i bildet?", svar: LITE(id), feil: r.trekk(["mondrian_rute", "vinternatt", "ginevra", "marc_hund", "improvisasjon", "rod_fuji"], 3).map(x => LITE(x)), liten: true, hint: h, losning: { t: `${TITTEL(id)}. ${los}`, f: VERK(id) } }; };
const epQ = lesQ(`
12 # Hva skjer med to linjer som går **innover** i bildet, når det er ett forsvinningspunkt? # De kommer nærmere hverandre og møtes # De blir tykkere og mørkere|De krysser hverandre mange ganger|De blir liggende like langt fra hverandre # Slik ser også en rett vei ut når du står midt på den. # Tenk på en lang, rett vei. # per:gate:190:120:l
12 # Hvor ligger **horisontlinjen** når du tegner? # I høyde med øynene dine # Alltid midt på arket|Der gulvet og veggen møtes|Øverst i himmelen # Setter du deg ned, synker horisonten. Reiser du deg, stiger den. # Hva skjer med horisonten på stranda når du setter deg ned?
12 # Lyktestolpene i bildet er like høye i virkeligheten. Hvorfor er de tegnet i ulik størrelse? # De som er lengst unna, ser mindre ut # De bakerste er ikke ferdig bygd|Tegneren hadde for lite plass|De nærmeste er nyere # Vi forstår avstand når ting vi vet er like store, blir mindre innover. # Hold opp en blyant nær øyet og langt fra øyet. # per:gate:230:120
12 # Hvilke linjer skal **ikke** peke mot forsvinningspunktet når du ser rett fram? # Hjørnene mellom veggene # Listen langs gulvet på sideveggen|Listen langs taket på sideveggen|Gulvbordene som går innover # Loddrette linjer blir stående rett opp og ned. # Hvilke av dem går opp og ned? # per:rom:190:120:l
123 # Hva bør du tegne **først** når du skal lage et rom med ett forsvinningspunkt? # Horisontlinjen og punktet # Vinduene med gardiner|Mønsteret på teppet|Skyggen under bordet # Alt annet i bildet retter seg etter dem. # Hva må alle dybdelinjene vite om?
234 # Forsvinningspunktet står langt til **venstre** i rommet. Hvilken vegg ser du mest av? # Den høyre veggen # Den venstre veggen|Begge like mye|Ingen av dem # Jo lenger punktet er fra en vegg, desto bredere blir veggen i bildet. # Hvilken vegg er det lengst avstand til? # per:rom:80:120
234 # Alle på gata er like høye som deg, og bakken er flat. Hvor havner øynene deres i tegningen? # På horisontlinjen, alle sammen # Høyere jo lenger unna de er|Lavere jo lenger unna de er|I forsvinningspunktet # Horisonten er i din øyehøyde. Da er den i deres øyehøyde også. Bare føttene flytter seg opp og ned på arket. # Hvor høyt er horisonten over bakken?
234 # Den røde kassa ligger **over** horisontlinjen. Hvilken side av den kan du se? # Undersiden # Oversiden|Både over- og undersiden|Verken over- eller undersiden # Det som er over øynene dine, ser du nedenfra. # Tenk på en hylle som henger høyere enn hodet ditt. # per:kasser:190:150
234 # Hvordan vet du at en strek i sideveggen er riktig tegnet? # Den peker mot forsvinningspunktet når du legger på linjalen # Den er helt vannrett når du legger på linjalen|Den har samme lengde som strekene i taket|Den går rett ned mot hjørnet av arket # Linjalen er den beste kontrollen. Legg den på streken og se om den treffer punktet. # Hva kan du bruke for å kontrollere?
345 # Kunstnere og arkitekter i Firenze begynte å tegne nøyaktig sentralperspektiv på 1400-tallet. Hva stemmer om kunst **uten** slikt perspektiv? # Den viser rom på andre måter # Den er laget av folk som ikke kunne tegne|Den er alltid eldre enn 1400-tallet|Den har ingen dybde # Overlapping, størrelse og plassering kan også vise rom. Mange kunstnere velger bort sentralperspektiv. # Finnes det andre måter å vise hva som er foran og bak?
345 # Vi ser **mye** av gulvet i dette bildet. Hva forteller det om stedet kunstneren har valgt? # Vi ser rommet ovenfra og på skrå # Vi ligger på gulvet|Vi står utenfor og ser inn gjennom taket|Vi sitter midt i orkesteret og ser rett opp # Horisonten er høyt i bildet, og gulvbordene løper innover mot den. # Er horisonten høyt eller lavt? # verk:danseklassen
345 # Hva gjør de rette linjene i dette fotografiet? # De leder blikket langt innover i hallen # De gjør at jenta ser større ut enn maskinen|De skjuler hvor lang hallen er|De gjør at bildet mangler dybde # Lewis Hine fotograferte barn i arbeid for å vise at det burde bli slutt på det. Den lange rekken med spoler gjør barnet lite. # Følg rekken med spoler. # verk:hine
345 # Et teppe med ruter ligger på gulvet. Hvordan blir rutene i perspektiv? # Lavere og smalere jo lenger inn de ligger # Like store, men lysere innover|Bredere jo lenger inn de ligger|Like høye, men smalere innover # Alt krymper innover, både på tvers og i dybden. # Se på gulvfliser i en lang gang.
45 # Du har tegnet en gate, men husene ser ut til å velte utover. Hva er mest sannsynlig feil? # Hushjørnene er ikke loddrette # Horisonten er for tynn|Punktet står på horisonten|Fortauskantene møtes i punktet # Alle hushjørner skal stå rett opp og ned. Kontroller med linjal mot kanten av arket. # Hvilke linjer gjør at et hus står?
45 # Når passer **ett** forsvinningspunkt best? # Når du ser rett mot en vegg eller rett nedover en vei # Når du ser rett mot hjørnet av et hus|Når du tegner en rund kule uten bakgrunn|Når du tegner et kart rett ovenfra # Står du mot et hjørne, går det linjer mot to sider. Da trenger du to punkter, og det kommer på 7. trinn. # Hvor mange retninger går det linjer innover?
5 # Et maleri fra 1877 viser en våt gate i Paris. Paret foran er stort, og folk bak er små. Hvor er **horisonten**, når paret er omtrent like høye som den som ser? # Omtrent i høyde med hodene deres # Ved føttene deres|Øverst på hustakene|Nederst ved brosteinen # Hodene til dem som går lenger bak, ligger også omtrent i den høyden. Det viser at vi står på gata sammen med dem. # Sammenlign hodene til dem foran og dem bak. # verk:paris_regn
`);
const epP = lesP(`
12 # Ting ser mindre ut når de er langt unna. # Ting ser større ut når de er langt unna.
12 # Horisontlinjen er i høyde med øynene. # Horisontlinjen er alltid midt på arket.
12 # Hjelpelinjer tegnes tynt og lett. # Hjelpelinjer tegnes så tykt som mulig.
123 # Loddrette linjer blir stående loddrette. # Loddrette linjer skal peke mot forsvinningspunktet.
123 # Dybdelinjene møtes i forsvinningspunktet. # Dybdelinjene er like langt fra hverandre hele veien i bildet.
234 # Når du setter deg ned, synker horisonten. # Når du setter deg ned, stiger horisonten.
234 # Ser du undersiden av en hylle, er den høyere enn øynene dine. # Ser du undersiden av en hylle, er den lavere enn øynene dine.
345 # Forsvinningspunktet kan stå til venstre eller høyre i bildet. # Forsvinningspunktet må alltid stå midt i bildet.
345 # Et bilde kan ha dybde uten sentralperspektiv. # Et bilde uten sentralperspektiv er alltid flatt.
345 # Gulvruter blir lavere jo lenger inn de ligger. # Gulvruter er like høye hele veien innover.
45 # Personer på flat bakke som er like høye som deg, har øynene på horisontlinjen. # Personer langt unna har alltid øynene over horisontlinjen.
`);
const epRek = rekkene(`
123 # Du skal tegne et rom. Hva er en god rekkefølge? # Tegn horisontlinjen|Sett forsvinningspunktet|Tegn veggen rett foran deg|Trekk linjer fra punktet gjennom hjørnene|Visk bort hjelpelinjene # Hva må være på arket før du kan trekke dybdelinjer? # Horisont → punkt → bakvegg → dybdelinjer → viske. Møbler og detaljer kommer etter at rommet står.
234 # Du skal tegne en rekke like høye stolper innover i en gate. Hva er rekkefølgen? # Tegn den fremste stolpen|Trekk linjer fra toppen og bunnen til punktet|Tegn stolper mellom de to linjene|Visk bort linjene # Hva bestemmer høyden på de andre stolpene? # De to linjene viser hvor høy stolpen er hvert sted innover.
345 # Du skal tegne et rutete gulv. Hva er rekkefølgen? # Del den fremste gulvkanten i like biter|Trekk linjer fra delene til punktet|Tegn vannrette linjer med mindre og mindre avstand|Fyll annenhver rute med farge # Hva er alltid likt langs den fremste kanten? # Først delene forrest, så linjene innover, så linjene på tvers som kommer tettere og tettere.
`);
const BUNNP = (x, y) => `<path d="M0 ${y}H240" stroke="#d6336c" stroke-width="1.6" stroke-dasharray="6 5"/><circle cx="${x}" cy="${y}" r="4" fill="#d6336c"/>`;
const epLag = tegnsel([
  { g: "12", sp: "Tegn en **vei** med minst fire trær eller stolper som blir mindre innover. Punktet og horisonten er tegnet for deg.", o: { format: "liggende", farger: ["svart", "grønn", "brun"], bunn: BUNNP(120, 80) }, sjekk: ["Begge veikantene går mot punktet", "Stolpene eller trærne står rett opp", "De som er lengst inne, er minst"], hint: "Begynn med veikantene. Trekk dem fra hvert hjørne nederst og inn til punktet.", los: { t: "En gate med de samme reglene:", f: F.perspektiv("gate", { linjer: true }) } },
  { g: "2345", sp: "Tegn **drømmerommet** ditt med ett forsvinningspunkt. Begynn med veggen rett foran deg.", o: { format: "liggende", farger: ["svart", "blå", "rød", "brun"], bunn: BUNNP(105, 86) }, sjekk: ["Linjene der gulv og tak møter sideveggene, peker mot punktet", "Hjørnene står rett opp og ned", "Minst én ting ligger på eller henger på en sidevegg"], hint: "Tegn et rektangel rundt punktet. Fra hvert hjørne trekker du en linje ut mot hjørnet av arket.", los: { t: "Slik er et rom bygd opp. Ditt har andre ting og andre farger.", f: F.perspektiv("rom", { linjer: true }) } },
  { g: "345", sp: "Tegn **tre kasser**: én over horisonten, én under og én midt på. Bruk punktet.", o: { format: "liggende", farger: ["svart", "blå", "oransje"], bunn: BUNNP(120, 90) }, sjekk: ["Den øverste viser undersiden", "Den nederste viser oversiden", "Kantene som går bakover, peker mot punktet"], hint: "Tegn forsiden som et rektangel. Trekk så tynne linjer fra hjørnene mot punktet.", los: { t: "Sammenlign med disse:", f: F.perspektiv("kasser", { linjer: true }) } }
]);
sjette({
  id: "kh6-ettpunkt", kap: "Tegne rom og ansikt", navn: "Ettpunktsperspektiv", ikon: "🛣️", om: "Tegn et rom eller en gate så det ser dypt ut.",
  forklar: () => [
    { t: "Se nedover en lang, rett vei. Kantene er like langt fra hverandre, men det **ser ut** som de møtes langt borte. Det kan vi bruke når vi tegner.", f: F.perspektiv("gate", {}) },
    { t: "**Horisontlinjen** ligger i høyde med øynene dine. På den setter du **forsvinningspunktet**. Alle linjer som går innover, peker dit.", f: F.bilde("perspektivrom", { utforsk: true }) },
    { t: "Tre slags linjer:\n\n**Innover:** mot punktet\n**Opp og ned:** rett opp og ned\n**På tvers:** vannrett", f: F.perspektiv("kasser", { linjer: true }) },
    { t: "Dra i horisonten. Høyt oppe: du ser rommet ovenfra. Lavt nede: du ser det som en katt.", f: F.sim("perspektiv1", { motiv: "rom" }) },
    { t: "Slik lager du en rekke stolper: Tegn den fremste. Trekk linjer fra toppen og bunnen inn til punktet. Alle de andre får plass **mellom** linjene.", f: F.perspektiv("gate", { x: 220, linjer: true }) },
    { t: "Lewis Hine tok dette bildet på et spinneri i 1908. Følg hyllene, gulvet og vinduene. De leder blikket langt inn og får barnet til å se lite ut.", f: VERK("hine") },
    { t: "**Lag selv:** Tegn en korridor, en gate eller et rom på A3 med blyant og linjal i 60 minutter. Du har lyktes når **linjalen treffer punktet** på alle linjer innover, og alle hjørner står rett opp.", f: F.perspektiv("rom", { x: 150, y: 110, linjer: true }) }
  ],
  oppgave: blanding(["PPtgHSbqqpL", "PgHSlfbvqqprtLe", "sHSfvbeqqqprLg", "jSfvePqqqprLbm", "SfePvqqqprLbHm"], { P: epPunkt, t: epDel.t, g: epDel.g, s: epDel.s, j: epDel.j, m: epDel.m, H: epHoyde, S: epSim, l: epLinje.s, f: epLinje.f, v: epLinje.v, b: flett([epBegr], "p"), e: epRegn, q: spm(epQ), p: sanne(epP, "Se for deg en lang gang."), r: epRek, L: epLag }),
  rask: raskAv(`
Linjen i øyehøyde # horisontlinje
Der linjene møtes # punktet
Rett opp og ned # loddrett
Rett bortover # vannrett
Sett høyt ovenfra # fugleperspektiv
Sett lavt nedenfra # froskeperspektiv
Nærmest i bildet # forgrunn
Dekker noe bak # overlapping
Lengst unna blir # minst
Fjerne fjell blir # lysere
`)
});

/* ---------- Kontraster ---------- */
const INK = "#1d1a2f", FN = F.FARGENAVN;
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }, LYS = h => Math.cbrt(lum(h)) * 116 - 16;
// Tolv former i rutenett der én er annerledes. Det som er annerledes, er svaret
const FORM = (x, y, s, form, f, v = 0) => { const t = `transform="rotate(${v} ${x} ${y})" fill="${f}"`; return form === "sirkel" ? `<circle cx="${x}" cy="${y}" r="${s}" ${t}/>` : form === "firkant" ? `<rect x="${x - s * .9}" y="${y - s * .9}" width="${s * 1.8}" height="${s * 1.8}" ${t}/>` : form === "trekant" ? `<path d="M${x} ${y - s * 1.1}L${x + s} ${y + s * .8}H${x - s}z" ${t}/>` : `<rect x="${x - s * .26}" y="${y - s * 1.1}" width="${s * .52}" height="${s * 2.2}" ${t}/>`; };
const RUTENETT = (ulik, r) => { const nr = r.hel(0, 11), form = ulik === "retning" ? "pinne" : r.av(["sirkel", "firkant", "trekant"]), par = r.av([["#1d61bd", "#8cc6ec"], ["#a42472", "#f39ab8"], ["#1f5a37", "#a9d98c"]]), kald = r.av(["#1d61bd", "#0f8d96", "#43409f"]), varm = r.av(["#f5861f", "#d92332", "#ea5626"]), v0 = r.av([0, 0, 90]), ny = form === "sirkel" ? r.av(["firkant", "trekant"]) : "sirkel"; return F.svg(320, 240, `<rect width="320" height="240" rx="10" fill="#fbf8f0"/>` + [...Array(12).keys()].map(i => { const x = 40 + i % 4 * 80, y = 40 + Math.floor(i / 4) * 80, u = i === nr; return FORM(x, y, ulik === "størrelse" ? (u ? 33 : 13) : 21, u && ulik === "form" ? ny : form, ulik === "lyshet" ? (u ? par[1] : par[0]) : u && ulik === "varm" ? varm : kald, u && ulik === "retning" ? v0 + 90 : v0 && form === "pinne" ? v0 : 0); }).join(""), { alt: "Tolv former i et rutenett. Én av dem er annerledes enn de andre", maks: 320 }); };
const UL = { størrelse: ["stor mot liten", "Alle har samme form og farge, men én er mye større."], form: ["rund mot kantet", "Fargen og størrelsen er lik, men formen er en annen."], lyshet: ["lys mot mørk", "Formen og fargetonen er lik, men én er mye lysere."], varm: ["varm mot kald", "Alle er like store og har samme form, men én har en varm farge blant kalde."], retning: ["stående mot liggende", "Alle er like, men én peker en annen vei."] };
const koUlik = (n, r) => { const k = r.av(Object.keys(UL)), f = r.trekk(Object.keys(UL).filter(x => x !== k && !(k === "form" && x === "retning")), 3); let fig; do fig = RUTENETT(k, r); while (k === "form" && !fig); return { type: "valg", sp: "Én form skiller seg ut. Hvilken **kontrast** gjør det?", fig, svar: stor1(UL[k][0]), feil: f.map(x => stor1(UL[x][0])), hint: "Hva er likt, og hva er det eneste som er ulikt?", losning: UL[k][1] + " Slik styrer du hvor øyet stopper." }; };
const koUlik2 = (n, r) => { const [k, ...f] = r.trekk(Object.keys(UL), 4), snakk = { størrelse: "størrelse", form: "form", lyshet: "lyshet", varm: "varm og kald farge", retning: "retning" }; return { type: "valg", sp: `I hvilket bilde skiller én form seg ut bare på grunn av **${snakk[k]}**?`, svar: { f: RUTENETT(k, r) }, feil: f.map(x => ({ f: RUTENETT(x, r) })), liten: true, hint: "Finn formen som er annerledes i hvert bilde. Hva er ulikt?", losning: UL[k][1] }; };
// Lyshet: hvilken bakgrunn gjør at formen synes best? Regnet ut av fargene
const LFARGER = ["gul", "oransje", "rød", "fiolett", "blå", "grønn", "hvit", "svart", "rosa", "lyseblå", "mørkeblå", "mørkegrønn", "lysegrønn", "burgunder", "brun", "beige"];
const FELT = (a, b) => F.svg(150, 110, `<rect width="150" height="110" rx="8" fill="${FN[b]}" stroke="#8885" stroke-width="1"/><path d="M75 14L87 41L117 44L94 63L101 92L75 77L49 92L56 63L33 44L63 41z" fill="${FN[a]}"/>`, { alt: `${stor1(a)} stjerne på ${b} bakgrunn`, maks: 170 });
const koSynes = (n, r) => { const par = []; for (let i = 0; i < 400 && par.length < 1; i++) { const [a, b, c, d, e, f] = r.trekk(LFARGER, 6), D2 = (x, y) => Math.abs(LYS(FN[x]) - LYS(FN[y])); if (D2(a, b) > 52 && D2(c, d) < (n < 3 ? 16 : 26) && D2(e, f) < (n < 3 ? 16 : 26)) par.push([a, b, c, d, e, f]); } const [a, b, c, d, e, f] = par[0] || ["gul", "mørkeblå", "rød", "grønn", "lyseblå", "rosa"]; return { type: "valg", sp: "Hvilken stjerne synes **best på lang avstand**?", svar: { f: FELT(a, b) }, feil: [{ f: FELT(c, d) }, { f: FELT(e, f) }], liten: true, hint: "Knip øynene nesten igjen. Hvilken stjerne ser du fortsatt?", losning: { t: `**${stor1(a)} mot ${b}** har størst forskjell i lyshet. De andre fargene er ulike, men nesten like lyse. Da flyter de sammen på avstand.`, f: F.farge([["grått felt 1", GRAA(a)], ["grått felt 2", GRAA(b)], ["like lyse", GRAA(c)], ["like lyse ", GRAA(d)]], { navn: false }) } }; };
const GRAA = a => { const v = Math.round(255 * (l => l <= .0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - .055)(lum(FN[a]))), h = v.toString(16).padStart(2, "0"); return "#" + h + h + h; };
const koRekke = (n, r) => { let l; for (let i = 0; i < 300; i++) { l = r.trekk(LFARGER, n < 3 ? 3 : 4).sort((a, b) => LYS(FN[b]) - LYS(FN[a])); if (l.every((x, j) => !j || LYS(FN[l[j - 1]]) - LYS(FN[x]) > (n < 3 ? 18 : 12))) break; } return { type: "rekke", sp: "Legg fargene i rekkefølge fra **lysest** til **mørkest**.", svar: l.map(x => ({ f: F.svg(120, 70, `<rect x="2" y="2" width="116" height="66" rx="9" fill="${FN[x]}" stroke="#8886"/>`, { alt: stor1(x), maks: 120 }) })), hint: "Se for deg et svart-hvitt-bilde av fargene. Eller knip øynene nesten igjen.", losning: `Fra lysest til mørkest: ${l.join(" → ")}. Hver farge har sin egen lyshet, også når den er ren og sterk.` }; };
const koSkrav = (n, r) => { const s = r.av(["kryss", "parallell", "prikker"]), t = r.av([[.12, .4, .8], [.18, .5, .95], [.1, .35, .6, .92]].filter(x => n > 2 || x.length < 4)); return { type: "rekke", sp: `Legg skraveringene fra **lys** til **mørk**.`, svar: t.map(x => ({ f: F.skravering(s, x) })), hint: "Hvor ser du mest av det hvite papiret?", losning: "Tettere streker eller prikker dekker mer av papiret, og da ser flaten mørkere ut. Slik lager du kontrast med bare én penn." }; };
const VKON = [["nattevakten", "lys mot mørke", "Noen ansikter og klær lyser mot en nesten svart bakgrunn."], ["rembrandt", "lys mot mørke", "Ansiktet er lyst, og resten forsvinner i mørket."], ["manuel", "varm rød mot dempet grått og grønt", "Den røde drakten er det første vi ser, fordi resten er dempet."], ["mondrian_rute", "små fargeflater mot mye hvitt", "Det hvite er størst. Derfor synes de små fargene godt."], ["warifjaer", "blått mot gult i store felt", "De to fargene deler flaten i fire tydelige felt."], ["keyser", "én rød sirkel mot grått, hvitt og svart", "Sirkelen er den eneste sterke fargen."], ["roros", "sterke husfarger mot hvit snø og mørk himmel", "Rødt og gult lyser mellom det hvite og det svarte."]];
const koVerk = (n, r) => { const [id, v, los] = r.av(VKON), f = r.trekk([...new Set(VKON.map(x => x[1]))].filter(x => x !== v && !(id === "mondrian_rute" && /rød sirkel/.test(x)) && !(id === "keyser" && /små farge|^varm/.test(x)) && !(id === "roros" && /lys mot/.test(x)) && !(id === "manuel" && /lys mot|rød sirkel/.test(x)) && !(/nattevakten|rembrandt/.test(id) && /^varm/.test(x))), 3); return { type: "valg", sp: "Hvilken kontrast er **tydeligst** i dette verket?", fig: VERK(id), svar: stor1(v), feil: f.map(stor1), hint: "Knip øynene nesten igjen. Hva ser du fortsatt?", losning: los }; };
const koPar = kurvene(["Lys mot mørk", "Stor mot liten", "Varm mot kald", "Grov mot glatt"], `
0 # en hvit fugl foran en tordensky # Forskjellen er i lyshet. # 12345
0 # svart silhuett mot solnedgangen # Silhuetten er mørk, himmelen er lys. # 12345
0 # et opplyst ansikt på en mørk scene # Lyset gjør ansiktet til blikkfang. # 2345
0 # månen på nattehimmelen # Månen er lys, himmelen er nesten svart. # 123
1 # en maur ved siden av en elefant # De er svært ulike i størrelse. # 123
1 # én liten båt på et enormt hav # Båten virker alene fordi den er så liten. # 12345
1 # et barn foran en stor dør # Døra gjør barnet mindre. # 2345
1 # en kjempestor overskrift over små bokstaver # Størrelsen viser hva som er viktigst. # 345
2 # en oransje jolle på blått vann # Oransje er varmt, blått er kaldt. # 12345
2 # oransje lykter foran en lyseblå vegg # Lyktene er varme, og veggen er kald. # 12345
2 # en rød lue i et isblått landskap # Den varme fargen kommer fram. # 1234
2 # oransje himmel over blågrønne fjell # Varme farger øverst, kalde nederst. # 345
3 # bark ved siden av et vindusglass # Overflatene kjennes ulike ut. # 12345
3 # en ullgenser mot et silkebånd # Ull er ru, silke er glatt. # 2345
3 # et ru fjell over en blank innsjø # Vi ser hvordan flatene ville kjennes. # 345
3 # sandpapir limt på glanspapir # Her kan du kjenne forskjellen med fingrene. # 123
`, { sp: "Hvilken kontrast er tydeligst? Sorter.", en: t => `**${stor1(t)}.**\n\nHvilken kontrast er tydeligst?`, alle: k => `Hvilke bilder har tydelig kontrast **${liten1(k)}**?`, hint: "Handler det om lyshet, størrelse, farge eller overflate?" });
const koBegr = begreper(`
kontrast # tydelig forskjell mellom to ting i et bilde # 12345
blikkfang # det øyet stopper ved først # 12345
silhuett # en mørk form uten detaljer mot lys bakgrunn # 12345
lyshet # hvor lys eller mørk en farge er # 12345
metning # hvor ren og sterk en farge er # 2345
tekstur # hvordan en overflate kjennes eller ser ut til å kjennes # 2345
skravering # streker som lager lyse og mørke felt # 1234
negativ form # tomrommet rundt og mellom tingene # 345
komplementærfarger # farger som står rett overfor hverandre i fargesirkelen # 2345
komposisjon # måten delene i bildet er ordnet på # 345
`);
const koQ = lesQ(`
12 # Hva gjør en tydelig **kontrast** i et bilde? # Får øyet til å stoppe der # Gjør at alt ser likt ut|Gjør papiret tykkere|Får bildet til å tørke fortere # Vi legger merke til det som er annerledes enn resten. # Hva ser du først: én rød klinkekule eller hundre blå?
12 # Du har bare **svart penn**. Hvordan kan du lage lyse og mørke felt? # Tegne streker tett eller langt fra hverandre # Trykke så hardt at arket får hull|Tegne alle strekene like tett|Snu arket flere ganger # Tette streker ser mørkere ut. Det kalles skravering. # Hvor mye hvitt papir skal være igjen?
12 # Hvilken stjerne lyser mest? # Gul stjerne på mørkeblå himmel # Gul stjerne på hvit himmel|Mørkeblå stjerne på svart himmel|Grå stjerne på grå himmel # Forskjellen i lyshet er størst når noe lyst står på noe mørkt. # Hvor er forskjellen størst?
123 # Hvorfor ser vi gutten i rødt først? # Den rene, røde fargen står mot dempede farger # Han er tegnet med tykkere strek enn kattene|Han er den eneste som beveger seg|Han står utenfor rammen # Goya lot bakgrunnen være grå og stille. Da trenger han bare én sterk farge. # Hvilke farger er det rundt ham? # verk:manuel
234 # Rødt og grønt er svært ulike farger. Likevel kan rød skrift på grønn bunn være vanskelig å lese. Hvorfor? # De kan være nesten like lyse # Rødt og grønt blir alltid til svart|Øyet kan ikke se to farger samtidig|Bokstaver kan bare være svarte # Øyet leser best når det er forskjell i **lyshet**. Dessuten ser noen rødt og grønt nesten likt. # Hvordan ser fargene ut i et svart-hvitt-bilde?
234 # Hvordan kan du **teste** om et bilde har nok forskjell mellom lyst og mørkt? # Gjøre bildet grått, eller knipe øynene nesten igjen # Måle arket med linjal|Se på det i rødt lys|Klippe det i to og bytte plass på delene # Da blir fargene borte, og bare lysheten er igjen. # Hva må bort for at du bare skal se lysheten?
234 # Hva gjør en **liten** figur på et stort, tomt ark? # Den ser alene og liten ut # Den ser nær og stor ut|Den ser ut til å ha følge|Den ser ut som en feil # Kontrasten i størrelse og tomrommet forteller noe uten ord. # Hvordan kjennes det å stå alene på en stor plass?
234 # Rembrandt malte seg selv med lyst ansikt og nesten svart bakgrunn. Hva oppnår han? # Vi ser bare på ansiktet # Vi ser hvor i byen han bor|Vi får vite hvor mye klærne kostet|Vi ser rommet bak ham tydelig # Kunstnere i barokken brukte ofte sterk kontrast mellom lys og mørke. # Hva får vi ikke se? # verk:rembrandt
345 # Den lille røde sirkelen er det første mange ser i dette bildet. Hvorfor? # Alt rundt er grått, hvitt og svart # Den er den største formen i bildet|Den ligger øverst til venstre|Den er malt sist # Ragnhild Keyser brukte én sterk farge. Var hele bildet rødt, hadde ikke sirkelen skilt seg ut. # Hvor mange sterke farger finner du? # verk:keyser
345 # Den samme grå fargen ligger på svart og på hvitt. Hva skjer? # Den ser lysere ut på svart # Den ser lysere ut på hvitt|Den ser helt lik ut begge steder|Den blir blå på svart # Øyet sammenligner alltid med naboen. En farge ser derfor ulik ut på ulike steder. # Hva sammenligner øyet med?
345 # Hele tegningen din har sterke kontraster **overalt**. Hva er problemet? # Øyet vet ikke hvor det skal se # Fargene blir vasket ut|Papiret blir for tungt|Bildet blir for rolig # Kontrast virker best når noe annet er rolig. Velg ett sted som skal være viktigst. # Hva skjer når alle roper samtidig?
345 # Hvilken kontrast lager kunstneren når ru sand limes ved siden av blankt papir? # Kontrast i tekstur # Kontrast i størrelse|Kontrast i tid|Kontrast i vekt # Tekstur handler om overflaten. # Hva ville fingrene kjent?
45 # Du skal vise **uro** med kontraster. Hva hjelper mest? # Skrå, svarte former mot et lyst felt # Myke overganger mellom to lyse blåfarger|Like store sirkler på rad|Ett jevnt, grått felt # Uro kommer av store forskjeller og skrå retninger. # Hvilket forslag har størst forskjeller?
5 # Et skilt skal kunne leses av flest mulig, også av folk som ser dårlig. Hva er viktigst? # Stor forskjell i lyshet mellom tekst og bunn # To farger som er moderne sammen|Mange ulike farger på bokstavene|En bakgrunn med mye mønster # I Norge er det krav til slik kontrast på skilt i bygg som skal være for alle. # Tenk på et bilde helt uten farge.
5 # Bildet er delt i fire store felt med bare to farger. Det er laget av fuglefjær for mer enn tusen år siden i Peru. Hva gjør det så sterkt? # Få farger og store, rene flater # Mange små detaljer i hvert felt|Myke overganger mellom fargene|En figur midt i bildet # Når alt unødvendig er borte, blir kontrasten mellom de to fargene det hele bildet handler om. # Hva er tatt bort? # verk:warifjaer
`);
const koP = lesP(`
12 # Kontrast betyr tydelig forskjell. # Kontrast betyr at alt er likt.
12 # Gult synes godt på mørkeblått. # Gult synes godt på hvitt.
12 # Tette streker ser mørke ut. # Tette streker ser lyse ut.
123 # Varme og kalde farger framhever hverandre. # Varme farger synes best mot andre varme farger.
234 # To ulike farger kan være like lyse. # To ulike farger har alltid ulik lyshet.
234 # Rolig bakgrunn gjør blikkfanget tydeligere. # Mye mønster i bakgrunnen gjør blikkfanget tydeligere.
234 # Stor forskjell i størrelse er også en kontrast. # Kontrast handler bare om farger.
345 # Samme grå ser lysere ut på svart enn på hvitt. # Samme grå ser alltid lik ut.
345 # Knip øynene for å se lyshetskontrasten. # Sperr opp øynene for å se lyshetskontrasten.
45 # For mange kontraster kan gjøre et bilde rotete. # Jo flere kontraster, jo lettere er bildet å forstå.
`);
const koLag = tegnsel([
  { g: "123", sp: "Fyll arket med **like former**, men la én være annerledes, så alle ser den først.", o: { format: "kvadrat", farger: ["blå", "oransje", "svart"] }, sjekk: ["Minst åtte former er like", "Én er annerledes i størrelse, farge, form eller retning", "Bare én ting er annerledes"], hint: "Velg hvilken kontrast du vil bruke, før du begynner.", los: { t: "Her er det fargen som skiller seg ut.", f: RUTENETT("varm", tilfeldig(4)) } },
  { g: "2345", sp: "Tegn et **tre eller et hus om natten** med bare svart. Bruk minst tre ulike tettheter av streker.", o: { format: "staaende", farger: ["svart"] }, sjekk: ["Det finnes et felt som er helt hvitt", "Det finnes et felt som er nesten svart", "Det finnes minst ett felt midt imellom"], hint: "Bestem først hvor lyset er. Der tegner du ingenting.", los: { t: "Fra lyst til mørkt med bare streker:", f: F.skravering("kryss", .5, { trapp: 6 }) } }
]);
sjette({
  id: "kh6-kontraster", kap: "Tegne rom og ansikt", navn: "Kontraster som fanger blikket", ikon: "🌗", om: "Lyst mot mørkt, stort mot lite, varmt mot kaldt.",
  forklar: () => [
    { t: "Hva ser du først? Øyet stopper ved det som er **annerledes**. En tydelig forskjell heter **kontrast**.", f: RUTENETT("varm", tilfeldig(2)) },
    { t: "Kontrast kan være mye:\n\n**lyshet**, **størrelse**, **form**, **farge**, **retning** og **overflate**.", f: kol(RUTENETT("størrelse", tilfeldig(3)), RUTENETT("retning", tilfeldig(5))) },
    { t: "Lyshet er den sterkeste. Rembrandt lar ansiktet lyse mot mørket, og da ser vi ikke på noe annet.", f: VERK("rembrandt") },
    { t: "To farger kan være helt ulike og likevel **like lyse**. Da flyter de sammen på avstand. Knip øynene nesten igjen, så ser du det.", f: kol(FELT("rød", "grønn"), FELT("gul", "mørkeblå")) },
    { t: "Øyet sammenligner alltid med **naboen**. Prøv her: De to små firkantene har nøyaktig samme farge. Slå på broa, så ser du det.", f: F.sim("fargekontrast", { par: "lys" }) },
    { t: "Med bare én penn lager du kontrast med **skravering**. Tette streker er mørke, og hvitt papir er lyst.", f: F.skravering("parallell", .5, { trapp: 6 }) },
    { t: "**Lag selv:** Klipp former av svart og hvitt papir og **én** farge. Lag et bilde på 45 minutter der blikket går rett til ett sted. Vis det til tre andre i to sekunder. Du har lyktes når alle tre peker på **samme sted**.", f: VERK("keyser") }
  ],
  oppgave: blanding(["UUSRkpqqbtL", "UuSRkKvqqpbtL", "uSRkKVfqqqpbL", "uSRKVfvqqqpbL", "SRVVfvqqqpbLu"], { U: koUlik, u: koUlik2, S: koSynes, R: koRekke, t: koSkrav, k: koPar.s, K: koVerk, V: koVerk, f: koPar.f, v: koPar.v, b: koBegr.p, q: spm(koQ), p: sanne(koP, "Prøv å knipe øynene nesten igjen i tankene."), L: koLag }),
  rask: raskAv(`
Tydelig forskjell # kontrast
Øyet stopper her # blikkfang
Mørk form uten detaljer # silhuett
Gult mot blått er # varmt mot kaldt
Maur ved elefant # stor mot liten
Hvit mot svart er # lys mot mørk
Bark mot glass # ru mot glatt
Streker som gir skygge # skravering
Hvor ren fargen er # metning
Tomrommet rundt # negativ form
`)
});

/* ---------- Portrett ---------- */
const UTTNAVN = F.ANSIKTSUTTRYKK, UTTRE = { glad: "Munnvikene går opp, og øynene smalner litt.", trist: "Munnvikene går ned, og den indre enden av øyenbrynene løftes.", sint: "Brynene er trukket ned mot nesa, og munnen er stram.", overrasket: "Brynene er høyt oppe, øynene er store, og munnen er åpen.", redd: "Øynene er vidåpne, og brynene er løftet og trukket sammen.", "trøtt": "Øyelokkene henger halvveis ned.", undrende: "Det ene brynet er høyere enn det andre, og munnen er liten.", rolig: "Brynene og munnen er avslappet." };
const poUtt = (n, r) => { const k = r.av(Object.keys(UTTRE)), nesten = { glad: [], trist: ["trøtt", "redd"], sint: [], overrasket: ["redd"], redd: ["overrasket", "trist"], "trøtt": ["trist", "rolig"], undrende: ["overrasket", "redd"], rolig: ["trøtt", "undrende"] }[k], f = r.trekk(Object.keys(UTTRE).filter(x => x !== k && !nesten.includes(x)), 3), p = r.hel(0, 7); return n < 3 || r.av([0, 1]) ? { type: "valg", sp: "Hvilket uttrykk har tegneren gitt dette ansiktet?", fig: F.ansiktsuttrykk(k, { person: p, alt: "Et ansikt" }), svar: stor1(UTTNAVN[k]), feil: f.map(x => stor1(UTTNAVN[x])), hint: "Dekk til munnen med en finger og se på brynene. Dekk så til brynene og se på munnen.", losning: UTTRE[k] } : { type: "valg", sp: `Du skal tegne et ansikt som ser **${UTTNAVN[k]}** ut. Hva gjør du?`, svar: UTTRE[k], feil: f.map(x => UTTRE[x]), hint: "Lag uttrykket selv, og kjenn etter med fingrene hva som flytter seg.", losning: { t: UTTRE[k], f: F.ansiktsuttrykk(k, { person: p }) } }; };
const poUtt2 = (n, r) => { const k = r.av(Object.keys(UTTRE)), u = { trist: ["trøtt", "redd"], overrasket: ["redd"], redd: ["overrasket", "trist"], "trøtt": ["trist", "rolig"], undrende: ["overrasket", "redd"], rolig: ["trøtt", "undrende"] }[k] || [], f = r.trekk(Object.keys(UTTRE).filter(x => x !== k && !u.includes(x)), n < 3 ? 2 : 3), p = r.hel(0, 7); return { type: "valg", sp: `Les beskrivelsen og finn ansiktet:\n\n«${UTTRE[k]}»`, svar: { f: F.ansiktsuttrykk(k, { person: p, strek: n > 2, alt: "Et ansikt" }) }, feil: f.map(x => ({ f: F.ansiktsuttrykk(x, { person: p, strek: n > 2, alt: "Et ansikt" }) })), liten: true, hint: "Ta én del om gangen: først brynene, så øynene, så munnen.", losning: `Ansiktet er ${UTTNAVN[k]}. Små endringer i bryn og munn er nok til å forandre hele ansiktet.` }; };
const RETN = { "Forfra": ["eutyches", "mada", "syk_pike", "kollwitz_selv"], "Fra siden": ["zodiaque", "japansk_lykt"], "Bakfra": ["maanen"] };
const poRetn = (n, r) => { const v = { "Forfra": ["profil", "bak"], "I profil": ["forfra"] }, a = r.av([0, 1]), p = r.hel(0, 5), id = a ? "zodiaque" : r.av(RETN.Forfra); return n < 3 ? { type: "valg", sp: `Hvilket hode er tegnet **${a ? "i profil" : "forfra"}**?`, svar: { f: F.ansiktmaal({ vis: "ingen", navn: false, retning: a ? "profil" : "forfra", person: p, strek: true, alt: "Et hode" }) }, feil: [{ f: F.ansiktmaal({ vis: "ingen", navn: false, retning: a ? "forfra" : "profil", person: p, strek: true, alt: "Et hode" }) }], liten: true, hint: "Hvor mange øyne ser du?", losning: a ? "I profil ser vi hodet rett fra siden. Da ser vi ett øye, og nesa blir en del av omrisset." : "Forfra ser vi begge øynene og begge ørene, og ansiktet er nesten likt på hver side." } : { type: "valg", sp: "Hvordan ser vi ansiktet i dette portrettet?", fig: VERK(id), svar: a ? "I profil" : "Forfra", feil: [a ? "Forfra" : "I profil", "Bakfra", "Rett nedenfra"], hint: "Hvor mange øyne ser du?", losning: a ? "Vi ser hodet rett fra siden. Slik blir pannen, nesa og haken et tydelig omriss." : "Personen ser rett på oss. Da får vi følelsen av å bli sett." }; };
const poRegn = lista([
  { g: "123", f: (n, r) => { const h = 2 * r.hel(6, 15); return regnut(`Hodet du tegner er **${h} cm** høyt fra issen til haken.\n\nHvor langt ned fra issen tegner du øyelinjen?`, h / 2, "cm", "Øynene ligger omtrent midt på hodet. Mange tegner dem for høyt.", `${h} : 2 = **${h / 2} cm**. Panne og hår tar like stor plass som resten av ansiktet.`, [[h / 4, "Da havner øynene høyt oppe i pannen."], [tall(h / 3) === String(h / 3) ? h / 3 : h, "Øynene ligger omtrent på midten."]]); } },
  { g: "2345", f: (n, r) => { const h = 4 * r.hel(3, 8); return regnut(`Hodet er **${h} cm** høyt. Øynene er på midten, og under nesa er **midt mellom øynene og haken**.\n\nHvor langt er det fra under nesa til haken?`, h / 4, "cm", "Finn avstanden fra øynene til haken først.", `Fra øynene til haken er det ${h / 2} cm. Halvparten av det er **${h / 4} cm**.`, [[h / 2, "Det er fra øynene til haken."]]); } },
  { g: "345", f: (n, r) => { const o = r.av([1.5, 2, 2.5, 3]); return regnut(`Det er omtrent plass til **fem** øyebredder bortover et ansikt sett forfra. Øyet du har tegnet, er **${tall(o)} cm** bredt.\n\nHvor bredt blir ansiktet?`, 5 * o, "cm", "Hvor mange øyne får plass bortover?", `5 · ${tall(o)} = **${tall(5 * o)} cm**. Dette er en tommelfingerregel. Ansikter er forskjellige.`, [[2 * o, "Det er bare de to øynene. Det er luft mellom dem og på hver side også."], [3 * o, "Da mangler plassen ytterst på hver side."]]); } },
  { g: "45", f: (n, r) => { const h = r.av([12, 18, 24]), m = h / 4 * 2 / 3; return regnut(`Hodet er **${h} cm** høyt. Fra under nesa til haken er det ${tall(h / 4)} cm, og munnen ligger **en tredel** av veien ned fra nesa.\n\nHvor langt er det fra munnen til haken?`, m, "cm", "Er en tredel brukt opp, er det to tredeler igjen.", `En tredel av ${tall(h / 4)} cm er ${tall(h / 12)} cm. Da er det ${tall(h / 4)} − ${tall(h / 12)} = **${tall(m)} cm** igjen.`, [[h / 12, "Det er fra nesa til munnen."]]); } }
]);
const poSkilt = kurvene(["Selvportrett", "Portrett av en annen"], `
0 # Vincent van Gogh maler sitt eget ansikt foran speilet # Kunstneren og den som er avbildet, er samme person. # 12345
0 # Käthe Kollwitz tegner seg selv, trett og alvorlig # Hun laget over hundre bilder av seg selv. # 2345
0 # Judith Leyster maler seg selv med pensel i hånden # Hun viser hvem hun er: en som maler. # 12345
0 # Rembrandt maler seg selv når han er 53 år # Han malte seg selv fra han var ung til han ble gammel. # 2345
0 # Adélaïde Labille-Guiard maler seg selv sammen med to elever # Også med andre i bildet er det et selvportrett. # 345
0 # Du tar bilde av ditt eget ansikt # En selfie er et selvportrett. # 123
0 # En elev tegner hånden sin og tingene sine og kaller det «Meg» # Et selvportrett må ikke vise ansiktet. # 45
1 # Gustav Klimt maler niåringen Mäda # Kunstneren maler en annen. # 12345
1 # Gustav Vigeland hugger hodet til Henrik Ibsen i marmor # Et portrett kan være en skulptur. # 2345
1 # Berthe Morisot maler datteren Julie # Modellen er datteren, ikke kunstneren. # 2345
1 # Julia Margaret Cameron fotograferer Julia Jackson # Et portrett kan være et foto. # 345
1 # Francisco de Goya maler en gutt i rød drakt # Familien til gutten bestilte bildet. # 1234
1 # Du tegner sidemannen din # Den du tegner, er en annen. # 123
1 # Moche-folket former en krukke etter ansiktet til en leder # Et portrett kan være en bruksting. # 45
`.replace("etter ansiktet til en leder", "som ligner en bestemt mann"), { sp: "Er dette et selvportrett eller et portrett av en annen?", en: t => `**${pkt(t)}**\n\nHva slags portrett er det?`, alle: k => `Hvilke er **${k === "Selvportrett" ? "selvportretter" : "portretter av en annen"}**?`, hint: "Hvem laget bildet, og hvem ser vi?" });
const ATTR = [["leyster", "Pensel, palett og et maleri på staffeli", "at hun er kunstner", "Tingene rundt en person kan fortelle hva personen gjør. De heter attributter."], ["labille_guiard", "Staffeliet, penslene og to elever som ser på", "at hun er en kunstner som underviser", "Hun viser ikke bare hvordan hun ser ut, men også hva hun får til, og hvem hun lærer opp."], ["rembrandt", "Rynker, grått hår og et rolig blikk", "at han er en eldre mann og ikke skjuler det", "Rembrandt gjorde seg ikke yngre enn han var."], ["manuel", "Fuglene, kattene og buret", "at gutten har kjæledyr, og at det er noe utrygt i bildet", "Kattene stirrer på fuglen. Ting og dyr rundt en person kan gi stemning."], ["vigeland_ibsen", "Store kinnskjegg og sammenbitt munn", "at han virker streng og bestemt", "Vigeland overdrev litt og lot steinen være ru, så hodet virker kraftig."]];
const poAttr = (n, r) => { const [id, a, b, los] = r.av(ATTR), f = r.trekk(ATTR.filter(x => x[0] !== id && !(x[0] === "labille_guiard" && id === "leyster") && !(x[0] === "leyster" && id === "labille_guiard")), 3); return { type: "valg", sp: `Hva i dette portrettet forteller **${b}**?`, fig: VERK(id), svar: a, feil: f.map(x => x[1]), hint: "Let etter ting, klær og ansiktsuttrykk i bildet. Hva finner du virkelig der?", losning: los }; };
const poAars = delene("verk_fire_aarstider", `
vinter # vinteren # Den gamle, knudrete trestammen. # 12345
host # høsten # Eplene og druene. # 12345
sommer # sommeren # Kornaksene. # 345
vaar # våren # De små blomstene. # 12345
`, { om: "«Fire årstider i ett hode» av Giuseppe Arcimboldo", jobb: "Arcimboldo bygde et hode av planter. Hvilken årstid er dette?", hint: "Når på året finnes plantene?" });
const poBegr = begreper(`
portrett # et bilde av en bestemt person # 12345
selvportrett # et bilde kunstneren har laget av seg selv # 12345
profil # hodet sett rett fra siden # 12345
halvprofil # hodet er snudd litt til siden, så vi ser begge øynene # 345
modell # den som blir tegnet eller malt # 12345
byste # en skulptur av hode, hals og kanskje litt av skuldrene # 345
attributt # en ting som forteller hvem personen er eller hva personen gjør # 345
karikatur # en tegning som overdriver noe hos en person # 2345
blikk # retningen og uttrykket i øynene # 1234
proporsjoner # størrelsen på delene i forhold til hverandre # 2345
omriss # linjen rundt hele formen # 1234
`);
const poQ = lesQ(`
12 # Hva er det **viktigste** når du skal tegne et portrett som ligner? # Å se nøye på personen hele tiden # Å tegne så fort som mulig|Å bruke mange farger|Å tegne øynene helt øverst # Se mer på personen enn på arket. Da tegner du det du ser, og ikke det du tror. # Hvor bør blikket ditt være mest?
12 # Mange tegner øynene for **høyt**. Hvor er de egentlig? # Omtrent midt på hodet # Rett under håret|Like over munnen|Helt øverst i pannen # Mål selv med blyanten: fra issen til øynene og fra øynene til haken. # Hva er over øynene: bare panne, eller hår også?
12 # Du skal tegne en klassekamerat i 20 minutter. Hva gjør du først? # Spør om det er greit # Begynner med øyevippene|Tar et bilde i smug|Tegner bakgrunnen ferdig # Den som er modell, skal ha sagt ja, og skal få bestemme om tegningen henges opp. # Hva ville du selv ønsket?
123 # Hva er forskjellen på et portrett og en tegning av «en person»? # Et portrett viser en bestemt person # Et portrett må være i farger|Et portrett er alltid malt|Et portrett viser alltid hele kroppen # Portretter kan være tegnet, malt, fotografert eller hugget i stein. # Hvem ligner bildet på?
234 # Van Gogh malte minst 24 selvportretter mens han bodde i Paris. Hvorfor brukte han seg selv? # Det kostet penger å betale modeller # Han likte ikke andre mennesker|Det var forbudt å male andre|Han solgte alle bildene med en gang # Speilet er gratis, og modellen er alltid klar når du er det. # Hva trenger du for å tegne deg selv? # verk:gogh_selv
234 # Gutten Eutyches levde i Egypt for nesten 1900 år siden. Hva gjør at han virker så levende? # Han ser rett på oss, og ansiktet har lys og skygge # Han er tegnet med én tynn strek uten skygge|Han er sett bakfra, så vi må gjette|Han er mye større enn i virkeligheten # Malingen er farge blandet med voks. Bildet ble festet over ansiktet på mumien. # Se på øynene og på kinnet. # verk:eutyches
234 # Den ene siden av ansiktet er nesten svart. Hvordan er bildet **tatt**? # Lyset kommer bare fra den ene siden # Hun sto midt i sola uten skygge|Fotografen brukte blits rett forfra|Bildet er tegnet over med tusj # Lys fra siden gir sterk skygge og viser formen på ansiktet. # Hvor kommer lyset fra? # verk:cameron
234 # Hva gjør det med oss at jenta ser **rett på oss**? # Vi kjenner at hun ser oss tilbake # Vi ser ikke hvor hun er|Vi tror at hun sover|Vi ser bare på gulvet # Blikket er noe av det sterkeste i et portrett. # Prøv å se henne i øynene. Hva skjer? # verk:syk_pike
345 # Kollwitz tegnet dette året etter at sønnen ble drept i krigen. Hvilke **virkemidler** ser vi? # Brede, svarte strøk og mye skygge # Mange klare farger og tynne linjer|Blomster og pynt i bakgrunnen|Et stort smil og lyse farger # Hun sier ikke med ord hva som har skjedd. Strøkene og skyggen gjør bildet tungt. # Hva kan du peke på i selve tegningen? # verk:kollwitz_selv
345 # Bare ansiktet til Mäda har skygger. Kjolen, gulvet og veggen er flate mønstre. Hva blir virkningen? # Ansiktet kommer fram, og resten blir som et teppe # Hele bildet ser ut som et fotografi tatt i en hage|Kjolen ser tyngre ut enn ansiktet|Vi legger bare merke til gulvet # Klimt satte det naturtro mot det flate. Kontrasten leder oss til ansiktet. # Hvor ser du at noe er rundt? # verk:mada
345 # Hvorfor kan to portretter av **samme** person være svært ulike? # Kunstneren velger lys, vinkel og uttrykk # Ansiktet bytter form fra dag til dag hele livet|Bare ett av dem er ekte|Maling endrer alltid utseendet # Et portrett viser både modellen og hvordan kunstneren ser modellen. # Hva kan kunstneren bestemme?
345 # Hva er lurt når du skal tegne **hår**? # Tegne formen på håret først, så noen strøk i retningen det faller # Tegne hvert eneste hårstrå fra topp til bunn|Fylle alt med helt jevn svart farge|Tegne håret til slutt utenpå rammen # Lyse felt der lyset treffer, får håret til å se levende ut. # Ser du ett og ett hårstrå på andre, eller en form?
45 # Kan et selvportrett være **uten ansikt**? # Ja, ting, steder og tegn kan også fortelle hvem du er # Nei, da er det et landskap eller et stilleben i stedet|Nei, da må navnet stå på bildet|Ja, men bare når kunstneren er ukjent # Tenk på hva skoene, rommet eller hendene dine forteller. # Hva ville du lagt fram for å fortelle om deg selv?
45 # En tegner gjør nesa mye større enn den er, for å få folk til å le. Hva heter det, og hva må du tenke på? # Karikatur, og at den kan såre # Profil, og at den må være riktig|Byste, og at den må være av stein|Halvprofil, og at begge øynene skal synes # Karikaturer av folk du kjenner kan lett bli mobbing. Tegn heller en karikatur av deg selv eller en figur du har funnet på. # Hvordan ville det vært å få den tegningen?
5 # Frida Kahlo malte rundt 65 selvportretter. I ett av dem fra 1939 sitter hun **to ganger**, i to ulike drakter. Hva kan et dobbelt selvportrett vise? # At en person har flere sider # At maleren gjorde en feil|At to malere har samarbeidet|At bildet er speilvendt # Den ene har en hvit, europeisk kjole og den andre en drakt fra Mexico. # Hvorfor ville du tegnet deg selv to ganger?
5 # Edmonia Lewis hugget denne figuren i marmor i 1868. Hva er riktig ord for en slik skulptur? # Byste # Relieff|Karikatur|Profil # En byste viser hode, hals og litt av kroppen, og den er rund så du kan gå rundt den. # Kan du gå rundt den? # verk:hiawatha
`);
const poP = lesP(`
12 # Øynene ligger omtrent midt på hodet. # Øynene ligger helt øverst på hodet.
12 # Et selvportrett er laget av den som er på bildet. # Et selvportrett er alltid laget av en venn.
12 # Du skal spørre før du tegner eller fotograferer noen. # Du kan bruke bilder av andre uten å spørre.
123 # Et portrett kan være en skulptur. # Et portrett må være et maleri.
234 # I profil ser vi hodet rett fra siden. # I profil ser vi hodet rett forfra.
234 # Øyenbrynene betyr mye for uttrykket. # Bare munnen viser uttrykk.
234 # Lys fra siden gir skygge på den ene halvdelen av ansiktet. # Lys fra siden gjør hele ansiktet like lyst.
345 # Ting rundt en person kan fortelle hva personen gjør. # Ting rundt en person betyr aldri noe i et portrett.
345 # Mål i ansiktet er gjennomsnitt, og folk er ulike. # Alle ansikter har nøyaktig de samme målene.
45 # Et selvportrett kan være uten ansikt. # Et selvportrett må vise ansiktet forfra.
`);
const poRek = rekkene(`
123 # Du skal tegne et portrett forfra. Hva er en god rekkefølge? # Tegn en lett oval|Tegn øyelinjen midt på|Merk av nese og munn|Tegn øyne, nese og munn|Legg på hår og skygge # Hva må være på plass før du tegner detaljer? # Først de store målene med lett strek, så delene, og til slutt hår og skygge.
345 # Du skal lage et portrett som forteller hvem personen er. Hva er rekkefølgen? # Spør om du får lov|Snakk om hva personen er opptatt av|Velg positur, ting og lys|Lag små skisser|Tegn den beste i stort # Hva må du vite før du velger ting og lys? # Samtykke → bli kjent → valg → skisser → ferdig portrett.
345 # Du skal tegne deg selv foran speilet. Hva er rekkefølgen? # Sett opp speilet så du ser deg uten å snu deg|Sett en lampe på den ene siden|Mål avstandene med blyanten|Tegn de store formene|Legg på skygger der lyset ikke når # Gjør i stand plassen først. # God plass og fast lys gjør at bildet er det samme hver gang du ser opp.
`);
const HODE = `<g fill="none" stroke="#b9b2a4" stroke-width="1.4"><ellipse cx="90" cy="112" rx="58" ry="80"/><path d="M26 112H154" stroke-dasharray="5 4"/><path d="M90 26V198" stroke-dasharray="5 4"/><path d="M52 152H128M60 166H120" stroke-dasharray="3 4"/></g>`;
const poLag = tegnsel([
  { g: "123", sp: "Tegn et ansikt med et **tydelig uttrykk**. Hjelpelinjene er på plass.", o: { format: "staaende", farger: ["svart", "brun", "blå"], bunn: HODE }, sjekk: ["Øynene ligger på linjen midt på hodet", "Både brynene og munnen viser det samme uttrykket", "En annen gjetter riktig uttrykk"], hint: "Lag uttrykket selv foran et speil først. Hva skjer med brynene?", los: { t: "Slik kan et overrasket ansikt se ut som strektegning.", f: F.ansiktsuttrykk("overrasket", { strek: true, person: 1 }) } },
  { g: "2345", sp: "Tegn et selvportrett **uten å se på arket** i ett minutt. Kjenn på ansiktet med den andre hånden.", o: { format: "staaende", farger: ["svart"] }, sjekk: ["Du tegnet uten å se på arket", "Du finner øyne, nese og munn igjen", "Du kan si én ting du oppdaget om ansiktet ditt"], hint: "La fingeren følge ansiktet i samme fart som blyanten.", los: "Tegningen blir skjev, og det er meningen. Øvelsen lærer hånden å følge det du kjenner og ser. Prøv en gang til og sammenlign." },
  { g: "345", sp: "Lag et selvportrett **uten ansikt**: tegn tre ting som forteller hvem du er.", o: { format: "liggende", farger: ["svart", "rød", "blå", "grønn", "gul"] }, sjekk: ["Det er ikke noe ansikt i bildet", "Alle tre tingene forteller noe om deg", "Den viktigste er størst eller står i midten"], hint: "Hva har du alltid i sekken? Hva gjør du helst når du har fri?", los: "Slike ting heter attributter i et portrett. Be en annen fortelle hva bildet sier, før du forklarer." }
]);
sjette({
  id: "kh6-portrett", kap: "Tegne rom og ansikt", navn: "Portrett og selvportrett", ikon: "👤", om: "Tegn et ansikt med uttrykk, og fortell hvem det er.",
  forklar: () => [
    { t: "Et **portrett** viser en bestemt person. Denne gutten het Eutyches og levde i Egypt for nesten 1900 år siden. Han ser rett på oss.", f: VERK("eutyches") },
    { t: "Målene er en hjelp: Øynene ligger omtrent **midt på** hodet. Under nesa er midt mellom øynene og haken. Folk er ulike, så stol mest på det du **ser**.", f: F.ansiktmaal({}) },
    { t: "**Brynene og munnen** lager uttrykket. Bare litt opp eller ned forandrer alt.", f: kol(F.ansiktsuttrykk("sint", { person: 2 }), F.ansiktsuttrykk("overrasket", { person: 2 })) },
    { t: "Sett fra siden heter det **profil**. Da ser du ett øye, og pannen, nesa og haken blir et omriss.", f: F.ansiktmaal({ retning: "profil" }) },
    { t: "I et **selvportrett** er kunstneren sin egen modell. Käthe Kollwitz laget over hundre. Dette er fra året etter at hun mistet sønnen i krigen.", f: VERK("kollwitz_selv") },
    { t: "Ting i bildet forteller også. Judith Leyster holder penslene og viser at hun er **maler**. Hun snur seg mot oss, som om vi nettopp kom inn.", f: VERK("leyster") },
    { t: "**Lag selv:** Tegn deg selv foran speilet på A3 med blyant eller kull i 60 minutter. Sett en lampe på den ene siden. Mål med blyanten før du tegner. Du har lyktes når **øynene er midt på hodet**, og en annen kan si hvilken stemning du er i.", f: F.ansiktmaal({ vis: "midt", strek: true }) }
  ],
  oppgave: blanding(["UuaeskqqpL", "UuasekbqqpL", "UuaekAbfqqqpLr", "uUaekAjbqqqprLv", "UaekAjbvqqqprL"], { U: poUtt, u: poUtt2, a: poRetn, e: poRegn, s: poAars.t, j: poAars.g, k: poSkilt.s, f: poSkilt.f, v: poSkilt.v, A: poAttr, b: poBegr.p, q: spm(poQ), p: sanne(poP, "Tenk på portrettene du har sett."), r: poRek, L: poLag }),
  rask: raskAv(`
Bilde av en person # portrett
Bilde av deg selv # selvportrett
Hodet fra siden # profil
Den som blir tegnet # modell
Hode og hals i stein # byste
Overdriver noe # karikatur
Midt på hodet # øynene
Viser sinne først # brynene
Linjen rundt formen # omriss
Pensel i hånda viser # maler
`)
});

/* ---------- Abstrakt kunst ---------- */
// Kunst etter oppskrift: bildet følger tre regler, og de gale bryter én av dem
const AFORM = { sirkel: "sirkler", firkant: "firkanter", trekant: "trekanter", pinne: "rette streker" }, AFARG = [["#1d1a2f"], ["#d92332", "#1d61bd"], ["#f5861f", "#1f5a37"], ["#ffdf1f", "#43409f", "#d92332"], ["#0f8d96", "#a42472", "#fdb31c"]];
const KOMP = ({ form, farger, stor, tett }, r) => { const P = r.bland([[46, 44], [120, 40], [196, 48], [268, 42], [52, 112], [130, 118], [206, 108], [272, 122], [44, 182], [122, 188], [198, 178], [266, 184]]), ant = tett ? 12 : 5, bas = "#fbf8f0"; return F.svg(312, 226, `<rect width="312" height="226" rx="6" fill="${bas}" stroke="#8886"/>` + P.slice(0, ant).map(([x, y], i) => FORM(Math.min(262, Math.max(50, x + r.hel(-8, 8))), Math.min(178, Math.max(48, y + r.hel(-6, 6))), stor && !i ? 44 : tett ? 13 : 17, form, farger[i % farger.length], form === "sirkel" ? 0 : r.hel(0, 17) * 10)).reverse().join(""), { alt: "Et abstrakt bilde av enkle former", maks: 312 }); };
const REGEL = { form: k => `Bare **${AFORM[k.form]}**`, farger: k => k.farger.length === 1 ? "Bare **én** farge" : `**${stor1(tallord(k.farger.length))}** farger`, stor: k => k.stor ? "**Én** form er mye større enn de andre" : "**Alle** formene er like store", tett: k => k.tett ? "**Mange** former over hele arket" : "**Få** former med mye luft" };
const TOLK = (n, r) => { const k = { form: r.av(Object.keys(AFORM)), farger: r.av(AFARG), stor: n > 2 && r.av([true, false]), tett: r.av([true, false]) }, br = r.trekk(n < 3 ? ["form", "farger", "tett"] : ["form", "farger", "stor", "tett"], 3), ny = b => ({ ...k, [b]: b === "form" ? r.av(Object.keys(AFORM).filter(x => x !== k.form)) : b === "farger" ? r.av(AFARG.filter(x => x.length !== k.farger.length)) : !k[b] }); return { k, br, ny }; };
const abOpp = (n, r) => { const { k, br, ny } = TOLK(n, r); return { type: "valg", sp: `Hvilket bilde følger **alle** reglene i oppskriften?\n\n${br.map((b, i) => `${i + 1}. ${REGEL[b](k)}`).join("\n")}`, svar: { f: KOMP(k, r) }, feil: br.map(b => ({ f: KOMP(ny(b), r) })), liten: true, hint: "Ta én regel om gangen, og stryk bildene som bryter den.", losning: "Hvert av de andre bildene bryter én av reglene. Kunstnere kan lage abstrakte bilder etter en oppskrift. Da kan samme oppskrift gi mange ulike bilder." }; };
const abRegel = (n, r) => { const { k, br, ny } = TOLK(n, r), b = br[0], sanne = br.slice(1), g = ny(b); return { type: "valg", sp: "Bildet skulle følge oppskriften, men én regel er **brutt**. Hvilken?", fig: KOMP(g, r), svar: REGEL[b](k).replace(/\*\*/g, ""), feil: sanne.map(x => REGEL[x](k).replace(/\*\*/g, "")), hint: "Tell farger, se på formene og sammenlign størrelsene.", losning: `Bildet har i stedet dette: ${liten1(REGEL[b](g).replace(/\*\*/g, ""))}. De andre reglene er fulgt.` }; };
const ABK = { 0: ["ginevra", "melkepiken", "haaret_flettes", "brudeferd", "ruysch"], 1: ["klee_baat", "hellesen", "marc_tiger", "klee_line", "macke"], 2: ["mondrian_rute", "popova", "warifjaer", "amishteppe"] }, ABN = ["Naturtro", "Forenklet motiv", "Bare form og farge"];
const abSort = (n, r) => { const l = [0, 1, 2].flatMap(k => r.trekk(n < 3 && k === 1 ? ["klee_baat", "hellesen", "marc_tiger", "klee_line"] : ABK[k], k === 1 || n > 2 ? 2 : 1).map(id => [id, k])); return { type: "sorter", sp: "Hvor mye ligner bildene på noe vi kan kjenne igjen? Sorter.", kurver: ABN, ting: r.bland(l).map(([id, k]) => [{ ...LITE(id), t: "" }, k]).map(([a, k]) => [{ f: a.f }, k]), hint: "Kan du si hva bildet er av, bare ved å se på det?", losning: ABN.map((t, k) => `**${t}:** ${l.filter(x => x[1] === k).map(x => TITTEL(x[0])).join("; ")}.`).join("\n") + "\nOvergangen er glidende. Mellom naturtro og abstrakt finnes det mange trinn." }; };
const BYG = ["katt", "fisk", "hus", "fugl", "hund", "blomst", "tre", "ugle", "sommerfugl", "gris", "skilpadde", "tog", "bil"];
const abTrinn = (n, r) => { const k = r.av(BYG); return { type: "rekke", sp: `Et bilde kan forenkles i trinn. Legg bildene fra **mest lik en ${({ hus: "ekte husvegg", tre: "ekte trekrone", tog: "ekte togvogn" })[k] || k}** til **mest abstrakt**.`.replace(/en ekte husvegg/, "et hus").replace(/en ekte trekrone/, "et tre").replace(/en ekte togvogn/, "et tog"), svar: [3, 2, 1].map(s => ({ f: F.bygdav(k, { steg: s, alt: "Et trinn i forenklingen" }) })), hint: "Hvilket bilde har flest detaljer? Hvilket har bare løse former?", losning: "Først forsvinner detaljene. Så løses formene fra hverandre, og til slutt er bare form og farge igjen. Å forenkle slik kalles å **abstrahere**." }; };
const abMon = delene("verk_mondrian_rute", `
gul # det gule feltet # Det ligger ut mot kanten øverst. # 1234
blaa # det blå feltet # Ligger på motsatt side av det gule og er mindre. # 1234
svart # det svarte feltet # Den mørkeste flaten. # 12
rod # det røde feltet # Et bittelite felt nederst. Lite, men sterkt i fargen. # 12345
linje # en svart linje # Deler flaten loddrett eller vannrett, aldri på skrå. # 345
`, { om: "«Ruteformet komposisjon» av Piet Mondrian", jobb: "Let i bildet av Piet Mondrian. Hvilken del er dette?", hint: "Begynn øverst og gå rundt kanten." });
const abBegr = begreper(`
abstrakt kunst # viser form og farge uten et motiv vi kjenner igjen # 12345
figurativ kunst # viser noe vi kan kjenne igjen # 12345
motiv # det bildet viser # 12345
å abstrahere # å forenkle og ta bort detaljer # 2345
komposisjon # måten delene i bildet er ordnet på # 12345
rytme # former eller farger som gjentas # 12345
balanse # at bildet kjennes i likevekt # 1234
grunnfarger # hos Mondrian: rødt, gult og blått # 2345
improvisasjon # noe som blir til mens du lager det # 345
geometriske former # sirkler, trekanter og firkanter # 1234
`);
const abQ = lesQ(`
12 # Hva er **abstrakt kunst**? # Kunst som viser form og farge uten et motiv vi kjenner igjen # Kunst som er laget av barn uten hjelp fra en voksen|Kunst som alltid er malt i svart og hvitt på papir|Kunst som viser et landskap slik det ser ut fra et fly # Kunst som viser noe vi kjenner igjen, kalles figurativ. # Hva kan et bilde være laget av hvis det ikke forestiller noe?
12 # Piet Mondrian brukte bare noen få slags **former og linjer** i dette bildet. Hvilke? # Rette linjer og kantete felt # Bølger og sirkler|Bare prikker og flekker|Buer og snirkler # Han ville klare seg med det aller enkleste. Også fargene er få: rødt, gult og blått, og svart, hvitt og grått. # Finnes det noe rundt i bildet? # verk:mondrian_rute
12 # Noen sier: «Jeg ser ikke hva dette bildet er av.» Hva er et godt svar? # Se på fargene og formene. Hva gjør de med deg? # Da er bildet feil, og du kan gå videre|Da må du snu bildet på hodet|Da er det ikke lov å si noe om det # Et abstrakt bilde trenger ikke å være av noe. # Må musikk handle om noe for at du skal like den?
123 # Paul Klee tegnet en båt med få, tynne streker. Er bildet abstrakt? # Nei, det er forenklet, men viser en båt # Ja, for det er malt i rosa og blått|Ja, for båten er tegnet uten passasjerer|Nei, for alle bilder med streker er naturtro # Forenklede bilder ligger mellom det naturtro og det helt abstrakte. # Kjenner du igjen motivet? # verk:klee_baat
234 # Bildet heter «Balalaika», et strengeinstrument. Hva har Thorvald Hellesen gjort? # Delt instrumentet i biter og vist det fra flere sider # Fotografert instrumentet i sollys fra én side|Tegnet instrumentet så nøyaktig som mulig|Malt et landskap med instrumentet i bakgrunnen # Han var en av de første norske kunstnerne som arbeidet slik. # Finn strengene og det runde hullet. # verk:hellesen
234 # Hva får det store, oransje feltet til å se ut som det er **foran** de andre? # Det dekker noe av flatene bak # Det er malt sist i uka|Det er det eneste med rette kanter|Det ligger nederst i hjørnet # Overlapping gir dybde også når bildet ikke forestiller noe. Varme farger ser dessuten ofte ut til å komme nærmere. # Hvilke kanter er hele, og hvilke er avbrutt? # verk:popova
234 # Kandinskij malte landsbyen Murnau i 1909. Hvordan er bildet på vei mot det abstrakte? # Fargene er ikke slik de er i virkeligheten, og formene er forenklet # Husene er tegnet med linjal, og alle vinduene er med|Bildet er helt uten noe vi kjenner igjen|Fargene er nøyaktig slik et kamera ville sett dem # Noen år senere malte han bilder nesten uten motiv. # Har du sett en slik bakke? # verk:murnau
234 # Hvordan kan du lage **rytme** i et abstrakt bilde? # Gjenta en form med jevn eller ujevn avstand # Bruke bare én form én gang midt på arket|Male hele arket i én og samme rolige farge|Skrive tittelen med store bokstaver # Rytme i et bilde er det samme som i musikk: noe som kommer igjen. # Hva er rytme i musikk?
345 # Bildet «Rustning» av Ragnhild Keyser har en tittel som peker på en ting. Hva gjør tittelen? # Får oss til å lete etter en figur i formene # Forteller hvor bildet henger, og hvem som eier det|Gjør at bildet blir naturtro|Viser at bildet ikke er ferdig # Uten tittelen ville mange bare sett flater og en rød sirkel. # Prøv å se bildet uten tittelen, og så med. # verk:keyser
345 # Teppet er vevd av en kvinne i dinéfolket, lenge før 1900-tallets abstrakte malere. Hva kan vi lære av det? # At folk har laget bilder av bare form og farge i lang tid # At abstrakt kunst bare finnes i Europa|At mønster ikke kan være vakkert og nyttig samtidig|At alle tepper har skjulte figurer av dyr # Teppet ble brukt rundt skuldrene, og det har en nøye uttenkt komposisjon. # Er teppet eldre eller yngre enn maleriet til Mondrian? # verk:navajo
345 # Svenske Hilma af Klint begynte på en stor serie abstrakte bilder i 1906. Hun bestemte at de ikke skulle vises før 20 år etter at hun var død. Hva ble følgen? # Få visste om bildene i lang tid # Bildene ble de mest kjente i verden med en gang|Bildene ble malt over|Bildene ble solgt før de var ferdige # Kunsthistorien endrer seg når vi finner nye verk. # Hvem kunne se bildene i de årene?
345 # Hvordan kan **balanse** se ut uten at bildet er likt på begge sider? # Én stor form på den ene siden og flere små på den andre # Alle formene samlet i det ene hjørnet av bildet|Ingen former i det hele tatt|Like mange former i hver eneste rute # Tenk på en vippe: én tung kan veie opp for mange lette. # Hvordan får du en vippe til å stå rett med én voksen og to barn?
45 # Hva er en god måte å begynne på når du skal lage et abstrakt bilde av **en lyd**? # Lytte og spørre: Er den spiss, myk, lang eller hakkete? # Tegne instrumentet så likt som mulig, med alle delene|Skrive navnet på lyden midt på arket|Finne et bilde av lyden på nettet # Da oversetter du egenskaper ved lyden til linjer, former og farger. # Hva kan både en lyd og en strek være?
45 # Kunstneren har skåret tigeren og skogen i de samme kantete formene. Hva blir virkningen? # Dyret og skogen glir nesten sammen # Tigeren ser ut til å fly|Skogen ser ut som et kart|Vi ser bare tigerens skygge # Franz Marc brukte bare svart og hvitt. Vi må lete litt etter øyet og stripene. # Hvor slutter tigeren? # verk:marc_tiger
5 # «Et barn kunne laget det», sier en på museet om et abstrakt bilde. Hva er det beste svaret? # Spør hva kunstneren har valgt, og hvorfor # Si at bare voksne kan forstå slik kunst|Si at alle bilder på museum er like gode|Si at det må være enkelt å male bare firkanter # Hvor stor, hvilken farge, hvor på flaten: Hvert valg er prøvd og vurdert. Det er også lov å ikke like bildet. # Hva kan dere snakke om i stedet for å krangle?
5 # Mondrian snudde lerretet på spissen, men lot linjene være loddrette og vannrette. Hva skjer med feltene ved kanten? # De blir kuttet på skrå og ser ut til å fortsette utenfor # De blir runde og ser ut til å rulle|De blir like store som feltene i midten|De blir borte, så bare det hvite er igjen # Bildet kjennes større enn lerretet. # Hva ville du sett hvis bildet fortsatte? # verk:mondrian_rute
`);
const abP = lesP(`
12 # Et abstrakt bilde trenger ikke å være av noe. # Et abstrakt bilde må ha minst én person.
12 # Figurativ kunst viser noe vi kjenner igjen. # Figurativ kunst er bare former og farger.
123 # Å gjenta en form gir rytme. # Å gjenta en form er alltid en feil.
234 # Folk kan oppleve et abstrakt bilde ulikt. # Et abstrakt bilde har én riktig forklaring.
234 # Å abstrahere er å forenkle. # Å abstrahere er å legge til flere detaljer.
234 # Abstrakte bilder er ofte nøye planlagt. # Abstrakte bilder lages alltid uten å tenke.
345 # Et bilde kan ligge mellom det naturtro og det abstrakte. # Et bilde er enten helt naturtro eller helt abstrakt.
345 # Tittelen kan endre hva vi ser. # Tittelen har aldri noe å si for hva vi ser.
45 # Mønstre med bare former er laget lenge før 1900-tallet. # Ingen brukte bare former og farger før 1900-tallet.
`);
const abRek = rekkene(`
234 # Du skal lage et abstrakt bilde av et tre. Hva er rekkefølgen? # Tegn et ekte tre nøye|Ta bort blader og små greiner|Gjør stammen og greinene til rette linjer|Bruk bare linjene og feltene mellom dem # Hva må du ha sett på før du kan forenkle? # Fra det du ser, mot stadig færre detaljer, til bare linjer og flater er igjen.
345 # Du skal lage kunst etter en oppskrift. Hva er rekkefølgen? # Bestem tre regler|Skriv reglene ned|La tre andre lage hvert sitt bilde etter dem|Heng bildene ved siden av hverandre|Snakk om hva som ble likt og ulikt # Hva må være ferdig før de andre kan begynne? # Reglene er kunstverket ditt. Bildene viser hvor mye som ikke var bestemt.
`);
const abLag = tegnsel([
  { g: "123", sp: "Lag et abstrakt bilde etter denne oppskriften:\n\n1. Bare rette linjer\n2. Linjene går fra kant til kant\n3. Fargelegg bare **tre** av feltene", o: { format: "kvadrat", farger: ["svart", "rød", "gul", "blå"] }, sjekk: ["Alle linjene er rette og når kanten", "Akkurat tre felt har farge", "Resten er hvitt"], hint: "Begynn med fem eller seks linjer. De kan gå på skrå.", los: "Bildet ditt er ulikt alle andres, selv om reglene er de samme. Prøv å lage en ny oppskrift og gi den til en annen." },
  { g: "2345", sp: "Tegn **en lyd**, for eksempel regn, en motorsag eller en klokke. Ingen ting vi kjenner igjen, bare linjer, former og farger.", o: { format: "liggende", farger: ["svart", "blå", "oransje", "rød", "grønn"] }, sjekk: ["Det finnes ingen ting i bildet du kan sette navn på", "Noe gjentar seg", "Du kan forklare hvorfor linjene er spisse, myke, tette eller tynne"], hint: "Lukk øynene og hør for deg lyden. Er den hakkete eller myk? Kommer den igjen?", los: { t: "Dette bildet er laget med raske, skrå former. Hvilken lyd passer?", f: F.uttrykk("energisk", { fro: 3 }) } }
]);
sjette({
  id: "kh6-abstrakt", kap: "Kunst som sier noe", navn: "Abstrakt kunst", ikon: "🔺", om: "Bilder av form og farge, uten noe vi kjenner igjen.",
  forklar: () => [
    { t: "Hva er dette bildet av? Ingenting! Ljubov Popova satte store flater mot hverandre, og det er **flatene** bildet handler om.", f: VERK("popova") },
    { t: "Kunst som viser noe vi kjenner igjen, heter **figurativ**. Kunst uten et slikt motiv heter **abstrakt**. Mange bilder ligger midt imellom.", f: VERK("klee_baat") },
    { t: "Å **abstrahere** er å forenkle: Ta bort detaljer, bruk enkle former, og ta formene fra hverandre.", f: kol(F.bygdav("katt", { steg: 3 }), F.bygdav("katt", { steg: 2 }), F.bygdav("katt", { steg: 1 })) },
    { t: "Kandinskij sammenlignet maling med **musikk**. En sang uten ord kan gjøre deg glad, og det kan en gul flekk også. Finner du de to kanonene han likevel lot stå igjen?", f: VERK("improvisasjon") },
    { t: "Mondrian brukte bare rette linjer og **få farger**. Se hvor nøye feltene er plassert. Flytt ett, og balansen er en annen.", f: VERK("mondrian_rute") },
    { t: "Du kan lage kunst etter en **oppskrift**: «Bare trekanter. To farger. Én er mye større.» Samme oppskrift gir et nytt bilde hver gang.", f: kol(KOMP({ form: "trekant", farger: AFARG[1], stor: true, tett: false }, tilfeldig(6)), KOMP({ form: "trekant", farger: AFARG[1], stor: true, tett: false }, tilfeldig(9))) },
    { t: "**Lag selv:** Skriv en oppskrift med tre regler. Klipp og lim et bilde etter den på 45 minutter, i farget papir. Gi så oppskriften til en annen. Du har lyktes når begge bildene **følger reglene**, men ser ulike ut.", f: VERK("keyser") }
  ],
  oppgave: blanding(["OOTSmgbqqpL", "OGTSmgbqqpL", "OGTSgbvqqqprL", "OGTSgvhqqqprL", "OGTSghvqqqprL"], { O: abOpp, G: abRegel, T: abTrinn, S: abSort, m: abMon.t, g: abMon.g, b: abBegr.p, v: abBegr.o, h: abBegr.h, q: spm(abQ), p: sanne(abP, "Tenk på bildene av Mondrian, Klee og Popova."), r: abRek, L: abLag }),
  rask: raskAv(`
Uten motiv # abstrakt
Viser noe vi kjenner # figurativt
Det bildet viser # motivet
Forenkle # abstrahere
En form som gjentas # rytme
Likevekt i bildet # balanse
Malte ruter og linjer # Mondrian
Sammenlignet med musikk # Kandinskij
Malte «Rustning» # Keyser
Trekant og sirkel er # geometriske
`)
});

/* ---------- Symboler ---------- */
const SYM = [["due", "🕊️", "fred", "12345"], ["hjerte", "❤️", "kjærlighet", "12345"], ["vektskål", "⚖️", "rettferdighet", "2345"], ["firkløver", "🍀", "hell og lykke", "12345"], ["krone", "👑", "makt og kongehus", "12345"], ["timeglass", "⏳", "tid som går", "12345"], ["lyspære", "💡", "en idé", "12345"], ["hodeskalle", "💀", "død eller fare", "12345"], ["ugle", "🦉", "klokskap", "2345"], ["ring", "💍", "ekteskap", "1234"], ["anker", "⚓", "trygghet og håp", "345"], ["lenke", "🔗", "at noe er knyttet sammen", "345"]];
const syPar = (n, r) => { const l = r.trekk(SYM.filter(x => x[3].includes(n)), n < 3 ? 3 : 4); return { type: "par", sp: "Hva forbinder mange her i landet med disse symbolene?", par: l.map(x => [x[1] + " " + x[0], x[2]]), hint: "Hvor har du sett tegnet før?", losning: l.map(x => `**${stor1(x[0])}:** ${x[2]}`).join("\n") + "\nHva et symbol betyr, må læres. Andre steder og til andre tider kan det bety noe annet." }; };
const SYLIKE = [["hjerte", "ring", "lenke"], ["firkløver", "anker"], ["timeglass", "hodeskalle"]]; // Symboler som kan passe til det samme
const syValg = (n, r) => { const l = SYM.filter(y => y[3].includes(n)), x = r.av(l), f = r.trekk(l.filter(y => y !== x && !SYLIKE.some(g => g.includes(x[0]) && g.includes(y[0]))), 3); return { type: "valg", sp: `Du skal lage et merke om **${x[2]}**. Hvilket symbol passer best?`, svar: x[1] + " " + x[0], feil: f.map(y => y[1] + " " + y[0]), hint: "Hvilket tegn ville flest kjenne igjen uten tekst?", losning: `${stor1(x[0])} er et vanlig symbol på ${x[2]} hos oss.` }; };
const PIK = { person: "", rullestol: "Tilrettelagt for rullestol", sykkel: "For sykler", buss: "Buss", telt: "Leirplass", bad: "Badeplass", fottur: "Fottur", vann: "Drikkevann", mat: "Spisested", bok: "Bibliotek", "søppel": "Kast søppel her", heis: "Heis", foto: "Utsiktspunkt", ut: "Utgang" }; delete PIK.person;
const syPik = (n, r) => { const [k, ...f] = r.trekk(Object.keys(PIK), 4), b = r.av([0, 1]); return b ? { type: "valg", sp: "Hva betyr dette piktogrammet?", fig: F.piktogram(k, { maks: 130, alt: "Et piktogram" }), svar: PIK[k], feil: f.map(x => PIK[x]), hint: "Hva er tegnet, og hvor ville du sett det?", losning: `Det betyr «${PIK[k]}». Et piktogram er forenklet så mye at det kan forstås uten ord.` } : { type: "valg", sp: `Hvilket piktogram betyr **«${PIK[k]}»**?`, svar: { f: F.piktogram(k) }, feil: f.map(x => ({ f: F.piktogram(x) })), liten: true, hint: "Se etter én tydelig ting som hører til stedet.", losning: "Et godt piktogram viser én ting med få former, og den kan kjennes igjen på avstand." }; };
const FORBUD = { hund: ["Hunder har ikke adgang", "Hunder må gå i bånd", "Her selges det hunder"], sykkel: ["Sykling er ikke lov", "Sykler kan leies her", "Sykler må ha lys"], bad: ["Bading er ikke lov", "Badeplassen er varm", "Her er det svømmekurs"], foto: ["Det er ikke lov å ta bilder", "Her er det fin utsikt", "Kamera er til salgs"], mat: ["Det er ikke lov å spise her", "Maten er gratis", "Kniv og gaffel må vaskes"], telt: ["Det er ikke lov å sette opp telt", "Teltplassen er full av folk", "Telt kan lånes her"] };
const syForbud = (n, r) => { const k = r.av(Object.keys(FORBUD)), [a, ...f] = FORBUD[k]; return { type: "valg", sp: "Tegnet er satt sammen av **to** symboler. Hva betyr det til sammen?", fig: F.piktogram(k, { slag: "forbud", maks: 140, alt: "Et rundt skilt med skrå strek over en tegning" }), svar: a, feil: f, hint: "Hva betyr den røde ringen med skrå strek?", losning: `Rød ring med strek betyr forbud. Tingen inni sier hva som er forbudt: ${liten1(a)}. Symboler kan settes sammen, nesten som ord.` }; };
const syNauny = delene("verk_nauny", `
vekt # vekten # Hjertet til den døde blir veid her. # 12345
anubis # Anubis # Han har sjakalhode og passer på vekten. # 12345
osiris # Osiris # Han sitter med høy krone og følger med. # 12345
skrift # hieroglyfene # Små bildetegn som er skrift. # 2345
`, { om: "et bilde fra dødeboka til Nauny", jobb: "Dette er fra en egyptisk dødebok, omtrent 3000 år gammel. Hva er dette?", hint: "Se etter hodet, kronen og tingene de har rundt seg." });
const SYMV = [["nataraja", "Ringen av flammer", "at verden skapes, går under og blir skapt på nytt", "Shiva er en av de viktigste gudene i hinduismen. Dansen og flammeringen viser at alt er i bevegelse."], ["syk_pike", "Rosen som mister bladene", "at livet er skjørt", "Rosen visner. Krohg hadde selv mistet en søster."], ["klee_line", "En figur som går på line", "å holde balansen", "Klee brukte linedanseren som et bilde på balanse."], ["ikon", "Hånden som peker mot barnet", "«Dette er den som viser vei»", "Denne typen ikon kalles «hun som viser vei». Maria peker på Jesus."]];
const syVerk = (n, r) => { const [id, a, b, los] = r.av(SYMV), f = r.trekk(SYMV.filter(x => x[0] !== id), 3), snu = r.av([0, 1]); return snu ? { type: "valg", sp: `Hva i dette verket kan stå for **${b.replace(/[«»]/g, x => x)}**?`, fig: VERK(id), svar: a, feil: f.map(x => x[1]), hint: "Hvilke av svarene kan du faktisk finne i bildet?", losning: los } : { type: "valg", sp: `**${a}**${a.includes(" som ") ? "," : ""} er et symbol i dette verket. Hva står det for?`, fig: VERK(id), svar: stor1(b), feil: f.map(x => stor1(x[2])), hint: "Tenk på hva tingen gjør eller hva som skjer med den.", losning: los }; };
const syKurv = kurvene(["Symbol", "Bare en ting"], `
0 # et hjerte tegnet på et kort til en venn # Det står for vennskap eller kjærlighet. # 12345
0 # en due på en plakat om fred # Dua står for fred. # 12345
0 # en lyspære over hodet til en tegneseriefigur # Den betyr at figuren har fått en idé. # 12345
0 # et timeglass i et maleri om å bli gammel # Det står for tiden som går. # 2345
0 # en krone på et riksvåpen # Den står for kongemakten. # 2345
0 # en rød ring med strek over # Den betyr at noe er forbudt. # 12345
0 # en visnende rose i hendene på en syk jente i et maleri # Den kan stå for at livet er skjørt. # 345
0 # en løve på et skjold # Den står for styrke og mot. # 1234
1 # en lyspære i en butikkhylle # Den er til salgs og skal brukes i en lampe. # 12345
1 # et timeglass ved siden av gryta når eggene koker # Det måler tiden og betyr ikke noe mer. # 2345
1 # en due som spiser brødsmuler på torget # Det er bare en fugl. # 12345
1 # en rose i hagen # Den står der og vokser. # 1234
1 # en vekt på kjøkkenet # Den brukes til å veie mel. # 2345
1 # et anker som ligger på havnebunnen # Det holder båten på plass. # 345
`, { sp: "Når er tingen et symbol, og når er den bare en ting?", en: t => `**${stor1(t)}**\n\nEr dette et symbol eller bare en ting?`, alle: k => k === "Symbol" ? "Hvor er tingen brukt som et **symbol**?" : "Hvor er tingen **bare en ting**?", hint: "Står den for noe mer enn seg selv der den er?" });
const syBegr = begreper(`
symbol # et tegn som står for noe mer enn seg selv # 12345
piktogram # en enkel tegning som forstås uten ord # 12345
logo # tegnet til en bedrift eller en forening # 12345
hieroglyfer # bildetegn egypterne brukte som skrift # 2345
våpenskjold # skjold med tegn for et land, en by eller en slekt # 2345
maskot # en figur som hører til et lag eller et arrangement # 1234
adinkra # tegn med betydning fra akanfolket i Ghana # 345
attributt # en ting som viser hvem figuren er # 345
å forenkle # å ta bort alt som ikke trengs # 1234
å stilisere # å forenkle en form så den blir tydelig og jevn # 345
`);
const syQ = lesQ(`
12 # Hva er et **symbol**? # Et tegn som står for noe mer enn seg selv # Et tegn som bare er til pynt på klær og ting|En tegning som er helt lik det den viser|En bokstav som mangler i alfabetet # En due på en plakat handler ikke om fugler. Den handler om fred. # Hva tenker du på når du ser et hjerte?
12 # Hvorfor er piktogrammer på en flyplass uten ord? # Folk fra hele verden skal forstå dem # Ord tar lengre tid å male|Det er forbudt å skrive på vegger|Bare de som jobber der, skal lese dem # Et enkelt bilde kan forstås av mange, også av dem som ikke kan språket. # Hvilket språk snakker de som reiser?
12 # Du skal lage et tegn for klassens bokhylle. Hvilken tegning virker best på lang avstand? # En åpen bok med få, tykke streker # En hylle med hundre små bøker i ulike farger|En lang setning om å lese|Et fotografi av hele klassen # Få, tydelige former kan ses på avstand. # Hva ser du når du går ti skritt unna?
123 # Hva betyr dette adinkra-tegnet fra Ghana, som heter **Sankofa**? # Gå tilbake og hent det, altså lær av det som har vært # Løp fort fram, altså vær den første|Vær stille, altså snakk ikke med noen|Alt er tilfeldig, altså bry deg ikke # Akanfolket har mange slike tegn, og de brukes blant annet på stoff. Når du viser et slikt tegn, sier du hvor det kommer fra. # Formen ser ut til å vende tilbake til seg selv. # orn:sankofa
234 # Hvorfor er Osiris og Anubis lette å kjenne igjen i egyptiske bilder? # De har faste kjennetegn, som krone og sjakalhode # De er alltid malt i blått|De har navn skrevet på norsk ved siden av seg|De er alltid tegnet forfra med lukkede øyne # Slike faste kjennetegn heter attributter. Da visste alle hvem de så. # Hva har figurene på hodet? # verk:nauny
234 # Den viktigste figuren er ofte tegnet **størst** i gamle egyptiske bilder. Hva er størrelsen da? # Et symbol på makt # Et mål på hvor langt unna personen er|En feil fordi de manglet linjal|Et tegn på at personen var lang # Her forteller størrelsen om rang, og ikke om avstand slik den gjør i perspektiv. # Hvem var viktigst?
234 # Hvitt er vanlig i brudekjoler i Norge. I noen land i Asia har hvitt vært vanlig i begravelser. Hva viser det? # At farger kan bety ulike ting på ulike steder # At hvitt er den eneste fargen som betyr noe|At det ene landet har misforstått|At farger bare er pynt # Betydningen er noe folk har lært sammen med dem de lever med. # Er betydningen lik overalt?
234 # Kunstneren har latt kattene stirre på fuglen til gutten. Hva kan det være et bilde på? # At noe trygt kan være i fare # At katter er flinke til å lese|At gutten skal ut på reise|At fuglen er tegnet feil # Vi får en følelse av at noe kan skje. Når du tolker, peker du på det du ser. # Hva kan skje om et øyeblikk? # verk:manuel
345 # Hva er lurest å gjøre hvis du vil bruke et tegn fra en annen kultur? # Finne ut hva det betyr, og si hvor det kommer fra # Bruke det uten å si noe, så lenge det er fint|Endre på det og si at du har funnet det på|Bruke bare halve tegnet # Noen tegn er hellige eller hører til en familie. Da lar du dem være og lager heller et eget. # Hva ville du ønsket hvis noen brukte ditt tegn?
345 # Tegnene på gamle samiske trommer ble brukt i religiøse handlinger. Hva er riktig? # De skal ikke kopieres som pynt # De er det samme som runer|De er laget for skoleplakater|De passer best på handlenett # Mange trommer ble tatt eller ødelagt på 1600- og 1700-tallet. Lag dine egne tegn i stedet. # Er alle tegn fritt fram å bruke?
345 # Du skal lage et symbol for **samarbeid**. Hvilken skisse er mest et symbol, og ikke bare et bilde? # To buer som griper inn i hverandre # Et bilde av hele klassen på tur|Et referat fra et møte med alle navnene|En liste med navn # Formen viser selve ideen: to deler som holder hverandre fast. # Hvordan kan en form vise at to hører sammen?
345 # Hvorfor er dette merket lett å huske? # Det har én enkel form og stor kontrast # Det har mange små detaljer og tynne streker|Det har lang tekst|Det har mange lyse farger # Et tegn skal kunne tegnes etter hukommelsen. # Lukk øynene. Kan du tegne det? # pik:telt
45 # Rosen i dette bildet mister bladene. Hvordan vet vi at den kan være et **symbol**, og ikke bare en blomst? # Den passer til resten av bildet og er plassert der vi ser den # Alle blomster i malerier er symboler, uansett hvor de er|Rosen er det eneste som er malt|Kunstneren har skrevet ordet «symbol» på den # Hun er syk, og rosen ligger midt i fanget. Da forteller de to samme historie. # Hva har jenta og rosen til felles? # verk:syk_pike
45 # Hva er forskjellen på et piktogram og en logo? # Et piktogram sier hva noe er, en logo hvem som står bak # Et piktogram er alltid blått, en logo alltid rød|Et piktogram er gammelt, en logo er ny|Et piktogram har tekst, en logo har aldri tekst # Skiltet med en buss viser holdeplassen. Merket på bussen viser selskapet. # Hvem snakker til deg gjennom tegnet?
5 # Et symbol kan **skifte** mening. Hva kan få det til å skje? # At det blir brukt på en ny måte av mange, over lang tid # At det blir tegnet med tykkere strek|At det blir hengt opp innendørs i stedet for ute, i sola|At det blir forminsket på en skjerm # Betydningen ligger ikke i streken, men i hvordan folk bruker tegnet. # Hvem bestemmer hva et tegn betyr?
5 # Hva må du teste for å vite om symbolet ditt virker? # Om andre forstår det uten at du forklarer # Om du selv synes det er finere enn de andres|Om det har alle fargene dine|Om det tok lang tid å lage # Vis det til noen som ikke vet hva det handler om, og spør hva de tror. # Hvem skal forstå tegnet?
`);
const syP = lesP(`
12 # Et symbol står for noe mer enn seg selv. # Et symbol betyr bare det det ligner på.
12 # Et piktogram skal forstås uten ord. # Et piktogram må ha en forklaring under.
12 # Få og tydelige former synes best på avstand. # Mange små detaljer synes best på avstand.
234 # Samme farge kan bety ulike ting på ulike steder. # En farge betyr det samme i hele verden.
234 # Vi må lære hva et symbol betyr. # Alle er født med å vite hva symboler betyr.
234 # Rød ring med strek betyr at noe er forbudt. # Rød ring med strek betyr at noe er gratis.
345 # Sankofa er et tegn fra akanfolket i Ghana. # Sankofa er et veiskilt fra Norge.
345 # Tegn fra samiske trommer skal ikke brukes som pynt. # Tegn fra samiske trommer er fine å kopiere på en veske.
45 # Et symbol virker når andre forstår det. # Et symbol virker når bare den som laget det, forstår det.
`);
const syRek = rekkene(`
234 # Du skal lage et symbol for noe klassen er opptatt av. Hva er rekkefølgen? # Skriv ord som passer til ideen|Tegn ti små, raske forslag|Velg det enkleste|Ta bort alt som ikke trengs|Prøv det på noen som ikke vet hva det betyr # Få mange ideer før du velger. # Ord → mange skisser → velge → forenkle → prøve.
345 # Fra tegning til piktogram: legg i rekkefølge. # Tegn en ekte sykkel nøye|Ta bort eiker, bremser og skygger|Gjør linjene like tykke|Fyll formen med én farge på en rolig bunn # Hva må bort først? # Først den nøyaktige tegningen, så mindre og mindre, til bare det som trengs, er igjen.
`);
const syLag = tegnsel([
  { g: "123", sp: "Lag et **piktogram** til et sted på skolen, for eksempel musikkrommet eller verkstedet. Bare én farge.", o: { format: "kvadrat", farger: ["blå", "svart"] }, sjekk: ["Det er brukt bare én farge", "Det er ingen ord", "En annen gjetter riktig sted"], hint: "Hvilken ene ting finner du bare der?", los: { t: "Slik er noen kjente piktogrammer forenklet:", f: F.piktogram(["bok", "heis", "mat"]) } },
  { g: "2345", sp: "Lag ditt **eget tegn** for en av ideene: mot, vennskap, stillhet eller forandring. Det skal ikke ligne på et du har sett før.", o: { format: "kvadrat", farger: ["svart", "rød", "blå"] }, sjekk: ["Tegnet har høyst fem streker eller former", "Det kan tegnes av en annen etter hukommelsen", "Du kan forklare hvordan formen passer til ideen"], hint: "Spør deg selv: Er ideen rund eller spiss, åpen eller lukket, tung eller lett?", los: "Vis tegnet til to andre og be dem velge mellom de fire ordene. Gjetter de feil, sier de noe viktig om formen din. Endre én ting, og prøv igjen." }
]);
const KORT = F.svg(240, 150, `<rect x="20" y="14" width="200" height="122" rx="8" fill="#fffdf6" stroke="#b9ad92" stroke-width="2"/><path d="M120 116C84 88 78 70 84 56c6-14 27-16 36 2 9-18 30-16 36-2 6 14 0 32-36 60z" fill="#d92332"/>`, { alt: "Et kort med et rødt hjerte", maks: 260 });
FIG.orn = k => F.ornament(k); FIG.pik = k => F.piktogram(k, { maks: 130 });
sjette({
  id: "kh6-symboler", kap: "Kunst som sier noe", navn: "Symboler og tegn", ikon: "🕊️", om: "Når en tegning betyr noe mer enn det den viser.",
  forklar: () => [
    { t: "Et **symbol** står for noe mer enn seg selv. Et hjerte på et kort handler ikke om en muskel i brystet. Hva handler det om?", f: KORT },
    { t: "Et **piktogram** er en tegning som er forenklet så mye at alle kan forstå den raskt, uten ord.", f: F.piktogram(["telt", "bad", "fottur"], { navn: true }) },
    { t: "Symboler kan **settes sammen**. Rød ring med strek betyr forbud. Med en sykkel inni betyr det «sykling forbudt».", f: F.piktogram("sykkel", { slag: "forbud" }) },
    { t: "Kunstnere har brukt symboler i tusenvis av år. Her blir hjertet til den døde veid. Trykk på delene.", f: F.bilde("verk_nauny", { utforsk: true }) },
    { t: "Hva et symbol betyr, må **læres**. *Sankofa* fra akanfolket i Ghana betyr «gå tilbake og hent det»: Lær av det som har vært.", f: F.ornament("sankofa", { navn: true }) },
    { t: "Noen tegn er **hellige** eller hører til en familie eller et folk. Vil du bruke et tegn, finner du ut hva det betyr, og sier hvor det kommer fra. Er du i tvil, lager du ditt eget." },
    { t: "**Lag selv:** Velg et ord som *mot*, *hjem* eller *fellesskap*. Tegn ti små forslag på ti minutter. Forenkle det beste, og klipp det ut i papir eller skjær det som stempel. Du har lyktes når **tre av fem** forstår tegnet uten forklaring.", f: F.piktogram(["person", "bok", "stille"]) }
  ],
  oppgave: blanding(["SsKKFtkbqqpL", "SsKFgtkbqqpL", "SsKFgkVbqqqprL", "SKFgVvfoqqqprL", "SsVgVvfoqqqprL"], { S: syPar, s: syValg, K: syPik, F: syForbud, t: syNauny.t, g: syNauny.g, k: syKurv.s, v: syKurv.v, f: syKurv.f, V: syVerk, b: syBegr.p, o: syBegr.o, q: spm(syQ), p: sanne(syP, "Tenk på skilt og tegn du ser hver dag."), r: syRek, L: syLag }),
  rask: raskAv(`
Due # fred
Vektskål # rettferdighet
Lyspære # idé
Timeglass # tid
Firkløver # lykke
Ugle # klokskap
Rød ring med strek # forbudt
Tegning uten ord # piktogram
Merket til en bedrift # logo
Egyptisk bildeskrift # hieroglyfer
`)
});
}
