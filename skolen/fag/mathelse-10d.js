/* Mat og helse 10. trinn, del 4 av 4: beredskap, tradisjoner og fellesskap. Laget etter OPPSKRIFT.md. Alle tekster er egne. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 10. trinn) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   M merk:      { n: [fra, til], sp, l: "1 # setning som skal trykkes på # hvorfor" / "0 # setning som er i orden", hint }
   I bilder:    { b: "temperaturer", d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv opp tallene med enhet. Hva skal ganges, og hva skal deles?", sim: "Flytt litt om gangen, og se hva som endrer seg.", merk: "Les ett punkt om gangen, og spør: Kan dette gå galt?", klokke: "Regn baklengs fra det siste som skal skje.", bygg: "Hva må skje aller først?" };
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
// Finn feilene: noen linjer skal trykkes på, resten er i orden. Hvilke linjer som er med, trekkes
const merk = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.linjer || (x.linjer = R(x.l).map(([k, t, h], i) => ({ i, k: +k, t, h }))), gal = T0.filter(t => t.k), ok = T0.filter(t => !t.k), g = r.trekk(gal, Math.min(gal.length, n < 3 ? 1 : n < 5 ? 2 : r.hel(2, 3))), o = r.trekk(ok, Math.min(ok.length, 5 - g.length + (n > 3 ? 1 : 0))), ut = [...g, ...o].sort((a, b) => a.i - b.i);
  return { type: "merk", sp: x.sp + (g.length > 1 ? ` Det er ${tallord(g.length)}.` : " Det er én."), biter: ut.map(t => t.t), svar: ut.map((t, i) => t.k ? i : -1).filter(i => i >= 0), hint: x.hint, losning: g.map(t => `«${t.t}» ${t.h}`).join("\n") };
};
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Oppgaver til en tegning: trykk på delen, delen med spørsmålstegn, eller tallene på tegningen
// uten: { a: "b" } = b teller ikke som en egen del når a skal trykkes på. ei: { a: "b" } = de to er aldri gale svar for hverandre. bare: { a: "trykk" } = delen brukes bare til å trykke på («spor»: bare med spørsmålstegn). utall: ingen tall på tegningen. tr: spørsmålet når man skal trykke (@ er navnet)
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), kan = (y, m) => !(B.bare || {})[y.k] || B.bare[y.k] === m, andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => kan(y, "spor") && !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), T = kan(d, "trykk"), M = kan(d, "spor"), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[T && n < 4 ? 3 : 0, "navn"], [M ? n < 5 ? 3 : 1 : 0, "spor"], [M && !B.utall && n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [T && n > 1 ? 3 : 0, "ledd"], [M && n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: (B.tr || "Hvor er @? Trykk på tegningen.").replace("@", `**${d.navn}**`), bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva viser delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hva hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(stor1(d.om))}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], M = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.3, K: .9, Y: 1, S: 1.5, M: 1.5, I: 2.2, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 3 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.M, M.some(s => har(s)(n)) && ((r, n) => merk(M, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "mathelse", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// rund(3.456, 1) gir 3.5. Regneoppgave med utregningen linje for linje: rt({ sp, svar, enhet, l: [linjer i F.steg], t: "tekst over", etter: "tekst etter", tol, hint })
const rund = (v, d = 1) => +(Math.round(+(+(+v).toPrecision(12) + "e" + d)) + "e-" + d);
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t: t || "Regn steg for steg.", f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^°/.test(e) ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
const kr = v => `${v % 1 ? tall(Math.floor(v)) + "," + String(Math.round(v % 1 * 100)).padStart(2, "0") : tall(v)} kr`;   // 24.9 gir «24,90 kr»
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, varer = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} t${m % 60 ? ` ${m % 60} min` : ""}`;   // 1005 gir «16.45», 95 gir «1 t 35 min»
/* ---------- slutt på hjelperne ---------- */
const lik = (a, b) => Math.abs(a - b) < 1e-9 ? "=" : "\\approx";   // likhetstegn når svaret går opp nøyaktig

/* ============================== MATSIKKERHET OG BEREDSKAP ============================== */
const SELV = F.MATTALL.selv;
FIG.besoy = () => F.bilde("matsikkerhet", { navn: true });
FIG.beselv = () => F.bilde("selvforsyning");
FIG.belag = () => F.bilde("beredskap", { navn: true });
FIG.besult = () => F.sektor([["ellers ikke råd til sunt kosthold", 25], ["sulter", 7.8], ["andre", 67.2]], { enhet: "%" });
FIG.beopp = () => F.oppskrift({ tittel: "Tomatsuppe fra tørrvareskapet", porsjoner: 4, tid: "25 min", bilde: F.rett("suppe"), ting: [[2, "bokser", "hermetiske tomater (à 400 g)"], [1, "boks", "hvite bønner (ca. 240 g uten lake)"], [150, "g", "liten pasta"], [8, "dl", "vann"], [2, "ss", "rapsolje"], [1, "ss", "tørket løk eller 1 frisk løk"], [1, "ts", "tørket basilikum"], [1, "ts", "salt"], [0.5, "ts", "sukker"], [8, "", "knekkebrød"]], utstyr: ["kjele med lokk", "boksåpner", "sleiv", "kokeapparat"], steg: ["Varm oljen. Frisk løk surrer i fem minutter, tørket løk i ett. Ha i basilikumen.", "Ha i tomater, vann, salt og sukker. Kok opp med lokk.", "Ha i pastaen, og la den småkoke så lenge som det står på pakka.", "Skyll bønnene, og varm dem med de siste to minuttene.", "Smak til, og server med knekkebrød."], tips: "Alt tåler romtemperatur. Ved cøliaki: glutenfri pasta og knekkebrød. Kokeapparat med gass eller sprit skal bare brukes slik det står i bruksanvisningen, og med god lufting, for flammen kan gi giftig kullos." });
const BEV = [["knekkebrød", 1], ["havregryn", 1], ["hermetiske bønner", 1], ["makrell i tomat på boks", 1], ["tørket frukt", 1], ["nøtter", 1], ["pasta", 1], ["hermetisk tomat", 1], ["fersk fisk", 0], ["melk fra kjøledisken", 0], ["kjøttdeig", 0], ["frossen pizza", 0], ["fersk salat", 0], ["yoghurt", 0], ["bær fra fryseren", 0]];
const BES = [
  ["Butikken er full av mat, men familien har ikke penger.", 1], ["Tørke ødelegger avlingen i et helt område.", 0], ["Vannet er forurenset, så barna blir syke av maten.", 2], ["Det er nok mat om sommeren, men ikke om vinteren.", 3], ["Krig stenger havnene, så kornskipene ikke kommer inn.", 0], ["Matprisene dobles mens lønna er den samme.", 1], ["Det finnes korn, men ikke noe brensel til å koke det med.", 2], ["Hver tredje vår går lageret tomt før ny høst.", 3], ["Åkrene ligger brakk fordi bøndene har måttet flykte.", 0], ["Medisiner er så dyre at det ikke er noe igjen til mat.", 1], ["Hjemmet mangler rent vann til å vaske hender og mat.", 2], ["Forsyningen stopper hver gang broen blir flomskadet.", 3]
];
const SOY = ["Finnes det nok mat?", "Har folk råd og tilgang?", "Er maten trygg, og kan den brukes?", "Varer det hele året?"];
lag({
  id: "mh10-beredskap", kap: "Mat og klode", navn: "Matsikkerhet og beredskap", ikon: "🥫", om: "Hvorfor noen sulter, hvor maten vår kommer fra, og hva et godt lager er.",
  forklar: () => [
    { t: "Strømmen er borte i tre dager. Butikken tar ikke kort, og fryseren tiner. Hva spiser du? Å tenke på dette på forhånd er ikke å være redd. Det er å være **forberedt**.", f: FIG.belag() },
    { t: "**Matsikkerhet** betyr at alle, hele tiden, har tilgang til nok, trygg og næringsrik mat. Den hviler på fire søyler. Faller én, hjelper det lite at de andre står. Ikke bland det med **mattrygghet**, som handler om at maten ikke gjør oss syke.", f: FIG.besoy() },
    { t: "Verden lager nok mat til alle. Likevel sultet omtrent **645 millioner** mennesker i 2025, altså 7,8 av 100. Den viktigste årsaken til de verste krisene er krig. Så kommer ekstremvær og økonomi. Omtrent 2,7 milliarder har ikke råd til et sunt kosthold.", f: FIG.besult() },
    { t: "**Norge** lager mye av maten selv, men ikke av alt: Vi har mye melk, egg, kjøtt og fisk, men lite korn og frukt. **Selvforsyningen** er omtrent 41 % av energien vi spiser (2025). Trekker vi fra importert fôr til dyrene, er den 36 %. Målet er 50 %.", f: FIG.beselv() },
    { t: "Hvor mye bør et land lage selv? Her er det uenighet. Handel gir billigere mat, mer variasjon og hjelp når avlingen svikter her. Egen produksjon gir trygghet når grenser stenges, men koster mer. Staten bygger nå opp et **lager av korn**. Finland har hatt det i mange år." },
    { t: "**Matsikkerhet starter også hjemme.** Myndighetene ber alle som kan, om å klare seg selv i **én uke**: omtrent 20 liter vann til hver, mat som tåler romtemperatur, og noe å varme den med. Kjøp litt ekstra av det du allerede spiser, og bruk det eldste først. Da blir ingenting kastet." },
    { t: "Hamstring er noe annet. Kjøper alle ti poser mel på én dag, blir hylla tom for dem som trengte en. Bygg lageret sakte, og del med naboen som ikke kan." },
    { t: "Test lageret på skolekjøkkenet: Lag denne suppa uten å åpne kjøleskapet. Alle ingrediensene kan stå i et skap i mange måneder.", f: FIG.beopp() }
  ],
  B: `1 # matsikkerhet # at alle alltid har tilgang til nok, trygg og næringsrik mat
1 # mattrygghet # at maten ikke gjør oss syke
1 # beredskapslager # varer du har hjemme i tilfelle noe uventet skjer
2 # selvforsyning # hvor stor del av maten et land lager selv
2 # import # varer som blir kjøpt fra andre land
2 # hamstring # å kjøpe mye mer enn man trenger av frykt for at det blir tomt
3 # tilgang # at folk har råd til maten og kan få tak i den
3 # stabilitet # at forsyningen holder hele året og i krisetider
3 # rullering # å bruke det eldste først og fylle på med nytt
4 # forsyningskjede # alle leddene varer går gjennom før de når fram
4 # kornlager # korn staten sparer på i tilfelle krise`,
  P: `1 # Matsikkerhet og mattrygghet er to forskjellige ting # Matsikkerhet betyr at kjøttet er gjennomstekt
1 # Et beredskapslager bør ha mat som tåler romtemperatur # Fryseren er det beste stedet for beredskapsmat
2 # Verden lager nok mat til alle, men den er ujevnt fordelt # Folk sulter fordi det ikke finnes nok mat i verden
2 # Norge lager det meste av melka, men lite av frukten selv # Norge lager all maten sin selv
3 # Krig er hovedårsaken til de verste sultkrisene # De fleste sultkriser skyldes at folk ikke vil dyrke jorda
3 # Det er lurt å bygge lageret av mat man liker fra før # Et beredskapslager bør stå urørt i ti år
4 # Handel kan gjøre matforsyningen både tryggere og mer sårbar # Et land uten import har alltid best matsikkerhet
4 # Selvforsyningen synker når vi trekker fra importert fôr # Fôret dyrene spiser, har ingen betydning for selvforsyningen
5 # Et tall for selvforsyning sier ikke hva vi kunne klart i en krise # 41 % selvforsyning betyr at 59 % av folket ville sultet`,
  K: `1 # Strømmen er borte. I hvilken rekkefølge bør maten brukes? # ferskvarer fra kjøleskapet|varer som tiner i fryseren|hermetikk og tørrvarer # Det som blir fortest dårlig, først. Hold dørene lukket så lenge som mulig.
2 # Slik bygger du et lager uten å kaste mat. Sett stegene i rekkefølge. # Se hva dere allerede har|Skriv ned hva som mangler til en uke|Kjøp litt ekstra hver gang dere handler|Sett det nyeste bakerst|Bruk det eldste, og fyll på # Lageret er i bruk hele tiden, og derfor er det alltid ferskt.
4 # Slik kan tørke i ett land gi høyere brødpris i et annet. Sett leddene i rekkefølge. # Regnet uteblir|Kornavlingen blir liten|Landet selger mindre korn til andre|Prisen på verdensmarkedet stiger|Bakeren betaler mer for mel|Brødet i butikken blir dyrere # Slik henger landene sammen.`,
  Y: `1 # Myndighetene ber oss om å kunne klare oss i [én uke|ett år|en time]. Da trengs det omtrent [20 liter|2 liter|200 liter] vann per person. # Det blir nesten 3 liter om dagen.
2 # At alle har tilgang til nok mat, heter [matsikkerhet|mattrygghet]. At maten ikke gjør oss syke, heter [mattrygghet|matsikkerhet]. # Ordene ligner, men betyr ulike ting.
3 # Norge lager nesten all [melk|frukt|ris] selv, men bare omtrent [30 %|97 %|77 %] av matkornet. # Tallene er fra 2024–2025.
4 # Å bruke det eldste først og fylle på bakerst heter [rullering|hamstring]. Da blir det [mindre|mer] matsvinn. # Lageret blir en del av hverdagen.`,
  S: [
    { n: [1, 3], sp: "Passer maten i et beredskapslager uten strøm?", k: ["Passer", "Passer ikke"], t: BEV.map(x => `${x[1] ? 0 : 1} # ${x[0]}`).join("\n"), hint: "Tåler den romtemperatur i flere uker?" },
    { n: [2, 5], sp: "Hvilken søyle i matsikkerheten svikter?", k: SOY, t: BES.map(x => `${x[1]} # ${x[0]}`).join("\n"), hint: "Mangler det mat, penger, trygghet eller stabilitet?" },
    { n: [4, 5], sp: "Hva taler **for** at Norge bør lage mer av maten selv, og hva taler **mot**?", k: ["For", "Mot"], t: `0 # Grenser kan bli stengt i en krise.
0 # Vi holder matjorda og kunnskapen i bruk.
0 # Det gir arbeid i hele landet.
0 # Vi er mindre utsatt når prisene stiger i utlandet.
1 # Maten kan bli dyrere for dem som har lite penger.
1 # En dårlig sommer her rammer oss hardere uten handel.
1 # Noen matvarer vokser mye bedre andre steder.
1 # Fattige land kan miste inntekter fra eksport.`, hint: "Tenk både på en krise og på en vanlig dag." }
  ],
  I: [{ b: "beredskap", n: [1, 2], sp: "Hva i beredskapslageret viser spørsmålstegnet?", d: `1 # vann # vannet # 20 liter til hver person rekker omtrent en uke
1 # hermetikk # hermetikken # kan spises kald hvis du må
1 # torr # tørrvarene # knekkebrød, havregryn og pasta holder lenge
2 # varme # kokeapparatet # gjør det mulig å lage varm mat uten strøm
2 # radio # radioen # gir beskjeder når nettet er borte
2 # penger # lader og kontanter # hjelper når kortet ikke virker` }],
  Q: `1 # Hvor mange dager bør et hjem kunne klare seg selv etter rådet fra myndighetene? # sju # én|tretti|to # Rådet kom fordi nødetatene da kan hjelpe dem som trenger det mest først. # Det er like lenge som en uke.
1 # Hvilken mat er best å ha i lageret? # knekkebrød og makrell på boks # is og frossen pizza|fersk kylling og salat|smoothie fra kjøledisken # De tåler romtemperatur og kan spises uten strøm. # Hva kan spises rett fra skapet?
1 # Hvorfor bør du ha en boksåpner som virker uten strøm? # Hermetikk uten åpner hjelper lite # Elektriske åpnere smaker rart|Det er påbudt ved lov|Bokser kan ikke åpnes inne # Små ting avgjør om lageret er til å bruke. # Hva skal du med boksen hvis den er lukket?
1 # Hva betyr **matsikkerhet**? # at alle alltid har tilgang til nok og trygg mat # at all mat i butikken er merket med dato og land|at kjøttet er gjennomstekt og hendene er vasket|at kjøkkenet har brannteppe og røykvarsler # Det andre er mattrygghet og sikkerhet på kjøkkenet. # Handler det om én middag eller om hele samfunnet?
2 # Hva er den viktigste årsaken til de verste sultkrisene? # krig # for mange fugler|for lite kunnskap om næring|at folk spiser for fort # Krig ødelegger åkrer, stenger veier og driver folk på flukt. # Hva stopper både dyrking og transport?
2 # Verden lager nok mat til alle. Hvorfor sulter noen likevel? # Maten når ikke fram, eller folk har ikke råd # Folk velger å spise lite|Maten blir laget på feil tid av døgnet|Det finnes for mange matretter # Fattigdom, krig og ødelagte veier er viktigere enn mengden mat i verden. # Er problemet mengden eller fordelingen?
2 # Hva er forskjellen på å hamstre og å bygge et lager? # Et lager bygges litt etter litt # Å hamstre er tryggere for alle|Et lager består bare av hermetikk|Det er ingen forskjell på de to # Når mange hamstrer samtidig, blir hyllene tomme for andre. # Hva skjer i butikken når alle gjør det samme på én dag?
2 # Hvilken matvare er Norge **minst** selvforsynt med? # frukt og bær # melk|egg|poteter # Bare omtrent 7 % av frukten og bærene vi spiser, er norske (2024–2025). # Hvor vokser bananer og appelsiner?
3 # Hvorfor er selvforsyningen lavere når importert fôr trekkes fra? # Noen dyr spiser råvarer fra andre land # Fôret veier mer enn dyrene som spiser det|Dyrene blir sendt til utlandet for å spise|Fôr regnes ikke som mat i noe land # Tallet går fra 41 til 36 % (2025). Kylling og svin spiser mest kraftfôr. # Hva spiser dyrene?
3 # Et land kjøper all hveten sin fra ett eneste naboland. Hva er risikoen? # Alt stopper hvis noe skjer der # Hveten smaker det samme hver dag|Landet får for mye brød|Naboen lærer seg å bake # Flere leverandører, eget lager og egen dyrking gjør landet mindre sårbart. # Hva hvis avlingen svikter hos naboen?
3 # Hvor mye vann trenger tre personer til en uke etter rådet på 20 liter hver? # 60 liter # 20 liter|7 liter|140 liter # $3\\cdot20=60$. Rene kanner med lokk, et mørkt og kjølig sted, og vannet byttes av og til. # Hvor mange personer er det?
3 # Fryseren har vært uten strøm i to døgn, og kjøttdeigen er tint og lunken. Hva gjør du? # kaster den # fryser den ned igjen|steker den ekstra lenge og lagrer den|spiser den rå før den blir dårlig # Noen bakterier lager gift som tåler steking. # Hvor lenge har den stått i faresonen?
4 # Hvorfor kan et land med mye mat likevel ha dårlig matsikkerhet? # Mange kan ha for lite penger til å kjøpe den # Mye mat gjør at folk slutter å spise|Mat blir borte når den eksporteres til byene|Matsikkerhet gjelder bare land uten hav # Tilgang er en av de fire søylene. # Hvilken søyle handler om råd?
4 # Hva er en fordel med internasjonal handel når det er tørke i Norge? # Vi kan kjøpe korn fra andre steder # Da trengs det ikke bønder i Norge mer|Da begynner det fortere å regne her|Da slipper vi å bruke lageret noen gang # I 2018 var det tørke i Norge, og bønder måtte importere fôr. Handel og egen produksjon utfyller hverandre. # Rammer tørken alle land samtidig?
4 # Hva er **ikke** med i begrepet matsikkerhet? # at maten er billigst mulig for alle # at maten er trygg|at tilgangen varer|at folk har råd til den # Maten må være til å betale, men billigst mulig er ikke et mål. Bønder må også leve av å lage den. # Se på de fire søylene.
4 # Hvordan kan mindre matsvinn gi bedre matsikkerhet? # Mer av maten som er laget, når fram til noen # Da kan butikkene ta høyere pris|Da blir det mindre mat i verden|Svinn og sikkerhet har ingenting med hverandre å gjøre # I noen land ødelegges mye før det når markedet, fordi lagre og kjøling mangler. # Hva skjer med maten som ikke kastes?
5 # Et land kan velge mellom å bygge kornlager, støtte bønder eller kjøpe billig korn ute. Hva er det mest gjennomtenkte svaret? # En blanding, for tiltakene dekker ulike risikoer # Bare kjøpe billigst, for krise kommer sjelden|Bare lager, for korn varer evig|Bare støtte bønder, for været er alltid likt # Lager hjelper de første månedene, egne åkrer over tid, og handel når det svikter her. # Hva beskytter mot hva?
5 # Finland har omtrent ni måneders kornlager og 58 % selvforsyning. Hva er en rimelig forklaring på at tallet er høyere enn i Norge? # Mer dyrkbar jord og politiske valg over tid # Folk i Finland spiser ikke importert mat|Vinteren i Finland er varmere enn i Norge|Finland regner ikke med noe annet enn korn # Både natur og politiske valg påvirker matsikkerheten. # Hva er ulikt i landskapet, og hva er bestemt?
5 # En kommune skal hjelpe innbyggerne med beredskap. Hvilket tiltak når dem som trenger det mest? # besøke dem som trenger hjelp, med vannkanner # legge ut et langt dokument på nettsiden sin|be alle kjøpe samme pakke for 2000 kroner|vente til krisen kommer, og se hvem som ringer # Rådet lyder «alle som kan». Noen kan ikke uten hjelp. # Hvem klarer ikke dette alene?
5 # «Hvis vi bare sender mat til land som sulter, er problemet løst.» Hva er den beste innvendingen? # Nødhjelp redder liv, men fjerner ikke årsakene # Mat kan ikke sendes over landegrensene i en krise|Det er alltid bedre å la være å gjøre noe som helst|Folk som sulter, vil ikke ha mat fra andre land # Billig mat utenfra kan også ta markedet fra lokale bønder. # Hva skjer når hjelpen tar slutt?`,
  X: [
    [1.8, 1, 5, (r, n) => { const p = r.hel(2, 6), d = r.av(n < 3 ? [7] : [3, 5, 7, 10]), v = r.hel(0, n < 3 ? 1 : 2); if (v === 0) return rt({ sp: `Rådet er **20 liter vann** per person for en uke. Hvor mye bør et hjem med **${p} personer** ha for **${d === 7 ? "en uke" : `${d} dager`}**?${(20 / 7 * p * d) % 1 ? " Rund **opp** til hele liter." : ""}`, svar: Math.ceil(rund(20 / 7 * p * d, 6)), enhet: "liter", tol: 1, l: d === 7 ? [[`${p}\\cdot20=${p * 20}`, "liter"]] : [[`20:7\\approx2{,}86`, "liter per person per dag"], [`\\frac{20}{7}\\cdot${p}\\cdot${d}\\approx${tall(rund(20 / 7 * p * d, 1))}`, Number.isInteger(rund(20 / 7 * p * d, 6)) ? "liter" : `liter, så rund opp til ${Math.ceil(rund(20 / 7 * p * d, 6))}`]], hint: d === 7 ? "Gang med antall personer." : "Finn ut hvor mye en person trenger på én dag." }); const [x, en, fl, g, pk] = r.av([["havregryn til frokost", "porsjon", "porsjoner", 40, 1000], ["pasta til middag", "porsjon", "porsjoner", 80, 500], ["linser til gryte", "porsjon", "porsjoner", 60, 500], ["ris til middag", "porsjon", "porsjoner", 75, 1000]]), t = p * d * g; if (v === 1) return rt({ sp: `Et hjem med **${p} personer** planlegger **${x}** i **${d} dager**, **${g} g** til hver om dagen.\n\nHvor mange gram må de ha?`, svar: t, enhet: "g", l: [[`${p}\\cdot${d}=${p * d}`, "porsjoner"], [`${p * d}\\cdot${g}=${tall(t)}`, "gram"]], hint: "Hvor mange porsjoner blir det til sammen?" }); return rt({ sp: `Et hjem med **${p} personer** planlegger **${x}** i **${d} dager**, **${g} g** til hver om dagen. Pakkene er på **${tall(pk)} g**.\n\nHvor mange pakker må de ha?`, svar: Math.ceil(t / pk), enhet: "stk.", l: [[`${p}\\cdot${d}\\cdot${g}=${tall(t)}`, "gram i alt"], [`${tall(t)}:${tall(pk)}=${tall(rund(t / pk, 3))}`, t % pk ? "pakker, så rund opp" : "pakker"], [tx(`${Math.ceil(t / pk)} ${Math.ceil(t / pk) === 1 ? "pakke" : "pakker"}`), "så det rekker"]], hint: "Du kan ikke kjøpe en halv pakke." }); }],
    [1.3, 2, 4, (r, n) => { const N = { melk: "melk", kjott: "kjøtt", egg: "egg", potet: "poteter", gront: "grønnsaker", korn: "matkorn", frukt: "frukt og bær" }, k = r.trekk(Object.keys(N), 3), s = k.slice().sort((a, b) => SELV[b] - SELV[a]), fig = F.soyler(k.map(x => [N[x].replace("frukt og bær", "frukt,\nbær"), SELV[x]]), { over: true, enhet: "prosent norsk (2024–2025)" }), x = r.av(k); if (r.sjanse(.6)) { const t = r.av([200, 300, 400, 500, 1000]), v = t * SELV[x] / 100; return rt({ sp: `Figuren viser hvor stor del av maten som er norsk. Tenk deg at et område spiser **${tall(t)} tonn ${N[x]}** i året.\n\nHvor mange tonn må **importeres** hvis andelen er den samme der?`, fig, svar: t - v, enhet: "tonn", tol: .6, l: [[`100-${SELV[x]}=${100 - SELV[x]}`, "prosent import"], [`\\frac{${100 - SELV[x]}}{100}\\cdot${tall(t)}=${tall(t - v)}`, "tonn"]], hint: "Hvor mange prosent er ikke norsk?" }); } return { type: "valg", sp: "Hvilken av disse varene ville det vært **vanskeligst** å skaffe nok av hvis all import stoppet?", fig, svar: N[s[2]], feil: [N[s[0]], N[s[1]]], losning: `${stor1(N[s[2]])}: Bare ${SELV[s[2]]} % er norsk. ${stor1(N[s[0]])}: ${SELV[s[0]]} %, ${N[s[1]]}: ${SELV[s[1]]} %.`, hint: "Hvilken vare lager vi minst av selv?" }; }]
  ],
});

/* ============================== NORSK OG SAMISK MAT ============================== */
FIG.nosame = () => F.bilde("samiskmat", { navn: true });
FIG.nofest = () => F.bilde("festsame", { navn: true });
FIG.noarran = () => F.bilde("arran", { navn: true });
FIG.nofisk = () => rad([[F.bilde("torkfisk", {}), "tørrfisk: bare tørket"], [F.bilde("klippfisk", { nr: false }), "klippfisk: saltet og tørket"]], 210);
FIG.nobid = () => F.oppskrift({ tittel: "Bidos", porsjoner: 4, tid: "1 t 45 min", bilde: F.rett("bidos"), ting: [[500, "g", "reinkjøtt i terninger (bog)"], [1, "l", "vann eller kraft"], [4, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk"], [1.5, "ts", "salt"], [1, "ss", "smør"]], utstyr: ["stor kjele med lokk", "kokkekniv", "skumsleiv"], steg: ["Ha smøret i kjelen, og brun kjøttet lett.", "Hell på vannet, kok opp, og øs av skummet. Tilsett salt.", "La det trekke under lokk på svak varme i omtrent en time, til kjøttet er mørt.", "Skjær løk, gulrot og potet i biter.", "Ha dem i kjelen, og la alt småkoke i 20–25 minutter.", "Smak til. Server med gáhkku eller flatbrød."], tips: "Noen jevner bidosen, andre ikke, og mange har potet i, mens andre lar være. Finner dere ikke reinkjøtt, kan metoden brukes med lam eller storfe. Da er det en gryte etter samme metode, ikke bidos. Uten melk: bytt smøret med rapsolje." });
FIG.nogah = () => F.oppskrift({ tittel: "Gáhkku", porsjoner: 15, enhet: "stykker", tid: "1 t 30 min", bilde: F.rett("gahkku"), ting: [[5, "dl", "melk"], [50, "g", "smør"], [25, "g", "fersk gjær"], [325, "g", "hvetemel"], [325, "g", "sammalt hvetemel, fint"], [1, "ss", "sirup"], [0.5, "ts", "salt"]], utstyr: ["stor bolle", "kjevle", "takke eller tørr stekepanne"], steg: ["Smelt smøret, ha i melka, og varm til den er lunken.", "Rør ut gjæren, og bland inn sirup, salt og mel.", "Rør og elt til en myk, litt klissete deig. La den heve i 45 minutter.", "Del i 15 emner på en benk med litt mel, og form dem til flate brød, omtrent 1 cm tykke. Prikk med gaffel.", "Stek i tørr panne på middels varme, 2–3 minutter på hver side."], tips: "Uten melk: havredrikk og rapsolje. Ved cøliaki må dere bruke en egen glutenfri oppskrift." });
const NOR = [
  ["fårikål", "lam og kål kokt med hel pepper", "kåret til Norges nasjonalrett i 1972 og på nytt i 2014"], ["pinnekjøtt", "saltet og tørket lammeribbe som dampes", "julemat som kommer fra Vestlandet"], ["ribbe", "svineribbe stekt med sprø svor", "den vanligste middagen på julaften"], ["lutefisk", "tørrfisk bløtlagt i lut og vann", "spises mest i ukene før jul"], ["bidos", "reinkjøtt kokt med rotgrønnsaker i egen kraft", "samisk festmat, vanlig 6. februar"], ["rømmegrøt", "grøt kokt på rømme og mel", "festmat om sommeren mange steder"], ["raspeball", "kokt ball av revne poteter", "heter også komle, klubb eller ball"], ["sodd", "kjøtt og små boller i klar kraft", "festmat i Trøndelag"], ["møsbrømlefse", "lefse med saus av brunost", "kjent fra Salten"], ["persetorsk", "torsk presset med salt og sukker", "kjent fra Bergen"]
];
const NOS = [["bidos", "festgryte med reinkjøtt"], ["gáhkku", "flatt og mykt brød", 1], ["suovas", "saltet og røykt reinkjøtt"], ["njálla", "forrådshus på en høy stolpe", 1], ["árran", "ildstedet i lávvuen", 1], ["gáffevuostá", "ost som legges i kaffen", 1], ["duodji", "samisk håndverk", 1], ["guolli", "fisk", 1]], nosl = y => `**${stor1(y[0])}:** ${y[1]}${y[2] ? ". Ordet er nordsamisk" : ""}.`;
lag({
  id: "mh10-norsk", kap: "Mat og kultur", navn: "Norsk og samisk mat", ikon: "🦌", om: "Tradisjoner som lever: råvarer, metoder og hvorfor maten ble som den ble.",
  forklar: () => [
    { t: "Norsk klippfisk står på bordet i Portugal. Meksikansk taco står på bordet i Norge på fredager. Hva er da **norsk mat**? Tradisjoner er ikke museum. De er oppskrifter folk fortsatt lager, og som fortsatt endrer seg.", f: F.bilde("lokalt", { navn: true }) },
    { t: "Mye handler om **vinteren**. Maten skulle vare fra høst til neste sommer. Derfor ble den tørket, saltet, røykt og syrnet. **Tørrfisk** henges i kald vårvind uten salt. **Klippfisk** saltes først. Begge ble store handelsvarer.", f: FIG.nofisk() },
    { t: "**Samisk mat** lages i hele Sápmi, og den er ulik fra sted til sted. Mange sjøsamer bruker mye fisk, mens reindriftssamer lager mye mat av rein. En viktig tanke er felles: **Bruk hele dyret.** Kjøttet tørkes og røykes, margen spises, og skinn og horn blir til duodji, samisk håndverk.", f: FIG.nosame() },
    { t: "Ildstedet, **árran** på nordsamisk, er midten i lávvuen. Der lages maten, og der sitter gjestene. Å by på kaffe betyr at man har tid til deg. Noen har **gáffevuostá**, en mild ost som ikke smelter, i koppen.", f: FIG.noarran() },
    { t: "**Bidos** er festmat i mange samiske hjem, ofte 6. februar, på samefolkets dag. Reinkjøtt trekker lenge i sin egen kraft. Ordet skrives biđus eller biđos på nordsamisk. Potet og gulrot er forholdsvis nye i gryta, og det viser hvordan en tradisjon tar opp nye ting.", f: FIG.nobid() },
    { t: "**Flere tradisjoner** hører til i Norge. Mange kvener lager kaffeost, kaffijuusto. Skogfinnene har motti, en grov melrett av havre. Romanifolket, taterne, har mat fra et liv på reise. Innvandrere har gitt oss kebab, curry og taco. Alt sammen lages på norske kjøkken i dag." },
    { t: "Maten har også en vond side av historien. I fornorskingstiden ble mange samer og kvener presset til å skjule språk og skikker, også ved bordet. Derfor betyr det noe å bruke de riktige navnene, og å spørre dem som eier tradisjonen." },
    { t: "Prøv å lage gáhkku. Det heter gáhkko på lulesamisk og gahkkoe på sørsamisk. Brødet kan stekes i panne, på takke eller ved bålet. Sammenlign med pitabrød og naan: Hva er likt, og hva er annerledes?", f: FIG.nogah() }
  ],
  B: `1 # tradisjon # noe som går videre fra generasjon til generasjon
1 # Sápmi # samenes område i Norge, Sverige, Finland og Russland
1 # tørrfisk # usaltet fisk tørket i kald vind
2 # klippfisk # fisk som først saltes og så tørkes
2 # duodji # samisk håndverk
2 # takke # stor, rund stekeplate til lefse og flatbrød
3 # nasjonalrett # rett som mange ser på som typisk for et land
3 # fornorsking # politikk som presset samer og kvener til å bli norske
3 # kven # medlem av en nasjonal minoritet med røtter i Finland og Nord-Sverige
4 # kulturarv # det vi har fått fra dem som levde før oss
4 # nasjonal minoritet # gruppe med lang tilknytning til landet og egen kultur, vernet av staten`,
  P: `1 # Tradisjoner endrer seg over tid # En ekte tradisjon er aldri blitt endret
1 # Samisk mat lages i dag # Samisk mat er noe folk laget før i tiden
2 # Samisk mat er ulik fra område til område # Alle samer spiser det samme
2 # Klippfisk er både saltet og tørket # Klippfisk og tørrfisk er to ord for det samme
3 # Potet er et forholdsvis nytt innslag i norsk kosthold # Nordmenn har spist poteter siden vikingtida
3 # Mange samiske familier lever ikke av reindrift # Alle samer driver med rein
4 # Kaffeost finnes både i samisk og i kvensk tradisjon # En matrett kan bare høre til ett folk
4 # Lutefisk er laget av tørrfisk # Lutefisk er en egen fiskeart
5 # Å bruke det riktige navnet på en rett viser respekt for dem som har laget den # Navnet på en rett har ingen betydning så lenge den smaker godt`,
  K: `1 # Slik lages klippfisk. Sett leddene i rekkefølge. # Fisken blir rensket og flekket|Den blir lagt i salt|Vannet trekkes ut|Den tørkes|Den blir sendt til kjøpere i mange land # I dag tørkes den innendørs med vifter, men før lå den på svabergene.
2 # Slik lager du bidos. Sett stegene i rekkefølge. # Brun kjøttet|Kok opp med vann og øs av skummet|La kjøttet trekke til det er mørt|Ha i potet, gulrot og løk|Smak til og server # Grønnsakene kommer sist, ellers koker de i stykker.
4 # Sett hendelsene i rekkefølge, eldst først. # Tørrfisk blir handelsvare i vikingtida|Klippfiskproduksjonen starter i Kristiansund (1691)|Poteten blir vanlig i Norge|Taco kommer med oljefolk til Stavanger på 1960-tallet|Fårikål blir kåret til nasjonalrett for andre gang # Vikingtida, 1691, 1700- og 1800-tallet, 1960-tallet og 2014.`,
  Y: `1 # Tørrfisk er [bare tørket|saltet og tørket]. Klippfisk er [saltet og tørket|bare tørket]. # Saltet er forskjellen.
2 # Samefolkets dag er [6. februar|17. mai|24. desember]. Mange lager [bidos|lutefisk|fårikål] den dagen. # Dagen minnes det første samiske landsmøtet i 1917.
3 # Kjøtt og fisk ble tørket fordi mikrober trenger [vann|lys|salt] for å vokse. Kald luft uten mye [nedbør|vind] er best til tørrfisk. # Er det for varmt, blir fisken dårlig før den rekker å tørke.
4 # Kvener er en [nasjonal minoritet|religion]. Samer er et [urfolk|yrke]. # Begge har rett til å ta vare på språk og kultur.`,
  S: [
    { n: [1, 3], sp: "Hvilken metode er den viktigste for at maten holder seg?", k: ["Tørking", "Salting", "Syrning"], t: `0 # tørrfisk
0 # flatbrød
0 # tørket reinkjøtt
0 # tørkede epleringer
1 # saltet makrell
1 # saltkjøtt til ertesuppe
1 # saltsild
1 # saltet flesk
2 # yoghurt
2 # rømme
2 # kefir`, hint: "Er den bare tørr, veldig salt eller syrlig?" },
    { n: [2, 5], sp: "Hvor kommer råvaren først og fremst fra?", k: ["Havet", "Fjell og vidde", "Åker og hage", "Fjøs"], t: `0 # skrei
0 # sild
0 # sei
1 # reinkjøtt
1 # multer
1 # rype
2 # kålrot
2 # bygg
2 # poteter
3 # rømme
3 # smør
3 # brunost`, hint: "Hvor ville du gått for å hente den?" }
  ],
  I: [
    { b: "samiskmat", n: [1, 4], sp: "Hva viser spørsmålstegnet på tegningen?", d: `1 # stativ # tørkestativet # her henger maten i luft og vind
1 # kjott # tørket reinkjøtt # har mistet det meste av vannet og holder seg lenge
1 # lavvo # lávvuen # teltet der ildstedet og røyken er
2 # royk # røyken # gir smak og hemmer bakterier
2 # luft # sol, vind og kulde # tar vannet ut av kjøttet
3 # luovvi # luovvi # stativ som holder mat og utstyr høyt over bakken` },
    { b: "arran", n: [2, 5], sp: "Hvilken del av lávvuen viser spørsmålstegnet?", d: `1 # arran # árran # ildstedet i midten
2 # kjele # kjelen # henger over ilden
3 # boassu # boaššu # plassen bak ildstedet, for mat og kokekar
3 # reahpen # reahpen # åpningen øverst der røyken går ut
4 # loaidu # loaidu # plassen på sidene der man sitter og sover
2 # ris # bjørkeriset # ligger på bakken og gir et mykt og tørt gulv` }
  ],
  Q: `1 # Hvorfor ble så mye mat tørket og saltet før i tiden? # Den måtte holde seg hele vinteren # Folk likte ikke fersk mat|Det var forbudt å fryse mat|Den ble lettere å bære på festene # Uten fryser måtte man ta bort vannet eller tilsette salt. # Hva manglet kjøkkenet for 200 år siden?
1 # Hva er bidos? # ei gryte med reinkjøtt # et søtt brød med rosiner|en røykt fisk|en ost til kaffen # Samisk festmat, kokt i sin egen kraft. # Hvilket dyr er viktig i mange samiske retter?
1 # Hvilken matrett er kåret til Norges nasjonalrett? # fårikål # lapskaus|pinnekjøtt|taco # Den ble kåret i 1972 og igjen i 2014. # Tenk på lam og kål.
1 # Hva er forskjellen på lefse og flatbrød? # Lefse er myk, flatbrød er tørt og sprøtt # Lefse er alltid salt, flatbrød er søtt|Lefse er av ris, flatbrød er av mais|Lefse hever, flatbrød er gjæret # Flatbrødet er så tørt at det holder seg i mange måneder. # Hvilken kan du brette?
2 # Hvorfor henges tørrfisken i Lofoten ut seint på vinteren? # Kulda gjør at den tørker før den råtner # Da er det flest turister som kan se på|Da skinner sola nesten hele døgnet|Da er fisken allerede saltet av havet # Litt over null grader og vind er ideelt. Er det for kaldt, fryser vannet i fisken. Fluene er heller ikke kommet. # Hva skjer hvis det er for varmt eller for kaldt?
2 # Hva betyr det å «bruke hele dyret»? # Innmat, skinn og bein blir også brukt # Hele dyret blir spist på én dag|Dyret blir kokt uten å bli delt opp|Alle får like mye av hvert stykke # Det gir mindre svinn og viser respekt for dyret. # Hva kan skinn og horn bli til?
2 # Hvilken forklaring på et matnavn stemmer? # persetorsk, fordi fisken blir presset # fårikål, fordi den lages av fisk|ribbe, fordi den er revet|vafler, fordi de er flate # Persing betyr pressing. Fisken blir fast og mild. # Hvilket navn beskriver noe man gjør med maten?
2 # Hva er riktig å si om samisk mat? # Den varierer fra sted til sted # Den er helt lik i hele Sápmi|Den lages bare på museer i dag|Den består bare av kjøtt og blod # Sjøsamisk mat har mye fisk, og mange planter og bær er også viktige. # Er landskapet likt overalt?
3 # Hvorfor er klippfisk så vanlig i Portugal? # Den tålte lang transport på skip # Portugal har ikke noe hav å fiske i|Den var gratis for alle portugisere|Torsken svømmer dit om vinteren # Den passet også godt på fastedager uten kjøtt. # Hva trengte sjøfolk og katolske land?
3 # En restaurant kaller storfegryte med potet for «bidos». Hva er problemet? # Gjestene venter en rett med rein # Storfekjøtt kan ikke kokes i gryte|Det er aldri potet i samisk mat|Navnet er for vanskelig å stave # Man kan gjerne lage noe inspirert av bidos, men bør si det. # Hva forteller navnet?
3 # Poteten kom til Norge på 1700-tallet. Hvorfor ble den så viktig? # Den ga mye mat på lite jord # Den kunne tørkes til mel uten arbeid|Den smakte søtere enn sukker|Kongen forbød alle slags korn # Den hadde også C-vitamin, så færre fikk skjørbuk. # Hva trengte folk på en liten gård i nord?
3 # Hva er mest presist å skrive i en oppgave? # «Mange reindriftssamer lager bidos til fest.» # «Samene levde av bidos.»|«Alle samer elsker bidos.»|«Bidos er en gammel rett fra vikingene.» # Bruk nåtid, og si hvem det gjelder. # Hvilken setning unngår «alle» og fortid?
4 # Kaffeost lages både av samer, kvener og folk i Nord-Sverige og Finland. Hva viser det? # Naboer har delt og lært av hverandre # Noen må ha stjålet oppskriften|Osten er ikke tradisjon hos noen|Grensene har alltid gått der de går nå # Matkulturer følger sjelden landegrenser. # Hva skjer når folk bor nær hverandre lenge?
4 # På internatskolene bodde samiske barn borte fra familien, og ofte fikk de ikke snakke samisk. Hvorfor svekket det også mattradisjonene? # De fikk lære mindre av de voksne hjemme # Samisk mat kan ikke lages på en skole|Barna hadde bedt om å slippe maten|Reinen ga ikke kjøtt i de årene # Mye matkunnskap læres ved å være med og ved å kjenne ordene. Staten har senere beklaget fornorskingen. # Hvordan lærer man en rett som ikke står i noen kokebok?
4 # Pinnekjøtt er vanlig på Vestlandet og ribbe på Østlandet. Hva er en god forklaring? # Landskapet passet til ulike dyr # Det ble bestemt ved lov i 1814|Folk på Vestlandet tåler ikke svin|Det finnes ikke sau på Østlandet # Sauer passet i vest, mens kornbygdene hadde fôr til gris. Maten kommer av hva landskapet egner seg til. I dag spises begge deler i hele landet. # Hva slags jord og dyr var det i de to landsdelene?
4 # Hva er den viktigste likheten mellom suovas, spekeskinke og klippfisk? # Saltet hemmer bakteriene # De er alle laget av fisk|De må alltid spises helt rå|De kommer fra samme sted # Suovas blir saltet og så røykt. De tre har ulike råvarer, men samme prinsipp. # Hva er gjort med alle tre?
5 # Er taco norsk mat? Hvilket svar er best begrunnet? # Den kom fra Mexico, men fredagstacoen er blitt en tradisjon her # Nei, for en matrett kan aldri bli en del av et nytt lands kultur|Ja, for tacoen ble funnet opp av oljearbeidere i Stavanger|Nei, for det er bare mat helt uten krydder som er norsk # Også poteten var utenlandsk en gang. Det handler om hva folk gjør til sitt. # Hva skjedde med poteten?
5 # Klassen skal lage samisk mat 6. februar. Hva er den beste forberedelsen? # lete etter samiske kilder og spørre noen som kjenner maten # kle seg ut som reindriftssamer|bruke en oppskrift fra et tilfeldig nettsted uten navn|kalle vanlig lapskaus for bidos # Klær som kofte har betydning og er ikke kostymer. Kunnskapen bør komme fra dem som eier den. # Hvem kan mest om dette?
5 # Rakfisk kan være farlig hvis den lages feil. Hva er en klok måte å ta vare på tradisjonen på? # la fagfolk lage den, og lære hvorfor metoden virker # slutte å snakke om den, så ingen får lyst til å prøve|prøve seg fram på skolekjøkkenet til den lukter riktig|bruke mindre salt og mer varme, så den blir sunnere # Mindre salt og høyere temperatur kan gi botulisme. Kunnskap om metoden er en del av tradisjonen. # Hvordan kan maten være trygg uten å forsvinne?
5 # En kokebok vil vise «Norge på et fat» med fem retter. Hvilket utvalg viser mest av landet? # klippfisk, bidos, fårikål, motti og dal # fem ulike middager med svinekjøtt til jul|fem retter fra den samme dalen|fem slags kaker fra hele 1900-tallet # Det tar med kyst, vidde, innland, en minoritet og nyere innvandring. Dal er en linsegryte fra Sør-Asia. # Hvilket utvalg har flest landskap og folk?`,
  X: [
    [1.6, 1, 4, (r, n) => { const l = r.trekk(NOR, 4), x = l[0], v = r.hel(0, 2); if (v === 0) return { type: "valg", sp: `Hvilken rett er dette?\n\n{lilla:«${stor1(x[1])}»}`, svar: x[0], feil: l.slice(1).map(y => y[0]), losning: `${stor1(x[0])}: ${x[1]}, ${x[2]}.`, hint: `Et spor til: ${x[2]}.` }; if (v === 1) return { type: "valg", sp: `Hva er **${x[0]}**?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${stor1(x[0])}: ${x[1]}, ${x[2]}.`, hint: "Se om navnet røper en råvare eller en metode." }; return { type: "par", sp: "Hvilken beskrivelse hører til hver rett?", par: l.map(y => [stor1(y[0]), y[1]]), losning: l.map(y => `**${stor1(y[0])}:** ${y[1]}, ${y[2]}.`).join("\n") }; }],
    [1.3, 1, 5, (r, n) => { const l = r.trekk(NOS, 4), x = l[0]; return n > 1 && r.sjanse(.4) ? { type: "par", sp: "Hva betyr ordene?", par: l.map(y => [y[0], y[1]]), losning: l.map(nosl).join("\n") } : { type: "valg", sp: `Hva er **${x[0]}**?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: nosl(x), hint: "Tenk på bildene og ordene fra forklaringen." }; }],
    [1.5, 2, 5, (r, n) => { const D = [["reinkjøtt", 500, "g"], ["kraft", 10, "dl"], ["poteter", 4, ""], ["gulrøtter", 2, ""]], G = [["melk", 5, "dl"], ["smør", 50, "g"], ["gjær", 25, "g"], ["mel", 650, "g"]], b = r.sjanse(.5), x = r.av(b ? D : G), g = b ? 4 : 15, p = b ? r.av([6, 8, 10, 12, 14, 20]) : r.av([30, 45, 60, 75]), s = x[1] * p / g; return rt({ sp: `Oppskriften på **${b ? "bidos" : "gáhkku"}** er til **${g} ${b ? "personer" : "brød"}** og har ${x[2] ? `**${tall(x[1])} ${x[2]} ${x[0]}**` : `**${x[1]} ${x[0]}**`}.\n\nHvor ${x[2] ? "mye" : "mange"} trengs til **${p} ${b ? "personer" : "brød"}**?`, svar: s, enhet: x[2] || x[0], tol: .01, l: [[`${p}:${g}=${tall(p / g)}`, "ganger så mye"], [`${tall(p / g)}\\cdot${tall(x[1])}=${tall(s)}`, x[2] || x[0]]], hint: "Hvor mange ganger større er selskapet enn oppskriften?" }); }]
  ],
  rask: `Samisk festgryte # bidos # sodd|lapskaus|dal
Bare tørket fisk # tørrfisk # klippfisk|gravlaks|rakfisk
Saltet og tørket fisk # klippfisk # tørrfisk|lutefisk|røkelaks
Nasjonalretten # fårikål # ribbe|taco|sodd
Samefolkets dag # 6. februar # 17. mai|21. juni|1. mars
Ildstedet i lávvuen # árran # njálla|bidos|duodji
Brød stekt på takke # lefse # loff|knekkebrød|boller
Samisk håndverk # duodji # suovas|guolli|árran`
});

/* ============================== SAMMENLIGNE KJØKKEN ============================== */
FIG.mebrod = () => rad([[F.mat("flatbrod"), "Norge"], [F.rett("gahkku"), "Sápmi"], [F.mat("tortilla"), "Mexico"], [F.mat("naan"), "Sør-Asia"], [F.mat("pita"), "Midtøsten"], [F.rett("injera"), "Etiopia og Eritrea"]], 105);
FIG.menaan = () => F.bilde("naansteg", { navn: true });
FIG.metort = () => F.bilde("tortillasteg", { navn: true });
FIG.megrop = () => F.bilde("kokegrop", { navn: true });
FIG.mevarme = () => F.tabell([["Metode", "Hva fører varmen?", "Eksempler"], ["koking", "vann", "pho, bidos, borsj"], ["damping", "vanndamp", "couscous, dumplings"], ["wok", "svært varm panne og litt olje", "grønnsaker i strimler"], ["leirovn", "varm luft og varme vegger", "naan i tandoor"], ["jordovn", "varme steiner og damp", "hāngī, kokegrop"], ["langkoking", "saus under lokk", "tagine, fårikål"]]);
FIG.mechap = () => F.oppskrift({ tittel: "Chapati", porsjoner: 8, enhet: "brød", tid: "50 min", bilde: F.mat("lompe"), ting: [[5, "dl", "sammalt hvetemel, fint"], [4, "dl", "hvetemel"], [1, "ts", "salt"], [4, "dl", "lunkent vann"], ["", "", "litt mel til å kjevle med"]], utstyr: ["bolle", "kjevle", "tørr stekepanne", "rent håndkle"], steg: ["Bland mel og salt. Ha i vannet litt etter litt til deigen er myk, men ikke klissete.", "Elt i 5–8 minutter, og la deigen hvile under klede i 20 minutter.", "Del i 8 emner. Kjevle dem til tynne, runde leiver.", "Varm panna godt, uten olje.", "Stek til det kommer bobler, omtrent ett minutt. Snu, og stek ett minutt til.", "Legg brødene i et rent håndkle, så de holder seg myke."], tips: "Ingen gjær og ingen melk. Ved cøliaki kan dere lage maistortilla i stedet: masamel, vann og salt, flatet ut mellom bakepapir." });
const MEB = [
  ["naan", "Sør-Asia", "stekes på veggen i en leirovn", "hvetemel, ofte yoghurt og gjær"], ["tortilla av mais", "Mexico", "presses flat og stekes på en varm plate", "mais kokt med kalk"], ["injera", "Etiopia og Eritrea", "gjæret røre stekes bare på én side", "teff"], ["flatbrød", "Norge", "kjevles svært tynt, stekes sprøtt på takke og kan lagres lenge", "bygg, havre eller rug"], ["gáhkku", "Sápmi", "heves og stekes mykt i panne eller ved glør", "hvetemel, melk og gjær"], ["pita", "Midtøsten", "bakes så varmt at dampen lager en lomme", "hvetemel og gjær"], ["chapati", "Sør-Asia", "kjevles rundt uten gjær og stekes i tørr panne rett før det spises", "sammalt hvete og vann"]
];
const MEM = [
  ["couscous", "damping", "Små korn av hvetegryn blir møre i dampen over en gryte."], ["kimchi", "gjæring", "Bakterier lager melkesyre, så kålen blir syrlig og holder seg."], ["naan", "leirovn", "Deigen klistres til den varme veggen i tandooren."], ["hāngī", "jordovn", "Varme steiner og fuktig jord damper maten i flere timer."], ["ceviche", "syre", "Limesaften stivner proteinet i fisken, men gjør den ikke tryggere."], ["yoghurt", "gjæring", "Bakterier gjør melkesukker om til melkesyre."], ["surdeigsbrød", "gjæring", "Villgjær og melkesyrebakterier hever deigen og gir smak."], ["wokede grønnsaker", "rask steking", "Små biter og høy varme gir sprø grønnsaker på få minutter."], ["dumplings i bambuskurv", "damping", "Dampen gjør deigen myk uten at smaken blir vasket ut."], ["kokegrop fra jernalderen", "jordovn", "Steiner blir varmet i bålet og dekket med jord."], ["tagine", "langkoking", "Det høye lokket samler dampen, som renner ned igjen."], ["fårikål", "langkoking", "Kjøttet blir mørt etter to til tre timer på svak varme."]
];
lag({
  id: "mh10-metoder", kap: "Mat og kultur", navn: "Samme idé, ulike kjøkken", ikon: "🫓", om: "Sammenlign råvarer og metoder: flatbrød, gjæring, damping, jordovn og gryter.",
  forklar: () => [
    { t: "Et flatt brød som du kan pakke rundt maten. Tenkte du på tortilla, lefse, naan eller injera? Nesten hele verden har funnet på den **samme ideen**, med det som vokste rundt dem.", f: FIG.mebrod() },
    { t: "Når du sammenligner, kan du bruke fire spørsmål:\n• Hvilken **råvare** er brukt, og hvorfor akkurat den?\n• Hvilken **metode** gir varme eller holdbarhet?\n• Hva slags **utstyr** og brensel hadde folk?\n• Hvordan blir maten **spist**?" },
    { t: "**Naan** klistres til veggen i en glovarm leirovn, en tandoor. Høy varme gir store bobler på et minutt. **Flatbrød** kjevles tynt og stekes helt tørt, så det kunne ligge i stabburet hele vinteren. I bunnen er begge mel og vann, men behovene var ulike.", f: FIG.menaan() },
    { t: "I Mexico kokes maisen med litt **kalk** før den males. Da slipper skallet, deigen henger sammen, og kroppen får tak i vitamin B3. Mange steder i Europa og USA ble folk syke da maisen ble tatt i bruk **uten** kunnskapen om kalken. Oppskrifter kan bære på viten.", f: FIG.metort() },
    { t: "**Gjæring** finnes overalt: kimchi i Korea, injera i Etiopia, yoghurt i mange land, surdeig og rakfisk i Norge. Små organismer lager syre eller gass. Det gir smak, luft og holdbarhet." },
    { t: "**Varmen** kan komme fra vann, damp, fett, luft eller stein. Der det var lite ved, ble maten kuttet smått og stekt raskt. Der ilden likevel brant hele dagen, fikk gryta stå.", f: FIG.mevarme() },
    { t: "Den eldste ovnen er et hull i bakken. I en **kokegrop** ligger maten på varme steiner under jord og torv. Arkeologer finner slike groper over hele Norge, og maorier på New Zealand lager fortsatt **hāngī** til store fester.", f: FIG.megrop() },
    { t: "Lag chapati, og legg merke til hva du **ikke** trenger: gjær, stekeovn eller hevetid. Sammenlign med gáhkku og tortilla: Hvilken er mykest, hvilken holder lengst, og hvilken passer best til å øse med?", f: FIG.mechap() }
  ],
  B: `1 # gjæring # at små organismer gjør sukker om til syre, gass eller alkohol
1 # damping # å varme mat i damp over kokende vann
1 # tandoor # leirovn der brød stekes på veggen
2 # wok # rund panne til rask steking på høy varme
2 # tagine # leirgryte med høyt, kjegleformet lokk
2 # teff # svært lite korn som mye brukes i Etiopia
3 # nixtamalisering # å koke mais med kalk før den males
3 # surdeig # deig som heves av villgjær og melkesyrebakterier
3 # jordovn # grop der maten blir varm av steiner og damp
4 # melkesyrebakterier # bakterier som gjør maten sur og hemmer andre bakterier
4 # basisvare # mat som gir mye av energien, som ris eller mais`,
  P: `1 # Flate brød finnes i mange kulturer # Tortilla er det eneste flate brødet i verden
1 # Gjæring kan få maten til å holde seg lenger # Gjæret mat er alltid ødelagt
2 # Folk brukte kornet som vokste der de bodde # Alle kulturer har brukt hvete til brød
2 # I wok er det viktig med høy varme og små biter # I wok bør alt ligge lenge på lav varme
3 # Å koke mais med kalk gjør vitamin B3 tilgjengelig # Kalken brukes bare for å gi farge
3 # Damping bevarer mye av fargen og smaken # Damping gir sprø og brun overflate
4 # Lime og sitron stivner protein, men dreper ikke alle bakterier # Rå fisk i limesaft er like trygg som kokt fisk
4 # Et kjøkken har ofte flere tradisjoner i samme land # Hvert land har ett kjøkken som er likt overalt
5 # Like løsninger kan oppstå flere steder uten at noen har kopiert # Når to retter ligner, må den ene være en etterligning`,
  K: `1 # Slik lages naan. Sett stegene i rekkefølge. # Bland deigen|La den heve|Form flate leiver|Klistre dem til veggen i ovnen|Ta dem ut og spis dem varme # I vanlig stekeovn kan en varm bakestein gjøre jobben.
2 # Slik lages maistortilla fra bunnen. Sett stegene i rekkefølge. # Kok maisen med kalk|Skyll og mal den til deig|Lag baller|Press dem flate|Stek på en varm, tørr plate|Fyll og brett # Deigen heter masa.
4 # Du skal sammenligne to matretter i en oppgave. Sett arbeidet i rekkefølge. # Velg to retter med noe felles|Lag en tabell med råvare, metode, utstyr og bruk|Fyll ut fra gode kilder|Finn likheter og forskjeller|Forklar hvorfor de er blitt slik # «Hvorfor» er det som gir høy måloppnåelse.`,
  Y: `1 # I en [tandoor|wok|tagine] stekes brødet på veggen. I en [wok|tandoor] røres maten på høy varme. # Leirovnen brukes blant annet til naan.
2 # Ved gjæring lager bakterier [melkesyre|sukker|kalk]. Det gjør maten [syrlig|søt] og mer [holdbar|farlig]. # Yoghurt og kimchi er eksempler.
3 # Couscous blir mør av [damp|olje|røyk], mens grønnsaker i wok blir sprø av [høy varme|mye vann]. # Metoden bestemmer teksturen.
4 # Mais ble kokt med [kalk|eddik|salt]. Uten det kunne folk som levde nesten bare av mais, mangle [vitamin B3|vitamin C|jod]. # Sykdommen heter pellagra.`,
  S: [
    { n: [1, 4], sp: "Hvilken metode er brukt?", k: ["Damping", "Gjæring", "Langkoking", "Jordovn"], antall: 5, t: MEM.filter(x => ["damping", "gjæring", "langkoking", "jordovn"].includes(x[1])).map(x => `${["damping", "gjæring", "langkoking", "jordovn"].indexOf(x[1])} # ${x[0]} # ${stor1(x[0])}: ${x[2]}`).join("\n"), hint: "Kommer endringen av damp, bakterier, lang tid i gryta eller varme steiner?" },
    { n: [2, 5], sp: "Hvilken basisvare er retten bygd på?", k: ["Ris", "Hvete", "Mais"], t: `0 # sushi
0 # jollof
0 # biryani
1 # couscous
1 # naan
1 # pasta
1 # pita
2 # ugali
2 # taco
2 # polenta
2 # tamales`, hint: "Tenk på hvilket korn som vokser der retten kommer fra." }
  ],
  I: [
    { b: "naansteg", n: [1, 3], tr: "I hvilket steg ser du at @? Trykk på det.", sp: "Hva skjer i det steget spørsmålstegnet viser?", d: `1 # naandeig # deigen blandes # mel, vann, yoghurt og gjær
1 # naanheve # deigen hever # gjæren lager gass, så deigen blir luftig
2 # naanform # leivene formes # de skal være flate, så de blir ferdige fort
2 # tandoor # brødet stekes # det klistres til den varme veggen
3 # naanut # brødet tas ut # det er ferdig etter omtrent et minutt` },
    { b: "tortillasteg", n: [3, 5], tr: "I hvilket steg ser du at @? Trykk på det.", sp: "Hva skjer i det steget spørsmålstegnet viser?", d: `1 # maiskoke # maisen kokes med kalk # skallet løsner, og vitamin B3 blir tilgjengelig
2 # masa # deigen males # den kokte maisen blir til masa
2 # tortillapresse # deigen presses flat # ballene blir til tynne, runde leiver
3 # comal # leivene stekes # på en flat plate uten fett
3 # tacofyll # lefsa fylles # kjøtt, bønner, grønnsaker eller saus` }
  ],
  Q: `1 # Hva har naan, tortilla og lefse felles? # De er flate brød # De er laget av poteter|De må stekes i leirovn|De kommer fra samme land # Ideen er lik, men råvarene er ulike. # Hvordan ser de ut?
1 # Hvorfor er grønnsakene i en wok skåret i små biter? # De blir ferdige på få minutter # De skal ligne på konfetti|Panna er for liten til hele|Små biter har mer sukker # Store biter blir brente utenpå og rå inni. # Hvor lenge er de i panna?
1 # Hva brukes en dampkurv til? # å varme mat over kokende vann # å tørke kryddere|å bake kaker i ovn|å lagre brød # Maten ligger over vannet, ikke i det. # Hvor kommer varmen fra?
1 # Hvilken mat er laget ved gjæring? # yoghurt # potetmos|omelett|havregrøt # Bakterier gjør melka tykk og syrlig. # Hvilken er litt sur?
2 # Hvorfor er norsk flatbrød så tynt og tørt? # Det skulle kunne lagres lenge # Det skulle være lett å tygge|Det skulle ligne på papir|Man hadde bare litt mel til hvert # Uten vann kan ikke mugg og bakterier vokse. # Hva trengte folk før vinteren?
2 # Hva er spesielt med injera fra Etiopia? # Røra gjærer før den stekes # Den er laget av kokte poteter|Den stekes i mye varmt smult|Den er alltid søt og myk som kake # Teffrøra gjærer i ett til fire døgn. Hullene suger opp saus. # Hva får røra til å boble?
2 # Hva er forskjellen på å koke og å dampe brokkoli? # Koking trekker ut mer vitaminer # Damping tar alltid flere timer|Kokt brokkoli blir mye sprøere|Damping krever både olje og salt # Vannløselige vitaminer lekker ut i kokevannet. # Hvor ligger brokkolien i de to metodene?
2 # Hva gjør det høye lokket på en tagine? # Dampen samles og renner ned i maten # Røyken slipper ut|Maten blir sprø på toppen|Gryta blir lettere å løfte # Derfor trengs det lite vann, og det passer godt i tørre områder. # Hvor blir det av dampen?
3 # Hvorfor ble mange syke da de levde mest av mais uten å koke den med kalk? # De fikk for lite vitamin B3 # Maisen var giftig|De fikk i seg for mye kalk|Mais mangler energi # Metoden fra Mexico og Mellom-Amerika gjorde vitaminet tilgjengelig. # Hva gjør kalken med maisen?
3 # Hva er en god forklaring på at mye mat i Kina tradisjonelt blir skåret smått og stekt raskt? # Det sparer brensel # Det er lettere å telle bitene|Alle grønnsaker er små der|Kniver var forbudt # Bitene passer dessuten godt til spisepinner. # Hva koster det å ha ild lenge?
3 # Hva har surdeigsbrød og kimchi felles? # Melkesyrebakterier gir syrlig smak # De er laget av kål|De må spises samme dag|De inneholder mye fisk # Mikrobene gjør jobben, men råvarene er helt ulike. # Hvem lager syren?
3 # Ceviche er rå fisk i limesaft. Hvorfor er den ikke «kokt»? # Syren dreper ikke alle bakterier # Lime inneholder egentlig ikke syre|Fisken blir ikke fast av saften|Den må stå i to dager før den er rå # Heller ikke parasitter dør av syren. Villfisk som skal spises rå, må derfor ha vært frosset først. # Hva gjør varme som syre ikke gjør?
4 # Pierogi i Polen, manty i Sentral-Asia og jiaozi i Kina er alle fylte deigputer. Hva er den mest forsiktige konklusjonen? # Ideen kan ha reist fra sted til sted # Kina har stjålet hele ideen fra Polen|Alle tre er funnet opp av samme kokk|Likheten er helt uten betydning for oss # Handelsveier knyttet områdene sammen. Ideen kan også ha oppstått flere steder, for vi vet ikke alt om opphavet. # Kan du bevise hvem som var først?
4 # Hvordan påvirker råvaren metoden når du lager brød av teff eller mais i stedet for hvete? # Uten gluten blir brødet flatt # Uten hvete må alt stekes i fett|Slike brød kan ikke stekes|Deigen blir svart uten hvete # Glutennettet i hvete holder på gassen. Derfor er mange brød uten hvete flate. # Hva holder på luften i et hvetebrød?
4 # Hva er **best** å ha med når du sammenligner bidos og borsj? # råvare, metode, klima og når retten blir spist # hvilken som er finest på bilde|hvor mange bokstaver navnet har|hvilken du har lyst på akkurat nå # Bidos har reinkjøtt og kokes i egen kraft. Borsj har rødbeter og ofte rømme. Begge passer i kalde strøk. # Hva forklarer hvorfor rettene er blitt slik?
4 # Hvorfor er en jordovn praktisk når mange skal spise samtidig? # Den har plass til svært mye mat # Den er raskere enn en mikrobølgeovn|Maten er kald når gjestene kommer|Den er lett å bære med på reise # Steinene holder på varmen i timevis uten at noen må røre i ei gryte. Slik mat samler folk om både arbeidet og måltidet. # Hvor stor kan en grop være?
5 # Du vil lage naan uten tandoor. Hva etterligner den best? # en tykk bakestein på høyeste varme i ovnen # en kjele med kokende vann|mikrobølgeovn i ti minutter|kjøleskapet over natta # Du trenger en flate som er glovarm, og høy varme ovenfra. # Hva er det tandooren gir brødet?
5 # En elev skriver: «Indisk mat er sterk, og norsk mat er mild.» Hva er den beste rettelsen? # «Mat i India varierer mye, og ikke alt er sterkt.» # «Indisk mat er alltid mild.»|«Norsk mat er sterkest i verden.»|«Man kan ikke si noe om mat i andre land.» # India har mange kjøkken. Unngå å gjøre én rett til hele landet. # Hvor mange kjøkken har et land med over en milliard mennesker?
5 # Hvilken sammenligning forklarer mest? # «Begge brødene er flate, men flatbrødet er tørt fordi det skulle lagres, mens chapati spises fersk.» # «Begge brødene er flate, og begge er gode, men det ene er litt større enn det andre på bildet mitt.»|«Flatbrød er fra Norge, og chapati er fra Sør-Asia, så de er veldig ulike på alle måter.»|«Chapati er best, for det er mykere, og jeg liker myke brød bedre enn harde.» # Den viser en likhet, en forskjell og en **grunn**. # Hvilken setning svarer på hvorfor?
5 # Du skal lage en rett fra et kjøkken du ikke kjenner. Hva viser mest respekt? # fortelle hvor den er fra, og hva du har endret # si til gjestene at din utgave er den ekte|gi den et nytt og morsomt navn på norsk|la være å fortelle hvor oppskriften kommer fra # Da får de som eier tradisjonen, æren, og gjestene vet hva de får. # Hva ville du ønsket hvis noen lagde din families rett?`,
  X: [
    [1.7, 1, 5, (r, n) => { const l = r.trekk(MEB, 4), x = l[0], v = r.hel(0, 2); if (v === 0) return { type: "par", sp: "Hvordan blir hvert brød laget?", par: l.map(y => [stor1(y[0]), y[2]]), losning: l.map(y => `**${stor1(y[0])}** (${y[1]}): ${y[2]}. Laget av ${y[3]}.`).join("\n") }; if (v === 1) return { type: "valg", sp: `Hvor er **${x[0]}** mest kjent fra?`, svar: x[1], feil: r.trekk([...new Set(MEB.map(y => y[1]))].filter(y => y !== x[1]), 3), losning: `${stor1(x[0])}: ${x[1]}. Det ${x[2].replace(/^gjæret røre stekes/, "lages av gjæret røre som stekes")}.`, hint: `Det er laget av ${x[3]}.` }; return { type: "valg", sp: `Hvilket brød er dette?\n\n{lilla:«${stor1(x[2])}.»}\n\nDet er laget av ${x[3]}.`, svar: x[0], feil: l.slice(1).map(y => y[0]), losning: `${stor1(x[0])} fra ${x[1]}: ${x[2]}. Laget av ${x[3]}.`, hint: "Se på kornet først." }; }],
    [1.3, 2, 5, (r, n) => { const x = r.av(MEM), g = r.trekk(["damping", "gjæring", "leirovn", "jordovn", "syre", "rask steking", "langkoking"].filter(y => y !== x[1] && ![/damping|jordovn|langkoking/, /gjæring|syre/, /leirovn|rask/].some(q => q.test(y) && q.test(x[1]))), 3); return n > 3 && r.sjanse(.5) ? { type: "valg", sp: `Hvilken forklaring passer til **${x[0]}**?`, svar: x[2], feil: r.trekk(MEM.filter(y => y[1] !== x[1]), 3).map(y => y[2]), losning: `${x[2]} Metoden er ${x[1]}.`, hint: `Metoden er ${x[1]}.` } : { type: "valg", sp: `Hvilken metode er brukt til **${x[0]}**?`, svar: x[1], feil: g, losning: `${stor1(x[1])}. ${x[2]}`, hint: "Tenk på hva som endrer råvaren: damp, syre, bakterier eller tørr varme?" }; }],
    [1.2, 2, 5, (r, n) => { const b = r.av([12, 16, 20, 24, 28, 32]), x = r.av([["mel", 9, "dl"], ["vann", 4, "dl"], ["salt", 1, "ts"]]), s = x[1] * b / 8, m = 9 * b / 8 * 60; return n > 3 && r.sjanse(.5) ? rt({ sp: `Til **8 chapati** går det **9 dl mel**. Én desiliter veier omtrent **60 g**.\n\nHvor mange gram mel trengs til **${b} brød**?`, svar: m, enhet: "g", l: [[`${b}:8=${tall(b / 8)}`, "ganger oppskriften"], [`${tall(b / 8)}\\cdot9=${tall(9 * b / 8)}`, "dl mel"], [`${tall(9 * b / 8)}\\cdot60=${tall(m)}`, "gram"]], tol: 1, hint: "Finn antall desiliter først." }) : rt({ sp: `Oppskriften til **8 chapati** har **${x[1]} ${x[2]} ${x[0]}**.\n\nHvor mye trengs til **${b} brød**?`, svar: s, enhet: x[2], tol: .01, l: [[`${b}:8=${tall(b / 8)}`, "ganger oppskriften"], [`${tall(b / 8)}\\cdot${x[1]}=${tall(s)}`, x[2]]], hint: "Hvor mange ganger oppskriften må du lage?" }); }]
  ],
  rask: `Leirovn til naan # tandoor # wok|tagine|takke
Korn i injera # teff # ris|mais|rug
Mais males til # masa # tahini|dal|pesto
Koreansk gjæret kål # kimchi # surkål|coleslaw|pho
Varme fra kokende vann # damping # steking|grilling|røyking
Gryte med høyt lokk # tagine # wok|tandoor|paella
Bakterier lager syre # gjæring # tørking|frysing|steking
Kornet i couscous # hvete # ris|mais|teff`
});

/* ============================== RÅVARER PÅ REISE ============================== */
const VER = [
  ["poteten", "Andesfjellene i Sør-Amerika", "Andesfjellene", -13, -72, "Inkaene og folkene før dem dyrket hundrevis av sorter i fjellet."], ["maisen", "Mexico", "Mexico", 19, -99, "Folk der laget mais av et vilt gress for omtrent 9000 år siden."], ["chilien", "Mexico", "Mexico", 19, -99, "Portugisiske skip tok den med til India på 1500-tallet."],
  ["kaffen", "Etiopia", "Etiopia", 8, 38.5, "Derfra gikk den til Jemen og videre til resten av verden."], ["hveten", "Midtøsten", "Midtøsten", 34, 42, "Bønder begynte å dyrke den for mer enn 10 000 år siden."], ["kikertene", "Midtøsten", "Midtøsten", 34, 42, "De er grunnlaget for hummus og falafel."],
  ["teen", "Sør-Kina", "Kina", 26, 105, "Britene ble store kjøpere på 1700-tallet."], ["risen", "Kina", "Kina", 26, 105, "Den er hovedmat for omtrent halve verden."], ["soyaen", "Kina", "Kina", 26, 105, "I dag dyrkes mye av den i Brasil og USA."],
  ["svart pepper", "Sør-India", "Sør-India", 11, 77, "Den var så dyr i Europa at sjøfolk lette etter nye veier dit."], ["nelliken", "Molukkene i Indonesia", "Molukkene", -2, 128, "Lenge vokste den bare på noen få øyer."], ["muskaten", "Molukkene i Indonesia", "Molukkene", -2, 128, "Europeiske land kriget om øyene der den vokste."]
];
const VEH = { Mexico: "Det er i Nord-Amerika.", Andesfjellene: "Det er i Sør-Amerika.", Etiopia: "Det er øst i Afrika.", "Midtøsten": "Det er der Asia, Afrika og Europa møtes.", Kina: "Det er øst i Asia.", "Sør-India": "Det er i Asia, sør for Himalaya.", Molukkene: "Det er på øyer sørøst i Asia." };
const VEPKT = [["Andesfjellene", -13, -72], ["Mexico", 19, -99], ["Etiopia", 8, 38.5], ["Midtøsten", 34, 42], ["Sør-India", 11, 77], ["Kina", 26, 105], ["Molukkene", -2, 128]];
FIG.vekart = () => F.kart("verden", { punkt: [["potet", -13, -72], ["mais, chili", 19, -99], ["kaffe", 8, 38.5, "rod", "v"], ["hvete", 34, 42, "rod", "v"], ["pepper", 11, 77, "rod", "h"], ["ris, te", 28, 105, "rod", "h"], ["nellik", -2, 128, "rod", "h"]], alt: "Verdenskart med opprinnelsesstedet til potet, mais, chili, kaffe, hvete, pepper, ris, te og nellik." });
FIG.vebytte = () => F.tabell([["Fra Amerika", "Til Amerika"], ["potet, mais, tomat", "hvete, ris"], ["chili, paprika", "sukkerrør, kaffe"], ["bønner, kakao", "ku, gris, høne"]]);
FIG.vesukker = () => F.kart("verden", { linje: [{ p: [[50, -3], [8, -2]], farge: "bla", pil: true }, { p: [[6, -2], [15, -61]], farge: "rod", pil: true }, { p: [[20, -62], [49, -6]], farge: "gronn", pil: true }], utsnitt: [-10, -95, 62, 25], tekst: [["varer", 28, -22, "bla"], ["mennesker som slaver", 4, -34, "rod"], ["sukker", 42, -48, "gronn"]], alt: "Trekanthandelen over Atlanterhavet: varer til Afrika, mennesker som slaver til Amerika og sukker til Europa." });
FIG.vekrydder = () => F.bilde("krydderveien", { navn: true });
FIG.vesha = () => F.oppskrift({ tittel: "Shakshuka", porsjoner: 4, tid: "35 min", bilde: F.rett("shakshuka"), ting: [[2, "ss", "rapsolje"], [1, "", "løk"], [2, "", "røde paprikaer"], [3, "fedd", "hvitløk"], [2, "ts", "spisskummen"], [1, "ts", "paprikapulver"], [2, "bokser", "hakkede tomater (à 400 g)"], [0.5, "ts", "salt"], [8, "", "egg"], ["", "", "persille og grovt brød"]], utstyr: ["stor stekepanne med lokk", "kokkekniv", "sleiv"], steg: ["Skjær løk og paprika i strimler, og finhakk hvitløken.", "Stek løk og paprika mykt i oljen, omtrent 8 minutter.", "Rør inn hvitløk og krydder, og stek i ett minutt til.", "Ha i tomat og salt. La sausen småkoke i 10 minutter, til den er tykk.", "Lag åtte groper i sausen, og knekk et egg i hver.", "Legg på lokk, og la eggene trekke i 6–8 minutter, til hviten er fast.", "Dryss over persille, og server med brød."], tips: "Uten egg: Varm to bokser kikerter i sausen. Ved cøliaki: glutenfritt brød." });
lag({
  id: "mh10-verden", kap: "Mat og kultur", navn: "Råvarer på reise", ikon: "🧭", om: "Hvor maten kom fra først, hvordan den reiste, og hva reisen kostet.",
  forklar: () => [
    { t: "Italia uten tomat. India uten chili. Norge uten potet. For 550 år siden var det slik. Ingen av plantene fantes i disse landene. Hvordan ble de til **nasjonalretter**?", f: FIG.vekart() },
    { t: "Planter og dyr ble tatt i bruk av mennesker på noen få steder: hvete i Midtøsten, ris i Kina, mais i Mexico, potet i Andesfjellene. Derfra gikk de fra nabo til nabo, med karavaner og med skip." },
    { t: "Etter 1492 ble reisen verdensomspennende. Skip fraktet planter og dyr begge veier over Atlanterhavet. På noen hundre år endret matfatet seg på alle kontinenter.", f: FIG.vebytte() },
    { t: "**Krydder** var noe av det mest verdifulle som fantes. Nellik og muskat vokste bare på noen øyer i dagens Indonesia. Ønsket om å tjene på handelen drev europeere ut på havet, og det førte til krig og kolonier.", f: FIG.vekrydder() },
    { t: "**Sukker** er den mørkeste historien. For å dyrke sukkerrør i Amerika ble over tolv millioner afrikanere tvunget om bord i skip som slaver. Mange døde underveis. Danmark-Norge deltok også, og hadde egne sukkerøyer i Karibia. Billig sukker i Europa var betalt med andres frihet.", f: FIG.vesukker() },
    { t: "I dag reiser maten raskere enn noen gang. Soya fra Brasil blir til fôr i Norge, og norsk fisk går til hele verden. Spørsmålene er de samme som før: Hvem tjener, hvem gjør arbeidet, og hva skjer med naturen der maten vokser?" },
    { t: "Når noen flytter, tar de med seg smaken av hjemmet. De bytter ut det de ikke finner, og en ny rett blir til. Slik er pizza, curry og taco blitt annerledes på hvert sted. **Endring er regelen, ikke unntaket.**" },
    { t: "Lag shakshuka, en rett som er kjent i Nord-Afrika og Midtøsten. Tomat og paprika kom fra Amerika, og høna fra Sørøst-Asia. Sett en knappenål på kartet for hver ingrediens. Hvor mange verdensdeler er det i panna?", f: FIG.vesha() }
  ],
  B: `1 # opprinnelsessted # stedet der en plante eller et dyr først ble tatt i bruk
1 # krydder # tørkede plantedeler som gir smak
1 # handelsvei # rute som kjøpmenn og varer fulgte
2 # koloni # område som blir styrt av et annet land
2 # plantasje # stor gård som dyrker én vare for salg
2 # eksport # varer som selges til andre land
3 # columbiansk utveksling # flytting av planter og dyr over Atlanteren etter 1492
3 # trekanthandelen # handel med varer, slaver og sukker mellom Europa, Afrika og Amerika
3 # Silkeveien # gamle handelsruter mellom Kina og Middelhavet
4 # globalisering # at verden knyttes tettere sammen gjennom handel, reiser og kultur
4 # monopol # at bare én får selge en vare`,
  P: `1 # Tomaten kom til Italia fra Amerika # Tomaten har alltid vokst i Italia
1 # Poteten ble først dyrket i Andesfjellene # Poteten kommer opprinnelig fra Irland
2 # Chili kom til India på 1500-tallet # Indisk mat har hatt chili i alle tider
2 # Kaffe kommer opprinnelig fra Etiopia # Kaffe kommer opprinnelig fra Italia
3 # Sukkerplantasjene i Amerika var bygd på slavearbeid # Sukker ble billig fordi det vokste vilt
3 # Matretter endrer seg når folk flytter # En rett er bare ekte hvis den aldri har endret seg
4 # Danmark-Norge deltok i slavehandelen # Norge har ikke hatt noe med slavehandel å gjøre
4 # Europeiske land brukte vold for å få makt over krydderøyene # Krydderhandelen var alltid fredelig og rettferdig
5 # Nye planter ga mer mat, men endret også natur og samfunn # At planter ble flyttet, hadde bare gode følger`,
  K: `1 # Følg chilien. Sett leddene i rekkefølge. # Folk i Mexico dyrker chili|Skip tar med planten over Atlanteren|Portugisere frakter den til India|Chili blir vanlig i indiske gryter # Chilien nådde India på 1500-tallet, kort tid etter at sjøveien dit var funnet.
3 # Sett hendelsene i rekkefølge, eldst først. # Folk i Midtøsten begynner å dyrke hvete|Karavaner frakter varer langs Silkeveien|Columbus kommer til Karibia i 1492|Poteten blir vanlig i Norge|Containerskipet blir tatt i bruk # Hvete: over 10 000 år siden. Silkeveien: fra rundt 100 f.Kr. Potet: 1700- og 1800-tallet. Container: 1950-årene.
4 # Trekanthandelen: Sett leddene i rekkefølge fra Europa. # Skip seiler til Vest-Afrika med våpen, tøy og metall|Mennesker blir tatt om bord som slaver|Skipet krysser Atlanteren|De som overlever, må arbeide på plantasjer|Sukkeret blir sendt til Europa # Over tolv millioner mennesker ble ført bort. Tallene er anslag fra skipslister.`,
  Y: `1 # Poteten kommer fra [Sør-Amerika|Irland|Kina], og kaffen fra [Etiopia|Brasil|Italia]. # Brasil dyrker mest kaffe i dag, men planten kom dit på 1700-tallet.
2 # Etter [1492|1814|1066] ble planter fraktet over [Atlanterhavet|Middelhavet]. Tomat og mais gikk til [Europa|Amerika]. # Hvete, ris og kveg gikk den andre veien.
3 # Nellik og muskat vokste på [Molukkene|Island|Kypros]. Den som hadde makt over øyene, hadde [monopol|demokrati] på varen. # Det betyr at bare én fikk selge.
4 # Sukker ble dyrket på [plantasjer|små familiegårder] i Karibia av mennesker som var [slaver|leilendinger]. Det gjorde sukkeret [billigere|sunnere] i Europa. # Prisen ble betalt av noen andre.`,
  S: [
    { n: [1, 4], sp: "Hvilken vei gikk maten over Atlanterhavet etter 1492?", k: ["Fra Amerika til Europa", "Fra Europa til Amerika"], t: `0 # potet
0 # mais
0 # tomat
0 # chili
0 # kakao
0 # kalkun
1 # hvete
1 # ku
1 # gris
1 # høne
1 # sukkerrør
1 # kaffe`, hint: "Hvilke planter og dyr fantes i Europa, Asia og Afrika fra før?" },
    { n: [3, 5], sp: "Er dette en positiv eller en negativ følge av at matplanter ble spredt over verden?", k: ["Positiv", "Negativ"], t: `0 # Flere sorter mat gjorde kostholdet mer variert.
0 # Potet ga mye mat på lite jord i kalde land.
0 # Nye retter oppstod der kulturer møttes.
1 # Mennesker ble tvunget til å arbeide på plantasjer.
1 # Skog ble hogd for å dyrke én vare for salg.
1 # Sykdommer fulgte med skipene og tok livet av mange urfolk.
1 # Hele land ble avhengige av å selge én vare.`, hint: "Hvem fikk det bedre, og hvem fikk det verre?" }
  ],
  I: [{ b: "krydderveien", n: [1, 5], sp: "Hvilket krydder viser spørsmålstegnet?", d: `1 # pepper # pepper # små, svarte korn fra Sør-India
1 # kanel # kanel # bark som er rullet sammen
2 # gurkemeie # gurkemeie # gult pulver av en rot, vanlig i karri
2 # nellik # nellik # tørkede blomsterknopper fra Molukkene
3 # kardemomme # kardemomme # grønne kapsler med frø, vanlig i boller
3 # muskat # muskat # en hard kjerne som rives
2 # paprika # paprika # rødt pulver av en frukt fra Amerika` }],
  Q: `1 # Hvilken av disse kommer opprinnelig fra Amerika? # tomat # løk|ris|kaffe # Tomaten kom til Europa på 1500-tallet. # Hvilken fantes ikke i Europa før 1492?
1 # Hvor ble poteten først dyrket? # i Andesfjellene # i Irland|i Tyskland|på Jæren # Den kom til Norge på 1700-tallet. # Tenk på høye fjell i Sør-Amerika.
1 # Hvorfor var krydder så dyrt i Europa i middelalderen? # Det kom langveisfra # Det var forbudt å bruke det|Ingen likte smaken av det|Det måtte spises samme dag # Hver kjøpmann på veien skulle tjene litt. # Hvor vokste det?
1 # Hva kan skje med en matrett når folk flytter til et nytt land? # Den blir laget med nye råvarer # Den slutter å smake|Den må få et nytt land i navnet|Den blir alltid mildere # Man bruker det man finner, og retten endrer seg. # Finnes alle ingrediensene i den nye butikken?
2 # En film fra Roma i år 100 viser folk som spiser pasta med tomatsaus. Hva er galt? # Tomaten var ikke kommet til Europa ennå # Romerne spiste aldri varm mat om kvelden|Byen Roma fantes ikke på den tida|Italienske tomater kan ikke bli til saus # Slike feil kalles anakronismer: noe er plassert i feil tid. # Når kom tomaten?
2 # Hvor vokste nellik og muskat i gamle dager? # på noen få øyer i Indonesia # nesten over hele Europa|i oaser midt i Sahara|på åkrer langs norskekysten # Derfor kunne den som hadde makt over øyene, ta svært høye priser. # Hvor lå «krydderøyene»?
2 # Hvilken plante ble tatt med **til** Amerika? # hvete # mais|kakao|potet # Hvete kom fra Midtøsten via Europa. # Hvilken ble dyrket i Midtøsten først?
2 # Hva betyr det at mais ble «temmet»? # Folk sådde frø fra de beste plantene # Den ble bundet fast, så den ikke falt|Den sluttet å vokse av seg selv|Den ble gitt til dyr i stedet for folk # Det ville gresset hadde bittesmå kolber. Etter tusenvis av år ble de store. # Hvilke frø ville du sådd neste år?
3 # Hvorfor ble sukker så mye billigere i Europa på 1700-tallet? # Slaver ble tvunget til å dyrke det # Sukkerrør begynte å vokse i England|Folk sluttet å like søtt|Skipene ble drevet av motor # Arbeidet var ubetalt for eieren, men kostet mennesker frihet, helse og liv. # Hvem gjorde arbeidet på plantasjene?
3 # Hvordan deltok Danmark-Norge i trekanthandelen? # Skip fraktet slaver til egne kolonier # Landet nektet all handel med sukker|Landet dyrket sukkerrør på Jylland|Landet solgte bare tørrfisk til Kina # Øyene St. Thomas, St. Jan og St. Croix i Karibia var kolonier under kongen i København. # Hvilke kolonier hadde kongen?
3 # Mange tror at paprika kommer fra Ungarn. Hva er riktig? # Planten er fra Amerika, men ble viktig i ungarsk mat # Paprika er en ungarsk oppfinnelse uten plante|Paprika kom fra Norge|Paprika vokste i Ungarn før folk kom dit # At en råvare er typisk for et land, betyr ikke at den kom derfra. # Er opphav og tradisjon det samme?
3 # Etter 1492 døde svært mange av urfolkene i Amerika. Hva var en viktig årsak? # nye sykdommer fra Europa # for mye mais|at potetene ble borte|at kaffen var giftig # Folk hadde ingen motstandskraft mot kopper og meslinger. Krig og tvangsarbeid gjorde det verre. # Hva mer enn planter ble med på skipene?
4 # Irland var avhengig av nesten bare potet da en plantesykdom kom i 1845. Hva lærer vi av det? # Det er farlig å satse på én sort mat # Potet er en dårlig matplante|Plantesykdommer rammer bare Irland|Man bør aldri dyrke mat fra andre land # Omtrent én million døde. Mat ble samtidig eksportert fra landet, så politikk spilte også inn. # Hva hadde de å falle tilbake på?
4 # Et land lever av å selge kakao. Hva er en risiko? # Hele landet rammes når prisen faller # Kakao kan ikke eksporteres|Innbyggerne får for mye sjokolade|Kakao vokser for fort # Mange tidligere kolonier ble bygd opp rundt én vare, og det preger dem fortsatt. # Hva skjer med inntektene når verden betaler mindre?
4 # Hvem får vanligvis **minst** av prisen på en plate sjokolade? # bonden som dyrket kakaoen # butikken som solgte den|fabrikken som laget den|staten som tok avgift # Derfor finnes ordninger for rettferdig handel. # Hvem står lengst unna kunden?
4 # Tikka masala er blitt kalt Storbritannias nasjonalrett. Hvordan kan det forklares? # Folk fra Sør-Asia tilpasset mat til gjester i nytt land # Den ble laget av romerne|Den er en gammel rett fra Skottland før 1492|Storbritannia har samme klima som India # Retten viser hvordan innvandring lager nye tradisjoner. # Hva skjer når to matkulturer møtes?
5 # Hvordan bør vi snakke om sukkerets historie i mat og helse? # fortelle ærlig om dem som betalte prisen # hoppe over den, for det er så lenge siden nå|si at alle som spiser sukker i dag, har skyld|bare snakke om hvor godt det er # Kunnskap om fortiden hjelper oss å stille spørsmål om arbeid og pris i dag. # Hvilket svar er ærlig uten å skylde på noen?
5 # «Vi bør bare spise mat som opprinnelig er norsk.» Hva er det beste svaret? # Da måtte også poteten og hveten bort # Det er enkelt, for all mat i butikken er norsk|Det er lurt, for mat fra andre land er alltid farlig|Det er umulig, for ingen planter vokser i Norge # Nesten alt vi dyrker, kom en gang utenfra. Man kan likevel ha gode grunner til å velge mat dyrket i Norge. # Hvilke planter i norske åkrer har reist hit?
5 # Hvilket spørsmål er best til en undersøkelse av en råvares reise? # Hvem dyrket den, og hvem tjente på den? # Hvilken farge har den når den er moden?|Synes de fleste at den smaker godt?|Hvor mange gram veier en vanlig pakke? # Spør også hvem som fraktet den. Spørsmålet åpner for historie, arbeid, makt og miljø. # Hvilket spørsmål kan gi mer enn ett ord til svar?
5 # Quinoa ble populært i Europa, og prisen steg i Bolivia. Hva er en rimelig drøfting? # Bønder tjente mer, men maten ble dyrere for andre # Det var bare bra, for nesten alle i Bolivia er bønder|Det var bare dårlig, for eksport er alltid galt|Det betydde ingenting, for quinoa er bare et krydder # De fleste bøndene fikk mer å leve av, men andre måtte betale mer for basismaten sin. Senere falt prisen igjen. Det viser hvor utsatt man er når moten bestemmer. # Hvem selger, og hvem må kjøpe?`,
  X: [
    [2, 1, 5, (r, n) => { const x = r.av(VER), v = n < 3 ? r.hel(0, 1) : r.hel(0, 2); if (v < 2 && r.sjanse(.7)) { const p = [x[2], ...r.trekk(VEPKT.map(y => y[0]).filter(y => y !== x[2]), n < 3 ? 2 : 4)]; return { type: "kart", sp: `Hvor ble **${x[0]}** først dyrket? Trykk på punktet.`, kart: "verden", punkt: VEPKT.filter(y => p.includes(y[0])), svar: x[2], losning: `${stor1(x[0])} kommer fra ${x[1]}. ${x[5]}`, hint: VEH[x[2]] }; } const f = r.trekk([...new Set(VER.map(y => y[1]))].filter(y => y !== x[1] && !(/Kina/.test(y) && /Kina/.test(x[1]))), 3).filter((y, i, a) => !(/Kina/.test(y) && a.slice(0, i).some(z => /Kina/.test(z)))); return { type: "valg", sp: `Hvor kommer **${x[0]}** opprinnelig fra?`, svar: x[1], feil: f, losning: `${stor1(x[1])}. ${x[5]}`, hint: "Tenk på hvor planten ble dyrket først, ikke hvor den er vanligst i dag." }; }],
    [1.3, 2, 5, (r, n) => { const [v, km] = r.av([["Kaffe fra Etiopia", 11520], ["Te fra Kina", 20160], ["Bananer fra Ecuador", 10800], ["Kakao fra Ghana", 8640], ["Pepper fra India", 12960], ["Ris fra Thailand", 17280]]), f = r.av([20, 24, 30, 32, 36, 40].filter(f => km / f % 24 === 0 || n > 3)), t = km / f, d = t / 24; return rt({ sp: `**${v}** skal **${tall(km)} km** med skip. Skipet går **${f} km/t** døgnet rundt.\n\nHvor mange **døgn** tar turen?${d % 1 ? " Rund av til én desimal." : ""}`, svar: rund(d, 1), enhet: "døgn", tol: .06, l: [[`${tall(km)}:${f}=${tall(rund(t, 1))}`, "timer"], [`${tall(rund(t, 1))}:24${lik(d, rund(d, 1))}${tall(rund(d, 1))}`, "døgn"]], etter: "Farten og avstanden er omtrentlige.", hint: "Finn antall timer først. Et døgn har 24 timer." }); }],
    [1, 3, 5, (r, n) => { const H = [["Columbus kom til Karibia", 1492], ["klippfiskproduksjonen startet i Kristiansund", 1691], ["James Lind prøvde sitrus mot skjørbuk", 1747], ["potetpesten kom til Irland", 1845], ["fårikål ble kåret til nasjonalrett", 1972]], [a, b] = r.trekk(H, 2).sort((p, q) => p[1] - q[1]); return rt({ sp: `I ${a[1]} skjedde dette: ${a[0]}.\nI ${b[1]} skjedde dette: ${b[0]}.\n\nHvor mange år gikk det mellom?`, svar: b[1] - a[1], enhet: "år", l: [[`${b[1]}-${a[1]}=${b[1] - a[1]}`, "år"]], hint: "Trekk det eldste årstallet fra det nyeste." }); }]
  ],
  rask: `Poteten kom fra # Andesfjellene # Irland|Kina|Etiopia
Kaffen kom fra # Etiopia # Brasil|Italia|Kina
Maisen kom fra # Mexico # India|Norge|Tyrkia
Hveten kom fra # Midtøsten # Mexico|Peru|Japan
Teen kom fra # Kina # England|Kenya|Mexico
Nelliken kom fra # Molukkene # Hellas|Mexico|Egypt
Columbus nådde Karibia # 1492 # 1066|1814|1691
Bare én får selge # monopol # koloni|eksport|import`
});

/* ============================== MAT OG IDENTITET ============================== */
const HOY = [
  ["jul", "ribbe, pinnekjøtt eller fisk", "festjul", "kristendom, og en familiefest for mange som ikke er religiøse"], ["id al-fitr", "søtsaker, gryter og dadler", "festid", "islam, når fastemåneden ramadan er slutt"], ["diwali", "søtsaker som laddu og barfi", "festdiwali", "hinduisme, og feires også av sikher og jainister"], ["nouruz", "urteris med fisk og et bord med sju ting på s", "festnouruz", "persisk nyttår ved vårjevndøgn"], ["påske", "egg og lam", "festpaske", "kristendom"], ["samefolkets dag", "bidos og gáhkku", "festsame", "samisk nasjonaldag 6. februar"], ["pesach", "usyret brød, matza", null, "jødedom, til minne om utvandringen fra Egypt"]
];
const REG = [
  ["En gjest spiser halal.", "kikertgryte med ris", "gryte med svinekjøtt", "Svin er ikke halal. Annet kjøtt må være halalslaktet, så plantemat er ofte enklest."], ["En gjest spiser kosher.", "bakt potet med salat", "reker i fløtesaus", "Skalldyr er ikke kosher, og kjøtt og melk holdes hver for seg. Spør gjesten om kjøkkenutstyret også må være kosher."], ["En gjest er hindu og spiser ikke storfe.", "dal med naan", "hamburger av storfe", "Kua er hellig for mange hinduer. Mange er også vegetarianere, så spør."],
  ["En gjest er veganer.", "falafel med hummus og salat", "omelett med urter", "En veganer spiser ikke noe fra dyr, heller ikke egg, melk og honning."], ["En gjest er vegetarianer.", "grønnsakslasagne", "fiskesuppe", "De fleste vegetarianere spiser verken kjøtt eller fisk."], ["En gjest faster før ortodoks påske.", "linsesuppe med brød", "ostesmørbrød", "I fasten lar mange være å spise kjøtt, egg og melk."], ["En gjest har cøliaki.", "taco med maislefser", "pasta av hvete", "Gluten i hvete, rug og bygg skader tarmen ved cøliaki."]
];
FIG.idfest = () => F.bilde("hoytidsmat", { navn: true });
FIG.idfro = () => F.bilde("frokostverden", { navn: true });
FIG.idskikk = () => F.bilde("bordskikk", { navn: true });
FIG.idboller = () => F.oppskrift({ tittel: "Boller med kardemomme", porsjoner: 12, enhet: "boller", tid: "2 t", bilde: F.rett("boller"), ting: [[500, "g", "hvetemel"], [3, "dl", "melk"], [75, "g", "smør"], [0.75, "dl", "sukker"], [25, "g", "fersk gjær"], [1, "ts", "kardemomme"], [0.25, "ts", "salt"], [1, "dl", "rosiner, om dere vil"]], utstyr: ["bakebolle", "stekebrett med bakepapir", "bakepensel"], steg: ["Smelt smøret, ha i melka, og varm til den er lunken.", "Rør ut gjæren, og bland inn sukker, salt, kardemomme og mel.", "Elt deigen til den er smidig, omtrent 10 minutter i maskin. Ha i rosinene til slutt.", "La den heve til dobbel størrelse, 45–60 minutter.", "Form 12 boller, legg dem på brettet, og etterhev i 20 minutter. Pensle med litt melk.", "Stek midt i ovnen på 225 °C i 8–10 minutter."], tips: "Uten melk: havredrikk og melkefri margarin. Ved cøliaki: egen glutenfri oppskrift. Kardemommen kom langs handelsveiene fra India." });
FIG.idvenn = () => F.kilde("Hver fredag lager vi samosa hjemme. Da vi flyttet, fant vi ikke de riktige bladene, så mamma bruker spinat. Søsteren min sier det er feil. Jeg synes det smaker som hjemme.", { slag: "brev", hvem: "en ungdom på 15 år", tenkt: true });
lag({
  id: "mh10-identitet", kap: "Mat og kultur", navn: "Mat, identitet og fellesskap", ikon: "🫂", om: "Hva maten forteller om hvem vi er, hvor vi hører til, og hvem vi vil være med.",
  forklar: () => [
    { t: "Tenk på en lukt som tar deg rett tilbake til et kjøkken du kjenner. Vafler på et klubbhus? Karri i en oppgang? Mat setter seg i minnet. Derfor er den også en del av **hvem vi er**.", f: FIG.idvenn() },
    { t: "Mat kan fortelle om familie, sted, tro, generasjon, vennegjeng og meninger. Den samme personen kan ha **mange** slike tilhørigheter: samisk festmat hos besteforeldrene, taco med laget og vegansk lunsj på skolen." },
    { t: "**Høytider** samler folk rundt faste retter. Smaken er den samme år etter år, og nettopp det er poenget. Men husk: Ingen høytid feires likt i alle hjem.", f: FIG.idfest() },
    { t: "**Måten vi spiser på**, forteller også noe. Pinner, hender, bestikk eller felles fat krever hver sin ferdighet og har hver sine regler for høflighet. Ingen måte er finere enn en annen.", f: FIG.idskikk() },
    { t: "Måltider kan **åpne** og **stenge**. Å by på mat sier: Du hører til her. Men et bord der noen ikke kan spise noe, sier det motsatte, selv om ingen mente det. Å le av andres matpakke gjør vondt fordi det rammer mer enn maten." },
    { t: "Pass på **merkelappene**. «Italienere spiser pizza» sier lite om 59 millioner mennesker. Skriv heller «mange» og «ofte», og la folk fortelle selv. Frokostene på tegningen er eksempler, ikke regler.", f: FIG.idfro() },
    { t: "Noen lager **ny** identitet med mat: ungdom som velger vegetarisk av hensyn til klimaet, byer som finner tilbake til gamle sorter, eller familier som blander to kjøkken. Tradisjon er noe vi gjør, ikke bare noe vi har." },
    { t: "Lag boller sammen, og fortell mens deigen hever: Hvilken lukt minner deg om noe godt? Du velger selv hva du vil dele. Skriv én setning som kunne stått på et kort ved siden av fatet.", f: FIG.idboller() }
  ],
  B: `1 # identitet # opplevelsen av hvem du er, og hvor du hører til
1 # fellesskap # gruppe der man hører sammen
1 # gjestfrihet # å ta godt imot andre og by dem på noe
2 # høytid # dag eller tid med særlig betydning, ofte religiøs
2 # faste # å la være å spise all mat eller noe mat i en periode
2 # tilhørighet # følelsen av å være en del av noe
3 # stereotypi # forenklet bilde av en hel gruppe mennesker
3 # symbol # noe som står for noe annet enn seg selv
3 # rituale # handling som gjøres på samme måte hver gang og har en mening
4 # kulturell appropriasjon # når noen låner fra en annen kultur uten respekt eller forståelse
4 # integrering # å bli en del av et samfunn og samtidig beholde noe av sitt eget`,
  P: `1 # En person kan høre til flere matkulturer samtidig # Alle har bare én matkultur
1 # Å spise sammen kan styrke et fellesskap # Det spiller ingen rolle hvem man spiser sammen med
2 # Det er vanlig og høflig å spise med hendene mange steder # Å spise med hendene er alltid dårlig bordskikk
2 # Folk som tilhører samme religion, kan ha ulike matvaner # Alle i samme religion spiser likt
3 # «Mange» og «ofte» er mer presise ord enn «alle» # Det er enklest og riktigst å skrive «alle»
3 # Mat kan være et symbol på noe viktig # Matza er bare et vanlig knekkebrød uten mening for noen
4 # En tradisjon kan være kort og likevel bety mye # Noe må være minst hundre år for å være en tradisjon
4 # Kommentarer om andres mat kan såre # Å kalle andres mat ekkel er bare en ærlig mening uten virkning
5 # Mat kan både samle og holde noen utenfor # Mat gjør alltid at folk kommer nærmere hverandre`,
  K: `1 # En gjest er usikker på hvordan retten spises. Hva er en fin rekkefølge? # Ønsk velkommen|Fortell hva retten heter|Vis hvordan du pleier å spise den|Si at det er greit å gjøre det på sin egen måte # Da blir ingen stående fast eller flau.
3 # Du skal intervjue en person om en matrett som betyr noe for hen. Sett arbeidet i rekkefølge. # Spør om lov, og fortell hva svarene skal brukes til|Still åpne spørsmål|Lytt og noter|Les opp det du har skrevet, så hen kan rette|Lag retten eller teksten # Den som deler, skal bestemme hva som blir fortalt.
4 # En elev har fått stygge ord om matpakka si. Hva gjør du? Sett det i en lur rekkefølge. # Si tydelig fra at det ikke er greit|Sett deg ved siden av den som ble rammet|Spør hvordan det går|Snakk med en voksen på skolen # Skolen har plikt til å gjøre noe når noen blir krenket.`,
  Y: `1 # Følelsen av å være en del av noe heter [tilhørighet|faste|eksport]. Et måltid kan gi den når alle [kan spise noe|spiser det samme]. # Alle trenger ikke spise likt, men alle må få plass.
2 # I ramadan faster mange muslimer fra [daggry til solnedgang|kveld til morgen]. Måltidet etter solnedgang heter [iftar|pesach|diwali]. # Barn, syke og gravide er blant dem som kan la være.
3 # Et forenklet bilde av en hel gruppe er en [stereotypi|tradisjon|identitet]. Den unngår du ved å skrive [mange|alle]. # Folk i samme gruppe er ulike.
4 # Usyret brød til pesach er et [symbol|allergen]. Det minner om at folk måtte [dra i hast|vente lenge], før deigen rakk å heve. # Fortellingen står i 2. Mosebok.`,
  S: [
    { n: [1, 3], sp: "Hvilken høytid hører maten mest til?", k: ["Jul i Norge", "Id", "Samefolkets dag"], t: `0 # ribbe
0 # pinnekjøtt
0 # pepperkaker
0 # lutefisk
1 # dadler og baklava
1 # maamoul, små kaker med dadler
1 # kjøtt som deles med fattige
2 # bidos
2 # gáhkku
2 # tørket reinkjøtt og kaffe`, hint: "Hvor og når har du hørt om maten?" },
    { n: [2, 5], sp: "Åpner setningen for fellesskap, eller stenger den?", k: ["Åpner", "Stenger"], t: `0 # «Den lukter spennende. Hva er det i den?»
0 # «Vi har laget en utgave uten nøtter også.»
0 # «Vil du vise oss hvordan dere lager den?»
0 # «Du trenger ikke smake hvis du ikke har lyst.»
0 # «Sett deg her, det er plass.»
1 # «Æsj, spiser du sånt?»
1 # «Her spiser vi norsk mat.»
1 # «Alle må smake på alt.»
1 # «Kan du ikke bare plukke ut kjøttet?»
1 # «Du er sikkert vant til sterkere mat, du.»`, hint: "Hvordan ville det føltes å høre setningen?" }
  ],
  I: [
    { b: "bordskikk", n: [1, 2], sp: "Hvilken måte å spise på viser spørsmålstegnet?", d: `1 # pinner # spisepinnene # vanlig blant annet i Kina, Japan, Korea og Vietnam
1 # hender # hendene # vanlig mange steder i Afrika og Asia, og til taco og pizza
1 # bestikk # kniven og gaffelen # vanlig blant annet i Europa
1 # felles # det felles fatet # alle tar av det samme, og måltidet blir et samarbeid` },
    { b: "frokostverden", n: [2, 5], sp: "Hvilket eksempel viser spørsmålstegnet?", d: `1 # norge # frokosten fra Norge # brød med pålegg og melk
1 # japan # frokosten fra Japan # ris, misosuppe og fisk
2 # tyrkia # frokosten fra Tyrkia # mange små skåler med oliven, ost, tomat og te
2 # mexico # frokosten fra Mexico # tortilla med egg, bønner og saus
3 # india # frokosten fra India # flatt eller dampet brød med linser eller saus
3 # etiopia # frokosten fra Etiopia # injera med gryte og kaffe` }
  ],
  Q: `1 # Hvorfor lager mange familier den samme maten hver jul eller id? # Smaken gir minner og tilhørighet # Butikken har bare én rett da|Det er påbudt ved lov|Andre retter er forbudt # Det som gjentas, blir en tradisjon. # Hva føler man når alt er «som det pleier»?
1 # En medelev har med mat du ikke kjenner. Hva er en fin måte å spørre på? # «Hva heter den retten?» # «Hvorfor lukter det sånn her?»|«Kan du sette deg et annet sted?»|«Spiser dere bare slikt?» # Vær nysgjerrig uten å dømme. # Hvilket spørsmål ville du likt å få?
1 # Hva er riktig om å spise med hendene? # Det er vanlig og høflig mange steder # Det er bare for små barn|Det er bare lov utendørs|Det er alltid uhygienisk # Mange steder brukes høyre hånd, og alle vasker hendene først. # Hvordan spiser du taco?
1 # Hva betyr **gjestfrihet**? # å ta godt imot dem som kommer # å spise fort|å reise på besøk ofte|å slippe å rydde # I mange kulturer er det en ære å by på mat og drikke. # Hvem er det gjestfriheten gjelder?
2 # Når faster mange muslimer i ramadan? # fra daggry til solnedgang # bare på fredager|i ett helt døgn av gangen|fra midnatt til morgen # Om kvelden samles mange til iftar. Barn, syke og gravide kan la være. # Når spiser de iftar?
2 # Noen har skrevet: «Kinesere spiser med pinner.» Hvordan blir setningen mer presis? # «Mange i Kina spiser med pinner.» # «Alle i Asia spiser med pinner.»|«Kinesere kan ikke bruke gaffel.»|«Pinner er det beste bestikket.» # «Mange» åpner for at folk er ulike. # Hvilket ord mangler?
2 # Hva kan en matrett være for en som har flyttet fra et annet land? # et minne om stedet hen kom fra # et bevis på at hen ikke trives|noe hen må slutte med|en hemmelighet # Mange beskriver smaken av barndom som en trygghet. # Hva tar man med seg når man flytter?
2 # Hvorfor er det lurt å sette kort med navn og innhold ved siden av rettene? # Alle ser hva de kan spise uten å måtte spørre # Maten holder seg varm|Gjestene spiser mindre|Det er lett å huske hvem som laget maten # Den som har allergi eller regler for mat, slipper oppmerksomhet. # Hvem har mest nytte av kortet?
3 # Klassen skal ha «kulturdag» og ber den ene eleven med foreldre fra Somalia om å «ta med mat fra hjemlandet sitt». Hva er problemet? # Eleven har ikke valgt den rollen selv # Somalisk mat er vanskelig å ta med seg|Det er forbudt å ta med mat til skolen|Bare lærere kan lage mat til andre # Eleven blir gjort til representant for et helt land. Kanskje føler hen seg mest hjemme med vafler. La alle velge selv hva de vil dele. # Hvem har bestemt hva som er elevens identitet?
3 # Hva er et **symbol** ved et måltid? # egg i påsken som tegn på nytt liv # salt i pastavannet|en kniv til å skjære brød|en serviett til å tørke seg med # Egget står for noe mer enn seg selv. # Hva betyr noe annet enn det er?
3 # Bestemor lager lefse på takke, barnebarnet kjøper ferdig og fyller den med hummus. Hva er skjedd med tradisjonen? # Den lever videre i en ny form # Den er ødelagt for alltid|Den er blitt ulovlig|Den har aldri vært en tradisjon # Mange tradisjoner har overlevd nettopp fordi de har endret seg. # Spises det fortsatt lefse?
3 # Hvorfor kan «jeg spiser alt, jeg er ikke kresen» gjøre en gjest med regler for mat ukomfortabel? # Det kan høres ut som at regler er kresenhet # Det betyr at maten er bortkastet|Det er umulig å spise alt|Gjesten blir sulten av det # Tro, allergi og overbevisning er noe annet enn smak. # Hva sier setningen om dem som ikke kan spise alt?
4 # En restaurant selger «ekte samisk opplevelse» med oppdiktede ritualer og kostymer. Hva er innvendingen? # De tjener på en kultur uten å vise den riktig # Samisk mat kan ikke selges|Gjester liker ikke opplevelser|Restauranter må bare ha italiensk mat # Mange samer selger mat og opplevelser på egne vilkår. Det avgjørende er kunnskap, respekt og hvem som bestemmer. # Hvem eier fortellingen, og hvem tjener på den?
4 # Hva er forskjellen på et **krav** og en **preferanse** ved bordet? # Et krav må følges av hensyn til helse eller tro # Et krav er noe man sier høyt|En preferanse er viktigere enn allergi|Det er ingen forskjell # «Jeg tåler ikke melk» og «jeg er ikke så glad i tomat» trenger ulike løsninger. Begge kan møtes med høflighet. # Hva skjer hvis det ikke blir fulgt?
4 # En ungdom velger vegetarmat selv om resten av familien ikke gjør det. Hva kan valget handle om? # verdier, klima, dyr eller smak # at hen ikke vil være med familien|at hen må være syk eller svak|at kjøtt er forbudt for unge # Mat kan vise hva vi mener. God løsning: Lag en grunnrett alle kan bygge videre på. # Hva kan mat si om meningene våre?
4 # Hvorfor kan felles fat gi en annen stemning enn egen tallerken? # Man må se på hverandre og dele # Maten blir alltid varmere|Man slipper å vaske hendene|Alle får like mye uten å tenke # I Etiopia og Eritrea spiser mange injera av samme fat. Noen gir hverandre den første biten som en vennlig gest. # Hva må man gjøre når maten står i midten?
5 # «Vi må ta vare på norske mattradisjoner, så vi bør ikke servere utenlandsk mat i kantina.» Hva er den beste innvendingen? # Det ene utelukker ikke det andre # Norsk mat er ikke god nok for en kantine|Tradisjoner er uten verdi|Kantiner kan bare servere brød # Kantina kan ha fårikål én uke og dal den neste. Mye norsk mat kom selv utenfra. # Må man velge?
5 # Klassen skal vise «hvem vi er» gjennom et måltid. Hvilken idé tar best vare på alle? # Hver gruppe velger en rett som betyr noe for dem, og sier hvorfor # Alle lager den retten læreren liker best|Elever med innvandrerbakgrunn lager maten, resten spiser|Klassen stemmer fram én rett som skal stå for alle # Da kan noen velge vafler, andre samosa, og ingen blir satt i bås. # Hvem bestemmer hva som blir fortalt?
5 # En turist filmer en familie som spiser med hendene, og legger det ut med en latterfjes-emoji. Hvorfor er det ikke greit? # Familien har ikke sagt ja til det # Det er ikke lov å filme mat på reise|Videoen er sikkert altfor lang|Man bør bare filme bygninger # To ting er galt: Hen mangler samtykke og viser forakt for en vanlig skikk. # Hvordan ville du opplevd det?
5 # Hvilken tekst på et menykort sier mest om identitet og fellesskap? # «Suppa bestefar kokte når båten kom inn. Nå koker vi den når laget har vunnet.» # «Suppe med fisk, potet, gulrot, løk, melk, salt, pepper og litt persille på toppen.»|«Verdens beste suppe, kåret av kokken selv med ti av ti mulige poeng!»|«Fiskesuppe. Serveres varm. Ta gjerne skål og skje fra bordet ved siden av.» # Den binder sammen to generasjoner og et nytt fellesskap. Allergener må selvsagt også stå på kortet. # Hvilken tekst forteller hvem og når?`,
  X: [
    [1.6, 1, 5, (r, n) => { const l = r.trekk(HOY, 4), x = l[0], v = r.hel(0, 2); if (v === 0) return { type: "par", sp: "Hvilken mat er vanlig hos mange til hver høytid?", par: l.map(y => [stor1(y[0]), y[1]]), losning: l.map(y => `**${stor1(y[0])}** (${y[3]}): ${y[1]}.`).join("\n") + "\nIngen høytid feires likt i alle hjem." }; if (v === 1 && l.some(y => y[2])) { const z = l.find(y => y[2]); return { type: "valg", sp: "Bordet er et eksempel på hvordan mange feirer. Hvilken høytid er det?", fig: F.bilde(z[2], {}), svar: z[0], feil: l.filter(y => y !== z).map(y => y[0]), losning: `${stor1(z[0])}: ${z[3]}. Mange spiser ${z[1]}.`, hint: `Her kan det være ${z[1]}.` }; } return { type: "valg", sp: `Hva slags høytid er **${x[0]}**?`, svar: x[3], feil: r.trekk(HOY.filter(y => y !== x && !(/^(jul|påske)$/.test(x[0]) && /^(jul|påske)$/.test(y[0]))), 3).map(y => y[3]), losning: `${stor1(x[0])}: ${x[3]}. Mange spiser ${x[1]}.`, hint: `Mange spiser ${x[1]}.` }; }],
    [1.7, 1, 5, (r, n) => { const x = r.av(REG), f = REG.filter(y => y !== x); if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: `${x[0]} Hva passer **ikke** å servere?`, svar: x[2], feil: [x[1], ...({ "En gjest er veganer.": ["linsesuppe med ris", "bakt potet med bønner"], "En gjest har cøliaki.": ["ris og grønnsaker", "omelett med salat"], "En gjest spiser kosher.": ["linsesuppe", "fruktsalat"], "En gjest faster før ortodoks påske.": ["bønnegryte", "fruktsalat"] }[x[0]] || ["linsesuppe med ris", "bakt potet med bønner"])], losning: `${stor1(x[2])} passer ikke. ${x[3]}`, hint: "Se på hver ingrediens. Hvilken er problemet?" }; return { type: "valg", sp: `${x[0]} Hva er det klokeste du kan gjøre?`, svar: "spørre hva hen spiser, i god tid", feil: r.trekk(["si at hen kan ta med egen mat", "gjette ut fra hva du har lest", "lage en egen rett bare til hen uten å si noe", "servere som vanlig og be hen plukke bort resten"], 3), losning: `Spør i god tid. ${x[3]} Folk følger regler på ulike måter, så bare gjesten vet svaret.`, hint: "Hvem vet best hva gjesten kan spise?" }; }]
  ],
});

/* ============================== ET MÅLTID SOM FORTELLER NOE ============================== */
const VES = [["hummus med pitabrød", ["hvete", "sesam"]], ["fiskesuppe med fløte", ["fisk", "melk"]], ["speilegg med salat", ["egg"]], ["linsegryte med ris", []], ["vafler med rømme", ["hvete", "egg", "melk"]], ["ovnsbakte rotgrønnsaker", []], ["pannacotta med bær", ["melk"]], ["fruktsalat", []], ["pesto med cashewnøtter og ost", ["nøtter", "melk"]], ["kyllingwok med soyasaus", ["soya", "hvete"]], ["taco med maislefser og bønner", []], ["kokte reker med sitron", ["skalldyr"]]], VEA = ["hvete", "egg", "melk", "fisk", "nøtter", "sesam"];
FIG.vebord = () => F.bilde("maltid", { navn: true });
FIG.vemeny = () => F.kilde("LIHKKU BEIVVIIN! (gratulerer med dagen, nordsamisk)\n\nBidos: reinkjøtt, potet, gulrot. Lagd etter oppskriften til bestemora til en av oss.\nBidos uten kjøtt: vår egen variant med bønner. Den er ikke tradisjonell.\nGáhkku: inneholder hvete og melk.\nMultekrem: inneholder melk.\n\nSpør oss gjerne om historien bak rettene.", { slag: "Menykort", tittel: "6. februar", hvem: "en 10. klasse", tenkt: true });
FIG.vehummus = () => F.oppskrift({ tittel: "Hummus til deling", porsjoner: 6, enhet: "som smårett", tid: "15 min", bilde: F.rett("hummus"), ting: [[2, "bokser", "kikerter (à ca. 240 g avrent)"], [1, "ss", "tahini (sesampasta)"], [0.5, "", "sitron, saften"], [2, "fedd", "hvitløk"], [1, "dl", "olivenolje eller rapsolje"], [0.5, "ts", "spisskummen"], [0.5, "ts", "salt"], ["", "", "litt av kikertvannet"]], utstyr: ["stavmikser eller hurtigmikser", "sil", "vid skål"], steg: ["Sil av kikertene, og spar litt av vannet.", "Ha alt i mikseren, og kjør til hummusen er helt glatt.", "Er den for tykk, rører du inn litt kikertvann.", "Smak til med mer salt og sitron.", "Stryk den ut i en vid skål. Lag en grop med skjeen, og hell litt olje i gropa.", "Pynt med noe som viser hva som er i: hele kikerter og litt spisskummen."], tips: "Tahini er laget av sesam, som er et allergen. Bytt med mer olje om noen ikke tåler det. Server med pita og grønnsaksstaver." });
FIG.veplan = () => F.tabell([["Når", "Hva", "Hvem"], ["to uker før", "spørre om allergi og regler for mat", "vertene"], ["én uke før", "prøvelage, skrive menykort", "kokkene"], ["dagen før", "handle, dekke på, lage kald mat", "alle"], ["samme dag", "varmmat, ta imot gjester", "alle"], ["etterpå", "rydde, dele rester, evaluere", "alle"]]);
FIG.vetre = () => rad([[F.mat("kikerter"), "smak som bærer en historie"], [F.bilde("bordskikk", { nr: false }), "en måte å spise på"], [F.bilde("maltid", { nr: false }), "noen å spise sammen med"]], 170);
lag({
  id: "mh10-vertskap", kap: "Mat og kultur", navn: "Et måltid som forteller noe", ikon: "🕯️", om: "Planlegg, lag og hold et måltid der maten sier noe om hvem dere er.",
  forklar: () => [
    { t: "Dere skal ha gjester. Ikke bare servere mat, men **fortelle noe**. Hva skal de vite om dere når de går? Det spørsmålet kommer før menyen.", f: FIG.vebord() },
    { t: "Et måltid snakker på tre måter samtidig: gjennom **smaken**, gjennom **måten vi spiser på** og gjennom **samværet**. Felles fat midt på bordet sier noe annet enn ferdige porsjoner.", f: FIG.vetre() },
    { t: "Start med **tema**: «Mat fra gata vår», «Det vi lagde i 6. klasse», «6. februar» eller «Høst på fjorden». Et godt tema er smalt nok til å bli en fortelling, og åpent nok til at alle i gruppen kjenner seg igjen." },
    { t: "Spør gjestene om **allergi, tro og overbevisning** i god tid. Lag helst én meny der de fleste rettene passer for alle. Da slipper noen å sitte med en egen tallerken på siden." },
    { t: "Et **menykort** gjør to jobber. Det sier hva som er i maten, og det forteller hvorfor den er på bordet. Vær ærlig om hva dere har endret, og om hvor dere har funnet kunnskapen.", f: FIG.vemeny() },
    { t: "Bruk **anretningen** til å fortelle: et stort fat til deling, granbar fra skogen ved skolen (ikke i maten), en duk en bestefar har brodert. Få ting med mening slår mye pynt." },
    { t: "Fordel **ansvar**. Noen ønsker velkommen, noen passer varm mat over 60 °C, noen ser etter den som sitter alene. Vertskap er å legge merke til folk.", f: FIG.veplan() },
    { t: "Prøv på liten skala: Lag hummus i en stor skål, sett den midt på bordet, og la tre personer dele. Fortell hvor retten er vanlig. Etterpå skriver du ned: Hva fortalte maten, og hva måtte dere selv si?", f: FIG.vehummus() }
  ],
  B: `1 # vertskap # den eller de som tar imot og har ansvar for gjestene
1 # menykort # kort som sier hva som blir servert
1 # tema # det måltidet skal handle om
2 # anretning # måten maten blir lagt opp på
2 # felles fat # mat som settes midt på bordet, så alle deler
2 # allergen # stoff i maten som kan gi en allergisk reaksjon
3 # formidle # å få andre til å forstå eller oppleve noe
3 # evaluere # å vurdere hva som gikk bra, og hva som kan bli bedre
3 # ramme # rom, lys, musikk og tid rundt måltidet
4 # inkludere # å sørge for at alle er med på like vilkår
4 # dokumentere # å vise hva du har gjort, med tekst, bilder eller lyd`,
  P: `1 # Et menykort bør si hvilke allergener som er i maten # Allergi er gjestens eget problem
1 # Verten bør ønske gjestene velkommen # Vertens jobb er ferdig når maten er lagd
2 # Det er lurt å spørre om allergi i god tid # Det holder å spørre når maten står på bordet
2 # Felles fat kan få folk til å snakke sammen # Måten maten serveres på, betyr ingenting for stemningen
3 # Et smalt tema gjør det lettere å fortelle noe tydelig # Jo flere temaer, jo bedre blir måltidet
3 # Dere bør si fra når dere har endret en tradisjonell rett # Gjestene bør få høre at alt er helt ekte, uansett
4 # God evaluering nevner både noe som virket, og noe å endre # Evaluering betyr å gi seg selv en karakter
4 # En rett uten kjøtt kan være hovedretten for alle # Gjester som ikke spiser kjøtt, må få en egen rett
5 # Vertskap kan formidles uten dyr mat # Et måltid må koste mye for å være gjestfritt`,
  K: `1 # Sett arbeidet i rekkefølge. # Velg tema|Spør gjestene om allergi og regler for mat|Lag meny|Handle|Lag maten|Ta imot gjestene # Menyen må vente til dere vet hva gjestene kan spise.
2 # Gjestene kommer. Hva gjør verten? Sett det i rekkefølge. # Ønsker velkommen|Viser hvor de kan henge fra seg og vaske hender|Forteller hva som er i rettene|Ber dem forsyne seg|Takker for besøket # Informasjon om innholdet kommer før noen tar mat.
4 # Dere skal dokumentere og vurdere måltidet. Sett arbeidet i rekkefølge. # Skriv ned målet før dere begynner|Ta bilder og notater underveis|Spør gjestene hva de fikk ut av måltidet|Sammenlign svarene med målet|Skriv hva dere ville gjort annerledes # Uten et mål er det ingenting å vurdere mot.`,
  Y: `1 # Den som tar imot gjester, er [vert|leverandør|kelner]. Gjestene får vite hva de spiser, på [menykortet|kvitteringen]. # Et menykort kan være håndskrevet.
2 # Spør om allergi [før|etter] at menyen er bestemt. Varm mat holdes over [60 °C|20 °C|100 °C]. # Under 60 °C kan bakterier begynne å vokse.
3 # Å få andre til å forstå noe heter å [formidle|marinere]. Et smalt [tema|budsjett] gjør det lettere. # «Mat fra gata vår» er smalere enn «mat fra hele verden».
4 # Når dere vurderer måltidet opp mot målet, [evaluerer|anretter] dere. Bruk svar fra [gjestene|reklamen]. # De som var der, vet hva de forstod.`,
  S: [
    { n: [1, 4], sp: "Hva hører tiltaket mest til?", k: ["Formidle noe om dere", "Passe på gjestene", "Holde maten trygg"], t: `0 # fortelle hvem som lærte dere retten
0 # et menykort med historien bak maten
0 # musikk dere selv har valgt
0 # en duk med mønster fra hjemstedet
1 # hilse på alle som kommer
1 # sette seg hos en som sitter alene
1 # en plass med god plass til rullestol
2 # måle at gryta er over 60 °C
2 # egne skjeer til hvert fat
2 # sette kald mat i kjøleskapet til den skal serveres`, hint: "Handler det om fortelling, mennesker eller hygiene?" },
    { n: [2, 5], sp: "Når bør oppgaven gjøres?", k: ["God tid i forveien", "Dagen før", "Samme dag"], t: `0 # spørre om allergi
0 # velge tema
0 # prøvelage en ny rett
1 # kjøpe ferske råvarer
1 # bløtlegge tørre kikerter
1 # dekke bordet
2 # kutte og blande salaten
2 # varme gryta til 75 °C
2 # sette fram vannmugger med is`, hint: "Hva må være klart før noe annet kan begynne? Hva taper seg hvis det står?" }
  ],
  Q: `1 # Hva bør dere bestemme først når måltidet skal fortelle noe? # temaet # servietten|musikken|hvem som vasker opp # Temaet styrer meny, pynt og fortelling. # Hva avhenger alt det andre av?
1 # Hvorfor bør dere spørre om allergi før dere lager menyen? # Da kan rettene passe for flest mulig # Da blir maten billigere|Da slipper dere å handle|Da kan dere bestemme hvem som får komme # Det er lettere å velge riktig rett enn å endre den til slutt. # Hva kan endres enklest: planen eller den ferdige maten?
1 # Hva er en vert sin viktigste oppgave når gjestene kommer? # å få dem til å føle seg velkommen # å fortelle hvor lenge kokken har jobbet|å vise fram det dyreste|å bli på kjøkkenet # Maten er viktig, men folk husker hvordan de ble møtt. # Hva husker du best fra et hyggelig besøk?
1 # Hva hører hjemme på et menykort? # hvilke allergener rettene inneholder # hvor gamle gjestene er|hva naboen synes om maten|passordet til skolens nett # Navn, innhold og gjerne en kort historie. # Hva må gjesten vite før hen forsyner seg?
2 # Hvilket tema er lettest å gjøre om til en fortelling? # «Mat fra gata vår» # «Mat»|«Alt vi liker»|«Hele verden på én kveld» # Et smalt tema gir tydelige valg. # Hvilket tema hjelper deg å si nei til noe?
2 # Dere serverer alt på felles fat. Hva må dere passe ekstra på? # egne skjeer til hvert fat # at fatene har lik farge|at alle spiser like fort|at ingen snakker mens de spiser # Skjeer hindrer smitte og blanding av allergener. # Hva kan havne i feil fat?
2 # Hvordan kan lys og musikk hjelpe et måltid? # De setter en stemning som passer til temaet # De gjør maten sunnere|De dreper bakterier|De får suppa til å holde seg varm # Rammen kan støtte fortellingen, men for høy musikk stopper praten. # Hva skjer hvis musikken er for høy?
2 # En gruppe vil servere bidos, men finner ikke reinkjøtt og bruker storfe. Hva bør stå på kortet? # «Gryte inspirert av bidos, med storfe» # «Ekte samisk bidos»|«Kjøttsuppe fra vikingtida»|«Bidos, uten forklaring» # Ærlige navn viser respekt og gir gjestene riktig informasjon. # Hva ville du ha skrevet hvis gjesten kjenner retten?
3 # Seks av tjue gjester spiser ikke svin, to er vegetarianere og én har cøliaki. Hva er den beste hovedretten? # linsegryte med ris # pølsegryte med pasta|lasagne med kjøttdeig av svin|ni ulike retter # Én rett som passer for alle, gir mest fellesskap og minst arbeid. # Finnes det noe alle kan spise?
3 # Hvordan kan anretningen fortelle at retten er vanlig å dele? # Sett ett stort fat midt på bordet # Legg den i lukkede bokser|Server en halv skje til hver|Skjul den bak blomstene # Formen på serveringen sier noe før noen har smakt. # Hvor skal hendene møtes?
3 # En gjest sitter alene og ser usikker ut. Hva gjør en god vert? # setter seg ned og spør om noe enkelt # roper navnet hens over hele rommet|later som ingenting|ber hen hjelpe til med oppvasken # Et lite spørsmål er nok, som «Har du smakt på brødet?» # Hva ville hjulpet deg?
3 # Hva er et godt **mål** for måltidet? # «Gjestene skal kunne fortelle hvorfor vi valgte rettene.» # «Det skal bli bra.»|«Alle skal spise opp alt.»|«Vi skal bli ferdige.» # Målet kan sjekkes: Spør gjestene etterpå. # Hvilket mål kan dere undersøke om dere nådde?
4 # En gjest sier: «Dette smaker ikke som hos oss.» Hva er et klokt svar? # «Så spennende! Hvordan lager dere den?» # «Da tar dere sikkert feil.»|«Dette er den eneste riktige måten.»|«Da trenger du ikke spise mer.» # En rett finnes i mange utgaver. Spørsmålet åpner for en ny fortelling. # Hvilket svar holder samtalen i gang?
4 # Hvilken setning i en evaluering er mest nyttig? # «Tre gjester trodde retten var fra Italia, så kortet må bli tydeligere.» # «Alt gikk utrolig bra, og vi er veldig fornøyde med oss selv.»|«Det var litt dumt at det ble som det ble, men sånn er det.»|«Noen spiste mye, noen spiste lite, og noen var midt imellom.» # Den bygger på noe dere observerte, og sier hva dere vil endre. # Hvilken setning kan dere bruke neste gang?
4 # Budsjettet er lite. Hva gir mest vertskap for pengene? # suppe, hjemmebakt brød og god tid # dyrt kjøtt til halvparten av gjestene|engangspynt i gull|ferdigmat i små beger # Gjestfrihet handler om omtanke. Suppe og brød kan være festmat. # Hva koster lite og merkes godt?
4 # Dere vil fortelle om en matkultur ingen i gruppen tilhører. Hva er viktigst? # bruke gode kilder og si hvor kunnskapen kommer fra # kle dere ut i nasjonaldrakter|si at dere er eksperter|finne på en historie som høres fin ut # Best er det å spørre noen som kjenner maten, og å la dem lese kortet først. # Hvem kan rette dere hvis noe er feil?
5 # En gruppe sier: «Vi har ingen matkultur, vi spiser bare taco og frossenpizza.» Hva er et godt svar? # Fredagstacoen er også en vane som samler folk # Da kan dere ikke være med på oppgaven|Da må dere finne på en eldre tradisjon|Da er det best å lage mat fra et annet land # Mange kjenner fredagen på lukta. Da er det en tradisjon, og den kan fortelles. # Hva gjør dere hver gang dere spiser den?
5 # Dere har laget et vakkert måltid, men ingen av gjestene forstod temaet. Hva er den beste endringen? # la en av dere fortelle kort før maten # kjøpe dyrere tallerkener|lage dobbelt så mange retter|be gjestene følge bedre med # Mat sier mye, men ikke alt. Noen få ord eller et kort gir gjestene nøkkelen. # Hva manglet: mat eller mening?
5 # Hvilken plan viser best **hvordan** maten formidler fellesskap? # Gjestene fyller og bretter dumplings sammen før de spiser dem # Hver gjest får en ferdig pakke med dumplings til å ta med seg hjem|Dumplings blir servert på fine tallerkener av tre stille kelnere|En film om dumplings blir vist mens hver gjest spiser for seg selv # Når folk lager noe sammen, er arbeidet en del av måltidet. Mange familier i Kina gjør dette til nyttår. # I hvilken plan gjør gjestene noe sammen?
5 # To i gruppen er uenige om å servere en rett den ene forbinder med noe trist. Hva er klokest? # snakke sammen og la den det gjelder, bestemme # avgjøre det med terningkast|servere den uten å si noe|si at følelser ikke har noe på et kjøkken å gjøre # Mat vekker sterke minner. Ingen skal måtte dele noe de ikke vil. # Hvem eier minnet?`,
  X: [
    [1.6, 1, 5, (r, n) => { const a = r.av(VEA), ja = VES.filter(x => x[1].includes(a)), nei = VES.filter(x => !x[1].includes(a)); if (n > 2 && r.sjanse(.55)) { const j = r.trekk(ja, Math.min(ja.length, r.hel(1, 2))), u = r.trekk(nei, 5 - j.length), s = u.map(x => x[0]); return { type: "flervalg", sp: `En gjest er allergisk mot **${a}**.\n\nHvilke retter kan hen spise? Velg alle som passer.`, riktige: s, feil: j.map(x => x[0]), losning: j.map(x => `${stor1(x[0])} inneholder ${a}.`).join("\n") + "\nResten er greit hvis alt lages med rene redskaper.", hint: `I hvilke retter er det vanlig å bruke ${a}?` }; } const s = r.av(ja); return { type: "valg", sp: `En gjest er allergisk mot **${a}**. Hvilken rett må dere **ikke** gi til denne gjesten?`, svar: s[0], feil: r.trekk(nei, 3).map(x => x[0]), losning: `${stor1(s[0])} inneholder ${og(s[1])}. Se alltid på ingredienslista også, for oppskrifter varierer.`, hint: `Tenk gjennom ingrediensene. Hvor er det ${a}?` }; }],
    [1.4, 2, 5, (r, n) => { const g = r.av([12, 15, 18, 20, 24, 25, 30]), k = r.av([28, 32, 35, 38, 42, 45]), v = r.av([12, 16, 20, 24].filter(y => y * 10 / g <= k - 15)); return n > 3 ? rt({ sp: `Dere har **${tall(g * k)} kr** til **${g} gjester**. Drikke, brød og pynt koster **${tall(v * 10)} kr** til sammen.\n\nHvor mye kan hovedretten koste **per gjest**? Rund av til hele kroner.`, svar: Math.round((g * k - v * 10) / g), enhet: "kr", tol: 1, l: [[`${tall(g * k)}-${tall(v * 10)}=${tall(g * k - v * 10)}`, "kr igjen"], [`${tall(g * k - v * 10)}:${g}${(g * k - v * 10) % g ? "\\approx" : "="}${Math.round((g * k - v * 10) / g)}`, "kr per gjest"]], hint: "Trekk fra det som er brukt til annet, før du deler." }) : rt({ sp: `Dere får **${g} gjester** og har **${k} kr** per gjest.\n\nHvor stort er budsjettet?`, svar: g * k, enhet: "kr", l: [[`${g}\\cdot${k}=${tall(g * k)}`, "kr"]], hint: "Gang antall gjester med beløpet." }); }],
    [1.4, 2, 5, (r, n) => { const g = r.av([12, 18, 24, 30, 36]), x = r.av([["kikerter", 2, "bokser"], ["hvitløk", 2, "fedd"], ["olje", 1, "dl"], ["sitron", .5, "stk."]]), s = x[1] * g / 6; return rt({ sp: `Hummusen er nok til **6 personer** som smårett og har **${tall(x[1])} ${x[2]} ${x[0]}**.\n\nHvor mye trengs til **${g} gjester**?`, svar: s, enhet: x[2], tol: .01, l: [[`${g}:6=${g / 6}`, "ganger oppskriften"], [`${g / 6}\\cdot${tall(x[1])}=${tall(s)}`, x[2]]], hint: "Hvor mange ganger oppskriften trenger dere?" }); }],
    [1.3, 3, 5, (r, n) => { const s = r.av([1020, 1050, 1080, 1110]), a = r.av([20, 25, 30, 35]), b = r.av([40, 45, 50, 60]), c = r.av([10, 15, 20]), t = s - a - b - c; return { type: "klokke", sp: `Gjestene skal spise klokka **${kl(s)}**.\nForberede råvarer: **${a} min**\nKoke gryta: **${b} min**\nAnrette og sette fram: **${c} min**\n\nNår må dere senest begynne?`, svar: [Math.floor(t / 60) % 12 || 12, t % 60], steg: 5, losning: `${a} + ${b} + ${c} = ${a + b + c} minutter til sammen.\n${varer(a + b + c)} før ${kl(s)} er klokka **${kl(t)}**.`, hint: "Legg sammen minuttene, og gå bakover fra klokkeslettet." }; }]
  ]
});

}
