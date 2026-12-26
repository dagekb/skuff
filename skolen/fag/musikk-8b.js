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
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Tenk på hvor du har møtt ordet. Stryk først det du vet er feil.", losning: `**${stor1(x.o)}:** ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?" } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), si = x => `**${stor1(x.navn)}${/^(er|har|viser|klinger|stryker|synger|lærer|følger|kan|spiller|holder|fikk|fanger|svinger|gjør|fører|stopper|lar|styrer|styres|henger|står|skal|betaler|beholder|eier|krever|tar|lager) /.test(x.f) ? "" : ":"}** ${pkt(x.f)}`, svar = x => ({ t: si(x), f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(x.f)}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(stor1(x.f))}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: si(x) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(si).join("\n") }; }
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
    { t: "Din tur: denne strengen er 65 cm, omtrent som på en gitar. Lag den dypeste tonen du kan, og så den lyseste.\n\nHvilken av de tre innstillingene virket mest?", f: F.sim("streng", { lengde: 65, tykk: .5, kraft: 60 }) }
  ],
  rask: r => lyR(r),
  oppgave: blanding(["QPBKWLM", "QPBKWLOM", "QPKRFOSMB", "QPROFSTM", "QROSTMFT"], {
    Q: spm(lyQ), P: sanne(lyP, "Skill mellom frekvens, amplitude og klang."), K: (n, r) => lyK[r.av(["s", "v", "f"])](n, r), B: (n, r) => lyB[r.av(["p", "o", "h"])](n, r),
    W: (n, r) => { const k = r.hel(0, 2); if (k === 0) { const l = r.trekk([100, 200, 300, 400, 500, 600], 3), hoy = r.sjanse(.5), z = (hoy ? Math.max : Math.min)(...l); return { type: "valg", sp: `Alle bildene viser like lang tid. Hvilken bølge gir den **${hoy ? "lyseste" : "mørkeste"}** tonen?`, svar: { f: bred(BOL(z)) }, feil: l.filter(x => x !== z).map(x => ({ f: bred(BOL(x)) })), hint: "Tell svingningene.", losning: `Bølgen har ${z / 100} svingninger på samme tid. ${hoy ? "Tettest er lysest" : "Mest spredt er mørkest"}.` }; } if (k === 1) { const hz = r.av([200, 300, 400]), l = r.bland([.2, .5, .9]), st = r.sjanse(.5), z = st ? .9 : .2; return { type: "valg", sp: `Hvilken bølge gir den **${st ? "sterkeste" : "svakeste"}** lyden?`, svar: { f: bred(BOL(hz, z)) }, feil: l.filter(x => x !== z).map(x => ({ f: bred(BOL(hz, x)) })), hint: "Styrken er høyden på bølgen, ikke hvor tett den er.", losning: `${st ? "Størst" : "Minst"} utslag gir **${st ? "sterkest" : "svakest"}** lyd. Tonehøyden er lik i alle.` }; } const a = r.av([200, 300]), sp = r.sjanse(.5); return { type: "valg", sp: "Se på de to bølgene. De viser like lang tid. Hva er ulikt?", fig: BOL(a, .5) + BOL(sp ? a * 2 : a, sp ? .5 : .95), svar: sp ? "Tonehøyden" : "Styrken", feil: [sp ? "Styrken" : "Tonehøyden", "Klangfargen", "Farten til lyden"], hint: "Er det antallet topper, høyden på dem eller formen som er endret?", losning: sp ? "Den nederste har dobbelt så mange svingninger. Den er en **oktav lysere**, men like sterk." : "Antall svingninger er likt, men utslagene er større. Tonen er den samme, bare **sterkere**." }; },
    L: (n, r) => { const t = r.av(["G4", "A4", "C5", "E4", "D4"]), i = r.av(["floyte", "klarinett", "trompet", "fiolin", "obo"]), v = r.hel(0, 3), nv = ["Frekvensen", "Amplituden", "Klangfargen", "Lengden"], j = r.av(["floyte", "trompet", "fiolin", "obo", "piano"].filter(x => x !== i)), o = { n: t + ":2", i, bpm: 90, s: v === 1 ? .22 : .8 }, a = r.sjanse(.5), b = [{ ...o, n: opp1(t) + ":2" }, { ...o, s: 1 }, { ...o, i: j }, { ...o, n: t + ":5" }][v], l = a ? [o, b] : [b, o], sk = ["har dobbelt så mange svingninger i sekundet som", "har mye større utslag enn", "har en annen blanding av overtoner enn", "varer mer enn dobbelt så lenge som"][v]; return { type: "valg", sp: "Bare **én** ting er ulik i de to lydene. Hva?", hor: l, hornavn: LYD12, hortekst: `${LYD12[a ? 1 : 0]} ${sk} ${LYD12[a ? 0 : 1].toLowerCase()}. Resten er likt.`, svar: nv[v], feil: nv.filter(x => x !== nv[v]), hint: "Nynn begge. Er tonen lik? Er styrken lik? Er det samme instrument?", losning: `**${nv[v]}** er ulik: ${LYD12[a ? 1 : 0].toLowerCase()} ${sk} ${LYD12[a ? 0 : 1].toLowerCase()}.` }; },
    F: (n, r) => { const k = Object.keys(FORM3), a = r.av(k), t = r.av(["A3", "C4", "E4", "G4"]); return { type: "valg", sp: "Hvilken bølgeform passer til lyden?", hor: { n: t + ":3", i: FORM3[a][0], bpm: 80, s: .6 }, hortekst: `Klangen er ${FORM3[a][1]}.`, svar: { f: bred(BOL(300, .7, a, 10, "En lydbølge")) }, feil: k.filter(x => x !== a).map(x => ({ f: bred(BOL(300, .7, x, 10, "En lydbølge")) })), hint: "Rund bølge gir rund klang. Skarpe hjørner betyr mange overtoner.", losning: `Klangen er ${FORM3[a][1]}. Da er bølgen **${FORM3[a][2]}**.` }; },
    R: (n, r) => { const ms = n < 4 ? 10 : r.av([5, 10, 20]), sv = r.hel(2, 8), hz = sv * 1000 / ms; return { type: "tall", sp: `Bildet viser **${ms} millisekunder**. Hva er frekvensen?`, fig: BOL(hz, .7, n > 4 ? r.av(["sine", "triangle"]) : "sine", ms), svar: hz, enhet: "Hz", hint: `Tell hele svingninger. Hvor mange slike biter på ${ms} millisekunder går det på ett sekund?`, losning: { t: `Det er ${sv} svingninger på ${ms} ms, og ${1000 / ms} slike biter i ett sekund.`, f: F.steg([`${sv} · ${1000 / ms} = ${hz}`]) } }; },
    O: (n, r) => { const v = r.av(n < 3 ? [0, 1] : [0, 1, 2, 3, 3, 4]), a = r.av([110, 130, 150, 200, 220, 250, 300, 330, 440]); if (v < 2) { const opp = v === 0; return { type: "tall", sp: `En tone har **${a} Hz**. Hvilken frekvens har tonen en **oktav ${opp ? "høyere" : "lavere"}**?`, svar: opp ? a * 2 : a / 2, enhet: "Hz", hint: "En oktav opp er dobbelt så mange svingninger.", losning: `${opp ? `${a} · 2` : `${a} : 2`} = **${tall(opp ? a * 2 : a / 2)} Hz**.` }; } if (v === 2) return { type: "tall", sp: `En tone har **${a} Hz**. Hvilken frekvens har tonen **to oktaver** høyere?`, svar: a * 4, enhet: "Hz", hint: "Doble én gang for hver oktav.", losning: `${a} · 2 · 2 = **${tall(a * 4)} Hz**.` }; if (v === 3) { const m = r.hel(1, 4); return { type: "tall", sp: `Grunntonen er **${a} Hz**. Hvilken frekvens har **${m}. overtone**?`, svar: a * (m + 1), enhet: "Hz", hint: "1. overtone har dobbelt så mange svingninger som grunntonen, 2. overtone tre ganger så mange.", losning: `${m}. overtone har ${m + 1} ganger frekvensen: ${m + 1} · ${a} = **${tall(a * (m + 1))} Hz**.` }; } const s = r.hel(2, 6); return { type: "tall", sp: `Du roper mot en fjellvegg og hører ekkoet etter **${s} sekunder**. Lyden går 340 meter i sekundet.\n\nHvor langt er det **til** fjellet?`, svar: s * 170, enhet: "m", hint: "Lyden går fram og tilbake på den tiden.", losning: `Lyden går ${s} · 340 = ${tall(s * 340)} m. Det er fram og tilbake, så fjellet er **${tall(s * 170)} m** unna.` }; },
    T: (n, r) => { const f = r.hel(1, 5), a = r.av([220, 330, 440, 392]), b = a + (r.sjanse(.5) ? f : -f), v = r.sjanse(.5); return v ? { type: "tall", sp: `To strenger spilles sammen: **${a} Hz** og **${b} Hz**. Hvor mange **svevninger** hører du i sekundet?`, svar: f, hint: "Antallet svevninger er forskjellen på de to frekvensene.", losning: `${Math.max(a, b)} − ${Math.min(a, b)} = **${f}** svevninger i sekundet. Når de er borte, er strengene like.` } : { type: "valg", sp: `Stemmegaffelen er **${a} Hz**. Strengen din er for ${b > a ? "høy" : "lav"}, og du hører **${f} ${f > 1 ? "svevninger" : "svevning"}** i sekundet.\n\nHvilken frekvens har strengen?`, svar: `${b} Hz`, feil: [...new Set([`${a - (b - a)} Hz`, `${a} Hz`, `${a * 2} Hz`, `${a + (b > a ? 10 : -10)} Hz`])].slice(0, 3), hint: "Svevningene er forskjellen mellom de to tallene.", losning: `For ${b > a ? "høy" : "lav"} betyr ${b > a ? "flere" : "færre"} svingninger: ${a} ${b > a ? "+" : "−"} ${f} = **${b} Hz**.` }; },
    S: (n, r) => r.av([
      () => { const k = r.av([90, 100, 110]), h = SIM.streng.verdi({ lengde: 65, tykk: .5, kraft: k }).hz; return { type: "sim", sp: `Stem strengen: stram den til den svinger minst **${h} ganger** i sekundet.`, sim: "streng", start: { lengde: 65, tykk: .5, kraft: r.av([30, 40, 50]) }, vis: ["kraft"], maal: { hz: [h, 2000] }, riktige: { kraft: k }, hint: "Mer kraft gir raskere svingninger.", losning: `Ved ${k} newton svinger den ${h} ganger i sekundet.` }; },
      () => { const L = r.av([60, 80, 100]), h = SIM.streng.verdi({ lengde: L, tykk: .5, kraft: 70 }).hz; return { type: "sim", sp: `Strengen er ${L} cm. Gjør tonen **en oktav høyere** bare ved å endre lengden.`, sim: "streng", start: { lengde: L, tykk: .5, kraft: 70 }, vis: ["lengde"], maal: { lengde: [L / 2 - 1, L / 2 + 1] }, riktige: { lengde: L / 2 }, hint: `En oktav opp er dobbel frekvens, altså omtrent ${2 * h} svingninger.`, losning: `Halv lengde gir dobbel frekvens: **${L / 2} cm**. På en gitar er det 12. bånd.` }; },
      () => ({ type: "sim", sp: "Lag en **ren tone** uten en eneste overtone.", sim: "overtoner", start: { d1: 100, d2: r.av([25, 50]), d3: 25, d4: r.av([0, 25]), d5: 0 }, maal: { d1: [25, 100], d2: [0, 0], d3: [0, 0], d4: [0, 0], d5: [0, 0] }, riktige: { d1: 100, d2: 0, d3: 0, d4: 0, d5: 0 }, hint: "Bare den nederste frekvensen skal være med.", losning: "Med bare grunntonen er bølgen helt jevn. Det kalles en **sinustone**." }),
      () => ({ type: "sim", sp: "Lag en **hul** klang: ta med grunntonen og de frekvensene som er **3 og 5 ganger** så høye. Resten skal være borte.", sim: "overtoner", start: { d1: 100, d2: 50, d3: 0, d4: r.av([25, 50]), d5: 0 }, maal: { d1: [25, 100], d2: [0, 0], d3: [25, 100], d4: [0, 0], d5: [25, 100] }, riktige: { d1: 100, d2: 0, d3: 25, d4: 0, d5: 25 }, hint: "3 ganger frekvensen er 2. overtone, og 5 ganger er 4. overtone.", losning: "Grunntone, 2. og 4. overtone gir en hul klang. Et klarinettrør har mye av akkurat dem i det dype leiet." })
    ])(),
    M: (n, r) => { if (n > 3 && r.sjanse(.5)) { const [g, l] = r.av([["C3", ["C4", "G4", "C5"]], ["F3", ["F4", "C5", "F5"]], ["G3", ["G4", "D5", "G5"]]]); return { type: "klaviatur", sp: `Grunntonen er **${TN(g)}** med omtrent ${HZ8[g]} Hz. Spill de tre første **overtonene**: omtrent ${l.map((x, i) => (i + 2) * HZ8[g]).join(", ")} Hz.`, svar: l, fra: g, til: g === "C3" ? "C5" : g === "F3" ? "F5" : "G5", navn: n < 5, hint: "Dobbel frekvens er en oktav opp. Den neste ligger en kvint over, og så kommer oktaven igjen.", losning: `Overtonene er **${l.map(TN).join(" – ")}**. De er 2, 3 og 4 ganger grunntonen.` }; } const opp = r.sjanse(.5), t = r.av(["C4", "D4", "E4", "F4", "G4", "A4"]), a = opp ? t : opp1(t), b = opp ? opp1(t) : t; return { type: "klaviatur", sp: `Tonen **${TN(a)}** har omtrent **${HZ8[a]} Hz**. Spill tonen som har omtrent **${HZ8[b]} Hz**.`, svar: [b], fra: "C4", til: "A5", navn: n < 3, hint: opp ? "Tallet er dobbelt så stort." : "Tallet er halvparten så stort.", losning: `${opp ? "Dobbel" : "Halv"} frekvens er en **oktav ${opp ? "opp" : "ned"}**: ${TN(b)}.` }; }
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
12 # Hva er en **DAW**? # Et program for å lage musikk # En mikrofon med innebygd minne|Et noteark på skjermen|En avtale med et plateselskap # DAW står for «digital audio workstation», altså en digital arbeidsplass for lyd. # Hvor legger du sporene over hverandre?
12 # Hva er et **spor**? # En linje for ett instrument # Hele låta fra start til slutt|En feil i opptaket|Avstanden mellom to toner # Med hvert instrument på sitt spor kan du endre ett uten å røre de andre. # Hvorfor vil du ha sang og gitar hver for seg?
12 # Hva gjør en **loop**? # Gjentar en bit om og om igjen # Spiller låta baklengs|Tar opp alle sporene på nytt|Fjerner støy # En loop på to takter kan bære et helt vers. # Hva betyr det engelske ordet for «løkke»?
123 # Hva lagres i et **MIDI-klipp**? # Beskjeder om toner, tid og anslag # Et opptak av lyden fra pianoet ~ Det er et lydklipp.|Teksten til sangen|En film av den som spiller # MIDI har ingen lyd i seg. Derfor kan du bytte instrument etterpå. # Hvorfor kan et MIDI-klipp låte som piano nå og fiolin om et minutt?
123 # Hva betyr det å **kvantisere**? # Å flytte toner til nærmeste rute # Å øke antallet spor|Å gjøre lyden sterkere|Å skrive låta ut på papir # Da blir rytmen helt jevn. For mye kan gjøre musikken stiv. # Hva skjer med et slag som kom litt for sent?
123 # Hvorfor skal du bruke **hodetelefoner** når du legger sang over et komp? # Så kompet ikke blir tatt opp # Så stemmen blir lysere|Så datamaskinen går fortere|Så ingen andre hører feilene ~ Det kan være greit, men det er ikke den tekniske grunnen.  # Kommer kompet inn i sangsporet, kan du ikke lenger endre dem hver for seg. # Hva ville mikrofonen fange opp fra høyttalerne?
234 # Hva er **klipping** i et opptak? # Lyden er så sterk at den sprekker # Opptaket er for kort|Et spor er slettet|To spor er limt sammen ~ Det heter å skjøte eller lime. # Toppene på bølgen blir kuttet. Det kan ikke rettes etterpå, så skru ned før du tar opp. # Hva skjer med toppene når det ikke er plass til dem?
234 # Hva er **latens**? # Forsinkelsen fra du spiller til du hører det # Avstanden til høyttaleren|Hvor mange spor du har|Styrken på mikrofonen # Merker du en liten forsinkelse når du spiller inn, er det vanskelig å holde rytmen. # Hva er det som kommer for sent?
234 # Du sang refrenget bra én gang. Hvordan bruker du det i alle refrengene? # Kopierer klippet til de andre stedene # Skrur opp styrken på det ene|Synger det på nytt til det blir likt|Kvantiserer hele låta # Mange synger likevel nye refrenger, for små forskjeller gir liv. # Hva kan du gjøre med et klipp som du ikke kan med en lyd i rommet?
234 # Hva er forskjellen på **solo** og **mute**? # Solo lar deg høre bare ett spor, og mute skrur av ett # Solo er for sang, og mute er for trommer|Solo gjør sporet sterkere, og mute gjør det svakere|Det er to navn på samme knapp # Med solo finner du støy og feil i ett spor. Med mute hører du hva låta er uten det. # Hva betyr de to ordene ellers?
345 # Du skal sende ferdig låt til noen som skal **mikse** den videre. Hva sender du? # Hvert spor som egen WAV-fil # Én MP3 med alt sammen|Et skjermbilde av prosjektet|Bare MIDI-klippet med trommene # WAV har full kvalitet, og med ett spor per fil kan mikseren stille alt hver for seg. # Hva må den andre kunne endre?
345 # Hva mister du når du lagrer som **MP3**? # Lyd det er vanskelig å høre # Halvparten av låta|Tonearten|Alle de dype tonene # Formatet fjerner det øret merker minst. Fila blir mye mindre. # Hvordan kan en fil bli fire ganger mindre?
345 # Hvorfor tar musikere opp med **metronomklikk** i ørene? # Da følger alle den samme pulsen # Da slipper man å stemme|Da blir lyden varmere|Det er påbudt i alle programmer # Mye musikk er også spilt inn uten klikk, særlig når bandet spiller sammen i samme rom. # Hva kan du klippe og flytte når tempoet er helt jevnt?
45 # Lyden måles 44 100 ganger i sekundet. Hvorfor så ofte? # For å få med de lyseste lydene # For at fila skal bli stor nok|Fordi lyden går så fort i lufta|For at låta skal vare lenger # Du trenger minst to målinger per svingning. Halvparten av 44 100 er litt over det øret hører. # Hvor mange svingninger i sekundet har de lyseste tonene vi hører?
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
const ENDR = { "Alt er flyttet opp": ["spiller de samme trinnene, men alle tonene ligger fire halvtoner høyere", (l, t) => ({ n: l.map(x => F.mus.tone(F.mus.midi(x) + 4)) })], "Instrumentet er byttet": ["har de samme tonene og den samme rytmen, men klangen er en annen", (l, t) => ({ n: l, i: "fiolin" })], "Tempoet er satt opp": ["har de samme tonene på kortere tid", (l, t) => ({ n: l, bpm: 170 })], "Tonene er snudd": ["begynner på den siste tonen og slutter på den første", (l, t) => ({ n: [...l].reverse() })], "Hver tone er blitt kort": ["har like mange toner på de samme slagene, men det er pause mellom dem", (l, t) => ({ n: l, kort: 1 })] };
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
    D: (n, r) => { const o = (r.sjanse(.55) ? dawD : midiD)[r.av(n < 3 ? ["t", "s", "g", "m"] : ["g", "s", "m"])](n, r); return o.svar === "rull" ? { ...o, blant: o.blant.filter(k => k !== "note") } : o; },   // notene ligger oppå pianorullen: da gjelder et trykk på en note også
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
const iRuter = m => { let p = 0; const u = Array(16).fill("."); m.split(" ").forEach(x => { const [a, d = 1] = x.split(":"); if (a === "x") u[Math.round(p * 4)] = "x"; p += +d; }); return u.join(""); };   // rytmen som 16 ruter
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
234 # Hva er **sving** i en beat? # Annenhver åttedel kommer litt senere # Tempoet går opp og ned|Trommene bytter plass|Hele beaten spilles baklengs # Da blir de korte tonene lang–kort, lang–kort. Mange programmer har en egen bryter for det. # Hva skiller en rett beat fra en som gynger?
234 # Trommemaskinen **TR-808** kom i 1980 og solgte dårlig. Hvorfor ble den likevel viktig? # Unge produsenter fikk tak i den brukt og billig # Den ble påbudt i alle studioer|Den kunne synge|Den var den første tromma i verden # Lyden av den dype basstromma ble kjent gjennom hiphop og elektronisk musikk. # Hva skjer med prisen når noe ikke blir solgt?
234 # Hva er en **ghost note** i en beat? # Et svakt slag mellom de sterke # Et slag som bare vises på skjermen|En lyd fra en skrekkfilm|Et slag som er slettet # Ulik styrke gjør at mønsteret puster. # Hva kan gjøre en flat beat mer levende uten nye trommer?
234 # Beaten din er tett og urolig. Hva bør du prøve først? # Ta bort slag til det sitter # Legge til flere trommer|Skru opp alt sammen|Øke tempoet # Det du tar bort, gir plass til bass og stemme. # Hva skal også få plass i låta?
345 # Hva er **half-time**? # Skarptromma slår halvparten så ofte # Låta er halvparten så lang|Hi-haten er halvparten så sterk|Tempoet i programmet er halvert ~ Pulsen er den samme. # Slaget på 3 i stedet for 2 og 4 gir en tung og langsom følelse. # Hvor kommer skarptromma?
345 # Du vil **sample** to takter fra en plate. Hva må du ha? # Lov fra de som eier låta og opptaket # Bare et godt headsett|Lov fra den som solgte deg plata|Ingenting, hvis det er under ti sekunder ~ Det finnes ingen slik regel. # Du kan bruke lyder som er lagt ut med en lisens som tillater det, eller spille inn dine egne. # Hvem har laget og betalt for det du bruker?
345 # Hvorfor høres den samme beaten ofte bedre ut med bass? # Tonene gir trommene en retning # Bassen skjuler trommene|Bassen øker tempoet|Trommene blir stemt av bassen # Trommer og bass deler på det dype. Lar du dem treffe sammen, låter begge større. # Hva har bassen som trommene ikke har?
45 # Du legger en **åpen hi-hat** på «og» etter hvert slag. Hva skjer med følelsen? # Den løfter seg mellom slagene # Tempoet blir halvert|Takten blir 3/4|Basstromma forsvinner # Det er vanlig i disco og house. Kroppen går ned på slaget og opp på «og». # Hva gjør du mellom hvert dunk når du danser?
45 # Hvordan lager du **spenning** før refrenget uten nye lyder? # Ta bort basstromma i en takt # La alt være helt likt|Senke volumet på hele låta|Bytte toneart på hi-haten # Når det dype er borte, savner øret det. Da virker det større når det kommer tilbake. # Hva savner du mest når det blir borte?`, "Tell 1-2-3-4, og se for deg rutene.");
const beP = lesP(`
12 # En takt på 16 ruter har fire ruter per slag. # En takt på 16 ruter har seksten slag.
12 # Backbeat er slagene på 2 og 4. # Backbeat er slagene på 1 og 3.
123 # En beat kan lages med kroppen, bøtter eller et program. # En beat kan bare lages med et ekte trommesett.
123 # Pauser er en del av rytmen. # En god beat har slag i alle rutene.
1234 # Med sving kommer «og» litt senere enn midt mellom slagene. # Med sving går hele beaten fortere.
234 # Ulik styrke på slagene gjør beaten mer levende. # Alle slag må være like sterke for at rytmen skal være riktig.
234 # Basstromme på alle fire slagene er vanlig i disco og house. # Basstromme på alle fire slagene er kjennetegnet på vals.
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
    { t: "**Sving** gjør at «og» kommer litt senere enn midt mellom slagene. Hør samme beat rett og med sving.", f: F.lyder([{ bpm: 92, tr: BEATS[4].tr, gj: 2 }, { bpm: 92, tr: BEATS[4].tr, gj: 2, sving: .64 }], { navn: ["Rett", "Med sving"] }) },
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
    A: (n, r) => { const v = r.hel(0, n < 3 ? 1 : 3); if (v === 0) { const s = r.hel(1, 4), o = s === 1 || r.sjanse(.5); return { type: "tall", sp: `En takt har 16 ruter. Hvilken rute er **${o ? `«og» etter ${s}` : `slag ${s}`}**?`, svar: (s - 1) * 4 + (o ? 3 : 1), hint: "Hvert slag er fire ruter. Slag 1 er rute 1.", losning: `Slag ${s} er rute ${(s - 1) * 4 + 1}.${o ? ` «Og» ligger to ruter etter: **${(s - 1) * 4 + 3}**.` : ""}` }; } if (v === 1) { const i = r.av([1, 3, 5, 7, 9, 11, 13, 15, ...(n > 1 ? [4, 8, 12] : [])]); return { type: "valg", sp: `Hva heter **rute ${i}** når du teller «1 og 2 og 3 og 4 og»?`, svar: stor1(RUTT(i - 1)), feil: r.trekk([0, 2, 4, 6, 8, 10, 12, 14, 3, 7].filter(x => x !== i - 1), 3).map(x => stor1(RUTT(x))), hint: "Rute 1, 5, 9 og 13 er selve slagene.", losning: `Rute ${i} er **${RUTT(i - 1)}**.` }; } if (v === 2) { const b = r.av([60, 75, 80, 96, 100, 120, 150]); return { type: "tall", sp: `Beaten går i **${b} bpm**. Hvor lenge varer én takt med fire slag?`, svar: 240 / b, enhet: "sekunder", hint: `Ett slag varer 60 : ${b} sekunder.`, losning: `4 · 60 : ${b} = **${tall(240 / b)} sekunder**.` }; } const k = r.av([2, 4, 8]), t = r.av([16, 24, 32]); return { type: "tall", sp: `Loopen din er på **${k} takter**. Verset skal være **${t} takter**. Hvor mange ganger må loopen spilles?`, svar: t / k, enhet: "ganger", hint: "Hvor mange ganger går loopen opp i verset?", losning: `${t} : ${k} = **${t / k}** ganger.` }; },
    M: (n, r) => { const k = Object.keys(MER8), v = r.av(k), b = r.av(BEATS.slice(0, 2).concat(BEATS[4])), g = 2, d = Object.fromEntries(Object.entries(b.tr).map(([q, t]) => [q, rad(t, g)])), e = Object.fromEntries(Object.entries(MER8[v](d, g)).map(([q, t]) => [q, t.length < 16 * g ? rad(t, g) : t])); return { type: "valg", sp: "Én ting er lagt til i den andre utgaven. Hva?", hor: [{ bpm: 100, tr: d }, { bpm: 100, tr: e }], hornavn: ["Før", "Etter"], hortekst: `Det nye er ${MERO[v]}.`, svar: v, feil: r.trekk(k.filter(x => x !== v), 3), hint: "Er det en lyd som går hele veien, eller kommer den på slutten?", losning: `**${v}:** ${MERO[v]}.` }; },
    S: (n, r) => { const b = r.av([BEATS[0], BEATS[1], BEATS[4], BEATS[5]]), bpm = r.av([84, 92, 100]), f = r.sjanse(.5), a = { bpm, tr: b.tr, gj: 2 }, s = { ...a, sving: .66 }, sv = r.sjanse(.65); return { type: "valg", sp: sv ? "Hvilken lyd har **sving**?" : "Hvilken lyd er **rett**, uten sving?", hor: f ? [a, s] : [s, a], hornavn: LYD12, hortekst: `I ${LYD12[f ? 0 : 1].toLowerCase()} er det like langt mellom alle hi-hat-slagene. I ${LYD12[f ? 1 : 0].toLowerCase()} er det lang–kort, lang–kort.`, valg: LYD12, svar: LYD12[(f ? 1 : 0) ^ (sv ? 0 : 1)], hint: "Lytt til hi-haten. Går den jevnt, eller gynger den?", losning: `**${LYD12[(f ? 1 : 0) ^ (sv ? 0 : 1)]}**. Med sving kommer «og» litt senere, og rytmen gynger.` }; },
    C: (n, r) => { const m = r.av(["x:.5 x:.25 x:.25 x x:.5 x:.5 x", "x:.75 x:.25 x x:.75 x:.25 x", "x x:.25 x:.25 x:.5 x x:.5 x:.5", "x:.75 x:.75 x:.5 x x", "x:.5 x:.5 x:.25 x:.25 x:.5 x:.5 x:.5 x", "x:.75 x:.25 x:.5 x:.5 x:.5 x:.5 x", "x:.75 x:.75 x:.5 x:.5 x:.5 x"]); return { type: "taktslag", sp: "Slå rytmen med én hånd eller to. Tell 1-2-3-4 sakte først.", svar: m, bpm: r.av([60, 66, 70]), skjul: n > 4 && r.sjanse(.4), hortekst: `Slagene kommer på ${slagO(iRuter(m))}. Ellers er det stille.`, hint: "To små etter hverandre er sekstendedeler. Si «1 e og a» på ett slag.", losning: "Går det for fort, slår du bare de tunge slagene først, og legger til resten etterpå." }; }
  })
});

/* ---------- Virkemidler ---------- */
const VMEL = ["1 2 3 5 | 4 3 2:2", "5 3 4 2 | 3 2 1:2", "1 3 5 3 | 6 5 3:2", "3 4 5 1 | 2 3 1:2", "5 5 6 5 | 3 2 1:2", "1 5 4 3 | 2 4 3:2", "3 2 1 3 | 5 4 3:2", "5 6 5 3 | 4 2 1:2"], bland8 = (s, f) => s.split(" ").map((x, i) => x === "|" ? x : f(x, i)).join(" ");
const STEG8 = ["pp", "p", "mp", "mf", "f", "ff"], STEGN = { pp: "svært svakt", p: "svakt", mp: "ganske svakt", mf: "ganske sterkt", f: "sterkt", ff: "svært sterkt" };
const styrkt = (n, l) => { let j = 0; return n.split(" ").map(x => x === "|" ? x : `${l[Math.min(j++, l.length - 1)]} ${x}`).join(" "); };
const EFFV = {
  "Crescendo": ["De siste tonene er mye sterkere enn de første. Tempoet er likt.", (k, m) => ({ n: styrkt(mel(m, k), ["pp", "p", "p", "mp", "mf", "f", "ff"]) })],
  "Accelerando": ["Avstanden mellom tonene blir kortere og kortere.", (k, m) => ({ n: mel(m, k), bpm: [84, 170] })],
  "Ritardando": ["Avstanden mellom tonene blir lengre og lengre mot slutten.", (k, m) => ({ n: mel(m, k), bpm: [110, 52] })],
  "Staccato": ["Hver tone er kort, med et lite opphold etter.", (k, m) => ({ n: bland8(mel(m, k), x => x + "'") })],
  "Fra dur til moll": ["Noen av tonene er blitt en halvtone dypere, først og fremst den tredje i skalaen. Rytmen er den samme.", (k, m) => ({ n: mel(m, k + "m") })],
  "Dypere register": ["Alle tonene ligger en oktav lavere.", (k, m) => ({ n: mel(m, k, -1) })],
  "Bordun": ["Under melodien ligger to dype toner som ikke flytter seg.", (k, m) => ({ spor: [{ n: mel(m, k), i: "piano" }, { n: `${gt(k, 1, -1)}+${gt(k, 5, -1)}:8`, i: "strykere", s: .8 }] })]
};
const PAR8 = [ // over- og understemme som går hver sin vei, og akkordene som passer
  ["E5 C5:.5 D5:.5 H4 G4 | A4:.5 H4:.5 C5 D5:.5 H4:.5 C5", "C3:.5 D3:.5 E3 G2 H2 | F3 E3:.5 F3:.5 G3 C3", ["C", "C", "G", "G", "F", "C", "G", "C"], "C"],
  ["A4 C5:.5 H4:.5 A4 E5 | D5:.5 C5:.5 H4 A4:2", "A2 E3:.5 G3:.5 F3:.5 E3:.5 C3 | F3 G3:.5 E3:.5 A2:2", ["Am", "Am", "F", "C", "Dm", "Em", "Am", "Am"], "A"],
  ["D5 H4 G4:.5 A4:.5 H4 | C5:.5 H4:.5 A4 G4:2", "G2:.5 A2:.5 H2 E3 D3 | A2:.5 H2:.5 D3 G2:2", ["G", "G", "Em", "G", "Am", "D", "G", "G"], "G"]
];
const TEKS = {
  "Én stemme alene": ["Bare én fløyte spiller. Ingenting ligger under.", p => [{ n: p[0], i: "floyte" }]],
  "Melodi med akkorder": ["Fløyta spiller, og på hvert slag kommer tre toner samtidig i et piano.", p => [{ n: p[0], i: "floyte" }, { n: p[2].map(k => akk(MIDT[k])).join(" "), i: "piano", s: .5 }]],
  "To selvstendige melodier": ["Fløyta og fagotten har hver sin rytme. Når den ene går ned, går den andre ofte opp.", p => [{ n: p[0], i: "floyte" }, { n: p[1], i: "fagott" }]],
  "Melodi over liggende tone": ["Under fløyta klinger den samme dype tonen hele tiden.", p => [{ n: p[0], i: "floyte" }, { n: p[3] + "3:8", i: "cello", s: .8 }]]
};
// Styrken gjennom et stykke, tegnet som en kurve fra svakt til sterkt
const STYRKE8 = { "jevnt opp": [0, 1, 2, 3, 4, 5, 5, 5], "jevnt ned": [5, 5, 4, 3, 2, 1, 0, 0], "opp og ned igjen": [0, 2, 4, 5, 5, 4, 2, 0], "ned og opp igjen": [5, 4, 2, 0, 0, 2, 4, 5], "svakt, så brått sterkt": [0, 0, 0, 0, 5, 5, 5, 5], "sterkt, så brått svakt": [5, 5, 5, 5, 0, 0, 0, 0] };
const SKURV = (k, alt = "En kurve for styrken") => { const l = STYRKE8[k], x = i => 58 + i * 38, y = v => 82 - v * 13; return F.svg(340, 100, `<path d="M50 8V88H336" fill="none" stroke="var(--svak)" stroke-width="2"/>` + F.tx(4, 20, "sterkt", { s: 13, f: "graa", a: "start" }) + F.tx(4, 86, "svakt", { s: 13, f: "graa", a: "start" }) + `<path d="${l.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}${i < 7 && Math.abs(l[i + 1] - v) > 3 ? `H${x(i + 1)}` : ""}`).join("")}" fill="none" stroke="var(--bla)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`, { alt, maks: 360 }); };
const viQ = lesQ(`
12 # Hva er et **musikalsk virkemiddel**? # Et valg som er gjort for å gi en virkning # Et instrument som er dyrt å kjøpe|En regel alle må følge|En feil som ble med på opptaket # Tempo, styrke, klang og pauser er slike valg. # Hva kan den som lager musikk, bestemme?
12 # Musikken blir gradvis sterkere. Hva heter det? # Crescendo # Accelerando ~ Det betyr raskere.|Staccato|Ritardando ~ Det betyr langsommere. # Crescendo handler om styrken, ikke om tempoet. # Er det farten eller styrken som endrer seg?
12 # Hva gjør en plutselig **pause** ofte med den som lytter? # Gir en forventning om at noe kommer # Får låta til å slutte|Får tonene til å bli lysere|Gjør at man glemmer melodien # Stillhet er et av de sterkeste virkemidlene vi har. # Hva skjer med oppmerksomheten din når lyden blir borte?
123 # Hva er **tekstur** i musikk? # Hvordan lagene henger sammen # Hvordan noteheftet kjennes ut|Hvor gammel musikken er|Hvor sterkt det spilles ~ Det er dynamikk. # Én stemme alene, melodi med akkorder og flere melodier samtidig er tre ulike teksturer. # Tenk på et stoff: hvor mange tråder er vevd sammen?
123 # Alle synger den samme melodien samtidig, uten akkorder. Hva heter det? # Unisont # Polyfont ~ Da går flere melodier samtidig.|Staccato|Rondo # Unisont betyr «med én lyd». På en fotballkamp synger mange tusen unisont. # Hvor mange ulike melodier er det?
123 # Hva er en **dissonans**? # En samklang som gnisser og vil videre # En melodi uten tekst|En akkord som er helt i ro|En tone som er for svak # Når dissonansen løses opp, kjennes det som å puste ut. # Hva er det motsatte av ro i en akkord?
234 # Et **ostinat** er # et kort mønster som gjentas mange ganger # en solo på slutten|en melodi for åtte stemmer|en tone som holdes hele tiden ~ Det kalles bordun. # Ordet er italiensk og betyr «sta». Mønsteret gir seg ikke. # Hva er likt i et riff og et ostinat?
234 # En regissør vil at publikum skal bli **urolige** før noe skjer. Hva passer best? # Dype toner som gnisser svakt # Rask dansemusikk i dur|En kjent barnesang med klapping|En fanfare med trompeter # Dype toner og dissonans får mange til å vente på noe ubehagelig. # Hvilken lyd gir minst ro?
234 # Hvorfor er **kontrast** et så sterkt virkemiddel? # Vi legger mest merke til det som endrer seg # Kontrast gjør alt lettere å spille|Da slipper man å lage en melodi|Øret liker bare sterk lyd # Et refreng virker større når verset er lite. # Når merker du at en vifte har stått på?
234 # Låta har glad tekst, men mollakkorder og sakte tempo. Hva kan det gi? # At noe ligger under # Et raskere tempo|En feil i musikken|En låt uten grunntone # Når tekst og musikk drar hver sin vei, må lytteren tolke. # Hva tenker du når noen sier «det går fint» med trist stemme?
345 # To elever hører den samme låta. Den ene blir rolig, den andre trist. Hvem har rett? # Begge, for vi lytter forskjellig # Den som kan spille et instrument|Den som hørte den først|Ingen, for musikk har ingen virkning # Minner, kultur og vaner spiller inn. Du kan likevel peke på hva i musikken som gjør det. # Hva tar du med deg når du lytter?
345 # Hva er en god måte å begrunne en opplevelse på? # Si hva du hører, og hva det gjør med deg # Si at låta er bra fordi den er kjent|Gi den et terningkast uten å si mer|Si at alle er enige med deg # «Trommene stopper, og da blir jeg spent» sier mer enn «den var fin». # Hvordan kan en annen forstå hva du mener?
345 # Reklamen for en bil bruker store strykere og langsomt crescendo. Hva vil de oppnå? # At bilen skal virke storslått # At bilen skal høres stille ut|At prisen skal bli lavere|At du skal se bort # Musikken gir en følelse som ikke står i teksten. Det er nyttig å legge merke til. # Hva sier musikken som ordene ikke sier?
45 # Når blir et virkemiddel en **klisjé**? # Når alle har hørt det før # Når det er skrevet på fransk|Når det brukes i moll|Når bare én person liker det # Hylende fioliner i skrekkfilm virker fortsatt, men mange smiler av det. Noen bruker klisjeer med vilje. # Hva skjer med en vits du har hørt hundre ganger?
45 # Musikken i en film sier **det motsatte** av bildet: munter musikk til en trist scene. Hva kan det gi? # Ubehag, fordi inntrykkene ikke passer sammen # Ingen virkning, for bildet vinner alltid|Et lavere lydnivå|En scene som må klippes bort # Det kalles gjerne kontrapunktisk bruk. Publikum må selv avgjøre hva som er sant. # Hva kjenner du når noen ler på feil sted?`, "Finn først hva som er gjort. Tenk så på hva det gjør med den som lytter.");
const viP = lesP(`
12 # Stillhet kan være et virkemiddel. # En pause betyr alltid at noen har glemt å spille.
12 # Crescendo handler om styrke. # Crescendo handler om tempo.
123 # Den samme melodien kan virke helt annerledes med en ny klang. # En melodi har alltid den samme virkningen.
123 # Unisont betyr at alle har samme melodi. # Unisont betyr at alle har hver sin melodi.
234 # En dissonans kan løses opp i en akkord med mer ro. # En dissonans er alltid en feil.
234 # Moll kan være både rolig, vakkert og fengende. # Moll betyr alltid at musikken er trist.
234 # Et ostinat gjentas mange ganger. # Et ostinat spilles bare én gang.
345 # Det du har opplevd før, påvirker hvordan du hører musikk. # Alle mennesker opplever den samme musikken likt.
345 # Du kan være uenig i smak og likevel enig i hva som skjer i musikken. # Er man uenig i smak, kan man ikke snakke om musikken.
45 # Å beskrive hva du hører, gjør begrunnelsen din sterkere. # En opplevelse kan ikke begrunnes.`);
const viK = kurvene(["Dynamikk", "Tempo", "Klang", "Tekstur"], `
0 # Refrenget spilles mye sterkere enn verset # Dynamikk er styrken.
0 # Musikken synker ned til en hvisking # Den blir svakere.
0 # Én akkord får et plutselig, hardt trykk # Trykket er en aksent.
0 # Trommisen bytter til å slå så vidt på skinnet # Slaget blir svakere.
1 # Pulsen øker mot slutten # Det er accelerando.
1 # De siste taktene drøyes ut # Det er ritardando.
1 # Låta spilles halvparten så fort # Farten på pulsen er endret.
1 # Sangeren venter litt før hvert viktige ord # Pulsen strekkes. Det kalles rubato.
2 # Gitaren får vreng # Overtonene blir flere.
2 # Melodien flyttes fra fløyte til cello # Tonene er de samme, men instrumentet er et annet.
2 # Trompetisten setter demper i klokka # Lyden blir tynnere og skarpere.
2 # Pianoet byttes ut med en synth # Klangfargen er en annen.
3 # To melodier går samtidig # Det er polyfoni.
3 # Akkordene forsvinner, og bare sang og bass er igjen # Det blir færre lag.
3 # Koret deler seg fra én stemme til fire # Det blir flere lag.
3 # Alle synger den samme melodien uten komp # Det er unisont, altså ett lag.`, { sp: "Hvilket virkemiddel er endret?", en: t => `«${t}.»\n\nHvilket virkemiddel er det først og fremst?`, alle: k => `Hva handler om **${k.toLowerCase()}**?`, hint: "Styrke, fart, lydfarge eller antall lag?" });
const viB = begreper(`
dynamikk # hvor sterkt eller svakt det spilles
tempo # hvor fort pulsen går
tekstur # hvor mange lag det er, og hvordan de henger sammen
register # om tonene ligger lyst eller dypt
artikulasjon # om tonene er korte, bundne eller markerte
klangfarge # det som skiller lyden av to instrumenter
kontrast # to deler som er tydelig ulike
ostinat # et kort mønster som gjentas
bordun # en tone som klinger under hele tiden
dissonans # en samklang som gnisser # 2345
unisont # alle har den samme melodien
polyfoni # flere selvstendige melodier samtidig # 2345
homofoni # én melodi med akkorder under # 345
crescendo # gradvis sterkere
ritardando # gradvis langsommere
rubato # pulsen strekkes for uttrykkets skyld # 345`);
const viE = egen(`
3 # Velg en låt du kjenner godt. Finn **to virkemidler**, og skriv hva de gjør med deg som lytter. # Jeg har brukt minst to fagord.|Jeg har sagt hvor i låta det skjer.|Jeg har beskrevet virkningen, ikke bare sagt at det er bra. # I verset er det bare stemme og piano, så teksturen er tynn. Da hører jeg hvert ord. Rett før refrenget stopper alt i ett slag. Den lille pausen gjør at jeg holder pusten, og refrenget kjennes dobbelt så stort. # 35 # Hva skjer rett før det beste stedet?
4 # En kort film viser en tom skolegang. Lag musikken i to utgaver: én **trygg** og én **skummel**. Beskriv valgene dine. # Jeg har skrevet om tempo, klang og register.|De to utgavene er tydelig ulike.|Jeg har forklart hvorfor valgene virker. # Den trygge har rolig gitar i dur, middels register og jevn puls, som om noen snart kommer gående. Den skumle har én dyp cellotone som holdes, og over den en lys tone som kommer uten fast rytme. Når pulsen er borte, vet man ikke når neste lyd kommer. # 45 # Velg først hva som skal være likt.
5 # Finn en reklame, et spill eller en filmscene med musikk. Drøft: Hva vil de som laget den, at du skal føle, og hvordan får musikken det til? Virker det på deg? # Jeg har forklart hva som er målet.|Jeg har minst to virkemidler med fagord.|Jeg har skrevet om det virker på meg, og hvorfor det kan virke annerledes på andre. # Reklamen for et treningssenter har hard trommebeat i høyt tempo og et crescendo mot logoen. Jeg skal få lyst til å begynne med en gang. Beaten virker på meg, men crescendoet er så vanlig at jeg gjennomskuer det. En som ikke liker slik musikk, ville kanskje skrudd av lyden. # 45 # Skill mellom det du hører, og det du føler.`);
aattende({
  id: "mu8-virkemidler", navn: "Virkemidler: hva musikken gjør med deg", ikon: "🎭", kap: "Lytte og forstå", om: "Finn valgene bak musikken, og sett ord på virkningen.",
  forklar: () => [
    { t: "Hør den samme lille melodien tre ganger. Rytmen er lik, men noe er valgt annerledes hver gang.\n\nHvilken film ville passet til hver av dem?", f: F.lyder([{ n: mel(VMEL[0], "D"), i: "klarinett", bpm: 110 }, { n: mel(VMEL[0], "Dm", -1), i: "cello", bpm: 56 }, { n: bland8(mel(VMEL[0], "D", 1), x => x + "'"), i: "klokkespill", bpm: 150 }], { navn: ["Lyd 1", "Lyd 2", "Lyd 3"] }) },
    { t: "Et **virkemiddel** er et valg som skal gi en virkning. Du kan endre **dynamikk**, **tempo**, **klang**, **register** og **artikulasjon** uten å endre melodien.\n\nLyd 2 var dyp, langsom og i moll. Lyd 3 var lys, rask og kort." },
    { t: "**Tekstur** er lagene. Hør én stemme alene, så melodi med akkorder, og til slutt to melodier som går hver sin vei (**polyfoni**).", f: F.lyder(Object.keys(TEKS).slice(0, 3).map(k => ({ bpm: 84, spor: TEKS[k][1](PAR8[0]) })), { navn: ["Én stemme", "Med akkorder", "To melodier"] }) },
    { t: "**Dissonans** er en samklang som gnisser. Den vil videre, og når den løses opp, kjennes det som å puste ut.\n\nHør først uten slutt, og så med.", f: F.lyder([{ n: "C4+F4+G4:3", bpm: 72, i: "strykere" }, { n: "C4+F4+G4:3 C4+E4+G4:3", bpm: 72, i: "strykere" }], { navn: ["Gnisser", "Løses opp"] }) },
    { t: "Styrken kan tegnes som en kurve. Her går den opp, og så ned igjen.\n\nFølg kurven med fingeren mens du hører.", f: SKURV("opp og ned igjen", "En kurve som går fra svakt til sterkt og ned igjen") + F.lyd({ n: styrkt(mel("1 2 3 4 | 5 4 3 1", "C"), STYRKE8["opp og ned igjen"].map(i => STEG8[i])), i: "strykere", bpm: 80 }, { t: "Hør" }) },
    { t: "**Trikset** når du skal begrunne: si **hva** du hører, **hvor** det skjer, og **hva det gjør** med deg.\n\n«Trommene stopper rett før refrenget. Da holder jeg pusten.»" },
    { t: "**Vanlig feil:** å tro at et virkemiddel alltid virker likt. Moll er ikke alltid trist, og sterkt er ikke alltid sint.\n\nMinner, kultur og vaner spiller inn. Derfor er det spennende å sammenligne." },
    { t: "Din tur: syng eller spill begynnelsen på en sang du kan. Gjør den **urolig** uten å endre tonene. Gjør den så **høytidelig**.\n\nHva endret du?", f: F.sang("til_gleden", { takter: [1, 4] }) }
  ],
  oppgave: blanding(["QPBLK", "QPBLKTC", "QKBLTCSDE", "QPKLTCDSE", "QQPTCDEKL"], {
    Q: spm(viQ), P: sanne(viP, "Tenk på om det alltid gjelder."), K: (n, r) => viK[r.av(["s", "v", "f"])](n, r), B: (n, r) => viB[r.av(["p", "o", "h"])](n, r), E: viE,
    L: (n, r) => { const k = Object.keys(EFFV), v = r.av(k), key = r.av(v === "Fra dur til moll" ? ["C", "G", "D"] : ["C", "G", "D", "F"]), m = r.av(v === "Fra dur til moll" ? VMEL.filter(x => (x.match(/3|6/g) || []).length > 1) : VMEL), a = { n: mel(m, key), i: "piano", bpm: 104 }, b = { i: "piano", bpm: 104, ...EFFV[v][1](key, m) }; return { type: "valg", sp: "Melodien spilles to ganger. Hvilket virkemiddel er brukt den andre gangen?", hor: [a, b], hornavn: ["Først", "Så"], sakte: false, hortekst: `Andre gang: ${EFFV[v][0]}`, svar: v, feil: r.trekk(k.filter(x => x !== v), 3), hint: "Er det farten, styrken, lengden på tonene eller tonehøyden som er ulik?", losning: `**${v}.** ${EFFV[v][0]}` }; },
    T: (n, r) => { const k = Object.keys(TEKS), v = r.av(k), p = r.av(PAR8); return { type: "valg", sp: "Hvilken **tekstur** hører du?", hor: { bpm: 84, spor: TEKS[v][1](p), gj: 2 }, hortekst: TEKS[v][0], svar: v, feil: k.filter(x => x !== v), hint: "Hvor mange lag er det? Beveger det under seg, eller ligger det stille?", losning: `**${v}.** ${TEKS[v][0]} ${{ "Én stemme alene": "Det kalles monofoni.", "Melodi med akkorder": "Det kalles homofoni.", "To selvstendige melodier": "Det kalles polyfoni.", "Melodi over liggende tone": "Den liggende tonen kalles bordun." }[v]}` }; },
    C: (n, r) => { const k = Object.keys(STYRKE8), [v, ...f] = r.trekk(k, n < 4 ? 3 : 4), key = r.av(["C", "D", "F", "G"]), m = r.av(["1 2 3 4 | 5 4 3 1", "3 4 5 3 | 2 3 4 2", "5 4 3 2 | 3 4 5 1", "1 3 2 4 | 3 5 4 2"]), s = STYRKE8[v].map(i => STEG8[i]); return { type: "valg", sp: "Hvilken kurve viser **styrken** i det du hører?", hor: { n: styrkt(mel(m, key), s), i: r.av(["strykere", "trompet", "orgel"].slice(0, 2)), bpm: 84 }, hortekst: `Styrken på de åtte tonene: ${s.map(x => STEGN[x]).join(", ")}.`, svar: { f: bred(SKURV(v)) }, feil: f.map(x => ({ f: bred(SKURV(x)) })), hint: "Lytt bare etter styrken, ikke etter om tonene går opp eller ned.", losning: `Styrken går **${v}**. Tonehøyden har ingenting med kurven å gjøre.` }; },
    D: (n, r) => { const [a, b] = r.av([["C4+F4+G4", "C4+E4+G4"], ["G3+C4+D4", "G3+H3+D4"], ["D4+G4+A4", "D4+F#4+A4"], ["F4+Bb4+C5", "F4+A4+C5"], ["G3+H3+D4+F4", "G3+C4+E4"], ["A3+D4+E4", "A3+C#4+E4"], ["H3+D4+G#4", "C4+E4+A4"]]), i = r.av(["strykere", "orgel", "piano"]), f = r.sjanse(.5), l = [{ n: `${a}:3 ${b}:3`, i, bpm: 80 }, { n: `${b}:3 ${a}:3`, i, bpm: 80 }], sl = r.sjanse(.6), L = f ? l : [l[1], l[0]], N = s => s.split("+").map(nn).join("–"), sv = LYD12[(f ? 0 : 1) ^ (sl ? 0 : 1)]; return { type: "valg", sp: sl ? "I hvilken lyd blir spenningen **løst opp** til slutt?" : "Hvilken lyd **slutter** med en spenning som ikke er løst opp?", hor: L, hornavn: LYD12, hortekst: L.map((x, j) => `${LYD12[j]}: ${x.n.split(" ").map(y => N(y.split(":")[0])).join(", så ")}.`).join(" "), valg: LYD12, svar: sv, hint: "Kjenn etter på den siste akkorden. Er den i ro?", losning: `**${sv}.** ${N(a)} gnisser og vil videre, og ${N(b)} er i ro.` }; },
    S: (n, r) => { const [vk, a, b, h] = r.av([["urolig", { n: "C2:4 Db2:4", i: "cello", bpm: 60 }, { n: mel("1 3 5:2 | 6 5 3:2", "G"), i: "floyte", bpm: 96 }, ["to svært dype toner tett på hverandre, langsomt", "en melodi i dur, middels tempo, i fløyte"]], ["høytidelig", { n: "C4+E4+G4:2 F4+A4+C5:2 | G4+H4+D5:2 C4+E4+G4+C5:2", i: "messing", bpm: 60 }, { n: bland8(mel("1 1 5 5 | 3 2 1:2", "C", 1), x => x + "'"), i: "xylofon", bpm: 170 }, ["fulle akkorder i messing, langsomt og sterkt", "korte, lyse toner i xylofon, raskt"]], ["leken", { n: "C5:.5' E5:.5' G5:.5' E5:.5' F5:.5' D5:.5' C5'", i: "fagott", bpm: 126 }, { n: "C3+G3:4 H2+F#3:4", i: "strykere", bpm: 60 }, ["korte toner som hopper, i raskt tempo", "lange, dype samklanger som gnisser"]], ["søvnig", { n: "p " + mel("3:2 1 | 2:2 0 | 1:3", "F"), i: "harpe", bpm: 66 }, { n: "f " + mel("1:.5 1:.5 5 5:.5 5:.5 8 | 6:.5 6:.5 5 4:.5 2:.5 1", "D"), i: "trompet", bpm: 150 }, ["svake, lange toner i harpe, langsomt", "raske, sterke toner i trompet"]]]), f = r.sjanse(.5), l = f ? [a, b] : [b, a], hh = f ? h : [h[1], h[0]]; if (vk === "leken") a.n = a.n.replace(/C5|E5|G5|F5|D5/g, x => x[0] + "3"); return { type: "valg", sp: `De fleste vil si at den ene er mest **${vk}**. Hvilken?`, hor: l, hornavn: LYD12, hortekst: `Lyd 1: ${hh[0]}. Lyd 2: ${hh[1]}.`, valg: LYD12, svar: LYD12[f ? 0 : 1], hint: "Hør på tempo, tonehøyde og lengden på tonene.", losning: `**${LYD12[f ? 0 : 1]}:** ${h[0]}. Det er slike valg mange forbinder med noe ${vk}. Du kan godt oppleve det annerledes.` }; }
  })
});

/* ---------- Form ---------- */
const KAK = { C: ["C", "F", "G", "Am"], G: ["G", "C", "D", "Em"], F: ["F", "Bb", "C", "Dm"], D: ["D", "G", "A", "Hm"] }, RO = { I: 0, IV: 1, V: 2, vi: 3 };
// Tre sett med A, B og C (to takter hver): melodi og akkorder på annethvert slag. «v» er A med pynt
const DELER8 = [
  { A: ["1 2 3 5 | 4 2 1:2", "I I V I"], B: ["5:.5 5:.5 6:.5 5:.5 8 5 | 6:.5 6:.5 5:.5 4:.5 5:2", "I I IV V"], C: ["3:2 2:2 | 1:2 0:2", "vi V IV V"], v: ["1:.5 2:.5 2:.5 3:.5 3:.5 4:.5 5 | 4:.5 3:.5 2:.5 0:.5 1:2", "I I V I"] },
  { A: ["3 5 4 3 | 2 4 3:2", "I I V I"], B: ["8:.5 7:.5 6 5 6 | 8:.5 7:.5 6 5:2", "IV I IV V"], C: ["1:1.5 1:.5 2:2 | 3:1.5 3:.5 2:2", "I V vi V"], v: ["3:.5 4:.5 5:.5 6:.5 5:.5 4:.5 3 | 2:.5 3:.5 4:.5 2:.5 3:2", "I I V I"] },
  { A: ["5 5 3 1 | 2 4 3:2", "I I V I"], B: ["6:.5 5:.5 6:.5 8:.5 6:2 | 5:.5 4:.5 5:.5 6:.5 5:2", "IV IV I V"], C: ["3:3 2 | 1:2 2:2", "vi vi IV V"], v: ["5:.5 6:.5 5:.5 4:.5 3:.5 2:.5 1 | 2:.5 3:.5 4:.5 2:.5 3:2", "I I V I"] }
];
const FARGE8 = { A: "klarinett", B: "trompet", C: "fiolin", v: "klarinett" };
const formLyd = (form, s, k, lik = false, bpm = 126) => { const l = [...form], D8 = DELER8[s], sp = {}; l.forEach((d, i) => { const ins = lik ? "klarinett" : FARGE8[d], m = mel(D8[d][0], k); for (const x of [...new Set(l.map(y => lik ? "klarinett" : FARGE8[y]))]) (sp[x] = sp[x] || []).push(x === ins ? m : "r:8"); }); const ak = l.flatMap(d => D8[d][1].split(" ").map(x => KAK[k][RO[x]])); return { bpm, spor: [...Object.entries(sp).map(([i, n]) => ({ n: n.join(" | "), i })), { n: ak.map(a => akk(MIDT[a], 2)).join(" "), i: "piano", s: .45 }, { n: ak.map(a => BASS[a] + ":2").join(" "), i: "elbass", s: .8 }] }; };
const delTone = (d, s, k) => mel(DELER8[s][d][0], k).split(" ").filter(x => x !== "|").slice(0, 4).map(x => nn(x.split(":")[0])).join("–");
const FORMER1 = ["AABA", "ABAB", "ABAC", "AABB", "ABCA", "ABBA", "AABC"], FORMER2 = ["ABACA", "AABAC", "ABCAB", "AABAB", "ABCBA", "AABCA"];
const LAAT8 = [[["intro", 4], ["vers", 8], ["refreng", 8], ["vers", 8], ["refreng", 8], ["bro", 8], ["refreng", 8], ["outro", 4]], [["intro", 8], ["vers", 16], ["refreng", 8], ["vers", 16], ["refreng", 8], ["outro", 8]], [["vers", 8], ["vers", 8], ["bro", 8], ["vers", 8]], [["intro", 6], ["vers", 12], ["vers", 12], ["solo", 12], ["vers", 12], ["outro", 6]], [["refreng", 8], ["vers", 8], ["refreng", 8], ["vers", 8], ["bro", 4], ["refreng", 8]], [["intro", 8], ["vers", 16], ["refreng", 16], ["solo", 8], ["vers", 16], ["refreng", 16]]];
const kart8 = (l, o = {}) => F.formkart(l.map(x => x[0]), { takter: l.map(x => x[1]), per: 4, b: 384, ...o });
const foQ = lesQ(`
12 # Hva er **formen** på en låt? # Rekkefølgen på delene # Hvor sterkt den spilles|Hvilket instrument som er med|Hvor lang teksten er # Vi bruker bokstaver: A er den første delen, og B er noe nytt. # Hva kan du tegne som bokser etter hverandre?
12 # Hva kjennetegner et **refreng**? # Det kommer igjen flere ganger # Det er alltid den første delen|Det er den delen uten sang ~ Det er et mellomspill.|Det kommer bare én gang # Refrenget er det mange husker, og gjerne det sterkeste stedet. # Hvilken del synger publikum med på?
12 # Hva gjør et **vers** vanligvis? # Fører fortellingen videre # Gjentar tittelen om og om igjen|Avslutter låta|Bytter toneart i hver linje # Melodien er ofte den samme i alle versene, men teksten er ny. # Hvor finner du historien i sangen?
123 # Hva er en **bro**? # En kontrast nær slutten # Den aller første delen ~ Det er introen.|Det samme som refrenget|En pause mellom to låter # Broa har ofte ny melodi og nye akkorder. Da kjennes det siste refrenget friskt igjen. # Hva kan binde sammen to refrenger uten å være et refreng?
123 # Formen er **AABA**. Hvilken del er kontrasten? # Den tredje # Den første|Den andre|Den siste # B er noe annet enn A. Etterpå kommer A tilbake. # Hvilken bokstav er alene?
123 # Hva betyr **tema med variasjoner**? # Én melodi i mange utgaver # Alle spiller hver sin låt|En låt uten melodi|Temaet spilles bare på slutten # Komponisten kan endre rytme, klang, toneart eller pynt. # Hva er likt, og hva er nytt hver gang?
234 # Hva er en **rondo**? # Hoveddelen kommer stadig igjen # Alle delene er ulike|En sang som synges i kanon|To deler som gjentas én gang hver # Formen kan være ABACA. A er som et refreng. # Hva har ordet til felles med «rundt»?
234 # En vise har samme melodi på alle ti versene. Hva kalles det? # Strofisk form # Rondo|AABA|Tema med variasjoner # Mange folkeviser er laget slik. Da er det teksten som driver fortellingen. # Hva er likt i alle strofene?
234 # Hvorfor har mange låter en kort **intro**? # For å vise stemning, tempo og toneart # For at låta skal bli lang nok|Fordi refrenget er for kort|For å gi plass til broa # Noen låter starter rett på refrenget. Det kan også fungere. # Hva trenger sangeren å vite før den første tonen?
234 # Hva er et **for-refreng**? # En oppbygging til refrenget # Et refreng som synges baklengs|Det siste refrenget|Introen spilt en gang til # Ofte stiger melodien eller trommene blir tettere, så du venter på noe. # Hva kommer rett etter?
345 # Det siste refrenget er ofte litt annerledes. Hva er en vanlig grunn? # Vi har hørt det før, og trenger noe nytt # Bandet har glemt det første|Teksten er slutt|Alle låter må slutte i moll # Flere stemmer, høyere toneart eller en liten pause kan løfte det. # Hva skjer med noe du hører for tredje gang?
345 # En låt har delene A A A A A. Hva kan hindre at den blir kjedelig? # Endre klang, styrke eller antall lag # Legge til en lang pause mellom hver del|Spille alle delene helt likt|Kalle den siste delen for B # Mye dansemusikk er bygd slik. Lag kommer inn og ut. # Hva kan skifte når melodien er den samme?
345 # Tolvtakters **blues** går rundt og rundt. Hva skiller rundene? # Tekst, solo og hvem som spiller # Antall takter i hver runde|Tonearten i hver takt|Rekkefølgen på akkordene # Akkordrekka ligger fast, så alle kan improvisere over den. # Hva kan forandre seg når rammen er lik?
45 # Hvorfor er **gjentakelse** viktig i musikk? # Det kjente gjør at vi merker det nye # Det sparer tid i studio|Hjernen kan bare huske to toner|Det gjør låta lengre, og lengre er bedre # Balansen mellom kjent og nytt er noe av det vanskeligste når du lager en låt. # Hva ville du husket fra en låt der ingenting kom igjen?
45 # En dansetrack har **drop** i stedet for refreng. Hva er likt? # Begge er høydepunktet i låta # Begge må ha tekst|Begge er den stilleste delen|Begge kommer bare én gang # Før droppet blir det ofte tynnere, og basstromma forsvinner. Så kommer alt tilbake. # Hvor i låta er energien størst?`, "Hva kommer igjen, og hva er nytt?");
const foP = lesP(`
12 # Refrenget har som regel samme tekst hver gang. # Refrenget har ny tekst hver gang, og verset er likt.
12 # Like deler får samme bokstav. # Hver del får sin egen bokstav, også når de er like.
123 # AABA betyr at den første delen kommer tre ganger. # AABA betyr at det er fire ulike deler.
123 # En bro gir kontrast. # En bro er det samme som en intro.
234 # I en variasjon kan du fortsatt kjenne igjen temaet. # En variasjon er en helt ny melodi.
234 # I en rondo kommer A tilbake flere ganger. # I en rondo kommer ingen del tilbake.
234 # En strofisk sang har samme melodi på alle versene. # En strofisk sang har ny melodi på hvert vers.
345 # En låt kan være god uten refreng. # Alle låter må ha et refreng.
345 # Et mellomspill kan være uten sang. # Et mellomspill er alltid det sterkeste stedet i låta.
45 # Samme akkordrekke kan bære både vers og refreng. # Vers og refreng må alltid ha ulike akkorder.`);
const foB = begreper(`
intro # åpningen før sangen begynner
vers # delen der teksten forteller videre
refreng # delen som kommer igjen med samme tekst
bro # en kontrast nær slutten
mellomspill # en del uten sang mellom to deler
outro # avslutningen på låta
for-refreng # bygger opp til refrenget # 2345
hook # den biten som setter seg i hodet
rondo # hoveddelen kommer igjen mellom nye deler # 2345
strofisk form # samme melodi på alle versene # 2345
variasjon # temaet kommer igjen litt forandret
motiv # en kort idé på noen få toner
coda # en ekstra avslutning
drop # der alt kommer inn igjen etter en oppbygging # 345`);
const foR = rekkene(`
123 # Hva er en vanlig rekkefølge i en poplåt? # intro|første vers|første refreng|bro|siste refreng|outro # Broa kommer nær slutten, og låta åpner og lukker rolig.
234 # Du skal tegne et formkart over en låt. Hva gjør du? # Hør låta én gang uten å skrive|Merk hvert sted noe endrer seg|Tell taktene i hver del|Gi like deler samme navn|Tegn kartet i rekkefølge # Hør først, tegn til slutt.
345 # Du vil bygge opp spenning mot et refreng. Hva er en god rekkefølge? # Rolig vers med få lag|For-refreng med tettere trommer|Ett slag stillhet|Refrenget med alle lag # Hva er det siste du hører før refrenget?`);
const foE = egen(`
3 # Tegn et **formkart** i ord over en låt du liker. Skriv delene i rekkefølge, omtrent hvor lange de er, og hva som er nytt i hver del. # Alle delene står i rekkefølge.|Like deler har fått samme navn.|Jeg har skrevet hva som skiller vers og refreng. # Intro på fire takter med bare gitar. Vers på åtte takter der trommene kommer inn. Refreng på åtte takter med kor og full styrke. Vers igjen med ny tekst. Refreng. Bro på åtte takter uten trommer. Refreng to ganger, og så stopper alt på ett slag. # 40 # Stopp låta hver gang noe endrer seg.
4 # Lag planen for en egen låt på **32 takter**. Skriv delene, antall takter i hver, og hva som gir kontrast. # Taktene blir 32 til sammen.|Minst én del kommer igjen.|Jeg har forklart hvor høydepunktet er, og hvordan det bygges opp. # Intro 4 takter med bass alene. Vers 8 takter med stemme og bass. Refreng 8 takter med trommer og akkorder. Bro 4 takter, bare klapp og rop. Refreng 8 takter med alle. Høydepunktet er etter broa, for da har det vært nesten stille. # 40 # Regn ut taktene til slutt.`);
const foJ = [["blinke_stjerne", "«Blinke, blinke, stjerne» har tre deler på fire takter hver. Hvilken form er det?", "A B A", ["A B C", "A A B", "A B B"], "Den siste delen er lik den første.", "Del 1 begynner C C G G. Del 2 begynner G G F F. Del 3 begynner C C G G."], ["til_gleden", "«Til gleden» har fire linjer på fire takter hver. Hvilken form er det, når små ulikheter på slutten ikke teller?", "A A B A", ["A B A B", "A A B B", "A B C A"], "Linje 1, 2 og 4 begynner likt. Linje 3 er kontrasten.", "Linje 1 begynner H H C D. Linje 2 begynner H H C D. Linje 3 begynner A A H G. Linje 4 begynner H H C D."], ["fader_jakob", "Hva gjør melodien i «Fader Jakob»?", "Hver idé kommer to ganger", ["Første idé kommer igjen på slutten", "Ingen ideer gjentas", "Alle taktene er like"], "Formen er A A B B C C D D.", "Takt 1 og 2 er like, takt 3 og 4 er like, takt 5 og 6 er like, og takt 7 og 8 er like."]];
aattende({
  id: "mu8-form", navn: "Form: slik bygges en låt", ikon: "🧱", kap: "Lytte og forstå", om: "Vers, refreng og bro, A og B: hør hva som kommer igjen, og hva som er nytt.",
  forklar: () => [
    { t: "Hør fire små deler etter hverandre. Tre av dem er helt like. Én er annerledes.\n\nLøft hånda når det nye kommer.", f: F.lyd(formLyd("AABA", 0, "C"), { t: "Hør fire deler" }) },
    { t: "Vi gir delene bokstaver. Den første er **A**. Er den neste lik, får den også A. Kommer det noe nytt, heter det **B**.\n\nDet du hørte, var **AABA**.", f: F.formkart("A A B A", { takter: [2, 2, 2, 2] }) },
    { t: "I en poplåt bruker vi navn. **Verset** fører fortellingen videre med ny tekst. **Refrenget** kommer igjen med samme tekst. **Broa** gir kontrast nær slutten.", f: kart8([["intro", 4], ["vers", 8], ["refreng", 8], ["vers", 8], ["refreng", 8], ["bro", 8], ["refreng", 8], ["outro", 4]]) },
    { t: "Det finnes tre måter å gå videre på: **gjenta**, **variere** eller lage **kontrast**. Hør forskjellen.", f: F.lyder([formLyd("AA", 0, "D", true), formLyd("Av", 0, "D", true), formLyd("AB", 0, "D", true)], { navn: ["Gjenta", "Variere", "Kontrast"] }) },
    { t: "Andre former: **Strofisk** er samme melodi på alle vers, som i mange folkeviser. **Rondo** er ABACA, der A kommer igjen og igjen.\n\nHør en liten rondo.", f: F.formkart("A B A C A") + F.lyd(formLyd("ABACA", 2, "G"), { t: "Hør rondoen" }) },
    { t: "**Trikset** når du lytter: vent på det som **kommer igjen**. Tell taktene. De fleste delene er på 4, 8 eller 16 takter, og nye deler begynner ofte etter et brekk." },
    { t: "**Vanlig feil:** å kalle alt nytt for bro. Et **mellomspill** er uten sang og kan komme hvor som helst. En **bro** er en ny del med ny melodi, som regel før det siste refrenget." },
    { t: "Din tur: velg en låt du liker, og tegn den som bokser. Skriv **V**, **R** og **B** i boksene.\n\nHvor er høydepunktet, og hva gjør de rett før?" }
  ],
  oppgave: blanding(["QPBHLF", "QPBRHLFJ", "QBRHLFFVEJ", "QPLLFHVE", "QPLLFFVH"], {
    Q: spm(foQ), P: sanne(foP, "Tenk på en låt du kjenner godt."), B: (n, r) => foB[r.av(["p", "o", "h"])](n, r), R: foR, E: foE,
    L: (n, r) => { const [v, ...f] = r.trekk(n < 4 ? FORMER1 : [...FORMER2, ...FORMER1.slice(0, 2)].filter(x => x.length === 5), n < 3 ? 3 : 4), s = r.hel(0, 2), k = r.av(["C", "G", "F", "D"]), x = q => [...q].join(" "); return { type: "valg", sp: `Du hører ${v.length === 4 ? "fire" : "fem"} deler på to takter hver. Hvilken form er det?`, hor: formLyd(v, s, k, n > 2), hortekst: [...v].map((d, i) => `Del ${i + 1} begynner ${delTone(d, s, k)}.`).join(" "), svar: x(v), feil: f.map(x), hint: "Den første delen er A. Spør for hver ny del: Har jeg hørt den før?", losning: `Formen er **${x(v)}**. A begynner ${delTone("A", s, k)}, B begynner ${delTone("B", s, k)}${v.includes("C") ? `, og C begynner ${delTone("C", s, k)}` : ""}.` }; },
    H: (n, r) => { const v = r.hel(0, 2), s = r.hel(0, 2), k = r.av(["C", "G", "F", "D"]), nv = ["Den er lik", "Den er variert", "Den er helt ny"], f = ["AA", "Av", r.av(["AB", "AC"])][v], t = d => mel(DELER8[s][d][0], k).split(" ").filter(x => x !== "|").map(x => nn(x.split(":")[0])).join("–"); return { type: "valg", sp: "Du hører to deler etter hverandre. Hvordan er den **andre** delen?", hor: formLyd(f, s, k, true, 112), hortekst: `Del 1: ${t("A")}. Del 2: ${t(f[1])}.`, valg: nv, svar: nv[v], hint: "Kjenner du igjen melodien? Er det i så fall noe pynt som er lagt til?", losning: [`Begge delene har de samme tonene. Det er en **gjentakelse**.`, `De viktigste tonene er de samme, men det er lagt til små toner imellom. Det er en **variasjon**.`, `Andre del har en annen melodi og andre akkorder. Det er en **kontrast**, og den får en ny bokstav.`][v] }; },
    F: (n, r) => { const l = r.av(n < 3 ? LAAT8.slice(0, 3) : LAAT8), sum = l.reduce((a, x) => a + x[1], 0), v = r.av(n < 3 ? [0, 1, 2] : [0, 1, 2, 3, 3]); if (v === 0 && l.some(x => x[0] === "refreng" || x[0] === "outro")) { const i = r.av(l.map((x, j) => j).filter(j => j > 0 && (l[j][0] === "outro" || l.some(x => x[0] === "refreng")))), nv = l[i][0], hint = nv === "outro" ? "Hva kommer helt til slutt?" : nv === "bro" ? "Hva gir kontrast før det siste refrenget?" : nv === "solo" ? "Hvilken del står uten sang midt i låta?" : "Se på mønsteret ellers i låta."; if (["outro"].includes(nv) || l.filter(x => x[0] === nv).length > 1 && l.length > 5) return { type: "valg", sp: "Én del er skjult i formkartet. Hva er det mest sannsynlig?", fig: kart8(l, { spor: i, alt: "Et formkart der én del er skjult" }), svar: stor1(nv), feil: r.trekk(["Vers", "Refreng", "Bro", "Intro", "Outro"].filter(x => x !== stor1(nv)), 3), hint, losning: `Rekkefølgen er ${l.map(x => x[0]).join(" – ")}. Den skjulte delen er **${nv}**.` }; } if (v <= 1) { const n0 = r.av([...new Set(l.map(x => x[0]))]), a = l.filter(x => x[0] === n0).length; return { type: "tall", sp: `Hvor mange takter **${n0}** er det til sammen i låta?`, fig: kart8(l), svar: a * l.find(x => x[0] === n0)[1], enhet: "takter", hint: "Finn alle boksene med det navnet, og legg sammen.", losning: `Det står «${n0}» ${a === 1 ? "i én boks" : a === 2 ? "i to bokser" : a === 3 ? "i tre bokser" : "i fire bokser"}, med ${l.find(x => x[0] === n0)[1]} takter${a > 1 ? " i hver" : ""}: **${a * l.find(x => x[0] === n0)[1]}** takter.` }; } if (v === 2) { const i = r.hel(1, l.length - 1), nr = l.slice(0, i + 1).filter(x => x[0] === l[i][0]).length, a = l.slice(0, i).reduce((q, x) => q + x[1], 0) + 1, fl = l.filter(x => x[0] === l[i][0]).length > 1; return { type: "tall", sp: `I hvilken takt begynner ${fl ? `delen **${l[i][0]}** for ${["første", "andre", "tredje", "fjerde"][nr - 1]} gang` : `delen **${l[i][0]}**`}?`, fig: kart8(l), svar: a, hint: "Legg sammen alle taktene som kommer før. Så begynner den nye delen i den neste.", losning: `Før kommer ${i > 1 ? l.slice(0, i).map(x => x[1]).join(" + ") + " = " : ""}${a - 1} takter. Delen begynner i takt **${a}**.` }; } const b = r.av([120, 80, 96, 160]), t = sum * 4 * 60 / b; return { type: "tall", sp: `Låta går i **${b} bpm** med fire slag i takten. Hvor mange **sekunder** varer den?`, fig: kart8(l), svar: Math.round(t * 10) / 10, enhet: "sekunder", hint: `Finn først antall takter, og så antall slag. Ett slag varer 60 : ${b} sekunder.`, losning: `${sum} takter er ${sum * 4} slag. ${sum * 4} · 60 : ${b} = **${tall(Math.round(t * 10) / 10)}** sekunder.` }; },
    V: (n, r) => { const s = r.hel(0, 2), k = r.av(["C", "G", "D"]), m = DELER8[s].A[0], v = r.hel(0, 4), nv = ["Den har flere, korte toner", "Den er gått fra dur til moll", "Instrumentet er et annet", "Den ligger en oktav lysere", "Den går i 3/4-takt"], a = { n: mel(m, k), i: "piano", bpm: 104 }, tre = m.split(" ").filter(x => x !== "|").map((x, i) => x.split(":")[0]), b = [{ ...a, n: mel(DELER8[s].v[0], k) }, { ...a, n: mel(m, k + "m") }, { ...a, i: "obo" }, { ...a, n: mel(m, k, 1) }, { ...a, n: tre.map((x, i) => i < 6 ? (i % 2 ? gt(k, +x) + ":1" : gt(k, +x) + ":2") : gt(k, +x) + ":3").join(" "), tr: { basstromme: rad("x...........", 4), hihat: rad("....x...x...", 4) } }][v]; return { type: "valg", sp: "Hør **temaet** og så en **variasjon**. Hva er forandret?", hor: [{ ...a, ...(v === 4 ? { tr: { basstromme: rad("x.......x.......", 2), hihat: rad("....x.......x...", 2) } } : {}) }, b], hornavn: ["Tema", "Variasjon"], hortekst: `Temaet har tonene ${mel(m, k).split(" ").filter(x => x !== "|").map(x => nn(x.split(":")[0])).join(", ")}. I variasjonen: ${["mellom dem kommer det nye toner på halve slag.", `tredje trinn er blitt ${nn(gt(k + "m", 3))}.`, "tonene og rytmen er helt like, men klangen er en annen.", "alle tonene har samme navn, men dobbelt så høy frekvens.", "trommene slår én dyp og to lyse hele veien."][v]}`, svar: nv[v], feil: r.trekk(nv.filter(x => x !== nv[v]), 3), hint: "Nynn temaet ved siden av variasjonen. Hva stemmer ikke lenger?", losning: `**${nv[v]}.** Du kjenner likevel igjen melodien, og derfor er det en variasjon og ikke en ny del.` }; },
    J: (n, r) => { const [id, sp, sv, f, los, ht] = r.av(foJ); return { type: "valg", sp, hor: F.sangstykke(id, { bpm: 132 }), hortekst: ht, svar: sv, feil: f, hint: "Hør på begynnelsen av hver linje. Har du hørt den før?", losning: los }; }
  })
});

/* ---------- Folkemusikk: tradisjon og fornying ---------- */
const FOLK8 = [["polka_saltdal", 2], ["reinlender", 2], ["springpols", 3], ["rolandskvadet", 4]];
const folkT = (slag, takter = 4) => { const n = slag * 4 * takter, g = (s, f) => Array.from({ length: n }, (_, i) => f(i % (slag * 4)) ? s : ".").join(""); return { basstromme: g("x", i => i === 0 || slag === 4 && i === 8), skarptromme: g("x", i => slag === 3 ? i === 4 || i === 8 : i === 4 || i === 12), hihat: g("x", i => i % 2 === 0) }; };
const FORNY = {
  "Trommer og bass er lagt til": ["Etter ligger det et dypt dunk på eneren, skarpe slag imellom og jevn hi-hat under melodien.", (id, s) => ({ ...F.sangstykke(id, { takter: [1, 4], i: "fele" }), tr: folkT(s) })],
  "Trompet har tatt over melodien": ["Tonene, rytmen og tempoet er like. Etter kommer lyden fra et messinginstrument, ikke fra strenger.", (id) => F.sangstykke(id, { takter: [1, 4], i: "trompet", komp: false })],
  "Tempoet er satt mye ned": ["Tonene og klangen er like, men hver tone varer nesten dobbelt så lenge etterpå.", (id, s, b) => F.sangstykke(id, { takter: [1, 4], i: "fele", komp: false, bpm: Math.round(b * .55) })],
  "Cello har tatt over melodien": ["Rytmen er lik. Etter blir melodien strøket på et større instrument, i et mye dypere register.", (id) => { const x = F.sangstykke(id, { takter: [1, 4], i: "cello", komp: false }); return { ...x, spor: x.spor.map(y => ({ ...y, n: y.n.replace(/([A-H][#b]?)(\d)/g, (_, t, o) => t + (o - 2)) })) }; }]
};
// En liten egen springarlinje der hvert slag har to toner. lengder = de tre slagene i takten
const SPRING8 = ["A4 F#4 G4 A4 F#4 D4 | G4 E4 F#4 G4 E4 C#4 | F#4 D4 E4 F#4 G4 E4 | F#4 E4 D4 C#4 D4 D4", "D5 H4 C5 D5 H4 G4 | C5 A4 H4 C5 A4 F#4 | H4 G4 A4 H4 C5 A4 | H4 A4 G4 F#4 G4 G4"];
const spring8 = (m, l) => { let i = 0; const t = m.split(" ").map(x => { if (x === "|") return x; const d = l[Math.floor((i % 6) / 2)] / 2; i++; return `${x}:${+d.toFixed(3)}`; }).join(" "), g = m[0] === "A" ? ["D2", "A2", "A2"] : ["G2", "D3", "D3"]; return { bpm: 126, spor: [{ n: t, i: "fele" }, { n: Array.from({ length: 4 }, () => g.map((x, k) => `${x}:${l[k]}`).join(" ")).join(" "), i: "kontrabass", s: .9 }] }; };
const STEM8 = [["oppstemt", ["A3", "D4", "A4", "E5"]], ["trollstemt", ["A3", "E4", "A4", "C#5"]]];
const fmQ = lesQ(`
12 # Hva kjennetegner **folkemusikk**? # Den lever videre fra person til person # Den er alltid skrevet av én kjent komponist|Den kan bare spilles i kirken|Den er laget på datamaskin # Fordi den går på gehør, finnes den i mange utgaver. # Hvordan lærte folk slåtter før de hadde noter og opptak?
12 # Hva er en **slått**? # Et stykke til å danse til eller lytte til # En sang i kanon|En feil på fela|En konsert med orkester # De fleste slåtter hører til en dans. En lyarslått er bare til å lytte til. # Hva spiller spelemannen?
12 # Hva skiller **hardingfela** fra vanlig fele? # Den har understrenger som klinger med # Den spilles uten bue|Den har bare to strenger|Den er laget av metall # Understrengene ligger under de fire man stryker på, og gir en klang som henger igjen. # Hva ligger under strengene man stryker på?
12 # Hva er **kveding**? # Sang uten instrumenter, ofte på dialekt # Dans i ring med mange deltakere|Spill på langeleik|Korsang med fire stemmer # Kvederen synger alene og pynter melodien på sin egen måte. # Er det stemmen, føttene eller fingrene som arbeider?
123 # Hva er en **kappleik**? # En konkurranse i folkemusikk og dans # En type hardingfele|En dans på to|En samling med noter # Den første for fele var i Bø i Telemark i 1888. # Hva har ordet til felles med å løpe om kapp?
123 # Et **stev** er # en kort strofe på fire linjer # en dans med høye spark|et stykke for to feler|en lang sang uten rim # Stev er blitt laget til fest, til kjæresten og for å erte noen. Folk lager nye i dag også. # Hvor langt er et vers?
234 # Hvorfor finnes det mange utgaver av den samme slåtten? # Hver spelemann lærte på gehør og la til noe eget # Noen har skrevet feil i noteboka|Fela kan bare spille én gang|Hver utgave er til et nytt instrument # Derfor sier man gjerne hvem en slått er «etter». # Hva skjer når noe går fra øre til øre?
234 # I 1849 spilte **Myllarguten** konsert med Ole Bull i Christiania. Hvorfor var det viktig? # Slåttene kom inn i konsertsalen # Det var den første rockekonserten|Det var da fela ble oppfunnet|Slåttene ble forbudt etterpå # Mange i byen hadde sett ned på bondens musikk. Nå satt de stille og lyttet. # Hvor hadde slåttene lydd før?
234 # Hva skjedde da slåttene til felespilleren Knut Dahle ble trykt som Griegs **«Slåtter»** i 1903? # De ble til klaverstykker som kunne spilles hvor som helst # De ble igjen forbudt på fest|De ble til salmer|Hardingfela fikk tangenter # Johan Halvorsen skrev dem ned etter Dahles spill, og Grieg satte dem for klaver. Noe ble bevart, og noe ble forandret. # Hvilket instrument spilte Grieg selv?
234 # Hvorfor er **arkivopptak** nyttige for dagens utøvere? # De kan lære av folk som ikke lever lenger # Da slipper de å øve|Opptakene kan ikke misforstås|Arkivet bestemmer hvordan alle må spille # Et opptak viser rytme, pynt og klang som er vanskelig å skrive med noter. # Hva kan du høre på et opptak, men ikke se i noter?
345 # Gåte fikk stor oppmerksomhet i 2024 med **«Ulveham»**, som bygger på en gammel kulokk. Hva viser det? # En gammel tone kan få ny form og nå nye lyttere # Folkemusikk må ha vreng for å overleve|Kulokker er skrevet for fjernsyn|Gamle toner blir bedre av å bli solgt # Noen elsker blandingen, og andre vil heller høre lokken alene. Begge deler holder den i live. # Hvem hørte lokken før, og hvem hører den nå?
345 # Noen mener at folkemusikken må spilles slik den alltid har vært. Hva er et godt **motargument**? # Den har alltid endret seg med folk som spilte # Gamle ting er uten verdi|Alle liker rock bedre|Det finnes ingen opptak # Trekkspillet var nytt på slutten av 1800-tallet. Nå regnes det som en del av tradisjonen. # Var alt i tradisjonen like gammelt fra starten?
345 # Hva er et godt argument **for** å bevare noen slåtter slik de er på opptakene? # Blir de borte, er kunnskapen vanskelig å få tilbake # Nye utgaver er forbudt|Da blir de lettere å danse til|Ingen kan lage noe nytt # Rytmen i en springar kan ikke skrives helt med noter. Kan ingen den lenger, må den læres av opptak alene. # Hva mister vi for godt hvis siste utøver slutter?
45 # Hardingfela ble til på 1600-tallet, og trekkspillet kom på 1800-tallet. Hva forteller det om **tradisjon**? # Det som var nytt en gang, kan bli tradisjon # Bare det eldste er ekte|Alt nytt ødelegger det gamle|Tradisjoner begynner alltid i Norge # Tradisjon er ikke det motsatte av fornying. Den er det vi velger å ta med oss. # Hvordan ble trekkspillet tatt imot, tror du, og hvordan er det nå?
45 # To band spiller den samme gamle visa. Det ene sier hvem de har lært den av, det andre sier ingenting. Hvorfor betyr det noe? # Kilden viser hvem som har båret musikken videre # Uten navn blir melodien falsk|Loven krever navn på alle folketoner|Da får de spille raskere # Folketoner er fri å bruke. Å nevne kilden er god skikk og gjør det mulig å finne tilbake. # Hvem ville du takket hvis noen lærte deg en sang?`, "Spør: Hva blir tatt vare på, og hva blir nytt?");
const fmP = lesP(`
12 # En slått er ofte musikk til dans. # En slått er alltid en sang med refreng.
12 # Hardingfela har strenger som klinger med uten å bli strøket på. # Hardingfela har like mange strenger som en ukulele.
123 # Kveding er sang uten akkompagnement. # Kveding er spill på bukkehorn.
123 # Bygdedanser som springar og halling er eldre i Norge enn vals og polka. # Vals og polka er de eldste dansene i Norge.
123 # I noen bygder er de tre slagene i springaren ulikt lange. # Springar går alltid i jevn firetakt.
234 # Seljefløyta har ingen fingerhull. # Seljefløyta har åtte fingerhull og en klaff.
234 # Lokk og lur ble brukt til å gi beskjeder over lange avstander på setra. # Lokk og lur ble bare brukt i kirken.
234 # Folketoner uten kjent opphav kan alle bruke fritt. # Folketoner eies av den som fant noteboka.
345 # Et arrangement av en folketone kan være beskyttet, selv om melodien er fri. # Er melodien fri, er alle opptak av den også fri.
345 # En ny slått kan bygge på gammel form. # Det er umulig å lage nye slåtter i dag.
45 # Å fornye kan være en måte å bevare på. # Fornying og bevaring er alltid motsetninger.`);
const fmK = kurvene(["Tar vare på noe", "Gir det en ny form"], `
0 # Et arkiv gjør gamle båndopptak om til lydfiler # Opptaket blir ikke endret, men trygt lagret.
0 # En elev lærer en slått på gehør av en eldre spelemann # Slåtten går videre fra person til person.
0 # På kappleiken hører dommerne etter rytmen fra bygda # Det holder den særegne rytmen i live.
0 # En samler skriver ned viser folk husker # Slik ble mye reddet på 1800-tallet.
0 # Bygda holder dansekurs i sin egen springar # Dansen blir brukt der den kommer fra.
1 # Et rockeband spiller slåtten med vreng # Klangen er ny, men melodien er gammel.
1 # Noen lager et nytt stev om mobiltelefoner # Formen er gammel, og innholdet er nytt.
1 # En hallingdanser blander inn breaking # To tradisjoner møtes.
1 # En gammel vise får synth og nye akkorder # Harmoniene og klangen er endret.
1 # Fele og saksofon improviserer over en folketone # Tonen er utgangspunkt for noe nytt.
1 # En spelemann klipper sitt eget opptak inn i en danselåt # Det er eget opptak, så det trengs ikke lov fra andre.`, { sp: "Hva gjør de mest: tar de vare på noe, eller gir de det en ny form?", en: t => `«${t}.»\n\nHva er dette mest?`, alle: k => k[0] === "T" ? "Hva handler mest om å **ta vare på** tradisjonen?" : "Hva handler mest om å **fornye** tradisjonen?", hint: "Blir musikken lik, eller blir den forandret?", fler: 2 });
const fmB = begreper(`
slått # et stykke til dans eller lytting
kveding # sang uten instrumenter, med pynt
stev # én strofe på fire linjer
ballade # en gammel vise som forteller en historie # 2345
kappleik # konkurranse i folkemusikk og dans
bordun # en tone som klinger hele tiden
understrenger # klinger med uten å bli strøket på
krull # små pyntetoner i melodien
på gehør # å lære ved å lytte, uten noter
bygdedans # springar, pols, halling og gangar
runddans # vals, polka, masurka og reinlender # 2345
langeleik # avlangt instrument med bordunstrenger
munnharpe # munnhulen former tonene # 2345
lokk # sang for å kalle på dyrene
lyarslått # slått som bare er til å lytte til # 345`);
const fmD = delene("spelemann", `
fele # hardingfela # har rosing, perlemor og lys klang
understrenger # understrengene # klinger med av seg selv
bue # buen # stryker ofte på to strenger samtidig
tramp # trampet # viser danserne hvor takten er`, { om: "spelemannen", jobb: "Hva er dette?" });
const fmV = delene("kveding", `
kveder # kvederen # synger alene, ofte på dialekt
ung # den unge kvederen # lærer visa ved å høre den mange ganger
lyttere # lytterne # følger med på historien
krull # krullen # små pyntetoner rundt melodien`, { om: "bildet", jobb: "Hvem eller hva er dette?", hva: "Hva viser spørsmålstegnet?" });
const fmR = rekkene(`
234 # Sett hendelsene i norsk folkemusikk i rekkefølge. # Hardingfela får sin form i Hardanger|Myllarguten spiller konsert i Christiania|Den første kappleiken for fele|Landskappleiken begynner|Gåte synger «Ulveham» i fjernsynet # Først instrumentet, så konsertsalen, så konkurransene. # Hardingfela er fra 1600-tallet. Konserten var i 1849, kappleiken i Bø i 1888 og den første Landskappleiken i 1923. Gåte var på fjernsynet med «Ulveham» i 2024.
123 # Hvordan kan en slått leve i to hundre år? Sett i rekkefølge. # En spelemann lager slåtten|Naboen lærer den på gehør|Barnebarnet blir tatt opp på bånd|Arkivet legger opptaket ut|En ung utøver lager sin egen utgave # Opptak kom lenge etter fela.
345 # Du vil lage din egen utgave av en folketone. Hva er en god rekkefølge? # Finn en tone og hvem den er etter|Lær den slik den er|Velg hva som skal være likt|Prøv ut det nye|Spill den for andre og si hvor den kommer fra # Kjenn den gamle før du endrer den.`);
const fmE = egen(`
3 # Spør en voksen eller en du kjenner om en sang eller en dans de lærte som barn. Skriv hva den heter, hvem de lærte den av, og om den er i bruk ennå. # Jeg har skrevet hva den heter eller handler om.|Jeg har skrevet hvem de lærte den av.|Jeg har skrevet om noe er endret siden da. # Bestefar lærte reinlender av tanta si på et grendehus. De danset til trekkspill. Han husker trinnene, men sier at de unge danset fortere enn de gamle. Han har ikke danset på mange år, men viste meg det på kjøkkengolvet. # 35 # Hvem lærte dem det, og når?
4 # Velg en folketone, for eksempel fra kapitlet. Lag en plan for en **ny utgave**: Hva beholder du, og hva endrer du? # Jeg har skrevet hvilken tone det er.|Jeg har minst én ting som skal være lik.|Jeg har minst to ting som skal være nye, og sagt hvorfor. # Jeg velger Rolandskvadet. Melodien og den gamle teksten skal være lik, for det er de som er sterke. Men jeg vil ha en dyp synthtone under hele veien og langsomme trommer. Da blir det mer som en film, og teksten kommer tydelig fram. # 40 # Hva er det viktigste i tonen, det som ikke må bli borte?
5 # **Drøft:** Kan man ta vare på en tradisjon ved å forandre den? # Jeg har minst ett argument for og ett mot.|Jeg har et eksempel fra musikk eller dans.|Jeg har skrevet hva jeg selv mener. # Ja, for blir den aldri brukt på nytt, er det bare arkivet som husker den. Gåte har fått mange til å høre på gamle lokker. Men endrer alle på den, kan det som var spesielt, bli borte, for eksempel den ujevne rytmen i springaren. Jeg mener vi trenger både opptakene og de nye utgavene. # 50 # Hva skjer hvis ingen endrer noe? Hva skjer hvis alle gjør det?`);
aattende({
  id: "mu8-folkemusikk", navn: "Folkemusikk: tradisjon og fornying", ikon: "🎻", kap: "Tradisjon og historie", om: "Slått, stev og springar. Hva bør være som før, og hva kan bli nytt?",
  forklar: () => [
    { t: "Hør den samme gamle polkaen fra Saltdal to ganger.\n\nHva er tatt vare på? Hva er nytt?", f: F.lyder([F.sangstykke("polka_saltdal", { takter: [1, 8], i: "fele", komp: false }), { ...F.sangstykke("polka_saltdal", { takter: [1, 8], i: "fele", komp: { i: "elgitar" } }), tr: folkT(2, 8) }], { navn: ["Lyd 1", "Lyd 2"] }) },
    { t: "**Folkemusikk** lever fra person til person. Man lærer på **gehør** og legger til noe eget. Derfor finnes samme **slått** i mange utgaver.\n\nTrykk på delene.", f: F.bilde("spelemann", { trykk: true }) },
    { t: "Sangen heter **kveding**: én stemme, uten instrumenter, ofte på dialekt. Et **stev** er én strofe på fire linjer. En **ballade** forteller en hel historie.", f: F.bilde("kveding", { trykk: true }) },
    { t: "Bygdedansene er eldst: **springar**, **pols**, **halling** og **gangar**. I noen bygder er de tre slagene i springaren **ulikt lange**.\n\nHør samme melodi med jevne og ujevne slag. Klapp på slagene.", f: F.lyder([{ ...spring8(SPRING8[0], [1, 1, 1]), gj: 2 }, { ...spring8(SPRING8[0], [1.24, 1, .76]), gj: 2 }], { navn: ["Jevne slag", "Ujevne slag"] }) },
    { t: "Slik er musikken **tatt vare på**: læremestre, samlere med noter, opptak i arkiv og **kappleik**. Den første kappleiken for fele var i 1888.\n\nI 1849 spilte Myllarguten konsert i Christiania. Da kom slåttene inn i konsertsalen." },
    { t: "Slik blir den **fornyet**: nye instrumenter, nye tekster, nye dansetrinn. «Ulveham» med Gåte bygger på en gammel kulokk og var på fjernsyn i 2024.\n\nTrekkspillet var også nytt en gang. Hør reinlenderen på to instrumenter.", f: F.lyder([F.sangstykke("reinlender", { takter: [1, 8], i: "fele", komp: false }), F.sangstykke("reinlender", { takter: [1, 8], i: "trekkspill" })], { navn: ["Fele", "Trekkspill"] }) },
    { t: "**Vanlig feil:** å tro at tradisjon er det motsatte av nytt. Tradisjon er det vi velger å ta med oss.\n\n**Trikset** når du drøfter: spør hva som må være likt for at det fortsatt er den samme slåtten." },
    { t: "Din tur: lær de fire første taktene av Rolandskvadet. Syng dem slik de er. Endre så **én** ting.\n\nEr det fortsatt den samme visa?", f: F.sang("rolandskvadet", { takter: [1, 4], komp: false }) }
  ],
  oppgave: blanding(["QPBTVK", "QPBTVKLRJ", "QQKBLRSJE", "QPKLRSJE", "QQPKSEBLR"], {
    Q: spm(fmQ), P: sanne(fmP, "Tenk på hvordan musikken har gått fra person til person."), K: (n, r) => fmK[r.av(["s", "v", "f"])](n, r), B: (n, r) => fmB[r.av(["p", "o", "h"])](n, r), R: fmR, E: fmE,
    T: (n, r) => fmD[r.av(["t", "g", "s", "m"])](n, r), V: (n, r) => fmV[r.av(["t", "g", "s"])](n, r),
    L: (n, r) => { const k = Object.keys(FORNY), v = r.av(k), [id, sl] = r.av(FOLK8), s = F.SANGER[id], foer = F.sangstykke(id, { takter: [1, 4], i: "fele", komp: false }); return { type: "valg", sp: `Her er begynnelsen på «${s.t}» i to utgaver. Hva er nytt i den andre?`, hor: [foer, FORNY[v][1](id, sl, s.bpm)], hornavn: ["Før", "Etter"], hortekst: FORNY[v][0], svar: v, feil: k.filter(x => x !== v), hint: "Sjekk én ting om gangen: Er klangen lik? Farten? Tonehøyden? Er det flere lag?", losning: `**${v}.** Melodien er den samme, og derfor kjenner vi den igjen.` }; },
    J: (n, r) => { const m = r.av(SPRING8), ujevn = r.av([[1.24, 1, .76], [.78, 1.24, .98]]), f = r.sjanse(.5), l = f ? [ujevn, [1, 1, 1]] : [[1, 1, 1], ujevn], s = r.sjanse(.6), T = x => x.map(y => tall(Math.round(y * 60 / 126 * 100) / 100)).join(", "); return { type: "valg", sp: s ? "I noen bygder er slagene i springaren **ulikt lange**. Hvilken lyd er slik?" : "I hvilken lyd er de tre slagene i takten **like lange**?", hor: l.map(x => ({ ...spring8(m, x), gj: 2 })), hornavn: LYD12, hortekst: l.map((x, i) => `${LYD12[i]}: Slagene i takten varer ${T(x)} sekunder.`).join(" "), valg: LYD12, svar: LYD12[(f ? 0 : 1) ^ (s ? 0 : 1)], hint: "Klapp på de dype tonene. Er det like langt mellom klappene?", losning: `Slagene varer ${T(ujevn)} sekunder i den ujevne. Slik asymmetrisk takt er vanlig blant annet i Telemark og Numedal. Mange andre steder er slagene jevne.` }; },
    S: (n, r) => { const v = r.hel(0, 2); if (v < 2) { const [nv, t] = STEM8[v], bl = nv === "oppstemt" ? "A – D – A – E" : "A – E – A – Ciss"; return { type: "klaviatur", sp: `Hardingfela har mange stemminger. **${stor1(nv)}** fele er ${bl}, fra dyp til lys. Spill de fire tonene.`, svar: t, fra: "A3", til: "E5", navn: n < 5, i: "fele", hint: "Begynn på den dypeste A-en, og gå oppover hver gang.", losning: `**${bl}.** Fela klinger litt lysere enn dette i virkeligheten. Understrengene stemmes slik at de klinger med.` }; } const m = r.av([["2/4", "x:.75 x:.25 x:.5 x:.5 | x:.75 x:.25 x", "polka"], ["2/4", "x:.5 x:.25 x:.25 x:.75 x:.25 | x:.5 x:.25 x:.25 x", "halling"], ["3/4", "x x:.75 x:.25 x:.75 x:.25 | x x:.75 x:.25 x", "pols"], ["3/4", "x:.75 x:.25 x x | x:.75 x:.25 x:2", "masurka"]]); return { type: "taktslag", sp: `Slå denne rytmen til en **${m[2]}**. Kjenn hvor eneren er.`, svar: m[1], takt: m[0], bpm: r.av([66, 72, 76]), hint: "Tell taktslagene høyt mens du slår.", losning: `Rytmen er vanlig i ${m[2]}. Danserne kjenner eneren i føttene, og derfor tramper spelemannen.` }; }
  })
});

/* ---------- Samisk musikk: joik før og nå ---------- */
const saQ = lesQ(`
12 # Hva mener man når man sier at man **joiker noen**? # Joiken er personen selv # Man synger høyt for noen|Man lager vitser om noen|Man synger sammen med noen # Derfor sier man ikke «joike om». Å få en joik er en stor gave. # Hvilket lite ord bruker vi ikke?
12 # Hva heter joik på **nordsamisk**? # Luohti # Vuolle ~ Det er lulesamisk.|Vuelie ~ Det er sørsamisk.|Goavddis ~ Det er den samiske trommen. # Det finnes flere samiske språk, og joiken har sitt navn på hvert av dem. # Vuelie er sørsamisk, og vuolle er lulesamisk.
12 # Hvem hører en **personjoik** til? # Den som blir joiket # Den som roper høyest|Den som eier fjellet|Den som tok opp joiken # Det er den samiske tradisjonen. Dyrejoiker og stedsjoiker er felleseie. # Joiken er nesten som et navn. Hvem eier navnet ditt?
12 # Hvordan er en joik ofte bygd? # En kort melodi som går i ring # Et langt orkesterverk i fire deler|Åtte vers og et refreng|En kanon for to kor # Den kan ha få ord eller bare stavelser. Man kan begynne og slutte hvor som helst. # Har den en tydelig slutt?
123 # Hvem var **Nils-Aslak Valkeapää** (Áillohaš)? # En pioner i ny samisk musikk # En prest som samlet inn trommer|Den første som skrev opp en slått|En dirigent fra Wien # Plata «Joikuja» kom i 1968. Han joiket ved åpningen av OL på Lillehammer i 1994. # Hva var nytt i 1968?
123 # Hva heter plata **Mari Boine** slo gjennom med i 1989? # «Gula Gula» # «Joikuja» ~ Den er med Valkeapää.|«Vuelie» ~ Den er av Frode Fjellheim.|«Sámiid ædnan» ~ Den er fra 1980. # Hun blander joik, rock og jazz, og flere tekster handler om undertrykking. # Tittelen er et ord som gjentas.
234 # Hva er riktig å skrive om **forbudene** mot joik? # Joik ble mange steder forbudt i kirke og skole # En lov forbød joik i hele Norge|Joik ble aldri møtt med motstand|Joik ble forbudt fordi den var ny # Det sier Sannhets- og forsoningskommisjonen i rapporten fra 2023. En lov for hele landet er ikke funnet. # Hva kan vi vise med kilder?
234 # Hvorfor ble joiken nesten borte langs kysten i nord, men ikke i det indre av Finnmark? # Fornorskingen rammet hardest langs kysten # Det var for kaldt til å joike|Folk på kysten kunne ikke lytte|Kysten hadde aldri hatt joik # Joiken levde best der det fortsatt var trygt å bruke samisk språk hjemme. # Hva gjør folk når barna blir straffet for språket sitt?
234 # Hvorfor er de gamle **joikopptakene** i arkiv så viktige nå? # Unge kan ta tilbake joiker som var blitt borte # Da kan alle bruke dem uten å spørre|Fordi de er de eneste ekte joikene|Fordi nye joiker er forbudt # Marja Mortensson har brukt arkivopptak for å ta sørsamisk joik tilbake. # Hva kan du lære av et opptak når ingen husker melodien?
234 # Hvorfor sier vi **samisk tromme** og ikke «runebomme»? # Tegnene på trommen er ikke runer # Trommen er fra vikingtiden|Den er laget av en bom|Ordet er for langt # Samiske institusjoner bruker samisk tromme eller de samiske ordene, som goavddis på nordsamisk. # Hva slags tegn er malt på skinnet?
234 # I 2022 fikk De Samiske Samlinger i Karasjok **eie** Anders Paulsens tromme. Hvorfor betød det mye? # Den ble tatt fra ham i 1691 # Den er den eneste trommen i verden|Den kan brukes på konsert igjen|Den er den dyreste trommen # Trommen hadde vært i Karasjok som lån siden 1979. Å låne sitt eget er noe annet enn å eie det. # Hva er forskjellen på å låne og å eie?
345 # En produsent vil **sample** en gammel personjoik i en danselåt. Hva bør skje først? # Spørre familien til den som blir joiket # Sette opp farten så ingen kjenner den|Bruke bare fem sekunder|Skrive «inspirert av» på plata # Loven og den samiske tradisjonen passer ikke helt sammen. Da holder det ikke å spørre bare om hva loven sier. # Hvem hører joiken til?
345 # «Vuelie» av Frode Fjellheim åpner filmen **«Frost»** fra 2013. Hva kan være både bra og vanskelig med det? # Mange hører den, få vet hvor den er fra # Musikken blir borte av å bli hørt|Filmen er forbudt i Sápmi|Ingen vet hvem som har laget den # Vuelie er det sørsamiske ordet for joik. Fjellheim er sørsamisk, og han laget stykket selv. # Hva vet publikum etter å ha sett filmen?
345 # Noen spør om joik med rock er «ekte» joik. Hva er et godt svar? # Joik er levende og kan fornyes # Bare opptak fra 1905 er ekte|Joik må alltid ha trommer|Det avgjøres av plateselskapet # En tradisjon som bare finnes på museum, lever ikke. # Hvem har rett til å avgjøre det?
45 # I 1980 ble **«Sámiid ædnan»** Norges bidrag i Eurovision, midt under striden om Alta-elva. Hvorfor var det viktig? # Joiken fikk et stort publikum # Sangen vant og stoppet utbyggingen|Det var første gang noen joiket|Eurovision hadde bestemt temaet # Sverre Kjelsberg sang, og Mattis Hætta joiket. Musikk kan gjøre en sak synlig uten å avgjøre den. # Hva skjedde i Finnmark på samme tid?
45 # **TONO** åpnet i 2022 for at en personjoik kan registreres på den som er joiket. Hva viser det? # Regler kan tilpasses en tradisjon # Joik kan ikke lenger brukes av noen|Alle joiker er nå eid av TONO|Lovene har alltid passet til joik # Etter åndsverkloven er det den som lager noe, som er opphaver. I samisk tradisjon hører personjoiken til den som er joiket. # Hvem regnes som eier etter loven, og hvem etter tradisjonen?`, "Tenk på hvem joiken hører til, og hvem som forteller.");
const saP = lesP(`
12 # Joik er i bruk i dag. # Joik finnes bare på museum.
12 # Man kan joike en person, et dyr eller et sted. # Man kan bare joike reinsdyr.
12 # Det finnes flere samiske språk. # Alle samer snakker det samme språket.
123 # En personjoik hører til den som blir joiket. # En personjoik hører til den som tar den opp.
123 # Sámi soga lávlla er samenes nasjonalsang. # Sámi soga lávlla er en gammel tromme.
234 # Joik ble forbudt på mange skoler i fornorskingstiden. # Joik var et eget skolefag i fornorskingstiden.
234 # De eldste lydopptakene av joik er fra 1905. # De eldste lydopptakene av joik er fra vikingtiden.
234 # De fleste av de gamle trommene som er igjen, er på museer. # Alle de gamle trommene er i privat eie i Norge.
345 # Sametingsrådet har sagt at spørsmål om hvem som eier joik, er uavklart. # Det er enkelt og avgjort hvem som eier alle joiker.
345 # Samiske artister lager rock, pop, jazz og rap. # Samiske artister lager bare gammel musikk.
45 # UNESCO tok Karl Tiréns joikopptak inn på lista over viktige arkiver i 2025. # UNESCO har samlet inn alle joikene selv.`);
const saK = kurvene(["Tar vare på", "Gir ny form", "Skader"], `
0 # Gamle opptak legges ut så familier kan finne joikene sine # Opptakene blir brukt igjen.
0 # En bestemor lærer barnebarnet en joik på gehør # Slik har joik alltid gått videre.
0 # Joikekurs på samisk i bygda # Både språk og musikk lever videre.
0 # Trommen fra 1600-tallet får samiske eiere igjen # Den er tilbake der den hører hjemme.
1 # Et band blander joik med rock og synth # Slik har det vært gjort siden 1960-tallet.
1 # En rapper skriver tekster på nordsamisk # Språket får en ny scene.
1 # En komponist skriver for joiker og orkester # To tradisjoner møtes.
1 # Unge joiker i en konkurranse på Sámi Grand Prix # Festivalen har vært del av påska i Kautokeino siden 1990, med én del for joik og én for sang.
2 # Misjonærer brente trommer # Det skjedde på 1600- og 1700-tallet.
2 # Læreren forbød joik på skolen # Det skjedde mange steder i fornorskingstiden.
2 # Prester kalte joik for synd # Slik ble mange redde for å joike.
2 # Noen sampler en personjoik uten å spørre # Joiken hører til den som blir joiket.`, { sp: "Hva gjør dette med den samiske musikken?", en: t => `«${t}.»\n\nHva gjør dette med den samiske musikken?`, alle: k => ({ T: "Hva handler om å **ta vare på** samisk musikk?", S: "Hva **skader** den samiske musikken?", G: "Hva handler om å **gi en ny form**?" })[k[0]], hint: "Er det noe som reddes, noe som blir nytt, eller noe som blir borte?" });
const saB = begreper(`
luohti # joik på nordsamisk
vuelie # joik på sørsamisk
vuolle # joik på lulesamisk
juoigat # å joike, på nordsamisk # 2345
goavddis # samisk tromme, på nordsamisk
noaide # kyndig person i den gamle samiske religionen
gákti # samisk kofte
Sápmi # området der samene bor
fornorsking # politikk som ville gjøre samer norske # 2345
personjoik # joiken til et menneske
Riddu Riđđu # urfolksfestival i Kåfjord hver sommer # 2345
Beaivváš # samisk nasjonalteater i Kautokeino # 345
Sámi Grand Prix # konkurranse i Kautokeino hver påske # 345`);
const saD = delene("samisk_konsert", `
kofte # kofta # viser hvor man hører til
gitar # elgitaren # har strenger og er koblet til en forsterker
tangent # synthesizeren # kan legge lange toner under joiken
tromme # trommesettet # et vanlig sett, ikke en samisk tromme`, { om: "konserten", jobb: "Hva er dette?" });
const saR = rekkene(`
234 # Sett hendelsene i rekkefølge. # Anders Paulsens tromme blir tatt|De første lydopptakene av joik|Valkeapää gir ut «Joikuja»|Mari Boine gir ut «Gula Gula»|Samene får eie trommen igjen # Trommen er med både først og sist. # Trommen ble tatt i 1691. Opptakene er fra 1905, «Joikuja» fra 1968 og «Gula Gula» fra 1989. I 2022 fikk De Samiske Samlinger eie trommen.
345 # Sett fem øyeblikk i nyere samisk musikk i rekkefølge. # «Joikuja» kommer ut|«Sámiid ædnan» i Eurovision|Riddu Riđđu starter|Valkeapää joiker ved OL|KEiiNO i Eurovision # To av dem er Eurovision, med nesten førti år imellom. # Årstallene er 1968, 1980, 1991, 1994 og 2019.
123 # Du skal lage et foredrag om en samisk artist. Hva er en god rekkefølge? # Finn ut hvem artisten er og hvor hun eller han kommer fra|Lytt til to låter|Finn ut hva artisten selv sier om musikken|Skriv med dine egne ord|Si hvor du har opplysningene fra # Begynn med å bli kjent, og slutt med kildene.`);
const saE = egen(`
3 # Finn en samisk artist, og lytt til én låt. Skriv hvem det er, hvor artisten kommer fra, og hva du hører av instrumenter og stemme. # Navnet er skrevet riktig.|Jeg har skrevet hva jeg hører, med minst to fagord.|Jeg har skrevet hvor jeg fant opplysningene. # Jeg hørte på Marja Mortensson, som er sørsamisk. Stemmen er i sentrum og går i ring, mens instrumentene rundt endrer seg. Teksturen er tynn i starten og blir tettere. Dynamikken går opp mot midten. Jeg fant opplysningene på nettsiden til artisten. # 35 # Søk på navnene i dette kapitlet.
4 # Klassen vil bruke et gammelt joikopptak i en film dere lager. Skriv hva dere må finne ut, og hvem dere bør spørre. # Jeg har skrevet hvem joiken kan høre til.|Jeg har minst to spørsmål vi må finne svar på.|Jeg har skrevet hva vi gjør hvis svaret er nei. # Først må vi finne ut om det er en personjoik, og hvem den gjelder. Så må vi spørre familien og arkivet som har opptaket. Vi bør fortelle hva filmen handler om. Får vi nei, lager vi heller vår egen musikk og kaller den det den er. # 45 # Loven er én ting. Hva sier tradisjonen?
5 # **Drøft:** Hva kan være likt og ulikt når norsk folkemusikk og joik blir fornyet? # Jeg har med minst én likhet.|Jeg har med minst én forskjell, og forklart den.|Jeg har brukt et eksempel fra hver. # Likt er at unge lærer av gamle opptak og blander inn nye instrumenter, som Gåte og Mari Boine. Ulikt er at joik ble møtt med forbud mange steder. Da blir det å joike på scenen også en måte å ta noe tilbake på. En personjoik har dessuten en eier på en annen måte enn en slått. # 50 # Hva skjedde med joiken på skolen? Hva skjedde med slåttene?`);
const KOMP8 = { "en håndtromme": ["Etter kommer det dempede slag på hvert taktslag.", b => ({ ...b, tr: { congalav: rad("x...x...x...x...", 4) } })], "en bass": ["Etter kommer det dype toner, én på hver ener og treer.", b => ({ ...b, spor: [...b.spor, { n: b.g.map(x => `${x}:2 ${x}:2`).join(" "), i: "elbass", s: 1 }] })], "en elgitar": ["Etter kommer det knipsede toner som bryter opp akkorden, to på hvert slag.", b => ({ ...b, spor: [...b.spor, { n: b.a.map(l => rad(`${l[0]}:.5 ${l[1]}:.5 ${l[2]}:.5 ${l[1]}:.5 `, 2).trim()).join(" "), i: "elgitar", s: .8 }] })], "et kor": ["Etter kommer det mange stemmer som synger lange toner uten ord.", b => ({ ...b, spor: [...b.spor, { n: b.a.map(l => l.map(opp1).slice(0, 2).join("+") + ":4").join(" "), i: "kor", s: .8 }] })] };
aattende({
  id: "mu8-samisk", navn: "Joik og samisk musikk før og nå", ikon: "🔥", kap: "Tradisjon og historie", om: "Hvem hører joiken til, hvordan ble den møtt, og hvem gir den nytt liv?",
  forklar: () => [
    { t: "**Joik** er en av de eldste musikkformene i Europa som er i bruk. Den har egne navn: **luohti** på nordsamisk, **vuolle** på lulesamisk og **vuelie** på sørsamisk.\n\nTrykk på bildet.", f: F.bilde("lavvo_joik", { trykk: true }) },
    { t: "Man joiker ikke *om* noen. **Man joiker noen.** Joiken er personen, dyret eller stedet i lyd. En **personjoik** hører til den som blir joiket, ikke den som laget den." },
    { t: "En joik er ofte kort og går **i ring**. **Lydene her er ikke joik**, bare to små melodier vi har laget for å vise forskjellen på en slutt og en ring.", f: F.lyder([{ n: mel("1 3 5 3 | 4 2 1:2", "D"), i: "cello", bpm: 92 }, { n: mel("1 2:.5 3:.5 5 3 | 2 3:.5 2:.5 1 -1", "D"), i: "cello", bpm: 92, gj: 3 }], { navn: ["Har en slutt", "Går i ring"] }) },
    { t: "På 1600- og 1700-tallet ble joik og **samisk tromme** kalt synd. Mange trommer ble tatt og brent. I fornorskingstiden ble joik mange steder forbudt i kirke og skole.\n\nLikevel levde joiken videre, særlig i det indre av Finnmark." },
    { t: "Så kom den tilbake på scenen. **Nils-Aslak Valkeapää** joiket med nye instrumenter i 1968. **Mari Boine** ga ut «Gula Gula» i 1989. I dag blander artister joik med rock, jazz og rap.", f: F.bilde("samisk_konsert", { trykk: true }) },
    { t: "Arkivene hjelper. De eldste opptakene er fra 1905, og unge artister finner igjen joiker som var borte.\n\nMen hvem skal bestemme? **Spør alltid** før en joik brukes i noe nytt." },
    { t: "**Vanlig feil:** å snakke om joik bare i fortid, eller å herme for moro. **Trikset** er å lytte til samiske utøvere og høre hva de selv sier.\n\nHer er bare *kompet* fra en tenkt konsert. Det er ikke joik. Skru lagene av og på.", f: F.mikser({ bpm: 84, spor: [{ navn: "Trommer", tr: { congalav: "x.....x.x.......", tamburin: "....x.......x..." } }, { navn: "Bass", n: "D2:2 D2 A2", i: "elbass" }, { navn: "Synth", n: "D3+A3:4", i: "svev" }, { navn: "Gitar", n: "D4:.5 A4:.5 E4:.5 A4:.5 D4:.5 A4:.5 E4:.5 A4:.5", i: "elgitar" }], paa: ["Synth"] }) },
    { t: "Din tur: finn en samisk artist, og hør én låt to ganger. Første gang: bare lytt. Andre gang: Hva er gammelt, og hva er nytt?\n\nFinn også ut hvilket samisk språk artisten synger på." }
  ],
  oppgave: blanding(["QPBK", "QPBKTR", "QQKBRLET", "QPKRLE", "QQPREB"], {
    Q: spm(saQ), P: sanne(saP, "Tenk på hva du vet sikkert."), K: (n, r) => saK[r.av(["s", "v", "f"])](n, r), B: (n, r) => saB[r.av(["p", "o", "h"])](n, r), R: saR, E: saE, T: (n, r) => saD[r.av(["t", "g", "s"])](n, r),
    L: (n, r) => { const k = Object.keys(KOMP8), v = r.av(k), l = r.av([["Dm", "Am"], ["Am", "G"], ["Em", "G"], ["Dm", "F"], ["Am", "F"]]), ak = [l[0], l[1], l[0], l[1]], b = { bpm: r.av([80, 88, 96]), spor: [{ n: ak.map(x => akk(MIDT[x], 4)).join(" "), i: "svev", s: .8 }], g: ak.map(x => BASS[x]), a: ak.map(x => MIDT[x]) }, ren = ({ g, a, ...x }) => x; return { type: "valg", sp: "Dette er **ikke joik**, bare kompet til en tenkt konsert. Hva kommer med i den andre utgaven?", hor: [ren(b), ren(KOMP8[v][1](b))], hornavn: ["Før", "Etter"], hortekst: KOMP8[v][0], svar: stor1(v), feil: k.filter(x => x !== v).map(stor1), hint: "Er det nye laget slag, dype toner, knipsing eller stemmer?", losning: `**${stor1(v)}** er lagt til. Mange samiske artister bygger et slikt lydbilde rundt joiken. Finn et ekte eksempel, og lytt etter lagene.` }; }
  })
});
}
