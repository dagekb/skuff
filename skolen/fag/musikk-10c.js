/* Musikk for 10. trinn: lydkunst, valg, norsk og samisk musikk, bevaring */
{
/* ---------- Hjelpere (de samme står i alle musikk-10-filene) ----------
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
const tiende = o => ferdighet({ fag: "musikk", trinn: 10, former: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { let p = P.filter(x => x.g.includes(n)); if (p.length < 5) p = P.filter(x => x.g.includes(n) || x.g.includes(n > 1 ? n - 1 : 2)); const l = r.trekk(p, n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `**Stemmer ikke:** ${pkt(x.nei)} Slik er det: ${pkt(x.ja)}`).join("\n") }; };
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
const lytt = (tekst, hint = "Hør flere ganger. Lytt etter én ting om gangen.") => { const L = R(tekst); return (n, r) => { const [, sp, s, svar, feil, ht, los] = r.av(L.filter(x => x[0].includes(n))), k = D(s), bok = k.map((_, i) => "Lyd " + (i + 1)); return { type: "valg", sp, hor: k.length > 1 ? k.map(lyden) : lyden(k[0]), ...(k.length > 1 ? { hornavn: bok } : {}), hortekst: ht, ...(feil ? { svar, feil: r.trekk(D(feil), 3) } : { valg: bok, svar }), hint, losning: los }; }; };
// To til fire lyder å velge mellom. l = [[stykke, beskrivelse for den som ikke kan høre], …], og den første er den riktige
const lytteto = (r, sp, l, hint, losning, o = {}) => { const b = r.bland(l.map((_, i) => i)), navn = b.map((_, i) => "Lyd " + (i + 1)); return { type: "valg", sp, hor: b.map(i => l[i][0]), hornavn: navn, hortekst: b.map((i, j) => `${navn[j]}: ${l[i][1]}`).join(" "), valg: navn, svar: navn[b.indexOf(0)], hint, losning: typeof losning === "function" ? losning(navn[b.indexOf(0)], b.map((i, j) => [navn[j], l[i][1]])) : losning, ...o }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
/* ---------- Musikkhjelpere ---------- */
const nn = t => F.mus.norsk(t), okt = t => +/(-?\d)$/.exec(t)[1];
const T5 = t => (okt(t) > 4 ? "høy " : okt(t) < 4 ? "lav " : "") + nn(t);                                    // «høy C» som elevene sier det
const toner = s => (Array.isArray(s) ? s : s.split(/\s+/)).filter(x => /^[A-H][#b]?\d/.test(x)).map(x => x.split(/[:'>~^]/)[0].split("+").map(T5).join(" og ")).join(", ");
const akk = (l, d = 1) => l.join("+") + ":" + d;
const bred = f => `<div class="ftabb" style="width:100%">${f}</div>`;   // valg med noter eller kode får hele bredden på mobilen
const midi = F.mus.midi, ganger = (s, n) => Array(n).fill(s).join(" ");
// Tonearter: tonene i skalaen, og akkordene på hvert trinn. Besifringen skrives på norsk (H og B), med ♯ og ♭ for de andre
const TONEART = Object.fromEntries(Object.entries({ C: "C D E F G A H", G: "G A H C D E F#", D: "D E F# G A H C#", A: "A H C# D E F# G#", E: "E F# G# A H C# D#", F: "F G A Bb C D E", Bb: "Bb C D Eb F G A", Eb: "Eb F G Ab Bb C D" }).map(([k, s]) => [k, s.split(" ")]));
const bsk = n => n === "Bb" ? "B" : n.replace("#", "♯").replace(/b$/, "♭"), ROM = ["I", "ii", "iii", "IV", "V", "vi", "vii°"], ART = ["", "m", "m", "", "", "m", "°"];
const akkB = (K, t) => bsk(TONEART[K][t - 1]) + ART[t - 1], akkN = (K, t) => [0, 2, 4].map(i => TONEART[K][(t - 1 + i) % 7]), dur = K => nn(K + "4") + "-dur", nnT = l => l.map(x => nn(x + "4"));
const opp1 = (n, m) => { for (let o = 1; o < 8; o++) if (midi(n + o) >= m) return n + o; };   // tonen i den første oktaven fra og med m
const grunnst = (K, t, m = 60) => { const [a, b, c] = akkN(K, t), g = opp1(a, m), h = opp1(b, midi(g)); return [g, h, opp1(c, midi(h))]; };   // grunnstilling
const samlet = (K, t, m = 57) => akkN(K, t).map(n => opp1(n, m)).sort((a, b) => midi(a) - midi(b));   // tett liggende, i samme leie hele veien
const bassT = (K, t) => opp1(TONEART[K][t - 1], 38);
// Komp til en akkordrekke skrevet med trinn, som [1, 5, 6, 4]. Én akkord per takt
const trinnkomp = (K, l, { bpm = 96, i = "piano", slag = 4, mel, mi = "klarinett", tr, bass = "kontrabass", lang = false, s = .5 } = {}) => ({ bpm, spor: [...(mel ? [{ n: mel, i: mi, s: .95 }] : []), { n: l.map(t => lang ? akk(samlet(K, t), slag) : ganger(akk(samlet(K, t)), slag)).join(" "), i, s }, { n: l.map(t => bassT(K, t) + ":" + slag).join(" "), i: bass, s: .8 }], ...(tr === false ? {} : { tr: tr || { hihat: "x...", kantslag: "....x...".slice(0, 8) } }) });
const rek = (K, l, skille = " – ") => l.map(t => akkB(K, t)).join(skille), rom = l => l.map(t => ROM[t - 1]).join(" – ");
const TREKL = { C: ["C4", "E4", "G4"], Dm: ["D4", "F4", "A4"], Em: ["E4", "G4", "H4"], F: ["F4", "A4", "C5"], G: ["G4", "H4", "D5"], Am: ["A4", "C5", "E5"], D: ["D4", "F#4", "A4"], A: ["A4", "C#5", "E5"], E: ["E4", "G#4", "H4"], Gm: ["G4", "Bb4", "D5"], Cm: ["C4", "Eb4", "G4"], Fm: ["F4", "Ab4", "C5"], Hm: ["H4", "D5", "F#5"], Bb: ["Bb4", "D5", "F5"] };
// Spørsmål og påstander om hverandre
const qp = (Q, P, hint, hintP, del = .72) => { const a = spm(Q, hint), b = sanne(P, hintP || hint); return (n, r) => r.sjanse(del) ? a(n, r) : b(n, r); };
const flytt1 = (x, d) => { const [, b, f, o] = /^([A-H])([#b]?)(\d)$/.exec(x); return d > 0 ? (f === "b" ? (b === "B" ? "H" : b) : b + "#") + o : (f === "#" ? b : b === "H" ? "Bb" : b + "b") + o; };   // en halvtone opp eller ned, med riktig navn
const oktN = (t, d) => t.replace(/\d$/, m => +m + d);   // d oktaver opp eller ned
const uten = x => x.replace(/\d$/, "");   // tonen uten oktav
const trinnT = (K, x, m = 60) => { const i = ((x - 1) % 7 + 7) % 7, o = Math.floor((x - 1) / 7); return opp1(TONEART[K][i], midi(opp1(K, m)) + 12 * o); };   // trinn 1–7 (og 0, −1, 8 …) til tone
const melo = (K, l, d, m) => l.map((x, i) => trinnT(K, x, m) + ":" + (d ? d[i] : 1)).join(" ");
// Arrangementet som spor i et musikkprogram: deler bortover og lag nedover. spor = { Trommer: "0111" }
const SPORF = ["#f7b84a", "#6cb8e0", "#8fc96a", "#e88aa8", "#b59ae0", "#5ec4b4"];
const sporkart = (deler, spor, { alt = "Et arrangement vist som spor, med delene bortover og lagene nedover", v = 96 } = {}) => { const n = Object.keys(spor), W = 340, w = (W - v - 4) / deler.length, h = 28; let u = deler.map((d, i) => F.tx(v + w * (i + .5), 16, d, { s: Math.min(14, w / (d.length * .56)), v: 600 })).join(""); n.forEach((k, r) => { const y = 24 + r * h; u += F.tx(v - 8, y + 18, k, { s: 14, a: "end", v: 600 }) + `<rect x="${v}" y="${y}" width="${W - v - 4}" height="${h - 4}" rx="4" fill="var(--felt)"/>` + [...spor[k]].map((c, i) => c === "1" ? `<rect x="${(v + w * i + 1.5).toFixed(1)}" y="${y + 1}" width="${(w - 3).toFixed(1)}" height="${h - 6}" rx="5" fill="${SPORF[r % 6]}"/>` : "").join(""); }); return F.svg(W, 28 + n.length * h, u, { alt, maks: 440 }); };

// Egen tekst: grad # oppdrag # sjekk|sjekk # eksempel (¶ = ny linje) # minst antall ord # hint
const egen = tekst => { const L = R(tekst.replace(/¶/g, "\u0001")).map(l => l.map(x => x.replace(/\u0001/g, "\n"))); return (n, r) => { const [, sp, sj, eks, min, hint] = r.av(L.filter(x => x[0].includes(n))); return { type: "fri", sp, sjekk: D(sj), eksempel: eks, min: +min, hint: hint || "Skriv kort og konkret. Eksempelet etterpå er ett av mange gode svar." }; }; };
const klokka = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, kr = x => tall(x) + " kr";
/* ---------- Årstall, folk og tekster ---------- */
// Tidslinjer: linjer med år # hendelse # mer om den. Rekkefølge, hva kom først, og omtrent når
const tidR = (tekst, { sp = "Sett hendelsene i rekkefølge, den eldste først.", hint = "Finn den eldste og den nyeste først." } = {}) => { const L = R(tekst).map(([a, t, m]) => ({ a: +a, t, m })); return (n, r) => {
  const k = n < 3 ? 3 : n < 5 ? 4 : 5, vis = x => `**${x.a}:** ${pkt(x.t)}${x.m ? " " + x.m : ""}`; let l; do { l = r.trekk(L, k); } while (l.some((x, i) => l.some((y, j) => j > i && Math.abs(x.a - y.a) < 2))); l.sort((a, b) => a.a - b.a);
  if (n > 1 && r.sjanse(.35)) { const x = r.av(L), and = r.trekk([...new Set(L.map(y => y.a))].filter(a => Math.abs(a - x.a) > (n < 4 ? 9 : 5)), 3); return { type: "valg", sp: `Når skjedde dette?\n\n**${pkt(x.t)}**`, svar: String(x.a), feil: and.map(String), hint: "Hva annet skjedde på den tiden? Var det før eller etter noe du er sikker på?", losning: vis(x) }; }
  return { type: "rekke", sp, svar: l.map(x => x.t), hint, losning: l.map(vis).join("\n") }; }; };
// Hvem og hva: linjer med navn # det hen gjorde, slik at «Hvem …?» blir en setning. o.par er teksten over parene
const folkR = (tekst, { par = "Hva hører sammen?", en = f => `Hvem ${f}?`, hint = "Ta de navnene du kjenner, først." } = {}) => { const L = R(tekst); return (n, r) => { const l = r.trekk(L, n < 3 ? 3 : 4); return r.sjanse(.5) ? { type: "par", sp: par, par: l.map(x => [x[0], x[1]]), hint, losning: l.map(x => `**${x[0]}** ${pkt(x[1])}`).join("\n") } : { type: "valg", sp: en(l[0][1]), svar: l[0][0], feil: l.slice(1).map(x => x[0]), hint, losning: `**${l[0][0]}** ${pkt(l[0][1])}${l[0][2] ? " " + l[0][2] : ""}` }; }; };
// Tekster å lese: { g: grader, tittel, fig: () => figur, deler: linjer med spørsmål # svar # feil|feil # forklaring # hint }
const tekstene = L => { const K = L.map(x => ({ ...x, D: R(x.deler).map(([sp, svar, feil, losning, hint]) => ({ sp, svar, feil: D(feil), losning, hint })) })); return (n, r) => { const l = K.filter(x => x.g.includes(n)), x = r.av(l.length ? l : K), i = r.trekk(x.D.map((_, i) => i), Math.min(3, x.D.length)).sort((a, b) => a - b); return { passasje: { tittel: x.tittel, tekst: x.fig() }, deler: i.map(j => { const d = x.D[j]; return { type: "valg", sp: d.sp, svar: d.svar, feil: r.trekk(d.feil, 3), losning: d.losning, hint: d.hint || "Let i teksten." }; }) }; }; };
const tonenavn = (id, k = 8) => F.SANGER[id].n.replace(/:[a-z0-9.]+/g, "").match(/[A-H][#b]?\d/g).slice(0, k).map(T5).join(", ");   // de første tonene i en sang, til horteksten
/* ---------- Lydkunst: når alt kan være musikk ---------- */
// Grafiske partitur: hvert tegn varer fire slag. [setning til teksten, noter, tegning i en rute på 100 x 100 der y = 0 er lyst]
const BG = "#3b82f6", PR = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BG}"/>`, SL = (d, w = 7) => `<path d="${d}" fill="none" stroke="${BG}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const GTEGN = {
  stiger: ["toner som går jevnt oppover", "C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 H4:.5 C5:.5", SL("M8 82L92 20")],
  synker: ["toner som går jevnt nedover", "C5:.5 H4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:.5", SL("M8 20L92 82")],
  lyse: ["fire korte, lyse toner med luft mellom", "G5:.5 r:.5 A5:.5 r:.5 G5:.5 r:.5 A5:.5 r:.5", [14, 38, 62, 86].map((x, i) => PR(x, i % 2 ? 14 : 24)).join("")],
  dype: ["fire korte, dype toner med luft mellom", "C3:.5 r:.5 D3:.5 r:.5 C3:.5 r:.5 D3:.5 r:.5", [14, 38, 62, 86].map((x, i) => PR(x, i % 2 ? 78 : 88)).join("")],
  langdyp: ["én lang, dyp tone", "C3:4", SL("M8 86H92", 13)],
  langlys: ["én lang, lys tone", "G5:4", SL("M8 18H92", 13)],
  stille: ["stillhet", "r:4", ""],
  tett: ["mange raske toner tett sammen", "E4:.25 G4:.25 F4:.25 A4:.25 E4:.25 A4:.25 G4:.25 F4:.25 A4:.25 E4:.25 G4:.25 F4:.25 E4:.25 A4:.25 F4:.25 G4:.25", Array.from({ length: 16 }, (_, i) => PR(6 + i * 5.9, [50, 38, 44, 32][(i * 7 + (i >> 1)) % 4], 3.6)).join("")],
  vokser: ["samme tone om og om igjen, sterkere og sterkere", "ppE4:.5 pE4:.5 mpE4:.5 mpE4:.5 mfE4:.5 fE4:.5 fE4:.5 ffE4:.5", `<path d="M8 50L92 30V70Z" fill="${BG}"/>`],
  bolge: ["toner som går opp og ned som en bølge", "D4:.5 F4:.5 A4:.5 F4:.5 D4:.5 F4:.5 A4:.5 F4:.5", SL("M8 74Q22 74 29 52T50 74T71 52T92 74")]
};
const vStyrke = s => s.replace(/(ppp|pp|p|mp|mf|ff|f)(?=[A-H])/g, "$1 ");
const gpart = (l, alt = "Et grafisk partitur med former") => F.svg(340, 128, `<rect x="2" y="8" width="336" height="112" rx="8" fill="none" stroke="var(--svak)" stroke-width="1.6"/>` + l.map((k, i) => (i ? `<path d="M${2 + i * 336 / l.length} 8V120" stroke="var(--svak)" stroke-width="1.2" stroke-dasharray="4 5"/>` : "") + `<g transform="translate(${(2 + i * 336 / l.length + (336 / l.length - 100) / 2).toFixed(1)} 14)">${GTEGN[k][2]}</g>`).join(""), { alt, maks: 420 });
const glyd = (l, i = "klarinett", bpm = 108) => ({ n: vStyrke(l.map(k => GTEGN[k][1]).join(" mf ")), i, bpm });
const gtekst = l => stor1(l.map((k, i) => (i ? i === l.length - 1 ? "til slutt " : "så " : "først ") + GTEGN[k][0]).join(", ")) + ".";
FIG.gpart = s => gpart(s.split(","));
const lydQ = lesQ(`
12 # Hva er **lydkunst**? # Kunst der lyd er materialet, på scene, i et rom eller ute # Kunsten å spille så sterkt som mulig|En konkurranse i å gjenkjenne lyder|Bilder av instrumenter # Et verk kan være en konsert, en installasjon du går rundt i, eller et opptak. # Hva bruker en maler? Hva bruker en lydkunstner?
12 # Hva skjer i John Cages **4′33″** fra 1952? # Utøveren spiller ikke, og lydene i rommet blir musikken # Fire musikere spiller i 33 minutter|Et piano blir spilt så raskt som mulig|En tone varer i fire timer # Tittelen er tiden: fire minutter og 33 sekunder. Hosting, vind og stoler blir en del av verket. # Hva hører du når ingen spiller?
12 # Hva var nytt med **musique concrète**, som Pierre Schaeffer laget fra 1948? # Musikken var satt sammen av opptak av virkelige lyder # Musikken ble spilt på instrumenter av betong ~ «Concrète» betyr konkret her: Man arbeider rett med lyden.|Alt måtte synges på fransk|Bare trommer var lov # Han brukte blant annet lyd av tog. Lyden ble klippet, snudd og satt sammen. # Hvor kommer lydene fra?
12 # Hva er et **lydlandskap**? # Alle lydene som hører til et sted # Et bilde av et fjell med musikk til|En sang om naturen|Et rom med mange høyttalere # Komponisten R. Murray Schafer fikk mange til å lytte til steder på denne måten fra slutten av 1960-årene. # Lukk øynene der du er. Hva hører du?
123 # Hva kalles **grunnlyden** i et lydlandskap? # Lyden som alltid er der, og som vi slutter å legge merke til # Den sterkeste lyden|Den første tonen i en skala|En lyd som bare finnes ett sted ~ Det er et lydmerke. # Havet i et fiskevær eller vifta i et klasserom er grunnlyder. Du merker dem først når de stopper. # Hva merker du først når det blir borte?
123 # Hva skjer når et **lydbånd** spilles i halv fart? # Lyden varer dobbelt så lenge og blir en oktav dypere # Lyden blir en oktav lysere|Lyden varer like lenge, men blir svakere|Bare tempoet endres ~ Slik er det i moderne programmer, men ikke på bånd. # Bølgene kommer halvparten så ofte. Da halveres frekvensen. # Tenk på en stemme som spilles sakte.
123 # Den norske komponisten **Arne Nordheim** arbeidet i et studio i Warszawa på 1960-tallet. Hva er han særlig kjent for? # Elektronisk musikk # Hardingfeleslåtter|Å ha skrevet nasjonalsangen|Rock på dialekt # Han var en pioner for elektronisk musikk i Norge. Studioet i Polen hadde utstyr som få andre steder hadde. # Hva kunne et studio gi ham som et orkester ikke kunne?
234 # «Ode til lyset» fra 1968 er en skulptur i Skjeberg, laget av Arnold Haukeland og **Arne Nordheim**. Fotoceller fanger opp lyset og styrer lyden. Hva gjør det med verket? # Været og tiden på døgnet er med og spiller # Det kan bare høres om natten|Det låter likt hver dag|Det må ha en dirigent # Verket regnes som Norges første skulptur med elektronisk lyd. Det står ved et kultursenter for blinde og svaksynte, så lyset kan høres. # Hva styrer lyden, og er det alltid likt?
234 # Hva mener komponister med **aleatorikk**? # Å la tilfeldigheter være med og bestemme # Å spille alt i samme tempo|Å skrive for svært store orkestre|Å bruke bare tre toner # «Alea» er latin for terning. Komponisten lager reglene, og tilfeldigheten velger. # Hva kan en terning bestemme i musikk?
234 # I minimalismen gjentas korte mønstre lenge, og de endres litt etter litt. Hva må lytteren gjøre? # Legge merke til små forandringer # Vente på refrenget|Telle instrumentene|Lese teksten # Når lite skjer, blir det lille stort. # Hva hører du etter to minutter som du ikke hørte etter ti sekunder?
234 # **Maja S.K. Ratkje** ga ut albumet *Voice* i 2002. Hva utforsker hun der? # Hva stemmen kan være: pust, støy og elektronikk # Hvordan et kor synger klassiske salmer|Hvordan man etterligner fugler på fløyte|Hvordan man synger nasjonalsangen på mange språk # Stemmen brukes som et instrument med hele registeret av lyder, ikke bare sang. # Hva mer enn toner kan en stemme lage?
234 # Hva kan et **tekstpartitur** være? # En kort instruks i ord som utøverne følger # En sangtekst med rim|Et brev til dirigenten|En ordliste over fagord # Eksempel: «Gå langs veggen. Bank på det du finner. Stopp når noen andre banker.» # Hvordan kan du skrive musikk helt uten noter?
234 # Hvorfor kan en **installasjon** oppleves ulikt av to personer? # De går rundt og hører ulike ting til ulik tid # Den spiller feil for noen|Bare den ene får billett|Lydene er hemmelige for den ene # I en konsertsal sitter du stille. I et rom med ti høyttalere er det du som velger rekkefølgen. # Hvem bestemmer hvor du står?
345 # Morton Feldman og Earle Brown laget grafiske partitur i 1950-årene. Hva flyttet de fra komponisten til utøveren? # Noe av makten til å bestemme # All opphavsretten|Ansvaret for billettsalget|Plikten til å bruke noter # I noen verk er tid og register gitt, men ikke tonene. I andre er nesten alt åpent. # Hvem avgjør hvilken tone som spilles?
345 # Hva er et godt argument for at **4′33″** er et musikkverk? # Det har en ramme i tid, et sted og noen som lytter # Det er vanskelig å spille|Det har mange toner|Alle som hørte det første gang, likte det # Du kan være uenig. Da må du si hva musikk må ha, som verket mangler. # Hva må være til stede for at noe skal være en framføring?
345 # Du har tatt opp en dør som smeller. Hva gjør opptaket til **materiale** i stedet for bare en dør? # At du former det: klipper, gjentar og setter det sammen med annet # At døra er gammel|At opptaket er langt|At du oppgir hvem som smelte # Når lyden løsner fra tingen den kom fra, kan den bli rytme, klang eller stemning. # Hva kan du gjøre med en lyd i et program?
345 # To løkker er på 3 og 4 slag. Hvorfor blir musikken lenge ny, selv om løkkene er like hele tiden? # De møtes på nytt først etter 12 slag # De blir sterkere hver gang|Den ene løkka mister ett slag|Øret glemmer tonene # 12 er det minste tallet både 3 og 4 går opp i. Lengre og skjevere løkker gir enda lengre mønstre. # Hvor lenge varer det til begge begynner samtidig?
345 # Hva skiller et lydkunstverk fra en ren lydeffekt i en film? # Lyden er selve verket, ikke en illustrasjon til noe annet # Lyden i film er alltid falsk|Lydkunst er alltid svakere|Lydeffekter er vernet, lydkunst er det ikke # Grensen er ikke skarp. Mange lyddesignere arbeider som komponister. # Hva skal du legge merke til i de to tilfellene?`);
const lydP = lesP(`
12 # Hverdagslyder kan bli musikk # Musikk må ha melodi
12 # Et grafisk partitur kan tolkes på flere måter # Et grafisk partitur har bare én riktig framføring
123 # Pausen er en del av musikken # Musikken stopper å finnes når det er pause
123 # Et lydlandskap endrer seg gjennom døgnet # Et lydlandskap er likt hele døgnet
234 # Tilfeldighet kan styres av regler # Tilfeldig musikk har ingen regler
234 # Du kan mislike et verk og likevel forklare hva det prøver på # Du må like et verk for å kunne analysere det
345 # Lydkunst kan handle om et sted, en sak eller bare lyden selv # Lydkunst må alltid ha et politisk budskap
345 # Grensen mellom musikk og støy har flyttet seg gjennom historien # Alle har alltid vært enige om hva som er støy`);
const lydK = kurvene(["Grunnlyd", "Signal", "Lydmerke"], `
0 # havet i et fiskevær # Den er der hele tiden.
0 # trafikken i en storby # Folk som bor der, slutter å høre den.
0 # vifta i klasserommet # Du merker den når den stopper.
0 # surret fra et kjøleskap # En jevn bakgrunn.
1 # brannalarmen # Den skal få deg til å gjøre noe.
1 # sirenen på en ambulanse # Den varsler.
1 # skoleklokka som ringer inn # Den gir en beskjed.
1 # et rop om å passe seg # Den krever oppmerksomhet.
1 # pipingen når en lastebil rygger # Den advarer.
2 # klokkespillet i et bestemt rådhus # Bare dette stedet har akkurat den lyden.
2 # den gamle fergefløyta alle på øya kjenner igjen # Lyden hører til stedet.
2 # en bestemt bro som synger når det blåser # Den finnes bare der.
2 # rop fra den årlige markedsdagen i bygda # Lyden er knyttet til stedet og folkene.`, { sp: "Hvilken rolle har lyden i lydlandskapet?", en: t => `Hvilken rolle har **${t}** i et lydlandskap?`, alle: k => `Hva er et eksempel på **${k.toLowerCase()}**? Velg alle som passer.`, hint: "Grunnlyden er alltid der. Signalet vil ha oppmerksomhet. Lydmerket er særpreget for ett sted." });
const lydB = begreper(`
installasjon # verk du kan gå inn i eller rundt
musique concrète # musikk av opptak av virkelige lyder
aleatorikk # tilfeldighet som del av komposisjonen # 2345
klynge # mange nabotoner som klinger samtidig # 2345
drone # én tone eller klang som ligger lenge
grafisk partitur # tegninger og former i stedet for noter
tekstpartitur # instrukser skrevet med ord
lydlandskap # alle lydene som hører til et sted
minimalisme # korte mønstre som gjentas og endres litt etter litt
preparert piano # piano med ting mellom strengene # 2345
faseforskyvning # to like mønstre som glir fra hverandre # 345`);
const lydT = `Pierre Schaeffer # brukte opptak av virkelige lyder i Paris i 1948
John Cage # lot stillheten og rommet være verket i 1952
Arne Nordheim # var en pioner for elektronisk musikk i Norge fra 1960-tallet
Maja S.K. Ratkje # utforsker stemme, støy og elektronikk
Morton Feldman # tegnet partitur på rutepapir rundt 1950
R. Murray Schafer # gjorde begrepet lydlandskap kjent
Steve Reich # lar like mønstre gli sakte fra hverandre`.split("\n").map(l => l.split(" # "));
const lydF = egen(`
45 # Lytt i to minutter der du er. Lag et lydkart i ord: Hva er grunnlyden, hvilke signaler hører du, og hva finnes bare akkurat her? # Jeg har skrevet minst fem lyder|Jeg har sortert dem|Jeg har beskrevet hvordan de låter, ikke bare hva de er # Grunnlyden er en lav, jevn dur fra ventilasjonen. Oppå den kommer tastetrykk i ujevne klynger. Signalene er en mobil som brummer mot bordplata og en dør som piper. Lydmerket må være trappa, for det tredje trinnet knirker alltid to ganger: først lyst, så mørkt. # 35
45 # Skriv et **tekstpartitur** på tre til seks linjer for fem personer og ting dere finner i et klasserom. # Utøverne vet når de begynner og slutter|Det er minst ett valg de må ta selv|Instruksene kan følges av andre enn deg # 1. Finn en ting av metall. 2. Sitt stille til noen andre lager en lyd. 3. Svar med en lyd som er svakere enn den du hørte. 4. Når du ikke lenger kan lage en svakere lyd, legger du tingen ned. 5. Stykket er slutt når alle har lagt ned sin. # 30`);
const TERN = [["1", "C4"], ["2", "D4"], ["3", "E4"], ["4", "G4"], ["5", "A4"], ["6", "C5"]];
const gkort = k => bred(gpart(k));
tiende({
  id: "mu10-lydkunst", navn: "Når alt kan være musikk", ikon: "🔊", kap: "Skape og produsere", om: "Lydkunst, lydlandskap, tilfeldighet og partitur uten noter.",
  forklar: () => [
    { t: "Sett deg stille i ett minutt med øynene igjen. Tell hvor mange ulike lyder du hører.\n\nDe fleste finner flere enn de trodde. Komponisten **John Cage** laget et helt verk av det i 1952: *4′33″*. Utøveren spiller ingenting. Rommet gjør det.", f: F.musikktid ? F.tidslinje([[1948, "Schaeffer: musikk av opptak"], [1952, "Cage: 4′33″"], [1972, "Reich: to som klapper"], [2002, "Ratkje: Voice"]], { fra: 1940, til: 2010 }) : "" },
    { t: "**Musikk uten noter på linjer.** I et grafisk partitur er formene musikken. Her går tiden mot høyre, og lyst er øverst. Se på det mens du hører.", f: gpart(["stiger", "stille", "lyse", "langdyp"]) + F.hor(glyd(["stiger", "stille", "lyse", "langdyp"])) },
    { t: "**Virkelige lyder som materiale.** I 1948 satte Pierre Schaeffer sammen musikk av opptak, blant annet av tog. Du kan gjøre fire ting med et opptak: klippe, gjenta, snu og endre farten.\n\nPå bånd henger fart og tonehøyde sammen: **halv fart** gir dobbelt så lang lyd, **en oktav dypere**.", f: F.lyder([{ n: "A4:1 C5:1 E5:2", i: "klokkespill", bpm: 120 }, { n: "A3:2 C4:2 E4:4", i: "klokkespill", bpm: 120 }, { n: "E5:2 C5:1 A4:1", i: "klokkespill", bpm: 120 }], { navn: ["Slik det var", "Halv fart", "Baklengs"] }) },
    { t: "**Lytt til et sted.** Et lydlandskap har tre lag: **grunnlyden** som alltid er der, **signalene** som vil ha oppmerksomhet, og **lydmerkene** som bare finnes akkurat her.", f: F.tabell([["Lag", "Ved en kai"], ["Grunnlyd", "bølger mot steinen"], ["Signal", "ferga som tuter"], ["Lydmerke", "den ene løse planken"]]) },
    { t: "**La reglene lage musikken.** Bestem at terningen velger tonen, eller la to like mønstre gli fra hverandre. Da vet du ikke helt hva som kommer, men du har bestemt rammen.\n\nHør to like mønstre. Den ene starter ett halvt slag senere for hver runde.", f: F.hor({ bpm: 132, spor: [{ n: Array(4).fill("C4:.5 E4:.5 G4:.5 E4:.5 A4:.5 G4:.5 r:.5 r:.5").join(" "), i: "marimba", p: -.6 }, { n: [0, 1, 2, 3].map(k => { const m = "C4 E4 G4 E4 A4 G4 r r".split(" "); return [...m.slice(k), ...m.slice(0, k)].map(x => x + ":.5").join(" "); }).join(" "), i: "marimba", p: .6 }] }) },
    { t: "**Vanlig feil:** å tro at «alt er lov» betyr at alt blir bra. Lydkunst trenger valg: Hva er rammen? Hva er med? Når er det slutt?\n\nBegynn med **én** lyd og **én** regel." },
    { t: "**Din tur:** Ta opp én lyd fra kjøkkenet. Lag tre utgaver av den: kort, sakte og gjentatt. Sett dem i en rekkefølge på 30 sekunder, med minst én pause. Hva skal den hete?" }
  ],
  oppgave: blanding(["QQGKPOT", "QGLKOPTB", "QGLKBHTOD", "QGLBHKDPR", "QGLBHDPFF"], {
    Q: spm(lydQ, "Spør hva som er materialet, og hvem som bestemmer."), P: sanne(lydP, "Tenk på eksempler du har hørt her."), K: (n, r) => lydK[r.av(["s", "v", "f"])](n, r), O: (n, r) => lydB[r.av(["p", "o", "h"])](n, r), F: lydF,
    T: (n, r) => { const l = r.trekk(lydT, n < 3 ? 3 : 4); return r.sjanse(.6) ? { type: "par", sp: "Hvem gjorde hva?", par: l, hint: "Ta de årstallene og navnene du kjenner, først.", losning: l.map(x => `**${x[0]}** ${x[1]}.`).join("\n") } : { type: "valg", sp: `Hvem ${l[0][1]}?`, svar: l[0][0], feil: l.slice(1).map(x => x[0]), hint: "Tenk på hva slags lyd verkene er laget av.", losning: `**${l[0][0]}** ${l[0][1]}.` }; },
    // Partitur -> lyd, eller lyd -> partitur
    G: (n, r) => { const N = n < 3 ? 2 : 3, G0 = Object.keys(GTEGN), l = r.trekk(G0.filter(x => n > 1 || x !== "stille"), N), and = []; while (and.length < (n < 4 ? 2 : 3)) { const q = r.sjanse(.5) ? r.bland(l) : l.map((x, i) => i === and.length % N ? r.av(G0.filter(y => !l.includes(y))) : x); if (![l, ...and].some(z => z.join() === q.join())) and.push(q); } const i = r.av(["klarinett", "piano", "fiolin"]); return r.sjanse(.55) ? { type: "valg", sp: "Hvilket grafisk partitur passer til lyden?", hor: glyd(l, i), hortekst: gtekst(l), svar: { f: gkort(l), t: "" }, feil: and.map(x => ({ f: gkort(x), t: "" })), hint: "Tiden går mot høyre. Lyst er øverst, dypt er nederst. Hva skjer først?", losning: { t: gtekst(l), f: gpart(l) } } : lytteto(r, "Hvilken lyd passer til partituret?", [l, ...and.slice(0, 2)].map(x => [glyd(x, i), gtekst(x)]), "Tiden går mot høyre. Lyst er øverst, dypt er nederst.", nv => `**${nv}:** ${gtekst(l)}`, { fig: gpart(l) }); },
    // Hva er gjort med opptaket?
    L: (n, r) => { const m = r.av([["C4", "E4", "A4", "D5"], ["E4", "D4", "A4", "G4"], ["G4", "C5", "H4", "E4"], ["A4", "F4", "C5", "E4"], ["D4", "G4", "E4", "H4"]]), i = r.av(["klokkespill", "marimba", "piano"]), S = (l, d = 1) => ({ n: l.map((x, k) => x + ":" + (k === l.length - 1 ? 2 * d : d)).join(" "), i, bpm: 132 }), T0 = l => l.map(T5).join(", "), o8 = (l, d) => l.map(x => oktN(x, d)); const U = [["Spilt baklengs", { n: [...m].reverse().map((x, k) => x + (k ? ":1" : ":2")).join(" "), i, bpm: 132 }, `${T0([...m].reverse())}. Første tone er lang.`], ["Halv fart på bånd", S(o8(m, -1), 2), `${T0(o8(m, -1))}. Hver tone varer dobbelt så lenge som i originalen.`], ["Dobbel fart på bånd", S(o8(m, 1), .5), `${T0(o8(m, 1))}. Hver tone varer halvparten så lenge som i originalen.`], ["Klippet: siste tone er borte", { n: m.slice(0, 3).map(x => x + ":1").join(" ") + " r:2", i, bpm: 132 }, `${T0(m.slice(0, 3))}.`], ["Loopet: de to første tonene gjentas", { n: [...m.slice(0, 2), ...m.slice(0, 2), ...m.slice(0, 2)].map(x => x + ":1").join(" "), i, bpm: 132 }, `${T0([...m.slice(0, 2), ...m.slice(0, 2), ...m.slice(0, 2)])}.`]], k = r.trekk(U, n < 4 ? 3 : 4); return { type: "valg", sp: "Hva er gjort med opptaket?", hor: [S(m), k[0][1]], hornavn: ["Original", "Bearbeidet"], hortekst: `Original: ${T0(m)}. Bearbeidet: ${k[0][2]}`, svar: k[0][0], feil: k.slice(1).map(x => x[0]), hint: "Sammenlign første og siste tone, lengden og hvor lyst det klinger.", losning: `**${k[0][0]}.** Originalen er ${T0(m)}. Du hører ${k[0][2]}` }; },
    // Terningen komponerer
    B: (n, r) => { const k = r.trekk([0, 1, 2, 3, 4, 5], n < 3 ? 3 : 4), kast = k.map(x => TERN[x][0]), ekstra = n > 3 && r.sjanse(.6), t = k.map(x => TERN[x][1]), l = ekstra ? [...t].reverse() : t; return { type: "klaviatur", sp: `Regelen er: ${TERN.map(([a, b]) => `**${a}** = ${T5(b)}`).join(", ")}.\n\nTerningen viser **${kast.join(" – ")}**.${ekstra ? " Spill melodien **baklengs**." : " Spill melodien."}`, svar: l, oktav: false, fra: "C4", til: "C5", hint: ekstra ? "Skriv opp tonene først, og les dem fra høyre mot venstre." : "Finn ett kast om gangen i regelen.", losning: `Kastene gir ${t.map(T5).join(" – ")}.${ekstra ? ` Baklengs: **${l.map(T5).join(" – ")}**.` : ""} Tilfeldigheten valgte tonene, men du bestemte hvilke som var mulige.` }; },
    // Løkker som møtes
    H: (n, r) => { const v = r.hel(0, 2), sfd = (a, b) => b ? sfd(b, a % b) : a; if (v === 0) { const [a, b] = r.trekk(n < 4 ? [2, 3, 4, 5, 6] : [4, 5, 6, 7, 8, 9], 2), m = a * b / sfd(a, b); return { type: "tall", sp: `To løkker starter samtidig. Den ene er **${a} slag**, den andre **${b} slag**. Hvor mange slag går det før begge begynner på nytt **samtidig**?`, svar: m, enhet: "slag", hint: "Skriv opp når hver løkke starter, og finn det første felles tallet.", losning: `Starter: ${[1, 2, 3].map(x => a * x).join(", ")} … og ${[1, 2, 3].map(x => b * x).join(", ")} … Det første felles tallet er **${m}**.`, hvis: m !== a * b ? { [a * b]: `De møtes før det. Finn det minste tallet både ${a} og ${b} går opp i.` } : {} }; } if (v === 1) { const d = r.av([4, 6, 8, 10, 12]), f = r.av([220, 440, 880]); return r.sjanse(.5) ? { type: "tall", sp: `Et båndopptak varer i **${d} sekunder**. Du spiller det i **halv fart**. Hvor lenge varer det nå?`, svar: 2 * d, enhet: "s", hint: "Halv fart betyr at alt tar lengre tid.", losning: `Halv fart gir dobbelt så lang tid: **${2 * d} sekunder**. Lyden blir samtidig en oktav dypere.`, hvis: { [d / 2]: "Det er dobbel fart." } } : { type: "tall", sp: `En tone på **${f} Hz** er tatt opp på bånd. Båndet spilles i **dobbel fart**. Hvilken frekvens hører du?`, svar: 2 * f, enhet: "Hz", hint: "Bølgene kommer dobbelt så tett.", losning: `Dobbel fart gir dobbelt så mange svingninger: **${2 * f} Hz**, en oktav høyere.`, hvis: { [f / 2]: "Det er halv fart." } }; } const m = r.av(["x.x.xx..", "xx.x..x.", "x..xx.x.", "xxx.x.x."]), k = n < 4 ? 1 : r.hel(1, 3), forsk = s => s.slice(k) + s.slice(0, k); return { type: "trommebrett", sp: `Den høye treblokka spiller et mønster. Den lave spiller **det samme**, men **${k} ${k === 1 ? "rute" : "ruter"} tidligere**. Det som faller ut foran, kommer inn igjen bakerst. Lag den lave stemmen.`, svar: { treblokkhoy: m, treblokklav: forsk(m) }, start: { treblokkhoy: m }, puls: 2, bpm: 96, hint: `Flytt alle slagene ${k} til venstre.`, losning: `Mønsteret er på rute ${og([...m].map((c, i) => c === "x" ? String(i + 1) : "").filter(Boolean))}. Forskjøvet blir det rute ${og([...forsk(m)].map((c, i) => c === "x" ? String(i + 1) : "").filter(Boolean))}. Slik oppstår nye rytmer av ett eneste mønster.` }; },
    D: (n, r) => { const [t, sv, f, l] = r.av([["Et verk består av en liten høyttaler i hver etasje i en trappeoppgang. De spiller hver sin tone.", "At du komponerer rekkefølgen med føttene", ["At du må lese noter for å gå opp", "At verket bare finnes på papir"], "Publikum velger veien og tempoet selv."], ["Femti personer får beskjed om å synge en valgfri tone så lenge de klarer på ett pust.", "Klangen bestemmes av hvem som er der", ["Alle må synge samme tone", "Det er en konkurranse med én vinner"], "Regelen er enkel, og resultatet blir nytt hver gang."], ["En kunstner spiller inn lyden av en isbre som smelter, og setter den i et varmt rom.", "Lyden forteller om et sted og en sak", ["Lyden er valgt fordi den er i dur", "Verket handler om hvordan mikrofoner virker"], "Valget av lyd og sted gir mening sammen. Du kan lese verket som en kommentar til klimaet."], ["Et stykke er skrevet for tolv radioer som står på hver sin kanal.", "Ingen kan vite hvordan framføringen blir", ["Komponisten har skrevet alle ordene som sies", "Radioene må være like gamle"], "Det som sendes akkurat da, blir musikken. John Cage laget et slikt verk i 1951."], ["En klangflate ligger i ti minutter og skifter så langsomt at du knapt merker det.", "Oppmerksomheten vår er en del av verket", ["Noe er galt med avspillingen", "Verket egner seg bare til dans"], "Når lite skjer, begynner du å høre inn i lyden."]]); return { type: "valg", sp: `${t}\n\nHva er det viktigste poenget i verket?`, svar: sv, feil: f, hint: "Hva er bestemt på forhånd, og hva er åpent?", losning: l }; },
    R: rekkene(`
345 # Du skal lage et stykke av opptak fra skolen. Sett i en fornuftig rekkefølge. # Lytte og velge et sted|Ta opp mange korte lyder|Høre gjennom og velge de beste|Klippe og forme lydene|Sette dem sammen og bestemme slutten # Kan du klippe noe du ikke har tatt opp?`)
  })
});
/* ---------- Valg: begrunn det du skaper ---------- */
const valQ = lesQ(`
12 # Hva er et **musikalsk valg**? # Noe du bestemmer fordi du vil oppnå en virkning # En feil du ikke får rettet|Det første som dukker opp i programmet|En regel alle må følge # Tempo, instrument, form, stillhet: Alt du kunne gjort annerledes, er et valg. # Kunne du gjort det på en annen måte?
12 # Hva er en god **begrunnelse**? # Den sier hva du gjorde, og hvilken virkning du ville ha # Den sier at alle likte det|Den sier hvor lang tid det tok|Den sier at du var heldig # «Jeg lot fløyta spille alene, så slutten føles ensom.» Da kan andre høre etter om det virker. # Bruk ordet «så» eller «fordi».
12 # Du viser en låt til klassen. Hvilket spørsmål gir deg mest å arbeide videre med? # «Hvor merket du at stemningen skiftet?» # «Likte du den?»|«Er den ikke bra?»|«Hvor mange toner er det?» # Et åpent spørsmål om noe bestemt gir svar du kan bruke. # Hvilket spørsmål kan ikke besvares med ja eller nei?
12 # Hva er en **skisse** i skapende arbeid? # Et uferdig forsøk som viser en idé # Den ferdige utgaven|En tegning av et instrument|En regel for hvor lang låta må være # Skisser er til for å prøves og kastes. # Hva kan du lage på to minutter?
123 # Du vil at slutten skal føles **uavklart**. Hvilket grep passer? # Stoppe på dominanten, uten å gå hjem # Avslutte på tonika med et sterkt slag|Gjenta refrenget en gang til|Spille en lang, rolig grunntone # Dominanten vil videre. Når den ikke får det, henger spørsmålet i lufta. # Hvilken akkord føles ikke som hjemme?
123 # Du vil at en melodi skal virke **fjern og drømmende**. Hvilket grep passer? # Svak styrke, lange toner og mye klang # Korte, sterke toner uten klang|Hurtig tempo med skarptromme|Mange stemmer som roper # Klang skyver lyden bakover, og lange toner demper pulsen. # Hvordan låter noe som er langt borte?
123 # Du vil at publikum skal bli **overrasket**. Hva må du gjøre først? # Få dem til å vente noe bestemt # Spille så sterkt du kan hele tiden|Forklare overraskelsen på forhånd|Begynne med det uventede # Gjenta et mønster to eller tre ganger, og bryt det. # Kan noe være uventet hvis du ikke venter noe?
123 # Hva er fordelen med å lage **to utgaver** av samme del? # Du kan sammenligne og velge med øret # Du får dobbelt så lang låt|Du slipper å bestemme deg|Den ene er alltid feil # Det er lettere å høre hva du vil når du har noe å velge mellom. # Når vet du at noe er best?
234 # En elev sier: «Jeg valgte moll fordi moll er trist.» Hvordan kan begrunnelsen bli sterkere? # Si hva mollen gjør sammen med tempo, register og tekst # Si at alle tristeste sanger går i moll|Bytte ut ordet trist med et vanskeligere ord|La være å begrunne # Moll er ikke alltid trist. Mange danser går i moll. Virkningen kommer av flere valg sammen. # Finnes det muntre stykker i moll?
234 # Dere er fire i gruppa og uenige om introen. Hva er den mest faglige måten å bestemme på? # Lage begge utgavene og prøve dem mot målet for låta # La den som roper høyest, velge|Kaste mynt hver gang|Bruke begge samtidig # Da snakker dere om virkningen og ikke om hvem som vinner. # Hva skal introen gjøre?
234 # Hva mener kunstnere med å **«drepe yndlingene sine»**? # Ta bort en god idé som ikke tjener helheten # Slette låta du liker best|Kritisere en annens låt|Slutte å spille instrumentet ditt # Den fine gitarsoloen kan bli en ny låt. Her stopper den bare fortellingen. # Hva gjør du med noe bra som ikke passer inn?
234 # Hvorfor er **gjentakelse** et virkemiddel og ikke bare latskap? # Den lar lytteren kjenne igjen og vente # Den gjør låta kortere|Den sparer papir|Den gjør at ingen må øve # For lite gjentakelse gir rot. For mye uten variasjon gir kjedsomhet. # Hva gjør at du kan synge med på et refreng andre gang?
345 # Læreren spør: «Hvorfor er broen så lang?» Hvilket svar viser best **refleksjon**? # «Den skulle bygge spenning, men jeg hører at den mister kraft etter fire takter» # «Fordi jeg hadde flere takter igjen»|«Broer skal være lange»|«Jeg vet ikke, det ble bare sånn» # Refleksjon er å sammenligne det du ville, med det du faktisk hører. # Hvem sammenligner målet med resultatet?
345 # Du lager musikk til en film om en flukt. Du velger **stillhet** i stedet for dramatisk musikk. Hva kan begrunnelsen være? # Stillheten lar pust og skritt bli skremmende nære # Det var ikke tid til å lage noe|Musikk er forbudt i dokumentarer|Stillhet er alltid best i film # Dramatisk musikk kan fortelle publikum hva de skal føle. Stillhet lar dem kjenne etter selv. # Hva hører vi når musikken er borte?
345 # Hva er forskjellen på **inspirasjon** og **kopi** når du begrunner et valg? # Du bruker en idé eller et virkemiddel, men lager egne toner # Du bytter ut én tone i melodien|Du oppgir ikke hvor det kommer fra|Du kopierer bare refrenget # «Jeg ville ha samme type lang oppbygging» er inspirasjon. Samme melodi er kopi. # Kan man eie en måte å bygge spenning på?
345 # Hvorfor kan det være lurt å bestemme **hva musikken ikke skal være**? # Det gjør valgene færre og retningen tydeligere # Det gjør at ingen kan kritisere den|Det er påkrevd i læreplanen|Da slipper du å lytte # «Ikke pent. Ikke trist. Ikke kjapt.» Da er det lettere å kjenne igjen det riktige. # Hvordan velger du blant tusen lyder?
45 # To elever har brukt samme virkemiddel, og bare den ene får det til å virke. Hva er den mest sannsynlige grunnen? # Sammenhengen rundt er ulik # Den ene har finere instrument|Virkemidler virker bare én gang|Den ene har skrevet lengre begrunnelse # En pause virker når noe har vært i gang. Et sterkt slag virker etter noe svakt. # Hva må komme før en pause for at den skal merkes?
45 # Du får beskjed om at refrenget ditt er «kjedelig». Hva er det klokeste første steget? # Spør hva de hørte, og hvor de falt av # Slett refrenget med en gang|Forklar at de tar feil|Skru det opp # Tilbakemeldinger beskriver en opplevelse. Du må finne årsaken selv. # Vet du hva «kjedelig» betyr for dem?`);
const valP = lesP(`
12 # Et valg kan begrunnes med virkningen det har # Et valg kan ikke forklares, bare føles
12 # Du kan endre mening underveis # Et valg er endelig når du har tatt det
123 # Å ta bort noe er også et valg # Bare det du legger til, er et valg
123 # Fagord gjør det lettere å være presis # Fagord gjør begrunnelsen mindre personlig og derfor dårligere
234 # Samme virkemiddel kan gi ulik virkning i to låter # Et virkemiddel virker likt i alle låter
234 # Tilfeldige funn kan bli bevisste valg når du beholder dem # Alt som skjer tilfeldig, må slettes
345 # Du kan være uenig med mottakeren og fortsatt lære av hen # Mottakeren har alltid rett
345 # Det er lov å begrunne et valg med kulturen eller sjangeren du arbeider i # Sjanger har ingenting med valgene å gjøre`);
const valK = kurvene(["Sier bare hva", "Sier hva og hvorfor", "Smak uten grunn"], `
0 # Jeg brukte piano og bass. # Vi får ikke vite hva det skulle gjøre.
0 # Tempoet er 80. # Et faktum, men ingen grunn.
0 # Låta har tre vers og to refrenger. # Dette er form, ikke begrunnelse.
0 # Vi spilte inn sangen til slutt. # Rekkefølge, ikke begrunnelse.
1 # Jeg tok bort trommene, så stemmen blir alene. # Grepet og virkningen er med.
1 # Vi gikk opp en tone for å løfte siste refreng. # Målet er tydelig.
1 # Bassen ligger på én tone, slik at uroen aldri slipper. # Virkningen er forklart.
1 # Pausen kommer før det viktigste ordet, så alle hører det. # Grepet har et formål.
1 # Fela får svare stemmen, for sangen handler om to som snakker sammen. # Valget henger sammen med innholdet.
2 # Trommelyden er rå, rett og slett. # Vi vet hva du liker, men ikke hvorfor den passer.
2 # Piano er mye finere enn gitar. # En smakssak uten forklaring.
2 # Refrenget er bare best. # Hva er det som virker?
2 # Den lyden er kul. # Hva gjør den i låta?`, { sp: "Hva slags utsagn er det?", en: t => `«${t}»\n\nHva slags utsagn er det?`, alle: k => ({ "Sier bare hva": "Hvilke utsagn sier bare **hva** som er gjort?", "Sier hva og hvorfor": "Hvilke utsagn sier både **hva** og **hvorfor**?", "Smak uten grunn": "Hvilke utsagn er **smak** uten grunn?" })[k], hint: "Se etter ord som «så», «for» og «slik at»." });
const valB = begreper(`
kontrast # to deler som er tydelig ulike
variasjon # noe kjent som kommer tilbake litt endret
register # hvor lyst eller dypt noe ligger
tekstur # hvor tett eller tynt lydbildet er
artikulasjon # hvordan toner henger sammen eller skilles
dynamikk # forskjeller i styrke
motiv # en kort musikalsk idé
kriterium # noe du måler resultatet mot
refleksjon # å sammenligne målet med det du hører
sekvens # et motiv som gjentas på et nytt trinn # 2345
omvending # motivet speilvendt: opp blir ned # 345`);
const valF = egen(`
45 # Tenk på noe du har laget: en låt, en beat, en dans eller et lydspor. Velg **tre** valg du tok, og begrunn dem. # Jeg har nevnt tre konkrete valg|Hvert valg har en virkning|Jeg har sagt ett sted jeg er usikker # Jeg lot introen være bare hi-hat, så folk skulle lure på hvor pulsen var. Bassen kommer først etter åtte takter, for da kjennes den. Jeg brukte min egen stemme i stedet for en ferdig lyd, fordi teksten er personlig. Jeg er usikker på slutten. Den bare stopper, og jeg vet ikke om det virker som et valg. # 45
45 # Du skal lage 20 sekunder musikk til en dør som åpnes sakte i et tomt hus. Beskriv **to** ulike løsninger, og velg én av dem med begrunnelse. # Løsningene er tydelig ulike|Jeg har brukt fagord om lyd|Valget er begrunnet # Løsning 1: en dyp drone som vokser, med en lys, ustø tone oppå. Løsning 2: helt stille, bare en klokke som tikker og stopper. Jeg velger 2. Droner er brukt så mye i skumle filmer at publikum vet hva som kommer. Når klokka stopper, lytter alle, og da trenger døra bare å knirke. # 45`);
// Versjoner: ett grep endret. [navn, stykke, hva du hører]
const VMEL = [["C", [1, 2, 3, 5, 3, 2, 1]], ["G", [5, 3, 4, 2, 3, 2, 1]], ["F", [3, 4, 5, 6, 5, 3, 1]], ["C", [1, 3, 5, 6, 5, 4, 3]], ["D", [5, 6, 5, 3, 2, 3, 1]]];
const versjoner = r => { const [K, l] = r.av(VMEL), i = r.av(["floyte", "klarinett", "piano"]), t = l.map(x => trinnT(K, x)), B = 100, S = (n, o = {}) => ({ n, i, bpm: B, ...o }), d = [1, 1, 1, 1, 1, 1, 2], nt = (q, f = 1, s = "") => q.map((x, k) => x + ":" + d[k] * f + s).join(" "); const mk = t.map((x, k) => [3, 6, 7].includes(l[k]) ? flytt1(x, -1) : x), nyi = r.av(["trompet", "fiolin", "marimba"]), byt = d.map((x, k) => [1.5, .5, 1, 1.5, .5, 1, 2][k]); const T0 = q => q.map(T5).join(", "); return { ref: S(nt(t)), reft: `${T0(t)}, spilt av ${F.mus.INSTRUMENT[i].navn} i ${B} slag i minuttet, jevne toner og middels styrke`, V: [["Dur er byttet til moll", S(nt(mk)), `Tonene er ${T0(mk)}. Alt annet er likt.`, l.some(x => [3, 6, 7].includes(x))], ["Tempoet er satt ned", S(nt(t), { bpm: 60 }), "Tonene er de samme, men det er 60 slag i minuttet."], ["Melodien er flyttet en oktav ned", S(nt(t.map(x => oktN(x, -1)))), `Tonene er ${T0(t.map(x => oktN(x, -1)))}. Alt annet er likt.`], ["Et annet instrument spiller", { ...S(nt(t)), i: nyi }, `Tonene er de samme, men du hører ${F.mus.INSTRUMENT[nyi].navn}.`], ["Tonene er korte og adskilte", S(t.map((x, k) => `${x}:.25 r:${d[k] - .25}`).join(" ")), "Tonene er de samme og begynner på samme sted, men det er en liten stillhet mellom hver."], ["Rytmen er ujevn", S(t.map((x, k) => x + ":" + byt[k]).join(" ")), "Tonene er de samme, men de er lange og korte om hverandre."], ["Styrken vokser hele veien", S("pp " + t.slice(0, 2).map((x, k) => x + ":" + d[k]).join(" ") + " mp " + t.slice(2, 4).map(x => x + ":1").join(" ") + " f " + t.slice(4, 6).map(x => x + ":1").join(" ") + " ff " + t[6] + ":2"), "Tonene er de samme, men de begynner svakt og blir sterkere og sterkere."]].filter(x => x[3] !== false) }; };
const FORM10 = [["en bris som så vidt rører gresset", { n: "pp E4:3 G4:3 F4:3 A4:3 G4:6", i: "floyte", bpm: 72 }, "Svake, lange toner i fløyte, 72 slag i minuttet."], ["en jakt gjennom byen", { bpm: 168, spor: [{ n: "A2:.5 A2:.5 C3:.5 A2:.5 D3:.5 A2:.5 C3:.5 A2:.5 A2:.5 A2:.5 C3:.5 A2:.5 E3:.5 D3:.5 C3:.5 A2:.5", i: "synthbass" }], tr: { basstromme: "x...x...x...x...", hihat: "x.x.x.x.x.x.x.x." } }, "Korte, dype toner på hvert halve slag med trommer, 168 slag i minuttet."], ["en høytidelig inngang til en seremoni", { bpm: 72, spor: [{ n: "f C4+E4+G4:2 F4+A4+C5:2 G4+H4+D5:2 G4+C5+E5:2", i: "messing" }], tr: { basstromme: "x.......x......." } }, "Sterke durakkorder i messing, 72 slag i minuttet, med en tromme på hvert andre slag."], ["en liten mus som lister seg", { n: "p C6:.25 r:.75 D6:.25 r:.75 C6:.25 r:.75 E6:.25 r:.75 D6:.25 r:1.75", i: "piccolo", bpm: 96 }, "Svake, svært korte og lyse toner med luft mellom, i piccolofløyte."], ["et tungt maskinrom", { bpm: 84, spor: [{ n: "ff C2:1 r C2:1 r C2:1 r C2:1 r", i: "synthbass" }], tr: { basstromme: "x.......x.......", tamlav: "....x.......x..." } }, "Sterke, dype slag annenhver gang i bass og gulvtam, 84 slag i minuttet."]];
tiende({
  id: "mu10-valg", navn: "Begrunn valgene dine", ikon: "🧭", kap: "Skape og produsere", om: "Hva ville du, hva gjorde du, og virker det?",
  forklar: () => { const S = (n, i, bpm) => ({ n, i, bpm }); return [
    { t: "Hør den samme melodien tre ganger. Ingen toner er byttet ut, men valgene rundt er ulike.\n\nFinn ett ord for hver av dem.", f: F.lyder([S("G4 A4 H4 D5 C5 A4 G4:2", "piano", 92), S("pp G4:2 A4:2 H4:2 D5:2 C5:2 A4:2 G4:4", "floyte", 80), S("f G4:.5 A4:.5 H4:.5 D5:.5 C5:.5 A4:.5 G4:1", "trompet", 132)], { navn: ["Utgave 1", "Utgave 2", "Utgave 3"] }) },
    { t: "**Alt du kunne gjort annerledes, er et valg.** Her er knappene du kan skru på:", f: F.tabell([["Valg", "Fra", "Til"], ["Tempo", "langsomt", "raskt"], ["Register", "dypt", "lyst"], ["Dynamikk", "svakt", "sterkt"], ["Tekstur", "tynt", "tett"], ["Artikulasjon", "bundet", "kort"], ["Klangfarge", "varm", "skarp"]]) },
    { t: "**Tre ledd i en begrunnelse:**\n\n**Mål:** Hva skal den som hører, oppleve?\n**Grep:** Hva gjorde du?\n**Virkning:** Hva skjer når du hører det?\n\n«Slutten skulle føles ensom. Jeg lot fløyta spille alene. Når bassen forsvinner, mister melodien gulvet.»", f: F.flyt(["mål", "grep", "virkning", "lytt på nytt"], { ring: true }) },
    { t: "**Vanlig feil:** «Jeg valgte moll fordi moll er trist.» Mange raske danser går i moll. Det er *summen* av valg som gir virkningen.\n\nHør: Begge går i moll.", f: F.lyder([S("A4:.5 H4:.5 C5:.5 A4:.5 E5:.5 D5:.5 C5:.5 H4:.5 A4:.5 C5:.5 E5:.5 C5:.5 A4:1 A4:1", "klarinett", 144), S("p A4:3 G4:1 E4:4 F4:3 E4:1 A3:4", "cello", 60)], { navn: ["Moll 1", "Moll 2"] }) },
    { t: "**Prøv mot målet.** Lag to utgaver og hør dem etter hverandre. Spør andre om noe bestemt: «Hvor merket du at det skiftet?» Da får du svar du kan bruke.\n\nTa bort én ting. Savner du den ikke, var den ikke nødvendig." },
    { t: "**Tilfeldigheter teller også.** Mange gode grep begynner som uhell. Det blir et valg når du hører at det virker, og bestemmer deg for å beholde det." },
    { t: "**Din tur:** Spill fire toner, og lag to utgaver: én som passer til en solrik morgen, og én som passer til en tom gate om natten. Skriv én setning om hver: «Jeg gjorde … så det skulle …»", f: F.klaver({ fra: "C4", til: "C5", navn: true, spill: true }) }
  ]; },
  oppgave: blanding(["QQKLPO", "QKLMPOR", "QKLMSOPT", "QKLSMTPN", "QLSNTPMFF"], {
    Q: spm(valQ, "Tenk på målet, grepet og virkningen."), P: sanne(valP, "Tenk på noe du har laget selv."), K: (n, r) => valK[r.av(["s", "v", "f"])](n, r), O: (n, r) => valB[r.av(["p", "o", "h"])](n, r), F: valF,
    L: (n, r) => { const v = versjoner(r), k = r.trekk(v.V, n < 3 ? 3 : 4); if (n > 3 && r.sjanse(.5)) { const [a, b] = k; const [sp, sv] = [`Den ene utgaven er endret slik: **${a[0].toLowerCase()}**. Hvilken?`, 0]; return lytteto(r, sp, [[a[1], a[2]], [b[1], b[2]], [v.ref, `${stor1(v.reft)}.`]], "Hør hver utgave to ganger. Følg én ting om gangen.", nv => `**${nv}.** ${a[2]}`); } return { type: "valg", sp: "Utgave 2 er endret på **ett** punkt. Hvilket?", hor: [v.ref, k[0][1]], hornavn: ["Utgave 1", "Utgave 2"], hortekst: `Utgave 1: ${v.reft}. Utgave 2: ${k[0][2]}`, svar: k[0][0], feil: k.slice(1).map(x => x[0]), hint: "Sjekk én ting om gangen: tonene, tempoet, lengden, styrken og klangen.", losning: `**${k[0][0]}.** ${k[0][2]}` }; },
    M: (n, r) => { const l = r.trekk(FORM10, n < 4 ? 2 : 3), a = l[0]; return lytteto(r, `Du skal lage musikk til **${a[0]}**. Hvilken skisse passer best?`, l.map(x => [x[1], x[2]]), "Tenk på fart, tyngde og hvor lyst det er.", nv => `**${nv}:** ${a[2]} Det passer til ${a[0]}. En annen løsning kan også virke, hvis du kan begrunne den.`); },
    // Bygg en begrunnelse
    S: (n, r) => { const l = r.trekk([["Publikum skal føle at noe er galt", "en lav, uren tone ligger under melodien", "stemningen blir utrygg uten at noe skjer"], ["Refrenget skal kjennes stort", "verset har bare stemme og bass", "forskjellen gjør at refrenget vokser"], ["Teksten skal være lett å oppfatte", "komp og kor hviler under de viktige ordene", "ordene står alene i lydbildet"], ["Dansen skal få hoppe", "trommene stopper i ett slag før hvert hopp", "landingen treffer sammen med slaget"], ["Slutten skal minne om starten", "samme motiv kommer tilbake, men bare i fløyte", "lytteren kjenner det igjen, og sirkelen lukkes"], ["Låta skal føles utålmodig", "melodien begynner før slaget hele veien", "musikken lener seg framover"], ["Stedet skal høres stort og tomt ut", "få toner og lang romklang", "hver lyd får henge igjen i rommet"]], 3); if (r.sjanse(.5)) return { type: "par", sp: "Hvilket **grep** passer til målet?", par: l.map(x => [x[0], x[1]]), hint: "Les målet, og spør hva som kan gi akkurat den virkningen.", losning: l.map(x => `**${x[0]}:** ${x[1]}. Virkning: ${x[2]}.`).join("\n") }; return { type: "rekke", sp: "Sett begrunnelsen i rekkefølge: **mål – grep – virkning**.", svar: [`${l[0][0]}.`, `Derfor: ${l[0][1]}.`, `Da skjer dette: ${l[0][2]}.`], hint: "Begynn med det du vil oppnå.", losning: `Målet: ${l[0][0].toLowerCase()}. Grepet: ${l[0][1]}. Virkningen: ${l[0][2]}.` }; },
    // Utvikle motivet
    T: (n, r) => { const m = r.av([[1, 2, 3], [3, 2, 1], [1, 3, 2], [2, 1, 3], [1, 2, 4], [3, 1, 2]]), v = r.av(n < 4 ? ["sek", "bak"] : ["sek", "bak", "omv"]), K = "C", t = q => q.map(x => trinnT(K, x + (v === "omv" ? 3 : 0))), a = m.map(x => x), b = v === "sek" ? a.map(x => x + 1) : v === "bak" ? [...a].reverse() : a.map(x => 2 * a[0] - x); const A = v === "omv" ? a.map(x => trinnT(K, x + 3)) : a.map(x => trinnT(K, x)), B = v === "omv" ? b.map(x => trinnT(K, x + 3)) : b.map(x => trinnT(K, x)); if (B.some(x => midi(x) < 57) || A.join() === B.join()) return valB.p(n, r); return { type: "klaviatur", sp: `Motivet er **${A.map(T5).join(" – ")}** i C-dur. ${{ sek: "Lag en **sekvens**: samme form, men ett trinn høyere i skalaen.", bak: "Spill det **baklengs**.", omv: "Spill **omvendingen**: Begynn på samme tone. Går motivet opp, går du like mange trinn ned, og motsatt." }[v]}`, svar: B, oktav: false, fra: B.some(x => midi(x) < 60) ? "G3" : "C4", til: "C5", hint: { sek: "Flytt hver tone til neste hvite tangent.", bak: "Les tonene fra høyre mot venstre.", omv: "Tell trinnene fra første tone, og gå motsatt vei." }[v], losning: `**${B.map(T5).join(" – ")}.** ${{ sek: "Lytteren kjenner igjen formen, men musikken har flyttet seg.", bak: "Samme toner, ny retning.", omv: "Speilbildet beholder rytmen og avstandene." }[v]}` }; },
    R: rekkene(`
234 # Slik kan du prøve et valg. Sett i rekkefølge. # Bestemme hva delen skal gjøre|Lage to ulike utgaver|Høre dem etter hverandre|Velge den som treffer målet best|Skrive ned hvorfor # Hva må du vite før du kan velge?`),
    // Passasje: en arbeidslogg
    N: (n, r) => { const [nv, a, b] = r.av([["Alida", "fiolin", "bratsj"], ["Jonas", "synth", "gitar"], ["Mathea", "trompet", "saksofon"], ["Elias", "piano", "orgel"]]); return { passasje: { tittel: `Fra loggen til ${nv}`, tekst: F.kilde(`**Mandag:** Låta skal handle om å vente. Jeg la en ${a}tone under hele verset, og ingenting annet skjer. Det virker.\n\n**Onsdag:** Refrenget var for likt. Jeg byttet til ${b} og la melodien en oktav opp, så ventingen brytes.\n\n**Torsdag:** Vennene mine sa at slutten var forvirrende. Jeg tror de har rett. Den siste akkorden er dominanten, og det var meningen, men den kommer for brått. Jeg vil prøve å la den ligge i fire takter.`, { slag: "dagbok", tittel: "Arbeidslogg", tenkt: true }) }, deler: [{ type: "valg", sp: "Hva er **målet** med låta?", svar: "Lytteren skal kjenne på det å vente", feil: ["Låta skal være så kort som mulig", `Folk skal lære hvordan ${b} låter`, "Slutten skal være munter"], hint: "Se på mandagen.", losning: "Alt annet i loggen prøves mot dette målet." }, { type: "valg", sp: "Hvilket grep skaper kontrast i refrenget?", svar: "Nytt instrument og lysere register", feil: ["Saktere tempo", "Ny tekst på et annet språk", "Stillhet i fire takter"], hint: "Se på onsdagen.", losning: `Melodien går en oktav opp, og ${b} tar over.` }, { type: "valg", sp: "Hva viser torsdagen?", svar: "Hen bruker responsen uten å gi opp ideen sin", feil: ["Hen er uenig og endrer ingenting", "Hen kaster hele låta", "Hen lar vennene bestemme alt"], hint: "Hva beholdes, og hva endres?", losning: "Den uavklarte slutten beholdes, men den skal komme tydeligere fram. Det er refleksjon: mål, resultat og et nytt forsøk." }] }; }
  })
});
/* ---------- Norge: musikk og nasjon ---------- */
const norQ = lesQ(`
12 # Hva mener vi med at musikk kan være **nasjonsbyggende**? # Den hjelper folk å kjenne seg som ett folk # Den brukes når man bygger hus|Den må være skrevet av staten|Den kan bare spilles på militære fester # På 1800-tallet hadde Norge egen grunnlov, men felles konge med Sverige. Mange lette etter noe som var norsk, og fant folkemusikken. # Hva skjer med en folkemengde som synger det samme?
12 # Når ble «Ja, vi elsker» sunget offentlig for første gang? # 17. mai 1864 # 17. mai 1814 ~ Da ble Grunnloven vedtatt, 50 år tidligere.|7. juni 1905 ~ Da ble unionen med Sverige oppløst.|8. mai 1945 ~ Da ble Norge fritt etter krigen. # Et mannskor sang den på Eidsvoll da Grunnloven fylte 50 år. Offisiell nasjonalsang ble den først ved et vedtak i Stortinget i 2019. # Grunnloven fylte 50 år.
12 # Hva gjorde **Ludvig Mathias Lindeman** på 1800-tallet? # Skrev ned og ga ut flere hundre folketoner # Spilte hardingfele i Amerika|Bygde det første studioet i Norge|Skrev teksten til «Ja, vi elsker» ~ Det gjorde Bjørnstjerne Bjørnson. # Samlingen «Ældre og nyere norske Fjeldmelodier» kom fra 1853. Komponister som Grieg fant stoff i den. # Hvordan kunne komponister i byen lære melodier fra bygdene?
12 # Hva skjedde da **Myllarguten** og **Ole Bull** spilte sammen i Christiania i januar 1849? # Slåttene kom inn i konsertsalen # Hardingfela ble forbudt|Myllarguten sluttet å spille|De ble uvenner om noter # Myllarguten kom fra Telemark og spilte på gehør. Publikum i hovedstaden hørte nå bygdemusikken som kunst. # Hvor hadde folk hørt slåtter før?
123 # Under krigen måtte norske jazzband kalle musikken **«rytmemusikk»**. Hvorfor? # Okkupantene ville ikke ha engelske og amerikanske navn # Jazz var ikke oppfunnet ennå|Musikerne syntes ordet var stygt|Ordet jazz var vernet av en artist # Engelske titler var forbudt. Musikken levde videre under nye navn. # Hvem styrte Norge, og hvem var de i krig med?
123 # Hva kjennetegnet **visebølgen** i 1960- og 1970-årene? # Gitar, stemme og tekster som ville si noe # Store orkestre uten sang|Elektronisk dansemusikk|Marsjer til 17. mai # Forbildene var blant andre Bob Dylan og Joan Baez. Viseklubben Dolphins i Oslo ble et samlingssted. # Hva trenger du for å stå alene på en scene med en sang?
123 # Åge Aleksandersen begynte å synge rock på **trønderdialekt** midt på 1970-tallet. Hvorfor var det nytt? # Rock var mest på engelsk, og dialekt ble sjelden brukt i populærmusikk # Dialekt var forbudt ved lov|Rock fantes ikke i Norge før|Trøndere hadde ikke hørt gitar # Dialekten ga lytterne en ny måte å kjenne seg igjen på. Senere gjorde rappere det samme. # Hvilket språk kom rocken fra?
123 # a-ha ble det første norske bandet på toppen av hitlisten i USA. Hva het låta? # «Take On Me» # «Melody A.M.» ~ Det er et album av Röyksopp.|«Sæterjentens søndag» ~ Den er av Ole Bull.|«Ulveham» ~ Den er av Gåte. # Det skjedde i 1985. Musikkvideoen, delvis tegnet, betydde mye. # Den kom ut midt på 1980-tallet.
234 # Folkeminnesamlerne på 1800-tallet valgte hva som skulle skrives ned. Hva er konsekvensen? # Vi kjenner best det samlerne syntes var norsk og verdifullt # Vi kjenner alle slåtter som har vært spilt|Slåttene ble laget av samlerne|Folk sluttet å synge da notene kom # Lokk, barnesang, nyere danser og musikk fra minoriteter ble ofte ikke tatt med. Et arkiv viser også hva noen valgte bort. # Hvem holdt i blyanten?
234 # Hvem var **Agathe Backer Grøndahl** (1847–1907)? # Pianist og komponist med rundt 250 romanser # Den første som samlet joiker|Forfatteren av «Peer Gynt» ~ Det var Henrik Ibsen.|Leder for Landskappleiken # Hun spilte blant annet i London, og var en av de mest kjente norske musikerne i sin tid. Etterpå ble hun mindre omtalt enn mennene rundt seg. # Romanser er sanger for stemme og klaver.
234 # Griegs «Slåtter» (1903) er satt for klaver etter spillet til **Knut Dahle**. Hva måtte forandres? # Understrenger og bueføring måtte bli til klavertoner # Taktarten måtte gjøres om til marsj|Slåttene måtte få tekst|Tonene måtte gjøres dypere enn noe klaver har # Johan Halvorsen skrev slåttene ned, og Grieg fant klanger på klaveret som ligner felas gnidde samklanger. # Hva kan en fele gjøre som et piano ikke kan?
234 # Hvorfor blir hardingfela ofte kalt et **nasjonalinstrument**, selv om vanlig fele var mest brukt i store deler av landet? # Fordi den ble gjort til symbol for det norske # Fordi det står i Grunnloven|Fordi alle nordmenn må lære den|Fordi vanlig fele aldri har vært brukt i Norge # Symboler velges. Hardingfela så og låt annerledes enn andre lands instrumenter. # Hva kan et land bruke for å vise at det er noe eget?
234 # Karpe vant «Årets spellemann» i 2010 og 2022. Hva kan det si om hva som er **norsk musikk**? # At det norske rommer flere bakgrunner og språk enn før # At folkemusikken er borte|At bare rap regnes som norsk|At prisen bare går til duoer # Det norske har alltid vært i endring. Valsen og trekkspillet kom også utenfra. # Hvem får være med og fortelle hvem «vi» er?
345 # Noen sier at «ekte» norsk musikk er den som er fri for **påvirkning utenfra**. Hva taler mot det? # Fela, valsen, polkaen og trekkspillet kom hit fra andre land # Ingen har reist til Norge før 1900|Norsk musikk har ingen særpreg|Alle instrumenter er funnet opp i Norge # Tradisjoner blir til når noe utenfra møter noe lokalt og får bli lenge nok. # Hvor kommer pols, vals og reinlender fra?
345 # Norsk **black metal** er blitt kjent over hele verden, men miljøet rundt 1990 var også knyttet til kirkebranner og drap. Hvordan omtaler du det faglig? # Skille mellom musikken og de få som ble dømt, og ta med begge deler # Si at alle som liker sjangeren, er kriminelle|Late som forbrytelsene ikke har skjedd|La være å nevne sjangeren # Alvoret skal være med. Det gjaldt noen få personer, og sjangeren har siden utviklet seg i mange retninger. # Hva gjør en historiker med noe ubehagelig?
345 # «Peer Gynt» fra 1876 ble et bilde på Norge for resten av verden. Hva er problemet hvis turister tror at **det** er norsk musikk i dag? # Et enkelt bilde skjuler alt annet som spilles og lages # Grieg var egentlig svensk|Stykket er ikke lenger lov å spille|Musikken er for vanskelig # Et symbol er nyttig, men det er alltid et utvalg. # Hva ser du ikke på et postkort?
345 # Hvorfor ble «Ja, vi elsker» et sterkt symbol under **okkupasjonen**? # Den ga folk et fellesskap okkupantene ikke eide # Den ble skrevet i 1940|Den handler om krigen i 1940|Den ble sunget av okkupantene # Samme sang kan få ny mening når situasjonen endrer seg. # Hva er det å synge sammen når du ikke får si det du mener?
45 # Norge har flere nasjonale minoriteter og samene som urfolk. Hva bør et kapittel om «norsk musikkhistorie» gjøre? # Vise flere tradisjoner side om side, med egne navn og egne stemmer # Bare ta med det flertallet kjenner|Slå alt sammen til én stil|Si at de andre kom senere # Nasjonsbyggingen løftet fram noe og skjøv annet til side. Historien blir riktigere når begge deler fortelles. # Hvem manglet i 1800-tallets bilde av Norge?`);
const norP = lesP(`
12 # Offisiell nasjonalsang ble «Ja, vi elsker» først i 2019 # «Ja, vi elsker» har vært offisiell nasjonalsang siden 1864
12 # Landskappleiken har vært holdt siden 1923 # Landskappleiken er en ny konkurranse fra 2000-tallet
123 # Runddanser som vals og polka kom til Norge utenfra # Vals og polka er funnet opp i Norge
123 # Dialekt har vært viktig i både norsk rock og norsk rap # Norsk rap og rock har alltid vært på bokmål
234 # En nedskrevet slått er én utøvers utgave # En nedskrevet slått er den eneste riktige utgaven
234 # Nasjonalromantikken ga et utvalgt bilde av landet # Nasjonalromantikken viste hvordan alle i landet levde
345 # Folkemusikken fra Setesdal kom på UNESCOs liste i 2019 # All norsk folkemusikk er på UNESCOs liste
345 # Et symbol kan samle noen og holde andre utenfor # Et nasjonalt symbol føles likt for alle`);
const norT = tidR(`
1849 # Myllarguten og Ole Bull spiller i Christiania
1853 # Lindeman begynner å gi ut norske «Fjeldmelodier»
1864 # «Ja, vi elsker» synges offentlig for første gang
1876 # «Peer Gynt» spilles med musikk av Grieg
1888 # Den første kappleiken for fele holdes i Bø
1903 # Griegs «Slåtter» for klaver kommer ut
1923 # Den første Landskappleiken holdes
1933 # Louis Armstrong spiller i Oslo
1961 # Moldejazz starter
1973 # Vømmøl Spellmannslag synger politiske viser på trøndersk
1985 # a-ha topper hitlisten i USA med «Take On Me»
1998 # Röyksopp blir dannet i Bergen
2010 # Karpe blir «Årets spellemann»
2019 # Folkemusikk fra Setesdal kommer på UNESCOs liste
2024 # Gåte vinner MGP med «Ulveham»`);
const norH = folkR(`
Ole Bull # var fiolinist og startet et norsk teater i Bergen i 1850
Rikard Nordraak # laget melodien til «Ja, vi elsker»
Ludvig Mathias Lindeman # samlet og ga ut folketoner fra 1853
Edvard Grieg # satte slåttene etter Knut Dahle for klaver
Myllarguten # spilte slåtter i konsertsalen i 1849
Halfdan Kjerulf # skrev romanser og «Brudeferden i Hardanger»
Kirsten Flagstad # var sopran og stjerne ved operaen i New York
Harald Sæverud # skrev «Kjempeviseslåtten» til motstandsfolk under krigen
Agathe Backer Grøndahl # var pianist og skrev rundt 250 romanser
Arne Nordheim # laget elektronisk musikk fra 1960-tallet`);
const norK = kurvene(["Bygdedans", "Runddans", "Nyere populærmusikk"], `
0 # springar # Tredelt takt og mange lokale utgaver.
0 # halling # Mest solodans, i todelt takt.
0 # gangar # En rolig pardans fra Telemark og Setesdal.
0 # pols # Tredelt, vanlig i Trøndelag og nordover.
1 # vals # Kom fra tysktalende områder rundt 1800.
1 # polka # Kom fra Böhmen på 1800-tallet.
1 # reinlender # Todelt. Navnet peker mot Rheinland.
1 # masurka # Kom fra Polen.
2 # vise med gitar på 1970-tallet # Visebølgen.
2 # dialektrap # Slo gjennom rundt år 2000.
2 # synthpop # a-ha er et eksempel fra 1980-tallet.
2 # tropisk house # Knyttet til blant andre Kygo.`, { sp: "Sorter det folk i Norge har danset og hørt på.", en: t => `Hvor hører **${t}** hjemme?`, alle: k => `Hva hører til **${k.toLowerCase()}**? Velg alle.`, hint: "Bygdedansene er eldst. Runddansene kom fra Europa på 1800-tallet." });
const norX = tekstene([
  { g: "234", tittel: "Et leserbrev fra 1850-årene (tenkt)", fig: () => F.kilde("Man har nu i vor Hovedstad kunnet høre en Bonde fra Telemarken spille paa sin Fele i den samme Sal, hvor vi ellers hører Italienernes Kunst. Nogle rystede paa Hovedet. Men mange følte, at her talte Fjeldet selv. Et Folk, som eier slig Musik, behøver ei at laane alt fra Udlandet.", { slag: "avis", tittel: "Til Redaktøren", tenkt: true }), deler: `
Hva er skribentens hovedpoeng? # Folkemusikken viser at landet har noe eget # Italiensk musikk bør forbys|Bønder bør ikke spille i byen|Fela er vanskelig å stemme # «Behøver ei at laane alt fra Udlandet» er kjernen. # Les den siste setningen.
Hva viser ordene «her talte Fjeldet selv»? # Musikken knyttes til norsk natur # Konserten var utendørs|Det var ekko i salen|Spillemannen het Fjeld # Natur og folkemusikk ble koblet sammen i nasjonalromantikken. # Er det ment bokstavelig?
Hva kan vi lære av at «Nogle rystede paa Hovedet»? # Ikke alle mente at bygdemusikk hørte hjemme i konsertsalen # Alle i salen var enige|Folk hadde vondt i nakken|Konserten ble avlyst # Synet på hva som er «fin» musikk, var i endring. # Hva betyr det å riste på hodet?` },
  { g: "345", tittel: "To syn på en folkelåt (tenkt)", fig: () => F.kilde("**Spelemannen:** Slåtten har vært spilt i dalen i to hundre år. Når den blir lagt over en dansebeat, forsvinner dansen, for ingen kan svikte til en rett takt.\n\n**Produsenten:** Jeg lærte den av bestefar. Hvis bare de på kappleiken får høre den, dør den. På klubben spør folk hvor den kommer fra.\n\n**Spelemannen:** Da må du svare dem. Skriv hvem du har den etter.", { slag: "intervju", tittel: "Samtale i en lokalavis", tenkt: true }), deler: `
Hva er de **enige** om? # At slåtten er verdt å føre videre # At slåtten bør spilles på klubb|At rytmen er uviktig|At kappleiken bør legges ned # De er uenige om måten, ikke om verdien. # Hva vil begge ta vare på?
Hva frykter spelemannen å miste? # Den levende takten som dansen følger # Penger fra strømming|Rettighetene til bestefaren|Fela si # Svikten henger sammen med takter der slagene ikke er helt like. # Hva sier hen om dansen?
Hva er spelemannens krav til slutt? # At kilden blir navngitt # At låta slettes|At beaten blir raskere|At produsenten slutter å spille # «Hvem du har den etter» er en vanlig regel i folkemusikken. # Les siste replikk.
Hvilket argument har produsenten? # Nye steder gir musikken nye lyttere # Gamle slåtter har ingen verdi|Dans er gammeldags|Bestefar har solgt slåtten # Hen peker på at folk spør, og at musikken dermed lever. # Hva skjer på klubben?` }]);
const norF = egen(`
45 # **Drøft:** Hva er norsk musikk? Bruk minst tre eksempler fra ulike tider, og ta stilling til slutt. # Jeg har minst tre eksempler|Eksemplene er fra ulike tider|Jeg har tatt stilling og begrunnet det # Hardingfeleslåtter regnes som norske, men fela er i slekt med instrumenter fra hele Europa. «Take On Me» er på engelsk og ble likevel en norsk stolthet. Karpe rapper på norsk om å ha røtter flere steder. Jeg mener at norsk musikk er musikk folk her bruker og kjenner seg igjen i. Da må svaret forandre seg når folket gjør det. # 50
45 # Skriv en kort tekst til en utstilling: «En låt som forteller noe om stedet jeg kommer fra.» Velg en låt og forklar. # Låta og stedet er nevnt|Jeg har forklart sammenhengen|Jeg har brukt minst to fagord # Jeg har valgt en reinlender som korpset spiller hver 17. mai. Den går i todelt takt, og tubaen markerer slagene så alle holder følge. Ingen vet hvem som laget den. Når jeg hører den, vet jeg at vi snart er ved skolen. Den forteller at noe kan være felles uten at vi snakker om det. # 45`);
// Lytteoppgaver: melodiene er fri, og horteksten gir de første tonene og takten
const NSANG = [["ja_vi_elsker", [1, 8], "Ja, vi elsker", "Rikard Nordraak", "sang i 4/4 med rolige, jevne slag"], ["saeterjentens_soendag", [1, 8], "Sæterjentens søndag", "Ole Bull", "rolig melodi i dur i 4/4 for fiolin"], ["morgenstemning", [1, 4], "Morgenstemning", "Edvard Grieg", "melodi i 6/8 med fem ulike toner som går ned og opp igjen"], ["dovregubbens_hall", [1, 8], "I Dovregubbens hall", "Edvard Grieg", "dypt motiv i moll i 4/4 som gjentas gang på gang"], ["halling_orskog", [1, 8], "Halling frå Ørskog", "ukjent opphav", "danseslått i 2/4 for fele"], ["springdans", [1, 8], "Springdans", "ukjent opphav", "danseslått i 3/4 for fele"], ["draumkvedet", [1, 8], "Draumkvedet", "ukjent opphav", "middelalderballade i 3/4, få toner og mye gjentakelse"]];
const STEDN = [["Bø i Telemark", 59.41, 9.07, "Her ble den første kappleiken for fele holdt i 1888."], ["Molde", 62.74, 7.16, "Her startet en stor jazzfestival i 1961."], ["Eidsvoll", 60.33, 11.26, "Her ble «Ja, vi elsker» sunget offentlig første gang."], ["Bergen", 60.39, 5.32, "Her startet Ole Bull et norsk teater i 1850, og her ble Grieg født."], ["Kautokeino", 69.01, 23.04, "Her har Beaivváš, det samiske nasjonalteateret, hatt base siden 1981."], ["Tromsø", 69.65, 18.96, "De to i Röyksopp kommer herfra."], ["Trondheim", 63.43, 10.39, "Byen med Åge Aleksandersen og trønderrocken i nærheten."]];
tiende({
  id: "mu10-norsk", navn: "Musikken og Norge", ikon: "🎻", kap: "Norge, Sápmi og levende tradisjon", om: "Hvordan musikk har vært med på å fortelle hvem «vi» er.",
  forklar: () => [
    { t: "Hør begynnelsen på to melodier fra 1800-tallet. Den ene ble nasjonalsang. Den andre er en slått ingen vet hvem som laget.\n\nHvilken føles mest norsk for deg, og hvorfor akkurat den?", f: F.lyder([F.sangstykke("ja_vi_elsker", { takter: [1, 8] }), F.sangstykke("halling_orskog", { takter: [1, 8] })], { navn: ["Melodi 1", "Melodi 2"] }) },
    { t: "**Et land leter etter seg selv.** Etter 1814 hadde Norge egen grunnlov, men var i union med Sverige. Mange ville vise at landet hadde sin egen kultur. Da ble bygdemusikken viktig.\n\n**Lindeman** samlet melodier, og **Myllarguten** spilte i konsertsalen i 1849.", f: F.bilde("nasjonalromantikk", { navn: ["fele", "komponist", "noter"] }) },
    { t: "**Fra slått til klaver.** Grieg fikk høre slåttene etter Knut Dahle gjennom noter, og satte dem for klaver i «Slåtter» (1903). Noe ble vunnet: Hele verden kunne spille dem. Noe ble borte: understrengene, bueføringen og den levende takten." },
    { t: "**Noen ble valgt bort.** Samlerne skrev ned det de syntes var norsk og verdifullt. Musikken til samer, kvener og romanifolk fikk sjelden plass i bildet. Når du leser om «norsk musikkhistorie», må du spørre: **Hvem mangler?**" },
    { t: "**Det norske fortsetter å endre seg.** Fem stopp på veien:", f: F.tidslinje([[1864, "Ja, vi elsker"], [1903, "Griegs «Slåtter»"], [1961, "Moldejazz"], [1985, "Take On Me"], [2010, "Karpe får pris"]], { fra: 1850, til: 2025 }) },
    { t: "**Vanlig feil:** å tro at noe er norsk fordi det alltid har vært her. Fela kom utenfra. Det gjorde valsen, polkaen, trekkspillet, jazzen og rapen også. Noe blir norsk når folk her tar det i bruk og gjør det til sitt." },
    { t: "**Din tur:** Spør en voksen hvilken musikk som var viktig der hen vokste opp. Hør en låt sammen. Hva forteller den om sted, språk og tid?" }
  ],
  oppgave: blanding(["QQHKTPL", "QHKTPLSX", "QHTXLKSPQ", "QTXLHPQSX", "QQXTLHPFF"], {
    Q: spm(norQ, "Tenk på hvem som bestemte hva som skulle regnes som norsk."), P: sanne(norP, "Skill mellom det som skjedde, og det folk ofte tror."), K: (n, r) => norK[r.av(["s", "v", "f"])](n, r), T: norT, H: norH, X: norX, F: norF,
    L: (n, r) => { const l = r.trekk(NSANG, n < 3 ? 3 : 4), a = l[0], sv = x => x[2]; if (n > 2 && r.sjanse(.5) && a[3] !== "ukjent opphav") { const f = [...new Set(["Rikard Nordraak", "Ole Bull", "Edvard Grieg", "Halfdan Kjerulf", "Ludvig Mathias Lindeman"])].filter(x => x !== a[3]); return { type: "valg", sp: "Hvem har laget denne melodien?", hor: F.sangstykke(a[0], { takter: a[1] }), hortekst: `En ${a[4]}. Den begynner med tonene ${tonenavn(a[0])}.`, svar: a[3], feil: r.trekk(f, 3), hint: "Hva heter stykket? Hvor har du hørt det før?", losning: `Dette er «${a[2]}» av **${a[3]}**.` }; } return { type: "valg", sp: "Hvilken melodi er dette?", hor: F.sangstykke(a[0], { takter: a[1] }), hortekst: `En ${a[4]}. Den begynner med tonene ${tonenavn(a[0])}.`, svar: sv(a), feil: l.slice(1).map(sv), hint: "Finn takten først: Teller du til to, tre eller fire?", losning: `**${a[2]}** (${a[3]}): ${a[4]}.` }; },
    S: (n, r) => { const l = r.trekk(STEDN, 5), a = l[0]; return { type: "kart", kart: "norge", punkt: l.map(x => x.slice(0, 3)), svar: a[0], sp: n < 3 ? `Trykk på **${a[0]}**.\n\n${a[3]}` : `Trykk på stedet.\n\n«${a[3]}»`, hint: n < 3 ? "Tenk på landsdelen først." : "Hvilket sted er det snakk om, og i hvilken landsdel ligger det?", losning: `**${a[0]}.** ${a[3]}` }; }
  })
});
/* ---------- Samisk musikk og samfunn ---------- */
const smQ = lesQ(`
12 # Hvem har samisk musikk som sin? # Samene, som er et urfolk i fire land # Alle som bor nord for polarsirkelen|Bare folk som driver med rein|De som eier plateselskapene # Samene bor i Norge, Sverige, Finland og Russland. Området heter **Sápmi**. Bare en mindre del av samene driver med rein. # Sápmi går på tvers av flere landegrenser.
12 # Hva heter samenes nasjonal**sang**? # «Sámi soga lávlla» # «Gula Gula» ~ Det er plata til Mari Boine fra 1989.|«Sámiid ædnan» ~ Den var med i Eurovision i 1980.|«Ja, vi elsker» ~ Det er Norges nasjonalsang. # Teksten er av Isak Saba og ble trykt i avisen Sagai Muittalægje i 1906. Den ble vedtatt som nasjonalsang på Samekonferansen i 1986. # Navnet betyr omtrent «Sangen om samenes slekt».
12 # Hvilken festival har vært holdt i Kåfjord siden 1991? # Riddu Riđđu # Moldejazz|Landskappleiken|Kongsberg Jazzfestival # Den ble startet av unge som ville vise sin sjøsamiske bakgrunn. I dag kommer det urfolk fra hele verden. # Navnet er samisk.
12 # Hva var **Alta-saken**? # Striden om å bygge ut Alta-Kautokeino-vassdraget # En krangel om hvem som skrev en låt|En konkurranse i joik|En rettssak om en museumstromme # Mange samer og miljøvernere protesterte fra slutten av 1970-tallet. Utbyggingen ble gjennomført, men saken endret samepolitikken i Norge. # Hva kan en elv brukes til?
123 # Hva er forskjellen på samenes **nasjonalsang** og **nasjonaljoik**? # Det er to ulike verk, og joiken ble vedtatt i 2022 # Det er to navn på samme verk|Nasjonaljoiken er den svenske utgaven|Nasjonalsangen har ikke tekst # Nasjonalsangen har tekst av Isak Saba. Nasjonaljoiken, «Sámi eatnan duoddariid», er av Nils-Aslak Valkeapää. # Sang og joik er ikke det samme.
123 # Hva var viktig med **«Joikuja»** av Nils-Aslak Valkeapää fra 1968? # Joik møtte gitar og andre nye instrumenter på plate # Det var den aller første joiken|Den ble spilt inn uten stemme|Den var laget for en film fra Disney # Opptak av joik fantes fra 1905. Det nye var at en ung same viste joiken fram som levende musikk i sin egen tid. # Hva skjedde ellers i musikken i 1968?
123 # Hvilke tre samiske språk har status som offisielle samiske språk i Norge? # Nordsamisk, lulesamisk og sørsamisk # Nordsamisk, kvensk og finsk ~ Kvensk er et eget minoritetsspråk.|Bare nordsamisk|Skoltesamisk, enaresamisk og russisk # Nordsamisk har klart flest brukere. Når artister synger på lule- og sørsamisk, får språkene flere som hører dem. # Tenk på himmelretningene og et sted ved Tysfjord.
123 # Når ble **Sametinget** i Norge åpnet? # 1989 # 1905|1945|2010 # Etter Alta-saken kom sameloven i 1987, en egen paragraf i Grunnloven i 1988 og Sametinget i 1989. # Det skjedde i tiåret etter Alta-saken, samme år som «Gula Gula».
234 # Hvorfor kan man si at **Mari Boines** «Gula Gula» (1989) er både musikk og politikk? # Tekstene handler om undertrykking, og musikken løfter det som var skamlagt # Den ble bestilt av Stortinget|Den er spilt inn i Sametinget|Den er en valgkampsang for et parti # Hun vokste opp i en tid da mange lærte å skjule at de var samiske. Joik og rock på en scene var også en uttalelse. # Hva hadde mange lært å tie om?
234 # Marja Mortensson finner **sørsamiske joiker** i gamle arkiver og bruker dem på nytt. Hva er det et eksempel på? # Å ta tilbake noe som nesten var gått tapt # Å låne fra en annen kultur|Å lage musikk uten røtter|Å kopiere en annen artist # Hun er selv sørsame. Opptakene ble gjort av andre, men kunnskapen kommer hjem igjen. # Hvem hører kunnskapen til?
234 # I 1980 lå Alta-saken i bunnen da **«Sámiid ædnan»** var med i Eurovision. Hva gjorde det med joiken? # Mange nordmenn hørte den for første gang i beste sendetid # Den ble forbudt i radio|Den ble oversatt til engelsk|Den ble tatt ut av skolen # Sangen ble framført av Sverre Kjelsberg og Mattis Hætta. Sultestreiken utenfor Stortinget var høsten før. # Hvor mange ser på en slik finale?
234 # I arbeidet med «Frost 2» skrev Disney en avtale med sametingene og Samerådet. Hva var nytt siden den første filmen? # Samene var med på å bestemme hvordan kulturen ble brukt # Filmen ble laget uten musikk|Samene solgte joiken til Disney|Filmen ble bare vist i Sápmi # En samisk rådgivningsgruppe var med, og filmen ble dubbet til nordsamisk. I den første filmen, fra 2013, var musikken til Frode Fjellheim med, men uten en slik avtale. # Hvem har makten når noen låner?
234 # Hva bestemte Høyesterett i **Fosen-saken** 11. oktober 2021? # Vindkraftanleggene krenket reindriftssamenes rett til egen kultur # Joik er vernet av åndsverkloven|Alta-elva skulle legges tilbake|Sametinget skulle flyttes # Dommen var enstemmig. Senere brukte unge samer og miljøvernere både kofte, joik og stillhet i protestene i Oslo. # Hva slags rett har et urfolk?
345 # Hvorfor har **urfolk** et særlig vern for kulturen sin? # Statene har styrt over områdene deres og prøvd å endre kulturen # De har flere artister enn andre|De er flere enn andre folk|De har aldri endret musikken sin # FN-konvensjonen om sivile og politiske rettigheter verner retten til egen kultur. Fornorskingen er en del av bakgrunnen. # Hvem hadde makt til å bestemme over skole og språk?
345 # Hva mente Sannhets- og forsoningskommisjonen med å undersøke **joik og kirke** også? # At urett ikke bare handler om språk, men om hva folk fikk synge og tro # At kirken eier joiken|At joik er en religion|At kommisjonen skulle kåre beste joik # Rapporten kom 1. juni 2023. Den gjelder samer, kvener, norskfinner og skogfinner. # Hva mister du når musikken din blir kalt synd?
345 # En festival vil ha et «samisk innslag». Hva er den beste måten å begynne på? # Spørre samiske musikere hva de vil vise, og betale dem som andre artister # Be et norsk band ha på seg kofter|Spille en gammel joik fra nettet i pausen|Skrive «med samisk preg» på plakaten # Et «innslag» kan bli pynt. Når utøverne er med fra starten, blir det en konsert. # Hvem bør ta valgene?
345 # Karl Tiréns opptak av joik fra 1913–1915 kom på UNESCOs liste **Memory of the World** i april 2025. Hva er listen til for? # Dokumenter og arkiver som er viktige for hele verden # Levende tradisjoner som dans og matskikker ~ Det er en annen liste, for immateriell kulturarv.|De mest avspilte sangene i verden|Museer som er åpne om natten # Over hundre joikere er tatt opp. I dag kan etterkommere høre stemmene til slekta. # Er opptakene en skikk eller et arkiv?
45 # Hva er forskjellen på å **formidle** samisk musikk og å **snakke på vegne av** samer? # Å formidle er å vise til kilden og la samiske stemmer høres # Det er ingen forskjell|Å formidle er bare lov for lærere|Å snakke på vegne av noen er alltid høfligst # Si hvem du har det fra. Bruk intervjuer og musikk der utøverne forklarer selv. # Hvem fører ordet?
45 # Noen sier: «Joik bør holdes unna pop, ellers forsvinner den.» Andre sier: «Den forsvinner hvis den ikke får være med.» Hva er en god måte å vurdere det på? # Se hvem som sier det, hva de har erfart, og hva samiske utøvere selv velger # Regne ut hvem som har flest strømmer|La plateselskapene avgjøre|Velge det synet du hørte først # Også blant samer er meningene delte. Det er samene selv som eier samtalen. # Hvem gjelder saken?`);
const smP = lesP(`
12 # Samene bor i fire land # Alle samer bor i Norge
12 # Samisk musikk er mye mer enn joik # All samisk musikk er joik
123 # Utbyggingen i Alta ble gjennomført # Utbyggingen i Alta ble stoppet
123 # Sametinget i Norge åpnet i 1989 # Sametinget i Norge åpnet i 1814
234 # Rap og rock på samisk styrker språket # Rock på samisk er ikke samisk musikk
234 # Joik ble forbudt mange steder i kirke og skole # En egen lov forbød joik i hele Norge
345 # Samiske utøvere er uenige seg imellom, som alle andre # Alle samer mener det samme om joik
345 # Et arkiv kan ha opptak av folk som aldri ble spurt om hvordan de skulle brukes # Alt som ligger i et arkiv, er fritt fram å bruke`);
const smT = tidR(`
1905 # De første lydopptakene av joik blir gjort
1906 # «Sámi soga lávlla» blir trykt i en samisk avis
1917 # Samer fra flere kanter møtes til samemøte i Trondheim 6. februar # Datoen er nå samenes nasjonaldag.
1968 # Nils-Aslak Valkeapää gir ut «Joikuja»
1980 # «Sámiid ædnan» er med i Eurovision
1986 # «Sámi soga lávlla» blir vedtatt som nasjonalsang
1989 # Sametinget åpner, og Mari Boine gir ut «Gula Gula»
1991 # Riddu Riđđu starter i Kåfjord
1994 # Valkeapää joiker ved åpningen av OL på Lillehammer
2013 # «Vuelie» åpner filmen «Frost»
2018 # Ella Marie Hætta Isaksen vinner «Stjernekamp»
2021 # Høyesterett gir reindriftssamene medhold i Fosen-saken
2023 # Sannhets- og forsoningskommisjonen legger fram rapporten sin
2025 # Tiréns joikopptak kommer på UNESCOs «Memory of the World»`);
const smH = folkR(`
Nils-Aslak Valkeapää # ga ut «Joikuja» i 1968 og joiket ved OL i 1994
Mari Boine # ga ut «Gula Gula» i 1989
Isak Saba # skrev teksten til samenes nasjonalsang
Marja Mortensson # tar i bruk sørsamisk joik fra arkivene
Frode Fjellheim # komponerte «Vuelie», som åpner «Frost»
Ella Marie Hætta Isaksen # vant «Stjernekamp» i 2018 og synger i ISÁK
Mattis Hætta # joiket i Eurovision i 1980
Karl Tirén # tok opp joik fra over hundre joikere i 1913–1915
Sofia Jannok # er en samisk artist fra svensk side av grensen`);
const smK = kurvene(["Politikk og rettigheter", "Scener og festivaler", "Språk og arkiv"], `
0 # sameloven fra 1987 # Den ga blant annet grunnlag for Sametinget.
0 # Fosen-dommen fra 2021 # Høyesterett om retten til egen kultur.
0 # Alta-saken # Striden førte til ny politikk.
0 # Sametinget # Samenes folkevalgte organ.
1 # Riddu Riđđu i Kåfjord # Urfolksfestival hver juli.
1 # Sámi Grand Prix i Kautokeino # Konkurranse i joik og sang i påsken.
1 # Beaivváš i Kautokeino # Samisk nasjonalteater.
2 # Tiréns opptak fra 1913–1915 # Et arkiv over joik.
2 # album på sørsamisk # Et språk med få brukere får nye lyttere.
2 # en film dubbet til nordsamisk # Barn får høre språket sitt på kino.
2 # joiker som sendes tilbake til familiene # Kunnskapen kommer hjem.`, { sp: "Hva handler dette mest om?", en: t => `Hva handler **${t}** mest om?`, alle: k => `Hva handler om **${k.toLowerCase()}**? Velg alle.`, hint: "Spør om det gjelder lover og makt, steder der musikk vises fram, eller språk og gamle opptak." });
const smX = tekstene([
  { g: "234", tittel: "Slik gikk Alta-saken", fig: () => F.kilde("I 1970-årene ville staten bygge ut Alta-Kautokeino-vassdraget. De første planene ville ha lagt den samiske bygda Máze under vann. Den delen ble stoppet.\n\nHøsten 1979 satte unge samer opp en lavvo utenfor Stortinget og sultestreiket. Demonstranter lenket seg fast i Stilla ved Alta. I 1982 slo Høyesterett fast at utbyggingen var lovlig.\n\nMen noe hadde endret seg. I 1980 fikk et utvalg i oppdrag å se på samenes rettigheter. Sametinget åpnet i 1989.", { slag: "bok", tittel: "Laget til Skolen" }), deler: `
Hva skjedde med bygda Máze? # Den ble ikke lagt under vann # Den ble flyttet til Alta|Den ble til en festivalplass|Den ble solgt til staten # Planen om å demme ned bygda ble tatt bort. # Les første avsnitt.
Tapte eller vant de som protesterte? # De tapte saken om elva, men fikk gjennom en ny samepolitikk # De vant alt de ba om|De tapte alt|Saken er ikke avgjort # Et tap i retten kan likevel endre et samfunn. # Sammenlign andre og tredje avsnitt.
Hvorfor kan en slik sak gi **ny musikk**? # Folk trenger et språk for sinne, sorg og stolthet # Elver har egne melodier|Staten bestilte sanger|Demonstrantene hadde ikke lov å snakke # «Sámiid ædnan» i 1980 er ett eksempel. # Hva kan en sang gjøre som et brev ikke kan?` },
  { g: "345", tittel: "En ung musiker forteller (tenkt)", fig: () => F.kilde("Bestemor sluttet å joike da hun gikk på internat. Hun sa det aldri rett ut. Hun sa bare: «Slikt gjør vi ikke når det er folk her.»\n\nJeg fant stemmen til tippoldefar i et arkiv. Tjue sekunder. Jeg spilte det for henne på kjøkkenet. Hun var helt stille, og så fortsatte hun der han sluttet.\n\nJeg spurte om jeg kunne bruke det på plata mi. Hun sa: «Ikke hans. Men du kan lage din egen.»", { slag: "intervju", tittel: "Fra et intervju", tenkt: true }), deler: `
Hva forteller setningen «Slikt gjør vi ikke når det er folk her»? # At hun hadde lært å skjule joiken for andre # At hun ikke kunne joike|At hun ikke likte musikk|At naboene sov # Skammen fulgte med etter skoletiden. Det er et eksempel på hva fornorskingen gjorde. # Hva hadde hun lært på internatet?
Hva viser det at hun «fortsatte der han sluttet»? # At hun hadde husket joiken hele tiden # At opptaket var for langt|At hun fant på noe tilfeldig|At hun ville rette på ham # Kunnskapen var der, selv om den ikke ble brukt. # Hvordan kunne hun vite hva som kom etterpå?
Hvorfor sier hun nei til plata? # Joiken til tippoldefar hører til ham og familien # Opptaket er for dårlig|Hun eier plateselskapet|Joik er forbudt på plate # Hun viser både en grense og en vei videre: Lag din egen. # Hvem hører en personjoik til?
Hva kan andre lære av måten den unge gjorde det på? # Å spørre før man bruker noe # Å gi ut først og spørre etterpå|Å holde arkiver hemmelige|Å bytte navn på joiken # Det gjelder også når man selv er same. # Hva gjorde hen før plata kom ut?` }]);
const smF = egen(`
45 # **Drøft:** Hva må være på plass for at en norsk artist og en samisk joiker skal kunne samarbeide på en god måte? # Jeg har minst tre konkrete punkter|Jeg har sagt noe om makt eller penger|Jeg har brukt et eksempel # Begge må være med fra starten, ikke bare til slutt. De må avtale hvem som eier hva, og hvordan navnene skal stå. Er det en personjoik, må den det gjelder, ha sagt ja. Samarbeidet rundt «Frost 2» viser at det går an å lage avtaler på forhånd. Den som er mest kjent, må ikke få all plassen. # 45
45 # Velg en samisk artist. Lag en presentasjon på ett minutt for klassen: Hvem er det, hvilket språk synger hen på, og hva handler musikken om? # Navn og språkområde er riktig|Jeg har beskrevet lyden med fagord|Jeg har brukt noe artisten selv har sagt # Jeg har valgt Marja Mortensson. Hun synger på sørsamisk, som har få brukere. Musikken er sparsom: stemmen, en tuba og lette trommer. Mye av den bygger på joiker hun har funnet i arkiv. Hun har fortalt at hun vil gi dem tilbake til bruk. Da jeg hørte på, la jeg merke til hvor god plass det er rundt stemmen. # 45`);
const STEDS = [["Kautokeino", 69.01, 23.04, "Her holdes Sámi Grand Prix i påsken."], ["Karasjok", 69.47, 25.51, "Her ligger Sametinget og De Samiske Samlinger."], ["Kåfjord", 69.6, 20.55, "Her holdes festivalen Riddu Riđđu."], ["Alta", 69.97, 23.27, "Her demonstrerte folk mot utbygging av elva rundt 1980."], ["Vadsø", 70.07, 29.75, "Her ble Anders Paulsen stilt for retten med trommen sin i 1692."], ["Tana", 70.2, 28.2, "Kommunen Ella Marie Hætta Isaksen kommer fra."], ["Tromsø", 69.65, 18.96, "Byen med det nordligste av de store universitetene i Norge."]];
tiende({
  id: "mu10-samisk", navn: "Samisk musikk og samfunn", ikon: "❄️", kap: "Norge, Sápmi og levende tradisjon", om: "Språk, rettigheter og musikk som tar plass.",
  forklar: () => [
    { t: "Tenk deg at en melodi var skambelagt på skolen til bestemoren din. Hva ville det gjort med henne? Og hva ville det betydd å høre den på en stor scene i dag?\n\nDette handler om samisk musikk og hva den har betydd **i samfunnet**." },
    { t: "Samene er et **urfolk** i fire land. Området heter **Sápmi**. Joiken har egne navn på hvert språk, og i dag lages det også rock, pop, rap, jazz og kunstmusikk på samisk.\n\nHør samiske utøvere selv. **Her på siden spiller vi ikke joik**, for den hører til hos folk, ikke i en datamaskin.", f: F.bilde("samisk_konsert", { navn: ["artist", "gitar", "publikum"] }) },
    { t: "**Fra taushet til tale.** Joik og tromme ble kalt synd, og i fornorskingstiden var joik mange steder forbudt i kirke og skole. Rundt 1968 begynte noe å snu.", f: F.tidslinje([[1968, "«Joikuja»"], [1980, "«Sámiid ædnan»"], [1991, "Riddu Riđđu"], [2013, "«Vuelie» i «Frost»"]], { fra: 1960, til: 2025 }) },
    { t: "**Alta-saken** er et vendepunkt. Fra slutten av 1970-tallet protesterte samer og miljøvernere mot å bygge ut elva. De tapte i Høyesterett i 1982. Men saken førte til sameloven, en egen paragraf i Grunnloven og **Sametinget** i 1989. Samme år kom Mari Boines «Gula Gula»." },
    { t: "**Hvem bestemmer?** I «Frost» (2013) hørte hele verden «Vuelie» av Frode Fjellheim. Før «Frost 2» i 2019 skrev Disney en avtale med sametingene og Samerådet. Samiske fagfolk ga råd, og filmen ble dubbet til nordsamisk.\n\nDet er forskjellen på å bli brukt og å være med." },
    { t: "**Vanlig feil:** å snakke om samer som én gruppe som mener det samme, eller bare i fortid. Bruk navn: Hvem er artisten? Hvilket språk? Hvor fra? Hva sier hen selv?" },
    { t: "**Din tur:** Finn to samiske artister som er svært ulike, gjerne fra hvert sitt språkområde. Hør én låt av hver. Skriv ned ett likhetstrekk og to forskjeller." }
  ],
  oppgave: blanding(["QQHKTPS", "QHKTPSX", "QHTXKSPQ", "QTXHPQSX", "QQXTHPFF"], {
    Q: spm(smQ, "Tenk på hvem som bestemmer, og hvem saken gjelder."), P: sanne(smP, "Skill mellom det som skjedde, og det folk ofte tror."), K: (n, r) => smK[r.av(["s", "v", "f"])](n, r), T: smT, H: smH, X: smX, F: smF,
    S: (n, r) => { const l = r.trekk(STEDS, 4), a = l[0]; return { type: "kart", kart: "norge", utsnitt: [68.4, 17, 71.3, 31], punkt: l.map(x => x.slice(0, 3)), svar: a[0], sp: n < 3 ? `Trykk på **${a[0]}**.\n\n${a[3]}` : `Trykk på stedet.\n\n«${a[3]}»`, hint: n < 3 ? "Kåfjord ligger ved kysten i Troms. Karasjok ligger lenger øst enn Kautokeino." : "Hvilket sted er det snakk om? Finn det på kysten eller på vidda.", losning: `**${a[0]}.** ${a[3]}` }; }
  })
});
/* ---------- Å bevare og å fornye ---------- */
const bevQ = lesQ(`
12 # Hva er **immateriell kulturarv**? # Tradisjoner man gjør, som dans, sang og håndverk # Gamle bygninger og statuer ~ Det er materiell kulturarv: ting du kan ta på.|Penger man arver etter slekta|Museer uten inngangspenger # Immateriell betyr at du ikke kan ta på det. Kulturarven finnes bare så lenge noen gjør den. # Hva er motsatt av det du kan ta på?
12 # Hva er en **kappleik**? # En konkurranse i folkemusikk og folkedans # En lek der man kappspringer|Et arkiv for noter|En kunstig framstilt slått # Den første for fele var i Bø i 1888. Landskappleiken har vært holdt hvert år siden 1923, med få avbrudd. # Ordet er satt sammen av «kapp» og «leik».
12 # Hva betyr det å lære en slått **på gehør**? # Å lytte og spille etter # Å lese den fra et notehefte|Å pugge navnet på den|Å spille den så høyt som mulig # Slik har de fleste slåtter gått fra spelemann til spelemann. Det tar tid, men du får med mer enn tonene. # Hvilken sans bruker du?
12 # Når kom musikk og dans fra Setesdal på UNESCOs liste over immateriell kulturarv? # 2019 # 1923 ~ Da ble den første Landskappleiken holdt.|1888 ~ Da var den første kappleiken i Bø.|1853 ~ Da begynte Lindeman å gi ut folketoner. # Det gjelder blant annet hardingfele, munnharpe, gangar og stev. # Det er ikke så lenge siden.
123 # Hvorfor sier vi at en slått har **mange riktige utgaver**? # Hver utøver har formet den litt på sin måte # Ingen har klart å spille den riktig|Notene ble trykt med feil|Hver utgave har sitt eget navn # Derfor sier man gjerne hvem man har slåtten **etter**. # Hva skjer når noe går fra øre til øre i hundre år?
123 # Hva mister du hvis du bare har **notene** til en springar fra 1850? # Klangen, buestrøkene og den ujevne takten # Rekkefølgen på tonene|Antall takter|Hvilken toneart den går i # Notene viser hvilke toner og omtrent hvor lange de er. Resten må høres eller vises. # Hva er vanskelig å skrive ned?
123 # Hvorfor kan et gammelt lydopptak være misvisende? # Utøveren kan ha kortet ned eller spilt saktere for apparatet # Lydopptak viser alltid framtiden|Gamle opptak er laget med datamaskin|Opptak har ingen lyd av instrumentet # En voksrull hadde plass til få minutter. Det er et vindu, ikke hele utsikten. # Hvor mye fikk plass på en voksrull?
123 # Hva betyr det å **revitalisere** en tradisjon? # Å ta i bruk igjen noe som nesten var borte # Å låse den inn i et arkiv|Å lage en kopi av plast|Å forby nye utgaver # Vita er latin for liv. Å revitalisere er å gi liv på nytt. # Kjenner du igjen «vital»?
234 # Hulda Garborg gjorde «songdans» kjent fra 1902, med steg fra **Færøyene** til norske viser. Hva kan vi kalle det? # En ny tradisjon som bygger på eldre deler # En ubrutt norsk tradisjon fra middelalderen ~ Det trodde mange, men dansen kom inn rundt 1902.|Et plagiat|En ren konsertform # I dag er songdansen selv over hundre år gammel. Alt gammelt har vært nytt. # Når startet den?
234 # Daihachi Oguchi satte sammen flere taikotrommer til ett ensemble i 1951. Hva viser det? # At noe vi tror er eldgammelt, kan være en ny form av noe gammelt # At taiko ikke er japansk|At trommene ble oppfunnet i 1951|At tradisjoner ikke bør endres # Trommene er svært gamle. Gruppespillet, kumi-daiko, er fra vår tid. # Hva er gammelt, og hva er nytt?
234 # Hvorfor kan en **konkurranse** både ta vare på og forandre folkemusikken? # Folk øver mer, men spiller gjerne slik dommerne liker # Dommerne lager alle slåttene|Vinneren får eie slåtten|Bare nye slåtter er lov # Kappleiken ga musikken en scene og høy kvalitet. Den gjorde også noen spillemåter til mal for andre. # Hva gjør du når du vet hva du blir bedømt på?
234 # Hva er en god grunn til å skrive «**etter** Myllarguten» på en konsertplakat? # Det viser hvem slåtten har gått gjennom # Det betyr at han var forsinket|Det gir rett til å ta betalt|Det er påbudt i åndsverkloven for gamle slåtter # I folkemusikken er kilden en del av kunnskapen. Loven krever det ikke for slåtter i det fri, men skikken gjør det. # Hva vil en annen utøver vite?
234 # Reggae kom på UNESCOs liste i 2018. Musikken er fra slutten av 1960-tallet. Hva sier det om kulturarv? # Den trenger ikke være gammel, men den må bety noe for et fellesskap # Den må være minst tusen år|Den må spilles uten strøm|Den må komme fra Europa # Jamaica pekte på hvordan musikken snakker om urett, kjærlighet og tro. # Er alderen det viktigste?
345 # En tradisjon står på UNESCOs liste. Hva er en mulig **ulempe**? # Den kan bli fryst fast i én utgave for turister # Den blir ulovlig å framføre|Den må spilles på engelsk|Den eies av UNESCO etterpå # Listen gir oppmerksomhet og ansvar. Den som bærer tradisjonen, må fortsatt få endre den. # Hva skjer når noe må se ut som på plakaten?
345 # Du vil ta vare på en barneregle bare din skole kan. Hva er den **sterkeste** måten? # Lære den bort til de yngre, og ta den opp i tillegg # Skrive teksten i en bok og legge den bort|Be alle slutte å endre den|Legge ett opptak på en minnepinne # Bruk holder den levende. Opptaket er forsikringen. # Hva skjer hvis bare du kan den når skolen er slutt?
345 # En produsent bruker et arkivopptak av en gammel kvedar i en danselåt. Personen er død for hundre år siden. Hva bør hen **uansett** gjøre? # Finne ut hvem det er, og snakke med familien eller miljøet # Ingenting, for alt gammelt er fritt|Endre lyden så ingen kjenner den igjen|Skrive at stemmen er laget av KI # Jus og respekt er to ulike spørsmål. Noe kan være lov og likevel feil. # Hvem kan ha noe å si om stemmen?
345 # Hvorfor er det viktig **hvem** som bestemmer hva som er «riktig» tradisjon? # Den som bestemmer, kan stenge andre ute # Fordi det alltid er de eldste som vet best|Fordi loven krever en leder|Fordi tradisjoner bare har én utgave # Lenge ble kvinner og minoriteter sett på som mindre viktige bærere. Slik mister man både folk og musikk. # Hvem fikk stemme, og hvem ble ikke spurt?
45 # «En tradisjon er ikke å bevare asken, men å bære ilden videre.» Slik lyder et kjent ordtak. Hva betyr det for musikk? # Hold det viktigste levende, også om formen endrer seg # Brenn alle gamle noter|Spill bare gammel musikk|Bål hører til på konsert # Asken er formen slik den var. Ilden er det som gjør at noen fortsatt vil spille. # Hva er asken, og hva er ilden?`);
const bevP = lesP(`
12 # Kulturarv kan være noe man gjør, ikke bare ting # Kulturarv er alltid gamle ting på museum
12 # Mange slåtter har ukjent opphav # Alle slåtter er laget av en kjent komponist
123 # Et lydopptak bevarer klang som noter ikke viser # Noter viser alt et lydopptak viser
123 # Tradisjoner har alltid endret seg litt etter litt # En ekte tradisjon har aldri endret seg
234 # Bunad og seterkultur kom på UNESCOs liste i 2024 # UNESCO har bare musikk på listene sine
234 # Et arkiv kan gi en tradisjon nytt liv etter lang pause # Når ingen lenger kan en melodi utenat, er den tapt for alltid
345 # Fornying kan gi en tradisjon flere utøvere # Fornying ødelegger alltid en tradisjon
345 # Å spørre utøverne er viktig også når loven ikke krever det # Når noe er lovlig, er det alltid greit for alle`);
const bevK = kurvene(["Noter", "Lydopptak", "En læremester"], `
0 # kan spilles av folk som aldri har møtt tradisjonen # Men de vet ikke hvordan det skal svinge.
0 # var den vanligste måten å samle på i 1850 # Lydopptak fantes ikke ennå.
0 # viser tonene, men ikke klangen # En nedskrift er et kart.
1 # bevarer lyden av en stemme som er borte # Stemmen til et menneske er unik.
1 # gjør at du kan høre det samme spillet hundre ganger # Opptaket endrer seg ikke.
1 # var begrenset til få minutter på en voksrull # Derfor er mange gamle opptak korte.
2 # kan rette på bueføringen din mens du spiller # Det kan verken en bok eller en lydfil.
2 # kan svare når du spør hvorfor # Kunnskapen er i en person.
2 # kan vise deg flere måter å spille det samme på # Variasjon er en del av tradisjonen.`, { sp: "Hvilken kilde passer beskrivelsen til?", en: t => `Hvilken kilde **${t}**?`, alle: k => `Hva passer om **${k.toLowerCase()}** som kilde? Velg alle.`, hint: "Tenk deg at du skal lære en slått. Hva får du ut av papir, av en lydfil og av en person?" });
const bevX = tekstene([
  { g: "234", tittel: "Et møte i spelemannslaget (tenkt)", fig: () => F.kilde("**Sak 1:** Laget har fire medlemmer under tjue år. For ti år siden var det femten.\n\n**Sak 2:** Tre unge vil spille slåttene våre med trommer på skoleavslutningen. Lederen er skeptisk. «Da er det ikke folkemusikk.» Ett medlem svarte at trekkspillet også ble kalt støy da det kom.\n\n**Vedtak:** De får prøve. De skal si fra scenen hvem de har slåttene etter. Laget filmer den eldste utgaven av hver slått før sommeren.", { slag: "nett", tittel: "Referat", tenkt: true }), deler: `
Hvilket problem beskriver sak 1? # Få unge kommer til # Laget har for mange unge|Slåttene er for vanskelige|Laget mangler penger # Uten nye utøvere stopper tradisjonen, uansett hvor god musikken er. # Sammenlign tallene.
Hva er poenget med å nevne **trekkspillet**? # Også det var nytt en gang # Det bør forbys|Det er bedre enn trommer|Det er eldre enn fela # Det som regnes som tradisjon i dag, kan ha vært omstridt før. # Hva sa folk om trekkspillet da?
Hvordan tar vedtaket vare på **både** bevaring og fornying? # Nye utgaver får prøves, og de gamle blir filmet # Trommene blir forbudt|Slåttene får nye navn|De unge må slutte i laget # Laget holder på kilden og slipper til noe nytt samtidig. # Les siste avsnitt på nytt.` },
  { g: "345", tittel: "Fra et arkiv (tenkt)", fig: () => F.kilde("Opptak 114. Kvinne, født 1861. Navn: ikke notert.\n\nSynger en bånsull. Samleren avbryter etter 40 sekunder og sier: «Takk, den har vi fra før.» Kvinnen sier noe som ikke lar seg høre. Så synger hun et vers til, som ikke finnes i noen bok.", { slag: "bok", tittel: "Protokoll fra 1912", tenkt: true }), deler: `
Hva har samleren **ikke** gjort, som vi gjerne ville hatt? # Skrevet ned navnet hennes # Spilt inn lyden|Notert fødselsåret|Skrevet hvilket nummer opptaket har # Vi vet når hun ble født, men ikke hvem hun var. # Hva står det om navnet?
Hva forteller «den har vi fra før»? # Samleren tenkte på sanger som ting man har eller mangler # Samleren likte ikke stemmen|Kvinnen hadde sunget før|Samleren var ferdig for dagen # For henne var hver utgave sin egen. For samleren var det samme sang. # Hva er det samleren samler på?
Hva kan vi lære av det siste verset? # Den som bestemmer hva som er viktig, kan gå glipp av noe # Alle bånsuller har tre vers|Gamle opptak er alltid hele|Kvinnen fant på teksten for å lure samleren # Verset ble bevart nesten ved en tilfeldighet. # Hva hadde skjedd om opptaket ble stoppet?` }]);
const bevF = egen(`
45 # Velg en sang, regle, dans eller lek fra familien, skolen eller stedet ditt. Skriv et arkivkort: Hva er det? Hvem lærte du det av? Når brukes det? Hva har endret seg? # Alle fire spørsmålene er besvart|Kilden er omtalt med respekt|Noen som ikke kjenner den, forstår kortet # Klapperegle fra skolegården. Jeg lærte den av de som gikk to trinn over meg. Vi brukte den i friminuttene, to og to. Teksten er nesten den samme som mor kunne, men tempoet er høyere, og slutten er ny. Ingen vet hvem som laget den. Nå lærer vi den bort til de yngste, og de har alt lagt til et klapp. # 45
45 # **Drøft:** «Folkemusikk må ikke blandes med elektroniske beats.» Gi ett argument for og ett mot. Avslutt med hva du selv mener. # Begge argumentene er rettferdig framstilt|Jeg har brukt et konkret eksempel|Jeg har sagt hva jeg mener, og hvorfor # For: Den levende takten i en springar forsvinner når alt legges på et rutenett. Mot: Gåte vant MGP i 2024 med en låt som bygger på en gammel kulokk, og mange unge oppdaget musikken da. Jeg mener at begge deler trengs. Den gamle spillemåten må læres bort, og så må folk få leke med den. # 45`);
// Fire utgaver av samme melodi: hvem har lært av hvem?
const stemma = (n, r) => {
  const A = r.av([[1, 2, 3, 5, 4, 3, 2, 1], [5, 3, 4, 2, 3, 1, 2, 1], [1, 3, 5, 6, 5, 3, 2, 1], [3, 4, 5, 3, 2, 3, 2, 1], [5, 6, 5, 3, 4, 2, 3, 1]]), pl = r.trekk([1, 2, 3, 4, 5, 6], 3), endre = (l, i) => { const m = [...l], v = [l[i] + 1, l[i] - 1].filter(x => x >= 1 && x <= 7 && x !== l[i - 1] && x !== l[i + 1]); m[i] = r.av(v.length ? v : [l[i] < 7 ? l[i] + 1 : l[i] - 1]); return m; };
  const B = endre(A, pl[0]), C = endre(B, pl[1]), V = [A, B, C], navn = r.trekk(NAVN, 4), k = r.hel(0, 2), D4 = endre(V[k], pl[2]), rekke = r.bland([0, 1, 2]), s = l => l.map((x, i) => trinnT("G", x) + (i === 7 ? "" : ":.5") + (i === 3 ? " |" : "")).join(" ").replace(/:.5 \|/, ":.5 |"), ulik = l => l.filter((x, i) => x !== D4[i]).length;
  const bilde = (nv, l) => `<b>${nv}</b>` + bred(F.noter(l.map((x, i) => trinnT("G", x) + ":.5" + (i === 3 ? " |" : "")).join(" "), { takt: "2/4", toneart: 1, navn: n < 5 }));
  return { type: "valg", sp: `En slått har gått fra øre til øre. Hver gang noen lærte den, ble **én tone** forandret.\n\nHvem lærte **${navn[3]}** slåtten av?`, fig: bilde(navn[3], D4) + rekke.map(i => bilde(navn[i], V[i])).join(""), svar: navn[k], feil: [0, 1, 2].filter(i => i !== k).map(i => navn[i]), hint: `Sammenlign tone for tone med utgaven til ${navn[3]}. Den hen lærte av, har bare én tone som er ulik.`, losning: `${[0, 1, 2].map(i => `${navn[i]}: ${ulik(V[i])} ${ulik(V[i]) === 1 ? "tone" : "toner"} ulik${ulik(V[i]) === 1 ? "" : "e"}`).join(". ")}. Altså lærte ${navn[3]} den av **${navn[k]}**. Slik finner forskere ut hvordan slåtter har vandret.` };
};
// Hva er fornyet? Samme melodi to ganger, med én eller to endringer
const FORNY = { klang: "klangen: et annet instrument", tempo: "tempoet", beat: "rytmen: det er kommet en beat under", leie: "toneleiet: alt ligger høyere" };
const fornyet = (n, r) => {
  const [id, i, inn] = r.av([["halling_orskog", "fele", "fele"], ["springdans", "fele", "fele"], ["draumkvedet", "floyte", "fløyte"], ["rolandskvadet", "gitar", "gitar"], ["jeg_lagde_meg", "klarinett", "klarinett"]]), S0 = F.SANGER[id], k = r.trekk(Object.keys(FORNY).filter(x => x !== "beat" || S0.takt !== "3/4"), n < 4 ? 1 : 2), [ni, nin] = r.av([["vibrafon", "vibrafon"], ["elgitar", "elgitar"], ["orgel", "orgel"], ["trekkspill", "trekkspill"]].filter(x => x[0] !== i)), bpm = S0.bpm, ny = k.includes("tempo") ? Math.round(bpm * r.av([.7, 1.35])) : bpm;
  const a = F.sangstykke(id, { takter: [1, 4], i, komp: false }), b = { ...F.sangstykke(id, { takter: [1, 4], i: k.includes("klang") ? ni : i, komp: false, ...(k.includes("leie") ? { flytt: 5 } : {}) }), bpm: ny, ...(k.includes("beat") ? { tr: { basstromme: "x...x...", hihat: "..x...x." } } : {}) };
  const nv = (x, bp, lei, be) => `${x} spiller alene i ${bp} slag i minuttet, første tone er ${lei}${be ? ", med basstromme på hvert slag og hi-hat mellom" : ""}`, t1 = s => T5(((s.spor ? s.spor[0].n : s.n)).match(/[A-H][#b]?\d/)[0]);
  const o = { hor: [a, b], hornavn: ["Slik den var", "Ny utgave"], hortekst: `Slik den var: ${nv(stor1(inn), bpm, t1(a))}. Ny utgave: ${nv(stor1(k.includes("klang") ? nin : inn), ny, t1(b), k.includes("beat")).replace("spiller alene", k.includes("beat") ? "spiller" : "spiller alene")}.`, hint: "Sjekk én ting om gangen: instrument, fart, toneleie og om noe er lagt til.", losning: `Endret er ${og(k.map(x => FORNY[x]))}. Rekkefølgen på tonene er den samme. Den delen er **bevart**.` };
  return k.length < 2 ? { type: "valg", sp: "Samme melodi to ganger. Hva er **fornyet** i den nye utgaven?", svar: stor1(FORNY[k[0]]), feil: Object.keys(FORNY).filter(x => x !== k[0]).map(x => stor1(FORNY[x])), ...o } : { type: "flervalg", sp: "Samme melodi to ganger. **To ting** er fornyet. Hvilke?", riktige: k.map(x => stor1(FORNY[x])), feil: [...Object.keys(FORNY).filter(x => !k.includes(x)).map(x => stor1(FORNY[x])), "Melodien: tonene kommer i en annen rekkefølge"], ...o };
};
const bevT = tidR(`
1695 # Den eldste norske folketonen vi har, blir skrevet ned
1853 # Lindeman begynner å gi ut folketoner
1888 # Den første kappleiken for fele holdes i Bø
1902 # Hulda Garborg gjør songdansen kjent
1905 # De første lydopptakene av joik blir gjort
1923 # Den første Landskappleiken holdes
1951 # Gruppespill på taiko starter i Japan
2018 # Reggae kommer på UNESCOs liste
2021 # Gamelan fra Indonesia kommer på UNESCOs liste
2024 # Bunad og seterkultur kommer på UNESCOs liste`);
tiende({
  id: "mu10-bevaring", navn: "Bevare og fornye", ikon: "🗝️", kap: "Norge, Sápmi og levende tradisjon", om: "Arkiv, læremester og ny bruk. Hvem fører musikken videre, og hvem bestemmer?",
  forklar: () => [
    { t: "Hør den samme slåtten to ganger. Hva er bevart, og hva er nytt?", f: F.lyder([F.sangstykke("halling_orskog", { takter: [1, 8] }), { ...F.sangstykke("halling_orskog", { takter: [1, 8], i: "firkant", komp: false }), tr: { basstromme: "x...x...", klapp: "....x...", hihat: "..x...x." } }], { navn: ["Fele", "Synth og beat"] }) },
    { t: "Tonene er de samme. Klangen og rytmen under er nye. Slik har musikk alltid vandret: Noe blir tatt vare på, og noe blir forandret.\n\nDet som **bevares**, er grunnen til at vi kjenner den igjen. Det som **fornyes**, er ofte grunnen til at noen gidder å spille den." },
    { t: "**Tre måter å ta vare på en slått:**\n\n1. **Noter** viser tonene, men ikke klangen.\n2. **Lydopptak** viser klangen, men bare fra én dag.\n3. **En læremester** viser alt, men lever ikke evig.\n\nSterkest er de sammen.", f: F.bilde("spelemann", { navn: ["fele", "bue", "tramp"] }) },
    { t: "**Hvem har du den etter?** I folkemusikken forteller man hvem man har lært av. Da ser vi veien slåtten har gått. Endrer hver utøver bare én tone, kan forskere til og med finne ut hvem som lærte av hvem. Det skal du prøve i oppgavene." },
    { t: "**UNESCO** har egne lister. Én er for **immateriell kulturarv**, altså noe folk gjør: musikk og dans fra Setesdal (2019), reggae (2018), gamelan (2021). En annen, **Memory of the World**, er for dokumenter og arkiver." },
    { t: "**Vanlig feil:** å tro at det gamle alltid er urgammelt. Songdansen slik vi kjenner den, er fra 1902. Gruppespill på taiko er fra 1951.\n\n**Triks:** Spør alltid «Fra når?» og «Hvem sier det?»." },
    { t: "**Din tur:** Lær bort en sang eller regle til noen uten å skrive den ned. Be hen lære den videre til én til. Hør på den siste utgaven. Hva er bevart, og hva er endret?" }
  ],
  oppgave: blanding(["QQKTPL", "QKTPLLS", "QTXKLSPQ", "QTXKPLSQ", "QQXSLPFF"], { Q: spm(bevQ, "Tenk på hva som blir tatt vare på, og hva som får endre seg."), P: sanne(bevP, "Pass på ordene alltid, aldri og alle."), K: (n, r) => bevK[r.av(["s", "v", "f"])](n, r), T: bevT, X: bevX, F: bevF, L: fornyet, S: stemma })
});
}
