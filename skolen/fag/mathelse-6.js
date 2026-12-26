/* Stjernereisen: mat og helse, 6. trinn, første del (trygg mat, varme, bakst, saus, porsjoner, pris og matsvinn). */
{
/* ---------- Hjelpere (de samme øverst i alle de tre filene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur. «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "heving", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering ("kurv # ting # hvorfor # figur"), X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste
   Figur: navn i FIG, eller mat:gulrot,laks · rett:taco · red:visp · merke:okologisk · bilde:heving */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
const FIG = {};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
const TEGN1 = { mat: (id, b) => F.mat(id, { b }), rett: (id, b) => F.rett(id, { b }), red: (id, b) => F.redskap(id, { b }), merke: (id, b) => F.merke(id, { b }) };
const tegn1 = (f, b) => { const [s, id] = f.split(":"); return TEGN1[s](id, b); };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const [s, id] = f.split(":"); if (s === "bilde") return F.bilde(id); if (!TEGN1[s] || !id) throw new Error("mangler figur " + f); const l = id.split(",").map(x => x.trim()), b = l.length > 1 ? 104 : s === "rett" ? 190 : 130; return l.length > 1 ? rad(l.map(x => [TEGN1[s](x, b)]), b) : TEGN1[s](l[0], b); };
// Et svar eller en brikke med tegning og tekst: bit("mat:gulrot", "gulrot")
const bit = (f, t, b = 84) => ({ f: tegn1(f, b), t });
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?", klokke: "Tell hele timer først, og så minuttene." };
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
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor # figur", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h, f]) => [t, +k, h, f])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[3] ? bit(t[3], t[0], 66) : t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => `\n**${stor1(t[0])}${/[.?!»]$/.test(t[0]) ? "" : ":"}** ${t[2]}`).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0] && !(B.ikke || []).includes(x[1])));
  if (slag === "navn") return { type: "trykk", sp: /^Trykk/.test(B.hv) ? `${B.hv} **${d.navn}**.` : `${B.hv || "Hvor er"} **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva passer der spørsmålstegnet står?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 2.4, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "mathelse", trinn: 6, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Mengder slik de skrives på kjøkkenet: 1.5 -> «1 ½», klokkeslett og beløp, og brt: tallet som svar (helt tall eller brøk). Klokkeslett: 1040 -> «17.20»
const mg = x => x > 20 && x % 1 ? tall(x) : F.mengde(x), kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, kr = x => (Math.round(x * 100) / 100).toFixed(Number.isInteger(Math.round(x * 100) / 100) ? 0 : 2).replace(".", ",") + " kr";
const brt = x => { const h = Math.floor(x + 1e-9), r = x - h; if (r < 1e-9) return h; const [t, n] = [[1, 4], [1, 3], [1, 2], [2, 3], [3, 4]].find(([t, n]) => Math.abs(t / n - r) < 1e-6); return h ? [h, t, n] : [t, n]; };
const HVEM = ["Amina", "Jonas", "Thea", "Yusuf", "Linh", "Mateo", "Ines", "Aksel", "Zara", "Kofi", "Hanna", "Samir", "Tuva", "Noor", "Emil", "Iben", "Elias", "Lea", "Adam", "Priya"];
/* ---------- slutt på hjelperne ---------- */

/* ============================== TRYGG MAT: TEMPERATUR OG TID ============================== */
const TIL75 = [["kylling", "kyllingfileten", "steker"], ["kjottdeig", "kjøttkaka", "steker"], ["kylling", "kyllinglåret", "steker"], ["kjottdeig", "karbonaden", "steker"], ["rester", "gryteretten fra i går", "varmer"], ["rester", "restene av lasagnen", "varmer"]];
/* Les av steketermometeret */
const termoQ = (r, n) => {
  const [ting, navn, verb] = r.av(TIL75), g = r.av([58, 61, 63, 66, 68, 70, 72, 73, 75, 76, 78, 80, 82]), ok = g >= 75, fig = F.steketermometer({ grader: g, ting, alt: `Et steketermometer i maten viser ${g} grader` });
  if (n > 1 && !ok && r.sjanse(.5)) return { type: "tall", sp: `Termometeret står midt i ${navn}. Hvor mange grader mangler før maten er trygg?`, fig, svar: 75 - g, enhet: "grader", losning: `Vi skal opp i 75 °C. 75 − ${g} = **${75 - g}** grader.`, hint: "Hvilken temperatur skal kylling, farse og oppvarmede rester ha i midten?" };
  const v = ["Maten er trygg og kan serveres", `Maten må ${verb === "steker" ? "stekes" : "varmes"} mer og måles på nytt`, "Maten må kastes med en gang"];
  return { type: "valg", sp: `Termometeret står midt i ${navn}. Hva gjør du?`, fig, valg: v, svar: v[ok ? 0 : 1], losning: ok ? `${g} °C er 75 eller mer. Da er bakteriene drept også i midten.` : `${g} °C er for lite. ${stor1(verb)} vi videre til midten er minst 75 °C, dør bakteriene der også.`, hint: "Kylling, farse og oppvarmede rester skal ha minst 75 °C i midten." };
};
/* Temperaturer som skal i tre soner */
const SONE = [["fiskesuppa i kjelen", [62, 66, 71]], ["melka i kjøleskapet", [2, 3, 4]], ["risen på benken", [22, 28, 41]], ["lasagnen på bordet", [35, 44, 52]], ["tomatsausen i kjelen", [68, 74, 80]], ["kyllingsalaten i sola", [21, 25, 30]], ["yoghurten i kjøleskapet", [2, 3, 4]], ["gryteretten på svak varme", [64, 69, 72]], ["kjøttdeigen i handleposen", [12, 15, 18]], ["pålegget i matboksen", [16, 20, 23]], ["laksen i kjøleskapet", [1, 2, 4]], ["pølsene i lunkent vann", [38, 45, 50]]];
const soneQ = (r, n) => { const l = r.trekk(SONE, n < 3 ? 4 : 6).map(([t, g]) => { const x = r.av(g); return [`${t}: ${x} °C`, x <= 4 ? 0 : x > 60 ? 2 : 1]; }); if (new Set(l.map(x => x[1])).size < 2) return soneQ(r, n); return { type: "sorter", sp: "Hvor på termometeret hører maten hjemme?", kurver: ["Kaldt nok", "Faresonen", "Varmt nok"], ting: l, losning: `Kaldt nok er 4 °C eller lavere. Faresonen er mellom 8 og 60 °C. Varm mat som skal holde seg varm, må være over 60 °C.\n${l.filter(x => x[1] === 1).map(x => x[0]).join(", ") || "Ingen av dem"} er i faresonen.`, hint: "Faresonen går fra 8 til 60 grader." }; };
/* Hvor lenge kan maten stå framme? */
const framQ = (r, n) => {
  const s = 60 * r.hel(11, 18) + 5 * r.hel(0, 11), mat = r.av(["kyllingwraps", "pizza med skinke", "rekesalat", "lasagne", "eggerøre", "fiskekaker", "gryterett", "kald pastasalat med kylling"]);
  if (n < 3 || (n < 4 && r.sjanse(.5))) return { type: "klokke", sp: `Dere setter fram ${mat} klokka **${kl(s)}**. Når bør det som er til overs, seinest være i kjøleskapet?`, svar: [Math.floor((s + 120) / 60), (s + 120) % 60], losning: `Mat bør ikke stå framme i mer enn omtrent to timer. ${kl(s)} pluss to timer er **${kl(s + 120)}**.`, hint: "Regelen er høyst omtrent to timer på bordet." };
  const gikk = r.av([70, 85, 95, 110, 135, 150, 170, 200]), ok = gikk <= 120, v = ["Ja, sett dem i kjøleskapet nå", "Nei, de har stått framme for lenge"];
  return { type: "valg", sp: `${stor1(mat)} ble satt fram klokka ${kl(s)}. Nå er klokka ${kl(s + gikk)}. Kan restene spares?`, valg: v, svar: v[ok ? 0 : 1], losning: `Fra ${kl(s)} til ${kl(s + gikk)} er det ${gikk >= 60 ? (Math.floor(gikk / 60) === 1 ? "én time" : tallord(Math.floor(gikk / 60)) + " timer") + (gikk % 60 ? ` og ${gikk % 60} minutter` : "") : gikk + " minutter"}. Grensen er omtrent to timer.`, hint: "Regn ut hvor lenge maten har stått." };
};
/* Ble suppa kald fort nok? 60 til 10 grader på høyst to timer */
const kjolQ = (r, n) => {
  const s = 60 * r.hel(16, 18) + 5 * r.hel(0, 11), god = r.hel(0, 2), darlig = r.trekk(["i den store gryta med lokk", "i en dyp plastbøtte", "i en full kjele på benken"], 2), fix = [0, 1, 2].map(i => i === god ? r.av(["i en grunn form uten lokk", "i en kjele i kaldt vannbad", "i små former uten lokk"]) : darlig.pop()), t = fix.map((_, i) => i === god ? r.av([60, 75, 90, 105, 115]) : r.av([145, 160, 185, 210, 240, 290])), m = t.map(x => `${kl(s)}–${kl(s + x)}`);
  return { type: "valg", sp: "Suppa skal fra 60 til 10 °C på høyst to timer. Tabellen viser når den var 60 °C, og når den var 10 °C. Hvilken suppe ble kald fort nok?", fig: F.tabell([["Suppe", "Fra 60 til 10 °C"], ...fix.map((x, i) => [["A", "B", "C"][i], m[i]])]), valg: ["Suppe A", "Suppe B", "Suppe C"], svar: "Suppe " + ["A", "B", "C"][god], losning: fix.map((x, i) => `**${["A", "B", "C"][i]}** (${x}): ${Math.floor(t[i] / 60)} t ${t[i] % 60} min.`).join(" ") + ` Bare **${["A", "B", "C"][god]}** klarte det på under to timer.`, hint: "Regn ut hvor lang tid hver av dem brukte." };
};
/* Modellene */
const bakSim = (r, n) => {
  const t = r.hel(4, 10), varm = r.sjanse(.5); return { type: "sim", sp: varm ? `Suppa skal holde seg varm i ${t} timer på festen. Dra i temperaturen til bakteriene **dør** i stedet for å vokse.` : `Restene skal ligge i ${t} timer. Dra i temperaturen til den er som i et **godt kjøleskap**, over null grader.`, sim: "matogtid", start: { temp: r.av([20, 25, 30, 37]), timer: t }, vis: ["temp"], maal: { temp: varm ? [61, 80] : [1, 4] }, riktige: { temp: varm ? 65 : 4 }, losning: varm ? "Over 60 °C dør de fleste bakteriene. Derfor skal mat som holdes varm, være over 60 °C, ikke bare lunken." : "Ved 4 °C eller lavere vokser bakteriene svært sakte. Se på hvor mange det blir når du drar opp til 20 °C!", hint: varm ? "Dra over faresonen." : "Et kjøleskap skal ha 4 grader eller litt mindre." };
};
const stekSim = (r, n) => {
  const ovn = r.av([150, 175, 200]), g = []; for (let m = 5; m <= 150; m += 5) { const q = SIM.kjernetemperatur.verdi({ ovn, min: m, ting: "kylling" }).kjerne; if (q >= 75 && q < 84) g.push(m); }
  return { type: "sim", sp: `En hel kylling står i ovnen på ${ovn} °C. Dra i tiden til den er **trygg, men fortsatt saftig** (75–83 °C i midten).`, sim: "kjernetemperatur", start: { ovn, min: r.av([10, 20, 30]), ting: "kylling" }, vis: ["min"], maal: { kjerne: [75, 83] }, riktige: { min: g[0] }, losning: `Etter omtrent ${g[0]} minutter i denne modellen er midten over 75 °C. Lenge før det er kyllingen brun utenpå. Derfor må vi måle **midt inni**.`, hint: "Se på tallet på termometeret, ikke på fargen utenpå." };
};
FIG.temptabell = () => F.tabell([["Hva", "Temperatur"], ["Fryser", "−18 °C eller kaldere"], ["Kjøleskap", "4 °C eller kaldere"], ["Faresonen", "8 til 60 °C"], ["Holde mat varm", "over 60 °C"], ["Gjennomstekt og oppvarmet", "minst 75 °C i midten"]]);
FIG.bakttabell = () => F.tabell([["Tid på benken", "Bakterier per gram"], ["0 timer", "100"], ["2 timer", "600"], ["4 timer", "4000"], ["6 timer", "25 000"]]);
lag({
  id: "mh6-trygg", kap: "Varme og trygghet", navn: "Trygg mat i grader og timer", ikon: "🌡️", om: "Hva kokken måler, og hvorfor rester må kjøles ned fort.",
  forklar: () => [
    { t: "Kyllinggryta fra bursdagen står igjen på benken. Den lukter godt og ser fin ut. Er den trygg i morgen? Det kan du verken se eller lukte. Bakterier som gjør oss syke, er for små til å se, og mange av dem lukter ingenting. Derfor bruker kokker **tall**: grader og timer.", f: F.rett("gryterett", { b: 210 }) },
    { t: "Trykk på temperaturene. Mellom **8 og 60 °C** formerer bakterier seg fort. Det kaller vi **faresonen**. Kald mat skal være under den, og varm mat skal være over den.", f: F.bilde("temperaturer", { utforsk: { frys: ["fryser: −18 °C", "Bakteriene stopper å vokse, men de dør ikke. Når maten tiner, våkner de igjen."], kjol: ["kjøleskap: 4 °C", "Her vokser de svært sakte. Derfor holder maten i dager i stedet for timer."], fare: ["faresonen: 8–60 °C", "Her er det varmt og godt, og bakteriene deler seg fort. Maten skal være her så kort tid som mulig."], varmhold: ["holde varmt: over 60 °C", "Skal maten stå varm på en fest, må den være over 60 °C. Lunkent er det verste."], kjerne: ["gjennomstekt: 75 °C", "Da dør bakteriene også i midten. Mål der maten er tykkest."], koking: ["vann koker: 100 °C", "Kokende vann dreper bakterier, men noen har allerede laget gift som tåler koking."] } }) },
    { t: "Se det selv. La tiden stå på 6 timer, og dra i **temperaturen**. Hva skjer ved 4 °C? Hva skjer ved 20 °C, som i et vanlig rom? Prøv til slutt 65 °C.", f: F.sim("matogtid", { temp: 20, timer: 6 }) },
    { t: "Kylling, kjøttdeig, karbonader og kjøttkaker skal ha **minst 75 °C i midten**. Hvorfor? Bakterier sitter utenpå kjøttet. Når kjøttet males til kjøttdeig, blandes de helt inn. Kylling har ofte flere farlige bakterier enn annet kjøtt, så den skal alltid være gjennomstekt. En hel biff har dem bare på overflaten, og den blir varm med en gang.", f: F.steketermometer({ grader: 75, ting: "kylling" }) },
    { t: "Ovnen er 175 °C, men det er ikke kyllingen! Dra i tiden og se hvor **sakte** det går inni. Stikk termometeret i den tykkeste delen, og ikke borti beinet, for beinet blir varmere enn kjøttet.", f: F.sim("kjernetemperatur", { ovn: 175, min: 40, ting: "kylling" }, { vis: ["min"] }) },
    { t: "Så til restene. Fra 60 til 10 °C skal det gå **høyst to timer**. I ei stor gryte er midten varm hele kvelden. Slik går det fort:\n\n1. Fordel maten i **små, grunne former**.\n2. Sett dem i **kaldt vann**, uten lokk.\n3. Når maten er kald: lokk på og rett i **kjøleskapet**.\n\nSett ikke gryta rykende varm i kjøleskapet, for da blir melka og alt det andre lunkent.", f: F.tabell([["Slik kjøles suppa", "Tid til 10 °C"], ["Stor gryte med lokk", "hele kvelden"], ["Små former i kaldt vann", "under to timer"]]) },
    { t: "Husk dette om rester:\n\n· Mat bør stå framme i **høyst omtrent to timer**.\n· Rester holder **2–4 dager** i kjøleskapet.\n· Varm dem til **75 °C**, rykende varme helt gjennom. Rør om når du bruker mikrobølgeovn.\n· Kokt **ris og pasta** må fort i kjøleskapet. En bakterie der kan lage gift som tåler ny koking.\n· Tin frossen mat i **kjøleskapet**, ikke på benken.", f: F.bilde("kjoleskapet", { navn: ["ferdig", "grader", "raatt"] }) },
    { t: "Nå er det din tur. Lag burgere, og bruk termometeret som en ekte kokk. Vask hendene med en gang du har tatt i den rå kjøttdeigen.", f: F.oppskrift({ tittel: "Burger på 75 grader", porsjoner: 4, tid: "35 min", voksen: "med kniven og ved komfyren", bilde: F.rett("burger"), ting: [[400, "g", "kjøttdeig eller karbonadedeig"], [0.5, "ts", "salt"], [2, "krm", "pepper"], [1, "ss", "rapsolje"], "Til servering", [4, "", "grove hamburgerbrød"], [4, "", "salatblader"], [1, "", "tomat"], [0.5, "", "rødløk"]], utstyr: ["skjærefjøl", "kniv", "bolle", "stekepanne", "stekespade", "steketermometer"], steg: ["Vask og kutt salat, tomat og løk først. Sett det til side.", "Bland kjøttdeig, salt og pepper. Form fire flate burgere, omtrent 1 ½ cm tykke.", "Vask hender, benk og bolle med såpe.", "Varm oljen på middels varme. Stek burgerne 4–5 minutter på hver side.", "Stikk termometeret inn fra siden, til midten. Er det 75 °C? Da er de ferdige.", "Legg burgerne i brød med grønnsakene."], tips: "Oppskriften virker også med kyllingkjøttdeig. Den skal også ha 75 °C. Uten kjøtt kan du bruke ferdige bønneburgere." }) }
  ],
  I: [{ b: "temperaturer", d: `1 # frys # fryseren # skal ha minus 18 grader eller kaldere
1 # kjol # kjøleskapet # skal ha 4 grader eller litt mindre
1 # koking # kokende vann # har 100 grader
2 # fare # faresonen # er mellom 8 og 60 grader, der bakterier vokser fort
2 # kjerne # gjennomstekt kjøttdeig og kylling # har minst 75 grader i midten
3 # varmhold # mat som holdes varm på et bord # må være over 60 grader hele tiden`, ikke: ["tall"] }, { b: "kjoleskapet", n: [1, 3], d: `1 # ferdig # plassen til rester og ferdigmat # er øverst, så ingenting rått kan dryppe ned på dem
1 # raatt # plassen til rått kjøtt og rå fisk # er under det ferdige, så safta ikke renner på annen mat
1 # gront # plassen til grønnsaker og frukt # er i skuffen nederst, der det ikke er fullt så kaldt og tørt
2 # dor # plassen til drikke og syltetøy # er i døra, som er den varmeste delen fordi den åpnes ofte
2 # meieri # plassen til ost, melk og yoghurt # er på hylla midt i kjøleskapet` }],
  S: [{ n: [1, 5], sp: "Er dette trygt, eller er det en fare?", k: ["Trygt", "Fare"], t: `0 # Rester i små bokser i kjøleskapet
0 # Kylling som måler 78 °C i midten
0 # Frossen fisk som tiner i kjøleskapet
0 # Suppe som holdes på 70 °C i kjelen
0 # Pastasalat med isposer rundt på turen
0 # Kokt ris som settes i kjøleskapet samme kveld
0 # Rester som varmes til de ryker
0 # Kjøttkaker som måler 76 °C i midten
1 # Kjøttdeig som tiner på benken hele dagen # Ytterst blir kjøttdeigen varm lenge før midten er tint.
1 # Ris som har stått i kjelen over natta # En bakterie i ris kan lage gift som tåler ny koking.
1 # Burger som er rosa inni # Kjøttdeig har bakterier i midten også.
1 # Gryterett som er lunken i fire timer # Lunkent er midt i faresonen.
1 # Kyllingspyd som bare er brune utenpå # Fargen utenpå sier ingenting om midten.
1 # Kyllingsalat i ryggsekken i sola # Der blir det fort over 20 grader.
1 # Stor gryte som kjøles med lokk til neste dag # Midten er varm i mange timer.` }],
  Q: `1 # Hvilken temperatur skal et kjøleskap ha? # 4 °C # 14 °C~Da vokser bakteriene ganske fort.|−18 °C~Det er fryseren.|20 °C # Kjøleskapet skal ha 4 °C eller litt mindre. Da vokser bakterier svært sakte. # Det er kaldt, men vannet skal ikke fryse.
1 # Hva er faresonen? # Mellom 8 og 60 °C # Under 0 °C|Mellom 75 og 100 °C|Bare over 100 °C # I faresonen har bakteriene det varmt nok til å formere seg fort. # Bakterier liker det lunkent.
1 # Hvor bør frossen kylling tine? # I kjøleskapet # På kjøkkenbenken i sola|I en kjele med varmt vann|I skolesekken på vei hjem # I kjøleskapet holder hele kyllingen seg kald mens den tiner. # Hvor er maten kald hele tiden?
1 # Hva bruker du for å vite sikkert at kyllingen er gjennomstekt? # Et steketermometer # En ekstra skarp kniv|Nesa di, for rå kylling lukter|Klokka på veggen i stua # Bare termometeret forteller hvor varm midten er. # Hva kan måle **inni** maten?
1 # Kjøttkakene er brune utenpå. Hva vet du da sikkert? # At de er brune utenpå # At de er 75 °C i midten~Brunt utenpå kan bety rått inni.|At alle bakteriene er døde|At de har stekt lenge nok # Fargen sier bare noe om overflaten. Midten må måles. # Kan du se inn i midten?
1 # Hva gjør du med restene når alle er mette? # Kjøler dem fort og setter dem i kjøleskapet # Lar dem stå framme, så kan noen ta mer i morgen|Setter lokk på og lar gryta stå på benken til dagen etter|Setter dem i vinduet, så de holder seg lunkne # Jo kortere tid i faresonen, jo færre bakterier. # Hvor skal kald mat være?
1 # Hvorfor er det lurt å vaske hendene etter at du har tatt i rå kylling? # Så bakterier ikke følger med til annen mat # Så kyllingen ikke blir kald igjen|Så hendene ikke blir gule av fargen|Fordi kylling alltid er giftig, også når den er stekt # Bakteriene dør når kyllingen stekes, men salaten du tar på etterpå, skal ikke stekes. # Hva tar du på etterpå?
2 # Hvor lenge bør mat høyst stå framme på bordet? # omtrent to timer # omtrent åtte timer|til neste måltid|omtrent ti minutter # Etter to timer har bakteriene hatt god tid i faresonen. # Det er lenger enn en middag, men kortere enn en hel kveld.
2 # Hvorfor må kjøttdeig stekes helt gjennom, mens en hel biff kan være rosa inni? # I kjøttdeig er bakteriene blandet helt inn # Kjøttdeig er alltid eldre enn biff|Biff er kaldere, og da kan ingen bakterier leve|Kjøttdeig smaker vondt når den er rosa # På biffen sitter bakteriene bare utenpå, og der blir det varmt med en gang. # Hva skjer med overflaten når kjøttet males?
2 # Hva skjer med bakteriene i fryseren? # De slutter å vokse, men lever # De dør alle sammen etter en time|De vokser saktere, men blir farligere|De blir til iskrystaller # Når maten tiner, kan bakteriene begynne å vokse igjen. # Tenk på bjørnen som sover om vinteren.
2 # Hva er best når du skal kjøle ned mye suppe? # Fordele den i små, grunne former # La den stå i den store gryta med lokk|Pakke gryta inn i et teppe|Sette den kokende i kjøleskapet~Da blir melka og annen mat lunken. # Et tynt lag mister varmen fort fra begge sider. # Hva blir fortest kaldt: en kopp eller ei bøtte?
2 # Du varmer rester i mikrobølgeovn. Hvorfor bør du røre om underveis? # Noen steder blir varmere enn andre # Maten kan ellers fryse til is i midten|Mikrobølgene virker bare på det som rører seg|Ellers blir tallerkenen tung # Kalde flekker midt i maten kan ha levende bakterier. Rør, og varm til alt er 75 °C. # Har du kjent en kald klump midt i varm mat?
2 # Hvor skal du måle temperaturen i et kyllinglår? # I den tykkeste delen, uten å treffe beinet # Helt ytterst i skinnet, der det er brunt|På stekebrettet ved siden av|Rett på beinet~Beinet blir varmere enn kjøttet rundt. # Den tykkeste delen blir varm sist. # Hvilken del blir sist ferdig?
2 # Tabellen viser bakterier i mat som står på benken. Hva skjer fra 0 til 6 timer? # Det blir mange flere for hver time # Det blir omtrent like mange hele tiden|Det blir færre når maten tørker|De øker med akkurat 100 i timen # Bakterier deler seg i to, igjen og igjen. Da øker tallet fortere og fortere. # Se på tallene nedover i tabellen. # bakttabell
3 # Hvorfor er **ris** som har stått varm lenge, farlig selv om du koker den på nytt? # Giften fra bakterien tåler koking # Ris kan ikke kokes to ganger uten å brenne|Risen har mistet all smaken og næringen|Bakteriene vokser bedre i kokende vann # Bakterien heter *Bacillus cereus*. Den lager gift når ris og pasta står lunkent. # Bakteriene dør. Men hva kan de ha laget først?
3 # Lasagnen er 45 °C på bordet. Hva er sant? # Den er i faresonen # Den er varm nok til å holde bakteriene unna~45 °C føles varmt, men bakterier trives fortsatt.|Den er like trygg som i kjøleskapet|Den må fryses før noen kan spise av den # Den kan godt spises nå, men den bør ikke stå slik lenge. # Hvor går grensene?
3 # Hvorfor bør du ikke sette en kjele med rykende varm suppe rett i kjøleskapet? # Den varmer opp maten rundt # Suppa blir giftig av kulden|Kjøleskapet får da all smaken fra suppa|Kjelen sprekker alltid i to når den blir kald # Da kan melk, pålegg og fisk havne i faresonen. Kjøl suppa i kaldt vann først. # Hva ligger ved siden av kjelen?
3 # Hvor varme skal rester være når du varmer dem opp? # 75 °C i midten # 37 °C, som kroppen|40 °C, så du ikke brenner deg|60 °C utenpå # Varm dem til 75 °C helt gjennom. La dem så bli litt kaldere før du spiser. # Samme tall som for kylling og kjøttdeig.
3 # Hvilke av disse må ha 75 °C i midten? # kjøttkaker|kyllingspyd|lasagne fra i går # agurk|en hel eplekake|melk # Farse, kylling og oppvarmede rester skal helt opp i 75 °C. # Hva har vært malt, er fra fjørfe eller er rester?
3 # En klasse skal ha varm suppe på et arrangement i tre timer. Hva er viktigst? # At den holdes over 60 °C hele tiden # At den er så lunken at ingen brenner seg|At den varmes opp litt hver time|At lokket er av, så det slipper frisk luft til # Over 60 °C kan ikke bakteriene formere seg. # Hvilken temperatur er rett over faresonen?
4 # Emil steker kylling på 175 °C. Etter 40 minutter er den brun, og termometeret viser 52 °C. Hva bør Emil gjøre? # Steke videre og måle igjen # Skru av ovnen, for ovnen er over 75 °C~Det er midten av kyllingen som skal være 75 °C, ikke ovnen.|Servere, for den er blitt brun og fin|Sette kyllingen i kjøleskapet og steke resten i morgen # Midten mangler 23 grader. Dekk gjerne med folie hvis skinnet blir for mørkt. # Hva er forskjellen på ovnens temperatur og kyllingens?
4 # Hvorfor er lunkent verre enn både kaldt og varmt? # Bakteriene får akkurat den varmen de trives med # Lunken mat mister alle vitaminene med en gang|Varmen gjør at maten tørker, og tørr mat er farlig|Mikrober kan bare komme inn i maten når den er lunken # I kulde går alt sakte, og i sterk varme dør de. I midten går det fort. # Hva trenger bakterier for å vokse?
4 # To like gryter med chili er 60 °C klokka 18. Den ene settes i kaldt vannbad, den andre står på benken. Hva er forskjellen etter to timer? # Den i vannbad er kaldest og tryggest # Den på benken er kaldest, for lufta er kaldere enn vannet|De er like, for de startet like varme|Den i vannbad er blitt vassen inni og må kastes # Vann leder varme mye bedre enn luft. Derfor mister gryta i vannet varmen fortere. # Hva kjennes kaldest: å stå i 10 grader luft eller 10 grader vann?
4 # Hvorfor holder det ikke å lukte på maten for å vite om den er trygg? # Mange farlige bakterier lukter ikke # Nesa slutter å virke når vi er sultne|All mat som lukter, er trygg|Bakterier lukter bare i kjøleskapet # Det vi lukter, er ofte andre bakterier som gjør maten sur. De farlige kan være der uten et spor. # Kan noe være der uten at du merker det?
4 # Tabellen viser bakterier i mat på benken. Omtrent hvor mange ganger flere er det etter 6 timer enn etter 2 timer? # 40 ganger # 3 ganger~Tiden er tre ganger så lang, men bakteriene dobler seg igjen og igjen.|4 ganger|1000 ganger # 25 000 : 600 er omtrent 40. # Del det største tallet på det minste. # bakttabell
4 # Hvilket utstyr hjelper deg å kjøle ned maten fort? # grunne former|kaldt vann i vasken # tettsittende lokk|et teppe rundt gryta|en termos # Et tynt lag og kaldt vann tar varmen fort ut. Lokk, teppe og termos holder på varmen. # Hva slipper varmen ut?
5 # En kylling kan stekes på bare 120 °C og likevel bli trygg. Hvorfor? # Midten når 75 °C til slutt # Svak varme trekker bakteriene ut av kjøttet|Bakteriene blir slitne av å vente så lenge|Ovnen skal alltid stå på 75 °C, aldri mer # Det er temperaturen i midten som teller. Med svak varme tar det bare mye lengre tid, og derfor trenger du et termometer. # Hva er det vi måler?
5 # Festen varer i fem timer, og dere har pastasalat med kylling. Hvilken plan er tryggest? # Sett fram litt om gangen, resten i kjøleskapet # Sett alt fram, og kast det som er igjen etter fem timer|Sett alt fram, men rør om hver halvtime så den luftes|Varm salaten til den er lunken, og la den stå # Hver bolle står framme i kort tid, og dere må kaste mindre. # Hvordan kan hver porsjon få kort tid i faresonen?
5 # Ingen ble syke av risen som sto framme i går. Beviser det at det er trygt å la ris stå? # Nei, det gikk bra den gangen # Ja, for da er det prøvd ut på ordentlig|Ja, så lenge det er samme ris og samme kjele|Nei, for alle blir alltid syke av kald ris # Ett forsøk viser lite. Det er ikke alltid bakterien er der, men når den er det, kan mange bli syke. # Er flaks det samme som trygt?
5 # Hvorfor sier reglene «høyst to timer» og ikke «til det lukter rart»? # Tid kan vi måle, faren kan vi ikke lukte # Mat lukter alltid rart etter to timer|To timer er akkurat så lang tid en bakterie lever|Reglene gjelder bare på restauranter # En god regel er enkel å følge og bygger på det vi ikke kan sanse selv. # Hva kan alle måle?
5 # Kjøleskapet viser 9 °C. Du kan ikke fikse det med en gang. Hva er lurest å spise eller flytte først? # Kylling, fisk og rester # Syltetøy og sennep|Gulrøtter og kålhode|Ketchup og smør # Det som er lett for bakterier å leve i, tåler minst. Syltetøy og sennep er sure eller søte, og grønnsaker tåler mer. # Hvilken mat blir fortest farlig?`,
  P: `1 # Bakterier er for små til at vi kan se dem # Vi kan se på maten om den har farlige bakterier
1 # Kjøleskapet skal ha 4 °C eller litt mindre # Kjøleskapet skal ha omtrent 12 °C
2 # Frysing stopper bakteriene, men dreper dem ikke # Alle bakterier dør når maten fryses
2 # Rester bør være i kjøleskapet innen omtrent to timer # Rester kan trygt stå framme til neste morgen
2 # Kjøttkaker skal være minst 75 °C i midten # Kjøttkaker er trygge når de er brune utenpå
3 # Mat i små, grunne former kjøles fort # Mat kjøles fortest i ei stor gryte med lokk
3 # Mat som holdes varm, må være over 60 °C # Mat holder seg trygg så lenge den er lunken
3 # Rå kylling skal ikke skylles, for sprut sprer bakterier # Rå kylling må skylles godt under krana før steking
4 # Noen bakterier lager gift som tåler koking # Alt blir trygt igjen bare det kokes en gang til
4 # Termometeret skal stå i den tykkeste delen # Termometeret skal stå helt ytterst, der det er brunt
5 # Det er temperaturen i midten som avgjør om kyllingen er trygg # Når ovnen er 200 °C, er kyllingen også 200 °C`,
  B: `1 # faresonen # temperaturene der bakterier vokser fort
1 # rester # mat som er til overs etter et måltid
2 # steketermometer # måler hvor varm maten er inni
2 # tine # la frossen mat bli myk igjen
3 # kjernetemperatur # temperaturen midt inni maten
3 # vannbad # kaldt eller varmt vann rundt en bolle eller kjele
3 # gjennomstekt # varm nok helt inn til midten
4 # farse # kjøtt eller fisk som er malt og blandet med salt
4 # nedkjøling # å gjøre varm mat kald fort`,
  K: `1 # Du skal ta vare på restene. Sett stegene i rekkefølge. # Fordel maten i små former|Sett formene i kaldt vann uten lokk|Legg lokk på når maten er kald|Sett formene i kjøleskapet # Små porsjoner blir fort kalde. Lokket venter til slutt, for det holder på varmen. # Lokket kommer på seint.
2 # Du steker kjøttkaker. Hva er riktig rekkefølge? # Form kakene med rene hender|Vask hendene etter farsen|Stek kakene brune på begge sider|Mål temperaturen i midten|Server når den er minst 75 °C # Hendene vaskes med en gang farsen er borte, så bakteriene ikke blir med videre.
3 # Sorter fra kaldest til varmest. # fryseren|kjøleskapet|et vanlig rom|gjennomstekt kylling|kokende vann # −18, 4, 20, 75 og 100 °C. # Fryseren har minusgrader.
4 # Sorter fra **færrest** til **flest** bakterier etter en dag. # suppe i fryseren|suppe i kjøleskapet|suppe på en kald veranda, 10 °C|suppe på kjøkkenbenken # Jo varmere, helt opp mot kroppstemperatur, jo fortere vokser de. # Hvor er det kaldest?`,
  Y: `1 # Kjøleskapet skal ha [4|12|18] grader, og fryseren skal ha minus [18|4|8] grader. # Kjøleskapet skal være kaldt, men ikke fryse maten.
2 # Mat i [faresonen|fryseren|kokende vann] får fort flere bakterier. Derfor bør den stå framme i høyst [to timer|ett døgn|åtte timer].
3 # Bakteriene i en hel biff sitter [utenpå|bare i midten], men i kjøttdeig er de [blandet inn|borte]. Derfor skal kjøttdeig ha [75|45|60] °C i midten.
4 # En stor gryte kjøles [sakte|fort] fordi varmen i midten har [lang|kort] vei ut. Del maten i [grunne|dype] former.
5 # Ved 70 °C på middagsbordet er suppa [trygg|i faresonen]. Når den har sunket til 45 °C, er den [i faresonen|kald nok|varm nok].`,
  X: [[1.6, 1, 5, termoQ], [1.3, 1, 4, soneQ], [1.3, 1, 5, framQ], [1.5, 3, 5, kjolQ], [.9, 1, 4, bakSim], [1, 2, 5, stekSim]]
});

/* ============================== SLIK KOMMER VARMEN TIL MATEN ============================== */
/* Ovnen: les av programmet, og regn om til varmluft */
const OVNP = { "over- og undervarme": "over- og undervarme", varmluft: "varmluft", grill: "grill" };
const ovnQ = (r, n) => {
  const g = r.av([180, 200, 220, 225]);
  if (n < 4 && r.sjanse(.5)) { const p = r.av(Object.keys(OVNP)); return { type: "valg", sp: "Hvilket program står ovnen på?", fig: F.ovn({ grader: p === "grill" ? 225 : g, program: p, alt: "En stekeovn sett forfra, med bryteren stilt på et av programmene" }), valg: ["over- og undervarme", "varmluft", "grill"], svar: p, losning: { "over- og undervarme": "To streker, en oppe og en nede: varmen stråler fra et element i taket og et i bunnen.", varmluft: "Vifta er tegnet på bryteren: Den blåser varm luft rundt i hele ovnen.", grill: "Sikksakkstreken øverst er grillelementet. Det stråler sterkt ned på maten." }[p], hint: "Se hva streken på bryteren peker på." }; }
  return { type: "tall", sp: `Oppskriften sier **${g} °C over- og undervarme**. Du vil bruke varmluft, og da er en vanlig regel å stille ovnen **20 grader lavere**. Hvor mange grader stiller du den på?`, svar: g - 20, enhet: "°C", losning: `${g} − 20 = **${g - 20} °C**. Vifta gjør at varmen kommer fortere inn i maten, så ovnen trenger ikke være like varm.`, hint: "Varmluft gir varmen fortere fra seg enn stille luft." };
};
/* Kokepunktet: plata høyere gir ikke varmere vann */
const kokSim = (r, n) => {
  if (r.sjanse(.5)) { const m = r.av([15, 20, 25]), p = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(q => SIM.kokepunkt.verdi({ plate: q, min: m }).koker); return { type: "sim", sp: `Kjelen har stått på plata i ${m} minutter. Dra i plata til vannet **koker**.`, sim: "kokepunkt", start: { plate: 1, min: m }, vis: ["plate"], maal: { koker: [1, 1] }, riktige: { plate: p[p.length - 1] }, losning: `Fra plata på ${p[0]} koker vannet i denne modellen. Høyere tall gir flere bobler, men vannet blir aldri varmere enn 100 °C.`, hint: "Se på termometeret. Når stopper det?" }; }
  const fra = r.av([50, 60, 70]), til = fra + 15, p = r.av([5, 6, 7]), g = []; for (let m = 1; m <= 30; m++) { const t = SIM.kokepunkt.verdi({ plate: p, min: m }).temp; if (t >= fra && t <= til) g.push(m); }
  return { type: "sim", sp: `Plata står på ${p}. Dra i tiden til vannet er mellom **${fra} og ${til} °C**.`, sim: "kokepunkt", start: { plate: p, min: 0 }, vis: ["min"], maal: { temp: [fra, til] }, riktige: { min: g[0] }, losning: `Etter omtrent ${g[0]} minutter er vannet ${SIM.kokepunkt.verdi({ plate: p, min: g[0] }).temp} °C. Varmen ledes fra plata til kjelen og videre til vannet, og det tar tid.`, hint: "Dra litt om gangen, og les av termometeret." };
};
/* Hvilket stykke blir først ferdig? */
const BITER = [["gulrot", "gulrot"], ["potet", "potet"], ["søtpotet", "sotpotet"], ["kålrot", "kalrot"], ["rødbete", "bete"], ["squash", "squash"]];
const bitQ = (r, n) => { const [navn, id] = r.av(BITER), l = r.trekk([1, 2, 3, 4, 5, 6], 4).sort((a, b) => a - b), forst = r.sjanse(.5), s = forst ? l[0] : l[3]; return { type: "valg", sp: `Fire biter av ${navn} kokes i samme kjele. De er ${l.join(", ").replace(/, (\d)$/, " og $1")} cm tykke. Hvilken blir mør **${forst ? "først" : "sist"}**?`, fig: F.mat(id, { b: 120 }), valg: l.map(x => `den på ${x} cm`), svar: `den på ${s} cm`, losning: `Varmen kommer utenfra og må inn til midten. I biten på ${l[0]} cm er veien kortest, og i den på ${l[3]} cm er den lengst. Derfor kutter vi bitene **like store**, så alt blir ferdig samtidig.`, hint: "Hvor lang vei har varmen inn til midten?" }; };
FIG.koketid = () => F.tabell([["Potetbiter", "Koketid"], ["hele, store", "25–30 min"], ["delt i to", "ca. 18 min"], ["små terninger", "ca. 8 min"]]);
FIG.varmluft = () => F.ovn({ grader: 180, program: "varmluft", hylle: "midten", alt: "En ovn med ei vifte bakerst" });
FIG.plater = () => F.platetopp({ plater: [0, 9, 3, 0], alt: "En platetopp der én plate står på 9 og én på 3" });
lag({
  id: "mh6-varme", kap: "Varme og trygghet", navn: "Slik kommer varmen til maten", ikon: "♨️", om: "Ledning, strømning og stråling, og hvorfor vi kutter bitene like store.",
  forklar: () => [
    { t: "Legg en metallskje og en treskje i en kopp med varmt vann. Etter et minutt er metallskjeen varm i skaftet, men treskjeen er ikke det. Varmen har flyttet seg! Varme går alltid **fra det varme til det kalde**, og på kjøkkenet skjer det på tre måter.", f: rad([[F.redskap("skje", { b: 100 }), "metall: varm"], [F.redskap("sleiv", { b: 100 }), "tre: ikke varm"]], 110) },
    { t: "Trykk på hver av de tre måtene og les.", f: F.bilde("varmeoverforing", { utforsk: { ledning: ["ledning", "Varmen går rett fra en ting til en annen som den **berører**: fra plata til panna, og fra panna til kjøttet."], stromning: ["strømning", "Varmt vann eller varm luft **flytter seg** og tar varmen med seg. Det varme stiger, og det kalde synker."], straaling: ["stråling", "Varmen går gjennom lufta uten at noe berører maten, slik sola varmer kinnet ditt."] } }) },
    { t: "**Ledning:** Metall leder varme godt. Derfor er kjeler laget av metall. Tre, plast og tørt stoff leder dårlig. Derfor bruker vi dem til håndtak, sleiver og grytekluter. Pass på: En **våt** gryteklut leder varmen rett inn i hånda, for vann leder mye bedre enn luft.", f: rad([[F.redskap("kasserolle", { b: 104 }), "metall leder"], [F.redskap("grytekluter", { b: 104 }), "tørt stoff stopper"]], 114) },
    { t: "**Strømning:** I ovnen med **varmluft** blåser ei vifte varm luft rundt maten. Da kommer varmen fortere fram. Derfor stiller vi ofte ovnen omtrent 20 grader lavere enn med over- og undervarme.\n\n**Stråling:** Grillen og de glødende elementene i ovnen stråler. Mikrobølgeovnen sender også ut stråler. De får vannet i maten til å bevege seg fort, og da blir maten varm.", f: F.ovn({ grader: 180, program: "varmluft" }) },
    { t: "Kan du koke poteter fortere ved å skru plata på fullt? Dra i **plata** og **tiden**. Se hva som skjer når vannet koker: Det stopper på **100 °C** uansett. Mer varme gir bare mer damp. Skru ned, og legg på lokk. Da koker det like varmt og bruker mindre strøm.", f: F.sim("kokepunkt", { plate: 9, min: 10 }) },
    { t: "Vann blir aldri varmere enn 100 °C, men ei panne med litt olje blir mye varmere. Over omtrent **140 °C** begynner maten å bli brun og få stekesmak. Derfor blir stekt potet brun, men kokt potet gjør det ikke. Tørk maten før du steker den: Vannet må dampe bort før den kan bli brun.", f: F.bilde("bruning", { navn: true }) },
    { t: "Varmen kommer alltid **utenfra** og må inn til midten. En stor bit tar lang tid. En liten bit går fort. Kutter du bitene **like store**, blir alle ferdige samtidig. Blander du store og små, blir de små til grøt mens de store er rå.", f: F.tabell([["Potetbiter", "Koketid"], ["hele, store", "25–30 min"], ["delt i to", "ca. 18 min"], ["små terninger", "ca. 8 min"]]) },
    { t: "Prøv på kjøkkenet: Kutt grønnsakene så like du klarer, og stek dem i ovnen. Kjenn med en gaffel. Er de møre samtidig?", f: F.oppskrift({ tittel: "Ovnsbakte rotgrønnsaker", porsjoner: 4, tid: "1 time", ovn: "210 grader", voksen: "med kniven og ovnen", bilde: F.rett("ovnsgronnsaker"), ting: [[4, "", "gulrøtter"], [4, "", "poteter"], [0.5, "", "kålrot"], [1, "", "rødløk"], [2, "ss", "rapsolje"], [0.5, "ts", "salt"], [1, "ts", "tørket timian"]], utstyr: ["skjærefjøl", "kokkekniv", "skreller", "langpanne", "bakepapir", "grytekluter"], steg: ["Sett ovnen på 210 grader over- og undervarme.", "Vask gulrøtter og poteter. Skrell kålrot og løk.", "Kutt alt i terninger på omtrent 2 cm. Løken kan være i større båter, for den blir fort mør.", "Bland grønnsaker, olje, salt og timian i langpanna. Spre dem i ett lag.", "Stek midt i ovnen i 30–40 minutter. Rør om når halve tiden er gått.", "De er ferdige når de er brune i kantene, og gaffelen går lett inn."], tips: "Ligger bitene oppå hverandre, damper de i stedet for å bli brune. Bruk heller to brett. Restene er gode i suppe eller omelett." }) }
  ],
  I: [{ b: "varmeoverforing", d: `1 # ledning # ledning # er varme som går rett fra panna til maten som ligger i den
1 # stromning # strømning # er varmt vann som stiger og tar varmen med seg
1 # straaling # stråling # er varme som går gjennom lufta fra elementet i ovnen`, ikke: ["tall"] }, { b: "varmemetoder", n: [1, 5], d: `1 # koke # koking # gjør maten mør i vann som er 100 grader
1 # steke # steking i panne # gir brun skorpe på ei varm flate med litt fett
1 # ovnsbake # baking i ovn # gir varme fra alle kanter i et lukket rom
2 # grille # grilling # gir sterk strålevarme fra glør eller et element
2 # mikro # mikrobølgeovn # varmer maten ved å få vannet inni den til å bevege seg
3 # dampe # damping # gjør grønnsaker møre uten at de ligger i vannet
3 # wokke # woking # er svært rask steking mens maten rører seg hele tiden` }, { b: "bruning", n: [2, 5], o: {}, d: `2 # lys # den gyllne skiva # har så vidt begynt å bli brun
2 # svidd # den svidde skiva # har stekt for lenge og smaker bittert
3 # grense # grensen på 140 grader # er der bruningen begynner
4 # brun # den gyllenbrune skiva # har mest stekesmak uten å være brent
4 # blek # den bleke skiva # har ikke vært varm nok til å bli brun`, ikke: ["tall"] }],
  S: [{ n: [1, 3], sp: "Leder tingen varme godt eller dårlig?", k: ["Leder godt", "Leder dårlig"], t: `0 # stekepanne av jern # Metall leder varme godt. # red:stekepanne
0 # metallskje # # red:skje
0 # kjele av stål # # red:kasserolle
0 # stekebrett av metall # # red:stekebrett
1 # tresleiv # Tre har små luftrom og leder dårlig. # red:sleiv
1 # tørr gryteklut # Lufta mellom trådene stopper varmen. # red:grytekluter
1 # slikkepott av silikon # # red:slikkepott
1 # skjærefjøl av tre # # red:skjaerefjol` }, { n: [2, 5], sp: "Hvordan kommer varmen **mest** til maten?", k: ["Ledning", "Strømning", "Stråling"], t: `0 # Egget steker i den varme panna # Egget ligger rett på metallet.
0 # Lefsa ligger på den varme takka
0 # Vaffelrøra klemmes mellom to varme plater
0 # Biffen brunes mot bunnen av panna
1 # Pastaen svømmer rundt i kokende vann # Vannet flytter seg og tar varmen med.
1 # Vifta blåser varm luft rundt bollene
1 # Potetene koker mens vannet bobler
1 # Suppa blir varm fordi det varme stiger fra bunnen
2 # Osten smelter under grillelementet # Ingenting berører osten, men varmen når den likevel.
2 # Pølsa varmes over glørne uten å ligge i dem
2 # Brødskiva blir brun i brødristeren` }],
  Q: `1 # Hvilken vei går varmen? # Fra det varme til det kalde # Fra det kalde til det varme~Kulde flytter seg ikke. Det er varmen som går.|Alltid nedover mot gulvet|Den står helt stille # Når du holder rundt en varm kopp, går varmen inn i hendene dine. # Tenk på en isbit i en varm hånd.
1 # Hvorfor er skaftet på mange kjeler av plast eller tre? # Det blir ikke så varmt # Det er tyngre og står støere|Det leder varmen bedre enn metall~Da ville du brent deg.|Det gjør at maten koker litt fortere # Plast og tre leder varme dårlig. # Hva skal hånda di holde i?
1 # Hvor varmt blir vann som koker i en vanlig kjele? # 100 °C # 200 °C|60 °C|like varmt som plata # Når vannet når 100 °C, blir det til damp i stedet for å bli varmere. # Det er et rundt tall.
1 # Hvorfor kutter vi grønnsakene i like store biter? # Så de blir ferdige samtidig # Så de får plass i skuffen|Så de smaker mer salt|Fordi like biter har flere vitaminer # Like store biter trenger like lang tid. # Hva skjer hvis en bit er svær og en er bitte liten?
1 # Hva må du **aldri** sette i mikrobølgeovnen? # En skål av metall # En tallerken av porselen|En skål av glass|En kopp med vann # Metall kan gi gnister og ødelegge ovnen. # Hva stopper strålene og kan lage gnister?
1 # Hva skjer hvis du tar tak i en varm form med en **våt** gryteklut? # Du kan brenne deg # Formen blir kald med en gang|Ingenting, vann beskytter alltid mot varme|Maten blir våt # Vann leder varme godt, så varmen går rett gjennom kluten. # Hva leder best, vann eller luft?
2 # Hva betyr **strømning**? # Varmt vann eller luft flytter seg # Varmen går gjennom metall|Varmen kommer som stråler|Strømmen i veggen blir varm # Ordet ligner på strøm i ei elv. Det varme flytter på seg. # Hva gjør vannet i ei elv?
2 # Hvilken kjele koker opp fortest på samme plate? # Den med lokk # Den uten lokk|De bruker alltid like lang tid|Den med mest vann i # Lokket stopper dampen, og med den varmen som ellers ville forsvunnet. # Hvor forsvinner varmen når det damper?
2 # Hva gjør vifta i ovnen når du velger varmluft? # Blåser varm luft rundt maten # Kjøler ned maten så den ikke brenner|Suger all lufta ut av ovnen|Lager mikrobølger som varmer vannet # Lufta tar varmen med seg til alle sidene av maten. # Hva gjør ei vifte med luft? # varmluft
2 # Hvorfor blir ikke kokte poteter brune? # Vannet blir ikke varmere enn 100 °C # Poteter kan aldri bli brune|Vannet vasker bort all brunfargen|Fordi de har for mye skall # Maten begynner først å bli brun ved omtrent 140 °C. # Hvor varmt må det være for å brunes?
2 # Tabellen viser koketid. Hvorfor er små terninger ferdige så fort? # Varmen har kort vei inn til midten # Små biter er laget av en annen potet|Vannet er varmere rundt små biter|Små biter flyter, og da koker de ikke # I en stor potet må varmen langt inn før midten er mør. # Hvor er midten i en liten bit? # koketid
2 # Platene på bildet står på 9 og 3. Suppa koker allerede. Hva er lurest? # Skru ned til 3 og legg på lokk # La plata stå på 9, så blir suppa varmere enn 100 °C|Skru opp en plate til for sikkerhets skyld|Ta av lokket så dampen kan varme rommet # Kokende vann blir ikke varmere. Svak varme og lokk holder det kokende. # Kan vannet bli varmere enn det er? # plater
3 # Hvorfor tørker vi kjøttet med papir før vi steker det? # Vannet må bort før det kan bli brunt # Tørt kjøtt veier mindre og er lettere å snu|Papiret fjerner alle bakteriene~Bare varmen dreper bakteriene.|Vann gjør kjøttet salt # Så lenge det er vann der, stopper temperaturen på 100 °C. Bruning trenger omtrent 140 °C. # Hvor varmt kan noe vått bli?
3 # Hvorfor kan ovnen stå 20 grader lavere med varmluft? # Lufta som beveger seg, gir varmen fortere fra seg # Vifta lager strøm som gjør maten mør|Ovnen måler feil når vifta er på|Maten blir kaldere av vinden # Det er som vind mot huden: Luft i bevegelse flytter varme fort. # Hvorfor blåser du på varm suppe?
3 # Hvilke av disse varmer maten med **stråling**? # grillelementet i ovnen|glørne på bålet # vannet i kjelen|panna under egget # Stråling går gjennom lufta uten å berøre maten. # Hva varmer uten å være borti maten?
3 # Hvorfor bør maten stå et par minutter etter at mikrobølgeovnen er ferdig? # Varmen får tid til å jevne seg ut # Strålene må fly ut av maten først~Strålene er borte idet ovnen stopper.|Maten blir ferdig frosset i midten|Tallerkenen må bli varmere enn maten # Mikrobølger varmer ujevnt. Ved ledning går varmen videre fra varme til kalde steder. # Hva skjer mellom en varm og en kald flekk?
3 # Du skal koke gulrøtter i skiver og brokkoli i buketter. Gulrøttene trenger 8 minutter, og brokkolien 4. Hva gjør du? # Har i brokkolien 4 minutter etter gulrøttene # Har i alt samtidig og koker i 12 minutter|Koker brokkolien først, så gulrøttene i kaldt vann|Har i gulrøttene 4 minutter etter brokkolien # Da blir begge ferdige samtidig. # Hvem trenger lengst tid?
3 # Hvorfor er bunnen i mange gode stekepanner tykk? # Varmen fordeles jevnt # Panna skal være tung å løfte|Tykk bunn gjør at plata bruker mer strøm|Maten skal ligge høyere # Varmen ledes ut til sidene, så det ikke blir én varm flekk som svir maten. # Hva skjer rett over den varmeste delen av plata?
4 # Du har glemt å tine en kylling og steker den frossen på høy varme. Hva kan skje? # Den blir svidd utenpå og rå inni # Den blir ferdig dobbelt så fort|Den blir jevnt stekt, men litt salt|Den blir varm i midten først # Is i midten må smelte før den kan bli varm. Overflaten får varme hele tiden. # Hvilken vei går varmen?
4 # Hvorfor blir et egg stekt på svak varme mykere enn et egg på sterk varme? # Det får ikke tid til å bli tørt og seigt # Det blir aldri varmt i det hele tatt|Svak varme lager flere proteiner i egget|Panna leder ikke varme når den er på lavt # Eggehvite stivner fra litt over 60 °C. På sterk varme går det langt forbi det, og vannet presses ut. # Hva skjer når egget blir altfor varmt?
4 # To kjeler koker. På den ene står plata på 5, på den andre på 9. Begge har like mye poteter. Hva er sant? # Potetene blir ferdige omtrent samtidig # Den på 9 er ferdig på halve tiden~Vannet er 100 °C i begge.|Den på 5 blir aldri ferdig|Potetene på 9 blir brune og sprø # Fosskoking gir mer damp, ikke varmere vann. # Hvor varmt er vannet i de to kjelene?
4 # Hvorfor blir bunnen av pizzaen sprøere på en varm steinplate eller et varmt brett? # Varmen ledes rett inn i bunnen # Steinen trekker osten ned i deigen|Platen stråler oppover på osten|Pizzaen blir lettere når den ligger på stein # Bunnen får mye varme med en gang, og vannet damper bort. # Hvilken varme virker når noe berører noe?
4 # Hvordan kan du spare strøm når du koker egg eller poteter? # bruke lokk|velge plate som passer kjelen # koke i mye mer vann enn du trenger|la plata stå på fullt hele tiden # Mindre vann, lokk og riktig plate gir mindre varme rett ut i rommet. # Hvor kan varmen lure seg unna?
5 # Hvorfor kan du stikke hånda inn i en ovn på 200 °C et øyeblikk, men ikke i vann på 100 °C? # Luft leder varme mye dårligere enn vann # Ovnen er egentlig kaldere enn vannet|Hånda blir usynlig for varmen i mørket|Vann er alltid farligere, også når det er kaldt # Det tar tid før lufta varmer huden, men vann og metall gir varmen fra seg med en gang. Ta aldri borti sidene eller formen. # Det handler ikke bare om temperatur.
5 # Du lager gryterett i ei tykk jerngryte. Etter at du har skrudd av plata, fortsetter det å småkoke. Hvorfor? # Gryta har lagret mye varme # Jern lager varme av seg selv når det er mørkt|Maten har begynt å gjære og bobler av det|Plata skrur seg på igjen # Tykt metall holder på varmen og gir den til maten. Skru av noen minutter før, så sparer du strøm. # Hvor er varmen gjemt?
5 # Hva er den beste forklaringen på at bitene i en wok må være små og tynne? # De rekker å bli gjennomstekt før de svir # Store biter får ikke plass i woken|Tynne biter trekker til seg mer olje|Små biter er kaldere og tåler mer # Panna er svært varm. Da må varmen ha kort vei inn. # Hva skjer med en tykk bit på veldig sterk varme?
5 # Bollene på det øverste brettet blir mørke på toppen, og de på det nederste blir lyse. Du bruker over- og undervarme. Hva hjelper? # Bruke varmluft eller steke ett brett om gangen # Skru opp varmen, så de nederste blir med|Legge bollene tettere på begge brettene|Åpne ovnsdøra ofte så lufta blir byttet # Med to brett stopper det øverste strålene fra taket. Varmluft går rundt begge. # Hva står i veien for hva?
5 # Hvorfor blir maten varmere i en trykkoker, der dampen ikke slipper ut? # Vannet kan bli varmere enn 100 °C der # Dampen gjør at vannet fryser saktere|Plata blir varmere når lokket sitter fast|Maten blir presset sammen til den er mør # Når trykket er høyt, må vannet være varmere før det koker. Da blir maten fortere mør. # Hva skjer med kokepunktet når dampen presser på?`,
  P: `1 # Varme går fra det varme til det kalde # Kulde går fra det kalde til det varme
1 # Metall leder varme bedre enn tre # Tre leder varme bedre enn metall
2 # Kokende vann er 100 °C selv om du skrur opp plata # Vannet blir varmere jo høyere du skrur plata
2 # Like store biter blir ferdige samtidig # Store og små biter trenger like lang tid
3 # En våt gryteklut leder varme inn i hånda # En våt gryteklut beskytter bedre enn en tørr
3 # Varm luft og varmt vann stiger # Varm luft og varmt vann synker
3 # Maten må være tørr for å bli brun # Maten blir brunest når den er våt
4 # Mikrobølger varmer ujevnt, så maten bør røres # Mikrobølger varmer alltid maten jevnt innenfra
4 # Stråling varmer uten å berøre maten # Alt som blir varmt, må ligge inntil noe varmt
5 # Lokk på kjelen gjør at vi bruker mindre strøm # Lokk på kjelen gjør at maten bruker lengre tid`,
  B: `1 # ledning # varme som går mellom ting som berører hverandre
1 # stråling # varme som går gjennom lufta uten berøring
2 # strømning # varmt vann eller luft som flytter seg
2 # varmluft # ovn med vifte som blåser varm luft rundt
3 # bruning # maten blir brun og får stekesmak
3 # kokepunkt # temperaturen der vann blir til damp
4 # ettervarme # varmen som er igjen når plata er skrudd av
4 # å isolere # å holde varmen inne eller ute`,
  K: `2 # Sorter etter hvor fort de blir møre i kokende vann, den **raskeste først**. # små potetterninger|halve poteter|hele, store poteter # Jo mindre bit, jo kortere vei for varmen. # Hvor er veien inn til midten kortest?
3 # Hvordan kommer varmen fra plata og inn i en potet i kokende vann? # Plata blir varm|Bunnen i kjelen blir varm|Vannet blir varmt og stiger|Skallet på poteten blir varmt|Midten av poteten blir varm # Først ledning, så strømning i vannet, så ledning innover i poteten. # Følg varmen fra plata og inn.
4 # Du skal steke en biff med fin skorpe. Sett stegene i rekkefølge. # Tørk kjøttet med papir|Varm panna godt|Legg i kjøttet og la det ligge i ro|Snu når det slipper panna|La kjøttet hvile på fjøla før du skjærer # Tørt kjøtt og varm panne gir brun skorpe. Når kjøttet hviler, blir safta igjen inni. # Hva må gjøres før kjøttet møter panna?`,
  Y: `1 # Når egget steker i panna, går varmen ved [ledning|stråling|strømning]. Panna er av [metall|tre|plast], som leder varme godt.
2 # Når vannet i kjelen blir varmt, [stiger|synker|fryser] det. Kaldt vann [synker|stiger] ned mot bunnen. Slik strømmer vannet rundt.
3 # Vann koker ved [100|140|200] °C, men bruning begynner ved omtrent [140|100|37] °C. Derfor blir [stekt|kokt] potet brun.
4 # Med varmluft stiller vi ovnen litt [lavere|høyere], fordi lufta [beveger seg|står stille] og gir varmen fortere fra seg.
5 # En stor stek bør stekes på [moderat|svært høy] varme, så [midten|skorpa] rekker å bli ferdig før [skorpa|midten] blir svidd.`,
  X: [[1.3, 1, 3, ovnQ], [1.2, 1, 4, kokSim], [1.1, 1, 4, bitQ]],
  rask: `Varme i panna under egget # ledning # stråling|strømning|gjæring
Varmen fra sola # stråling # ledning|strømning|frysing
Vann som bobler rundt # strømning # ledning|stråling|tining
Vann koker ved # 100 °C # 75 °C|140 °C|200 °C
Maten blir brun fra ca. # 140 °C # 60 °C|80 °C|100 °C
Vifte i ovnen # varmluft # grill|undervarme|damp
Leder varme godt # metall # tre|plast|ull
Leder varme dårlig # tre # jern|stål|kobber
Fort mør # små biter # store biter|hele poteter|frossent
Holder på dampen # lokk # sil|rist|dørslag
Aldri i mikroen # metall # glass|porselen|vann
Varme fra glør # stråling # ledning|strømning|koking`
});

/* ============================== BAKST: GJÆR, BAKEPULVER OG GLUTEN ============================== */
/* Deigen skal bli dobbelt så stor: finn tiden eller temperaturen i modellen */
const heveSim = (r, n) => {
  const stor = o => SIM.hevedeig.verdi(o).ganger, ok = o => stor(o) >= 1.9 && stor(o) <= 2.2;
  if (n < 3 || r.sjanse(.5)) { const temp = r.av([20, 22, 25, 28, 30, 33]), g = []; for (let m = 5; m <= 180 && !(g.length && !ok({ temp, min: m })); m += 5) if (ok({ temp, min: m })) g.push(m); const m = g.find(m => stor({ temp, min: m }) >= 2); return { type: "sim", sp: `Deigen står i **${temp} °C**. Dra i tiden til den er **dobbelt så stor** (1,9–2,2 ganger).`, sim: "hevedeig", start: { temp, min: r.av([5, 10]) }, vis: ["min"], maal: { ganger: [1.9, 2.2], min: [g[0], g[g.length - 1]] }, riktige: { min: m }, losning: `I denne modellen er deigen dobbelt så stor etter omtrent ${m} minutter ved ${temp} °C. ${temp < 25 ? "Det er litt kjølig, så gjæren trenger god tid." : "Gjæren liker varmen, så det går ganske fort."} Står deigen altfor lenge, faller den sammen igjen.`, hint: "Begynn med kort tid, og stopp når deigen når den blå streken som heter «dobbelt»." }; }
  const min = r.av([45, 60, 90]), g = []; for (let t = 10; t <= 36; t++) if (ok({ temp: t, min })) g.push(t); const t = g.find(t => stor({ temp: t, min }) >= 2); return { type: "sim", sp: `Du har bare **${min} minutter** på å heve deigen. Dra i temperaturen til den blir **dobbelt så stor** (1,9–2,2 ganger).`, sim: "hevedeig", start: { temp: 5, min }, vis: ["temp"], maal: { ganger: [1.9, 2.2] }, riktige: { temp: t }, losning: `Ved omtrent ${t} °C rekker deigen det på ${min} minutter i denne modellen. Er det kaldere, går det saktere. Over omtrent 50 °C dør gjæren, og da skjer det ingenting.`, hint: "Lunkent er best. Iskaldt går sakte, og varmt vann dreper gjæren." };
};
/* Når er brødene ferdige? */
const bakeTid = (r, n) => {
  const s = 60 * r.hel(9, 14) + 5 * r.hel(0, 11), l = n < 3 ? [["eltes", r.av([10, 15])], ["heves", r.av([45, 60])], ["stekes", r.av([10, 15, 20])]] : [["eltes", r.av([10, 15])], ["heves", r.av([45, 60, 75])], ["formes", r.av([10, 15])], ["etterheves", r.av([20, 25, 30])], ["stekes", r.av([15, 20, 35, 40])]], sum = l.reduce((a, x) => a + x[1], 0), T1 = ["Hva", "Minutter"];
  if (n < 5) return { type: "klokke", sp: `Du begynner klokka **${kl(s)}**. Når er bakverket ferdig stekt?`, fig: F.tabell([T1, ...l.map(x => ["Deigen " + x[0], String(x[1])])]), svar: [Math.floor((s + sum) / 60), (s + sum) % 60], losning: `${l.map(x => x[1]).join(" + ")} = ${sum} minutter${sum >= 60 ? `, altså ${Math.floor(sum / 60)} t${sum % 60 ? ` ${sum % 60} min` : ""}` : ""}. ${kl(s)} pluss det blir **${kl(s + sum)}**.`, hint: "Legg sammen alle minuttene først. 60 minutter er én time." };
  return { type: "klokke", sp: `Bakverket skal være ferdig stekt klokka **${kl(s + sum)}**. Når må du begynne å elte?`, fig: F.tabell([T1, ...l.map(x => ["Deigen " + x[0], String(x[1])])]), svar: [Math.floor(s / 60), s % 60], losning: `${l.map(x => x[1]).join(" + ")} = ${sum} minutter, altså ${Math.floor(sum / 60)} t${sum % 60 ? ` ${sum % 60} min` : ""}. Regn bakover fra ${kl(s + sum)}: Du må begynne klokka **${kl(s)}**.`, hint: "Legg sammen alle minuttene, og gå bakover fra klokkeslettet." };
};
/* Bilder av stegene i brødbaksten i riktig rekkefølge */
const deigRekke = (r, n) => { const T = F.bildestegtekst("deigsteg").map(x => x[0]), i = r.trekk([0, 1, 2, 3, 4, 5], n < 3 ? 4 : 6).sort((a, b) => a - b); return { type: "rekke", sp: "Sett bildene i den rekkefølgen du gjør det når du baker med gjær.", svar: i.map(k => ({ f: F.bildesteg("deigsteg", k + 1, { b: 110, nr: false }), t: "" })), losning: `Riktig rekkefølge: ${i.map(k => T[k]).join(" → ")}. Deigen hever to ganger: først i bollen, og så en gang til etter at du har formet den.`, hint: "Det må blandes før det kan eltes, og formes før det stekes." }; };
FIG.klem = () => rad([[F.rett("brod", { b: 130 }), "holder på gassen"], [F.mat("flatbrod", { b: 130 }), "ingen gass"]], 140);
FIG.gluten2 = () => F.bilde("gluten", { navn: ["for", "etter"] });
FIG.heveforsok = () => F.tabell([["Glass med gjær, sukker og vann", "Skum etter 15 min"], ["A: 5 °C", "0,5 cm"], ["B: 37 °C", "6 cm"], ["C: 70 °C", "0 cm"]]);
lag({
  id: "mh6-bakst", kap: "Varme og trygghet", navn: "Luft i baksten", ikon: "🍞", om: "Gjær, bakepulver og gluten: derfor hever deigen.",
  forklar: () => [
    { t: "Klem på en skive nybakt brød. Den er full av hull! Så klem på et flatbrød. Ingen hull. Brødet trenger tre ting for å bli luftig:\n\n1. noe som lager **gass**\n2. et **nett** som holder på gassen\n3. **varme** som gjør alt fast til slutt", f: rad([[F.rett("brod", { b: 130 }), "luftig"], [F.mat("flatbrod", { b: 130 }), "flatt"]], 140) },
    { t: "**Nettet** heter **gluten**. Det blir til når hvetemel møter vann og du elter. Trykk på bildene. Hvete har mest av det. Rug og bygg har litt, men nettet blir svakere. Derfor blander vi ofte hvetemel i grove brød.", f: F.bilde("gluten", { utforsk: { for: ["før elting", "Proteinene i melet ligger som korte, løse tråder."], etter: ["etter elting", "Nå henger trådene sammen i et seigt nett. Deigen er glatt og strekker seg."], luft: ["med gass", "Nettet blåser seg opp som mange små ballonger, og gassen blir værende."] } }) },
    { t: "**Gassen** lager gjæren. Gjær er en bitte liten **sopp**. Den spiser sukker fra melet og slipper ut karbondioksid. Dra i **temperaturen**. Prøv 5 °C, 35 °C og 55 °C. Når hever deigen best, og når hever den ikke i det hele tatt?", f: F.sim("hevedeig", { temp: 20, min: 60 }) },
    { t: "Derfor skal vannet være **lunkent**, rundt 37 °C. Drypp litt på håndleddet: Det skal verken kjennes varmt eller kaldt. Er vannet over omtrent 50 °C, dør gjæren, og da hjelper det ikke å vente. Kaldt vann går også fint. Da tar det bare lengre tid.", f: rad([[F.mat("gjaer", { b: 104 }), "gjær"], [F.redskap("steketermometer", { b: 104 }), "omtrent 37 °C"]], 114) },
    { t: "Slik går det til fra mel til brød. Deigen hever **to ganger**. Først i bollen til den er dobbelt så stor. Når du former den, presser du ut mye av gassen, så den må få heve litt til på brettet. I ovnen utvider gassen seg enda mer, og så blir nettet og stivelsen fast.", f: F.bilde("deigsteg", { navn: true }) },
    { t: "**Bakepulver** er en snarvei uten gjær. Det er natron, noe surt og litt stivelse. Når det blir vått og varmt, bruser det. Derfor skal røra i ovnen **med en gang**, og du skal røre **så lite som mulig**. Rører du lenge, lager du et seigt glutennett, og muffinsene blir harde.", f: rad([[F.mat("bakepulver", { b: 104 }), "bakepulver"], [F.rett("muffins", { b: 130 }), "muffins"]], 130) },
    { t: "Det finnes fire måter å få luft i baksten på. Trykk og sammenlign.", f: F.bilde("heving", { utforsk: { gjaer: ["gjær", "Lager gass sakte og gir god smak. Brød, boller og pizza."], bakepulver: ["bakepulver", "Lager gass fort. Muffins, vafler og scones."], pisket: ["pisket luft", "Egg og sukker piskes til skum fullt av luft. Sukkerbrød."], damp: ["damp", "Vannet blir til damp i en varm ovn og blåser opp skallet. Vannbakkels og pitabrød."] } }) },
    { t: "Er deigen ferdig hevet? Trykk en finger forsiktig ned i den. Fyller gropen seg **sakte**, er den klar. Spretter den rett ut, trenger den mer tid. Faller deigen sammen, har den hevet for lenge." },
    { t: "Nå skal du bake! Kjenn på deigen før og etter eltingen. Først river den seg, og til slutt kan du strekke den tynt uten at den ryker. Det er glutennettet du kjenner.", f: F.oppskrift({ tittel: "Halvgrove rundstykker", porsjoner: 12, enhet: "rundstykker", tid: "2 ½ time", ovn: "225 grader", voksen: "ved ovnen", bilde: F.mat("rundstykke", { b: 130 }), ting: [[4, "dl", "lunkent vann"], [0.5, "", "pakke gjær"], [1, "ts", "salt"], [1, "ss", "rapsolje"], [3, "dl", "sammalt hvetemel"], [7, "dl", "hvetemel"]], utstyr: ["bakebolle", "desilitermål", "stekebrett", "bakepapir", "kjøkkenhåndkle"], steg: ["Rør gjæren ut i lunkent vann. Ha i olje, salt og alt det sammalte melet.", "Bland inn hvetemelet, men spar litt til utbakingen.", "Elt for hånd i 10–15 minutter, til deigen er glatt og slipper bollen.", "Legg et håndkle over. La deigen heve til den er dobbelt så stor, omtrent én time.", "Form 12 runde emner. Sett dem på bakepapir, og la dem etterheve i 30 minutter under håndkleet.", "Sett ovnen på 225 grader når de har hevet i et kvarter.", "Stek midt i ovnen i 12–15 minutter. De er ferdige når det låter hult når du banker på undersiden."], tips: "Tåler noen ikke gluten, trenger dere en egen glutenfri melblanding og oppskriften som hører til den. Rundstykkene er fine å fryse." }) }
  ],
  I: [{ b: "heving", d: `1 # gjaer # gjær # er en sopp som lager gass sakte og gir brødet smak
1 # bakepulver # bakepulver # bruser fort når det blir vått og varmt
2 # pisket # pisket luft # er luft som er slått inn i egg med en visp
3 # damp # damp # er vann som koker inni deigen og blåser den opp`, ikke: ["tall"] }, { b: "deigsteg", n: [1, 5], hv: "Hvilket bilde viser", o: { nr: false }, d: `1 # blande # blandingen # er steget der mel, vann og gjær møtes
1 # elte # eltingen # er steget der glutennettet blir sterkt
1 # heve # den første hevingen # er steget der deigen blir dobbelt så stor i bollen
2 # forme # formingen # er steget der deigen deles i emner
2 # etterheve # etterhevingen # er steget der emnene får luft igjen på brettet
1 # stek # stekingen # er steget der brødet blir fast og får skorpe` }, { b: "gluten", n: [3, 5], sp: "Hvilken deig viser bildet med spørsmålstegnet?", d: `3 # for # deigen før elting # har korte og løse tråder
3 # etter # deigen etter elting # har et seigt nett som strekker seg
3 # luft # deigen etter heving # har et nett som er blåst opp av gass`, ikke: ["tall", "gjor"] }],
  S: [{ n: [1, 5], sp: "Har dette melet gluten eller ikke?", k: ["Har gluten", "Uten gluten"], hint: "Gluten finnes i hvete, rug og bygg. Spelt er en slags hvete.", t: `0 # hvetemel # Hvete har mest gluten av alle. # mat:hvetemel
0 # sammalt hvete # Hele hvetekornet er malt. # mat:sammalt
0 # rugmel # # mat:rugmel
0 # byggmel
0 # speltmel # Spelt er en gammel slags hvete.
1 # maismel # Tortillaer av bare mais er uten gluten.
1 # rismel
1 # potetmel # Poteter er ikke korn, og har ikke gluten.
1 # mandelmel
1 # bokhvetemel # Bokhvete er ikke hvete, selv om navnet ligner.
1 # kikertmel` }, { n: [1, 5], sp: "Hva bruker vi vanligvis for å få luft i dette?", k: ["Gjær", "Bakepulver"], hint: "Skal deigen stå og heve lenge, er det gjær.", t: `0 # boller # # rett:boller
0 # pizzabunn # # rett:pizza
0 # rundstykker # # mat:rundstykke
0 # loff # # mat:loff
0 # naan # # mat:naan
1 # muffins # # rett:muffins
1 # vafler # # rett:vafler
1 # scones # Scones skal i ovnen med en gang.
1 # amerikanske pannekaker
1 # sjokoladekake i langpanne` }],
  Q: `1 # Hva er gjær? # En bitte liten sopp # Et slags mel av korn|Et krydder som gjør brødet søtt|Et salt som bruser i vann # Gjær er levende. Den spiser sukker og lager gass. # Den er i slekt med muggsopp og kantarell. # mat:gjaer
1 # Hva lager hullene i brødet? # Gass fra gjæren # Små biter av luft i melposen|Salt som smelter i ovnen|Vann som renner ut under steking # Gjæren lager karbondioksid, og gassen blir fanget i deigen. # Hva slipper gjæren ut når den spiser sukker?
1 # Hvor varmt bør vannet være når du blander ut gjæren? # lunkent # kokende~Da dør gjæren.|så varmt at det svir på hånda|frosset til is # Rundt 37 °C er gjæren mest i gang. # Omtrent som huden din.
1 # Hvorfor legger vi et håndkle over deigen når den hever? # Så den ikke tørker # Så gjæren ikke får se lyset|Så gassen blir varm og farlig|Så deigen ikke lukter gjær # En tørr skorpe på deigen gjør det vanskelig for den å vokse. # Hva skjer med en deig som står åpen i tørr luft?
1 # Hvor stor skal deigen bli før du former den? # omtrent dobbelt så stor # akkurat like stor som før|ti ganger så stor|halvparten så stor # Når den er dobbelt så stor, er det passe med gass i den. # Tenk på ordet «heve».
1 # Hvilken av disse bakes **uten** noe som hever? # flatbrød # boller|muffins|loff # Flatbrød er kjevlet tynt og stekt tørt. # Hvilken er helt flat? # mat:hvetemel
2 # Hva er gluten? # Et seigt nett av protein i deigen # Et sukker som gjæren spiser opp|En gass som gjør brødet lett|Et fett som smører langpanna # Nettet strekker seg når gassen presser på, slik gummien i en ballong gjør. # Hva kjenner du når du strekker en deig?
2 # Hvorfor elter vi gjærdeig? # For å lage et sterkt glutennett # For å knuse gjæren til mindre biter|For å få ut alt vannet av melet|For å kjøle ned deigen # Når du elter, henger proteinene seg sammen. Da holder deigen på gassen. # Hva skjer med de løse trådene i melet?
2 # Hva skjer hvis vannet er 70 °C når du blander i gjæren? # Gjæren dør, og deigen hever ikke # Deigen hever dobbelt så fort~Varmere er bedre bare til en viss grense.|Melet blir til saus med en gang, men hever|Gjæren blir til bakepulver # Over omtrent 50 °C dør gjæren. # Er gjær levende?
2 # Hvorfor skal muffinsrøra røres så lite som mulig? # Ellers blir muffinsene seige # Ellers blir bakepulveret giftig|Ellers blir røra for kald til å stekes|Ellers forsvinner sukkeret ut av røra # Mye røring lager et sterkt glutennett. Det er bra i brød, men ikke i kake. # Hva lager vi når vi elter hvetemel? # rett:muffins
2 # Hva må til for at bakepulver skal lage gass? # vann og varme # mørke og kulde|en times hviletid|gjær og salt # Bakepulver er tørt i boksen. Når det blir vått og varmt, begynner det å bruse. # Hvorfor bruser det ikke i boksen?
2 # Hvorfor hever vi rundstykkene en gang til etter at vi har formet dem? # Vi presser ut gass når vi former dem # De må bli kalde før de kan stekes|Saltet trenger lengre tid enn melet|Det gjør at de får sprøere bunn # Etterhevingen fyller dem med ny gass, så de blir luftige. # Hva skjer med boblene når du klemmer på deigen?
3 # Tabellen viser et forsøk med gjær. Hva forteller glass C? # At gjæren ikke tåler 70 °C # At gjæren trenger mer sukker i varmt vann|At 70 °C er best når du har dårlig tid|At skummet er blitt til damp # Glass C ble uten skum fordi varmen drepte gjæren. # Sammenlign B og C. Hva er forskjellen? # heveforsok
3 # Du skal bake med **bare rugmel**. Hva må du regne med? # Brødet blir tettere enn et hvetebrød # Deigen hever dobbelt så mye|Brødet blir helt uten smak|Gjæren dør av rugmelet # Rug lager et svakt nett, så mye av gassen slipper ut. # Hvor sterkt er glutennettet i rug?
3 # Hvorfor blander mange hvetemel i grove brød? # Hvetemel har mest gluten # Hvetemel har mest fiber|Grovt mel kan ikke stekes alene|Hvetemel smaker søtt av honning # Gluten holder på gassen, og brødet blir luftigere. # Hva holder på gassen?
3 # Du bruker kaldt vann i deigen og setter den i kjøleskapet over natta. Hva skjer? # Den hever sakte og får mer smak # Den hever ikke i det hele tatt|Den blir sur og må kastes|Den hever fortere enn i et varmt rom # Gjæren jobber sakte i kulda. Dette kalles kaldheving. # Hva gjør kulde med farten til gjæren?
3 # En oppskrift med **natron** har alltid noe surt i seg. Hvorfor? # Natron trenger syre for å lage gass # Syren tar bort fargen på natron|Natron er for søtt alene|Syren dreper natron før steking # Kefir, yoghurt eller sitronsaft får natron til å bruse. Bakepulver har syren i seg fra før. # Hva skjer når du blander natron og eddik?
3 # Hva skjer med gassen når brødet kommer i den varme ovnen? # Den utvider seg # Den blir til vann|Den forsvinner før brødet er varmt|Den blir til gluten # Varm gass tar større plass. Derfor vokser brødet de første minuttene. # Hva skjer med en ballong i sola?
3 # Hvilke av disse hjelper gjæren? # lunkent vann|litt sukker|god tid # kokende melk|en iskald fryser # Gjæren er levende. Den vil ha det lunkent, og den trenger mat og tid. # Hva ville du selv likt?
4 # Boksen med bakepulver sto åpen på et fuktig kjøkken i månedsvis. Kaken ble flat. Hvorfor? # Bakepulveret hadde brukt opp gassen sin # Bakepulveret var blitt til gjær|Kaken hadde fått for mye luft|Fukten hadde gjort bakepulveret for sterkt # Fuktigheten satte i gang brusingen i boksen. Lukk boksen godt, og hold den tørr. # Hva setter i gang bakepulver?
4 # Deigen har hevet i fire timer i et varmt rom og har falt sammen. Hva har skjedd? # Nettet ble strukket for langt og røk # Gjæren sovnet fordi det var for varmt|Melet har trukket til seg for lite vann|Den har fått for mye salt av å vente # En deig som hever for lenge, mister gassen. Elt den litt, og la den heve på nytt i kortere tid. # Tenk på en ballong som blir blåst opp for mye.
4 # Lea skal bake til en venn med cøliaki, og har kjøpt vanlig hvetemel. Hva må Lea gjøre? # Bruke mel uten gluten og rene redskaper # Bruke bare halvparten av hvetemelet|Steke brødet ekstra lenge, så glutenet brenner bort~Gluten tåler steking.|Bruke bakepulver i stedet for gjær # Den som har cøliaki, tåler ikke gluten i det hele tatt. Selv smuler på fjøla kan være for mye. # Forsvinner gluten når det blir varmt?
4 # Hvorfor blir brødet lett smuldrete og flatt hvis du glemmer å elte? # Nettet er for svakt til å holde på gassen # Gjæren får ikke nok lys til å lage gass|Ovnen klarer ikke å varme en uelta deig|Melet blir værende tørt uansett hvor mye vann du bruker # Gjæren lager gass likevel, men den siver ut. # Er det gassen eller nettet som mangler?
4 # Rundstykkene er mørke utenpå og klissete inni. Hva var feil? # Ovnen var for varm, og tiden for kort # Deigen hadde hevet for lite og var for tørr|Det var for mye gjær i forhold til saltet|De hadde stått for lenge på rist etterpå # Skorpa ble ferdig før varmen kom inn til midten. Prøv lavere varme og litt lengre tid. # Hvilken vei går varmen?
5 # En oppskrift på 1 kg mel sier 1 pakke gjær og én times heving. Aksel bruker ¼ pakke gjær. Hva må til for at deigen likevel skal heve? # Mye lengre tid # Mye mer salt|Varmere vann, helst over 60 °C|Kortere tid, men sterkere ovn # Mindre gjær lager gass saktere, men den formerer seg og blir ferdig til slutt. Mange bakere gjør det med vilje, for det gir god smak. # Hva kan erstatte mange små arbeidere?
5 # Hvorfor ville det blitt et dårlig brød hvis glutennettet var hardt som plast? # Det ville ikke gitt etter når gassen presser på # Gjæren ville ikke fått noe sukker å spise|Plast slipper gassen lettere gjennom enn deig|Ovnen kan ikke varme noe som er hardt # Nettet må både holde på gassen og strekke seg. Begge deler må til. # Hva må en ballong kunne?
5 # Du vil finne ut om sukker får gjæren til å heve fortere. Hvilket forsøk er rettferdig? # To like glass, der bare sukkeret er forskjellig # To glass med ulik gjær og ulikt sukker|Ett glass med sukker i kjøleskapet, ett uten på benken|Ett glass med sukker, og så gjette på det andre # Alt annet må være likt: gjær, vann, temperatur og tid. Da vet du at det er sukkeret som gjør forskjellen. # Hvor mange ting kan du endre om gangen?
5 # Pitabrød er flate når de settes i ovnen, men blir hule som en lomme. Hva gjør det? # Damp som blir til i en svært varm ovn # Bakepulver som er lagt inn i midten|En skje som bakeren trekker ut til slutt|Gjær som spiser opp hele midten # På sterk varme koker vannet i deigen med en gang, og dampen skiller topp og bunn. # Hva blir vann til når det koker? # mat:pita
5 # Hvorfor er en vekt sikrere enn desilitermål når du baker brød? # Mel kan være løst eller pakket i målet # Vekta passer på at gjæren er fersk|Mel veier mindre når det er i en bolle|Et desilitermål virker bare til vann # En pakket desiliter kan ha mye mer mel enn en løs. Da blir deigen tørr. # Kan én desiliter mel veie forskjellig?`,
  P: `1 # Gjær er levende # Gjær er et slags salt
1 # Gjæren dør i kokende vann # Jo varmere vannet er, jo bedre hever deigen
2 # Hvetemel har mye gluten # Potetmel har mye gluten
2 # Røre med bakepulver skal stekes med en gang # Røre med bakepulver må heve i en time først
2 # Elting gjør glutennettet sterkt # Elting fjerner gluten fra melet
3 # Deig kan heve i kjøleskapet, bare saktere # Deig hever bare hvis rommet er veldig varmt
3 # Muffinsrøre skal røres så lite som mulig # Muffins blir mykere jo lenger du rører
3 # Bakepulver har allerede syre i seg # Bakepulver virker bare hvis du har i kefir
4 # Gluten tåler steking og blir ikke borte i ovnen # Gluten forsvinner når brødet stekes
4 # En deig kan heve for lenge # En deig blir bare bedre jo lenger den hever
5 # Gjæren lager gassen, og glutennettet holder på den # Gluten lager gassen, og gjæren holder på den`,
  B: `1 # heve # deigen vokser fordi den fylles av gass
1 # elte # kna deigen til den blir glatt og seig
1 # gjær # en liten sopp som lager gass i deigen
2 # gluten # et seigt nett av protein i hvetedeig
2 # bakepulver # et hevemiddel som bruser når det blir vått og varmt
2 # emne # en bit deig som er klar til å formes
3 # etterheve # den siste hevingen, etter at brødene er formet
3 # natron # et hevemiddel som trenger noe surt
4 # kaldheving # lang heving i kjøleskapet
4 # karbondioksid # gassen som gjæren lager`,
  K: `1 # Slik baker du boller. Sett stegene i rekkefølge. # Bland alt i bollen|Elt deigen glatt|La deigen heve|Form bollene|Stek i ovnen # Deigen må eltes før den hever, og formes før den stekes. # Hva må gjøres før deigen kan heve?
2 # Hva skjer i en gjærdeig? Begynn med det første. # Gjæren spiser sukker|Gjæren lager gass|Gassen blir fanget i nettet|Deigen vokser # Uten nettet ville gassen bare sivet ut. # Gjæren må spise først.
4 # Hva skjer med rundstykket i ovnen? # Gassen inni blir varm og utvider seg|Rundstykket vokser det siste lille stykket|Nettet og stivelsen stivner|Skorpa blir brun # Skorpa blir brun til slutt, når overflaten er tørr og over 140 °C. # Kan det vokse etter at det er blitt fast?`,
  Y: `1 # Gjæren vil ha [lunkent|kokende|iskaldt] vann. Den spiser [sukker|salt|vann] og lager gass.
2 # Når vi [elter|steker|kjøler] deigen, blir glutennettet sterkt. Det holder på [gassen|saltet|varmen] fra gjæren.
3 # Bakepulver bruser når det blir [vått og varmt|kaldt og tørt]. Derfor skal røra stekes [med en gang|dagen etter].
4 # Hvetemel har [mye|lite] gluten, og rugmel gir et [svakere|sterkere] nett. Derfor blir et rent rugbrød [tettere|luftigere].
5 # Lite gjær og [lang|kort] tid gir mye smak. Kulde gjør at gjæren arbeider [saktere|fortere], men den [lever|dør].`,
  X: [[1.3, 1, 5, heveSim], [1.3, 1, 5, bakeTid], [1, 1, 3, deigRekke]],
  rask: `Lager gass i brød # gjær # salt|gluten|smør
Nettet i deigen # gluten # gjær|stivelse|fiber
Mel uten gluten # rismel # rugmel|byggmel|speltmel
Mel med gluten # rugmel # maismel|rismel|potetmel
Kna deigen # elte # heve|sikte|pensle
Deigen vokser # heve # elte|kjevle|sikte
Gjær liker best # lunkent # kokende|frost|iskaldt
Dreper gjæren # kokende vann # kaldt vann|sukker|mel
Hever muffins # bakepulver # gluten|salt|vann
Trenger noe surt # natron # gjær|salt|mel
Gass fra gjæren # karbondioksid # oksygen|damp|helium
Siste heving # etterheving # elting|steking|sikting`
});

/* ============================== SAUS OG SUPPE ============================== */
/* Hvor mye mel trengs? 3 ss mel og 2 ss smør til 5 dl melk */
const sausQ = (r, n) => {
  const k = r.av(n < 3 ? [2, 3, 4] : [.5, 1.5, 2, 2.5, 3]), hva = r.av([["hvetemel", 3], ["smør", 2]]), dl = 5 * k, svar = hva[1] * k;
  if (n > 3 && r.sjanse(.5)) return { type: "tall", sp: `Du har ${mg(hva[1] * k)} ss ${hva[0]} i kjelen. Hvor mange desiliter melk skal du ha i for at sausen blir like tykk som i oppskriften?`, fig: F.tabell([["Hvit saus", ""], ["smør", "2 ss"], ["hvetemel", "3 ss"], ["melk", "5 dl"]]), svar: dl, enhet: "dl", losning: `${mg(svar)} ss er ${tall(k)} ganger så mye som ${hva[1]} ss. Da trengs ${tall(k)} · 5 = **${tall(dl)} dl** melk.`, hint: `Hvor mange ganger så mye er det som de ${hva[1]} spiseskjeene i oppskriften?` };
  return { type: "tall", sp: `Du skal lage saus av **${tall(dl)} dl** melk. Hvor mange spiseskjeer ${hva[0]} trenger du?`, fig: F.tabell([["Hvit saus", ""], ["smør", "2 ss"], ["hvetemel", "3 ss"], ["melk", "5 dl"]]), svar, enhet: "ss", hvis: { [tall(hva[1])]: "Det er til 5 dl melk. Hvor mye melk har du nå?" }, losning: `${tall(dl)} dl er ${tall(k)} ganger 5 dl. Da trengs ${tall(k)} · ${hva[1]} = **${mg(svar)} ss** ${hva[0]}.`, hint: "Hvor mange ganger 5 desiliter er det?" };
};
/* Bilder av stegene i riktig rekkefølge */
const stegRekke = (r, n) => { const [id, navn, slutt] = r.av([["sausesteg", "hvit saus", "Smøret må smelte før melet kan røres inn, og melken kommer litt om gangen."], ["suppesteg", "grønnsakssuppe", "Løken freses først, for da blir den søt og mild. Suppa kjøres glatt til slutt, når alt er mørt."]]), T = F.bildestegtekst(id).map(x => x[0]), i = r.trekk([0, 1, 2, 3, 4, 5], n < 3 ? 4 : 6).sort((a, b) => a - b); return { type: "rekke", sp: `Du lager ${navn}. Sett bildene i riktig rekkefølge.`, svar: i.map(k => ({ f: F.bildesteg(id, k + 1, { b: 110, nr: false }), t: "" })), losning: `Riktig rekkefølge: ${i.map(k => T[k]).join(" → ")}. ${slutt}`, hint: "Finn det første og det siste bildet først." }; };
/* Redd sausen */
const REDD = [["Sausen har klumper", "Hell den gjennom en sil", "Klumpene blir igjen i sila. En rask runde med stavmikser hjelper også."], ["Sausen er altfor tykk", "Spe med litt melk og visp", "Mer væske gir stivelsen mer å binde, og sausen blir tynnere."], ["Sausen er for tynn", "La den småkoke uten lokk", "Vannet damper bort, og sausen tykner. Du kan også ha i litt mel som er rørt ut i kaldt vann."], ["Sausen smaker rått mel", "La den småkoke i noen minutter til", "Melsmaken blir borte når stivelsen har kokt ferdig, omtrent fem minutter."], ["Suppa er for salt", "Ha i mer vann og grønnsaker", "Saltet blir ikke borte, men det blir fordelt på mer suppe."], ["Suppa er for sur av tomatene", "Smak til med litt sukker eller fløte", "Sødme og fett demper syren."], ["Suppa smaker for lite", "Ha i en klype salt eller litt sitron", "Salt løfter smaken, og syre gjør den friskere. Litt om gangen!"], ["Sausen har svidd seg fast i bunnen", "Hell den over i en ny kjele uten å skrape", "Da blir det svidde igjen i den gamle kjelen."]];
/* Råd som også ville hjulpet litt, skal ikke stå som gale svar */
const REDDX = [[1], [4, 5], [3], [2], [1, 5], [1, 4], [2, 3, 5], []];
const reddQ = (r, n) => { const x = r.av(REDD), ix = REDDX[REDD.indexOf(x)], l = r.trekk(REDD, n < 3 ? 4 : 5); if (n > 1 && r.sjanse(.45)) return { type: "par", sp: "Hvordan redder du maten? Finn riktig råd til hvert problem.", par: l.map(y => [y[0], y[1]]), losning: l.map(y => `**${y[0]}:** ${y[2]}`).join("\n"), hint: "Er det for mye av noe, hjelper det ofte å ha i mer av noe annet." }; return { type: "valg", sp: `${x[0]}. Hva gjør du?`, svar: x[1], feil: r.trekk(REDD.filter((y, i) => y !== x && !ix.includes(i)), 3).map(y => y[1]), losning: x[2], hint: "Hva er det for mye eller for lite av?" }; };
FIG.sausen = () => F.bilde("sausesteg", { nr: false });
FIG.jevn12 = () => F.bilde("jevning", { navn: ["kaldt", "varm"] });
FIG.jevnforsok = () => F.tabell([["1 ss mel i 2 dl vann", "Resultat"], ["A: melet rett i kokende vann", "store klumper"], ["B: melet rørt ut i kaldt vann først", "jevn og tykk"], ["C: rørt i kaldt vann, ikke varmet", "tynn og hvit"]]);
lag({
  id: "mh6-saus", kap: "Varme og trygghet", navn: "Saus og suppe", ikon: "🥣", om: "Hvorfor mel gjør sausen tykk, og hvordan du unngår klumper.",
  forklar: () => [
    { t: "Melk er tynn. Mel er tørt. Kok dem sammen, så får du en tykk, blank saus. Hvordan går det til? Svaret er **stivelse**, små korn inni melet. Når de blir varme og våte, suger de til seg vann og blir store. Vi kaller det å **jevne** sausen.", f: rad([[F.mat("melk", { b: 104 }), "tynn"], [F.mat("hvetemel", { b: 104 }), "tørt"]], 114) },
    { t: "Trykk på de fire bildene, og følg stivelseskornene i forstørrelsesglasset.", f: F.bilde("jevning", { utforsk: { kaldt: ["rør ut i kaldt", "Kornene er små og harde. De flyter rundt hver for seg."], varm: ["varm opp og rør", "Ved omtrent 65 °C begynner de å suge vann. Rør hele tiden, så ingen legger seg på bunnen."], sveller: ["kornene sveller", "Nær kokepunktet blir de store og myke. Nå er det trangt mellom dem."], tykk: ["sausen er tykk", "Vannet er fanget mellom kornene, og sausen legger seg som et lag på skjeen."] } }) },
    { t: "Hvorfor blir det **klumper**? Heller du tørt mel rett i varm væske, blir det ytterste melet klissete med en gang. Det lager et skall rundt tørt mel inni. Slik unngår du det:\n\n· Rør melet ut i **kaldt** vann først, eller\n· bland melet med **smeltet smør**, så hvert korn får et tynt lag fett rundt seg.\n\nDa holder kornene seg fra hverandre til de blir varme." },
    { t: "Slik lages **hvit saus** (béchamelsaus). Husk tallene **2, 3 og 5**: 2 ss smør, 3 ss hvetemel og 5 dl melk. Ha i melken litt om gangen, og visp mellom hver gang. La sausen småkoke i omtrent 5 minutter, ellers smaker den mel.", f: F.bilde("sausesteg", { navn: true }) },
    { t: "Når du kan hvit saus, kan du mange sauser:\n\n· med revet ost: **ostesaus** til blomkål eller lasagne\n· med karri: **karrisaus** til fisk\n· med persille: **persillesaus**\n\nDu kan også jevne på andre måter: **Potetmel** gir en blank saus og skal bare så vidt koke opp. Moste **grønnsaker** gjør suppa tykk helt uten mel.", f: rad([[F.mat("hvitost", { b: 84 }), "ost"], [F.mat("karri", { b: 84 }), "karri"], [F.mat("persille", { b: 84 }), "persille"]], 92) },
    { t: "Suppe lages i seks steg. **Fres** løken i litt olje først. Å frese er å steke forsiktig uten at den blir brun, og da blir den mild og søt. Ha så i grønnsakene som trenger **lengst tid**, og de møre til slutt. Friske urter har du i når suppa er ferdig.", f: F.bilde("suppesteg", { navn: true }) },
    { t: "**Stavmikser** er skarp og kan sprute varm suppe. Ta kjelen av plata. Hold kniven **under overflaten** hele tiden før du slår den på. Trekk ut støpselet før du vasker den eller tar av noe. Gjør det sammen med en voksen til du er trygg på det.", f: F.redskap("stavmikser", { b: 130 }) },
    { t: "Gikk det galt? Nesten alt kan reddes:\n\n· **Klumper:** hell sausen gjennom en sil.\n· **For tykk:** spe med litt melk eller vann.\n· **For tynn:** la den småkoke uten lokk.\n· **For salt:** ha i mer vann og grønnsaker.\n· **Svidd:** hell over i en ny kjele uten å skrape i bunnen." },
    { t: "Lag en suppe som blir tykk helt uten mel. Smak på den før og etter at du har i sitron. Hva skjer?", f: F.oppskrift({ tittel: "Gulrotsuppe", porsjoner: 4, tid: "35 min", voksen: "ved komfyren og med stavmikseren", bilde: F.rett("suppe"), ting: [[1, "", "løk"], [6, "", "gulrøtter (ca. 500 g)"], [2, "", "poteter"], [1, "ss", "rapsolje"], [8, "dl", "vann"], [1, "", "terning grønnsaksbuljong"], [1, "dl", "fløte eller kokosmelk"], [1, "ss", "sitronsaft"]], utstyr: ["gryte", "skjærefjøl", "grønnsakskniv", "skreller", "sleiv", "stavmikser"], steg: ["Hakk løken. Skrell gulrøtter og poteter, og kutt dem i like store biter.", "Fres løken i oljen på middels varme i 5 minutter. Den skal bli blank, ikke brun.", "Ha i gulrøtter, poteter, vann og buljong. Kok opp.", "La det småkoke under lokk i 15–20 minutter, til alt er mørt.", "Ta gryta av plata, og kjør suppa glatt med stavmikser.", "Rør inn fløte og sitronsaft. Smak til med litt pepper. Smak før du salter, for det er salt i buljongen."], tips: "Grovt brød gjør det til et helt måltid. Kokosmelk passer for dem som ikke tåler melk. Les på buljongen: Noen har selleri i seg, og det er et allergen." }) }
  ],
  I: [{ b: "sausesteg", hv: "Hvilket bilde viser", o: { nr: false }, d: `1 # smor # smøret som smelter # er det første som skal i kjelen
1 # mel # melet som røres inn # får et lag fett rundt hvert korn
1 # melk # melken som spes # helles i litt om gangen mens du visper
2 # kok # småkokingen # tar bort melsmaken på omtrent fem minutter
2 # smak # smaksprøven # er steget der du har i salt, pepper eller ost` }, { b: "suppesteg", n: [1, 4], hv: "Hvilket bilde viser", o: { nr: false }, d: `1 # kutt # kuttingen # gjør at bitene blir møre samtidig
1 # fres # fresingen # gjør løken blank, mild og søt
2 # vann # kraften # er væsken grønnsakene skal koke i
2 # kok # småkokingen # gjør grønnsakene møre under lokk
2 # mos # stavmikseren # gjør suppa glatt og tykk uten mel` }, { b: "jevning", n: [2, 5], o: { nr: false }, d: `2 # kaldt # melet i kald væske # har små, harde korn som flyter hver for seg
3 # varm # oppvarmingen # får kornene til å begynne å suge vann
3 # sveller # kornene som har svellet # er store og myke og står tett
2 # tykk # den ferdige sausen # har vannet fanget mellom kornene`, ikke: ["navn"] }],
  S: [{ n: [1, 5], sp: "Gjør dette sausen eller suppa tykkere eller tynnere?", k: ["Tykkere", "Tynnere"], t: `0 # mel som er rørt ut i kaldt vann # Stivelsen suger vann og sveller. # mat:hvetemel
0 # å la den småkoke uten lokk # Vannet damper bort.
0 # potetmel rørt ut i kaldt vann
0 # moste poteter # Potet har mye stivelse. # mat:potet
0 # røde linser som koker ut # # mat:linser
0 # revet ost som smelter # # mat:hvitost
1 # mer melk # # mat:melk
1 # et par desiliter vann # # mat:vann
1 # mer kraft
1 # saft fra hermetiske tomater` }, { n: [2, 5], sp: "Gir dette klumper, eller blir sausen jevn?", k: ["Klumper", "Jevn saus"], t: `0 # Tørt mel rett i kokende melk # Utsiden av melet blir klissete med en gang.
0 # All melken i på en gang, uten å vispe # Melet rekker ikke å fordele seg.
0 # Mel drysset over varm suppe
0 # Potetmel rett i kokende saft
1 # Mel rørt inn i smeltet smør # Hvert korn får et tynt lag fett.
1 # Mel ristet med kaldt vann i et glass med lokk
1 # Melk spedd i litt om gangen mens du visper
1 # Potetmel rørt ut i kaldt vann først` }],
  Q: `1 # Hva gjør mel i en saus? # Gjør den tykk # Gjør den salt|Gjør den kald|Gjør den rød # Stivelsen i melet suger til seg vann og sveller. # Hva er forskjellen på melk og hvit saus?
1 # Hva er lurt å bruke for å få en jevn saus? # visp # brødkniv|dørslag|kjevle # Vispen skiller klumper og holder bunnen i bevegelse. # Hva rører best? # red:kasserolle
1 # Hva betyr det å **frese** løk? # Å steke den forsiktig uten at den blir brun # Å koke den i mye vann med lokk på|Å fryse den før den hakkes, så du slipper å gråte|Å blande den med is og salt # Da blir den skarpe løken mild og søt. # Løken skal bli blank.
1 # Hva skal først i kjelen når du lager hvit saus? # smør # melk|salt|ost # Smøret smeltes, og så røres melet inn i det. # Hva skal melet blandes med? # red:kasserolle
1 # Hvor må kniven på stavmikseren være når du slår den på? # Nede i suppa # Rett over overflaten|Halvveis oppe, så den får luft|Utenfor kjelen til den har full fart # Ellers spruter den varm suppe. # Hvor kan det ikke sprute? # red:stavmikser
1 # Hvilke av disse kan gjøre en suppe tykkere? # potet|linser # vann|eplejuice # Potet og linser har stivelse. Vann og juice gjør suppa tynnere. # Hva har stivelse i seg?
2 # Hvorfor blir det klumper når du heller tørt mel i kokende melk? # Utsiden av melet blir klissete først # Melk og mel kan aldri blandes|Melet blir for kaldt og fryser sammen|Melken trekker seg unna melet # Det blir et klissete skall rundt tørt mel, og vannet kommer ikke inn. # Hva skjer med det ytterste laget?
2 # Hvor lenge bør hvit saus småkoke? # omtrent 5 minutter # omtrent 5 sekunder|omtrent 50 minutter|den skal aldri koke # Da er stivelsen ferdig kokt, og melsmaken er borte. # Lenge nok til at melsmaken blir borte.
2 # Du skal lage suppe med gulrot, potet og spinat. Hva har du i sist? # spinaten # gulrøttene|potetene|alt må i samtidig # Spinat blir mør på under ett minutt. Harde grønnsaker trenger lengre tid. # Hva er mykest fra før?
2 # Hvorfor har vi i melken litt om gangen? # Da blir det lettere å vispe bort klumper # Da blir sausen mindre søt|Da slipper kjelen å bli varm|Da blir melken til fløte # Først blir det en tykk grøt som er lett å røre glatt. # Hvor lett er det å røre når det er lite væske?
2 # Hva kalles det å gjøre en saus tykk med mel? # å jevne # å sikte|å trekke|å glasere # Vi jevner med hvetemel, maisstivelse eller potetmel. # Ordet ligner på «jevn».
2 # Hva kjennetegner en saus jevnet med **potetmel**? # Den er blank og nesten gjennomsiktig # Den er brun og smaker stekt|Den blir hard som deig når den koker|Den må koke i en time # Potetmel rører du ut i kaldt vann. Så skal det bare så vidt koke opp. # Tenk på bærsuppe eller rød saus.
3 # Tabellen viser tre glass. Hvorfor ble C tynn? # Stivelsen må bli varm for å svelle # Det var for mye mel i det kalde vannet|Kaldt vann ødelegger melet|Melet i C var malt for fint # Kornene suger ikke vann før det er omtrent 65 °C. # Hva er forskjellen på B og C? # jevnforsok
3 # Suppa er for salt. Hva hjelper? # Mer vann og grønnsaker # Koke den lenger uten lokk~Da forsvinner vannet, og suppa blir enda saltere.|Mer buljong, så smaken jevner seg ut|Skumme av saltet med ei øse # Saltet blir fordelt på mer suppe. # Kan salt dampe bort?
3 # Hvorfor blir en suppe tykkere når den koker uten lokk? # Vannet damper bort # Grønnsakene vokser i varmen|Lufta blander seg inn i suppa|Saltet blir til stivelse # Dette heter å koke inn. Smaken blir også sterkere. # Hva ser du over kjelen?
3 # Du vil lage ostesaus. Når har du i osten? # Når den hvite sausen er ferdig kokt # Sammen med smøret, før melet|Før melken, så den kan bli brun|Osten skal ikke smelte, så den legges på fatet # Osten smelter i den varme sausen. Koker den lenge, kan den bli trådete. # Hva må være klart før du kan smake til?
3 # Hvorfor er det lurt å smake **før** du salter en suppe med buljong? # Buljong er salt fra før # Salt virker bare i kald suppe|Buljong ødelegger smaken av salt|Salt gjør at gulrøttene blir harde # Du kan alltid ha i mer, men du kan ikke ta salt ut igjen. # Hva er det mye av i buljong?
3 # Hvor mange spiseskjeer mel går det til 10 dl melk når det går 3 ss til 5 dl? # 6 # 3|8~Du la til 5 i stedet for å doble.|15 # 10 dl er dobbelt så mye som 5 dl, så melet må også dobles. # Hvor mange ganger 5 er 10?
4 # Amina rørte melet ut i **varmt** vann i et glass, og det ble klumper. Hvorfor hjelper kaldt vann? # Kornene sveller ikke før de er spredt # Kaldt vann gjør kornene klissete med en gang|Kaldt vann har mer stivelse i seg|Klumper kan bare være i varme glass # I kaldt vann flyter kornene hver for seg. Når du så varmer opp, sveller alle på sin plass. # Når bør kornene begynne å suge vann?
4 # Gryteretten er tynn. Hva er den beste måten å jevne den på når den allerede koker? # Rør mel ut i kaldt vann, og hell det i # Dryss mel over, og legg på lokket|Hell i en neve mel og vent til det synker|Avkjøl hele gryta i kjøleskapet til neste dag # Hell den tynne røra i mens du rører, og la det koke i noen minutter. # Hvordan holder du kornene fra hverandre?
4 # Hvilke av disse kan jevne en saus for en som har cøliaki? # maisstivelse|potetmel # hvetemel|rugmel # Mais og potet har ikke gluten. Hvete og rug har det. # Hvilke mel har ikke gluten?
4 # Hva er grunnen til at grønnsakssuppa blir tykk når du kjører den glatt? # Potet og gulrot blir til en fin mos i vannet # Stavmikseren pisker vannet til krem|Knivene kjøler ned suppa så den stivner|Fettet i grønnsakene blir til smør # Mosen og stivelsen fra poteten holder på vannet. # Hva har grønnsakene i seg som holder på vann?
4 # En suppe skal ha gulrot, brokkoli og frosne erter. Gulrot trenger 12 minutter, brokkoli 5 og erter 2. Når har du i brokkolien? # 5 minutter før suppa er ferdig # 5 minutter etter at gulroten er i|Samtidig med gulroten|2 minutter før suppa er ferdig # Tell bakover fra når alt skal være ferdig. # Hvor lenge skal brokkolien koke?
5 # Den hvite sausen sto i kjøleskapet over natta og er blitt stiv som pudding. Hva gjør du? # Varmer den sakte og visper inn litt melk # Kaster den, for stiv saus er dårlig|Koker den hardt til den sprekker og blir tynn|Har i mer mel, så den løser seg opp # Når stivelsen blir kald, stivner den. Med varme og litt væske blir den til saus igjen. # Hva gjorde sausen tykk i går?
5 # Hvorfor blir en saus jevnet med mel litt tynnere hvis den koker altfor lenge? # De svelte kornene går i stykker # Melet damper bort med vannet|Smøret blir til vann når det er varmt lenge|Melken slutter å være hvit # Når kornene sprekker, slipper de ut vannet de holdt på. # Hva holder på vannet i sausen?
5 # Hvilken plan gir varm hvit saus, møre poteter og fisk som ikke er tørr, til samme tid? # Poteter først, så saus, og fisken til slutt # Fisk først, så poteter, og sausen til slutt|Alt samtidig på full varme|Saus først, så fisk, og potetene til slutt # Poteter tar 25–30 minutter. Fisk trenger bare få minutter og blir tørr av å vente. # Hva tar lengst tid, og hva tåler minst venting?
5 # Du har ikke mel, bare en kokt potet, en boks hvite bønner og litt havregryn. Hva kan du bruke til å jevne suppa? # kokt potet|hvite bønner|havregryn # ingen av dem kan brukes # Alle tre har stivelse. Mos dem eller la dem koke med. # Hvilke matvarer har stivelse?`,
  P: `1 # Mel gjør sausen tykk når den blir varm # Mel gjør sausen tykk selv om den er iskald
1 # Rør mel ut i kaldt vann før du har det i suppa # Dryss tørt mel rett i den kokende suppa
2 # Hvit saus må småkoke for å miste melsmaken # Hvit saus er ferdig med en gang melken er i
2 # Løk som freses, blir mild og søt # Løk som freses, skal bli mørkebrun og sprø
3 # Suppa blir saltere når vannet koker bort # Saltet damper bort når suppa koker lenge
3 # Du kan jevne en suppe med moste grønnsaker # En suppe kan bare bli tykk med mel eller fløte
3 # Kniven på stavmikseren skal være under overflaten # Stavmikseren skal startes over suppa og så senkes ned
4 # Maisstivelse og potetmel er uten gluten # Alle slags mel til saus har gluten
4 # En klumpete saus kan reddes med sil # En klumpete saus må kastes
5 # Smør rundt melkornene hindrer klumper # Smøret er bare med for fargens skyld`,
  B: `1 # frese # steke forsiktig uten at maten blir brun
1 # spe # helle i litt væske om gangen
2 # jevne # gjøre en saus eller suppe tykk
2 # stivelse # små korn i mel og potet som suger vann
2 # kraft # smaksrikt vann som grønnsaker, bein eller kjøtt har kokt i
3 # svelle # suge til seg vann og bli større
3 # koke inn # la vannet dampe bort så smaken blir sterkere
3 # smake til # prøve maten og ha i det som mangler
4 # buljong # tørket eller frossen kraft, ofte ganske salt
4 # béchamel # hvit saus av smør, mel og melk`,
  K: `1 # Slik lager du hvit saus. Sett stegene i rekkefølge. # Smelt smøret|Rør inn melet|Spe med melk litt om gangen|La sausen småkoke|Smak til med salt og pepper # Smør og mel først, så melk. Smak til når sausen er ferdig. # Hva skal melet røres inn i?
3 # Hva skjer med stivelsen i sausen? # Kornene flyter i kald væske|Væsken blir varm|Kornene suger vann og sveller|Det blir trangt mellom kornene|Sausen blir tykk # Først varme, så svelling. # Kornene er små til å begynne med.
4 # Sett grønnsakene i den rekkefølgen de skal i suppegryta. # løk som skal freses|terninger av kålrot, 15 min|brokkoli, 5 min|frosne erter, 2 min|frisk persille # Det som trenger lengst tid, må i først. Friske urter til slutt. # Hva skal freses i olje før vannet er i?`,
  Y: `1 # Først smelter du [smøret|melken|osten]. Så rører du inn [melet|vannet], og til slutt sper du med [melk|mer smør].
2 # Når stivelsen blir varm, suger den [vann|luft|salt] og [sveller|krymper]. Da blir sausen [tykk|tynn].
3 # Er sausen for tykk, har du i mer [melk|mel]. Er den for tynn, lar du den koke [uten|med] lokk.
4 # Til en venn med cøliaki kan du jevne med [maisstivelse|hvetemel|rugmel], fordi [mais|hvete] ikke har gluten.
5 # Rør melet ut i [kaldt|kokende] vann, så kornene er [spredt|klistret sammen] når de begynner å svelle ved omtrent [65|10|37] °C.`,
  X: [[1.3, 1, 5, sausQ], [1.1, 1, 3, stegRekke], [1.4, 1, 5, reddQ]],
  rask: `Gjøre sausen tykk # jevne # sikte|kjevle|panere
Steke løk blank # frese # grille|dampe|sikte
Litt melk om gangen # spe # piske|sile|tine
Får bort klumper # sil # kjevle|kniv|rivjern
Kjører suppa glatt # stavmikser # rivjern|kjevle|øse
Tykner i varme # stivelse # salt|vann|sukker
Hvit saus: først # smør # melk|ost|salt
For tykk saus? # mer melk # mer mel|mer ost|mer smør
For tynn saus? # kok inn # mer vann|mer melk|legg på is
Jevning uten gluten # potetmel # hvetemel|rugmel|byggmel
Smaksrikt kokevann # kraft # saft|lake|lut`
});

/* ============================== PORSJONER: DOBLE OG HALVERE ============================== */
/* Oppskrifter for fire: [vare, mengde, enhet]. stk uten enhet */
const OPPS = [
  ["Pannekaker", "pannekaker", [["hvetemel", 3, "dl"], ["melk", 6, "dl"], ["egg", 3, ""], ["salt", .5, "ts"]]],
  ["Havregrøt", "havregrot", [["havregryn", 3, "dl"], ["vann", 9, "dl"], ["blåbær", 2, "dl"], ["salt", .5, "ts"]]],
  ["Linsesuppe", "suppe", [["røde linser", 2, "dl"], ["vann", 8, "dl"], ["gulrøtter", 3, ""], ["spisskummen", 1.5, "ts"]]],
  ["Smoothie", "smoothie", [["yoghurt", 5, "dl"], ["bær", 4, "dl"], ["bananer", 2, ""], ["honning", 1, "ss"]]],
  ["Tomatsaus", "pasta", [["hermetiske tomater", 800, "g"], ["løk", 1, ""], ["rapsolje", 1.5, "ss"], ["oregano", 1, "ts"]]],
  ["Ris til middag", "ris", [["ris", 3, "dl"], ["vann", 6, "dl"], ["salt", .5, "ts"]]]
];
const oppTab = (o, n = 4) => F.tabell([[o[0], `${n} porsjoner`], ...o[2].map(([v, m, e]) => [v, mg(m) + (e ? " " + e : "")])]);
const FAKTOR = { 1: [.25, "en firedel av"], 2: [.5, "halvparten av"], 6: [1.5, "halvannen gang"], 8: [2, "dobbelt så mye som"], 10: [2.5, "to og en halv gang"], 12: [3, "tre ganger"], 16: [4, "fire ganger"], 3: [.75, "tre firedeler av"] };
const paen = x => Math.abs(x * 4 - Math.round(x * 4)) < 1e-9;
const enh = (e, v) => e || (v === "egg" ? "egg" : "stk");
const skalerQ = (r, n) => {
  const til = r.av(n === 1 ? [8, 2] : n === 2 ? [8, 2, 12] : n === 3 ? [2, 6, 12] : n === 4 ? [6, 10, 3] : [1, 3, 6, 10]), k = til / 4, o = r.av(OPPS), l = o[2].filter(x => paen(x[1] * k) && (n > 2 || Number.isInteger(x[1] * k)) && !(x[1] * k < .25)); if (!l.length) return skalerQ(r, n);
  const [v, m, e] = r.av(l), s = m * k, b = brt(s);
  return { type: "tall", sp: til === 1 ? `Oppskriften er til **4**, men du skal bare lage mat til **deg selv**. Hvor ${e ? "mye" : "mange"} ${v} trenger du?` : `Oppskriften er til **4**. Dere er **${til}**. Hvor ${e ? "mye" : "mange"} ${v} trenger dere?`, fig: oppTab(o), svar: b, enhet: enh(e, v), ...(Array.isArray(b) ? {} : { hvis: { [tall(m)]: til === 1 ? "Det er til fire personer. Du er bare én." : "Det er til fire. Hvor mange er dere?", ...(m + til - 4 > 0 && m + til - 4 !== s ? { [tall(m + til - 4)]: "Du la til eller trakk fra like mange som det er personer. Her må du gange." } : {}) } }), losning: `${til} er ${FAKTOR[til][1]} 4, så alt ganges med $${til === 8 || til === 12 ? k : Number.isInteger(k * 2) && k > 1 ? tall(k) : k === .5 ? "\\frac{1}{2}" : k === .25 ? "\\frac{1}{4}" : "\\frac{3}{4}"}$. ${mg(m)}${e ? " " + e : ""} blir **${mg(s)}${e ? " " + e : ""}**.`, hint: k > 1 ? `Hvor mange ganger går 4 i ${til}?` : `Hvor stor del av 4 er ${til}?` };
};
/* Les av målebegeret, og doble eller halver */
const begerQ = (r, n) => { const dl = r.av(n < 3 ? [1, 2, 3, 4] : [1.5, 2.5, 3.5, .5, 4.5]), dob = r.sjanse(.5), s = dob ? dl * 2 : dl / 2; if (n === 1 && !Number.isInteger(s)) return begerQ(r, n); return { type: "tall", sp: `Målebegeret viser hvor mye melk det er i oppskriften. Du skal lage **${dob ? "dobbel" : "halv"} porsjon**. Hvor mange desiliter melk trenger du?`, fig: F.maalebeger({ dl, alt: "Et målebeger med melk og strek for hver halve desiliter" }), svar: brt(s), enhet: "dl", losning: `Begeret viser ${mg(dl)} dl. ${dob ? "Det dobbelte" : "Halvparten"} er **${mg(s)} dl**.`, hint: "Les av først. Hver strek er en halv desiliter." }; };
/* Brøk med måleskjeer */
const SKJE = [[.5, "ts", 2], [.5, "ts", 4], [1.5, "ts", 2], [.25, "ts", 2], [.75, "dl", 2], [.5, "ss", 3], [1.5, "ss", .5], [.5, "dl", .5], [1, "ts", .5], [1.5, "dl", .5], [.5, "ts", .5], [1.5, "ss", 3], [2.5, "dl", .5], [.75, "dl", 3], [1.5, "ts", 1.5], [2.5, "ss", 2]];
const GN = { 2: "det dobbelte av", 4: "fire ganger", 3: "tre ganger", .5: "halvparten av", 1.5: "halvannen gang" };
const brokQ = (r, n) => { const [m, e, k] = r.av(SKJE.filter(x => n < 3 ? [2, .5].includes(x[2]) && x[0] !== .75 && !(x[0] === 1.5 && x[2] === .5) && x[0] !== 2.5 : true)), s = m * k; return { type: "tall", sp: `Hvor mye er **${GN[k]} ${mg(m)}\u00a0${e}**?`, fig: e === "dl" ? undefined : F.skjemaal([`${tall(m)} ${e}`]), svar: brt(s), enhet: e, losning: `${GN[k] === "halvannen gang" ? `${mg(m)} pluss halvparten (${mg(m / 2)})` : `${k === .5 ? "Del" : "Gang"} ${mg(m)} ${k === .5 ? "i to" : "med " + k}`}: **${mg(s)} ${e}**.`, hint: k === .5 ? "Del det hele tallet først, og så brøken." : "Regn hele og halve hver for seg." }; };
/* Hvor mange blir det nok til? */
const nokQ = (r, n) => { const o = r.av(OPPS.slice(0, 3).concat([OPPS[5]])), [v, m, e] = r.av(o[2].filter(x => x[2] !== "ts" && x[1] >= 2 && Number.isInteger(x[1]))), k = r.av(n < 4 ? [2, 3, .5] : [1.5, 2.5, 2, 3]), har = m * k; if (!paen(har) || !e && !Number.isInteger(har)) return nokQ(r, n); return { type: "tall", sp: `Du har **${mg(har)}${e ? " " + e : ""} ${v}**, og nok av alt det andre. Hvor mange porsjoner kan du lage?`, fig: oppTab(o), svar: 4 * k, enhet: "porsjoner", losning: `${mg(har)} er ${tall(k)} ganger ${mg(m)}. Da blir det ${tall(k)} · 4 = **${4 * k} porsjoner**.`, hint: `Hvor mange ganger så mye er det som i oppskriften?` }; };
/* Modellen: still inn riktig antall */
const porSim = (r, n) => { const [rett, navn, v, m, e] = r.av([["pannekaker", "pannekaker", "hvetemel", 3, "dl"], ["pannekaker", "pannekaker", "melk", 6, "dl"], ["pannekaker", "pannekaker", "egg", 3, ""], ["grot", "havregrøt", "havregryn", 3, "dl"], ["suppe", "grønnsakssuppe", "gulrøtter", 4, ""]]), p = r.av([2, 6, 8, 10, 12].filter(q => paen(m * q / 4) && (e || Number.isInteger(m * q / 4)))); return { type: "sim", sp: `Du skal lage ${navn} og har **${mg(m * p / 4)}${e ? " " + e : ""} ${v}**. Dra til oppskriften passer akkurat.`, sim: "porsjoner", start: { n: 4, rett }, vis: ["n"], maal: { n: [p, p] }, riktige: { n: p }, losning: `${mg(m * p / 4)}${e ? " " + e : ""} rekker til **${p} personer**. Til én person trengs ${tall(m / 4)}${e ? " " + e : ""}, og ${p} · ${tall(m / 4)} = ${tall(m * p / 4)}.`, hint: `Se på bildet av ${v} mens du drar.` }; };
/* Fra dl til gram */
const DLG = [["hvetemel", 60], ["havregryn", 40], ["sukker", 90], ["ris", 80], ["linser", 80], ["revet ost", 40]];
const vektQ = (r, n) => { const [v, g] = r.av(DLG), dl = r.av(n < 4 ? [2, 3, 4, 5, 10] : [1.5, 2.5, 3.5, 6, 7]); if (n > 3 && r.sjanse(.5)) return { type: "tall", sp: `En oppskrift sier **${tall(dl * g)} g ${v}**, men du har ikke vekt. Én desiliter ${v} veier omtrent ${g} g. Hvor mange desiliter er det?`, svar: dl, enhet: "dl", losning: `${tall(dl * g)} : ${g} = **${tall(dl)} dl**.`, hint: `Hvor mange ganger går ${g} i ${tall(dl * g)}?` }; return { type: "tall", sp: `Én desiliter ${v} veier omtrent **${g} g**. Hvor mye veier **${mg(dl)} dl**?`, svar: dl * g, enhet: "g", losning: `${tall(dl)} · ${g} = **${tall(dl * g)} g**.`, hint: "Hvor mange desiliter er det, og hva veier hver av dem?" }; };
FIG.ark = () => F.tabell([["", "A", "B", "C"], ["1", "Vare", "Til 4", "Til 6"], ["2", "mel (dl)", "3", "?"], ["3", "melk (dl)", "6", "9"]]);
FIG.pk4 = () => oppTab(OPPS[0]);
FIG.halvdl = () => F.maalebeger({ dl: 1.5, alt: "Et målebeger med melk mellom 1 og 2 desiliter" });
lag({
  id: "mh6-porsjoner", kap: "Regne og handle", navn: "Flere eller færre porsjoner", ikon: "🥄", om: "Doble, halvere og regne om oppskrifter med brøk.",
  forklar: () => [
    { t: "Oppskriften er til fire, men dere er seks. Eller bare to. Skal du lage ny oppskrift? Nei, du **regner den om**. Regelen er enkel: Alle ingrediensene ganges med **det samme tallet**.", f: F.rett("pannekaker", { b: 200 }) },
    { t: "Dra i **personer** fra 4 til 8. Alt blir dobbelt så mye. Dra så ned til 2, og alt halveres. Hva skjer med eggene når dere er 6?", f: F.sim("porsjoner", { n: 4, rett: "pannekaker" }, { vis: ["n"] }) },
    { t: "Slik finner du tallet du skal gange med:\n\n$\\frac{\\text{antall dere er}}{\\text{antall i oppskriften}}$\n\nEr dere **8** og oppskriften er til **4**: $8 : 4 = 2$. Alt ganges med 2.\nEr dere **6**: $6 : 4 = 1{,}5$. Alt ganges med 1 ½.\nEr dere **2**: $2 : 4 = \\frac{1}{2}$. Alt halveres." },
    { t: "«Ganger 1 ½» kan du ta i hodet: Ta tallet og legg til **halvparten**.\n\n· 6 dl melk: 6 + 3 = **9 dl**\n· 3 dl mel: 3 + 1 ½ = **4 ½ dl**\n· ½ ts salt: ½ + ¼ = **¾ ts**", f: F.tabell([["Pannekaker", "til 4", "til 6"], ["hvetemel", "3 dl", "4 ½ dl"], ["melk", "6 dl", "9 dl"], ["salt", "½ ts", "¾ ts"]]) },
    { t: "**Halve** brøker er lettere enn de ser ut. Halvparten av ½ er ¼. Halvparten av 1 ½ er ¾. Tenk på en pizza: Deler du en halv pizza i to, får du to firedeler.", f: rad([[F.brok(1, 2), "en halv"], [F.brok(1, 4), "halvparten av den"]], 120) },
    { t: "Hva gjør du med et **halvt egg**? Knekk egget i et glass, visp det med en gaffel, og bruk halvparten. Det er omtrent 2 ss. Resten kan bli til eggerøre. Er det 1 ½ egg i en pannekakerøre, kan du også bruke ett stort eller to små.", f: F.mat("egg", { b: 120 }) },
    { t: "Alt skal **ikke** ganges!\n\n· **Temperaturen** i ovnen er den samme.\n· **Tiden** blir omtrent den samme hvis bitene er like store. Tolv boller steker like fort som seks. En dobbelt så stor kake trenger lengre tid.\n· **Salt og sterke krydder:** Ta litt mindre enn du regnet ut, smak, og ha i mer.\n· **Formen og kjelen** må være store nok." },
    { t: "Regneark er fint når du skal lage mat til hele klassen. Skriv mengdene til 4 i kolonne B og formelen **=B2*24/4** i kolonne C. Så drar du formelen nedover, og alle mengdene til 24 er klare.", f: F.tabell([["", "A", "B", "C"], ["1", "Vare", "Til 4", "Til 24"], ["2", "mel (dl)", "3", "18"], ["3", "melk (dl)", "6", "36"]]) },
    { t: "Oppskriften her er til 4. Hvor mange skal spise i dag? Regn den om før du begynner, og skriv de nye tallene på en lapp.", f: F.oppskrift({ tittel: "Pannekaker", porsjoner: 4, tid: "50 min", voksen: "ved komfyren", bilde: F.rett("pannekaker"), ting: [[3, "dl", "hvetemel (gjerne litt grovt)"], [0.5, "ts", "salt"], [6, "dl", "melk"], [3, "", "egg"], ["", "", "smør til steking"]], utstyr: ["bolle", "visp", "stekepanne", "stekespade"], steg: ["Bland mel og salt i en bolle.", "Visp inn halvparten av melken til røra er jevn. Da slipper du klumper. Ha i resten av melken.", "Visp inn eggene. La røra hvile i 15–30 minutter, så melet får suge vann.", "Smelt litt smør i en varm panne. Hell i omtrent 1 dl røre, og vipp panna rundt.", "Stek til røra er stiv oppå. Snu, og stek kort på den andre siden."], tips: "Server med suppe, grønnsaker eller bær. Pannekaker holder seg 2–3 dager i kjøleskapet." }) }
  ],
  S: [{ n: [1, 5], sp: "Du dobler oppskriften. Hva må dobles?", k: ["Må dobles", "Er som før"], hint: "Blir det dobbelt så mye mat av det?", t: `0 # 3 dl hvetemel
0 # 2 egg
0 # 6 dl melk
0 # 400 g pasta
0 # 1 løk
0 # 1 ss olje i røra
0 # 1 pakke gjær
1 # 200 °C i ovnen # Bollene blir ikke raskere ferdige av å bli svidd.
1 # 75 °C i midten av kyllingen
1 # koketiden for pasta # Vannet er 100 °C uansett hvor mye pasta det er.
1 # steketiden for like store boller
1 # hvor lunkent vannet til gjæren er` }],
  Q: `1 # Oppskriften er til 4. Dere er 8. Hva gjør du med alle mengdene? # Ganger med 2 # Legger til 4 på alt~Da blir ½ ts salt til 4 ½ ts!|Deler på 2|Ganger med 4 # 8 er dobbelt så mye som 4, så alt må dobles. # Hvor mange ganger går 4 i 8?
1 # Du halverer en oppskrift som sier 4 egg. Hvor mange egg trenger du? # 2 # 1|4|8 # Halvparten av 4 er 2. # Del i to like deler.
1 # Hva er det dobbelte av ½ dl? # 1 dl # ¼ dl~Det er halvparten.|2 dl|½ dl # To halve blir en hel. # Tenk på to halve pizzaer.
1 # Hva må du sjekke før du dobler en suppe? # At gryta er stor nok # At plata kan bli dobbelt så varm|At skjeene er dobbelt så lange|At det er sol # Dobbel mengde trenger dobbelt så stor plass. # Hva kan renne over?
1 # Hvor mange ts er 1 ss? # 3 # 2|5|10 # 1 ss er 15 ml, og 1 ts er 5 ml. # 15 delt på 5.
2 # Du dobler ¾ dl. Hva får du? # 1 ½ dl # 1 ¼ dl|¾ dl|3 dl # Tre firedeler og tre firedeler er seks firedeler, altså én hel og to firedeler. # Hvor mange firedeler blir det?
2 # Oppskriften sier 1 ½ ts bakepulver. Du dobler. Hva er enklest å måle? # 1 ss # 1 ts|3 ss|½ ss # Det dobbelte er 3 ts, og det er det samme som 1 ss. # Hvor mange ts er det i en spiseskje?
2 # Du halverer oppskriften på muffins. Hva gjør du med ovnen? # Lar temperaturen stå som i oppskriften # Setter den på halv temperatur~Da blir muffinsene rå og flate.|Setter den på dobbel temperatur|Slår den av etter halve tiden # Hver muffins er like stor som før og trenger samme varme. # Er hver muffins mindre?
2 # Hva er halvparten av 1 ½ dl? # ¾ dl # ½ dl|1 dl|1 ¼ dl # Halvparten av 1 er ½, og halvparten av ½ er ¼. Til sammen ¾. # Del den hele og den halve hver for seg. # halvdl
2 # En oppskrift gir 12 rundstykker. Hver spiser 2. Hvor mange er det nok til? # 6 # 24|10|12 # 12 : 2 = 6. # Hvor mange ganger går 2 i 12?
3 # Oppskriften er til 4. Dere er 6. Hva skal du gange med? # 1 ½ # 2|2 ½|6~Du skal dele 6 på 4. # 6 : 4 = 1,5. Ta tallet, og legg til halvparten. # Hvor mange ganger går 4 i 6?
3 # Røra skal ha 1 ½ egg. Hva er lurest? # Visp to egg, og bruk ¾ av dem # Ha i 1 ½ eggeskall|Dropp eggene helt|Kok egget, og del det i to før det skal i røra # 1 ½ av 2 egg er tre firedeler. Resten kan bli til eggerøre. # Når er det lett å dele et egg: helt, kokt eller vispet?
3 # Hvorfor er det lurt å ha i litt mindre salt enn du regnet ut når du lager mat til mange? # Du kan ha i mer, men ikke ta det ut # Salt vokser når det blir mye av det|Store gryter lager salt av seg selv|Folk i grupper liker ikke salt # Smak til på slutten. Det gjelder også sterke krydder. # Hva kan du angre på?
3 # Hvilke mengder er riktige når du lager **halv** porsjon av pannekakene? # 1 ½ dl hvetemel|3 dl melk|¼ ts salt # 6 egg|1 dl melk # Halvparten av 3 er 1 ½, av 6 er det 3, og av ½ er det ¼. # Halver hver linje i tabellen. # pk4
3 # Oppskriften er til 4 og sier 400 g pasta. Hvor mye trenger 3 personer? # 300 g # 100 g|399 g~Du trakk fra 1. Finn heller ut hva én trenger.|350 g # Én person trenger 100 g, og tre trenger 300 g. # Hva trenger én person?
4 # Regnearket viser en oppskrift til 4. Hvilken formel i C2 gir riktig mengde mel til 6? # =B2*6/4 # =B2+6|=B2*4/6~Da får du mindre mel, ikke mer.|=B2*6 # Del på 4 for å finne hva én trenger, og gang med 6. # Hva er 3 · 6 : 4? # ark
4 # Du dobler en gryterett. Hvorfor tar det lengre tid før den koker? # Det er mer mat som skal varmes opp # Stor mat koker ved høyere temperatur~Den koker ved 100 °C, men det tar tid å komme dit.|Gryta glemmer hvor varm den er|Den må røres dobbelt så fort # Plata gir like mye varme, men den må varme dobbelt så mye. # Hva koker fortest: én kopp vann eller en full kjele?
4 # Kakeoppskriften er til en form på 20 x 20 cm. Du vil fylle ei langpanne på 40 x 30 cm like tykt. Hvor mange ganger så mye røre trenger du? # 3 # 2|1 ½|6 # 20 · 20 = 400 cm², og 40 · 30 = 1200 cm². 1200 : 400 = 3. # Regn ut hvor stor flate hver form har.
4 # Hvordan finner du ut hvor mye du trenger til 7 personer når oppskriften er til 4? # Del på 4, og gang med 7 # Legg til 3 av alt|Gang med 7, og trekk fra 4|Doble, og ta bort én av hver ting # Finn først mengden til én person. # Hva trenger én person?
4 # Tuva lager dobbel porsjon grøt, men dobler bare havregrynene. Hvordan blir grøten? # altfor tykk # altfor tynn|akkurat som før|dobbelt så salt # Når alt annet er som før, får grynene for lite vann. Forholdet mellom ingrediensene må være det samme. # Hva skal grynene suge?
5 # En oppskrift til 4 sier 250 g reker. Du har 400 g. Hvilket tall ganger du de andre mengdene med for å bruke alle rekene? # 1,6 # 1,5|2|0,6 # 400 : 250 = 1,6. Nå er det rekene som bestemmer, ikke antall personer. # Del det du har, på det som står i oppskriften.
5 # Oppskriften er til 6. Dere er 4. Hvor stor del av alt trenger dere? # 2/3 # 1/2|3/4|1/4 # 4 : 6 er fire seksdeler, og det kan forkortes til to tredeler. # Skriv det som en brøk, og forkort.
5 # Oppskriften sier 1 pakke gjær (50 g) til 1 kg mel. Du skal bake med 400 g mel. Hvor mye gjær passer? # 20 g # 40 g|25 g|10 g # 400 g er 0,4 av 1 kg. 0,4 · 50 g = 20 g. # Hvor stor del av en kilo er 400 g?
5 # Hvorfor sier vi at det er **forholdet** mellom ingrediensene som må være likt? # Da smaker og kjennes maten som før # Da veier hver ingrediens like mye|Da kan vi bytte rekkefølgen på stegene|Da blir porsjonene alltid like store # Pannekaker har 1 del mel og 2 deler melk, enten du lager til én eller hundre. # Hva er det samme i en liten og en stor porsjon?`,
  P: `1 # Når du dobler en oppskrift, skal alle ingrediensene ganges med 2 # Når du dobler en oppskrift, holder det å doble melet
1 # Tre teskjeer er én spiseskje # To teskjeer er én spiseskje
2 # Ovnen skal ha samme temperatur når du dobler antall boller # Ovnen skal være dobbelt så varm når du dobler
2 # Halvparten av ½ ts er ¼ ts # Halvparten av ½ ts er 1 ts
3 # Fra 4 til 6 personer ganger du med 1 ½ # Fra 4 til 6 personer legger du til 2 av alt
3 # En stor gryte bruker lengre tid på å koke opp enn en liten # Dobbelt så mye suppe koker opp på samme tid
4 # Mengden til én finner du ved å dele på antall porsjoner # Mengden til én finner du ved å trekke fra antall porsjoner
4 # Forholdet mellom mel og melk må være det samme # Du kan doble melet uten å doble melken
5 # Fra 6 til 4 personer trenger du to tredeler av alt # Fra 6 til 4 personer trenger du halvparten av alt`,
  Y: `1 # Dere er dobbelt så mange. Da [dobler|halverer] du alle ingrediensene, men [temperaturen|melken] i ovnen er som før.
2 # Halvparten av 3 dl er [1 ½|2|1 ¼] dl. Det dobbelte av 1 ½ ts er [3|2|4] ts, og det er 1 [ss|dl|krm].
3 # Fra 4 til 6 porsjoner: 4 dl vann blir [6|8|5] dl, og 1 ts salt blir [1 ½|2|3] ts.
5 # Fra 4 til 3 porsjoner tar du [¾|⅓|½] av alt. Da blir 8 dl vann til [6|7|5] dl.`,
  X: [[3.2, 1, 5, skalerQ], [1.4, 1, 4, begerQ], [1.5, 2, 5, brokQ], [1.6, 2, 5, nokQ], [1.1, 1, 4, porSim], [1.1, 3, 5, vektQ]],
  rask: (r, n) => { const [m, e, k] = r.av([[2, "dl", 2], [3, "dl", 2], [.5, "ts", 2], [1.5, "dl", 2], [2.5, "dl", 2], [4, "ss", .5], [3, "dl", .5], [1, "ts", .5], [6, "dl", .5], [5, "dl", .5], [1.5, "ts", 2], [8, "dl", .5], [7, "dl", .5], [4.5, "dl", 2]]), s = m * k, f = [m * (k === 2 ? .5 : 2), s + 1, s + .5, m].filter(x => x !== s); return { q: `${k === 2 ? "Doble" : "Halver"} ${mg(m)} ${e}`, svar: `${mg(s)} ${e}`, feil: [...new Set(f.map(x => `${mg(x)} ${e}`))].filter(x => x !== `${mg(s)} ${e}`).slice(0, 3) }; }
});

/* ============================== HVA KOSTER MÅLTIDET? ============================== */
/* Tenkte priser: [vare, pris i kroner, mengde, enhet, gram eller ml] */
const VARER = [["hvetemel", 24, "2 kg", 2000], ["havregryn", 28, "1 kg", 1000], ["røde linser", 25, "500 g", 500], ["pasta", 18, "500 g", 500], ["gulrøtter", 25, "1 kg", 1000], ["poteter", 40, "2 kg", 2000], ["kjøttdeig", 60, "400 g", 400], ["ris", 36, "1 kg", 1000], ["fiskefilet", 70, "500 g", 500], ["kikerter", 14, "400 g", 400], ["løk", 20, "1 kg", 1000], ["gulost", 90, "500 g", 500]];
const KJOP = [["Melk", 20], ["Brød", 35], ["Egg, 12 stk", 42], ["Tomater", 25], ["Agurk", 18], ["Pasta", 16], ["Bananer", 22], ["Kikerter", 12], ["Ost", 75], ["Yoghurt", 28], ["Løk", 15], ["Ris", 30]];
const kvitQ = (r, n) => {
  const l = r.trekk(KJOP, n < 3 ? 3 : 4).map(([v, p]) => { const a = n > 1 && p < 30 && r.sjanse(.35) ? r.hel(2, 3) : 1; return a > 1 ? [v, a, p] : [v, p]; }), sum = l.reduce((a, x) => a + (x.length > 2 ? x[1] * x[2] : x[1]), 0), delt = l.map(x => x.length > 2 ? `${x[1]} · ${x[2]}` : String(x[1])).join(" + ");
  if (n > 2 && r.sjanse(.6)) { const p = [2, 3, 4, 5, 6].filter(q => sum % q === 0); if (p.length) { const q = r.av(p); return { type: "tall", sp: `Kvitteringen er for et måltid til **${tallord(q)}** personer. Hva koster måltidet per person? (Tenkte priser.)`, fig: F.kvittering(l, { alt: "En kvittering med alle varene og summen" }), svar: sum / q, enhet: "kr", losning: `${sum} kr : ${q} = **${sum / q} kr** per person.`, hint: "Del summen på antall personer." }; } }
  if (n > 3) { const hundre = Math.ceil((sum + 1) / 100) * 100; return { type: "tall", sp: `Du betaler med **${hundre} kr** i kontanter. Hvor mye får du tilbake? (Tenkte priser.)`, fig: F.kvittering(l, { skjul: "sum", alt: "En kvittering der summen er skjult" }), svar: hundre - sum, enhet: "kr", losning: `${delt} = ${sum} kr. ${hundre} − ${sum} = **${hundre - sum} kr**.`, hint: "Finn summen først." }; }
  return { type: "tall", sp: "Hva skal det stå på linjen for summen? (Tenkte priser.)", fig: F.kvittering(l, { skjul: "sum", alt: "En kvittering der summen er skjult" }), svar: sum, enhet: "kr", losning: `${delt} = **${sum} kr**.`, hint: l.some(x => x.length > 2) ? "Pass på varene det er kjøpt flere av." : "Legg sammen to og to priser." };
};
/* Hva koster det du bruker av pakka? */
const delQ = (r, n) => { const [v, p, m, g] = r.av(VARER), k = r.av([.5, .25, .2, .1].filter(x => Number.isInteger(p * x * 2) && Number.isInteger(g * x) && (n > 2 || x >= .25 && Number.isInteger(p * x)))); if (!k) return delQ(r, n); const ord = { .5: "halvparten", .25: "en firedel", .2: "en femdel", .1: "en tidel" }[k]; return { type: "tall", sp: `En pakke ${v} på **${m}** koster **${p} kr**. Du bruker **${tall(g * k)} g**. Hva koster det du bruker? (Tenkte priser.)`, svar: p * k, enhet: "kr", losning: `${tall(g * k)} g er ${ord} av ${m}. ${p} kr : ${Math.round(1 / k)} = **${kr(p * k)}**.`, hint: "Hvor stor del av pakka bruker du?" }; };
/* Enhetspris: hva koster én kilo? */
const KILO = { pasta: [30, 40, 50, 60], ost: [120, 140, 160, 180, 200], müsli: [60, 80, 100, 120], nøtter: [160, 180, 200, 240], kikerter: [40, 50, 60], kjøttdeig: [120, 140, 160, 180, 200], fiskefilet: [160, 180, 200, 240], druer: [40, 50, 60, 80] };
const kiloQ = (r, n) => { const g = r.av(n < 4 ? [500, 250, 200] : [400, 250, 200, 300, 750]), ant = 1000 / g, v = r.av(Object.keys(KILO)), kilo = r.av(KILO[v].filter(k => k * g % 1000 === 0 && (g !== 750 || k % 4 === 0)).concat(0)), p = kilo * g / 1000; if (!kilo) return kiloQ(r, n); return { type: "tall", sp: `${stor1(v)}: en pakke på **${g} g** koster **${kr(p)}**. Hva er prisen per kilo? (Tenkte priser.)`, svar: kilo, enhet: "kr per kg", hvis: { [tall(p)]: "Det er prisen for pakka. Hva koster 1000 g?" }, losning: Number.isInteger(ant) ? `Det går ${ant} slike pakker på 1000 g. ${ant} · ${kr(p)} = **${kilo} kr per kg**.` : g === 750 ? `750 g er tre firedeler av 1 kg. Én firedel koster ${kr(p)} : 3 = ${kr(p / 3)}, og fire firedeler koster **${kilo} kr**.` : `100 g koster ${kr(p)} : ${tall(g / 100)} = ${kr(kilo / 10)}. 1000 g koster 10 ganger så mye: **${kilo} kr**.`, hint: Number.isInteger(ant) ? "Hvor mange pakker trengs for å få 1000 g?" : g === 750 ? "750 g er tre firedeler av 1 kg. Hva koster én firedel?" : "Finn prisen på 100 g først." }; };
/* Hvilken pakke er billigst per kilo? */
const lappQ = (r, n) => {
  const v = r.av(["Havregryn", "Ris", "Müsli", "Pasta", "Linser", "Rosiner"]), [g1, g2] = r.av([[500, 1000], [400, 1000], [500, 2000], [250, 1000], [500, 1500]]), k2 = r.av([20, 24, 30, 36, 40]), storBest = r.sjanse(.7), k1 = storBest ? k2 + r.av([8, 12, 16]) : k2 - r.av([4, 8]), p1 = k1 * g1 / 1000, p2 = k2 * g2 / 1000, mt = g => g < 1000 ? g + " g" : tall(g / 1000) + " kg", vis = n < 3, lp = (g, p, k) => F.prislapp({ navn: v, pris: p, mengde: mt(g), ...(vis ? { enhetspris: `${tall(k)} kr per kg` } : {}), alt: `Hyllelapp: ${v}, ${mt(g)}, ${kr(p)}` });
  const sw = r.sjanse(.5), a = sw ? [g2, p2, k2] : [g1, p1, k1], b = sw ? [g1, p1, k1] : [g2, p2, k2], best = a[2] < b[2] ? "A" : "B";
  return { type: "valg", sp: "Hvilken pakke gir mest mat for pengene? (Tenkte priser.)", fig: rad([[lp(...a), "Pakke A"], [lp(...b), "Pakke B"]], 170), valg: ["Pakke A", "Pakke B", "De er like billige"], svar: "Pakke " + best, losning: `Sammenlign prisen **per kilo**: A koster ${tall(a[2])} kr per kg, og B koster ${tall(b[2])} kr per kg. ${storBest ? "Her er den store pakka billigst, men det lønner seg bare hvis dere bruker den opp." : "Den store pakka er **ikke** alltid billigst!"}`, hint: vis ? "Les den lille skriften på lappene." : "Regn ut hva 1 kg koster av hver." };
};
/* Tilbud */
const tilbQ = (r, n) => {
  if (r.sjanse(.5)) { const p = r.av([12, 15, 18, 20, 24, 25, 30]); return { type: "tall", sp: `**3 for 2** på yoghurt. Ett beger koster ${p} kr. Hva betaler du for tre begre? (Tenkte priser.)`, svar: 2 * p, enhet: "kr", losning: `Du betaler for to: 2 · ${p} = **${2 * p} kr**. Uten tilbudet ville det kostet ${3 * p} kr. Kjøp bare tre hvis dere rekker å spise dem.`, hint: "Hvor mange må du betale for?" }; }
  const p = r.av([40, 50, 60, 80, 120]), q = r.av(n < 4 ? [50, 10, 25] : [20, 30, 40]), s = p * (100 - q) / 100; if (!Number.isInteger(s)) return tilbQ(r, n); return { type: "tall", sp: `En vare kostet **${p} kr**, men går snart ut på dato og er satt ned med **${q} %**. Hva koster den nå? (Tenkte priser.)`, svar: s, enhet: "kr", ...(q === 50 ? {} : { hvis: { [tall(p * q / 100)]: "Det er rabatten. Hva må du betale?" } }), losning: `${q} % av ${p} kr er ${tall(p * q / 100)} kr. ${p} − ${tall(p * q / 100)} = **${s} kr**.`, hint: q === 50 ? "50 % er halvparten." : q === 25 ? "25 % er en firedel." : "Finn 10 % først." };
};
FIG.lappen = () => F.prislapp({ navn: "Havregryn", pris: 21, mengde: "700 g", enhetspris: "30 kr per kg" });
FIG.gryter = () => F.tabell([["Til fire personer (tenkte priser)", "Pris"], ["Gryte med storfekjøtt", "140 kr"], ["Gryte med kylling", "90 kr"], ["Gryte med kikerter", "45 kr"]]);
FIG.lunsj = () => F.tabell([["Lunsj (tenkte priser)", "Pris"], ["matpakke med ost og agurk", "9 kr"], ["ferdig smurt baguett", "55 kr"]]);
lag({
  id: "mh6-pris", kap: "Regne og handle", navn: "Hva koster måltidet?", ikon: "🧾", om: "Porsjonspris, kilopris, tilbud og en god handleliste.",
  forklar: () => [
    { t: "Hva koster en tallerken pasta med tomatsaus? Mindre enn du tror, hvis du lager den selv. Den som kan regne på mat, får mye god mat for pengene. Alle prisene her er **tenkte**. Sjekk selv i butikken hva det koster der du bor.", f: F.rett("pasta", { b: 190 }) },
    { t: "Hyllelappen har **to** priser. Den store er prisen på pakka. Den lille er **enhetsprisen**: hva én kilo eller én liter koster. Det er den lille du skal sammenligne når pakkene er ulike.", f: rad([[F.prislapp({ navn: "Havregryn", pris: 18, mengde: "500 g", enhetspris: "36 kr per kg" }), "liten pakke"], [F.prislapp({ navn: "Havregryn", pris: 28, mengde: "1 kg", enhetspris: "28 kr per kg" }), "stor pakke"]], 170) },
    { t: "Mangler enhetsprisen? Regn den ut. En pakke på 500 g koster 18 kr. To slike pakker er 1000 g, altså 1 kg.\n\n$2 \\cdot 18 = 36$ kr per kg\n\nEr pakka på 200 g, trengs det 5 pakker til en kilo. Er den på 250 g, trengs det 4." },
    { t: "Skal du vite hva **måltidet** koster, regner du bare med det du **bruker**. En pose mel på 2 kg koster 24 kr, men pannekakene trenger bare 200 g. Det er en tidel av posen, og da koster melet 2,40 kr.", f: F.kjokkenvekt({ g: 200, ting: "mel" }) },
    { t: "Så legger du sammen og deler på antall personer. Det kalles **porsjonspris**. Her koster middagen 72 kr til fire:\n\n$72 : 4 = 18$ kr per porsjon", f: F.tabell([["Pasta med tomatsaus", "Pris"], ["400 g pasta", "16 kr"], ["3 bokser tomater", "36 kr"], ["løk, hvitløk og olje", "8 kr"], ["litt revet ost", "12 kr"], ["**til sammen**", "**72 kr**"]]) },
    { t: "Slik blir maten billigere uten å bli dårligere:\n\n· Bruk det som er i **sesong**: rotgrønnsaker om vinteren, tomater om sommeren.\n· **Bønner, linser og kikerter** gir mye protein for lite penger.\n· **Fryste** grønnsaker og bær er omtrent like næringsrike som ferske, og blir ikke dårlige.\n· Vann fra springen er nesten gratis.\n· Lag dobbel porsjon, og frys halvparten.", f: rad([[F.mat("kikerter", { b: 84 }), "kikerter"], [F.mat("kalrot", { b: 84 }), "kålrot"], [F.mat("linser", { b: 84 }), "linser"]], 92) },
    { t: "**Tilbud** er bare billig hvis du skulle ha varen og får brukt den. Tre poser salat for prisen av to er dyrt hvis den ene havner i søpla. Skriv **handleliste**, og se i kjøleskapet før du går. Da kjøper du det du trenger, og kaster mindre." },
    { t: "Lag pasta med tomatsaus, og regn ut porsjonsprisen selv. Se på hyllelappene eller kvitteringen. Skriv opp hvor mye du **brukte** av hver pakke. Hva ble svaret?", f: F.oppskrift({ tittel: "Pasta med tomatsaus", porsjoner: 4, tid: "30 min", voksen: "ved komfyren", bilde: F.rett("pasta"), ting: [[1, "", "løk"], [2, "", "fedd hvitløk"], [2, "ss", "rapsolje"], [3, "", "bokser hakkede tomater (400 g i hver)"], [1, "ts", "tørket oregano"], [0.5, "ts", "salt"], [400, "g", "pasta, gjerne grov"], ["", "", "litt revet ost"]], utstyr: ["to kjeler", "skjærefjøl", "grønnsakskniv", "dørslag"], steg: ["Hakk løk og hvitløk smått.", "Fres løken i oljen på middels varme i 5 minutter. Ha i hvitløken det siste minuttet.", "Ha i tomater, oregano og salt. La sausen småkoke uten lokk i 15 minutter, så den blir tykk.", "Kok pastaen i mye vann så lenge det står på pakka.", "Hell av vannet i dørslaget, bort fra deg selv. Dampen er varm.", "Bland pasta og saus. Dryss ost over."], tips: "Har du en slapp gulrot eller paprika, kan den rives i sausen. Med en boks linser får dere mer protein for noen få kroner." }) }
  ],
  S: [{ n: [1, 5], sp: "Gir dette vanligvis mer eller mindre mat for pengene?", k: ["Mer for pengene", "Mindre for pengene"], t: `0 # å se på prisen per kilo
0 # å skrive handleliste # Da kjøper du det du trenger.
0 # grønnsaker i sesong
0 # å lage dobbel porsjon og fryse resten
0 # kikerter i stedet for kjøtt i gryta
0 # vann fra springen
0 # å spise opp restene
0 # varer som er satt ned fordi de går ut på dato i dag, når du skal bruke dem i dag
1 # å handle når du er skrubbsulten # Da havner det ofte mer i kurven enn du trenger.
1 # vann på flaske
1 # ferdig skåret frukt i små begre # Du betaler for arbeidet og emballasjen.
1 # tre for to av noe du ikke rekker å spise # Det som kastes, er også betalt.
1 # små pakker med bare to kjeks i
1 # å handle uten å se i kjøleskapet først` }],
  Q: `1 # Hva forteller **enhetsprisen** på hyllelappen? # Hva én kilo eller én liter koster # Hvor mange enheter butikken har igjen|Hva varen kostet i fjor|Hva varen koster hvis du kjøper to # Den gjør at vi kan sammenligne pakker som er ulikt store. # Se på den lille skriften. # lappen
1 # Hva er lurt å gjøre før du går i butikken? # Se i kjøleskapet og skrive liste # Bli så sulten som mulig~Da kjøper vi ofte mer enn vi trenger.|Legge igjen posen hjemme|Kaste det som er i kjøleskapet # Da vet du hva dere har, og hva dere mangler. # Hva vil du unngå å kjøpe dobbelt?
1 # Hva betyr **porsjonspris**? # Hva maten koster for én person # Hva hele handleturen koster|Hva én kilo mat koster|Hva kokken får betalt # Del det maten koster til sammen, på antall porsjoner. # Hva er en porsjon?
1 # Tabellen viser tre gryter til fire. Hva er billigst? # gryta med kikerter # gryta med storfekjøtt|gryta med kylling|de koster like mye # 45 kr er minst. Kikerter er en rimelig kilde til protein. # Finn det minste tallet. # gryter
1 # «3 for 2» på salat. Når er det et godt kjøp? # Når dere får spist alle tre # Alltid, for én er gratis|Når den ene kan kastes|Aldri, for tilbud er ulovlig # Mat som kastes, er penger rett i søpla. # Hva skjer med den tredje?
2 # Se på tabellen. Hva koster gryta med kylling per person? # 22,50 kr # 90 kr|30 kr|45 kr # 90 : 4 = 22,50. # Den er til fire personer. # gryter
2 # Du bruker 200 g mel fra en pose på 2 kg til 24 kr. Hvordan finner du ut hva melet koster? # Deler prisen på 10 # Deler prisen på 2|Ganger prisen med 200|Bruker hele prisen, 24 kr # 200 g er en tidel av 2000 g. 24 : 10 = 2,40 kr. # Hvor mange ganger går 200 i 2000?
2 # Hvorfor er grønnsaker i sesong ofte billigere? # Det er mye av dem på samme tid # De har dårligere smak da|De er små og veier lite|Butikken får dem gratis av bøndene # Når det er mye av noe, går prisen ofte ned. # Hva skjer når alle høster samtidig?
2 # Hva koster mest per kilo? # 200 g ost til 40 kr # 1 kg ost til 120 kr|500 g ost til 75 kr|400 g ost til 60 kr # 200 g til 40 kr er 200 kr per kg. De andre koster 120, 150 og 150 kr per kg. # Regn ut prisen på 1 kg av hver.
2 # Butikken har satt lappen «− 40 %» på en pakke kylling som går ut i dag. Når er det lurt å kjøpe den? # Når den stekes eller fryses i dag # Når den skal ligge i kjøleskapet til neste uke|Aldri, for den er giftig|Bare når den er rosa # Da sparer du penger, og maten blir ikke kastet. # Hva må skje med den samme dag?
3 # To brød koster 40 kr hver, og det ene veier 750 g, det andre 1000 g. Hva er sant? # Det på 1000 g er billigst per kilo # De koster like mye per kilo|Det på 750 g er billigst per kilo|Vi kan ikke sammenligne brød # Samme pris, men mer brød. Kiloprisen blir lavere. # Hvor mye får du for 40 kr?
3 # Tabellen viser to lunsjer. Hvor mye sparer du på en uke med fem skoledager når du tar med matpakke? # 230 kr # 46 kr~Det er for én dag.|275 kr|45 kr # 55 − 9 = 46 kr hver dag, og 5 · 46 = 230 kr. # Finn forskjellen på én dag først. # lunsj
3 # Hvorfor er ikke den største pakka alltid best å kjøpe? # Vi kan ende med å kaste resten # Store pakker veier egentlig mindre|Store pakker har aldri dato|Den er alltid dyrere per kilo # Og noen ganger er den lille pakka på tilbud og faktisk billigst per kilo. # Hva skjer hvis du bare trenger litt?
3 # Hvilke bytter gjør vanligvis en gryte billigere? # halvparten av kjøttet byttet med linser|kålrot i januar i stedet for squash # hakkede tomater byttet med sushi|vann fra springen byttet med flaskevann # Belgvekster og grønnsaker i sesong koster lite. # Hva er i sesong, og hva har mye protein for lite penger?
3 # En rett koster 96 kr til 4 personer. Hva koster den til 6 personer? # 144 kr # 98 kr|102 kr|192 kr # 96 : 4 = 24 kr per person, og 6 · 24 = 144 kr. # Finn porsjonsprisen først.
4 # Hva er en god grunn til at ferdigmat ofte koster mer enn det du lager selv? # Du betaler for arbeid og emballasje # Den har alltid mer kjøtt i seg|Den varer aldri lenger enn en dag|Butikken må betale for vannet i maten # Noen har kuttet, kokt, pakket og kjørt maten. Noen ganger er tiden du sparer, verdt det. # Hva har noen gjort for deg?
4 # Zara lager 12 rundstykker. Ingrediensene koster 18 kr og strømmen 3 kr. Hva koster ett rundstykke? # 1,75 kr # 1,50 kr~Husk strømmen.|2,10 kr|21 kr # 18 + 3 = 21 kr, og 21 : 12 = 1,75 kr. # Legg sammen alt det koster først.
4 # Kikerter: tørre til 40 kr per kg eller hermetiske til 35 kr per kg (uten lake). 1 kg tørre blir til omtrent 2 ½ kg ferdige. Hva er billigst når de er kokt? # de tørre # de hermetiske~Se på hvor mye de tørre veier når de er kokt.|de koster det samme|det kan ikke regnes ut # 40 kr gir 2,5 kg ferdige, altså 16 kr per kg. Men de tørre må ligge i vann over natta og kokes lenge. # Hvor mange kilo ferdige kikerter får du for 40 kr?
4 # Hvilken pris bruker du når du vil vite hva **måltidet** koster? # prisen på det du brukte av hver pakke # prisen på alle pakkene du har hjemme|den dyreste varen ganget med antall personer|bare prisen på kjøttet # Resten av melet og oljen brukes en annen dag. # Bruker du hele melposen?
4 # Prisen på pakka er lettest å se på hyllelappen. Hvorfor bør du likevel lete etter den lille prisen? # Den viser hva én kilo eller liter koster # Den viser hva du skal betale i kassen|Den viser hva varen kostet i fjor|Den viser hva butikken har betalt for varen # Butikkene må vise enhetsprisen på de fleste matvarene. Med den kan du sammenligne pakker i ulik størrelse. # Hvilket tall kan du bruke når pakkene er ulike?
5 # Dere har 200 kr til middag for åtte. Hva er riktig regnestykke for hvor mye hver porsjon kan koste? # 200 : 8 = 25 kr # 200 · 8 = 1600 kr|200 − 8 = 192 kr|8 : 200 = 0,04 kr # Hver porsjon kan koste høyst 25 kr. # Pengene skal deles likt på alle porsjonene.
5 # En familie kaster 300 kr i mat hver måned. Hvor mange kroner er det på et år? # 3600 kr # 1200 kr|3000 kr|36 000 kr # 12 måneder · 300 kr = 3600 kr. Det er et tenkt eksempel, men viser hvorfor det lønner seg å bruke restene. # Hvor mange måneder er det i et år?
5 # En kiwi koster 5 kr, og en appelsin koster 6 kr. Appelsinen veier dobbelt så mye. Hva er sant? # Appelsinen er billigst per kilo # Kiwien er billigst per kilo|De koster like mye per kilo|Prisen per stykk er den samme som prisen per kilo # To kiwier veier like mye som én appelsin og koster 10 kr. # Hva koster like mye kiwi?
5 # Oppskriften trenger 1 ss av et krydder du aldri bruker. Glasset koster 30 kr. Hva er lurest? # Bytte til et krydder dere har # Kjøpe tre glass fordi det er tilbud|La være å lage maten|Bruke hele glasset i gryta # Oppskrifter kan endres. Paprika, karri eller oregano gjør ofte nytten, og du sparer 30 kr. # Må alt i en oppskrift være akkurat likt?
5 # Hvilke av disse påvirker prisen på maten i butikken? # årstid|hvor langt den er fraktet|hvor mye arbeid som er gjort # hvilken farge handlekurven har # Avling, frakt, arbeid og emballasje koster penger. Derfor kan prisen på samme vare endre seg i løpet av året. # Hvem har gjort noe med maten på veien?`,
  P: `1 # Handleliste gjør at vi kjøper det vi trenger # Handleliste gjør at maten blir dyrere
1 # Enhetsprisen er prisen for en kilo eller en liter # Enhetsprisen er prisen for hele pakka
2 # En stor pakke kan være dyrere per kilo enn en liten # En stor pakke er alltid billigst per kilo
2 # Tilbud er bare billig hvis du får brukt varen # Det lønner seg alltid å kjøpe det som er på tilbud
3 # Linser og kikerter gir mye protein for lite penger # Bare kjøtt og fisk har protein
3 # Porsjonsprisen er summen delt på antall porsjoner # Porsjonsprisen er summen ganget med antall porsjoner
4 # Fryste grønnsaker er omtrent like næringsrike som ferske # Fryste grønnsaker har nesten ingen næring
4 # Mat som kastes, har du også betalt for # Mat som kastes, koster ingenting
5 # Prisen på en vare kan endre seg med årstiden # En vare koster alltid det samme hele året`,
  B: `1 # handleliste # det du skal kjøpe, skrevet ned på forhånd
1 # kvittering # lappen som viser hva du har betalt for
2 # enhetspris # prisen for én kilo eller én liter
2 # porsjonspris # det maten koster for én person
2 # rabatt # det en vare er satt ned med
3 # budsjett # en plan for hva pengene skal brukes til
3 # i sesong # når noe er modent og det er mye av det
4 # emballasje # det maten er pakket inn i
4 # råvare # mat som ikke er gjort noe med ennå`,
  K: `2 # Hvordan regner du ut hva middagen koster per person? # Skriv opp alt du bruker|Finn prisen på det du bruker av hver vare|Legg sammen prisene|Del på antall personer # Først summen, så delingen. # Hva må du vite før du kan legge sammen?
3 # Sorter fra lavest til høyest **kilopris** (tenkte priser). # 2 kg poteter til 40 kr|1 kg gulrøtter til 25 kr|500 g pasta til 18 kr|400 g kjøttdeig til 60 kr|250 g nøtter til 50 kr # 20, 25, 36, 150 og 200 kr per kg. # Regn alt om til 1 kg.
4 # Du skal lage middag til klassen for lite penger. Sett stegene i rekkefølge. # Bestem hvor mange som skal spise|Velg en rett som passer til pengene|Regn om oppskriften|Se hva dere har fra før|Skriv liste over det som mangler # Lista kommer til slutt, når du vet hva dere trenger og hva dere har. # Hva må du vite aller først?`,
  X: [[2.2, 1, 5, kvitQ], [1.3, 2, 5, delQ], [1.6, 2, 5, kiloQ], [1.6, 1, 5, lappQ], [1.3, 2, 5, tilbQ]],
  rask: (r, n) => { const a = r.hel(1, 3); if (a === 1) { const q = r.av([4, 5, 6, 8]), p = r.av([10, 12, 15, 20, 25]); return { q: `${p * q} kr delt på ${q}`, svar: `${p} kr`, feil: r.trekk([p + 5, p + 2, p - 3, p * 2], 3).map(x => `${x} kr`) }; } if (a === 2) { const g = r.av([[500, 2], [250, 4], [200, 5]]), p = r.av([10, 15, 20, 30, 40]); return { q: `${g[0]} g for ${p} kr. Kilopris?`, svar: `${p * g[1]} kr`, feil: [p * g[1] + p, p, p * (g[1] - 1) === p ? p * 3 : p * (g[1] - 1)].filter((x, i, l) => l.indexOf(x) === i && x !== p * g[1]).map(x => `${x} kr`) }; } const p = r.av([20, 40, 60, 80, 120]), q = r.av([[50, .5], [25, .75], [10, .9]]); return { q: `${p} kr minus ${q[0]} %`, svar: `${p * q[1]} kr`, feil: [...new Set([Math.round(p * (1 - q[1])), p - 5, p + 10, p])].filter(x => x !== p * q[1]).slice(0, 3).map(x => `${x} kr`) }; }
});

/* ============================== SPIS OPP: MATSVINN OG RESTER ============================== */
/* Kilo per innbygger i 2024 (Matvett). Tallene står også på tegningen */
const SVINN = [["hjemme", 35], ["industrien", 12], ["gården", 8], ["butikken", 7]];
const svinnQ = (r, n) => {
  const fig = F.soyler(r.bland(SVINN), { over: true }), slag = n < 3 ? r.hel(1, 2) : r.hel(2, 4), [a, b] = r.trekk(SVINN, 2).sort((x, y) => y[1] - x[1]), innl = "Så mange kilo mat ble kastet per innbygger i Norge i 2024.";
  if (slag === 1) { const mest = r.sjanse(.5); return { type: "valg", sp: `${innl} Hvor blir det kastet **${mest ? "mest" : "minst"}**, av de fire på figuren?`, fig, valg: SVINN.map(x => x[0]), svar: SVINN[mest ? 0 : 3][0], losning: mest ? "Hjemme hos folk: 35 kg per innbygger. Derfor betyr det mye hva hver av oss gjør." : "Butikkene kaster minst av disse fire: 7 kg per innbygger. Men husk at butikken også kan få oss til å kjøpe for mye.", hint: "Se på hvor høye søylene er." }; }
  if (slag === 2) return { type: "tall", sp: `${innl} Hvor mange kilo mer kastes det ${a[0] === "hjemme" ? "hjemme" : "i " + a[0]} enn ${b[0] === "gården" ? "på gården" : "i " + b[0]}?`.replace("i gården", "på gården"), fig, svar: a[1] - b[1], enhet: "kg", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]} kg**.`, hint: "Trekk den minste søylen fra den største." };
  if (slag === 3) { const p = r.av([2, 3, 4, 5]); return { type: "tall", sp: `${innl} Hvor mye mat er det **hjemme** hos ${p} personer på ett år, hvis de kaster like mye som gjennomsnittet?`, fig, svar: 35 * p, enhet: "kg", losning: `${p} · 35 = **${35 * p} kg**. Det er et gjennomsnitt. Noen kaster mye mindre, og noen mer.`, hint: "Hvor mye er det for én person?" }; }
  return { type: "tall", sp: `${innl} Tenk deg at vi klarer å **halvere** svinnet. Hvor mange kilo per person blir halvparten av det som kastes ${a[0] === "hjemme" ? "hjemme" : a[0] === "gården" ? "på gården" : "i " + a[0]}?`, fig, svar: a[1] / 2, enhet: "kg", losning: `Halvparten av ${a[1]} er **${tall(a[1] / 2)} kg**.`, hint: "Del på to." };
};
const klasseQ = (r, n) => { const e = r.av([20, 24, 25, 28, 30]), g = r.av([20, 25, 30, 40, 50]), d = e * g; if (n < 4) return { type: "tall", sp: `En klasse på **${e}** veier det de kaster etter lunsj. Hver elev kaster i snitt **${g} g**. Hvor mange gram blir det til sammen?`, svar: d, enhet: "g", losning: `${e} · ${g} = **${tall(d)} g**${d >= 1000 ? `, altså ${tall(d / 1000)} kg` : ""}.`, hint: "Hvor mange elever er det, og hvor mye kaster hver?" }; const mal = r.av([.5, .25, .2].filter(k => Number.isInteger(d * k))), ord = { .5: "halvparten", .25: "en firedel", .2: "en femdel" }[mal]; return { type: "tall", sp: `En klasse på **${e}** kaster i snitt **${g} g** hver etter lunsj. De vil kaste **${ord}** mindre. Hvor mange gram kan hele klassen da kaste per dag?`, svar: d - d * mal, enhet: "g", losning: `Nå: ${e} · ${g} = ${tall(d)} g. ${stor1(ord)} av det er ${tall(d * mal)} g. ${tall(d)} − ${tall(d * mal)} = **${tall(d - d * mal)} g**.`, hint: "Finn først hvor mye de kaster nå." }; };
const kastKr = (r, n) => { const l = r.trekk([["et halvt brød", 40, .5], ["en halv pose salat", 24, .5], ["et kvart kålhode", 24, .25], ["en liter melk", 20, 1], ["halve osten", 80, .5], ["en halv pakke skinke", 30, .5], ["to av fire bananer", 16, .5], ["et helt beger rømme", 22, 1], ["en firedel av kyllingen", 100, .25]], n < 4 ? 2 : 3), s = l.reduce((a, x) => a + x[1] * x[2], 0); return { type: "tall", sp: "En familie skriver opp maten de kastet denne uken. Hvor mye penger er det? (Tenkte priser.)", fig: F.tabell([["Kastet", "Hele kostet"], ...l.map(x => [x[0], x[1] + " kr"])]), svar: s, enhet: "kr", losning: `${l.map(x => x[2] === 1 ? `${x[1]}` : `${x[1]} : ${1 / x[2]}`).join(" + ")} = **${tall(s)} kr**.`, hint: "Regn ut hva den delen som ble kastet, kostet." }; };
/* Rester til ny mat */
const NYTT = [["mat:grovbrod", "tørt brød", "arme riddere", "Skivene suger til seg egg og melk og blir myke igjen."], ["mat:potet", "kokte poteter", "ovnsomelett", "Kokte poteter gjør omeletten mettende."], ["mat:banan", "brune bananer", "smoothie", "Brune bananer er søtere enn gule."], ["mat:ris", "kokt ris fra i går", "stekt ris", "Kald ris klistrer mindre når den stekes. Risen må ha stått i kjøleskapet."], ["mat:kyllinglar", "bein fra stekt kylling", "kraft til suppe", "Beina koker ut smak i vannet."], ["mat:eple", "skrukkete epler", "eplemos", "Eplene er myke fra før, så de koker fort ut."], ["mat:tomat", "myke tomater", "tomatsaus", "Myke tomater er saftige og søte."], ["mat:yoghurt", "en slant yoghurt", "dressing", "Yoghurt med sitron og urter er god til salat."]];
const nyttQ = (r, n) => { if (n > 1 && r.sjanse(.5) || n > 3) { const l = r.trekk(NYTT, n < 4 ? 4 : 5); return { type: "par", sp: "Hvilken rett passer best til hver rest?", par: l.map(x => [bit(x[0], x[1], 70), x[2]]), losning: l.map(x => `**${stor1(x[1])} → ${x[2]}.** ${x[3]}`).join("\n"), hint: "Tenk på hvordan resten kjennes: tørr, myk, søt eller mettende." }; } const x = r.av(NYTT); return { type: "valg", sp: `Du har **${x[1]}**. Hva passer det best å lage?`, fig: tegn1(x[0], 130), svar: x[2], feil: r.trekk(NYTT.filter(y => y !== x && !(/omelett|tomatsaus|dressing/.test(y[2]) && /ris|tomat|brød/.test(x[1])) && !(y[2] === "smoothie" && /yoghurt|epler/.test(x[1])) && !(y[2] === "ovnsomelett" && /tomat|kylling/.test(x[1])) && !(/kraft/.test(y[2]) && /tomat|poteter/.test(x[1])) && !(/dressing/.test(y[2]) && /epler|bananer/.test(x[1])) && !(y[2] === "stekt ris" && /poteter/.test(x[1]))), 3).map(y => y[2]), losning: x[3], hint: "Hva slags mat ligner resten på?" }; };
/* Datoen er gått ut: hva nå? */
const datoQ = (r, n) => {
  const best = r.sjanse(.6), d = r.hel(1, best ? 5 : 2), v = r.av(best ? [["yoghurt", "gronn"], ["melk"], ["egg"], ["knekkebrød"], ["gulost"], ["rømme"]] : [["kyllingfilet"], ["kjøttdeig"], ["fersk fisk"], ["kyllinglår"]])[0], V = ["Se, lukt og smak. Er den fin, kan den brukes.", "Kast den, uansett hvordan den ser ut.", "Kok den i ti minutter, så er den alltid trygg."];
  return { type: "valg", sp: `På pakka med **${v}** står det «${best ? "best før" : "siste forbruksdag"}», og datoen var for ${d === 1 ? "én dag" : tallord(d) + " dager"} siden. Varen har stått uåpnet i kjøleskapet. Hva gjør du?`, valg: V, svar: V[best ? 0 : 1], losning: best ? "«Best før» handler om kvalitet. Maten er ofte god lenge etterpå, så bruk sansene." : "«Siste forbruksdag» står på mat som kan bli farlig uten at du merker det. Den skulle vært brukt eller frosset før datoen.", hint: "Handler ordene på pakka om kvalitet eller om trygghet?" };
};
FIG.eple = () => F.mat("eple", { b: 130 });
FIG.dagbok = () => F.tabell([["Kastet på skolekjøkkenet", "Uke 1", "Uke 2"], ["for mye kokt ris og pasta", "900 g", "300 g"], ["skall og skrell", "800 g", "800 g"], ["mat som var gått ut", "300 g", "200 g"]]);
FIG.hylle = () => F.bilde("kjoleskapet", { navn: ["ferdig", "gront"] });
lag({
  id: "mh6-matsvinn", kap: "Regne og handle", navn: "Spis opp: mindre matsvinn", ikon: "♻️", om: "Hvor maten kastes, og hvordan rester blir til ny mat.",
  forklar: () => [
    { t: "Tenk deg at du kjøper en full bærepose med mat, går ut av butikken og tømmer den rett i søpla. Det høres rart ut. Likevel kaster vi mye god mat. I 2024 ble det **73 kilo** for hver person i Norge. Omtrent halvparten av det ble kastet **hjemme**.", f: F.mat("eple", { b: 120 }) },
    { t: "Trykk på stedene og se hvor maten blir borte. De siste kiloene kastes blant annet på restauranter og i fiskeindustrien.", f: F.bilde("matsvinn", { utforsk: { gaard: ["gården: 10 kg", "Gulrøtter med tre bein og poteter som er for små, blir ofte sortert bort. De smaker like godt."], industri: ["industrien: 13 kg", "Endestykker, prøver og mat som ble feil i maskinene."], butikk: ["butikken: 8 kg", "Varer som går ut på dato, og brød som er igjen om kvelden. Derfor setter mange butikker ned prisen."], hjemme: ["hjemme: 35 kg", "Rester, frukt og grønt og brød er det vi kaster mest av."] } }) },
    { t: "**Matsvinn** er mat som **kunne vært spist**. Et brunt eple og ris som ble kokt for mye, er svinn. **Skrell, bein, kaffegrut og eggeskall** er ikke svinn, for det spiser vi ikke. Det er **matavfall**. Mange steder blir det til biogass og gjødsel. Det er bra, men det er mye bedre om maten blir spist." },
    { t: "Når mat kastes, kastes også alt som ble brukt på veien: vann, jord, fôr, strøm, frakt, arbeid og penger. Noen steder i verden mangler folk mat. Maten i søpla vår kan ikke sendes dit, men når vi kjøper mindre enn vi ellers ville kastet, trenger vi mindre jord og energi." },
    { t: "Slik blir det mindre svinn på kjøkkenet:\n\n1. **Se** i kjøleskapet før du handler.\n2. **Mål opp** ris og pasta: omtrent ¾ dl ris eller 80–100 g pasta til hver.\n3. **Eldst fram:** Sett det som må brukes først, foran.\n4. **Kjøl eller frys** restene samme dag, og skriv dato på.\n5. **Bruk sansene** på mat som er «best før». «Siste forbruksdag» skal du følge.", f: F.bilde("kjoleskapet", { navn: ["ferdig", "gront"] }) },
    { t: "Rester er ikke dårlig mat. De er **halvferdig** mat! Trykk på bildene, og se hva de kan bli til.", f: F.bilde("rester", { utforsk: true }) },
    { t: "Mye handler om å **lagre riktig**:\n\n· **Brød** holder seg best i fryseren, skåret i skiver.\n· **Bananer og epler** slipper ut en gass som gjør annen frukt fortere moden. Legg dem for seg.\n· **Poteter** vil ha det mørkt og kjølig.\n· **Slappe gulrøtter og salat** blir sprø igjen i iskaldt vann.\n· **Tomater** smaker best når de ikke ligger i kjøleskapet.", f: rad([[F.mat("banan", { b: 84 }), "for seg selv"], [F.mat("potet", { b: 84 }), "mørkt"], [F.mat("gulrot", { b: 84 }), "i kaldt vann"]], 92) },
    { t: "Lag en ovnsomelett av det som finnes. Oppskriften bestemmer eggene. **Du** bestemmer resten. Se etter kokte poteter, slapp paprika, litt brokkoli eller en bit ost.", f: F.oppskrift({ tittel: "Ovnsomelett med rester", porsjoner: 4, tid: "50 min", ovn: "180 grader", voksen: "ved ovnen", bilde: F.rett("omelett"), ting: [[8, "", "egg"], [2, "dl", "melk"], [0.5, "ts", "salt"], [2, "krm", "pepper"], [5, "dl", "kokte rester og grønnsaker i biter"], [1, "dl", "revet ost"], [1, "ts", "rapsolje til formen"]], utstyr: ["skjærefjøl", "kniv", "bolle", "visp", "ildfast form (ca. 20 x 30 cm)", "grytekluter"], steg: ["Sett ovnen på 180 grader. Smør formen med litt olje.", "Se og lukt på restene. De skal ha stått i kjøleskapet, og ikke være eldre enn 2–4 dager.", "Skjær alt i små biter, og legg dem i formen. Rå grønnsaker som løk og gulrot kutter du ekstra tynt.", "Visp egg, melk, salt og pepper. Hell det over.", "Dryss osten på toppen.", "Stek midt i ovnen i 30–35 minutter, til midten er fast og ikke renner."], tips: "Er restene salte, som skinke eller fetaost, trenger du mindre salt. Omeletten er god kald i matboksen dagen etter." }) }
  ],
  I: [{ b: "matsvinn", n: [1, 3], d: `1 # gaard # gården # sorterer bort gulrøtter med rar form
1 # industri # matindustrien # har endestykker og mat som ble feil i maskinen
1 # butikk # butikken # har varer som går ut på dato i hylla
1 # hjemme # kjøkkenet hjemme # er stedet der det kastes mest`, ikke: ["tall"] }, { b: "sorteringskjokken", n: [1, 3], hv: "Trykk på dunken for", d: `1 # mat # matavfall # er til skrell, bein og kaffegrut
1 # papir # papp og papir # er til eggekartonger og melposer
1 # plast # plast # er til emballasje som rømmebegre og pålegg
2 # glass # glass og metall # er til hermetikkbokser og syltetøyglass
2 # rest # restavfall # er til det som ikke kan bli til noe nytt`, ikke: ["tall", "navn"] }],
  S: [{ n: [1, 4], sp: "Er dette matsvinn, eller er det matavfall som ikke kan spises?", k: ["Matsvinn", "Matavfall"], hint: "Kunne noen ha spist det?", t: `0 # halvspist skive med ost # Den kunne vært spist senere eller smurt mindre.
0 # brun banan # Den er søt og fin i smoothie.
0 # ris det ble kokt for mye av
0 # skalker av brød
0 # uåpnet yoghurt som var best før i går # Den er ofte like god.
0 # et eple med en liten flekk
0 # slapp salat
1 # eggeskall
1 # kaffegrut
1 # fiskebein
1 # bananskall
1 # skall av løk
1 # kyllingbein # De kan kokes til kraft først!
1 # teposer` }, { n: [2, 5], sp: "Blir det mer eller mindre svinn av dette?", k: ["Mindre svinn", "Mer svinn"], t: `0 # fryse brødet i skiver
0 # sette det eldste fremst i kjøleskapet
0 # måle opp risen før du koker
0 # ha en fast restedag i uka # Da er det lett å huske.
0 # forsyne seg med litt først, og så ta mer
0 # skrive dato på bokser i fryseren
0 # kjøpe gulrøtter i løs vekt når du trenger to
1 # kjøpe tre for to hver gang
1 # la restene stå framme til neste dag
1 # kaste alt på «best før»-datoen # Best før betyr ikke dårlig etter.
1 # fylle tallerkenen helt opp med en gang
1 # sette de nye varene foran de gamle
1 # koke pasta på øyemål til mange` }],
  Q: `1 # Hva er **matsvinn**? # Mat som kunne vært spist, men blir kastet # All mat som er kjøpt på tilbud|Skrell og bein som ikke kan spises~Det er matavfall.|Mat som er blitt spist av andre # Svinn er god mat som havner i søpla. # Tenk på det brune eplet.
1 # Hvor kastes det mest mat i Norge? # hjemme hos folk # i butikkene~Butikkene kaster mye, men mindre enn alle hjem til sammen.|på gårdene|på skolene # Omtrent halvparten av svinnet er hjemme. Derfor kan vi gjøre mye selv. # Hvor er det flest kjøkken?
1 # Hva kan du gjøre med brød som er blitt tørt? # Lage arme riddere # Legge det i kjøleskapet, så det blir ferskt|Bare kaste det, tørt brød er farlig|Vaske det i vann # Tørt brød er ikke farlig. Det suger til seg egg og melk. Er det mugg på det, skal det kastes. # Hva suger godt til seg melk? # mat:grovbrod
1 # Hva er lurt når du forsyner deg? # Ta litt først, og så mer hvis du vil # Ta så mye at det renner over|Ta bare det du ikke liker|Ta alt med en gang, så slipper du å gå igjen # Mat som er igjen på fatet, kan bli til rester. Mat på tallerkenen blir ofte kastet. # Når kan resten spares?
1 # Hva betyr det å sette «eldst fram» i kjøleskapet? # Det som må brukes først, står foran # Den eldste i familien får velge|Gammel mat skal kastes først|Det som er nyest, skal spises først # Det vi ser, det bruker vi. # Hva ser du når du åpner døra?
1 # Hvilke av disse er matsvinn? # et eple med en flekk|for mye kokt pasta # eggeskall|kaffegrut # Eplet og pastaen kunne vært spist. # Hva kan spises?
2 # Hvor lenge bør rester av middag høyst stå i kjøleskapet? # 2–4 dager # 2 timer~Det er så lenge maten kan stå framme.|2–4 uker|til det lukter # Rekker dere ikke å spise dem, kan de fryses med en gang. # Lenger enn en natt, kortere enn en uke.
2 # Hvilken lagring gjør at frukten modnes **fortere** enn du vil? # Bananer sammen med pærer # Pærer alene i kjøleskapet|Bær i fryseren|Epler i en egen pose # Bananer slipper ut en gass som gjør annen frukt moden. Det kan du også bruke med vilje når en avokado er hard. # Hvem lager gassen?
2 # Du har kokt for mye pasta. Hva er det beste å gjøre med den? # Kjøle den raskt og bruke den i en salat # La den stå i kjelen på komfyren|Skylle den ned i vasken|Koke den en time til, så den holder seg # Kjøl den fort, sett den i kjøleskapet, og bruk den i morgen. # Hva må skje først med varme rester?
2 # Hvorfor er det bedre å **spise** maten enn at den blir til biogass? # Vi får bruk for alt arbeidet bak maten # Biogass kan ikke brukes til noe|Biogass blir bare laget av plast|Mat i dunken blir borte uten at noe skjer # Biogassen gir bare tilbake litt av energien som gikk med til å lage maten. # Hva var brukt på å dyrke, frakte og lage maten?
2 # Hvor mye pasta er omtrent passe å koke til én person? # 80–100 g # 10 g|300–400 g|1 kg # Mål eller vei, så slipper du å gjette. # Tenk på at en pakke på 500 g rekker til fem eller seks.
3 # Tabellen viser hva et skolekjøkken kastet. Hvor mye **svinn** var det i uke 1? # 1200 g # 2000 g~Skall og skrell er ikke svinn.|800 g|900 g # 900 g ris og pasta + 300 g mat som var gått ut = 1200 g. # Hva av dette kunne vært spist? # dagbok
3 # Se på tabellen. Hva har skolekjøkkenet sannsynligvis gjort annerledes i uke 2? # Målt opp ris og pasta før de kokte # Skrelt færre gulrøtter|Laget mat til mange flere|Sluttet å veie søpla # Mengden med ris og pasta gikk fra 900 til 300 g. Det andre er nesten likt. # Hvilken linje har endret seg mest? # dagbok
3 # Hva er lurest å gjøre med restene når dere skal reise bort i morgen? # Fryse dem med navn og dato # Sette dem i kjøleskapet til dere kommer hjem|La dem stå på benken med lokk|Spise alt, selv om dere er stappmette # I fryseren holder de seg i måneder. # Hvor holder mat seg lengst?
3 # Hvilke påstander er gode grunner til å kaste mindre mat? # det sparer penger|det sparer vann og jord|det gir mindre utslipp # det gjør maten saltere # Alt som ble brukt på å lage maten, blir brukt til noe nyttig. # Hva har det kostet å lage maten?
3 # Hvorfor setter mange butikker ned prisen på varer som snart går ut på dato? # Da blir de kjøpt i stedet for kastet # Da er de allerede blitt dårlige|Butikken har for lite plass på taket|Reglene sier at gammel mat skal være gratis # Butikken får litt penger, du får billig mat, og ingenting kastes. # Hvem tjener på det?
3 # Hva gjør du med gulrøtter som er blitt slappe? # Legger dem i iskaldt vann eller lager suppe # Kaster dem, for de er giftige|Steker dem i sola|Skreller dem og legger dem på benken # De har bare mistet vann. I kaldt vann suger de det til seg igjen. # Hva har gulroten mistet? # mat:gulrot
4 # En familie kaster mest frukt. Hvilket tiltak treffer best? # Kjøpe mindre om gangen, og oftere # Kjøpe større poser, fordi kiloprisen er lavere|Slutte å spise frukt|Kaste frukten før den blir brun # Da rekker de å spise den. Bær og frukt i biter kan også fryses til smoothie. # Hva er grunnen til at frukten blir dårlig?
4 # «Mat i søpla spiller ingen rolle, for den råtner jo.» Hva er det beste svaret? # Vannet, jorda og arbeidet er likevel brukt opp # Det stemmer, naturen får alt tilbake|Det stemmer hvis søpla tømmes ofte|Mat kan ikke råtne i Norge # Å lage maten gir mest utslipp. Det får vi ikke tilbake av at den råtner. # Hva skjedde før maten kom til kjøkkenet?
4 # Hvorfor er rester av en gryterett ofte like gode dagen etter? # Smakene får tid til å blande seg # Kjøtt vokser i kjøleskapet|Alle vitaminene er blitt flere|Kulde gjør all mat søtere # Krydderet trekker inn i maten. Kjøl den fort, og varm den til 75 °C. # Hva gjør krydderet mens det venter?
4 # Tørt brød til 40 personer blir til skoleretten arme riddere: 1 skive til hver. Et brød gir 16 skiver. Hvor mange brød trengs? # 3 # 2|4|16 # 40 : 16 = 2,5. Du trenger altså 3 brød og får 8 skiver til overs. # Rekker to brød?
4 # Hva er forskjellen på å **sortere** matavfall og å hindre **matsvinn**? # Sortering hjelper etterpå, mindre svinn hjelper først # Det er to ord for akkurat det samme|Sortering er for voksne, svinn er for barn|Den som sorterer, kan kaste så mye som helst # Sortering er bra for skrell og bein. Men aller best er det at god mat aldri havner i dunken. # Hva skjer først?
5 # Butikken selger poser med tre paprika. Du trenger én. Hva gir minst svinn? # Kjøpe én i løs vekt, selv om den er dyrere per kilo # Kjøpe posen, for da er hver paprika billigst|Kjøpe to poser til neste måned|Kjøpe posen og gi de to siste til restavfallet # Kiloprisen er ikke alt. To paprika i søpla er heller ikke billig. Har du en plan for de to andre, kan posen være lur. # Hva skjer med de to du ikke trenger?
5 # Hva kan være et problem med å bare regne **kilo** når vi måler matsvinn? # En kilo kjøtt og en kilo salat har ulikt utslipp # Kilo kan ikke brukes på mat|Vekta blir trist av å veie søppel|Mat har ingen vekt etter at den er kastet # Storfekjøtt og ost krever mye mer enn grønnsaker. Derfor er det ekstra lurt å bruke opp dem. # Er all mat like krevende å lage?
5 # Klassen vil finne ut hvorfor de kaster så mye av matpakken. Hvilken framgangsmåte gir best svar? # Veie og skrive opp hva og hvorfor i to uker, uten navn # Spørre læreren hva læreren tror|Veie søpla én gang etter jul|Henge opp en liste med navn på dem som kaster mest # Da ser de både hva og hvorfor: for kort tid, for mye mat, eller mat som er blitt lunken. Ingen skal henges ut. # Hva må dere vite for å gjøre noe med det?
5 # I 2025 vedtok Stortinget en lov mot matsvinn. Hvem gjelder den? # Bedrifter som lager og selger mat # Alle som har et kjøleskap hjemme|Bare folk under 18 år|Restene i matboksen din # Loven skal få bedrifter til å gi bort mat eller sette ned prisen før noe kastes. Hjemme bestemmer vi selv. # Hvem har svært mye mat på en gang?`,
  P: `1 # Omtrent halvparten av matsvinnet er hjemme # Nesten alt matsvinnet er i butikkene
1 # Brune bananer er søte og fine i smoothie # Brune bananer må kastes
2 # Eggeskall og kaffegrut er matavfall, ikke svinn # Eggeskall og kaffegrut er matsvinn
2 # Mat som er «best før» i går, kan ofte spises # Mat som er «best før» i går, er farlig
3 # Tørt brød uten mugg kan brukes til ny mat # Tørt brød er like farlig som brød med mugg
3 # Når vi kaster mat, kaster vi også vann og arbeid # Mat som råtner, gir alt tilbake til naturen
3 # Restene må kjøles før de kan spares # Rester holder seg best lunkne under lokk
4 # Mugg i brød har tråder du ikke ser, så hele brødet må kastes # Brød med mugg er trygt når du skjærer bort flekken
4 # Å kaste mindre er bedre enn å sortere mer # Sorterer vi godt, spiller det ingen rolle hvor mye mat vi kaster
5 # En kilo ost har kostet naturen mer enn en kilo gulrot # Alle slags mat koster naturen like mye`,
  B: `1 # matsvinn # mat som kunne vært spist, men blir kastet
1 # rester # mat som er til overs og kan brukes igjen
2 # matavfall # skrell, bein og annet som ikke kan spises
2 # kildesortering # å legge avfallet i riktig dunk
2 # best før # datoen maten holder full kvalitet til
3 # biogass # gass laget av matavfall, til for eksempel busser
3 # siste forbruksdag # datoen mat som kan bli farlig, må brukes innen
4 # biogjødsel # næring til jorda, laget av matavfall
4 # restedag # en fast dag der vi spiser det som er til overs`,
  K: `2 # Det er kokt for mye suppe. Sett stegene i rekkefølge. # Fordel suppa i små bokser|Kjøl boksene i kaldt vann|Skriv navn og dato på lokket|Sett boksene i fryseren # Kald mat i fryseren fryser fort og varmer ikke opp det andre. # Hva må skje før suppa kan fryses?
3 # Hva er best for maten? Begynn med det **beste**. # Den blir spist av folk|Den blir til fôr for dyr|Den blir til biogass og gjødsel|Den blir brent som restavfall # Jo høyere opp, jo mer av arbeidet og næringen får vi bruk for. # Hvem var maten laget for?
4 # Klassen vil kaste mindre. Sett arbeidet i rekkefølge. # Vei det som kastes i en uke|Finn ut hva det er mest av|Velg ett tiltak og prøv det|Vei på nytt i en uke|Sammenlign tallene # Uten å veie først vet dere ikke om tiltaket virket. # Hva må dere vite før dere gjør noe?`,
  Y: `1 # Mat som kunne vært spist, er [matsvinn|matavfall]. Skrell og bein er [matavfall|matsvinn].
2 # Bananer slipper ut en [gass|saft|syre] som gjør annen frukt [moden|hard|sur]. Derfor bør de ligge [for seg selv|i fryseren].
3 # Rester skal [kjøles fort|stå lunkne], brukes innen [2–4 dager|2–4 uker] og varmes til [75|37] °C.
5 # Hvis målet er å halvere 35 kg, må det ned i [17,5|15|20] kg. Det krever først og fremst at vi [kjøper det vi bruker|sorterer mer].`,
  X: [[1.6, 1, 5, svinnQ], [1.3, 2, 5, klasseQ], [1.2, 3, 5, kastKr], [1.8, 1, 4, nyttQ], [1.4, 1, 4, datoQ]],
  rask: `Mat som kunne vært spist # svinn # skrell|avfall|kompost
Brune bananer # smoothie # kast|kraft|frityr
Tørt brød # arme riddere # sushi|saus|juice
Kokt ris fra i går # stekt ris # eplemos|vafler|kraft
Kyllingbein # kraft # smoothie|brød|dressing
Best før betyr # god kvalitet # farlig etter|må kastes|frossen
Rester varmes til # 75 °C # 37 °C|50 °C|20 °C
Rester i kjøleskap # 2–4 dager # 2–4 uker|2–4 måneder|2–4 timer
Kaster mest mat # hjemmene # butikkene|skolene|gårdene
Slapp gulrot # kaldt vann # sol|varmt vann|salt
Brød holder best i # fryser # vindu|bod|varmeskap
Eggeskall er # matavfall # svinn|plast|restavfall`
});
}
