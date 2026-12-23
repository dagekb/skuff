/* Stjernereisen: naturfag, 6. trinn, første del (forske, stoffer og livets grupper). Resten ligger i natur-6b.js og natur-6c.js. Formatet står i OPPSKRIFT.md, og planen i plan/natur-6.js. */
{
/* ---------- Hjelpere (de samme øverst i alle de tre filene) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "vulkan", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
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
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 6, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
/* ---------- slutt på hjelperne ---------- */


/* ============================== FORSKE ============================== */
/* Undersøkelser: grad # spørsmål # det vi endrer # det vi måler # det vi holder likt|… # hypotese */
const UNDERSOK = R(`1 # Smelter is fortere i varmt vann enn i kaldt? # temperaturen på vannet # tiden til isen er smeltet # mengden vann|størrelsen på isbitene|glasset # Jeg tror at isen smelter fortest i varmt vann, fordi isen får mer varme der
1 # Vokser karse bedre i lys enn i mørke? # hvor mye lys frøene får # hvor grønn og kraftig karsen blir # mengden vann|temperaturen|antall frø # Jeg tror at karse i lyset blir kraftigst, fordi planter bruker lys til å lage næring
1 # Spretter en varm tennisball høyere enn en kald? # temperaturen på ballen # hvor høyt ballen spretter # høyden vi slipper fra|gulvet|typen ball # Jeg tror at den varme ballen spretter høyest, fordi lufta inni presser mer
1 # Hvor langt ruller en ball på ulike underlag? # underlaget # hvor langt ballen ruller # ballen|farten ved start # Jeg tror at ballen ruller lengst på parkett, fordi det er glattere enn gress og teppe
2 # Løser sukker seg fortere når vi rører i vannet? # hvor mye vi rører # tiden til sukkeret er løst # mengden sukker|mengden vann|temperaturen # Jeg tror at røring gjør det fortere, fordi sukkeret hele tiden møter nytt vann
2 # Bærer en bro av papir mer når papiret er brettet? # hvordan papiret er brettet # hvor mange mynter broen tåler # typen papir|avstanden mellom støttene|størrelsen på arket # Jeg tror at det brettede papiret bærer mest, fordi brettene stiver det av
2 # Flyr papirfly med brede vinger lenger? # bredden på vingene # hvor langt flyet flyr # typen papir|kraften i kastet|rommet vi kaster i # Jeg tror at brede vinger gir lengst flyging, fordi lufta bærer dem bedre
2 # Hvor lang tid bruker pendler med ulik snor på å svinge? # lengden på snora # tiden på ti svingninger # loddet|vinkelen vi slipper fra # Jeg tror at en lang snor gir langsomme svingninger, fordi loddet må flytte seg lenger
3 # Hvilket materiale holder best på varmen? # materialet rundt koppen # temperaturen i vannet etter 20 minutter # mengden vann|temperaturen ved start|koppen|tykkelsen på materialet # Jeg tror at ull holder best på varmen, fordi det er mye luft mellom ulltrådene
3 # Fryser saltvann saktere enn ferskvann? # hvor mye salt det er i vannet # tiden til vannet er frosset # mengden vann|temperaturen i fryseren|formen på begeret # Jeg tror at saltvann fryser saktest, fordi sjøen sjelden fryser om vinteren
3 # Ruller en lekebil lenger når rampen er høy? # høyden på rampen # hvor langt bilen ruller ut på gulvet # bilen|gulvet|lengden på rampen # Jeg tror at bilen ruller lengst fra en høy rampe, fordi den får større fart
3 # Hever gjærdeig bedre når den står varmt? # temperaturen der deigen står # hvor høy deigen er etter 30 minutter # mengden gjær|mengden mel|bollen # Jeg tror at deigen hever best når den er lunken, fordi gjærcellene trives da
4 # Husker elever flere ord når det er stille i rommet? # lyden i rommet # hvor mange ord elevene husker # hvor lenge de øver|hvor vanskelige ordene er|tidspunktet på dagen # Jeg tror at de husker flest ord når det er stille, fordi det er lettere å konsentrere seg
4 # Synker store fallskjermer saktere enn små? # størrelsen på fallskjermen # tiden ned til gulvet # loddet|høyden vi slipper fra|stoffet i skjermen # Jeg tror at den største synker saktest, fordi den må skyve vekk mer luft
4 # Lander det flere humler på lilla blomster enn på hvite? # fargen på blomstene # antall humler på ti minutter # været|antall blomster|tidspunktet på dagen # Jeg tror at det lander flest på de lilla, fordi humler ser lilla og blått godt
4 # Vokser tomatplanter bedre med mer gjødsel? # mengden gjødsel # hvor mye plantene vokser på to uker # lyset|vannet|jorda|størrelsen på potta # Jeg tror at litt gjødsel hjelper, fordi plantene trenger mineraler for å vokse
5 # Reagerer vi raskere når vi har sovet godt? # antall timer søvn natta før # reaksjonstiden # testen|tidspunktet på dagen|hvor mye deltakerne har øvd # Jeg tror at mye søvn gir kortere reaksjonstid, fordi hjernen er uthvilt
5 # Blir mørke klær varmere i sola enn lyse? # fargen på stoffet # temperaturen under stoffet # tykkelsen på stoffet|tiden i sola|stedet # Jeg tror at det blir varmest under svart stoff, fordi mørke farger tar opp mest lys
5 # Er det flere småkryp i jorda der det ligger løv oppå? # tykkelsen på løvlaget # antall småkryp i en boks jord # mengden jord|årstiden|hvor lenge vi leter # Jeg tror at mye løv gir flest småkryp, fordi løvet er mat og holder på fuktigheten
5 # Varer såpebobler lenger når lufta er fuktig? # hvor fuktig lufta er # tiden til boblene sprekker # såpeblandingen|størrelsen på boblene|temperaturen # Jeg tror at de varer lengst i fuktig luft, fordi såpehinnen tørker saktere`).map(([n, sp, endre, maale, likt, hyp]) => ({ n: +n, sp, endre, maale, likt: D(likt), hyp: pkt(hyp) }));
const undersokQ = (r, n) => {
  const u = r.av(UNDERSOK.filter(x => x.n <= n && x.n >= n - 1)), hode = `Noen elever lurer på: *${u.sp}*\n\n`, alt = `Vi **endrer** ${u.endre}. Vi **måler** ${u.maale}. Vi holder ${og(u.likt)} **likt** hver gang.`, v = r.hel(1, n < 2 ? 3 : 5);
  if (v === 1) return { type: "valg", sp: hode + "Hvilken variabel skal de **endre**?", svar: u.endre, feil: [u.maale, ...r.trekk(u.likt, 2)], hvis: { [u.maale]: "Det er dette de skal måle. Hva er det de prøver ut ulike utgaver av?" }, losning: alt, hint: "Hva er det de vil prøve ut flere utgaver av?" };
  if (v === 2) return { type: "valg", sp: hode + "Hva skal de **måle**?", svar: u.maale, feil: [u.endre, ...r.trekk(u.likt, 2)], hvis: { [u.endre]: "Det er dette de skal endre. Hva er resultatet de ser etter?" }, losning: alt, hint: "Hva er resultatet som gir svar på spørsmålet?" };
  if (v === 3) return { type: "flervalg", sp: hode + "Hva må de holde **likt** hver gang, så forsøket blir rettferdig? Velg alle som passer.", riktige: u.likt, feil: [u.endre, u.maale], losning: alt, hint: "Det de undersøker, skal endre seg. Alt annet som kan påvirke resultatet, skal være likt." };
  if (v === 4) return { type: "sorter", sp: hode + "Sorter variablene.", kurver: ["Endre", "Måle", "Holde likt"], ting: r.bland([[u.endre, 0], [u.maale, 1], ...u.likt.map(x => [x, 2])]), losning: alt, hint: "Det er bare én variabel i «Endre» og én i «Måle»." };
  return { type: "valg", sp: hode + "Hvilken setning er en **hypotese**?", svar: u.hyp, feil: [`Vi skal endre ${u.endre} og måle ${u.maale} flere ganger.`, `Vi passer på at ${og(u.likt)} er akkurat som før hver gang vi prøver.`, u.sp], losning: `Hypotesen sier hva eleven **tror**, og **hvorfor**: ${u.hyp} De andre setningene er spørsmålet og planen for forsøket.`, hint: "En hypotese sier hva du tror, og hvorfor du tror det." };
};
/* Måletabeller: det vi endrer, verdiene, det vi måler, målingene, en hypotese som stemmer med målingene, en som ikke gjør det, det som skulle vært likt, verdien og steget når det ble endret */
const MAALINGER = [
  ["Vann (°C)", [10, 25, 40, 55], "Tid (s)", [190, 120, 70, 35], 5, "Sukker løses fortere i varmt vann enn i kaldt.", "Sukker løses like fort i kaldt og varmt vann.", "Sukker (g)", 5, 5, "sukker"],
  ["Snor (cm)", [20, 40, 60, 80], "Tid på 10 svingninger (s)", [9, 13, 16, 18], 0, "En lang pendel svinger saktere enn en kort.", "Lengden på snora har ingenting å si for hvor fort pendelen svinger.", "Lodd (g)", 50, 50, "pendelen"],
  ["Lodd (g)", [50, 100, 150, 200], "Tid på 10 svingninger (s)", [14.2, 14.1, 14.2, 14.1], 0, "Massen til loddet har nesten ingenting å si for svingetiden.", "Et tungt lodd svinger mye fortere enn et lett.", "Utslag (°)", 10, 5, "loddet"],
  ["Rampe (cm)", [10, 20, 30, 40], "Rullelengde (cm)", [65, 130, 190, 245], 6, "Bilen ruller lenger når rampen er høyere.", "Bilen ruller like langt uansett hvor høy rampen er.", "Bil (g)", 80, 20, "bilen"],
  ["Skjerm (cm)", [20, 30, 40, 50], "Falltid (s)", [1.1, 1.5, 1.9, 2.4], 0, "En stor fallskjerm synker saktere enn en liten.", "En stor fallskjerm synker fortere enn en liten.", "Lodd (g)", 20, 10, "fallskjermen"],
  ["Lag med ull", [0, 1, 2, 3], "Etter 20 min (°C)", [41, 50, 55, 58], 1, "Flere lag med ull holder bedre på varmen.", "Antall lag med ull har ingenting å si for temperaturen.", "Vann (dl)", 2, 1, "koppen"],
  ["Isbit (g)", [10, 20, 30, 40], "Smeltetid (min)", [4, 7, 10, 12], 0, "En stor isbit bruker lengre tid på å smelte enn en liten.", "En stor isbit smelter fortere enn en liten.", "Vann (°C)", 20, 5, "isbiten"],
  ["Rom (°C)", [5, 15, 25, 35], "Høyde på deigen (cm)", [5, 7, 10, 13], 0, "Gjærdeig hever fortere når den står varmt.", "Gjærdeig hever best i kjøleskapet.", "Gjær (g)", 10, 5, "deigen"]
];
const tabellQ = (r, n) => {
  const [x, xs, y, ys, sl, sann, usann, tredje, t0, ts] = r.av(MAALINGER), slag = r.av(n < 4 ? ["ja", "nei"] : ["ja", "nei", "urett"]), m = ys.map(v => v + (sl ? r.hel(-sl, sl) : 0)), hyp = slag === "nei" ? usann : sann, l3 = xs.map((_, i) => slag === "urett" ? t0 + ts * i : t0);
  const S = { ja: "Ja, målingene støtter hypotesen", nei: "Nei, målingene støtter ikke hypotesen", urett: "Det kan vi ikke si, for to ting ble endret samtidig" };
  return { type: "valg", sp: `Hypotese: *${hyp}*\n\nStøtter målingene hypotesen?`, fig: F.tabell([[x, y, tredje], ...xs.map((v, i) => [tall(v), tall(m[i]), tall(l3[i])])]), valg: [S.ja, S.nei, S.urett], svar: S[slag], hint: "Se først på kolonnen til høyre. Var den lik hver gang? Følg så tallene i de to andre kolonnene.", losning: slag === "urett" ? `Både «${x}» og «${tredje}» ble endret samtidig. Da vet vi ikke hvilken av dem som ga forskjellen. Forsøket må gjøres om, med bare én endring.` : `«${tredje}» er lik hver gang, så forsøket er rettferdig. Når «${x}» går fra ${tall(xs[0])} til ${tall(xs[3])}, går «${y}» fra ${tall(m[0])} til ${tall(m[3])}. ${slag === "ja" ? "Det passer med hypotesen." : "Det passer ikke med hypotesen. Målingene tyder i stedet på dette: " + sann}` };
};
Object.assign(FIG, {
  trinnene: () => F.flyt(["Spørsmål", "Hypotese", "Forsøk", "Målinger", "Konklusjon"], { farger: ["bla", "lilla", "oransje", "gronn", "rod"] }),
  toplanter: () => F.tabell([["", "Plante A", "Plante B"], ["Lys", "i vinduet", "i skapet"], ["Vann", "2 dl hver dag", "ingenting"], ["Etter 2 uker", "grønn og fin", "vissen"]]),
  pendelbord: () => F.tabell([["Snor", "Tid på 10 svingninger"], ["20 cm", "9 s"], ["40 cm", "13 s"], ["60 cm", "16 s"], ["80 cm", "18 s"]])
});
lag({
  id: "nf6-hypotese", kap: "Forske og finne svar", navn: "Hypoteser og variabler", ikon: "🔬", om: "Lag en god gjetning, og finn ut om den holder.",
  forklar: () => [
    { t: "Du sitter på en huske og lurer: **Hva bestemmer hvor lang tid en tur fram og tilbake tar?** Er det hvor tung du er, hvor høyt du svinger, eller hvor lange tauene er? Slike spørsmål kan du finne svar på selv. Forskere går fram slik:", f: FIG.trinnene() },
    { t: "En **hypotese** er en gjetning med en grunn. Du sier hva du tror, **og** hvorfor. Et godt triks er å begynne slik: «Jeg tror at …, fordi …». Hypotesen må kunne prøves. «Husker er gøy» er ingen hypotese, for det er en mening.", f: F.ark("Jeg tror at husken bruker **lengre tid** når tauene er lange, **fordi** setet må flytte seg lenger.", { tittel: "Hypotese", farge: "lilla" }) },
    { t: "Alt som kan endre seg i et forsøk, kalles **variabler**. Du bestemmer deg for én variabel du **endrer**, og én du **måler**. Alt annet holder du **likt**.", f: F.tabell([["Variabel", "I huskeforsøket"], ["Endre", "lengden på tauet"], ["Måle", "tiden på en svingning"], ["Holde likt", "massen og utslaget"]]) },
    { t: "En huske er en **pendel**. Prøv selv! Endre først bare **massen**. Se på perioden, som er tiden for én svingning fram og tilbake. Sett så massen tilbake, og endre bare **lengden på snora**. Hva betyr mest?", f: F.sim("pendel", { L: 1, m: .5, a: 15 }, { vis: ["L", "m"] }) },
    { t: "Hvorfor bare endre én ting? Se på de to plantene. Plante B visnet. Var det fordi den manglet lys, eller fordi den manglet vann? Det kan ingen vite, for **to ting** ble endret samtidig. I et rettferdig forsøk ville bare lyset vært ulikt. Planten som får alt som vanlig, er da **kontrollgruppen**, altså den vi sammenligner med.", f: FIG.toplanter() },
    { t: "Før du måler, sier du hva du venter å få: «Hvis hypotesen stemmer, blir tiden lengre når snora er lang.» Det er en **forutsigelse**. Når du har målt, ser du om tallene passer. Her øker tiden når snora blir lengre. Målingene **støtter** hypotesen. Hadde tiden vært lik hele veien, ville hypotesen ikke fått støtte.", f: FIG.pendelbord() },
    { t: "Er forsøket mislykket hvis hypotesen er feil? **Nei!** Da har du lært noe du ikke visste. Forskere tar ofte feil, og det er slik kunnskapen vokser. De later aldri som om de hadde rett.\n\n**Husk:** hypotese med «fordi», endre én ting, mål, hold resten likt, og prøv flere ganger." }
  ],
  Q: `1 # Hva er en **hypotese**? # En gjetning med en grunn, som kan prøves ut # Et svar vi vet er riktig~Da trenger vi ikke noe forsøk.|En tabell med alle målingene|En liste over alt utstyret vi trenger # Hypotesen er det du **tror** før du undersøker. Etterpå ser du om den fikk støtte. # Du lager den før du gjør forsøket.
1 # Hvilken setning er en god hypotese? # Jeg tror at blomsten visner uten vann, fordi planter trenger vann for å leve # Blomster er finere enn gress|Hvorfor visner blomster når de står i vindu?~Det er et spørsmål.|Vi skal vanne blomsten hver dag klokka ni~Det er en del av planen. # En hypotese sier hva du tror og hvorfor, og den kan prøves. # Se etter «fordi».
1 # Hva kaller vi alt som kan endre seg i et forsøk, for eksempel lys, vann og temperatur? # variabler # hypoteser|konklusjoner|modeller # Variabel betyr noe som kan variere, altså være ulikt. # Ordet ligner på «variere».
1 # Hvor mange variabler bør du endre om gangen? # Bare én # To, så går det fortere~Da vet du ikke hvilken av dem som ga resultatet.|Så mange som mulig|Ingen~Da er det ingenting å sammenligne. # Endrer du bare én ting, vet du at det var den som ga forskjellen. # Hvordan kan du være sikker på hva som virket?
1 # Hva gjør du først når du skal undersøke noe? # Finner et spørsmål jeg lurer på # Skriver ned resultatet|Trekker en konklusjon|Tegner et diagram av målingene # Alt begynner med nysgjerrighet og et spørsmål. # Se på rekkefølgen. # trinnene
1 # Hvilket spørsmål kan du finne svar på med et forsøk? # Hvor lenge brenner et stearinlys? # Hvilken farge er finest?~Det er en mening, og folk er ulike.|Er mandager kjedelige?|Hvem er verdens beste sanger? # Et forsøk trenger noe du kan måle eller telle, for eksempel tid. # Hva kan du måle med en klokke?
2 # Se på tabellen. Hvorfor kan vi ikke vite om plante B visnet av mangel på lys? # Plante B manglet også vann # Plante A sto for nær vinduet|To uker er for kort tid til å se noe|Planter trenger egentlig ikke lys # Både lys og vann var ulikt. Da kan vi ikke vite hvilken av dem som ga forskjellen. # Hvor mange forskjeller er det mellom plantene? # toplanter
2 # Tabellen viser et forsøk med en pendel. Hvilken variabel ble **endret**? # lengden på snora # tiden på ti svingninger~Den ble målt.|antall svingninger~Det var ti hver gang.|størrelsen på bordet # Snora var 20, 40, 60 og 80 cm. Tiden er resultatet. # Hvilke tall bestemte elevene selv? # pendelbord
2 # Hva forteller tabellen? # Jo lengre snor, jo lengre tid # Jo lengre snor, jo kortere tid|Snora har ingenting å si|Tiden var lik hver gang # Tiden øker fra 9 til 18 sekunder når snora blir lengre. # Følg tallene nedover i begge kolonnene. # pendelbord
2 # Ella vil finne ut om lyset har noe å si for hvor høyt karse vokser. Hva må være **likt** for alle frøene? # mengden vann|jorda|antall frø # hvor mye lys de får # Lyset er det hun endrer. Alt annet som kan påvirke karsen, må være likt. # Hva er det hun vil undersøke?
2 # Hva betyr det at et forsøk er **rettferdig**? # Bare det vi undersøker, er ulikt # Alle i gruppa får gjøre like mye~Det er rettferdig mot elevene, men ordet betyr noe annet her.|Hypotesen vår viser seg å være riktig|Resultatet blir det samme for alle ting vi prøver # Når alt annet er likt, er sammenligningen rettferdig. # Tenk på et løp der én starter foran de andre.
2 # Hva skal stå etter «fordi» i en hypotese? # grunnen til at du tror det # det du skal måle|navnet på utstyret|hvor lang tid forsøket tar # «Fordi» viser at du har tenkt over hvorfor det kan være slik. # Prøv å si en setning med «fordi».
3 # Målingene passet ikke med hypotesen til Jonas. Hva bør han gjøre? # Skrive ned det han fant, og lage en ny hypotese # Endre tallene så de passer~Det er juks, og da lærer ingen noe.|Kaste forsøket og late som ingenting|Si at hypotesen fikk støtte likevel # Et resultat du ikke ventet, er også et resultat. Det gir nye ideer. # Hva ville en ærlig forsker gjort?
3 # Hvorfor er det lurt å gjøre forsøket flere ganger? # En enkelt måling kan være feil # Da kan vi velge det svaret vi liker best~Da er vi ikke ærlige.|Første måling teller aldri|Da slipper vi å lage en hypotese # Får du omtrent det samme mange ganger, kan du stole mer på resultatet. # Hva om du ble forstyrret den ene gangen?
3 # Amir vil finne ut hvilken såpe som gir mest skum. Han bruker 1 mL av den ene og 5 mL av den andre. Hva er problemet? # Mengden såpe skulle vært lik # Han skulle brukt bare én såpe|Han skulle ikke ha målt skummet|Han skulle ha brukt varmere vann # Får den ene mer såpe, vet han ikke om det er **typen** eller **mengden** som gir skum. # Hva er ulikt i tillegg til typen såpe?
3 # Hvilken hypotese kan **prøves** med et forsøk? # Varmt vann løser mer sukker enn kaldt # Sukker er godt|Alle burde drikke mer vann|Naturfag er det beste faget # Du kan veie hvor mye sukker som løses i varmt og kaldt vann. De andre er meninger. # Hva kan måles?
3 # Maja tror at tunge lodd faller fortere enn lette. Hvilket forsøk prøver hypotesen best? # Slippe to like store kuler med ulik masse samtidig fra samme høyde # Slippe en stein i dag og en fjær i morgen|Slippe en tung kule fra 2 meter og en lett fra 1 meter|Slippe den samme kula ti ganger fra samme høyde # Bare massen er ulik. Fjæra har en helt annen form, og høyden må være lik. # Hva skal være ulikt, og hva skal være likt?
3 # Hva er forskjellen på en hypotese og en konklusjon? # Hypotesen kommer før forsøket, konklusjonen etter # Hypotesen er riktig, konklusjonen er feil|Hypotesen er for barn, konklusjonen er for forskere|Det er to ord for akkurat det samme # Konklusjonen sier hva målingene viste, og om hypotesen fikk støtte. # Når skriver du dem?
4 # Et forsøk viser at planter med musikk vokste 2 cm mer enn planter uten. Musikkplantene sto også nærmere vinduet. Hva kan vi slutte? # Vi vet ikke om det var musikken eller lyset # Musikk får planter til å vokse|Planter tåler ikke stillhet|Planter hører best i nærheten av vinduer # Plassen ved vinduet ga mer lys. Da er det to forskjeller, og forsøket må gjøres om. # Er det mer enn én forskjell?
4 # En gruppe skal finne ut om hvit eller svart kopp holder best på varmen. Hvilken plan er best? # Like kopper, 2 dl vann på 60 °C i begge, måle etter 10 minutter # Like kopper, varmt vann i den hvite og lunkent i den svarte|En stor svart kopp og en liten hvit, like mye vann|To like kopper, men måle den hvite etter 5 og den svarte etter 10 minutter # Bare fargen er ulik. Mengde, starttemperatur, kopp og tid er like. # Tell forskjellene i hver plan.
4 # Hva er en **kontrollgruppe**? # Noe vi sammenligner med, der vi ikke gjør endringen # Læreren som passer på at alle følger reglene|De som regner ut gjennomsnittet|Målingene som ble feil # Skal du teste gjødsel, trenger du også planter **uten** gjødsel å sammenligne med. # Hvordan vet du at plantene ikke hadde vokst like mye uansett?
4 # Selma gir ti planter gjødsel, og alle vokser. Hun sier at gjødselen virker. Hva mangler? # Planter uten gjødsel å sammenligne med # Flere slags gjødsel|En vekt til å veie jorda|En hypotese om været # Plantene kunne ha vokst like godt uten. Derfor trenger hun en kontrollgruppe. # Hva ville ha skjedd uten gjødsel?
4 # Hypotesen er at frø spirer fortere i fuktig jord enn i tørr jord. Hva er en **forutsigelse** her? # Frøene i fuktig jord kommer opp flere dager før de andre # Frø trenger vann for å få ut næringen inni seg~Det er en forklaring. Hva venter du å se når du teller dager?|I går spirte tre av frøene i den fuktige jorda~Det er et resultat, for det har skjedd.|Hvorfor spirer noen frø fortere enn andre frø?~Det er et spørsmål. # **Hypotesen** er det du tror. **Forutsigelsen** sier hva du kommer til å måle hvis hypotesen stemmer. **Forklaringen** sier hvorfor det blir slik. # Hva kan du telle, som ikke har skjedd ennå?
4 # Hvilket spørsmål er best å undersøke på en skoletime? # Hvor mange dråper vann får plass på en mynt med og uten såpe? # Hvorfor finnes det vann?|Hvor mye vann er det i verdenshavene?|Er vann det viktigste stoffet på jorda? # Det kan telles, det tar kort tid, og det er bare én ting som endres. # Hva kan du telle på noen minutter?
4 # Hypotesen var: «Jo varmere vann, jo fortere smelter isen.» Hva **må** målingene vise for å støtte den? # Kortere smeltetid når vannet er varmere # Lengre smeltetid når vannet er varmere~Da smelter isen saktere.|Like lang smeltetid hver gang|At isen er kaldere enn vannet # «Fortere» betyr at det tar kortere tid. # Hva skjer med tiden når noe går fortere?
5 # En annonse sier: «9 av 10 ble friskere av saften vår.» Hva bør du spørre om først? # Hvor mange ble friske uten saften? # Hvor mye koster en flaske?|Hvilken farge har saften?|Hvem tegnet annonsen? # De fleste blir friske av forkjølelse uansett. Uten en gruppe å sammenligne med, vet vi ikke om saften hjalp. # Hva hadde skjedd uten saften?
5 # Målinger viser at det selges mest is de dagene flest bader. Kan vi si at is får folk til å bade? # Nei, varmt vær kan være grunnen til begge deler # Ja, for tallene følger hverandre|Ja, hvis vi måler mange nok dager|Nei, for is og bading har aldri noe med hverandre å gjøre # To ting kan øke samtidig uten at den ene er årsaken til den andre. Her er **varmen** årsaken til begge. # Hvordan er været disse dagene?
5 # Hvilken påstand kan aldri bli prøvd med et forsøk? # Usynlige feer hjelper blomstene, men de kan ikke merkes på noen måte # Blomster vokser fortere i blått lys enn i rødt|Hunder kan lukte forskjell på te og kaffe|Papirfly med hull i vingene flyr kortere # Når noe aldri kan merkes eller måles, finnes det ingen måling som kan vise at påstanden er feil. # Hva kunne ha vist at påstanden var gal?
5 # To grupper prøvde den samme hypotesen. Den ene målte 3 ganger, den andre 30 ganger. Resultatene var ulike. Hvem stoler du mest på? # Gruppa med 30 målinger, hvis begge målte like nøye # Gruppa med 3 målinger, for de brukte mest tid på hver|Ingen av dem, for resultatene skal alltid være like|Den gruppa som fikk rett hypotese # Tilfeldige feil jevner seg ut når du har mange målinger. # Hva betyr én dårlig måling blant tre, og blant tretti?
5 # Elevene vil vite om 11-åringer hopper lenger om morgenen enn om ettermiddagen. Hva er den lureste planen? # Halvparten hopper først om morgenen, halvparten først om ettermiddagen, og så bytter de # Alle hopper om morgenen den ene dagen, og så er de ferdige|De høyeste hopper om morgenen, og de laveste om ettermiddagen|Alle øver hele dagen og hopper en gang til på slutten # Når gruppene bytter, betyr det ikke noe hvem som er flinkest, eller om man blir bedre av å øve. # Hvordan kan øvelse lure resultatet?
5 # Hvilken grunn er best for å endre på en teori forskere har trodd på lenge? # Mange nye, nøyaktige målinger passer ikke med den # Den er gammel og litt kjedelig|En kjent person liker den ikke|Det finnes en ny film om temaet # Kunnskap endrer seg når det kommer **bevis**, ikke fordi noe er gammelt eller upopulært. # Hva er det forskere legger mest vekt på?`,
  P: `1 # En hypotese skal kunne prøves # En hypotese må være riktig for å være god
1 # Et forsøk begynner med noe man lurer på # Et forsøk begynner med konklusjonen
2 # I et rettferdig forsøk endrer vi bare én variabel # I et rettferdig forsøk endrer vi så mye som mulig
2 # Det vi måler, er resultatet av det vi endret # Det vi måler, bestemmer vi selv på forhånd
3 # Et forsøk er nyttig selv om hypotesen var feil # Et forsøk er mislykket når hypotesen var feil
3 # Flere målinger gjør resultatet tryggere # Én måling er alltid nok
4 # En kontrollgruppe får ikke det vi vil teste # En kontrollgruppe får alltid dobbelt så mye
4 # To ting kan øke samtidig uten at den ene er årsaken til den andre # Når to ting øker samtidig, er den ene alltid årsaken til den andre
5 # Forskere kan endre mening når det kommer nye bevis # Forskere endrer aldri mening
5 # Andre skal kunne gjøre forsøket på nytt og få omtrent det samme # Forsøket er hemmelig, så ingen andre kan prøve det`,
  B: `1 # hypotese # en gjetning med en grunn, som kan prøves
1 # variabel # noe som kan endre seg i et forsøk
1 # måling # et tall du finner med for eksempel klokke, linjal eller vekt
2 # resultat # det du fant ut da du gjorde forsøket
2 # konklusjon # svaret på spørsmålet, etter at du har sett på målingene
3 # kontrollgruppe # det vi sammenligner med, uten endringen
3 # forutsigelse # det du venter å måle hvis hypotesen stemmer
3 # gjennomsnitt # summen av målingene delt på antallet
4 # årsak # grunnen til at noe skjer
4 # pendel # et lodd som svinger i en snor
5 # teori # en forklaring som er støttet av svært mange undersøkelser`,
  K: `1 # Hvordan undersøker en forsker noe? Legg stegene i riktig rekkefølge. # Lure på noe og stille et spørsmål|Lage en hypotese|Gjøre et forsøk og måle|Trekke en konklusjon
2 # Leo undersøker om salt får is til å smelte fortere. Hva gjør han først, og hva gjør han sist? # Skrive hypotesen: «Jeg tror at salt gjør at isen smelter fortere»|Legge to like isbiter på hver sin skål|Strø salt på den ene isbiten|Ta tiden til begge er smeltet|Sammenligne tidene og svare på spørsmålet
3 # Sett sammen en forsøksrapport i riktig rekkefølge. # Spørsmål: Hva lurte vi på?|Hypotese: Hva trodde vi, og hvorfor?|Slik gjorde vi det: utstyr og framgangsmåte|Resultater: tabell med målingene|Konklusjon: Hva fant vi ut?
4 # Målingene støttet ikke hypotesen. Hva er en lur rekkefølge videre? # Sjekke at målingene ble gjort riktig|Skrive ærlig hva målingene viste|Tenke ut en ny forklaring som passer med tallene|Planlegge et nytt forsøk som prøver den nye forklaringen
5 # Slik kan ny kunnskap bli godtatt blant forskere. Legg stegene i rekkefølge. # En forsker får et uventet resultat|Forskeren gjentar forsøket for å være sikker|Forskeren skriver en artikkel om hva hun gjorde og fant|Andre forskere leser artikkelen og prøver selv|Når mange får det samme, blir kunnskapen godtatt`,
  Y: `1 # En hypotese sier hva du [tror|har målt|har kjøpt], og hvorfor.
2 # I et rettferdig forsøk [endrer|gjemmer|teller] vi én variabel og holder resten [likt|ulikt|hemmelig].
3 # Når målingene passer med hypotesen, sier vi at de [støtter|endrer|sletter] den. Passer de ikke, må vi lage en ny [hypotese|måling|tabell].
4 # Planter uten gjødsel er [kontrollgruppen|hypotesen|konklusjonen] når vi vil vite om gjødsel virker.
5 # Is og bading øker samtidig, men det varme været er [årsaken|kontrollgruppen|hypotesen] til begge.`,
  S: [{ n: [1, 3], sp: "Kan det undersøkes med et forsøk, eller er det en mening?", k: ["Kan undersøkes", "En mening"], t: `0 # Synker en appelsin med skall?
0 # Hvor fort smelter en isbit?
0 # Hvor mange dråper får plass på en mynt?
0 # Hvilket papir suger mest vann?
0 # Hvor langt spretter en ball?
1 # Hvilken årstid er koseligst?
1 # Er katter søtere enn hunder?
1 # Hvilket fag er morsomst?
1 # Er regnvær kjedelig?
1 # Hvilken is smaker best?` }, { n: [3, 5], sp: "Hva slags setning er det i forskningen?", k: ["Spørsmål", "Hypotese", "Resultat"], t: `0 # Hvor lenge brenner lyset under et glass?
0 # Hva skjer med karse uten vann?
0 # Løses salt fortere i varmt vann?
1 # Jeg tror lyset slokner fordi oksygenet blir brukt
1 # Jeg tror karsen visner fordi den tørker ut
1 # Jeg tror varmt vann løser saltet fortest fordi partiklene beveger seg mer
2 # Lyset slokna etter 14 sekunder
2 # Karsen uten vann var vissen etter fem dager
2 # Saltet var løst etter 40 sekunder i varmt vann` }],
  X: [[4, 1, 5, undersokQ], [2, 3, 5, tabellQ]],
  rask: `Gjetning med grunn # hypotese # resultat|variabel|måling
Kan endre seg # variabel # hypotese|konklusjon|rapport
Svaret til slutt # konklusjon # hypotese|spørsmål|variabel
Tall fra klokka # måling # hypotese|mening|modell
Endre om gangen # én ting # to ting|fem ting|alt
«Fordi» hører til i # hypotesen # tabellen|måleenheten|overskriften
Lodd i snor # pendel # vekt|rampe|magnet
Uten endringen # kontrollgruppe # hypotese|konklusjon|gjennomsnitt
Kommer først # spørsmålet # målingene|konklusjonen|rapporten
Is er best! # mening # hypotese|måling|variabel`
});

/* ============================== OBSERVASJONER, SLUTNINGER OG FEILKILDER ============================== */
/* Situasjoner: grad # det vi ser # observasjon # slutning # en slutning vi ikke har grunnlag for */
const OBSERV = R(`1 # Gresset er vått om morgenen, men veien er tørr. # Gresset er vått, og veien er tørr # Det kan være dugg på gresset # Det har regnet kraftig hele natta
1 # Det er spor i snøen fra skogen til fuglebrettet. # Det er spor i snøen # Et dyr har vært ved fuglebrettet # Dyret kommer tilbake klokka ni i kveld
1 # Et stearinlys under et glass slokner etter 15 sekunder. # Flammen sloknet etter 15 sekunder # Lyset fikk for lite oksygen under glasset # Lyset ville ha sloknet like fort uten glass
2 # Vannet i glasset har sunket 2 cm på en uke, og ingen har rørt det. # Vannet har sunket 2 cm # Noe av vannet har fordampet # Det er hull i bunnen av glasset
2 # Plantene ved vinduet lener seg mot glasset. # Plantene lener seg mot vinduet # Planter vokser mot lyset # Plantene liker utsikten
2 # To fat har stått i samme rom hele dagen. Isbiten på metallfatet smelter før isbiten på trefatet. # Isbiten på metall smeltet først # Metall leder varme bedre enn tre # Isbiter smelter ikke på tre
3 # En død fisk i akvariet, og termometeret viser 34 °C. # Termometeret viser 34 °C # Vannet kan ha blitt for varmt for fisken # Alle fisker dør i 34 °C
3 # Elevene teller fuglesang et helt døgn. Mellom klokka fem og seks hører de 40 strofer, flere enn i noen annen time. # Elevene hørte 40 strofer mellom klokka fem og seks # Fuglene bruker kanskje morgenen til å markere revir # Fuglene sover hele dagen
3 # En steinblokk ligger alene på ei slette, og den er av en annen bergart enn grunnen. # Blokka er av en annen bergart # Blokka kan være flyttet hit av en isbre # Blokka falt ned fra verdensrommet
4 # Brødet i den lukkede posen har grønne flekker etter ti dager. Brødet i fryseren har ingen. # Brødet i posen har grønne flekker # Muggsopp vokser saktere når det er kaldt # Grønt brød er sunt
4 # Nålen på kompasset snur seg når vi holder en metallting nær. # Nålen snur seg # Tingen er trolig magnetisk # Alle metaller er magnetiske
4 # Pulsen går fra 80 til 150 slag i minuttet når Omar løper. # Pulsen økte fra 80 til 150 # Musklene trenger mer oksygen, så hjertet slår fortere # Omar er syk
5 # I bekken nedenfor veien finner vi to arter småkryp. Ovenfor veien finner vi ni. # Det er sju færre arter nedenfor veien # Noe ved veien kan påvirke livet i bekken # Veisalt har drept alle dyrene
5 # Årringene i et tre er smale fra 2005 til 2010, og brede fra 2011 til 2015. # Årringene fra 2005 til 2010 er smale # Treet kan ha hatt dårligere vekstforhold de første årene # Det snødde hver sommer fra 2005 til 2010`).map(([n, sit, obs, slu, tull]) => ({ n: +n, sit, obs, slu, tull }));
const observQ = (r, n) => {
  const u = r.av(OBSERV.filter(x => x.n <= n && x.n >= n - 1)), v = r.hel(1, 3), los = `**Observasjon:** ${pkt(u.obs)} Det kan vi se, høre eller måle.\n**Slutning:** ${pkt(u.slu)} Det er noe vi tenker oss til.`;
  if (v === 1) return { type: "valg", sp: `*${u.sit}*\n\nHva er en **observasjon** her?`, svar: u.obs, feil: [u.slu, u.tull], hvis: { [u.slu]: "Det er en slutning. Den forklarer det vi så." }, losning: los, hint: "En observasjon kan du se, høre, lukte, kjenne eller måle." };
  if (v === 2) return { type: "valg", sp: `*${u.sit}*\n\nHva er en rimelig **slutning**?`, svar: u.slu, feil: [u.obs, u.tull], hvis: { [u.obs]: "Det er det vi observerte. Hva kan forklare det?" }, losning: los + `\n«${u.tull}» har vi ikke grunnlag for å si.`, hint: "En slutning forklarer det du så, og den må passe med det." };
  const l = r.trekk(OBSERV.filter(x => x.n <= Math.max(2, n)), 3); return { type: "sorter", sp: "Er det en observasjon eller en slutning?", kurver: ["Observasjon", "Slutning"], ting: r.bland(l.flatMap(x => [[x.obs, 0], [x.slu, 1]])), losning: l.map(x => `«${x.obs}» er en observasjon. «${x.slu}» er en slutning.`).join("\n"), hint: "Kan du se eller måle det, er det en observasjon. Forklarer det noe, er det en slutning." };
};
// Avlesing av måleglass og termometer
const avlesQ = (r, n) => {
  if (r.sjanse(.55)) { const v = n < 2 ? r.hel(3, 9) * 10 : n < 3 ? r.hel(5, 18) * 5 : r.hel(21, 94); return { type: "tall", sp: "Hvor mye vann er det i måleglasset?", fig: F.avles({ maks: 100, v }), svar: v, enhet: "mL", ...(n > 2 ? { tol: 1 } : {}), hvis: { [v + 5]: "Pass på hvor langt det er mellom strekene." }, losning: `Vannet buer litt opp langs kanten. Vi leser av nederst i buen, og der er det **${v} mL**.`, hint: "Les av nederst i buen, med øynene i samme høyde som vannet." }; }
  const v = n < 2 ? r.hel(-1, 4) * 10 : n < 3 ? r.hel(-3, 8) * 5 : r.hel(-14, 38); return { type: "tall", sp: "Hvilken temperatur viser termometeret?", fig: F.termometer(v), svar: v, enhet: "°C", losning: `Toppen av den røde søylen står ved **${tall(v)} °C**. ${v < 0 ? "Den er under null, så det er kuldegrader." : "Hver lille strek er én grad."}`, hint: "Finn nærmeste tall først. Tell så de små strekene, og se om du er over eller under null." };
};
// Målinger med en avvikende verdi
const SERIER = [["en bil å rulle ned rampen", "s", 2.1, 3, .1, 1], ["et papirfly å lande", "s", 3.4, 5, .1, 1], ["ti svingninger med pendelen", "s", 14, 20, .1, 1], ["en isbit å smelte", "min", 11, 16, 1, 0], ["såpeboblen å sprekke", "s", 24, 33, 1, 0], ["lyset å slokne under glasset", "s", 17, 24, 1, 0]];
const avvikQ = (r, n) => {
  const [hva, enh, a, b, st, d] = r.av(SERIER), m = r.des(a, b, d), sp = [0, 1, -1, 2, -2], v = r.trekk(sp, 4).map(x => rd(m + x * st)), ut = Number((m * r.av([.5, 1.6, 1.8])).toFixed(d)), alle = r.bland([...v, ut]), tab = F.tabell([["Måling", ...alle.map((_, i) => String(i + 1))], [enh === "s" ? "Tid (s)" : "Tid (min)", ...alle.map(x => tall(x))]]), nr = alle.indexOf(ut) + 1;
  if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: `Fem målinger av tiden det tar for ${hva}. Hvilken måling bør elevene se nærmere på?`, fig: tab, valg: [1, 2, 3, 4, 5].map(x => "måling " + x), svar: "måling " + nr, losning: `Måling ${nr} (${tall(ut)} ${enh}) er langt fra de andre, som ligger mellom ${tall(Math.min(...v))} og ${tall(Math.max(...v))} ${enh}. Noe kan ha gått galt, for eksempel at klokka ble ${ut > m ? "stoppet" : "startet"} for sent. Elevene bør måle på nytt.`, hint: "Hvilket tall ligner ikke på de andre?" };
  return { type: "valg", sp: `Fem målinger av tiden det tar for ${hva}. Måling ${nr} er langt fra de andre. Hva er **mest ærlig** å gjøre?`, fig: tab, svar: "Måle på nytt, og skrive i rapporten hva som skjedde", feil: ["Slette målingen og skrive at dere bare målte fire ganger", "Endre tallet så det ligner på de andre", "Bare bruke måling " + nr + ", siden den er spesiell"], losning: `Et tall som ${tall(ut)} ${enh} skal ikke gjemmes bort. Vi sjekker det med nye målinger og forteller hva vi gjorde. Da kan andre stole på oss.`, hint: "Hva ville du ha stolt på hvis du leste rapporten?" };
};
// Gjennomsnitt av tre til fem målinger
const snittQ = (r, n) => {
  const ant = n < 4 ? 3 : r.av([4, 5]), [hva, enh, a, b] = r.av([["en ball ruller", "cm", 80, 160], ["papirflyet flyr", "dm", 40, 90], ["frøspiren er høy", "mm", 30, 70], ["en elev hopper", "cm", 120, 180]]), g = r.hel(a, b); let v; do { v = Array.from({ length: ant - 1 }, () => g + r.hel(-9, 9)); v.push(g * ant - v.reduce((x, y) => x + y, 0)); } while (Math.abs(v[ant - 1] - g) > 12 || new Set(v).size < ant);
  const s = g * ant; return { type: "tall", sp: `Elevene måler hvor ${hva === "frøspiren er høy" ? "høy frøspiren er i " + tallord(ant) + " potter" : "langt " + hva + " " + tallord(ant) + " ganger"}. Hva er **gjennomsnittet**?`, fig: F.tabell([["Måling", ...v.map((_, i) => String(i + 1))], [enh, ...v.map(String)]]), svar: g, enhet: enh, hvis: { [s]: "Det er summen. Hva må du dele på?" }, losning: `Legg sammen: $${v.join("+")}=${s}$.\nDel på antall målinger: $${s}:${ant}=${g}$.\nGjennomsnittet er **${g} ${enh}**.`, hint: "Legg sammen alle tallene, og del på hvor mange målinger det er." };
};
// Lese av et søylediagram
const DIA = [["Småkryp vi fant i en boks jord", ["mark", "bille", "edderkopp", "spretthale"], 3, 30, "småkryp"], ["Fugler på brettet på en time", ["kjøttmeis", "blåmeis", "skjære", "dompap"], 2, 24, "fugler"], ["Mynter broen tålte", ["flat", "brettet", "rullet", "dobbel"], 4, 40, "mynter"], ["Høyden på fire bønneplanter (cm)", ["plante A", "plante B", "plante C", "plante D"], 3, 18, "cm"]];
const diagramQ = (r, n) => {
  const [tit, navn, a, b, enh] = r.av(DIA), v = r.bland(Array.from({ length: b - a }, (_, i) => a + i)).slice(0, 4), lav = navn.indexOf("flat"), min = v.indexOf(Math.min(...v)); if (lav >= 0) [v[lav], v[min]] = [v[min], v[lav]]; // en flat bro tåler minst
  const fig = `<p><b>${tit}</b></p>` + F.soyler(navn.map((x, i) => [x, v[i]]), { over: true }), i = v.indexOf(Math.max(...v)), j = v.indexOf(Math.min(...v));
  if (n < 3 || r.sjanse(.4)) return { type: "tall", sp: "Hvor stor er **forskjellen** mellom den høyeste og den laveste søylen?", fig, svar: v[i] - v[j], enhet: enh, losning: `Høyest er ${navn[i]} med ${v[i]}, og lavest er ${navn[j]} med ${v[j]}. $${v[i]}-${v[j]}=${v[i] - v[j]}$.`, hint: "Finn den høyeste og den laveste søylen, og trekk fra." };
  const riktige = [`Verdien for ${navn[i]} er høyest`, `Verdien for ${navn[j]} er lavest`], x = r.trekk([0, 1, 2, 3], 2), [p, q] = v[x[0]] > v[x[1]] ? x : [x[1], x[0]]; riktige.push(`${stor1(navn[p])} har en høyere verdi enn ${navn[q]}`);
  return { type: "flervalg", sp: "Hva kan vi lese **rett ut** av diagrammet? Velg alle som passer.", fig, riktige: [...new Set(riktige)], feil: [`${stor1(navn[q])} har en høyere verdi enn ${navn[p]}`, "Resultatet blir helt likt hvert år", "Det finnes en grunn til at tallene er ulike, og den er været"], losning: `Diagrammet viser bare tallene: ${navn.map((y, k) => `${y} ${v[k]}`).join(", ")}. Hvorfor det ble slik, og hvordan det blir neste gang, må vi undersøke mer for å vite.`, hint: "Hold deg til det søylene viser. Resten er gjetning." };
};
Object.assign(FIG, {
  tresteder: () => F.tabell([["Måling", "1", "2", "3", "4"], ["Tid (s)", "2,3", "2,4", "3,9", "2,3"]]),
  blikk: () => rad([[F.avles({ maks: 100, v: 60, b: 150 }), "Les av nederst i buen"]], 170),
  kapp: () => F.soyler([["flat", 6], ["brettet", 24], ["rullet", 31]], { over: true })
});
lag({
  id: "nf6-feilkilder", kap: "Forske og finne svar", navn: "Observasjoner og feilkilder", ikon: "🧐", om: "Se nøye, tenk klart, og finn feilene som lurer deg.",
  forklar: () => [
    { t: "Du kommer hjem. Det ligger jord på golvet, og blomsterpotta er knust. Katten sitter ved siden av. Hva **vet** du, og hva **tror** du? Å skille mellom det to er noe av det viktigste en forsker kan.", f: emo("🪴", "🐈") },
    { t: "En **observasjon** er noe du ser, hører, lukter, kjenner eller måler. En **slutning** er noe du tenker deg til ut fra det. «Potta er knust» er en observasjon. «Katten veltet den» er en slutning. Den kan være riktig, men kanskje det var vinden?", f: F.tabell([["Observasjon", "Slutning"], ["Potta er knust", "Katten veltet den"], ["Plenen er våt", "Det har regnet"]]) },
    { t: "Når du måler, må du være nøye. Hold øynene **i samme høyde** som vannet, og les av **nederst** i buen. Ser du ovenfra, får du feil tall. Her er det 60 mL.", f: FIG.blikk() },
    { t: "En **feilkilde** er noe som kan gjøre målingen feil. Du starter klokka litt sent, vinden tar tak i papirflyet, eller vekta står skjevt. Feilkilder finnes i alle forsøk, også hos de beste forskerne. Poenget er å **finne dem** og gjøre dem så små som mulig." },
    { t: "Se på tallene. Måling 3 er langt fra de andre. Kanskje noen ble forstyrret? Vi sletter den ikke i smug. Vi måler på nytt og forteller hva som skjedde.", f: FIG.tresteder() },
    { t: "Mål flere ganger og regn ut **gjennomsnittet**. Da betyr de små feilene mindre. For 2,3 s, 2,4 s og 2,2 s blir det $(2,3+2,4+2,2):3=2,3$ sekunder.", f: F.tabell([["Måling", "1", "2", "3", "Snitt"], ["Tid (s)", "2,3", "2,4", "2,2", "2,3"]]) },
    { t: "Vis fram det du fant, så andre forstår det. En **tabell** holder orden på tallene. Et **søylediagram** viser forskjellene med en gang. Her ser du hvor mange mynter tre papirbroer tålte.\n\n**Husk:** skill mellom det du ser og det du tror, let etter feilkilder, og fortell ærlig hva som gikk galt.", f: FIG.kapp() }
  ],
  Q: `1 # Hva er en **feilkilde**? # Noe som kan gjøre en måling feil # En bok med gale svar|En hypotese som ikke fikk støtte~En hypotese kan være feil uten at noe er galt med målingene.|En liste over alle målingene vi har gjort # Feilkilder kan være vind, en klokke som startes sent, eller en skjev vekt. # Ordet er satt sammen av «feil» og «kilde».
1 # Hva er en **observasjon**? # Noe du ser, hører, lukter, kjenner eller måler # Noe du tror kan ha skjedd~Det er en slutning.|En gjetning før forsøket~Det er en hypotese.|En regel som alltid stemmer # Observasjoner er det sansene og måleutstyret forteller deg. # Tenk på verbet «å observere», altså å se nøye.
1 # Du skal lese av vannet i et måleglass. Hvor skal øynene være? # I samme høyde som vannet # Rett over glasset~Da ser strekene ut til å stå et annet sted.|Så langt unna som mulig|Nede ved bordet uansett # Ser du skrått ovenfra eller nedenfra, leser du av feil strek. # Prøv med en linjal: Hva skjer når du ser på den fra siden?
1 # Hvorfor er det lurt å måle flere ganger? # Da oppdager vi målinger som er feil # Da blir forsøket ferdig fortere|Da slipper vi å skrive rapport|Da blir hypotesen alltid riktig # Er én måling helt ulik de andre, vet du at du må sjekke den. # Hva om du bare målte én gang, og det var den som ble feil?
1 # Vera tar tiden på en ball som ruller. Hun starter klokka litt etter at ballen er sluppet. Hva blir feil? # Tiden blir for kort # Tiden blir for lang~Klokka gikk en kortere stund enn ballen rullet.|Ballen ruller saktere|Ingenting, for ballen er den samme # Klokka mangler det første lille stykket av rulleturen. # Hvor lenge gikk klokka sammenlignet med ballen?
1 # Hvor passer det best å skrive opp målingene mens du gjør forsøket? # I en tabell # På hånda|I hodet, og så skrive dem ned dagen etter~Da er det lett å huske feil.|I konklusjonen # I en tabell får hvert tall sin plass, og du ser fort om noe mangler. # Hva har rader og kolonner?
2 # Lea veier et eple mens hun holder en hånd på vekta. Hva slags feil er dette? # Vekta viser for mye # Vekta viser for lite|Eplet blir lettere|Det er ingen feil # Hånda trykker ned på vekta, så tallet blir for høyt. # Hva skjer når du trykker på en vekt?
2 # Hvilken feilkilde er viktigst når dere kaster papirfly ute? # Vinden # Fargen på papiret|Hvem som holder tabellen|Hva flyet heter # Vinden kan ta tak i flyet og gjøre kastene ulike. Inne slipper dere den. # Hva kan endre seg fra kast til kast utendørs?
2 # Hvordan regner du ut gjennomsnittet av tre målinger? # Legger dem sammen og deler på tre # Velger den midterste~Det kalles median.|Legger dem sammen og deler på to|Tar den største minus den minste~Det er variasjonsbredden. # Summen delt på antallet gir gjennomsnittet. # Hvor mange målinger er det?
2 # Hvilken setning er en slutning? # Det har trolig vært frost i natt # Det er is på vannpytten|Termometeret viser minus to grader|Gresset er hvitt # De tre andre kan du se eller lese av. Slutningen forklarer det du ser. # Hvilken setning har noen tenkt seg fram til?
2 # Se på tabellen. Hvilken måling skiller seg ut? # måling 3 # måling 1|måling 2|måling 4 # 3,9 sekunder er mye mer enn de andre, som er rundt 2,3 sekunder. # Hvilket tall er lengst fra de andre? # tresteder
2 # Diagrammet viser hvor mange mynter tre papirbroer tålte. Hva viser det? # Den rullede broen tålte flest # Den flate broen tålte flest|Alle tålte omtrent like mange|Den brettede broen tålte færrest # Den rullede tålte 31 mynter, den brettede 24 og den flate bare 6. # Hvilken søyle er høyest? # kapp
3 # Fire elever måler lengden på den samme pulten. De får 119, 120, 121 og 120 cm. Hvorfor er svarene litt ulike? # Små måleforskjeller er helt vanlige # Pulten vokser mens de måler|Tre av dem har løyet|Linjaler virker ikke på pulter # Vi legger linjalen litt ulikt og leser av litt ulikt. Derfor er det lurt å bruke gjennomsnittet. # Kan to mennesker måle helt nøyaktig likt?
3 # Når bør du bli mistenksom på en måling? # Når den er langt unna alle de andre # Når den er litt ulik de andre~Små forskjeller er vanlige.|Når den er et partall|Når den har komma # Små forskjeller er vanlige. Én som er helt annerledes, bør sjekkes. # Hvilket tall stikker seg ut her: 2,3 · 2,4 · 3,9 · 2,3?
3 # Ali veier vann i et beger. Han glemmer å trekke fra massen til begeret. Hva blir feil? # Hver måling blir for høy, like mye hver gang # Målingene blir tilfeldig for høye og for lave|Bare den første målingen blir feil|Vannet blir tyngre for hver måling # Begeret veier like mye hver gang, så feilen er den samme hver gang. Gjennomsnitt hjelper ikke mot slike feil. # Veier begeret det samme hver gang?
3 # Hvilken figur passer best til å vise hvor mange fugler av fire arter du så? # Et søylediagram # Et termometer|En lang tekst uten tall|Et kart over hele verden # Én søyle for hver art gjør det lett å sammenligne. # Hva viser antall i grupper?
3 # To observasjoner: Det er sot i taket, og det lukter røyk. Hva er en rimelig slutning? # Noe har brent her # Taket er malt svart med vilje|Det er sot i taket~Det er en av observasjonene.|Huset har alltid luktet slik # Slutningen må passe med **begge** observasjonene. # Hva kan forklare begge deler på én gang?
3 # Hva bør stå i rapporten under **feilkilder**? # Det som kan ha gjort målingene unøyaktige # Navnene på dem som gjorde feil|Det vi lærte om naturen|En unnskyldning for feil hypotese # Da kan andre vurdere hvor sikre tallene er, og gjøre forsøket bedre. # Hva hjelper leseren å vite?
4 # Fatima spør elever i kantina om de liker skolematen, og 95 % sier ja. Hva er feilkilden? # De som ikke liker maten, sitter kanskje ikke i kantina # Elevene i kantina er for unge til å ha en mening om mat|Fatima burde heller ha smakt på maten selv først|Tallet 95 er for høyt til at det kan stemme # Hun har bare spurt dem som er der. Da får hun ikke vite hva alle mener. # Hvem fikk hun **ikke** spurt?
4 # En termometer-app viser alltid 2 grader for mye. Du måler 20, 21 og 22 grader i tre rom. Hva kan du likevel stole på? # Forskjellen mellom rommene # Temperaturen i hvert rom|Gjennomsnittet av de tre|Ingenting av det # Når feilen er lik hver gang, er forskjellene riktige. Selve temperaturene er 18, 19 og 20. # Hva skjer med forskjellen når alle tallene er 2 for høye?
4 # Elevene vet hvilken saft som er dyrest, og de sier at den smaker best. Hvordan kan de gjøre testen bedre? # Smake uten å vite hvilken saft som er hvilken # Smake bare på den dyre|La den som kjøpte saften, bestemme|Spørre hva reklamen sier # Det vi tror, kan påvirke det vi smaker. I en **blindtest** vet vi ikke hva vi får. # Hva om glassene bare var merket A og B?
4 # Du telte 12 mark i én boks jord fra skolegården. Hva kan du si? # Det var 12 mark i den boksen # Det er 12 mark i hele skolegården|Alle bokser med jord har 12 mark|Skolegården har flere mark enn skogen # Du har bare undersøkt én boks. Du må ta flere prøver, også andre steder, for å si mer. # Hva har du egentlig sett?
4 # Hvilken setning viser best **årsak og virkning**? # Isen smeltet fordi vannet ga den varme # Isen smeltet på en tirsdag|Isen var firkantet, og vannet var blått|Isen smeltet, og Jon hadde genser # «Fordi» forbinder årsaken (varme) med virkningen (isen smelter). # Hvilken setning forklarer hvorfor?
4 # Hvordan kan dere gjøre feilen mindre når dere tar tiden på noe som bare tar ett sekund? # Måle ti på rad og dele på ti # Måle bare én gang, veldig fort|Runde av til nærmeste minutt|La den raskeste løperen ta tiden # Reaksjonstiden din gir en feil på noen tideler. Deler du den på ti, blir den mye mindre. # Slik målte vi pendelen.
5 # Et TV-program sier: «Folk som spiser frokost, gjør det bedre på skolen. Altså blir du flinkere av frokost.» Hva er innvendingen? # Noe annet kan også være ulikt, for eksempel hvor mye de sover # Frokost er alltid usunt, uansett hva man spiser til frokost|TV-programmer har aldri rett når de snakker om skole|Ingen kan måle hvor godt noen gjør det på skolen # At to ting følges ad, beviser ikke at den ene er årsaken. Søvn, stress og hjemmeforhold kan også spille inn. # Hva mer kan være forskjellig mellom gruppene?
5 # To lag måler det samme. Lag A får 20, 21, 20 og 21. Lag B får 12, 29, 17 og 24. Hvilket lag er **mest sikkert** på tallet sitt? # Lag A, for målingene ligger tett # Lag B, for de fant både små og store tall|Like sikre, for gjennomsnittet er like stort~Snittet er 20,5 hos begge, men lag B har stor spredning.|Lag B, for de har det høyeste tallet # Begge får 20,5 i snitt. Når målingene spriker mye, vet vi mindre om hva som er riktig. # Hvor langt er det fra det laveste til det høyeste tallet hos hvert lag?
5 # En forsker får betalt av en brusfabrikk, og finner at brus er sunt. Hva bør du gjøre? # Se etter andre undersøkelser av det samme # Tro på det, for hen er forsker|Si at alle forskere lyver|Kjøpe mer brus # Den som betaler, kan ha et ønske om svaret. Da er det ekstra viktig at andre, uavhengige forskere finner det samme. # Hvem tjener på dette resultatet?
5 # Dere målte bredden av skolegården med skritt og fikk 80, 84 og 79. Hvilken måte å skrive resultatet på er mest **ærlig**? # Omtrent 81 skritt, med noen skritts usikkerhet # Nøyaktig 81,000 skritt|80 skritt, for det er et rundt tall|84 skritt, for det er best å ta med alt # Snittet er 81. Målingene spriker med noen skritt, og det bør leseren få vite. # Hvor nøyaktig er et skritt?
5 # Hvorfor lar forskere andre forskere lese og kritisere arbeidet deres før det gis ut? # Andre ser ofte feil vi selv har oversett # For at ingen andre skal få vite om det|For å få høyere lønn|For at teksten skal bli lengre # Det kalles **fagfellevurdering**. Det gjør kunnskapen tryggere. # Hvorfor er det lurt at noen andre leser stilen din?
5 # Hvilket argument har best støtte i data? # Broen med brettet papir tålte 24 mynter og den flate 6, så bretter gjør papiret stivere # Brettet papir er best, for det sa storebroren min|Alle vet at brettet papir er sterkt|Jeg synes den brettede broen var finest # Et godt argument viser til målinger som andre kan sjekke. # Hvor finner du tall?`,
  P: `1 # En observasjon er noe vi ser, hører eller måler # En observasjon er noe vi gjetter
1 # Alle målinger kan ha små feil # Dyrt utstyr gir aldri feil
2 # En slutning kan være feil selv om observasjonen er riktig # Er observasjonen riktig, må slutningen også være riktig
2 # Vi leser av væske nederst i buen # Vi leser av væske øverst langs kanten
3 # Feilkilder skal skrives i rapporten # Feilkilder bør vi holde hemmelig
3 # En rar måling bør sjekkes med nye målinger # En rar måling kan vi slette uten å si det
4 # Gjennomsnitt hjelper ikke når vekta viser like mye feil hver gang # Gjennomsnitt fjerner alle slags feil
4 # At to ting skjer samtidig, betyr ikke at den ene er årsaken # Skjer to ting samtidig, er den ene alltid årsaken til den andre
5 # Målinger som ligger tett, gir et sikrere resultat # Målinger som spriker mye, gir et sikrere resultat
5 # Andre forskere må få sjekke arbeidet # Et resultat er sikrest når ingen andre får se det`,
  B: `1 # observasjon # noe vi ser, hører, lukter, kjenner eller måler
1 # slutning # noe vi tenker oss til ut fra det vi har sett
1 # feilkilde # noe som kan gjøre en måling unøyaktig
2 # tabell # rader og kolonner som holder orden på målingene
2 # søylediagram # en figur der høyden på hver søyle viser et tall
3 # gjennomsnitt # summen av målingene delt på hvor mange de er
3 # usikkerhet # hvor mye målingene kan være feil
4 # blindtest # en test der man ikke vet hvilken prøve man får
4 # stikkprøve # en liten del vi undersøker for å si noe om helheten
5 # fagfellevurdering # andre forskere leser og sjekker arbeidet`,
  K: `1 # Du skal måle opp 60 mL vann. Legg stegene i rekkefølge. # Sett måleglasset på et flatt bord|Hell i vann til litt under 60-streken|Bøy deg ned så øynene er i høyde med vannet|Drypp i de siste dråpene til bunnen av buen er på 60
2 # Slik finner du gjennomsnittet av fire målinger. # Skriv de fire målingene i en tabell|Legg sammen de fire tallene|Del summen på fire|Skriv svaret med riktig måleenhet
3 # Du får en måling som er helt annerledes enn de andre. Hva gjør du? # Oppdager at én måling skiller seg ut|Tenker over hva som kan ha gått galt|Måler på nytt på samme måte|Skriver i rapporten hva som skjedde
4 # Fra observasjon til konklusjon. # Vi ser at det er færre blomster ved veien|Vi lurer på om salt fra veien er årsaken|Vi vanner like planter med ferskvann og saltvann|Plantene med saltvann visner|Vi sier at salt kan være en av grunnene
5 # Slik lager du en undersøkelse man kan stole på. # Bestemme hva vi vil vite|Prøve metoden på noen få først|Rette det som ikke virket|Samle inn alle dataene|Vise funnene med både tall og usikkerhet`,
  Y: `1 # «Det er spor i snøen» er en [observasjon|slutning|hypotese]. «En rev har gått her» er en [slutning|observasjon|måling].
2 # Vi leser av vannet [nederst|øverst|bakerst] i buen, med øynene [i samme høyde|rett over|langt under].
3 # Når vekta alltid viser 5 gram for mye, blir hver måling [for høy|for lav|riktig].
4 # I en blindtest vet deltakerne [ikke|alltid|på forhånd] hva de får, så det de tror, [kan ikke påvirke|bestemmer|forbedrer] svaret.
5 # Målingene 20, 21 og 20 ligger [tett|spredt|motsatt], så resultatet er [ganske sikkert|helt ubrukelig|tilfeldig].`,
  S: [{ n: [1, 5], sp: "Hva er en feilkilde, og hva gjør målingene bedre?", k: ["Feilkilde", "Gjør målingene bedre"], t: `0 # Klokka startes for sent
0 # Det blåser når vi kaster papirfly
0 # Noen dulter borti bordet
0 # Vekta står skjevt
0 # Vi leser av skrått ovenfra
0 # Vi bruker ulik mengde vann
1 # Vi måler fem ganger
1 # Vi regner ut gjennomsnittet
1 # Vi nullstiller vekta først
1 # Vi leser av i øyehøyde
1 # Vi holder alt annet likt
1 # Vi lar noen andre måle det samme` }],
  X: [[3, 1, 5, observQ], [2, 1, 4, avlesQ], [2.2, 2, 5, avvikQ], [2, 2, 5, snittQ], [2, 1, 5, diagramQ]],
  rask: (r, n) => { if (r.sjanse(.5)) { const g = r.hel(4, 20), d = r.hel(1, 3); return { q: `Snitt: ${g - d}, ${g}, ${g + d}`, svar: String(g), feil: [String(g * 3), String(g + d + 1), String(g - d - 1)] }; } const x = r.av([["Noe jeg ser", "observasjon", "slutning|hypotese|feilkilde"], ["Noe jeg tenker meg til", "slutning", "observasjon|måling|tabell"], ["Vind ute", "feilkilde", "hypotese|slutning|snitt"], ["Skjev vekt", "feilkilde", "observasjon|konklusjon|snitt"], ["Rader og kolonner", "tabell", "søyle|slutning|kurve"], ["Les av vann …", "nederst i buen", "øverst i buen|på glasskanten|ovenfra"]]); return { q: x[0], svar: x[1], feil: x[2].split("|") }; }
});

/* ============================== KJEMISKE REAKSJONER ============================== */
/* Hendelser: grad # det som skjer # 1 = nye stoffer, 0 = samme stoff # hvorfor */
const HEND = R(`1 # Is smelter i et glass # 0 # Isen og vannet er det samme stoffet. Fryser du vannet, får du is igjen.
1 # En vedkubbe brenner opp # 1 # Veden blir til aske og gasser. Du kan ikke få vedkubben tilbake.
1 # En spiker ruster # 1 # Jernet, oksygenet og vannet blir til rust, som er et nytt stoff.
1 # Du klipper et ark i to # 0 # Bitene er fortsatt papir.
1 # Vann koker i en kjele # 0 # Vannet blir til vanndamp, men det er fortsatt vann.
1 # Eddik og natron bruser # 1 # Boblene er karbondioksid, en gass som ikke var der før.
2 # Sjokolade smelter i lomma # 0 # Den blir myk, men det er fortsatt sjokolade.
2 # En oppskåret eplebåt blir brun # 1 # Stoffer i eplet reagerer med oksygenet i lufta og lager nye, brune stoffer.
2 # Sukker løser seg i te # 0 # Sukkeret er der fortsatt. Du kan smake det, og du får det igjen hvis vannet fordamper.
2 # Brødskiva blir brun i brødristeren # 1 # Varmen lager nye stoffer med ny farge, lukt og smak.
2 # Melk blir sur # 1 # Bakterier lager melkesyre av sukkeret i melka.
2 # En ballong sprekker # 0 # Gummien er den samme, den er bare revet i biter.
3 # Gjæren får deigen til å heve # 1 # Gjæren gjør om sukker til karbondioksid og litt alkohol.
3 # Dugg legger seg på et kaldt glass # 0 # Vanndamp i lufta blir til vanndråper. Det er fortsatt vann.
3 # Et kobbertak blir grønt med årene # 1 # Kobberet reagerer med stoffer i lufta og regnet, og får et grønt belegg.
3 # Salt og sand blir rørt sammen # 0 # Stoffene ligger ved siden av hverandre og kan skilles igjen.
3 # Bensin brenner i en motor # 1 # Bensinen og oksygenet blir til karbondioksid og vanndamp.
3 # Våte klær tørker på snora # 0 # Vannet fordamper til lufta. Det er fortsatt vann.
4 # En plante lager sukker av vann og karbondioksid # 1 # Fotosyntesen er en kjemisk reaksjon som trenger lys.
4 # Stearinen rundt veken blir flytende # 0 # Smelting er en faseovergang. Den smeltede stearinen er fortsatt stearin.
4 # Stearindampen brenner i flammen # 1 # Stearinen og oksygenet blir til karbondioksid og vanndamp.
4 # Jernspon og svovelpulver blir blandet i en skål # 0 # En magnet kan fortsatt trekke ut jernet, så ingen nye stoffer er laget.
4 # Kroppen fordøyer et stykke brød # 1 # Næringsstoffene i brødet blir delt opp i mindre, nye stoffer.
4 # Sølvskjeen blir svart i skuffen # 1 # Sølvet reagerer med litt svovel i lufta og får et svart belegg.
5 # Kullsyra bobler ut når du åpner brusen # 0 # Det meste av gassen var løst i drikken fra før. Når trykket blir lavere, slipper den ut.
5 # En brusetablett bobler i vann # 1 # Syre og natron i tabletten reagerer når de løses i vann, og lager karbondioksid.
5 # Saltvann fordamper, og saltet blir liggende igjen # 0 # Saltet var der hele tiden. Vannet har bare gått over til gass.
5 # Sement og vann blir til hard betong # 1 # Sementen reagerer med vannet og lager nye, harde stoffer. Den tørker ikke bare.
5 # Tørris forsvinner uten å bli flytende # 0 # Fast karbondioksid går rett over til gass. Det er samme stoff i en ny fase.
5 # Kroppen din lager varme av maten # 1 # I cellene reagerer sukker med oksygen og blir til karbondioksid og vann.`).map(([n, t, k, h]) => ({ n: +n, t, k: +k, h }));
const hendQ = (r, n) => {
  const l = HEND.filter(x => x.n <= n && x.n >= n - 2);
  if (r.sjanse(.5)) { const x = r.av(l.filter(y => y.n >= n - 1)); return { type: "valg", sp: `*${x.t}.*\n\nHva slags forandring er det?`, valg: ["En kjemisk reaksjon, for det blir laget nye stoffer", "Ingen kjemisk reaksjon, for stoffene er de samme"], svar: x.k ? "En kjemisk reaksjon, for det blir laget nye stoffer" : "Ingen kjemisk reaksjon, for stoffene er de samme", losning: `${x.h}\nDerfor er det **${x.k ? "en kjemisk reaksjon" : "ikke en kjemisk reaksjon"}**.`, hint: "Spør deg selv: Er det fortsatt det samme stoffet etterpå?" }; }
  const a = r.trekk(l.filter(x => x.k), n < 3 ? 2 : 3), b = r.trekk(l.filter(x => !x.k), n < 3 ? 2 : 3); return { type: "sorter", sp: "Blir det laget nye stoffer?", kurver: ["Nye stoffer", "Samme stoff"], ting: r.bland([...a.map(x => [x.t, 0]), ...b.map(x => [x.t, 1])]), losning: [a[0], b[0], b[1]].map(x => `**${x.t}:** ${x.h}`).join("\n"), hint: "Smelte, koke, løse og klippe gir ikke nye stoffer." };
};
/* Massen er den samme: lukket flaske, og åpent glass der gassen slipper ut */
const masseQ = (r, n) => {
  const vann = r.hel(4, 18) * 25, tab = r.av([2, 3, 4, 5]), flaske = r.hel(4, 12) * 10, sum = vann + tab + flaske;
  if (n < 4 || r.sjanse(.4)) return { type: "tall", sp: `En solid plastflaske med lokk veier ${flaske} g. Oppi er det ${vann} g vann. Læreren slipper en brusetablett på ${tab} g oppi og skrur på lokket. Det bobler. Hva viser vekta etterpå?`, svar: sum, enhet: "g", hvis: { [sum - tab]: "Tabletten er borte, men stoffene i den er fortsatt i flaska." }, losning: `Ingenting slipper ut når lokket er på. Tabletten er blitt til andre stoffer, men de veier like mye: $${flaske}+${vann}+${tab}=${sum}$ gram. Slike forsøk gjør vi bare sammen med læreren, for gassen presser på flaska.`, hint: "Kan noe komme ut av flaska?" };
  const gass = r.av([.5, 1, 1.5, 2]), slutt = sum - gass; return { type: "tall", sp: `Et **åpent** glass med vann og to brusetabletter veier ${sum} g før tablettene møter vannet. Når boblingen er over, viser vekta ${tall(slutt)} g. Hvor mange gram gass har sluppet ut i lufta?`, svar: rd(sum - slutt), enhet: "g", losning: `Massen forsvinner aldri. Det som mangler på vekta, er gassen som slapp ut: $${sum}-${tall(slutt)}=${tall(gass)}$ gram.`, hint: "Hvor er stoffene som ikke lenger er i glasset?" };
};
/* Partikkelbokser før og etter */
const BOKS = [[{ H2: 6, O2: 3 }, { H2O: 6 }, "hydrogen", "oksygen", "vann"], [{ C: 5, O2: 5 }, { CO2: 5 }, "karbon", "oksygen", "karbondioksid"], [{ CH4: 3, O2: 6 }, { CO2: 3, H2O: 6 }, "metan", "oksygen", "karbondioksid og vann"], [{ N2: 4, O2: 3 }, null, "nitrogen", "oksygen"], [{ He: 5, O2: 4 }, null, "helium", "oksygen"], [{ H2O: 5, CO2: 2 }, null, "vann", "karbondioksid"], [{ N2: 3, H2: 5 }, null, "nitrogen", "hydrogen"]];
const boksQ = (r, n) => {
  const x = r.av(n < 3 ? BOKS.filter(b => b[0] !== BOKS[2][0]) : BOKS), rx = !!x[1];
  if (rx && n > 2 && r.sjanse(.5)) return { type: "valg", sp: `Først var det ${x[2]} og ${x[3]} i boksen. Etterpå var det ${x[4]}. Hva har skjedd med **atomene**?`, fig: rad([[F.partikkelboks(x[0]), "før"], [F.partikkelboks(x[1]), "etter"]], 150), svar: "De er satt sammen på en ny måte", feil: ["Noen av dem er forsvunnet", "De er blitt til helt nye slags atomer", "De er blitt større og tyngre"], losning: `Det er like mange kuler av hver farge før og etter. I en kjemisk reaksjon blir atomene **satt sammen på nye måter**. Slik ble ${x[2]} og ${x[3]} til ${x[4]}.`, hint: "Tell kulene av hver farge før og etter." };
  return { type: "valg", sp: "Boksene viser partiklene **før** og **etter**. Har det skjedd en kjemisk reaksjon?", fig: rad([[F.partikkelboks(x[0]), "før"], [F.partikkelboks(rx ? x[1] : x[0], { fro: 3 }), "etter"]], 150), valg: ["Ja, partiklene er satt sammen på en ny måte", "Nei, det er de samme partiklene som før"], svar: rx ? "Ja, partiklene er satt sammen på en ny måte" : "Nei, det er de samme partiklene som før", losning: rx ? `Før var det ${x[2]} og ${x[3]}. Etterpå er det ${x[4]}. Kulene er satt sammen på nye måter, så det er en **kjemisk reaksjon**.` : `Det er ${x[2]} og ${x[3]} både før og etter. Partiklene har bare flyttet på seg, så det er **ingen** kjemisk reaksjon.`, hint: "Se på hvilke kuler som henger sammen. Er det likt før og etter?" };
};
/* Hvor fort går det? */
const fartQ = (r, n) => {
  const [hva, a, b, hvorfor] = r.av([["En hel brusetablett eller den samme tabletten knust til pulver", "Den knuste", "Den hele", "Vannet kommer til mye mer av pulveret på en gang."], ["En brusetablett i varmt vann eller i iskaldt vann", "Den i varmt vann", "Den i iskaldt vann", "Partiklene beveger seg fortere når det er varmt, og de treffer hverandre oftere."], ["En stor kubbe eller tynne fliser av den samme kubben", "De tynne flisene", "Den store kubben", "Oksygenet i lufta kommer til på alle kantene av flisene."], ["Ståltråd i saltvann eller ståltråd i tørr luft", "Den i saltvann", "Den i tørr luft", "Rust trenger vann og oksygen, og salt gjør at det går enda fortere."], ["Melk på kjøkkenbenken eller melk i kjøleskapet", "Den på benken", "Den i kjøleskapet", "Bakteriene som lager syre, jobber fortere når det er varmt."], ["En eplebåt med sitronsaft på eller en uten", "Den uten sitronsaft", "Den med sitronsaft", "Syren i sitronen bremser reaksjonen som lager den brune fargen."], ["Deig på et lunkent sted eller deig i kjøleskapet", "Deigen på det lunkne stedet", "Deigen i kjøleskapet", "Gjærcellene arbeider fortest når det er lunkent."]]);
  return { type: "valg", sp: `${hva}: Hvor går reaksjonen **fortest**?`, valg: r.bland([a, b]).concat("Det går like fort"), svar: a, losning: `${a}. ${hvorfor}`, hint: "Tenk på varme, og på hvor lett stoffene kommer til hverandre." };
};
Object.assign(FIG, {
  bobler: () => F.bilde("bakepulver", { navn: true }),
  rustror: () => F.bilde("rust", { navn: ["begge", "kokt", "tort"] }),
  trekant: () => F.bilde("branntrekant", { navn: true }),
  lys: () => F.bilde("forbrenning", { navn: ["oksygen", "co2", "vann"] }),
  brusetid: () => F.tabell([["Vann", "Tid til tabletten er borte"], ["10 °C", "95 s"], ["30 °C", "50 s"], ["50 °C", "25 s"]])
});
lag({
  id: "nf6-reaksjoner", kap: "Stoffer som forandrer seg", navn: "Kjemiske reaksjoner", ikon: "🧪", om: "Bobler, flammer og rust: slik blir nye stoffer til.",
  forklar: () => [
    { t: "Vaffelrøra er lys, bløt og smaker mest mel. Så havner den i vaffeljernet. Etter noen minutter er den brun og sprø og lukter himmelsk! Du kan ikke gjøre vaffelen om til røre igjen. Hva har egentlig skjedd?", f: emo("🧇") },
    { t: "Når isen smelter, blir den til vann. Men is **er** vann, så ingen nye stoffer er laget. Fryser du vannet, får du isen tilbake. Slikt kaller vi en **faseovergang**.\n\nI vaffeljernet blir stoffene til **nye stoffer**. Det kaller vi en **kjemisk reaksjon**.", f: F.tabell([["Samme stoff", "Nye stoffer"], ["is smelter", "ved brenner"], ["vann koker", "jern ruster"], ["papir klippes", "vafler stekes"]]) },
    { t: "Hell litt eddik på natron, og det bruser over! Trykk på tegningen og finn ut hva skummet er. Forsøket er trygt hjemme. Gjør det i vasken.", f: F.bilde("bakepulver", { utforsk: true }) },
    { t: "Hvordan ser du at det skjer en kjemisk reaksjon? Se etter **tegn**: bobler av gass, ny farge, ny lukt, varme eller lys, eller et nytt fast stoff. Ett tegn alene er ikke bevis. Vann som koker, bobler også, men det er bare vanndamp." },
    { t: "Hvorfor blir det nye stoffer? Alt er bygd av bittesmå **atomer**. I en kjemisk reaksjon slipper atomene hverandre og setter seg sammen på **nye måter**, som når du bygger om en lekebil til et romskip med de samme klossene.", f: rad([[F.partikkelboks({ C: 5, O2: 5 }), "karbon og oksygen"], [F.partikkelboks({ CO2: 5 }), "karbondioksid"]], 150) },
    { t: "Ingen atomer blir borte. Derfor veier alt **like mye** før og etter, hvis ingenting slipper ut. I flaska med tett lokk viser vekta det samme, selv om tabletten er borte og det er kommet gass i stedet.", f: F.bilde("massebevaring", { navn: ["for", "etter", "lokk"] }) },
    { t: "En brann er en kjemisk reaksjon. Den trenger tre ting samtidig: **varme**, **oksygen** og **noe som kan brenne**. Ta bort én av dem, så slokner det. Derfor virker et lokk over en gryte som brenner. Fyrstikker og lys bruker du bare sammen med en voksen.", f: FIG.trekant() },
    { t: "Noen reaksjoner er raske, som en flamme. Andre er sene, som rust. De går fortere når det er **varmt**, og når stoffene er delt i **små biter**.\n\n**Husk:** nye stoffer = kjemisk reaksjon. Atomene bygges om, men ingen forsvinner.", f: FIG.brusetid() }
  ],
  I: [{ b: "forbrenning", d: `1 # flamme # flammen # her skjer reaksjonen, og den gir lys og varme
1 # veke # veken # suger opp smeltet stearin
2 # oksygen # oksygenet # gassen fra lufta som flammen trenger
2 # co2 # karbondioksidet # en ny gass som inneholder karbonet fra stearinen
2 # vann # vanndampen # blir til av hydrogen i stearinen og oksygen fra lufta
3 # smelte # den smeltede stearinen # har bare byttet fase og er fortsatt det samme stoffet
3 # stearin # stearinen # selve brenselet, som det blir mindre av` }, { b: "bakepulver", n: [1, 3], d: `1 # eddik # eddiken # en sur væske
1 # natron # natronet # et hvitt pulver
1 # skum # skummet # stiger opp fordi det er fullt av bobler
2 # gass # karbondioksidet # gassen som blir laget i reaksjonen` }, { b: "branntrekant", n: [1, 4], sp: "Hva står spørsmålstegnet for?", d: `1 # varme # varmen # blir borte når vi kjøler ned med vann
1 # oksygen # oksygenet # blir stengt ute av et lokk eller et brannteppe
1 # brensel # det brennbare stoffet # for eksempel ved, papir eller stearin
1 # flamme # brannen # oppstår når de tre andre er til stede samtidig` }, { b: "rust", n: [2, 5], sp: "Hva er i røret eller laget med spørsmålstegnet?", d: `2 # begge # røret med både vann og luft # her har spikeren begynt å ruste
2 # kokt # røret med bare vann # her er lufta drevet ut av vannet, og spikeren er blank
2 # tort # røret med bare luft # her er lufta tørr, og spikeren er blank
4 # olje # oljelaget # hindrer oksygen i å komme ned i vannet
4 # torke # tørkemiddelet # suger til seg fuktighet` }],
  Q: `1 # Hva kjennetegner en **kjemisk reaksjon**? # Det blir laget nye stoffer # Noe blir flytende~Smelting gir ikke nye stoffer.|Noe blir delt i mindre biter|Noe blir borte for alltid~Atomene finnes fortsatt. # I en kjemisk reaksjon blir stoffene gjort om til andre stoffer. # Tenk på røre som blir til vafler.
1 # Hvilken gass lager eddik og natron sammen? # karbondioksid # oksygen|helium|hydrogen # Gassen CO₂ lager boblene i skummet. # Det er den samme gassen som i brus. # bobler
1 # Hva trenger jern for å ruste? # vann og oksygen # bare vann~Se på røret der bare vannet er med.|bare tørr luft|varme og lys # Spikeren ruster bare i røret der den får både vann og luft. # I hvilket rør er spikeren rusten? # rustror
1 # Hvilke tre ting trenger en brann? # varme|oksygen|brennbart stoff # vann|karbondioksid # Mangler én av dem, slokner flammen. # Tenk på et bål: Hva må du ha?
1 # Hvilket tegn viser at det kan være en kjemisk reaksjon? # Det blir laget en ny gass # Stoffet blir flyttet til en ny skål|Stoffet blir kaldere i kjøleskapet|Stoffet blir delt i to # Bobler av en ny gass, ny farge, ny lukt, lys og varme er typiske tegn. # Hva viser at det er kommet et nytt stoff?
1 # Hvorfor slokner et stearinlys når du setter et glass over det? # Det blir for lite oksygen # Glasset er kaldt|Lyset blir redd for glasset|Veken blir våt # Flammen bruker av oksygenet i glasset. Når det blir for lite, stopper reaksjonen. # Hva i lufta trenger flammen?
2 # Hvorfor er det **ikke** en kjemisk reaksjon når smør smelter? # Det er fortsatt smør # Smør er mat|Det blir ikke varmt nok til å koke|Smøret skifter farge # Smøret har bare gått fra fast til flytende. Setter du det i kjøleskapet, blir det fast igjen. # Hva har du i kjøleskapet dagen etter?
2 # Hvilke av disse er kjemiske reaksjoner? # et lys som brenner|jern som ruster|eddik og natron som bruser # vann som fryser|sukker som løses i vann # De tre lager nye stoffer. Vann og sukker er de samme stoffene hele tiden. # Får du et stoff som ikke var der før?
2 # Det brenner i en panne. Hva bør en voksen gjøre? # Legge på et lokk # Helle på vann~Vann i brennende olje kan gi en voldsom ildkule.|Vifte med et håndkle|Løpe ut med panna # Lokket stenger ute oksygenet. Vann på brennende fett er farlig. Ring 110 hvis det ikke slokner. # Hvilken del av branntrekanten kan du ta bort? # trekant
2 # Hva skjer med stoffene i veden når den brenner? # De blir til aske, vanndamp og karbondioksid # De forsvinner helt|De blir til is|De blir til røyk som er fri for stoffer # Det meste blir gasser som blander seg med lufta. Det er derfor det er så lite aske igjen. # Hvor blir det av alt som ikke er aske?
2 # Hvorfor maler vi bruer av stål? # Malingen hindrer at vann og oksygen når jernet # Malingen gjør brua lettere|Maling gjør om rust til jern|Brua blir varmere av maling # Uten vann og oksygen kan ikke jernet ruste. # Hva trenger jern for å ruste?
2 # Hvilken flamme-regel er viktigst når du er 11 år? # Bare tenne lys når en voksen er med # Tenne lys når ingen ser det|Slokke alltid med hånda|Ha papir i nærheten så det brenner godt # Flammer kan spre seg på sekunder. # Hva gjør det trygt?
3 # Hva skjer med **atomene** i en kjemisk reaksjon? # De blir satt sammen på nye måter # De forsvinner~Da ville alt ha veid mindre etterpå.|De blir til varme|De vokser seg større # Det er de samme atomene før og etter, men de henger sammen på en ny måte. # Tenk på byggeklosser.
3 # Vedkubben veide 2 kg, og asken veier 20 g. Hvor er resten? # Den er i gassene som gikk opp i lufta # Den er blitt til ingenting~Stoff kan ikke bli til ingenting.|Den er blitt til lys|Den ligger i ovnsdøra # Karbondioksid og vanndamp veier også noe. Vi ser dem bare ikke. # Hva kom ut gjennom pipa?
3 # Tabellen viser hvor lang tid en brusetablett bruker. Hva kan vi slutte? # Reaksjonen går fortere i varmere vann # Reaksjonen går saktere i varmere vann~Tiden blir kortere, og da går det fortere.|Temperaturen betyr ingenting|Kaldt vann gir ingen reaksjon # Tiden synker fra 95 til 25 sekunder når vannet blir varmere. # Hva betyr det at tiden blir kortere? # brusetid
3 # Vann bobler når det koker. Hvorfor er det likevel ikke en kjemisk reaksjon? # Boblene er vanndamp, som fortsatt er vann # Boblene er oksygen, som var i lufta|Vannet blir borte|Kjelen er laget av metall # Boblene er vann som gass. Når dampen treffer et kaldt lokk, blir den til dråper igjen. # Hva er inni boblene?
3 # Hvor kommer karbondioksidet fra når et lys brenner? # Fra karbon i stearinen og oksygen i lufta # Fra veken, som er full av gass|Fra lysestaken|Fra lufta, der det var ferdig laget # Karbonet i stearinen setter seg sammen med oksygen fra lufta. # Se på hva som går inn, og hva som kommer ut. # lys
3 # Elevene vil finne ut om jern ruster fortere i saltvann. Hva må de sammenligne med? # Den samme typen spiker i vann uten salt # En kobbermynt i saltvann|Tre spikre i saltvann|En spiker som er rusten fra før # Bare saltet skal være ulikt. Da ser de hva saltet gjør. # Hva skal være likt, og hva skal være ulikt?
4 # Hvorfor er rust et problem for en bil? # Rusten smuldrer, så det kommer til nytt jern som ruster # Rusten er magnetisk og trekker til seg andre biler|Rusten er hardere enn stål|Rusten gjør bilen vanntett # Rusten beskytter ikke jernet under. Derfor kan den spise seg helt gjennom. # Hva skjer med rust når du pirker på den?
4 # Hva er det i **bakepulveret** som får kaka til å heve? # Det lager karbondioksid når det blir vått og varmt # Det lager oksygen som brenner|Det er levende celler som spiser sukker~Det er gjær du tenker på.|Det trekker til seg luft fra ovnen # Bobler av CO₂ blir fanget i røra, og kaka blir luftig. # Hvilken gass lager natron og syre?
4 # Elevene setter en ballong på en flaske med natron og eddik. Ballongen blåses opp. Hva viser det? # Det er laget en gass som tar plass # Eddiken er blitt til gummi|Flaska har blitt varmere enn ballongen|Lufta i rommet presser ballongen opp # Karbondioksid trenger mer plass enn stoffene det ble laget av. # Hva fyller en ballong?
4 # Hvilke tegn passer på at et stoff **brenner**? # det gir lys og varme|det blir laget nye stoffer|det trenger oksygen # stoffet veier mer og mer|stoffet blir til jern # Forbrenning er en rask reaksjon med oksygen som gir lys og varme. # Tenk på et bål.
4 # Hvorfor går det fortere å tenne på fliser enn på en hel kubbe? # Oksygenet kommer til mer av treet # Fliser er laget av et annet stoff|Fliser er våtere|Kubben er for gammel # Mange små biter har til sammen en mye større overflate. # Hvor møtes veden og lufta?
4 # Hvordan kan du få saltet tilbake etter at det er løst i vann? # La vannet fordampe # Røre baklengs|Helle det gjennom et kaffefilter~Saltpartiklene er så små at de går gjennom filteret.|Bruke en magnet # Saltet blir igjen når vannet går over til gass. Derfor er løsing ingen kjemisk reaksjon i dette tilfellet. # Hva skjer på strender der sjøvann tørker?
5 # Når stoffer reagerer i en lukket flaske, veier alt sammen like mye etterpå. Hvorfor? # Det er de samme atomene, bare satt sammen på nytt # Nye stoffer veier alltid ingenting|Vekta måler bare flaska|Atomer veier ikke noe # Atomer blir verken laget eller ødelagt i kjemiske reaksjoner. Derfor er massen den samme. # Hva er alt bygd av?
5 # Et stykke stålull veier litt **mer** etter at det har rustet. Hvorfor? # Oksygen fra lufta er bundet til jernet # Jernet har vokst|Vekta blir påvirket av fargen|Rust er tettere fordi den er brun # Oksygenatomene er blitt en del av rusten, og de veier også noe. # Hvilke stoffer er rust laget av?
5 # Både lyset som brenner og cellene i kroppen bruker oksygen og lager karbondioksid og vann. Hva er forskjellen? # I cellene går det sakte og styrt, uten flamme # I cellene blir det ikke frigjort noe energi|I cellene lages det oksygen|Lyset brenner uten kjemisk reaksjon # Begge deler frigjør energi. I cellene skjer det i mange små trinn ved 37 °C. # Hvorfor er du varm uten å brenne?
5 # Hvorfor slokker karbondioksid en flamme? # Det fortrenger oksygenet rundt flammen # Det er et slags vann|Det brenner opp før flammen gjør det|Det gjør veden om til stein # CO₂ kan ikke brenne, og det er tyngre enn luft. Det legger seg som et lokk. # Hvilken side av branntrekanten blir borte?
5 # En elev sier: «Vannet i brusen ble til gass, for det boblet da jeg åpnet flaska.» Hva er riktigst? # Boblene er karbondioksid som var løst i drikken # Boblene er vanndamp, for brusen koker|Boblene er oksygen fra vannet|Boblene er luft som kommer inn # Under trykk er mye CO₂ løst i drikken. Når du åpner, blir trykket lavere, og gassen bobler ut. # Hva står det at det er i kullsyrevann?
5 # Hvilken plan viser best at det er **både** vann og oksygen som må til for at jern skal ruste? # Tre rør: ett med begge deler, ett uten oksygen og ett uten vann # Ett rør med begge deler i to uker|To rør med begge deler, ett varmt og ett kaldt|Tre rør med bare tørr luft # Når du tar bort én ting om gangen, ser du at begge er nødvendige. # Hva må du sammenligne med? # rustror`,
  P: `1 # Rust er et annet stoff enn jern # Rust er bare skittent jern
1 # Når is smelter, er det fortsatt vann # Når is smelter, blir den til et nytt stoff
2 # Et lys trenger oksygen for å brenne # Et lys brenner best uten luft
2 # Sukkeret er der fortsatt når det er løst i te # Sukkeret slutter å finnes når det løses i te
3 # Atomene bygges om til nye stoffer i en kjemisk reaksjon # Atomene forsvinner i en kjemisk reaksjon
3 # Gass veier også noe # Gass veier ingenting
4 # Bobler kan komme både av koking og av en kjemisk reaksjon # Bobler betyr alltid at det er en kjemisk reaksjon
4 # Smeltet stearin er fortsatt stearin # Smeltet stearin er blitt til vann
5 # Alt veier like mye før og etter i en tett beholder # Alt veier mindre etterpå, også i en tett beholder
5 # Tørris går rett fra fast stoff til gass # Tørris er frosset vann`,
  B: `1 # kjemisk reaksjon # en forandring der det blir laget nye stoffer
1 # faseovergang # når et stoff smelter, fryser, koker eller kondenserer
1 # rust # nytt stoff av jern, oksygen og vann
2 # forbrenning # en rask reaksjon med oksygen som gir lys og varme
2 # oksygen # gassen i lufta som flammer og dyr trenger
2 # karbondioksid # gassen i brus, og den vi puster ut
3 # atom # en bitte liten byggekloss som alle stoffer er laget av
4 # branntrekant # figur med det en brann trenger: varme, oksygen og brennbart stoff
4 # masse # hvor mye stoff det er i noe, målt i gram eller kilogram`,
  K: `1 # Slik gjør du forsøket med natron og eddik. # Sett et glass i vasken|Ha en skje natron i glasset|Hell på litt eddik|Se og hør på boblene|Skyll glasset med vann
2 # Hva skjer når du tenner et stearinlys? # Fyrstikken gir varme|Stearinen ved veken smelter|Veken suger opp den flytende stearinen|Stearinen blir til gass|Gassen reagerer med oksygen og brenner
3 # Slik ruster en sykkel som står ute. # Regn og luft kommer til en ripe i lakken|Jernet reagerer med vann og oksygen|Det blir et brunt belegg av rust|Rusten smuldrer opp|Nytt jern kommer fram og begynner å ruste
4 # Undersøk sammen med læreren om gass har masse. # Vei en lukket plastflaske med vann og en tablett som henger over|Rist så tabletten faller i vannet|Vent til boblingen er over|Vei den lukkede flaska igjen|Skru av lokket og vei en siste gang
5 # Sorter fra den **tregeste** til den **raskeste** reaksjonen. # Et kobbertak blir grønt|En spiker ruster i saltvann|En brusetablett bobler i vann|En fyrstikk flammer opp`,
  Y: `1 # Når ved brenner, blir det laget [nye stoffer|mer ved|is]. Det er en [kjemisk reaksjon|faseovergang|måling].
2 # Jern ruster når det får både [vann|sand|lys] og [oksygen|sukker|varme].
3 # I en kjemisk reaksjon blir atomene [satt sammen på nye måter|borte|større].
4 # En flamme slokner når du tar bort varmen, det brennbare stoffet eller [oksygenet|karbondioksidet|vannet].
5 # I en tett flaske er massen [den samme|mindre|større] etter reaksjonen, fordi ingen [atomer|farger|bobler] kan komme ut.`,
  X: [[3.5, 1, 5, hendQ], [2, 3, 5, masseQ], [2, 2, 5, boksQ], [1.3, 2, 5, fartQ]],
  rask: (r, n) => { const kj = ["ved brenner", "jern ruster", "deig hever", "melk surner", "lys brenner", "kaka stekes"], fa = ["is smelter", "vann koker", "papir rives", "glass knuses", "sukker løses", "smør smelter", "klær tørker", "vann fryser"]; if (r.sjanse(.6)) return r.sjanse(.6) ? { q: "Nye stoffer lages når", svar: r.av(kj), feil: r.trekk(fa, 3) } : { q: "Samme stoff når", svar: r.av(fa), feil: r.trekk(kj, 3) }; const y = r.av([["Eddik + natron gir gassen", "CO₂", "O₂|He|H₂"], ["Rust trenger vann og", "oksygen", "sand|lys|salt"], ["Lokk stenger ute", "oksygen", "varme|vann|lys"], ["Alt er bygd av", "atomer", "bobler|celler|støv"], ["Is som smelter blir", "vann", "luft|rust|salt"]]); return { q: y[0], svar: y[1], feil: y[2].split("|") }; }
});

/* ============================== STOFFER I HVERDAGEN ============================== */
/* Stoffer: grad # navn # 0 grunnstoff, 1 kjemisk forbindelse, 2 blanding # hvorfor */
const STOFF = R(`1 # gull # 0 # Gull består bare av gullatomer.
1 # jern # 0 # Rent jern består bare av jernatomer.
1 # vann # 1 # Hvert vannmolekyl er satt sammen av hydrogen og oksygen.
1 # luft # 2 # Luft er mest nitrogen og oksygen, og litt av mange andre gasser.
1 # saft # 2 # Saft er vann, sukker og stoffer fra bær, blandet sammen.
1 # sjøvann # 2 # Sjøvann er vann med salt og andre stoffer løst i seg.
2 # oksygen # 0 # Oksygengass består bare av oksygenatomer, to og to sammen.
2 # kobber # 0 # Ledninger av kobber består bare av kobberatomer.
2 # karbondioksid # 1 # Molekylet har ett karbonatom og to oksygenatomer.
2 # bordsalt # 1 # Salt er satt sammen av natrium og klor.
2 # melk # 2 # Melk er vann, fett, proteiner, melkesukker og mineraler.
2 # grus # 2 # Grus er mange slags steiner om hverandre.
3 # helium # 0 # Gassen i ballonger som stiger, består bare av heliumatomer.
3 # aluminium # 0 # Folien på kjøkkenet består nesten bare av aluminiumatomer.
3 # sukker # 1 # Sukker er satt sammen av karbon, hydrogen og oksygen.
3 # natron # 1 # Natron er satt sammen av natrium, hydrogen, karbon og oksygen.
3 # tannkrem # 2 # Tannkrem er slipemiddel, vann, fluorid, smak og mer.
3 # brus # 2 # Brus er vann, sukker, smak og karbondioksid.
4 # sølv # 0 # Rent sølv består bare av sølvatomer.
4 # diamant # 0 # Diamant består bare av karbonatomer.
4 # rust # 1 # Rust er satt sammen av jern og oksygen, med vann bundet til seg.
4 # bronse # 2 # Bronse er kobber og tinn som er smeltet sammen.
4 # stål # 2 # Stål er mest jern, med litt karbon.
5 # svovel # 0 # Det gule stoffet består bare av svovelatomer.
5 # nitrogen # 0 # Nitrogengass består bare av nitrogenatomer, to og to.
5 # metan # 1 # Metan er satt sammen av karbon og hydrogen.
5 # kalk # 1 # Kalk er satt sammen av kalsium, karbon og oksygen.
5 # blod # 2 # Blod er blodceller i en væske med mange stoffer.`).map(([n, t, k, h]) => ({ n: +n, t, k: +k, h }));
const SLAGNAVN = ["et grunnstoff", "en kjemisk forbindelse", "en blanding"];
const stoffQ = (r, n) => {
  const l = STOFF.filter(x => x.n <= n && x.n >= n - 2);
  if (r.sjanse(.5)) { const x = r.av(l); return { type: "valg", sp: `Hva slags stoff er **${x.t}**?`, valg: SLAGNAVN, svar: SLAGNAVN[x.k], losning: `${x.h} Derfor er ${x.t} **${SLAGNAVN[x.k]}**.`, hint: "Bare én slags atomer? Atomer som henger sammen? Eller flere stoffer om hverandre?" }; }
  const t = [0, 1, 2].flatMap(k => r.trekk(l.filter(x => x.k === k), 2)); return { type: "sorter", sp: "Hva slags stoff er det?", kurver: ["Grunnstoff", "Forbindelse", "Blanding"], ting: r.bland(t.map(x => [x.t, x.k])), losning: t.filter((_, i) => i % 2 === 0).map(x => x.h).join("\n"), hint: "En blanding kan du ofte skille igjen, for eksempel ved å filtrere eller la vannet fordampe." };
};
/* Formler: hvor mange atomer? */
const FORMLER = [[1, "O₂", "oksygengass", { oksygen: 2 }], [1, "H₂O", "vann", { hydrogen: 2, oksygen: 1 }], [1, "CO₂", "karbondioksid", { karbon: 1, oksygen: 2 }], [1, "N₂", "nitrogengass", { nitrogen: 2 }], [2, "O₃", "ozon", { oksygen: 3 }], [2, "CH₄", "metan", { karbon: 1, hydrogen: 4 }], [2, "NH₃", "ammoniakk", { nitrogen: 1, hydrogen: 3 }], [3, "H₂O₂", "hydrogenperoksid", { hydrogen: 2, oksygen: 2 }], [3, "CO", "karbonmonoksid", { karbon: 1, oksygen: 1 }], [4, "C₃H₈", "propan", { karbon: 3, hydrogen: 8 }], [4, "CaCO₃", "kalk", { kalsium: 1, karbon: 1, oksygen: 3 }], [4, "C₂H₆O", "alkohol", { karbon: 2, hydrogen: 6, oksygen: 1 }], [5, "C₆H₁₂O₆", "druesukker", { karbon: 6, hydrogen: 12, oksygen: 6 }], [5, "NaHCO₃", "natron", { natrium: 1, hydrogen: 1, karbon: 1, oksygen: 3 }], [5, "C₂H₄O₂", "syren i eddik", { karbon: 2, hydrogen: 4, oksygen: 2 }]];
const TEGNET = { oksygen: "O", hydrogen: "H", karbon: "C", nitrogen: "N", kalsium: "Ca", natrium: "Na" };
const formelQ = (r, n) => {
  const [, f, navn, a] = r.av(FORMLER.filter(x => x[0] <= n && x[0] >= n - 2)), st = Object.keys(a), sum = st.reduce((s, k) => s + a[k], 0), alt = st.map(k => `${a[k]} ${k}`).join(", "), regel = "Det lille tallet hører til bokstaven foran. Står det ikke noe tall, er det ett atom.";
  if (n > 1 && r.sjanse(.4)) return { type: "tall", sp: `**${f}** er formelen for ${navn}. Hvor mange atomer er det **til sammen** i ett molekyl?`.replace("ett molekyl", /Ca|Na/.test(f) ? "formelen" : "ett molekyl"), svar: sum, enhet: "atomer", losning: `${f}: ${alt}. $${st.map(k => a[k]).join("+")}=${sum}$ atomer. ${regel}`.replace(/\$\d+=(\d+)\$/, "Det er **$1**"), hint: regel };
  const k = r.av(st); return { type: "tall", sp: `**${f}** er formelen for ${navn}. Hvor mange ${k}atomer (${TEGNET[k]}) er det i formelen?`, svar: a[k], enhet: "", losning: `${f}: ${alt}. ${regel}`, hint: regel };
};
/* pH */
const PH = [["magesaft", 1], ["sitronsaft", 2], ["cola", 3], ["eddik", 3], ["tomat", 4], ["svart kaffe", 5], ["rent vann", 7], ["sjøvann", 8], ["natron i vann", 8], ["såpevann", 10], ["avløpsåpner", 14]];
const rodkal = (p, b = 80) => F.utstyr("erlenmeyerkolbe", { fyll: .65, farge: F.indikator("rodkal", p), b, alt: "Kolbe med rødkålsaft i en løsning" });
const phQ = (r, n) => {
  const slag = p => p < 7 ? "surt" : p > 7 ? "basisk" : "nøytralt", v = r.hel(1, 3);
  if (v === 1) { const x = r.av(PH); return { type: "valg", sp: `**${stor1(x[0])}** har pH omtrent ${x[1]}. Er det surt, nøytralt eller basisk?`, valg: ["surt", "nøytralt", "basisk"], svar: slag(x[1]), losning: `pH under 7 er surt, 7 er nøytralt, og over 7 er basisk. ${stor1(x[0])} har pH ${x[1]}, altså **${slag(x[1])}**.`, hint: "Hvor ligger tallet sammenlignet med 7?" }; }
  if (v === 2) { let l; do l = r.trekk(PH, n < 3 ? 3 : 4); while (new Set(l.map(x => x[1])).size < l.length); const s = [...l].sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: `Legg i rekkefølge fra det **sureste** til det **mest basiske**.\n\n${l.map(x => `${x[0]}: pH ${x[1]}`).join(" · ")}`, svar: s.map(x => stor1(x[0])), losning: `Jo lavere pH, jo surere: ${s.map(x => `${x[0]} (${x[1]})`).join(", ")}.`, hint: "Lavest pH er surest." }; }
  const p = r.av([1, 2, 3, 6, 7, 8, 10, 11, 12, 13]), svar = p < 6 ? "Det er surt" : p > 8 ? "Det er basisk" : "Det er omtrent nøytralt"; return { type: "valg", sp: "Elevene drypper rødkålsaft i et ukjent stoff. Sammenlign med de tre kolbene nederst. Hva slags stoff er det?", fig: `<div style="width:100%">${rad([[rodkal(p, 110), "prøven"]], 120)}${rad([[rodkal(2), "surt"], [rodkal(7), "nøytralt"], [rodkal(12), "basisk"]], 90)}</div>`, valg: ["Det er surt", "Det er omtrent nøytralt", "Det er basisk"], svar, losning: `Rødkål blir rød eller rosa i sure stoffer, lilla eller blålilla rundt nøytralt og grønn eller gul i basiske. Her er **pH ${p}**, altså ${svar.slice(7)}.`, hint: "Hvilken av de tre kolbene nederst ligner mest på prøven?" };
};
Object.assign(FIG, {
  tretyper: () => F.bilde("rentstoff", { navn: true }),
  skala: () => F.bilde("phskala", {}),
  oksygenboks: () => F.partikkelboks({ O2: 7 }),
  vannboks: () => F.partikkelboks({ H2O: 7 }),
  luftboks: () => F.partikkelboks({ N2: 6, O2: 2 })
});
lag({
  id: "nf6-kjemi", kap: "Stoffer som forandrer seg", navn: "Stoffer i hverdagen", ikon: "🧂", om: "Hva er egentlig vann, salt og såpe laget av?",
  forklar: () => [
    { t: "Se deg rundt på kjøkkenet: salt, sukker, vann, såpe, folie og gryter. Alt sammen er **stoffer**, og alle stoffer er bygd av atomer. Det finnes litt over hundre slags atomer. Hvordan kan det da finnes millioner av ulike stoffer?", f: emo("🧂", "🧼", "🍋") },
    { t: "Svaret ligner på bokstaver. Med 29 bokstaver kan du skrive alle ord. Med litt over hundre **grunnstoffer** kan naturen bygge alt som finnes. Et grunnstoff har bare én slags atomer, som gull, jern og oksygen.", f: F.tabell([["Grunnstoff", "Tegn"], ["hydrogen", "H"], ["oksygen", "O"], ["karbon", "C"], ["jern", "Fe"]]) },
    { t: "Når ulike atomer henger fast i hverandre, blir det en **kjemisk forbindelse**. Vann er hydrogen og oksygen. En **blanding** er flere stoffer om hverandre som ikke henger sammen, som luft og saft. Trykk på boksene og se forskjellen.", f: F.bilde("rentstoff", { utforsk: true }) },
    { t: "En blanding kan skilles igjen. Et **filter** stopper sand, men slipper vannet gjennom. En **magnet** trekker ut jern. Lar du vannet i saltvann **fordampe**, blir saltet liggende igjen. Lufta er også en blanding. Den er mest **nitrogen** (blå på bildet), og omtrent en femdel er **oksygen** (rød).", f: FIG.luftboks() },
    { t: "Kjemikere skriver oppskriften på et stoff som en **formel**. I H₂O står det et lite totall etter H. Det betyr to hydrogenatomer. Etter O står det ingenting, og da er det ett oksygenatom.", f: rad([[F.partikkelboks({ H2O: 1 }, { r: 46, merk: true }), "H₂O"], [F.partikkelboks({ CO2: 1 }, { r: 40, merk: true }), "CO₂"]], 130) },
    { t: "Sitron er **surt**. Såpe er **basisk**. Rent vann er midt imellom, altså **nøytralt**. Vi måler det med **pH**. Under 7 er surt, over 7 er basisk. De som er lengst ute på hver side, kan etse hud og øyne.", f: F.bilde("phskala", { utforsk: true }) },
    { t: "Saft fra kokt rødkål skifter farge etter pH. Dra i skyveren og se! Rød betyr surt, lilla er nær nøytralt, og grønn er basisk. Et stoff som viser pH med farge, heter en **indikator**.", f: F.sim("indikator", { ph: 7, ind: "rodkal" }, { vis: ["ph"] }) },
    { t: "Stoffer kan være nyttige og farlige på samme tid. Avløpsåpner løser opp hår i røret, men også hud. Bland **aldri** rengjøringsmidler, for da kan det bli giftig gass. Smak aldri på ukjente stoffer. Er noen blitt forgiftet, ring **Giftinformasjonen 22 59 13 00**, eller 113 hvis det haster.\n\n**Husk:** grunnstoff = én slags atomer, forbindelse = atomer som henger sammen, blanding = flere stoffer om hverandre." }
  ],
  I: [{ b: "rentstoff", sp: "Hva viser delen med spørsmålstegnet?", d: `1 # grunnstoff # grunnstoffet # alle atomene er av samme slag
1 # forbindelse # den kjemiske forbindelsen # ulike atomer henger fast i hverandre, og alle molekylene er like
1 # blanding # blandingen # flere stoffer ligger om hverandre uten å henge sammen` }],
  Q: `1 # Hva er et **grunnstoff**? # Et stoff med bare én slags atomer # Et stoff som ligger på bakken|En blanding av mange stoffer|Alt som er flytende # Gull, jern og oksygen er grunnstoffer. # Tenk på gull: Hvilke atomer er det i det?
1 # Hva viser boksen? # Et grunnstoff, for alle atomene er like # En forbindelse, for kulene henger sammen~De henger sammen to og to, men alle er av samme slag.|En blanding, for det er mange kuler|En væske, for kulene er røde # Alle kulene har samme farge, så det er bare én slags atomer. Dette er oksygen. # Hvor mange farger ser du? # oksygenboks
1 # Hvilken av disse er en blanding? # sjøvann # gull|oksygen|jern # Sjøvann er vann med salt og andre stoffer løst i seg. # Hva blir igjen på huden når du har badet i sjøen?
1 # Hva smaker sure stoffer som sitron og eddik? # surt # salt|søtt|bittert # Syrer smaker surt. Vi smaker bare på mat, aldri på ukjente stoffer. # Tenk på å bite i en sitron.
1 # Hva er **H₂O**? # vann # luft|salt|sukker # Vann er satt sammen av hydrogen (H) og oksygen (O). # Du drikker det hver dag.
1 # Hva må du **aldri** gjøre med rengjøringsmidler? # Blande dem med hverandre # Lese på flaska~Det skal du alltid gjøre.|Sette dem høyt oppe|Bruke hansker # Noen av dem reagerer og lager giftig gass. # Hva kan skje når stoffer møtes?
2 # Hva viser boksen? # En kjemisk forbindelse, for hvert molekyl har to slags atomer # Et grunnstoff, for alle molekylene er like~Alle er like, men hvert av dem har to slags atomer.|En blanding, for det er to farger|Tomt rom # Alle molekylene er like, og i hvert av dem henger hydrogen og oksygen sammen. Det er vann. # Henger de to fargene sammen? # vannboks
2 # Hva viser boksen? # En blanding av to gasser # Én kjemisk forbindelse|Bare ett grunnstoff|Et fast stoff # Det er to slags molekyler som ikke henger sammen: nitrogen og oksygen. Det ligner på luft. # Er alle molekylene like? # luftboks
2 # pH i rent vann er 7. Hva kaller vi det? # nøytralt # surt|basisk|giftig # Under 7 er surt, over 7 er basisk, og 7 er nøytralt. # Det ligger midt på skalaen.
2 # Hvordan skiller du sand fra vann? # Hell det gjennom et filter # Bruk en sterk magnet|Tilsett litt mer salt|Frys alt sammen til is # Sandkornene er for store til å gå gjennom filteret. # Hva er forskjellig: størrelse, farge eller lukt?
2 # Hvilken gass er det mest av i lufta? # nitrogen # oksygen~Oksygen er det omtrent 21 % av.|karbondioksid|helium # Omtrent 78 % av tørr luft er nitrogen, og omtrent 21 % er oksygen. # Det er ikke den vi trenger for å puste.
2 # Hva er en **indikator**? # Et stoff som skifter farge etter pH # Et stoff som gjør alt surt|Et apparat som veier stoffer|En annen måte å skrive pH på # Rødkålsaft er en indikator du kan lage selv. # Den indikerer, altså viser, noe.
3 # Hva betyr det lille totallet i **CO₂**? # Det er to oksygenatomer # Det er to karbonatomer~Tallet hører til bokstaven foran.|Stoffet er dobbelt så tungt|Det er to molekyler # Tallet hører til O, som står foran det. Karbon har ikke noe tall, så der er det ett atom. # Hvilken bokstav står rett foran tallet?
3 # Oksygen i lufta og oksygen i vann: Hva er forskjellen? # I lufta er oksygenatomene bundet til hverandre, i vannet til hydrogen # Oksygenet i lufta er en gass, og i vannet er det blitt til små steiner|I lufta er det to slags oksygenatomer, i vannet er det bare ett slag # O₂ er et grunnstoff. H₂O er en forbindelse med helt andre egenskaper. # Hvem henger oksygenatomene sammen med?
3 # Hvorfor er saltvann en blanding og ikke en forbindelse? # Du kan skille dem ved å la vannet fordampe # Fordi salt og vann ikke har noen atomer|Fordi saltvann bare finnes ute i havet|Fordi vannet blir til salt når det blir kaldt # Saltet og vannet er ikke bundet sammen til ett nytt stoff. Mengden salt kan også variere. # Hva blir igjen når vannet er borte?
3 # Du har en blanding av jernspon og sand. Hva er den lureste måten å skille dem på? # Bruke en magnet # Koke blandingen|Helle den gjennom et filter~Både jern og sand blir liggende i filteret.|Riste hardt # Jern er magnetisk, og det er ikke sand. # Hvilken egenskap har jern som sand ikke har?
3 # Rødkålsaften blir **rød** i en væske. Hva kan det være? # eddik # såpevann|vann|natron i vann # Rød farge viser at væska er sur. Eddik har pH rundt 3. # Hvilken av disse smaker surt?
3 # Natron og sitronsyre er trygge i små mengder. Avløpsåpner er farlig. Hvorfor? # Avløpsåpner er så basisk at den etser # Alle basiske stoffer er farlige~Natron er også basisk.|Avløpsåpner er for sur|Avløpsåpner er flytende # Svært sterke baser og syrer kan ødelegge hud og øyne. pH 14 er lengst ute på skalaen. # Se hvor langt ute på pH-skalaen de er.
4 # Natrium er et metall som reagerer voldsomt med vann. Klor er en giftig gass. Sammen blir de bordsalt. Hva viser det? # Nye forbindelser får helt nye egenskaper # Salt er giftig og eksploderer|Natrium og klor er blandet i saltet|Grunnstoffer er alltid ufarlige # Når atomene bindes sammen, blir det et nytt stoff med andre egenskaper enn stoffene det er laget av. # Eter du metall og gass på potetene?
4 # Både blyant (grafitt) og diamant består bare av karbonatomer. Hvorfor er de så ulike? # Atomene er satt sammen på ulike måter # Diamant har større atomer|Grafitt er en blanding|Diamant er kaldere # I grafitt ligger atomene i lag som glir av når du skriver. I diamant henger de fast i hverandre i alle retninger. # Hva kan være forskjellig når atomene er like?
4 # Hva er minst surt av disse? # svart kaffe, pH 5 # cola, pH 3|sitronsaft, pH 2|magesaft, pH 1 # Jo nærmere 7, jo mindre surt. # Hvilket tall er nærmest 7?
4 # Magen din har syre med pH rundt 1 til 2. Hva er den bra for? # Å bryte ned mat og drepe bakterier # Å gjøre maten søt|Å kjøle ned maten|Å lage blod # Slimhinnen i magesekken beskytter deg mot din egen syre. # Hva kan skumle bakterier i maten gjøre?
4 # Hvordan får du rent salt av en blanding av salt og sand? # Røre i vann, filtrere, og la vannet fordampe # Bruke en magnet til å trekke ut saltet|Fryse blandingen til is og dele den i to|Røre i vann og drikke opp det som flyter # Saltet løses i vannet og går gjennom filteret, mens sanden blir igjen. Så fordamper vannet. # Hvilket av stoffene løser seg i vann?
4 # På en flaske står det: «Må ikke blandes med andre rengjøringsmidler.» Hvorfor står det der? # Stoffene kan reagere og lage giftig gass # Blandingen blir dobbelt så ren|Da blir flaska for tung å bære|Butikken vil selge flere flasker # Lukter det stikkende av et vaskemiddel: gå ut i frisk luft, og si fra til en voksen. # Hva kan skje når to stoffer møtes?
5 # Et stoff smelter ved nøyaktig samme temperatur hver gang. Et annet smelter litt etter litt over mange grader. Hva kan det bety? # Det første er trolig et rent stoff, det andre en blanding # Det første er et metall, det andre et ikke-metall|Det første er varmere enn det andre|Termometeret er ødelagt # Rene stoffer har bestemte smelte- og kokepunkter. Blandinger, som smør, smelter gradvis. # Tenk på is og på smør.
5 # pH går fra 7 til 6 i en innsjø. Hvor mye surere er vannet blitt? # ti ganger så surt # litt under halvparten så surt|to ganger så surt|like surt # Hvert trinn på pH-skalaen betyr ti ganger så surt. Derfor kan små endringer skade fisken. # pH-skalaen er ikke som en linjal. Hvert steg er stort.
5 # Et gullsmykke er merket 585. Det betyr 585 gram gull i hvert kilo. Hva er smykket? # En blanding av metaller # Et grunnstoff|En kjemisk forbindelse|Rent gull # Resten er sølv, kobber og andre metaller som gjør smykket hardere. # Hva er de siste 415 grammene?
5 # Et molekyl har formelen C₆H₁₂O₆. Hva vet du da? # Det er bygd av tre slags atomer, og det er 24 av dem # Det er en blanding av 24 stoffer|Det er bygd av 24 grunnstoffer|Det veier 24 gram # Seks karbon, tolv hydrogen og seks oksygen er 24 atomer. Stoffet er druesukker. # Tell bokstavene først, og så tallene.
5 # Elevene tester tre hvite pulver med vann og rødkål. A blir grønnblå, B blir rød, og C endrer seg ikke. Hva kan de være? # A natron, B sitronsyre, C sukker # A sitronsyre, B natron, C sukker|A sukker, B sitronsyre, C natron|Alle er sukker # Natron er svakt basisk, sitronsyre er surt, og sukker er nøytralt. Slik kan vi skille stoffer uten å smake. # Hvilket av pulverne er surt?
5 # Hvorfor smaker vi aldri på ukjente stoffer på skolen, selv om de ser ut som sukker? # Mange giftige stoffer ser akkurat like ut # Sukker er giftig i klasserom|Vi har ikke lov til å bruke sansene|Det ødelegger resultatet på vekta # Utseendet sier lite om hva et stoff er. Vi bruker trygge tester i stedet, som indikator. # Kan du se på et hvitt pulver hva det er?`,
  P: `1 # Alle stoffer er bygd av atomer # Bare farlige stoffer er bygd av atomer
1 # Luft er en blanding av gasser # Luft er ingenting
2 # Sure stoffer har pH under 7 # Sure stoffer har pH over 7
2 # Vann er en kjemisk forbindelse # Vann er et grunnstoff
3 # Naturlige stoffer kan også være giftige # Naturlige stoffer er alltid ufarlige
3 # En forbindelse har andre egenskaper enn grunnstoffene i den # En forbindelse har alltid samme egenskaper som grunnstoffene i den
4 # Det finnes litt over hundre grunnstoffer # Det finnes et eget grunnstoff for hver ting
4 # Både svært sure og svært basiske stoffer kan etse # Bare sure stoffer kan etse
5 # Et rent stoff har et bestemt smeltepunkt # Alle stoffer smelter ved null grader
5 # Magesaften er surere enn sitronsaft # Kroppen din inneholder ingen syrer`,
  B: `1 # grunnstoff # et stoff med bare én slags atomer
1 # blanding # flere stoffer om hverandre som kan skilles igjen
1 # molekyl # to eller flere atomer som henger sammen
2 # kjemisk forbindelse # et stoff der ulike atomer er bundet til hverandre
2 # pH # et tall som viser hvor surt eller basisk noe er
2 # syre # et stoff med pH under 7 når det er løst i vann
3 # base # et stoff med pH over 7 når det er løst i vann
3 # indikator # et stoff som viser pH ved å skifte farge
4 # formel # bokstaver og tall som viser hvilke atomer et stoff er bygd av
4 # legering # metaller som er smeltet sammen, som bronse og messing
5 # nøytral # verken sur eller basisk, med pH 7`,
  K: `1 # Lag din egen indikator av rødkål. En voksen hjelper med koking. # Kutt rødkålen i strimler|Kok strimlene i vann|Sil fra kålen så du har saften|La saften bli kald|Drypp saften i det du vil teste
2 # Slik får du salt ut av saltvann. # Hell saltvannet i en vid skål|Sett skåla på et varmt og luftig sted|Vent til vannet har fordampet|Skrap sammen saltet i bunnen
3 # Skill en blanding av jernspon, salt og sand. # Trekk ut jernsponet med en magnet|Rør resten ut i varmt vann så saltet løses|Hell gjennom et filter som stopper sanden|La vannet fordampe så saltet blir igjen
4 # Fra minst til størst. # et atom|et vannmolekyl|en vanndråpe|et glass vann
5 # Du finner en flaske uten merkelapp i boden. Hva er en trygg rekkefølge? # Ikke åpne, lukte eller smake|Si fra til en voksen|La den voksne pakke flaska godt inn, stående|Levere den som farlig avfall`,
  Y: `1 # Gull har bare én slags atomer og er et [grunnstoff|molekyl|metallvann]. Saft er en [blanding|syre|formel].
2 # En løsning med pH 3 er [sur|basisk|nøytral]. En med pH 10 er [basisk|sur|nøytral].
3 # I H₂O er det [to|ett|tre] hydrogenatomer og [ett|to|tre] oksygenatom.
4 # Salt er en kjemisk [forbindelse|blanding|indikator], mens saltvann er en [blanding|forbindelse|formel].
5 # Går pH ned med ett trinn, blir det [ti|to|fem] ganger så surt.`,
  S: [{ n: [1, 5], sp: "Hvordan kan du skille blandingen?", k: ["Filter", "Magnet", "La vannet fordampe"], t: `0 # sand og vann # Sandkornene er for store for filteret.
0 # kaffegrut og kaffe
0 # leire og vann
0 # teblader og te
1 # binders og sukker # Binders er av stål, som er magnetisk.
1 # jernspon og sand
1 # spiker og sagflis
2 # salt og vann # Saltet er løst og går gjennom et filter.
2 # sukker og vann
2 # vann og løst natron` }],
  X: [[3, 1, 5, stoffQ], [2.5, 1, 5, formelQ], [2.5, 1, 5, phQ]],
  rask: (r, n) => { const v = r.hel(1, 3); if (v === 1) { const x = r.av(PH); const s = x[1] < 7 ? "surt" : x[1] > 7 ? "basisk" : "nøytralt"; return { q: `${stor1(x[0])}, pH ${x[1]}`, svar: s, feil: ["surt", "basisk", "nøytralt"].filter(y => y !== s) }; } if (v === 2) { const x = r.av(STOFF.filter(y => y.n <= 3)), K = ["grunnstoff", "forbindelse", "blanding"]; return { q: stor1(x.t), svar: K[x.k], feil: K.filter((_, i) => i !== x.k) }; } const [, f, navn] = r.av(FORMLER.filter(x => x[0] < 3)); return { q: `${f} er`, svar: navn, feil: r.trekk(FORMLER.filter(x => x[0] < 3 && x[2] !== navn).map(x => x[2]), 3) }; }
});

/* ============================== SYSTEMATIKK ============================== */
const GRUPPE = { pattedyr: ["pattedyr", "har pels eller hår, og ungene drikker melk"], fugl: ["fugler", "har fjær, nebb og vinger, og legger egg med hardt skall"], fisk: ["fisker", "har finner og skjell og puster med gjeller"], krypdyr: ["krypdyr", "har tørr hud med skjell"], amfibium: ["amfibier", "har tynn, fuktig hud, og ungene lever i vann"], insekt: ["insekter", "har seks bein og en kropp i tre deler"], edderkoppdyr: ["edderkoppdyr", "har åtte bein og ingen antenner"], krepsdyr: ["krepsdyr", "har to par antenner, og mange har ti bein"], "bløtdyr": ["bløtdyr", "har en myk kropp, ofte med skall"], pigghud: ["pigghuder", "lever i havet og har ofte fem like deler"], nesledyr: ["nesledyr", "har brenntråder med nesleceller"] };
const LURE = { flaggermus: "Den flyr, men den har pels, og ungene drikker melk.", nise: "Den lever i vann, men den puster med lunger, og ungene drikker melk.", spekkhogger: "Den lever i vann, men den puster med lunger, og ungene drikker melk.", hvalross: "Den svømmer godt, men den puster med lunger, og ungene drikker melk.", sel: "Den svømmer godt, men den puster med lunger, og ungene drikker melk.", pingvin: "Den kan ikke fly, men den har fjær og nebb og legger egg.", staalorm: "Den ser ut som en orm, men den er en øgle uten bein, og huden er tørr med skjell.", skilpadde: "Skallet er en del av skjelettet. Den har tørr hud med skjell.", salamander: "Den ligner en firfisle, men huden er tynn og fuktig, og ungene lever i vann.", blekksprut: "Den er i slekt med snegler og skjell, og kroppen er myk uten bein.", flaatt: "Den har åtte bein som voksen, slik edderkopper har.", hai: "Den puster med gjeller, og den har skjelett av brusk." };
const DYRN = [null, ["rev", "elg", "ekorn", "kjottmeis", "havorn", "svane", "laks", "torsk", "gjedde", "frosk", "padde", "hoggorm", "firfisle", "krokodille"], ["ulv", "pinnsvin", "lunde", "hubro", "rype", "makrell", "abbor", "sild", "frosk", "salamander", "hoggorm", "skilpadde", "bie", "maur", "marihone", "sommerfugl", "edderkopp"], ["flaggermus", "nise", "sel", "pingvin", "staalorm", "salamander", "skilpadde", "hai", "krabbe", "reke", "flue", "oyenstikker", "edderkopp", "flaatt", "snegle", "orret"], ["spekkhogger", "hvalross", "flaggermus", "staalorm", "pingvin", "blekksprut", "blaaskjell", "flaatt", "hummer", "sjostjerne", "kraakebolle", "manet", "gresshoppe", "mygg", "hai"], ["nise", "staalorm", "blekksprut", "sjostjerne", "brennmanet", "kraakebolle", "flaatt", "snegle", "reke", "oter", "bever", "veps", "salamander", "pingvin"]];
const di = k => F.dyrinfo[k], gnavn = k => GRUPPE[di(k).gruppe][0], dyrlos = k => `${stor1(di(k).navn)} hører til **${gnavn(k)}**. ${LURE[k] || `Gruppa ${GRUPPE[di(k).gruppe][1]}.`}`;
const dyrgruppeQ = (r, n) => {
  const k = r.av(DYRN[n]), g = di(k).gruppe, vd = ["pattedyr", "fugl", "fisk", "krypdyr", "amfibium"], ld = Object.keys(GRUPPE).filter(x => !vd.includes(x)), lure = { flaggermus: "fugl", nise: "fisk", spekkhogger: "fisk", staalorm: "amfibium", salamander: "krypdyr", flaatt: "insekt", edderkopp: "insekt", pingvin: "pattedyr", blekksprut: "fisk" }[k], pool = (vd.includes(g) ? vd : ld).filter(x => x !== g && x !== lure), feil = [...(lure ? [lure] : []), ...r.bland(pool)].slice(0, 3);
  return { type: "valg", sp: r.av(["Hvilken gruppe hører dette dyret til?", `Hvilken gruppe hører ${di(k).navn} til?`]), fig: F.dyr(k, { b: 190 }), svar: gnavn(k), feil: feil.map(x => GRUPPE[x][0]), losning: dyrlos(k), hint: vd.includes(g) ? "Se etter pels, fjær, skjell, finner eller fuktig hud." : "Tell bein, og se om dyret har skall, leddelt kropp eller myk kropp." };
};
const utenforQ = (r, n) => {
  const alle = [...new Set(DYRN.slice(1, n + 1).flat())], g = r.av([...new Set(alle.map(k => di(k).gruppe))].filter(x => alle.filter(k => di(k).gruppe === x).length > 2)), inn = r.trekk(alle.filter(k => di(k).gruppe === g), 3), ut = r.av(alle.filter(k => di(k).gruppe !== g)), l = r.bland([...inn, ut]);
  return { type: "valg", sp: "Tre av dyrene hører til samme gruppe. Hvem gjør **ikke** det?", fig: rad(l.map(k => [F.dyr(k, { b: 130 }), di(k).navn]), 130), valg: l.map(k => di(k).navn), svar: di(ut).navn, losning: `${og(inn.map((k, i) => i ? di(k).navn : stor1(di(k).navn)))} er **${GRUPPE[g][0]}**. ${dyrlos(ut)}`, hint: "Hva har tre av dem felles på kroppen?" };
};
const LATIN = [["rev", "fjellrev", "ulv", "gaupe"], ["bjorn", "isbjorn", "jerv", "grevling"], ["laks", "orret", "torsk", "gjedde"], ["ulv", "hund", "rev", "katt"]];
const latinQ = (r, n) => {
  const [a, b, c, d] = r.av(LATIN), x = r.sjanse(.5) ? [a, b] : [b, a];
  return { type: "valg", sp: `**${stor1(di(x[0]).navn)}** heter *${di(x[0]).latin}* på latin. Hvem er den i samme **slekt** som?`, fig: F.tabell([["Dyr", "Latinsk navn"], ...r.bland([x[1], c, d]).map(k => [di(k).navn, di(k).latin])]), svar: di(x[1]).navn, feil: [di(c).navn, di(d).navn], losning: `Det første ordet i det latinske navnet er **slekten**. ${stor1(di(x[0]).navn)} og ${di(x[1]).navn} er begge i slekten *${di(x[0]).latin.split(" ")[0]}*. Det andre ordet viser hvilken art det er.`, hint: "Sammenlign det første ordet i navnene." };
};
/* Bestemmelsesnøkler */
const NOKLER = [
  { t: "Småkryp", s: [["Har dyret bein?", "Gå til 2", "Meitemark eller snegle"], ["Har det flere enn 14 bein?", "Tusenbein eller skolopender", "Gå til 3"], ["Har det 14 bein?", "Skrukketroll", "Gå til 4"], ["Har det 8 bein?", "Edderkoppdyr", "Insekt"]], f: [["Et lite, grått dyr med 14 bein som ruller seg sammen", 1, "Skrukketroll", "Spørsmål 1: ja. Spørsmål 2: nei. Spørsmål 3: ja."], ["Et svart dyr med 6 bein og blanke dekkvinger", 1, "Insekt", "Spørsmål 1: ja. 2: nei. 3: nei. 4: nei."], ["Et brunt dyr med 8 lange, tynne bein", 1, "Edderkoppdyr", "Spørsmål 1: ja. 2: nei. 3: nei. 4: ja."], ["Et rosa, glatt dyr med mange ringer og ingen bein", 1, "Meitemark eller snegle", "Spørsmål 1: nei."], ["Et langt dyr med 30 bein", 1, "Tusenbein eller skolopender", "Spørsmål 1: ja. Spørsmål 2: ja."]] },
  { t: "Trær", s: [["Har treet nåler?", "Gå til 2", "Gå til 3"], ["Sitter nålene to og to?", "Furu", "Gran"], ["Er barken hvit?", "Bjørk", "Gå til 4"], ["Er hvert blad delt i mange småblader?", "Rogn", "Osp"]], f: [["Et tre med lange nåler som sitter to og to", 1, "Furu", "Spørsmål 1: ja. Spørsmål 2: ja."], ["Et tre med korte nåler som sitter én og én", 1, "Gran", "Spørsmål 1: ja. Spørsmål 2: nei."], ["Et tre med hvit bark og små, takkete blader", 1, "Bjørk", "Spørsmål 1: nei. Spørsmål 3: ja."], ["Et tre med grå bark, røde bær og blader delt i småblader", 1, "Rogn", "Spørsmål 1: nei. 3: nei. 4: ja."], ["Et tre med grågrønn bark og runde blader som skjelver i vinden", 1, "Osp", "Spørsmål 1: nei. 3: nei. 4: nei."]] },
  { t: "Virveldyr", s: [["Har dyret fjær?", "Fugl", "Gå til 2"], ["Har det pels eller hår?", "Pattedyr", "Gå til 3"], ["Har det gjeller hele livet?", "Fisk", "Gå til 4"], ["Er huden tørr med skjell?", "Krypdyr", "Amfibium"]], f: [["Et dyr med våt, glatt hud og fire bein. Det hadde gjeller bare da det var lite", 1, "Amfibium", "1: nei. 2: nei. 3: nei. 4: nei."], ["Et langt dyr uten bein, med tørre skjell", 1, "Krypdyr", "1: nei. 2: nei. 3: nei. 4: ja."], ["Et dyr som svømmer hele livet og puster med gjeller", 1, "Fisk", "1: nei. 2: nei. 3: ja."], ["Et dyr med pels som flyr om natta", 1, "Pattedyr", "1: nei. 2: ja."], ["Et dyr som ikke kan fly, men har fjær og nebb", 1, "Fugl", "Spørsmål 1: ja."]] }
];
const nokkelQ = (r, n) => {
  const N = r.av(NOKLER), [d, , s, v] = r.av(N.f), alle = N.f.map(x => x[2]);
  return { type: "valg", sp: `Bruk **bestemmelsesnøkkelen**. Du finner dette:\n\n*${d}.*\n\nHva er det?`, fig: F.tabell([["", "Spørsmål", "Ja", "Nei"], ...N.s.map((x, i) => [String(i + 1), ...x])]), svar: s, feil: r.trekk(alle.filter(x => x !== s), 3), losning: `Følg nøkkelen ett steg om gangen. ${v} Da kommer du fram til **${s.toLowerCase()}**.`, hint: "Begynn alltid på spørsmål 1, og gå dit svaret sender deg." };
};
Object.assign(FIG, {
  livstre: () => F.bilde("systematikk", { navn: true }),
  hvaldyr: () => F.dyr("nise", { b: 220 }),
  revnavn: () => F.tabell([["Dyr", "Slekt", "Art"], ["rev", "*Vulpes*", "*vulpes*"], ["fjellrev", "*Vulpes*", "*lagopus*"]])
});
lag({
  id: "nf6-systematikk", kap: "Alt som lever", navn: "Livets store familie", ikon: "🌳", om: "Hvordan holder vi orden på alle artene i verden?",
  forklar: () => [
    { t: "Tenk deg en butikk der melka står ved siden av skruene, og sokkene ligger i brødhylla. Du hadde aldri funnet noe! Forskerne har gitt navn til rundt to millioner arter. For å holde orden på dem må de **sorteres**. Det heter **systematikk**.", f: F.bilde("artstre", { navn: ["stamfar", "fjaer", "pels"] }) },
    { t: "Hvordan skal vi sortere? Ikke etter farge eller hvor de bor, men etter **slektskap**. Trykk på greinene. Alt som lever, er i slekt, akkurat som i en stor familie. Jo nærmere greinene møtes, jo nærmere i slekt.", f: F.bilde("systematikk", { utforsk: true }) },
    { t: "**Dyr** må spise andre. **Planter** lager maten sin selv med sollys. **Sopp** suger opp næring fra det de vokser på. **Bakterier** har bare én celle, og den har ingen cellekjerne. Soppen er altså ikke en plante!", f: F.tabell([["Gruppe", "Slik får de næring"], ["dyr", "spiser andre"], ["planter", "fotosyntese"], ["sopp", "suger opp næring"], ["bakterier", "på mange måter"]]) },
    { t: "Dyr med ryggrad kalles **virveldyr**. De er fem grupper: fisker, amfibier, krypdyr, fugler og pattedyr. Trykk og finn ut hva som kjennetegner hver av dem.", f: F.bilde("virveldyr", { utforsk: true }) },
    { t: "Utseendet kan lure deg! Nisa lever i vann og har finner. Er den en fisk? Nei. Den puster med **lunger**, og ungen drikker **melk**. Den er et pattedyr. Se alltid på det viktigste kjennetegnet, ikke på hvor dyret bor.", f: FIG.hvaldyr() },
    { t: "De fleste dyr har ingen ryggrad. **Leddyrene** har hardt skall utenpå og bein med ledd. Tell beina: seks betyr insekt, åtte betyr edderkoppdyr. Trykk og se!", f: F.bilde("leddyr", { utforsk: true }) },
    { t: "Hver art har et **latinsk navn** med to ord. Det første er slekten, det andre er arten. Rev og fjellrev heter begge *Vulpes*, så de er nære slektninger. Navnet er likt i hele verden, så en forsker i Japan vet nøyaktig hvilket dyr du mener.", f: FIG.revnavn() },
    { t: "Finner du noe du ikke vet navnet på, kan du bruke en **bestemmelsesnøkkel**. Den stiller ja- og nei-spørsmål, ett om gangen, til det bare er én mulighet igjen.\n\n**Husk:** vi sorterer etter slektskap, og kjennetegn på kroppen viser hvem som hører sammen.", f: F.tabell([["", "Spørsmål", "Ja", "Nei"], ["1", "Har det bein?", "Gå til 2", "Meitemark"], ["2", "Har det 8 bein?", "Edderkopp", "Insekt"]]) }
  ],
  I: [{ b: "virveldyr", n: [1, 3], sp: "Hvilken gruppe er dyret med spørsmålstegnet et eksempel på?", d: `1 # fisk # fiskene # har gjeller hele livet, finner og skjell
1 # fugl # fuglene # har fjær og legger egg med hardt skall
1 # pattedyr # pattedyrene # har hår eller pels, og ungene drikker melk
2 # krypdyr # krypdyrene # har tørr hud med skjell
2 # amfibium # amfibiene # har fuktig hud, og ungene lever i vann` }, { b: "leddyr", n: [2, 5], sp: "Hvilken gruppe er dyret med spørsmålstegnet et eksempel på?", d: `2 # insekt # insektene # har seks bein og tre kroppsdeler
2 # edderkoppdyr # edderkoppdyrene # har åtte bein og ingen antenner
3 # krepsdyr # krepsdyrene # har to par antenner, og de fleste lever i vann
3 # mangefoting # mangefotingene # har bein på nesten hvert ledd` }, { b: "systematikk", n: [3, 5], sp: "Hvilken gruppe står spørsmålstegnet for?", d: `3 # planter # plantene # lager sin egen mat med lys, vann og karbondioksid
3 # sopp # soppene # suger opp næring utenfra, og er nærmere slekt med dyr enn med planter
3 # dyr # dyrene # må spise andre levende vesener
3 # bakterier # bakteriene # har én celle uten cellekjerne og finnes nesten overalt
4 # protister # protistene # er en blandet gruppe med blant annet amøber og mange alger
4 # arkeer # arkeene # er encellede, og mange av dem lever på varme eller salte steder
5 # stamfar # den siste felles stamfaren # levde for rundt fire milliarder år siden, og alt liv stammer fra den` }],
  Q: `1 # Hvorfor deler forskere arter inn i grupper? # For å holde orden og se hvem som er i slekt # For å bestemme hvem som er finest|For å bestemme hvem som skal bo hvor|For å gjøre navnene lengre # Arter i samme gruppe har mye felles, så vi lærer fortere om dem. # Tenk på hyllene i en butikk.
1 # Hva har alle virveldyr? # ryggrad # pels|vinger|fire bein~Slanger og fisker er virveldyr uten fire bein. # Ryggraden er bygd av små virvler. Derfra kommer navnet. # Kjenn på midten av ryggen din.
1 # Hvilket kjennetegn har alle fugler? # fjær # at de kan fly~Pingviner kan ikke fly.|at de synger|at de bor i trær # Fjær er det bare fuglene som har i dag. # Tenk også på pingvinen.
1 # Er sopp en plante? # Nei, sopp er en egen gruppe # Ja, for den vokser i jorda~Mye lever i jorda uten å være planter.|Ja, for den er grønn inni|Nei, sopp er et dyr # Sopp har ikke fotosyntese. Den suger opp næring fra det den vokser på. # Lager soppen maten sin av sollys?
1 # Hvor mange bein har et insekt? # seks # åtte~Det er edderkoppdyrene.|fire|ti # Bier, maur og sommerfugler har seks bein. # Tenk på en maur.
1 # Hvordan får plantene mat? # De lager den selv med sollys # De spiser jord~De tar opp vann og mineraler fra jorda, men sukkeret lager de selv.|De spiser små insekter alle sammen|De får den av meitemarken # Fotosyntesen gjør vann og karbondioksid om til sukker når det er lys. # Hva trenger blomsten i vinduskarmen?
2 # Hvilken gruppe hører frosken til? # amfibier # krypdyr~Krypdyr har tørr hud med skjell.|fisker|pattedyr # Huden er fuktig, og rumpetrollene lever i vann og puster med gjeller. # Hvordan er huden til frosken?
2 # Hva betyr det at to arter er **nært i slekt**? # De har en felles stamfar som ikke levde for så lenge siden # De bor i den samme skogen og treffer hverandre ofte|De spiser den samme maten og har like tenner|De er omtrent like store og har samme farge # Jo nærmere stamfaren er i tid, jo mer har artene felles. # Tenk på søsken og tremenninger.
2 # Hva skiller en edderkopp fra et insekt? # Den har åtte bein og ingen antenner # Den har seks bein og vinger~Det passer på et insekt.|Den har ryggrad|Den er alltid giftig for mennesker # Tell beina først. Edderkopper har åtte, insekter har seks. # Hvor mange bein er det på en edderkopp?
2 # Hvilke av dyrene er pattedyr? # flaggermus|hval|pinnsvin # pingvin|frosk # Alle tre har hår eller pels på en eller annen tid i livet, og ungene drikker melk. # Hvem gir ungene melk?
2 # Hvorfor er nisa et pattedyr og ikke en fisk? # Den puster med lunger, og ungen drikker melk # Den er større og mye smartere enn en fisk|Den lever bare i saltvann langs kysten|Den har finner og en glatt og blank kropp~Det har mange fisker også. # Kjennetegnene på kroppen teller mer enn hvor dyret lever. # Hva må nisa opp til overflaten for? # hvaldyr
2 # Hva er en **art**? # Dyr eller planter som kan få unger sammen, og ungene kan også få unger # Alle dyr og planter som er omtrent like store og har samme farge|Alle dyr og planter som lever på det samme stedet hele livet|Et dyr eller en plante som ikke finnes lenger, og bare er fossil # Elg er en art. Alle elger kan få elgkalver sammen. # Hvem kan få kalver med en elg?
3 # Hva er det første ordet i et latinsk navn? # slekten # arten~Det er det andre ordet.|gruppa|landet # I *Vulpes lagopus* er *Vulpes* slekten og *lagopus* arten. # Tenk på etternavnet ditt: Det deler du med familien. # revnavn
3 # Hvorfor bruker forskere latinske navn? # Navnet er likt i alle land # Latinske navn er kortest|Dyrene forstår latin|Det er forbudt å bruke norske navn # Fjellrev heter noe forskjellig på hvert språk, men *Vulpes lagopus* er det samme overalt. # Hva heter rev på japansk?
3 # Fugler er nærmest i slekt med ... # krokodiller # flaggermus~De flyr begge, men det har de utviklet hver for seg.|fluer|fisker # Fugler stammer fra dinosaurer, og krokodiller er deres nærmeste slektninger som lever i dag. # Hvilke dyr stammer fuglene fra?
3 # Hva har sopp til felles med dyr? # Begge må få næring fra andre # Begge lager mat av sollys|Begge kan flytte på seg|Begge har ryggrad og celler # Verken sopp eller dyr kan lage sin egen mat av lys. # Hvordan får en sopp mat?
3 # Hvordan er en bakterie forskjellig fra cellene dine? # Den har ingen cellekjerne # Den er mye større|Den er ikke levende|Den har ryggrad # Bakterien har arvestoffet liggende fritt i cella. # Hva har cellene dine midt inni?
3 # En hai har skjelett av brusk, ikke bein. Hva er den likevel? # et virveldyr # et bløtdyr~Bløtdyr, som snegler, har ingen ryggrad.|et leddyr|et pattedyr # Haien har ryggrad av brusk og puster med gjeller. Den er en fisk. # Har haien ryggrad?
4 # Stålormen ligner på en slange. Hvorfor er den en øgle? # Den har øyelokk og kan slippe halen, som andre øgler # Den lever i Norge, og det gjør ingen slanger|Den er giftigere enn hoggormen og biter oftere~Stålormen er ikke giftig.|Den har tynn og fuktig hud, akkurat som en frosk # Stålormen stammer fra øgler med bein, og beina er blitt borte. Den blunker, og det kan ikke slanger. # Hva kan en firfisle gjøre når noen tar den i halen?
4 # Vinger finnes hos fugler, flaggermus og insekter. Hva forteller det? # Vinger har oppstått flere ganger # Alle tre er i samme gruppe|Flaggermus er halvt fugl|Insekter er små fugler # Flygeevnen har utviklet seg hver for seg. Derfor er ikke vinger nok til å si hvem som er i slekt. # Ligner vingene på hverandre når du ser nøye etter?
4 # Hvilken gruppe er størst, målt i antall arter? # insekter # pattedyr~Det er bare rundt 6500 arter pattedyr.|fugler|krypdyr # Rundt en million insektarter har fått navn, og mange er ikke oppdaget ennå. # Hvilke dyr ser du aller flest slag av en sommerdag?
4 # Forskerne flyttet en art til en ny gruppe etter å ha undersøkt **arvestoffet** (DNA). Hvorfor kan DNA vise slektskap? # Nære slektninger har mest likt DNA # DNA finnes bare hos mennesker|Alle arter har helt likt DNA|DNA forteller hvor dyret bor # Jo mer likt DNA to arter har, jo nærmere er de i slekt. Det kan rette på feil vi gjorde da vi bare så på utseendet. # Hvem har du mest likt DNA med?
4 # Hvilke kjennetegn passer på **moser**? # de har ingen ekte røtter|de sprer seg med sporer # de har store blomster|de har fjær # Moser er små planter uten blomster og frø. De suger opp vann gjennom hele overflaten. # Har du sett blomster på mose?
4 # Hvorfor er det bedre å sortere dyr etter ryggrad enn etter farge? # Ryggrad viser slektskap, og det gjør ikke farge # Farge er vanskelig å se for dem som er fargeblinde|Ryggraden er lettere å se på et levende dyr|Alle dyr har nesten den samme fargen # En hvit svane og en hvit hare er ikke i nær slekt selv om fargen er lik. # Hva har isbjørn og svane felles?
5 # Hvem er en sopp nærmest i slekt med? # en elg # ei bjørk|en mose|en bakterie # Sopp og dyr har en felles stamfar som levde etter at plantene skilte lag. Det viste DNA. # Se på treet: Hvilke greiner møtes først? # livstre
5 # Fugler regnes i dag som en grein av dinosaurene. Hvilket bevis peker på det? # Fossiler av dinosaurer med fjær # Dinosaurer sang som fugler|Alle dinosaurer kunne fly|Fugler lever bare der det finnes fossiler # Mange fossiler, blant annet fra Kina, viser dinosaurer med fjær. Skjelettene ligner også. # Hva kan bli bevart i stein?
5 # To arter ser nesten like ut, men DNA-et er svært ulikt. Hva er den beste forklaringen? # De lever på lignende måter og er blitt like hver for seg # DNA-testen må være feil, for utseendet lyver aldri|De er samme art, men bor på hvert sitt sted|Den ene er en unge av den andre og skal vokse mer # Hai og delfin har lik form fordi den er god å svømme med, ikke fordi de er nære slektninger. # Tenk på hai og delfin.
5 # Hvorfor finnes det **ikke** en gruppe som heter «virvelløse dyr» på slektstreet? # De har bare det til felles at de mangler ryggrad # De er for små til å få plass på et slektstre|De er alle sammen utdødd for lenge siden|De er alle bløtdyr, og den gruppa finnes fra før # En blekksprut og en bille er ikke nære slektninger. «Virvelløse» er bare et praktisk ord. # Er en meitemark og en krabbe nære slektninger?
5 # Forskere tror at det finnes mange millioner arter vi ikke har funnet. Hvor er det **mest** sannsynlig å finne en ny art? # Blant insekter og småkryp i en regnskog # Blant store pattedyr i Norge|Blant trær i norske hager|Blant fugler på Karl Johans gate # Små dyr på steder med stort mangfold er minst undersøkt. Nye arter finnes i Norge også, særlig insekter og sopp. # Hvor er det mange arter og få som har lett?
5 # Mennesket heter *Homo sapiens*. Hva kan du lese av navnet? # Vi hører til slekten *Homo* # Vi hører til arten *Homo*~Det første ordet er slekten.|Vi stammer fra *sapiens*|Vi er i slekt bare med aper i Afrika # Det har levd flere arter i slekten *Homo*, for eksempel neandertalerne. Vi er den eneste som er igjen. # Hvilket av ordene er slekten?`,
  P: `1 # Mennesket er et pattedyr # Mennesket er ikke et dyr
1 # Edderkoppen har åtte bein # Edderkoppen er et insekt
2 # En pingvin er en fugl selv om den ikke kan fly # En pingvin er et pattedyr fordi den ikke kan fly
2 # Sopp er en egen gruppe # Sopp er en slags plante
3 # En nise puster med lunger # En nise puster med gjeller
3 # Arter i samme slekt har samme første ord i det latinske navnet # Arter i samme slekt har helt like latinske navn
4 # Dyr uten ryggrad utgjør de aller fleste artene # De fleste dyrearter har ryggrad
4 # Inndelingen kan endre seg når forskere lærer mer # Inndelingen av arter ble bestemt én gang for alle
5 # Alt liv på jorda er i slekt # Planter og dyr har aldri hatt noen felles stamfar
5 # Sopp er nærmere i slekt med dyr enn med planter # Sopp er nærmere i slekt med planter enn med dyr`,
  B: `1 # virveldyr # dyr med ryggrad
1 # art # en gruppe som kan få unger sammen, og ungene kan få unger
1 # leddyr # dyr med hardt skall utenpå og bein med ledd
2 # amfibium # dyr med fuktig hud, der ungene lever i vann
2 # krypdyr # dyr med tørr hud og skjell, som slanger og øgler
3 # slekt # en gruppe av nære arter som deler det første ordet i navnet
3 # systematikk # å dele livet inn i grupper etter slektskap
3 # bestemmelsesnøkkel # spørsmål som leder deg fram til riktig art
4 # stamfar # en art som andre arter har utviklet seg fra
4 # DNA # arvestoffet, som er mest likt hos nære slektninger
5 # fossil # rester eller spor av noe som levde for lenge siden`,
  K: `1 # Sorter fra **færrest** til **flest** bein. # meitemark|menneske|rev|maur|edderkopp
2 # Slik bruker du en bestemmelsesnøkkel. # Se nøye på det du har funnet|Les spørsmål 1 og svar ja eller nei|Gå til det spørsmålet svaret viser til|Fortsett til du får et navn|Sjekk med et bilde om det stemmer
3 # Fra den **minste** gruppa til den **største**. # arten rev|slekten *Vulpes*|rovdyr|pattedyr|virveldyr|dyr
4 # Slik blir en ny art kjent. # En forsker finner et dyr som ikke passer med noen kjent art|Forskeren sammenligner det med arter i museet|DNA-et blir undersøkt|Arten får et latinsk navn og blir beskrevet i en artikkel
5 # Legg i rekkefølge etter når de oppsto på jorda, de **eldste** først. # bakterier|fisker|amfibier|dinosaurer|mennesker # Livet begynte med encellede. De første fiskene kom for over 500 millioner år siden, og mennesker er helt nye.`,
  Y: `1 # Fugler har [fjær|pels|gjeller], og pattedyr har [hår eller pels|fjær|finner].
2 # Fisker puster med [gjeller|lunger|huden], og hvaler puster med [lunger|gjeller|nebbet].
3 # Et dyr med seks bein er et [insekt|edderkoppdyr|krepsdyr]. Et med åtte er et [edderkoppdyr|insekt|virveldyr].
4 # I *Ursus arctos* er *Ursus* [slekten|arten|landet] og *arctos* [arten|slekten|fargen].
5 # Jo mer likt [DNA|bosted|størrelse] to arter har, jo [nærmere|fjernere|eldre] er de i slekt.`,
  S: [{ n: [1, 3], sp: "Hvilken gruppe hører det til?", k: ["Dyr", "Plante", "Sopp"], t: `0 # meitemark
0 # sjøstjerne # Sjøstjerna er et dyr. Den spiser blant annet skjell.
0 # manet
0 # blåskjell
1 # mose
1 # bregne
1 # furu
1 # løvetann
2 # fluesopp
2 # muggsopp
2 # gjær # Gjær er en sopp med bare én celle.
2 # kantarell` }, { n: [2, 5], sp: "Har dyret ryggrad?", k: ["Virveldyr", "Uten ryggrad"], t: `0 # frosk
0 # hoggorm # En slange har flere hundre virvler.
0 # sild
0 # hai
0 # flaggermus
0 # struts
1 # blekksprut # Blekkspruten er et bløtdyr uten skjelett.
1 # meitemark
1 # krabbe
1 # øyenstikker
1 # snegle
1 # sjøstjerne` }],
  X: [[3, 1, 5, dyrgruppeQ], [2, 1, 5, utenforQ], [2, 4, 5, latinQ], [1.8, 2, 5, nokkelQ]],
  rask: (r, n) => { const k = r.av(DYRN[Math.max(1, n)]), alle = ["pattedyr", "fugl", "fisk", "krypdyr", "amfibium", "insekt"], g = di(k).gruppe; return { q: stor1(di(k).navn) + " er et/en …", svar: g, feil: r.trekk((alle.includes(g) ? alle : Object.keys(GRUPPE).filter(x => !alle.includes(x))).filter(x => x !== g), 3) }; }
});

/* ============================== FORSKERNE ============================== */
/* grad # navn # land # år (det vi forteller om) # hva personen gjorde (uten navn) # mer om det */
const FOLK = R(`1 # Mary Anning # England # 1823 # gravde fram et helt skjelett av en svaneøgle fra en strandklippe # Hun hadde nesten ikke gått på skole, men ble ekspert på fossiler. Mennene som kjøpte funnene, glemte ofte å nevne navnet hennes.
1 # Marie Curie # Polen og Frankrike # 1898 # fant grunnstoffene polonium og radium # Hun var den første som fikk to nobelpriser, i 1903 og 1911.
1 # Jane Goodall # England # 1960 # levde nær ville sjimpanser og så at de lager og bruker redskaper # Før det trodde mange at bare mennesker laget redskaper.
1 # Galileo Galilei # Italia # 1610 # rettet teleskopet mot Jupiter og oppdaget fire måner # Månene gikk rundt Jupiter. Altså gikk ikke alt på himmelen rundt jorda.
1 # Fridtjof Nansen # Norge # 1893 # lot skuta Fram fryse fast i isen for å undersøke Polhavet # Isen drev med havstrømmene, akkurat som han hadde regnet med. Turen varte til 1896.
2 # Alexander Fleming # Skottland # 1928 # la merke til at en muggsopp drepte bakterier # Det ble starten på medisinen penicillin.
2 # Charles Darwin # England # 1859 # skrev bok om hvordan artene har utviklet seg # Han samlet bevis i over tjue år før boka kom ut.
2 # Isaac Newton # England # 1687 # forklarte at den samme kraften får epler til å falle og månen til å gå i bane # Kraften heter tyngdekraft, eller gravitasjon.
2 # Wangari Maathai # Kenya # 1977 # var biolog og startet en bevegelse som har plantet millioner av trær # Hun fikk Nobels fredspris i 2004 som den første kvinnen fra Afrika.
2 # Katherine Johnson # USA # 1962 # regnet ut og kontrollerte banene til romferder # Astronauten John Glenn ville ikke reise før hun hadde sjekket tallene.
3 # Edward Jenner # England # 1796 # prøvde den første vaksinen, mot kopper # Koppene ble utryddet i 1980 på grunn av vaksiner.
3 # Ignaz Semmelweis # Ungarn # 1847 # fant ut at leger som vasket hendene, reddet liv # Mange trodde ikke på ham, for ingen kjente til bakteriene ennå.
3 # Gerhard Armauer Hansen # Norge # 1873 # fant bakterien som gir sykdommen lepra # Han arbeidet i Bergen. Før trodde mange at lepra var arvelig.
3 # Kristine Bonnevie # Norge # 1912 # forsket på celler og arv og ble Norges første kvinnelige professor # Hun hjalp også studenter som hadde lite penger og mat.
3 # May-Britt og Edvard Moser # Norge # 2005 # fant celler i hjernen som virker som et kart # De arbeidet i Trondheim og fikk nobelprisen i 2014 sammen med John O'Keefe.
4 # Alfred Wegener # Tyskland # 1912 # foreslo at kontinentene har ligget samlet og flyttet på seg # Ideen ble først godtatt på 1960-tallet, da havbunnen var kartlagt.
4 # Inge Lehmann # Danmark # 1936 # brukte jordskjelvbølger til å oppdage at jorda har en indre kjerne # Hun arbeidet med målinger fra hele verden.
4 # Rosalind Franklin # England # 1952 # tok røntgenbilder som viste formen på DNA # Det mest kjente bildet tok hun sammen med studenten Raymond Gosling. Det ble vist til andre forskere uten at hun visste om det.
4 # Tu Youyou # Kina # 1972 # laget malariamedisin etter å ha lest i gamle kinesiske oppskrifter # Hun fikk nobelprisen i 2015. Medisinen har reddet millioner av liv.
4 # Ellen Gleditsch # Norge # 1929 # ble professor i kjemi og målte hvor fort radium brytes ned # Hun hadde arbeidet i laboratoriet til Marie Curie i Paris.
5 # Ada Lovelace # England # 1843 # skrev en oppskrift som regnes som et av de første dataprogrammene # Maskinen hun skrev for, ble aldri bygd ferdig.
5 # Barbara McClintock # USA # 1950 # fant ut at deler av arvestoffet i mais kan flytte seg # Få trodde henne. Nobelprisen kom først i 1983.
5 # Katalin Karikó # Ungarn og USA # 2005 # fant ut hvordan mRNA kan brukes i vaksiner # Hun fikk nobelprisen i 2023 sammen med Drew Weissman.
5 # Kristian Birkeland # Norge # 1896 # foreslo at nordlyset kommer av små partikler fra sola # Han laget kunstig nordlys rundt en kule i laboratoriet. Satellitter viste senere at han var inne på noe riktig.
5 # Nikolaus Kopernikus # Polen # 1543 # skrev at jorda går rundt sola # Boka kom ut samme år som han døde.`).map(([n, navn, land, ar, gjorde, mer]) => ({ n: +n, navn, land, ar: +ar, gjorde, mer }));
const folkFor = n => FOLK.filter(x => x.n <= n && x.n >= n - 2);
const hvemQ = (r, n) => {
  const l = r.trekk(folkFor(n), 4), x = l[0], los = `**${x.navn}** (${x.land}) ${x.gjorde}. ${x.mer}`, v = r.hel(1, 10), kort = F.tabell([["Navn", "Land", "År"], ...r.bland(l).map(p => [p.navn, p.land, `${p.ar}`])]);
  if (v <= 5) return { type: "valg", sp: `Hvem var det som **${x.gjorde}**?`, fig: kort, svar: x.navn, feil: l.slice(1).map(p => p.navn), losning: los, hint: `Det skjedde i ${x.ar}. Se i tabellen.` };
  if (v <= 8) return { type: "valg", sp: `Hva er **${x.navn}** kjent for?`, svar: stor1(x.gjorde), feil: l.slice(1).map(p => stor1(p.gjorde)), losning: los, hint: `Tenk på ${x.land} omtrent i ${x.ar}. Hva visste man da?` };
  const p = l.slice(0, 3); return { type: "par", sp: "Hvem gjorde hva?", par: p.map(y => [y.navn, y.gjorde]), losning: p.map(y => `**${y.navn}:** ${y.gjorde}.`).join("\n"), hint: "Ta den du er sikrest på først." };
};
const KORTNAVN = { 1610: "Galilei ser Jupiters måner", 1687: "Newton om tyngdekraft", 1796: "Jenners vaksine", 1859: "Darwins bok", 1898: "Curie finner radium", 1928: "Fleming og penicillin", 1960: "Goodall og sjimpansene", 2005: "Mosers hjernekart" };
const naarQ = (r, n) => {
  const ALLE = Object.keys(KORTNAVN).map(Number), V = ALLE.filter(a => n > 2 || a > 1700); let l; do l = r.trekk(V, 3).sort((a, b) => a - b); while (l[1] - l[0] < 30 || l[2] - l[1] < 30);
  const fig = F.tidslinje(l.map(a => [a, KORTNAVN[a]])), v = r.hel(1, n < 3 ? 2 : 3);
  if (v === 1) { const [a, b] = r.av([[l[0], l[1]], [l[1], l[2]], [l[0], l[2]]]); return { type: "tall", sp: `Hvor mange år gikk det fra «${KORTNAVN[a]}» til «${KORTNAVN[b]}»?`, fig, svar: b - a, enhet: "år", losning: `$${b}-${a}=${b - a}$ år.`, hint: "Trekk det minste årstallet fra det største." }; }
  if (v === 2) return { type: "rekke", sp: "Hva kom først? Legg oppdagelsene i rekkefølge fra **eldst til nyest**.", svar: l.map(a => `${KORTNAVN[a]} (${a})`), losning: `Rekkefølgen er ${og(l.map(String))}. Nye forskere bygger på det de gamle fant ut.`, hint: "Det minste årstallet er eldst." };
  const a = r.av(l), h = Math.floor(a / 100) + 1; return { type: "tall", sp: `Se på tidslinjen. I hvilket **århundre** hører «${KORTNAVN[a]}» hjemme? Skriv bare tallet.`, fig, svar: h, hvis: { [h - 1]: "Årene fra 1 til 100 er det første århundret. Derfor blir tallet én høyere." }, losning: `${a} hører til det **${h}.** århundret, som begynner i ${(h - 1) * 100 + 1}.`, hint: "1905 er i det 20. århundret." };
};
/* Månene til Jupiter, slik en som ser i teleskopet, kan tegne dem */
const MAANE = [[5.9, 1.77], [9.4, 3.55], [15, 7.15], [26.4, 16.7]];
const jupQ = (r, n) => {
  let f, net; do { f = MAANE.map(() => r.des(0, 6.28, 2)); net = [0, 1, 2].map(d => MAANE.map(([R0, T0], i) => ({ x: R0 * Math.sin(f[i] + 2 * Math.PI * d / T0), i }))); } while (net.some(l => { const s = l.map(p => p.x).sort((a, b) => a - b); return s.some((x, i) => i && x - s[i - 1] < 1.9) || s.some(x => Math.abs(x) > 1 && Math.abs(x) < 3.7); }));
  const synes = net.map(l => l.filter(p => Math.abs(p.x) >= 3.7)), rd2 = x => rd(x), fig = F.svg(320, 150, synes.map((l, d) => `<rect x="58" y="${6 + d * 48}" width="256" height="40" rx="6" fill="#141a33"/>` + F.tx(28, 31 + d * 48, `natt ${d + 1}`, { s: 14, w: 700 }) + `<circle cx="186" cy="${26 + d * 48}" r="10" fill="#e2b482" stroke="#fff" stroke-width="1"/>` + l.map(p => `<circle cx="${rd2(186 + p.x * 4.5)}" cy="${26 + d * 48}" r="2.8" fill="#fff"/>`).join("")).join(""));
  const d = r.hel(0, 2), vs = synes[d].filter(p => p.x < 0).length, borte = synes.findIndex(l => l.length < 4), inn = "Tegningen viser Jupiter (den store) og noen små lysprikker, sett i teleskop tre netter på rad.";
  if (n < 3 || n < 4 && r.sjanse(.3)) return r.sjanse(.5) ? { type: "tall", sp: `${inn} Hvor mange prikker er til **venstre** for Jupiter natt ${d + 1}?`, fig, svar: vs, losning: `Natt ${d + 1} er det **${vs}** til venstre og ${synes[d].length - vs} til høyre. Galilei tegnet slik i 1610, natt etter natt.`, hint: "Finn riktig natt først." } : { type: "tall", sp: `${inn} Hvor mange prikker er det **til sammen** natt ${d + 1}?`, fig, svar: synes[d].length, losning: `Det er **${synes[d].length}**.${synes[d].length < 4 ? " En måne var gjemt foran eller bak Jupiter." : " Det er de fire største månene til Jupiter."}`, hint: "Tell på begge sidene av Jupiter." };
  if (borte >= 0 && r.sjanse(.6)) return { type: "valg", sp: `${inn} Natt ${borte + 1} er det færre enn fire prikker. Hva er mest sannsynlig?`, fig, svar: "En måne var foran eller bak Jupiter", feil: ["En måne hadde falt ned på Jupiter", "Jupiter hadde fått en ny farge", "Galilei hadde mistet teleskopet sitt", "En av månene hadde sluttet å finnes"], losning: "Månene går i bane rundt Jupiter. Av og til er en av dem skjult bak planeten eller vanskelig å se foran den. Neste natt dukker den opp igjen.", hint: "Hva skjer når noe går rundt en stor kule?" };
  return { type: "valg", sp: `${inn} Hvilken forklaring passer best med det du ser?`, fig, svar: "Prikkene er måner som går rundt Jupiter", feil: ["Prikkene er stjerner som står helt stille", "Prikkene er støv som sitter fast på linsen", "Prikkene er hull i den mørke himmelen", "Prikkene er planeter som er større enn Jupiter"], losning: "Prikkene bytter plass, men holder seg alltid nær Jupiter. Det passer med måner i bane. Slik fant Galilei ut at ikke alt går rundt jorda.", hint: "Hva er likt hver natt, og hva forandrer seg?" };
};
/* Eratosthenes: runden rundt en klode */
const rundtQ = (r, n) => { const [del, km] = n < 4 ? [r.av([10, 20]), r.hel(2, 9) * 100] : [r.av([25, 40, 50]), r.hel(3, 9) * 100], jord = n > 2 && r.sjanse(.3); if (jord) return { type: "tall", sp: "For over 2200 år siden målte Eratosthenes skygger i Egypt. Han fant ut at avstanden mellom to byer var **en femtidel** av runden rundt jorda. Sett at avstanden var 800 km. Hvor lang ble hele runden?", svar: 40000, enhet: "km", losning: "$50·800=40\\,000$ km. Målt med satellitter er runden omtrent 40 000 km. Vi vet ikke nøyaktig hvor langt målet hans var i kilometer.", hint: "Hvor mange slike deler er det i hele runden?" }; return { type: "tall", sp: `På en tenkt planet er avstanden mellom to byer ${km} km. Skyggene viser at det er **1 av ${del}** like deler av hele runden rundt planeten. Hvor lang er runden?`, svar: del * km, enhet: "km", hvis: { [km + del]: "Her må du gange, ikke legge sammen." }, losning: `$${del}·${km}=${tall(del * km)}$ km. Slik regnet Eratosthenes ut størrelsen på jorda for over 2200 år siden, bare med skygger, skritt og hodet.`, hint: "Hvor mange slike deler trengs for å komme helt rundt?" }; };
Object.assign(FIG, {
  tele: () => F.bilde("teleskop", { navn: ["linseteleskop", "speilteleskop"] }), pang: () => F.pangea(200), kjerne: () => F.bilde("jordlag", { navn: ["indre", "ytre"] }), nlys: () => F.bilde("nordlys", {}),
  turi: () => F.kilde("Reineierne har mange ord for snø. Ordene forteller om reinen finner mat under snøen, og om det er trygt å kjøre.", { slag: "nett", tittel: "Kunnskap om snø", hvem: "En fagtekst for skolen", tenkt: true }),
  dagb: () => F.kilde("Natt 1: Tre små lys ved Jupiter. To til venstre, ett til høyre.\nNatt 2: Alle tre er til høyre!\nNatt 3: Overskyet. Så ingenting.", { slag: "dagbok", tittel: "Notater ved teleskopet", tenkt: true })
});
lag({
  id: "nf6-forskere", kap: "Forskerne bak kunnskapen", navn: "Forskere og nye ideer", ikon: "👩🏽‍🔬", om: "Hvem fant det ut, og hvordan ble de sikre?",
  forklar: () => [
    { t: "Hvordan vet vi at jorda går rundt sola? Noen har undret seg, målt, tatt feil og prøvd igjen. **Kunnskapen har en historie**, og den er ikke ferdig." },
    { t: "I 1610 rettet **Galileo Galilei** teleskopet mot Jupiter. Han så små lys som flyttet seg natt for natt. Det var måner! Da kunne ikke alt på himmelen gå rundt jorda, slik mange trodde.", f: FIG.tele() },
    { t: "Noen ideer må vente lenge. I 1912 sa **Alfred Wegener** at kontinentene en gang hang sammen. Han kunne ikke forklare hva som flyttet dem, og få trodde på ham. Femti år senere ble havbunnen kartlagt, og da falt bitene på plass.", f: FIG.pang() },
    { t: "Danske **Inge Lehmann** så på jordskjelvbølger fra hele verden. Noen kom fram der de ikke skulle være. I 1936 foreslo hun at jorda har en **indre kjerne**. Hun fant altså noe hun aldri kunne se.", f: FIG.kjerne() },
    { t: "Forskere bygger ofte på **tradisjonell kunnskap**, det folk har lært av naturen gjennom mange generasjoner. **Tu Youyou** i Kina leste gamle oppskrifter og laget en medisin mot malaria. I 1910 ga den samiske forfatteren **Johan Turi** ut en bok på samisk om livet med reinen." },
    { t: "**Inger Marie Gaup Eira** tok doktorgraden i 2012 om samisk kunnskap om snø. Reineiere har mange ord som forteller om snøen er god å beite i. Slik kunnskap brukes sammen med målinger når klimaet endrer seg." },
    { t: "Før var det mange som **ikke fikk** være med. I Norge fikk kvinner lov til å studere på universitetet først på 1880-tallet. **Kristine Bonnevie** ble den første kvinnelige professoren i 1912. **Katherine Johnson** i USA begynte som regner i 1953, da svarte og hvite måtte sitte hver for seg på jobben. Senere hjalp hun til med å regne ut veien til månen." },
    { t: "Hva har de til felles? De var nysgjerrige, noterte nøye, og lot andre kontrollere arbeidet.\n\n**Husk:** Kunnskap kan forandre seg når vi får nye bevis. Det er ikke en svakhet. Det er slik vitenskapen virker." }
  ],
  I: [{ b: "teleskop", n: [3, 5], sp: "Hva er delen med spørsmålstegnet?", d: `3 # linse # den store linsen # samler lyset i et linseteleskop
3 # okular # okularet # er den lille linsen man ser gjennom
4 # stort # det store speilet # samler lyset i et speilteleskop
5 # lite # det lille speilet # sender lyset ut på siden av røret` }],
  V: { I: .8 },
  Q: `1 # Hva må en forsker være aller mest? # nysgjerrig # rik|gammel|berømt # Forskere kan være unge og gamle og komme fra hele verden. Alle begynner med å lure på noe. # Hva er starten på et forsøk?
1 # Hva gjør forskere når de får **nye bevis** som ikke passer med det de trodde? # undersøker mer og endrer forklaringen hvis det trengs # gjemmer bevisene så ingen får se dem|sier at bevisene er feil uten å sjekke|slutter å forske og finner et nytt yrke # Slik blir kunnskapen bedre. # Hva er det ærligste å gjøre?
1 # Hvorfor skriver forskere ned nøyaktig hva de har gjort? # så andre kan prøve det samme # så arket skal bli helt fullt|så ingen andre skal forstå det|så de slipper å gjøre det # Får andre det samme svaret, blir vi mye sikrere. # Hvem skal lese det?
1 # Hva brukte Galilei da han oppdaget månene til Jupiter? # et teleskop # en satellitt|et mikroskop|en datamaskin # Teleskopet var nytt på den tiden. Nye redskaper gir ofte nye oppdagelser. # Hva bruker man for å se langt? # tele
1 # Hvilke av disse er eksempler på forskerarbeid? # telle fugler på samme sted hvert år|måle temperaturen i havet|teste om en medisin virker # gjette uten å undersøke|kopiere svaret fra en venn # Forskere samler data på en planlagt måte. # Hvor samler noen data?
1 # Kan barn finne ut noe nytt om naturen? # Ja, hvis de undersøker nøye og noterer # Nei, det er ikke lov før man er atten|Nei, alt er allerede oppdaget av voksne|Bare hvis de har et stort laboratorium # Mary Anning var et barn da hun og broren fant sitt første store fossil. # Hva trengs for å undersøke?
2 # Hva er **tradisjonell kunnskap**? # det folk har lært av naturen gjennom generasjoner # det som står i den aller nyeste boka|gamle eventyr som aldri har vært sanne|det bare professorer på universitetet kan # Samiske reineiere, fiskere og bønder har mye slik kunnskap. Den er i bruk i dag. # Hvem lærte folk av før det fantes skoler?
2 # Hva skrev Johan Turi om i boka fra 1910? # livet til reineierne # reisen til Sørpolen|stjernene og planetene|havbunnen utenfor Kina # Den regnes som den første boka på samisk som er skrevet av en same. Emilie Demant fra Danmark hjalp til med å gi den ut. # Han vokste opp i en familie som levde av rein.
2 # Hvorfor er samiske ord for snø nyttige for forskere? # Ordene beskriver nøyaktig hvordan snøen er og hva den betyr for reinen # Ordene er lette å uttale for alle|Ordene gjør at snøen smelter saktere om våren|Ordene er helt nye og laget av en datamaskin # Inger Marie Gaup Eira tok doktorgraden om dette i 2012. # Hva forteller ordene om? # turi
2 # Hva lærte **Jane Goodall** oss om sjimpanser? # De lager og bruker redskaper # De kan ikke lære av hverandre|De lever helt alene hele livet|De er en slags store fugler # Hun så dem stikke strå ned i termittuer for å fiske opp insekter. Det tok mange måneder med tålmodighet. # Hva gjorde de med et strå?
2 # Hvorfor er det bra at mange forskere arbeider med det samme spørsmålet? # De kan kontrollere hverandre og finne feil # Da blir alle enige med en gang|Da slipper de å gjøre forsøk|Da vinner den som roper høyest # Når flere uavhengige grupper finner det samme, stoler vi mer på det. # Hva skjer hvis én tar feil?
3 # Hvorfor trodde få på Wegener i 1912? # Han kunne ikke forklare hva som flyttet kontinentene # Kartene på den tiden manglet både Afrika og Amerika|Han hadde ikke lagt merke til at kystene passet sammen|Han var for ung til å få lov til å skrive bøker # Først da havbunnen ble kartlagt på 1950- og 1960-tallet, fant man forklaringen. # Hva manglet ideen hans? # pang
3 # Hva var viktigst for at **Fleming** oppdaget penicillinet? # Han la merke til noe uventet og undersøkte det # Han kastet alt som så rart ut|Han hadde bestemt svaret før han begynte|Han spurte naboene om hva de trodde # Muggsopp hadde kommet i skåla ved et uhell. Rundt den var bakteriene borte. Andre forskere gjorde stoffet til medisin. # Hva gjorde han da han så muggen?
3 # Semmelweis viste at håndvask reddet liv, men mange leger trodde ikke på ham. Hvorfor? # Ingen visste ennå at bakterier gir sykdom # Såpe var ikke oppfunnet i 1847|Han hadde aldri vært lege|Legene hadde ikke hender den gangen # Senere viste blant andre Louis Pasteur og Robert Koch at bakterier kan gi sykdom. Da ga håndvasken mening. # Hva manglet han for å forklare det?
3 # Hvilke påstander om forskere stemmer? # Mange arbeider sammen i grupper|De kommer fra hele verden|De tar feil noen ganger # De vet alltid svaret før de begynner|De arbeider bare i laboratorier # Noen forsker ute på havet, i regnskogen eller på Svalbard. # Tenk på forskerne du har lest om.
3 # Hvorfor ble færre kvinner kjent som forskere for 150 år siden? # De fikk ofte ikke lov til å studere # De syntes ikke naturen var spennende|De var ikke like flinke til å tenke|Det fantes ikke kvinner i Norge da # Mange som gjorde viktig arbeid, ble heller ikke nevnt. I dag er mange av forskerne i Norge kvinner. # Hva trengte man for å bli forsker?
3 # I 2006 ble Pluto kalt **dvergplanet** i stedet for planet. Hva hadde skjedd? # Astronomene ble enige om nye regler for hva en planet er # Pluto hadde krympet til en liten stein på størrelse med et hus|Pluto hadde falt inn i sola og ble helt borte fra solsystemet|Noen hadde regnet feil, og Pluto har aldri vært der # Man hadde funnet flere kloder som ligner på Pluto. Pluto er den samme, men gruppen den hører til, er ny. # Hva forandret seg: Pluto eller reglene?
4 # Hvordan kunne **Inge Lehmann** vite noe om jordas indre uten å grave dit? # Hun så hvordan jordskjelvbølger gikk gjennom jorda # Hun sendte en kikkert ned i et hull|Hun spurte noen som jobbet i gruver|Hun veide jorda på en veldig stor vekt # Bølgene bøyer av når de treffer nye lag. Det dypeste hullet som er boret, er bare omtrent 12 km. # Hva går tvers gjennom jorda? # kjerne
4 # Hva viser historien om **Tu Youyou** best? # Gammel kunnskap kan testes og bli til ny medisin # Gamle oppskrifter virker alltid og trenger ingen test|Man bør aldri lese bøker som er eldre enn ti år|Medisin må lages uten å bruke planter # Hun prøvde mange oppskrifter før hun lyktes. Så måtte medisinen testes nøye. # Hva gjorde hun med oppskriften?
4 # Hva er det beste tegnet på at en ny påstand er til å stole på? # Flere uavhengige forskere har fått samme resultat # Den er delt av veldig mange på nettet|Den er skrevet med store bokstaver|En kjent skuespiller sier at det stemmer # Forskere sender også arbeidet til andre eksperter som leter etter feil før det blir trykt. # Hva gjør oss sikrere: mange som deler, eller mange som kontrollerer?
4 # Hvorfor er det viktig å fortelle at **Rosalind Franklin** tok bildene av DNA? # Den som gjorde arbeidet, skal få æren for det # Da blir bildene skarpere enn de var før|Fordi DNA ble laget av henne|Fordi ingen har sett DNA siden # Da nobelprisen for DNA ble delt ut i 1962, var hun død, og bidraget hennes ble lite nevnt. # Hva er rettferdig?
4 # Hva er en **observasjon** i dagboka? # To lys var til venstre for Jupiter # Lysene er nok måner|Jupiter er den fineste planeten|Neste natt blir alt klarere # En observasjon er det du faktisk ser eller måler. Resten er forklaringer, meninger eller gjetninger. # Hva kan alle se med egne øyne? # dagb
4 # Hvordan kan reineieres kunnskap og satellitter brukes **sammen**? # Satellitten viser hvor det er is, og reineierne vet hva det betyr for reinen # Satellitten gjør at reineierne ikke trenger å kunne noe mer|Reineierne må velge bort den ene, for de kan aldri brukes sammen|Satellitten kan mate reinen når det er for mye is på bakken # To slags kunnskap kan utfylle hverandre. # Hva er hver av dem god på?
5 # Forskere sier: «Vi er ganske sikre, men vi trenger flere målinger.» Hva betyr det? # De sier ærlig hvor sikre de er # De har gjettet og vet ingenting om saken|De har gitt opp og vil ikke undersøke mer|De prøver å lure dem som leser # Å si hvor sikker man er, er en styrke. Skråsikkerhet uten bevis er et faresignal. # Er det dumt å si at man er usikker?
5 # «Forskerne tok feil før, så da kan vi ikke stole på dem nå.» Hva er det beste svaret? # Feilene ble funnet fordi forskerne kontrollerer hverandre # Det er riktig, så det er tryggest å gjette selv|Forskere har aldri tatt feil før nå|Da må vi heller tro på den som har flest følgere # Kunnskapen blir bedre når feil rettes. Det er derfor medisin og fly er tryggere i dag. # Hvem fant ut at det var feil?
5 # Birkeland laget kunstig nordlys rundt en kule i en glasskasse. Hvordan kunne han få til det i et laboratorium? # Han brukte en modell av jorda # Han hentet litt ekte nordlys i en flaske|Han brukte et stort kart over Nordpolen|Han malte grønne striper på innsiden av glasset # Kulen var magnetisk som jorda. En modell gjør det mulig å prøve noe som er for stort til å ta med inn. # Hva skulle kulen ligne på? # nlys
5 # Hva var den svake siden ved ideen til Kopernikus i 1543? # Han hadde få nye målinger som kunne overbevise andre # Han trodde at sola var mindre enn månen|Han hadde aldri sett på himmelen om natten|Han hadde kopiert den fra Galilei # Teleskopet ble ikke oppfunnet før omtrent 1608. Galileis observasjoner i 1610 og senere målinger gjorde ideen sterkere. # Hva var ikke oppfunnet ennå?
5 # McClintock fikk nobelprisen over tretti år etter oppdagelsen. Hva kan vi lære av det? # Det kan ta lang tid før en riktig idé blir godtatt # En idé er feil hvis den ikke blir godtatt med en gang|Nobelprisen gis bare til dem som er over åtti år|Mais må vokse i tretti år før man kan forske på den # Hun fortsatte å undersøke selv om få trodde på henne. Senere fant andre det samme. # Hva skjedde med ideen til Wegener?
5 # Hvilken setning viser best at kunnskap **utvikler seg**? # Nye målinger gjorde at kartet over jordas indre fikk et lag til # Jorda har alltid gått rundt sola|Mange liker å lese om forskere|Et teleskop har enten linser eller speil # I 1936 kom den indre kjernen med på kartet. Jorda var den samme, men kunnskapen vår ble større. # Hvor skjer det en forandring i det vi vet?`,
  P: `1 # Forskere kan ta feil og rette det # Forskere tar aldri feil
1 # Forskere kommer fra hele verden # Alle forskere kommer fra Europa
2 # Tradisjonell kunnskap er i bruk i dag # Tradisjonell kunnskap er bare gamle eventyr
2 # Mange oppdagelser er gjort av grupper # Alle oppdagelser er gjort av én person alene
3 # Kunnskap kan endre seg når vi får nye bevis # Det som står i en gammel bok, kan aldri bli endret
3 # Et uhell kan føre til en oppdagelse hvis noen undersøker det # Uhell i et forsøk er alltid bortkastet
4 # Andre må kunne gjenta forsøket # Et forsøk teller bare hvis ingen andre får vite om det
4 # En ny idé trenger bevis for å bli godtatt # En ny idé blir godtatt når en kjent person liker den
5 # Forskere bør si hvor sikre de er # En forsker må alltid virke helt sikker
5 # Wegener hadde rett i at kontinentene har flyttet seg # Kontinentene har alltid ligget der de ligger nå`,
  B: `1 # forsker # person som undersøker noe nøye for å finne ny kunnskap
1 # oppdagelse # noe man finner ut som ingen visste før
2 # bevis # noe som viser at en forklaring stemmer
2 # teleskop # kikkert som samler lys fra himmelen
2 # tradisjonell kunnskap # det folk har lært gjennom mange generasjoner
3 # observasjon # det du ser, hører eller måler
3 # nobelpris # pris som blant annet gis for viktige oppdagelser
3 # professor # den høyeste stillingen ved et universitet
4 # teori # forklaring som er prøvd mange ganger og støttes av mange bevis
4 # doktorgrad # stor forskeroppgave som andre forskere må godkjenne
5 # fagfellevurdering # når andre eksperter leter etter feil før noe blir trykt`,
  K: `2 # Slik ble Galilei sikker på at Jupiter har måner. # Han så små lys ved siden av Jupiter|Han tegnet hvor lysene var|Han så etter igjen neste natt|Lysene hadde byttet plass|Han forsto at de gikk rundt Jupiter
3 # Slik ble ideen til Wegener godtatt. # Han så at kystene passet sammen|Mange var uenige med ham|Havbunnen ble kartlagt|Man fant ut at det dannes ny havbunn|Ideen ble godtatt
4 # Fra gammel oppskrift til medisin. # Forskerne leste gamle oppskrifter mot feber|De valgte ut en plante|De trakk ut stoffet som virket|De testet om medisinen var trygg og virket|Medisinen ble tatt i bruk i mange land
5 # Slik blir et forskningsresultat til. # Forskeren stiller et spørsmål|Gruppen samler data|De skriver en artikkel om det de fant|Andre eksperter leter etter feil i artikkelen|Den rettede artikkelen blir trykt`,
  Y: `1 # Forskere stiller spørsmål og leter etter [bevis|premier|venner].
2 # Kunnskap som går fra generasjon til generasjon, kalles [tradisjonell|hemmelig|ny] kunnskap.
3 # Kontinentene hang en gang [sammen|på månen|i lufta], men få trodde på det før [havbunnen|månen|solsystemet] ble kartlagt.
4 # Inge Lehmann brukte bølger fra [jordskjelv|radioen|havet] til å finne jordas indre [kjerne|hav|by].
5 # Når andre får [samme|motsatt] resultat i sine forsøk, blir vi [mer|mindre] sikre på forklaringen.`,
  S: [{ n: [1, 3], sp: "Hva trodde mange før, og hva vet vi nå?", k: ["Trodde mange før", "Vet vi nå"], antall: 5, t: `0 # Sola går rundt jorda
0 # Fluelarver oppstår av seg selv i gammelt kjøtt
0 # Kontinentene har alltid ligget stille
0 # Bare mennesker lager redskaper
1 # Jorda går rundt sola
1 # Bakterier kan gjøre oss syke
1 # Jorda har en indre kjerne
1 # Jupiter har mange måner
1 # Artene har utviklet seg over lang tid` }, { n: [3, 5], sp: "Er det en **observasjon** eller en **forklaring**?", k: ["Observasjon", "Forklaring"], antall: 6, t: `0 # Lyset ved Jupiter hadde flyttet seg neste natt
0 # Det var ingen bakterier rundt muggen i skåla
0 # Sjimpansen stakk et strå ned i termittua
0 # Færre ble syke der legene vasket hendene
0 # De samme fossilene finnes i Afrika og Sør-Amerika
1 # Lysene er måner som går i bane rundt Jupiter
1 # Muggsoppen lager et stoff som dreper bakterier
1 # Kontinentene har en gang hengt sammen
1 # Håndvasken fjernet bakterier som ga sykdom
1 # Nordlyset kommer av partikler fra sola` }],
  X: [[3, 1, 5, hvemQ], [1.6, 1, 5, naarQ], [1.6, 1, 5, jupQ], [1, 2, 5, rundtQ]],
  rask: `Fant månene til Jupiter # Galilei # Darwin|Fleming|Nansen
Fant radium # Curie # Goodall|Anning|Lovelace
Oppdaget penicillin # Fleming # Newton|Wegener|Galilei
Bok om artenes utvikling # Darwin # Newton|Nansen|Hansen
Reiste med skuta Fram # Nansen # Darwin|Fleming|Newton
Flyttende kontinenter # Wegener # Curie|Galilei|Jenner
Studerte sjimpanser # Goodall # Curie|Lehmann|Bonnevie
Jordas indre kjerne # Lehmann # Anning|Goodall|Franklin
Første vaksine # Jenner # Wegener|Newton|Nansen
Malariamedisin # Tu Youyou # Lovelace|Anning|Lehmann
Plantet trær i Kenya # Maathai # Curie|Franklin|Bonnevie
Fossiler på stranda # Anning # Johnson|Lovelace|Maathai`
});
}
