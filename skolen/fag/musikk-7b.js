/* Musikk, 7. trinn, andre del (hiphop, elektronisk musikk, å skape egen musikk, og å lytte og fortelle). Formatet står i OPPSKRIFT.md, tegningene og lydene i tegn/musikk.js, sanger.js, instrumenter.js og musikkliv.js, og planen i plan/musikk-7.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for musikk, 7. trinn) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "daw", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering, X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : (() => { throw new Error("mangler figur " + f); })();
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", klaviatur: "Finn C først: den ligger rett til venstre for to svarte tangenter.", notelinje: "Tell deg fram fra en note du er sikker på.", taktslag: "Hør rytmen først, og tell høyt mens du slår.", trommebrett: "Tell 1, 2, 3, 4 over rutene. Hvilke slag skal trommen ha?" };
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const hvis = {}; const fl = D(feil).map(x => { const [a, b] = x.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }); return { n: +n, sp: ny(sp), svar: D(svar), feil: fl, hvis, los: ny(los), hint, fig }; });
const still = (q, r) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, Math.min(4, q.feil.length)) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, Math.min(3, q.feil.length)), ...(Object.keys(q.hvis).length ? { hvis: q.hvis } : {}) }), sp: q.sp + (q.svar.length > 1 && !/[Vv]elg/.test(q.sp) ? " Velg alle som passer." : ""), fig: figur(q.fig), losning: q.los, hint: q.hint });
const spm = (l, n, r) => still(r.av(nar(l, n)), r);
// Påstander: velg dem som stemmer, eller sorter dem
const sant = (l, n, r) => {
  const t = r.trekk(nar(l, n, 1), n < 3 ? 4 : 5), k = r.hel(2, t.length - 1), ja = t.slice(0, k), nei = t.slice(k), los = nei.map(x => `«${x.nei}» stemmer ikke. ${x.ja}`).join("\n");
  return r.sjanse(.6) ? { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: ja.map(x => x.ja), feil: nei.map(x => x.nei), losning: los } : { type: "sorter", sp: "Stemmer påstanden, eller stemmer den ikke?", kurver: ["Stemmer", "Stemmer ikke"], ting: r.bland([...ja.map(x => [x.ja, 0]), ...nei.map(x => [x.nei, 1])]), losning: los };
};
// Begreper: par, ordet til forklaringen, eller forklaringen til ordet
const begrep = (l, n, r) => {
  const f = nar(l, n, 1), x = r.av(f), andre = r.trekk(f.filter(y => y !== x), 3), los = `**${stor1(x.ord)}:** ${pkt(x.fork)}`, v = r.hel(1, 10);
  if (v <= 3) { const p = r.trekk(f, Math.min(f.length, n < 3 ? 4 : 5)); return { type: "par", sp: "Hvilken forklaring hører til hvert ord?", par: p.map(y => [stor1(y.ord), y.fork]), losning: p.map(y => `**${stor1(y.ord)}:** ${pkt(y.fork)}`).join("\n") }; }
  if (v <= 7) return { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:«${x.fork}»}`, svar: x.ord, feil: andre.map(y => y.ord), losning: los, hint: "Prøv hvert ord sammen med forklaringen. Hvilket passer helt?" };
  return { type: "valg", sp: `Hva betyr **${x.ord}**?`, svar: x.fork, feil: andre.map(y => y.fork), losning: los, hint: "Tenk på hvor du har hørt ordet før. Ligner det på et annet ord du kan?" };
};
const rekke = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "rekke", sp: x.sp, svar: x.svar, losning: x.los || `Slik blir det: ${x.svar.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ")}`, hint: x.hint }; };
const fyll = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x.tekst, losning: `${x.tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x.los ? "\n" + x.los : ""}`, hint: x.hint }; };
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const uten = B.uten || "", slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0] && !uten.includes(x[1])));
  if (slag === "navn") return { type: "trykk", sp: `${B.hvor || "Hvor er"} **${d.navn}**${/:$/.test(B.hvor || "") ? "." : "?"} Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 4.4, P: 1.3, B: 1.4, K: 1.1, Y: 1.2, S: 1.8, I: 2.4, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "musikk", trinn: 7, ...f, ...(rl ? { rask: r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } } : {}), oppgave(n, r) { let d; for (let i = 0; i < 60 && !d; i++) d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; if (d.type === "valg" && d.feil) { const v = [d.svar, ...d.feil]; if (v.every(x => typeof x === "string" && /^(Lyd|Takt|Tone nummer) \d+$/i.test(x))) { d.valg = v.sort((a, b) => a.replace(/\D/g, "") - b.replace(/\D/g, "")); delete d.feil; } } return d; } });
};
// Skriveoppgaver (grad 4 og 5): grad # oppgaven # sjekkpunkt|sjekkpunkt # eksempel på godt svar
const skriv = s => { const l = R(s).map(([n, sp, sj, eks]) => ({ n: +n, sp: ny(sp), sj: D(sj), eks: ny(eks) })); return (r, n) => { const x = r.av(nar(l, n).length ? nar(l, n) : l); return { type: "fri", sp: x.sp, min: 25, sjekk: x.sj, eksempel: x.eks, hint: "Skriv enkelt og ærlig, som om du forklarer det til en i klassen." }; }; };
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
/* ---------- Musikk ---------- */
const M = F.mus, SB = F.sangbiter, HALVT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const tl = s => M.tolk(s).filter(x => !x.tegn), sum = s => tl(s).reduce((a, x) => a + x.d, 0);      // notene i en tekst, og slagene til sammen
const N = n => { const m = M.midi(n), t = M.norsk(n); return m >= 72 ? "høy " + t : m < 60 ? "lav " + t : t; };   // tonen slik eleven kjenner den
const tn = (s, navn = N) => tl(s).map(x => x.pause ? "pause" : x.n.map(navn).join(" + ")).join(", ");
const tb = s => tn(s, M.norsk);                                                                       // uten «lav» og «høy», til bassen
const RUTENE = "\n\nHvert slag har fire ruter: 1, 1e, 1+ og 1a. Bare slagene har tall på brettet. Tegnet + leser vi som «og».";
const AN = a => a.replace(/^B(?!b)/, "H").replace(/^Bb/, "B");                                        // akkordnavnet på norsk: B i koden heter H
const rekkeT = s => D(s).map(t => t.split(/\s+/).map(x => AN(x.split(":")[0])).join(" ")).join(" – ");
// Tonene i en treklang med riktig navn: akkT("Cm") = ["C", "Eb", "G"]
const akkT = a => { const g = a[0], i = "CDEFGAB".indexOf(g), pc = SB.lesAkkord(a).t; return pc.map((p, k) => { const b = "CDEFGAB"[(i + k * 2) % 7], f = ((p - HALVT[b] + 18) % 12) - 6; return b + (f === 1 ? "#" : f === -1 ? "b" : f ? "?" : ""); }); };
const akkNavn = a => akkT(a).map(t => M.norsk(t + "4"));
// Treklangen fra grunntonen og opp, som toner man kan spille: grunnst("F") = ["F4", "A4", "C5"]
const grunnst = (a, o = 4) => { let m = -1; return akkT(a).map(t => { let k = o; while (M.midi(t + k) <= m) k++; m = M.midi(t + k); return t + k; }); };
const TR = k => F.SANGER["groove_" + k].tr, groove = (k, v = {}) => F.sangstykke("groove_" + k, { gj: 2, ...v }), hele = n => n.replace(/ \| /g, " | ");
// Akkorder, bass, trommer og melodi: band("C | G | Am | F", { mel, mi, stil, tr: "pop", uten: "b" (bass) "a" (akkorder) })
const akkB = s => { const takter = [], akk = []; let p = 0; D(s).forEach(c => { const l = c.split(/\s+/); let q = p; l.forEach(x => { const [a, d] = x.split(":"), v = d ? +d : 4 / l.length; akk.push({ p: q, a, d: v }); q += v; }); takter.push({ fra: p, til: p + 4, hel: true }); p += 4; }); return { takter, akk }; };
const band = (akk, { mel, mi = "klarinett", stil = "pop", i = "piano", bi = "elbass", tr, bpm = 100, sving, uten = "", bass } = {}) => { const g = SB.kompet(akkB(akk), "4/4", stil); return { spor: [...(mel ? [{ n: mel, i: mi, s: 1 }] : []), ...(uten.includes("a") ? [] : [{ n: g.akk, i, s: .42 }]), ...(uten.includes("b") ? [] : [{ n: bass || g.bass, i: bi, s: .6 }])], bpm, takt: "4/4", ...(tr ? { tr: typeof tr === "string" ? TR(tr) : tr, trs: .6 } : {}), ...(sving ? { sving } : {}) }; };
// Bland like mange ting og knappene A, B, C: abc(r, [rett, galt, galt]) gir { l, svar, feil }
const abc = (r, l) => { const b = r.bland(l), k = b.indexOf(l[0]); return { l: b, svar: `Lyd ${k + 1}`, feil: b.map((_, i) => `Lyd ${i + 1}`).filter((_, i) => i !== k) }; };
/* En «hvilken er»-oppgave: sp, valg = [[stykke, det man leser], …] der det første er riktig. Knappene stokkes */
const hvilken = (r, sp, valg, o = {}) => { const v = abc(r, valg); return { type: "valg", sp, hor: v.l.map(x => x[0]), hornavn: v.l.map((_, i) => `Lyd ${i + 1}`), hortekst: v.l.map((x, i) => `**Lyd ${i + 1}:** ${pkt(x[1])}`).join("\n"), svar: v.svar, feil: v.feil, ...o, losning: typeof o.losning === "function" ? o.losning(v.svar, v) : `Det er **${v.svar}**. ${o.losning || ""}` }; };
// Hører ett stykke, og velger ord: hører(r, sp, stykke, tekst, svar, feil, mer)
const hor1 = (sp, st, tekst, svar, feil, o = {}) => ({ type: "valg", sp, hor: st, hortekst: tekst, svar, feil, ...o });
// Flytt noter: flytt("C4 D4", 2, 0)
const flytt = (n, h, ta = 0) => SB.flyttNoter(n, h, ta), flyttA = (a, h, ta = 0) => SB.flyttAkk(a, h, ta);
const NOTER = (n, o = {}) => F.noter(n, { takt: "4/4", b: 380, ...o });
/* Partitur: alle stemmene under hverandre, med samme slag rett under hverandre. st = [{ navn, n, nokkel: "g" | "f" | "slag" }], o: { merk: [stemme, takt], utennavn, alt } */
const GNK = `<path d="M1.5 4.2C-4.6 6.6-8.4 1.6-6.6-3.4-4.6-8.8 3.4-10.2 8.4-6 14.6-.8 11.6 10 1.6 10.4-9.4 10.8-16 2-14.4-8.4-12.6-19.6 2.6-25.8 6.4-36.4 8.4-42.4 6.6-49.6 3.4-49.6-1-49.6-3-41.4-1.4-31.4L5 14.6C6.2 22.4 2 26.4-2.6 25.6" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/><circle cx="-3" cy="21.8" r="4" fill="currentColor"/>`, FNK = `<circle cx="-7.5" cy="1.5" r="4" fill="currentColor"/><path d="M-8 1C-9-6-3-10.5 3-9.5 9.5-8.5 11 -2 9.5 5 7.5 14-1 22-11 27" fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/><circle cx="16" cy="-5" r="2.2" fill="currentColor"/><circle cx="16" cy="5" r="2.2" fill="currentColor"/>`, SNK = `<path d="M-4-10v20M4-10v20" stroke="currentColor" stroke-width="4.4"/>`;
const partitur = (st, o = {}) => {
  const f1 = v => Math.round(v * 10) / 10, W = 400, x0 = 42, L = st.map(s => tl(s.n)), nt = Math.round(sum(st[0].n) / 4), TW = (W - x0 - 4) / nt, RH = 82, Y0 = 52, trinn = n => { const m = /^([A-H])[#b]?(\d)$/.exec(n); return +m[2] * 7 + "CDEFGAB".indexOf(m[1] === "H" ? "B" : m[1]); };
  // Der noe begynner i en av stemmene, står det på samme sted i alle. Korte avstander får litt mer plass enn de skulle hatt
  const fra = Array.from({ length: nt }, () => new Set([0])); L.forEach(l => { let p = 0; l.forEach(q => { const t = Math.floor(p / 4 + .001); fra[t].add(+(p - t * 4).toFixed(3)); p += q.d; }); }); const vei = fra.map(s => { const l = [...s].sort((a, b) => a - b), v = l.map((q, i) => ((l[i + 1] ?? 4) - q) ** .62), tot = v.reduce((a, b) => a + b, 0); let x = 0; return new Map(l.map((q, i) => { const u = [q, x / tot]; x += v[i]; return u; })); });
  const px = p => { const t = Math.floor(p / 4 + .001); return x0 + t * TW + 13 + vei[t].get(+(p - t * 4).toFixed(3)) * (TW - 16); };
  let g = Array.from({ length: nt }, (_, i) => `<text x="${f1(x0 + i * TW + 3)}" y="13" font-size="13" fill="currentColor" opacity=".75">${i + 1}</text>`).join("");
  if (o.merk) g += `<rect x="${f1(x0 + (o.merk[1] - 1) * TW + 2)}" y="${Y0 - 12 + o.merk[0] * RH}" width="${f1(TW - 4)}" height="${RH - 24}" rx="8" fill="var(--gul,#f2c200)" opacity=".28"/>`;
  st.forEach((s, j) => {
    const Y = Y0 + j * RH, sl = s.nokkel === "slag", bunn = s.nokkel === "f" ? 18 : 30, y = n => n === "x" ? Y + 16 : Y + 32 - (trinn(n) - bunn) * 4;
    g += `<text x="${x0 - 32}" y="${Y - 17}" font-size="15" font-weight="700" fill="currentColor">${escT(o.utennavn ? "?" : s.navn)}</text><path d="${sl ? `M10 ${Y + 16}H${W - 4}` : [0, 8, 16, 24, 32].map(q => `M10 ${Y + q}H${W - 4}`).join("")}" stroke="currentColor" stroke-width="1" opacity=".65"/><g transform="translate(${sl ? 22 : s.nokkel === "f" ? 24 : 24} ${Y + (sl ? 16 : s.nokkel === "f" ? 8 : 24)}) scale(.78)">${sl ? SNK : s.nokkel === "f" ? FNK : GNK}</g>`;
    let p = 0; const l = L[j].map(q => { const u = { ...q, p }; p += q.d; return u; });
    l.forEach((q, i) => {
      const x = px(q.p); if (q.pause) { const mx = q.d >= 4 ? x0 + (Math.floor(q.p / 4) + .5) * TW + 4 : x; g += q.d >= 4 ? `<path d="M${f1(mx - 7)} ${Y + 8}h14v5h-14z" fill="currentColor"/>` : q.d >= 2 ? `<path d="M${f1(x - 6)} ${Y + 11}h12v5h-12z" fill="currentColor"/>` : q.d >= 1 ? `<path d="M${f1(x - 2)} ${Y + 5}l6 7-4.500 5.500 5 7c-5-2-8 .5-3.500 5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="${f1(x - 2)}" cy="${Y + 12}" r="2.200" fill="currentColor"/><path d="M${f1(x - 2)} ${Y + 13}q5 1 6.500-2l-4.500 14" fill="none" stroke="currentColor" stroke-width="1.700"/>`; if (q.d >= 3 && q.d < 4) g += `<circle cx="${f1(x + 11)}" cy="${Y + 12}" r="1.700" fill="currentColor"/>`; return; }
      const n = q.x ? "x" : q.n[0], yy = y(n), opp = n === "x" || yy >= Y + 16, fylt = q.d < 1.9; for (let h = Y - 8; h >= yy - .1 && !sl; h -= 8) g += `<path d="M${f1(x - 8)} ${h}h16" stroke="currentColor" stroke-width="1"/>`; for (let h = Y + 40; h <= yy + .1 && !sl; h += 8) g += `<path d="M${f1(x - 8)} ${h}h16" stroke="currentColor" stroke-width="1"/>`;
      g += `<ellipse cx="${f1(x)}" cy="${yy}" rx="4.500" ry="3.500" transform="rotate(-18 ${f1(x)} ${yy})" fill="${fylt ? "currentColor" : "var(--kort,#fff)"}" stroke="currentColor" stroke-width="1.600"/>`; if (q.d === 3 || q.d === 1.5) g += `<circle cx="${f1(x + 9)}" cy="${yy - 2}" r="1.700" fill="currentColor"/>`;
      if (q.d < 4) { const nb = q.d < .9 && Math.abs(q.p % 1) < .01 && l[i + 1] && l[i + 1].d < .9 && !l[i + 1].pause ? l[i + 1] : null, fb = q.d < .9 && Math.abs(q.p % 1) > .4 && l[i - 1] && l[i - 1].d < .9 && !l[i - 1].pause ? l[i - 1] : null, mk = nb || fb, o2 = mk && !sl && !mk.x ? yy + y(mk.n[0]) >= 2 * Y + 32 : opp, ende = mk && !sl ? (o2 ? Math.min(yy, y(mk.n[0])) - 24 : Math.max(yy, y(mk.n[0])) + 24) : o2 ? yy - 25 : yy + 25, sx = x + (o2 ? 4.100 : -4.100); g += `<path d="M${f1(sx)} ${yy}V${ende}" stroke="currentColor" stroke-width="1.500"/>`; if (nb) g += `<path d="M${f1(sx - .7)} ${ende}H${f1(px(nb.p) + (o2 ? 4.100 : -4.100) + .7)}" stroke="currentColor" stroke-width="4"/>`; else if (q.d < .9 && !fb) g += `<path d="M${f1(sx)} ${ende}q7 5 4 13" fill="none" stroke="currentColor" stroke-width="1.700"/>`; }
    });
  });
  const y1 = Y0 + (st[0].nokkel === "slag" ? 8 : 0), s = st[st.length - 1], y2 = Y0 + (st.length - 1) * RH + (s.nokkel === "slag" ? 24 : 32); g += `<path d="M10 ${y1}V${y2}" stroke="currentColor" stroke-width="3"/><path d="${Array.from({ length: nt }, (_, i) => `M${f1(x0 + (i + 1) * TW)} ${y1}V${y2}`).join("")}" stroke="currentColor" stroke-width="1.200"/>`;
  return F.svg(W, Y0 + st.length * RH - 34, g, { maks: 520, alt: o.alt || `Partitur med ${st.length} stemmer og ${nt} takter: ${st.map(s => s.navn).join(", ")}` });
};
// En enkel kurve over delene i en låt: spenn([1, 2, 4, 1, 5], { navn: ["intro", …], akse: "Spenning", merk: 4 }). Verdiene går fra 0 til 5
const spenn = (v, o = {}) => { const W = 390, H = 150, x0 = 26, dx = (W - x0 - 8) / v.length, x = i => x0 + dx * (i + .5), y = q => 112 - q * 17, p = v.map((q, i) => `${i ? "L" : "M"}${Math.round(x(i))} ${Math.round(y(q))}`).join(""); return F.svg(W, H, `<path d="M${x0} 14V114H${W - 6}" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".7"/>${o.merk === undefined ? "" : `<rect x="${Math.round(x0 + dx * o.merk + 2)}" y="14" width="${Math.round(dx - 4)}" height="100" rx="8" fill="var(--gul,#f2c200)" opacity=".28"/>`}<path d="${p}" fill="none" stroke="${FARGE.lilla}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${v.map((q, i) => `<circle cx="${Math.round(x(i))}" cy="${Math.round(y(q))}" r="6" fill="var(--kort,#fff)" stroke="${FARGE.lilla}" stroke-width="3"/><text x="${Math.round(x(i))}" y="134" font-size="${o.navn ? 13 : 15}" text-anchor="middle" fill="currentColor">${escT(o.navn ? o.navn[i] : i + 1)}</text>`).join("")}<text x="14" y="64" font-size="14" text-anchor="middle" transform="rotate(-90 14 64)" fill="currentColor">${escT(o.akse || "Styrke")}</text>`, { maks: 460, alt: o.alt || `Kurve som viser ${(o.akse || "styrke").toLowerCase()} i ${v.length} deler: ${v.map((q, i) => `${o.navn ? o.navn[i] : i + 1} ${["ingenting", "veldig lite", "lite", "middels", "mye", "veldig mye"][q]}`).join(", ")}` }); };
// Gamle melodier i nye klær. Temaene er falt i det fri
const TEMA7 = [
  { id: "til_gleden", t: "Beethoven sin «Til gleden» fra 1824", n: "B4 B4 C5 D5 | D5 C5 B4 A4 | G4 G4 A4 B4 | B4:1.5 A4:.5 A4:2", m: "Bb4 Bb4 C5 D5 | D5 C5 Bb4 A4 | G4 G4 A4 Bb4 | Bb4:1.5 A4:.5 A4:2", a: "G | D | G | G:2 D:2", am: "Gm | D | Gm | Gm:2 D:2", hev: "H er blitt B" },
  { id: "fader_jakob", t: "«Fader Jakob» fra 1700-tallet", n: "C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4 F4 G4:2", m: "C4 D4 Eb4 C4 | C4 D4 Eb4 C4 | Eb4 F4 G4:2 | Eb4 F4 G4:2", a: "C | C | C | C", am: "Cm | Cm | Cm | Cm", hev: "E er blitt Ess" },
  { id: "blinke", t: "melodien til «Blinke, blinke, stjerne» fra 1700-tallet", n: "C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2", m: "C4 C4 G4 G4 | Ab4 Ab4 G4:2 | F4 F4 Eb4 Eb4 | D4 D4 C4:2", a: "C | F:2 C:2 | F:2 C:2 | G:2 C:2", am: "Cm | Fm:2 Cm:2 | Fm:2 Cm:2 | G:2 Cm:2", hev: "E er blitt Ess, og A er blitt Ass" },
  { id: "saints", t: "den gamle spiritualen «When the Saints Go Marching In»", n: "r C4 E4 F4 | G4:4 | r C4 E4 F4 | G4:4", m: "r C4 Eb4 F4 | G4:4 | r C4 Eb4 F4 | G4:4", a: "C | C | C | C", am: "Cm | Cm | Cm | Cm", hev: "E er blitt Ess" }
];
const ENKEL = (x, v = {}) => ({ ...band(v.moll ? x.am : x.a, { mel: v.moll ? x.m : x.n, mi: v.i || "piano", stil: v.stil || "rolig", tr: v.tr, bpm: v.bpm || 96, i: v.k || "piano", bi: v.bi || "kontrabass" }) });
/* ---------- slutt på hjelperne ---------- */

// Egne rapplinjer: stavelsene med bindestrek, og rytmen de har. Alle fyller én takt
const RAPL = [
  [1, "By-en våk-ner, bus-sen går", "x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x"], [1, "Kom! Kom! Hør på oss!", "x x x:.5 x:.5 x"], 
  [2, "Stopp, før bas-sen går", "x:1.5 x:.5 x:.5 x:.5 x"], [2, "reg-net trom-mer på mitt tak", "x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x"], [2, "Gå! Gå! Al-le er med!", "x x x:.5 x:.25 x:.25 x"],
  [3, "Nå er det vår tur!", "r:.5 x:.5 x:.5 x:.5 x x"], [3, "Slå av skjer-men, gå ut og se", "x:.5 x:.5 x:.5 x:.5 x:.5 x:.25 x:.25 x"], [3, "Ord et-ter ord blir til rim på et ark", "x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x"],
  [4, "Takt et-ter takt et-ter takt et-ter takt", "x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x"], [4, "og jeg vet at det går", "r:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x"], [4, "Hør! Stil-le nå, jeg har or-det", "x x:.5 x:.25 x:.25 x:.5 x:.5 x:.5 x:.5"],
  [5, "Jeg går all-tid min e-gen vei", "r:.5 x:.5 x:.5 x:.5 x:.25 x:.25 x:.25 x:.25 x"], [5, "Skritt o-ver skritt o-ver skritt, og så stopp!", "x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x"]
];
const ren = s => s.replace(/(\p{L})-(?=\p{L})/gu, "$1");
// Rimpar: den som passer, og tre som ikke gjør det (uten rim, altfor lang, for kort)
const PAR7 = [
  { l: "Byen våkner, bussen går,", ja: "regnet trommer i mitt hår.", nei: ["regnet trommer på mitt tak.", "og jeg lurer på om vi kommer hjem før neste år.", "Vi venter på bussen."], rim: "går – hår" },
  { l: "Alle prater, jeg er tom,", ja: "ordene får ikke rom.", nei: ["ordene får ikke plass.", "men i morgen skal jeg si det jeg mener, selv om jeg må rope til et helt klasserom.", "Jeg sier ingenting."], rim: "tom – rom" },
  { l: "Penn og papir og et bord,", ja: "det er nok for mine ord.", nei: ["det er alt jeg trenger nå.", "og en hel verden ligger og venter mellom sør og nord.", "Jeg skriver mye."], rim: "bord – ord" },
  { l: "Skoene mine kjenner takt,", ja: "de hører alt som blir sagt.", nei: ["de hører alt som jeg sier.", "og de har gått så mange mil med meg at de snart har mistet både farge og prakt.", "Skoene er blå."], rim: "takt – sagt" },
  { l: "Du kan si at jeg er liten,", ja: "jeg er rask og aldri sliten.", nei: ["jeg er rask og veldig sterk.", "men jeg klarer å løpe hele veien opp til toppen og ned igjen uten å bli det minste sliten.", "Jeg er tolv år."], rim: "liten – sliten" },
  { l: "Månen lyser på vårt hus,", ja: "gata synger med et sus.", nei: ["gata synger med en bil.", "og jeg hører bare en gammel motor og naboens katt og mus.", "Det er kveld."], rim: "hus – sus" }
];
const BEAT7 = {
  hiphop: ["Hiphop", "Rundt 88 slag i minuttet, skarptromme på 2 og 4, og basstromme som kommer litt utenom slagene"],
  house: ["House", "Rundt 122 slag i minuttet, basstromme på alle fire slag og åpen hi-hat mellom dem"],
  rock: ["Rock", "Rundt 112 slag i minuttet, jevne åttedeler på hi-haten og tydelig skarptromme på 2 og 4"],
  reggae: ["Reggae", "Rundt 76 slag i minuttet, og basstromma kommer på slag 3, ikke på slag 1"],
  punk: ["Punk", "Rundt 172 slag i minuttet, og hi-haten og skarptromma hamrer uten pause"]
};
lag({
  id: "mu7-hiphop", kap: "Fra fortid til nåtid", navn: "Hiphop: rim, flow og breaking", ikon: "🎤",
  om: "Fra en fest i Bronx i 1973 til rap på dialekt i Norge. Lag beats, slå flow, finn rim og bli kjent med de fire elementene.",
  forklar: () => [
    { t: "11. august 1973 holdt **Cindy Campbell** fest i Bronx i New York, og broren **DJ Kool Herc** spilte platene. Herc hadde lagt merke til at folk danset mest når bare trommene spilte. Derfor brukte han to platespillere og lot trommedelen, **breaket**, gå om og om igjen.\nDen festen regnes som starten på **hiphop**.", f: F.bilde("hiphop", { maks: 360 }) },
    { t: "Hiphop har fire elementer: **rap** (MC-en), **DJ-ing**, **breaking** og **graffiti**. DJ-en blander plater og **scratcher**: drar plata fram og tilbake under stiften. Alt dette vokste fram blant svarte og latinamerikanske ungdommer som hadde lite penger, men mange ideer.\nLåta «Rapper's Delight» (1979) gjorde rap kjent for hele verden. Plateprodusenten **Sylvia Robinson** sto bak den. En av de første kjente kvinnelige rapperne var **MC Sha-Rock** i gruppa Funky 4 + 1.", f: F.lyd({ tr: TR("hiphop"), spor: [{ n: "D2:1.5 D2:.5 r:1.5 F2:.5 | G2:1.5 G2:.5 A2:2", i: "synthbass" }], bpm: 88, sving: .57, gj: 2 }, { t: "Hør en beat", sloyfe: true }) },
    { t: "En typisk hiphopbeat går i **60–100 slag i minuttet**. Skarptromma kommer på 2 og 4, og basstromma legger seg gjerne litt utenom slagene. Det gir den tunge, gyngende følelsen.\nPrøv å flytte basstromma, og hør hva som skjer.", f: F.trommemaskin({ tr: { hihat: "x.x.x.x.x.x.x.xx", skarptromme: "....x.......x...", basstromme: "x......x..x....." }, bpm: 88, steg: 16 }) },
    { t: "**Flow** er hvordan ordene legger seg i takten. Samme rapper kan være rett på slagene, komme mellom slagene, eller fylle opp med mange raske stavelser.\nHør tre måter. Tikkingen er rapperen, og trommene er beaten.", f: F.lyder(["x x x x | x x x x", "r:.5 x:.5 x:.5 x:.5 r:.5 x:.5 x | r:.5 x:.5 x:.5 x:.5 r:.5 x:.5 x", "x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x | x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x"].map(n => ({ spor: [{ n, i: "treblokkhoy" }], tr: TR("hiphop"), trs: .5, bpm: 84 })), { navn: ["På slagene", "Mellom slagene", "Raske stavelser"] }) },
    { t: "**Rim** binder linjene sammen. Vanligst er **enderim**: *går – hår*. Mange rappere rimer også inne i linja (**innrim**), eller på flere stavelser om gangen, som i *natta lang – takta sang*.\nEt vers er ofte **16 takter**. Les teksten høyt i takt til beaten.", f: F.sangtekst("pulsrap", { vers: [2] }) + F.lyd(F.sangstykke("pulsrap", { komp: true }), { t: "Hør rytmen" }) },
    { t: "**Breaking** er dansen i hiphop. Den begynner gjerne stående (**toprock**), går ned på gulvet (**footwork**), har kraftige rotasjoner (**power moves**) og slutter med en frossen stilling (**freeze**).\nDanserne møtes i en **battle**, der man svarer med dans, ikke med å skade noen. I halling utfordrer danserne også hverandre. I OL i Paris i 2024 vant Ami fra Japan og Phil Wizard fra Canada.", f: F.dansetrinn("hiphop") },
    { t: "Til Norge kom hiphopen for alvor med filmen «Beat Street» i 1984. Først rappet de fleste på engelsk. Tidlig på 2000-tallet kom rap på **dialekt**: Tungtvann rappet på nordnorsk, og Side Brok på sunnmørsdialekt. **Karpe** ble Årets spellemann i 2010, og igjen i 2022.\nEn rapper forteller med sin egen stemme. Derfor passer din dialekt også." },
    { t: "**Prøv selv:** Skriv fire linjer om noe du kan mye om. La linje 1 og 2 rime, og linje 3 og 4. Slå puls på låret, og les dem i takt. Må du skynde deg, stryker du et ord. Blir det for tomt, legger du til en pause som er med vilje.", f: F.lyd({ tr: TR("hiphop"), bpm: 80, gj: 4 }, { t: "Beat å rappe til", sloyfe: true, sakte: true }) }
  ],
  Q: `
1 # Hvor begynte hiphopen? # i Bronx i New York # i Oslo|på Jamaica|i Paris # DJ Kool Hercs fest i Bronx i 1973 regnes som starten.
1 # Hva gjør en MC? # rapper # danser på hodet|maler på vegger|selger billetter # MC-en holder mikrofonen. DJ-en styrer platene.
1 # Hva heter dansen i hiphop? # breaking # vals|reinlender|tango # Danserne kalles ofte breakere, b-girls og b-boys.
1 # Hvilket av disse er *ikke* et av de fire elementene i hiphop? # strykekvartett # rap|DJ-ing|graffiti # De fire er rap, DJ-ing, breaking og graffiti.
1 # Hvilke ord rimer? # takt – sagt # takt – slag|takt – trommer|takt – puls # Rim er når ordene klinger likt fra den siste trykksterke vokalen og ut.
1 # Hva er en beat? # rytmen man rapper over # teksten i refrenget|navnet på rapperen|et maleri på en vegg # Beaten er trommer, bass og ofte en loop.
2 # Hva er flow? # Måten ordene legger seg i takten på # Hvor sterkt rapperen snakker i mikrofonen|Hvor mange som er på konserten|Fargene i et graffitibilde # To rappere kan ha samme tekst og helt ulik flow.
2 # Hva var ideen til DJ Kool Herc? # Å la trommedelen i en plate gå om og om igjen # Å spille platene baklengs for å finne hemmelige ord|Å bytte ut alle trommene med fioliner|Å be publikum om å være helt stille # Han brukte to like plater og byttet mellom dem.
2 # Hvor mange slag i minuttet har mange hiphoplåter? # 60–100 # 170–200|20–40|130–150 # Det gir et rolig, tungt tempo med god plass til ordene.
2 # På hvilke slag kommer skarptromma vanligvis i en hiphopbeat? # 2 og 4 # 1 og 3|bare 1|alle fire # Det er samme backbeat som i rock og soul.
2 # Hva var spesielt med «Rapper's Delight» fra 1979? # Den gjorde rap kjent for et stort publikum # Den var den første låta på norsk|Den hadde ingen tekst|Den ble skrevet av Beethoven # Sylvia Robinson og plateselskapet hennes sto bak innspillingen.
2 # Hva kaller vi stillingen der en breaker stopper helt? # freeze # flow|refreng|sample # Freeze betyr frys. Den kommer gjerne på et tydelig slag i musikken.
2 # Hvilken film gjorde hiphop kjent for mange i Norge i 1984? # Beat Street # Frost|Peer Gynt|Svanesjøen # Den gikk på kino i Oslo sommeren 1984.
3 # Hvorfor var rap på dialekt viktig i Norge? # Rapperne kunne fortelle med sitt eget språk # Det var ikke lov å rappe på engelsk lenger|Dialekter har flere rim enn alle andre språk|Musikken ble automatisk raskere # Tungtvann rappet på nordnorsk, og Side Brok på sunnmørsdialekt.
3 # En linje har for mange stavelser til å få plass i takten. Hva kan rapperen gjøre? # Stryke ord eller si noen av dem raskere # Synge linja i en annen toneart|Fjerne skarptromma fra beaten|Skru opp lyden på mikrofonen # Prøv å si linja høyt over beaten mange ganger. Øret finner løsningen.
3 # Hva er likt i breaking og halling? # Danserne kan utfordre hverandre # Begge danses bare av menn|Begge har fele som eneste instrument|Begge er oppfunnet i New York # Begge har akrobatiske spark og kast, og jenter og gutter danser begge deler.
3 # Hvor er det rim *inne i* linja? # «Jeg går i vår hele året» # «Jeg liker å lese bøker»|«Solen skinner på taket»|«Vi spiller ball hver onsdag» # *Går* og *vår* rimer midt i linja. Det kalles innrim.
3 # Et vers i rap er ofte 16 takter. Hvor mange slag er det i 4/4-takt? # 64 # 16|32|128 # 16 · 4 = 64.
3 # Hva betyr det å «battle» i hiphop? # Å konkurrere med dans, rap eller DJ-ing # Å slåss på ordentlig|Å spille sterkere enn naboen|Å bytte plass i en rekke # Man svarer på det den andre gjør, og prøver å gjøre det enda mer oppfinnsomt.
3 # Hvem var *Sha-Rock*? # En av de første kvinnelige rapperne som ble kjent # En norsk hardingfelespiller fra 1800-tallet|Den første som lagde en trommemaskin|En danser som vant OL-gull i 2024 # Hun var med i gruppa Funky 4 + 1, og rappet på amerikansk TV i 1981.
4 # Hvorfor passet det for ungdommene i Bronx å lage musikk av platespillere? # De brukte det de hadde, i stedet for dyre instrumenter # Platespillere var det eneste instrumentet som var lov å bruke|Plater var nye, og ingen andre hadde hørt om dem|De ville at musikken skulle høres ut som i konserthuset # Mye ny musikk har begynt med lite utstyr og mye fantasi.
4 # En rapper legger alle rimordene rett på slag 4. Hvordan kan hen gjøre flowen mer overraskende? # La noen rimord komme før eller etter slaget # Ta bort alle rimordene i hele teksten|Rappe hele teksten på én eneste tone|Slutte å bruke pauser mellom linjene # Når mønsteret brytes, spisser vi ørene.
4 # Hva er forskjellen på en rapptekst og en vanlig fortelling? # Rappen har rim og rytme som passer til takten # Rappen må alltid handle om penger|En fortelling kan aldri handle om følelser|Rappen skal alltid være på engelsk # Rap kan handle om alt: skole, natur, urett, kjærlighet og middagen i går.
4 # Hvorfor sier mange at hiphop er mer enn en musikksjanger? # Den har også dans, bilder, klær og språk # Den spilles bare på dager med fint vær|Den har alltid mer enn hundre musikere|Den er den eneste musikken med tekst # Det er en hel kultur, der folk kan være med på ulike måter.
4 # DJ-en klipper inn to sekunder fra en gammel soulplate og lar dem gå i ring. Hva heter det? # sampling # kveding|vekselsang|transponering # Mye av den tidlige hiphopen er bygd av biter fra funk, soul og jazz.
5 # En i klassen sier: «Rap er ikke musikk, for de synger jo ikke.» Hva er det beste svaret? # Rytme, klang og form er også musikk # Alle rappere synger egentlig, bare veldig lavt|Rap er bare musikk når det er trommer til|Det stemmer, for musikk må ha en melodi # I rap er stemmen et rytmeinstrument. Trommemusikk er også musikk uten melodi.
5 # Du skal rappe om noe som skjedde med en venn. Hva bør du tenke på før du viser den fram? # Om vennen synes det er greit # Om vennen kan rappe selv|Om teksten har minst 16 takter|Om alle linjene er på engelsk # Teksten er din, men historien er også vennens. Spør først.
5 # En reklame bruker graffiti, caps og en beat for å selge brus. Hva kan en i hiphopmiljøet være kritisk til? # At uttrykket brukes uten å bry seg om kulturen bak # At brus er blitt mye billigere enn det var i 1973|At reklamen varer i nøyaktig tretti sekunder|At beaten i reklamen går i 4/4-takt # Hiphop kom fra ungdommer med lite makt. Noen reagerer når andre bare tar stilen og tjener på den.`,
  P: `
1 # Hiphop har fire elementer # Hiphop er bare et annet ord for rap
1 # DJ-en styrer musikken # DJ-en er den som danser på gulvet
2 # Flow er hvordan ordene legger seg i takten # Flow er hvor sterkt man roper
2 # Mange hiphoplåter har rolig tempo # Alle hiphoplåter er raskere enn punk
3 # Rap kan være på alle språk og dialekter # Rap må være på engelsk for å være ekte
3 # Kvinner har vært med i hiphop siden 1970-tallet # Kvinner begynte med rap først på 2020-tallet
4 # Pauser kan være en viktig del av flowen # God flow betyr at man aldri tar pause
4 # Breaking var med i OL i Paris i 2024 # Breaking har vært med i alle OL siden 1973
5 # En battle handler om å vise hva man kan # En battle handler om å skade den andre`,
  B: `
1 # MC # den som rapper
1 # DJ # den som velger, blander og styrer musikken
1 # beat # trommene og lydene man rapper over
2 # flow # hvordan ordene legger seg i takten
2 # breaking # dansen i hiphop
2 # break # delen av låta der bare trommene spiller
2 # freeze # å stoppe helt i en stilling
3 # battle # en konkurranse der man svarer hverandre
3 # enderim # rim på slutten av linjene
3 # innrim # rim inne i linja
3 # toprock # stegene i breaking som gjøres stående
4 # scratching # å dra plata fram og tilbake under stiften så det lager lyd
4 # punchline # en linje med et overraskende poeng`,
  K: `
2 # Slik kan en runde i breaking bygges opp. Sett delene i rekkefølge. # toprock (stående)|footwork (på gulvet)|power moves (rotasjoner)|freeze (stopp) # Fra stående, ned på gulvet, stor kraft, og så helt stille.
3 # Sett hiphophistorien i rekkefølge. # DJ Kool Herc holder fest i Bronx|«Rapper's Delight» blir en hit|«Beat Street» går på kino i Oslo|Karpe blir Årets spellemann for første gang # 1973, 1979, 1984 og 2010.
4 # Du skal lage en rapp. Sett arbeidet i en god rekkefølge. # Bestemme hva den skal handle om|Skrive linjer med rim|Lese dem høyt over beaten|Endre det som ikke passer i takten|Ta opp # Teksten blir først ferdig når den er prøvd høyt.`,
  Y: `
1 # I hiphop er det [MC-en|DJ-en|dirigenten] som rapper, og [DJ-en|MC-en|koret] som styrer platene. # MC er kort for *master of ceremonies*.
2 # Dansen heter [breaking|halling|ballett]. Når danseren stopper helt i en stilling, heter det [freeze|flow|beat]. # Freeze betyr frys.
3 # Hiphop begynte i [Bronx|Bergen|Berlin] i [1973|1873|2003]. Den kom til kinoene i Oslo i [1984|1954|2014]. # Filmen het «Beat Street».
4 # Når rimordet kommer inne i linja, kalles det [innrim|enderim|refreng]. Når det kommer til slutt, kalles det [enderim|innrim|break]. # Mange rappere bruker begge.`,
  S: [
    { n: [1, 3], sp: "Hvilket element i hiphop hører det til?", k: ["Rap", "DJ-ing", "Breaking", "Graffiti"], t: `0 # skrive rim
0 # stå med mikrofonen
0 # finne en god flow
1 # to platespillere
1 # blande to låter
1 # scratche
2 # toprock
2 # freeze
2 # power moves
3 # sprayboks
3 # store bokstaver på en lovlig vegg`, antall: 6, hint: "Er det ord, plater, dans eller bilder?" },
    { n: [2, 5], sp: "Rimer ordparene rent, eller gjør de det ikke?", k: ["Rent rim", "Ikke rent rim"], t: `0 # natt – glatt
0 # vei – nei
0 # bass – plass
0 # drøm – strøm
0 # skolen – kjolen
1 # natt – takk
1 # vei – vegg
1 # bass – bast
1 # drøm – søvn
1 # skolen – stolene`, hint: "Hører du nøyaktig samme lyd fra vokalen og ut?" }
  ],
  I: [{ b: "hiphop", n: [1, 4], uten: "tall", hvor: "Hvor er", d: `
1 # dj # DJ-en # velger og blander platene
1 # mc # MC-en # rapper i mikrofonen
2 # breaking # breakeren # danser på gulvet
2 # graffiti # graffitien # bildene og bokstavene på veggen
3 # platespillere # platespillerne og mikseren # gjør at to like plater kan gå etter hverandre` }],
  V: { Q: 3, P: .7, B: .9, K: .6, Y: .7, S: .9, I: .8 },
  X: [
    [2.6, 1, 5, (r, n) => { const [g, t, rt] = r.av(RAPL.filter(x => x[0] === n || x[0] === n - 1)); return { type: "taktslag", sp: `Slå én gang for hver stavelse i rapplinja:\n\n{lilla:«${ren(t)}»}`, ...(n < 5 ? { fig: F.rytme(rt, { takt: "4/4", b: 330, tekst: t }), skjul: true, hortekst: "Rytmen står over teksten: én note for hver stavelse." } : {}), svar: rt, takt: "4/4", bpm: n < 4 ? 76 : 80, losning: `${t.replace(/-/g, "·").replace(/ /g, "  ")}\nSi linja høyt mens du slår.`, hint: "Les linja høyt i takt først. Hvilke stavelser kommer rett på slaget?" }; }],
    [2.2, 2, 5, (r, n) => { const V = { 2: ["x.......x.......", "x.........x....."], 3: ["x......x..x.....", "x.....x...x.....", "x.x.......x....."], 4: ["x..x......x.x...", "x......x.xx.....", "x.x....x..x....."], 5: ["x..x..x...x..x..", "x......x.xx...x.", "x.xx......x..x.."] }[n], bs = r.av(V), sk = "....x.......x...", hh = n < 4 ? "x.x.x.x.x.x.x.x." : r.av(["x.x.x.x.x.x.x.xx", "x.x.xxx.x.x.xxx."]), tell = i => `${Math.floor(i / 4) + 1}${["", "e", "+", "a"][i % 4]}`, p = s => og([...s].map((c, i) => c === "x" ? tell(i) : 0).filter(Boolean)), bare = n < 4; return { type: "trommebrett", sp: `Lag hiphopbeaten. Basstromma slår på ${p(bs)}, og skarptromma slår på 2 og 4.${[...bs].some((c, i) => c === "x" && i % 4) ? RUTENE : ""}`, svar: { hihat: hh, skarptromme: sk, basstromme: bs }, start: { hihat: hh }, puls: 4, bpm: 86, losning: `Basstromma: ${p(bs)}. Skarptromma: 2 og 4. ${bare ? "" : "Når basstromma kommer utenom slagene, blir det mer gyng."}`, hint: "Finn først ruten for selve slaget. Tell så bortover: 1, 1e, 1+, 1a, 2." }; }],
    [2, 1, 3, (r, n) => { const k = r.av(Object.keys(BEAT7)), a = r.trekk(Object.keys(BEAT7).filter(x => x !== k), 2), st = r.sjanse(.6) ? "hiphop" : k, l = [st, ...r.trekk(Object.keys(BEAT7).filter(x => x !== st), 2)]; return hvilken(r, `Hvilken beat er ${BEAT7[st][0].toLowerCase()}?`, l.map(x => [groove(x), BEAT7[x][1]]), { hint: "Hør på tempoet og på hvor basstromma kommer.", losning: `${pkt(BEAT7[st][1])}` }); }],
    [2, 2, 5, (r, n) => { const x = r.av(PAR7); return { type: "valg", sp: `Hvilken linje passer best som neste linje? Den skal rime og ha omtrent like mange stavelser.\n\n{lilla:«${x.l}»}`, svar: x.ja, feil: x.nei, losning: `**${stor1(x.rim)}** rimer, og linjene er omtrent like lange. En lang linje kan rime og likevel sprenge takten.`, hint: "Les begge linjene høyt i samme tempo." }; }],
    [1.8, 3, 5, (r, n) => { const f = [["x x x x | x x x x", "8 stavelser på to takter, alle rett på slagene"], ["r:.5 x:.5 x:.5 x:.5 r:.5 x:.5 x | r:.5 x:.5 x:.5 x:.5 r:.5 x:.5 x", "10 stavelser på to takter, og slag 1 er alltid tomt"], ["x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x | x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x:.5 x:.25 x:.25 x", "20 stavelser på to takter, mange av dem veldig korte"], ["x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x | x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x", "14 stavelser på to takter, jevnt fordelt to og to på slagene"]], v = r.av([[2, "Hvor er flowen raskest, med flest stavelser i hver takt?", "Der er det mange korte stavelser på nesten hvert slag."], [1, "Hvor kommer rapperen inn etter slaget, så slag 1 alltid er tomt?", "Der begynner linjene med en liten pause."], [0, "Hvor ligger alle stavelsene rett på slagene?", "Der er det én stavelse på hvert slag, verken mer eller mindre."]]), an = r.trekk([0, 1, 2, 3].filter(i => i !== v[0]), 2); return hvilken(r, "Treblokka spiller rytmen til tre rappere. " + v[1], [f[v[0]], ...an.map(i => f[i])].map(([m, t]) => [{ spor: [{ n: m, i: "treblokkhoy" }], tr: { hihat: "x...x...x...x...", basstromme: "x......x..x.....", skarptromme: "....x.......x..." }, trs: .45, bpm: 84 }, t]), { hint: "Bank slagene 1, 2, 3, 4 mens du hører.", losning: v[2] }); }],
    [1.2, 1, 3, (r, n) => { const [g, t] = r.av(RAPL), s = t.split(/[\s-]+/).filter(x => /\p{L}/u.test(x)).length; return { type: "tall", sp: `Hvor mange stavelser er det i linja?\n\n{lilla:«${ren(t)}»}`, svar: s, enhet: "stavelser", losning: `${t.replace(/-/g, "·")} – det er ${s} stavelser.`, hint: "Klapp linja sakte, ett klapp for hver stavelse. Hver stavelse har én vokallyd." }; }],
    [1.2, 4, 5, skriv(`
4 # Skriv to linjer rapp som rimer, om noe du ser på vei til skolen. Skriv så hvor mange stavelser hver linje har. # Linjene rimer|De har omtrent like mange stavelser|De handler om noe konkret # Bussen kommer alltid sent, / veska mi er tung som sement. Den første linja har sju stavelser, og den andre har åtte. Derfor må jeg si «tung som» litt raskere, så den får plass i takten.
5 # Skriv fire linjer rapp om noe du synes er urettferdig eller viktig. Forklar etterpå ett valg du har gjort med rim eller rytme. # Jeg har fire linjer|Minst to av dem rimer|Jeg har forklart ett valg # Noen står alene hver eneste dag, / vi andre går forbi i ett eneste drag. / Flytt deg litt, det er plass til fler, / en stol til ved bordet, og alle ler. Jeg har lagt korte ord på slutten av linjene, fordi jeg vil at rimet skal treffe rett på slag 4.`)]
  ],
  rask: `
Rapperen # MC # DJ|breaker|dirigent
Styrer platene # DJ # MC|vokalist|breaker
Dansen i hiphop # breaking # halling|vals|salsa
Stopp i en stilling # freeze # flow|beat|loop
Starten i Bronx # 1973 # 1873|2003|1953
Rimer på «natt» # glatt # takk|nett|dag
Rimer på «bord» # ord # bær|bort|bod
Skarptromma på # 2 og 4 # 1 og 3|bare 1|bare 3
Slag i 4 takter # 16 # 4|8|12
Ordene i takten # flow # freeze|graffiti|sample
Rap på sunnmørsk # Side Brok # Karpe|Gåte|a-ha`
});

// Mønstre til dansegulvet: [navn, mønster, tempo, det man leser]
const EL7 = {
  house: ["House", { hihataapen: "..X...X...X...X.", klapp: "....X.......X...", basstromme: "X...X...X...X..." }, 122, "Basstromma slår på alle fire slag, klappet kommer på 2 og 4, og den åpne hi-haten kommer midt mellom slagene. 122 slag i minuttet"],
  techno: ["Techno", { hihat: "xxxxxxxxxxxxxxxx", basstromme: "X...X...X...X...", kantslag: "..x.....x..x...." }, 138, "Basstromma slår på alle fire slag, og hi-haten tikker på alle seksten rutene. 138 slag i minuttet"],
  hiphop: ["Hiphop", { hihat: "x.x.x.x.x.x.x.xx", skarptromme: "....X.......X...", basstromme: "X......x..X....." }, 86, "Basstromma slår på 1 og ellers litt utenom slagene, og skarptromma kommer på 2 og 4. 86 slag i minuttet"],
  dnb: ["Drum and bass", { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....X.......X...", basstromme: "X.........X....." }, 172, "Basstromma slår på 1 og på «og» etter 3, og skarptromma på 2 og 4. 172 slag i minuttet"]
};
const elSt = (k, v = {}) => ({ tr: EL7[k][1], bpm: EL7[k][2], gj: 2, ...v });
const SK16 = "x:.25 ".repeat(16).trim(), SK8 = "x:.5 ".repeat(8).trim(), GULV = "x x x x";
// Oppbygging og drop: fire takter der skarptromma tetner, en kort stopp, og så alt på en gang
const bygget = (slag = "drop") => { const lp = "A4:.5 C5:.5 E5:.5 A4:.5 C5:.5 E5:.5 A4:.5 C5:.5", bl = "A2:.5 A2:.5 A2:.5 A2:.5 A2:.5 A2:.5 A2:.5 A2:.5"; return slag === "drop" ? { bpm: 124, spor: [{ n: [lp, lp, lp, "A4:.5 C5:.5 E5:.5 A4:.5 C5:.5 E5:.5 r", lp, lp].join(" | "), i: "sagtann", s: .45 }, { n: ["x x x x", SK8, SK16, SK8.split(" ").slice(0, 6).join(" ") + " r", "r x r x", "r x r x"].join(" | "), i: "skarptromme", s: .6 }, { n: ["r:4", "r:4", "r:4", "r:4", GULV, GULV].join(" | "), i: "basstromme" }, { n: ["r:4", "r:4", "r:4", "r:4", bl, bl].join(" | "), i: "synthbass", s: .8 }] } : slag === "jevn" ? { bpm: 124, spor: [{ n: Array(6).fill(lp).join(" | "), i: "sagtann", s: .45 }, { n: Array(6).fill(GULV).join(" | "), i: "basstromme" }, { n: Array(6).fill("r x r x").join(" | "), i: "skarptromme", s: .6 }, { n: Array(6).fill(bl).join(" | "), i: "synthbass", s: .8 }] } : { bpm: 124, spor: [{ n: Array(6).fill(lp).join(" | "), i: "sagtann", s: .45 }, { n: [GULV, GULV, GULV, "x r:3", "r:4", "r:4"].join(" | "), i: "basstromme" }, { n: ["r x r x", "r x r x", "r x r:2", "r:4", "r:4", "r:4"].join(" | "), i: "skarptromme", s: .6 }, { n: [bl, bl, "A2:4", "r:4", "r:4", "r:4"].join(" | "), i: "synthbass", s: .8 }] }; };
lag({
  id: "mu7-elektronisk", kap: "Fra fortid til nåtid", navn: "Elektronisk musikk: synth, house og drop", ikon: "🎛️",
  om: "Musikk laget med strøm: fra lydbånd og synther så store som skap til dagens dansegulv. Programmer dine egne mønstre.",
  forklar: () => [
    { t: "I elektronisk musikk lages lyden av **strøm**, ikke av strenger eller luft. En **synthesizer** lager svingninger som en høyttaler gjør om til lyd.\nHør samme tone i fire former. Hvilken er mykest, og hvilken er skarpest?", f: F.lydbord([{ navn: "Myk", s: { n: "A3:2", i: "svev", bpm: 80 } }, { navn: "Firkantet", s: { n: "A3:2", i: "firkant", bpm: 80 } }, { navn: "Sagtann", s: { n: "A3:2", i: "sagtann", bpm: 80 } }, { navn: "Piano", s: { n: "A3:2", i: "piano", bpm: 80 } }]) + F.tonelab({ hz: 220, styrke: .5, form: "sawtooth" }) },
    { t: "Mange av de første som laget elektronisk musikk, klippet i **lydbånd** med saks. I 1960-årene arbeidet nordmannen **Arne Nordheim** i et studio i Warszawa, og **Delia Derbyshire** laget lyder for britisk radio og TV.\nI 1968 spilte **Wendy Carlos** inn musikk av Bach på synthesizer, og albumet ble en stor suksess.", f: F.bilde("elektronisk", { maks: 360, navn: ["synth", "modul", "trommemaskin"] }) },
    { t: "En **sequencer** husker et mønster og spiller det om og om igjen. Trykk i rutene, så lager du ditt eget mønster. Hver kolonne er et kort øyeblikk, og hver rad er en tone.\nSpiller den tonene i en akkord én og én, heter det en **arpeggio**. En **sampler** er noe annet: Den spiller av korte opptak.", f: F.melodibrett({ toner: ["A4", "C5", "D5", "E5", "G5", "A5"], steg: 8, i: "firkant", start: "A4 E5 C5 E5 G5 E5 C5 E5", bpm: 120, d: .5 }) },
    { t: "**Disco** på 1970-tallet ble spilt på klubber der blant andre svarte og skeive kunne danse sammen i fred. Basstromma slo på **alle fire slag**: «fire på gulvet».\nI Chicago tok DJ-er som **Frankie Knuckles** ideen videre med trommemaskiner. Klubben het The Warehouse, og derfra kommer trolig navnet **house**.", f: F.trommemaskin({ tr: { hihataapen: "..x...x...x...x.", klapp: "....x.......x...", basstromme: "x...x...x...x..." }, bpm: 122, steg: 16 }) },
    { t: "I Detroit, midt på 1980-tallet, laget Juan Atkins, Derrick May og Kevin Saunderson **techno**. De var inspirert av den tyske gruppa Kraftwerk og av tanken på framtiden.\nTempoet skiller stilene: house går i omtrent 115–130 slag i minuttet, techno i 120–150, og drum and bass i 160–180.", f: F.lyder(["house", "techno", "dnb"].map(k => elSt(k)), { navn: ["House", "Techno", "Drum and bass"] }) },
    { t: "Mye dansemusikk er bygd rundt **oppbygging** og **drop**. Lydene tetner, trommene slår oftere og oftere, og et **filter** kan slippe gjennom mer og mer av lyden. Så blir det stille et øyeblikk. Når bassen og basstromma kommer tilbake, slipper spenningen.\nLukk øynene og løft hånda når du tror droppet kommer.", f: F.lyd(bygget(), { t: "Hør oppbygging og drop" }) + spenn([1, 2, 4, 5, 0, 5, 5], { navn: ["takt 1", "2", "3", "4", "stopp", "drop", "6"], akse: "Lyd", merk: 5 }) },
    { t: "Norge er godt med. Duoen **Röyksopp** ga ut «Melody A.M.» i 2001. **Kygo** gjorde den rolige varianten tropisk house kjent, i rundt 100–115 slag i minuttet, og **Alan Walker** har publikum over hele verden.", f: F.lyd({ ...band("Am | F | C | G", { stil: "rolig", i: "marimba", bi: "synthbass", bpm: 106 }), tr: { basstromme: "X...X...X...X...", klapp: "....x.......x...", hihat: "..x...x...x...x." }, trs: .55, gj: 2 }, { t: "Hør et eksempel i rolig house-tempo" }) },
    { t: "**Prøv selv:** Åpne Chrome Music Lab (gratis, uten innlogging), GarageBand eller et annet musikkprogram. Lag fire på gulvet. Legg til et klapp på 2 og 4, en basstone og et lite mønster på fire toner. Ta så bort basstromma i fire takter, og sett den inn igjen. Der har du et drop." }
  ],
  Q: `
1 # Hvilket instrument lager lyd med strøm? # synthesizer # fele|blokkfløyte|triangel # Synthesizeren lager svingninger som en høyttaler gjør om til lyd.
1 # Hva betyr «fire på gulvet»? # Basstromma slår på alle fire slag # Fire dansere står på gulvet|Låta har fire vers|Fire ulike trommer spiller etter tur # Mønsteret er vanlig i disco, house og techno.
1 # Hva er et drop? # Stedet der bassen og trommene kommer tilbake for fullt # Stedet der låta slutter helt|Stedet der sangeren får synge alene uten musikk|En pause mellom to konserter # Før droppet er det ofte en oppbygging og et øyeblikk med stillhet.
1 # Hva gjør en trommemaskin? # Spiller trommemønstre som du programmerer # Tar opp trommene mens trommeslageren spiller|Stemmer trommeskinnene|Lærer deg å danse # Du velger hvilke ruter som skal ha lyd.
1 # Hvilken norsk artist er kjent for elektronisk musikk? # Alan Walker # Edvard Grieg|Ole Bull|Myllarguten # Alan Walker, Kygo og Röyksopp er kjent langt utenfor Norge.
1 # Hva er en loop? # En bit som gjentas i ring # En ledning til høyttaleren|En tone uten ende|En rad med publikum # Mange låter bygges av loops som legges oppå hverandre.
2 # Hvor begynte housemusikken? # Chicago # Detroit|Bergen|Warszawa # DJ-en Frankie Knuckles spilte på klubben The Warehouse i Chicago.
2 # Hvor begynte technoen? # Detroit # Chicago|Kingston|Bergen # Juan Atkins, Derrick May og Kevin Saunderson var tre av de første.
2 # Hva gjør en sequencer? # Husker et mønster av toner og spiller det av # Gjør svake lyder sterkere og sterke lyder svakere|Oversetter teksten til engelsk|Tar opp stemmen din # Du legger inn mønsteret én gang, og maskinen gjentar det nøyaktig.
2 # Hvilken stil fra 1970-tallet hadde fire på gulvet før house? # disco # blues|opera|punk # House vokste ut av disco.
2 # Hvem spilte inn musikk av Bach på synthesizer i 1968? # Wendy Carlos # Frankie Knuckles|Kygo|Edvard Grieg # Albumet viste mange at synthesizeren var et ekte instrument.
2 # Hvilken norsk komponist arbeidet med elektronisk musikk i Warszawa på 1960-tallet? # Arne Nordheim # Rikard Nordraak|Alan Walker|Johan Svendsen # Han blandet lydbånd, elektronikk og orkester.
2 # Hvilken duo ga ut «Melody A.M.» i 2001? # Röyksopp # Karpe|Gåte|Kraftwerk # Duoen er fra Tromsø og startet i Bergen.
2 # Hva skjer vanligvis i en oppbygging? # Lydene blir tettere og sterkere # Lydene blir færre og svakere|Alle instrumentene stopper|Låta bytter språk # Spenningen øker, så droppet får stor virkning.
3 # Hvorfor blir det ofte stille et øyeblikk rett før droppet? # Kontrasten gjør at droppet virker sterkere # Datamaskinen trenger tid til å laste inn|Danserne må få tid til å gå hjem|Reglene krever en pause i hver låt # Når noe forsvinner, merker vi det ekstra godt når det kommer tilbake.
3 # En låt går i 125 slag i minuttet med basstromme på alle fire slag. Hva er den mest sannsynlige stilen? # house # hiphop|reggae|drum and bass # House går oftest i 115–130 slag i minuttet.
3 # En låt går i 172 slag i minuttet med oppstykkede trommer og dyp bass. Hva er den mest sannsynlige stilen? # drum and bass # house|hiphop|reggae # Drum and bass går i 160–180 slag i minuttet.
3 # Hvorfor var diskoteker viktige for mange skeive og svarte på 1970-tallet? # Der kunne de danse og være seg selv sammen # Der fikk de betalt for å høre på musikk|Der var det ikke lov med musikk fra radio|Der spilte de bare sin egen musikk hjemmefra # Mange møtte forskjellsbehandling ellers. Dansegulvet ble et sted for fellesskap.
3 # Hva er forskjellen på en synthesizer og en sampler? # Synthen lager lyden selv, sampleren spiller av opptak # Synthen er alltid større, sampleren er alltid mindre|Synthen spiller bass, sampleren spiller bare trommer|Synthen er gammel, sampleren finnes ikke lenger # Mange apparater og programmer kan begge deler.
3 # Hvorfor høres trommer fra en maskin annerledes ut enn når et menneske spiller? # Slagene er like sterke og kommer helt presist # Maskinen kan bare spille i moll|Et menneske kan ikke spille på alle fire slag|Maskinen bruker større trommestikker # Små ujevnheter gir liv. Noen programmerer dem inn i maskinen med vilje.
3 # Hva gjorde Delia Derbyshire? # Laget musikk og lyder for britisk radio og TV # Startet den første klubben for house i Chicago|Fant opp grammofonen|Sang i en norsk rockegruppe # Hun satte sammen toner fra små biter med lydbånd.
4 # En låt har de samme trommene i fem minutter. Hvordan kan produsenten likevel holde på oppmerksomheten? # Ved å legge til og ta bort lyder litt etter litt # Ved å bytte navn på låta midt i|Ved å spille de samme trommene sterkere hele tiden|Ved å spille trommene feil hver gang # Små forandringer over tid er en viktig del av house og techno.
4 # DJ-en vil gå fra en låt i 120 til en låt i 126 slag i minuttet uten at danserne stopper. Hva gjør hen? # Justerer tempoet så slagene faller sammen # Skrur av lyden og begynner på nytt|Spiller begge låtene i hvert sitt tempo|Ber danserne om å telle høyere # Det heter *beatmatching*. Når slagene går likt, merker man nesten ikke overgangen.
4 # Hva har Pachelbels kanon og en houselåt til felles? # En kort bassgang som gjentas mens andre lag kommer til # Begge er laget med trommemaskin og synthesizer|Begge har tekst som handler om å danse hele natten|Begge ble spilt på klubber i Chicago på 1980-tallet # Å bygge på noe som gjentas, er en gammel idé.
4 # Synthlyden skal gå fra dump til klar i oppbyggingen. Hva kan du åpne litt etter litt? # et filter # en gitarkasse|et partitur|en metronom # Et filter slipper gjennom noen deler av lyden og stenger for andre.
4 # Hva er tropisk house, sammenlignet med vanlig house? # Litt roligere, med myke og lyse lyder # Mye raskere, med vrengte gitarer|Helt uten trommer og bass|Bare laget med fugler og bølger # Kygo er en av dem som har gjort stilen kjent.
5 # «Elektronisk musikk er juks, for maskinen gjør alt.» Hva er det beste svaret? # Maskinen gjør det et menneske har bestemt # Det stemmer, for maskinen velger alle tonene selv|Det er bare juks når musikken har sang|Det er riktig, men bare for musikk laget etter 2001 # Valg av lyder, rytme, form og stemning er like mye håndverk her som på gitar.
5 # Du lager en låt til en danseforestilling. Danserne skal hoppe samtidig i takt 17. Hvordan kan musikken hjelpe dem? # Oppbygging i takt 13–16 og drop i takt 17 # Samme lydstyrke hele veien og ingen endring i takt 17|Stillhet i takt 17–32 og drop i takt 33|Raskere tempo i takt 1–4 og roligere i takt 17 # Oppbyggingen gir danserne et tydelig varsel om når de skal hoppe.
5 # Hvorfor er mange tidlige elektroniske låter lange og uten tekst? # De ble laget for at DJ-er skulle blande dem og folk skulle danse # De ble laget for å være bakgrunnsmusikk i matbutikker|Ingen hadde lært å ta opp sang før på 2000-tallet|Lydbåndene kunne ikke gjøres kortere enn ti minutter # Musikken får form etter det den skal brukes til.`,
  P: `
1 # Elektronisk musikk kan lages på en datamaskin # Elektronisk musikk kan bare lages i et konserthus
1 # House har ofte fire på gulvet # House har aldri trommer
2 # Elektronisk musikk fantes før datamaskinen ble vanlig # Elektronisk musikk begynte med mobiltelefonen
2 # Techno begynte i Detroit # Techno begynte i Wien på 1700-tallet
3 # Et drop virker sterkere etter en oppbygging # Et drop virker sterkest når musikken er like sterk hele veien
3 # Kvinner var med og utviklet elektronisk musikk # Elektronisk musikk ble bare utviklet av menn
4 # DJ-er tilpasser tempoet når de blander låter # DJ-er må spille låter i den rekkefølgen de ble laget
4 # Drum and bass er raskere enn house # House er raskere enn drum and bass
5 # En maskin trenger noen som bestemmer hva den skal gjøre # En trommemaskin finner alltid opp rytmene sine selv`,
  B: `
1 # synthesizer # instrument som lager lyd med strøm
1 # trommemaskin # spiller trommemønstre du har programmert
1 # drop # stedet der bass og trommer kommer inn for fullt
2 # sequencer # husker et mønster av toner og gjentar det
2 # oppbygging # delen der spenningen øker før droppet
2 # fire på gulvet # basstromme på alle fire slag
2 # house # dansemusikk fra Chicago med trommemaskin
3 # techno # maskinpreget dansemusikk fra Detroit
3 # filter # slipper gjennom noen deler av lyden og stenger for andre
3 # arpeggio # akkordtonene spilt én og én i et mønster
4 # beatmatching # å gjøre tempoet likt i to låter så de kan blandes`,
  K: `
2 # Sett stilene i rekkefølge fra lavest til høyest tempo. # hiphop (rundt 85)|house (rundt 122)|techno (rundt 138)|drum and bass (rundt 172) # Tallene er slag i minuttet.
3 # Sett delene i en typisk danselåt i rekkefølge. # intro med få lyder|oppbygging der alt tetner|et øyeblikk stille|drop med full bass # Spenning først, så utløsning.
4 # Sett historien i rekkefølge, det eldste først. # klipping av lydbånd i studio|diskoteker i amerikanske storbyer|house i Chicago|Röyksopp gir ut «Melody A.M.» # 1950- og 60-tallet, 1970-tallet, 1980-tallet og 2001.`,
  Y: `
1 # I house slår basstromma på [alle fire slag|bare slag 1|slag 2 og 4]. Det kalles fire på [gulvet|taket|veggen]. # Tell 1, 2, 3, 4 mens du hører.
2 # House kommer fra [Chicago|Detroit|Oslo], og techno kommer fra [Detroit|Chicago|Bergen]. # Begge er byer i USA.
3 # Før droppet blir musikken [tettere|roligere|eldre]. Så blir det ofte [stille|raskere|mørkt] et øyeblikk. # Kontrast gir virkning.
4 # En synthesizer [lager|låner|tar opp] lyden selv, mens en sampler spiller av [opptak|noter|bilder]. # Mange programmer har begge.`,
  S: [
    { n: [1, 3], sp: "Trenger instrumentet strøm for å lage lyden sin?", k: ["Trenger strøm", "Trenger ikke strøm"], t: `0 # synthesizer
0 # trommemaskin
0 # sampler
0 # keyboard
0 # sequencer
1 # fiolin
1 # djembe
1 # blokkfløyte
1 # flygel
1 # triangel`, hint: "Hva ville skjedd hvis strømmen gikk?" },
    { n: [3, 5], sp: "Øker det spenningen før droppet, eller er det en del av selve droppet?", k: ["Øker spenningen", "Selve droppet"], t: `0 # skarptromma slår oftere og oftere
0 # en tone glir oppover
0 # bassen blir borte
0 # et filter åpner seg sakte
0 # alt stopper et halvt sekund
1 # bassen kommer tilbake for fullt
1 # basstromma slår på alle fire slag igjen
1 # hovedmelodien kommer med full lyd
1 # alle danserne hopper samtidig`, hint: "Tenk på en berg-og-dal-bane: opp, og så ned." }
  ],
  I: [{ b: "elektronisk", n: [1, 3], hvor: "Hvor er", d: `
1 # synth # synthesizeren # har tangenter og lager lyd med strøm
1 # trommemaskin # trommemaskinen # har ruter eller knapper for trommemønstre
2 # modul # modulsynthen # kobles sammen med mange ledninger` }],
  V: { Q: 3, P: .7, B: .9, K: .7, Y: .7, S: .8, I: .5 },
  X: [
    [2.6, 1, 5, (r, n) => { const f = [["house", { basstromme: "x...x...x...x...", klapp: "....x.......x..." }, "Basstromme på alle fire slag og klapp på 2 og 4"], ["house", { hihataapen: "..x...x...x...x.", klapp: "....x.......x...", basstromme: "x...x...x...x..." }, "Basstromme på alle fire slag, klapp på 2 og 4, og åpen hi-hat på «og» i hvert slag"], ["techno", { hihat: "xxxxxxxxxxxxxxxx", kantslag: "..x.....x..x....", basstromme: "x...x...x...x..." }, "Basstromme på alle fire slag og hi-hat i alle rutene. Kantslaget kommer på «og» etter 1, på 3 og på «a» etter 3"], ["dnb", { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.........x....." }, "Hi-hat på alle åttedeler, skarptromme på 2 og 4, og basstromme på 1 og på «og» etter 3"], ["house", { hihataapen: "..x...x...x...x.", klapp: "....x.......x..x", basstromme: "x...x...x...x..." }, "Basstromme på alle fire slag, åpen hi-hat på «og» i hvert slag, og klapp på 2, på 4 og på «a» etter 4"]], x = f[Math.min(n - 1, r.av(n < 2 ? [0] : [n - 2, n - 1]))], sv = x[1], kn = Object.keys(sv), st = n > 1 && kn.length > 2 && n < 4 ? { [kn[0]]: sv[kn[0]] } : undefined; return { type: "trommebrett", sp: `Programmer mønsteret: ${pkt(x[2].replace(/^./, c => c.toLowerCase()))}`, svar: sv, ...(st ? { start: st } : {}), puls: 4, bpm: n > 3 ? Math.min(128, EL7[x[0]][2]) : EL7[x[0]][2], losning: `${pkt(x[2])} Slik er mange låter i ${EL7[x[0]][0].toLowerCase()} bygd.`, hint: "Slagene 1, 2, 3 og 4 er første rute i hver firer. «Og» er den tredje ruta, og «a» er den fjerde." }; }],
    [2, 1, 4, (r, n) => { const k = r.av(Object.keys(EL7)), a = r.trekk(Object.keys(EL7).filter(x => x !== k), 2); return hvilken(r, n < 3 && EL7[k][3].includes("alle fire slag") && a.every(x => !EL7[x][3].includes("alle fire slag")) ? "I hvilket opptak er det «fire på gulvet»?" : `Hvilket opptak er ${EL7[k][0].toLowerCase()}?`, [k, ...a].map(x => [elSt(x), EL7[x][3]]), { hint: "Hør på tempoet og på hvor basstromma slår.", losning: `${EL7[k][0]}: ${pkt(EL7[k][3].replace(/^./, c => c.toLowerCase()))}` }); }],
    [1.6, 1, 4, (r, n) => hvilken(r, "I hvilket opptak er det oppbygging og drop?", [[bygget("drop"), "Skarptromma slår oftere og oftere i tre takter, så blir det en kort stopp, og så kommer bass og basstromme inn"], [bygget("jevn"), "Trommer og bass er like fra første til siste takt"], [bygget("ned"), "Alt er med i starten, og så forsvinner trommene og bassen litt etter litt"]], { hint: "Hvor øker spenningen, og hvor slipper den?", losning: "Der tetner skarptromma, alt stopper et øyeblikk, og så kommer bassen for fullt." })],
    // Regne på tempo og loops
    [1.6, 3, 5, (r, n) => { const b = r.av([60, 80, 100, 120, 150]), t = r.av([1, 2, 4, 8, 16]), sek = t * 4 * 60 / b, k = r.hel(1, 3); if (sek !== Math.round(sek)) return null; if (k === 1) return { type: "tall", sp: `En loop er ${t === 1 ? "én takt" : t + " takter"} i 4/4. Tempoet er ${b} slag i minuttet. Hvor mange sekunder varer loopen?`, svar: sek, enhet: "sekunder", losning: `${t} · 4 = ${t * 4} slag. Ett slag varer 60 : ${b} sekunder. ${t * 4} · 60 : ${b} = ${sek} sekunder.`, hint: "Finn antall slag først. Hvor mange slag går det på ett sekund?" }; const m = r.av([1, 2, 3]); return b % 4 ? null : { type: "tall", sp: `En houselåt går i 120 slag i minuttet i 4/4. Hvor mange takter er det på ${m === 1 ? "ett minutt" : m + " minutter"}?`, svar: 30 * m, enhet: "takter", losning: `120 slag : 4 = 30 takter i minuttet. ${m === 1 ? "" : `30 · ${m} = ${30 * m} takter.`}`.trim(), hint: "Hvor mange slag er det i én takt?" }; }],
    // Programmer sekvensen
    [2, 2, 5, (r, n) => { const a = r.av(n < 4 ? ["Am", "C", "F", "G"] : ["Am", "Dm", "Em", "F", "G", "C"]), g = grunnst(a, a === "G" || a === "Am" ? 3 : 4), o = g[0].replace(/\d/, d => +d + 1), alle = [...g, o], idx = n < 3 ? [0, 1, 2, 3] : r.av([[0, 1, 2, 1], [0, 2, 1, 2], [0, 2, 3, 2], [3, 2, 1, 0], [0, 1, 2, 3]]), m = (n > 3 ? [...idx, ...r.av([[0, 2, 1, 2], [0, 1, 2, 3], [0, 3, 2, 1]])] : idx).map(i => alle[i]), O = ["1", "3", "5", "8"], ix = m.map(t => O[alle.indexOf(t)]).join(" – "); const lo = Math.min(...alle.map(t => M.midi(t))), hi = Math.max(...alle.map(t => M.midi(t))); return { type: "klaviatur", sp: `Programmer arpeggioen i ${a}. Tallene er tonene i akkorden: 1 = ${N(alle[0])}, 3 = ${N(alle[1])}, 5 = ${N(alle[2])}, 8 = ${N(alle[3])}. Mønster: **${ix}**`, svar: m, fra: lo < 60 ? "G3" : "C4", til: hi > 76 ? "G5" : lo < 60 ? "B4" : "E5", i: "firkant", ...(n > 3 ? { navn: false } : {}), losning: [{ t: `Tonene er ${m.map(N).join(", ")}.`, f: F.lyd({ n: m.map(t => t + ":.5").join(" "), i: "firkant", bpm: 120, gj: 4 }, { t: "Hør sequenceren" }) }], hint: "Oversett ett tall om gangen til en tone." }; }],
    [1, 5, 5, skriv(`
5 # Planlegg en danselåt på 32 takter. Skriv hva som skjer i takt 1–8, 9–16, 17–24 og 25–32. # Alle de fire delene er med|Det er en oppbygging og et drop|Jeg har skrevet hvilke lyder som kommer og går # Takt 1–8: bare basstromme på alle fire slag og en myk akkord. Takt 9–16: klapp på 2 og 4 og en bassgang. Takt 17–24: basstromma og bassen forsvinner, en tone glir oppover, og skarptromma slår fortere og fortere. Takt 25–32: drop, alt er med, og hovedmelodien kommer på synth.
5 # Er en DJ en musiker? Skriv hva du mener, og gi to grunner. # Jeg har skrevet hva jeg mener|Jeg har to grunner|Jeg har med noe en DJ faktisk gjør # Jeg mener at en DJ er en musiker. Hen velger låter som passer sammen, justerer tempoet så slagene faller sammen, og bygger opp stemningen etter det publikum gjør. DJ-en spiller kanskje ikke fele, men platespillere og miksebord er også instrumenter når man bruker dem på den måten.`)]
  ],
  rask: `
House kommer fra # Chicago # Detroit|Bergen|Berlin
Techno kommer fra # Detroit # Chicago|Oslo|Paris
Basstromme på 1, 2, 3 og 4 # fire på gulvet # backbeat|kanon|swing
Takter i minuttet ved 120 # 30 # 120|60|40
Tetner før droppet # oppbygging # refreng|solo|outro
Husker et mønster # sequencer # metronom|mikser|capo
Bach på synth i 1968 # Wendy Carlos # Kygo|Röyksopp|Karpe
Raskest # drum and bass # house|hiphop|disco
Bit som gjentas # loop # drop|solo|bro
Slag i 8 takter # 32 # 16|24|64`
});

// En liten låt i lag, som kan settes sammen på mange måter: takt 1–4 over C | Am | F | G
const LAG7 = {
  mel: { n: "E4 G4 C5 B4 | A4 C5 E4:2 | F4 A4 C5 A4 | G4:3 r", i: "klarinett", s: 1 },
  bass: { n: "C3:1.5 C3:.5 G2 C3 | A2:1.5 A2:.5 E2 A2 | F2:1.5 F2:.5 C3 F2 | G2:1.5 G2:.5 D3 G2", i: "elbass", s: .6 },
  akk: { n: "E4+G4+C5:2 E4+G4+C5:2 | E4+A4+C5:2 E4+A4+C5:2 | F4+A4+C5:2 F4+A4+C5:2 | D4+G4+B4:2 D4+G4+B4:2", i: "piano", s: .4 },
  under: { n: "C4 E4 A4 G4 | E4 A4 C4:2 | D4 F4 A4 F4 | D4:3 r", i: "klarinett", s: .75 },
  mot: { n: "r:2 G5:.5 E5:.5 G5 | r:2 E5:.5 C5:.5 E5 | r:2 F5:.5 C5:.5 F5 | r:2 D5:.5 G5:.5 D5", i: "vibrafon", s: .6 },
  bordun: { n: "C3+G3:4 | A2+E3:4 | F2+C3:4 | G2+D3:4", i: "strykere", s: .35 }
};
const LAGTR = { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." };
const arr = (l, v = {}) => ({ spor: l.filter(k => k !== "tr").map(k => LAG7[k]), ...(l.includes("tr") ? { tr: LAGTR, trs: .55 } : {}), bpm: 100, ...v });
const LNAVN = { bass: ["en basslinje", "dype toner på elbass"], akk: ["akkorder", "piano med to akkorder i hver takt"], under: ["en understemme", "en klarinett til, som følger melodien litt lavere"], mot: ["en motstemme", "korte svar på vibrafon når melodien nettopp har sagt noe"], tr: ["trommer", "hi-hat, basstromme og skarptromme på 2 og 4"], bordun: ["lange toner på strykere", "strykere som holder én klang i hver takt"] };
lag({
  id: "mu7-arrangere", kap: "Skap egen musikk", navn: "Arrangere: kle på en melodi", ikon: "🧩",
  om: "En melodi er bare begynnelsen. Bestem hvem som spiller hva, når de kommer inn, og hvordan låta skal vokse.",
  forklar: () => [
    { t: "Hør den samme melodien to ganger. Tonene i melodien er de samme. Alt rundt er forskjellig.\nÅ bestemme alt rundt melodien heter å **arrangere**.", f: F.lyder([arr(["mel"]), arr(["mel", "bass", "akk", "mot", "tr"])], { navn: ["Bare melodien", "Arrangert"] }) },
    { t: "Et arrangement bygges i **lag**. Skru lagene av og på, og finn ut hva hvert av dem gjør.\n**Melodien** er det vi nynner. **Bassen** er bunnen. **Akkordene** er fargen. **Trommene** er motoren. **Motstemmen** svarer når melodien puster.", f: F.mikser({ bpm: 100, spor: [{ navn: "Melodi", n: LAG7.mel.n, i: "klarinett" }, { navn: "Bass", n: LAG7.bass.n, i: "elbass" }, { navn: "Akkorder", n: LAG7.akk.n, i: "piano" }, { navn: "Motstemme", n: LAG7.mot.n, i: "vibrafon" }, { navn: "Trommer", tr: LAGTR }], paa: ["Melodi"] }) },
    { t: "Hvor mange lag som klinger samtidig, kalles **tekstur**. Tynn tekstur har få lag og mye luft. Tykk tekstur har mange.\nSpiller alle hele tiden, blir det flatt. **Kontrast** er det viktigste verktøyet du har: Et stille vers gjør refrenget stort.", f: F.lyder([arr(["mel", "bordun"]), arr(["mel", "under", "bass", "akk", "mot", "tr"])], { navn: ["Tynn", "Tykk"] }) + F.formkart(["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng"], { takter: [4, 8, 8, 8, 8, 4, 8] }) },
    { t: "Gi hvert lag sin egen plass i høyden, sitt **leie**. Ligger bass, piano og gitar i det samme leiet, blir det grøt.\nHør forskjellen: I den første ligger alt trangt i midten. I den andre er lagene spredt ut.", f: F.lyder([{ spor: [{ n: LAG7.mel.n, i: "klarinett" }, { n: "E4+G4+C4:1 E4+G4+C4 E4+G4+C4 E4+G4+C4 | C4+E4+A4 C4+E4+A4 C4+E4+A4 C4+E4+A4 | C4+F4+A4 C4+F4+A4 C4+F4+A4 C4+F4+A4 | D4+G4+B3 D4+G4+B3 D4+G4+B3 D4+G4+B3", i: "piano", s: .8 }, { n: "C4 C4 G4 C4 | A3 A3 E4 A3 | F4 F4 C4 F4 | G4 G4 D4 G4", i: "elgitar", s: .8 }], bpm: 100 }, arr(["mel", "bass", "akk", "tr"])], { navn: ["Trangt", "Spredt"] }) },
    { t: "**Overganger** forteller lytteren at noe nytt kommer. Et **fill** på trommene i siste takt, en kort stopp, eller én tone som glir opp, er nok.\nHør et fill på slutten av takt 4.", f: F.hor({ spor: [{ n: LAG7.mel.n + " | C5:4", i: "klarinett" }, { n: LAG7.bass.n + " | C3:4", i: "elbass", s: .6 }, { n: "r x r x | r x r x | r x r x | r x x:.25 x:.25 x:.25 x:.25 x:.25 x:.25 x:.25 x:.25 | r:4", i: "skarptromme", s: .6 }, { n: "x r x r | x r x r | x r x r | x r:3 | x r:3", i: "basstromme", s: .8 }], bpm: 100, n: undefined }, { b: 380, takt: "4/4" }) },
    { t: "Du kan kle om en gammel sang helt ved å skifte **instrumenter**, **groove**, **tempo** eller **akkorder**. Her er «Fader Jakob» i tre utgaver.", f: F.lydbord([{ navn: "Vuggesang", s: ENKEL(TEMA7[1], { i: "klokkespill", k: "harpe", bi: "cello", bpm: 72 }) }, { navn: "Rock", s: ENKEL(TEMA7[1], { i: "vrenggitar", k: "elgitar", bi: "elbass", tr: "rock", stil: "rock", bpm: 132 }) }, { navn: "Skummel", s: ENKEL(TEMA7[1], { moll: 1, i: "fagott", k: "orgel", bpm: 66 }) }]) },
    { t: "Skriv opp planen, så alle vet den. Et **formkart** viser delene, og under hver del skriver dere hvem som er med. Da ser dere med en gang om alt er likt hele veien.\n**Broen** er en ny del som gir avveksling, og avslutningen heter **outro**. I siste refreng kan noen synge en **overstemme**, som ligger høyere enn melodien.", f: F.tabell([["", "Intro", "Vers", "Refreng", "Bro"], ["**Sang**", "", "x", "x", "x"], ["**Bass**", "", "x", "x", ""], ["**Piano**", "x", "x", "x", "x"], ["**Trommer**", "", "", "x", ""]]) },
    { t: "**Prøv selv:** Velg en melodi du kan. Lag to utgaver: en med bare to lag og en med minst fire. Bruk stemmen, bordet, et instrument eller et musikkprogram. Ta opp begge, og spør noen hvilken del de husker best." }
  ],
  Q: `
1 # Hva betyr det å arrangere en sang? # Å bestemme hvem som spiller hva, og når # Å lære teksten utenat|Å selge billetter til konserten|Å skrive navnet på sangen med pen skrift # Melodien kan være den samme, men arrangementet gir den ny drakt.
1 # Hvilket lag er bunnen i et arrangement? # bassen # melodien|hi-haten|koret # Bassen spiller de dypeste tonene.
1 # Hvilket lag nynner vi som regel på etterpå? # melodien # bassen|basstromma|akkordene # Derfor bør melodien høres godt.
1 # Hva er en intro? # Begynnelsen før sangen starter # Den siste tonen|Det sterkeste refrenget|Navnet på dirigenten # Introen setter stemningen og gir tone og tempo.
1 # Verset har bare sang og gitar. Så kommer bass, trommer og kor. Hva skjer? # Musikken vokser # Musikken stopper|Musikken blir langsommere|Musikken bytter tekst # Flere lag gir større lyd.
2 # Hva er en motstemme? # En egen melodi som svarer hovedmelodien # En stemme som synger feil med vilje|Den laveste tonen i bassen|En som er uenig i arrangementet # Motstemmen fyller gjerne pausene i melodien.
2 # Hva er tekstur i musikk? # Hvor mange lag som klinger samtidig # Hvor glatt gitaren er å ta på|Hvor mange vers teksten har|Hvor fort vi spiller # Vi snakker om tynn og tykk tekstur.
2 # Hva er et fill? # En liten trommefigur som leder til en ny del # En pause der alle drikker vann|Et ekstra vers til slutt|En akkord med mange toner # Den varer ofte bare i et par slag.
2 # Hva er broen i en låt? # En ny del som gir avveksling, ofte før siste refreng # Den aller første takten i låta|En del der alle spiller det samme som i verset|Navnet på alle akkordene til sammen # Broen har gjerne andre akkorder eller en annen stemning.
2 # Hva gir mest kontrast mellom vers og refreng? # Rolig vers og fyldig refreng # Like mange instrumenter i begge|Samme tekst i begge|Samme styrke i begge # Forskjellen gjør at refrenget løfter seg.
2 # Hvilket instrument passer best til en veldig dyp basslinje? # tuba # piccolofløyte|triangel|blokkfløyte # Tubaen er det dypeste messinginstrumentet i orkesteret.
3 # Piano, gitar og synth spiller alle akkorder i samme leie, og det låter grøtete. Hva er lurest? # Spre dem i høyden, eller la noen hvile # La alle spille sterkere for å høres|Legge til en fiolin i samme leie|Øke tempoet til det går over # Når hvert lag har sin plass, hører vi alle.
3 # Melodien ligger lavt i verset. Hvilket kompinstrument bør du være forsiktig med akkurat der? # et som spiller sterkt i samme leie # et som spiller mye høyere|et som spiller svakt og langt|et som har pause # Lyder i samme leie dekker hverandre.
3 # Hvorfor kan én takt med stillhet være et sterkt virkemiddel? # Vi venter på det som kommer # Musikerne slipper å øve på den takten|Publikum tror at låta er ferdig og går|Tempoet blir automatisk høyere etterpå # Stillhet er også en del av arrangementet.
3 # Du har en sanger, en ukulele og en cajón (trommekasse). Hvordan kan refrenget bli større enn verset? # Ukulelen slår flere slag, og alle synger refrenget # Alle tre slutter å spille når refrenget kommer|Sangeren synger svakere enn i verset|Dere spiller refrenget uten rytme og akkorder # Du trenger ikke mange instrumenter for å lage kontrast.
3 # Hvorfor bør et arrangement for skolebandet ikke gå for høyt for trompetistene? # Høye toner er slitsomme og vanskelige for nybegynnere # Trompeten har bare tre toner som kan brukes i et band|Høye toner på trompet er alltid for svake til å høres|Publikum kan bare høre toner som er dypere enn sangen # Et godt arrangement passer til dem som skal spille det.
4 # Alle refrengene i låta er like. Hvordan kan det siste bli høydepunktet? # Legge til en overstemme og et lag til # Ta bort trommene og bassen|Spille det litt svakere enn de andre|Kutte det til to takter # Lytteren kjenner refrenget nå. Noe ekstra gjør det nytt likevel.
4 # Et vers høres tomt ut. Du vil fylle det uten å stjele oppmerksomhet fra sangen. Hva passer best? # Lange, svake toner på strykere # En rask trommesolo under hele verset|En ny sanger som synger en annen tekst|En vrengt gitar som spiller melodien sterkere # Lange toner gir varme uten å forstyrre teksten.
4 # Du vil gjøre en glad sang vemodig. Hvilke to grep er best sammen? # Lavere tempo og moll # Høyere tempo og flere trommer|Høyere tempo og dur|Flere trommer og messing # Tempo og tonekjønn påvirker stemningen sterkt.
4 # Hva er fordelen med å skrive et formkart? # Alle ser hvem som spiller når # Man slipper å høre på hverandre|Låta blir automatisk lengre|Ingen trenger å øve # Da ser dere også om alt er likt fra start til slutt.
4 # Et arrangement for strykekvartett har fire like viktige stemmer. Hva passer best å gjøre med melodien? # La den vandre mellom instrumentene # Gi den alltid til bratsjen|La alle fire spille den hele tiden|Ta den bort og spille bare akkorder # Når melodien vandrer, får vi nye farger, og alle får være viktige.
5 # Dere har sju minutter på konserten og tre korte låter. Overgangene virker rotete. Hva kan arrangeres? # Overgangene, så én låt glir over i den neste # Publikum, så de sitter etter høyde|Tekstene, så alle handler om det samme|Tempoet, så alle låtene blir helt like # Også det som skjer mellom låtene, er en del av helheten.
5 # En elev arrangerer en folkevise og bruker alle lydene i musikkprogrammet på en gang. Hva er det beste rådet? # Velg få lyder som støtter historien i visa # Legg til flere lyder til ingen hører visa|Fjern melodien, så lydene får bedre plass|Bruk alle, men øk tempoet til det dobbelte # Gode arrangører tar også bort ting.
5 # Hvorfor kan to arrangementer av samme sang gi helt ulik opplevelse, selv om teksten er den samme? # Klang, tempo og tetthet farger det vi hører # Lytteren har glemt teksten fra forrige gang|Noen ord betyr noe annet i en ny toneart|Teksten blir borte når det er flere instrumenter # Musikken forteller oss hvordan ordene skal forstås.
5 # Du vil at lytteren skal få en overraskelse midt i låta. Hva må du ha gjort først? # Bygd opp en forventning # Skrevet «overraskelse» i noten|Brukt alle instrumentene fra start|Spilt de første taktene så svakt som mulig # Vi blir bare overrasket når vi venter noe annet.`,
  P: `
1 # Samme melodi kan ha mange arrangementer # Hver melodi har bare ett riktig arrangement
1 # Ikke alle trenger å spille hele tiden # Alle må spille hele tiden for at det skal bli bra
2 # Tynn tekstur har få lag # Tynn tekstur betyr at melodien har høye toner
2 # Et fill kan varsle en ny del # Et fill er alltid den siste tonen i låta
3 # Lag i ulikt leie høres tydeligere # Alle lag bør ligge i samme leie for å høres tydelig
3 # Stillhet kan brukes med vilje # Stillhet i en låt er alltid en feil
4 # Et godt arrangement passer til dem som skal spille # Et godt arrangement må være så vanskelig som mulig
4 # Kontrast gjør at folk hører etter # Jo likere delene er, desto mer spennende blir låta
5 # Å ta bort et lag kan gjøre låta bedre # Hvert nytt lag gjør alltid låta bedre`,
  B: `
1 # arrangement # planen for hvem som spiller hva og når
1 # intro # delen før sangen begynner
1 # refreng # delen som kommer igjen med samme tekst
2 # motstemme # en egen melodi som svarer hovedmelodien
2 # tekstur # hvor mange lag som klinger samtidig
2 # fill # liten trommefigur som leder til neste del
2 # bro # ny del som gir avveksling mellom refrengene
3 # leie # hvor høyt eller dypt en stemme ligger
3 # kontrast # tydelig forskjell mellom to deler
3 # outro # avslutningen på en låt
4 # instrumentering # å velge hvilke instrumenter som får hver stemme`,
  K: `
2 # Sett delene i en vanlig rekkefølge i en poplåt. # intro|første vers|første refreng|bro|siste refreng|outro # Rekkefølgen kan varieres, men dette er vanlig.
3 # Du skal arrangere en sang for gruppa di. Sett arbeidet i en god rekkefølge. # Lær melodien og akkordene|Finn ut hvilke instrumenter dere har|Bestem hvem som er med i hver del|Prøv det ut og ta det opp|Endre det som ikke virker # Først materialet, så menneskene, så planen, så øret.
4 # Lag en gradvis oppbygging. Sett delene i rekkefølge fra tynnest til tykkest tekstur. # sang alene|sang og gitar|sang, gitar og bass|sang, gitar, bass og trommer|hele bandet med kor # Ett nytt lag om gangen.`,
  Y: `
1 # Den som bestemmer hvem som spiller hva, [arrangerer|dirigerer|strømmer] musikken. Bunnen legges av [bassen|fløyta|hi-haten]. # Melodien kommer oppå.
2 # Få lag gir [tynn|tykk|høy] tekstur, og mange lag gir [tykk|tynn|rask] tekstur. # Tenk på klær: ett lag eller mange.
3 # Når to instrumenter ligger i samme [leie|rom|vers], dekker de hverandre. Da kan du [flytte|skjule|doble] det ene opp eller ned. # Gi hvert lag sin plass.
4 # Et refreng virker større når verset er [roligere|lengre|eldre]. Forskjellen kalles [kontrast|kanon|bordun]. # Lytt etter det i favorittlåta di.`,
  S: [
    { n: [1, 4], sp: "Gjør det teksturen tykkere eller tynnere?", k: ["Tykkere", "Tynnere"], t: `0 # et kor kommer inn
0 # bassen begynner å spille
0 # en motstemme på fløyte
0 # trommene kommer med
0 # sangen får en understemme
1 # trommene slutter
1 # bare sangeren er igjen
1 # pianoet har pause i verset
1 # strykerne forsvinner
1 # gitaren spiller én streng i stedet for akkorder`, hint: "Blir det flere eller færre lag?" }
  ],
  V: { Q: 3, P: .7, B: .9, K: .7, Y: .7, S: .7 },
  X: [
    // Hva er lagt til?
    [3, 1, 4, (r, n) => { const mul = n < 3 ? ["bass", "tr", "akk"] : ["bass", "tr", "akk", "under", "mot", "bordun"], ny2 = r.av(mul), start = r.trekk(mul.filter(k => k !== ny2 && !(k === "bordun" && ny2 === "akk") && !(k === "akk" && ny2 === "bordun")), n < 3 ? r.hel(0, 1) : r.hel(1, 2)), A = ["mel", ...start], bort = n > 2 && r.sjanse(.35), f = Object.keys(LNAVN).filter(k => k !== ny2 && !start.includes(k)), les1 = l => "Melodi på klarinett" + (l.length > 1 ? " og " + l.slice(1).map(k => LNAVN[k][1]).join(", og ") : " alene"); return { type: "valg", sp: bort ? "Hør lyd 1 og så lyd 2. Hva er tatt bort i lyd 2?" : "Hør lyd 1 og så lyd 2. Hva er lagt til i lyd 2?", hor: bort ? [arr([...A, ny2]), arr(A)] : [arr(A), arr([...A, ny2])], hornavn: ["Lyd 1", "Lyd 2"], hortekst: `**Lyd 1:** ${pkt(les1(bort ? [...A, ny2] : A))}\n**Lyd 2:** ${pkt(les1(bort ? A : [...A, ny2]))}`, svar: stor1(LNAVN[ny2][0]), feil: r.trekk(bort ? Object.keys(LNAVN).filter(k => k !== ny2) : f, 3).map(k => stor1(LNAVN[k][0])), losning: `${bort ? "I lyd 2 mangler" : "Lyd 2 har"} ${LNAVN[ny2][0]}: ${LNAVN[ny2][1]}. ${bort ? "Da blir det mer luft." : "Da blir teksturen tykkere."}`, hint: "Hør først etter bunnen, så rytmen, så det som skjer rundt melodien." }; }],
    // Tynnest eller tykkest
    [1.6, 2, 4, (r, n) => { const l = r.bland(["bass", "akk", "mot", "tr", "under"]), A = [["mel"], ["mel", ...l.slice(0, 2)], ["mel", ...l.slice(0, 4)]], tykk = r.sjanse(.5), rek = tykk ? [A[2], A[0], A[1]] : [A[0], A[1], A[2]], tx = x => x.length < 2 ? "Bare melodien på klarinett" : `Melodi, og ${og(x.slice(1).map(k => LNAVN[k][0]))}`; return hvilken(r, tykk ? "Hvilket opptak har tykkest tekstur?" : "Hvilket opptak har tynnest tekstur?", rek.map(x => [arr(x), tx(x)]), { hint: "Tell lagene du hører.", losning: tykk ? "Der er det flest lag samtidig." : "Der er det færrest lag, og mye luft rundt melodien." }); }],
    // Regne på formen
    [1.6, 2, 5, (r, n) => { const f = r.av([["intro", "vers", "refreng", "vers", "refreng"], ["intro", "vers", "refreng", "vers", "refreng", "bro", "refreng"], ["vers", "vers", "refreng", "bro", "refreng"]]), V7 = r.av([8, 16]), L = { intro: V7 === 16 ? 8 : 4, vers: V7, refreng: 8, bro: V7 === 16 ? 8 : 4 }, t = f.map(x => L[x]), alle = t.reduce((a, b) => a + b, 0), fig = F.formkart(f, { takter: t }), b = r.av([80, 96, 120]), v = n < 3 ? 1 : n < 5 ? r.hel(1, 2) : 3; if (v === 1) return { type: "tall", sp: `Introen er ${L.intro} takter, hvert vers ${L.vers}, hvert refreng ${L.refreng}${f.includes("bro") ? ` og broen ${L.bro}` : ""}. Hvor mange takter er låta til sammen?`.replace(f.includes("intro") ? "" : `Introen er ${L.intro} takter, hvert vers`, f.includes("intro") ? "" : "Hvert vers er"), fig, svar: alle, enhet: "takter", losning: `${t.join(" + ")} = ${alle} takter.`, hint: "Skriv tallet under hver del, og legg sammen." }; if (v === 2) { const k = f.lastIndexOf("refreng"), foer = t.slice(0, k).reduce((a, x) => a + x, 0); return { type: "tall", sp: `Vers er ${L.vers} takter, refreng ${L.refreng}${f.includes("intro") ? `, intro ${L.intro}` : ""}${f.includes("bro") ? ` og bro ${L.bro}` : ""}. I hvilken takt begynner det siste refrenget?`, fig, svar: foer + 1, losning: `Før det siste refrenget er det ${t.slice(0, k).join(" + ")} = ${foer} takter. Da begynner det i takt ${foer + 1}.`, hint: "Hvor mange takter er spilt før? Neste takt er svaret." }; } const sek = alle * 4 * 60 / b; if (sek !== Math.round(sek)) return null; return { type: "tall", sp: `Låta har ${alle} takter i 4/4 og går i ${b} slag i minuttet. Hvor mange sekunder varer den?`, svar: sek, enhet: "sekunder", losning: `${alle} · 4 = ${alle * 4} slag. ${alle * 4} : ${b} = ${tall(alle * 4 / b)} minutter, og det er ${sek} sekunder.`, hint: "Finn antall slag først. Del så på slag i minuttet, og gjør om til sekunder." }; }],
    // Lag et fill
    [1.8, 3, 5, (r, n) => { const V = { 3: ["............x.x.", "..........x.x.x."], 4: ["............xxxx", "..........xxx.x."], 5: ["........x.xxx.xx", "......x..x.xxxxx"] }[n], s = r.av(V), hi = "x.x.x.x.........".slice(0, s.indexOf("x")).padEnd(16, "."), tell = i => `${Math.floor(i / 4) + 1}${["", "e", "+", "a"][i % 4]}`, pos = [...s].map((c, i) => c === "x" ? tell(i) : 0).filter(Boolean); return { type: "trommebrett", sp: `Programmer et fill i siste takt før refrenget. Skarptromma slår på ${og(pos)}.${RUTENE}`, svar: { hihat: hi, skarptromme: s, basstromme: "x..............." }, start: { hihat: hi, basstromme: "x..............." }, puls: 4, bpm: 96, losning: `Skarptromma slår på ${og(pos)}. Fillet bryter det jevne og peker mot det som kommer.`, hint: "Finn først ruten for selve slaget. Tell så bortover: 4, 4e, 4+, 4a." }; }],
    // Basslinje med grunntone og kvint
    [1.8, 2, 5, (r, n) => { const a = D(r.av(["C | F", "C | G", "Am | F", "G | C", "F | C", "Dm | G", "Em | Am"])), t = a.map(x => akkT(x)), lin = t.map(q => { const g = M.midi(q[0] + "3") <= 52 ? q[0] + "3" : q[0] + "2", k5 = [q[2] + "2", q[2] + "3"].filter(z => M.midi(z) > M.midi(g)).sort((x, y) => M.midi(x) - M.midi(y))[0]; return [g, k5]; }), m = n < 4 ? lin.flat() : lin.flatMap(([g, k]) => [g, k, g]); return { type: "klaviatur", sp: `Lag en enkel bass til ${a.map(AN).join(" og ")}: ${n < 4 ? "Spill først grunntonen og så kvinten" : "Spill grunntone, kvint og grunntone"} i hver akkord. ${n < 4 ? `${a.map((x, i) => `${AN(x)} har ${og(akkNavn(x))}`).join(". ")}.` : ""}`.trim(), svar: m, oktav: false, fra: "E2", til: "B3", i: "elbass", ...(n > 3 ? { navn: false } : {}), losning: `${a.map((x, i) => `${AN(x)}: grunntonen er ${M.norsk(t[i][0] + "3")}, og kvinten er ${M.norsk(t[i][2] + "3")}`).join(". ")}.`, hint: "Grunntonen er den første tonen i treklangen, og kvinten er den siste." }; }],
    [1.2, 4, 5, skriv(`
4 # Velg en sang du kan godt. Skriv hvordan du ville arrangert vers og refreng for tre personer i klassen. # Jeg har skrevet hvem som gjør hva|Vers og refreng er forskjellige|Det er mulig å få til på skolen # Jeg velger «Nattbussen». I verset synger én, og en annen spiller akkorder på ukulele, ett slag per akkord. Den tredje knipser på 2 og 4. I refrenget synger alle tre, ukulelen slår åttedeler, og knipsingen blir til tramp og klapp.
5 # Lag et arrangement av en gammel melodi som skal passe til en skummel film. Forklar minst tre valg. # Jeg har tre valg eller flere|Jeg har forklart hvorfor de gir en skummel stemning|Jeg har skrevet hva som skjer mot slutten # Jeg tar «Blinke, blinke» i moll og setter tempoet lavt. Melodien spilles av et klokkespill, for det høres ut som en ødelagt spilledåse. Under ligger én dyp tone som aldri slutter. Mot slutten forsvinner melodien midt i en linje, og det blir helt stille.`)]
  ],
  rask: `
Bunnen i låta # bass # melodi|hi-hat|kor
Før sangen begynner # intro # outro|bro|refreng
Avslutningen # outro # intro|vers|fill
Få lag # tynn tekstur # tykk tekstur|høyt tempo|lavt leie
Trommefigur til ny del # fill # bordun|motiv|coda
Svarer melodien # motstemme # basstromme|intro|metronom
Tydelig forskjell # kontrast # kanon|leie|komp
Høyt eller dypt # leie # form|tempo|takt
8 + 8 + 4 takter # 20 # 18|24|16
16 + 8 + 16 + 8 takter # 48 # 40|44|56`
});

// Tegn i et grafisk partitur: [tegning, det vi hører, lyden (to slag eller fire)]
const GRAF = {
  prikk: ["Prikker", "korte, spredte lyder", "C6:.25 r:.75 G5:.25 r:.75 E6:.25 r:.75 C6:.25 r:.75", x => [12, 34, 56, 76].map((d, i) => `<circle cx="${x + d}" cy="${[36, 58, 28, 48][i]}" r="5" fill="${FARGE.bla}"/>`).join("")],
  lang: ["Lang strek", "én lang, rolig tone", "C4:4", x => `<path d="M${x + 6} 46H${x + 82}" stroke="${FARGE.gronn}" stroke-width="7" stroke-linecap="round"/>`],
  opp: ["Strek som går opp", "toner som stiger", "C4:.5 D4:.5 E4:.5 G4:.5 A4:.5 C5:.5 D5:.5 E5:.5", x => `<path d="M${x + 8} 74L${x + 80} 18" stroke="${FARGE.oransje}" stroke-width="6" stroke-linecap="round"/>`],
  ned: ["Strek som går ned", "toner som synker", "E5:.5 D5:.5 C5:.5 A4:.5 G4:.5 E4:.5 D4:.5 C4:.5", x => `<path d="M${x + 8} 18L${x + 80} 74" stroke="${FARGE.oransje}" stroke-width="6" stroke-linecap="round"/>`],
  bolge: ["Bølge", "to toner som bølger fram og tilbake", "G4:.5 A4:.5 G4:.5 A4:.5 G4:.5 A4:.5 G4:.5 A4:.5", x => `<path d="M${x + 6} 46q9-22 19 0t19 0 19 0 19 0" fill="none" stroke="${FARGE.turkis}" stroke-width="6" stroke-linecap="round"/>`],
  blokk: ["Fylt firkant", "mange dype toner samtidig, sterkt", "C3+C#3+D3+D#3+E3:4", x => `<rect x="${x + 10}" y="18" width="68" height="56" rx="4" fill="${FARGE.lilla}"/>`]
};
const graf = (l, o = {}) => F.svg(12 + l.length * 94, 104, `<rect x="4" y="6" width="${4 + l.length * 94}" height="80" rx="8" fill="var(--kort)" stroke="currentColor" stroke-opacity=".6" stroke-width="1.5"/>` + l.map((k, i) => (i ? `<path d="M${8 + i * 94} 10v72" stroke="currentColor" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="4 4"/>` : "") + GRAF[k][3](10 + i * 94) + `<text x="${54 + i * 94}" y="101" font-size="14" text-anchor="middle" fill="currentColor">${i + 1}</text>`).join(""), { maks: 420, alt: "Grafisk partitur fra venstre: " + l.map(k => GRAF[k][0].toLowerCase()).join(", ") });
const grafLyd = l => ({ n: l.map(k => GRAF[k][2]).join(" | "), i: "vibrafon", bpm: 132 });
// Hva er gjort med lyden? Klippet er noter, så det kan spilles baklengs, saktere og med ekko
const KLIPP = [["E4:.5 G4:.5 A4 C5:2", "marimba"], ["C5:.5 B4:.5 G4 D4:2", "klarinett"], ["G4 E4:.5 G4:.5 C5:2", "vibrafon"], ["D4:.5 E4:.5 G4:.5 A4:.5 E4:2", "piano"]];
const snu = n => n.split(" ").reverse().join(" "), del2 = (n, f) => n.split(" ").map(x => { const [t, d] = x.split(":"); return `${t}:${(+(d || 1)) * f}`; }).join(" ");
const EFF = [
  ["Lyden spilles dobbelt så sakte, og blir dypere", (n, i) => ({ n: del2(flytt(n, -12), 2), i, bpm: 104 }), n => `Tonene varer dobbelt så lenge og ligger en oktav lavere: ${tn(flytt(n, -12))}`],
  ["Lyden spilles dobbelt så fort, og blir lysere", (n, i) => ({ n: del2(flytt(n, 12), .5), i, bpm: 104 }), n => `Tonene varer halvparten så lenge og ligger en oktav høyere: ${tn(flytt(n, 12))}`],
  ["Lyden spilles baklengs", (n, i) => ({ n: snu(n), i, bpm: 104 }), n => `Rekkefølgen er snudd: ${tn(snu(n))}`],
  ["Lyden har fått ekko", (n, i) => ({ spor: [{ n: n + " r:4", i }, { n: "r:.75 " + n + " r:3.25", i, s: .45 }, { n: "r:1.5 " + n + " r:2.5", i, s: .2 }], bpm: 104 }), n => `Tonene er de samme, men hver av dem kommer igjen svakere to ganger: ${tn(n)}`],
  ["Klippet er satt i loop", (n, i) => ({ n: [n, n, n].join(" | "), i, bpm: 104 }), n => `Det samme klippet kommer tre ganger etter hverandre: ${tn(n)}`]
];
const SCENE7 = [
  ["Noen lister seg nærmere i mørket", () => ({ spor: [{ n: "pp x r:1 x r:1 | p x r:1 x r:1 | mf x:.5 r:.5 x:.5 r:.5 x:.5 r:.5 x:.5 r:.5 | f x:.5 x:.5 x:.5 x:.5 r:2", i: "treblokklav" }, { n: "C2:4 | C2:4 | C2:4 | C2:2 r:2", i: "synthbass", s: .5 }], bpm: 84 }), "Bankelyder som blir sterkere og tettere, over én dyp tone. Så blir det brått stille"],
  ["Regnet tar til, og så blir det uvær", () => ({ spor: [{ n: "C6:.25 r:1.75 G5:.25 r:1.75 | E6:.25 r:.75 C6:.25 r:.75 G5:.25 r:.75 D6:.25 r:.75 | C6:.25 E6:.25 G5:.25 D6:.25 C6:.25 E6:.25 G5:.25 D6:.25 C6:.25 E6:.25 G5:.25 D6:.25 C6:.25 E6:.25 G5:.25 D6:.25 | r:4", i: "xylofon", s: .7 }, { n: "r:4 | r:4 | r:3 C2 | C2+C#2:2 C2+C#2:2", i: "pauker" }], bpm: 92 }), "Først noen få korte, lyse lyder, så flere og flere, og til slutt dype drønn"],
  ["Et stille hav om natten", () => ({ spor: [{ n: "p C4+G4:4 cresc | D4+A4:4 dim | C4+G4:4 cresc | D4+A4:4", i: "strykere" }, { n: "r:3 E6 | r:4 | r:2 C6:2 | r:4", i: "klokkespill", s: .4 }], bpm: 60 }), "Lange, svake klanger som vokser og synker, og noen få lyse toner"],
  ["Et romskip som gjør seg klart", () => ({ spor: [{ n: "C3:.25 G3:.25 C4:.25 G3:.25 C3:.25 G3:.25 C4:.25 G3:.25 D3:.25 A3:.25 D4:.25 A3:.25 D3:.25 A3:.25 D4:.25 A3:.25 | E3:.25 B3:.25 E4:.25 B3:.25 E3:.25 B3:.25 E4:.25 B3:.25 F#3:.25 C#4:.25 F#4:.25 C#4:.25 F#3:.25 C#4:.25 F#4:.25 C#4:.25", i: "firkant", s: .6 }, { n: "C2:4 | C2:4", i: "sagtann", s: .5 }], bpm: 112 }), "Jevne, elektroniske blip som stiger trinn for trinn, over en summende bunn"]
];
lag({
  id: "mu7-lyddesign", kap: "Skap egen musikk", navn: "Lyddesign: mal med lyd", ikon: "🔊",
  om: "Skritt i snø, et romskip, et uvær: Lydene i filmer og spill er laget av noen. Lær triksene, og lag ditt eget lydbilde.",
  forklar: () => [
    { t: "Lukk øynene og trykk på hver knapp. Hva ser du for deg?\nDu fikk ingen bilder, bare lyd. En **lyddesigner** lager slike lydbilder til film, spill, teater og museer.", f: F.lydbord(SCENE7.map((s, i) => ({ navn: `Lydbilde ${i + 1}`, s: s[1]() }))) },
    { t: "Lyden vi hører i en film, er sjelden den som var der da de filmet. Folk som kalles **foley-artister**, lager den etterpå. Skritt i snø kan være potetmel i en pose, og bein som knekker, kan være selleri.\nPoenget er ikke at lyden *er* ekte, men at den *høres* riktig ut." },
    { t: "Et lydbilde bygges i tre lag:\n**Atmosfære:** det som ligger der hele tiden, for eksempel vind eller trafikk.\n**Effekter:** det som skjer, for eksempel en dør.\n**Musikk:** det som forteller hva vi skal føle.", f: F.mikser({ bpm: 72, spor: [{ navn: "Atmosfære", n: "C3+G3:4 | C3+F#3:4 | C3+G3:4 | C3+F#3:4", i: "svev" }, { navn: "Effekter", n: "x r:1 x r:1 | x r:1 x r:1 | x r:3 | r:4", i: "treblokklav" }, { navn: "Musikk", n: "r:4 | Eb5 D5 C5:2 | r:4 | Eb5 D5 B4:2", i: "klokkespill" }], paa: ["Atmosfære"] }) },
    { t: "Med et opptak kan du gjøre mye rart. Hør samme klipp på fem måter. **Halv fart** gjør lyden dypere, **dobbel fart** gjør den lysere. **Baklengs**, **ekko** og **loop** forandrer den mer enn du tror.", f: F.lydbord([{ navn: "Original", s: { n: KLIPP[0][0], i: "marimba", bpm: 104 } }, ...EFF.map((e, i) => ({ navn: ["Halv fart", "Dobbel fart", "Baklengs", "Ekko", "Loop"][i], s: e[1](KLIPP[0][0], "marimba") }))]) },
    { t: "**Ekko** er lyd som kommer tilbake fra en vegg. Lyden går omtrent 340 meter i sekundet. Dra i avstanden og hør hvor lang tid det tar.\nI et stort rom blir det mange små ekko på en gang. Det kalles **romklang**, og musikkprogrammer kan lage den for deg.", f: F.sim("ekkotid", { avstand: 170 }) },
    { t: "Noter passer dårlig til vind og gnissing. Da kan du tegne et **grafisk partitur**. Du bestemmer selv hva tegnene betyr. Tiden går fra venstre mot høyre, og det som er høyt oppe, er ofte lyse lyder.\nFølg med på tegningen mens du hører.", f: graf(["prikk", "opp", "blokk", "lang"]) + F.lyd(grafLyd(["prikk", "opp", "blokk", "lang"]), { t: "Hør partituret" }) },
    { t: "**Stillhet** er også en lyd. Rett før noe skummelt skjer, tar filmskapere ofte bort nesten alt. Da spisser vi ørene, og neste lyd får hele oppmerksomheten.", f: F.lyder([SCENE7[0][1]()], { navn: ["Hør hvor stille det blir"] }) },
    { t: "**Prøv selv:** Velg et sted: en brygge, en skog om natta, en kantine, en fremmed planet. Finn fem lyder med ting du har rundt deg. Ta dem opp på mobilen, eller spill dem direkte. Tegn et grafisk partitur på 30 sekunder, og framfør det for noen som må gjette hvor de er." }
  ],
  Q: `
1 # Hva gjør en lyddesigner? # Lager lydene til for eksempel film og spill # Selger billetter til kinoen|Tegner plakaten til filmen|Stemmer pianoer i konserthus # Lyddesigneren velger, lager og blander lyder.
1 # Hva er et ekko? # Lyd som kommer tilbake fra noe hardt # Lyd som er spilt inn i et studio|Den aller første tonen i en sang|En lyd som er for lys til å høres # Lyden treffer en vegg eller et fjell og kastes tilbake.
1 # Hva skjer når du spiller av et lydklipp dobbelt så fort? # Det blir kortere og lysere # Det blir lengre og dypere|Det blir baklengs|Det blir helt stille # I noen programmer kan man velge å beholde tonehøyden, men vanligvis følger den med.
1 # Du skal lage lyden av regn. Hva passer best? # Ris som drysser på bakepapir # En dyp tone på tuba|Et hardt slag på en tromme|En lang tone på fiolin # Mange små, korte lyder minner om dråper.
1 # Hvilken lyd er en atmosfære? # vinden som suser hele tiden # en dør som smeller|et glass som knuser|et rop om hjelp # Atmosfæren ligger i bakgrunnen og forteller hvor vi er.
2 # Hva kalles folk som lager lydeffekter til film med ting i et studio? # foley-artister # dirigenter|spelemenn|bookere # De ser filmen og lager skritt, klær og dører i takt med bildet.
2 # Hva er romklang? # Mange små ekko som blandes sammen i et rom # Lyden av en stol som flyttes|Hvor mange som får plass i rommet|En ekstra tone i akkorden # En kirke har lang romklang. Et rom med mange tepper og puter har kort.
2 # Hvor er romklangen lengst? # i en stor kirke av stein # i et soverom med dyner|i en bil|ute på en eng # Harde, store flater kaster lyden tilbake mange ganger.
2 # Hva er et grafisk partitur? # En tegning som viser hvordan musikken skal låte # Et bilde av orkesteret|En liste over alle filmmusikkene|Noter som er skrevet med ekstra store bokstaver # Man bruker streker, prikker og former i stedet for vanlige noter.
2 # Hvilke tre lag bygger man ofte et lydbilde av? # atmosfære, effekter og musikk # vers, refreng og bro|dur, moll og blues|bass, bratsj og cello # Da hører vi hvor vi er, hva som skjer, og hva vi skal føle.
2 # Du spiller av et klipp i halv fart. Hva skjer med lyden? # Den blir dypere og varer lenger # Den blir lysere og varer kortere|Den blir sterkere og varer like lenge|Den spilles baklengs # Slik kan en katt bli til et monster.
3 # Hvorfor lager man skrittene i en film på nytt etterpå? # Mikrofonene under opptaket tar mest opp stemmene # Skuespillerne har ikke lov å gå under opptaket|Skritt er for lyse til å bli tatt opp på film|Publikum skal ikke forstå hvor de går # Når skrittene lages for seg, kan man bestemme akkurat hvor sterke de skal være.
3 # Du vil at en skog skal virke farlig. Hva er det beste grepet? # Ta bort fuglesangen og la en dyp tone ligge # Legge til mer fuglesang og en lys, rask melodi|Spille alle lydene så sterkt som mulig hele tiden|Bruke en marsj med trommer og trompeter # Når noe vi venter å høre, mangler, blir vi urolige.
3 # En skapning i et spill skal være enorm. Hvilken lyd passer best til skrittene? # dype, langsomme drønn # lyse, raske klikk|korte, svake pip|en jevn summing # Vi er vant til at store ting lager dype lyder og beveger seg langsomt.
3 # Hvorfor er lyd ekstra viktig i dataspill? # Lyden kan varsle om noe spilleren ikke ser # Skjermen er alltid svart i spill|Spill har ikke lov til å bruke tekst|Lyden gjør at spillet går raskere # For eksempel kan du høre at noe nærmer seg bakfra.
3 # Hva skjer hvis lyden av en smell kommer et halvt sekund etter bildet av en dør som lukkes? # Vi merker at noe er galt # Vi hører den ikke|Vi tror at døra er dypere|Ingenting, for ingen legger merke til det # Lyd og bilde må passe sammen i tid. Det heter at de er *synkrone*.
3 # Hvilken lyd ville du brukt for å vise at en person husker noe fra lenge siden? # samme musikk med mye romklang # en brå smell uten romklang|en rask trommesolo|ingen lyd resten av filmen # Romklang kan få noe til å virke fjernt, både i rom og tid.
4 # Du roper mot et fjell, og ekkoet kommer etter to sekunder. Lyden går 340 meter i sekundet. Hvor langt unna er fjellet? # 340 meter # 680 meter~Lyden går 680 meter i alt, men det er fram *og* tilbake.|170 meter|1360 meter # Lyden går 2 · 340 = 680 meter fram og tilbake. Halvparten er 340 meter.
4 # Hvorfor virker stillhet ofte sterkere enn en høy lyd i en skummel scene? # Vi venter på hva som skal komme # Høyttalerne trenger en pause|Vi blir trøtte av stillhet|Filmen blir kortere # Hjernen fyller stillheten med forventning.
4 # To grupper har laget lydbilde av samme bilde, og de er helt forskjellige. Hva viser det? # Lyd kan gi samme bilde ulik betydning # Den ene gruppa må ha misforstått oppgaven|Lydbilder har ingenting med bildet å gjøre|Bildet må ha vært av dårlig kvalitet # Prøv å se en filmscene uten lyd, og så med to forskjellige typer musikk.
4 # Du har laget et lydbilde av en havn, men folk tror det er en fabrikk. Hva bør du gjøre? # Legge til en tydelig havnelyd, for eksempel måker # Spille av hele lydbildet én gang til, bare sterkere|Fortelle dem at de hører feil|Ta bort alle lydene unntatt den svakeste # Én tydelig lyd som vi forbinder med stedet, gjør resten forståelig.
4 # Hva er forskjellen på en lyd som personene i filmen kan høre, og filmmusikk? # Filmmusikken er bare til oss som ser på # Filmmusikken er alltid svakere enn det de sier|Personene kan bare høre lyder i dur|Det er ingen forskjell # En radio på bordet hører både vi og personene. Musikken i bakgrunnen er bare for publikum.
5 # Et museum vil at besøkende skal kjenne hvordan det var i en gruve. Hva er den beste ideen? # Dryppende vann, fjerne slag og lang romklang # Glad musikk, så ingen blir redde|En stemme som leser alle årstallene fort|Bølger og måker i små høyttalere # Lydene forteller om rommet, arbeidet og avstanden uten et eneste ord.
5 # Du lager lyd til en scene der to personer slår opp. Læreren sier at musikken «sier det samme som bildet». Hva kan være mer interessant? # La lyden vise det personene ikke sier # Bruke enda tristere musikk, så ingen er i tvil|Bytte ut stemmene med trommer|Gjøre alt dobbelt så sterkt # En klokke som tikker, eller et fjernt barn som ler, kan si mer enn sørgmodige fioliner.
5 # Du vil bruke opptak av folk i kantina i lydbildet ditt og legge det på nett. Hva må du passe på? # At ingen kan kjennes igjen uten å ha sagt ja # At opptaket er kortere enn ti sekunder|At alle snakker om musikk|At kantina er tom når du legger det ut # Stemmer er personlige. Spør, eller lag lyden på nytt med venner som er med på det.`,
  P: `
1 # Lyder i film er ofte laget etterpå # Alle lyder i en film er tatt opp mens de filmet
1 # Et lydbilde kan vise et sted uten bilder # Et lydbilde må ha et bilde for å virke
2 # Halv fart gjør lyden dypere # Halv fart gjør lyden lysere
2 # En stor kirke har lang romklang # Et soverom med mange puter har lang romklang
3 # Stillhet kan være et virkemiddel # Stillhet betyr at noen har glemt å lage lyd
3 # Lyden i et spill kan varsle om fare # Lyden i et spill har ingen betydning
4 # Samme bilde kan virke ulikt med ulik lyd # Bildet betyr det samme uansett hvilken lyd det har
4 # I et grafisk partitur kan du lage dine egne tegn # I et grafisk partitur er det bare lov å bruke vanlige noter
5 # Lydeffekter trenger ikke være ekte for å virke ekte # Lydeffekter må være tatt opp på det ekte stedet`,
  B: `
1 # ekko # lyd som kommer tilbake fra en vegg eller et fjell
1 # lydeffekt # lyden av noe som skjer, for eksempel en dør
1 # lydbilde # lyder satt sammen så vi ser for oss et sted
2 # atmosfære # bakgrunnslyden som forteller hvor vi er
2 # foley # lydeffekter som lages med ting i et studio
2 # romklang # mange små ekko som blandes sammen
2 # grafisk partitur # en tegning som viser hvordan musikken skal låte
3 # synkron # når lyd og bilde kommer nøyaktig samtidig
3 # lag # en av flere lyder som ligger oppå hverandre
4 # kontrast # tydelig forskjell, for eksempel fra støy til stillhet`,
  K: `
2 # Du skal lage lyd til en filmscene. Sett arbeidet i en god rekkefølge. # Se scenen uten lyd|Skriv opp alle lydene du trenger|Lag og ta opp lydene|Legg lydene på riktig sted i filmen|Juster styrken på hver lyd # Planlegg først, lag etterpå, og bland til slutt.
3 # Sett disse stedene i rekkefølge fra kortest til lengst romklang. # soverom med dyner og tepper|klasserom|gymsal|stor steinkirke # Store rom med harde flater har lengst romklang.`,
  Y: `
1 # Når lyden treffer et fjell og kommer tilbake, hører vi [et ekko|en loop|en akkord]. # Jo lenger unna fjellet er, desto lenger tid tar det.
2 # Spiller du et klipp i dobbel fart, blir det [lysere|dypere] og [kortere|lengre]. # Med halv fart er det omvendt.
3 # Bakgrunnslyden i en scene heter [atmosfære|effekt|refreng]. En dør som smeller, er en [effekt|atmosfære|akkord]. # Musikken er det tredje laget.
4 # Lyden går omtrent [340|34|3400] meter i sekundet. Kommer ekkoet etter ett sekund, er veggen [170|340|680] meter unna. # Lyden skal både fram og tilbake.`,
  S: [
    { n: [1, 4], sp: "Hvilket lag i lydbildet hører lyden til?", k: ["Atmosfære", "Effekt", "Musikk"], t: `0 # vind i trærne
0 # trafikk langt borte
0 # folk som mumler i en kantine
0 # bølger mot land
1 # et glass som knuser
1 # skritt på grus
1 # en dør som knirker
1 # en telefon som ringer
2 # en trist melodi på cello
2 # en trommerytme som øker
2 # en lang mollakkord på strykere`, antall: 6, hint: "Ligger den der hele tiden, skjer den bare nå, eller er den der for å gi en følelse?" }
  ],
  V: { Q: 3, P: .7, B: .8, K: .6, Y: .7, S: .9 },
  X: [
    [2.6, 1, 4, (r, n) => { const [m, i] = r.av(KLIPP), l = n < 2 ? EFF.filter((_, k) => k !== 3) : EFF, e = r.av(l), st = { n: m, i, bpm: 104 }; return { type: "valg", sp: "Hør først originalen. Hva er gjort med den nye?", hor: [st, e[1](m, i)], hornavn: ["Original", "Ny"], hortekst: `**Original:** ${tn(m)}.\n**Ny:** ${pkt(e[2](m))}`, svar: e[0], feil: r.trekk(EFF.filter(q => q !== e), 3).map(q => q[0]), losning: `${pkt(e[0])} ${pkt(e[2](m))}`, hint: "Er tonene de samme? Er rekkefølgen den samme? Er tempoet det samme?" }; }],
    [2.6, 2, 5, (r, n) => { const k = n < 4 ? 3 : 4, l = r.trekk(Object.keys(GRAF), k), by = (a, i, j) => { const b = a.slice(); [b[i], b[j]] = [b[j], b[i]]; return b; }, f = [by(l, 0, 1), k > 3 ? by(l, 2, 3) : by(l, 1, 2)]; return { ...hvilken(r, "Hvilket opptak passer til det grafiske partituret?", [l, ...f].map(x => [grafLyd(x), x.map(q => GRAF[q][1]).join(", så ")]), { fig: graf(l), hint: "Følg tegningen fra venstre med fingeren mens du hører.", losning: `Rekkefølgen er ${l.map(q => GRAF[q][1]).join(", så ")}.` }) }; }],
    [1.6, 3, 5, (r, n) => { const l = r.trekk(Object.keys(GRAF), n < 5 ? 4 : 5); return { type: "rekke", sp: "Hør lydbildet, og sett tegnene i den rekkefølgen du hører dem.", hor: grafLyd(l), sakte: true, hortekst: `Først ${l.map(q => GRAF[q][1]).join(", så ")}.`, svar: l.map(q => GRAF[q][0]), losning: [{ t: `${l.map(q => `${GRAF[q][0]}: ${GRAF[q][1]}`).join(". ")}.`, f: graf(l) }], hint: "Tenk på hvordan du selv ville tegnet hver lyd." }; }],
    [2, 1, 4, (r, n) => { const l = r.trekk(SCENE7, 3); return hvilken(r, `Hvilket lydbilde passer best til dette?\n\n{lilla:«${l[0][0]}»}`, l.map(x => [x[1](), x[2]]), { hint: "Se scenen for deg. Hvilke lyder er lyse, dype, korte eller lange?", losning: `Der hører vi dette: ${pkt(l[0][2].replace(/^./, c => c.toLowerCase()))}` }); }],
    [1.4, 4, 5, (r, n) => { const t = r.av([1, 2, 3, 4, .5, 1.5]), m = 340 * t / 2; return r.sjanse(.5) ? { type: "tall", sp: `Du klapper én gang foran en fjellvegg. Ekkoet kommer etter ${tall(t)} ${t === 1 ? "sekund" : "sekunder"}. Lyden går 340 meter i sekundet. Hvor mange meter unna er fjellveggen?`, svar: m, enhet: "m", losning: [{ t: `Lyden går ${tall(t)} · 340 = ${340 * t} meter fram og tilbake. Halvparten er ${m} meter.`, f: m <= 340 && m % 10 === 0 ? F.sim("ekkotid", { avstand: m }) : "" }], hint: "Lyden skal både fram til veggen og tilbake til deg." } : { type: "tall", sp: `Fjellveggen er ${m} meter unna. Lyden går 340 meter i sekundet. Hvor mange sekunder går det før du hører ekkoet?`, svar: t, enhet: "s", losning: `Lyden går fram og tilbake: 2 · ${m} = ${2 * m} meter. ${2 * m} : 340 = ${tall(t)} ${t === 1 ? "sekund" : "sekunder"}.`, hint: "Hvor langt går lyden til sammen?" }; }],
    [1.6, 4, 5, skriv(`
4 # Lag en plan for et lydbilde på 30 sekunder fra et sted du kjenner. Skriv hvilke lyder du vil bruke, og hvordan du lager dem. # Jeg har minst fire lyder|Jeg har skrevet hvordan de lages|Jeg har skrevet hva som skjer først og sist # Stedet er en brygge om kvelden. Først hører vi bølger, som jeg lager ved å riste en boks med litt vann. Så knirker et tau: Jeg vrir et belte. En båt kommer nærmere, og det er en elektrisk tannbørste mot et bord. Til slutt slås motoren av, og bare bølgene er igjen.
5 # Tenk deg en scene der en person åpner et brev. Beskriv to helt forskjellige lydbilder til den, og forklar hva de gjør med historien. # Jeg har beskrevet to lydbilder|De gir ulik stemning|Jeg har forklart hva vi tror har skjedd # I det første er det fuglesang og en lys tone som vokser mens personen leser. Da tror vi at det er gode nyheter. I det andre forsvinner alle lydene, og vi hører bare papiret og pusten. Så kommer én dyp tone. Da skjønner vi at noe er galt, selv om bildet er det samme.`)]
  ],
  rask: `
Halv fart # dypere # lysere|baklengs|raskere
Dobbel fart # lysere # dypere|svakere|lengre
Lyd fra en fjellvegg # ekko # loop|foley|akkord
Skritt laget i studio # foley # ekko|atmosfære|kveding
Vind i bakgrunnen # atmosfære # effekt|refreng|melodi
En dør som smeller # effekt # atmosfære|melodi|loop
Mange små ekko # romklang # loop|foley|kanon
Tegning av musikk # grafisk partitur # besifring|formkart|tabulatur
Lyd og bilde samtidig # synkron # baklengs|akustisk|unison
Lyden på 2 sekunder # 680 m # 340 m|170 m|1000 m`
});

// En pianorull: toner som streker i et rutenett. l = [[tone, start, lengde], …] i slag, rader ovenfra
const rull = (l, rader, slag = 4, o = {}) => { const x0 = 52, rh = 24, W = 380, dx = (W - x0 - 6) / slag, H = rader.length * rh + 28, y = t => 4 + rader.indexOf(t) * rh; return F.svg(W, H, rader.map((t, i) => `<rect x="${x0}" y="${4 + i * rh}" width="${W - x0 - 6}" height="${rh}" fill="${t.includes("#") ? "var(--felt)" : "var(--kort)"}" stroke="var(--kant)" stroke-width="1"/>${o.navn === false ? "" : `<text x="${x0 - 8}" y="${21 + i * rh}" font-size="14" text-anchor="end" fill="currentColor">${M.norsk(t)}</text>`}`).join("") + Array.from({ length: slag + 1 }, (_, i) => `<path d="M${x0 + i * dx} 4V${4 + rader.length * rh}" stroke="var(--kant)" stroke-width="${i % 4 ? 1.4 : 2.6}"/>${i < slag ? `<text x="${x0 + i * dx + 6}" y="${H - 6}" font-size="14" fill="currentColor">${i % 4 + 1}</text>` : ""}`).join("") + l.map(([t, s, d]) => `<rect x="${(x0 + s * dx + 1.5).toFixed(1)}" y="${y(t) + 3}" width="${(d * dx - 3).toFixed(1)}" height="${rh - 6}" rx="4" fill="${FARGE.turkis}" stroke="currentColor" stroke-width="1.2"/>`).join(""), { maks: 420, alt: o.alt || "Pianorull med toner som streker i et rutenett. Tonehøyden leses loddrett og tiden vannrett" }); };
const KVANT = { x: "x:1 x:1 x:1 x:1", y: "x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x:.5" };
const SKJEV = { x: ["x:1.12 x:.8 x:1.18 x:.9", "x:.9 x:1.2 x:.82 x:1.08", "x:1.2 x:.95 x:.78 x:1.07"], y: ["x:.4 x:.65 x:.42 x:.56 x:.38 x:.66 x:.5 x:.43", "x:.62 x:.4 x:.52 x:.36 x:.64 x:.44 x:.6 x:.42"] };
const PROD = { mel: "A4 C5 E5 C5 | F4 A4 C5 A4 | G4 C5 E5 C5 | G4 B4 D5 B4", bass: "A2:2 A2:2 | F2:2 F2:2 | C3:2 C3:2 | G2:2 G2:2", tr: { hihat: "x.x.x.x.x.x.x.x.", klapp: "....x.......x...", basstromme: "x.....x.x......." } };
const miks = (o = {}) => ({ spor: [{ n: PROD.mel, i: "firkant", s: o.mel ?? .7 }, { n: PROD.bass, i: "synthbass", s: o.bass ?? .7 }].filter(x => x.s), ...(o.tr === 0 ? {} : { tr: PROD.tr, trs: o.tr ?? .6 }), bpm: o.bpm || 104 });
lag({
  id: "mu7-produsere", kap: "Skap egen musikk", navn: "Musikkprogrammet: bli produsent", ikon: "💻",
  om: "Spor, loops, MIDI og miks. Lær hva knappene gjør, så du kan lage og fullføre en egen låt.",
  forklar: () => [
    { t: "En **produsent** leder arbeidet med å lage en innspilling: finner lyder, velger opptak og bestemmer hvordan det skal låte til slutt. I dag kan man gjøre det på en telefon.\nVerktøyet heter ofte **DAW**, et musikkprogram der du tar opp, setter sammen og mikser.", f: F.bilde("popstudio", { maks: 380, navn: ["pc", "mikrofon", "keyboard", "skum"] }) },
    { t: "Tiden går fra venstre mot høyre. Hver linje er et **spor** med ett instrument. Fargede bokser er **klipp**, og et klipp som gjentas, er en **loop**.", f: F.bilde("daw", { maks: 400, navn: true }) },
    { t: "Et spor kan inneholde to ting:\n**Lyd** er et opptak, for eksempel stemmen din.\n**MIDI** er *beskjeder*: hvilken tone, når, hvor lenge og hvor sterkt. Fordi MIDI ikke er lyd, kan du bytte fra piano til trompet uten å spille på nytt. Tegningen heter en **pianorull**: Hver rad er en tone, og lengden på streken viser hvor lenge den varer. Her er de samme beskjedene med tre lyder.", f: rull([["E4", 0, 1], ["G4", 1, 1], ["A4", 2, .5], ["G4", 2.5, .5], ["E4", 3, 1]], ["A4", "G4", "F4", "E4"]) + F.lydbord([["Piano", "piano"], ["Trompet", "trompet"], ["Synth", "firkant"]].map(([navn, i]) => ({ navn, s: { n: "E4 G4 A4:.5 G4:.5 E4", i, bpm: 104 } }))) },
    { t: "**Kvantisering** flytter tonene til nærmeste linje i rutenettet, så rytmen blir jevn. Det er nyttig når du har bommet litt.\nMen pass på: Små forskyvninger kan være det som gjør at det svinger. Kvantiserer du alt, kan det bli stivt.", f: F.lyder([{ n: [SKJEV.y[0], SKJEV.y[1]].join(" "), i: "klapp", bpm: 104 }, { n: [KVANT.y, KVANT.y].join(" | "), i: "klapp", bpm: 104 }], { navn: ["Før", "Etter kvantisering"] }) },
    { t: "Når alle sporene er på plass, skal låta **mikses**. Da bestemmer du blant annet hvor sterkt hvert spor er. Skru av og på, og hør hva som skjer når noe mangler.", f: F.mikser({ bpm: 104, spor: [{ navn: "Melodi", n: PROD.mel, i: "firkant" }, { navn: "Bass", n: PROD.bass, i: "synthbass" }, { navn: "Trommer", tr: PROD.tr }], paa: ["Melodi", "Bass", "Trommer"] }) },
    { t: "Fire verktøy du møter i alle musikkprogrammer:\n**EQ** gir mer eller mindre bass, mellomtone og diskant.\n**Kompressor** gjør forskjellen mellom svakt og sterkt mindre.\n**Romklang** får det til å høres ut som et rom.\n**Volum:** Blir noe for sterkt, kuttes toppene, og det skurrer. Det heter **klipping**." },
    { t: "Slik går lyden fra stemmen til øret: Mikrofonen gjør lyd om til strøm. **Lydkortet** måler strømmen mange tusen ganger i sekundet og skriver ned tallene. Når du spiller av, går det motsatt vei.", f: F.bilde("lydkort", { maks: 390, navn: true }) },
    { t: "**Prøv selv:** Åpne Chrome Music Lab, GarageBand eller programmet skolen bruker. Lag åtte takter:\n1. En trommeloop\n2. En bass med to eller fire toner\n3. En liten melodi\n4. Noe som forandrer seg i takt 5\nMiks så melodien høres tydelig. **Eksporter**, gi låta et navn, og spill den for noen." }
  ],
  Q: `
1 # Hva er et spor i et musikkprogram? # En egen linje for hvert instrument # Et merke etter skoene på scenen|Hele låta på én gang|En feil i programmet # Du kan ha ett spor til trommer, ett til bass og ett til sang.
1 # Hva er en loop i et musikkprogram? # Et klipp som gjentas # Et klipp som er slettet|En ledning til mikrofonen|En låt som er ferdig # Mange lager trommer og bass av loops.
1 # Hva gjør en musikkprodusent? # Leder arbeidet med å lage innspillingen # Kjører artistene til konserten|Sitter foran og klapper i takt|Bygger høyttalere på en fabrikk # Hen velger lyder og opptak og bestemmer hvordan låta skal låte.
1 # Hva betyr det å mikse en låt? # Å tilpasse sporene, så alt høres godt sammen # Å bytte rekkefølge på ordene i teksten|Å blande to språk i refrenget|Å spille alle låtene samtidig # For eksempel skrur man ned gitaren, så sangen kommer fram.
1 # Hvilket program er et musikkprogram? # GarageBand # en kalkulator|et værvarsel|et regneark # Chrome Music Lab, BandLab og Soundtrap er andre eksempler.
1 # Hva må du gjøre for å dele låta som én lydfil? # eksportere den # slette alle sporene|skru ned skjermen|stemme pianoet # Da slår programmet alle sporene sammen til én fil.
2 # Hva er MIDI? # Beskjeder om hvilke toner som skal spilles # Et opptak av alle instrumentene samtidig|En slags mikrofon|Navnet på et orkester # MIDI sier hvilken tone, når, hvor lenge og hvor sterkt.
2 # Hva gjør kvantisering? # Flytter tonene til nærmeste linje i rutenettet # Flytter alle tonene opp til en lysere toneart|Deler låta i to like deler|Tar bort de gale tonene # Da blir rytmen jevn, men noen ganger for jevn.
2 # Hva gjør et lydkort? # Gjør lyd om til tall og tall om til lyd # Skriver ut noter på papir|Lagrer låta, så den ikke blir borte når strømmen går|Lader mikrofonen med lyd # Telefoner og datamaskiner har et innebygd lydkort.
2 # Hva bruker vi EQ til? # Å justere bass, mellomtone og diskant # Å gjøre låta kortere|Å flytte sangen til riktig sted i låta|Å bytte toneart # EQ kan for eksempel ta bort dyp rumling fra et sangopptak.
2 # Hva er klipping? # Lyden er for sterk, og toppene kuttes # Låta er for kort|Rytmen er rettet inn etter rutenettet|Melodien går for høyt # Da skurrer det. Skru ned mens du tar opp.
2 # Hva viser en pianorull? # Tonene som streker i et rutenett # Hvor hardt mikrofonen er skrudd opp|Hvor mye pianoet veier|Teksten til sangen # Høyden viser tonen, og lengden viser hvor lenge den varer.
2 # Hvorfor bruker sangere hodetelefoner i studio? # Så musikken ikke kommer med på sangopptaket # Så de slipper å høre sin egen stemme mens de synger|Så mikrofonen blir varm|Så ingen ser at de synger # Da får man et rent sangspor og kan mikse det for seg.
3 # Du har spilt inn en melodi som MIDI med piano, men vil heller ha fløyte. Hva gjør du? # Bytter lyd på sporet # Spiller inn alt på nytt|Skrur opp diskanten til det ligner|Kjøper en ny datamaskin # MIDI er bare beskjeder. Lyden velger du etterpå.
3 # Sangen drukner i gitaren. Hva er best å prøve først? # Skru ned gitaren litt # Skru opp absolutt alt|Legge til en gitar til|Kvantisere sangen # Det er ofte lurere å skru ned det som er i veien, enn å skru opp alt annet.
3 # Trommene høres stive og kjedelige ut etter kvantisering. Hva kan hjelpe? # Kvantisere mindre, og la noen slag være svakere # Skru tempoet ned til halvparten|Kvantisere én gang til|Fjerne alle trommene unntatt hi-haten og klappingen # Små forskjeller i tid og styrke gir liv.
3 # Opptaket skurrer på de sterkeste ordene. Hva er mest sannsynlig? # Det ble tatt opp for sterkt # Det ble tatt opp i feil toneart|Mikrofonen sto for langt unna|Sangeren sang i for lavt tempo # Klipping kan ikke alltid repareres. Senk nivået og ta opp på nytt.
3 # Hva gjør en kompressor med et sangopptak der noen ord er svake og andre sterke? # Gjør forskjellen mindre # Gjør forskjellen større|Fjerner de svake ordene|Gjør sangen kortere # Da er det lettere å høre alle ordene over musikken.
3 # Hvorfor lagrer man gjerne låta med nytt navn hver dag, som «låt 1» og «låt 2»? # For å kunne gå tilbake til en tidligere utgave # For at låta skal bli lengre|For at programmet skal gå raskere når låta blir stor|For at andre ikke skal få høre den # Noen ganger var gårsdagens utgave best.
3 # Hvor bør du ta opp sang hvis du vil ha minst mulig romklang? # i et rom med tepper, sofa og gardiner # i en tom gymsal|på et bad med fliser|i et trapperom med vegger av betong # Myke ting demper lyden. Romklang kan du legge på etterpå.
4 # En WAV-fil er omtrent 10 MB per minutt. Hvor stor blir en låt på tre minutter? # omtrent 30 MB # omtrent 3 MB|omtrent 13 MB|omtrent 300 MB # 3 · 10 = 30. En MP3-fil blir mye mindre, fordi noe av lyden er tatt bort.
4 # Hvorfor er en MP3-fil mindre enn en WAV-fil? # Den kutter lyd vi knapt merker # Den spiller låta fortere|Den har bare plass til trommer og bass|Den er alltid et kortere opptak # Derfor bruker man ofte WAV når man arbeider med låta, og MP3 når man deler den.
4 # Tre elever lager en låt sammen på nett. Hva er den beste måten å dele arbeidet på? # Avtale tempo og toneart, og lage hvert sitt spor # La hver elev lage en hel låt i sitt eget tempo|La alle tre spille inn det samme trommesporet|Vente med å avtale noe til alt er ferdig # Når tempo og toneart er likt, passer sporene sammen.
4 # Låta høres flott ut i hodetelefoner, men bassen er borte på mobilen. Hvorfor? # Små høyttalere klarer nesten ikke dype toner # Mobilen har byttet toneart på låta|Bassen blir sint av å ligge i lomma|Hodetelefoner legger til ekstra bassinstrumenter # Produsenter hører på flere høyttalere før de er ferdige.
4 # Du bruker en loop som fulgte med programmet. Hva er lurt å sjekke før du legger ut låta? # Hva reglene for bruk av loopen sier # Om loopen er lengre enn fire takter|Om loopen er spilt på en dyr tromme|Om andre synes loopen er fin # De fleste programmer lar deg bruke loopene i egne låter, men vilkårene varierer.
5 # «Nå er alt perfekt kvantisert og renset. Hvorfor kjenner jeg ingenting?» Hva er det beste svaret? # Små ujevnheter kan være det som gir liv # Du har glemt å gjøre alt enda litt jevnere|Musikk laget på maskin kan ikke gi følelser|Låta må være dobbelt så lang for å virke # Mange produsenter lar feil være igjen fordi de gir personlighet.
5 # Du er produsent for en sanger som er nervøs. Hva hjelper mest for å få et godt opptak? # Trygghet, pauser og flere forsøk # Å si at det må sitte på første forsøk|Å ta opp uten å si fra, så hen ikke vet det|Å rette på hvert eneste ord mens hen synger # Å skape en god stemning er en viktig del av jobben. Ta aldri opp noen i hemmelighet.
5 # En låt har 40 spor og virker rotete. Hva ville en god produsent trolig gjort? # Fjernet spor til bare det viktige er igjen # Lagt til ti spor til, så rotet blir borte|Skrudd alle sporene like høyt|Kvantisert alle sporene to ganger # Å velge bort er en av de viktigste ferdighetene til en produsent.
5 # Hvorfor lager mange en rask skisse før de lager låta ferdig? # De finner ut om ideen virker før de bruker mye tid # Skissen må sendes inn for å få lov til å fortsette|Programmet krever en skisse på ti sekunder|Det er bare skissen som blir hørt av publikum # Det er lettere å forandre en skisse enn en ferdig låt.`,
  P: `
1 # Hvert instrument kan få sitt eget spor # Alle instrumentene må ligge på det samme sporet
1 # En loop er et klipp som gjentas # En loop kan bare spilles én gang
2 # MIDI er beskjeder, ikke lyd # MIDI er et opptak av et ekte orkester
2 # Klipping skjer når lyden er for sterk # Klipping skjer når lyden er for svak
3 # For mye kvantisering kan ta bort svingen # Kvantisering gjør alltid musikken bedre
3 # Myke møbler demper romklang # Tomme rom av betong har nesten ingen romklang
4 # Det er lurt å høre miksen på flere høyttalere # Låter en miks bra i ett par hodetelefoner, låter den likt overalt
4 # WAV-filer er større enn MP3-filer # MP3-filer er større enn WAV-filer
5 # Å fjerne et spor kan gjøre låta bedre # En låt med mange spor er alltid bedre enn en låt med få`,
  B: `
1 # spor # egen linje for hvert instrument
1 # loop # et klipp som gjentas
1 # miks # sporene tilpasset hverandre i styrke og klang
2 # MIDI # beskjeder om tone, tid og styrke
2 # DAW # program der man tar opp, setter sammen og mikser
2 # kvantisering # tonene flyttes til nærmeste linje i rutenettet
2 # EQ # justerer bass, mellomtone og diskant
2 # lydkort # gjør lyd om til tall og tilbake til lyd
3 # kompressor # gjør forskjellen mellom svakt og sterkt mindre
3 # klipping # skurring fordi lyden er for sterk
3 # eksport # å lagre hele låta som én lydfil
3 # pianorull # rutenett der tonene vises som streker`,
  K: `
2 # Sett arbeidet med en låt i en vanlig rekkefølge. # Få en idé og lage en skisse|Spille inn sporene|Mikse sporene|Eksportere låta|Dele låta # Mange hopper fram og tilbake, men dette er hovedlinjen.
3 # Lyden din skal inn i datamaskinen og ut igjen. Sett veien i rekkefølge. # stemmen lager svingninger i lufta|mikrofonen gjør dem om til strøm|lydkortet gjør strømmen om til tall|programmet lagrer tallene|høyttaleren gjør strømmen om til lyd igjen # Ut igjen gjør lydkortet tallene om til strøm for høyttaleren.
4 # Sett disse ideene for åtte takter i rekkefølge, så låta vokser. # Takt 1–2: bare trommer|Takt 3–4: trommer og bass|Takt 5–6: trommer, bass og akkorder|Takt 7–8: alt, og melodien på toppen # Ett nytt lag hver gang.`,
  Y: `
1 # Hvert instrument har sitt eget [spor|vers|rom]. Et klipp som gjentas, kalles en [loop|bro|fuge]. # Slik er de fleste musikkprogrammer bygd opp.
2 # [MIDI|WAV|EQ] er beskjeder om toner. Derfor kan du bytte [instrument|sanger|datamaskin] etterpå uten å spille på nytt. # Prøv å bytte lyd på et MIDI-spor.
3 # Er rytmen litt ujevn, kan du [kvantisere|eksportere|klippe] den. Er sangen for svak på noen ord, kan du bruke en [kompressor|metronom|loop]. # Begge deler kan overdrives.
4 # En [WAV|MP3]-fil tar størst plass. En [MP3|WAV]-fil har fjernet lyd vi knapt hører. # Lag i WAV, og del i MP3.`,
  S: [
    { n: [2, 4], sp: "Er det et opptak av lyd, eller er det MIDI-beskjeder?", k: ["Lyd", "MIDI"], t: `0 # sang i en mikrofon
0 # regn tatt opp med mobilen
0 # en fele spilt inn i studio
0 # klapping tatt opp i gymsalen
1 # toner tegnet i en pianorull
1 # «spill C, middels sterkt, i ett slag»
1 # trommer du har satt inn i ruter
1 # noter spilt inn fra et MIDI-keyboard`, hint: "Er det svingninger i lufta som er målt, eller bare en oppskrift på hva som skal spilles?" },
    { n: [3, 5], sp: "Hvilket verktøy løser problemet?", k: ["EQ", "Kompressor", "Kvantisering"], t: `0 # for mye rumling i bassen
0 # sangen mangler diskant
0 # gitaren er skarp i de lyse tonene
1 # noen ord er svake, og andre er veldig sterke
1 # bassen hopper opp og ned i styrke
2 # pianoet kommer litt for tidlig på noen slag
2 # trommene ligger ujevnt i rutenettet`, antall: 5, hint: "Handler det om klang, styrke eller tid?" }
  ],
  I: [
    { b: "daw", n: [1, 3], hvor: "Hvor er", d: `
1 # knapper # avspillingsknappene # der starter og stopper du låta
1 # spor # sporene # hver linje er ett instrument
2 # klipp # lydklippet # viser et opptak som en bølge
2 # midi # MIDI-klippet # viser tonene som små streker
2 # hode # avspillingshodet # viser hvor i låta vi er
2 # mikser # mikseren # der bestemmer du styrken på hvert spor` },
    { b: "lydkort", n: [2, 4], hvor: "Hvor er", d: `
2 # mikrofon # mikrofonen # gjør lyd om til strøm
2 # lydkort # lydkortet # gjør strømmen om til tall
2 # hoyttaler # høyttaleren # gjør strøm om til lyd` }
  ],
  V: { Q: 3, P: .7, B: 1, K: .6, Y: .7, S: 1, I: 1.2 },
  X: [
    [2, 1, 4, (r, n) => { const k = r.av(["x", "y"]), i = r.av(["klapp", "kantslag", "kubjelle", "treblokkhoy"]), b = r.av([92, 100, 108]), s = r.trekk(SKJEV[k], 2), jevn = [KVANT[k], KVANT[k]].join(" | "), f = [s[0] + " " + s[1], s[1] + " " + s[0]]; return hvilken(r, n < 3 ? "I hvilket opptak er rytmen helt jevn?" : "I hvilket opptak er rytmen kvantisert?", [[{ n: jevn, i, bpm: b }, `${k === "x" ? "Åtte" : "Seksten"} slag med nøyaktig like stor avstand`], [{ n: f[0], i, bpm: b }, "Noen slag kommer for tidlig, og andre kommer for sent"], [{ n: f[1], i, bpm: b }, "Avstanden mellom slagene er noen ganger kort og noen ganger lang"]], { hint: "Tell jevnt i hodet. Hvilket opptak passer?", losning: "Der er det like langt mellom alle slagene, slik det blir når tonene flyttes til linjene i rutenettet." }); }],
    [2.4, 2, 5, (r, n) => { const rd = n < 4 ? ["C5", "A4", "G4", "E4", "D4", "C4"] : ["C5", "B4", "A4", "G4", "F4", "E4", "D4", "C4"], L = n < 3 ? [1, 1, 1, 1] : r.av([[1, .5, .5, 1, 1], [.5, .5, 1, 1, 1], [1, 1, .5, .5, 1], [.5, .5, .5, .5, 1, 1]]), t = []; for (let i = 0; i < L.length; i++) { const f = i ? rd.indexOf(t[i - 1]) : 0, k = i ? [f - 2, f - 1, f + 1, f + 2].filter(q => q >= 0 && q < rd.length) : [1, 2, 3, 4]; t.push(rd[r.av(k)]); } let s = 0; const l = t.map((x, i) => { const q = [x, s, L[i]]; s += L[i]; return q; }); return { type: "klaviatur", sp: "Les pianorullen fra venstre mot høyre, og spill tonene.", fig: rull(l, rd, 4, { alt: "Pianorull med " + t.length + " toner. Radene er " + rd.map(N).join(", ") + " ovenfra. Tonene ligger i rad " + t.map(x => rd.indexOf(x) + 1).join(", ") }), svar: t.slice(1), fra: "C4", til: "C5", start: [t[0]], i: "firkant", ...(n > 3 ? { navn: false } : {}), losning: [{ t: `Tonene er ${t.map(N).join(", ")}.`, f: F.lyd({ n: t.map((x, i) => `${x}:${L[i]}`).join(" "), i: "firkant", bpm: 100 }, { t: "Hør rullen" }) }], hint: "Hver rad er én tone. Se på bokstaven til venstre for streken." }; }],
    [2, 1, 4, (r, n) => { const F0 = { alle: [{}, "Melodi, bass og trommer høres like tydelig"], utenbass: [{ bass: 0 }, "Melodi og trommer høres, men bassen er borte"], utentr: [{ tr: 0 }, "Melodi og bass høres, men trommene er borte"], svakmel: [{ mel: .12, bass: .9, tr: .85 }, "Bass og trommer er sterke, og melodien er nesten umulig å høre"] }, k = r.av(n < 2 ? ["utenbass", "utentr"] : Object.keys(F0)), sp = { alle: "I hvilken miks høres alle sporene godt?", utenbass: "I hvilken miks er bassporet slått av?", utentr: "I hvilken miks er trommesporet slått av?", svakmel: "I hvilken miks drukner melodien?" }[k]; return hvilken(r, sp, [k, ...r.trekk(Object.keys(F0).filter(q => q !== k), 2)].map(q => [miks(F0[q][0]), F0[q][1]]), { hint: "Hør etter ett spor om gangen: først bunnen, så rytmen, så melodien.", losning: `${pkt(F0[k][1])}` }); }],
    [2.2, 1, 5, (r, n) => { const P = [[{ skarptromme: "....x.......x...", basstromme: "x.......x......." }, "Basstromme på 1 og 3, og skarptromme på 2 og 4", 100], [{ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.........x....." }, "Hi-hat på alle åttedeler, skarptromme på 2 og 4, og basstromme på 1 og på «og» etter 3", 96], [{ hihat: "x.x.x.x.x.x.x.x.", klapp: "....x.......x...", basstromme: "x.....x.x......." }, "Hi-hat på alle åttedeler, klapp på 2 og 4, og basstromme på 1, på «og» etter 2 og på 3", 104], [{ hihat: "x.xxx.xxx.xxx.xx", skarptromme: "....x.......x...", basstromme: "x..x......x....." }, "Hi-hat på hvert slag, på «og» og på «a». Skarptromme på 2 og 4, og basstromme på 1, på «a» etter 1 og på «og» etter 3", 88], [{ kabasa: "x.x.x.x.x.x.x.x.", kantslag: "x..x..x...x.x...", basstromme: "x.......x......." }, "Kabasa (et rasleinstrument) på alle åttedeler og basstromme på 1 og 3. Kantslaget kommer på 1, på «a» etter 1, på «og» etter 2, på «og» etter 3 og på 4", 100]], x = P[n < 2 ? 0 : r.av([n - 2, n - 1])], kn = Object.keys(x[0]); return { type: "trommebrett", sp: `Lag en trommeloop på én takt. ${pkt(x[1])}`, svar: x[0], ...(n < 4 && kn.length > 2 ? { start: { [kn[0]]: x[0][kn[0]] } } : {}), puls: 4, bpm: x[2], losning: `${pkt(x[1])} Sett den i loop, og du har grunnmuren til en låt.`, hint: "Første rute i hver firer er slaget. Den tredje er «og», og den fjerde er «a»." }; }],
    [1.4, 3, 5, (r, n) => { const v = r.hel(1, 3); if (v === 1) { const m = r.av([2, 3, 4, 5]), w = r.sjanse(.5); return { type: "tall", sp: `En ${w ? "WAV" : "MP3"}-fil bruker omtrent ${w ? 10 : 2} MB per minutt. Omtrent hvor mange MB er en låt på ${m} minutter?`, svar: m * (w ? 10 : 2), enhet: "MB", losning: `${m} · ${w ? 10 : 2} = ${m * (w ? 10 : 2)} MB.`, hint: "Gang minuttene med størrelsen per minutt." }; } if (v === 2) { const l = r.av([1, 2, 4]), g = r.av([4, 6, 8, 12]); return { type: "tall", sp: `En trommeloop er ${l === 1 ? "én takt" : l + " takter"} lang. Trommene skal være med i ${l * g} takter. Hvor mange ganger må loopen spilles?`, svar: g, enhet: "ganger", losning: `${l * g} : ${l} = ${g} ganger.`, hint: "Hvor mange ganger går lengden av loopen opp i antall takter?" }; } const b = r.av([80, 96, 120]), t = { 80: [8, 16, 24], 96: [8, 16, 24], 120: [8, 16, 32] }[b], tk = r.av(t), s = tk * 240 / b; return { type: "tall", sp: `Du har laget ${tk} takter i 4/4, og tempoet er ${b} slag i minuttet. Hvor mange sekunder varer musikken?`, svar: s, enhet: "sekunder", losning: `${tk} · 4 = ${tk * 4} slag. ${tk * 4} · 60 : ${b} = ${s} sekunder.`, hint: "Finn antall slag. Hvor lenge varer ett slag?" }; }],
    [1.2, 4, 5, skriv(`
4 # Lag en plan for en låt på 16 takter i et musikkprogram. Skriv hvilke spor du vil ha, og hva som skjer underveis. # Jeg har minst tre spor|Jeg har skrevet når noe forandrer seg|Jeg har tenkt på hva som skal høres best # Jeg har fire spor: trommer, bass, akkorder på piano og en melodi på synth. Takt 1–4 er bare trommer og bass. I takt 5 kommer pianoet. I takt 9 begynner melodien, og da skrur jeg ned pianoet litt. De to siste taktene er uten trommer.
5 # Du har laget en låt, og en venn sier: «Den er fin, men litt kjedelig.» Skriv hva du ville undersøkt, og hva du ville prøvd. # Jeg har skrevet hva jeg vil undersøke|Jeg har minst to ting jeg vil prøve|Jeg har skrevet hvordan jeg vet om det ble bedre # Jeg ville spurt hvor i låta vennen begynte å kjede seg. Så ville jeg hørt om de samme lydene er med hele tiden. Jeg ville prøvd å ta bort bassen i fire takter og å gi melodien en ny slutt. Til slutt ville jeg spilt begge utgavene for noen som ikke visste hvilken som var ny.`)]
  ],
  rask: `
Klipp som gjentas # loop # spor|miks|EQ
Linje for ett instrument # spor # loop|klipping|vers
Beskjeder om toner # MIDI # WAV|MP3|EQ
Flytter til rutenettet # kvantisering # klipping|eksport|romklang
Bass og diskant # EQ # MIDI|loop|DAW
For sterkt opptak # klipping # kvantisering|loop|ekko
Lagre som én fil # eksport # sampling|miks|opptak
Lyd blir tall # lydkort # høyttaler|metronom|capo
Størst fil # WAV # MP3|MIDI|notat
3 minutter à 10 MB # 30 MB # 13 MB|3 MB|300 MB`
});

// Setninger på to takter, som kan settes sammen til ulike former
const SETN7 = { A: ["E4 G4 G4:.5 A4:.5 G4 | F4 D4 C4:2", "C4 E4 G4 C5 | A4 G4 E4:2", "G4 E4 F4 D4 | E4:.5 F4:.5 G4 C4:2"], B: ["A4 C5 A4 F4 | G4:2 E4:2", "D4:.5 E4:.5 F4 A4:2 | G4:.5 F4:.5 D4 G4:2", "F4:1.5 G4:.5 A4 F4 | D4:3 r"], C: ["C5:.5 B4:.5 A4 G4:2 | E4:.5 D4:.5 E4 C4:2", "G4:.5 G4:.5 C5 B4:.5 A4:.5 G4 | D4 E4 C4:2"] };
const LJUD = ["pp", "p", "mf", "f", "ff"], LORD = ["veldig svakt", "svakt", "middels", "sterkt", "veldig sterkt"];
const dyn7 = (v, i = "strykere") => ({ n: v.map((q, k) => `${LJUD[q - 1]} ${["C4 E4 G4 E4", "D4 F4 A4 F4", "E4 G4 C5 G4", "C4 E4 G4 E4", "D4 F4 A4 F4"][k]}`).join(" | "), i, bpm: 112 });
const dynT = v => v.map((q, k) => `takt ${k + 1} ${LORD[q - 1]}`).join(", ");
// Én melodi, og ulike ting som er forandret
const GRUNN7 = "C4 E4 G4 E4 | A4 G4 E4:2 | F4 E4 D4 E4 | C4:4", GR = { n: GRUNN7, i: "piano", bpm: 104 };
const stakk = n => n.split(" ").map(x => { if (x === "|") return x; const [t, d = 1] = x.split(":"); return `${t}:.25 r:${+d - .25}`; }).join(" ");
const ENDR7 = [
  ["Tempoet", { bpm: 168 }, "Alt går mye raskere", 1], ["Tempoet", { bpm: 66 }, "Alt går mye roligere", 1],
  ["Tonekjønnet", { n: GRUNN7.replace(/E4/g, "Eb4").replace(/A4/g, "Ab4") }, "E er blitt til Ess, og A er blitt til Ass. Ellers er alt likt", 2],
  ["Klangen", { i: "trompet" }, "De samme tonene spilles på trompet i stedet for på piano", 1], ["Klangen", { i: "vibrafon" }, "De samme tonene spilles på vibrafon i stedet for på piano", 1],
  ["Artikulasjonen", { n: stakk(GRUNN7) }, "Alle tonene er korte, med luft imellom", 2],
  ["Dynamikken", { n: "pp " + GRUNN7.replace(/ \| /, " | cresc ").replace(/C4:4/, "ff C4:4") }, "Det begynner veldig svakt og blir sterkere og sterkere", 1],
  ["Teksturen", { n: undefined, spor: [{ n: GRUNN7, i: "piano" }, { n: "C3+G3:4 | A2+E3:4 | F2+C3:2 G2+D3:2 | C3+G3:4", i: "strykere", s: .6 }, { n: "E5:2 G5:2 | C5:2 E5:2 | A5:2 B5:2 | C6:4", i: "vibrafon", s: .4 }] }, "Melodien har fått dype strykere under og lyse toner på vibrafon over", 1],
  ["Takten", { n: "C4:2 E4 | G4:2 E4 | A4:2 G4 | E4:3 | F4:2 E4 | D4:2 E4 | C4:3", bpm: 150 }, "Hver annen tone er dobbelt så lang, så vi teller til tre i hver takt", 3]
];
lag({
  id: "mu7-analyse", kap: "Lytt og fortell", navn: "Analyse: lytt som en detektiv", ikon: "🔎",
  om: "Hvorfor får musikken deg til å fryse på ryggen eller ville danse? Finn virkemidlene, og bruk fagordene på dem.",
  forklar: () => [
    { t: "Lytt to ganger. Første gang: Bare kjenn etter. Andre gang: Hva *gjør* musikken? Hva skjer helt til slutt?\nDette er fra en symfoni av **Joseph Haydn** fra 1791.", f: F.lyd(F.sangstykke("overraskelsen"), { t: "Hør stykket" }) },
    { t: "Hørte du smellet? Alt var svakt, helt til én sterk akkord. Slike valg heter **virkemidler**.\nÅ **analysere** er å finne virkemidlene og forklare hva de gjør med oss som lytter.", f: spenn([1, 1, 1, 1, 1, 1, 1, 5], { akse: "Styrke", merk: 7, alt: "Kurve som er flat og lav lenge, og så går rett opp helt til slutt" }) },
    { t: "Bruk de samme spørsmålene hver gang:\n**Tempo:** raskt, rolig, eller stadig raskere (accelerando)?\n**Dynamikk:** svakt, sterkt, eller stadig sterkere (crescendo)?\n**Tonekjønn:** dur eller moll?\n**Artikulasjon:** korte toner (staccato) eller bundne (legato)?\n**Klang:** hvilke instrumenter og stemmer?\n**Tekstur:** få eller mange lag?\n**Form:** hva kommer igjen, og hva er nytt?" },
    { t: "Her er den samme melodien med én ting forandret om gangen. Hvilken forandring gir mest ny stemning, synes du?", f: F.lydbord([{ navn: "Original", s: GR }, { navn: "Moll", s: { ...GR, ...ENDR7[2][1] } }, { navn: "Rolig", s: { ...GR, ...ENDR7[1][1] } }, { navn: "Korte toner", s: { ...GR, ...ENDR7[5][1] } }, { navn: "Trompet", s: { ...GR, ...ENDR7[3][1] } }, { navn: "Flere lag", s: { ...GR, ...ENDR7[7][1] } }]) },
    { t: "**Form** beskrives med bokstaver. Det første vi hører, heter A. Kommer noe nytt, heter det B, og så C. Kommer A igjen, skriver vi A en gang til.\nHør AABA. Kjenner du at B føles som å dra bort, og siste A som å komme hjem?", f: F.formkart(["A", "A", "B", "A"]) + F.lyd({ n: ["A", "A", "B", "A"].map(k => SETN7[k][0]).join(" | "), i: "klarinett", bpm: 116 }, { t: "Hør AABA" }) },
    { t: "Et **motiv** er en kort idé som er lett å kjenne igjen. **Beethoven** bygde en hel symfoni på fire toner: tre korte og en lang.\nGjentas motivet høyere eller lavere, heter det en **sekvens**. En kort figur som går likt hele tiden, er en **ostinat**.\nToner som gnisser mot hverandre, er **dissonanser**. De gir spenning.", f: F.hor(F.sangstykke("skjebnemotivet", { takter: [1, 5] }), { b: 380, takt: "2/4", toneart: -3 }) },
    { t: "Skill mellom tre slags setninger:\n**Beskrive:** «Melodien går i moll og spilles av cello.»\n**Tolke:** «Det høres ut som et savn.»\n**Vurdere:** «Jeg synes slutten er for brå.»\nEn god analyse beskriver først. Da har tolkningen noe å stå på.", f: F.bilde("lytteskjema", { maks: 340, navn: true }) },
    { t: "**Prøv selv:** Velg en låt du liker. Hør på den tre ganger. Første gang skriver du opp delene, andre gang instrumentene, tredje gang det som forandrer seg. Skriv så én setning: «Musikken får meg til å …, fordi …»" }
  ],
  Q: `
1 # Hva betyr det å analysere musikk? # Å finne ut hva musikken gjør, og hvordan # Å spille musikken så fort som mulig|Å si om musikken er bra eller dårlig, med karakter|Å finne ut hva billetten koster # Vi ser etter virkemidler og hva de gjør med oss.
1 # Hvilket ord handler om hvor fort musikken går? # tempo # klang|form|tekstur # Tempo måles ofte i slag per minutt.
1 # Hvilket ord handler om svakt og sterkt? # dynamikk # tempo|tonekjønn|form # Crescendo og diminuendo er ord for forandring i dynamikken.
1 # Hvilket ord handler om rekkefølgen på delene i musikken? # form # klang|tempo|takt # Vers, refreng og bro er deler i en form.
1 # Hva er et motiv i musikk? # En kort idé som er lett å kjenne igjen # Grunnen til at du hører på musikk|Et bilde på plateomslaget|Den siste og sterkeste takten i et stykke # Motivet i Skjebnesymfonien har bare fire toner.
1 # Hva heter det når tonene bindes sammen uten mellomrom? # legato # staccato|forte|allegro # Staccato er det motsatte: korte toner med luft imellom.
2 # Hva betyr crescendo? # Musikken blir gradvis sterkere # Musikken blir gradvis roligere|Musikken stopper brått|Musikken begynner på nytt # Det motsatte heter diminuendo.
2 # Hva betyr det at en låt har formen ABA? # En del, en ny del, og den første igjen # Tre helt forskjellige deler etter hverandre|Den samme delen tre ganger|Tre toner som heter A, B og A # B gir avveksling, og siste A kjennes som å komme hjem.
2 # Hva heter det når tempoet gradvis øker? # accelerando # crescendo|legato|ritardando # Ritardando betyr at tempoet gradvis synker.
2 # Hva er et ostinat? # En kort figur som gjentas hele tiden # En lang tone som holdes gjennom hele stykket|En veldig høy tone|En sang uten tekst # I bassen kalles det ofte et riff eller en bassgang i loop.
2 # Hvilken setning *beskriver* musikken? # «Fiolinen spiller en rask melodi i dur.» # «Dette er den beste låta i verden.»|«Det høres ut som en trist avskjed.»|«Jeg orker ikke høre på dette.» # En beskrivelse kan andre høre og være enige i.
2 # Hvilken setning *tolker* musikken? # «Det kjennes som å vente på noe farlig.» # «Tempoet er 120 slag i minuttet.»|«Låta er tre minutter lang.»|«Bassen spilles på tuba.» # Å tolke er å si hva vi synes musikken forteller.
3 # Et stykke går fra én fiolin til hele orkesteret, mens tonene er de samme. Hva er forandret? # teksturen og klangen # tonearten og takten|tempoet og formen|melodien og motivet # Det er blitt flere lag og flere instrumenter.
3 # «Musikken er spennende.» Hvordan blir setningen til en bedre analyse? # Skrive hva i musikken som gjør den spennende # Bytte «spennende» med «kul»|Skrive det samme med store bokstaver|Legge til hva låta kostet # For eksempel: «Musikken er spennende fordi trommene blir tettere og sterkere.»
3 # Et stykke har korte toner, lyst leie, raskt tempo og dur. Hvilken stemning er mest sannsynlig? # lett og lekende # tung og høytidelig|søvnig og drømmende|mørk og truende # Virkemidlene drar i samme retning.
3 # Hva gjør en komponist når et motiv gjentas ett trinn høyere? # Lager en sekvens # Lager en pause|Skifter instrument|Avslutter stykket # Vi kjenner igjen motivet, men det har flyttet seg.
3 # En låt i moll kan kjennes glad. Hva kan være grunnen? # Raskt tempo og dansbar rytme # Lang pause midt i låta|Teksten er skrevet for hånd|Låta er kortere enn to minutter # Tonekjønnet er bare ett av mange virkemidler.
3 # Hva betyr det at to toner er dissonante? # De gnisser mot hverandre og vil videre # De er nøyaktig like høye og smelter sammen|De spilles av samme instrument|De er for svake til å høres # Dissonans skaper spenning. Når den løses opp, kjenner vi ro.
4 # Haydn spiller en rolig melodi svakt i mange takter før det sterke smellet. Hvorfor virker smellet så godt? # Vi har vent oss til at det er svakt # Orkesteret har byttet dirigent|Melodien går ut av takten|Smellet kommer på den laveste tonen # Forventning og brudd er et av de sterkeste virkemidlene i musikk.
4 # I «I Dovregubbens hall» gjentas det samme temaet mens musikken blir raskere og sterkere. Hva oppnår Grieg? # Det kjennes som om noe kommer stadig nærmere # Vi glemmer hvordan temaet var fra starten|Musikken blir roligere for hver gang|Temaet blir vanskeligere å kjenne igjen # Når temaet er likt, legger vi godt merke til alt som vokser rundt det.
4 # To elever analyserer samme låt. Den ene skriver «håp», den andre «uro». Hva er mest riktig å si? # Begge kan ha rett hvis de viser til noe i musikken # Den som skrev mest, har rett|Bare artisten kan si hva låta betyr, så ingen har rett|Ingen av dem kan ha hørt etter # Tolkninger kan være ulike, men de må begrunnes.
4 # Teksten handler om å være lykkelig, men musikken er langsom og i moll. Hva kan det bety? # At personen kanskje ikke har det så bra likevel # At låtskriveren må ha tastet feil|At teksten og musikken er fra to ulike år|At låta egentlig er laget for dans # Når tekst og musikk sier ulike ting, leter vi etter en skjult mening.
4 # Hvorfor er det lurt å analysere egne låter underveis? # Man oppdager hva som virker, og hva som mangler # Man slipper å spille dem for andre|Man blir ferdig uten å øve|Man finner ut hvilken låt som er på hitlista # Fagordene hjelper deg å si *hva* du vil forandre.
5 # Du skal gjøre en trygg barnesang nifs uten å forandre teksten eller tonene. Hvilket valg virker best? # Langsomt tempo, svak barnestemme og ekko # Raskt tempo, klapping og et stort kor|Middels tempo, ukulele og tamburin|Raskt tempo, trompeter og basstromme # Når noe trygt blir litt feil, kan det kjennes ekstra uhyggelig.
5 # Refrenget virker ikke sterkere enn verset. Analysen viser samme styrke, leie og tekstur. Hva er det beste forslaget? # Legge refrenget høyere og gi det flere lag # Gjøre verset like sterkt som refrenget|Kutte ut verset og bare ha refreng|Bytte ut ordene i refrenget med tall # Da blir det forskjell på alle de tre punktene der det var likt.
5 # En reklame bruker et dypt pulserende slag som blir raskere. Hva er virkemiddelet trolig ment å gjøre med oss? # Gi oss høyere puls og en følelse av at det haster # Gjøre oss rolige, så vi tar oss god tid til å tenke|Fortelle oss hva varen koster|Lære oss å spille trommer # Når du kjenner virkemidlene, er det lettere å bestemme selv.`,
  P: `
1 # Tempo handler om hvor fort musikken går # Tempo handler om hvor sterk musikken er
1 # En låt kan ha flere deler # Alle deler i en låt må være like
2 # Staccato er korte toner # Staccato er lange, bundne toner
2 # I formen ABA kommer den første delen igjen # I formen ABA er alle delene forskjellige
3 # En tolkning bør begrunnes med noe i musikken # En tolkning er alltid feil hvis andre hører noe annet
3 # Musikk i moll kan være dansbar og glad # Musikk i moll er alltid trist
4 # Vi blir overrasket når noe bryter med det vi venter # Vi blir mest overrasket når alt fortsetter som før
5 # Fagord gjør det lettere å si nøyaktig hva vi hører # Fagord trengs bare for dem som skal bli musikere`,
  B: `
1 # tempo # hvor fort musikken går
1 # dynamikk # hvor svakt eller sterkt det er
1 # motiv # en kort idé som er lett å kjenne igjen
2 # crescendo # gradvis sterkere
2 # legato # tonene bindes sammen
2 # staccato # korte toner med luft imellom
2 # ostinat # en kort figur som gjentas hele tiden
2 # tonekjønn # om musikken går i dur eller moll
3 # sekvens # et motiv som gjentas høyere eller lavere
3 # dissonans # toner som gnisser mot hverandre
3 # artikulasjon # om tonene er korte, bundne eller markerte
4 # accelerando # gradvis raskere`,
  K: `
2 # Sett ordene for styrke i rekkefølge, fra svakest til sterkest. # pianissimo (pp)|piano (p)|mezzoforte (mf)|forte (f)|fortissimo (ff) # *Piano* betyr svakt, og *forte* betyr sterkt.
3 # Sett arbeidet med en analyse i en god rekkefølge. # Lytt uten å skrive|Beskriv det du hører, med fagord|Forklar hva virkemidlene gjør med stemningen|Si hva du selv mener om musikken # Beskrive, tolke, vurdere.`,
  Y: `
1 # Hvor fort det går, heter [tempo|form|klang]. Hvor sterkt det er, heter [dynamikk|takt|motiv]. # To gode ord å begynne med.
2 # Blir musikken gradvis sterkere, heter det [crescendo|diminuendo|staccato]. Blir den gradvis raskere, heter det [accelerando|legato|crescendo]. # Styrke og fart er to ulike ting.
3 # Når et motiv gjentas høyere, kalles det en [sekvens|pause|bro]. Gjentas det helt likt hele tiden, er det en [ostinat|finale|duett]. # Begge deler gjør musikken lett å følge.
4 # «Celloen spiller i moll» er en [beskrivelse|tolkning|vurdering]. «Det høres ut som et savn» er en [tolkning|beskrivelse|toneart]. # Beskriv først, og tolk etterpå.`,
  S: [
    { n: [2, 5], sp: "Er setningen en beskrivelse, en tolkning eller en vurdering?", k: ["Beskrivelse", "Tolkning", "Vurdering"], t: `0 # Låta begynner med bare bass.
0 # Refrenget kommer tre ganger.
0 # Sangeren går en oktav opp til slutt.
0 # Tempoet synker i siste takt.
1 # Det høres ut som en storm som nærmer seg.
1 # Pausen virker som om hen mister motet.
1 # Trommene kan være et bankende hjerte.
1 # Fløyta minner om en fugl som er fri.
2 # Refrenget er det fineste jeg har hørt.
2 # Introen er altfor lang.
2 # Slutten er bedre enn begynnelsen.`, antall: 6, hint: "Kan alle høre det? Er det noe vi forestiller oss? Eller sier det hva man synes?" },
    { n: [1, 3], sp: "Hvilket fagord hører observasjonen til?", k: ["Tempo", "Dynamikk", "Klang"], t: `0 # Det går saktere mot slutten
0 # Det går i 140 slag i minuttet
0 # Det går så fort at teksten er vanskelig å få med seg
1 # Det blir sterkere i refrenget
1 # Sangeren hvisker nesten
1 # Siste akkord smeller
2 # Det er en trompet med demper
2 # Stemmen er hes og mørk
2 # Gitaren er vrengt`, antall: 6, hint: "Fart, styrke eller hvordan lyden er?" }
  ],
  V: { Q: 3, P: .6, B: 1, K: .5, Y: .7, S: 1 },
  X: [
    [3, 1, 5, (r, n) => { const l = ENDR7.filter(e => e[3] <= n), e = r.av(l), sv = e[0] === "Takten" ? "Takten" : e[0], muligFeil = ["Tempoet", "Tonekjønnet", "Klangen", "Artikulasjonen", "Dynamikken", "Teksturen", ...(n > 2 ? ["Takten"] : [])].filter(x => x !== sv && !(sv === "Teksturen" && x === "Klangen") && !(sv === "Takten" && x === "Tempoet")); const b = { ...GR, ...e[1] }; if (b.n === undefined) delete b.n; return { type: "valg", sp: "Hør lyd 1 og lyd 2. Hva er forandret mest?", hor: [GR, b], hornavn: ["Lyd 1", "Lyd 2"], hortekst: `**Lyd 1:** ${tn(GRUNN7)}. Middels tempo på piano.\n**Lyd 2:** ${pkt(e[2])}`, svar: sv, feil: r.trekk(muligFeil, 3), losning: `${pkt(e[2])} ${{ Tempoet: "Tempo er hvor fort musikken går.", Tonekjønnet: "Tonekjønnet er gått fra dur til moll.", Klangen: "Klang er hvordan lyden er, og den er ulik fra instrument til instrument.", Artikulasjonen: "Artikulasjon er hvordan tonene spilles. Korte toner heter staccato.", Dynamikken: "Dynamikk er svakt og sterkt. Å bli gradvis sterkere heter crescendo.", Teksturen: "Tekstur er hvor mange lag som klinger samtidig.", Takten: "Den går fra fire til tre slag i takten, som en vals." }[sv]}`, hint: "Gå gjennom listen: fart, dur og moll, instrument, korte eller lange toner, styrke og antall lag." }; }],
    [2.6, 1, 5, (r, n) => { const F7 = n < 3 ? ["ABA", "AAB", "ABB"] : ["AABA", "ABAB", "ABAC", "ABBA", "AABB"], v = r.trekk(F7, 3), s = { A: r.av(SETN7.A), B: r.av(SETN7.B), C: r.av(SETN7.C) }, st = f => ({ n: [...f].map(k => s[k]).join(" | "), i: r.av(["klarinett"]), bpm: 126 }); if (r.sjanse(.5)) { const f = v[0]; return { type: "valg", sp: "Hvilken form har melodien?", hor: st(f), sakte: true, hortekst: [...f].map((k, i) => `**Del ${i + 1}:** ${tn(s[k])}`).join("\n"), svar: [...f].join(" "), feil: r.trekk(F7.filter(x => x !== f), F7.length > 3 ? 3 : 2).map(x => [...x].join(" ")), losning: [{ t: `Formen er ${[...f].join(" ")}. Hver del er to takter.`, f: F.formkart([...f]) }], hint: "Første del er A. Er neste del lik eller ny?" }; } return hvilken(r, `Hvilken melodi har formen ${[...v[0]].join(" ")}?`, v.map(f => [st(f), [...f].map((k, i) => `del ${i + 1}: ${tn(s[k])}`).join(". Del ").replace(/Del del/g, "Del")]), { hint: "Hver del er to takter. Når kommer det noe nytt?", losning: `Hver del er to takter, og de kommer i rekkefølgen ${[...v[0]].join(", ")}.` }); }],
    [2, 2, 4, (r, n) => { const V = [[1, 2, 3, 4, 5], [5, 4, 3, 2, 1], [1, 1, 1, 1, 5], [1, 3, 5, 3, 1], [5, 3, 1, 3, 5], [5, 1, 5, 1, 5]], v = r.trekk(n < 3 ? V.slice(0, 4) : V, 3); return hvilken(r, "Hvilket opptak passer til kurven?", v.map(x => [dyn7(x, r.av(["strykere"])), `Styrken er slik: ${dynT(x)}`]), { fig: spenn(v[0], { akse: "Styrke", alt: "Kurve over styrken i fem takter: " + v[0].map((q, i) => `takt ${i + 1} på nivå ${q} av 5`).join(", ") }), hint: "Hvor er kurven høyest? Der skal musikken være sterkest.", losning: `Styrken går slik: ${dynT(v[0])}.` }); }],
    [2, 2, 5, (r, n) => { const S7 = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], mt = r.av(n < 4 ? [[0, 1, 2], [2, 1, 0], [0, 2, 1], [0, 2, 4]] : [[0, 2, 1, 0], [0, 1, 2, 0], [2, 1, 2, 0], [0, 2, 4, 2]]), st = r.hel(0, 1), tr = n < 4 ? 1 : r.av([1, 2]), g = mt.map(i => S7[i + st]), f = mt.map(i => S7[i + st + tr]); if (f.some(x => !x)) return null; return { type: "klaviatur", sp: `Lag en **sekvens**. Motivet er ${g.map(N).join(", ")}. Spill det ${tr === 1 ? "ett trinn" : "to trinn"} høyere, bare på de hvite tangentene.`, hor: { n: g.map((x, i) => x + (i === g.length - 1 ? ":2" : "")).join(" "), i: "obo", bpm: 104 }, hortekst: `Motivet er ${g.map(N).join(", ")}.`, svar: f, fra: "C4", til: "C5", i: "obo", ...(n > 3 ? { navn: false } : {}), losning: [{ t: `Hver tone flyttes ${tr === 1 ? "ett trinn" : "to trinn"} opp: ${g.map((x, i) => `${N(x)} blir ${N(f[i])}`).join(", ")}.`, f: F.lyd({ n: g.map((x, i) => x + (i === g.length - 1 ? ":2" : "")).join(" ") + " " + f.map((x, i) => x + (i === f.length - 1 ? ":2" : "")).join(" "), i: "obo", bpm: 104 }, { t: "Hør motivet og sekvensen" }) }], hint: tr === 1 ? "Flytt én tone om gangen til den neste hvite tangenten." : "Flytt én tone om gangen, to hvite tangenter opp." }; }],
    [2, 2, 5, (r, n) => { const V = [
      [2, "overraskelsen", {}, "Hør stykket av Haydn. Hvilket virkemiddel er tydeligst?", "Svakt lenge, og så én sterk akkord", ["Jevnt stigende tempo hele veien", "Et kor som synger over orkesteret", "Bare korte pauser og ingen melodi"], "Strykere spiller en enkel melodi svakt. Den siste akkorden er veldig sterk"],
      [2, "dovregubbens_hall", { bpm: [84, 176] }, "Hør «I Dovregubbens hall». Hva gjør tempoet?", "Det øker mer og mer", ["Det er likt hele veien", "Det blir roligere og roligere", "Det skifter mellom raskt og rolig"], "Fagotten spiller temaet. Tonene kommer tettere og tettere etter hvert"],
      [3, "skjebnemotivet", { takter: [1, 5] }, "Hør starten på Skjebnesymfonien. Hvordan er motivet bygd?", "Tre korte toner og en lang", ["En lang tone og tre korte", "To lange toner og to korte", "Fem like lange toner"], "G, G, G og en lang Ess. Så F, F, F og en lang D"],
      [3, "morgenstemning", {}, "Hør «Morgenstemning». Hvilken beskrivelse passer?", "Rolig melodi i dur på fløyte", ["Rask melodi i moll på trompet", "Rolig melodi i moll på cello", "Rask rytme på trommer uten melodi"], "En fløyte spiller lyse, jevne toner i et rolig tempo i G-dur"],
      [4, "cancan", {}, "Hør «Cancan». Hvilke virkemidler gjør den så livlig?", "Raskt tempo, dur og korte toner", ["Rolig tempo, moll og lange toner", "Raskt tempo, moll og mange pauser", "Rolig tempo, dur og svak dynamikk"], "En trompet spiller i G-dur i raskt tempo. De fleste tonene er åttedeler"],
      [4, "svanesjoen", { takter: [1, 4] }, "Hør temaet fra «Svanesjøen». Hvilken beskrivelse passer best?", "Obo med en vemodig melodi i moll", ["Obo med en munter melodi i dur", "Trommer med en jevn marsj i moll", "Trompet med et raskt signal i dur"], "En obo spiller lange, bundne toner i a-moll i et rolig tempo"]
    ].filter(x => x[0] <= n), x = r.av(V); return { type: "valg", sp: x[3], hor: F.sangstykke(x[1], x[2]), hortekst: pkt(x[6]), svar: x[4], feil: x[5], losning: `${pkt(x[6])}`, hint: "Hør etter én ting om gangen: tempo, instrument, dur eller moll, styrke." }; }],
    [1.4, 4, 5, skriv(`
4 # Velg en låt du kjenner godt. Skriv én setning som beskriver, én som tolker og én som vurderer. # Jeg har en beskrivelse med minst ett fagord|Jeg har en tolkning med en begrunnelse|Jeg har sagt hva jeg selv mener # Beskrivelse: «Nattbussen» begynner med bare stemme og piano i rolig tempo, og i refrenget kommer trommer og bass. Tolkning: Jeg synes det høres ut som om lysene i byen tennes, fordi alt blir større på en gang. Vurdering: Jeg liker refrenget best, men broen kunne vært lengre.
5 # Hør et stykke filmmusikk uten å se filmen. Skriv hva du tror skjer, og hvilke virkemidler som får deg til å tro det. # Jeg har skrevet hva jeg tror skjer|Jeg har minst to virkemidler med fagord|Jeg har forklart sammenhengen mellom dem # Jeg tror noen gjemmer seg. Dynamikken er svak, og bassen har et ostinat på to toner som ligner på et hjerte. Så blir tempoet raskere, og det kommer en dissonans i strykerne. Da tror jeg at noen er i ferd med å oppdage gjemmestedet.`)]
  ],
  rask: `
Gradvis sterkere # crescendo # legato|adagio|staccato
Gradvis raskere # accelerando # crescendo|ritardando|legato
Korte toner # staccato # legato|forte|ostinat
Bundne toner # legato # staccato|piano|presto
Figur som gjentas # ostinat # sekvens|finale|bro
Svakt og sterkt # dynamikk # tempo|form|klang
Motiv flyttet opp # sekvens # ostinat|pause|coda
Toner som gnisser # dissonans # unison|legato|dur
Først A, så B, så A # ABA # AAB|ABB|ABC
Hvor mange lag # tekstur # tempo|takt|tonekjønn`
});

// Oppdiktede tekster om musikk, med spørsmål på ulik grad: [grad, spørsmål, svar, [feil], forklaring]
const TEKST7 = [
  { fra: 1, til: 4, tittel: "Fullt hus i kantina", tekst: "*Anmeldelse av en oppdiktet konsert*\n\nFredag kveld spilte bandet **Femte Time** sin første konsert. Kantina på skolen var pyntet med gamle lysslynger, og de rundt åtti som hadde kommet, sto tett foran scenen.\n\nBandet åpnet med «Glemt gymbag», en rask låt i dur der trommene slo fire på gulvet. Etter to takter klappet alle med. Så roet de ned med «Siste buss», der bare stemmen og en ukulele var med i verset. Da refrenget kom med bass, trommer og tostemt sang, fikk jeg gåsehud.\n\nLyden var dessverre litt ujevn. I den tredje låta var bassen så sterk at teksten var umulig å høre. Pausene mellom låtene ble også lange, for ingen hadde planlagt hva de skulle si.\n\nLikevel gikk jeg hjem med et stort smil. Femte Time har gode melodier og tør å spille svakt. Får de ordnet lyden, vil jeg gjerne høre dem igjen.", sp: [
    [1, "Hva heter bandet?", "Femte Time", ["Siste buss", "Glemt gymbag", "Gåsehud"], "De to andre navnene er låter."],
    [1, "Hvor var konserten?", "I kantina på skolen", ["I en kirke", "På en buss", "I gymsalen"], "Det står i første avsnitt."],
    [2, "Hvilket fagord bruker anmelderen om trommene i den første låta?", "Fire på gulvet", ["Fire på taket", "Tostemt", "Ukulele"], "Basstromma slår på alle fire slag."],
    [2, "Hva var problemet i den tredje låta?", "Bassen var for sterk", ["Sangeren kom ikke", "Trommene var for svake", "Publikum gikk hjem"], "Derfor kunne ingen høre teksten."],
    [2, "Hvorfor ble pausene lange?", "Ingen hadde planlagt hva de skulle si", ["Bandet måtte stemme pianoet", "Lysslyngene sluttet å virke", "Publikum ville høre samme låt igjen"], "Det står i tredje avsnitt."],
    [3, "Hvorfor virket refrenget i «Siste buss» så sterkt?", "Verset før var veldig enkelt", ["Refrenget var raskere enn trommene", "Teksten handlet om gåsehud", "Bandet spilte det tre ganger"], "Fra stemme og ukulele til fullt band: Det er kontrast."],
    [3, "Hvilken setning er en *vurdering*?", "«Lyden var dessverre litt ujevn.»", ["«Fredag kveld spilte bandet sin første konsert.»", "«Trommene slo fire på gulvet.»", "«Bare stemmen og en ukulele var med i verset.»"], "Ordet «dessverre» viser hva anmelderen synes."],
    [4, "Hvordan er kritikken i anmeldelsen?", "Saklig: Den sier hva som kan bli bedre", ["Personlig: Den gjør narr av bassisten", "Uklar: Den sier bare at alt var dårlig", "Tom: Den nevner ingen ting som gikk galt"], "God kritikk handler om musikken og kan brukes til noe."],
    [4, "Hvorfor nevner anmelderen lysslyngene og de åtti som sto tett?", "For å vise stemningen i rommet", ["For å forklare hvorfor lyden var ujevn", "For å fortelle hva billetten kostet", "For å vise at bandet er kjent i hele landet"], "Leseren skal se det for seg."]] },
  { fra: 3, til: 5, tittel: "To som hørte den samme låta", tekst: "*To oppdiktede omtaler av låta «Null null»*\n\n**Omtale 1:** «Null null» er en modig låt. Den begynner med tjue sekunder der vi bare hører noen som puster, og en klokke som tikker. Når basstromma endelig kommer, går den i takt med klokka. Slik får låta oss til å kjenne hvor langsomt tiden går når man ikke får sove. Jeg savnet et refreng å synge med på, men jeg tror det mangler med vilje.\n\n**Omtale 2:** Hvem orker å vente i tjue sekunder på at en låt skal begynne? «Null null» er kjedelig. Den har ikke noe refreng, og sangeren hvisker så lavt at jeg måtte skru opp. Folk som liker sånt, har ikke greie på musikk. Lyden av klokka var ganske kul, da.", sp: [
    [3, "Hva er de to enige om?", "At låta mangler refreng", ["At låta er modig", "At sangeren hvisker for lavt", "At klokka burde vært fjernet"], "Den ene tror det er med vilje. Den andre liker det ikke."],
    [3, "Hvilken setning er *usaklig*?", "«Folk som liker sånt, har ikke greie på musikk.»", ["«Den har ikke noe refreng.»", "«Jeg savnet et refreng å synge med på.»", "«Når basstromma endelig kommer, går den i takt med klokka.»"], "Setningen angriper dem som er uenige, og sier ingenting om låta."],
    [3, "Hva mener omtale 1 at klokka gjør med låta?", "Den får oss til å kjenne at tiden går sakte", ["Den viser at låta er for lang", "Den gjør det lett å danse", "Den overdøver sangeren"], "Dette er en tolkning, og den er begrunnet."],
    [4, "Hvordan kunne omtale 2 gitt en bedre begrunnelse for ordet «kjedelig»?", "Ved å skrive hva i musikken som mangler forandring", ["Ved å skrive «veldig kjedelig» i stedet", "Ved å bruke flere utropstegn", "Ved å gjette hvor gammel artisten er"], "«Trommene er like hele veien» er en begrunnelse. «Veldig» er bare sterkere."],
    [4, "Hva er bra med omtale 2?", "Den nevner noe positivt på slutten", ["Den er skrevet av en ekspert", "Den forklarer hva låta handler om", "Den respekterer dem som liker låta"], "«Lyden av klokka var ganske kul, da.» Den kunne gjerne fått en begrunnelse."],
    [5, "Du skal anbefale låta til riktig lytter. Hvem passer den best for, ut fra omtalene?", "En som liker rolige og uvanlige låter", ["En som vil ha allsang på fest", "En som trenger høy puls på trening", "En som vil lære et refreng fort"], "En god omtale hjelper leseren å velge, også når skribenten selv ikke likte låta."],
    [5, "Hvorfor kan begge omtalene være nyttige for den som laget låta?", "De viser hvordan ulike lyttere opplever valgene", ["De beviser at låta er dårlig", "De forteller nøyaktig hvordan neste låt må være", "De viser at bare den ene hørte etter"], "Den som lager musikk, bestemmer selv hva hen vil bruke av rådene."]] },
  { fra: 2, til: 5, tittel: "Fra programmet: Fire årstider", tekst: "*Programtekst til en konsert*\n\nI 1725 ga italieneren **Antonio Vivaldi** ut fire konserter for fiolin og orkester, én for hver årstid. Til notene hørte det dikt, så musikerne visste hva de skulle fortelle.\n\nI «Våren» er det tre fioliner som etterligner fugler. Senere kommer et tordenvær, der strykerne spiller lave toner så fort at de dirrer. Når været er over, synger fuglene igjen.\n\nLegg merke til at den glade melodien fra starten kommer tilbake flere ganger, mens det som skjer imellom, er nytt. Den virker som et refreng. Prøv å telle hvor mange ganger du hører den.", sp: [
    [2, "Hva etterligner tre fioliner i «Våren»?", "Fugler", ["Klokker", "Tog", "Bølger"], "De spiller lyse, raske toner."],
    [2, "Hvem skrev musikken?", "Antonio Vivaldi", ["Edvard Grieg", "Joseph Haydn", "Wendy Carlos"], "Den ble gitt ut i 1725."],
    [3, "Hvordan lager strykerne tordenvær?", "Med raske, lave toner", ["Med lange, lyse toner", "Med klapping og roping", "Ved å slutte å spille"], "Tonene er så raske at de dirrer. Det heter *tremolo*."],
    [3, "Hva er en programtekst til for?", "Å hjelpe publikum å legge merke til noe", ["Å gi karakter til musikerne etterpå", "Å få folk til å kjøpe nye fioliner", "Å vise hvilke noter som skal spilles"], "Teksten gir oss noe å lytte etter."],
    [4, "Hvorfor passer det å kalle den glade melodien et refreng?", "Den kommer igjen flere ganger", ["Den har samme tekst hver gang", "Den kommer bare helt til slutt", "Den synges av publikum"], "Det som er nytt imellom, ligner på vers."],
    [5, "Teksten ber oss telle melodien. Hva er det beste med et slikt lytteoppdrag?", "Vi følger aktivt med på formen", ["Vi slipper å høre på resten", "Vi får vite hvem som er flinkest", "Vi lærer å spille melodien selv"], "Prøv å gi noen et lytteoppdrag neste gang du deler en låt."]] }
];
lag({
  id: "mu7-omtale", kap: "Lytt og fortell", navn: "Omtale: skriv om musikk", ikon: "✍️",
  om: "Anmeldelse, podkast eller programtekst: Lær å fortelle om musikk så andre får lyst til å høre selv.",
  forklar: () => [
    { t: "«Den var bra.» Hvor mye vet du om låta nå? Nesten ingenting.\n«Den begynner med bare pust, og så smeller bassen inn.» Nå vil du kanskje høre den. **Vis hva som skjer**, så ser leseren det for seg." },
    { t: "En **omtale** forteller om en konsert, en låt eller et album. En **anmeldelse** er en omtale som også vurderer. Skill mellom **fakta**, som kan sjekkes, og **meninger**, som må begrunnes.\nSvar på fire spørsmål:\n**Hva** er det? **Hvordan** låter det? **Hva gjør det** med deg? **Hvem** vil like det?" },
    { t: "Bland fakta, fagord og opplevelse. Prøv oppskriften **fagord + bilde + følelse**:\n«Fløyta spiller *staccato*, som dråper på et vindu, og jeg blir rolig av det.»\nHør, og lag din egen setning.", f: F.lyd({ spor: [{ n: "G5:.25 r:.25 E5:.25 r:.75 C5:.25 r:.25 | D5:.25 r:.75 G5:.25 r:.75 | A5:.25 r:.25 G5:.25 r:.75 E5:.25 r:.25 | D5:.25 r:1.75", i: "floyte" }, { n: "C4+G4:2 | B3+G4:2 | A3+E4:2 | G3+D4:2", i: "harpe", s: .5 }], bpm: 72 }, { t: "Hør fløyta" }) },
    { t: "Være uenig? Gjerne. Men kritiser **musikken**, ikke **personen**.\nIkke: «Sangeren er håpløs.»\nHeller: «Teksten blir vanskelig å høre når bassen er så sterk.»\nDet siste er **saklig** kritikk, og den kan bandet bruke til noe. Og husk: Det sitter et menneske i andre enden." },
    { t: "En god **åpning** får oss til å lese videre. Prøv en av disse:\n**Midt i det som skjer:** «Så blir det mørkt, og noen begynner å telle.»\n**Et spørsmål:** «Kan man danse til en klokke?»\n**En overraskelse:** «Låta er stille i tjue sekunder.»" },
    { t: "Tenk først på **målgruppa**: Hvem skal lese eller høre? En **podkast** kan spille korte klipp og intervjue folk. En **programtekst** gir publikum noe å lytte etter. Et **innlegg** kan ha bilder.\nSpør alltid før du legger ut bilder, opptak eller sitater fra andre, og skriv hvem som har laget musikken.", f: F.bilde("konsert", { maks: 360, navn: ["scene", "publikum", "lydbord"] }) },
    { t: "**Prøv selv:** Finn en låt eller en konsert du vil fortelle om. Skriv ned ti stikkord mens du hører. Velg de tre beste, og skriv en omtale på 80–120 ord med en god åpning, to fagord og en begrunnet mening. Les den høyt for noen. Fikk de lyst til å høre?" }
  ],
  Q: `
1 # Hva er en anmeldelse? # En tekst som beskriver og vurderer # En liste over alle sangene i verden|En lapp som sier at du er syk|En invitasjon til å spille i band # Leseren skal få vite hva det er, og hva du synes.
1 # Hvilken setning forteller mest om musikken? # «Gitaren er vrengt, og trommene går fort.» # «Den er fin.»|«Jeg liker den kjempegodt.»|«Alle burde høre den nå.» # Her får vi vite hvordan det låter.
1 # Hvilken opplysning hører hjemme i en konsertanmeldelse? # hvem som spilte, og hvor # hva du spiste til frokost|skostørrelsen til bassisten|passordet til skolens nettverk # Leseren trenger fakta om konserten først.
1 # Hva bør du gjøre før du legger ut et bilde av noen i publikum? # Spørre om lov # Gjøre bildet større|Skrive en vits om dem|Vente til de har gått hjem # Alle bestemmer over bilder av seg selv.
2 # Hva er forskjellen på fakta og en mening? # Fakta kan sjekkes, en mening er hva noen synes # Fakta er alltid lengre enn meninger|Fakta er skrevet av voksne, meninger av barn|Det er ingen forskjell når det gjelder musikk # «Konserten varte i en time» kan sjekkes. «Den var for lang» er en mening.
2 # Hvilken åpning får flest lyst til å lese videre? # «Så ble det helt mørkt, og noen begynte å telle.» # «Dette er en tekst om en konsert.»|«Jeg har fått i oppgave å skrive en tekst.»|«Konserten var på en onsdag, tror jeg.» # Den setter oss rett inn i det som skjer.
2 # Hva er en programtekst? # En tekst som forteller publikum om musikken de skal høre # Koden bak et musikkprogram|En liste over TV-programmer|En kontrakt mellom band og scene # Den ligger ofte på stolen eller på nett før konserten.
2 # Hvilket ord sier noe om klangen? # hes # rask|tredelt|ukentlig # Hes, lys, varm, skarp og dyp er gode ord om klang.
2 # Hva skal alltid med når du bruker en annens musikk i en podkast på skolen? # hvem som har laget den # hvor mye høyttaleren kostet|hvilken farge omslaget har|hvem som ikke liker den # Skal podkasten ut til alle, må du også ha lov til å bruke musikken.
3 # Hvilken setning har best begrunnelse? # «Slutten er sterk fordi alt blir stille på en gang.» # «Slutten er sterk fordi den er så utrolig sterk.»|«Slutten er sterk, det synes vennen min også.»|«Slutten er sterk, og det er bare sånn det er.» # Den peker på noe vi kan høre.
3 # Du likte ikke konserten. Hva er den beste måten å skrive det på? # Forklare hva som ikke virket, og hva som kunne vært bedre # Skrive at bandet bør slutte å spille|Late som om du likte alt sammen|Skrive bare ett ord og tre sinte fjes # Da er du ærlig, og kritikken kan brukes.
3 # Hvorfor er det lurt å skrive stikkord mens du hører? # Du husker det du faktisk hørte # Du slipper å høre etter|Du får spille på neste konsert|Du blir ferdig før konserten starter # Etterpå er det lett å bare huske den siste låta.
3 # Hvilket bilde passer best til en svak, lys tone som så vidt høres? # en tynn tråd av lys # en lastebil i oppoverbakke|et bord som velter|en flokk med elefanter # Et godt bilde ligner på lyden.
3 # «Musikken er som en varm genser.» Hva mener skribenten trolig? # Musikken gir trygghet # Musikken er laget av ull|Musikken er for trang|Musikken må vaskes på 30 grader # Dette kalles en sammenligning, og den hjelper oss å forstå opplevelsen.
4 # Du skal lage podkast om en låt for elever på 2. trinn. Hva bør du forandre fra en som er for voksne? # Kortere setninger og flere lydklipp # Flere fagord og færre klipp|Lengre pauser mellom hvert ord|Samme innhold, men lest dobbelt så fort # En god formidler tenker på hvem som lytter.
4 # En anmelder kjenner trommeslageren i bandet godt. Hva er mest ærlig? # Å si fra om det i teksten # Å gi ekstra ros uten å si hvorfor|Å la være å nevne trommene|Å skrive under med et annet navn # Da kan leseren selv vurdere teksten.
4 # Hvorfor kan en omtale av en konsert være nyttig om hundre år? # Den viser hvordan musikken ble opplevd da # Den viser nøyaktig hvordan det låt|Den bestemmer hva folk skal like|Den erstatter opptak av musikken # Musikkhistorikere bruker gamle aviser, brev og dagbøker som kilder.
4 # To lesere er rasende fordi du ikke ga favorittbandet deres toppkarakter. Hva er det beste svaret? # Forklare begrunnelsen din rolig # Forandre karakteren med en gang|Skrive at de ikke forstår musikk|Slette alle spor av teksten # Det er lov å være uenig. Begrunnelsen er det viktigste.
5 # Du vil formidle hvordan en låt føles til en som er døv. Hva er den beste ideen? # Vise rytmen med lys og vibrasjoner og tolke teksten # Skrive tittelen med veldig store bokstaver|Spille låta én gang til, bare raskere|Si at musikk bare er for dem som hører # Mange døve og hørselshemmede opplever musikk gjennom rytme, vibrasjon, tegnspråk og dans.
5 # Skribenten vil at teksten skal ligne musikken. Låta er kort, rask og hard. Hva passer best? # Korte setninger og mange verb # Lange setninger med mange innskudd|En innledning på en hel side|Bare spørsmål uten svar # Formen på teksten kan også fortelle noe.
5 # Et nettsted gir alle låter terningkast, men ingen begrunnelse. Hva mister leseren mest? # Å forstå hvorfor og bruke det til å velge selv # Å få vite hvilket tall som er høyest|Å se at noen har hørt låta|Å vite at det finnes en terning # Et tall sier hva noen mener, men ikke hvorfor.`,
  P: `
1 # En anmeldelse bør si noe om hvordan musikken låter # En anmeldelse skal bare si «bra» eller «dårlig»
2 # Man kan være uenig i en anmeldelse # Det er bare én riktig mening om en låt
2 # Fakta kan sjekkes # En mening kan sjekkes i et leksikon
3 # God kritikk handler om musikken # God kritikk handler om hvordan artisten ser ut
3 # En mening blir bedre med en begrunnelse # En mening blir bedre med flere utropstegn
4 # Gamle omtaler kan fortelle om musikk fra fortiden # Omtaler har ingen verdi etter at konserten er over
5 # Musikk kan formidles med lys, bevegelse og tegnspråk # Musikk kan bare formidles til folk som hører godt`,
  B: `
1 # anmeldelse # tekst som beskriver og vurderer
1 # publikum # de som hører og ser på
2 # programtekst # tekst som gjør publikum klare til å lytte
2 # begrunnelse # forklaringen på hvorfor du mener noe
2 # podkast # lydprogram man kan høre når man vil
3 # målgruppe # de teksten er laget for
3 # saklig # holder seg til saken og angriper ingen
3 # sammenligning # sier at noe ligner på noe annet
4 # kildehenvisning # sier hvor opplysningene kommer fra
4 # sjangertrekk # det som er typisk for en type tekst eller musikk`,
  K: `
2 # Sett delene i en konsertanmeldelse i en vanlig rekkefølge. # En åpning som fanger|Fakta om hvem, hvor og når|Hva som skjedde, og hvordan det låt|En samlet vurdering til slutt # Du kan bryte rekkefølgen med vilje, men dette er en trygg oppskrift.
3 # Du skal lage podkast om en låt. Sett arbeidet i rekkefølge. # Velg låt og målgruppe|Finn fakta og lag stikkord|Skriv et manus|Ta opp|Klipp og lytt gjennom # Planlegging sparer mye klipping.`,
  Y: `
1 # En god omtale forteller [hva som skjer|hva billetten kostet|hva klokka er] i musikken, og sier [hvorfor|hvor fort|hvor ofte] du liker den. # Begrunnelsen er viktig.
2 # «Konserten varte i 50 minutter» er [fakta|en mening|en tolkning]. «Den var for kort» er [en mening|fakta|en kilde]. # Kan det sjekkes?
3 # Kritikk bør handle om [musikken|utseendet|vennene] og være så tydelig at den kan [brukes|glemmes|gjemmes]. # Tenk på hva du selv ville hatt nytte av.
4 # Når du vet hvem [målgruppa|bassisten|høyttaleren] er, kan du velge [ord og eksempler|toneart og takt|klær og sko] som passer. # Du snakker ikke likt til alle.`,
  S: [
    { n: [1, 3], sp: "Er setningen fakta eller en mening?", k: ["Fakta", "Mening"], t: `0 # Bandet har fire medlemmer.
0 # Låta er tre minutter lang.
0 # Konserten begynte klokka seks.
0 # Refrenget kommer tre ganger.
0 # Albumet har elleve låter.
1 # Låta er altfor lang.
1 # Refrenget er det beste på albumet.
1 # Konserten burde vart lenger.
1 # Trommesoloen var kjedelig.
1 # Dette er årets kuleste intro.`, hint: "Kan du sjekke det, eller må du spørre hva noen synes?" },
    { n: [3, 5], sp: "Er kritikken saklig eller usaklig?", k: ["Saklig", "Usaklig"], t: `0 # Bassen var så sterk at jeg ikke hørte teksten.
0 # Broen kom brått og kunne vært forberedt bedre.
0 # Tempoet sank i siste vers, og da mistet låta kraft.
0 # Solopartiet var litt langt for meg.
1 # Sangeren burde finne seg en annen hobby.
1 # Bare folk uten smak hører på sånt.
1 # Gitaristen har teite sko, så låta er dårlig.
1 # Alle vet at denne sjangeren er søppel.`, hint: "Handler det om musikken, og kan noen bruke det til å bli bedre?" }
  ],
  V: { Q: 3.4, P: .8, B: .9, K: .5, Y: .8, S: 1.2 },
  X: [
    [3, 1, 5, (r, n) => { const t = r.av(TEKST7.filter(x => n >= x.fra && n <= x.til)), l = t.sp.filter(s => s[0] <= n), v = r.trekk(l.filter(s => s[0] >= n - 1), Math.min(3, l.filter(s => s[0] >= n - 1).length)), v2 = v.length < 3 ? [...v, ...r.trekk(l.filter(s => s[0] < n - 1), Math.min(3 - v.length, l.filter(s => s[0] < n - 1).length))] : v; return { passasje: { tittel: t.tittel, tekst: t.tekst }, deler: t.sp.filter(s => v2.includes(s)).map(s => ({ type: "valg", sp: s[1], svar: s[2], feil: s[3], losning: s[4], hint: "Finn stedet i teksten der det står noe om dette." })) }; }],
    [1.4, 2, 4, (r, n) => { const L = [
      ["Trykk på fagordene om musikk.", "Låta begynner i rolig [tempo], og [dynamikken] er svak. Så kommer et [crescendo] fram mot et stort [refreng] der alle hopper.", "Tempo er fart, dynamikk er styrke, crescendo er gradvis sterkere, og refrenget er delen som kommer igjen."],
      ["Trykk på fagordene om musikk.", "Jeg elsker [bassgangen] i starten. [Melodien] er litt trist, men [rytmen] er så dansbar at hele rommet smilte da [broen] kom.", "Bassgang, melodi, rytme og bro sier noe nøyaktig om musikken."],
      ["Trykk på ordene som viser hva skribenten *synes*.", "Konserten varte i en time. Lyset var [nydelig], men lyden var [altfor] sterk. De spilte ni låter, og den siste var [fantastisk].", "Ordene viser en vurdering. At konserten varte i en time og hadde ni låter, er fakta."],
      ["Trykk på ordene som viser hva skribenten *synes*.", "Albumet kom i mars og har ti låter. Åpningen er [uforglemmelig]. Resten er [litt] [kjedelig], for alle låtene har samme tempo.", "«For alle låtene har samme tempo» er begrunnelsen. Den kan vi sjekke."],
      ["Trykk på ordene som beskriver klangen.", "Stemmen er [hes] og [varm]. Gitaren bak er [skarp], og nederst ligger en [mørk] bass som så vidt høres i bilen til onkel.", "Hes, varm, skarp og mørk forteller hvordan lyden er."]
    ], x = r.av(L); return { type: "merk", sp: x[0], tekst: x[1], losning: x[2], hint: "Les hele teksten først. Prøv så ett ord om gangen." }; }],
    [2, 2, 5, skriv(`
2 # Skriv om setningen «Låta er bra» så leseren får vite hvordan låta låter. Velg en låt du kan. # Jeg har fortalt hvilke instrumenter eller stemmer vi hører|Jeg har fortalt hva som skjer i låta|Jeg har sagt hvorfor jeg liker den # «Nattbussen» begynner nesten som en vuggesang, med bare stemme og piano. Så kommer trommene i refrenget, og det blir som når bussen kjører ut av tunnelen og hele byen lyser. Jeg liker at den vokser så tydelig.
3 # Skriv tre forskjellige åpninger til en omtale av samme konsert: en midt i det som skjer, en med et spørsmål og en med noe overraskende. # Jeg har tre åpninger|De er tydelig forskjellige|Hver av dem gir lyst til å lese videre # 1. Lyset går, og tre hundre mennesker holder pusten. 2. Hva skjer når trommeslageren mister begge stikkene i første låt? 3. Kveldens beste øyeblikk varte i fire sekunder og var helt stille.
4 # Skriv en saklig kritikk av en oppdiktet konsert der noe gikk galt. Ta med én ting som var bra, og ett råd. # Jeg har skrevet noe som var bra|Jeg har forklart hva som ikke virket|Rådet kan brukes av bandet # Bandet hadde sterke melodier, og publikum sang med på den siste låta. Men de fire første låtene hadde samme tempo og samme oppbygning, så det ble lite forandring. Neste gang kan dere flytte den rolige låta til midten.
5 # Skriv en omtale på omtrent 60 ord der språket ligner på musikken du skriver om. # Jeg har valgt setninger som passer til musikken|Jeg har minst ett fagord|Leseren forstår hvordan låta låter # Tromme. Tromme. Bass. Så stopp. Låta vil ikke vente på noen. Gitaren hugger staccato, sangeren roper to ord om gangen, og før du har rukket å tenke, er refrenget over. Den varer i halvannet minutt. Den har dårlig tid. Det har jeg også, etterpå, når jeg løper til bussen med låta i kroppen.`)]
  ],
  rask: `
Kan sjekkes # fakta # mening|tolkning|vurdering
Hva noen synes # mening # fakta|kilde|sitat
Hvorfor du mener noe # begrunnelse # overskrift|tittel|sitat
De teksten er laget for # målgruppe # kilde|scene|band
Holder seg til saken # saklig # usaklig|personlig|tilfeldig
Lydprogram på nett # podkast # partitur|setliste|plakat
Tekst før konserten # programtekst # partitur|kvittering|manus
«Som regn på et tak» # sammenligning # fakta|kilde|overskrift
Vurderer en konsert # anmeldelse # besifring|metronom|formkart
Bilde av publikum # spør først # legg ut|send rundt|klipp bort`
});

}
