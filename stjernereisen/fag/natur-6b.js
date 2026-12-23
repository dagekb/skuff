/* Stjernereisen: naturfag, 6. trinn, andre del (sopp, mangfold, nordområdene, månen, jorda og landskapet). */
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

/* ============================== SOPP OG BAKTERIER ============================== */
/* Bakterier som dobler seg */
const dobleQ = (r, n) => {
  const min = r.av(n < 4 ? [20, 30] : [20, 30, 40]), k = r.hel(n < 3 ? 2 : 3, n < 3 ? 3 : n < 5 ? 4 : 6), st = r.av(n < 3 ? [1, 10, 100] : [1, 5, 10, 20, 50, 100]), slutt = st * 2 ** k, tid = min * k, tt = tid % 60 ? `${tid >= 60 ? Math.floor(tid / 60) + (tid >= 120 ? " timer og " : " time og ") : ""}${tid % 60} minutter` : `${tid / 60 === 1 ? "én time" : tallord(tid / 60) + " timer"}`, rad1 = Array.from({ length: k + 1 }, (_, i) => tall(st * 2 ** i));
  return { type: "tall", sp: `Det er ${st === 1 ? "1 bakterie" : st + " bakterier"} på en varm kyllingbit. De dobler seg hvert ${min === 20 ? "tjuende" : min === 30 ? "trettiende" : "førtiende"} minutt. Hvor mange er det etter **${tt}**?`, svar: slutt, enhet: "bakterier", hvis: { [st * k * 2]: "De dobler seg hver gang. Du må doble svaret ditt, ikke legge til like mye.", [st * (k + 1)]: "Hver bakterie blir til to. Da øker det mer og mer." }, losning: `På ${tt} dobler de seg ${tallord(k)} ganger: ${rad1.join(" → ")}. Det blir **${tall(slutt)}** bakterier.`, hint: `Finn først ut hvor mange ganger de rekker å doble seg på ${tid} minutter.` };
};
/* Mat som er oppbevart ulikt */
const MATTID = [["kylling med ris", "4 °C", "70 °C"], ["melk", "4 °C", "22 °C"], ["kjøttdeig", "−18 °C", "22 °C"], ["fiskegrateng", "4 °C", "30 °C"], ["en pose reker", "−18 °C", "20 °C"], ["pastasalat", "4 °C", "25 °C"]];
const matQ = (r, n) => {
  const [mat, kald, varm] = r.av(MATTID.filter(x => x[2] !== "70 °C")), t = r.hel(3, 8);
  if (r.sjanse(.5)) return { type: "valg", sp: `To like porsjoner med ${mat.replace("en pose ", "")} står i ${t} timer. Den ene står i ${kald}, den andre i ${varm}. Hvor har det blitt **flest** bakterier?`, valg: [`i ${varm}`, `i ${kald}`, "like mange begge steder"], svar: `i ${varm}`, losning: `Bakterier formerer seg fort når det er lunkent. I ${kald === "4 °C" ? "kjøleskapet går det svært sakte" : "fryseren står det helt stille"}. Derfor blir det flest i **${varm}**.`, hint: "Når trives bakterier best?" };
  return { type: "valg", sp: `Middagen er ferdig, og det er ${mat.replace("en pose ", "")} til overs. Hva er **tryggest**?`, svar: "Sette maten i kjøleskapet så snart den har kjølt seg litt ned", feil: ["La maten stå på benken til neste dag og så lukte på den", "Sette maten i vinduskarmen i sola så den holder seg lunken", "La maten stå i den varme ovnen med døra åpen over natta"], losning: `Bakterier formerer seg fort mellom omtrent 5 og 60 °C. I kjøleskapet, ved 4 °C, går det mye saktere. Noen farlige bakterier lukter ikke, så nesa er ingen sikker test.`, hint: "Hvor vokser bakterier saktest?" };
};
Object.assign(FIG, {
  soppen: () => F.bilde("soppen", { navn: ["hatt", "mycel", "sporer"] }),
  nedbryting: () => F.bilde("nedbrytere", {}),
  veksttabell: () => F.tabell([["Tid", "Antall bakterier"], ["0 min", "1"], ["20 min", "2"], ["40 min", "4"], ["1 time", "8"], ["2 timer", "64"], ["3 timer", "512"]]),
  brodforsok: () => F.tabell([["Brødskive", "Etter 8 dager"], ["i pose på benken", "mye mugg"], ["i pose i kjøleskapet", "to små flekker"], ["tørket i ovnen", "ingen mugg"]])
});
lag({
  id: "nf6-sopp", kap: "Alt som lever", navn: "Sopp og bakterier", ikon: "🍄", om: "Naturens ryddegjeng, som både lager mat og ødelegger den.",
  forklar: () => [
    { t: "Hvert år faller tusenvis av blader fra trærne i skogen. Likevel blir vi ikke begravd i løv. Hvem rydder? Svaret er **sopp**, **bakterier** og smådyr. De spiser det døde og gjør det om til næring som plantene kan bruke igjen. Trykk og finn dem!", f: F.bilde("nedbrytere", { utforsk: true }) },
    { t: "Det vi plukker og kaller sopp, er bare en liten del. Selve soppen er et nett av tynne tråder i jorda, og det heter **mycel**. Soppen lager ikke frø. Den sprer seg med bittesmå **sporer** som vinden tar med seg.", f: F.bilde("soppen", { utforsk: true }) },
    { t: "En sopp er ikke en plante. Den har ikke fotosyntese, så den må få næringen fra noe annet. Mange sopper **samarbeider** med trær: Soppen gir treet vann og mineraler, og treet gir soppen sukker. Uten soppen hadde skogen hatt det vanskelig." },
    { t: "**Bakterier** er noe helt annet. En bakterie er bare **én celle**, så liten at tusen stykker på rad blir omtrent en millimeter lange. Den har ingen cellekjerne. Arvestoffet flyter fritt.", f: F.bilde("bakterie", { navn: ["dna", "vegg", "flagell"] }) },
    { t: "Bakterier formerer seg ved å **dele seg i to**. Når de har det varmt og har mat, kan det ta bare 20 minutter. Dra i skyveren for temperatur. Hva skjer ved 4 °C, og hva skjer ved 37 °C? (I diagrammet betyr 10³ tusen, og 10⁶ betyr en million.)", f: F.sim("bakterievekst", { temp: 37, mat: "mye" }, { vis: ["temp"] }) },
    { t: "De fleste bakterier er **ufarlige**, og mange er nyttige. De hjelper deg å fordøye maten, og de lager yoghurt og ost. Gjær er en sopp som får brødet til å heve. Sopp og bakterier lager også mange medisiner.", f: emo("🧀", "🍞", "🥛") },
    { t: "Noen kan gjøre deg syk. Beskytt deg slik: **Vask hendene** før mat og etter do, sett maten **kaldt**, og stek kylling og kjøttdeig **gjennom**. Bakterier dør når det blir varmt nok." },
    { t: "Noen sopper er dødelig giftige, og de kan ligne på spiselige. Ingen regel om lukt, farge eller smak er sikker. Spis **bare** sopp som en soppkontroll har sagt ja til. Har noen spist feil sopp: ring **Giftinformasjonen 22 59 13 00** med en gang.\n\n**Husk:** sopp og bakterier rydder i naturen, de fleste er nyttige, og kulde, varme og rene hender stopper de farlige.", f: emo("🍄") }
  ],
  I: [{ b: "soppen", d: `1 # hatt # hatten # beskytter skivene mot regn
1 # stilk # stilken # løfter hatten opp, så sporene kan fly av gårde
1 # sporer # sporene # er bittesmå og sprer soppen med vinden
2 # skiver # skivene # sitter under hatten, og her blir sporene laget
2 # mycel # mycelet # er et nett av tråder i jorda som tar opp næring
3 # rot # sopproten # er stedet der soppen og treet bytter næring med hverandre` }, { b: "nedbrytere", n: [2, 5], d: `2 # meitemark # meitemarken # drar løv ned i jorda og lager ganger med luft
2 # sopp # soppen # sprer sporer og bryter ned døde planter
2 # skrukketroll # skrukketrollet # er et krepsdyr på land som biter løvet i mindre biter
3 # strolag # strølaget # er løv og kvister som nettopp har falt ned
3 # mold # molda # er mørk jord full av rester som er delvis brutt ned
3 # mycel # sopptrådene # sprer seg gjennom jorda og suger opp næring
4 # tusenbein # tusenbeinet # spiser dødt løv og har to par bein på de fleste leddene
4 # spretthale # spretthalen # er et par millimeter lang, og det kan være tusenvis av dem på en kvadratmeter
4 # bakterier # bakteriene # bryter ned det aller siste, så plantene kan bruke næringen igjen` }, { b: "bakterie", n: [2, 5], d: `2 # dna # arvestoffet # ligger fritt i cella, uten kjerne rundt
2 # flagell # flagellen # snurrer som en propell og driver bakterien framover
2 # vegg # celleveggen # er et stivt skall som gir bakterien form
3 # membran # cellemembranen # er en tynn hinne som styrer hva som slipper inn og ut
4 # kapsel # kapselen # er et slimlag ytterst som beskytter mot uttørking
4 # ribosom # ribosomene # er små korn som bygger proteiner
5 # plasmid # plasmidet # er en liten ekstra ring med arvestoff som kan deles med andre` }],
  Q: `1 # Hva gjør sopp og bakterier med døde blader i skogen? # De bryter dem ned til næring # De maler dem brune|De gjør dem levende igjen|De gjemmer dem under steiner # Næringen går tilbake til jorda, og nye planter kan bruke den. # Hvem rydder opp etter høsten?
1 # Hvordan sprer sopper seg? # med sporer # med frø~Det er planter som har frø.|med egg|med røtter # Sporene er så lette at vinden tar dem med seg. # De er mye mindre enn frø.
1 # Hvor mange celler har en bakterie? # én # to|hundre|flere millioner # Bakterier er encellede. # Det er så få som det går an å ha.
1 # Hva er det viktigste du kan gjøre for å ikke få bakterier fra hendene i maten? # Vaske hendene med såpe # Holde hendene i lomma|Blåse på hendene|Tørke dem på genseren # Såpe og vann fjerner bakterier og virus. Vask før du spiser og etter at du har vært på do. # Hva gjør du før middag?
1 # Når kan du spise sopp du har funnet i skogen? # Når en soppkontroll har sagt at den er trygg # Når den lukter godt og ikke smaker bittert~Giftige sopper kan både lukte og smake godt.|Når det er tydelig at snegler har spist av den~Snegler tåler gift som vi ikke tåler.|Når den har en fin og klar farge # Noen dødelig giftige sopper ligner på de spiselige. Bare de som kan sopp skikkelig, kan avgjøre det. # Hvem kan sopp på ordentlig?
1 # Hvilken sopp får gjærbakst til å heve? # gjær # fluesopp|muggsopp|kantarell # Gjær er en encellet sopp som lager karbondioksid av sukker. # Hva tar du i deigen når du baker boller?
2 # Hva kaller vi nettet av tråder som er selve soppen? # mycel # røtter~Sopp har ikke røtter slik planter har.|stilk|sporer # Trådene kan strekke seg over store områder under bakken. # Det ligger under jorda. # soppen
2 # Hvordan formerer bakterier seg? # De deler seg i to # De legger egg|De slipper frø|De får unger som drikker melk # Én blir til to, to blir til fire, fire blir til åtte. # Hva blir en av to?
2 # Tabellen viser at 1 bakterie blir til 8 på én time. Hvor mange blir det på to timer? # 64 # 16~Det dobler seg tre ganger til, ikke bare én gang.|9|80 # Hvert tjuende minutt dobler tallet seg: 8, 16, 32, 64. # Les av raden for 2 timer. # veksttabell
2 # Hvorfor holder melk seg lenger i kjøleskapet? # Bakteriene formerer seg saktere når det er kaldt # Kulde dreper alle bakterier i melka med en gang~De lever fortsatt, men vokser sakte.|Melk er laget for å være så kald som mulig|Lyset i kjøleskapet renser den # Bakteriene lever, men de deler seg mye saktere i kulda. # Hva skjer med farten når det blir kaldt?
2 # Hvilke matvarer er laget med hjelp av bakterier? # yoghurt|ost # eplejuice|egg # Bakterier gjør melkesukkeret om til melkesyre. Da tykner melka og blir syrlig. # Hvilke av dem smaker syrlig og er laget av melk?
2 # Hva får treet av soppen når de samarbeider? # vann og mineraler # sollys|sukker~Det er motsatt: Treet gir soppen sukker.|blader # Sopptrådene når mye lenger ut i jorda enn røttene gjør. # Hva finnes i jorda som treet trenger?
3 # Tabellen viser et forsøk med tre brødskiver. Hva trenger muggsopp for å vokse? # fuktighet og varme # tørr luft og kulde|bare lys|salt og sukker # Den tørkede skiva fikk ingen mugg, og den kalde fikk lite. # Sammenlign de to som fikk minst mugg. # brodforsok
3 # Du ser en muggflekk på brødet. Hvorfor bør du ikke bare skjære vekk flekken? # Sopptråder kan ha vokst usynlig inn i brødet # Flekken kommer tilbake på kniven|Brødet blir for lite|Mugg er bare farge # Myceltrådene er for tynne til å se. Noen muggsopper lager gift, så kast brødet. # Hva er det du ikke kan se?
3 # Hva er en **antibiotikakur** mot? # sykdom som skyldes bakterier # forkjølelse~Den skyldes virus, og da virker ikke antibiotika.|brukket arm|alle slags sykdommer # Antibiotika dreper bakterier eller stopper dem fra å vokse. Virus er bygd helt annerledes. # Ordet betyr «mot liv». Hvilke små levende vesener?
3 # Hvor mange av bakteriene i verden er farlige for deg? # bare en liten del # alle|omtrent halvparten|ingen~Noen få kan gjøre deg syk. # De fleste er ufarlige eller nyttige. I tarmen har du billioner som hjelper deg. # Tenk på alle dem som bor i tarmen din.
3 # Hvorfor må kylling og kjøttdeig stekes helt gjennom? # Varmen dreper bakterier som kan være inni # Da blir kjøttet kaldere|Rått kjøtt har ingen næring|Da vokser bakteriene bedre # Kjøttdeig er malt, så bakterier fra overflaten er blandet helt inn. Over 70 °C dør de fleste. # Hva skjer med bakterier når det blir veldig varmt?
3 # Hvorfor bruker vi en egen skjærefjøl til rå kylling? # Så bakteriene ikke kommer over på salaten # Så kyllingen ikke blir kald|Fordi kylling flekker mer enn salat|Fordi det ser penere ut # Kyllingen skal stekes, og da dør bakteriene. Salaten spises rå. # Hva blir **ikke** stekt?
4 # Et tre faller i skogen. Hvorfor er det bra å la det ligge? # Sopp og insekter lever av det døde treet # Treet kan slå rot og vokse opp igjen|Det holder skogen ryddig og fin|Det stopper all nedbryting rundt treet # Tusenvis av arter i Norge trenger dødt tre. Næringen går tilbake til jorda. # Hvem trenger dødt tre? # nedbryting
4 # Hvorfor må du ta hele antibiotikakuren selv om du føler deg frisk? # Bakteriene kan være der ennå, og legen har valgt riktig lengde # Medisinen er for dyr til å kaste i søpla når du er blitt frisk|Kroppen blir vant til å være syk hvis du slutter|Pillene virker bare hvis esken er helt tom til slutt # Ta alltid medisin slik legen har sagt. Del den aldri med andre, og ta aldri vare på rester. # Hvem har bestemt hvor mange piller det er?
4 # Hva betyr det at en bakterie er **resistent**? # Den tåler medisinen # Den er dobbelt så stor|Den er blitt til et virus|Den kan ikke dele seg # Når vi bruker mye antibiotika, overlever de som tåler det, og de blir flere. Derfor bruker vi det bare når vi må. # Hva skjer når medisinen ikke virker?
4 # Lav på en stein er egentlig to organismer som lever sammen. Hvilke? # en sopp og en alge # to moser|en bakterie og et tre|en plante og et dyr # Algen lager sukker med fotosyntese, og soppen gir feste og holder på vann. # Den ene kan lage mat av lys, den andre kan det ikke.
4 # Du blåser i en brødpose og lukker den. Etter fem dager har skiva mugnet. Hvor kom muggen fra? # Sporer som var i lufta og på brødet # Den ble laget av brødet av seg selv~Alt levende kommer fra noe levende.|Fra plasten i posen|Fra lyset i rommet # Sporer av muggsopp finnes nesten overalt i lufta. Når de får fukt og mat, begynner de å vokse. # Hvordan sprer sopper seg?
4 # Elevene stryker finger på hver sin plate med næring, én før og én etter håndvask. Hva er **likt** i et rettferdig forsøk? # platene|temperaturen|hvor lenge de venter # om fingeren er vasket # Bare håndvasken er ulik. Platene skal være lukket hele tiden, og en voksen kaster dem, for det kan vokse farlige bakterier der. # Hva er det de vil undersøke?
5 # Tenk deg at all sopp og alle bakterier forsvant. Hva ville skje først? # Døde planter og dyr ville hope seg opp # Alle ville bli friske og leve evig|Plantene ville vokse mye fortere|Ingenting, for de er så små # Uten nedbryting går ikke næringen tilbake til jorda. Etter en stund ville plantene sulte. # Hvem gjør om det døde til næring?
5 # Fleming så i 1928 at bakteriene døde rundt en muggflekk. Hva hadde han oppdaget? # At muggsoppen laget et stoff som dreper bakterier # At mugg egentlig er en slags bakterie med hår|At bakterier spiser mugg når de er sultne|At bakteriene hadde sluttet å vokse av kulde # Stoffet fikk navnet **penicillin** og har reddet millioner av liv. # Hvorfor ble det tomt akkurat rundt soppen?
5 # Hvorfor virker ikke antibiotika mot influensa? # Influensa skyldes et virus # Influensa er for svak|Influensa sitter i musklene|Bakteriene gjemmer seg om vinteren # Virus er ikke celler. De har verken cellevegg eller egen fordøyelse som medisinen kan angripe. # Hva er det som gir influensa?
5 # Ei bolle med ris ble stående varm hele ettermiddagen. En voksen varmer den opp til den damper. Kan den likevel gjøre dere syke? # Ja, noen bakterier lager gift som tåler varme # Nei, varme fjerner alt som er farlig|Nei, ris kan ikke bli dårlig|Ja, for risen blir for tørr # Bakteriene dør, men giften deres kan bli igjen. Derfor må maten **raskt** i kjøleskapet. # Dør også det bakteriene har laget?
5 # En sopp i Oregon i USA dekker mange kvadratkilometer. Hvordan kan det være **én** sopp? # Trådene henger sammen under bakken og har samme arvestoff # Alle hattene er like høye og har den samme fargen|Den har én veldig stor hatt som dekker hele skogen|Folk har bestemt at den skal telles som én # Mycelet til honningsoppen har vokst i flere tusen år. Hattene er bare små deler av den. # Hvor er mesteparten av soppen?
5 # Hvilket argument er best for at vi bør la noe løv ligge i hagen? # Meitemark og sopp gjør det om til næring for plantene # Løv er finere enn gress når det er blitt gult og rødt|Da slipper vi å gå ut når det regner og er kaldt|Naboen gjør det, og hagen deres er stor # Løvlaget gir også skjul for insekter og pinnsvin om vinteren. # Hvem lever av løvet?`,
  P: `1 # Mange bakterier er nyttige # Alle bakterier er farlige
1 # Sopp sprer seg med sporer # Sopp sprer seg med frø
2 # Kulde gjør at bakterier vokser saktere # Kulde dreper alle bakterier med en gang
2 # Den største delen av soppen er under bakken # Hatten er hele soppen
3 # Noen spiselige og giftige sopper ligner på hverandre # Alle giftige sopper er røde
3 # Antibiotika virker mot bakterier # Antibiotika virker mot forkjølelse
4 # Sopp og trær kan hjelpe hverandre # Sopp skader alltid trærne den vokser ved
4 # Du kan ikke alltid lukte om maten er farlig # Mat som lukter godt, er alltid trygg
5 # Bakterier levde på jorda lenge før dyrene # Bakterier kom til jorda sammen med menneskene
5 # Bakterier kan utvikle seg så de tåler medisin # Bakterier er helt like i dag som de alltid har vært`,
  B: `1 # sporer # bittesmå korn som sopp sprer seg med
1 # nedbryter # organisme som lever av døde planter og dyr
1 # bakterie # levende vesen med bare én celle uten kjerne
2 # mycel # nettet av tynne sopptråder i jorda
2 # gjær # encellet sopp som får deig til å heve
2 # mugg # sopp som vokser på gammel mat
3 # antibiotika # medisin mot bakterier
3 # infeksjon # sykdom der små organismer formerer seg i kroppen
4 # resistent # tåler medisinen
4 # lav # en sopp og en alge som lever sammen
5 # penicillin # medisin som først ble funnet i en muggsopp`,
  K: `1 # Vask hendene slik at bakteriene forsvinner. # Fukt hendene|Ta såpe|Gni overalt i minst 20 sekunder|Skyll godt|Tørk med et rent håndkle
2 # Fra blad på treet til ny plante. # Bladet faller til bakken|Skrukketroll og meitemark biter det i småbiter|Sopp og bakterier bryter ned resten|Næringen blir en del av jorda|En ny plante tar opp næringen
3 # Hvordan sprer en sopp seg? # Skivene lager sporer|Vinden tar med seg sporene|En spore lander et sted med fukt og næring|Det vokser ut tynne tråder|Trådene lager en ny hatt
4 # Slik oppstår resistente bakterier. # Noen få bakterier tåler medisinen ved en tilfeldighet|Antibiotika dreper de andre|De som er igjen, får god plass og mye mat|De deler seg og blir mange|Medisinen virker dårligere neste gang
5 # Slik lager du yoghurt. En voksen er med på oppvarmingen. # Varm melka så uønskede bakterier dør|La den bli lunken|Rør inn litt yoghurt med levende bakterier|La den stå lunkent i flere timer|Sett den kaldt når den er tykk`,
  Y: `1 # Sopp har [sporer|frø|egg], og en bakterie har [én celle|mange celler|ingen celler].
2 # Bakterier formerer seg [sakte|fort|aldri] i kjøleskapet og [fort|sakte|aldri] når det er lunkent.
3 # Antibiotika virker mot [bakterier|virus|gift], men ikke mot [virus|bakterier|infeksjoner fra bakterier].
4 # Lav er en [sopp|mose|plante] og en [alge|bille|rot] som lever sammen.
5 # Fleming så at en [muggsopp|bakterie|plante] laget et stoff som drepte [bakterier|sopp|virus].`,
  S: [{ n: [1, 3], sp: "Er soppen eller bakterien til nytte eller til skade her?", k: ["Nytte", "Skade"], t: `0 # Gjær får brødet til å heve
0 # Bakterier gjør melk til yoghurt
0 # Sopp bryter ned døde blader
0 # Bakterier i tarmen hjelper fordøyelsen
0 # Sopp gir trærne mineraler
1 # Muggsopp ødelegger brødet
1 # Bakterier i rå kylling gir vondt i magen
1 # Bakterier gir halsbetennelse
1 # Råte i veggen på et hus
1 # Fluesopp er giftig` }, { n: [2, 5], sp: "Hva stopper bakteriene, og hva hjelper dem?", k: ["Stopper eller bremser", "Hjelper dem"], t: `0 # vaske hendene med såpe
0 # steke kjøttkakene gjennom
0 # sette maten i kjøleskapet
0 # salte fisken # Salt trekker vann ut av bakteriene.
0 # tørke kjøtt
0 # fryse bærene
1 # la gryta stå lunken i timevis
1 # bruke samme kniv til rå kylling og agurk
1 # ha en fuktig klut liggende lenge
1 # la melka stå i sola
1 # spise uten å vaske hendene` }],
  X: [[2.2, 2, 5, dobleQ], [1.5, 1, 5, matQ]],
  rask: `Sopp sprer seg med # sporer # frø|egg|pollen
Får deig til å heve # gjær # mugg|salt|virus
Bakterier deler seg i # to # fem|ti|hundre
Antall celler, bakterie # én # to|ti|tusen
Selve soppen i jorda # mycel # rot|frø|stilk
Medisin mot bakterier # antibiotika # vaksine|vitamin|plaster
Kjøleskap skal ha # 4 °C # 15 °C|25 °C|37 °C
Sopp og alge sammen # lav # mose|tang|gress
Influensa skyldes # virus # bakterie|sopp|mugg
Bryter ned dødt løv # sopp # gran|elg|rev
Yoghurt lages med # bakterier # virus|mugg|sporer
1, 2, 4, 8, … # 16 # 10|12|32`
});

/* ============================== BIOLOGISK MANGFOLD ============================== */
const RUTEARTER = { eng: ["blåklokke", "rødkløver", "prestekrage", "gress", "tiriltunge", "engsoleie"], plen: ["gress", "løvetann", "hvitkløver"], hogst: ["bjørk", "bringebær", "geitrams", "gress", "smyle"], skog: ["blåbær", "mose", "bregne", "linnea", "tyttebær", "lav"], strand: ["strandrug", "rynkerose", "strandkål", "tiriltunge"] };
const ruteQ = (r, n) => {
  const [a, b] = r.trekk(["eng", "plen", "hogst", "skog", "strand"], 2), rute = (k, ant) => r.trekk(RUTEARTER[k], Math.min(ant, RUTEARTER[k].length)).map(x => [x, r.hel(2, 14)]), nA = r.hel(3, 5), A = rute(a, nA), B = rute(b, Math.max(2, A.length - r.hel(1, 2))), l = r.bland([["Rute 1", A], ["Rute 2", B]].map((x, i) => x)), R1 = l[0][1], R2 = l[1][1], flest = R1.length > R2.length ? "rute 1" : "rute 2", sum = x => x.reduce((s, y) => s + y[1], 0);
  const fig = F.tabell([["Rute 1", "Rute 2"], [R1.map(x => `${x[0]}: ${x[1]}`).join("¤"), R2.map(x => `${x[0]}: ${x[1]}`).join("¤")]]).replace(/¤/g, "<br>");
  if (n < 3 || r.sjanse(.4)) return { type: "valg", sp: "Elevene talte planter i to like store ruter. Hvilken rute har **flest arter**?", fig, valg: ["rute 1", "rute 2", "like mange i begge"], svar: flest, losning: `Rute 1 har ${tallord(R1.length)} arter, og rute 2 har ${tallord(R2.length)}. Da er mangfoldet av arter størst i **${flest}**. Vi teller **slagene**, ikke hvor mange planter det er.`, hint: "Tell de ulike navnene, ikke plantene." };
  const v = r.sjanse(.5); return v ? { type: "tall", sp: "Elevene talte planter i to like store ruter. Hvor mange **ulike arter** fant de til sammen? En art som er i begge rutene, telles én gang.", fig, svar: new Set([...R1, ...R2].map(x => x[0])).size, enhet: "arter", losning: `De fant ${og([...new Set([...R1, ...R2].map(x => x[0]))])}. Det er **${new Set([...R1, ...R2].map(x => x[0])).size}** ulike arter.`, hint: "Skriv en liste, og stryk dem som står to ganger." } : { type: "tall", sp: "Elevene talte planter i to like store ruter. Hvor mange **planter** talte de i rute 1?", fig, svar: sum(R1), enhet: "planter", hvis: { [R1.length]: "Det er antall arter. Hvor mange planter er det til sammen?" }, losning: `$${R1.map(x => x[1]).join("+")}=${sum(R1)}$ planter, fordelt på ${tallord(R1.length)} arter.`, hint: "Legg sammen tallene i rute 1." };
};
/* Tiltak: grad # problemet # det som hjelper best # galt|galt|galt # hvorfor */
const TILTAK = R(`1 # Humlene i nabolaget finner lite mat. # Så ville blomster og la noe av gresset vokse # Klippe plenen kortere, og gjøre det hver dag|Sette ut plastblomster i mange farger langs veien|Legge asfalt på noen av stedene der det er gress # Blomstene gir nektar og pollen fra vår til høst.
1 # Det ligger mye plast på stranda der ærfuglen hekker. # Rydde søppel før fuglene kommer om våren # Rydde akkurat når fuglene ruger~Da kan fuglene skremmes bort fra reiret.|Grave plasten ned i sanden|Male plasten i samme farge som sanden # Dyr kan sette seg fast i plast eller spise den. Vi rydder når vi ikke forstyrrer.
1 # Det er få steder fuglene kan bygge reir. # Henge opp fuglekasser og la gamle trær stå # Fjerne alle busker og trær på skolegården|Spille høy musikk der fuglene pleier å være|Male alle trærne blå så de synes godt # Mange fugler hekker i hull i gamle trær. En fuglekasse kan erstatte hullet.
2 # Lupiner sprer seg langs elva og tar plassen fra andre blomster. # Fjerne lupinene sammen med voksne før de får frø # Vanne lupinene ekstra så de blir store og sterke|Plukke frøene og så dem på flere fine steder|Fjerne de andre blomstene så lupinene får lys # Lupin er en fremmed art som sprer seg fort. Uten frø blir det færre neste år.
2 # Pinnsvinet finner ikke noe sted å sove om vinteren. # La en haug med løv og kvister ligge i hagen # Rydde bort alt løvet før det blir skikkelig kaldt|Gi det en skål med melk hver kveld~Pinnsvin tåler ikke melk godt. Vann er best.|Ta det med inn på rommet og bygge et rede der # Pinnsvinet går i dvale i løvhauger. Der er det tørt og lunt.
2 # En dam ved skolen er i ferd med å bli fylt igjen, og der lever salamandere. # Ta vare på dammen og fortelle kommunen om dyrene # Flytte alle salamanderne til et akvarium for godt|Slippe gullfisk ut i dammen så de får selskap~Gullfisk spiser egg og unger av salamander.|Helle klor i vannet så det blir rent og klart # Salamanderen trenger dammen for å få unger. Gullfisk er en fremmed art som gjør skade.
3 # Mange insekter mangler bosted fordi alle døde trær blir ryddet bort. # La noen døde stammer ligge # Brenne alle stubber og kvister|Plante bare én slags tre|Sprøyte skogen med insektmiddel # Tusenvis av arter lever i eller på dødt tre.
3 # Froskene må krysse en vei for å komme til dammen, og mange blir påkjørt. # Bygge en tunnel for frosk under veien # Sette opp skilt som forteller froskene om bilene|Fylle igjen dammen så de slipper å gå dit|Fange alle froskene og flytte dem for godt # Froskene vandrer til samme dam hver vår. En tunnel lar dem krysse trygt.
3 # Det blir mye alger i innsjøen, og fisken får for lite oksygen. # Slippe ut mindre kloakk og gjødsel # Helle mer gjødsel i vannet|Fiske opp all fisken|Male bunnen hvit # For mye næring gir mange alger. Når algene råtner, brukes oksygenet opp.
4 # En myr skal graves ut, men der lever sjeldne fugler. # Undersøke artene først, og se om det finnes et annet sted å bygge # Grave så fort at fuglene ikke rekker å merke det|Flytte alle fuglene og hele myra til et annet land|Så plengress oppå myra så den ser penere ut for folk # I Norge skal man undersøke naturen før man bygger. Så må politikerne veie ulike hensyn mot hverandre.
4 # En eier av et akvarium vil bli kvitt fisken. # Gi den til noen som kan ta vare på den # Slippe den ut i nærmeste vann|Tømme akvariet i bekken|Sette den ut i sjøen # Fisk og planter fra akvarier kan bli til fremmede arter eller spre sykdom.
5 # Skogen er delt i små biter av veier og hyttefelt. # Bevare grønne belter som binder områdene sammen # Dele bitene i enda mindre deler så alle får én hver|Fjerne de siste trærne så det blir likt overalt|La hver bit av skogen få sin egen art å passe på # Dyr må kunne flytte seg for å finne mat og make. Ellers blir hver flokk liten og sårbar.
5 # En sjelden orkidé finnes bare på én eng som er i ferd med å gro igjen. # Slå enga sent på sommeren og fjerne gresset # Plukke orkideene og ta vare på dem i en vase inne|Plante gran på enga så orkideene får skygge|Gjødsle enga kraftig hver eneste vår og sommer # Mange engblomster trenger slått. Slår vi sent, rekker de å spre frø først.`).map(([n, p, s, f, h]) => { const hvis = {}; return { n: +n, p, s, f: D(f).map(x => { const [a, b] = x.split("~"); if (b) hvis[a] = b; return a; }), hvis, h }; });
const tiltakQ = (r, n) => { const x = r.av(TILTAK.filter(y => y.n <= n && y.n >= n - 1)); return { type: "valg", sp: `*${x.p}*\n\nHva hjelper **best**?`, svar: x.s, feil: x.f, ...(Object.keys(x.hvis).length ? { hvis: x.hvis } : {}), losning: `${x.s}. ${x.h}`, hint: "Hva trenger arten: mat, bosted, fred eller en trygg vei?" }; };
/* Hva skjer i næringsnettet? */
const NETT = [["gress", "hare", "gaupe"], ["blabaer", "mus", "rev"], ["bjork", "elg", "ulv"], ["gress", "lemen", "fjellrev"], ["gress", "gresshoppe", "frosk", "hoggorm"], ["klover", "humle", "kjottmeis", "hubro"]];
const nettQ = (r, n) => {
  const k = r.av(NETT.filter(x => n > 3 || x.length === 3)), nv = x => (F.dyrinfo[x] ? F.dyrinfo[x].navn : F.plante.navn(x)).toLowerCase(), i = r.hel(1, k.length - 2), mye = r.sjanse(.4), opp = nv(k[i + 1]), ned = nv(k[i - 1]), mid = nv(k[i]);
  return { type: "valg", sp: `Se på næringskjeden. Det blir plutselig **${mye ? "mange flere" : "svært få"}** av arten ${mid}. Hva skjer trolig **først**?`, fig: F.naeringskjede(k), svar: `${stor1(opp)} får ${mye ? "mer" : "mindre"} mat`, feil: [`${stor1(opp)} får ${mye ? "mindre" : "mer"} mat`, `${stor1(ned)} får ${mye ? "mer" : "mindre"} plass og vokser ${mye ? "bedre" : "dårligere"}`, "Ingenting, for artene påvirker ikke hverandre"], losning: `${stor1(opp)} spiser ${mid}. Blir det ${mye ? "flere" : "færre"} av dem, får ${opp} ${mye ? "mer" : "mindre"} mat. Samtidig blir ${ned} spist ${mye ? "mer" : "mindre"}. Når én art endrer seg, merker de andre det.`, hint: `Hvem spiser ${mid}?` };
};
Object.assign(FIG, {
  engbilde: () => F.bilde("eng", {}),
  roddeling: () => F.bilde("rodliste", { navn: ["for", "etter"] }),
  toenger: () => rad([[F.plante("blaklokke", { b: 90, alt: "" }) + F.plante("prestekrage", { b: 90, alt: "" }) + F.plante("klover", { b: 90, alt: "" }), "eng A"], [F.plante("gress", { b: 90, alt: "" }) + F.plante("gress", { b: 90, alt: "" }) + F.plante("gress", { b: 90, alt: "" }), "eng B"]], 110),
  truet: () => F.soyler([["kjente arter", 46891], ["truet", 2752]], { over: true })
});
lag({
  id: "nf6-mangfold", kap: "Alt som lever", navn: "Biologisk mangfold", ikon: "🦋", om: "Hvorfor trenger vi så mange arter, og hva kan du gjøre?",
  forklar: () => [
    { t: "Tenk deg et fotballag der alle er keepere. Det går fint, helt til noen må score. Naturen er også et lag. Humla pollinerer, soppen rydder, og myra holder på vannet. Når mange ulike arter er med, klarer laget seg bedre." },
    { t: "**Biologisk mangfold** er all variasjonen i det levende: mange **arter**, forskjeller **innen** hver art og mange slags **naturtyper**, som skog, myr, eng og hav. Trykk på enga og se hvor mange som bor der!", f: F.bilde("eng", { utforsk: true }) },
    { t: "Hvorfor er mangfoldet viktig for oss? Naturen gir oss **mat**, **rent vann**, **frisk luft**, **materialer** og **medisiner**. Insektene hjelper blomstene med å lage frukt og bær. Uten dem hadde det vært langt mellom eplene og jordbærene.", f: F.bilde("pollinering", { navn: ["bie", "pollen", "arr"] }) },
    { t: "Mangfold gir også **trygghet**. Se på to enger. Kommer det en sykdom som tar gress, mister eng B nesten alt. I eng A er det fortsatt mange andre som lever.", f: FIG.toenger() },
    { t: "I Norge kjenner vi til nesten **47 000 arter** (2020). Over 2700 av dem er **truet**, altså i fare for å forsvinne herfra. De står på **Rødlista** (2021). Den viktigste grunnen er at vi bruker plassen deres til veier, hus, åkre og hogst.", f: FIG.roddeling() },
    { t: "En annen trussel er **fremmede arter**. Det er planter og dyr som mennesker har flyttet til steder der de ikke hørte hjemme. Noen har få fiender her og sprer seg voldsomt. Trykk og bli kjent med noen av dem.", f: F.bilde("fremmedarter", { utforsk: true }) },
    { t: "Du kan gjøre en forskjell **der du bor**: Så ville blomster. La en løvhaug ligge til pinnsvinet. Sett opp en fuglekasse. Rydd plast. Slipp aldri ut kjæledyr eller akvariefisk. Finner du sjeldne arter, kan du melde fra på nettsiden Artsobservasjoner sammen med en voksen.", f: emo("🐝", "🦔", "🐦") },
    { t: "Hvor mye natur skal vi spare, og hva trenger vi plassen til? Det er folk uenige om, og det bestemmes av politikerne etter diskusjon. Da er det viktig at de **vet** hva som lever der.\n\n**Husk:** mange arter gjør naturen sterk, plassen deres er det viktigste, og små tiltak nær deg teller." }
  ],
  I: [{ b: "fremmedarter", sp: "Hva heter den fremmede arten med spørsmålstegnet?", d: `1 # lupin # hagelupin # er en blå hageplante som sprer seg langs veier og gjødsler jorda
1 # snegl # brunskogsnegl # kom på 1980-tallet og spiser opp planter i hager og åkre
1 # krabbe # kongekrabbe # er et stort krepsdyr som spiser det meste på havbunnen i nord
2 # rynkerose # rynkerose # lager tette kratt på sandstrender
3 # springfro # kjempespringfrø # slynger frøene flere meter bort
3 # oesters # stillehavsøsters # har skarpe skjell som dekker strender og tar plassen fra blåskjell` }, { b: "eng", n: [1, 3], sp: "Hva heter arten med spørsmålstegnet?", d: `1 # humle # humla # er lodden, og den frakter pollen mellom blomstene selv når det er kjølig
1 # sommerfugl # sommerfuglen # suger nektar med en lang snabel
1 # edderkopp # edderkoppen # har åtte bein og fanger insekter i et nett
1 # prestekrage # prestekragen # er hvit i kanten og gul i midten
2 # blaklokke # blåklokka # henger ned, så pollenet holder seg tørt i regnet
2 # klover # rødkløveren # har bakterier i røttene som gir jorda nitrogen
2 # marihone # marihøna # er en bille som spiser bladlus` }, { b: "naturvern", n: [2, 5], sp: "Hvilket tiltak viser spørsmålstegnet?", d: `2 # park # nasjonalparken # er et stort område uten nye veier og hytter
2 # sti # stien # gjør at naturen slites mindre, fordi vi går på samme sted
2 # frem # fjerningen av lupiner # hjelper ville blomster å få plassen sin tilbake
3 # myr # den vernede myra # er blitt våt igjen og kan lagre karbon
3 # sopp # søpla i sekken # blir tatt med hjem, så ingen dyr får den i seg
4 # insekt # enga og det gamle treet # gir hjem til tusenvis av insekter og sopp` }],
  Q: `1 # Hva er **biologisk mangfold**? # All variasjonen i det som lever # At det finnes mange av én art~Da er det mange, men ikke mangfold.|At dyr er store og sterke|At alt i naturen er grønt # Mangfold handler om mange **ulike** arter, om forskjeller innen arten og om ulike naturtyper. # «Mangfold» betyr mange slag.
1 # Hvilken eng har størst mangfold? # eng A # eng B~Der er det bare én slags plante.|de er like # Eng A har tre arter, eng B har bare gress. # Tell de ulike slagene. # toenger
1 # Hva gir humla blomsten? # Den tar med pollen fra andre blomster # Den vanner blomsten når det er tørt|Den gir blomsten farge på kronbladene|Den spiser opp de gamle røttene # Når pollenet lander på arret til en blomst av samme art, kan det bli frø og frukt. # Hva henger igjen i pelsen til humla?
1 # Hva er **Rødlista**? # En liste over arter som kan forsvinne fra landet # En liste over røde dyr og planter|En liste over dyr det er lov å jakte på|En liste over giftige planter # Forskere i Norge har undersøkt mer enn 23 000 arter for å lage den (2021). # Rødt betyr ofte fare.
1 # Hva kan du **trygt** gjøre for insektene hjemme? # la noen ville blomster vokse|la litt løv ligge # sprøyte alle insekter|klippe hele plenen hver dag # Blomster gir mat, og løv gir skjul om vinteren. # Hva trenger et insekt?
1 # Hvorfor skal du aldri slippe ut akvariefisk i et tjern? # De kan spre seg og skade dem som lever der # De blir så glade at de svømmer altfor fort|Vannet i tjernet kan bli blått av fargene|De kan vokse seg like store som haier # En art som ikke hører hjemme her, kan ta maten fra de andre eller spre sykdom. # Hvem bor i tjernet fra før?
2 # Hva kaller vi en art som mennesker har flyttet til et nytt sted? # fremmed art # rødlistet art|utdødd art|vanlig art # Hagelupin og brunskogsnegl er fremmede arter i Norge. # Den hører egentlig hjemme et annet sted.
2 # Hvilken grunn er den **viktigste** til at arter er truet i Norge? # Vi bygger og bruker plassen deres # Rovdyr spiser dem opp|De er for gamle|Det er for kaldt om vinteren # Endret bruk av arealer påvirker omtrent 9 av 10 truede arter (Artsdatabanken, 2021). # Hva trenger alle arter for å leve?
2 # Hva kan skje når en gammel skog blir delt i små biter? # Dyrene får vansker med å finne mat og make # Dyrene får mange nye og bedre steder å bo|Trærne vokser fortere og blir mye høyere|Det blir flere arter i hver eneste bit # Små, atskilte områder gir små bestander som lett dør ut. # Se på de små øyene med skog. # roddeling
2 # Hvilke tjenester får vi av naturen? # rent vann|mat|medisiner # strøm fra stikkontakten uten kraftverk|plast # Skog og myr renser vann, planter og dyr gir mat, og mange medisiner er først funnet i planter og sopp. # Hva hadde vært borte uten planter og dyr?
2 # Hvorfor er en grønn plen med bare gress et dårlig sted for insekter? # Det er nesten ingen blomster med nektar # Gresset er for mykt til at de kan lande på det|Det er for lett å bli sett av fuglene der|Insekter er redde for store, grønne flater # Gress blir pollinert av vinden og trenger ikke lokke insekter med nektar. # Hva spiser bier og humler?
2 # Hva bør du gjøre når du finner en unge av et vilt dyr alene i skogen? # La den være og gå stille bort # Ta den med hjem|Løfte den opp og klappe den|Rope på hjelp så høyt du kan # Mora er som regel i nærheten og kommer tilbake når du er gått. # Hvor er mora?
3 # I Norge kjenner vi nesten 47 000 arter, og 2752 er truet. Omtrent hvor mange av hundre arter er truet? # omtrent 6 # omtrent 27|omtrent 47|omtrent 60 # 2752 av 46 891 er knapt 6 av 100. Bare omtrent halvparten av artene er vurdert, så det virkelige tallet kan være høyere. # Er det over eller under en tidel?
3 # Hvorfor er **variasjon innen** en art viktig? # Noen tåler sykdom eller varme bedre enn andre # Da ser alle like ut og kjenner hverandre igjen|Da blir arten mye større enn alle andre arter|Da trenger de verken mat eller et sted å bo # Hvis alle er helt like, kan én sykdom ta alle sammen. # Tenk på en flokk der alle er like sårbare.
3 # Forskerne vil vite om en eng får flere arter når den blir slått sent på sommeren. Hva bør de sammenligne med? # En lignende eng som ikke blir slått # En skog|En eng i et annet land|Den samme enga på et bilde # Når engene ellers er like, ser de hva slåtten gjør. # Hva må være likt?
3 # Hva er en **naturtype**? # Et område med egne forhold og arter, som myr eller tareskog # Et menneske som er glad i å være ute i all slags vær|Et latinsk navn på en sjelden plante eller et sjeldent dyr|En type vær som det er mye av på ett sted om vinteren # Myr, eng, gammelskog og korallrev er naturtyper. Hver av dem har egne arter. # Hva har alle myrer felles?
3 # Brunskogsnegl har få fiender i Norge. Hva fører det til? # Den blir det veldig mange av # Den dør ut fort|Den blir større enn en katt|Den blir vennlig mot plantene # Når få spiser den, overlever mange unger. Den kan legge flere hundre egg. # Hva holder vanligvis antallet nede?
3 # Hvorfor er **myr** viktig både for klimaet og for mangfoldet? # Den lagrer karbon og er hjem for mange arter # Den er flat, så det er lett å bygge hus på den|Den varmer opp lufta så det blir mildere vær|Den gjør vannet i elvene passe salt for fisken # Torva i myra har samlet karbon i tusenvis av år. Når myra graves opp, slippes mye av det ut. # Hva er torv laget av?
4 # Kommunen vil bygge skole på ei blomstereng. Hvilket argument handler om **mangfold**? # Enga er hjem for sjeldne sommerfugler # Skolen blir nærmere for mange av barna|Det er billig å bygge på flat mark|Elevene trenger større og lysere klasserom # Alle argumentene kan være gode, men bare ett handler om artene. Politikerne må veie dem mot hverandre. # Hvilket av dem nevner noe levende?
4 # Hva er mest **rettferdig** å si om en sak der folk er uenige om naturvern? # Begge sider kan ha gode grunner, og fakta må være riktige # Den som roper høyest og lengst, har som regel rett|Naturen er alltid viktigst, uansett hva saken gjelder|Mennesker er alltid viktigst, uansett hva saken gjelder # Fakta kan undersøkes. Hva vi synes er viktigst, må vi diskutere og bestemme sammen. # Hva er fakta, og hva er meninger?
4 # Det finnes 70 eldgamle eiker i en park. Hvorfor er de ekstra verdifulle? # Mange sjeldne insekter og sopp lever bare i gamle, hule eiker # Gamle trær vokser mye fortere enn unge trær gjør|De gir skygge til dem som sitter på benkene i parken|De har flest greiner, og derfor er de best å klatre i # Hulrom med råtten ved tar hundrevis av år å bli til. Vi kan ikke plante en gammel eik. # Hvem bor inni et hult tre?
4 # Elevene fant 12 arter i en rute ved elva og 4 på fotballbanen. Hva kan de slutte? # Det var flest arter i den ruta de undersøkte ved elva # Det er alltid flest arter ved elver, i hele landet|Fotballbaner har aldri noen insekter eller blomster|Det bor åtte arter mer i vannet enn på land i kommunen # Én rute på hvert sted er lite. De må undersøke flere ruter for å kunne si mer. # Hva vet de sikkert?
4 # Hvorfor er det en fare når bønder i hele verden dyrker **én** sort hvete? # En ny sykdom kan ødelegge alt på en gang # Hveten blir for søt til å bake brød av|Åkrene blir for små til at traktoren får plass|Bakerne blir uenige om hvem som skal få den # Derfor tar vi vare på gamle sorter. På Svalbard ligger et frøhvelv med over en million frøprøver fra hele verden. # Tenk på eng B der alt var likt.
4 # Hva er **sant** om de fleste fremmede artene som kommer til Norge? # Noen sprer seg og gjør skade, men ikke alle # Alle ødelegger naturen der de kommer|Ingen av dem gjør noen skade i Norge|Alle fryser i hjel den første vinteren # Fremmedartslista vurderer hvor stor risikoen er for hver art. # Poteten kom også fra et annet sted.
5 # Oteren forsvinner fra en kyst. Kråkebollene blir mange, og tareskogen blir borte. Hvorfor? # Oteren spiste kråkeboller som spiser tare # Oteren plantet ny tare hver vår|Kråkebollene lager gift som dreper tare|Taren trengte skygge fra oteren for å vokse # Dette har skjedd langs vestkysten av Nord-Amerika, der sjøoteren ble jaktet nesten bort. En art som betyr ekstra mye for andre, kalles en **nøkkelart**. # Hvem spiser hvem i denne kjeden?
5 # Hvorfor kan det ta lang tid før vi merker at en art er i ferd med å forsvinne? # Dyr og trær kan leve lenge selv om de ikke får unger # Arter forsvinner alltid på én bestemt dag i året|Det er ingen i verden som teller dyr og planter|Forskere holder det hemmelig for alle andre # Gamle trær kan stå i hundre år etter at de siste ungtrærne ble spist. Derfor må vi følge med over tid. # Hva med en skog der bare gamle trær er igjen?
5 # En by vil ha flere humler. Hvilket tiltak er det **sterkest bevis** for? # Det tiltaket der tellinger før og etter viste flere humler # Det tiltaket som ser aller finest ut på bilder fra byen|Det tiltaket som koster minst og er fortest ferdig|Det tiltaket som nabobyen har snakket mest om i avisen # Vi må måle både før og etter, og helst sammenligne med et sted uten tiltak. # Hva har du lært om rettferdige forsøk?
5 # I 2021 fikk fjellreven det litt bedre på Rødlista. Hva var hovedgrunnen? # Mennesker satte ut valper, la ut mat og beskyttet arten # Fjellreven lærte å leve på stranda av krabber og fisk|Det ble mye varmere i fjellet, og det liker fjellreven|Rødreven begynte å dele maten sin med fjellreven # Siden 2006 er flere hundre fjellrever fra avlsstasjonen i Oppdal satt ut i fjellet. Arten er fortsatt sterkt truet. # Hva kan mennesker gjøre for en truet art?
5 # Hvilken løsning tar hensyn til **både** mennesker og mangfold? # Bygge nye hus der det var parkeringsplass fra før # Aldri bygge noe mer noe sted i hele landet|Bygge på den siste gamle skogen i kommunen|Flytte alle dyrene i området til dyrehager # Når vi bruker areal om igjen, trenger vi ikke ta ny natur. Folk får likevel et sted å bo. # Hvilken plass er allerede brukt?
5 # Hvorfor er det **ikke** nok å redde bare de søteste dyrene? # De er avhengige av planter, insekter og sopp # De er altfor dyre å redde for et lite land|De trenger ikke hjelp, for alle liker dem|De søteste dyrene spiser nesten ingenting # Uten smådyr og planter blir det ingen mat til pandaer og reveunger heller. # Hva spiser de søte dyrene?`,
  P: `1 # Mangfold betyr mange ulike arter # Mangfold betyr mange av samme art
1 # Humler er viktige for bær og frukt # Humler er bare til bry
2 # Fremmede arter er flyttet av mennesker # Fremmede arter er arter vi ikke har gitt navn
2 # Et dødt tre er fullt av liv # Et dødt tre er til ingen nytte
3 # Truede arter kan være små og lite kjente # Bare store dyr kan være truet
3 # Myra lagrer karbon # Myr er land som ikke er til nytte
4 # Tap av leveområder er den viktigste trusselen i Norge # Jakt er den viktigste trusselen mot de fleste artene i Norge
4 # En art kan bety mye for mange andre arter # Hver art lever helt uten å påvirke andre
5 # Fakta hjelper oss å ta gode valg, men vi må også diskutere hva som er viktigst # Når vi har fakta, er alle alltid enige om hva vi bør gjøre
5 # En utdødd art kommer ikke tilbake av seg selv # En utdødd art kommer tilbake når det blir plass`,
  B: `1 # pollinering # at pollen blir flyttet fra en blomst til en annen
1 # truet art # art som er i fare for å forsvinne
2 # fremmed art # art som mennesker har flyttet til et nytt sted
2 # leveområde # stedet der en art finner mat, skjul og make
2 # Rødlista # oversikt over arter som er i fare for å forsvinne
3 # naturtype # område med egne forhold, som myr, eng eller tareskog
3 # bestand # alle av samme art som lever i et område
4 # nøkkelart # art som svært mange andre arter er avhengige av
4 # nasjonalpark # stort område der naturen er vernet
5 # bærekraftig # å bruke naturen slik at det blir nok også til dem som kommer etter oss`,
  K: `1 # Så en liten blomstereng. # Finn en solrik flekk|Fjern gresset og løsne jorda|Så frø fra ville, norske blomster|Vann når det er tørt|Slå enga sent på sommeren
2 # Slik undersøker du mangfoldet på skolegården. # Legg en ramme på bakken|Finn ut hvilke arter som er inni ramma|Tell hvor mange det er av hver|Skriv tallene i en tabell|Gjør det samme på et annet sted og sammenlign
3 # Hvordan kan en fremmed hageplante spre seg? # Noen planter den i en hage|Planten lager tusenvis av frø|Frøene følger bekken ut av hagen|Nye planter vokser langs elva|De ville blomstene får mindre plass
4 # Slik kan en sak om natur gå i en kommune. # Noen vil bygge på et område|Fagfolk undersøker hvilke arter som lever der|Folk får si meningen sin|Politikerne veier argumentene mot hverandre|Kommunestyret stemmer
5 # Hva skjer når humlene i en dal blir borte? # Færre blomster blir pollinert|Plantene får færre bær og frø|Fugler og mus finner mindre mat|Rovdyr som lever av fugler og mus, får det vanskelig`,
  Y: `1 # Mange ulike arter kalles biologisk [mangfold|reaksjon|energi].
2 # En art som mennesker har flyttet hit, er en [fremmed|truet|utdødd] art.
3 # Den største trusselen mot arter i Norge er at vi bruker [plassen|navnene|lydene] deres.
4 # Myr lagrer [karbon|salt|plast], og derfor er det bra for [klimaet|trafikken|havet] at den får være i fred.
5 # Fakta kan [undersøkes|velges fritt|glemmes], mens verdier må [diskuteres|måles|veies på vekt].`,
  S: [{ n: [1, 5], sp: "Hjelper det eller skader det mangfoldet?", k: ["Hjelper", "Skader"], t: `0 # la dødt tre ligge i skogen
0 # så ville blomster
0 # henge opp fuglekasse
0 # rydde plast på stranda
0 # grave opp lupiner før de får frø
0 # gjenåpne en bekk som lå i rør
1 # slippe ut akvariefisk
1 # fylle igjen en dam
1 # kaste hageavfall i skogen # Hageplanter i avfallet kan slå rot og spre seg.
1 # grøfte ei myr
1 # sprøyte mot alle insekter
1 # kjøre motorsykkel over ei myr` }],
  X: [[2.5, 1, 5, tiltakQ], [2, 1, 5, ruteQ], [1.8, 2, 5, nettQ]],
  rask: `Frakter pollen # humle # rev|snegl|mus
Fremmed plante # lupin # blåklokke|bjørk|gran
Liste over truede arter # Rødlista # telefonlista|Gulboka|handlelista
Lagrer mye karbon # myr # parkering|plen|grus
Mange ulike arter # mangfold # flokk|hage|stamme
Pinnsvin sover i # løvhaug # reir i tre|elva|snøen
Truede arter mangler # plass # navn|farge|lyd
Fugler hekker i # fuglekasse # postkasse|bikube|akvarium
Stor, vernet natur # nasjonalpark # lekeplass|hyttefelt|hage
Verst for frosk # tørr dam # regn|høyt gress|mygg`
});

/* ============================== NORDOMRÅDENE ============================== */
const NORDDYR = [["isbjorn", "jakter på sel fra havisen", "Havisen blir mindre, og da blir det vanskeligere å fange sel."], ["hvalross", "leter etter skjell på havbunnen med værhårene", "Den ble nesten utryddet av jakt, men ble fredet på Svalbard i 1952 og er blitt flere."], ["fjellrev", "lever mest av lemen på fastlandet, og av rester etter isbjørnen på Svalbard", "Den tykke pelsen gjør at den tåler svært sterk kulde."], ["rein", "graver fram lav og gress under snøen", "Is på bakken stenger for maten."], ["sel", "puster gjennom hull i isen og er den viktigste maten for isbjørnen", "Et tykt spekklag holder på varmen i det iskalde vannet."], ["lunde", "hekker i kolonier og dykker etter småfisk", "Den er avhengig av at det finnes nok liten fisk nær kolonien."], ["rypevinter", "er en fugl som skifter fra brune til hvite fjær om vinteren", "I snøen er den nesten usynlig for rovdyr."], ["spekkhogger", "jakter på sild i flokk", "Flokken samarbeider og snakker sammen med lyder."]];
const norddyrQ = (r, n) => {
  const [k, t, h] = r.av(NORDDYR), nv = F.dyrinfo[k].navn.replace(" i vinterdrakt", ""), andre = r.trekk(NORDDYR.filter(x => x[0] !== k), 3);
  return r.sjanse(.5) ? { type: "valg", sp: `Hva passer til dette dyret?`, fig: F.dyr(k, { b: 190 }) + `<p>${nv}</p>`, svar: stor1(t), feil: andre.map(x => stor1(x[1])), losning: `${stor1(nv)} ${t}. ${h}`, hint: "Tenk på hvor dyret lever, og hva det spiser." } : { type: "valg", sp: `Hvilket dyr er det?\n\n{lilla:«Det ${t}.»}`, svar: nv, feil: andre.map(x => F.dyrinfo[x[0]].navn.replace(" i vinterdrakt", "")), losning: `${stor1(nv)} ${t}. ${h}`, hint: "Hva slags mat er det snakk om?" };
};
/* Tabell med havis: tenkte tall */
const isQ = (r, n) => {
  const st = r.hel(16, 24) * 10, ned = r.av([15, 20, 25, 30]), aar = [1980, 1990, 2000, 2010, 2020], v = aar.map((_, i) => st - ned * i + r.hel(-4, 4)), k = r.hel(1, 3), fig = F.soyler(aar.map((a, i) => [String(a), v[i]]), { over: true });
  if (k < 3) { const d = v[0] - v[4]; return { type: "tall", sp: "Diagrammet viser antall dager med havis i en **tenkt** fjord. Hvor mange **færre** dager med is var det i 2020 enn i 1980?", fig, svar: d, enhet: "dager", losning: `I 1980 var det ${v[0]} dager, og i 2020 var det ${v[4]}. $${v[0]}-${v[4]}=${d}$ dager færre.`, hint: "Finn søylen for 1980 og søylen for 2020." }; }
  return { type: "valg", sp: "Diagrammet viser antall dager med havis i en **tenkt** fjord. Hva betyr utviklingen for dyr som jakter fra isen?", fig, svar: "De får kortere tid til å jakte hvert år", feil: ["De får lengre tid til å jakte hvert år", "Jakten blir like lang som før", "De får jakte hele året på isen"], losning: `Isen lå i ${v[0]} dager i 1980 og ${v[4]} dager i 2020. Færre dager med is gir kortere jakttid, for eksempel for isbjørn.`, hint: "Blir søylene høyere eller lavere?" };
};
/* Samiske årstider */
const AARSTID = [["giđđa", "vår", "kalvene blir født, og flokken må ha helt ro"], ["giđđageassi", "vårsommer", "reinen spiser det første grønne etter vinteren"], ["geassi", "sommer", "kalvene får merke i øret"], ["čakčageassi", "høstsommer", "reinen spiser seg feit på urter, løv og sopp"], ["čakča", "høst", "reinen parer seg, og flokkene blir samlet"], ["čakčadálvi", "høstvinter", "den første snøen kommer, og flokken flytter mot vinterbeitet"], ["dálvi", "vinter", "reinen graver fram lav under snøen"], ["giđđadálvi", "vårvinter", "dagene blir lyse, og flokken flytter mot kalvingslandet"]];
const aarstidQ = (r, n) => {
  const i = r.hel(0, 7), [s, no, t] = AARSTID[i], andre = r.trekk(AARSTID.filter((_, j) => j !== i), 3), v = r.hel(1, n < 3 ? 2 : 3), los = { t: `**${stor1(s)}** er ${no}: ${t}. Reindriften følger reinen gjennom åtte årstider.`, f: F.bilde("reindrift", { navn: [["var", "varsommer", "sommer", "hostsommer", "host", "hostvinter", "vinter", "varvinter"][i]] }) };
  if (v === 1) return { type: "valg", sp: `I samisk reindrift er året delt i åtte årstider. Hvilken passer til dette?\n\n{lilla:«${stor1(t)}.»}`, svar: no, feil: andre.map(x => x[1]), losning: [los], hint: "Hva vet du om snø, kalver og mat på de ulike tidene av året?" };
  if (v === 2) { const st = r.hel(0, 7), l = [0, 2, 4, 6].map(d => AARSTID[(st - st % 2 + d) % 8]), rr = [0, 2, 4, 6].map(d => AARSTID[d]); return { type: "rekke", sp: "Legg de samiske årstidene i rekkefølge. Start med **giđđa**, våren.", svar: rr.map(x => `${x[0]} (${x[2].split(",")[0]})`), losning: "Vår, sommer, høst og vinter heter giđđa, geassi, čakča og dálvi på nordsamisk. Mellom dem ligger fire årstider til.", hint: "Tenk på hva som skjer med reinen: først kalver, sist lav under snøen." }; }
  return { type: "valg", sp: `På nordsamisk heter våren **giđđa**, sommeren **geassi**, høsten **čakča** og vinteren **dálvi**. Hva heter da **${no}**?`, svar: s, feil: r.trekk(AARSTID.filter(x => x[0] !== s), 3).map(x => x[0]), losning: [los], hint: "Se om ordet er satt sammen av to av ordene." };
};
Object.assign(FIG, {
  snoord: () => F.tabell([["Nordsamisk", "Betydning"], ["muohta", "snø"], ["vahca", "nysnø"], ["čearga", "hard snø, pakket av vinden"], ["cuoŋu", "skare som bærer"], ["seaŋáš", "løs, kornete snø nederst"]]),
  iskjede: () => F.flyt(["alger under isen", "små krepsdyr", "polartorsk", "sel", "isbjørn"], { farger: ["gronn", "oransje", "bla", "graa", "lilla"] }),
  hvaltall: () => F.tabell([["Hvem", "Hva de mente i 1977"], ["forskere som telte fra isen", "under 2000 hvaler"], ["hvalfangerne", "mange flere, for de svømmer også under isen"]]),
  avstand: () => F.tabell([["Tid på året", "Minste avstand"], ["1. mars til 30. juni", "500 meter"], ["resten av året", "300 meter"]])
});
lag({
  id: "nf6-nordomraadene", kap: "Alt som lever", navn: "Livet i nord", ikon: "❄️", om: "Isbjørn, rein, snø og kunnskap fra folkene som bor der.",
  forklar: () => [
    { t: "Se for deg et sted der sola ikke går ned på flere uker om sommeren, og ikke kommer opp på flere uker om vinteren. Slik er det langt nord. **Arktis** er området rundt Nordpolen. Der er det mest **hav**, og mye av det er dekket av is. Her finnes isbjørn og hvalross, men ingen pingviner. De bor i sør.", f: rad([[F.dyr("isbjorn", { b: 150 }), "isbjørn"], [F.dyr("hvalross", { b: 150 }), "hvalross"]], 150) },
    { t: "Livet i nord henger sammen med isen. Under isen vokser det alger, og de er mat for små krepsdyr. De blir spist av polartorsk, som blir spist av sel, som blir spist av isbjørn. Uten is blir hele kjeden forandret.", f: FIG.iskjede() },
    { t: "Dyra er bygd for kulde: tykk pels, spekk, små ører og hvit farge i snøen. På fjellet og tundraen er sommeren kort. Trykk og se hvem som klarer seg der.", f: F.bilde("fjell", { utforsk: true }) },
    { t: "Arktis blir varmere **flere ganger så fort** som resten av jorda. En grunn er at hvit is sender sollyset tilbake, mens mørkt hav tar det opp. Når isen smelter, blir det varmere, og da smelter enda mer." },
    { t: "Hvem kjenner snøen best? Den som har levd med den i mange generasjoner. **Samene** har drevet med rein, fiske og jakt i nord i svært lang tid. Reindriften deler året i **åtte** årstider. Trykk på bildene og bli kjent med dem.", f: F.bilde("reindrift", { utforsk: true }) },
    { t: "På nordsamisk finnes det mange ord for snø. De sier om snøen bærer, og om reinen kan grave fram maten. Slik kunnskap kalles **tradisjonell kunnskap**. Inger Marie Gaup Eira fra Kautokeino tok doktorgrad på samisk kunnskap om snø i 2012. I dag samarbeider reindriftsutøvere og forskere.", f: FIG.snoord() },
    { t: "Langs kysten på Vega har folk i flere hundre år bygd små hus til **ærfuglen**. De passer på den mens den ruger, og får sanke dun etterpå. Fuglene får vern, og folk får varme dyner. Det er på UNESCOs verdensarvliste." },
    { t: "Hva kan vi gjøre? Verne områder, sette grenser for fiske og jakt, holde avstand til dyra, unngå utslipp og lytte til dem som bor der. På Svalbard er det forbudt å gå nærmere isbjørn enn 300 meter, og 500 meter om våren (2025).\n\n**Husk:** isen betyr mye, endringene går fort, og forskning og tradisjonell kunnskap er sterkest **sammen**.", f: FIG.avstand() }
  ],
  I: [{ b: "fjell", d: `1 # rein # villreinen # er et hjortedyr som graver fram lav under snøen
1 # orn # kongeørna # er en stor rovfugl som tar hare og rype
1 # lemen # lemenet # er en smågnager som det er svært mange av i enkelte år
2 # fjellrev # fjellreven # er et truet rovdyr som får mange unger når det er mye smågnagere
2 # rype # rypa # er en fugl som skifter til hvit drakt om vinteren
2 # reinlav # reinlaven # vokser bare noen få millimeter i året
3 # dvergbjork # dvergbjørka # er en lav busk som holder seg nær bakken
3 # reinrose # reinrosa # er en liten fjellplante med eviggrønne blad
4 # tregrense # tregrensa # er høyden der det blir for kaldt for trær` }, { b: "klimaendring", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # makrell # makrellen # er en fisk som nå finnes lenger nord enn før
2 # rype # fjellartene # får mindre plass når det blir varmere oppover fjellet
3 # ny # den nye tregrensa # ligger høyere oppe enn før
3 # gammel # den gamle tregrensa # viser hvor høyt bjørka vokste før
3 # flaatt # flåtten # sprer seg nordover fordi vintrene er mildere` }],
  Q: `1 # Hva er Arktis? # Området rundt Nordpolen # Området rundt Sørpolen~Det heter Antarktis.|Et fjell i Finnmark|En isbre på Vestlandet # Arktis er mest hav med is, omgitt av land. Svalbard og de nordligste delene av Norge hører til nordområdene. # Tenk på hvor isbjørnen bor.
1 # Hvor bor ville pingviner? # på den sørlige halvkule # i Arktis, sammen med isbjørn~Pingviner og isbjørner møtes aldri i naturen.|på Svalbard og Grønland|på kysten av Finnmark # De fleste lever rundt Antarktis og på kyster i sør. # Isbjørn i nord, og hvem i sør?
1 # Hvorfor trenger isbjørnen is på havet? # Den jakter på sel fra isen # Den spiser is for å slokke tørsten|Den kan ikke svømme~Isbjørnen er en god svømmer.|Den må sove på is hver natt # Selen kommer opp i pustehull i isen, og der venter isbjørnen. # Hva spiser isbjørnen?
1 # Hvor mange årstider regner man med i tradisjonell samisk reindrift? # åtte # fire|seks|tolv # Mellom de fire årstidene du kjenner, ligger det fire til, for eksempel vårvinter. # Det er dobbelt så mange som du er vant til.
1 # Hva hjelper dyrene i nord å holde varmen? # tykk pels|spekk # store, tynne ører|lyseblå farge # Pels og spekk holder på varmen. Store ører ville gitt fra seg mye varme. # Hva har du på deg når det er kaldt?
1 # Hva er **tradisjonell kunnskap**? # Kunnskap som er samlet og delt videre gjennom generasjoner # Kunnskap som bare finnes på internett og i nye bøker|Gamle eventyr som handler om dyr, men aldri stemmer|Alt som læreren sier i naturfagtimen på skolen # Den kommer fra lang erfaring med å leve av naturen, og den er levende i dag. # Hvem har lært deg å plukke bær eller fiske?
2 # Hva betyr det nordsamiske ordet **čearga**? # hard snø som vinden har pakket # nysnø som er lett og luftig~Det er vahca.|våt slaps på veien om våren|regn som fryser på trærne # Reinen har vansker med å grave gjennom den. Snø med ulike egenskaper har egne ord. # Se på tabellen. # snoord
2 # Hvorfor er det nyttig for reindriften med mange ord for snø? # Ordene sier om reinen kan finne mat, og om snøen bærer # Ordene gjør at det snør mer der reinen er om vinteren|Ordene er hemmelige, så ingen andre forstår hva de sier|Ordene er lette å rime på når de synger for reinen # Et presist ord gjør at alle vet hva slags føre det er, uten lange forklaringer. # Hva må en reindriftsutøver vite om snøen?
2 # Hva skjer når det regner på snøen om vinteren og så fryser på? # Reinen får ikke tak i laven under isen # Laven vokser raskere fordi den får vann|Snøen blir varm, og det liker reinen|Reinen får drikke og trenger ikke mat # Islaget låser beitet. Da må eieren ofte gi reinen fôr eller flytte flokken. # Hvordan finner reinen mat om vinteren?
2 # Hva spiser hvalrossen mest av? # skjell på havbunnen # seler på isen|pingviner i vannet|lav under snøen # Den kjenner etter skjell med værhårene og suger ut det som er inni. # Hva finnes på bunnen av havet?
2 # Hvor nær isbjørn er det lov å gå på Svalbard om våren? # aldri nærmere enn 500 meter # så nær man vil, hvis bjørnen sover|aldri nærmere enn 50 meter|så nær man vil med kamera # Fra 1. mars til 30. juni er grensa 500 meter. Resten av året er den 300 meter (2025). # Les av den øverste raden. # avstand
2 # Hvor i kjeden begynner maten i havet under isen? # hos algene # hos isbjørnen|hos selen|hos polartorsken # Algene lager næring med sollys som kommer gjennom isen. Alle de andre er avhengige av dem. # Hvem lager mat av lys? # iskjede
3 # Hvorfor blir det varmere fortere når havisen smelter? # Mørkt hav tar opp mer varme fra sola enn hvit is # Isen er mye varmere enn vannet under den|Dyrene varmer opp havet når de svømmer der|Isen lager sin egen varme når den er tykk # Hvit is sender det meste av lyset tilbake. Mørkt vann tar opp det meste. # Hvilken farge på genser blir varmest i sola?
3 # Hvorfor trives ærfuglen på Vega så nær folk? # Folk har bygd hus til den og passet på den mens den ruger # Folk har lenket den fast så den ikke kan fly sin vei|Den får bare være der én dag, og så blir den jaget bort|Folk har gjemt eggene så den må lete etter dem hele tiden # I gjengjeld sanker de dun fra reiret etter at fuglen er ferdig. Begge parter har nytte av det. # Hva får fuglen, og hva får menneskene?
3 # Hvilket tiltak hjelper **både** torsken i Barentshavet og fiskerne på lang sikt? # Grenser for hvor mye som kan fiskes hvert år # Å fiske så mye som mulig med en gang|Å slutte å telle fisken i havet for alltid|Å fiske bare de aller minste torskene # Norge og Russland blir enige om kvoter etter råd fra havforskere. Da blir det nok torsk til å få nye unger. # Hvordan blir det fisk igjen neste år?
3 # Makrellen er funnet lenger og lenger nord. Hva er en rimelig forklaring? # Havet er blitt varmere, så den kan leve lenger nord # Kysten har flyttet på seg, så avstandene er blitt kortere|Makrellen svømmer mot nord fordi kompasset i den er ødelagt|Isen trekker fisken til seg som en slags magnet # Mange arter flytter etter temperaturen de trives med. # Hva har endret seg i havet?
3 # Hva er en fordel når forskere og reindriftsutøvere samarbeider om å undersøke snø? # De har ulik kunnskap som utfyller hverandre # Da slipper forskerne å måle noe ute i kulda|Da blir alle alltid enige om hva de skal gjøre|Da trenger ingen av dem å være ute om vinteren # Målinger gir tall for hard og løs snø. Erfaring gir kunnskap om hva det betyr for dyrene over mange år. # Hva kan hver av dem som den andre ikke kan?
3 # Hvorfor er reinlav sårbar? # Den vokser bare noen få millimeter i året # Den tåler ikke at det kommer snø på den|Den blir spist av isbjørner om sommeren|Den må ha vann flere ganger hver dag # Blir den slitt ned av mange føtter eller dyr, tar det flere tiår før den er tilbake. Derfor må reinen flytte mellom beitene. # Hvor fort blir en lav stor?
4 # Hvorfor flytter reinflokken mellom ulike beiter gjennom året? # Så plantene på hvert sted får tid til å vokse igjen # Så reinen aldri får ligge stille og hvile lenge|Så ingen skal se spor etter dem i snøen|Fordi reinen glemmer hvor den bodde sist # Flokken følger maten, og beitet får hvile. Det er bærekraftig bruk som er lært gjennom mange generasjoner. # Hva skjer med en plen når noen går på den hele tiden?
4 # Hvalfangere i Alaska sa i 1977 at det var mange flere hvaler enn forskerne trodde. Hva viste senere målinger? # At hvalene svømte under isen, slik fangerne sa # At det var færre hvaler enn alle trodde|At fangerne hadde telt sel i stedet for hval|At det ikke fantes hval ved Alaska i det hele tatt # Forskerne satte mikrofoner i vannet og hørte hvaler de ikke kunne se. Kunnskapen til inupiatene gjorde tellingen riktigere. # Hva kunne de ikke se fra iskanten? # hvaltall
4 # Hvilken påstand om samisk kunnskap er riktigst? # Den er levende og blir brukt og utviklet i dag # Den sluttet å finnes for omtrent hundre år siden|Den er magi og eventyr, og ikke kunnskap|Den gjelder bare i Kautokeino og ingen andre steder # Samisk kunnskap handler om blant annet vær, snø, dyr, fiske og planter, og den endrer seg når naturen endrer seg. # Brukes den fortsatt?
4 # Det skal bygges vindkraft i et reinbeiteområde. Hvilket argument gjelder **reindriften**? # Reinen kan sky området og miste beite # Vindkraft gir fornybar strøm til mange hus|Vindmøller trenger mye vind for å virke|Strøm kan sendes langt i ledninger # Alle setningene kan være sanne, men bare én handler om reinen. Slike saker har viktige hensyn på flere sider. # Hvilket svar handler om dyra?
4 # Hvorfor finnes det **miljøgifter** i isbjørner, selv om det nesten ikke er fabrikker i Arktis? # Giften kommer med luft og havstrømmer og samles i næringskjeden # Isbjørnen lager giften selv når den er sint eller redd|Turister på Svalbard gir dem mat som det er gift i|Det er alltid gift i snø, også der det er helt rent # Hver sel har spist mange fisk, og hver isbjørn spiser mange sel. Da blir det mest gift øverst. # Hvordan kan noe reise langt uten vei?
4 # Hva er den beste grunnen til å **telle** isbjørner? # Da vet vi om det blir flere eller færre av dem # Da blir de vant til at det er folk i nærheten|Da vet isbjørnen hvor mange venner den har|Da kan alle bjørnene få sitt eget navn # Tellinger over mange år viser utviklingen, og da kan vi vurdere tiltakene. # Hva må du vite for å si om et tiltak virker?
5 # En forsker måler at snøen er 40 cm dyp. Hva kan en reindriftsutøver legge til som er viktig for reinen? # Hvordan lagene i snøen er, og om det er is ved bakken # Hvor mange millimeter 40 centimeter snø egentlig er|Hva snø heter på engelsk, tysk og fransk|At snøen er hvit og kald på det stedet # Dybden alene sier lite. Reinen kan grave gjennom mye løs snø, men ikke gjennom et tynt islag. # Hva stopper reinen fra å finne mat?
5 # Hvorfor er det vanskelig å si at **ett** tiltak kan redde isbjørnen? # Klimaendringer, gift og forstyrrelser påvirker den samtidig # Isbjørnen vil ikke bli reddet av mennesker|Det er ingen som vet hvor isbjørnen bor|Isbjørnen trenger egentlig bare mer mat # Vern på Svalbard hjelper mot jakt og forstyrrelser. Isen kan bare bevares hvis utslippene i hele verden går ned. # Hvor mange trusler er det?
5 # Hvilken hendelse viser at **vern** kan virke? # Hvalrossen på Svalbard ble fredet i 1952 og er blitt mange flere # Det snør hver eneste vinter på Svalbard, også på fjelltoppene|Isbjørnen har hvit pels, og den synes dårlig i snøen|Det kommer flere turistskip til Svalbard enn før i tiden # Den var nesten utryddet etter 300 år med jakt. I dag er det flere tusen dyr der om sommeren. # Hva skjedde etter fredningen?
5 # Reineiere sier at isen på et vann er tryggest å krysse på andre steder enn før. Hvorfor kan slike meldinger være verdifulle for klimaforskning? # De viser små endringer på steder uten måleinstrumenter # De er alltid mer nøyaktige enn termometre og satellitter|De gjør at forskerne kan slutte å måle temperaturen|De forteller nøyaktig hvordan været blir neste år # De som er ute hele året, merker endringer tidlig. Sammen med målinger gir det et bedre bilde. # Finnes det en værstasjon ved hvert vann?
5 # Næringskjeden er: alger, krepsdyr, polartorsk, sel, isbjørn. Isen forsvinner tidligere om våren. Hvem merker det **først**? # algene under isen # isbjørnen|selen|polartorsken # Algene vokser på undersida av isen. Når de blir færre, sprer endringen seg oppover i kjeden. # Hvem er avhengig av isen for å vokse?
5 # Hva betyr det å bruke naturen **bærekraftig**, slik mange samiske tradisjoner legger vekt på? # Å høste så mye at det også blir nok til neste år # Å aldri plukke, fiske eller jakte på noe som helst|Å ta alt som finnes før noen andre gjør det|Å selge så mye som mulig mens prisen er høy # Et eksempel er å la noen egg ligge igjen i reiret, eller å bytte på hvor man fisker. # Hva skjer hvis du tar alt?`,
  P: `1 # Arktis er for det meste hav # Arktis er et stort land med pingviner
1 # Isbjørnen lever mest av sel # Isbjørnen lever mest av pingviner
2 # Samisk reindrift deler året i åtte årstider # Alle i verden deler året i nøyaktig fire årstider
2 # Reinen finner lav under snøen om vinteren # Reinen spiser ikke om vinteren
3 # Arktis blir varmere raskere enn resten av jorda # Arktis blir ikke påvirket av klimaendringer
3 # Is på bakken kan hindre reinen i å finne mat # Is på bakken gjør det lettere for reinen å beite
4 # Tradisjonell kunnskap og forskning kan utfylle hverandre # Tradisjonell kunnskap og forskning kan aldri brukes sammen
4 # Miljøgifter kan reise langt med luft og hav # Miljøgifter blir alltid værende der de ble sluppet ut
5 # Vern har gjort at det er blitt flere hvalrosser på Svalbard # Når en art først er blitt sjelden, kan ingenting hjelpe
5 # Samene er et urfolk som lever i fire land # Samene bor bare i Finnmark`,
  B: `1 # Arktis # området rundt Nordpolen
1 # havis # sjøvann som er frosset til is
2 # tundra # kaldt og treløst land der jorda er frossen i dypet
2 # spekk # tykt fettlag som holder på varmen
2 # mørketid # tiden på vinteren når sola ikke kommer over horisonten
3 # tradisjonell kunnskap # erfaring som er delt videre gjennom generasjoner
3 # urfolk # folk som levde i et område før dagens stater ble til
3 # beite # sted der dyr finner planter å spise
4 # kvote # hvor mye det er lov å fiske eller jakte
4 # miljøgift # stoff som brytes sakte ned og samles i dyr
5 # permafrost # bakke som er frossen hele året`,
  K: `1 # Hvem spiser hvem i havet i nord? Begynn med den som lager maten selv. # alger|små krepsdyr|polartorsk|sel|isbjørn
2 # Hva skjer når det regner på snøen midt på vinteren? # Regnet trekker ned i snøen|Det blir kaldt igjen|Vannet fryser til is ved bakken|Reinen klarer ikke å grave fram laven|Reineieren må gi fôr eller flytte flokken
3 # Slik sanker de dun på Vega. # Folk bygger små hus til ærfuglen|Ærfuglen legger egg og ruger på dun|Folk holder katter, mink og støy unna|Ungene går ut i sjøen|Dunet blir samlet og renset
4 # Slik forsterker smelting seg selv. # Lufta blir varmere|Noe av isen smelter|Det blir mer mørkt hav|Havet tar opp mer varme fra sola|Enda mer is smelter
5 # Slik kom tellingen av hval i Alaska på rett spor. # Forskere telte hval fra iskanten og fant få|Fangerne sa at hvaler også svømmer under isen|Forskerne senket mikrofoner i vannet|De hørte hvaler de ikke kunne se|Tallet ble rettet opp`,
  Y: `1 # Isbjørnen bor i [Arktis|Antarktis], og pingvinen lever i [sør|nord].
2 # Når regnet fryser til is på bakken, får reinen [ikke tak i|lettere tak i] laven.
3 # Hvit is [sender tilbake|tar opp] sollys, og mørkt hav [tar opp|sender tilbake] det.
4 # Vi finner mest miljøgift i dyrene [øverst|nederst|midt] i næringskjeden.
5 # Tradisjonell kunnskap og målinger er sterkest [sammen|hver for seg|når de er hemmelige].`,
  S: [{ n: [1, 3], sp: "Hvor lever dyret vilt?", k: ["Nordområdene", "Rundt Sørpolen"], antall: 5, t: `0 # isbjørn
0 # hvalross
0 # fjellrev
0 # rein
0 # lunde
0 # polartorsk
1 # keiserpingvin
1 # adeliepingvin
1 # leopardsel # Leopardselen jakter blant annet på pingviner.` }, { n: [2, 5], sp: "Hva er målinger fra forskere, og hva er tradisjonell kunnskap?", k: ["Målinger", "Tradisjonell kunnskap"], t: `0 # temperaturen i snøen er minus 8,2 grader
0 # satellitten viser 12 % mindre is enn i fjor
0 # radiosenderen viser at reinen gikk 14 km
0 # vannprøven har 3,4 % salt
1 # bestemor vet hvor det alltid er åpent vann
1 # ordet cuoŋu forteller at skaren bærer
1 # gamle flytteveier går utenom usikker is
1 # fiskerne vet når laksen går opp i elva
1 # man kjenner på snøen med en stokk for å finne islag` }],
  X: [[2.2, 1, 5, norddyrQ], [2.2, 1, 5, aarstidQ], [1.5, 2, 5, isQ]],
  rask: `Isbjørnen spiser mest # sel # lav|gress|skjell
Samiske årstider # åtte # fire|seks|to
Reinen graver fram # lav # fisk|sopp|røtter
Snø på nordsamisk # muohta # geassi|dálvi|giđđa
Hvalross spiser # skjell # rein|fugl|lav
Området ved Nordpolen # Arktis # Antarktis|Alaska|Asia
Holder selen varm # spekk # fjær|ull|skjell
Hvit is og sollys # sender tilbake # tar opp|spiser|lager
Vinter på nordsamisk # dálvi # geassi|giđđa|čakča
Bor IKKE i Arktis # pingvin # isbjørn|hvalross|fjellrev
Frossen bakke hele året # permafrost # skare|myr|slaps`
});

/* ============================== MÅNEN ============================== */
const FASE = [["nymåne", 0], ["voksende månesigd", 4], ["første kvarter", 7.4], ["voksende måne", 11], ["fullmåne", 14.8], ["minkende måne", 18.5], ["siste kvarter", 22.1], ["minkende månesigd", 25.5]];
const FASEHJ = ["Vi ser nesten ikke månen, for den lyse siden vender bort fra oss.", "En smal sigd på høyre side er lys. Månen vokser.", "Høyre halvdel er lys, omtrent en uke etter nymåne.", "Mer enn halvparten er lys, og den vokser fortsatt mot full.", "Hele den siden vi ser, er lys.", "Mer enn halvparten er lys, men den blir smalere fra høyre.", "Venstre halvdel er lys, omtrent tre uker etter nymåne.", "En smal sigd på venstre side er lys. Snart er det nymåne igjen."];
const faseQ = (r, n) => {
  const i = n < 2 ? r.av([1, 2, 4, 6, 7]) : r.hel(1, 7), [navn, d] = FASE[i], fig = F.manefase(d + r.av([-.4, 0, .3]), { b: 170 });
  if (n > 2 && r.sjanse(.4)) { const k = r.av([1, 2, 3, 5, 6, 7]), voks = k < 4; return { type: "valg", sp: "Slik ser månen ut fra Norge en kveld. Hva skjer med den lyse delen de **neste** nettene?", fig: F.manefase(FASE[k][1], { b: 170 }), svar: voks ? "Den blir større" : "Den blir mindre", feil: [voks ? "Den blir mindre" : "Den blir større", "Den er like stor hele måneden"], losning: { t: `Månen er lys på **${voks ? "høyre" : "venstre"}** side. Sett fra Norge betyr det at den ${voks ? "**vokser** mot fullmåne" : "**minker** mot nymåne"}.`, f: F.bilde("manefasene", {}) }, hint: "Er det høyre eller venstre side som er lys?" }; }
  return { type: "valg", sp: "Hva kaller vi denne månefasen?", fig, svar: navn, feil: r.trekk(FASE.filter((x, j) => j !== i).map(x => x[0]), 3), losning: { t: `Dette er **${navn}**. ${FASEHJ[i]}`, f: F.bilde("manefasene", {}) }, hint: "Hvor mye av månen er lys, og på hvilken side?" };
};
const faserekkeQ = (r, n) => { const s = n < 3 ? [0, 2, 4, 6] : r.av([[0, 1, 2, 3, 4], [4, 5, 6, 7], [1, 2, 3, 4, 5], [2, 4, 5, 7]]); return { type: "rekke", sp: `Legg månefasene i rekkefølge. Begynn med **${FASE[s[0]][0]}**.`, svar: s.map(i => FASE[i][0]), losning: { t: "Månen går fra nymåne til fullmåne på omtrent to uker, og tilbake til nymåne på to uker til.", f: F.bilde("manefasene", {}) }, hint: "Først vokser den lyse delen, så minker den." }; };
const manetidQ = (r, n) => {
  const k = r.hel(1, n < 3 ? 2 : 4);
  if (k === 1) { const d = r.hel(2, 20), m = r.av(["januar", "mars", "mai", "juli", "august", "oktober"]); return r.sjanse(.5) ? { type: "tall", sp: `Det er nymåne ${d <= 15 ? d : d - 12}. ${m}. Omtrent hvilken **dato** i samme måned er det fullmåne? (Regn med 15 dager.)`, svar: (d <= 15 ? d : d - 12) + 15, enhet: m, losning: `Fra nymåne til fullmåne går det omtrent 15 dager. $${d <= 15 ? d : d - 12}+15=${(d <= 15 ? d : d - 12) + 15}$, altså ${(d <= 15 ? d : d - 12) + 15}. ${m}.`, hint: "Legg til 15 dager." } : { type: "tall", sp: `Det er fullmåne ${d <= 14 ? d : d - 13}. ${m}. Omtrent hvor mange dager er det til **neste** fullmåne? Svar med et helt tall.`, svar: 29.5, tol: .5, enhet: "dager", hvis: { 14: "Etter to uker er det nymåne. Når er det fullmåne igjen?", 15: "Etter to uker er det nymåne. Når er det fullmåne igjen?", 28: "Nesten! Det er litt over fire uker." }, losning: "Det går omtrent **29,5 dager** fra en fullmåne til den neste. Både 29 og 30 er riktig.", hint: "Det er litt over fire uker." }; }
  if (k === 2) { const kg = r.hel(3, 15) * 6; return { type: "tall", sp: `På månen veier alt omtrent **en sjettedel** av det vekten viser på jorda. En romdrakt gir ${kg} kg på vekten på jorda. Hva viser den samme vekten på månen?`, svar: kg / 6, enhet: "kg", losning: `$${kg}:6=${kg / 6}$. Vekten viser ${kg / 6} kg. Drakten er den samme, men månen trekker svakere på den.`, hint: "Del på seks." }; }
  if (k === 3) { const t = r.av([2, 3, 4, 6]); return { type: "tall", sp: `Det er omtrent 384 000 km til månen. Et tenkt romskip bruker ${t} døgn på turen med jevn fart. Hvor langt kommer det på ett døgn?`, svar: 384000 / t, enhet: "km", losning: `$384\\,000:${t}=${tall(384000 / t)}$. Romskipet kommer ${tall(384000 / t)} km på ett døgn.`, hint: `Del avstanden på ${t}.` }; }
  const h = r.hel(1, 9), m = r.av([5, 10, 15, 20]), f = h * 60 + m, fj = f + 372; return { type: "valg", sp: `Det er flo klokka 0${h}.${String(m).padStart(2, "0")}. Omtrent når er det **fjære**?`, valg: r.bland([`cirka ${String(Math.floor(fj / 60)).padStart(2, "0")}.${String(fj % 60).padStart(2, "0")}`, `cirka ${String(h + 1).padStart(2, "0")}.${String(m).padStart(2, "0")}`, `cirka ${String(h + 12).padStart(2, "0")}.${String(m + 25).padStart(2, "0")}`]), svar: `cirka ${String(Math.floor(fj / 60)).padStart(2, "0")}.${String(fj % 60).padStart(2, "0")}`, losning: `Det går litt over **seks timer** fra flo til fjære. Da blir klokka omtrent ${String(Math.floor(fj / 60)).padStart(2, "0")}.${String(fj % 60).padStart(2, "0")}. Neste flo kommer etter litt over tolv timer.`, hint: "Det er to ganger flo og to ganger fjære på litt over et døgn." };
};
const manesimQ = (r, n) => {
  const [sp, m, ri, los] = r.av([["Still inn dagen slik at det blir **fullmåne**.", { belyst: [97, 100] }, 15, "Fullmåne kommer omtrent 15 dager etter nymåne. Da er jorda mellom sola og månen."], ["Still inn dagen slik at vi ser **første kvarter**: høyre halvdel lys.", { dag: [6.5, 8.5] }, 7.5, "Første kvarter kommer omtrent en uke etter nymåne."], ["Still inn dagen slik at vi ser **siste kvarter**: venstre halvdel lys.", { dag: [21, 23] }, 22, "Siste kvarter kommer omtrent tre uker etter nymåne."], ["Still inn en dag med en tynn **voksende sigd**, der mindre enn en firedel er lys.", { belyst: [2, 25], dag: [1.5, 5] }, 3, "Sigden kommer de første dagene etter nymåne. Den er lys på høyre side."]]);
  return { type: "sim", sp, sim: "manefaser", start: { dag: r.av([10, 11, 18, 27]) }, maal: m, riktige: { dag: ri }, losning: { t: los, f: F.manefase(ri, { b: 160 }) }, hint: "Dra sakte i glideren og se på hvilken side som er lys." };
};
Object.assign(FIG, { solform: () => F.bilde("solformorkelse", { navn: ["sola", "maanen", "jorda"] }), maneform: () => F.bilde("maneformorkelse", { navn: ["sola", "jorda", "maanen"] }), sigd: () => F.manefase(4, { b: 170 }), halv: () => F.manefase(7.4, { b: 170 }), fullm: () => F.manefase(14.8, { b: 170 }), sistek: () => F.manefase(22.1, { b: 170 }), tidev: () => F.bilde("tidevannet", { navn: ["maanen", "bule"] }) });
lag({
  id: "nf6-mane", kap: "Månen og jorda", navn: "Månen", ikon: "🌙", om: "Fasene, formørkelser, flo og fjære.",
  forklar: () => [
    { t: "Månen lager ikke lys selv. Den er en grå steinkule som **sola** skinner på. Likevel kan den lyse opp hele veien hjem i vinterkvelden. Den er 384 000 kilometer unna. Kjørte du bil dit i 100 km i timen, ville det tatt over fem måneder uten stopp!" },
    { t: "Hvorfor ser månen ulik ut fra natt til natt? Sola lyser alltid på **halve** månen. Når månen går rundt jorda, ser vi mer eller mindre av den lyse halvdelen. Det kaller vi **månefaser**. Dra i glideren og følg månen i en hel måned.", f: F.sim("manefaser", { dag: 0 }) },
    { t: "Her er alle fasene. Fra Norge ser vi at lyset kommer fra **høyre** når månen vokser, og ligger på **venstre** side når den minker. Fra en nymåne til den neste går det omtrent **29,5 døgn**. Det er nesten en **måned**, og ordet kommer nettopp fra månen.", f: F.bilde("manefasene", { utforsk: true }) },
    { t: "Vi ser alltid den **samme siden** av månen. Det er fordi månen snurrer nøyaktig én gang rundt seg selv mens den går én gang rundt jorda. Prøv selv: Gå rundt en stol mens du ser på den hele tiden. Da har du snurret én gang rundt." },
    { t: "Av og til kommer månen rett mellom sola og jorda. Da faller skyggen av månen på oss: **solformørkelse**. Se **aldri** på sola uten ordentlige formørkelsesbriller. Vanlige solbriller er ikke nok.", f: FIG.solform() },
    { t: "Andre ganger står jorda i veien for sollyset til månen. Da er det **måneformørkelse**, og månen blir mørk rød. Den er helt trygg å se på. Det skjer ikke hver måned, for månen går som oftest over eller under skyggen.", f: FIG.maneform() },
    { t: "Månen trekker også i havet. Derfor stiger og synker vannet to ganger på litt over et døgn: **flo** og **fjære**. Trykk på bildet og se hvor vannet buler ut.", f: F.bilde("tidevannet", { utforsk: true }) },
    { t: "I 1969 gikk de første menneskene på månen. Der er det ikke luft og vind, så fotsporene deres er der ennå.\n\n**Husk:** månen lyser av sollys, fasene kommer av at vi ser ulikt mye av den **lyse siden**, og månen lager flo og fjære.", f: F.bilde("manen", { navn: ["stillhetshavet"] }) }
  ],
  I: [{ b: "manefasene", n: [1, 5], sp: "Hvilken månefase viser spørsmålstegnet?", d: `1 # full # fullmånen # har hele den siden vi ser, i sollys
1 # forstekvarter # første kvarter # har lys høyre halvdel en uke etter nymåne
2 # sistekvarter # siste kvarter # har lys venstre halvdel tre uker etter nymåne
2 # ny # nymånen # vender den mørke siden mot oss
3 # voksesigd # den voksende sigden # er tynn og lys på høyre side
3 # minkesigd # den minkende sigden # er tynn og lys på venstre side
4 # voksende # den voksende månen # er mer enn halvt lys, og nærmer seg full
4 # minkende # den minkende månen # er mer enn halvt lys, og har nettopp vært full` }, { b: "solformorkelse", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # sola # sola # sender ut lyset
2 # maanen # månen # står mellom sola og jorda
3 # jorda # jorda # blir truffet av en liten skygge
4 # helskygge # helskyggen # er stedet der hele sola er dekket
4 # halvskygge # halvskyggen # er stedet der bare en del av sola er dekket` }, { b: "manen", n: [3, 5], sp: "Hva heter stedet på månen med spørsmålstegnet?", d: `3 # stillhetshavet # Stillhetens hav # er sletta der de første menneskene gikk i 1969
3 # hoyland # høylandet # er lyst, gammelt fjell fullt av kratre
4 # tycho # Tycho # er et krater med lange, lyse striper rundt seg
5 # regnhavet # Regnhavet # er en stor, mørk slette av størknet lava øverst til venstre` }],
  Q: `1 # Hvorfor lyser månen? # Den sender tilbake lys fra sola # Den brenner inni som en stjerne|Den er full av lamper og lys|Den lyser av seg selv om natten # Månen er stein. Den lyser bare fordi sola skinner på den. # Hvor er sola når det er natt hos oss?
1 # Hvor lang tid går det fra én fullmåne til den neste? # omtrent en måned # omtrent en uke|omtrent et døgn|omtrent et år # Det går 29,5 døgn. # Ordet «måned» er en ledetråd.
1 # Hvilken farge får månen ved en total måneformørkelse? # mørk rød # knallgrønn|lyseblå|gul som ost # Lufta rundt jorda bøyer rødt lys inn i skyggen. # Tenk på fargen i en solnedgang.
1 # Hva lager flo og fjære? # tyngdekraften fra månen # vinden som blåser på land|fisk som svømmer samlet|varmen fra strandsanden # Månen trekker på vannet i havet. Sola hjelper også litt til. # Hva er det som trekker?
1 # Hva må du **aldri** gjøre ved en solformørkelse? # se på sola uten formørkelsesbriller # se på skyggene som havner på bakken|være ute sammen med mange andre|se på bilder av formørkelsen etterpå # Sollyset kan skade øynene for alltid, også når det meste av sola er dekket. Vanlige solbriller er ikke nok. # Hva er farlig for øynene?
1 # Hva finnes det på månen? # stein|kratre|støv # skyer|sjøer med fisk # Det er nesten ikke luft der. Derfor er det heller ingen skyer og ikke flytende vann på overflaten. # Trenger skyer og sjøer luft?
2 # Hvorfor får vi månefaser? # Vi ser ulikt mye av den lyse siden # Jorda skygger for deler av månen~Det skjer bare ved en måneformørkelse.|Skyene dekker deler av den|Månen skifter form i løpet av måneden # Sola lyser alltid på halve månen. Hvor mye vi ser av den lyse halvdelen, endrer seg når månen går rundt jorda. # Hvor mye av månen lyser sola på?
2 # Du ser denne månen fra Norge. Hva skjer de neste nettene? # Den vokser mot fullmåne # Den minker mot nymåne|Den blir borte med en gang|Den holder seg helt lik # Når lyset er på høyre side, vokser månen. # Hvilken side er lys? # sigd
2 # Hvordan står sola, jorda og månen ved **solformørkelse**? # månen er mellom sola og jorda # jorda er mellom sola og månen~Da er det måneformørkelse.|sola er mellom jorda og månen|månen er bak sola # Månen kaster skygge på jorda. # Hva dekker for sola?
2 # Hvordan står sola, jorda og månen ved **måneformørkelse**? # jorda er mellom sola og månen # månen er mellom sola og jorda~Da er det solformørkelse.|sola er mellom jorda og månen|månen er lenger unna enn sola # Skyggen fra jorda faller på månen. # Hvem kaster skygge på månen?
2 # Hvor mange ganger er det vanligvis **flo** på litt over et døgn? # to # én|fire|sju # Vannet buler ut på to sider av jorda. Når jorda snurrer, går vi gjennom begge bulene. # Hvor mange buler ser du? # tidev
2 # Hvorfor er fotsporene fra 1969 fortsatt på månen? # Det er ikke vind og regn som visker dem ut # Noen passer på at ingen tråkker i dem|De ble støpt i betong med en gang|Månen er dekket av et tykt lag med is # Uten luft er det heller ikke vær på månen. # Hva visker ut spor i sanden på jorda?
2 # Hvilken fase er det på bildet? # siste kvarter # fullmåne|nymåne|første kvarter~Da er høyre halvdel lys. # Venstre halvdel er lys, og månen minker. # Hvilken side er lys? # sistek
3 # Hvorfor ser vi alltid den **samme siden** av månen? # Den snurrer én gang på samme tid som den går én gang rundt jorda # Den snurrer ikke i det hele tatt, men står helt i ro~Da ville vi sett alle sidene i løpet av en måned.|Den andre siden er alltid mørk, så vi kan ikke se den~Sola skinner på begge sidene etter tur.|Jorda holder den fast med en slags magnet i midten av kloden # Månen bruker 27,3 døgn på begge deler. # Tenk på forsøket med å gå rundt en stol.
3 # Er baksiden av månen alltid mørk? # Nei, sola skinner der når det er nymåne hos oss # Ja, sola skinner aldri på den siden av månen|Ja, og det er derfor vi ikke kan se den herfra|Nei, den lyser av seg selv når vi ikke ser den # Alle steder på månen har dag i omtrent to uker og natt i omtrent to uker. # Hvor er den lyse siden når vi har nymåne?
3 # Hvorfor er det ikke solformørkelse hver gang det er nymåne? # Månen går som regel litt over eller under sola # Månen er for liten til å dekke sola|Sola flytter seg unna|Det skjer hver gang, men alltid om natten # Banen til månen heller litt i forhold til banen til jorda. # Går månen i nøyaktig samme plan som jorda?
3 # Sola er 400 ganger så bred som månen. Hvorfor kan månen likevel dekke hele sola? # Sola er også omtrent 400 ganger så langt unna # Sola krymper alltid litt når månen kommer nær den|Månen vokser og blir større under en solformørkelse|Månen er mye varmere enn sola, så den lyser mest # Ting som er langt unna, ser mindre ut. Du kan dekke et helt hus med tommelen. # Hva skjer med hvor stort noe ser ut når det er langt unna?
3 # Hvorfor veier du mindre på månen enn på jorda? # Månen har svakere tyngdekraft # Du mister vekt på reisen dit|Det er varmere på månen|Romdrakten løfter deg # Du har like mye masse, men månen trekker bare omtrent en sjettedel så hardt på deg. # Hva er det som trekker deg ned mot bakken?
3 # De mørke flekkene på månen kalles hav. Hva er de? # store sletter av størknet lava # hav med saltvann og store bølger|skygger fra jorda og skyene|skoger av høye, mørke trær # For milliarder av år siden rant det lava ut i store groper. # Kan det være flytende vann der det ikke er luft?
3 # Når kan du se nymånen? # nesten aldri, for den mørke siden vender mot oss # hver eneste kveld klokka åtte, hvis været er bra|bare midt på sommeren, når nettene er lyse|når det er fullmåne et annet sted på jorda # Månen står da omtrent i samme retning som sola. Et par dager senere dukker det opp en tynn sigd. # Hvilken side av månen er lys da?
4 # Når er det størst forskjell på flo og fjære? # ved nymåne og fullmåne # bare om sommeren|når månen er halv|når det er vindstille # Da står sola, jorda og månen nesten på linje, og sola og månen trekker sammen. Det kalles **springflo**. # Når hjelper sola og månen hverandre?
4 # En elev sier: «Månen er bare framme om natten.» Hva er riktig? # Månen er ofte synlig også om dagen # Eleven har helt rett|Månen er bare framme om dagen|Månen er framme bare ved fullmåne # Se etter den på blå himmel. Halvmånen er ofte lett å finne om ettermiddagen eller formiddagen. # Har du sett en blek måne på blå himmel?
4 # Månen beveger seg rundt jorda på 27,3 døgn, men det går 29,5 døgn mellom hver fullmåne. Hvorfor? # Jorda har flyttet seg i banen sin rundt sola imens # Månen tar en pause på litt over to døgn hver måned|Jorda slutter å snurre av og til, så vi må vente|Fullmånen varer i to døgn før den begynner å minke # Månen må gå litt lenger for å stå rett imot sola igjen. # Hva gjør jorda mens månen går rundt?
4 # Hvorfor er det mange flere kratre på månen enn på jorda? # Månen har ikke luft, vann eller vind som visker dem ut # Månen er mye større enn jorda og blir truffet oftere|Meteorer styrer unna jorda fordi det bor folk her|Kratrene på jorda er fylt igjen av mennesker # På jorda brenner små steiner opp i lufta, og regn og planter sletter gamle kratre. # Hva skjer med en grop i sanden når det regner?
4 # I et klasserom lyser en lampe på en ball. Hva viser lampa, ballen og hodet ditt? # sola, månen og jorda # månen, sola og jorda|jorda, månen og sola|sola, jorda og Mars # Når du snur deg rundt med ballen, ser du alle månefasene på den. # Hvem lyser? Hvem ser vi på?
5 # Du ser en halvmåne der **venstre** side er lys, sett fra Norge. Når på døgnet er den lettest å se? # tidlig om morgenen # tidlig om kvelden~Da ser vi første kvarter.|midt på dagen klokka tolv|like etter solnedgang # Siste kvarter står opp omtrent midt på natten og er høyt på himmelen om morgenen. # Er det første eller siste kvarter?
5 # En venn i Australia ser månen samme kveld som deg. Den er en sigd med lys på **høyre** side hos deg. Hva ser vennen? # Lyset er på venstre side # Lyset er på høyre side|Månen er full der|Månen er bare synlig i Norge # Sør på jorda ser folk månen «opp ned» i forhold til oss. Det er den samme månen og samme fase. # Hvordan står en person i Australia sammenlignet med deg?
5 # Hvilket bevis brukte de gamle grekerne for at **jorda er rund**? # Skyggen av jorda på månen er alltid rund # Månen er rund, så jorda er det også|Alle havene er blå|Sola står opp hver morgen # Bare en kule gir rund skygge uansett hvilken vei lyset kommer fra. # Hva ser vi på månen ved en måneformørkelse?
5 # Astronautene på månen ser opp på jorda når vi har **nymåne**. Hva ser de? # nesten hele jorda er lys # jorda er helt mørk|bare en tynn sigd av jorda|jorda skjuler sola # Når månen er mellom sola og jorda, vender den lyse siden av jorda mot månen. Fasene er motsatt av våre. # Hvilken side av jorda lyser sola på da?
5 # Hva kan skje med fjæra hvis månen var **mye** nærmere jorda? # Forskjellen på flo og fjære ville blitt større # Alt vannet i havet ville blitt sugd opp til månen|Det ville alltid vært flo, og aldri mer fjære|Ingenting ville endret seg, for vann er tungt # Tyngdekraften er sterkere når tingene er nær hverandre. # Trekker månen sterkere eller svakere når den er nær?`,
  P: `1 # Månen lyser fordi sola skinner på den # Månen lager sitt eget lys
1 # Månen går rundt jorda # Månen går rundt sola uten å bry seg om jorda
2 # Månefasene kommer av at vi ser ulikt mye av den lyse siden # Månefasene kommer av at jorda skygger for månen hver natt
2 # Månen kan være synlig om dagen # Månen er bare på himmelen om natten
3 # Det finnes dag og natt på baksiden av månen også # Baksiden av månen er alltid mørk
3 # Månen snurrer rundt seg selv # Månen snurrer ikke rundt seg selv
4 # Springflo kommer ved nymåne og fullmåne # Springflo kommer bare når det er storm
4 # Tyngdekraften på månen er svakere enn på jorda # Det finnes ingen tyngdekraft på månen
5 # Ved solformørkelse er det alltid nymåne # Ved solformørkelse er det alltid fullmåne
5 # Ved måneformørkelse er det alltid fullmåne # Ved måneformørkelse er det alltid nymåne`,
  B: `1 # fullmåne # hele siden vi ser, er lys
1 # nymåne # den mørke siden vender mot oss
1 # flo # når havet står høyest
1 # fjære # når havet står lavest
2 # solformørkelse # månen dekker for sola
2 # måneformørkelse # månen er i skyggen fra jorda
3 # krater # rund grop laget av en stein som traff bakken
3 # månefase # hvor mye av den lyse siden vi ser
4 # springflo # ekstra høyt vann når sola og månen trekker sammen
5 # bane # veien et himmellegeme følger rundt et annet`,
  K: `2 # Gjør et forsøk om månefasene. # Gjør rommet mørkt og tenn én lampe|Hold en hvit ball foran deg på strak arm|Snu ryggen til lampa så hele ballen lyser|Snu deg sakte videre rundt|Tegn hvordan den lyse delen endrer seg
3 # Hva skjer i løpet av litt over et halvt døgn ved kysten? # Det er flo|Vannet synker|Det er fjære|Vannet stiger|Det er flo igjen
4 # Hva skjer under en total måneformørkelse? # Månen er full og lys|Skyggen av jorda tar en bit av månen|Hele månen er i skyggen og blir rød|En lys kant kommer til syne|Månen er lys igjen`,
  Y: `1 # Månen er en kule av [stein|gass|is], og den får lys fra [sola|jorda|stjernene].
2 # Fra Norge er månen lys på [høyre|venstre] side når den vokser.
3 # Fra nymåne til nymåne går det omtrent [29,5|7|365] døgn.
4 # Når månen er mellom sola og jorda, kan vi få [solformørkelse|måneformørkelse|regnbue].
5 # Månen snurrer [én gang|ti ganger|aldri] rundt seg selv mens den går én gang rundt [jorda|sola|Mars].`,
  S: [{ n: [2, 5], sp: "Gjelder det solformørkelse eller måneformørkelse?", k: ["Solformørkelse", "Måneformørkelse"], t: `0 # månen er mellom sola og jorda
0 # det må være nymåne
0 # dagen kan bli mørk
0 # vi må ha spesielle briller
0 # månen kaster skygge på jorda
1 # jorda er mellom sola og månen
1 # det må være fullmåne
1 # månen kan bli rød
1 # det er trygt å se rett på den
1 # jorda kaster skygge på månen` }],
  X: [[3, 1, 5, faseQ], [1.2, 1, 5, faserekkeQ], [2.2, 1, 5, manetidQ], [1.4, 2, 5, manesimQ]],
  rask: (r) => { if (r.sjanse(.45)) { const i = r.hel(0, 7), k = [["Hele månen er lys", "fullmåne"], ["Hele månen er mørk", "nymåne"], ["Høyre halvdel er lys", "første kvarter"], ["Venstre halvdel er lys", "siste kvarter"], ["En uke etter nymåne", "første kvarter"], ["To uker etter nymåne", "fullmåne"], ["En uke etter fullmåne", "siste kvarter"], ["To uker etter fullmåne", "nymåne"]][i]; return { q: k[0], svar: k[1], feil: r.trekk(["fullmåne", "nymåne", "første kvarter", "siste kvarter"].filter(x => x !== k[1]), 3) }; } const k = r.av([["Månen dekker sola", "solformørkelse", ["måneformørkelse", "fullmåne", "flo"]], ["Månen i jordas skygge", "måneformørkelse", ["solformørkelse", "nymåne", "fjære"]], ["Høyt vann", "flo", ["fjære", "krater", "bane"]], ["Lavt vann", "fjære", ["flo", "springflo", "krater"]], ["Rund grop på månen", "krater", ["vulkan", "dam", "bane"]], ["Første på månen", "1969", ["1905", "2010", "1814"]], ["Månen går rundt", "jorda", ["sola", "Mars", "Venus"]], ["Lyset kommer fra", "sola", ["jorda", "månen", "Mars"]], ["Døgn mellom fullmåner", "29,5", ["7", "15", "365"]]]); return { q: k[0], svar: k[1], feil: k[2] }; }
});

/* ============================== LIVET PÅ JORDA ============================== */
const KLODER = ["merkur", "venus", "jorda", "mars", "jupiter", "saturn", "uranus", "neptun"];
const stedQ = (r, n) => {
  const PL = ["merkur", "venus", "jorda", "mars"], k = r.trekk(PL, n < 3 ? 3 : 4), rad1 = k.map(x => F.planetinfo(x)), tab = F.tabell([["Planet", "Snitt-temperatur"], ...rad1.map(x => [stor1(x.navn), `${tall(x.temp)} °C`])]), v = r.hel(1, 3);
  if (v === 1) { const s = rad1.reduce((a, b) => a.temp > b.temp ? a : b); return { type: "valg", sp: "Hvilken av planetene er **varmest**?", fig: tab, valg: rad1.map(x => stor1(x.navn)), svar: stor1(s.navn), losning: `${stor1(s.navn)} har ${tall(s.temp)} °C i snitt.${s.navn === "Venus" ? " Den har en veldig tykk atmosfære som holder på varmen. Derfor er den varmere enn Merkur, som er nærmere sola." : ""}`, hint: "Finn det høyeste tallet. Minus betyr kuldegrader." }; }
  if (v === 2) { const [a, b] = r.trekk(rad1, 2), hi = a.temp > b.temp ? a : b, lo = hi === a ? b : a; return { type: "tall", sp: `Hvor mange grader **varmere** er det i snitt på ${hi.navn} enn på ${lo.navn}?`, fig: tab, svar: hi.temp - lo.temp, enhet: "°C", losning: lo.temp < 0 ? `Fra ${tall(lo.temp)} opp til 0 er det ${-lo.temp} grader, og videre opp til ${hi.temp} er det ${hi.temp}. $${-lo.temp}+${hi.temp}=${hi.temp - lo.temp}$ grader.` : `$${hi.temp}-${lo.temp}=${hi.temp - lo.temp}$ grader.`, hint: lo.temp < 0 ? "Gå først opp til null." : "Trekk det minste tallet fra det største." }; }
  return { type: "valg", sp: "Flytende vann fryser ved 0 °C og koker ved 100 °C på jorda. Hvilken planet har en snitt-temperatur som passer for **flytende vann**?", fig: F.tabell([["Planet", "Snitt-temperatur"], ...r.bland([...new Set([...k, "jorda"])]).map(x => F.planetinfo(x)).map(x => [stor1(x.navn), `${tall(x.temp)} °C`])]), valg: r.bland(["Merkur", "Venus", "Jorda", "Mars"]).filter(x => x === "Jorda" || k.includes(x.toLowerCase())), svar: "Jorda", losning: "Jorda har omtrent 15 °C i snitt. Venus og Merkur er altfor varme, og Mars er for kald.", hint: "Hvilket tall ligger mellom 0 og 100?" };
};
const sonesimQ = (r, n) => {
  const [st, navn, ri] = r.av([["sol", "som sola", 1.2], ["rod", "en rød dverg", null], ["varm", "varmere enn sola", null]]), g = SIM.beboelig.verdi({ stjerne: st, d: 1 }), midt = ri || Math.round((g.inn + g.ut) / 2 * 20) / 20;
  return { type: "sim", sp: `Stjernen er **${navn}**. Flytt planeten til den beboelige sonen, så vannet kan være flytende.`, sim: "beboelig", start: { stjerne: st, d: st === "varm" ? r.av([.3, .6, 1]) : r.av([3, 3.5, 4]) }, vis: ["d"], maal: { ok: [1, 1] }, riktige: { stjerne: st, d: midt }, losning: `Ved omtrent ${tall(midt)} AU får planeten passe mye lys. 1 AU er avstanden mellom jorda og sola. ${st === "rod" ? "En rød dverg lyser svakt, så planeten må være nær." : st === "varm" ? "Stjernen lyser sterkt, så planeten må være langt unna." : "Her ligger også jorda."}`, hint: st === "rod" ? "Stjernen lyser svakt. Må planeten nærmere eller lenger unna?" : "Se når vannet verken er is eller damp." };
};
const planetQ = (r, n) => {
  const G = [["venus", "Den har giftige skyer og over 460 grader på bakken."], ["mars", "Den er kald og rustrød, og har spor etter elver som er tørket ut."], ["merkur", "Den er minst og nærmest sola, og har nesten ikke luft."], ["jupiter", "Den er størst og laget av gass, så du kan ikke stå på den."], ["saturn", "Den er laget av gass og har de tydeligste ringene."], ["jorda", "Den har flytende vann på overflaten og oksygen i lufta."]], i = r.hel(0, 5), [k, t] = G[i];
  return { type: "valg", sp: `Hvilken planet er det?\n\n{lilla:«${t}»}`, ...(r.sjanse(.5) ? { fig: F.planet(k, { b: 150 }) } : {}), svar: stor1(F.planetinfo(k).navn), feil: r.trekk(G.filter(x => x[0] !== k), 3).map(x => stor1(F.planetinfo(x[0]).navn)), losning: { t: `Det er **${stor1(F.planetinfo(k).navn)}**. ${t}`, f: F.planet(k, { b: 150 }) }, hint: "Tenk på avstanden til sola og hva planeten er laget av." };
};
Object.assign(FIG, {
  luft: () => F.soyler([["nitrogen", 78], ["oksygen", 21], ["andre", 1]], { over: true }),
  utenvarme: () => F.soyler([["med drivhuseffekt", 15], ["uten", -18]], { over: true }),
  livlinje: () => F.tabell([["Omtrent når", "Hva skjedde?"], ["4600 mill. år siden", "jorda blir til"], ["3700 mill. år siden", "de eldste sporene av liv"], ["2400 mill. år siden", "oksygen samler seg i lufta"], ["470 mill. år siden", "planter på land"], ["0,3 mill. år siden", "de første av vår egen art"]]),
  treplan: () => rad([[F.planet("venus", { b: 110 }), "Venus: for varmt"], [F.planet("jorda", { b: 110 }), "jorda: passe"], [F.planet("mars", { b: 110 }), "Mars: for kaldt"]], 110),
  forsokplante: () => F.tabell([["Potte", "Lys", "Vann", "Varme"], ["1", "ja", "ja", "20 °C"], ["2", "nei", "ja", "20 °C"], ["3", "ja", "nei", "20 °C"], ["4", "ja", "ja", "2 °C"]])
});
lag({
  id: "nf6-jordliv", kap: "Månen og jorda", navn: "Derfor er det liv på jorda", ikon: "🌍", om: "Hva trenger liv, og hvorfor finnes det akkurat her?",
  forklar: () => [
    { t: "Vi vet om tusenvis av planeter, men bare **én** der vi er sikre på at det finnes liv. Den står du på. Hva er så spesielt med jorda?", f: F.bilde("jordkloden", { utforsk: true }) },
    { t: "Alt liv vi kjenner, trenger **flytende vann**. Vann løser opp stoffer og frakter dem rundt i cellene. Venus er så varm at vannet koker bort. På Mars er det meste frosset. På jorda er det passe.", f: FIG.treplan() },
    { t: "En grunn er **avstanden til sola**. Området rundt en stjerne der vannet kan være flytende, kalles **den beboelige sonen**. Dra i planeten. Hva skjer med vannet når den kommer for nær?", f: F.sim("beboelig", { stjerne: "sol", d: 2.5 }) },
    { t: "Avstanden er ikke nok. Vi trenger også **atmosfæren**, laget av luft rundt jorda. Den gir oksygen å puste i, holder på varmen om natten og stopper mye av den farlige strålingen. Uten gassene som holder på varmen, ville det vært omtrent **minus 18 grader** i snitt." },
    { t: "Jorda er stor nok til at **tyngdekraften** holder på lufta. Månen er for liten, så der er det nesten ikke luft. Inni jorda er det flytende jern som lager et **magnetfelt**. Det beskytter oss mot partikler fra sola. Når noen av dem slipper inn ved polene, ser vi **nordlys**.", f: F.bilde("nordlys", {}) },
    { t: "Livet har også forandret jorda. Først var det nesten ikke oksygen i lufta. Så begynte små bakterier i havet å bruke sollys, og de slapp ut **oksygen**. Etter svært lang tid ble det nok til dyr og mennesker.", f: FIG.livlinje() },
    { t: "Finnes det liv andre steder? Det **vet vi ikke**. Forskere leter på Mars og på måner som har hav under isen. De undersøker også lufta på planeter rundt andre stjerner." },
    { t: "**Husk:** Liv slik vi kjenner det, trenger **flytende vann**, **energi** og de riktige **stoffene**. Jorda har passe avstand til sola, en atmosfære og et magnetfelt. Det er den eneste kloden vi har, så den må vi ta godt vare på." }
  ],
  I: [{ b: "livsvilkar", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # sone # den beboelige sonen # er området der vannet kan være flytende
2 # het # den varme siden # er så nær stjernen at vannet koker bort
2 # kald # den kalde siden # er så langt unna at vannet fryser
3 # rod # den røde dvergen # lyser svakt, så planeten må være nær
4 # varm # den varme stjernen # lyser sterkt, så sonen ligger langt unna` }, { b: "jordkloden", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # hav # havet # dekker omtrent 71 prosent av jorda
1 # skyer # skyene # er små dråper av vann og is i lufta
1 # is # isen # ligger mest ved polene
2 # atmosfaere # atmosfæren # er det tynne laget av luft
2 # land # landjorda # er omtrent 29 prosent av overflaten` }],
  Q: `1 # Hva må alt liv vi kjenner, ha? # flytende vann # sand å grave i|månelys om natten|snø hver vinter # Vannet frakter stoffer rundt i cellene. # Hva er det mye av i kroppen din?
1 # Hva heter laget av luft rundt jorda? # atmosfæren # magmaen|jordskorpa|galaksen # Atmosfæren gir oss oksygen og beskytter oss. # Den blir tynnere jo høyere opp du kommer.
1 # Hvor får plantene på jorda energien sin fra? # sola # månen|vinden|vulkanene # Planter bruker sollys til å lage sukker av vann og karbondioksid. # Hva må en plante i vinduet ha?
1 # Hvorfor finnes det ikke fisk på Mars? # Det er ikke hav der, og det er veldig kaldt # Det er for mange store haier som spiser dem|Mars er laget av bare vann, uten mat i|Fisk trives ikke der det er mye rød farge # Mars har is ved polene, men ikke hav. Lufta er svært tynn. # Hva trenger en fisk?
1 # Hvilken av disse gassene trenger **vi** å puste inn? # oksygen # helium|karbondioksid|hydrogen # Omtrent en femdel av lufta er oksygen. # Den kommer fra planter og alger.
1 # Hvor mye av jordoverflaten er dekket av hav? # nesten tre firedeler # omtrent en tidel|omtrent en firedel|alt sammen # Havet dekker omtrent 71 prosent. # Se på bildet av jorda fra rommet.
2 # Hva betyr **den beboelige sonen**? # Området rundt en stjerne der vann kan være flytende # Et sted der det bor romvesener|Området rundt en planet der det er luft|Landet i midten av et kontinent # Der er det verken for varmt eller for kaldt for flytende vann. # Tenk på Gullhår og bjørnene: verken for varm eller for kald.
2 # Hvorfor er det mye varmere på Venus enn på jorda? # Den er nærmere sola og har en tykk atmosfære som holder på varmen # Den har mange flere vulkaner enn alle andre planeter til sammen|Den er laget av glødende metall hele veien fra innerst til ytterst|Den har to soler som skinner på hver sin side av planeten # Lufta på Venus er nesten bare karbondioksid. Den virker som et ekstremt tykt teppe. # Hva gjør en dyne?
2 # Hva gjør atmosfæren for oss? # gir oss oksygen|holder på varmen|stopper mye farlig stråling # gjør at månen lyser|lager jordskjelv # Atmosfæren gjør at det kan være liv på land. # Hva hadde skjedd uten luft?
2 # Hvor tror forskerne at livet begynte? # i vann # på månen|i skyene|på toppen av fjellene # De eldste sporene er etter små organismer som levde i vann for rundt 3,7 milliarder år siden. # Hva trenger alle celler?
2 # Hva kaller vi en planet som går rundt en **annen** stjerne enn sola? # eksoplanet # dvergplanet|måne|komet # Vi har funnet over 6000 av dem (2025). # «Ekso» betyr utenfor.
2 # Hvorfor er det liv dypt nede i havet der sola ikke når? # Noen lever av stoffer fra varme kilder på havbunnen # Fiskene der nede har egne lommelykter med seg|Det er ikke liv der, bare stein, sand og mørke|Månen lyser helt ned til bunnen om natten # Bakterier bruker stoffer fra de varme kildene som energi, og andre dyr lever av dem. # Kan energi komme fra noe annet enn sola?
2 # Hvilken potte viser best om en plante trenger **lys**, når du sammenligner med potte 1? # potte 2 # potte 3~Her er det vannet som er endret.|potte 4~Her er det varmen som er endret.|alle er like gode # I potte 2 er bare lyset endret. Da er forsøket rettferdig. # Finn potta der bare én ting er endret. # forsokplante
3 # Hva ville skjedd uten gassene som holder på varmen i atmosfæren? # Jorda ville vært omtrent 33 grader kaldere # Jorda ville vært mye varmere hele året|Vi ville fått flere dager med sol|Sola ville sluttet å skinne på oss # I snitt ville det vært omtrent minus 18 grader i stedet for pluss 15. # Hva skjer når du tar av dyna?
3 # Hvem laget det første oksygenet i lufta? # små bakterier i havet som brukte sollys # dinosaurene som pustet ut|vulkanene da de sluttet å spy lava|mennesker som plantet skog # De heter cyanobakterier, og de finnes fortsatt. Oksygen er avfall når de lager sukker. # Hvilke levende ting slipper ut oksygen?
3 # Hvorfor har månen nesten ikke luft, selv om den er like langt fra sola som jorda? # Tyngdekraften er for svak til å holde på gassene # Månen er for ny til å ha rukket å få luft|All lufta har frosset til is på baksiden|Astronautene brukte opp den lille lufta som var der # Gassen har fart og slipper ut i rommet når tyngdekraften er svak. # Hva holder på lufta rundt jorda?
3 # Hva beskytter jorda mot partikler fra sola? # magnetfeltet # skyene|havbunnen|månen # Jorda er som en stor magnet, fordi det er flytende jern i den ytre kjernen. # Det får også kompasset til å peke mot nord.
3 # Hvorfor undersøker forskerne gamle, tørre elveløp på Mars? # Der kan det ha vært flytende vann og kanskje liv # Der kan det ligge gull og edelstener i sanden|Der er det varmest og best å lande på hele Mars|Der kan de finne levende fisk som ligger og sover # Der det har vært vann lenge, kan det finnes spor etter små organismer. # Hva må alt liv ha?
3 # Hvor mye av lufta er oksygen? # omtrent en femdel # omtrent halvparten|nesten alt|omtrent en tusendel # Det er 21 prosent oksygen. Det meste av lufta er nitrogen. # Se på den nest største delen. # luft
4 # To planeter ligger like langt fra stjernen sin, men bare den ene har atmosfære. Hva er mest sannsynlig? # Den uten atmosfære har mye større forskjell på dag og natt # De to planetene har akkurat likt vær hele året|Den uten atmosfære er alltid den varmeste, også om natten|Den med atmosfære har aldri natt, bare lange dager # Uten luft er det ingenting som holder på varmen. På månen er det over 100 grader om dagen og under minus 100 om natten. # Hvordan er det på månen?
4 # Et teleskop finner **oksygen** i lufta på en fjern planet. Hva kan forskerne si? # Det kan være et tegn på liv, men det må undersøkes mer # Det beviser at det bor mennesker på planeten|Det betyr at planeten er like varm som sola vår|Det betyr ingenting, for oksygen finnes overalt # Oksygen kan også dannes på andre måter. Forskere vil ha flere bevis som peker samme vei. # Kan det finnes en annen forklaring?
4 # Hva er sant om månen Europa, som går rundt Jupiter? # Forskere tror det er et hav under isen # Der er det funnet fisk og hvaler|Der er det varmt som i Spania|Den er laget av bare gass # Europa er langt utenfor den beboelige sonen, men Jupiter knar på månen så det blir varmt inni. Derfor er den interessant. # Hva kan ligge under et tykt lag med is?
4 # Sorter rett: Hva er **observasjon**, ikke gjetning? # Romsonder har målt is på Mars # Det bor sikkert noen på Mars|Mars er kjedelig|Marsboere er grønne # Målingen kan andre undersøke på nytt. # Hva kan sjekkes?
4 # Hvorfor kunne planter og dyr leve på land først etter at oksygenet kom i lufta? # Oksygenet laget et ozonlag som stoppet farlig stråling # Plantene og dyrene ble lei av å være i vannet|Alt landet på jorda lå under vann helt til da|Oksygenet gjorde bakken myk nok til å gå på # Vannet beskyttet livet mot stråling. Med ozonlaget ble det trygt på land også. # Hva beskytter oss mot UV-stråling?
4 # Hvor lenge har det vært liv på jorda, hvis hele historien til jorda var **ett døgn**? # fra omtrent fem om morgenen # bare det siste sekundet|bare den siste timen|fra før jorda ble til # De eldste sikre sporene er omtrent 3,7 milliarder år gamle, og jorda er 4,6. Mennesket kom de siste sekundene før midnatt. # Jorda er 4,6 milliarder år, og livet er minst 3,7.
5 # Hvilken stjerne gir en planet **best tid** til å utvikle liv? # en som lyser jevnt i milliarder av år # en som er så stor som mulig og brenner ut fort|en som eksploderer med en gang|en som slår seg av og på # Livet på jorda brukte flere milliarder år på å utvikle seg fra celler til dyr. De største stjernene lever bare i noen millioner år. # Hvor lang tid brukte livet på jorda?
5 # En klasse lager en modell av jorda med en liten kule og en lampe. Hva viser modellen **ikke**? # hvordan atmosfæren holder på varmen # at det er dag på den ene siden|at det er natt på den andre siden|at kula kan snurre # Alle modeller er forenklinger. En god forsker sier hva modellen ikke viser. # Hva mangler rundt kula?
5 # Noen små dyr, som bjørnedyr, kan overleve i verdensrommet en liten stund. Hva kan vi slutte av det? # Liv kan tåle mer enn vi trodde før # Det må bo bjørnedyr på alle planeter|Mennesker kan også puste i rommet|Rommet er et godt sted å bo # De tørker inn og «sover». De kan ikke spise og få unger der ute. # Hva sier forsøket, og hva sier det ikke?
5 # Hvilket argument er **best** for å si at vi må ta vare på jorda? # Det finnes ingen annen klode i nærheten der vi kan bo # Mars er like fin som jorda, men litt lenger unna oss|Jorda er rund og blå og fin å se på fra rommet|Jorda er den aller største planeten som går rundt sola # Selv det kaldeste stedet på jorda er lettere å leve på enn Mars. # Hvor kunne vi ellers dratt?
5 # Hvorfor er det så vanskelig å finne liv rundt andre stjerner? # De er så langt unna at vi bare får veldig svakt lys å undersøke # Det er ikke lov å se på dem uten å spørre først|De gjemmer seg bak månen hver gang teleskopene er klare|Teleskop virker bare om dagen, og da er stjernene borte # Den nærmeste stjernen utenom sola er over fire lysår unna. Et romskip i dag ville brukt titusenvis av år. # Hvor langt er det dit?`,
  P: `1 # Alt liv vi kjenner, trenger vann # Noen dyr trenger ikke vann i det hele tatt
1 # Sola gir jorda lys og varme # Månen gir jorda det meste av varmen
2 # Atmosfæren holder på varmen om natten # Atmosfæren gjør at det blir kaldere på jorda
2 # Venus er varmere enn Merkur # Den planeten som er nærmest sola, er alltid varmest
3 # Det første livet var svært smått # Det første livet var dinosaurer
3 # Oksygenet i lufta er laget av levende organismer # Oksygenet i lufta har alltid vært der
4 # Drivhuseffekten er naturlig og nødvendig for livet # All drivhuseffekt er skadelig og laget av mennesker
4 # Vi vet ikke om det finnes liv andre steder # Det er bevist at det ikke finnes liv andre steder
5 # Det kan finnes flytende vann under isen på noen måner # Flytende vann finnes bare i den beboelige sonen
5 # Ett tegn på liv er ikke nok, forskerne trenger flere # Ett tegn på liv er alltid et bevis`,
  B: `1 # atmosfære # laget av gasser rundt en planet
1 # planet # stor klode som går rundt en stjerne
2 # beboelig sone # området rundt en stjerne der vann kan være flytende
2 # eksoplanet # planet som går rundt en annen stjerne enn sola
3 # drivhuseffekt # at noen gasser holder på varmen
3 # magnetfelt # det som får kompassnåla til å peke mot nord
3 # ozonlag # laget som stopper mye av UV-strålingen
4 # cyanobakterier # små organismer som begynte å lage oksygen
5 # lysår # så langt lyset går på ett år`,
  K: `2 # Slik kom oksygenet. Legg hendelsene i rekkefølge. # Jorda blir til|Vann samler seg i hav|Små organismer lever i havet|Noen av dem slipper ut oksygen|Dyr som puster luft, går på land
3 # Hvem kom først i livets historie? # bakterier|fisk|amfibier|dinosaurer|mennesker
4 # Hvordan leter forskere etter liv rundt andre stjerner? # Et teleskop finner en planet|De regner ut avstanden til stjernen|De undersøker lyset som går gjennom atmosfæren|De ser etter gasser som levende ting lager|Andre forskere kontrollerer målingene`,
  Y: `1 # Jorda har [flytende|bare frosset|ikke noe] vann på overflaten.
2 # På Venus er det for [varmt|kaldt|mørkt], og på Mars er det for [kaldt|varmt|vått].
3 # Jorda holder på lufta med [tyngdekraften|skyene|vinden] sin.
4 # Planter og alger bruker [karbondioksid|oksygen|helium] og slipper ut [oksygen|karbondioksid|sand].
5 # Ozonlaget stopper mye av [UV-strålingen|regnet|vinden] fra sola.`,
  S: [{ n: [1, 5], sp: "Hvor passer det?", k: ["Jorda", "Månen"], t: `0 # vær med vind og regn
0 # oksygen i lufta
0 # hav med flytende vann
0 # skoger og dyr
0 # et tykt lag med luft
0 # fotspor blir vasket bort
1 # nesten ikke luft
1 # himmelen er svart om dagen
1 # over 100 grader om dagen og under minus 100 om natten
1 # fotspor blir liggende i svært lang tid
1 # du veier bare en sjettedel` }],
  X: [[2.2, 1, 5, stedQ], [1.6, 2, 5, sonesimQ], [1.8, 1, 5, planetQ]],
  rask: `Alt liv trenger # vann # sand|snø|måner
Luftlaget rundt jorda # atmosfæren # magmaen|skorpa|månen
Vi puster inn # oksygen # helium|hydrogen|jern
Den varmeste planeten # Venus # Merkur|Mars|jorda
Den røde planeten # Mars # Venus|Saturn|Neptun
Planet, annen stjerne # eksoplanet # måne|komet|dvergplanet
Beskytter mot UV # ozonlaget # månen|havbunnen|vinden
Mest av i lufta # nitrogen # oksygen|helium|vanndamp
Lager oksygen # alger # fisk|sopp|stein
Snitt på jorda # 15 °C # 100 °C|−50 °C|464 °C
Første liv # bakterier # dinosaurer|fugler|fisk
Energi til plantene # sollys # månelys|vind|lyd`
});

/* ============================== GEOLOGI ============================== */
const STEINLISTE = [["granitt", "rosa eller grå med store korn. Den stivnet sakte dypt nede"], ["basalt", "mørk og tett. Den er lava som stivnet fort"], ["larvikitt", "mørk og skinner blått i lyset. Den er Norges nasjonalbergart"], ["pimpstein", "full av luftbobler og så lett at den flyter på vann"], ["sandstein", "laget av sandkorn som er presset sammen lag på lag"], ["kalkstein", "laget av skall fra dyr i havet, ofte med fossiler"], ["konglomerat", "laget av runde småsteiner som er kittet sammen"], ["gneis", "stripete i bølger, og veldig vanlig i Norge"], ["skifer", "lett å dele i tynne plater, som brukes på tak og golv"], ["marmor", "lys med årer. Den var kalkstein før den ble presset og varmet opp"], ["kleberstein", "så myk at vikingene skar gryter av den"]];
const TYPEHVA = { "magmatisk": "er smeltet stein som er blitt kald og hard", "sedimentær": "er løse lag som er presset sammen til stein", "metamorf": "er en eldre bergart som er forandret av trykk og varme" };
const steinQ = (r, n) => {
  const [k, t] = r.av(STEINLISTE), [navn, type] = F.STEINNAVN[k], v = r.hel(1, n < 2 ? 1 : n < 4 ? 2 : 3);
  if (v === 1) return { type: "valg", sp: `Hvilken bergart er dette?\n\n{lilla:«Den er ${t}.»}`, fig: F.stein(k), svar: navn, feil: r.trekk(STEINLISTE.filter(x => x[0] !== k), 3).map(x => x[0]), losning: `Dette er **${navn}**. Den er ${t}. Det er en ${type} bergart.`, hint: "Les ledetråden nøye, og se på fargen og mønsteret." };
  if (v === 2) return { type: "valg", sp: `${stor1(navn)} er ${t}. Hvilken **type** bergart er det?`, fig: F.stein(k), valg: ["magmatisk", "sedimentær", "metamorf"], svar: type, losning: `${stor1(navn)} er **${type}**: Den ${TYPEHVA[type]}.`, hint: { magmatisk: "Har den vært smeltet?", "sedimentær": "Er den laget av løse biter eller skall?", metamorf: "Er den en gammel stein som ble presset og varmet?" }[type] };
  const p = r.av([["kalkstein", "marmor"], ["sandstein", "kvartsitt"], ["leirstein", "skifer"], ["granitt", "gneis"]]); return { type: "valg", sp: `Hva kan **${p[0]}** bli til når den blir presset og varmet opp dypt nede, uten å smelte?`, fig: F.stein(p[0]), svar: p[1], feil: r.trekk(["marmor", "kvartsitt", "skifer", "gneis", "pimpstein", "basalt"].filter(x => x !== p[1] && !(p[0] === "leirstein" && x === "gneis")), 3), losning: { t: `${stor1(p[0])} kan bli til **${p[1]}**. Slik blir metamorfe bergarter til.`, f: F.stein(p[1]) }, hint: { marmor: "Den brukes ofte til statuer.", kvartsitt: "Den er svært hard og har mye kvarts, akkurat som sand.", skifer: "Den kan deles i tynne plater.", gneis: "Den får striper i bølger." }[p[1]] };
};
const platefartQ = (r, n) => {
  const cm = r.hel(2, 9), v = r.hel(n > 3 ? 2 : 1, n < 3 ? 1 : 3), aar = r.av([10, 20, 50, 100]);
  if (v === 1) return { type: "tall", sp: `To jordplater glir fra hverandre med ${cm} cm i året. Hvor langt har de flyttet seg på ${aar} år?`, svar: cm * aar, enhet: "cm", losning: `$${cm}\\cdot ${aar}=${cm * aar}$ cm.${cm * aar >= 100 ? ` Det er ${tall(cm * aar / 100)} meter.` : ""}`, hint: `Gang ${cm} med ${aar}.` };
  if (v === 2) return { type: "tall", sp: `En plate flytter seg ${cm} cm i året. Hvor mange **kilometer** blir det på én million år? (Husk: 1 km er 100 000 cm.)`, svar: cm * 10, enhet: "km", losning: `$${cm}\\cdot 1\\,000\\,000=${tall(cm * 1e6)}$ cm. $${tall(cm * 1e6)}:100\\,000=${cm * 10}$ km. Sakte fart i lang tid gir store avstander.`, hint: "Finn først hvor mange centimeter det blir. Del så på 100 000." };
  const l = r.hel(3, 9) * 10; return { type: "tall", sp: `Det tar omtrent ${l * 100} år å lage ${l} cm med leire på bunnen av en dyp sjø. Hvor mange år tar det å lage **1 cm**?`, svar: 100, enhet: "år", losning: `$${l * 100}:${l}=100$ år. Derfor er tykke lag av sedimentær stein svært gamle.`, hint: "Del antall år på antall centimeter." };
};
/* Lagrekke: hva er eldst */
const LAGF = [["sand", "#e6c887"], ["leire", "#a8a29a"], ["kalk med skjell", "#efe9d6"], ["grus", "#c49a6c"], ["aske", "#6b6a70"], ["leire med planterester", "#7f8a5a"]];
const lagFig = l => F.svg(300, 190, l.map(([t, c], i) => `<rect x="10" y="${12 + i * 42}" width="280" height="42" fill="${c}" stroke="#4a4036" stroke-width="1.5"/>` + F.tx(150, 38 + i * 42, `${String.fromCharCode(65 + i)}: ${t}`, { s: 15, w: 700, farge: ["aske", "leire med planterester"].includes(t) ? "#fff" : "#2b2320" })).join(""));
const lagQ = (r, n) => {
  const l = r.trekk(LAGF, 4), B = ["A", "B", "C", "D"], v = r.hel(1, n < 3 ? 2 : 3);
  if (v === 1) { const eldst = r.sjanse(.5); return { type: "valg", sp: `Tegningen viser lag i en fjellvegg som ikke er snudd eller foldet. Hvilket lag er **${eldst ? "eldst" : "yngst"}**?`, fig: lagFig(l), valg: B, svar: eldst ? "D" : "A", losning: `Lagene ble lagt ett og ett oppå hverandre. Da ligger det eldste **nederst** og det yngste øverst: **${eldst ? "D" : "A"}**.`, hint: "Hva må ha ligget der først?" }; }
  if (v === 2) return { type: "rekke", sp: "Tegningen viser lag i en fjellvegg. I hvilken rekkefølge ble lagene til? Begynn med det **eldste**.", fig: lagFig(l), svar: l.map((x, i) => `${B[i]}: ${x[0]}`).reverse(), losning: "Det nederste laget kom først, og det øverste kom sist.", hint: "Begynn nederst." };
  const i = r.hel(1, 2); return { type: "valg", sp: `Forskerne finner et fossil i lag **${B[i]}**. Hva kan de si om et fossil i lag **${B[i + 1]}**?`, fig: lagFig(l), svar: "Det er eldre", feil: ["Det er yngre", "Det er akkurat like gammelt", "Det kan ikke finnes fossiler der"], losning: `Lag ${B[i + 1]} ligger under lag ${B[i]}. Da er det eldre, og det gjelder også fossilet, så lenge lagene ikke er snudd.`, hint: "Hvilket lag kom først?" };
};
const pangeaQ = (r, n) => { const v = r.sjanse(.5), a = r.av([60, 80, 100]); return { type: "sim", sp: v ? "Dra tilbake i tid til alt landet hang sammen i **ett** stort kontinent. Det var for mer enn 220 millioner år siden." : `Dinosaurene døde ut for 66 millioner år siden. Still inn hvordan kartet så ut omtrent da (mellom 60 og 70).`, sim: "pangea", vis: ["alder"], start: { alder: r.av([0, 10, 20]), navn: "ja" }, maal: { alder: v ? [220, 250] : [60, 70] }, riktige: { alder: v ? 240 : 65, navn: "ja" }, losning: v ? "Det store kontinentet kalles **Pangea**. Siden har platene flyttet kontinentene fra hverandre." : "For 66 millioner år siden hadde Atlanterhavet åpnet seg, men det var smalere enn nå. India var fortsatt en øy.", hint: "Dra glideren mot høyre for å gå bakover i tid." }; };
Object.assign(FIG, { jordlag: () => F.bilde("jordlag", { navn: ["skorpe", "ovre", "ytre", "indre"] }), marmorf: () => F.stein("marmor"), gneisf: () => F.stein("gneis"), pimpf: () => F.stein("pimpstein"), skjelvf: () => F.bilde("jordskjelv", { navn: ["hyposenter", "episenter", "seismograf"] }) });
lag({
  id: "nf6-geologi", kap: "Månen og jorda", navn: "Stein, plater og jordas indre", ikon: "🪨", om: "Hvorfor finnes det havdyr i fjelltopper?",
  forklar: () => [
    { t: "På toppen av verdens høyeste fjell finnes det **fossiler av havdyr**. Hvordan kom de dit? Svaret er at bakken under deg beveger seg, men så sakte at du ikke merker det." },
    { t: "Jorda er bygd i lag, litt som et egg. Ytterst er en tynn **skorpe**. Under den ligger **mantelen**, med stein som er så varm at den flyter seigt. Innerst er **kjernen** av jern og nikkel. Trykk på lagene!", f: F.bilde("jordlag", { utforsk: true }) },
    { t: "Skorpa er delt i store **plater**. De flytter seg noen centimeter i året, omtrent så fort som neglene dine vokser. Når de går fra hverandre, blir det ny havbunn. Når de krasjer, kan det bli høye fjell. Velg hvordan platene går, og trykk på spill.", f: F.sim("plater", { type: "kollisjon" }) },
    { t: "For rundt 250 millioner år siden hang alt landet sammen. Så drev kontinentene fra hverandre. Dra i glideren og se hvordan Afrika og Sør-Amerika passet sammen.", f: F.sim("pangea", { alder: 0 }) },
    { t: "Der platene møtes, er det ofte **vulkaner** og **jordskjelv**. Island ligger midt på en grense der to plater går fra hverandre. Norge ligger langt fra plategrensene, så store jordskjelv er sjeldne her.", f: FIG.skjelvf() },
    { t: "Stein blir også til på nytt hele tiden. **Magmatiske** bergarter er stivnet magma. **Sedimentære** er sand, leire og skall som er presset sammen. **Metamorfe** er stein som er forandret av trykk og varme.", f: rad([[F.stein("granitt"), "granitt: magmatisk"], [F.stein("sandstein"), "sandstein: sedimentær"], [F.stein("gneis"), "gneis: metamorf"]], 110) },
    { t: "En stein kan bli til en annen type, og så en annen igjen. Det kalles **det geologiske kretsløpet**. Trykk rundt i bildet og følg reisen. Den tar millioner av år.", f: F.bilde("bergartskretslop", { utforsk: true }) },
    { t: "Så hvordan havnet havdyrene på fjelltoppen? De døde på en havbunn. Leire og kalk ble til stein. Så krasjet to plater, og havbunnen ble **løftet** til værs.\n\n**Husk:** platene flytter seg, stein går i kretsløp, og lagene forteller historien. Det eldste ligger vanligvis nederst.", f: rad([[F.stein("kalkstein"), "kalkstein med fossiler"]], 150) }
  ],
  I: [{ b: "jordlag", n: [1, 4], sp: "Hvilket lag i jorda har spørsmålstegnet?", d: `1 # skorpe # jordskorpa # er det tynne skallet vi bor på
1 # indre # den indre kjernen # er en fast kule av jern og nikkel innerst
2 # ytre # den ytre kjernen # er flytende metall som lager magnetfeltet
3 # ovre # den øvre mantelen # er varm stein rett under skorpa
3 # nedre # den nedre mantelen # er varm stein under stort trykk, rett utenfor kjernen` }, { b: "bergartskretslop", n: [2, 5], sp: "Hva viser spørsmålstegnet i kretsløpet?", d: `2 # magma # magma # er stein som har smeltet dypt nede
2 # sediment # løse lag # er sand og leire som har sunket til bunns
3 # magmatisk # magmatisk bergart # er lava eller magma som er blitt kald
3 # sedimentaer # sedimentær bergart # er lag som er presset sammen til stein
4 # metamorf # metamorf bergart # er stein som er forandret av trykk og varme
4 # transport # transport i elva # flytter grus og leire mot havet` }, { b: "fossilisering", n: [2, 4], sp: "Hva skjer ved spørsmålstegnet?", d: `2 # dor # dyret dør # er det første som skjer
2 # finnes # fossilet blir funnet # er det siste som skjer
3 # dekkes # kroppen blir dekket av leire # hindrer at beina blir spist eller vasket bort
3 # stein # beina blir til stein # skjer når mineraler fra vannet fyller dem` }],
  Q: `1 # Hvilket lag av jorda bor vi på? # skorpa # mantelen|den ytre kjernen|den indre kjernen # Skorpa er det tynne skallet ytterst. # Se øverst på tegningen. # jordlag
1 # Hva er **magma**? # smeltet stein nede i jorda # kaldt vann under bakken|frossen lava|en type sand # Når magma kommer opp på overflaten, kalles det lava. # Hva kommer ut av en vulkan?
1 # Hva er et **fossil**? # spor etter liv som levde for svært lenge siden # en stein som er formet som et dyr av en kunstner|et dyr som lever i en hule|en ny type stein # Det kan være bein, skall, blad eller fotspor som er bevart i stein. # Tenk på dinosaurer på museum.
1 # Hvor fort flytter jordplatene seg? # noen centimeter i året # noen meter om dagen|så fort som en bil|de står helt stille # Omtrent som neglene dine vokser. # Det går så sakte at du ikke merker det.
1 # Hvilken stein er så lett at den flyter på vann? # pimpstein # granitt|gneis|marmor # Den er lavaskum full av luftbobler. # Den er full av hull. # pimpf
1 # Hva heter instrumentet som måler jordskjelv? # seismograf # termometer|mikroskop|kompass # Den tegner rystelsene som bølger. # Se på bildet. # skjelvf
2 # To plater går fra hverandre midt i Atlanterhavet. Hva skjer der? # Magma stiger opp og blir til ny havbunn # Vannet i havet renner ned i jorda og blir borte|Det bygger seg opp et høyt fjell av sand|All havbunnen blir borte for godt # Derfor blir Atlanterhavet noen centimeter bredere hvert år. # Hva fyller sprekken?
2 # Hvordan blir **sandstein** til? # Sandlag blir presset sammen til stein # Sand smelter i sola og blir til stein|Lava faller i havet og blir til sand|Sand blir spist og presset av små marker # Vekten av nye lag presser, og stoffer i vannet limer kornene sammen. # Hva ligger oppå sanden etter lang tid?
2 # Hvorfor er det mange vulkaner og jordskjelv på Island? # Island ligger på grensa mellom to plater # Island ligger nærmere Nordpolen enn vi gjør|Det finnes for mange varme kilder der|Island har mange høye og bratte fjell # Platene glir fra hverandre, og magma kan komme opp. # Hvor er det ofte vulkaner?
2 # Et fossil av en blekksprut blir funnet høyt oppe i et fjell. Hva er beste forklaring? # Fjellet var havbunn en gang og er løftet opp # Blekkspruten klatret opp på land for å lete etter mat|En fugl mistet den der i går|Havet sto så høyt som fjellet i forrige uke # Jordplatene kan løfte havbunnen til fjell i løpet av millioner av år. # Hvor lever blekkspruter?
2 # Hvilken bergart er **metamorf**? # gneis # basalt|sandstein|konglomerat # Gneis har vært en annen bergart som ble presset og varmet opp. Du ser det på stripene. # Hvilken er forandret av trykk og varme?
2 # Hvilke deler av jorda er laget mest av **jern**? # indre kjerne|ytre kjerne # skorpa|mantelen # Kjernen består av jern og litt nikkel. # Det er innerst. # jordlag
2 # Hvilken bergart er vanligst å se i fjellet i Norge, med bølgete striper? # gneis # pimpstein|kalkstein|kleberstein # Mye av Norge er laget av svært gamle bergarter som er presset og foldet. # Se på mønsteret. # gneisf
3 # Hvorfor har **granitt** store korn mens **basalt** har små? # Granitt stivnet sakte dypt nede, og basalt stivnet fort # Granitt er laget av grov sand|Basalt er mye yngre enn all granitt|Granitt er malt med prikker # Når magma stivner sakte, får krystallene tid til å vokse. # Hva skjer når krystaller får god tid?
3 # Hva er bevis for at Afrika og Sør-Amerika har hengt sammen? # Like fossiler og bergarter på begge sider av havet # Folk snakker mange av de samme språkene der|Begge har varmt vær hele året igjennom|Det går en bro av sand mellom dem # Kysten passer dessuten sammen som puslebrikker. Alfred Wegener la fram ideen i 1912. # Hva kan ligge i steinene på begge sider?
3 # Hva er rett rekkefølge når en stein blir til sand og så til stein igjen? # forvitring, transport, avsetning, sammenpressing # sammenpressing, forvitring, transport, avsetning|transport, smelting, forvitring, avsetning|avsetning, transport, forvitring, smelting # Først blir steinen brutt i biter, så fører elva dem med seg, så legger de seg i lag, og til slutt blir de presset sammen. # Hva må skje før elva kan ta med seg bitene?
3 # Hvorfor finnes det sjelden store jordskjelv i Norge? # Norge ligger langt fra plategrensene # Det er for kaldt i Norge|Norge har ikke fjell|Fjellene holder platene på plass # Det finnes små jordskjelv i Norge også, men de fleste er for svake til at vi merker dem. # Hvor er jordskjelvene oftest?
3 # Hva er forskjellen på **magma** og **lava**? # Magma er nede i jorda, og lava er kommet ut # Magma er kald, og lava er varm|Magma er rød, og lava er grønn|Det er to navn på akkurat det samme stedet # Det er samme stoff, men det får nytt navn når det når overflaten. # Hvor er stoffet?
3 # Hvor i jorda er den ytre kjernen? # mellom mantelen og den indre kjernen # rett under skorpa og over mantelen|helt innerst, i midten av jorda|utenfor atmosfæren, ute i rommet # Den er flytende, og strømmene der lager magnetfeltet. # Se på tegningen. # jordlag
4 # Himalaya vokser fortsatt noen millimeter i året. Hvorfor? # India presser seg fortsatt mot resten av Asia # Det snør mye på toppene hvert år|Fjellklatrere bygger varder på dem|Steinene i fjellet vokser som planter # Samtidig sliter frost, vann og is på fjellene. Det er en kamp mellom det som løfter, og det som sliter ned. # Hvilke plater møtes der?
4 # Forskere kan ikke grave til jordas kjerne. Hvordan vet de likevel hva som er der? # De måler hvordan bølger fra jordskjelv går gjennom jorda # De har sendt en robot ned gjennom en vulkan og tatt bilder|De har sett ned dit med en kraftig kikkert fra rommet|De gjetter uten å måle noe som helst # Bølgene går med ulik fart i ulike lag, og noen går ikke gjennom flytende stoff. Det var slik Inge Lehmann fant den indre kjernen i 1936. # Hva går tvers gjennom hele jorda?
4 # Hvorfor finner vi nesten aldri fossiler i **granitt**? # Granitt har vært smeltet, så rester av liv er borte # Granitt er for ny til at det kan finnes noe liv i den|Dyr liker ikke granitt, så de holder seg unna den|Granitt er så myk at fossilene blir borte # Fossiler finnes mest i sedimentære bergarter som leirstein og kalkstein. # Hva skjer med et skall i smeltet stein?
4 # Hva er mest sannsynlig der **to plater glir forbi hverandre** på siden? # Det kan bli kraftige jordskjelv når de plutselig løsner # Det blir alltid en ny og høy fjellkjede mellom dem|Havet tørker helt ut, og bunnen blir til en ørken|Det blir ny havbunn i midten, og havet blir bredere # Platene henger seg fast, spenningen øker, og så rykker de til. Et eksempel er San Andreas-forkastningen i California. # Hva skjer når noe henger seg fast og så slipper?
4 # Marmor og kalkstein bruser begge når de får litt syre på seg. Hva kan det bety? # De er laget av det samme stoffet # De har kommet fra samme butikk|De er like harde|De er begge magmatiske # Begge er laget av kalk. Marmor er kalkstein som ble presset og varmet opp. # Hva kan like reaksjoner bety?
5 # Atlanterhavet er omtrent 5000 km bredt. Det blir 2,5 cm bredere i året. Omtrent hvor lenge har det vokst, hvis farten har vært lik? # omtrent 200 millioner år # omtrent 200 år|omtrent 2000 år|omtrent 2 milliarder år # 5000 km er 500 000 000 cm. Delt på 2,5 blir det 200 000 000 år. Det passer godt med alderen på den eldste havbunnen der. # Gjør først kilometer om til centimeter.
5 # Den eldste havbunnen er omtrent 200 millioner år, men den eldste steinen på land er rundt 4000 millioner år. Hvorfor? # Havbunnen blir laget og dras ned i jorda igjen hele tiden # Havbunnen blir vasket ren av store bølger hver høst|Det fantes ikke hav på jorda før for 200 millioner år siden|Stein som ligger under vann, blir aldri gammel # Der en havplate møter land, synker den ned i mantelen igjen. # Hva skjer med havbunnen når plater møtes?
5 # I en fjellvegg ligger et eldre lag **oppå** et yngre. Hva er en god forklaring? # Lagene er foldet eller skjøvet oppå hverandre av plater # Det gamle laget var lettere enn lufta og steg opp|Regelen om lag gjelder bare i Norge og Sverige|Noen har gravd der og lagt lagene feil tilbake # Når plater krasjer, kan store flak med stein bli skjøvet over andre. Slike flak finnes i fjellene i Norge. # Hva kan store krefter gjøre med lagene?
5 # Hva er den **viktigste** grunnen til at mange forskere først ikke trodde på Wegener? # Han kunne ikke forklare hva som flyttet kontinentene # Han hadde ikke funnet noen fossiler som var like hverandre|Kysten av Afrika og Sør-Amerika passet ikke sammen|Han hadde aldri sett et ordentlig kart over verden # Han hadde gode bevis, men ikke en forklaring på kraften. På 1960-tallet fant forskere ut hvordan havbunnen sprer seg, og da ble ideen godtatt. # Hva manglet i ideen hans?
5 # Hva er riktig om det geologiske kretsløpet? # En bergart kan ta flere ulike veier og hoppe over noen trinn # Alle steiner går alltid gjennom alle trinn i samme rekkefølge|Kretsløpet er ferdig nå|Kretsløpet tar omtrent ett år # En metamorf bergart kan for eksempel forvitre med en gang den kommer til overflaten, uten å smelte først. # Må en stein alltid smelte?`,
  P: `1 # Bakken vi står på, beveger seg sakte # Bakken vi står på, har alltid ligget på samme sted
1 # Det finnes flytende metall inni jorda # Jorda er hul inni
2 # Sedimentære bergarter kan ha fossiler # Alle bergarter har like mange fossiler
2 # Marmor var kalkstein en gang # Marmor var is en gang
3 # Det nederste laget er vanligvis det eldste # Det øverste laget er vanligvis det eldste
3 # Mantelen er fast, men flyter svært sakte # Mantelen er et hav av rennende lava
4 # Stein blir til på nytt også i dag # All stein på jorda ble til samtidig
4 # Høye fjell kan ha vært havbunn # Fjell har alltid vært fjell
5 # Wegener hadde gode bevis, men manglet en forklaring på kraften # Wegener hadde ingen bevis, bare flaks
5 # En metamorf bergart har ikke vært smeltet i forandringen # En metamorf bergart er alltid stivnet lava`,
  B: `1 # vulkan # sted der magma kommer ut på overflaten
1 # fossil # rester eller spor av liv som er bevart i stein
2 # jordskorpe # det tynne, ytterste laget av stein
2 # lava # smeltet stein som er kommet ut på overflaten
2 # jordskjelv # rystelser når stein i dypet plutselig flytter seg
3 # magmatisk # bergart av stein som var smeltet
3 # sedimentær # bergart av lag som er presset sammen
3 # metamorf # bergart som er forandret av trykk og varme
4 # platetektonikk # læren om hvordan jordplatene beveger seg
4 # forvitring # at stein blir brutt ned til mindre biter`,
  K: `1 # Slik blir et fossil til. # Et dyr dør og synker til bunnen|Leire dekker kroppen|Leira og beina blir til stein|Landet løftes opp|En forsker finner fossilet
2 # Slik blir sandstein til. # Fjellet blir brutt ned til sand|Elva fører sanden til havet|Sanden legger seg i lag|Nye lag presser på|Sanden blir til hard stein
3 # Legg jordas lag i rekkefølge fra ytterst til innerst. # skorpe|øvre mantel|nedre mantel|ytre kjerne|indre kjerne
4 # Fra granitt til gneis til sand. # Magma stivner sakte til granitt|Granitten blir presset og varmet til gneis|Gneisen løftes opp til overflaten|Frost og vann bryter den i biter|Bitene blir til sand i en elv`,
  Y: `1 # Smeltet stein nede i jorda heter [magma|lava|leire].
2 # Jorda har en kjerne av mest [jern|sand|vann].
3 # Granitt er en [magmatisk|sedimentær|metamorf] bergart, og sandstein er [sedimentær|magmatisk|metamorf].
4 # Når to plater går fra hverandre under havet, blir det laget ny [havbunn|sandstrand|innsjø].
5 # Marmor er kalkstein som er forandret av [trykk og varme|vind og regn|is og snø].`,
  S: [{ n: [2, 5], sp: "Hvilken type bergart er det?", k: ["Magmatisk", "Sedimentær", "Metamorf"], antall: 6, t: `0 # granitt, stivnet sakte i dypet
0 # basalt, stivnet lava
0 # pimpstein, lava med bobler
0 # larvikitt, stivnet i dypet
1 # sandstein, sand i lag
1 # kalkstein, skall fra havdyr
1 # leirstein, sammenpresset leire
1 # konglomerat, runde steiner kittet sammen
2 # gneis, presset og stripete
2 # marmor, varmet og presset kalkstein
2 # skifer, presset leirstein
2 # kvartsitt, varmet og presset sandstein` }],
  X: [[2.6, 1, 5, steinQ], [1.6, 2, 5, platefartQ], [2, 1, 5, lagQ], [.9, 2, 5, pangeaQ]],
  rask: `Smeltet stein i dypet # magma # lava|leire|kalk
Laget vi bor på # skorpa # mantelen|kjernen|lufta
Innerst i jorda # kjernen # skorpa|mantelen|havet
Bergart av sandkorn # sandstein # granitt|basalt|gneis
Bergart av lava # basalt # marmor|skifer|kalkstein
Presset kalkstein # marmor # basalt|granitt|sandstein
Flyter på vann # pimpstein # gneis|granitt|marmor
Deles i tynne plater # skifer # granitt|basalt|pimpstein
Spor av liv i stein # fossil # magma|krater|morene
Måler jordskjelv # seismograf # kompass|termometer|vekt
Eldste lag er oftest # nederst # øverst|i midten|på siden
Ett stort kontinent # Pangea # Europa|Arktis|Asia`
});

/* ============================== LANDSKAP ============================== */
const FORMER = [["en U-dal", "en isbre", "Isen er bred og tung og graver både i bunnen og på sidene."], ["en V-dal", "en elv", "Elva graver nedover der den renner, og sidene raser ut."], ["en fjord", "en isbre, og så kom havet", "Breen gravde under havnivå. Da isen smeltet, rant havet inn."], ["et delta", "en elv som møter hav eller innsjø", "Vannet stopper nesten opp, og sand og leire synker."], ["en endemorene", "en isbre", "Breen skjøv stein og grus foran seg, og haugen ble liggende."], ["ei dryppsteinsgrotte", "surt regnvann i kalkstein", "Vannet løser opp kalken og legger den igjen dråpe for dråpe."], ["ei sanddyne", "vinden", "Vinden flytter tørr sand og slipper den der farten går ned."], ["en kjeglevulkan", "lava og aske i mange utbrudd", "Hvert utbrudd legger på et nytt lag."], ["skuringsstriper i fjellet", "stein frosset fast i en isbre", "Steinene skraper som sandpapir mot fjellet."]];
const formQ = (r, n) => { const x = r.av(n < 3 ? FORMER.slice(0, 7) : FORMER), u = new Set([x[1]]), f = []; for (const y of r.bland(FORMER)) if (!u.has(y[1]) && !(x[1].includes("isbre") && y[1].includes("isbre")) && !(x[1].includes("elv") && y[1].includes("elv"))) { u.add(y[1]); f.push(y[1]); } return r.sjanse(.55) ? { type: "valg", sp: `Hva har laget **${x[0]}**?`, svar: x[1], feil: f.slice(0, 3), losning: `${x[2]}`, hint: "Tenk på hvem som kan grave, flytte eller legge fra seg stein og sand." } : { type: "valg", sp: `Hva slags landskap er det?\n\n{lilla:«${x[2]}»}`, svar: x[0], feil: r.bland(FORMER.filter(y => y[1] !== x[1] && !(x[1].includes("isbre") && y[1].includes("isbre")) && !(x[1].includes("elv") && y[1].includes("elv")))).slice(0, 3).map(y => y[0]), losning: `Det er **${x[0]}**, laget av ${x[1]}.`, hint: "Hvem arbeider her: is, vann, vind eller lava?" }; };
const breQ = (r, n) => {
  const v = r.hel(n > 3 ? 3 : 1, n < 3 ? 2 : 4);
  if (v === 1) { const cm = r.hel(5, 40), d = r.av([5, 10, 20, 30]); return { type: "tall", sp: `En isbre glir ${cm} cm i døgnet. Hvor langt glir den på ${d} døgn?`, svar: cm * d, enhet: "cm", losning: `$${cm}\\cdot ${d}=${cm * d}$ cm${cm * d >= 100 ? `, altså ${tall(cm * d / 100)} m` : ""}.`, hint: `Gang ${cm} med ${d}.` }; }
  if (v === 2) { const a = r.hel(1900, 1990), m0 = r.hel(30, 60) * 10, m1 = r.hel(5, 28) * 10; return { type: "tall", sp: `Et skilt viser hvor brefronten var i ${a}. Da sto den ${m1} m fra en bestemt stein. I 2020 måler elevene ${m0 + m1} m fra steinen. Hvor mye har breen **trukket seg tilbake**?`, svar: m0, enhet: "m", losning: `$${m0 + m1}-${m1}=${m0}$ m. Mange breer i Norge er blitt kortere de siste tiårene fordi det er blitt varmere.`, hint: "Finn forskjellen på de to målingene." }; }
  if (v === 3) { const mm = r.hel(2, 9), a = r.av([1000, 2000, 5000]); return { type: "tall", sp: `En elv graver ${mm} mm dypere hvert år. Hvor mange **meter** blir det på ${tall(a)} år?`, svar: mm * a / 1000, enhet: "m", hvis: { [mm * a]: "Det er millimeter. Gjør om til meter." }, losning: `$${mm}\\cdot ${a}=${tall(mm * a)}$ mm. Det er $${tall(mm * a)}:1000=${mm * a / 1000}$ m.`, hint: "Regn ut i millimeter først. Det er 1000 mm i en meter." }; }
  const mm = r.hel(3, 9), a = r.av([1000, 2000, 5000, 10000]); return { type: "tall", sp: `Landet hever seg fortsatt etter istiden. Et sted går det ${mm} mm i året. Hvor mange **meter** har landet steget på ${tall(a)} år, hvis farten er den samme?`, svar: mm * a / 1000, enhet: "m", hvis: { [mm * a]: "Det er millimeter. Gjør om til meter." }, losning: `$${mm}\\cdot ${a}=${tall(mm * a)}$ mm, altså ${tall(mm * a / 1000)} m. Isen var så tung at den presset landet ned. Derfor kan vi finne gamle strender og skjell langt inne på land.`, hint: "Regn ut i millimeter, og del på 1000." };
};
const kartprofil = (h, navn) => { const mx = Math.max(...h), P = h.map((y, i) => `${20 + i * 260 / (h.length - 1)},${150 - y / mx * 115}`); return F.svg(300, 180, `<polygon points="20,160 ${P.join(" ")} 280,160" fill="#9aa88c" stroke="#4f5a44" stroke-width="2" stroke-linejoin="round"/>` + (navn ? F.tx(150, 176, navn, { s: 13, w: 700 }) : "")); };
const profilQ = (r, n) => { const u = r.sjanse(.5), h = u ? [100, 92, 40 + r.hel(-4, 4), 10, 8, 8, 10, 42 + r.hel(-4, 4), 95, 100] : [100, 88, 70, 48 + r.hel(-4, 4), 26, 6, 25, 47 + r.hel(-4, 4), 72, 90, 100]; return { type: "valg", sp: "Tegningen viser en dal sett fra enden, som om noen hadde skåret gjennom den. Hva har mest sannsynlig formet dalen?", fig: kartprofil(h), valg: r.bland(["en isbre", "en elv", "vinden"]), svar: u ? "en isbre" : "en elv", losning: { t: u ? "Dalen har **flat bunn** og bratte sider, som en U. Slik blir den når en isbre har fylt den." : "Dalen er smal i bunnen, som en V. Slik blir den når en elv graver seg nedover.", f: F.bilde("udal", { navn: ["vdal", "u"] }) }, hint: "Ligner dalen mest på bokstaven U eller V?" }; };
Object.assign(FIG, { brebilde: () => F.bilde("bre", { navn: ["front", "morene", "elv"] }), udalb: () => F.bilde("udal", { navn: ["vdal", "is", "u"] }), elvb: () => F.bilde("elv", { navn: ["foss", "sving", "delta"] }), skredb: () => F.bilde("skred", {}), frostb: () => F.bilde("forvitring", { navn: ["frost"] }) });
lag({
  id: "nf6-landskap", kap: "Månen og jorda", navn: "Slik blir landskapet til", ikon: "🏔️", om: "Is, vann, vind og ild som former fjell, daler og fjorder.",
  forklar: () => [
    { t: "Hvem gravde ut Geirangerfjorden? Ikke en gravemaskin, men **is**. I istiden lå det et enormt teppe av is over Norge, to til tre kilometer tykt der det var tykkest. I dette oppdraget lærer du å lese landskapet og finne ut hvem som har formet det." },
    { t: "Noen krefter **bygger opp**: plater som krasjer, og vulkaner. Andre krefter **sliter ned**: frost, vann, is og vind. Først blir steinen brutt i biter. Det heter **forvitring**. Når bitene også blir flyttet, heter det **erosjon**. Trykk og se hvordan stein kan sprekke.", f: F.bilde("forvitring", { utforsk: true }) },
    { t: "En **isbre** er snø som er presset sammen til is, og som siger nedover av sin egen vekt. Steiner som er frosset fast i isen, sliper fjellet. Foran breen blir det liggende en haug av grus og stein, en **morene**.", f: F.bilde("bre", { utforsk: true }) },
    { t: "En elv graver en smal **V-dal**. Men når en bre fyller dalen, sliper den både bunnen og sidene. Da blir det en bred **U-dal**. Når isen smelter og havet kommer inn, får vi en **fjord**.", f: FIG.udalb() },
    { t: "Elver former landskapet hver dag. De graver der vannet går fort, og legger fra seg sand og leire der det går sakte. Der elva møter havet, vokser det fram et **delta**. Følg elva fra kilde til hav.", f: F.bilde("elv", { utforsk: true }) },
    { t: "**Vulkaner** bygger nytt land med lava og aske. Øya Surtsey ved Island dukket opp av havet i 1963! Norge har også en aktiv vulkan: **Beerenberg** på Jan Mayen.", f: F.bilde("vulkan", { navn: ["krater", "lava", "kanal", "magma"] }) },
    { t: "Noen forandringer går fort. **Skred** kan komme etter mye regn eller snø. Gå aldri i eller under bratte fjellsider med mye snø uten kyndige voksne, og følg varslene på varsom.no.", f: FIG.skredb() },
    { t: "**Husk:** Platene og vulkanene bygger opp, og vær, vann og is sliter ned. U-dal og fjord er spor etter isbreer, V-dal og delta er spor etter elver. De fleste forandringene tar svært lang tid." }
  ],
  I: [{ b: "bre", n: [1, 4], sp: "Hva heter det spørsmålstegnet peker på?", d: `1 # sprekk # bresprekken # kan være skjult av snø og er farlig å falle i
1 # elv # breelva # får vann fra is som smelter
2 # front # brefronten # er stedet der breen slutter
2 # morene # endemorenen # er en haug av stein og grus som breen har skjøvet foran seg
3 # bunn # slipingen under breen # lager skuringsstriper i fjellet
3 # sno # snøen øverst # blir presset sammen til is` }, { b: "vulkan", n: [1, 4], sp: "Hvilken del av vulkanen har spørsmålstegnet?", d: `1 # aske # askeskyen # kan stige mange kilometer opp og stoppe flytrafikken
1 # lava # lavaen # er smeltet stein som er kommet ut
2 # krater # krateret # er åpningen på toppen
2 # magma # magmakammeret # er et rom med smeltet stein langt nede
3 # kanal # hovedkanalen # er røret magmaen stiger opp gjennom
3 # bomber # den vulkanske bomben # er lava som stivner i lufta` }, { b: "elv", n: [2, 5], sp: "Hva heter det spørsmålstegnet peker på?", d: `2 # kilde # kilden # er stedet der elva starter
2 # delta # deltaet # er nytt land av sand og leire
3 # sving # elvesvingen # blir gravd ut på yttersiden og fylt på innersiden
3 # side # sideelva # renner ut i en større elv
4 # kroksjo # kroksjøen # er en gammel sving som er kuttet av` }, { b: "fjord", n: [2, 5], sp: "Hva heter det spørsmålstegnet peker på?", d: `2 # vann # saltvannet # kom inn da isen smeltet
3 # heng # den hengende dalen # ble gravd av en liten bre og har en foss på kanten
3 # bunn # den U-formede bunnen # ble gravd langt under havnivå
4 # leire # leira og sanden # kommer med elvene og legger seg nederst` }],
  Q: `1 # Hva har laget de norske fjordene? # isbreer som gravde ut dalene # store gravemaskiner|vind som blåste bort fjellet|hvaler som svømte inn # Da isen smeltet for rundt 10 000 år siden, rant havet inn i dalene. # Hva dekket Norge i istiden?
1 # Hva er **erosjon**? # at stein, sand og jord blir ført bort # at nye planter vokser opp|at regnet stopper|at fjell vokser # Vann, is og vind kan flytte løse biter over lange avstander. # Hva gjør elva med sand og grus?
1 # Hvor finner du et **delta**? # der elva renner ut i en innsjø eller i havet # på toppen av et høyt fjell med snø|midt inne i en stor isbre|nede i krateret på en vulkan # Vannet mister fart, og sand og leire synker. # Se nederst i elva. # elvb
1 # Hva skjer med en sprekk i steinen når vann fryser i den? # Sprekken blir større fordi isen tar mer plass # Sprekken blir mindre fordi isen limer den igjen|Steinen smelter og blir til vann|Ingenting, for is og vann er det samme # Det kalles frostsprengning, og det er vanlig i norske fjell. # Hva skjer med en full flaske i fryseren? # frostb
1 # Hvilken vulkan ligger i **Norge**? # Beerenberg på Jan Mayen # Vesuv|Etna|Fuji # Vesuv og Etna er i Italia, og Fuji er i Japan. Beerenberg hadde sist utbrudd i 1985. # Den ligger på en øy langt nord.
1 # Hva heter haugen av stein og grus foran en isbre? # morene # delta|krater|dyne # Den viser hvor langt breen gikk på det lengste. # Det finnes på bildet. # brebilde
2 # Hvordan ser dalen ut når det er en **isbre** som har formet den? # bred med flat bunn, som en U # smal og spiss i bunnen, som en V|flat som et bord|rund som en ball # Breen graver både nedover og ut til sidene. # Se på tegningen. # udalb
2 # Hvor i en elvesving graver elva mest? # i yttersvingen # i innersvingen~Der går vannet sakte og legger fra seg sand.|like mye overalt|på bunnen av havet # Vannet går fortest ytterst. Derfor flytter svingen seg litt hvert år. # Hvor går vannet fortest?
2 # Hvorfor er vannet i breelver ofte grønt eller grått? # Det er fullt av fint steinstøv # Det er mye alger som vokser i isen|Himmelen speiler seg i vannet der|Noen har sluppet fargestoff i elva # Breen sliper fjellet til mel. Støvet holder seg svevende i vannet. # Hva lager breen når den sliper?
2 # Hvor er det farligst å bygge hus? # under en bratt fjellside med mye snø # på flat, fast mark|på en lav ås av fjell|langt fra elver og fjellsider # I Norge finnes det kart som viser hvor det er fare for skred og flom. # Hva kan skje i bratte fjellsider?
2 # Hvilke krefter **sliter ned** fjell? # frost|rennende vann|isbreer # vulkaner|plater som krasjer # Vulkaner og plater bygger opp land. # Hvilke tar bort stein?
2 # Hva kan trær med røtter gjøre i en bratt skråning? # holde jorda på plass # gjøre jorda glatt|få regnet til å stoppe|dytte fjellet oppover # Røttene binder jorda. Hogger man alle trærne, øker faren for jordskred og snøskred. # Hva holder røttene fast i?
3 # Øverst i en elv er steinene kantete. Langt nede er de runde. Hvorfor? # De har slått mot hverandre og er blitt slipt på veien # Runde steiner er yngre enn de kantete steinene er|Elva velger ut de runde steinene og lar de andre ligge|Sola har smeltet bort alle de skarpe kantene # Jo lenger steinen har reist, jo rundere er den som regel. # Hva skjer når steiner ruller sammen lenge?
3 # Hvorfor finnes det skjell og gamle strender over 100 meter over havet i Norge? # Landet lå lavere fordi isen presset det ned # Havet var varmere og derfor høyere i fjellet|Fugler har båret dem opp|Det bodde skjell på land før # Da isen smeltet, begynte landet å heve seg. Det gjør det fortsatt, noen millimeter i året. # Hva skjer med en pute når du reiser deg?
3 # Det finnes store, løse steinblokker oppå fjellet som er en helt annen bergart enn fjellet under. Hvordan kom de dit? # En isbre har båret dem med seg # De falt ned fra månen|De har vokst der|Elva løftet dem opp på toppen # De kalles flyttblokker. Når isen smeltet, ble de liggende. # Hva kan bære noe så tungt?
3 # Hvor går brefronten når det smelter **mer** is nederst enn det kommer ny? # oppover, så breen blir kortere # nedover, så breen blir lengre|den står helt stille|den hopper fram og tilbake # Mange av breene i Norge er blitt kortere. Varmere somre er hovedgrunnen. # Vokser breen eller krymper den?
3 # Hvorfor er **kvikkleire** farlig? # Den kan plutselig bli flytende, også der bakken er nesten flat # Den er giftig å ta på, så alle må bruke hansker og briller|Den er like varm som lava når det er sommer|Den blir så hard at ingen kan grave eller bygge i den # Leira ble til i saltvann. Når saltet er vasket ut, kan den bli flytende hvis den forstyrres. Derfor undersøker fagfolk grunnen før de bygger. # Hva ble leira laget i?
3 # Et område får nye huler og drypp i taket. Hvilken bergart er det mest sannsynlig? # kalkstein # granitt|basalt|gneis # Litt surt regnvann løser opp kalk. Mange norske grotter, som Grønligrotta i Rana, er i marmor. Den er også laget av kalk. # Hvilken stein løses opp av litt surt vann?
4 # Hva er sant om **fjellene** i Norge? # De ble bygd opp for lenge siden og er slitt ned og løftet på nytt # De har vært akkurat like høye og spisse i all tid siden jorda ble til|De ble laget av vulkaner som hadde utbrudd for noen hundre år siden|De vokser litt hver vinter fordi det legger seg snø på toppene # En fjellkjede ble til for over 400 millioner år siden da kontinenter krasjet. Siden er den blitt slitt ned, og landet er løftet igjen. # Hva gjør krefter som bygger opp, og krefter som sliter ned?
4 # Hvorfor er Sognefjorden dypere **inne i fjorden** enn ytterst mot havet? # Isen var tykkest og gravde mest lenger inne # Bølgene har gravd mest innerst i fjorden|Det er flere fisker og hvaler inne i fjorden|Regnet er tyngst innerst og graver mest der # Ytterst spredte isen seg ut og ble tynnere, og der er det en terskel. Fjorden er omtrent 1300 m på det dypeste. # Hvor hadde isen mest kraft?
4 # Et sted finner du en U-dal der det renner en liten elv. Hva kan du si om historien? # Først var det en isbre der, og elva kom etterpå # Elva laget hele dalen helt alene for lenge siden|Dalen er gravd ut av mennesker med maskiner|Det har aldri vært is der, for elva hindret det # En liten elv kan ikke lage så bred en dal. Formen avslører breen. # Hvem lager U-form?
4 # En bre glir 20 cm i døgnet. Hvorfor flytter ikke brefronten seg 20 cm fram hver dag? # Isen smelter i fronten mens den glir # Breen glir bakover om natten|Isen er for kald til å flytte seg|Målingene er alltid feil # Fronten står stille når det smelter like mye som det kommer ny is. # Hva skjer med isen nederst?
4 # Hvilken forandring går **fortest**? # et steinskred # at en dal blir gravd ut|at et fjell blir løftet|at landet hever seg # Et skred tar sekunder eller minutter. De andre tar tusener eller millioner av år. # Tenk på sekunder eller tusener av år.
5 # Elevene heller vann over en sandhaug i en kasse. Hva kan modellen vise, og hva kan den **ikke** vise? # Den viser hvordan vann graver, men ikke hvor lang tid det tar i fast fjell # Den viser nøyaktig hvor mange år det tok å lage en ekte dal i fast fjell|Den viser hvordan isbreer smelter, men ikke hvordan vann renner|Den viser ingenting som er nyttig for forskere, bare rot i en kasse # Sand er løs. Fast fjell tar tusener av år å grave i. # Hva er annerledes med sand og fjell?
5 # I en dal er det tre morener etter hverandre. Hva forteller det? # Breen stoppet eller vokste litt flere ganger mens den trakk seg tilbake # Det var tre elver der på en gang, og de møttes i midten|Noen har bygd tre voller for å holde dyrene på plass i dalen|Breen gikk tre ganger så fort som alle andre breer på den tiden # Hver morene viser et sted der brefronten sto en stund. Den ytterste er eldst. # Hva lager en morene?
5 # Bygda vil sikre et hus mot flom. Hvilket tiltak bruker **naturen**? # La elva få igjen en slette der vannet kan spre seg # Lage elva smalere og rettere med høye vegger av betong|Fjerne alle trærne og buskene som vokser langs elva|Legge asfalt på jordene så vannet renner fort bort # Når vannet får plass til å spre seg, blir farten og høyden mindre. # Hva skjer når mye vann får liten plass?
5 # Hvorfor kan et vulkanutbrudd være **bra** for jorda på lang sikt? # Asken gir næringsrik jord # Lavaen kjøler ned bakken|Asken renser lufta|Det skjer aldri noe farlig # Derfor bor mange mennesker nær vulkaner, selv om det er en risiko. # Hva vokser godt i vulkansk jord?
5 # Et V-formet juv er 300 m dypt. Elva graver 3 mm i året. Hvor lenge har det tatt, hvis farten har vært lik? # omtrent 100 000 år # omtrent 100 år|omtrent 900 år|omtrent 10 millioner år # 300 m er 300 000 mm. $300\\,000:3=100\\,000$ år. # Gjør først om til millimeter.`,
  P: `1 # Isbreer beveger seg sakte nedover # Isbreer står helt stille
1 # Vann kan slipe stein # Vann er for mykt til å slipe stein
2 # Fjorder er gravd ut av isbreer # Fjorder er gravd ut av mennesker
2 # Det finnes en aktiv vulkan på norsk jord # Det finnes ingen vulkaner som hører til Norge
3 # Landet i Norge hever seg fortsatt etter istiden # Landet i Norge har aldri beveget seg
3 # Elva graver i yttersvingen og legger fra seg i innersvingen # Elva graver i innersvingen og legger fra seg i yttersvingen
4 # Fjell blir både bygd opp og slitt ned # Fjell blir bare høyere og høyere
4 # Kvikkleireskred kan starte der det er nesten flatt # Skred går bare i de bratteste fjellene
5 # Formen på en dal kan fortelle om den er laget av is eller elv # Alle daler er formet på akkurat samme måte
5 # Forvitring bryter stein i biter, og erosjon flytter bitene # Forvitring og erosjon er det samme som jordskjelv`,
  B: `1 # isbre # stor masse av is som siger nedover
1 # fjord # dal gravd av is og fylt med hav
2 # morene # haug av stein og grus som en bre har lagt igjen
2 # delta # nytt land av sand og leire der elva møter havet
2 # erosjon # at løse biter blir flyttet av vann, is eller vind
3 # forvitring # at stein blir brutt i mindre biter
3 # flyttblokk # stor stein som en bre har båret med seg
4 # landheving # at landet stiger etter at tung is er smeltet
4 # frostsprengning # at vann fryser i sprekker og deler steinen
5 # skuringsstripe # risp i fjellet etter stein i en isbre`,
  K: `1 # Slik blir en fjord til. # En elv graver en dal|En isbre fyller dalen|Breen sliper dalen bred og dyp|Isen smelter|Havet renner inn
2 # Følg elva fra start til slutt. # kilde i fjellet|foss i bratt dal|rolige svinger|delta|hav
3 # Slik deler frosten en stein. # Regnvann renner inn i en sprekk|Det blir kuldegrader|Vannet fryser og tar mer plass|Sprekken blir større|En bit løsner og faller ned
4 # Hvordan ble en flyttblokk liggende på et fjell? # En blokk løsner fra et fjell|Isen fryser fast rundt den|Breen frakter den langt av sted|Isen smelter|Blokka blir liggende på en fremmed bergart`,
  Y: `1 # Norge var dekket av [is|sand|lava] i istiden.
2 # En isbre lager en [U-dal|V-dal], mens en elv lager en [V-dal|U-dal].
3 # Når elva går [saktere|fortere], legger den fra seg sand og leire.
4 # Når vann fryser, tar det [mer|mindre|like mye] plass, og da kan steinen [sprekke|smelte|vokse].
5 # Etter at isen smeltet, har landet [hevet seg|sunket|stått stille].`,
  S: [{ n: [1, 5], sp: "Bygger det opp landet eller sliter det ned?", k: ["Bygger opp", "Sliter ned"], t: `0 # lava som stivner lag på lag
0 # to plater som krasjer
0 # sand som blir til et delta
0 # aske som faller ned fra en vulkan
0 # havbunn som blir løftet
1 # isbre som sliper fjellet
1 # frost i sprekker
1 # elv som graver
1 # surt regnvann som løser opp kalkstein
1 # sterk vind med sand
1 # bølger som slår mot klipper` }],
  X: [[2, 1, 5, formQ], [2, 1, 5, breQ], [1, 2, 5, profilQ]],
  rask: `Dal laget av is # U-dal # V-dal|delta|krater
Dal laget av elv # V-dal # U-dal|fjord|morene
Haug foran breen # morene # delta|dyne|krater
Elv møter hav # delta # kilde|foss|bre
Dal med hav i # fjord # myr|slette|juv
Stein brutt i biter # forvitring # heving|smelting|lyn
Biter blir flyttet # erosjon # frost|stillstand|vekst
Der elva starter # kilde # delta|hav|sving
Vulkan i Norge # Beerenberg # Vesuv|Etna|Fuji
Bygger sanddyner # vind # is|lava|lyn
Åpning i vulkanen # krater # morene|delta|kilde
Grotter finnes i # kalkstein # granitt|basalt|gneis`
});
}
