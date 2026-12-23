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
  const X1 = Math.max(...D.xs), sx = pent(X1 / 6), x1 = Math.ceil(X1 / sx - 1e-9) * sx, Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] || undefined, nv = v => typeof v === "number" ? `${tall(v)}${D.x[1] ? " " + D.x[1] : ""}` : `«${v}»`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (!mer.length || D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (!mer.length || n < 2 || k > .86) return { type: "tall", sp: hode + `Hva var **${D.y[0].toLowerCase()}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
/* ---------- slutt på hjelperne ---------- */

/* ============================== EGEN UNDERSØKELSE ============================== */
/* Spørsmål som kan undersøkes: grad # godt spørsmål # for vagt eller en mening|… # hvorfor det gode er godt */
const SPM7 = R(`1 # Hvor mange minutter tar det før en isbit smelter i sola? # Er is mye bedre enn snø når det er sommer?|Hvorfor er det så fint med sol? # Tiden kan måles med klokke
1 # Hvilket av de tre plasterne sitter lengst på i dusjen? # Hvilket plaster er kulest?|Er plaster en god oppfinnelse? # Tiden plasteret sitter på, kan måles
1 # Hvor høyt spretter ballen når den slippes fra én meter? # Hvilken ball er morsomst?|Liker folk baller? # Høyden kan måles med målebånd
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
4 # Bruker en LED-pære mindre energi enn en glødepære på én time? # Er LED-pærer framtida?|Hva slags lys synes folk er penest? # Energien kan leses av på en strømmåler
4 # Hvor mye synker vannstanden i et fat på fem dager i sola og i skyggen? # Er sola sterk?|Hvor blir alt vannet i verden av? # Vannstanden kan måles med linjal hver dag
4 # Blir reaksjonstiden lengre når vi svarer på spørsmål samtidig? # Er det dumt å gjøre to ting på en gang?|Hvordan virker hjernen? # Reaksjonstiden kan måles med et enkelt fallforsøk
5 # Har elever som sykler til skolen, lavere hvilepuls enn de som blir kjørt? # Er det best for alle å sykle?|Hvorfor er noen sprekere enn andre? # Pulsen kan telles hos mange elever i hver gruppe
5 # Er det mer støv på snøen 10 meter fra veien enn 100 meter fra veien? # Er veier et problem for naturen?|Hvor kommer all forurensning fra? # Støvet i like mye snø kan smeltes ut og veies
5 # Smaker yoghurten like søt når den er farget grønn, hvis de som smaker, ikke vet hva vi tester? # Hvilken farge bør yoghurt ha?|Er grønn mat ekkel? # Alle gir poeng fra 1 til 10 etter samme skala
5 # Øker antall frø som spirer, når jorda er 20 °C i stedet for 10 °C? # Hvilken jord liker frø best?|Hva er hemmeligheten bak grønne fingre? # Spirene i hver potte kan telles`).map(([n, god, galt, hv]) => ({ n: +n, god, galt: D(galt), hv }));
const sporsmalQ = (r, n) => { const x = r.av(SPM7.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: "Hvilket av disse spørsmålene kan en klasse finne svar på med en **undersøkelse**?", svar: x.god, feil: r.trekk([...x.galt, ...r.av(SPM7.filter(y => y !== x)).galt], 3), losning: `«${x.god}» kan undersøkes. ${pkt(x.hv)} De andre spørsmålene er for vage, eller de handler om hva folk synes.`, hint: "Hvilket spørsmål kan du svare på ved å telle eller måle?" }; };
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
const FEIL7 = R(`1 # To frø får vann. Det ene frøet står i sola og er en bønne. Det andre står i skapet og er en solsikke. # De bruker to ulike slags frø # Frøene får vann begge to|De har glemt å gi frøene navn|Det ene frøet står i sola # Bruk samme slags frø. Da er det bare lyset som er ulikt.
1 # Ada kaster et tungt papirfly inne. Bo kaster et lett papirfly ute i vind. De måler hvor langt flyene går. # Det ene flyet er ute i vinden # Papirflyene har ulik masse|De måler med målebånd|De bruker fly av papir # Begge flyene må kastes på samme sted. Da er det bare massen som er ulik.
1 # En klasse vil finne ut hvilken is som smelter først. De tar saftis på fat i sola og fløteis i en kopp i skyggen. # Isen står på ulike steder # De ser på når isen smelter|De tester to slags is|Isen ligger i kopp og på fat hjemme # Begge slags is må stå på like fat på samme sted.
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
  if (en && uv > 0 && !m.includes(uv)) { const alle = r.bland([...m, uv]); return { type: "tall", sp: `${hva} (${enhet}):\n\n${alle.map(tall).join(" · ")}\n\nI én av målingene gikk noe galt. Klassen vet hvilken og tar den ikke med. Hva blir gjennomsnittet av de andre?`, svar: s, enhet, losning: `Målingen ${tall(uv)} er langt fra de andre. De andre er ${og(m.map(tall))}. $(${m.map(tall).join("+")}):${k}=${tall(sum)}:${k}=${tall(s)}$. De må fortelle i rapporten at de strøk en måling, og hvorfor.`, hint: "Finn målingen som er helt annerledes. Legg sammen resten, og del på hvor mange de er." }; }
  return { type: "tall", sp: `${hva} (${enhet}):\n\n${m.map(tall).join(" · ")}\n\nHva er **gjennomsnittet**?`, svar: s, enhet, losning: `Legg sammen, og del på antall målinger: $(${m.map(tall).join("+")}):${k}=${tall(sum)}:${k}=${tall(s)}$.`, hint: `Legg sammen alle tallene, og del på ${k}.` };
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
  { n: [3, 5], hva: "To grupper målte hvor lenge samme såpeboble varte. Hver gruppe målte fem ganger.", x: ["Måling", ""], y: ["Tid", "s"], xs: ["A1", "A2", "A3", "A4", "A5"], ys: [12, 13, 12, 11, 12], vis: "tabell", regn: false, q: `3 # Gruppe B fikk 4, 21, 9, 17 og 9 sekunder. Begge har snitt 12 s. Hvem har de **sikreste** målingene? # Gruppe A, for tallene ligger tett # Gruppe B, for de har den lengste tiden|Begge er like sikre, for snittet er likt|Gruppe B, for tallene er mer ulike # Når målingene ligger tett, kan vi stole mer på snittet. Er de spredt, bør vi måle flere ganger. # Se på hvor like tallene er.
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
3 # Vekta viser 5 gram når den er tom. Du veier ti epler. Hva skjer? # Alle eplene ser 5 gram for tunge ut # Noen epler blir for tunge og noen for lette|Feilen forsvinner når du har veid alle ti|Bare det siste eplet får feil masse # Dette er en **skjev feil**. Den er lik hver gang, og den blir ikke borte i snittet. # Blir feilen lik hver gang, eller ulik?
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
1 # Klokka på klasserommet går to minutter for fort # Den er like feil hver gang.
1 # Alle måler fra skaftet i stedet for fra gulvet # Alle målingene blir for korte.` }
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
  const [hva, enhet, grunn, steg] = r.av([["Så mange fornøyde kunder har isbilene", "prosent", 90, 2], ["Så lenge varer batteriene", "timer", 40, 1], ["Så høyt spretter ballene", "cm", 80, 2], ["Så mange elever sykler til skolen", "elever", 200, 5], ["Så mye koster sekkene", "kroner", 800, 10]]), a = grunn + steg * r.hel(1, 2), b = a + steg * r.hel(2, 3), fra = grunn, til = grunn + steg * 6, navn = r.av([["Vårt", "Andres"], ["Rask", "Super"], ["Nor", "Vind"], ["A", "B"]]), stor = r.sjanse(.5), l = stor ? [[navn[0], b], [navn[1], a]] : [[navn[0], a], [navn[1], b]], ekte = r.sjanse(.3), fig = lureSoyler(l, ekte ? 0 : fra, ekte ? Math.ceil(til / (steg * 4)) * steg * 4 : til, { enhet, del: ekte ? 4 : 3 }), hoy = stor ? navn[0] : navn[1], v = r.des(0, 1, 2);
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
}
