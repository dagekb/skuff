/* Skolen: musikk, 4. trinn, del 3: lag din egen musikk, og lytt og forstå. Formatet står i OPPSKRIFT.md, tegningene og lydene i tegn/, og planen i plan/musikk-4.js. */
{
/* ---------- Hjelpere (de samme står i alle filene for musikk på 4. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Bildekoder: «inst:fiolin» (instrument), «lyd:sterk» (lydmerke), «dans:svikt», «kropp:klapp», «spiller:kor», «bilde:spelemann», eller et navn i FIG. «fiolin @ inst:fiolin» er ord med bilde.
   Spørsmål:  nivå # spørsmål # svar # feil|feil >> hvorfor det er feil|feil # forklaring # hint # bildekode
   Påstander: nivå # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Luker:     nivå # tekst med [rett|galt|galt] # forklaring
   Ting:      kurvnummer # ord # forklaring */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {};
const figur = (f, b) => { if (!f) return undefined; const [k, id] = f.split(":").map(q => q.trim()), v = { alt: "Tegning", ...(b ? { b } : {}) }; if (!id) return FIG[k](b); return { inst: () => F.instrument(id, v), lyd: () => F.lydmerke(id, v), dans: () => F.danser(id, v), kropp: () => F.kropp(id, v), spiller: () => F.spiller(id, v), bilde: () => F.bilde(id, { alt: "Et bilde" }) }[k](); };
const ord = s => s.split("@")[0].trim();
const X = (s, b = 84) => { const [t, f] = s.split("@").map(x => x.trim()); return f ? (t ? { f: figur(f, b), t } : { f: figur(f, b) }) : t; };
const Xs = (l, b) => l.map(x => X(x, b));
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const f = D(feil).map(x => x.split(">>").map(y => y.trim())); return { n: +n, sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, fig }; });
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
const lesF = s => R(s).map(([n, t, los, hint]) => [+n, t, los, hint]);
const spm = (Q, n, r, hint) => { const q = r.av(Q.filter(x => x.n === n)), f = r.trekk(q.feil, 3), h = Object.fromEntries(f.filter(x => q.hvis[x]).map(x => [x, q.hvis[x]])); return { type: "valg", sp: q.sp, svar: X(q.svar), feil: Xs(f), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, ...(Object.keys(h).length ? { hvis: h } : {}) }; };
const sant = (S, n, r, hint, sp = "Hvilke setninger er sanne?") => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 3 : 4), k = r.hel(1, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const ogS = l => l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l) + ".";
const sort = (sp, kurver, T0, r, antall, hint, b = 78) => { const br = r.bland(kurver.map((_, i) => i)), T1 = T0.filter(t => t[1] < kurver.length), ut = kurver.flatMap((_, i) => r.trekk(T1.filter(t => t[1] === i), 1)); for (const t of r.bland(T1)) if (ut.length < antall && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [X(t[0], b), br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => `**${k}:** ${ogS(ut.filter(t => t[1] === i).map(t => ord(t[0])))}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") }; };
const parO = (sp, L0, r, antall, hint, b = 84) => { const l = []; for (const x of r.bland(L0)) if (l.length < antall && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(x => [X(x[0], b), X(x[1], b)]), hint, losning: l.map(x => `${stor1(ord(x[0]))}${/[?!.]$/.test(ord(x[0])) ? "" : ":"} ${pkt(ord(x[1]))}`).join("\n") }; };
const rekkeO = (sp, L0, r, hint) => { const x = r.av(L0), l = x[1]; return { type: "rekke", sp: x[0] || sp, svar: Xs(l), hint: x[2] || hint, losning: "Slik blir det: " + l.map((t, i) => `${i + 1}. ${pkt(ord(t))}`).join(" ") + (x[3] ? "\n" + x[3] : "") }; };
const fyllO = (L0, n, r, hint, sp = "Velg ordene som passer.") => { const x = r.av(L0.filter(q => q[0] === n)); return { type: "fyll", sp, tekst: x[1], hint: x[3] || hint, losning: `${x[1].replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x[2] ? " " + x[2] : ""}` }; };
const NAVN = ["Nora", "Emil", "Aisha", "Jonas", "Leah", "Ali", "Máret", "Filip", "Sofie", "Yusuf", "Ida", "Isak", "Amina", "Oskar", "Maja", "Elias"];
// Velger oppgaveslag etter nivå: lag({ 1: ["spm", "spm", "slaa"], … }, { spm: (n, r) => …, … })
const lag = (plan, Y) => (n, r) => { const [k, d] = r.av(plan[n]).split(":"); return Y[k](d ? +d : n, r); };
const sprett = (n, r) => Math.max(1, Math.min(5, n + r.av([-1, 0, 0])));
/* ---------- Musikk ---------- */
const M = F.mus, N = n => n === "C5" ? "høy C" : n === "D5" ? "høy D" : M.norsk(n);                 // tonen slik eleven kjenner den
const tl = s => M.tolk(s).filter(x => !x.tegn), sum = s => tl(s).reduce((a, x) => a + x.d, 0);     // notene i en tekst, og slagene til sammen
const navnL = s => tl(s).map(x => x.pause ? "pause" : N(x.n[0])), tn = s => navnL(s).join(", ");
const brei = f => ({ f: `<div class="ftabb-n">${f}</div>` });                                        // et svar som får hele bredden på mobil
const stk = (n, i = "piano", bpm = 96, mer) => ({ n, i, bpm, ...mer });
const ulikeR = (r, n, lag) => { const ut = []; for (let g = 0; g < 400 && ut.length < n; g++) { const x = lag(ut.length); if (x && !ut.includes(x)) ut.push(x); } return ut; };
const CC = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
const TALLORD = ["null", "én", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti"];
const takter = s => s.split("|").map(x => x.trim());
// En rekke toner som henger sammen: mest trinn, noen sprang, aldri samme tone to ganger etter hverandre
const navnRekke = (r, T, k, med) => { for (let g = 0; g < 60; g++) { let i = r.hel(0, T.length - 1); const ut = [T[i]]; while (ut.length < k) { const v = [i - 1, i + 1, i - 1, i + 1, i - 2, i + 2].filter(q => q >= 0 && q < T.length); i = r.av(v); ut.push(T[i]); } if (!med || med.some(x => ut.includes(x))) return ut; } return T.slice(-k); };
// To melodier som skal være svar på samme oppgave, må høres tydelig ulike ut: ulik rytme, eller minst én tone som er tre halvtoner unna og en annen retning
const midL = s => tl(s).filter(x => !x.pause).map(x => M.midi(x.n[0])), retnL = s => midL(s).map((m, i, a) => i ? Math.sign(m - a[i - 1]) : 0).join();
const rytL = s => tl(s).map(x => (x.pause ? "r" : "") + x.d).join();
const langtFra = (a, b) => { const x = midL(a), y = midL(b); return x.length !== y.length || x.some((m, i) => Math.abs(m - y[i]) >= 3) && retnL(a) !== retnL(b); };
const hoyreUlik = (a, b) => rytL(a) !== rytL(b) || langtFra(a, b);
// Akkordene på ukulele, slik strengene klinger, og bassen til dem
const UKA = { C: "G4+C4+E4+C5", Am: "A4+C4+E4", F: "A4+C4+F4", G: "G4+D4+B4", Dm: "A4+D4+F4", Em: "G4+E4+B4" }, BASS = { C: "C3", Am: "A2", F: "F2", G: "G2", Dm: "D3", Em: "E3" };
const PA = { C: "E3+G3+C4", Am: "E3+A3+C4", F: "F3+A3+C4", G: "D3+G3+B3", Dm: "F3+A3+D4", Em: "E3+G3+B3" };
const GROOVE = { basstromme: "x.......x.x.....", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." };
const gk = a => `${UKA[a]} ${UKA[a]}:.5 ${UKA[a]}:.5 ${UKA[a]} ${UKA[a]}`, bs = a => `${BASS[a]}:1.5 ${BASS[a]}:.5 ${BASS[a]} ${BASS[a]}`;
/* ---------- Musikkens form ---------- */
// Små temaer på to takter, laget til Skolen. A slutter hjemme på C, B og C høres tydelig ulike ut.
const TEMA = [
  { A: ["E4 G4 C5 G4 F4 D4 C4:2", "C3:2 C3:2 G2:2 C3:2"], B: ["A4 A4:.5 B4:.5 C5 A4 G4:.5 A4:.5 G4:.5 E4:.5 G4:2", "A2:2 F2:2 C3:2 G2:2"], C: ["D4:.5 D4:.5 D4 F4:.5 F4:.5 F4 A4 B4 G4:2", "D3:2 F2:2 G2:4"] },
  { A: ["G4 E4 G4 E4 F4:.5 E4:.5 D4 C4:2", "C3:2 C3:2 G2:2 C3:2"], B: ["C5:1.5 B4:.5 A4 B4 C5 A4 G4:2", "F2:2 A2:2 F2:2 G2:2"], C: ["E4:.5 F4:.5 E4:.5 D4:.5 E4 A4 D4:.5 E4:.5 D4:.5 C4:.5 D4:2", "A2:4 G2:4"] },
  { A: ["C4:.5 D4:.5 E4 G4 E4 D4 G4 C4:2", "C3:2 C3:2 G2:2 C3:2"], B: ["C5 C5 A4 A4 B4 B4 G4:2", "A2:2 F2:2 G2:4"], C: ["F4:1.5 G4:.5 A4 F4 E4:1.5 F4:.5 G4 E4", "F2:4 C3:4"] },
  { A: ["C5 G4 A4 E4 F4 D4 C4:2", "C3:2 A2:2 G2:2 C3:2"], B: ["D4:.5 E4:.5 F4:.5 G4:.5 A4 F4 G4:.5 F4:.5 E4:.5 D4:.5 D4:2", "D3:4 G2:2 D3:2"], C: ["G4:.5 G4:.5 G4 C5:.5 C5:.5 C5 B4 A4 G4:2", "C3:2 F2:2 G2:4"] }
];
// Et stykke av deler: form = "ABA". byttInst: hver del får sitt eget instrument
const FINST = { A: "piano", B: "klarinett", C: "marimba" };
const formlyd = (T, form, { bytt = false, i = "piano", bpm = 132 } = {}) => { const spor = {}; [...form].forEach((q, j) => { (bytt ? [...new Set(form)] : ["x"]).forEach(k => { (spor[k] = spor[k] || []).push(!bytt || k === q ? T[q][0] : "r:8"); }); }); return { spor: [...Object.entries(spor).map(([k, l]) => ({ n: l.join(" "), i: bytt ? FINST[k] : i })), { n: [...form].map(q => T[q][1]).join(" "), i: "cello", s: .55 }], bpm }; };
const formtekst = (T, form) => [...form].map((q, j) => `Del ${j + 1}: ${navnL(T[q][0]).slice(0, 4).join(", ")} …`).join(" ");
const FNAVN = { ABA: "Noe kommer, noe nytt kommer, og det første kommer tilbake.", ABACA: "Det første kommer tilbake flere ganger, med noe nytt imellom." };
const kart = (f, o = {}) => F.formkart([...f], { alt: "Et formkart", ...o });
const FO_Q = lesQ(`
1 # Hva mener vi med musikkens form? # hvordan delene er satt sammen # hvor stort instrumentet er|hvor sterkt vi spiller|hva sangen heter # Vi gir delene bokstaver: A, B, C. Like deler får samme bokstav. # Tenk på et hus med rom.
1 # To deler er helt like. Hvilke bokstaver får de? # samme bokstav # to ulike bokstaver|et tall og en bokstav|ingen bokstav # Hører du A en gang til, skriver du A en gang til. # Hva gjør vi med like ting?
1 # Hva heter delen i en sang som kommer igjen med samme tekst? # refreng # vers|pause|tittel # Det er ofte den delen alle kan. # Den synger du på vei hjem.
1 # Hva er annerledes fra vers til vers? # teksten # instrumentet til trommeslageren|navnet på sangen|komponisten # Verset forteller historien videre. Melodien er ofte lik. # Hva må du lese på nytt?
1 # En sang har delene A, B, A. Hvilken del kommer to ganger? # A # B|begge|ingen # A er først og sist. B står i midten. # Tell bokstavene.
2 # Hva er spesielt med formen ABA? # Begynnelsen kommer tilbake til slutt. # Alle delene er ulike.|Det er bare én del.|Midtdelen kommer to ganger. # Mellom de to A-ene kommer noe nytt. # Se på første og siste bokstav.
2 # Hva kaller vi en form der A kommer tilbake flere ganger, som ABACA? # rondo # kanon|unisont|pause # Ordet er i slekt med ordet «rund». # Det handler om å gå i rundt.
2 # Hva er en intro? # det som kommer aller først # det som kommer aller sist|det sterkeste stedet|teksten i verset # Introen gjør oss klare til sangen. # Tenk på ordet «introdusere».
2 # Hva er en bro i en sang? # en ny del som skiller seg ut # det første ordet i sangen|det samme som refrenget|en lang pause uten lyd # Broen kommer ofte bare én gang, før det siste refrenget. # Den fører oss over til noe.
2 # Hvor mange ulike deler er det i ABACA? # tre # fem|to|én # Det er fem deler til sammen, men bare tre ulike: A, B og C. # Tell bokstavene som er forskjellige.
3 # Hvorfor er det fint at noe kommer tilbake i musikken? # Vi kjenner det igjen. # Da slipper vi å høre etter.|Da blir låta stille.|Da trengs det ingen melodi. # Hjernen liker en blanding av kjent og nytt. # Hvordan føles det å høre refrenget på nytt?
3 # Hvorfor lager komponister en B-del? # for å gi noe nytt # for at musikerne skal få en lur|for å gjøre stykket feil|for at ingen skal kjenne det igjen # Uten noe nytt kan musikken bli kjedelig. # Hva hender hvis alt er likt?
3 # Hvilke to ting kan gjøre at en B-del høres ny ut? # ny melodi og ny styrke # nytt papir og ny blyant|ny stol og nye sko|ny tittel og nytt navn # Nytt tempo, nye instrumenter og nye akkorder virker også. # Hva kan du høre?
3 # «Blinke, blinke, stjerne» begynner og slutter likt. Hvilken form er det? # ABA # ABC|AAA|ABB # «Høyt der oppe …» er B-delen. # Syng den inni deg.
3 # En rondo begynner med A. Hva kommer rett etter hver nye del? # A # B|slutten|en pause # ABACA: etter B kommer A, og etter C kommer A. # Hva er det som alltid kommer tilbake?
4 # En poplåt har formen vers, refreng, vers, refreng, bro, refreng. Hvor mange ganger hører du refrenget? # tre # to|fire|seks # Refrenget er på plass nummer 2, 4 og 6. # Tell bare ordet «refreng».
4 # Hvordan gjør mange artister det siste refrenget ekstra stort? # Flere instrumenter og stemmer blir med. # De tar bort melodien.|De spiller det baklengs.|De slutter å synge. # Delen er den samme, men klangen er rikere. # Hvordan kan det samme bli mer?
4 # Du hører A, så A med litt pynt, så B, så A. Hvordan kan du skrive den andre delen? # A' (A med en strek) # B|C|0 # Streken betyr «nesten lik». Vi sier «A merket». # Er den ny, eller nesten som den første?
4 # Hvorfor passer rondo godt når klassen skal komponere sammen? # Grupper kan lage hver sin nye del. # Alle må spille det samme hele tida.|Man trenger bare én tone.|Den kan ikke ha rytme. # Alle spiller A sammen, og gruppene lager B, C og D. # Hvem kan lage det nye?
4 # Hva er forskjellen på ABA og ABC? # I ABA kommer den første delen tilbake. # I ABA er alle delene ulike.|I ABC er alle delene like.|I ABC er det bare én del. # I ABC kommer det noe nytt hele tiden. # Se på den siste bokstaven.
5 # Et stykke har formen ABA. Hver del er åtte takter. Klassen vil gjøre det til en rondo med tre A-er. Hvor mange takter blir det? # 40 # 24|32|48 # ABACA har fem deler: 5 · 8 = 40. # Skriv opp bokstavene først.
5 # Hvorfor kan en låt uten refreng likevel føles hel? # Andre ting kan komme tilbake, som et riff. # Alle låter har refreng.|Den varer kortere.|Publikum lager refrenget selv. # Form handler om gjentakelse og forandring, ikke bare om refreng. # Hva mer kan gjentas?
5 # Du lager musikk til en tegnefilm der helten går ut, møter en drage og kommer hjem. Hvilken form passer? # ABA # AAA|ABC|AAB # Hjemme er A, dragen er B, og hjemme igjen er A. # Hvor begynner og slutter helten?
5 # En sang har 4 vers og refreng etter hvert vers. Verset er 8 takter og refrenget 4. Hvor lang er sangen? # 48 takter # 12 takter|32 takter|36 takter # 8 + 4 = 12, og 4 · 12 = 48. # Hvor lang er én runde med vers og refreng?`);
const FO_S = lesS(`
1 # Like deler får samme bokstav. # Hver del må ha en ny bokstav.
1 # Refrenget kommer igjen flere ganger. # Refrenget kommer bare én gang.
2 # I ABA er første og siste del like. # I ABA er alle tre delene ulike.
2 # I en rondo kommer A tilbake hele tiden. # I en rondo kommer A bare i starten.
3 # B-delen gir oss noe nytt. # B-delen er alltid helt lik A.
3 # Versene har ofte ny tekst og samme melodi. # Versene har alltid samme tekst.
4 # En bro kommer ofte før det siste refrenget. # En bro er det aller første i en låt.
4 # ABACA har tre ulike deler. # ABACA har fem ulike deler.
5 # Gjentakelse gjør musikk lettere å huske. # Gjentakelse gjør at vi glemmer musikken.
5 # Form finnes i sanger, slåtter og symfonier. # Form finnes bare i poplåter.`);
const FO_F = lesF(`
2 # I formen ABA kommer [A|B|C] både først og sist. Midtdelen er [ny|lik|stille].
3 # I en rondo som ABACA kommer [A|B|C] tilbake mellom de nye delene. Den har [tre|fem|to] ulike deler.
4 # Mange poplåter begynner med en [intro|bro|rondo]. Så kommer vers og [refreng|pause|kanon]. En [bro|tittel|innteling] kommer ofte bare én gang.
5 # Når noe kommer [tilbake|for sent|bort], kjenner vi det igjen. Når noe er [nytt|likt|stille], blir vi nysgjerrige.`);
const FO_T = lesT(`
0 # har ny tekst hver gang
0 # forteller historien videre
0 # kommer før det første refrenget
1 # har samme tekst hver gang
1 # alle synger med
1 # har ofte tittelen på låta i teksten
1 # er ofte sterkest
2 # kommer aller først
2 # gjør oss klare til sangen
2 # har ofte bare instrumenter
3 # kommer ofte bare én gang
3 # er noe nytt før det siste refrenget`);
// Sanger fra sangboka der formen er sikker, linje for linje
const FSANG = [["Blinke, blinke, stjerne", "blinke_stjerne", "ABA", [[1, 4], [5, 8], [9, 12]]], ["Alle fugler", "alle_fugler", "ABA", [[1, 4], [5, 8], [9, 12]]], ["Skru opp!", "skru_opp", "AB", [[1, 8], [9, 16]]]];
ferdighet({
  id: "mu4-form", fag: "musikk", trinn: 4, kap: "Lag din egen musikk", navn: "ABA, rondo og refreng", ikon: "🧱", om: "Musikk er bygd av deler. Finn delene, og bygg med dem selv.",
  forklar: () => [
    { t: "Hør på hele stykket. Det har tre deler. Er noen av dem like?", f: F.lyd(formlyd(TEMA[0], "ABA", { bytt: true }), { t: "Hør stykket" }) },
    { t: "Den siste delen var lik den første! Vi gir delene bokstaver. **Like deler får samme bokstav.** Formen er **ABA**. Trykk og hør hver del.", f: kart("ABA") + F.lyder([formlyd(TEMA[0], "A", { bytt: true }), formlyd(TEMA[0], "B", { bytt: true })], { navn: ["A", "B"] }) },
    { t: "Det er som et hjem: Du er *hjemme* (A), drar *ut på tur* (B) og kommer *hjem igjen* (A).", f: F.svg(350, 104, [["🏠", "A: hjemme"], ["⛰️", "B: på tur"], ["🏠", "A: hjemme igjen"]].map(([e, t], i) => A.vis(F.tx(58 + i * 117, 56, e, { s: 46 }) + F.tx(58 + i * 117, 92, t, { s: 15 }), .2 + i * .5)).join("") + A.tegn(`<path d="M96 40h36M130 32l10 8-10 8M213 40h36M247 32l10 8-10 8" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`, .6), { alt: "Hjemme, på tur og hjemme igjen", maks: 440 }) },
    { t: "I en **rondo** kommer A tilbake mange ganger, med noe nytt imellom: **ABACA**. Rekk opp hånda hver gang du hører A!", f: kart("ABACA") + F.lyd(formlyd(TEMA[2], "ABACA", { bytt: true }), { t: "Hør rondoen" }) },
    { t: "Mange sanger har **vers** og **refreng**. *Verset* får ny tekst hver gang. *Refrenget* er likt hver gang. Hør «Skru opp!»: først verset, så refrenget.", f: F.formkart(["vers", "refreng", "vers", "refreng"], { alt: "Vers, refreng, vers, refreng" }) + F.lyder([F.sangstykke("skru_opp", { takter: [1, 8] }), F.sangstykke("skru_opp", { takter: [9, 16] })], { navn: ["Vers", "Refreng"] }) },
    { t: "Låter kan ha flere deler. En **intro** kommer først. En **bro** er noe nytt, og den kommer ofte rett før det siste refrenget. En **outro** er slutten.", f: F.formkart(["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng", "outro"], { alt: "Kart over en poplåt" }) },
    { t: "Hvorfor gjør vi dette? Når noe **kommer tilbake**, kjenner vi det igjen og blir glade. Når noe er **nytt**, spisser vi ørene. God musikk har begge deler.", f: F.lyder([formlyd(TEMA[1], "AAA"), formlyd(TEMA[1], "ABA")], { navn: ["Alt likt", "Noe nytt i midten"] }) },
    { t: "Nå du! Lag en rondo med kroppen. **A** er tramp, klapp, tramp, klapp. **B** finner du på selv. Så A igjen, en ny **C** og A til slutt. Få gjerne med deg noen!", f: F.kroppsrytme("t k t k", { puls: 1, alt: "A-delen: tramp, klapp, tramp, klapp" }) + kart("ABACA") }
  ],
  oppgave: lag({ 1: ["spm", "ulik", "form:1", "antall", "vr", "sant", "kart1"], 2: ["spm", "form", "antall", "vr", "fyll", "kart1", "sort"], 3: ["spm", "form", "mangler", "sang", "fyll", "nyA", "regn"], 4: ["spm", "form", "nyA", "regn", "sort", "sang", "sant"], 5: ["spm", "form", "regn", "mangler", "nyA", "fri", "fyll"] }, {
    spm: (n, r) => spm(FO_Q, n, r, "Skriv opp delene med bokstaver."),
    sant: (n, r) => sant(FO_S, n, r, "Tenk på bokstavene A, B og C."),
    fyll: (n, r) => fyllO(FO_F, n, r, "Les hele setningen først."),
    sort: (n, r) => sort("Hvilken del av låta er dette?", ["Vers", "Refreng", "Intro", "Bro"].slice(0, n < 3 ? 3 : 4), FO_T, r, n < 3 ? 5 : 6, "Tenk på en låt du kan."),
    ulik: (n, r) => { const T = r.av(TEMA), f = r.av(["ABA", "AAB", "BAA"]), i = f.indexOf("B"), b = r.sjanse(.4); return { type: "valg", sp: "Du hører tre deler. To er like. Hvilken er annerledes?", hor: formlyd(T, f, { bytt: b, i: r.av(["piano", "floyte", "marimba", "klarinett"]) }), sakte: true, hortekst: formtekst(T, f), valg: ["den første", "den andre", "den tredje"], svar: ["den første", "den andre", "den tredje"][i], hint: "Nynn starten på hver del.", losning: `Den ${["første", "andre", "tredje"][i]} delen har en egen melodi. Med bokstaver blir det ${f.replace(/B/, "b").replace(/A/g, i === 0 ? "B" : "A").replace("b", i === 0 ? "A" : "B")}.` }; },
    form: (n, r) => { const P = n < 2 ? ["ABA", "AAB", "ABB"] : n < 4 ? ["ABA", "AABA", "ABACA", "AAB", "ABAB"] : ["ABACA", "AABA", "ABCA", "ABAC", "ABCBA", "AABB", "ABACABA".slice(0, 5)].filter((x, i, a) => a.indexOf(x) === i), T = r.av(TEMA), f = r.av(P), g = r.trekk(P.filter(x => x !== f), n < 2 ? 2 : 3); return { type: "valg", sp: r.av(["Lytt, og finn riktig kart.", "Hvilken form har stykket?"]), hor: formlyd(T, f, { bytt: n < 3 || r.sjanse(.25), i: r.av(["piano", "floyte", "fiolin", "marimba"]) }), sakte: true, hortekst: formtekst(T, f), ...(n < 4 || r.sjanse(.5) ? { svar: brei(kart(f)), feil: g.map(x => brei(kart(x))) } : { svar: f, feil: g }), hint: "Gi den første delen bokstaven A. Hver gang du hører noe nytt, tar du neste bokstav.", losning: `Formen er ${f}. ${FNAVN[f] || ""}`.trim() }; },
    antall: (n, r) => { const T = r.av(TEMA), f = r.av(n < 2 ? ["ABA", "AAB", "ABAB", "ABB", "AABA"] : ["ABACA", "AABA", "ABAC", "ABACABA".slice(0, 5), "AABACA", "ABACAA"].filter((x, i, a) => a.indexOf(x) === i)), k = [...f].filter(x => x === "A").length; return { type: "tall", sp: "Den første delen heter A. Hvor mange ganger hører du A i hele stykket?", hor: formlyd(T, f, { bytt: r.sjanse(.4), i: r.av(["piano", "marimba", "floyte"]) }), sakte: true, hortekst: formtekst(T, f), svar: k, enhet: "ganger", hint: "Løft en finger hver gang A kommer. Husk den første!", losning: `Formen er ${f}. A kommer ${k} ganger.` }; },
    vr: (n, r) => { const V = r.sjanse(.5); if (r.sjanse(.5)) return { type: "valg", sp: "Du hører en bit av «Skru opp!». Er det verset eller refrenget?", hor: F.sangstykke("skru_opp", { takter: V ? [r.av([1, 5]), 8] : [r.av([9, 13]), 16], bpm: r.hel(108, 124) }), hortekst: V ? "«Lokket på en bokse sier klang, plutselig er alt i rommet sang!»" : "«Skru opp! Skru opp!»", valg: ["verset", "refrenget"], svar: V ? "verset" : "refrenget", hint: "Refrenget begynner med lange toner: Skru opp! Skru opp!", losning: V ? "Verset har mange korte toner og forteller hva som skjer." : "Refrenget har de lange tonene «Skru opp!» og kommer igjen hver gang." }; const L = r.av([["Regnet på en rute teller fem,", "vers", "Skru opp! Skru opp!", "refreng"], ["Gaffel, gryte, kost og et stort fat,", "vers", "Hele rommet er en trommekropp!", "refreng"], ["Blyanten min trommer på et bord,", "vers", "Vi vil aldri, aldri, aldri si stopp!", "refreng"]]), q = r.sjanse(.5); return { type: "valg", sp: `Hvor i «Skru opp!» hører denne linja til?\n«${q ? L[0] : L[2]}»`, valg: ["i et vers", "i refrenget"], svar: q ? "i et vers" : "i refrenget", hint: "Refrenget har den samme teksten hver gang, og handler om tittelen.", losning: q ? "Linja forteller noe nytt. Den står i et vers." : "Linja kommer igjen hver gang. Den står i refrenget." }; },
    kart1: (n, r) => { const P = ["ABA", "ABAC", "ABACA", "AABA", "AAB", "ABCA", "ABAB"], f = r.av(P), k = r.hel(0, 2); if (k < 1) { const i = r.hel(0, f.length - 1), l = f[i]; return { type: "tall", sp: `Se på kartet. Hvor mange ganger kommer del ${l}?`, fig: kart(f), svar: [...f].filter(x => x === l).length, enhet: "ganger", hint: "Tell like bokstaver.", losning: `${l} står ${[...f].filter(x => x === l).length} ${[...f].filter(x => x === l).length < 2 ? "gang" : "ganger"} i ${f}.` }; } if (k < 2) return { type: "tall", sp: "Hvor mange ULIKE deler har stykket?", fig: kart(f), svar: new Set(f).size, enhet: "deler", hint: "Like bokstaver teller bare én gang.", losning: `De ulike delene er ${og([...new Set(f)])}. Det er ${new Set(f).size}.` }; const g = r.trekk(P.filter(x => x !== f), 3); return { type: "valg", sp: "Hvilken form viser kartet?", fig: F.formkart([...f], { navn: Object.fromEntries([...new Set(f)].map((x, i) => [x, ["melodi 1", "melodi 2", "melodi 3"][i]])), alt: "Et formkart" }).replace(/>([ABC])<\/text>/g, "></text>"), svar: f, feil: g, hint: "Melodi 1 heter A, melodi 2 heter B, og melodi 3 heter C.", losning: `Kartet viser ${[...f].map(x => "melodi " + (x.charCodeAt(0) - 64)).join(", ")}. Det blir ${f}.` }; },
    mangler: (n, r) => { const [f, i, los] = r.av([["ABACA", 2, "I en rondo kommer A tilbake etter hver nye del."], ["ABACA", 4, "En rondo slutter med A."], ["ABACA", 3, "Mellom A-ene skal det være noe nytt. B er brukt, så nå kommer C."], ["ABACADA", 5, "B og C er brukt. Neste nye del heter D."], ["ABACADA", 6, "En rondo slutter med A."], ["ABACADA", 4, "Etter C kommer A tilbake."]]); const lyd = !f.includes("D") && r.sjanse(.5), T = r.av(TEMA); return { type: "valg", sp: lyd ? "Hør rondoen. Hvilken bokstav skal stå der spørsmålstegnet er?" : "Dette er en rondo. Hvilken bokstav mangler?", fig: kart(f, { spor: i }), ...(lyd ? { hor: formlyd(T, f, { i: r.av(["piano", "marimba"]) }), sakte: true, hortekst: formtekst(T, f) } : {}), valg: f.includes("D") ? ["A", "B", "C", "D"] : ["A", "B", "C"], svar: f[i], hint: "I en rondo er annenhver del A.", losning: `Rondoen er ${f}. ${los}` }; },
    sang: (n, r) => { const [t, id, f, d] = r.av(FSANG.slice(0, 2)), k = r.sjanse(.5), i = r.hel(0, 2); return k ? { type: "valg", sp: `Hør «${t}». Delene er like lange. Hvilken form har sangen?`, hor: F.sangstykke(id, { bpm: 132 }), sakte: true, hortekst: d.map((x, j) => `Del ${j + 1}: ${navnL(takter(F.SANGER[id].n).slice(x[0] - 1, x[1]).join(" ")).slice(0, 6).join(", ")} …`).join(" "), svar: f, feil: ["ABC", "AAB", "ABB"], hint: "Hvordan begynner den siste delen?", losning: `Den siste delen er lik den første. Formen er ${f}.` } : { type: "valg", sp: `«${t}» har formen ABA. Hvilken del hører du?`, hor: F.sangstykke(id, { takter: d[i], bpm: 116 }), sakte: true, hortekst: `Tonene er ${navnL(takter(F.SANGER[id].n).slice(d[i][0] - 1, d[i][1]).join(" ")).slice(0, 6).join(", ")} … A begynner på C.`, valg: ["A", "B"], svar: f[i], hint: "Kjenner du igjen starten på sangen?", losning: f[i] === "A" ? "Det er begynnelsen, som kommer igjen til slutt. Den heter A." : "Dette er midten av sangen. Den heter B." }; },
    nyA: (n, r) => { const T = r.av(TEMA), a = T.A[0], P = { styrke: "sterkere", tempo: "raskere", inst: "på et nytt instrument", lavt: "en oktav dypere" }, k = r.av(Object.keys(P)), i1 = r.av(["piano", "floyte"]), i2 = k === "inst" ? r.av(["trompet", "cello", "marimba"]) : i1; const spor = [{ n: `p ${a} r:1`, i: i1 }]; const sek = k === "styrke" ? `f ${a}` : a; let h; if (k === "tempo") h = [{ n: a, i: i1, bpm: 96 }, { n: a, i: i1, bpm: 160 }]; else h = [{ spor: [{ n: `p ${a}`, i: i1 }], bpm: 116 }, { spor: [{ n: `${k === "styrke" ? "f" : "p"} ${a}`, i: i2, o: k === "lavt" ? -12 : 0 }], bpm: 116 }]; return { type: "valg", sp: "A kommer tilbake, men litt forandret. Hva er nytt andre gang?", hor: h, hornavn: ["Første gang", "Andre gang"], hortekst: { styrke: "Første gang: p (svakt). Andre gang: f (sterkt). Tonene er like.", tempo: "Første gang: 96 slag i minuttet. Andre gang: 160 slag i minuttet.", inst: `Første gang: ${i1 === "piano" ? "piano" : "fløyte"}. Andre gang: ${i2}. Tonene er like.`, lavt: "Alle tonene er åtte trinn lavere andre gang." }[k], svar: "Den er " + P[k] + ".", feil: Object.keys(P).filter(x => x !== k).map(x => "Den er " + P[x] + "."), hint: "Melodien er lik. Lytt til styrke, fart, klang og høyde.", losning: `Den er ${P[k]}. Melodien er den samme, så vi kan skrive A' (A merket).` }; },
    regn: (n, r) => { const k = r.hel(0, 2), f = r.av(["ABA", "ABACA", "AABA", "ABAB"]), t = r.av([4, 8, 8, 16]); if (k < 1) return { type: "tall", sp: `Et stykke har formen ${f}. Hver del er ${t} takter. Hvor mange takter er det til sammen?`, svar: f.length * t, enhet: "takter", hint: `${f} har ${f.length} deler.`, losning: `${f.length} · ${t} = ${f.length * t}.` }; if (k < 2) { const i = r.hel(1, f.length - 1); return { type: "tall", sp: `Hver del er ${t} takter. I hvilken takt begynner del nummer ${i + 1} i ${f}?`, fig: kart(f), svar: i * t + 1, hint: `Hvor mange takter er ferdige før del ${i + 1}?`, losning: `${i} · ${t} = ${i * t} takter er ferdige. Da begynner del ${i + 1} i takt ${i * t + 1}.` }; } const v = r.hel(2, 5), a = r.av([8, 16]), b = r.av([4, 8]); return { type: "tall", sp: `En sang har ${v} vers på ${a} takter. Etter hvert vers kommer et refreng på ${b} takter. Hvor lang er sangen?`, svar: v * (a + b), enhet: "takter", hint: "Regn ut ett vers og ett refreng først.", losning: `${a} + ${b} = ${a + b}, og ${v} · ${a + b} = ${v * (a + b)}.` }; },
    fri: (n, r) => { const [sp, eks] = r.av([["Velg en sang du kan. Hvilke deler har den? Hva kommer tilbake?", "I «Skru opp!» kommer først et vers, så refrenget. Verset har ny tekst andre gang, men refrenget er helt likt. Det synger alle med på."], ["Lag en rondo til klassen: ABACA. Skriv hva som skjer i hver del.", "A: Alle tramper og klapper. B: Gruppe 1 spiller stavspill. A: Alle igjen. C: Gruppe 2 lager regnlyder. A: Alle, men sterkere."], ["Fortell en liten historie som passer til musikk med formen ABA.", "A: En katt sover i sola. B: Det kommer en hund, og katten klatrer opp i et tre. A: Hunden går, og katten sover igjen."]]); return { type: "fri", sp, sjekk: ["Jeg har skrevet delene i riktig rekkefølge.", "Jeg har skrevet hva som kommer tilbake.", "Jeg har skrevet hva som er nytt."], eksempel: eks, min: 14, hint: "Bruk bokstavene A, B og C, eller ordene vers og refreng.", losning: `Et eksempel: ${eks}` }; }
  })
});
}
