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
  return { type: "valg", sp: `Middagen er ferdig, og det er ${mat.replace("en pose ", "")} til overs. Hva er **tryggest**?`, svar: "Sette den i kjøleskapet så snart den har kjølt seg litt ned", feil: ["La den stå på benken til neste dag og så lukte på den", "Sette den i vinduskarmen i sola så den holder seg lunken", "La den stå i den varme ovnen med døra åpen over natta"], losning: `Bakterier formerer seg fort mellom omtrent 5 og 60 °C. I kjøleskapet, ved 4 °C, går det mye saktere. Noen farlige bakterier lukter ikke, så nesa er ingen sikker test.`, hint: "Hvor vokser bakterier saktest?" };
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
    { t: "Bakterier formerer seg ved å **dele seg i to**. Når de har det varmt og har mat, kan det ta bare 20 minutter. Dra i skyveren for temperatur. Hva skjer ved 4 °C, og hva skjer ved 37 °C?", f: F.sim("bakterievekst", { temp: 37, mat: "mye" }, { vis: ["temp"] }) },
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
4 # Elevene stryker finger på hver sin plate med næring, én før og én etter håndvask. Hva er **likt** i et rettferdig forsøk? # platene|temperaturen|hvor lenge de venter # om fingeren er vasket # Bare håndvasken er ulik. Voksne bør åpne og kaste platene, for det kan vokse farlige bakterier der. # Hva er det de vil undersøke?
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
}
