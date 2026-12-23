/* Stjernereisen: naturfag, 7. trinn, første del (forske, stoffer og partikler). Resten ligger i natur-7b.js, natur-7c.js og natur-7d.js. Formatet står i OPPSKRIFT.md, og planen i plan/natur-7.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 7. trinn) ----------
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
  const W = { Q: 4.4, P: 1.5, B: 1.6, K: 1.3, Y: 1.4, S: 2, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 7, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
/* Datasett eleven skal finne sammenhengen i selv:
   { n: [fra, til], hva: "En klasse målte …", x: ["Temperatur", "°C"], y: ["Tid", "s"], xs: [tall eller navn], ys: […], sl: slingring, vis: "tabell" | "linje" | "soyler",
     q: "grad # spørsmål # svar # galt|galt # forklaring # hint", ut: true (kan få en måling som skiller seg ut), regn: false (ingen avlesning og forskjell) } */
const pent = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 2.5, 5, 10].map(q => q * p).find(q => q >= v - 1e-9); };
const enh = ([t, e]) => e ? `${t} (${e})` : t;
const punktgraf = (D, m) => {
  const Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy, X1 = Math.max(...D.xs), sx = pent(X1 / 6);
  // Ender kurven nær x-aksen, gjøres aksen lengre, så navnet på den ikke havner oppå det siste punktet
  const x1 = Math.ceil(X1 / (m[m.length - 1] < .2 * y1 ? 1 - enh(D.x).length * .023 : 1) / sx - 1e-9) * sx;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true, enhet: enh(D.y) }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] || undefined, nv = v => typeof v === "number" ? `${tall(v)}${D.x[1] ? " " + D.x[1] : ""}` : /^[\d.]+$/.test(v) ? v : `«${v}»`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (!mer.length || D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (!mer.length || n < 2 || k > .86) return { type: "tall", sp: hode + `Hvilket tall står i kolonnen **${D.y[0]}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
/* ---------- slutt på hjelperne ---------- */

/* ============================== EGEN UNDERSØKELSE ============================== */
/* Spørsmål som kan undersøkes: grad # godt spørsmål # for vagt eller en mening|… # hvorfor det gode er godt */
const SPM7 = R(`1 # Hvor mange minutter tar det før en isbit smelter i sola? # Er is mye bedre enn snø når det er sommer?|Hvorfor er det så fint med sol? # Tiden kan måles med klokke
1 # Hvilket av de tre plasterne sitter lengst på i dusjen? # Hvilket plaster er kulest?|Er plaster en god oppfinnelse? # Tiden plasteret sitter på, kan måles
1 # Hvor høyt spretter ballen når den slippes fra én meter? # Hvilken ball er morsomst?|Er baller bra? # Høyden kan måles med målebånd
1 # Hvor mange skritt går vi på en skoledag? # Er det kjedelig å gå?|Burde alle gå til skolen? # Skrittene kan telles
2 # Hvilken svamp suger opp mest vann på ti sekunder? # Hvilken svamp er best å ha på et vanlig kjøkken?|Er svamper bra for kjøkkenet? # «Mest vann» kan veies. «Best» kan bety hva som helst
2 # Vokser karsen høyere i lys enn i skap på sju dager? # Har karse det bra?|Hvordan er livet for en plante? # Høyden kan måles etter sju dager
2 # Løper vi 60 meter raskere med joggesko enn med støvler? # Er joggesko viktigere enn støvler?|Hvorfor har vi sko? # Tiden kan måles med stoppeklokke
2 # Hvor lenge brenner lysene fra de to eskene i vindstille rom? # Hvilket lys er koseligst?|Er stearinlys best om vinteren? # Tiden kan måles, og rommet er likt
3 # Synger svarttrosten tidligere på dagen i mai enn i mars? # Er svarttrosten flinkest til å synge?|Hva tenker svarttrosten på når den synger? # Klokkeslettet kan noteres hver morgen
3 # Holder drikken seg varm lenger med lokk enn uten lokk? # Er lokk noe alle burde bruke?|Hvorfor er varm drikke så godt? # Temperaturen kan måles hvert femte minutt
3 # Bærer papirbroen mer når den er brettet i trekkspill? # Er broer det viktigste vi har bygd?|Hvordan bygger man verdens beste bro? # Massen broen tåler, kan måles
3 # Finner vi flere meitemark der det ligger løv enn på plenen? # Er meitemark nyttigere enn maur?|Hva vil meitemarken helst gjøre? # Meitemarkene i like store ruter kan telles
4 # Husker 7. trinn flere ord etter ti minutters pause enn uten pause? # Er pauser bra for skolen?|Hvorfor er noen flinkere til å huske enn andre? # Antall ord kan telles, og pausen er lik for alle
4 # Bruker en LED-pære mindre energi enn en glødepære på én time? # Er LED-pærer framtida?|Er lyset fra gamle pærer finere? # Energien kan leses av på en strømmåler
4 # Hvor mye synker vannstanden i et fat på fem dager i sola og i skyggen? # Er sola sterk?|Hvor blir alt vannet i verden av? # Vannstanden kan måles med linjal hver dag
4 # Blir reaksjonstiden lengre når vi svarer på spørsmål samtidig? # Er det dumt å gjøre to ting på en gang?|Hvordan virker hjernen? # Reaksjonstiden kan måles med et enkelt fallforsøk
5 # Har elever som sykler til skolen, lavere hvilepuls enn de som blir kjørt? # Er det best for alle å sykle?|Hvorfor er noen sprekere enn andre? # Pulsen kan telles hos mange elever i hver gruppe
5 # Er det mer støv på snøen 10 meter fra veien enn 100 meter fra veien? # Er veier et problem for naturen?|Hvor kommer all forurensning fra? # Støvet i like mye snø kan smeltes ut og veies
5 # Smaker yoghurten like søt når den er farget grønn, hvis de som smaker, ikke vet hva vi tester? # Hvilken farge bør yoghurt ha?|Er grønn mat ekkel? # Alle gir poeng fra 1 til 10 etter samme skala
5 # Øker antall frø som spirer, når jorda er 20 °C i stedet for 10 °C? # Hvilken jord liker frø best?|Hva er hemmeligheten bak grønne fingre? # Spirene i hver potte kan telles`).map(([n, god, galt, hv]) => ({ n: +n, god, galt: D(galt), hv }));
const sporsmalQ = (r, n) => { const x = r.av(SPM7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: "Hvilket av disse spørsmålene kan en klasse finne svar på ved å **måle eller telle**?", svar: x.god, feil: r.trekk([...x.galt, ...r.av(SPM7.filter(y => y !== x)).galt], 3), losning: `«${x.god}» kan undersøkes. ${pkt(x.hv)} De andre spørsmålene er for vage, eller de handler om hva folk synes.`, hint: "Hvilket spørsmål gir et tall til svar?" }; };
/* Ord som må gjøres målbare: grad # vagt ord i setning # måling # galt|galt|galt */
const MAAL7 = R(`1 # hvilket håndkle som er **best** til å tørke # Hvor mange gram vann håndkleet suger opp # Hvor fin fargen på håndkleet er|Hva håndkleet kostet i butikken|Hvor mange i klassen som har et slikt håndkle
1 # hvilken plante som har det **best** # Hvor mange centimeter planten vokser på en uke # Hvor høyt planten står i hylla|Hva slags potte vi synes er penest|Hvor mye planten kostet i hagebutikken
1 # hvilken sko som er **raskest** # Tiden vi bruker på 60 meter med skoen # Hvor raskt vi får knyttet skolissene|Hvor mange par som ble solgt i fjor|Hvor kul skoen ser ut på bildet
2 # hvilken bro som er **sterkest** # Hvor mange kilogram broen tåler før den ryker # Hvor mye lim som er brukt på broen|Hvor lenge vi brukte på å bygge broen|Hvor høyt over gulvet broen står
2 # hvilket batteri som **varer lengst** # Antall timer en lik lampe lyser på batteriet # Hvor tungt batteriet er i hånda|Hvor lenge batteriet har ligget i butikken|Hvor mange volt det står på pakken
2 # hvor **ren** elva er # Hvor mange slags bunndyr vi finner i en håv # Hvor mange liter vann som renner forbi hvert minutt|Hvor kaldt det er å bade i elva|Hvor mange som går tur langs elva
3 # hvor **sliten** du blir av å gå i trapper # Hvor mye pulsen stiger fra start til topp # Hvor mange trinn det er igjen til toppen|Hvor høye trappene er i andre hus|Hvor mange som går foran deg i trappa
3 # hvilken jakke som er **varmest** # Hvor mye temperaturen synker i en varm flaske inni jakka # Hvor mange lommer og glidelåser det er på hele jakka|Hvor varmt det er ute den dagen vi tester|Hvor mye jakka koster på salg
3 # hvor **mye det støyer** i skolekantina # Antall desibel hvert femte minutt # Hvor mange stoler det er i kantina|Hvor god maten i kantina er|Hvor mange elever som liker støy
4 # om et vaskemiddel **virker** på gressflekker # Hvor stor del av flekken som er igjen etter vask # Hvor godt tøyet lukter etter vasken|Hvor mye skum det blir i maskinen|Hvor mange stjerner det har fått på nettet
4 # om skiltet får folk til å **kaste mindre mat** # Antall kilogram matavfall per dag før og etter # Hvor mange som har lagt merke til skiltet|Hvor mange som sier at de kaster lite|Hvor stort skiltet er i forhold til søppelkassa
4 # om naboene **sover dårligere** ved en travel vei # Antall ganger de våkner per natt, målt med klokke # Hvor mange av naboene som eier en egen bil selv|Hvor mye det koster å bo ved veien|Hva naboene synes om biler
5 # om det er blitt **mindre insekter** på stedet # Massen av insekter i like feller hvert år # Hvor mange som husker insekter på frontruta|Hvor mange insektarter som finnes i hele verden|Hvor mange som er redde for insekter
5 # om en ny vei gjorde det **tryggere** å sykle # Antall ulykker per 1000 sykkelturer før og etter # Antall ulykker det året veien åpnet|Hvor mange biler som kjører på veien om natta|Hvor mange som sier de liker veien
5 # om musikk gjør at vi **jobber bedre** # Antall riktige svar på like oppgaver på 15 minutter # Hvor mange av elevene som vanligvis liker musikk|Hvor høyt elevene synger med|Hvor bra elevene selv føler at de jobber`).map(([n, hva, svar, galt]) => ({ n: +n, hva, svar, galt: D(galt) }));
const maalbarQ = (r, n) => { const x = r.av(MAAL7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `Dere vil finne ut ${x.hva}. Hva bør dere måle?`, svar: x.svar, feil: x.galt, losning: `${pkt(x.svar)} Det kan telles eller måles, og det sier noe om akkurat det dere lurer på. De andre svarene sier noe om andre ting.`, hint: "Hvilken måling henger tettest sammen med ordet i fet skrift?" }; };
/* Forsøk med en feil i planen: grad # planen # feilen # galt|galt|galt # slik blir det bedre */
const FEIL7 = R(`1 # Klassen vil vite om planter vokser bedre i lys. To frø får like mye vann. Det ene er en bønne og står i sola. Det andre er en solsikke og står i skapet. # De bruker to ulike slags frø # Frøene får vann begge to|De har glemt å gi frøene navn|Det ene frøet står i sola # Bruk samme slags frø. Da er det bare lyset som er ulikt.
1 # De vil vite om tunge papirfly går lengst. Ada kaster et tungt papirfly inne. Bo kaster et lett papirfly ute i vind. De måler hvor langt flyene går. # Det ene flyet er ute i vinden # Papirflyene har ulik masse|De måler med målebånd|De bruker fly av papir # Begge flyene må kastes på samme sted. Da er det bare massen som er ulik.
1 # En klasse vil finne ut hvilken is som smelter først. De setter saftis i sola og fløteis i skyggen. # Isen står på ulike steder # De ser på når isen smelter|De tester to slags is|De bruker is rett fra fryseren # Begge må stå på samme sted og på like fat.
2 # Klassen vil vite om musikk gir bedre konsentrasjon. Gruppe A løser lette oppgaver med musikk. Gruppe B løser vanskelige oppgaver uten musikk. # Gruppene får ulike oppgaver # Gruppe B har ingen musikk|De har delt klassen i to grupper|De teller riktige svar # Gi begge gruppene de samme oppgavene. Da er det bare musikken som er ulik.
2 # Sana tester tre vaskemidler. Hun vasker én flekk med ketsjup, én med gress og én med blåbær. # Flekkene er av ulike slag # Hun tester bare tre vaskemidler|Hun vasker med vaskemiddel hver gang|Hun ser på flekken etterpå # Lag tre like flekker, og vask dem med hvert sitt middel.
2 # Emil måler hvor høyt ballen spretter. Han måler én gang for hver ball og skriver opp svaret. # Han måler bare én gang # Han bruker flere enn én ball|Han skriver opp svaret han får|Han slipper ballen ned mot gulvet # Mål minst tre ganger for hver ball, og regn ut gjennomsnittet.
3 # Klassen gir plante A gjødsel. Den vokser 12 cm. «Gjødsel virker!» sier de. De har ingen annen plante. # De mangler en plante uten gjødsel å sammenligne med # De målte planten i centimeter i stedet for meter|De burde gitt planten dobbelt så mye gjødsel|Planten skulle ha vokst mye mer enn 12 cm # De trenger en **kontroll**: en lik plante uten gjødsel. Kanskje den også vokser 12 cm.
3 # Leo spør de fem vennene sine på fotballaget om hva elever på skolen liker best å gjøre i friminuttet. # Han har spurt altfor få, og de ligner på hverandre # Han burde ha spurt lærerne på skolen i stedet|Man kan ikke undersøke hva folk liker best|Han burde ha spurt etter friminuttet # Spør mange elever fra alle trinn, trukket ut tilfeldig.
3 # Mia tester om en sjokolade smaker bedre enn en annen. Hun forteller alle hvilken som er dyrest før de smaker. # De som smaker, vet for mye på forhånd # Hun burde ikke bruke sjokolade i forsøk|Hun tester to slags sjokolade på en gang|Smak kan man aldri spørre om # Gjør en **blindtest**: Ingen får vite hvilken sjokolade som er hvilken.
4 # Vekta viser 4 gram før noe er lagt på. Klassen veier ti ting og skriver ned tallene. # Alle målingene blir 4 gram for høye # Målingene blir helt tilfeldige og ulike|Det går bra, for de veier ti ting|Bare den første målingen blir feil # Dette er en skjev feil. Den blir ikke borte om de måler flere ganger. Nullstill vekta først.
4 # Nor måler temperaturen ute hver dag klokka åtte. Termometeret henger på en sørvegg i sola. # Sola varmer termometeret, så det viser for mye # Han burde måle på et nytt sted hver dag|Klokka åtte er for tidlig til å måle|Temperaturen ute kan ikke måles nøyaktig # Heng termometeret i skyggen og med luft rundt. Ellers måler han varmen i solsteiken, ikke i lufta.
4 # Klassen teller fugler ved fuglebrettet i september. I januar legger de ut mat og teller igjen. Det er flere fugler i januar. «Fuglene er blitt flere i Norge», sier de. # Maten lokker fuglene til akkurat dette stedet # Man skal aldri telle fugler om vinteren|Det er umulig å telle ville fugler|De burde ha talt fuglene i juni også # De må telle på samme måte begge ganger, og et fuglebrett sier lite om hele Norge.
5 # Et firma tester energidrikken sin. Folk løper først uten drikken. Etter to uker med trening får de drikken og løper igjen. De løper fortere. # Treningen kan være grunnen, ikke drikken # De burde ha løpt med drikken i hånda|Man løper alltid fortere andre gang|To uker er for lite til å bli tørst # To ting ble endret: drikken og treningen. En gruppe som bare trente, hadde vist forskjellen.
5 # Forskere vil vite om elever leser mer enn før. De spør på biblioteket klokka fire. Ni av ti sier at de leser hver dag. # De på biblioteket leser nok mer enn andre # Ni av ti er for få til å si noe om lesing|Elever vet ikke selv hvor mye de leser|Klokka fire er alle hjemme og leser # Utvalget er skjevt. De må spørre elever fra alle slags steder, valgt ut tilfeldig.
5 # Klassen lurer på om kaffegrut skremmer snegler. De legger grut rundt salaten i en uke med tørke. Det kommer ingen snegler. # Sneglene kan ha blitt borte på grunn av tørken # Snegler liker egentlig lukta av kaffe best|De burde ha brukt fersk kaffe i stedet|Salat er feil plante å teste snegler på # De trengte et bed uten grut samme uke. Kom det ingen snegler dit heller, var det nok tørken.`).map(([n, plan, svar, galt, bedre]) => ({ n: +n, plan, svar, galt: D(galt), bedre }));
const planfeilQ = (r, n) => { const x = r.av(FEIL7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `Les om undersøkelsen:\n\n*${x.plan}*\n\nHva er den største feilen?`, svar: x.svar, feil: x.galt, losning: `**${pkt(x.svar)}** ${x.bedre}`, hint: "Hva kan ha gitt resultatet, uten at det var dette de ville undersøke?" }; };
// Gjennomsnitt av målinger, også med en måling som skiller seg ut
const snittQ = (r, n) => {
  const [hva, enhet, a, b] = r.av([["Ballen spretter så høyt", "cm", 40, 90], ["Tiden papirflyet er i lufta", "s", 2, 9], ["Planten har vokst", "mm", 10, 60], ["Svampen suger opp", "g", 20, 80], ["Pulsen etter ti spensthopp", "slag i minuttet", 90, 140], ["Bilen ruller ut på gulvet", "cm", 60, 180]]), k = n < 3 ? 3 : r.av([3, 4, 5]), s = r.hel(a, b), avv = Array.from({ length: k - 1 }, () => r.hel(-Math.max(1, Math.round((b - a) / 12)), Math.max(1, Math.round((b - a) / 12)))), siste = -avv.reduce((x, y) => x + y, 0), m = r.bland([...avv, siste].map(v => s + v));
  if (Math.min(...m) < 1) return snittQ(r, n); const sum = m.reduce((x, y) => x + y, 0), en = n > 3 && r.sjanse(.6), uv = s + (r.sjanse(.5) && s > (b - a) * .7 ? -1 : 1) * Math.round((b - a) * .8);
  if (en && uv > 0 && !m.includes(uv)) { const alle = r.bland([...m, uv]); return { type: "tall", sp: `${hva} (${enhet}):\n\n${alle.map(v => tall(v)).join(" · ")}\n\nI én av målingene gikk noe galt. Klassen vet hvilken og tar den ikke med. Hva blir gjennomsnittet av de andre?`, svar: s, enhet, losning: `Målingen ${tall(uv)} er langt fra de andre. De andre er ${og(m.map(v => tall(v)))}. $(${m.map(v => tall(v)).join("+")}):${k}=${tall(sum)}:${k}=${tall(s)}$. De må fortelle i rapporten at de strøk en måling, og hvorfor.`, hint: "Finn målingen som er helt annerledes. Legg sammen resten, og del på hvor mange de er." }; }
  return { type: "tall", sp: `${hva} (${enhet}):\n\n${m.map(v => tall(v)).join(" · ")}\n\nHva er **gjennomsnittet**?`, svar: s, enhet, losning: `Legg sammen, og del på antall målinger: $(${m.map(v => tall(v)).join("+")}):${k}=${tall(sum)}:${k}=${tall(s)}$.`, hint: `Legg sammen alle tallene, og del på ${k}.` };
};
/* Hva slags diagram passer? */
const DIAG7 = R(`soyler # Hvor mange elever som har hund, katt, fisk eller hamster
soyler # Hvor mye vann fire ulike svamper suger opp
soyler # Hvor mange bunndyr det er i tre ulike bekker
soyler # Hvor lenge fem ulike lekebiler ruller
soyler # Hvor mye matavfall 5., 6. og 7. trinn kaster på en uke
soyler # Hvor høyt tre slags baller spretter
linje # Hvordan temperaturen ute forandrer seg gjennom et døgn
linje # Hvor høy bønneplanten er dag for dag i tre uker
linje # Hvordan pulsen synker minutt for minutt etter løpingen
linje # Hvordan suppa kjøles ned i løpet av en time
linje # Hvor dyp snøen er hver uke fra desember til april
linje # Hvordan vannstanden i elva endrer seg gjennom året
sektor # Hvor stor del av strømmen hjemme som går til varme, lys og alt annet
sektor # Hvor stor del av søppelet som er mat, papir, plast og rest
sektor # Hvordan de 24 timene i døgnet ditt er delt mellom søvn, skole og fritid
sektor # Hvor stor del av jorda som er dekket av hav og av land`);
const DNAVN = { soyler: "søylediagram", linje: "linjediagram", sektor: "sektordiagram" }, DHV = { soyler: "Et **søylediagram** passer når vi sammenligner ulike ting.", linje: "Et **linjediagram** passer når vi viser hvordan noe **forandrer seg** over tid.", sektor: "Et **sektordiagram** passer når vi viser hvordan **en hel** er delt i biter." };
const diagramQ = (r, n) => { const [k, t] = r.av(DIAG7.filter(x => n > 1 || x[0] !== "sektor")); return { type: "valg", sp: `Hvilket diagram passer best til dette?\n\n{lilla:${t}}`, valg: ["søylediagram", "linjediagram", ...(n > 1 ? ["sektordiagram"] : [])].concat(n > 1 ? [] : ["Ingen av dem kan brukes"]), svar: DNAVN[k], losning: DHV[k], hint: "Skal du sammenligne ulike ting, følge noe over tid, eller vise deler av en hel?" }; };
// Modellen med bremselengden: eleven gjør målingene selv
const bremsQ = (r, n) => {
  const V = SIM.bremselengde.verdi, fore = r.av(["torr", "vaat", "sno"]), fn = { torr: "tørr asfalt", vaat: "våt asfalt", sno: "snø" }[fore];
  if (n > 2 && r.sjanse(.45)) { const v = r.av([20, 30, 40, 50]), x = r.av([["dobbelt så stor", 2], ["tre ganger så stor", 3]].filter(q => v * q[1] <= 110)), b1 = V({ v, tr: 1, u: fore }).brems, b2 = V({ v: v * x[1], tr: 1, u: fore }).brems; return { type: "valg", sp: `På ${fn} målte modellen en bremselengde på ${tall(b1, 0)} m ved ${v} km/h. Så ble farten ${x[0]}: ${v * x[1]} km/h. Hva skjer med bremselengden?`, svar: x[1] === 2 ? "Den blir omtrent fire ganger så lang" : "Den blir omtrent ni ganger så lang", feil: [`Den blir ${x[0].replace("stor", "lang")}`, "Den er like lang som før", x[1] === 2 ? "Den blir omtrent halvparten så lang" : "Den blir omtrent fire ganger så lang"], hvis: { [`Den blir ${x[0].replace("stor", "lang")}`]: "Det er lett å tro. Men prøv i modellen: Bremselengden øker mye mer enn farten." }, losning: `Modellen viser ${tall(b2, 0)} m. $${tall(b1, 0)}\\cdot${x[1] ** 2}$ er omtrent ${tall(b2, 0)}. Når farten blir ${x[1] === 2 ? "to" : "tre"} ganger så stor, blir bremselengden ${x[1]} · ${x[1]} = ${x[1] ** 2} ganger så lang.`, hint: "Bremselengden øker mye raskere enn farten." }; }
  const v = r.av([40, 50, 60, 70, 80, 90]), st = V({ v, tr: 1, u: fore }).stopp, ned = V({ v: v - 10, tr: 1, u: fore }).stopp, opp = V({ v: v + 10, tr: 1, u: fore }).stopp, lo = Math.floor((st + ned) / 2) + 1, hi = Math.ceil((st + opp) / 2) - 1;
  return { type: "sim", sp: `Gjør en måling: Endre **bare farten**, og finn farten som gir en **stopplengde** mellom ${lo} og ${hi} meter på ${fn}.`, sim: "bremselengde", start: { v: r.av([20, 30, 100, 110]), tr: 1, u: fore }, vis: ["v"], maal: { stopp: [lo, hi] }, riktige: { v }, losning: `Med ${v} km/h blir stopplengden omtrent ${tall(st, 0)} m. Stopplengden er reaksjonslengden pluss bremselengden.`, hint: "Flytt ett hakk om gangen, og les av stopplengden." };
};
const D7U = [
  { n: [1, 3], hva: "En klasse helte vann på fire slags papir og veide hvor mye hvert papir sugde opp.", x: ["Papir", ""], y: ["Vann", "g"], xs: ["tørkepapir", "serviett", "avis", "matpapir"], ys: [32, 18, 11, 2], sl: 1, vis: "soyler", q: `1 # Hvilket papir sugde opp mest vann? # tørkepapir # serviett|avis|matpapir # Den høyeste søylen viser mest vann. # Finn den høyeste søylen.
2 # Hva kan de si ut fra målingene? # Av disse fire sugde tørkepapiret opp mest # Tørkepapir er det beste papiret i verden|Matpapir er ubrukelig til alt|Alle slags papir suger opp like mye # De kan bare si noe om de papirene de testet, og bare om hvor mye vann de sugde opp. # Si ikke mer enn målingene viser.
3 # Matpapiret sugde nesten ikke opp noe. Hvorfor er det likevel nyttig? # Det holder på fuktighet, så matpakka ikke lekker # Det er tynnere og billigere enn alle andre slags papir|Det er tyngst når det er tørt|Det suger opp mest hvis vi venter # En egenskap er ikke god eller dårlig i seg selv. Det kommer an på hva vi skal bruke stoffet til. # Hva skal matpapir brukes til?` },
  { n: [1, 5], ut: true, hva: "Noen elever målte hvor høyt en ball spratt når de slapp den fra ulike høyder.", x: ["Slippes fra", "cm"], y: ["Sprett", "cm"], xs: [50, 100, 150, 200], ys: [33, 66, 98, 131], sl: 2, vis: "tabell", q: `2 # Hvilket mønster ser du? # Jo høyere slipp, desto høyere sprett # Jo høyere slipp, desto lavere sprett|Ballen spretter like høyt uansett|Ballen spretter høyere enn der den slippes fra # Når slipphøyden øker, øker spretten også. # Les tallene nedover i begge kolonnene.
3 # Omtrent hvor høyt vil ballen sprette hvis de slipper den fra 125 cm? # omtrent 82 cm # omtrent 50 cm|omtrent 125 cm|omtrent 160 cm # 125 ligger midt mellom 100 og 150. Da ligger spretten midt mellom målingene for dem. # 125 ligger mellom to av målingene.
4 # Hvor stor del av slipphøyden spretter ballen? # omtrent to tredeler # omtrent halvparten|omtrent en firedel|hele høyden # Fra 150 cm spretter den rundt 98 cm, og to tredeler av 150 er 100. Slik er det for alle målingene. # Prøv med 150 cm. Hvor mye er en tredel?
5 # Kan de være sikre på at mønsteret også gjelder fra 20 meter? # Nei, for lufta bremser mer når farten blir stor # Ja, et mønster gjelder alltid videre|Ja, for de har målt fire ganger|Nei, for baller spretter ikke ute # Det er trygt å gjette **mellom** målingene. Langt utenfor kan noe nytt få betydning, som luftmotstand. # Er 20 meter innenfor eller langt utenfor det de har målt?` },
  { n: [2, 5], ut: true, hva: "En klasse målte temperaturen i to like kopper med varmt vann. Tabellen viser koppen med lokk.", x: ["Tid", "min"], y: ["Temperatur", "°C"], xs: [0, 5, 10, 15, 20], ys: [80, 74, 69, 65, 62], sl: .4, vis: "linje", q: `2 # Hva viser grafen? # Vannet kjøles ned, fortest i starten # Vannet kjøles ned like mye hele tiden|Vannet blir varmere etter 10 minutter|Vannet har samme temperatur hele tiden # Grafen er brattest i starten. Da er forskjellen mellom vannet og rommet størst. # Hvor er grafen brattest?
3 # Hva må de også ha for å finne ut om **lokket** hjelper? # Målinger fra koppen uten lokk # Målinger med dobbelt så mye vann|En kopp med kaldt vann og lokk|Et termometer til i samme kopp # De må sammenligne med en lik kopp uten lokk. Den er kontrollen. # Hva skal de sammenligne med?
4 # Etter lang tid flater grafen ut. Hvilken temperatur nærmer den seg? # Temperaturen i rommet # 0 °C, der vann fryser|37 °C, som i kroppen|100 °C, der vann koker # Vannet kan ikke bli kaldere enn rommet rundt. Når temperaturen er lik, slutter den å synke. # Hvor kald kan koppen bli når den bare står på bordet?
5 # Mellom 0 og 5 minutter sank det cirka 6 grader, og mellom 15 og 20 minutter cirka 3. Hva er den beste forklaringen? # Forskjellen til romtemperaturen er blitt mindre # Vannet er i ferd med å fryse til is|Termometeret er slitent etter så lang tid|Lokket virker bedre etter en stund # Jo større forskjell mellom vannet og rommet, desto fortere går varmen ut. # Hva er annerledes med vannet etter 15 minutter?` },
  { n: [3, 5], hva: "To grupper målte hvor lenge en såpeboble varte, fem ganger hver. Tabellen viser gruppe A.", x: ["Måling", ""], y: ["Tid", "s"], xs: ["A1", "A2", "A3", "A4", "A5"], ys: [12, 13, 12, 11, 12], vis: "tabell", regn: false, q: `3 # Gruppe B fikk 4, 21, 9, 17 og 9 sekunder. Begge har snitt 12 s. Hvem har de **sikreste** målingene? # Gruppe A, for tallene ligger tett # Gruppe B, for de har den lengste tiden|Begge er like sikre, for snittet er likt|Gruppe B, for tallene er mer ulike # Når målingene ligger tett, kan vi stole mer på snittet. Er de spredt, bør vi måle flere ganger. # Se på hvor like tallene er.
4 # Gruppe B fikk 4, 21, 9, 17 og 9 sekunder, også med snitt 12 s. Hva bør gruppe B gjøre? # Måle flere ganger og passe på at alt er likt # Stryke alle tallene som ikke er 12, og beholde resten|Skrive av tallene til gruppe A|Gi opp, for bobler kan ikke måles # Stor spredning betyr at noe varierer: størrelsen på boblen, trekk i rommet eller når de starter klokka. # Hva kan ha vært ulikt fra gang til gang?
5 # Klokka til gruppe A starter alltid ett sekund for sent. Hva hjelper mot den feilen? # Å rette på klokka eller legge til ett sekund # Å måle hundre ganger til|Å regne ut gjennomsnittet på nytt|Å bruke større bobler # Feilen er lik hver gang. Den blir ikke borte i snittet, samme hvor mange ganger de måler. # Er feilen tilfeldig, eller er den lik hver gang?` },
  { n: [3, 5], ut: true, hva: "Elevene lot en lekebil trille ned en rampe og målte tiden på to meter gulv.", x: ["Rampe", "cm"], y: ["Tid", "s"], xs: [5, 10, 20, 40], ys: [3.6, 2.5, 1.8, 1.3], sl: .05, vis: "linje", q: `3 # Hva skjer med tiden når rampen blir høyere? # Den blir kortere, for bilen får større fart # Den blir lengre, for bilen er høyere oppe|Den er lik, for gulvet er like langt|Den blir først kortere og så lengre # Høyere rampe gir større fart, og da tar to meter kortere tid. # Kort tid betyr stor fart.
4 # Fra 5 til 10 cm sank tiden med rundt 1 sekund. Fra 20 til 40 cm sank den med 0,5 s. Hva sier det? # Hver ekstra centimeter betyr mest når rampen er lav # Målingene må være feil, for tallene er ulike|Bilen stopper hvis rampen blir enda høyere|Høyden på rampen har ingen betydning # Kurven flater ut. Det er vanlig i naturen at virkningen blir mindre og mindre. # Se hvor grafen er brattest.
5 # Hvilken variabel må de passe spesielt godt på å holde lik? # Hvor på rampen bilen slippes # Hvem som skriver i tabellen|Hvilken farge bilen har|Hvor mange som ser på # Slippes bilen fra midten den ene gangen og fra toppen den andre, endres farten uten at rampen er endret. # Hva kan endre farten uten at rampen er endret?` }
];
Object.assign(FIG, {
  plan7: () => F.flyt(["Et spørsmål som kan måles", "Hypotese med «fordi»", "Plan: endre én ting", "Mål flere ganger", "Tabell og diagram", "Konklusjon og feilkilder"], { farger: ["bla", "lilla", "oransje", "gronn", "turkis", "rod"] }),
  vagt: () => F.tabell([["Vagt", "Kan måles"], ["Hvilket papir er best?", "Hvilket papir suger opp mest vann på 10 sekunder?"], ["Har planten det bra?", "Hvor mye vokser planten på en uke?"], ["Er jakka varm?", "Hvor mye synker temperaturen inni jakka på en time?"]]),
  tremaal: () => F.tabell([["Papir", "1", "2", "3", "Snitt"], ["A", "31 g", "33 g", "32 g", "32 g"], ["B", "18 g", "26 g", "19 g", "21 g"]]),
  dart: () => F.bilde("usikkerhet", { utforsk: { begge: ["Spredt lite, midt i blinken", "Slik vil vi ha det: Målingene er like, og de er riktige."], noy: ["Tilfeldige feil", "Målingene spriker rundt midten. Mål mange ganger, og regn ut snittet."], pres: ["Skjev feil", "Målingene er like, men alle er feil på samme måte. Å måle på nytt hjelper ikke. Sjekk utstyret!"], ingen: ["Begge deler", "Målingene spriker, og de er skjeve også. Her må hele planen sjekkes."] } }),
  skjevt: () => F.bilde("usikkerhet", { utsnitt: [0, 180, 190, 180], maks: 200, alt: "En blink der alle treffene ligger tett sammen, men langt fra midten" }),
  spredt: () => F.bilde("usikkerhet", { utsnitt: [190, 0, 190, 172], maks: 200, alt: "En blink der treffene ligger spredt rundt midten" }),
  todiagram: () => rad([[F.soyler([["avis", 11], ["serviett", 18], ["tørkepapir", 32]], { b: 260, h: 170, over: true }), "søyler: sammenligne ting"], [F.utvikling([[1, 2], [2, 3], [3, 6], [4, 10], [5, 13]], { enhet: "cm", b: 260, h: 170 }), "linje: følge noe over tid"]], 165)
});
lag({
  id: "nf7-undersokelse", kap: "Tenke som en forsker", navn: "Din egen undersøkelse", ikon: "🧪", om: "Fra et spørsmål du lurer på, til et svar du kan stole på.",
  forklar: () => [
    { t: "«Dette tørkepapiret er **best**!» står det på pakken. Er det sant? Det kan du finne ut selv. Men først må du bestemme hva «best» betyr. Suger det opp mest? Er det sterkest? Billigst? I dette oppdraget lager du en undersøkelse fra start til slutt.", f: FIG.plan7() },
    { t: "Et godt spørsmål kan besvares ved å **telle eller måle**. Ord som «best», «bra» og «fin» må du bytte ut med noe du kan måle. Se hvordan vage spørsmål blir gode:", f: FIG.vagt() },
    { t: "Så lager du planen. Du **endrer** én ting, **måler** én ting og holder **resten likt**. Vil du vite om noe virker, trenger du også en **kontroll**: noe helt likt som *ikke* får behandlingen. Vokser planten uten gjødsel like mye, var det ikke gjødselen som hjalp.", f: F.tabell([["", "Plante A", "Kontroll"], ["Gjødsel", "ja", "**nei**"], ["Vann og lys", "likt", "likt"], ["Vokste", "12 cm", "11 cm"]]) },
    { t: "Mål **flere ganger**. Se på papir B: 18, 26 og 19 gram. De tre tallene **spriker**. Da er du mindre sikker enn for papir A, der tallene ligger tett. Spriker det mye, måler du flere ganger og ser etter hva som er ulikt fra gang til gang.", f: FIG.tremaal() },
    { t: "Det finnes to slags feil. Trykk på blinkene! **Tilfeldige feil** spriker til alle kanter. Mot dem hjelper det å måle mange ganger. **Skjeve feil** drar alle målingene samme vei, som en vekt som viser 4 gram for mye. Da hjelper det ikke å måle mer. Du må rette på utstyret.", f: FIG.dart() },
    { t: "Prøv å være forsker! Endre **bare farten**, og skriv ned **bremselengden** ved 30, 60 og 90 km/h (kilometer i timen). Du tror kanskje at dobbelt så stor fart gir dobbelt så lang bremselengde. Stemmer det?", f: F.sim("bremselengde", { v: 30, tr: 1, u: "torr" }, { vis: ["v"] }) },
    { t: "Dobbel fart ga **fire** ganger så lang bremselengde, ikke to. Slike mønstre ser du best i en tabell eller et diagram. Bruk **søyler** når du sammenligner ulike ting, og **linje** når noe forandrer seg over tid.", f: FIG.todiagram() },
    { t: "Til slutt trekker du en **konklusjon**. Si ikke mer enn målingene viser. «Av de tre papirene vi testet, sugde A mest» er bra. «A er verdens beste papir» er for mye. Fortell også hva som kan ha gått galt.\n\n**Husk:** målbart spørsmål, én endring, en kontroll, flere målinger, riktig diagram og en ærlig konklusjon." }
  ],
  Q: `1 # Hvorfor er «Hvilken ball er best?» et dårlig spørsmål å undersøke? # «Best» kan bety mange ulike ting # Det er ulovlig å teste baller på skolen|Ingen vet hva en ball er laget av|Spørsmålet er altfor langt og vanskelig # Best til hva? Å sprette, å kaste eller å se på? Bytt ut ordet med noe som kan måles. # Prøv å svare på hva «best» betyr.
1 # Hva bør du gjøre **før** du begynner å måle? # Lage en plan for hva du skal endre og måle # Bestemme hva resultatet skal bli til slutt|Skrive konklusjonen, så er det gjort|Tegne ferdig diagrammet med alle søylene og tallene # Med en plan blir målingene like hver gang. Resultatet får du først når du har målt.
1 # Hva er en **kontroll** i et forsøk? # Noe likt som ikke får behandlingen # En voksen som passer på at alt går bra|En prøve på slutten av hele forsøket|En knapp som stopper forsøket # Kontrollen viser hva som skjer **uten** det du tester. Da har du noe å sammenligne med. # Du trenger noe å sammenligne med.
1 # Hvorfor måler vi samme ting flere ganger? # Da betyr ett uhell mindre for resultatet # Da blir tallene mye større enn før|Da slipper vi å lage en tabell|Da blir alle målingene helt like # En enkelt måling kan bli feil. Med flere målinger ser vi hva som er vanlig.
2 # Alle målingene dine er nesten like. Hva sier det? # Målingene spriker lite # Målingene er helt sikkert riktige~Nei. Hvis vekta er feil innstilt, blir alle målingene like feil.|Du har skrevet av de samme tallene|Du trenger ikke lage noen konklusjon # Liten spredning er bra, men sjekk at utstyret ikke er skjevt.
2 # Hva hjelper mot **tilfeldige** feil? # Å måle mange ganger og regne ut snittet # Å velge den målingen du liker best|Å måle bare én gang, men svært fort|Å bytte ut spørsmålet med et nytt # De tilfeldige feilene går både opp og ned. I snittet jevner de seg ut. # Tilfeldige feil går begge veier.
2 # Hvilken setning er en **konklusjon**? # Målingene viser at svamp A sugde opp mest # Jeg tror at svamp A suger mest, fordi den er tykk~Det er en hypotese.|Hvilken svamp suger opp mest vann?~Det er spørsmålet.|Vi legger svampene i vann i ti sekunder~Det er planen. # Konklusjonen svarer på spørsmålet ut fra målingene. # Hva sier du helt til slutt?
2 # Du skal måle 20 mL vann. Hva bør du bruke? # Målesylinder med strek for hver milliliter # En bøtte med strek for hver liter|En kjøkkenvekt som veier hele kilogram|Et øyemål, for det er bare litt vann # Velg utstyr som er nøyaktig nok til det du skal måle. # Hvilket utstyr har strekene tettest?
3 # Vekta viser 5 gram når den er tom. Du veier ti epler. Hva skjer? # Alle eplene ser ut til å veie 5 gram for mye # Noen epler blir for tunge og noen for lette|Feilen forsvinner når du har veid alle ti|Bare det siste eplet får feil masse # Dette er en **skjev feil**. Den er lik hver gang, og den blir ikke borte i snittet. # Blir feilen lik hver gang, eller ulik?
3 # Hva er en **blindtest**? # En test der deltakerne ikke vet hva de får # En test der alle har bind for øynene hele tiden|En test der ingen skriver ned resultatet|En test der forskeren gjetter på svaret # Forventninger kan lure oss. Står det «dyrest» på flaska, synes mange at innholdet smaker bedre. # Hva kan påvirke det folk mener om smaken?
3 # Hvorfor er det bedre å spørre 200 elever enn 5? # Ett uvanlig svar betyr mindre når det er mange # 200 elever svarer alltid helt likt på alle spørsmål|5 elever har ikke lov til å svare|Da slipper vi å regne ut prosent # Med få svar kan tilfeldigheter bestemme. Med mange svar får vi et bedre bilde av alle.
3 # Fiona finner ut at hypotesen hennes var feil. Hva bør hun gjøre? # Skrive hva målingene viste, og hva hun lærte # Endre målingene så de passer med hypotesen|Kaste arket og late som hun aldri har målt noe som helst|Bytte hypotesen og si at hun visste det # Et ærlig resultat er alltid verdifullt. Nå vet hun noe hun ikke visste før.
3 # Hva er forskjellen på et **resultat** og en **konklusjon**? # Resultatet er målingene, konklusjonen er hva de betyr # Resultatet er det vi tror før vi begynner å måle|Konklusjonen kommer først, resultatet til slutt|Det er to ord for akkurat det samme # Resultat: «Papir A sugde opp 32 g.» Konklusjon: «Papir A sugde best av de tre vi testet.»
4 # To klasser gjør samme forsøk og får ulike svar. Hva er lurt å gjøre først? # Sammenligne framgangsmåtene, steg for steg # La den største klassen bestemme hva som er riktig|Ta gjennomsnittet og ikke lure mer på det|Si at naturfag ikke kan gi sikre svar # Kanskje noe var ulikt: utstyret, temperaturen eller måten de målte på. Slik finner forskere også ut av det.
4 # Hvorfor skriver forskere så nøyaktig hva de gjorde? # Så andre kan gjøre det samme og sjekke svaret # Så rapporten blir lang nok til å bli lest|Så ingen andre kan bruke oppskriften deres|Så de slipper å forklare resultatet # Et resultat er mer til å stole på når flere har gjort forsøket og fått det samme.
4 # Du vil vite om fisken i vannet er sunn. Du får målt tre fisker fra én bukt. Hva er problemet? # De tre trenger ikke ligne på resten av fisken # Fisk kan aldri undersøkes i naturen|Tre er et oddetall, så snittet blir galt|Fiskene i en bukt er alltid syke # Utvalget er lite og fra ett sted. Ta prøver flere steder og av mange fisker.
4 # Hva er den beste grunnen til å ha **mange** planter i hver gruppe, ikke bare én? # Én plante kan være uvanlig sterk eller svak # Planter vokser fortere når de er flere sammen|Da trenger du ikke måle høyden på dem|Da får kontrollen mindre vann enn de andre # Planter er forskjellige, akkurat som mennesker. Med mange i hver gruppe jevner det seg ut.
5 # Klassen finner at planter med musikk vokste 1 mm mer enn de uten. Målingene spriker med 8 mm. Hva bør de si? # Forskjellen er for liten til at vi kan si noe sikkert # Musikk får planter til å vokse bedre, det er bevist|Planter hater musikk, ellers hadde forskjellen vært større|Millimeter er for lite til å måle planter med # Når spredningen er mye større enn forskjellen, kan den være tilfeldig. Flere planter ville gitt et sikrere svar. # Sammenlign 1 mm med 8 mm.
5 # Du tester om et mygghjelpemiddel virker. Du får null stikk på hytta. Hva mangler? # En kveld uten middelet, med like mye mygg # Et bilde av myggen som ikke stakk deg|Et middel til, så du kan bruke begge samtidig|En lengre hyttetur på et annet sted # Kanskje det ikke var mygg den kvelden. Uten kontroll vet du ikke. # Hva skulle du ha sammenlignet med?
5 # Hvorfor lar forskere ofte en datamaskin trekke ut hvem som havner i hver gruppe? # Så gruppene ikke blir ulike fra starten av # Så forsøket blir raskere ferdig enn ellers|Så forskeren selv kan velge de beste til én gruppe|Så ingen får vite at det er et forsøk # Velger folk selv, kan de ivrigste havne i samme gruppe. Tilfeldig trekning gjør gruppene like.
5 # En gruppe strøk alle målingene som ikke passet med hypotesen. Hva er galt med det? # De skjuler nettopp det som kunne vist at de tok feil # Ingenting, for hypotesen er alltid det viktigste|De burde ha strøket hypotesen og beholdt spørsmålet|Man skal stryke halvparten av målingene, ikke alle # Det er juks, også når det gjøres uten å tenke over det. En måling strykes bare hvis man vet at noe gikk galt, og da forteller man om det.`,
  P: `1 # Et godt spørsmål kan besvares med telling eller måling. # Et godt spørsmål handler om hva du synes er finest.
1 # Kontrollen får ikke det du tester. # Kontrollen får dobbelt så mye av det du tester.
2 # Tilfeldige feil spriker til begge sider. # Tilfeldige feil gjør alltid målingene for høye.
2 # Å måle flere ganger gir et sikrere gjennomsnitt. # Å måle flere ganger gir et dårligere gjennomsnitt.
2 # Hypotesen kan være feil uten at forsøket er mislykket. # Et forsøk er mislykket når hypotesen er feil.
3 # En skjev feil blir ikke borte om du måler mange ganger. # En skjev feil blir borte om du måler mange ganger.
3 # Konklusjonen kan bare si noe om det du har undersøkt. # Konklusjonen gjelder for alt i hele verden.
4 # Forskere beskriver metoden, så andre kan gjenta forsøket. # Forskere holder metoden hemmelig, så ingen kan gjenta forsøket.
4 # En blindtest hindrer at forventninger påvirker svarene. # I en blindtest får alle vite hva de skal svare.
5 # Et stort, tilfeldig utvalg sier mer enn et lite fra ett sted. # Et lite utvalg fra ett sted sier like mye som et stort og tilfeldig.
5 # Målinger strykes bare når vi vet at noe gikk galt, og da sier vi fra. # Målinger strykes når de ikke passer med hypotesen.`,
  B: `1 # hypotese # det du tror, og hvorfor
1 # variabel # noe som kan være ulikt i et forsøk
1 # resultat # tallene og observasjonene du får
2 # konklusjon # hva målingene betyr
2 # kontroll # noe likt som ikke får det du tester
2 # gjennomsnitt # summen av målingene delt på antallet
3 # feilkilde # noe som kan gjøre målingene gale
3 # blindtest # en test der deltakerne ikke vet hva de får
3 # utvalg # de du undersøker, når du ikke kan undersøke alle
4 # skjev feil # en feil som drar alle målingene samme vei
4 # tilfeldig feil # en feil som blir ulik fra gang til gang
4 # spredning # hvor mye målingene spriker`,
  K: `1 # Sett undersøkelsen i riktig rekkefølge. # Lag et spørsmål|Lag en hypotese|Gjør målingene|Trekk en konklusjon # Hypotesen kommer før målingene, og konklusjonen helt til slutt.
2 # Klassen undersøker svamper. Hva skjer først, og hva skjer sist? # Vei de tørre svampene|Legg svampene i vann i ti sekunder|Vei de våte svampene|Regn ut hvor mye vann de sugde opp # De må vite hva svampen veide tørr for å finne ut hvor mye vann som kom til.
3 # Sett stegene i riktig rekkefølge. # Gjør spørsmålet målbart|Bestem hva som skal være likt|Mål tre ganger for hver utgave|Regn ut gjennomsnittene|Lag et diagram|Svar på spørsmålet # Først planen, så målingene, så regningen og til slutt svaret.
4 # Klassen tror at vekta er skjev. Hva er en lur rekkefølge? # Se hva den tomme vekta viser|Nullstill vekta|Vei noe du vet massen til|Vei tingene på nytt # Test vekta med noe kjent før du stoler på den, for eksempel en full kartong melk på 1 liter, som veier litt over 1 kg.
5 # Forskere tester et nytt fuglefrø. Hva er en god rekkefølge? # Tell hvor mange fugler som kommer uten det nye frøet|Heng opp to like brett, ett med nytt og ett med gammelt frø|Tell fuglene på begge brettene i to uker|Bytt plass på frøene og tell i to uker til|Sammenlign tallene # Når frøene bytter plass, ser de om det var plassen eller frøet som lokket.`,
  Y: `1 # Et godt spørsmål kan besvares ved å [måle|gjette|drømme] eller telle. Før du måler, lager du en [hypotese|konklusjon|rapport].
2 # En [kontroll|konklusjon|feilkilde] er helt lik de andre, men får ikke det du [tester|liker|gjemmer].
2 # Når målingene spriker mye, bør du måle [flere|færre] ganger. Da blir [gjennomsnittet|spørsmålet|utstyret] sikrere.
3 # Vekta viser 5 gram når den er tom. Det er en [skjev|tilfeldig] feil. Den forsvinner [ikke|alltid|nesten] om du veier mange ganger.
3 # Vil du vise hvordan noe forandrer seg over tid, passer et [linjediagram|søylediagram|sektordiagram]. Skal du sammenligne ulike ting, passer et [søylediagram|linjediagram|sektordiagram].
4 # I en [blindtest|værmelding|kontroll] vet ikke deltakerne hva de får. Da blir de ikke påvirket av det de [forventer|spiser|måler].
4 # Forskere beskriver [metoden|hemmelighetene|favorittene] sine nøye, så andre kan [gjenta|glemme|endre] forsøket.
5 # Et [tilfeldig|lite|skjevt] utvalg med mange deltakere sier mer om alle enn et [lite|stort|tilfeldig] utvalg fra ett sted.`,
  S: [
    { n: [1, 5], sp: "Kan spørsmålet undersøkes med målinger, eller handler det om hva folk synes?", k: ["Kan måles", "Hva folk synes"], hint: "Kan du telle eller måle deg fram til svaret?", t: `0 # Hvor fort smelter snøen på taket?
0 # Hvor mange fugler kommer til brettet på en time?
0 # Hvor mye vann går det med i en dusj?
0 # Hvilken bil ruller lengst fra rampen?
0 # Hvor høyt er lydnivået i gymsalen?
0 # Hvor lenge brenner lyset?
0 # Hvor langt kan en maur gå på ett minutt?
1 # Hvilken årstid er finest?
1 # Er naturfag morsommere enn gym?
1 # Hvilket dyr er søtest?
1 # Hvilken musikk er best?
1 # Er blått en penere farge enn rødt?
1 # Hvilken is er godest?
1 # Er det koseligere med regn enn med snø?` },
    { n: [2, 5], sp: "Er feilen tilfeldig, eller drar den alle målingene samme vei?", k: ["Tilfeldig feil", "Skjev feil"], hint: "Blir feilen lik hver gang, eller ulik fra gang til gang?", t: `0 # Et vindkast tar papirflyet av og til # Vinden kommer og går.
0 # Du trykker litt for sent eller for tidlig på stoppeklokka # Noen ganger blir tiden for lang, andre ganger for kort.
0 # Ballen spretter skjevt noen ganger
0 # En bil kjører forbi mens du måler lyd # Det skjer bare av og til.
0 # Noen dulter borti bordet under en av målingene
1 # Vekta viser 5 gram når den er tom # Alle tingene blir 5 gram for tunge.
1 # Linjalen mangler den første centimeteren # Alle lengdene blir målt 1 cm feil.
1 # Termometeret henger alltid i sola # Temperaturen blir for høy hver gang det er sol.
1 # Klokka på veggen viser to minutter for mye # Den er like feil hver gang.
1 # Alle elevene blir målt med sko på # Alle blir litt for høye.` }
  ],
  X: [[2, 1, 5, sporsmalQ], [2, 1, 5, maalbarQ], [2.4, 1, 5, planfeilQ], [1.6, 1, 5, snittQ], [1.3, 1, 4, diagramQ], [1.6, 2, 5, bremsQ], [3, 1, 5, dataQ(D7U)]]
});

/* ============================== ARGUMENTER, ÅRSAKER OG KILDER ============================== */
/* To ting som følger hverandre: grad # det vi ser # den beste forklaringen # galt|galt|galt # mer om det */
const SAMVAR = R(`1 # Når det selges mye is, er det flere som blir solbrente. # Fint vær gir både issalg og solbrenthet # Is gjør huden tynnere og mer utsatt for sol|Solbrente folk får lyst på is hele tiden|Isbiler har farlige lamper på taket # Sola er den felles årsaken. Isen er uskyldig!
1 # Når mange har på seg votter, er det flere som sklir på veien. # Kulde og is fører til begge deler # Votter gjør at folk mister balansen|Folk som sklir, kjøper seg nye votter|Votter er glatte å gå på # Kulda er den felles årsaken: Folk tar på votter, og veiene blir glatte.
1 # Jo flere brannbiler som rykker ut, desto større er skadene etter brannen. # En stor brann krever flere biler og gjør mer skade # Brannbilene lager skadene når de kjører|Brannfolk bruker for mye vann når de er mange|Små branner trenger flest biler av alle # Størrelsen på brannen bestemmer begge deler.
2 # Barn med store sko leser bedre enn barn med små sko. # Store barn er eldre og har øvd mer på å lese # Store føtter gir mer plass til bokstaver|Barn som leser mye, får større føtter av det|Dyre sko gjør det lettere å lære # Alderen er den felles årsaken. Den gir både større føtter og mer øving.
2 # På dager med mange paraplyer er det flere våte gater. # Regnet fører til både paraplyer og våte gater # Paraplyene drypper så mye at gatene blir våte|Våte gater får folk til å kjøpe paraplyer|Paraplyer lokker fram regnet # Regnet er årsaken til begge deler.
2 # Husene med flest storkereir har også flest barn (en gammel historie). # Store hus har plass til flere av begge deler # Storkene kommer med barna om natta|Barna lokker storkene til huset med mat og lyder|Storker liker lyden av små barn # Størrelsen på huset er den felles årsaken. Storker kommer ikke med barn.
3 # Elever som spiser frokost, gjør det litt bedre på prøver. # Det kan være frokosten, men også mer søvn og bedre tid om morgenen # Det er bevist at frokost alene gir toppkarakter|Gode prøver gjør at elevene blir sultne|Frokost har helt sikkert ingen betydning # Mat om morgenen er lurt. Men de som spiser frokost, kan også være ulike på andre måter. Derfor trengs det flere undersøkelser. #
3 # I byer med flere politifolk er det også flere tyverier. # Store byer har mer av begge deler # Politifolkene står bak de fleste tyveriene|Tyver flytter dit det er mest politi|Politiet gjør folk flinkere til å stjele # Antall innbyggere er den felles årsaken. Regn ut antall tyverier per 1000 innbyggere, så blir det rettferdig.
3 # Folk som går med lighter i lomma, får oftere lungekreft. # Mange av dem røyker, og røyken gir kreft # Gassen i lighteren siver inn i lungene|Kreften gjør at de kjøper lighter|Lightere er laget av farlig plast # Røykingen er den felles årsaken. Lighteren alene gjør ingen skade på lungene.
4 # Etter at skolen fikk nye pulter, ble det færre forkjølelser. Pultene kom i april. # Det er vanlig med færre forkjølelser når våren kommer # De nye pultene dreper alle virus|Færre syke elever ga skolen råd til pulter|Pulter har aldri noe med smitte å gjøre # Noe annet skjedde samtidig: våren. Hadde vi sett på en skole uten nye pulter også, ville vi ha visst mer.
4 # I kommuner med mange hytter selges det flere ski per innbygger. # Mye snø og fjell gir både hytter og skisalg # Ski gjør at folk bygger hytter|Hyttene er bygd av gamle ski|De som bor der, går aldri på ski # Naturen på stedet er den felles årsaken. Dessuten kjøper hyttegjester ski uten å være innbyggere der.
4 # Elever som har bibliotekkort, er flinkere til å stave. # De som liker å lese, skaffer seg kort og ser flere ord # Plastkortet inneholder en ordbok|God staving gir gratis kort i posten|Bibliotekarene retter prøvene deres # Leselysten kan ligge bak begge deler. Å dele ut kort til alle er likevel ikke nok alene. Man må lese også!
5 # Pasienter på store sykehus dør oftere enn pasienter på små. # De sykeste blir sendt til de store sykehusene # Store sykehus gir dårligere behandling|Små sykehus skriver ikke ned dødsfall|Lange korridorer gjør folk sykere # Gruppene er ulike fra starten. For å sammenligne må vi se på pasienter som er like syke.
5 # Fly som kom hjem fra krigen, hadde flest skuddhull i vingene og nesten ingen i motoren. Hvor trengtes det mer panser? # På motoren, for fly som ble truffet der, kom ikke hjem # På vingene, for der var det flest hull|Ingen steder, for flyene kom jo hjem|På hele flyet, også der det ikke var hull # En kjent tankefelle: Vi ser bare flyene som **overlevde**. De som manglet, fortalte mest. # Hva skjedde med flyene som ble truffet i motoren?
5 # Hver gang laget vinner, har treneren på de blå sokkene. # Det er tilfeldig, eller vi husker best når det stemte # Blå sokker gjør spillerne raskere|Seieren farger sokkene blå etterpå|Sokkene gjør motstanderne redde # Folk legger merke til treff og glemmer bom. Skriv ned sokkene **hver** kamp, så ser du om det holder.`).map(([n, ser, svar, galt, mer, hint]) => ({ n: +n, ser, svar, galt: D(galt), mer, hint }));
const samvarQ = (r, n) => { const x = r.av(SAMVAR.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `${x.ser}${/\?$/.test(x.ser) ? "" : "\n\nHva er den beste forklaringen?"}`, svar: x.svar, feil: x.galt, losning: x.mer, hint: x.hint || "Kan det være en tredje ting som ligger bak begge?" }; };
/* Argumenter i tre deler: grad # påstand # belegg # grunn */
const ARG7 = R(`1 # Vi bør ha refleks på skolesekken # En bilfører ser refleks på over 100 meters avstand i mørket # Jo tidligere bilen ser oss, desto bedre tid har den til å stoppe
1 # Klasserommet bør luftes i friminuttene # Målingene viser mer karbondioksid i rommet etter hver time # Når lufta er dårlig, blir det vanskeligere å følge med
1 # Skolen bør ha flere vannflasker å låne ut # Halvparten av klassen sa at de var tørste etter gym # Kroppen mister vann når vi svetter
2 # Denne bekken er ren # Vi fant 23 larver av steinfluer, som bare lever i rent vann # Arter som tåler lite forurensning, forteller oss hvordan vannet er
2 # Potteplantene bør flyttes nærmere vinduet # Plantene i vinduet vokste 6 cm, og de innerst i rommet vokste 2 cm # Planter bruker lys når de lager sukker
2 # Isen på tjernet er ikke trygg i dag # Vi målte tykkelsen til 6 cm, og anbefalingen er minst 10 cm # Tynn is tåler mindre før den sprekker
3 # Fuglekassene bør henges opp før april # I fjor sto alle kassene som ble hengt opp i mai, tomme # Fuglene velger reirplass tidlig på våren
3 # Vi bør slå enga sent på sommeren # Enga som ble slått i august, hadde 31 arter, og den som ble slått i juni, hadde 14 # Blomstene rekker å sette frø før de blir kuttet
3 # Det lønner seg å sette lokk på gryta # Vannet kokte etter 6 minutter med lokk og etter 9 minutter uten # Lokket holder på den varme dampen
4 # Vaksinen virker # 8 av dem som fikk vaksinen, ble syke, mot 162 i en like stor gruppe uten vaksine # Kroppen kjenner igjen viruset og slår det raskere ned
4 # Skolegården trenger flere trær # Under trærne målte vi 24 °C, og på asfalten ved siden av 38 °C # Trær gir skygge, og vannet som fordamper fra bladene, kjøler lufta
4 # Kysten her har steget opp av havet # Vi fant skjell fra havet i leira 60 meter over sjøen # Skjell kan ikke havne i leira der hvis stedet aldri har vært havbunn
5 # Månen har svært lite luft # Stjernene forsvinner brått når månen glir foran dem # Luft ville ha dempet stjernelyset litt etter litt
5 # Dette dyret var et rovdyr # Tennene på fossilet er spisse, bøyd bakover og taggete som en sag # Formen på tenner passer til maten dyret spiser
5 # Klimaet var varmere her før # Under myra ligger det furustubber på et sted der det er for kaldt for furu i dag # Trær kan bare vokse der sommeren er varm nok`).map(([n, p, b, g]) => ({ n: +n, p: pkt(p), b: pkt(b), g: pkt(g) }));
const DELNAVN = { p: "påstanden", b: "belegget", g: "grunnen" }, DELHV = "**Påstanden** er det vi mener er riktig. **Belegget** er observasjonene eller målingene. **Grunnen** forklarer hvorfor belegget støtter påstanden.";
const argdelQ = (r, n) => {
  const l = ARG7.filter(y => Math.abs(y.n - n) < 2), x = r.av(l), los = `Påstand: ${x.p}\nBelegg: ${x.b}\nGrunn: ${x.g}\n${DELHV}`;
  if (n > 1 && r.sjanse(.35)) { const y = r.av(l.filter(z => z !== x)); return { type: "sorter", sp: "Her er to argumenter blandet sammen. Hva slags del er hver setning?", kurver: ["Påstand", "Belegg", "Grunn"], ting: r.bland([[x.p, 0], [x.b, 1], [x.g, 2], [y.p, 0], [y.b, 1], [y.g, 2]]), losning: los, hint: "Belegg er noe som er sett eller målt. Grunnen forklarer hvordan ting henger sammen." }; }
  if (r.sjanse(.4)) { const andre = r.trekk(l.filter(z => z !== x), 3); return { type: "valg", sp: `Påstand: **${x.p}**\n\nHvilket belegg passer til påstanden?`, svar: x.b, feil: andre.map(z => z.b), losning: los, hint: "Belegget må handle om akkurat det samme som påstanden." }; }
  const k = r.av(["p", "b", "g"]); return { type: "valg", sp: `Her er de tre delene i et argument. Hvilken setning er **${DELNAVN[k]}**?`, svar: x[k], feil: ["p", "b", "g"].filter(q => q !== k).map(q => x[q]), losning: los, hint: { p: "Hvilken setning vil noen overbevise deg om?", b: "Hvilken setning er noe man har sett, telt eller målt?", g: "Hvilken setning forklarer hvorfor det henger sammen?" }[k] };
};
/* Styrken på belegget: grad # påstand # sterkest # svakere|svakere|svakere # hvorfor */
const STYRKE = R(`1 # Karse vokser best i lys. # Vi dyrket 40 frø i lys og 40 i mørke og målte alle # Tante sier at karse liker lys|Jeg hadde en karse i vinduet, og den var fin|Det står på en tegning i gangen # Mange målinger og en gruppe å sammenligne med gir mest å stole på.
1 # Bilen kjører for fort forbi skolen. # En fartsmåler viste over 40 km/h i en 30-sone # Den hørtes veldig rask ut|Bilen var rød, og røde biler kjører fort|En gutt i 5. sier at den alltid kjører fort # En måling kan sjekkes av andre. Lyden og fargen forteller lite om farten.
2 # Røyking er farlig. # Forskere har fulgt svært mange røykere i mange år # Oldefar røykte og ble 95 år gammel|Røyken lukter vondt i klær og hår i flere dager etterpå|En skuespiller sluttet å røyke i fjor # Én person kan ha flaks. Store undersøkelser viser hva som er vanlig.
2 # Kremen hjelper mot kviser. # 100 fikk kremen og 100 fikk en juksekrem, uten å vite hvilken # En kjent person på nettet sier at hun bruker kremen hver dag|9 av 10 som jobber i firmaet, anbefaler den|Bilder av samme person før og etter fire uker med kremen # En blindtest med to like grupper viser om det er kremen som virker. Kviser går ofte over av seg selv.
3 # Det er blitt færre sommerfugler her. # Like tellinger på samme sted hver uke i ti år # Naboen ser ikke så mange lenger|Vi så ingen på turen i går|Mange på nettet sier at de er borte # Tellinger som gjøres på samme måte over lang tid, viser om det virkelig er en endring. Været én dag betyr mye.
3 # Hunden forstår ordet «ball». # Hunden hentet ballen 19 av 20 ganger når ordet ble lest opp av en maskin # Hunden ser på meg når jeg sier «ball»|Hunden logrer når vi leker med ballen|Alle i familien er sikre på at den forstår # Stemmen kom fra en maskin. Da kan ikke hunden få hint fra blikk og hender.
4 # Kaffegrut holder snegler borte. # I ti bed med grut var det færre snegler enn i ti like bed uten # I bedet mitt med grut har jeg ikke sett snegler|Snegler ser ut til å snu når de lukter kaffe|Rådet har stått i mange hageblader # Mange bed og en kontroll slår enkeltobservasjoner og gamle råd.
4 # Spill gjør at ungdom sover dårligere. # Søvnen ble målt med klokke, i uker med og uten spilling, hos de samme ungdommene # En lærer synes elevene er trøttere nå|De som spiller mye, sier at de er litt trøtte|Det var færre spill i gamle dager # Når de samme personene sammenlignes med seg selv, er andre forskjeller mindre.
5 # Asteroiden var viktig for at dinosaurene døde ut. # Et krater, stoffer fra rommet og døde arter i samme steinlag over hele jorda # Dinosaurene finnes ikke lenger|Et maleri viser asteroiden over dinosaurene|Mange filmer forteller historien likt # Flere **uavhengige** spor som peker samme vei, er svært sterkt belegg.
5 # Elva er blitt renere siden 1980. # Prøver tatt med samme metode hvert år viser at det er mindre fosfor og flere arter # Politikerne lovet at elva skulle bli ren|Det ser klarere ut på bildene fra i fjor|Folk bader oftere i elva enn før # Lange måleserier med samme metode kan sammenlignes. Folk kan bade av mange andre grunner.`).map(([n, p, svar, galt, los]) => ({ n: +n, p, svar, galt: D(galt), los }));
const styrkeQ = (r, n) => { const x = r.av(STYRKE.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `Påstand: **${x.p}**\n\nHva er det **sterkeste** belegget?`, svar: x.svar, feil: x.galt, losning: `${pkt(x.svar)} ${x.los}`, hint: "Hvilket belegg bygger på flest målinger, gjort på en rettferdig måte?" }; };
/* Diagrammer som lurer: y-aksen starter ikke på null */
const lureSoyler = (l, fra, til, { enhet = "", b = 300, h = 210, del = 4 } = {}) => {
  const Y = v => 26 + (til - v) / (til - fra) * (h - 62), ml = 44, w = (b - ml - 10) / l.length, st = (til - fra) / del; let s = "";
  for (let i = 0; i <= del; i++) { const v = +(fra + st * i).toFixed(2); s += `<path d="M${ml} ${rd(Y(v))}H${b - 6}" stroke="var(--ink)" opacity=".22"/>` + F.tx(ml - 6, Y(v) + 4, tall(v), { s: 12, a: "end", v: 600 }); }
  l.forEach(([n, v], i) => { s += `<rect x="${rd(ml + i * w + w * .18)}" y="${rd(Y(v))}" width="${rd(w * .64)}" height="${rd(Y(fra) - Y(v))}" fill="${fv(["bla", "oransje", "gronn", "lilla"][i])}" stroke="#1d1a2f" stroke-width="2"/>` + F.tx(ml + i * w + w / 2, h - 14, n, { s: 13 }); });
  return F.svg(b, h, (enhet ? F.tx(6, 14, enhet, { s: 12, a: "start", v: 600 }) : "") + s + F.linje(ml, 20, ml, Y(fra), { b: 2 }) + F.linje(ml, Y(fra), b - 6, Y(fra), { b: 2 }), { alt: "Søylediagram der aksen til venstre går fra " + tall(fra) + " til " + tall(til), maks: b * 1.2 });
};
const lureQ = (r, n) => {
  const [hva, enhet, grunn, steg] = r.av([["Så mange fornøyde kunder har isbilene", "prosent", 84, 2], ["Så lenge varer batteriene", "timer", 40, 1], ["Så høyt spretter ballene", "cm", 80, 2], ["Så mange elever sykler til skolen", "elever", 200, 5], ["Så mye koster sekkene", "kroner", 800, 10]]), a = grunn + steg * r.hel(1, 2), b = a + steg * r.hel(2, 3), fra = grunn, til = grunn + steg * 6, navn = r.av([["Vårt", "Andres"], ["Rask", "Super"], ["Nor", "Vind"], ["A", "B"]]), stor = r.sjanse(.5), l = stor ? [[navn[0], b], [navn[1], a]] : [[navn[0], a], [navn[1], b]], ekte = r.sjanse(.3), fig = lureSoyler(l, ekte ? 0 : fra, ekte ? Math.ceil(til / (steg * 4)) * steg * 4 : til, { enhet, del: ekte ? 4 : 3 }), hoy = stor ? navn[0] : navn[1], v = r.des(0, 1, 2);
  if (n < 3 || v < .45) return { type: "tall", sp: `Reklame: *«${hva}!»*\n\nLes av aksen: Hvor stor er forskjellen mellom søylene?`, fig: lureSoyler(l, fra, til, { enhet, del: 3 }), svar: b - a, tol: steg / 4, enhet, losning: `${hoy} er ${tall(b)}, og den andre er ${tall(a)}. $${tall(b)}-${tall(a)}=${tall(b - a)}$. Forskjellen er liten, men den ser stor ut fordi aksen starter på ${tall(fra)}.`, hint: "Se på tallene til venstre, ikke på hvor høye søylene ser ut." };
  return { type: "valg", sp: `*«${hva}!»*\n\nViser diagrammet forskjellen på en rettferdig måte?`, fig, valg: ["Ja, aksen starter på null, så søylene kan sammenlignes", "Nei, aksen starter ikke på null, så forskjellen ser for stor ut", "Nei, for søylene har ikke samme farge på begge"], svar: ekte ? "Ja, aksen starter på null, så søylene kan sammenlignes" : "Nei, aksen starter ikke på null, så forskjellen ser for stor ut", losning: ekte ? "Aksen starter på 0. Da er høyden på søylene riktig i forhold til hverandre." : `Aksen starter på ${tall(fra)}. Forskjellen er bare ${tall(b - a)} ${enhet}, men den ene søylen ser mye høyere ut.`, hint: "Hvilket tall står nederst på aksen?" };
};
/* Kilder å vurdere: { n, slag, tittel, tekst, hvem, sp, svar, feil, los } */
const KILDER7 = [
  { n: 1, slag: "reklame", tittel: "Supersåpa", tekst: "Dreper 99,9 % av alle bakterier! Anbefalt av 9 av 10 som jobber hos oss.", hvem: "Såpefabrikken", sp: "Hva bør gjøre deg mest skeptisk?", svar: "De som anbefaler såpa, jobber i firmaet", feil: ["Det står et tall med komma i annonsen", "Annonsen er kort og lett å lese", "Bakterier finnes nesten overalt i huset"], los: "Den som tjener på å selge noe, velger gjerne de beste tallene. Se etter tester gjort av noen andre." },
  { n: 1, slag: "post", tittel: "Månen er en ost", tekst: "Jeg SÅ hullene i kikkerten min! Del dette før de sletter det!!!", hvem: "ukjent bruker", sp: "Hva er det beste du kan gjøre?", svar: "Sjekke hva flere pålitelige kilder sier", feil: ["Dele det videre, så flere kan bedømme selv", "Tro på det, for personen så det selv", "Se om innlegget har mange tommel opp"], los: "«Del før de sletter» er et vanlig triks. Antall som liker noe, sier ikke om det er sant. Hullene er kratre etter steiner som traff månen." },
  { n: 2, slag: "nett", tittel: "Vannet i Lillebekken 2026", tekst: "Vi tok prøver ti steder, tre ganger hvert sted. Metoden og alle tallene ligger ved. To av prøvene ble ødelagt.", hvem: "Miljøkontoret i kommunen (tenkt)", sp: "Hvorfor er dette en god kilde?", svar: "De viser metoden, tallene og det som gikk galt", feil: ["De innrømmer feil, så resten må være riktig", "Alt som ligger på nettet, er sjekket av noen", "Navnet på bekken står i overskriften"], los: "Når metoden og tallene er åpne, kan andre sjekke. Det er bra, ikke dårlig, at de forteller om feil." },
  { n: 2, slag: "avis", tittel: "Sjokolade gjør deg smart!", tekst: "Forskere fant at elever som åt sjokolade, svarte litt bedre på en quiz. Åtte elever var med.", hvem: "Tenkt nettavis", sp: "Hva er den største svakheten?", svar: "Det var bare åtte elever med", feil: ["Quiz er noe man bare gjør på fritiden", "Det står ikke hvor sjokoladen er kjøpt", "Forskere har ikke lov til å bruke elever"], los: "Med åtte elever kan tilfeldigheter bestemme alt. En overskrift er dessuten ofte sterkere enn det forskerne sa." },
  { n: 3, slag: "nett", tittel: "Dette sier legene IKKE", tekst: "Drikk to glass av vårt mirakelvann hver dag, så blir du aldri syk. Kjøp det her for 399 kroner.", hvem: "mirakelvann (tenkt nettside)", sp: "Hvilket tegn sier tydeligst at du bør la være å tro på dette?", svar: "Et mirakelprodukt selges uten bevis", feil: ["Vann er noe alle mennesker må drikke", "Nettsiden bruker store bokstaver i tittelen", "Prisen er oppgitt i norske kroner"], los: "Ingenting gjør at du aldri blir syk. Løfter som er for gode til å være sanne, sammen med en kjøpsknapp, er et varselsignal." },
  { n: 3, slag: "intervju", tittel: "Forskeren om vindmøllene", tekst: "«Vi vet ikke nok ennå. Funnene våre gjelder ett område, og vi trenger flere år med tellinger.»", hvem: "Fugleforsker (tenkt)", sp: "Forskeren sier at hun er usikker. Hva betyr det?", svar: "Hun forteller ærlig hva målingene kan og ikke kan si", feil: ["Hun er en dårlig forsker som ikke kan faget sitt", "Undersøkelsen er feil og bør kastes", "Alle meninger om fugler er like riktige"], los: "Å si hvor sikker man er, er et tegn på god forskning. Det betyr ikke at alt er like usikkert." },
  { n: 4, slag: "avis", tittel: "Kaffe gir langt liv", tekst: "Studien fulgte 400 000 voksne i ti år. De som drakk kaffe, levde litt lenger. Forskerne vet ikke om det er kaffen som er årsaken.", hvem: "Tenkt avis", sp: "Hva er galt med overskriften?", svar: "Den sier at kaffe er årsaken, men det vet de ikke", feil: ["Den er for lang til å være en god overskrift", "Den nevner ikke at 400 000 er et stort tall", "Den burde ha handlet om te i stedet"], los: "Studien fant en **sammenheng**. Kanskje de som drakk kaffe, var friskere fra før. Overskriften gjør sammenhengen til en årsak." },
  { n: 4, slag: "nett", tittel: "Er brus sunt?", tekst: "Ny rapport viser at brus ikke gir hull i tennene. Rapporten er betalt av Brusprodusentenes forening.", hvem: "Tenkt rapport", sp: "Hva bør du gjøre før du stoler på rapporten?", svar: "Se hva uavhengige forskere har funnet", feil: ["Spørre foreningen om de er enige i rapporten", "Tro på den, for den er helt ny", "Kaste den, for betalt forskning er alltid juks"], hvis: { "Kaste den, for betalt forskning er alltid juks": "Ikke alltid. Men når den som betaler, tjener på svaret, må resultatet sjekkes ekstra nøye." }, los: "Den som betaler, har noe å tjene på svaret. Andre undersøkelser viser at sukker og syre i brus skader tennene." },
  { n: 5, slag: "nett", tittel: "Jorda blir ikke varmere", tekst: "I 1998 var det svært varmt. Se på grafen fra 1998 til 2012: Den stiger nesten ikke!", hvem: "Tenkt nettside", sp: "Hvilket triks er brukt her?", svar: "De har valgt ut akkurat de årene som passer", feil: ["De har brukt en graf i stedet for en tabell", "De har skrevet årstall som ingen kan sjekke", "De har brukt for mange målinger på en gang"], los: "Å plukke ut bare det som passer, kalles å **plukke kirsebær**. Ser vi på alle målingene siden 1880, stiger temperaturen tydelig." },
  { n: 5, slag: "post", tittel: "Robotbilde eller ekte?", tekst: "Se denne utrolige haien i Mjøsa! Bildet er helt ekte, jeg fikk det av en venn av en venn.", hvem: "delt 12 000 ganger", sp: "Hva er den beste måten å undersøke bildet på?", svar: "Finne ut hvor det først ble lagt ut, og av hvem", feil: ["Zoome inn og se om haien ser skarp ut", "Telle hvor mange som har delt det", "Spørre den som delte det sist"], los: "Bilder kan lages med kunstig intelligens eller tas fra andre steder. Finn den første kilden, og se om noen pålitelige har skrevet om det. Haier lever dessuten ikke i innsjøer i Norge." }
];
const kildeQ = (r, n) => { const x = r.av(KILDER7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: x.sp, fig: F.kilde(x.tekst, { slag: x.slag, tittel: x.tittel, hvem: x.hvem, tenkt: true }), svar: x.svar, feil: x.feil, hvis: x.hvis, losning: x.los, hint: "Tenk på hvem som står bak, og hvordan de vet det de sier." }; };
const D7A = [
  { n: [1, 5], hva: "Elevene noterte været og issalget i kiosken fem dager.", x: ["Temperatur", "°C"], y: ["Solgte is", "stk"], xs: [12, 16, 20, 24, 28], ys: [15, 28, 44, 61, 80], sl: 3, vis: "linje", q: `1 # Hva ser dere? # Jo varmere det er, desto flere is blir solgt # Jo varmere det er, desto færre is blir solgt|Issalget er likt i all slags vær|Issalget synker etter 20 °C # Begge tallene øker sammen.
2 # Hvilken forklaring er mest fornuftig? # Varmt vær gir folk lyst på is # Mye is på kiosken gjør været varmere|Isen smelter og varmer opp lufta|Kiosken selger bare is til de som fryser # Her er det lett å se hvilken vei årsaken går. Is kan ikke lage finvær.
4 # Hva kan de **ikke** si ut fra dette? # At temperaturen er den eneste grunnen til at folk kjøper is # At det ble solgt mest is på den varmeste dagen|At salget økte da temperaturen steg|At det ble solgt minst is på den kaldeste dagen # Kanskje det var fotballkamp ved kiosken en av dagene. Andre ting kan også spille inn. # Finn setningen som sier mer enn tallene viser.
5 # En dag med 18 °C ble det solgt 95 is. Hva er mest fornuftig å tenke? # Noe annet skjedde nok den dagen, som en idrettsdag # Temperatur har aldri noe med issalg å gjøre|Termometeret og alle de andre målingene er feil|Folk tåler kulde bedre enn før # Ett avvik velter ikke mønsteret, men det er verdt å undersøke. # Hva kan få mange til å kjøpe is uten at det er varmt?` },
  { n: [2, 5], hva: "En skole spurte 7. trinn hvor lenge de sov natt til torsdag, og ga dem en reaksjonstest.", x: ["Søvn", "timer"], y: ["Reaksjonstid", "ms"], xs: [6, 7, 8, 9, 10], ys: [342, 318, 296, 285, 281], sl: 4, vis: "linje", q: `2 # Hva viser målingene? # De som sov mer, reagerte raskere # De som sov mer, reagerte tregere|Søvn og reaksjonstid har ingen sammenheng|De som sov 10 timer, var tregest # Kortere tid i millisekunder betyr raskere reaksjon. # Er en lav reaksjonstid bra eller dårlig?
3 # Kan de være helt sikre på at søvnen er **årsaken**? # Nei, de som sov lite, kan være ulike på andre måter også # Ja, når to ting følger hverandre, er den ene alltid årsaken|Ja, for de har spurt et helt trinn på skolen|Nei, for reaksjonstid kan ikke måles på mennesker # Kanskje noen var syke eller hadde trent sent. Et bedre forsøk ville testet de **samme** elevene etter kort og lang søvn.
4 # Hvordan kunne undersøkelsen blitt sterkere? # Teste de samme elevene etter både kort og lang natt # Bare teste dem som sover lenge|Spørre foreldrene hvem som er raskest|Ta bort de tallene som ikke passer # Når elevene sammenlignes med seg selv, betyr andre forskjeller mindre.
5 # Elevene husket selv hvor lenge de sov. Hvorfor er det en feilkilde? # Vi husker omtrent og runder gjerne av # Ingen elever husker noe som helst|Søvn kan bare måles i minutter|De som sover, vet ikke at de sover # Selvrapporterte tall er omtrentlige. En klokke som måler søvn, ville gitt sikrere tall.` }
];
Object.assign(FIG, {
  pbg: () => F.flyt(["**Påstand:** Bekken er ren", "**Belegg:** Vi fant 23 steinfluelarver", "**Grunn:** De larvene lever bare i rent vann"], { farger: ["bla", "gronn", "oransje"] }),
  isfigur: () => F.svg(360, 190, F.tx(180, 34, "☀️ fint vær", { s: 22 }) + A.vis(F.linje(140, 46, 82, 104, { f: "oransje", b: 5, pil: true }) + F.linje(220, 46, 278, 104, { f: "oransje", b: 5, pil: true }), .4) + F.tx(76, 136, "🍦 mange is", { s: 20 }) + F.tx(282, 136, "solbrente", { s: 20 }) + F.linje(140, 130, 222, 130, { f: "graa", b: 3, stiplet: true }) + `<path d="M170 118l22 24M192 118l-22 24" stroke="${FARGE.rod}" stroke-width="5" stroke-linecap="round"/>` + F.tx(180, 172, "ikke årsaken", { s: 15, f: "rod" }), { alt: "Fint vær fører til både issalg og solbrenthet. Isen er ikke årsaken.", maks: 420 }),
  luredi: () => rad([[lureSoyler([["A", 92], ["B", 96]], 90, 98, { b: 170, h: 190 }), "aksen starter på 90"], [lureSoyler([["A", 92], ["B", 96]], 0, 100, { b: 170, h: 190 }), "aksen starter på 0"]], 160),
  tornado: () => F.flyt(["Lite søvn", "Hjernen er trøtt", "Reaksjonen blir tregere", "Større fare for ulykker"], { farger: ["lilla", "bla", "oransje", "rod"] }),
  kildesp: () => F.tabell([["Spør kilden", "Se etter"], ["Hvem sier det?", "navn, ikke «en venn av en venn»"], ["Hvorfor sier de det?", "vil de selge noe?"], ["Hvordan vet de det?", "målinger og metode"], ["Hva sier andre?", "flere som er uavhengige"]])
});
lag({
  id: "nf7-argument", kap: "Tenke som en forsker", navn: "Argumenter og årsaker", ikon: "🔗", om: "Finn den ekte årsaken, og avslør dårlige argumenter.",
  forklar: () => [
    { t: "Når kiosken selger mye is, er det flere som blir **solbrente**. Er is farlig for huden? Nei! Begge deler kommer av **fint vær**. I dette oppdraget lærer du å avsløre slike feller og lage argumenter som tåler å bli sjekket.", f: FIG.isfigur() },
    { t: "Når to ting følger hverandre, finnes det alltid flere mulige forklaringer: A er årsak til B. B er årsak til A. En **tredje ting** er årsak til begge. Eller det er bare **tilfeldig**. En sammenheng er altså *ikke* det samme som en årsak." },
    { t: "Vil du vise at noe er årsaken, må du kunne forklare **hvordan**. Da lager du en kjede, der hvert ledd fører til det neste. Ord som **fordi**, **derfor** og **fører til** viser at du snakker om årsak og virkning.", f: FIG.tornado() },
    { t: "Et godt argument har tre deler. **Påstanden** er det du mener er riktig. **Belegget** er det du har sett eller målt. **Grunnen** forklarer hvorfor belegget støtter påstanden. Mangler belegget, er det bare en mening.", f: FIG.pbg() },
    { t: "Alt belegg er ikke like sterkt. «Oldefar røykte og ble 95» er **én** historie. Forskere har fulgt hundretusener av røykere og sett at de fleste ikke hadde slik flaks. Mange målinger slår én historie.", f: F.flyt(["Noen har hørt det (svakest)", "Én person har opplevd det", "En klasse har målt det", "Mange forskere har målt det, og fått samme svar (sterkest)"], { farger: ["graa", "gul", "turkis", "gronn"] }) },
    { t: "Diagrammer kan lure deg. Her er **samme tall** tegnet to ganger. Til venstre ser B mye bedre ut, fordi aksen starter på 90. Se alltid på tallene langs aksen før du ser på søylene.", f: FIG.luredi() },
    { t: "Når du bruker andres kunnskap, må du sjekke kilden. Den beste testen er å se om **flere kilder**, som ikke har skrevet av hverandre, sier det samme.", f: FIG.kildesp() },
    { t: "Forskere er uenige av og til. Da bruker de ikke den høyeste stemmen, men det beste belegget. De **skifter mening** når nye målinger viser at de tok feil. Det er ikke svakt. Det er slik kunnskapen blir bedre.\n\n**Husk:** sammenheng er ikke alltid årsak. Et argument trenger påstand, belegg og grunn. Sjekk hvem som sier det, og hvordan de vet det." }
  ],
  Q: `1 # Hvilket ord viser at noe er en **årsak**? # fordi # kanskje|og|samtidig # «Jeg fryser fordi det er kaldt.» Fordi peker på årsaken. # Sett ordet inn i «Jeg er våt … det regner».
1 # «Bakken er glatt **fordi** det er is.» Hva er virkningen? # Bakken er glatt # Det er is|Det er vinter|Bakken er våt # Isen er årsaken, og den glatte bakken er virkningen. # Hva er det som blir forklart?
1 # Hva er **belegg**? # Målinger og observasjoner som støtter en påstand # Det du håper at svaret skal bli til slutt|En regel som alle på skolen må følge|Et spørsmål som ingen i hele verden har svart på ennå # Belegg er det du kan vise fram når noen spør: «Hvordan vet du det?»
1 # Noen sier: «Alle vet jo det!» Er det et godt belegg? # Nei, også ting «alle vet», må sjekkes # Ja, for alle kan ikke ta feil samtidig|Ja, hvis det blir sagt høyt nok|Nei, for ingen vet noe helt sikkert # En gang «visste alle» at sola gikk rundt jorda. # Har mange tatt feil samtidig før?
2 # To ting skjer samtidig. Hva kan vi si da? # At de kan ha en sammenheng # At den ene helt sikkert er årsaken til den andre|At det alltid er en tilfeldighet når det skjer|At den som skjer sist, er årsaken til den første # Sammenheng er et hint, ikke et bevis. Undersøk videre. # Tenk på is og solbrenthet.
2 # Hvilken setning er et argument, ikke bare en mening? # Lufta er bedre nå, for måleren viser mindre støv # Jeg synes at lufta her er veldig fin i dag|Alle burde egentlig være enige med meg om lufta|Det er dumt å være uenig om lufta i klasserommet # Argumentet har et belegg vi kan sjekke: tallet på måleren.
2 # Hva er mest å stole på når du skal finne ut om et sted er forurenset? # Målinger gjort flere ganger av kyndige folk # Lukta en tilfeldig dag i mars|Hva naboen til en venn har hørt|En anmeldelse med tre stjerner # Gjentatte målinger med kjent metode kan sjekkes av andre.
2 # En butikk skriver: «Opptil 70 % bedre!» Hva bør du spørre om? # Bedre enn hva da? # Hvor mange prosent det er i en krone|Om fargen på skiltet er rød eller gul|Om butikken er større enn de andre # «Bedre» uten å si hva det sammenlignes med, betyr nesten ingenting. «Opptil» kan også bety mye mindre.
3 # Hva er en **uavhengig** kilde? # En som ikke tjener på svaret eller har skrevet av en annen # En som alltid er enig med deg om alt|En som ikke har oppgitt navnet sitt noe sted|En som har skrevet teksten helt alene hjemme # Når flere uavhengige kilder sier det samme, er det mer til å stole på.
3 # Ti nettsider skriver det samme. Alle har kopiert fra ett blogginnlegg. Hvor mange uavhengige kilder er det? # Én # Ti|Elleve|Ingen kan vite det # Ti kopier av samme feil er fortsatt bare én feil. Finn ut hvor det kom fra først. # Hvor mange av dem har funnet det ut selv?
3 # Hvorfor er «Det virket for meg!» svakt belegg? # Det kan være tilfeldig, eller det hadde gått over uansett # Folk forteller aldri sannheten om seg selv|Det er bare legers erfaringer som teller med|Én person er alltid et unntak fra alle regler # Vi vet ikke hva som hadde skjedd uten. Derfor trengs det en gruppe å sammenligne med.
3 # Hva gjør et **motargument** med et godt argument? # Det viser hva som må sjekkes bedre # Det ødelegger argumentet for alltid|Det betyr at den som sier det, er uvennlig|Det gjør at vi kan slutte å lete etter svar # Å lete etter det som kan være feil, gjør argumentet sterkere.
4 # Klassen måler at elever som sitter ved vinduet, er blidere. Hva bør de sjekke før de sier at lys gjør folk blide? # Om de blide elevene valgte vindusplassene selv # Om vinduene er vasket på begge sider|Om elevene vet hva ordet «blid» betyr|Om det finnes vinduer på andre skoler # Kanskje de blide var kjappest til å velge plass. La alle bytte plass, og mål igjen.
4 # Etter at en by fikk gratis buss, ble det mindre biltrafikk. Samme år ble bensin mye dyrere. Hva vet vi? # At noe virket, men ikke hvilken av de to som virket mest # At gratis buss er den eneste grunnen til endringen|At bensinprisen ikke kan ha hatt noe å si|At målingene av trafikken må være feil # To ting skjedde samtidig. En lignende by uten gratis buss kunne vært kontroll. # Hvor mange ting ble endret?
4 # Hvilken overskrift passer til funnet «Barn som leser mye, har ofte mange bøker hjemme»? # Barn som leser mye, har ofte mange bøker rundt seg # Kjøp bøker, så blir barnet garantert flinkere|Bøker i hylla lager gode lesere over natta|Barn uten bøker kommer aldri til å lese # Den første sier ikke mer enn funnet. De andre gjør en sammenheng til en sikker årsak.
4 # En person har rett i mange ting og er veldig kjent. Hva med påstanden om været i morgen? # Den må sjekkes på samme måte som andres # Den er nok riktig, for personen er kjent|Den er nok feil, for kjente folk lyver|Den teller dobbelt i en undersøkelse # Hvem som sier det, gjør det ikke sant. Meteorologer vet mest om vær fordi de har målinger og metoder.
5 # «De fleste ulykker skjer nær hjemmet. Derfor er det tryggere langt hjemmefra.» Hva er feil? # Vi er mye oftere nær hjemmet, så da skjer det mer der # Ulykker skjer aldri nær hjemmet i virkeligheten|Det er alltid farligst å være langt hjemmefra|Ingen teller hvor ulykkene skjer # Vi må regne ulykker **per time** eller per kilometer for å sammenligne. # Hvor er du mesteparten av tiden?
5 # En spåkone sier: «Du kommer til å møte en utfordring snart.» Hvorfor kan vi ikke teste det? # Det er så vagt at det alltid passer # Det er forbudt å teste spåkoner|Framtiden finnes ikke ennå|Ingen møter noen gang utfordringer # En god påstand kan vise seg å være **feil**. Kan den ikke det, sier den egentlig ingenting. # Kunne spådommen noen gang blitt feil?
5 # Tenk deg at 97 av 100 klimaforskere er enige, og på TV møtes to: én fra hver side. Hva kan det gi inntrykk av? # At forskerne er delt på midten # At alle er enige om alt|At TV ikke bryr seg om klima|At forskere aldri snakker sammen # To personer i studio ser likt ut som 50 av 50. Seerne bør få vite hvor mange som støtter hver side.`,
  P: `1 # En sammenheng er ikke alltid en årsak. # Når to ting følger hverandre, er den ene alltid årsak til den andre.
1 # Belegg er noe du har sett, telt eller målt. # Belegg er det samme som å si det høyt.
2 # Mange målinger er sterkere belegg enn én historie. # Én god historie er sterkere belegg enn mange målinger.
2 # En tredje ting kan være årsak til begge deler. # Det finnes aldri mer enn to ting å tenke på.
3 # Diagrammer kan lure når aksen ikke starter på null. # Diagrammer kan aldri lure, for de viser tall.
3 # Den som selger noe, bør ikke være den eneste kilden. # Den som selger noe, er alltid den beste kilden.
3 # Forskere kan skifte mening når de får nytt belegg. # Forskere som skifter mening, er dårlige forskere.
4 # Mange kopier av samme tekst er bare én kilde. # Jo flere som har kopiert teksten, desto sannere er den.
4 # Å si hvor usikker man er, er et tegn på god forskning. # Er forskeren usikker, kan vi se bort fra alt.
5 # En god påstand kan testes og vise seg å være feil. # En god påstand er laget slik at den aldri kan være feil.
5 # Vi må se på alle dataene, ikke bare dem som passer. # Vi kan plukke ut de dataene som passer best med det vi tror.`,
  B: `1 # årsak # det som får noe til å skje
1 # virkning # det som skjer etterpå, på grunn av årsaken
1 # påstand # det noen sier er riktig
2 # belegg # målinger som støtter en påstand
2 # argument # en påstand sammen med belegg og grunn
2 # kilde # der kunnskapen kommer fra
3 # sammenheng # at to ting følger hverandre
3 # motargument # noe som taler mot en påstand
3 # felles årsak # en tredje ting som fører til begge deler
4 # uavhengig kilde # en som ikke tjener på svaret eller har skrevet av
4 # tilfeldighet # noe som skjer uten noen felles grunn
4 # tankefelle # en måte å tenke på som lett lurer oss`,
  K: `1 # Sett delene i årsakskjeden i riktig rekkefølge. # Det regner hele natta|Bekken stiger|Vannet renner over veien|Bussen må snu # Hvert ledd fører til det neste.
2 # Lag en årsakskjede. # Sola varmer opp bakken|Lufta over bakken blir varm|Den varme lufta stiger|Det dannes skyer høyt oppe # Start med det som setter alt i gang: sola.
3 # Slik kan du bygge et argument. Hva kommer først? # Si hva du mener er riktig|Vis målingene dine|Forklar hvorfor målingene støtter det|Fortell hva som kan være usikkert # Påstand, belegg, grunn og til slutt usikkerhet.
4 # Du leser en utrolig nyhet. Hva er en lur rekkefølge? # Stopp før du deler|Finn ut hvem som skrev det først|Se om andre uavhengige kilder sier det samme|Bestem deg for om du stoler på det # Først stopper du. Så undersøker du. Til slutt bestemmer du deg.
5 # Lag en årsakskjede om ulv og skog i et område (slik noen forskere har beskrevet det). # Ulven kommer tilbake til området|Hjorten unngår de åpne elvebreddene|Små trær ved elva får vokse opp|Flere fugler finner hekkeplasser # Hvert ledd fører til det neste. Forskere diskuterer hvor sterk virkningen er, for også andre ting har forandret seg.`,
  Y: `1 # Jeg fikk våte sko [fordi|men|enda] det regnet. Regnet er [årsaken|virkningen|meningen].
2 # Et argument trenger en [påstand|farge|hemmelighet], et [belegg|vedlegg|forslag] og en grunn.
3 # To ting som følger hverandre, har en [sammenheng|krangel|årsak]. Det betyr ikke alltid at den ene er [årsaken|kilden|belegget] til den andre.
4 # Overskriften sa at melk **gir** høye barn. Studien fant bare at høye barn [oftere|aldri] drakk melk. Overskriften gjorde en [sammenheng|årsak|kilde] til en [årsak|sammenheng|kilde].
5 # Aksen starter på [90|0], og derfor ser forskjellen [større|mindre] ut enn den er. Starter aksen på [null|hundre|femti], kan søylene sammenlignes rettferdig.`,
  S: [
    { n: [1, 5], sp: "Er dette en årsak eller en virkning av **sterk vind**?", k: ["Årsak", "Virkning"], hint: "Skjer det før vinden, eller på grunn av den?", t: `1 # Trær velter
1 # Bølgene på fjorden blir høye
1 # Ferja blir innstilt
1 # Vindturbinene lager mye strøm
1 # Strømmen blir borte når greiner faller på linjene
1 # Flyet må lande på en annen flyplass
1 # Snøen legger seg i store fonner
0 # Stor forskjell i lufttrykk mellom to steder # Lufta strømmer fra høyt mot lavt trykk.
0 # Et kraftig lavtrykk kommer inn fra havet
0 # Sola varmer land og hav ulikt # Det gir forskjell i lufttrykk.
0 # Lufttrykket faller raskt ute på havet` },
    { n: [2, 5], sp: "Er dette belegg, eller er det bare en mening?", k: ["Belegg", "Mening"], hint: "Kan andre sjekke det ved å se, telle eller måle?", t: `0 # Vi telte 14 arter i enga
0 # Termometeret viste minus 3 grader
0 # Isen var borte etter 12 minutter
0 # Sju av ti planter overlevde
0 # Vannet i bekken steg 20 cm på en natt
0 # Bildet viser spor etter en gaupe
1 # Enga er den fineste i bygda
1 # Det er altfor kaldt om vinteren
1 # Is er bedre enn sjokolade
1 # Planter er kjedelige
1 # Bekken burde vært større
1 # Gauper er kulere enn rever` }
  ],
  V: { Q: 3.6 },
  X: [[2.2, 1, 5, samvarQ], [2.4, 1, 5, argdelQ], [1.9, 1, 5, styrkeQ], [1.8, 2, 5, lureQ], [2.2, 1, 5, kildeQ], [1.8, 1, 5, dataQ(D7A)]]
});

/* ============================== MODELLER ============================== */
/* Modeller: grad # modellen # det den viser godt # det den ikke viser # galt om «viser»|galt om «viser» */
const MOD7 = R(`1 # en globus # hvor land og hav ligger på den runde jorda # hvor varmt det er inni jorda # hvor mange mennesker som bor i hvert land|hvordan været blir i morgen
1 # et kart over byen # hvor gatene ligger i forhold til hverandre # hvor mange som går på gata akkurat nå # hvor høyt det støyer i gatene|hvordan husene ser ut inni
1 # et plastskjelett i klasserommet # hvilken form knoklene har, og hvor de sitter # at ekte knokler er levende og kan vokse # hvordan blodet renner i kroppen|hvor sterk personen var
2 # en modell av solsystemet i en skoeske # rekkefølgen på planetene # de riktige avstandene # hvor varmt det er på hver planet|hvor lang tid hver planet bruker rundt sola
2 # et byggesett av et molekyl med kuler og pinner # hvilke atomer som er festet til hverandre # den virkelige størrelsen og fargen på atomene # hvor kaldt stoffet er|hvordan stoffet lukter
2 # et næringsnett på et ark # hvem som spiser hvem # hvor mange dyr det er av hver art # hvor gamle dyrene blir|hvor raskt dyrene løper
3 # tegningen av partikler som runde kuler # at partiklene ligger tett i et fast stoff # hvordan partiklene ser ut på ordentlig # hva stoffet koster|hvilken farge stoffet har
3 # en liten bil i en vindtunnel # hvordan lufta strømmer rundt bilen # hvor god bilen er å sitte i # hvor mye bensin det er på tanken|hvor pen bilen blir
3 # en vulkan av bakepulver og eddik # at gass kan presse stoff ut av en åpning # hvorfor en ekte vulkan får utbrudd # hvor varm ekte lava er|hvordan magma blir til dypt nede
4 # et dataprogram som regner ut været i morgen # hva som sannsynligvis skjer de nærmeste dagene # nøyaktig hvilket minutt regnet starter hos deg # hva folk synes om været|hvordan været var for hundre år siden
4 # et byggverk av papp i liten utgave # hvor kreftene samler seg når vi legger på vekt # hvordan regn og rust virker i mange år # hvem som skal bo i huset|hvor lang tid det tar å bygge
4 # et diagram over vannets kretsløp # hvordan vannet flytter seg # hvor lenge hver vanndråpe er i havet # hvor mye det regner hos deg i dag|hva vannet i springen koster
5 # en modell av hvordan en smitte sprer seg # hvordan antall syke kan øke og synke # hvem akkurat det er som blir syk # hvilke symptomer hver enkelt får|hvilken medisin som smaker best
5 # en klimamodell # hvordan temperaturen kan endre seg over mange tiår # om det blir finvær på en bestemt dag i 2060 # hva politikerne kommer til å bestemme|hvilke klær folk går med da
5 # kjernemodellen av atomet # at atomet har en liten kjerne med elektroner rundt # at elektronene er en sky, og ikke går i faste baner # hvor kaldt det er rundt atomet|hvilken lukt hvert atom har`).map(([n, m, ja, nei, galt]) => ({ n: +n, m, ja, nei, galt: D(galt) }));
const modellQ = (r, n) => { const x = r.av(MOD7.filter(y => Math.abs(y.n - n) < 2)), viser = r.sjanse(.45), los = `${stor1(x.m)} viser ${x.ja}. Den viser *ikke* ${x.nei}. Alle modeller er forenklet.`; return viser ? { type: "valg", sp: `Tenk på **${x.m}**. Hva er modellen laget for å vise?`, svar: x.ja, feil: [x.nei, ...x.galt], losning: los, hint: "Hva kan du se eller finne ut ved å bruke modellen?" } : { type: "valg", sp: `Tenk på **${x.m}**. Hva er en **svakhet** ved modellen?`, svar: `Den viser ikke ${x.nei}`, feil: [`Den viser ${x.ja}`, "Den er laget av mennesker", "Den er ikke like stor som det virkelige"], hvis: { "Den er ikke like stor som det virkelige": "Det er ofte meningen! En modell kan være nyttig nettopp fordi den er mindre eller større.", "Den er laget av mennesker": "Alle modeller er laget av mennesker. Det gjør dem ikke dårlige." }, losning: los, hint: "Hva kan du **ikke** finne ut ved å bruke den?" }; };
// Målestokk og forstørrelse
const stokkQ = (r, n) => {
  const v = r.des(0, 1, 2);
  if (n < 3 || v < .4) { const m = r.av(n < 2 ? [[1000, 10], [10000, 100]] : [[1000, 10], [5000, 50], [10000, 100], [20000, 200], [50000, 500]]), cm = r.hel(2, 9); return { type: "tall", sp: `På kartet er **1 cm** det samme som **${tall(m[1])} m** ute i naturen. Stien er ${cm} cm på kartet.\n\nHvor lang er stien i virkeligheten?`, svar: cm * m[1], enhet: "m", losning: `$${cm}\\cdot${tall(m[1])}=${tall(cm * m[1])}$. Kartet er en modell i målestokken 1 : ${tall(m[0])}. Alt er ${tall(m[0])} ganger større ute.`, hint: "Hver centimeter på kartet er verdt like mange meter." }; }
  if (v < .7) { const [hva, mm, f] = r.av([["en celle", .02, 1000], ["en bille", 8, 10], ["et valmuefrø", 1, 50], ["et øye på en flue", .5, 100], ["en maur", 5, 20], ["et sandkorn", .5, 40]]), s = +(mm * f).toFixed(2); return { type: "tall", sp: `En modell viser ${hva} **${tall(f)} ganger større** enn i virkeligheten. Modellen er ${tall(s)} mm lang.\n\nHvor lang er ${hva} på ordentlig?`, svar: mm, enhet: "mm", losning: `$${tall(s)}:${tall(f)}=${tall(mm)}$. Her er modellen **større** enn det den viser. Da er det lettere å se delene.`, hint: `Det virkelige er ${tall(f)} ganger mindre. Del på ${tall(f)}.` }; }
  const [p, d, a] = r.av([["Merkur", 3.5, 42], ["Venus", 8.7, 78], ["jorda", 9.2, 107], ["Mars", 4.9, 164], ["Jupiter", 100, 559]]), q = [["Merkur", 3.5, 42], ["Venus", 8.7, 78], ["jorda", 9.2, 107], ["Mars", 4.9, 164], ["Jupiter", 100, 559]].filter(x => x[0] !== p); const y = r.av(q), [n1, n2] = a > y[2] ? [[p, a], y.slice(0, 3)] : [[y[0], y[2]], [p, d, a]]; const a1 = n1[1], a2 = n2[2];
  return { type: "tall", sp: `Klassen lager en modell der sola er en ball på 1 meter. Alt er krympet like mye.\n\nHvor langt er det mellom banene til ${n1[0]} og ${n2[0]} i modellen?`, fig: F.tabell([["Himmellegeme", "Diameter", "Fra sola"], ["Merkur", "3,5 mm", "42 m"], ["Venus", "8,7 mm", "78 m"], ["jorda", "9,2 mm", "107 m"], ["Mars", "4,9 mm", "164 m"], ["Jupiter", "100 mm", "559 m"]]), svar: a1 - a2, enhet: "m", losning: `$${a1}-${a2}=${a1 - a2}$. Derfor viser nesten ingen bilder riktig størrelse og riktig avstand samtidig. Da hadde ikke planetene vært synlige på arket.`, hint: "Bruk tallene i kolonnen «Fra sola»." };
};
// Modellen sier, vi måler: hvor passer modellen, og hvor gjør den ikke det?
const PROV7 = [
  { n: [2, 5], hva: "En klasse laget en modell av hvordan suppa kjøles ned.", x: "Tid", ex: "min", y: "°C", xs: [0, 10, 20, 30, 40], mod: [70, 60, 50, 40, 30], ekte: [70, 58, 49, 43, 39], svikt: 4, hvorfor: "Modellen sier at temperaturen synker like mye hele tiden. I virkeligheten går det saktere og saktere når suppa nærmer seg romtemperaturen.", bedre: "La suppa kjøles saktere mot slutten", feil: ["La suppa kjøles mye fortere mot slutten", "Bytte ut suppa med en annen suppe", "Stryke målingene som ikke passer"] },
  { n: [2, 5], hva: "En klasse laget en modell der bønneplanten vokser like mye hver uke.", x: "Uke", ex: "", y: "cm", xs: [1, 2, 3, 4, 5], mod: [4, 8, 12, 16, 20], ekte: [4, 9, 13, 16, 17], svikt: 4, hvorfor: "Planten kunne ikke vokse like fort for alltid. I uke 5 brukte den kreftene på blomster.", bedre: "La veksten gå saktere mot slutten", feil: ["Si at planten vokste feil i uke 5", "La planten vokse dobbelt så fort", "Måle planten i millimeter i stedet"] },
  { n: [3, 5], hva: "En modell sier at en ball faller fortere og fortere, og den regner ikke med luft. En klasse slapp en strandball.", x: "Høyde", ex: "m", y: "s", xs: [1, 2, 4, 8], mod: [.45, .64, .9, 1.28], ekte: [.47, .7, 1.1, 1.9], svikt: 3, hvorfor: "Strandballen er stor og lett. Lufta bremser den mest når farten blir stor.", bedre: "Ta med luftmotstanden i modellen", feil: ["Ta med fargen på ballen i modellen", "Slippe ballen fra lavere høyder", "Runde av alle tidene til hele sekunder"] },
  { n: [3, 5], hva: "Forskere laget en modell av hvor mange rådyr det blir i et område.", x: "År", ex: "", y: "rådyr", xs: [1, 2, 3, 4, 5], mod: [50, 65, 85, 110, 143], ekte: [50, 66, 83, 108, 71], svikt: 4, hvorfor: "Det fjerde året kom det en snørik vinter. Den var ikke med i modellen.", bedre: "Ta med snødybden om vinteren", feil: ["Ta bort det femte året fra tabellen", "La modellen vokse enda raskere", "Bruke elg i stedet for rådyr"] }
];
const provQ = (r, n) => { const x = r.av(PROV7.filter(y => n >= y.n[0])), xv = v => x.x === "Tid" ? `etter ${tall(v)} min` : x.x === "Høyde" ? `fra ${tall(v)} meter` : `i ${x.x.toLowerCase()} ${tall(v)}`, fig = F.tabell([[x.ex ? `${x.x} (${x.ex})` : x.x, `Modellen (${x.y})`, `Målt (${x.y})`], ...x.xs.map((v, i) => [tall(v), tall(x.mod[i]), tall(x.ekte[i])])]); return n < 4 && r.sjanse(.6) || r.sjanse(.4) ? { type: "valg", sp: `${x.hva}\n\nHvor passer modellen **dårligst** med målingene?`, fig, svar: xv(x.xs[x.svikt]), feil: x.xs.slice(0, -1).map(xv).slice(-3), losning: `Der er forskjellen størst: Modellen sa ${tall(x.mod[x.svikt])}, og målingen ble ${tall(x.ekte[x.svikt])}. ${x.hvorfor}`, hint: "Finn raden der de to tallene er lengst fra hverandre." } : { type: "valg", sp: `${x.hva}\n\nHvordan kan modellen bli **bedre**?`, fig, svar: x.bedre, feil: x.feil, losning: `${x.hvorfor} Når virkeligheten og modellen er uenige, er det modellen som må forandres.`, hint: "Hva skjer i virkeligheten, som modellen ikke tar med?" }; };
// Værvarsel: hva prosenten betyr
const regnQ = (r, n) => { const p = r.av([20, 30, 40, 60, 70, 80, 90]), d = r.av([10, 20, 30]), s = p * d / 100; return n < 4 || r.sjanse(.5) ? { type: "tall", sp: `Værmodellen sier **${p} % sjanse for regn**. Tenk deg ${d} dager med akkurat det varselet.\n\nOmtrent hvor mange av dem bør det regne på, hvis modellen er god?`, svar: s, enhet: "dager", losning: `${p} % av ${d} er ${tall(s)}. Kommer det regn på omtrent ${tall(s)} av ${d} slike dager, er modellen god, også når du ble våt på en dag med liten sjanse.`, hint: `${p} % betyr ${p} av 100.` } : { type: "valg", sp: `Værmodellen sa ${p} % sjanse for regn. ${p > 50 ? "Det kom ikke en dråpe" : "Det regnet hele dagen"}. Var modellen dårlig?`, svar: "Vi må se på mange slike dager for å vite det", feil: ["Ja, for den tok feil den ene dagen", "Nei, for modeller kan aldri ta feil", "Ja, for den burde ha sagt 0 % eller 100 %"], losning: `${p} % er ikke 0 og ikke 100. Vi tester modellen ved å samle mange dager med ${p} % og telle hvor ofte det regnet.`, hint: `Hvor mange av 10 slike dager bør det regne på?` }; };
const populasjonQ = (r, n) => { const x = r.av([.4, .5, .6, .7]), K = r.av([150, 200, 250, 300, 350, 400]), i = r.sjanse(.5); return i ? { type: "sim", sp: `Harene i skogen flater ut på **${K} harer**. Velg modellen som tar med at maten tar slutt, og still bæreevnen (så mange det er mat til) riktig.`, sim: "populasjon", start: { type: "eks", r: x, K: K > 250 ? 100 : 500 }, vis: ["type", "K"], maal: { baereevne: K, slutt: [K * .85, K * 1.02] }, riktige: { type: "log", K }, losning: `Med bæreevne ${K} flater kurven ut på ${K} harer. Modellen «uten grense» passer bare i starten, når det er nok mat til alle.`, hint: "Se etter en kurve som flater ut." } : { type: "valg", sp: "Modellen «uten grense» sier at det blir flere og flere harer for alltid. Når kan den likevel være nyttig?", fig: F.sim("populasjon", { type: "eks", r: x, K }, { vis: ["r"] }), svar: "I starten, når det er få dyr og nok mat", feil: ["Om hundre år, når skogen er full", "Når det er mange rovdyr i skogen", "Aldri, for den er feil på slutten"], losning: "En modell kan passe godt i noen situasjoner og dårlig i andre. Den som bruker modellen, må vite **når** den gjelder.", hint: "Når merker ikke dyrene at maten kan ta slutt?" }; };
Object.assign(FIG, {
  slagmod: () => F.tabell([["Slags modell", "Eksempel"], ["gjenstand", "globus, plastskjelett"], ["tegning", "vannets kretsløp"], ["tall og formel", "fart = strekning : tid"], ["dataprogram", "værvarselet"], ["bilde i hodet", "partikler som små kuler"]]),
  ring: () => F.flyt(["Lag en modell", "La modellen forutsi noe", "Mål i virkeligheten", "Passer det ikke? Gjør modellen bedre"], { farger: ["bla", "lilla", "gronn", "oransje"], ring: true }),
  vaertab: () => F.tabell([["Dag", "Modellen sa", "Målt"], ["i morgen", "14 °C", "14 °C"], ["om 5 dager", "15 °C", "12 °C"], ["om 14 dager", "17 °C", "9 °C"]])
});
lag({
  id: "nf7-modeller", kap: "Tenke som en forsker", navn: "Modeller", ikon: "🌐", om: "Hva de viser, hva de ikke viser, og hvordan de blir bedre.",
  forklar: () => [
    { t: "En globus er rund som jorda. Men den er ikke varm inni, det bor ingen på den, og Mount Everest er for lite til at du kan kjenne det. Globusen er en **modell**: en forenkling som viser noe viktig og hopper over resten." },
    { t: "Modeller finnes i mange slag. Noen kan du ta på. Andre er tegninger, regnestykker eller dataprogrammer. Noen har du bare i hodet.", f: FIG.slagmod() },
    { t: "Se på denne modellen av solsystemet. Den viser **størrelsene** riktig. Men da må avstandene være feil! Var jorda en ert på 9 mm, måtte sola ha stått over 100 meter unna.", f: F.bilde("storrelse", { navn: true }) },
    { t: "Derfor spør vi alltid to ting: Hva viser modellen **godt**? Og hva viser den **ikke**? Et kart viser gatene, men ikke hvem som går der. En modell er ikke dårlig fordi den er enkel. Den er dårlig hvis den er feil om det du skal bruke den til." },
    { t: "En modell kan **testes**. La den forutsi noe, og mål etterpå. Passer det ikke, er det modellen som må forandres, ikke virkeligheten. Slik går det rundt og rundt.", f: FIG.ring() },
    { t: "Prøv to modeller av hvor mange harer det blir i en skog. Bytt mellom **uten grense** og **med bæreevne** (så mange dyr det er mat til). Hvilken ligner mest på virkeligheten etter lang tid?", f: F.sim("populasjon", { type: "eks", r: .5, K: 300 }) },
    { t: "Atomet er et godt eksempel. Forskerne har byttet modell mange ganger, fordi nye forsøk viste noe de gamle modellene ikke kunne forklare. Trykk på modellene.", f: F.bilde("modeller", { utforsk: { dalton: ["Kulemodellen", "Atomet er en liten, hard kule. Den er fortsatt nyttig når vi tenker på faste stoffer, væsker og gasser."], thomson: ["Rosinbollen", "Elektronene ligger som rosiner i en bolle. Modellen kom fordi forskerne hadde oppdaget elektronet."], rutherford: ["Kjernemodellen", "Et forsøk viste at nesten hele massen er samlet i en bitteliten kjerne."], bohr: ["Skallmodellen", "Elektronene er ordnet i skall. Den bruker vi mye på skolen."], sky: ["Elektronskyen", "Elektronene er en sky rundt kjernen. Den passer best med målingene, men er vanskeligst å bruke."] } }) },
    { t: "Værvarselet er en datamodell. Den regner ut hva lufta kommer til å gjøre. Små feil i starten vokser seg større for hver dag. Derfor er varselet for i morgen mye sikrere enn det for om to uker. Tabellen er et tenkt eksempel.\n\n**Husk:** alle modeller er forenklet. Spør hva de viser, hva de ikke viser, og om de er testet mot målinger.", f: FIG.vaertab() }
  ],
  Q: `1 # Hva er en **modell** i naturfag? # En forenkling som viser noe viktig # En nøyaktig kopi med alle detaljer på plass|Et forsøk som alltid gir det svaret vi vil ha|En regel som ingen har lov til å endre # En modell tar med det viktigste og hopper over resten.
1 # Hvorfor lager vi modeller av ting som er veldig **små**? # Så vi kan se for oss det vi ikke kan se # Så tingene blir mye mindre enn de er|Så vi slipper å lære hva tingene heter|Så ingen får se hvordan de ser ut # Et atom er altfor lite til å se. En modell gjør det lettere å tenke på det. # Kan du se et atom med øynene?
1 # Hvilken av disse er en modell? # Et plastskjelett i klasserommet # Et ekte tre ute i skogen|En levende gullfisk i en bolle|Regnet som faller på taket ditt # Plastskjelettet viser formen på knoklene, men det er ikke ekte. # Hvilken er laget for å ligne på noe annet?
1 # Et plastskjelett viser formen på knoklene. Hva viser det **ikke**? # At knoklene er levende # Hvor knoklene sitter i kroppen|Hvor mange fingre vi har|At hodeskallen er rund # Ekte knokler har blod og celler, og de kan vokse og gro. # Hva er forskjellen på plast og en ekte knokkel?
2 # Målingene passer ikke med modellen. Hva bør forandres? # Modellen # Målingene|Virkeligheten|Målingene og virkeligheten # Først sjekker du om målingene er gjort riktig. Er de det, må modellen bli bedre. # Hva kan vi bestemme over?
2 # Hvorfor er varselet for i morgen sikrere enn det for om ti dager? # Små feil i starten vokser for hver dag # Været bestemmer seg først kvelden før|De som lager varselet, gjetter bare|Det er kaldere om ti dager enn i morgen # Lufta påvirkes av så mye at små unøyaktigheter blir store etter hvert.
2 # Hva er det beste med en modell som er **enkel**? # Den er lettere å forstå og bruke # Den er alltid den riktigste|Den viser alle detaljene på en gang|Den kan aldri bli bedre # En enkel modell får fram det viktigste. Trenger du flere detaljer, velger du en annen. # Hvorfor er et trikkekart nyttigere enn et flyfoto når du skal med trikken?
2 # Kan to ulike modeller av samme ting begge være nyttige? # Ja, de kan vise ulike sider # Nei, én av dem må være juks|Nei, det kan bare finnes én modell|Ja, men bare hvis de er like store # Et veikart og et værkart viser samme sted, men de brukes til ulike ting.
3 # Hvorfor er vanlige bilder av solsystemet feil om **avstandene**? # Riktig avstand ville gjort planetene usynlig små # Ingen vet hvor langt unna planetene er|Planetene bytter plass hele tiden|Kunstnerne har glemt å måle # Var jorda 1 cm på arket, måtte sola vært mer enn 100 meter unna. # Tenk på hvor stort arket måtte vært.
3 # Partikkelmodellen tegner partiklene som runde kuler. Er de det? # Nei, men modellen er likevel nyttig # Ja, alle partikler er små runde baller|Nei, så modellen bør aldri brukes|Ja, men bare når stoffet er flytende # Et vannmolekyl er ikke rundt. Men kuler er nok til å forklare hvorfor is er hard og vann renner.
3 # Hva betyr det at en modell **forutsier** noe? # Den sier hva som bør skje, før vi måler # Den forklarer hva som skjedde i går|Den gjentar det vi nettopp har målt|Den gjetter helt uten noen regler # Når modellen forutsier riktig mange ganger, stoler vi mer på den.
3 # Et trikkekart har rette streker og like langt mellom alle stoppene. Hva er det dårlig til? # Å finne ut hvor langt det er å gå # Å finne ut hvor du må bytte linje|Å telle hvor mange stopp det er|Å se hvilken rekkefølge stoppene har # Avstandene på et slikt kart er ikke riktige. Til å planlegge en tur med trikken er det supert.
4 # Ingeniører tester en liten modell av en bro i vind. Hvorfor bygger de ikke bare den ekte med en gang? # Det er billigere og tryggere å finne feilene først # Den ekte broen vil aldri møte vind|En liten bro tåler alltid mer enn en stor|Modellen skal brukes av små biler etterpå # Modeller brukes når det virkelige er for dyrt, for farlig, for stort eller for sent å prøve seg fram med.
4 # To værmodeller er helt uenige om lørdagen. Hva forteller det? # At været på lørdag er usikkert # At det kommer to slags vær samtidig|At begge modellene er ubrukelige|At været ikke følger naturlovene # Meteorologene kjører modellen mange ganger med små endringer. Blir svarene ulike, er varselet usikkert.
4 # En modell passer godt med alt vi har målt til nå. Er den da bevist for alltid? # Nei, nye målinger kan vise at den må endres # Ja, for en modell kan ikke endres senere|Ja, hvis den er laget av mange forskere|Nei, for modeller er bare gjetting # Forskerne stoler mye på en slik modell, men de er åpne for noe nytt. Slik ble atommodellen bedre. # Tenk på modellene av atomet.
4 # Du skal forklare en seksåring hvorfor det blir natt. Hva er den beste modellen? # En ball som snurrer foran en lampe # En liste med klokkeslett for solnedgang|En formel for hvor fort jorda snurrer|Et kart over nattbusser i byen # Velg modell etter hva den skal brukes til, og hvem som skal bruke den.
5 # En smittemodell sa at 10 000 ville bli syke. Alle ble derfor mer forsiktige, og bare 2000 ble syke. Var modellen dårlig? # Nei, folk endret det modellen regnet med # Ja, for 10 000 og 2000 er ulike tall|Ja, for modeller skal alltid treffe helt|Nei, for det var egentlig 10 000 syke # Modellen svarte på «hva skjer hvis ingen gjør noe?». Advarselen gjorde at folk gjorde noe. # Gjorde folk det samme som modellen regnet med?
5 # En modell er laget med data fra Norge. Hvorfor må vi være forsiktige med å bruke den i Sahara? # Forholdene er helt andre enn der den er testet # Modeller virker ikke utenfor Europa|Det er forbudt å bruke norske data i utlandet|Sahara er for stort til å ha noen modell # En modell gjelder for situasjoner som ligner dem den er laget og testet for.
5 # Hvorfor kan vi ikke spå været på en bestemt dag om 30 år, men si noe om **klimaet** da? # Klima er gjennomsnittet over mange år # Klimaet er det samme som været i morgen|Været har ingen regler, men det har klimaet|Forskerne har allerede målt klimaet om 30 år # Det er som terninger: Du kan ikke vite neste kast, men du vet omtrent hvor mange seksere det blir på 600 kast. # Tenk på ett terningkast og på 600 kast.
5 # Hva er den beste testen av en ny modell? # Å se om den treffer på målinger den ikke er laget av # Å se om den passer med målingene den er laget av|Å spørre den som laget den om den er god|Å se om den er finere tegnet enn den gamle # En modell passer nesten alltid med dataene den er laget av. Den ekte prøven er noe nytt.`,
  P: `1 # En modell er en forenkling. # En modell viser alt akkurat som det er.
1 # Et kart er en modell. # Bare ting du kan ta på, er modeller.
2 # En modell kan være større enn det den viser. # En modell er alltid mindre enn det den viser.
2 # Når modellen ikke passer med målingene, må den endres. # Når modellen ikke passer, må vi endre målingene.
3 # Partikler er ikke egentlig fargede kuler. # Partikler er små, fargede kuler på ordentlig.
3 # En modell kan være nyttig selv om den ikke er helt riktig. # En modell som ikke er helt riktig, er ubrukelig.
3 # Gode modeller kan forutsi noe vi ikke har målt ennå. # Modeller kan bare vise det vi vet fra før.
4 # 70 % sjanse for regn betyr at det ofte, men ikke alltid, regner. # 70 % sjanse for regn betyr at det regner helt sikkert.
4 # Flere modeller av samme ting kan være nyttige. # Det kan bare finnes én modell av hver ting.
5 # Alle modeller gjelder innenfor noen grenser. # En god modell gjelder alltid og overalt.`,
  B: `1 # modell # en forenkling som viser noe viktig
1 # globus # en rund modell av jorda
2 # målestokk # hvor mye noe er krympet eller forstørret
2 # forutsi # si hva som bør skje, før det skjer
3 # simulering # et dataprogram som etterligner virkeligheten
3 # begrensning # noe en modell ikke kan vise
3 # forenkling # å ta med det viktige og hoppe over resten
4 # usikkerhet # hvor mye svaret kan bomme
4 # bæreevne # så mange dyr det er mat og plass til`,
  K: `1 # Sorter etter størrelse i virkeligheten, fra minst til størst. # et atom|en celle|en maur|en globus # Modeller av små ting blir laget større. En globus er laget mye mindre enn jorda.
2 # Slik blir en modell bedre. Sett stegene i rekkefølge. # Lag en enkel modell|La den forutsi noe|Mål i virkeligheten|Rett på det som ikke stemte # Test, lær og forbedre.
3 # Atomet har fått mange modeller. Sorter fra eldst til nyest. # en hard kule|en bolle med rosiner|en liten kjerne med elektroner rundt|en sky av elektroner # Hver modell kom fordi nye forsøk viste noe den gamle ikke kunne forklare.
4 # Slik lages et værvarsel. Hva kommer først? # Mål været mange steder|Mat tallene inn i en datamodell|La modellen regne framover|Sammenlign varselet med det som skjedde # Uten gode målinger i starten blir ikke modellen god.`,
  Y: `1 # En modell er en [forenkling|kopi|gjetning] av virkeligheten. En globus er en modell av [jorda|månen|sola].
2 # Når modellen og målingene er uenige, må vi endre [modellen|målingene|virkeligheten].
3 # En modell som kan [forutsi|glemme|skjule] noe riktig før vi har målt det, stoler vi [mer|mindre] på.
4 # Varselet for i morgen er [sikrere|mer usikkert] enn varselet for om to uker, for små feil [vokser|forsvinner] med tiden.
5 # En modell gjelder innenfor noen [grenser|farger|bøker]. Den må testes på målinger den [ikke|bare] er laget av.`,
  S: [
    { n: [1, 5], sp: "Er dette en modell eller det virkelige?", k: ["Modell", "Virkelig"], hint: "Er tingen laget for å vise noe annet?", t: `0 # et kart over Norge
0 # en dukke til førstehjelpskurs
0 # tegningen av et atom
0 # et dataprogram som viser en flom
0 # et tog i miniatyr
0 # en globus
0 # et diagram over blodomløpet
1 # et eple på treet
1 # en foss i fjellet
1 # månen på himmelen
1 # hjertet i brystet ditt
1 # en maur i skogen
1 # snøen på bakken` },
    { n: [2, 5], sp: "Er dette en grunn til å stole **mer** eller **mindre** på en modell?", k: ["Mer", "Mindre"], hint: "Er modellen prøvd mot virkeligheten?", t: `0 # Den har truffet riktig mange ganger
0 # Den er testet på nye målinger
0 # De som lagde den, forteller hva den ikke kan
0 # Andre forskere får samme svar med sin modell
0 # Den er laget med svært mange målinger
1 # Ingen har sammenlignet den med målinger
1 # Den brukes langt utenfor det den er laget for
1 # De som lagde den, holder reglene hemmelig
1 # Den bommet på tre av fire målinger
1 # Den er laget med bare to målinger` }
  ],
  X: [[2.6, 1, 5, modellQ], [2.2, 1, 5, stokkQ], [1.8, 2, 5, provQ], [1.3, 2, 5, regnQ], [1.3, 3, 5, populasjonQ]]
});

/* ============================== SLIK BLIR KUNNSKAP TIL ============================== */
/* Gamle ideer og nye funn: grad # den gamle ideen # funnet # det vi vet nå */
const SKIFT = R(`1 # Sola går rundt jorda # I kikkerten så Galilei måner som gikk rundt Jupiter # Jorda og de andre planetene går rundt sola
1 # Mus og maur blir til av skitt og gammelt brød # Lukkede glass med kokt suppe ble ikke fulle av liv # Alt levende kommer fra noe annet levende
1 # Sykdommer kommer av vond lukt # I mikroskopet fant forskerne bakterier hos de syke # Mange sykdommer skyldes bakterier og virus
2 # Kontinentene har alltid ligget stille # På havbunnen fant de fjellrygger der ny havbunn blir til # Kontinentene flytter seg noen centimeter i året
2 # Alle dinosaurer var nakne øgler # I Kina ble det funnet fossiler med avtrykk av fjær # Mange dinosaurer hadde fjær, og fuglene er etterkommere
2 # Planter er laget av jord # En pil i en potte ble 74 kg tyngre, men jorda var nesten like tung # Planter bygger seg opp av vann og karbondioksid
3 # Atomet er en hard kule som ikke kan deles # Forsøk viste små, negative partikler inni atomene # Atomet har en kjerne og elektroner
3 # Magesår kommer bare av stress # En bakterie ble funnet i magen til nesten alle som var syke # Mange magesår skyldes en bakterie og kan kureres
3 # Melkeveien er hele universet # Edwin Hubble målte at stjernetåken Andromeda ligger langt utenfor # Det finnes svært mange galakser
4 # Når ved brenner, slipper den ut et ildstoff # Nøyaktige vekter viste at metall blir tyngre når det brenner # Ved brenning går stoffet sammen med oksygen
4 # Kjernen i jorda er flytende tvers igjennom # Inge Lehmann studerte jordskjelvbølger som bøyde av på en uventet måte # Innerst er det en fast kjerne
4 # Vi blir født med alle hjernecellene våre ferdig koblet # Bilder av hjernen viste at koblingene endrer seg når vi lærer # Hjernen kan formes hele livet
5 # Gassene i spraybokser forsvinner uten å gjøre skade # Målinger over Antarktis viste et hull i ozonlaget # Gassene brøt ned ozonlaget, og de ble forbudt
5 # Bare mennesker bruker redskaper # Jane Goodall så sjimpanser fiske termitter med gresstrå # Flere dyr lager og bruker enkle redskaper
5 # Alt liv trenger sollys # Ubåter fant tette samfunn av dyr ved varme kilder på det mørke havdypet # Noe liv får energi fra stoffer i stedet for fra lys`).map(([n, gml, funn, naa]) => ({ n: +n, gml, funn, naa }));
const skiftQ = (r, n) => { const l = SKIFT.filter(y => Math.abs(y.n - n) < 2), x = r.av(l), andre = r.trekk(l.filter(z => z !== x), 3), los = `**Før:** ${x.gml}. **Funnet:** ${x.funn}. **Nå:** ${x.naa}.`; return r.sjanse(.55) ? { type: "valg", sp: `Før trodde mange dette: **${x.gml}**.\n\nHva fikk forskerne til å skifte mening?`, svar: x.funn, feil: andre.map(z => z.funn), losning: los, hint: "Hvilket funn handler om det samme som den gamle ideen?" } : { type: "valg", sp: `Funnet: *${x.funn}.*\n\nHvilken gammel idé ble forkastet?`, svar: x.gml, feil: andre.map(z => z.gml), losning: los, hint: "Hvilken idé passer ikke lenger, når du vet dette?" }; };
const skiftPar = (r, n) => { const l = r.trekk(SKIFT.filter(y => Math.abs(y.n - n) < 2), 3), k = r.sjanse(.5) ? ["gml", "naa", "Hva tror forskerne i dag? Finn den nye kunnskapen til hver gamle idé."] : ["funn", "naa", "Hvilken kunnskap førte funnet til?"]; return { type: "par", sp: k[2], par: l.map(x => [x[k[0]], x[k[1]]]), losning: l.map(x => `${x.gml} → ${x.naa}.`).join("\n") }; };
/* Oppdagelser på tidslinja: år (minus = før vår tidsregning) # hva # grad */
const AAR7 = R(`-240 # Eratosthenes regner ut omkretsen av jorda # 3
1020 # Ibn al-Haytham viser at lys går inn i øyet # 4
1543 # Kopernikus setter sola i midten # 1
1610 # Galilei ser månene til Jupiter # 1
1665 # Robert Hooke ser celler i kork # 1
1687 # Isaac Newton beskriver tyngdekraften # 2
1796 # Den første vaksinen blir prøvd # 1
1859 # Charles Darwin gir ut boka om artenes opprinnelse # 1
1869 # Dmitrij Mendelejev lager periodesystemet # 2
1895 # Wilhelm Röntgen oppdager røntgenstrålene # 2
1912 # Alfred Wegener foreslår at kontinentene flytter seg # 2
1928 # Alexander Fleming finner penicillin # 1
1936 # Inge Lehmann oppdager jordas indre kjerne # 4
1953 # Formen på DNA blir kjent # 2
1957 # Den første satellitten går i bane # 1
1985 # Forskere oppdager hullet i ozonlaget # 3
2012 # En ny genteknikk, CRISPR, blir beskrevet # 5
2015 # Gravitasjonsbølger blir målt for første gang # 5`).map(([a, t, n]) => [+a, t, +n]);
const aarN = a => a < 0 ? `ca. ${-a} før vår tidsregning` : String(a);
const tidQ = (r, n) => { const l = AAR7.filter(x => x[2] <= n + 1), k = r.trekk(l, n < 3 ? 3 : 4).sort((a, b) => a[0] - b[0]), nok = k.every((x, i) => !i || x[0] - k[i - 1][0] > (n < 4 ? 40 : 12)); if (!nok) return tidQ(r, n); return n > 1 && r.sjanse(.35) ? (() => { const [a, b] = [k[0], k[k.length - 1]]; return a[0] < 0 ? tidQ(r, n) : { type: "tall", sp: `${a[1]} (${a[0]}). ${b[1]} (${b[0]}).\n\nHvor mange år gikk det mellom dem?`, svar: b[0] - a[0], enhet: "år", losning: `$${b[0]}-${a[0]}=${b[0] - a[0]}$. Ny kunnskap bygger på gammel, og det kan ta lang tid.`, hint: "Trekk det tidligste årstallet fra det seneste." }; })() : { type: "rekke", sp: "Sett oppdagelsene i rekkefølge, fra den **eldste** til den **nyeste**.", svar: k.map(x => x[1]), losning: k.map(x => `${aarN(x[0])}: ${x[1]}`).join("\n"), hint: "Tenk på hvilke hjelpemidler de måtte ha: bare øyne og staver, kikkert, mikroskop eller datamaskin?" }; };
// Eratosthenes: omkretsen av en kule ut fra en vinkel
const omkretsQ = (r, n) => { const [v, del] = r.av([[36, 10], [18, 20], [30, 12], [9, 40], [12, 30], [24, 15], [40, 9], [45, 8], [60, 6]]), km = r.av([200, 300, 500, 600, 800, 1000]); return n < 4 || r.sjanse(.4) ? { type: "tall", sp: `En hel runde er 360°. Skyggen viser at to byer ligger **${v}°** fra hverandre på kula.\n\nHvor mange slike biter trengs det for å komme helt rundt?`, svar: del, losning: `$360:${v}=${del}$. Eratosthenes fant 7,2°, og det er en femtidel av hele runden.`, hint: `Hvor mange ganger går ${v} opp i 360?` } : { type: "tall", sp: `På en annen planet bruker du metoden til Eratosthenes. To steder ligger ${v}° fra hverandre, og det er ${tall(km)} km mellom dem.\n\nHvor langt er det **rundt hele planeten**?`, svar: del * km, enhet: "km", losning: `$360:${v}=${del}$. Det trengs ${del} slike biter. $${del}\\cdot${tall(km)}=${tall(del * km)}$ km. På jorda blir det $50\\cdot800=40\\,000$ km.`, hint: `Finn først ut hvor mange ganger ${v}° går opp i 360°.` }; };
const D7H = [
  { n: [1, 5], hva: "Lege Ignaz Semmelweis i Wien telte hvor mange av 100 fødende kvinner som døde av barselfeber. I mai 1847 begynte legene å vaske hendene (tall fra boka hans, 1861).", x: ["År", ""], y: ["Døde av 100", ""], xs: ["1845", "1846", "1847", "1848"], ys: [6.9, 11.4, 5, 1.3], vis: "soyler", regn: false, q: `1 # I hvilket år døde det flest? # 1846 # 1845|1847|1848 # Den høyeste søylen er 1846, året før håndvasken begynte. # Finn den høyeste søylen.
2 # Hva skjedde etter at legene begynte å vaske hendene? # Langt færre døde # Flere døde|Ingenting ble endret|Alle ble friske # I 1848 døde bare litt over én av hundre. # Sammenlign 1846 og 1848.
3 # Hvorfor ville mange leger likevel ikke tro på Semmelweis? # Han kunne ikke forklare hvorfor det virket # Tallene hans viste at flere døde|De hadde allerede oppdaget bakteriene|Håndvask var forbudt i Wien # Bakterier som årsak til sykdom ble først vist flere tiår senere. Mange leger likte heller ikke å høre at de selv bar med seg smitten. # Visste noen om bakterier i 1847?
4 # Hva ville gjort belegget hans enda sterkere? # Tall fra en avdeling uten håndvask samme år # Et bilde av hendene til legene på avdelingen|Tall fra bare den beste måneden i året|En lengre forklaring uten flere tall # Han hadde faktisk en slik avdeling å sammenligne med: Der jordmødrene jobbet, døde langt færre hele tiden. # Hva trenger et forsøk for å kunne sammenligne?
5 # Hva kan vi lære av denne historien? # Gode målinger kan være riktige før noen kan forklare dem # Leger har alltid rett når mange av dem er enige|Man trenger aldri å forklare det man har funnet|Ny kunnskap blir godtatt med en gang # Vi trenger både data og forklaring. Når forklaringen kom, ble håndvask vanlig over hele verden.` },
  { n: [2, 5], hva: "Så mange måner kjente forskerne til rundt Jupiter.", x: ["År", ""], y: ["Kjente måner", ""], xs: ["1610", "1900", "1980", "2026"], ys: [4, 5, 16, 115], vis: "tabell", regn: false, q: `2 # Hvorfor har tallet økt så mye? # Vi har fått bedre teleskoper og romsonder # Jupiter lager nye måner hvert år|Månene deler seg i to når de blir gamle|Det var overskyet i gamle dager # Månene var der hele tiden. Det er **kunnskapen** og utstyret som er nytt. # Var månene der i 1610 også?
3 # Var Galilei en dårlig forsker siden han bare fant fire? # Nei, han fant det som var mulig med kikkerten sin # Ja, han burde ha telt en gang til|Ja, for de andre var lette å se|Nei, for det fantes bare fire da # Ny teknologi gir ny kunnskap. De fire han fant, er de største.
4 # Hva er mest sannsynlig om 50 år? # At vi kjenner til enda flere måner # At vi kjenner til nøyaktig 115|At vi har glemt halvparten|At det bare er fire igjen # Kunnskapen vokser når utstyret blir bedre. Slik er det med mye i naturvitenskapen.
5 # En bok fra 1990 sier at Jupiter har 16 måner. Hva er best å si om boka? # Den var riktig ut fra det de visste da # Den er full av løgn og bør kastes|Den er sannere enn det vi vet i dag|Den viser at forskere bare gjetter # Sjekk alltid **når** noe er skrevet. Kunnskap kan bli gammel uten at noen har gjort noe galt.` }
];
Object.assign(FIG, {
  skygge: () => { const cx = 180, cy = 260, R0 = 200, p = (v, r = R0) => [cx + r * Math.sin(v * Math.PI / 180), cy - r * Math.cos(v * Math.PI / 180)], v2 = 20, [ax, ay] = p(0), [bx, by] = p(-v2), [bt, bu] = p(-v2, R0 + 40), [at, au] = p(0, R0 + 40);
    return F.svg(360, 250, `<defs><clipPath id="nf7jk"><rect x="0" y="0" width="360" height="250"/></clipPath></defs><g clip-path="url(#nf7jk)"><circle cx="${cx}" cy="${cy}" r="${R0}" fill="${fv("bla")}" opacity=".25" stroke="var(--ink)" stroke-width="2"/></g>` + [40, 112, 180, 250, 320].map(x => F.linje(x, 4, x, 24, { f: "oransje", b: 3, pil: true })).join("") + F.linje(ax, ay, at, au, { b: 5, f: "graa" }) + F.linje(bx, by, bt, bu, { b: 5, f: "graa" }) + F.linje(ax, ay, cx, 245, { stiplet: true, b: 2 }) + F.linje(bx, by, p(-v2, 15)[0], p(-v2, 15)[1], { stiplet: true, b: 2 }) + F.linje(bx, by, bx - 26, by + 10, { b: 5, f: "ink" }) + F.tx(cx + 12, ay - 14, "Syene: ingen skygge", { s: 14, a: "start" }) + F.tx(4, 44, "Alexandria:", { s: 14, a: "start" }) + F.tx(4, 61, "skygge", { s: 14, a: "start" }) + F.tx(157, 128, "7,2°", { s: 14 }), { alt: "To staver på den runde jorda. Den ene har skygge, den andre ikke. Vinkelen mellom dem er 7,2 grader.", maks: 420 }); },
  wegner: () => F.flyt(["1912: Wegener foreslår at kontinentene flytter seg", "Mange ler: Hvilken kraft kan flytte et helt land?", "1952: Marie Tharp tegner havbunnen og finner en lang sprekk i fjellryggen der nede", "1960-årene: Målinger viser at ny havbunn blir til der", "I dag: GPS måler farten, noen centimeter i året"], { farger: ["bla", "rod", "lilla", "oransje", "gronn"] }),
  tidsl: () => F.tidslinje([[1543, "Kopernikus: sola i midten", "oransje"], [1665, "Hooke ser celler", "gronn"], [1859, "Darwin om artene", "bla"], [1953, "formen på DNA", "lilla"]], { fra: 1500, til: 2030 }),
  verden: () => F.tabell([["Hvem", "Hvor", "Hva"], ["Ibn al-Haytham", "Egypt", "viste ca. 1020 hvordan vi ser"], ["Inge Lehmann", "Danmark", "fant jordas indre kjerne"], ["Tu Youyou", "Kina", "fant malariamedisin med hjelp av en gammel oppskrift"], ["May-Britt og Edvard Moser", "Norge", "fant celler i hjernen som virker som et kart"]])
});
lag({
  id: "nf7-historie", kap: "Tenke som en forsker", navn: "Slik blir kunnskap til", ikon: "📜", om: "Hvordan ideer blir testet, kranglet om og byttet ut.",
  forklar: () => [
    { t: "For 400 år siden lærte folk at sola gikk rundt jorda. Var de dumme? Nei! Det *ser* jo slik ut. Kunnskap blir til litt etter litt, når noen måler, tviler og prøver på nytt. Her får du se hvordan.", f: FIG.tidsl() },
    { t: "Du trenger ikke alltid dyrt utstyr. For over 2200 år siden målte **Eratosthenes** hele jorda med en stav og en skygge. I byen Syene sto sola rett over hodet. I Alexandria, 800 km unna, ga staven en skygge. Vinkelen var 7,2°, en femtidel av en hel runde. Altså er jorda 50 · 800 = 40 000 km rundt! (Vinkelen er tegnet for stor, så du skal se den.)", f: FIG.skygge() },
    { t: "Nytt **utstyr** åpner nye dører. Kikkerten viste måner rundt Jupiter. Mikroskopet viste celler og bakterier. I dag bruker vi romsonder og datamaskiner. Mange oppdagelser kom rett etter en ny oppfinnelse." },
    { t: "Nye ideer blir ofte møtt med **tvil**. Det er bra, for ideer må tåle å bli sjekket. Men det kan ta lang tid. Se hva som skjedde med ideen om at kontinentene flytter seg.", f: FIG.wegner() },
    { t: "Det var ikke nok at Wegener så at Afrika og Sør-Amerika passer sammen som et puslespill. Han hadde også like fossiler på hver side av havet. Men han manglet en **forklaring**. Først da den kom, ble ideen godtatt. Dra i glideren og se det han så for seg.", f: F.sim("pangea", { alder: 200, navn: "ja" }) },
    { t: "Naturvitenskap er **samarbeid**. Forskere over hele verden bygger på hverandre, og de har gjort det i tusenvis av år. Noen fikk ikke æren de fortjente. Rosalind Franklin og studenten hennes tok røntgenbildet som var avgjørende for å finne formen på DNA. Hun døde før tre menn fikk nobelprisen for det i 1962, og lenge var det få som kjente navnet hennes.", f: FIG.verden() },
    { t: "Hvordan vet vi at noe stemmer? Forskere **skriver ned** alt de gjør. Andre forskere **leser og kritiserer** før det blir trykt. Så **gjentar** noen forsøket. Først når mange får det samme, kaller vi det sikker kunnskap.", f: F.flyt(["Gjør forsøket", "Skriv ned metoden", "Andre leser og kritiserer", "Andre gjentar forsøket", "Vi stoler mer på svaret"], { farger: ["bla", "lilla", "oransje", "gronn", "turkis"] }) },
    { t: "Betyr det at alt kan være feil i morgen? Nei. At jorda er rund og at stoffer er laget av atomer, er testet så mange ganger at vi er helt trygge på det. Det er oftest **detaljene** som blir bedre.\n\n**Husk:** kunnskap kommer fra observasjoner, nytt utstyr og samarbeid. Den blir testet og rettet på. Det er styrken til naturvitenskapen, ikke svakheten." }
  ],
  Q: `1 # Hvorfor trodde folk før at sola gikk rundt jorda? # Det ser slik ut når vi står her # De hadde sett det fra en romferge|Sola gikk rundt jorda den gangen|Ingen hadde lagt merke til sola # Sola ser ut til å gå over himmelen fordi jorda snurrer. # Hva ser du når du følger sola en hel dag?
1 # Hva er riktig om forskere? # De bygger på det andre har funnet ut # De finner alltid ut alt helt alene|De er alltid enige om alt fra starten|De slutter når de får en idé # Forskere leser hverandres arbeid og går videre derfra.
1 # Hva gjorde det mulig å oppdage **celler**? # Mikroskopet # Kikkerten|Kompasset|Dampmaskinen # Celler er for små til å se med bare øynene. Robert Hooke så dem i 1665. # Hvilket utstyr gjør små ting store?
1 # Hva skjer ofte når noen kommer med en helt ny idé? # Andre tviler og vil se belegg # Alle tror på den med en gang|Den blir forbudt for alltid|Alle gamle bøker blir kastet # Tvil er en del av arbeidet. Gode ideer tåler å bli sjekket.
2 # Hvilket belegg hadde Alfred Wegener for at kontinentene har flyttet seg? # Like fossiler på begge sider av havet # Et bilde tatt fra en satellitt i rommet|En film av Afrika i bevegelse|Et kart tegnet av dinosaurene # Dyr som ikke kunne svømme over et hav, fantes som fossiler både i Afrika og Sør-Amerika. # Hva kan ligge i steinen på begge sider av havet?
2 # Hvorfor ble Wegener ikke trodd i 1912? # Han kunne ikke forklare hva som flyttet kontinentene # Han nektet å vise fram kartene sine|Han hadde ikke noe belegg for ideen|Kontinentene lå stille den gangen # Han hadde gode observasjoner, men manglet forklaringen. Den kom rundt 50 år senere.
2 # Hvorfor er det viktig at andre **gjentar** et forsøk? # Da ser vi om resultatet stemmer for flere # Da får den første forskeren mindre å gjøre|Da kan alle få være med på bildet|Da slipper vi å skrive ned metoden # Ett resultat kan være flaks eller feil. Mange like resultater er til å stole på.
2 # Hva viste Galilei da han så måner gå rundt Jupiter? # At ikke alt går rundt jorda # At Jupiter er større enn sola|At månen vår er laget av ost|At jorda er flat i midten # Mange mente at alt på himmelen gikk rundt jorda. De fire månene viste noe annet.
3 # Eratosthenes målte skygger to steder på samme dag. Hvorfor måtte det være **samme** tid på dagen? # Skyggen endrer seg gjennom dagen # Sola er bare oppe midt på dagen|Skyggen er lik hele dagen|Byene hadde ulike klokker # Vil du sammenligne to steder, må alt annet være likt. Det er en variabel som må holdes fast. # Hva skjer med skyggen din fra morgen til middag?
3 # Hva betyr det at andre forskere **kritiserer** en artikkel før den blir trykt? # De leter etter feil og svake punkter # De sier at forskeren er dum|De skriver artikkelen helt på nytt|De bestemmer hva svaret skal bli # Kritikk handler om arbeidet, ikke om personen. Den gjør artikkelen bedre.
3 # Tu Youyou leste gamle kinesiske oppskrifter på jakt etter en malariamedisin. Hva gjorde hun så? # Hun testet stoffene i laboratoriet # Hun ga dem rett til alle pasientene|Hun skrev av oppskriften uten å prøve den|Hun forbød de gamle oppskriftene # Gammel kunnskap ga ideen, og testingen viste hva som virket. Medisinen har reddet millioner av liv.
3 # Rosalind Franklin og studenten hennes tok bildet som hjalp andre med å finne formen på DNA. Hvorfor snakker vi om henne i dag? # Arbeidet hennes var viktig, men fikk lite ære da # Hun var den første som så en celle i mikroskop|Hun fikk prisen helt alene for arbeidet sitt|Hun viste at DNA ikke finnes # Mange kvinner er blitt glemt i vitenskapens historie. Nå retter vi på det.
4 # Fant Tu Youyou, Wegener og Galilei ut ting på samme måte? # Nei, men alle brukte belegg for ideene sine # Ja, alle brukte den samme kikkerten|Ja, alle fulgte én fast oppskrift|Nei, og bare én av dem brukte belegg # Det finnes ikke én oppskrift på forskning. Noen observerer, noen gjør forsøk, og noen bruker modeller. Felles er belegget.
4 # «Forskerne har skiftet mening før, så vi kan ikke stole på dem nå.» Hva er det beste motargumentet? # De skifter mening fordi de får bedre belegg # Forskere har aldri skiftet mening om noe|Man skal stole på alle som har hvit frakk|De eldste ideene er alltid de riktigste # Å rette på feil gjør kunnskapen sikrere. Den som aldri endrer mening, kan heller aldri bli kvitt en feil.
4 # Hvorfor fikk ideen om bakterier støtte først **etter** 1850? # Bedre mikroskoper og forsøk viste sammenhengen # Bakteriene ble til omkring 1850|Folk var aldri syke før den tiden|Det var forbudt å se i mikroskop # Bakterier har alltid gitt sykdom. Men noen måtte vise det med forsøk, slik Louis Pasteur og Robert Koch gjorde.
4 # En forsker nekter å fortelle hvordan forsøket ble gjort. Hva er problemet? # Ingen kan sjekke om det stemmer # Ingen får vite hva forskeren heter|Da må forsøket være ulovlig|Da blir svaret automatisk feil # Åpenhet er en av de viktigste reglene i forskningen. Uten metoden er det bare en påstand.
5 # I 1985 målte forskere at ozonlaget over Antarktis var blitt tynt. Maskinene til en satellitt hadde merket de lave tallene som mulige feil. Hva kan vi lære? # Uventede målinger bør undersøkes, ikke bare forkastes # Satellitter skal aldri brukes til å måle noe|Lave tall er alltid feil og bør slettes|Man skal bare stole på ett måleinstrument # Det uventede er noen ganger det viktigste. To år etter ble landene enige om å kutte ned på gassene, og senere om å slutte helt. Nå er ozonlaget sakte på vei til å bli bedre.
5 # Alexander Fleming fant penicillin fordi mugg hadde ødelagt et forsøk. Hvorfor var det ikke **bare** flaks? # Han la merke til det rare og undersøkte det # Han hadde planlagt muggen i mange år|Muggen fortalte ham hva den kunne brukes til|Det var han som fant opp muggen # Mange hadde sett mugg før. Fleming spurte: «Hvorfor er bakteriene borte rundt muggen?»
5 # Hva er mest sannsynlig at forskere vil **endre** på de neste 50 årene? # Detaljer om hvordan hjernen virker # At jorda er omtrent rund|At stoffer er laget av atomer|At blodet går rundt i kroppen # Noe er testet så mange ganger at det er svært sikkert. På andre områder er det fortsatt mye å finne ut. # Hvilket område vet vi minst om i dag?
5 # Før ble det sagt at dinosaurer var trege og nakne. Nå vet vi at mange hadde fjær. Dinosaurene er de samme. Hva er endret? # Hvilke fossiler vi har funnet, og hvordan vi ser på dem # Fossilene, som har fått fjær med årene|Reglene for hva som er lov å tegne|Ingenting, det er bare en mote # Naturen er den samme. Det er kunnskapen vår som vokser.`,
  P: `1 # Kunnskap i naturfag kan bli bedre med nye målinger. # Det som står i en lærebok, kan aldri endres.
1 # Nytt utstyr har ført til mange oppdagelser. # Oppdagelser kommer bare av å tenke lenge nok.
2 # Forskere samarbeider og bygger på hverandre. # Hver forsker finner ut alt helt alene.
2 # En god idé må ha belegg for å bli godtatt. # En god idé blir godtatt med en gang den blir sagt.
3 # Kunnskap om naturen er kommet fra mange deler av verden. # Nesten all kunnskap om naturen kommer fra ett land.
3 # Når flere får samme resultat, blir det sikrere. # Ett forsøk er alltid nok til å være helt sikker.
4 # Forskere retter på feil, og det gjør kunnskapen sikrere. # At forskere retter på feil, viser at alt er gjetting.
4 # Det finnes flere måter å forske på. # All forskning følger nøyaktig samme oppskrift.
5 # Noe kunnskap er testet så mange ganger at den er svært sikker. # All kunnskap er like usikker.`,
  B: `1 # oppdagelse # noe som fantes, men som ingen visste om
1 # oppfinnelse # noe helt nytt som mennesker har laget
2 # observasjon # noe vi har sett eller målt
2 # belegg # det som støtter en påstand
3 # kritikk # å lete etter feil for å gjøre arbeidet bedre
3 # metode # måten noe er undersøkt på
4 # forkaste # å slutte å bruke en idé som ikke stemmer
4 # teori # en forklaring som er grundig testet mange ganger`,
  Y: `1 # Mikroskopet gjorde det mulig å se [celler|planeter|kontinenter]. Kikkerten viste [måner|bakterier|atomer] rundt Jupiter.
2 # Når andre får [samme|et annet|ikke noe] resultat, stoler vi mer på det. Derfor må forskere fortelle om [metoden|frisyren|alderen] sin.
3 # Wegener hadde gode [observasjoner|bilder fra rommet], men han manglet en [forklaring|båt|idé]. Derfor tok det lang tid før ideen ble godtatt.
4 # En [teori|gjetning|mening] i naturfag er en forklaring som er testet [mange ganger|aldri|av én person]. Det er ikke det samme som en [gjetning|måling|metode].`,
  S: [
    { n: [1, 4], sp: "Er dette en **oppdagelse** (det fantes fra før) eller en **oppfinnelse** (noen lagde det)?", k: ["Oppdagelse", "Oppfinnelse"], hint: "Fantes det i naturen før menneskene?", t: `0 # månene til Jupiter
0 # bakterier
0 # jordas indre kjerne
0 # cellene i en plante
0 # røntgenstrålene
0 # at planter lager oksygen
0 # tyngdekraften mellom sola og planetene
1 # mikroskopet
1 # kikkerten
1 # batteriet
1 # lyspæra
1 # GPS-en i telefonen
1 # vaskemaskinen
1 # satellitten` },
    { n: [2, 5], sp: "Gjør dette kunnskapen **sikrere** eller **mindre sikker**?", k: ["Sikrere", "Mindre sikker"], hint: "Kan andre sjekke det?", t: `0 # Flere grupper får samme resultat
0 # Metoden er beskrevet nøye
0 # Andre forskere har lett etter feil
0 # Målingene er gjort med bedre utstyr
0 # Forskerne forteller om det som gikk galt
1 # Bare én har sett det, og bare én gang
1 # Metoden er hemmelig
1 # Målingene som ikke passet, er slettet
1 # Den som betaler, bestemte svaret
1 # Resultatet er aldri blitt sjekket av andre` }
  ],
  X: [[3, 1, 5, skiftQ], [1.2, 1, 5, skiftPar], [2.2, 1, 5, tidQ], [1.2, 3, 5, omkretsQ], [1.8, 1, 5, dataQ(D7H)]]
});

/* ============================== PARTIKKELMODELLEN I BRUK ============================== */
/* Boks med partikler. slag: fast, vaske, gass. o: { avst: mellomrom i fast stoff, n: antall i gass, r, farge, blandet: annenhver farge, fart: streker som viser fart (0–2), tom: "luft" } */
const GASSP = [[24, 26], [70, 48], [112, 22], [36, 78], [92, 92], [128, 66], [58, 108], [16, 110], [120, 112], [60, 16], [88, 66], [22, 52]], VASKEP = [[14, 113], [33, 116], [52, 112], [71, 116], [90, 113], [109, 116], [127, 112], [22, 96], [42, 97], [62, 95], [81, 98], [100, 95], [119, 96], [14, 80], [33, 79], [53, 78], [72, 80], [91, 78], [110, 79], [128, 79]];
const pboks = (slag, { avst = 19, n = 9, r = 9, farge = "bla", blandet, fart = 0, b = 150, alt } = {}) => {
  const p = slag === "fast" ? [0, 1, 2, 3].flatMap(y => [0, 1, 2, 3, 4].map(x => [70 + (x - 2) * avst, 126 - r - y * avst])) : slag === "vaske" ? VASKEP : GASSP.slice(0, n);
  return F.svg(140, 130, `<rect x="2" y="2" width="136" height="126" rx="8" fill="#eef4fb" stroke="#6f97b4" stroke-width="2.4"/>` + p.map(([x, y], i) => (fart ? `<path d="M${x - r - 3} ${y - 3}h${-4 - fart * 4}M${x - r - 3} ${y + 3}h${-4 - fart * 4}" stroke="#a82a1e" stroke-width="1.8"/>` : "") + `<circle cx="${x}" cy="${y}" r="${r}" fill="${fv(blandet && i % 2 ? blandet : farge)}" stroke="#1d3557" stroke-width="1.6"/>`).join(""), { alt: alt || "Boks med partikler", maks: b });
};
/* Hverdagen forklart med partikler: grad # det som skjer # forklaringen # hvorfor de vanlige feilene er feil */
const PFORK = R(`1 # Du kan presse sammen lufta i en sykkelpumpe. # Partiklene i gassen kommer nærmere hverandre # Det er mye tomrom mellom partiklene i en gass.
1 # En isbit smelter på bordet. # Partiklene løsner fra de faste plassene sine # Partiklene er de samme. Det er bare måten de sitter på, som er endret.
1 # Du kjenner lukta av appelsin i hele rommet. # Partikler fra appelsinen sprer seg i lufta # De farer rundt og blander seg med lufta helt av seg selv.
1 # En stein beholder formen sin når du flytter den. # Partiklene holder hverandre på faste plasser # I et fast stoff rister partiklene, men de bytter ikke plass.
2 # Saft sprer seg i et glass vann uten at du rører. # Partiklene beveger seg og blander seg # Partikler i en væske er aldri i ro. Dette heter **diffusjon**.
2 # Te trekker mye raskere i varmt vann enn i kaldt. # Partiklene beveger seg raskere når det er varmt # Høyere temperatur betyr at partiklene har større fart.
2 # Våte klær tørker på snora selv om det bare er 15 °C. # De raskeste partiklene slipper løs fra overflaten # Vannet trenger ikke koke for å fordampe.
2 # En ballong blir mindre når du legger den i fryseren. # Partiklene beveger seg saktere og dytter mindre # Ingen partikler er borte. Tar du ballongen ut, blir den stor igjen.
3 # Jernbaneskinner blir litt lengre på en varm dag. # Partiklene rister mer og trenger større plass # Partiklene vokser ikke. Det er avstanden mellom dem som øker. Dette heter **varmeutvidelse**.
3 # Du fryser når du er våt og det blåser. # De raskeste partiklene drar og tar med seg energi # De som er igjen på huden, er de langsomste. Derfor blir huden kaldere.
3 # En metallskje i varm suppe blir varm i skaftet også. # Partiklene dytter bort i naboene, bortover skjeen # Varme er bevegelse som går videre fra partikkel til partikkel. Det heter **varmeledning**.
3 # Sykkeldekket blir hardt når du pumper. # Flere partikler treffer innsiden hvert sekund # **Trykket** kommer av alle de små støtene mot veggen.
4 # En lukket flaske full av vann sprekker i fryseren. # Partiklene i is sitter i et mønster med mer tomrom # Vann er uvanlig: Isen tar cirka 9 % større plass enn vannet.
4 # Én liter ris og én liter erter blir mindre enn to liter når du blander dem. # De små legger seg i mellomrommene mellom de store # Slik er det med partikler også: Vann og sprit blandet tar litt mindre plass enn hver for seg.
4 # Varmt vann ligger ofte øverst i en innsjø om sommeren. # Partiklene er litt lengre fra hverandre, så vannet er lettere # Samme volum varmt vann har færre partikler og mindre masse.
4 # Du skrur korken på en tom plastflaske høyt på fjellet. Nede ved havet er flaska klemt litt sammen. # Partiklene utenfor dytter hardere enn de innenfor # Det er flere luftpartikler per liter nede ved havet enn høyt oppe.
5 # Et termometer med væske viser høyere tall i varmen. # Væsken trenger større plass og stiger i røret # Partiklene beveger seg raskere og dytter hverandre litt lenger fra hverandre.
5 # Støvkorn i en solstråle hopper og danser uten at det blåser. # Usynlige luftpartikler støter borti støvet hele tiden # Slik ble folk overbevist om at partikler virkelig finnes. Det heter brownske bevegelser. Men også små luftstrømmer flytter støv.
5 # Heliumballongen er slapp neste dag, selv om knuten er tett. # De bitte små partiklene siver ut gjennom gummien # Heliumpartikler er mye mindre enn de fleste andre partikler.
5 # Du kan lukte forskjell på parfyme som er sprayet, og parfyme i lukket flaske. # Partiklene må komme helt inn i nesa for at du skal lukte # Er flaska tett, kommer det ingen partikler ut.`).map(([n, h, svar, mer]) => ({ n: +n, h, svar, mer }));
const PFEIL = ["Partiklene blir større hver for seg", "Partiklene smelter og blir myke", "Partiklene blir borte og kommer tilbake", "Partiklene slutter helt å bevege seg", "Partiklene blir til et annet stoff", "Partiklene krymper og blir til støv", "Lufta mellom partiklene blir til vann"];
const pforkQ = (r, n) => { const l = PFORK.filter(y => Math.abs(y.n - n) < 2), x = r.av(l); return r.sjanse(.7) ? { type: "valg", sp: `${x.h}\n\nHva forklarer det best?`, svar: x.svar, feil: r.trekk(PFEIL, 3), losning: `${pkt(x.svar)} ${x.mer}`, hint: "Partiklene selv forandrer seg ikke. Det er farten, plassen eller avstanden som gjør det." } : { type: "par", sp: "Hvilken forklaring hører til hvilken hendelse?", ...(t => ({ par: t.map(y => [y.h, y.svar]), losning: t.map(y => `${y.h} ${pkt(y.svar)}`).join("\n") }))(r.trekk(l, 3)), hint: "Se for deg partiklene i hver av hendelsene." }; };
/* Smelte- og kokepunkt i hele grader */
const SK = [["vann", 0, 100], ["jern", 1538, 2862], ["kvikksølv", -39, 357], ["oksygen", -219, -183], ["nitrogen", -210, -196], ["bly", 327, 1749], ["etanol (sprit)", -114, 78], ["svovel", 115, 445], ["klor", -101, -34], ["bordsalt", 801, 1465], ["tinn", 232, 2602], ["aluminium", 660, 2470]];
const FASE3 = [["fast", "på faste plasser, og rister"], ["flytende", "tett sammen, men glir forbi hverandre"], ["gass", "langt fra hverandre, og farer rundt"]];
const fasepQ = (r, n) => {
  const [s, sm, ko] = r.av(SK.slice(0, n < 3 ? 5 : 12)), f = r.hel(0, 2), rund = v => Math.round(v / 5) * 5, T = [sm - r.av([20, 45, 80]), rund((sm + ko) / 2), ko + r.av([20, 45, 80])][f], t = Math.max(T, -270);
  if (f === 0 && t >= sm || f === 1 && (t <= sm || t >= ko)) return fasepQ(r, n);
  const los = `${stor1(s)} smelter ved ${tall(sm)} °C og koker ved ${tall(ko)} °C. ${tall(t)} °C er ${["lavere enn smeltepunktet", "mellom de to", "høyere enn kokepunktet"][f]}. Da er stoffet ${["fast", "flytende", "en gass"][f]}, og partiklene ligger ${FASE3[f][1].replace("ligger ", "")}.`;
  if (n > 2 && r.sjanse(.4)) { const l = r.trekk(SK, 3), t2 = r.av([20, -50, 150, 500, 900]), ok = l.every(x => Math.abs(x[1] - t2) > 3 && Math.abs(x[2] - t2) > 3); if (ok) return { type: "sorter", sp: `Hvilken fase har stoffene ved **${tall(t2)} °C**?`, fig: F.tabell([["Stoff", "Smelter", "Koker"], ...l.map(x => [x[0], tall(x[1]) + " °C", tall(x[2]) + " °C"])]), kurver: ["Fast", "Flytende", "Gass"], ting: l.map(x => [x[0], t2 < x[1] ? 0 : t2 < x[2] ? 1 : 2]), losning: l.map(x => `${stor1(x[0])}: ${t2 < x[1] ? `kaldere enn smeltepunktet, fast` : t2 < x[2] ? "mellom de to, flytende" : "varmere enn kokepunktet, gass"}.`).join("\n"), hint: "Kaldere enn smeltepunktet: fast. Varmere enn kokepunktet: gass." }; }
  return { type: "valg", sp: `**${stor1(s)}** smelter ved ${tall(sm)} °C og koker ved ${tall(ko)} °C.\n\nHvordan er partiklene ved **${tall(t)} °C**?`, svar: stor1(FASE3[f][1]), feil: [...FASE3.filter((_, i) => i !== f).map(x => stor1(x[1])), "Helt stille og uten mellomrom"], losning: los, hint: "Finn først ut om det er kaldere enn smeltepunktet, eller varmere enn kokepunktet." };
};
/* Rent stoff eller blanding, sett tett på */
const BOKSER = [["grunn", { O2: 7 }, "ett grunnstoff"], ["grunn", { N2: 7 }, "ett grunnstoff"], ["grunn", { He: 9 }, "ett grunnstoff"], ["grunn", { H2: 8 }, "ett grunnstoff"], ["forb", { H2O: 7 }, "én kjemisk forbindelse"], ["forb", { CO2: 6 }, "én kjemisk forbindelse"], ["bland", { O2: 3, N2: 5 }, "en blanding"], ["bland", { H2O: 4, CO2: 3 }, "en blanding"], ["bland", { He: 4, O2: 4 }, "en blanding"], ["bland", { H2O: 4, O2: 3 }, "en blanding"], ["bland", { N2: 4, CO2: 3 }, "en blanding"]];
const boksQ = (r, n) => { const x = r.av(BOKSER), fro = r.hel(1, 9), V = { grunn: "Ett grunnstoff: Alle atomene er like", forb: "Én kjemisk forbindelse: Like molekyler av ulike atomer", bland: "En blanding: Flere slags molekyler eller atomer" };
  if (n > 2 && r.sjanse(.45)) { const v = r.av(["bland", "forb", "grunn"]), rik = r.av(BOKSER.filter(b => b[0] === v)), gal = r.trekk(BOKSER.filter(b => b[0] !== v), 2), i = r.hel(0, 2), l = [...gal]; l.splice(i, 0, rik); return { type: "valg", sp: `Hvilken boks viser ${{ grunn: "et rent **grunnstoff**", forb: "en ren **kjemisk forbindelse**", bland: "en **blanding**" }[v]}?`, fig: rad(l.map((b, j) => [F.partikkelboks(b[1], { fro: fro + j, r: 14, alt: "Boks " + "ABC"[j] }), "Boks " + "ABC"[j]]), 108), valg: ["Boks A", "Boks B", "Boks C"], svar: "Boks " + "ABC"[i], losning: `Boks ${"ABC"[i]} viser ${rik[2]}. ${V[v]}.`, hint: "Se først om alle partiklene er like. Se så om hver partikkel er bygd av ulike atomer." }; }
  return { type: "valg", sp: "Her er stoffet sett svært tett på. Hva viser boksen?", fig: F.partikkelboks(x[1], { fro, r: 14 }), valg: Object.values(V), svar: V[x[0]], losning: `Boksen viser ${x[2]}. I et rent stoff er alle partiklene like. I en blanding er det flere slags.`, hint: "Er alle partiklene like? Er hver partikkel laget av like eller ulike kuler?" }; };
const psimQ = (r, n) => { const v = r.des(0, 1, 2); if (v < .5) { const f = r.hel(0, 2), t = [[-60, -5], [5, 95], [105, 200]][f], ord = [["sitter på faste plasser og rister", "is"], ["glir forbi hverandre, men holder seg tett", "vann"], ["farer rundt langt fra hverandre", "vanndamp"]][f], st = r.av([-100, 60, 180].filter(q => q < t[0] || q > t[1])); return { type: "sim", sp: `Still temperaturen slik at vannpartiklene **${ord[0]}**.`, sim: "partikkelsim", start: { t: st }, maal: { temperatur: t }, riktige: { t: r.av([[-40], [40], [140]][f]) }, losning: `Da er det ${ord[1]}. Vann fryser ved 0 °C og koker ved 100 °C.`, hint: `Hvilken fase er det når partiklene ${ord[0]}?` }; }
  const s = r.sjanse(.5); return { type: "sim", sp: s ? "Varm opp isen til det er **både is og vann** i begeret samtidig." : "Varm opp til vannet **koker**, så det er både vann og damp samtidig.", sim: "oppvarming", start: { q: s ? 0 : 20 }, maal: { del: s ? 2 : 4 }, riktige: { q: s ? 20 : 73 }, losning: s ? "Mens isen smelter, står temperaturen på 0 °C. Varmen går til å løsne partiklene fra de faste plassene." : "Mens vannet koker, står temperaturen på 100 °C. Varmen går til å skille partiklene helt fra hverandre.", hint: "Se på grafen. Der den er flat, skifter stoffet fase." }; };
const D7P = [
  { n: [1, 5], ut: true, hva: "En klasse dryppet konditorfarge i vann og målte tiden før hele glasset var farget.", x: ["Vannet", "°C"], y: ["Tid", "min"], xs: [5, 20, 40, 60, 80], ys: [42, 26, 14, 8, 5], sl: .6, vis: "linje", q: `1 # Hva skjer når vannet er varmere? # Fargen sprer seg raskere # Fargen sprer seg saktere|Fargen forsvinner helt|Det skjer ingenting nytt # Tiden blir kortere og kortere jo varmere vannet er.
2 # Hva er forklaringen? # Vannpartiklene beveger seg raskere når det er varmt # Fargen er lettere i varmt vann og flyter opp|Partiklene blir større når det er varmt|Kaldt vann har ingen partikler # Raske partikler støter mer og blander fargen fortere.
3 # Omtrent hvor lang tid vil det ta ved 30 °C? # rundt 20 minutter # rundt 5 minutter|rundt 40 minutter|rundt 60 minutter # 30 °C ligger mellom 20 og 40 °C. Da ligger tiden mellom 26 og 14 minutter. # Mellom hvilke to målinger ligger 30 °C?
4 # Hva må de holde likt i alle glassene for at målingene skal være rettferdige? # Vannmengden og antall dråper farge # Temperaturen på vannet og tiden|Hvem som ser på glasset hele tiden|Hvor mange glass de har på bordet # Temperaturen er det de endrer, og tiden er det de måler. Resten holdes likt.
5 # Noen sier: «I vann på 0 °C ville fargen aldri spre seg.» Stemmer det? # Nei, partiklene beveger seg også når det er kaldt # Ja, for ved 0 °C stopper alle partikler opp|Ja, for fargen fryser fast på bunnen|Nei, for kaldt vann blander seg aller raskest # Partiklene beveger seg ved alle temperaturer vi møter. Det går bare saktere. # Er partiklene i ro når det er kaldt?` },
  { n: [2, 5], hva: "Like mye luft ble stengt inne i en sprøyte. Klassen leste av volumet ved ulike temperaturer.", x: ["Temperatur", "°C"], y: ["Volum", "mL"], xs: [0, 20, 40, 60, 80], ys: [46.6, 50, 53.4, 56.8, 60.2], sl: .2, vis: "linje", q: `2 # Hva skjer med lufta når den varmes opp? # Den tar større plass # Den tar mindre plass|Den blir til vann|Det kommer mer luft inn # Volumet øker, men sprøyta er stengt. Det er like mange partikler hele tiden.
3 # Hvorfor øker volumet? # Partiklene får større fart og dytter stempelet ut # Hver partikkel vokser når den blir varm|Det blir flere partikler inni sprøyta|Stempelet blir lettere av varmen # Partiklene støter hardere og oftere mot stempelet.
4 # Massen av lufta ble målt ved 0 °C og ved 80 °C. Hva viste målingene? # Samme masse, for ingen partikler kom inn eller ut # Større masse ved 80 °C, for volumet var større|Mindre masse ved 80 °C, for varm luft er borte|Ingenting, for luft har ikke masse # Massen avhenger av hvor mange partikler det er, ikke av hvor stor plass de tar.
5 # Varm luft tar større plass, men har samme masse. Hva kan det forklare? # Hvorfor en varmluftsballong stiger # Hvorfor stein synker i vann|Hvorfor magneter trekker på jern|Hvorfor månen har faser # Varm luft er **tynnere**: Hver liter veier mindre enn en liter kald luft rundt.` },
  { n: [3, 5], hva: "Ingeniører målte hvor mye lengre en stålbro på 1000 meter blir i varmen, sammenlignet med 0 °C.", x: ["Temperatur", "°C"], y: ["Lengre", "cm"], xs: [0, 10, 20, 30], ys: [0, 12, 24, 36], vis: "tabell", q: `3 # Hva sier tabellen? # Hver tiende grad gjør broen 12 cm lengre # Broen blir 12 cm lang når det er varmt|Broen krymper når det blir varmere|Broen er like lang hele året # Mønsteret er jevnt: 12 cm for hver 10 °C.
4 # Hvor mye lengre er broen ved 25 °C enn ved 0 °C? # 30 cm # 25 cm|24 cm|36 cm # Det er 1,2 cm for hver grad. $25\\cdot1{,}2=30$. # Finn ut hvor mye lengre broen blir for hver grad.
5 # Broer har små åpninger mellom delene i veien. Hva hadde skjedd uten dem? # Broen kunne ha bøyd seg og sprukket en varm dag # Broen hadde blitt tyngre for hver sommer|Bilene hadde glidd fortere om vinteren|Partiklene hadde lekket ut gjennom stålet # Når partiklene rister mer og trenger plass, må stålet ha et sted å utvide seg.` }
];
Object.assign(FIG, {
  tre: () => rad([[pboks("fast"), "fast"], [pboks("vaske"), "væske"], [pboks("gass"), "gass"]], 105),
  skinne: () => rad([[pboks("fast", { avst: 19, r: 9 }), "kald"], [pboks("fast", { avst: 23, r: 9, fart: 1 }), "varm: større avstand, like store partikler"]], 150),
  trykk: () => rad([[pboks("gass", { n: 5 }), "få partikler: lavt trykk"], [pboks("gass", { n: 12 }), "mange partikler: høyt trykk"]], 150),
  isvann: () => F.tabell([["Vann", "Is"], ["1 liter", "1,09 liter"], ["partiklene ligger tett", "partiklene sitter i et mønster med tomrom"], ["1 kg", "1 kg"]]),
  rent: () => rad([[F.partikkelboks({ O2: 6 }, { r: 14 }), "grunnstoff"], [F.partikkelboks({ H2O: 6 }, { r: 14 }), "forbindelse"], [F.partikkelboks({ O2: 3, N2: 4 }, { r: 14 }), "blanding"]], 108)
});
lag({
  id: "nf7-partikkelmodell", kap: "Stoffer og partikler", navn: "Partikkelmodellen i bruk", ikon: "💨", om: "Forklar hverdagen med de minste bitene som finnes i alt.",
  forklar: () => [
    { t: "Hvorfor blir en ballong liten i fryseren og stor igjen på kjøkkenet? Hvorfor fryser du når du er våt? Svaret er det samme på begge: **partiklene**. Du kjenner allerede de tre fasene. Nå skal du bruke modellen til å forklare nesten hva som helst.", f: FIG.tre() },
    { t: "Den viktigste regelen: **Høyere temperatur = partiklene beveger seg raskere.** Dra i glideren. Selv i is på minus 50 °C rister de. De er aldri helt i ro.", f: F.sim("partikkelsim", { t: -50 }) },
    { t: "Når partiklene rister mer, trenger de større plass. Derfor blir en lang stålbro lengre på en varm dag. Pass på en vanlig feil: Partiklene **vokser ikke**. Det er **avstanden** mellom dem som øker.", f: FIG.skinne() },
    { t: "Partikler i en gass farer rundt og treffer veggene. Alle de små støtene kaller vi **trykk**. Pumper du inn flere partikler, blir det flere støt, og dekket blir hardt. Blir det varmere, blir støtene hardere.", f: FIG.trykk() },
    { t: "Partikler blander seg helt av seg selv, fordi de er i bevegelse. Det heter **diffusjon**. Prøv ved 0 °C og ved 80 °C. Hva skjer raskest?", f: F.sim("diffusjon", { temp: 0, stor: "sma" }) },
    { t: "Hvorfor kjøler svette? I en væske har partiklene **ulik** fart. De raskeste klarer å slippe løs fra overflaten. Da er de langsomste igjen, og huden blir kaldere. Å fordampe tar altså energi fra det som er igjen." },
    { t: "Vann er spesielt. I is sitter partiklene i et mønster med mye tomrom. Derfor **utvider** vannet seg når det fryser, og isen flyter. De fleste andre stoffer gjør det motsatte.", f: FIG.isvann() },
    { t: "Partiklene viser også forskjellen på **rene stoffer** og **blandinger**. Er alle partiklene like, er stoffet rent. Er det flere slags, er det en blanding. Lufta du puster i, er en blanding.", f: FIG.rent() },
    { t: "Hva viser modellen ikke? Partiklene har ikke farge, og de er ikke runde kuler. Mellom dem er det **ingenting**, ikke luft. Luft er jo selv partikler! Én partikkel er heller ikke våt, myk eller varm. Slikt er egenskaper hos mange partikler sammen.\n\n**Husk:** varmere = raskere og litt lengre avstand. Partiklene selv er de samme hele tiden." }
  ],
  Q: `1 # Hva betyr det at noe blir **varmere**, sett med partikler? # Partiklene beveger seg raskere # Partiklene blir flere|Partiklene blir større~Partiklene er like store. Det er farten som øker.|Partiklene får en ny farge # Temperatur handler om hvor fort partiklene beveger seg.
1 # Hva er det **mellom** partiklene i en gass? # Ingenting # Luft~Luft er selv laget av partikler. Mellom dem er det tomt.|Vann|Støv # Det er tomrom mellom partiklene. Derfor kan en gass presses sammen. # Luft er også laget av partikler.
1 # I hvilken fase er partiklene lengst fra hverandre? # gass # fast stoff|væske|Det er likt i alle # I en gass farer partiklene rundt med mye tomrom mellom seg.
1 # Hva er det samme for is, vann og vanndamp? # Partiklene # Formen|Temperaturen|Hvor stor plass de tar # Alle tre er bygd av de samme vannpartiklene. # Hva er isen laget av?
1 # Hvor sitter partiklene på faste plasser? # I en stein # I melk|I lufta|I vanndamp # Steinen er et fast stoff. Partiklene rister, men bytter ikke plass. # Hvilken av dem er et fast stoff?
2 # Hva er **diffusjon**? # At partikler sprer seg og blander seg av seg selv # At partikler blir borte når vi ikke ser på dem|At et stoff blir til et helt nytt stoff|At partikler fester seg i bunnen # Partiklene er alltid i bevegelse. Derfor blander de seg uten at vi rører.
2 # Hva skjer med partiklene i en ballong når du legger den i fryseren? # De beveger seg saktere # De fryser fast i gummien|De blir halvparten så mange|De blir mye mindre # Lavere fart gir svakere støt mot gummien, og ballongen krymper.
2 # Hvorfor er det nesten umulig å presse sammen vann? # Partiklene ligger allerede tett # Partiklene er laget av stål|Vann har ingen partikler|Partiklene står helt stille # I en gass er det mye tomrom. I en væske er det nesten ikke noe.
2 # Hva er **trykket** fra en gass? # Alle støtene partiklene gir mot veggen # Hvor mye gassen lukter i rommet|Hvor varm hver partikkel er å ta på|Hvor mye plass det er i flaska # Mange og harde støt gir høyt trykk.
3 # Hva er riktig om partiklene i en varm bit jern? # De er like store som før, men rister mer # De er større enn i en kald bit jern|De har begynt å smelte hver for seg|De er blitt røde og varme å ta på # Partiklene forandrer seg ikke. Farten og avstanden gjør det.
3 # En dør av tre og en port av jern går begge trangere om sommeren. Hva er forklaringen? # Tre tar opp fuktighet, og jernet utvider seg av varmen # Begge to får flere partikler av sola|Dørene er tyngre om sommeren|Partiklene i dem krymper når det er varmt # Her er det to ulike årsaker. I treet kommer det vannpartikler inn. I jernet øker avstanden mellom partiklene.
3 # Du åpner en flaske parfyme i et hjørne. Når kjennes lukta i motsatt hjørne raskest? # Når rommet er varmt # Når rommet er kaldt|Når det er mørkt i rommet|Det går like fort uansett # Raskere partikler sprer seg fortere. # Hva gjør temperaturen med farten til partiklene?
3 # Hvorfor blir ikke havet kokende varmt når du heller en gryte kokende vann i det? # Energien blir delt på svært mange partikler # Havet har ingen partikler som kan bli varme|Kokende vann blir til salt i havet|Varme partikler synker til bunnen # De raske partiklene støter borti de andre og deler farten sin med så mange at vi ikke merker noe.
3 # Hvorfor flyter is på vann? # Isen har mer tomrom mellom partiklene # Ispartikler er lettere enn vannpartikler|Isen er full av luftbobler, ellers sank den|Kalde ting flyter alltid på varme ting # Partiklene er like tunge. Men i isen er det litt færre av dem per liter.
4 # Du veier en lukket flaske med is. Isen smelter. Hva viser vekta nå? # Det samme som før # Mer, for vann er tyngre enn is|Mindre, for isen er borte|Null, for alt er smeltet # Like mange partikler gir lik masse. Det er bare plassen de tar, som endrer seg litt. # Har det kommet partikler inn eller ut?
4 # Hvorfor lager vi mellomrom mellom delene i lange broer? # Stålet trenger mer plass når det er varmt # Vannet skal kunne renne rett gjennom|Partiklene skal få frisk luft|Broen skal bli lettere å rydde for snø # Varmen gjør at partiklene rister mer og trenger større avstand.
4 # Tre glass har like mye vann og sukker. A er 5 °C, B er 40 °C, C er 80 °C. I hvilket glass løser sukkeret seg raskest? # C # A|B|Like raskt i alle # Varme partikler støter hardere og oftere mot sukkeret. # I hvilket glass har partiklene størst fart?
4 # En væske fordamper fra huden, og huden blir kald. Hvor er energien blitt av? # De raske partiklene tok den med seg # Den ble til nye partikler i huden|Den ble borte for alltid|Den ble til frost på innsiden av kroppen # Energi blir ikke borte. Den flyttet med partiklene ut i lufta.
5 # Du pumper luft i ballen inne og tar den med ut i kulda. Den blir slapp. Er det hull i den? # Ikke nødvendigvis, partiklene dytter svakere i kulda # Ja, en ball kan bare bli slapp av et hull|Ja, for kalde partikler lager hull i gummien|Nei, for kulda har fjernet partiklene # Ta den inn i varmen igjen. Blir den hard, var det bare temperaturen. # Hvordan kan du teste det?
5 # Hvorfor sier vi at **én** vannpartikkel ikke er våt? # Å være våt handler om mange partikler sammen # Vannpartikler er alltid frosne inni|Én partikkel er for varm til å være våt|Fordi vannpartikler er laget av luft # Egenskaper som våt, hard, myk og varm hører til stoffet, ikke til hver enkelt partikkel.
5 # Hva er den **største** svakheten ved å tegne vannpartikler som blå kuler? # Tegningen gir dem en form og farge de ikke har # Kulene er for få til å fylle hele boksen|Kuler kan ikke tegnes ved siden av hverandre|Partiklene er egentlig grønne og firkantede # Modellen er likevel nyttig, så lenge vi husker hva som er forenklet.
5 # Månen har nesten ingen luft. Hvordan er trykket der? # Svært lavt, for nesten ingen partikler støter mot noe # Svært høyt, for det er veldig kaldt der|Akkurat som på jorda|Høyt om dagen og lavt om natta, som flo og fjære # Trykk krever støt. Uten partikler, ingen støt.`,
  P: `1 # Partiklene beveger seg alltid, også i is. # Partiklene i is står helt stille.
1 # Partiklene er like store i varmt og kaldt vann. # Partiklene blir større når vannet blir varmt.
2 # Mellom partiklene i en gass er det tomt. # Mellom partiklene i en gass er det luft.
2 # Når noe fordamper, finnes partiklene fortsatt. # Når noe fordamper, blir partiklene borte for alltid.
3 # Varmeutvidelse betyr at avstanden mellom partiklene øker. # Varmeutvidelse betyr at hver partikkel vokser.
3 # Vann utvider seg når det fryser. # Alle stoffer krymper når de fryser, også vann.
3 # Massen er den samme når is smelter i et lukket glass. # Vannet veier mer enn isen det kom fra.
4 # Å fordampe tar energi fra det som er igjen. # Å fordampe gjør det som er igjen, varmere.
4 # Trykk er støt fra partikler mot en vegg. # Trykk er hvor tung hver partikkel er.
5 # Én partikkel er verken hard, våt eller varm. # Partiklene i is er harde, og partiklene i vann er våte.`,
  B: `1 # partikkel # en av de bittesmå bitene som stoffer er bygd av
1 # fast stoff # partiklene sitter på faste plasser
1 # væske # partiklene glir forbi hverandre
1 # gass # partiklene farer rundt langt fra hverandre
2 # diffusjon # at partikler sprer seg av seg selv
2 # trykk # støtene fra partiklene mot en flate
2 # tomrom # et sted uten noen partikler
3 # varmeutvidelse # at noe tar større plass når det blir varmere
3 # varmeledning # at bevegelse går videre fra partikkel til partikkel
3 # rent stoff # et stoff der alle partiklene er like
4 # blanding # flere slags partikler om hverandre
4 # kokepunkt # temperaturen der en væske koker`,
  K: `1 # Sorter fra **minst** til **mest** bevegelse hos partiklene. # is på −20 °C|vann på 10 °C|vann på 80 °C|vanndamp på 120 °C # Jo høyere temperatur, desto raskere beveger partiklene seg.
2 # Du heller saft i et glass vann uten å røre. Hva skjer? # Safta ligger på bunnen|Partiklene støter borti hverandre|Fargen sprer seg oppover|Hele glasset har lik farge # Det tar tid, men partiklene ordner det selv.
3 # Du er våt etter badet. Forklar hvorfor du fryser. # Vannpartiklene på huden har ulik fart|De raskeste slipper løs|De langsomste blir igjen|Vannet på huden blir kaldere|Huden mister varme til vannet # Å fordampe tar energi.
4 # En ballong tas fra varm stue til kald fryser. Hva skjer? # Lufta inni blir kaldere|Partiklene får lavere fart|Støtene mot gummien blir svakere|Ballongen krymper # Alle partiklene er fortsatt inni.`,
  Y: `1 # Når is smelter, [løsner|vokser|forsvinner] partiklene fra de faste plassene. Partiklene er [de samme|helt nye|mye større].
2 # Når det blir varmere, beveger partiklene seg [raskere|saktere]. Da sprer lukt seg [fortere|saktere] i rommet.
3 # En stålbro blir [lengre|kortere] om sommeren, fordi [avstanden mellom partiklene|størrelsen på partiklene|antallet partikler] øker.
4 # Når svetten fordamper, forsvinner de [raskeste|langsomste] partiklene først. Det som er igjen, blir [kaldere|varmere].
5 # Presser du sammen en gass, blir partiklene [like mange|flere|færre], men de støter [oftere|sjeldnere] mot veggen. Da øker [trykket|massen].`,
  S: [
    { n: [1, 4], sp: "Hvilken fase passer beskrivelsen til?", k: ["Fast stoff", "Væske", "Gass"], hint: "Tenk på hvor tett partiklene er, og om de kan bytte plass.", t: `0 # Partiklene rister på faste plasser
0 # Stoffet beholder formen sin
0 # en spiker av jern
1 # Partiklene glir forbi hverandre
1 # Stoffet tar form etter glasset, men fyller det ikke
1 # olivenolje ved 20 °C
2 # Partiklene farer rundt i hele rommet
2 # Stoffet kan lett presses sammen
2 # lufta i en ballong
2 # Det er mye tomrom mellom partiklene` },
    { n: [2, 5], sp: "Gassen i en **lukket metallboks** blir varmere. Hva øker, og hva er uendret?", k: ["Øker", "Er uendret"], hint: "Boksen er lukket og stiv. Hva kan endre seg da?", t: `0 # farten til partiklene
0 # trykket mot veggene
0 # hvor hardt partiklene støter
0 # hvor ofte partiklene treffer veggen
0 # temperaturen på gassen
1 # antall partikler # Ingen kommer inn eller ut.
1 # størrelsen på hver partikkel
1 # massen av gassen # Like mange partikler gir samme masse.
1 # hva slags stoff det er` }
  ],
  X: [[3, 1, 5, pforkQ], [1.8, 1, 5, fasepQ], [1.6, 2, 5, boksQ], [1.6, 1, 4, psimQ], [2.2, 1, 5, dataQ(D7P)]],
  rask: r => { const [s, sm, ko] = r.av(SK), f = r.hel(0, 2), t = [Math.max(sm - 30, -270), Math.round((sm + ko) / 2), ko + 40][f]; return { q: `${stor1(s)} smelter ved ${tall(sm)} °C og koker ved ${tall(ko)} °C. Fase ved ${tall(t)} °C?`, svar: ["fast", "flytende", "gass"][f], feil: ["fast", "flytende", "gass"].filter((_, i) => i !== f) }; }
});

/* ============================== KJEMISK ELLER FYSISK ENDRING ============================== */
/* Endringer: grad # hva som skjer # F eller K # hvorfor */
const ENDR = R(`1 # Is smelter i et glass # F # Vannet er samme stoff hele tiden.
1 # Papir brenner opp # K # Papiret blir til aske, vanndamp og karbondioksid.
1 # Et glass knuser # F # Bitene er fortsatt glass.
1 # En spiker ruster # K # Jern går sammen med oksygen og blir til rust.
1 # Du klipper et ark i småbiter # F # Bitene er fortsatt papir.
1 # Et egg stekes i panna # K # Stoffene i egget forandrer seg, og du får ikke det rå egget tilbake.
1 # Vann koker i kjelen # F # Boblene er vanndamp. Det er fortsatt vann.
2 # Sukker løses opp i te # F # Sukkeret er der ennå. Det er bare delt opp i partikler.
2 # Melk blir sur # K # Bakterier gjør om melkesukker til melkesyre.
2 # Smør smelter i panna # F # Setter du det kaldt, blir det fast igjen.
2 # Smøret blir svart og lukter svidd # K # Fettet er blitt til nye stoffer.
2 # En banan modnes og blir søtere # K # Stivelse blir gjort om til sukker.
2 # Klær tørker på snora # F # Vannet fordamper, men det er fortsatt vann.
2 # En brusetablett bruser i vann # K # Det blir laget en gass, karbondioksid.
3 # Salt blir igjen når saltvann tørker inn # F # Saltet var der hele tiden.
3 # Kobbertaket på en kirke blir grønt # K # Kobberet reagerer med luft og regn og blir til nye, grønne stoffer.
3 # Du bøyer en stålbinders # F # Den har ny form, men er samme stål.
3 # Et tre vokser og lager sukker i bladene # K # Vann og karbondioksid blir til sukker og oksygen.
3 # Stearin renner nedover lyset # F # Den er smeltet og blir fast igjen. Det er i flammen det skjer noe kjemisk.
3 # Deigen hever fordi gjæren lager gass # K # Gjæren gjør om sukker til karbondioksid og andre stoffer.
4 # Brus bruser når du åpner korken # F # Gassen lå oppløst i brusen og slipper ut. Den blir ikke laget nå.
4 # Betong stivner etter at den er blandet med vann # K # Sementen reagerer med vannet. Det er ikke bare tørking.
4 # Lyspæra lyser når strømmen går gjennom den # F # Tråden eller dioden er den samme når du skrur av.
4 # Håndvarmeren blir varm når jernpulveret inni møter luft # K # Jernet ruster raskt, og det gir varme.
4 # Snø blir borte fra taket på en kald, solrik dag # F # Snøen går rett over til vanndamp. Det heter å sublimere.
5 # Et knekklys lyser når du knekker det # K # To stoffer blandes og reagerer, og energien kommer ut som lys.
5 # Gull blir smeltet og støpt til en ring # F # Gullatomene er de samme.
5 # Hvitt brød blir brunt i brødristeren # K # Sukker og proteiner blir til nye, brune stoffer med ny smak.
5 # Magnet drar jernspon ut av sand # F # Blandingen skilles, men ingen nye stoffer blir til.
5 # Vann deles i hydrogen og oksygen med strøm # K # Vannmolekylene brytes opp til to nye stoffer.`).map(([n, h, k, hv]) => ({ n: +n, h, k: k === "K", hv }));
const endrQ = (r, n) => {
  const l = ENDR.filter(y => y.n <= n && y.n > n - 3), x = r.av(l.filter(y => y.n >= n - 1)), type = y => y.k ? "Kjemisk endring" : "Fysisk endring";
  if (r.sjanse(.5)) { const t = [...r.trekk(l.filter(y => y.k), 3), ...r.trekk(l.filter(y => !y.k), 3)]; return { type: "sorter", sp: "Er endringen fysisk eller kjemisk?", kurver: ["Fysisk", "Kjemisk"], ting: r.bland(t).map(y => [y.h, y.k ? 1 : 0]), losning: t.map(y => `${y.h}: ${y.k ? "**kjemisk**" : "**fysisk**"}. ${y.hv}`).join("\n"), hint: "Er det blitt laget et nytt stoff?" }; }
  const y = r.av(l.filter(z => z.k !== x.k)), z = r.trekk(l.filter(q => q.k !== x.k && q !== y), 2); return { type: "valg", sp: `Hvilken av disse er en **${x.k ? "kjemisk" : "fysisk"}** endring?`, svar: x.h, feil: [y.h, ...z.map(q => q.h)], losning: `${x.h}: ${x.hv}\n${[y, ...z].map(q => `${q.h}: ${type(q).toLowerCase()}. ${q.hv}`).join("\n")}`, hint: x.k ? "Hvor blir det laget et nytt stoff?" : "Hvor er stoffet det samme før og etter?" };
};
/* Sett tett på: før og etter. [før, etter, kjemisk?, forklaring] */
const FE7 = [[{ H2: 4, O2: 2 }, { H2O: 4 }, 1, "Hydrogen og oksygen er blitt til vann. Atomene er de samme, men de sitter sammen på en ny måte."], [{ H2O: 4 }, { H2: 4, O2: 2 }, 1, "Vannet er delt i hydrogen og oksygen."], [{ C: 4, O2: 4 }, { CO2: 4 }, 1, "Karbon har brent og blitt til karbondioksid."], [{ CH4: 2, O2: 4 }, { CO2: 2, H2O: 4 }, 1, "Naturgass (metan) har brent. Det er blitt karbondioksid og vann."], [{ N2: 4, O2: 3 }, { N2: 4, O2: 3 }, 0, "Molekylene er de samme. De har bare flyttet på seg."], [{ H2O: 6 }, { H2O: 6 }, 0, "Vannmolekylene er de samme før og etter."], [{ CO2: 5 }, { CO2: 5 }, 0, "Karbondioksidmolekylene er de samme før og etter."], [{ He: 4, N2: 4 }, { He: 4, N2: 4 }, 0, "Gassene er blandet, men ingen molekyler er bygd om."]].filter(x => Object.keys({ ...x[0], ...x[1] }).every(k => F.partikkelboks.stoffer[k]));
const ANT = { H2: 2, O2: 2, N2: 2, H2O: 3, CO2: 3, C: 1, CH4: 5, He: 1 };
const feQ = (r, n) => { const x = r.av(FE7), f = r.hel(1, 9), bilde = rad([[F.partikkelboks(x[0], { fro: f, r: 13, alt: "Før" }), "før"], [F.partikkelboks(x[1], { fro: f + 11, r: 13, alt: "Etter" }), "etter"]], 150), sum = Object.entries(x[0]).reduce((s, [k, v]) => s + ANT[k] * v, 0);
  if (n > 2 && x[2] && r.sjanse(.35)) return { type: "tall", sp: `Før reaksjonen er det ${sum} atomer i boksen. Hvor mange **atomer** er det i boksen etterpå?`, fig: F.partikkelboks(x[0], { fro: f, r: 14, alt: "Før reaksjonen" }), svar: sum, losning: `Det er fortsatt ${sum}. I en kjemisk reaksjon bygges atomene om til nye molekyler, men ingen atomer blir borte eller kommer til.`, hint: "Kan atomer bli borte i en kjemisk reaksjon?" };
  return { type: "valg", sp: "Her er stoffene sett svært tett på. Hva slags endring har skjedd?", fig: bilde, valg: ["Kjemisk: Atomene er satt sammen på en ny måte", "Fysisk: Molekylene er de samme som før"], svar: x[2] ? "Kjemisk: Atomene er satt sammen på en ny måte" : "Fysisk: Molekylene er de samme som før", losning: x[3], hint: "Sammenlign molekylene, ikke hvor de ligger." }; };
// Massen er bevart
const masse7Q = (r, n) => {
  const b = r.hel(50, 250), a = r.hel(5, Math.floor(b / 5)), tab = r.hel(3, 8), g = r.hel(1, 2), v = r.des(0, 1, 2);
  if (n < 3 && v < .5) { const st = r.av([["salt", "vann", "saltvannet"], ["sukker", "te", "den søte teen"], ["saftkonsentrat", "vann", "safta"]]); return { type: "tall", sp: `Du blander ${a} g ${st[0]} i ${b} g ${st[1]}.\n\nHvor mye veier ${st[2]}?`, svar: a + b, enhet: "g", losning: `$${a}+${b}=${a + b}$. Stoffet er løst opp, men alle partiklene er der fortsatt.`, hint: "Ingen partikler er blitt borte." }; }
  if (v < .72) return { type: "tall", sp: `En brusetablett på ${tab} g slippes i ${b} g vann i en **åpen** kopp. Etterpå veier innholdet ${tab + b - g} g.\n\nHvor mange gram gass har sluppet ut?`, svar: g, enhet: "g", losning: `Før: $${tab}+${b}=${tab + b}$ g. Etter: ${tab + b - g} g. $${tab + b}-${tab + b - g}=${g}$ g. Massen er ikke borte. Den er ute i rommet som gass.`, hint: "Regn først ut hva alt veide før." };
  const o = r.hel(2, 9), j = o * r.hel(4, 8) + r.hel(0, 3); return { type: "tall", sp: `En jernspiker på ${j} g ruster. Etterpå veier spikeren med all rusten ${j + o} g.\n\nHvor mange gram har kommet til fra lufta?`, svar: o, enhet: "g", losning: `$${j + o}-${j}=${o}$. Rust er tyngre enn jernet den kom fra, fordi oksygen (og litt vann) er kommet til.`, hint: "Hvor kommer den ekstra massen fra?" };
};
/* Reaksjoner i ord: utgangsstoffer → produkter */
const REAK = R(`1 # ved + oksygen → karbondioksid + vann + aske # Veden brenner
2 # jern + oksygen + vann → rust # Spikeren ruster
2 # karbondioksid + vann → sukker + oksygen # Planten har fotosyntese i lyset
2 # stearin + oksygen → karbondioksid + vann # Lyset brenner
3 # sukker + oksygen → karbondioksid + vann # Cellene dine frigjør energi (celleånding)
3 # natron + eddik → karbondioksid + vann + et salt # Det bruser i vasken
4 # hydrogen + oksygen → vann # Brenselcellen i en hydrogenbil lager strøm
4 # kalkstein + varme → brent kalk + karbondioksid # Sementfabrikken varmer opp stein
5 # vann + elektrisk energi → hydrogen + oksygen # Strøm deler vannet i to gasser`).map(([n, lik, hva]) => { const [v, h] = lik.split("→").map(s => s.split("+").map(x => x.trim())); return { n: +n, lik, hva, v, h }; });
const STOFFER = ["oksygen", "karbondioksid", "vann", "sukker", "rust", "hydrogen", "nitrogen", "helium", "gull"];
const reakQ = (r, n) => { const x = r.av(REAK.filter(y => y.n <= n + 1 && y.n >= n - 2)), hoyre = r.sjanse(.55) && x.h.some(q => STOFFER.includes(q)) || !x.v.some(q => STOFFER.includes(q)), side = hoyre ? x.h : x.v, u = r.av(side.filter(q => STOFFER.includes(q))), vis = (l, s) => l.map(q => s && q === u ? "**?**" : q).join(" + "), feil = r.trekk(STOFFER.filter(q => q !== u && !x.v.includes(q) && !x.h.includes(q)), 3); return { type: "valg", sp: `${x.hva}:\n\n${vis(x.v, !hoyre)} → ${vis(x.h, hoyre)}\n\nHvilket stoff mangler?`, svar: u, feil, losning: `${x.lik}. Stoffene til venstre er **utgangsstoffer**. De til høyre er de nye stoffene, **produktene**.`, hint: hoyre ? "Hva blir laget? Tenk på hvilke atomer utgangsstoffene har." : "Hva må være til stede for at det skal skje?" }; };
const D7R = [
  { n: [1, 5], ut: true, hva: "Klassen slapp en brusetablett i 100 mL vann og målte hvor lenge den bruste.", x: ["Vannet", "°C"], y: ["Tid", "s"], xs: [5, 20, 35, 50, 65], ys: [128, 71, 42, 26, 17], sl: 2, vis: "linje", q: `1 # Når går reaksjonen raskest? # Når vannet er varmest # Når vannet er kaldest|Når vannet er 20 °C|Den er like rask hele tiden # Kort tid betyr rask reaksjon. # Hvor er tiden kortest?
2 # Hva kan forklare det? # Partiklene støter oftere og hardere i varmt vann # Tabletten er mindre når vannet er varmt|Kaldt vann inneholder ingen partikler|Gassen fryser i det varme vannet # Reaksjoner skjer når partikler støter sammen. Varme gir flere og kraftigere støt.
3 # Tabletten knuses til pulver. Hva skjer med tiden? # Den blir kortere, for mer av stoffet møter vann # Den blir lengre, for bitene er så små|Den er helt lik, for massen er den samme|Den blir null, for pulver reagerer ikke # Større overflate gir raskere reaksjon. Derfor tenner vi i bålet med fliser, ikke hele stokker.
4 # Temperaturen øker med 15 °C fra gang til gang. Hva skjer med tiden? # Den blir omtrent 0,6 ganger så lang hver gang # Den synker med like mange sekunder hver gang|Den øker med 15 sekunder hver gang|Den halveres og dobles annenhver gang # I starten går tiden ned med nesten 60 sekunder, men til slutt med bare rundt 10. Det minker mindre og mindre, som når noe deles igjen og igjen. # Prøv å dele hvert tall på tallet før.
5 # Klassen brukte 100 mL vann hver gang, men lot vannet stå på benken til neste time. Hva kan ha gått galt? # Vannet nærmet seg romtemperaturen før de brukte det # Vannet mistet partiklene sine mens det sto der|Tablettene ble yngre av å vente på benken|100 mL er for mye til en tablett # Varmt vann blir kaldere, og kaldt vann blir varmere. De må måle temperaturen rett før tabletten slippes.` },
  { n: [2, 5], hva: "En klasse la en jernspiker i fuktig bomull og veide den hver uke.", x: ["Uke", ""], y: ["Masse", "g"], xs: [0, 1, 2, 3, 4], ys: [12, 12.08, 12.19, 12.27, 12.38], vis: "tabell", q: `2 # Hva skjer med spikeren? # Den blir tyngre # Den blir lettere|Den veier det samme|Den forsvinner # Massen øker litt hver uke. # Les tallene nedover.
3 # Hvor kommer den ekstra massen fra? # Oksygen fra lufta går sammen med jernet # Jernet lager nye jernatomer hver uke|Vekta blir trøtt og viser feil|Rust er mer kompakt enn jern # Rust er jern **og** oksygen (og litt vann). Atomene kommer fra lufta.
4 # Hva slags endring er dette? # Kjemisk, for det blir et nytt stoff # Fysisk, for spikeren har samme form|Fysisk, for den kan veies hele tiden|Kjemisk, for bomullen er fuktig # Rust er noe helt annet enn jern: brunt, sprøtt og ikke lenger sterkt.
5 # Hvordan kan klassen undersøke om det må være **både** vann og luft til stede? # Ha én spiker i vann uten luft og én i tørr luft # Bruke to like spikere i den samme fuktige bomullen|Bytte ut spikeren med en trepinne|Veie spikeren hver dag i stedet for hver uke # Slike forsøk viser at det nesten ikke ruster når en av dem mangler. Derfor hjelper maling og olje.` }
];
Object.assign(FIG, {
  
  vannlag: () => rad([[F.partikkelboks({ H2: 4, O2: 2 }, { r: 13, fro: 2 }), "før: hydrogen og oksygen"], [F.partikkelboks({ H2O: 4 }, { r: 13, fro: 5 }), "etter: vann"]], 150),
  salt: () => F.bilde("losning", { navn: ["krystall", "losning"] }),
  sjekk: () => F.tabell([["Samme stoff før og etter?", "Endring", "Eksempel"], ["ja", "**fysisk**", "ny form, ny fase, blandet"], ["nei", "**kjemisk**", "brent, rustet, stekt"]]),
  lys: () => F.bilde("forbrenning", { utforsk: true })
});
lag({
  id: "nf7-kjemiskfysisk", kap: "Stoffer og partikler", navn: "Kjemisk eller fysisk?", ikon: "⚗️", om: "Er det blitt et nytt stoff, eller ser det bare annerledes ut?",
  forklar: () => [
    { t: "Et isfjell som smelter, og et tre som brenner. Begge ser ut til å forsvinne. Men den ene endringen kan gå tilbake til start med en fryser. Den andre kan ikke gjøres om med noe du har hjemme. Hva er forskjellen?", f: rad([[F.emoji("🧊"), "smelter"], [F.emoji("🔥"), "brenner"]], 110) },
    { t: "I en **fysisk endring** er stoffet det samme. Det har bare fått ny form, ny fase eller er blitt blandet. Partiklene er de samme. Vann er vann, enten det er is, elv eller damp." },
    { t: "I en **kjemisk endring** blir det laget **nye stoffer**. Atomene slipper hverandre og setter seg sammen på en ny måte. Tell atomene før og etter på tegningen. Ingen er borte!", f: FIG.vannlag() },
    { t: "Still alltid det samme spørsmålet: **Er stoffet det samme før og etter?**", f: FIG.sjekk() },
    { t: "Pass på! Mange tror at salt som løses i vann, er en kjemisk reaksjon, fordi saltet blir usynlig. Men på kjøkkenet kan du smake på vannet: Det er fortsatt salt. Lar du vannet fordampe, får du saltet igjen. Derfor regner vi det som en **fysisk** endring.", f: FIG.salt() },
    { t: "Et stearinlys har **begge deler** samtidig. Stearinen smelter: fysisk. Dampen brenner i flammen: kjemisk. Trykk på delene, og finn ut hvilke stoffer som går inn, og hvilke som kommer ut.", f: FIG.lys() },
    { t: "Kjemikere skriver reaksjoner med en pil. Til venstre står **utgangsstoffene**. Til høyre står **produktene**, de nye stoffene. Atomene er de samme på begge sider.", f: F.flyt(["jern + oksygen + vann", "rust"], { farger: ["bla", "oransje"] }) },
    { t: "Alle atomene finnes etterpå også. Derfor er **massen** den samme, hvis du veier absolutt alt. Et lys som brenner, ser ut til å bli borte. Men veier du gassene også, stemmer regnestykket. De veier til og med mer enn stearinen, for oksygen fra lufta er med!" },
    { t: "Noen reaksjoner går fort, som en flamme. Andre går sakte, som når jern ruster. Varme, små biter og godt omrørt gjør at partiklene støter oftere sammen. Da går det fortere.\n\n**Husk:** samme stoff = fysisk. Nytt stoff = kjemisk. Og ingen atomer blir borte." }
  ],
  Q: `1 # Hva er det som **alltid** skjer i en kjemisk endring? # Det blir laget nye stoffer # Det blir varmere i rommet|Stoffet blir borte for alltid|Stoffet skifter farge til svart # Nye stoffer er selve kjennetegnet. Varme og farge kan være tegn, men de er ikke sikre bevis.
1 # Hva skjer med stoffet i en **fysisk** endring? # Det er det samme stoffet som før # Det blir til aske og røyk|Det blir til et helt nytt stoff|Det blir helt borte # Det kan få ny form eller fase, men partiklene er de samme.
1 # Du fryser saft til is. Hva slags endring er det? # fysisk # kjemisk|begge deler|ingen av dem # Safta er fortsatt saft. Tin den, så ser du det. # Får du safta tilbake når du tiner den?
1 # Du steiker en pannekake. Hva slags endring er det? # kjemisk # fysisk|ingen endring|en faseovergang # Røra får ny smak, ny farge og nye stoffer, og du kan ikke steike den tilbake til røre.
2 # Salt løses i vann. Hvordan kan du vise at saltet fortsatt er der? # La vannet fordampe og se hva som blir igjen # Helle i litt mer vann og se om det klarner|Riste glasset og høre etter|Se på glasset med et forstørrelsesglass # Når vannet er borte, ligger saltkrystallene igjen. Derfor er det en fysisk endring.
2 # Hvorfor er rust et **nytt** stoff? # Det har andre egenskaper enn jern # Det er samme stoff med mer farge|Det er jern som er blitt vått|Det er støv som har festet seg # Rust er sprøtt og leder ikke strøm slik jern gjør. Jernatomene har gått sammen med oksygen.
2 # Hva heter stoffene vi har **før** en reaksjon? # utgangsstoffer # produkter|rester|blandinger # Utgangsstoffene blir til produktene.
2 # Hva heter de nye stoffene som blir laget i en reaksjon? # produkter # utgangsstoffer|atomer|partikler # Ordet brukes både i butikken og i kjemien: Et produkt er noe som er laget.
3 # Boblene i kokende vann og boblene fra en brusetablett. Hva er forskjellen? # I det første er boblene vann, i det andre en ny gass # Det er ingen forskjell, for bobler er alltid luft|Kokende vann lager oksygen, tabletten lager vann|Boblene fra tabletten er varmere enn vannet # Bobler alene er ikke et sikkert tegn på en kjemisk reaksjon. Spør hva boblene er laget av.
3 # Et lys brenner ned. Hvor er stearinen blitt av? # Den er blitt til karbondioksid og vanndamp # Den er blitt til lys og er helt borte|Den er blitt til ny, usynlig stearin i lufta|Den har trukket inn i bordet under lyset # Atomene fra stearinen er i gassene som stiger opp fra flammen.
3 # Hvorfor maler vi jern som skal stå ute? # Malingen stenger ute vann og oksygen # Malingen gjør at jernet veier mindre|Malingen gjør jernet om til aluminium|Malingen varmer opp jernet om vinteren # Uten vann og oksygen mangler reaksjonen utgangsstoffer. Da ruster det ikke.
3 # Hvorfor får du fortere fyr i tynne fliser enn i en tykk stokk? # Mer av veden er i kontakt med luft # Fliser er laget av et annet slags tre|Tykke stokker kan ikke brenne i det hele tatt|Tynne fliser inneholder mer varme # Større overflate gir raskere reaksjon. Tenn alltid bål sammen med en voksen og med vann i nærheten.
4 # En klasse veier en lukket flaske med natron og eddik før og etter reaksjonen. Hva viser vekta? # Samme masse før og etter # Mindre etterpå, for gass veier ingenting|Mer etterpå, for det er laget en ny gass|Null, for stoffene har brukt hverandre opp # Ingen atomer kom ut eller inn. I en åpen flaske ville massen ha sunket.
4 # Noen sier: «Kjemiske endringer kan aldri gjøres om.» Er det riktig? # Nei, noen kan det, som å lade et batteri # Ja, det er nettopp det som er regelen|Ja, for atomene blir ødelagt for alltid|Nei, alle kan gjøres om med en fryser # Når du lader telefonen, går reaksjonen i batteriet baklengs. Spør heller: Er det blitt nye stoffer? # Hva skjer i telefonen når du lader den?
4 # Et egg blir hardt når det kokes. Hvorfor blir det ikke mykt igjen i kjøleskapet? # Proteinene har fått en ny form som ikke går tilbake # Egget er frosset fast av varmen inne i skallet|Kjøleskapet er ikke kaldt nok til å smelte egg|Skallet hindrer egget i å bli mykt igjen # Å koke egg er ikke en faseovergang, selv om det går fra flytende til fast. Det går motsatt vei: Varme gjorde det hardt.
4 # Et stykke papir krølles, males rødt, klippes og brennes. Hvor skjer den kjemiske endringen? # Når det brennes # Når det krølles|Når det males rødt|Når det klippes # Fargen legger seg utenpå, og papiret under er det samme. Først i flammen blir papiret til nye stoffer.
5 # Et hvitt pulver varmes opp. Det blir svart, lukter svidd og veier mindre. Hva er den beste konklusjonen? # Det er trolig en kjemisk endring, og en gass er sluppet ut # Det er en fysisk endring, for det var et pulver hele tiden|Pulveret har smeltet og blitt til svart is|Noen av atomene er blitt borte for alltid # Ny farge **og** ny lukt **og** mindre masse er tre tegn som peker samme vei.
5 # Du har to klare væsker. Du heller dem sammen, og det dannes et hvitt, fast stoff. Hva har trolig skjedd? # Et nytt stoff er blitt til # Væskene har frosset i romtemperatur|Lufta har lagt seg på bunnen av glasset|Glasset har begynt å løse seg opp # Et fast stoff som dukker opp når to væsker blandes, heter et **bunnfall**. Det er et tegn på en kjemisk reaksjon.
5 # Før trodde mange at stoffer som brenner, **mister** noe. Hva viste det seg at metall gjør når det brenner? # Det blir tyngre, for det tar opp oksygen # Det blir lettere, for varmen forsvinner ut|Det veier det samme, for metall brenner ikke|Det blir til tre og deretter til aske # Antoine Lavoisier veide nøye på 1770-tallet. Målingene fikk forskerne til å forkaste den gamle ideen.`,
  P: `1 # Når is smelter, er det fortsatt vann. # Når is smelter, blir det laget et nytt stoff.
1 # Brenning lager nye stoffer. # Det som brenner, blir helt borte.
2 # Salt som er løst i vann, er fortsatt salt. # Salt som er løst i vann, finnes ikke lenger.
2 # Bobler kan være vanndamp. # Bobler betyr alltid at det skjer en kjemisk reaksjon.
3 # Ingen atomer blir borte i en kjemisk reaksjon. # Atomene blir brukt opp i en kjemisk reaksjon.
3 # Rust veier mer enn jernet det kom fra. # Jern blir lettere når det ruster.
4 # Gass har masse. # Gass veier ingenting.
4 # Noen kjemiske endringer kan gå begge veier. # Ingen kjemiske endringer kan gå tilbake.
5 # Små biter reagerer raskere enn én stor. # En stor bit reagerer raskere, for den har mer stoff.
5 # I en fysisk endring er molekylene de samme. # I en fysisk endring blir molekylene bygd om.`,
  B: `1 # fysisk endring # stoffet er det samme, men ser annerledes ut
1 # kjemisk endring # det blir laget nye stoffer
2 # utgangsstoff # et stoff vi har før reaksjonen
2 # produkt # et nytt stoff som er laget i reaksjonen
2 # rust # det jern blir til sammen med oksygen og vann
3 # forbrenning # en rask reaksjon med oksygen som gir varme og lys
3 # massebevaring # at alt veier like mye før og etter
4 # overflate # den delen av et stoff som andre stoffer kan nå
4 # bunnfall # et fast stoff som dannes når to væsker blandes`,
  K: `1 # Sett bildene av et lys i riktig rekkefølge. # Lyset er nytt og helt|Stearinen øverst smelter|Dampen brenner i flammen|Lyset er blitt kortere # Først smelter stearinen (fysisk), så brenner den (kjemisk).
2 # Slik kan du få saltet tilbake fra saltvann. # Hell saltvannet i en flat skål|Sett skåla i vinduet|Vent til vannet har fordampet|Skrap ut saltkrystallene # Vannet fordamper, men saltet blir igjen.
3 # Fra jernmalm til rust. Hva kommer først? # Stein med jern graves ut|Jernet skilles ut i en ovn|Jernet formes til en spiker|Spikeren ruster i regnet # I ovnen fjernes oksygenet. Ute i regnet går oksygenet sammen med jernet igjen.
4 # Sorter reaksjonene fra **raskest** til **tregest**. # ballong med knallgass eksploderer|en fyrstikk brenner opp|melk blir sur|et kobbertak blir grønt # Fra en brøkdel av et sekund til mange år.`,
  Y: `1 # Når smør smelter, er det en [fysisk|kjemisk] endring. Når smøret svir seg, er det en [kjemisk|fysisk] endring.
2 # I en kjemisk reaksjon blir [utgangsstoffene|produktene|boblene] til [produktene|utgangsstoffene|atomene].
3 # Når jern ruster, går det sammen med [oksygen|nitrogen|helium] fra lufta. Rusten veier [mer|mindre] enn jernet gjorde.
4 # En brusetablett bruser fortere i [varmt|kaldt] vann, fordi partiklene støter [oftere|sjeldnere] sammen.
5 # I en reaksjon blir atomene [bygd om|borte|større]. Derfor er [massen|fargen|lukta] den samme før og etter, hvis ingenting slipper ut.`,
  S: [{ n: [2, 5], sp: "Er dette et tegn på at det **kan** ha skjedd en kjemisk reaksjon?", k: ["Mulig tegn", "Ikke noe tegn"], hint: "Se etter nye stoffer, ny farge, ny lukt eller varme som kommer av seg selv.", t: `0 # Det lukter helt annerledes enn før
0 # Blandingen blir varm av seg selv
0 # To klare væsker blir grumsete når de blandes
0 # Det kommer lys fra blandingen uten at vi varmer den
0 # Metallet har fått et brunt, sprøtt belegg
0 # Fargen skifter fra blå til gul
1 # Isen er blitt til vann
1 # Steinen er delt i to
1 # Sanden synker til bunns i vannet
1 # Pulveret er helt over i et annet glass
1 # Magneten trekker til seg spikeren
1 # Vannet på ruta er tørket bort` }],
  I: [{ b: "forbrenning", n: [1, 4], sp: "Et stearinlys brenner. Hva skjer her?", d: `1 # flamme # flammen # der stearindampen reagerer med oksygen
1 # stearin # stearinen # det faste brenselet
2 # smelte # den smeltede stearinen # samme stoff i en annen fase
2 # oksygen # oksygenet # gassen fra lufta som trengs for å brenne
3 # co2 # karbondioksidet # et nytt stoff med karbon fra stearinen
3 # vann # vanndampen # et nytt stoff som gir dugg på en kald skje
2 # veke # veken # suger den flytende stearinen opp til flammen` }],
  V: { Q: 4, I: 1.2 },
  X: [[3, 1, 5, endrQ], [1.8, 1, 5, feQ], [1.4, 1, 5, masse7Q], [1.4, 1, 5, reakQ], [1.8, 1, 5, dataQ(D7R)]],
  rask: r => { const k = r.sjanse(.5), a = r.trekk(ENDR.filter(x => x.k === k), 1)[0], b = r.trekk(ENDR.filter(x => x.k !== k), 3); return { q: `Hvilken endring er ${k ? "kjemisk" : "fysisk"}?`, svar: a.h, feil: b.map(x => x.h) }; }
});

/* ============================== FAREMERKING ============================== */
/* Merkene: id, navn, hva faren er, vern, eksempel */
const MERK = { eksplosjonsfarlig: ["eksplosjonsfarlig", "kan eksplodere av varme, støt eller gnister", "Hold avstand, og ikke rør", "fyrverkeri"], brannfarlig: ["brannfarlig", "tar lett fyr", "Hold det unna flammer og varme", "rødsprit og spraybokser"], oksiderende: ["oksiderende", "får andre ting til å brenne kraftigere", "Hold det unna alt som kan brenne", "noen blekemidler"], gass: ["gass under trykk", "kan sprekke hvis flaska blir varm", "Ikke varm opp eller slå på flaska", "gassflasker"], etsende: ["etsende", "lager sår på hud og øyne", "Bruk hansker og briller", "avløpsåpner"], giftig: ["akutt giftig", "kan være dødelig, også i små mengder", "Ikke rør, og få hjelp av en voksen", "noen plantevernmidler"], helsefare: ["helsefare", "kan irritere huden og svi i øynene", "Unngå å få det på huden", "noen vaskemidler"], kronisk: ["kronisk helsefare", "kan gi sykdom som kommer lenge etterpå", "Ikke pust det inn", "noen typer lim og løsemidler"], miljofare: ["miljøfare", "skader fisk, planter og dyr i lang tid", "Ikke tøm det i vasken eller ute", "noen malinger og batterier"] };
const MID = Object.keys(MERK), merkFig = (id, b = 96) => `<div style="width:${b}px;margin:auto">${F.fare(id)}</div>`;
/* Etiketter: navn på varen (alle er oppdiktet), merker, signalord, faresetninger, sikkerhetssetninger, grad */
const ETI = [
  [1, "Glansfri", "vaskemiddel til gulv", ["helsefare"], "Advarsel", ["Irriterer øynene."], ["Skyll øynene med vann hvis du får det i dem."]],
  [1, "Flammo", "tennvæske til grillen", ["brannfarlig"], "Fare", ["Svært brannfarlig væske og damp."], ["Holdes unna varme og flammer.", "Oppbevares utilgjengelig for barn."]],
  [2, "Sluk-Klar", "avløpsåpner", ["etsende"], "Fare", ["Gir alvorlige etseskader på hud og øyne."], ["Bruk vernehansker og vernebriller.", "Må ikke blandes med andre midler."]],
  [2, "Spraylakk Rød", "spraymaling", ["brannfarlig", "helsefare"], "Fare", ["Ekstremt brannfarlig aerosol. Boksen kan sprekke ved varme.", "Kan gjøre deg døsig."], ["Brukes bare ute eller i godt luftet rom.", "Må ikke brennes eller stikkes hull på, heller ikke når den er tom."]],
  [3, "Rensa", "white-spirit", ["brannfarlig", "kronisk", "miljofare"], "Fare", ["Kan være dødelig ved svelging hvis det kommer ned i luftveiene.", "Giftig for liv i vann."], ["Ikke framkall brekning.", "Leveres som farlig avfall."]],
  [3, "Hvitest", "klorin til bading av fliser", ["etsende", "miljofare"], "Fare", ["Gir etseskader på hud og øyne.", "Svært giftig for liv i vann."], ["Må ikke blandes med syrer. Da utvikles giftig gass.", "Bruk vernehansker."]],
  [4, "Camp-Gass", "gassboks til turkokeren", ["brannfarlig", "gass"], "Fare", ["Ekstremt brannfarlig gass.", "Inneholder gass under trykk. Kan eksplodere ved oppvarming."], ["Beskyttes mot sollys.", "Oppbevares på et godt luftet sted."]],
  [4, "Limfix", "kontaktlim", ["brannfarlig", "helsefare", "miljofare"], "Fare", ["Svært brannfarlig.", "Damp kan gjøre deg døsig og svimmel."], ["Unngå å puste inn damp.", "Brukes bare ute eller i godt luftet rom."]],
  [5, "Blekk-Vekk", "sterkt blekemiddel", ["oksiderende", "etsende"], "Fare", ["Kan gjøre en brann kraftigere.", "Gir alvorlige etseskader."], ["Holdes unna klær og andre brennbare materialer.", "Skyll straks med mye vann ved hudkontakt."]]
].map(([n, navn, hva, m, ord, h, p]) => ({ n, navn, hva: hva.replace("til bading av fliser", "til fliser på badet"), m, ord, h, p }));
const etikett = x => `<div class="fbilde" style="max-width:330px;margin:auto;background:#fff;color:#1b1b1b;border:2px solid #55606e;border-radius:10px;padding:10px 12px;text-align:left;font-size:15px;line-height:1.35"><b style="font-size:19px">${escT(x.navn)}</b> <span>${escT(x.hva)}</span><div style="display:flex;gap:8px;margin:8px 0">${x.m.map(m => `<div style="width:62px">${F.fare(m)}</div>`).join("")}</div><b style="font-size:17px">${escT(x.ord)}</b><br>${x.h.map(escT).join(" ")}<br><i>${x.p.map(escT).join(" ")}</i></div>`;
const etikettQ = (r, n) => {
  const x = r.av(ETI.filter(y => Math.abs(y.n - n) < 2)), fig = etikett(x), slag = r.av(["merke", "gjor", "ord", ...(n > 1 ? ["hvor", "ikke"] : [])]), navn = x.m.map(m => MERK[m][0]);
  if (slag === "merke") { const feil = MID.filter(m => !x.m.includes(m)); return x.m.length > 1 ? { type: "flervalg", sp: "Les etiketten (varen er oppdiktet). Hvilke farer advarer **merkene** om? Velg alle.", fig, riktige: x.m.map(m => stor1(MERK[m][1])), feil: r.trekk(feil, 3).map(m => stor1(MERK[m][1])), losning: x.m.map(m => `**${stor1(MERK[m][0])}:** ${MERK[m][1]}.`).join("\n"), hint: "Ta ett merke om gangen, og se på tegningen inni." } : { type: "valg", sp: "Les etiketten (varen er oppdiktet). Hvilken fare advarer **merket** om?", fig, svar: stor1(MERK[x.m[0]][1]), feil: r.trekk(feil, 3).map(m => stor1(MERK[m][1])), losning: `**${stor1(navn[0])}:** ${MERK[x.m[0]][1]}.`, hint: "Hva viser tegningen inni den røde rammen?" }; }
  if (slag === "ord") return { type: "valg", sp: "Hvilket **signalord** står på etiketten?", fig, valg: ["Fare", "Advarsel", "Forsiktig", "Forbudt"], svar: x.ord, losning: `Det står «${x.ord}». **Fare** betyr at det er alvorlig. **Advarsel** brukes når faren er mindre. Det er bare disse to ordene som brukes.`, hint: "Signalordet står rett under merkene." };
  if (slag === "hvor") { const tom = x.m.includes("miljofare") || x.m.includes("brannfarlig") || x.m.includes("etsende"); if (tom) return { type: "valg", sp: `Dere har en halv ${x.hva.includes("sprayma") || x.hva.includes("gassboks") ? "boks" : "flaske"} igjen som ingen skal bruke. Hvor skal den?`, fig, svar: "Leveres som farlig avfall", feil: ["Tømmes i vasken med mye vann", "Kastes i restavfallet med lokk på", "Helles ut på gresset i hagen"], losning: "Rester av farlige stoffer leveres som **farlig avfall** på en gjenvinningsstasjon eller et annet mottak for farlig avfall. Da skader de verken folk, renholdere eller naturen.", hint: "Hva skjer med fisken hvis det havner i avløpet?" }; }
  if (slag === "ikke") { const riktig = r.av(x.p), andre = r.trekk(ETI.filter(y => y !== x).flatMap(y => y.p).filter(p => !x.p.includes(p)), 3); return { type: "valg", sp: "Hvilket råd står på etiketten?", fig, svar: riktig, feil: andre, losning: `Rådene (**sikkerhetssetningene**) på denne etiketten er: ${x.p.join(" ")}`, hint: "Rådene står nederst på etiketten." }; }
  const m = r.av(x.m); return { type: "valg", sp: `På etiketten er det et merke for **${MERK[m][0]}**. Hva må du derfor gjøre?`, fig, svar: MERK[m][2], feil: r.trekk(MID.filter(q => !x.m.includes(q)), 3).map(q => MERK[q][2]), losning: `${stor1(MERK[m][0])}: ${MERK[m][1]}. Derfor: ${MERK[m][2].toLowerCase()}. Spør alltid en voksen før du bruker noe med faremerke.`, hint: "Tenk på hva som er farlig, og hva som hindrer akkurat det." };
};
/* Situasjoner: grad # hva skjer # det beste å gjøre # galt|galt|galt # hvorfor */
const SITU = R(`1 # Du finner en flaske uten etikett i garasjen. # La den stå og si fra til en voksen # Åpne den og lukte forsiktig|Riste den for å høre hva det er|Helle innholdet i vasken # Uten merking vet du ikke om innholdet er farlig. Lukt kan være farlig også.
1 # Du får såpe med merket «helsefare» i øyet. # Skylle lenge med vann og rope på en voksen # Gni hardt til det går over|Vente til neste dag og se om det er blitt bedre|Lukke øyet hardt og legge deg til å sove # Det viktigste er mye vann med en gang. Ring Giftinformasjonen etterpå.
2 # Lillebror har drukket av en flaske med merket «etsende». # Rope på en voksen og ringe Giftinformasjonen # Få ham til å kaste opp|Gi ham mye brus å drikke|Vente og se om han blir dårlig # Kaster han opp, brenner stoffet en gang til på vei opp. Ha flaska ved telefonen: 22 59 13 00. Puster han dårlig eller er svært syk, ringer dere 113.
2 # Naboen har helt white-spirit over i en brusflaske. # Si til en voksen at det må tilbake i en merket flaske # Sette den i kjøleskapet, så den holder seg|Skrive «ikke drikk» på korken og la den stå|Smake for å være helt sikker # Noen kan tro at det er brus. Farlige stoffer skal alltid være i originalflaska med etikett.
3 # Tomme spraybokser skal kastes etter malingen. # Levere dem på gjenvinningsstasjonen # Kaste dem i peisen, så blir de borte|Stikke hull på dem og la gassen gå ut|Grave dem ned i hagen # Boksen kan sprekke i varmen, også når den virker tom. Det er gass igjen.
3 # Klassen skal rengjøre et rør, og noen vil blande to midler så det virker bedre. # Bruke bare ett middel, og lese etiketten # Blande litt av hvert i en liten kopp|Blande dem ute, der det er frisk luft|Blande dem hvis begge er til samme bruk # Noen blandinger gir giftig gass. Det gjelder også midler som er helt vanlige hver for seg.
4 # Etiketten sier «Brukes i godt luftet rom». Dere skal lime inne om vinteren. # Lime ute, eller åpne vinduer og lage gjennomtrekk # Lime ferdig så fort som mulig med lukket dør|Holde pusten mens dere limer|Sette på en varmeovn, så limet tørker # Dampen kan gjøre dere svimle, og den er brannfarlig. En ovn ville gjort det farligere.
4 # Læreren skal velge mellom to vaskemidler som virker like godt. Det ene har merket «miljøfare». # Velge det uten faremerke # Velge det sterkeste, for sikkerhets skyld|Blande litt av hvert|Velge det billigste uansett merke # Den beste beskyttelsen er å bytte ut det farlige med noe mindre farlig. Det kalles å **erstatte** stoffet.
5 # En lastebil med oransje skilt og et faremerke har veltet i veien. # Holde lang avstand og ringe 110 # Gå bort og lese hva som står på skiltet|Hjelpe til med å samme opp det som renner ut|Ta bilder tett på til politiet # Brannvesenet vet hva tallene på skiltet betyr. Hold deg unna, og gå mot vinden hvis det lukter.
5 # Du leser at et middel er «farlig i store mengder». En venn sier: «Da er det giftig, og må forbys.» # Spørre hvor mye som er farlig, og hvordan det brukes # Være enig, for alt farlig bør forbys|Si at det er trygt, siden det selges i butikken|Prøve en liten mengde for å se # Mengden avgjør. Også salt er farlig i svært store mengder. Merkingen hjelper oss å bruke stoffer **trygt**.`).map(([n, h, svar, galt, los]) => ({ n: +n, h, svar, galt: D(galt.replace("samme opp", "samle opp")), los }));
const situQ = (r, n) => { const x = r.av(SITU.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `${x.h}\n\nHva er lurest å gjøre?`, svar: x.svar, feil: x.galt, losning: `**${pkt(x.svar)}** ${x.los}`, hint: "Hva gjør at ingen blir skadet, uansett hva stoffet er?" }; };
const merkeQ = (r, n) => { const id = r.av(MID), x = MERK[id], ann = r.trekk(MID.filter(m => m !== id), 3), v = r.hel(0, n < 2 ? 1 : 3); if (v < 2) return { type: "valg", sp: v ? "Hva betyr dette merket?" : "Hva heter dette faremerket?", fig: merkFig(id, 120), svar: stor1(x[v]), feil: ann.map(m => stor1(MERK[m][v])), losning: `Merket betyr **${x[0]}**: Stoffet ${x[1]}.`, hint: "Hva viser tegningen?" }; if (v === 2) { const alle = r.bland([id, ...ann.slice(0, 2)]); return { type: "valg", sp: `Et stoff **${x[1]}**. Hvilket merke skal det ha?`, fig: rad(alle.map((m, i) => [F.fare(m), "ABC"[i]]), 88), valg: alle.map((_, i) => "Merke " + "ABC"[i]), svar: "Merke " + "ABC"[alle.indexOf(id)], losning: `Merket for **${x[0]}** er riktig.\n${ann.slice(0, 2).map(m => `«${stor1(MERK[m][0])}» betyr noe annet: ${MERK[m][1]}.`).join("\n")}`, hint: "Hvilken tegning passer til beskrivelsen?" }; } const t = r.trekk(MID, 3); return { type: "par", sp: "Hva må du gjøre når varen har dette merket?", par: t.map(m => [stor1(MERK[m][0]), MERK[m][2]]), losning: t.map(m => `**${stor1(MERK[m][0])}:** ${pkt(MERK[m][2])}`).join("\n"), hint: "Tenk på hva faren er. Rådet skal hindre akkurat den." }; };
// Risikovurdering: hvor sannsynlig × hvor alvorlig
const RIS = [["noen knuser et begerglass", 3, 2], ["noen får saltvann på genseren", 4, 1], ["noen får såpe i øyet", 2, 2], ["en flamme tenner i langt, løst hår", 2, 4], ["noen snubler i en ledning på gulvet", 3, 3], ["noen brenner seg på en varm plate", 2, 3], ["noen søler vann på bordet", 4, 1], ["noen får sprut av et etsende middel uten briller", 3, 4], ["noen klemmer fingeren i en skuff", 2, 1], ["noen mister en stein på foten", 1, 3], ["noen skjærer seg på et glasskår", 2, 2], ["noen sklir på et vått gulv", 4, 3]];
const risikoQ = (r, n) => { const l = r.trekk(RIS, 3).map(([t, a, b]) => [t, a, b, a * b]).sort((x, y) => y[3] - x[3]); if (l[0][3] === l[1][3] || l[1][3] === l[2][3]) return risikoQ(r, n); const fig = F.tabell([["Hva kan skje?", "Hvor ofte? (1–4)", "Hvor alvorlig? (1–4)"], ...r.bland(l).map(x => [x[0], String(x[1]), String(x[2])])]); return r.sjanse(.5) ? { type: "tall", sp: `Risiko regnes ofte som *hvor ofte* ganger *hvor alvorlig*.\n\nHva blir risikoen for at ${l[0][0]}?`, fig, svar: l[0][3], losning: `$${l[0][1]}\\cdot${l[0][2]}=${l[0][3]}$. Det er den høyeste risikoen her, så den må klassen gjøre noe med først.`, hint: "Finn raden, og gang de to tallene." } : { type: "valg", sp: "Risiko regnes ofte som *hvor ofte* ganger *hvor alvorlig*.\n\nHva bør klassen gjøre noe med **først**?", fig, svar: "At " + l[0][0], feil: [l[1], l[2]].map(x => "At " + x[0]), losning: l.map(x => `At ${x[0]}: $${x[1]}\\cdot${x[2]}=${x[3]}$.`).join("\n") + "\nNoe sjeldent kan være viktigst, hvis det er svært alvorlig.", hint: "Gang tallene i hver rad." }; };
Object.assign(FIG, {
  etiE: () => etikett(ETI[2]),
  alle9: () => F.bilde("faremerker", { utforsk: true }),
  delerE: () => F.tabell([["På etiketten", "Hva det forteller"], ["Faremerket", "hva slags fare"], ["Signalordet", "«Fare» (alvorlig) eller «Advarsel»"], ["Faresetningene", "hva som kan skje"], ["Sikkerhetssetningene", "hva du skal gjøre"]]),
  trinnV: () => F.flyt(["1. Bytt ut det farlige med noe tryggere", "2. Luft godt og bruk små mengder", "3. Bruk hansker, briller og frakk"], { farger: ["gronn", "bla", "oransje"] })
});
lag({
  id: "nf7-faremerking", kap: "Stoffer og partikler", navn: "Faremerker og hensikten", ikon: "⚠️", om: "Les hele etiketten, og finn ut hvorfor merkingen er der.",
  forklar: () => [
    { t: "Tenk deg at noen heller avløpsåpner over i en brusflaske, fordi den gamle flaska er stygg. Neste dag kommer en som er tørst. **Faremerking** skal hindre akkurat slikt: at noen blir skadet fordi de ikke visste." },
    { t: "Du kjenner merkene fra før. Trykk på dem og frisk opp hva hvert av dem betyr. Tenk også: Hva ville du gjort for å verne deg?", f: FIG.alle9() },
    { t: "Merket er bare en del av etiketten. Les hele! Se på denne oppdiktede varen.", f: FIG.etiE() },
    { t: "Hver del har sin jobb. **Fare** er alvorligere enn **Advarsel**. Setningene forteller hva som kan skje, og hva du skal gjøre for å være trygg.", f: FIG.delerE() },
    { t: "Hensikten er tredelt: Å beskytte **deg**, å beskytte **de andre** (også dem som henter søppelet), og å beskytte **naturen**. Det som er litt farlig for deg, kan være svært farlig for fisk. Derfor finnes merket for miljøfare." },
    { t: "Merkene er nesten like over hele verden. En flaske fra Japan og en fra Norge har den samme røde rammen. Da kan alle forstå faren, også de som ikke kan språket. Produsentene **må** merke varene sine. Det er en lov.", f: rad([[F.fare("brannfarlig"), "Norge"], [F.fare("brannfarlig"), "Japan"], [F.fare("brannfarlig"), "Brasil"]], 90) },
    { t: "Det tryggeste er ikke hansker, men å **la være** å bruke det farlige hvis noe annet virker like godt. Rekkefølgen er viktig: Bytt ut først, så luft, så vern deg.", f: FIG.trinnV() },
    { t: "Hvis uhellet er ute: Si fra til en voksen, skyll hud og øyne med mye vann, og ring **Giftinformasjonen 22 59 13 00**. De svarer hele døgnet. I 2025 fikk de omkring 50 000 henvendelser, og vaskemidler var blant det vanligste folk spurte om. Er det livsfare, ringer dere **113**.\n\n**Husk:** Merket sier hva faren er, ordet sier hvor alvorlig det er, og setningene sier hva du gjør. Bland aldri to midler, og la farlige stoffer stå i originalflaska." }
  ],
  Q: `1 # Hva er hensikten med faremerking? # At alle skal vite om faren før de bruker noe # At flaskene skal se finere ut i butikken|At varene skal bli dyrere å kjøpe|At ingen skal få kjøpe vaskemidler # Den som vet, kan verne seg. Merkingen gir kunnskap, ikke forbud.
1 # Hvilken form og farge har faremerkene? # hvit firkant på spissen med rød ramme # rød sirkel med en skrå strek over|gul trekant med svart kant rundt|blå firkant med hvit tegning # Formen er lik på alle ni merkene, så du kjenner dem igjen med en gang. # Tenk på en ruter i en kortstokk.
1 # Hvorfor har merkene **tegninger** i stedet for bare tekst? # Alle kan forstå dem, uansett språk # Tekst tar for lang tid å trykke|Tegninger er billigere enn bokstaver|Fordi stoffene ikke har navn # Tegninger forstås raskt og av alle, også små barn og folk som ikke kan norsk.
2 # Hva er **signalordene** på faremerkede varer? # «Fare» og «Advarsel» # «Stopp» og «Kjør»|«Giftig» og «Ufarlig»|«Sterk» og «Svak» # Bare de to ordene brukes. «Fare» er det sterkeste.
2 # Hvilket signalord betyr at det er mest alvorlig? # Fare # Advarsel|De er like alvorlige|Ingen av dem betyr noe # «Fare» brukes på de alvorligste farene. «Advarsel» brukes når faren er mindre. # Hvilket ord ville du ropt til en venn på vei mot et stup?
2 # Hvorfor skal farlige stoffer stå i originalflaska? # Etiketten forteller hva det er, og hva du gjør ved uhell # Flaska passer bedre i hylla enn andre flasker|Stoffet blir ufarlig i sin egen flaske|Andre flasker er alltid for små # Uten etikett vet ingen hva som er oppi. Det er farlig, særlig for barn.
2 # Hva betyr merket med **miljøfare**? # Stoffet skader liv i vann og natur # Stoffet er laget av planter|Stoffet kan brukes i hagen|Stoffet er bra for fisken # Fisken og treet på merket er døde. Slikt skal aldri i avløpet. # Hvordan ser fisken på merket ut?
3 # Hva er forskjellen på en **faresetning** og en **sikkerhetssetning**? # Den ene sier hva som kan skje, den andre hva du skal gjøre # Den ene er på norsk, og den andre er alltid på engelsk|Den ene er til barn, og den andre er til voksne|Det er ingen forskjell, de betyr det samme # «Irriterer øynene» er en faresetning. «Bruk vernebriller» er en sikkerhetssetning.
3 # Hvorfor gjelder merkingen også folk som ikke kjøper varen? # Den verner dem som frakter, rydder og kaster den # De må betale for etikettene som er på varen|Alle må kunne lese opp etiketten på skolen|De skal kunne bestille det samme til seg selv # En renholder, en søppelhenter og en brannkonstabel trenger alle å vite hva som er i flaska.
3 # Produktet er merket med **kronisk helsefare**. Du får litt på deg og merker ingenting. Er det trygt? # Nei, skaden kan komme etter lang tid # Ja, for det gjør ikke vondt der og da|Ja, for kronisk betyr at det går over|Nei, for da smitter det til andre # Kronisk betyr at noe varer lenge eller kommer igjen. Følg rådene, også når du ikke merker noe.
3 # Hvorfor bør vi luke ut det farligste stoffet i stedet for å kjøpe bedre hansker? # Er det ikke der, kan ingen bli skadet av det # Hansker er ulovlige på kjøkkenet|Hansker gjør at stoffet blir farligere|Stoffer med merke virker aldri # Hansker kan ha hull, og noen kan glemme dem. Å fjerne faren er alltid sikrest.
4 # En vare er merket «brannfarlig» og «miljøfare». Hvilke to ting må du derfor passe på? # Holde den unna flammer, og ikke tømme den i vasken # Holde den kald, og drikke mye vann når du bruker den|Riste den godt, og kaste den i restavfallet|Bruke den raskt, og helle resten i en bekk # Hvert merke gir sin egen regel. Med to merker må du følge begge.
4 # Hvorfor er det lurt at merkene er like i hele verden? # Varer og mennesker flytter seg mellom land # Da blir varene mer farlige enn før|Da slipper vi å ha etiketter i det hele tatt|Da kan stoffene blandes trygt overalt # Du kan være på ferie, og varene kan komme fra langt unna. Felles merker hindrer misforståelser.
4 # Flaska er tom. Kan den kastes i vanlig avfall når den har merket for miljøfare? # Les etiketten, for rester kan fortsatt være farlige # Ja, for en tom flaske er alltid ufarlig|Ja, men bare hvis du skyller den i en bekk først|Nei, den må brennes hjemme i peisen # Noen dråper kan være nok til å skade. Er du usikker, lever den som farlig avfall.
4 # I 2025 gjaldt cirka 26 % av henvendelsene til Giftinformasjonen barn under fem år. Hva er den beste forklaringen? # Små barn putter ting i munnen og kan ikke lese merkene # Små barn ringer selv når de er nysgjerrige|Giftige stoffer lukter bare godt for barn|Voksne får aldri i seg noe farlig # Derfor hjelper ikke merkingen alene. Farlige stoffer må stå høyt eller innelåst.
5 # En produsent vil bruke mindre skrift og et lite merke, så flaska blir penere. Hvorfor sier loven nei? # Merkingen må være lett å se for å virke # Små merker koster mer å lage|Pene flasker er forbudt|Stoffet blir farligere av små bokstaver # Informasjon som ingen ser, beskytter ingen. Derfor finnes det regler for hvor stort merket skal være.
5 # Et naturlig stoff fra en plante har merket «akutt giftig». En venn sier: «Naturlig er jo trygt.» Hva svarer du? # Noen av de sterkeste giftene kommer fra naturen # Det er riktig, så merket må være feil|Bare stoffer fra fabrikker kan få merker|Planter kan ikke være giftige for mennesker # Revebjelle og liljekonvall er vakre og giftige. Det er stoffet og mengden som teller, ikke hvor det kommer fra.
5 # Et stoff kan ha **ingen** faremerker og likevel gi skade. Når kan det skje? # Hvis du får i deg svært mye eller er allergisk # Aldri, for uten merke er alt helt trygt|Bare når flaska er av glass|Når flaska er åpnet av noen andre før # Peanøtter har ikke faremerke, men er livsfarlige for noen. Mat merkes på andre måter, for eksempel med en liste over allergener.`,
  P: `1 # Faremerker skal hjelpe oss å bruke stoffer trygt. # Faremerker betyr at stoffet er forbudt.
1 # Tegningen på merket viser hva faren er. # Alle faremerkene betyr det samme.
2 # «Fare» er mer alvorlig enn «Advarsel». # «Advarsel» er mer alvorlig enn «Fare».
2 # Ikke bland to vaskemidler. # To vaskemidler virker best når de blandes.
3 # Sikkerhetssetningene sier hva du skal gjøre. # Sikkerhetssetningene er reklame for varen.
3 # En tom sprayboks kan fortsatt sprekke i varme. # En tom sprayboks er alltid ufarlig å brenne.
3 # Merkene er like i svært mange land. # Hvert land har sine helt egne faremerker.
4 # Naturlige stoffer kan være giftige. # Naturlige stoffer er alltid trygge.
4 # Det er best å bytte ut farlige stoffer når det går. # Det er best å bruke det sterkeste stoffet med gode hansker.
5 # Hvor mye du får i deg, har mye å si for faren. # Et stoff er enten helt farlig eller helt ufarlig.`,
  B: `1 # faremerke # et tegn som viser hva slags fare et stoff har
1 # etikett # lappen som forteller hva som er i flaska
2 # signalord # «Fare» eller «Advarsel»
2 # faresetning # en setning om hva som kan skje
2 # sikkerhetssetning # en setning om hva du skal gjøre
3 # farlig avfall # rester som skal leveres for seg
3 # kronisk # noe som varer lenge eller kommer tilbake
4 # risiko # hvor sannsynlig noe er, og hvor alvorlig det blir
4 # erstatte # å bytte ut noe farlig med noe tryggere`,
  K: `1 # Du får vaskemiddel i øyet. Hva skal skje, i rekkefølge? # Skyll med vann med en gang|Rop på en voksen mens du skyller|Les hva som står på flaska|Ring Giftinformasjonen # Vann først! Hvert sekund teller.
2 # Du skal hjelpe en voksen med et middel dere ikke har brukt før. # Se etter faremerker|Les setningene på etiketten|Finn fram hansker og åpne vinduet|Bruk midlet slik det står|Sett det høyt og lukket på plass # Les først, vern deg, bruk det og rydd det bort.
3 # Sorter tiltakene fra **best** til **svakest** vern. # Bruke noe uten faremerke i stedet|Sette på god ventilasjon|Bruke hansker og briller|Håpe at det går bra # Fjern faren først. Verneutstyr hjelper bare den som husker å bruke det.
4 # Klassen planlegger et forsøk. Hva er en god rekkefølge? # Finn ut hvilke stoffer dere skal bruke|Les etikettene|Skriv ned hva som kan gå galt|Bestem hvordan dere skal hindre det|Gjør forsøket med læreren til stede # Dette kalles en **risikovurdering**. Forskere og fabrikker gjør den hver gang.`,
  Y: `1 # Faremerket er en [firkant|sirkel|trekant] på spissen med [rød|blå|grønn] ramme.
2 # Står det «[Fare|Hei|Tilbud]» på etiketten, er stoffet farligere enn når det står «[Advarsel|Fare|Velkommen]».
3 # Rester med faremerke leveres som [farlig avfall|matavfall|restavfall]. De skal aldri tømmes i [vasken|en gjenvinningsstasjon].
4 # Det beste vernet er å [erstatte|gjemme|blande] det farlige stoffet med noe tryggere. Går det ikke, må vi [lufte|varme opp] og bruke [verneutstyr|parfyme].`,
  S: [
    { n: [1, 4], sp: "Er dette hva som **kan skje**, eller hva du **skal gjøre**?", k: ["Kan skje (faresetning)", "Skal gjøre (sikkerhetssetning)"], hint: "Er setningen en advarsel eller en ordre?", t: `0 # Irriterer huden.
0 # Svært giftig for liv i vann.
0 # Kan eksplodere ved oppvarming.
0 # Dødelig ved svelging.
0 # Gir alvorlige etseskader.
0 # Kan gjøre deg døsig og svimmel.
1 # Bruk vernehansker.
1 # Hold unna varme og flammer.
1 # Oppbevares utilgjengelig for barn.
1 # Skyll øynene godt med vann.
1 # Leveres som farlig avfall.
1 # Må ikke blandes med syrer.` },
    { n: [2, 5], sp: "Er dette trygt eller utrygt?", k: ["Trygt", "Utrygt"], hint: "Kan noen bli skadet?", t: `0 # Vaskemidlene står i et låst skap
0 # Malingsrester leveres på gjenvinningsstasjonen
0 # Dere leser etiketten før dere begynner
0 # Vinduene er åpne mens den voksne limer
0 # Flaska har fortsatt etiketten på
1 # Klorin er helt over i en saftflaske
1 # To rørrensere blandes i en bøtte
1 # Tomme spraybokser legges i bålet
1 # Avløpsåpneren står på gulvet hos en ettåring
1 # Rester av white-spirit tømmes i bekken
1 # Du lukter på en umerket flaske for å gjette hva det er` }
  ],
  V: { Q: 3.8 },
  X: [[3, 1, 5, etikettQ], [2.6, 1, 5, merkeQ], [2, 1, 5, situQ], [1.4, 3, 5, risikoQ]],
  rask: r => { const id = r.av(MID); return { q: `${stor1(MERK[id][1])}. Hvilket merke?`, svar: MERK[id][0], feil: r.trekk(MID.filter(m => m !== id), 3).map(m => MERK[m][0]) }; }
});
}
