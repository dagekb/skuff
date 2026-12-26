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
}
