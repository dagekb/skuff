/* Stjernereisen: mat og helse, 6. trinn, andre del (smak, anretning, vitaminer, mineraler, ingredienser og allergi). */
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
const mg = x => F.mengde(x), kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, kr = x => (Math.round(x * 100) / 100).toFixed(Number.isInteger(Math.round(x * 100) / 100) ? 0 : 2).replace(".", ",") + " kr";
const brt = x => { const h = Math.floor(x + 1e-9), r = x - h; if (r < 1e-9) return h; const [t, n] = [[1, 4], [1, 3], [1, 2], [2, 3], [3, 4]].find(([t, n]) => Math.abs(t / n - r) < 1e-6); return h ? [h, t, n] : [t, n]; };
const HVEM = ["Amina", "Jonas", "Thea", "Yusuf", "Linh", "Mateo", "Ines", "Aksel", "Zara", "Kofi", "Hanna", "Samir", "Tuva", "Noor", "Emil", "Iben", "Elias", "Lea", "Adam", "Priya"];
/* ---------- slutt på hjelperne ---------- */

/* ============================== HVORFOR LIKER VI ULIKT? ============================== */
/* En smakstest i klassen: hvor mange likte maten hver gang de smakte? */
const testQ = (r, n) => {
  const e = r.av([20, 24, 25, 28]), hva = r.av(["rosenkål", "oliven", "grapefrukt", "spinat", "surkål", "fetaost"]), l = [r.hel(3, 5)]; for (let i = 1; i < 6; i++) l.push(l[i - 1] + r.hel(1, 3)); const fig = F.soyler(l.map((v, i) => [`${i + 1}. gang`, v]), { over: true }), slag = n < 3 ? r.hel(1, 2) : r.hel(2, 4);
  const inn = `${e} elever smakte på **${hva}** én gang i uka i seks uker. Søylene viser hvor mange som likte det.`;
  if (slag === 1) { const u = r.hel(1, 6); return { type: "tall", sp: `${inn} Hvor mange likte det den ${["første", "andre", "tredje", "fjerde", "femte", "sjette"][u - 1]} gangen?`, fig, svar: l[u - 1], enhet: "elever", losning: `Les av søylen for ${u}. gang: **${l[u - 1]}** elever.`, hint: "Finn riktig søyle, og les tallet." }; }
  if (slag === 2) return { type: "tall", sp: `${inn} Hvor mange **flere** likte det den sjette gangen enn den første?`, fig, svar: l[5] - l[0], enhet: "elever", losning: `${l[5]} − ${l[0]} = **${l[5] - l[0]}**. Når vi blir kjent med en smak, er det ofte flere som liker den. Men ikke alle, og det er helt i orden.`, hint: "Trekk den første søylen fra den siste." };
  if (slag === 3) return { type: "tall", sp: `${inn} Hvor mange likte det fortsatt **ikke** den sjette gangen?`, fig, svar: e - l[5], enhet: "elever", losning: `${e} − ${l[5]} = **${e - l[5]}**. Noen trenger flere forsøk, og noen kommer aldri til å like akkurat denne smaken.`, hint: `Hvor mange var med? Det var ${e}.` };
  return { type: "valg", sp: `${inn} Hva viser testen best?`, fig, valg: ["Flere liker maten når de blir kjent med den", "Alle liker maten etter seks ganger", "Maten er blitt søtere for hver uke", "Smaken bestemmes bare av hvor sulten du er"], svar: "Flere liker maten når de blir kjent med den", losning: `Tallet går opp fra ${l[0]} til ${l[5]} av ${e}. Det er mange, men ikke alle.`, hint: `Var det noen gang ${e} som likte det?` };
};
/* Grunnsmakene: fem kurver med bilder */
const GS = [["mat:sitron", "sitron", "surt"], ["mat:lime", "lime", "surt"], ["mat:eddik", "eddik", "surt"], ["mat:rips", "rips", "surt"], ["mat:honning", "honning", "søtt"], ["mat:banan", "moden banan", "søtt"], ["mat:sukker", "sukker", "søtt"], ["mat:syltetoy", "syltetøy", "søtt"], ["mat:salt", "salt", "salt"], ["mat:oliven", "oliven", "salt"], ["mat:bacon", "bacon", "salt"], ["mat:parmesan", "lagret ost", "umami"], ["mat:soyasaus", "soyasaus", "umami"], ["mat:sopp", "stekt sopp", "umami"], ["mat:kakao", "rent kakaopulver", "bittert"], ["mat:rosenkal", "rosenkål", "bittert"], ["mat:gronnkal", "rå grønnkål", "bittert"]];
const smakQ = (r, n) => { const x = r.av(GS.filter(y => !/oliven|bacon|soya/.test(y[1]))), alle5 = ["søtt", "surt", "salt", "bittert", "umami"].filter(y => y !== "salt" || x[1] !== "lagret ost"); return { type: "valg", sp: `Hvilken grunnsmak er det **mest** av i ${x[1]}?`, fig: tegn1(x[0], 130), valg: alle5, svar: x[2], losning: { surt: `${stor1(x[1])} har syre, og syre smaker surt.`, søtt: x[1] === "sukker" ? "Rent sukker smaker bare søtt." : `${stor1(x[1])} har mye sukker, og det smaker søtt.`, salt: "Salt er en grunnsmak for seg selv, og kroppen trenger litt av det.", umami: `${stor1(x[1])} har mye umami, den fyldige smaken vi kjenner fra kjøttkraft.`, bittert: `${stor1(x[1])} har bitre stoffer. Mange må bli kjent med dem før de liker dem.` }[x[2]], hint: "Tenk på hva som kjennes på tunga når du har det alene i munnen." }; };
/* Rettferdig smakstest: finn feilen */
const FEIL = [["Elevene får se merket på pakka før de smaker.", "De kan bli påvirket av merket", "Vi venter ofte at noe kjent smaker best. Derfor bruker man blindtest."], ["Den ene suppa er varm, den andre er kald.", "Varmen påvirker smaken", "Bare det du undersøker, skal være ulikt. Kald mat smaker svakere."], ["Hanna sier høyt «æsj» før de andre har smakt.", "De andre kan bli påvirket", "Alle bør skrive ned svaret sitt før noen sier noe."], ["De smaker på fem sorter ost uten å drikke vann mellom.", "Smaken av én ost blir med til den neste", "Vann og litt nøytralt brød nullstiller munnen."], ["Bare to elever er med i testen.", "To svar er for lite til å si noe", "Jo flere som smaker, jo sikrere blir svaret."], ["Den ene sorten blir alltid servert sist, når alle er mette.", "Rekkefølgen kan bestemme svaret", "La noen begynne med den ene og noen med den andre."]];
const feilQ = (r, n) => { const x = r.av(FEIL); return { type: "valg", sp: `En klasse vil finne ut hvilken sort som smaker best.\n\n{lilla:«${x[0]}»}\n\nHvorfor er det et problem?`, svar: x[1], feil: r.trekk(FEIL.filter(y => y !== x), 3).map(y => y[1]), losning: x[2], hint: "Hva annet enn smaken kan bestemme hva de svarer?" }; };
FIG.saft = () => F.tabell([["Samme eplesaft, ulik farge", "Mange svarte"], ["gul", "eple"], ["rød", "jordbær"], ["grønn", "lime"]]);
FIG.nese = () => F.tabell([["Uten å se", "Riktige svar av 20"], ["med åpen nese", "18"], ["med klype på nesa", "7"]]);
lag({
  id: "mh6-liker", kap: "Smak og tallerken", navn: "Hvorfor liker vi ulikt?", ikon: "👅", om: "Smak, lukt, vane og forventning, og hvordan vi lærer å like noe nytt.",
  forklar: () => [
    { t: "Én i klassen elsker oliven. En annen synes de er grusomme. Hvem har rett? **Begge.** De smaker på det samme, men opplever det ulikt. Hvordan kan det ha seg?", f: F.mat("oliven", { b: 140 }) },
    { t: "Først tunga. Du har omtrent **10 000 smaksløker**, og de sitter også i ganen og i svelget. Trykk og se hvordan de virker. Alle de fem grunnsmakene kan kjennes **over hele tunga**. Kart der søtt bare sitter på tuppen, er feil.", f: F.bilde("smaksloker", { utforsk: true }) },
    { t: "Vi er født forskjellige. Noen kjenner **bitre** stoffer mye sterkere enn andre. For dem kan rosenkål eller grapefrukt smake kraftig, mens naboen knapt merker det. De er ikke kresne. De smaker faktisk noe annet!", f: rad([[F.mat("rosenkal", { b: 104 }), "rosenkål"], [F.mat("kakao", { b: 104 }), "rent kakaopulver"]], 114) },
    { t: "Prøv dette: Hold for nesa, lukk øynene, og ta en bit eple. Så en bit pære. Kjenner du forskjell? Slipp nesa. **Det meste vi kaller smak, er lukt.** Derfor smaker maten lite når du er forkjølet.", f: F.bilde("sansene", { navn: true }) },
    { t: "Også øynene og hodet er med. I forsøk har folk fått lik saft i ulike farger, og da mener mange at den røde smaker jordbær. **Forventningen** påvirker smaken. Det gjør også minner: Mat du ble syk av, kan lukte vondt i årevis. Mat fra en god kveld smaker ekstra godt.", f: F.tabell([["Samme eplesaft", "Mange svarer"], ["gul", "eple"], ["rød", "jordbær"], ["grønn", "lime"]]) },
    { t: "**Chili** er ikke en smak. Stoffet i chili lurer nervene som kjenner **varme**, så munnen tror den brenner. Vann hjelper lite, for stoffet løser seg i fett. Drikk **melk** eller ta litt yoghurt. Mynte gjør det motsatte: Den virker på nervene som kjenner kulde.", f: rad([[F.mat("chili", { b: 104 }), "«varmt»"], [F.mat("melk", { b: 104 }), "hjelper"]], 114) },
    { t: "Vi liker det vi er **vant til**. Mange barn i Mexico vokser opp med chili, og mange barn i Norge med brunost. Den gode nyheten er at vi kan **lære** å like nye smaker. Mange må smake 8–10 ganger, noen flere. En liten bit hver gang holder. Ingen skal presses." },
    { t: "Det vi liker, bestemmer hva vi kjøper og spiser. Spiser vi bare det vi kan fra før, blir maten lite variert. Snakk om mat uten å ødelegge for andre. Si heller «den er bitter for meg» enn «æsj». Da kan de andre smake selv." },
    { t: "Lag smakstest på kjøkkenet! Finn fire ting som er trygge for alle, for eksempel eple, agurk, sitron og gulost. Spør om noen har allergi. Bind for øynene på en frivillig, og la dem smake, først med klype på nesa og så uten. Skriv ned svarene, og bytt. Hva gjettet dere feil på?", f: rad([[F.mat("eple", { b: 66 }), "eple"], [F.mat("agurk", { b: 66 }), "agurk"], [F.mat("sitron", { b: 66 }), "sitron"], [F.mat("hvitost", { b: 66 }), "gulost"]], 72) }
  ],
  I: [{ b: "smaksloker", n: [2, 5], d: `2 # lok # smaksløken # er en liten knopp med mange smaksceller i
3 # pore # åpningen # er hullet der smaken slipper inn
2 # tupp # tungespissen # ligger ytterst på tunga og kjenner alle fem smakene, ikke bare søtt
3 # nerve # nerven # sender beskjed til hjernen om hva du smaker` }, { b: "sansene", n: [1, 3], d: `1 # syn # synet # sier hva du venter at maten smaker
1 # lukt # luktesansen # står for det meste av det vi kaller smak
1 # smak # smakssansen # kjenner de fem grunnsmakene
2 # horsel # hørselen # merker at knekkebrødet knaser
2 # folelse # følelsen i munnen # kjenner om maten er varm, myk eller sprø` }],
  S: [{ n: [1, 5], sp: "Hva er det du kjenner?", k: ["Smak på tunga", "Lukt i nesa", "Følelse i munnen"], hint: "Tunga kjenner bare de fem grunnsmakene. Aroma er lukt.", t: `0 # at sitronen er sur
0 # at honningen er søt
0 # at oliven er salte
0 # at grapefrukten er bitter
1 # aromaen av vanilje # Vanilje har nesten ingen smak uten nesa.
1 # aromaen av kanel
1 # aromaen av nybakt brød
1 # aromaen av jordbær
2 # at chilien brenner # Chili virker på nervene for varme.
2 # at mynten er kald # Mynte virker på nervene for kulde.
2 # at knekkebrødet er sprøtt
2 # at grøten er klumpete` }, { n: [2, 5], sp: "Hvorfor liker de eller liker de ikke maten?", k: ["Vane", "Minne", "Medfødt"], hint: "Er det noe de er vant til, noe som har hendt, eller noe de er født med?", t: `0 # Thea har spist brunost hver dag siden barnehagen
0 # Samir synes sterk mat er mild, for hjemme bruker de mye chili
0 # Emil liker suppa best slik den alltid blir laget hjemme
0 # Linh liker dilla mer nå etter å ha smakt den mange ganger
1 # Noor ble syk etter vafler og klarer ikke lukten lenger
1 # Pannekaker minner Elias om sommeren hos besteforeldre
1 # Hanna spiste jordbær på en fin tur og blir glad av dem
2 # Kofi kjenner bitre stoffer mye sterkere enn søsteren
2 # Nyfødte barn liker søtt før de har smakt noe som helst # Morsmelk er søt.
2 # Noen kjenner såpe når de spiser koriander # Det henger sammen med genene som styrer lukt.` }],
  Q: `1 # To venner smaker på samme oliven. Den ene liker den, den andre ikke. Hvem har rett? # Begge, for vi opplever smak ulikt # Den som liker den|Den som ikke liker den|Den eldste av dem # Smak er en opplevelse, ikke et svar som er rett eller galt. # Finnes det en fasit på hva som er godt?
1 # Hvor på tunga kan du kjenne søtt? # over hele tunga # bare på tuppen~Det er en gammel misforståelse.|bare på sidene|bare bakerst # Smaksløkene over hele tunga kan kjenne alle fem grunnsmakene. # Husker du tegningen med smaksløkene?
1 # Hvorfor smaker maten lite når du er forkjølet? # Du lukter dårligere # Tunga blir mindre|Maten blir kaldere av hosten|Smaksløkene flytter seg # Det meste vi kaller smak, er egentlig lukt. # Hva er det som er tett?
1 # Hva betyr det å være **vant til** en smak? # Du har smakt den mange ganger før # Du er allergisk mot den|Du har aldri smakt den|Du kan bare spise den om kvelden # Vi liker ofte det vi kjenner fra før. # Tenk på noe du spiser ofte.
1 # Hva er en fin måte å si at du ikke liker noe på? # «Den er litt bitter for meg» # «Æsj, hvem kan spise dette?»|«Alle vet at dette er vondt»|«Kast det, det er ekkelt» # Du sier hva **du** kjenner, og de andre får smake selv. # Hvilken setning handler om deg og ikke om de andre?
1 # Hva hjelper best når chili brenner i munnen? # melk # vann~Stoffet i chili løser seg ikke i vann.|varm te|brus # Stoffet løser seg i fett, og melk har fett og proteiner som tar det med seg. # Hvilken drikke har fett? # mat:chili
2 # Tabellen viser et forsøk med samme eplesaft i ulike farger. Hva viser det? # At synet påvirker smaken # At rød saft har mer sukker|At fargestoff smaker jordbær|At øynene har smaksløker # Vi venter at noe rødt smaker jordbær, og hjernen fyller på resten. # Hva var ulikt, og hva var likt? # saft
2 # Tabellen viser hvor mange som gjettet riktig matvare. Hva viser den? # At lukten er viktig for smaken # At klyper gjør maten bedre|At folk ser dårlig med klype|At alle gjetter like bra # 18 riktige med åpen nese, men bare 7 med klype. # Hva er forskjellen på de to linjene? # nese
2 # Hvor mange ganger må mange smake på noe nytt før de liker det? # 8–10 ganger eller mer # én gang er alltid nok|aldri mer enn to ganger|minst 1000 ganger # Små smaksprøver mange ganger virker bedre enn en stor porsjon én gang. # Mer enn du kanskje tror.
2 # Hvorfor liker mange små barn ikke bitre grønnsaker? # Bitter smak kan være et varsel om gift # De har ikke fått tunga ennå|Grønnsaker er bitre bare for voksne|De kan ikke kjenne søtt # Mange giftige planter er bitre, så kroppen er skeptisk til å begynne med. Den kan læres opp. # Hvilke planter er farlige i naturen?
2 # Hva er mynte og chili eksempler på? # Mat som virker på nerver for kulde og varme # Mat med to nye grunnsmaker|Mat som bare er lukt|Mat uten noe å kjenne på # Mynte kjennes kald, og chili kjennes varm, selv om de har samme temperatur. # Blir munnen egentlig kald av mynte?
2 # Hva er **aroma**? # Lukten som er en del av smaken # En fargestoffblanding|Et annet ord for salt|En slags smaksløk # Når du tygger, går luktstoffer opp i nesa bakveien, gjennom svelget. # Hva er det nesa gjør når du spiser?
3 # Hva er en **blindtest**? # Du smaker uten å vite hva det er # Du smaker i et rom uten lys|Bare folk med briller får være med|Du ser på maten uten å smake # Da blir du ikke påvirket av merke, pris eller farge. # Hva er det du ikke får vite?
3 # Hvorfor drikker folk vann mellom smaksprøvene i en test? # For å skylle bort den forrige smaken # For å bli mette fortere|Fordi vann er den sjette grunnsmaken|For å kjøle ned smaksløkene så de sover # Ellers blandes smakene, og den siste prøven får en dårlig sjanse. # Hva sitter igjen i munnen?
3 # Hvilke av disse kan påvirke om vi liker maten? # hva vi er vant til|hvordan maten ser ut|minner vi har # hvilken side av bordet saltet står på # Smak er mer enn tunga: vaner, syn, minner og stemning er med. # Hva har skjedd før du smaker?
3 # En klasse skal velge skolemat for et halvt år. Hvorfor er det lurt å gjøre mer enn å spørre hva alle liker best? # Da får de prøve noe nytt også # Da sparer de på smaksløkene|Alle liker alltid det samme|Ingen vet hva de liker # Spør vi bare om favorittene, får vi det vi kjenner fra før. Variasjon gir mer næring og flere smaker å bli glad i. # Kan du ha en favoritt du aldri har smakt?
3 # Hva er den beste forklaringen på at mat fra barndommen ofte smaker godt? # Smak og minner henger sammen i hjernen # Maten var alltid søtere før|Barn har ingen smaksløker|Gammel mat får mer umami # Lukt og minner er tett koblet. En lukt kan få deg til å huske et helt kjøkken. # Hva mer enn smaken husker du?
4 # Jonas kjenner bitre stoffer svært sterkt. Hva betyr det for Jonas? # Rosenkål kan smake kraftigere enn for andre # Jonas er allergisk mot rosenkål~Allergi handler om immunforsvaret, ikke om smak.|Jonas kan ikke kjenne søtt|Jonas må aldri spise grønnsaker # Med litt olje, salt eller ovnsbaking blir det bitre mildere. # Handler det om smak eller sykdom?
4 # Hvordan kan du gjøre rosenkål mildere for en som synes den er bitter? # Steke den i ovnen med olje og litt salt # Servere den rå med eddik|Koke den til den lukter sterkt|Fryse den ned i vann # Steking gir søte og nøttete smaker, og salt demper det bitre. # Hva skjer med smaken når noe blir brunt? # mat:rosenkal
4 # En butikk skriver «Årets favoritt!» på en ost. Hvordan kan det påvirke smaken? # Vi venter at den er god, og da smaker den bedre # Osten får mer salt av teksten|Den smaker likt for alle etterpå|Smaken blir svakere jo mer vi leser # Forventning er sterkt. Derfor er det lurt å prøve uten å se merket. # Er det tunga eller hodet som leser?
4 # Hvorfor sier vi at smak påvirker **matvalg**? # Vi kjøper oftere det vi liker # Smaken bestemmer prisen i butikken|Mat uten smak er forbudt|Vi kan bare velge det vi har smakt som baby # Derfor er det nyttig å lære å like flere ting: Da får du mer å velge i. # Hva legger du helst i kurven?
4 # Linh vil lære å like oliven. Hva er den beste planen? # Smake en liten bit av og til # Spise en hel boks på én kveld|Holde for nesa resten av livet|Vente til smaken forandrer seg av seg selv # Små biter mange ganger, gjerne sammen med noe Linh liker fra før. # Lite og ofte, eller mye og sjelden?
5 # I en test liker 15 av 20 suppe A best når de ser pakka, men bare 9 av 20 når de ikke ser den. Hva er den beste forklaringen? # Pakka gjorde at flere ventet at A var best # Suppe A ble dårligere mellom testene|Folk kan ikke smake uten å se|Noen byttet ut suppene med vann # Smaken var den samme. Det som var annerledes, var hva de visste. # Hva er det eneste som er endret?
5 # «Jeg liker ikke mat fra andre land.» Hva er det klokeste svaret? # «Kanskje du ikke er vant til smakene ennå?» # «Da må du spise opp alt sammen»|«Det er riktig, vår mat er best»|«Smak kan aldri forandre seg» # Pizza, taco og sushi var nytt for de fleste i Norge for noen tiår siden. Nå er det vanlig mat her. # Hva skjer når vi blir kjent med noe?
5 # Kan en smakstest bevise at én ost er best **for alle**? # Nei, den viser bare hva de som var med, likte # Ja, for flertallet bestemmer hva som er godt|Ja, hvis osten får minst seks stemmer|Nei, for ost kan ikke måles eller smakes # Testen er nyttig, men en annen gruppe kan svare noe annet. # Hvem har svart?
5 # Hvorfor smaker den første biten av sjokoladen ofte bedre enn den tiende? # Sansene venner seg til smaken # Sjokoladen blir saltere underveis|Smaksløkene faller av|Magen har egne smaksløker som tar over # Når du får det samme om og om igjen, merker du det mindre. Derfor er variasjon på tallerkenen godt. # Hva skjer med en lukt du har vært i lenge?`,
  P: `1 # Alle fem grunnsmakene kan kjennes over hele tunga # Søtt kan bare kjennes på tuppen av tunga
1 # Vi kan lære å like nye smaker # Liker du ikke noe første gang, vil du aldri like det
2 # Lukten er en stor del av smaken # Nesa har ingenting med smak å gjøre
2 # Chili virker på nerver for varme # Sterkt er en av de fem grunnsmakene
3 # Fargen på maten kan påvirke hva vi synes den smaker # Fargen kan aldri påvirke smaken
3 # Melk demper chili bedre enn vann # Vann demper chili best
4 # Noen kjenner bitre stoffer sterkere enn andre fra de er født # Alle kjenner bitterhet akkurat like sterkt
4 # Å ikke like noe er noe annet enn å være allergisk # Å ikke like noe er en slags allergi
5 # Forventninger kan endre hvordan noe smaker # En dyr vare smaker alltid best fordi den er dyr`,
  B: `1 # smaksløk # en liten knopp med celler som kjenner smak
1 # umami # den fyldige smaken i moden ost, sopp og kraft
2 # aroma # lukten som blir en del av smaken
2 # vane # noe du har gjort så ofte at det kjennes vanlig
3 # blindtest # å smake uten å vite hva du får
3 # forventning # det du tror kommer til å skje
4 # preferanse # det du liker best eller helst vil ha
4 # nerve # leder beskjeder fra kroppen til hjernen`,
  K: `2 # Hva skjer når du smaker på et jordbær? Begynn med det første. # Du ser at bæret er rødt|Du tygger, og safta kommer ut|Smaksløkene og nesa sender beskjed|Hjernen setter det sammen til «jordbær» # Synet er først ute, og hjernen gjør jobben til slutt. # Hva merker du før du har det i munnen?
4 # Klassen skal lage en rettferdig smakstest. Sett stegene i rekkefølge. # Bestem hva dere vil finne ut|Spør om noen har allergi|Gjør i stand like store og like varme prøver|La alle smake uten å se merket|Skriv ned svarene hver for seg|Tell opp og snakk om resultatet # Allergi må sjekkes før noen smaker, og svarene skrives før dere snakker sammen. # Hva må dere vite før dere kjøper inn?`,
  Y: `1 # Det meste vi kaller smak, er egentlig [lukt|lyd|farge]. Tunga kjenner bare de [fem|to|ti] grunnsmakene.
2 # Chili gir en følelse av [varme|kulde], og mynte gir en følelse av [kulde|varme]. Ingen av dem er en [grunnsmak|matvare].
3 # Når vi smaker noe [mange ganger|én gang], blir vi ofte vant til det. Ingen skal [presses|spørres] til å smake.
5 # I en blindtest vet du ikke hvilket [merke|bord] du smaker på. Da er det [smaken|forventningen] som bestemmer, og ikke [forventningen|smaken].`,
  X: [[1.6, 1, 5, testQ], [1.1, 1, 3, smakQ], [1.4, 2, 5, feilQ]]
});

/* ============================== ANRETNING ============================== */
/* Farger og teksturer på maten */
const FARGE = [["brokkoli", "brokkoli", "grønn"], ["salat", "salat", "grønn"], ["agurk", "agurk", "grønn"], ["erter", "erter", "grønn"], ["sukkererter", "sukkererter", "grønn"], ["tomat", "tomat", "rød"], ["paprika", "rød paprika", "rød"], ["reddik", "reddiker", "rød"], ["gulrot", "gulrot", "oransje"], ["sotpotet", "søtpotet", "oransje"], ["mais", "mais", "gul"], ["gulpaprika", "gul paprika", "gul"], ["blomkal", "blomkål", "hvit"], ["ris", "ris", "hvit"], ["pasta", "pasta", "lys gul"], ["rodkal", "rødkål", "lilla"], ["bete", "rødbete", "mørkerød"]];
const TEKST = [["knekkebrod", "knekkebrød", "sprø"], ["gulrot", "rå gulrot", "sprø"], ["reddik", "reddiker", "sprø"], ["agurk", "agurk", "sprø"], ["hasselnott", "ristede nøtter", "sprø"], ["solsikkefro", "ristede solsikkefrø", "sprø"], ["sukkererter", "sukkererter", "sprø"], ["yoghurt", "yoghurt", "kremet"], ["avokado", "moden avokado", "kremet"], ["hummus", "hummus", "kremet"], ["romme", "rømme", "kremet"], ["koktegg", "kokt egg", "myk"], ["ris", "kokt ris", "myk"], ["loff", "loff", "myk"]];
const SAMME = [["hvit", [["torskefilet", "torsk"], ["ris", "ris"], ["blomkål", "blomkal"]]], ["hvit", [["tofu", "tofu"], ["ris", "ris"], ["blomkål", "blomkal"]]], ["brun", [["karbonade", "karbonade"], ["stekt sopp", "sopp"], ["grovt brød", "grovbrod"]]], ["lys gul", [["pasta", "pasta"], ["gulost", "hvitost"], ["mais", "mais"]]]];
const fargeQ = (r, n) => { const [f, l] = r.av(SAMME), ok = r.av(FARGE.filter(x => /grønn|rød|oransje/.test(x[2]))), feil = { hvit: ["kokt pasta", "rømme", "loff", "potetmos"], brun: ["brun saus", "stekt løk", "stekt bacon", "brune bønner"], "lys gul": ["majones", "potetmos", "banan", "smør"] }[f]; return { type: "valg", sp: `På tallerkenen ligger ${og(l.map(x => x[0]))}. Alt er ${{ hvit: "hvitt", brun: "brunt", "lys gul": "lysegult" }[f]}. Hva gir mest liv til tallerkenen?`, fig: rad(l.map(x => [F.mat(x[1], { b: 84 })]), 90), svar: ok[1], feil: r.trekk(feil, 3), losning: `${ok[1] === "rød paprika" ? "Paprikaen" : stor1(ok[1])} er ${/erter$|reddiker/.test(ok[1]) ? ok[2] + "e" : ok[2]}, og fargen skiller seg ut. Da ser maten friskere ut, og du får ofte flere ulike næringsstoffer også.`, hint: "Hvilken av dem har en helt annen farge enn resten?" }; };
const MYKT = [["grønnsakssuppe som er kjørt glatt", "suppe"], ["havregrøt", "havregrot"], ["potetmos med fiskekaker", "potetmos"], ["dal med ris", "dal"], ["smoothie i skål", "smoothie"], ["shakshuka", "shakshuka"]];
const knasQ = (r, n) => { const m = r.av(MYKT), ok = r.av({ suppe: ["ristede solsikkefrø", "ovnsristede brødterninger"], havregrot: ["ristede nøtter eller frø", "eple i biter"], potetmos: ["rå gulrot i strimler", "agurksalat"], dal: ["rå rødløk og agurk", "ristede kikerter"], smoothie: ["hjemmelaget müsli", "ristede solsikkefrø"], shakshuka: ["ristet grovt brød", "agurk i terninger"] }[m[1]]), feil = ["en klatt rømme", "mer mos", "moden avokado", "kokt ris", "yoghurt", "bløtkokt egg"]; return { type: "valg", sp: `Du serverer **${m[0]}**. Alt er mykt. Hva gir en **motsetning** i tekstur?`, fig: F.rett(m[1], { b: 180 }), svar: ok, feil: r.trekk(feil, 3), losning: `${stor1(ok)} knaser mellom tennene. Når noe er mykt og noe er sprøtt, blir hver munnfull mer spennende.`, hint: "Hva lager lyd når du tygger?" }; };
FIG.tofat = () => F.bilde("anretning", { navn: ["rotete", "fin"] });
FIG.dessert = () => rad([[F.mat("yoghurt", { b: 84 }), "kremet"], [F.mat("blabaer", { b: 84 }), "saftig"], [F.mat("havregryn", { b: 84 }), "sprøtt som müsli"]], 92);
lag({
  id: "mh6-anretning", kap: "Smak og tallerken", navn: "Anretning: legg opp maten fint", ikon: "🍽️", om: "Farge, høyde, tekstur og en ren kant.",
  forklar: () => [
    { t: "Vi spiser med øynene først. Den samme maten kan se kjedelig ut på én tallerken og fristende ut på en annen. Å legge opp maten på en gjennomtenkt måte kalles **anretning**. Det koster ingenting, og det tar ett minutt.", f: F.bilde("anretning", { navn: ["rotete", "fin"] }) },
    { t: "Hva har kokken gjort? Trykk på delene.", f: F.bilde("anretning", { utforsk: { rotete: ["rotete", "Alt flyter sammen. Sausen dekker maten, og det er søl på kanten."], fin: ["fint lagt opp", "Det er akkurat den samme maten! Hver del har fått sin plass."], farger: ["farger", "Grønt, oransje og hvitt ved siden av hverandre gjør at hver farge synes."], hoyde: ["litt høyde", "En liten haug ser friskere ut enn noe som er smurt flatt utover."], kant: ["ren kant", "Tørk kanten med et fuktig papir før du serverer."] } }) },
    { t: "**Farger:** Sikt på tre ulike farger. Fisk, ris og blomkål er godt, men alt er hvitt. Med brokkoli, gulrot eller tomat ved siden av skjer det noe. Mange farger betyr også ofte mange ulike næringsstoffer.", f: rad([[F.mat("brokkoli", { b: 84 }), "grønt"], [F.mat("gulrot", { b: 84 }), "oransje"], [F.mat("rodkal", { b: 84 }), "lilla"]], 92) },
    { t: "**Tekstur** er hvordan maten kjennes i munnen. Trykk på dem. En god tallerken har minst to **motsetninger**, for eksempel en kremet suppe med sprø brødterninger.", f: F.bilde("tekstur", { utforsk: true }) },
    { t: "**Plass og høyde:** Fyll ikke tallerkenen helt ut til kanten. Legg det flate nederst, som ris eller mos. Len fisken eller kjøttet mot det. Sausen heller du **ved siden av** eller under. Da holder det sprø seg sprøtt." },
    { t: "**Pynt** skal smake noe og kunne spises: urter, frø, sitron eller litt revet ost. Persille passer ikke på en vaffel, men det gjør et bær. Dryss fra 20 centimeters høyde. Da sprer det seg jevnt.", f: rad([[F.mat("persille", { b: 84 }), "urter"], [F.mat("solsikkefro", { b: 84 }), "frø"], [F.mat("sitron", { b: 84 }), "sitron"]], 92) },
    { t: "Folk legger opp mat på mange måter. I Japan legges maten ofte i flere små skåler. I Etiopia deler mange ett stort fat med gryter på et flatt brød. På norske smørbrød bygger man i høyden. En fin matpakke er også anretning.", f: rad([[F.rett("sushi", { b: 130 }), "sushi"], [F.rett("injera", { b: 130 }), "injera"]], 140) },
    { t: "Prøv på noe enkelt. Bruk glass, så lagene synes. Pass på tre ting: farge, sprøtt mot mykt, og ren kant. Lag ett glass helt likt, men rør alt sammen. Hvilket ser best ut? Smaker de likt?", f: F.oppskrift({ tittel: "Yoghurt og bær i lag", porsjoner: 4, enhet: "glass", tid: "15 min", bilde: F.mat("yoghurt", { b: 120 }), ting: [[6, "dl", "yoghurt naturell"], [4, "dl", "bær, friske eller tint"], [2, "dl", "müsli, gjerne hjemmelaget"], [2, "ts", "honning eller sirup, hvis du vil"], ["", "", "litt frisk mynte eller et ekstra bær"]], utstyr: ["4 glass", "bolle", "skje", "tørkepapir"], steg: ["Rør honningen inn i yoghurten. Smak.", "Legg et lag bær i bunnen av hvert glass.", "Ha i yoghurt med skje. Hold skjeen midt i glasset, så kantene blir rene.", "Legg i et lag til med bær og yoghurt.", "Dryss müslien på rett før servering, så den holder seg sprø.", "Tørk kanten, og pynt med et bær."], tips: "Frosne importerte bær bør kokes i ett minutt først. Yoghurt av soya eller havre passer for dem som ikke tåler melk. Sjekk om det er nøtter i müslien." }) }
  ],
  I: [{ b: "anretning", d: `1 # rotete # den rotete tallerkenen # har søl på kanten og saus over alt
1 # fin # den pene tallerkenen # har god plass til hver del
2 # farger # fargene som skiller seg ut # er grønt og oransje ved siden av lyst
2 # hoyde # høyden # er mat som er lagt i en liten haug
2 # kant # den rene kanten # er tørket med papir før servering`, ikke: ["tall"] }, { b: "tekstur", n: [1, 3], d: `1 # spro # sprø # er mat som knaser, som knekkebrød
1 # myk # myk # er mat som gir etter når du trykker, som ferskt brød
2 # kremet # kremet # er glatt mat som legger seg rundt tunga, som yoghurt
2 # seig # seig # er mat du må tygge lenge, som tørket frukt
2 # saftig # saftig # er mat som slipper væske når du biter, som melon
2 # hard # hard # er mat som må knuses mellom tennene, som en nøtt`, ikke: ["navn"] }],
  S: [{ n: [1, 5], sp: "Hva gjør anretningen bedre, og hva gjør den dårligere?", k: ["Bedre", "Dårligere"], t: `0 # tørke kanten med et fuktig papir
0 # tre ulike farger på tallerkenen
0 # noe sprøtt ved siden av noe mykt
0 # saus ved siden av den sprø fisken # Da blir ikke skorpa bløt.
0 # litt luft mellom delene
0 # urter som passer til maten
1 # saus over alt sammen
1 # mat helt ut på kanten
1 # pynt som ikke kan spises # Den er i veien og kan havne i munnen.
1 # tre slags mos i samme farge
1 # müsli i yoghurten kvelden før # Den blir bløt.
1 # salat på glovarm tallerken` }, { n: [1, 4], sp: "Hvilken tekstur har maten?", k: ["Sprø", "Kremet", "Seig"], t: `0 # knekkebrød # # mat:knekkebrod
0 # rå gulrot # # mat:gulrot
0 # reddik # # mat:reddik
0 # ristede brødterninger
1 # yoghurt # # mat:yoghurt
1 # hummus # # mat:hummus
1 # moden avokado # # mat:avokado
1 # vaniljesaus
2 # tørkede aprikoser # Vannet er borte, så de må tygges lenge.
2 # rosiner
2 # tørket reinkjøtt
2 # karamell` }],
  Q: `1 # Hva betyr **anretning**? # Hvordan maten legges opp # Hvor lenge maten koker|Hvor maten er kjøpt|Hvem som vasker opp # Det er det siste kokken gjør før maten serveres. # Du ser det på tallerkenen.
1 # Bildet viser samme mat to ganger. Hva er forskjellen? # Hvordan den er lagt opp # Hvor gammel den er|Hvor mye den veier|Hvilken mat det er # Maten er lik, men den ene er lagt opp med plass, høyde og ren kant. # Se etter om det er samme mat. # tofat
1 # Hva gjør du med kanten av tallerkenen før du serverer? # Tørker bort søl # Smører den med saus|Dekker den med salt|Legger mat på den # En ren kant er som en ramme rundt et bilde. # Hva gjør en ramme med et bilde?
1 # Hva er **tekstur**? # Hvordan maten kjennes i munnen # Hvilken farge maten har|Hva maten heter|Hvor maten kommer fra # Sprø, myk, kremet, seig, saftig og hard er ord for tekstur. # Tenk på forskjellen mellom chips og grøt.
1 # Hvilken pynt passer best på en fiskesuppe? # frisk dill # en plastblomst|melis|et sugerør # Pynt skal passe til smaken og kunne spises. # Hva smaker godt til fisk? # rett:fiskesuppe
1 # Hva gjør du før du legger opp mat til andre? # Vasker hendene # Smaker med samme skje mange ganger|Blåser på maten så den blir kald|Tar på maten for å kjenne om den er varm # Bruk skje eller tang når du legger opp. Fingrene holdes unna. # Hva er alltid først på kjøkkenet?
2 # Hvorfor bør sausen helles ved siden av sprøstekt fisk? # Skorpa holder seg sprø # Sausen blir varmere der|Fisken blir mindre salt|Det er plass til mer saus # Væske gjør en sprø skorpe bløt på kort tid. # Hva skjer med et knekkebrød i melk?
2 # Desserten har yoghurt, blåbær og müsli. Hvorfor virker det sammen? # Den har tre ulike teksturer # Alt har samme farge|Alt er like søtt|Alt er like mykt # Kremet, saftig og sprøtt gir liv til hver skje. # Hvordan kjennes hver av dem i munnen? # dessert
2 # Når bør du drysse müsli på yoghurten? # Rett før du serverer # Kvelden før|Før yoghurten er i glasset|Etter at alle har spist # Da holder den seg sprø. # Hva skjer med müsli som ligger i yoghurt?
2 # En suppe er helt glatt. Hva gir en motsetning? # ristede frø på toppen # mer fløte|en klatt mos|enda en suppe # Noe sprøtt gjør det mer spennende å spise noe mykt. # Hva er det motsatte av glatt og mykt? # rett:suppe
2 # Hvorfor drysser kokker urtene fra litt høyde? # De sprer seg jevnt # De blir varme av lufta|De rekker å tørke|De mister smaken på veien # Drysser du tett på, havner alt i én haug. # Hvordan faller snø?
2 # Hvorfor lar vi det være litt tom plass på tallerkenen? # Maten synes bedre # Det er for å spise mindre|Tallerkenen blir varmere|Da kan du bruke fingrene # Luft rundt maten gjør at øyet finner det viktigste. Er du mer sulten, forsyner du deg en gang til. # Hva skjer med et bilde uten luft?
3 # Du har torsk, potetmos og blomkål. Hva bør du endre for å få en fin tallerken? # Bytte blomkålen med brokkoli og gulrot # Ha mer potetmos over fisken|Bruke en hvit tallerken og hvit saus|Mose alt sammen # Da får du farger, og sprø grønnsaker ved siden av det myke. # Hvilken farge har alt?
3 # Hva er riktig rekkefølge når du bygger i høyden? # Det flate nederst, og det lette øverst # Det lette nederst, og det tunge øverst|Sausen øverst, og pynten under|Alt ved siden av hverandre på kanten # Mos eller ris holder resten oppe, og urtene ligger øverst. # Hva står støtt?
3 # Hvilke av disse er en god **motsetning** i tekstur? # kremet suppe og sprø frø|myk grøt og knasende nøtter # potetmos og hvit saus|knekkebrød og rå gulrot # Potetmos og hvit saus er begge myke, og knekkebrød og rå gulrot knaser begge to. # Finn det som er mykt, og se om det får noe sprøtt ved siden av.
3 # Hvorfor legges sushi ofte opp i rekker med lik avstand? # Det er ryddig, og hver bit er lett å ta # Bitene må ikke bli kjent med hverandre|Risen koker videre på fatet|Rekker gjør fisken varm # I Japan er det vanlig å legge vekt på orden og luft i anretningen. # Hvordan spises sushi? # rett:sushi
3 # Hvordan får du en matpakke til å se fristende ut klokka elleve? # Pakke det våte for seg # Legge tomaten rett på brødet kvelden før|Riste boksen godt|Klemme alt sammen i én pose # Agurk og tomat i en egen boks holder brødet tørt og fargene friske. # Hva gjør brødet bløtt?
3 # Du har litt av en rød, en grønn og en gul grønnsak. Hvordan får du mest ut av fargene? # Kutte dem likt og blande fargene # Legge alt av én farge under de andre|Koke dem sammen til alt er brunt|Skjule dem i sausen # Like biter i ulike farger ser ryddig og friskt ut. # Hva skjer når noe koker for lenge?
4 # To kokker serverer lik lasagne. Den ene legger den rett fra ovnen, den andre lar den hvile i ti minutter. Hvilken får pene stykker? # Den som lar den hvile # Den som serverer med en gang~Varm lasagne flyter ut.|Begge får helt like stykker|Ingen, for lasagne kan ikke deles # Sausen stivner litt når den blir mindre varm. # Hva skjer med stivelsen i sausen når den kjølner?
4 # Hvorfor beholder brokkoli grønnfargen best når den kokes kort? # Lang koking ødelegger det grønne fargestoffet # Fargen fordamper med en gang vannet er varmt|Brokkoli blir grønn bare i kulde|Vannet farger den gul # Kok den i 3–4 minutter, og hell av vannet med en gang. # Hvordan ser brokkoli ut som har kokt i en halv time?
4 # Hvilket råd er best for en buffé til hele klassen? # Lave fat med litt om gangen, og påfyll # Ett dypt fat med alt blandet|Alt fram tidlig, så det rekker å synke sammen|Små skilt som dekker maten # Da er maten fin hele tiden, og den står framme kortere. Skriv skilt med allergener. # Hvordan ser det ut når de siste skal forsyne seg?
4 # En kokk sier: «Pynten skal fortelle hva maten smaker.» Hvilken pynt følger rådet? # sitronskive på sitronkake # persille på sitronkake|sitron på sjokoladepudding uten sitron i|en papirparaply i suppa # Pynten er et hint. Da stemmer det du ser, med det du smaker. # Hva venter du når du ser sitron?
4 # Hvorfor kan samme mat smake bedre på en fin tallerken? # Vi venter at den er god # Tallerkenen gir fra seg salt|Fin mat har alltid mer sukker|Synet slår av smaksløkene # Forventningen er en del av smaken. # Husk forsøket med saft i ulike farger.
5 # Hva er den beste grunnen til å legge arbeid i anretningen av skolelunsjen? # Flere får lyst til å smake # Maten blir sunnere av å ligge pent|Da trenger ingen å vaske opp|Kokken får bedre tid # Det er den samme næringen, men maten hjelper bare hvis den blir spist. # Hva skjer når maten ser god ut?
5 # Du skal legge opp en tallerken på bare **brune** ting: kjøttkaker, brun saus og stekt løk. Hva hjelper mest uten å endre retten? # erter, gulrøtter og litt tyttebær # mer brun saus på toppen|en brun tallerken|å kutte kjøttkakene i biter # Grønt, oransje og rødt gir farge. Tyttebær gir også syre mot det fete. # Hvilke farger mangler? # rett:kjottkaker
5 # Hvorfor er det **ikke** galt å spise fra ett stort, felles fat? # Måten vi serverer på, er kultur # Fordi store fat har sterkere bakterier|Fordi små fat er ulovlige|Fordi maten smaker likt overalt # Mange steder i verden er et felles fat et tegn på vennskap. Rene hender er viktig. # Finnes det bare én riktig måte?
5 # Hvordan kan du **vurdere** en tallerken rettferdig? # Se etter farge, plass, tekstur og ren kant # Bare si om du liker maten eller ikke|Telle hvor mange biter det er|Spørre hva den kostet # Når alle bruker de samme punktene, kan dere sammenligne og gi hverandre gode råd. # Hva har du lært å se etter?`,
  P: `1 # Synet er med når vi spiser # Vi merker ikke hvordan maten ser ut
1 # Pynt bør kunne spises # Pynt bør være av plast så den holder seg
2 # Motsetninger som sprøtt og mykt gjør maten spennende # Alt på tallerkenen bør ha samme tekstur
2 # Saus kan gjøre det sprø bløtt # Saus gjør det sprø enda sprøere
3 # Kort koketid holder grønnsakene grønne # Grønnsaker blir grønnere jo lenger de koker
3 # Mange farger betyr ofte flere ulike næringsstoffer # Fargen på maten forteller hvor mye den koster
4 # Anretning endrer ikke næringen i maten # Mat blir sunnere av å bli lagt fint opp
5 # Måten vi legger opp mat på, varierer mellom kulturer # Det finnes bare én riktig måte å legge opp mat på`,
  B: `1 # anretning # hvordan maten legges opp
1 # tekstur # hvordan maten kjennes i munnen
2 # kremet # glatt og fyldig i munnen
2 # motsetning # to ting som er ulike, som sprøtt og mykt
2 # garnityr # det som pynter og hører til retten
3 # porsjon # maten til én person
3 # buffé # et bord der alle forsyner seg selv
4 # komponent # en av delene på tallerkenen`,
  K: `1 # Du skal legge opp en middag. Sett stegene i rekkefølge. # Vask hendene|Legg risen på tallerkenen|Legg fisken på risen|Tørk kanten ren|Server mens maten er varm # Det flate først, så det som skal ligge oppå, og til slutt en ren kant. # Hva gjør du før du tar i maten?
3 # Du bygger en dessert i glass. Hva er riktig rekkefølge? # bær i bunnen|yoghurt over bærene|müsli på toppen|ett bær som pynt # Müslien skal på rett før servering, ellers blir den bløt. Pynten kommer helt til slutt. # Hva må holde seg sprøtt?`,
  Y: `1 # En ren [kant|gaffel] rundt maten virker som en ramme. Pynten skal kunne [spises|vaskes].
2 # Til en [kremet|sprø] suppe passer noe [sprøtt|kremet], for eksempel ristede [frø|bananer].
3 # Det [flate|lette] legges nederst, og [urtene|risen] øverst.
4 # Brokkoli er [grønnest|brunest] når den koker [kort|lenge]. Lang koking ødelegger [fargen|vannet].`,
  X: [[1.7, 1, 4, fargeQ], [1.7, 1, 5, knasQ]]
});

/* ============================== VITAMINER ============================== */
/* Hva maten er en god kilde til. «ja» er gode kilder, «litt» er stoffer den også har noe av (brukes aldri som galt svar) */
const KILDE = [
  ["gulrot", "gulrot", ["A"], []], ["paprika", "rød paprika", ["C"], ["A", "folat"]], ["kiwi", "kiwi", ["C"], ["folat"]], ["appelsin", "appelsin", ["C"], ["folat"]], ["jordbaer", "jordbær", ["C"], ["folat"]], ["brokkoli", "brokkoli", ["C", "folat"], ["A", "kalsium"]], ["spinat", "spinat", ["folat"], ["A", "C", "jern", "kalsium"]],
  ["linser", "linser", ["folat", "jern"], []], ["bonner", "grønne bønner", ["folat"], ["A", "C"]], ["laks", "laks", ["D", "B12"], ["A", "jod"]], ["torsk", "torsk", ["jod", "B12"], ["D"]], ["egg", "egg", ["A", "D", "B12", "jod"], ["folat", "jern"]], ["melk", "melk", ["B12", "kalsium", "jod"], ["A", "D"]], ["yoghurt", "yoghurt", ["kalsium", "jod"], ["B12", "A", "D"]],
  ["hvitost", "gulost", ["kalsium"], ["A", "B12", "jod", "D"]], ["brunost", "brunost", ["jod", "kalsium"], ["B12", "A", "jern"]], ["leverpostei", "leverpostei", ["jern", "A", "B12"], ["folat", "C"]], ["havregryn", "havregryn", ["jern"], ["folat"]], ["grovbrod", "grovt brød", ["jern"], ["folat", "jod"]],
  ["ris", "hvit ris", [], ["folat", "jern"]], ["agurk", "agurk", [], ["C"]], ["eple", "eple", [], ["C"]], ["sukker", "sukker", [], []], ["loff", "loff", [], ["folat", "jern", "jod"]], ["pasta", "pasta", [], ["folat", "jern"]], ["vann", "vann", [], ["kalsium"]]
];
const STOFFNAVN = { A: "vitamin A", C: "vitamin C", D: "vitamin D", B12: "vitamin B12", folat: "folat", jern: "jern", kalsium: "kalsium", jod: "jod" };
const VGJOR = { A: "hjelper synet, huden og immunforsvaret", C: "hjelper immunforsvaret og gjør at kroppen tar opp mer jern", D: "hjelper kroppen med å ta opp kalsium til bein og tenner", B12: "trengs for å lage røde blodceller", folat: "trengs når kroppen lager blod og nye celler", jern: "frakter oksygen rundt med blodet", kalsium: "gjør bein og tenner sterke", jod: "styrer hvor fort kroppen bruker energi" };
const KHINT = { A: "Tenk oransje grønnsaker, egg og lever.", C: "Tenk frukt, bær og grønnsaker som er friske.", D: "Tenk fet fisk og egg.", B12: "Det finnes bare i mat fra dyr.", folat: "Tenk grønne blader og belgvekster.", jern: "Tenk grovt korn, linser og lever.", kalsium: "Tenk melk og ost.", jod: "Tenk på havet og på meieriet." };
const kildeQ = l => (r, n) => {
  const s = r.av(l), god = KILDE.filter(x => x[2].includes(s)), darlig = KILDE.filter(x => !x[2].includes(s) && !x[3].includes(s)), b = 74;
  const to = n > 3 && r.sjanse(.4) ? r.bland(KILDE.filter(x => x[2].filter(y => l.includes(y)).length > 1))[0] : null; if (to) { const [p, q] = r.trekk(to[2].filter(y => l.includes(y)), 2), f = KILDE.filter(x => [p, q].some(y => !x[2].includes(y) && !x[3].includes(y))), nesten = f.filter(x => x[2].includes(p) || x[2].includes(q)), ff = r.trekk(nesten, Math.min(2, nesten.length)); return { type: "valg", sp: `Hvilken matvare er en god kilde til **både ${STOFFNAVN[p]} og ${STOFFNAVN[q]}**?`, svar: bit("mat:" + to[0], to[1], b), feil: ff.concat(r.trekk(f.filter(x => !ff.includes(x)), 3 - ff.length)).map(y => bit("mat:" + y[0], y[1], b)), losning: `${stor1(to[1])} har mye av begge. ${stor1(STOFFNAVN[p])} ${VGJOR[p]}, og ${STOFFNAVN[q]} ${VGJOR[q]}.`, hint: `${KHINT[p]} ${KHINT[q]}` }; }
  if (n > 3 || n > 2 && r.sjanse(.5)) { const g = r.trekk(god, Math.min(god.length, r.hel(2, 3))); return { type: "flervalg", sp: `Hvilke av disse er gode kilder til **${STOFFNAVN[s]}**? Velg alle som passer.`, riktige: g.map(x => bit("mat:" + x[0], x[1], b)), feil: r.trekk(darlig, 5 - g.length).map(x => bit("mat:" + x[0], x[1], b)), losning: `${stor1(og(god.map(x => x[1])))} er gode kilder til ${STOFFNAVN[s]}, som ${VGJOR[s]}.`, hint: KHINT[s] }; }
  const x = r.av(god); return { type: "valg", sp: `Hvilken matvare er en god kilde til **${STOFFNAVN[s]}**?`, svar: bit("mat:" + x[0], x[1], b), feil: r.trekk(darlig, 3).map(y => bit("mat:" + y[0], y[1], b)), losning: `${stor1(x[1])} har mye ${STOFFNAVN[s]}, som ${VGJOR[s]}.`, hint: KHINT[s] };
};
/* C-vitamin i mengder. Milligram per 100 g (Matvaretabellen) */
const VITC = [["rød paprika", 126, "paprika"], ["kiwi", 91, "kiwi"], ["appelsin", 54, "appelsin"]];
const cTall = (r, n) => { const x = r.av(VITC), g = r.av(n < 4 ? [50, 200, 300] : [50, 150, 200, 250]), s = x[1] * g / 100; return { type: "tall", sp: `100 g ${x[0]} har omtrent **${x[1]} mg** vitamin C. Hvor mye er det i **${g} g**?`, fig: F.mat(x[2], { b: 120 }), svar: s, enhet: "mg", tol: .5, losning: `${g} g er ${tall(g / 100)} ganger 100 g. ${tall(g / 100)} · ${x[1]} = **${tall(s)} mg**.`, hint: g === 50 ? "50 g er halvparten av 100 g." : `Hvor mange ganger 100 g er ${g} g?` }; };
const cSoyle = (r, n) => { const [a, b] = r.trekk(VITC, 2).sort((x, y) => y[1] - x[1]), fig = F.soyler(r.bland(VITC).map(x => [x[0], x[1]]), { over: true }); return n < 3 ? { type: "valg", sp: "Søylene viser milligram vitamin C i 100 g. Hva har mest?", fig, valg: VITC.map(x => x[0]), svar: "rød paprika", losning: "Rød paprika har 126 mg per 100 g. Det er mer enn dobbelt så mye som appelsin!", hint: "Se etter den høyeste søylen." } : { type: "tall", sp: `Søylene viser milligram vitamin C i 100 g. Hvor mye **mer** har ${a[0]} enn ${b[0]}?`, fig, svar: a[1] - b[1], enhet: "mg", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]} mg**.`, hint: "Trekk den minste fra den største." }; };
/* Noe mangler i ukemenyen: hva hjelper? */
const MENY = [["pasta med olje, hvitt brød, ris og kylling", "C", "Det er ingen frukt eller grønnsaker her, og det er der vi finner vitamin C."], ["taco med kjøttdeig, kylling med ris og omelett uten grønnsaker", "folat", "Folat finnes i belgvekster og grønne blader, og ingen av delene er med her."], ["pølser, kjøttkaker, kylling og pasta", "D", "Fet fisk er den beste matkilden til vitamin D."], ["grønnsakssuppe, linsegryte og bønneburger, og ingen mat fra dyr", "B12", "B12 finnes naturlig bare i mat fra dyr."]];
const MBYTTE = { C: ["en appelsin eller litt paprika hver dag", "kiwi og brokkoli til maten"], folat: ["bønner i tacoen og spinat i omeletten", "en linserett og litt brokkoli"], D: ["laks til middag én av dagene", "makrell på brødskiva"], B12: ["plantedrikk som er tilsatt vitamin B12", "et B12-tilskudd, som en voksen passer på"] };
const menyQ = (r, n) => { const x = r.av(MENY), s = x[1], andre = { C: ["mer hvit ris til kyllingen", "et egg til pastaen", "ekstra olje på pastaen"], folat: ["mer hvit ris til kyllingen", "mer revet ost på pizzaen", "ekstra rømme i tacoen"], D: ["mer pasta til kjøttkakene", "ketchup og sennep til pølsene", "en appelsin etter maten"], B12: ["flere gulrøtter i suppa", "dobbelt så mye linser", "en appelsin etter maten"] }[s]; return { type: "valg", sp: `En familie har spist dette i flere uker: **${x[0]}**. Maten har lite **${STOFFNAVN[s]}**. Hva hjelper?`, svar: r.av(MBYTTE[s]), feil: andre, losning: x[2], hint: { C: "Hva slags mat er det mye vitamin C i?", folat: "Tenk belgvekster og grønne blader.", D: "Tenk fet fisk.", B12: "Finnes det naturlig i planter?" }[s] }; };
FIG.dsol = () => F.tabell([["Måned", "D-vitamin fra sol i Norge"], ["juni", "mye"], ["september", "litt"], ["desember", "nesten ingenting"]]);
FIG.kokc = () => F.tabell([["Brokkoli", "Vitamin C igjen (tenkt forsøk)"], ["rå", "100 %"], ["dampet i 4 min", "85 %"], ["kokt i mye vann i 15 min", "45 %"]]);
lag({
  id: "mh6-vitaminer", kap: "Vitaminer og mineraler", navn: "Vitaminer: små og viktige", ikon: "🍊", om: "A, B, C og D: hva de gjør, og hvor du finner dem.",
  forklar: () => [
    { t: "I seilskutetiden ble mange sjøfolk syke på lange turer. Tannkjøttet blødde, og sår grodde ikke. De hadde tørt brød og salt kjøtt, men nesten aldri frukt. I 1747 ga en skipslege noen av dem appelsiner og sitroner, og de ble raskt bedre! Det de manglet, var **vitamin C**. Sykdommen heter skjørbuk.", f: F.mat("appelsin", { b: 140 }) },
    { t: "**Vitaminer** er stoffer kroppen trenger i bitte små mengder. De gir ikke energi, men de hjelper kroppen å gjøre jobben sin. Vi lager nesten ingen av dem selv, så de må komme fra maten. Det finnes 13 stykker. Her lærer du de viktigste.", f: F.bilde("naering", { navn: ["vitc", "vitd", "b12", "folat"] }) },
    { t: "**A og C** finner du mye av i grønnsaker, frukt og bær.\n\n· **Vitamin A** bidrar til normalt syn, hud og immunforsvar. Gulrot, egg og lever.\n· **Vitamin C** bidrar til immunforsvaret og til sterk hud og tannkjøtt. Og det **hjelper deg å ta opp jern**. Paprika, kiwi, appelsin, bær, kål og potet.", f: rad([[F.mat("gulrot", { b: 84 }), "A"], [F.mat("paprika", { b: 84 }), "C"], [F.mat("kiwi", { b: 84 }), "C"]], 92) },
    { t: "**B-vitaminene** er en hel familie. To av dem skal du kjenne:\n\n· **Folat** trengs når kroppen lager blod. Grønne blader, bønner og linser.\n· **B12** trengs til røde blodceller og nerver. Det finnes bare i mat **fra dyr**: fisk, kjøtt, egg og melk. Den som bare spiser planter, må velge mat som er tilsatt B12, eller ta tilskudd.", f: rad([[F.mat("spinat", { b: 66 }), "folat"], [F.mat("linser", { b: 66 }), "folat"], [F.mat("egg", { b: 66 }), "B12"], [F.mat("melk", { b: 66 }), "B12"]], 72) },
    { t: "**Vitamin D** hjelper kroppen å ta opp **kalsium** til beina. Vi får det fra fet fisk, tran og egg, og litt fra melk og margarin som er tilsatt D. Huden lager det også når sola skinner på den. Men i Norge står sola for lavt om vinteren. Derfor er tilskudd, som tran, aktuelt for mange fra oktober til april. Snakk med en voksen om det.", f: rad([[F.mat("laks", { b: 104 }), "fet fisk"], [F.mat("egg", { b: 104 }), "egg"]], 114) },
    { t: "Hvorfor får gulroten selskap av litt olje? Vitamin A og D løser seg i **fett**. Kroppen tar dem bedre opp når det er litt fett i måltidet. Vitamin C og B løser seg i **vann**. Koker du brokkoli lenge i mye vann, havner mye av vitaminet i vannet du heller ut. Bruk lite vann og kort tid, eller lag suppe, så drikker du det opp igjen.", f: F.bilde("varmemetoder", { navn: ["koke", "dampe"] }) },
    { t: "Trenger vi vitaminpiller? De fleste får det de trenger av **variert mat**, bortsett fra D om vinteren. Mer er ikke bedre: For mye vitamin A og D kan være skadelig. Appelsin har dessuten fiber og mye annet som ikke er i pilla. Vitaminer i godteriform er tilskudd, ikke snop.", f: F.bilde("matregnbue", {}) },
    { t: "Lag en råkost med vitaminer i tre farger. Olje og frø gir fettet som vitamin A trenger. Spis den til noe med jern, som linser eller grovt brød, så hjelper C-vitaminet til.", f: F.oppskrift({ tittel: "Råkost med appelsin", porsjoner: 4, tid: "15 min", voksen: "med kniven, rivjernet og komfyren", bilde: F.rett("rakost"), ting: [[4, "", "gulrøtter"], [1, "", "rød paprika"], [2, "", "appelsiner"], [1, "ss", "rapsolje"], [2, "ss", "solsikkefrø"], [1, "krm", "salt"]], utstyr: ["rivjern", "skreller", "skjærefjøl", "grønnsakskniv", "bolle", "stekepanne"], steg: ["Skyll grønnsakene, og skrell gulrøttene.", "Riv gulrøttene. Pass på fingrene når det bare er en liten bit igjen.", "Kutt paprikaen i tynne strimler.", "Press saften av den ene appelsinen. Skrell den andre, og kutt den i biter.", "Bland alt med olje og salt.", "Rist frøene i tørr panne i et par minutter, og dryss dem over."], tips: "Lag den rett før dere skal spise. Vitamin C blir mindre når maten står kuttet lenge." }) }
  ],
  I: [{ b: "naering", n: [2, 4], d: `2 # vitc # vitamin C # hjelper immunforsvaret og finnes i paprika og kiwi
2 # vitd # vitamin D # hjelper beina og finnes i fet fisk
3 # b12 # vitamin B12 # trengs til røde blodceller og finnes bare i mat fra dyr
3 # folat # folat # trengs når kroppen lager blod, og finnes i grønne blader`, ikke: ["navn", "tall"], sp: "Hvilket vitamin har mye av det i maten der spørsmålstegnet står?", hv: "Hvor finner du" }],
  S: [{ n: [1, 4], sp: "Er dette en god kilde til vitamin C eller til vitamin D?", k: ["Vitamin C", "Vitamin D"], hint: "D finner du i fet fisk og egg.", t: `0 # paprika # # mat:paprika
0 # kiwi # # mat:kiwi
0 # appelsin # # mat:appelsin
0 # jordbær # # mat:jordbaer
0 # brokkoli # # mat:brokkoli
0 # solbær # # mat:solbaer
1 # laks # Fet fisk er best. # mat:laks
1 # egg # Det meste sitter i plommen. # mat:egg
1 # makrell # # mat:makrell
1 # tran # Tran er olje fra torskelever.` }, { n: [3, 5], sp: "Hva løser vitaminet seg i?", k: ["Fett", "Vann"], hint: "A og D tas best opp med litt olje.", t: `0 # vitamin A i gulrot # Litt olje hjelper kroppen å ta det opp.
0 # vitamin D i laks
0 # vitamin A i egg
0 # vitamin D i tran
1 # vitamin C i brokkoli # Det lekker ut i kokevannet.
1 # folat i spinat
1 # vitamin C i potet
1 # vitamin B12 i melk` }],
  Q: `1 # Hvorfor trenger kroppen vitaminer? # De hjelper kroppen å gjøre jobben sin # De gir oss mest energi av alt vi spiser~Energien kommer fra karbohydrat, fett og protein.|De gjør oss mette når vi har lite mat|De farger maten # Vi trenger bare bitte små mengder, men uten dem blir vi syke. # Er det mye eller lite vi trenger av dem?
1 # Hvilket vitamin er det mye av i kiwi og paprika? # vitamin C # vitamin D|vitamin B12|ingen vitaminer # Frukt, bær og grønnsaker er de beste kildene til vitamin C. # Det var det sjøfolkene manglet. # mat:kiwi,paprika
1 # Hva gjør vitamin A? # Hjelper synet og huden # Lager lyd|Gjør oss høyere på én natt|Kjøler ned kroppen # Gulrot, egg og lever er gode kilder. # Hva sier folk om gulrøtter?
1 # Hvor får vi vitamin D fra om sommeren, i tillegg til maten? # sola # månen|snøen|havluft # Huden lager vitamin D når sola skinner på den. # Det er noe det er mye av i juni.
1 # Hvordan får de fleste nok vitaminer? # ved å spise variert mat # ved å ta mange piller|ved å spise bare frukt|ved å drikke mye vann # Ulike matvarer har ulike vitaminer. Ingen matvare har alt. # Kan én matvare gi deg alt?
1 # Hva manglet sjøfolkene som fikk skjørbuk? # vitamin C # sukker|vitamin D|kjøtt # De spiste nesten aldri frukt og grønnsaker på lange turer. # Hva ble de friske av?
2 # Hvilket vitamin finnes naturlig bare i mat fra dyr? # B12 # C|folat|A # Derfor må den som bare spiser planter, bruke mat tilsatt B12 eller tilskudd. # Det har et tall i navnet.
2 # Hvorfor er det lurt å spise appelsin eller paprika til linsegryta? # Vitamin C hjelper kroppen å ta opp jernet # Vitamin C gjør at linsene koker dobbelt så fort|Appelsin tar bort smaken av linser|Linser har for mye vitamin D # Jern fra planter tas bedre opp når det er vitamin C i måltidet. # Hvilke to stoffer samarbeider? # rett:dal
2 # Tabellen viser vitamin D fra sol i Norge. Hvorfor er tilskudd aktuelt om vinteren? # Sola står for lavt til at huden lager det # Vi trenger ikke sterke bein om sommeren, bare om vinteren|Fisken har ingen D om vinteren|Kulde ødelegger vitaminet i kroppen # Fra oktober til april lager huden nesten ikke vitamin D. # Se på desember. # dsol
2 # Hva trenger kroppen **folat** til? # å lage blod # å se i mørket|å svette|å fordøye melk # Folat er et B-vitamin. Grønne blader, bønner og linser har mye. # Tenk på grønne blader og belgvekster.
2 # Hva hjelper vitamin D kroppen med å ta opp? # kalsium # vann|sukker|fiber # Derfor hører D og kalsium sammen når beina skal bli sterke. # Det finnes i melk og bygger bein.
2 # Hvilke av disse er vitaminer? # folat|B12 # protein|fiber # Protein og fiber er også viktige, men de er ikke vitaminer. # Hvilke hører til B-familien?
3 # Tabellen viser et tenkt forsøk med brokkoli. Hva er best å gjøre for å ta vare på vitamin C? # Dampe den kort # Koke den lenge i mye vann|La den stå i vann over natta|Koke den to ganger # Vitamin C løser seg i vann og ødelegges av lang varme. # Hvilken måte å varme på har høyest tall? # kokc
3 # Hvorfor er det lurt med litt olje i råkost av gulrot? # Fett hjelper opptaket av vitamin A # Oljen lager nytt vitamin C i gulroten|Gulrot uten olje kan være giftig|Oljen gjør gulroten søtere # A og D er fettløselige vitaminer. # Hva løser vitamin A seg i?
3 # Hva er sant om å ta mye mer av et vitamin enn du trenger? # Noen vitaminer kan da være skadelige # Du blir friskere jo mer du tar|Kroppen lagrer alltid resten til neste år|Det gjør at du slipper å spise # For mye A og D kan skade. Følg det som står på pakka, og ta det sammen med en voksen. # Er mer alltid bedre?
3 # En suppe koker med grønnsaker. Hvor blir det av vitamin C som lekker ut i vannet? # Noe er i suppa, og den spiser du # Alt sammen fordamper opp i vifta|Det blir til vitamin D|Det setter seg fast i kjelen # Derfor er suppe en fin måte å ta vare på vitaminer. Lang koking ødelegger likevel noe. # Hva skjer med kokevannet i en suppe?
3 # Hvilke matvarer gir vitamin A? # gulrot|egg|leverpostei # sukker|agurk # Oransje grønnsaker har et stoff som kroppen gjør om til vitamin A. # Noe oransje og noe fra dyr.
3 # Hvorfor er ikke ett eple hver dag nok til å dekke alle vitaminene? # Hver matvare har bare noen av dem # Epler har ingen næring|Kroppen vil ikke ha to like epler|Vitaminene i eple er for store # Bytt mellom frukt, grønt, fisk, korn og melk. Da utfyller de hverandre. # Hva mangler et eple? # mat:eple
4 # På en pose med vitaminbjørner står det «Ta to om dagen». Lillebror vil ha ti. Hva sier du? # «Det er tilskudd, ikke godteri» # «Ti er bedre enn to»|«Ta dem, så slipper du middag»|«Bare hvis du løper etterpå» # For mye av noen vitaminer kan være skadelig. Oppbevar dem utilgjengelig for små barn. # Hvorfor står det et tall på posen?
4 # En klassekamerat spiser ingen mat fra dyr. Hva er lurt å passe på? # Å få nok vitamin B12 # Å spise mye mer ris enn før|Å slutte med bønner|Å drikke mer vann enn andre # B12 kommer da fra mat som er tilsatt det, eller fra tilskudd. Plantekost kan være sunn når den er variert og B12 er på plass. # Hvilket vitamin finnes ikke naturlig i planter?
4 # Hvorfor blir en kuttet paprika fattigere på vitamin C når den står lenge? # Luft og lys bryter det ned # Vitaminet trekker inn i fjøla og blir der|Paprikaen lager vitamin D i stedet|Det blir til sukker når det blir mørkt # Kutt grønnsaker nær måltidet, og ha dem i boks med lokk. # Hva kommer til når du åpner den?
4 # I gamle dager fikk mange barn langs kysten en skje tran om vinteren. Hvorfor var det lurt? # Den har D-vitamin når sola er borte # Den gjorde at barna ikke ble sultne på skolen|Den har mye C-vitamin|Den gjorde vannet trygt # Tran er olje fra lever av torsk, og er rik på vitamin D og A. # Hva mangler vi om vinteren?
4 # Hva er den beste grunnen til å velge en appelsin framfor en C-vitaminpille? # Appelsinen har fiber og mye annet også # Appelsinen har mer vitamin C enn noe annet|Piller har aldri vitaminer i seg|Appelsinen virker fortere enn piller # Mat er mer enn ett stoff. Derfor anbefales variert mat først. # Hva mer er det i en appelsin?
5 # Et prosjekt sier: «Barn som spiser mye frukt, er sjeldnere syke. Altså er det frukten.» Hva bør du spørre om? # Er det noe annet som også er ulikt? # Hvor mange epler er det på et tre?|Er frukten fra Norge?|Hvem kom først på skolen? # De som spiser mye frukt, kan også sove mer eller være mer ute. Da vet vi ikke hva som gir forskjellen. # Kan det ha en annen årsak?
5 # Paprika har 126 mg og appelsin 54 mg vitamin C per 100 g. Hvor mye appelsin må du spise for å få like mye som i 100 g paprika? # litt over 200 g # omtrent 50 g|akkurat 100 g|nesten 1 kg # 126 : 54 er omtrent 2,3, altså omtrent 230 g. # Hvor mange ganger går 54 i 126?
5 # Hvorfor er ikke potet «bare fyll»? # Den gir oss også vitamin C # Den har mer B12 enn fisk|Den er en grønn grønnsak|Den har vitamin D fra jorda # Poteten har ikke mest per 100 g, men når vi spiser den ofte, blir det mye til sammen. # Hva betyr det at vi spiser **mye** av noe? # mat:potet
5 # «Denne juicen kurerer forkjølelse!» Hva er galt med påstanden? # Mat kan ikke kurere forkjølelse # Juice har aldri noe vitamin C i seg|Forkjølelse finnes ikke om vinteren|Det er bare melk som kurerer # Vitamin C bidrar til at immunforsvaret virker normalt. Å love at mat gjør deg frisk, er ikke lov i reklame. # Er det det samme å hjelpe til og å gjøre frisk?`,
  P: `1 # Vi trenger bare små mengder av vitaminene # Vitaminer gir kroppen mest energi
1 # Ulike matvarer har ulike vitaminer # Alle matvarer har de samme vitaminene
2 # Vitamin C øker opptaket av jern # Vitamin C stopper kroppen fra å ta opp jern
2 # Huden lager vitamin D når sola skinner # Huden lager vitamin C når sola skinner
3 # Vitamin C løser seg i vann # Vitamin C løser seg bare i fett
3 # For mye vitamin A og D kan være skadelig # Du kan ikke få for mye av noe vitamin
4 # B12 finnes naturlig i fisk, kjøtt, egg og melk # B12 er det mest av i epler og gulrøtter
4 # Lang koking i mye vann gir mindre vitamin C # Grønnsaker får mer vitamin C jo lenger de koker
5 # Vitamin C bidrar til et normalt immunforsvar # Vitamin C kurerer forkjølelse`,
  B: `1 # vitamin C # finnes i frukt og grønt og hjelper opptaket av jern
1 # vitamin D # finnes i fet fisk og lages i huden av sol
2 # vitamin A # finnes i gulrot og egg og hjelper synet
2 # vitamin B12 # finnes bare i mat fra dyr
2 # folat # finnes i grønne blader, bønner og linser
3 # tilskudd # vitaminer eller mineraler i pille, dråper eller tran
3 # skjørbuk # sykdom vi får av for lite vitamin C
4 # fettløselig # tas best opp sammen med litt fett`,
  Y: `1 # Vitamin [C|D|B12] finner du i kiwi og paprika. Vitamin [D|C] finner du i laks og egg.
2 # Vitamin D hjelper kroppen å ta opp [kalsium|jern]. Vitamin C hjelper kroppen å ta opp [jern|kalsium].
3 # Vitamin A løser seg i [fett|vann]. Derfor er litt [olje|saft] godt på gulrøttene.
4 # For å ta vare på vitamin C bør grønnsaker kokes [kort|lenge] i [lite|mye] vann.`,
  X: [[2.2, 1, 5, kildeQ(["A", "C", "D", "B12", "folat"])], [.9, 2, 5, cTall], [.8, 1, 4, cSoyle], [1.2, 3, 5, menyQ]]
});

/* ============================== MINERALER ============================== */
/* Mineraler i vanlige porsjoner: [vare, porsjon i gram, tekst, per 100 g] */
const JERN = [["havregryn", 40, "1 dl havregryn (40 g)", 4.1, "havregryn"], ["kokte linser", 150, "en porsjon kokte linser (150 g)", 2.4, "linser"], ["leverpostei", 30, "leverpostei på to skiver (30 g)", 6.7, "leverpostei"]];
const KALS = [["lettmelk", 200, "et glass lettmelk (200 g)", 132, "melk"], ["gulost", 20, "to skiver gulost (20 g)", 818, "hvitost"]];
const JODL = [["brunost", 20, "to skiver brunost (20 g)", 202, "brunost"], ["melk", 200, "et glass melk (200 g)", 16, "melk"], ["egg", 60, "ett egg (60 g)", 58, "egg"]];
const minTall = (r, n) => { const [navn, l, e, des] = r.av([["jern", JERN, "mg", 1], ["kalsium", KALS, "mg", 0], ["jod", JODL, "µg", 0]]), x = r.av(l), rund = v => Math.round(v * 10 ** des) / 10 ** des, s = rund(x[3] * x[1] / 100); return { type: "tall", sp: `100 g ${x[0]} har omtrent **${tall(x[3])} ${e} ${navn}**. Hvor mye er det i ${x[2]}? ${des ? "Rund av til én desimal." : "Rund av til hele tall."}`, fig: F.mat(x[4], { b: 110 }), svar: s, tol: des ? .1 : 2, enhet: e, losning: `${x[1]} g er ${tall(x[1] / 100)} ganger 100 g. ${tall(x[1] / 100)} · ${tall(x[3])} = ${tall(Math.round(x[3] * x[1]) / 100)}, altså omtrent **${tall(s)} ${e}**.${e === "µg" ? " (µg er mikrogram, en milliondels gram.)" : ""}`, hint: "Finn mengden i 10 g først, og gang opp." }; };
/* Mineral til jobben */
const jobbQ = (r, n) => { const J = [["jern", "å frakte oksygen med blodet", "jern"], ["kalsium", "å bygge sterke bein og tenner", "kalsium"], ["jod", "å styre stoffskiftet, altså hvor fort kroppen bruker energi", "jod"]], x = r.av(J); return r.sjanse(.5) ? { type: "valg", sp: `Hvilket mineral trenger kroppen til **${x[1]}**?`, valg: ["jern", "kalsium", "jod"], svar: x[0], losning: `${stor1(x[0])} ${VGJOR[x[0]]}. ${{ jern: "Du finner det i grovt korn, linser, kjøtt og leverpostei.", kalsium: "Du finner det i melk, yoghurt og ost.", jod: "Du finner det i torsk, sei, hyse, melk, brunost og egg." }[x[0]]}`, hint: "Hvilket av dem hører sammen med melk, hvilket med blod og hvilket med hvit fisk?" } : { type: "trykk", sp: `Trykk på ruta med mat som har mye **${x[0]}**.`, bilde: "naering", svar: x[2], blant: ["jern", "kalsium", "jod", "vitc", "vitd", "folat"].filter(s => !(x[0] === "jern" && s === "folat") && !(x[0] === "jod" && s === "vitd")), losning: [{ t: `**${stor1(x[0])}** ${VGJOR[x[0]]}.`, f: F.bilde("naering", { navn: [x[2]], lys: [x[2]] }) }], hint: { jern: "Leverpostei, grovt korn og linser.", kalsium: "Mat fra meieriet.", jod: "Hvit fisk, melk og egg." }[x[0]] }; };
FIG.jernk = () => rad([[F.mat("havregryn", { b: 84 }), "havregryn"], [F.mat("linser", { b: 84 }), "linser"], [F.mat("leverpostei", { b: 84 }), "leverpostei"]], 92);
FIG.frokost2 = () => F.tabell([["Frokost A", "Frokost B"], ["loff", "havregrøt"], ["syltetøy", "jordbær"], ["saft", "melk"]]);
FIG.saltt = () => F.tabell([["Mat, 100 g", "Salt (omtrent)"], ["agurk", "0 g"], ["brød", "1 g"], ["bacon", "3 g"], ["potetgull", "1,5 g"]]);
lag({
  id: "mh6-mineraler", kap: "Vitaminer og mineraler", navn: "Mineraler: jern, kalsium og jod", ikon: "🦴", om: "Hva mineralene gjør, og maten som har mye av dem.",
  forklar: () => [
    { t: "Det er jern i en spiker. Det er jern i deg også! Kroppen din har noen få gram, omtrent som i en liten spiker. **Mineraler** er stoffer fra stein og jord. Plantene suger dem opp, dyr spiser plantene, og vi spiser begge deler. Kroppen kan ikke lage dem selv.", f: F.bilde("naering", { navn: ["jern", "kalsium", "jod"] }) },
    { t: "Trykk på tegningen, og se hvor maten hjelper i kroppen.", f: F.bilde("kroppogmat", { utforsk: { hjerne: ["hjernen", "Trenger energi, omega-3 og oksygen. Jern i blodet frakter oksygenet opp dit."], muskler: ["musklene", "Bygges av protein. Kalsium trengs for at de skal trekke seg sammen."], mage: ["magen og tarmen", "Her tas vitaminer og mineraler opp i blodet. Fiber holder tarmen i gang."], oyne: ["øynene", "Vitamin A bidrar til normalt syn."], blod: ["blodet", "De røde blodcellene er fulle av jern, og det er jernet som bærer oksygenet."], bein: ["beina og tennene", "Bygges av kalsium, og vitamin D hjelper til med å få det dit."] } }) },
    { t: "**Jern** sitter i de røde blodcellene og **frakter oksygen**. Får du for lite over lang tid, kan du bli blek, slapp og trøtt. Du finner jern i havregryn og grovt brød, linser og bønner, kjøtt og leverpostei. Jern fra planter tas bedre opp når du spiser **vitamin C** til.", f: rad([[F.mat("havregryn", { b: 66 }), "havregryn"], [F.mat("linser", { b: 66 }), "linser"], [F.mat("leverpostei", { b: 66 }), "leverpostei"], [F.mat("paprika", { b: 66 }), "C hjelper"]], 72) },
    { t: "**Kalsium** bygger bein og tenner. Skjelettet ditt vokser nå, og det lagrer kalsium helt til du er godt voksen. Melk, yoghurt og ost har mest. Grønnkål har også en del. Drikker du plantedrikk, se etter «tilsatt kalsium» på pakka.", f: rad([[F.mat("melk", { b: 66 }), "melk"], [F.mat("yoghurt", { b: 66 }), "yoghurt"], [F.mat("hvitost", { b: 66 }), "ost"], [F.mat("gronnkal", { b: 66 }), "grønnkål"]], 72) },
    { t: "**Jod** brukes i en liten kjertel foran på halsen. Den styrer **stoffskiftet**, altså hvor fort kroppen bruker energi. Havet har mye jod. Derfor er **hvit fisk** som torsk, sei og hyse best. Melk, yoghurt, brunost og egg gir også jod. I gamle dager fikk mange langt fra havet for lite.", f: rad([[F.mat("torsk", { b: 84 }), "torsk"], [F.mat("brunost", { b: 84 }), "brunost"], [F.mat("egg", { b: 84 }), "egg"]], 92) },
    { t: "Mineralene samarbeider med vitaminene. Husk to par:\n\n· **Jern + vitamin C:** linser med paprika, eller havregrøt med jordbær\n· **Kalsium + vitamin D:** melk og ost sammen med laks eller egg", f: F.tabell([["Mineral", "Hjelper", "Måltid"], ["jern", "vitamin C", "havregrøt med jordbær"], ["kalsium", "vitamin D", "omelett med ost"]]) },
    { t: "**Salt** er også et mineralstoff. Vi trenger litt, men de fleste får mer enn nok fra brød, ost, pålegg og ferdigmat. Barn på 11–14 år bør ikke få mer enn omtrent **5 g** om dagen, og det er bare én teskje til sammen. Smak til med urter, sitron og pepper også." },
    { t: "Lag middag med jod og kalsium på samme fat: torsk i ovn med brokkoli. Fisken er ferdig når den er hvit helt gjennom og deler seg i flak.", f: F.oppskrift({ tittel: "Torsk i ovn med brokkoli", porsjoner: 4, tid: "35 min", ovn: "200 grader", voksen: "med kniven og ovnen", bilde: F.mat("torsk", { b: 120 }), ting: [[600, "g", "torskefilet"], [1, "", "brokkoli"], [3, "", "gulrøtter"], [2, "ss", "rapsolje"], [0.5, "ts", "salt"], [1, "", "sitron"], [2, "dl", "yoghurt naturell"], [1, "ss", "hakket dill eller persille"]], utstyr: ["ildfast form", "skjærefjøl", "kniv", "bolle", "tørkepapir", "grytekluter"], steg: ["Sett ovnen på 200 grader. Kutt gulrøttene i tynne staver og brokkolien i buketter.", "Bland grønnsakene med oljen i formen. Stek dem i 10 minutter.", "Tørk fisken med papir. Kjenn etter bein. Legg den oppå grønnsakene, og dryss på salt. Vask hendene.", "Stek videre i 12–15 minutter, til fisken er hvit og flaker seg.", "Rør sammen yoghurt, urter og litt sitronsaft til en kald saus.", "Server med kokte poteter eller grovt brød."], tips: "Tåler noen ikke fisk, kan du steke en form med kikerter og paprika. Der er det både jern og vitamin C." }) }
  ],
  I: [{ b: "kroppogmat", n: [1, 4], d: `1 # blod # blodet # bruker jern til å frakte oksygen
1 # bein # beina og tennene # bygges av kalsium
2 # mage # magen og tarmen # er stedet der mineralene tas opp
3 # muskler # musklene # trenger kalsium for å trekke seg sammen
3 # oyne # øynene # trenger vitamin A`, ikke: ["tall"], sp: "Hvilken del av kroppen er merket med spørsmålstegn?" }],
  S: [{ n: [1, 5], sp: "Hva er maten **best** kjent for?", k: ["Jern", "Kalsium", "Jod"], hint: "Meieri er kalsium, hvit fisk er jod, og grovt korn og linser er jern.", t: `0 # linser # # mat:linser
0 # leverpostei # # mat:leverpostei
0 # havregryn # # mat:havregryn
0 # storfekjøtt
0 # kikerter # # mat:kikerter
1 # gulost # 100 g gulost har over 800 mg kalsium. # mat:hvitost
1 # parmesan # # mat:parmesan
1 # plantedrikk tilsatt kalsium
2 # torsk # Hvit fisk har mest jod. # mat:torsk
2 # sei
2 # hyse` }, { n: [2, 5], sp: "Hører dette til jern eller til kalsium?", k: ["Jern", "Kalsium"], t: `0 # frakter oksygen
0 # sitter i de røde blodcellene
0 # tas bedre opp med vitamin C
0 # gjør blodet rødt
0 # for lite kan gjøre deg blek og trøtt
1 # bygger bein og tenner
1 # hjelper musklene å trekke seg sammen
1 # trenger vitamin D for å bli tatt opp
1 # lagres i skjelettet
1 # finnes det mye av i melk og ost` }],
  Q: `1 # Hva er **mineraler**? # Stoffer fra jorda som kroppen trenger # Små dyr som lever i maten vi spiser|En slags sukker fra frukt|Et annet ord for krydder # Plantene suger dem opp av jorda. Jern, kalsium og jod er mineraler. # Hvor kommer jern fra?
1 # Hvilket mineral bygger bein og tenner? # kalsium # jern|jod|natrium # Melk, yoghurt og ost er gode kilder. # Hva er det mye av i melk?
1 # Hva gjør jern i blodet? # Frakter oksygen # Gjør blodet kaldt|Bygger tenner|Smaker av sjokolade # Hver rød blodcelle har jern som oksygenet henger seg fast i. # Hva henter blodet i lungene?
1 # Hvor er det mest jod? # i torsk og sei # i epler og pærer|i sukker og honning|i hvetemel og ris # Jod kommer fra havet. Melk og egg har også jod, fordi det er jod i fôret. # Tenk på havet. # mat:eple,honning,torsk,hvetemel
1 # Hvilken mat gir mest kalsium? # yoghurt # eple|ris|sukkererter # Melk, yoghurt og ost er de viktigste kildene i Norge. # Hva kommer fra meieriet?
2 # Hva hører sammen med **vitamin D**? # kalsium # jern|sukker|vann # D hjelper kroppen å ta opp kalsium, så beina blir sterke. # Hva skal beina bygges av?
2 # Hvilken av disse gir jern **og** noe som hjelper opptaket? # linsegryte med paprika # loff med smør og sukker|ris med soyasaus|pasta med olje og salt # Linser har jern, og paprika har vitamin C. # Finn både en belgvekst og noe med vitamin C.
2 # Bildet viser tre matvarer. Hva har de til felles? # De har mye jern # De har mye jod|De har mye vitamin C|De kommer fra havet # Grovt korn, belgvekster og lever er gode kilder til jern. # Hva trenger blodet? # jernk
2 # Hvorfor er kalsium ekstra viktig når du er 11–12 år? # Skjelettet vokser fort # Du mister alle beina dine da|Voksne trenger ikke kalsium|Da har du ingen tenner # Det du bygger nå, har du nytte av hele livet. # Hva vokser på deg?
2 # Hva kan skje hvis du får altfor lite jern over lang tid? # Du blir slapp og trøtt # Du blir høyere enn de andre|Du får flere tenner|Du ser bedre i mørket # Da blir det mindre oksygen til muskler og hjerne. Legen kan ta en blodprøve. # Hva trenger musklene?
2 # Hvor mye salt bør barn på 11–14 år høyst få om dagen? # omtrent 5 g # omtrent 50 g|omtrent en desiliter|ingenting i det hele tatt # Det er omtrent én teskje til sammen, og det meste er allerede i brød, ost og pålegg. # Tenk teskje, ikke kopp.
3 # Frokost A og B er like store. Hvorfor gir B mer kalsium og jern? # Den har melk og havregryn # Den har mer sukker enn frokost A|Den er varm når den spises|Den har rød farge # Havregryn har jern, melk har kalsium, og jordbær har vitamin C som hjelper opptaket. # Se på hver linje i tabellen. # frokost2
3 # Tabellen viser salt i 100 g. Hva er sant? # Bacon har tre ganger så mye som brød # Brød har mest salt av alle på lista|Potetgull har like mye som agurk|Agurk har halvparten så mye som brød # 3 : 1 = 3. Men husk at vi spiser mye mer brød enn bacon, så brødet betyr også mye. # Sammenlign tallene. # saltt
3 # En i klassen drikker havredrikk i stedet for melk. Hva bør stå på pakka? # tilsatt kalsium og jod # tilsatt sukker og salt|«naturlig hvit»|«uten vann» # Havre har lite kalsium og jod av seg selv. Mange plantedrikker er tilsatt det. # Hva gir melk?
3 # Hvorfor kan 20 g gulost gi nesten like mye kalsium som 1 ¼ dl melk? # Osten er melk uten det meste av vannet # Osten er laget av bein fra kua|Osten er tilsatt jern på meieriet|Osten er mye eldre enn melken # Det går omtrent 10 liter melk til én kilo gulost, og mye av kalsiumet blir med. # Hva lages ost av? # mat:hvitost
3 # Hvilke mineraler er det mye av i melk? # kalsium|jod # jern # Melk er god på mye, men har nesten ikke jern. Det må du hente andre steder. # To av de tre.
4 # Du spiser verken kjøtt eller lever. Hvordan får du nok jern? # Linser, bønner og grovt korn # Mye melk til hvert eneste måltid|Mer salt og pepper på maten|Ris og agurk hver dag # Belgvekster og grovt korn har jern, og C-vitamin øker opptaket. # Hvilke planter har jern?
4 # Hvorfor fikk folk i innlandet før oftere for lite jod enn folk langs kysten? # De spiste mindre fisk fra havet # De hadde for mye sol på fjellet|De drakk for mye vann|De bodde for høyt til å ta opp jod # Senere fikk kyrne jod i fôret, og da kom det i melken også. # Hvor er det mye jod?
4 # Er det sant at spinat er den aller beste kilden til jern? # Nei, kroppen tar opp lite av det # Ja, spinat er nesten bare jern|Ja, det er derfor den er grønn|Nei, spinat har ingen næring # Spinat er fin for folat. Linser, havregryn og leverpostei er bedre når det gjelder jern. # Er det nok å se på hvor mye det er i maten? # mat:spinat
4 # Hva er lurest å drikke til brødskiva med leverpostei hvis målet er mest mulig jern? # et glass appelsinjuice # en stor kopp svart te|en brus uten sukker|et glass rød saft # Vitamin C i juicen øker opptaket av jern. Stoffer i te gjør det motsatte. # Hvilket vitamin hjelper jern?
4 # Hvilken lunsj gir jern, kalsium og vitamin C på én gang? # grov skive med leverpostei, melk og paprika # loff med syltetøy, et glass saft og en liten kjeks|grov skive med smør, svart te og et egg|kjeks, agurk og vann # Jern i brød og leverpostei, kalsium i melk og vitamin C i paprika. # Se etter én ting fra hver: grovt eller lever, meieri og frisk farge.
5 # Aksel får 264 mg kalsium av et glass melk og 164 mg av to osteskiver. Målet er 1000 mg. Hvor mye mangler etter to glass melk og to osteskiver? # 308 mg # 572 mg~Husk begge glassene med melk.|692 mg|428 mg # 2 · 264 + 164 = 692, og 1000 − 692 = 308 mg. Yoghurt, grønnkål og annen mat gir resten. (1000 mg er et rundt tall til regnestykket.) # Legg sammen det Aksel har fått.
5 # Salt er tilsatt jod i mange land. Hvorfor er det ikke lurt å spise mye mer salt for å få jod? # For mye salt er ikke bra for blodtrykket # Salt ødelegger alt jodet i kroppen|Jod i salt smaker for søtt|Salt har mer sukker enn jod # Vi bytter til jodert salt, men bruker ikke mer. Hvit fisk og melk er bedre kilder. # Hva får du mer av samtidig?
5 # En reklame sier «Supermat med jern!» om en pose rosiner. Hva bør du sjekke? # Hvor mye jern det er per 100 g # Om posen har en rød farge|Hvor mange rosiner det er|Om du kjenner den som er med i reklamen # «Supermat» er et reklameord uten fast betydning. Tallene i næringsinnholdet er det du kan stole på. # Er «supermat» et tall du kan sammenligne?
5 # Hvorfor er det bedre å få mineraler fra mange matvarer enn fra én? # Da utfyller matvarene hverandre # Da slipper du å tygge|Kroppen teller hvor mange retter du spiser|Mineraler kan bare tas opp én gang i uka # Brunost gir for eksempel jod og kalsium, men nesten ikke vitamin C. Varierer du, utfyller matvarene hverandre. # Hva skjer om du bare spiser én ting?`,
  P: `1 # Kalsium bygger bein og tenner # Jod bygger bein og tenner
1 # Jern hjelper blodet å frakte oksygen # Jern gjør at vi kan se i mørket
2 # Hvit fisk har mye jod # Frukt er den beste kilden til jod
2 # Linser og grovt korn har jern # Bare kjøtt har jern
3 # Vitamin C hjelper kroppen å ta opp jern # Te hjelper kroppen å ta opp jern
3 # De fleste får mer enn nok salt # De fleste bør spise mer salt
4 # Plantedrikk bør være tilsatt kalsium og jod # All plantedrikk har like mye kalsium som melk av seg selv
4 # Melk har lite jern # Melk er en god kilde til jern
5 # Kroppen kan ikke lage mineraler selv # Kroppen lager mineraler når vi sover`,
  B: `1 # kalsium # mineralet i melk og ost som bygger bein
1 # jern # mineralet som frakter oksygen i blodet
1 # jod # mineralet det er mye av i hvit fisk
2 # skjelettet # alle beina i kroppen
2 # oksygen # det vi trenger fra lufta
3 # stoffskiftet # hvor fort kroppen bruker energien
3 # røde blodceller # de som gjør blodet rødt og frakter oksygen
4 # opptak # at stoffer går fra tarmen til blodet
4 # milligram # en tusendels gram`,
  K: `3 # Hvordan kommer jernet fra jorda til blodet ditt? # Jern i jorda|Røttene til linseplanten|Linsene i gryta|Tarmen din|Blodet # Planten suger opp mineralet, du spiser planten, og tarmen tar det opp. # Hvem suger opp mineraler fra jorda?
4 # Sorter fra **minst** til **mest** kalsium. # et eple|et lite glass melk (1 dl, 132 mg)|et stort glass melk (2 dl, 264 mg)|100 g gulost (818 mg) # Eple har nesten ikke kalsium. # Hva kommer ikke fra meieriet?`,
  Y: `1 # [Kalsium|Jod|Jern] bygger bein og tenner. Du får mye av det fra [melk|epler|ris].
2 # [Jern|Kalsium] sitter i blodet og frakter [oksygen|fiber]. Vitamin [C|D] hjelper kroppen å ta det opp.
3 # Jod styrer [stoffskiftet|synet]. Du finner mye i [torsk|gulrot|ris].
4 # Drikker du havredrikk, bør den være [tilsatt|uten] kalsium, for havre har [lite|mye] av det fra før.`,
  X: [[1.8, 1, 5, kildeQ(["jern", "kalsium", "jod"])], [1.4, 3, 5, minTall], [1.3, 1, 3, jobbQ]]
});

/* ============================== LES INGREDIENSLISTA ============================== */
/* Varer med ingredienser i prosent (navn og tall er funnet på til oppgavene) */
const PAKKE = [
  { navn: "Havregull", hva: "müsli", slag: "pose", bilde: "havregryn", farge: "#d99a2b", vekt: "500 g", g: 500, l: [["havregryn", 62], ["rosiner", 14], ["honning", 10], ["solsikkefrø", 8], ["rapsolje", 5], ["salt", 1]], n: { energi: 1700, fett: 11, mettet: 1.2, karbo: 62, sukker: 18, fiber: 8, protein: 10, salt: 1 }, alg: ["havregryn"] },
  { navn: "Røde Rolf", hva: "ketchup", slag: "boks", bilde: "ketchup", farge: "#c8322b", vekt: "400 g", g: 400, l: [["tomatpuré", 65], ["sukker", 18], ["eddik", 12], ["maisstivelse", 3], ["salt", 2]], n: { energi: 450, fett: .1, mettet: 0, karbo: 24, sukker: 22, fiber: 1, protein: 1.5, salt: 2 } },
  { navn: "Fjordkaka", hva: "fiskekaker", slag: "eske", bilde: "fiskekake", farge: "#2f7db0", vekt: "600 g", g: 600, l: [["fisk", 60], ["melk", 22], ["potetmel", 8], ["løk", 5], ["rapsolje", 4], ["salt", 1]], n: { energi: 520, fett: 5, mettet: .6, karbo: 9, sukker: 1.5, fiber: .5, protein: 11, salt: 1.2 }, alg: ["fisk", "melk"] },
  { navn: "Solskiva", hva: "grovt brød", slag: "pose", bilde: "grovbrod", farge: "#9a6a35", vekt: "750 g", g: 750, l: [["sammalt hvete", 38], ["vann", 32], ["hvetemel", 20], ["havregryn", 6], ["gjær", 2], ["salt", 1], ["rapsolje", 1]], n: { energi: 980, fett: 2.5, mettet: .4, karbo: 40, sukker: 2, fiber: 7, protein: 9, salt: 1 }, alg: ["hvete", "hvetemel", "havregryn"] },
  { navn: "Bærdrøm", hva: "bæryoghurt", slag: "beger", bilde: "yoghurt", farge: "#a63d7a", vekt: "150 g", g: 150, l: [["yoghurt", 80], ["bringebær", 9], ["sukker", 8], ["maisstivelse", 3]], n: { energi: 380, fett: 2.8, mettet: 1.8, karbo: 13, sukker: 12, fiber: .5, protein: 3.4, salt: .1 }, alg: ["yoghurt"] },
  { navn: "Kikertkos", hva: "hummus", slag: "beger", bilde: "hummus", farge: "#c7a14a", vekt: "200 g", g: 200, l: [["kikerter", 58], ["rapsolje", 18], ["vann", 12], ["sesampasta", 8], ["sitronsaft", 3], ["salt", 1]], n: { energi: 1150, fett: 22, mettet: 2, karbo: 10, sukker: .5, fiber: 5, protein: 6, salt: 1 }, alg: ["sesampasta"] }
];
const vareAv = (p, o = {}) => F.vare({ navn: p.navn, slogan: p.hva, slag: p.slag, bilde: p.bilde, farge: p.farge, vekt: p.vekt, ingredienser: p.l, allergener: p.alg || [], naering: p.n, per: 100, side: "bak", ...o });
const uProsent = p => p.l.map(x => x[0]);
/* Hva er det mest av? Og hvor mye er det i pakka? */
const listeQ = (r, n) => {
  const p = r.av(PAKKE), slag = n === 1 ? 1 : n === 2 ? r.hel(1, 3) : r.hel(2, 5), i = r.hel(0, p.l.length - 2);
  if (slag === 1) { const mest = n === 1 && r.sjanse(.6) || r.sjanse(.5); return { type: "valg", sp: `Dette står bak på en pakke ${p.hva}. Hvilken ingrediens er det **${mest ? "mest" : "minst"}** av?`, fig: vareAv({ ...p, l: uProsent(p) }, { vis: "ingredienser", naering: undefined }), svar: mest ? p.l[0][0] : p.l[p.l.length - 1][0], feil: r.trekk(p.l.slice(1, -1).map(x => x[0]), 3), losning: `Ingrediensene står etter **vekt**. Den det er mest av, står først: ${p.l[0][0]}. Den det er minst av, står sist: ${p.l[p.l.length - 1][0]}.`, hint: "Rekkefølgen på lista er ikke tilfeldig." }; }
  if (slag === 2) { const [a, b] = [p.l[i], p.l[r.hel(i + 1, p.l.length - 1)]]; const v = r.bland([a[0], b[0]]); return { type: "valg", sp: `I ${p.hva} står ingrediensene slik:\n\n{lilla:«${stor1(uProsent(p).join(", "))}.»}\n\nHva er sant?`, svar: `Det er mer ${a[0]} enn ${b[0]}`, feil: [`Det er mer ${b[0]} enn ${a[0]}`, `Det er like mye av de to`, "Lista sier ingenting om mengden"], losning: `${stor1(a[0])} står foran ${b[0]} på lista. Da er det mer ${a[0]}, eller i hvert fall ikke mindre.`, hint: `Hvem av ${v[0]} og ${v[1]} står først?` }; }
  if (slag === 3) { const s = r.trekk(p.l.map((x, j) => j).filter(j => p.l.findIndex(y => y[1] === p.l[j][1]) === j), Math.min(4, p.l.length)).sort((a, b) => a - b); return { type: "rekke", sp: `Du skal skrive ingredienslista til ${p.hva}. Sett ingrediensene i riktig rekkefølge.`, fig: F.tabell([["I 100 g", "Vekt"], ...(l => l.some((j, i) => j !== s[i]) ? l : l.reverse())(r.bland(s)).map(j => [p.l[j][0], p.l[j][1] + " g"])]), svar: s.map(j => p.l[j][0]), losning: `Mest først: ${s.map(j => `${p.l[j][0]} (${p.l[j][1]} g)`).join(", ")}.`, hint: "Den tyngste ingrediensen skal stå først." }; }
  const x = p.l[slag === 4 ? 0 : r.hel(0, 2)], s = x[1] * p.g / 100; return { type: "tall", sp: `En pakke ${p.hva} veier **${p.vekt}**. På lista står det «${x[0]} ${x[1]} %». Hvor mange gram er det?`, svar: s, enhet: "g", losning: `1 % av ${p.g} g er ${tall(p.g / 100)} g. ${x[1]} · ${tall(p.g / 100)} = **${tall(s)} g**.`, hint: "Finn 1 % først: Del vekten på 100." };
};
/* Næringsinnhold: per 100 g og per porsjon */
const naerQ = (r, n) => {
  const p = r.av(PAKKE), fig = vareAv(p, { vis: "naering" }), F1 = [["fett", "fett"], ["sukker", "sukkerarter"], ["fiber", "fiber"], ["protein", "protein"], ["salt", "salt"]], [k, navn] = r.av(F1);
  if (n < 3 || r.sjanse(.3)) return { type: "tall", sp: `Les på pakka. Hvor mange gram **${navn}** er det i 100 g ${p.hva}?`, fig, svar: p.n[k], enhet: "g", losning: `I tabellen står det ${navn}: **${tall(p.n[k])} g** per 100 g.`, hint: "Finn riktig linje i tabellen." };
  const por = r.av({ ketchup: [20, 40], müsli: [50, 60], fiskekaker: [120, 150, 200], "grovt brød": [40, 80, 120], bæryoghurt: [150, 200, 300], hummus: [20, 30, 50] }[p.hva]), s = Math.round(p.n[k] * por) / 100; return { type: "tall", sp: `En porsjon ${p.hva} veier **${por} g**. Hvor mange gram **${navn}** er det i porsjonen?`, fig, svar: s, enhet: "g", tol: .011, hvis: { [tall(p.n[k])]: `Det er i 100 g. Porsjonen er på ${por} g.` }, losning: `Per 100 g er det ${tall(p.n[k])} g. ${por} g er ${tall(por / 100)} ganger 100 g: ${tall(por / 100)} · ${tall(p.n[k])} = **${tall(s)} g**.`, hint: "Tallene på pakka gjelder 100 g. Hvor stor del av 100 g er porsjonen?" };
};
/* Sukker med andre navn */
const SUKKERNAVN = ["sirup", "honning", "glukose", "fruktose", "druesukker", "glukosesirup", "rørsukker", "sukrose"], IKKESUKKER = ["havregryn", "salt", "rapsolje", "gjær", "maisstivelse", "eddik", "vann", "hvetemel", "karri", "sitronsyre", "solsikkefrø"];
const sukkerQ = (r, n) => { const s = r.trekk(SUKKERNAVN, n < 3 ? 2 : 3), i = r.trekk(IKKESUKKER, 3), ant = r.hel(1, 4); if (n > 3 && r.sjanse(.5)) { const l = [...r.bland([...r.trekk(SUKKERNAVN, ant), ...r.trekk(IKKESUKKER, 6 - ant)].filter(x => x !== "salt")), "salt"], t = l.filter(x => SUKKERNAVN.includes(x)).length; return { type: "tall", sp: `Hvor mange av ingrediensene er en slags **sukker**?\n\n{lilla:«${stor1(l.join(", "))}.»}`, svar: t, losning: `${stor1(og(l.filter(x => SUKKERNAVN.includes(x))))} er sukker med ${t > 1 ? "andre navn" : "et annet navn"}. Det er **${t}**.${t > 1 ? " Når sukkeret deles på flere navn, havner hvert av dem lenger ned på lista." : ""}`, hint: "Sirup, honning og ord som slutter på -ose, er sukker." }; } return { type: "flervalg", sp: "Hvilke av disse er en slags **sukker**? Velg alle som passer.", riktige: s, feil: i, losning: `${stor1(og(s))} er sukker med andre navn. Ord som slutter på **-ose**, er ofte sukker.`, hint: "Se etter sirup, honning og ord som slutter på -ose." }; };
FIG.baklista = () => vareAv(PAKKE[0], { vis: "ingredienser" });
FIG.bakdato = () => F.vare({ navn: "Fjordkaka", slogan: "fiskekaker", slag: "eske", bilde: "fiskekake", farge: "#2f7db0", vekt: "600 g", ingredienser: ["fisk (60 %)", "melk", "potetmel", "løk", "salt"], allergener: ["fisk", "melk"], oppbevaring: "Kjøles, 0–4 °C", dato: ["Siste forbruksdag", "14.03.2027"], side: "bak" });
FIG.tobrod = () => rad([[F.merke("grov2", { b: 90 }), "brød A"], [F.merke("grov4", { b: 90 }), "brød B"]], 110);
FIG.eliste = () => F.tabell([["På lista", "Hva det er"], ["E 300", "vitamin C, holder fargen"], ["E 330", "sitronsyre, gjør maten sur"], ["E 100", "gult fargestoff fra gurkemeie"], ["E 440", "pektin fra eple, gjør syltetøy tykt"]]);
lag({
  id: "mh6-ingredienser", kap: "Pakker og reklame", navn: "Les ingredienslista", ikon: "🔎", om: "Hva som er i pakka, hvor mye det er, og hva tallene betyr.",
  forklar: () => [
    { t: "Forsiden av pakka vil at du skal kjøpe den. **Baksiden** forteller hva du får. Det er lover som bestemmer hva som må stå der. Når du kan lese baksiden, er det mye vanskeligere å lure deg.", f: vareAv(PAKKE[0], { side: "foran", merker: [] }) },
    { t: "Først **ingredienslista**. Ingrediensene står etter vekt: Det er **mest av det som står først**, og minst av det som står sist. Her er det mest havregryn. Havren er framhevet på forsiden, og derfor må de også skrive **hvor mange prosent** det er.", f: vareAv(PAKKE[0], { vis: "ingredienser", naering: undefined }) },
    { t: "Prosent kan du regne om til gram. Pakka veier 500 g, og 62 % er havregryn:\n\n1 % av 500 g er 5 g.\n$62 \\cdot 5 = 310$ g havregryn.", f: F.tabell([["I 500 g müsli", "Gram"], ["havregryn, 62 %", "310 g"], ["rosiner, 14 %", "70 g"], ["honning, 10 %", "50 g"]]) },
    { t: "Så **næringsinnholdet**. Tallene gjelder nesten alltid **100 g**. Da kan du sammenligne to pakker, selv om de er ulikt store. Men det er ikke det du spiser! Tar du 50 g müsli, må du halvere tallene.", f: vareAv(PAKKE[0], { vis: "naering" }) },
    { t: "**Sukker** har mange navn: sirup, honning, glukose, fruktose, druesukker. Ord som slutter på **-ose**, er ofte sukker. I næringsinnholdet står alt samlet som **sukkerarter**. Der er også sukkeret som finnes naturlig i melk og frukt.", f: rad([[F.mat("sukker", { b: 84 }), "sukker"], [F.mat("honning", { b: 84 }), "honning"], [F.mat("drue", { b: 84 }), "fruktsukker"]], 92) },
    { t: "**E-nummer** høres farlig ut, men er bare en kode. Den betyr at stoffet er undersøkt og godkjent. Noen er helt vanlige ting. E\u00a0300 er vitamin C, og E\u00a0100 er fargen i gurkemeie. Du trenger ikke være redd for dem, men du kan velge varer med få ingredienser hvis du vil.", f: F.tabell([["På lista", "Hva det er"], ["E 300", "vitamin C"], ["E 330", "sitronsyre"], ["E 100", "gult fargestoff fra gurkemeie"]]) },
    { t: "På brødposen ser du **brødskalaen**. Den viser hvor stor del av melet som er sammalt eller hele korn. Fire fylte felt betyr at brødet er ekstra grovt, 76–100 %. Fargen på brødet sier lite, for sirup og malt kan gjøre et fint brød mørkt.", f: F.bilde("grovhet", { utforsk: true }) },
    { t: "Nå skal du lage din egen vare! Lag müsli, og skriv ingredienslista etterpå. Hva veier mest? Finn et navn, og tegn forsiden. Pass på at du ikke lover noe som ikke er sant.", f: F.oppskrift({ tittel: "Din egen müsli", porsjoner: 10, tid: "35 min", ovn: "150 grader", voksen: "ved ovnen", bilde: F.mat("havregryn", { b: 120 }), ting: [[4, "dl", "havregryn (160 g)"], [1, "dl", "solsikkefrø (60 g)"], [1, "dl", "rosiner (60 g)"], [2, "ss", "honning (ca. 40 g)"], [2, "ss", "rapsolje (ca. 27 g)"], [1, "krm", "salt (1 g)"]], utstyr: ["bolle", "sleiv", "stekebrett", "bakepapir"], steg: ["Sett ovnen på 150 grader.", "Rør sammen olje, honning og salt i bollen.", "Bland inn havregryn og frø til alt er fuktig.", "Spre det tynt på bakepapir. Stek midt i ovnen i 20–25 minutter. Rør om et par ganger.", "La müslien bli helt kald. Da blir den sprø. Bland i rosinene til slutt.", "Ha den i en tett boks, og lim på lista di."], tips: "Barn under ett år skal ikke ha honning. Tåler noen ikke gluten, må havren være merket glutenfri." }) }
  ],
  S: [{ n: [1, 4], sp: "Hvor på pakka finner du svaret?", k: ["Ingredienslista", "Næringsinnholdet", "Andre steder på pakka"], hint: "Lista sier hva varen er laget av. Tabellen sier hvor mye det er av hvert næringsstoff.", t: `0 # Er det honning i müslien?
0 # Er det mest fisk eller mest mel?
0 # Er det hasselnøtter i sjokoladen?
0 # Hvilke krydder er brukt?
1 # Hvor mye salt er det i 100 g?
1 # Hvor mye fiber er det i brødet?
1 # Hvor mange gram protein er det?
1 # Hvor mye mettet fett er det?
2 # Hvor lenge holder varen seg?
2 # Hvor mye veier pakka?
2 # Skal den stå i kjøleskapet?
2 # Hvem har laget varen?` }],
  Q: `1 # Hvordan er ingredienslista ordnet? # Mest først og minst sist # Etter alfabetet|Billigst først og dyrest sist|Sunnest først og usunnest sist # Rekkefølgen følger vekten av ingrediensene. # Se på hva som står først på et brød.
1 # Næringsinnholdet gjelder nesten alltid en bestemt mengde. Hvilken? # 100 g eller 100 ml # én skje|hele pakka|en dagsporsjon # Da kan vi sammenligne pakker som er ulikt store. # Det er et rundt tall.
1 # Hvilken ingrediens er det mest av i denne müslien? # havregryn # rosiner|honning|salt # Havregryn står først på lista. # Se etter den første. # baklista
1 # Hva betyr det når en ingrediens står aller sist? # Det er minst av den # Den er dyrest|Den er farlig|Den er lagt til av butikken # Ofte er det salt, krydder eller vitaminer. # Lista går fra mye til lite.
1 # Hva forteller forsiden på pakka mest om? # Det produsenten vil at du skal legge merke til # Alt som er i varen|Hvem som har kjøpt den|Hva den koster å lage # Forsiden er nesten som en reklame. Fakta står bak. # Hvem har laget forsiden?
1 # Hvilken av disse er en slags sukker? # sirup # stivelse|gjær|eddik # Sirup er sukker og vann. # Den er seig og søt.
2 # Et brød er mørkebrunt. Hvordan vet du om det er **grovt**? # Se på brødskalaen og ingredienslista # Se på fargen på skorpa~Sirup og malt kan gjøre et fint brød mørkt.|Kjenn om det er tungt|Se om det er firkantet # Står sammalt mel eller hele korn først, er det grovt. # Hvor finner du fakta?
2 # Hvilket brød er grovest? # brød B # brød A|de er like grove|det kan vi ikke vite # Fire fylte felt betyr 76–100 % sammalt mel eller hele korn. Brød A har 26–50 %. # Tell hvor mange felt som er fylt. # tobrod
2 # Hva betyr et **E-nummer** på lista? # Stoffet er undersøkt og godkjent # Stoffet er ekstra farlig|Varen kommer fra et eple|Varen er økologisk # Koden brukes i hele Europa. Noen E-numre er vanlige stoffer, som vitamin C. # Hvem gir et slikt nummer?
2 # Tabellen viser fire E-numre. Hvilket gjør maten **sur**? # E 330 # E 100|E 300|E 440 # E 330 er sitronsyre, som finnes i sitroner. # Hvilken har noe med sitron å gjøre? # eliste
2 # En drikk har lista «Vann, sukker, eplesaft, sitronsyre, aroma». Hva er det mest av etter vann? # sukker # eplesaft~Selv om det er et eple på flaska, er det mer sukker.|sitronsyre|aroma # Sukker står som nummer to på lista. # Hvilket ord kommer rett etter vann?
2 # Du ser på bildet av fiskekakene. Hva betyr «Siste forbruksdag 14.03.2027»? # De skal ikke spises etter den datoen # De smaker best etter den datoen|De ble laget den dagen|De koster mindre fra den dagen # Den står på mat som kan bli farlig uten at du merker det. # Hva betyr ordet «siste»? # bakdato
3 # Forsiden sier «Med ekte blåbær!», og på lista står det «blåbær 2 %». Hva er lurest å tenke? # Det er sant, men det er svært lite # Det er mest blåbær i pakka|Det er ikke lov å skrive prosent|Blåbær veier ingenting # 2 % av 500 g er 10 g, omtrent ti store bær. # Hvor mye er 2 % av hele pakka?
3 # Hvorfor deler noen produsenter sukkeret i «sukker, glukosesirup, honning» på lista? # Da havner hvert av dem lenger ned # Da blir varen mindre søt|Da forsvinner sukkeret i ovnen|Da slipper de å skrive det i tabellen # Legger du dem sammen, kan det være mest sukker av alt. Tabellen med sukkerarter viser hele mengden. # Hva hadde stått først hvis alt var skrevet som «sukker»?
3 # En yoghurt naturell har 4 g sukkerarter per 100 g, men ikke sukker på lista. Hvordan går det til? # Det er naturlig melkesukker # Noen har glemt å skrive det|Yoghurt blir søt av kulda|Tallet er bare til pynt # Melk har sukker av seg selv. Det heter laktose. # Hva er yoghurt laget av?
3 # Müslien har 18 g sukkerarter per 100 g. Hvor mye er det i en porsjon på 50 g? # 9 g # 18 g~Det er i 100 g.|36 g|5 g # 50 g er halvparten av 100 g, og halvparten av 18 er 9. # Hvor stor del av 100 g er porsjonen?
3 # Hvilke opplysninger **må** stå på en pakke med ferdig mat? # ingredienser|næringsinnhold|holdbarhet # hvor god maten smaker # I tillegg må det stå blant annet vekt, allergener og hvem som er ansvarlig. # Hva er fakta, og hva er mening?
3 # «Kyllingpølser» har lista «kyllingkjøtt 55 %, vann, potetmel …». Hvor stor del er **ikke** kylling? # 45 % # 55 %|5 %|100 % # 100 − 55 = 45. Resten er vann, mel, krydder og annet. # Alt til sammen er 100 %.
4 # Chips A har 1,2 g salt per 100 g. Chips B har 0,6 g salt per porsjon på 30 g. Hvilken er saltest? # B, for det er 2 g per 100 g # A, for 1,2 er mer enn 0,6|De er like salte|Det går ikke an å finne ut # 30 g har 0,6 g. 10 g har 0,2 g, og 100 g har 2 g. Pass på om tallene gjelder porsjon eller 100 g! # Regn om B til 100 g.
4 # På et brød står det «grovt, 60 %». Hva er det 60 % **av**? # av melet # av hele brødet, med vann og alt|av fiberen|av prisen # Brødskalaen viser hvor stor del av melet og kornet som er sammalt eller helt. # Hva i brødet kan være grovt eller fint?
4 # To syltetøy: A har «bær 60 %, sukker», og B har «sukker, bær 35 %». Hva er sant om B? # Det er mer sukker enn bær i det # Det er mer bær enn i A|Det er like mye av hvert|Det har ikke sukker i seg # Sukker står foran bær på lista. Derfor er det mer enn 35 % sukker. # Hva står først?
4 # Hvorfor står «havregryn (62 %)» med prosent, men ikke «salt»? # Havre er framhevet på pakka # Salt kan ikke veies|Prosent brukes bare på korn|Salt har ikke noe navn # Når navnet, bildet eller teksten på pakka framhever en ingrediens, må de skrive hvor mye det er av den. # Hva er det bilde av på pakka?
4 # Hva er det beste tipset når du vil finne en yoghurt med lite **tilsatt** sukker? # Se om sukker står på ingredienslista # Se etter det fineste bæret på lokket|Velg den som er rosa|Velg den dyreste # Naturell yoghurt har bare melkesukker. Du kan ha i bær selv. # Hvor ser du hva som er tilsatt?
5 # En müsli på 400 g har 25 % nøtter og frø. En annen på 750 g har 16 %. Hvilken pakke har flest gram nøtter og frø? # Den på 750 g # Den på 400 g~Prosenten er høyere, men pakka er mindre.|De har like mange gram|Den med mest salt # 25 % av 400 g er 100 g. 16 % av 750 g er 120 g. # Regn ut hver for seg.
5 # En drikk har 10 g sukkerarter per 100 ml. Hvor mye sukker er det i en flaske på ½ liter? # 50 g # 10 g|20 g|100 g # ½ liter er 500 ml, altså fem ganger så mye: 5 · 10 = 50 g. Det er omtrent 25 sukkerbiter. # Hvor mange ganger 100 ml er det i flaska?
5 # «Uten tilsatt sukker» står på en juice med 9 g sukkerarter per 100 ml. Er det løgn? # Nei, sukkeret kommer fra frukten # Ja, for juice kan ikke ha sukker|Ja, for 9 g er for lite|Nei, for sukkerarter er det samme som salt # Teksten er sann, men juice har likevel omtrent like mye sukker som mange bruser. Derfor er det lurt å lese tabellen også. # Hva er juice laget av?
5 # Du skal lage ingredienslista til pannekaker med 6 dl melk (600 g), 3 egg (180 g), 3 dl mel (180 g) og ½ ts salt (3 g). Hvilken liste er riktig? # melk, egg, hvetemel, salt # hvetemel, melk, egg, salt|salt, hvetemel, egg, melk|egg, hvetemel, melk, salt # Melk veier mest og salt minst. Egg og mel veier like mye her, så de to kan bytte plass. # Hva veier mest?`,
  P: `1 # Det er mest av ingrediensen som står først # Det er mest av ingrediensen som står sist
1 # Næringsinnholdet gjelder 100 g eller 100 ml # Næringsinnholdet gjelder alltid hele pakka
2 # Mørkt brød kan være fint brød # Mørkt brød er alltid grovt
2 # E-nummer betyr at stoffet er godkjent # E-nummer betyr at stoffet er farlig
3 # Glukose og sirup er sukker # Glukose og sirup er en slags fiber
3 # Naturell yoghurt har naturlig melkesukker # Naturell yoghurt må ha tilsatt sukker for å være yoghurt
4 # Forsiden kan være sann og likevel gi feil inntrykk # Alt som står på forsiden, er løgn
4 # Allergener skal være framhevet på lista # Allergener trenger ikke å stå på pakka
5 # Sukkerarter i tabellen er både tilsatt og naturlig sukker # Sukkerarter i tabellen er bare sukker som er tilsatt`,
  B: `1 # ingrediens # noe maten er laget av
1 # næringsinnhold # tabellen med fett, sukker, protein og salt
2 # sukkerarter # alt sukkeret til sammen, også det naturlige
2 # sammalt mel # mel der hele kornet er med
2 # E-nummer # kode for et godkjent stoff i mat
3 # produsent # den som har laget varen
3 # brødskalaen # viser hvor grovt et brød er
4 # framheve # å gjøre noe ekstra tydelig, for eksempel med fet skrift
4 # aroma # stoff som gir lukt og smak`,
  Y: `1 # Det er [mest|minst] av ingrediensen som står først, og [minst|mest] av den som står sist.
2 # Tallene i tabellen gjelder [100 g|1 kg|én skje]. Spiser du 50 g, får du [halvparten|det dobbelte].
3 # Glukose, fruktose og [sirup|stivelse|gjær] er sukker. I tabellen står alt samlet som [sukkerarter|fiber].
4 # Er en ingrediens [framhevet|glemt] på forsiden, må det stå hvor mange [prosent|kroner] det er av den.`,
  X: [[3.2, 1, 5, listeQ], [2, 1, 5, naerQ], [1.3, 2, 5, sukkerQ]]
});

/* ============================== ALLERGI OG INTOLERANSE ============================== */
/* Varer og allergenene i dem (alt er funnet på) */
const AV = [
  ["Fiskekaker", ["fisk (60 %)", "melk", "potetmel", "løk", "salt"], ["fisk", "melk"], "fiskekake"], ["Tomatsuppe", ["tomat (65 %)", "vann", "fløte", "løk", "selleri", "salt"], ["melk", "selleri"], "tomat"], ["Pesto", ["basilikum", "rapsolje", "ost", "cashewnøtter", "salt"], ["melk", "nøtter"], "basilikum"],
  ["Hummus", ["kikerter (58 %)", "rapsolje", "vann", "sesampasta", "sitronsaft", "salt"], ["sesamfrø"], "hummus"], ["Majones", ["rapsolje (75 %)", "vann", "eggeplomme", "eddik", "sennep", "salt"], ["egg", "sennep"], "majones"], ["Kjeks", ["hvetemel", "sukker", "smør", "sirup", "salt"], ["gluten", "melk"], "knekkebrod"],
  ["Soyasaus", ["vann", "soyabønner", "hvete", "salt"], ["soya", "gluten"], "soyasaus"], ["Müslibar", ["havregryn", "honning", "peanøtter", "rosiner", "salt"], ["gluten", "peanøtter"], "havregryn"], ["Grønnsakssuppe", ["vann", "gulrot", "potet", "purre", "salt", "pepper"], [], "gulrot"], ["Karbonader", ["storfekjøtt (85 %)", "vann", "potetmel", "løk", "salt", "pepper"], [], "karbonade"],
  ["Rekesalat", ["reker (40 %)", "rapsolje", "eggeplomme", "dill", "sennep", "salt"], ["skalldyr", "egg", "sennep"], "reke"], ["Knekkebrød", ["sammalt rug", "vann", "sesamfrø", "salt"], ["gluten", "sesamfrø"], "knekkebrod"], ["Eplemos", ["epler (90 %)", "sukker", "vann"], [], "eple"]
];
const SKJULT = { melk: { ost: "ost er laget av melk", smør: "smør er laget av melk", "fløte": "fløte er en del av melken" }, gluten: { hvetemel: "hvete har gluten", hvete: "hvete har gluten", "sammalt rug": "rug har gluten", havregryn: "vanlig havre har spor av hvete eller bygg" }, sesamfrø: { sesampasta: "sesampasta er malte sesamfrø" }, egg: { eggeplomme: "plommen er en del av egget" }, nøtter: { cashewnøtter: "cashewnøtter hører til nøttene" }, soya: { soyabønner: "soyabønner er soya" }, skalldyr: { reker: "reker er skalldyr" } };
const hvorforA = (v, a) => { const s = SKJULT[a] || {}, t = v[1].find(x => s[x.replace(/ \(.*/, "")]); return t ? `${t.replace(/ \(.*/, "")}: ${s[t.replace(/ \(.*/, "")]}` : `det står ${a} på lista`; };
const ALGN = ["melk", "egg", "gluten", "fisk", "soya", "sesamfrø", "nøtter", "peanøtter", "skalldyr", "sennep", "selleri"];
const sier = a => a === "gluten" ? "har cøliaki og tåler ikke gluten" : `er allergisk mot ${a}`;
const kanQ = (r, n) => {
  const a = r.av(n < 3 ? ["melk", "egg", "fisk", "nøtter", "gluten"] : ["melk", "egg", "gluten", "sesamfrø", "soya", "sennep", "selleri", "skalldyr"]), hvem = r.av(HVEM), har = AV.filter(v => v[2].includes(a)), uten = AV.filter(v => !v[2].includes(a)), kort = l => l.join(", ");
  if (r.sjanse(.5)) { const ok = r.av(uten), nei = r.trekk(har, Math.min(2, har.length)); while (nei.length < 2) return kanQ(r, n); const l = r.bland([ok, ...nei]); return { type: "valg", sp: `${hvem} ${sier(a)}. Hvilken av disse varene passer?`, fig: F.tabell([["Vare", "Ingredienser"], ...l.map(v => [v[0], kort(v[1])])]), valg: l.map(v => v[0]), svar: ok[0], losning: nei.map(v => `**${v[0]}** passer ikke: ${hvorforA(v, a)}.`).join("\n") + `\n**${ok[0]}** har ikke ${a}.`, hint: `Hva er laget av ${a === "gluten" ? "hvete, rug eller bygg" : a}?` }; }
  const v = r.av(AV.filter(x => x[2].length)), g = v[2], f = r.trekk(ALGN.filter(x => !g.includes(x) && !(x === "peanøtter" && g.includes("nøtter")) && !(x === "nøtter" && g.includes("peanøtter"))), 5 - g.length); return { type: g.length > 1 ? "flervalg" : "valg", sp: `Hvilke${g.length > 1 ? "" : "t"} av allergenene er i ${v[0].toLowerCase()}?${g.length > 1 ? " Velg alle som passer." : ""}\n\n{lilla:«${stor1(kort(v[1]))}.»}`, fig: F.mat(v[3], { b: 110 }), ...(g.length > 1 ? { riktige: g, feil: f } : { svar: g[0], feil: f.slice(0, 3) }), losning: g.map(x => `**${stor1(x)}:** ${hvorforA(v, x)}.`).join("\n"), hint: "Ta ett ord på lista om gangen. Hva er det laget av?" };
};
/* Bytt ut */
const BYTT = [["melk i pannekaker", "havredrikk", "melk", "Havredrikk er laget av havre og vann. Den som også har cøliaki, trenger en glutenfri plantedrikk.", ["laktosefri melk", "skummet melk", "kefir"]], ["hvetemel i sausen", "maisstivelse", "gluten", "Mais har ikke gluten.", ["fint rugmel", "siktet speltmel", "byggmel"]], ["smør på brødet", "margarin uten melk", "melk", "Noen margariner har melk i seg, så les på pakka.", ["laktosefritt meierismør", "smør med rapsolje i", "kremost med urter"]], ["nøtter på salaten", "ristede solsikkefrø", "nøtter", "Solsikkefrø er frø, ikke nøtter. Sjekk at det ikke står «kan inneholde spor av nøtter».", ["hakkede hasselnøtter", "valnøtter i små biter", "ristede cashewnøtter"]], ["fløte i suppa", "kokosmelk", "melk", "Kokosmelk er ikke melk fra dyr, selv om den heter det.", ["laktosefri fløte", "lettrømme", "yoghurt naturell"]], ["soyasaus i woken", "salt og limesaft", "soya", "Vanlig soyasaus har både soya og hvete.", ["misopasta av soyabønner", "sukkerfri soyasaus", "små terninger av tofu"]], ["pasta av hvete", "pasta av ris eller mais", "gluten", "Husk egen kjele og egen sil.", ["fullkornspasta av spelt", "couscous", "eggnudler av hvete"]], ["pesto med cashewnøtter", "urter, olje og solsikkefrø", "nøtter", "Du kan lage den selv og vet akkurat hva som er i.", ["pesto med mandler og ost", "pesto med ristede valnøtter", "smør av hasselnøtter"]]];
const byttQ = (r, n) => { if (r.sjanse(.4)) { const kokos = r.av([0, 4]), l = r.trekk(BYTT.filter((x, i) => i !== kokos), n < 3 ? 3 : 4); return { type: "par", sp: "Hva kan du bytte med?", par: l.map(x => [x[0], x[1]]), losning: l.map(x => `**${stor1(x[0])} → ${x[1]}.** ${x[3]}`).join("\n"), hint: "Hva gjør ingrediensen i retten? Gir den væske, sprøhet eller tykkelse?" }; } const x = r.av(BYTT), hvem = r.av(HVEM), feil = x[4]; return { type: "valg", sp: `${hvem} ${sier(x[2])}. Hva kan du bruke i stedet for ${x[0]}?`, svar: x[1], feil, losning: x[3] + ({ melk: " Laktosefrie varer er også laget av melk og har de samme proteinene.", gluten: x[0].startsWith("pasta") ? " Couscous er laget av hvete, og spelt har også gluten." : " Rug, spelt og bygg har gluten.", nøtter: " Mandler, valnøtter, hasselnøtter og cashewnøtter er nøtter.", soya: " Miso og tofu er laget av soyabønner." }[x[2]]), hint: `Hvilke av svarene har fortsatt ${x[2]} i seg?` }; };
/* Hva handler det om: allergi, laktoseintoleranse eller cøliaki? */
const TRE = [["Immunforsvaret reagerer på proteiner i egg.", 0], ["En smule peanøtt kan være farlig.", 0], ["Leppene hovner opp rett etter en bit fisk.", 0], ["Kroppen lager for lite av stoffet som deler melkesukker.", 1], ["Litt melk går bra, men mye gir vondt i magen.", 1], ["Gulost går vanligvis fint, for den har nesten ikke melkesukker.", 1], ["Gluten skader tarmen, og kosten må være glutenfri hele livet.", 2], ["Hvete, rug og bygg må bort, men ris og mais går fint.", 2], ["Det er en sykdom der kroppen angriper sin egen tarm.", 2]];
const treQ = (r, n) => { const k = ["Matallergi", "Laktoseintoleranse", "Cøliaki"]; if (r.sjanse(.5)) { const l = r.trekk(TRE, n < 3 ? 4 : 6); if (new Set(l.map(x => x[1])).size < 2) return treQ(r, n); return { type: "sorter", sp: "Hva handler det om?", kurver: k, ting: l, losning: k.map((x, i) => `**${x}:** ${TRE.filter(t => t[1] === i)[0][0]}`).join("\n"), hint: "Allergi er immunforsvaret, laktose er melkesukker, og cøliaki handler om gluten." }; } const x = r.av(TRE); return { type: "valg", sp: `Hva passer beskrivelsen til?\n\n{lilla:«${x[0]}»}`, valg: k, svar: k[x[1]], losning: ["**Matallergi:** Immunforsvaret tror at et protein i maten er farlig. Selv små mengder kan være nok.", "**Laktoseintoleranse:** Kroppen har for lite av stoffet som deler melkesukker. Det er ubehagelig, men ikke en allergi.", "**Cøliaki:** Gluten får kroppen til å skade tarmen. Det er verken allergi eller vanlig intoleranse, og kosten må være glutenfri."][x[1]], hint: "Se etter ordene immunforsvar, melkesukker og gluten." }; };
FIG.spor = () => F.vare({ navn: "Krøsj", slogan: "sprø havrekjeks", slag: "eske", bilde: "havregryn", farge: "#7a4fa0", vekt: "200 g", ingredienser: ["havregryn (45 %)", "hvetemel", "sukker", "smør", "salt"], allergener: ["havregryn", "hvetemel", "smør"], spor: ["mandler"], side: "bak" });
FIG.varsel = () => F.tabell([["Tegn på alvorlig allergi"], ["trang hals eller tung pust"], ["utslett og hevelse i ansiktet"], ["kaster opp, blir svimmel"]]);
lag({
  id: "mh6-allergi", kap: "Pakker og reklame", navn: "Mat som alle kan spise", ikon: "🥜", om: "Allergi, intoleranse og cøliaki, og hvordan vi lager trygg mat sammen.",
  forklar: () => [
    { t: "I nesten hver klasse er det noen som ikke tåler all mat. For dem er det ikke snakk om å like eller ikke like. Det kan være **alvorlig**. Den gode nyheten: Når dere kan litt om det, kan alle spise sammen.", f: F.bilde("maltid", {}) },
    { t: "**Allergi:** Immunforsvaret, som skal passe på mot sykdom, tror at et protein i maten er farlig. Så lite som en smule kan være nok. Derfor må maten unngås **helt**. Vanlige ting barn er allergiske mot, er melk, egg, nøtter, peanøtter og fisk.", f: rad([[F.mat("melk", { b: 66 }), "melk"], [F.mat("egg", { b: 66 }), "egg"], [F.mat("peanott", { b: 66 }), "peanøtt"], [F.mat("torsk", { b: 66 }), "fisk"]], 72) },
    { t: "**Laktoseintoleranse** er noe annet. Melk har et sukker som heter laktose. Noen har for lite av stoffet som deler det opp, og får vondt i magen av mye melk. Litt går ofte bra. **Laktosefri** melk passer for dem, men **ikke** for den som er allergisk mot melk. Proteinene er der fortsatt!", f: rad([[F.merke("laktosefri", { b: 90 }), "laktosefri"], [F.mat("melk", { b: 90 }), "har melkeprotein"]], 110) },
    { t: "**Cøliaki** er en sykdom der **gluten** gjør at kroppen skader sin egen tarm. Gluten er i hvete, rug, bygg og spelt. Omtrent 1–2 av 100 har det. De må spise glutenfritt hele livet. Se etter merket med kornakset med strek over.", f: rad([[F.merke("glutenfri", { b: 90 }), "glutenfri"], [F.mat("ris", { b: 90 }), "ris: ok"], [F.mat("hvetemel", { b: 90 }), "hvete: nei"]], 100) },
    { t: "Loven sier at **14 allergener** alltid skal stå på pakka når de er i maten. De skal være **framhevet**, for eksempel med fet skrift. Trykk og bli kjent med dem.", f: F.bilde("allergener", { utforsk: true }) },
    { t: "Allergener gjemmer seg bak andre ord. **Smør, fløte og ost** er melk. **Sammalt rug** er gluten. **Majones** har egg. «Kan inneholde spor av …» betyr at litt kan ha havnet i maten på fabrikken. Les lista **hver gang**, for oppskriften kan være endret.", f: F.vare({ navn: "Krøsj", slogan: "sprø havrekjeks", slag: "eske", bilde: "havregryn", farge: "#7a4fa0", vekt: "200 g", ingredienser: ["havregryn (45 %)", "hvetemel", "sukker", "smør", "salt"], allergener: ["havregryn", "hvetemel", "smør"], spor: ["mandler"], side: "bak", vis: "allergener" }) },
    { t: "Slik lager dere trygg mat på kjøkkenet:\n\n1. **Spør** den det gjelder, og en voksen.\n2. **Les** alle listene.\n3. Lag den trygge maten **først**, med rene hender og ren benk.\n4. Bruk **egen** skjærefjøl, kniv, kjele og øse.\n5. Dekk til, og merk maten med navn.\n6. Press aldri noen til å smake." },
    { t: "Får noen **trang hals, tung pust eller blir svimmel** etter å ha spist? Rop på en voksen, og **ring 113 med en gang**. Har personen en adrenalinpenn, skal den settes på **utsiden av låret**. Bli hos den som er syk.", f: F.tabell([["Alvorlig? Ring 113"], ["trang hals eller tung pust"], ["hovner opp i ansiktet"], ["svimmel eller slapp"]]) },
    { t: "Chili sin carne er en gryte uten melk, egg, gluten, nøtter, fisk og soya. Da kan nesten alle spise av samme gryte. Det er en fin måte å være sammen på! Les på hver boks likevel.", f: F.oppskrift({ tittel: "Chili sin carne", porsjoner: 4, tid: "40 min", voksen: "ved komfyren og med kniven", bilde: F.rett("chili"), ting: [[1, "", "løk"], [1, "", "paprika"], [2, "", "gulrøtter"], [2, "ss", "rapsolje"], [2, "ts", "malt spisskummen"], [1, "ts", "paprikapulver"], [2, "", "bokser hakkede tomater (400 g i hver)"], [2, "", "bokser bønner (400 g i hver)"], [1, "", "liten boks mais"], [0.5, "ts", "salt"], "Til servering", [3, "dl", "ris"]], utstyr: ["gryte", "kjele til risen", "skjærefjøl", "kniv", "tresleiv", "boksåpner", "dørslag"], steg: ["Vask benk og hender. Les ingredienslista på boksene og krydderet.", "Hakk løk, paprika og gulrot i små biter.", "Fres dem i oljen i 5 minutter. Ha i krydderet, og rør i ett minutt.", "Ha i tomatene. La det småkoke i 15 minutter.", "Skyll bønner og mais i dørslaget. Ha dem i, og kok i 5 minutter til.", "Kok risen imens, slik det står på pakka. Smak til med salt. Sett sterk saus på bordet ved siden av."], tips: "Noen krydderblandinger og buljonger har selleri, sennep eller hvete i seg. Rømme og ost settes i egne skåler på bordet, med egen skje." }) }
  ],
  I: [{ b: "allergener", n: [1, 4], hv: "Hvor er", d: `1 # melk # melk # er også i smør, ost og fløte
1 # egg # egg # er også i majones og mange kaker
1 # fisk # fisk # er også i kaviar og fiskekaker
1 # gluten # korn med gluten # er i hvete, rug og bygg
2 # peanott # peanøtter # vokser under jorda og er egentlig en belgvekst
2 # notter # nøtter # er for eksempel mandler, hasselnøtter og cashewnøtter
2 # soya # soya # er bønnen som tofu og soyasaus er laget av
3 # sesam # sesamfrø # er i hummus og på mange hamburgerbrød
3 # skalldyr # skalldyr # er reker, krabbe og hummer
3 # selleri # selleri # er i mange buljonger og supper
4 # sennep # sennep # er i mange dressinger og marinader
4 # blotdyr # bløtdyr # er blåskjell, østers og blekksprut`, ikke: ["tall"] }],
  S: [{ n: [1, 4], sp: "Har maten gluten?", k: ["Har gluten", "Uten gluten"], hint: "Hvete, rug, bygg og spelt har gluten.", t: `0 # brød av hvetemel # # mat:loff
0 # vanlig pasta # # mat:pasta
0 # knekkebrød av rug # # mat:knekkebrod
0 # couscous # Couscous er laget av hvete. # mat:couscous
0 # soyasaus # Vanlig soyasaus er laget med hvete. # mat:soyasaus
0 # speltboller
1 # ris # # mat:ris
1 # poteter # # mat:potet
1 # maistortilla
1 # linser # # mat:linser
1 # egg # # mat:egg
1 # banan # # mat:banan` }, { n: [2, 5], sp: "Gjør dette maten tryggere for en med allergi, eller blir det farligere?", k: ["Tryggere", "Farligere"], t: `0 # vaske hendene før du lager den trygge maten
0 # lage den allergivennlige maten først
0 # lese ingredienslista hver gang
0 # egen skje i hver skål
0 # skrive navn på boksen
0 # la den det gjelder forsyne seg først
1 # plukke nøttene av kaken # Smuler og fett fra nøttene er igjen.
1 # bruke samme brødkniv til alt
1 # si «litt går sikkert bra» # Så lite som en smule kan være nok.
1 # kaste pakka før noen har lest den
1 # steke fisk og kjøttkaker i samme panne
1 # overraske med hemmelig ingrediens` }],
  Q: `1 # Hva reagerer i kroppen når du er **allergisk** mot mat? # immunforsvaret # skjelettet|smaksløkene|hjertet # Immunforsvaret tror at et protein i maten er farlig. # Det skal egentlig passe på mot sykdom.
1 # Hva betyr det at allergenene er **framhevet** på lista? # De er lette å få øye på # De er skrevet på engelsk|De står på en egen lapp i butikken|De er tatt ut av maten # Loven sier at de 14 allergenene skal skille seg ut, for eksempel med fet skrift. # Hvordan gjør du et ord tydelig?
1 # En i klassen er allergisk mot egg. Hva må dere passe på? # majones # brus|ris|epler # Majones er laget av eggeplommer og olje. # Hva er laget av egg? # mat:egg
1 # Hvilket nummer ringer du hvis noen får trang hals og tung pust etter maten? # 113 # 110|112|02800 # 113 er ambulanse. Rop på en voksen samtidig. # Nummeret til ambulansen.
1 # En venn sier: «Jeg tåler ikke nøtter.» Hva gjør du? # Tar det på alvor og spør hva som er trygt # Gir vennen en bitte liten bit for å teste|Sier at alle liker nøtter|Plukker nøttene av kaken # Det er aldri greit å teste. Den det gjelder, vet mest om sin egen allergi. # Hva ville du selv ønsket?
1 # Hvilket korn har **ikke** gluten? # mais # hvete|rug|bygg # Mais, ris og hirse er uten gluten. # Hva er popkorn laget av?
2 # En i gruppa er allergisk mot **melk**. Hjelper det med laktosefri melk? # Nei, proteinene er der fortsatt # Ja, for den er helt uten melk~Den er laget av melk. Bare melkesukkeret er delt opp.|Ja, hvis den er iskald|Nei, for den har mye mer fett enn vanlig melk # Bruk en plantedrikk i stedet. # Hva er det en allergi reagerer på: sukker eller protein?
2 # Hva betyr «Kan inneholde spor av mandler» på kjeksen? # Litt mandel kan ha havnet i den # Det er mest mandler i den|Mandlene er tatt ut av den igjen|Den smaker av mandler uten å ha det # Fabrikken lager kanskje noe med mandler på samme maskin. Den som er allergisk, bør la være. # Står mandler på selve lista? # spor
2 # Hvilken ingrediens på kjeksen viser at den har **melk**? # smør # sukker|salt|hvetemel # Smør er laget av fløte, som er en del av melken. # Hva er laget av melk? # spor
2 # Hvem må holde seg helt unna gluten hele livet? # den som har cøliaki # den som er allergisk mot egg|den som er laktoseintolerant|alle som trener mye # Gluten skader tarmen deres. Andre har ingen fordel av å slutte med gluten. # Hvilken av dem handler om gluten?
2 # Hva er riktig om **laktoseintoleranse**? # Mange tåler litt melk # Alle må ringe 113 av én slurk|Det smitter|Det betyr at du er allergisk mot kyr # Kroppen har for lite av stoffet som deler melkesukker. Det gir luft og vondt i magen, men er ikke farlig. # Er det det samme som allergi?
2 # Hvilke av disse er blant de 14 allergenene som alltid skal stå på pakka? # sesamfrø|fisk|soya # sukker # Sukker kan være mye av i maten, men er ikke et av de 14 allergenene. # Hva kan noen være allergiske mot?
3 # Dere baker til en med cøliaki med glutenfritt mel. Hva kan likevel ødelegge? # Hvetemel som ligger på benken # At ovnen er litt for varm|At deigen er for blank og klissete|At mer enn to baker sammen # Vask alt først, og bruk egne redskaper. Smuler er nok til å skade tarmen. # Hva lå på benken fra før?
3 # Hvorfor må den allergivennlige maten lages **først**? # Da er benk og redskap rene # Da blir den varmere|Da tar den kortere tid å spise opp|Da slipper alle de andre å vente # Etterpå kan det være litt melk, nøtt eller mel overalt. # Når er kjøkkenet renest?
3 # Hvilke ord på en ingrediensliste betyr at varen har **melk**? # smør|fløte|ost # kokosmelk # Kokosmelk er fra kokosnøtt. Smør, fløte og ost er laget av melk fra dyr. # Hvilken kommer ikke fra et dyr?
3 # Hvor settes en adrenalinpenn? # på utsiden av låret # foran på halsen|ytterst på fingertuppen|midt på magen # Låret har en stor muskel, og medisinen virker fort. Ring 113 også når pennen er brukt. # Det er en stor muskel på beinet.
3 # Tabellen viser tegn på alvorlig allergi. Hva gjør du først? # Roper på en voksen og ringer 113 # Venter en times tid og ser om det går over|Gir vennen et stort glass melk|Lar vennen gå hjem alene # Det kan gå fort. Bli hos den som er syk. # Er det bedre å ringe for mye eller for lite? # varsel
3 # Er peanøtt en nøtt? # Nei, den er en belgvekst # Ja, den vokser på nøttetrær|Nei, den er et korn|Ja, den er en mandel uten skall # Den er i slekt med erter og bønner. Derfor står peanøtter og nøtter hver for seg blant allergenene. Mange unngår likevel begge. # Den vokser under jorda. # mat:peanott
4 # En klasse skal på tur. To tåler ikke gluten, og én er allergisk mot melk. Hva kan alle spise? # maistortilla med bønner og salat # hvetelomper med pølse og ketchup|grove skiver med ost|pastasalat med fetaost og oliven # Mais, bønner og salat har verken gluten eller melk. Les på pakkene likevel. # Fjern først alt med hvete, så alt med ost.
4 # Hvorfor er det **ikke** smart å slutte med gluten bare for sikkerhets skyld? # Da mister mange nyttig fiber # Gluten er et vitamin alle må ha|Glutenfri mat er ulovlig for andre|Magen slutter å virke uten hvete # Glutenfritt brød har ofte mindre fiber. Tror du at du ikke tåler gluten, må legen undersøke det mens du fortsatt spiser det. # Hva mister du når du dropper grovt brød?
4 # Oppskriften på en saus du alltid kjøper, er blitt endret. Hva lærer det oss? # Vi må lese lista hver gang # Vi kan stole på det vi husker|Vi må aldri kjøpe saus|Allergener kan ikke endres # Produsenten kan bytte ut en ingrediens uten at pakka ser annerledes ut foran. # Hva hvis de har byttet til noe med melk?
4 # Hva er galt med å steke fiskekaker og grønnsaksburgere i **samme** panne når en er allergisk mot fisk? # Fiskeprotein havner i burgeren # Burgeren blir for varm|Grønnsaker smaker aldri av fisk|Pannen kan ikke brukes igjen # Steking fjerner ikke allergener. Bruk egen, ren panne og egen stekespade. # Hva blir igjen i oljen?
4 # Noen sier: «Du er bare kresen.» Hva er det beste svaret til den som sier det om en med allergi? # «Allergi er en sykdom, ikke et valg» # «Alle er litt kresne»|«Da kan vi teste med en liten bit»|«Bare spis, så går det over» # Den med allergi kan ikke bestemme seg for å tåle maten. # Kan man velge å slutte å være allergisk?
5 # I en klasse på 25 har 2 matallergi. Hvor mange prosent er det? # 8 % # 2 %|25 %|12,5 % # 2 av 25 er det samme som 8 av 100. Fagfolk regner med at omtrent 5 av 100 barn i Norge har matallergi. # Hvor mange ganger går 25 i 100?
5 # Dere skal lage buffé til foreldrekveld. Hvilken plan er tryggest? # Skilt med allergener, og egen skje i hvert fat # Alt på samme fat, så ingen føler seg utenfor|Ingen skilt, men en voksen som husker alt|Be alle med allergi om å spise hjemme først # Skilt gjør at alle kan velge selv, og egne skjeer hindrer at maten blandes. # Hvordan får en fremmed vite hva som er i maten?
5 # Hvorfor er kokos- og havredrikk ikke alltid et trygt bytte for vanlig melk? # Havre kan ha spor av gluten # De er egentlig laget av kumelk|De kan ikke varmes opp|De har mer melkesukker # Tenk på hele gruppa: Et bytte som hjelper én, kan være feil for en annen. Se etter glutenfri havre. # Hva hvis en annen i gruppa har cøliaki?
5 # Vafler til klassen: hvetemel, melk, egg, smør og sukker. Hvor mange av de 14 allergenene er i dem? # 3 # 4~Smør er også melk.|5|2 # Gluten i hvetemelet, melk i melk og smør, og egg. # Hører smør og melk til samme allergen? # rett:vafler
5 # Hvorfor er **felles mat** viktig når noen ikke tåler alt? # Da slipper de å være utenfor # Da blir maten billigere for skolen|Da lærer de seg å tåle maten|Da trenger ingen å lese lista # Ofte trenger dere bare å bytte én ting i oppskriften for at alle kan spise det samme. # Hvordan kjennes det å sitte med egen mat?`,
  P: `1 # Smør og ost er laget av melk # Smør har ingenting med melk å gjøre
1 # Allergi handler om immunforsvaret # Allergi er det samme som å være kresen
2 # En smule kan være nok til å gi en allergisk reaksjon # Litt går alltid bra, også med allergi
2 # Laktosefri melk passer ikke for den som er allergisk mot melk # Laktosefri melk passer for alle med melkeallergi
2 # Cøliaki varer hele livet # Cøliaki går over etter noen uker uten brød
3 # Allergener blir ikke borte når maten stekes # Allergener forsvinner når maten blir varm nok
3 # Nøttene må aldri bare plukkes av kaken # Uten nøttene på toppen er kaken trygg
4 # Glutenfri mat er ikke sunnere for dem som tåler gluten # Alle blir friskere av å slutte med gluten
4 # Adrenalinpennen settes på utsiden av låret # Adrenalinpennen settes i halsen
5 # De 14 allergenene skal opplyses om i kantiner også # Allergener må bare opplyses om på pakker`,
  B: `1 # allergen # noe i maten som kan gi en allergisk reaksjon
1 # gluten # protein i hvete, rug og bygg
2 # laktose # sukkeret i melk
2 # immunforsvaret # kroppens forsvar mot sykdom
2 # cøliaki # sykdom der gluten skader tarmen
3 # spor # svært små mengder som kan ha havnet i maten
3 # intoleranse # at kroppen ikke klarer å fordøye noe ordentlig
4 # adrenalinpenn # medisin mot alvorlig allergisk reaksjon
4 # reaksjon # det kroppen gjør når den møter noe`,
  K: `2 # Dere lager mat til en med nøtteallergi. Sett stegene i rekkefølge. # Spør hva personen ikke tåler|Les alle ingredienslistene|Vask benk, hender og redskap|Lag den trygge maten|Dekk til og merk den # Først vite, så lese, så vaske, så lage. # Hva må dere vite aller først?
4 # En venn får trang hals etter å ha spist. Sett det du gjør i rekkefølge. # Rop på en voksen|Ring 113|Gjør det de sier i telefonen|Fortell folkene i ambulansen hva vennen har spist # Har vennen en adrenalinpenn, skal en av dere hjelpe med den med en gang, mens en annen ringer. # Hvem trenger du hjelp av først?`,
  Y: `1 # Ved allergi reagerer [immunforsvaret|smaken] på et [protein|vitamin] i maten. Da må maten unngås [helt|litt].
2 # Den som er laktoseintolerant, har vansker med [melkesukker|egg]. Den som har cøliaki, må holde seg unna [gluten|laktose].
3 # Kjøkkenet er renest når vi begynner. Derfor lager vi den [allergivennlige|vanlige] maten først, med [egne|de samme] redskaper.
4 # Rug og spelt [har|har ikke] gluten. Ris og mais [har ikke|har] gluten.`,
  X: [[2.6, 1, 5, kanQ], [1.8, 1, 5, byttQ], [1.5, 1, 5, treQ]]
});
}
