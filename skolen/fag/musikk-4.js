/* Skolen: musikk, 4. trinn, del 1: les og spill. Formatet står i OPPSKRIFT.md, tegningene og lydene i tegn/, og planen i plan/musikk-4.js. */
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
const figur = (f, b) => { if (!f) return undefined; const [k, id] = f.split(":").map(q => q.trim()), v = { alt: "Tegning", ...(b ? { b } : {}) }; if (!id) return FIG[k](b); return { inst: () => F.instrument(id, v), lyd: () => F.lydmerke(id, v), dans: () => F.danser(id, v), kropp: () => F.kropp(id, v), spiller: () => F.spiller(id, v), bilde: () => F.bilde(id) }[k](); };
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
const UKA = { C: "G4+C4+E4+C5", Am: "A4+C4+E4", F: "A4+C4+F4", G: "G4+D4+B4" }, BASS = { C: "C3", Am: "A2", F: "F2", G: "G2", Dm: "D3", Em: "E3" };
const PA = { C: "E3+G3+C4", Am: "E3+A3+C4", F: "F3+A3+C4", G: "D3+G3+B3", Dm: "F3+A3+D4", Em: "E3+G3+B3" };
const GROOVE = { basstromme: "x.......x.x.....", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." };
/* ---------- Les melodier i en hel oktav ---------- */
const PLASS = { C4: "på hjelpelinja under", D4: "rett under linje 1", E4: "på linje 1", F4: "i mellomrom 1", G4: "på linje 2", A4: "i mellomrom 2", B4: "på linje 3", C5: "i mellomrom 3" };
const NYE = ["B4", "C5"];
const ett = (n, v = {}) => F.noter(n, { b: 190, slutt: false, alt: "En note på notelinjene", ...v });
// Melodier laget til Skolen: fire takter i C-dur, fra C til høy C. Hver takt går opp, og de slutter på C
const MELODIER = ["C4 E4 G4 E4 | A4 B4 C5:2 | A4 G4 E4 D4 | C4:4", "G4 E4 G4 C5 | B4 A4 G4:2 | F4 E4 D4 G4 | C4:4", "C5 B4 A4 G4 | A4 G4 E4:2 | F4 E4 D4 E4 | C4:4", "E4 G4 C5 G4 | A4 A4 G4:2 | F4 A4 B4 G4 | C5:4", "C4 D4 E4 G4 | C5:2 B4:2 | A4 F4 G4 B4 | C5:4", "G4 A4 B4 C5 | G4:2 E4:2 | D4 E4 F4 D4 | C4:4", "E4 F4 G4 C5 | B4 G4 A4:2 | G4 F4 E4 D4 | C4:4", "C5 G4 E4 G4 | A4 B4 C5:2 | B4 A4 G4 B4 | C5:4", "C4 G4 E4 G4 | F4 A4 G4:2 | E4 C5 B4 D4 | C4:4", "G4 G4 A4 B4 | C5 A4 G4:2 | E4 F4 D4 E4 | C4:4", "E4 D4 C4 E4 | G4 A4 B4:2 | C5 A4 F4 D4 | C4:4", "C5 A4 F4 A4 | G4 E4 C4:2 | D4 F4 A4 B4 | C5:4"];
const HORD = [["AHA", "Du sier det når du plutselig skjønner noe."], ["HAHA", "Det er lyden av latter."], ["HEHE", "Det er lyden av en litt lur latter."], ["HAGE", "Der vokser det blomster og busker."], ["HEGG", "Det er et tre med hvite blomster."], ["HADDE", "«Jeg har en ball i dag. I går … jeg to.»"], ["DAG", "Det motsatte av natt."], ["EGG", "Høna legger det."], ["FAG", "Matte er et, og musikk er et annet."], ["FACE", "Det engelske ordet for ansikt."], ["HAGEFEE", "Et lite eventyrvesen som passer på blomstene."]];
const tilNote = c => c === "H" ? "B4" : c + "4";
const LES_Q = lesQ(`
1 # Hvilken tone kommer rett etter A når vi går oppover? # H # B|I|F # Tonene heter C, D, E, F, G, A, H og så C igjen. # Det er ikke B, selv om det er slik i alfabetet.
1 # Hva heter tonen på linje 3, midt på notelinjene? # H # A|G|F # Linje 3 er den midterste linja, og der står H. # A er i mellomrommet rett under.
1 # Hvor mange linjer er det på notelinjene? # fem # fire|seks|åtte # Vi teller linjene nedenfra: 1, 2, 3, 4, 5. # Tell med fingrene på én hånd.
1 # Hva heter tonen som kommer rett etter H oppover? # C # D|I|A # Etter H begynner vi på nytt med C. Vi kaller den høy C. # Tonerekka begynner på nytt.
1 # Hva kaller vi avstanden fra C til neste C? # en oktav # en takt|en pause|en akkord # Okta betyr åtte. Det er åtte toner når du teller med begge C-ene. # Tenk på en blekksprut. Den heter octopus på engelsk.
2 # Hvor mange toner er det fra C til høy C når du teller med begge? # åtte # sju|ni|ti # C, D, E, F, G, A, H, C. Det er åtte toner. # Tell på fingrene.
2 # Hva er likt med C og høy C? # De har samme navn. # De står på samme plass.|De er like lyse.|De varer like lenge. # Den ene er lysere enn den andre, men de har samme navn og passer godt sammen. # Tenk på navnet.
2 # Hvilke toner står på linjene, når vi går nedenfra? # E, G, H, D, F # F, A, C, E, G|C, D, E, F, G|A, H, C, D, E # Huskeregelen er: Elgen Går Hver Dag Forbi. # Linje 1 er E.
2 # Hvilke toner står i mellomrommene, når vi går nedenfra? # F, A, C, E # E, G, H, D|C, D, E, F|G, A, H, C # Det blir det engelske ordet for ansikt: {en:face}. # Mellomrom 1 er F.
2 # Hvilken tone er lysest? # høy C # H|A|G # Jo høyere noten står, jo lysere er tonen. # Hvem står høyest på notelinjene?
3 # Hva er lurt å gjøre først når du får en ny melodi? # se på taktarten og første tone # spille den fort gjennom|lære bare den siste takten|skrive alle notene på nytt # Da vet du hvordan du skal telle, og hvor du skal begynne. # Hva må du vite før du starter?
3 # Hvorfor klapper vi rytmen før vi spiller tonene? # Da øver vi på én ting av gangen. # Da blir tonene lysere.|Da slipper vi å lese notene.|Da varer melodien lenger. # Når rytmen sitter, er det lettere å få med tonene. # Er det lett å gjøre alt på én gang?
3 # Takt 1 og takt 3 er helt like. Hva kan du bruke det til? # Du trenger bare å øve på den én gang. # Du kan hoppe over takt 3.|Du må spille takt 3 sterkere.|Du kan spille takt 3 baklengs. # Like takter spilles likt. Da er melodien kortere enn du tror! # Hvor mange ulike takter må du lære?
3 # Hva betyr det at en melodi går i trinn? # Den går til nabotonen hver gang. # Den hopper en oktav hver gang.|Den blir på samme tone.|Den har en pause mellom tonene. # Trinn er små skritt, som i en trapp. # Tenk på en trapp.
3 # Hvor sakte skal du spille første gang? # så sakte at du får det riktig # så sakte at ingen hører det|like fort som i filmen|så fort du klarer # Først riktig, så litt raskere. Da lærer fingrene det rette. # Hva er viktigst først?
4 # Hvorfor høres C og høy C så like ut? # Den høye svinger akkurat dobbelt så fort. # De står på samme linje.|De spilles på samme tangent.|De varer akkurat like lenge. # Når den ene svinger dobbelt så fort som den andre, smelter tonene sammen. # Tenk på hvordan lyden svinger.
4 # Du ser et sprang fra C helt opp til høy C. Hva hører du? # et stort hopp opp til samme tone # et lite skritt opp|et stort hopp ned|to toner som er helt like # Det er et oktavsprang, og tonen heter det samme. # Hvor langt er det mellom dem?
4 # En melodi begynner på G og slutter på C. Hvor kjennes det ut som at den er ferdig? # på C # på G|midt i melodien|på den lengste tonen # Når melodien går i C, er C hjemme. # Hvilken tone er «hjemme»?
4 # Hva hjelper det å synge tonenavnene mens du leser? # Øret, øyet og munnen lærer sammen. # Notene blir større.|Du slipper å telle takten.|Melodien får flere toner. # Når du bruker flere sanser, husker du bedre. # Hvor mange sanser bruker du?
4 # Du kjenner G på linje 2. Hvordan finner du H fort? # gå opp til neste linje # gå ned til neste linje|gå opp til neste mellomrom|gå helt opp til linje 5 # H er på linje 3, rett over G. Fra linje til linje hopper vi over én tone. # Hvilken linje er H på?
5 # Ali spiller riktig i takt 1, men stopper alltid i takt 2. Hva bør han øve på? # bare takt 2, sakte # hele melodien, raskt|bare takt 1, sterkt|den siste takten, baklengs # Det hjelper mest å øve der det er vanskelig. Etterpå setter han takt 1 og 2 sammen. # Hvor sitter problemet?
5 # Nora sier: «Hvis jeg flytter alle notene én oktav opp, blir det en ny sang.» Hva svarer du? # Det er samme sang, bare lysere. # Det er en helt ny sang.|Det er samme sang, bare raskere.|Det er samme sang baklengs. # Vi kjenner igjen melodien fordi avstandene er de samme. # Tenk på når en voksen og et barn synger samme sang.
5 # To melodier har de samme tonene i samme rekkefølge. Kan de likevel høres ulike ut? # Ja, hvis rytmen er ulik. # Nei, de må bli like.|Ja, hvis arket er større.|Nei, ikke på piano. # Toner og rytme lager melodien sammen. # Hva mer enn toner er det i en melodi?
5 # Hva er den beste måten å lære en melodi på åtte takter på? # ta to takter om gangen # ta alt på én gang, igjen og igjen|begynne midt inne i takt 5|bare høre på andre spille # Små biter sitter fortere. Så setter vi bitene sammen. # Er det lett å huske mye på én gang?`);
const LES_S = lesS(`
1 # Etter A kommer H. # Etter A kommer B.
1 # Høy C er lysere enn C. # Høy C er mørkere enn C.
2 # En oktav er åtte toner når du teller med begge endene. # En oktav er fem toner når du teller med begge endene.
2 # H står på linje 3. # H står på linje 5.
2 # Høy C står i mellomrom 3. # Høy C står på hjelpelinja under.
3 # Like takter trenger du bare å lære én gang. # Like takter må du lære på nytt hver gang.
3 # Det er lurt å øve sakte først. # Det er lurt å øve så fort du kan først.
4 # C og høy C passer godt sammen. # C og høy C skurrer når de spilles sammen.
4 # Fra linje til neste linje hopper vi over én tone. # Fra linje til neste linje kommer nabotonen.
5 # Det hjelper mest å øve på takten som er vanskelig. # Det hjelper mest å øve på takten du kan best.
5 # En melodi er den samme om den spilles en oktav høyere. # En melodi blir en annen om den spilles en oktav høyere.`);
const LES_F = lesF(`
1 # Tonene oppover heter C, D, E, F, G, A, [H|B|I] og så [C|D|J].
1 # Når notene går oppover, blir tonene [lysere|mørkere|lengre].
2 # Fra C til høy C er det en [oktav|takt|pause]. Du teller [åtte|fem|ti] toner med begge endene.
2 # Tonen på linje 2 er [G|A|H], og tonen på linje 3 er [H|C|F].
3 # Først klapper jeg [rytmen|tonene|fargene]. Så sier jeg [tonenavnene|sidetallet|alderen min]. Til slutt spiller jeg [sakte|baklengs|så fort jeg kan].
4 # Fra G på linje 2 til H på linje 3 er det et [sprang|trinn|slag], for vi hopper over [A|F|C].
5 # Hvis takt 2 er vanskelig, øver jeg på [takt 2|takt 1|slutten] alene. Så setter jeg den sammen med [takten før|tittelen|pausen].`);
ferdighet({
  id: "mu4-lese", fag: "musikk", trinn: 4, kap: "Les og spill", navn: "Les en hel oktav", ikon: "🎼", om: "Lær H og høy C, og les og spill melodier fra C til C.",
  forklar: () => [
    { t: "Hør på åtte toner som går oppover. Hør godt på den **første** og den **siste**. Er det noe som er likt?", f: F.hor(stk("C4 D4 E4 F4 | G4 A4 B4 C5", "klokkespill", 100), { takt: "4/4", b: 350 }) },
    { t: "Seks av tonene kan du fra før. Den sjuende heter **H**. Den står på linje 3, midt på notelinjene.", f: F.hor(stk("A4 B4 A4 B4:2", "piano", 92), { b: 330, navn: true, farge: true }) },
    { t: "Etter H begynner vi på nytt med **C**. Vi kaller den **høy C**. Den står i mellomrom 3.", f: F.hor(stk("B4 C5 B4 C5:2", "piano", 92), { b: 330, tekst: ["H", "høy C", "H", "høy C"], farge: true }) },
    { t: "Fra C til høy C er det en **oktav**. Du teller åtte toner med begge endene. De to tonene heter det samme og høres nesten like ut. Den ene er bare lysere. Trykk og kjenn etter!", f: F.klaver({ fra: "C4", til: "C5", merk: ["C4", "C5"], navn: true, spill: true }) },
    { t: "En huskeregel for linjene, nedenfra: **E**lgen **G**år **H**ver **D**ag **F**orbi.", f: F.noter("E4 G4 B4 D5 F5", { b: 350, slutt: false, tekst: ["Elgen", "Går", "Hver", "Dag", "Forbi"], farge: true, alt: "Tonene på de fem linjene: E, G, H, D og F" }) },
    { t: "I mellomrommene står **F, A, C, E**. Det blir {en:face}, og det betyr *ansikt* på engelsk.", f: F.noter("F4 A4 C5 E5", { b: 330, slutt: false, navn: true, farge: true, alt: "Tonene i mellomrommene: F, A, C og E" }) },
    { t: "Slik lærer du en ny melodi:\n1. Se på taktarten og den første tonen.\n2. Klapp rytmen.\n3. Si tonenavnene høyt.\n4. Spill sakte, to takter om gangen.", f: F.hor({ spor: [{ n: "C4 E4 G4 E4 | A4 B4 C5:2 | C4 E4 G4 E4 | D4 G4 C4:2", i: "piano" }, { n: "C3:4 | F3:2 G3:2 | C3:4 | G3:2 C3:2", i: "cello", s: .5 }], bpm: 92, takt: "4/4" }, { b: 350 }) },
    { t: "Se på takt 1 og takt 3. De er helt **like**! Da trenger du bare å øve på den ene.", f: F.hor(stk("C4 E4 G4 E4 | A4 B4 C5:2 | C4 E4 G4 E4 | D4 G4 C4:2", "marimba", 92), { takt: "4/4", b: 350, merk: [0, 1, 2, 3, 7, 8, 9, 10] }) },
    { t: "Nå du! Klapp rytmen, si navnene, og spill hele melodien på tangentene. Ta den sakte først.", f: F.noter("C4 E4 G4 E4 | A4 B4 C5:2 | C4 E4 G4 E4 | D4 G4 C4:2", { takt: "4/4", b: 350, alt: "Noter til melodien" }) + F.klaver({ fra: "C4", til: "C5", navn: true, spill: true }) }
  ],
  oppgave: lag({ 1: ["spm", "navn", "navn", "sett", "spill", "sant", "fyll", "avst"], 2: ["spm", "navn", "sett", "spill", "avst", "par", "fyll", "hor"], 3: ["spm", "navn", "neste", "spill", "like", "hor", "sant", "ord"], 4: ["spm", "neste", "spill", "like", "hor", "feil", "ord", "fyll"], 5: ["spm", "spm", "sett", "spill", "feil", "feil", "ord", "like"] }, {
    spm: (n, r) => spm(LES_Q, n, r, "Se for deg notelinjene og tangentene."),
    sant: (n, r) => sant(LES_S, n, r, "Tenk på plassen til H og høy C."),
    fyll: (n, r) => fyllO(LES_F, n, r, "Les hele setningen først."),
    navn: (n, r) => { const t = r.av([...CC, ...NYE, ...NYE]), d = r.av([4, 2, 1]), c = n < 2 && r.sjanse(.4); return { type: "valg", sp: "Hva heter tonen?", fig: ett(`${t}:${d}`, { farge: c }), svar: N(t), feil: r.trekk((t === "C4" || t === "C5" ? ["C4", "C5", "B4", "D4", "A4"] : CC).filter(x => x !== t), 3).map(N), hint: "G er på linje 2, og H er på linje 3.", losning: `Noten står ${PLASS[t]}. Det er tonen ${N(t)}.` }; },
    sett: (n, r) => { const k = n < 2 ? 1 : n < 3 ? 2 : 5, l = k < 2 ? [r.av([...CC, ...NYE])] : navnRekke(r, CC, k, NYE); return { type: "notelinje", sp: k < 2 ? `Sett noten på tonen ${N(l[0])}.` : k < 3 ? `Sett notene ${N(l[0])} og ${N(l[1])}.` : `Skriv melodien: ${l.map(N).join(", ")}.`, svar: l, ...(k > 3 ? { start: l.slice(0, 1) } : {}), hint: "H er på linje 3, og høy C er i mellomrommet rett over.", losning: [...new Set(l)].map(x => `${stor1(N(x))} står ${PLASS[x]}.`).join(" ") }; },
    neste: (n, r) => { const T = [["ett trinn over", 1], ["ett trinn under", -1], ["en oktav over", 7], ["en oktav under", -7], ["to trinn over", 2], ["to trinn under", -2]], [t, d] = r.av(T.slice(0, n < 4 ? 4 : 6)), L = CC.filter((_, i) => CC[i + d]), a = r.av(L), s = CC[CC.indexOf(a) + d]; return { type: "notelinje", sp: `Noten som står der, er ${N(a)}. Sett en ny note ${t}.`, svar: [a, s], start: [a], hint: "Ett trinn er til naboen: fra linje til mellomrom. En oktav er til neste tone med samme navn.", losning: `${stor1(t)} ${N(a)} er ${N(s)}. Den står ${PLASS[s]}.` }; },
    spill: (n, r) => { const k = [0, 2, 3, 4, 5, 6][n], l = navnRekke(r, CC, k, NYE); return { type: "klaviatur", sp: n < 4 ? "Les notene, og spill dem på tangentene." : "Les notene, og spill dem. Nå har tangentene ingen navn.", fig: F.noter(l.join(" "), { b: 340, slutt: false, farge: n < 2, alt: "Noter å spille" }), svar: l, fra: "C4", til: "C5", ...(n > 3 ? { navn: false } : {}), hint: "Finn den første tonen. Gå så trinn for trinn: er neste note naboen, eller hopper den?", losning: `Tonene er ${l.map(N).join(", ")}.` }; },
    par: (n, r) => { const l = r.trekk(CC, 4); return { type: "par", sp: "Finn navnet til hver note.", par: l.map(t => [{ f: ett(t + ":4", { b: 150 }) }, N(t)]), hint: "Begynn med dem du er sikker på.", losning: l.map(t => `${stor1(N(t))} står ${PLASS[t]}.`).join("\n") }; },
    avst: (n, r) => { const [s, d] = r.av([["et trinn", 1], ["et sprang", r.av([2, 3, 4])], ["en oktav", 7], ["samme tone", 0]]), L = CC.filter((_, i) => CC[i + d]), a = r.av(L), b = CC[CC.indexOf(a) + d], [x, y] = r.sjanse(.5) ? [a, b] : [b, a]; return { type: "valg", sp: "Hør på de to tonene. Hva er avstanden?", hor: stk(`${x}:1.5 ${y}:2`, r.av(["piano", "floyte", "klokkespill"]), 90), hortekst: `Du hører ${N(x)} og så ${N(y)}.`, fig: F.noter(`${x} ${y}`, { b: 220, slutt: false, alt: "To noter" }), valg: ["samme tone", "et trinn", "et sprang", "en oktav"], svar: s, hint: "Trinn er naboer. Sprang hopper over noen. En oktav er til samme navn.", losning: `${stor1(N(x))} og ${N(y)}: ${{ "et trinn": "de er naboer, så det er et trinn.", "et sprang": "vi hopper over noen toner, så det er et sprang.", "en oktav": "de heter det samme, men den ene er lysere. Det er en oktav.", "samme tone": "det er samme tone to ganger." }[s]}` }; },
    hor: (n, r) => { const k = n < 3 ? 3 : n < 4 ? 4 : 5, l = ulikeR(r, 9, () => navnRekke(r, CC, k, NYE).join(" ")), s = l[0], f = []; l.slice(1).forEach(x => { if (f.length < 2 && [s, ...f].every(y => langtFra(x, y))) f.push(x); }); if (!f.length) f.push(langtFra(s, "C4 E4 G4 C5 B4".split(" ").slice(0, k).join(" ")) ? "C4 E4 G4 C5 B4".split(" ").slice(0, k).join(" ") : "C5 A4 F4 D4 C4".split(" ").slice(0, k).join(" ")); return { type: "valg", sp: "Lytt, og se på notene. Hvilke noter spilles?", hor: stk(s, r.av(["piano", "floyte", "klokkespill", "klarinett"]), 88), sakte: true, hortekst: `Du hører tonene ${tn(s)}.`, svar: brei(F.noter(s, { b: 330, slutt: false, alt: "Noter" })), feil: f.map(x => brei(F.noter(x, { b: 330, slutt: false, alt: "Noter" }))), hint: "Hør om melodien begynner med å gå opp eller ned. Følg med fingeren.", losning: `Du hørte ${tn(s)}.` }; },
    like: (n, r) => { const T = takter(r.av(MELODIER)), U = takter(r.av(MELODIER)), a = T[0], b = T[1], c = U[2] === a ? T[2] : U[2], [m, sv] = r.av(n < 4 ? [[[a, b, a, T[3]], [1, 3]], [[a, b, c, b], [2, 4]], [[a, a, c, T[3]], [1, 2]]] : [[[a, b, a, c, b, T[3]], [1, 3, 2, 5]], [[a, c, b, c, a, T[3]], [1, 5, 2, 4]], [[a, b, c, a, c, T[3]], [1, 4, 3, 5]]]), i = n < 4 ? 0 : r.av([0, 2]), svar = `takt ${sv[i + 1]}`, F1 = m.map((_, q) => q + 1).filter(q => m[q - 1] !== m[sv[i] - 1]).map(q => `takt ${q}`), fl = r.trekk(F1, 3); return { type: "valg", sp: `Se på notene. Hvilken takt er helt lik takt ${sv[i]}?`, fig: F.noter(m.join(" | "), { takt: "4/4", b: 350, alt: `Noter i ${m.length} takter` }), valg: [...fl, svar].sort(), svar, hint: "En takt er det som står mellom to streker. Se både på plassen og på formen.", losning: `Takt ${sv[i]} og ${svar} har de samme tonene: ${tn(m[sv[i] - 1])}.` }; },
    feil: (n, r) => { const T = takter(r.av(MELODIER)), k = r.hel(0, 2), L = tl(T[k]), i = r.hel(0, L.length - 1), a = L[i].n[0], v = CC.filter(x => Math.abs(M.midi(x) - M.midi(a)) >= 3 && Math.abs(M.midi(x) - M.midi(a)) <= 8 && (!i || x !== L[i - 1].n[0]) && (!L[i + 1] || x !== L[i + 1].n[0])), b = r.av(v), S = T.map((t, q) => q === k ? t.split(" ").map((x, j) => j === i ? b + x.slice(2) : x).join(" ") : t); return { type: "valg", sp: `Notene er riktige, men ${r.av(NAVN)} spiller én tone feil. I hvilken takt skjer det?`, hor: { ...stk(S.join(" | "), r.av(["piano", "floyte", "marimba"]), n < 5 ? 84 : 96), takt: "4/4" }, sakte: true, hortekst: `Det som spilles: ${S.map((t, q) => `Takt ${q + 1}: ${tn(t)}.`).join(" ")}`, fig: F.noter(T.join(" | "), { takt: "4/4", b: 350, alt: "Noter til melodien, fire takter" }), valg: ["takt 1", "takt 2", "takt 3", "takt 4"], svar: `takt ${k + 1}`, hint: "Pek på notene mens du lytter. Trykk gjerne på «Sakte».", losning: `I takt ${k + 1} skal det være ${tn(T[k])}. Men det spilles ${tn(S[k])}.` }; },
    ord: (n, r) => { const [o, h] = r.av(HORD), l = [...o].map(tilNote); return n < 4 || r.sjanse(.5) ? { type: "tekst", sp: "Hemmelig beskjed! Hva heter tonene? Skriv ordet.", fig: F.noter(l.join(" "), { b: 330, slutt: false, alt: "Noter med et hemmelig ord" }), svar: o.toLowerCase(), hint: h, losning: `Tonene er ${l.map(N).join(", ")}. Ordet er **${o.toLowerCase()}**.` } : { type: "notelinje", sp: `Skriv ordet «${o}» med noter. Bruk én note for hver bokstav.`, svar: l, hint: "Husk at H er på linje 3.", losning: [...new Set(l)].map(x => `${N(x)} står ${PLASS[x]}.`).join(" ") }; }
  }),
  rask: (r, n) => { const t = r.av([...CC, ...NYE]); return { q: { f: ett(t + ":4", { b: 170 }) }, svar: N(t), feil: r.trekk(CC.filter(x => x !== t), 3).map(N) }; }
});
}
