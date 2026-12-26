{
/* ---------- Hjelpere (de samme står i alle musikk-8-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle)
   Lyd:       grad # spørsmål # stykker (navn i LYD, skilt av |) # svar # feil|feil # hortekst # forklaring */
const R = s => s.trim().split("\n").map(l => l.split(" # ").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?]»?$/.test(s) ? s : s + ".", sit = s => s.includes("«") ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const aattende = o => ferdighet({ fag: "musikk", trinn: 8, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `**Stemmer ikke:** ${pkt(x.nei)} Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [x.t, br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => x.t.replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(x.t)}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(x.t), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => x.t), feil: nei.map(x => x.t), hint, losning: `Riktig: ${ja.map(x => sit(x.t)).join(", ")}.\n` + nei.map(x => `${sit(x.t)} hører til **${kurver[x.k]}**. ${x.h}`).join("\n") }; }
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
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?" } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `**${stor1(x.navn)}:** ${pkt(x.f)}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(x.f)}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(stor1(x.f))}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `**${stor1(x.navn)}:** ${pkt(x.f)}` }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(x.f)}`).join("\n") }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge:\n${D(l).map((x, i) => `${i + 1}. ${pkt(x)}`).join("\n")}` }; }; };
// Lytteoppgaver fra en liste. LYD har stykkene. Flere stykker blir knappene A, B, C, og svarene er da bokstaver når feltet med feil svar er tomt
const LYD = {}, lyden = k => { const [navn, ...a] = k.split(":"); if (!LYD[navn]) throw new Error("Ukjent lyd: " + k); return typeof LYD[navn] === "function" ? LYD[navn](...a) : LYD[navn]; };
const lytt = (tekst, hint = "Hør flere ganger. Lytt etter én ting om gangen.") => { const L = R(tekst); return (n, r) => { const [, sp, s, svar, feil, ht, los] = r.av(L.filter(x => x[0].includes(n))), k = D(s), bok = "ABCD".slice(0, k.length).split(""); return { type: "valg", sp, hor: k.length > 1 ? k.map(lyden) : lyden(k[0]), hortekst: ht, ...(feil ? { svar, feil: r.trekk(D(feil), 3) } : { valg: bok, svar }), hint, losning: los }; }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
/* ---------- Musikkhjelpere ---------- */
const nn = t => F.mus.norsk(t), okt = t => +/(-?\d)$/.exec(t)[1];
const TN = t => (okt(t) > 4 ? "høy " : okt(t) < 4 ? "lav " : "") + nn(t);                                    // «høy C» som elevene sier det
const toner = s => (Array.isArray(s) ? s : s.split(/\s+/)).filter(x => /^[A-H][#b]?\d/.test(x)).map(x => x.split(/[:'>~^]/)[0].split("+").map(TN).join(" og ")).join(", ");
const opp1 = t => t.slice(0, -1) + (okt(t) + 1), ned1 = t => t.slice(0, -1) + (okt(t) - 1);   // én oktav opp eller ned
const akk = (l, d = 1) => l.join("+") + ":" + d;
const TREKL = { C: ["C4", "E4", "G4"], Dm: ["D4", "F4", "A4"], Em: ["E4", "G4", "H4"], F: ["F4", "A4", "C5"], G: ["G4", "H4", "D5"], Am: ["A4", "C5", "E5"], D: ["D4", "F#4", "A4"], A: ["A4", "C#5", "E5"], E: ["E4", "G#4", "H4"], Gm: ["G4", "Bb4", "D5"], Cm: ["C4", "Eb4", "G4"], Fm: ["F4", "Ab4", "C5"], Hm: ["H4", "D5", "F#5"], Bb: ["Bb4", "D5", "F5"] };
const LAV = { C: "C3", Dm: "D3", Em: "E3", F: "F3", G: "G2", Am: "A2", D: "D3", A: "A2", E: "E3", Gm: "G2", C7: "C3", F7: "F3", G7: "G2" };
const bred = f => `<div class="ftabb" style="width:100%">${f}</div>`;   // valg med noter får hele bredden på mobilen
const LYD12 = ["Lyd 1", "Lyd 2"];   // navn på to lydvalg når «A» og «B» kunne vært tonenavn
/* Skalaer og melodier skrevet som trinn: mel("1 2 3 5:2 | r:1 8:1", "D") gir toner med riktige fortegn. 8 er grunntonen en oktav over, og 0 er trinnet rett under grunntonen */
const TART = { C: "C D E F G A H", G: "G A H C D E F#", D: "D E F# G A H C#", A: "A H C# D E F# G#", F: "F G A Bb C D E", Bb: "Bb C D Eb F G A", Am: "A H C D E F G", Em: "E F# G A H C D", Dm: "D E F G A Bb C", Hm: "H C# D E F# G A", Gm: "G A Bb C D Eb F", Cm: "C D Eb F G Ab Bb" };
const REKKE7 = "CDEFGAH", TOKT = { C: 4, D: 4, E: 4, F: 4, G: 4, A: 4, Bb: 3, Am: 4, Em: 4, Dm: 4, Hm: 3, Gm: 4, Cm: 4 };
const R7 = t => REKKE7.indexOf(t[0] === "B" ? "H" : t[0]);
const gt = (k, g, o = 0) => { const l = TART[k].split(" "), i = ((g - 1) % 7 + 7) % 7, rund = Math.floor((g - 1) / 7); return l[i] + (TOKT[k] + o + rund + (R7(l[i]) < R7(l[0]) ? 1 : 0)); };
const mel = (s, k, o = 0) => s.split(/\s+/).map(x => { const m = /^(-?\d+)(.*)$/.exec(x); return m ? gt(k, +m[1], o) + m[2] : x; }).join(" ");
const tNavn = k => (k.endsWith("m") ? nn(k.slice(0, -1) + "4") + "-moll" : nn(k + "4") + "-dur"), besif = k => k.replace("Bb", "B");   // tonearten med ord, og akkordnavnet slik det skrives på norsk
/* Akkorder til komp: tett midtleie, og en basstone under */
const MIDT = { C: ["G3", "C4", "E4"], G: ["G3", "H3", "D4"], Am: ["A3", "C4", "E4"], F: ["A3", "C4", "F4"], Dm: ["A3", "D4", "F4"], Em: ["G3", "H3", "E4"], D: ["A3", "D4", "F#4"], A: ["A3", "C#4", "E4"], E: ["G#3", "H3", "E4"], H: ["F#3", "H3", "D#4"], Hm: ["F#3", "H3", "D4"], Bb: ["Bb3", "D4", "F4"], Gm: ["G3", "Bb3", "D4"], Cm: ["G3", "C4", "Eb4"], Fm: ["Ab3", "C4", "F4"], C7: ["Bb3", "C4", "E4"], F7: ["A3", "C4", "Eb4"], G7: ["H3", "D4", "F4"], E7: ["G#3", "D4", "E4"], A7: ["A3", "C#4", "G4"], D7: ["A3", "C4", "F#4"], H7: ["A3", "D#4", "F#4"], "F#m": ["A3", "C#4", "F#4"], Eb: ["G3", "Bb3", "Eb4"] };
const BASS = { C: "C3", G: "G2", Am: "A2", F: "F2", Dm: "D3", Em: "E2", D: "D3", A: "A2", E: "E2", H: "H2", Hm: "H2", Bb: "Bb2", Gm: "G2", Cm: "C3", Fm: "F2", C7: "C3", F7: "F2", G7: "G2", E7: "E2", A7: "A2", D7: "D3", H7: "H2", "F#m": "F#2", Eb: "Eb3" };
const rad = (t, n) => t.repeat(n), TROM = { rock: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.....x.x......." }, rolig: { hihat: "x...x...x...x...", kantslag: "....x.......x...", basstromme: "x.......x......." } };
// band(["C", "G", "Am", "F"]): bass, akkorder og trommer, én takt på hver akkord. stil: rock, rolig eller null (uten trommer)
const band = (l, { bpm = 100, stil = "rolig", i = "piano", m = null, mi = "klarinett", s = .55, slag = 4 } = {}) => ({ bpm, spor: [...(m ? [{ n: m, i: mi }] : []), { n: l.map(a => (stil === "rock" ? rad(akk(MIDT[a], .5) + " ", slag * 2).trim() : akk(MIDT[a], slag))).join(" "), i, s }, { n: l.map(a => (stil === "rock" ? rad(BASS[a] + ":.5 ", slag * 2).trim() : `${BASS[a]}:${slag / 2} ${BASS[a]}:${slag / 2}`)).join(" "), i: "elbass", s: .9 }], ...(stil ? { tr: Object.fromEntries(Object.entries(TROM[stil]).map(([k, t]) => [k, rad(t.slice(0, slag * 4), l.length)])) } : {}) });
// Egen tekst som eleven vurderer selv: linjer med grad # oppgave # ting å se etter|… # eksempel # færrest ord # hint
const egen = tekst => { const L = R(tekst); return (n, r) => { const [, sp, sj, eks, min, hint] = r.av(L.filter(x => x[0].includes(n))); return { type: "fri", sp, sjekk: D(sj), eksempel: eks, min: +min, hint: hint || "Skriv kort og konkret." }; }; };


/* ---------- Fra blues til rock ---------- */
const TOLV = ["C", "C", "C", "C", "F", "F", "C", "C", "G", "F", "C", "C"], hevt = (t, n) => F.mus.tone(F.mus.midi(t) + n), medB = t => t.replace(/([CDFGA])#/, (_, x) => ({ C: "Db", D: "Eb", F: "Gb", G: "Ab", A: "Bb" })[x]);
const TOLVK = { C: 0, G: -5, A: -3, D: 2 };   // tonearten som halvtoner fra C
const GRUNN8 = { C: 0, F: 5, G: 7 };
// De tolv taktene: stil "blues" (rolig, lang-kort), "boogie" (raskere, gående bass) eller "rock" (rette åttedeler og tydelig 2 og 4). fra og til er takter
const tolv = (k, stil, { fra = 1, til = 12, bpm, bak = true, rekke = TOLV } = {}) => { const l = rekke.slice(fra - 1, til), n = l.length, h = TOLVK[k], g = a => { let m = 48 + GRUNN8[a] + h; while (m > 50) m -= 12; while (m < 40) m += 12; return F.mus.tone(m); }, S8 = (a, tr, sl) => tr.map(x => `${hevt(g(a), x)}:${sl}`).join(" ");
  const git = a => stil === "rock" ? [7, 7, 9, 9, 7, 7, 9, 9].map(x => `${hevt(g(a), 12)}+${hevt(g(a), 12 + x)}:.5`).join(" ") : `r ${[4, 10].map(x => hevt(g(a), 12 + x)).join("+")}:1 r ${[4, 10].map(x => hevt(g(a), 12 + x)).join("+")}:1`;
  const bass = a => stil === "blues" ? S8(a, [0, 0, 7, 7], 1) : stil === "boogie" ? S8(a, [0, 4, 7, 9, 10, 9, 7, 4], .5) : S8(a, [0, 0, 7, 7, 9, 9, 7, 7], .5);
  const tr = stil === "rock" ? { hihat: "x.x.x.x.x.x.x.x.", basstromme: "x.......x.x.....", ...(bak ? { skarptromme: "....X.......X..." } : {}) } : stil === "boogie" ? { ride: "x.x.x.x.x.x.x.x.", basstromme: "x...x...x...x...", ...(bak ? { skarptromme: "....x.......x..." } : {}) } : { hihat: "x.x.x.x.x.x.x.x.", basstromme: "x.......x.......", ...(bak ? { kantslag: "....x.......x..." } : {}) };
  return { bpm: bpm || { blues: 76, boogie: 132, rock: 164 }[stil], ...(stil === "rock" ? {} : { sving: .66 }), spor: [{ n: l.map(git).join(" "), i: stil === "rock" ? "vrenggitar" : stil === "boogie" ? "piano" : "gitar", s: stil === "rock" ? .4 : .6 }, { n: l.map(bass).join(" "), i: stil === "blues" ? "kontrabass" : stil === "boogie" ? "kontrabass" : "elbass", s: .95 }], tr: Object.fromEntries(Object.entries(tr).map(([t, x]) => [t, rad(x, n)])) }; };
const TOLVNAVN = { C: { C: "C", F: "F", G: "G" }, G: { C: "G", F: "C", G: "D" }, A: { C: "A", F: "D", G: "E" }, D: { C: "D", F: "G", G: "A" } };
// Tabell med de tolv taktene. merk er takten som får farge, skjul er takter som vises med spørsmålstegn
const tolvkart = (k, { skjul = [] } = {}) => F.tabell([["Takt", "1.", "2.", "3.", "4."], ...[0, 1, 2].map(r => [`${r * 4 + 1}–${r * 4 + 4}`, ...[0, 1, 2, 3].map(j => skjul.includes(r * 4 + j + 1) ? "**?**" : TOLVNAVN[k][TOLV[r * 4 + j]])])]);
const blQ = lesQ(`
12 # Hvor vokste **bluesen** fram? # Sør i USA # I London|På Island|I Wien # Den kom fra arbeidssanger og spirituals blant svarte amerikanere, rundt 1900. # Hvor lå de store bomullsåkrene?
12 # Hvor mange takter har den vanligste bluesformen? # 12 # 4|7|20 # Tre linjer på fire takter blir tolv. # Tre linjer, og fire takter på hver.
12 # Hva heter det når skarptromma slår tydelig på 2 og 4? # Backbeat # Refreng|Oktav|Kanon # Backbeaten fikk folk til å danse, og er med i nesten all rock og pop. # Slagene ligger ikke foran, men …
12 # Hvilket instrument ble et symbol på rock ’n’ roll? # Elgitaren # Cembaloen|Fløyta|Orgelet # Den ble sterk nok til å stå fremst på scenen. # Hva spilte Chuck Berry?
12 # Hva er en **blåtone**? # En tone som er senket litt # En tone i en trist farge|Den høyeste tonen i låta|En tone spilt med sordin # Tersen, kvinten eller septimen ligger litt under den vanlige durtonen. # Er den litt over eller litt under?
123 # Hvem var **Sister Rosetta Tharpe**? # En gospelstjerne med elgitar # En engelsk trommeslager|En operasanger fra Wien|En dommer i kappleik # Hun spilte kraftig elgitar i gospel lenge før rock ’n’ roll hadde fått navn. # Gospel er kirkemusikk. Hva hadde hun rundt halsen på scenen?
123 # Hvem sang **«Hound Dog»** først på plate? # Big Mama Thornton # Elvis Presley|The Beatles|Bob Marley # Plata hennes kom i 1953. Elvis ga ut sin versjon i 1956, og fikk mye mer oppmerksomhet. # Det var ikke han som ble mest kjent for den.
234 # Hvorfor byttet bluesmusikere i Chicago til **elgitar**? # De måtte høres i støyende klubber # Kassegitaren var blitt forbudt|Elgitarer var gratis i byen|De sluttet å synge # En kassegitar drukner når folk prater, danser og drikker. Med forsterker kunne gitaren ta plass. # Tenk på en full klubb med dansende folk.
234 # Hva var **den store migrasjonen** i USA? # Svarte flyttet fra sør til byene i nord og vest # Musikere reiste på turné til Europa|Bønder flyttet fra byene til sør|Fansen reiste til festivaler # Omtrent seks millioner flyttet fra 1910-tallet til 1970-tallet. De ville bort fra vold og raselover og fram til bedre arbeid. # Hvorfor ville folk bort, og hva fantes i byene?
234 # I 1943 flyttet **Muddy Waters** fra Mississippi til en by i nord og var med på å gjøre bluesen elektrisk. Hvilken by? # Chicago # New Orleans|Paris|Kingston # Chicago fikk sin egen blues, med elgitar, munnspill, bass, piano og trommer. # Den ligger ved Lake Michigan.
234 # Før 1949 kalte bransjebladet Billboard lista over svart musikk for «Race Records». Hva ble det nye navnet? # Rhythm and blues # Rock ’n’ roll|Heavy metal|Swing # Det gamle navnet delte musikken etter hudfarge. Det nye sa noe om hvordan den låt. # Forkortelsen er R&B.
234 # Hvorfor fikk hvite artister ofte mer spilletid med låter som svarte hadde laget? # Raseskillet styrte radio, scener og salg # De sang mer riktig|De hadde skrevet låtene selv|Svarte artister ville ikke selge plater # Mange radiostasjoner og scener var bare for hvite. Det handlet om makt, ikke om hvem som var best. # Hvem bestemte hva som ble spilt på radio?
345 # Hva har en typisk tidlig rockelåt til felles med en blues? # De tolv taktene med tre akkorder # Det langsomme tempoet|Teksten om samme mandag|At det aldri er trommer # Skjelettet er det samme. Farten, trommene og åttedelene er forandret. # Tell takter i begge to.
345 # Hvorfor sier vi at rock ’n’ roll «vokste fram», og ikke at noen «fant den opp»? # Mange blandet stiler over flere tiår # Ingen vet hvor det skjedde|Den kom fra ett enkelt band|Oppfinneren holdt det hemmelig # Blues, gospel, R&B og country møttes. Derfor finnes det mange kandidater til «den første rockelåta». # Hvor mange stiler kan du høre i rocken?
345 # The Rolling Stones tok navnet sitt fra en låt av Muddy Waters. Hva forteller det? # Britisk ungdom lyttet til amerikansk blues # Muddy Waters var engelsk|Bandet spilte bare gospel|Bluesen kom fra London # Unge briter kjøpte bluesplater, lærte seg låtene og tok dem med tilbake til USA på 1960-tallet. # Hvem lyttet til hvem?
345 # Da jukeboksen og de billige platene kom, kunne ungdom velge låter selv. Hvorfor betydde det noe? # De unge ble et eget publikum # Foreldrene mistet musikksmaken|Bandene sluttet med konserter|Platene ble kortere enn før # Når ungdom har egne penger og velger selv, lager bransjen musikk for dem. # Hvem valgte musikken i stua før?
345 # Hvilket av disse er en **teknologisk** årsak til at rocken låt som den gjorde? # Forsterkeren # Raseskillet|Ungdom med egne penger|Flyttingen til byene # Alle de fire er årsaker, men bare forsterkeren er teknologi. De andre handler om samfunnet. # Hvilken av dem kan du koble til en stikkontakt?
45 # Noen sier: «Elvis stjal rocken.» Andre sier: «Elvis fant opp rocken.» Hva er mest dekkende? # Han gjorde den kjent, men bygde på andre # Han hadde ingen ting med den å gjøre|Han laget den helt alene|Han var den første som brukte trommer # Han kunne mye om gospel, blues og country, men fikk scener og penger som mange svarte artister ble nektet. Begge påstandene er for enkle. # Hva kan han få ære for, og hva kan han ikke få ære for?
45 # Hvorfor er bluesen et godt eksempel på at **samfunn påvirker musikk**? # Undertrykking, flytting og ny teknikk formet lyden # Den er lik i alle land|Den ble bestemt av et rikt orkester|Den har alltid tolv strofer # Ta bort flyttingen eller strømmen, så ville Chicago-bluesen ikke lått slik. # Finn tre ting utenfor musikken som forandret den.
45 # I 1977 sendte NASA musikk fra jorda ut i rommet med Voyager. En rockelåt var med. Hvilken? # «Johnny B. Goode» # «Hound Dog»|«Blowin’ in the Wind»|«Rapper’s Delight» # Chuck Berrys låt ligger på gullplata sammen med blant annet Bach og en blues av Blind Willie Johnson. # Den er skrevet av Chuck Berry.
45 # En eier av et plateselskap i 1955 sier: «Jeg vil ha den samme låta, men med en hvit sanger.» Hva kan vi lære av det? # Hvem som tjente, hang sammen med hudfarge # Låter var gratis å bruke den gangen|Hvite sangere hadde ikke egne låter|Publikum hørte ikke forskjell # Setningen er tenkt, men slike innspillinger var vanlige. Derfor spør historikere både hvem som laget musikken, og hvem som fikk pengene. # Hvem får jobben, og hvem mister den?`);
const blP = lesP(`
12 # Bluesen har røtter i sangene til slavebundne afrikanere og etterkommerne deres. # Bluesen ble laget ved et hoff i Europa.
12 # En vanlig bluestekst gjentar den første linja. # I en vanlig bluestekst er alle linjene forskjellige.
12 # Rock ’n’ roll ble populært på 1950-tallet. # Rock ’n’ roll ble populært på 1800-tallet.
123 # Big Mama Thornton spilte inn «Hound Dog» før Elvis. # Elvis spilte inn «Hound Dog» først av alle.
123 # Sister Rosetta Tharpe spilte elgitar i gospelmusikk. # Gospel ble bare sunget uten instrumenter.
234 # Omtrent seks millioner svarte amerikanere flyttet fra sørstatene. # Omtrent seks tusen svarte amerikanere flyttet fra sørstatene.
234 # Chicago-bluesen brukte elgitar, bass og trommer. # Chicago-bluesen ble spilt på fele og hardingfele.
234 # Navnet «rhythm and blues» erstattet «Race Records» i 1949. # Navnet «rhythm and blues» ble tatt i bruk først i 1999.
234 # Chuck Berry skrev låter om skole, biler og dans. # Chuck Berry skrev bare låter for kirken.
345 # Mange tidlige rockelåter følger de samme tolv taktene som blues. # Rockelåter har aldri de samme akkordene som blues.
345 # Raseskillet gjorde at mange svarte artister tjente mindre enn de skulle. # Alle artister fikk like mye spilletid på 1950-tallet.
345 # Britiske band på 1960-tallet lærte av amerikansk blues. # Britiske band på 1960-tallet hadde aldri hørt blues.
45 # Det finnes flere kandidater til tittelen «den første rockelåta». # Alle er enige om hvilken låt som var den første rockelåta.
45 # Ny teknologi og nye byer var med på å forandre bluesen. # Bluesen var helt lik fra 1900 til 1960.`);
const blK = kurvene(["Teknologi", "Flytting", "Raseskille", "Ungdom som publikum"], `
0 # Gitaren fikk strøm og forsterker # Da kunne gitaren høres over trommer og prat. # 12345
0 # Platene gjorde at folk kunne lære låter langveisfra # Et opptak kan reise uten musikeren. # 12345
0 # Sangeren kunne synge lavt i en mikrofon og likevel høres # Da trengte ingen å rope for å fylle salen. # 2345
0 # Radiobølgene med R&B nådde alle nabolag # Radiobølger stopper ikke ved gjerdet mellom to nabolag. # 2345
1 # Bluesfolk fra Mississippi møttes i Chicago # Mange kom fra de samme bygdene og tok med seg sangene. # 12345
1 # Sangene fra bomullsåkrene kom til fabrikkbyene # Folk tok musikken med seg på toget nordover. # 12345
1 # Millioner dro fra sørstatene for å få arbeid # Det kalles den store migrasjonen. # 12345
1 # Bluesen fra landet ble byens blues # Et nytt sted ga en ny lyd. # 345
2 # Svarte og hvite måtte sitte hver for seg på konsert # Slike lover og regler fantes flere steder i USA til 1960-årene. # 12345
2 # Platene ble solgt på egne lister etter hudfarge # Lista het «Race Records» fram til 1949. # 12345
2 # Et selskap ga låta til en hvit sanger for å få den på radio # Mange stasjoner spilte ikke svarte artister. # 2345
2 # Musikerne spilte på hoteller der de selv ikke fikk bo # Kjente artister opplevde dette på turné. # 345
3 # Tenåringer hadde ukepenger og kjøpte singler # Bransjen oppdaget en ny gruppe kjøpere. # 12345
3 # Låtene handlet om skole, biler og dans # Tekstene var skrevet til dem som var unge. # 12345
3 # Foreldre klaget, og salget økte # Musikken ble noe som var bare deres. # 2345
3 # Jukeboksen på kafeen var møteplassen etter skolen # Der valgte de unge låtene selv. # 12345`, { sp: "Hva slags årsak er det? Sorter i riktig kurv.", en: t => `Hva slags årsak til at blues ble rock, er dette?\n\n«${t}.»`, alle: k => `Hvilke av disse handler om **${k.toLowerCase()}**?`, hint: "Spør: Handler det om utstyr, om å reise, om urettferdige regler eller om de unge?" });
const blB = begreper(`
blåtone # tone som er senket litt, så den klager
backbeat # tydelig slag på 2 og 4
riff # kort mønster som gjentas
shuffle # åttedeler som er lang–kort, lang–kort
gospel # kristen musikk med rop og svar mellom solist og kor
R&B # rask blues til å danse til, fra 1940-tallet
AAB # tekstform der første linje synges to ganger
forsterker # gjør et svakt signal sterkt nok til en sal
boogie # basslinje som går opp og ned i åttedeler # 2345
raseskille # regler som skilte folk etter hudfarge # 2345
migrasjon # at mange flytter fra ett sted til et annet # 2345
cover # ny innspilling av en låt andre har gitt ut # 2345
turnaround # vending i de siste taktene som fører tilbake til start # 345
spirituals # religiøse sanger laget av slavebundne i USA # 2345`);
const blT = delene("rocknroll", `
gitar # elgitaren # fikk strøm og flyttet fram på scenen
bass # kontrabassen # har strenger som klaskes mot gripebrettet
jukeboks # jukeboksen # spiller den låta du velger når du legger på en mynt
tromme # trommene # holder backbeaten på 2 og 4
dans # danserne # er det nye publikummet, med egen mote og egne penger`, { om: "et rockeband på 1950-tallet", hint: "Se på hvem som spiller, og hva som står i rommet." });
const blR = rekkene(`
123 # Sett i rekkefølge, fra eldst til yngst. # arbeidssanger på åkrene|blues|rock ’n’ roll|punk # Hvilken trengte ikke strøm? # Arbeidssangene kom først. Bluesen vokste fram rundt 1900, rocken på 1950-tallet og punken rundt 1976.
234 # Sett i rekkefølge, fra eldst til yngst. # W.C. Handy trykker blues som noter (1912)|Muddy Waters flytter til Chicago|Elvis gir ut «Hound Dog»|The Rolling Stones blir dannet # Muddy Waters flyttet under andre verdenskrig. # 1912, 1943, 1956 og 1962. Hver av dem bygger på den forrige.
234 # Hva skjedde med «Hound Dog»? Sett i rekkefølge. # To unge låtskrivere lager låta|Big Mama Thornton spiller den inn|Elvis hører låta og lager sin versjon|Elvis synger den på fjernsyn # Hvem må ha laget noe før noen kan spille det inn? # Leiber og Stoller skrev låta til Thornton. Plata hennes kom i 1953, og Elvis ga ut sin i 1956.
345 # Slik ble bluesen fra landet til byens blues. Sett i rekkefølge. # Familien flytter fra sør til Chicago|Musikeren får jobb på en støyende klubb|Kassegitaren drukner i bråket|Han kobler gitaren til en forsterker|Resten av bandet må også spille sterkere # Hver ting er grunnen til den neste. # Flyttingen ga nye spillesteder, og de ga behov for ny lyd.
345 # Musikken reiser over havet. Sett i rekkefølge. # Bluesmusikere spiller inn plater i USA|Platene kommer med skip til England|Britisk ungdom lærer låtene fra platene|De danner egne band|Bandene drar på turné i USA # Begynn der musikken ble laget. # Slik kom bluesen tilbake til USA, i ny drakt og ofte til et nytt publikum.`);
const blE = egen(`
4 # Forklar en venn hvordan en blues kan bli til rock uten at akkordene endres. Bruk minst tre fagord. # Jeg har brukt tre fagord riktig|Jeg sier hva som er likt|Jeg sier hva som er forandret # Behold de tolv taktene og de tre akkordene. Skru opp tempoet, og spill åttedelene rett i stedet for som shuffle. Legg en kraftig backbeat på 2 og 4, og la elgitaren spille et riff i stedet for lange akkorder. Da har du rock. # 40 # Tempo, åttedeler, trommer og gitar er fire ting du kan skru på.
5 # «Uten den store migrasjonen hadde vi ikke fått rocken slik vi kjenner den.» Er du enig? Begrunn med minst to eksempler. # Jeg sier tydelig hva jeg mener|Jeg har to eksempler fra historien|Jeg nevner noe som kan tale imot # Jeg er ganske enig. Da folk flyttet til Chicago, måtte musikerne spille høyere, og derfor tok de i bruk elgitar og trommer. Det er den lyden rocken bygger på. I byene fantes også plateselskap og radio. På den andre siden var gospel og country viktige, og de fantes i sør også. # 45 # Hva fantes i byen som ikke fantes på landet?
5 # Tenk deg at du lager en utstilling om «Hound Dog». Skriv teksten som skal stå ved siden av de to platene. # Jeg nevner Big Mama Thornton, Elvis og årstallene|Jeg forklarer hvorfor den ene ble mest kjent|Teksten er rettferdig mot begge # Her er to utgaver av samme låt. Big Mama Thorntons plate kom i 1953, og Elvis Presleys i 1956. Hun synger rolig og rått, han raskt og med band. Mange hvite radiostasjoner spilte ikke svarte artister. Derfor kjenner flest den andre, selv om hun var først. # 45 # Fortell hva som skjedde, uten å gjøre en av dem til skurk.`);
const BLSTIL = { "rolig blues": ["blues", "Åttedelene går lang–kort, lang–kort. Tempoet er rolig, bassen spiller ett slag om gangen, og trommene er svake."], "boogie": ["boogie", "Åttedelene går lang–kort. Bassen går opp og ned hele tiden i et raskt tempo, og pianoet slår på 2 og 4."], "rock ’n’ roll": ["rock", "Åttedelene er like lange, og tempoet er høyt. En vrengt gitar hamrer, og skarptromma smeller på 2 og 4."] };
aattende({
  id: "mu8-blues", navn: "Fra blues til rock", ikon: "🎸", kap: "Tradisjon og historie", om: "Samme tolv takter, ny lyd: hvordan flytting, strøm og ungdom gjorde blues til rock.",
  forklar: () => [
    { t: "Hør to korte utdrag. Akkordene er de samme, og det er like mange takter.\n\nHva er forandret?", f: F.lyder([tolv("A", "blues", { fra: 5, til: 8 }), tolv("A", "rock", { fra: 5, til: 8 })], { navn: LYD12 }) },
    { t: "Lyd 1 er **blues** og Lyd 2 er **rock ’n’ roll**. Begge bygger på de samme **tolv taktene**.\n\nTempoet er høyere i rocken, åttedelene er rette, og skarptromma slår hardt på 2 og 4: **backbeat**.", f: tolvkart("A") },
    { t: "Bluesen vokste fram blant svarte i sørstatene rundt 1900. Teksten gjentar første linje, og **blåtonene** ligger litt lavere enn vanlige durtoner.\n\nHør en liten blues fra Skolen.", f: F.bilde("blues") + F.hor(F.sangstykke("baklysblues", { takter: [1, 4] }), { t: "Hør starten" }) },
    { t: "Fra 1910-tallet til 1970-tallet flyttet omtrent **seks millioner** svarte fra sørstatene for å slippe vold og raselover og finne arbeid. Mange kom til Chicago.\n\nI støyende klubber druknet kassegitaren. Musikere som **Muddy Waters** koblet til en **forsterker**.", f: F.lyder([tolv("A", "blues", { til: 4 }), tolv("A", "boogie", { til: 4 })], { navn: ["På verandaen", "I byen"] }) },
    { t: "**Sister Rosetta Tharpe** spilte elgitar i gospel allerede rundt 1940. På 1950-tallet gjorde **Chuck Berry**, **Little Richard** og **Elvis Presley** musikken kjent for ungdom overalt. Nå hadde tenåringer egne penger, og bransjen lagde musikk til dem.", f: F.bilde("rocknroll", { navn: ["gitar", "tromme", "jukeboks"] }) },
    { t: "**Raseskillet** styrte hvem som fikk spilletid. Big Mama Thornton ga ut «Hound Dog» i 1953. Elvis ga ut sin versjon i 1956, og mange tror fortsatt at den var den første.\n\nSpør alltid: Hvem laget musikken, og hvem tjente på den?" },
    { t: "**Vanlig feil:** å si at én person fant opp rocken. Den ble til da blues, gospel, R&B og country møttes. På 1960-tallet lærte britisk ungdom bluesen fra plater, og The Rolling Stones tok navnet fra en låt av Muddy Waters." },
    { t: "Din tur: spill **boogien** i bassen. C–E–G–A og tilbake: A–G–E–C. Hold jevn fart.\n\nSpill så det samme fra F, og fra G. Da kan du hele bluesen.", f: F.klaver({ fra: "C3", til: "E4", merk: { C3: "1", E3: "2", G3: "3", A3: "4" }, navn: true, spill: true }) }
  ],
  rask: raskAv(`
Tone som er senket litt # blåtone
Slag på 2 og 4 # backbeat
Kort mønster som gjentas # riff
Takter i vanlig blues # tolv
Lang–kort, lang–kort # shuffle
Sang «Hound Dog» først # Thornton
Byen til Muddy Waters # Chicago
Gospelstjerne med gitar # Tharpe
Rask blues, 1940-tallet # R&B
Første linje to ganger # AAB
«Johnny B. Goode» # Chuck Berry
Ny utgave av andres låt # cover`),
  oppgave: blanding(["QPBTLSK", "QPBTLSRK", "QPKRLSAMF", "QPKRLSAMFE", "QPKRSAMFEE"], {
    Q: spm(blQ), P: sanne(blP, "Tenk på hva som kom først, og hvem som bestemte."), K: (n, r) => blK[r.av(["s", "v", "f"])](n, r), B: (n, r) => blB[r.av(["p", "o", "h"])](n, r), T: (n, r) => blT[r.av(["t", "g", "s", "m"])](n, r), R: blR, E: blE,
    // Hvilken stil?
    L: (n, r) => { const v = r.av(Object.keys(BLSTIL)), k = r.av(["C", "G", "A", "D"]), fra = r.av([1, 5, 9]); return { type: "valg", sp: "Alle tre stilene bygger på de samme tolv taktene. Hvilken hører du?", hor: tolv(k, BLSTIL[v][0], { fra, til: fra + 3 }), hortekst: BLSTIL[v][1], valg: Object.keys(BLSTIL).map(stor1), svar: stor1(v), hint: "Lytt etter tre ting: tempoet, bassen, og om åttedelene er like lange.", losning: `**${stor1(v)}.** ${BLSTIL[v][1]}` }; },
    // Spill grunntonene, boogien eller blåtonene
    S: (n, r) => { const k = r.av(n < 3 ? ["C", "G"] : ["C", "G", "A", "D"]), nv = TOLVNAVN[k], v = r.hel(0, n < 3 ? 1 : 3), g = t => { const m = F.mus.midi((k === "G" ? "G3" : k === "A" ? "A3" : k + "4")) + t; return F.mus.tone(v === 2 && m < 61 ? m + 12 : m); }, fra = "G3";
      if (v === 0) { const rl = r.hel(0, 2), l = TOLV.slice(rl * 4, rl * 4 + 4).map(a => nv[a]); return { type: "klaviatur", sp: `Spill grunntonen i hver takt på ${["første", "andre", "tredje"][rl]} linje av en blues i **${k}**:\n\n${l.join(" | ")}`, svar: l.map(x => x + (x === "G" || x === "A" ? 3 : 4)), fra, til: "F4", oktav: false, i: "piano", hint: "Grunntonen har samme navn som akkorden. Spill én tone for hver takt.", losning: `Grunntonene er ${og(l.map(x => nn(x + "4")))}.` }; }
      if (v === 1) { const a = r.av(["C", "F", "G"]), rot = nv[a] + (/[GA]/.test(nv[a]) ? 3 : 4), l = [0, 4, 7, 9].map(x => hevt(rot, x)); return { type: "klaviatur", sp: `Boogiefiguren er grunntone, ters, kvint og sekst i dur. På C er det C, E, G og A.\n\nSpill den på **${nv[a]}**-akkorden.`, svar: l, fra, til: "D5", oktav: false, i: "piano", hint: "Fra den ene tonen til den neste er det 4, så 3, så 2 halvtoner.", losning: `Boogien på ${nv[a]} er ${og(l.map(x => nn(x)))}. Avstandene er 4, 3 og 2 halvtoner.` }; }
      if (v === 2) { const d = r.av([["tersen", 4], ["septimen", 11], ["kvinten", 7]]), t = g(d[1]); return { type: "klaviatur", sp: `I en blues i **${k}** kan ${d[0]} (${nn(t)}) senkes med en halvtone og bli en blåtone.\n\nSpill først ${nn(t)}, og så blåtonen.`, svar: [t, medB(hevt(t, -1))], fra: "C4", til: "D5", oktav: false, i: "piano", hint: "En halvtone ned er nærmeste tangent til venstre, svart eller hvit.", losning: `Blåtonen er **${nn(medB(hevt(t, -1)))}**. Sangere og gitarister glir gjerne litt mellom de to.` }; }
      const l = [0, 3, 5, 6, 7, 10].map(x => medB(g(x))); return { type: "klaviatur", sp: `**Bluesskalaen** har seks toner. Avstandene er 3, 2, 1, 1 og 3 halvtoner.\n\nSpill bluesskalaen oppover fra **${k}**.`, svar: l, fra, til: "C5", oktav: false, i: "piano", hint: `Start på ${k}. Tell tre tangenter opp, med både svarte og hvite.`, losning: `Tonene er ${og(l.map(x => nn(x)))}. Skalaen passer til alle tre akkordene, så den er fin å improvisere med.` }; },
    // Akkordene i de tolv taktene
    A: (n, r) => { const k = r.av(["C", "G", "A", "D"]), nv = TOLVNAVN[k], t = r.av([2, 5, 6, 7, 9, 10, 11]), sv = nv[TOLV[t - 1]], ro = { C: "grunnakkorden (I)", F: "fjerde trinn (IV)", G: "femte trinn (V)" }; return { type: "valg", sp: `En blues går i **${k}**-dur. Hvilken akkord skal stå i **takt ${t}**?`, fig: tolvkart(k, { skjul: [t] }), valg: [nv.C, nv.F, nv.G], svar: sv, hint: "Linje 1 blir hjemme hele veien. Linje 2 begynner på fjerde trinn. Linje 3 begynner på femte.", losning: `Takt ${t} har **${sv}**, som er ${ro[TOLV[t - 1]]} i ${k}. Hele bluesen: I I I I | IV IV I I | V IV I I.` }; },
    // Trommene: legg på backbeaten
    M: (n, r) => { const v = r.hel(0, 2), hh = "x.x.x.x.x.x.x.x.".slice(0, 16), sp = ["Bandet mangler **backbeat**. Sett skarptromma på 2 og 4.", "Lag rockegrooven: skarptromme på 2 og 4, basstromme på 1 og 3.", "Gjør grooven tyngre: skarptromme på 2 og 4, basstromme på 1, 3 og rett etter 3 («3 og»)."][v], svar = { hihat: hh, skarptromme: "....x.......x...", basstromme: ["x.......x.......", "x.......x.......", "x.......x.x....."][v] }; return { type: "trommebrett", sp, svar, start: v === 0 ? { hihat: hh, basstromme: svar.basstromme } : { hihat: hh }, puls: 4, bpm: r.av([120, 132, 144]), hint: "Hvert slag er fire ruter. Slag 2 begynner i rute 5, og slag 4 i rute 13.", losning: "Tell **én, to, tre, fire** og klapp på to og fire. Det er der danserne vil ha smellet." }; },
    // To utdrag: hva er forandret?
    F: (n, r) => { const k = r.av(["C", "G", "A"]), v = r.hel(0, 3), nv = ["Skarptromma er borte", "Tempoet er satt opp", "Åttedelene er blitt rette", "Rekkefølgen på akkordene er ny"], a = tolv(k, "boogie", { til: 4, fra: 1, bpm: 120, rekke: ["C", "C", "F", "C"] }), b = [() => tolv(k, "boogie", { til: 4, bpm: 120, bak: false, rekke: ["C", "C", "F", "C"] }), () => tolv(k, "boogie", { til: 4, bpm: 168, rekke: ["C", "C", "F", "C"] }), () => ({ ...a, sving: undefined }), () => tolv(k, "boogie", { til: 4, bpm: 120, rekke: ["C", "F", "G", "C"] })][v](); return { type: "valg", sp: "Bandet prøver seg fram mot en ny lyd. Hva er forandret fra Lyd 1 til Lyd 2?", hor: [a, b], hornavn: LYD12, hortekst: `Lyd 1: 120 slag i minuttet, åttedelene går lang–kort, smell på 2 og 4, og akkordene er ${["C", "C", "F", "C"].map(x => TOLVNAVN[k][x]).join(" ")}. Lyd 2: ${["alt er likt, men det kommer ikke noe smell på 2 og 4.", "alt er likt, men det går 168 slag i minuttet.", "alt er likt, men hver åttedel varer like lenge.", `alt er likt, men akkordene er ${["C", "F", "G", "C"].map(x => TOLVNAVN[k][x]).join(" ")}.`][v]}`, svar: nv[v], feil: nv.filter(x => x !== nv[v]), hint: "Klapp på 2 og 4 mens du hører. Lytt så til bassen: gynger den, og bytter den tone på samme sted?", losning: `**${nv[v]}.** ${["Uten smellet på 2 og 4 blir det vanskeligere å danse til.", "Et høyere tempo var en av tingene som gjorde blues til dansemusikk.", "Fra shuffle til rette åttedeler: dette er et av de tydeligste skillene mellom blues og rock.", "Med nye akkorder er det ikke lenger den vanlige starten på en blues."][v]}` }; }
  })
});

/* ---------- Musikk og ungdomskultur 1950–1980 ---------- */
const pw = (t, d = .5) => { const m = F.mus.midi(t); return `${t}+${F.mus.tone(m + 7)}:${d}`; };
const UNG8 = {
  "Rock ’n’ roll": [() => tolv("A", "rock", { til: 4 }), "Elgitaren hamrer raske, rette åttedeler. Bassen går opp og ned, og skarptromma smeller på 2 og 4. Akkordene er de første fire taktene i en blues."],
  "Visesang": [() => ({ bpm: 92, spor: [{ n: "H4 D5 D5 C5:.5 H4:.5 | A4 C5 C5:2 | H4 D5 G4 A4:.5 H4:.5 | A4:3 r", i: "floyte", s: .9 }, { n: ["G3 D4 G4 D4 H4 D4 G4 D4", "A3 E4 A4 E4 C5 E4 A4 E4", "G3 D4 G4 D4 E3 H3 E4 H3", "D3 A3 D4 A3 F#4 A3 D4 A3"].map(l => l.split(" ").map(x => x + ":.5").join(" ")).join(" | "), i: "gitar", s: .8 }] }), "En kassegitar plukker én og én streng, og en rolig melodi ligger over. Det er ingen trommer og ingen strøm."],
  "Reggae": [() => ({ bpm: 74, sving: .58, spor: [{ n: rad("r:.5 A3+C4+E4:.5' ", 8) + rad("r:.5 G3+H3+D4:.5' ", 8), i: "elgitar", s: .5 }, { n: "A2:.5 r:.5 A2:.5 C3:.5 D3 E3:.5 r:.5 | A2:.5 r:.5 A2:.5 C3:.5 D3 E3:.5 r:.5 | G2:.5 r:.5 G2:.5 H2:.5 C3 D3:.5 r:.5 | G2:.5 r:.5 G2:.5 H2:.5 C3 D3:.5 r:.5", i: "elbass" }], tr: { hihat: rad("x.x.x.x.x.x.x.x.", 4), kantslag: rad("........X.......", 4), basstromme: rad("........X.......", 4) } }), "Tempoet er rolig. Gitaren hogger korte akkorder på «og»-ene, bassen har en tung melodi, og stortromma slår bare på 3."],
  "Disko": [() => ({ bpm: 118, spor: [{ n: "E5:1.5 D5:.5 C5 H4 | A4:3 r | F5:1.5 E5:.5 D5 C5 | H4:3 r", i: "strykere", s: .6 }, { n: ["A", "A", "D", "E"].map(b => rad(`${b}2:.5 ${b}3:.5 `, 4).replace(/E3/g, "E3")).join(" | "), i: "elbass", s: .9 }], tr: { basstromme: rad("X...X...X...X...", 4), skarptromme: rad("....X.......X...", 4), hihat: rad("x...x...x...x...", 4), hihataapen: rad("..x...x...x...x.", 4) } }), "Stortromma slår på alle fire slagene, og en åpen hi-hat svarer imellom. Bassen hopper i oktaver, og strykere spiller melodien."],
  "Punk": [() => ({ bpm: 184, spor: [{ n: ["A3", "A3", "D3", "E3"].map(t => rad(pw(t) + " ", 8).trim()).join(" | "), i: "vrenggitar", s: .55 }, { n: ["A2", "A2", "D2", "E2"].map(t => rad(t + ":.5 ", 8).trim()).join(" | "), i: "elbass", s: .9 }], tr: { crash: "x" + ".".repeat(63), hihataapen: rad("x.x.x.x.x.x.x.x.", 4), skarptromme: rad("....X.......X...", 4), basstromme: rad("x.....x.x.x.....", 4) } }), "Det går veldig fort. En vrengt gitar hamrer på tre akkorder uten pynt og uten solo, og hi-haten står åpen hele tiden."],
  "Heavy metal": [() => ({ bpm: 80, spor: [{ n: ["E3:.5", "E3:.5", "H3:1", "A3:.5", "G3:.5", "F#3:1", "E3:.5", "E3:.5", "H3:1", "C4:1", "H3:1"].map(x => { const [t, d] = x.split(":"); return pw(t, +d); }).join(" "), i: "vrenggitar", s: .6 }, { n: "E2:.5 E2:.5 H2:1 A2:.5 G2:.5 F#2:1 E2:.5 E2:.5 H2:1 C3:1 H2:1", i: "elbass" }], tr: { crash: "x...............x...............", ride: rad("....x...x...x...", 2), skarptromme: rad("....X.......X.x.", 2), basstromme: "X.X.....X.X.....X.X.....X...X..." }, gj: 1 }), "Det går sakte og tungt. En kraftig vrengt gitar og bassen spiller det samme mørke riffet, og trommene er harde."]
};
const ungLyd = k => UNG8[k][0]();
const UKTRYKK = [["Rock ’n’ roll", "Visesang"], ["Punk", "Visesang"], ["Disko", "Reggae"], ["Heavy metal", "Disko"]];
// Hendelser med sikkert år
const HEND8 = R(`
1953 # Big Mama Thornton gir ut «Hound Dog»
1956 # Rockefilm fører til bråk i gatene i Oslo
1958 # Den første norske rockelåta blir spilt inn
1963 # Kompaktkassetten blir vist fram
1969 # Over 400 000 er på Woodstock-festivalen
1973 # DJ Kool Herc holder fest i Bronx
1977 # Sex Pistols spiller i Oslo
1979 # Walkman kommer i butikkene`).map(([a, t]) => [+a, t]);
const ukQ = lesQ(`
12 # Hva er en **ungdomskultur**? # Stil, språk og musikk som unge deler # Musikk som bare lages av barn|Et fag på ungdomsskolen|En konsert med aldersgrense # Den gjør det lett å vise hvem man er, og å finne andre som liker det samme. # Hva har en vennegjeng til felles?
12 # Hvilken stil fra Jamaica har gitaren på «og»-ene? # Reggae # Punk|Visesang|Rock ’n’ roll # Den vokste fram på slutten av 1960-tallet. Bob Marley gjorde den kjent i hele verden. # Tenk på Bob Marley.
12 # Hvilken stil er laget for dansegulvet, med basstromme på alle fire slag? # Disko # Visesang|Heavy metal|Reggae # Et slikt mønster heter «four on the floor». # Hva henger i taket på danseklubben?
12 # Hvilket band kom fra Liverpool og ble enormt populært på 1960-tallet? # The Beatles # Sex Pistols|Bee Gees|Black Sabbath # De skrev låtene selv, og ga ut plater fra 1962 til 1970. # De var fire, og en av dem het Ringo.
12 # Hva betyr «gjør det selv» i punken? # At man lager plater, klær og blader selv # At alle må spille solo|At man øver alene hjemme|At konserten er uten publikum # Mange punkere ville klare seg uten store selskaper. # Hvem laget plakatene?
123 # Omtrent når slo **rock ’n’ roll** gjennom? # På 1950-tallet # På 1920-tallet|På 1970-tallet|På 1990-tallet # Da fikk tenåringer for første gang musikk som var laget for dem. # Elvis ga ut «Hound Dog» i 1956.
123 # Hvor startet **hiphopen** i 1973? # I Bronx i New York # I Liverpool|I Kingston|I London # DJ Kool Herc holdt fest 11. august 1973. Resten av tiåret vokste kulturen fram på fester i nabolaget. # Det er en bydel i en amerikansk storby.
234 # Hvorfor ble tenåringene viktige for musikkbransjen på 1950-tallet? # De hadde fått egne penger og mer fritid # Voksne hadde sluttet å høre på musikk|Alle unge spilte i band|Platene ble delt ut gratis # Økonomien vokste etter krigen, og flere gikk lenger på skole. Da oppsto en gruppe som ikke var barn og ikke var voksne. # Hva må man ha for å kjøpe en plate?
234 # I 1956 kom det folk ut i gatene i Oslo etter en film med rockemusikk. Hva skrev mange voksne? # At musikken gjorde ungdommen farlig # At rocken var god for skolen|At filmen var for stille|At alle burde lære gitar # Slik uro har dukket opp mange ganger siden, også om heavy metal, hiphop og dataspill. # Hva er foreldre ofte bekymret for når noe er nytt?
234 # Disko vokste fram på klubber der svarte og skeive kunne danse i fred. Hvorfor var stedet viktig? # De kunne være seg selv uten å bli trakassert # Klubbene hadde landets beste mat|Bare kjente artister slapp inn|Der var det forbudt å danse # Mange andre steder ble de avvist eller plaget. Musikken og friheten på gulvet hang sammen. # Hva møtte de andre steder?
234 # Hva mente mange **punkere** med korte låter og få akkorder? # Alle kan lage musikk, også uten lang øving # Musikk bør skrives av professorer|Lange låter er forbudt|Tre akkorder er det vanskeligste som finnes # Punken svarte på rock som var blitt lang, dyr og vanskelig å spille. # Hvem følte seg stengt ute fra musikken før?
234 # Hva sang mange reggaeartister om? # Urettferdighet, tro og frihet # Vinter og skiføre|Dansetrinn og klær|Biler og jukebokser # Jamaica ble selvstendig i 1962, men mange var fattige. Rastafari-bevegelsen preget både tekster og stil. # Hva var viktig for folk i et ungt, fattig land?
234 # Hva kjennetegnet **visebølgen** i Norge på 1960- og 1970-tallet? # Tekster på norsk til enkelt gitarspill # Rap på dialekt over trommemaskin|Lange orkesterverk uten tekst|Dansemusikk med strykere # Alf Cranner, Ole Paus og Lillebjørn Nilsen er tre av navnene. Ordene var det viktigste. # Hva må du høre godt i en vise?
345 # Kassetten og Walkman gjorde musikken lett å ta med seg. Hva forandret det? # Unge kunne velge musikk uten å spørre noen # Konserter ble forbudt|Alle hørte på det samme|Platene ble tyngre # Før sto platespilleren ofte i stua. Med kassett kunne man lage egne opptak, og med Walkman kunne man høre alene på bussen. # Hvem bestemte da det var én platespiller i huset?
345 # Noen sier at punk og disko var motsetninger. Hva hadde de **til felles**? # Folk som følte seg utenfor, laget egne steder # Begge brukte store strykeorkestre|Begge kom fra Jamaica|Begge var laget for å høres på hjemme # Lyden var svært ulik, men begge ga et sted å høre til. # Se bort fra lyden. Hvem kom, og hvorfor?
345 # I juli 1979 ble diskoplater sprengt på en stadion i Chicago. Hvorfor diskuterer historikere fortsatt hendelsen? # Hatet mot disko kan også ha rammet dem som danset # Ingen vet hvilken by det var|Platene var svært sjeldne|Rock ble forbudt etterpå # Noen så det som en spøk om musikksmak. Andre peker på at disko var knyttet til svarte og skeive, og at motviljen handlet om mer enn lyd. # Hvem forbandt folk med disko?
345 # På 1960-tallet begynte mange band å skrive låtene selv. Hva betydde det for ungdomskulturen? # Tekstene kunne handle om det de unge var opptatt av # Alle låter ble instrumentale|Foreldrene bestemte tekstene|Bandene sluttet å gi ut plater # Før skrev ofte voksne låtskrivere tekstene. Nå kom krig, kjærlighet og protest fra dem som sang. # Hvem hadde skrevet låtene før?
45 # En avis skrev i 1956 at rocken var «farlig». En annen skrev det samme om en ny stil 60 år senere. Hva er mest rimelig å tro? # Ny ungdomskultur skaper ofte uro # Avisene har alltid rett|Musikk har aldri betydd noe|Ingen ny musikk møter motstand # Mønsteret kommer igjen. Det betyr ikke at kritikk alltid er feil, men at man bør spørre etter bevis. # Se etter det som går igjen.
45 # Hvorfor er det for enkelt å si «på 1970-tallet hørte ungdom på disko»? # Ungdom hørte på mange stiler samtidig # Disko fantes ikke ennå|Ungdom hørte ikke på musikk|Bare voksne likte disko # Heavy metal, punk, reggae, viser, disko og mye annet levde side om side. Et tiår har aldri bare én lyd. # Hørte alle i din klasse på det samme i fjor?
45 # Punkere pyntet klærne med sikkerhetsnåler. Senere solgte motebutikker ferdige punkklær. Hva er spenningen i det? # Et opprør kan bli en vare # Sikkerhetsnåler ble for dyre|Punkere likte ikke klær|Butikkene laget musikken # Slik går det med mange stiler: Det som var et nei til butikkene, blir solgt i butikkene. # Hva var poenget med å lage klærne selv?
45 # Du vil vite hva musikken betydde for ungdom i 1965. Hvilken kilde gir det beste svaret på **hvordan det føltes**? # Et intervju med en som var ung da # En liste over salgstall|En ny film om 1960-tallet|Et kart over platebutikkene # Salgstallene viser hva som ble kjøpt, men ikke hva det betydde. Husk at minner også kan endre seg. # Hvem var der selv?`);
const ukP = lesP(`
12 # The Beatles kom fra England. # The Beatles kom fra Jamaica.
12 # Reggae kommer fra Jamaica. # Reggae kommer fra Sverige.
12 # Disko er laget for å danse til. # Disko er laget for å sitte stille til.
123 # Punken slo gjennom rundt 1976. # Punken slo gjennom rundt 1956.
123 # Mange punklåter er korte og raske. # De fleste punklåter varer i en halvtime.
123 # Den første norske rockeinnspillingen kom i 1958. # Den første norske rockeinnspillingen kom i 1985.
234 # I visebølgen var teksten det viktigste. # I visebølgen var teksten nesten alltid på engelsk.
234 # Tenåringer fikk mer penger og fritid etter andre verdenskrig. # Tenåringer fikk mindre fritid etter andre verdenskrig.
234 # Heavy metal bygger på vrengt gitar og tunge riff. # Heavy metal bygger på fløyte og langeleik.
234 # Woodstock-festivalen i 1969 samlet over 400 000 mennesker. # Woodstock-festivalen i 1969 samlet under 4000 mennesker.
345 # Nye musikkstiler har ofte skapt bekymring hos voksne. # Bare rock ’n’ roll har noen gang skapt bekymring hos voksne.
345 # Disko hadde røtter i svarte og skeive miljøer. # Disko ble først laget av norske viseforfattere.
345 # Ulike ungdomskulturer levde side om side i det samme tiåret. # Hvert tiår hadde bare én ungdomskultur.
45 # En stil som begynte som opprør, kan ende i vanlige butikker. # En stil som begynte som opprør, forblir alltid ukjent.
45 # Ny teknologi påvirket hvor og hvordan unge hørte på musikk. # Ny teknologi har aldri påvirket hvordan unge hører på musikk.`);
const ukK = kurvene(["Rock ’n’ roll", "Visebølgen", "Reggae", "Disko", "Punk"], `
0 # Chuck Berry og Little Richard # Begge slo gjennom på 1950-tallet.
0 # Jukeboksen på kafeen er møteplassen # Jukeboksen hører til 1950-tallet.
0 # Voksne klager etter en film i 1956 # Filmen fikk ungdom ut i gatene i Oslo.
0 # Tolvtakters blues i høyt tempo # Rocken vokste ut av bluesen.
1 # Alf Cranner og Ole Paus # De skrev og sang viser på norsk.
1 # Én stemme og en kassegitar # Da er det lett å høre teksten.
1 # Norske dikt får melodi # Visesangerne brukte ofte dikt av kjente forfattere.
1 # Allsang i en liten klubb, uten trommer # Slike klubber samlet folk som likte viser.
2 # Bob Marley # Han var født på Jamaica i 1945.
2 # Gitaren hogger på «og»-ene # Det gir den gyngende følelsen.
2 # Kommer fra Jamaica # Stilen fikk navnet sitt rundt 1968.
2 # Står på UNESCOs liste fra 2018 # Den er verdenskulturarv, med røtter i fattige bydeler.
3 # Donna Summer og Chic # Begge fylte dansegulvene på 1970-tallet.
3 # Stortromme på alle fire slag # Mønsteret kalles «four on the floor».
3 # Speilkule og glitrende klær # Lyset fra kula spredte seg over dansegulvet.
3 # DJ-en spiller plater uten pause # Da kunne folk danse hele natta.
4 # Ramones og Sex Pistols # Ramones fra New York, Sex Pistols fra London.
4 # Sikkerhetsnåler og hjemmelagde plakater # Poenget var å lage alt selv.
4 # Tre akkorder på to minutter # Kort, raskt og rett på.
4 # Konserten på Pingvin i Oslo i 1977 # Den regnes ofte som starten på denne stilen i Norge.`, { sp: "Hvor hører det hjemme?", en: t => `Hvilken ungdomskultur hører dette til?\n\n«${t}»`, alle: k => `Hvilke av disse hører til **${k[0] === "R" && k[1] === "o" ? k : k.toLowerCase()}**?`, hint: "Tenk på tiår, lyd og sted. Ta dem du er sikker på først." });
const ukB = begreper(`
subkultur # gruppe med egen stil, litt på siden av resten
visebølgen # norske viser på 1960- og 1970-tallet
four on the floor # stortromme på alle fire slag
one drop # reggaegroove med tyngden på 3
gjør det selv # lage plater, klær og blader uten store selskaper
fanzine # lite, hjemmelaget blad laget av fans
singel # plate med én låt på hver side # 2345
Walkman # kassettspiller man kunne gå med
diskotek # sted der en DJ spiller plater til dans
moralsk panikk # overdreven frykt for noe nytt blant unge # 345
protestsang # sang som kritiserer noe i samfunnet # 2345
kommersiell # laget for å selge mest mulig # 345`);
const ukR = rekkene(`
123 # Sett stilene i rekkefølge etter når de slo gjennom. # rock ’n’ roll|reggae|punk # Elvis, Bob Marley, Sex Pistols. # Rock ’n’ roll på 1950-tallet, reggae fra slutten av 1960-tallet og punk rundt 1976.
123 # Sett måtene å høre musikk på i rekkefølge, fra eldst til yngst. # grammofon med sveiv|kassettspiller|CD-spiller|strømming på mobil # Hvilken trenger ikke strøm? Hvilken trenger internett? # Kassetten kom i 1963, CD-en på 1980-tallet og strømmingen på 2000-tallet.
234 # Sett hendelsene i rekkefølge. # Rockefilmen fører til bråk i Oslo|Woodstock-festivalen|Sex Pistols spiller i Oslo|Walkman kommer i butikkene # Den første var i 1956. # 1956, 1969, 1977 og 1979.
234 # Slik blir en ungdomskultur ofte til. Sett i rekkefølge. # Noen få lager noe nytt på et lite sted|Vennene tar etter både lyd og klær|Avisene skriver bekymret om det|Motebutikker selger stilen til alle # Når får resten av samfunnet øye på det? # Mønsteret passer for både rock, punk og hiphop.
345 # Hva kom etter hva? Sett i rekkefølge. # Økonomien vokser etter krigen|Tenåringer får penger og fritid|Plateselskap satser på musikk for unge|Unge band skriver sine egne tekster # Begynn med pengene. # Hver ting gjorde den neste mulig. Slik påvirker samfunnet musikken.`);
const ukE = egen(`
4 # Velg to av stilene rock ’n’ roll, reggae, disko og punk. Skriv hva som er forskjellig i lyden, og hva stilene betydde for dem som var med. # Jeg nevner minst to ting i lyden|Jeg skriver om begge stilene|Jeg sier hva musikken betydde for folk # Disko har stortromme på alle fire slag og strykere, mens punk har vrengt gitar og veldig høyt tempo. Begge ga et sted å høre til. På diskoteket kunne folk som ble plaget andre steder, danse i fred. I punken kunne hvem som helst starte band, selv om de nettopp hadde lært tre akkorder. # 45 # Skriv én setning om trommene, én om gitaren og én om menneskene.
5 # «Musikken til de unge er alltid dårligere enn før.» Skriv et svar til en som mener dette. Bruk et eksempel fra 1950–1980. # Jeg svarer saklig|Jeg har et eksempel med årstall|Jeg forklarer hvorfor folk ofte mener dette # Det samme ble sagt om rocken i 1956, da aviser i Oslo kalte den farlig. I dag spilles den musikken i pensjonistkor og på museer. Vi liker ofte best det vi hørte på da vi var unge, og derfor høres det nye rart ut. Det betyr ikke at det er dårligere, bare at vi ikke kjenner det ennå. # 45 # Hva sa de voksne om musikken besteforeldrene dine likte?
5 # Du skal intervjue en som var ung mellom 1950 og 1980. Skriv fem spørsmål, og forklar hvorfor ett av dem er viktig. # Spørsmålene kan ikke besvares bare med ja eller nei|Minst ett handler om samfunnet rundt|Jeg forklarer hvorfor ett er viktig # 1. Hvor hørte du musikk første gang du valgte den selv? 2. Hva syntes foreldrene dine om den? 3. Hva hadde du på deg på fest? 4. Hvem fikk ikke være med? 5. Hva var annerledes enn i dag? Nummer fire er viktig, for historien blir ofte fortalt av dem som var med, ikke av dem som sto utenfor. # 45 # Begynn spørsmålene med hvor, hva, hvordan eller hvorfor.`);
aattende({
  id: "mu8-ungdomskultur", navn: "Musikk og ungdomskultur 1950–1980", ikon: "📻", kap: "Tradisjon og historie", om: "Rock, viser, reggae, disko og punk: hvorfor musikken ble de unges egen, og hvorfor voksne ble urolige.",
  forklar: () => [
    { t: "Tre stiler fra tre tiår. Hvem tror du danset til hver av dem, og hvor?", f: F.lyder([ungLyd("Rock ’n’ roll"), ungLyd("Disko"), ungLyd("Punk")], { navn: ["Lyd 1", "Lyd 2", "Lyd 3"] }) },
    { t: "Lyd 1 er **rock ’n’ roll** fra 1950-tallet, Lyd 2 er **disko** og Lyd 3 er **punk** fra 1970-tallet.\n\nAlle tre ble en **ungdomskultur**: lyd, klær, ord og steder som unge delte.", f: F.musikktid({ kun: ["rock", "pop", "disko", "punk"] }) },
    { t: "Hvorfor nettopp da? Etter andre verdenskrig vokste økonomien. Tenåringer fikk **fritid og egne penger**, og platene ble billige.\n\nFor første gang lagde bransjen musikk for dem som verken var barn eller voksne." },
    { t: "I 1956 førte en rockefilm til bråk i gatene i Oslo, og voksne kalte musikken farlig. **Visebølgen** kom noen år senere: norske tekster og en enkel gitar.\n\nHør hvor forskjellig det kunne låte.", f: F.lyder([ungLyd("Visesang"), ungLyd("Heavy metal")], { navn: ["Visesang", "Heavy metal"] }) },
    { t: "**Reggae** fra Jamaica sang om urettferdighet og frihet. Gitaren hogger på «og»-ene, og stortromma venter til 3.\n\nKlapp på **og** mens du hører.", f: F.lyd(ungLyd("Reggae"), { t: "Hør reggae" }) },
    { t: "**Disko** vokste fram på klubber der svarte og skeive kunne danse i fred. **Punken** sa «gjør det selv»: tre akkorder holder.\n\nLyden var ulik, men begge ga folk et sted å høre til.", f: F.bilde("disco") },
    { t: "**Vanlig feil:** å tro at hvert tiår hadde én stil. På 1970-tallet levde disko, punk, heavy metal, reggae og viser side om side, og hiphopen startet i Bronx i 1973.\n\n**Trikset:** Spør hvem som laget musikken, hvor de møttes, og hva de var for eller imot." },
    { t: "Din tur: lag to grooves. Først disko: stortromme på **alle fire slag**. Så reggae: stortromme og skarptromme bare på **3**.\n\nHva skjer med måten du beveger deg på?", f: F.trommemaskin({ tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "................", basstromme: "x...x...x...x..." }, bpm: 112 }) }
  ],
  rask: raskAv(`
Bob Marleys stil # reggae
Stortromme på 1, 2, 3 og 4 # disko
Tre akkorder, høyt tempo # punk
Bandet fra Liverpool # The Beatles
Norske viser på gitar # visebølgen
Startet i Bronx i 1973 # hiphop
Elvis og Chuck Berry # rock ’n’ roll
Stor festival i 1969 # Woodstock
Bærbar spiller fra 1979 # Walkman
Hjemmelaget fanblad # fanzine
Tunge riff med vreng # heavy metal`),
  oppgave: blanding(["QPBKLLFM", "QPBKLLFRM", "QPKRLFMTB", "QPKRLFMTJE", "QPKRLFJTBEE"], {
    Q: spm(ukQ), P: sanne(ukP, "Tenk på tiår og sted."), K: (n, r) => ukK[r.av(n < 3 ? ["v", "s"] : ["s", "f", "v"])](n, r), B: (n, r) => ukB[r.av(["p", "o", "h"])](n, r), R: ukR, E: ukE,
    // Hvilken stil?
    L: (n, r) => { const alle = Object.keys(UNG8), v = r.av(alle), f = alle.filter(x => x !== v && !(["Rock ’n’ roll", "Punk"].includes(x) && ["Rock ’n’ roll", "Punk"].includes(v))); return { type: "valg", sp: "Hvilken stil hører du?", hor: ungLyd(v), hortekst: UNG8[v][1], svar: v, feil: r.trekk(f, 3), hint: "Lytt først til trommene. Hvor kommer stortromma, og hvor fort går det?", losning: `**${v}.** ${UNG8[v][1]}` }; },
    // Hva kom først?
    F: (n, r) => { const av = n < 3 ? 6 : 2; let l = []; for (const x of r.bland(HEND8)) if (l.length < (n < 3 ? 3 : 4) && l.every(y => Math.abs(y[0] - x[0]) >= av)) l.push(x); l.sort((a, b) => a[0] - b[0]); const sist = r.sjanse(.4), x = sist ? l[l.length - 1] : l[0]; return { type: "valg", sp: sist ? "Hva skjedde **sist**?" : "Hva skjedde **først**?", svar: x[1], feil: l.filter(y => y !== x).map(y => y[1]), hint: "Rock ’n’ roll hører til 1950-tallet, hippiene til 1960-tallet, og punken til 1970-tallet.", losning: l.map(y => `**${y[0]}:** ${pkt(y[1])}`).join("\n") }; },
    // Trommene til tre stiler
    M: (n, r) => { const v = r.hel(0, n < 3 ? 1 : 2), hh = "x.x.x.x.x.x.x.x.", [sp, svar, start, bpm, los] = [
      ["Lag diskogrooven: stortromme på **alle fire slag**, og skarptromme på 2 og 4.", { hihat: hh, skarptromme: "....x.......x...", basstromme: "x...x...x...x..." }, { hihat: hh }, r.av([112, 118, 122]), "Stortromma på hvert slag gjør det lett å danse i takt."],
      ["Lag reggaegrooven **one drop**: stortromme og kantslag sammen, bare på 3.", { hihat: hh, kantslag: "........x.......", basstromme: "........x......." }, { hihat: hh }, r.av([72, 76, 80]), "Det tomme første slaget er det som får reggae til å gynge. Navnet «one drop» betyr at eneren er borte."],
      ["Lag en punkgroove: skarptromme på 2 og 4. Stortromme på 1, på «og» etter 2, på 3 og på «og» etter 3.", { hihataapen: hh, skarptromme: "....x.......x...", basstromme: "x.....x.x.x....." }, { hihataapen: hh }, r.av([168, 176, 184]), "Med åpen hi-hat og høyt tempo blir det råtøft av bare fire slag på stortromma."]][v]; return { type: "trommebrett", sp, svar, start, puls: 4, bpm, navn: { basstromme: "stortromme" }, hint: "Hvert slag er fire ruter: 1 begynner i rute 1, 2 i rute 5, 3 i rute 9 og 4 i rute 13. «Og» er to ruter senere.", losning: los }; },
    // Slå rytmen
    T: (n, r) => { const og8 = n < 5 ? r.av([[1], [1, 3, 5, 7]]) : [1, 3, 5, 7], alleOg = og8.length > 1, m = Array.from({ length: 4 }, (_, i) => alleOg ? "r:.5 x:.5" : [0, 2].includes(i) ? "r" : "x").join(" "); return { type: "taktslag", sp: alleOg ? "Slå gitarrytmen i **reggae**: bare på «og» etter hvert slag." : "Klapp **backbeaten** slik danserne på 1950-tallet gjorde: bare på 2 og 4.", svar: m + " " + m, bpm: r.av(alleOg ? [63, 66, 70, 74] : [96, 104, 112, 120]), hint: alleOg ? "Si «1 og 2 og 3 og 4 og». Trykk foten ned på tallet, og slå når foten går opp." : "Tell høyt til fire. Hold hendene fra hverandre på 1 og 3.", losning: alleOg ? "Slagene ligger midt mellom pulsslagene. Det kalles **offbeat**." : "Klapper publikum på 1 og 3 i stedet, blir rocken tung som en marsj." }; },
    // Samme melodi i to stiler: hva er forandret?
    J: (n, r) => { const [a, b] = r.av(UKTRYKK), sn = r.sjanse(.5), l = sn ? [b, a] : [a, b], sp = { "Visesang": ["Hvilken lyd passer best til et sted der alle skal høre **hvert ord** i teksten?", "Ingen trommer og ingen vreng gir plass til ordene."], "Reggae": ["I hvilken lyd ligger gitaren på **«og»-ene**?", "Korte hogg mellom slagene er kjennetegnet på reggae."], "Disko": ["I hvilken lyd slår stortromma på **alle fire slag**?", "Det jevne dunket holder hele dansegulvet samlet."], "Heavy metal": ["I hvilken lyd spiller gitar og bass **det samme riffet**?", "Når bassen dobler gitaren, blir riffet tungt og mørkt."] }, v = r.av([a, b].filter(x => sp[x])); return { type: "valg", sp: sp[v][0], hor: l.map(ungLyd), hornavn: LYD12, hortekst: l.map((x, i) => `Lyd ${i + 1}: ${UNG8[x][1]}`).join("\n"), valg: LYD12, svar: LYD12[l.indexOf(v)], hint: "Hør hele den ene først. Skriv ned ett ord om trommene og ett om gitaren.", losning: `Det er **${LYD12[l.indexOf(v)]}**, ${stor1(v) === "Visesang" ? "visesangen" : v.toLowerCase()}. ${sp[v][1]}` }; }
  })
});

/* ---------- Dans gjennom hundre år ---------- */
const DANSL = {
  "Vals": [() => F.sangstykke("vals_maalselv", { takter: [1, 8] }), "En fele spiller i jevn tretakt: ett tungt slag og to lette."],
  "Reinlender": [() => F.sangstykke("reinlender", { takter: [1, 4] }), "En fele spiller i rolig totakt. Slagene er tunge, med mange korte toner på hvert slag."],
  "Swing": [() => F.sangstykke("groove_swing", { gj: 4 }), "Kontrabassen går ett steg på hvert slag, og cymbalen spiller lang–kort, lang–kort. Firetakt i rask fart."],
  "Salsa": [() => F.sangstykke("groove_salsa", { gj: 4 }), "Claves, congas, kubjelle og maracas spiller hver sin rytme oppå hverandre i firetakt."],
  "Hiphopdans": [() => F.sangstykke("groove_hiphop", { gj: 4 }), "En tung beat i firetakt med synthbass. Rundt 88 slag i minuttet, og skarptromme på 2 og 4."],
  "Diskodans": [() => F.sangstykke("groove_disco", { gj: 4 }), "Stortromme på alle fire slagene, åpen hi-hat imellom og en bass som hopper i oktaver."]
};
const DTRINN = {   // steg: [navn, rytme over én runde, takt, slag i minuttet, forklaring]
  salsa: ["salsa", "x x x r x x x r", "4/4", [84, 92, 100], "Tell 1, 2, 3 – 5, 6, 7. Føttene hviler på 4 og 8."],
  chacha: ["cha-cha-cha", "x x x x:.5 x:.5 x x x x:.5 x:.5", "4/4", [84, 92, 100], "Tell 1, 2, 3, 4 og. De raske stegene er «4 og 1»: cha-cha-cha."],
  reinlender: ["reinlender", "x x x r x x x r", "4/4", [100, 108, 116], "Tre steg og en liten svikt: V-H-V-svikt, H-V-H-svikt."],
  swing: ["swing på seks tellinger", "x r x r x x x r x r x x", "6/4", [112, 120, 126], "Side på 1, side på 3, bak på 5 og på plass på 6."],
  vals: ["vals", "x x x x x x", "3/4", [96, 104, 112], "Ett steg på hvert slag, og litt mer tyngde på eneren."]
};
const POSN = k => F.POSITURER[k][0], ATTE = ["svikt", "hopp", "kruk", "snurr", "klapp", "tramp", "armer_opp", "bue", "strekk", "lav", "steg", "spark"];
const daQ = lesQ(`
12 # Hva er en **pardans**? # En dans der to holder i hverandre # En dans med to forskjellige sko|En dans som varer i to minutter|En dans som bare søsken danser # Vals, swing og salsa er pardanser. # Hvor mange er et par?
12 # Hvilken dans er kjent for **hallingkast**, der man sparker ned en hatt? # Halling # Vals|Salsa|Linjedans # Hatten henger på en stang. Alle kan danse halling, og mange gjør det alene. # Svaret ligger i ordet.
12 # Hvor vokste **breaking** fram? # I Bronx i New York # I Wien|På Røros|I Havana # Danserne viste seg fram når trommebruddet, «breaket», kom. Derav navnet. # Samme sted som hiphopen.
12 # Hvor mange tellinger er det i en **åtter**? # 8 # 2|5|12 # Dansere teller til åtte. Det er to takter i 4/4. # Svaret ligger i ordet.
12 # Hva kalles en planlagt dans, laget trinn for trinn? # Koreografi # Improvisasjon|Backbeat|Partitur # Improviserer du, finner du på trinnene mens du danser. # Ordet kommer fra gresk og betyr omtrent «danseskrift».
123 # Hvem skapte **lindy hop** i New York i slutten av 1920-årene? # Svarte ungdommer i Harlem # Dansere ved det russiske hoffet|Bønder i Hallingdal|En ballettlærer i Paris # Dansen vokste fram til storbandjazz på steder som Savoy Ballroom. # Hvem bodde i bydelen Harlem?
123 # Hva er en **freeze** i breaking? # Å stoppe helt i en stilling # Å danse på is|Å spole musikken tilbake|Å bytte partner # Stillingen skal treffe et slag i musikken. # Hva betyr ordet på norsk?
123 # Hva skal du gjøre før du danser tett med noen? # Spørre, og ta et nei på en fin måte # Begynne, og se om det går bra|Vente til hen er alene|Spørre vennene til hen # Alle bestemmer over sin egen kropp, også midt i en dans. # Hvem bestemmer over kroppen din?
234 # Da **valsen** kom til Europas dansesaler rundt 1800, ble mange sjokkert. Hvorfor? # Paret holdt tett rundt hverandre # Musikken var uten melodi|Bare barn fikk danse|Man danset uten sko # I eldre selskapsdanser holdt man bare i hendene. The Times kalte valsen uanstendig i 1816. # Hvor står de to danserne?
234 # På **Savoy Ballroom** i Harlem danset svarte og hvite på samme gulv fra 1926. Hvorfor var det spesielt? # De fleste dansesteder skilte folk etter hudfarge # Harlem hadde ingen andre dansegulv|Dans var forbudt i New York|Bare orkesteret fikk danse # Raseskillet preget USA. På Savoy var det dansen som telte. # Hva var vanlig andre steder i USA da?
234 # **Twisten** ble en verdensmote rundt 1960. Hva var nytt? # Man danset sammen uten å holde i hverandre # Man danset med langsomme steg i ring|Man måtte ha gått på kurs|Man danset bare til fele # Ingen trengte å føre eller følge, og ingen trengte partner. Mange voksne syntes det så rart ut. # Hvor var hendene?
234 # Hvorfor kan en **gangar** og en **linjedans** begge kalles sosiale danser? # De er laget for at folk skal danse sammen # De har de samme trinnene|De kommer fra samme land|De må ha dommere # Sosial dans handler om fellesskap. Scenedans er laget for å bli sett på. # Hvem er dansen til for?
234 # I hvilken del av breaking brukes hender og føtter på gulvet i raske mønstre? # Footwork # Toprock|Freeze|Battle # Toprock er stående, power moves er rotasjoner, og freeze er en stopp. # Hvilken del av kroppen har gitt navn til den?
345 # I 1902 begynte **Hulda Garborg** å lage danser til norske folkeviser med steg fra Færøyene. Hva passer det sammen med i tiden? # Norge ville vise sin egen kultur før 1905 # Norge ble okkupert av Tyskland|Rocken kom til Oslo|Plateselskapene trengte dansemusikk # Unionen med Sverige ble oppløst tre år senere. Songdansen var ny, men mange trodde den var eldgammel. # Hva skjedde i Norge i 1905?
345 # Breaking var med i **OL i Paris i 2024**. Hva var mange i miljøet uenige om? # Om en kultur fra gata kan måles med poeng # Om det skulle spilles musikk til|Om dansere kan være over 18 år|Om gulvet skulle være av is # Noen var stolte, og andre var redde for at improvisasjon og fellesskap skulle bli borte. Gullet gikk til Ami og Phil Wizard. # Hva må en idrett ha som en fest ikke trenger?
345 # Hvorfor har mange danser fra ulike land **røtter i Vest-Afrika**? # Slavebundne og etterkommerne deres tok rytme og bevegelse med seg # Alle dansekurs begynte der|Dansene er hentet fra samme film|Der ble notene funnet opp # Lindy hop, samba, salsa og hiphopdans har alle slike røtter, blandet med mye annet. # Hvordan kom folk derfra til Amerika?
345 # Hva kan dans fortelle om et samfunn? # Hvem som får være sammen, og hvordan # Hvor høye fjellene er|Hvor mange som bor der|Hvilke dyr som finnes # Se på hvem som danser med hvem, hvem som fører, og hvor de får danse. # Tenk på valsen og på Savoy.
45 # Du vil at publikum skal merke det siste refrenget. Hvilket grep virker sterkest? # Alle går fra kanon til samme bevegelse # Alle fortsetter som før|Alle går ut av scenen før det begynner|Alle ser ned i gulvet # Når mange plutselig gjør det samme, blir det tydelig og kraftig. # Hvordan kan dansen forandre seg samtidig med musikken?
45 # Klassen vil bruke trinn fra **bhangra** i en forestilling. Hva er mest respektfullt? # Lære trinnene av noen som kan dem, og si hvor de er fra # Finne på noe som ser morsomt ut|Si at dere fant dem opp|Bruke dem uten å nevne noe # Bhangra kommer fra Punjab. Mange i Norge kan den. Å lære og nevne kilden er noe annet enn å herme for å le. # Hva ville du ønsket hvis noen brukte noe som betyr mye for familien din?
45 # Noen sier at tradisjonsdans bør danses nøyaktig som før. Hva kan **hallingen** lære oss om det? # Danserne har alltid satt sammen egne trinn # Den har hatt faste trinn siden 1600|Den ble skrevet ned av Grieg|Den danses bare av gamle # I halling velger danseren selv rekkefølgen. Fornying er en del av tradisjonen, slik det også er i breaking. # Hvem bestemmer rekkefølgen i en halling?`);
const daP = lesP(`
12 # Vals går i tretakt. # Vals går i firetakt.
12 # En åtter er to takter i 4/4. # En åtter er åtte takter i 4/4.
12 # Lindy hop danses til swingjazz. # Lindy hop danses til hardingfele.
123 # I linjedans gjør alle de samme trinnene. # I linjedans må alle ha en fast partner.
123 # I pardans kan hvem som helst føre. # I pardans må den høyeste alltid føre.
123 # Oppvarming gjør det lettere å unngå skader. # Oppvarming trengs bare før turn.
234 # Valsen ble først sett på som upassende av mange. # Valsen ble straks sett på som den fineste kirkedansen.
234 # I salsa står føttene stille på 4 og 8. # I salsa tar man alltid åtte like steg på åtte slag.
234 # Songdansen slik vi kjenner den, ble laget rundt 1902. # Songdansen er danset likt siden vikingtiden.
234 # Halling og breaking har begge dansere som utfordrer hverandre. # I halling og breaking er det forbudt å finne på egne trinn.
345 # Dans kan vise hvem som har makt i et samfunn. # Dans har ingenting med samfunnet å gjøre.
345 # En koreografi kan være beskyttet av åndsverkloven. # Koreografier kan aldri være beskyttet av loven.
345 # Improviserte danser bygger på trinn man har øvd på. # Improviserte danser krever ingen øving.
45 # Samme bevegelse kan få ny mening når tempoet endres. # En bevegelse betyr alltid det samme, uansett tempo.`);
const daK = kurvene(["To og to", "I ring eller på rekke", "Mest alene"], `
0 # Vals # Paret snurrer rundt hverandre mens de går rundt i salen.
0 # Reinlender # To og to, først side ved side og så rundt.
0 # Lindy hop # Et par som både holder i hverandre og slipper for å improvisere.
0 # Salsa # Én fører og én følger. Rollene kan byttes.
0 # Springar # To og to etter hverandre rundt gulvet.
0 # Polka # Et par som danser raskt rundt.
0 # Tango # Tett pardans fra Buenos Aires og Montevideo. # 345
1 # Færøydans # Alle holder hverandre i hendene og synger. # 12345
1 # Linjedans # Alle står på rekker og ser samme vei.
1 # Dabke # Danserne holder hender på en rekke, og den første leder. # 2345
1 # Hora # En ringdans med armene på skuldrene til hverandre. # 2345
1 # Songdans # Ring med færøysteg til norske viser. # 2345
2 # Halling # Danseren viser spenst og kast, som regel alene.
2 # Breaking # Én om gangen går inn i ringen og svarer den forrige.
2 # Twist # Man står ansikt til ansikt, men ingen holder i hverandre. # 345
2 # Steppdans # Danseren lager rytmen med skoene sine. # 345`, { sp: "Hvordan står danserne som regel?", en: t => `Hvordan danses **${/^(Lindy|Færøy|Hora|Dabke)/.test(t) ? t.toLowerCase() : t.toLowerCase()}** som regel?`, alle: k => k[0] === "T" ? "Hvilke danser danses **to og to**?" : k[0] === "I" ? "Hvilke danser danses **i ring eller på rekke**?" : "Hvilke danser danses **mest alene**?", hint: "Se for deg gulvet ovenfra. Hvem holder i hvem?" });
const daB = begreper(`
koreografi # planlagt dans med faste trinn
improvisasjon # å finne på trinnene mens man danser
åtter # åtte tellinger, altså to takter i 4/4
unisont # alle gjør det samme samtidig
kanon # samme bevegelser, men gruppene starter etter hverandre
svikt # knærne bøyes og strekkes i takt
føre # å foreslå retning og trinn i en pardans
battle # dansere svarer hverandre etter tur # 2345
toprock # stående trinn i breaking # 2345
nivå # hvor høyt eller lavt i rommet man danser
formasjon # hvordan danserne står i forhold til hverandre # 2345
sosial dans # dans der alle kan være med # 345
scenedans # dans laget for å bli sett på # 345`);
const daR = rekkene(`
123 # Slik lærer du et nytt trinn. Sett i rekkefølge. # se trinnet mens noen viser det|gå det sakte uten musikk|tell høyt mens du går|dans det til rolig musikk|dans det i full fart # Farten kommer sist. # Langsomt og riktig først. Musikken kommer inn når føttene kan veien.
234 # Sett dansene i rekkefølge etter når de ble moderne. # vals|lindy hop|twist|breaking # Den eldste kom rundt 1800, den yngste på 1970-tallet. # Vals rundt 1800, lindy hop rundt 1928, twist rundt 1960 og breaking på 1970-tallet.
234 # Sett delene i breaking slik en runde ofte går. # toprock|footwork|power moves|freeze # Den starter stående og slutter med en stopp. # Stående trinn, så ned på gulvet, så rotasjoner, og til slutt en frossen stilling.
345 # Slik lager gruppa en koreografi. Sett i rekkefølge. # velg musikk og finn åtterne|hver lager én åtter|sett åtterne sammen|bestem formasjoner|film og rett|vis den fram # Bevegelsene må finnes før dere kan plassere dem i rommet. # Begynn med musikken, for den bestemmer hvor lange delene er.
345 # Slik gikk det med mange danser. Sett i rekkefølge. # Ungdom finner på dansen på et sted for seg selv|Voksne synes den er upassende|Danseskoler lager regler for den|Den danses i bryllup av alle # Tenk på valsen. # Valsen gikk fra skandale til bryllupsdans. Lignende ting har skjedd med tango og swing.`);
const daE = egen(`
4 # Beskriv en åtter du har laget, så nøyaktig at noen andre kan danse den. Bruk tellingene 1–8. # Alle åtte tellingene er med|Jeg sier hvilken fot eller arm|Jeg sier noe om nivå, kraft eller retning # 1–2: stort steg til høyre med høyre fot. 3: klapp høyt over hodet. 4: pause. 5–6: ned på huk med rak rygg. 7: hopp opp med armene ut. 8: frys med blikket mot publikum. Tellingene 1 til 4 er myke, og 5 til 8 er kraftige. # 40 # Hva gjør føttene på 1, 2, 3 …?
5 # Velg én dans fra 1900-tallet. Forklar hva den kan fortelle om samfunnet den kom fra. # Jeg sier når og hvor dansen kommer fra|Jeg har minst to eksempler på det den viser|Jeg skiller mellom det jeg vet og det jeg tror # Lindy hop vokste fram blant svarte ungdommer i Harlem i slutten av 1920-årene. Mange steder i USA var svarte og hvite skilt, men på Savoy Ballroom danset de på samme gulv. Dansen er full av improvisasjon, og jeg tror det sier noe om frihet i en tid der de unge manglet nettopp det. # 45 # Hvem danset, hvor fikk de danse, og hvem fikk ikke være med?
5 # En gruppe på fem skal danse sammen. Én sitter i rullestol, og én vil ikke bli tatt på. Lag en plan som gjør at alle kan være med på ordentlig. # Alle har en synlig rolle|Planen bruker rom, nivå og tid|Ingen blir presset # Alle lager sin egen åtter, og vi setter dem sammen. Vi bruker kanon med armer og blikk, slik at alle kan gjøre det samme på sin måte. Hjulene gir fart i store sirkler, og vi andre løper i samme bane. Vi avtaler avstand, så ingen tar på hverandre. På siste åtter gjør alle armbevegelsen unisont. # 45 # Hva kan alle fem gjøre på sin egen måte?`);
aattende({
  id: "mu8-dans", navn: "Dans: trinn, frihet og samfunn", ikon: "🕺", kap: "Tradisjon og historie", om: "Finn trinnet i musikken, bygg åttere, og oppdag hvorfor vals, lindy hop og twist en gang sjokkerte.",
  forklar: () => [
    { t: "Reis deg. Hør hver lyd, og la føttene finne pulsen.\n\nHvilken får deg til å gynge, og hvilken får deg til å snurre?", f: F.lyder([DANSL.Swing[0](), DANSL.Vals[0]()], { navn: LYD12 }) },
    { t: "Lyd 1 er swing i **firetakt**. Lyd 2 er vals i **tretakt**. Musikken bestemmer hvor mange steg som får plass.\n\n**Trikset:** finn eneren først, og så trinnet." },
    { t: "Grunntrinnet i vals: fram, side, samle – bak, side, samle. Eneren er tyngst.\n\nGå ruta fire ganger, og hør så på Lyd 2 en gang til.", f: F.dansetrinn("vals") },
    { t: "Da valsen kom til dansesalene rundt 1800, ble mange **sjokkert**: Paret holdt tett rundt hverandre! I dag er den bryllupsdans.\n\nDans forteller hvem som får være sammen, og hvordan." },
    { t: "**Lindy hop** ble skapt av svarte ungdommer i Harlem rundt 1928. På **Savoy Ballroom** danset svarte og hvite på samme gulv, og det var uvanlig i USA.\n\nRundt 1960 kom **twisten**: Man danset sammen uten å holde i hverandre.", f: F.musikktid({ kun: ["swing", "rock", "disko", "hiphop"] }) },
    { t: "**Halling** og **breaking** ligner mer enn du tror: Danserne viser spenst, utfordrer hverandre og setter sammen egne trinn.", f: kol(F.danser("kruk", { navn: true }), F.danser("spark", { navn: true, hvem: 2 }), F.danser("frys", { navn: true, hvem: 4 })) },
    { t: "Slik lager du din egen dans: Bygg den av **åttere**. Lag to som er ulike, og prøv **ABAB**.\n\n**Vanlig feil:** å fylle alle tellingene. En pause eller en frys er ofte det publikum husker.", f: F.koreografi(["steg", "steg", "klapp", "frys", "lav", "lav", "hopp", "armer_opp"], { tall: [1, 2, 3, 4, 5, 6, 7, 8] }) },
    { t: "Din tur: dans åtteren over fire ganger til beaten. Gjør den så **baklengs**, fra 8 til 1.\n\nSpør alltid før du tar på noen. Et nei trenger ingen forklaring.", f: F.lyd(F.sangstykke("groove_hiphop", { gj: 8 }), { t: "Dans" }) }
  ],
  rask: raskAv(`
Går i tretakt # vals
Kast mot en hatt # halling
Harlem, slutten av 1920-tallet # lindy hop
Uten å holde partneren # twist
Toprock og freeze # breaking
Åtte tellinger # åtter
Alle gjør det samme # unisont
Starter etter hverandre # kanon
Rekker, uten partner # linjedans
Kjede med sang # færøydans
Finne på underveis # improvisere
Planlagt dans # koreografi`),
  oppgave: blanding(["QPBKLLTKO", "QPBKLLTRO", "QPKRLTGAOB", "QPKRLTAAGE", "QPKRTAAEB"], {
    Q: spm(daQ), P: sanne(daP, "Se dansen for deg, og tell."), K: (n, r) => daK[r.av(["s", "f", "v"])](n, r), B: (n, r) => daB[r.av(["p", "o", "h"])](n, r), R: daR, E: daE,
    // Hvilken dans passer til musikken?
    L: (n, r) => { const v = r.av(Object.keys(DANSL)), f = Object.keys(DANSL).filter(x => x !== v && !([v, x].includes("Hiphopdans") && [v, x].includes("Diskodans"))); return { type: "valg", sp: "Hvilken dans passer til denne musikken?", hor: DANSL[v][0](), hortekst: DANSL[v][1], svar: v, feil: r.trekk(f, 3), hint: "Tell først: er det tre eller fire slag mellom hver ener? Lytt så etter instrumentene.", losning: `**${v}.** ${DANSL[v][1]}` }; },
    // Stegrytmen
    T: (n, r) => { const id = r.av(n < 3 ? ["salsa", "vals", "reinlender"] : ["salsa", "chacha", "swing", "reinlender"]), [navn, m, takt, bpm, ht] = DTRINN[id]; return { type: "taktslag", sp: `Slå rytmen føttene lager i **${navn}**.${n < 3 ? `\n\n${ht}` : ""}`, svar: m, takt, bpm: r.av(bpm), skjul: n === 5, hint: n < 3 ? "Slå bare når en fot settes i gulvet." : ht, losning: `${ht} Slå rytmen med hendene til den sitter, og gå den så med føttene.` }; },
    // Tall og takter
    G: (n, r) => { const v = r.hel(0, 3); if (v === 0) { const a = r.av([4, 8, 12, 16, 20, 24, 32]); return { type: "tall", sp: `Et stykke i 4/4 varer i **${a} takter**. Hvor mange **åttere** må dere lage?`, svar: a / 2, enhet: "åttere", hint: "Én åtter er to takter i 4/4.", losning: `${a} : 2 = **${a / 2} åttere**.` }; } if (v === 1) { const bpm = r.av([96, 120, 128, 80]), att = r.av([4, 8, 12]), s = att * 8 * 60 / bpm; return { type: "tall", sp: `Musikken har **${bpm} slag i minuttet**. Dere har laget ${att} åttere. Hvor mange sekunder varer dansen?`, svar: Math.round(s * 10) / 10, enhet: "sekunder", hint: `Finn først antall slag: ${att} · 8.`, losning: `${att} · 8 = ${att * 8} slag. ${att * 8} : ${bpm} · 60 = **${tall(Math.round(s * 10) / 10)} sekunder**.` }; } if (v === 2) { const a = r.av([2, 4]), t = r.av([12, 16, 24, 32]); return { type: "tall", sp: `En vals har ${t} takter. Ruta i grunntrinnet tar to takter. Hvor mange ganger rekker dere rundt ruta?`, svar: t / 2, enhet: "ganger", hint: "Første takt går fram, og andre takt går tilbake.", losning: `${t} : 2 = **${t / 2} ganger**.` }; } const d = r.av([["vals", { slag: 3, svikter: 2 }, "**tre slag** og **to svikter** (en lang og en kort) i hver takt"], ["springar", { slag: 3, svikter: 3 }, "**tre slag** og **én svikt på hvert slag**"], ["reinlender", { slag: 2 }, "**to slag** i hver takt"]]); return { type: "sim", sp: `Velg dansen som har ${d[2]}.`, sim: "svikt", start: { dans: d[0] === "vals" ? "reinlender" : "vals", tempo: 100 }, vis: ["dans"], maal: Object.fromEntries(Object.entries(d[1]).map(([k, x]) => [k, [x, x]])), riktige: { dans: d[0] }, hint: "Følg den gule prikken. Hvor mange ganger går den ned mellom to enere?", losning: `Det er **${F.DANSER[d[0]] ? F.DANSER[d[0]].navn.toLowerCase() : "hallingspringar"}**. Andre bygder kan ha andre svikter i sin springar.` }; },
    // Hvilket trinn kommer på tellingen?
    O: (n, r) => { const p = r.trekk(ATTE, 4), i = r.hel(0, 3), v = r.hel(0, 2); if (v === 0) return { type: "valg", sp: `Hva gjør danseren på **${i + 1}**?`, fig: F.koreografi(p, { navn: false, alt: `Fire stillinger på rad: ${p.map((x, j) => `${j + 1} ${F.POSITURER[x][1].split(/[.,]/)[0].toLowerCase()}`).join("; ")}` }), svar: stor1(POSN(p[i])), feil: p.filter((_, j) => j !== i).map(x => stor1(POSN(x))), hint: "Tallet står i sirkelen over figuren.", losning: `På ${i + 1} kommer **${POSN(p[i])}**. ${F.POSITURER[p[i]][1]}` }; if (v === 1) { const k = r.trekk([0, 1, 2, 3], 3), l = [...p]; [l[k[0]], l[k[1]]] = [l[k[1]], l[k[0]]]; return { type: "valg", sp: "Den øverste raden er koreografien. I den nederste har danseren byttet om på to trinn. Hvilke tellinger?", fig: F.koreografi([...p, ...l], { tall: [1, 2, 3, 4, 1, 2, 3, 4] }), svar: og([k[0] + 1, k[1] + 1].sort().map(String)), feil: r.trekk([[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]].filter(x => x.join() !== [k[0] + 1, k[1] + 1].sort().join()), 3).map(x => og(x.map(String))), hint: "Sammenlign rett ned, én telling om gangen.", losning: `På ${og([k[0] + 1, k[1] + 1].sort().map(String))} er **${POSN(p[k[0]])}** og **${POSN(p[k[1]])}** byttet om.` }; } return { type: "rekke", sp: `Sett trinnene i samme rekkefølge som på tegningen.`, fig: F.koreografi(p, { navn: false }), svar: p.map(POSN), hint: "Begynn på 1, der sirkelen er rød.", losning: `${p.map((x, j) => `${j + 1}: ${POSN(x)}`).join(", ")}. Si dem høyt mens du danser.` }; },
    // Kanon, baklengs og dobbelt tempo
    A: (n, r) => { const p = r.trekk(ATTE, 4), l = [...p, ...r.trekk(ATTE.filter(x => !p.includes(x)), 4)], v = r.hel(0, 2), fig = F.koreografi(l, { tall: [1, 2, 3, 4, 5, 6, 7, 8] }); if (v === 0) { const ut = r.av([2, 4]), t = r.hel(ut + 1, 8), x = l[t - 1 - ut]; return { type: "valg", sp: `Gruppe 1 danser åtteren på tegningen. Gruppe 2 gjør det samme i **kanon**, men starter ${ut === 2 ? "to" : "fire"} tellinger senere. Hva gjør gruppe 2 på **${t}**?`, fig, svar: stor1(POSN(x)), feil: r.trekk(l.filter(y => y !== x && y !== l[t - 1]), 2).map(y => stor1(POSN(y))).concat(stor1(POSN(l[t - 1]))), hint: `Gruppe 2 ligger ${ut === 2 ? "to" : "fire"} tellinger bak. Hva gjorde gruppe 1 da?`, losning: `Gruppe 2 gjør på ${t} det gruppe 1 gjorde på ${t - ut}: **${POSN(x)}**.` }; } if (v === 1) { const t = r.hel(1, 7), x = l[8 - t]; return { type: "valg", sp: `Dans hele åtteren **baklengs**, slik at 8 kommer først. Hva gjør du på **${t}**?`, fig, svar: stor1(POSN(x)), feil: r.trekk(l.filter(y => y !== x), 3).map(y => stor1(POSN(y))), hint: "Tell fra slutten: 8 blir 1, 7 blir 2, 6 blir 3.", losning: `På ${t} kommer det som sto på ${9 - t}: **${POSN(x)}**.` }; } const t = r.hel(1, 4); return { type: "valg", sp: `Dans åtteren i **dobbelt tempo**, to trinn på hver telling. Hvilke to trinn kommer på **${t}**?`, fig, svar: stor1(`${POSN(l[2 * t - 2])} og ${POSN(l[2 * t - 1])}`), feil: [1, 2, 3, 4].filter(q => q !== t).map(q => stor1(`${POSN(l[2 * q - 2])} og ${POSN(l[2 * q - 1])}`)), hint: "På 1 kommer de to første trinnene. Hva kommer på 2?", losning: `På ${t} kommer trinn ${2 * t - 1} og ${2 * t}. Hele åtteren er ferdig på fire tellinger.` }; }
  })
});
}
