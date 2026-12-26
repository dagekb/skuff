/* Musikk, 7. trinn, tredje del (dans, roller og scene, og musikk og mennesker). Formatet står i OPPSKRIFT.md, tegningene og lydene i tegn/musikk.js, sanger.js, instrumenter.js og musikkliv.js, og planen i plan/musikk-7.js. */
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

const KNAVN = { klar: "stå klar", svikt: "svikt", hopp: "hopp", kruk: "kruk", snurr: "snurr", klapp: "klapp", tramp: "tramp", armer_opp: "armer opp", bue: "bue", strekk: "strekk", lav: "lav", hoy: "høy", steg: "steg til siden", spark: "spark", frys: "frys" };
const KB = Object.keys(KNAVN).filter(k => k !== "klar");
// Danser vi hører: [navn, stykket, det man leser, takten]
const DANS7 = {
  vals: ["vals", () => F.sangstykke("vals_maalselv", { takter: [1, 8] }), "Fele i 3/4 takt. Vi teller én, to, tre, én, to, tre, med mest vekt på én", "3/4"],
  polka: ["polka", () => F.sangstykke("polka_saltdal", { takter: [1, 8] }), "Trekkspill i 2/4 takt. Raskt og lett, med korte toner", "2/4"],
  swing: ["swing", () => ({ ...F.sangstykke("groove_swing"), gj: 4 }), "Ride-cymbal som svinger, og en kontrabass som går ett steg på hvert slag i 4/4", "4/4"],
  halling: ["halling", () => { const s = F.sangstykke("halling_orskog", { takter: [1, 8] }); return { bpm: s.bpm, spor: [s.spor[0], { n: "r:.25 " + "x ".repeat(15).trim(), i: "basstromme", s: .7 }] }; }, "Fele alene i 2/4 takt, med tydelige tramp på slagene", "2/4"],
  disko: ["disko", () => ({ ...F.sangstykke("groove_disco"), gj: 4 }), "Basstromme på alle fire slag og hi-hat mellom slagene, i 4/4", "4/4"]
};
const FASER7 = [
  ["lav og langsom, og til slutt høy og rask", () => ({ n: "p C3:2 E3:2 | mf G3 C4 E4 G4 | f C5:.5 E5:.5 G5:.5 E5:.5 C5:.5 E5:.5 G5:.5 E5:.5 | C6:4", i: "marimba", bpm: 108 }), "Først lange, dype og svake toner. Så blir de høyere, tettere og sterkere"],
  ["høy og rask, og til slutt lav og langsom", () => ({ n: "f G5:.5 E5:.5 C5:.5 E5:.5 G5:.5 E5:.5 C5:.5 E5:.5 | mf G4 E4 C4 G3 | p E3:2 C3:2 | C3:4", i: "marimba", bpm: 108 }), "Først lyse, raske og sterke toner. Så blir de dypere, lengre og svakere"],
  ["brå bevegelser og frys", () => ({ n: "f C5:.5 r:1.5 G4:.25 G4:.25 r:1.5 | C5:.5 E5:.5 r:3 | G4:.25 G4:.25 G4:.5 r:2 C5:.5 r:.5 | C5+E5+G5:.5 r:3.5", i: "xylofon", bpm: 108 }), "Korte, sterke toner med lange, stille pauser imellom"],
  ["glidende bevegelser uten stopp", () => ({ n: "p C4:2 D4 E4 | G4:2 E4:2 | F4:2 A4 G4 | E4:4", i: "cello", bpm: 76 }), "Lange, bundne toner på cello uten pauser"]
];
lag({
  id: "mu7-koreografi", kap: "Dans, roller og scene", navn: "Koreografi: komponer med kroppen", ikon: "🕺",
  om: "Tell åttere, bygg fraser og bruk rommet. Lag en dans til musikk, alene eller sammen med andre.",
  forklar: () => [
    { t: "Å lage dans heter å **koreografere**. Du velger bevegelser og rekkefølge, slik en komponist velger toner.\nAlle kropper kan danse: sittende, stående, med hele kroppen eller bare med hendene.", f: F.koreografi(["svikt", "klapp", "steg", "klapp", "snurr", "", "hopp", "frys"], { takt: "4/4", per: 4, tall: [1, 2, 3, 4, 5, 6, 7, 8], spor: [] }) },
    { t: "Dansere teller ofte til **åtte**. En **åtter** er to takter i 4/4. Fire åttere er åtte takter, og det er ofte ett vers eller ett refreng.\nHør og tell høyt: én, to, tre … åtte. Når begynner det på nytt?", f: F.lyd({ ...band("C | G | Am | F", { stil: "pop", i: "piano", bi: "elbass", tr: "pop", bpm: 112 }) }, { t: "Tell to åttere" }) },
    { t: "Du har fire ting å skru på:\n**Kropp:** Hvilke deler beveger seg?\n**Rom:** Høyt eller lavt? Hvilken retning? Hvor stort?\n**Tid:** Fort, sakte eller stopp?\n**Kraft:** Hardt og brått, eller mykt og glidende?\nTa én bevegelse, og gjør den på fire forskjellige måter.", f: F.koreografi(["lav", "hoy", "strekk", "frys"], { takt: "4/4", tall: ["1", "2", "3", "4"] }) },
    { t: "Dere kan danse **unisont** (alle likt), i **kanon** (samme bevegelser, men gruppe 2 begynner senere), i **speil** eller som **spørsmål og svar**.\nHer er en kanon der gruppe 2 begynner fire slag senere. Gruppe 2 gjør på 5–8 det gruppe 1 gjorde på 1–4.", f: F.tabell([["Slag", "1–4", "5–8", "9–12", "13–16"], ["**Gruppe 1**", "hopp", "klapp", "snurr", "frys"], ["**Gruppe 2**", "", "hopp", "klapp", "snurr"]]) },
    { t: "Lån fra tradisjonene, og si hvor du lånte. **Halling** er ofte solo, med svikt, kruk og kast. **Reinlender** og **vals** er pardanser med faste trinn. **Swing** ble til i Harlem i New York rundt 1928. **Breaking** har fire deler: toprock, footwork, power moves og freeze.", f: F.dansetrinn("reinlender", { del: [1], om: false }) },
    { t: "La musikken bestemme. Hva skjer i dansen når trommene forsvinner, når refrenget kommer, eller når det blir helt stille?\nHør, og kjenn etter: Vil kroppen gli eller hakke?", f: F.lyder([FASER7[3][1](), FASER7[2][1]()], { navn: ["Lytt 1", "Lytt 2"] }) },
    { t: "Dans er tett på andre. **Spør** før du tar på noen, og avtal hva som er greit. Et nei trenger ingen forklaring, og man kan ombestemme seg.\nVarm opp først, land mykt på bøyde knær, og øv på løft og kast bare sammen med en voksen som kan det." },
    { t: "**Prøv selv:** Velg en låt med tydelig puls. Lag fire bevegelser på to slag hver. Det er én åtter. Lag så en åtter til som er helt annerledes. Dans A, A, B, A. Film det, hvis dere er enige om det, og se om dere treffer på eneren." }
  ],
  Q: `
1 # Hva er en koreograf? # En som lager dans # En som lager kostymer|En som selger sko|En som spiller kor på piano # Koreografen velger bevegelser, rekkefølge og plassering.
1 # Hva betyr det at alle danser unisont? # At alle gjør det samme samtidig # At alle danser hver sin dans|At én danser og resten ser på|At ingen beveger seg # Det kan se veldig sterkt ut når mange gjør det.
1 # Hvor langt teller dansere ofte før de begynner på én igjen? # til åtte # til fem|til elleve|til tjue # Åtte slag er to takter i 4/4.
1 # Hva bør du gjøre før du tar noen i hånden i en dans? # Spørre om det er greit # Bestemme hvem som er best|Hoppe tre ganger|Telle til hundre # Alle bestemmer over sin egen kropp.
1 # Hva er en *freeze* i breaking? # En positur der danseren stopper helt # En dans på is|Det første trinnet i en breakingrunde|En pause der alle går hjem # Freezen er ofte et utropstegn på slutten.
2 # Hva er kanon i dans? # Gruppene gjør det samme, men begynner til ulik tid # Gruppene gjør helt forskjellige bevegelser til samme tid|Alle står stille til musikken er slutt|Den ene gruppa danser baklengs # Det virker på samme måte som når dere synger «Fader Jakob» i kanon.
2 # Hvor mange slag er to åttere? # 16 # 8|10|32 # 2 · 8 = 16 slag. Det er fire takter i 4/4.
2 # Hvilken norsk dans er kjent for svikt, kruk og kast? # halling # vals|swing|linjedans # Jenter, gutter, kvinner og menn danser halling.
2 # Hvor ble swingdansen lindy hop til? # i Harlem i New York # i Wien|i Hallingdal|i Buenos Aires i Argentina # Svarte ungdommer skapte dansen til storbandjazz rundt 1928.
2 # Hvilken takt går vals i? # 3/4 # 2/4|4/4|5/4 # Tell én, to, tre, og legg mest vekt på én.
2 # Hvordan står danserne i linjedans? # på rekker, og alle gjør de samme trinnene # to og to i ring, og alle bytter partner hele tiden|i én lang kø ut av døra|sittende på gulvet i ring # Man trenger ingen partner.
3 # Hva skjer hvis alle bevegelsene i dansen er store, raske og høye? # Ingen av dem skiller seg ut # Alle blir ekstra tydelige|Dansen blir kortere|Musikken blir svakere # Kontrast gjør at vi legger merke til ting. Sett inn noe lite og stille.
3 # Refrenget er sterkere enn verset. Hvordan kan dansen vise det? # Med større bevegelser og flere dansere # Med mindre bevegelser og færre dansere|Ved å danse verset om igjen|Ved å snu ryggen til hele låta # Kroppen kan gjøre musikken synlig.
3 # Hvorfor er det lurt å begynne en frase på slag 1? # Det er lett å høre og å finne tilbake til # Slag 1 er alltid det svakeste, så ingen ser feil|Slag 2, 3 og 4 kan ikke danses|Dommerne ser bare på slag 1 # Når dere kan det, kan dere gjerne bryte regelen med vilje.
3 # To dansere speiler hverandre ansikt til ansikt. Den ene strekker ut høyre arm. Hva gjør den andre? # Strekker ut venstre arm # Strekker ut høyre arm|Bøyer knærne|Snur seg helt rundt # Tenk på hvordan det er å stå foran et speil.
3 # Hva har breaking og halling til felles? # Danserne viser styrke og utfordrer hverandre # Begge må danses to og to med faste trinn|Begge går i 3/4 takt|Begge kommer fra Bronx på 1970-tallet # Begge har også lave trinn og kast som krever mye øving.
3 # Hva er forskjellen på tid og kraft i dans? # Tid er hvor fort, kraft er hvor hardt eller mykt # Tid er hvor hardt, kraft er hvor langt|Tid er musikken, kraft er lyset|Det er to ord for det samme # En langsom bevegelse kan være både hard og myk.
4 # Gruppe 2 begynner en åtter etter gruppe 1. Gruppe 1 er ferdig etter fire åttere. Når er gruppe 2 ferdig? # etter fem åttere # etter fire åttere|etter tre åttere|etter åtte åttere # Gruppe 2 trenger også fire åttere, men begynner én senere: 1 + 4 = 5.
4 # Musikken har en lang pause midt i. Hva er det mest spennende å gjøre? # Fryse og la publikum vente # Snakke høyt om noe annet|Gå av scenen og hente vann|Danse videre som om ingenting skjer hver gang # Stillhet i musikken blir sterkere når kroppen også blir stille.
4 # Dere låner trinn fra bhangra til en skoleforestilling. Hva er den beste måten å gjøre det på? # Lære om dansen og fortelle hvor den kommer fra # Kalle trinnene noe morsomt uten å nevne bhangra|Kle dere ut for å få folk til å le|Late som om dere har funnet på trinnene selv # Bhangra kommer fra Punjab i India og Pakistan. Å si hvor vi låner fra, viser respekt.
4 # En i gruppa danser i rullestol. Hva er den beste løsningen? # Lage koreografien sammen ut fra det alle kan # La hen sitte på siden og klappe|La hen passe på musikken i stedet|Lage en egen dans til hen, som vises etterpå # Hjul, armer, blikk og retning er også dans. Lag bevegelser som alle kan gjøre på sin måte.
4 # Hva er fordelen med å forandre formasjon fra rekke til ring midt i dansen? # Publikum ser gruppa på en ny måte # Musikken må begynne på nytt|Danserne slipper å telle|Det blir lettere å huske teksten # Rommet er et av verktøyene til koreografen.
5 # Dere skal vise «å bli holdt utenfor» uten ord. Hva er det sterkeste valget? # Gruppa danser unisont mens én beveger seg i utakt # Alle hopper så høyt de kan gjennom hele musikken|Alle går av scenen hver sin vei|Gruppa roper hva dansen handler om # Når de andre er helt like, blir den ene veldig synlig.
5 # Noen filmer dansen og vil legge den ut. Én i gruppa sier nei. Hva gjør dere? # Lar være, eller lager et klipp uten den personen # Stemmer over det, så flertallet bestemmer|Legger den ut uten lyd, for da er det greit|Venter en uke og legger den ut likevel # Alle må si ja til at de vises. Et flertall kan ikke bestemme over bildet av én person.
5 # Hvordan kan dere vise tradisjon og nåtid i samme dans? # Begynne med hallingsvikt og la den gli over i breaking # Danse halling i halvparten av salen uten musikk|Fortelle om tradisjonen og la være å danse|Bytte sko midt i dansen # Begge dansene er nær gulvet og har svikt, så overgangen kan bli naturlig.`,
  P: `
1 # Man kan danse sittende # Man må stå for å danse
1 # En åtter er åtte slag # En åtter er åtte dansere
2 # I kanon begynner gruppene til ulik tid # I kanon må alle begynne samtidig
2 # Vals går i tre # Vals går i to
3 # Å stå helt stille kan være en del av dansen # Dansen er ødelagt hvis noen står stille
3 # Både gutter og jenter danser halling # Halling er bare for gutter
4 # Det er lov å ombestemme seg om berøring i en dans # Har man sagt ja én gang, gjelder det hele året
4 # Kontrast mellom stort og lite gjør dansen tydeligere # Alle bevegelser bør være like store
5 # En dans kan handle om noe alvorlig # Dans kan bare være til underholdning`,
  B: `
1 # koreograf # en som lager dans
1 # unisont # alle gjør det samme samtidig
2 # åtter # åtte slag, altså to takter i 4/4
2 # svikt # kroppen gynger ned og opp i knærne
2 # formasjon # hvordan danserne er plassert i rommet
2 # frase # en gruppe bevegelser som hører sammen
3 # kanon # samme bevegelser, men grupper begynner til ulik tid
3 # nivå # om bevegelsen er lav, middels eller høy
3 # toprock # stående trinn i breaking
4 # improvisasjon # å finne på bevegelsene mens man danser`,
  K: `
2 # Dere skal lage en dans. Sett arbeidet i en god rekkefølge. # Hør på musikken og tell åttere|Prøv ut mange bevegelser|Velg de beste og sett dem i rekkefølge|Øv til alle treffer på eneren|Vis dansen for noen # Lytt, utforsk, velg, øv og vis.
3 # Sett delene av en breaking-runde i en vanlig rekkefølge. # toprock (stående trinn)|footwork (trinn på gulvet)|power moves (snurr med stor fart)|freeze (stopp i en positur) # Rekkefølgen kan varieres, men mange avslutter med en freeze.`,
  Y: `
1 # Den som lager dans, heter [koreograf|dirigent|produsent]. Dansere teller ofte til [åtte|elleve|tre]. # Én åtter er to takter i 4/4.
2 # Vals danses i [3/4|2/4|4/4], og polka danses i [2/4|3/4|5/4]. # Tell mens du hører.
3 # Når alle gjør likt samtidig, er det [unisont|kanon|solo]. Når gruppe 2 kommer etter med det samme, er det [kanon|unisont|speil]. # Ordene brukes også om sang.
4 # Kropp, rom, tid og [kraft|penger|noter] er verktøyene til koreografen. Høyt og lavt handler om [rom|tid|lyd]. # Prøv å forandre én ting om gangen.`,
  S: [
    { n: [1, 3], sp: "Er bevegelsen på lavt eller høyt nivå?", k: ["Lavt nivå", "Høyt nivå"], t: `0 # sitte på huk
0 # rulle på gulvet
0 # krabbe
0 # ligge i en freeze
1 # hoppe
1 # stå på tå med armene opp
1 # løfte noen
1 # strekke seg mot taket`, hint: "Er kroppen nær gulvet eller nær taket?" },
    { n: [3, 5], sp: "Hvilket verktøy har koreografen brukt?", k: ["Rom", "Tid", "Kraft"], t: `0 # Danserne går fra rekke til ring
0 # Alle går ned på gulvet
0 # Dansen flytter seg mot venstre
1 # Samme trinn i halvt tempo
1 # Alle fryser i fire slag
1 # Stegene kommer plutselig dobbelt så tett
2 # Armen slår hardt i stedet for å gli
2 # Bevegelsene blir myke som røyk
2 # Trampene blir tunge`, antall: 6, hint: "Hvor? Når og hvor fort? Hvor hardt eller mykt?" }
  ],
  V: { Q: 3, P: .6, B: .7, K: .5, Y: .7, S: .8 },
  X: [
    // Mønsteret i koreografien
    [2.4, 1, 4, (r, n) => { const [a, b, c, d] = r.trekk(KB, 4), m = n < 3 ? r.av([[a, b, a, b, a, b, a, b], [a, a, b, b, a, a, b, b], [a, b, b, a, a, b, b, a]]) : r.av([[a, b, c, b, a, b, c, b], [a, b, c, c, a, b, c, c], [a, b, c, a, b, c, a, b], [a, a, b, c, a, a, b, c]]), i = r.hel(n < 3 ? 4 : 5, 7), sv = m[i], l = m.map((x, k) => k === i ? "" : x), fl = [...new Set([...m.filter(x => x !== sv), d])]; return { type: "valg", sp: "Koreografien følger et mønster. Hvilken bevegelse mangler?", fig: F.koreografi(l, { takt: "4/4", per: 4, tall: [1, 2, 3, 4, 5, 6, 7, 8] }), svar: KNAVN[sv], feil: r.trekk(fl, Math.min(3, fl.length)).map(k => KNAVN[k]), losning: `Mønsteret er ${m.map(k => KNAVN[k]).join(", ")}. På ${i + 1} kommer ${KNAVN[sv]}.`, hint: "Si bevegelsene høyt mens du teller. Hvor begynner mønsteret på nytt?" }; }],
    // Kanon
    [1.8, 3, 5, (r, n) => { const m = r.trekk(KB, 8), av = r.av(n < 4 ? [4] : [2, 4]), i = r.hel(av + 1, 8), sv = m[i - 1 - av]; return { type: "valg", sp: `To grupper danser i kanon. Gruppe 1 følger bildet. Gruppe 2 begynner ${av} slag senere. Hva gjør gruppe 2 når gruppe 1 er på **${i}**?`, fig: F.koreografi(m, { takt: "4/4", per: 4, tall: [1, 2, 3, 4, 5, 6, 7, 8] }), svar: KNAVN[sv], feil: [KNAVN[m[i - 1]], ...r.trekk(m.filter(x => x !== sv && x !== m[i - 1]), 2).map(k => KNAVN[k])], hvis: { [KNAVN[m[i - 1]]]: `Det er det gruppe 1 gjør på ${i}. Gruppe 2 ligger ${av} slag etter.` }, losning: `Gruppe 2 ligger ${av} slag etter: ${i} − ${av} = ${i - av}. På ${i - av} er bevegelsen ${KNAVN[sv]}.`, hint: "Trekk fra det antallet slag gruppe 2 ligger etter." }; }],
    // Åttere og takter
    [2, 1, 5, (r, n) => { const v = n < 3 ? r.hel(1, 2) : r.hel(2, 5); if (v === 1) { const a = r.hel(2, 6); return { type: "tall", sp: `Dere har laget ${a} åttere. Hvor mange slag er det?`, svar: a * 8, enhet: "slag", losning: `${a} · 8 = ${a * 8} slag.`, hint: "Én åtter er åtte slag." }; } if (v === 2) { const t = r.av([4, 8, 12, 16, 24]); return { type: "tall", sp: `Refrenget er ${t} takter i 4/4. Hvor mange åttere må dere lage?`, svar: t / 2, enhet: "åttere", losning: `En åtter er to takter. ${t} : 2 = ${t / 2} åttere.`, hint: "Hvor mange takter er åtte slag i 4/4?" }; } if (v === 3) { const t = r.av([8, 16, 24]), o = t / 2, k = r.hel(1, o - 1); return { type: "tall", sp: `Verset er ${t} takter i 4/4. Dere har laget ${k} ${k === 1 ? "åtter" : "åttere"}. Hvor mange mangler?`, svar: o - k, enhet: "åttere", losning: `${t} takter er ${t} : 2 = ${o} åttere. ${o} − ${k} = ${o - k}.`, hint: "Regn om taktene til åttere først." }; } if (v === 4) { const b = r.av([96, 120]), a = b === 96 ? r.av([4, 8]) : r.av([2, 4, 8]), s = a * 8 * 60 / b; return { type: "tall", sp: `Dansen er ${a} åttere, og musikken går i ${b} slag i minuttet. Hvor mange sekunder varer dansen?`, svar: s, enhet: "sekunder", losning: `${a} · 8 = ${a * 8} slag. ${a * 8} · 60 : ${b} = ${tall(s)} sekunder.`, hint: "Finn antall slag. Hvor mange slag går det på ett sekund?" }; } const s = r.hel(9, 31), q = (s - 1) % 8 + 1, o = Math.floor((s - 1) / 8) + 1; return { type: "tall", sp: `Dere teller åttere: 1 til 8, og så på nytt. Hvilket tall sier dere på slag nummer ${s} i låta?`, svar: q, losning: `${o - 1 ? `De første ${(o - 1) * 8} slagene er ${o === 2 ? "én hel åtter" : `${o - 1} hele åttere`}. ` : ""}${s} − ${(o - 1) * 8} = ${q}.`, hint: "Trekk fra 8 til du får et tall fra 1 til 8." }; }],
    // Hvilken dans hører du?
    [2, 1, 4, (r, n) => { const kn = Object.keys(DANS7), k = r.av(kn), f = r.trekk(kn.filter(x => x !== k && DANS7[x][3] !== DANS7[k][3]), 2); return hvilken(r, n > 2 && k === "vals" ? "Hvilken musikk går i 3/4, så du kan danse vals?" : `Hvilken musikk passer til ${DANS7[k][0]}?`, [k, ...f].map(x => [DANS7[x][1](), DANS7[x][2]]), { hint: "Finn pulsen, og tell hvor mange slag det er i hver gruppe.", losning: `Der hører vi ${DANS7[k][2].replace(/^./, c => c.toLowerCase())}.` }); }],
    // Musikk til bevegelse
    [1.6, 2, 5, (r, n) => { const l = r.trekk(FASER7, 3); return hvilken(r, `Dansen er beskrevet slik: **${l[0][0]}**. Hvilken musikk passer best?`, l.map(x => [x[1](), x[2]]), { hint: "Tenk på nivå, fart og kraft. Hvordan høres det ut?", losning: `Der hører vi dette: ${pkt(l[0][2].replace(/^./, c => c.toLowerCase()))}` }); }],
    // Klapp rytmen til dansen
    [1.8, 2, 5, (r, n) => { const P7 = { 2: [["x x x:2 x x x:2", "steg, steg, stå. Steg, steg, stå"], ["x:2 x x x:2 x x", "langt, kort, kort. Langt, kort, kort"]], 3: [["x x x:.5 x:.5 x x x x:.5 x:.5 x", "steg, steg, tripp-tripp, steg to ganger"], ["x x:.5 x:.5 x x x x:.5 x:.5 x:2", "steg, tripp-tripp, steg, steg, steg, tripp-tripp, stå"]], 4: [["x:1.5 x:.5 x x x:1.5 x:.5 x:2", "langt, kort, steg, steg. Langt, kort, stå"], ["x:.5 x:.5 x x:.5 x:.5 x x x x:2", "tripp-tripp, steg, tripp-tripp, steg, steg, steg, stå"]], 5: [["x:1.5 x:1.5 x x:1.5 x:1.5 x", "langt, langt, kort. Langt, langt, kort"], ["x:.5 x x:.5 x x x:.5 x x:.5 x:2", "kort, lang, kort, steg, steg. Kort, lang, kort, stå"]] }[n], x = r.av(P7), b = r.av([92, 100, 108]); return { type: "taktslag", sp: `Trinnene i dansen har denne rytmen: ${x[1]}. Slå den på knappen.`, svar: x[0], takt: "4/4", bpm: b, ...(n > 4 ? { skjul: false } : {}), losning: "Tell åtteren høyt mens du slår: én, to, tre, fire, fem, seks, sju, åtte.", hint: "Hør først. Gjør så trinnene med føttene mens du sitter, og slå samtidig." }; }],
    [1.2, 3, 5, skriv(`
3 # Skriv en koreografi på to åttere, så en annen kan danse den. Skriv hva som skjer på hvert tall. # Jeg har skrevet hva som skjer på 1 til 8, to ganger|Den andre åtteren er annerledes|En annen kan forstå det uten å spørre # Åtter A: På 1 og 2 går jeg to steg til høyre. På 3 klapper jeg, og på 4 er jeg stille. På 5 og 6 går jeg to steg til venstre, og på 7 og 8 snurrer jeg rundt. Åtter B: På 1–4 går jeg sakte ned på huk. På 5–7 reiser jeg meg fort, og på 8 fryser jeg med armene ut.
5 # Lag ideen til en dans som viser hvordan det er å begynne på ny skole. Skriv hva danserne gjør, og hvorfor. # Jeg har skrevet hva vi ser på scenen|Jeg har brukt rom, tid eller kraft|Jeg har forklart hva det betyr # Fem dansere står i en tett ring med ryggen ut og gjør små, raske bevegelser unisont. Én kommer inn sakte og prøver å følge, men er et slag for sent. Så gjør én i ringen den samme langsomme bevegelsen. Ringen åpner seg. Det viser at det ofte bare trengs én som ser deg.`)]
  ],
  rask: `
Lager dans # koreograf # dirigent|produsent|tekniker
Slag i en åtter # 8 # 4|16|2
Takter i en åtter (4/4) # 2 # 4|8|1
Alle gjør likt # unisont # kanon|solo|battle
Slag i 4 åttere # 32 # 16|24|40
Takten i vals # 3/4 # 2/4|4/4|6/4
Stopp i en positur # freeze # toprock|svikt|frase
Gynge i knærne # svikt # kruk|kast|kanon
Lindy hop kommer fra # Harlem # Wien|Bronx|Chicago
Høyt og lavt # nivå # tempo|kraft|takt`
});

// Tenkte musikkvideoer og tekster med spørsmål: [grad, spørsmål, svar, [feil], forklaring]
const VIDEO7 = [
  { fra: 1, til: 4, tittel: "Video 1: «Motorvei»", tekst: "*En tenkt musikkvideo*\n\nEn mannlig artist kjører en dyr bil. Kameraet viser ansiktet hans mens han synger rett til oss.\n\nI baksetet sitter tre kvinner. De synger ikke og sier ingenting. Kameraet viser mest klærne og kroppene deres, og nesten aldri ansiktene. Vi får ikke vite hva de heter.\n\nMot slutten går artisten inn på en scene. Kvinnene står bak og ser på ham.", sp: [
    [1, "Hvem synger i videoen?", "den mannlige artisten", ["de tre kvinnene", "kameraet", "publikum"], "De tre kvinnene synger ikke."],
    [2, "Hvem får vi bli kjent med?", "bare artisten", ["bare kvinnene", "alle fire like godt", "sjåføren i bilen bak"], "Vi ser ansiktet hans og hører stemmen hans. De andre har ikke engang navn."],
    [2, "Hvordan viser kameraet kvinnene?", "mest som klær og kropp", ["mest som musikere", "mest som venner han snakker med", "mest som artister"], "Ansiktene deres vises nesten aldri."],
    [3, "Hva slags rolle har kvinnene i historien?", "De er pynt og gjør ingenting selv", ["De bestemmer hvor bilen skal", "De har skrevet sangen", "De redder artisten"], "Når noen bare er der for å bli sett på, blir de fremstilt som ting og ikke som personer."],
    [4, "Hvilken forandring ville gjort mest med fremstillingen?", "At kvinnene spiller i bandet og får navn", ["At bilen får en annen farge", "At det er fem kvinner i stedet for tre", "At videoen vises i svart-hvitt"], "Da er de med og skaper noe selv."]] },
  { fra: 2, til: 5, tittel: "Video 2: «Byttedag»", tekst: "*En tenkt musikkvideo*\n\nVideoen begynner i et øvingsrom. En jente sitter bak trommesettet, en gutt spiller harpe, og en person vi ikke får vite kjønnet til, skrur på miksebordet.\n\nDe krangler om hvor fort refrenget skal gå. Alle får si noe, og til slutt prøver de alle forslagene.\n\nSå hører vi refrenget. Teksten sier at man ikke trenger å passe i en eske for å passe sammen. Ingen kommenterer hvem som spiller hva.", sp: [
    [2, "Hvem bestemmer hvor fort refrenget skal gå?", "De finner ut av det sammen", ["Jenta bestemmer alene", "Gutten bestemmer alene", "Publikum bestemmer"], "Alle får si noe, og de prøver alle forslagene."],
    [3, "Hvilken forventning bryter videoen med?", "at noen instrumenter er for gutter og andre for jenter", ["at trommer er høyere enn harpe", "at man må øve før en konsert", "at refrenget kommer etter verset"], "En jente på trommer og en gutt på harpe er helt vanlig, men vi ser det sjeldnere i videoer."],
    [4, "Hvorfor kan det være et sterkt virkemiddel at ingen kommenterer hvem som spiller hva?", "Det viser at det er helt vanlig", ["Det viser at de ikke er venner", "Det gjør at vi ikke hører musikken", "Det viser at videoen ikke er ferdig"], "Noen ganger endrer vi mest ved å vise noe som en selvfølge."],
    [4, "Hva betyr trolig setningen om å passe i en eske?", "Man trenger ikke være slik andre forventer", ["Man må rydde i øvingsrommet", "Instrumentene må pakkes ned", "Bandet skal flytte"], "Esken er et bilde på faste forventninger."],
    [5, "Noen sier at videoen er «for snill». Hvilket råd ville gjort den mer interessant uten å miste budskapet?", "Vise hva hver av dem drømmer om", ["La én av dem bli ledd ut av resten", "Skrive budskapet på skjermen hele tiden", "Fjerne musikken"], "Når vi blir kjent med folk, bryr vi oss om dem."]] },
  { fra: 3, til: 5, tittel: "To kjærlighetssanger", tekst: "*Beskrivelser av to tenkte sanger*\n\n**Sang A** handler om en gutt som må være tøff. Han gråter ikke, sier teksten, for det gjør ikke gutter. Jenta i sangen venter hjemme på at han skal ringe.\n\n**Sang B** handler om to som møtes på en konsert. Den som synger, sier bare «jeg» og «du». Vi får ikke vite kjønnet til noen av dem. Begge er redde for å si det først, og til slutt gjør de det samtidig.", sp: [
    [3, "Hvilken forventning til gutter finner vi i sang A?", "at de skal skjule følelser", ["at de skal synge høyt", "at de skal gå på konsert", "at de skal vente ved telefonen"], "«Det gjør ikke gutter» er en stereotypi. Alle kan gråte."],
    [3, "Hvilken rolle får jenta i sang A?", "en som venter", ["en som bestemmer", "en som reiser", "en som synger"], "Hun gjør ingenting selv. Det kalles en passiv rolle."],
    [4, "Hva gjør ordene «jeg» og «du» med sang B?", "Flere kan kjenne seg igjen", ["Sangen blir lettere å danse til", "Vi får vite hva de heter", "Sangen må synges av to"], "Sangen kan handle om to av samme kjønn eller ulikt kjønn. Lytteren fyller inn selv."],
    [5, "Hvordan kan sang A skrives om uten å miste spenningen?", "La begge vise at de er redde og ta et valg", ["Gjøre gutten enda tøffere", "La jenta vente dobbelt så lenge", "Ta bort refrenget"], "Når begge handler, blir det en historie om to mennesker."]] }
];
const pst = (l, o = {}) => F.soyler(l, { over: true, ...o });
lag({
  id: "mu7-roller", kap: "Dans, roller og scene", navn: "Roller: hvem får være hva?", ikon: "🎭",
  om: "Tekster, videoer og scener viser oss bilder av kjønn, kropp og kjærlighet. Lær å se hvordan bildene lages.",
  forklar: () => [
    { t: "Tenk på ordet *trommeslager*. Hvem så du for deg?\nTenk på *harpist*. Hvem kom nå?\nHjernen lager raske bilder av folk. Når et slikt bilde blir en fast forventning til en hel gruppe, kalles det en **stereotypi**." },
    { t: "En **kjønnsrolle** er forventninger til hvordan noen skal være, bare på grunn av kjønn. Den kan handle om hva man spiller, hvordan man danser, og hvem man kan bli forelsket i.\nForventninger er laget av mennesker. Derfor kan de også forandres.", f: F.instrument("harpe", { b: 130 }) + F.instrument("trommesett", { b: 180 }) },
    /* TONO: 22,1 % kvinner 31.12.2025. Teknikere: 7 % (Telemarksforsking 2022). Jazzstudenter: fra 16 til 36 % på 20 år (Norsk jazzforum 2025). Samlet på balansekunst.no/statistikk. Ses over én gang i året. */
    { t: "Vi kan undersøke det med tall. Slik var andelen kvinner blant medlemmene i **TONO** (organisasjonen for dem som lager musikk), blant **lyd- og lysteknikere** og blant **jazzstudenter** i Norge.\nTallene er fra ulike år (2022–2025) og måles ulikt. De skiller bare mellom kvinner og menn, men de viser at noen roller fortsatt er skjevt fordelt.", f: pst([["TONO", 22], ["teknikere", 7], ["jazz", 36]], { alt: "Søylediagram over andelen kvinner i prosent: TONO 22, teknikere 7, jazzstudenter 36" }) },
    { t: "En musikkvideo er **iscenesatt**. Noen har valgt klær, lys, kamera og hvem som får snakke, og mange bilder er redigert.\nNoen videoer bruker kropp og flørt for å få oppmerksomhet. Det er lov å spørre hvorfor. Still fire spørsmål:\n**Hvem ser vi mest av? Hvem bestemmer? Hvem snakker? Hva om rollene var byttet?**" },
    { t: "**Seksualitet** handler blant annet om hvem man kan bli forelsket i og tiltrukket av. Lenge handlet de fleste kjente kjærlighetssanger om en mann og en kvinne. I dag finnes det mange sanger om forelskelse mellom to av samme kjønn, og sanger som lar det stå åpent.\n**Diskoen** på 1970-tallet vokste blant annet fram på klubber der skeive og svarte kunne danse trygt.", f: F.bilde("disco", { maks: 340, navn: ["kule", "dj", "dansere"] }) },
    { t: "Folk har alltid brutt med forventningene. **Pauline Hall** (1890–1969) ble en av de viktigste komponistene i Norge i en tid da mange tvilte på at kvinner kunne komponere. **Sister Rosetta Tharpe** spilte elgitar og sang gospel, og mange rockere lærte av henne." },
    { t: "I pardans kaller vi rollene **fører** og **følger**. Hvem som helst kan være hva som helst, og man kan bytte midt i dansen. Halling, ballett og breaking er for alle som har lyst." },
    { t: "**Prøv selv:** Velg en musikkvideo du har lov til å se, og se den uten lyd. Tell hvem som får synge, spille, snakke og se inn i kameraet. Bruk de fire spørsmålene. Hva ville du gjort annerledes hvis det var din video?" }
  ],
  Q: `
1 # Hva er en stereotypi? # En fast og forenklet forestilling om en gruppe # Et anlegg med to høyttalere|En sang med to stemmer|En dans for fire personer # «Alle som spiller harpe, er rolige» er en stereotypi.
1 # Hvem kan spille trommer? # alle som har lyst # bare gutter|bare voksne|bare de som er sterke # Ingen instrumenter hører til ett kjønn.
1 # Hva betyr det at en musikkvideo er iscenesatt? # Noen har planlagt hva vi skal se # Den er tatt opp av en tilfeldig tilskuer|Den viser alltid sannheten|Den er filmet i et teater # Klær, lys, steder og bevegelser er valg.
1 # Hvem kan danse halling? # alle # bare menn|bare folk fra Hallingdal|bare de som er over 18 år # Både jenter, gutter, kvinner og menn danser halling.
2 # Hva er en kjønnsrolle? # Forventninger til hvordan noen skal være på grunn av kjønn # En rolle i et teaterstykke om gamle dager|Navnet på instrumentet du spiller|En regel om hvem som får gå på konsert # Slike forventninger forandrer seg fra tid til tid og sted til sted.
2 # Hva kaller vi rollene i pardans i dag? # fører og følger # sjef og hjelper|første og siste|solist og kor # Hvem som helst kan ha begge rollene.
2 # Hvem var Pauline Hall? # en norsk komponist # en amerikansk trommeslager|en britisk rapper|en tysk pianofabrikk # Hun var en viktig person i norsk musikkliv på 1900-tallet.
2 # Hva spilte Sister Rosetta Tharpe? # elgitar # tuba|harpe|orgel # Hun sang gospel og ble et forbilde for mange rockemusikere.
2 # Hva betyr det at en person i en video er passiv? # Hen gjør ingenting selv i historien # Hen er den som bestemmer mest|Hen synger refrenget|Hen spiller et stille instrument # En aktiv person tar valg og får noe til å skje.
2 # Hvilket spørsmål hjelper deg å undersøke en musikkvideo? # Hvem får snakke og bestemme? # Hvor mange venner har artisten?|Hva kostet mobilen du ser på?|Hvilken dag er det i dag? # Spør også hvem vi ser mest av, og hva som ville skjedd om rollene var byttet.
3 # Hvorfor kan det bety noe hvem barn ser på scenen? # Vi får ideer om hva vi selv kan bli # Barn husker bare det de ser på en scene|Artister må ha med barn i publikum|Det bestemmer hvilken stemme barnet får # Forbilder gjør at flere tenker: «Det kan jeg også.»
3 # En sang bruker bare «jeg» og «du» om to som er forelsket. Hva kan det føre til? # Mange kan kjenne seg igjen # Sangen blir forbudt på radio|Ingen forstår hva den handler om|Sangen må få nye noter # Da sier ikke teksten noe om kjønnet til de to.
3 # En låt sier at gutter ikke gråter. Hva er det beste å si om teksten? # Den gjentar en stereotypi # Den forteller et vitenskapelig faktum|Den er skrevet av en gutt|Den handler om vann # Alle mennesker kan gråte. Teksten kan ha vært ment ironisk, så det er lurt å høre hele.
3 # Hvorfor er bilder av artister ofte annerledes enn virkeligheten? # De er planlagt, belyst og redigert # Artister har helt andre kropper enn andre|Kameraet lager alltid folk høyere|Artister lever i en annen tid # Det er greit å like bildene, men ikke mål deg selv mot dem.
3 # Hvorfor var mange diskoklubber på 1970-tallet viktige for skeive? # De kunne danse med dem de ville # Klubbene var de eneste stedene med musikk|Alle måtte danse alene der|Musikken var bare laget for å lyttes til # Mange steder ellers risikerte de å bli kastet ut eller plaget.
4 # 7 prosent av lyd- og lysteknikerne var kvinner i 2022. Hvilken forklaring er *ikke* rimelig? # Kvinner hører dårligere enn menn # Få forbilder i yrket|Man blir anbefalt av folk man kjenner fra før|Forventninger om hvem som liker teknikk # Det finnes ingen grunn til å tro at hørselen er årsaken. Forbilder, nettverk og forventninger blir ofte nevnt.
4 # En kritiker skriver mest om klærne til en kvinnelig artist og mest om gitarspillet til en mannlig. Hva er problemet? # De blir vurdert etter ulike ting # Klær har aldri noe å si i musikk|Gitarspill er vanskelig å beskrive|Kritikeren har glemt å skrive om lyset # Prøv å bytte navnene i teksten. Høres den rar ut da, har du funnet en forskjell.
4 # Hvordan kan du teste om en omtale bygger på en stereotypi? # Bytte kjønnet i teksten og se om den virker rar # Telle hvor mange ord den har|Sjekke om den har en overskrift|Lese den baklengs # Byttetesten er enkel og avslører mye.
4 # I høyere jazzutdanning økte andelen kvinner fra 16 til 36 prosent på 20 år. Hva viser det? # At slike mønstre kan forandre seg # At jazz ble lettere å spille|At alle orkestre nå er like store|At menn sluttet å spille jazz # Tallene forteller at det skjer noe, men ikke alene hvorfor.
4 # En artist sier: «Jeg har selv valgt å kle meg slik i videoen.» Hva er mest rettferdig å gjøre? # Høre på artisten og likevel spørre hva bildene gjør # Si at ingen har lov til å mene noe da|Bestemme at artisten tar feil|Slutte å se på musikkvideoer # Den som bestemmer over seg selv, fortjener respekt. Samtidig kan vi snakke om hvordan bilder virker på dem som ser.
5 # En festival har 30 artister, og 6 av dem er kvinner. Ledelsen sier: «Vi velger bare etter kvalitet.» Hva er et godt spørsmål? # Hvem leter dere blant, og hvem er med og velger? # Hvorfor er det ikke flere trommer på scenen?|Hvilken artist har de fineste klærne?|Kan dere spille litt lavere neste år? # Kvalitet må noen oppdage først. Derfor er det viktig hvem som leter, og hvor.
5 # Hvorfor er det ikke nok å bytte ut alle menn i en video med kvinner for å bryte en stereotypi? # Rollene kan være like trange som før # Da blir videoen for kort|Kvinner kan ikke spille samme musikk|Seerne merker aldri forskjellen # Det som betyr noe, er om personene får være hele mennesker med egne valg.
5 # To elever er uenige om en musikkvideo er støtende. Hva er det beste neste steget? # Se på konkrete bilder og spørre hva de gjør # La den som roper høyest, bestemme|Bli enige om aldri å snakke om den|Spørre hvor mange som har sett den # Når dere peker på det samme i videoen, blir det lettere å forstå hverandre.`,
  P: `
1 # Alle instrumenter er for alle # Fløyte passer best for jenter
1 # Bilder i en musikkvideo er planlagt # En musikkvideo viser alltid hvordan artisten har det hjemme
2 # Kjønnsroller kan forandre seg over tid # Kjønnsroller har alltid vært helt like
2 # Kvinner har komponert musikk i mange hundre år # Ingen kvinner komponerte før år 2000
3 # Sanger om forelskelse kan handle om to av samme kjønn # Sanger om kjærlighet handler alltid om en mann og en kvinne
3 # En stereotypi kan være feil om den enkelte # En stereotypi passer på alle i gruppa
4 # Tall kan vise at noe er skjevt fordelt # Tall forteller alltid hvorfor noe er skjevt fordelt
4 # Man kan like en låt og samtidig være kritisk til videoen # Liker man låta, må man like alt i videoen
5 # Forbilder kan gjøre at flere tør å prøve # Hvem vi ser på scenen, betyr ingenting for noen`,
  B: `
1 # stereotypi # fast og forenklet forestilling om en gruppe
1 # forbilde # en du ser opp til og lærer av
2 # kjønnsrolle # forventninger som følger med kjønn
2 # iscenesatt # planlagt slik at det skal se ut på en bestemt måte
2 # fører og følger # de to rollene i en pardans
3 # aktiv rolle # personen tar valg og får noe til å skje
3 # passiv rolle # personen gjør ingenting selv
3 # fremstilling # måten noen eller noe blir vist på
4 # likestilling # at alle har like rettigheter og muligheter
4 # byttetesten # å bytte kjønnet og se om teksten virker rar`,
  K: `
3 # Du skal undersøke en musikkvideo. Sett arbeidet i en god rekkefølge. # Se hele videoen én gang|Se den uten lyd og noter det du ser|Bruk de fire spørsmålene|Forklar hva bildene gjør med oss|Fortell hva du mener, og begrunn det # Beskriv før du tolker, og tolk før du vurderer.`,
  Y: `
1 # En fast forestilling om en hel gruppe heter en [stereotypi|akkord|formasjon]. Instrumenter er for [alle|gutter|jenter]. # Folk er forskjellige.
2 # Musikkvideoer er [iscenesatt|tilfeldige|levende]. Noen har [valgt|glemt|malt] hva vi skal se. # Det gjelder også bildene på plateomslag og plakater.
3 # En person som bare står og blir sett på, har en [passiv|aktiv|musikalsk] rolle. En som tar valg, har en [aktiv|passiv|stille] rolle. # Se etter hvem som får noe til å skje.
4 # For å avsløre en stereotypi kan du [bytte|telle|synge] kjønnet i teksten. Virker den [rar|lang|gammel] da, har du funnet noe. # Det kalles byttetesten.`,
  S: [
    { n: [1, 4], sp: "Er setningen en stereotypi, eller er den en beskrivelse av én person?", k: ["Stereotypi", "Beskrivelse av én"], t: `0 # Gutter kan ikke danse ballett.
0 # Jenter spiller alltid fløyte.
0 # Rockere er sinte.
0 # Menn gråter ikke av musikk.
0 # Folk som liker opera, er gamle.
0 # Jenter er ikke interessert i teknikk.
1 # Broren min danser ballett tre dager i uka.
1 # Hun som spiller trommer i bandet, heter Ida.
1 # Naboen min ble rørt av konserten.
1 # Søskenbarnet mitt på ti år elsker opera.
1 # Læreren vår skrur lyd på festivaler.`, antall: 6, hint: "Handler det om alle i en gruppe, eller om ett menneske?" },
    { n: [3, 5], sp: "Tenkte videoer: Har personen en aktiv eller en passiv rolle?", k: ["Aktiv", "Passiv"], t: `0 # Hun stopper musikken og foreslår noe nytt.
0 # Han skriver teksten ferdig på bussen.
0 # Hen løper ut og henter hjelp.
0 # Hun ser inn i kameraet og forteller historien sin.
1 # Han står ved siden av bilen og ser pen ut.
1 # Hun venter på at noen skal ringe.
1 # Hen blir filmet bakfra uten å si noe.
1 # Han blir båret inn og ut av bildet.`, hint: "Får personen noe til å skje?" }
  ],
  V: { Q: 3.6, P: .9, B: .9, K: .3, Y: .8, S: 1.4 },
  X: [
    [2.8, 1, 5, (r, n) => { const t = r.av(VIDEO7.filter(x => n >= x.fra && n <= x.til)), l = t.sp.filter(s => s[0] <= n), v = l.length <= 3 ? l : r.trekk(l, 3); return { passasje: { tittel: t.tittel, tekst: t.tekst }, deler: t.sp.filter(s => v.includes(s)).map(s => ({ type: "valg", sp: s[1], svar: s[2], feil: s[3], losning: s[4], hint: "Finn stedet i teksten. Hvem gjør noe, og hvem blir bare sett på?" })) }; }],
    [1.6, 2, 5, (r, n) => { const v = n < 4 ? r.hel(1, 2) : r.hel(2, 3); if (v === 1) { const N7 = r.av([10, 20, 40, 50, 100]), k = r.hel(1, 9) * N7 / 10; return { type: "tall", sp: `En tenkt festival har ${N7} artister. ${k} av dem er kvinner. Hvor mange prosent er det?`, svar: 100 * k / N7, enhet: "%", losning: `${k} av ${N7} er ${k} : ${N7} · 100 = ${100 * k / N7} %.`, hint: "Hvor mange blir det av 100?" }; } if (v === 2) { const a = [["TONO", 22], ["teknikere", 7], ["jazz", 36]], x = r.av([["Hvor mange av 100 teknikere var kvinner?", 7, "Søylen for teknikere viser 7 prosent."], ["Hvor mange av 100 TONO-medlemmer var *ikke* kvinner?", 78, "100 − 22 = 78."], ["Hvor mange av 100 jazzstudenter var *ikke* kvinner?", 64, "100 − 36 = 64."], ["Hvor mange prosentpoeng skiller jazzstudentene og teknikerne?", 29, "36 − 7 = 29."], ["Hvor mange prosentpoeng skiller jazzstudentene og TONO-medlemmene?", 14, "36 − 22 = 14."]]); return { type: "tall", sp: `Diagrammet viser andelen kvinner i prosent. Tallene er fra 2022–2025. ${x[0]}`, fig: pst(a, { alt: "Søylediagram over andelen kvinner i prosent: TONO 22, teknikere 7, jazzstudenter 36" }), svar: x[1], losning: x[2], hint: "Les tallet over søylen først." }; } const f = r.av([10, 12, 15, 16, 20]), e = f + r.av([5, 8, 10, 20]), aar = r.av([5, 10, 20]); return { type: "tall", sp: `I et tenkt orkester økte andelen kvinner fra ${f} til ${e} prosent på ${aar} år. Hvor mange prosentpoeng var økningen?`, svar: e - f, losning: `${e} − ${f} = ${e - f} prosentpoeng.`, hint: "Finn forskjellen på de to tallene." }; }],
    [1.4, 2, 5, (r, n) => { const L = [
      ["Trykk på setningen som er en stereotypi.", ["Bandet har fem medlemmer.", "Bassisten har spilt i seks år.", "Bassister er alltid stille folk.", "De øver hver torsdag."], [2], "Setningen påstår noe om alle bassister."],
      ["Trykk på setningen som er en stereotypi.", ["Koret trenger flere stemmer.", "Gutter vil ikke synge i kor.", "Vi øver i musikkrommet.", "Alle kan komme på prøveøving."], [1], "Mange gutter synger i kor. Setningen påstår noe om alle."],
      ["Trykk på setningen som vurderer utseende i stedet for musikk.", ["Hun spiller med sikker rytme.", "Hun har skrevet låta selv.", "Hun er så pen på scenen.", "Hun får publikum til å synge med."], [2], "De andre setningene handler om det hun gjør."],
      ["Trykk på de to setningene som viser at personen er aktiv.", ["Han sitter i sofaen mens de andre synger.", "Han skriver om refrenget.", "Han blir filmet fra siden.", "Han overtaler bandet til å prøve én gang til."], [1, 3], "Å skrive og å overtale er valg som får noe til å skje."],
      ["Trykk på de to setningene som gjelder alle, uansett kjønn.", ["Alle kan lære å føre i en dans.", "Bare jenter kan følge i en dans.", "Det er lov å bytte rolle midt i dansen.", "Gutter må alltid føre."], [0, 2], "Fører og følger er roller, og de kan byttes."]
    ], x = r.av(L); return { type: "merk", sp: x[0], biter: x[1], svar: x[2], losning: x[3], hint: "Les én setning om gangen. Handler den om alle, om én, om musikken eller om utseendet?" }; }],
    [1.4, 3, 5, skriv(`
3 # Finn på en musikkvideo der alle personene har en aktiv rolle. Skriv hvem de er, og hva de gjør. # Jeg har minst tre personer|Alle får noe til å skje|Vi får vite noe om hver av dem # Tre venner skal rekke siste ferge med alle instrumentene sine. Ida reparerer sykkelhengeren med gitarstrenger. Jonas ber fergemannskapet om å vente mens han spiller trekkspill. Noor finner en snarvei på kartet. På fergen spiller de låta sammen med mannskapet.
4 # Et blad skriver om en ny artist: «Hun er pen og har søte klær, og sangen er visst også bra.» Skriv om setningen så den handler om musikken. # Setningen handler om det artisten gjør|Jeg har minst ett fagord|Jeg har ikke vurdert utseendet # Artisten har skrevet alle låtene selv. Stemmen er mørk og rolig i verset og løfter seg en oktav i refrenget. Produksjonen er enkel, med bare bass, klapp og tostemt kor, og det gjør at teksten kommer tydelig fram.
5 # Hvorfor er det viktig at mange slags mennesker får synge, spille og fortelle historier? Skriv hva du mener, med to begrunnelser. # Jeg har skrevet hva jeg mener|Jeg har to begrunnelser|Jeg har med et eksempel # Jeg mener at det er viktig fordi vi lærer om liv som er annerledes enn vårt eget. En sang om å savne et land kan for eksempel hjelpe meg å forstå noen i klassen. Det er også viktig fordi vi får ideer om hva vi selv kan bli. Ser man aldri noen som ligner på en selv bak miksebordet, tenker man kanskje ikke på det.`)]
  ],
  rask: `
Fast bilde av en gruppe # stereotypi # refreng|forbilde|solo
Planlagt og regissert # iscenesatt # tilfeldig|direkte|akustisk
Får noe til å skje # aktiv # passiv|stille|usynlig
Blir bare sett på # passiv # aktiv|solist|fører
Rollene i pardans # fører og følger # sjef og hjelper|alt og bass|solo og kor
Hvem kan spille trommer? # alle # bare gutter|bare voksne|bare jenter
Pauline Hall # komponist # danser|rapper|tekniker
Rosetta Tharpe spilte # elgitar # tuba|fagott|cello
En du ser opp til # forbilde # stereotypi|publikum|fasit
100 % − 22 % # 78 % # 88 %|72 %|68 %`
});

// En liten sang laget til Skolen: «Ikke én ting». Én linje i hver takt
const EGEN7 = [
  ["Jeg er ik-ke én ting, jeg.", "G4:.5 G4:.5 B4:.5 B4:.5 D5:.5 B4:.5 G4", "G"],
  ["Jeg er man-ge på min vei.", "E4:.5 E4:.5 G4:.5 G4:.5 B4:.5 G4:.5 E4", "Em"],
  ["Bytt en rol-le, bytt en hatt:", "C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 A4:.5 C5", "C"],
  ["Alt kan snus fra dag til natt.", "D5:.5 D5:.5 C5:.5 B4:.5 A4:.5 F#4:.5 G4", "D"]
];
const uten7 = t => t.replace(/-/g, "");
const egenLyd = (o = {}) => ({ spor: [{ n: EGEN7.map(x => x[1]).join(" | "), i: o.i || "klarinett" }, { n: "G2 G2 G2 G2 | E2 E2 E2 E2 | C3 C3 C3 C3 | D3 D3 D3 G2", i: "elbass", s: .6 }, { n: "G3+B3+D4:2 G3+B3+D4:2 | G3+B3+E4:2 G3+B3+E4:2 | G3+C4+E4:2 G3+C4+E4:2 | F#3+A3+D4:3 G3+B3+D4", i: o.k || "elgitar", s: .4 }], ...(o.tr === false ? {} : { tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." }, trs: .5 }), bpm: o.bpm || 100 });
// Rimpar: [linja, rimer og bryter, rimer og gir etter, bryter uten å rime]
const PAR17 = [
  ["Noen sa at harpa ikke passet meg.", "Nå er det harpa som har vist meg vei.", "Da la jeg den vekk og gikk min vei.", "Nå spiller jeg harpe i et orkester."],
  ["De sa at gutter ikke kan danse ballett.", "Han svevde over scenen, høyt og lett.", "Han nikket og sa at de sikkert hadde rett.", "Han øvde hver dag og ble en god danser."],
  ["«Jenter kan vel ikke mikse lyd?»", "Hun skrur på knappene, og det låter som en fryd.", "Hun tidde stille, for de sa det var en dyd.", "Hun mikset lyden på hele festivalen."],
  ["«Rap er bare for de tøffe», var det en som lo.", "Da skrev jeg om bestemor, strikking og ro.", "Da lot jeg rappen være og fant fram mine sko.", "Da skrev jeg en rapp om å være redd."],
  ["«Gutter skal ikke gråte», sto det i en sang.", "Vi skrev den om, og alle gråt da refrenget klang.", "Så derfor gjemte han tårene hver eneste gang.", "Vi forandret teksten, så alle får gråte."],
  ["«Du er så pen, du trenger ikke spille.»", "Da slo hun an en akkord, og salen ble helt stille.", "Da smilte hun til kamera og gjorde som de ville.", "Da spilte hun en lang gitarsolo."],
  ["«I pardans er det alltid han som må føre.»", "Vi bytter midt i dansen, det er lett å gjøre.", "Så hun får bare følge med og høre.", "Vi bytter roller når vi har lyst."],
  ["«En tuba er visst bare for store menn.»", "Hun spiller så taket løfter seg igjen.", "Så hun satte den tilbake i kassen igjen.", "Hun spiller tuba i korpset hver tirsdag."]
];
lag({
  id: "mu7-utfordre", kap: "Dans, roller og scene", navn: "Utfordre: snu på forventningene", ikon: "💥",
  om: "Lag musikk, tekst, dans eller video som bryter med stereotypier. Her får du triksene som virker.",
  forklar: () => [
    { t: "Kunst kan få oss til å stoppe opp og tenke: «Hvorfor trodde jeg at det måtte være slik?»\nHer er en liten sang om å være mer enn én ting. Hør den, og syng med hvis du vil.", f: F.noter(EGEN7.map(x => x[1]).join(" | "), { takt: "4/4", toneart: 1, b: 390, tekst: EGEN7.map(x => x[0]).join(" "), akk: EGEN7.flatMap((x, i) => [x[2], "", "", "", "", "", i === 3 ? "G" : ""]) }) + F.lyd(egenLyd(), { t: "Hør sangen" }) },
    { t: "Fire triks som virker:\n**Bytt:** La rollene skifte plass.\n**Overdriv:** Gjør stereotypien så stor at den blir absurd.\n**Vis det vanlige:** Vis noe uventet uten å kommentere det.\n**Gi stemme:** La den som ellers er stille, få fortelle." },
    { t: "Lyden kan også bryte forventninger. Vi venter at en vuggesang er myk. Hva skjer når den får vrengt gitar og trommer? Og hva skjer med en marsj på klokkespill?\nMusikken er den samme, men den får en ny personlighet.", f: F.lyder([ENKEL(TEMA7[1], { i: "klokkespill", k: "harpe", bi: "cello", bpm: 76 }), ENKEL(TEMA7[1], { i: "vrenggitar", k: "elgitar", bi: "elbass", tr: "rock", stil: "rock", bpm: 132 })], { navn: ["Som vi venter", "Snudd"] }) },
    { t: "Et rimpar kan snu på en fordom. Første linje sier det «alle» sier. Andre linje slår tilbake:\n{lilla:«De sa at gutter ikke kan danse ballett.\nHan svevde over scenen, høyt og lett.»}\nLes det høyt i takt. Legg merke til at andre linje *viser* noe i stedet for å forklare." },
    { t: "Dans kan si det uten ord. Bytt fører og følger midt i. La alle gjøre samme trinn på sin egen måte. Eller begynn helt likt, og la én og én finne sin egen bevegelse.", f: F.koreografi(["steg", "steg", "klapp", "klapp", "steg", "snurr", "strekk", "hoy"], { takt: "4/4", per: 4, tall: [1, 2, 3, 4, 5, 6, 7, 8] }) },
    { t: "Pass på to feller:\n**Lag ikke en ny stereotypi** mens du river ned en gammel. «Alle gutter er dumme» hjelper ingen.\n**Bruk aldri en i klassen som eksempel.** Finn på personer, og spark aldri mot noen som allerede har det vanskelig.\nVis det til noen før du publiserer, og spør hvordan det virket." },
    { t: "**Prøv selv:** Velg en forventning du er lei av. Bruk ett av de fire triksene, og lag noe på 30 sekunder: et rimpar over en beat, en dans, et lydbilde eller en video. Skriv til slutt én setning: «Jeg ville at folk skulle …»" }
  ],
  Q: `
1 # Hva betyr det å utfordre en stereotypi? # Å vise at folk kan være annerledes enn man tror # Å gjenta den så ofte man kan|Å slåss med en som er uenig|Å spille et høyt anlegg # Musikk, tekst, dans og bilder kan gjøre det.
1 # Hvilket band bryter mest med en gammel forventning? # et band der jentene spiller trommer og bass # et band som øver på torsdager|et band som har fire medlemmer|et band som spiller i 4/4 # Lenge var det mest gutter vi så bak trommene og bassen.
1 # En vuggesang spilles med vrengt gitar og trommer. Hva er forandret? # klangen og rytmen # teksten og navnet|antall vers|språket # Melodien er den samme, men den får en helt ny stemning.
1 # Hva bør du *ikke* gjøre når du lager en sang mot stereotypier? # bruke en i klassen som eksempel # finne på personer|spørre andre hva de synes|bruke rim # Ingen skal bli brukt uten å ha sagt ja.
2 # Hva kalles det å gjøre noe så stort at det blir absurd? # overdrivelse # oppvarming|understemme|ostinat # Overdrivelse kan få oss til å se hvor rar en forventning er.
2 # En video viser en far som synger vuggesang, uten at noen kommenterer det. Hvilket triks er det? # Vis det vanlige # Overdriv|Bytt kamera|Gi karakter # Når noe vises som en selvfølge, virker det mer normalt.
2 # En dans begynner med at han fører og hun følger. Midt i skifter de. Hvilket triks er det? # Bytt # Overdriv|Gjenta|Stopp # Rollene skifter plass, og vi ser at begge kan begge deler.
2 # Hva er satire? # Humor som peker på noe som er galt # En sang uten refreng|En rolig dans i tre|Et stort symfoniorkester # Satire bruker ofte overdrivelse, og sparker helst mot dem som har makt.
2 # I sangen «Ikke én ting» rimer *hatt* på # natt # vei|ting|rolle # Rimet gjør linjene lette å huske.
3 # Hva er fellen i linja «Jenter er mye smartere enn gutter»? # Den lager en ny stereotypi # Den rimer ikke på noe|Den er for kort til å synges|Den mangler et spørsmålstegn # Den påstår noe om en hel gruppe, akkurat som de gamle stereotypiene.
3 # Hvilken linje *viser* i stedet for å forklare? # «Hun løftet tubaen og blåste støvet av taket.» # «Man skal ikke ha fordommer mot tubaister.»|«Alle er like mye verdt i korpset vårt.»|«Det er feil å si at tuba er for menn.» # Vi ser det for oss, og da husker vi det bedre.
3 # Hvorfor kan humor virke bedre enn en streng beskjed? # Folk lytter lettere når de ler # Humor er alltid sant|Strenge beskjeder er forbudt i sanger|Folk forstår ikke alvor # Men humoren må ikke gå ut over noen som allerede har det vanskelig.
3 # Dere lager en video der en dronning redder en prins. Hvordan unngår dere at prinsen bare blir en ny passiv rolle? # La ham gjøre noe viktig også # La ham sove gjennom hele videoen|Gi ham penere klær|Ta ham ut av videoen # Å snu rollene er en god start, men det beste er at begge er hele mennesker.
3 # Hvordan kan musikken støtte teksten «jeg er mange på min vei»? # Ved å la klang og rytme skifte underveis # Ved å spille én tone hele tiden|Ved å fjerne all musikk|Ved å spille så svakt at ingen hører # Da *hører* vi at personen har mange sider.
4 # Dere vil lage en sang om at gutter også kan være redde. Hvilket sted i låta får budskapet best fram? # refrenget # introen uten sang|et fill på trommene|den siste stille takten # Refrenget kommer flere ganger, og det er det folk husker.
4 # Publikum lo av personen i sketsjen, ikke av fordommen. Hva bør dere forandre? # Gjøre det tydelig hvem som tar feil # Be publikum om å slutte å le|Gjøre personen enda dummere|Spille musikken høyere # Når satire misforstås, kan den styrke fordommen i stedet.
4 # Hvorfor bør dere vise låta til noen før dere legger den ut? # For å oppdage om noe kan såre eller misforstås # For å få flere til å trykke liker|For å slippe å øve mer|For at de skal rette alle rimene # Det du *mener*, er ikke alltid det andre *hører*.
4 # Hva er forskjellen på å utfordre en stereotypi og å erte noen? # Den ene treffer en forventning, den andre en person # Den ene er på norsk, den andre på engelsk|Den ene har musikk, den andre har ikke|Det er ingen forskjell så lenge det rimer # Spør: Hvem kan bli lei seg av dette?
5 # Dere får kritikk for at koreografien «snakker for» en gruppe ingen av dere hører til. Hva er det klokeste? # Snakke med folk fra gruppa og la dem være med # Danse den en gang til, bare fortere|Si at kritikerne ikke forstår kunst|Bytte tittel og gjøre alt likt # Den det gjelder, vet ofte best hva som er sant og viktig.
5 # Hvilken idé kombinerer både bytte, musikk og dans? # Marsj på harpe mens en hiphopdanser leder korpset # En marsj spilt slik den alltid blir spilt|En plakat om at alle bør danse mer|En tale om instrumentenes historie # Flere forventninger brytes samtidig: klang, dans og hvem som leder.
5 # Når er det mest virkningsfullt å la være å forklare budskapet? # Når bildene og musikken allerede viser det # Når ingen har forstått det ennå|Når man ikke vet hva man vil si|Når teksten er på et språk ingen kan # Stol på at publikum kan tenke selv.`,
  P: `
1 # Musikk kan få folk til å tenke nytt # Musikk kan aldri si noe om samfunnet
1 # Vi kan finne på personer når vi lager historier # Vi bør bruke navnet på en i klassen
2 # Humor kan peke på noe som er urettferdig # Humor kan aldri handle om noe alvorlig
2 # Å bytte roller kan vise hvor rar en forventning er # Å bytte roller i en dans er ikke lov
3 # «Alle gutter er dumme» er også en stereotypi # En stereotypi er grei når den handler om gutter
4 # Satire kan bli misforstått # Alle forstår alltid satire likt
4 # Et budskap virker ofte sterkere når det vises # Et budskap må alltid forklares med mange ord
5 # Det er lurt å la dem det gjelder, være med # Man kan alltid fortelle andres historie uten å spørre`,
  B: `
1 # budskap # det du vil si med verket
1 # publikum # de du vil nå
2 # satire # humor som peker på noe som er galt
2 # overdrivelse # noe gjøres så stort at det blir absurd
2 # rollebytte # to personer eller grupper skifter plass
3 # ironi # å si noe annet enn det man egentlig mener
3 # fordom # en mening man har før man vet nok
3 # virkemiddel # noe du bruker for å få fram en bestemt virkning
4 # normalisere # å vise noe som helt vanlig`,
  K: `
2 # Du skal lage en låt som utfordrer en stereotypi. Sett arbeidet i en god rekkefølge. # Velg en forventning du vil utfordre|Bestem hva du vil at folk skal tenke|Velg triks: bytt, overdriv, vis eller gi stemme|Lag tekst og musikk|Prøv det på noen og juster # Budskapet først, så virkemidlene.
4 # Sett versjonene i rekkefølge fra svakest til sterkest virkning. # «Man skal ikke ha fordommer.»|«Noen har fordommer mot jenter som spiller tuba.»|«Hun løftet tubaen, og hele gata ble stille.» # Jo mer vi ser og hører for oss, desto sterkere virker det.`,
  Y: `
1 # Når to roller skifter plass, kalles trikset [bytt|gjenta|demp]. Når noe gjøres kjempestort, kalles det å [overdrive|øve|hviske]. # Prøv begge på samme idé.
2 # Humor som peker på noe galt, heter [satire|sekvens|akustikk]. Den bør sparke mot dem med [makt|trommer|mye fritid]. # Ikke mot dem som allerede har det vanskelig.
3 # Et rimpar er to linjer som [rimer|er like lange|starter likt]. Andre linje bør [vise|unnskylde|gjenta] noe nytt. # Vis, ikke bare forklar.
4 # Hvis folk ler av feil person, er [satiren|refrenget|takten] blitt misforstått. Da må du gjøre [vinklingen|lyden|pausen] tydeligere. # Prøv det på et par personer først.`,
  S: [
    { n: [2, 4], sp: "Hvilket triks er brukt?", k: ["Bytt", "Overdriv", "Vis det vanlige"], t: `0 # Hun fører, og han følger i valsen.
0 # Bakdanserne synger, og stjernen danser bak.
0 # Prinsessa redder dragen fra ridderen.
1 # Rockeren trenger tolv gitarer for å kjøpe melk.
1 # Alle i videoen er like og går som roboter.
1 # Muskelmannen løfter hele konserthuset.
2 # To fedre synger for barnet sitt.
2 # En jente skrur lyd, og ingen nevner det.
2 # En gutt øver på harpe hjemme en vanlig tirsdag.`, antall: 6, hint: "Har noen skiftet plass, er noe kjempestort, eller er det bare helt vanlig?" }
  ],
  V: { Q: 3.2, P: .8, B: .8, K: .5, Y: .8, S: 1 },
  X: [
    [2.4, 1, 5, (r, n) => { const x = r.av(PAR17), snu = n > 2 && r.sjanse(.3); return snu ? { type: "valg", sp: `Hvilken linje rimer, men *gir etter* for stereotypien?\n\n{lilla:${x[0]}}`, svar: x[2], feil: [x[1], x[3]], losning: `Linja rimer, men personen gjør som de andre sier. «${x[1]}» rimer også, men den bryter med forventningen.`, hint: "Les begge linjene høyt. Hva gjør personen?" } : { type: "valg", sp: `Hvilken linje rimer *og* bryter med stereotypien?\n\n{lilla:${x[0]}}`, svar: x[1], feil: [x[2], x[3]], hvis: { [x[2]]: "Den rimer, men personen gir etter for det de andre sier.", [x[3]]: "Den bryter med stereotypien, men den rimer ikke." }, losning: "Linja rimer, og den viser noe annet enn det folk forventer.", hint: "Les begge linjene høyt. Rimer de? Og hva gjør personen?" }; }],
    [2.2, 1, 5, (r, n) => { const T = r.av([TEMA7[0], TEMA7[1], TEMA7[2]]), M7 = { myk: [ENKEL(T, { i: "klokkespill", k: "harpe", bi: "cello", bpm: 76 }), "Klokkespill og harpe i rolig tempo"], rock: [ENKEL(T, { i: "vrenggitar", k: "elgitar", bi: "elbass", tr: "rock", stil: "rock", bpm: 132 }), "Vrengt gitar, bass og trommer i raskt tempo"], floyte: [ENKEL(T, { i: "floyte", k: "piano", bi: "cello", bpm: 84 }), "Fløyte og piano i rolig tempo"], messing: [ENKEL(T, { i: "trompet", k: "messing", bi: "tuba", tr: "marsj", stil: "marsj", bpm: 112 }), "Trompet, tuba og trommer som en marsj"] }, k = r.sjanse(.5), sv = k ? "rock" : "myk", f = k ? ["myk", "floyte"] : ["rock", "messing"]; return hvilken(r, k ? "Du vil snu på forventningen om at en vuggesang må være myk. Hvilken utgave velger du?" : "Du vil snu på forventningen om at en heltesang må være høy og tøff. Hvilken utgave velger du?", [sv, ...f].map(q => M7[q]), { hint: "Hvilken utgave er mest ulik det folk venter?", losning: k ? "Vrengt gitar og trommer er det motsatte av det vi venter av en vuggesang." : "Klokkespill og harpe får helten til å virke rolig og sårbar. Det venter vi ikke." }); }],
    [2, 1, 5, (r, n) => { const i = r.hel(0, 3), x = EGEN7[i], n2 = n > 3, y = EGEN7[(i + 1) % 4], ry = "x:.5 x:.5 x:.5 x:.5 x:.5 x:.5 x"; return { type: "taktslag", sp: `Slå rytmen til ${n2 ? "de to linjene" : "linja"}, ett slag for hver stavelse:\n\n{lilla:«${uten7(x[0])}${n2 ? " " + uten7(y[0]) : ""}»}`, ...(n < 3 ? { fig: F.rytme(ry, { takt: "4/4", b: 330, tekst: x[0] }), skjul: true, hortekst: "Rytmen står over teksten: én note for hver stavelse." } : {}), svar: n2 ? ry + " " + ry : ry, takt: "4/4", bpm: n < 3 ? 80 : n < 5 ? 92 : 104, losning: `${x[0].replace(/-/g, "·")}${n2 ? " " + y[0].replace(/-/g, "·") : ""}\n${n2 ? "Hver linje har" : "Linja har"} seks korte toner og én lang.`, hint: "Si linja høyt i takt først. Siste ord varer dobbelt så lenge." }; }],
    [1.6, 2, 5, (r, n) => { const i = r.hel(0, 3), x = EGEN7[i], g = x[1].split(" ").map(z => z.split(":")[0]), k = n < 4 ? g.slice(0, 4) : g; return { type: "klaviatur", sp: `Spill ${n < 4 ? "starten på" : "hele"} linja «${uten7(x[0]).replace(/[.:]$/, "")}» i sangen «Ikke én ting».`, fig: F.noter(n < 4 ? x[1].split(" ").slice(0, 4).join(" ") + " r:2" : x[1], { takt: "4/4", toneart: 1, b: 340, ...(n < 3 ? { navn: true } : {}) }), svar: k.slice(1), fra: "E4", til: "E5", start: [k[0]], i: "klarinett", ...(n > 4 ? { navn: false } : {}), losning: `Tonene er ${k.map(N).join(", ")}.`, hint: "Første tone er vist. Går den neste opp, ned eller er den lik?" }; }],
    [1.8, 3, 5, skriv(`
3 # Skriv et rimpar. Første linje sier en stereotypi, og andre linje snur den. # Linjene rimer|Andre linje viser noe annet enn det folk venter|Ingen virkelige personer er nevnt # De sa at korpset bare var for snille barn og greie. Så kom vi marsjerende med funk, og hele gata måtte heie. Da turte han på hjørnet å ta med seg sin trombone, og nå er det hans solo som får vinduene til å tone.
4 # Velg ett av de fire triksene, og beskriv en video på 30 sekunder. Forklar hvilken forventning du snur på. # Jeg har skrevet hva vi ser og hører|Jeg har brukt ett av triksene|Jeg har skrevet hvilken forventning jeg snur på # Vi ser en barsk mann med skinnjakke komme inn på en scene. Rommet blir mørkt, og vi tror at det skal komme rock. Så setter han seg ved et klokkespill og spiller en stille melodi, mens motorsykkelgjengen hans danser ballett bak ham. Jeg snur på at tøffe menn må like tøff musikk.
5 # Tenk deg at noen misforsto låta di og ble såret. Skriv hva du ville sagt og gjort. # Jeg har lyttet til den andre|Jeg har forklart hva jeg mente|Jeg har skrevet hva jeg vil forandre # Jeg ville spurt hvilken del som gjorde vondt, og hørt ferdig før jeg svarte. Så ville jeg forklart at jeg ville gjøre narr av fordommen og ikke av personen. Til slutt ville jeg skrevet om andre vers, så det blir tydelig hvem som tar feil, og spurt om hen ville høre den nye utgaven.`)]
  ],
  rask: `
Skifte plass # bytt # demp|gjenta|øv
Gjøre kjempestort # overdriv # bytt|stopp|del
Humor som peker på feil # satire # duett|vals|kanon
Det du vil si # budskap # refreng|tempo|takt
Mening før du vet nok # fordom # fakta|kilde|budskap
Delen folk husker # refreng # intro|fill|pause
Rimer på natt # hatt # dag|vei|rolle
Rimer på vei # jeg # ting|dag|hatt
Vise som helt vanlig # normalisere # overdrive|eksportere|transponere
Sier noe annet enn man mener # ironi # rytme|rim|kor`
});

// Stiler vi kan høre og kjenne igjen: [navn, stykket, det man leser, sted og tid, kjennetegn ved miljøet]
const gr7 = (id, v = {}) => () => ({ ...F.sangstykke(id), gj: 2, ...v });
const metall7 = () => ({ spor: [{ n: "E2+B2:.5 E2+B2:.25 E2+B2:.25 E2+B2:.5 G2+D3 E2+B2:.5 F2+C3 | E2+B2:.5 E2+B2:.25 E2+B2:.25 E2+B2:.5 G2+D3 A2+E3:.5 G2+D3", i: "vrenggitar" }, { n: "E2 E2 G2 F2 | E2 E2 G2 A2", i: "elbass", s: .7 }], tr: { crash: "X...............", hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....X.......X...", basstromme: "x.xx..x.x.xx..x." }, trs: .7, bpm: 126, gj: 2 });
const punk7 = () => ({ ...band("A | D | E | A", { stil: "rock", i: "vrenggitar", bi: "elbass", tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "..X...X...X...X.", basstromme: "X...X...X...X..." }, bpm: 176 }) });
const kpop7 = () => ({ ...band("C | G | Am | F", { mel: "E5:.5 E5:.5 G5:.5 E5:1.5 r | D5:.5 D5:.5 G5:.5 D5:1.5 r | C5:.5 C5:.5 E5:.5 C5 E5:.5 G5 | A5:1.5 G5:.5 E5:2", mi: "firkant", stil: "pop", i: "piano", bi: "synthbass", tr: { hihat: "x.x.x.x.x.x.x.x.", klapp: "....x.......x...", basstromme: "x...x...x...x..." }, bpm: 124 }) });
const STIL7 = {
  punk: ["punk", punk7, "Vrengt gitar med tre akkorder i veldig raskt tempo, over trommer som slår rett fram", "New York og London, 1970-tallet", "«gjør det selv»: egne blader, klær og konserter"],
  metal: ["heavy metal", metall7, "Vrengt gitar som gjentar et mørkt og tungt riff, med kraftige trommer", "England og USA rundt 1970", "svarte klær, bandtrøyer og langt hår"],
  hiphop: ["hiphop", gr7("groove_hiphop"), "Rolig beat med dyp basstromme, skarptromme på 2 og 4 og hi-hat som gynger", "Bronx i New York, 1970-tallet", "rap, DJ, breaking og graffiti"],
  reggae: ["reggae", () => band("Gm | Cm | Gm | D", { stil: "reggae", i: "orgel", bi: "elbass", tr: { hihat: "x.x.X.x.x.x.X.x.", kantslag: "........X.......", basstromme: "........X......." }, bpm: 78, sving: .6 }), "Rolig tempo. Et orgel spiller korte akkorder på 2 og 4, og basstromma slår på 3 i stedet for på 1", "Jamaica, slutten av 1960-tallet", "store lydanlegg på gata og sanger om frihet"],
  disko: ["disko", gr7("groove_disco"), "Basstromme på alle fire slag, åpen hi-hat imellom og en bass som hopper i oktaver", "klubber i New York og Philadelphia, 1970-tallet", "dansegulv, speilkuler og glitter"],
  kpop: ["K-pop", kpop7, "Lys synthmelodi over piano, bass og jevne dansetrommer", "Sør-Korea, 1990-tallet", "grupper med innøvde danser og fans som samarbeider på nett"]
};
lag({
  id: "mu7-subkulturer", kap: "Musikk og mennesker", navn: "Musikk og identitet: hvem er vi?", ikon: "🧷",
  om: "Hvorfor ser fans av samme musikk ofte like ut? Om fellesskap, stil og det å finne sin egen lyd.",
  forklar: () => [
    { t: "**Identitet** er svaret på spørsmålet «Hvem er jeg?» Musikken vi hører på, kan være en liten del av svaret. En sang kan minne oss om et sted, en person eller en sommer.\nTenk på en sang som betyr noe for deg. Du trenger ikke fortelle hvilken." },
    { t: "En **subkultur** er en gruppe som deler smak, stil, ord og verdier, litt på siden av det de fleste gjør. Mange subkulturer har vokst fram rundt musikk.\nHør fire av dem. Hva slags stemning hører du?", f: F.lydbord(["punk", "metal", "hiphop", "reggae"].map(k => ({ navn: STIL7[k][0].replace(/^./, c => c.toUpperCase()), s: STIL7[k][1]() }))) },
    { t: "**Punken** slo gjennom i New York og London rundt 1976. Ideen var «gjør det selv»: Du trenger bare tre akkorder og noe å si. Folk laget sine egne blader, klær og konserter, og det gjør de fortsatt.", f: F.bilde("punk", { maks: 350, navn: ["hanekam", "jakke", "plakat"] }) },
    { t: "**Hiphopen** begynte på fester i Bronx i New York på 1970-tallet. Unge svarte og latinamerikanere skapte noe stort av det de hadde: platespillere, stemmer, gulv og vegger.\n**Reggaen** fra Jamaica handler ofte om frihet og rettferdighet, og står på UNESCOs liste over kulturarv.", f: F.bilde("hiphop", { maks: 350, navn: ["dj", "mc", "breaking"] }) },
    { t: "Hva binder en gruppe sammen?\n**Lyd:** felles låter og helter\n**Stil:** klær, hår, dans og symboler\n**Steder:** en klubb, et ungdomshus, en gruppe på nett\n**Verdier:** for eksempel likeverd, frihet eller å lage ting selv\nFor mange gir det trygghet: Her er det noen som er som meg." },
    { t: "Fellesskap har også en bakside. Noen kan bli holdt utenfor, eller kjenne at de *må* like det samme. Da er det bra å huske at ingen eier en sjanger. Du kan like både opera og hiphop, bytte smak på en onsdag og kle deg som du vil.\nFordommer om musikk er også fordommer: Klær og låter sier lite om hvor snill noen er." },
    { t: "Musikk gir også tilhørighet i større grupper: korps på 17. mai, sangen til et fotballag, salmer, en nasjonalsang eller danser fra landet til besteforeldrene. De fleste hører til i mange grupper samtidig.", f: F.bilde("syttendemai_korps", { maks: 350 }) },
    { t: "**Prøv selv:** Intervju en voksen om musikken hen hørte på som ung. Hvordan kledde folk seg? Hvor møttes de? Hva sa de voksne om musikken da? Lag en plakat eller en podkast, og spør om lov før du deler." }
  ],
  Q: `
1 # Hva er identitet? # det som gjør at du er deg # et slags instrument|en rask takt|navnet på en konsert # Musikk kan være en liten del av den.
1 # Hva er en subkultur? # en gruppe med egen stil, smak og verdier # en melodi under vann|en skole for dirigenter|en meny på en konsert # Mange subkulturer har vokst fram rundt musikk.
1 # Hva binder ofte fans av samme musikk sammen? # låter, stil og steder å møtes # skostørrelse og høyde|øyenfarge og alder|adresse og postnummer # De deler noe som betyr noe for dem.
1 # Hvem bestemmer hvilken musikk du skal like? # du selv # klassen din|den som er eldst|de som lager hitlister # Smak kan også forandre seg. Det er helt vanlig.
2 # Hvilken idé er punken kjent for? # gjør det selv # vent på de voksne|spill så svakt som mulig|bruk alltid orkester # Punkere laget egne blader, plater og konserter.
2 # Hvor begynte hiphopen? # Bronx i New York # Wien i Østerrike|Kingston på Jamaica|Seoul i Sør-Korea # Den vokste fram på fester på 1970-tallet.
2 # Hvor kommer reggaen fra? # Jamaica # Norge|Japan|Italia # Reggaen vokste fram på slutten av 1960-tallet.
2 # Hvilken subkultur er kjent for vrengte gitarer og tunge riff? # heavy metal # disko|opera|barnekor # Den vokste fram i England og USA rundt 1970.
2 # Hvor kommer K-pop fra? # Sør-Korea # Kina|Brasil|USA # Den vokste fram på 1990-tallet og ble svært stor i hele verden på 2010-tallet.
2 # Hvilke fire deler hører til hiphopkulturen? # rap, DJ, breaking og graffiti # sang, fele, bunad og halling|vers, bro, refreng og solo|bass, bratsj, cello og fiolin # Musikk, dans og bilder hører sammen.
3 # Hvorfor kan en subkultur bety mye for en som føler seg annerledes? # Der kan hen møte andre som ligner # Der slipper man å høre musikk|Der får alle de samme karakterene|Der bestemmer de voksne alt # Å høre til et sted er viktig for de fleste.
3 # Hva var viktig for mange på diskotekene på 1970-tallet? # et sted der de kunne være seg selv # stille musikk, så man kunne lese|at alle satt på faste plasser|å spille egne instrumenter # Svarte, latinamerikanere og skeive var med på å skape diskoen.
3 # En elev sier: «Alle som hører på metal, er sinte.» Hva er det? # en stereotypi # et fagord|en kilde|et sitat fra UNESCO # Man kan høre på hard musikk og være helt rolig. Mange sier at de blir glade av den.
3 # Hvorfor laget punkere sine egne blader? # De fant seg ikke i at andre bestemte hva som var viktig # Det var ikke lov å trykke bilder|Bladene var en del av skolearbeidet|De ville selge flest mulig hårprodukter # «Gjør det selv» gjaldt både musikk, tekst og klær.
3 # Hvorfor synger fotballfans ofte de samme sangene hver kamp? # Sangen gir fellesskap # Dommeren krever det|Spillerne har glemt målet|Sangen teller tiden # Mange stemmer sammen kan gi en sterk følelse av å høre til.
3 # Hva kan skje når en subkultur blir veldig populær? # Stilen dukker opp i vanlige butikker # Musikken blir forbudt å spille|Alle må lære den på skolen|De første bandene må gi pengene tilbake # Noen synes det er fint, og andre synes at noe går tapt.
4 # To venner liker ulik musikk og er redde for å si det. Hva er det beste rådet? # Del en låt hver, og fortell hva du liker # Lat som om dere liker det samme|Stem over hvem som har rett|Slutt å høre på musikk sammen # Å høre på hverandres musikk er en måte å bli kjent på.
4 # Hvorfor er det for enkelt å si at man ser på klærne hva slags musikk noen liker? # Folk blander stiler og kan like mye forskjellig # Klær har ikke fantes lenge nok|Musikk har ingenting med mennesker å gjøre|Alle kler seg helt likt i dag # Stil kan være et signal, men det er ikke et bevis.
4 # Mange reggaesanger handler om urettferdighet. Hva kan det gjøre for en gruppe? # Gi dem en felles stemme # Gjøre at de mister språket sitt|Gjøre at musikken går fortere|Hindre andre i å høre på # Musikk kan både samle folk og fortelle andre hvordan de har det.
4 # Foreldre har ofte ment at de unges musikk er støy. Hva forteller det oss? # Ny musikk utfordrer det folk er vant til # All ny musikk er dårlig laget|Eldre mennesker kan ikke høre|Musikk var bedre før i tiden # Både jazz, rock, punk og rap er blitt kalt støy. I dag regnes de som viktig kultur.
4 # Hvordan kan musikk hjelpe en som har flyttet til et nytt land? # Kjent musikk kan gi trygghet, og ny musikk nye venner # Hen må glemme musikken fra før|Hen må bare høre på nasjonalsangen|Musikk virker bare i landet der den er laget # Mange har flere musikkulturer i seg samtidig.
5 # En artist fra en liten subkultur får en stor hit. Gamle fans sier hen har «solgt seg». Hva er det klokeste spørsmålet? # Er musikken eller verdiene forandret, eller bare antallet lyttere? # Hvem av de gamle fansene kledde seg mest riktig?|Hvor mye kostet den første gitaren?|Hvorfor er ikke alle hits like lange? # Det finnes gode argumenter på begge sider. Spørsmålet hjelper oss å finne ut hva uenigheten handler om.
5 # Du skal lage et musikkarrangement der ulike grupper møtes. Hva gir best sjanse for nye fellesskap? # La gruppene lage noe sammen # Gi hver gruppe sitt eget rom|Spille én sjanger som ingen kjenner|La gruppene konkurrere om hvem som er best # Når man skaper noe sammen, blir man kjent.
5 # Er en gruppe fans på nett en subkultur? Hva er det beste svaret? # Ja, hvis de deler stil, ord og verdier # Nei, for subkulturer fantes bare på 1970-tallet|Ja, alle som har mobil, er en subkultur|Nei, for man må ha hanekam # Møtestedet kan være digitalt. Det er fellesskapet som teller.`,
  P: `
1 # Man kan like mange slags musikk # Man må velge én sjanger resten av livet
1 # Musikk kan minne oss om folk og steder # Musikk har ingenting med minner å gjøre
2 # Reggae kommer fra Jamaica # Reggae kommer fra Finland
2 # Hiphop er mer enn rap # Hiphop er bare et annet ord for høy musikk
3 # Folk i samme subkultur kan være veldig forskjellige # Alle i en subkultur er helt like
3 # Å høre til en gruppe kan gi trygghet # Fellesskap rundt musikk er alltid dårlig for folk
4 # Musikk som før ble kalt støy, kan bli kulturarv # Bare gammel musikk kan være viktig for folk
4 # Man kan høre til i mange grupper samtidig # Man kan bare høre til i én gruppe
5 # Smaken din sier ikke hvor snill du er # Man kan se på spillelista om noen er til å stole på`,
  B: `
1 # identitet # det som gjør at du er deg
1 # fellesskap # følelsen av å høre sammen med noen
2 # subkultur # gruppe med egen stil, smak og verdier
2 # punk # rask rock med ideen «gjør det selv»
2 # reggae # rolig musikk fra Jamaica med tung bass
2 # hiphop # rap, DJ, breaking og graffiti
2 # fan # en som liker en artist veldig godt
3 # verdier # det en gruppe mener er viktig og riktig
3 # symbol # tegn som står for noe mer, for eksempel et merke på jakka
4 # tilhørighet # å føle at man hører til et sted`,
  K: `
3 # Sett stilene i den rekkefølgen de vokste fram, den eldste først. # swing i Harlem|rock ’n’ roll i USA|reggae på Jamaica|house i Chicago|K-pop i Sør-Korea # 1930-tallet, 1950-tallet, slutten av 1960-tallet, rundt 1980 og 1990-tallet.
4 # Slik blir en subkultur ofte til. Sett stegene i rekkefølge. # Noen få lager noe nytt|Andre som liker det, finner hverandre|Gruppa får egen stil og egne ord|Flere får øye på det|Stilen havner i vanlige butikker # Det går ikke alltid slik, men mønsteret er vanlig.`,
  Y: `
1 # En gruppe med egen stil og musikk kalles en [subkultur|oktav|kvartett]. Den kan gi [fellesskap|feber|noter]. # Mange finner venner gjennom musikk.
2 # Punk har ideen [«gjør det selv»|«vent på tur»|«aldri mer enn piano»]. Hiphop startet i [Bronx|Berlin|Bergen]. # Begge vokste fram på 1970-tallet.
3 # Når vi tror at alle i en gruppe er like, er det en [stereotypi|modulasjon|frase]. Smaken din er en [del|dommer|feil] av hvem du er, men ikke alt. # Folk har mange sider.
4 # Å høre til flere steder samtidig er [vanlig|umulig|forbudt]. En sang kan gi [tilhørighet|frostskader|poeng] langt hjemmefra. # Tenk på alle gruppene du er med i.`,
  S: [
    { n: [2, 5], sp: "Hva hører til hvilken musikkultur?", k: ["Punk", "Hiphop", "Disko"], t: `0 # «gjør det selv»
0 # tre akkorder i høyt tempo
0 # sikkerhetsnåler på jakka
0 # hjemmelagde blader
1 # breaking
1 # graffiti
1 # rap over en beat
1 # platespillere som instrument
2 # speilkule i taket
2 # fire på gulvet
2 # glitter på dansegulvet
2 # strykere over dansetrommer`, antall: 6, hint: "Tenk på bildene og lydene: konsertkjeller, gatefest eller dansegulv?" }
  ],
  I: [
    { b: "punk", n: [1, 3], hvor: "Hvor er", d: `
1 # hanekam # hanekammen # hår som står rett opp
1 # tromme # trommene # driver låta framover i høyt tempo
2 # plakat # plakaten # er laget for hånd, etter ideen «gjør det selv»
2 # bass # bassen # spiller de dype tonene` },
    { b: "hiphop", n: [1, 3], hvor: "Hvor er", d: `
1 # dj # DJ-en # styrer platespillerne
1 # mc # MC-en # rapper over beaten
2 # breaking # breakdanseren # danser nær gulvet
2 # graffiti # graffitien # er malt på veggen` }
  ],
  V: { Q: 3, P: .7, B: .8, K: .5, Y: .7, S: 1, I: .8 },
  X: [
    [3, 1, 4, (r, n) => { const kn = Object.keys(STIL7), k = r.av(n < 2 ? ["punk", "reggae", "hiphop", "disko"] : kn), nei = { punk: ["metal"], metal: ["punk"], disko: ["kpop"], kpop: ["disko"] }[k] || [], f = r.trekk(kn.filter(x => x !== k && (n > 3 || !nei.includes(x))), 2), x = STIL7[k]; return hvilken(r, `Hvilket opptak er ${x[0]}?`, [k, ...f].map(q => [STIL7[q][1](), STIL7[q][2]]), { hint: "Hør etter tempoet, instrumentene og hvor trommene slår.", losning: `Kjennetegn på ${x[0]}: ${pkt(x[2].replace(/^./, c => c.toLowerCase()))}` }); }],
    [1.6, 2, 5, (r, n) => { const kn = Object.keys(STIL7), k = r.av(kn), x = STIL7[k], v = r.sjanse(.5) ? 3 : 4, NY = ["punk", "hiphop", "disko"], f = r.trekk(kn.filter(q => q !== k && !(v === 3 && NY.includes(k) && NY.includes(q))), 3); return { type: "valg", sp: `Hør musikken. ${v === 3 ? "Hvor og når vokste denne stilen fram?" : "Hva er miljøet rundt denne stilen kjent for?"}`, hor: x[1](), hortekst: pkt(x[2]), svar: stor1(x[v]), feil: f.map(q => stor1(STIL7[q][v])).filter(q => q !== stor1(x[v])), losning: `Dette er ${x[0]}. ${v === 3 ? `Stilen vokste fram her: ${x[3]}.` : `Miljøet er kjent for ${x[4]}.`}`, hint: "Finn ut hvilken stil det er først." }; }],
    [1.4, 2, 5, (r, n) => { const B7 = [[{ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "..x...x...x...x.", basstromme: "x...x...x...x..." }, "punk", "Hi-hat på alle åttedeler. Basstromme på 1, 2, 3 og 4, og skarptromme på «og» i hvert slag", 152], [{ hihataapen: "..x...x...x...x.", klapp: "....x.......x...", basstromme: "x...x...x...x..." }, "disko", "Basstromme på alle fire slag, klapp på 2 og 4, og åpen hi-hat på «og» i hvert slag", 118], [{ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x......x..x....." }, "hiphop", "Hi-hat på alle åttedeler, skarptromme på 2 og 4. Basstromma slår på 1, på «a» etter 2 og på «og» etter 3", 88], [{ hihat: "x.x.x.x.x.x.x.x.", kantslag: "........x.......", basstromme: "........x......." }, "reggae", "Hi-hat på alle åttedeler. Basstromme og kantslag slår bare på 3", 76]], x = r.av(B7), kn = Object.keys(x[0]); return { type: "trommebrett", sp: `Lag en beat som er vanlig i ${x[1]}. ${pkt(x[2])}`, svar: x[0], ...(n < 4 ? { start: { [kn[0]]: x[0][kn[0]] } } : {}), puls: 4, bpm: x[3], losning: `${pkt(x[2])} ${x[1] === "reggae" ? "Mønsteret heter *one drop*: Slag 1 er tomt." : "Kjenner du at kroppen vil bevege seg annerledes til hver stil?"}`, hint: "Første rute i hver firer er slaget. Den tredje er «og», og den fjerde er «a»." }; }],
    [1.4, 3, 5, skriv(`
3 # Beskriv en tenkt musikkultur som ikke finnes ennå. Hvordan låter musikken, hvordan kler folk seg, og hva er viktig for dem? # Jeg har skrevet hvordan musikken låter|Jeg har med stil eller møtested|Jeg har skrevet hva gruppa synes er viktig # Folk som liker «regnpop», møtes under bruer når det regner. Musikken er rolig, med dråpelyder, ukulele og kor. Alle har fargerike regnfrakker, og de bytter klistremerker med værtegn. Det viktigste er at ingen står alene, så man deler alltid paraply med en man ikke kjenner.
4 # Hvorfor kan musikk være viktig for hvem vi er? Skriv hva du mener, med to eksempler. Du trenger ikke skrive om deg selv. # Jeg har skrevet hva jeg mener|Jeg har to eksempler|Jeg har brukt ordet identitet, fellesskap eller tilhørighet # Jeg mener at musikk kan være en stor del av identiteten. Et eksempel er et skolekorps, der folk blir kjent og føler tilhørighet. Et annet eksempel er en familie som har flyttet, og som synger de gamle sangene på høytidene. Da husker de hvor de kommer fra.
5 # «Man bør ikke kle seg som punker hvis man ikke hører på punk.» Skriv ett argument for, ett imot og hva du selv mener. # Jeg har et argument for|Jeg har et argument imot|Jeg har skrevet hva jeg mener, uten å snakke stygt om noen # For: Klærne har en historie, og noen synes det er leit når den blir glemt. Imot: Punken handler jo om frihet, så da er det rart å lage regler. Jeg mener at alle må få kle seg som de vil, men at det er fint å finne ut hvor stilen kommer fra.`)]
  ],
  rask: `
Reggae kommer fra # Jamaica # Cuba|Japan|Irland
Hiphop startet i # Bronx # Wien|Detroit|London
«Gjør det selv» # punk # opera|disko|swing
K-pop kommer fra # Sør-Korea # Kina|USA|Brasil
Speilkule og fire på gulvet # disko # punk|reggae|marsj
Tunge riff # metal # reggae|vals|salme
Det som gjør deg til deg # identitet # notasjon|akustikk|dynamikk
Å høre til # tilhørighet # tonalitet|tekstur|triol
«Alle rockere er sinte» # stereotypi # faktum|kilde|symbol
Breaking hører til # hiphop # punk|reggae|vals`
});

// Viktige år for samisk musikk: [år, det som skjedde, kort]
const SAPMI7 = [
  [1905, "De eldste lydopptakene av joik som vi kjenner, ble gjort", "de eldste lydopptakene av joik"],
  [1968, "Nils-Aslak Valkeapää ga ut plata «Joikuja»", "plata «Joikuja»"],
  [1980, "Sverre Kjelsberg og Mattis Hætta sang «Sámiid ædnan» i Eurovision", "«Sámiid ædnan» i Eurovision"],
  [1981, "Det samiske teateret Beaivváš startet i Kautokeino", "teateret Beaivváš"],
  [1989, "Mari Boine ga ut albumet «Gula Gula»", "albumet «Gula Gula»"],
  [1991, "Festivalen Riddu Riđđu startet i Kåfjord", "festivalen Riddu Riđđu"],
  [1994, "Nils-Aslak Valkeapää joiket ved åpningen av OL på Lillehammer", "joik ved åpningen av OL på Lillehammer"],
  [2013, "Musikken «Vuelie» av Frode Fjellheim åpnet filmen «Frost»", "«Vuelie» i filmen «Frost»"],
  [2019, "KEiiNO tok med joik til Eurovision", "KEiiNO i Eurovision"],
  [2022, "«Sámi eatnan duoddariid» ble vedtatt som nasjonaljoik", "nasjonaljoiken"]
];
const TEKSTS = [
  { fra: 1, til: 3, tittel: "Du joiker noen", tekst: "En **joik** er en kort melodi som går i ring. Den kan ha få ord, eller bare stavelser. Joiken kan gjelde et menneske, et dyr eller et sted.\n\nI samisk tradisjon sier man ikke at joiken handler *om* noen. Man **joiker noen**. Joiken gjør at personen er til stede, også når hen er langt borte.\n\nEn personjoik hører til den som blir joiket, og ikke til den som laget den. Joiker til dyr og steder er felles.", sp: [
    [1, "Hvordan er melodien i en joik?", "kort, og den går i ring", ["lang, med mange deler", "alltid spilt på trommer", "skrevet for orkester"], "Det står i den første setningen."],
    [1, "Hva kan man joike?", "mennesker, dyr og steder", ["bare mennesker", "bare reinsdyr", "bare fjell"], "Alt dette kan ha en joik."],
    [2, "Hvem hører en personjoik til?", "den som blir joiket", ["den som laget den", "den som synger høyest", "den som tok den opp"], "Derfor må man spørre før man bruker en personjoik."],
    [3, "Hva er forskjellen på å synge *om* noen og å *joike noen*?", "Joiken gjør personen til stede", ["Joiken må være på norsk", "Joiken er alltid lengre", "Joiken kan bare brukes i bursdager"], "Mange sier at det kjennes som om personen er der."]] },
  { fra: 2, til: 5, tittel: "Forbudt, gjemt og funnet igjen", tekst: "På 1600- og 1700-tallet kalte misjonærer joiken og de samiske trommene for synd og trolldom. Hundrevis av trommer ble tatt fra samene eller brent. I dag kjenner vi til under hundre gamle trommer, og de fleste er på museer i Europa.\n\nSenere kom fornorskingen, da samer skulle bli mest mulig norske. Mange steder ble joiken forbudt på skolen og i kirken. Noen familier sluttet å joike, og andre joiket bare når ingen hørte det.\n\nMen joiken levde videre. I dag joikes det hjemme, på konserter, på festivaler og på film. Artisten **Marja Mortensson** har brukt gamle opptak fra arkivene for å lære sørsamiske joiker som nesten var glemt.", sp: [
    [2, "Hva skjedde med mange av de samiske trommene?", "De ble tatt eller brent", ["De ble solgt på konserter", "De ble laget om til gitarer", "De ble gjemt i en festival"], "Derfor er det så få gamle trommer igjen."],
    [3, "Hva var fornorskingen?", "At samer skulle bli mest mulig norske", ["At norske artister lærte å joike", "At joiken fikk norske noter", "At trommene ble sendt til Norge"], "Den varte lenge og gjorde at mange mistet språk og musikk."],
    [3, "Hvordan lærte Marja Mortensson nesten glemte joiker?", "Fra gamle opptak i arkiver", ["Fra et dataspill", "Fra kirkebøkene", "Fra en skolebok på engelsk"], "Opptakene er blitt en bro mellom fortid og nåtid."],
    [4, "Hvorfor sluttet noen familier å joike?", "De ble møtt med skam og forbud", ["De likte bedre å spille fele", "De hadde ikke tid lenger", "De hadde ikke instrumenter"], "Når noe blir forbudt og skammelig, slutter folk å lære det bort."],
    [5, "Hva kan det bety for en ungdom i dag å lære en joik fra slekta si?", "Å få tilbake en del av historien sin", ["Å slippe å lære andre sanger", "Å få bestemme over andres joiker", "Å måtte bli artist"], "Musikk kan knytte oss til dem som levde før oss."]] }
];
lag({
  id: "mu7-sapmi", kap: "Musikk og mennesker", navn: "Musikk fra Sápmi: joik og nye stemmer", ikon: "🌌",
  om: "Joiken er en av de eldste musikkformene i Europa, og den er mer levende enn på lenge. Møt artistene som bærer den videre.",
  forklar: () => [
    { t: "**Sápmi** er samenes område og strekker seg over Norge, Sverige, Finland og Russland.\n**Joik** er en av de eldste musikkformene i Europa som fortsatt er i bruk. På nordsamisk heter den *luohti*, på lulesamisk *vuolle* og på sørsamisk *vuelie*.", f: F.bilde("lavvo_joik", { maks: 350, navn: ["lavvo", "joiker", "baal"] }) },
    { t: "En joik er kort, og den går i ring uten en tydelig slutt. Man joiker ikke *om* noen. Man **joiker noen**: et menneske, et dyr eller et sted.\nEn personjoik hører til den som blir joiket. Derfor spør man før man bruker den.\nHer på siden spiller vi ikke av noen etterlignet joik. Den skal du få høre av samiske artister." },
    { t: "I flere hundre år ble joiken kalt synd. Trommer ble tatt og brent, og i fornorskingstiden var joik forbudt mange steder på skolen og i kirken.\nLikevel levde joiken videre. For mange samer handler den om identitet: om slekt, språk og steder man hører til." },
    { t: "**Nils-Aslak Valkeapää** (1943–2001), også kalt **Áillohaš**, ga ut «Joikuja» i 1968. Han satte joik sammen med gitar og andre instrumenter, og viste at tradisjon og nåtid kan gå sammen. I 1994 joiket han da OL åpnet på Lillehammer." },
    { t: "**Mari Boine** blandet joik, rock og jazz på «Gula Gula» i 1989. **Frode Fjellheim** skrev «Vuelie», som åpner filmen «Frost». **Ella Marie Hætta Isaksen** og bandet ISÁK blandet joik og elektronisk pop fram til 2023.", f: F.bilde("samisk_konsert", { maks: 370, navn: ["artist", "kofte", "gitar", "tangent"] }) },
    { t: "Det finnes to viktige samiske fellessanger, og de blandes ofte:\n**Sámi soga lávlla** er nasjonal*sangen*. Teksten er av Isak Saba.\n**Sámi eatnan duoddariid** er nasjonal*joiken*. Den er av Valkeapää og ble vedtatt i 2022.\nSamenes nasjonaldag er 6. februar." },
    { t: "Vil du bruke noe fra en annen kultur i musikken din? Spør, og si hvor det kommer fra. Ikke klipp ut en joik og legg den i en beat uten lov, og ikke herm for moro skyld.\nInviter heller en samisk musiker, eller hør på konserten til en." },
    { t: "**Prøv selv:** Finn tre samiske artister sammen med en voksen, for eksempel Mari Boine, Marja Mortensson og ISÁK. Hør én låt med hver. Skriv ned: Hvilke instrumenter hører du? Hva er gammelt, og hva er nytt? Hvordan ville du beskrevet stemningen?" }
  ],
  Q: `
1 # Hva er joik? # samisk vokalmusikk # en norsk pardans|et slags orgel|en sang på latin # Joik er en av de eldste musikkformene i Europa som fortsatt er i bruk.
1 # Hva heter samenes område? # Sápmi # Jotunheimen|Samoa|Svalbard # Det strekker seg over Norge, Sverige, Finland og Russland.
1 # Hva kan man joike? # en person, et dyr eller et sted # bare fjell|bare folk man er i slekt med|bare en motstander # Man joiker noen eller noe.
1 # Når er samenes nasjonaldag? # 6. februar # 17. mai|24. desember|1. april # Da synger mange «Sámi soga lávlla».
1 # Hvilken artist er kjent for å blande joik, rock og jazz? # Mari Boine # Edvard Grieg|Alan Walker|Ole Bull # Hun ga ut «Gula Gula» i 1989.
2 # Hva heter joik på nordsamisk? # luohti # vuelie|noaidi|lavvo # På sørsamisk heter det *vuelie*, og på lulesamisk *vuolle*.
2 # Hva heter joik på sørsamisk? # vuelie # luohti|gákti|goavddis # Låta som åpner filmen «Frost», har dette navnet.
2 # Hvem skrev musikken «Vuelie», som åpner filmen «Frost»? # Frode Fjellheim # Mari Boine|Isak Saba|Mattis Hætta # Han er sørsamisk komponist.
2 # Hvem joiket ved åpningen av OL på Lillehammer i 1994? # Nils-Aslak Valkeapää # Frode Fjellheim|Isak Saba|Marja Mortensson # Han ble også kalt Áillohaš.
2 # Hva heter den samiske nasjonalsangen? # Sámi soga lávlla # Gula Gula|Joikuja|Spirit in the Sky # Teksten er skrevet av Isak Saba.
2 # Hvor holdes festivalen Riddu Riđđu? # i Kåfjord # i Oslo|i Bergen|i Setesdal # Det er en urfolksfestival som har vært holdt siden 1991.
2 # Hvem eier en personjoik etter samisk tradisjon? # den som blir joiket # den som laget den|den som betaler mest|den som tok den opp # Derfor er det viktig å spørre.
3 # Hvorfor sier vi «samisk tromme» og ikke «runebomme»? # Tegnene på trommene er ikke runer # Ordet er for langt å skrive|Trommene ble laget i Danmark|Trommene hadde aldri noen tegn på skinnet # Samiske museer og institusjoner bruker ordet samisk tromme.
3 # Hvorfor var joiken nesten borte noen steder? # Den ble forbudt og kalt syndig # Den var for vanskelig å lære|Folk hadde glemt melodiene med vilje|Den passet ikke på radio # Særlig langs kysten i nord forsvant mye.
3 # Hva var nytt med «Joikuja» fra 1968? # Joik sammen med andre instrumenter # Joik oversatt til engelsk og norsk|Den første joiken som ble laget|Joik uten stemme # Valkeapää åpnet en ny vei for samisk musikk.
3 # Hva er forskjellen på nasjonalsangen og nasjonaljoiken? # Det er to ulike verk av to ulike personer # Det er samme verk på to språk|Den ene brukes bare i Norge|Sangen er fra Finland, og joiken er fra Sverige # *Sámi soga lávlla* har tekst av Isak Saba. *Sámi eatnan duoddariid* er av Nils-Aslak Valkeapää.
3 # Hvordan brukte Marja Mortensson gamle opptak i arkivene? # Hun lærte joiker som nesten var glemt # Hun brukte dem som bakgrunnsstøy på scenen|Hun solgte dem til museer|Hun oversatte dem til latin # Slik ble gamle joiker levende igjen.
3 # «Sámiid ædnan» var med i Eurovision i 1980. Hva var bakgrunnen for sangen? # Kampen om Alta-vassdraget # Et dataspill om vikinger|En skirennkonkurranse|Åpningen av en ny flyplass # Mange samer protesterte mot at elva skulle bygges ut.
4 # Hvorfor er det problematisk å klippe en joik inn i en beat uten å spørre? # Den kan tilhøre en bestemt person # Joik har alltid feil tempo|Joik må alltid spilles sammen med tromme|Joik kan ikke tas opp # Den som blir joiket, og familien, kan ha sterke følelser knyttet til den.
4 # Hvordan kan en moderne poplåt med joik styrke identitet? # Unge hører sitt eget språk og sin egen musikk i nåtiden # Den gjør at de eldste slipper å lære bort noe mer|Den viser at alle samer liker pop|Den gjør joiken lettere å telle # Tradisjoner lever når nye generasjoner bruker dem på sin måte.
4 # Noen mener at joik bare bør framføres slik den var i gamle dager. Hva kan et motargument være? # Levende tradisjoner har alltid forandret seg # Gammel musikk er alltid kjedelig for de unge|Ingen vet hva joik er lenger|Nye instrumenter er alltid bedre # Begge syn finnes, også blant samer. Mange gjør begge deler.
4 # En klasse skal feire 6. februar. Hva er den beste ideen? # Høre samiske artister og lære hvem de er # Be en samisk elev om å joike for klassen|Kle seg ut som samer|Lage tulleord som ligner på joik # Ingen elev skal måtte representere en hel gruppe.
5 # Hva har joikens historie og hiphopens historie til felles? # Musikken ga stemme til folk som ikke ble hørt # Begge ble oppfunnet på 1970-tallet|Begge begynte på gatefester i store byer|Begge er laget av profesjonelle orkestre # De er veldig ulike, men begge har betydd mye for identitet og stolthet.
5 # Et filmselskap vil ha «noe som høres samisk ut». Hva bør de gjøre? # Ansette en samisk komponist og høre på rådene # Lage noe selv og kalle det joik|Bruke en gammel personjoik fra nett|Skrive «samisk» på rulleteksten og bruke fløyte # Slik får de både god musikk og respekt for dem det gjelder.
5 # Hvorfor kan et lydopptak fra 1913 være viktig for noen i dag? # De kan høre stemmer fra sin egen slekt # Gamle opptak har alltid best lyd|Det viser hvordan radioen virket|Det kan spilles raskere enn nye opptak # Karl Tiréns opptak av joik fra 1913–1915 er med på UNESCOs liste *Memory of the World*.`,
  P: `
1 # Joik er levende musikk i dag # Joik er noe som bare fantes i gamle dager
1 # Man kan joike et dyr # Man kan bare joike konger
2 # En personjoik hører til den som blir joiket # En personjoik hører til den som laget den
2 # Sápmi strekker seg over fire land # Sápmi ligger bare i Norge
3 # Joik var forbudt på skolen mange steder # Joik har alltid vært fag på skolen
3 # Moderne artister blander joik med pop og rock # Joik kan ikke brukes sammen med andre instrumenter
4 # Man bør spørre før man bruker en joik i egen musikk # En joik er fri å bruke fordi den er gammel
4 # Musikk kan være en del av kampen for rettigheter # Musikk har aldri noe med rettigheter å gjøre
5 # Tradisjoner kan forandre seg og likevel være ekte # En tradisjon er bare ekte hvis den er uforandret`,
  B: `
1 # Sápmi # samenes område, som ligger i fire land
1 # joik # samisk vokalmusikk som ofte går i ring
2 # luohti # joik på nordsamisk
2 # vuelie # joik på sørsamisk
2 # vuolle # joik på lulesamisk
2 # gákti # samisk kofte
2 # Riddu Riđđu # urfolksfestival i Kåfjord
3 # Sámi soga lávlla # den samiske nasjonalsangen
3 # fornorsking # da samer skulle bli mest mulig norske
3 # urfolk # folk som bodde i et område før dagens stater ble til
4 # noaidi # religiøs leder som brukte trommen i eldre tid`,
  K: `
4 # Sett det som skjedde med joiken, i rekkefølge. # Trommer og joik blir kalt trolldom av misjonærer|Joik blir forbudt på mange skoler|Valkeapää gir ut «Joikuja»|Mari Boine gir ut «Gula Gula»|«Vuelie» åpner filmen «Frost» # 1600- og 1700-tallet, fornorskingstiden, 1968, 1989 og 2013.
3 # Du vil bruke en joik i et skoleprosjekt. Sett stegene i en god rekkefølge. # Finn ut hvem joiken gjelder, og hvem som eier den|Kontakt personen eller familien og spør|Vent på svar|Bruk joiken slik dere er blitt enige om, med navn # Er svaret nei, finner man på noe annet.`,
  Y: `
1 # Samenes område heter [Sápmi|Samoa|Skottland]. Samisk vokalmusikk heter [joik|rap|kanon]. # Musikken har røtter langt tilbake.
2 # På nordsamisk heter joik [luohti|gákti|lavvo], og på sørsamisk heter det [vuelie|noaidi|kofte]. # Det finnes flere samiske språk.
3 # Man joiker [noen|over noen|mot noen]. En personjoik hører til [den som blir joiket|den som laget den|publikum]. # Det er en viktig forskjell fra vanlige sanger.
4 # I [fornorskingstiden|vikingtiden|steinalderen] ble joik forbudt mange steder på skolen og i [kirken|skogen|fjøset]. # Mye ble borte, men ikke alt.`,
  S: [
    { n: [2, 5], sp: "Er dette mest knyttet til tradisjonen eller til nyere scenemusikk?", k: ["Tradisjonen", "Nyere scenemusikk"], t: `0 # joike en venn hjemme
0 # lære en joik av bestemor
0 # joik uten instrumenter
0 # joike reinflokken på vidda
1 # joik med synthesizer og trommer
1 # joik i Eurovision
1 # joik i åpningen av en film
1 # joik sammen med elgitar på en festival`, hint: "Tenk på hvor det skjer, og om det er instrumenter med. Husk at begge deler er like ekte." },
    { n: [3, 5], sp: "Er det en respektfull måte å møte samisk musikk på?", k: ["Respektfullt", "Ikke respektfullt"], t: `0 # spørre før man bruker en joik
0 # si navnet på artisten og hvor hen kommer fra
0 # invitere en samisk musiker til skolen
0 # kjøpe billett til en samisk konsert
1 # herme etter joik for å få folk til å le
1 # klippe en personjoik inn i en beat i hemmelighet
1 # presse en samisk elev til å joike
1 # kalle joik «bare rare lyder»`, hint: "Hvordan ville du selv blitt møtt?" }
  ],
  I: [
    { b: "samisk_konsert", n: [1, 3], hvor: "Hvor er", d: `
1 # gitar # elgitaren # viser at joik kan blandes med rock
1 # tromme # trommene # gir rytmen under joiken
1 # publikum # publikum # hører og ser på
2 # kofte # koften # heter gákti på nordsamisk
2 # tangent # synthesizeren # er elektronisk og har tangenter` }
  ],
  V: { Q: 3.2, P: .9, B: 1, K: .4, Y: .8, S: 1, I: .5 },
  X: [
    [2.2, 1, 5, (r, n) => { const t = r.av(TEKSTS.filter(x => n >= x.fra && n <= x.til)), l = t.sp.filter(s => s[0] <= n), v = l.length <= 3 ? l : r.trekk(l, 3); return { passasje: { tittel: t.tittel, tekst: t.tekst }, deler: t.sp.filter(s => v.includes(s)).map(s => ({ type: "valg", sp: s[1], svar: s[2], feil: s[3], losning: s[4], hint: "Finn stedet i teksten der det står noe om dette." })) }; }],
    [2.2, 2, 5, (r, n) => { const v = r.hel(1, n < 4 ? 2 : 3); if (v === 1) { const l = r.trekk(SAPMI7, 4).sort((a, b) => a[0] - b[0]); if (l.some((x, i) => i && x[0] - l[i - 1][0] < (n < 4 ? 5 : 2))) return null; return { type: "rekke", sp: "Sett det som skjedde, i rekkefølge. Det eldste først.", svar: l.map(x => stor1(x[2])), losning: `${l.map(x => `${x[0]}: ${x[2]}`).join(". ")}.`, hint: "Finn det du er sikrest på, og plasser resten før eller etter." }; } if (v === 2) { const [a, b, c, d] = r.trekk(SAPMI7, 4), x = [a, b, c, d].sort((p, q) => p[0] - q[0]); if (x[1][0] - x[0][0] < 4) return null; return { type: "valg", sp: "Hva skjedde først?", svar: stor1(x[0][2]), feil: x.slice(1).map(q => stor1(q[2])), losning: `${x[0][1]} i ${x[0][0]}. De andre kom i ${og(x.slice(1).map(q => q[0]))}.`, hint: "Tenk på om det handler om de første opptakene, om plater, om film eller om i dag." }; } const [a, b] = r.trekk(SAPMI7.filter(x => x[0] > 1950), 2).sort((p, q) => p[0] - q[0]); if (b[0] - a[0] < 3) return null; return { type: "tall", sp: `${a[1]} i ${a[0]}. ${b[1]} i ${b[0]}. Hvor mange år gikk det mellom?`, svar: b[0] - a[0], enhet: "år", losning: `${b[0]} − ${a[0]} = ${b[0] - a[0]} år.`, hint: "Regn fra det eldste årstallet og opp til det nyeste." }; }],
    [1.2, 3, 5, skriv(`
3 # Hør en låt med en samisk artist sammen med en voksen. Skriv hvem artisten er, hva du hører, og hvilken stemning låta har. # Jeg har skrevet navnet på artisten og låta|Jeg har nevnt instrumenter eller stemmer|Jeg har beskrevet stemningen med egne ord # Vi hørte «Gula Gula» med Mari Boine. Jeg hørte trommer som går i et jevnt mønster, gitar og en sterk stemme som er helt nær mikrofonen. Musikken gjentar seg nesten som en sirkel. Jeg synes stemningen er alvorlig, men også trygg.
4 # Hvorfor tror du joiken har vært viktig for mange samers identitet? Bruk det du har lært. # Jeg har skrevet om historien|Jeg har brukt ordet identitet eller tilhørighet|Jeg skriver om joik som noe som lever i dag # Joiken knytter folk til slekta, språket og stedene deres. Da den ble forbudt mange steder, var det som å få høre at man selv var feil. Når unge i dag joiker på store scener, viser de at de er stolte av identiteten sin, og andre kan lære av dem.
5 # En venn har funnet en joik på nett og vil bruke den i en låt. Skriv hva du ville sagt. # Jeg har forklart hvorfor det ikke er greit å bare ta den|Jeg har skrevet hvem vennen kan spørre|Jeg har foreslått noe annet vennen kan gjøre # Jeg ville sagt at det er fint at du liker joiken, men at den kan tilhøre en bestemt person. Finn ut hvem som joiker, og skriv til artisten. Får du nei eller ikke svar, kan du lage din egen melodi i stedet, eller spørre om en samisk musiker vil være med på låta.`)]
  ],
  rask: `
Samenes land # Sápmi # Samoa|Lofoten|Karelen
Joik på nordsamisk # luohti # vuelie|vuolle|gákti
Joik på sørsamisk # vuelie # luohti|vuolle|lavvo
Samenes nasjonaldag # 6. februar # 17. mai|7. juni|1. mars
Skrev «Vuelie» # Fjellheim # Boine|Saba|Hætta
«Gula Gula» # Mari Boine # Isak Saba|KEiiNO|Jannok
Teksten til nasjonalsangen # Isak Saba # Mari Boine|Fjellheim|Kygo
Laget nasjonaljoiken # Valkeapää # Boine|Kjelsberg|Saba
Festival i Kåfjord # Riddu Riđđu # Øya|Bukta|Hove
Samisk kofte # gákti # luohti|noaidi|lavvo`
});

// Tall fra Verdens helseorganisasjon for voksne: [desibel, hvor lenge i løpet av en uke, minutter]
const TRYGT7 = [[80, "40 timer", 2400], [85, "12,5 timer", 750], [90, "4 timer", 240], [95, "1 time og 15 minutter", 75], [100, "20 minutter", 20], [105, "8 minutter", 8], [110, "2,5 minutter", 2.5]];
// Lyder: [navn, desibel]
const LYD7 = [["svak hvisking", 30], ["vanlig samtale", 60], ["ringeklokke", 80], ["motorsykkel", 95], ["hårføner tett på øret", 100], ["bilhorn", 105], ["rop rett i øret", 110], ["sirene tett på", 120], ["trykkluftbor", 130]];
const LAANG7 = { hvisk: "svak hvisking", prat: "vanlig samtale", klokke: "ringeklokke", mc: "motorsykkel", foner: "hårføner", oret: "rop rett i øret", sirene: "sirene" };
lag({
  id: "mu7-horsel", kap: "Musikk og mennesker", navn: "Hørselen: ta vare på ørene", ikon: "👂",
  om: "Slik hører du, og slik kan du nyte musikk høyt og lenge resten av livet. Mål lydstyrke, og planlegg en konsert.",
  forklar: () => [
    { t: "Lyd er små trykkbølger i lufta. De går inn i **øregangen** og får **trommehinna** til å svinge. Tre bittesmå bein sender svingningene videre til **sneglehuset**. Der gjør tusenvis av **hårceller** dem om til signaler, og **hørselsnerven** sender signalene til hjernen.", f: F.bilde("oret_inni", { maks: 380, navn: ["hinne", "bein", "snegle", "nerve"] }) },
    { t: "Hårcellene er sårbare. Er lyden for sterk, eller varer den for lenge, kan de bli ødelagt, og de vokser ikke ut igjen.\nTegn på at ørene har fått for mye, er **piping** (tinnitus) eller at alt høres dumpt ut." },
    { t: "Lydstyrke måles i **desibel (dB)**. Velg en lyd, og se hvor lenge det er trygt å høre på den. Tallene er fra Verdens helseorganisasjon og gjelder voksne i løpet av én uke. Barn bør holde seg litt lavere: 75 dB i 40 timer i uka.", f: F.sim("lydstyrke", { lyd: "prat" }) },
    { t: "Desibel er en litt rar skala. Hver gang tallet øker med **10**, høres lyden omtrent dobbelt så sterk ut. Samtidig blir den trygge tiden mye kortere:\n80 dB: 40 timer i uka\n90 dB: 4 timer\n100 dB: 20 minutter" },
    { t: "Øretelefoner er helt greit når du bruker dem lurt. **60/60-regelen** er lett å huske: ikke over 60 prosent volum, og en pause etter 60 minutter. Med støydemping slipper du å skru opp for å overdøve bussen.\nMobilen kan ofte varsle deg når det blir for høyt.", f: F.bilde("horselvern", { maks: 360, navn: true }) },
    { t: "På konsert og på øving:\n**Ørepropper** demper lyden, men du hører fortsatt musikken godt.\n**Avstand:** Ikke stå rett foran høyttalerne.\n**Pauser:** Gå ut i ti minutter hver time.\n**Armlengde-regelen:** Må du rope til en som står en armlengde unna, er det for høyt." },
    { t: "Hørselen er forskjellig fra person til person. Noen hører lite eller ingenting, noen bruker høreapparat, og noen har øresus eller er ekstra følsomme for lyd. Alle kan oppleve musikk: gjennom vibrasjoner, rytme, lys, tegnspråk og dans.\nPiper det i ørene lenge, eller hører du dårligere, så si fra hjemme eller til **helsesykepleieren**." },
    { t: "**Prøv selv:** Legg hånden på en høyttaler, et bord eller en ballong mens musikken spiller. Kjenner du bassen? Sjekk så volumet på mobilen din. Hvor mange prosent bruker du? Lag en «trygg-lyd»-plakat for øvingsrommet." }
  ],
  Q: `
1 # Hva måler vi lydstyrke i? # desibel # sekunder|meter|kilo # Vi skriver dB.
1 # Hva kan ørepropper gjøre på en konsert? # beskytte hørselen # gjøre musikken raskere|bytte språk i sangen|slå av lyset # Du hører fortsatt musikken godt.
1 # Det piper i ørene etter en konsert. Hva betyr det? # Ørene har fått for mye lyd # Du har hørt en ny tone|Du trenger mer musikk|Du er musikalsk # Gi ørene hvile. Går det ikke over, så si fra til en voksen eller helsesykepleieren.
1 # Hvor er det best å stå på en høy konsert? # et stykke unna høyttalerne # rett foran høyttaleren|med hodet inni høyttaleren|under scenen ved høyttalerne # Avstand demper lyden.
1 # Hva er lurt når du bruker øretelefoner lenge? # ta pauser # skru opp litt hvert kvarter|sove med full lyd|bruke bare ett øre på full styrke # Ørene trenger hvile, akkurat som musklene.
2 # Hva heter den tynne huden som svinger når lyden treffer øret? # trommehinna # sneglehuset|øreflippen|stemmebåndet # Den sender svingningene videre til de tre små beina.
2 # Hvor sitter hårcellene? # i sneglehuset # i øregangen|på øreflippen|i trommestikkene # De gjør svingninger om til signaler til hjernen.
2 # Hva skjer med hårceller som er ødelagt av sterk lyd? # De vokser ikke ut igjen # De blir sterkere|De vokser ut på en uke|De flytter seg til det andre øret # Derfor er det viktig å passe på mens man er ung.
2 # Hva sier 60/60-regelen? # Høyst 60 prosent volum, og pause etter 60 minutter # 60 sanger på 60 minutter|Minst 60 prosent volum i de første 60 minuttene|60 meter unna i 60 sekunder # Den er lett å huske når du bruker øretelefoner.
2 # Hva er tinnitus? # lyd i ørene som ikke kommer utenfra # et instrument fra Italia|en skade på stemmebåndene etter roping|et mål på volum # Mange beskriver det som piping eller susing.
2 # Omtrent hvor sterk er en vanlig samtale? # 60 dB # 10 dB|100 dB|130 dB # Hvisking er rundt 30 dB.
2 # Hva er armlengde-regelen? # Må du rope til en som er en armlengde unna, er det for høyt # Man må stå minst en armlengde fra den som synger på scenen|Gitaren må holdes en armlengde fra kroppen|Du må strekke ut armen når du klapper # Den virker uten noe måleapparat.
3 # Hvorfor er det lurt med støydempende øretelefoner på bussen? # Du trenger ikke skru opp for å overdøve støyen # Støyen utenfra blir gjort om til en del av musikken|Musikken blir automatisk gratis|Støyen gjør ørene sterkere # Mange skrur opp volumet uten å merke det når det er støy rundt dem.
3 # Lyden øker fra 80 til 90 dB. Hvordan opplever vi det omtrent? # dobbelt så sterkt # nesten likt|halvparten så sterkt|ti ganger så dypt # En økning på 10 dB oppleves omtrent som en dobling.
3 # Hva betyr mest for om lyden kan skade? # både hvor sterk den er, og hvor lenge den varer # bare hvilken sjanger det er|bare om du liker musikken|bare hvilke instrumenter som spiller, og hvor mange de er # Kort tid med litt sterk lyd kan gå fint. Mange timer kan være for mye.
3 # Hvorfor bruker profesjonelle musikere ofte ørepropper? # De øver mange timer med sterk lyd # De liker ikke egen musikk|De vil ikke høre feilene til de andre|De har kalde ører # Spesielle ørepropper demper likt i bass og diskant, så musikken fortsatt høres riktig ut.
3 # Hvorfor er det ekstra viktig å passe på små barns ører på konsert? # De kan ikke alltid si fra at det er for høyt # De hører bare lyse toner|De har tykkere trommehinner enn voksne har|De må sitte nærmest scenen # Hørselsklokker som passer til barnehodet, er en god løsning.
4 # 100 dB er trygt i 20 minutter i uka for voksne. Hva er rimeligst å gjøre på en konsert på to timer med 100 dB? # Bruke ørepropper og stå lenger unna # Høre på de første to timene og hvile etterpå|Snu det ene øret bort|Holde seg for ørene i pausen # Ørepropper senker lyden som når inn til trommehinna.
4 # Bandet øver i et lite rom med harde vegger. Hva hjelper best mot høy lyd? # Skru ned og henge opp noe mykt # Åpne en boks brus|Flytte alle nærmere hverandre|Spille raskere så det blir kortere # Harde vegger kaster lyden tilbake. Tepper, sofaer og gardiner demper.
4 # I musikktimen klager én elev over at det er for høyt, mens de andre synes det er greit. Hva er best? # Skru ned, for hørsel er forskjellig # Spørre flertallet, for de har rett|Si at hen må venne seg til det|Be eleven gå ut hver gang # Noen er mer følsomme enn andre. Det kan også være et tidlig tegn på at det faktisk er for høyt.
4 # Hvorfor merker man ofte ikke skaden med en gang? # Den kommer litt etter litt over mange år # Den setter seg i beina først|Ørene kjenner det først neste gang det er konsert|Hjernen er best på høye lyder # Derfor er vaner viktigere enn én enkelt sang.
5 # Du er lydtekniker på en skolekonsert med småsøsken i salen. Hva er den beste planen? # Avtale et tak for lydstyrken og måle underveis # Skru opp når noen klager over at det er lavt|La hvert band bestemme sin egen styrke|Sette de minste rett foran høyttalerne # Tilby også hørselsvern ved døra og et stille rom til pauser.
5 # En venn sier: «Jeg har hørt på full styrke i et år, og ørene mine er fine.» Hva er det beste svaret? # Skader kan bygge seg opp uten at du merker det # Da er du blant dem som ikke trenger ører|Da kan du trygt skru opp enda mer|Ører blir sterkere av trening # Foreslå 60/60-regelen i stedet for å skremme.
5 # Hvordan kan en konsert bli god for både hørende og døve? # Tegnspråktolk, lys i takt og gulv som vibrerer # Skru lyden så høyt at alle hører den|Ha en egen konsert for døve, uten musikk|Sette teksten på en plakat utenfor # Når flere sanser er med, får flere en rik opplevelse.`,
  P: `
1 # Pauser er bra for ørene # Ørene blir aldri slitne
1 # Ørepropper kan brukes på konsert # Ørepropper er bare til svømming
2 # Hårcellene i øret vokser ikke ut igjen # Ødelagte hårceller vokser ut igjen på noen uker
2 # Lydstyrke måles i desibel # Lydstyrke måles i liter
3 # Både styrke og tid har noe å si # Bare styrken har noe å si, ikke tiden
3 # Øretelefoner er greit når volumet er passe # Øretelefoner er alltid farlige
4 # 90 dB er tryggere enn 100 dB # 100 dB er bare litt sterkere enn 90 dB, så tiden er den samme
4 # Døve kan oppleve musikk # Musikk er bare for dem som hører
5 # Folk tåler lyd ulikt # Hvis noen tåler høy lyd, gjør alle det`,
  B: `
1 # desibel # måleenhet for lydstyrke
1 # ørepropper # settes i øregangen og demper lyden
2 # trommehinne # tynn hinne som svinger når lyden treffer
2 # sneglehus # del av øret der hårcellene sitter
2 # hårceller # gjør svingninger om til signaler
2 # hørselsnerve # sender signalene til hjernen
2 # tinnitus # piping eller susing i ørene
3 # støydemping # gjør at du hører mindre av lyden rundt deg
3 # høreapparat # gjør lyder sterkere for en som hører dårlig
4 # vibrasjon # raske svingninger man kan kjenne på kroppen`,
  K: `
2 # Følg lyden gjennom øret. Sett delene i rekkefølge. # øregangen|trommehinna|de tre små beina|sneglehuset med hårcellene|hørselsnerven|hjernen # Fra trykkbølger i lufta til noe vi opplever som musikk.
3 # Sett lydene i rekkefølge fra svakest til sterkest. # svak hvisking (30 dB)|vanlig samtale (60 dB)|motorsykkel (95 dB)|sirene tett på (120 dB) # Hver økning på 10 dB høres omtrent dobbelt så sterk ut.`,
  Y: `
1 # Lydstyrke måles i [desibel|gram|takter]. På en høy konsert kan du bruke [ørepropper|solbriller|votter]. # Da kan du høre på lenger.
2 # Lyden får [trommehinna|øreflippen|nesen] til å svinge. I [sneglehuset|øregangen|halsen] gjør hårceller svingningene om til signaler. # Signalene går til hjernen gjennom en nerve.
3 # Øker lyden med [10|1|100] dB, høres den omtrent dobbelt så sterk ut. Da blir den trygge tiden [kortere|lengre|den samme]. # Gå noen skritt bort, så synker styrken.
4 # Har du pipelyd som ikke går over, bør du snakke med [helsesykepleieren|rektor|gitarlæreren]. Hårceller som er [ødelagt|slitne i dag|korte], vokser ikke ut igjen. # Det er bedre å spørre én gang for mye.`,
  S: [
    { n: [1, 3], sp: "Er det bra eller dårlig for ørene?", k: ["Bra for ørene", "Dårlig for ørene"], t: `0 # ta en pause etter en time
0 # stå et stykke fra høyttaleren
0 # bruke ørepropper på konsert
0 # skru ned når det piper
0 # bruke støydemping på bussen
1 # rope rett inn i øret til noen
1 # sove med høy musikk i øretelefonene
1 # stå rett foran høyttaleren i to timer
1 # skru opp til man ikke hører andre
1 # øve på trommer uten vern hver dag`, hint: "Blir det mer eller mindre lyd inn i øret, og hvor lenge?" },
    { n: [3, 5], sp: "Hvor lenge i uka er lydstyrken trygg for voksne?", k: ["Mer enn én time", "Mindre enn én time"], t: `0 # 80 dB, som en ringeklokke
0 # 85 dB, som tett trafikk
0 # 90 dB, som en gressklipper
0 # 95 dB, som en motorsykkel
1 # 100 dB, som en hårføner tett på øret
1 # 105 dB, som et bilhorn
1 # 110 dB, som et rop rett i øret
1 # 120 dB, som en sirene tett på`, hint: "Ved 95 dB er grensen litt over én time. Hva skjer når tallet øker?" }
  ],
  I: [{ b: "oret_inni", n: [1, 4], hvor: "Hvor er", d: `
1 # ytre # øremuslingen # fanger lyden utenfra
2 # hinne # trommehinna # svinger når lyden treffer
2 # bein # de tre små beina # sender svingningene videre inn
2 # snegle # sneglehuset # har hårceller som lager signaler
3 # nerve # hørselsnerven # sender signalene til hjernen` }],
  V: { Q: 3.4, P: .9, B: .9, K: .5, Y: .8, S: 1, I: 1.2 },
  X: [
    [2.6, 2, 5, (r, n) => { const v = r.hel(1, n < 3 ? 2 : n < 5 ? 4 : 5), tab = F.tabell([["Lydstyrke", "Trygg tid i uka (voksne)"], ...TRYGT7.map(x => [`${x[0]} dB`, x[1]])]); if (v === 1) { const x = r.av(TRYGT7), f = r.trekk(TRYGT7.filter(q => q !== x), 3); return { type: "valg", sp: `Hvor lenge i uka er det trygt å høre på lyd på ${x[0]} dB?`, fig: tab, svar: x[1], feil: f.map(q => q[1]), losning: `Tabellen viser ${x[1]} ved ${x[0]} dB.`, hint: "Finn riktig rad i tabellen." }; } if (v === 2) { const [a, b, c, d] = r.trekk(LYD7, 4), s = [a, b, c, d].sort((p, q) => q[1] - p[1]); if (s[0][1] - s[1][1] < 10) return null; return { type: "valg", sp: "Hvilken lyd er sterkest?", svar: s[0][0], feil: s.slice(1).map(q => q[0]), losning: `${s.map(q => `${stor1(q[0])}: omtrent ${q[1]} dB`).join(". ")}.`, hint: "Tenk på hvilken lyd du måtte holdt deg for ørene for." }; } if (v === 3) { const x = r.av(TRYGT7.filter(q => q[2] >= 20 && q[2] <= 750)), m = x[2], u = r.av([.25, .5, .2, .4].filter(k => Number.isInteger(m * k))) || .5, brukt = Math.round(m * u); return { type: "tall", sp: `En låt spilles på ${x[0]} dB. Den trygge tiden er ${m} minutter i uka. Du har hørt i ${brukt} minutter. Hvor mange minutter er igjen?`, svar: m - brukt, enhet: "minutter", losning: `${m} − ${brukt} = ${m - brukt} minutter.`, hint: "Trekk fra tiden du har brukt." }; } if (v === 4) { const a = r.av([60, 70, 80]), k = r.av([1, 2, 3]), b = a + 10 * k; return { type: "tall", sp: `Lyden øker fra ${a} til ${b} dB. Omtrent hvor mange ganger så sterk høres den ut?`, svar: 2 ** k, enhet: "ganger", losning: `${b} − ${a} = ${10 * k} dB. Hver økning på 10 dB dobler: ${Array(k).fill(2).join(" · ")} = ${2 ** k}.`, hint: "Hvor mange ganger 10 er økningen? Doble én gang for hver." }; } const min = r.av([3, 4, 5]), g = r.av([[100, 20], [95, 75]]), ant = Math.floor(g[1] / min); return { type: "tall", sp: `Du hører på en spilleliste på ${g[0]} dB. Trygg tid er ${g[1]} minutter i uka. Hver låt varer ${min} minutter. Hvor mange hele låter rekker du?`, svar: ant, enhet: "låter", losning: `${ant} · ${min} = ${ant * min} minutter, og det er innenfor ${g[1]}. En låt til ville blitt ${(ant + 1) * min} minutter. Skrur du ned til 80 dB, har du 40 timer.`, hint: "Hvor mange ganger går låtlengden opp i den trygge tiden?" }; }],
    [1.4, 2, 4, (r, n) => { const kn = r.trekk(Object.keys(LAANG7), n < 4 ? 4 : 5), db = { hvisk: 30, prat: 60, klokke: 80, mc: 95, foner: 100, oret: 110, sirene: 120 }, l = kn.sort((a, b) => db[a] - db[b]); if (kn.includes("mc") && kn.includes("foner")) return null; return { type: "rekke", sp: "Sett lydene i rekkefølge fra svakest til sterkest.", svar: l.map(k => stor1(LAANG7[k])), losning: `${l.map(k => `${stor1(LAANG7[k])}: omtrent ${db[k]} dB`).join(". ")}.`, hint: "Begynn med den svakeste, og tenk på hvilken du ville holdt deg for ørene for." }; }],
    [1.4, 3, 5, skriv(`
3 # Skriv fire råd til en plakat i øvingsrommet, så alle tar vare på ørene. # Jeg har fire råd|Rådene er korte og lette å huske|Minst ett råd handler om pauser # Skru opp gleden, ikke volumet! 1. Ta en pause hver time. 2. Heng ørepropper ved døra, så alle kan låne nye. 3. Still forsterkeren så den peker mot ørene dine, ikke mot knærne, for da slipper du å skru opp. 4. Må du rope for å bli hørt, skrur vi ned.
4 # Planlegg lyden på en skolekonsert i gymsalen. Skriv hva dere gjør før, under og etter. # Jeg har skrevet hva vi gjør før|Jeg har skrevet hva vi gjør under|Jeg har tenkt på dem som er følsomme for lyd # Før: Vi måler lyden under lydprøven og avtaler et tak. Vi legger ørepropper ved inngangen og lager et stille rom. Under: En lydvakt måler hvert kvarter, og ingen får stå rett ved høyttaleren. Vi har pause midt i. Etter: Vi spør publikum om det var passe høyt, og skriver det ned til neste gang.
5 # En venn hører alltid på full styrke og synes du maser. Skriv hva du ville sagt, så vennen får lyst til å skru ned. # Jeg har brukt minst ett faktum|Jeg er vennlig og ikke belærende|Jeg har et forslag vennen kan prøve # Jeg skjønner godt at du liker å kjenne bassen. Men de små hårcellene i øret vokser ikke ut igjen, og jeg vil jo at vi skal gå på konserter sammen når vi er femti. Prøv støydempingen, så hører du alle detaljene på 60 prosent. Hvis du ikke hører forskjell etter en uke, skal jeg slutte å mase.`)]
  ],
  rask: `
Måler lydstyrke # desibel # liter|volt|meter
60 % volum i høyst # 60 minutter # 6 timer|60 timer|6 dager
Vanlig samtale # 60 dB # 100 dB|120 dB|10 dB
Hvisking # 30 dB # 90 dB|60 dB|110 dB
Piping i ørene # tinnitus # tremolo|triller|tessitura
Hårcellene sitter i # sneglehuset # øregangen|øreflippen|halsen
Svinger først # trommehinna # nerven|hjernen|sneglehuset
+10 dB høres ut som # dobbelt så sterkt # likt|halvparten|ti ganger
Beskytter på konsert # ørepropper # solbriller|lue|hansker
Trygg tid ved 100 dB # 20 min # 20 timer|4 timer|40 timer`
});

}
