/* Skolen: kunst og håndverk, 8. trinn, del 4: modernismen, gatekunst, identitet, byggeskikk og stedet. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-8.js. */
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

/* ============================== 15. MODERNISMEN ============================== */
const verk = (i, o = {}) => F.kunstverk(i, { alt: "Et kunstverk", maks: 320, ...o }), liteverk = i => ({ f: F.kunstverk(i, { liten: true, alt: "Et kunstverk" }) });
const RETN = [["murnau", "ekspresjonisme", "Fargene er sterkere enn i virkeligheten, og formene er forenklet. Stemningen er viktigere enn likheten."], ["marc_hund", "ekspresjonisme", "Hunden er gul og skyggene blå. Fargene er valgt for uttrykkets skyld."], ["hellesen", "kubisme", "Instrumentet er delt opp i biter og flater, som om vi så det fra flere sider på en gang."], ["boccioni", "futurisme", "Figuren er formet av fart. Formene bak beina viser bevegelsen gjennom lufta."], ["mondrian_rute", "geometrisk abstrakt kunst", "Bare rette linjer og grunnfarger er igjen. Bildet viser ikke noe motiv."], ["grande_jatte", "pointillisme", "Bildet er bygd av små prikker og strøk. På avstand blander øyet fargene."]];
const retnQ = (r, n) => { const [id, sv, om] = r.av(RETN), alle = [...new Set(RETN.map(x => x[1]))].filter(x => x !== sv), los = [{ t: `**${stor1(sv)}.** ${om}`, f: F.kunstverk(id, { tittel: true, maks: 300 }) }]; if (r.sjanse(.55)) return { type: "valg", sp: "Hvilken retning passer best til dette verket?", fig: verk(id), svar: sv, feil: r.trekk(alle, 3), losning: los, hint: "Se etter det tydeligste: farge, biter, fart, prikker eller bare linjer." }; const andre = r.bland(RETN.filter(x => x[1] !== sv)).filter((x, i, l) => l.findIndex(y => y[1] === x[1]) === i).slice(0, 3); return { type: "valg", sp: `Hvilket verk hører til **${sv}**?`, svar: liteverk(id), feil: andre.map(x => liteverk(x[0])), losning: los, hint: "Hva er kjennetegnet på retningen?" }; };
const FIGUR = ["gogh_selv", "bretagne", "danseklassen", "marc_hund", "kollwitz_selv"], ABSTR = ["mondrian_rute", "popova"];
const absQ = (r, n) => { const j = r.sjanse(.6), id = r.av(j ? ABSTR : FIGUR); return j ? { type: "valg", sp: "Hvilket verk er **abstrakt**?", svar: liteverk(id), feil: r.trekk(FIGUR, 3).map(liteverk), losning: [{ t: "Abstrakt kunst har forenklet eller tatt bort motivet. Her er det form, farge og balanse som er innholdet.", f: F.kunstverk(id, { tittel: true, maks: 300 }) }], hint: "I hvilket bilde kan du ikke si hva det forestiller?" } : { type: "valg", sp: "Er dette verket **figurativt** eller **abstrakt**?", fig: verk(id), svar: "figurativt, for vi kjenner igjen motivet", feil: ["abstrakt, for fargene er valgt fritt", "abstrakt, for det er laget for hånd", "figurativt, for det er et gammelt bilde"], losning: [{ t: "Figurativ kunst viser noe vi kan kjenne igjen, også når farger og former er forenklet.", f: F.kunstverk(id, { tittel: true, maks: 300 }) }], hint: "Kan du si hva bildet forestiller?" }; };
const skalaQ = (r, n) => { const [t, h, b] = r.av([["Picassos «Guernica»", 349, 776], ["Seurats «En søndag på La Grande Jatte»", 207.5, 308.1], ["Krohgs «Kampen for tilværelsen»", 300.7, 226.2], ["Mondrians «Broadway Boogie Woogie»", 127, 127], ["Munchs «Skrik» fra 1893", 91, 73.5]]), k = r.av(h > 150 ? [10, 20] : [2, 5, 10]), v = r.sjanse(.5); if (n > 3 && r.sjanse(.45)) { const a = runde(h * b / 10000, 1); return taloppg(r, `${t} er **${tall(h)} cm høyt** og **${tall(b)} cm bredt**. Omtrent hvor stort er arealet?`, a, [a * 10, runde(a / 10, 2), runde((h + b) / 50, 1) + .3, runde(a * 2, 1)].map(x => runde(x, 2)), "m²", { losning: `${tall(h / 100)} m · ${tall(b / 100)} m ≈ **${tall(a)} m²**. Et skjermbilde viser ikke hvor stort verket er. Størrelsen er også et virkemiddel.`, hint: "Gjør om til meter før du ganger." }); } return { type: "tall", sp: `${t} er **${tall(h)} cm høyt** og **${tall(b)} cm bredt**. Du merker opp en ramme i målestokk **1:${k}**. Hvor ${v ? "høy" : "bred"} blir rammen?`, svar: runde((v ? h : b) / k, 2), enhet: "cm", tol: .06, losning: `${tall(v ? h : b)} : ${k} = **${tall(runde((v ? h : b) / k, 2))} cm**. Sett et menneske på 170 : ${k} = ${tall(170 / k)} cm ved siden av, så ser du hvor stort verket er.`, hint: `1:${k} betyr at alle mål deles på ${k}.` }; };
const TIDEN = [["impresjonistene", 1874, "impresjonistene stiller ut i Paris"], ["fauvismen", 1905, "fauvistene vises fram i Paris"], ["kubismen", 1907, "kubismen begynner"], ["dada", 1916, "dada starter i Zürich"], ["bauhaus", 1919, "Bauhaus åpner"], ["surrealismen", 1924, "surrealismen får navnet sitt i et manifest"], ["guernica", 1937, "«Guernica» males"], ["popkunst", 1962, "Warhol stiller ut suppeboksene"]];
const tidQ2 = (r, n) => { if (r.sjanse(.55)) { const l = r.trekk(TIDEN, n < 3 ? 3 : 4).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge. Den eldste kommer først.", svar: l.map(x => x[2]), losning: l.map(x => `**${x[1]}:** ${x[2]}.`).join("\n"), hint: "Første verdenskrig varte fra 1914 til 1918. Hva kom før, og hva kom etter?" }; } const a = r.av(TIDEN); return { type: "tallinje", sp: `Omtrent når var dette: **${a[2]}**?`, fra: 1870, til: 1970, steg: 10, vis: 20, snapp: 1, fmt: x => String(x), svar: a[1], tol: 6, losning: `Det var i **${a[1]}**. Alt innen seks år godtas her, for det er rekkefølgen som er viktigst.`, hint: a[1] < 1900 ? "Det var før år 1900." : a[1] < 1914 ? "Det var i årene før første verdenskrig." : a[1] < 1930 ? "Det var under eller like etter første verdenskrig." : "Det var etter 1930." }; };
Object.assign(FIG, { eplebord: () => F.detalj("eplekurv", [[10, 62, 8, "bordkanten"], [90, 72, 8, "bordkanten"]]), klee: () => verk("klee_baat"), keyser: () => verk("keyser", { maks: 200 }), jatte: () => verk("grande_jatte"), malevitsj: () => verk("malevitsj") });
lag({
  id: "kh8-modernismen", kap: "Trykk og kunst", navn: "Modernismen", ikon: "◩", om: "Hvorfor kunsten sluttet å ligne, og hva kunstnerne ville i stedet.",
  forklar: () => [
    { t: "Hvorfor skulle noen male en gul hund med grønne skygger? Fotografiet kunne allerede vise hvordan ting ser ut. Da ble malerne friere til å spørre: Hva kan maleri gjøre som et kamera ikke kan?", f: F.kunstverk("marc_hund", { tittel: true }) },
    { t: "Fra slutten av 1800-tallet kom det ene bruddet etter det andre. Vi kaller hele tiden for **modernismen**. Årstallene er omtrentlige, og mange retninger levde samtidig.", f: F.tabell([["Retning", "Fra", "Kjennetegn"], ["ekspresjonisme", "ca. 1905", "følelser, sterke farger"], ["kubisme", "1907", "flere synsvinkler på en gang"], ["abstrakt kunst", "ca. 1910", "form og farge uten motiv"], ["dada", "1916", "tilfeldighet og protest"], ["surrealisme", "1924", "drømmer"], ["popkunst", "1950-årene", "varer og reklame"]]) },
    { t: "Paul Cézanne malte bordet som om han hadde flyttet på seg underveis. Følg bordkanten på hver side av duken: Den passer ikke sammen. **Kubistene** gikk videre og viste ting fra flere sider samtidig.", f: F.kunstverk("eplekurv", { tittel: true }) },
    { t: "Thorvald Hellesen var en av de første norske som arbeidet slik. Finn strengene og lydhullet. Instrumentet er der, men i biter.", f: F.kunstverk("hellesen", { tittel: true }) },
    { t: "**Abstrakt** kunst har forenklet motivet eller tatt det helt bort. Hilma af Klint i Sverige begynte på en stor serie abstrakte bilder allerede i 1906. Piet Mondrian endte med rette linjer, grunnfarger, svart, hvitt og grått.", f: F.kunstverk("mondrian_rute", { tittel: true }) },
    { t: "Kvinner var med hele veien, selv om mange ble utelatt fra bøkene. Ragnhild Keyser studerte i Paris og malte abstrakt i 1920-årene. Ljubov Popova bygde bilder av flater, nesten som arkitektur.", f: F.sammenlign("keyser", "popova", { tittel: true }) },
    { t: "I 1917 leverte Marcel Duchamp et pissoar til en utstilling, signert «R. Mutt». Det kalles en **readymade**: en ferdig ting som kunstneren velger ut. Spørsmålet var viktigere enn tingen: Hva er kunst, og hvem bestemmer det?" },
    { t: "**Prøv selv (30 minutter):** Tegn en kopp fra siden. Flytt deg, og tegn den ovenfra og bakfra på samme ark. Trekk rette linjer gjennom, og fyll flatene med tre toner.\n\n**Slik vet du at det virker:** En annen skal kunne finne både hanken og åpningen, men ikke si hvor du sto.", f: F.tegnesteg("kopp", "ferdig") }
  ],
  I: [{ b: "verk_skrik", n: [2, 5], d: `2 # himmel # himmelen # er malt med lange, bølgende striper
2 # figur # figuren # bølger på samme måte som himmelen
2 # folk # de to personene bak # går videre uten å se ut til å merke noe
3 # bro # broa # er satt sammen av rette, skrå linjer som leder blikket innover
3 # vann # fjorden # er en blå flate mellom broa og himmelen` }],
  V: { I: .9, Q: 4.8, B: 1.6 }, X: [[2, 1, 5, retnQ], [1.3, 1, 3, absQ], [1.2, 3, 5, skalaQ], [1.3, 2, 5, tidQ2]],
  T: `4 # Lag en komposisjon av bare loddrette og vannrette linjer og høyst tre farger. # Feltene er ulikt store|Bildet er i balanse uten å være symmetrisk|Minst to felt er tomme # Flytt et fargefelt mot kanten, og se hva som skjer med balansen. Bruk ditt eget oppsett. # # kvadrat
5 # Tegn en stol sett fra to steder på en gang. # Setet er sett ovenfra|Beina er sett fra siden|Delene henger sammen i én form # Slik kan én tegning vise mer enn et fotografi. # # kvadrat`,
  Q: `1 # Hva er **abstrakt** kunst? # kunst som ikke viser et tydelig motiv # kunst som er laget på datamaskin|kunst som bare bruker svart og hvitt|kunst som er eldre enn hundre år # Form, farge og linje er innholdet. Overgangen fra figurativ til abstrakt er glidende. # Hva er det motsatte av å vise noe vi kjenner igjen?
1 # Hvilken oppfinnelse gjorde at malerne ikke lenger var de eneste som kunne vise hvordan ting så ut? # fotografiet # trykkpressa|radioen|dampskipet # Det eldste bevarte kamerabildet er fra ca. 1826. Utover 1800-tallet ble foto vanlig. # Hva kan fange et ansikt på et øyeblikk?
1 # Hva var viktigst for **ekspresjonistene**? # å uttrykke følelser # å måle nøyaktig|å kopiere fotografier|å skjule penselstrøkene # Ekspresjon betyr uttrykk. Farger og former kunne forvrenges. # Hva ligner ordet på?
1 # Hva kjennetegner **kubismen**? # Tingen vises fra flere sider på en gang. # Alt er malt med små prikker.|Alle bilder er formet som terninger.|Bare himmel og vann er med. # Picasso og Braque begynte rundt 1907. # Tenk på Cézannes bord, og gå enda lenger.
2 # Hva er en **readymade**? # en ferdig gjenstand som blir valgt ut som kunst # et maleri som er tørket før det stilles ut|en skulptur som er støpt i flere deler|en kopi av et kjent kunstverk # Marcel Duchamp brukte ordet. Valget og ideen er selve verket. # Ordet er engelsk: ready og made.
2 # Hva var **Bauhaus**? # en skole for kunst, håndverk og design # et museum for gamle bygninger|en gruppe som malte drømmer|en fabrikk for malerlerret # Skolen fantes i Tyskland fra 1919 til 1933. Paul Klee og Vasilij Kandinskij var blant lærerne. # Ordet inneholder det tyske ordet for å bygge.
2 # Hva var surrealistene opptatt av? # drømmer og det underbevisste # nøyaktige perspektiver av byer|bare geometriske former|kongelige portretter # Ting som ikke hører sammen, møtes i samme bilde. # Når møter du noe som er både kjent og umulig?
2 # Hva hentet **popkunsten** motivene sine fra? # reklame, varer og tegneserier # greske myter og gudebilder|fjell og fosser|gamle kirkebøker # Den kom i 1950- og 60-årene, da folk fikk flere varer og mer reklame rundt seg. # «Pop» er kort for populær.
3 # Vannfargen «Gammel dampbåt» av Paul Klee er tegnet svært enkelt. Hva er mest rimelig å si? # Enkelheten er et valg. # Klee kunne ikke tegne bedre.|Bildet er aldri blitt ferdig.|Det er malt av et barn. # Klee var lærer på Bauhaus og tenkte nøye over farger og linjer. # Hva vet vi om kunstneren? # klee
3 # Se på bordkanten i dette bildet av Cézanne. Hvorfor passer de to sidene ikke sammen? # Bordet er sett fra litt ulike steder. # Bordet er knekt under duken.|Lerretet er skjøtet på midten.|Duken er malt av en annen. # Han samlet flere blikk i ett bilde. Det fikk stor betydning for kubistene. # Følg kanten med fingeren fra venstre til høyre. # a:eplekurv
3 # Hva er forskjellen på **figurativ** og **abstrakt** kunst? # Om vi kan kjenne igjen et motiv. # Om bildet er malt eller tegnet.|Om kunstneren er død eller lever.|Om fargene er sterke eller svake. # Mange verk ligger midt imellom, med et motiv som nesten er borte. # Hva betyr «figur»?
3 # Bildet av Seurat er malt med små prikker. Hvor blandes fargene? # i øyet til den som ser # på paletten før de males på|i tuben fra fabrikken|i lakken som er lagt over # Det kalles pointillisme. En skjerm virker litt på samme måte: små punkter i få farger. # Hva skjer når du går lenger unna? # jatte
4 # Tittelen er «Rustning». Hvordan påvirker tittelen det vi ser i bildet av Keyser? # Vi begynner å lete etter en figur. # Vi slutter å se på formene.|Vi forstår at bildet er en kopi.|Vi ser at det egentlig er et landskap. # Uten tittelen er det mest former og flater. Ord styrer blikket. # Dekk til tittelen i tankene. Hva ser du da? # keyser
4 # Dadaistene kom sammen i Zürich i 1916. Hva er en god forklaring på at de laget meningsløse dikt og tilfeldige collager? # De protesterte mot en verden i krig. # De ville lære folk riktig rettskriving.|De manglet penger til maling.|De prøvde å ligne på fotografier. # Første verdenskrig pågikk. Når fornuften førte til krig, ville de gjøre opprør mot fornuften. # Hva skjedde i Europa mellom 1914 og 1918?
4 # Kandinskij sammenlignet maleri med **musikk**. Hva mente han at farger og linjer kunne gjøre? # vekke følelser uten å forestille noe # lage lyd når man tar på lerretet|vise noter til en bestemt melodi|erstatte konserter i framtida # En melodi trenger ikke ligne på noe for å gjøre inntrykk. # Hva forestiller en melodi?
4 # Malevitsj kalte dette «Bondekone henter vann». Hvilken type former har han bygd figuren av? # enkle, skrå flater med lys og skygge # prikker i to farger på hvit bunn|én sammenhengende linje uten skygge|rette, svarte linjer og grunnfarger # Skyggene langs kantene får flatene til å bøye seg og ligge foran hverandre. Figur og bakgrunn går i ett. # Se på hvordan de grå tonene ligger. # malevitsj
5 # En i klassen sier: «Det kunne jeg også ha gjort», om et maleri med tre linjer. Hva er det beste svaret i en **faglig** samtale? # «Hvorfor er linjene akkurat der, og når ble det laget?» # «Det er dyrt, altså må det være godt.»|«Du har ikke lov til å mene noe om det.»|«Alt som er gammelt, er bra kunst.» # Komposisjon og sammenheng gir oss noe å diskutere. Du kan godt mislike verket etterpå. # Hvilket svar åpner for å se nærmere?
5 # «Guernica» viser bombingen av en by i 1937. Bildet er malt i svart, hvitt og grått og er nesten åtte meter bredt. Hvilken påstand kan vi **kontrollere**? # Bildet er malt uten sterke farger. # Alle blir triste av å se det.|Bildet er det viktigste som er malt.|Svart betyr alltid sorg i kunst. # Å beskrive er å si det alle kan se. Virkning og betydning må begrunnes. # Hva kan du se med øynene uten å tolke?
5 # Hilma af Klint bestemte at de abstrakte bildene hennes ikke skulle vises før 20 år etter at hun døde. Hva kan det ha betydd for kunsthistorien? # At andre fikk æren for å begynne med abstrakt kunst. # At bildene ble mindre abstrakte med årene.|At hun ikke regnes som kunstner i dag.|At kubismen begynte etter at bildene ble vist. # Historien skrives av det folk kjenner til. Nye funn kan endre den. # Hvem kunne vite om bildene?
5 # Nazistene stengte ute mye moderne kunst, og Bauhaus måtte oppløses i 1933. Hva forteller det om kunst? # At den kan virke truende på dem som vil kontrollere hva folk tenker. # At moderne kunst alltid handler om politikk.|At kunst blir bedre når den er forbudt.|At bare kunstnere bryr seg om hvordan bilder ser ut. # Frie uttrykk viser at det går an å se verden på flere måter. # Hvorfor bruker noen krefter på å stoppe bilder?`,
  P: `1 # Abstrakt kunst kan bygge på et virkelig motiv. # Abstrakt kunst er bilder som er uferdige.
1 # Ekspresjonister valgte farger etter uttrykket. # Ekspresjonister malte farger nøyaktig slik de er.
2 # Flere retninger levde på samme tid. # Hver retning sluttet før den neste begynte.
2 # Kvinner var med i modernismen. # Modernismen ble laget bare av menn.
3 # Collage er å sette sammen biter fra ulike kilder. # Collage er et annet ord for abstrakt maleri.
3 # Navnet på en retning er en forenkling. # Alle verk passer nøyaktig i én retning.
4 # Du kan forstå et verk uten å like det. # Liker du ikke et verk, er det dårlig kunst.
4 # Størrelsen på et verk er også et virkemiddel. # Et bilde på skjermen viser hvor stort verket er.
5 # Kunsthistorien endrer seg når vi finner nye kilder. # Kunsthistorien er ferdig skrevet.
5 # To begrunnede tolkninger kan begge være gode. # Et kunstverk har bare én riktig tolkning.`,
  B: `1 # figurativ # viser noe vi kan kjenne igjen
1 # abstrakt # form og farge uten tydelig motiv
1 # collage # biter fra ulike kilder satt sammen
2 # ekspresjonisme # følelser, forenkling og sterke farger
2 # kubisme # ting sett fra flere sider samtidig
2 # surrealisme # drømmer og det underbevisste
3 # dada # tilfeldighet og protest under første verdenskrig
3 # popkunst # motiver fra reklame, varer og tegneserier
3 # futurisme # fart, maskiner og bevegelse
4 # readymade # ferdig gjenstand valgt ut som kunst
4 # Bauhaus # skole for kunst, håndverk og design
5 # fotomontasje # collage av fotografier
5 # avantgarde # kunstnere som går foran og bryter regler`,
  K: `3 # Hvordan undersøker du et moderne verk? # beskriv det du ser|finn virkemidlene|foreslå en tolkning|sjekk tolkningen mot kilder|rett på tolkningen # # Begynn med det alle kan se.
5 # Et motiv blir gradvis abstrakt. Hva er rekkefølgen? # et tre med blader og bark|et tre med forenklet omriss|bare hovedgreinene som linjer|loddrette og vannrette streker # # Fra mest til minst gjenkjennelig.`,
  Y: `1 # [Figurativ|Abstrakt] kunst viser noe vi kjenner igjen. [Abstrakt|Figurativ] kunst gjør det ikke. #
2 # [Kubistene|Surrealistene] viste ting fra flere sider, og [surrealistene|kubistene] malte drømmer. #
3 # Dada oppsto under [første|andre] verdenskrig, og popkunsten kom etter [andre|første] verdenskrig. #
4 # En readymade er en [ferdig|hjemmelaget] ting. Det er [valget|materialet] som gjør den til kunst. #
5 # Å [beskrive|tolke] er å si hva du ser. Å [tolke|beskrive] er å foreslå hva det kan bety, med begrunnelse. #`,
  S: [{ n: [1, 3], sp: "Er det beskrevet figurativ eller abstrakt kunst?", k: ["Figurativ", "Abstrakt"], hint: "Nevner beskrivelsen noe du kan kjenne igjen?", t: `0 # en gul hund i snø
0 # et ansikt med grønn skygge
0 # en båt av enkle streker
0 # en by malt i sterke farger
0 # en kopp sett fra to sider
1 # tre firkanter og en linje
1 # bare røde og svarte flater
1 # sprut av maling uten motiv
1 # et svart kvadrat på hvit bunn
1 # et rutenett i grunnfarger` }, { n: [3, 5], sp: "Hvilken retning passer kjennetegnet til?", k: ["Kubisme", "Surrealisme", "Popkunst"], t: `0 # flere synsvinkler på en gang
0 # tingen delt opp i kantete flater
0 # begynte rundt 1907
1 # drømmer som motiv
1 # ting som ikke hører sammen, møtes
1 # fra 1924
2 # varer og emballasje som motiv
2 # inspirert av tegneserier og reklame
2 # 1950- og 1960-årene` }],
  rask: `Uten tydelig motiv # abstrakt # figurativ|realistisk|naturtro
Flere synsvinkler på en gang # kubisme # surrealisme|dada|popkunst
Drømmer # surrealisme # kubisme|futurisme|popkunst
Reklame og varer # popkunst # kubisme|ekspresjonisme|dada
Følelser og sterke farger # ekspresjonisme # popkunst|kubisme|dada
Fart og maskiner # futurisme # surrealisme|dada|popkunst
Zürich 1916 # dada # popkunst|futurisme|pointillisme
Prikker som øyet blander # pointillisme # kubisme|dada|surrealisme
Ferdig ting som kunst # readymade # collage|fresko|relief
Skole for kunst og design # Bauhaus # dada|Louvre|De Stijl`
});

/* ============================== 16. GATEKUNST ============================== */
const LUKKET = "ABDOPQRØÅ4680".split(""), APEN = "CEFGHIJKLMNSTUVXYZ12357".split("");
const broQ = (r, n) => { const a = r.trekk(LUKKET, r.hel(2, 3)), b = r.trekk(APEN, 3); return { type: "flervalg", sp: "Du skal skjære tegn ut av en sjablong. Hvilke tegn må ha **broer**, fordi en løs bit ellers faller ut? Velg alle som passer.", riktige: a, feil: b, losning: `${og(a)} har et lukket hull. Biten i midten henger ikke fast i resten av sjablongen. En **bro** er en smal stripe som holder den på plass.`, hint: "Hvilke tegn har et hull der maling ikke skal slippe gjennom?" }; };
const rutenettQ = (r, n) => { const rt = r.av([2, 3, 4, 5]), k = r.av([5, 8, 10, 12, 15, 20]), v = r.hel(0, 2), a = rt * r.av([6, 8, 10, 12]); if (v === 0) return { type: "tall", sp: `Skissen har rutenett med ruter på **${rt} cm**. Veggmaleriet skal bli **${k} ganger** så stort. Hvor store ruter tegner dere på veggen?`, svar: rt * k, enhet: "cm", losning: `${rt} · ${k} = **${rt * k} cm**. Tegn så av det som er i hver rute. Da stemmer proporsjonene selv om dere står tett på.`, hint: "Hver rute forstørres like mye som hele bildet." }; if (v === 1) return { type: "tall", sp: `Skissen er **${a} cm bred**, og veggen er **${tall(a * k / 100)} m bred**. Hvor mange ganger forstørres den?`, svar: k, enhet: "ganger", losning: `${tall(a * k / 100)} m = ${a * k} cm, og ${a * k} : ${a} = **${k}**. Høyden må forstørres like mye.`, hint: "Gjør om til samme enhet først." }; const h = rt * r.av([4, 5, 6]); return { type: "tall", sp: `En skisse på **${h} cm x ${a} cm** (høyde x bredde) skal forstørres **${k} ganger**. Hvor høyt blir maleriet, i **meter**?`, svar: h * k / 100, enhet: "m", losning: `${h} · ${k} = ${h * k} cm = **${tall(h * k / 100)} m**.`, hint: "Regn i centimeter, og gjør om til slutt." }; };
const malingQ = (r, n) => { const b = r.hel(3, 9), h = r.av([2, 3]), s = r.av([1, 2]), d = r.av([6, 8, 10]), l = Math.ceil(b * h * s / d); return { type: "tall", sp: `Veggen er **${b} m x ${h} m** og skal ha **${s} strøk** grunning. Én liter dekker **${d} m²**. Hvor mange hele literspann må dere kjøpe?`, svar: l, enhet: "spann", losning: `${b} · ${h} = ${b * h} m².${s > 1 ? ` Med ${s} strøk blir det ${b * h * s} m².` : ""} ${b * h * s} : ${d} = ${tall(runde(b * h * s / d, 2))}, så dere må kjøpe **${l} spann**. Grunningen må rundes opp, ellers mangler det maling.`, hint: "Regn ut arealet, gang med antall strøk, og del på det én liter dekker." }; };
Object.assign(FIG, { vegg: () => F.gatekunst({}), halvvegg: () => F.gatekunst({ ferdig: .4 }), stenc: () => F.teknikk("sjablong", 2, { alt: "En hånd som bruker en sjablong" }), plakatgate: () => verk("revue_blanche", { maks: 230 }) });
lag({
  id: "kh8-gatekunst", kap: "Trykk og kunst", navn: "Gatekunst", ikon: "▤", om: "Kunst ute blant folk: teknikk, budskap og lov.",
  forklar: () => [
    { t: "En gavlvegg møter flere mennesker på en uke enn mange utstillinger. Ingen trenger billett, og ingen har bedt om å se den.\n\nDet gjør **gatekunst** spennende, og det er også derfor folk er uenige om den.", f: F.gatekunst({}) },
    { t: "Graffitikulturen vokste fram i New York på 1960- til 1980-tallet, med navn og store bokstaver. I dag er gatekunst mye mer: veggmalerier, sjablonger, plakater, mosaikk, skulptur og strikk rundt lyktestolper.", f: F.tabell([["Ord", "Betyr"], ["tagg", "en signatur med tusj eller spray"], ["piece", "stort, gjennomarbeidet bokstavbilde"], ["sjablong", "mal som gir samme bilde hver gang"], ["veggmaleri", "stort bilde, ofte bestilt"]]) },
    { t: "En **sjablong** er rask å bruke og kan gjentas. Kunstneren Banksy er kjent for den teknikken. Biter inne i en form må ha **broer**, ellers faller de ut. Tenk på O-en: Uten bro blir den bare en rund flekk.", f: F.teknikkark("sjablong") },
    { t: "**Loven:** Å male på andres ting uten ja fra eieren er **skadeverk**, selv om bildet er fint. Det kan gi bot, og i alvorlige tilfeller fengsel.\n\nLovlig er å spørre eieren, å bruke en lovlig vegg eller å male på papir og plater.", f: F.gatekunst({ ferdig: .4 }) },
    { t: "**Fra skisse til vegg:** Tegn ruter over skissen, og tegn like mange ruter på veggen, bare større. Kopier én rute om gangen. Slik kan ti elever male samtidig og likevel få et bilde som henger sammen.", f: F.monsterrute(["hhoohh", "hoooho", "ooooho", "hooooh", "hhohhh"], { maks: 200 }) },
    { t: "Et bilde ute skal leses av folk i fart. Bruk ett motiv, sterk kontrast og få farger. Tenk på **stedet**: Hvem går forbi, hva har skjedd der, og hva ser man bak?\n\nMye gatekunst er **samfunnskritikk**. Den viser noe som burde vært annerledes, gjerne med humor.", f: rad([[F.plakat("rydding", "god"), "ett blikkfang"], [F.plakat("rydding", "rotete"), "alt på en gang"]], 150) },
    { t: "**Prøv selv (45 minutter):** Skjær en sjablong i kartong med to broer. Stupp på maling med nesten tørr svamp på papir, tre ganger. Skal dere bruke spray, gjør dere det ute, sammen med en voksen, og med lov fra den som eier flaten.\n\n**Slik vet du at det virker:** Kantene er skarpe, og en som ser bildet på fem meters avstand i to sekunder, kan si hva det forestiller.", f: F.teknikk("sjablong", 3) }
  ],
  V: { Q: 5.4, S: 2 }, X: [[1.8, 1, 4, broQ], [1.6, 2, 5, rutenettQ], [1.2, 3, 5, malingQ]],
  T: `2 # Tegn en sjablong av et enkelt motiv, for eksempel en fugl eller en nøkkel. # Alle løse biter har en bro|Motivet er bare i to toner|Broene ser ut som en del av motivet # Skraver det som skal skjæres bort. Da ser du hva som faller ut. # # kvadrat
4 # Skisser et veggmaleri til et sted i nærmiljøet, for eksempel en undergang. # Motivet har noe med stedet å gjøre|Du ser hva som er blikkfanget|Dører, vinduer eller rør er tegnet inn # Det som står på veggen fra før, kan bli en del av bildet. # # liggende`,
  Q: `1 # Hva må du ha før du maler på en vegg? # tillatelse fra eieren # en ferdig skisse i farger|minst tre hjelpere|egen signatur # Uten ja er det skadeverk, uansett hvor fint det blir. # Hvem bestemmer over veggen?
1 # Hva er en **sjablong**? # en mal med hull som farge går gjennom # en liten skisse med tall på|en pensel med kort bust|en signatur i tusj # Den kan brukes om og om igjen og gir samme form. # Hva skjer når du stupper maling over et utskåret hjerte?
1 # Hvor vokste graffitikulturen fram på 1960- til 1980-tallet? # New York # Roma|Beijing|Reykjavik # Unge skrev navnene sine på vegger og tog. Derfra spredte det seg til hele verden. # Tenk på undergrunnsbanen i en amerikansk storby.
1 # Hva skiller et veggmaleri ute fra et maleri på museum? # Alle som går forbi, kan se det. # Det må være tegnet med tusj.|Det har alltid bokstaver i seg.|Det kan ikke være bestilt av noen. # Publikum har ikke valgt å komme. Det gir både muligheter og ansvar. # Hvem ser det?
2 # Hva er vanlig på en god sjablong? # få former og tydelige kanter # mange tynne, løse streker|myke overganger mellom toner|fotografiske detaljer # Maling slipper enten gjennom eller ikke. Derfor er det to toner, og formene må tåle å forenkles. # Kan et hull gi en mellomtone?
2 # Malingen renner inn under sjablongen. Hva hjelper? # mindre maling på svampen # mer vann i malingen|tynnere papir under|å dra svampen sidelengs # Stupp rett ned med nesten tørr svamp, og hold sjablongen flatt. # Hvorfor renner noe?
2 # Hva er en **tagg**? # en signatur # et stort landskap|et skilt med regler|en sjablong i flere lag # Den er laget raskt, ofte med tusj eller spray. Taggen viser hvem, ikke hva. # Hva skriver man helst med tusj på et sekund?
2 # Hvor skal spraymaling brukes? # ute, sammen med en voksen # i klasserommet med lukket dør|på et bad uten vindu|i nærheten av åpen ild # Dampen er skadelig å puste inn, og boksene kan være brannfarlige. # Hva trenger du mye av når noe damper?
3 # Det står «lovlig vegg» på skiltet. Hva kan du **ikke** regne med likevel? # at bildet får stå i fred lenge # at det er lov å male der|at andre også vil male der|at folk ser det du lager # På en lovlig vegg maler man ofte over hverandre. Ta et bilde når du er ferdig. # Hvem andre bruker veggen? # vegg
3 # Hvorfor må O-en i en sjablong ha en **bro**? # Midten henger ellers ikke fast. # Malingen tørker raskere.|O-en blir ellers speilvendt.|Bokstaven blir lettere å lese på skrå. # Uten bro får du en fylt sirkel. # Skjær ut en O i tankene. Hva skjer med det runde i midten?
3 # Kommunen bestiller et veggmaleri av en kunstner. Er det fortsatt gatekunst? # ja, mye gatekunst er bestilt og lovlig # nei, gatekunst må være ulovlig|nei, kommunen eier bare skilt|ja, men bare hvis det er bokstaver # Gatekunst handler om at verket er ute blant folk, ikke om det er ulovlig. # Er det stedet eller loven som avgjør?
3 # Plakaten til Toulouse-Lautrec hang ute i Paris i 1895. Hvilke grep har den til felles med et godt veggmaleri i dag? # store flater, få farger og ett tydelig blikkfang # små bokstaver, mange detaljer og lyse toner|dyp perspektivtegning og mange personer|tynne streker og mye tom, hvit bakgrunn # Begge skal fange blikket til folk som er på vei et annet sted. # Hvor lang tid har den som går forbi? # plakatgate
4 # Du fotograferer et veggmaleri som står fast på en offentlig plass, og bildet er det du vil **selge** som postkort. Hva sier loven? # Du kan ikke tjene penger når verket er hovedmotivet. # Du kan gjøre hva du vil, siden verket er ute.|Du kan ikke ta bilde av det i det hele tatt.|Du kan selge det så lenge himmelen er med. # Kunst som står varig ute, kan avbildes. Men er verket hovedmotivet, kan du ikke bruke bildet til å tjene penger. # Er det å ta bilde det samme som å selge?
4 # Noen har malt et bilde uten lov på et gammelt naust. Mange synes det er fint. Hva stemmer? # Det kan være kunst og skadeverk på en gang. # Når mange liker det, er det lovlig.|Når det er ulovlig, kan det ikke være kunst.|Eieren har ikke lov til å fjerne det. # Om noe er kunst, og om noe er lov, er to ulike spørsmål. # Er det én eller to ting vi spør om?
4 # Et veggmaleri viser en fiskehandler som drev butikk i gata i femti år. Hva er en god beskrivelse av bildet? # Det er knyttet til stedet og historien der. # Det kunne stått hvor som helst uten forskjell.|Det er reklame for en ny butikk.|Det er en readymade. # Et stedsspesifikt verk får mening av hvor det er. # Hva ville skjedd om bildet ble flyttet til en annen by?
4 # Dere er ti som skal male samme vegg. Hvordan sikrer dere at bildet henger sammen? # rutenett og avtalte farger # alle begynner i midten samtidig|hver person velger motiv på egen hånd|den raskeste maler alt til slutt # Rutenettet holder proporsjonene, og nummererte spann holder fargene like. # Hva må være likt for alle?
2 # Hva er **samfunnskritikk** i et bilde? # Bildet viser noe som burde vært annerledes. # Bildet får dårlig omtale i avisa.|Bildet er malt av mange sammen.|Bildet henger på et rådhus. # Kunst kan få folk til å se et problem de ellers går forbi. Gatekunst brukes ofte slik. # Hva er det bildet er kritisk til?
3 # Christian Krohg malte en brødkø i 1880-årene. Hvilket grep gjør at vi legger merke til **nøden**? # Hendene strekker seg mot det ene brødet. # Fargene er lyse og festlige.|Alle ser på oss og smiler.|Gata er full av varer. # Bildet er tre meter høyt, så folk ble nesten like store som i virkeligheten. Krohg ville at de som hadde det godt, skulle se dette. # Hvor går alle blikkene og armene? # a:kampen
5 # Du vil lage et bilde som sier fra om plast i havet. Hva gjør budskapet **sterkest**? # et uventet motiv som viser følgen # en lang tekst med alle tallene|mange små motiver uten sammenheng|et skilt der det står at plast er dumt # Vis i stedet for å forklare. For eksempel en fisk som er tegnet av plastposer. # Hva stopper du opp for?
5 # Naboene er uenige om et forslag til veggmaleri. Hva er den beste måten å løse det på? # vise skisser og be om synspunkter før dere maler # male om natta, så ingen rekker å klage|la den som bor nærmest, bestemme alt|lage et motiv som ikke betyr noe for noen # Eieren må si ja, men de som ser bildet hver dag, bør bli hørt. Da varer det ofte lenger. # Når er det enklest å endre noe?
5 # En kjede bruker et kjent gatekunstverk i reklamen sin uten å spørre. Hva er problemet? # Kunstneren har opphavsrett, også når verket er ute. # Reklame må alltid males for hånd.|Verket er for stort til å brukes i reklame.|Gatekunst mister all rett når den er synlig. # Rettighetene følger den som laget det, uansett hvor det står. # Slutter noe å være ditt fordi andre kan se det?
5 # En by vasker bort all tagging samme dag. En annen by åpner lovlige vegger og kurs. Hva er mest rimelig å hevde? # Tiltakene bygger på ulike syn på hva som er problemet. # Det første tiltaket beviser at ingen liker gatekunst.|Det andre tiltaket gjør all tagging lovlig.|Bare det ene kan være lovlig for en kommune. # Det ene handler om å fjerne skader, det andre om å gi et sted å uttrykke seg. Byer kan gjøre begge deler. # Hva prøver hver av byene å oppnå?
5 # Et bilde fra gata skjæres ut av muren og selges på auksjon. Hva går tapt? # sammenhengen med stedet og dem som gikk forbi # fargene, fordi de blir hvite innendørs|signaturen, fordi den må fjernes ved salg|motivet, fordi mur ikke kan flyttes # Verket finnes fortsatt, men betyr noe annet når det henger hos en kjøper. # Hvem så det før, og hvem ser det nå?`,
  P: `1 # Du må spørre eieren før du maler på en vegg. # Fine bilder kan males hvor som helst.
1 # Gatekunst kan være skulptur og strikk. # Gatekunst er bare spraymaling.
2 # En sjablong kan brukes mange ganger. # En sjablong kan bare brukes én gang.
2 # Mye gatekunst er bestilt. # All gatekunst er ulovlig.
3 # En bro holder den løse biten på plass. # En bro gjør at malingen tørker raskere.
3 # Et rutenett hjelper deg å forstørre. # Et rutenett gjør at bildet alltid blir symmetrisk.
4 # Kunstneren har opphavsrett også ute. # Det som står ute, kan alle bruke fritt i reklame.
4 # Noe kan være både kunst og ulovlig. # Er noe ulovlig, kan det ikke være kunst.
5 # Stedet kan være en del av verket. # Et verk betyr det samme uansett hvor det står.
5 # Folk kan være uenige og likevel ha gode argumenter. # Den som ikke liker gatekunst, har misforstått.`,
  B: `1 # sjablong # mal med utskårne hull
1 # veggmaleri # stort bilde malt rett på en vegg
1 # tagg # signatur med tusj eller spray
2 # skadeverk # å ødelegge eller skitne til andres ting
2 # bro # smal stripe som holder en løs bit på plass
2 # skisse # utkast før man maler
3 # rutenett # hjelp til å forstørre en skisse
3 # grunning # første strøk som malingen fester til
3 # piece # stort og gjennomarbeidet bokstavbilde
4 # stedsspesifikk # laget for ett bestemt sted
4 # garnbombe # strikk som pynt på ting ute
5 # opphavsrett # retten til den som har laget et verk
5 # offentlig rom # steder alle kan bruke`,
  K: `1 # Hvordan bruker du en sjablong? # tegn motivet på kartong|skjær ut hullene|fest sjablongen flatt|stupp på maling|løft rett opp # # Malingen kommer sent.
3 # Fra idé til veggmaleri. Hva er rekkefølgen? # lag en skisse med rutenett|vis skissen til eieren og få ja|grunn veggen|tegn opp rutene|mal store flater|mal detaljer # # Hva må være på plass før noen tar i en pensel?`,
  Y: `1 # Uten [tillatelse|skisse] fra eieren er det [skadeverk|kunstverk] å male på en vegg. #
2 # En sjablong gir [skarpe|myke] kanter og [to|mange] toner. #
3 # Skissen forstørres ti ganger. Da blir en rute på 3 cm [30|13] cm på veggen, og bredden 40 cm blir [4|40] meter. #
4 # Et verk som er laget for ett bestemt sted, er [stedsspesifikt|symmetrisk]. Flyttes det, endres [betydningen|opphavsretten]. #
5 # Om noe er [lovlig|vakkert], kan avgjøres i loven. Om noe er [godt|lovlig], må vi diskutere. #`,
  S: [{ n: [1, 5], sp: "Lov, eller ikke lov uten å spørre?", k: ["Lov", "Må ha ja først"], hint: "Hvem eier flaten?", t: `0 # male på eget papir
0 # male på en vegg kommunen har satt av til graffiti
0 # tegne med kritt i din egen innkjørsel
0 # henge et bilde i ditt eget vindu
0 # fotografere et veggmaleri til albumet ditt
1 # male på veggen til skolen
1 # klistre et merke på et trafikkskilt
1 # tagge på et strømskap
1 # male på en undergang
1 # spraye på naboens garasje` }, { n: [3, 5], sp: "Handler spørsmålet om lov eller om kunst?", k: ["Lov", "Kunst"], t: `0 # Hvem eier veggen?
0 # Er det gitt tillatelse?
0 # Må skaden erstattes?
0 # Kan bildet brukes i reklame?
1 # Hva er blikkfanget?
1 # Hvordan virker fargene på stedet?
1 # Hva vil bildet si?
1 # Er komposisjonen i balanse?` }],
  rask: `Å male uten lov # skadeverk # opphavsrett|sitat|installasjon
Mal med hull # sjablong # valse|rakel|passmerke
Signatur med tusj # tagg # piece|bro|skisse
Holder midten av O-en # bro # kontur|rute|ramme
Trenger bro # B # L|T|M
Trenger ikke bro # K # D|O|P
Rute på 4 cm, 10 ganger større # 40 cm # 14 cm|400 cm|4 m
Laget for ett sted # stedsspesifikt # abstrakt|symmetrisk|figurativt
Strikk rundt en lyktestolpe # garnbombe # collage|mosaikk|relieff
Graffitikulturen vokste fram i # New York # Paris|Tokyo|Berlin`
});

/* ============================== 17. IDENTITET ============================== */
const speilbandQ = (r, n) => { const h = n < 4 ? 3 : 5, b = n < 4 ? 3 : 4, fs = n < 4 ? "rg" : "bgr", bunn = r.av(["h", "s"]), ha = Array.from({ length: h }, () => Array.from({ length: b }, () => r.sjanse(.45) ? bunn : r.av([...fs]))); ha[0][0] = fs[0]; ha[h - 1][b - 1] = fs[1]; ha[1][0] = bunn; if (ha.every(x => x.every(c => c === ha[0][0]))) ha[0][1] = fs[1]; const v = ha.map(x => x.join("")), hel = v.map(x => x + [...x].reverse().join("")); return { type: "monsterrute", sp: "Dette er utkastet til et vevd bånd. Fullfør høyre side så mønsteret blir **symmetrisk** om midtlinja.", svar: hel, start: v.map(x => x + ".".repeat(b)), akse: "loddrett", vev: true, losning: "Hver rute har en tvilling like langt fra midtlinja på den andre siden. Symmetri om en akse går igjen i tekstiler over hele verden, fordi vevstolen gjør det lett å gjenta.", hint: "Begynn ved midtlinja, og gå utover." }; };
const rapportQ = (r, n) => { const k = r.av([3, 4, 5, 6, 8, 12]), a = r.hel(6, 30), v = r.sjanse(.6); return v ? { type: "tall", sp: `Mønsteret på et bånd har en rapport på **${k} cm** (det som gjentas). Båndet skal bli **${k * a} cm** langt. Hvor mange ganger gjentas mønsteret?`, svar: a, enhet: "ganger", losning: `${k * a} : ${k} = **${a}**. Går det ikke opp, må du justere rapporten eller lengden, ellers blir mønsteret kuttet.`, hint: "Hvor mange rapporter får plass etter hverandre?" } : { type: "tall", sp: `Du vil ha **${a} hele gjentakelser** av et motiv som er **${k} cm** bredt. Hvor langt blir båndet?`, svar: k * a, enhet: "cm", losning: `${a} · ${k} = **${k * a} cm**. Legg til litt i hver ende til feste.`, hint: "Gang bredden på motivet med antallet." }; };
const bunadQ = (r, n) => { const kv = r.sjanse(.5), t = r.av([50, 100, 200, 300, 500, 1000]), p = kv ? 70 : 20; return { type: "tall", sp: kv ? `I Norge eier omtrent **70 %** av kvinnene en bunad. Hvor mange ville det vært i et utvalg på **${t} kvinner**, hvis utvalget er som landet?` : `I Norge eier litt over **20 %** av mennene en bunad. Regn med 20 %. Hvor mange blir det av **${t} menn**?`, svar: t * p / 100, enhet: kv ? "kvinner" : "menn", losning: `${t} · 0,${p / 10} = **${t * p / 100}**. Tallet er et anslag. En gruppe i én bygd kan være helt annerledes enn hele landet.`, hint: `${p} % er det samme som 0,${p / 10}.` }; };
const GJ = [["solje", "sølv", "En sølje er en brystnål av sølv."], ["selbuvott", "ull", "Selbuvotter er strikket av ull."], ["guksi", "tre", "En guksi (nordsamisk) er en kopp som skjæres av en utvekst på bjørk."], ["komager", "skinn", "Kommager er sko av hårløst reinskinn. Båndene er vevd."], ["neverkont", "bjørkebark", "En neverkont er flettet av never, barken på bjørka."]];
const gjenQ = (r, n) => { const [id, m, om] = r.av(GJ); return { type: "valg", sp: "Hva er dette laget av?", fig: F.gjenstand(id, { b: 200 }), svar: m, feil: r.trekk(GJ.filter(x => x[0] !== id).map(x => x[1]), 3), losning: `${om} Materialet forteller hva folk hadde rundt seg.`, hint: "Tenk på hvor tingen brukes, og hva den må tåle." }; };
Object.assign(FIG, { bunader: () => rad([[F.drakt("beltestakk", { b: 110 }), "A"], [F.drakt("nordland", { b: 110 }), "B"]], 130), piktogram: () => rad([["rullestol"], ["ut"], ["heis"]].map(([p]) => [F.piktogram(p)]), 90), soljeverk: () => verk("solje", { maks: 260 }), hovding: () => verk("navajo"), rust: () => verk("rustning", { maks: 230 }), tug: () => verk("tughra", { maks: 260 }) });
lag({
  id: "kh8-identitet", kap: "Kultur og sted", navn: "Klær, merker og identitet", ikon: "❖", om: "Hva klær, mønster og merker forteller, og om hvem.",
  forklar: () => [
    { t: "Du leser klær hver dag. En drakt, en lue eller et merke kan si hvor noen hører til, hva de jobber med, hva de tror på eller hvilken musikk de liker.\n\nMen du kan lese feil. **Identitet** er mer enn det som synes, og folk bestemmer selv hva deres egne klær betyr.", f: rad([["beltestakk", "Øst-Telemark"], ["kautokeino", "Guovdageaidnu"], ["kente", "Ghana og Togo"], ["salwar", "Sør-Asia"]].map(([d, t]) => [F.drakt(d, { b: 90 }), t]), 105) },
    { t: "En **bunad** er en festdrakt som bygger på gamle folkedrakter. Det finnes ca. 450 ulike. Noen har vært i bruk hele tiden, andre er tegnet på nytt, som Nordlandsbunaden fra 1928. Tradisjoner blir altså også **laget**. Bunaden kom på UNESCOs liste i 2024.", f: F.drakt("nordland", { b: 150 }) },
    { t: "Den samiske kofta heter **gákti** på nordsamisk, **gáppte** på lulesamisk og **gapta** eller gaeptie på sørsamisk. Snitt, farger og bånd viser hvor man hører til. Den lages og brukes i dag, og den er ikke et kostyme. Mange steder ble den borte da staten ville gjøre samer norske. Nå tar folk den i bruk igjen.", f: F.drakt("karasjok", { b: 150 }) },
    { t: "Mønstre reiser. Dette teppet er vevd av en kvinne i dinéfolket i Nord-Amerika. Ledere i andre folk ville også ha slike. Å bli **inspirert** er noe annet enn å ta noe som ikke er ditt.", f: F.kunstverk("navajo", { tittel: true }) },
    { t: "Før du bruker noe fra en annen kultur, spør:\n1. Hvem har laget det?\n2. Er det hellig, eller hører det til en slekt?\n3. Har vi spurt?\n4. Sier vi hvor det kommer fra?\n5. Lager vi noe eget?" },
    { t: "Et **merke** er identitet i ett tegn. Sultanen Süleyman hadde en **tughra**, et navnetegn formet som et bilde. Sámi Duodji er et merke som viser at noe er samisk håndverk, laget av en same. En **logo** står for en virksomhet. Et **piktogram** skal forstås uten ord.", f: F.kunstverk("tughra", { tittel: true }) },
    { t: "Et godt merke er enkelt, virker i svart-hvitt og kan leses når det er like lite som en negl. Begynn alltid uten farge. Da ser du om formen er sterk nok alene.", f: FIG.piktogram() },
    { t: "**Prøv selv (40 minutter):** Lag et merke for et fellesskap du er med i. Skriv tre ord som passer, skisser ti små forslag, og velg ett. Bruk høyst to farger, og ingen tegn som tilhører andre.\n\n**Slik vet du at det virker:** Tegn det 1 cm stort. En som ikke har sett det før, skal kunne tegne det etter hukommelsen.", f: F.monsterrute(["hhbbhh", "hbggbh", "bgbbgb", "hbggbh", "hhbbhh"], { maks: 150 }) }
  ],
  N: [{ b: 130, f: (id, b) => F.drakt(id, { b: b || 150, alt: "En person i en drakt" }), navn: "Hvilket plagg er dette?", vis: x => `Hvilken tegning viser **${x}**?`, om: "Hvilken beskrivelse passer til plagget?", hva: "Hvilket plagg beskrives her?", l: `1 # kimono # en kimono # rette stoffbaner som legges med venstre side over høyre og holdes av et bredt belte
1 # sari # en sari # ett langt stykke stoff som brettes og dreres rundt kroppen
1 # kilt # en kilt # et foldet skjørt i rutet ullstoff, tartan
1 # karasjok # en gákti # en samisk kofte der snitt og bånd viser hvor man hører til
2 # kente # kente # smale vevde bånd fra Ghana og Togo, sydd sammen til et stort stoff # sari
2 # beltestakk # en beltestakk # en bunad fra Øst-Telemark med vevd belte flere ganger rundt livet
2 # salwar # en salwar kameez # vid bukse og lang tunika, ofte med et sjal` }],
  V: { N: 1.8, Q: 4.8 }, X: [[1.5, 1, 5, speilbandQ], [1.1, 2, 4, rapportQ], [.8, 3, 4, bunadQ], [1, 1, 3, gjenQ]],
  T: `2 # Lag en bord til et belte med ditt eget motiv, som gjentas minst fire ganger. # Avstanden mellom motivene er lik|Motivet er ditt eget|Mønsteret går helt ut til kanten # Begynn med en enkel form, for eksempel et blad, en bølge eller et trinn. # # liggende
4 # Tegn en logo til et tenkt lag eller en klubb, bare i svart. # Den er bygd av få former|Den virker uten tekst|Den tåler å bli svært liten # Fyll flatene helt. Tynne streker forsvinner når merket blir lite. # # kvadrat`,
  Q: `1 # Hva er en **bunad**? # en festdrakt som bygger på folkedrakter # en uniform for soldater|et arbeidsplagg fra steinalderen|et plagg som er likt i hele landet # Det finnes ca. 450 ulike, og de hører til forskjellige steder. # Når ser du mange av dem på en gang?
1 # Hva heter den samiske kofta på **nordsamisk**? # gákti # guksi|lavvo|joik # På lulesamisk heter den gáppte og på sørsamisk gapta. # Guksi er en kopp.
1 # Hva er en **logo**? # et tegn som står for en virksomhet # en tegning som viser veien ut|et mønster som gjentas i det uendelige|et stempel som betyr at noe er gratis # Den skal være enkel å kjenne igjen. # Hva ser du på skilt over butikker?
1 # Hva skal et **piktogram** gjøre? # gi en beskjed uten ord # vise hvem som har laget en ting|pynte en tom vegg|fortelle en lang historie # Derfor brukes det på flyplasser, der folk snakker mange språk. # Hva ser du på en toalettdør?
2 # Hva kan gákti fortelle om den som bærer den? # hvor man hører til # hvor gammelt stoffet er|hvor mye den har kostet|hvilken skole man går på # Snitt, farger og bånd varierer fra område til område. Noen steder kan den også vise slekt. # Hvorfor er ikke alle like?
2 # Nordlandsbunaden ble tegnet i 1928. Hva viser det? # Tradisjoner kan også bli laget på nytt. # Den er ikke en ekte bunad.|Folk i Nordland hadde ikke klær før 1928.|Alle bunader er fra samme år. # Bunader kan være i bruk hele veien, rekonstruert eller tegnet på nytt. Alle måtene er brukt. # Er en skikk alltid like gammel som den ser ut?
2 # Hva viser merket **Sámi Duodji**? # at håndverket er laget av en same # at varen er laget på fabrikk|at tingen er mer enn hundre år|at mønsteret kan kopieres fritt # Det hjelper kjøperen å skille ekte duodji fra kopier. # Duodji er nordsamisk for noe man lager.
2 # Hvorfor går de samme mønstrene igjen i mange vevde tekstiler? # Vevingen gir lett rette linjer og trapper. # Alle vevere har lært av samme person.|Det var forbudt å veve sirkler.|Garn finnes bare i firkanter. # Tråder krysser hverandre rett opp og ned. Derfor blir skrå linjer til små trinn. # Hvordan ligger trådene i en vev?
3 # A er fra Øst-Telemark og B fra Nordland. Hvilken del av A er tydeligst **vevd**? # beltet # skjorta|skoene|søljen # Beltet surres flere ganger rundt livet og har gitt beltestakken navn. # Hvilken del har stripete mønster rundt livet? # bunader
3 # Teppet er vevd av en kvinne i dinéfolket. Hvorfor er mønsteret delt i **hjørnene**? # Det blir helt når teppet legges rundt kroppen. # Veveren gikk tom for garn i hjørnene.|Teppet er klippet av et større stykke.|Hjørnene er slitt bort med tiden. # Teppet ble båret over skuldrene. Hjørnene møtes foran, og formen passer sammen. # Hvor møtes kantene når du tar et teppe rundt deg? # hovding
3 # Tughraen er et navn formet som et bilde. Hva i dag ligner mest på den i bruk? # en underskrift og et segl i ett # et portrett til et pass|en overskrift i en avis|et mønster på tapet # Den sto øverst på viktige brev og viste at de kom fra sultanen. # Hva viser at et brev er ekte? # tug
3 # En skoleklasse vil lage kopier av en bestemt gákti til karneval. Hva er det beste rådet? # Lag noe eget. Gákti er ikke et kostyme. # Bruk andre farger, så er det i orden.|Lag bare lua, for den betyr ingenting.|Spør læreren om det er pent nok sydd. # Plagget er levende identitet for mange. Dere kan lære om det og bruke teknikker med egne mønstre. # Hva er det for den som bruker den til vanlig?
4 # Rustningen er laget av små plater som er knyttet sammen med silkesnorer. Hva kan den fortelle **i tillegg** til at den beskyttet? # at eieren hadde rang og råd # at den ble sydd på maskin|at eieren var kunstner|at silke er hardere enn jern # Lakk, silke og nøyaktig arbeid var kostbart. Plagg kan verne og vise fram samtidig. # Hvem kunne få laget noe slikt? # rust
4 # En skole innfører lik genser til alle. Hvilken påstand er mest gjennomtenkt? # Den kan skape fellesskap, men dempe egne uttrykk. # Den gjør at alle elever blir like som personer.|Den har ingen virkning på hvordan folk oppfører seg.|Den gjør at ingen lenger har en identitet. # Uniformer viser «vi», og kan gjøre det vanskeligere å vise «jeg». # Hva vinner man, og hva mister man?
4 # Ett og samme plagg kan bety tro for én, familie for en annen og mote for en tredje. Hva bør du gjøre før du sier hva det betyr? # spørre den som har det på # sjekke hvor plagget er kjøpt|gå ut fra det som er vanligst|se om andre har det samme # Du kan se plagget, men ikke meningen. # Hvem vet mest om hvorfor?
4 # Hva er en **stereotypi**? # en forenklet forestilling om hvordan alle i en gruppe er # en drakt som brukes i hele verden|et mønster som er likt på begge sider|en logo med bare to farger # Tegninger av folk i «typiske» drakter kan gjøre at vi glemmer at de fleste går i helt vanlige hverdagsklær. # Tenk på ordet «alle».
5 # Et motehus selger jakker med et mønster som tilhører et lite folk, uten å spørre eller nevne dem. Hva er kjernen i kritikken? # De tjener på andres arbeid uten å spørre. # Mønsteret er for gammelt til å brukes på jakker.|Ingen har lov til å la seg inspirere av andre.|Jakkene er laget av feil materiale. # Dette omtales ofte som kulturell appropriering. Å spørre, betale og oppgi opphav er noe annet. # Hvem bestemmer, og hvem får pengene?
5 # Logoen din er fin i farger, men blir en grå flekk i svart-hvitt. Hva bør du endre? # forskjellen i lyshet og formen # antallet ord i navnet|mønsteret i bakgrunnen|størrelsen på papiret # Et merke skal kunne stemples, broderes og skrives ut uten farge. # Hva er igjen når fargetonen er borte?
5 # Hvorfor kan det være sårt når noen bruker en gákti som utkledning? # Mange fikk ikke vise at de var samer. # Stoffet tåler ikke å bli brukt inne.|Den er bare laget for museer.|Fargene er forbudt i noen land. # Under fornorskingen ble språk og klær gjort til noe å skamme seg over. Da betyr det mye å bære den selv. # Hva skjedde med samisk språk i skolen før?
5 # Klær laget i dag kan havne på museum om hundre år. Hva må følge med for at de skal fortelle noe om **identitet**? # hvem som brukte dem, når og hvorfor # kvittering, vaskemerke og størrelse|en kopi i et annet stoff|et dyrt navn på innsiden # Tingen alene viser form og materiale. Historien må noen skrive ned. # Hva kan du ikke se på en genser?`,
  P: `1 # En bunad kan være tegnet på nytt i nyere tid. # Alle bunader er helt uendret fra vikingtiden.
1 # Gákti brukes i dag. # Gákti finnes bare på museum.
2 # Et piktogram skal forstås uten ord. # Et piktogram må ha tekst under for å virke.
2 # Et merke bør virke i svart-hvitt. # En logo trenger mange farger for å huskes.
3 # Folk bestemmer selv hva klærne deres betyr. # Du kan alltid se hvem noen er på klærne.
3 # Å oppgi hvor noe kommer fra, viser respekt. # Det spiller ingen rolle hvor et mønster kommer fra.
4 # Tradisjoner forandrer seg. # En tradisjon slutter å være ekte når den endres.
4 # Du kan bruke en teknikk med ditt eget mønster. # Lærer du en teknikk, må du kopiere mønsteret også.
5 # Inspirasjon og kopiering er ikke det samme. # Det er umulig å la seg inspirere uten å stjele.
5 # Samme tegn kan bety ulike ting ulike steder. # Et symbol har den samme betydningen overalt.`,
  B: `1 # bunad # festdrakt som bygger på folkedrakter
1 # gákti # samisk kofte på nordsamisk
1 # logo # tegn som står for en virksomhet
2 # piktogram # enkel tegning som gir beskjed uten ord
2 # duodji # samisk håndverk og kunsthåndverk
2 # uniform # like klær som viser en gruppe eller et yrke
3 # symbol # tegn som står for noe annet enn seg selv
3 # tartan # rutemønster som ofte knyttes til en klan
3 # rapport # den delen av et mønster som gjentas
4 # stereotypi # forenklet bilde av alle i en gruppe
4 # fornorsking # da samer og kvener skulle gjøres norske
5 # kulturell appropriering # å ta fra andres kultur på en urettmessig måte
5 # immateriell kulturarv # kunnskap og skikker som føres videre`,
  K: `2 # Hvordan utvikler du et merke? # finn ut hva det skal stå for|lag mange små skisser|velg den tydeligste|tegn den rent i svart|prøv den i liten størrelse # # Farge kan vente.
4 # Du vil bruke et mønster fra en annen kultur. Hva er en god rekkefølge? # finn ut hvem mønsteret tilhører|spør dem hva det betyr, og om lov|lag din egen utforming|skriv på verket hvor ideen kom fra # # Undersøk før du tegner.`,
  Y: `1 # Kofta heter [gákti|gáppte] på nordsamisk og [gáppte|gákti] på lulesamisk. #
2 # En [logo|bunad] står for en virksomhet, og et [piktogram|segl] viser en beskjed. #
3 # En [uniform|festdrakt] viser gruppen, og kan gjøre det [vanskeligere|lettere] å vise sin egen stil. #
4 # Et mønster kan være [inspirert av|kopiert fra] et annet når du lager en ny [utforming|størrelse]. #
5 # En [stereotypi|tradisjon] sier at alle i en gruppe er like. En [tradisjon|stereotypi] føres videre og kan endre seg. #`,
  S: [{ n: [1, 3], sp: "Er det en logo eller et piktogram?", k: ["Logo", "Piktogram"], hint: "Forteller tegnet hvem, eller hva du skal gjøre?", t: `0 # merket til et idrettslag
0 # tegnet på emballasjen til en melkeprodusent
0 # merket foran på en bil
0 # tegnet til et band på en plakat
1 # nødutgang
1 # heis
1 # røyking forbudt
1 # rullestoltoalett
1 # drikkevann` }, { n: [3, 5], sp: "Er det inspirasjon eller problematisk lån?", k: ["Inspirasjon", "Problematisk"], hint: "Er det spurt, oppgitt og laget noe eget?", t: `0 # lære å flette bånd og lage eget mønster
0 # spørre en duojár om råd og oppgi hvem det var
0 # samarbeide med veveren og dele inntekten
0 # studere et mønster og tegne noe nytt
1 # selge kopier som ekte håndverk
1 # bruke et hellig tegn som pynt
1 # bruke noens festdrakt som kostyme
1 # fjerne navnet på den som laget mønsteret` }],
  rask: `Samisk kofte på nordsamisk # gákti # guksi|komse|árran
Tegn for en virksomhet # logo # piktogram|rapport|bord
Beskjed uten ord # piktogram # logo|initial|segl
Skjørt i tartan # kilt # sari|kimono|poncho
Ett langt stykke stoff # sari # kimono|kilt|bunad
Bredt belte til kimono # obi # tartan|sølje|kente
Vevde bånd fra Ghana # kente # tartan|åkle|obi
Samisk håndverk # duodji # tughra|obi|kente
Del av mønster som gjentas # rapport # akse|kontur|refleks
Like klær i et yrke # uniform # bunad|kostyme|mote`
});

/* ============================== 18. BYGGESKIKK ============================== */
const omfarQ = (r, n) => { const d = r.av([15, 20, 25]), k = r.hel(8, 14), v = r.sjanse(.5); return v ? { type: "tall", sp: `En laftet vegg skal bli **${tall(d * k / 100)} m** høy. Hver stokk er **${d} cm** høy når den ligger på plass. Hvor mange **omfar** (runder med stokker) trengs?`, svar: k, enhet: "omfar", losning: `${tall(d * k / 100)} m = ${d * k} cm, og ${d * k} : ${d} = **${k} omfar**. Tykke stokker gir færre omfar og mindre arbeid.`, hint: "Regn om veggen til centimeter." } : { type: "tall", sp: `En tømmervegg har **${k} omfar**, og hver stokk bygger **${d} cm**. Hvor høy er veggen, i **meter**?`, svar: d * k / 100, enhet: "m", losning: `${k} · ${d} = ${d * k} cm = **${tall(d * k / 100)} m**. I virkeligheten synker veggen litt når tømmeret tørker.`, hint: "Regn i centimeter først, og gjør om." }; };
const takQ = (r, n) => { const l = r.hel(6, 12), s = r.av([3, 4, 5]), v = r.av([1, 2]); return v === 1 ? { type: "tall", sp: `Et saltak har to like sider. Hver side er **${l} m lang** og **${s} m** fra møne til takskjegg. Hvor mange kvadratmeter **torv** trengs det til ett lag?`, svar: 2 * l * s, enhet: "m²", hvis: { [String(l * s)]: "Det er bare den ene siden av taket." }, losning: `Én side: ${l} · ${s} = ${l * s} m². To sider: **${2 * l * s} m²**. Under torva ligger never, som er det som holder vannet ute.`, hint: "Hvor mange sider har taket?" } : { type: "tall", sp: `Et tykt lag våt torv kan veie rundt **250 kg per m²**. Hvor mange **tonn** ligger på et tak på **${2 * l * s} m²**?`, svar: 2 * l * s * 250 / 1000, enhet: "tonn", losning: `${2 * l * s} · 250 = ${tall(2 * l * s * 250)} kg = **${tall(2 * l * s * 250 / 1000)} tonn**. Vekten presser stokkene tett sammen, men taket må bæres av kraftige åser.`, hint: "1 tonn er 1000 kg." }; };
const bevartQ = (r, n) => taloppg(r, "Det har vært **minst 750** stavkirker i Norge. **28** er bevart. Omtrent hvor stor del er det?", 4, [15, 28, 40, 8, 27], "%", { losning: "28 : 750 ≈ 0,037, altså **ca. 4 %**. Resten råtnet, brant eller ble revet da folk trengte større kirker.", hint: "Del 28 på 750, og gang med 100." });
const langQ = (r, n) => { const a = r.av([10, 16, 20, 40]); return { type: "tall", sp: `Høvdinghuset på Borg i Lofoten var ca. **80 m** langt. Hvor mange ganger så langt var det som et hus på **${a} m**?`, svar: 80 / a, enhet: "ganger", losning: `80 : ${a} = **${tall(80 / a)}**. Vanlige langhus var ofte 15 til 30 meter. Størrelsen viste makt.`, hint: "Del det lange på det korte." }; };
const HVORFOR = [["lavvo", "Lett å ta ned og flytte med.", "Mange var på flyttefot med reinen."], ["gamme", "Torva holder på varmen.", "Klimaet var kaldt, og torv og bjørk fantes rett ved."], ["stabbur", "Mus og fukt kommer ikke til maten.", "Huset står på stolper med heller."], ["rorbu", "Båten kan legge til rett ved døra.", "Huset står på påler i fjæra."], ["bryggegard", "Mange får plass ved kaia.", "Husene er smale og har gavlen mot havna."], ["funkishus", "Lys og funksjon går foran pynt.", "Flatene er glatte, og vinduene er store."], ["lave", "Høyet kan kjøres rett inn øverst.", "Låvebrua fører opp, og høyet slippes ned til dyra."], ["naust", "Båten kan dras rett inn.", "Den brede døra vender mot vannet."]];
const hvorforQ = (r, n) => { const [id, sv, om] = r.av(HVORFOR), a = r.trekk(HVORFOR.filter(x => x[0] !== id && !(/naust|stabbur/.test(id) && x[0] === "gamme") && !(id === "rorbu" && /naust|bryggegard/.test(x[0])) && !(id === "naust" && /rorbu|bryggegard/.test(x[0])) && !(id === "bryggegard" && /naust|rorbu/.test(x[0]))), 3); return { type: "valg", sp: "Hvilken fordel har formen på dette bygget?", fig: F.bygg(id, { b: 260, alt: "Tegning av et bygg" }), svar: sv, feil: a.map(x => x[1]), losning: `Dette er ${F.BYGG[id].navn}. ${om}`, hint: "Hva skulle huset brukes til, og hvor sto det?" }; };
Object.assign(FIG, { stav2: () => verk("borgund", { maks: 250 }), dom: () => verk("nidaros", { maks: 280 }), roros2: () => verk("roros"), nov: () => F.bilde("lafteknute"), gam: () => F.bygg("gamme", { b: 250, alt: "Tegning av et bygg" }) });
lag({
  id: "kh8-byggeskikk", kap: "Kultur og sted", navn: "Byggeskikk", ikon: "⌂", om: "Hvorfor husene ble som de ble, fra Sápmi til Sørlandet.",
  forklar: () => [
    { t: "Et gammelt hus er et svar på tre spørsmål:\n1. Hva fantes av **materialer** her?\n2. Hvordan var **været**?\n3. Hva skulle huset **brukes** til?\n\nPrøv selv: Hvorfor er en rorbu bygd på påler, og en gamme dekket av torv?", f: rad([[F.bygg("rorbu", { b: 140 }), "rorbu"], [F.bygg("gamme", { b: 140 }), "gamme"]], 150) },
    { t: "**Gammen** (nordsamisk *goahti*) har buede bjørkestammer, never og torv. Neveren stenger vannet ute, og torva holder på varmen. Midt på gulvet er ildstedet, *árran*. Trykk på delene.", f: F.bilde("snitt_gamme", { utforsk: true }) },
    { t: "I innlandet var det skog. Der ble husene **laftet**: tømmer på tømmer, låst sammen i hjørnene, som heter **nov**. Én runde med stokker heter et **omfar**. Laftede hus kan tas fra hverandre, merkes og flyttes.", f: F.bilde("lafteknute", { navn: true }) },
    { t: "En **stavkirke** bæres av høye stolper, **staver**, som står på sviller over bakken så de ikke råtner. Minst 750 er bygd. 28 er bevart.", f: F.kunstverk("borgund", { tittel: true }) },
    { t: "Langs kysten står husene tett ved sjøen, ofte med gavlen mot vannet. I byer med mange branner ble det etter hvert krav om å bygge i mur. Etter brannen i Ålesund i 1904 gjaldt det alle byer i landet.", f: rad([[F.bygg("sjobod", { b: 140 }), "sjøbod"], [F.bygg("bryggegard", { b: 140 }), "bryggegård"]], 150) },
    { t: "Så kom ideer utenfra. **Sveitserstilen** (ca. 1840–1910) hadde store takutstikk, utskåret pynt og verandaer. **Funkisen** (ca. 1920–1940) tok bort pynten: enkle former, flate tak og vinduer i bånd.", f: rad([[F.bygg("sveitserhus", { b: 140 }), "sveitserstil"], [F.bygg("funkishus", { b: 140 }), "funkis"]], 150) },
    { t: "Byggeskikk er ikke bare fortid. Lavvo og gamme er i bruk, og arkitekter i dag lærer av gamle løsninger: utlufting bak panelet, lokale materialer og hus som ligger lunt i terrenget.", f: F.bygg("lavvo", { b: 230 }) },
    { t: "**Prøv selv (30 minutter):** Velg et hus i nærheten som er eldre enn deg. Tegn fasaden med hovedformen først: vegg, tak og åpninger. Noter materiale, takform og vindusform, og gjett når det er bygd.\n\n**Slik vet du at det virker:** Finn byggeåret, for eksempel på biblioteket eller i lokalhistorien. Hadde du rett innen tjue år, har du lest huset godt.", f: F.fasade({ b: 8, h: 2.7, etasjer: 2, tak: "sal", vinduer: 3 }) }
  ],
  N: [{ b: 140, f: (id, b) => F.bygg(id, { b: b || 250, alt: "Tegning av et bygg" }), navn: "Hva kalles dette bygget?", vis: x => `Hvilken tegning viser **${x}**?`, om: "Hvilken beskrivelse passer til bygget?", hva: "Hvilket bygg beskrives her?", l: `1 # stavkirke # en stavkirke # en kirke som bæres av høye stolper av furu
1 # stabbur # et stabbur # står på stolper og ble brukt til mat og korn
1 # lavvo # en lavvo # et telt formet som en kjegle, lett å ta med seg
1 # rorbu # en rorbu # et hus i fjæra for fiskere i sesongen
1 # gamme # en gamme # et rundt hus av buede stammer, never og torv
2 # naust # et naust # et hus for båter, med bred dør mot vannet # sjobod
2 # sveitserhus # et sveitserhus # store takutstikk, utskåret pynt og veranda
2 # funkishus # et funkishus # flatt tak, slette vegger og vinduer i bånd
2 # bryggegard # en bryggegård # smale trehus på rekke med gavlen mot havna
3 # langhus # et langhus # ett langt rom fra jernalder og vikingtid med stolper inne
3 # bygard # en bygård # flere leiligheter i mur, med pyntet fasade mot gata
3 # njalla # en njalla # et lite forrådshus høyt oppe på én stolpe` }],
  I: [{ n: [1, 5], b: "snitt_stavkirke", d: `1 # stav # staven # er en høy stolpe som bærer kirken
2 # svill # svilla # er bjelken som stavene står på, oppå steinene
2 # spon # taksponen # er små trefliser lagt som skjell
3 # kors # andreaskorset # er et kryss som hindrer at bygget blir skjevt
3 # sval # svalgangen # er en overbygd gang utenfor veggen
4 # sideskip # sideskipet # er et lavere rom som støtter midtrommet` }, { n: [1, 5], b: "snitt_gamme", d: `1 # torv # torva # holder på varmen
1 # ild # ildstedet # heter árran på nordsamisk og gir varme og lys
2 # never # neveren # er bjørkebark som stenger vannet ute
2 # rokhull # røykhullet # slipper røyken ut og lyset inn
3 # bjelker # de buede bjelkene # er krumme bjørkestammer som bærer gammen
4 # raft # raftestengene # står tett i tett og holder neveren oppe` }, { n: [2, 5], b: "snitt_laftehus", d: `2 # torv # torva # ligger ytterst på taket og holder neveren på plass
2 # never # neveren # er flere lag bjørkebark som gjør taket tett
2 # stein # grunnmuren # løfter treet opp fra den fuktige jorda
3 # mose # mosen # ligger mellom stokkene og stopper trekken
3 # svill # svillstokken # er den nederste stokken og må være ekstra god
4 # as # åsene # er lange stokker fra gavl til gavl som bærer taket
4 # torvhald # torvhaldet # er en stokk langs takkanten som hindrer torva i å skli` }],
  V: { I: 2.4, N: 2, Q: 4.6 }, X: [[1.3, 2, 5, omfarQ], [1.1, 3, 5, takQ], [.35, 4, 5, bevartQ], [.4, 2, 3, langQ], [1.6, 1, 4, hvorforQ]],
  T: `3 # Tegn et lite hus som passer på en værhard kyst. # Taket tåler vind|Inngangen ligger i le|Du har skrevet hvilke materialer som er brukt # Tegn en pil som viser hvor vinden kommer fra. Da ser du om formen gir mening. # # liggende`,
  Q: `1 # Hva stenger **vannet** ute på et torvtak? # neveren # torva|gresset|mosen # Never er bjørkebark og er nesten vanntett. Torva holder den på plass og isolerer. # Hva ligger under torva?
1 # Hvorfor står stabburet på stolper? # for å holde mus og fukt ute # for å få bedre utsikt|for å kunne flytte det med hest|for å gjøre trappa lengre # Mange har en flat stein øverst på stolpen, så mus ikke kommer forbi. # Hva ble lagret der?
1 # Hva heter det når tømmer legges oppå hverandre og felles sammen i hjørnene? # lafting # veving|muring|støping # Hjørnet heter nov. Teknikken krever ikke spiker. # Det første leddet i «laftehus».
1 # Hvorfor er en lavvo formet som en kjegle? # Den står støtt i vind, og røyken går ut øverst. # Den skal ligne på et fjell på avstand.|Den må ha plass til flere etasjer.|Det gjør at duken aldri blir våt. # Få stenger og én duk gjør den også lett å flytte. # Hvor er åpningen?
2 # Hva heter ildstedet i en gamme eller lavvo på **nordsamisk**? # árran # boaššu|gákti|duodji # Innenfor ildstedet, lengst fra døra, ligger boaššu, plassen for mat og kjøkkenting. # Det er midt i rommet.
2 # Hvorfor varer stavkirkene lenger enn hus med stolper gravd ned i jorda? # Stavene står på sviller over bakken. # Stavene er laget av jern.|Kirkene er bygd innendørs.|Taket er uten tre. # Tre som står i fuktig jord, råtner. Steinen løfter det opp. # Hva gjør fukt med tre?
2 # Hvilket kjennetegn passer til **sveitserstilen**? # utskåret pynt og veranda # flatt tak og glatte vegger|tykke steinmurer og smale vinduer|torvtak og åpent ildsted # Billigere glass og sagbruk med maskiner gjorde det mulig. # Se for deg et gammelt jernbanehotell.
2 # Hvilket kjennetegn passer til **funkis**? # flatt tak og vinduer i bånd # dragehoder på taket|spisse buer og søyler|tømmervegg med torvtak # Navnet er kort for funksjonalisme: Huset skal først og fremst virke godt. # Hva sier navnet?
3 # Hvor mange tak ligger over hverandre på Borgund, og hvorfor virker kirken så høy? # Mange, og de blir smalere oppover. # Bare ett, og det er helt flatt.|To, og det øverste er størst.|Ingen, for taket er borte. # Trinnene fører blikket opp mot spiret. De bratte takene lar også regn og snø renne av. # Følg formen nedenfra og opp. # stav2
3 # Vestfronten på Nidarosdomen har både spisse og runde former. Hva heter det store, runde vinduet? # rosevindu # koøye|gluggvindu|karnapp # Glasset er delt opp som blader i en blomst. Slike vinduer er vanlige i gotiske kirker. # Navnet er en blomst. # dom
3 # Hva er **nov**? # hjørnet der tømmerstokkene møtes # den øverste stokken i taket|mosen mellom stokkene|en liten bod ved siden av huset # Novene låser stokkene, og enden stikker ofte litt ut. # Hvor møtes to laftede vegger?
3 # Hvorfor har mange gamle bygårder pynt mot gata, men glatte vegger mot bakgården? # Fasaden mot gata skulle vise status. # Pynt var forbudt i bakgårder.|Bakgården ble bygd flere år senere.|Glatte vegger er bedre mot støy. # Pynten sto der flest så den. # Hvem så hver av sidene?
4 # Et langhus og en moderne leilighet løser oppvarming ulikt. Hva var en fordel ved å ha dyra under samme tak? # De ga varme til huset. # De holdt taket oppe.|De gjorde lufta renere.|De erstattet ildstedet helt. # Dyr gir mye kroppsvarme. Samtidig slapp folk å gå ut i vinterkulda for å stelle dem. # Hva gir en levende kropp fra seg?
4 # Hvorfor finnes det flest gamle **laftede** hus i innlandet og ikke ytterst på kysten? # Der var det rett tømmer og tørrere luft. # Der var det mer torv og stein.|Folk på kysten kunne ikke lafte.|Tømmer flyter ikke i saltvann. # Ytterst var det lite skog og mye regn. Der ble det brukt stein, kledning og andre byggemåter i tillegg. # Hvilket materiale trengs det mye av?
4 # Harald Sohlberg malte Røros i 1903. Hva gjør at vi kan bruke bildet som **kilde** til byggeskikk? # Det viser tak, vegger og farger på stedet. # Et maleri viser alltid nøyaktig hvordan det var.|Det er malt på stein fra kirken.|Det viser hvordan husene ser ut innvendig. # Men kunstneren kan ha forsterket fargene og flyttet på ting. Sammenlign med fotografier. # Hva kan du lese av bildet, og hva må du være forsiktig med? # roros2
4 # Mange stavkirker ble revet på 1800-tallet. Hva var en vanlig grunn? # De ble for små for menigheten. # De var laget av feil treslag.|De hadde for mange vinduer.|De sto for nær sjøen. # En lov fra 1851 krevde at kirkene måtte ha plass til flere, og gamle bygg ble ikke alltid sett på som verdifulle. Kunstnere og andre begynte å ta vare på dem. # Hva skjer når flere folk skal inn i samme rom?
5 # En utbygger vil lage hytter som «ligner på lavvoer», med betonggulv og flatskjerm. Hva er mest interessant å spørre om? # Er formen brukt med forståelse, eller bare som pynt? # Er betong tyngre enn tre?|Er flatskjermen stor nok til rommet?|Er lavvoer egentlig telt eller hus? # Formen kom av flytting, bål og lokale materialer. Snakk med samiske arkitekter og brukere. # Hvorfor ble lavvoen kjegleformet i utgangspunktet?
5 # Et nytt hus skal bygges i en gammel gate. Hva er et godt argument for å **ikke** kopiere de gamle husene? # Da er det lett å se hva som er gammelt og nytt. # Gamle hus er alltid upraktiske.|Det er forbudt å bygge i tre i byer.|Nye hus må være høyere enn de gamle. # Andre vil at det nye skal gli inn. Høyde, materiale og rytme kan tilpasses uten å lage en kopi. # Hva mister vi hvis alt ser gammelt ut?
5 # Hvorfor er det riktigere å si «byggeskikkene i Norge» enn «norsk byggeskikk» som om det var én? # Klima, materialer og folk er ulike i landet. # Hvert hus i Norge er bygd av en ny arkitekt.|Ingen hus i Norge er bygd av nordmenn.|Alle husene er kopiert fra utlandet. # Sápmi, innlandet, kysten og byene har løst ting på hver sin måte, og ideer har kommet utenfra. # Er en rorbu og et laftehus svar på samme spørsmål?
5 # Torvtak brukes igjen på noen nye hus. Hvilken fordel gjelder **både** før og nå? # Taket demper temperatursvingninger. # Taket er lettere enn alle andre tak.|Taket trenger aldri stell.|Taket gjør at huset ikke trenger vegger. # I dag er det også nyttig at torva holder igjen regnvann. Ulempen er vekten. # Hva gjør et tykt lag jord med varme og kulde?`,
  P: `1 # Husene ble bygd av materialer som fantes i nærheten. # Alle gamle hus i Norge ble bygd på samme måte.
1 # Lavvo er i bruk i dag. # Lavvoer finnes bare på museum.
2 # Neveren gjør torvtaket tett. # Gresset gjør torvtaket tett.
2 # En rorbu ble brukt i fiskesesongen. # En rorbu var et lager for korn.
3 # 28 stavkirker er bevart i Norge. # Det er bare bygd 28 stavkirker i Norge.
3 # Funkis legger vekt på lys og funksjon. # Funkis kjennetegnes av mye utskåret pynt.
4 # Laftede hus kan flyttes. # Et laftet hus må rives hvis det skal bort.
4 # Byggeskikk påvirkes av ideer fra andre land. # Norsk byggeskikk har aldri lært av andre land.
5 # Et gammelt maleri er en kilde, men må sammenlignes med andre. # Et maleri viser alltid nøyaktig hvordan det var.
5 # Tradisjon kan brukes på nye måter. # Å ta vare på byggeskikk er å kopiere alt likt.`,
  B: `1 # lafte # legge tømmer sammen så det låser seg i hjørnene
1 # never # bark fra bjørk
1 # gavl # kortveggen under enden av taket
2 # stav # høy stolpe som bærer en stavkirke
2 # møne # den øverste linja på taket
2 # árran # ildstedet på nordsamisk
3 # nov # hjørnet i et laftet hus
3 # omfar # én runde med tømmer
3 # svill # den nederste bjelken i en vegg
4 # svalgang # overbygd gang utenfor veggen
4 # fasade # den ytre siden av et bygg
5 # verneverdig # viktig å ta vare på for ettertiden
5 # klyngetun # flere gårdsbruk med husene tett sammen`,
  K: `1 # Hvordan bygges et torvtak, innenfra og ut? # bord|never|torv|gress som vokser # # Hva må ligge under torva?
3 # Sett dem etter når de kom. Den eldste først. # langhus fra jernalderen|stavkirke|sveitserhus|funkishus # # Funkis hører til mellomkrigstiden.
4 # Et laftet hus skal flyttes. Hva er rekkefølgen? # merk alle stokkene|ta huset fra hverandre ovenfra|frakt stokkene|bygg opp igjen nedenfra # # Hva må du vite når du skal sette det sammen igjen?`,
  Y: `1 # [Neveren|Torva] stenger vannet ute, og [torva|neveren] holder på varmen. #
2 # Stavene i en stavkirke står på [sviller|jord], så de ikke [råtner|fryser]. #
3 # Hjørnet i et laftet hus heter [nov|møne], og én runde med stokker heter [omfar|svill]. #
4 # [Sveitserstilen|Funkisen] hadde mye pynt, mens [funkisen|sveitserstilen] tok den bort. #
5 # Byggeskikk formes av [klima|motebilder], materialer og [bruk|tilfeldigheter]. #`,
  S: [{ n: [1, 5], sp: "Hører det helst til kysten, innlandet eller Sápmi?", k: ["Kysten", "Innlandet", "Sápmi"], t: `0 # rorbu
0 # sjøbod
0 # naust ved sjøen
1 # laftet stue med mye tømmer
1 # stabbur på en skogsgård
2 # lavvo
2 # goahti
2 # njalla` }, { n: [3, 5], sp: "Sveitserstil eller funkis?", k: ["Sveitserstil", "Funkis"], t: `0 # utskåret pynt
0 # veranda med søyler
0 # store takutstikk
0 # ca. 1840–1910
1 # flatt tak
1 # vinduer i bånd
1 # slette, lyse vegger
1 # ca. 1920–1940` }],
  rask: `Bark fra bjørk # never # torv|mose|spon
Hjørnet i et laftet hus # nov # møne|gavl|svill
Én runde med tømmer # omfar # nov|ås|stav
Øverste linja på taket # møne # gavl|svill|takskjegg
Kortveggen under taket # gavl # møne|nov|fasade
Ildsted på nordsamisk # árran # goahti|boaššu|gákti
Gamme på nordsamisk # goahti # árran|guksi|duodji
Bevarte stavkirker # 28 # 8|75|280
Flatt tak, uten pynt # funkis # sveitserstil|dragestil|gotikk
Hus for båter # naust # stabbur|låve|gamme`
});

/* ============================== 19. STEDET ============================== */
const kartQ = (r, n) => { const m = r.av([200, 500, 1000, 2000]), c = r.av([2, 3, 4, 5, 6, 8, 12]), v = r.sjanse(.6); return v ? { type: "tall", sp: `På et kart i målestokk **1:${tall(m)}** er det **${c} cm** fra skolen til parken. Hvor langt er det i virkeligheten?`, svar: c * m / 100, enhet: "m", hvis: { [String(c * m)]: "Det er centimeter. Del på 100 for å få meter." }, losning: `1 cm på kartet er ${tall(m)} cm = ${tall(m / 100)} m. ${c} · ${tall(m / 100)} = **${tall(c * m / 100)} m**.`, hint: "Hvor mange meter er én centimeter på kartet?" } : { type: "tall", sp: `En plass er **${tall(c * m / 100)} m** lang. Du tegner den i målestokk **1:${tall(m)}**. Hvor lang blir den på arket?`, svar: c, enhet: "cm", losning: `${tall(c * m / 100)} m = ${tall(c * m)} cm, og ${tall(c * m)} : ${tall(m)} = **${c} cm**.`, hint: "Gjør om til centimeter, og del på målestokken." }; };
const skrittQ = (r, n) => { const l = r.av([6, 7, 8]), a = r.av([20, 30, 40, 50, 60, 80]); return { type: "tall", sp: `Du går ti skritt langs et målebånd og kommer **${l} m**. Etterpå går du **${a} skritt** langs en vegg. Omtrent hvor lang er veggen?`, svar: a * l / 10, enhet: "m", losning: `Ett skritt er ${l} : 10 = ${tall(l / 10)} m. ${a} · ${tall(l / 10)} = **${a * l / 10} m**. Skrittmåling er nok til en skisse, men ikke til å bygge etter.`, hint: "Hvor langt er ett skritt?" }; };
const rampeQ = (r, n) => { const v = r.sjanse(.6), h = r.av(v ? [24, 30, 36, 40, 44, 50, 60, 80] : [15, 20, 22, 24, 30, 36, 40, 45, 50, 60, 80]); return v ? { type: "tall", sp: `Inngangen ligger **${h} cm** over bakken. En rampe skal ikke være brattere enn **1:15**. Hvor lang må den minst være, i **meter**?`, svar: h * 15 / 100, enhet: "m", losning: `${h} · 15 = ${h * 15} cm = **${tall(h * 15 / 100)} m**. 1:15 betyr 15 cm bortover for hver centimeter opp. Bare helt korte ramper, under 3 meter, kan være litt brattere.`, hint: "For hver centimeter opp trenger du 15 cm bortover." } : { type: "valg", sp: `En rampe er **${tall(h * 12 / 100)} m** lang og stiger **${h} cm**. Kravet er høyst 1:15. Er rampen kortere enn 3 meter, er 1:12 nok. Er den slak nok?`, svar: h * 12 < 300 ? "ja, for korte ramper kan være 1:12" : `nei, den må være minst ${tall(h * 15 / 100)} m`, feil: [h * 12 < 300 ? `nei, den må være minst ${tall(h * 15 / 100)} m` : "ja, for korte ramper kan være 1:12", "ja, for den er lengre enn den er høy", "nei, ramper må alltid være flate"], losning: h * 12 < 300 ? `Den er kortere enn 3 meter. Da er 1:12 tillatt: ${h} · 12 = ${h * 12} cm.` : `${h} · 15 = ${h * 15} cm. Rampen er for kort, altså for bratt.`, hint: "Sjekk først om rampen er kortere enn 3 meter." }; };
const tellQ = (r, n) => { const [a, b, c] = r.av([["sykler", "går", "kjører bil"], ["sitter", "går forbi", "leker"], ["bruker snarveien", "følger stien", "går i veien"]]), t = r.av([40, 50, 80, 100, 120, 200]), p = r.av(t === 50 ? [10, 20, 30, 40, 60] : [10, 20, 25, 30, 40, 60]), x = t * p / 100; return r.sjanse(.5) ? { type: "tall", sp: `Dere teller **${t} personer** på en time. **${x}** av dem ${a}. Hvor mange prosent er det?`, svar: p, enhet: "%", losning: `${x} : ${t} = ${tall(p / 100)} = **${p} %**. Tell på flere tidspunkter. En tirsdag klokka ti sier lite om en lørdag kveld.`, hint: "Del antallet på alle, og gang med 100." } : { type: "tall", sp: `Dere teller **${t} personer**. **${p} %** ${b}. Hvor mange er det?`, svar: x, enhet: "personer", losning: `${t} · ${tall(p / 100)} = **${x}**. Skriv alltid hvor, når og hvor lenge dere telte.`, hint: "Gjør prosenten om til desimaltall." }; };
const parkQ = (r, n) => { const k = r.hel(3, 12), v = r.av([0, 1]); return v ? { type: "tall", sp: `En parkeringsplass måler **2,5 m × 5 m**. Dere foreslår å gjøre **${k} plasser** om til et sted å være. Hvor mange kvadratmeter blir det?`, svar: k * 12.5, enhet: "m²", losning: `2,5 · 5 = 12,5 m² per plass. ${k} · 12,5 = **${tall(k * 12.5)} m²**. ${k * 12.5 > 60 ? "Det er omtrent som et klasserom eller mer." : "Der er det plass til benker og et tre."}`, hint: "Regn først ut én plass." } : { type: "tall", sp: `En rullestol trenger en snusirkel på **1,5 m** i diameter. Hvor stor blir sirkelen på en tegning i målestokk **1:50**?`, svar: 3, enhet: "cm", losning: "1,5 m = 150 cm, og 150 : 50 = **3 cm**. Klipp ut en sirkel i papir, og flytt den rundt på plantegningen.", hint: "Gjør om til centimeter, og del på 50." }; };
const koordQ = (r, n) => { const [ting, x, y] = [r.av(["en benk", "et tre", "en lykt", "et sykkelstativ", "en drikkefontene"]), r.hel(1, 9), r.hel(1, 7)], s = r.av([2, 5, 10]); return { type: "plott", sp: `Kartet har ruter på **${s} m**. Plasser **${ting}** som skal stå **${x * s} m øst** og **${y * s} m nord** for hjørnet nederst til venstre.`, x: [0, 10], y: [0, 8], svar: [[x, y]], losning: `${x * s} : ${s} = ${x} ruter mot høyre, og ${y * s} : ${s} = ${y} ruter opp. Punktet er **(${x}, ${y})**.`, hint: `Hvor mange ruter er ${x * s} m når én rute er ${s} m?` }; };
Object.assign(FIG, { torgfor: () => F.byrom({ alt: "Et torg foran et bibliotek" }), torgetter: () => F.byrom({ etter: true, alt: "Et torg foran et bibliotek med trær, benk og rampe" }), rampe: () => F.byrom({ rampe: true, alt: "Et torg foran et bibliotek med trapp" }), ledel: () => F.byrom({ ledelinjer: true, alt: "Et torg med en gul stripe i dekket" }), lyst: () => F.byrom({ lys: true, alt: "Et torg med lykter" }), paris2: () => verk("paris_regn") });
lag({
  id: "kh8-stedet", kap: "Kultur og sted", navn: "Undersøk stedet ditt", ikon: "⌖", om: "Kartlegg et uterom, og foreslå noe som kan bli bedre.",
  forklar: () => [
    { t: "Dette er plassen foran et bibliotek. Bruk ti sekunder: Hvem har plassen vært laget for? Hvem mangler?\n\nOmgivelsene er **formgitt**. Noen har bestemt hvor bilene står, og hvor det ikke er noe å sitte på. Da kan det også bestemmes på nytt.", f: F.byrom({}) },
    { t: "Samme plass etterpå. Finn fem forskjeller. Spør for hver av dem: Hvem får det bedre nå?", f: F.byrom({ etter: true }) },
    { t: "**Kartlegg før du foreslår.** Skill mellom det du ser og det du mener:\n\n**Observasjon:** «Tolv personer gikk over på ti minutter. Ingen satte seg.»\n**Vurdering:** «Det er kjedelig her.»\n\nBegge er nyttige, men bare observasjonen kan kontrolleres.", f: F.tabell([["Undersøk", "Slik"], ["bevegelse", "tegn strekene folk går"], ["opphold", "tell hvem som sitter og står"], ["sanser", "noter lyd, lukt, vind og sol"], ["hindringer", "se etter trapper, kanter og mørke hjørner"]]) },
    { t: "Lag en **grunnplan**. Mål opp med målebånd eller skritt, og tegn i målestokk. I 1:200 er 1 cm på arket 2 m i virkeligheten. Gjennomsiktig papir over planen gir plass til mange forslag.", f: F.plantegning({ rom: [{ x: 0, y: 0, b: 12, h: 8, navn: "Plass" }], mobler: [{ t: "bord", x: 2, y: 5, b: 1.6, d: .8 }], mal: "1:200", alt: "Plan av en plass på 12 x 8 meter" }) },
    { t: "Tenk på alle kroppene som skal bruke stedet. En rampe skal høyst stige **1:15**, og bare ramper under 3 meter kan være litt brattere (1:12). En trapp på 40 cm trenger altså 40 · 15 = 600 cm, eller **6 meter** rampe. Ledelinjer i dekket hjelper den som ser dårlig, og kontrast betyr forskjell i **lyshet**.", f: FIG.rampe() },
    { t: "**Slik blir et sted endret:** idé → planforslag → høring → politikerne i kommunen bestemmer → bygging. Kommunen skal ta vare på interessene til barn og unge i planleggingen. På høring kan alle si hva de mener, også du. Å bli hørt betyr ikke alltid å få det som du vil." },
    { t: "**Prøv selv (45 minutter ute):** Velg et sted, og stå der i ti minutter. Tegn en enkel plan. Sett prikker der folk stopper, og streker der de går. Skriv tre observasjoner og ett forslag.\n\n**Slik vet du at det virker:** Bytt plan med noen som ikke var der. De skal kunne peke på stedet der forslaget ditt hører hjemme, og si hvorfor.", f: F.tegnefelt({ rute: true, format: "liggende" }) }
  ],
  V: { Q: 4.8, S: 2 }, X: [[1.4, 1, 5, kartQ], [.9, 1, 3, skrittQ], [1.4, 3, 5, rampeQ], [1.2, 2, 4, tellQ], [.9, 3, 5, parkQ], [1.2, 1, 3, koordQ]],
  T: `2 # Tegn veien din gjennom et sted du kjenner, sett rett ovenfra. # Bygg og trær er sett ovenfra|Strekene viser hvor folk går|Du har merket ett sted der folk stopper # Bruk enkle tegn, og lag en forklaring på hva de betyr. # # kvadrat
4 # Tegn et forslag til hvordan et tomt hjørne kan bli et sted å være. # Det er et sted å sitte|En rullestol kommer fram|Du ser hvor sola eller lyset er # Tegn mennesker inn. Da ser du om størrelsen er riktig. # # liggende`,
  Q: `1 # Hva er en **observasjon**? # noe du har sett, talt eller målt # noe du synes om et sted|noe du håper vil skje|noe andre har bestemt # En observasjon kan kontrolleres av andre. # Kan en annen gå dit og sjekke det?
1 # Hvorfor tegner man et sted sett **rett ovenfra**? # Da kan man måle avstander. # Da ser man fargene på husene best.|Da blir tegningen penere.|Da slipper man å bruke målestokk. # En slik tegning heter plan. Skal du vise høyder, trenger du snitt eller fasade. # Hvordan er et kart tegnet?
1 # Hva mangler på denne plassen hvis noen vil hvile? # et sted å sitte # en trapp til døra|flere parkerte biler|en vei til biblioteket # Uten benker blir folk sjelden værende. # Se for deg at du venter på noen i tjue minutter. # torgfor
1 # Hva er **offentlig rom**? # steder alle kan bruke, som torg og parker # rom inne i private hus|kontorene til dem som jobber i kommunen|butikker som er åpne om natta # Gater, plasser, parker og strender er eksempler. # Må du ha invitasjon for å være der?
2 # Det er en smal sti i gresset ved siden av den asfalterte gangveien. Hva forteller den? # Folk velger en kortere vei. # Gresset er plantet feil vei.|Gangveien er stengt for alltid.|Ingen bruker området. # Slike snarveier viser hvordan stedet virkelig brukes. Kanskje bør stien bli den ordentlige veien. # Hvem har laget stien?
2 # Dere teller folk på et torg **bare** en mandag klokka ti. Hva er svakheten? # Bruken kan være helt annerledes ellers. # Man kan ikke telle folk på torg.|Mandager har færre timer enn andre dager.|Tallene må ganges med sju for å bli riktige. # Tell på flere dager og tider, og skriv ned vær og klokkeslett. # Hvem er på skole og jobb da?
2 # Hva hjelper den gule stripen i dekket den som ser dårlig, med? # å finne veien # å holde balansen|å se hvor det er sol|å måle avstander # Slike **ledelinjer** kan kjennes med stokk eller fot og har en annen lyshet enn dekket rundt. # Hvor går stripen? # ledel
2 # Hva er en god måte å finne ut hva eldre synes om et uterom? # spørre dem som bruker det # gjette ut fra hva du selv liker|se på hvor gammelt dekket er|telle hvor mange vinduer husene har # Intervju og observasjon utfyller hverandre. Folk vet ting du ikke kan se. # Hvem vet mest om det?
3 # Hvilket tiltak på denne plassen hjelper mest for en som bruker rullestol? # rampen ved inngangen # trærne langs husene|lyktene ved torget|benken til venstre # Uten rampe er biblioteket stengt for noen. Den hjelper også folk med barnevogn og koffert. # Hva er hinderet mellom plassen og døra? # torgetter
3 # Et mørkt hjørne kjennes utrygt om kvelden. Hvilket tiltak svarer best på problemet? # lys og fri sikt # en høy, tett hekk|et skilt med regler|mørkere dekke på bakken # Folk vil kunne se og bli sett. Tette busker kan gjøre det verre. # Hva gjør det utrygt: mørket eller det man ikke ser bak?
3 # Hva er forskjellen på å **kartlegge** og å **foreslå**? # Det første viser hvordan det er, det andre hvordan det kan bli. # Det første gjøres av voksne, det andre av barn.|Det første er tegning, det andre er bare tekst.|Det første tar lang tid, det andre går alltid fort. # Forslag som bygger på en kartlegging, er lettere å begrunne. # Hvilket av dem handler om nå?
3 # Trærne på planen er tegnet som sirkler på 1 cm i målestokk 1:500. Hvor brede er trekronene i virkeligheten? # 5 meter # 50 meter|0,5 meter|500 meter # 1 cm på planen er 500 cm = 5 m. # Hvor mange meter er 500 cm? 
4 # Hvordan bruker Caillebotte **gata** i dette bildet til å vise at byen er planlagt? # Brede gater og like husrekker møtes i ett kryss. # Husene er plassert tilfeldig i terrenget.|Det er mer natur enn bygninger i bildet.|Alle gatene ender i en stor park. # Store deler av Paris ble bygd om på 1800-tallet. De som planla, bestemte også hvordan byen skulle se ut. # Er husene like eller ulike? # paris2
4 # Kommunen legger et forslag ut på **høring**. Hva betyr det? # Alle kan si hva de mener før det avgjøres. # Forslaget er vedtatt og kan ikke endres.|Bare de som bor nærmest, får lese det.|Politikerne leser det opp i et møte. # Skriv kort: hva du mener, hvorfor, og hva du foreslår i stedet. # Hvem skal bli hørt?
4 # Dere foreslår benker der det alltid blåser. Hvilken kartlegging ville avslørt feilen? # å notere vind og sol på ulike steder # å telle hvor mange biler som er røde|å måle høyden på husene rundt|å lese om historien til stedet # Folk setter seg i le og i sola. Merk det på planen før du plasserer noe. # Hva gjør at du velger ett sted å sitte framfor et annet?
4 # Ti av tolv svarte at de ville ha skatepark. Alle tolv ble spurt utenfor skatebutikken. Hva er problemet? # Utvalget er skjevt. # Tolv er et for høyt tall.|Spørsmålet kan ikke besvares.|Skateparker er ikke offentlige rom. # De som er spurt, har felles interesse. Spør på flere steder og i ulike aldre. # Hvem er ikke blitt spurt?
5 # Eldre vil ha ro, og ungdom vil ha et sted å møtes. Plassen er liten. Hva er den beste første løsningen å teste? # dele plassen i soner og tider # la den største gruppa få alt|fjerne alle benkene for å unngå bråk|sette opp skilt om hvem som får være der # Midlertidige møbler og merking kan prøves ut i noen uker før noe bygges. # Må to behov være på samme sted samtidig?
5 # Et forslag har fine tegninger, men ingen mennesker er tegnet inn. Hvorfor er det en svakhet? # Vi ser ikke hvordan stedet skal brukes, eller hvor stort det er. # Tegninger uten mennesker er ikke lov å levere.|Mennesker gjør at fargene ser bedre ut.|Vi ser ikke hvem som har laget tegningen. # Figurer viser målestokk, aktivitet og hvem det er tenkt på. # Hva sammenligner vi størrelsen på en benk med?
5 # Kommunen sa nei til forslaget deres, men takket for innspillet. Hva er det klokeste neste steget? # finne ut hvorfor og forbedre forslaget # bygge det likevel om natta|slutte å bry seg om stedet|sende nøyaktig det samme på nytt # Å bli hørt er ikke det samme som å få viljen sin. Begrunnelsen viser hva som må løses: pris, sikkerhet eller plass. # Hva trenger dere å vite?
5 # Et torg er pusset opp. Trær og kafeer kom til, men leia i husene rundt steg mye. Hva viser det? # Forbedringer kan ha virkninger ingen planla. # Trær gjør alltid et sted dyrere å bo på.|Oppussing av torg er en dårlig idé.|Folk liker seg best på plasser uten trær. # Spør alltid hvem som vinner og hvem som taper på en endring. # Hvem må kanskje flytte?`,
  P: `1 # En plan er tegnet rett ovenfra. # En plan viser hvor høye husene er.
1 # Det du ser og teller, er observasjoner. # Det du liker best, er en observasjon.
2 # Stier i gresset viser hvor folk faktisk går. # Folk går alltid der gangveien er lagt.
2 # En rampe hjelper flere enn dem som bruker rullestol. # En rampe er bare til nytte for rullestolbrukere.
3 # Kontrast for svaksynte handler om lyshet. # Kontrast for svaksynte handler om at fargene er pene.
3 # Tell på ulike dager og tider. # Én telling er nok til å vite hvordan et sted brukes.
4 # Barn og unge kan si sin mening på høring. # Bare de som har stemmerett, kan svare på en høring.
4 # Politikerne i kommunen bestemmer til slutt. # Den som roper høyest på en høring, bestemmer.
5 # En endring kan være bra for noen og dårlig for andre. # En forbedring er alltid bra for alle.
5 # Et forslag kan prøves ut midlertidig. # Alt må bygges ferdig før man vet om det virker.`,
  B: `1 # plan # tegning av et sted sett rett ovenfra
1 # observasjon # noe som er sett, talt eller målt
1 # uterom # et sted ute der folk kan være
2 # målestokk # forholdet mellom tegningen og virkeligheten
2 # ledelinje # stripe i dekket som kan kjennes og følges
2 # kartlegge # undersøke og merke av hvordan noe er
3 # universell utforming # hovedløsningen kan brukes av flest mulig
3 # byrom # torg, gater og parker i en by
3 # stigning # hvor bratt en rampe er
4 # høring # alle kan si sin mening om et forslag
4 # medvirkning # å få være med og påvirke
5 # interessekonflikt # når ulike grupper vil ha ulike ting
5 # reguleringsplan # kart og regler for hva et område skal brukes til`,
  K: `1 # Hvordan undersøker du et sted? # velg stedet|tegn en enkel plan|tell og noter|se etter mønster|foreslå en endring # # Forslaget kommer til slutt.
4 # Fra idé til ferdig torg. Hva er rekkefølgen? # noen får en idé|planforslaget blir laget|forslaget er på høring|politikerne bestemmer|plassen bygges # # Når kan folk flest si sin mening?`,
  Y: `1 # Det du teller, er en [observasjon|vurdering]. Det du synes, er en [vurdering|observasjon]. #
2 # I målestokk 1:100 er 1 cm på arket [1|100] m i virkeligheten, og i 1:200 er den [2|20] m. #
3 # En rampe på 1:15 er [slakere|brattere] enn en på 1:12, og den blir derfor [lengre|kortere]. #
4 # Et forslag er på [høring|visning] før [politikerne|naboene] bestemmer. #
5 # Et [skjevt|stort] utvalg gir ikke et riktig bilde, selv om mange [svarer det samme|svarer ulikt]. #`,
  S: [{ n: [1, 5], sp: "Observasjon eller vurdering?", k: ["Observasjon", "Vurdering"], hint: "Kan en annen telle, måle eller se det samme?", t: `0 # Det står tre benker her.
0 # Ni personer syklet forbi på fem minutter.
0 # Rampen er fire meter lang.
0 # Det ligger søppel ved lyktestolpen.
0 # Sola når benken klokka 14.
1 # Plassen er kjedelig.
1 # Benkene er pene.
1 # Det burde vært flere trær.
1 # Det er for mye trafikk.
1 # Dette er byens beste sted.` }, { n: [3, 5], sp: "Hvem får mest direkte hjelp av tiltaket?", k: ["En som ser dårlig", "En som bruker rullestol"], t: `0 # ledelinjer i dekket
0 # tydelig lyshetskontrast på trappekanten
0 # lydsignal ved gangfeltet
0 # punktskrift på heisknappen
1 # rampe med stigning 1:15
1 # snuplass på 1,5 meter
1 # dør uten terskel
1 # bord med fritt rom under` }],
  rask: `1 cm i målestokk 1:100 # 1 m # 10 m|10 cm|100 m
1 cm i målestokk 1:500 # 5 m # 50 m|500 m|0,5 m
Tegning sett ovenfra # plan # snitt|fasade|perspektiv
Alle kan si sin mening # høring # vedtak|befaring|kartlegging
Trapp på 20 cm, rampe 1:15 # 3 m # 1,5 m|30 m|2 m
Stripe man kan følge med stokk # ledelinje # kantstein|horisontlinje|konturlinje
Snusirkel for rullestol # 1,5 m # 0,5 m|15 cm|5 m
Sett, talt eller målt # observasjon # vurdering|tolkning|forslag
Å få være med og påvirke # medvirkning # observasjon|målestokk|kontrast
Sti folk har laget selv # snarvei # ledelinje|rampe|fortau`
});
}
