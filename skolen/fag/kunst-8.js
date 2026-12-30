/* Skolen: kunst og håndverk, 8. trinn, del 1: verktøy, tre, keramikk, tekstil og livsløp. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-8.js. */
{
/* ---------- Hjelpere (de samme øverst i alle delfilene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur. «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   T tegne selv: grad # oppgave # ting å se etter|… # råd # forlegg (figur, «steg:kopp» eller tomt) # format
   N kjenne igjen: { l: "grad # id # navn # hva det er eller gjør", f: id => figur, navn: "Hva heter …?", vis: navn => "Hvilket bilde …?", om: "Hvilken beskrivelse …?" }
   I bilder med deler: { b: "hovel_deler", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
   S sortering, X egne oppgaver [vekt, fra grad, til grad, (r, n) => oppgave], V vekt på hver liste */
const R = s => s.trim().split("\n").filter(l => l.trim()).map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Figur på en linje: «v:hovel» (verktøy), «s:bjork» (stoffprøve), «t:bore.2» (steg 2 i en teknikk), «k:tapp» (treskjøt), «g:lavvo» (bygg), «d:karasjok» (drakt), «j:guksi» (gjenstand), «o:ranke» (ornament),
// «x:vask30» (vaskemerke), «p:krakk» (stol), «b:hovel_deler» (bilde), «a:skrik» (kunstverk), eller et navn i FIG. Flere skilles med +. Teksten for skjermlesere røper aldri svaret
const FIG = {};
const FIGURSLAG = { v: (id, b) => F.verktoy(id, { b: b || 130 }), s: (id, b) => F.stoffprove(id, { b: b || 130 }), t: (id, b, s) => F.teknikk(id, +s, { b: b || 300, alt: "En arbeidstegning som viser hender, verktøy og materiale" }), k: (id, b, s) => F.treskjot(id, { b: b || (s ? 200 : 340), vis: s || "begge", alt: "Tegning av en treskjøt" }), g: (id, b) => F.bygg(id, { b: b || 230, alt: "Tegning av et bygg" }), d: (id, b) => F.drakt(id, { b: b || 150, alt: "Tegning av et menneske i en drakt" }), j: (id, b) => F.gjenstand(id, { b: b || 170, alt: "Tegning av en gjenstand" }), o: (id, b) => F.ornament(id, { alt: "Et mønster" }), x: (id, b) => F.vaskemerke(id, { b: b || 90, alt: "Et vaskemerke" }), p: (id, b) => F.stol(id, { b: b || 130, alt: "Tegning av et sittemøbel" }), b: id => F.bilde(id), a: (id, b) => F.kunstverk(id, { alt: "Et kunstverk", ...(b ? { liten: true } : { maks: 330 }) }) };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const l = f.split("+"), en = (x, b) => { const [a, q] = x.trim().split(":"), [id, s] = (q || "").split("."); if (!FIGURSLAG[a]) throw new Error("mangler figur " + f); return FIGURSLAG[a](id, b, s); }; return l.length > 1 ? rad(l.map(x => [en(x, l.length > 3 ? 78 : 110)]), l.length > 3 ? 80 : l.length < 3 ? 150 : 112) : en(l[0]); };
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", tegnfelt: "Tegn lette hjelpestreker først. De kan viskes bort.", mask: "Følg tråden fra det siste stedet nåla gikk gjennom stoffet.", fargebland: "Begynn med fargen det er mest av, og juster litt om gangen.", monsterrute: "Tell ruter fra midten eller fra kanten." };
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
// Tegne selv: eleven krysser av for det som synes i tegningen
const tegne = (l, n, r) => { const x = r.av(nar(l, n)), steg = /^steg:/.test(x.forlegg || "") ? x.forlegg.slice(5) : ""; return { type: "tegnfelt", sp: x.sp, sjekk: x.sjekk, ...(steg ? { steg, forlegg: steg } : x.forlegg ? { forlegg: figur(x.forlegg) } : {}), ...(x.format ? { format: x.format } : {}), losning: x.los }; };
// Kjenne igjen: navnet til bildet, bildet til navnet, beskrivelsen til bildet, eller bilder og navn i par
const kjenn = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.l).map(([g, id, navn, om, ei]) => ({ n: +g, id, navn, om, ei: (ei || "").split(" ") }))), f = B.f, mulig = L.filter(x => x.n <= n), nye = mulig.filter(x => x.n >= n - 1), x = r.av(nye.length > 3 ? nye : mulig), andre = r.trekk(L.filter(y => y !== x && y.n <= n + 1 && !y.ei.includes(x.id) && !x.ei.includes(y.id)), 3), los = [{ t: `**${stor1(x.navn)}:** ${pkt(x.om)}`, f: f(x.id) }];
  const slag = velg(r, [[n < 4 && B.navn ? 3 : B.navn ? 1 : 0, "navn"], [B.vis ? 3 : 0, "vis"], [B.om ? n < 2 ? 1 : 3 : 0, "om"], [B.hva ? n < 3 ? 1 : 2.5 : 0, "hva"]].filter(z => z[0]));
  if (slag === "navn") return { type: "valg", sp: B.navn, fig: f(x.id), svar: x.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "vis") return { type: "valg", sp: B.vis(x.navn), svar: { f: f(x.id, B.b || 130) }, feil: andre.map(y => ({ f: f(y.id, B.b || 130) })), losning: los };
  if (slag === "hva") return { type: "valg", sp: `${B.hva}\n\n{lilla:«${pkt(stor1(x.om))}»}`, svar: x.navn, feil: andre.map(y => y.navn), losning: los };
  return { type: "valg", sp: B.om, fig: f(x.id), svar: stor1(pkt(x.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen. uten: deler som ikke skal kunne trykkes på
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.L || (B.L = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 && andre.length > 1 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(stor1(d.om))}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", T: TG = "", S = [], N = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h })), t = R(TG).map(([n, sp, sjekk, los, forlegg, format]) => ({ n: +n, sp: ny(sp), sjekk: D(sjekk), los: ny(los), forlegg, format }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, T: 1.2, N: 2, I: 2, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.T, nar(t, n).length && ((r, n) => tegne(t, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.N, N.some(x => har(x)(n)) && ((r, n) => kjenn(N, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "kunst", trinn: 8, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Regneoppdrag: gale svar uten like, og avrunding
const runde = (x, d = 0) => +(Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
const taloppg = (r, sp, svar, gale, enhet, o) => { const t = x => `${tall(x)}${enhet ? " " + enhet : ""}`, g = [...new Set(gale.filter(x => x > 0).map(t))].filter(x => x !== t(svar)); return { type: "valg", sp, svar: t(svar), feil: r.trekk(g, Math.min(3, g.length)), ...o }; };
/* ---------- slutt på hjelperne ---------- */

/* ============================== 1. VERKTØY ============================== */
// Kapp til flere like biter: ett sagspor regnes med for hver bit
const kappQ = (r, n) => {
  const sag = r.av([["ryggsaga", 1], ["fuksvansen", 2], ["fuksvansen", 3]]), k = sag[1], L = r.av(n < 4 ? [120, 150, 180, 200, 240, 260, 300, 320] : [135, 165, 185, 215, 245, 275, 315, 345]), a = r.hel(3, n < 4 ? 5 : 8);
  if (n < 5) return { type: "tall", sp: `Du skal kappe **${a} biter på ${L} mm** av en list. Sporet etter ${sag[0]} er ${k} mm bredt. Regn ett sagspor for hver bit. Hvor lang list trenger du minst?`, svar: a * (L + k), enhet: "mm", hvis: { [tall(a * L)]: "Du har glemt sagsporene. Treet i sporet blir til sagflis, så det må regnes med." }, losning: `Hver bit bruker ${L} + ${k} = ${L + k} mm av lista. ${a} · ${L + k} = **${tall(a * (L + k))} mm**.`, hint: "Legg sagsporet til én bit først." };
  const B = r.av([2100, 2400, 3000]); let l = L; while (Math.floor(B / (l + k)) !== Math.floor((B + k) / (l + k)) || Math.floor(B / l) === B / l) l += 5;
  const s = Math.floor(B / (l + k));
  return { type: "tall", sp: `En list er ${tall(B)} mm lang. Hvor mange **hele** biter på ${l} mm får du når hvert sagspor tar ${k} mm?`, svar: s, enhet: "biter", losning: `Én bit bruker ${l} + ${k} = ${l + k} mm. ${tall(B)} : ${l + k} ≈ ${tall(runde(B / (l + k), 1))}. Du får **${s} hele biter**, og resten er ${tall(B - s * (l + k))} mm.`, hint: "Del lengden på hvor mye hver bit bruker, og rund ned." };
};
const borQ = (r, n) => { const [sk, b, g] = r.av([[3, 2, [1, 3, 4]], [4, 3, [1, 4, 5]], [5, 3.5, [1.5, 5, 6]], [6, 4, [2, 6, 7]], [3.5, 2.5, [1, 3.5, 4]], [4.5, 3, [1, 4.5, 5]]]); return taloppg(r, `Skruen er ${tall(sk)} mm tykk. Du skal forbore i bjørk. Hvilket bor passer?`, b, g, "mm", { fig: F.verktoy("skrue", { b: 110 }), losning: `Hullet skal være litt tynnere enn skruen, så gjengene har noe å bite i. Et bor på **${tall(b)} mm** passer til en skrue på ${tall(sk)} mm. Er boret like tykt som skruen eller tykkere, sitter ikke skruen. Er det mye tynnere, kan bjørka sprekke.`, hint: "Gjengene må få tak i treet på sidene av hullet." }); };
lag({
  id: "kh8-verktoy", kap: "Materialer og verksted", navn: "Verktøy: velge, stille inn, bruke trygt", ikon: "mm", om: "Finn verktøyet som passer til jobben, og bruk det uten å skade deg eller materialet.",
  forklar: () => [
    { t: "Tre sager kan dele den samme planken. Fuksvansen er rask og grov. Ryggsaga er langsom, men nøyaktig. Løvsaga klarer kurver, men bare i tynne plater.\n\nIngen av dem er «best». **Jobben bestemmer verktøyet.**", f: rad([[F.verktoy("fuksvans", { b: 100 }), "lange kutt"], [F.verktoy("ryggsag", { b: 100 }), "nøyaktige kutt"], [F.verktoy("lovsag", { b: 100 }), "kurver"]], 104) },
    { t: "Still tre spørsmål før du henter noe:\n1. **Hva skal skje?** Måle, dele, forme, holde fast eller feste.\n2. **Hvilket materiale er det?** En metallsag har fine tenner. En fuksvans har grove tenner til tre.\n3. **Hvor nøyaktig må det bli?** En skjøt krever mer enn en vedkubbe.", f: F.tabell([["Jobb", "Verktøy"], ["Måle rett vinkel", "vinkelhake"], ["Dele en list", "ryggsag"], ["Gjøre en flate jevn", "høvel"], ["Hugge ut et hakk", "stemjern"], ["Holde mens limet tørker", "tvinge"]]) },
    { t: "Maskiner må **stilles inn**. Trykk på delene på drillen. Momentringen bestemmer når den slutter å dra i skruen, og bryteren styrer farten. Start alltid sakte, så boret får tak før farten øker.", f: F.bilde("drill_deler", { utforsk: true }) },
    { t: "Spenn fast det du arbeider på. Da er **begge hendene** borte fra tennene, og emnet kan ikke spinne rundt med boret.", f: F.trygg("sag") },
    { t: "Ved maskiner som går rundt, gjelder det motsatte av det mange tror: **Hanskene skal av.** Boret kan gripe stoffet og dra hånda med seg. Fest håret, brett opp ermene og ta av smykker. Vernebrillene skal på.", f: F.trygg("har") },
    { t: "På skolen bruker du maskiner bare når du har fått opplæring og læreren har sagt ja. Det gjelder også hvis du har brukt samme maskin hjemme. En nettside kan forklare, men den kan ikke gi deg opplæringen.\n\n**Skift bor eller blad** først når maskinen står helt stille, og støpselet eller batteriet er tatt ut.", f: rad([[F.verktoy("vernebriller", { b: 100 }), "alltid"], [F.verktoy("horselsvern", { b: 100 }), "ved støy"], [F.verktoy("stovmaske", { b: 100 }), "ved støv"]], 104) },
    { t: "Skarpt verktøy er tryggere enn sløvt: Du trenger mindre kraft, og da glipper det sjeldnere. Stoffsaksa brukes bare til stoff, høvelen legges på siden, og penslene vaskes straks. Verktøy som stelles, varer i mange tiår. Det er bra for både lommeboka og miljøet.", f: rad([[F.verktoy("hovel", { b: 120 }), "legges på siden"], [F.verktoy("stoffsaks", { b: 120 }), "bare til stoff"]], 130) },
    { t: "**Gjør dette i verkstedet (30 minutter):** Spenn fast et avkapp. Merk tre streker med vinkelhake, og sag dem med fuksvans, ryggsag og løvsag. Mål bredden på hvert sagspor, og kjenn på kanten.\n\n**Slik vet du at det virker:** Halve blyantstreken er igjen på den delen du skal bruke, og kanten står rett når du holder vinkelhaken inntil." }
  ],
  V: { Q: 5, N: 2.6, I: 1.4 }, X: [[1.3, 2, 5, kappQ], [.7, 2, 4, borQ]],
  N: [{ f: (id, b) => F.verktoy(id, { b: b || 160 }), navn: "Hva heter verktøyet?", vis: x => `Hvilket av bildene viser **${x}**?`, om: "Hva brukes verktøyet til?", hva: "Hvilket verktøy er dette?", l: `1 # ryggsag # ryggsag # sage rette, nøyaktige snitt i lister. En stiv rygg holder bladet rett # fuksvans
1 # fuksvans # fuksvans # sage raskt gjennom planker og bord # ryggsag
1 # lovsag # løvsag # sage kurver i tynne plater med et blad som er tynt som en tråd
1 # vinkel # vinkelhake # tegne en strek som står 90 grader på kanten
1 # tvinge # tvinge # klemme delene sammen mens limet tørker
1 # rasp # rasp # forme tre raskt med store, spisse tenner # fil
2 # hovel # høvel # ta tynne spon, så flaten blir jevn
2 # stemjern # stemjern # hugge ut spor og hakk med rette kanter # huljern
2 # huljern # huljern # skjære ut runde fordypninger # stemjern
2 # syl # syl # lage en liten grop, så boret ikke sklir
2 # fil # fil # gjøre kanter på metall glatte # rasp
2 # sprettekniv # sprettekniv # åpne en søm som ble feil
3 # smygvinkel # smygvinkel # overføre en skrå vinkel fra én ting til en annen
3 # gjaeringskasse # gjæringskasse # styre saga så snittet blir 45 eller 90 grader
3 # nebbtang # nebbtang # bøye ståltråd til små løkker # avbitertang kombinasjonstang
3 # avbitertang # avbitertang # klippe over tynn ståltråd # nebbtang kombinasjonstang
3 # klubbe # trehammer # slå på skaftet til et stemjern uten å ødelegge det
3 # vater # vater # sjekke om noe er helt vannrett
4 # blikksaks # blikksaks # klippe tynne metallplater
4 # metallsag # metallsag # sage rør og stenger med svært fine tenner
4 # falsebein # falsebein # lage skarpe bretter i papp og papir
4 # valse # valse # legge et tynt, jevnt lag trykkfarge på en plate
4 # benkhake # benkhake # gi lista noe å ligge støtt mot når du sager på benken
5 # loddebolt # loddebolt # smelte tinn, så to metalldeler henger sammen
5 # karder # karder # børste ull, så fibrene legger seg samme vei
5 # leireskjaerer # leireskjærer # dele leire og løsne ting fra dreieskiva` }],
  I: [{ b: "drill_deler", n: [2, 5], d: `2 # bor # boret # skjærer selve hullet og kan byttes
2 # chuck # chucken # holder boret fast
2 # bryter # bryteren # styrer farten: lett trykk går sakte
3 # moment # momentringen # velger hvor hardt skruen skrus før drillen gir etter
3 # retning # retningsvelgeren # bytter mellom å skru inn og ut
3 # batteri # batteriet # tas ut før du skifter bor` }, { b: "sag_deler", n: [1, 4], d: `1 # handtak # håndtaket # holdes med tre fingre, mens pekefingeren peker langs bladet
1 # tenner # tennene # skjærer i treet når saga skyves fram
2 # rygg # ryggen # er den øvre kanten uten tenner
2 # blad # sagbladet # er tynt stål som kan bøye seg litt` }],
  Q: `1 # Du skal sage ut en buet form i 4 mm kryssfiner. Hvilken sag passer? # løvsag # fuksvans|ryggsag|metallsag # Løvsaga har et tynt blad som kan svinge i en kurve. De andre har brede, stive blader og går rett. # Hvilket blad er smalt nok til å svinge? # s:finer
1 # Hvorfor skal emnet spennes fast før du sager? # Da holder ingen fingre nær tennene. # Da sager man fort nok til å spare tid.|Da trenger man ikke å tegne en strek.|Da blir saga skarpere av å brukes. # Tvingen holder, og hendene dine kan være langt unna. Dessuten blir snittet rettere, fordi ingenting rikker seg. # # v:tvinge
1 # Du skal slå på et stemjern. Hva slår du med? # trehammeren # klohammeren|skaftet på en fil|flaten på en høvel # Trehammeren er mykere enn skaftet på stemjernet, så skaftet blir ikke ødelagt. # # v:stemjern
1 # Hva betyr regelen «mål to ganger, sag én gang»? # Kontroller målet før du deler treet. # Alle bord skal sages i to like deler.|To elever må alltid måle hver sin side.|Bruk to ulike målebånd på hvert bord. # Du kan alltid måle om igjen, men du kan ikke sage på en bit som er blitt borte. # Hva kan du ikke gjøre om? # v:tommestokk
1 # Når kan du bruke en maskin i skoleverkstedet? # når du har fått opplæring og læreren sier ja # når du har sett en film om den|når ingen andre bruker den|når du har brukt den hjemme # Skolen har ansvaret for tryggheten. Læreren må vite at du har fått opplæring, og at maskinen er klar. # # v:bordbor
1 # Hva gjør du med langt hår før du bruker en drill? # fester det, så boret ikke kan dra det inn # legger det over den ene skulderen|gjør det fuktig, så det ligger flatt|ingenting, for en drill går for sakte # Et bor som går rundt, kan vikle inn hår på et øyeblikk. Derfor skal det festes før maskinen starter. # # v:drill
2 # Hvorfor skal du **ikke** ha hansker på når du bruker søylebormaskin? # Boret kan gripe stoffet og dra med seg hånda. # Hanskene gjør at boret blir for varmt.|Hanskene gir feil fart på maskinen.|Læreren kan ikke se om hånda er ren. # Hansker er bra mot fliser og skarp plate, men farlige der noe går rundt. # Hva skjer hvis stoffet kommer borti boret? # v:hansker
2 # Du skal sette sammen en hylle som skal kunne tas fra hverandre ved flytting. Hva bruker du? # skruer # trelim|spiker|varmt lim # Skruer kan skrus ut igjen uten å ødelegge treet. Lim og spiker er laget for å bli sittende. #
2 # Hvorfor lager du en grop med syl før du borer? # Da sklir ikke boret bort fra merket. # Da blir hullet dypere enn boret er.|Da slipper du å spenne fast emnet.|Da kan du bore uten vernebriller. # Spissen på boret trenger et sted å starte. Uten grop glir det lett langs fibrene. # # v:syl
2 # Hvilket verktøy tegner en strek nøyaktig 90 grader på kanten av et bord? # vinkelhake # passer|meterstokk|smygvinkel # Vinkelhaken har en fast rett vinkel. En smygvinkel kan stilles, så den kan stå på hva som helst. # # v:meterstokk
2 # Hva skal være gjort før du bytter bor i en batteridrill? # Batteriet er tatt ut.|Boret har sluttet å gå rundt. # Drillen er satt på full fart.|Hanskene er tatt på.|Boret er dyppet i vann. # Uten strøm kan ikke drillen starte ved et uhell. Boret kan være varmt, så vent litt. # # v:drill
2 # En kniv er sløv. Hvorfor er den **farligere** enn en skarp? # Du må bruke mer kraft, og da glipper den lettere. # Den skjærer dypere i treet enn du har tenkt.|Eggen er tynnere og kan knekke i mange biter.|Den blir varm og kan svi hånda som holder. # Skarpe kniver går lett gjennom. Må du presse, mister du kontrollen når kniven plutselig slipper taket. # # v:spikkekniv
3 # Hvor skal du sage når du har tegnet en strek? # på den siden av streken som skal bort # midt i streken, så den forsvinner|på den siden du skal bruke|litt skrått over streken # Sagsporet er 1–3 mm bredt. Sager du på feil side, blir biten så mye for kort. # Sporet tar med seg litt tre. Fra hvilken bit?
3 # Hva er **vikking** på en sag? # Tennene er bøyd annenhver vei. # Bladet er bøyd som en bue.|Håndtaket kan vris til siden.|Eggen er slipt på bare én side. # Når tennene peker litt ut til hver side, blir sporet bredere enn bladet. Da kiler ikke saga seg fast. # Hvorfor er sporet bredere enn bladet?
3 # Du borer tvers gjennom et bord, og baksiden fliser seg. Hva kunne du gjort? # lagt en trebit under og boret ned i den # trykket hardere på slutten av hullet|brukt et tykkere bor fra begynnelsen|boret uten å spenne fast bordet # Trebiten støtter fibrene på baksiden, så de ikke rives løs når boret går gjennom. # Hva mangler fibrene på baksiden? # v:drill
3 # Bitset glipper i skruen, og skruehodet blir ødelagt. Hva er den vanligste grunnen? # Bitset passer ikke, eller du trykker for lite. # Treet er for tørt til å skrus i.|Du skrur med klokka og ikke mot klokka.|Skruen er laget av for hardt stål. # Skrutrekkeren eller bitset må fylle sporet, og du må trykke rett inn i skruens retning. # # v:stjerneskrutrekker
3 # Hvilke ting skal ligge klart før en elev starter pussemaskinen? # vernebriller|støvmaske|avsug|hørselsvern # arbeidshansker av strikk|trykkluft til støvet # Maskinen lager fint støv og mye lyd. Trykkluft virvler støvet opp igjen i lufta, og derfor brukes støvsuger eller fuktig klut. # # v:pussemaskin
3 # Hvorfor legger man en høvel på **siden**? # Jernet stikker ut under og kan bli sløvt mot benken. # Høvelen tørker raskere når lufta kommer til.|Kilen løsner, så jernet kan tas ut igjen.|Da ser læreren hvem som brukte den sist. # Høveljernet er skarpt og stikker så vidt ut under sålen. Mot en hard benk får det hakk. # # v:hovel
4 # Du skal lage 45-graders kutt i fire lister til en ramme. Hva gir **like** kutt hver gang? # ryggsag i gjæringskasse # fuksvans på frihånd|løvsag i skrustikke|metallsag på høykant # Kassa har spor på 45 grader som styrer bladet. Ryggsaga er stiv og har fine tenner, så snittet blir rent. # Hva styrer vinkelen for deg?
4 # Et bord er 40 mm tykt. Du skal ha en buet kant, og skolen har løvsag og stikksag. Hva er riktig å gjøre? # Spørre læreren om stikksag, for platen er for tykk for løvsaga. # Bruke løvsaga, for den klarer alle kurver uansett tykkelse.|Starte stikksaga selv, for den er enklere enn løvsaga.|Klemme bordet i skrustikka og hugge kurven med hammer. # Løvsaga er laget for tynne plater. Stikksag krever opplæring, briller og hørselsvern, og læreren avgjør om eleven skal bruke den. # Hvor tykt tre tåler løvsagbladet? # v:stikksag
4 # Skruen er ikke helt inne. Motoren i drillen går, men chucken står stille, og det klikker. Hva må du endre? # øke tallet på momentringen # bytte retning på drillen|sette inn et tykkere bor|senke spenningen i batteriet # Momentringen er satt lavt, så drillen gir etter tidlig. Skru den opp ett trinn av gangen, ellers kan skruehodet gå for dypt. # Klikkingen er ikke en feil. Hva er den laget for å gjøre? # v:drill
4 # Hvorfor er det lurt å feste skrustikka hardt, men **ikke** så hardt du klarer? # Kjeftene kan lage merker i mykt tre. # Treet kan begynne å brenne av trykket.|Saga går saktere jo hardere det sitter.|Skrustikka mister vinkelen på 90 grader. # Lind og gran er myke. Legg tynne trebiter mellom, så fordeles trykket og emnet får ikke merker. # # v:skrustikke
4 # Du har ett bord og skal ha deler på 600, 250 og 90 mm. Hva gir **minst** svinn? # tegne opp alle delene på bordet før første kutt # sage den minste delen fra midten av bordet|kutte alle delene litt for lange, i tilfelle|ta et nytt bord til hver av de tre delene # Når alt er tegnet opp, ser du hva som får plass, og resten blir én stor bit som kan brukes til noe annet. Husk plass til sagsporene. # Når kan du oppdage at noe ikke får plass?
4 # Hva er **miljøriktig** bruk av verktøy og materialer på et verksted? # bruke avkapp til prøver|slipe verktøy i stedet for å kjøpe nytt|velge vannbasert lim når det holder # sage prøvekuttene i en ny planke|la penslene tørke med maling i # Det som allerede er laget, bør brukes lengst mulig. Vannbasert lim og maling kan vaskes bort med vann. #
5 # Du får en skjev spalte når du limer to deler. Begge flatene er **høvlet**. Hva undersøker du først? # om kantene står 90 grader på flaten # om limet har riktig farge til treet|om fibrene er lysere på den ene delen|om tvingene kommer fra samme produsent # En kant kan være glatt og likevel skjev. Hold vinkelhaken inntil, og se etter lys mellom stål og tre. # Glatt og rett er to ulike ting.
5 # En elev borer 20 like hull i eik. Etter ti hull ryker det av boret. Hva er den beste forklaringen? # Boret er sløvt eller går for fort og blir varmt. # Eik inneholder vann som koker når det bores.|Hullene er for grunne, så spon blir borte.|Emnet er spent for godt fast til benken. # Friksjon gir varme. Stopp, la boret kjølne, trekk det opp innimellom så spon kommer ut, og bytt det hvis det er sløvt. # Hva lager varme når to ting gnis mot hverandre? # s:eik
5 # Hvorfor kan samme jobb trenge **ulikt** verktøy i gran og i eik? # Eik er hardere og tettere enn gran. # Gran har fibre på tvers, og eik har på langs.|Eik kan ikke limes, så den må alltid spikres.|Gran leder strøm, og det gjør ikke eik. # Eik veier 0,69 gram per kubikkcentimeter, og gran 0,47. Harde treslag krever skarpere verktøy og flere små drag. # Sammenlikn hvor tungt treet er. # s:gran+s:eik
5 # Verkstedet kan kjøpe **ett** nytt verktøy til klassen. De fleste elevene strever med å få skjøtene tette. Hva hjelper mest? # flere vinkelhaker og ryggsager # én stor fuksvans til læreren|en eske med lengre spiker|en pussemaskin til alle flatene # Tette skjøter kommer av nøyaktig oppmerking og nøyaktige kutt. Pussing kan ikke rette en skjev skjøt. # Hvor oppstår feilen: når du merker, sager eller pusser?
5 # Hvilken plan er tryggest når du skal bore i en **liten** trebit? # skru den fast i en skrustikke og bruke begge hender på drillen # holde den med tang i den ene hånda og drillen i den andre|legge den på gulvet og holde den i ro med foten|lime den til hanskene, så den ikke kan rotere # En liten bit har lite å stå imot med og spinner lett rundt med boret. Skrustikka tar kraften. # Hvem skal ta imot kraften fra boret?`,
  P: `1 # Hanskene skal av når du bruker drill eller søylebormaskin. # Tykke hansker gjør det tryggere å bore.
1 # Emnet skal være spent fast før du sager. # En venn bør holde emnet fast med hendene mens du sager.
1 # Vernebriller trengs også når du bare ser på. # Det er bare den som holder verktøyet, som trenger briller.
2 # Et skarpt stemjern er tryggere enn et sløvt. # Et sløvt stemjern er tryggest for nybegynnere.
2 # Begge hendene skal være bak eggen når du bruker stemjern. # Den ene hånda bør støtte rett foran eggen på et stemjern.
2 # En skrue kan tas ut igjen, så ting kan repareres. # Spiker er best når noe skal kunne tas fra hverandre.
3 # Maskinen skal stå helt stille før du fjerner spon. # Du kan børste bort spon med fingrene mens boret går sakte.
3 # Støv skal suges opp eller tørkes med fuktig klut. # Trykkluft er den tryggeste måten å fjerne trestøv på.
3 # Høye tall på sandpapir betyr fint papir. # Høye tall på sandpapir betyr grovt papir.
4 # Sagsporet må regnes med når du deler opp et bord. # Et sagspor er så smalt at det aldri betyr noe for målene.
4 # Et bor som er litt tynnere enn skruen, passer til å forbore. # Hullet skal være litt større enn skruen når du forborer.
4 # På skolen er bordsirkelsag og båndsag verktøy for læreren. # Båndsag er greit for elever som har brukt fuksvans mye.
5 # Skolen avgjør hvilke maskiner elevene kan bruke, etter å ha vurdert risikoen. # Det finnes en norsk liste over hvilke maskiner elever på hvert trinn kan bruke.
5 # Meld fra med en gang hvis en ledning er skadet. # En skadet ledning er trygg så lenge maskinen virker.`,
  B: `1 # emne # trestykket eller materialet du arbeider på
1 # avkapp # biten som blir til overs når du har sagd
2 # egg # den skarpe kanten på et verktøy
2 # sagspor # sporet i treet der sagbladet har gått
2 # forbore # lage et tynt hull før du setter i skruen
3 # chuck # delen på drillen som holder boret
3 # moment # hvor hardt drillen dreier før den gir etter
3 # vikking # tennene på saga er bøyd annenhver vei
4 # gjæring # hjørne der begge delene er kuttet på skrå
4 # anslag # kanten du legger emnet mot, så det ligger likt hver gang
5 # risikovurdering # å tenke gjennom hva som kan gå galt, og hvordan det kan hindres
5 # toleranse # hvor mye et mål kan avvike uten at det gjør noe`,
  K: `1 # Du skal kappe en list. Sett arbeidet i rekkefølge. # mål og sett et merke|tegn streken med vinkelhake|spenn fast lista|sag ved siden av streken|puss kanten # # Streken må være der før saga.
2 # Bordet er spent fast med en trebit under. Du skal bore et hull gjennom det. Sett stegene i rekkefølge. # merk midten med et kryss|lag en grop med syl i krysset|sett boret i gropa og start sakte|bor helt gjennom|trekk boret ut og stopp # # Hva hindrer boret i å skli?
3 # Skifte bor i en batteridrill: Hva er riktig rekkefølge? # slipp bryteren og vent til boret står|ta ut batteriet|løsne chucken|sett inn det nye boret|stram chucken og sett i batteriet # # Strømmen skal bort før du tar i boret.
4 # Du skal skru sammen to deler i bjørk. Hva er riktig rekkefølge? # spenn delene sammen|bor et hull tynnere enn skruen|lag en senkning til skruehodet|skru til hodet ligger i flukt # # Hardt tre sprekker lett uten hull.
5 # Du har fått en ny maskin i verkstedet. Hva kommer først, og hva kommer sist? # få opplæring av læreren|sjekk ledning og vern|spenn fast et prøvestykke i avkapp|start og lytt til maskinen|bruk den på det ordentlige emnet # # Prøv aldri noe nytt rett på det du ikke vil ødelegge.`,
  Y: `1 # En strek på 90 grader tegnes med [vinkelhake|passer|løvsag], og emnet holdes fast med en [tvinge|rasp|syl]. #
2 # Når du borer, skal vernebrillene være [på|av], og hanskene skal være [av|på]. # Hansker kan bli dratt inn i noe som går rundt.
3 # Sag på den siden av streken som [skal bort|skal brukes], for sagsporet tar litt av [treet|bladet]. #
4 # Går skruen for dypt, setter du momentringen på et [lavere|høyere] tall. Stopper den for tidlig, velger du et [høyere|lavere] tall. # Momentringen bestemmer når drillen gir etter.
5 # Harde treslag har [høyere|lavere] tetthet enn myke. De krever [skarpere|sløvere] verktøy og [tynnere|tykkere] spon for hvert drag. #`,
  S: [{ n: [1, 2], sp: "Hva gjør verktøyet?", k: ["Måler og merker", "Deler", "Holder fast"], hint: "Se for deg at du bruker det.", t: `0 # tommestokk
0 # vinkelhake
0 # blyant
0 # skredderkritt
1 # ryggsag
1 # stoffsaks
1 # avbitertang
1 # papirkniv
2 # tvinge
2 # skrustikke
2 # benkhake
2 # knappenål` }, { n: [2, 4], sp: "Er dette god eller dårlig praksis i verkstedet?", k: ["Slik", "Ikke slik"], t: `0 # feste håret før du borer
0 # rekke kniven med skaftet først
0 # sette limpistolen på stativet
0 # vente til bladet står stille
0 # telle nålene når timen er slutt
0 # legge en trebit under når du borer
1 # blåse trestøv bort med trykkluft # Støvet virvles opp så alle puster det inn.
1 # holde en liten trebit i hånda mens du borer
1 # ha hansker på ved søylebormaskinen # Boret kan gripe hansken.
1 # legge høvelen med jernet ned på benken
1 # gå gjennom rommet med åpen kniv
1 # klippe papir med stoffsaksa # Papir gjør stoffsaksa sløv.` }, { n: [4, 5], sp: "Hvilket verneutstyr er viktigst mot denne faren?", k: ["Vernebriller", "Støvmaske", "Hørselsvern"], hint: "Hva er det som kan skades: øynene, lungene eller ørene?", t: `0 # ståltråd som spretter når du klipper
0 # flis som løsner når du hugger
0 # spiker som slås skjevt
1 # fint støv når du pusser MDF
1 # tørr leire som blir til støv
1 # støv fra gips
2 # støyen fra en stikksag
2 # lyden av en pussemaskin i et lite rom
2 # høye smell når metall hamres` }],
  rask: `sager kurver i tynn plate # løvsag # fuksvans|ryggsag|baufil
tegner 90 grader # vinkelhake # passer|vater|tommestokk
holder mens limet tørker # tvinge # stemjern|syl|fil
gjør flaten jevn # høvel # rasp|drill|syl
lager en grop til boret # syl # valse|kjevle|passer
hugger ut et hakk # stemjern # vater|høvel|syl
sjekker om det er vannrett # vater # passer|tvinge|rasp
klipper ståltråd # avbitertang # nebbtang|knipetang|syl
åpner en søm # sprettekniv # synål|falsebein|syl
legger på trykkfarge # valse # høvel|syl|rasp
holder boret fast # chuck # moment|batteri|bryter
stenger støv ute # støvmaske # briller|forkle|hansker
overfører skrå vinkel # smygvinkel # vinkelhake|vater|passer
bretter papp skarpt # falsebein # valse|linjal|rasp`
});

/* ============================== 2. TRE ============================== */
const TREFIG = (id, b) => F.stoffprove(id, { b: b || 130, blad: true });
// Kryssfelling: dybde er halve tykkelsen, bredde er bredden på den andre lista
const kryssQ = (r, n) => {
  const t = r.av(n < 4 ? [16, 18, 20, 22, 24, 30] : [15, 19, 21, 23, 27, 33]), b = r.av([30, 36, 40, 45, 48, 60]);
  if (n < 4 && r.sjanse(.6)) return { type: "tall", sp: `To like lister skal felles sammen **halvt i halvt**. De er ${t} mm tykke og ${b} mm brede. Hvor **dypt** skal hvert hakk være?`, fig: figur("k:kryss.fra"), svar: t / 2, enhet: "mm", hvis: { [tall(b / 2)]: "Det er halve bredden. Dybden er halve tykkelsen." }, losning: `Hver list gir fra seg halve tykkelsen: ${t} : 2 = **${tall(t / 2)} mm**. Da ligger listene i samme høyde.`, hint: "Hver av de to listene skal miste like mye." };
  const s = r.av([[b, "bredt", `Hakket skal akkurat romme den andre lista, som er **${b} mm** bred.`], [t / 2, "dypt", `Halve tykkelsen: ${t} : 2 = **${tall(t / 2)} mm**.`]]);
  return taloppg(r, `Du lager en kryssfelling av to like lister på ${t} x ${b} mm (tykkelse × bredde). Hvor **${s[1]}** skal hakket være?`, s[0], [t, t / 2, b, b / 2, b + t].filter(x => x !== s[0]), "mm", { fig: figur("k:kryss.fra"), losning: s[2], hint: "Tenk på hva den andre lista trenger plass til." });
};
const spikerQ = (r, n) => { const t = r.av([12, 14, 15, 16, 18, 19, 20, 22]); return { type: "tall", sp: `Du spikrer et ${t} mm tykt bord fast i en kraftig stolpe. Omtrent **to tredeler** av spikeren skal inn i stolpen. Hvor lang spiker trenger du?`, svar: 3 * t, enhet: "mm", tol: 1, hvis: { [tall(2 * t)]: "Så mye skal inn i stolpen. Spikeren skal også gjennom bordet." }, fig: figur("t:spikre.4"), losning: `Bordet tar den siste tredelen: ${t} mm. Hele spikeren er tre slike deler: 3 · ${t} = **${3 * t} mm**. I butikken velger du den nærmeste lengden.`, hint: "Bordet er én av tre like deler." }; };
const torkQ = (r, n) => { const b = r.av([95, 100, 120, 145, 150, 170, 195, 200]), f = r.av([18, 20, 22]), s = r.av([8, 10, 12]), d = f - s, k = runde(b * .0026 * d, 1); return { type: "tall", sp: `Gran og furu krymper omtrent **0,26 %** på tvers for hver prosent fukt som forsvinner. Et bord er ${b} mm bredt og tørker fra ${f} % til ${s} % fukt. Hvor mange millimeter smalere blir det? Rund av til én desimal.`, svar: k, tol: .11, enhet: "mm", losning: `${f} − ${s} = ${d} prosent fukt forsvinner. ${d} · 0,26 % = ${tall(runde(d * .26, 2))} %. ${tall(runde(d * .26, 2))} % av ${b} mm er omtrent **${tall(k)} mm**. Derfor får et gulv av rå bord sprekker mellom bordene.`, hint: "Finn først hvor mange prosent bordet krymper til sammen." }; };
const borddelQ = (r, n) => { const [navn, d] = r.av([["skrin", 12], ["kasse", 15], ["skuff", 10], ["hylle", 18]]), L = r.av([200, 240, 300, 360, 400]); return { type: "tall", sp: `En ${navn === "skrin" ? "boks" : navn} skal være **${L} mm bred utvendig**. Endestykkene er ${d} mm tykke, og bunnen skal ligge **mellom** dem. Hvor lang må bunnen være?`, svar: L - 2 * d, enhet: "mm", hvis: { [tall(L - d)]: "Du har trukket fra ett endestykke. Det er ett på hver side.", [tall(L)]: "Da blir det hele for bredt når endestykkene settes på." }, losning: `Det er ett endestykke på hver side: 2 · ${d} = ${2 * d} mm. ${L} − ${2 * d} = **${L - 2 * d} mm**.`, hint: "Tegn det ovenfra, og sett på tykkelsen på begge sider." }; };
lag({
  id: "kh8-tre", kap: "Materialer og verksted", navn: "Tre: skjøter, høvel og overflate", ikon: "P120", om: "Les fibrene, velg skjøten som holder, og gi flaten en god finish.",
  forklar: () => [
    { t: "Tre er bygd av lange fibrer som ligger på langs av stammen, som et knippe sugerør. Det er sterkt på langs og svakt på tvers.\n\nVelg «På tvers av planken», og øk trykket. Hva skjer?", f: F.sim("fibre", { fiber: "langs", last: 40 }) },
    { t: "Treet lever videre etter at det er felt. Når fukten går ut, krymper det mest på tvers. Midtplanken holder seg nesten rett. Sideplanken **slår seg**: Kantene bøyer seg bort fra margen.", f: F.bilde("planker", { utforsk: true }) },
    { t: "Treslagene er ulike. Lind er myk og jevn, og treskjærere liker den. Bjørk tåler slitasje. Osp fliser seg lite. Eik er hard og holder lenge.\n\nTettheten røper mye: Jo tyngre en like stor bit er, desto hardere er treet som regel.", f: F.tabell([["Treslag", "g/cm³", "Fint til"], ["Gran", "0,47", "hus, panel"], ["Lind", "0,50", "treskjæring"], ["Furu", "0,52", "møbler, laft"], ["Bjørk", "0,63", "leker, redskap"], ["Eik", "0,69", "båter, møbler"]]) },
    { t: "En skjøt blir sterk av to ting: **stor limflate** og en **form som holder igjen**. Butt i butt har ingen av delene. En tapp har begge.", f: rad([[F.treskjot("butt", { b: 140, vis: "fra" }), "butt i butt"], [F.treskjot("kryss", { b: 140, vis: "fra" }), "halvt i halvt"], [F.treskjot("tapp", { b: 140, vis: "fra" }), "tapp"], [F.treskjot("finger", { b: 140, vis: "fra" }), "fingerskjøt"]], 140) },
    { t: "**Halvt i halvt, steg for steg:**\n1. Legg listene i kryss, og merk bredden direkte av den andre lista.\n2. Merk halve tykkelsen på begge.\n3. Sag to kutt ned til dybdestreken, på innsiden av merkene. Sag gjerne et par kutt imellom.\n4. Hugg ut resten med stemjern, fra begge sider mot midten.\n5. Prøv uten lim. For trangt? Ta et tynt spon til.", f: F.treskjot("kryss", { b: 340 }) },
    { t: "**Høvelen** tar tynne spon. Trykk på delene.\n\nSkyv med fibrene. Rives treet opp, går du mot dem: Snu emnet. På endeveden høvler du inn fra begge sider, ellers splintrer kanten.", f: F.bilde("hovel_deler", { utforsk: true }) },
    { t: "**Puss i trinn:** P80 fjerner merker, P120 fjerner ripene etter P80, og P180 gjør flaten glatt. Hopper du over et trinn, blir de grove ripene synlige når oljen kommer på. Puss alltid langs fibrene.\n\nSkal flaten males eller lakkes med noe vannbasert, fukter du den først, lar den tørke og pusser lett. Vannet reiser fibrene, så det er bedre å gjøre det **før** lakken.", f: F.teknikkark("pusse", { fra: 1, til: 2, tekst: false, min: 150 }) },
    { t: "Olje trekker inn, lakk legger seg som en hinne, beis farger, og maling dekker.\n\n**Viktig:** En krøllet klut med linolje kan ta fyr av seg selv etter noen timer. Legg den i vann eller i en tett metallboks med lokk med en gang.", f: F.teknikk("overflate", 3) },
    { t: "**Lag en bordskåner (tre skoletimer):** To lister av bjørk eller furu, omtrent 20 × 40 × 180 mm. Fell dem sammen halvt i halvt på midten, lim med trelim og tvinge, puss i tre trinn, og ha på matolje eller la den stå ubehandlet.\n\n**Slik vet du at den er god:** Den ligger flatt uten å vippe, vinkelhaken viser 90 grader, og du får ikke et papirark inn i skjøten." }
  ],
  X: [[1.3, 2, 5, kryssQ], [.8, 2, 4, spikerQ], [1, 4, 5, torkQ], [1, 3, 5, borddelQ], [.8, 2, 4, (r, n) => r.sjanse(.5) ? { type: "sim", sp: "Legg fibrene på tvers av planken, og øk trykket til den **knekker**.", sim: "fibre", start: { fiber: "langs", last: 20 }, maal: { knakk: [1, 1] }, riktige: { fiber: "tvers", last: 90 }, losning: "På tvers holder bare bindingen mellom fibrene igjen, og planken sprekker tidlig. Derfor legges fibrene alltid på langs i en hylle." } : { type: "sim", sp: "Denne planken har knekt. Endre retningen på fibrene, så den tåler det samme trykket.", sim: "fibre", start: { fiber: "tvers", last: r.av([55, 60, 65, 70]) }, vis: ["fiber"], maal: { knakk: [0, 0] }, riktige: { fiber: "langs" }, losning: "Med fibrene på langs må selve fibrene ryke før planken gir etter. Det krever mye mer kraft." }]],
  N: [{ f: (id, b) => F.treskjot(id, { b: b || 320, vis: b ? "fra" : "begge", alt: "Tegning av en treskjøt" }), b: 170, navn: "Hva heter skjøten?", vis: x => `Hvilket av bildene viser **${x}**?`, om: "Hva passer om skjøten på tegningen?", hva: "Hvilken skjøt er dette?", l: `1 # butt # butt i butt # den enkleste og svakeste. Endene settes rett inntil hverandre
1 # kryss # halvt i halvt # begge listene får et hakk på halve tykkelsen, så de ligger i samme høyde # blad
1 # tapp # tappskjøt # en tunge på den ene delen går inn i et hull i den andre # plugg
1 # finger # fingerskjøt # like brede, rette tenner griper i hverandre # sink
2 # plugg # pluggskjøt # runde pinner limes inn i hull i begge delene # tapp
2 # gjaering # gjæring # to kutt på 45 grader blir til et rett hjørne
2 # blad # bladskjøt # halve tykkelsen tas bort i enden på begge, så stykket blir lengre # kryss
3 # sink # sinking # tennene er bredest ytterst, så skuffen ikke kan dras fra hverandre # finger` }, { f: TREFIG, vis: x => `Hvilket av bildene viser **${x}**?`, om: "Hva passer om treslaget på bildet?", hva: "Hvilket treslag er dette?", n: [3, 5], l: `3 # gran # gran # bartre med korte nåler, lett og middels hardt, mye brukt i hus # furu
3 # furu # furu # bartre med lange nåler og rødlig kjerneved med kvae # gran
3 # bjork # bjørk # hardt og jevnt løvtre som er mye brukt til leker og redskap
3 # eik # eik # hardt løvtre med garvesyre, brukt i båter og tønner
4 # osp # osp # nesten hvitt løvtre som fliser seg lite, brukt i badstubenker
4 # einer # einer # seigt bartre som lukter godt og råtner sent` }],
  I: [{ b: "hovel_deler", n: [2, 5], d: `2 # jern # høveljernet # er det skarpe stålet som stikker så vidt ut under
2 # spon # sponen # er tynn og lang når du høvler med fibrene
2 # saale # sålen # er den helt flate undersiden
3 # kile # kilen # holder jernet fast
3 # nese # hornet # holdes av den ene hånda og styrer retningen
3 # grep # håndtaket # brukes til å skyve høvelen fram` }, { b: "stamme", n: [1, 4], d: `1 # bark # barken # verner treet mot sopp, insekter og frost
1 # aarringer # årringene # viser hvor gammelt treet ble
2 # marg # margen # er den myke midten der treet begynte å vokse
2 # yteved # yteveden # er den yngste veden og fører vann opp i treet
3 # kjerneved # kjerneveden # er mørkere hos furu og tåler fukt bedre` }],
  Q: `1 # Hvilken vei bør du pusse? # langs fibrene # på tvers av fibrene|i små sirkler med P40|bare mot endeveden # Riper på tvers av fibrene synes godt, særlig etter olje eller beis. Langs fibrene blir de borte mellom årene. # # t:pusse.2
1 # Hvilket sandpapir begynner du med på en ujevn flate? # P80 # P180|P240|P400 # Lavt tall er grovt. P80 tar merkene, og så går du til finere papir. # Grovt først. Hva betyr tallet? # v:sandpapir
1 # Hvilken av skjøtene er svakest? # butt i butt # tappskjøt|fingerskjøt|halvt i halvt # Butt i butt har liten limflate og ingen form som holder igjen. # Hvor mye tre ligger mot tre?
1 # Hva gjør en tvinge når du limer? # presser delene tett sammen til limet er tørt # varmer opp limet så det blir flytende|skjærer bort limet som kommer ut|måler om vinkelen er 90 grader # Trelim trenger et tynt lag og press. Uten press blir det luft i skjøten. # # v:limflaske
1 # Hva gjør du med lim som tyter ut av skjøten? # tørker det bort med en våt klut # lar det tørke og maler over|gnir det utover hele flaten|drysser sagflis på og venter # Tørket trelim stenger for olje og beis, så det blir en lys flekk. Mens det er vått, går det lett bort. # # v:tvinge
1 # Hvorfor skal en hylleplanke ha fibrene på **langs**? # Den bærer mye mer uten å knekke. # Den blir lettere å male enn ellers.|Den veier mindre enn på tvers.|Den får en lysere farge i midten. # Tre er sterkest på langs. Med fibrene på tvers kan hylla sprekke mellom fibrene. # Tenk på et knippe sugerør. #
2 # Høvelen river opp små fliser. Hva gjør du? # snur emnet og høvler den andre veien # trykker hardere og høvler raskere|stiller jernet lenger ut under sålen|gjør treet vått før hvert drag # Du går mot fibrene. Snur du emnet, legger de seg ned i stedet for å bli løftet opp. # Fibrene er som pels: Hvilken vei ligger de? # v:hovel
2 # Hva kjennetegner furu? # rødlig kjerneved med kvae # nesten hvit ved helt uten årringer|garvesyre som farger jern svart|utvekster som kalles rirkuler # Furu har gul yteved og rødligere kjerne. Kjerneveden er full av kvae og tåler vær godt. # # s:furu
2 # Hvilket treslag er **lettest å skjære i** med kniv? # lind # eik|bøk|ask # Lind er myk, jevn og holder formen når den er tørr. De tre andre er harde. # Hvilket av dem er mykt?
2 # Hva er forskjellen på olje og lakk? # Olje trekker inn, og lakk legger seg utenpå. # Olje dekker alle årene, og lakk viser dem.|Olje stivner av lys, og lakk stivner av kulde.|Olje er til ute, og lakk er bare til metall. # Oljen går inn i fibrene. Lakken blir en hinne som beskytter, men som kan få riper. # Hvor blir det av middelet?
2 # Hva er riktig med en klut som er brukt til linolje? # legge den i vann eller i en tett metallboks # krølle den sammen og kaste den i søpla|henge den over en varm radiator|legge den i skapet til neste gang # Linolje tar opp oksygen når den tørker, og da blir den varm. En krøllet klut kan ta fyr av seg selv. # # t:overflate.3
2 # Hvorfor er kryssfiner sterk i begge retninger? # Lagene er limt med fibrene på kryss. # Platen er sagd av én eneste tykk stamme.|Lagene har alle fibrene samme vei.|Den er presset av fint støv og vann. # Annethvert lag ligger på tvers. Der ett lag er svakt, er det neste sterkt. # Se på kanten av platen. # s:finer
3 # Hvor mye av tykkelsen tar du bort i en kryssfelling? # halvparten av hver del # hele den øverste delen|en firedel av hver del|en tredel av hver del # Når begge mister halvparten, ligger de i samme høyde når de settes sammen. # # k:kryss
3 # Du har pusset med P80 og hopper rett til P220. Hva blir problemet? # Ripene etter P80 blir liggende igjen. # Treet blir så glatt at lim aldri fester.|P220 river opp fibrene på nytt i dybden.|Flaten blir mørkere av varmen fra papiret. # Hvert trinn skal fjerne ripene fra forrige. Det tar svært lang tid å få bort grove riper med P220. # Hva er jobben til det mellomste papiret?
3 # Hvorfor fukter du treet lett og pusser igjen **før** du bruker vannbasert lakk? # Vannet reiser fibrene, så du får pusset dem bort først. # Vannet gjør lakken tynnere, så du trenger mindre av den.|Vannet fjerner garvesyren, så lakken får riktig farge.|Vannet får treet til å krympe til riktig størrelse. # Ellers reiser fibrene seg når lakken kommer på, og flaten blir ru. # Hva gjør vann med fibrene på en pusset flate?
3 # Hvilken vei bøyer kantene på en sideplanke seg når den tørker? # bort fra margen # inn mot margen|bare langs planken|de bøyer seg aldri # Årringene vil rette seg ut. Derfor blir den siden som vendte mot margen, buet utover. # Se på årringene i enden. # b:planker
3 # Hvilke skjøter passer til hjørnene i en skuff? # fingerskjøt|sinking # bladskjøt|halvt i halvt # Tennene griper i hverandre og gir mye limflate. Bladskjøt gjør et stykke lengre, og halvt i halvt er for lister i kryss. # Skuffen dras i fronten hver gang.
3 # Hva skiller en **tapp** fra en **plugg**? # Tappen er en del av emnet, pluggen er en løs pinne. # Tappen er av metall, pluggen er av tre eller bein.|Tappen er rund, pluggen har alltid fire kanter.|Tappen brukes uten lim, pluggen må ha skruer. # Tappen sages ut av selve treet. Pluggen settes i hull som er boret i begge delene. #
4 # En rammehjørne-gjæring sprekker opp. Hva er en god forbedring? # Forsterke hjørnet med en plugg eller et tynt trestykke på tvers. # Bruke dobbelt så mye lim og mindre press med tvingene.|Pusse flatene blanke, så limet får en glattere flate.|Male hjørnet, så malingen holder de to delene sammen. # Endeved suger til seg limet, så gjæringen er svak alene. Noe som går på tvers av skjøten, holder igjen. # Hva mangler gjæringen, i forhold til en tapp? # k:gjaering
4 # Du skal lage en benk som skal stå **ute** hele året. Hvilket valg holder lengst? # kjerneved av furu, med luft under # osp uten behandling, rett på jorda|bjørk med tynn lakk, rett på gresset|lind som er pusset med P220 # Bjørk, osp og lind råtner fort ute. Kjerneved av furu inneholder kvae, og luft gjør at treet får tørke. # Hva trives råtesopp i? # p:parkbenk
4 # Hvorfor får et heltre bord ofte skruehull som er **avlange** under platen? # Platen må få bevege seg når den krymper og sveller. # Skruene blir billigere når de har mer plass rundt seg.|Avlange hull gjør at platen kan skrus fast uten verktøy.|Limet trenger luft fra undersiden for å kunne tørke. # Heltre blir bredere og smalere med fukten i rommet. Er det skrudd helt fast, kan det sprekke. # Hva skjer med tre om vinteren, når lufta inne er tørr?
4 # Tappen sitter så stramt at du må slå den inn. Hva er riktig før du limer? # høvle eller pusse av litt til den kan skyves inn # slå hardere, for lim gjør tappen mindre|smøre den med olje, så den glir lettere|sage tappen helt av og lime butt i butt # Tappen skal gå inn med hånda og et lett slag. Er den for stram, kan hullet sprekke, og limet skrapes bort. #
4 # Hvilket av disse er **svakest** i en stol? # et tynt bein med fibrene på tvers # et tykt bein med fibrene på langs|en sarg som er tappet inn i beina|en ryggpinne som er bøyd med damp # Med fibrene på tvers er det bare bindingen mellom fibrene som holder, og beinet kan knekke. # Fibrene avgjør. # p:pinnestol
4 # Hva kan du se på en planke som viser at den kommer fra **ytterkanten** av stammen? # Årringene i enden er buede. # Årringene i enden står rett opp og ned.|Det går et merke etter margen midt i.|Endeveden er helt uten årringer. # Midtplanker har årringer som står nesten rett opp og ned. Sideplanker har buer, og de slår seg mest. # Se på enden av planken. # b:planker
5 # To like lister av bjørk limes: en med fingerskjøt og en butt i butt. Begge har like mye lim per kvadratcentimeter. Hvorfor holder fingerskjøten best? # Limflaten er mange ganger større, og tennene holder igjen. # Bjørka blir hardere når den sages opp i smale tenner.|Limet tørker raskere når det er spredt på flere steder.|Fingerskjøten har færre fibre som kan ta opp fukt. # Tennene gir flere flater langs fibrene, der limet virker best, og formen hindrer dem i å skli. # Tell flatene som møtes. # k:finger
5 # Du bygger en 40 cm bred bordplate av bord som limes side ved side. Hvorfor legger mange annethvert bord med årringene opp og ned? # Bordene slår seg hver sin vei, og platen holder seg flatere. # Limet trenger inn dobbelt så dypt når ringene møtes.|Platen blir lettere, fordi årringene er kortere da.|Da slipper man å høvle kantene før de limes. # Hvert bord vil kuve litt. Når de trekker hver sin vei, blir det små bølger i stedet for én stor bue. # Hva gjør ett bord når det tørker?
5 # En elev vil lage en skjærefjøl og er usikker på overflaten. Hvilket råd er best? # Matolje eller ingen behandling, og ingen vanlig lakk. # Tre lag blank lakk, så kniven glir lettere bortover.|Trykkimpregnert tre, for det tåler vann best av alt.|Beis i mørk farge, så ingen ser at treet får merker. # Det som skal brukes til mat, må ha en overflate laget for det. Lakk flasser av under kniven, og impregnert tre skal ikke brukes. # Hva havner i maten?
5 # Du skal sette sammen en ramme som bærer mye. Du har tid til **én** av delene. Hva gir mest styrke? # tappskjøt i hjørnene og en skråstang # gjæring i hjørnene og ekstra pussing|butt i butt med dobbelt lag maling|spiker i hjørnene og blank lakk # Tappen holder delene sammen, og skråstanga lager trekanter, så rammen ikke kan skyves skjev. # Hva gjør en firkant når noen dytter i den?
5 # På et gulv av gran er det blitt 3 mm sprekker mellom bordene om vinteren. Hva er den beste forklaringen? # Lufta inne er tørr, og bordene krymper på tvers. # Bordene har krympet mest på lengden i kulda.|Spikrene trekker seg sammen og drar bordene.|Treet vokser videre og skyver bordene fra hverandre. # Oppvarmet vinterluft er tørr. Tre krymper mest på tvers, og svært lite på lengden. Om sommeren blir sprekkene mindre. # Hvilken vei krymper tre mest? # s:gran`,
  P: `1 # Tre er sterkest på langs av fibrene. # Tre er like sterkt i alle retninger.
1 # Lavt tall på sandpapiret betyr grovt papir. # P40 er finere enn P180.
2 # Tre krymper mest på tvers når det tørker. # Tre krymper mest på lengden når det tørker.
2 # Trelim trenger press mens det tørker. # Et tykt lag lim gjør press unødvendig.
2 # Hardt tre veier som regel mer enn mykt tre av samme størrelse. # Vekten på treet sier ingenting om hvor hardt det er.
3 # Høveljernet skal så vidt stikke ut under sålen. # Jo lenger ut høveljernet står, desto glattere blir flaten.
3 # Bartrær kan ha hardere ved enn noen løvtrær. # Alle løvtrær er hardere enn alle bartrær.
3 # Støv fra harde treslag er skadelig å puste inn over lang tid. # Trestøv er ufarlig, fordi tre er et naturlig materiale.
4 # Endeved suger mye lim, så skjøter i endeved er svake. # Endeved er den beste flaten å lime på.
4 # Heltre beveger seg med fukten i lufta, også i ferdige møbler. # Et møbel slutter å bevege seg når det er lakkert.
5 # Kryssfiner har vanligvis et oddetall lag, for eksempel 3, 5 eller 7. # Kryssfiner har alltid et partall lag, så den blir like sterk på begge sider.
5 # Massivtre er lag på kryss, og limtre er lag samme vei. # Limtre og massivtre er to navn på akkurat det samme.`,
  B: `1 # fibrer # lange, tynne strenger som treet er bygd av
1 # kvist # sted der en grein har vokst ut av stammen
2 # endeved # enden av planken, der fibrene er kuttet tvers av
2 # flasse # falle av i tynne flak, som gammel maling
2 # sarg # listen eller bordet som binder beina sammen under et sete
3 # kuve # bli buet på tvers fordi treet tørker ujevnt
3 # kvae # seig, klebrig væske i gran og furu
3 # kjerneved # den eldste veden innerst i stammen
4 # finer # svært tynne ark av tre som limes sammen
4 # senkning # liten grop som gjør at skruehodet ligger i flukt
4 # flukt # når to flater ligger i nøyaktig samme høyde
5 # justert last # trelast som er høvlet på minst to sider
5 # limtre # lag av tre limt med fibrene samme vei til en lang bjelke`,
  K: `1 # Sett papirene i den rekkefølgen du bruker dem på en ru flate. # P60|P80|P120|P180|P220 # Grovt først, fint til slutt. # Lave tall er grove.
2 # Du limer to lister. Sett stegene i rekkefølge. # prøv delene sammen uten lim|stryk på et tynt lag lim|press sammen med tvinger|tørk bort lim med våt klut|la det tørke før du pusser # # Prøv alltid før limet er på.
3 # Du lager en kryssfelling. Hva er riktig rekkefølge? # merk bredden og halve tykkelsen|sag ned til dybdestreken|hugg ut mellom sagsporene|prøv, og lim til slutt # # Du må vite både hvor bredt og hvor dypt.
4 # Du skal lakke et skrin med vannbasert lakk. Hva er riktig rekkefølge? # puss med P120 og P180|fukt treet med en klut|la det tørke, og puss lett|stryk på et tynt lag lakk|puss lett og lakk en gang til # # Fibrene skal reise seg før lakken, ikke etter.
5 # Fra stamme til bordskåner: Sett arbeidet i rekkefølge. # tømmerstokken sages til plank|planken tørkes|flatene høvles rette|delene måles opp og sages|skjøten hugges og limes|flaten pusses og oljes # # Det nytter ikke å høvle noe som kommer til å slå seg.`,
  Y: `1 # Du pusser [langs|på tvers av] fibrene og bytter fra [grovt|fint] til [fint|grovt] papir. #
2 # Olje [trekker inn|legger seg utenpå], mens lakk blir en [hinne|lukt] på overflaten. #
3 # I en kryssfelling er hakket like bredt som [den andre lista|tykkelsen], og dybden er [halve|hele] tykkelsen. #
4 # En sideplanke [kuver|knekker] når den tørker, fordi treet krymper mest [langs årringene|på lengden]. #
5 # En tappskjøt er sterk fordi [limflaten|malingen] er stor og [formen|fargen] holder igjen. Skal den holde uten lim, kan man slå en [plugg|nål] tvers gjennom. #`,
  S: [{ n: [1, 3], sp: "Er treslaget et bartre eller et løvtre?", k: ["Bartre", "Løvtre"], hint: "Nåler eller blader?", t: `0 # gran
0 # furu
0 # einer
1 # bjørk
1 # eik
1 # osp
1 # lind
1 # ask
1 # rogn
1 # bøk` }, { n: [2, 4], sp: "Hva passer best til jobben?", k: ["Olje", "Lakk eller maling"], hint: "Skal treet kjennes og se ut som tre, eller skal det få en hinne?", antall: 5, t: `0 # en sleiv som skal brukes til mat # Til mat brukes en olje som er laget for det.
0 # en skål der årene skal fram og kjennes
0 # et håndtak som skal føles som tre
1 # et panel som skal være helt blått # Maling dekker treet helt.
1 # en flate som skal få en blank hinne
1 # en postkasse som skal være rød
1 # leker som skal få en dekkende farge # Velg vannbasert maling som er laget for leker.` }, { n: [3, 5], sp: "Holder denne konstruksjonen godt, eller er den svak?", k: ["Holder godt", "Svak"], t: `0 # skuffehjørne med sinking
0 # stolbein tappet inn i sargen
0 # hylle med fibrene på langs
0 # ramme med skråstang
0 # lister felt halvt i halvt og limt
1 # hylle med fibrene på tvers # Fibrene slipper taket i hverandre.
1 # endeved limt butt i butt # Endeveden suger til seg limet.
1 # skrue satt helt ytterst i enden # Treet sprekker lett ytterst.
1 # tykt lag lim uten press
1 # firkantet ramme uten støtte # En firkant kan skyves skjev.` }],
  rask: `Lavt tall på sandpapir # grovt # fint|vått|hardt
Høvler mot fibrene: snu? # ja # nei|bare i eik|bare ute
Linolje på klut: hvor? # i vann # i søpla|på ovnen|i lomma
Hakk i kryssfelling: dybde # halve # hele|en firedel|en tredel
Seigt og lukter godt # einer # osp|lind|eik
Mykt, til treskjæring # lind # eik|bøk|ask
Har kvae # furu # bjørk|eik|osp
45 grader i hjørnet # gjæring # tapp|plugg|sinking
Løs pinne i to hull # plugg # tapp|finger|blad
Presser mens limet tørker # tvinge # høvel|rasp|syl
Midten av stammen # marg # bark|yteved|kvist
Tre i lag på kryss # kryssfiner # panel|sponplate|lekt`
});


/* ============================== 3. KERAMIKK ============================== */
// Krymping: hvor stor må den være i våt leire, eller hvor stor blir den?
const krympQ = (r, n) => {
  const p = r.av([5, 8, 10, 12, 15]), mm = r.av([80, 100, 120, 150, 180, 200, 240]);
  if (n < 5) { const s = runde(mm * (100 - p) / 100, 1); return { type: "tall", sp: `Prøvebiten viser at leira di krymper **${p} %** fra våt til ferdig brent. En plate er ${mm} mm bred når den er våt. Hvor bred blir den?`, svar: s, enhet: "mm", tol: .6, hvis: { [tall(runde(mm * p / 100, 1))]: "Så mye forsvinner. Trekk det fra bredden." }, losning: `${p} % av ${mm} mm er ${tall(runde(mm * p / 100, 1))} mm. ${mm} − ${tall(runde(mm * p / 100, 1))} = **${tall(s)} mm**.`, hint: "Finn først hvor mange millimeter som forsvinner." }; }
  const s = Math.round(mm / (1 - p / 100)); return { type: "tall", sp: `En flis skal være **${mm} mm** bred når den er ferdig brent. Leira krymper ${p} % i alt. Hvor bred må du lage den i våt leire? Rund av til hele millimeter.`, svar: s, enhet: "mm", tol: 1, hvis: { [String(Math.round(mm * (1 + p / 100)))]: `Krympingen regnes av den **våte** bredden, ikke av den ferdige. Del på ${tall(1 - p / 100)}.` }, losning: `Den ferdige flisa er ${100 - p} % av den våte. ${mm} : ${tall(1 - p / 100)} ≈ **${s} mm**. Sjekk: ${p} % av ${s} er omtrent ${Math.round(s * p / 100)}, og ${s} − ${Math.round(s * p / 100)} = ${s - Math.round(s * p / 100)}.`, hint: `Den ferdige flisa er ${100 - p} % av den våte.` };
};
const krympSim = (r, n) => { const [navn, k] = r.av([["leirgods", 8], ["steingods", 12], ["porselen", 15]]), cm = r.av([10, 12, 15, 16, 18, 20]), v = runde(cm * (100 - k) / 100, 1); return { type: "tall", sp: `I modellen krymper ${navn} **${k} %** til sammen. Skåla er ${cm} cm bred i våt leire. Hvor bred er den når den er ferdig? Bruk én desimal.`, fig: F.sim("krymp", { leire: navn === "leirgods" ? "porselen" : "leirgods", cm: 10 }), svar: v, enhet: "cm", tol: .11, losning: `${k} % av ${cm} cm er ${tall(runde(cm * k / 100, 2))} cm. ${cm} − ${tall(runde(cm * k / 100, 2))} = ${tall(runde(cm * (100 - k) / 100, 2))}, altså omtrent **${tall(v)} cm**.`, hint: "Du kan regne, eller stille inn modellen." }; };
lag({
  id: "kh8-keramikk", kap: "Materialer og verksted", navn: "Keramikk: fra leire til glasert skål", ikon: "°C", om: "Form, skjøt, tørk og glaser slik at det du lager, overlever ovnen.",
  forklar: () => [
    { t: "En skål kan revne tre ganger på veien: mens den tørker, i den første brenningen og når glasuren kommer på. Nesten alltid ligger årsaken **tidligere**, i formingen.\n\nTrykk på de seks stadiene.", f: F.bilde("leire_brent", { utforsk: true }) },
    { t: "Leire er svært små korn med vann imellom. Når vannet går ut, kommer kornene nærmere hverandre, og alt krymper. I ovnen krymper det enda en gang.\n\nVelg leire og bredde i modellen. Hvor mye blir borte?", f: F.sim("krymp", { leire: "steingods", cm: 20 }) },
    { t: "Tørker kanten før bunnen, krymper de ulikt, og da kommer sprekkene. Derfor:\n1. Lag veggene **like tykke**, omtrent 0,5–1 cm.\n2. Dekk skåla løst med plast, og la den tørke langsomt.\n3. Hul ut alt som er tykkere enn et par centimeter.", f: F.teknikk("hulform", 2) },
    { t: "Skjøting gjøres når leira er **lærhard**: fast som ost, men fortsatt fuktig. Riss begge flatene, legg på slikker, og trykk sammen. Er den ene delen tørr og den andre våt, sprekker skjøten nesten alltid.", f: F.teknikkark("skjote_leire", { fra: 1, til: 4, tekst: false, min: 130 }) },
    { t: "Er leira **helt tørr**? Hold den mot kinnet. Kjennes den kald, er det vann igjen. I ovnen blir vannet til damp, og dampen kan sprenge tingen i biter.\n\nRåbrenningen går opp til omtrent 900–1000 °C. Da er leira blitt keramikk, og den kan aldri bli til myk leire igjen.", f: F.bilde("keramikkovn", { utforsk: true }) },
    { t: "Råbrent leire suger til seg vann. Det utnytter vi: Vannet i glasuren trekkes inn, og et tynt lag pulver blir sittende. I neste brenning smelter pulveret til **glass**.\n\nBunnen skal være helt ren, ellers smelter skåla fast i ovnen.", f: F.teknikkark("glasere", { fra: 2, til: 4, tekst: false, min: 130 }) },
    { t: "Leiresortene skal ha ulik temperatur. Bruk aldri en glasur til en annen temperatur enn den er laget for: For varmt, og den renner. For kaldt, og den smelter ikke.", f: F.tabell([["Slag", "Brennes ved ca.", "Resultat"], ["Leirgods", "1000 °C", "porøst uten glasur"], ["Steingods", "1200–1350 °C", "tett og sterkt"], ["Porselen", "1300 °C og mer", "hvitt, slipper litt lys gjennom"]]) },
    { t: "**Trygt:** Tørt leirstøv skal ikke pustes inn. Tørk benken med våt svamp, og kost aldri. På skolen brukes blyfri glasur, og de voksne blander pulveret og styrer ovnen. Selvherdende leire blir ikke vanntett og skal ikke brukes til mat.", f: rad([[F.verktoy("svamp", { b: 100 }), "våt svamp"], [F.verktoy("keramikkovn", { b: 100 }), "voksnes jobb"]], 120) },
    { t: "**Lag en boks av plater (to timer pluss tørking):**\n1. Kjevl leira til 7 mm. Skjær ut en bunn på 10 x 10 cm og fire vegger etter en mal av papp.\n2. La dem ligge til de er lærharde.\n3. Riss, slikker, trykk, og en tynn pølse i hjørnet inni.\n4. Riss et merke på 100 mm under en prøvebit av samme leire. Mål den etter brenning.\n\n**Slik vet du at det virker:** Skjøten synes ikke, og prøvebiten forteller hvor mye **din** leire krymper.", f: F.teknikk("plate", 4) }
  ],
  X: [[1.6, 3, 5, krympQ], [.7, 2, 4, krympSim]],
  I: [{ b: "leire_brent", d: `1 # myk # den myke leira # kan formes med fingrene
1 # laer # den lærharde leira # er fast som ost og klar til skjøting
1 # torr # den tørre leira # er lys, matt og svært skjør
2 # raa # den råbrente leira # er hard, men suger fortsatt vann
2 # glasur # leira med glasur på # har et matt lag av pulver som ikke er smeltet
2 # ferdig # den ferdige keramikken # har en blank overflate av glass`, sp: "Hvilket stadium er merket med spørsmålstegnet?" }, { b: "keramikkovn", n: [2, 5], d: `2 # lokk # lokket # holder varmen inne og åpnes først når alt er kaldt
2 # plate # ovnsplaten # er hylla som tingene står på
2 # element # varmeelementet # er spiralen som blir glødende varm
3 # stein # den ildfaste steinen # tåler høy varme og leder den dårlig ut
3 # stotte # støtten # bærer neste hylle
3 # kikk # kikkhullet # lar en voksen se om det gløder der inne
4 # styring # styringen # følger brennekurven grad for grad` }],
  N: [{ f: (id) => { const [t, s] = id.split("."); return F.teknikk(t, +s, { b: 280, alt: "En arbeidstegning av hender som arbeider i leire" }); }, navn: "Hvilken teknikk viser tegningen?", om: "Hva passer best om teknikken på tegningen?", l: `1 # klypekopp.2 # klypekopp # en ball av leire klypes til en skål med tommelen inni
1 # polse.2 # pølseteknikk # lange ruller legges oppå hverandre og glattes sammen
1 # plate.1 # plateteknikk # leira kjevles ut mellom to lister, så alt blir like tykt
1 # dreie.4 # dreiing # veggen dras opp mellom fingrene mens skiva går rundt
2 # relieff.2 # relieff # former bygges litt opp fra en flat plate
2 # hulform.2 # uthuling # leire tas ut fra undersiden, så veggen blir tynn` }],
  Q: `1 # Hva er lærhard leire? # fast, men fortsatt fuktig # brent to ganger i ovnen|helt tørr og lys i fargen|så våt at den renner # Lærhard leire holder formen selv, og kan likevel skjæres og skjøtes. # Tenk på hvordan ost kjennes. # s:leirelaer
1 # Hva bruker du som «lim» mellom to leirebiter? # slikker # trelim|glasur|vann alene # Slikker er leire rørt ut i vann. Den fyller rissene og binder delene. # # t:skjote_leire.2
1 # Hvorfor risser du kryss i leira før du skjøter? # Da får delene grep i hverandre. # Da tørker leira fortere i midten.|Da synes det hvem som har laget den.|Da blir overflaten glattere etterpå. # Slikkeren trenger inn i rissene, omtrent som røtter i jord. # # t:skjote_leire.1
1 # Hva er glasur etter brenningen? # et tynt lag glass # et tykt lag maling|et lag tørket lim|et lag blank plast # Glasuren er pulver som smelter i ovnen og blir til glass. # Tenk på overflaten på en kopp. # s:leireglasert
1 # Hva gjør du med benken etter at du har arbeidet med leire? # tørker den med våt svamp # koster den med en tørr kost|blåser bort alt som er tørt|lar støvet ligge til neste uke # Tørt leirstøv svever i lufta og er skadelig å puste inn. Vann binder støvet. #
1 # Kan du bruke leire om igjen når den har tørket, men ikke er brent? # Ja, den blir myk igjen i vann. # Nei, tørr leire er blitt til stein.|Ja, men bare hvis den males først.|Nei, den må brennes før den kan brukes. # Bare brenningen er endelig. Tørre biter kan bløtlegges, eltes og brukes på nytt. # Hva er det som forsvinner når leira tørker?
2 # Skåla kjennes kald mot kinnet. Hva betyr det? # Det er fortsatt vann i leira. # Den er ferdig til å brennes.|Den er brent for kort tid.|Leira er av typen porselen. # Når vann fordamper, tar det med seg varme. En kald flate er derfor en fuktig flate. # Hvorfor fryser du når du er våt? # s:leirelaer
2 # Hva kan skje med tykk, fuktig leire i ovnen? # Vannet blir til damp og sprenger den. # Den synker sammen til en flat plate.|Den smelter og blir gjennomsiktig.|Den blir myk og må formes på nytt. # Vann tar mye større plass som damp. Tykke deler hules derfor ut, og alt skal være helt tørt. # Hva skjer med vann over 100 °C?
2 # Hvorfor skal bunnen være helt fri for glasur? # Glasuren smelter og fester skåla til hylla. # Glasuren gjør bunnen så glatt at skåla sklir.|Bunnen må være åpen, så skåla kan puste.|Glasuren på bunnen tar fargen fra resten. # Glasur er flytende glass i ovnen. Når den stivner, er skål og hylle blitt én ting. # # t:glasere.3
2 # Hvor varmt er det omtrent under **råbrenning**? # 900–1000 °C # 90–100 °C|200–250 °C|3000 °C # En stekeovn når rundt 250 °C. Leire trenger omtrent fire ganger så mye for å bli til keramikk. # Det er mye varmere enn i en stekeovn. # v:keramikkovn
2 # Hvorfor er veggene i en god skål like tykke overalt? # Da tørker og krymper alt i samme takt. # Da veier den nøyaktig like mye som før.|Da trenger den ikke å brennes to ganger.|Da får glasuren lik farge på begge sider. # Tynne steder tørker først. Hvis de krymper før resten, må noe gi etter, og det blir en sprekk. #
2 # Du skal lage en høy vase uten dreieskive. Hvilken teknikk passer best? # pølseteknikk # klypekopp|relieff|uthuling # Pølsene bygges oppover, ring for ring. En klypekopp blir sjelden høyere enn fingrene rekker. # Hvordan bygger man høyt?
3 # Hanken har løsnet fra koppen under tørkingen. Hva er den vanligste årsaken? # Hanken og koppen var ikke like fuktige. # Koppen sto for lenge under plast.|Leira i hanken var for finkornet.|Hanken ble festet med for mange riss. # Den våte delen krymper mer enn den som alt er tørr, og river seg løs. La begge bli lærharde først. # Hvilken av delene krymper mest?
3 # Hvorfor er råbrent leire god å glasere? # Den suger opp vannet, så glasuren fester seg. # Den er så glatt at glasuren flyter utover.|Den er fortsatt myk nok til å formes litt.|Den har alt et tynt lag glass på utsiden. # Råbrent leire er porøs. Vannet trekkes inn, og glasurpulveret blir liggende igjen utenpå. # Hva skjer når du drypper vann på en blomsterpotte? # s:leirebrent
3 # Hvilken leirvare kan bli **tett uten glasur**? # steingods # leirgods|lufttørket leire|selvherdende leire # Steingods brennes så varmt at kornene smelter litt sammen. Leirgods er porøst og må ha glasur for å holde på vann. # Hvilken er brent ved høyest temperatur?
3 # Hva skjer hvis en glasur for 1050 °C brennes ved 1250 °C? # Den blir tyntflytende og kan renne av. # Den blir liggende som pulver på flaten.|Den blir matt, men sitter som den skal.|Ingenting, for all glasur smelter likt. # For varmt gjør glasset tynt som sirup. Det renner ned på hylla. For lav varme gir pulver som ikke smelter. # Hva skjer med honning når den varmes?
3 # Hvilke tiltak gir **færre** sprekker? # dekke skåla løst med plast|holde veggene like tykke|vente til delene er lærharde # tørke den på en varm ovn|bruke mye vann mens du former # Alt som gjør at leira tørker jevnt, hjelper. Mye vann gjør leira svak, og sterk varme tørker bare utsiden. #
3 # Hva er **begitting**? # farget leirvelling på lærhard leire # glass som smeltes på metall|en form av gips til støping|et hull der lufta slipper ut # Begitting er tynn, farget leire som strykes på før brenning. Man kan risse gjennom den, så leira under synes. # Det er en måte å få farge på uten glasur.
4 # Du lager et lokk til en krukke. Hvorfor bør lokk og krukke lages av **samme leire samme dag**? # Da krymper de like mye og passer fortsatt. # Da får de samme alder når de skal selges.|Da kan de brennes uten å tørke først.|Da smelter de sammen til én del i ovnen. # Ulike leirer krymper ulikt. Også litt ulik fuktighet ved start gir ulike mål til slutt. # Hvor mye mindre blir de?
4 # En elev glaserte en skål, og på noen flekker ble leira bar. Hva er den beste forklaringen? # Det var støv eller fett på flaten. # Skåla hadde for jevne og tynne vegger.|Ovnen ble slått av for sent på kvelden.|Penselen var for myk til jobben. # Glasur fester seg ikke på støv eller fingermerker. Tørk av med fuktig svamp, og hold i foten. # Hva kan ligge mellom leira og glasuren?
4 # Hvorfor må ovnen være kald før den åpnes? # Rask avkjøling kan sprekke både gods og glasur. # Fargene blir borte hvis lyset slipper til.|Hyllene krymper og må først vokse tilbake.|Leira blir myk igjen når det kommer luft til. # Glass og leire krymper når de kjølner. Går det for fort ytterst, sprekker de. Det gjør også vondt å brenne seg. # Hva skjer med et varmt glass i kaldt vann?
4 # Selvherdende leire er praktisk, men passer **ikke** til én av disse tingene. Hvilken? # en kopp til te # en figur i hylla|et relieff på veggen|en prøvemodell av en hank # Den blir ikke vanntett uten brenning og er ikke laget for mat og drikke. # Hvilken ting skal tåle vann?
4 # Hva er hovedgrunnen til at en gammel kopp uten merking ikke bør brukes til juice? # Glasuren kan gi fra seg bly til sur drikke. # Koppen blir for varm å holde rundt.|Juice gjør at leira blir myk på nytt.|Gammel glasur gjør drikken mørk av farge. # Feil laget eller feil brent glasur kan gi fra seg bly og kadmium. Mattilsynet advarer mot keramikk av ukjent kvalitet til sur drikke. # Juice er surt. Hva kan syre løse opp?
4 # Hvilken rekkefølge er **feil**? # glasere, råbrenne og så tørke # forme, tørke og så råbrenne|råbrenne, glasere og så brenne igjen|kjevle, skjære og så skjøte # Vannet må ut før ovnen, og glasuren trenger en flate som er brent. #
5 # Du får to skåler. Den ene klinger lyst når du banker på den, den andre lyder dumpt. Begge er hele. Hva er mest sannsynlig? # Den som klinger, er brent varmere og er tettere. # Den som klinger, er den eldste av de to.|Den dumpe har fått to lag glasur.|Den dumpe er dreid, og den andre er bygd. # Tett gods svinger som en klokke. Porøst gods demper lyden. En dump klang kan også avsløre en usynlig sprekk. # Hva er forskjellen på steingods og leirgods?
5 # En klasse brenner 30 skåler. Seks sprenges, og alle seks sto nederst i ovnen. Skålene var laget samme dag, av samme leire. Hva bør undersøkes først? # om de seks tykkeste skålene sto der # om glasuren på dem var feil farge|om ovnen er kjøpt for mange år siden|om elevene hadde skrevet navn under # Damp sprenger det som er tykt og ikke helt tørt. Står alle de tykkeste samlet, er det tykkelsen og ikke plassen som forklarer det. # Let etter noe de seks kan ha felles, som gjelder vann.
5 # Bunnen på platene dine slår seg, så kantene løfter seg under tørking. Hvilken endring er best? # Tørke dem mellom to gipsplater eller aviser, så begge sider tørker likt. # Kjevle dem tynnere på midten enn i kanten, så de bøyer seg tilbake.|Sette dem rett i ovnen, så de rekker å brenne før de slår seg.|Helle vann på midten hver dag, så bare kantene får tørke. # Oversiden tørker først og trekker seg sammen. Når begge sider får avgi vann like fort, holder platen seg flat. # Hvilken side tørker først?
5 # Glasuren din har fått fine sprekker som et nett. Skåla er hel. Hva har skjedd? # Glasuren krympet mer enn leira da den kjølnet. # Leira krympet mer enn glasuren da den tørket.|Skåla ble tatt på av fingre med fett på.|Glasuren var påført i for mange tynne lag. # Når glasset krymper mest, blir det for trangt og sprekker. Det heter krakelering. Noen gjør det med vilje, men da er skåla dårlig egnet til mat. # Hvilket av lagene ble for lite?
5 # Du skal lage en lampeskjerm som slipper gjennom litt lys. Hvilken leire velger du? # porselen, i svært tynne vegger # steingods, i tykke vegger|leirgods, med mørk glasur|selvherdende leire, med lakk # Tynt porselen er hvitt og slipper gjennom litt lys. De andre er for tette i fargen. # Hvilken av dem er nesten som glass?
5 # Hvorfor kan arkeologer finne 25 000 år gamle figurer av leire, men nesten ingen av lær eller tøy? # Brent leire råtner ikke og løses ikke opp i vann. # Leire var det eneste folk kunne lage ting av.|Leire vokser seg hardere for hvert år i jorda.|Tøy og lær ble først oppfunnet mye senere. # Tekstil og skinn brytes ned av sopp og bakterier. Det vi finner, er det som tåler å ligge, ikke nødvendigvis det folk hadde mest av. # Hva gjør sopp og bakterier med ull og skinn?`,
  P: `1 # Leira krymper når den tørker. # Leira vokser når den tørker, fordi den får luft i seg.
1 # Skjøting gjøres mens leira er lærhard. # Det er best å skjøte når delene er helt tørre.
2 # Råbrent leire kan ikke bli myk leire igjen. # Brent leire blir myk hvis den ligger i vann over natta.
2 # Leirgods uten glasur slipper gjennom vann. # Alle krukker blir vanntette bare de er brent én gang.
3 # Glasur er pulver som smelter til glass. # Glasur er maling som tørker i ovnen.
3 # Dekk leira løst med plast, så den tørker jevnt. # Leira tørker best i sol eller på en varm ovn.
3 # Tykke figurer må hules ut før de brennes. # Tykke figurer er sterkest og trenger bare lengre tid i ovnen.
4 # Glasur og leire må passe til samme temperatur. # All glasur smelter ved den samme temperaturen.
4 # Porselen krymper som regel mer enn leirgods. # Leirgods krymper alltid mest, fordi det brennes lavest.
5 # En prøvebit forteller hvor mye akkurat din leire krymper. # Alle leirer krymper nøyaktig ti prosent.
5 # Porselen ble laget i Kina lenge før det ble laget i Europa. # Porselen ble funnet opp i Tyskland på 1700-tallet.`,
  B: `1 # slikker # leire rørt ut med vann, brukt som lim
1 # råbrenning # den første brenningen, uten glasur
2 # lærhard # fast nok til å stå selv, men fortsatt fuktig
2 # porøs # full av små hull som suger til seg vann
2 # mirettejern # verktøy med en løkke som skjærer ut leire
3 # begitting # farget leirvelling som strykes på før brenning
3 # brennekurve # plan for hvor fort temperaturen skal stige og synke
3 # sentrere # få klumpen til å gå helt rundt midten av skiva
4 # kaolin # hvit leire som brukes til porselen
4 # krakelering # et nett av fine sprekker i glasuren
4 # gods # selve leira i en gjenstand, uten glasuren
5 # ildfast # tåler svært høy varme uten å smelte`,
  K: `1 # Fra klump til ferdig skål: Sett stadiene i rekkefølge. # våt leire formes|leira blir lærhard|leira tørker helt|råbrenning|glasering|glasurbrenning # # Glasuren kommer etter den første brenningen.
2 # Du skal feste en hank på en kopp. Hva er riktig rekkefølge? # la begge bli lærharde|riss kryss på begge flatene|stryk på slikker|trykk hanken på plass|glatt over skjøten # # Rissene må være der før slikkeren.
3 # Du skal dreie en skål. Sett stegene i rekkefølge. # trykk klumpen fast midt på skiva|sentrer klumpen|åpne den med tommelen|dra veggen opp|skjær under med tråd # # Klumpen må gå jevnt før du lager hull i den.
4 # En skål skal glaseres. Hva er riktig rekkefølge? # tørk av støv med fuktig svamp|stryk på det første laget|la laget tørke|stryk på et lag på tvers|tørk bunnen helt ren # # Rent først, og til slutt ser du på undersiden.
5 # Du vil finne ut hvor mye en ny leire krymper. Sett forsøket i rekkefølge. # kjevl en strimmel|riss to merker med 100 mm mellom|tørk strimmelen langsomt|brenn den som skålene|mål avstanden på nytt|regn ut prosenten # # Du må vite avstanden før noe skjer.`,
  Y: `1 # Riss begge flatene, stryk på [slikker|glasur|olje], og trykk delene [sammen|fra hverandre]. #
2 # Kjennes leira [kald|varm] mot kinnet, er den fortsatt [fuktig|ferdig brent]. #
3 # Råbrent leire er [porøs|tett] og suger opp [vannet|varmen] i glasuren. Da blir [pulveret|leira] sittende utenpå. #
4 # Skal en skål være 18 cm når den er ferdig, må den være [større|mindre] i våt leire, fordi den [krymper|utvider seg]. #
5 # Leirgods brennes ved [lavere|høyere] temperatur enn steingods og er mer [porøst|tett]. Derfor må det ha [glasur|slikker] for å holde på vann. #`,
  S: [{ n: [1, 3], sp: "Når skal jobben gjøres?", k: ["Mens leira er våt eller lærhard", "Etter råbrenningen"], hint: "Glasuren trenger en flate som er brent.", antall: 5, t: `0 # skjøte på en hank
0 # rulle ut en plate
0 # hule ut en tykk figur
0 # risse inn navnet
0 # glatte bort en skjøt
1 # stryke på glasur
1 # dyppe i glasur
1 # sjekke at bunnen er fri for glasur` }, { n: [2, 5], sp: "Hva passer til leirgods, og hva passer til porselen?", k: ["Leirgods", "Porselen"], antall: 5, t: `0 # brennes ved omtrent 1000 °C
0 # porøst uten glasur
0 # vanlig i blomsterpotter
0 # ofte rødt eller gult
1 # lages av kaolin
1 # kan slippe litt lys gjennom
1 # brennes ved 1300 °C eller mer
1 # ble først laget i Kina` }, { n: [3, 5], sp: "Hva fører til sprekker, og hva forebygger dem?", k: ["Gir sprekker", "Forebygger"], t: `0 # å tørke skåla ved siden av en ovn
0 # én tykk og én tynn side
0 # å skjøte våt leire på tørr
0 # å bruke svært mye vann
0 # å åpne ovnen mens den er varm
1 # å dekke løst med plast
1 # å legge en pølse i hjørnet inni
1 # å holde lik tykkelse med lister
1 # å la begge delene bli lærharde
1 # å tørke en plate mellom to gipsplater` }],
  rask: `Lim av leire og vann # slikker # glasur|beis|voks
Fast, men fuktig leire # lærhard # råbrent|glasert|tørr
Smelter til glass # glasur # slikker|gips|kaolin
Første brenning # råbrenning # lasering|tørking|støping
Hvit leire til porselen # kaolin # gips|sand|torv
Tettest av disse # steingods # leirgods|tørr leire|gips
Tar ut leire fra bunnen # mirettejern # valse|svamp|kjevle
Kald mot kinnet # fuktig # tørr|brent|glasert
Bunnen under brenning # uten glasur # med glasur|våt|malt
Tørt støv fjernes med # våt svamp # kost|blåsing|vifte
Lange ruller oppå hverandre # pølseteknikk # dreiing|støping|relieff
Klumpen midt på skiva # sentrere # glasere|risse|elte`
});

/* ============================== 4. TEKSTIL ============================== */
const somromQ = (r, n) => {
  const b = r.av([18, 20, 24, 25, 28, 30, 32, 35, 36, 40]), h = r.av([22, 26, 30, 34, 38, 42, 45]), s = r.av(n < 4 ? [1, 1, 1.5] : [1, 1.5]), f = r.av([3, 4, 5]);
  if (n < 4) return { type: "tall", sp: `En pute skal være ${b} cm bred når den er sydd. Du sømmer med **${tall(s)} cm sømrom** på hver side. Hvor bred må du klippe stoffet?`, svar: b + 2 * s, enhet: "cm", hvis: { [tall(b + s)]: "Det er en søm på begge sider.", [tall(b)]: "Da blir puta for smal. Sømrommet forsvinner inni." }, losning: `To sider: 2 · ${tall(s)} = ${tall(2 * s)} cm. ${b} + ${tall(2 * s)} = **${tall(b + 2 * s)} cm**.`, hint: "Hvor mange sømmer er det bortover?" };
  return { type: "tall", sp: `Et handlenett skal være ${h} cm høyt når det er ferdig. Du klipper forstykket med **${tall(s)} cm sømrom nederst** og **${f} cm øverst til falden**. Hvor høyt skal stykket klippes?`, svar: h + s + f, enhet: "cm", hvis: { [tall(h + 2 * s + f)]: "Det er bare én søm nederst. Øverst er det falden som gjelder." }, losning: `${h} + ${tall(s)} + ${f} = **${tall(h + s + f)} cm**. Tegn alltid en skisse med alle tilleggene før du klipper.`, hint: "Legg til det som brettes inn, både oppe og nede." };
};
const stingQ = (r, n) => { const l = r.av([2, 2.5, 3, 4]), c = r.av([12, 18, 24, 30, 36]); return { type: "tall", sp: `Stinglengden er ${tall(l)} mm. Hvor mange sting blir det i en søm på ${c} cm?`, svar: c * 10 / l, enhet: "sting", losning: `${c} cm = ${c * 10} mm. ${c * 10} : ${tall(l)} = **${tall(c * 10 / l)} sting**. Kortere sting gir en tettere og sterkere søm, men den er tyngre å sprette opp.`, hint: "Gjør om til millimeter først." }; };
const masketall = (r, n) => { const m = r.av([18, 20, 22, 24, 26]), c = r.av([15, 20, 25, 30, 35, 40]), s = m * c / 10; return { type: "tall", sp: `Prøvelappen din har **${m} masker på 10 cm**. Hvor mange masker må du legge opp til et stykke som er ${c} cm bredt?`, svar: s, enhet: "masker", losning: `Det blir ${tall(m / 10)} masker på hver centimeter. ${tall(m / 10)} · ${c} = **${tall(s)} masker**. Strikker du fastere enn oppskriften, blir plagget mindre.`, hint: "Finn først masker per centimeter." }; };
const maskQ = (r, n) => { if (r.sjanse(.5)) { const v = r.av(n < 4 ? ["toskaft"] : ["toskaft", "kypert", "panama"]), rd = r.hel(1, 6); return { type: "mask", sp: `Vev neste rad i **${v}**. Trykk på trådene i renningen som innslaget skal gå **under**.`, vev: v, rad: rd, losning: { toskaft: "I toskaft går innslaget over én og under én. Neste rad gjør motsatt av den forrige.", kypert: "I denne kyperten går innslaget over to og under to, og mønsteret flytter seg én tråd for hver rad. Derfor får dongeri skrå striper.", panama: "I panama går innslaget over to og under to, og to rader etter hverandre er like. Så byttes det." }[v], hint: "Se på raden under. Er den nye raden lik, motsatt eller flyttet?" }; }
  const s = r.av(n < 3 ? ["forsting", "attersting"] : ["attersting", "stilkesting", "korssting"]); return { type: "mask", sp: `Hvor skal nåla inn eller ut for å fortsette sømmen med **${s}**?`, sting: s, sydd: r.hel(3, 5), losning: { forsting: "Forsting går opp og ned med lik avstand. Tråden ligger oppå annethvert sted.", attersting: "Attersting går ett steg tilbake oppå stoffet og to steg fram under. Derfor blir linja tett.", stilkesting: "Stilkesting går langt fram oppå stoffet og kort tilbake under, så stingene legger seg ved siden av hverandre som et tau.", korssting: "Korssting sys som en rad halve kryss den ene veien, og så tilbake i de samme hullene." }[s] }; };
lag({
  id: "kh8-tekstil", kap: "Materialer og verksted", navn: "Tekstil: fiber, trådretning og søm", ikon: "Ø80", om: "Velg stoffet etter fiberen, legg mønsteret riktig, og sy sømmer som holder.",
  forklar: () => [
    { t: "To like bukser vaskes sammen. Den ene får en søm som vrir seg rundt leggen. Den andre henger rett.\n\nForskjellen ble bestemt **før** noen tok fram symaskinen: Den ene ble klippet skjevt i forhold til trådene i stoffet.", f: F.bilde("tradretning", { utforsk: true }) },
    { t: "**Trådretningen** er parallell med jarekanten, den tette kanten som ikke rakner. Trådene på langs heter renning, og de på tvers heter innslag. På skrå, 45 grader, strekker stoffet seg mest. Det kan du bruke til noe som skal henge mykt, men da må det være meningen.", f: F.teknikk("klippe", 2) },
    { t: "Fiberen avgjør hvordan stoffet oppfører seg. Ull kan ta opp omtrent 30 % av sin egen vekt i fukt før den kjennes våt. Bomull er sterkere våt enn tørr. Viskose er omvendt og blir svakere. Polyester tørker fort.", f: F.tabell([["Fiber", "Kommer fra", "God til"], ["Ull", "sau", "varme"], ["Bomull", "frøhår på en plante", "klær nær huden"], ["Lin", "stilken på en plante", "sommerklær, duker"], ["Polyester", "olje", "sport, fôr"], ["Elastan", "olje", "litt strekk"]]) },
    { t: "Måten trådene krysser hverandre på, heter **binding**. Toskaft går over én, under én og er tett og fast. Kypert går for eksempel over to, under to og flytter seg én tråd for hver rad, så det blir skrå striper, som i dongeri.\n\nVelg binding, og vev rad for rad.", f: F.sim("vevtrykk", { bind: "kypert", rad: 6 }) },
    { t: "**Sømrommet** er stoffet utenfor sømmen, vanligvis 1–1,5 cm. Legg det til på alle kantene før du klipper. Glemmer du det, blir alt to–tre centimeter for smalt.\n\nLegg rette mot rette, fest nålene på tvers, sy, og press sømrommet ut til hver side.", f: F.teknikkark("somrom", { fra: 1, til: 4, tekst: false, min: 130 }) },
    { t: "Trykk på delene på symaskinen. **Nåltallet** er tykkelsen i hundredels millimeter: Nr. 80 er 0,8 mm. Tynt stoff får 70, dongeri 90 eller 100, og elastisk stoff får stretchnål. Stinglengden er 2,5–3 mm til vanlig søm og 4–5 mm til tråkling.", f: F.bilde("symaskin_deler", { utforsk: true }) },
    { t: "Blir sømmen løs og full av løkker på undersiden, er som regel **overtråden** tredd feil. Løft trykkfoten, tre på nytt, og prøvesy på en restebit.\n\nFingrene skal aldri være foran nåla. Hendene ligger flatt på hver side av sømmen, og din egen fot er borte fra pedalen når du trer.", f: F.trygg("symaskin") },
    { t: "Attersting er det sterkeste av de enkle håndstingene. Oppå ligger stingene tett, og under er de dobbelt så lange. Bruk det til å lukke en søm som har revnet.", f: F.teknikkark("attersting", { fra: 1, til: 4, tekst: false, min: 130 }) },
    { t: "**Lag en mappe til nettbrettet (to timer):** Mål nettbrettet. Legg til 2 cm i bredden for tykkelsen og sømrom på alle kanter. Klipp langs trådretningen av en gammel dongeribukse. Sy en prøve først. Fald øverst, og sy sidene.\n\n**Slik vet du at det virker:** Nettbrettet glir ned uten å sitte løst, og du kan dra i sømmen uten at det kommer lys gjennom den.", f: F.stoffprove("denim", { b: 170, blad: false }) }
  ],
  X: [[1.3, 2, 5, somromQ], [.8, 3, 5, stingQ], [.7, 4, 5, masketall], [1.5, 1, 5, maskQ]],
  I: [{ b: "tradretning", d: `1 # jare # jarekanten # er den tette kanten som ikke rakner
1 # renning # renningen # er trådene som går på langs
1 # innslag # innslaget # er trådene som går på tvers
2 # retning # trådretningen # er parallell med den faste kanten
3 # skraa # skrått på trådene # er retningen der stoffet strekker seg mest` }, { b: "symaskin_deler", n: [2, 5], d: `2 # fot # trykkfoten # holder stoffet nede mot maskinen
2 # nal # nåla # fører overtråden gjennom stoffet
2 # undertrad # undertråden # ligger på en liten spole under stoffet
2 # hjul # håndhjulet # flytter nåla sakte opp og ned når du vrir det mot deg
3 # tradgiver # trådgiveren # drar tråden opp for hvert sting
3 # tradstrammer # trådstrammeren # bestemmer hvor hardt overtråden holdes igjen
3 # lengde # stinglengden # velges med en bryter, for eksempel 2,5 mm
3 # tilbake # tilbakeknappen # brukes til å feste tråden i begynnelsen og slutten
3 # velger # sømvelgeren # bytter mellom rett søm og sikksakk` }],
  N: [{ f: (id, b) => F.stoffprove(id, { b: b || 150, blad: true }), vis: x => `Hvilket av bildene viser **${x}**?`, om: "Hva passer om materialet på bildet?", hva: "Hvilket materiale er dette?", l: `1 # raaull # rå ull # fibrer med krus og små skjell, rett fra sauen # kardet
1 # bomull # bomull # hvite frøhår fra en plante
1 # denim # denim # kypert med blå renning og hvitt innslag # vevd
1 # strikket # strikket stoff # masker i rekker, og derfor lett å strekke
2 # lin # lin # vevd av fibrer fra stilken på en plante, krøller lett # vevd
2 # silke # silke # tråd fra kokongen til en larve
2 # polyester # polyester # fiber av olje som tørker fort
2 # tovet # tovet ull # ull som er filtret sammen med vann, såpe og bevegelse
3 # filt # hobbyfilt # fibrer presset sammen, ofte av plast, som ikke rakner
3 # kardet # kardet ull # børstet, så alle fibrene ligger samme vei # raaull` }],
  T: `3 # Tegn et mønster til et handlenett. Vis forstykket, hankene, sømrommet og en pil for trådretningen. # Alle delene har mål i centimeter|Sømrommet er tegnet rundt kanten|Pila går langs den lengste siden|Det står hvor mange av hver del som skal klippes # Et godt mønster kan brukes av en annen uten at du er der og forklarer. Derfor trenger det mål, antall, sømrom og trådretning. # # liggende
5 # Tegn mønsterdelene til et forkle med lomme på et stoff som er 140 cm bredt. Få det til å gå med så lite stoff som mulig. # Alle pilene for trådretning går samme vei|Delene ligger tett uten å dekke hverandre|Lomma ligger der det ellers ville blitt avkapp|Bredden på stoffet er skrevet på # Klesindustrien legger mønster på samme måte. Hver centimeter spart blir til mye stoff når tusen plagg skal klippes. # # liggende`,
  Q: `1 # Hvilken fiber kommer fra et dyr? # ull # bomull|lin|polyester # Ull er håret til sauen. Bomull og lin kommer fra planter, og polyester lages av olje. #
1 # Hva betyr «rette mot rette»? # De fine sidene ligger mot hverandre. # Kantene er klippet med rett linjal.|Begge stoffene har samme farge.|Nålene står rett opp og ned. # Når sømmen er sydd og stoffet brettes ut, ligger sømrommet skjult på baksiden. # Hvilken side vil du se til slutt? # t:somrom.1
1 # Hvor skal hendene være når symaskinen går? # flatt på hver side av sømmen # rett foran nåla, så stoffet dras|under foten, så stoffet holdes stramt|på håndhjulet hele tiden # Maskinen mater stoffet selv. Hendene styrer bare, og da er de ute av banen til nåla. # # t:symaskin_sy.3
1 # Hva er jarekanten? # den tette kanten på et vevd stoff # kanten du har klippet selv|linja der sømmen skal gå|den nederste kanten på et skjørt # Jaren blir til der innslaget snur og går tilbake. Den rakner ikke. # # b:tradretning
1 # Hvilket stoff egner seg best til en håndduk? # bomull # polyester|silke|elastan # Bomull suger vann og er sterkere når den er våt. De andre tar opp lite eller tåler lite. # Hva skal en håndduk gjøre?
1 # Hvorfor brukes stoffsaksa bare til stoff? # Papir gjør den sløv. # Papir setter farge på bladene.|Den er for liten til papir.|Stoffet slutter å rakne da. # En sløv saks tygger stoffet i stedet for å klippe det. # # v:stoffsaks
2 # Hva betyr **80** på en symaskinnål? # Nåla er 0,8 mm tykk. # Nåla tåler 80 sømmer.|Nåla er 80 mm lang.|Nåla passer til 80 grader. # Tallet er tykkelsen i hundredels millimeter. Nr. 90 er tykkere og brukes til kraftigere stoff. # Hundredeler av hva?
2 # Hvilket stoff er vevd i **kypert**? # denim # silkepapir|strikket ull|hobbyfilt # Kypert har skrå striper. Se tett på en dongeribukse, så ser du dem. # Hvilket stoff har skrå, fine striper?
2 # Hvilken stinglengde bruker du når du tråkler? # 4–5 mm # 0,5 mm|1 mm|15 mm # Tråkling skal bare holde for en stund og er lett å dra ut. Til den ferdige sømmen velger du 2,5–3 mm. # Skal sømmen være lett å fjerne?
2 # Hvorfor sikksakker man kanten på vevd stoff? # så kanten ikke rakner # så stoffet blir tykkere|så fargen ikke vaskes ut|så det blir lettere å stryke # Tråden låser de ytterste trådene i veven. Strikket stoff og filt rakner mindre. # Hva skjer med en kant du klipper i lin?
2 # Vaskelappen viser en hånd nede i en **balje**. Hva betyr det? # håndvask # ikke vask|tørk liggende|vask på 60 grader # Balje betyr vask, og hånda betyr at det skal gjøres for hånd, høyst 40 °C. # # x:handvask
2 # Hvilket sting er sterkest til å reparere en søm for hånd? # attersting # forsting|tråklesting|korssting # Attersting går tilbake for hvert sting, så det blir tett og låser seg selv. #
3 # Et skjørt klippes **på skrå** i forhold til trådene. Hva blir resultatet? # Det faller mykt og strekker seg. # Det blir stivere enn ellers.|Det trenger ikke sømrom i sidene.|Det krøller seg aldri i vask. # På 45 grader kan trådene flytte seg i forhold til hverandre. Derfor strekker stoffet seg mest der. # Hva skjer med en firkant når du drar i to hjørner?
3 # Overtråden ligger i en lang løkke på **undersiden**. Hva prøver du først? # tre overtråden på nytt med foten løftet # bytte til tykkere stoff|sy med lengre sting|vaske stoffet før du syr # Med foten nede er trådstrammeren stengt, og da legger tråden seg ikke på plass. Uten motstand samler den seg under. # Hvilken tråd ser du for mye av?
3 # Du skal sy i strikket stoff. Hva bruker du? # stretchnål og en søm som kan tøyes # tykk dongerinål og korte sting|vanlig nål og helt rett søm|limpistol og sikkerhetsnåler # Strikk strekker seg. En rett søm uten strekk ryker når du drar plagget over hodet. # Hva må sømmen tåle? # s:strikket
3 # Hvorfor er ull varm selv når den er litt fuktig? # Den holder på luft og tar opp fukt i fibrene. # Den lager varme av fargen den er farget med.|Den slipper all vind rett gjennom maskene.|Den er laget av mye tykkere fibrer enn plast. # Krusene lager luftlommer. Ull kan ta opp omtrent 30 % av vekten sin før den kjennes våt. # Hva er det som isolerer i en ullgenser?
3 # Du skal klippe to forstykker som speiler hverandre. Hva er smart? # legge stoffet dobbelt og klippe begge på én gang # klippe det ene, og så gjette på det andre|klippe begge med samme side opp|klippe det ene med og det andre på tvers av trådene # Rette mot rette gir ett høyre og ett venstre stykke, helt like store. # Hva skjer hvis begge klippes med retten opp? # t:klippe.3
3 # Hvilke fibrer er laget av olje? # polyester|elastan|akryl # lin|silke|viskose # Viskose er også laget av mennesker, men av cellulose fra tre. Silke er fra en larve, og lin er fra en plante. #
4 # En bluse i viskose skal vaskes. Hva må du huske? # Viskose er svakere når den er våt. # Viskose krymper aldri i varmt vann.|Viskose må bare vaskes sammen med ull.|Viskose tåler blekemidler best av alle. # Ikke vri den hardt. Bomull er omvendt: Den er sterkest når den er våt. #
4 # Mønsteret ble lagt på tvers av jarekanten for å spare stoff. Hva er risikoen? # Plagget kan henge eller vri seg annerledes enn tenkt. # Plagget får dobbelt så mange sømmer som ellers.|Fargen vaskes ut fortere i ermene enn i livet.|Sømrommet blir borte når stoffet strykes. # Renningen tåler som regel mest drag og strekker seg minst. Ligger den feil vei, faller plagget annerledes, og sømmen kan vri seg. # Hvilken vei er stoffet stivest?
4 # En genser har **95 % bomull og 5 % elastan**. Hvorfor er det litt elastan i? # Så den trekker seg tilbake i form. # Så den blir varmere om vinteren.|Så den kan kastes sammen med papir.|Så den får en sterkere farge i vask. # Elastan kan strekkes 6–7 ganger sin egen lengde. Litt er nok. Ulempen er at blandinger er vanskeligere å gjenvinne. # Hva skjer med knær og albuer over tid?
4 # Du leser: «stryk på høyst 110 °C». Hvilket merke hører til? # strykejern med én prikk # strykejern med tre prikker|balje med tallet 110|firkant med en sirkel # Én prikk er 110 °C, to er 150 °C, og tre er 200 °C. Polyester kan smelte ved høyere varme. # Prikkene teller varme.
4 # Hva er hovedforskjellen på **vevd** og **strikket** stoff? # Vevd har to sett tråder i kryss, strikket har masker. # Vevd er alltid av plast, strikket er alltid av ull.|Vevd kan ikke vaskes, strikket kan vaskes på 60.|Vevd er laget for hånd, strikket bare på maskin. # Maskene i strikk kan åpne seg og gi etter. Derfor strekker en genser seg mer enn en skjorte. # # s:vevd+s:strikket
4 # Du syr en sømprøve og ser at stoffet rynker seg langs sømmen. Hva er en rimelig justering? # løsne overtråden litt og prøve på nytt # sy dobbelt så fort gjennom hele sømmen|bruke en tykkere nål uansett stoff|dra hardt i stoffet bak foten # For stram tråd drar stoffet sammen. Endre én ting om gangen, så vet du hva som hjalp. # Hva er det som trekker?
5 # En klasse skal sy regnponchoer. Hvilket argument for materialvalget er **best**? # Tettvevd polyester, for den tar opp lite vann og tørker fort. # Bomull, for den er sterkest når den er våt og suger godt.|Ull, for den varmer og holder vinden helt ute i regn.|Viskose, for den er laget av tre og tåler vått vær. # Alle fibrene har gode sider, men poncholaget skal holde vannet ute. Et vanntett belegg hjelper enda mer. # Hva er hovedjobben til plagget?
5 # En elev har sydd lommen på med forsting, og den løsnet etter en uke. Hvilken forbedring treffer årsaken? # attersting, og ekstra feste i de øverste hjørnene # tykkere tråd i en farge som ikke synes|større lomme, så hånda får bedre plass|stryke lommen flatt etter hver vask # Hjørnene får mest drag når hånda går ned i lomma. Der må sømmen låses, og stinget må være sterkt. # Hvor på lomma er kraften størst?
5 # Du finner et stoff uten lapp. En tråd gnis mellom fingrene og er kort, matt og suger straks opp en vanndråpe. Hva er mest sannsynlig? # bomull # polyester|silke|nylon # Korte, sugende fibrer peker mot bomull. Syntetiske fibrer og silke har lange, glatte tråder. Brennprøver skal bare en lærer gjøre. # Hvilken av dem brukes i håndklær?
5 # Du har 1,5 m stoff som er 140 cm bredt og vil ha **flest mulig** firkanter på 30 x 30 cm. Hvor mange blir det? # 20 # 23|16|25 # 140 : 30 gir 4 hele bortover, og 150 : 30 gir 5 nedover. 4 · 5 = 20. Regner du bare areal, får du 23,3, men resten er for smal til å brukes. # Hvor mange hele får plass bortover?
5 # Hvorfor kan det være fornuftig å velge et stoff av **én** fiber i stedet for en blanding? # Det er lettere å gjenvinne til ny fiber. # Det er alltid billigere å kjøpe i butikken.|Det kan ikke krølle eller krympe i vask.|Det trenger ingen sømmer når det sys. # Blandinger må skilles før fibrene kan brukes om igjen, og det er vanskelig. Samtidig kan en blanding vare lenger, så det er et valg med to sider. # Tenk på hva som skjer når plagget er utslitt.`,
  P: `1 # Bomull kommer fra en plante. # Bomull lages av sauens fineste ull.
1 # Sømrommet må legges til før du klipper. # Sømrommet kan legges til etter at stoffet er klippet.
2 # Trådretningen er parallell med jarekanten. # Trådretningen går alltid på skrå over stoffet.
2 # Vevd stoff strekker seg mest på skrå. # Vevd stoff strekker seg mest langs jarekanten.
3 # Løkker under stoffet betyr oftest at overtråden er tredd feil. # Løkker under stoffet betyr alltid at undertråden er tom.
3 # Viskose er laget av cellulose fra tre. # Viskose er en naturfiber som plukkes ferdig.
4 # Strikket stoff trenger en søm som kan tøyes. # Alle stoffer bør sys med helt rett søm.
4 # Bomull er sterkere våt enn tørr. # Alle fibrer blir svakere når de er våte.
5 # Syntetiske stoffer kan slippe små plastfibrer i vask. # Det er bare ull som slipper fibrer i vask.
5 # Press sømmene underveis, så blir plagget rettere. # Stryking kan vente til hele plagget er ferdig sydd.`,
  B: `1 # vrange # baksiden av stoffet
1 # fald # kant som er brettet inn og sydd fast
2 # tråkle # sy løst med lange sting som skal fjernes
2 # sømrom # stoffet mellom sømmen og kanten
3 # binding # måten trådene krysser hverandre på i en vev
3 # rakne # når trådene løsner fra kanten
3 # karding # å børste fibrer så de ligger samme vei
4 # strikkefasthet # hvor mange masker det er på 10 cm
4 # belegg # ekstra stoff på innsiden som gjør en kant penere og sterkere
5 # cellulose # stoffet som veggene i planteceller er bygd av
5 # fôr # det innerste laget i et plagg`,
  K: `1 # Du skal sy sammen to stykker. Hva er riktig rekkefølge? # legg rette mot rette|fest med nåler|sy langs merket|ta ut nålene|press sømrommet flatt # # Stoffet må ligge riktig før nålene.
2 # Du skal tre symaskinen. Begynn med trykkfoten, og sett stegene i rekkefølge. # løft trykkfoten|sett på snella|før tråden rundt trådstrammeren|hekt den i trådgiveren|tre nåla|hent opp undertråden # # Foten først, ellers er strammeren stengt.
3 # Fra ullfell til skjerf: Sett arbeidet i rekkefølge. # saueklippingen|kardingen|spinningen|strikkingen|vaskingen av skjerfet # # Garn må lages før det kan strikkes.
4 # Du lager et handlenett fra bunnen av. Hva er riktig rekkefølge? # tegn skisse med mål|legg til sømrom|legg mønsteret langs trådretningen|klipp ut delene|sy på hankene|lukk sidesømmene # # Det er lettest å sy på hankene mens stykket er flatt.
5 # En søm har revnet i sideskjøten på en jakke. Hva er en god rekkefølge? # vreng jakka og klipp løse tråder|fest kantene med nåler|sy attersting forbi hullet på begge sider|fest tråden og press # # Reparer fra innsiden.`,
  Y: `1 # Legg [rette|vrange] mot [rette|vrange], så sømrommet blir liggende på [baksiden|forsiden] til slutt. #
2 # I toskaft går tråden over [én|tre] og under [én|tre]. I [kypert|toskaft] blir det skrå striper. #
3 # Trådretningen er [parallell med|på skrå for] jarekanten. På [45|10] grader strekker stoffet seg mest. #
4 # Til tynt stoff velger du en nål med [lavt|høyt] nummer, og til dongeri en med [høyt|lavt]. Tallet er tykkelsen i [hundredels|tidels] millimeter. #
5 # [Bomull|Viskose] blir sterkere når den er våt, mens [viskose|bomull] blir svakere. [Polyester|Ull] tar opp svært lite vann. #`,
  S: [{ n: [1, 3], sp: "Hvor kommer fiberen fra?", k: ["Dyr", "Plante", "Olje"], t: `0 # ull
0 # silke
0 # mohair
1 # bomull
1 # lin
1 # hamp
2 # polyester
2 # elastan
2 # akryl
2 # nylon` }, { n: [3, 5], sp: "Passer kjennetegnet best på vevd eller strikket stoff?", k: ["Vevd", "Strikket"], hint: "Se etter tråder i kryss eller masker i rekker.", antall: 5, t: `0 # har renning og innslag
0 # rakner i kanten når det klippes
0 # seilduk og lerret
0 # dongeri
1 # består av masker
1 # strekker seg lett i alle retninger
1 # gensere og sokker
1 # må ha stretchnål i symaskinen` }],
  rask: `Tett kant på stoffet # jarekant # fald|sømrom|vrange
Tråder på langs # renning # innslag|sting|fôr
Tråder på tvers # innslag # renning|jare|fald
Over én, under én # toskaft # kypert|sateng|strikk
Skrå striper i veven # kypert # toskaft|filt|lerret
Nål nr. 90 er # 0,9 mm # 9 mm|90 mm|0,09 mm
Fra larvens kokong # silke # ull|lin|hamp
Lages av olje # polyester # viskose|lin|silke
Holder stoffet nede # trykkfoten # trådgiveren|spolen|hjulet
Åpner en feil søm # sprettekniv # fingerbøl|kritt|valse
Sterkest for hånd # attersting # forsting|tråkling|kastesting
Strekker seg mest # på skrå # på langs|på tvers|langs jaren
Børster fibrene samme vei # karding # veving|toving|farging`
});

/* ============================== 5. LIVSLØP ============================== */
const perBruk = (r, n) => { const t = r.av(["en jakke", "en genser", "et par sko", "en ryggsekk", "en bukse", "en dyne"]); let p1 = r.av([300, 400, 600, 800, 900]), b1 = r.av([60, 100, 150, 200, 300]), p2 = r.av([100, 120, 150, 200, 240]), b2 = r.av([10, 15, 20, 40, 60, 80]), k1 = runde(p1 / b1, 2), k2 = runde(p2 / b2, 2);
  if (n < 5 && r.sjanse(.5)) return { type: "tall", sp: `${stor1(t)} koster ${p1} kr og blir brukt **${b1} ganger**. Hva blir prisen per gang? Rund av til høyst to desimaler.`, svar: k1, enhet: "kr", tol: .01, losning: `${p1} : ${b1} = **${tall(k1)} kr** per gang. Jo flere ganger noe brukes, desto lavere blir både prisen og miljøbelastningen for hver gang.`, hint: "Del prisen på antall ganger." };
  if (k1 === k2) return perBruk(r, n);
  if (r.sjanse(.5)) [p1, b1, p2, b2, k1, k2] = [p2, b2, p1, b1, k2, k1];
  return { type: "valg", sp: `**A** koster ${p1} kr og blir brukt ${b1} ganger. **B** koster ${p2} kr og blir brukt ${b2} ganger. Hvilken har lavest pris per gang?`, svar: k1 < k2 ? "A" : "B", feil: [k1 < k2 ? "B" : "A", "De er like", "Det går ikke an å regne ut"], losning: `A: ${p1} : ${b1} = ${tall(k1)} kr. B: ${p2} : ${b2} = ${tall(k2)} kr. Altså **${k1 < k2 ? "A" : "B"}**. Regnestykket gjelder bare hvis begge faktisk blir brukt så mange ganger. Også et rimelig plagg kan vare lenge.`, hint: "Del prisen på antall ganger for hver av dem." }; };
const andelQ = (r, n) => { const [sp, a, b, los, e] = r.av([["Folk i Norge hadde i snitt **359 plagg** i en undersøkelse fra rundt 2016. Omtrent hvert femte ble sjelden eller aldri brukt. Omtrent hvor mange plagg er det?", 72, 5, "359 : 5 ≈ **72 plagg**.", "plagg"], ["Vi skaffer omtrent **24 plagg** i året, og 86 % av dem er nye. Omtrent hvor mange er da **brukt**? Rund av til hele plagg.", 3, 1, "100 − 86 = 14 %. 14 % av 24 er 3,4, altså omtrent **3 plagg**.", "plagg"], ["I 2022 kom omtrent **105 000 tonn** tekstiler på markedet i Norge, og 50 000 tonn endte i restavfallet. Omtrent hvor mange prosent tilsvarer det? Rund av til hele prosent.", 48, 1, "50 000 : 105 000 ≈ 0,476, altså omtrent **48 %**.", "%"], ["Eksporten av brukte tekstiler var **1,85 kg** per person i 2000 og **5,87 kg** i 2025. Omtrent hvor mange ganger så mye er det? Bruk én desimal.", 3.2, .1, "5,87 : 1,85 ≈ **3,2 ganger** så mye.", "ganger"]]); return { type: "tall", sp, svar: a, tol: b, enhet: e, losning: los + " Tallene er anslag fra norske undersøkelser." }; };
const krakkQ = (r, n) => { const k = r.av(["ravare", "lage", "frakt", "bruk", "reparer", "gjenvinn"]), T0 = { ravare: "Råvare", lage: "Produksjon", frakt: "Frakt", bruk: "Bruk", reparer: "Reparasjon", gjenvinn: "Gjenvinning" }, t = r.av(k === "reparer" ? ["tskjorte", "krakk", "mobil"] : ["tskjorte", "krakk", "flaske", "mobil"]); return { type: "valg", sp: "Hvilket steg i livsløpet er skjult bak spørsmålstegnet?", fig: F.livslop({ ting: t, spor: k, alt: "En sirkel med stegene i livet til en ting. Ett steg er skjult" }), svar: T0[k], feil: r.trekk(Object.values(T0).filter(x => x !== T0[k]), 3), losning: { ravare: "Alt begynner med en råvare: bomull, tømmer, olje eller malm.", lage: "Råvaren blir til en ting i produksjonen. Det krever energi og arbeid.", frakt: "Ferdige ting fraktes fra fabrikken til butikken og hjem.", bruk: "Bruken er den delen av livet vi bestemmer mest over.", reparer: "Reparasjon sender tingen tilbake til bruk, i stedet for videre til avfall.", gjenvinn: "Materialet samles inn og blir til råvare for noe nytt." }[k], hint: "Hva kommer rett før og rett etter?" }; };
lag({
  id: "kh8-livslop", kap: "Materialer og verksted", navn: "Livsløp: hva skal til for å lage noe?", ikon: "LCA", om: "Følg en ting fra råvare til avfall, og finn stedene der dine valg betyr noe.",
  forklar: () => [
    { t: "En T-skjorte har alt vært gjennom mye før du får den på: Bomull er dyrket, spunnet, vevd eller strikket, farget, sydd og fraktet.\n\nFølg pilene med øynene, og finn stedet der sirkelen kan gå **tilbake** uten å starte på nytt.", f: F.livslop({ ting: "tskjorte" }) },
    { t: "En **livsløpsvurdering** regner sammen belastningen i alle stegene: råvare, produksjon, frakt, bruk og avfall. Da kan man oppdage at det man trodde var verst, ikke er det. Frakten er for eksempel ofte en mindre del enn produksjonen.", f: F.livslop({ ting: "mobil" }) },
    { t: "Det tar mye energi og vann å lage noe nytt. Derfor er hovedregelen enkel: **Det som allerede er laget, bør brukes lenge.** Brukes en genser 200 ganger i stedet for 50, blir belastningen fra produksjonen bare en firedel så stor for hver gang.", f: F.tabell([["Genseren brukes", "Belastning fra produksjonen per gang"], ["50 ganger", "2 % av det hele"], ["100 ganger", "1 %"], ["200 ganger", "0,5 %"]]) },
    { t: "Rekkefølgen har noe å si:\n1. La være å kjøpe det du ikke trenger.\n2. Bruk det du har, lenge.\n3. Reparer.\n4. Gi eller selg det videre.\n5. Lever til materialgjenvinning.\n6. Restavfall er siste utvei.", f: F.reparasjon("jakke", "begge", { alt: "En lapp som er sydd over et hull" }) },
    { t: "**Ombruk** er å bruke tingen som den er. **Oppsirkulering** er å gjøre den om til noe nytt og mer verdifullt. **Materialgjenvinning** er å bryte den ned til råvare. Hvert steg nedover krever mer energi og gir ofte et dårligere materiale.", f: F.oppsirkulert("jeans", { alt: "En gammel bukse som er blitt til noe nytt" }) },
    { t: "Norske tall: Omtrent 105 000 tonn tekstiler kom på markedet i 2022, og rundt 50 000 tonn havnet i restavfallet. Siden 1. januar 2025 skal alle kommuner sortere ut tekstilavfall. Sjekk hva som gjelder der du bor.", f: F.tabell([["Tilstand", "Hvor?"], ["Helt, rent og tørt", "gi videre til ombruk"], ["Ødelagt, men tørt", "tekstilavfall"], ["Vått eller muggent", "restavfall"]]) },
    { t: "Pass på ord som «grønn» og «miljøvennlig». Spør: **Sammenliknet med hva? I hvilken del av livsløpet? Hvem har målt?** Et merke fra en uavhengig kontroll sier mer enn et grønt blad på esken." },
    { t: "**Undersøk én ting (en time):** Velg noe du bruker hver dag. Finn ut hva det er laget av, hvor det er laget, og hvor mange ganger du har brukt det. Tegn livsløpet som en sirkel. Marker med rødt der belastningen er størst, og med grønt der **du** kan påvirke.\n\n**Slik vet du at det holder:** Du kan fortelle hvor hver opplysning kommer fra, og hva du ikke fant ut." }
  ],
  X: [[1, 1, 3, krakkQ], [1.2, 2, 5, perBruk], [.8, 3, 5, andelQ]],
  T: `3 # Tegn livsløpet til en blyant som en sirkel. # Råvarene er med, både tre og grafitt|Pilene viser rekkefølgen|Det står hva som skjer med resten|Ett sted er merket der du kan påvirke # En blyant er av tre, grafitt og litt maling. Du påvirker mest ved å bruke den helt opp. # # kvadrat
5 # Tegn en vare du kjenner, og tegn den på nytt slik at den kan repareres. # De to tegningene kan sammenliknes|Delen som ryker først, kan byttes|Det er skruer eller knapper der det var lim|Det står hvilket verktøy som trengs # Når en ting kan åpnes med vanlig verktøy, og delen kan kjøpes, blir den ofte reparert. Limte ting blir oftere kastet. # # liggende`,
  Q: `1 # Hva er en **råvare**? # materialet noe lages av # butikken der noe selges|avfallet som blir igjen|emballasjen rundt varen # Bomull, tømmer, olje og malm er råvarer. #
1 # Du har vokst ut av en jakke som er hel. Hva er det beste? # gi den til noen som kan bruke den # legge den i restavfallet|levere den som tekstilavfall|klippe den opp til filler # Ombruk er best når tingen fortsatt virker. Tekstilavfall er for det som er ødelagt. # Er jakka ødelagt?
1 # Hva betyr **ombruk**? # å bruke tingen om igjen som den er # å smelte tingen til råvare|å brenne tingen for å få varme|å kjøpe to like ting # Ombruk krever nesten ingen energi. Materialgjenvinning krever at tingen brytes ned først. #
1 # Hvilket steg kommer rett etter at bomullen er høstet? # Den renses og spinnes til garn. # Den sys til ferdige T-skjorter.|Den fraktes hjem til kunden.|Den leveres til gjenvinning. # Fiber blir til garn, garn blir til stoff, og stoff blir til klær. # Hva må fiberen bli til først? # s:bomull
1 # Hva gjør mest for at et plagg skal bli mindre belastende per gang det brukes? # å bruke det mange ganger # å vaske det etter hver bruk|å stryke det før det henges opp|å kjøpe to og spare det ene # Belastningen fra produksjonen deles på antall ganger. #
2 # Hvilken av disse er **oppsirkulering**? # en veske sydd av en gammel bukse # en bukse solgt i en bruktbutikk|en bukse malt opp til fibrer|en bukse brent for å gi varme # Oppsirkulering gir materialet ny form og høyere verdi. Salg i bruktbutikk er ombruk. # Har tingen fått ny form?
2 # Hvor leverer du en genser som er **våt og muggen**? # i restavfallet # til bruktbutikk|i tekstilavfallet|i papiravfallet # Mugg kan spre seg til alt annet i innsamlingen. Derfor er det tørre og rene tekstiler som samles inn. # Hva kan mugg gjøre med resten?
2 # Hva er forskjellen på fornybare og ikke-fornybare råvarer? # De fornybare vokser fram igjen. # De fornybare kan aldri brenne.|De fornybare er alltid billigst.|De fornybare lages bare i Norge. # Tre, ull og bomull vokser opp igjen. Olje og malm brukes opp. Men også fornybare råvarer trenger areal, vann og arbeid. #
2 # Hva skiller aluminium fra mye annet når det gjelder gjenvinning? # Den kan smeltes om med ca. 5 % av energien. # Den kan ikke gjenvinnes mer enn én gang.|Den blir til olje når den varmes opp.|Den må alltid males før den smeltes. # Å lage ny aluminium fra malm krever svært mye energi. Derfor lønner det seg å levere bokser. # # s:aluminium
2 # Hvorfor er en skrudd stol lettere å reparere enn en limt? # Delene kan tas fra hverandre uten skade. # Skruer veier mer enn lim gjør.|Skruer trekker seg fastere for hver dag.|Lim kan bare brukes på helt nytt tre. # En ødelagt del kan byttes, og resten kan brukes videre. # # v:skrue
3 # Hva måler en livsløpsvurdering? # belastningen fra råvare til avfall # hvor lenge garantien varer|hvor mye varen koster i butikken|hvor mange som har kjøpt varen # Alle stegene regnes med. Da er det mulig å sammenlikne to måter å lage det samme på. #
3 # En ting er merket «100 % resirkulerbar». Hva forteller det **ikke**? # om den faktisk blir gjenvunnet # at materialet kan samles inn|at merket gjelder materialet|at det finnes en måte å gjøre det på # «Kan gjenvinnes» og «blir gjenvunnet» er to ulike ting. Det kommer an på innsamling, sortering og marked. # Hva må skje etter at du er ferdig med tingen?
3 # Hvorfor er blandingsstoffer vanskelige å gjenvinne til nytt garn? # Fibrene må skilles fra hverandre først. # De er alltid farget med svart farge.|De veier for mye for maskinene.|De brenner opp når de blir klippet. # Bomull og polyester trenger ulike metoder. Ett rent materiale er enklere. #
3 # Mobiltelefonen din virker, men skjermen er knust. Hva gir minst ny belastning? # å bytte skjermen # å kjøpe en ny av samme type|å legge den i en skuff|å levere den til gjenvinning # Det meste av belastningen kommer av å lage telefonen. En ny skjerm er en liten del av det. # Hvor i livsløpet er det meste brukt opp?
3 # Hvilke valg forlenger livet til et ullplagg? # lufte det i stedet for å vaske|vaske på ullprogram|stoppe små hull med en gang # tørke det i varm trommel|henge det vått på en knagg # Ull blir ofte frisk av luft. Varme og bevegelse tover fibrene, og vått strikk strekker seg når det henger. #
4 # En fabrikk skriver: «Flaska vår er 30 % lettere, og derfor er den miljøvennlig.» Hva er det mest treffende spørsmålet å stille? # Varer den like lenge som den gamle? # Hvilken farge har korken på den nye?|Hvor mange kjøper flaska hver dag?|Ble den tegnet av en kjent designer? # Mindre materiale er bra, men ikke hvis flaska ryker dobbelt så fort. Se på hele livsløpet. # Hva kan bli dårligere når noe blir lettere?
4 # To sekker koster det samme. A har ti års reservedeler. B er laget av gjenvunnet plast, men glidelåsen kan ikke byttes. Hva er riktig å si? # Begge har fordeler, og levetiden avgjør mye. # B er alltid best, fordi plasten er brukt før.|A er alltid best, fordi den er laget nyest.|Ingen av dem påvirker miljøet på noen måte. # Uten tall for levetid kan man ikke vite. Glidelåsen er ofte det første som ryker, så reservedeler betyr mye. # Hvilke opplysninger mangler?
4 # Hva er den svakeste siden ved å regne **kroner per bruk**? # Du må gjette hvor mange ganger den brukes. # Regnestykket kan bare gjøres i euro.|Det gjelder bare for dyre ting.|Prisen endrer seg etter at du har betalt. # Regnestykket er nyttig, men svaret er ikke bedre enn gjetningen din. # Hvilket av tallene vet du ikke sikkert?
4 # Hvorfor kan et treskrin holde på karbon? # Treet tok opp CO₂ mens det vokste. # Limet lager karbon når det tørker.|Karbonet kommer fra stålet i skruene.|Overflaten suger CO₂ fra rommet hele tiden. # Karbonet blir i treet så lenge det ikke råtner eller brennes. Derfor er det bra at treting varer lenge. # Hva lever trær av?
4 # Hvilken opplysning om en T-skjorte er **vanskeligst** å finne på lappen? # hvor mange hender som har vært med på å lage den # hvilken fiber stoffet er laget av|hvilken temperatur den kan vaskes på|hvilken størrelse den har # Fiber og vask står på lappen. Arbeidet gjennom kjeden fra åker til søm er sjelden synlig. # Hva står det på lappen i genseren din?
5 # En klasse vil lage 60 nye handlenett av nytt stoff for å «spare miljøet». Hva er den beste innvendingen? # Det er bare en gevinst hvis nettene blir brukt mange ganger i stedet for noe annet. # Handlenett av stoff kan ikke bære like mye som plastposer kan.|Det finnes ikke stoff som er kraftig nok til å bære melk og poteter.|Nettene må ha trykk på begge sider for at noen skal ville bruke dem. # Å lage noe nytt koster. Bedre: Sy av gamle gardiner, og lag bare så mange som noen trenger. # Når blir et nett et framskritt?
5 # Du skal designe en lampe som er lett å gjenvinne. Hvilket valg passer **dårligst**? # to plasttyper som er limt sammen # skruer som passer vanlig verktøy|deler merket med materialnavn|en skjerm som kan tas av uten verktøy # Det som er limt, kan ikke skilles. Merking og skruer gjør at hver del finner riktig vei. # Hva må skje før materialene kan sorteres?
5 # «Alt som er laget av naturlige materialer, er bra for miljøet.» Hva er den beste kommentaren? # Det kommer an på hvordan det dyrkes, lages og hvor lenge det brukes. # Det stemmer, for naturlige ting blir borte av seg selv etter kort tid.|Det er motsatt, for syntetiske ting er alltid det beste for miljøet.|Det stemmer bare for ting som er dyrket og sydd i det samme landet. # Bomull er naturlig, men trenger areal og vann. Polyester lages av olje, men kan vare lenge. Ett ord er ikke nok til å avgjøre det. # Ett ord sier sjelden alt.
5 # En bruktbutikk får flere klær enn den får solgt. Mange sendes ut av landet. Hva viser det? # Å gi bort klær fjerner ikke problemet med at vi kjøper for mye. # Brukte klær er av bedre kvalitet enn nye klær i dag.|Ombruk virker best når klærne blir fraktet så langt som mulig.|Folk i andre land lager ikke lenger klær selv. # Eksporten av brukte tekstiler fra Norge er mer enn tredoblet siden 2000. Første steg er å kjøpe mindre. # Hvilket steg i rekkefølgen kommer først?`,
  P: `1 # Det beste plagget for miljøet er ofte det du allerede har. # Det beste for miljøet er å kjøpe nytt plagg med grønt merke.
1 # Ødelagte, tørre klær kan leveres som tekstilavfall. # Klær med hull må alltid i restavfallet.
2 # Reparasjon sender tingen tilbake til bruk. # Reparasjon og materialgjenvinning er det samme.
2 # Materialgjenvinning krever energi. # Gjenvinning skjer helt uten bruk av energi.
3 # Et livsløp har belastning i flere steg enn frakten. # Frakten er alltid den største belastningen for en vare.
3 # Klær kan luftes og brukes flere ganger mellom hver vask. # Klær varer lengst hvis de vaskes etter hver gang de er brukt.
4 # En ting kan være fornybar og likevel kreve mye vann og areal. # Alt som er fornybart, er uten belastning.
4 # Merker fra uavhengig kontroll er sikrere enn ordet «grønn». # Bedrifter må ha tillatelse for å bruke fargen grønn på esken.
5 # Produsentansvar for tekstiler er foreslått i Norge. # Ingen har ansvar for tekstiler etter at de er solgt.
5 # Ting som kan skrus fra hverandre, er lettere å gjenvinne. # Lim gjør det enklere å skille materialene etterpå.`,
  B: `1 # råvare # det materialet noe er laget av
1 # ombruk # å bruke tingen videre som den er
2 # materialgjenvinning # å bryte ned en ting til råvare for noe nytt
2 # restavfall # det som ikke kan sorteres, og som oftest brennes
2 # oppsirkulering # å gjøre noe gammelt om til noe med høyere verdi
3 # livsløp # alt en ting går gjennom, fra råvare til avfall
3 # levetid # hvor lenge en ting er i bruk
3 # fornybar # noe som kan vokse fram igjen
4 # reservedel # en del du kan kjøpe for å bytte en ødelagt
4 # grønnvasking # å få noe til å virke mer miljøvennlig enn det er
5 # produsentansvar # at den som selger varen, også betaler for avfallet
5 # sirkulær økonomi # et system der materialer brukes om igjen lengst mulig`,
  K: `1 # Sett livet til en T-skjorte i rekkefølge. # bomullen høstes|fibrene spinnes til garn|garnet blir til stoff|stoffet sys|skjorta brukes|den gis videre # # Fiber, garn, stoff, plagg.
2 # Sett valgene i rekkefølge, fra **minst** til **mest** ny belastning. # bruke det du har|reparere med litt nytt materiale|kjøpe helt nytt # Å kjøpe noe nytt betyr at en ny ting må lages. Reparasjon krever litt materiale. # Når må det lages noe helt nytt?
3 # En krakk av tre: Sett livsløpet i rekkefølge. # treet felles|stokken sages til bord|delene settes sammen|krakken fraktes|den brukes og limes på nytt|treverket brennes for varme # # Reparasjonen skjer mens den er i bruk.
4 # Du skal undersøke livsløpet til en sykkelhjelm. Hva er en god rekkefølge? # samle opplysninger om materialer og opphav|tegn livsløpet med alle stegene|marker hvor belastningen er størst|foreslå én forbedring der # # Samle opplysningene før du vurderer.`,
  Y: `1 # Er plagget helt, bør det gå til [ombruk|restavfall]. Er det ødelagt, men tørt, blir det [tekstilavfall|papiravfall]. #
2 # [Materialgjenvinning|Ombruk] bryter ned tingen, mens [ombruk|materialgjenvinning] lar den være som den er. #
3 # Brukes en sekk dobbelt så lenge, blir belastningen fra produksjonen [halvert|doblet] for hver gang den brukes. Derfor er det bra å [reparere|kaste] en sekk med ødelagt glidelås. #
4 # «Kan gjenvinnes» er [ikke det samme|det samme] som «blir gjenvunnet». Det siste krever [innsamling|reklame] og [sortering|lagring]. #
5 # En ting er lettest å reparere når delene er [skrudd|limt] sammen, og når du kan kjøpe [reservedeler|en ny utgave]. #`,
  S: [{ n: [1, 3], sp: "Hvor skal plagget?", k: ["Ombruk", "Tekstilavfall", "Restavfall"], hint: "Er det helt? Er det tørt og rent?", t: `0 # ren genser du har vokst ut av
0 # hel vinterjakke
0 # bukse som er for lang
0 # kjole brukt én gang
1 # tørr T-skjorte med store hull
1 # utslitte, rene sokker
1 # laken som er revet i to
2 # våt genser med mugg
2 # skjorte full av maling
2 # sokker som er stive av maling` }, { n: [2, 5], sp: "Er råvaren fornybar?", k: ["Fornybar", "Ikke fornybar"], t: `0 # ull
0 # bjørk
0 # bomull
0 # lin
0 # never
1 # olje
1 # jernmalm
1 # kobber
1 # aluminiumsmalm
1 # sand til glass` }, { n: [4, 5], sp: "Forlenger eller forkorter valget levetiden?", k: ["Forlenger", "Forkorter"], t: `0 # reservedeler i ti år
0 # skruer i stedet for lim
0 # lett å vaske og stelle
0 # ekstra stoff i sømmen til å legge ut
0 # nøytral form som ikke går av moten
1 # batteri som er limt fast
1 # stoff som nupper etter to vask
1 # deler som bare fabrikken kan åpne
1 # tynn plast der det er mest slitasje` }],
  rask: `Bruke som den er # ombruk # brenning|deponi|gjenvinning
Gammel bukse blir veske # oppsirkulering # deponi|frakt|vasking
Smeltes til råvare # gjenvinning # ombruk|lufting|frakt
Vått og muggent plagg # restavfall # ombruk|papir|bruktbutikk
Helt og rent plagg # ombruk # restavfall|deponi|papir
Første steg i livsløpet # råvare # bruk|frakt|avfall
Vokser fram igjen # fornybar # smeltet|malm|syntetisk
Virker grønnere enn det er # grønnvasking # sortering|ombruk|frakt
Fra råvare til avfall # livsløp # garanti|kvittering|reklame
Del til reparasjon # reservedel # råvare|emballasje|kvittering`
});
}
