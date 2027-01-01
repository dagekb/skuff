/* Kunst og håndverk, 5. trinn, del 2: konstruksjon, ideer og plan, skygge og kropp. Hjelperne er de samme som i kunst-5.js. */
{
/* ---------- Hjelpere (de samme står i alle kunst-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Sofonisba|Kitty|Edvard|Bak-)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const femte = o => ferdighet({ fag: "kunst", trinn: 5, ...o });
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
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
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
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikken er **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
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
/* ---------- Trekanter og stabile bygg ---------- */
FIG.ramme = f => F.sim("fagverk", { form: f, kraft: 5 }, { vis: [], avlesning: false });
// Enkle rammer av lister: hjørner og hvilke som er forbundet
const RAMME = (p, l, o = {}) => F.svg(o.b || 150, o.h || 130, l.map(([a, b]) => `<path d="M${p[a]}L${p[b]}" stroke="#7a5326" stroke-width="11" stroke-linecap="round"/><path d="M${p[a]}L${p[b]}" stroke="#e2be82" stroke-width="8" stroke-linecap="round"/>`).join("") + p.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#e8c04a" stroke="#7a5a14" stroke-width="1.5"/>`).join(""), { alt: o.alt || "En ramme av lister" });
const KV = [[25, 110], [125, 110], [125, 20], [25, 20]], FK = [[45, 115], [105, 115], [135, 65], [75, 15], [15, 65]], SK6 = [[45, 118], [105, 118], [138, 66], [105, 14], [45, 14], [12, 66]], ring = n => [...Array(n).keys()].map(i => [i, (i + 1) % n]);
const FORM = {
  trekant: [() => RAMME([[20, 110], [130, 110], [75, 18]], ring(3)), 1], firkant: [() => RAMME(KV, ring(4)), 0], femkant: [() => RAMME(FK, ring(5)), 0], sekskant: [() => RAMME(SK6, ring(6)), 0],
  firkant1: [() => RAMME(KV, [...ring(4), [0, 2]]), 1], femkant2: [() => RAMME(FK, [...ring(5), [0, 2], [0, 3]]), 1], femkant1: [() => RAMME(FK, [...ring(5), [0, 2]]), 0], sekskant3: [() => RAMME(SK6, [...ring(6), [0, 2], [0, 3], [0, 4]]), 1], sekskant1: [() => RAMME(SK6, [...ring(6), [0, 3]]), 0],
  hus: [() => RAMME([[25, 118], [125, 118], [125, 60], [25, 60], [75, 14]], [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 3]]), 0], hus1: [() => RAMME([[25, 118], [125, 118], [125, 60], [25, 60], [75, 14]], [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 3], [0, 2]]), 1]
};
const trForm = (n, r) => { const stiv = r.av([0, 1]), K = Object.keys(FORM).filter(k => n > 2 || !/6|seks|fem/.test(k)), s = r.av(K.filter(k => FORM[k][1] === stiv)), f = r.trekk(K.filter(k => FORM[k][1] !== stiv), n < 3 ? 2 : 3), b = k => ({ f: FORM[k][0]() }); return { type: "valg", sp: `Listene er festet med **én skrue** i hvert hjørne, så hjørnene kan dreie.\n\nHvilken ramme er ${stiv ? "**stiv**" : "**ikke** stiv"}?`, svar: b(s), feil: f.map(b), hint: "Let etter felt med fire eller flere hjørner. Slike felt kan bli skjeve.", losning: stiv ? "Denne rammen består bare av trekanter. En trekant kan ikke skifte form uten at en list knekker eller blir lengre." : "Her er det minst ett felt med fire eller flere hjørner. Det feltet kan bli skjevt når noen dytter." }; };
const trGren = (n, r) => { const k = r.hel(4, n < 4 ? 6 : 9), N = { 4: "firkant", 5: "femkant", 6: "sekskant", 7: "sjukant", 8: "åttekant", 9: "nikant" }[k]; return regnut(`En **${N}** av lister med skruer i hjørnene er slapp. Du vil dele den i trekanter med lister fra ett hjørne.\n\nHvor mange lister må du sette inn?`, k - 3, k === 4 ? "list" : "lister", "Tegn figuren. Trekk streker fra ett hjørne til alle hjørner som ikke er naboer.", `En ${N} har ${tallord(k)} hjørner. Fra ett hjørne kan du trekke streker til alle unntatt seg selv og de to naboene: ${k} − 3 = **${k - 3}**. Da får du ${tallord(k - 2)} trekanter.`, [[k - 2, "Det er antall trekanter du får. Hvor mange lister trengs?"], [k, "Du trenger ikke lister til naboene."]], k < 7 ? { fig: FORM[N][0]() } : {}); };
const trKraft = kurvene(["Trykk", "Strekk"], `
0 # Et stolbein når noen sitter på stolen # Vekten presser beinet sammen mot gulvet.
0 # Steinene i en buebru # Steinene presses mot hverandre.
0 # En søyle under et tak # Taket hviler på søylen og presser den ned.
0 # Klossene nederst i et tårn # Alt som ligger over, presser på dem.
0 # Oversiden av en hylle med tunge bøker # Når hylla bøyer seg, skyves oversiden sammen.
0 # Beina på en gardintrapp når noen står på den # Vekten går ned gjennom beina og mot gulvet. # 345
1 # Kabelen i en hengebru # Kablene bærer brua og blir dratt i.
1 # Tauet i en huske # Du henger i tauet.
1 # Snora til en lampe som henger i taket # Lampen drar snora nedover.
1 # Undersiden av en hylle med tunge bøker # Når hylla bøyer seg, blir undersiden lengre.
1 # Teltbardunene i vind # Bardunene holder igjen og blir dratt i.
1 # Et bånd du bærer nøkler i # Nøklene drar i båndet.
`, { sp: "Blir delen trykket sammen eller strukket? Sorter.", en: t => `**${t}**\n\nEr det trykk eller strekk?`, alle: k => `Velg alt der det er mest **${k.toLowerCase()}**.`, hint: "Tenk deg at delen var av strikk. Ble den lengre? Da er det strekk." });
const trStab = kurvene(["Står støttere", "Velter lettere"], `
0 # Foten blir bredere. # Da må tårnet vippes lenger før det velter.
0 # Tunge ting flyttes nederst. # Tyngdepunktet kommer lavere.
0 # Hjørnene får skråstag. # Skråstaget lager trekanter.
0 # Tårnet blir smalere mot toppen. # Da er det mest vekt nederst.
0 # Foten festes til en plate med stein på. # Vekten nede holder igjen.
0 # Beina på krakken står litt på skrå utover. # Da blir foten bredere.
1 # Det tyngste settes øverst. # Tyngdepunktet kommer høyt opp.
1 # Tårnet blir dobbelt så høyt med samme fot. # Høyden flytter tyngdepunktet opp.
1 # Alle skråstagene fjernes. # Da er det bare firkanter igjen, og de kan bli skjeve.
1 # Foten blir halvparten så bred. # Da skal det mindre til før den vipper.
1 # Et stort flagg festes på toppen. # Vinden får mer å dytte på, høyt oppe.
1 # Alle beina samles midt under. # Da blir foten smal.
`, { sp: "Hva skjer med tårnet? Sorter.", en: t => `«${t}»\n\nHva skjer?`, alle: (k, i) => `Velg alt som gjør at noe **${i ? "velter lettere" : "står støttere"}**.`, hint: "Bred fot, lav vekt og trekanter gir støtte." });
const trQ = lesQ(`
12 # Hvilken form holder seg stiv selv om hjørnene kan dreie? # Trekanten # Firkanten|Femkanten|Sekskanten # I en trekant bestemmer lengden på sidene formen helt. # Tre lister festet med skruer. Kan du skyve dem skjeve?
12 # Hva skjer med en firkant av fire lister når du dytter i et hjørne? # Den blir skjev # Den blir til en trekant|Den blir større|Den blir hardere jo mer du dytter # Hjørnene kan dreie, så firkanten faller sammen til siden. # Tenk på en pappeske uten bunn og lokk. # ramme:uten
12 # Hva kan du gjøre for å få en slapp firkant stiv? # Sette en list på skrå # Male den i en mørk farge|Gjøre sidene lengre|Ta bort den ene siden # Skrålisten deler firkanten i to trekanter. # Hvordan kan en firkant bli til to trekanter? # ramme:med
12 # Hvordan bør et tårn være for å stå støtt? # Bredt nederst og tungest nederst # Smalt nederst og tungest øverst|Like smalt hele veien opp|Så høyt som mulig # Bred fot og lavt tyngdepunkt gjør at det skal mye til å velte det. # Se for deg et tre, en flaske og en kjegle.
123 # Hvor kan du se mange trekanter som holder noe oppe? # I en byggekran # I en badeball|I et teppe|I en bok # Kraner, master og takstoler er bygd av trekanter. Da blir de sterke uten å bli tunge. # Tenk på noe høyt og hult av stål.
123 # Hva heter det når mange trekanter av lister eller stål er satt sammen til én bærer? # Fagverk # Mosaikk|Relieff|Vevnad # I et fagverk blir noen deler strukket og andre trykket sammen. # Det er et ord du kan høre om bruer og kraner.
234 # Hvorfor er en list på høykant stivere enn når den ligger flatt? # Det er mer tre i høyden som må bøyes # Listen veier mindre når den står|Fibrene snur seg når du vrir på listen|Luften holder listen oppe fra siden # Prøv med en linjal: flatt bøyer den seg lett, på høykant nesten ikke. # Prøv å bøye en linjal begge veier.
234 # Hva betyr **tyngdepunkt**? # Punktet der tingen kan balansere # Det tyngste hjørnet på tingen|Punktet der tingen er festet til gulvet|Den øverste delen av tingen # Du kan tenke at all vekten er samlet der. Når punktet kommer utenfor foten, velter tingen. # Hvor må du ha fingeren for at linjalen skal ligge i ro?
234 # Et ark papir bærer nesten ingenting når det ligger flatt mellom to bøker. Hva gjør det mye sterkere? # Å brette det som et trekkspill # Å fukte det med litt vann|Å tegne trekanter på det|Å snu det så den andre siden er opp # Brettene gjør at arket får høyde. Da er det vanskeligere å bøye. # Hvordan kan et tynt ark få høyde?
345 # Når tårnet vippes, velter det i det øyeblikket … # tyngdepunktet kommer utenfor foten # foten løfter seg en millimeter|toppen beveger seg|vinden slutter å blåse # Så lenge tyngdepunktet er over foten, faller tårnet tilbake på plass. # Se for deg en loddrett strek ned fra tyngdepunktet.
345 # En hylle bøyer seg under tunge bøker. Hva skjer inni treet? # Oversiden trykkes sammen og undersiden strekkes # Hele hylla trykkes sammen|Hele hylla strekkes|Oversiden strekkes og undersiden trykkes sammen # Når noe bøyer seg nedover, blir undersiden lengre og oversiden kortere. # Bøy et viskelær med en strek på hver side.
345 # Hvorfor har mange krakker en list på tvers mellom beina? # Så beina ikke glir fra hverandre # Så krakken blir lettere å løfte|Så man slipper å måle beina|Så setet kan byttes ut # Listen, som kalles en sprosse, låser beina til hverandre. # Hva skjer med beina når noen setter seg?
345 # Du bygger et tårn av 20 spagetti og marshmallows. Hva bruker du de fleste spagettiene til? # Skråstag i de nederste etasjene # Et langt spir helt på toppen|Pynt på utsiden|En ekstra vegg uten trekanter # Nederst er belastningen størst. Trekantene hindrer at firkantene blir skjeve. # Hvor presser mest vekt?
45 # Et bord med fire bein gynger på et ujevnt gulv, men krakken med tre bein gjør det ikke. Hvorfor? # Tre punkter ligger alltid i samme plan # Tre bein er sterkere enn fire bein|Krakken er alltid tyngre enn bordet|Fire bein kan aldri være like lange # Tre bein finner alltid gulvet. Med fire bein kan ett henge i lufta. # Kan du legge en plate på tre punkter uten at den vipper?
45 # En elev lager en fuglekassestolpe. Den er 2 m høy og står i en rund fot som er 10 cm bred. Hva er det beste rådet? # Lage foten mye bredere og tyngre # Gjøre stolpen enda høyere|Sette en stein oppå fuglekassen|Male foten i en mørk farge # Med høy stolpe og smal fot skal det lite vind til. Best er det å feste stolpen i bakken. # Sammenlign høyden og foten.
45 # Hvorfor er kabler fine i en hengebru, men ubrukelige som bein under en krakk? # En kabel tåler strekk, men ikke trykk # En kabel tåler trykk, men ikke strekk|En kabel er alltid for tung til en krakk|En kabel holder bare når den er våt # Du kan henge i et tau, men du kan ikke dytte med det. # Prøv å dytte noe med et tau.
5 # Du skal gjøre en gyngende hylle stiv, men har bare en tynn snor. Hva er det lureste? # Stramme snora som et kryss på baksiden # Surre snora rundt hvert bein|Legge snora på øverste hylle|Knyte snora loddrett ned langs beina # Et kryss virker begge veier: dytter du den ene veien, blir den ene snora stram, og omvendt. # En snor kan bare dra. Hvor mange snorer trengs for å stoppe begge veier?
5 # Påstand: «Jo mer materiale, jo sterkere blir det.» Hva er det beste svaret? # Ikke alltid, for formen betyr også mye # Alltid, for tunge ting kan aldri brekke|Aldri, for lette ting er alltid sterkest|Alltid, så lenge man bruker nok lim # Et fagverk av tynne lister kan bære mer enn en tung planke som ligger flatt. Mye materiale nederst kan hjelpe, øverst kan det skade. # Hva skjedde med papiret da det ble brettet?
`);
const trP = lesP(`
12 # En trekant av lister holder formen. # En firkant av lister holder formen like godt som en trekant.
12 # En skråstang gjør en firkant til to trekanter. # En skråstang gjør en firkant til to firkanter.
12 # En bred fot gjør tårnet støttere. # En smal fot gjør tårnet støttere.
123 # Trykk skyver materialet sammen. # Trykk drar materialet fra hverandre.
123 # Strekk drar i materialet. # Strekk skyver materialet sammen.
234 # Lavt tyngdepunkt gjør at noe velter vanskeligere. # Lavt tyngdepunkt gjør at noe velter lettere.
234 # En kran er bygd av mange trekanter. # En kran er bygd av mange runde ringer.
345 # Oversiden av en bjelke som bøyer seg ned, blir trykket sammen. # Oversiden av en bjelke som bøyer seg ned, blir strukket.
345 # En list bærer best på høykant. # En list bærer best når den ligger flatt.
345 # Et tau tåler strekk, men ikke trykk. # Et tau tåler trykk like godt som strekk.
45 # Tre bein står støtt på et ujevnt gulv. # Fire bein står alltid støttere enn tre på et ujevnt gulv.
45 # Et kryss på baksiden gjør en hylle stiv begge veier. # Maling på baksiden gjør en hylle stiv begge veier.
`);
const trSim = (n, r) => { const v = n < 3 ? r.av(["nede", "midt"]) : r.av(["midt", "oppe"]), vind = n < 3 ? r.av([8, 10]) : n < 5 ? r.av([10, 12, 14]) : r.av([14, 15, 16]), start = r.av([2, 3]), F0 = f => SIM.taarn.verdi({ fot: f, vekt: v, vind }).faller; let f = 12; while (f > 2 && !F0(f - 1)) f--; const V = { nede: "nederst", midt: "midt på", oppe: "øverst" }[v]; if (F0(12)) return trSim(n, { ...r, av: l => l[0] }); return { type: "sim", sim: "taarn", sp: `Vindkastet er **${vind} m/s**, og tårnet er tyngst **${V}**.\n\nGjør foten bred nok til at tårnet blir stående.`, start: { fot: start, vekt: v, vind }, vis: ["fot"], maal: { faller: [0, 0] }, riktige: { fot: Math.min(12, f + 1) }, hint: "Gjør foten litt bredere om gangen. Trykk på «Spill av» for å se hva som skjer.", losning: `Med en fot på ${f} cm eller mer blir tårnet stående i denne modellen. ${v === "oppe" ? "Er det tungt øverst, må foten være ekstra bred." : "En bred fot gjør at tyngdepunktet blir liggende over foten når tårnet vipper."}` }; };
const trSim2 = (n, r) => { const [fot, vind] = r.av([[5, 8], [6, 8], [6, 9], [6, 10], [7, 11], [7, 12]]); return { type: "sim", sim: "taarn", sp: `Foten er **${fot} cm** bred, og det blåser **${vind} m/s**. Tårnet velter.\n\nFlytt vekten så tårnet blir stående.`, start: { fot, vekt: "oppe", vind }, vis: ["vekt"], maal: { faller: [0, 0] }, riktige: { vekt: "nede" }, hint: "Hvor bør det tyngste ligge?", losning: "Når loddet ligger nederst, kommer tyngdepunktet lavt. Da må tårnet vippes mye lenger før det faller." }; };
const trRegn = lista([
  { g: "123", f: (n, r) => { const k = r.hel(3, 9), s = r.av([15, 20, 25, 30]); return regnut(`Du lager ${tallord(k)} like trekanter av pinner. Alle sidene er ${s} cm, og trekantene deler ingen sider.\n\nHvor mange cm pinne trenger du?`, 3 * k * s, "cm", "Hvor mange pinner er det i én trekant?", `Én trekant: 3 · ${s} = ${3 * s} cm. ${stor1(tallord(k))} trekanter: ${k} · ${3 * s} = **${3 * k * s} cm**.`, [[k * s, "Hver trekant har tre sider."]]); } },
  { g: "2345", f: (n, r) => { const k = r.hel(3, n < 4 ? 6 : 12); return regnut(`Du legger trekanter av fyrstikker på rad, så naboene **deler** en side. Tegningen viser fire trekanter.\n\nHvor mange fyrstikker trenger du til **${k} trekanter**?`, 2 * k + 1, "fyrstikker", "Den første trenger tre. Hvor mange nye trengs for hver ny trekant?", `Første trekant: 3 fyrstikker. Hver ny trekant trenger 2: 3 + ${k - 1} · 2 = **${2 * k + 1}**. Slik sparer et fagverk materiale.`, [[3 * k, "Naboene deler en side."], [2 * k, "Husk den første, som trenger tre."]], { fig: RAMME([[15, 80], [75, 80], [135, 80], [45, 18], [105, 18], [165, 18]], [[0, 1], [1, 2], [0, 3], [3, 1], [1, 4], [4, 2], [3, 4], [2, 5], [4, 5]].slice(0, 9), { b: 182, h: 98, alt: "Fire trekanter på rad av fyrstikker" }) }); } },
  { g: "345", f: (n, r) => { const b = r.av([5, 6, 8, 10, 12]), h = b * r.av([3, 4, 5, 6]), k = r.av([3, 4, 5]); const maks = b * k; return { type: "valg", sp: `En regel i klassen sier at tårnet høyst kan være **${tallord(k)} ganger** så høyt som foten er bred. Foten er ${b} cm.\n\nHvor høyt kan tårnet være?`, svar: maks + " cm", feil: [...new Set([b + k, maks + b, maks - b, maks * 2])].filter(x => x !== maks).slice(0, 3).map(x => x + " cm"), hint: "Gang bredden med tallet i regelen.", losning: `${k} · ${b} cm = **${maks} cm**.` }; } },
  { g: "45", f: (n, r) => { const [f, b] = [r.av([40, 60, 180, 260]), 0], N = { 40: "kanter brettet opp", 60: "en bue", 180: "trekkspill", 260: "et rør" }, g = r.av([10, 20]); return regnut(`I en papirtest tålte arket ${f} g da det var formet som **${N[f]}**. Klossene veier ${g} g hver.\n\nHvor mange klosser tålte det?`, f / g, "klosser", "Hvor mange ganger går vekten av én kloss opp i det arket tålte?", `${f} : ${g} = **${f / g} klosser**. Tallene er fra en enkel modell. Papiret ditt kan gi andre svar.`, [[f * g, "Her skal du dele."]]); } }
]);
const trBygg = tegnsel([
  { g: "234", sp: "Tegn en bru av rette lister sett fra siden. Brua skal være bygd av **bare trekanter**.", o: { format: "liggende", rute: true }, sjekk: ["Brua hviler på to sider", "Alle feltene er trekanter", "Trekantene deler sider med naboen"], hint: "Tegn en lang strek nederst. Sett trekanter på rad oppå den.", los: "Sett trekanter på rad, og trekk en strek mellom toppene. Da deler de sider, og det blir ingen firkanter." },
  { g: "345", sp: "Tegn et tårn som er tre etasjer høyt. Vis med piler hvor det blir **trykk**, og sett kryss på **tyngdepunktet**.", o: { format: "staaende" }, sjekk: ["Foten er bredere enn toppen", "Hver etasje har minst ett skråstag", "Tyngdepunktet er nærmere bunnen enn toppen"], hint: "Begynn nederst, og gjør hver etasje litt smalere.", los: "Bred fot, skråstag og mest materiale nederst gir et støtt tårn. Beina får trykk, for de bærer vekten over." }
]);
femte({
  id: "kh5-trekant", kap: "Bygge og planlegge", navn: "Trekanter som bærer", ikon: "🔺", om: "Finn ut hvorfor noe står, og noe velter.",
  forklar: () => [
    { t: "Dytt på rammen. En **firkant** med ett feste i hvert hjørne blir skjev. Sett inn en skråstang, og prøv en gang til.", f: F.sim("fagverk", { form: "uten", kraft: 5 }) },
    { t: "Skråstangen deler firkanten i **to trekanter**. En trekant kan ikke bli skjev uten at en side blir lengre eller kortere. Derfor er den stiv.", f: kol(FORM.firkant[0](), FORM.firkant1[0]()) },
    { t: "Mange trekanter satt sammen kalles **fagverk**. Du ser det i kraner, master og bruer. Noen deler blir **trykket** sammen, andre blir **strukket**.", f: F.sim("bru", { type: "fagverk", last: 3 }) },
    { t: "Et tårn velter når **tyngdepunktet** kommer utenfor foten. Prøv: gjør foten bredere, eller flytt vekten ned. Begge deler hjelper. Modellen er forenklet, men regelen gjelder for ekte tårn også.", f: F.sim("taarn", { fot: 4, vekt: "oppe", vind: 8 }) },
    { t: "**Formen** kan gjøre tynt materiale sterkt. Et flatt ark bærer nesten ingenting, men brettet som et trekkspill bærer det mye mer. Tallene i modellen er omtrentlige, så prøv med ekte papir også.", f: F.sim("papirprofil", { form: "brettet", last: 10 }) },
    { t: "**Bygg selv:** Lag et tårn av 20 tørre spagetti og modellkitt eller marshmallows. Det skal bære en klementin. Du har 18 minutter. Begynn med en bred fot og trekanter i hver etasje. Du har lyktes når klementinen ligger der i ti sekunder.", f: F.sim("fagverk", { form: "kryss", kraft: 0 }, { vis: [], avlesning: false }) }
  ],
  oppgave: blanding(["fqpkSmsG", "fkqpsRSTm", "fqkRSGTqL", "fqqGRRSkL", "qqfGRRSpq"], { f: trForm, G: trGren, k: trKraft.s, m: trKraft.v, s: trStab.s, q: spm(trQ), p: sanne(trP, "Bygg det i hodet, og dytt på det."), S: trSim, T: trSim2, R: trRegn, L: trBygg }),
  rask: raskAv(`
Stiv form # trekant
Blir skjev # firkant
Mange trekanter # fagverk
Skyver sammen # trykk
Drar i noe # strekk
Balansepunkt # tyngdepunkt
Gjør en firkant stiv # skråstag
Hengebruas kabler # strekk
Buebruas steiner # trykk
Brettet papir # trekkspill
`)
});
/* ---------- Ideer ---------- */
FIG.steg = k => F.designsteg({ her: k });
FIG.skisse = (k, i) => F.skisse(k, +i);
const TANKEKART = (midt, l, skjul) => { const P = [[60, 34], [270, 34], [52, 104], [278, 104], [70, 174], [260, 174]]; return F.svg(330, 208, l.map((_, i) => F.linje(165, 104, ...P[i], { f: "graa", b: 2.5 })).join("") + l.map((t, i) => { const w = Math.max(64, t.length * 8.2 + 16); return `<rect x="${P[i][0] - w / 2}" y="${P[i][1] - 15}" width="${w}" height="30" rx="15" fill="${["#cfe6ff", "#ffe2b8", "#d3f0d8", "#f6d3e2", "#e4dafb", "#fff2b0"][i]}" stroke="#5b5672" stroke-width="1.5"/>` + F.tx(P[i][0], P[i][1] + 5, i === skjul ? "?" : t, { s: 14, f: "#1d1a2f" }); }).join("") + `<ellipse cx="165" cy="104" rx="58" ry="25" fill="#fff" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(165, 110, midt, { s: 16, f: "#1d1a2f" }), { alt: `Tankekart med «${midt}» i midten og greinene ${l.map((x, i) => i === skjul ? "spørsmålstegn" : x).join(", ")}` }); };
const IDSCAMPER = R(`
Bytt ut # Du lager sekken av gamle seil i stedet for nytt stoff.|Hylla får tau i stedet for skruer.|Lampeskjermen lages av papir i stedet for glass.
Slå sammen # En benk som også er en kasse til leker.|Et pennal og en linjal i samme ting.|En jakke der hetta også er en veske.
Endre størrelse # En sjakkbrikke som er så høy som deg.|En ryggsekk som passer til en bamse.|En gaffel med ekstra langt skaft til bålet.
Bruk til noe annet # En trestige blir til bokhylle.|En sil blir til lampeskjerm.|En støvel blir til blomsterpotte.
Ta bort # En sykkel uten pedaler, for dem som skal lære å balansere.|En sko uten lisser, som du bare stikker foten i.|En bok uten ord, bare med bilder.
Snu om # Et bord der tegningen er på undersiden.|En flaske som står med korken ned.|En genser med sømmene utenpå.
`).map(([k, l]) => ({ k, l: D(l) }));
const idGrep = (n, r) => { const [x, ...f] = r.trekk(IDSCAMPER, 4), t = r.av(x.l); return { type: "valg", sp: `Noen har fått denne ideen:\n\n«${t}»\n\nHvilket grep er brukt?`, svar: x.k, feil: f.map(y => y.k), hint: "Hva er forandret fra den vanlige tingen?", losning: `Grepet er **${x.k.toLowerCase()}**. Et eksempel til: ${liten1(r.av(x.l.filter(y => y !== t)))}` }; };
const idGrepK = (n, r) => { const v = r.trekk(IDSCAMPER, 3), ting = r.bland(v.flatMap((x, i) => r.trekk(x.l, n < 4 ? 1 + (i === 0) : 2).map(t => [t, i]))); return { type: "sorter", sp: "Hvilket grep er brukt? Sorter ideene.", kurver: v.map(x => x.k), ting, hint: "Spør hva som skiller tingen fra den vanlige.", losning: v.map((x, i) => `**${x.k}:** ${ting.filter(y => y[1] === i).map(y => y[0]).join(" ")}`).join("\n") }; };
const idOmv = (n, r) => { const [p, s, f] = r.av(R(`
en sekk som er vond å bære # Myke, brede stropper som kan stilles inn # Harde og tynne stropper|En kant som gnager midt på ryggen|Ett tynt tau over den ene skulderen
en stol ingen kan sitte på # Et bredt, jevnt sete i passe høyde # Et sete som heller framover|Et sete med spisse knotter|Et bein som er mye kortere enn de andre
et spill ingen forstår # Korte regler med tegninger # Regler på 40 sider uten bilder|Brikker som er helt like for alle|Regler som endres hele tiden
en matboks som alltid lekker # Et lokk med tett kant som klikker på plass # Et lokk med hull i midten|Et lokk som er litt for lite|Et lokk av tynt papir
et skilt ingen får med seg # Store bokstaver med tydelig kontrast # Lys grå skrift på hvit bunn|Små bokstaver nederst i hjørnet|Teksten på baksiden
en jakke som er umulig å få på # Vid åpning og en glidelås som er lett å gripe # Trange ermer og bittesmå hekter|Åpningen sydd igjen|Glidelås bare på innsiden
`)); return { type: "valg", sp: `**Omvendt idémyldring.** Klassen har laget en liste over hvordan man lager **${p}**. Nå snur de ideene.\n\nHvilken idé er snudd til noe **bra**?`, svar: s, feil: D(f), hint: "Tre av ideene gjør tingen dårligere. Finn den som gjør det motsatte.", losning: `**${s}.** De andre ideene er fra lista over det som gjør det verst mulig. Hver av dem kan snus til noe nyttig.` }; };
const idFase = kurvene(["Få mange ideer", "Velge ut"], `
0 # Skriv ned alt, også det som virker rart. # En rar idé kan føre til en god.
0 # Bygg videre på ideen til en annen. # Da blir ideene til flere enn dem hver og en hadde.
0 # Sett klokka på fem minutter og tegn uten stopp. # Fart gjør at du ikke rekker å tvile.
0 # Vent med å si om noe er bra eller dårlig. # Kritikk stopper ideene.
0 # Trekk to tilfeldige ord og sett dem sammen. # Tvang gir uventede ideer.
0 # Tegn små skisser fordi noen ideer er lettere å vise. # Skisser går fort og er lette å forstå.
1 # Sjekk ideene mot kravene. # Nå trenger du å være kritisk.
1 # Sett kryss ved de tre ideene som løser problemet best. # Å stemme er en rask måte å velge på.
1 # Spør om dere rekker å lage det på fire timer. # Tid er et krav.
1 # Regn ut hva materialene koster. # Pengene må rekke.
1 # Sammenlign to skisser og list opp fordeler og ulemper. # Da blir det lettere å begrunne valget.
1 # Prøv en modell av papp og se om den virker. # En enkel modell avslører feil tidlig. # 345
`, { sp: "Når passer dette? Sorter.", en: t => `«${t}»\n\nHører det til når dere skal få mange ideer, eller når dere skal velge?`, alle: (k, i) => i ? "Velg alt som hører til når dere skal **velge ut** en idé." : "Velg alt som hører til når dere skal få **mange ideer**.", hint: "Først åpner du, så lukker du. I den første delen skal ingen ideer dømmes." });
const idQ = lesQ(`
12 # Hva er den viktigste regelen i en idémyldring? # Ingen ideer blir kritisert underveis # Bare de beste ideene får skrives ned|Læreren har det siste ordet om alle ideer|Hver gruppe får komme med én idé # Når ingen dømmer, tør flere å si noe. Dere velger etterpå. # Hva kan få folk til å slutte å si ideene sine?
12 # Hva skriver du i midten av et tankekart? # Temaet eller problemet # Navnet på den som skriver|Den beste ideen|Hvor mye det koster # Greinene ut fra midten er ideer og stikkord. # Alt annet skal henge fast i det.
12 # Hvorfor er det lurt å lage flere skisser før du velger? # Den første ideen er sjelden den beste # Skisser må brukes for å ikke tørke ut|Læreren må ha noe å rette|Da blir den første skissen penere # De første ideene er ofte de alle kommer på. De nye kommer etter en stund. # Når dukker de uvanlige ideene opp?
12 # Hvordan ser en god idéskisse ut? # Rask og enkel, med notater # Ferdig malt med alle detaljer|Tegnet med linjal hele veien|Så liten at bare du ser den # En skisse skal tenke fort. Pene tegninger lager du når du har valgt. # Hvor lang tid bruker du på noe du kanskje ikke velger? # skisse:flaske:1
123 # Hva er en **prototype**? # En enkel modell til å prøve ut # Den ferdige tingen i butikken|En tegning med mål på|En liste over materialer # Prototypen kan være av papp og teip. Den viser om ideen virker. # Den lages for å testes, ikke for å selges.
234 # Du har fått tvangen «bare papir og ingen lim». Hvorfor kan en slik regel gi **flere** ideer? # Du må finne løsninger du ikke ville tenkt på # Regelen gjør at du blir raskere ferdig|Papir er det beste materialet til alt|Du slipper å tenke selv # Når den vanlige veien er stengt, leter du etter en ny: brette, flette eller klippe hakk. # Hva gjør du når den vanlige løsningen ikke er lov?
234 # Klassen skriver hver sin idé på et ark i stillhet. Så sendes arkene videre, og neste bygger på ideen. Hva er bra med det? # Alle får med ideene sine, også de stille # Ingen trenger å lese hva andre skrev|Den raskeste får bestemme alene|Ideene blir korte og like # I en vanlig samtale tar noen få mye plass. På papir er det likt for alle. # Hvem sier minst i en samtale?
234 # Hva er en **kravliste**? # Det løsningen må klare # Det gruppen gleder seg til|Navnene på dem som er med|Alt det gikk galt med sist # Eksempel: «Skal tåle regn, veie under ett kilo og koste høyst 50 kr.» # Hva må du vite før du kan si om en idé passer?
234 # Hva hjelper mest når du skal gi tilbakemelding på en skisse? # Si hva som virker, og foreslå én ting # Si at alt er fint, uansett|Rett på tegningen uten å spørre|List opp alle feilene så fort du kan # Da vet den som tegner, hva som bør beholdes, og hva som kan prøves. # Hva kan den andre bruke til neste skisse?
345 # Du er helt tom for ideer til en lampe. Hvilket spørsmål åpner mest? # «Hvordan kan lys henge, stå eller gjemme seg?» # «Hva heter lampen?»|«Skal den være fin?»|«Er vi ferdige snart?» # Spørsmål med **hvordan** gir mange svar. Spørsmål med ja eller nei gir bare to. # Hvilket spørsmål kan få mer enn to svar?
345 # Hva er vitsen med **omvendt** idémyldring? # Det dårlige kan snus til gode krav # Man slipper å lage noe etterpå|Man finner den som har dårligst ideer|Man skal faktisk lage den dårligste ideen # «Hvordan lager vi verdens dårligste stol?» Hvert svar viser hva en god stol må unngå. # Hva skjer hvis du tar det motsatte av hver dårlige idé?
345 # Når i prosessen er det billigst å oppdage en feil? # På skissen # Når tingen er halvferdig|Når den er malt|Når noen har tatt den i bruk # En strek kan viskes ut. Et bord som er saget feil, må lages på nytt. # Hva koster det å gjøre om på papir? # steg:ingen
345 # Gruppen har 24 ideer og vil velge én. Hva bør de gjøre først? # Ta bort dem som bryter med kravene # Trekke lodd blant alle|La den eldste bestemme|Lage alle 24 i full størrelse # Kravene sorterer fort. Så er det lettere å sammenligne de som er igjen. # Hva kan de bruke som sil?
45 # To i gruppen er uenige om hvilken idé som er best. Hva hjelper mest? # Å teste begge med en enkel modell # Å la den som snakker høyest, vinne|Å velge en tredje idé ingen liker|Å stemme på nytt til noen gir seg # En modell viser noe dere begge kan se. Kanskje kan det beste fra begge settes sammen. # Hva kan dere se på sammen i stedet for å krangle?
45 # En elev tegner den samme bilen fem ganger, bare i ulike farger. Hvorfor er dette ikke fem ideer? # Løsningen er den samme hver gang # Biler er ikke lov å tegne|Fem er for få til å telle|Farger skal aldri være med på en skisse # Nye ideer løser oppgaven på nye måter. Bytt form, materiale eller bruk. # Hva er egentlig forskjellig?
45 # Hvorfor er det lurt å spare på skissene du **ikke** valgte? # De kan brukes senere og viser hvordan du tenkte # De må regnes med i målene|De er bevis på at ideen din var feil|De gjør prosessboka tyngre # I prosessboka ser du veien fram. En idé som ikke passet nå, kan passe neste gang. # Hva kan du vise fram i tillegg til det ferdige?
5 # En designer lager en stol til barnehagen. Hva bør komme **først**? # Å se hvordan barna sitter og bruker stoler # Å velge farge|Å lage den ferdige stolen|Å skrive hva stolen skal koste i butikken # Den som skal bruke tingen, vet hva som er vanskelig. Derfor begynner designprosessen med å forstå. # Hvem skal bruke stolen? # steg:ingen
5 # Prototypen virket ikke. Hva er det beste å gjøre? # Finne ut hvorfor, endre én ting og prøve igjen # Late som om den virket|Starte på en helt annen oppgave|Endre alt på en gang # Endrer du én ting om gangen, vet du hva som hjalp. # Hvordan vet du hva som gjorde forskjellen? # steg:forbedre
`);
const idP = lesP(`
12 # I en idémyldring er det lov med rare ideer. # I en idémyldring må alle ideer være mulige å lage.
12 # Et tankekart har temaet i midten. # Et tankekart har svaret i midten.
12 # En skisse kan være rufsete. # En skisse må være helt ferdig fargelagt.
123 # Det er lov å bygge videre på andres ideer i gruppen. # Det er juks å bygge videre på andres ideer i gruppen.
123 # Først samler dere ideer, så velger dere. # Først velger dere, så samler dere ideer.
234 # En kravliste gjør det lettere å velge. # En kravliste skrives når tingen er ferdig.
234 # En prototype kan lages av papp og teip. # En prototype må lages av det dyreste materialet.
345 # Begrensninger kan gi nye ideer. # Begrensninger gjør det umulig å få ideer.
345 # Designprosessen går ofte i ring. # Designprosessen gjøres én gang og aldri tilbake.
45 # Du lærer mest av å endre én ting om gangen. # Du lærer mest av å endre alt på en gang.
45 # Hvordan-spørsmål åpner for flere svar enn ja/nei-spørsmål. # Ja/nei-spørsmål åpner for flere svar enn hvordan-spørsmål.
`);
const DSTEG = [["Forstå", "Snakk med dem som skal bruke tingen", "forsta"], ["Få ideer", "Lag mange forslag uten å dømme dem", "ide"], ["Skisse", "Tegn de beste forslagene med notater", "skisse"], ["Lage", "Bygg en enkel modell", "lage"], ["Prøve", "La noen andre teste den", "prove"], ["Forbedre", "Rett det som ikke virket", "forbedre"]];
const idSteg = (n, r) => { const i = r.hel(0, 5), f = r.trekk(DSTEG.filter((_, j) => j !== i), 3), x = DSTEG[i]; return r.av([0, 1]) ? { type: "valg", sp: `Hvilket steg er dette?\n\n«${x[1]}.»`, svar: x[0], feil: f.map(y => y[0]), hint: "Se for deg hele veien fra problem til ferdig ting.", losning: { t: `Steget heter **${x[0].toLowerCase()}**.`, f: F.designsteg({ her: x[2] }) } } : { type: "valg", sp: "Hva gjør du i steget som lyser?", fig: F.designsteg({ her: x[2] }), svar: x[1], feil: f.map(y => y[1]), hint: "Les navnet på steget.", losning: `**${x[0]}:** ${x[1].toLowerCase()}.` }; };
const idRek = rekkene(`
123 # Dere skal lage et nytt brettspill. Hva er rekkefølgen? # Finn ut hvem som skal spille|Lag mange ideer|Velg én idé|Lag en prøveutgave av papir|Test den på noen andre|Forbedre reglene # Begynn med dem det er til. # Forstå → ideer → velg → prototype → test → forbedre.
234 # Du har én time til å finne en idé. Hva er den beste rekkefølgen? # Les oppgaven og skriv kravene|Lag et tankekart|Tegn seks raske skisser|Sammenlign skissene med kravene|Velg én, og tegn den tydeligere # Hva må du vite før du begynner å tegne? # Krav først, så mange ideer, og til slutt valget.
345 # Slik blir en skisse til en plan. Hva er rekkefølgen? # Raske streker som viser formen|Skisse med notater|Ren strek med mål|Ferdig tegning i farger # Det minst ferdige kommer først. # Hver runde svarer på noe nytt: form, hvordan det virker, hvor stort og hvordan det ser ut.
`);
const idRunde = (n, r) => { const k = r.av(["lampe", "ryggsekk", "krakk", "flaske"]); return { type: "rekke", sp: "Skissen har gått gjennom fire runder. Legg dem i rekkefølge fra første til siste.", svar: [1, 2, 3, 4].map(i => ({ f: F.skisse(k, i, { b: 150, alt: "En skisse" }) })), hint: "Hva er rufsete, og hva er ferdig?", losning: "1. Raske streker. 2. Notater om hvordan det virker. 3. Ren strek med mål. 4. Ferdig tegning i farger." }; };
const idGrein = (n, r) => { const [m, l, ut] = r.av([["regn", ["paraply", "støvler", "dammer", "tak", "skyer", "frosk"], ["ørken", "badedrakt i sola", "sandslott"]], ["reise", ["koffert", "kart", "tog", "telt", "bru", "kompass"], ["dyne hjemme", "vaskebøtte", "stikkontakt"]], ["natt", ["måne", "lykt", "ugle", "drøm", "stjerner", "skygge"], ["solbriller", "lunsj", "solkrem"]], ["hav", ["bølger", "båt", "tang", "fyr", "fisk", "anker"], ["traktor", "furutrær", "tavle"]], ["sirkus", ["telt", "ball", "stylter", "hatt", "tau", "trommer"], ["regneark", "tannlege", "dørmatte"]]]), i = r.hel(0, 5), andre = r.av(ut); const riktig = l[i]; return { type: "valg", sp: "Dette er et tankekart. Hvilket ord passer best der spørsmålstegnet står?", fig: TANKEKART(m, l, i), svar: riktig, feil: ut, hint: "Ordet skal henge sammen med det som står i midten.", losning: `**${stor1(riktig)}** hører sammen med **${m}**. De tre andre leder tankene et annet sted.` }; };
const idRegn = lista([
  { g: "1234", f: (n, r) => { const e = r.hel(4, 6), m = r.hel(3, 6), k = r.hel(3, 8), t = e * m - k; return regnut(`${stor1(tallord(e))} elever lager ${tallord(m)} ideer hver. ${stor1(tallord(k))} av ideene er gjentakelser av noe andre alt har foreslått.\n\nHvor mange **ulike** ideer har de?`, t, "ideer", "Finn alle ideene først.", `${e} · ${m} = ${e * m}. ${e * m} − ${k} = **${t} ideer**.`, [[e * m, "Du glemte å trekke fra gjentakelsene."], [e + m - k, "Alle lager like mange. Da skal du gange."]]); } },
  { g: "2345", f: (n, r) => { const a = r.hel(3, 6), b = r.hel(3, 6), c = r.hel(2, 4); return regnut(`Du lager tre bunker med lapper: ${a} ting, ${b} materialer og ${c} steder. Så trekker du én fra hver bunke, for eksempel «lampe, papp, telt».\n\nHvor mange ulike oppgaver kan du få?`, a * b * c, "oppgaver", "For hver ting kan du velge alle materialene, og for hvert par alle stedene.", `${a} · ${b} · ${c} = **${a * b * c} oppgaver**. Litt papir gir svært mange ideer.`, [[a + b + c, "Det er antall lapper. Hver lapp kan kombineres med mange andre."], [a * b, "Du glemte stedene."]]); } }
]);
const idFri = (n, r) => { const [a, b] = r.av([["paraply", "lommelykt"], ["stol", "sekk"], ["klokke", "blomsterpotte"], ["sykkel", "bokhylle"], ["lue", "kart"], ["kopp", "spill"]]); return { type: "tegnfelt", format: "liggende", sp: `**Tvungen kobling.** Sett sammen **${a}** og **${b}** til én ny ting. Tegn den raskt, og skriv minst to notater med piler.`, sjekk: [`Tegningen har noe fra både ${a} og ${b}`, "To notater forklarer hvordan den virker", "Du brukte under fem minutter"], hint: `Hva er det viktigste med hver av dem? Hvor kan de henge sammen?`, losning: "Her finnes det mange svar. En god skisse viser hvordan tingen virker, selv om strekene er rufsete." }; };
femte({
  id: "kh5-ideer", kap: "Bygge og planlegge", navn: "Få ideer på flere måter", ikon: "💡", om: "Tankekart, tvang og omvendt idémyldring.",
  forklar: () => [
    { t: "Gode ideer kommer sjelden først. Lag **mange**, og velg etterpå. I første del er det ingen som sier «det går ikke».", f: F.designsteg({ her: "ide" }) },
    { t: "I et **tankekart** står temaet i midten. Hver grein kan få nye greiner. Gå gjerne langt: regn → dammer → frosk → grønn paraply med øyne.", f: TANKEKART("regn", ["paraply", "støvler", "dammer", "tak", "skyer", "frosk"]) },
    { t: "**Tvang** kan hjelpe. Bestem en regel, som «bare papir og ingen lim». Eller trekk to ord og sett dem sammen: stol + sekk = en sekk du kan sitte på.", f: F.skisse("ryggsekk", 2) },
    { t: "**Omvendt idémyldring:** Hvordan lager vi verdens *dårligste* matboks? Den lekker, er umulig å åpne og passer ikke i sekken. Snu alt, og du har en liste med gode krav." },
    { t: "Seks grep som virker på nesten alt: **bytt ut, slå sammen, endre størrelse, bruk til noe annet, ta bort, snu om**. Her er en stige brukt til noe annet.", f: F.oppsirkulert("stige") },
    { t: "Når du skal **velge**, sammenligner du ideene med kravene. Tegn den beste på nytt med notater og mål. Finn feilene på papiret, for der er de gratis å rette.", f: kol(F.skisse("lampe", 1), F.skisse("lampe", 2)) },
    { t: "**Prøv selv:** Brett et ark så du får åtte ruter. Sett klokka på åtte minutter, og tegn en ny idé til en **nøkkelring** i hver rute. Du har lyktes når alle rutene er fulle, og minst to av ideene er slik at du måtte le eller tenke deg om.", f: F.skisse("flaske", 1) }
  ],
  oppgave: blanding(["gqpvGbr", "GqspvrSRg", "GOqqskRrL", "OqqRKrpSL", "qqORKpSrq"], { g: idGrein, G: idGrep, K: idGrepK, O: idOmv, v: idFase.v, s: idFase.s, k: idFase.f, q: spm(idQ), p: sanne(idP, "Tenk på forskjellen mellom å få ideer og å velge."), b: idRunde, r: idRek, S: idSteg, R: idRegn, L: idFri }),
  rask: raskAv(`
Temaet står i midten # tankekart
Mange ideer uten kritikk # idémyldring
Enkel modell å teste # prototype
Rask tegning # skisse
Det løsningen må klare # kravliste
Viser veien fram # prosessbok
Gjøre noe bedre # forbedre
Stige blir hylle # bruke til noe annet
Benk og kasse i ett # slå sammen
Verdens dårligste stol # omvendt idémyldring
`)
});
/* ---------- Skisse, liste og presentasjon ---------- */
FIG.arb = k => F.arbeidstegning(k);
FIG.kutt = k => F.kuttliste(k);
FIG.lysbilde = k => LYSB(k === "god");
// Et lysbilde i en presentasjon: tydelig eller overfylt
const LYSB = god => F.svg(300, 186, `<rect x="3" y="3" width="294" height="180" rx="8" fill="${god ? "#fffdf6" : "#f6e94a"}" stroke="#4b4656" stroke-width="3"/>` + (god ? F.tx(18, 38, "Krakk til gangen", { s: 21, a: "start", f: "#1d1a2f" }) + F.tx(18, 80, "• 26 cm høy", { s: 17, a: "start", f: "#1d1a2f", v: 500 }) + F.tx(18, 110, "• laget av rester", { s: 17, a: "start", f: "#1d1a2f", v: 500 }) + `<path transform="translate(172 66)" d="M0 10H108V28H0zM10 28V96H24V28M84 28V96H98V28M24 40H84V58H24z" fill="#e2be82" stroke="#5f3716" stroke-width="2.5" stroke-linejoin="round"/>` : [...Array(11).keys()].map(i => `<path d="M14 ${22 + i * 14}h${250 - (i * 37) % 60}" stroke="#e0a21a" stroke-width="7" stroke-dasharray="${18 + i % 3 * 7} 5"/>`).join("") + `<rect x="196" y="96" width="70" height="50" fill="#ff8ad1"/><rect x="150" y="30" width="60" height="42" fill="#7ce0ff" transform="rotate(-9 180 50)"/>`), { alt: god ? "Et lysbilde med tittel, to korte punkter og en tydelig tegning av en krakk" : "Et lysbilde fullt av liten, gul tekst på gul bunn og bilder som ligger oppå teksten" });
const plRek = kurvene(["Skisse", "Arbeidstegning", "Kuttliste", "Presentasjon"], `
0 # Raske streker og notater # Den er laget for å tenke.
0 # Tre ulike forslag på samme ark # Du velger etterpå.
0 # Piler som forklarer hvordan noe kan virke # Notater hører til i skissen.
1 # Målene står på mållinjer i millimeter # Andre skal kunne lage tingen ut fra tegningen.
1 # Tingen sett forfra, fra siden og ovenfra # Da ser du alle målene.
1 # Stiplede streker for kanter du ikke ser # Heltrukne streker er synlige kanter.
1 # Målestokken står i hjørnet # Da vet du hvor mye tegningen er forminsket.
2 # Antall av hver del # Lista brukes når du sager og handler.
2 # En tabell med lengde, bredde og tykkelse # Alt som skal kuttes, står på hver sin rad.
2 # En oversikt over alle bitene som skal sages # Da glemmer du ingen deler.
3 # Få ord og store bilder på skjermen # De som hører på, skal se og lytte, ikke lese alt.
3 # Et bilde fra hvert steg i arbeidet # Da kan du fortelle hvordan du kom fram.
3 # En siste side om hva du ville gjort annerledes # Det viser hva du har lært.
`, { sp: "Hvor hører dette hjemme? Sorter.", en: t => `«${t}»\n\nHvor hører dette hjemme?`, alle: k => `Velg alt som hører hjemme i en **${k.toLowerCase()}**.`, hint: "Hvem skal bruke det: du selv, den som sager, eller de som hører på?" });
const plQ = lesQ(`
12 # Hvorfor lager du en plan før du sager? # Så feilene oppdages på papiret # Så du bruker opp hele planken|Så saga blir skarpere|Så ingen andre kan lage det samme # Det koster ingenting å viske ut en strek. # Når er en feil lettest å rette?
12 # Hvilken måleenhet er vanlig på arbeidstegninger? # Millimeter # Meter|Kilometer|Desimeter # Med millimeter slipper du komma. 16 cm skrives 160. # Den er så liten at du nesten aldri trenger komma. # arb:kasse
12 # Hva er en kuttliste? # En liste over alle deler med mål # En liste over verktøy som kan kutte|En regning fra trelastbutikken|En liste over feil du har gjort # Med kuttlista ved siden av deg glemmer du ingen deler. # Hva trenger den som skal sage, å vite? # kutt:krakk
12 # Hva er best på et lysbilde du skal vise for klassen? # Få ord og ett tydelig bilde # Alt du skal si, skrevet ut|Mange bilder oppå hverandre|Så liten skrift at mye får plass # Publikum klarer ikke å lese mye og høre på deg samtidig. # Hva rekker de bakerst i rommet å lese?
123 # Hva er galt med dette lysbildet? # Teksten er for liten og har svak kontrast # Det har altfor få ord|Bakgrunnen er for hvit|Det mangler en ramme rundt # Gul tekst på gul bunn er vanskelig å lese, og bildene dekker teksten. # Hva hadde du sett fra bakerste rad? # lysbilde:rot
123 # Hva betyr en **stiplet** strek på en arbeidstegning? # En kant du ikke ser utenfra # En strek som er tegnet feil|Et sted der du skal male|En kant som er rundet av # På kassen viser de stiplede strekene hvor tykke sidene er inni. # Hvor er kanten når du ikke kan se den? # arb:kasse
234 # Målestokken er 1 : 10. Hva betyr det? # 1 cm på tegningen er 10 cm i virkeligheten # 10 cm på tegningen er 1 cm i virkeligheten|Tegningen er 10 cm bred|Tingen skal lages 10 ganger # Tegningen er ti ganger mindre enn tingen. # Det første tallet er tegningen, det andre er virkeligheten.
234 # Hvorfor tegner du tingen fra flere sider? # Ett bilde viser ikke alle målene # Da ser det ut som du har jobbet mer|Da kan du velge den fineste siden|Fordi arket må fylles helt # Forfra ser du bredde og høyde, fra siden ser du dybde. # Hvilket mål mangler når du bare ser noe forfra? # arb:skrin
234 # Hva er en fordel med å tegne planen digitalt? # Du kan endre mål uten å tegne alt på nytt # Tegningen blir riktig av seg selv uten at du sjekker|Du slipper å måle materialene|En digital tegning trenger ikke mål # Du må fortsatt kontrollere målene. Programmet vet ikke hvem krakken er til. # Hva er tungvint med blyant og papir?
234 # Krakken skal ha hull til skruer. Når er det lettest å merke av hullene? # Før delene settes sammen # Etter at krakken er malt|Når krakken er ferdig limt|Etter at noen har sittet på den # Løse deler ligger flatt på benken og er lette å måle på. # Når er det lettest å komme til?
345 # Hva bør være med når du skal vise fram prosessen, ikke bare det ferdige? # Skisser, forsøk og hva du endret # Bare et bilde av det ferdige|En liste over hvem som ble først ferdig|Prisen på verktøyet i verkstedet # Prosessen viser hvordan du tenkte. Ta et bilde på slutten av hver økt, så har du alt. # Hva skjedde mellom ideen og det ferdige?
345 # Du tar bilder av arbeidet underveis, og en medelev er med på ett. Hva gjør du før du bruker bildet? # Spør om det er greit # Legger det ut først og spør etterpå|Bytter navn på filen|Ingenting, for det er et skolebilde # Den som er på bildet, skal få si ja eller nei. Du kan også ta bilde bare av hendene. # Hvem gjelder bildet?
345 # Lista sier «2 sider, 300 × 150 × 15». Hva er 15? # Tykkelsen i mm # Antall skruer|Lengden i cm|Prisen i kroner # Rekkefølgen er lengde × bredde × tykkelse. Tykkelsen er nesten alltid minst. # Hvilket mål er minst på en planke?
345 # Du mangler 2 cm på planken. Hva sjekker du **før** du kjøper en ny? # Om delene kan legges på en annen måte # Om du kan late som målet er et annet|Om saga er sløv|Om planken kan strekkes i vann # Tegn delene inn på planken først. Ofte får du plass når du flytter på en del. # Hvordan ligger bitene på planken nå?
45 # Kortsidene på en kasse er 170 mm, men kassen er 200 mm dyp. Hvorfor? # De ligger mellom langsidene, som er 15 mm hver # Treet krymper 30 mm når det tørker|Kuttlista er skrevet feil|Skruene trenger 30 mm plass # 200 − 15 − 15 = 170. Tykkelsen på de andre delene må trekkes fra. # Hva tar plass i hver ende? # arb:kasse
45 # To grupper har like gode ideer. Den ene viser en modell, den andre leser fra et ark. Hvorfor er modellen lettere å forstå? # Publikum ser formen og størrelsen selv # Modeller er alltid riktigere enn ord|Det er forbudt å lese fra ark|En modell trenger aldri noen forklaring # Vis først, og forklar det som ikke synes. # Hva kan øyet se på et sekund?
5 # Planen sier at arbeidet tar tre timer. Dere har to. Hva er det beste valget? # Forenkle og beholde det viktigste kravet # Hoppe over all måling og merking|Droppe opprydding og vernebriller|Begynne og håpe at det går likevel # Se på kravlista: Hva må være der, og hva er pynt? # Hva kan endres uten at tingen slutter å virke?
5 # Hva bør du teste **før** du presenterer på storskjerm? # At skriften kan leses fra bakerste rad # At du har flest lysbilder av alle i klassen|At alle bildene beveger seg|At ingen kan stille spørsmål # Gå bakerst og se selv. Det som er tydelig på din skjerm, kan bli borte på veggen. # Hvem sitter lengst unna? # lysbilde:god
`);
const plP = lesP(`
12 # En skisse kommer før en arbeidstegning. # En arbeidstegning kommer før en skisse.
12 # Kuttlista viser hvor mange deler du trenger. # Kuttlista viser hvor lang tid du trenger.
12 # Mørk skrift på lys bunn er lett å lese. # Gul skrift på hvit bunn er lettest å lese.
123 # Mål på arbeidstegninger er i millimeter. # Mål på arbeidstegninger er i meter.
234 # Heltrukne streker viser kanter du ser. # Heltrukne streker viser kanter som er skjult.
234 # I målestokk 1 : 5 er tingen fem ganger så stor som tegningen. # I målestokk 1 : 5 er tegningen fem ganger så stor som tingen.
345 # Tykkelsen på sidene må trekkes fra når en del ligger mellom dem. # Tykkelsen på sidene har ingenting å si for de andre delene.
345 # Sagsnittet tar litt av planken. # Sagsnittet tar ingenting av planken.
345 # Du bør spørre før du viser bilder av andre. # Du kan vise bilder av andre når de er tatt på skolen.
45 # En digital tegning må også kontrolleres. # En digital tegning er alltid riktig.
`);
const plRekke = rekkene(`
123 # Hva er rekkefølgen fra idé til ferdig krakk? # Tegn skisser|Velg én og sett på mål|Skriv kuttliste|Sag delene|Sett sammen # Du kan ikke sage før du vet målene. # Skisse → mål → liste → sag → montering.
234 # Du skal lage en kort presentasjon. Hva er en god rekkefølge på lysbildene? # Hva var oppgaven?|Skissene mine|Slik laget jeg det|Det ferdige resultatet|Dette ville jeg endret # Fortell det i den rekkefølgen det skjedde. # Oppgave → ideer → arbeid → resultat → hva du lærte.
345 # Du skal merke opp deler på en planke. Hva er rekkefølgen? # Finn delene i kuttlista|Tegn de lengste delene på planken|Legg inn de korte delene der det er plass|Kontroller alle målene|Sag # Store ting først, så små. # De lengste delene har færrest steder å være. Små biter kan fylle hullene. Mål to ganger, sag én gang.
`);
const plLes = (n, r) => { const k = r.av(["kasse", "krakk", "skrin", "fuglekasse"]), d = r.av(F.ARBEID[k].deler), m = r.av(["lengde", "bredde", "antall", "tykkelse"]), t = { lengde: "lang", bredde: "bred", tykkelse: "tykk" }[m]; return regnut(m === "antall" ? `Hvor mange biter av «${d.navn.toLowerCase()}» skal du sage?` : `Hvor **${t}** er delen «${d.navn.toLowerCase()}»?`, d[m], m === "antall" ? "stk." : "mm", "Finn raden med riktig navn. Målene står som lengde × bredde × tykkelse.", `Raden sier ${d.antall} stk., ${d.lengde} × ${d.bredde} × ${d.tykkelse} mm. ${m === "antall" ? `Du skal ha **${d.antall}**.` : `${stor1(m)}n er **${d[m]} mm**.`}`, [], { fig: F.kuttliste(k) }); };
const plRegn = lista([
  { g: "123", f: (n, r) => { const m = r.av([5, 10, 10, 20]), v = r.av([40, 60, 80, 100, 120, 160]); return r.av([0, 1]) ? regnut(`Tegningen er i målestokk **1 : ${m}**. Bordet er ${v} cm langt i virkeligheten.\n\nHvor langt er det på tegningen?`, v / m, "cm", `Tegningen er ${m} ganger mindre.`, `${v} : ${m} = **${tall(v / m)} cm**.`, [[v * m, "Da blir tegningen større enn bordet."]]) : regnut(`På tegningen er hylla ${v / 20} cm lang. Målestokken er **1 : ${m}**.\n\nHvor lang er hylla i virkeligheten?`, v / 20 * m, "cm", `Hver centimeter på tegningen er ${m} cm.`, `${tall(v / 20)} · ${m} = **${tall(v / 20 * m)} cm**.`, [[v / 20 / m, "Virkeligheten er større enn tegningen her."]].filter(x => Number.isInteger(x[0] * 100))); } },
  { g: "234", f: (n, r) => { const k = r.av(["kasse", "krakk", "skrin"]), d = r.av(F.ARBEID[k].deler.filter(x => x.antall === 2)); return regnut(`Du skal sage begge delene «${d.navn.toLowerCase()}» etter hverandre på en list.\n\nHvor mange mm list går med, uten sagsnitt?`, d.lengde * 2, "mm", "Finn lengden i lista. Hvor mange er det?", `2 · ${d.lengde} = **${d.lengde * 2} mm**.`, [[d.lengde, "Du skal ha to av dem."], [d.bredde * 2, "Det er bredden. Lengden står først."]], { fig: F.kuttliste(k) }); } },
  { g: "345", f: (n, r) => { const l = r.av([240, 180, 200, 210]), a = r.av([35, 45, 55, 65]), k = Math.floor(l / a), rest = l - k * a; if (!rest) return plRegn(n, r); return regnut(`En planke er ${l} cm lang. Du skal ha biter på ${a} cm, og ser bort fra sagsnittene.\n\nHvor mange cm blir til overs når du har saget så mange du kan?`, rest, "cm", "Hvor mange hele biter får du plass til?", `Du får ${k} hele biter. ${k} · ${a} = ${k * a} cm. ${l} − ${k * a} = **${rest} cm** til overs.`, [[k, "Det er antall biter. Spørsmålet er hva som blir igjen."]]); } },
  { g: "45", f: (n, r) => { const b = r.av([200, 240, 280, 300]), t = r.av([10, 12, 15]); return regnut(`Et skrin skal være ${b} mm langt utvendig. Midt inni skal det være **ett skille**. Alle bordene er ${t} mm tykke.\n\nHvor bredt blir hvert av de to rommene?`, (b - 3 * t) / 2, "mm", "Hvor mange bord tar plass i lengden?", `Tre bord tar plass: 3 · ${t} = ${3 * t} mm. ${b} − ${3 * t} = ${b - 3 * t} mm. Del på to rom: **${tall((b - 3 * t) / 2)} mm**.`, [[(b - 2 * t) / 2, "Skillet i midten tar også plass."], [(b - t) / 2, "Sidene tar også plass."], [b - 3 * t, "Det skal deles på to rom."]], { fig: F.svg(320, 118, `<path d="M20 14h280v66H20z" fill="#fff8ea"/>` + [20, 153, 286].map(x => `<rect x="${x}" y="14" width="14" height="66" fill="#e2be82" stroke="#5f3716" stroke-width="2"/>`).join("") + F.tx(93, 54, "?", { s: 22, f: "#d9402f" }) + F.tx(226, 54, "?", { s: 22, f: "#d9402f" }) + STREK(20, 94, 300, 94) + F.tx(160, 114, b + " mm", { s: 15 }), { alt: `Et skrin sett ovenfra, ${b} mm langt, med to rom` }) }); } },
  { g: "2345", f: (n, r) => { const p = r.av([20, 25, 30, 40]), m = r.av([2, 3, 4]), s = r.av([15, 20, 25]), l = r.av([10, 20, 35]); return regnut(`Planen trenger ${m} m list til ${p} kr per meter, skruer for ${s} kr og maling for ${l} kr.\n\nHva koster materialene?`, m * p + s + l, "kr", "Regn ut listen først.", `${m} · ${p} = ${m * p} kr. ${m * p} + ${s} + ${l} = **${m * p + s + l} kr**.`, [[p + s + l, `Du trenger ${m} meter list.`]]); } }
]);
const plMal = (n, r) => { const k = r.av(["kasse", "skrin", "krakk"]), A = F.ARBEID[k], m = r.av(["b", "h", "d"]), t = { b: ["bred", "forfra"], h: ["høy", "forfra"], d: ["dyp", "fra siden"] }[m]; return regnut(`Les av arbeidstegningen. Hvor **${t[0]}** er tingen?`, A[m], "mm", `Se på bildet «${t[1]}». Følg mållinjen med tallet.`, `Den er **${A[m]} mm** ${t[0]}, det vil si ${tall(A[m] / 10)} cm.`, ["b", "h", "d"].filter(x => x !== m && A[x] !== A[m]).map(x => [A[x], "Det er et annet mål på samme tegning. Se hvilken vei mållinjen går."]), { fig: F.arbeidstegning(k) }); };
const plLag = tegnsel([
  { g: "234", sp: "Tegn et **skrin forfra og ovenfra**. Skrinet er 20 cm bredt, 8 cm høyt og 12 cm dypt. Skriv på alle målene i mm.", o: { format: "staaende", rute: true }, sjekk: ["De to tegningene er like brede", "Alle tre målene står der, i mm", "Mållinjene har strek i hver ende"], hint: "Bestem hvor mange cm én rute skal være, og tell ruter.", los: "Forfra er skrinet 200 mm bredt og 80 mm høyt. Ovenfra er det 200 mm bredt og 120 mm dypt." },
  { g: "345", sp: "Lag en plan for **tre lysbilder** om noe du har laget. Tegn tre ruter, og vis hvor tittel, bilde og tekst skal stå.", o: { format: "liggende" }, sjekk: ["Hvert lysbilde har høyst to korte punkter", "Hvert lysbilde har plass til ett stort bilde", "Det siste sier noe om hva du ville endret"], hint: "Start med bildet på hvert lysbilde. Hva trenger det av ord?", los: "Når du planlegger i ruter, ser du om fortellingen henger sammen før du åpner programmet." }
]);
femte({
  id: "kh5-planlegge", kap: "Bygge og planlegge", navn: "Fra skisse til plan", ikon: "📐", om: "Mål, lister og en tydelig presentasjon.",
  forklar: () => [
    { t: "En **skisse** er rask og hjelper deg å tenke. Når du har valgt idé, tegner du den på nytt med **mål**.", f: kol(F.skisse("krakk", 2), F.skisse("krakk", 3)) },
    { t: "En **arbeidstegning** viser tingen fra flere sider, med mål i **millimeter**. Heltrukne streker er kanter du ser. Stiplede er kanter som er gjemt.", f: F.arbeidstegning("kasse") },
    { t: "**Målestokk** forteller hvor mye tegningen er forminsket. I 1 : 10 er 1 cm på arket 10 cm i virkeligheten.\n\nEt bord på 80 cm: 80 : 10 = 8 cm på arket" },
    { t: "Tegn hvordan delene henger sammen, og skriv en **kuttliste** med antall, lengde, bredde og tykkelse.", f: F.sammenstilling("krakk") + F.kuttliste("krakk") },
    { t: "Husk **tykkelsen**. Skal en del ligge mellom to sider, må du trekke fra begge sidene.\n\n200 − 15 − 15 = 170 mm", f: F.sammenstilling("kasse") },
    { t: "En digital **presentasjon** viser veien fram: oppgaven, skissene, arbeidet, resultatet og hva du lærte. Få ord, stort bilde og tydelig kontrast.", f: kol(LYSB(true), LYSB(false)) },
    { t: "**Lag selv:** en plan for et skrin til noe du samler på. Tegn det forfra og ovenfra på ruteark, skriv målene i mm og lag en kuttliste. Bruk 30 minutter. Du har lyktes når en annen kan klippe ut delene i papp **uten å spørre deg om noe**.", f: F.arbeidstegning("skrin") }
  ],
  oppgave: blanding(["vqpAMrR", "sqqMARrfp", "sqARRMLpq", "qqRRRfLpM", "qqRRLspfr"], { v: plRek.v, s: plRek.s, f: plRek.f, q: spm(plQ), p: sanne(plP, "Se for deg planen på benken og tingen du skal lage."), r: plRekke, A: plLes, M: plMal, R: plRegn, L: plLag }),
  rask: raskAv(`
1 cm er 10 cm # 1 : 10
1 cm er 5 cm # 1 : 5
Samme størrelse # 1 : 1
Kant du ikke ser # stiplet strek
Kant du ser # heltrukket strek
Alle deler med mål # kuttliste
Rask tegning # skisse
Tegning med mål # arbeidstegning
12 cm i mm # 120
4,5 cm i mm # 45
`)
});
/* ---------- Lys og skygge ---------- */
FIG.form = (f, l = "venstre", s = "tone") => F.kroppsform(f, { lys: l, stil: s });
const skDel = delene("lysogskygge", `
hoylys # høylyset # Det lyseste stedet, der lyset treffer rett på. # 12345
lysside # lyssiden # Delen som vender mot lyset. # 123
halvtone # halvtonen # Overgangen mellom lys og skygge. # 2345
kjerneskygge # kjerneskyggen # Det mørkeste på selve kula. # 12345
refleks # reflekslyset # Litt lys som bordet kaster tilbake. # 345
slagskygge # slagskyggen # Skyggen kula kaster på bordet. # 12345
`, { om: "tegningen av kula", jobb: "Hvilken del av lys og skygge er dette?", hint: "Finn lyskilden først. Så følger du kula rundt til den mørke siden." });
const RETN = { venstre: "høyre", høyre: "venstre" };
const skRet = (n, r) => { const f = r.av(["kule", "terning", "sylinder", "kjegle"]), l = r.av(["venstre", "høyre"]), stil = r.av(["tone", "blyant"]); return { type: "valg", sp: "Lampa er ikke tegnet. Hvilken side kommer lyset fra?", fig: F.kroppsform(f, { lys: l, stil }), svar: `Fra ${l}`, feil: [`Fra ${RETN[l]}`, "Rett ovenfra"], hint: "Slagskyggen peker bort fra lyset.", losning: `Slagskyggen faller mot ${RETN[l]}. Da kommer lyset fra **${l}**.`, hvis: { [`Fra ${RETN[l]}`]: "Skyggen faller den veien. Lyset kommer fra motsatt side.", "Rett ovenfra": "Da ville skyggen ligget tett rundt foten av formen." } }; };
const skVelg = (n, r) => { const f = r.av(["kule", "sylinder", "terning", "kjegle"]), l = r.av(["venstre", "høyre"]), b = x => ({ f: F.kroppsform(f, { lys: x }) }); return { type: "valg", sp: `Lampa står til **${l}** for formen.\n\nHvilken tegning er riktig?`, svar: b(l), feil: [b(RETN[l]), b("over")], hint: "Se både på den mørke siden og på skyggen på bordet.", losning: `Når lyset kommer fra ${l}, er ${RETN[l]} side mørk, og slagskyggen faller mot ${RETN[l]}.` }; };
const skSim = (n, r) => { const lang = r.av([0, 1]), form = r.av(["kule", "sylinder", "terning", "kjegle"]); if (n < 3 || r.av([0, 1])) return { type: "sim", sim: "lyskilde", sp: lang ? "Lag en **lang** slagskygge, som sent på kvelden." : "Lag en **kort** slagskygge, som midt på dagen om sommeren.", start: { form, ret: 150, hoy: 45, stil: "tone" }, vis: ["hoy"], maal: { skyggelengde: lang ? [165, 400] : [0, 42] }, riktige: { hoy: lang ? r.av([20, 25, 30]) : r.av([70, 75, 80]) }, hint: "Flytt lyset opp og ned. Hva skjer med skyggen?", losning: lang ? "Når lyset står lavt, blir skyggen lang. Derfor er skyggene lange om morgenen og kvelden." : "Når lyset står høyt, blir skyggen kort. Den ligger tett inntil formen." }; const mot = r.av(["venstre", "høyre"]); return { type: "sim", sim: "lyskilde", sp: `Flytt lyset så det kommer fra **${mot}**, og la det stå **lavt** nok til at skyggen blir lang.`, start: { form, ret: mot === "venstre" ? 0 : 180, hoy: 60, stil: "tone" }, vis: ["ret", "hoy"], maal: mot === "venstre" ? { retning: [165, 195], hoyde: [20, 35] } : { retning: [0, 15], hoyde: [20, 35] }, riktige: { ret: mot === "venstre" ? 180 : 0, hoy: 30 }, hint: "Still retningen først. Skyggen skal falle mot den andre siden.", losning: `Lys fra ${mot} gir skygge mot ${RETN[mot]}. Lavt lys gir lang skygge.` }; };
const skQ = lesQ(`
12 # Hva er en **slagskygge**? # Skyggen formen kaster på det den står på # Den lyse prikken der lyset treffer|Streken rundt formen|Den mørke siden av selve formen # Slagskyggen ligger på bordet, gulvet eller veggen. Den mørke siden av formen er kjerneskygge. # Hvor faller skyggen din når du går i sola?
12 # Hva får en tegnet sirkel til å se ut som en kule? # Lys og skygge # En tykkere strek|En sterkere farge|En større sirkel # Når tonene går mykt fra lyst til mørkt, ser vi at flaten krummer. # Hva mangler en flat sirkel?
12 # Lyset kommer fra venstre. Hvor faller slagskyggen? # Mot høyre # Mot venstre|Rett opp|Den blir borte # Skyggen faller alltid bort fra lyset. # Se for deg hånda di foran en lampe.
12 # Hvordan lager du **mørkere** toner med blyant? # Flere lag og tettere streker # Lengre blyant|Færre streker med mer luft|Hardere blyant, som 4H # Bygg opp mørket i lag. En myk blyant, som 2B eller 4B, gir mørkere streker. # Hva skjer med det hvite papiret når strekene ligger tett?
123 # Hvilken form har **skarpe** skiller mellom lyse og mørke flater? # Terningen # Kula|Egget|Appelsinen # På en terning skifter flaten retning brått. På en kule går det gradvis. # Hvor er det en kant?
234 # Hvor på kula er det mørkest? # Litt innenfor kanten på skyggesiden # Helt ytterst i kanten mot bordet|Midt i høylyset|Der lyset treffer rett på # Ytterst på skyggesiden er det ofte litt lysere, fordi bordet kaster lys tilbake. # Bordet gir litt lys nedenfra. Hvor blir det da mørkest? # form:kule
234 # Hva er **reflekslys**? # Lys som kastes tilbake fra noe i nærheten # Lyset som kommer rett fra selve lampa|Den mørkeste delen av skyggen|Lys som går gjennom papiret # Et hvitt bord kaster mer lys tilbake enn et svart. # Hva gjør et hvitt ark hvis du holder det nær et ansikt?
234 # Hvor er slagskyggen mørkest og skarpest? # Nærmest formen # Lengst borte fra formen|Midt mellom formen og lampa|På den siden der lyset er # Lenger ut kommer det inn lys fra sidene, så skyggen blir lysere og mykere i kanten. # Hvor er det trangest for lyset?
234 # Du tegner fire ting på samme bord. Hva må være likt for alle? # Retningen på lyset # Størrelsen på skyggene|Fargen på tingene|Tykkelsen på omrisset # Faller skyggene hver sin vei, ser det ut som om det er flere lamper. # Hvor mange lamper er det?
345 # Hvorfor skal du ikke tegne en tykk strek rundt hele kula når du skyggelegger? # Streken gjør den runde formen flat # Streken bruker opp blyanten for fort|Kula blir for tung på arket|Streken gjør skyggen lysere # Se på en ekte ball: det er ingen strek rundt den. Kanten er der tonen skifter. # Finnes det en strek rundt en ekte ball?
345 # Hva skjer med skyggen din når sola går ned? # Den blir lengre # Den blir kortere|Den snur og peker mot sola|Den holder seg helt lik # Jo lavere lyset står, desto lengre blir skyggen. # Når på dagen er skyggen din lengst?
345 # Kula på tegningen ser ut som om den svever. Hva mangler mest sannsynlig? # Slagskygge som møter kula # Et større høylys|En mørkere farge på kula|En ramme rundt tegningen # Der kula berører bordet, skal skyggen begynne. En skygge med avstand gjør at noe svever. # Hva binder kula til bordet?
345 # Hvordan bør strekene gå når du skraverer rundt en sylinder? # I buer som følger formen # Bare vannrett og helt rett|I alle retninger uten system|Bare langs kanten øverst # Buede streker viser at flaten er rund. # Hvilken form får et strikk rundt en boks? # form:sylinder
45 # Du skal tegne et hvitt egg på et hvitt ark. Hvordan får du fram den lyse siden? # Gjøre bakgrunnen bak den mørkere # Tegne en tykk, svart strek rundt|Fargelegge hele egget svart|La være å tegne skygge # Lyst mot mørkt skiller formene. På skyggesiden kan bakgrunnen være lys. # Hva må ligge bak noe lyst for at det skal synes?
45 # Tegningen har alle toner, men ser grå og flat ut. Hva er det beste rådet? # Gjøre det mørkeste mørkere og la høylyset være hvitt # Gni over hele tegningen med fingeren til den er jevn|Legge grått over høylyset også|Viske ut slagskyggen # Kontrasten mellom det lyseste og det mørkeste gir dybde. Mange stopper før det blir mørkt nok. # Hvilke to toner er for like?
5 # Et bilde ser ut til å være tatt i sol. Treet har skygge mot høyre, og huset ved siden av har skygge mot venstre. Hva kan du si? # Skyggene passer ikke sammen # Det er tatt midt på dagen|Huset er høyere enn treet|Treet er nærmere enn huset # Med én sol faller skyggene samme vei. Slike feil kan vise at bildet er satt sammen. # Hvor mange soler må det være?
5 # Hva er den beste måten å **lære** hvor skyggen er på et eple? # Sette eplet ved en lampe og se etter # Kopiere en skygge fra et annet bilde|Tegne skyggen der det er plass på arket|Huske at den alltid er nederst til høyre # Slå av det andre lyset, så er det bare én lyskilde. Da blir skyggen tydelig. # Hvem vet mest om eplet: hukommelsen eller øynene?
`);
const skyP = lesP(`
12 # Høylyset er det lyseste stedet. # Høylyset er det mørkeste stedet.
12 # Slagskyggen faller bort fra lyset. # Slagskyggen faller mot lyset.
12 # En ball kan se rund ut på et flatt ark. # En ball kan bare se rund ut når du tegner den stor.
123 # Lavt lys gir lange skygger. # Lavt lys gir korte skygger.
123 # Myk blyant (B) gir mørke streker. # Hard blyant (H) gir de mørkeste strekene.
234 # Kjerneskyggen ligger på selve formen. # Kjerneskyggen ligger på bordet.
234 # Slagskyggen er skarpest nær formen. # Slagskyggen er skarpest lengst unna formen.
345 # På en kule går tonene gradvis over i hverandre. # På en kule skifter tonene brått, som på en terning.
345 # Et hvitt bord gir mer reflekslys enn et svart. # Et svart bord gir mer reflekslys enn et hvitt.
45 # Skraveringen kan følge formen. # Skraveringen må alltid være vannrett.
45 # Høylyset kan være helt hvitt papir. # Høylyset må alltid dekkes med blyant.
`);
const skyRek = rekkene(`
123 # Du skal tegne en kule med lys og skygge. Hva er rekkefølgen? # Tegn en lett sirkel, og en liten pil der lyset kommer fra|Legg en lys tone, men spar høylyset|Bygg opp det mørke i flere lag # Hva er det minst arbeid å viske ut? # Du må vite hvor lyset er før du skyggelegger. Lett først, mørkt etterpå. Det er lettere å gjøre noe mørkere enn lysere.
234 # Sorter tonene på kula fra **lysest** til **mørkest**. # Høylys|Lysside|Halvtone|Kjerneskygge # Begynn der lyset treffer rett på. # Høylys → lysside → halvtone → kjerneskygge.
345 # Sorter blyantene fra **lysest strek** til **mørkest strek**. # 4H|2H|HB|2B|6B # H er hard, B er myk og mørk. # Høyt tall foran H er hardest og lysest. Høyt tall foran B er mykest og mørkest.
`);
const skTone = (n, r) => { const N = ["Høylys", "Lysside", "Halvtone", "Kjerneskygge"], T1 = [0.03, 0.25, 0.5, 0.88], i = r.hel(0, 3), s = r.av(["kryss", "parallell"]), b = j => ({ f: F.skravering(s, T1[j]) }); return { type: "valg", sp: `Du skal tegne en kule med blyant.\n\nHvilken tone passer til **${N[i].toLowerCase()}**?`, svar: b(i), feil: [0, 1, 2, 3].filter(j => j !== i).map(b), hint: "Rekkefølgen fra lyst til mørkt er høylys, lysside, halvtone og kjerneskygge.", losning: `**${N[i]}** er ${["nesten bare hvitt papir", "en lys tone med luft mellom strekene", "en middels tone", "den mørkeste tonen på kula"][i]}.` }; };
const skLag = tegnsel([
  { g: "123", sp: "Tegn en **kule** med lys fra venstre. Bygg opp skyggen i lag.", o: { format: "kvadrat" }, sjekk: ["Det lyseste er øverst til venstre", "Høyre side er mørkest", "Slagskyggen faller mot høyre og møter kula"], hint: "La høylyset være urørt. Begynn lett.", los: { t: "Sammenlign med denne. Se hvor skyggen begynner på bordet.", f: F.kroppsform("kule", { lys: "venstre" }) } },
  { g: "2345", sp: "Tegn en **sylinder**, for eksempel en boks, med lys fra høyre. Skraver med streker som følger formen.", o: { format: "staaende" }, sjekk: ["Venstre side er mørkest", "Strekene buer rundt formen", "Slagskyggen faller mot venstre"], hint: "Øverst er det en oval. Bruk den samme buen i strekene.", los: { t: "Lyset kommer fra høyre, så den mørke siden er til venstre.", f: F.kroppsform("sylinder", { lys: "høyre", stil: "blyant" }) } }
]);
const skyRegn = (n, r) => { const h = r.av([2, 3, 4, 5, 6]), p = r.av([100, 120, 150]), k = r.av([2, 3, 4]); return n < 4 ? regnut(`En pinne på 1 meter har en skygge på ${k} meter. Samtidig har et tre en skygge på ${h * k} meter.\n\nHvor høyt er treet?`, h, "m", "Hvor mange ganger så lang som pinnen er skyggen?", `Skyggen er ${k} ganger så lang som pinnen. Det gjelder treet også: ${h * k} : ${k} = **${h} m**.`, [[h * k, "Det er skyggen. Treet er lavere."], [h * k * k, "Her skal du dele."]]) : regnut(`Du er ${p} cm høy, og skyggen din er ${p * k} cm. Flaggstanga har samtidig en skygge på ${h * 2 * k} m.\n\nHvor høy er flaggstanga?`, h * 2, "m", "Hvor mange ganger så lang som deg er skyggen din?", `${p * k} : ${p} = ${k}. Skyggen er ${k} ganger så lang. ${h * 2 * k} : ${k} = **${h * 2} m**.`, [[h * 2 * k, "Det er skyggen."]]); };
femte({
  id: "kh5-skygge", kap: "Tegne, farge og fotografere", navn: "Lys og skygge", ikon: "🌗", om: "Få flate former til å se runde ut.",
  forklar: () => [
    { t: "En sirkel er flat. Med **lys og skygge** blir den til en kule. Det eneste som er forandret, er tonene.", f: kol(F.svg(180, 126, `<circle cx="90" cy="63" r="48" fill="none" stroke="var(--ink)" stroke-width="3"/>`, { alt: "En tom sirkel" }), F.kroppsform("kule", { lys: "venstre" })) },
    { t: "Trykk på kula. Finn **høylyset**, som er lysest, og **kjerneskyggen**, som er mørkest på selve formen. **Slagskyggen** ligger på bordet.", f: F.bilde("lysogskygge", { utforsk: true }) },
    { t: "Flytt lyset. Skyggen faller alltid **bort fra lyset**. Lavt lys gir lang skygge, høyt lys gir kort.", f: F.sim("lyskilde", { form: "alle", ret: 180, hoy: 35, stil: "tone" }) },
    { t: "Formen avgjør hvordan tonene skifter. På terningen skifter de **brått** i kanten. På sylinderen går de **mykt** rundt.", f: kol(F.kroppsform("terning", { lys: "venstre" }), F.kroppsform("sylinder", { lys: "venstre" })) },
    { t: "Med blyant bygger du mørke i **lag**. Tettere streker gir mørkere tone. La strekene følge formen, så ser den rund ut.", f: kol(F.kroppsform("kule", { lys: "høyre", stil: "blyant" }), F.kroppsform("sylinder", { lys: "høyre", stil: "blyant" })) },
    { t: "Vanlige feil: Hele tegningen blir grå, eller formen svever. Tør å gjøre det mørkeste **mørkt**, la høylyset være hvitt papir, og la slagskyggen **møte** formen." },
    { t: "**Tegn selv:** Sett et egg eller en ball på et hvitt ark ved en lampe, og slå av taklyset. Tegn i 20 minutter med en 2B-blyant. Du har lyktes når noen kan peke på hvor lampa sto, bare ved å se på tegningen.", f: F.kroppsform("kule", { lys: "venstre", stil: "blyant" }) }
  ],
  oppgave: blanding(["dtqpVoL", "dgVqrpSoL", "sjdqqSpRoL", "gqqjSRormL", "qqgRSLrpm"], { d: skRet, V: skVelg, t: skDel.t, g: skDel.g, s: skDel.s, j: skDel.j, m: skDel.m, o: skTone, S: skSim, q: spm(skQ), p: sanne(skyP, "Se for deg en kule og en lampe."), r: skyRek, R: skyRegn, L: skLag }),
  rask: raskAv(`
Lysest på kula # høylys
Mørkest på kula # kjerneskygge
Faller på bordet # slagskygge
Lys tilbake fra bordet # reflekslys
Lavt lys gir # lang skygge
Høyt lys gir # kort skygge
Lys fra venstre, skygge mot # høyre
Lys fra høyre, skygge mot # venstre
Myk, mørk blyant # 6B
Hard, lys blyant # 4H
`)
});
/* ---------- Proporsjoner i kropp og ansikt ---------- */
FIG.kropp = (...a) => F.kroppmaal({ alder: a.filter(x => x !== "uten"), linjer: true, navn: !a.includes("uten") });
FIG.lik = (...a) => F.kroppmaal({ alder: a, lik: true });
FIG.ansikt = () => F.ansiktmaal({});
FIG.ansiktuten = () => F.ansiktmaal({ navn: false });
const krDel = delene("ansiktdeler", `
oye # øyelinjen # Den ligger omtrent midt mellom toppen av hodet og haken. # 12345
nese # neselinjen # Den ligger omtrent midt mellom øynene og haken. # 12345
munn # munnlinjen # Den ligger omtrent en tredel ned fra nesa mot haken. # 12345
topp # toppen av hodet # Herfra måler du hodelengden. # 123
hake # haken # Her slutter hodelengden. # 123
`, { om: "tegningen av ansiktet", jobb: "Hvilken linje er dette?", hint: "Del hodet i to først. Så deler du den nederste halvdelen." });
const HODER = { baby: "4", seks: "6", ti: "6,5", femten: "7", voksen: "7,5" };
const krHvem = (n, r) => { const a = r.av(["baby", "seks", "voksen"]); return { type: "valg", sp: "Avstanden mellom to linjer er én hodelengde.\n\nHvem er dette mest sannsynlig?", fig: F.kroppmaal({ alder: a, navn: false }), svar: { baby: "En baby", seks: "Et barn på 6 år", voksen: "En voksen" }[a], feil: ["En baby", "Et barn på 6 år", "En voksen"].filter(x => x !== { baby: "En baby", seks: "Et barn på 6 år", voksen: "En voksen" }[a]), hint: "Tell hvor mange hoder det er plass til fra topp til tå.", losning: `Her er det omtrent **${HODER[a]} hodelengder**. En baby er rundt 4, et barn på 6 år rundt 6 og en voksen rundt 7,5. Tallene er gjennomsnitt.` }; };
const krTell = (n, r) => { const a = r.av(["baby", "seks", "femten"]), h = +HODER[a]; return regnut("Hvor mange **hodelengder** høy er personen? Tell mellomrommene fra toppen av hodet til gulvet.", h, "hodelengder", "Ett mellomrom mellom to linjer er en hodelengde.", `Det er omtrent **${h} hodelengder**.`, [[h + 1, "Tell mellomrommene, ikke linjene."]], { fig: F.kroppmaal({ alder: a, navn: false, tall: false }) }); };
const krRegn = lista([
  { g: "123", f: (n, r) => { const h = r.av([2, 3, 4, 5]), a = r.av([["en voksen", 7.5], ["et barn på 6 år", 6], ["en baby", 4]]); const m = a[1] === 7.5 ? r.av([2, 4]) : h; return regnut(`Du tegner ${a[0]}. Hodet på tegningen er ${m} cm høyt, og kroppen skal være ${tall(a[1])} hoder høy.\n\nHvor høy blir figuren?`, m * a[1], "cm", "Hvor mange ganger skal hodet få plass?", `${tall(a[1])} · ${m} = **${tall(m * a[1])} cm**.`, [[m + a[1], "Her skal du gange."]]); } },
  { g: "234", f: (n, r) => { const [k, s] = r.av([[7.5, 30], [7.5, 15], [6, 24], [6, 18], [6, 12], [4, 12], [4, 16], [4, 20]]), hv = { 7.5: "en voksen", 6: "et barn på 6 år", 4: "en baby" }[k]; return regnut(`Figuren skal være ${s} cm høy på arket. Det er ${hv}, altså ${tall(k)} hoder.\n\nHvor høyt skal du tegne hodet?`, s / k, "cm", "Del høyden på så mange hoder.", `${s} : ${tall(k)} = **${tall(s / k)} cm**.`, [[s * k, "Da blir hodet større enn hele figuren."]]); } },
  { g: "2345", f: (n, r) => { const h = r.av([12, 16, 18, 20, 24]); return r.av([0, 1]) ? regnut(`Hodet på tegningen er ${h} cm fra topp til hake.\n\nHvor langt ned fra toppen skal øynene være?`, h / 2, "cm", "Øynene ligger omtrent midt på.", `${h} : 2 = **${h / 2} cm** fra toppen.`, [[h / 4, "Der er omtrent hårfestet eller panna."], [h / 3, "Mange tegner øynene så høyt, men de ligger midt på."]]) : regnut(`Hodet på tegningen er ${h} cm fra topp til hake.\n\nHvor langt **over haken** skal undersiden av nesa være?`, h / 4, "cm", "Finn øynene først. Så går du halvveis ned mot haken.", `Øynene er ${h / 2} cm over haken. Nesa er halvveis: ${h / 2} : 2 = **${tall(h / 4)} cm**.`, [[h / 2, "Der er øynene."]]); } },
  { g: "345", f: (n, r) => { const h = r.av([24, 48, 36]); return regnut(`Hodet er ${h} cm høyt på plakaten. Øynene er midt på, nesa midt mellom øynene og haken, og munnen en tredel ned fra nesa mot haken.\n\nHvor langt over haken er munnen?`, h / 4 * 2 / 3, "cm", "Finn avstanden fra nesa til haken først.", `Nesa er ${h} : 4 = ${h / 4} cm over haken. En tredel av ${h / 4} er ${h / 12}. ${h / 4} − ${h / 12} = **${h / 6} cm**.`, [[h / 12, "Så langt er munnen under nesa. Du skulle finne hvor langt den er over haken."], [h / 4, "Der er nesa."]]); } },
  { g: "45", f: (n, r) => { const b = r.av([10, 15, 20, 25]); return regnut(`Et ansikt er omtrent fem øyebredder bredt. Ansiktet på tegningen er ${b} cm bredt.\n\nHvor bredt skal du tegne ett øye?`, b / 5, "cm", "Del bredden i fem like deler.", `${b} : 5 = **${b / 5} cm**. Mellom øynene er det også omtrent én øyebredde.`, [[b / 2, "Da dekker to øyne hele ansiktet."]]); } }
]);
const krQ = lesQ(`
12 # Hva betyr **proporsjoner** i en tegning? # Hvor store delene er i forhold til hverandre # Hvor mange farger som er brukt|Hvor mørk skyggen er|Hvor lang tid du har brukt # Er hodet for stort til kroppen, er proporsjonene endret. # Tenk på et hode sammenlignet med en kropp.
12 # Hvor ligger øynene i hodet? # Omtrent midt mellom topp og hake # Helt øverst i panna|En tredel ned fra toppen|Like over munnen # Mange tegner øynene for høyt fordi de glemmer hvor mye plass panna og håret tar. # Kjenn med fingrene fra issen til haken. # ansiktuten
12 # Hvem har størst hode **i forhold til kroppen**? # En baby # En voksen|En på 15 år|Alle er helt like # En baby er rundt 4 hodelengder høy, en voksen rundt 7,5. # Se for deg en baby ved siden av en voksen. # lik:baby:voksen
12 # Hva bruker vi ofte som måleenhet når vi tegner en kropp? # Hodelengden # Lengden på lillefingeren|Bredden på arket|Lengden på blyanten # Du måler fra toppen av hodet til haken, og ser hvor mange ganger det får plass. # Hva er lett å se på alle figurer?
123 # Hvor stor er avstanden mellom øynene, omtrent? # Én øyebredde # Fem øyebredder|Ingen avstand|En halv hodelengde # Det er plass til omtrent ett øye mellom øynene. # Se for deg et tredje øye i midten. # ansikt
234 # Du strekker armene rett ut til sidene. Hvor langt er det fra fingertupp til fingertupp? # Omtrent like langt som du er høy # Omtrent halvparten av høyden din|Omtrent dobbelt så langt som høyden|Omtrent så langt som ett bein # Det gjelder i gjennomsnitt. Dere kan måle på hverandre. # Er du nærmest et kvadrat eller et langt rektangel?
234 # Hvor er **midten** av en stående voksen kropp, omtrent? # Ved skrittet # Ved navlen|Ved knærne|Ved brystet # Beina er omtrent halvparten av høyden. Mange tegner beina for korte. # Hvor lange er beina i forhold til resten? # kropp:voksen:uten
234 # Hvordan måler du med blyant når du tegner noe langt borte? # Strak arm og ett øye lukket # Bøyd arm nær ansiktet med begge øynene åpne|Du legger blyanten på det du tegner|Du gjetter og måler etterpå # Tommelen merker av lengden på blyanten. Armen må være strak, ellers endrer målet seg. # Hva må være likt hver gang du måler?
234 # Hvor er nesa på en vanlig ansiktstegning? # Undersiden er midt mellom øynene og haken # Undersiden er midt mellom toppen og haken|Undersiden er like over haken|Undersiden er like under panna # Øynene deler hodet i to. Nesa deler den nederste halvdelen i to. # Hvilken halvdel ligger nesa i? # ansiktuten
345 # En elev tegner en baby som ser ut som en liten voksen. Hva er mest sannsynlig feil? # Hodet er for lite # Hodet er for stort|Armene er for korte|Kroppen har for mange farger # Babyer har store hoder og korte bein i forhold til kroppen. # Hvor mange hodelengder er en baby? # lik:baby:voksen
345 # Hva skjer med proporsjonene fra vi er små til vi er voksne? # Beina blir lengre i forhold til hodet # Hodet vokser raskere enn resten|Alt vokser like mye, så ingenting endrer seg|Armene blir kortere i forhold til hodet # Hodet vokser lite etter de første årene, mens beina vokser mye. # Hva er forskjellen på figurene? # kropp:baby:ti:voksen
345 # Er alle mennesker 7,5 hodelengder høye? # Nei, det er et gjennomsnitt for voksne # Ja, alle voksne er helt like|Nei, barn er alltid høyere|Ja, ellers er tegningen feil # Folk har ulike kropper. Målene er en hjelp til å begynne, og så ser du på personen. # Er alle kroppene i klassen like?
345 # Mange tegneseriefigurer har et veldig stort hode. Hva oppnår tegneren? # Ansiktsuttrykket blir lett å se # Figuren ser eldre ut|Tegningen blir mer riktig|Figuren får lengre bein # Tegneren endrer proporsjonene med vilje. Store hoder og øyne får også figuren til å se yngre ut. # Hvor ser du hva en figur føler?
45 # Du tegner en som **sitter** på en stol. Hva må du passe på? # Lårene peker framover, så figuren blir lavere # Hodet må tegnes mindre enn når personen står|Beina må tegnes lengre enn når personen står|Antall hodelengder er det samme som når personen står # Delene er like lange, men de ligger i en annen retning. # Hvilken retning har lårene nå?
45 # Du ser et ansikt **litt ovenfra**. Hva skjer med øyelinjen på tegningen? # Den havner lavere, og panna får mer plass # Den havner høyere, og panna blir borte|Den er alltid nøyaktig midt på|Den forsvinner helt # «Øynene i midten» gjelder når ansiktet er i høyde med deg og ser rett fram. # Hva ser du mest av når noen bøyer hodet?
5 # Noen sier: «Regelen sier 7,5 hoder, så personen foran meg er tegnet feil.» Hva er det beste svaret? # Tegn det du ser, og bruk regelen til å sjekke # Regelen har alltid rett, så du må endre personen på tegningen|Regler er ubrukelige i tegning|Bare voksne kan bruke regelen # Regelen er et gjennomsnitt. Den er god til å oppdage at noe er skjevt, men øynene bestemmer. # Hva er regelen laget av?
5 # Hvilken rekkefølge gir best proporsjoner? # Hele figuren lett først, så detaljer # Øynene helt ferdige, så resten|Klærne først, så kroppen inni|Føttene ferdige, så oppover # Begynner du med detaljene, får du ofte ikke plass til resten. # Når er det lettest å flytte noe?
`);
const krP = lesP(`
12 # Øynene er omtrent midt på hodet. # Øynene er helt øverst på hodet.
12 # En baby har stort hode i forhold til kroppen. # En voksen har større hode i forhold til kroppen enn en baby.
12 # En hodelengde er fra toppen av hodet til haken. # En hodelengde er fra haken til skuldrene.
123 # Det er omtrent én øyebredde mellom øynene. # Det er omtrent tre øyebredder mellom øynene.
234 # Armspennet er omtrent like langt som høyden. # Armspennet er omtrent dobbelt så langt som høyden.
234 # Armen skal være strak når du måler med blyanten. # Armen skal være bøyd når du måler med blyanten.
234 # Munnen ligger nærmere nesa enn haken. # Munnen ligger nærmere haken enn nesa.
345 # Beina er omtrent halvparten av høyden på en voksen. # Beina er omtrent en firedel av høyden på en voksen.
345 # Målene er gjennomsnitt. # Målene er helt like for alle.
45 # En tegner kan endre proporsjonene med vilje. # En tegner må alltid følge de samme proporsjonene.
`);
const krRek = rekkene(`
123 # Du skal tegne et ansikt forfra. Hva er rekkefølgen? # Tegn en lett oval|Merk av midten til øynene|Merk av nesa midt mellom øynene og haken|Merk av munnen # Del opp hodet før du tegner detaljer. # Oval → øyne → nese → munn. Etterpå tegner du detaljene.
234 # Sorter etter hvor mange hodelengder de er i gjennomsnitt, fra **færrest** til **flest**. # Baby|6 år|15 år|Voksen # Jo yngre, desto større hode i forhold til kroppen. # Baby 4, 6 år 6, 15 år 7 og voksen 7,5 hodelengder.
345 # Slik måler du med blyant. Hva er rekkefølgen? # Hold blyanten i strak arm, og lukk ett øye|La tuppen treffe toppen av hodet|Flytt tommelen til haken|Tell hvor mange ganger målet får plass i kroppen # Du trenger et mål før du kan telle. # Hodet er målet. Hold armen like strak hele tiden.
`);
const krLag = tegnsel([
  { g: "123", sp: "Tegn et **ansikt** forfra. Merk av øyelinjen, neselinjen og munnlinjen lett før du tegner detaljene.", o: { format: "staaende" }, sjekk: ["Øynene er midt på hodet", "Det er plass til ett øye mellom øynene", "Nesa er midt mellom øynene og haken"], hint: "Del ovalen i to med en lett strek. Der skal øynene være.", los: { t: "Sammenlign linjene. Ansiktet trenger ikke å ligne.", f: F.ansiktmaal({}) } },
  { g: "2345", sp: "Tegn en **voksen som står**. Tegn hodet først, og merk av 7,5 hodelengder nedover.", o: { format: "staaende" }, sjekk: ["Figuren er mellom 7 og 8 hoder høy", "Beina er omtrent halvparten", "Hendene rekker ned til midt på låret"], hint: "Lag hodet lite, så du får plass til hele kroppen.", los: { t: "Tell hodelengdene på din egen tegning.", f: F.kroppmaal({ alder: "voksen" }) } }
]);
femte({
  id: "kh5-kropp", kap: "Tegne, farge og fotografere", navn: "Kropp og ansikt i riktige mål", ikon: "🧍", om: "Mål med hodet, og finn ut hvor øynene skal være.",
  forklar: () => [
    { t: "**Proporsjoner** er hvor store delene er i forhold til hverandre. Tegnere måler ofte med **hodelengder**: fra toppen av hodet til haken.", f: F.kroppmaal({ alder: "voksen" }) },
    { t: "En baby er rundt 4 hoder høy, et barn på 6 år rundt 6 og en voksen rundt 7,5. Tallene er **gjennomsnitt**. Folk er ulike.", f: F.kroppmaal({ alder: ["baby", "seks", "voksen"] }) },
    { t: "Her er babyen og den voksne tegnet like høye. Da ser du hvor mye større hodet til babyen er i forhold til kroppen.", f: F.kroppmaal({ alder: ["baby", "voksen"], lik: true }) },
    { t: "I ansiktet er øynene omtrent **midt på**. Nesa er midt mellom øynene og haken, og munnen en tredel ned fra nesa.", f: F.ansiktmaal({}) },
    { t: "Slik måler du det du ser: Strak arm, ett øye lukket. La tuppen av blyanten treffe issen, og flytt tommelen til haken. Så teller du hvor mange ganger det målet går i kroppen." },
    { t: "Vanlige feil: øynene for høyt, hendene for små og beina for korte. Tegn hele figuren **lett** først, og sett på detaljer til slutt." },
    { t: "**Tegn selv:** Be en medelev stå stille i fem minutter. Tegn hele personen, bytt, og tegn en gang til. Bruk blyant og A4-ark. Du har lyktes når føttene får plass på arket og antall hoder på tegningen er det samme som du målte med blyanten.", f: F.kroppmaal({ alder: "ti" }) }
  ],
  oppgave: blanding(["dtqpVTL", "dgVqrpRTL", "sjRqqLpTr", "gqqjRRrmLp", "qqRRLrpm"], { d: krDel.t, t: krDel.s, g: krDel.g, s: krDel.s, j: krDel.j, m: krDel.m, V: krHvem, T: krTell, R: krRegn, q: spm(krQ), p: sanne(krP, "Se for deg et ansikt eller en kropp foran deg."), r: krRek, L: krLag }),
  rask: raskAv(`
Voksen, i hodelengder # 7,5
15 år, i hodelengder # 7
6 år, i hodelengder # 6
Baby, i hodelengder # 4
Midt på hodet # øynene
Midt mellom øyne og hake # nesa
En tredel ned fra nesa # munnen
Mellom øynene # én øyebredde
Fra issen til haken # én hodelengde
Like langt som høyden # armspennet
`)
});
}
