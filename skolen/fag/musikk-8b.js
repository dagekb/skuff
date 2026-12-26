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


/* ---------- Lydlære ---------- */
const BOL = (hz, styrke = .5, form = "sine", ms = 10, alt = "En lydbølge") => F.bolge({ hz, styrke, form, ms, b: 340, h: 96 }).replace(/aria-label="[^"]*"/, `aria-label="${alt}"`);
const lyQ = lesQ(`
12 # Hva er **lyd**? # Svingninger som brer seg i et stoff # Luft som flytter seg fra høyttaleren til øret ~ Lufta svinger fram og tilbake, men den reiser ikke med.|Strøm som øret fanger opp|Lys med lav fart # Strengen skyver lufta sammen og trekker den fra hverandre. Det mønsteret går videre til øret. # Hva gjør en gitarstreng etter at du har slått på den?
12 # Hva måles i **hertz**? # Svingninger i sekundet # Hvor sterk lyden er ~ Styrken måles i desibel.|Hvor langt lyden når|Hvor lenge tonen varer # 440 hertz betyr 440 svingninger i sekundet. Det er stemmetonen A. # Hva teller du når du teller frekvens?
12 # Hva hører du når **frekvensen** øker? # Tonen blir lysere # Tonen blir sterkere ~ Det er amplituden.|Tonen varer lenger|Tonen blir mørkere # Flere svingninger i sekundet gir en lysere tone. # Hva skjer med en streng når du strammer den?
123 # Hva hører du når **amplituden** øker? # Lyden blir sterkere # Tonen blir lysere ~ Det er frekvensen.|Tonen blir kortere|Klangen blir hul # Amplituden er hvor store utslag svingningen har. # Hva ser du på en streng du drar hardt i?
123 # En fiolin og en fløyte spiller samme tone like sterkt. Hvorfor hører du forskjell? # De har ulik blanding av overtoner # De har ulik frekvens på grunntonen ~ Da ville det ikke vært samme tone.|Fiolinen har større fart på lyden|Fløyta har lydbølger uten topp # Klangfargen kommer av overtonene, og av hvordan tonen begynner og slutter. # Hva kan være ulikt når tonehøyden er lik?
123 # Hva er **oktav** når du snakker om frekvens? # Dobbelt så mange svingninger # Åtte flere svingninger|Åtte ganger så mange svingninger ~ Navnet kommer av åtte trinn i skalaen.|Halvannen gang så mange ~ Det er en kvint. # A med 440 Hz og A med 880 Hz er en oktav fra hverandre. # Hva skjer når du halverer lengden på en streng?
234 # Hva er **grunntonen** i en klang? # Den laveste frekvensen, som gir tonen navn # Den sterkeste overtonen|Den første tonen i låta ~ Det er grunntone i en annen betydning.|Lyden av rommet # Overtonene ligger over grunntonen. Øret smelter dem sammen til én tone. # Hvilken av frekvensene ligger nederst?
234 # Omtrent hvilke frekvenser kan et ungt øre høre? # 20 til 20 000 Hz # 20 til 200 Hz|2 000 til 200 000 Hz|440 til 880 Hz # Med alderen hører man dårligere øverst. Flaggermus bruker lyd langt over det vi hører. # Kan du høre både dype basstoner og høye pip?
234 # Du ser lynet og hører tordenen tre sekunder senere. Hvor langt borte er det? # Omtrent én kilometer # Tre kilometer ~ Lyden bruker omtrent tre sekunder på hver kilometer.|Tre hundre meter|Ti kilometer # Lyden går omtrent 340 meter i sekundet, og 3 · 340 m er 1020 m. # Hvor langt går lyden på ett sekund?
234 # Hvorfor klinger en gitar sterkere enn en streng alene? # Kroppen svinger med og flytter mer luft # Strengen svinger fortere|Treverket lager strøm|Lydhullet lager nye toner # Det kalles resonans. En tynn streng flytter lite luft, men lokket er stort. # Hvilken del av gitaren er størst?
345 # To gitarer spiller nesten samme tone, og du hører lyden «vibrere» sakte. Hva er det? # Svevning, fordi frekvensene er litt ulike # Ekko fra veggen|At begge strengene er for gamle|At gitarene er for like # 440 Hz og 442 Hz gir to svevninger i sekundet. Når de forsvinner, stemmer det. # Hva skjer når to nesten like svingninger legges sammen?
345 # Du skal gjøre et opptak **mørkere** uten å endre tonen. Hva gjør du? # Demper de høyeste overtonene # Senker frekvensen på grunntonen ~ Da blir det en annen tone.|Øker amplituden|Gjør opptaket lengre # En EQ kan skru ned de høye frekvensene. Tonen er den samme, men klangen blir rundere. # Hvilke frekvenser gjør en lyd skarp?
345 # Hvorfor høres en stemme annerledes ut i telefonen? # Telefonen fjerner de dypeste og lyseste frekvensene # Telefonen senker farten på lyden|Stemmen får færre svingninger i grunntonen|Lyden går gjennom lufta to ganger # Mange telefonsamtaler sender bare en del av frekvensene. Du kjenner likevel igjen stemmen. # Hva kan være borte selv om ordene er tydelige?
45 # Lufta i en fløyte svinger. Hvorfor blir tonen lysere når du åpner hull? # Luftsøyla blir kortere # Lufta blir varmere|Du blåser hardere|Det kommer flere lyder ut # Kort luftsøyle svinger fortere, akkurat som en kort streng. # Hva har kort streng og kort luftsøyle til felles?
45 # Et lydopptak spilles av i dobbel fart uten andre endringer. Hva skjer med tonehøyden? # Den går opp en oktav # Den er uendret ~ Noen programmer kan rette det opp, men da er det gjort noe mer med lyden.|Den går ned en oktav|Den blir dobbelt så sterk # Alle svingningene kommer dobbelt så fort. Da dobles alle frekvensene. # Hvor mange svingninger blir det i sekundet?`, "Skill mellom tonehøyde, styrke og klang.");
const lyP = lesP(`
12 # Jo flere svingninger i sekundet, desto lysere tone. # Jo flere svingninger i sekundet, desto sterkere lyd.
12 # Lyd trenger luft, vann eller et annet stoff å gå gjennom. # Lyd går best gjennom tomt rom.
12 # 1000 hertz er tusen svingninger i sekundet. # 1000 hertz er tusen svingninger i minuttet.
123 # En sterk og en svak tone kan ha samme frekvens. # En sterk tone har alltid høyere frekvens enn en svak.
123 # Klangfargen gjør at du skiller en trompet fra et piano. # Bare tonehøyden gjør at du skiller en trompet fra et piano.
234 # Overtonene ligger over grunntonen. # Overtonene ligger under grunntonen.
234 # En oktav opp er dobbel frekvens. # En oktav opp er åtte ganger frekvensen.
234 # Lyd går omtrent 340 meter i sekundet i luft. # Lyd går like fort som lys.
345 # En ren sinustone har ingen overtoner. # En ren sinustone har flest overtoner av alle.
345 # 10 desibel mer oppleves som omtrent dobbelt så sterkt. # 10 desibel mer oppleves som ti ganger så sterkt.
345 # Starten på tonen er viktig for at du skal kjenne igjen instrumentet. # Starten på tonen har ingenting å si for klangen.
45 # Når frekvensene ligger tett, kan du høre svevninger. # Når frekvensene ligger tett, blir det helt stille.`);
const lyK = kurvene(["Tonehøyde", "Styrke", "Klangfarge"], `
0 # Du strammer gitarstrengen # Strengen svinger fortere.
0 # Antall svingninger i sekundet dobles # Det er en oktav opp.
0 # Du korter ned strengen med en finger # Kort streng svinger fortere.
0 # Lufta i et kortere rør svinger # Kort luftsøyle gir lys tone.
0 # Hertz-tallet går ned # Lavere frekvens gir mørkere tone.
1 # Utslagene på bølgen blir større # Det er amplituden.
1 # Du slår hardere på tromma # Skinnet svinger med større utslag.
1 # Desibeltallet går ned # Desibel måler styrken.
1 # Du går lenger unna høyttaleren # Lyden brer seg ut og blir svakere.
2 # Overtonene blir flere # Blandingen av overtoner gir klangen.
2 # Samme tone på obo i stedet for fløyte # Tonen er lik, men blandingen er en annen.
2 # Du skrur ned de høye frekvensene i en EQ # Grunntonen er den samme.
2 # Bølgen får en mer hakkete form # Formen på bølgen viser overtonene.
2 # Du spiller nær stolen, og lyden blir skarp # Der får du mer av overtonene.`, { sp: "Hva endrer seg mest?", en: t => `${pkt(t)}\n\nHva er det som endrer seg?`, alle: k => `Hva endrer **${k.toLowerCase()}n**?`, hint: "Hvor fort svinger det? Hvor mye svinger det? Hvilken form har bølgen?" });
const lyB = begreper(`
frekvens # antall svingninger i sekundet
amplitude # hvor store utslag svingningen har
hertz # én svingning i sekundet
desibel # måler hvor sterk lyden er
klangfarge # det som gjør at samme tone låter ulikt på to instrumenter
overtoner # svakere toner som klinger over grunntonen
grunntone # den laveste frekvensen i klangen
oktav # avstanden når frekvensen dobles
resonans # noe annet begynner å svinge med
sinustone # en helt ren tone uten overtoner # 2345
svevning # langsom vibrering når to frekvenser nesten er like # 345
støy # lyd uten en bestemt tonehøyde # 2345
anslag # det aller første øyeblikket av tonen # 345`);
const lyR = raskAv(`
Svingninger per sekund # frekvens
Måles i hertz # frekvens
Hvor store utslag # amplitude
Måles i desibel # styrke
Dobbel frekvens # en oktav opp
Halv frekvens # en oktav ned
Ren tone # sinus
Gir klangfargen # overtoner
Lydens fart # 340 m/s
Stemmetonen A # 440 Hz
En oktav over A 440 # 880 Hz
En oktav under A 440 # 220 Hz
Kort streng # lys tone
Lang streng # mørk tone
Laveste vi hører # 20 Hz
Noe svinger med # resonans`);
// Bølgeformer og en lyd som ligger nær: jevn, firkant og sagtann
const FORM3 = { sine: ["okarina", "rund og ren, nesten uten overtoner", "jevn"], square: ["firkant", "hul, som i et gammelt dataspill", "firkantet"], sawtooth: ["sagtann", "skarp og surrende, med mange sterke overtoner", "taggete"] };
const HZ8 = { C3: 131, F3: 175, G3: 196, A3: 220, C4: 262, D4: 294, E4: 330, F4: 349, G4: 392, A4: 440, H4: 494, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784, A5: 880 };
aattende({
  id: "mu8-lydlaere", navn: "Lydlære: frekvens og klang", ikon: "🌊", kap: "Lyd og musikkprogram", om: "Hvorfor en tone er lys, sterk eller skarp, og hvordan du ser det på bølgen.",
  forklar: () => [
    { t: "Hør tre utgaver av tonen A. Noe er likt, og noe er ulikt.\n\nHva ville du sagt til en som ikke hørte dem?", f: F.lyder([{ n: "A4:3", i: "okarina", bpm: 90 }, { n: "A4:3", i: "firkant", bpm: 90, s: .5 }, { n: "A4:3", i: "sagtann", bpm: 90, s: .5 }], { navn: ["Lyd 1", "Lyd 2", "Lyd 3"] }) },
    { t: "Lyd er **svingninger**. **Frekvensen** er antall svingninger i sekundet og måles i hertz (Hz). Flere svingninger gir lysere tone.\n\nØverst: 200 Hz. Nederst: 400 Hz. Det er en **oktav** mellom.", f: BOL(200, .6, "sine", 20, "En bølge med fire svingninger") + BOL(400, .6, "sine", 20, "En bølge med åtte svingninger på samme tid") },
    { t: "**Amplituden** er hvor store utslagene er. Større utslag gir sterkere lyd, men samme tone.\n\nTa på bølgen selv: endre frekvens, styrke og form.", f: F.tonelab({ hz: 220, styrke: .4, form: "sine" }) },
    { t: "En streng svinger på flere måter samtidig. Over **grunntonen** ligger **overtonene**: 2, 3, 4 og 5 ganger så mange svingninger.\n\nSkru dem av og på, og hør klangen skifte. Tonen er den samme.", f: F.sim("overtoner", { d1: 100, d2: 50, d3: 25, d4: 0, d5: 0 }) },
    { t: "Blandingen av overtoner er **klangfargen**. Derfor hører du forskjell på instrumenter som spiller samme tone.\n\nStarten på tonen betyr også mye. Hør fire instrumenter på samme A.", f: F.lydbord([["Klarinett", "klarinett"], ["Fiolin", "fiolin"], ["Piano", "piano"], ["Trompet", "trompet"]].map(([navn, i]) => ({ navn, ikon: "🎵", s: { n: "A4:3", i, bpm: 90 } }))) },
    { t: "**Trikset** når du ser på en lydbølge: Tett eller spredt? Det er **tonehøyden**. Høy eller lav? Det er **styrken**. Rund eller taggete? Det er **klangen**." },
    { t: "**Vanlig feil:** å blande høy tone og høy lyd. «Skru ned lyden» handler om amplitude. «Syng dypere» handler om frekvens.\n\nHør en svak lys tone og en sterk dyp tone.", f: F.lyder([{ n: "E6:3", i: "floyte", bpm: 90, s: .25 }, { n: "C3:3", i: "trombone", bpm: 90, s: 1 }], { navn: ["Lys og svak", "Dyp og sterk"] }) },
    { t: "Din tur: strengen er 65 cm og svinger 110 ganger i sekundet eller mer. Gjør den så dyp du kan, og så så lys du kan.\n\nHvilken av de tre innstillingene virket mest?", f: F.sim("streng", { lengde: 65, tykk: .5, kraft: 60 }) }
  ],
  rask: r => lyR(r),
  oppgave: blanding(["QPBKWLM", "QPBKWLOM", "QPKRFOSMB", "QPROFSTM", "QROSTMFT"], {
    Q: spm(lyQ), P: sanne(lyP, "Skill mellom frekvens, amplitude og klang."), K: (n, r) => lyK[r.av(["s", "v", "f"])](n, r), B: (n, r) => lyB[r.av(["p", "o", "h"])](n, r),
    W: (n, r) => { const k = r.hel(0, 2); if (k === 0) { const l = r.trekk([100, 200, 300, 400, 500, 600], 3), hoy = r.sjanse(.5), z = (hoy ? Math.max : Math.min)(...l); return { type: "valg", sp: `Alle bildene viser like lang tid. Hvilken bølge gir den **${hoy ? "lyseste" : "mørkeste"}** tonen?`, svar: { f: bred(BOL(z)) }, feil: l.filter(x => x !== z).map(x => ({ f: bred(BOL(x)) })), hint: "Tell svingningene.", losning: `Bølgen har ${z / 100} svingninger på samme tid. ${hoy ? "Tettest er lysest" : "Mest spredt er mørkest"}.` }; } if (k === 1) { const hz = r.av([200, 300, 400]), l = r.bland([.2, .5, .9]), st = r.sjanse(.5), z = st ? .9 : .2; return { type: "valg", sp: `Hvilken bølge gir den **${st ? "sterkeste" : "svakeste"}** lyden?`, svar: { f: bred(BOL(hz, z)) }, feil: l.filter(x => x !== z).map(x => ({ f: bred(BOL(hz, x)) })), hint: "Styrken er høyden på bølgen, ikke hvor tett den er.", losning: `${st ? "Størst" : "Minst"} utslag gir **${st ? "sterkest" : "svakest"}** lyd. Tonehøyden er lik i alle.` }; } const a = r.av([200, 300]), sp = r.sjanse(.5); return { type: "valg", sp: "Se på de to bølgene. De viser like lang tid. Hva er ulikt?", fig: BOL(a, .5) + BOL(sp ? a * 2 : a, sp ? .5 : .95), svar: sp ? "Tonehøyden" : "Styrken", feil: [sp ? "Styrken" : "Tonehøyden", "Klangfargen", "Farten til lyden"], hint: "Er det antallet topper, høyden på dem eller formen som er endret?", losning: sp ? "Den nederste har dobbelt så mange svingninger. Den er en **oktav lysere**, men like sterk." : "Antall svingninger er likt, men utslagene er større. Tonen er den samme, bare **sterkere**." }; },
    L: (n, r) => { const t = r.av(["G4", "A4", "C5", "E4", "D4"]), i = r.av(["floyte", "klarinett", "trompet", "fiolin", "obo"]), v = r.hel(0, 3), nv = ["Frekvensen", "Amplituden", "Klangfargen", "Lengden"], j = r.av(["floyte", "trompet", "fiolin", "obo", "piano"].filter(x => x !== i)), o = { n: t + ":2", i, bpm: 90, s: v === 1 ? .22 : .8 }, a = r.sjanse(.5), b = [{ ...o, n: opp1(t) + ":2" }, { ...o, s: 1 }, { ...o, i: j }, { ...o, n: t + ":5" }][v], l = a ? [o, b] : [b, o], sk = ["har dobbelt så mange svingninger i sekundet som", "har mye større utslag enn", "har en annen blanding av overtoner enn", "varer mer enn dobbelt så lenge som"][v]; return { type: "valg", sp: "Bare **én** ting er ulik i de to lydene. Hva?", hor: l, hornavn: LYD12, hortekst: `${LYD12[a ? 1 : 0]} ${sk} ${LYD12[a ? 0 : 1].toLowerCase()}. Resten er likt.`, svar: nv[v], feil: nv.filter(x => x !== nv[v]), hint: "Nynn begge. Er tonen lik? Er styrken lik? Er det samme instrument?", losning: `**${nv[v]}** er ulik: ${LYD12[a ? 1 : 0].toLowerCase()} ${sk} ${LYD12[a ? 0 : 1].toLowerCase()}.` }; },
    F: (n, r) => { const k = Object.keys(FORM3), a = r.av(k), t = r.av(["A3", "C4", "E4", "G4"]); return { type: "valg", sp: "Hvilken bølgeform passer til lyden?", hor: { n: t + ":3", i: FORM3[a][0], bpm: 80, s: .6 }, hortekst: `Klangen er ${FORM3[a][1]}.`, svar: { f: bred(BOL(300, .7, a, 10, "En lydbølge")) }, feil: k.filter(x => x !== a).map(x => ({ f: bred(BOL(300, .7, x, 10, "En lydbølge")) })), hint: "Rund bølge gir rund klang. Skarpe hjørner betyr mange overtoner.", losning: `Klangen er ${FORM3[a][1]}. Da er bølgen **${FORM3[a][2]}**.` }; },
    R: (n, r) => { const ms = n < 4 ? 10 : r.av([5, 10, 20]), sv = r.hel(2, 8), hz = sv * 1000 / ms; return { type: "tall", sp: `Bildet viser **${ms} millisekunder**. Hva er frekvensen?`, fig: BOL(hz, .7, n > 4 ? r.av(["sine", "triangle"]) : "sine", ms), svar: hz, enhet: "Hz", hint: `Tell hele svingninger. Hvor mange slike biter på ${ms} millisekunder går det på ett sekund?`, losning: { t: `Det er ${sv} svingninger på ${ms} ms, og ${1000 / ms} slike biter i ett sekund.`, f: F.steg([`${sv} · ${1000 / ms} = ${hz}`]) } }; },
    O: (n, r) => { const v = r.av(n < 3 ? [0, 1] : [0, 1, 2, 3, 3, 4]), a = r.av([110, 130, 150, 200, 220, 250, 300, 330, 440]); if (v < 2) { const opp = v === 0; return { type: "tall", sp: `En tone har **${a} Hz**. Hvilken frekvens har tonen en **oktav ${opp ? "høyere" : "lavere"}**?`, svar: opp ? a * 2 : a / 2, enhet: "Hz", hint: "En oktav opp er dobbelt så mange svingninger.", losning: `${opp ? `${a} · 2` : `${a} : 2`} = **${tall(opp ? a * 2 : a / 2)} Hz**.` }; } if (v === 2) return { type: "tall", sp: `En tone har **${a} Hz**. Hvilken frekvens har tonen **to oktaver** høyere?`, svar: a * 4, enhet: "Hz", hint: "Doble én gang for hver oktav.", losning: `${a} · 2 · 2 = **${tall(a * 4)} Hz**.` }; if (v === 3) { const m = r.hel(1, 4); return { type: "tall", sp: `Grunntonen er **${a} Hz**. Hvilken frekvens har **${m}. overtone**?`, svar: a * (m + 1), enhet: "Hz", hint: "1. overtone har dobbelt så mange svingninger som grunntonen, 2. overtone tre ganger så mange.", losning: `${m}. overtone har ${m + 1} ganger frekvensen: ${m + 1} · ${a} = **${tall(a * (m + 1))} Hz**.` }; } const s = r.hel(2, 9); return { type: "tall", sp: `Du klapper mot en fjellvegg og hører ekkoet etter **${s} sekunder**. Lyden går 340 meter i sekundet.\n\nHvor langt er det **til** fjellet?`, svar: s * 170, enhet: "m", hint: "Lyden går fram og tilbake på den tiden.", losning: `Lyden går ${s} · 340 = ${tall(s * 340)} m. Det er fram og tilbake, så fjellet er **${tall(s * 170)} m** unna.` }; },
    T: (n, r) => { const f = r.hel(1, 5), a = r.av([220, 330, 440, 392]), b = a + (r.sjanse(.5) ? f : -f), v = r.sjanse(.5); return v ? { type: "tall", sp: `To strenger spilles sammen: **${a} Hz** og **${b} Hz**. Hvor mange **svevninger** hører du i sekundet?`, svar: f, hint: "Antallet svevninger er forskjellen på de to frekvensene.", losning: `${Math.max(a, b)} − ${Math.min(a, b)} = **${f}** svevninger i sekundet. Når de er borte, er strengene like.` } : { type: "valg", sp: `Stemmegaffelen er **${a} Hz**. Strengen din er for ${b > a ? "høy" : "lav"}, og du hører **${f} ${f > 1 ? "svevninger" : "svevning"}** i sekundet.\n\nHvilken frekvens har strengen?`, svar: `${b} Hz`, feil: [...new Set([`${a - (b - a)} Hz`, `${a} Hz`, `${a * 2} Hz`, `${a + (b > a ? 10 : -10)} Hz`])].slice(0, 3), hint: "Svevningene er forskjellen mellom de to tallene.", losning: `For ${b > a ? "høy" : "lav"} betyr ${b > a ? "flere" : "færre"} svingninger: ${a} ${b > a ? "+" : "−"} ${f} = **${b} Hz**.` }; },
    S: (n, r) => r.av([
      () => { const k = r.av([90, 100, 110]), h = SIM.streng.verdi({ lengde: 65, tykk: .5, kraft: k }).hz; return { type: "sim", sp: `Stem strengen: stram den til den svinger minst **${h} ganger** i sekundet.`, sim: "streng", start: { lengde: 65, tykk: .5, kraft: r.av([30, 40, 50]) }, vis: ["kraft"], maal: { hz: [h, 2000] }, riktige: { kraft: k }, hint: "Mer kraft gir raskere svingninger.", losning: `Ved ${k} newton svinger den ${h} ganger i sekundet.` }; },
      () => { const L = r.av([60, 80, 100]), h = SIM.streng.verdi({ lengde: L, tykk: .5, kraft: 70 }).hz; return { type: "sim", sp: `Strengen er ${L} cm. Gjør tonen **en oktav høyere** bare ved å endre lengden.`, sim: "streng", start: { lengde: L, tykk: .5, kraft: 70 }, vis: ["lengde"], maal: { lengde: [L / 2 - 1, L / 2 + 1] }, riktige: { lengde: L / 2 }, hint: `En oktav opp er dobbel frekvens, altså omtrent ${2 * h} svingninger.`, losning: `Halv lengde gir dobbel frekvens: **${L / 2} cm**. På en gitar er det 12. bånd.` }; },
      () => ({ type: "sim", sp: "Lag en **ren tone** uten en eneste overtone.", sim: "overtoner", start: { d1: 100, d2: r.av([25, 50]), d3: 25, d4: r.av([0, 25]), d5: 0 }, maal: { d1: [25, 100], d2: [0, 0], d3: [0, 0], d4: [0, 0], d5: [0, 0] }, riktige: { d1: 100, d2: 0, d3: 0, d4: 0, d5: 0 }, hint: "Bare den nederste frekvensen skal være med.", losning: "Med bare grunntonen er bølgen helt jevn. Det kalles en **sinustone**." }),
      () => ({ type: "sim", sp: "Lag en **hul** klang: ta med grunntonen og de frekvensene som er **3 og 5 ganger** så høye. Resten skal være borte.", sim: "overtoner", start: { d1: 100, d2: 50, d3: 0, d4: r.av([25, 50]), d5: 0 }, maal: { d1: [25, 100], d2: [0, 0], d3: [25, 100], d4: [0, 0], d5: [25, 100] }, riktige: { d1: 100, d2: 0, d3: 25, d4: 0, d5: 25 }, hint: "3 ganger frekvensen er 2. overtone, og 5 ganger er 4. overtone.", losning: "Grunntone, 2. og 4. overtone gir en hul klang. Et klarinettrør har mye av akkurat dem i det dype leiet." })
    ])(),
    M: (n, r) => { if (n > 3 && r.sjanse(.5)) { const [g, l] = r.av([["C3", ["C4", "G4", "C5"]], ["F3", ["F4", "C5", "F5"]], ["G3", ["G4", "D5", "G5"]]]); return { type: "klaviatur", sp: `Grunntonen er **${TN(g)}** med omtrent ${HZ8[g]} Hz. Spill de tre første **overtonene**: omtrent ${l.map((x, i) => (i + 2) * HZ8[g]).join(", ")} Hz.`, svar: l, fra: g, til: g === "C3" ? "E5" : g === "F3" ? "F5" : "G5", navn: n < 5, hint: "Dobbel frekvens er en oktav opp. Den neste ligger en kvint over, og så kommer oktaven igjen.", losning: `Overtonene er **${l.map(TN).join(" – ")}**. De er 2, 3 og 4 ganger grunntonen.` }; } const opp = r.sjanse(.5), t = r.av(["C4", "D4", "E4", "F4", "G4", "A4"]), a = opp ? t : opp1(t), b = opp ? opp1(t) : t; return { type: "klaviatur", sp: `Tonen **${TN(a)}** har omtrent **${HZ8[a]} Hz**. Spill tonen som har omtrent **${HZ8[b]} Hz**.`, svar: [b], fra: "C4", til: "A5", navn: n < 3, hint: opp ? "Tallet er dobbelt så stort." : "Tallet er halvparten så stort.", losning: `${opp ? "Dobbel" : "Halv"} frekvens er en **oktav ${opp ? "opp" : "ned"}**: ${TN(b)}.` }; }
  })
});

/* ---------- Musikkprogram ---------- */
// Pianorull: toner som streker. l er noter på vanlig form («C4 E4:2 r G4»), x er slag, y er tonehøyde
const RULL = (l, { fra = "C4", til = "C5", slag = 4, navn = false, alt = "En pianorull med streker" } = {}) => { const a = F.mus.midi(fra), b = F.mus.midi(til), n = b - a + 1, H = n > 14 ? 12 : 15, W = 340, x0 = 46, sw = (W - x0 - 4) / slag, Y = m => 4 + (b - m) * H; let s = "", t = 0; for (let m = a; m <= b; m++) { const no = F.mus.tone(m), sv = /[#b]/.test(no); s += `<rect x="${x0}" y="${Y(m)}" width="${W - x0 - 4}" height="${H}" fill="var(--${sv ? "svak" : "felt"})" fill-opacity="${sv ? .22 : 1}"/><rect x="4" y="${Y(m)}" width="${x0 - 6}" height="${H}" fill="${sv ? "#26262b" : "#fffdf8"}" stroke="#8a8a93" stroke-width=".6"/>`; if (!sv && (navn || no[0] === "C")) s += `<text x="${x0 - 8}" y="${Y(m) + H - 3.5}" font-size="${H - 3}" font-weight="700" text-anchor="end" fill="#26262b">${nn(no)}</text>`; } for (let i = 0; i <= slag * 2; i++) s += `<path d="M${x0 + i * sw / 2} 4v${n * H}" stroke="var(--svak)" stroke-opacity="${i % 2 ? .35 : .9}" stroke-width="${i % 8 ? 1 : 2}"/>`; for (const x of l.split(/\s+/).filter(x => x !== "|")) { const [no, d] = x.split(":"), v = d ? +d : 1; if (no !== "r") for (const q of no.split("+")) s += `<rect x="${x0 + t * sw + 1}" y="${Y(F.mus.midi(q)) + 1}" width="${v * sw - 3}" height="${H - 2}" rx="3" fill="#1c62b8" stroke="#fff" stroke-width="1"/>`; t += v; } return F.svg(W, n * H + 8, s, { alt, maks: 380 }); };
// Det samme klippet spilt litt ujevnt (0) og kvantisert (1)
const UJ = [[["E4", .5], ["G4", .5], ["A4", 1], ["G4", .5], ["E4", .5], ["D4", 1]], [["C4", .5], ["E4", .5], ["G4", .5], ["E4", .5], ["F4", 1], ["D4", 1]], [["A3", .5], ["C4", .5], ["E4", 1], ["D4", .5], ["C4", .5], ["A3", 1]], [["G4", 1], ["E4", .5], ["D4", .5], ["C4", .5], ["D4", .5], ["E4", 1]]], SKEIV = [.12, -.1, .14, -.13, .1, -.13];
const UJEVN = (q, b = 0) => { const l = UJ[b], rk = [...l, ...l]; return { bpm: 92, spor: [{ n: rk.map(([t, d], i) => `${t}:${q ? d : Math.round((d + SKEIV[i % 6]) * 100) / 100}`).join(" "), i: "elgitar" }], tr: { hihat: rad("x.x.x.x.x.x.x.x.", 2) } }; };
const KLIPT = BOL(300, 1.7, "sine", 10, "En lydbølge der toppene er kuttet flate").replace(/ d="M0 48L?[^"]*L[^"]*"/, d => d.replace(/([ML])([\d.]+) (-?[\d.]+)/g, (a, k, x, y) => `${k}${x} ${Math.max(10, Math.min(86, +y))}`));
const dawD = delene("daw", `
knapper # avspillingsknappene # spill av, stopp og ta opp
spor # sporene # hvert instrument eller hver stemme har sin egen linje
klipp # lydklippet # et opptak som kan flyttes, klippes og kopieres
midi # MIDI-klippet # beskjeder om hvilke toner som skal spilles, og hver tone kan endres etterpå
hode # avspillingshodet # viser hvor i låta du er
mikser # mikseren # her stiller du styrken på hvert spor`, { om: "musikkprogrammet" });
const midiD = delene("midi", `
rull # pianorullen # et rutenett der tida går mot høyre og høye toner ligger øverst
note # én tone # lang strek betyr lang tone
styrke # anslagsstyrken # høye søyler betyr harde slag
keyboard # MIDI-keyboardet # lager ingen lyd selv, men sender beskjeder
tangent # tangenten som holdes nede # den samme tonen som streken i rutenettet`, { om: "MIDI-tegningen" });
const mpQ = lesQ(`
12 # Hva er en **DAW**? # Et program der du tar opp, lager og mikser musikk # En mikrofon med innebygd minne|Et noteark på skjermen|En avtale med et plateselskap # DAW er en engelsk forkortelse for digital lydarbeidsstasjon. # Hvor legger du sporene over hverandre?
12 # Hva er et **spor**? # En egen linje for ett instrument eller én stemme # Hele låta fra start til slutt|En feil i opptaket|Avstanden mellom to toner # Med hvert instrument på sitt spor kan du endre ett uten å røre de andre. # Hvorfor vil du ha sang og gitar hver for seg?
12 # Hva gjør en **loop**? # Gjentar en bit om og om igjen # Spiller låta baklengs|Tar opp alle sporene på nytt|Fjerner støy # En loop på to takter kan bære et helt vers. # Hva betyr det engelske ordet for «løkke»?
123 # Hva lagres i et **MIDI-klipp**? # Beskjeder om toner, tid og anslag # Et opptak av lyden fra pianoet ~ Det er et lydklipp.|Teksten til sangen|En film av den som spiller # MIDI har ingen lyd i seg. Derfor kan du bytte instrument etterpå. # Hvorfor kan et MIDI-klipp låte som piano nå og fiolin om et minutt?
123 # Hva betyr det å **kvantisere**? # Å flytte toner til nærmeste rute # Å øke antallet spor|Å gjøre lyden sterkere|Å skrive låta ut på papir # Da blir rytmen helt jevn. For mye kan gjøre musikken stiv. # Hva skjer med et slag som kom litt for sent?
123 # Hvorfor skal du bruke **hodetelefoner** når du legger sang over et komp? # Så kompet ikke kommer med i mikrofonen # Så stemmen blir lysere|Så datamaskinen går fortere|Så ingen andre hører feilene ~ Det kan være greit, men det er ikke den tekniske grunnen.  # Kommer kompet inn i sangsporet, kan du ikke lenger endre dem hver for seg. # Hva ville mikrofonen fange opp fra høyttalerne?
234 # Hva er **klipping** i et opptak? # Lyden er for sterk og blir forvrengt # Opptaket er for kort|Et spor er slettet|To spor er limt sammen ~ Det heter å skjøte eller lime. # Toppene på bølgen blir kuttet. Det kan ikke rettes etterpå, så skru ned før du tar opp. # Hva skjer med toppene når det ikke er plass til dem?
234 # Hva er **latens**? # Forsinkelsen fra du spiller til du hører det # Avstanden til høyttaleren|Hvor mange spor du har|Styrken på mikrofonen # Merker du en liten forsinkelse når du spiller inn, er det vanskelig å holde rytmen. # Hva er det som kommer for sent?
234 # Du sang refrenget bra én gang. Hvordan bruker du det i alle refrengene? # Kopierer klippet til de andre stedene # Skrur opp styrken på det ene|Synger det på nytt til det blir likt|Kvantiserer hele låta # Mange synger likevel nye refrenger, for små forskjeller gir liv. # Hva kan du gjøre med et klipp som du ikke kan med en lyd i rommet?
234 # Hva er forskjellen på **solo** og **mute**? # Solo lar deg høre bare ett spor, og mute skrur av ett # Solo er for sang, og mute er for trommer|Solo gjør sporet sterkere, og mute gjør det svakere|Det er to navn på samme knapp # Med solo finner du støy og feil i ett spor. Med mute hører du hva låta er uten det. # Hva betyr de to ordene ellers?
345 # Du skal sende ferdig låt til noen som skal **mikse** den videre. Hva sender du? # Hvert spor som egen WAV-fil # Én MP3 med alt sammen|Et skjermbilde av prosjektet|Bare MIDI-klippet med trommene # WAV har full kvalitet, og med ett spor per fil kan mikseren stille alt hver for seg. # Hva må den andre kunne endre?
345 # Hva mister du når du lagrer som **MP3**? # Deler av lyden som er vanskelige å høre # Halvparten av låta|Tonearten|Alle de dype tonene # Formatet fjerner det øret merker minst. Fila blir mye mindre. # Hvordan kan en fil bli fire ganger mindre?
345 # Hvorfor tar musikere opp med **metronomklikk** i ørene? # Da passer alle sporene til det samme rutenettet # Da slipper man å stemme|Da blir lyden varmere|Det er påbudt i alle programmer # Mye musikk er også spilt inn uten klikk, særlig når bandet spiller sammen i samme rom. # Hva kan du klippe og flytte når tempoet er helt jevnt?
45 # Lyden måles 44 100 ganger i sekundet. Hvorfor så ofte? # For å få med de høyeste tonene vi kan høre # For at fila skal bli stor nok|Fordi lyden går så fort i lufta|For at låta skal vare lenger # Du trenger minst to målinger per svingning. Halvparten av 44 100 er litt over det øret hører. # Hvor mange svingninger i sekundet har de lyseste tonene vi hører?
45 # Et helt kvantisert trommespor kan låte livløst. Hva kan du gjøre? # Flytte noen slag litt og variere styrken # Doble tempoet|Slette backbeaten|Lagre fila en gang til # Mange programmer har en egen funksjon for det, ofte kalt «humanize». # Hva gjør en ekte trommis ulikt fra slag til slag?`, "Tenk på om det handler om lyd, beskjeder eller rekkefølge.");
const mpP = lesP(`
12 # Du kan ha mange spor som spiller samtidig. # Et prosjekt kan bare ha ett spor.
12 # Det er lurt å lagre ofte og ha en kopi et annet sted. # Et musikkprosjekt kan aldri gå tapt når det er lagret én gang.
123 # Et MIDI-klipp kan få en helt ny instrumentlyd etterpå. # Et opptak av gitar kan gjøres om til trompet med ett trykk på instrumentlista.
123 # Et opptak bør ikke gå helt i toppen av måleren. # Et opptak blir best når måleren står i rødt hele tiden.
1234 # Kvantisering flytter toner til rutenettet. # Kvantisering gjør tonene lysere.
234 # WAV-filer er større enn MP3-filer av samme låt. # MP3-filer er større enn WAV-filer av samme låt.
234 # Solo er nyttig når du leter etter støy i ett spor. # Solo sletter alle de andre sporene.
345 # Et MIDI-klipp trenger et instrument i programmet for å gi lyd. # Et MIDI-klipp har lyden lagret inni seg.
345 # Flere målinger og flere bit gir større filer. # Flere målinger gir mindre filer.
45 # For mye kvantisering kan ta bort det levende i rytmen. # Mer kvantisering gir alltid bedre musikk.
45 # Lisensen på en loop sier hva du har lov til. # Alle loops i et musikkprogram er dine så snart du drar dem inn.`);
const mpK = kurvene(["Lydspor", "MIDI-spor", "Begge deler"], `
0 # Vises som en bølgeform # Det er et opptak av selve lyden.
0 # Et opptak av stemmen din # Stemmen kan ikke lagres som tangenttrykk.
0 # Tar mest plass på disken # Lyden er mange tusen målinger i sekundet.
0 # Får med pust og stolskraping # Mikrofonen tar opp alt i rommet.
0 # Blir forvrengt hvis du tar opp for sterkt # Det gjelder lyd, ikke beskjeder.
1 # Vises som streker i en pianorull # Strekene er beskjeder om toner.
1 # Du kan bytte fra piano til fiolin etterpå # Beskjedene er de samme, bare lyden skiftes.
1 # Husker hvor hardt hver tangent ble slått # Det kalles anslagsstyrke.
1 # Tar nesten ingen plass # Det er bare korte beskjeder.
1 # Du kan rette én gal tone i en akkord # Hver tone er en egen strek.
2 # Kan kopieres og gjentas som en loop # Alle klipp kan gjentas.
2 # Kan flyttes på tidslinja # Begge ligger som klipp på et spor.
2 # Har sin egen skyver i mikseren # Hvert spor kan stilles for seg.
2 # Kan skrus av med mute # Mute gjelder sporet, uansett innhold.
2 # Kan få klang som effekt # Effekten legges på lyden som kommer ut av sporet.`, { sp: "Hva passer til hva?", en: t => `«${t}.»\n\nHva passer det på?`, alle: (k, i) => i === 2 ? "Hva gjelder både lydspor og MIDI-spor?" : `Hva passer best på et **${k}**?`, hint: "Er det selve lyden som er lagret, eller beskjeder om hva som skal spilles?" });
const mpB = begreper(`
spor # en egen linje for ett instrument
klipp # en bit lyd eller MIDI på tidslinja
loop # en bit som gjentas
pianorull # rutenett der toner er streker
kvantisering # toner flyttes til nærmeste rute
metronom # klikk som viser pulsen
mute # skrur av ett spor
solo # lar deg høre bare ett spor
eksport # lager én ferdig lydfil av prosjektet
latens # forsinkelse mellom trykk og lyd # 2345
klipping # lyden er for sterk og toppene kuttes # 2345
panorering # plasserer lyden til venstre eller høyre # 2345
lydkort # gjør signalet fra mikrofonen om til tall
programinstrument # gir MIDI-beskjedene en lyd # 345
WAV # lydfil med full kvalitet # 2345
MP3 # liten lydfil der noe er fjernet # 2345`);
const mpR = rekkene(`
123 # Følg lyden når du tar opp sang. # Stemmen får lufta til å svinge|Mikrofonen gjør svingningene om til strøm|Lydkortet gjør strømmen om til tall|Programmet lagrer tallene på et spor # Hva treffer lyden først?
1234 # Du skal lage en låt fra bunnen i et musikkprogram. Hva er en god rekkefølge? # Lag et nytt prosjekt og velg tempo|Legg en beat|Legg bass og akkorder|Ta opp sangen|Eksporter ferdig låt # Rutenettet må være der før du legger noe i det.
234 # Du spilte inn en basslinje på MIDI-keyboardet, og den er litt ujevn. Hva gjør du? # Hør gjennom og finn det som halter|Merk tonene|Velg rutenett, for eksempel åttedeler|Kvantiser|Lytt om det fortsatt lever # Lytt først, og lytt til slutt.
345 # Sangopptaket ble forvrengt. Hva gjør du før neste forsøk? # Syng den sterkeste delen som prøve|Se om måleren går i rødt|Skru ned inngangsstyrken|Prøv igjen til det er litt luft på toppen|Ta opp på nytt # Du må vite hvor sterkt det blir på det sterkeste.
345 # Du skal levere låta. Sett det siste arbeidet i rekkefølge. # Lytt gjennom hele låta|Rett styrken på sporene|Eksporter til én lydfil|Hør fila på en annen høyttaler|Gi fila navn og lever den # Du kan ikke høre på fila før den finnes.`);
const mpRask = raskAv(`
Toner som streker # pianorull
Skrur av ett spor # mute
Hør bare ett spor # solo
Bit som gjentas # loop
Til nærmeste rute # kvantisere
For sterkt opptak # klipping
Forsinkelse # latens
Beskjeder, ikke lyd # MIDI
Lager ferdig fil # eksport
Klikk i ørene # metronom
Liten lydfil # MP3
Full kvalitet # WAV`);
const RMEL = [["C4 E4 G4 E4", "Oppover og litt ned"], ["C4 D4 E4 F4"], ["G4 F4 E4 C4"], ["C4 G4 C4 G4"], ["E4 E4 F4 G4"], ["C5 A4 G4 E4"], ["D4 F4 A4 F4"], ["A4 G4 E4 D4"], ["C4:.5 D4:.5 E4 G4 E4"], ["G4 E4:.5 F4:.5 G4 C5"], ["E4:2 G4 A4"], ["A4:1.5 G4:.5 F4 D4"], ["C4 r E4 G4"], ["F4 A4:.5 G4:.5 F4 C4"], ["D4:.5 E4:.5 F4:.5 G4:.5 A4:2"], ["C5 H4 A4 G4"], ["C4 F4 E4:.5 D4:.5 C4"], ["G4:.5 A4:.5 G4 E4:2"]].map(x => x[0]);
// Et MIDI-klipp før og etter én endring
const ENDR = { "Alt er flyttet opp": ["spiller de samme trinnene, men alle tonene ligger fire halvtoner høyere", (l, t) => ({ n: l.map(x => F.mus.tone(F.mus.midi(x) + 4)) })], "Instrumentet er byttet": ["har de samme tonene og den samme rytmen, men klangen er en annen", (l, t) => ({ n: l, i: "fiolin" })], "Tempoet er satt opp": ["har de samme tonene på kortere tid", (l, t) => ({ n: l, bpm: 170 })], "Tonene kommer i motsatt rekkefølge": ["begynner på den siste tonen og slutter på den første", (l, t) => ({ n: [...l].reverse() })], "Hver tone er blitt kort": ["har like mange toner på de samme slagene, men det er pause mellom dem", (l, t) => ({ n: l, kort: 1 })] };
aattende({
  id: "mu8-musikkprogram", navn: "Musikkprogram: spor, lyd og MIDI", ikon: "🎛️", kap: "Lyd og musikkprogram", om: "Slik er en låt bygd opp i et musikkprogram, og slik retter du den.",
  forklar: () => [
    { t: "Her er en liten låt med fire **spor**. Trykk på navnene for å skru dem av og på.\n\nHva forsvinner når du tar bort bassen?", f: F.mikser({ bpm: 100, spor: [{ navn: "Trommer", tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x..x....x.x....." } }, { navn: "Bass", n: "A2:1.5 A2:.5 E2:1 G2:1 F2:1.5 F2:.5 C3:1 G2:1", i: "elbass" }, { navn: "Akkorder", n: "A3+C4+E4:4 A3+C4+F4:2 G3+H3+D4:2", i: "piano" }, { navn: "Melodi", n: "E4:1.5 D4:.5 C4 E4 F4 E4:.5 D4:.5 D4:2", i: "klarinett" }], paa: ["Trommer", "Bass", "Akkorder", "Melodi"] }) },
    { t: "Slik ser det ut i et musikkprogram. Hvert spor er en linje, og **klippene** ligger på tidslinja fra venstre mot høyre.\n\nTrykk på delene.", f: F.bilde("daw", { trykk: true }) },
    { t: "**Lydklipp** er et opptak. Du ser en bølgeform.\n\n**MIDI-klipp** er beskjeder: hvilken tone, når, hvor lenge og hvor hardt. Du ser streker i en **pianorull**. MIDI har ingen lyd selv.", f: F.bilde("midi", { trykk: true }) },
    { t: "I pianorullen går tida mot høyre, og høye toner ligger øverst. Lang strek er lang tone.\n\nLes den, og hør om du hadde rett.", f: RULL("C4:.5 D4:.5 E4 G4 E4", { navn: true, alt: "Pianorull: to korte streker, så tre lange, oppover og litt ned igjen" }) + F.lyd({ n: "C4:.5 D4:.5 E4 G4 E4", bpm: 90 }, { t: "Hør rullen" }) },
    { t: "Fordi MIDI er beskjeder, kan du endre alt etterpå. Hør det samme klippet med tre ulike instrumenter.", f: F.lyder(["piano", "synthbass", "strykere"].map(i => ({ n: "C4:.5 D4:.5 E4 G4 E4 | D4:.5 E4:.5 F4 D4 C4", bpm: 104, i })), { navn: ["Piano", "Synthbass", "Strykere"] }) },
    { t: "**Kvantisering** flytter tonene til nærmeste rute. Hør et ujevnt opptak og det samme etterpå.\n\nPass på: helt jevnt er ikke alltid best.", f: F.lyder([UJEVN(0), UJEVN(1)], { navn: ["Før", "Etter"] }) },
    { t: "**Vanlig feil:** å ta opp for sterkt. Går måleren i rødt, kuttes toppene på bølgen. Det heter **klipping**, og kan ikke rettes etterpå.\n\nØverst er lyden hel. Nederst er den klippet.", f: BOL(300, .8) + KLIPT },
    { t: "Din tur: åpne et musikkprogram du har, eller et gratis i nettleseren. Legg en beat på ett spor og en bassrytme på et annet.\n\nPrøv så **mute** og **solo**. Hør hva hvert spor gjør." }
  ],
  rask: r => mpRask(r),
  oppgave: blanding(["QPBDDNVK", "QPBDDNVKR", "QKRDNVLTS", "QPRNVLJTSK", "QPRJNLTVS"], {
    Q: spm(mpQ), P: sanne(mpP, "Lyd eller beskjeder? Det avgjør mye."), K: (n, r) => mpK[r.av(["s", "v", "f"])](n, r), B: (n, r) => mpB[r.av(["p", "o", "h"])](n, r), R: mpR,
    D: (n, r) => (r.sjanse(.55) ? dawD : midiD)[r.av(n < 3 ? ["t", "s", "g", "m"] : ["g", "s", "m"])](n, r),
    N: (n, r) => { const l = r.av(n < 3 ? RMEL.filter(x => !x.includes(":") && !x.includes(" r ")) : RMEL), t = l.split(" ").filter(x => x[0] !== "r").map(x => x.split(":")[0]); return { type: "klaviatur", sp: "Spill tonene pianorullen viser, fra venstre mot høyre.", fig: RULL(l, { navn: n < 2 }), svar: t, fra: "C4", til: "C5", navn: n < 4, hint: "Følg streken bort til tangentene. Den nederste raden er C.", losning: `Tonene er **${t.map(TN).join(" – ")}**.` }; },
    V: (n, r) => { const [a, ...f] = r.trekk(n < 3 ? RMEL.filter(x => !x.includes(":")) : RMEL, 3), x = l => ({ f: bred(RULL(l, { alt: "Pianorull" })) }); return { type: "valg", sp: "Hvilken pianorull viser det du hører?", hor: { n: a, bpm: 84 }, sakte: true, hortekst: `Tonene er ${a.split(" ").map(y => { const [t, d] = y.split(":"); return (t === "r" ? "pause" : TN(t)) + (d === ".5" ? " (halvt slag)" : d === "2" ? " (to slag)" : d === "1.5" ? " (halvannet slag)" : ""); }).join(", ")}.`, svar: x(a), feil: f.map(x), hint: "Går det opp eller ned på det andre slaget? Er noen av tonene korte?", losning: `Tonene er **${toner(a)}**. Opp i rullen er opp i tonehøyde.` }; },
    L: (n, r) => { const k = Object.keys(ENDR), v = r.av(k), l = r.av(RMEL.filter(x => !x.includes(":") && !x.includes(" r ") && !/^(\S+) (\S+) \1 \2$/.test(x) && x !== x.split(" ").reverse().join(" "))).split(" "), o = ENDR[v][1](l), e = { n: o.n.map(x => o.kort ? x + ":.25 r:.75" : x).join(" "), i: o.i || "piano", bpm: o.bpm || 92 }; return { type: "valg", sp: "Hør MIDI-klippet før og etter at noen har redigert det. Hva er gjort?", hor: [{ n: l.join(" "), i: "piano", bpm: 92 }, e], hornavn: ["Før", "Etter"], hortekst: `«Etter» ${ENDR[v][0]}.`, svar: v, feil: r.trekk(k.filter(x => x !== v), 3), hint: "Sjekk én ting om gangen: klang, tempo, tonehøyde, rekkefølge.", losning: `**${v}.** «Etter» ${ENDR[v][0]}. I MIDI tar det bare noen sekunder.` }; },
    J: (n, r) => { const f = r.sjanse(.5), b = r.hel(0, 3), l = f ? [UJEVN(1, b), UJEVN(0, b)] : [UJEVN(0, b), UJEVN(1, b)]; return { type: "valg", sp: "Det samme klippet i to utgaver. Hvilken er **kvantisert**?", hor: l, hornavn: LYD12, hortekst: `I ${LYD12[f ? 0 : 1].toLowerCase()} er det nøyaktig like langt mellom alle tonene. I ${LYD12[f ? 1 : 0].toLowerCase()} kommer noen litt tidlig og noen litt sent.`, valg: LYD12, svar: LYD12[f ? 0 : 1], hint: "Lytt til tonene mot hi-haten. Treffer de sammen?", losning: `**${LYD12[f ? 0 : 1]}** ligger på rutenettet. Den andre er slik fingrene spilte den. Hvilken du liker best, er smak.` }; },
    T: (n, r) => r.av([
      () => { const a = r.hel(1, 24) * r.av([1, 1, -1]), t = F.mus.tone(60 + a); return { type: "tall", sp: `I MIDI har hver tone et nummer. **C** midt på pianoet er **60**, og hver halvtone er ett tall.\n\nHvilket nummer har tonen som ligger **${Math.abs(a)} ${Math.abs(a) > 1 ? "halvtoner" : "halvtone"} ${a > 0 ? "over" : "under"}**?`, svar: 60 + a, hint: "Gå opp eller ned fra 60.", losning: `60 ${a > 0 ? "+" : "−"} ${Math.abs(a)} = **${60 + a}**. Det er tonen ${nn(t)}.` }; },
      () => { const [b, k] = r.av([[120, 2], [60, 4], [80, 3], [96, 2.5], [160, 1.5], [150, 1.6], [100, 2.4]]), t = r.av([4, 8, 16, 20]); return { type: "tall", sp: `Låta går i **${b} slag i minuttet** med fire slag i takten. Hvor lenge varer **${t} takter**?`, svar: Math.round(k * t * 10) / 10, enhet: "sekunder", hint: `Hvor mange slag er det til sammen? Ett slag varer 60 : ${b} sekunder.`, losning: `${t} takter er ${t * 4} slag. ${t * 4} · 60 : ${b} = **${tall(Math.round(k * t * 10) / 10)} sekunder**.` }; },
      () => { const m = r.hel(2, 6), s = r.av([1, 4, 6, 8]); return { type: "tall", sp: `En WAV-fil tar omtrent **10 megabyte i minuttet**. Du skal lagre ${s > 1 ? `**${s} spor** som er` : "en låt på"} **${m} minutter**${s > 1 ? " hver" : ""}.\n\nHvor mye plass trenger du?`, svar: m * s * 10, enhet: "MB", hint: s > 1 ? "Regn ut ett spor først." : "Hvor mye tar ett minutt?", losning: `${s > 1 ? `${s} · ` : ""}${m} · 10 = **${m * s * 10} MB**. Som MP3 ville det tatt mye mindre.` }; },
      () => { const t = r.av([1, 2, 4, 8]), d = r.av([8, 16]); return { type: "tall", sp: `Rutenettet er satt til **${d === 8 ? "åttedeler" : "sekstendedeler"}** i 4/4-takt. Hvor mange ruter er det i **${t} ${t > 1 ? "takter" : "takt"}**?`, svar: t * d, enhet: "ruter", hint: `Hvor mange ${d === 8 ? "åttedeler" : "sekstendedeler"} er det i én takt?`, losning: `${t} · ${d} = **${t * d}** ruter.` }; }
    ])(),
    S: (n, r) => r.av([
      () => { const b = r.hel(2, 5); return { type: "sim", sp: `Bitdybden sier hvor mange trinn hver måling kan velge mellom. Still inn nøyaktig **${2 ** b} trinn**.`, sim: "digitalisering", start: { m: 12, b: b > 3 ? 2 : 6 }, vis: ["b"], maal: { trinn: [2 ** b, 2 ** b] }, riktige: { b }, hint: "Hver bit dobler antall trinn.", losning: `${b} bit gir ${Array(b).fill(2).join(" · ")} = **${2 ** b}** trinn. På en CD er det 16 bit, altså ${tall(65536)} trinn.` }; },
      () => { const b = r.av([3, 4]), m = r.av([20, 25, 30]); return { type: "sim", sp: `Den blå trappa skal ligne på den røde bølgen. Still inn minst **${m} målinger** og minst **${2 ** b} trinn**.`, sim: "digitalisering", start: { m: 6, b: 1 }, maal: { malinger: [m, 40], trinn: [2 ** b, 64] }, riktige: { m, b }, hint: "Flere målinger gir smalere trinn. Flere bit gir lavere trinn.", losning: `Med ${m} målinger og ${b} bit følger trappa bølgen mye bedre. Prisen er en større fil: ${m * b} bit.` }; }
    ])()
  })
});

/* ---------- Beat ---------- */
// Mønstre i seksten ruter, med navn og hvilke ruter som er fylt
const RT = t => og([...t].map((c, i) => c === "." ? 0 : i + 1).filter(Boolean).map(String));
const HH8 = { "Jevne fjerdedeler": "x...x...x...x...", "Jevne åttedeler": "x.x.x.x.x.x.x.x.", "Jevne sekstendedeler": "xxxxxxxxxxxxxxxx", "Bare mellom slagene": "..x...x...x...x." };
const SK8 = { "På 2 og 4": "....x.......x...", "Bare på 3": "........x.......", "På alle fire slagene": "x...x...x...x...", "På «og» etter 2 og «og» etter 4": "......x.......x." };
const BD8 = { "På alle fire slagene": "x...x...x...x...", "Bare på 1 og 3": "x.......x.......", "På 1, 3 og «og» etter 3": "x.......x.x.....", "På 1 og «og» etter 2": "x.....x........." };
const DELB = { basstromma: [BD8, "basstromme"], skarptromma: [SK8, "skarptromme"], "hi-haten": [HH8, "hihat"] };
const RUTT = i => i % 4 === 0 ? String(i / 4 + 1) : i % 4 === 2 ? `«og» etter ${(i - 2) / 4 + 1}` : i % 4 === 3 ? `rett før ${i > 12 ? 1 : (i + 1) / 4 + 1}` : `rett etter ${(i - 1) / 4 + 1}`, slagO = t => og([...t].map((c, i) => c === "x" ? RUTT(i) : "").filter(Boolean));
const BEATS = [
  { n: "rett rockebeat", g: "12345", bpm: 104, tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x......." } },
  { n: "rockebeat med ekstra basstromme", g: "12345", bpm: 104, tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." } },
  { n: "basstromme på alle fire", g: "12345", bpm: 120, tr: { hihat: "..x...x...x...x.", klapp: "....x.......x...", basstromme: "x...x...x...x..." } },
  { n: "half-time", g: "2345", bpm: 136, tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "........x.......", basstromme: "x.....x........." } },
  { n: "tung og treg", g: "2345", bpm: 88, tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x......x..x....." } },
  { n: "basstromme med synkope", g: "345", bpm: 96, tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x..x......x....." } },
  { n: "reggae med trykket på 3", g: "345", bpm: 76, tr: { hihat: "x.x.x.x.x.x.x.x.", kantslag: "........x.......", basstromme: "........x......." } },
  { n: "rullende hi-hat", g: "345", bpm: 138, tr: { hihat: "x.x.x.x.x.xxx.x.", klapp: "........x.......", basstromme: "x.....x....x...." } },
  { n: "funk med hull", g: "45", bpm: 96, tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x..x....x...", basstromme: "x.x.......x..x.." } }
];
const TRNAVN = { basstromme: "Basstromme", skarptromme: "Skarptromme", hihat: "Hi-hat", klapp: "Klapp", kantslag: "Kantslag" }, trTekst = tr => Object.entries(tr).reverse().map(([k, t]) => `**${TRNAVN[k]}:** ${t === "x.x.x.x.x.x.x.x." ? "alle åttedelene (1 og 2 og 3 og 4 og)" : slagO(t)}`).join("\n"), trRute = tr => Object.entries(tr).map(([k, t]) => `${TRNAVN[k]} på rute ${RT(t)}.`).join(" ");
const beQ = lesQ(`
12 # Hva er en **beat**? # Et rytmemønster som bærer låta # Den første linja i teksten|En pause mellom to vers|Det høyeste tallet på metronomen # Beaten gjentas, og de andre lagene legges oppå. # Hva nikker du til?
12 # Beaten er delt i **16 ruter** per takt. Hvor mange ruter er ett slag? # Fire # To ~ To ruter er en åttedel.|Åtte|Seksten # 16 ruter på fire slag gir fire ruter på hvert slag. # Hvor mange slag er det i takten?
12 # Hvilken lyd gir vanligvis det dype dunket? # Basstromma # Hi-haten|Klappet|Crash-cymbalen # Den kalles også stortromme eller kick. # Hvilken tromme er størst?
123 # Hva betyr **bpm**? # Slag i minuttet # Bass per minutt|Bit per måling|Beste produsent i mai # 60 bpm er ett slag i sekundet. 120 bpm er to. # Hva måler en metronom?
123 # Hva er en **loop** i en beat? # Et mønster som gjentas uten hull # En tromme uten skinn|Den siste takten i låta|Et slag som er for sterkt # Slutten må passe til begynnelsen, ellers hører du et hopp hver gang. # Hva skjer når mønsteret er ferdig?
123 # Hvorfor er det ofte et **brekk** hver åttende takt? # Det viser at en ny del begynner # Trommeslageren må hvile da|Etter åtte takter er loopen brukt opp|Datamaskinen krever det # Øret venter på grupper av fire og åtte takter. Brekket sier «nå skjer det noe». # Hvor lange pleier vers og refreng å være?
234 # Hva er **sving** i en beat? # Annenhver rute kommer litt senere # Tempoet går opp og ned|Trommene bytter plass|Hele beaten spilles baklengs # Da blir de korte tonene lang–kort, lang–kort. Mange programmer har en egen bryter for det. # Hva skiller en rett beat fra en som gynger?
234 # Trommemaskinen **TR-808** kom i 1980 og solgte dårlig. Hvorfor ble den likevel viktig? # Unge produsenter fikk tak i den brukt og billig # Den ble påbudt i alle studioer|Den kunne synge|Den var den første tromma i verden # Lyden av den dype basstromma ble kjent gjennom hiphop og elektronisk musikk. # Hva skjer med prisen når noe ikke blir solgt?
234 # Hva er en **ghost note** i en beat? # Et svakt slag mellom de sterke # Et slag som bare vises på skjermen|En lyd fra en skrekkfilm|Et slag som er slettet # Ulik styrke gjør at mønsteret puster. # Hva kan gjøre en flat beat mer levende uten nye trommer?
234 # Beaten din er tett og urolig. Hva bør du prøve først? # Ta bort slag til det sitter # Legge til flere trommer|Skru opp alt sammen|Øke tempoet # Det du tar bort, gir plass til bass og stemme. # Hva skal også få plass i låta?
345 # Hva er **half-time**? # Skarptromma slår halvparten så ofte # Låta er halvparten så lang|Hi-haten er halvparten så sterk|Tempoet i programmet er halvert ~ Pulsen er den samme. # Slaget på 3 i stedet for 2 og 4 gir en tung og langsom følelse. # Hvor kommer skarptromma?
345 # Du vil **sample** to takter fra en plate. Hva må du ha? # Lov fra de som eier låta og opptaket # Bare et godt headsett|Lov fra den som solgte deg plata|Ingenting, hvis det er under ti sekunder ~ Det finnes ingen slik regel. # Du kan bruke lyder som er lagt ut med en lisens som tillater det, eller spille inn dine egne. # Hvem har laget og betalt for det du bruker?
345 # Hvorfor høres den samme beaten ofte bedre ut med bass? # Tonene gir trommene en retning # Bassen skjuler trommene|Bassen øker tempoet|Trommene blir stemt av bassen # Trommer og bass deler på det dype. Lar du dem treffe sammen, låter begge større. # Hva har bassen som trommene ikke har?
45 # Du legger en **åpen hi-hat** på «og» etter hvert slag. Hva skjer med følelsen? # Den løfter seg mellom slagene # Tempoet blir halvert|Takten blir 3/4|Basstromma forsvinner # Det er vanlig i disko og house. Kroppen går ned på slaget og opp på «og». # Hva gjør du mellom hvert dunk når du danser?
45 # Hvordan lager du **spenning** før refrenget uten nye lyder? # Ta bort basstromma i en takt # La alt være helt likt|Senke volumet på hele låta|Bytte toneart på hi-haten # Når det dype er borte, savner øret det. Da virker det større når det kommer tilbake. # Hva savner du mest når det blir borte?`, "Tell 1-2-3-4, og se for deg rutene.");
const beP = lesP(`
12 # En takt på 16 ruter har fire ruter per slag. # En takt på 16 ruter har seksten slag.
12 # Backbeat er slagene på 2 og 4. # Backbeat er slagene på 1 og 3.
123 # En beat kan lages med kroppen, bøtter eller et program. # En beat kan bare lages med et ekte trommesett.
123 # Pauser er en del av rytmen. # En god beat har slag i alle rutene.
1234 # Med sving kommer annenhver rute litt senere. # Med sving går hele beaten fortere.
234 # Ulik styrke på slagene gjør beaten mer levende. # Alle slag må være like sterke for at rytmen skal være riktig.
234 # Basstromme på alle fire slagene er vanlig i disko og house. # Basstromme på alle fire slagene er kjennetegnet på vals.
345 # I half-time er pulsen den samme. # I half-time er pulsen halvert.
345 # Du trenger lov for å bruke et utdrag av andres opptak i en låt du gir ut. # Et kort utdrag av andres opptak er alltid fritt å bruke.
45 # Å ta bort en lyd kan virke like sterkt som å legge til en. # En låt kan bare bygges opp ved å legge til lyder.`);
const beB = begreper(`
beat # rytmemønster som bærer låta
bpm # antall slag i minuttet
backbeat # skarpe slag på 2 og 4
loop # et mønster som gjentas
brekk # liten variasjon før en ny del
sving # de korte tonene blir lang–kort # 2345
half-time # skarptromma kommer halvparten så ofte # 2345
ghost note # et svakt slag mellom de sterke # 2345
sample # en bit av et opptak brukt i ny musikk
trommemaskin # spiller mønstre du har satt inn
synkope # trykk utenfor de tunge slagene
kick # et annet navn på basstromma
drop # øyeblikket der alt kommer inn igjen # 345`);
const beR = rekkene(`
123 # Du bygger en beat fra bunnen. Hva er en god rekkefølge? # Velg tempo|Sett basstromma på eneren|Legg skarptromma på 2 og 4|Legg hi-hat på åttedelene|Varier basstromma og lytt # Fra pulsen til pynten.
234 # Du vil gjøre en loop på to takter om til en hel låt. Hva gjør du? # Lag den loopen du liker|Kopier den til åtte takter|Lag en tynnere utgave til verset|Legg et brekk før refrenget|Hør hele veien uten å stoppe
345 # Beaten kolliderer med rappen. Hvordan finner du feilen? # Hør beat og stemme sammen|Mute ett spor om gangen|Finn sporet som dekker ordene|Ta bort slag i det sporet|Hør om hvert ord kommer fram # Finn ut hva som er i veien før du sletter noe.`);
const beE = egen(`
3 # Lag en beat med trommemaskinen i leksjonen, i et program eller med kroppen. Skriv hva hver lyd gjør, så en annen kan lage den etter deg. # Jeg har skrevet tempoet.|Minst tre lyder er med.|Det står hvilke slag hver lyd ligger på.|En annen kan spille den uten å høre den først. # Beaten går i 90 bpm. Basstromma er på 1, på «og» etter 2 og på 3. Skarptromma er på 2 og 4. Hi-haten går på alle åttedelene, men på «og» etter 4 lar jeg den være åpen, så det løfter seg inn i neste takt. # 30 # Skriv én linje for hver lyd.
4 # Lag to utgaver av samme beat: én til verset og én til refrenget. Skriv hva du har endret, og hva det gjør med låta. # Utgavene har samme tempo.|Jeg har beskrevet minst to forskjeller.|Jeg har skrevet hvorfor refrenget løfter seg. # Begge går i 100 bpm. I verset er det bare kantslag på 2 og 4 og lukket hi-hat på fjerdedelene. I refrenget bytter jeg til skarptromme, hi-haten går på åttedelene, og basstromma får et ekstra slag på «og» etter 3. Da blir det tettere og sterkere uten at tempoet øker. # 40 # Hva kan du spare til refrenget?
5 # Lag en beat uten vanlige trommer: bruk lyder fra rommet du er i. Skriv hvilke lyder du valgte, hvilke roller de fikk, og hva du måtte endre underveis. # Jeg har minst tre lyder fra rommet.|Én lyd er dyp, én er skarp og én er lys.|Jeg har skrevet hva jeg endret og hvorfor. # Knyttneve i bordet er basstromme på 1 og 3. Linjal mot stolbeinet er skarptromme på 2 og 4. Fingrene på en papirpose er hi-hat på åttedelene. Posen raslet for lenge, så jeg brettet den to ganger. Da ble lyden kortere, og jeg hørte linjalen bedre. # 45 # Hva i rommet låter dypt, skarpt og lyst?`);
const beRask = raskAv(`
Slag på 2 og 4 # backbeat
Ruter på ett slag # 4 ruter
Ruter i en 4/4-takt # 16 ruter
Ruter på en åttedel # 2 ruter
Slag i minuttet # bpm
60 bpm # 1 slag i sekundet
120 bpm # 2 slag i sekundet
Gjentatt mønster # loop
Lang–kort, lang–kort # sving
Variasjon før ny del # brekk
Dypest lyd # basstromme
Bit av et opptak # sample
Svakt mellomslag # ghost note`);
const MER8 = { "Klapp": tr => ({ ...tr, klapp: "....x.......x..." }), "Kubjelle": tr => ({ ...tr, kubjelle: "x...x...x...x..." }), "Maracas": tr => ({ ...tr, maracas: "x.x.x.x.x.x.x.x." }), "Brekk på tammene til slutt": (tr, g) => ({ ...tr, tamhoy: rad("................", g - 1) + "........xx......", tammidt: rad("................", g - 1) + "..........xx....", tamlav: rad("................", g - 1) + "............xxxx" }), "Congas": tr => ({ ...tr, congahoy: "..xx..x...xx..x.", congalav: "......x.......x." }) }, MERO = { "Klapp": "korte, skarpe smell på 2 og 4 som kommer fra hender", "Kubjelle": "et metallisk «plong» på hvert slag", "Maracas": "en raslende lyd på alle åttedelene", "Brekk på tammene til slutt": "raske slag som går fra lyse til dype trommer helt på slutten", "Congas": "håndtrommer med to tonehøyder og små dobbeltslag" };
aattende({
  id: "mu8-beat", navn: "Lag en beat", ikon: "🔊", kap: "Lyd og musikkprogram", om: "Seksten ruter, tre trommer og litt luft: bygg din egen rytme.",
  forklar: () => [
    { t: "Trykk på **Spill**, og hør. Ta så bort slag, eller legg til nye, mens den går.\n\nHvor lite skal til før du nikker i en annen takt?", f: F.trommemaskin({ tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." }, bpm: 96, steg: 16, spor: ["hihat", "skarptromme", "basstromme"] }) },
    { t: "En takt er delt i **16 ruter**, fire på hvert slag. Slagene er rute 1, 5, 9 og 13. «Og» ligger midt imellom: rute 3, 7, 11 og 15.\n\nTell «1 og 2 og 3 og 4 og», og følg med på rutene.", f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", basstromme: "x...x...x...x..." }, { spill: true, bpm: 76 }) },
    { t: "Hver tromme har en jobb. **Basstromma** gir tyngde, **skarptromma** gir backbeat på 2 og 4, og **hi-haten** viser hvor tett rytmen er.\n\nHør dem hver for seg.", f: F.mikser({ bpm: 96, spor: [{ navn: "Basstromme", tr: { basstromme: "x......x..x....." } }, { navn: "Skarptromme", tr: { skarptromme: "....x.......x..." } }, { navn: "Hi-hat", tr: { hihat: "x.x.x.x.x.x.x.x." } }], paa: ["Basstromme"] }) },
    { t: "Flytt ett slag, og stilen skifter. Her er tre beater med de samme trommene.\n\n**Fire på gulvet**: basstromma på alle slagene. **Half-time**: skarptromma bare på 3.", f: F.lyder([{ bpm: 104, tr: BEATS[1].tr, gj: 2 }, { bpm: 120, tr: { hihat: "..x...x...x...x.", skarptromme: "....x.......x...", basstromme: "x...x...x...x..." }, gj: 2 }, { bpm: 136, tr: BEATS[3].tr, gj: 2 }], { navn: ["Rock", "Fire på gulvet", "Half-time"] }) },
    { t: "**Sving** gjør at annenhver rute kommer litt senere. Hør samme beat rett og med sving.", f: F.lyder([{ bpm: 92, tr: BEATS[4].tr, gj: 2 }, { bpm: 92, tr: BEATS[4].tr, gj: 2, sving: .64 }], { navn: ["Rett", "Med sving"] }) },
    { t: "**Trikset:** begynn med for lite. Legg til én ting, hør fire takter, og avgjør om den hjelper.\n\nEt brekk hver fjerde eller åttende takt viser vei til neste del." },
    { t: "**Vanlig feil:** å låne et trommebrekk fra en ferdig låt. Utdrag fra andres opptak trenger lov, også når de er korte.\n\nSpill inn egne lyder: et bord, en nøkkel, en skuff. Da er beaten din." },
    { t: "Din tur: lag en beat til et rolig vers, og så en til refrenget. Behold tempoet.\n\nHva la du til, og hva tok du bort?", f: F.trommemaskin({ tr: { hihat: "x...x...x...x...", kantslag: "....x.......x...", skarptromme: "................", basstromme: "x..............." }, bpm: 90, steg: 16, spor: ["hihat", "kantslag", "skarptromme", "basstromme"] }) }
  ],
  rask: r => beRask(r),
  oppgave: blanding(["QPTDFAB", "QPTDFABMR", "QTTDFAMSREB", "QTTHDSCEPR", "QTHHCESPA"], {
    Q: spm(beQ), P: sanne(beP, "Tenk på rutene og på hva du hører."), B: (n, r) => beB[r.av(["p", "o", "h"])](n, r), R: beR, E: beE,
    T: (n, r) => { const b = r.av(BEATS.filter(x => x.g.includes(n))), k = Object.keys(b.tr), fri = n < 3 ? [k[k.length - 1]] : n < 5 ? k.slice(1) : k, start = Object.fromEntries(k.filter(x => !fri.includes(x)).map(x => [x, b.tr[x]])); return { type: "trommebrett", sp: `Bygg denne beaten:\n\n${trTekst(b.tr)}${Object.keys(start).length ? `\n\n${og(Object.keys(start).map((x, i) => i ? TRNAVN[x].toLowerCase() : TRNAVN[x]))} er satt.` : ""}`, svar: b.tr, ...(Object.keys(start).length ? { start } : {}), bpm: b.bpm, hint: "Slagene er rute 1, 5, 9 og 13. «Og» er to ruter etter.", losning: `${trRute(b.tr)}` }; },
    H: (n, r) => { const b = r.av(BEATS.filter(x => x.g.includes(n) && x.n !== "rullende hi-hat")), [h, ...f] = Object.keys(b.tr); return { type: "trommebrett", sp: `Hør beaten, og bygg den. ${TRNAVN[h]} er satt.`, hor: { bpm: Math.min(b.bpm, 104), tr: b.tr, gj: 2 }, sakte: true, hortekst: trRute(Object.fromEntries(f.map(k => [k, b.tr[k]]))), svar: b.tr, start: { [h]: b.tr[h] }, bpm: Math.min(b.bpm, 104), hint: "Ta én tromme om gangen. Begynn med den skarpe, og finn så det dype dunket.", losning: trRute(b.tr) }; },
    D: (n, r) => { const h = r.av(Object.keys(HH8)), s = r.av(["På 2 og 4", "Bare på 3", "På 2 og 4", "På «og» etter 2 og «og» etter 4"]), b = r.av(Object.keys(BD8)), hva = r.av(Object.keys(DELB)), v = { basstromma: b, skarptromma: s, "hi-haten": h }[hva], [M] = DELB[hva]; return { type: "valg", sp: hva === "hi-haten" ? "Hvordan går **hi-haten**?" : `Hvor slår **${hva}**?`, hor: { bpm: 84, tr: { hihat: HH8[h], skarptromme: SK8[s], basstromme: BD8[b] }, gj: 2 }, sakte: true, hortekst: `Takten har 16 ruter. Basstromme på rute ${RT(BD8[b])}. Skarptromme på rute ${RT(SK8[s])}. Hi-hat på ${h === "Jevne sekstendedeler" ? "alle rutene" : "rute " + RT(HH8[h])}.`, svar: v, feil: Object.keys(M).filter(x => x !== v), hint: "Tell «1 og 2 og 3 og 4 og», og lytt bare etter den ene lyden.", losning: `**${v}**, altså ${v === "Jevne sekstendedeler" ? "alle rutene" : "rute " + RT(M[v])}.` }; },
    F: (n, r) => { const b = r.av(BEATS.filter(x => x.g.includes(n))), rad8 = n < 3 ? "basstromme" : r.av(["basstromme", "basstromme", Object.keys(b.tr)[1]]), pool = rad8 === "basstromme" ? ["x.......x.......", "x.......x.x.....", "x...x...x...x...", "x.....x.........", "x..x......x.....", "x......x..x.....", "x.x.......x..x..", "x.....x....x....", "x.....x.x......."] : ["....x.......x...", "........x.......", "....x..x....x...", "....x.........x.", "..x.........x...", "x.......x......."], f = r.trekk(pool.filter(x => x !== b.tr[rad8]), 2), fig = t => ({ f: bred(F.trommer({ ...b.tr, [rad8]: t }, { alt: "Trommeruter" })) }); return { type: "valg", sp: "Hvilke ruter passer til beaten du hører?", hor: { bpm: Math.min(100, b.bpm), tr: b.tr, gj: 2 }, sakte: true, hortekst: trRute(b.tr), svar: fig(b.tr[rad8]), feil: f.map(fig), hint: `Forskjellen er bare i raden med ${TRNAVN[rad8].toLowerCase()}. Lytt etter den.`, losning: `${TRNAVN[rad8]} er på **${slagO(b.tr[rad8])}**.` }; },
    A: (n, r) => { const v = r.hel(0, n < 3 ? 1 : 3); if (v === 0) { const s = r.hel(1, 4), o = r.sjanse(.5); return { type: "tall", sp: `En takt har 16 ruter. Hvilken rute er **${o ? `«og» etter ${s}` : `slag ${s}`}**?`, svar: (s - 1) * 4 + (o ? 3 : 1), hint: "Slag 1 er rute 1, og slag 2 er rute 5.", losning: `Slag ${s} er rute ${(s - 1) * 4 + 1}.${o ? ` «Og» ligger to ruter etter: **${(s - 1) * 4 + 3}**.` : ""}` }; } if (v === 1) { const i = r.av([1, 3, 5, 7, 9, 11, 13, 15, ...(n > 1 ? [4, 8, 12] : [])]); return { type: "valg", sp: `Hva heter **rute ${i}** når du teller «1 og 2 og 3 og 4 og»?`, svar: stor1(RUTT(i - 1)), feil: r.trekk([0, 2, 4, 6, 8, 10, 12, 14, 3, 7].filter(x => x !== i - 1), 3).map(x => stor1(RUTT(x))), hint: "Rute 1, 5, 9 og 13 er selve slagene.", losning: `Rute ${i} er **${RUTT(i - 1)}**.` }; } if (v === 2) { const b = r.av([60, 75, 80, 90, 100, 120, 150]); return { type: "tall", sp: `Beaten går i **${b} bpm**. Hvor lenge varer én takt med fire slag?`, svar: 240 / b, enhet: "sekunder", hint: `Ett slag varer 60 : ${b} sekunder.`, losning: `4 · 60 : ${b} = **${tall(240 / b)} sekunder**.` }; } const k = r.av([2, 4, 8]), t = r.av([16, 24, 32]); return { type: "tall", sp: `Loopen din er på **${k} takter**. Verset skal være **${t} takter**. Hvor mange ganger må loopen spilles?`, svar: t / k, enhet: "ganger", hint: "Hvor mange ganger går loopen opp i verset?", losning: `${t} : ${k} = **${t / k}** ganger.` }; },
    M: (n, r) => { const k = Object.keys(MER8), v = r.av(k), b = r.av(BEATS.slice(0, 2).concat(BEATS[4])), g = 2, d = Object.fromEntries(Object.entries(b.tr).map(([q, t]) => [q, rad(t, g)])), e = Object.fromEntries(Object.entries(MER8[v](d, g)).map(([q, t]) => [q, t.length < 16 * g ? rad(t, g) : t])); return { type: "valg", sp: "Én ting er lagt til i den andre utgaven. Hva?", hor: [{ bpm: 100, tr: d }, { bpm: 100, tr: e }], hornavn: ["Før", "Etter"], hortekst: `Det nye er ${MERO[v]}.`, svar: v, feil: r.trekk(k.filter(x => x !== v), 3), hint: "Er det en lyd som går hele veien, eller kommer den på slutten?", losning: `**${v}:** ${MERO[v]}.` }; },
    S: (n, r) => { const b = r.av([BEATS[0], BEATS[1], BEATS[4], BEATS[5]]), bpm = r.av([84, 92, 100]), f = r.sjanse(.5), a = { bpm, tr: b.tr, gj: 2 }, s = { ...a, sving: .66 }, sv = r.sjanse(.65); return { type: "valg", sp: sv ? "Hvilken lyd har **sving**?" : "Hvilken lyd er **rett**, uten sving?", hor: f ? [a, s] : [s, a], hornavn: LYD12, hortekst: `I ${LYD12[f ? 0 : 1].toLowerCase()} er det like langt mellom alle hi-hat-slagene. I ${LYD12[f ? 1 : 0].toLowerCase()} er det lang–kort, lang–kort.`, valg: LYD12, svar: LYD12[(f ? 1 : 0) ^ (sv ? 0 : 1)], hint: "Lytt til hi-haten. Går den jevnt, eller gynger den?", losning: `**${LYD12[(f ? 1 : 0) ^ (sv ? 0 : 1)]}**. Med sving kommer «og» litt for sent, og rytmen gynger.` }; },
    C: (n, r) => { const m = r.av(["x:.5 x:.25 x:.25 x x:.5 x:.5 x", "x:.75 x:.25 x x:.75 x:.25 x", "x x:.25 x:.25 x:.5 x x:.5 x:.5", "x:.75 x:.75 x:.5 x x", "x:.5 x:.5 x:.25 x:.25 x:.5 x:.5 x:.5 x", "x:.75 x:.25 x:.5 x:.5 x:.5 x:.5 x", "x:.75 x:.75 x:.5 x:.5 x:.5 x"]); return { type: "taktslag", sp: "Slå rytmen med én hånd eller to. Tell 1-2-3-4 sakte først.", svar: m, bpm: r.av([60, 66, 70]), skjul: n > 4 && r.sjanse(.4), hint: "To små etter hverandre er sekstendedeler. Si «1 e og a» på ett slag.", losning: "Går det for fort, slår du bare de tunge slagene først, og legger til resten etterpå." }; }
  })
});
}
