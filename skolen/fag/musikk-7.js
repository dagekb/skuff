/* Musikk, 7. trinn, første del (lese og spille sammen, og fra fortid til nåtid). Formatet står i OPPSKRIFT.md, tegningene og lydene i tegn/musikk.js, sanger.js, instrumenter.js og musikkliv.js, og planen i plan/musikk-7.js. */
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

// Små partiturer laget til oppgavene, med 3–4 stemmer og fire takter: [navn på stemmen, instrument til lyden, noter, nøkkel]
const PART = [
  { t: "Morgenbussen", bpm: 104, st: [["Fløyte", "floyte", "r:4 | r:4 | D5 C5 B4 G4 | C5:4"], ["Klarinett", "klarinett", "E4 G4 E4 G4 | F4 A4 F4 A4 | D4 G4 D4 G4 | E4:4"], ["Cello", "cello", "C3:4 | F2:4 | G2:4 | C3:4", "f"], ["Skarptromme", "skarptromme", "r:4 | x x x x | x x:.5 x:.5 x x | x r:3", "slag"]] },
  { t: "Regn på taket", bpm: 92, st: [["Fiolin", "fiolin", "A4:2 C5:2 | A4:2 F4:2 | B4 A4 G4 B4 | A4:4"], ["Trompet", "trompet", "r:4 | C5 C5 A4:2 | D5 D5 B4:2 | C5:4"], ["Cello", "cello", "r:4 | r:4 | G2:2 G2:2 | A2:4", "f"], ["Trommer", "skarptromme", "x r x r | x r x r | x x:.5 x:.5 x r | x r:3", "slag"]] },
  { t: "Fader Jakob for tre", bpm: 108, st: [["Fiolin", "fiolin", "C5 D5 E5 C5 | C5 D5 E5 C5 | E5 F5 G5:2 | E5 F5 G5:2"], ["Klarinett", "klarinett", "r:4 | r:4 | C5 D5 E5 C5 | C5 D5 E5 C5"], ["Fagott", "fagott", "C3:2 G2:2 | C3:2 G2:2 | C3:2 G2:2 | C3:2 G2:2", "f"]] },
  { t: "Inn i hallen", bpm: 112, st: [["Trompet", "trompet", "G4 C5 C5:2 | B4 D5 D5:2 | B4 A4 G4:2 | C5:4"], ["Valthorn", "horn", "E4 E4 E4 E4 | D4 D4 D4 D4 | D4 D4 D4 D4 | E4:4"], ["Trombone", "trombone", "r:4 | G2:2 B2:2 | D3:2 G2:2 | C3:4", "f"], ["Skarptromme", "skarptromme", "x x:.5 x:.5 x x | x x:.5 x:.5 x x | r:4 | x r:3", "slag"]] },
  { t: "Stille kveld", bpm: 80, st: [["Obo", "obo", "r:4 | D5:2 A4:2 | B4:2 D5:2 | C5:4"], ["Harpe", "harpe", "A4 C5 E5 C5 | D4 F4 A4 F4 | G4 B4 D5 B4 | r:4"], ["Cello", "cello", "A2:4 | D3:4 | G2:4 | C3:4", "f"]] },
  { t: "Øvingsrommet", bpm: 116, st: [["Elgitar", "elgitar", "A4:.5 A4:.5 C5 A4:2 | F4:.5 F4:.5 A4 F4:2 | G4:.5 G4:.5 B4 G4:2 | A4:4"], ["Piano", "piano", "r:4 | C5 C5 C5 C5 | D5 D5 D5 D5 | C5:4"], ["Elbass", "elbass", "A2 A2 A2 A2 | F2 F2 F2 F2 | G2 G2 G2 G2 | A2:4", "f"], ["Trommer", "skarptromme", "r:4 | r:4 | x x x x:.5 x:.5 | x r:3", "slag"]] }
].map(p => ({ ...p, st: p.st.map(([navn, i, n, nokkel]) => ({ navn, i, n, nokkel, t: n.split(" | ") })) }));
const pfig = (p, o) => partitur(p.st, o);
// Partituret som lyd. bytt = { 1: "nye noter" } gir en stemme andre noter, bare = [0, 2] spiller bare noen av stemmene
const pspill = (p, { bytt = {}, bare } = {}) => ({ spor: p.st.map((s, j) => ({ n: (bytt[j] || s.n).replace(/ \| /g, " "), i: s.i, s: s.nokkel === "f" ? .7 : s.nokkel === "slag" ? .5 : .8, j })).filter(x => !bare || bare.includes(x.j)).map(({ j, ...x }) => x), bpm: p.bpm, takt: "4/4" });
const pause = t => /^r:4$/.test(t);
const BEST = { "Fløyte": "fløyta", Klarinett: "klarinetten", Cello: "celloen", Skarptromme: "skarptromma", Fiolin: "fiolinen", Trompet: "trompeten", Trommer: "trommene", Fagott: "fagotten", Valthorn: "valthornet", Trombone: "trombonen", Obo: "oboen", Harpe: "harpa", Elgitar: "elgitaren", Piano: "pianoet", Elbass: "elbassen" };
const ANDRE = ["Fløyte", "Trompet", "Harpe", "Fagott", "Fiolin", "Trombone"];
const andreInst = (r, p, uten) => r.trekk([...new Set([...p.st.map(s => s.navn), ...ANDRE])].filter(x => ![].concat(uten).includes(x)), 3);
// Navnene i partituret kommer først blant de gale svarene
const fraPart = (r, p, uten) => { const i = p.st.map(s => s.navn).filter(x => x !== uten), a = ANDRE.filter(x => !p.st.some(s => s.navn === x)); return [...r.bland(i), ...r.bland(a)].slice(0, 3); };

/* ---------- Kapittel 1: Les og spill sammen ---------- */
lag({
  id: "mu7-partitur", kap: "Les og spill sammen", navn: "Partitur: alle stemmene på én side", ikon: "🎼",
  om: "Et partitur viser hva alle spiller samtidig. Her lærer du å finne fram i det, følge med og bruke det når dere spiller sammen.",
  forklar: () => [
    { t: "Hør på dette lille stykket. Fire instrumenter spiller, men ikke alle er med hele tiden. Prøv å høre hvem som kommer inn når.", f: F.lyd(pspill(PART[0]), { t: "Hør hele stykket" }) },
    { t: "Slik ser det samme stykket ut som **partitur**. Hvert instrument har sin egen linje, som vi kaller en **stemme**. Alt som står rett under hverandre, spilles samtidig.\nLes fra venstre mot høyre, men se på alle linjene på én gang.", f: pfig(PART[0]) + F.lyd(pspill(PART[0]), { t: "Hør, og følg med", sakte: true }) },
    { t: "Først finner du riktig linje. Så finner du riktig **takt**. Tallene øverst teller taktene. Den gule ruten er klarinetten i takt 3.\nTaktstrekene går gjennom alle stemmene, så det er lett å se hvem som spiller i samme takt.", f: pfig(PART[0], { merk: [1, 3] }) },
    { t: "Et lite, svart rektangel som henger under en linje, er **pause i hele takten**. Fløyta har pause i takt 1 og 2. Den som har pause, teller taktene: 1-2-3-4, 2-2-3-4 … Da kommer du inn på riktig sted.", f: pfig(PART[0], { merk: [0, 1] }) + F.lyd(pspill(PART[0], { bare: [0, 2] }), { t: "Hør fløyta og celloen" }) },
    { t: "I store partiturer står instrumentene i **familier**, og rekkefølgen er nesten alltid den samme ovenfra og ned: treblås, messing, slagverk og stryk. Solister og kor står ofte rett over strykerne.\nI et band finnes det ingen fast rekkefølge, men sangen står gjerne øverst, og bass og trommer nederst.", f: F.bilde("orkester", { navn: ["tre", "messing", "slag", "fiolin1", "cello"] }) },
    { t: "Hver musiker spiller som regel bare fra sin egen **stemme**, et ark med bare én linje. **Dirigenten** har partituret, for dirigenten må vite hva alle skal gjøre.\nMed fire slag i takten går hånda *ned, inn, ut, opp*. Ettslaget er alltid ned.", f: F.dirigent("4/4", { b: 200, anim: true }) },
    { t: "Et partitur gjør det lett å finne feil. Her spiller én av dem noe annet enn det som står. Følg cellolinja med fingeren mens du hører. I takt 3 skal den spille G.", f: pfig(PART[0], { merk: [2, 3] }) + F.lyder([pspill(PART[0]), pspill(PART[0], { bytt: { 2: "C3:4 | F2:4 | B2:4 | C3:4" } })], { navn: ["Riktig", "Feil i takt 3"] }) },
    { t: "**Prøv selv:** Finn tre ting i rommet som låter forskjellig. Tegn tre linjer under hverandre, og del dem i fire takter. Skriv et kryss for hvert slag. La minst én av dere ha pause i første takt. Spill partituret med to andre, og pek på taktene mens dere teller." }
  ],
  Q: `
1 # Hva er et partitur? # Noter der alle stemmene står under hverandre # Et ark med teksten til en sang~Det er et tekstark. I et partitur ser du notene til alle.|En liste over alle låtene på en konsert|Noter med bare én stemme på hele arket~Det er en enkeltstemme. Partituret har alle. # I et partitur står alle stemmene under hverandre, så man ser hva som skjer samtidig. # Tenk på hva dirigenten trenger å se.
1 # To noter står rett under hverandre i et partitur. Hva betyr det? # De spilles samtidig # De spilles etter hverandre|De er like lange|De spilles av samme instrument # Det som står rett under hverandre, klinger på samme tid. Slik kan du se hvordan stemmene passer sammen.
1 # Hvem bruker som regel hele partituret under en konsert? # Dirigenten # Publikum|Den som selger billetter|Trommeslageren # Dirigenten må vite hva alle skal gjøre. Musikerne har oftest bare sin egen stemme foran seg.
1 # Hva kaller vi linja til ett instrument i et partitur? # En stemme # En taktart|Et refreng|En nøkkel # Hver linje er en stemme. Klarinetten spiller klarinettstemmen.
1 # Du har pause i tre takter. Hva er lurest å gjøre? # Telle taktene og følge med på de andre # Legge bort instrumentet og hvile øynene|Spille svakt med så ingen merker det|Vente til noen sier navnet ditt høyt # Den som teller, kommer inn på riktig sted. Tell første slag i hver takt høyere: **1**-2-3-4, **2**-2-3-4.
1 # Hvilken vei leser du en stemme i et partitur? # Fra venstre mot høyre # Fra høyre mot venstre|Nedenfra og opp|Fra midten og ut # Tiden går mot høyre, som i vanlige noter og vanlig tekst.
2 # Hva viser tallene øverst i partituret i forklaringen? # Hvilken takt vi er i # Hvor sterkt det skal spilles|Hvor mange som spiller|Hvor fort det går # Taktnumrene gjør det lett å si «vi begynner fra takt 9».
2 # Dirigenten sier: «Vi tar det fra takt 17.» Hvorfor er taktnumre nyttige? # Alle finner det samme stedet, selv med ulike noter # Alle kan se hvor lang pausen etter øvingen blir|Da vet alle hvilket instrument som skal stemme|Da slipper musikerne å se på dirigenten # Alle stemmene har de samme taktnumrene, så alle kan starte på samme sted.
2 # Hvilken gruppe står vanligvis nederst i et partitur for orkester? # Strykerne # Treblåserne~De står øverst.|Messingblåserne|Slagverket # Vanlig rekkefølge ovenfra og ned er treblås, messing, slagverk og stryk.
2 # Hvilken gruppe står vanligvis øverst i et partitur for orkester? # Treblåserne # Strykerne~De står nederst.|Slagverket|Messingblåserne # Treblåserne står øverst: fløyter, oboer, klarinetter og fagotter.
2 # Hvilken bevegelse gjør dirigentens hånd på det første slaget i takten? # Rett ned # Rett opp~Opp kommer på det siste slaget.|Ut til siden|Inn mot kroppen # Ettslaget er alltid ned. Derfor kan alle se hvor takten begynner.
2 # Hvilket tegn betyr at du har pause i en hel takt? # Et lite rektangel som henger under en linje # Et kryss foran noten|En bue mellom to noter|En prikk over noten # Rektangelet henger under den fjerde linja. Det er pausen for en hel takt.
2 # Hva betyr det når det står *tutti* i notene? # Alle spiller # Bare én spiller~Det heter solo.|Ingen spiller|Spill svakere # *Tutti* er italiensk og betyr «alle». Det motsatte er *solo*, der én spiller alene.
2 # Hva betyr det når det står *solo* over en stemme? # Den stemmen spiller alene eller er viktigst # Alle skal spille like sterkt|Stemmen skal være stille|Takten skal spilles to ganger # I en solo er det én stemme som skal høres best. De andre spiller svakere eller har pause.
3 # Hvorfor får musikerne ofte bare sin egen stemme, og ikke hele partituret? # De får større noter og slipper å bla så ofte # De skal ikke vite at andre spiller sammen med dem|Partituret er bare laget for dem som hører på|Dirigenten vil holde noen av notene hemmelige # Et partitur med tjue stemmer har plass til få takter på hver side. Da måtte man bla hele tiden.
3 # Bassen står i F-nøkkel og fløyta i G-nøkkel. Hvorfor har de ulik nøkkel? # Bassen har dype toner, og med F-nøkkel får de plass på linjene # Bassen spiller alltid svakere, og F-nøkkel betyr svak|F-nøkkelen er for strenger, og G-nøkkelen er for blåsere|F-nøkkelen viser at stemmen ikke har noen melodi # Nøkkelen er valgt slik at de fleste tonene får plass på linjene. Celloen, fagotten og bassen er dype.
3 # Du er dirigent og ser at fløyta har pause i åtte takter før den skal spille solo. Hva kan du gjøre? # Gi tegn med blikket og hånda rett før den skal inn # Stoppe orkesteret og be alle begynne på nytt|Snu deg mot publikum så de vet hva som kommer|Be de andre spille mye sterkere i de åtte taktene # Et **innsatstegn** hjelper den som har hatt lang pause. Fløytisten teller også selv.
3 # I partituret står det *f* i trompetstemmen og *p* i fiolinstemmen i samme takt. Hva betyr det? # Trompeten skal spille sterkt, og fiolinen skal spille svakt # Trompeten skal spille fort, og fiolinen skal spille pent|Trompeten spiller først, og fiolinen spiller på slutten|Trompeten spiller feil, og fiolinen spiller på nytt # *f* er forte, sterkt. *p* er piano, svakt. Stemmene kan ha ulik styrke samtidig.
3 # Alle fire stemmene har helnote i siste takt. Hvordan høres slutten ut? # Alle holder en lang tone sammen # Alle spiller fire raske toner|Én og én slutter å spille|Alle har pause i hele takten # En helnote varer i fire slag. Når alle har den samtidig, blir det en lang akkord.
4 # Bandet deres låter grøtete i takt 5 til 8. Dere ser i partituret at piano, gitar og sang alle har mange åttedeler der. Hva er en god løsning? # La gitaren spille lange toner i de taktene # La alle spille enda sterkere i de taktene|La pianoet spille de samme tonene fortere|La trommene spille mange flere slag der # Når mange stemmer er travle samtidig, blir det trangt. Lange toner gir plass til sangen.
4 # I et partitur ser du at klarinetten og trompeten har nøyaktig de samme notene i takt 9 til 12. Hva kaller vi det? # De spiller **unisont** # De spiller **kanon**~I kanon har de det samme, men begynner til ulik tid.|De spiller **tostemt**|De spiller **solo** # Unisont betyr at flere spiller den samme melodien samtidig.
4 # Fiolinen har en melodi i takt 1 og 2. Celloen har den samme melodien i takt 3 og 4, mens fiolinen spiller noe nytt. Hva er dette? # Etterligning, slik som i en kanon # Unisont spill, slik som i et kor|En pause som varer i to takter|En akkordrekke med fire akkorder # Når en stemme gjentar det en annen nettopp spilte, kalles det imitasjon, altså etterligning. Kanon er bygd slik hele veien.
4 # En sang har tre vers med samme melodi. Hva er en fordel med repetisjonstegn i partituret? # Notene blir kortere, og alle ser at det skal gjentas # Notene blir lengre, og alle får flere pauser|Tempoet øker litt for hver gang det gjentas|Da slipper dirigenten å slå takten i vers to # Med repetisjonstegn står musikken bare én gang. Teksten til versene kan stå under hverandre.
4 # Et partitur viser at trommene spiller alene i takt 1 og 2. Hva kan være grunnen til at komponisten gjorde det slik? # Trommene setter tempoet før de andre kommer inn # Trommene må varmes opp før de kan brukes sammen med andre|De andre har glemt å lære seg takt 1 og 2|Et partitur må alltid begynne med trommer # En kort introduksjon med trommer gir puls og tempo, så alle kommer inn sammen.
5 # Du skal lage partitur til fløyte, stemme, gitar og bass. Hvilken rekkefølge er vanlig ovenfra og ned? # Fløyte, stemme, gitar, bass # Bass, gitar, stemme, fløyte|Gitar, bass, fløyte, stemme|Stemme, bass, fløyte, gitar # Vanligst er lyse stemmer øverst og bassen nederst. Da er det lett å se hvem som har melodien og hvem som har bunnen.
5 # En venn sier: «Partitur er bare for orkester. Vi i band trenger det ikke.» Hva er et godt svar? # Dere kan spille uten, men et enkelt partitur kan vise hvem som skal inn når # Det stemmer, for bare orkestre har mer enn tre stemmer samtidig|Det er feil, for alle band må ha et trykt partitur på scenen|Det er feil, for uten partitur er det umulig å spille i takt # Mange band lærer alt på øret. Et enkelt skjema med takter og stemmer er likevel nyttig når låta skal planlegges.
5 # Dere spiller inn alle stemmene hver for seg. I takt 7 skurrer det. Hvordan kan partituret hjelpe dere? # Vi kan se hvilke toner som møtes i takt 7, og høre på to og to stemmer # Vi kan se hvem som er flinkest, og la den spille alt sammen|Vi kan stryke takt 7 i alle stemmene uten å høre på den|Vi kan spille takt 7 så fort at ingen hører tonene # Partituret viser hvilke toner som klinger samtidig. Så lytter dere til to stemmer om gangen til dere finner feilen.
5 # Komponisten vil at slutten skal bli mektig. Hvilket partitur passer best til det? # Alle stemmene har lange, sterke toner samtidig # Alle stemmene har pause, bortsett fra trekanten|Én stemme spiller mange korte og svake toner|Stemmene slutter én etter én, mens det blir svakere # Når alle spiller lange og sterke toner sammen, blir klangen stor. Slutter de én etter én, blir den tynnere.`,
  P: `
1 # I et partitur leser man alle stemmene samtidig # I et partitur spiller man først øverste linje og så neste linje
1 # Den som har pause, teller med # Den som har pause, trenger ikke følge med i notene
2 # Taktstrekene står på samme sted i alle stemmene # Hver stemme har sine egne taktstreker på ulike steder
2 # Ettslaget dirigeres nedover # Ettslaget dirigeres oppover
2 # Strykerne står vanligvis nederst i orkesterpartituret # Strykerne står vanligvis øverst i orkesterpartituret
3 # To stemmer kan ha ulik styrke i samme takt # Alle stemmene i en takt må ha samme styrke
3 # Dype instrumenter har ofte F-nøkkel # Dype instrumenter har alltid G-nøkkel
4 # Unisont betyr at flere spiller det samme samtidig # Unisont betyr at hver spiller sin egen melodi
4 # Repetisjonstegn sier at en del skal spilles en gang til # Repetisjonstegn sier at en del skal spilles baklengs
5 # Et partitur kan også lages med ruter, kryss og farger # Et partitur må ha notelinjer for å fungere`,
  B: `
1 # partitur # noter der alle stemmene står under hverandre
1 # stemme # det ett instrument eller én sanger skal spille eller synge
1 # takt # en gruppe slag mellom to taktstreker
1 # dirigent # den som leder et orkester, korps eller kor
2 # tutti # alle spiller
2 # solo # én spiller alene eller er tydelig viktigst
2 # innsats # det øyeblikket en stemme begynner å spille
2 # taktnummer # tallet som sier hvor i musikken vi er
3 # system # alle linjene som hører sammen og leses samtidig
3 # unisont # flere spiller den samme melodien samtidig
4 # imitasjon # en stemme etterligner det en annen nettopp spilte
4 # akkompagnement # det som spilles under og støtter melodien`,
  K: `
2 # Du skal finne ut hva klarinetten spiller i takt 6. Hva gjør du først? # Finn linja der det står klarinett|Finn takt 6 med taktnumrene|Se på nøkkelen og fortegnene|Les notene i takten # Først riktig linje, så riktig takt. Nøkkelen må du vite før du kan lese tonene.
3 # Sett gruppene i den vanlige rekkefølgen i et orkesterpartitur, ovenfra og ned. # treblås|messing|slagverk|stryk # Treblås øverst, så messing og slagverk, og stryk nederst.
4 # Dere skal øve inn et nytt stykke fra partitur. Sett arbeidet i en god rekkefølge. # Hør på stykket og følg med i partituret|Øv på hver stemme for seg|Sett sammen to og to stemmer|Spill hele stykket sammen # Først får dere oversikt. Så øver hver på sitt, og til slutt settes delene sammen.`,
  Y: `
1 # I et partitur står stemmene [under hverandre|etter hverandre|oppå hverandre]. Det som står på samme sted i takten, spilles [samtidig|sist|baklengs]. # Slik kan dirigenten se alt på én gang.
2 # Med fire slag i takten går dirigentens hånd [ned|opp|ut], inn, ut og til slutt [opp|ned|inn]. # Ned på det første slaget, opp på det siste.
3 # Når alle spiller, kalles det [tutti|solo|unisont]. Når én stemme er alene, kalles det [solo|tutti|kanon]. # Ordene er italienske: tutti betyr alle, solo betyr alene.
4 # Spiller to stemmer den samme melodien samtidig, er det [unisont|en kanon|en akkord]. Begynner den ene litt etter den andre, er det [en kanon|unisont|en solo]. # Tiden er forskjellen.`,
  S: [
    { n: [1, 3], sp: "Hvem bruker hva på en konsert med orkester?", k: ["Partitur", "Bare sin egen stemme"], t: `0 # dirigenten # Dirigenten trenger å se alle stemmene.
0 # komponisten som sjekker at alt stemmer
0 # lydteknikeren som vil se hvem som spiller når
1 # den som spiller tuba # En tubaist trenger bare tubastemmen.
1 # den som spiller fiolin
1 # den som spiller pauker
1 # den som spiller fagott`, hint: "Hvem må vite hva alle gjør?" },
    { n: [2, 5], sp: "Hvor i et orkesterpartitur står instrumentet?", k: ["Treblås", "Messing", "Slagverk", "Stryk"], t: `0 # fløyte
0 # obo
0 # klarinett
0 # fagott
1 # trompet
1 # trombone
1 # tuba
1 # valthorn
2 # pauker
2 # skarptromme
2 # triangel
3 # fiolin
3 # bratsj
3 # cello
3 # kontrabass`, hint: "Hvordan lages lyden: med rørblad eller fløytekant, med leppene, med slag eller med bue?" }
  ],
  V: { Q: 3.2, B: 1, P: 1, K: .7, Y: .8, S: 1 },
  X: [
    // Hvem har pause i takt k?
    [2, 1, 2, (r, n) => { for (let g = 0; g < 60; g++) { const p = r.av(PART), k = r.hel(0, 3), l = p.st.filter(s => pause(s.t[k])); if (l.length !== 1) continue; return { type: "valg", sp: `Hvem har pause i hele takt ${k + 1}?`, fig: pfig(p), svar: l[0].navn, feil: fraPart(r, p, l[0].navn), losning: [{ t: `${stor1(BEST[l[0].navn])} har pausetegn i takt ${k + 1}. De andre har noter der.`, f: pfig(p, { merk: [p.st.indexOf(l[0]), k + 1] }) }], hint: "Finn takten med tallene øverst. Se så nedover alle linjene." }; } }],
    // Hvor mange spiller i takt k?
    [2, 1, 3, (r, n) => { const p = r.av(PART), k = r.hel(0, 3), l = p.st.filter(s => !pause(s.t[k])); return { type: "tall", sp: `Hvor mange instrumenter spiller i takt ${k + 1}?`, fig: pfig(p), svar: l.length, losning: `I takt ${k + 1} spiller ${og(l.map(s => BEST[s.navn]))}.${l.length < p.st.length ? ` ${stor1(og(p.st.filter(s => !l.includes(s)).map(s => BEST[s.navn])))} har pause.` : " Alle er med."}`, hint: "Se nedover alle linjene i den takten. Linjer med pausetegn teller ikke." }; }],
    // I hvilken takt kommer et instrument inn?
    [2, 1, 3, (r, n) => { const m = PART.flatMap(p => p.st.filter(s => pause(s.t[0])).map(s => [p, s])), [p, s] = r.av(m), k = s.t.findIndex(t => !pause(t)); return { type: "tall", sp: `I hvilken takt begynner ${BEST[s.navn]} å spille?`, fig: pfig(p), svar: k + 1, losning: [{ t: `${stor1(BEST[s.navn])} har pause først. Den første noten står i takt ${k + 1}.`, f: pfig(p, { merk: [p.st.indexOf(s), k + 1] }) }], hint: "Finn linja, og gå mot høyre til den første noten." }; }],
    // Hør: hvilket opptak er stemmen til …?
    [2.6, 2, 4, (r, n) => { const p = r.av(PART), m = p.st.filter(s => s.nokkel !== "slag"), s = r.av(m.filter(x => x.nokkel !== "f")), tekst = q => tn(q.n), and = [...m.filter(x => x !== s)].slice(0, 2).map(q => q.n), ut = [[{ n: s.n.replace(/ \| /g, " "), i: "piano", bpm: p.bpm }, tekst(s)], ...and.map(q => [{ n: q.replace(/ \| /g, " "), i: "piano", bpm: p.bpm }, tn(q)])]; return hvilken(r, `Et piano spiller tre av stemmene i partituret, én om gangen. Hvilket opptak er stemmen til ${BEST[s.navn]}?`, ut, { fig: pfig(p), hint: "Hvor begynner stemmen, og går den opp eller ned?", losning: `${stor1(BEST[s.navn])} spiller ${tn(s.t.find(t => !pause(t)))} i den første takten med noter.` }); }],
    // Hvem gjør feil?
    [2.4, 4, 5, (r, n) => { const p = r.av(PART), ut = p.st.map((s, j) => [s, j]).filter(([s]) => s.nokkel !== "slag"), [s, j] = r.av(ut), k = r.av([0, 1, 2, 3].filter(i => !pause(s.t[i]))), gal = s.t.slice(), l = tl(gal[k]), h = s.nokkel === "f" ? "ABCDEFG" : "ABCDEFG", ned = x => { const m = /^([A-H])(\d)$/.exec(x), i = "CDEFGAB".indexOf(m[1]); return i ? "CDEFGAB"[i - 1] + m[2] : "B" + (m[2] - 1); }; const opp = x => { const m = /^([A-H])(\d)$/.exec(x), i = "CDEFGAB".indexOf(m[1]); return i < 6 ? "CDEFGAB"[i + 1] + m[2] : "C" + (+m[2] + 1); }; const f = l[0].n[0], ny1 = M.midi(f) > (s.nokkel === "f" ? 47 : 72) ? ned(ned(ned(f))) : opp(opp(opp(f))); gal[k] = gal[k].replace(f, ny1); const les = p.st.filter(q => q.nokkel !== "slag").map(q => { const t = q === s ? gal[k] : q.t[k]; return `${stor1(BEST[q.navn])}: ${tn(t)}`; }).join(". "); return { type: "valg", sp: `Hør på takt ${k + 1}, og se i partituret. Hvem spiller noe annet enn det som står?`, fig: pfig(p), hor: [{ ...pspill({ ...p, st: p.st.map((q, i) => ({ ...q, n: i === j ? gal[k] : q.t[k] })) }), bpm: Math.round(p.bpm * .7) }], hortekst: `Dette spilles i takt ${k + 1}. ${les}.`, sakte: true, svar: s.navn, feil: fraPart(r, { st: p.st.filter(q => q.nokkel !== "slag") }, s.navn).slice(0, 3), losning: [{ t: `${stor1(BEST[s.navn])} skal spille ${tn(s.t[k])}, men spiller ${tn(gal[k])}.`, f: pfig(p, { merk: [j, k + 1] }) }], hint: "Følg én linje om gangen. Stemmer den første tonen?" }; }],
    // Spill en takt fra partituret
    [1.8, 3, 5, (r, n) => { const m = PART.flatMap(p => p.st.flatMap((s, j) => s.nokkel ? [] : s.t.map((t, k) => ({ p, s, j, k, t })).filter(x => !pause(x.t) && tl(x.t).length >= 3 && tl(x.t).every(q => M.midi(q.n[0]) <= 76)))), x = r.av(m), l = tl(x.t).map(q => q.n[0]); return { type: "klaviatur", sp: `Spill det ${BEST[x.s.navn]} har i takt ${x.k + 1}.`, fig: pfig(x.p), svar: l, fra: "C4", til: "E5", ...(n > 3 ? { navn: false } : {}), losning: [{ t: `Takt ${x.k + 1} for ${BEST[x.s.navn]}: ${tn(x.t)}.`, f: pfig(x.p, { merk: [x.j, x.k + 1] }) }], hint: "Linjene i G-nøkkel nedenfra: E, G, H, D, F. Mellomrommene: F, A, C, E." }; }],
    // Slå rytmen i slagverkstemmen
    [1.6, 3, 5, (r, n) => { const m = PART.flatMap(p => p.st.flatMap((s, j) => s.nokkel === "slag" ? s.t.map((t, k) => ({ p, s, j, k, t })).filter(x => tl(x.t).filter(q => !q.pause).length > 1) : [])), x = r.av(m), to = n > 3 && x.k < 3 && !pause(x.p.st[x.j].t[x.k + 1]) && r.sjanse(.6), t = to ? x.t + " | " + x.p.st[x.j].t[x.k + 1] : x.t; if (tl(t).filter(q => !q.pause).length < 2) return null; return { type: "taktslag", sp: `Slå det ${BEST[x.s.navn]} skal spille i takt ${x.k + 1}${to ? ` og ${x.k + 2}` : ""}.`, fig: pfig(x.p), svar: t, takt: "4/4", bpm: n > 4 ? 96 : 84, skjul: true, hortekst: `Rytmen står i den nederste linja i partituret, i takt ${x.k + 1}${to ? ` og ${x.k + 2}` : ""}.`, losning: "Rytmen er vist her. Tell 1-2-3-4, og si «og» mellom åttedelene.", hint: "Finn linja nederst i partituret. To noter med bjelke deler ett slag." }; }],
    // Hvilken akkord blir det på ettslaget?
    [2, 4, 5, (r, n) => { const m = PART.flatMap(p => [0, 1, 2, 3].map(k => { const l = p.st.filter(s => s.nokkel !== "slag" && !pause(s.t[k])).map(s => tl(s.t[k])[0].n[0]); return { p, k, l }; })).map(x => { const pc = new Set(x.l.map(t => M.midi(t) % 12)), a = ["C", "F", "G", "Am", "Dm", "Em"].filter(q => [...pc].every(c => SB.lesAkkord(q).t.includes(c))); return { ...x, a, pc }; }).filter(x => x.pc.size >= 2 && x.a.length === 1), x = r.av(m); return { type: "valg", sp: `Se på det første slaget i takt ${x.k + 1}. Hvilken akkord hører tonene til?`, fig: pfig(x.p), svar: AN(x.a[0]), feil: r.trekk(["C", "F", "G", "Am", "Dm", "Em"].filter(q => q !== x.a[0]), 3), losning: `På ettslaget klinger ${og(x.l.map(t => M.norsk(t)))}. Det er toner fra ${AN(x.a[0])}-akkorden, som har ${og(akkNavn(x.a[0]))}.`, hint: "Skriv ned den første tonen i hver stemme. I F-nøkkel er tonen mellom prikkene F." }; }]
  ],
  rask: `
Alle spiller # tutti # solo|unisont|kanon
Én alene # solo # tutti|system|kanon
Samme melodi samtidig # unisont # kanon|solo|pause
Øverst i orkesteret # treblås # stryk|messing|slagverk
Nederst i orkesteret # stryk # treblås|messing|slagverk
Alle stemmene samlet # partitur # refreng|taktart|nøkkel
Dirigenten: slag 1 # ned # opp|ut|inn
Dirigenten: slag 4 av 4 # opp # ned|inn|ut
Leder orkesteret # dirigent # solist|tekniker|lytter
*f* # sterkt # svakt|fort|langsomt
*p* # svakt # sterkt|fort|langsomt
Linja til ett instrument # stemme # vers|takt|nøkkel`
});

// Akkordrekkene i C (og a-moll). Flyttes til andre tonearter med flyttA
const REK = [
  { navn: "fire akkorder som er brukt i svært mange poplåter", a: "C | G | Am | F" },
  { navn: "den samme rekka, men med start på Am", a: "Am | F | C | G" },
  { navn: "femtitallsrekka", a: "C | Am | F | G" },
  { navn: "tre akkorder, vanlig i viser, rock og country", a: "C | F | G | C" },
  { navn: "en rekke i moll", a: "Am | Dm | E | Am" },
  { navn: "en rekke der bassen går ned i trapp", a: "Am | G | F | E" }
], AK6 = ["C", "Dm", "Em", "F", "G", "Am"];
const aNavn = a => D(a).map(AN).join(" – "), toneT = a => og(akkNavn(a)), tonerI = a => D(a).map((x, i) => `${i + 1}: ${toneT(x)}`).join(". ");
const BLUES12 = ["C", "C", "C", "C", "F", "F", "C", "C", "G", "F", "C", "C"], blues12 = h => BLUES12.map(x => flyttA(x, h));
lag({
  id: "mu7-akkordrekker", kap: "Les og spill sammen", navn: "Akkordrekker", ikon: "C–G",
  om: "Tusenvis av låter er bygd på noen få akkorder i rekke. Lær hvordan rekkene er bygd, hør forskjellen på dem, og velg akkorder til dine egne melodier.",
  forklar: () => [
    { t: "Hør på denne runden. Bassen skifter tone for hver takt, og akkordene skifter samtidig. Når runden er ferdig, begynner den på nytt. Slik er svært mange låter bygd.", f: F.lyd({ ...band("C | G | Am | F", { tr: "pop" }), gj: 2 }, { t: "Hør runden to ganger" }) },
    { t: "En **akkord** er flere toner som klinger samtidig. Den vanligste typen er **treklangen**: Ta en tone, hopp over én, ta den neste, hopp over én og ta den neste.\nC-akkorden er C, E og G. Prøv tonene her, først én om gangen og deretter så tett du klarer.", f: F.klaver({ fra: "C4", til: "E5", merk: { C4: "1", E4: "2", G4: "3" }, spill: true }) },
    { t: "Lag treklanger på hver tone i C-durskalaen, så får du seks som brukes hele tiden. Tre er **dur** (C, F, G), og tre er **moll** (Dm, Em, Am). Liten *m* betyr moll.\nHør C og Cm etter hverandre: I moll ligger tonen i midten en halvtone lavere enn i dur.", f: rad([[F.noter("C4+E4+G4:4", { b: 130 }), "C"], [F.noter("F4+A4+C5:4", { b: 130 }), "F"], [F.noter("G4+B4+D5:4", { b: 130 }), "G"], [F.noter("A4+C5+E5:4", { b: 130 }), "Am"]], 88) + F.lyder(["C4+E4+G4:3", "C4+Eb4+G4:3", "A3+C4+E4:3"], { navn: ["C (dur)", "Cm (moll)", "Am (moll)"] }) },
    { t: "En **akkordrekke** er akkorder i en bestemt rekkefølge. Her er tre som du har hørt mange ganger. Lytt etter bassen, for den spiller **grunntonen**, tonen akkorden har navn etter.\nIngen eier slike rekker. Derfor kan du bruke dem i dine egne låter.", f: F.lydbord([{ navn: "C – G – Am – F", s: band("C | G | Am | F", { tr: "pop" }) }, { navn: "C – Am – F – G", s: band("C | Am | F | G", { stil: "rolig", tr: "ballade", bpm: 84 }) }, { navn: "Am – G – F – E", s: band("Am | G | F | E", { stil: "rock", i: "gitar", tr: "rock" }) }]) },
    { t: "I C-dur er C «hjemme». Der faller musikken til ro. G drar oss hjem igjen, og F ligger et stykke unna.\nHør slutten på de to rundene. Den ene stopper på G og henger i lufta. Den andre kommer hjem.", f: F.lyder([band("C | F | C | G", { stil: "rolig" }), band("C | F | G | C", { stil: "rolig" })], { navn: ["Henger i lufta", "Kommer hjem"] }) },
    { t: "**Tolvtakters blues** er en rekke på tolv takter med bare tre akkorder. I C er det fire takter C, to F, to C, og så G, F, C, C. Den har vært brukt i over hundre år, først i blues og jazz, og siden i rock ’n’ roll.\nTell taktene mens du hører, og pek på ruten.", f: F.formkart(BLUES12, { per: 4 }) + F.lyd(F.sangstykke("blues_c"), { t: "Hør tolv takter" }) },
    { t: "Slik finner du akkord til en melodi: Se på tonene i takten, særlig på det første slaget og de lange tonene. Velg en akkord som har de fleste av dem.\nHer har takt 1 tonene E, G og C. Da passer C. Takt 2 har A, F og C. Da passer F.", f: F.hor(band("C | F", { mel: "E4 G4 C5 G4 | A4 F4 C5:2", mi: "floyte" }), { b: 380, takt: "4/4", akk: ["C", "", "", "", "F"] }) },
    { t: "**Prøv selv:** Velg fire av akkordene C, Dm, Em, F, G og Am. Skriv dem på hver sin lapp, og prøv forskjellige rekkefølger på piano, gitar eller ukulele. Spill bare grunntonene hvis akkordene er vanskelige. Nynn en melodi oppå, og skriv ned den rekka du likte best." }
  ],
  Q: `
1 # Hva er en akkord? # Flere toner som klinger samtidig # Flere toner etter hverandre~Det er en melodi. I en akkord klinger tonene sammen.|Én tone som varer lenge|En rytme uten toner # Når minst tre toner klinger sammen, kaller vi det en akkord.
1 # Hva er en akkordrekke? # Akkorder i en bestemt rekkefølge # Alle akkordene samtidig|En skala med åtte toner|En melodi uten akkorder # Rekka gjentas ofte mange ganger gjennom en låt.
1 # Hva betyr den lille m-en i Am? # moll # midt i takten|middels sterkt|melodi # Am er A-moll. Uten m er akkorden dur.
1 # Hvilken tone har C-akkorden navn etter? # grunntonen C # den øverste tonen G|den midterste tonen E|den siste tonen i låta # Akkorden heter det samme som grunntonen sin.
1 # Hvilket instrument spiller ofte grunntonen i akkordene i et band? # bassen # skarptromma|hi-haten|triangelet # Bassen legger bunnen. Når bassen skifter tone, hører vi lett at akkorden skifter.
1 # Mange låter bruker de samme fire akkordene. Er det lov? # Ja, vanlige akkordrekker er frie for alle # Nei, den første som brukte dem, eier dem|Ja, men bare hvis låta er lengre enn tre minutter|Nei, hver låt må ha sine egne akkorder # En melodi og en tekst kan være vernet, men ingen eier en vanlig akkordrekke.
2 # Hvilke tre toner er i C-akkorden? # C, E og G # C, D og E~De ligger ved siden av hverandre. I en treklang hopper du over én tone hver gang.|C, F og A~Det er tonene i F-akkorden.|C, G og H # Start på C, hopp over D, ta E, hopp over F og ta G.
2 # Hvilke tre toner er i G-akkorden? # G, H og D # G, A og H~I en treklang hopper du over én tone hver gang.|G, C og E~Det er tonene i C-akkorden.|G, D og F # Start på G, hopp over A, ta H, hopp over C og ta D.
2 # Hvilke tre toner er i Am-akkorden? # A, C og E # A, H og C|A, D og F~Det er tonene i Dm-akkorden.|A, E og G # Start på A, hopp over H, ta C, hopp over D og ta E.
2 # Hva er forskjellen på C og Cm? # Tonen i midten er en halvtone lavere i Cm # Cm har én tone mer enn C|Cm spilles alltid svakere enn C|Cm har en annen grunntone enn C # C-dur er C, E og G. C-moll er C, Ess og G.
2 # Hvor mange akkorder er det i rekka C – G – Am – F? # fire # tre|fem|tolv # Fire akkorder, ofte én takt på hver.
2 # Hvor mange takter er det i en vanlig bluesrunde? # tolv # fire|åtte|seksten # Den heter tolvtakters blues.
2 # Rekka C – G – Am – F varer i fire takter. Verset er seksten takter langt. Hvor mange ganger spilles rekka? # fire # to|åtte|seksten # 16 : 4 = 4.
2 # Hvilken akkord er «hjemme» i C-dur? # C # G~G drar oss hjem, men er ikke hjemme.|F|Am # Musikk i C-dur faller til ro på C.
3 # En rekke i C-dur slutter på G. Hvordan føles det for mange? # Som om noe mer må komme # Som om låta er helt ferdig|Som om tempoet blir lavere|Som om sangen har byttet toneart # G vil gjerne videre til C. Derfor passer den godt rett før refrenget begynner på nytt.
3 # Hvordan finner du en akkord som passer til en takt med melodi? # Jeg ser hvilke toner takten har, og velger en akkord med de samme tonene # Jeg teller tonene i takten, og velger en akkord med like mange toner|Jeg velger den akkorden som står først i alfabetet|Jeg bruker samme akkord som i takten før, uansett # Tonene på tunge slag og de lange tonene betyr mest.
3 # Bassen spiller F, A, C og F i en takt. Hvilken akkord er det? # F # C|Am|G # F, A og C er tonene i F-akkorden.
3 # Hvilke to toner har C-akkorden og Am-akkorden felles? # C og E # C og G|E og G|A og C # C er C, E og G. Am er A, C og E. Derfor glir de lett over i hverandre.
3 # Hvilken tone har C-akkorden og G-akkorden felles? # G # C|E|D # C er C, E og G. G er G, H og D.
3 # Hvilken tone har F-akkorden og C-akkorden felles? # C # F|A|G # F er F, A og C. C er C, E og G.
3 # Du kan bare tre akkorder på gitar: G, C og D. Hvilken toneart kan du spille mange viser i? # G-dur # C-dur|F-dur|a-moll # I G-dur er G hjemme, og C og D er de to andre viktige akkordene, slik F og G er i C-dur.
4 # C – G – Am – F og Am – F – C – G har de samme fire akkordene. Hvorfor kan de likevel høres ulike ut? # De begynner på ulikt sted, så den ene starter i dur og den andre i moll # Den ene har alltid raskere tempo, og den andre har langsommere tempo|Den ene har flere toner i hver akkord, og den andre har færre toner|De spilles på ulike instrumenter, og derfor får de ulike navn # Rekkefølgen er den samme når runden går i ring, men startakkorden gir farge til helheten.
4 # Du vil bytte ut Am i rekka C – Am – F – G. Den nye akkorden skal også være i moll og ha to toner felles med C-akkorden. Hvilken? # Em # Dm|Fm|Gm # Em er E, G og H, og C er C, E og G. De har E og G felles.
4 # Bandet spiller C i hele verset. Hva er en enkel måte å gjøre refrenget mer spennende på? # Skifte akkord hver takt i refrenget # Spille færre toner enn i verset i refrenget|La være å telle inn til refrenget|Bruke den samme C-en uten bass i refrenget # Når akkordene skifter oftere, opplever vi mer bevegelse.
4 # Hva betyr C/E i besifring? # C-akkord med E som dypeste tone # C-akkord først og E-akkord etterpå|En akkord midt mellom C og E|C-akkord uten tonen E # Bokstaven etter skråstreken er basstonen.
4 # G7 har tonene G, H, D og F. Hva er forskjellen på G og G7? # G7 har en ekstra tone, F # G7 spilles i sju slag|G7 er sju halvtoner høyere|G7 er en mollakkord # F-en gjør at akkorden drar enda sterkere mot C.
4 # En melodi i C-dur slutter på tonen C. Hvilken akkord gir den roligste slutten? # C # F|Am|Dm # Alle fire kan høres fine ut, men bare C-akkorden er hjemme. F og Am har også tonen C og kan gi en overraskende slutt.
5 # En venn sier: «Låta di er stjålet, for du bruker C – G – Am – F, og det gjør mange andre.» Hva er riktig? # Rekka er fri, men melodien og teksten må være dine egne # Rekka er vernet, så du må betale den som brukte den først|Melodien er fri så lenge du bruker de samme fire akkordene|Alt er fritt så lenge låta varer i under tre minutter # Vanlige akkordrekker tilhører ingen. Melodi og tekst kan være vernet.
5 # Du har rekka C – F – G – C, og alt høres litt glatt og forutsigbart ut. Hva kan gi en liten overraskelse mot slutten? # Bytte den siste C-en med Am # Spille den siste C-en to ganger|Spille alle akkordene litt svakere|Bytte alle akkordene med C # Øret venter C. Når Am kommer i stedet, får vi en overraskelse, selv om to av tonene er de samme.
5 # Melodien i takt 3 er D, F, A og F. Bassisten foreslår C, og gitaristen foreslår Dm. Hvem har det beste forslaget, og hvorfor? # Gitaristen, for D, F og A er tonene i Dm # Bassisten, for C passer til alle toner i C-dur|Gitaristen, for moll passer alltid best i takt 3|Bassisten, for D og C ligger ved siden av hverandre # Ingen av tonene D, F og A er med i C-akkorden. Med C ville det skurret.
5 # Du vil at verset skal være roligere enn refrenget, men med de samme fire akkordene. Hva er en god plan? # Hver akkord varer i to takter i verset og i én takt i refrenget # Hver akkord varer i én takt i verset og i to takter i refrenget|Verset spilles sterkere, og refrenget spilles svakere enn verset|Verset og refrenget spilles helt likt, men uten trommer i begge # Når akkordene skifter sjeldnere, kjennes det roligere, selv om tempoet er det samme.`,
  P: `
1 # Bassen spiller ofte grunntonen i akkorden # Bassen spiller alltid den lyseste tonen i akkorden
1 # De samme fire akkordene brukes i mange låter # Hver akkordrekke kan bare brukes i én låt
2 # Am er en mollakkord # Am er en durakkord
2 # En treklang har tre ulike toner # En treklang må spilles tre ganger
2 # Tolvtakters blues bruker vanligvis tre akkorder # Tolvtakters blues bruker tolv ulike akkorder
3 # G drar musikken hjem til C i C-dur # G er hjemme i C-dur
3 # Akkorder med felles toner glir lett over i hverandre # Akkorder med felles toner kan ikke brukes etter hverandre
4 # En melodi kan få ulike akkorder og likevel høres fin ut # Til hver melodi finnes det bare én mulig akkordrekke
4 # Skifter akkorden sjeldnere, kjennes musikken ofte roligere # Skifter akkorden sjeldnere, blir tempoet lavere
5 # En vanlig akkordrekke er fri å bruke # Den som bruker en akkordrekke først, eier den`,
  B: `
1 # akkord # flere toner som klinger samtidig
1 # akkordrekke # akkorder i en bestemt rekkefølge
1 # grunntone # tonen akkorden har navn etter
2 # treklang # en akkord med tre toner, der du hopper over én tone hver gang
2 # besifring # bokstaver som viser akkordene, for eksempel C, Am og G7
2 # mollakkord # en akkord med liten ters nederst, som Am og Dm
2 # durakkord # en akkord med stor ters nederst, som C og F
3 # tolvtakters blues # en runde på tolv takter med tre akkorder
3 # basstone # den dypeste tonen som spilles
3 # besifringsark # et ark med tekst og akkordbokstaver, men uten alle notene
4 # vending # den siste delen av en runde, som fører tilbake til starten`,
  K: `
2 # Bygg C-akkorden nedenfra og opp. # C|E|G # Grunntonen nederst, så E og G.
2 # Bygg F-akkorden nedenfra og opp. # F|A|høy C # Grunntonen F, så A og C.
2 # Bygg G-akkorden nedenfra og opp. # G|H|høy D # Grunntonen G, så H og D.
3 # Du skal finne akkorder til en melodi. Sett arbeidet i en god rekkefølge. # Syng eller spill melodien alene|Finn de viktigste tonene i hver takt|Velg en akkord som har de tonene|Spill alt sammen og hør om det passer # Øret bestemmer til slutt.
4 # Dere skal lære en ny akkordrekke i bandet. Sett arbeidet i en god rekkefølge. # Spill bare grunntonene i takt|Legg til resten av akkordtonene|Legg til trommer|Legg melodien oppå # Bygg nedenfra: først bunnen, så klangen, så rytmen, og melodien til slutt.`,
  Y: `
1 # Flere toner som klinger sammen, kalles en [akkord|melodi|pause]. Tonen den har navn etter, heter [grunntonen|topptonen|taktarten]. # Bassen spiller ofte grunntonen.
2 # C-akkorden består av C, [E|D|F] og [G|A|H]. # Hopp over én tone hver gang.
2 # Am-akkorden består av A, [C|H|D] og [E|G|F]. # Hopp over én tone hver gang.
3 # I C-dur er [C|G|F] hjemme, og [G|Am|Em] er akkorden som drar sterkest hjem. # Hør slutten på en sang: Ofte kommer G rett før C.
4 # Tolvtakters blues i C har fire takter C, to takter [F|G|Am], to takter C, og slutter med [G|F|Em], F, C og C. # Bare tre akkorder er med.
5 # Bytter du C med Am på slutten, blir det en [overraskelse|pause|kanon], fordi øret ventet C. De to akkordene har [to|ingen|tre] felles toner. # C og E er med i begge.`,
  S: [
    { n: [1, 3], sp: "Er akkorden dur eller moll?", k: ["Dur", "Moll"], t: `0 # C
0 # F
0 # G
0 # D
0 # A
1 # Am
1 # Dm
1 # Em
1 # Gm
1 # Cm
1 # Hm`, hint: "Se etter en liten m." },
    { n: [3, 5], sp: "Hvilken akkord hører tonen til? Hver tone er bare med i én av akkordene.", k: ["F (F, A, C)", "G (G, H, D)"], t: `0 # F
0 # A
0 # C
1 # G
1 # H
1 # D`, antall: 6, hint: "Les tonene i parentesene." }
  ],
  V: { Q: 3, B: .8, P: .8, K: .8, Y: .9, S: .7 },
  X: [
    [2.6, 1, 4, (r, n) => { const a = r.av(n < 2 ? ["C", "F", "G"] : AK6), s = grunnst(a), be = n < 3; return { type: "klaviatur", sp: be ? `Spill tonene i ${a}-akkorden etter tur: ${og(akkNavn(a))}.` : `Spill tonene i ${a}-akkorden etter tur. Begynn på grunntonen, og gå oppover.`, svar: s, fra: "C4", til: "E5", ...(n > 1 ? { navn: false } : {}), losning: `${a} består av ${og(akkNavn(a))}. Ta grunntonen, og hopp over én hvit tangent hver gang.`, hint: "C ligger til venstre for de to svarte tangentene som står sammen." }; }],
    [2, 2, 4, (r, n) => { const x = r.av(REK.filter(q => !/E$|\| E/.test(q.a))), h = n < 3 ? 0 : r.av([0, 7, 5]), a = D(flyttA(x.a, h)), s = a.map(q => { const t = akkT(q)[0]; return t + "4"; }); return { type: "klaviatur", sp: `Spill grunntonen i hver akkord: ${a.map(AN).join(" – ")}.`, svar: s, oktav: false, fra: "C4", til: "B4", ...(n > 2 ? { navn: false } : {}), i: "piano", losning: `Grunntonen er bokstaven i navnet, uten m: ${s.map(t => M.norsk(t)).join(", ")}.`, hint: "Se bort fra m-en. Am har grunntonen A." }; }],
    // Hvilket opptak har rekka?
    [3, 2, 5, (r, n) => { const l = r.trekk(REK, 3), h = n < 4 ? 0 : r.av([0, 7, 5, 2]), v = { stil: r.av(["pop", "rolig", "rock"]), tr: r.av(["pop", "rock"]), bpm: 100 }; return hvilken(r, `Hvilket opptak har akkordene ${aNavn(flyttA(l[0].a, h))}?`, l.map(x => { const a = flyttA(x.a, h); return [band(a, v), `Bassen spiller ${og(D(a).map(q => M.norsk(akkT(q)[0] + "4")))}. Akkord nummer to er i ${/m/.test(D(a)[1]) ? "moll" : "dur"}`]; }), { hint: "Følg bassen. Den spiller grunntonen i hver akkord.", losning: `Der går bassen ${D(flyttA(l[0].a, h)).map(q => M.norsk(akkT(q)[0] + "4")).join(", ")}.` }); }],
    // Slutter hjemme?
    [2, 1, 3, (r, n) => { const h = r.av([0, 5, 7]), hj = ["C | F | G | C", "C | Am | G | C", "C | G | F | C"], ut = ["C | F | C | G", "C | Am | F | G", "C | G | Am | G", "F | C | F | G"], a = [r.av(hj), ...r.trekk(ut, 2)].map(x => flyttA(x, h)), T0 = AN(flyttA("C", h)); return hvilken(r, `Musikken går i ${T0}-dur. Hvilket opptak slutter hjemme?`, a.map(x => [band(x, { stil: "rolig", bpm: 92 }), `Akkordene er ${aNavn(x)}`]), { hint: "Hvor faller musikken til ro? Hør på den siste akkorden.", losning: `Den slutter på ${T0}, som er hjemme i ${T0}-dur. De andre slutter på ${AN(flyttA("G", h))} og henger i lufta.` }); }],
    // Dur eller moll
    [1.6, 1, 2, (r, n) => { const g = r.av(["C", "D", "E", "G", "A"]), moll = r.sjanse(.5), a = g + (moll ? "m" : ""), t = grunnst(a, 4), i = r.av(["piano", "gitar", "strykere", "vibrafon"]); return hor1("Er akkorden dur eller moll?", { n: `${t.join(" ")} ${t.join("+")}:2`, i, bpm: 96 }, `Tonene er ${og(akkNavn(a))}. Fra den nederste til den midterste er det ${moll ? "tre" : "fire"} halvtoner.`, moll ? "Moll" : "Dur", [moll ? "Dur" : "Moll"], { hint: "I dur er det fire halvtoner fra grunntonen til tonen i midten. I moll er det tre.", losning: `${moll ? "Moll" : "Dur"}: Fra ${akkNavn(a)[0]} til ${akkNavn(a)[1]} er det ${moll ? "tre halvtoner, en liten ters" : "fire halvtoner, en stor ters"}.` }); }],
    // Sett akkordene i rekkefølgen du hører
    [2, 3, 5, (r, n) => { const h = n < 5 ? 0 : r.av([0, 7, 5]), a = D(flyttA(r.av([REK[0], REK[1], REK[2], { a: "C | Em | F | G" }, { a: "Am | C | G | F" }, { a: "F | G | Em | Am" }]).a, h)); return { type: "rekke", sp: "Sett akkordene i den rekkefølgen du hører dem.", hor: band(a.join(" | "), { stil: "rolig", bpm: 84 }), sakte: true, hortekst: "Tonene du hører: " + tonerI(a.join(" | ")) + ".", svar: a.map(AN), hint: "Hør bare på bassen først. Den spiller grunntonene.", losning: `Rekkefølgen er ${a.map(AN).join(" – ")}. Bassen spiller ${a.map(q => M.norsk(akkT(q)[0] + "4")).join(", ")}.` }; }],
    // Velg akkord til melodien
    [3, 3, 5, (r, n) => { const h = n < 5 ? 0 : r.av([0, 7, 5]), a = r.av(AK6), g = grunnst(a), alle = [...g, ...g.map(t => t.replace(/\d/, d => d - 1))].filter(t => M.midi(t) >= 60 && M.midi(t) <= 76).sort((p, q) => M.midi(p) - M.midi(q)); let m; for (let k = 0; k < 40; k++) { m = [r.av(alle), r.av(alle), r.av(alle)]; if (new Set(m.map(t => t[0])).size === 3) break; } const n0 = flytt(`${m[0]} ${m[1]} ${m[2]}:2`, h), feil = r.trekk(AK6.filter(x => x !== a), 3), F1 = x => AN(flyttA(x, h)); if (M.midi(tl(n0)[0].n[0]) > 81) return null; return { type: "valg", sp: "Hvilken akkord passer best til denne takten?", fig: F.hor({ n: n0, i: "floyte", bpm: 92 }, { takt: "4/4", b: 260, navn: n < 4 }), svar: F1(a), feil: feil.map(F1), losning: [{ t: `Takten har ${og(tl(n0).map(q => M.norsk(q.n[0])))}. Det er akkurat tonene i ${F1(a)}.`, f: F.lyd(band(flyttA(a, h), { mel: n0, mi: "floyte", stil: "rolig" }), { t: "Hør med akkord" }) }], hint: "Skriv ned de tre tonene. Hvilken treklang lager de når du hopper over én tone hver gang?" }; }],
    // Den tomme ruta i bluesen
    [2, 3, 5, (r, n) => { const h = n < 4 ? 0 : r.av([0, 7, 9, 5]), b = blues12(h), i = r.av([4, 5, 6, 8, 9, 10]), T0 = AN(b[0]), kort = b.map(AN); return { type: "valg", sp: `Dette er tolvtakters blues i ${T0}. Hvilken akkord mangler i takt ${i + 1}?`, fig: F.formkart(kort, { per: 4, spor: i, alt: "Tolv ruter med akkorder. Takt " + (i + 1) + " mangler: " + kort.map((x, j) => j === i ? "?" : x).join(", ") }), svar: kort[i], feil: [...new Set([...kort, AN(flyttA("Am", h)), AN(flyttA("Em", h))])].filter(x => x !== kort[i]).slice(0, 3), losning: [{ t: `Runden er 4 takter ${kort[0]}, 2 takter ${kort[4]}, 2 takter ${kort[0]}, og så ${kort[8]}, ${kort[9]}, ${kort[0]}, ${kort[0]}.`, f: F.formkart(kort, { per: 4, merk: i }) }], hint: "Fire hjemme, to borte, to hjemme, og så en siste rad som begynner lengst unna." }; }],
    // Finn akkorden som er byttet ut
    [2, 4, 5, (r, n) => { const x = r.av(REK.slice(0, 4)), a = D(x.a), k = r.hel(0, 3), ny1 = r.av(AK6.filter(q => q !== a[k] && q !== a[k - 1] && q !== a[k + 1])), b = a.slice(); b[k] = ny1; return { type: "valg", sp: `På arket står det ${a.map(AN).join(" – ")}. Bandet spiller én feil akkord. I hvilken takt?`, hor: band(b.join(" | "), { stil: "rolig", bpm: 88 }), sakte: true, hortekst: "Tonene du hører: " + tonerI(b.join(" | ")) + ".", svar: `Takt ${k + 1}`, feil: [1, 2, 3, 4].filter(q => q !== k + 1).map(q => `Takt ${q}`), losning: `I takt ${k + 1} skulle det vært ${AN(a[k])} (${toneT(a[k])}), men bandet spiller ${AN(ny1)} (${toneT(ny1)}).`, hint: "Syng grunntonene som står på arket, og hør om bassen er enig." }; }],
    [1, 5, 5, skriv(`
5 # Lag din egen akkordrekke på fire takter med akkordene C, Dm, Em, F, G og Am. Skriv hvilke akkorder du velger, og forklar hvorfor den slutter slik den gjør. # Jeg har skrevet fire akkorder|Jeg har forklart om rekka slutter hjemme eller henger i lufta|Jeg har skrevet hvilken stemning eller hvilken del av en låt den passer til # Rekka mi er Am – F – C – G. Den begynner i moll og slutter på G. G henger litt i lufta, så det føles naturlig å begynne på nytt. Jeg ville brukt den i et vers, for der vil jeg at historien skal gå videre.
5 # Forklar for en på 5. trinn hvordan man finner akkorder til en melodi. Bruk et eksempel med toner. # Jeg har nevnt at man ser på tonene i takten|Jeg har et eksempel med riktige akkordtoner|Jeg har skrevet at man må høre etter til slutt # Se på tonene i takten, særlig den første og de lange. Hvis det er F, A og C, passer F-akkorden, for den har akkurat de tonene. Spill akkorden sammen med melodien og hør om det skurrer. Gjør det det, prøver du en annen.`)]
  ],
  rask: `
C-akkorden: C, E og … # G # A|H|F
F-akkorden: F, A og … # C # E|D|G
G-akkorden: G, H og … # D # E|F|C
Am-akkorden: A, C og … # E # G|F|D
Dm-akkorden: D, F og … # A # G|H|C
Em-akkorden: E, G og … # H # A|C|D
C-akkorden: C, … og G # E # F|D|A
G-akkorden: G, … og D # H # A|C|F
F-akkorden: F, … og C # A # G|H|E
Hjemme i C-dur # C # G|F|Am
Takter i en bluesrunde # 12 # 8|16|10
Dur eller moll: Em # moll # dur|begge
Dur eller moll: F # dur # moll|begge`
});

// Korte melodier i C som kan flyttes. Bare toner i C-dur, og de slutter på C eller G
const FLY = ["C4 D4 E4 C4", "C4 E4 G4 E4", "E4 D4 C4:2", "G4 E4 D4 C4", "C4 C4 G4 G4", "E4 F4 G4 E4", "G4 A4 G4 E4", "C4 E4 D4 G4", "E4 G4 F4 D4", "G4 F4 E4 C4", "C4 D4 E4 G4", "E4 C4 D4 G4"];
const DUR = h => AN(flyttA("C", h)).replace(/^([DE])b$/, "$1ess").replace("Eess", "Ess").replace("Ab", "Ass"), HALVN = { 1: "en halvtone", 2: "to halvtoner", 3: "tre halvtoner", 4: "fire halvtoner", 5: "fem halvtoner", 7: "sju halvtoner" };
const nt = n => tl(n).map(x => x.n[0]), navnR = n => nt(n).map(N).join(", "), avst = n => nt(n).slice(1).map((t, i) => M.midi(t) - M.midi(nt(n)[i])), retn = n => avst(n).map(a => a ? `${Math.abs(a)} ${a > 0 ? "opp" : "ned"}` : "samme tone").join(", ");
lag({
  id: "mu7-transponere", kap: "Les og spill sammen", navn: "Transponere: samme musikk i ny toneart", ikon: "⇅",
  om: "Er sangen for høy? Flytt den. Å transponere er å flytte all musikken like langt opp eller ned, så den fortsatt høres ut som seg selv.",
  forklar: () => [
    { t: "Hør på de to opptakene. Er det samme melodi?\nJa. Alle tonene i det andre opptaket ligger høyere, men melodien går opp og ned på nøyaktig samme måte.", f: F.lyder([band("C | F | G | C", { mel: "C4 E4 G4 E4 | F4 A4 F4:2 | D4 G4 F4 D4 | C4:4", stil: "rolig" }), band("F | Bb | C | F", { mel: flytt("C4 E4 G4 E4 | F4 A4 F4:2 | D4 G4 F4 D4 | C4:4", 5), stil: "rolig" })], { navn: ["Først", "Så"] }) },
    { t: "Å flytte musikk slik kaller vi å **transponere**. Alle tonene flyttes **like mange halvtoner** i samme retning. Da blir avstandene mellom tonene de samme, og det er avstandene øret kjenner igjen.\nEn halvtone er fra én tangent til den aller nærmeste, også når den er svart.", f: F.klaver({ fra: "C4", til: "C5", merk: { C4: "0", "C#4": "1", D4: "2", "D#4": "3", E4: "4", F4: "5", "F#4": "6", G4: "7" }, spill: true }) },
    { t: "Et eksempel: Melodien **C D E C** skal to halvtoner opp.\nC blir D. D blir E. E blir **Fiss**, ikke F, for fra E til F er det bare én halvtone. C blir D.\nSvaret er **D E Fiss D**. Hør begge.", f: F.hor("C4 D4 E4 C4", { b: 260, navn: true, takt: "4/4", t: "I C-dur" }) + F.hor("D4 E4 F#4 D4", { b: 260, navn: true, takt: "4/4", t: "I D-dur" }) },
    { t: "En vanlig feil er å flytte hver note ett trinn på linjene og glemme de svarte tangentene. Hør hva som skjer da. Den første er riktig flyttet. I den andre står det F i stedet for Fiss, og plutselig høres melodien ut som moll.", f: F.lyder(["D4 E4 F#4 D4:2", "D4 E4 F4 D4:2"], { navn: ["Med Fiss", "Med F"] }) + F.klaver({ fra: "C4", til: "C5", merk: ["D4", "E4", "F#4"] }) },
    { t: "**Akkordene** flyttes på samme måte. Fra C-dur til G-dur er det sju halvtoner opp. Alle grunntonene flyttes like langt, og moll forblir moll.\nLag en tabell: Skriv den gamle rekka øverst og den nye under.", f: F.tabell([["**C-dur**", "C", "Am", "F", "G"], ["**G-dur**", "G", "Em", "C", "D"], ["**D-dur**", "D", "Hm", "G", "A"]], { topp: false }) + F.lyder([band("C | Am | F | G", { stil: "rolig" }), band("G | Em | C | D", { stil: "rolig" })], { navn: ["I C-dur", "I G-dur"] }) },
    { t: "Hvorfor gjør vi dette? Oftest fordi en sang er **for høy eller for lav** for den som skal synge. Går melodien opp til høy F, og du er komfortabel opp til høy D, må alt minst tre halvtoner ned.\nDet kan også være for å få **enklere grep**. På gitar kan en **capo** flytte alt opp mens du bruker de samme grepene.", f: F.kurve("E4 G4 C5 F5 E5 C5 D5 C5", { til: "C#4 E4 A4 D5 C#5 A4 B4 A4" }) },
    { t: "Noen instrumenter er **transponerende**. Spiller klarinetten i B eller trompeten i B tonen som er skrevet C, hører vi **B**, en stor sekund (to halvtoner) lavere.\nDerfor må de få egne noter. Skal vi høre C-dur, må notene deres stå to halvtoner høyere, i D-dur.", f: rad([[F.instrument("klarinett", { b: 110 }), "klarinett i B"], [F.instrument("trompet", { b: 110 }), "trompet i B"]], 130) },
    { t: "**Prøv selv:** Finn begynnelsen på «Fader Jakob» på et piano, en telefon eller et stavspill. Begynn på C. Begynn så på D, og finn melodien på nytt på øret. Hvilken svart tangent trenger du nå? Syng begge utgavene, og finn ut hvilken som passer best for stemmen din." }
  ],
  Q: `
1 # Hva betyr det å transponere? # Å flytte all musikken like langt opp eller ned # Å spille musikken dobbelt så fort~Da endrer du tempoet, ikke tonene.|Å spille musikken baklengs|Å bytte ut trommene # Alle tonene flyttes like mange halvtoner i samme retning.
1 # Hvorfor transponerer mange en sang før de synger den? # Den blir lettere å synge når den ligger riktig for stemmen # Den blir kortere, så man slipper å synge alle versene|Den får en annen tekst, så man slipper å huske ordene|Den får færre toner, så man slipper å øve på den # Stemmer er forskjellige. En sang som er for høy for én, kan være perfekt for en annen.
1 # En melodi er transponert riktig. Hva er det samme som før? # Avstandene mellom tonene # Navnene på alle tonene|Hvor høyt melodien ligger|Hvilke tangenter du trykker på # Når avstandene er like, kjenner øret igjen melodien.
1 # Hva er en halvtone? # Avstanden fra en tangent til den nærmeste # Halvparten av en akkord|En tone som varer et halvt slag|En tone som spilles halvt så sterkt # Fra C til Ciss er en halvtone. Fra E til F er også en halvtone, for der er det ingen svart tangent mellom.
1 # Sangen er for høy for deg. Hvilken vei bør du transponere? # ned # opp|til siden|begge veier # Da kommer de høyeste tonene ned dit stemmen din er komfortabel.
2 # Tonen C skal to halvtoner opp. Hva blir den? # D # Ciss~Det er bare én halvtone.|E|H # C – Ciss – D: to halvtoner.
2 # Tonen E skal to halvtoner opp. Hva blir den? # Fiss # F~Fra E til F er det bare én halvtone.|G|Diss # E – F – Fiss: to halvtoner.
2 # Tonen H skal én halvtone opp. Hva blir den? # C # Ciss|B|D # Mellom H og C er det ingen svart tangent.
2 # Tonen G skal to halvtoner ned. Hva blir den? # F # Fiss~Det er bare én halvtone.|E|A # G – Fiss – F: to halvtoner.
2 # Hvor mange halvtoner er det fra C opp til G? # sju # fem|fire|åtte # Ciss, D, Diss, E, F, Fiss, G: sju skritt.
2 # Hvor mange halvtoner er det fra C opp til F? # fem # fire|seks|tre # Ciss, D, Diss, E, F: fem skritt.
2 # Mellom hvilke hvite tangenter er det ingen svart tangent? # E og F, og H og C # C og D, og F og G|D og E, og A og H|F og G, og G og A # Der er det bare en halvtone fra den ene hvite til den neste.
2 # Akkorden Am transponeres. Hva kan du være sikker på? # At den nye akkorden også er i moll # At den nye akkorden er i dur|At den nye akkorden heter det samme|At den nye akkorden har fire toner # Alle tonene flyttes like langt. Da blir en mollakkord fortsatt en mollakkord.
3 # Rekka C – F – G skal fra C-dur til D-dur. Hva blir den? # D – G – A # D – F – A|G – C – D|D – A – G # Alle grunntonene flyttes to halvtoner opp: C blir D, F blir G og G blir A.
3 # Rekka G – C – D skal fra G-dur til C-dur. Hva blir den? # C – F – G # C – G – F|F – C – G|C – D – E # G blir C, C blir F og D blir G. Alle er flyttet like langt.
3 # Melodien C E G skal flyttes til F-dur. Hvilke toner blir det? # F, A og C # F, G og A|F, A og D|G, H og D # Alle flyttes fem halvtoner opp: C blir F, E blir A og G blir C.
3 # Du flytter melodien E D C to halvtoner opp. Hvilke toner blir det? # Fiss, E og D # F, E og D|G, F og E|Fiss, E og Ciss # E blir Fiss, D blir E og C blir D.
3 # Hva er en capo? # En klemme som gjør at alle strengene på gitaren klinger høyere # En pedal som gjør at gitaren høres ut som et piano|En ledning som kobler gitaren til en forsterker|En liten plate man slår an strengene med # Med capo i 2. bånd klinger alt to halvtoner høyere, mens grepene er de samme.
3 # Du spiller grepet G med capo i 2. bånd. Hvilken akkord hører vi? # A # F|G|H # Capoen flytter alt to halvtoner opp. G blir A.
3 # Melodien din går fra C til høy E. Den som skal synge, er komfortabel fra lav G til høy C. Hva passer best? # Flytte alt fire halvtoner ned # Flytte alt fire halvtoner opp|Flytte bare de høye tonene ned|La sangen ligge der den er # Fra høy E til høy C er fire halvtoner. Da går melodien fra lav Ass til høy C, og det får sangeren til.
4 # Trompeten i B klinger to halvtoner lavere enn notene. Hvilken note må trompetisten lese for at vi skal høre C? # D # B|C|A # Notene må stå to halvtoner høyere enn det vi vil høre. D minus to halvtoner er C.
4 # Klarinetten i B spiller en skrevet G. Hvilken tone hører vi? # F # A|G|E # Den klinger to halvtoner lavere enn notene: G – Fiss – F.
4 # Pianisten og trompetisten i B spiller fra de samme pianonotene, og det skurrer. Hvorfor? # Trompeten klinger to halvtoner lavere enn det som står # Trompeten har alltid sterkere lyd enn pianoet|Pianoet klinger to halvtoner lavere enn det som står|Trompeten kan ikke spille de samme rytmene # Trompeten i B er et transponerende instrument og må ha egne noter.
4 # Valthornet i F klinger en kvint lavere enn notene. Hornisten spiller en skrevet C. Hvilken tone hører vi? # F # G|C|A # En kvint er sju halvtoner. Sju halvtoner ned fra C er F. Derfor heter det horn i F.
4 # Du har transponert C – Am – F – G og fått D – Hm – G – B. Én akkord er feil. Hva skulle det stått i stedet for B? # A # H|C|Am # Alt skal to halvtoner opp. G to halvtoner opp er A.
4 # Du flytter en sang fra C-dur til G-dur. Sju halvtoner opp ble for høyt. Hva kan du gjøre og likevel få G-dur? # Flytte fem halvtoner ned i stedet # Flytte fem halvtoner opp i stedet|Flytte sju halvtoner ned i stedet|Flytte bare de tonene som er for høye # G finnes både over og under C. Fem halvtoner ned fra C er også G.
4 # Hvorfor får en melodi i C-dur svarte tangenter når du flytter den til D-dur? # Avstandene mellom tonene skal være de samme som før # D-dur skal alltid spilles litt sterkere enn C-dur|Alle toner i D-dur ligger på svarte tangenter|Svarte tangenter gjør at melodien går fortere # Durskalaen har faste avstander. For å beholde dem i D-dur trenger vi Fiss og Ciss.
5 # En venn har flyttet C – D – E – F to halvtoner opp og skrevet D – E – F – G. Hva er feil? # E skulle blitt Fiss, ikke F # C skulle blitt Diss, ikke D|F skulle blitt Giss, ikke G|D skulle blitt F, ikke E # E – F er én halvtone. Vi trenger to, og da blir det Fiss.
5 # Refrenget i en låt flyttes to halvtoner opp siste gang. Hva er en vanlig virkning av det? # Refrenget kjennes ut som det løfter seg # Refrenget kjennes ut som det går i moll|Refrenget kjennes ut som det går saktere|Refrenget kjennes ut som et helt nytt vers # Et toneartsskifte oppover mot slutten er et mye brukt grep i pop. Melodien er den samme, men alt ligger høyere.
5 # Koret synger en sang i F-dur. Den høyeste tonen er høy F. De fleste får det til opp til høy D. Hvilken toneart bør dirigenten velge? # D-dur # G-dur|A-dur|H-dur # Fra høy F til høy D er tre halvtoner ned. Tre halvtoner ned fra F-dur er D-dur.
5 # Et noteprogram kan transponere for deg med ett trykk. Hvorfor er det likevel nyttig å forstå hvordan det virker? # Du kan velge riktig toneart og oppdage om noe er feil # Programmet kan bare flytte melodier opp, aldri ned|Programmet kan ikke lese noter som er kortere enn ett slag|Du får ikke lov til å bruke slike programmer på skolen # Programmet gjør det du ber om, men du må vite hvor langt sangen skal flyttes, og hvilke instrumenter som trenger egne noter.`,
  P: `
1 # Alle tonene flyttes like langt når vi transponerer # Bare de høyeste tonene flyttes når vi transponerer
1 # Vi kjenner igjen en melodi selv om den ligger høyere # En melodi blir en helt ny melodi når den ligger høyere
2 # Fra E til F er det én halvtone # Fra E til F er det to halvtoner
2 # En mollakkord er fortsatt moll når den er transponert # En mollakkord blir dur når den er transponert opp
3 # G – C – D i G-dur tilsvarer C – F – G i C-dur # G – C – D i G-dur tilsvarer C – D – E i C-dur
3 # En sang kan transponeres både opp og ned # En sang kan bare transponeres oppover
4 # En trompet i B klinger lavere enn notene viser # En trompet i B klinger høyere enn notene viser
4 # Rytmen endrer seg ikke når vi transponerer # Notene blir kortere når vi transponerer oppover
5 # Et kor kan synge en sang i en annen toneart enn den er skrevet i # Et kor må synge en sang i den tonearten den er skrevet i`,
  B: `
1 # transponere # flytte musikk like langt opp eller ned til en ny toneart
1 # halvtone # den minste avstanden mellom to tangenter på et piano
2 # heltone # en avstand på to halvtoner
2 # toneart # hvilken grunntone og skala musikken er bygd på
3 # capo # klemme på gitarhalsen som gjør at alt klinger høyere
3 # omfang # avstanden fra den laveste til den høyeste tonen
4 # transponerende instrument # instrument som klinger høyere eller lavere enn notene viser
4 # intervall # avstanden mellom to toner
4 # toneartsskifte # når musikken går over i en ny toneart midt i låta`,
  K: `
2 # Sett tonene i rekkefølge oppover, med én halvtone mellom hver. # C|Ciss|D|Diss|E # Mellom C og D og mellom D og E ligger det svarte tangenter.
3 # Sett tonene i rekkefølge oppover, med én halvtone mellom hver. # E|F|Fiss|G|Giss # Mellom E og F er det ingen svart tangent.
3 # En sang er for høy for klassen. Sett arbeidet i en god rekkefølge. # Finn den høyeste tonen i sangen|Finn ut hvor langt ned den må|Flytt alle akkordene og tonene like langt|Syng sangen og hør om den passer # Bestem hvor langt dere skal, før dere flytter noe.
4 # Du skal skrive en trompetstemme i B. Sett arbeidet i en god rekkefølge. # Skriv ned tonene vi skal høre|Flytt hver tone to halvtoner opp|Skriv på riktige fortegn|La trompetisten prøve sammen med pianoet # Trompeten klinger to halvtoner lavere enn notene, så notene må stå to halvtoner høyere.`,
  Y: `
1 # Når vi transponerer, flytter vi [alle|noen få|bare de lange] tonene [like langt|ulikt langt|baklengs]. # Da blir melodien den samme for øret.
2 # C to halvtoner opp er [D|Ciss|E]. E to halvtoner opp er [Fiss|F|G]. # Fra E til F er det bare én halvtone.
3 # C – Am – F – G flyttet til G-dur blir G – [Em|E|Am] – [C|H|A] – D. # Sju halvtoner opp for alle.
4 # Klarinetten i B klinger to halvtoner [lavere|høyere] enn notene. Vil vi høre F, må det stå [G|Ess|F] i notene. # G – Fiss – F.
5 # Er sangen for høy, transponerer vi [ned|opp]. Flytter vi alt [like langt|litt ulikt], blir det fortsatt den samme sangen. # Avstandene avgjør.`,
  S: [
    { n: [1, 5], sp: "Hva endrer seg når du transponerer en låt, og hva er som før?", k: ["Endrer seg", "Er som før"], t: `0 # navnene på tonene
0 # hvor høyt melodien ligger
0 # navnene på akkordene
0 # hvilke tangenter du bruker
1 # rytmen
1 # teksten
1 # avstandene mellom tonene
1 # om akkordene er i dur eller moll
1 # tempoet
1 # rekkefølgen på vers og refreng`, hint: "Tenk at du løfter hele låta, uten å gjøre noe annet med den." }
  ],
  V: { Q: 2.6, B: .7, P: .8, K: .8, Y: .8, S: .9 },
  X: [
    // Hør: hvilken er den samme melodien i en annen toneart?
    [3, 1, 4, (r, n) => { const m = r.av(FLY.filter(x => nt(x).length === 4 && new Set(nt(x)).size > 2)), h = r.av(n < 3 ? [2, 5, 7] : [2, 3, 5, 7]), rett = flytt(m, h), gal = []; for (let g = 0; g < 80 && gal.length < 2; g++) { const l = nt(m), i = r.hel(1, 3), t = l.slice(), S0 = ["C4", "D4", "E4", "F4", "G4", "A4"]; t[i] = r.av(S0.filter(x => x !== l[i])); const f = flytt(t.join(" "), h); if (f !== rett && !gal.includes(f) && avst(f).join() !== avst(rett).join()) gal.push(f); } const st = x => ({ n: x, i: "klokkespill", bpm: 104 }); return { ...hvilken(r, "Hør først melodien fra start. Hvilket av de andre opptakene er den samme melodien, bare transponert?", [[st(rett), `${navnR(rett)}. Avstander i halvtoner: ${retn(rett)}`], ...gal.map(f => [st(f), `${navnR(f)}. Avstander i halvtoner: ${retn(f)}`])]) , ...(() => { const v = abc(r, [rett, ...gal]); return { hor: [st(m), ...v.l.map(st)], hornavn: ["Fra start", "Lyd 1", "Lyd 2", "Lyd 3"], hortekst: `**Fra start:** ${navnR(m)}. Avstander i halvtoner: ${retn(m)}.\n` + v.l.map((f, i) => `**Lyd ${i + 1}:** ${navnR(f)}. Avstander i halvtoner: ${retn(f)}.`).join("\n"), svar: v.svar, feil: v.feil, losning: `Fra start går melodien ${retn(m)}. **${v.svar}** har de samme avstandene, men begynner på ${N(nt(rett)[0])}.` }; })(), hint: "Går melodien opp og ned like mye? Syng med på den første, og sammenlign." }; }],
    // Flytt en tone
    [1.6, 2, 3, (r, n) => { const t = r.av(["C4", "D4", "E4", "F4", "G4", "A4", "B4"]), h = r.av(n < 3 ? [1, 2, -1, -2] : [2, 3, 5, -2, -3]), ny2 = M.midi(t) + h, H = m => M.norsk(m), like = { Ciss: "Dess", Diss: "Ess", Fiss: "Gess", Giss: "Ass", Aiss: "B" }, vis = m => { const x = H(m); return like[x] ? x === "Aiss" ? "B" : x : x; }, f = [ny2 + 1, ny2 - 1, ny2 + 2, ny2 - 2, M.midi(t) - h].map(vis).filter((x, i, l) => x !== vis(ny2) && x !== vis(M.midi(t)) && l.indexOf(x) === i).slice(0, 3); return { type: "valg", sp: `Tonen ${M.norsk(t)} skal ${HALVN[Math.abs(h)]} ${h > 0 ? "opp" : "ned"}. Hva blir den?`, fig: F.klaver({ fra: "C4", til: "C5" }), svar: vis(ny2), feil: f, losning: `Tell tangentene én for én, også de svarte: ${Array.from({ length: Math.abs(h) + 1 }, (_, i) => vis(M.midi(t) + Math.sign(h) * i)).join(" – ")}.`, hint: "Start på tonen, og gå til nabotangenten for hver halvtone." }; }],
    // Spill melodien i en ny toneart
    [3, 2, 5, (r, n) => { const h = r.av(n < 3 ? [5, 7] : n < 5 ? [2, 5, 7] : [2, 3, 4, 5]), m = r.av(FLY.filter(x => { const f = flytt(x, h); return nt(f).every(t => M.midi(t) <= 76) && (n > 2 || !/#|b/.test(f)); })), f = flytt(m, h), T0 = DUR(h); return { type: "klaviatur", sp: `Melodien står i C-dur. Spill den i ${T0}-dur, ${HALVN[h]} høyere.`, fig: NOTER(m.replace(/:2/, ""), { takt: undefined, b: 260, navn: n < 4 }), svar: nt(f), start: undefined, fra: "C4", til: "E5", ...(n > 3 ? { navn: false } : {}), losning: [{ t: `Hver tone skal ${HALVN[h]} opp: ${nt(m).map((t, i) => `${N(t)} blir ${N(nt(f)[i])}`).join(", ")}.`, f: F.hor(nt(f).join(" "), { b: 260, navn: true }) }], hint: `Finn den første tonen: ${N(nt(m)[0])} skal ${HALVN[h]} opp. Følg så avstandene.` }; }],
    // Skriv melodien i ny toneart på linjene (bare hvite tangenter)
    [1.6, 3, 5, (r, n) => { const h = r.av([5, 7]), m = r.av(FLY.filter(x => { const f = flytt(x, h); return !/#|b/.test(f) && nt(f).every(t => M.midi(t) <= 81 && M.midi(t) >= 60); })), f = nt(flytt(m, h)); return { type: "notelinje", sp: `Flytt melodien fra C-dur til ${DUR(h)}-dur, og sett notene på linjene. Alt skal ${HALVN[h]} opp.`, fig: NOTER(nt(m).join(" "), { takt: undefined, b: 260, navn: n < 5 }), svar: f, ...(n < 4 ? { start: [f[0]] } : {}), losning: `${nt(m).map((t, i) => `${N(t)} blir ${N(f[i])}`).join(", ")}. Mønsteret på linjene ser likt ut, bare ${h === 5 ? "tre" : "fire"} trinn høyere.`, hint: `C blir ${M.norsk(flytt("C4", h))}. Hvor mange trinn på linjene er det?` }; }],
    // Flytt en akkordrekke
    [3, 3, 5, (r, n) => { const rk = r.av(["C | F | G", "C | Am | F | G", "C | G | Am | F", "Am | F | C | G", "C | F | C | G", "C | Em | F | G"]), h = r.av(n < 4 ? [2, 7, 5] : [2, 7, 5, 9, 4]), a = flyttA(rk, h), L = D(a), feil = new Set(), ulik = x => aNavn(x); const alt = [L.map((x, i) => i === L.length - 1 ? (/m/.test(x) ? x.replace("m", "") : x + "m") : x).join(" | "), L.map((x, i) => i === 1 ? flyttA(D(rk)[i], h === 2 ? 4 : 2) : x).join(" | "), L.map(x => x).reverse().join(" | "), flyttA(rk, h === 7 ? 5 : 7)]; for (const x of alt) if (x !== a && ulik(x) !== ulik(a)) feil.add(ulik(x)); return { type: "valg", sp: `Rekka ${aNavn(rk)} er i ${/^Am/.test(rk) ? "C-dur, men begynner på Am" : "C-dur"}. Hva blir den i ${DUR(h)}-dur?`, svar: ulik(a), feil: [...feil].slice(0, 3), losning: [{ t: `Alle grunntonene skal like langt opp: ${D(rk).map((x, i) => `${x} blir ${AN(L[i])}`).join(", ")}. Moll forblir moll.`, f: F.lyder([band(rk, { stil: "rolig" }), band(a, { stil: "rolig" })], { navn: ["C-dur", DUR(h) + "-dur"] }) }], hint: `C blir ${DUR(h)}. Tell halvtonene, og flytt de andre like langt.` }; }],
    // Finn feilen i en transponert melodi
    [2, 4, 5, (r, n) => { const h = r.av([2, 5, 7]), m = nt(r.av(FLY.filter(x => nt(x).length === 4 && nt(flytt(x, h)).every(t => M.midi(t) <= 77)))), f = nt(flytt(m.join(" "), h)), i = r.hel(1, 3), d = r.av([1, -1]), gal = f.slice(); gal[i] = M.tone(M.midi(f[i]) + d); if (h === 5) gal[i] = gal[i].replace("A#", "Bb"); if (gal[i] === gal[i - 1] || gal[i] === gal[i + 1]) return null; return { type: "valg", sp: `Noen har flyttet melodien fra C-dur til ${DUR(h)}-dur, men én tone er feil. Hvilken?`, fig: `<div>C-dur${F.noter(m.join(" "), { b: 260, navn: true })}${DUR(h)}-dur${F.noter(gal.join(" "), { b: 260, navn: true })}</div>`, hor: [{ n: m.join(" "), bpm: 92 }, { n: gal.join(" "), bpm: 92 }], hornavn: ["C-dur", DUR(h) + "-dur"], hortekst: "Du kan løse oppgaven med notene i bildet.", svar: `Tone nummer ${i + 1}`, feil: [0, 1, 2, 3].filter(q => q !== i).map(q => `Tone nummer ${q + 1}`), losning: `${N(m[i])} skal ${HALVN[h]} opp og bli ${N(f[i])}, men det står ${N(gal[i])}.`, hint: `Tell ${HALVN[h]} opp fra hver tone i den øverste linja.` }; }],
    // Trompet og klarinett i B
    [1.8, 4, 5, (r, n) => { const ins = r.av(["klarinetten i B", "trompeten i B"]), k = r.av(["C4", "D4", "F4", "G4", "A4", "Bb4", "Eb4"]), vil = r.sjanse(.5), s = flytt(k, 2, 0), nn = M.norsk, u = x => nn(x), a = [flytt(k, 0), flytt(k, 4), flytt(k, -2), flytt(k, 1), flytt(k, 3)]; const svar = vil ? u(s) : u(k), blant = [...new Set([u(k), u(s), u(flytt(k, -2)), u(flytt(k, 4)), u(flytt(k, 5))])].filter(x => x !== svar); return { type: "valg", sp: vil ? `Vi vil høre tonen ${u(k)}. Hvilken note må stå i arket til ${ins}?` : `${stor1(ins)} spiller en skrevet ${u(s)}. Hvilken tone hører vi?`, svar, feil: blant.slice(0, 3), losning: `Instrumenter i B klinger to halvtoner lavere enn notene. Skrevet ${u(s)} klinger som ${u(k)}.`, hint: "Skrevet C klinger som B. Det er to halvtoner ned." }; }]
  ],
  rask: `
C + 2 halvtoner # D # Ciss|E|H
D + 2 halvtoner # E # F|Diss|Fiss
E + 2 halvtoner # Fiss # F|G|Giss
F + 2 halvtoner # G # Fiss|A|Giss
G + 2 halvtoner # A # Giss|H|B
A + 2 halvtoner # H # B|C|Giss
E + 1 halvtone # F # Fiss|Diss|G
H + 1 halvtone # C # Ciss|B|D
C – 1 halvtone # H # B|A|Ciss
G – 2 halvtoner # F # Fiss|E|A
F – 1 halvtone # E # Fiss|D|Diss
Am + 2 halvtoner # Hm # H|Gm|Bm
C-dur + 7 halvtoner # G-dur # F-dur|A-dur|D-dur
C-dur + 5 halvtoner # F-dur # G-dur|E-dur|D-dur`
});

// Trommemønstre der noe mangler, og rytmer to og to kan spille mot hverandre
const SPILLTR = [["rock", 112], ["pop", 104], ["ballade", 72], ["disco", 116], ["reggae", 80]];
const RYT7 = { 1: ["x x x x", "x x x:2", "x:2 x x", "x r x r", "x x r x"], 2: ["x x:.5 x:.5 x x", "x:.5 x:.5 x x:2", "x x x:.5 x:.5 x", "r x r x", "x:.5 x:.5 x:.5 x:.5 x x"], 3: ["x:1.5 x:.5 x x", "r x r x:.5 x:.5", "x:.5 x x:.5 x x", "x x:1.5 x:.5 x", "r:.5 x:.5 x r:.5 x:.5 x"], 4: ["x:.5 x x x:.5 x", "r:.5 x r:.5 r:.5 x x:.5", "x:1.5 x:1.5 x", "x:.25 x:.25 x:.5 x x:.5 x:.5 x", "x:.5 x:.25 x:.25 x x:.5 x:.5 x"], 5: ["x:.75 x:.75 x:.5 x x", "x:1.5 x:.5 r:.5 x x:.5", "x:.5 x:.25 x:.25 x:.5 x x:.5 x", "r:.5 x x x x:.5", "x:.75 x:.25 x x:.75 x:.25 x"] };
lag({
  id: "mu7-samspill", kap: "Les og spill sammen", navn: "Øve inn og spille sammen", ikon: "🤝",
  om: "Å spille sammen er mer enn at alle kan sitt. Lær å telle inn, lytte, balansere styrken, øve smart og finne feilen når noe skurrer.",
  forklar: () => [
    { t: "Hør på de to opptakene. Det er de samme tonene og de samme instrumentene. I det ene er bandet samlet. I det andre ligger trommene litt bak hele veien.\nHva kjenner du i kroppen når de ikke er samlet?", f: F.lyder([{ ...band("C | G | Am | F", { tr: "pop" }) }, { ...band("C | G | Am | F", { uten: "" }), tr: Object.fromEntries(Object.entries(TR("pop")).map(([k, t]) => [k, "." + t.slice(0, 15)])), trs: .7 }], { navn: ["Samlet", "Ikke samlet"] }) },
    { t: "Et band deler på jobbene. **Trommene** holder pulsen. **Bassen** binder trommene og akkordene sammen. **Gitar og piano** spiller akkordene, og **melodien** ligger øverst.\nSlå av og på sporene. Hva mangler når bassen er borte?", f: F.mikser({ bpm: 104, spor: [{ navn: "Trommer", tr: TR("pop") }, { navn: "Bass", n: "C3:1.5 C3:.5 E3 G3 | G2:1.5 G2:.5 B2 D3 | A2:1.5 A2:.5 C3 E3 | F2:1.5 F2:.5 A2 B2", i: "elbass" }, { navn: "Piano", n: "E4+G4+C5:2 E4+G4+C5:2 | D4+G4+B4:2 D4+G4+B4:2 | E4+A4+C5:2 E4+A4+C5:2 | F4+A4+C5:2 F4+A4+C5:2", i: "piano" }, { navn: "Melodi", n: "G4 E4 G4 C5 | B4 G4 D4:2 | C5 A4 E4 A4 | A4 G4 F4:2", i: "klarinett" }] }) },
    { t: "**Tell inn** før dere begynner. Én person teller to takter i det tempoet dere skal spille i: «Én … to … én, to, tre, fire!» Da vet alle både *når* og *hvor fort*.\nTenk på den travleste delen av låta når du velger tempo. Går den, går resten også.", f: F.lyd({ n: "r:4 | r:4 | E4 G4 C5 G4 | F4 D4 C4:2", i: "klokkespill", bpm: 96, tr: undefined, spor: [{ n: "r:4 | r:4 | E4 G4 C5 G4 | F4 D4 C4:2", i: "klokkespill" }, { n: "x r x r | x x x x | r:4 | r:4", i: "treblokkhoy" }] }, { t: "Hør inntellingen" }) },
    { t: "Alle må **lytte utover**. En god prøve er: Hører du sangeren mens du spiller? Hvis ikke, spiller du for sterkt.\nKommer det en endring, gir dere **tegn**: et blikk, et nikk eller en løftet hals på gitaren. Da kommer slutten samtidig.", f: F.bilde("oving") },
    { t: "Øv smart. Forskere lot 17 pianister øve på tre vanskelige takter. Hvor lenge de øvde, sa lite om hvor godt det gikk dagen etter. Det som hang sammen med et godt resultat, var hvor stor del av forsøkene som var **riktige**.\nDe beste stoppet ved feilen, spilte stedet **saktere**, og gjentok det til det satt." },
    { t: "Slik kan en øvingsplan for et vanskelig sted se ut: Finn de to taktene som ikke går. Halver tempoet. Spill dem riktig tre ganger på rad. Øk litt. Sett dem så inn i resten av låta.\nHør samme sted i tre tempoer.", f: F.lyder([60, 84, 116].map(b => ({ n: "C5:.5 B4:.5 A4:.5 G4:.5 E4:.5 G4:.5 A4 | G4:.5 E4:.5 D4:.5 E4:.5 C4:2", i: "piano", bpm: b })), { navn: ["Sakte", "Middels", "I tempo"] }) },
    { t: "Når noe skurrer, leter dere etter feilen sammen. Ta bort alt unntatt bass og trommer. Sitter det? Legg til ett instrument om gangen. Da finner dere fort ut hvor det er.\nSnakk om **musikken**, ikke om personen: «I takt 5 blir det rotete, kan vi ta bare bass og piano?»", f: F.lydbord([{ navn: "Alle", s: band("C | F | G | C", { tr: "rock", mel: "E4 G4 C5 G4 | A4 C5 A4 F4 | B4 A4 G4 D4 | C4:4", bass: "C3:2 C3:2 F2:2 F2:2 A2:2 A2:2 C3:2 C3:2" }) }, { navn: "Bare bass", s: { n: "C3:2 C3:2 F2:2 F2:2 A2:2 A2:2 C3:2 C3:2", i: "elbass", bpm: 100 } }, { navn: "Slik skal bassen gå", s: { n: "C3:2 C3:2 F2:2 F2:2 G2:2 G2:2 C3:2 C3:2", i: "elbass", bpm: 100 } }]) },
    { t: "**Prøv selv:** Ta med to andre. En slår jevn puls på låret, en slår på 2 og 4, og en lager sin egen rytme med et penal eller en boks. Tell inn. Hold sammen i ett minutt, og bytt så roller uten å stoppe. Klarer dere å bli svakere og sterkere sammen uten å si noe?" }
  ],
  Q: `
1 # Hva er vitsen med å telle inn? # Alle vet når de skal begynne, og hvor fort # Publikum skal høre hvor mange som spiller|Trommeslageren skal få varme opp litt|Man skal finne ut hvor mange takter låta har # Inntellingen gir både starten og tempoet.
1 # Hvem har hovedansvaret for å holde pulsen i mange band? # Trommeslageren # Sangeren|Lydteknikeren|Publikum # Trommene holder pulsen, men alle må kjenne den i kroppen.
1 # Du hører ikke sangeren mens dere spiller. Hva bør du gjøre? # Spille svakere # Spille sterkere|Spille fortere|Slutte å lytte # Hører du ikke melodien, hører publikum den kanskje heller ikke.
1 # Du spiller en feil tone midt på en konsert. Hva er lurest? # Fortsette i takt med de andre # Stoppe og begynne på nytt|Spille tonen en gang til|Si unnskyld i mikrofonen # De fleste merker ikke en liten feil. Alle merker det hvis dere stopper.
1 # Hva kan et nikk fra en i bandet bety? # Nå kommer det en ny del # Nå er øvingen avlyst|Nå har du spilt feil|Nå skal alle bytte plass # Musikere gir hverandre tegn med blikk, nikk og bevegelser mens de spiller.
1 # Hvem må høre etter de andre når dere spiller sammen? # Alle # Bare trommeslageren|Bare den som synger|Bare den som er ny # Lytting er halve jobben i et samspill.
2 # Dere skal velge tempo til en låt. Hvilken del bør dere tenke på? # Den vanskeligste og travleste delen # Den første tonen i låta|Pausen mellom vers og refreng|Den delen som er lettest å spille # Går den vanskeligste delen i det tempoet, går resten også.
2 # Du spiller tre takter feil hver gang. Hva er den beste øvingen? # Øve bare på de tre taktene, sakte # Spille hele låta om igjen ti ganger|Hoppe over de tre taktene hver gang|Spille de tre taktene så fort du kan # Ta ut det vanskelige stedet, og få det riktig i et rolig tempo først.
2 # Hvilke to instrumenter bør være ekstra samkjørte i bunnen av et band? # bass og basstromme # sang og triangel|fløyte og hi-hat|gitar og mikrofon # Når bassen og basstromma treffer samtidig, blir bunnen tett og tydelig.
2 # Bandet blir raskere og raskere gjennom låta. Hva kan hjelpe når dere øver? # Å spille med metronom # Å skru opp alle forsterkerne|Å begynne på refrenget|Å bytte toneart # En metronom slår jevne slag, så dere hører når dere løper fra pulsen.
2 # Hvorfor er det lurt å stemme instrumentene før dere begynner? # Ellers skurrer det når dere spiller sammen # Ellers blir tempoet ujevnt fra vers til vers|Ellers hører ikke publikum hvor dere står|Ellers må dere synge uten mikrofoner # Selv riktige grep skurrer hvis strengene ikke er stemt likt.
2 # Dere øver en låt med mange deler. Hvor bør dere *ikke* alltid begynne? # Fra begynnelsen # Fra refrenget|Fra broen|Fra slutten # Begynner dere alltid på starten, blir starten kjempebra og slutten dårlig øvd. Start også andre steder.
2 # Hva er en generalprøve? # En prøve der alt gjøres som på konserten # En prøve der bare lederen spiller|En prøve der man velger låter|En prøve uten instrumenter # På generalprøven spiller dere gjennom alt i riktig rekkefølge, uten å stoppe.
3 # Forskere så på 17 pianister som øvde. Hva hang best sammen med et godt resultat dagen etter? # Hvor stor del av forsøkene som var riktige # Hvor mange minutter de hadde øvd til sammen|Hvor fort de spilte i de første forsøkene|Hvor mange ganger de spilte stedet i alt # Det var hvordan de øvde som betydde mest. Studien var liten, men rådet er godt: Sakk ned og spill riktig.
3 # Du har én time til å øve denne uka. Hva hjelper vanligvis mest? # Å dele den på flere dager # Å ta alt rett før timen|Å ta alt på søndag kveld|Å bare høre på låta # Hjernen fester det du har øvd på mellom øktene, særlig når du sover.
3 # I refrenget spiller både gitar, piano og keyboard lyse akkorder, og sangen drukner. Hva er et godt grep? # Én spiller akkordene, og de andre spiller mindre # Alle tre spiller akkordene enda litt høyere opp|Sangeren må synge en annen melodi i refrenget|Trommene tar over melodien i refrenget # Gi melodien plass. Mindre kan være mer.
3 # Hva betyr det at samspillet har god *balanse*? # Man hører hver stemme så godt som den bør høres # Alle instrumentene spiller nøyaktig like sterkt hele tiden|Bandet står midt på scenen med like mange på hver side|Alle spiller like mange toner i hver eneste takt # Melodien skal ofte høres best, og kompet skal støtte. Derfor skal ikke alle være like sterke.
3 # En i bandet kommer alltid inn for sent på refrenget. Hvilken tilbakemelding er best? # «Skal vi telle høyt de to siste taktene før refrenget?» # «Du ødelegger refrenget for oss andre hver gang.»|«Det går sikkert bra på konserten, så glem det.»|«Kan ikke du bare la være å spille i refrenget?» # En god tilbakemelding handler om musikken og gir et forslag som kan prøves med en gang.
3 # Du har pause i åtte takter. Hvilken måte å telle på er tryggest? # **1**-2-3-4, **2**-2-3-4, **3**-2-3-4 … # 1-2-3-4, 1-2-3-4, 1-2-3-4 …|Telle fort til 32 med en gang|Vente til trommene gjør noe nytt # Når det første tallet teller taktene, vet du alltid hvor langt du er kommet.
4 # Bassen spiller riktig rytme, men gal akkordtone i takt 5. Hvordan finner dere feilen raskest? # Spille takt 5 med bare bass og akkorder # Spille hele låta en gang til i høyere tempo|La trommene spille sterkere i takt 5|Be alle bytte instrument i takt 5 # Ta bort alt som ikke trengs, og hør på to stemmer om gangen.
4 # Hvorfor kan det være lurt å øve uten trommer av og til? # Da må alle holde pulsen selv # Da kan alle spille så sterkt de vil|Da slipper dere å telle inn låta|Da blir låta automatisk kortere # Når pulsen ikke blir servert, merker dere om alle kjenner den.
4 # Dere vil at slutten skal være helt samlet. Hva er den sikreste avtalen? # Alle ser på én person som viser siste slag # Alle lukker øynene på den siste tonen|Alle slutter når de synes det passer|Alle holder tonen så lenge de klarer # Ett tydelig tegn gir én tydelig slutt.
4 # Låta skal bygges opp fra vers til refreng. Hva kan dere avtale på øvingen? # Hvem som er med i verset, og hvem som kommer inn i refrenget # At alle skal spille alt de kan fra første takt til siste|At tempoet skal bli dobbelt så høyt når refrenget begynner|At bare trommene skal vite når refrenget kommer # Når noen venter, blir det forskjell på delene, og refrenget løfter seg.
4 # En på øvingen spiller videre mens de andre snakker om takt 9. Hva er en god regel å bli enige om? # Når én snakker, er instrumentene stille # Den som snakker, må snakke sterkere enn trommene|Bare den eldste får si noe på øvingene|Alle kan spille hva de vil mellom låtene # Da får dere mer ut av tiden, og ørene får hvile.
5 # Dere har tre uker til konserten og fire låter. Hvilken plan er best? # Lære alle fire i uke 1, øve på vanskelige steder i uke 2, spille gjennom alt i uke 3 # Øve bare på den letteste låta i uke 1 og 2, og ta de tre andre på konsertdagen|Spille gjennom alle låtene fra start til slutt på hver eneste øving, uten å stoppe|Vente med å øve sammen til uke 3, så låtene kjennes nye for alle på konserten # Først oversikt, så detaljer, og til slutt helheten. Da rekker dere også en generalprøve.
5 # To i bandet er uenige om tempoet. Hva er den beste måten å avgjøre det på? # Prøve begge, ta opp og høre på opptakene sammen # La den som spiller sterkest, bestemme tempoet|Spille midt mellom uten å si det til de andre|Droppe låta og finne en annen å krangle om # Et opptak hjelper dere til å høre som publikum gjør. Ofte er svaret lett å høre etterpå.
5 # En i gruppa er mye flinkere enn de andre på instrumentet sitt. Hva gir det beste samspillet? # At hen spiller det låta trenger, og hjelper de andre # At hen spiller så mange toner som mulig hele tiden|At hen spiller alle de vanskelige stemmene alene|At hen sitter over til de andre er like gode # I et samspill er målet at helheten skal bli god. Å spille lite og riktig er også en ferdighet.
5 # Opptaket fra øvingen høres rotete ut i refrenget, men verset er fint. Hva bør dere sjekke først? # Om for mange spiller for mye samtidig i refrenget # Om refrenget har like mange ord som verset|Om opptakeren var ladet under refrenget|Om verset er langt nok sammenlignet med refrenget # Tett lyd kommer ofte av at mange spiller i samme leie samtidig.`,
  P: `
1 # Alle i bandet må kjenne pulsen # Bare trommeslageren trenger å kjenne pulsen
1 # Inntelling gir både start og tempo # Inntelling er bare til pynt
2 # Vanskelige steder øves best sakte først # Vanskelige steder øves best så fort som mulig
2 # Mange korte økter er ofte bedre enn én lang # Man må øve minst to timer om gangen for å bli bedre
3 # Balanse betyr at de viktigste stemmene høres godt # Balanse betyr at alle spiller like sterkt hele tiden
3 # Søvn hjelper hjernen med å feste det du har øvd på # Det du har øvd på, blir borte når du sover
4 # Den som har pause, er fortsatt med i samspillet # Den som har pause, trenger ikke følge med
4 # En god tilbakemelding handler om musikken # En god tilbakemelding handler om hvem som er flinkest
5 # Å spille få toner kan være det beste for låta # Jo flere toner hver spiller, desto bedre blir låta`,
  B: `
1 # puls # de jevne slagene som ligger under musikken
1 # inntelling # å telle en takt høyt før alle begynner
2 # metronom # et hjelpemiddel som slår jevne slag i det tempoet du velger
2 # komp # det som spilles for å støtte melodien
2 # generalprøve # den siste prøven, der alt gjøres som på konserten
3 # balanse # hvor sterke stemmene er sammenlignet med hverandre
3 # samspill # at flere spiller sammen og lytter til hverandre
3 # besetning # hvilke instrumenter og stemmer som er med
4 # groove # rytmen og følelsen som gjør at man får lyst til å bevege seg
4 # innsats # det å komme inn på riktig sted`,
  K: `
1 # Hva skjer rett før dere begynner å spille? # Alle gjør seg klare|En teller inn|Alle spiller på første slag # Telleren venter til alle er klare.
2 # Du skal øve på et vanskelig sted. Sett arbeidet i en god rekkefølge. # Finn taktene som ikke går|Spill dem sakte og riktig|Øk tempoet litt om gangen|Sett dem inn i låta igjen # Riktig først, raskt etterpå.
3 # Sett en øving på 45 minutter i en god rekkefølge. # Stemme og varme opp|Øve på to vanskelige steder|Spille gjennom hele låta|Si hva dere skal øve på til neste gang # Bruk det friske hodet på det vanskelige, og avslutt med helheten.
4 # Bandet skal lære en helt ny låt. Sett arbeidet i en god rekkefølge. # Høre på låta og finne delene|Avtale hvem som spiller hva|Øve på hver del i rolig tempo|Sette delene sammen i riktig tempo # Først kart, så roller, så arbeid, så helhet.`,
  Y: `
1 # Før bandet begynner, må noen [telle inn|klappe til slutt|stemme på nytt]. Da vet alle hvilket [tempo|vers|instrument] de skal ha. # Tell i det tempoet dere skal spille i.
2 # Et vanskelig sted øver du først [sakte|fort|svakt], og så øker du [tempoet|styrken|pausene] litt om gangen. # Riktig er viktigere enn raskt.
3 # Hører du ikke melodien, bør du spille [svakere|sterkere|fortere]. Da blir [balansen|tonearten|takten] bedre. # Kompet skal støtte.
4 # Når noe skurrer, tar dere bort [instrumenter|takter|strenger] til dere hører hvor feilen er. Så legger dere til [ett|tre|alle] om gangen. # Slik finner dere feilen raskt.`,
  S: [
    { n: [1, 3], sp: "Hjelper det samspillet, eller gjør det samspillet vanskeligere?", k: ["Hjelper", "Gjør det vanskeligere"], t: `0 # å se på hverandre før refrenget
0 # å telle inn tydelig
0 # å spille litt svakere når noen synger
0 # å kjenne pulsen i foten
0 # å stemme før dere starter
1 # å skru opp uten å si fra
1 # å spille litt fortere enn de andre
1 # å øve på noe annet mens de andre snakker
1 # å stoppe midt på konserten fordi én tone ble feil
1 # å la være å lytte til bassen`, hint: "Tenk på hva du selv trenger for å spille godt sammen med andre." },
    { n: [3, 5], sp: "Er tilbakemeldingen til hjelp for bandet, eller er den det ikke?", k: ["Til hjelp", "Ikke til hjelp"], t: `0 # Bassen og basstromma treffer ikke helt samtidig i takt 3.
0 # Skal vi prøve verset uten piano én gang?
0 # Overgangen til refrenget ble mye bedre nå.
0 # Jeg mister pulsen i pausen. Kan vi telle høyt der?
1 # Det låt dårlig.
1 # Du er alltid for sen.
1 # Alle andre enn meg spilte feil.
1 # Det var greit, samme det.`, hint: "Sier den hva dere kan gjøre, og hvor?" }
  ],
  V: { Q: 3, B: .8, P: .9, K: .8, Y: .8, S: 1 },
  X: [
    // Hvem mangler?
    [2, 1, 3, (r, n) => { const alt = [["bassen", "Bass"], ["trommene", "Trommer"], ["melodien", "Melodi"], ["akkordene", "Piano"]], u = r.hel(0, 3), h = r.av([0, 5, 7]), a = flyttA(r.av(["C | G | Am | F", "C | Am | F | G"]), h), mel = flytt(/G \| Am/.test(a) || a.startsWith("C | G") ? "G4 E4 C5:2 | B4 D5 B4:2 | C5 A4 E4:2 | A4 G4 F4:2" : "G4 E4 C5:2 | A4 C5 E4:2 | A4 F4 C5:2 | B4 A4 G4:2", h), A0 = D(a).map(x => flyttA(x, -h)).join(" | "), mel2 = A0 === "C | G | Am | F" ? "G4 E4 C5:2 | B4 D5 B4:2 | C5 A4 E4:2 | A4 G4 F4:2" : "G4 E4 C5:2 | A4 C5 E4:2 | A4 F4 C5:2 | B4 A4 G4:2", m = flytt(mel2, h - (h ? 12 : 0) + (h ? 12 : 0)), st = band(a, { mel: u === 2 ? null : flytt(mel2, h === 7 ? -5 : h), mi: "klarinett", tr: u === 1 ? null : r.av(["pop", "rock"]), uten: u === 0 ? "b" : u === 3 ? "a" : "" }), med = alt.filter((_, i) => i !== u).map(x => x[0]); return hor1("Bandet består av trommer, bass, piano med akkorder og en klarinett med melodien. Hvem er borte?", st, `Vi hører ${og(med.map(x => ({ bassen: "dype toner på elbass", trommene: "slag på trommer", melodien: "en melodi på klarinett", akkordene: "akkorder på piano" })[x]))}.`, alt[u][1], alt.filter((_, i) => i !== u).map(x => x[1]), { hint: "Lytt etter én ting om gangen: bunnen, slagene, akkordene og melodien.", losning: `${stor1(alt[u][0])} ${/ene$/.test(alt[u][0]) ? "er" : "er"} borte. ${["Uten bass blir lyden tynn i bunnen.", "Uten trommer må de andre holde pulsen selv.", "Uten melodi har vi bare kompet, og det er fint å synge til.", "Uten akkorder er det bare bunn, rytme og melodi igjen."][u]}` }); }],
    // Hvilket opptak er samlet?
    [2, 1, 3, (r, n) => { const [k, bpm] = r.av(SPILLTR), a = r.av(["C | G | Am | F", "Am | F | C | G", "G | Em | C | D", "C | F | G | C"]), f = (d) => ({ ...band(a, { bpm }), tr: Object.fromEntries(Object.entries(TR(k)).map(([q, t]) => [q, d ? t.slice(-d) + t.slice(0, -d) : t])), trs: .75 }), d2 = r.trekk([1, 3], 2); return hvilken(r, "I hvilket opptak er trommene og resten av bandet samlet?", [[f(0), "Basstromma slår på det første slaget, samtidig med at bassen begynner"], [f(d2[0]), `Basstromma slår ${d2[0] === 1 ? "litt" : "nesten et helt slag"} etter at bassen har begynt`], [f(d2[1]), `Basstromma slår ${d2[1] === 1 ? "litt" : "nesten et helt slag"} etter at bassen har begynt`]], { hint: "Hør på det første slaget i hver takt. Treffer bassen og basstromma samtidig?", losning: "Når bassen og basstromma treffer på samme slag, låter bandet tett." }); }],
    // Slå din egen rytme
    [2.4, 1, 5, (r, n) => { const a = r.av(RYT7[n]), b = n > 1 ? r.av(RYT7[r.sjanse(.5) ? n : n - 1]) : "", t = b && b !== a ? a + " | " + b : a + " | " + a; return { type: "taktslag", sp: n < 3 ? "Slå rytmen sammen med pulsen." : "Slå din rytme mens pulsen går. Hold jevnt tempo hele veien.", svar: t, takt: "4/4", bpm: [76, 80, 84, 80, 80][n - 1], ta: n < 2, losning: "Tell 1-2-3-4 høyt, og si «og» mellom slagene. Øv sakte først.", hint: "Kjenn pulsen i foten før du begynner å slå." }; }],
    // Fyll ut trommene så de passer til bassen
    [2, 2, 5, (r, n) => { const B0 = { 2: ["x...x...x...x...", "x.......x......."], 3: ["x.......x.x.....", "x.....x.x......."], 4: ["x.....x...x.....", "x..x....x.x....."], 5: ["x..x..x...x.....", "x.x....x..x....."] }[n], bs = r.av(B0), sk = "....x.......x...", pos = [...bs].map((c, i) => c === "x" ? i : -1).filter(i => i >= 0), tell = i => `${Math.floor(i / 4) + 1}${["", "e", "+", "a"][i % 4]}`, ln = pos.map((p, i) => [p, (pos[i + 1] ?? 16) - p]), nn = ln.map(([p, d]) => `C3:${Math.min(d, 2) / 4}${d > 2 ? ` r:${(d - 2) / 4}` : ""}`).join(" "); return { type: "trommebrett", sp: `Basstromma skal treffe samtidig med bassen. Bassen spiller på ${og(pos.map(tell))}. Sett kryss for basstromma.${pos.some(p => p % 4) ? RUTENE : ""}`, svar: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: sk, basstromme: bs }, start: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: sk }, puls: 4, bpm: 92, hor: { spor: [{ n: nn, i: "elbass" }], tr: { treblokklav: "o...o...o...o..." }, bpm: 92, gj: 2 }, hornavn: "Hør bassen", hortekst: `Bassen spiller på ${og(pos.map(tell))}.`, losning: `Kryssene står på ${og(pos.map(tell))}. Da låser basstromma og bassen seg sammen.`, hint: "Hver firer av ruter er ett slag. Hør på bassen, og tell med: 1, 1e, 1+, 1a, 2." }; }],
    // Hvor kommer feilen?
    [2, 3, 5, (r, n) => { const a = ["C", "F", "G", "C"], riktig = ["C3:2 C3:2", "F2:2 F2:2", "G2:2 G2:2", "C3:2 C3:2"], mel = ["E4 G4 C5 G4", "A4 C5 A4 F4", "B4 G4 D5 B4", "C5:4"], k = r.hel(0, 3), hv = r.av(["bassen", "melodien"]), feilB = ["B2:2 B2:2", "E2:2 E2:2", "A2:2 A2:2", "B2:2 B2:2"], feilM = ["D4 F4 B4 F4", "G4 B4 G4 E4", "A4 F4 C5 A4", "B4:4"], b = riktig.map((x, i) => hv === "bassen" && i === k ? feilB[i] : x), m = mel.map((x, i) => hv === "melodien" && i === k ? feilM[i] : x), ak = "C4+E4+G4:4 C4+F4+A4:4 B3+D4+G4:4 C4+E4+G4:4"; return { type: "valg", sp: `Akkordene er C – F – G – C. ${stor1(hv)} spiller feil i én av taktene. Hvilken?`, hor: { spor: [{ n: m.join(" "), i: "klarinett", s: hv === "melodien" ? 1 : .5 }, { n: ak, i: "piano", s: .5 }, { n: b.join(" "), i: "elbass", s: hv === "bassen" ? 1 : .5 }], bpm: 88 }, sakte: true, hortekst: `${stor1(hv)} spiller: ${(hv === "bassen" ? b : m).map((x, i) => `takt ${i + 1}: ${[...new Set(tl(x).map(q => M.norsk(q.n[0])))].join(", ")}`).join("; ")}.`, svar: `Takt ${k + 1}`, feil: [1, 2, 3, 4].filter(q => q !== k + 1).map(q => `Takt ${q}`), losning: `I takt ${k + 1} er akkorden ${a[k]} (${toneT(a[k])}), men ${hv} spiller ${og([...new Set(tl((hv === "bassen" ? b : m)[k]).map(q => M.norsk(q.n[0])))])}.`, hint: "Hvilke toner er med i hver akkord? Se etter takten der ingen av tonene passer." }; }],
    [1.2, 5, 5, skriv(`
5 # Lag en øvingsplan for én uke til en låt du eller en gruppe skal kunne. Skriv hva dere gjør hver dag, og hvor lenge. # Planen har korte økter på flere dager|Et vanskelig sted får egen tid|Planen slutter med å spille hele låta # Mandag 15 min: høre på låta og finne delene. Tirsdag 15 min: refrenget sakte. Torsdag 15 min: overgangen mellom vers og refreng, tre ganger riktig på rad. Fredag 20 min: hele låta sakte. Søndag 20 min: hele låta i riktig tempo, med opptak.
5 # Gruppa di spilte sammen, men det ble rotete i refrenget. Skriv hva du vil si til de andre, slik at dere kommer videre. # Jeg sier hvor det blir rotete|Jeg foreslår noe vi kan prøve med en gang|Jeg snakker om musikken og ikke om hvem som er dårlig # Jeg synes verset låt tett og fint. I refrenget spiller vi alle mye på en gang, så sangen forsvinner. Kan vi prøve én gang med bare bass, trommer og sang? Så legger vi til gitaren etterpå og hører om det blir plass.`)]
  ],
  rask: `
Holder pulsen # trommene # sangen|fiolinen|lyset
Slår jevne slag # metronom # capo|partitur|mikser
Siste prøve før konsert # generalprøve # inntelling|ekstranummer|solo
Hører du ikke sangen # spill svakere # spill sterkere|spill fortere|slutt å lytte
Støtter melodien # komp # solo|refreng|publikum
Et vanskelig sted # øv sakte # øv fort|hopp over|øv sjelden
Før første tone # inntelling # applaus|refreng|bukk
Bass og … # basstromme # triangel|sang|fløyte
Hvem må lytte? # alle # ingen|bassisten|sangeren`
});

// En melodi flyttet noen trinn i C-durskalaen: diat("E4 F4 G4", -2) gir understemmen en ters under
const diat = (s, k) => s.split(" ").map(x => { const m = /^([A-G])[#b]?(\d)(.*)$/.exec(x); if (!m) return x; const t = "CDEFGAB".indexOf(m[1]) + 7 * +m[2] + k; return "CDEFGAB"[t % 7] + Math.floor(t / 7) + m[3]; }).join(" ");
const takt4 = (id, a, b) => D(F.SANGER[id].n).slice(a - 1, b).join(" | ");
const SMEL = ["E4 F4 G4 E4", "G4 F4 E4 D4", "E4 E4 F4 G4", "G4 A4 G4 E4", "C5 B4 A4 G4", "E4 G4 F4 E4", "A4 G4 F4 E4", "G4 G4 A4 B4", "F4 E4 D4 E4", "G4 E4 F4 D4", "B4 C5 A4 G4", "E4 D4 E4 G4"];
const SANGFRA = [
  ["saints", "Afroamerikanske menigheter i USA", "Den ble sunget i kirken og spilt av band i New Orleans."],
  ["nkosi_sikelel", "Sør-Afrika", "Enoch Sontonga skrev den i 1897, og nå er den en del av nasjonalsangen."],
  ["auld_lang_syne", "Skottland", "Robert Burns skrev teksten i 1788. Mange synger den på nyttårsaften."],
  ["linstead_market", "Jamaica", "Den handler om en som ikke får solgt frukten sin på torget."],
  ["jeg_lagde_meg", "Norden", "Den er en ballade fra middelalderen, sunget på en norsk folketone."],
  ["sakura", "Japan", "Den handler om kirsebærtrærne som blomstrer om våren."],
  ["varmlandsvisan", "Sverige", "Det er en svensk folkemelodi med tekst fra 1822."],
  ["til_gleden", "Tyskland og Østerrike", "Beethoven skrev melodien til sin niende symfoni fra 1824."]
];
lag({
  id: "mu7-sang", kap: "Les og spill sammen", navn: "Synge i flere stemmer", ikon: "🎙️",
  om: "Kanon, understemme og bordun: Finn ut hvordan mange stemmer blir til én klang, og møt sanger fra flere tider og steder.",
  forklar: () => [
    { t: "Synger alle de samme tonene samtidig, synger vi **unisont**. Synger vi ulike toner samtidig, synger vi **flerstemt**.\nHør den samme melodien først unisont, så med en **understemme** litt lavere.", f: F.lyder([{ spor: [{ n: "E4 E4 F4 G4 | G4 F4 E4 D4 | E4 F4 G4 E4 | D4 D4 E4:2", i: "kor" }], bpm: 92 }, { spor: [{ n: "E4 E4 F4 G4 | G4 F4 E4 D4 | E4 F4 G4 E4 | D4 D4 E4:2", i: "kor" }, { n: "C4 C4 D4 E4 | E4 D4 C4 B3 | C4 D4 E4 C4 | B3 B3 C4:2", i: "kor", s: .8 }], bpm: 92 }], { navn: ["Unisont", "Tostemt"] }) },
    { t: "I en **kanon** synger alle den samme melodien, men begynner til ulik tid. Tallene over notene viser hvor hver gruppe begynner.\n«Vinden blåser» er i moll og passer for to, tre eller fire grupper.", f: F.kanon("vinden_blaaser", 3) },
    { t: "Kanon er gammelt. «Sumer is icumen in» er fra England rundt 1260, og er en av de eldste sangene vi har noter til for flere stemmer. Den handler om at sommeren er kommet, og at gjøken synger.\nHer er de åtte første taktene. En ny gruppe begynner etter to takter.", f: F.sang("sumer_is_icumen", { takter: [1, 8] }) + F.lyd({ spor: [0, 6, 12, 18].map((v, i) => ({ n: (v ? `r:${v} | ` : "") + F.SANGER.sumer_is_icumen.n, i: ["kor", "floyte", "strykere", "blokkfloyte"][i], s: .75, p: [-.6, .6, -.2, .2][i] })), bpm: 88 }, { t: "Hør fire stemmer" }) },
    { t: "Den vanligste enkle understemmen går i **terser**: Den følger melodien to trinn lavere i skalaen. Er melodien E, blir understemmen C. Er melodien F, blir den D.\nSpill begge linjene sammen med en annen.", f: F.klaver({ fra: "C4", til: "C5", merk: { E4: "M", C4: "U" }, spill: true }) + F.hor("C4+E4 D4+F4 E4+G4 C4+E4 | F4+A4 E4+G4 D4+F4:2 | C4+E4 E4+G4 D4+F4 B3+D4 | C4+E4:4", { takt: "4/4", b: 380 }) },
    { t: "En annen enkel andrestemme er en **bordun**: én tone (eller to) som ligger stille under hele melodien. Du finner den i sekkepipemusikk, i middelaldersanger og på hardingfela, der noen strenger klinger med.\nHør hvordan bunnen gir en spesiell stemning.", f: F.hor({ spor: [{ n: "E4 A4 A4:.5 G4:.5 A4 | B4 C5 B4:.5 A4:.5 G4 | A4 E4 G4 F4 | E4:4", i: "floyte" }, { n: "A3+E4:4 | A3+E4:4 | A3+E4:4 | A3+E4:4", i: "cello", s: .5 }], bpm: 84, takt: "4/4" }, { takt: "4/4", b: 380 }) },
    { t: "Å holde sin egen stemme kan trenes: Lær understemmen **alene** først, til den sitter som en egen melodi. Syng den så svakt mens de andre synger melodien. Hold gjerne en hånd bak øret, så hører du deg selv bedre.\nLytt etter den felles klangen. Stikker én stemme ut, blir det ikke flerstemt lenger." },
    { t: "Et **repertoar** er de sangene, dansene og stykkene du kan. Et godt repertoar har musikk fra flere tider og steder. Her er tre: en frihetssang fra USA, en middelalderballade og en låt som er laget til denne siden.", f: F.lydbord([{ navn: "Oh, Freedom", s: F.sangstykke("oh_freedom", { takter: [1, 8] }) }, { navn: "Jeg lagde meg så silde", s: F.sangstykke("jeg_lagde_meg") }, { navn: "Nattbussen", s: F.sangstykke("nattbussen", { takter: [9, 16] }) }]) },
    { t: "**Prøv selv:** Syng med på understemmen her. Lær den alene først. Spill så av melodien og syng understemmen til. Finn gjerne en venn som tar melodien, og bytt etterpå.", f: F.hor({ n: "C4 D4 E4 C4 | F4 E4 D4:2 | C4 E4 D4 B3 | C4:4", i: "kor", bpm: 80 }, { takt: "4/4", b: 380, t: "Understemmen", navn: true }) + F.lyd({ n: "E4 F4 G4 E4 | A4 G4 F4:2 | E4 G4 F4 D4 | E4:4", i: "kor", bpm: 80 }, { t: "Melodien", sakte: true }) }
  ],
  Q: `
1 # Hva betyr det å synge unisont? # Alle synger de samme tonene samtidig # Alle synger ulike toner samtidig~Det er flerstemt sang.|Én synger, og resten hører på|Alle begynner til ulik tid~Det er kanon. # *Uni* betyr én. Unisont er én melodi for alle.
1 # Hva er en kanon? # Samme melodi, men gruppene begynner til ulik tid # To forskjellige sanger etter hverandre|En sang der alle synger så sterkt de kan|En sang uten tekst og uten rytme # Når alle gruppene er i gang, blir den ene melodien til flerstemt sang.
1 # Hva gjør en understemme? # Synger andre toner enn melodien, ofte lavere # Synger melodien litt for sent|Klapper pulsen for de som synger|Synger bare ett ord i hvert vers # Sammen med melodien lager understemmen en fyldigere klang.
1 # Hva betyr repertoar? # Sangene, dansene og stykkene man kan # Den høyeste tonen man kan synge|Rommet man øver i|Papiret notene står på # Et kor eller et band har et repertoar det kan framføre.
1 # Hva hjelper deg når du skal holde din egen stemme? # Å lære den godt alene først # Å synge sterkest av alle|Å holde seg for ørene|Å se ned i gulvet # Sitter stemmen som en egen melodi, er det lettere å holde på den når andre synger noe annet.
2 # Hva er en bordun? # En tone som ligger stille under melodien # En kort pause midt i melodien|En sterk avslutning med alle stemmene|En rask rytme øverst i musikken # Sekkepipa har rør som lager bordun hele tiden.
2 # En kanon har fire takter i hver linje, og gruppe 2 begynner etter to takter. Hva synger gruppe 1 når gruppe 2 begynner? # takt 3 # takt 1|takt 2|takt 4 # Gruppe 1 er ferdig med takt 1 og 2, og begynner på takt 3.
2 # Hvilket instrument er kjent for å spille bordun hele tiden? # sekkepipe # klarinett|trompet|xylofon # Et eller flere rør på sekkepipa klinger på samme tone under hele melodien.
2 # Hvor gammel er kanonen «Sumer is icumen in»? # Over 700 år # Omtrent 30 år|Omtrent 100 år|Omtrent 200 år # Den er skrevet ned i England rundt 1260, altså i middelalderen.
2 # Koret skal synge tostemt, og alle velger melodien. Hva skjer? # Det blir unisont # Det blir tostemt likevel|Det blir en kanon|Det blir en bordun # Noen må synge den andre stemmen for at det skal bli flerstemt.
2 # Hvorfor varmer vi opp stemmen før vi synger lenge? # Stemmebåndene arbeider bedre når de er myke # Stemmen blir dobbelt så sterk etterpå|Vi trenger å bli slitne før vi begynner|Da slipper vi å puste mens vi synger # Begynn med å nynne lavt og lage glidende lyder. Gjør det aldri vondt, tar du en pause.
3 # Melodien har tonen G. Understemmen ligger en ters under. Hvilken tone synger den? # E # F|D|H # Tell G, F, E: tre trinn når du teller med begge. E ligger en ters under G.
3 # Melodien har tonen C. Understemmen ligger en ters under. Hvilken tone synger den? # A # H|G|E # Tell C, H, A. A ligger en ters under C.
3 # Hvorfor kan en melodi passe som kanon? # Taktene klinger godt sammen når de synges samtidig # Alle taktene har nøyaktig de samme tonene og rytmene|Melodien har så mange pauser at stemmene aldri møtes|Teksten er så kort at alle rekker å synge den fort # Den som lager en kanon, må passe på at for eksempel takt 1 og takt 3 passer til samme akkord.
3 # Oversangen drukner fordi understemmen er for sterk. Hva bør koret gjøre? # Synge understemmen svakere og lytte til melodien # Synge melodien i et mye høyere tempo enn før|La understemmen begynne to takter for sent|Bytte ut teksten i understemmen med noe annet # Vanligvis skal melodien høres best. Resten er klang rundt den.
3 # Hva er «Oh, Freedom»? # En afroamerikansk sang om frihet, fra tiden etter slaveriet # En engelsk sang om sommeren, fra middelalderen|En norsk ballade om en drøm, fra Telemark|En skotsk sang som synges på nyttårsaften # Den ble også brukt av borgerrettsbevegelsen på 1950- og 1960-tallet.
3 # Hva kaller vi en sang der en forsanger synger en linje og resten svarer? # vekselsang # kanon|bordun|solo # Spørsmål og svar finnes i sang over hele verden. På engelsk heter det *call and response*.
3 # Hvordan kan du finne den første tonen din når koret begynner på en akkord? # Lytte etter min tone og nynne den svakt før vi begynner # Vente til de andre har sunget en linje og hoppe inn|Begynne på en tilfeldig tone og rette den etterpå|Synge den samme tonen som den som står nærmest # Dirigenten eller pianisten gir tonene én for én. Hold fast på din.
4 # En klasse har melodi, bordun og en trommerytme. Hva er den letteste måten å gjøre det rikere på uten nye toner? # Dele klassen og synge melodien i kanon, hvis den passer til det # La alle synge melodien dobbelt så fort som trommerytmen går|Bytte ut bordunen med enda en trommerytme på samme sted|La alle synge bordunen, og ta bort melodien i hele sangen # I en kanon bruker alle den samme melodien, men det klinger flerstemt.
4 # Hvorfor er sanger som «Nkosi Sikelel’ iAfrika» mer enn bare fine melodier? # De har samlet folk som kjempet for rettighetene sine # De er skrevet for å vise hvor høyt man kan synge|De har aldri vært brukt utenfor konserthus|De er laget for å selge billetter til store konserter # Sangen ble brukt i kampen mot apartheid, og er nå en del av nasjonalsangen i Sør-Afrika.
4 # Understemmen går i terser under melodien hele veien, men én tone skurrer mot akkorden. Hva gjør en som arrangerer for kor? # Bytter den ene tonen med en som er i akkorden # Lar det skurre, fordi terser alltid er riktig|Flytter hele melodien en ters lenger ned|Tar bort hele understemmen fra sangen # Terser er en god start, men øret og akkorden bestemmer til slutt.
4 # «Nattbussen» har samme melodi i begge versene, men en annen tekst. Hva kan dere gjøre for at vers 2 ikke skal bli kjedelig? # Legge til en understemme i vers 2 # Synge vers 2 uten tekst og uten melodi|Synge vers 2 nøyaktig likt som vers 1|Hoppe over refrenget etter vers 2 # Små endringer holder på oppmerksomheten: en ny stemme, færre instrumenter eller en annen styrke.
5 # En forfatter påstår at flerstemt sang bare finnes i europeiske kor. Hva er riktig? # Mange kulturer har sin egen flerstemte sang # Flerstemt sang ble oppfunnet av et popband på 1960-tallet|Flerstemt sang finnes bare der man har noter|Bare voksne kor i Europa kan synge flerstemt # I for eksempel Georgia og mange land sør for Sahara har folk sunget flerstemt i lange tider, ofte uten noter.
5 # Dere skal synge en sang fra en annen kultur på en konsert. Hva er mest respektfullt? # Lære hva teksten betyr, hvor den kommer fra, og øve på uttalen # Finne på egne ord som ligner, så publikum ler|Si at den kommer fra et land dere liker bedre|Synge den med rare stemmer så den høres fremmed ut # Når du vet hva du synger, kan du også fortelle publikum om det.
5 # Koret øver «Oh, Freedom». En foreslår å synge den som en lystig dansesang, fordi «den er jo i dur». Hva er det beste svaret? # Tenk på hva teksten handler om, før vi velger uttrykk # Alle sanger i dur må synges fort og lystig|Sanger om frihet må alltid synges svakt|Uttrykket spiller ingen rolle når tonene er riktige # Teksten handler om å heller dø enn å være slave. Den kan synges sterkt og håpefullt, men sangen fortjener alvor.`,
  P: `
1 # I en kanon synger alle den samme melodien # I en kanon har hver gruppe sin egen melodi
1 # Unisont betyr at alle synger det samme # Unisont betyr at alle synger ulike toner
2 # En bordun ligger på samme tone # En bordun er den raskeste stemmen i sangen
2 # Understemmen kan øves som en egen melodi # Understemmen skal bare gjette toner som passer
3 # I flerstemt sang må man lytte til de andre # I flerstemt sang er det best å ikke høre på de andre
3 # En ters er to trinn opp eller ned i skalaen # En ters er tre toner som klinger samtidig
4 # Flerstemt sang kan læres på øret # Flerstemt sang kan bare synges av noen som leser noter
4 # Samme sang kan synges både unisont og flerstemt # En sang som er laget unisont, kan aldri synges flerstemt
5 # Folk mange steder i verden synger flerstemt uten noter # Flerstemt sang finnes bare i land med store konserthus`,
  B: `
1 # unisont # alle synger de samme tonene samtidig
1 # kanon # samme melodi der gruppene begynner til ulik tid
1 # flerstemt # ulike toner som synges samtidig
2 # understemme # en stemme som ligger under melodien
2 # bordun # en tone som ligger stille under melodien
2 # repertoar # sangene og stykkene man kan
2 # oversang # en ekstra stemme over melodien
3 # vekselsang # en forsanger synger, og de andre svarer
3 # a cappella # sang uten instrumenter
3 # ballade fra middelalderen # en lang fortellende vise, ofte med omkved
4 # omkved # linjer som kommer igjen i hvert vers i en folkevise`,
  K: `
2 # Klassen skal synge en kanon for første gang. Sett arbeidet i en god rekkefølge. # Lære melodien sammen, unisont|Dele i to grupper|La gruppe 2 begynne senere|Prøve med tre eller fire grupper # Alle må kunne melodien godt før dere deler dere.
3 # Dere skal lære en tostemt sang. Sett arbeidet i en god rekkefølge. # Alle lærer melodien|Alle lærer understemmen|Halvparten synger hver sin stemme, svakt|Alle synger med teksten og full klang # Når alle kan begge stemmene, hører dere bedre hvordan de henger sammen.`,
  Y: `
1 # Synger alle det samme samtidig, er det [unisont|flerstemt|kanon]. Begynner gruppene til ulik tid med samme melodi, er det [kanon|bordun|unisont]. # Kanon er flerstemt laget av én melodi.
2 # En tone som ligger stille under melodien, kalles en [bordun|kanon|solo]. Vi hører den tydelig på en [sekkepipe|trompet|tromme]. # Hardingfela har også strenger som klinger med.
3 # Melodien har A. En understemme i terser synger da [F|G|E]. Går melodien ned til G, synger understemmen [E|F|D]. # Tell nedover og ta med tonen du begynner på: A, G, F.
4 # I et kor skal [melodien|understemmen|pusten] vanligvis høres best. De andre stemmene synger litt [svakere|raskere|høyere]. # Lytt etter en felles klang.`,
  S: [
    { n: [1, 3], sp: "Er det unisont, kanon eller bordun?", k: ["Unisont", "Kanon", "Bordun"], t: `0 # hele klassen synger samme melodi samtidig
0 # alle på tribunen roper den samme linja sammen
0 # to venner synger refrenget likt
1 # gruppe 2 begynner to takter etter gruppe 1
1 # samme melodi, men tre grupper starter etter tur
1 # vi synger «Fader Jakob» og begynner én etter én
2 # halve klassen holder tonen D hele tiden
2 # celloen ligger på én tone under sangen
2 # sekkepipa har en tone som aldri stopper`, hint: "Hvem synger hva, og når begynner de?" }
  ],
  V: { Q: 3, B: .9, P: .9, K: .6, Y: .9, S: .8 },
  X: [
    // Unisont, kanon eller terser?
    [2.6, 1, 4, (r, n) => { const id = r.av(["vinden_blaaser", "sola_staar_opp"]), a = r.sjanse(.5) && id === "sola_staar_opp" ? 5 : 1, m = takt4(id, a, a + 3), m0 = m.split(" | "), i = r.av(["kor", "floyte", "klarinett", "fiolin"]), i2 = r.av(["kor", "klarinett", "bratsj"]), b = F.SANGER[id].bpm, f = { uni: [{ spor: [{ n: m, i, p: -.4 }, { n: m, i: i2, p: .4 }], bpm: b }, "De to stemmene har de samme tonene hele veien, og de begynner samtidig"], kan: [{ spor: [{ n: m, i, p: -.4 }, { n: "r:8 | " + takt4(id, a, a + 3), i: i2, p: .4 }], bpm: b }, "Den andre stemmen begynner to takter etter den første og har den samme melodien"], ter: [{ spor: [{ n: m, i, p: -.4 }, { n: diat(m, -2), i: i2, p: .4, s: .8 }], bpm: b }, "De to stemmene begynner samtidig og har samme rytme, men den ene ligger to trinn lavere"], bor: [{ spor: [{ n: m, i, p: -.4 }, { n: id === "vinden_blaaser" ? "A3+E4:4 | A3+E4:4 | A3+E4:4 | A3+E4:4" : "C3+G3:4 | C3+G3:4 | C3+G3:4 | C3+G3:4", i: "cello", p: .4, s: .55 }], bpm: b }, "Den ene stemmen har melodien, og den andre holder de samme to tonene hele tiden"] }, k = r.av(n < 3 ? ["uni", "kan", "ter"] : ["uni", "kan", "ter", "bor"]), an = r.trekk(Object.keys(f).filter(x => x !== k), 2), sp = { uni: "I hvilket opptak spiller begge stemmene unisont?", kan: "Hvilket opptak er en kanon?", ter: "I hvilket opptak har melodien en understemme som følger med i terser?", bor: "I hvilket opptak ligger det en bordun under melodien?" }[k]; return hvilken(r, sp, [f[k], ...an.map(x => f[x])], { hint: "Hør hvordan stemme nummer to begynner, og om den følger melodien.", losning: { uni: "Der har begge stemmene de samme tonene samtidig.", kan: "Der kommer den andre stemmen inn to takter senere med den samme melodien.", ter: "Der går den andre stemmen likt med melodien, men to trinn lavere.", bor: "Der ligger den andre stemmen på de samme tonene mens melodien beveger seg." }[k] }); }],
    // Spill understemmen
    [2.6, 2, 5, (r, n) => { const opp = n > 3 && r.sjanse(.4), m = r.av(SMEL.filter(x => !opp || tl(x).every(q => M.midi(q.n[0]) <= 72))), u = diat(m, opp ? 2 : -2), un = u.split(" "); return { type: "klaviatur", sp: opp ? "Lag en oversang: Spill en stemme som ligger en ters over melodien hele veien." : "Lag en understemme: Spill en stemme som ligger en ters under melodien hele veien.", fig: NOTER(m, { b: 260, navn: n < 4 }), svar: un, fra: opp ? "C4" : "A3", til: opp ? "E5" : "C5", ...(n < 3 ? { start: undefined } : { navn: false }), losning: [{ t: `${m.split(" ").map((t, i) => `${N(t)} gir ${N(un[i])}`).join(", ")}.`, f: F.lyd({ spor: [{ n: m, i: "kor" }, { n: u, i: "kor", s: .8 }], bpm: 80 }, { t: "Hør begge stemmene", sakte: true }) }], hint: "En ters er to hvite tangenter unna: Start på melodien, hopp over én, og ta den neste." }; }],
    // Regne på kanon
    [1.5, 3, 5, (r, n) => { const t = r.av([4, 6, 8, 12, 16].filter(x => n > 3 || x < 12)), g = r.hel(2, 4), inn = r.av([1, 2, 4]), gg = n > 3 ? r.hel(1, 2) : 1, alt = t * gg + inn * (g - 1); return n < 5 && r.sjanse(.4) ? { type: "tall", sp: `En kanon har ${t} takter. En ny gruppe begynner etter ${inn === 1 ? "én takt" : inn + " takter"}. Hvor mange takter etter gruppe 1 begynner gruppe ${g}?`, svar: inn * (g - 1), enhet: "takter", losning: `Gruppe ${g} må vente ${g - 1} ${g === 2 ? "gang" : "ganger"} ${inn === 1 ? "én takt" : inn + " takter"}: ${g - 1} · ${inn} = ${inn * (g - 1)}.`, hint: "Tegn en strek for hver gruppe, og la hver strek begynne litt senere." } : { type: "tall", sp: `En kanon har ${t} takter. ${stor1(tallord(g))} grupper synger den ${gg === 1 ? "én gang" : "to ganger"} hver. En ny gruppe begynner etter ${inn === 1 ? "én takt" : inn + " takter"}. Hvor mange takter varer det fra den første begynner til den siste er ferdig?`, svar: alt, enhet: "takter", losning: `Siste gruppe begynner ${inn * (g - 1)} takter etter den første og synger i ${t * gg} takter. ${inn * (g - 1)} + ${t * gg} = ${alt}.`, hint: "Når begynner den siste gruppa? Hvor lenge synger den?" }; }],
    // Hvor kommer sangen fra?
    [1.6, 2, 4, (r, n) => { const l = r.trekk(SANGFRA, 4), [id, fra, om] = l[0], s = F.SANGER[id]; if (l.some(x => x[1] === "Norden") && l.some(x => x[1] === "Sverige")) return null; return { type: "valg", sp: `Hør på «${s.t}». Hvor kommer sangen fra?`, hor: F.sangstykke(id, { takter: [1, Math.min(8, D(s.n).length)] }), hortekst: `${pkt(s.t)} ${{ saints: "Tittelen er på engelsk, og melodien er mye brukt i tidlig jazz.", nkosi_sikelel: "Tittelen er på xhosa og betyr «Gud, velsign Afrika».", auld_lang_syne: "Tittelen er på skotsk og betyr omtrent «gamle dager».", linstead_market: "Tittelen er navnet på et torg på en øy i Karibia.", jeg_lagde_meg: "Språket er gammelt og ligner på norsk, dansk og svensk.", sakura: "Tittelen betyr kirsebærblomster.", varmlandsvisan: "Sangen begynner «Ack, Värmeland, du sköna».", til_gleden: "Melodien er av Ludwig van Beethoven." }[id]}`, svar: fra, feil: l.slice(1).map(x => x[1]), losning: `${stor1(fra)}. ${om}`, hint: "Bruk språket i tittelen, klangen og det du vet fra før." }; }],
    // Hvilken tone hører sammen med melodien?
    [1.3, 3, 4, (r, n) => { const t = r.av(["E4", "F4", "G4", "A4", "B4", "C5", "D5"]), u = diat(t, -2), nn = [diat(t, -1), diat(t, -3), diat(t, 1), diat(t, -4)].map(x => M.norsk(x)).filter((x, i, l) => x !== M.norsk(u) && l.indexOf(x) === i); return { type: "valg", sp: `Melodien synger ${N(t)}. Hvilken tone synger en understemme som ligger en ters under?`, fig: F.noter(t + ":4", { b: 150 }), svar: M.norsk(u), feil: nn.slice(0, 3), losning: [{ t: `Tell nedover og ta med begge: ${[0, -1, -2].map(k => M.norsk(diat(t, k))).join(", ")}. En ters under ${M.norsk(t)} er ${M.norsk(u)}.`, f: F.hor(u + "+" + t + ":4", { b: 150 }) }], hint: "Ters betyr tre: Tell tre trinn når du tar med tonen du begynner på." }; }],
    [1, 5, 5, skriv(`
5 # Klassen skal synge på en samling på skolen. Velg to sanger fra ulike tider eller steder. Skriv hvorfor du velger dem, og hvordan dere skal synge dem. # Sangene er fra ulike tider eller steder|Jeg har forklart hvorfor de passer|Jeg har skrevet om de skal synges unisont, i kanon eller med understemme # Jeg velger «Vinden blåser», fordi den er lett å lære og blir fin i kanon med tre grupper. Så velger jeg «Oh, Freedom», for den forteller om noe viktig. Den synger vi unisont først, og med en understemme på slutten så det vokser.
5 # Forklar for en som aldri har sunget flerstemt, hvordan man klarer å holde på sin egen stemme. # Jeg har skrevet at stemmen må øves alene først|Jeg har skrevet noe om å lytte|Jeg har minst ett praktisk tips # Lær stemmen din alene til du kan den som en egen sang. Syng den svakt når de andre synger melodien, og hør på dem uten å bli med dem. Hvis du mister den, kan du hoppe inn igjen på neste linje. Det hjelper å stå ved siden av en som synger det samme.`)]
  ],
  rask: `
Alle synger likt # unisont # kanon|bordun|tostemt
Starter til ulik tid # kanon # unisont|bordun|solo
En tone som ligger # bordun # kanon|refreng|triol
Sang uten instrumenter # a cappella # unisont|crescendo|bordun
Ters under G # E # F|D|H
Ters under A # F # G|E|D
Ters under F # D # E|C|H
Ters under E # C # D|H|A
Ters over C # E # D|F|G
Ters over G # H # A|C|D
Ters under C # A # H|G|F`
});

// Lyd fra hver tid: [periode, stykke, det man leser i stedet, hvorfor]. Alt er falt i det fri eller laget her
const SK = (id, v) => () => F.sangstykke(id, v), PER = { middelalder: "middelalderen", renessanse: "renessansen", barokk: "barokken", klassisisme: "klassisismen", romantikk: "romantikken", jazz: "jazz og blues", elektronisk: "elektronisk dansemusikk" };
const TIDLYD = [
  ["middelalder", () => ({ n: "D4:1.5 E4:.5 F4 D4:2 r | D4 F4 G4 A4:2 G4 F4 | G4 F4 E4 F4 D4:3", i: "kor", bpm: 84 }), "Mannsstemmer synger én melodi sammen. Ingen instrumenter er med, og pulsen er fri.", "Enstemmig sang uten instrumenter og uten fast puls hører hjemme i klostrene i middelalderen."],
  ["middelalder", () => ({ spor: [{ n: "D5:.5 C5:.5 A4 G4:.5 A4:.5 C5 | A4 G4:.5 F4:.5 G4 D4 | D5:.5 C5:.5 A4 G4:.5 F4:.5 G4 | D4:4", i: "blokkfloyte" }, { n: "D3+A3:4 | D3+A3:4 | D3+A3:4 | D3+A3:4", i: "sekkepipe", s: .35 }], tr: { tammidt: "X..xX.x.X..xX.x." }, trs: .6, bpm: 104 }), "Fløyte og tromme til dans over en bordun, slik spillemenn på torget kunne spille.", "Bordun, fløyte og håndtromme var vanlig hos middelalderens spillemenn."],
  ["renessanse", SK("greensleeves", { i: "gitar", takter: [1, 8] }), "En engelsk visemelodi fra 1500-tallet, spilt på et strengeinstrument med samme klang som en lutt.", "Lutten var et av de mest populære instrumentene i renessansen."],
  ["barokk", SK("menuett_g", { i: "cembalo", takter: [1, 8] }), "En dans på cembalo fra 1725. Strengene knipses, og alle tonene er omtrent like sterke.", "Cembaloen var hovedinstrumentet for tangenter i barokken."],
  ["barokk", SK("vaaren", { takter: [1, 8] }), "Vivaldi sin «Våren» fra 1725: strykere og cembalo med jevn, drivende rytme.", "Jevn, motorisk rytme og skifte mellom sterkt og svakt er typisk for barokken."],
  ["klassisisme", SK("nachtmusik", { takter: [1, 8] }), "Mozart sin «Eine kleine Nachtmusik» fra 1787: en klar melodi i korte, like lange biter.", "Tydelig melodi, balanse og orden er typisk for klassisismen."],
  ["klassisisme", SK("rondo_alla_turca", { takter: [1, 8] }), "Et klaverstykke av Mozart fra 1783. Bitene er like lange og svarer på hverandre.", "Klare, like lange deler er typisk for klassisismen."],
  ["romantikk", SK("svanesjoen", { takter: [1, 8] }), "Tsjajkovskij sin ballettmusikk fra 1876: en lengselsfull melodi i moll.", "Sterke følelser, eventyr og natur er typisk for romantikken."],
  ["romantikk", SK("dovregubbens_hall", { takter: [1, 8] }), "Grieg sin musikk til «Peer Gynt» fra 1875. Trollene lister seg fram, og det blir sterkere og raskere.", "Musikk som forteller, og som bygger på folketro og natur, er typisk for romantikken."],
  ["jazz", SK("blues_c", { takter: [1, 8] }), "Afroamerikansk musikk fra 1900-tallet: tre akkorder, blåtoner og swingende rytme.", "Bluesens tre akkorder og blåtoner er grunnlaget for mye av musikken etter 1900."],
  ["jazz", SK("the_entertainer", { takter: [1, 8] }), "Scott Joplin fra 1902: jevn venstrehånd og en melodi i høyre hånd som kommer mellom slagene.", "Ragtime er en av forløperne til jazzen."],
  ["elektronisk", SK("groove_house", { gj: 2 }), "En trommemaskin med basstromme på alle fire slag, i 122 slag i minuttet.", "Fire på gulvet fra en trommemaskin er typisk for house fra 1980-tallet og senere."]
];
// Hendelser med årstall: brukes til rekkefølge og regning
const HEND = [[1000, "Notelinjene tas i bruk"], [1260, "Kanonen «Sumer is icumen in» blir skrevet ned"], [1568, "Maddalena Casulana får trykt en hel bok med egen musikk"], [1600, "De første operaene blir satt opp i Italia"], [1725, "Vivaldi sin «De fire årstidene» blir trykt"], [1787, "Mozart skriver «Eine kleine Nachtmusik»"], [1824, "Beethoven sin niende symfoni blir spilt første gang"], [1876, "Grieg sin musikk til «Peer Gynt» blir spilt første gang"], [1912, "En av de første bluesene blir trykt som noter"], [1933, "Florence Price får symfonien sin spilt i Chicago"], [1952, "John Cage lager stykket der utøveren er stille"], [1973, "DJ Kool Herc holder festen der hiphopen begynner"], [1985, "a-ha når toppen av den amerikanske hitlisten"], [2001, "Röyksopp gir ut sitt første album"]];
const aarh = a => `${Math.floor(a / 100) * 100}-tallet`, vedAar = a => a === 1000 || a === 1260 || a === 1600 ? "ca. " + a : String(a);
lag({
  id: "mu7-tidslinje", kap: "Fra fortid til nåtid", navn: "Tidslinja: fra klostersang til trommemaskin", ikon: "⏳",
  om: "Reis gjennom tusen år på noen få minutter. Hør hva som er typisk for hver tid, og møt musikere som historiebøkene ofte har glemt.",
  forklar: () => [
    { t: "Folk har laget musikk i minst **40 000 år**. Så gamle er de eldste fløytene vi har funnet. Men hvordan musikken lød, vet vi bare fra den tiden da noen begynte å skrive den ned.\nÅrstallene er omtrentlige. Ingen våknet en dag og sa at nå begynner barokken: navnene er satt på etterpå.", f: F.musikktid({ fra: "steinalder", til: "romantikk", per: 4 }) },
    { t: "**Middelalderen** (ca. 800–1400): I klostrene sang de enstemmig, uten fast puls. **Notelinjene** kom rundt år 1000, og litt etter litt ble musikken flerstemt.\n**Hildegard av Bingen** (1098–1179) ledet et kloster og skrev 77 hymner som vi fortsatt har. Ute på torget spilte spillemenn til dans, men nesten ingen skrev ned det de spilte.", f: F.bilde("gregoriansk", { maks: 330 }) + F.lyder([TIDLYD[0][1](), TIDLYD[1][1]()], { navn: ["I klosteret", "På torget"] }) },
    { t: "**Renessansen** (ca. 1430–1600): Sang i mange likeverdige stemmer og musikk for lutt. Noter kunne nå **trykkes**, så musikken spredte seg.\n**Maddalena Casulana** fikk trykt en hel samling med egen musikk i 1568, som den første kvinnen vi kjenner til.", f: F.bilde("renessansemusikk", { maks: 330 }) + F.lyd(TIDLYD[2][1](), { t: "Hør en melodi fra 1500-tallet" }) },
    { t: "**Barokken** (ca. 1600–1750): Jevn og drivende rytme, mye pynt i melodien, og sprang mellom sterkt og svakt. **Cembaloen** er med nesten overalt, og **operaen** blir født.\nKjente navn er Vivaldi, Bach og Händel. **Élisabeth Jacquet de La Guerre** spilte for kongen av Frankrike som barn, og fikk en opera satt opp i Paris i 1694.", f: F.bilde("barokkmusikk", { maks: 330 }) + F.lyder([TIDLYD[3][1](), TIDLYD[4][1]()], { navn: ["Menuett", "Våren"] }) },
    { t: "**Klassisismen** (ca. 1770–1820): Klarhet, balanse og én tydelig melodi. Symfonien og strykekvartetten får formen sin, og **klaveret** tar over for cembaloen.\nHaydn, Mozart og Beethoven er de mest kjente. Mozarts søster **Maria Anna** var også barnestjerne, men som voksen kvinne fikk hun ikke fortsette med konserter.", f: F.bilde("klassisisme", { maks: 330 }) + F.lyd(TIDLYD[5][1](), { t: "Hør Mozart, 1787" }) },
    { t: "**Romantikken** (ca. 1820–1900): Følelser, natur og eventyr. Orkestrene blir store, og komponister henter ideer fra folkemusikken, slik Grieg gjorde.\n**Clara Schumann** var stjernepianist og komponist. **Fanny Hensel** skrev over 460 verk, og noen av dem kom ut i brorens navn. **Agathe Backer Grøndahl** var en av Norges fremste pianister og komponister.", f: F.bilde("romantikk", { maks: 330 }) + F.lyder([TIDLYD[7][1](), TIDLYD[8][1]()], { navn: ["Svanesjøen", "Dovregubbens hall"] }) },
    { t: "**Etter 1900** går alt fortere. Lydopptak, radio og internett sprer musikken over hele verden på kort tid. Etterkommere av slavebundne afrikanere i USA skaper blues og jazz, og derfra går det linjer til rock, funk, hiphop og house.\nSamtidig prøver komponister ut nye ideer: I «4′33″» av John Cage (1952) spiller utøveren ingenting. Lydene i rommet er musikken.", f: F.musikktid({ fra: "jazz", til: "naa", per: 5 }) },
    { t: "**Slik hører du hvilken tid det er:** Hvilke instrumenter er med? Er pulsen fri, jevn eller svingende? Er det én melodi eller mange stemmer? Er det sterke følelser eller klar orden?\n**Prøv selv:** Velg en av periodene, finn et stykke fra den tiden på nettet eller i en strømmetjeneste, og hør på det to ganger. Skriv ned tre ting som passer med det du har lært, og én ting som overrasker deg.", f: F.lydbord([{ navn: "1500-tallet", s: TIDLYD[2][1]() }, { navn: "1725", s: TIDLYD[4][1]() }, { navn: "1787", s: TIDLYD[5][1]() }, { navn: "1875", s: TIDLYD[8][1]() }, { navn: "1902", s: TIDLYD[10][1]() }, { navn: "1980-tallet", s: TIDLYD[11][1]() }]) }
  ],
  Q: `
1 # Hva er de eldste instrumentene vi har funnet? # fløyter av bein # trommemaskiner|pianoer av tre|trompeter av gull # De eldste beinfløytene er rundt 40 000 år gamle.
1 # Hvilken periode kom først? # middelalderen # barokken|romantikken|klassisismen # Rekkefølgen er middelalder, renessanse, barokk, klassisisme og romantikk.
1 # Hvilket tangentinstrument hører sammen med barokken? # cembalo # synthesizer|elpiano|keyboard # I en cembalo blir strengene knipset, ikke slått på som i et piano.
1 # Hvor sang munker og nonner i middelalderen? # i klostrene # på jazzklubber|i operahus|på festivaler # I klosteret sang de flere ganger om dagen, også om natten.
1 # Hvilken musikk ble laget av afroamerikanere rundt år 1900 og er grunnlag for mye av dagens musikk? # blues og jazz # barokk og opera|marsj og vals|klostersang og menuett # Derfra går det linjer til rock, soul, funk, hiphop og house.
1 # Hvem skrev musikken til «Peer Gynt»? # Edvard Grieg # Antonio Vivaldi|John Cage|Wolfgang Amadeus Mozart # Den ble spilt første gang i 1876, og «I Dovregubbens hall» er derfra.
2 # Hva var nytt i musikken rundt år 1000? # notelinjene # grammofonen|orkesteret|gitaren # Med linjer kunne man se nøyaktig hvor høy tonen var. Før det måtte sangerne huske melodiene.
2 # Når var barokken, omtrent? # ca. 1600–1750 # ca. 800–1400|ca. 1820–1900|ca. 1430–1600 # Vivaldi, Bach og Händel levde i barokken.
2 # Når var romantikken, omtrent? # ca. 1820–1900 # ca. 1600–1750|ca. 1430–1600|ca. 1770–1820 # Det var på 1800-tallet. Grieg, Tsjajkovskij og Clara Schumann levde da.
2 # Hvilken musikk er typisk for klostrene i middelalderen? # enstemmig sang uten fast puls # store symfonier med hundre musikere|dansemusikk med trommemaskin|sanger med gitar og mikrofon # Vi kaller den gregoriansk sang.
2 # Hvem skrev «De fire årstidene»? # Antonio Vivaldi # Edvard Grieg|Clara Schumann|Scott Joplin # De ble trykt i 1725, i barokken.
2 # Hvem var Hildegard av Bingen? # En abbedisse som skrev hymner på 1100-tallet # En operasanger fra 1800-tallet|En jazzpianist fra 1920-tallet|En dirigent i et moderne orkester # Hun er en av de første komponistene vi vet navnet på og har mange verk av.
2 # Hva er typisk for klassisismen? # Klar melodi og god balanse # Vrengt gitar og høyt volum|Fri puls og bare én stemme|Trommemaskin og synthesizer # Haydn, Mozart og Beethoven er de mest kjente komponistene.
2 # Hva heter forestillingen med sang, teater og orkester som ble til i Italia rundt år 1600? # opera # hiphop|ragtime|korps # I en opera synger rollene det de skal si.
3 # Hvorfor vet vi lite om dansemusikken til vanlige folk i middelalderen? # Nesten ingen skrev den ned # Det var forbudt å danse den gangen|Folk hadde ikke instrumenter ennå|Alle notene er på et ukjent språk # De som kunne skrive noter, arbeidet for det meste i kirken. Spillemennene lærte på øret.
3 # Hvorfor fikk barokkmusikken ofte brå skifter mellom sterkt og svakt? # En cembalo kan ikke bli gradvis sterkere # Musikerne hadde ikke lært å lytte til hverandre|Publikum satt alltid svært langt unna scenen|Notene hadde ikke plass til mer enn to tegn # Strengene på en cembalo blir knipset omtrent like hardt hver gang. Derfor byttet man heller mellom få og mange instrumenter.
3 # Hvorfor kom noen av stykkene til Fanny Hensel ut i brorens navn? # Det var ikke ventet at kvinner i hennes familie skulle gi ut musikk # Hun kunne ikke skrive noter og måtte ha hjelp av broren|Broren hadde kjøpt stykkene av henne for mange penger|Hun ville ikke at noen skulle høre musikken hun skrev # Hun skrev over 460 verk, men familien og samtiden mente at yrket ikke passet for henne.
3 # Hva gjorde at musikk kunne spre seg mye raskere på 1500-tallet? # Noter kunne trykkes # Radioen ble oppfunnet|Alle fikk eget piano|Toget ble oppfunnet # Før det måtte noter skrives av for hånd.
3 # Hvilken forskjell hører vi tydelig mellom barokk og romantikk? # Romantikken har ofte lange, gradvise stigninger # Barokken har alltid et mye større orkester|Romantikken har aldri noen tydelig melodi|Barokken bruker elektriske instrumenter # Romantikkens store orkester kan vokse fra nesten ingenting til veldig sterkt.
3 # Hva har «I Dovregubbens hall» til felles med mye annen romantisk musikk? # Den forteller en historie # Den er skrevet for cembalo|Den er sunget av munker|Den har fri puls # Musikken viser trollene som lister seg fram og til slutt jager Peer.
3 # Hvilke to ting gjorde at jazz og blues spredte seg over hele verden på kort tid? # lydopptak og radio # brevduer og bøker|trykkeri og dampskip|klostre og kirker # Folk i andre land kunne høre musikken, ikke bare lese noter.
4 # Hvorfor står det «ca.» foran årstallene til periodene? # Musikken endret seg litt etter litt # Ingen vet når komponistene levde|Kalenderen var feil på den tiden|Alle landene hadde sin egen tidsregning # Periodene er merkelapper som er satt på senere. Gamle og nye stiler levde side om side.
4 # Lærebøker har ofte bare hatt med menn i musikkhistorien. Hva er en viktig grunn til at vi kjenner færre kvinner? # Kvinner fikk sjeldnere utdanning, stillinger og utgivelser # Kvinner var ikke interessert i musikk før vår egen tid|Kvinner skrev bare musikk som ikke kunne spilles|Kvinner brukte ikke noter når de lagde musikken sin # Mange skrev likevel mye musikk. Nå blir den funnet fram, spilt og spilt inn.
4 # Et stykke har cembalo, jevne sekstendeler og raske skifter mellom hele orkesteret og en liten gruppe. Hvilken periode er det trolig fra? # barokken # romantikken|middelalderen|klassisismen # Cembalo, motorisk rytme og skifte mellom stor og liten gruppe peker mot barokken.
4 # Et stykke har stort orkester, harpe, lange stigninger og en melodi som ligner en folketone. Hvilken periode er det trolig fra? # romantikken # renessansen|barokken|middelalderen # Mange komponister på 1800-tallet brukte folkemusikk fra hjemlandet sitt.
4 # Hva er tanken bak John Cage sitt stykke «4′33″»? # Lydene i rommet er musikken # Musikerne har glemt notene sine|Publikum skal synge en kjent sang|Pianoet skal spille så fort det går # Utøveren spiller ingenting i fire minutter og 33 sekunder. Da begynner vi å høre alt det andre.
4 # Minimalisme er musikk der små mønstre gjentas og endres litt etter litt. Hvilken dagens musikk minner om det? # elektronisk musikk med loops # sanger fra middelalderens klostre|barokkens operaer på italiensk|valser fra 1800-tallet # Steve Reich og andre arbeidet med gjentatte mønstre fra 1960-årene. Senere har mange som lager elektronisk musikk, latt seg inspirere.
5 # Noen sier: «Musikken ble bedre og bedre fram til i dag.» Hva er det beste svaret? # Den ble annerledes, fordi folk brukte den til andre ting og hadde andre verktøy # Det stemmer, for eldre musikk har færre toner enn musikk fra vår egen tid|Det er omvendt, for all god musikk ble skrevet før det fantes lydopptak|Det kan bare avgjøres ved å telle hvor mange som lytter til hver periode # Klostersangen skulle høres i en kirke, og house skal få folk til å danse. De løser ulike oppgaver.
5 # Du finner et gammelt noteark uten navn. Det har en basslinje med tall under, og melodien har mye pynt. Hva er et godt gjett? # Barokk, for bass med tall ble brukt til å lage akkorder # Romantikk, for tallene viser hvor sterkt man skal spille|Middelalder, for tallene viser hvilken side man er på|Klassisisme, for tallene viser hvor mange som spiller # Tallene forteller hvilke akkorder cembalisten skal spille over bassen. Det kalles generalbass.
5 # Hvorfor er det viktig å ta med musikere som Florence Price når vi forteller musikkhistorie? # Bildet av fortiden blir riktigere # Da slipper vi å lære om Mozart|Alle må ha skrevet like mange verk|Nyere musikk er alltid viktigst # I 1933 spilte et stort amerikansk orkester symfonien hennes. Hun var den første afroamerikanske kvinnen som opplevde det. Siden ble musikken hennes lenge glemt.
5 # Hvilken sammenheng er det mellom teknikk og musikk opp gjennom tiden? # Nye oppfinnelser gir musikerne nye muligheter # Musikken har alltid vært den samme uansett teknikk|Nye oppfinnelser gjør at gamle instrumenter forsvinner|Teknikk påvirket musikken først etter år 2000 # Notelinjer, trykkeri, klaver, lydopptak og datamaskin har alle endret hvordan musikk lages og deles.`,
  P: `
1 # Folk har laget musikk siden steinalderen # Folk begynte å lage musikk da pianoet ble oppfunnet
1 # Barokken kom før romantikken # Romantikken kom før barokken
2 # Bach og Vivaldi levde i barokken # Bach og Vivaldi levde i middelalderen
2 # Notelinjer er rundt tusen år gamle # Notelinjer ble laget sammen med datamaskinen
3 # Kvinner har skrevet musikk i alle periodene # Kvinner begynte å skrive musikk på 1900-tallet
3 # Vi vet mest om musikken som ble skrevet ned # Vi vet nøyaktig hvordan all musikk i middelalderen hørtes ut
4 # Periodene glir over i hverandre # Hver periode begynte på en bestemt dato
4 # Blues og jazz ble skapt av afroamerikanere # Blues og jazz ble skapt i europeiske slott
5 # Eldre musikk er ikke dårligere enn ny musikk # Musikken har blitt bedre for hvert hundreår`,
  B: `
1 # middelalderen # tiden med klostersang, spillemenn og de første notelinjene
1 # barokken # tiden til Vivaldi og Bach, med cembalo og drivende rytme
1 # romantikken # tiden med store følelser, natur og store orkestre
2 # klassisismen # tiden til Mozart og Haydn, med klarhet og balanse
2 # renessansen # tiden med lutt, stemmebøker og trykte noter
2 # gregoriansk sang # enstemmig sang i kirken, uten instrumenter
3 # opera # et skuespill der rollene synger, med orkester
3 # symfoni # et stort verk for orkester, ofte i fire deler
3 # ragtime # klavermusikk med jevn venstrehånd og forskjøvet høyrehånd
4 # generalbass # en basslinje med tall som viser akkordene
4 # minimalisme # musikk der små mønstre gjentas og endres litt etter litt`,
  K: `
1 # Sett periodene i rekkefølge, den eldste først. # middelalderen|barokken|romantikken # Middelalderen er eldst, og romantikken var på 1800-tallet.
2 # Sett periodene i rekkefølge, den eldste først. # middelalderen|renessansen|barokken|klassisismen|romantikken # Middelalder, renessanse, barokk, klassisisme, romantikk.
2 # Sett instrumentene i den rekkefølgen de kom i bruk. # beinfløyte|lutt|klaver|synthesizer # Beinfløyta er fra steinalderen, lutten var vanlig i renessansen, klaveret tok over rundt 1800, og synthesizeren kom på 1900-tallet.
3 # Sett måtene å spre musikk på i rekkefølge, den eldste først. # synge for hverandre|skrive noter for hånd|trykke noter|sende musikk på radio|strømme på nett # Hver ny måte gjorde at flere kunne høre musikken, og raskere.
4 # Sett stilene i den rekkefølgen de oppsto. # blues|rock ’n’ roll|hiphop|house # Blues tidlig på 1900-tallet, rock ’n’ roll på 1950-tallet, hiphop på 1970-tallet og house på 1980-tallet.`,
  Y: `
1 # Den eldste perioden vi har mange noter fra, er [middelalderen|romantikken|klassisismen]. Der sang munker og nonner i [klostre|studioer|operahus]. # Notelinjene kom rundt år 1000.
2 # Vivaldi levde i [barokken|romantikken|middelalderen], og Mozart levde i [klassisismen|renessansen|barokken]. # Vivaldi døde i 1741, og Mozart ble født i 1756.
3 # Da noter kunne [trykkes|strømmes|spilles], spredte musikken seg raskere. På 1900-tallet kom [lydopptak|klostre|lutten], og da trengte man ikke noter for å høre musikk fra andre land. # Teknikken endrer hvem som får høre hva.
4 # I romantikken vokste [orkesteret|cembaloen|lutten], og mange komponister brukte [folkemusikk|trommemaskiner|sampling] fra hjemlandet. # Grieg er et godt eksempel.`,
  S: [
    { n: [2, 5], sp: "Hører det til før 1750 eller etter 1750?", k: ["Før 1750", "Etter 1750"], t: `0 # gregoriansk sang
0 # Vivaldi sin «Våren»
0 # de første operaene
0 # lutt i renessansen
0 # Hildegard av Bingen
1 # Mozart # Mozart ble født i 1756.
1 # Grieg sin «Peer Gynt»
1 # ragtime
1 # Clara Schumann
1 # hiphop
1 # synthesizer`, hint: "Barokken sluttet omtrent i 1750." }
  ],
  I: [
    { b: "barokkmusikk", n: [1, 4], hvor: "Se på musikken i barokken. Hvor er", d: `
1 # cembalo # cembaloen # tangentinstrumentet der strengene blir knipset
1 # stryk # fiolinene # spiller ofte melodien i barokken
2 # cello # celloen # spiller basslinja
3 # parykk # parykken # var på moten hos de rike på denne tiden` },
    { b: "middelalderspill", n: [2, 4], hvor: "Se på spillemennene i middelalderen. Hvor er", d: `
2 # fidel # fidelen # et strykeinstrument som er i slekt med fela
3 # dreielire # dreieliren # har et hjul som stryker over strengene når man sveiver
2 # tromme # enhåndsfløyta og tromma # spilles av én person samtidig
2 # penger # hatten # her legger folk penger til musikerne` }
  ],
  V: { Q: 3, P: .7, B: .9, K: .8, Y: .7, S: .7, I: .8 },
  X: [
    [2.6, 1, 5, (r, n) => { const l = TIDLYD.filter(x => n > 2 || !["klassisisme", "renessanse"].includes(x[0])), x = r.av(l), andre = r.trekk(Object.keys(PER).filter(k => k !== x[0]), 3); return hor1(n < 3 ? "Hvilken tid eller stil kommer musikken fra?" : "Lytt etter instrumenter, puls og form. Hvor hører musikken hjemme?", x[1](), x[2], stor1(PER[x[0]]), andre.map(k => stor1(PER[k])), { hint: "Hvilke instrumenter hører du, og hvordan er rytmen?", losning: x[3] }); }],
    [1.6, 3, 5, (r, n) => { const x = r.av(TIDLYD.filter(q => q[0] !== "jazz")), a = r.trekk(TIDLYD.filter(q => q[0] !== x[0]), 2), v = abc(r, [x, ...a]); return { type: "valg", sp: `Hvilket opptak er fra ${PER[x[0]] === "elektronisk dansemusikk" ? "vår egen tid, med trommemaskin" : PER[x[0]]}?`, hor: v.l.map(q => q[1]()), hornavn: v.l.map((_, i) => `Lyd ${i + 1}`), hortekst: v.l.map((q, i) => `**Lyd ${i + 1}:** ${q[2]}`).join("\n"), svar: v.svar, feil: v.feil, losning: `**${v.svar}**: ${x[3]}`, hint: "Tenk på hvilke instrumenter de hadde, og hva musikken ble brukt til." }; }],
    [1.6, 2, 5, (r, n) => { const l = r.trekk(HEND, n < 4 ? 4 : 5).sort((a, b) => a[0] - b[0]); if (l.some((x, i) => i && x[0] - l[i - 1][0] < (n < 4 ? 60 : 25))) return null; return { type: "rekke", sp: "Sett hendelsene i rekkefølge, den eldste først.", svar: l.map(x => x[1]), losning: l.map(x => `**${vedAar(x[0])}:** ${pkt(x[1])}`).join("\n"), hint: "Finn den eldste og den nyeste først." }; }],
    [1, 2, 4, (r, n) => { const [a, t] = r.av(HEND.filter(x => x[0] % 100)), sv = aarh(a), f = [a - 100, a + 100, a - 200, a - 300].filter(x => x < 2100 && x > 900).map(aarh); return { type: "valg", sp: `${pkt(t)} Det skjer i ${vedAar(a)}. Hvilket århundre er det?`, svar: sv, feil: f.slice(0, 3), losning: `Året ${a} ligger mellom ${Math.floor(a / 100) * 100} og ${Math.floor(a / 100) * 100 + 99}. Det er ${sv}.`, hint: "Se på de to første sifrene i årstallet." }; }],
    [1.3, 1, 3, (r, n) => { const l = [["gregoriansk", "middelalderen", "Menn i kutter synger sammen fra en stor bok under en hvelving"], ["renessansemusikk", "renessansen", "Folk med store krager synger og spiller på lutt og gambe"], ["barokkmusikk", "barokken", "Musikere med parykk spiller fiolin, cello og cembalo i en pyntet sal"], ["rocknroll", "1950-tallet", "Ungdommer danser foran en jukeboks mens et band spiller elgitar og kontrabass"], ["disco", "1970-tallet", "Dansere under en glitrende kule og en DJ"], ["popstudio", "2020-tallet", "En artist synger i mikrofon mens en annen sitter ved en datamaskin"], ["romantikk", "romantikken", "Gjester i en stue hører på sang og flygel, og på veggen henger et maleri av naturen"]], x = r.av(l), a = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hvilken tid viser tegningen?", fig: F.bilde(x[0], { alt: x[2] }), svar: stor1(x[1]), feil: a.map(y => stor1(y[1])), losning: `Dette er ${x[1]}: ${pkt(x[2])}`, hint: "Se på klærne, rommet og instrumentene." }; }],
    [1, 5, 5, skriv(`
5 # Velg to perioder fra tidslinja. Skriv hva som er likt og hva som er ulikt i musikken. # Jeg har valgt to perioder og skrevet omtrent når de var|Jeg har minst én likhet|Jeg har minst to forskjeller # Jeg sammenligner barokken (ca. 1600–1750) og romantikken (ca. 1820–1900). Begge har orkester og opera. I barokken er rytmen jevn, og cembaloen er med nesten hele tiden. I romantikken er orkesteret mye større, og musikken vokser sakte fra svakt til sterkt. Den forteller ofte om natur og følelser.
5 # Skriv en kort tekst til en utstilling om en kvinne i musikkhistorien, for eksempel Hildegard av Bingen, Clara Schumann eller Florence Price. # Jeg har skrevet når hun levde, eller hvilken periode det var|Jeg har skrevet hva hun gjorde|Jeg har skrevet hvorfor folk bør kjenne til henne # Clara Schumann levde på 1800-tallet, i romantikken. Hun var en av de mest kjente pianistene i Europa og spilte uten noter på konsertene. Hun skrev også en klaverkonsert. Hun bør huskes fordi hun viste at kvinner kunne være både komponister og stjerner, selv om mange mente noe annet.`)]
  ],
  rask: `
Vivaldi # barokken # romantikken|middelalderen|klassisismen
Mozart # klassisismen # barokken|renessansen|romantikken
Grieg # romantikken # barokken|middelalderen|renessansen
Hildegard av Bingen # middelalderen # romantikken|barokken|klassisismen
Bach # barokken # klassisismen|romantikken|renessansen
Clara Schumann # romantikken # middelalderen|barokken|renessansen
Gregoriansk sang # middelalderen # barokken|klassisismen|romantikken
Ca. 1600–1750 # barokken # romantikken|renessansen|middelalderen
Ca. 1820–1900 # romantikken # barokken|klassisismen|renessansen
Ca. 1770–1820 # klassisismen # barokken|romantikken|middelalderen
Tsjajkovskij # romantikken # barokken|renessansen|klassisismen`
});

// Det som kan være gjort med temaet: [grad, hva, stykke, det man leser]
const GREP7 = [
  [1, "Tempoet er mye høyere", x => ENKEL(x, { bpm: 176 }), x => "Tonene og instrumentene er de samme, men nå går det 176 slag i minuttet i stedet for 96"],
  [1, "Melodien spilles av et annet instrument", x => ENKEL(x, { i: "trompet" }), x => "Tonene og tempoet er de samme, men melodien kommer fra en trompet i stedet for et piano"],
  [2, "Melodien er flyttet fra dur til moll", x => ENKEL(x, { moll: 1 }), x => "Tempoet og instrumentene er de samme, men " + x.hev],
  [1, "Det er lagt til trommer og elbass", x => ENKEL(x, { tr: "rock", stil: "rock", bi: "elbass" }), x => "Melodien, akkordene og tempoet er de samme, men nå er skarptromme, basstromme, hi-hat og elbass med"],
  [2, "Akkordene ligger på etterslagene, som i reggae", x => ENKEL(x, { stil: "reggae", k: "orgel" }), x => "Melodien og tempoet er de samme, men akkordene spilles på orgel og kommer kort mellom slagene, på «og»"],
  [3, "Tempoet er mye lavere", x => ENKEL(x, { bpm: 56 }), x => "Tonene og instrumentene er de samme, men nå går det 56 slag i minuttet i stedet for 96"]
];
const PBASS = ["D3", "A2", "B2", "F#2", "G2", "D2", "G2", "A2"];
lag({
  id: "mu7-arv", kap: "Fra fortid til nåtid", navn: "Fortiden i dagens musikk", ikon: "♻️",
  om: "En over 300 år gammel kanon under en poplåt, sju sekunder tromming i tusenvis av låter, og en kulokk i Melodi Grand Prix. Finn sporene.",
  forklar: () => [
    { t: "Musikk blir sjelden til av ingenting. Folk har alltid lånt, forandret og bygd videre.\nHør den samme melodien fra 1824 tre ganger. Hva er byttet ut, og hva er igjen?", f: F.lyder([ENKEL(TEMA7[0]), ENKEL(TEMA7[0], { tr: "rock", stil: "rock", i: "vrenggitar", k: "elgitar", bi: "elbass", bpm: 124 }), ENKEL(TEMA7[0], { tr: "house", stil: "pop", i: "synthbass", k: "sagtann", bi: "synthbass", bpm: 122 })], { navn: ["Rolig", "Rock", "Dansegulv"] }) },
    { t: "**Akkordrekker** går i arv. Johann Pachelbel (1653–1706) skrev Kanon i D en gang mot slutten av 1600-tallet eller like etter. De samme åtte bassnotene gjentas hele veien, omtrent som en loop.\nDu kan kjenne igjen nesten samme rekke i poplåtene «Memories» og «Graduation». En vanlig akkordrekke er fri for alle å bruke.", f: F.lyd(F.sangstykke("pachelbel_kanon"), { t: "Hør Pachelbel" }) + F.hor({ n: PBASS.join(":2 ") + ":2", i: "cello", bpm: 84 }, { nokkel: "f", takt: "4/4", toneart: 2, b: 380, t: "Bare bassen" }) },
    { t: "**Bluesen** lever videre på samme måte. Rekka på tolv takter er grunnlaget for «Hound Dog» i rocken, «I Got You» i soul og funk, og flere låter av AC/DC.\nHør den samme rekka først som blues, så som rock.", f: F.lyder([F.sangstykke("blues_c"), band(BLUES12.join(" | "), { stil: "rock", i: "vrenggitar", tr: "rock", bpm: 140 })], { navn: ["Blues", "Rock"] }) },
    { t: "**Sampling** er å klippe ut en bit av et *opptak* og bruke den i en ny låt. Det er selve lyden som gjenbrukes.\nHør et lite opptak, og så en ny låt som bruker klippet om og om igjen.", f: F.lyder([{ n: "E5 D5:.5 C5:.5 A4:2", i: "stalpanne", bpm: 88 }, { spor: [{ n: "E5 D5:.5 C5:.5 A4:2 | E5 D5:.5 C5:.5 A4:2 | E5 D5:.5 C5:.5 A4:2 | E5 D5:.5 C5:.5 A4:2", i: "stalpanne", s: .8 }, { n: "A2:1.5 A2:.5 r E2 | F2:1.5 F2:.5 r C3 | A2:1.5 A2:.5 r E2 | F2:1.5 F2:.5 G2:2", i: "synthbass", s: .8 }], tr: TR("hiphop"), bpm: 88 }], { navn: ["Klippet", "Ny låt med klippet"] }) },
    { t: "Det mest kjente klippet heter **Amen break**: omtrent sju sekunder tromming fra en låt av The Winstons fra 1969. Trommeslageren het **Gregory Coleman**. Klippet er brukt i tusenvis av låter, men bandet fikk ikke betalt for bruken.\nI dag må man ha lov fra både dem som laget låta, og dem som eier opptaket. At «noen få sekunder er lov», er en myte." },
    { t: "Tre ord som ofte blandes:\n**Cover:** Noen spiller inn en annens låt på nytt.\n**Remiks:** Det samme opptaket får ny miks, nye lyder eller ny rytme.\n**Sampling:** En liten bit av et opptak blir en del av en helt ny låt.", f: F.lydbord([{ navn: "Original", s: band("C | G | Am | F", { mel: "E4 G4 C5:2 | D5 B4 G4:2 | C5 B4 A4 E4 | F4 A4 C5:2", mi: "floyte", stil: "rolig", bpm: 92 }) }, { navn: "Cover", s: band("C | G | Am | F", { mel: "E4 G4 C5:2 | D5 B4 G4:2 | C5 B4 A4 E4 | F4 A4 C5:2", mi: "elgitar", stil: "rock", i: "elgitar", tr: "rock", bpm: 104 }) }, { navn: "Remiks", s: { ...band("C | G | Am | F", { mel: "E4 G4 C5:2 | D5 B4 G4:2 | C5 B4 A4 E4 | F4 A4 C5:2", mi: "floyte", stil: "rolig", bpm: 120, bi: "synthbass" }), tr: TR("house"), trs: .7 } }]) },
    { t: "Folkemusikk lever også videre. Bandet **Gåte** vant Melodi Grand Prix i 2024 med «Ulveham», som bygger på en gammel **kulokk**. Og en russisk folkemelodi fra 1860-tallet er kjent over hele verden fra et dataspill.", f: F.lyd(F.sangstykke("korobeiniki", { takter: [1, 8] }), { t: "Hør «Korobeiniki»" }) + F.bilde("lur_fjell", { maks: 330 }) },
    { t: "**Prøv selv:** Velg en låt du liker, og gå på jakt etter forfedrene. Søk på tittelen sammen med ordene *sample*, *cover* eller *inspirert av*. Hør på den eldste låta du finner. Hva er tatt med videre, og hva er nytt? Tegn et lite slektstre." }
  ],
  Q: `
1 # Hva er en cover? # En ny innspilling av en annens låt # Et bilde på forsiden av notene|Et klipp fra et gammelt opptak|En låt som ingen har hørt # Noen andre synger og spiller låta på sin egen måte.
1 # Hva er sampling? # Å bruke en bit av et opptak i en ny låt # Å synge en låt sammen med et kor|Å spille en låt fortere enn før|Å skrive ned noter på øret # Selve lyden fra det gamle opptaket er med i den nye låta.
1 # Hva er en remiks? # En ny utgave laget av det samme opptaket # En helt ny låt uten noe fra en annen|En låt som blir spilt baklengs|En konsert med flere band # Stemmen er ofte den samme, men rytmen og lydene rundt er nye.
1 # Kan musikk som er over 300 år gammel, høres i en ny poplåt? # Ja, for eksempel akkorder fra barokken # Nei, gammel musikk er bare for museer|Nei, gamle toner passer ikke til trommer|Ja, men bare hvis den synges på latin # Akkordene i Pachelbels kanon, som er over 300 år gammel, er brukt i flere poplåter.
1 # Et band spiller en gammel folkesang med elgitar og trommer. Hva er nytt? # Klangen og rytmen # Melodien og tittelen|Teksten og melodien|Ingenting er nytt # Melodien er gammel, men instrumentene gir den nye klær.
2 # Hva er Amen break? # Et kort trommeklipp fra 1969 som er brukt i tusenvis av låter # En pause der publikum roper «amen»|En kjent basslinje fra en reggaelåt|En trommemaskin fra 1980-tallet # Det varer i omtrent sju sekunder, og trommeslageren het Gregory Coleman.
2 # Hvor lenge varer Amen break, omtrent? # sju sekunder # ett minutt|tre minutter|en time # Et lite klipp kan få stor betydning.
2 # Hva er «Ulveham», som vant Melodi Grand Prix i 2024, bygd på? # en gammel kulokk # en italiensk opera|en marsj for korps|en amerikansk blues # Bandet Gåte blander norsk folkemusikk og rock.
2 # Hva er spesielt med bassen i Pachelbels kanon? # De samme åtte tonene gjentas hele tiden # Den har bare én tone fra start til slutt|Den kommer først inn i siste takt|Den spiller mye fortere enn fiolinene # Det ligner på hvordan en loop virker i dag.
2 # Hvilken rekke er brukt både i blues, rock ’n’ roll og funk? # tolvtakters blues # en skala med åtte toner|en kanon for fire stemmer|en vals i tre deler # «Hound Dog» og «I Got You» bygger begge på den.
2 # Du hører et gammelt kor inne i en ny hiphoplåt, og koret synger de samme fire sekundene om igjen. Hva er det trolig? # sampling # en cover|en kanon|en konsert # Et klipp av et opptak som gjentas, er en typisk sample.
3 # En produsent vil bruke fire sekunder fra et kjent opptak i sin egen låt og legge den ut. Hva må hen gjøre? # Få lov av både låtskriveren og den som eier opptaket # Ingenting, for noen få sekunder er alltid lov|Bare skrive navnet på artisten under låta|Bare gjøre klippet litt lysere enn før # Det finnes ingen regel om at korte klipp er fritt fram.
3 # Hva er forskjellen på en cover og en sample? # Coveren er spilt inn på nytt, samplen er et klipp av opptaket # Coveren er alltid kortere enn låta, samplen er alltid lengre|Coveren har ingen tekst, og samplen har alltid en ny tekst|Coveren lages på datamaskin, og samplen lages med noter # I en cover er det nye folk som spiller. I en sample hører vi det gamle opptaket.
3 # Hvem hadde den viktigste rollen i Amen break, uten å få betalt for det? # Trommeslageren Gregory Coleman # Komponisten Johann Pachelbel|DJ-en Kool Herc|Bandet Gåte # Han spilte det klippet som jungle og drum and bass er bygd på.
3 # Hvorfor er det lov å spille inn «Til gleden» på nytt i en rockeversjon og legge den ut? # Beethoven har vært død i mer enn 70 år # Melodien er skrevet uten tekst fra begynnelsen|Rock er en annen sjanger enn klassisk|Melodien er kortere enn tre minutter # Rettighetene varer vanligvis i 70 år etter at opphaveren døde. Beethoven døde i 1827.
3 # «Rapper's Delight» fra 1979 har en bassgang vi kjenner fra diskolåta «Good Times». Bassen ble ikke klippet ut, men spilt på nytt. Hva kan vi si om det? # Låta låner musikken, men ikke selve opptaket # Låta er en sample av hele diskolåta|Låta er en remiks laget av bandet Chic|Låta har ingenting til felles med diskolåta # Siden den ble spilt på nytt, er det ikke sampling, men musikken er lånt likevel.
3 # Hvilket spor fra afrikansk og afroamerikansk musikk finner vi ofte i gospel, soul og pop? # rop og svar # generalbass|gregoriansk sang|menuett # En synger en linje, og resten svarer. Det kommer fra arbeidssanger og sang i kirken.
4 # Hvordan vet vi at en låt *bygger på* en annen, og ikke bare ligner tilfeldig? # Noen har fortalt det, eller vi hører det samme opptaket # Begge låtene er i dur og har trommer|Begge låtene varer omtrent like lenge|Begge artistene har spilt i samme by # Mange låter ligner hverandre fordi de bruker vanlige akkorder. Vi bør finne kilder før vi sier at noen har lånt.
4 # Hvorfor kan sampling være en måte å vise respekt på? # Man løfter fram musikk man setter pris på, og gir den nytt liv # Man slipper å fortelle hvor klippet kommer fra|Man gjør den gamle låta umulig å høre på igjen|Man viser at den gamle artisten ikke klarte det selv # Det forutsetter at man spør, betaler og sier hvem som laget originalen.
4 # Tolvtakters blues er brukt i svært mange låter. Hvorfor kan ikke noen kreve betaling for selve rekka? # En vanlig akkordrekke er felles verktøy, ikke et eget verk # Den er så vanskelig at ingen klarer å skrive den ned|Den ble laget av en maskin og ikke av mennesker|Den brukes bare i land uten regler for musikk # Melodi og tekst kan være vernet, men de vanlige byggeklossene er for alle.
4 # Hva skjer med en folkemelodi når nye musikere spiller den på nye måter? # Den lever videre og forandrer seg # Den blir borte for alltid|Den blir mindre verdt|Den må få et nytt navn hver gang # Folkemusikk har alltid forandret seg fra den ene som spiller til den neste.
4 # En låt fra 1979 og en låt fra 1980 har nesten samme bassgang. Hva kaller vi det når en musiker får en idé fra noe hen har hørt? # inspirasjon # remiks|eksport|kvantisering # «Another One Bites the Dust» er trolig inspirert av «Good Times». Grensen mellom inspirasjon og kopi kan være vanskelig.
5 # En klassekamerat sier: «Dagens artister klarer ikke å finne på noe selv, de bare låner.» Hva er det beste svaret? # Folk har alltid lånt, og det nye ligger i hvordan det brukes # Det stemmer, for før i tiden laget alle alt helt fra bunnen av|Det stemmer ikke, for ingen artister låner noe som helst i dag|Det er sant, og derfor burde all gammel musikk være forbudt # Barokkens komponister lånte melodier, og jazzmusikere bygger på standardlåter. Nye valg gir ny musikk.
5 # Et plateselskap vil bruke et gammelt opptak av en joik i en danselåt. Hva bør de gjøre først? # Snakke med dem joiken hører til # Klippe opptaket så kort at ingen kjenner det igjen|Gjøre opptaket raskere, så det blir et nytt verk|Skrive «ukjent artist» og gi ut låta # En personjoik hører til den som blir joiket. Det handler om respekt, ikke bare om reglene for opphavsrett.
5 # Du skal lage en ny utgave av en gammel melodi. Hva gjør at folk likevel kjenner den igjen? # At du beholder melodiens form og rytme # At du beholder tempoet og fjerner melodien|At du bruker samme instrument som i originalen|At du spiller den nøyaktig like sterkt hele veien # Avstandene mellom tonene og rytmen er «fingeravtrykket» til melodien.`,
  P: `
1 # Musikere har alltid lånt ideer fra hverandre # Det var først på 2000-tallet at musikere begynte å låne ideer
1 # En cover er spilt inn på nytt # En cover er alltid et klipp fra det gamle opptaket
2 # Pachelbels kanon har en bass som gjentas # Pachelbels kanon er laget med trommemaskin
2 # Amen break er et trommeklipp # Amen break er en sang fra en kirke i middelalderen
3 # Man trenger lov også for å sample korte klipp # Klipp under sju sekunder er alltid lov å bruke
3 # Rock har røtter i blues # Rock har ingen forbindelse til blues
4 # Vanlige akkordrekker er frie å bruke # Den som brukte en akkordrekke først, må få betalt av alle andre
4 # Folkemusikk kan forandre seg og likevel være folkemusikk # Folkemusikk må spilles nøyaktig slik den var for 200 år siden
5 # Å si hvem som laget originalen, er god skikk # Det spiller ingen rolle hvem som laget originalen`,
  B: `
1 # cover # ny innspilling av en låt som noen andre har laget
1 # sampling # å bruke et klipp av et opptak i en ny låt
1 # remiks # ny utgave av samme opptak med nye lyder eller ny rytme
2 # original # den første utgaven av en låt
2 # loop # et lite stykke musikk som gjentas i ring
3 # break # et sted i låta der nesten alt annet enn trommene stopper
3 # opphaver # den som har laget musikken eller teksten
3 # inspirasjon # å få en idé fra noe man har hørt eller sett
4 # vernetid # tiden da man må ha lov for å bruke et verk
4 # falt i det fri # musikk alle kan bruke, fordi vernetiden er over`,
  K: `
2 # Sett låtene og stilene i rekkefølge, den eldste først. # Pachelbels kanon|«Til gleden»|Tolvtakters blues|Amen break # Rundt 1700, 1824, tidlig på 1900-tallet og 1969.
3 # Du skal lage en låt med en sample på riktig måte. Sett arbeidet i rekkefølge. # Finn klippet du vil bruke|Finn ut hvem som eier låta og opptaket|Spør om lov|Gi ut låta og skriv hvem som laget originalen # Spør før du gir ut noe. Hjemme kan du øve så mye du vil.
4 # Sett historien om bassen i «Good Times» i rekkefølge. # Chic gir ut «Good Times»|Sugarhill Gang lager «Rapper's Delight» med samme bassgang|Queen gir ut «Another One Bites the Dust» # De to første kom i 1979, og den siste i 1980.`,
  Y: `
1 # Når noen spiller inn en annens låt på nytt, er det en [cover|sample|kanon]. Når de bruker et klipp av opptaket, er det [sampling|en cover|en konsert]. # Lytt etter om det er det samme opptaket.
2 # Amen break er sju sekunder med [trommer|fiolin|sang] fra [1969|1690|2019]. # Trommeslageren het Gregory Coleman.
3 # Den som vil sample, må ha lov fra den som har laget [låta|gitaren|radioen], og fra den som eier [opptaket|notearket|studioet]. # To tillatelser.
4 # Beethoven døde i 1827. Derfor er musikken hans [fri|vernet|ulovlig] å bruke, men et nytt opptak av den kan være [vernet|fritt|ulovlig]. # Musikerne som spilte inn opptaket, har også rettigheter.`,
  S: [
    { n: [1, 5], sp: "Er det cover, sampling eller remiks?", k: ["Cover", "Sampling", "Remiks"], t: `0 # et korps spiller en kjent poplåt på sin måte
0 # en sanger spiller inn en gammel vise med bare gitar
0 # et band gjør en rapplåt om til en rolig ballade og spiller inn alt på nytt
0 # skolebandet tar opp sin egen utgave av en rockelåt
1 # to sekunder fra et gammelt opptak gjentas under en ny rapptekst
1 # et trommeklipp fra 1969 brukes i en helt ny låt
1 # en produsent klipper ut ett rop fra en gammel plate og bygger en ny låt rundt det
2 # stemmen fra originalen er beholdt, men beaten er byttet ut
2 # en DJ gjør hele låta lengre og legger til ny bass
2 # samme opptak av sangen får en raskere rytme til dansegulvet`, hint: "Er det spilt inn på nytt, er det en liten bit i noe nytt, eller er det hele låta i ny drakt?" }
  ],
  V: { Q: 3, P: .8, B: .9, K: .6, Y: .8, S: 1 },
  X: [
    [3.4, 1, 5, (r, n) => { const x = r.av(TEMA7), l = GREP7.filter(q => q[0] <= Math.max(1, n)), g = r.av(l), a = r.trekk(GREP7.filter(q => q !== g && !(q[1].startsWith("Tempoet") && g[1].startsWith("Tempoet") && n < 3)), 3); return { type: "valg", sp: `Hør først originalen, som er ${x.t}. Hva er forandret i den nye utgaven?`, hor: [ENKEL(x), g[2](x)], hornavn: ["Original", "Ny utgave"], hortekst: `**Original:** Melodien i dur på piano, 96 slag i minuttet, med rolig piano og kontrabass under.\n**Ny utgave:** ${pkt(g[3](x))}`, svar: g[1], feil: a.map(q => q[1]), losning: pkt(g[1]) + " Melodien kan vi fortsatt kjenne igjen.", hint: "Sammenlign én ting om gangen: tempo, toner, instrumenter og rytme." }; }],
    [2.2, 3, 5, (r, n) => { const k = [["stalpanne", "E5 D5:.5 C5:.5 A4:2"], ["strykere", "A4:1.5 C5:.5 E5 D5"], ["kor", "C5:2 B4 A4"], ["trekkspill", "E5:.5 D5:.5 C5 A4 C5"], ["messing", "A4:.5 r:.5 C5:.5 D5:.5 E5:2"]], [i, m] = r.av(k), an = r.av(k.filter(x => x[0] !== i)), i2 = r.av(["elgitar", "firkant", "vibrafon"].filter(x => x !== i)), bass = "A2:1.5 A2:.5 r E2 | F2:1.5 F2:.5 r C3 | A2:1.5 A2:.5 r E2 | F2:1.5 F2:.5 G2:2", tr = TR("hiphop"), l4 = x => [x, x, x, x].join(" | "), mk = (n0, i0) => ({ spor: [{ n: l4(n0), i: i0 }, { n: bass, i: "synthbass", s: .7 }], tr, trs: .7, bpm: 88 }), navn = F.INSTRUMENTER && F.INSTRUMENTER[i] ? F.INSTRUMENTER[i].navn : { stalpanne: "stålpanne", strykere: "strykere", kor: "kor", trekkspill: "trekkspill", messing: "messingblåsere" }[i], NV = { stalpanne: "stålpanne", strykere: "strykere", kor: "kor", trekkspill: "trekkspill", messing: "messingblåsere", elgitar: "elgitar", firkant: "synth", vibrafon: "vibrafon" }, v = abc(r, [[mk(m, i), `Klippet fra original-opptaket (${NV[i]}) gjentas over ny bass og nye trommer`], [mk(m, i2), `De samme tonene er spilt på nytt på ${NV[i2]}, over ny bass og nye trommer`], [mk(an[1], an[0]), `En annen melodi på ${NV[an[0]]}, over ny bass og nye trommer`]]), nyspilt = n > 3 && r.sjanse(.4); const mål = nyspilt ? v.l.findIndex(x => x[1].startsWith("De samme")) : v.l.findIndex(x => x[1].startsWith("Klippet")); return { type: "valg", sp: nyspilt ? "Hør først det gamle opptaket. I hvilken ny låt er melodien spilt på nytt, og altså ikke samplet?" : "Hør først det gamle opptaket. Hvilken ny låt har samplet det?", hor: [{ n: m, i, bpm: 88 }, ...v.l.map(x => x[0])], hornavn: ["Opptaket", "Lyd 1", "Lyd 2", "Lyd 3"], hortekst: `**Opptaket:** ${tn(m)} på ${NV[i]}.\n` + v.l.map((x, j) => `**Lyd ${j + 1}:** ${pkt(x[1])}`).join("\n"), svar: `Lyd ${mål + 1}`, feil: [1, 2, 3].filter(j => j !== mål + 1).map(j => `Lyd ${j}`), losning: nyspilt ? `I **Lyd ${mål + 1}** er tonene de samme, men de er spilt på ${NV[i2]}. Da er opptaket ikke brukt.` : `**Lyd ${mål + 1}** bruker selve opptaket. Vi hører den samme klangen som i originalen.`, hint: "I en sample hører vi nøyaktig den samme lyden, ikke bare de samme tonene." }; }],
    [1.6, 2, 4, (r, n) => { const a = r.av([0, 4]), s = PBASS.slice(a, a + 4); return { type: "klaviatur", sp: `Spill ${a ? "de fire siste" : "de fire første"} bassnotene i Pachelbels kanon.`, fig: F.noter(s.map(t => t + ":2").join(" "), { nokkel: "f", takt: "4/4", toneart: 2, b: 300, navn: n < 4 }), svar: s, fra: "D2", til: "D3", i: "cello", oktav: false, navn: n < 4 ? undefined : false, losning: [{ t: `Tonene er ${og(s.map(t => M.norsk(t)))}.`, f: F.hor({ n: s.map(t => t + ":2").join(" "), i: "cello", bpm: 80 }, { nokkel: "f", toneart: 2, b: 300, navn: true }) }], hint: "Det er F-nøkkel og to kryss: F er Fiss, og C er Ciss." }; }],
    [1.4, 3, 5, (r, n) => { const fri = r.sjanse(.5), d = fri ? r.hel(1827, 1948) : r.hel(1976, 2022), d2 = r.hel(1830, 1948), sv = d2 + 71; return r.sjanse(.5) ? { type: "tall", sp: `En komponist døde i ${d2}. Musikken er vernet i 70 år etter dødsåret. Hva er det første året da alle kan bruke den fritt?`, svar: sv, losning: `Vernetiden varer ut året ${d2} + 70 = ${d2 + 70}. Fra 1. januar ${sv} er musikken fri.`, hint: "Tell 70 hele år etter dødsåret. Året etter er musikken fri." } : { type: "valg", sp: `En komponist døde i ${d}. Er melodiene frie å bruke i dag?`, svar: fri ? "Ja, vernetiden er over" : "Nei, vernetiden varer ennå", feil: [fri ? "Nei, vernetiden varer ennå" : "Ja, vernetiden er over"], losning: `Melodiene er vernet ut ${d + 70}. ${fri ? "Det er over, så de er frie." : "Det er ikke over ennå, så man må ha lov."}`, hint: "Legg 70 til dødsåret." }; }],
    [1, 5, 5, skriv(`
5 # Du skal lage en ny utgave av en gammel melodi, for eksempel «Til gleden» eller «Fader Jakob». Skriv hva du beholder, hva du endrer, og hvorfor. # Jeg har skrevet hva jeg beholder|Jeg har minst to endringer|Jeg har forklart hvilken stemning jeg vil ha # Jeg tar «Fader Jakob» og beholder melodien, for den kjenner alle. Jeg gjør den om til moll og setter ned tempoet, så den blir trist og litt skummel. Bassen spiller bare én tone, og helt til slutt kommer det en trommemaskin som gjør at det føles som en film.
5 # Er det greit å sample gammel musikk? Skriv hva du mener, og bruk minst to grunner. # Jeg har skrevet hva jeg mener|Jeg har to grunner|Jeg har med noe om den som laget originalen # Jeg mener det er greit hvis man spør først. Da får den som laget originalen betalt, og folk blir kjent med musikk de ellers aldri hadde hørt. Trommeslageren i Amen break fikk ikke noe, selv om klippet er brukt i tusenvis av låter. Det synes jeg er urettferdig.`)]
  ],
  rask: `
Klipp av et opptak # sampling # cover|remiks|kanon
Spilt inn på nytt # cover # sampling|remiks|loop
Samme opptak, ny beat # remiks # cover|kanon|original
Amen break # trommer # fiolin|sang|bass
Pachelbels kanon # barokken # jazzen|romantikken|2000-tallet
«Hound Dog» # blues-rekke # kanon|opera|vals
«Ulveham» bygger på # kulokk # opera|ragtime|marsj
Vernetid etter dødsår # 70 år # 7 år|20 år|100 år
Gjentas i ring # loop # opera|solo|stev`
});

}
