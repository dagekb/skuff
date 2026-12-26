{
/* ---------- Hjelpere (de samme står i alle musikk-5-filene) ----------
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
const femte = o => ferdighet({ fag: "musikk", trinn: 5, ...o });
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
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?", ikke = "" } = {}) => {   // ikke: deler som er for små eller ligger under en annen, så de ikke kan treffes med fingeren
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), tr = n => av(n).filter(x => !ikke.split(" ").includes(x.k)), blant = L.map(x => x.k), svar = x => ({ t: `**${stor1(x.navn)}:** ${pkt(x.f)}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(tr(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(x.f)}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(tr(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(stor1(x.f))}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `**${stor1(x.navn)}:** ${pkt(x.f)}` }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(x.f)}`).join("\n") }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp: /rekkefølge|^Sett /.test(sp) ? sp : sp + " Sett i rekkefølge.", svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge:\n${D(l).map((x, i) => `${i + 1}. ${pkt(x)}`).join("\n")}` }; }; };
// Lytteoppgaver fra en liste. LYD har stykkene. Flere stykker blir knappene A, B, C, og svarene er da bokstaver når feltet med feil svar er tomt
const LYD = {}, lyden = k => { const [navn, ...a] = k.split(":"); if (!LYD[navn]) throw new Error("Ukjent lyd: " + k); return typeof LYD[navn] === "function" ? LYD[navn](...a) : LYD[navn]; };
const lytt = (tekst, hint = "Hør flere ganger. Lytt etter én ting om gangen.") => { const L = R(tekst); return (n, r) => { const [, sp, s, svar, feil, ht, los] = r.av(L.filter(x => x[0].includes(n))), k = D(s), bok = "ABCD".slice(0, k.length).split(""); return { type: "valg", sp, hor: k.length > 1 ? k.map(lyden) : lyden(k[0]), hortekst: ht, ...(feil ? { svar, feil: r.trekk(D(feil), 3) } : { valg: bok, svar }), hint, losning: los }; }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
/* ---------- Musikkhjelpere ---------- */
const nn = t => F.mus.norsk(t), okt = t => +/(-?\d)$/.exec(t)[1];
const T5 = t => (okt(t) > 4 ? "høy " : okt(t) < 4 ? "lav " : "") + nn(t);                                    // «høy C» som elevene sier det
const toner = s => (Array.isArray(s) ? s : s.split(/\s+/)).filter(x => /^[A-H][#b]?\d/.test(x)).map(x => x.split(/[:'>~^]/)[0].split("+").map(T5).join(" og ")).join(", ");
const akk = (l, d = 1) => l.join("+") + ":" + d;
const TREKL = { C: ["C4", "E4", "G4"], Dm: ["D4", "F4", "A4"], Em: ["E4", "G4", "H4"], F: ["F4", "A4", "C5"], G: ["G4", "H4", "D5"], Am: ["A4", "C5", "E5"], D: ["D4", "F#4", "A4"], A: ["A4", "C#5", "E5"], E: ["E4", "G#4", "H4"], Gm: ["G4", "Bb4", "D5"], Cm: ["C4", "Eb4", "G4"], Fm: ["F4", "Ab4", "C5"], Hm: ["H4", "D5", "F#5"], Bb: ["Bb4", "D5", "F5"] };
const LAV = { C: "C3", Dm: "D3", Em: "E3", F: "F3", G: "G2", Am: "A2", D: "D3", A: "A2", E: "E3", Gm: "G2", C7: "C3", F7: "F3", G7: "G2" };
const bred = f => `<div class="ftabb" style="width:100%">${f}</div>`;   // valg med noter får hele bredden på mobilen
const LYD12 = ["Lyd 1", "Lyd 2"], LYD123 = [...LYD12, "Lyd 3"];   // navn på lydvalg, for «A» og «B» kunne vært tonenavn
/* ---------- Egne instrumenter og hverdagslyder ---------- */
const stemK = (bpm, spor, tr, ekstra) => ({ bpm, spor, ...(tr ? { tr } : {}), ...ekstra });
// [hva som skjer, lyden, hva den lyseste har, hva den mørkeste har, hvorfor, tallene til rekka: enhet, liten er lys?]
const TING5 = [
  ["To like flasker blir blåst i. De har ulikt mye vann.", "panfloyte", "Flaska med mest vann", "Flaska med minst vann", "I flaska er det **lufta** som svinger. Mye vann gir lite luft, og da blir tonen lys."],
  ["To like glass blir slått på med en skje. De har ulikt mye vann.", "klokkespill", "Glasset med minst vann", "Glasset med mest vann", "Her er det **glasset** som svinger. Vannet gjør glasset tregere, og da blir tonen mørk."],
  ["To like strikker er spent over en eske og blir knipset på.", "knips", "Den strammeste strikken", "Den slakkeste strikken", "En stram strikk svinger raskt, og raske svingninger gir en lys tone."],
  ["To trestaver av samme slag blir slått på med en kølle.", "xylofon", "Den korteste staven", "Den lengste staven", "En kort stav svinger raskere enn en lang."],
  ["To rør av samme slag blir blåst i.", "floyte", "Det korteste røret", "Det lengste røret", "Et kort rør har lite luft inni, og den svinger raskt."],
  ["To strenger er like lange og strammet likt, men den ene er tykkest.", "gitar", "Den tynneste strengen", "Den tykkeste strengen", "En tykk streng er tung og svinger langsomt."]];
const lit = s => s[0].toLowerCase() + s.slice(1);
const VANN = [["Flaske", "cm vann", 1, "Mye vann gir lite luft og lys tone.", "Du blåser over like flasker."], ["Glass", "cm vann", 0, "Mye vann gjør glasset tregt og tonen mørk.", "Du slår på like glass med en skje."], ["Rør på", "cm", 0, "Lange rør gir mørke toner.", "Du blåser i rør av samme slag."], ["Trestav på", "cm", 0, "Lange staver gir mørke toner.", "Du slår på staver av samme slag."]];
// Grafiske partiturer: tegnene, lyden og ordene
const GTEGN = {
  opp: ["C4:.5 E4:.5 G4:.5 C5:.5", "en strek som stiger", "toner som klatrer opp", x => `<path d="M${x + 8} 78L${x + 82} 18" class="gs"/>`],
  ned: ["C5:.5 G4:.5 E4:.5 C4:.5", "en strek som synker", "toner som går ned", x => `<path d="M${x + 8} 18L${x + 82} 78" class="gs"/>`],
  prikk: ["G4:.25 r:.25 G4:.25 r:.25 G4:.25 r:.25 G4:.25 r:.25", "fire prikker på rad", "fire korte prikketoner i samme høyde", x => [14, 34, 54, 74].map(d => `<circle cx="${x + d}" cy="40" r="6" fill="currentColor"/>`).join("")],
  lang: ["G4:2", "en vannrett strek", "én tone som ligger stille", x => `<path d="M${x + 8} 40H${x + 82}" class="gs"/>`],
  hopp: ["C4:.5 C5:.5 C4:.5 C5:.5", "en sikksakk-strek", "store hopp opp og ned", x => `<path d="M${x + 6} 78L${x + 27} 18L${x + 48} 78L${x + 69} 18L${x + 84} 60" class="gs"/>`],
  stille: ["r:2", "et tomt felt", "stillhet", () => ""]
};
const partitur = l => `<svg viewBox="0 0 ${l.length * 90 + 4} 96" role="img" aria-label="Grafisk partitur: ${l.map(k => GTEGN[k][1]).join(", så ")}" style="width:100%;max-width:${l.length * 100}px"><style>.gs{fill:none;stroke:var(--bla);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}</style><g transform="translate(2 0)" color="var(--rod)">${l.map((k, i) => `<rect x="${i * 90}" y="4" width="90" height="88" fill="var(--kort)" stroke="var(--svak)" stroke-width="1.5"/>${GTEGN[k][3](i * 90)}`).join("")}</g></svg>`;
const partOrd = l => stor1(l.map(k => GTEGN[k][2]).join(", så ")) + ".", partLyd = (l, i = "fiolin") => ({ bpm: 100, i, n: l.map(k => GTEGN[k][0]).join(" ") });
const partTrekk = (r, n) => { let l; do { l = Array.from({ length: n < 3 ? 2 : n < 5 ? 3 : 4 }, (_, i) => r.av(i ? Object.keys(GTEGN) : Object.keys(GTEGN).filter(k => k !== "stille"))); } while (l.some((k, i) => i && k === l[i - 1]) || l[l.length - 1] === "stille"); return l; };
const partFeil = (r, l, a) => { const ut = [], sett = new Set([l.join()]); while (ut.length < a) { const m = l.slice(), i = r.hel(0, l.length - 1); m[i] = r.av(Object.keys(GTEGN).filter(k => k !== "stille")); if (r.sjanse(.4)) m.reverse(); if (m.some((k, j) => j && k === m[j - 1]) || m[0] === "stille" || m[m.length - 1] === "stille" || sett.has(m.join())) continue; sett.add(m.join()); ut.push(m); } return ut; };
const LAGL = [["tamlav", "en stor bøtte", "x.......x.......", "Bøtta: dype slag"], ["claves", "to pinner", "....x.......x...", "Pinnene: korte, tørre slag"], ["maracas", "en boks med ris", "x.x.x.x.x.x.x.x.", "Risboksen: jevn rasling"], ["triangel", "en skje mot et glass", "..............x.", "Glasset: ett lyst pling i hver runde"], ["treblokklav", "en tom melkekartong", "......x...x.....", "Kartongen: hule klapp mellom de andre"]];
const lydSkr = kurvene(["Slå", "Riste", "Gni eller stryke", "Blåse", "Knipse"], `
0 # banke på en omvendt bøtte # Bunnen av bøtta svinger når du slår.
0 # slå to skjeer mot hverandre # Metallet svinger og klirrer.
0 # tromme på bordkanten med fingrene # Bordet svinger litt for hvert slag. # 123
0 # slå på en gryte med en tresleiv # En gryte kan klinge nesten som en klokke. # 345
1 # riste en boks med ris # Risen treffer veggene i boksen.
1 # riste et nøkleknippe # Nøklene slår mot hverandre.
1 # riste en flaske med tørre makaroni # Makaronien treffer flaska.
2 # dra en pinne langs en rillet flaske # Rillene gir mange små støt. # 345
2 # gni to sandpapirbiter mot hverandre # Papiret henger seg fast og slipper hele tiden.
2 # dra en bue over en streng # Buen drar i strengen og slipper den, om og om igjen.
2 # gni en våt finger rundt kanten på et vinglass # Fingeren får glasset til å svinge. # 345
3 # blåse over en flaskeåpning # Lufta inni flaska svinger.
3 # blåse i et sugerør som er klippet spisst # Tuppen vibrerer som rørbladet på en obo. # 345
3 # blåse i en hageslange med trakt # Leppene vibrerer, som på en trompet.
4 # dra i en strikk over en eske og slippe # Strikken svinger, og esken gjør lyden sterkere.
4 # klimpre på en linjal på bordkanten # Den løse delen av linjalen svinger.
4 # klimpre på fiskesnøre spent på ei fjøl # Fiskesnøret er en streng. # 345`, { sp: "Hvordan lages lyden?", en: t => `Hvordan lages lyden når du skal **${t}**?`, alle: k => `Velg alt der lyden lages ved å **${k.toLowerCase()}**.`, hint: "Se for deg hva hendene eller munnen gjør." });
const lydQ = lesQ(`
12 # Hva må til for at det skal bli lyd? # Noe må svinge # Noe må være av metall|Noe må være helt nytt|Noe må ha en ledning # Når noe svinger, dytter det på lufta, og bølgene når øret ditt. # Kjenn på halsen mens du sier «mmm».
12 # Hva kan brukes som instrument? # Alt som kan lage lyd # Bare ting som er kjøpt i musikkbutikk|Bare ting med strenger på|Bare ting som er laget av tre # En bøtte, et nøkleknippe og et glass kan alle være med i et stykke. # Se deg rundt i rommet.
12 # Hvilken ting passer best til en dyp trommelyd? # En stor, tom bøtte # Et lite eggeglass|En teskje av metall|En binders på pulten # Store flater svinger langsomt og gir mørk lyd. # Stort eller lite?
12 # Hva skjer hvis du holder på glasset mens du slår på det? # Lyden blir kort og dempet # Tonen blir mye sterkere|Glasset begynner å synge|Ingenting forandrer seg # Hånda stopper svingningene. Hold derfor lett, eller la glasset stå. # Hva gjør hånda med svingningene?
123 # Hva er en **resonanskasse**? # En hul kasse som gjør lyden sterkere # En boks for å oppbevare noter|En eske der lyden blir borte|En maskin som tar opp lyd # Esken under strikken svinger med og flytter mer luft. En gitarkropp gjør det samme. # Gitaren har en stor en.
123 # Hva er et **grafisk partitur**? # Musikk skrevet med streker og figurer # En liste over kjente komponister|Et bilde av et orkester på en scene|Noter som bare finnes på data # Du bestemmer selv hva tegnene betyr. Skriv det ned, så andre kan spille det. # Grafisk har med tegning å gjøre.
123 # Du vil at strikkgitaren skal spille **lysere**. Hva kan du gjøre? # Stramme strikken # Løsne strikken|Bytte til en tykkere strikk|Male esken i en lys farge # Stram, kort og tynn gir lys tone. Slakk, lang og tykk gir mørk. # Hva skjer når du drar i en strikk?
123 # Du blåser over en flaske og heller i mer vann. Hva skjer? # Tonen blir lysere # Tonen blir mørkere ~ Slik er det når du slår på et glass. Når du blåser, er det lufta som svinger.|Tonen blir borte for godt|Tonen er akkurat den samme # Mindre luft svinger raskere. # Er det mer eller mindre luft i flaska nå?
234 # Hvorfor blir et glass mørkere, men en flaske lysere, når du fyller på vann? # I glasset svinger glasset, i flaska svinger lufta # Glasset er alltid større enn flaska|Vannet er varmere i flaska enn i glasset|Flaska er laget av et annet slags glass # Finn ut **hva** som svinger, så kan du gjette hva som skjer med tonen. # Slår du, eller blåser du?
234 # Hva er et **ostinat**? # Et lite mønster som gjentas mange ganger # En sterk lyd helt på slutten av stykket|Et instrument laget av en ost og en bøtte|En pause der alle er stille # Et fast mønster av hverdagslyder er en god grunnmur i et stykke. # Det kan ligge under hele stykket.
234 # Dere har fire lyder og skal lage et stykke. Hva gjør det mest spennende å høre på? # At lydene kommer og går, og at noe forandrer seg # At alle lydene spilles så sterkt som mulig hele tiden|At ingen vet når de skal begynne eller slutte|At det samme skjer hele veien uten noen forandring # Kontraster gir liv: sterkt og svakt, tett og tynt, lyd og stillhet. # Tenk på hva som skjer når noe plutselig blir stille.
234 # Hva er lurt når dere skal **presentere** stykket? # Å avtale start, tegn og slutt på forhånd # Å bytte instrumenter midt i uten å si det|Å la være å øve, så det blir spontant|Å forklare alt mens de andre spiller # Da kan alle følge med på hverandre, og publikum skjønner når det er slutt. # Hva kan gå galt når mange spiller sammen?
345 # John Cage laget et stykke der musikerne ikke spiller en eneste tone. Hva hører publikum da? # Lydene i rommet # En skjult innspilling|Ingenting, for det er helt lydtett|Notene som blir lest opp # Stykket heter «4′33″» og er fra 1952. Cage ville at vi skulle oppdage at stillhet er full av lyd. # Sitt helt stille i ti sekunder. Hva hører du?
345 # Når er hverdagslyd musikk? # Når noen setter lydene sammen og vi lytter til det som musikk # Bare når lydene kommer fra ekte instrumenter|Bare når alle som hører på, liker lyden|Aldri, for musikk må ha en melodi # Folk er uenige om grensen, og det er lov. Mange komponister har brukt tog, regn og maskiner. # Er det tingen eller måten vi bruker den på som teller?
345 # Stykket deres høres rotete ut. Hva er et godt første grep? # Ta bort noen lyder, så hver lyd får plass # Legge til flere lyder, så ingen merker det|Spille alt raskere, så det fort blir ferdig|Skylde på den som spiller sterkest # Når færre spiller samtidig, hører vi hver lyd bedre. # Er det for lite eller for mye?
345 # Bøttetromma skal klinge lenge. Hva er lurt? # La den stå på to små svampbiter # Fylle den med våte håndklær|Holde begge armene rundt den|Fylle den med sand til kanten # Bøtta må få svinge fritt. Det som ligger tett inntil, demper. # Hva stopper svingninger?
45 # Dere vil lage lyden av et uvær uten opptak. Hvilken plan er best? # Fingertromming som vokser til bøtteslag, og så stilner # Alle slår på glass i samme rytme fra start til slutt|Én person sier «nå regner det» med vanlig stemme|Alle spiller den sterkeste lyden sin med en gang # Først svakt og spredt, så tett og sterkt, og så svakt igjen: da hører vi at uværet kommer og går. # Hvordan forandrer et uvær seg?
45 # Hvorfor er det nyttig å skrive ned eller ta opp idéene mens dere prøver? # Fordi dere kan gjenta det som ble bra # Fordi alt må være likt som i ei notebok|Fordi stykket blir lengre av det|Fordi ingen da trenger å øve # Mange gode idéer dukker opp ved et uhell. Da er det fint å kunne finne dem igjen. # Har du glemt noe bra noen gang?`, "Tenk på hva som svinger.");
const lydR = rekkene(`
123 # Du skal lage en **rasleboks**. Hva er riktig rekkefølge? # Vask og tørk en tom boks|Hell litt ris oppi|Hold på lokket og prøv lyden|Juster hvor mye ris det er|Teip lokket godt fast # Når er det for sent å bytte ut risen? # Tom og tørr boks, ris, prøve, justere. Teipen kommer sist, når lyden er som du vil.
234 # Du skal lage en **strikkgitar**. Hva er riktig rekkefølge? # Finn en eske med hull i lokket|Spenn strikker over hullet|Sett en blyant under strikkene|Knips og lytt|Stram strikkene til tonene blir som du vil # Esken må være klar før strikkene. # Blyanten løfter strikkene fra esken, som stolen på en gitar.
234 # Gruppa skal lage et stykke av hverdagslyder. Hva kommer først? # Samle lyder i rommet|Velg de lydene dere liker best|Sett lydene i rekkefølge|Øv på hele stykket|Framfør for de andre # Dere må finne lyder før dere kan velge. # Samle, velge, sette sammen, øve og framføre.
345 # Dere skal lage et **grafisk partitur**. Hva er riktig rekkefølge? # Bestem et tegn til hver lyd|Tegn stykket fra venstre mot høyre|La en annen gruppe spille det|Rett det som var uklart|Heng opp det ferdige partituret # Tegnene må være bestemt før dere skriver stykket. # Når andre prøver, ser dere om partituret er tydelig.`);
femte({
  id: "mu5-lydkilder", navn: "Egne instrumenter og hverdagslyder", ikon: "🥁", kap: "Skap med lyd", om: "Glass, flasker og bøtter: hva svinger, og hvordan lager vi musikk av det?", former: 5,
  forklar: () => [
    { t: "Hør en rytme laget av hverdagslyder: en bøtte, to pinner, en boks med ris og et glass. Vi har etterlignet dem på datamaskinen.\n\nHvilken synes du ligner mest på den ekte?", f: F.lyder([0, 1, 2].map(i => ({ bpm: 100, tr: { [LAGL[i][0]]: LAGL[i][2].repeat(2) } })).concat({ bpm: 100, tr: Object.fromEntries(LAGL.slice(0, 4).map(x => [x[0], x[2].repeat(4)])) }), { navn: ["Bøtte", "Pinner", "Risboks", "Alle sammen"] }) },
    { t: "**All lyd er svingninger.** Når noe svinger fort, blir tonen **lys**. Når det svinger langsomt, blir den **mørk**.\n\nPrøv: hold en linjal på bordkanten og knips. Hva skjer når du gjør den løse delen kortere?" },
    { t: "Prøv med strengen. Dra i **lengden** og **strammingen**, og trykk på Hør.\n\n**Kort, tynn og stram** gir lys tone. **Lang, tykk og slakk** gir mørk tone.", f: F.sim("streng") },
    { t: "**Vann er en luring.** Slår du på et glass, blir mer vann **mørkere**. Blåser du over en flaske, blir mer vann **lysere**!\n\n**Trikset:** spør hva som svinger. I det første er det glasset. I det andre er det lufta.", f: F.lyder([{ i: "klokkespill", n: "G5 E5 C5 A4:2", bpm: 80 }, { i: "panfloyte", n: "C4 E4 G4 C5:2", bpm: 80 }], { navn: ["Glass, mer og mer vann", "Flaske, mer og mer vann"] }) },
    { t: "Fem måter å lage lyd på: **slå, riste, gni, blåse** og **knipse**. Prøv alle fem på samme ting, så får du fem ulike lyder.\n\n**Vanlig feil:** å holde rundt det som skal svinge. Da blir lyden kort og død." },
    { t: "Et **grafisk partitur** er musikk skrevet med streker og figurer. Vi leser det fra venstre mot høyre, og høyt oppe betyr lys tone.\n\nFølg med på tegningen mens du hører.", f: partitur(["opp", "prikk", "lang", "ned"]) + F.lyd(partLyd(["opp", "prikk", "lang", "ned"]), { t: "Hør partituret" }) },
    { t: "Et godt stykke har **kontraster**: mange lyder og få, sterkt og svakt. **Stillhet** er også et virkemiddel.\n\nAvtal hvem som begynner, hvem som gir tegn, og hvordan det slutter. Da er dere klare til å vise det fram." },
    { t: "Din tur: finn tre ting i rommet som ikke går i stykker. Lag en lyd med hver.\n\nTegn et partitur med tre tegn, og spill det to ganger. Klarer du å spille det likt?" }
  ],
  oppgave: blanding(["AKPQL", "AKPQLV", "APSQVKR", "PSVQALR", "PSVQMR"], {
    A: (n, r) => { const [sp, i, lys, mork, hv] = r.av(TING5), par = r.av([["C5", "E4"], ["D5", "G4"], ["A4", "D4"], ["G4", "C4"], ["C5", "G4"], ["E5", "A4"], ["H4", "E4"]]), f = r.sjanse(.5), u = r.sjanse(.5), l = f ? par : [par[1], par[0]]; return { type: "valg", sp: `${sp}\n\nHva hører du i **${u ? LYD12[0] : LYD12[1]}**?`, hor: l.map(t => ({ bpm: 80, i, n: `${t} ${t} ${t}:2` })), hortekst: `Lyd 1 er tonen ${T5(l[0])}. Lyd 2 er tonen ${T5(l[1])}.`, hornavn: LYD12, valg: r.bland([lys, mork]), svar: (u ? f : !f) ? lys : mork, hint: "Er den lysere eller mørkere enn den andre? Tenk så på hva som svinger.", losning: `${(u ? f : !f) ? "Det er den lyseste" : "Det er den mørkeste"} tonen, altså **${lit((u ? f : !f) ? lys : mork)}**. ${hv}` }; },
    V: (n, r) => { const [navn, enh, st, hv, sp] = r.av(VANN), stor = /på/.test(navn) ? 5 : 1, tall1 = r.trekk([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], n < 4 ? 3 : 4).sort((a, b) => a - b).map(x => x * stor), m = r.sjanse(.5), l = (st ? tall1 : tall1.slice().reverse()); return { type: "rekke", sp: `${sp} Sett dem i rekkefølge fra **${m ? "mørkest til lysest" : "lysest til mørkest"}** tone.`, svar: (m ? l : l.slice().reverse()).map(x => `${navn} ${/på/.test(navn) ? x : "med " + x} ${enh}`), hint: "Hva er det som svinger, og når svinger det raskest?", losning: hv + ` Fra mørkest til lysest: ${l.join(", ")} cm.` }; },
    P: (n, r) => { const l = partTrekk(r, n), v = n > 1 && r.sjanse(.45), i = r.av(["fiolin", "klarinett", "floyte", "cello", "marimba"]), ii = /marimba/.test(i) ? "klarinett" : i; if (v) { const a = r.bland([l, ...partFeil(r, l, 1 + (n > 3))]); return { type: "valg", sp: "Les partituret fra venstre mot høyre. Hvilken lyd passer?", fig: partitur(l), hor: a.map(x => partLyd(x, ii)), hortekst: a.map((x, j) => `${LYD123[j]}: ${partOrd(x)}`).join(" "), hornavn: LYD123.slice(0, a.length), valg: LYD123.slice(0, a.length), svar: LYD123[a.indexOf(l)], hint: "Høyt på tegningen betyr lys tone. Et tomt felt betyr stillhet.", losning: `Partituret viser: ${lit(partOrd(l))}` }; } const f = partFeil(r, l, 2); return { type: "valg", sp: "Hvilket grafisk partitur passer til det du hører?", hor: partLyd(l, ii), hortekst: partOrd(l), svar: { f: bred(partitur(l)) }, feil: f.map(x => ({ f: bred(partitur(x)) })), hint: "Lytt etter én del om gangen: stiger den, synker den, hopper den eller ligger den stille?", losning: `Du hørte: ${lit(partOrd(l))}` }; },
    L: (n, r) => { const a = r.hel(2, n < 2 ? 3 : 5), l = r.trekk(LAGL, a); return { type: "tall", sp: "Hvor mange **ulike** lydkilder er med i denne rytmen?", hor: { bpm: 92, tr: Object.fromEntries(l.map(x => [x[0], x[2].repeat(4)])), gj: 1 }, hortekst: l.map(x => x[3]).join(". ") + ".", svar: a, enhet: "lydkilder", hint: "Hør flere ganger, og lytt etter én lyd om gangen: dypt, tørt, raslende eller klingende.", losning: `Det var **${a}**: ${og(l.map(x => x[1]))}.` }; },
    S: (n, r) => { const o = r.av([
      () => { const k = r.av([90, 100, 110]), h = SIM.streng.verdi({ lengde: 65, tykk: .5, kraft: k }).hz; return { type: "sim", sp: `Stram strengen til den svinger minst **${h} ganger** i sekundet.`, sim: "streng", start: { lengde: 65, tykk: .5, kraft: r.av([30, 40, 50]) }, vis: ["kraft"], maal: { hz: [h, 400] }, riktige: { kraft: k }, hint: "Se på tallet for frekvens mens du drar.", losning: `Med ${k} N stramming blir det ${h} svingninger i sekundet. Strammere streng gir lysere tone.` }; },
      () => { const s = r.av([100, 80, 90]), m = s / 2; return { type: "sim", sp: `Strengen er ${s} cm. Finn lengden som gir tonen **en oktav høyere**, altså dobbelt så mange svingninger.`, sim: "streng", start: { lengde: s, tykk: .5, kraft: 60 }, vis: ["lengde"], maal: { lengde: [m - 2, m + 2] }, riktige: { lengde: m }, hint: `Strengen svinger ${SIM.streng.verdi({ lengde: s, tykk: .5, kraft: 60 }).hz} ganger i sekundet nå. Hva er det dobbelte?`, losning: `Halv lengde, **${m} cm**, gir dobbelt så mange svingninger. Det er en oktav.` }; },
      () => { const t = r.av([.7, .8, .9]), h = SIM.streng.verdi({ lengde: 65, tykk: t, kraft: 60 }).hz; return { type: "sim", sp: `Gjør strengen tykkere til den svinger **${h} ganger eller færre** i sekundet.`, sim: "streng", start: { lengde: 65, tykk: .3, kraft: 60 }, vis: ["tykk"], maal: { hz: [20, h] }, riktige: { tykk: t }, hint: "Tykk streng er tung og svinger langsomt.", losning: `Ved ${tall(t)} mm er det ${h} svingninger i sekundet. Tykkere streng gir mørkere tone.` }; },
      () => { const h = r.hel(2, 5), z = SIM.luftrom.verdi({ lengde: 40, hull: h }).hz; return { type: "sim", sp: `Åpne hull i fløyta til lufta svinger minst **${z} ganger** i sekundet.`, sim: "luftrom", start: { lengde: 40, hull: 0 }, vis: ["hull"], maal: { hz: [z, 2000] }, riktige: { hull: h }, hint: "Hvert åpent hull gjør luftsøyla kortere.", losning: `Med ${h} åpne hull blir det ${z} svingninger i sekundet. Kortere luftsøyle gir lysere tone.` }; },
      () => { const L = r.av([25, 30, 35]), z = SIM.luftrom.verdi({ lengde: L, hull: 0 }).hz; return { type: "sim", sp: `Kutt røret til tonen svinger minst **${z} ganger** i sekundet.`, sim: "luftrom", start: { lengde: 60, hull: 0 }, vis: ["lengde"], maal: { hz: [z, 2000] }, riktige: { lengde: L }, hint: "Kort rør, lite luft.", losning: `Ved ${L} cm er det ${z} svingninger i sekundet. Kort rør gir lys tone.` }; }]); return o(); },
    M: (n, r) => { const [a, b, los, hint] = r.av([["Lag en **strikkgitar** med tre lyse strikker", ["stramme strikkene godt", "bruke tynne strikker", "gjøre den delen som svinger, kort"], ["bruke de tykkeste strikkene", "la strikkene være slakke"], "Stramt, tynt og kort gir raske svingninger."], ["Lag en **bassfløyte** av et rør, så mørk som mulig", ["bruke et langt rør", "holde alle hullene lukket"], ["kutte røret kort", "åpne alle hullene", "fylle røret nesten fullt av vann"], "Mye luft som svinger, gir mørk tone."], ["Lag en **glassrekke** der alle glassene er lyse", ["ha lite vann i glassene", "bruke små glass"], ["fylle glassene helt opp", "holde hånda rundt glasset"], "Lite vann og lite glass svinger raskt. En hånd rundt glasset demper lyden."], ["Lag en **stortromme** som gir mørk lyd", ["bruke en stor bøtte", "slå midt på bunnen", "bruke en myk kølle"], ["bruke en liten kopp", "slå med en binders"], "En stor flate og en myk kølle gir dyp lyd."]]); return { type: "flervalg", sp: `${a}.\n\nHva bør du gjøre?`, riktige: b, feil: los, hint: "Lyst: lite, kort, stramt. Mørkt: stort, langt, slakt.", losning: hint }; },
    K: (n, r) => lydSkr[r.av(["s", "v", "f", "v"])](n, r), R: lydR, Q: spm(lydQ)
  })
});

/* ---------- Opptak: mikrofon og klipp ---------- */
// Lydbølgen til et opptak. nivaa: svak, passe eller klipp (toppene er kuttet)
const opptakB = (niv, s = 1, navn = 0) => { const G = { svak: 7, passe: 26, klipp: 62 }[niv], T = 40, l = Array.from({ length: 76 }, (_, i) => { const u = i / 75, a = G * (.35 + .65 * Math.abs(Math.sin(u * (5 + s) + s))) * (.55 + .45 * Math.abs(Math.sin(i * 2.4 + s * 1.7))); return Math.max(1.5, Math.min(T, a)); }); return `<svg viewBox="0 0 320 ${navn ? 118 : 100}" role="img" aria-label="Lydbølgen til et opptak: ${{ svak: "utslagene er bittesmå", passe: "utslagene fyller omtrent halve feltet", klipp: "utslagene er flate og treffer kanten oppe og nede" }[niv]}" style="width:100%;max-width:340px"><rect x="1" y="4" width="318" height="92" rx="8" fill="var(--kort)" stroke="var(--svak)" stroke-width="1.5"/><path d="M8 10H312M8 90H312" stroke="var(--rod)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="${l.map((a, i) => `M${10 + i * 4} ${(50 - a).toFixed(1)}V${(50 + a).toFixed(1)}`).join("")}" stroke="var(--bla)" stroke-width="2.6" stroke-linecap="${niv === "klipp" ? "butt" : "round"}"/>${navn ? `<text x="160" y="113" text-anchor="middle" font-size="13" fill="currentColor">Stiplet rød strek: høyeste nivå</text>` : ""}</svg>`; };
// Et spor med tidslinje. biter: [slag, sekunder], slag s stille, m musikk, u ulyd
const BIT = { s: ["stille", "var(--svak)"], m: ["sang", "var(--bla)"], u: ["host", "var(--rod)"] };
const tidsspor = biter => { const sum = biter.reduce((a, b) => a + b[1], 0), k = 372 / sum, ut = []; let t = 0; biter.forEach(([b, v]) => { const x = 14 + t * k, w = v * k, n = Math.max(3, Math.round(w / 5)); ut.push(`<rect x="${x.toFixed(1)}" y="18" width="${w.toFixed(1)}" height="62" fill="${b === "s" ? "none" : BIT[b][1]}" fill-opacity=".16"/><path d="${b === "s" ? `M${x.toFixed(1)} 49H${(x + w).toFixed(1)}` : Array.from({ length: n }, (_, i) => { const a = b === "u" ? [26, 9, 22, 6][i % 4] : 10 + 12 * Math.abs(Math.sin(i * 1.3 + 1)); return `M${(x + (i + .5) * w / n).toFixed(1)} ${(49 - a).toFixed(1)}V${(49 + a).toFixed(1)}`; }).join("")}" stroke="${BIT[b][1]}" stroke-width="2.6" stroke-linecap="round"/><text x="${(x + w / 2).toFixed(1)}" y="13" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${BIT[b][0]}</text>`); t += v; }); return `<svg viewBox="0 0 400 122" role="img" aria-label="Lydspor med tidslinje. ${stor1(biter.map(([b, v], i) => { const fra = biter.slice(0, i).reduce((a, x) => a + x[1], 0); return `${BIT[b][0]} fra ${fra} til ${fra + v} ${fra + v === 1 ? "sekund" : "sekunder"}`; }).join(", "))}." style="width:100%;max-width:420px"><rect x="14" y="18" width="372" height="62" fill="none" stroke="var(--svak)" stroke-width="1.5"/>${ut.join("")}${Array.from({ length: sum + 1 }, (_, i) => `<path d="M${(14 + i * k).toFixed(1)} 80v${i % 2 ? 4 : 7}" stroke="currentColor" stroke-width="1.5"/>${i % 2 ? "" : `<text x="${(14 + i * k).toFixed(1)}" y="101" text-anchor="middle" font-size="13" fill="currentColor">${i}</text>`}`).join("")}<text x="200" y="118" text-anchor="middle" font-size="13" fill="currentColor">sekunder</text></svg>`; };
const KLIPP5 = [["C4:.5 D4:.5 E4:.5 G4:.5 C5:2", "trinn og hopp oppover"], ["C5:.5 A4:.5 G4:.5 E4:.5 C4:2", "nedover"], ["G4:.5 G4:.5 A4:.5 A4:.5 G4:2", "nesten på samme sted"], ["E4 G4 E4:2", "ett hopp opp og ned"], ["C4:.5 G4:.5 E4:.5 G4:.5 C4:2", "hopp opp og ned i korte toner"]];
const FMEL = ["C5 H4 A4 G4 A4 H4 C5 D5 E5 D5 C5 H4", "G4 A4 C5 A4 G4 E4 G4 A4 C5 D5 C5 A4", "E4 G4 A4 G4 E4 D4 E4 G4 A4 C5 A4 G4", "A4 C5 E5 D5 C5 A4 G4 A4 C5 D5 E5 D5"], STYR = ["ff", "ff", "f", "f", "mf", "mf", "mp", "mp", "p", "p", "pp", "pp"];
const FADE = { "Lyden toner ut": [m => m.split(" ").map((t, i) => `${STYR[i]} ${t}`).join(" "), "Sterkt først, så svakere og svakere helt til det er borte."], "Lyden toner inn": [m => m.split(" ").map((t, i) => `${STYR[11 - i]} ${t}`).join(" "), "Nesten ingenting først, så mer og mer lyd."], "Lyden blir klippet tvert av": [m => "f " + m.split(" ").slice(0, 7).join(" ") + ":.25", "Like sterkt hele tiden, og så plutselig ingenting midt i melodien."] };
const optD = delene("mikrofon_deler", `
gitter # gitteret # beskytter mot støt og demper litt av pusten din
membran # membranen # er en tynn hinne som svinger når lyden treffer den
spole # spolen # er en tynn ledning i ring som beveger seg sammen med hinnen
magnet # magneten # står stille og gjør at bevegelsen blir til strøm
skaft # håndtaket # her holder du
kabel # kabelen # sender strømmen videre til opptakeren`, { om: "en mikrofon", ikke: "membran spole", jobb: "Hvilken del av mikrofonen er dette?" });
const optK = kurvene(["Gir bedre opptak", "Gir dårligere opptak"], `
0 # prøve lydnivået før dere begynner # Da oppdager du om det er for svakt eller for sterkt.
0 # velge et rom med tepper og gardiner # Myke ting demper ekko.
0 # holde omtrent en håndsbredd avstand til mikrofonen # Litt avstand gir klar lyd uten pustelyder.
0 # la det være stille i to sekunder før og etter # Da er det lett å klippe.
0 # ta opp en gang til hvis noe gikk galt # Et nytt forsøk er ofte raskere enn å reparere.
0 # sette telefonen på noe mykt, ikke holde den # Da slipper du dunk og skraping fra hendene.
0 # høre på opptaket med hodetelefoner # Da hører du små lyder du ellers går glipp av. # 345
1 # synge med leppene helt inntil mikrofonen # Da kommer det pust og puff på p og b.
1 # ta opp på badet med harde fliser # Lyden spretter rundt og blir grøtete. Noen ganger er det kult, men det kan ikke fjernes etterpå.
1 # skru nivået så høyt at målingen blir rød # Da blir toppene kuttet, og det skurrer.
1 # ha vinduet åpent mot en vei # Biler og vind blir med på opptaket.
1 # plukke på kabelen under opptaket # Dunkingen går rett inn i lyden.
1 # legge telefonen oppå høyttaleren # Den får for mye bass og for sterk lyd. # 345
1 # begynne å spille før opptaket er i gang # Da mangler starten.`, { sp: "Gir dette et bedre eller et dårligere opptak?", en: t => `Gir det et bedre eller et dårligere opptak å **${t}**?`, alle: k => `Hva **${k.toLowerCase().replace("gir", "gir et")}**?`, hint: "Tenk på støy, avstand og nivå." });
const optO = begreper(`
klipp # et stykke lyd som du kan flytte, korte ned og kopiere
spor # en egen linje for hver stemme eller hvert instrument
å tone ut # å la lyden bli svakere og svakere til den er borte
nivå # hvor sterk lyden er når den tas opp
støy # lyder på opptaket som du ikke vil ha der
klang # ettervirkningen av lyden i et rom, for eksempel en kirke
å mikse # å bestemme hvor sterkt hvert spor skal være # 2345
å eksportere # å lagre det ferdige som én lydfil # 2345
popfilter # en skjerm som tar imot pustestøtene fra p og b # 2345
lydkort # en boks som gjør strømmen fra mikrofonen om til tall # 45`);
const optR = rekkene(`
123 # Du skal ta opp en sang på nettbrettet. Hva er riktig rekkefølge? # Finn et stille rom|Prøv lydnivået|Trykk på opptak|Syng|Trykk på stopp|Hør på opptaket # Prøven må komme før selve opptaket. # Rom, nivå, opptak, sang, stopp, lytt.
345 # Lyden går fra stemmen din til høyttaleren. Hva er riktig rekkefølge? # Stemmen får lufta til å svinge|Hinnen i mikrofonen svinger|Svingningene blir til strøm|Strømmen blir til tall|Høyttaleren lager lyd igjen # Mikrofonen kommer rett etter lufta. # Luft, hinne, strøm, tall og høyttaler.
234 # Dere skal lage en ferdig lydfil. Hva er riktig rekkefølge? # Ta opp alle stemmene|Klipp bort det dere ikke trenger|Juster styrken på klippene som er igjen|Eksporter til én lydfil # Dere må ha noe å klippe i først. # Opptak, klipping, miksing og eksport.`);
const optQ = lesQ(`
12 # Hva gjør en **mikrofon**? # Den gjør lyd om til strøm # Den gjør strøm om til lys|Den gjør stemmen din penere|Den lagrer alle sangene dine # Høyttaleren gjør det motsatte: strøm blir til lyd. # Hva går inn, og hva går ut gjennom kabelen?
12 # Hva betyr det å **klippe** i et opptak? # Å ta bort eller flytte biter av lyden # Å skru lyden helt ned til null|Å synge hele sangen på nytt|Å bytte ut mikrofonen # Originalen blir som regel liggende, så du kan angre. # Tenk på en saks og et papir.
12 # Hvorfor bør det være stille i rommet når du tar opp? # Mikrofonen tar opp alt # Mikrofonen blir varm av bråk|Sangen blir raskere av støy|Opptaket blir kortere av lyd # Øret ditt kan overse et kjøleskap. Det kan ikke mikrofonen. # Kan mikrofonen velge hva den hører?
12 # Hva skjer hvis du synger **veldig langt** fra mikrofonen? # Det blir svakt og med mye rom # Det blir mørkere og raskere|Det blir helt uten støy|Det blir sterkere enn før # Kommer du nærmere, hører vi mer av deg og mindre av rommet. # Hva hører du når noen snakker fra andre siden av gymsalen?
123 # Lydnivået blir rødt når du roper. Hva bør du gjøre? # Skru ned nivået eller gå litt lenger unna # Rope enda høyere, så det går over|Ta opp på nytt i et mindre rom|Fortsette, for det kan alltid repareres # Når toppene først er kuttet, kan de ikke hentes fram igjen. # Er lyden for sterk eller for svak?
123 # Hva er et **popfilter** til for? # Å stoppe pustestøtene fra p og b # Å velge ut bare popmusikk|Å pynte på mikrofonen|Å gjøre stemmen lysere # Hold hånda foran munnen og si «pappa». Kjenner du puffene? # Si «pappa» med hånda foran munnen.
123 # Du har sunget feil i ett ord. Hva er lurest? # Å ta opp bare den linja på nytt # Å slette hele sangen og gi opp|Å skru opp lyden akkurat der|Å synge hele sangen tjue ganger # Etterpå klipper du den inn. Nesten alle innspillinger er satt sammen av flere forsøk. # Trenger du å gjøre alt om igjen?
123 # Hvorfor er det lurt å gi lydfilene gode navn? # Da finner du riktig opptak igjen # Da blir lyden bedre av seg selv|Da tar filene mindre plass|Da slipper du å høre på dem # «refreng-forsøk-3» er lettere å finne enn «opptak 0017». # Tenk deg at du har femti filer.
234 # Hvorfor blir et opptak fra et tomt klasserom med harde vegger ofte grøtete? # Lyden spretter mellom veggene # Veggene suger til seg all lyden|Luften er tynnere der inne|Mikrofonen liker ikke tomme rom # Tepper, gardiner og klær demper. Noen tar opp sang inni klesskapet! # Hva skjer når du klapper i et tomt rom?
234 # Når passer det å la lyden **tone ut** på slutten? # Når musikken går i ring uten en klar slutt # Når musikken allerede slutter med et smell|Når du vil at alle skal skvette|Når opptaket er for kort fra før # Mange poplåter slutter slik mens refrenget fortsatt går. # Hva er alternativet til en tydelig siste tone?
234 # Hva er forskjellen på å ta opp på **ett** spor og på **flere** spor? # Med flere spor kan du endre hver stemme for seg # Med ett spor blir lyden alltid klarere|Med flere spor må alle synge samtidig|Det er ingen forskjell på lyden etterpå # Med ett spor er alt bakt sammen, som ingrediensene i en ferdig kake. # Kan du ta sukkeret ut av en ferdig kake?
234 # Du vil legge ut et opptak der flere i klassen synger. Hva må du gjøre først? # Spørre alle som er med, og en voksen # Ingenting, hvis opptaket er bra nok|Klippe bort de som synger svakest|Sende det til alle og se hva de sier # Stemmen din er din, og foreldre må ofte si ja når barn er med. # Hvem bestemmer over din egen stemme?
345 # Et opptak har toppene kuttet og skurrer. Hvorfor hjelper det ikke å skru ned lyden etterpå? # Den delen av lyden som ble kuttet, er borte # Lyden går i så fall helt i stykker|Høyttaleren husker hvor sterkt det var|Det hjelper, men bare på mobiltelefon # Bølgen er flat på toppen uansett hvor lavt du spiller den. # Hva mangler på toppen av bølgen?
345 # Hvordan kan **en og samme person** være hele koret på et opptak? # Hen synger én stemme om gangen på hvert sitt spor # Hen må synge alle stemmene samtidig og fort|Hen må bytte mikrofon for hver tone|Hen kan bare gjøre det på en ordentlig scene # Hen hører de første sporene i hodetelefonene og synger til dem. Mange artister gjør dette. # Hva kan flere spor brukes til?
345 # Gruppa er uenig om et opptak med litt støy, men mye følelse. Hva er et godt argument for å beholde det? # Det vi vil formidle, kommer tydelig fram # Støy er alltid bedre enn stillhet|Ingen kommer til å høre på det|Det tar for lang tid å høre begge # Et opptak kan være teknisk perfekt og likevel kjedelig. Velg det som sier mest. # Hva er meningen med å ta opp musikken?
45 # Hvorfor bruker studioer hodetelefoner når noen synger til et ferdig komp? # Så kompet ikke blir med på sangsporet # Så sangeren slipper å høre seg selv|Så naboene kan sove om natten|Så sangen blir tatt opp dobbelt så sterkt # Hadde kompet kommet ut av en høyttaler, ville mikrofonen tatt opp det også. # Hva ellers i rommet kunne mikrofonen ha fanget?`, "Tenk på hva mikrofonen hører.");
femte({
  id: "mu5-opptak", navn: "Opptak: mikrofon og klipp", ikon: "🎙️", kap: "Skap med lyd", om: "Ta opp, klippe og lagre lyd som andre har lyst til å høre på.", former: 5,
  forklar: () => [
    { t: "Hør den samme melodien ta slutt på to måter. Hvilken høres ferdig ut?\n\nSlutten lager vi ofte **etter** opptaket, når vi klipper.", f: F.lyder([{ bpm: 120, i: "piano", n: FADE["Lyden blir klippet tvert av"][0](FMEL[1]) }, { bpm: 120, i: "piano", n: FADE["Lyden toner ut"][0](FMEL[1]) }], { navn: ["Klippet tvert av", "Toner ut"] }) },
    { t: "Inni **mikrofonen** er det en tynn hinne. Lyden får hinnen til å svinge, og svingningene blir til strøm i kabelen.\n\nHøyttaleren gjør det motsatte: strøm blir til lyd.", f: F.bilde("mikrofon_deler", { navn: true, alt: "En mikrofon delt på langs, med navn på delene" }) },
    { t: "**Avstand:** hold omtrent en håndsbredd unna. For nær gir pust og puff. For langt unna gir mye rom og lite stemme.\n\n**Rommet:** velg et sted med tepper, gardiner eller klær. Harde vegger gir ekko." },
    { t: "**Nivået** er hvor sterk lyden er når den tas opp. Her er det passe: utslagene er tydelige, men treffer ikke den røde streken.", f: opptakB("passe", 2, 1) },
    { t: "**Vanlig feil:** for høyt nivå. Toppene på bølgen blir kuttet, og det skurrer. Det kan ikke repareres etterpå.\n\nDerfor prøver vi alltid nivået først, med den **sterkeste** delen av sangen.", f: opptakB("klipp", 2, 1) },
    { t: "**Klipping:** lyden ligger på en tidslinje. Du kan korte ned, flytte og kopiere bitene.\n\nHer tar du bort stillheten først og sist, og hosten i midten.", f: tidsspor([["s", 2], ["m", 4], ["u", 1], ["m", 4], ["s", 1]]) },
    { t: "**Trikset:** la det være helt stille i to sekunder før og etter du synger. Da er det lett å klippe.\n\nOg spør alltid de som er med på opptaket før du viser det til andre." },
    { t: "Din tur: ta opp deg selv mens du nynner en linje, først tett på og så lenger unna.\n\nHør på begge. Hvilket opptak forteller mest om deg, og hvilket om rommet?" }
  ],
  oppgave: blanding(["NFDKQ", "NFDOKTQ", "FTVOKRQD", "TVQORFN", "TVQORKF"], {
    N: (n, r) => { const s = r.hel(1, 9), v = ["svak", "passe", "klipp"], t = ["Det er for svakt", "Det er for sterkt, og toppene er kuttet", "Det er passe"], ord = { svak: "Utslagene er bittesmå. Da må du skru opp etterpå, og støyen blir med.", passe: "Utslagene er tydelige, men treffer ikke kanten.", klipp: "Utslagene er flate mot den røde streken. Da skurrer det." }; if (r.sjanse(.5)) { const k = r.av(v); return { type: "valg", sp: "Her er lydbølgen fra et opptak. Hva kan du si om nivået?", fig: opptakB(k, s, 1), valg: t, svar: t[{ svak: 0, klipp: 1, passe: 2 }[k]], hint: "Se på hvor store utslagene er, og om de treffer den røde streken.", losning: ord[k] }; } const k = r.av(v); return { type: "valg", sp: `Hvilket opptak ${{ svak: "er tatt opp **for svakt**", passe: "har et **passe** nivå", klipp: "er tatt opp **for sterkt**, så det skurrer" }[k]}?`, svar: { f: bred(opptakB(k, s)) }, feil: v.filter(x => x !== k).map(x => ({ f: bred(opptakB(x, s)) })), hint: "Den stiplede streken er det høyeste nivået som går an.", losning: ord[k] }; },
    F: (n, r) => { const k = r.av(Object.keys(FADE)), m = r.av(FMEL), i = r.av(["piano", "gitar", "vibrafon", "strykere", "klarinett"]); return { type: "valg", sp: "Hva har den som klippet, gjort med lyden?", hor: { bpm: 126, i, n: FADE[k][0](m) }, hortekst: FADE[k][1], valg: Object.keys(FADE), svar: k, hint: "Hør på starten og slutten. Hvor er det sterkest?", losning: `**${k}.** ${k === "Lyden blir klippet tvert av" ? "Melodien stopper midt i, med samme styrke hele veien." : "Styrken forandrer seg litt etter litt. På engelsk heter det «fade»."}` }; },
    T: (n, r) => { const a = r.hel(1, 4), b = r.hel(2, 5), c = r.hel(1, 2), d = r.hel(2, 5), e = r.hel(1, 3), biter = [["s", a], ["m", b], ["u", c], ["m", d], ["s", e]], v = r.hel(0, n < 4 ? 1 : 3), fig = tidsspor(biter); return { type: "tall", fig, enhet: "sekunder", ...[
      { sp: "Hvor mange sekunder **stillhet** kan du klippe bort før sangen begynner?", svar: a, hint: "Les av på tidslinja der sangen begynner.", losning: `Sangen begynner ved ${a} ${a === 1 ? "sekund" : "sekunder"}. Alt før det er stillhet.` },
      { sp: "Hvor lenge varer **hosten**?", svar: c, hint: "Finn hvor hosten begynner og slutter.", losning: `Hosten varer fra ${a + b} til ${a + b + c}. Det er **${c} sekunder**.`.replace("**1 sekunder**", "**1 sekund**") },
      { sp: "Du klipper bort all stillhet og hosten, og setter resten tett sammen. Hvor lenge varer sangen da?", svar: b + d, hint: "Regn ut hvor lenge hver bit med sang varer, og legg dem sammen.", losning: `${b} + ${d} = **${b + d} sekunder**.` },
      { sp: "Hele opptaket skal kortes ned, men du vil beholde **ett** sekund stillhet på slutten. Ta bort resten av stillheten og hosten. Hvor langt blir det?", svar: b + d + 1, hint: "Sangen først, og så legger du til ett sekund.", losning: `${b} + ${d} + 1 = **${b + d + 1} sekunder**.` }][v] }; },
    V: (n, r) => { const [a, b] = r.trekk(KLIPP5, 2), r3 = ["1 – 2 – 1", "1 – 1 – 2", "2 – 1 – 1", "1 – 2 – 2", "2 – 1 – 2", "2 – 2 – 1"], s = r.av(r3), i = r.av(["klarinett", "vibrafon", "gitar", "piano"]); return { type: "valg", sp: "Du har to klipp. Hør dem hver for seg og så den ferdige lyden. Hvilken **rekkefølge** ligger klippene i?", hor: [a[0], b[0], s.split(" – ").map(x => (x === "1" ? a : b)[0]).join(" ")].map(m => ({ bpm: 120, i, n: m })), hornavn: ["Klipp 1", "Klipp 2", "Ferdig"], hortekst: `Klipp 1: ${toner(a[0])}. Klipp 2: ${toner(b[0])}. Ferdig: ${s.split(" – ").map(x => toner((x === "1" ? a : b)[0])).join(" | ")}.`, svar: s, feil: r.trekk(r3.filter(x => x !== s), 3), hint: "Den ferdige lyden har tre deler. Stopp etter hver del, og si «en» eller «to».", losning: `Rekkefølgen er **${s}**. Slik kan to korte klipp bli til en hel melodi.` }; },
    D: (n, r) => optD[r.av(["t", "g", "s", "m"])](n, r), K: (n, r) => optK[r.av(["s", "v", "f"])](n, r), O: (n, r) => optO[r.av(["p", "o", "h"])](n, r), R: optR, Q: spm(optQ)
  }),
  rask: raskAv(`
Lyd blir til strøm # mikrofon
Strøm blir til lyd # høyttaler
Tar imot pustestøt # popfilter
Én linje per stemme # spor
En bit av et opptak # klipp
Toppene er kuttet # for høyt nivå
Lyd vi ikke vil ha # støy
Lagre som én fil # eksport
Svakere til det er borte # tone ut
Lyden i en stor kirke # klang
Høre uten å forstyrre # hodetelefoner
Bestemme styrken på spor # miksing`)
});

/* ---------- Loops ---------- */
const LOOPS = [
  { bpm: 104, akk: ["Am", "F", "C", "G"], mel: "A4:.5 C5:.5 E5 D5:.5 C5:.5 A4 A4 C5:.5 D5:.5 C5:2 G4:.5 C5:.5 E5 D5 C5 D5 H4 G4:2" },
  { bpm: 92, akk: ["C", "G", "Am", "F"], mel: "E5 G5:.5 E5:.5 D5 C5 D5:1.5 H4:.5 G4:2 C5 E5:.5 C5:.5 H4 A4 A4:.5 C5:.5 F5 E5:.5 D5:.5 C5" },
  { bpm: 116, akk: ["Em", "C", "G", "D"], mel: "G4 H4 E5 D5 C5:.5 D5:.5 E5 G4:2 H4 D5:.5 H4:.5 G4 A4 A4:.5 H4:.5 A4 F#4 D4" }];
const LTR = [{ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x......." }, { hihat: "..x...x...x...x.", skarptromme: "....x.......x...", basstromme: "x...x...x...x..." }];
const LSPOR = { Trommer: "slag på trommer og cymbaler", Bass: "dype enkelttoner", Akkorder: "lange akkorder med mange toner sammen", Melodi: "en lys melodi alene øverst" }, L4 = Object.keys(LSPOR);
const VOIC = { Am: "A3+C4+E4", F: "A3+C4+F4", C: "G3+C4+E4", G: "G3+H3+D4", Em: "G3+H3+E4", D: "F#3+A3+D4" };
const kor5 = ["orgel", "strykere", "elgitar"], mel5 = ["vibrafon", "floyte", "klarinett"];
// Spiller fire takter. del1 og del2 er sporene i takt 1–2 og takt 3–4
const loop5 = (L, t, del1, del2, i = [0, 0]) => { const spor = [], P = "r:4 r:4", del = (f, navn) => { const a = [0, 1].map(k => f(k)).join(" "), b = [2, 3].map(k => f(k)).join(" "), x = del1.includes(navn), y = del2.includes(navn); return x || y ? `${x ? a : P} ${y ? b : P}` : ""; }; const M = L.mel.split(" "), takter = []; let sum = 0, tk = []; for (const x of M) { tk.push(x); sum += +(x.split(":")[1] || 1); if (Math.abs(sum % 4) < 1e-6) { takter.push(tk.join(" ")); tk = []; } }
  const bass = del(k => { const g = LAV[L.akk[k]]; return `${g}:1.5 ${g}:.5 ${g} ${g}`; }, "Bass"), ak = del(k => VOIC[L.akk[k]] + ":4", "Akkorder"), me = del(k => takter[k], "Melodi");
  if (bass) spor.push({ n: bass, i: "elbass", s: .9 }); if (ak) spor.push({ n: ak, i: kor5[i[0]], s: .35 }); if (me) spor.push({ n: me, i: mel5[i[1]], s: .8 });
  const tr = Object.fromEntries(Object.entries(LTR[t]).map(([k, v]) => [k, (del1.includes("Trommer") ? v : "................").repeat(2) + (del2.includes("Trommer") ? v : "................").repeat(2)])); return { bpm: L.bpm, ...(spor.length ? { spor } : {}), ...(del1.includes("Trommer") || del2.includes("Trommer") ? { tr } : {}) }; };
// Oppsettet av en låt: rader er spor, kolonner er deler
const DELER5 = ["Start", "Vers", "Refr.", "Vers", "Refr.", "Slutt"], FULLT = { Start: "starten", "Refr.": "refrenget", Vers: "verset", Slutt: "slutten" }, RUTEF = ["bla", "oransje", "gronn", "lilla", "rosa"];
const oppsett = (R) => `<svg viewBox="0 0 400 ${36 + R.length * 34}" role="img" aria-label="Oppsett av en låt. ${R.map(x => `${x[0]}: ${x[1].split("").map((c, i) => c === "x" ? DELER5[i].replace("Refr.", "Refreng").toLowerCase() : "").filter(Boolean).join(", ")}`).join(". ")}." style="width:100%;max-width:440px">${DELER5.map((d, i) => `<text x="${110 + i * 48}" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${d}</text>`).join("")}${R.map((x, j) => `<text x="4" y="${49 + j * 34}" font-size="14" font-weight="700" fill="currentColor">${x[0]}</text>` + x[1].split("").map((c, i) => `<rect x="${88 + i * 48}" y="${29 + j * 34}" width="44" height="28" rx="5" fill="${c === "x" ? `var(--${RUTEF[j]})` : "none"}" stroke="${c === "x" ? "none" : "var(--svak)"}" stroke-width="1.2" stroke-dasharray="${c === "x" ? "0" : "4 3"}"/>`).join("")).join("")}</svg>`;
const DAWD = delene("daw", `
knapper # avspillingsknappene # starter, stopper og tar opp
spor # sporet # er en egen linje for ett instrument
klipp # lydklippet # er en bit av et opptak
midi # MIDI-klippet # er beskjeder om hvilke toner som skal spilles
hode # avspillingshodet # er streken som viser hvor i låta du er
mikser # mikseren # bestemmer hvor sterkt hvert spor er`, { om: "skjermen i et musikkprogram", ikke: "hode", jobb: "Hvilken del av musikkprogrammet er dette?" });
const looO = begreper(`
loop # en bit musikk som gjentas uten opphold
tempo # hvor fort pulsen går
volum # hvor sterkt musikken spilles av
beat # rytmen som ligger i bunnen av låta
MIDI # beskjeder om toner, ikke selve lyden # 2345
lag # musikk som spilles samtidig oppå annen musikk
drop # stedet der alt kommer inn med full kraft # 2345
kvantisering # å flytte toner til nærmeste slag i rutenettet # 345
arrangement # planen for hvem som spiller når # 345
overgang # det som binder to deler av låta sammen # 2345`);
const looR = rekkene(`
123 # Du skal bygge en låt med loops. Hva er en vanlig rekkefølge? # Velg tempo|Lag en trommeloop|Legg til bass|Legg til melodi øverst # Begynn med det alt annet skal følge. # Tempo, trommer, bass, melodi. Du kan godt gjøre det annerledes!
234 # En låt bygger seg opp mot refrenget. Hva er den vanligste rekkefølgen? # Bare trommer|Trommer og bass|Trommer, bass og akkorder|Alle sporene samtidig # Begynn med færrest lag. # Ett nytt lag om gangen gjør at spenningen stiger.
345 # Du skal gjøre fire takter om til en hel låt. Hva er riktig rekkefølge? # Lag fire takter som svinger|Kopier dem utover tidslinja|Ta bort spor i verset, så det blir variasjon|Hør gjennom hele låta|Rett det som ikke virket # Du må ha noe å kopiere først. # Lage, kopiere, tynne ut, lytte og rette.`);
const looQ = lesQ(`
12 # Hva er en **loop**? # En bit musikk som går i ring # Et instrument med seks strenger|En sang uten noe refreng|En feil i musikkprogrammet # «Loop» er engelsk og betyr løkke. # Tenk på en leketogbane formet som en ring.
12 # Du hører fire takter gjenta seg gjennom hele låta. Hva har musikeren trolig brukt? # En loop # En dirigent|En kanon|En fermate # Mange pop- og hiphoplåter er bygd av loops. # Hva heter noe som går i ring?
12 # Hva betyr **120 BPM**? # 120 slag i minuttet # 120 takter i hver låt|120 spor i programmet|120 sekunder med musikk # Det er to slag i sekundet. Mange danselåter ligger omtrent der. # BPM er engelsk: beats per minute.
12 # Hva skjer hvis du skrur opp **tempoet**? # Musikken går fortere # Musikken blir sterkere ~ Det heter styrke eller volum.|Musikken blir lysere ~ Det heter tonehøyde.|Musikken får flere spor # Med MIDI blir tonene like høye som før, bare raskere. # Tenk på puls.
123 # Hvorfor må loops som skal passe sammen, ha **samme tempo**? # Ellers glir pulsen fra hverandre # Ellers blir de for svake å høre|Ellers får de ikke plass på skjermen|Ellers blir de spilt baklengs # Mange programmer strekker loops automatisk, så de følger tempoet i låta. # Tenk deg to som går i takt med ulik fart.
123 # Hva er forskjellen på **MIDI** og et lydopptak? # MIDI er beskjeder om toner, ikke lyd # MIDI er lyd som er tatt opp ute|MIDI er bare for profesjonelle|MIDI er et annet ord for høyttaler # Derfor kan du bytte et MIDI-spor fra piano til fiolin med ett trykk. # Kan du bytte instrument etterpå?
123 # En loop hakker hver gang den begynner på nytt. Hva er mest sannsynlig? # Den er klippet litt for kort eller langt # Den er spilt inn på et piano|Den er for sterk for høyttaleren|Den har for mange fine toner # Klipp nøyaktig på slaget, så går skjøten i ett. # Hva skjer i skjøten?
123 # Låta blir kjedelig når de samme loopene går hele tiden. Hva kan hjelpe? # Å ta bort og legge til spor underveis # Å spille alt enda en gang til|Å skru opp volumet på alt|Å gjøre låta dobbelt så lang # Selv små forandringer hver fjerde eller åttende takt gjør at vi følger med. # Hva lager variasjon?
234 # Hvorfor forsvinner trommene ofte rett **før** refrenget? # Da kjennes det kraftigere når de kommer tilbake # Da får trommeslageren litt hvile|Da er det lettere å huske teksten|Da varer hele låta litt lenger # Stillhet og tomrom bygger spenning. I dansemusikk heter stedet der alt smeller inn, et **drop**. # Hva hører du best: noe nytt, eller noe som har vært der hele tiden?
234 # To loops høres sure ut sammen, selv om tempoet er likt. Hva er sannsynligvis galt? # De går i ulike tonearter # De er tatt opp på samme dag|De har like mange takter|De er begge laget med bass # Bytt den ene loopen, eller flytt den til samme toneart som den andre. # Det er ikke rytmen som er problemet.
234 # Hva gjør **kvantisering**? # Flytter toner til nærmeste slag i rutenettet # Gjør alle toner dobbelt så sterke|Bytter ut trommene med piano|Teller hvor mange som hører på # Det rydder opp i ujevn spilling. Bruker du det på alt, kan musikken miste svingen. # Tenk på et rutenett med plasser til tonene.
234 # Hva er en fin måte å lage en **overgang** på? # En liten trommefigur i den siste takten # Fem sekunder helt uten lyd midt i en takt|Å bytte til en helt annen låt|Å bruke samme takt om igjen uten endring # Trommefiguren sier fra: nå kommer det noe nytt. # Hva kan varsle at noe nytt kommer?
345 # Du bruker en loop som noen andre har laget. Hva må du sjekke? # Om du har lov til å bruke den # Om den som laget den, er kjent|Om den er laget på en mandag|Om den har akkurat fire toner # Loops som følger med programmet, er som regel laget for å brukes fritt. Et klipp fra en kjent låt er det ikke. # Hvem eier et opptak?
345 # Noen sier at det ikke er «ekte» å lage musikk med loops. Hva er et godt svar? # Valgene du gjør, er det som skaper musikken # Loops er alltid bedre enn instrumenter|Bare de som kan noter, lager musikk|Musikk må lages på under en time # Mange bygger av ferdige klosser og lager likevel noe helt nytt. Andre spiller inn alt selv. Begge deler er musikk. # Hvem bestemmer hvilke loops som er med, og når?
345 # Folk har brukt gjentakelser lenge før datamaskinen. Hva ligner mest på en loop? # Et ostinat på tromme eller bass # En solosang uten noe komp|En overskrift på et notehefte|En applaus etter en konsert # Et ostinat er et mønster som gjentas. Forskjellen er at en loop gjentas av maskinen. # Hva heter et mønster som gjentas?
45 # Hvordan kan du høre at en trommerytme er laget av en maskin og ikke spilt av et menneske? # Hvert slag er helt likt i tid og styrke # Den er alltid spilt i et svakt tempo|Den har aldri med noen basstromme|Den kan bare spilles én eneste gang # Mange legger derfor inn små forskjeller med vilje, så det kjennes mer levende. # Hva er vanskelig for et menneske å gjøre helt nøyaktig?`, "Tenk på noe som går i ring.");
const BRETT5 = [["x.......x.......", "....x.......x..."], ["x...x...x...x...", "....x.......x..."], ["x.....x.x.......", "....x.......x..."], ["x.......x.x.....", "....x.......x..."], ["x..x....x..x....", "....x.......x..."], ["x.........x.....", "....x.......x..."], ["x.x.....x.x.....", "....x.......x..."], ["x.....x...x.....", "....x.......x..x"], ["x.......x.......", "....x..x....x..."], ["x..x..x...x.....", "....x.......x..."]];
femte({
  id: "mu5-loops", navn: "Lag musikk med loops", ikon: "🔁", kap: "Skap med lyd", om: "Trommer, bass, akkorder og melodi i lag, og en plan for hele låta.", former: 5,
  forklar: () => [
    { t: "Slå sporene av og på mens musikken går. Hva skjer når bassen forsvinner?\n\nHvert spor er en **loop**: en bit musikk som går i ring.", f: F.mikser({ bpm: 104, spor: [{ navn: "Trommer", tr: LTR[0] }, { navn: "Bass", n: "A2:1.5 A2:.5 A2 A2 F3:1.5 F3:.5 F3 F3 C3:1.5 C3:.5 C3 C3 G2:1.5 G2:.5 G2 G2", i: "elbass" }, { navn: "Akkorder", n: "A3+C4+E4:4 F3+A3+C4:4 G3+C4+E4:4 G3+H3+D4:4", i: "orgel" }, { navn: "Melodi", n: LOOPS[0].mel, i: "vibrafon" }], paa: ["Trommer", "Bass"] }) },
    { t: "En loop må passe med seg selv. Slutten går rett over i starten uten at pulsen hakker.\n\nHer er den ene klippet en halv telling for kort. Hører du hvilken?", f: F.lyder([{ bpm: 100, tr: { hihat: "x.x.x.x.x.x.x.x.".repeat(3), basstromme: "x.......x.......".repeat(3), skarptromme: "....x.......x...".repeat(3) } }, { bpm: 100, tr: { hihat: "x.x.x.x.x.x.x.".repeat(3), basstromme: "x.......x.....".repeat(3), skarptromme: "....x.......x.".repeat(3) } }], { navn: ["Loop 1", "Loop 2"] }) },
    { t: "Loops som skal spilles sammen, må ha **samme tempo** og passe i **toneart**. Tempoet måles i **BPM**, slag i minuttet.\n\nLag din egen trommeloop. Trykk på rutene, og prøv å forandre BPM.", f: F.trommemaskin({ tr: LTR[0], bpm: 100 }) },
    { t: "Slik ser det ut i et **musikkprogram**. Hvert spor har sin linje, og klippene ligger på en tidslinje.\n\n**MIDI-klipp** er beskjeder om toner. Der kan du bytte instrument etterpå.", f: F.bilde("daw", { navn: true, alt: "Skjermen i et musikkprogram med spor, klipp og mikser" }) },
    { t: "Fire takter er ikke en låt. Det blir en låt når spor **kommer og går**.\n\nHer er en plan for hele låta. Den kalles et **arrangement**. Se hvor få spor det er i starten.", f: oppsett([["Sang", ".xxxx."], ["Gitar", "..x.xx"], ["Bass", ".xxxx."], ["Trommer", "x.xxxx"]]) },
    { t: "**Trikset:** ta bort noe rett før refrenget. Når alt kommer tilbake, kjennes det kraftigere.\n\n**Vanlig feil:** å la alle loopene gå hele tiden. Da blir det masete, og ingenting overrasker.", f: F.lyd(loop5(LOOPS[1], 0, ["Akkorder"], L4), { t: "Hør alt komme inn" }) },
    { t: "Din tur: lag en låt med tre deler på mikseren. Begynn med ett spor, bygg opp til fire, og avslutt med to.\n\nTell åtte slag før du forandrer noe. Hvorfor passer det med åtte?", f: F.mikser({ bpm: 116, spor: [{ navn: "Trommer", tr: LTR[1] }, { navn: "Bass", n: "E3:1.5 E3:.5 E3 E3 C3:1.5 C3:.5 C3 C3 G2:1.5 G2:.5 G2 G2 D3:1.5 D3:.5 D3 D3", i: "elbass" }, { navn: "Akkorder", n: "G3+H3+E4:4 G3+C4+E4:4 G3+H3+D4:4 F#3+A3+D4:4", i: "strykere" }, { navn: "Melodi", n: LOOPS[2].mel, i: "klarinett" }], paa: ["Trommer"] }) }
  ],
  oppgave: blanding(["NHODQ", "NHBODQA", "NABGORQ", "AGBQNRO", "AGBQNRO"], {
    N: (n, r) => { const L = r.av(LOOPS), t = r.hel(0, 1), i = [r.hel(0, 2), r.hel(0, 2)], k = r.trekk(L4, n < 3 ? 2 : 3), x = k[k.length - 1], uten = k.slice(0, -1), inn = r.sjanse(.55), a = inn ? uten : k, b = inn ? k : uten, o = l => og(L4.filter(y => l.includes(y)).map(y => LSPOR[y])); return { type: "valg", sp: inn ? "Du hører fire takter. Hvilket spor **kommer inn** halvveis?" : "Du hører fire takter. Hvilket spor **forsvinner** halvveis?", hor: loop5(L, t, a, b, i), hortekst: `Takt 1 og 2: ${o(a)}. Takt 3 og 4: ${o(b)}.`, valg: L4, svar: x, hint: "Hør først bare på starten. Er det noe mørkt, noe som slår, noe langt eller en melodi?", losning: inn ? `I takt 3 kom sporet **${x}** inn: ${LSPOR[x]}.` : `I takt 3 forsvant sporet **${x}**. Før det hørte du ${LSPOR[x]}.` }; },
    H: (n, r) => { const v = r.av(BRETT5), bpm = r.av([92, 100, 108]), f = r.sjanse(.5), m = k => ({ bpm, tr: Object.fromEntries(Object.entries({ hihat: "x.x.x.x.x.x.x.x.", basstromme: v[0], skarptromme: v[1] }).map(([a, b]) => [a, b.slice(0, k).repeat(4)])) }), sp = r.sjanse(.6); return { type: "valg", sp: sp ? "Den ene loopen er **klippet feil** og hakker når den starter på nytt. Hvilken?" : "Hvilken loop er klippet **riktig**, så pulsen går jevnt?", hor: f ? [m(16), m(14)] : [m(14), m(16)], hortekst: (f ? [16, 14] : [14, 16]).map((k, i) => `${LYD12[i]}: hver runde varer ${k === 16 ? "fire slag" : "tre og et halvt slag"}.`).join(" "), hornavn: LYD12, valg: LYD12, svar: f === sp ? LYD12[1] : LYD12[0], hint: "Tramp jevnt med foten. Når kommer du ut av takt?", losning: "En loop i 4/4-takt må vare et helt antall slag. Mangler den et halvt slag, kommer neste runde for tidlig." }; },
    B: (n, r) => { const v = r.av(BRETT5.slice(0, n < 4 ? 6 : 10)), bpm = r.av([80, 88, 96]), hh = r.av(["x.x.x.x.x.x.x.x.", "x...x...x...x..."]); return { type: "trommebrett", sp: n < 4 ? "Lag trommeloopen du hører. Hi-haten er ferdig." : "Lag trommeloopen du hører. Hi-haten er ferdig. Hør på basstromma først.", hor: { bpm, tr: Object.fromEntries(Object.entries({ hihat: hh, skarptromme: v[1], basstromme: v[0] }).map(([k, x]) => [k, x.repeat(2)])) }, hortekst: `Rutene er nummerert fra 1 til 16. Basstromma slår i rute ${og([...v[0]].map((c, i) => c === "x" ? String(i + 1) : "").filter(Boolean))}. Skarptromma slår i rute ${og([...v[1]].map((c, i) => c === "x" ? String(i + 1) : "").filter(Boolean))}.`, svar: { skarptromme: v[1], basstromme: v[0] }, start: { hihat: hh }, puls: 4, bpm, hint: "Skarptromma er den lyse, tørre lyden. Den kommer ofte på 2 og 4, altså rute 5 og 13.", losning: `Basstromma: rute ${og([...v[0]].map((c, i) => c === "x" ? String(i + 1) : "").filter(Boolean))}. Skarptromma: rute ${og([...v[1]].map((c, i) => c === "x" ? String(i + 1) : "").filter(Boolean))}.` }; },
    A: (n, r) => { const alle = r.trekk([["Sang", ".xxxx."], ["Trommer", "x.xxxx"], ["Bass", "..xxx."], ["Gitar", "x.x.xx"], ["Synth", "..x.x."], ["Kor", "..x.x."], ["Trommer", "xxxxx."], ["Bass", "xxxxxx"], ["Gitar", ".xxxx."], ["Synth", "xx.x.x"], ["Sang", "..x.x."], ["Kor", "....x."]], 12), R = []; for (const x of alle) if (R.length < (n < 4 ? 4 : 5) && !R.some(y => y[0] === x[0])) R.push(x); const v = r.hel(0, 3), sum = DELER5.map((_, i) => R.filter(x => x[1][i] === "x").length), STED = ["starten", "det første verset", "det første refrenget", "det andre verset", "det andre refrenget", "slutten"], fig = oppsett(R);
      if (v === 0) { const i = r.hel(0, 5); return { type: "tall", sp: `Hvor mange spor spiller i **${STED[i]}**?`, fig, svar: sum[i], enhet: "spor", hint: "Finn kolonnen, og tell de fargede rutene nedover.", losning: `I ${STED[i]} spiller ${sum[i] ? og(R.filter(x => x[1][i] === "x").map(x => x[0].toLowerCase())) : "ingen"}. Det er **${sum[i]}**.` }; }
      if (v === 1) { const i = r.hel(0, 4), inn = R.filter(x => x[1][i] !== "x" && x[1][i + 1] === "x").map(x => x[0]); return { type: "tall", sp: `Hvor mange nye spor kommer inn når låta går fra **${STED[i]}** til **${STED[i + 1]}**?`, fig, svar: inn.length, enhet: "nye spor", hint: "Se etter tomme ruter som blir fargede i neste kolonne.", losning: inn.length ? `${stor1(og(inn.map(x => x.toLowerCase())))} kommer inn. Det er **${inn.length}**.` : "Ingen nye spor kommer inn. Svaret er **0**." }; }
      if (v === 2) { const a = r.av([4, 8]), s = R.map(x => [x[0], [...x[1]].filter(c => c === "x").length]), x = r.av(s); return { type: "tall", sp: `Hver del varer i **${a} takter**. Hvor mange takter spiller ${x[0].toLowerCase()} til sammen?`, fig, svar: x[1] * a, enhet: "takter", hint: `Tell de fargede rutene til ${x[0].toLowerCase()}, og gang med ${a}.`, losning: `${x[1]} deler · ${a} takter = **${x[1] * a} takter**.` }; }
      const maks = Math.max(...sum), topp = sum.map((s, i) => s === maks ? i : -1).filter(i => i >= 0), i = r.av(topp), nei = [0, 1, 2, 3, 4, 5].filter(j => sum[j] < maks); return { type: "valg", sp: "Hvor i låta er det **tettest**, altså flest spor samtidig?", fig, svar: stor1(STED[i]), feil: r.trekk(nei, 3).map(j => stor1(STED[j])), hint: "Tell de fargede rutene i hver kolonne.", losning: `I ${STED[i]} spiller **${maks} spor**. ${maks === R.length ? "Alle er med." : "Det er flest."}` }; },
    G: (n, r) => { const v = r.hel(0, n < 4 ? 1 : 3); if (v === 0) { const a = r.av(n < 3 ? [1, 2, 4] : [2, 4, 8]), g = r.hel(3, 12); return { type: "tall", sp: `En loop varer **${a} ${a === 1 ? "takt" : "takter"}**. Delen skal vare i **${a * g} takter**. Hvor mange ganger må loopen spilles?`, svar: g, enhet: "ganger", hint: "Del lengden på delen på lengden av loopen.", losning: `${a * g} : ${a} = **${g} ganger**.` }; } if (v === 1) { const a = r.av([2, 4, 8]), g = r.hel(3, 9); return { type: "tall", sp: `En loop på **${a} takter** spilles **${g} ganger**. Hvor mange slag blir det i 4/4-takt?`, svar: a * g * 4, enhet: "slag", hint: "Finn antall takter først. Hver takt har fire slag.", losning: `${a} · ${g} = ${a * g} takter, og ${a * g} · 4 = **${a * g * 4} slag**.` }; } if (v === 2) { const [b, s] = r.av([[120, 2], [60, 4], [240, 1], [80, 3]]), t = r.av([4, 8, 12, 16]); return { type: "tall", sp: `Tempoet er **${b} BPM**. Hvor mange sekunder varer **${t} takter** i 4/4-takt?`, svar: s * t, enhet: "sekunder", hint: `${b} slag i minuttet. Hvor mange slag er det i ${t} takter?`, losning: `${t} takter har ${4 * t} slag. Med ${b} slag på 60 sekunder varer hver takt i ${s} ${s === 1 ? "sekund" : "sekunder"}: ${t} · ${s} = **${s * t} sekunder**.` }; } const [a, b, m] = r.av([[2, 3, 6], [3, 4, 12], [4, 6, 12], [2, 5, 10], [3, 5, 15], [4, 5, 20], [6, 8, 24], [4, 10, 20]]); return { type: "tall", sp: `En trommeloop på **${a} takter** og en bassloop på **${b} takter** starter samtidig og går i ring. Etter hvor mange takter starter de **samtidig** igjen?`, svar: m, enhet: "takter", hint: `Skriv opp når hver av dem starter: ${a}, ${2 * a}, ${3 * a} … og ${b}, ${2 * b}, ${3 * b} …`, losning: `Trommene starter hver ${a}. takt og bassen hver ${b}. Det første tallet i begge rekkene er **${m}**.` }; },
    D: (n, r) => DAWD[r.av(["t", "g", "s", "m"])](n, r), O: (n, r) => looO[r.av(["p", "o", "h"])](n, r), R: looR, Q: spm(looQ)
  }),
  rask: raskAv(`
Går i ring # loop
Slag i minuttet # BPM
Beskjeder om toner # MIDI
Hvor fort pulsen går # tempo
Hvem som spiller når # arrangement
Alt smeller inn # drop
Egen linje i programmet # spor
Flytter toner til rutene # kvantisering
Styrken på hvert spor # mikser
Rytmen i bunnen # beat
Mørke toner i bunnen # bass
Binder to deler sammen # overgang`)
});

/* ---------- Musikkens fagord ---------- */
const BMEL5 = ["C4 E4 G4 E4 F4 A4 G4 E4 D4 F4 E4 D4 C4 E4 D4 C4", "G4 E4 G4 C5 A4 F4 A4 G4 E4 D4 E4 G4 F4 E4 D4 C4", "E4 F4 G4 E4 A4 G4 F4 D4 E4 C4 D4 F4 E4 D4 D4 C4", "C5 A4 G4 E4 F4 A4 G4 E4 D4 G4 F4 E4 D4 E4 D4 C4"];
const stige5 = ["pp", "p", "mp", "mf", "f", "ff"], gang5 = (m, f) => m.split(" ").map(f).join(" ");
// [fagord, hva det betyr, lyden, hvordan det høres ut (til den som ikke har lyd)]
const EFF5 = {
  crescendo: ["blir sterkere litt etter litt", m => ({ bpm: 120, n: gang5(m, (t, i) => `${stige5[Math.floor(i / 16 * 6)]} ${t}`) }), "De første tonene er så vidt til å høre. De siste er kraftige. Pulsen er jevn."],
  diminuendo: ["blir svakere litt etter litt", m => ({ bpm: 120, n: gang5(m, (t, i) => `${stige5[5 - Math.floor(i / 16 * 6)]} ${t}`) }), "De første tonene er kraftige. De siste er så vidt til å høre. Pulsen er jevn."],
  accelerando: ["blir raskere litt etter litt", m => ({ bpm: [76, 190], n: m }), "Pulsen begynner som rolig gange og slutter som løping. Styrken er den samme."],
  ritardando: ["blir langsommere litt etter litt", m => ({ bpm: [180, 66], n: m }), "Pulsen begynner som løping og slutter som rolig gange. Styrken er den samme."],
  staccato: ["korte toner med luft imellom", m => ({ bpm: 120, n: gang5(m, t => t + "'") }), "Hver tone er en liten prikk, og det er stille mellom dem. Pulsen og styrken er jevn."]
};
const EFFH = "Hør på starten og slutten. Er det styrken, farten eller lengden på tonene som skiller seg ut?";
const STYRO = [["pp", "pianissimo", "svært svakt"], ["p", "piano", "svakt"], ["mp", "mezzopiano", "middels svakt"], ["mf", "mezzoforte", "middels sterkt"], ["f", "forte", "sterkt"], ["ff", "fortissimo", "svært sterkt"]], TEMPOO = [["largo", "svært langsomt"], ["andante", "som rolig gange"], ["allegro", "raskt"], ["presto", "svært raskt"]];
const begO = begreper(`
klangfarge # det som gjør at to instrumenter høres ulike ut på samme tone # 12345
dynamikk # hvor sterkt eller svakt musikken spilles
tempo # hvor fort pulsen går
melodi # rekken av toner som du kan nynne
harmoni # hvordan toner klinger sammen i akkorder
rytme # mønsteret av korte og lange lyder
puls # de jevne slagene du kan gå i takt med
form # hvordan delene i musikken er satt sammen
motiv # en kort idé som kommer igjen # 2345
kontrast # tydelig forskjell mellom to deler # 2345
legato # toner som er bundet sammen
staccato # korte toner med luft imellom
ostinat # et lite mønster som gjentas hele tiden # 2345
unisont # at alle synger eller spiller samme melodi # 345
solo # at én musiker spiller eller synger alene
arrangement # planen for hvem som spiller hva, og når # 345
virkemiddel # noe musikeren bruker for å få til en bestemt virkning # 345
interpretasjon # hvordan en musiker tolker og former et stykke # 45`);
const begK = kurvene(["Tid", "Styrke", "Klang"], `
0 # tempo # Tempo er hvor fort pulsen går.
0 # rytme # Rytme er korte og lange lyder.
0 # allegro # Allegro betyr raskt.
0 # accelerando # Musikken blir raskere.
0 # pause # Pausen er stillhet som varer en viss tid.
0 # andante # Andante er som rolig gange. # 345
1 # forte # Forte betyr sterkt.
1 # piano (som fagord) # Piano betyr svakt på italiensk.
1 # crescendo # Musikken blir sterkere.
1 # diminuendo # Musikken blir svakere.
1 # fortissimo # Fortissimo betyr svært sterkt. # 345
2 # hvilke instrumenter som er med # Hvert instrument har sin klangfarge.
2 # mørk eller lys stemme # Det er et trekk ved klangen.
2 # hes og ru gitarlyd # Forsterkeren endrer klangfargen.
2 # mange stemmer eller bare én # Vi sier at klangen er tett eller tynn.
2 # demper i trompeten # Demperen gir trompeten en annen klangfarge. # 345`, { sp: "Hva handler ordet om?", en: t => `Hva handler dette om?\n\n**${stor1(t)}**`, alle: k => `Velg alt som handler om **${lit(k)}**.`, hint: "Tid er fort, sakte, langt og kort. Styrke er sterkt og svakt. Klang er hvordan det høres ut." });
const begQ = lesQ(`
12 # Hva er det beste fagordet for at musikken er **sterk**? # Forte # Legato|Allegro|Unisont # Forte er italiensk. Det motsatte er piano. # Hele navnet på pianoet er pianoforte: svakt og sterkt.
12 # Hva betyr det at et stykke er spilt **legato**? # Tonene er bundet sammen # Tonene er korte og prikkete|Tonene blir sterkere hele tiden|Tonene spilles av alle samtidig # Tenk på å gli over isen i stedet for å hoppe. # Glir eller hopper tonene?
12 # En fiolin og en fløyte spiller nøyaktig samme tone. Hva er forskjellen? # Klangfargen # Tonehøyden|Tempoet|Takten # Klangfargen gjør at vi kjenner igjen instrumenter og stemmer. # Hvordan kan du høre hvem som ringer deg?
12 # Hvorfor er mange musikkord på **italiensk**? # Mange tidlige noter ble trykt i Italia # Italienere er de eneste som kan spille|Italiensk er lettere enn alle språk|Det er bestemt i en norsk lov # Ordene spredte seg med notene, og i dag forstår musikere over hele verden dem. # Hvor bodde Vivaldi?
123 # Hvilken setning bruker fagord riktig? # Tempoet øker, og dynamikken går fra piano til forte # Tempoet blir sterkere, og dynamikken går fortere|Klangfargen går i tre firedels takt hele veien|Pulsen er i dur, og melodien er allegro og blå # Tempo er fart, og dynamikk er styrke. # Finn ut hva hvert ord handler om.
123 # Hva er et **virkemiddel** i musikk? # Noe som brukes for å få til en virkning # Et verktøy for å reparere fioliner|Et annet ord for alle notene|Navnet på en som øver mye # For eksempel kan en plutselig pause gjøre oss spente. # Del opp ordet: virke og middel.
123 # Du skal gi en gruppe tilbakemelding. Hva hjelper dem mest? # «Slutten ble tydelig da dere spilte svakere» # «Det var bra, på en måte, liksom, synes jeg»|«Dere burde heller spille en helt annen låt»|«Jeg likte den ene av dere bedre enn de andre» # Den sier både hva de gjorde, og hvilken virkning det hadde. # Hvilken kan de lære noe av?
123 # Hva er forskjellen på **puls** og **rytme**? # Pulsen er jevn, rytmen varierer # Pulsen er sterk, og rytmen er svak|Rytmen er jevn, og pulsen varierer|Det er to ord for det samme # Klapp rytmen til en sang mens du tramper pulsen. # Hva gjør foten, og hva gjør hendene?
234 # «Verset er tynt, og refrenget er tett.» Hva betyr det? # Flere spiller samtidig i refrenget # Refrenget har mindre skrift på arket|Verset er kortere enn refrenget|Refrenget er i en trangere sal # Vi snakker om hvor mange lag musikken har. # Tenk på lag i en kake.
234 # Hva beskriver **arbeidsprosessen** til en gruppe? # «Vi prøvde tre slutter og valgte den korteste» # «Låta varer i to minutter og er i moll»|«Trommene er sterkere i det siste refrenget»|«Publikum klappet da vi var ferdige» # Prosessen er det som skjedde på veien. Resultatet er det ferdige stykket. # Hva gjorde de underveis?
234 # Du vil at slutten skal kjennes **rolig**. Hvilke virkemidler passer? # Ritardando og diminuendo # Accelerando og crescendo|Staccato og fortissimo|Presto og mange nye lag # Langsommere og svakere gir følelsen av å lande. # Hvilke ord betyr langsommere og svakere?
234 # Hva er en presis måte å beskrive en overraskelse i musikken på? # «Etter en lang pause kommer en akkord i forte» # «Plutselig skjer det noe som er skikkelig rart»|«Det er veldig fint, og så er det enda finere»|«Midt i er den delen som jeg liker best» # Den sier hva som skjer, i hvilken rekkefølge og hvor sterkt. # Hvilken kan en musiker spille etter?
345 # Hvorfor er det nyttig at vi har **felles fagord**? # Da kan vi snakke presist om det vi hører # Da slipper vi å høre på musikken først|Da vet vi hvilken musikk som er best|Da blir alle enige om hva som er fint # Ordene løser ikke hva du skal mene, men de gjør det lettere å forklare det. # Hva skjer når to snakker om «det der i midten»?
345 # To elever hører samme stykke. Én sier «largo», og én sier «allegro». Hva bør de gjøre? # Finne pulsen sammen og telle # Velge det ordet som høres finest ut|Spørre hvem som er eldst av dem|Skru opp volumet til de er enige # Tempo kan måles i slag i minuttet. Smak kan ikke måles slik. # Er det noe man kan måle?
345 # Hva bør stå i en logg om eget arbeid med en låt? # Hva vi endret, og hvorfor # Bare hvem som var flinkest i dag|Bare hvor lenge pausen varte|Alle tonene vi ikke brukte # Da kan dere se hvilke valg som gjorde låta bedre. # Hva har dere bruk for neste gang?
45 # «Musikken er trist fordi den er i moll.» Hva er en god innvending? # Mange glade danselåter går i moll # Moll finnes bare i triste filmer|Alle låter i moll er langsomme|Moll er det samme som svakt # Tempo, rytme og tekst betyr også mye. Et fagord forklarer ikke alt alene. # Kjenner du en glad låt i moll?`, "Prøv å si det med egne ord først.");
const begS = lesP(`
12 # Forte betyr sterkt # Forte betyr raskt
12 # Piano kan bety svakt # Piano betyr alltid et instrument
12 # Staccato er korte toner # Staccato er lange, bundne toner
12 # Tempo er hvor fort musikken går # Tempo er hvor sterkt musikken spilles
123 # I et crescendo blir musikken sterkere # I et crescendo blir musikken raskere
123 # Klangfarge skiller en fløyte fra en trompet # Klangfarge er fargen på instrumentet
123 # Et motiv er en kort musikalsk idé # Et motiv er et bilde av musikeren
234 # Unisont betyr at alle synger det samme # Unisont betyr at alle synger ulikt`);
femte({
  id: "mu5-begreper", navn: "Snakk om musikk med fagord", ikon: "💬", kap: "Lytte og fortelle", om: "Dynamikk, tempo, klang og form: ord som gjør at andre skjønner hva du hører.", former: 5,
  forklar: () => [
    { t: "Hør den samme melodien på fire måter. Prøv å si hva som er annerledes **før** du leser videre.\n\nDet er ikke lett uten ord!", f: F.lyder(["staccato", "crescendo", "accelerando", "ritardando"].map(k => ({ ...EFF5[k][1](BMEL5[0]), i: "klarinett" })), { navn: ["1", "2", "3", "4"] }) },
    { t: "Her er ordene:\n\n1. **staccato**: korte toner\n2. **crescendo**: sterkere og sterkere\n3. **accelerando**: raskere og raskere\n4. **ritardando**: langsommere og langsommere\n\nOrdene er italienske, og musikere over hele verden bruker dem." },
    { t: "**Dynamikk** er styrken. Fra svakest til sterkest: **pp, p, mp, mf, f, ff**.\n\n*Piano* betyr svakt, og *forte* betyr sterkt. *Mezzo* betyr middels, og *-issimo* betyr svært.", f: F.lyd({ bpm: 100, i: "strykere", n: "pp C4 E4 G4 r:1 p C4 E4 G4 r:1 mf C4 E4 G4 r:1 ff C4 E4 G4 r:1" }, { t: "pp, p, mf, ff" }) },
    { t: "**Klangfarge** er det som skiller to instrumenter på samme tone. Lys, mørk, myk, hes, sprø: her er alle vanlige adjektiver gode.", f: F.lyder(["floyte", "trompet", "cembalo", "cello"].map(i => ({ bpm: 90, i, n: "G4 A4 H4 G4:2" })), { navn: ["Fløyte", "Trompet", "Cembalo", "Cello"] }) },
    { t: "**Trikset:** si først **hva** du hører, og så hvilken **virkning** det har.\n\n«Trommene stopper i to takter. Da blir jeg spent på hva som kommer.»\n\n**Vanlig feil:** bare å si at det var fint eller kjedelig. Da vet ingen hva du mener." },
    { t: "Fagordene hjelper også når dere **lager** musikk. «Kan vi ta et ritardando på slutten?» er lettere å spille etter enn «kan vi gjøre det der litt mer sånn?».\n\nSkriv ned hva dere endret, og hvorfor." },
    { t: "Din tur: velg en låt du liker, og hør på ett minutt av den. Skriv tre setninger: én om **tempo**, én om **dynamikk** og én om **klangfarge**.\n\nLes dem for noen. Kan de se låta for seg?" }
  ],
  oppgave: blanding(["EOKSQ", "EOKSQRF", "EFKOQRS", "FEOQRK", "FEQORK"], {
    E: (n, r) => { const k = r.av(Object.keys(EFF5)), m = r.av(BMEL5), i = r.av(["klarinett", "fiolin", "vibrafon", "floyte", "trompet"]), f = r.trekk(Object.keys(EFF5).filter(x => x !== k), 3); if (n < 3 && r.sjanse(.5)) return { type: "valg", sp: "Hva skjer i denne melodien?", hor: { ...EFF5[k][1](m), i }, hortekst: EFF5[k][2], svar: k === "staccato" ? "Tonene er korte, med luft imellom" : "Den " + EFF5[k][0], feil: f.map(x => x === "staccato" ? "Tonene er korte, med luft imellom" : "Den " + EFF5[x][0]), hint: EFFH, losning: `Dette heter **${k}**: ${k === "staccato" ? "" : "musikken "}${EFF5[k][0]}.` }; return { type: "valg", sp: "Hvilket fagord passer til det du hører?", hor: { ...EFF5[k][1](m), i }, hortekst: EFF5[k][2], svar: k, feil: f, hint: EFFH, losning: `Det er **${k}**: ${k === "staccato" ? "" : "musikken "}${EFF5[k][0]}.` }; },
    F: (n, r) => { const m = r.av(BMEL5).split(" "), i = r.av([["floyte", "En fløyte"], ["fiolin", "En fiolin"], ["klarinett", "En klarinett"], ["trompet", "En trompet"]]), rask = r.sjanse(.5), st = r.sjanse(.5), dyn = r.av(["crescendo", "diminuendo", "ingen"]), solo = r.sjanse(.5), g = l => l.map((t, j) => `${dyn === "ingen" ? (j ? "" : "mf ") : stige5[dyn === "crescendo" ? Math.floor(j / l.length * 6) : 5 - Math.floor(j / l.length * 6)] + " "}${t}${st ? "'" : ""}`).join(" "), bpm = rask ? 184 : 54, l = m.slice(0, rask ? 16 : 8), spor = [{ n: g(l), i: i[0] }]; if (!solo) spor.push({ n: Array.from({ length: l.length / 4 }, (_, j) => ["C3+G3:4", l.length > 8 ? "F3+C4:4" : l[7] === "D4" ? "F3+C4:2 G3+D4:2" : "F3+C4:2 C3+G3:2", "G3+D4:4", "C3+G3:4"][j]).join(" "), i: "cello", s: .5 }); return { type: "fyll", sp: "Gjør beskrivelsen ferdig, så den passer til det du hører.", hor: { bpm, spor }, hortekst: `${i[1]}${solo ? " alene" : " med en cello under"}. ${rask ? "Pulsen er som når du løper." : "Pulsen er mye langsommere enn når du går."} ${st ? "Tonene er korte, med luft imellom." : "Tonene henger sammen."} ${dyn === "ingen" ? "Styrken er den samme hele tiden." : dyn === "crescendo" ? "Den begynner som en hvisking og ender kraftig." : "Den begynner kraftig og ender som en hvisking."}`, tekst: `${i[1]} spiller ${solo ? "[solo|med komp]" : "[med komp|solo]"}. Tempoet er ${rask ? "[presto|largo]" : "[largo|presto]"}, og tonene er ${st ? "[staccato|legato]" : "[legato|staccato]"}.${dyn === "ingen" ? "" : ` Dynamikken forandrer seg i et ${dyn === "crescendo" ? "[crescendo|diminuendo]" : "[diminuendo|crescendo]"}.`}`, hint: "Presto er svært raskt, og largo er svært langsomt. Legato er bundet, og staccato er kort.", losning: `${solo ? "Bare ett instrument er med: solo." : "Et annet instrument følger med under: komp."} ${rask ? "Raskt: presto." : "Langsomt: largo."} ${st ? "Korte toner: staccato." : "Bundne toner: legato."}${dyn === "ingen" ? "" : dyn === "crescendo" ? " Sterkere og sterkere: crescendo." : " Svakere og svakere: diminuendo."}` }; },
    R: (n, r) => { if (r.sjanse(.35)) return { type: "rekke", sp: `Sett tempoordene i rekkefølge fra **${n % 2 ? "raskest til langsomst" : "langsomst til raskest"}**.`, svar: (l => n % 2 ? l.slice().reverse() : l)(r.trekk([0, 1, 2, 3], r.hel(3, 4)).sort((a, b) => a - b).map(x => TEMPOO[x][0])), hint: "Andante er som rolig gange.", losning: TEMPOO.map(x => `**${stor1(x[0])}:** ${x[1]}`).join("\n") }; const l = r.trekk([0, 1, 2, 3, 4, 5], n < 4 ? 4 : 5).sort((a, b) => a - b), o = r.sjanse(.5), sp = r.sjanse(.5); return { type: "rekke", sp: `Sett styrkegradene i rekkefølge fra **${sp ? "svakest til sterkest" : "sterkest til svakest"}**.`, svar: (sp ? l : l.slice().reverse()).map(x => STYRO[x][o ? 0 : 1]), hint: "Piano er svakt, forte er sterkt, og mezzo betyr middels.", losning: l.map(x => `**${STYRO[x][0]}** (${STYRO[x][1]}): ${STYRO[x][2]}`).join("\n") }; },
    O: (n, r) => begO[r.av(["p", "o", "h"])](n, r), K: (n, r) => begK[r.av(["s", "v", "f"])](n, r), S: sanne(begS, "Tenk på hva ordet betyr på italiensk."), Q: spm(begQ)
  }),
  rask: raskAv(`
Sterkt # forte
Svakt # piano
Svært sterkt # fortissimo
Svært svakt # pianissimo
Blir sterkere # crescendo
Blir svakere # diminuendo
Blir raskere # accelerando
Blir langsommere # ritardando
Korte, adskilte toner # staccato
Bundne toner # legato
Raskt tempo # allegro
Svært langsomt # largo
Som rolig gange # andante
Alene # solo
Alle samme melodi # unisont
Gjentatt mønster # ostinat`)
});

/* ---------- Musikk i film ---------- */
const SCENE5 = {
  jakt: ["En vill jakt gjennom byen", ["En biljakt over taket på et parkeringshus", "Noen løper for å rekke det siste toget"], "Raskt. Trommer uten stopp, og en mørk tone som hamrer i åttedeler.", m => ({ bpm: 160, spor: [{ n: `${m}2:.5 `.repeat(12) + `${{ A: "C3", D: "F3", E: "G3" }[m]}:.5 `.repeat(2) + `${m}2:.5 `.repeat(2), i: "strykebass", s: .9 }, { n: { A: "A3+C4+E4:1' r:2.5 A3+C4+E4:.5' r:4", D: "A3+D4+F4:1' r:2.5 A3+D4+F4:.5' r:4", E: "G3+H3+E4:1' r:2.5 G3+H3+E4:.5' r:4" }[m], i: "messing", s: .7 }], tr: { hihat: "xxxxxxxxxxxxxxxx".repeat(2), basstromme: "x...x...x...x...".repeat(2), skarptromme: "....x.......x.x.".repeat(2) } })],
  kjeller: ["Noen lister seg ned i en mørk kjeller", ["En lommelykt slukner i en hule", "En dør går sakte opp av seg selv"], "Svakt og langsomt. Dype toner som ligger tett, med lange pauser. Så en lys, ensom tone.", m => ({ bpm: 60, spor: [{ n: { A: "p A2:2 Bb2:2 A2:2 r:2", D: "p D3:2 Eb3:2 D3:2 r:2", E: "p E2:2 F2:2 E2:2 r:2" }[m], i: "kontrabass", s: 1 }, { n: { A: "r:6 p E6:.5 Eb6:1.5", D: "r:6 p A5:.5 Ab5:1.5", E: "r:6 p H5:.5 Bb5:1.5" }[m], i: "klokkespill", s: .6 }] })],
  tur: ["En solfylt sykkeltur", ["To venner spiser is på stranda", "En hundevalp leker i en hage"], "Lett og hoppende i dur. En lys fløyte og knipsede strenger.", m => ({ bpm: 126, spor: [{ n: { A: "C#5:.5' E5:.5' A5' E5:.5' F#5:.5' E5' D5:.5' C#5:.5' H4' A4:2", D: "F#5:.5' A5:.5' D6' A5:.5' H5:.5' A5' G5:.5' F#5:.5' E5' D5:2", E: "G#4:.5' H4:.5' E5' H4:.5' C#5:.5' H4' A4:.5' G#4:.5' F#4' E4:2" }[m], i: "floyte" }, { n: { A: "A3 C#4+E4 E3 C#4+E4 E3 G#3+D4 A3 C#4+E4", D: "D3 F#3+A3 A2 F#3+A3 A2 C#3+G3 D3 F#3+A3", E: "E3 G#3+H3 H2 G#3+H3 H2 D#3+A3 E3 G#3+H3" }[m], i: "knips", s: .7 }] })],
  avskjed: ["To venner tar farvel på en stasjon", ["Et tomt hus der noen bodde før", "En gammel mann ser på et bilde fra ungdommen"], "Langsomt i moll. En cello synger lange toner over myke strykere.", m => ({ bpm: 58, spor: [{ n: { A: "A3:1.5 H3:.5 C4 A3 E3:2 A3:2", D: "D3:1.5 E3:.5 F3 D3 A2:2 D3:2", E: "E3:1.5 F#3:.5 G3 E3 H2:2 E3:2" }[m], i: "cello" }, { n: { A: "C4+E4+A4:4 H3+E4+G4:2 C4+E4+A4:2", D: "F4+A4+D5:4 E4+A4+C5:2 F4+A4+D5:2", E: "G3+H3+E4:4 F#3+H3+D4:2 G3+H3+E4:2" }[m], i: "strykere", s: .45 }] })],
  seier: ["Heltene kommer hjem etter seieren", ["En pokal løftes over hodet", "Et romskip lander trygt mens alle jubler"], "Sterkt og stolt i dur. Trompeter i store hopp oppover, med pauker.", m => ({ bpm: 104, spor: [{ n: { A: "f E4:.75 E4:.25 A4:1 E5:2 | D5:.5 C#5:.5 H4:.5 C#5:.5 A4:2", D: "f A4:.75 A4:.25 D5:1 A5:2 | G5:.5 F#5:.5 E5:.5 F#5:.5 D5:2", E: "f H4:.75 H4:.25 E5:1 H5:2 | A5:.5 G#5:.5 F#5:.5 G#5:.5 E5:2" }[m], i: "trompet" }, { n: { A: "f A3+C#4+E4:4 E3+G#3+H3:2 A3+C#4+E4:2", D: "f D3+F#3+A3:4 A3+C#4+E4:2 D3+F#3+A3:2", E: "f E3+G#3+H3:4 H3+D#4+F#4:2 E3+G#3+H3:2" }[m], i: "messing", s: .6 }, { n: { A: "A2 r A2 A2 E3:2 A2:2", D: "D3 r D3 D3 A2:2 D3:2", E: "E3 r E3 E3 H2:2 E3:2" }[m], i: "pauker" }] })]
};
const SCH = "Lytt etter tempo, styrke, dur eller moll, og om klangen er lys eller mørk.", scenen = (r, k) => r.av([SCENE5[k][0], ...SCENE5[k][1]]);
// Ledemotiver: rytmen og konturen er kjennetegnet, og motivet kan flyttes og få nytt instrument
const LEDE = { Helten: ["C4:.5 G4:.5 C5:2", "to korte og en lang, med hopp oppover", "trompet"], Skurken: ["C4:1.5 Db4:.5 C4:2", "lang, kort, lang, og bare et halvt trinn", "fagott"], Hunden: ["C5:.5' A4:.5' C5:.5' A4:.5' G4'", "fire korte som hopper ned og opp, og én til", "klarinett"], Dronningen: ["E4 D4 C4 G4:2", "tre like lange nedover og et hopp opp til en lang", "cello"] };
const flyttN = (s, k) => s.replace(/([A-H][#b]?-?\d)/g, t => F.mus.tone(F.mus.midi(t) + k)), LEDK = Object.keys(LEDE);
const okt1 = (t, k) => t.replace(/\d$/, d => +d + k);
// Spenningskurver
const KURV5 = { "stiger jevnt": [[0, 0], [1, 1]], "synker jevnt": [[0, 1], [1, 0]], "stiger og synker igjen": [[0, 0], [.5, 1], [1, 0]], "er lav og smeller til slutt": [[0, .08], [.8, .08], [.86, 1], [1, 1]], "er høy, faller og blir høy igjen": [[0, 1], [.5, 0], [1, 1]] };
const kurveP = k => { const p = KURV5[k], y = v => (82 - v * 66).toFixed(1), x = u => (14 + u * 292).toFixed(1); return `<svg viewBox="0 0 320 96" role="img" aria-label="En kurve som ${k}" style="width:100%;max-width:340px"><rect x="1" y="3" width="318" height="90" rx="8" fill="var(--kort)" stroke="var(--svak)" stroke-width="1.5"/><path d="M${p.map(([u, v]) => x(u) + " " + y(v)).join("L")}" fill="none" stroke="var(--rod)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`; };
const kurveV = (k, u) => { const p = KURV5[k]; for (let i = 1; i < p.length; i++) if (u <= p[i][0]) { const a = p[i - 1], b = p[i]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); } return p[p.length - 1][1]; };
const kurveL = (k, i, g = "A") => ({ bpm: 108, spor: [{ i, n: Array.from({ length: 16 }, (_, j) => { const v = kurveV(k, (j + .5) / 16); return `${stige5[Math.min(5, Math.floor(v * 6))]} ${okt1({ A: ["A3", "C4", "E4", "C4"], D: ["D4", "F4", "A4", "F4"], E: ["E4", "G4", "H4", "G4"] }[g][j % 4], v > .66 ? 1 : 0)}`; }).join(" ") }] });
const KURVT = { "stiger jevnt": "Begynner svakt og mørkt og ender sterkt og lyst.", "synker jevnt": "Begynner sterkt og lyst og ender svakt og mørkt.", "stiger og synker igjen": "Svakt først, sterkest i midten og svakt til slutt.", "er lav og smeller til slutt": "Svakt nesten hele tiden. De tre siste tonene er kraftige.", "er høy, faller og blir høy igjen": "Sterkt først, svakest i midten og sterkt til slutt." };
const filK = kurvene(["Figurene hører den også", "Bare publikum hører den"], `
0 # en radio som står på i kjøkkenet # Radioen er inne i rommet.
0 # et band som spiller på festen i filmen # Bandet er med i scenen.
0 # en figur som plystrer på vei hjem # Figuren lager lyden selv.
0 # mobilen som ringer med en melodi # Figuren tar opp telefonen.
0 # en gatemusikant som hovedpersonen stopper ved # Musikanten er med i historien.
0 # korpset som går i tog 17. mai i filmen # Korpset er i gata.
1 # strykere som blir sterkere når skurken nærmer seg # Det står ikke noe orkester i bakgaten.
1 # en trist cello mens to venner tar farvel # Celloen er lagt på etterpå.
1 # trommer som følger en biljakt # Ingen i bilene hører trommene.
1 # et helt orkester midt ute i ørkenen # Musikken hører til fortellingen, ikke stedet.
1 # en melodi under rulleteksten på slutten # Historien er ferdig.
1 # et lite motiv hver gang helten har en idé # Det forteller oss noe om figuren.`, { sp: "Hvem hører musikken?", en: t => `Hvem hører denne musikken?\n\n**${stor1(t)}**`, alle: (k, i) => i ? "Hvilken musikk hører **bare publikum**?" : "Hvilken musikk hører også **figurene i filmen**?", hint: "Kommer lyden fra noe som finnes i scenen?" });
const filO = begreper(`
ledemotiv # en liten melodi som hører til en figur, et sted eller en idé
filmmusikk # musikk som er laget eller valgt til en film
lydeffekt # en enkelt lyd, som en dør som smeller
stemning # følelsen en scene gir oss
kontrast # når musikk og bilde sier hver sin ting
tittelmelodi # låta vi kjenner igjen serien på
komponist # den som lager musikken
klimaks # det mest spennende stedet i historien # 345
bakgrunnslyd # det vi hører rundt figurene, som vind og trafikk # 2345`);
const filQ = lesQ(`
12 # Hva gjør musikken i en film? # Den hjelper oss å føle noe # Den gjør skjermen lysere|Den forteller hva billetten koster|Den gjør filmen kortere # Prøv å se en spennende scene uten lyd. Er den like skummel? # Tenk på en spennende scene uten lyd.
12 # Hva er et **ledemotiv**? # En melodi som hører til en figur # En plakat med navnet på skuespillerne|En regel for hvor man skal sitte|Et kamera som følger etter helten # Når du hører melodien, tenker du på figuren, også når den ikke er i bildet. # Kan en figur ha sin egen melodi?
12 # Hvordan hørte folk musikk til **stumfilmer** på kino for hundre år siden? # Noen spilte direkte i salen # Musikken kom fra mobilen deres|Skuespillerne sang fra lerretet|Alle hadde med seg en radio # Ofte var det en pianist, og på store kinoer et helt orkester. # Filmene hadde ikke lyd selv.
12 # Hva kan **stillhet** gjøre i en film? # Den kan gjøre oss spente # Den gjør at filmen stopper|Den betyr alltid at noe er galt med lyden|Den gjør at bildet blir borte # Når musikken forsvinner, lurer vi på hva som skal skje. # Hva tenker du når alt plutselig blir stille?
123 # Hvorfor blir en scene ofte skumlere av **dype, svake toner**? # Vi aner at noe er på vei # Dype toner er alltid spilt feil|Vi hører dem ikke i det hele tatt|Dype toner får lyset til å slukne # Lyden av noe stort og ukjent gjør oss på vakt. # Hva lager dype lyder i naturen?
123 # Den samme scenen vises med glad og med skummel musikk. Hva skjer? # Vi tror historien handler om noe annet # Vi ser nøyaktig den samme historien|Bildene blir spilt av mye raskere|Figurene sier helt andre ord # Musikken gir oss et hint om hva vi skal vente oss. # Hva tror du skal skje i hver av dem?
123 # Når bør komponisten vanligvis lage musikken som skal passe helt til bildene? # Etter at scenen er klippet # Før noen har fått ideen til filmen|Mens publikum sitter i salen|Når filmen er gått av kino # Da vet komponisten hvor lang scenen er, og når ting skjer. Noen ganger lages temaer tidligere. # Hva må komponisten vite om scenen?
234 # En dør smeller, og akkurat da kommer et slag fra paukene. Hva oppnår de med det? # Smellet virker større # Vi hører ikke at døra smeller|Døra ser ut til å være åpen|Scenen blir roligere enn den var # Musikk og bilde treffer samtidig, og da forsterker de hverandre. # Hva skjer når to ting treffer på likt?
234 # Glad musikk spilles mens alt går galt for hovedpersonen. Hvorfor kan det være et godt valg? # Kontrasten kan bli morsom eller vond # Publikum merker aldri at det er musikk|Glad musikk er billigere å spille inn|Det er forbudt med trist musikk i film # Når musikk og bilde sier hver sin ting, begynner vi å tenke. # Hva skjer når to ting ikke passer sammen?
234 # Skurkens ledemotiv høres svakt mens alle ler på en fest. Hva forteller det oss? # At skurken kan være i nærheten # At skurken er blitt snill og har gått hjem|At festen snart får god mat på bordet|At lydteknikeren har gjort en feil # Publikum vet mer enn figurene. Det gjør scenen spennende. # Hvem hører motivet, og hvem gjør det ikke?
234 # Hvordan kan komponisten vise at en figur er blitt **eldre og tristere**? # Spille motivet langsommere og i moll # Spille motivet baklengs og dobbelt så fort|Slutte å bruke musikk om figuren|Skrive navnet på figuren i notene # Vi kjenner fortsatt igjen melodien, men den har fått en ny farge. # Kan et motiv forandre seg uten å bli borte?
345 # Hvordan vet du at det er **musikken** og ikke bildene som gjør deg redd? # Se scenen en gang til uten lyd # Se scenen en gang til med mer lys|Spør om skuespilleren var redd|Se på klokka mens scenen varer # Når du bytter ut bare én ting, ser du hva den tingen gjør. # Hva må du endre, og hva må være likt?
345 # Hvorfor velger noen filmskapere å bruke en **kjent låt** i stedet for ny musikk? # Låta har minner og stemning med seg # Kjente låter er alltid gratis å bruke|Da trenger de ingen skuespillere|Ny musikk kan ikke spilles inn # De må be om lov og ofte betale for å bruke den. # Hva skjer inni deg når du hører noe kjent?
345 # Kan musikk i film **lure** oss? # Ja, den kan få oss til å mistro en som er snill # Nei, musikk kan bare fortelle sannheten|Nei, for vi legger aldri merke til den|Ja, men bare hvis filmen er i svart-hvitt # Derfor er det lurt å spørre: hva ser jeg, og hva er det musikken som sier? # Tenk på en film der en figur viste seg å være snill likevel.
45 # 118 personer så den samme scenen, noen med vemodig og noen med urolig musikk. Hva viste forsøket? # De forsto scenen ulikt # Alle hadde glemt musikken|Ingen likte scenen uten bilder|Musikken gjorde scenen lengre # Med vemodig musikk følte folk med hovedpersonen og syntes stedet var koselig. Med urolig musikk ble det nesten motsatt. # Bildene var helt like. Hva var ikke likt?
45 # I et spill forandrer musikken seg etter hva **du** gjør. Hvordan er det mulig? # Lag av musikk slås av og på underveis # En komponist sitter og ser på deg hele tiden|Musikken er helt tilfeldig fra gang til gang|Spillet leser tankene dine med kamera # Når fienden kommer nær, legges trommene til. Når du er trygg, forsvinner de. # Tenk på loops og spor.
45 # Hva er en god grunn til å la en viktig scene være **uten musikk**? # Vi må selv kjenne etter hva vi føler # Musikk er ikke lov i viktige scener|Da slipper publikum å høre etter|Da rekker de flere scener på samme tid # Stillhet kan være et like sterkt virkemiddel som et helt orkester. # Hva gjør stillheten med deg?`, "Tenk på hva du hører, og hva du ser.");
femte({
  id: "mu5-film", navn: "Musikk i film", ikon: "🎬", kap: "Lytte og fortelle", om: "Hvordan musikken gjør oss redde, glade og spente, uten et eneste ord.", former: 5,
  forklar: () => [
    { t: "Tenk deg dette: **En dør går sakte opp.**\n\nHør to utgaver av musikken. Hva tror du er bak døra i den første? Og i den andre?", f: F.lyder([SCENE5.kjeller[3]("A"), SCENE5.tur[3]("D")], { navn: ["Musikk 1", "Musikk 2"] }) },
    { t: "Bildet var helt likt. Bare **musikken** var ny.\n\nMusikk gir oss en stemning og et hint om hva som kommer. Virkemidlene er **tempo, styrke, dur og moll, lyst og mørkt**, og **stillhet**." },
    { t: "Hør tre scener. Prøv å si hvilke virkemidler som er brukt, før du går videre.", f: F.lyder([SCENE5.jakt[3]("A"), SCENE5.avskjed[3]("A"), SCENE5.seier[3]("D")], { navn: ["Jakten", "Avskjeden", "Seieren"] }) },
    { t: "Et **ledemotiv** er en liten melodi som hører til en figur. Da kan musikken fortelle hvem som kommer, før vi ser det.\n\nHør motivene til en helt og en skurk.", f: F.lyder([{ bpm: 100, i: "trompet", n: LEDE.Helten[0] + " " + LEDE.Helten[0] }, { bpm: 72, i: "fagott", n: flyttN(LEDE.Skurken[0] + " " + LEDE.Skurken[0], -12) }], { navn: ["Helten", "Skurken"] }) },
    { t: "Noen ganger hører **figurene** musikken også: en radio på kjøkkenet, eller et band på en fest.\n\nAndre ganger er det **bare vi** som hører den. Det står jo ikke noe orkester i bakgaten!" },
    { t: "**Trikset** når du vil finne ut hva musikken gjør: se scenen uten lyd, og så en gang til med lyd.\n\n**Vanlig feil:** å tro at musikken alltid gjør det samme som bildet. Glad musikk til noe trist kan være sterkere." },
    { t: "Din tur: velg en kort scene fra en film du kjenner, og skru av lyden. Nynn eller spill din egen musikk til den, først skummelt og så glad.\n\nFortell noen hvordan historien forandret seg." }
  ],
  oppgave: blanding(["SKQOM", "SMKQOH", "MSUKQHO", "MUHQTSK", "MUTQHSO"], {
    S: (n, r) => { const k = r.av(Object.keys(SCENE5)), m = r.av(["A", "D", "E"]), f = r.trekk(Object.keys(SCENE5).filter(x => x !== k), n < 3 ? 2 : 3); return { type: "valg", sp: "Hvilken scene passer musikken **best** til?", hor: SCENE5[k][3](m), hortekst: SCENE5[k][2], svar: scenen(r, k), feil: f.map(x => scenen(r, x)), hint: SCH, losning: `${SCENE5[k][2]} Derfor passer den best til: **${lit(SCENE5[k][0])}** og scener som ligner.` }; },
    H: (n, r) => { const [a, b] = r.trekk(Object.keys(SCENE5), 2), m = r.av(["A", "D", "E"]), f = r.sjanse(.5); return { type: "valg", sp: `Scenen er: **${lit(scenen(r, a))}**.\n\nHvilken musikk ville støttet scenen best?`, hor: (f ? [a, b] : [b, a]).map(x => SCENE5[x][3](m)), hortekst: (f ? [a, b] : [b, a]).map((x, i) => `${LYD12[i]}: ${SCENE5[x][2]}`).join(" "), hornavn: LYD12, valg: LYD12, svar: f ? LYD12[0] : LYD12[1], hint: SCH, losning: `${SCENE5[a][2]} Det støtter scenen. Den andre musikken kunne gitt en **kontrast**, og da hadde vi forstått scenen annerledes.` }; },
    M: (n, r) => { const l = r.trekk(LEDK, n < 3 ? 2 : 3), x = r.av(l), ny = r.av(["strykere", "horn", "vibrafon", "trekkspill", "gitar"]), k = r.av([-5, -3, 2, 4, 5]), sakte = r.sjanse(.4), grunn = y => ({ bpm: 92, i: LEDE[y][2], n: flyttN(LEDE[y][0], y === "Skurken" || y === "Dronningen" ? -12 : 0) }); return { type: "valg", sp: "Hver figur har sitt **ledemotiv**. Hør motivene først, og så scenen. Hvem er på vei inn?", hor: [...l.map(grunn), { bpm: sakte ? 66 : 104, i: ny, n: flyttN(LEDE[x][0], k) + " r:1 " + flyttN(LEDE[x][0], k) }], hornavn: [...l, "Scenen"], hortekst: l.map(y => `${y}: ${LEDE[y][1]}.`).join(" ") + ` Scenen, på et nytt instrument: ${toner(flyttN(LEDE[x][0], k))}, med rytmen ${{ Helten: "kort, kort, lang", Skurken: "lang, kort, lang", Hunden: "kort, kort, kort, kort og én til", Dronningen: "lik, lik, lik, lang" }[x]}.`, valg: l, svar: x, hint: "Instrumentet er nytt. Hør på rytmen og på om melodien hopper eller går i små trinn.", losning: `Det er **${x}**: ${LEDE[x][1]}. Vi kjenner igjen motivet selv om instrumentet og tonehøyden er nye.` }; },
    U: (n, r) => { const alle = Object.keys(KURV5), k = r.av(alle), i = r.av(["strykere", "klarinett", "vibrafon", "piano"]), g = r.av(["A", "D", "E"]); return { type: "valg", sp: "Filmskaperen har tegnet **spenningen** i en scene. Hvilken kurve passer til musikken?", hor: kurveL(k, i, g), hortekst: KURVT[k], svar: { f: bred(kurveP(k)) }, feil: r.trekk(alle.filter(x => x !== k), 2).map(x => ({ f: bred(kurveP(x)) })), hint: "Høyt på kurven betyr mye spenning: sterkt og lyst. Følg med fra venstre mot høyre.", losning: `Kurven **${k}**. ${KURVT[k]}` }; },
    T: (n, r) => { const [b, s] = r.av([[120, 2], [60, 4], [80, 3]]), t = r.hel(3, 9), hva = r.av(["En dør smeller", "Lyset går", "Helten hopper", "Et glass knuser", "Skurken snur seg"]); return r.sjanse(.55) ? { type: "tall", sp: `${hva} etter **${s * t} sekunder**. Musikken går i **${b} BPM** i 4/4-takt, så hver takt varer ${s} sekunder. Etter hvor mange takter skal paukeslaget komme?`, svar: t, enhet: "takter", hint: "Hvor mange ganger går lengden på en takt opp i tiden?", losning: `${s * t} : ${s} = **${t} takter**. Da treffer slaget akkurat når det skjer.` } : { type: "tall", sp: `En scene trenger musikk i **${t} takter**. Hver takt varer **${s} sekunder**. Hvor lang er scenen?`, svar: s * t, enhet: "sekunder", hint: "Gang antall takter med lengden på hver takt.", losning: `${t} · ${s} = **${s * t} sekunder**.` }; },
    K: (n, r) => filK[r.av(["s", "v", "f"])](n, r), O: (n, r) => filO[r.av(["p", "o", "h"])](n, r), Q: spm(filQ)
  })
});

/* ---------- Fortell om det du hører ---------- */
// Korte stykker der ett sted skiller seg ut. Begrunnelsen er riktig bare når den nevner det som faktisk skjer
const OPM5 = [["C4 E4 G4 E4 F4 A4 G4 E4", "D4 F4 A4 F4 G4 H4 G4 D4", "E4 G4 E4 D4 C4:2 r:2"], ["E4 G4 A4 G4 E4 D4 C4 E4", "D4 E4 F4 A4 G4 F4 E4 D4", "C4 E4 D4 H3 C4:2 r:2"], ["G4 E4 C4 E4 G4 A4 G4 E4", "F4 D4 F4 A4 H4 A4 G4 F4", "E4 D4 E4 D4 C4:2 r:2"]];
const OPB5 = "C3:4 C3:4 G2:4 G2:4 C3:4 C3:4".split(" ");
const HEND5 = {
  pause: ["alt ble helt stille midt i stykket", "Alle spiller. Så er det helt stille i en hel takt. Så fortsetter alle som før.", m => ({ bpm: 116, spor: [{ n: `mf ${m[0]} r:4 ${m[1].split(" ").slice(4).join(" ")} ${m[2]}`, i: "vibrafon" }, { n: "C3:4 C3:4 r:4 G2:4 C3:4 C3:2 r:2", i: "kontrabass" }] })],
  smell: ["det kom et kraftig slag i det svake", "Svakt og rolig. Plutselig ett eneste kraftig slag der alle spiller sammen med paukene. Så fortsetter det svakt med en gang.", m => ({ bpm: 104, spor: [{ n: `pp ${m[0]} ff G3+D4+G4+H4+D5:1' pp ${m[1].split(" ").slice(1).join(" ")} ${m[2]}`, i: "strykere" }, { n: "r:8 ff G2:1 r:15", i: "pauker" }] })],
  voks: ["det vokste fra svakt til sterkt", "De første tonene er så vidt til å høre. Så blir det litt kraftigere for hver takt, helt til slutten.", m => ({ bpm: 116, spor: [{ n: m.join(" ").split(" ").map((t, i, l) => `${stige5[Math.min(5, Math.floor(i / l.length * 6.5))]} ${t}`).join(" "), i: "strykere" }, { n: OPB5.slice(0, 6).map((t, i) => `${stige5[Math.min(5, i)]} ${t}`).join(" "), i: "cello" }] })],
  fart: ["tempoet økte hele veien", "Pulsen begynner som rolig gange og slutter som løping. Styrken er den samme hele tiden.", m => ({ bpm: [72, 210], spor: [{ n: "mf " + m.join(" "), i: "klarinett" }, { n: "mf " + OPB5.join(" "), i: "fagott" }] })],
  alene: ["én fløyte ble helt alene", "Mange strykere spiller sammen. Så forsvinner de, og ett blåseinstrument fortsetter. Så kommer strykerne tilbake.", m => ({ bpm: 108, spor: [{ n: `mf ${m[0]} r:8 ${m[2]}`, i: "strykere" }, { n: "C3:4 C3:4 r:8 C3:4 C3:2 r:2", i: "strykebass" }, { n: `r:8 mf ${okt1x(m[1], 1)} r:8`, i: "floyte" }] })],
  moll: ["melodien gikk fra dur til moll", "Melodien kommer to ganger. Andre gang er noen av tonene et halvt trinn lavere, og klangen blir mørkere.", m => ({ bpm: 100, spor: [{ n: `mf ${m[0]} ${m[2]} ${tilMoll(m[0])} ${tilMoll(m[2])}`, i: "obo" }, { n: "mf C3:4 C3:4 G2:4 C3:2 r:2 C3:4 C3:4 G2:4 C3:2 r:2", i: "cello" }] })]
};
function okt1x(m, k) { return m.split(" ").map(t => t.replace(/^([A-H][#b]?)(\d)/, (_, a, d) => a + (+d + k))).join(" "); }
function tilMoll(m) { return m.replace(/E4/g, "Eb4").replace(/A4/g, "Ab4").replace(/H4/g, "H4"); }
const VIRK5 = { pause: "Jeg holdt pusten", smell: "Jeg skvatt til", voks: "Jeg fikk gåsehud", fart: "Jeg ble helt andpusten", alene: "Jeg ble rørt", moll: "Jeg ble litt vemodig" };
const oppK = kurvene(["Det jeg hørte", "Det jeg følte", "Hvor og når"], `
0 # Trommene stoppet i to takter. # Alle i salen kunne høre det.
0 # To stemmer sang samme melodi. # Det går an å høre etter og sjekke.
0 # Låta sluttet med en lang tone. # Det går an å sjekke.
0 # Fiolinen spilte svært svakt. # Styrken kan alle høre.
0 # Refrenget kom tre ganger. # Du kan telle det.
0 # Bassen begynte helt alene. # Alle kunne høre det.
0 # Tempoet økte mot slutten. # Pulsen kan måles. # 2345
1 # Jeg fikk gåsehud på armene. # Det var kroppen din som reagerte.
1 # Jeg fikk lyst til å danse. # En annen fikk kanskje lyst til å sitte stille.
1 # Jeg tenkte på havet om natta. # Bildet kom fra deg.
1 # Jeg ble rolig og litt trøtt. # Det er din opplevelse.
1 # Det kjentes som å sveve. # Det er et bilde på følelsen.
1 # Jeg syntes det var for høyt. # En annen kunne synes det var passe. # 345
2 # Vi satt på gulvet i gymsalen. # Det forteller om stedet.
2 # Konserten var ute i regnet. # Været er en del av rammen.
2 # Låta kom på i bilen på vei hjem. # Det er en situasjon.
2 # Det var kvelden før ferien. # Det er et tidspunkt.
2 # Bandet spilte på bursdagen min. # Det er en anledning.
2 # Vi spilte den av i friminuttet. # Det er tid og sted. # 345`, { sp: "Hva forteller setningene om?", en: t => `Hva forteller denne setningen om?\n\n«${t}»`, alle: k => `Velg alt som forteller om **${lit(k)}**.`, hint: "Kan andre høre det og sjekke? Er det noe inni deg? Eller er det tid og sted?" });
const oppF = kurvene(["Med ord", "Med kroppen", "Med bilder"], `
0 # skrive en omtale i skoleavisa # Omtalen er tekst.
0 # spille inn en podkast om låta # I en podkast forteller du med stemmen.
0 # lese et dikt du laget mens du lyttet # Diktet består av ord.
0 # forklare for en venn hvorfor du liker den # Du snakker.
1 # danse sånn som musikken kjennes # Dansen er bevegelse.
1 # mime historien du ser for deg # Å mime er å vise uten ord.
1 # lage bevegelser til hvert refreng # Kroppen forteller.
1 # vise tempoet med ulike måter å gå på # Gangen viser tempoet.
2 # tegne en strek som følger melodien # Streken er et bilde av lyden.
2 # male med farger som passer til klangen # Fargene viser klangen.
2 # lage et albumomslag til stykket # Omslaget er et bilde.
2 # ta fotografier som passer til hver del # Fotografiene er bilder.`, { sp: "Hvordan formidles opplevelsen?", en: t => `Hvordan formidler du opplevelsen når du skal **${t}**?`, alle: (k, i) => ["Velg alle måtene å formidle **med ord** på.", "Velg alle måtene å formidle **med kroppen** på.", "Velg alle måtene å formidle **med bilder** på."][i], hint: "Hva er det de andre tar imot: ord, bevegelser eller bilder?" });
const oppR = rekkene(`
123 # Du skal fortelle klassen om en konsert. Hvilken rekkefølge gir best oversikt? # Si hvor og når det var|Fortell hva som ble spilt|Beskriv det øyeblikket som gjorde mest inntrykk|Forklar hvorfor det ble slik for deg # Begynn med det de andre må vite først. # Først rammen, så musikken, så øyeblikket, og til slutt hvorfor.
2345 # Du skal bli kjent med et nytt stykke. Sett arbeidet i rekkefølge. # Hør hele stykket uten å gjøre noe annet|Skriv ned det første du tenkte og følte|Hør en gang til og finn ut hva musikken gjør|Fortell noen hva du fant # Første gang bare lytter du. # Først et helt inntrykk, så detaljene, og til slutt deler du det med noen.
345 # Les begrunnelsen: «Jeg ble spent midt i stykket. Alle sluttet å spille, og jeg trodde at noe skulle hende.» I hvilken rekkefølge kommer delene? # Hva hen følte|Hvor i stykket det var|Hva musikerne gjorde|Hvorfor det virket slik # Les én bit om gangen, og finn delen som passer. # Følelsen: «ble spent». Stedet: «midt i stykket». Musikken: «alle sluttet å spille». Grunnen: «jeg trodde at noe skulle hende».
345 # Klassen skal lage en utstilling om musikk de liker. Sett arbeidet i rekkefølge. # Velg hvert deres stykke|Lytt og noter hva dere hører og føler|Lag en tegning og en kort tekst|Heng opp alt og gå rundt og hør # Hva må dere ha før dere kan lage noe? # Først valget, så lyttingen, så arbeidet, og til slutt deler dere det.`);
const oppQ = lesQ(`
12 # Hvilken setning forklarer best hvorfor du likte et stykke? # «Celloen var så mørk at jeg fikk gåsehud» # «Det var bra, for jeg synes at det var bra»|«Jeg vet ikke, men det var vel ganske greit»|«Alle vet jo at det er den beste som finnes» # Den sier både hva du hørte, og hva det gjorde med deg. # Hvem av dem forteller noe nytt?
12 # To venner hører samme låt. Én blir glad, og én blir trist. Hvem har rett? # Begge, for opplevelser er ulike # Den som er eldst av de to|Den som hørte låta først|Ingen, for låter kan ikke føles # Vi har ulike minner og ulik smak. Det gjør det spennende å snakke om musikk. # Kan noen andre bestemme hva du føler?
12 # Hva er lurt å gjøre **første** gang du hører et nytt stykke? # Bare lytte og kjenne etter # Skrive ned hver eneste tone|Hoppe til den siste delen|Bestemme deg før det starter # Så kan du høre en gang til og lete etter detaljer. # Hva ville du gjort første gang du smakte noe nytt?
12 # Hva betyr det å **formidle** en opplevelse? # Å dele den med andre # Å glemme den fort|Å holde den hemmelig|Å måle hvor lang den er # Du kan formidle med ord, dans, tegning eller din egen musikk. # Tenk på en budbringer.
123 # Hvordan møter du musikk du **aldri har hørt før**, på en åpen måte? # Lytt til slutten, og spør hva du hører # Le høyt, så alle vet at det er uvant|Bestem deg etter de to første tonene|Sammenlign den med favoritten din, og gi terning # Det uvante høres ofte rart ut første gang og kjent ut tredje gang. # Hva trenger ørene for å bli vant til noe nytt?
123 # Noen skal framføre noe som er viktig for dem. Hvordan viser du respekt som publikum? # Lytt stille, og klapp når det er slutt # Snakk lavt med den som sitter ved siden av|Film alt sammen uten å spørre om lov|Rop hva de burde gjøre annerledes # Da får de ro til å spille, og de andre får høre. # Hva ville du ønsket om det var deg på scenen?
123 # Hva mangler i denne setningen: «Jeg ble glad av den låta»? # En grunn til at det ble slik # Et navn på alle som var i rommet|Et tall fra en til seks|En tone i begynnelsen # Prøv: «Jeg ble glad fordi alle klappet på toeren og fireren.» # Hvilket spørsmål får du lyst til å stille?
234 # Du er **uenig** med en i gruppa om et stykke. Hva er et godt svar? # «Hva hørte du som gjorde det slik?» # «Da har du ikke hørt ordentlig etter»|«Den låta er det bare små barn som liker»|«Vi snakker ikke mer om det stykket» # Da får du vite noe nytt, og dere kan høre etter det samme stedet sammen. # Hvilket svar åpner samtalen?
234 # Hva er et **bilde** på en musikkopplevelse? # «Tonene falt som regn på et telttak» # «Stykket varte i tre minutter og ti sekunder»|«Det var fire musikere som spilte på scenen»|«Låta har to vers og et refreng som gjentas» # De tre andre er fakta. Bildet lar oss kjenne hvordan det var. # Hvilken setning sammenligner med noe annet?
234 # Du skal anmelde en konsert som ikke var din smak. Hva er rettferdig? # Si hva du hørte, og for hvem det kan passe # Si at alle som likte det, tar helt feil|Skriv at du likte den, selv om du ikke gjorde det|Skriv bare om hvor lang køen utenfor var # Du kan være ærlig om din opplevelse uten å bestemme for andre. # Kan noe være godt laget selv om du ikke liker det?
345 # Hvorfor kan den **samme låta** kjennes annerledes to dager etter hverandre? # Du er i et annet humør og på et annet sted # Tonene i opptaket har flyttet litt på seg|Artisten har sunget den inn på nytt om natta|Låter blir tristere for hver dag som går # Opplevelsen blir til i møtet mellom musikken og deg. # Hva er likt begge dagene, og hva er forskjellig?
345 # En konsert i salen kjennes ofte sterkere enn et opptak på mobil. Hva er en god forklaring? # Du kjenner bassen i kroppen og ser musikerne # Musikere spiller alltid feil når noen gjør opptak|Det er ikke mulig å høre trommer på en mobil|Lyd fra en mobil er bare laget av bilder # En liten høyttaler klarer ikke de dypeste tonene godt, og rommet og folkene rundt deg mangler. # Hva finnes i salen som ikke får plass i mobilen?
345 # En gruppe **danser** det de hører i et stykke. Hvordan ser du at de lytter godt? # Bevegelsene endrer seg når musikken gjør det # Alle har på seg de samme klærne|De danser likt hele tiden, uansett musikk|De smiler mot publikum gjennom hele dansen # Da kan publikum se det de hører. # Hva bør skje når musikken blir svak?
45 # «Musikken var trist.» «Jeg ble trist av musikken.» Hva er forskjellen? # Den ene sier noe om musikken, den andre om deg # Den ene er på nynorsk, og den andre er på bokmål|Den ene handler om i går, den andre om i morgen|Det er ingen forskjell, for det er de samme ordene # Du kan høre at musikk virker trist, og likevel bli glad av den. # Hvem er det som er trist i hver av setningene?`, "Tenk på hva som hjelper den som ikke var der.");
const FRI5 = [
  ["Skriv om et stykke musikk du har hørt. Det kan være ekte, eller du kan finne det på.\n\nFortell **hva** du hørte, og **hva det gjorde** med deg.", ["Står det minst to ting som andre også kunne hørt?", "Står det hva du følte eller tenkte?", "Henger de sammen med «fordi» eller «da»?"], "Gitaren begynte helt alene, og det var så svakt at jeg måtte lene meg fram. Da trommene kom inn, ble det plutselig stort, og jeg fikk lyst til å reise meg. Jeg likte best den stille delen, fordi jeg ble så spent på hva som skulle komme."],
  ["Beskriv et stykke musikk for noen som **ikke kan høre det**. Bruk minst ett bilde, for eksempel «som regn på et telttak».", ["Har du brukt et bilde med «som»?", "Har du skrevet om tempo eller styrke?", "Kunne en venn tegnet det du beskriver?"], "Musikken begynner som små dråper som faller én og én. Så kommer det flere og flere, til det høres ut som en hel foss. Fiolinene er lyse og raske, og bassen er som mørke steiner under vannet. Til slutt er det bare én dråpe igjen."],
  ["Et band i klassen har spilt, og du skal skrive en kort **omtale**. Finn på bandet og låta.\n\nSkriv hva de spilte, hva som virket godt, og ett råd.", ["Står det hva du hørte?", "Er det som virket godt, forklart?", "Er rådet vennlig og mulig å gjøre noe med?"], "Bandet Bølgebryterne spilte en rolig låt om en båt. Jeg likte at bassen gikk opp og ned som bølger, for da så jeg havet for meg. Sangen var litt vanskelig å høre i refrenget, så neste gang kan trommene spille svakere akkurat der."]
];
femte({
  id: "mu5-opplevelse", navn: "Fortell om det du hører", ikon: "💭", kap: "Lytte og fortelle", om: "Lytt, kjenn etter, finn grunnen og del opplevelsen med andre.", former: 5, uprovd: true,
  forklar: () => [
    { t: "Lukk øynene og hør. Ikke tenk på noe riktig svar.\n\nHva kjente du i kroppen? Kom det et bilde, en farge eller et minne?", f: F.lyd({ bpm: 66, spor: [{ n: "p A4:1.5 C5:.5 E5:2 | D5:1.5 C5:.5 H4:2 | C5:1.5 A4:.5 G4:2 | mf A4 H4 C5 E5 | f F5:1.5 E5:.5 D5:2 | p E5:1.5 C5:.5 H4:2 | A4:4", i: "fiolin" }, { n: "p A2+E3+C4:4 G2+D3+H3:4 C3+G3+E4:4 A2+E3+C4:4 D3+A3+F4:4 E3+H3+G#4:4 A2+E3+C4:4", i: "piano", s: .7 }] }, { t: "Hør med lukkede øyne" }) },
    { t: "Det du kjente, er **din opplevelse**. Den kan ikke være feil.\n\nEn annen kan høre det samme og kjenne noe helt annet, fordi vi har ulike minner og ulik smak." },
    { t: "For at andre skal forstå, trenger de to ting til:\n\n**Hva hørte du?** (kan sjekkes)\n**Hva følte du?** (bare du vet det)\n\nOrdet **«fordi»** eller **«da»** binder dem sammen." },
    { t: "Hør dette stykket. Når skvatt du?\n\n«Jeg skvatt til **da** det kom et kraftig slag i det svake.»\n\nNå vet alle hvor i stykket det skjedde, og hvorfor.", f: F.lyd(HEND5.smell[2](OPM5[0]), { t: "Hør stykket" }) },
    { t: "Du trenger ikke bare ord. En opplevelse kan **danses, tegnes, spilles** eller fortelles i en podkast.\n\nTegn en strek mens du hører. Går den opp? Blir den tykk når det er sterkt?", f: F.lyd(HEND5.voks[2](OPM5[1]), { t: "Musikk å tegne til" }) },
    { t: "**Trikset** er å høre to ganger: først bare lytte, og så lete etter hva musikerne gjør.\n\n**Vanlig feil:** å dømme etter fem sekunder. Musikk som er ny for deg, høres ofte mye bedre ut tredje gang." },
    { t: "Din tur: spill av noe du aldri har hørt før, gjerne noe helt annet enn du pleier.\n\nSkriv eller si: «Jeg … da …». Spør så en annen hva hen hørte." }
  ],
  oppgave: blanding(["HKFSQR", "HHKFQR", "HHBKFQR", "HBBQRKD", "BQRHKDF"], {
    H: (n, r) => { const k = r.av(Object.keys(HEND5)), m = r.av(OPM5), f = r.trekk(Object.keys(HEND5).filter(x => x !== k), n < 3 ? 2 : 3); return { type: "valg", sp: "Hva er det som skjer i dette stykket?", hor: HEND5[k][2](m), hortekst: HEND5[k][1], svar: stor1(HEND5[k][0]), feil: f.map(x => stor1(HEND5[x][0])), hint: "Hør hele stykket én gang først. Hvor var det noe forandret seg?", losning: `Her var det dette som skjedde: ${HEND5[k][0]}. ${HEND5[k][1]}` }; },
    B: (n, r) => { const k = r.av(Object.keys(HEND5)), m = r.av(OPM5), hvem = r.av(NAVN), f = r.trekk(Object.keys(HEND5).filter(x => x !== k), 3); return { type: "valg", sp: `${hvem} sier om stykket: «**${VIRK5[k]}** da …»\n\nHvilken slutt passer til det som skjer i musikken?`, hor: HEND5[k][2](m), hortekst: HEND5[k][1], svar: `… ${HEND5[k][0]}`, feil: f.map(x => `… ${HEND5[x][0]}`), hint: "Følelsen bestemmer den som lytter. Men grunnen må være noe som faktisk skjer i stykket.", losning: `«${VIRK5[k]} da **${HEND5[k][0]}**.» Det er en god begrunnelse, for alle kan høre at det skjer. ${HEND5[k][1]}` }; },
    K: (n, r) => oppK[r.av(["s", "v", "f"])](n, r), F: (n, r) => oppF[r.av(["s", "v", "f"])](n, r), R: oppR, Q: spm(oppQ),
    S: sanne(lesP(`
12 # To kan høre samme låt og føle ulike ting # Alle føler det samme av samme låt
12 # Du kan danse eller tegne det du hører # Musikk kan bare beskrives med tall
12 # Det er lov å ikke like et stykke # Alle må like den samme musikken
12 # Et stykke kan bli bedre for hver gang du hører det # Du må bestemme deg første gang du hører et stykke
12 # «Fordi» hjelper andre å forstå hva du mener # «Fordi» gjør det du sier vanskeligere å forstå
12 # På en stille konsert hjelper publikum ved å lytte # På en stille konsert er det fint om alle prater`), "Husk at opplevelsen er din egen."),
    D: (n, r) => { const [sp, sjekk, eksempel] = r.av(FRI5); return { type: "fri", sp, min: 25, sjekk, eksempel, hint: "Begynn med det første du hører. Skriv så hva som skjer etterpå." }; }
  })
});

/* ---------- Musikken og meg ---------- */
const ideK = kurvene(["Gir oss minner", "Samler folk", "Viser hvem jeg er"], `
0 # En sang får deg til å tenke på sommeren for to år siden. # Musikken henter fram en tid.
0 # Oldefar hører en vals og husker den første dansen sin. # Valsen er knyttet til et øyeblikk.
0 # Bestemor nynner vuggesangen hun fikk som liten. # Sangen har fulgt henne hele livet.
0 # Tittelmelodien til en gammel serie får mor til å tenke på barndommen. # Melodien er knyttet til en tid.
0 # En låt får klassen til å huske leirskolen. # Låta er blitt et minne.
1 # Hele tribunen synger den samme sangen på kampen. # Alle blir en del av noe større.
1 # Alle synger bursdagssangen for den som fyller år. # Vi gjør noe sammen for én.
1 # Naboene lager et kor i borettslaget. # Folk møtes for å synge.
1 # Et korps går først i toget 17. mai. # Musikken samler hele byen eller bygda.
1 # Venner lærer seg den samme dansen i friminuttet. # Dansen gjør dem til en gjeng.
2 # En gutt lager sin egen rap om det han er opptatt av. # Han forteller om seg selv.
2 # En jente har tegnet favorittbandet sitt på sekken. # Hun viser andre hva hun liker.
2 # En elev velger å synge på morsmålet sitt på scenen. # Språket er en del av hen.
2 # En artist blander folkemusikk fra hjemstedet med techno. # Musikken viser hvor artisten kommer fra, og hva hen liker.
2 # En trommeslager finner sin helt egen måte å spille på. # Stilen blir et kjennetegn.`, { sp: "Hvilken rolle spiller musikken **mest** her?", en: t => `Hvilken rolle spiller musikken **mest** her?\n\n${t}`, alle: (k, i) => ["Velg alle eksemplene der musikken gir noen et **minne**.", "Velg alle eksemplene der musikken **samler folk**.", "Velg alle eksemplene der noen viser **hvem de er**."][i], hint: "Handler det om noe som var, om flere sammen eller om én person som viser noe?" });
const ideO = begreper(`
identitet # det som gjør at du er deg
musikksmak # hvilken musikk du liker
fellesskap # følelsen av å høre sammen med andre
tradisjon # noe som gis videre fra gamle til unge
sjanger # en gruppe musikk med noe felles, som blues eller pop
fan # en som liker en artist eller et band svært godt
allsang # at alle synger sammen
fordom # å dømme noen før du kjenner dem # 2345
nasjonalsang # sangen som hører til et land eller et folk
forbilde # en du ser opp til og lærer av # 2345`);
const ideP = lesP(`
123 # Musikksmaken kan forandre seg gjennom livet # Musikksmaken er bestemt når du er født
123 # Du kan like flere sjangre samtidig # Du må velge én sjanger og holde deg til den
123 # Ingen musikksmak er bedre enn en annen # Noen har riktig musikksmak, og andre har feil
123 # En sang kan minne deg om et sted # Sanger kan bare minne deg om andre sanger
123 # Du kan tilhøre flere grupper samtidig # Du kan bare høre til i én gruppe
2345 # Du kan ikke se på noen hvilken musikk de liker # Klærne viser alltid hvilken musikk noen liker
2345 # Det er lov å holde musikksmaken for seg selv # Alle må fortelle hvilken musikk de liker
345 # To i samme familie kan ha helt ulik smak # Alle i en familie liker den samme musikken
345 # En tradisjon kan forandres og fortsatt være levende # En tradisjon dør hvis noen endrer en tone`);
const ideQ = lesQ(`
12 # Hva betyr ordet **identitet**? # Det som gjør at du er deg # Det du skal ha på deg i morgen|Den karakteren du får i musikk|Det telefonen din er laget av # Musikken du liker, språket ditt og folkene rundt deg kan være deler av den. # Tenk på et identitetskort. Hva forteller det?
12 # Hvorfor synger folk sammen på fotballkamper? # Da kjennes det at de er et lag # Da slipper de å se på kampen|Da blir ballen lettere å sparke|Da går klokka litt fortere # Det samme skjer i kor, i tog 17. mai og rundt et bål. # Hva skjer når mange gjør det samme på likt?
12 # Hvorfor kan én bestemt sang gjøre deg glad med en gang? # Den er knyttet til et godt minne # Den er spilt inn på en god dag|Den har flere toner enn andre|Den er bare laget for deg # Hjernen husker musikken sammen med stedet og folkene. # Hva skjedde første gang du hørte den?
12 # En i klassen liker opera, og ingen andre gjør det. Hva er sant? # Det er helt greit å like det # Hen bør slutte med det|Hen har dårlig smak i musikk|Hen må bli voksen først # Det er spennende å ha noen som kan vise deg noe nytt. # Hvem bestemmer hva du liker?
123 # Hvor kan musikksmaken din komme fra? # Fra familie, venner og det du selv finner # Bare fra det du hørte før du fylte ett|Bare fra radioen i bilen på vei til skolen|Fra fargen på rommet der du sover # Du tar med deg noe fra mange steder og finner litt på egen hånd. # Hvem har vist deg musikk?
123 # Hvorfor har mange land en **nasjonalsang**? # Den viser at folk hører sammen # Den gjør at alle land høres like ut|Den lærer folk å spille fiolin|Den brukes for å måle hvor stort landet er # «Ja, vi elsker» ble et viktig symbol på frihet da Norge var okkupert under andre verdenskrig. # Når synges den, og av hvem?
123 # En gruppe spiller bare rap og sier at korps er teit. Hva er et klokt svar? # «Hør på det først, og si hva du hører» # «Da er rap mye teitere enn alt annet»|«Korps er best, og det vet alle sammen»|«Dere har ikke lov til å mene noe» # Det går an å si hva man selv liker, uten å gjøre narr av det andre liker. # Hvilket svar gir en god samtale?
234 # En artist velger å synge på **dialekten** sin. Hva kan det vise? # Hvor artisten kommer fra # At artisten ikke kan norsk|At låta er flere hundre år gammel|At låta bare er for barn # Side Brok rapper på sunnmørsdialekt, og Tungtvann rappet på nordnorsk. # Hva kan du høre når noen snakker dialekt?
234 # Et band har egne klær, en logo og en hilsen til fansen. Hva gjør det med gruppa rundt bandet? # De kjenner igjen hverandre og føler seg som en gjeng # De glemmer hvordan musikken til bandet høres ut|De kan ikke like noe annet band så lenge de lever|De må slutte å høre på musikk sammen med andre # Tegn og klær kan være en del av fellesskapet, akkurat som drakta til et fotballag. # Tenk på drakta til et fotballag.
234 # Hva kan være **vanskelig** med sterke musikkgrupper? # At noen blir holdt utenfor # At musikken blir spilt baklengs|At alle blir flinkere til å danse|At det blir for mange instrumenter # En god gruppe har plass til dem som er litt annerledes. # Hvordan har den det som ikke kjenner låtene?
234 # Hvorfor bruker familier ofte de samme sangene hver høytid? # Sangene binder årene og folkene sammen # Det er ikke lov å synge nye sanger da|Andre sanger er for korte til en høytid|Ingen husker at de sang dem i fjor # Når sangen kommer, vet alle hva som skal skje. Det kan kjennes trygt. # Hva kjenner du igjen fra år til år?
345 # Du ser en med svarte klær og langt hår. Hva vet du om musikksmaken til personen? # Ingenting sikkert før du har spurt # At personen spiller i et metalband|At personen ikke liker rolig musikk|At personen aldri har hørt på pop # Å gjette kan være gøy, men det blir lett en fordom. # Hva vet du, og hva gjetter du?
345 # Hvorfor kan det bety mye å høre musikk på **sitt eget språk**? # Du kan føle at språket og folket ditt teller # Musikken blir sterkere uten forsterker da|Da slipper du å høre etter melodien|Andre språk har ikke egne sanger # Mange språkgrupper bruker musikk for å holde språket levende. # Hvordan ville det vært om ingen sang på ditt språk?
345 # En låt var teit da du var åtte, men du elsker den nå. Hva kan ha skjedd? # Du har forandret deg, og ørene dine med deg # Låta er blitt spilt inn på nytt mens du sov|Du husker feil, for smak endrer seg aldri|Låter blir bedre når de ligger stille lenge # Vi vokser, møter nye folk og hører nye ting. # Er det låta eller du som er ny?
345 # En elev vil ikke si hva hen hører på. Hva bør de andre gjøre? # La hen få ha det i fred # Gjette høyt til hen svarer|Sjekke mobilen når hen er ute|Si at det må være noe flaut # Musikk kan være privat. Du velger selv hva du vil dele. # Hvem eier den opplysningen?
45 # «Alle på min alder liker den samme musikken.» Hvordan kan du **undersøke** om det er sant? # Spørre mange uten å skrive ned navn # Spørre de to beste vennene dine|Se hvilken låt som er mest spilt i verden|Høre på låta selv til du er sikker # Med mange svar uten navn tør folk å være ærlige. # Hvor mange må du spørre, og hvordan blir svarene ærlige?`, "Tenk på hvordan det er for dem det gjelder.");
// Samme sang, ny drakt: tre grupper gjør Blinke til sin
const SANG5 = { G: ["G4 G4 D5 D5 E5 E5 D5:2 C5 C5 H4 H4 A4 A4 G4:2", ["G", "G", "C", "G", "C", "G", "D", "G"]], C: ["C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2", ["C", "C", "F", "C", "F", "C", "G", "C"]], D: ["D4 D4 A4 A4 H4 H4 A4:2 G4 G4 F#4 F#4 E4 E4 D4:2", ["D", "D", "G", "D", "G", "D", "A", "D"]] };
const DYP5 = { C: "C", D: "D", F: "F", G: "G", A: "A" }, TRE5 = { C: ["E3", "G3", "C4"], F: ["F3", "A3", "C4"], G: ["D3", "G3", "H3"], D: ["D3", "F#3", "A3"], A: ["E3", "A3", "C#4"] };
const bassT = (a, o) => DYP5[a] + (o + (["C", "D", "F"].includes(a) ? 1 : 0));
const DRAKT5 = {
  "et korps": ["Trompet på melodien, tuba på slag 1 og 3, og skarptrommer som marsjerer.", (m, a) => ({ bpm: 116, spor: [{ n: "f " + m, i: "trompet" }, { n: "f " + a.map(x => bassT(x, 2) + ":1' r").join(" "), i: "tuba" }, { n: a.map(x => "r " + TRE5[x].join("+") + ":1'").join(" "), i: "horn", s: .7 }], tr: { basstromme: "x.......x.......".repeat(4), skarptromme: "....x.xx....x.xx".repeat(4) } })],
  "et rockeband": ["Vreng på gitaren, elbass i åttedeler og trommesett med skarptromme på 2 og 4.", (m, a) => ({ bpm: 132, spor: [{ n: m, i: "vrenggitar", s: .8 }, { n: a.map(x => (bassT(x, 1) + ":.5 ").repeat(4).trim()).join(" "), i: "elbass" }], tr: { hihat: "x.x.x.x.x.x.x.x.".repeat(4), skarptromme: "....x.......x...".repeat(4), basstromme: "x.....x.x.x.....".repeat(4), crash: "x..............." + "................".repeat(3) } })],
  "en strykekvartett": ["To fioliner, bratsj og cello med myke, lange toner. Ingen trommer.", (m, a) => ({ bpm: 88, spor: [{ n: "mp " + m, i: "fiolin" }, { n: "p " + a.map(x => TRE5[x].map(t => t.replace(/3$/, "4").replace(/^(C#?)4$/, "$15"))[1] + ":2").join(" "), i: "fiolin", s: .5 }, { n: "p " + a.map(x => TRE5[x][0] + ":2").join(" "), i: "bratsj", s: .6 }, { n: "mp " + a.map(x => bassT(x, 2) + ":2").join(" "), i: "cello" }] })],
  "en elektronisk produsent": ["Synthlyder, dyp synthbass og basstromme på hvert eneste slag.", (m, a) => ({ bpm: 124, spor: [{ n: m, i: "firkant", s: .6 }, { n: a.map(x => `r:.5 ${bassT(x, 1)}:.5 r:.5 ${bassT(x, 1)}:.5`).join(" "), i: "synthbass" }, { n: a.map(x => TRE5[x].join("+") + ":2").join(" "), i: "svev", s: .5 }], tr: { basstromme: "x...x...x...x...".repeat(4), klapp: "....x.......x...".repeat(4), hihat: "..x...x...x...x.".repeat(4) } })]
};
const DRK = Object.keys(DRAKT5), drakt = (k, g) => DRAKT5[k][1](SANG5[g][0], SANG5[g][1]);
// En tenkt klasse svarer på hva de bruker musikk til
const BRUK5 = ["å danse", "å slappe av", "å synge med", "å gire seg opp", "å huske noe fint", "å være med venner"];
const soyler = (l, alt) => { const mx = Math.max(...l.map(x => x[1])), h = 30; return `<svg viewBox="0 0 340 ${l.length * h + 8}" role="img" aria-label="${alt}: ${l.map(x => `${x[0]} ${x[1]}`).join(", ")}" style="width:100%;max-width:400px">${l.map(([t, v], i) => `<text x="138" y="${i * h + 24}" text-anchor="end" font-size="14" font-weight="700" fill="var(--ink)">${t}</text><rect x="146" y="${i * h + 8}" width="${(v / mx * 150).toFixed(1)}" height="22" rx="4" fill="var(--${["bla", "gronn", "oransje", "lilla"][i % 4]})" stroke="var(--ink)" stroke-width="1.5"/><text x="${(152 + v / mx * 150).toFixed(1)}" y="${i * h + 24}" font-size="15" font-weight="800" fill="var(--ink)">${v}</text>`).join("")}</svg>`; };
const UNDER = "I en **tenkt klasse** svarte elevene uten navn på hva de helst bruker musikk til.";
const undersok = (n, r) => {
  const verdi = r.trekk([2, 3, 4, 5, 6, 7, 8, 9], 4), l = r.trekk(BRUK5, 4).map((t, i) => [t, verdi[i]]), sum = verdi.reduce((a, b) => a + b, 0), fig = soyler(l, "Antall elever"), sort = l.slice().sort((a, b) => b[1] - a[1]), h = "Les tallet ved enden av hver søyle.";
  const slag = r.av(n < 4 ? ["mest", "diff", "sum"] : ["diff", "sum", "vet", "vet"]);
  if (slag === "mest") { const mye = r.sjanse(.6), x = mye ? sort[0] : sort[3]; return { type: "valg", sp: `${UNDER}\n\nHva svarte **${mye ? "flest" : "færrest"}**?`, fig, svar: stor1(x[0]), feil: l.filter(y => y !== x).map(y => stor1(y[0])), hint: h, losning: `**${stor1(x[0])}** har ${mye ? "den lengste" : "den korteste"} søylen, med ${x[1]} elever.` }; }
  if (slag === "diff") { const [a, b] = r.trekk(l, 2).sort((p, q) => q[1] - p[1]); return { type: "tall", sp: `${UNDER}\n\nHvor mange flere svarte «${a[0]}» enn «${b[0]}»?`, fig, svar: a[1] - b[1], enhet: "elever", hint: h + " Trekk så det minste tallet fra det største.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]}**.` }; }
  if (slag === "sum") return { type: "tall", sp: `${UNDER} Alle svarte én gang.\n\nHvor mange elever svarte?`, fig, svar: sum, enhet: "elever", hint: h + " Legg sammen alle fire.", losning: `${verdi.join(" + ")} = **${sum}** elever.` };
  const x = sort[0], y = sort[3]; return { type: "valg", sp: `${UNDER} Alle svarte én gang.\n\nHva kan vi si sikkert ut fra svarene?`, fig, svar: r.av([`Flere svarte «${x[0]}» enn «${y[0]}»`, `Færre enn ti svarte «${sort[1][0]}»`]), feil: r.trekk([`Ingen i klassen liker egentlig ${y[0]}`, `Alle skoler i Norge ville svart det samme`, `De som svarte «${y[0]}», har dårlig smak`, `De som svarte «${x[0]}», gjør aldri noe annet`], 3), hint: "Hva står i søylene, og hva er bare gjetning?", losning: `Vi vet bare hva disse ${sum} elevene svarte akkurat da. Det sier ikke noe om andre skoler, og ikke at noen svar er bedre enn andre.` };
};
femte({
  id: "mu5-identitet", navn: "Musikken og meg", ikon: "🎧", kap: "Lytte og fortelle", om: "Hvorfor musikk kan gi minner, samle folk og vise hvem vi er.", former: 5,
  forklar: () => [
    { t: "Hør den samme sangen på to måter. Hvem ser du for deg at spiller?\n\nMelodien er lik, men **drakten** er ny. Slik gjør folk en sang til sin egen.", f: F.lyder(["et korps", "en elektronisk produsent"].map(k => drakt(k, "C")), { navn: ["Måte 1", "Måte 2"] }) },
    { t: "**Identitet** er det som gjør at du er deg: språket ditt, folkene rundt deg, det du liker, og det du drømmer om.\n\nMusikk er en del av dette for mange. Noen synes det betyr mye, og andre litt." },
    { t: "**Musikk gir oss minner.** Hjernen husker sangen sammen med stedet, folkene og følelsen.\n\nDerfor kan tre toner sende bestemor rett tilbake til en sommer for femti år siden." },
    { t: "**Musikk samler folk.** Når mange synger eller danser likt, kjennes det som ett lag: på fotballkamp, i kor, i korps og 17. mai.\n\nMen et lag kan også stenge noen ute. Gode grupper har plass til flere." },
    { t: "**Musikk kan vise hvem du er.** En artist kan synge på dialekten sin eller på morsmålet, eller blande gammelt og nytt.\n\nDu bestemmer selv hva du vil vise fram, og hva du vil ha for deg selv." },
    { t: "**Trikset** når noen liker noe annet enn deg: spør hva de hører i musikken.\n\n**Vanlig feil:** å tro at klær, alder eller land forteller hva noen liker. Det vet du ikke før du har spurt.\n\nOg smaken forandrer seg hele livet!" },
    { t: "Din tur: lag en liste på tre låter som kunne vært **lydsporet** til deg: én som gir et minne, én du liker å høre sammen med andre, og én som er bare din.\n\nDu velger selv om noen får se lista." }
  ],
  oppgave: blanding(["KQOHPU", "KQHOPU", "KKHQPUO", "KQHQUPO", "QKUQPH"], {
    K: (n, r) => ideK[r.av(["s", "v", "f"])](n, r), O: (n, r) => ideO[r.av(["p", "o", "h"])](n, r), Q: spm(ideQ), P: sanne(ideP, "Spør deg selv: gjelder det for alle?"), U: undersok,
    H: (n, r) => { const g = r.av(Object.keys(SANG5)); if (n < 3 || r.sjanse(.4)) { const k = r.av(DRK); return { type: "valg", sp: "Fire grupper har laget hver sin utgave av den samme sangen. Hvilken gruppe hører du?", hor: drakt(k, g), hortekst: DRAKT5[k][0], svar: stor1(k), feil: DRK.filter(x => x !== k).map(stor1), hint: "Hør på klangfargen: messing, vreng, bue eller synth? Er det trommer med?", losning: `Det er **${k}**. ${DRAKT5[k][0]} Melodien er den samme i alle utgavene, men lyden forteller hvem som spiller.` }; } const l = r.trekk(DRK, 3), i = r.hel(0, 2); return { type: "valg", sp: `Tre grupper spiller den samme sangen på sin måte. Hvilken er **${l[i]}**?`, hor: l.map(k => drakt(k, g)), hortekst: l.map((k, j) => `${LYD123[j]}: ${DRAKT5[k][0]}`).join(" "), hornavn: LYD123, valg: LYD123, svar: LYD123[i], hint: "Hør på klangfargen: messing, vreng, bue eller synth? Er det trommer med?", losning: `**${LYD123[i]}** er ${l[i]}. ${DRAKT5[l[i]][0]}` }; }
  })
});
}
