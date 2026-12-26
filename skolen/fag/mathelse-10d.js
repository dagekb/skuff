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
// uten: { a: "b" } = b teller ikke som en egen del når a skal trykkes på. ei: { a: "b" } = de to er aldri gale svar for hverandre. bare: { a: "trykk" } = delen brukes bare til å trykke på («spor»: bare med spørsmålstegn). utall: ingen tall på tegningen
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), kan = (y, m) => !(B.bare || {})[y.k] || B.bare[y.k] === m, andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => kan(y, "spor") && !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), T = kan(d, "trykk"), M = kan(d, "spor"), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[T && n < 4 ? 3 : 0, "navn"], [M ? n < 5 ? 3 : 1 : 0, "spor"], [M && !B.utall && n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [T && n > 1 ? 3 : 0, "ledd"], [M && n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva viser delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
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

/* ============================== MATSIKKERHET OG BEREDSKAP ============================== */
const SELV = F.MATTALL.selv;
FIG.besoy = () => F.bilde("matsikkerhet", { navn: true });
FIG.beselv = () => F.bilde("selvforsyning");
FIG.belag = () => F.bilde("beredskap", { navn: true });
FIG.besult = () => F.sektor([["sulter", 7.8], ["ikke råd til et sunt kosthold", 25], ["andre", 67.2]], { enhet: "%" });
FIG.beopp = () => F.oppskrift({ tittel: "Tomatsuppe fra tørrvareskapet", porsjoner: 4, tid: "25 min", bilde: F.rett("suppe"), ting: [[2, "bokser", "hermetiske tomater (à 400 g)"], [1, "boks", "hvite bønner (ca. 240 g uten lake)"], [150, "g", "liten pasta"], [8, "dl", "vann"], [2, "ss", "rapsolje"], [1, "ss", "tørket løk eller 1 frisk løk"], [1, "ts", "tørket basilikum"], [1, "ts", "salt"], [0.5, "ts", "sukker"], [8, "", "knekkebrød"]], utstyr: ["kjele med lokk", "boksåpner", "sleiv", "kokeapparat"], steg: ["Varm oljen, og la løk og basilikum surre i ett minutt.", "Ha i tomater, vann, salt og sukker. Kok opp med lokk.", "Ha i pastaen, og la den småkoke så lenge som det står på pakken.", "Skyll bønnene, og varm dem med de siste to minuttene.", "Smak til, og server med knekkebrød."], tips: "Alt tåler romtemperatur. Ved cøliaki: glutenfri pasta og knekkebrød. Kokeapparat med gass eller sprit skal bare brukes slik det står i bruksanvisningen, og med god lufting, for flammen kan gi giftig kullos." });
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
    { t: "**Matsikkerhet starter også hjemme.** Myndighetene ber alle som kan, om å klare seg selv i **én uke**: omtrent 20 liter vann til hver, mat som tåler romtemperatur, og noe å varme den med. Kjøp litt ekstra av det du alt spiser, og bruk det eldste først. Da blir ingenting kastet." },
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
3 # Det er lurt å bygge lageret av mat man alt liker # Et beredskapslager bør stå urørt i ti år
4 # Handel kan gjøre matforsyningen både tryggere og mer sårbar # Et land uten import har alltid best matsikkerhet
4 # Selvforsyningen synker når vi trekker fra importert fôr # Fôret dyrene spiser, har ingen betydning for selvforsyningen
5 # Et tall for selvforsyning sier ikke hva vi kunne klart i en krise # 41 % selvforsyning betyr at 59 % av folket ville sultet`,
  K: `1 # Strømmen er borte. I hvilken rekkefølge bør maten brukes? # ferskvarer fra kjøleskapet|varer som tiner i fryseren|hermetikk og tørrvarer # Det som blir fortest dårlig, først. Hold dørene lukket så lenge som mulig.
2 # Slik bygger du et lager uten å kaste mat. Sett stegene i rekkefølge. # Se hva dere alt har|Skriv ned hva som mangler til en uke|Kjøp litt ekstra hver gang dere handler|Sett det nyeste bakerst|Bruk det eldste, og fyll på # Lageret er i bruk hele tiden, og derfor er det alltid ferskt.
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
    [1.8, 1, 5, (r, n) => { const p = r.hel(2, 6), d = r.av(n < 3 ? [7] : [3, 5, 7, 10]), v = r.hel(0, n < 3 ? 1 : 2); if (v === 0) return rt({ sp: `Rådet er **20 liter vann** per person for en uke. Hvor mye bør et hjem med **${p} personer** ha for **${d === 7 ? "en uke" : `${d} dager`}**?${(20 / 7 * p * d) % 1 ? " Rund **opp** til hele liter." : ""}`, svar: Math.ceil(rund(20 / 7 * p * d, 6)), enhet: "liter", tol: 1, l: d === 7 ? [[`${p}\\cdot20=${p * 20}`, "liter"]] : [[`20:7\\approx2{,}86`, "liter per person per dag"], [`2{,}86\\cdot${p}\\cdot${d}\\approx${Math.ceil(rund(20 / 7 * p * d, 6))}`, "liter"]], hint: d === 7 ? "Gang med antall personer." : "Finn ut hvor mye en person trenger på én dag." }); const [x, en, fl, g, pk] = r.av([["havregryn til frokost", "porsjon", "porsjoner", 40, 1000], ["pasta til middag", "porsjon", "porsjoner", 80, 500], ["linser til gryte", "porsjon", "porsjoner", 60, 500], ["ris til middag", "porsjon", "porsjoner", 75, 1000]]), t = p * d * g; if (v === 1) return rt({ sp: `Et hjem med **${p} personer** planlegger **${x}** i **${d} dager**, **${g} g** til hver om dagen.\n\nHvor mange gram må de ha?`, svar: t, enhet: "g", l: [[`${p}\\cdot${d}=${p * d}`, "porsjoner"], [`${p * d}\\cdot${g}=${tall(t)}`, "gram"]], hint: "Hvor mange porsjoner blir det til sammen?" }); return rt({ sp: `Et hjem med **${p} personer** planlegger **${x}** i **${d} dager**, **${g} g** til hver om dagen. Pakkene er på **${tall(pk)} g**.\n\nHvor mange pakker må de ha?`, svar: Math.ceil(t / pk), enhet: Math.ceil(t / pk) === 1 ? "pakke" : "pakker", l: [[`${p}\\cdot${d}\\cdot${g}=${tall(t)}`, "gram i alt"], [`${tall(t)}:${tall(pk)}=${tall(rund(t / pk, 2))}`, "pakker, så rund opp"], [tx(`${Math.ceil(t / pk)} ${Math.ceil(t / pk) === 1 ? "pakke" : "pakker"}`), "så det rekker"]], hint: "Du kan ikke kjøpe en halv pakke." }); }],
    [1.3, 2, 4, (r, n) => { const N = { melk: "melk", kjott: "kjøtt", egg: "egg", potet: "poteter", gront: "grønnsaker", korn: "matkorn", frukt: "frukt og bær" }, k = r.trekk(Object.keys(N), 3), s = k.slice().sort((a, b) => SELV[b] - SELV[a]), fig = F.soyler(k.map(x => [N[x].replace("frukt og bær", "frukt,\nbær"), SELV[x]]), { over: true, enhet: "prosent norsk (2024–2025)" }), x = r.av(k); if (r.sjanse(.6)) { const t = r.av([200, 300, 400, 500, 1000]), v = t * SELV[x] / 100; return rt({ sp: `Figuren viser hvor stor del av maten som er norsk. Tenk deg at et område spiser **${tall(t)} tonn ${N[x]}** i året.\n\nHvor mange tonn må **importeres** hvis andelen er den samme der?`, fig, svar: t - v, enhet: "tonn", tol: .6, l: [[`100-${SELV[x]}=${100 - SELV[x]}`, "prosent import"], [`\\frac{${100 - SELV[x]}}{100}\\cdot${tall(t)}=${tall(t - v)}`, "tonn"]], hint: "Hvor mange prosent er ikke norsk?" }); } return { type: "valg", sp: "Hvilken av disse varene ville det vært **vanskeligst** å skaffe nok av hvis all import stoppet?", fig, svar: N[s[2]], feil: [N[s[0]], N[s[1]]], losning: `${stor1(N[s[2]])}: Bare ${SELV[s[2]]} % er norsk. ${stor1(N[s[0]])}: ${SELV[s[0]]} %, ${N[s[1]]}: ${SELV[s[1]]} %.`, hint: "Hvilken vare lager vi minst av selv?" }; }]
  ],
});

/* ============================== NORSK OG SAMISK MAT ============================== */
FIG.nosame = () => F.bilde("samiskmat", { navn: true });
FIG.nofest = () => F.bilde("festsame", { navn: true });
FIG.noarran = () => F.bilde("arran", { navn: true });
FIG.nofisk = () => rad([[F.bilde("torkfisk", {}), "tørrfisk: bare tørket"], [F.bilde("klippfisk", { nr: false }), "klippfisk: saltet og tørket"]], 210);
FIG.nobid = () => F.oppskrift({ tittel: "Bidos", porsjoner: 4, tid: "1 t 45 min", bilde: F.rett("bidos"), ting: [[500, "g", "reinkjøtt i terninger (bog)"], [1, "l", "vann eller kraft"], [4, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk"], [1.5, "ts", "salt"], [1, "ss", "smør"]], utstyr: ["stor kjele med lokk", "kokkekniv", "skumsleiv"], steg: ["Ha smøret i kjelen, og brun kjøttet lett.", "Hell på vannet, kok opp, og øs av skummet. Tilsett salt.", "La det trekke under lokk på svak varme i omtrent en time, til kjøttet er mørt.", "Skjær løk, gulrot og potet i biter.", "Ha dem i kjelen, og la alt småkoke i 20–25 minutter.", "Smak til. Server med gáhkku eller flatbrød."], tips: "Noen jevner bidosen, andre ikke, og mange har potet i, mens andre lar være. Finner dere ikke reinkjøtt, kan metoden brukes med lam eller storfe. Da er det en gryte etter samme metode, ikke bidos. Uten melk: bytt smøret med rapsolje." });
FIG.nogah = () => F.oppskrift({ tittel: "Gáhkku", porsjoner: 15, enhet: "stykker", tid: "1 t 30 min", bilde: F.rett("gahkku"), ting: [[5, "dl", "melk"], [50, "g", "smør"], [25, "g", "fersk gjær"], [325, "g", "hvetemel"], [325, "g", "sammalt hvetemel, fint"], [1, "ss", "sirup"], [0.5, "ts", "salt"]], utstyr: ["stor bolle", "kjevle", "takke eller tørr stekepanne"], steg: ["Smelt smøret, ha i melka, og varm til den er lunken.", "Rør ut gjæren, og bland inn sirup, salt og mel.", "Elt deigen smidig, og la den heve i 45 minutter.", "Del i 15 emner, og form dem til flate brød, omtrent 1 cm tykke. Prikk med gaffel.", "Stek i tørr panne på middels varme, 2–3 minutter på hver side."], tips: "Uten melk: havredrikk og rapsolje. Ved cøliaki må dere bruke en egen glutenfri oppskrift." });
const NOR = [
  ["fårikål", "lam og kål kokt med hel pepper", "kåret til Norges nasjonalrett i 1972 og på nytt i 2014"], ["pinnekjøtt", "saltet og tørket lammeribbe som dampes", "julemat som kommer fra Vestlandet"], ["ribbe", "svineribbe stekt med sprø svor", "den vanligste middagen på julaften"], ["lutefisk", "tørrfisk bløtlagt i lut og vann", "spises mest i ukene før jul"], ["bidos", "reinkjøtt kokt med rotgrønnsaker i egen kraft", "samisk festmat, vanlig 6. februar"], ["rømmegrøt", "grøt kokt på rømme og mel", "festmat om sommeren mange steder"], ["raspeball", "kokt ball av revne poteter", "heter også komle, klubb eller ball"], ["sodd", "kjøtt og små boller i klar kraft", "festmat i Trøndelag"], ["møsbrømlefse", "lefse med saus av brunost", "kjent fra Salten"], ["persetorsk", "torsk presset med salt og sukker", "kjent fra Bergen"]
];
const NOS = [["bidos", "festgryte med reinkjøtt"], ["gáhkku", "flatt, mykt brød (nordsamisk)"], ["suovas", "saltet og røykt reinkjøtt"], ["njálla", "forrådshus på en høy stolpe (nordsamisk)"], ["árran", "ildstedet i midten av lávvuen (nordsamisk)"], ["gáffevuostá", "kaffeost som ikke smelter (nordsamisk)"], ["duodji", "samisk håndverk"], ["guolli", "fisk (nordsamisk)"]];
lag({
  id: "mh10-norsk", kap: "Mat og kultur", navn: "Norsk og samisk mat", ikon: "🦌", om: "Tradisjoner som lever: råvarer, metoder og hvorfor maten ble som den ble.",
  forklar: () => [
    { t: "Klippfisk fra Kristiansund er hverdagsmat i Portugal. Taco fra Mexico er fredagsmat i Norge. Hva er da **norsk mat**? Tradisjoner er ikke museum. De er oppskrifter folk fortsatt lager, og som fortsatt endrer seg.", f: F.bilde("lokalt", { navn: true }) },
    { t: "Mye handler om **vinteren**. Maten skulle vare fra høst til neste sommer. Derfor ble den tørket, saltet, røykt og syrnet. **Tørrfisk** henges i kald vårvind uten salt. **Klippfisk** saltes først. Begge ble store handelsvarer.", f: FIG.nofisk() },
    { t: "**Samisk mat** lages i hele Sápmi, og den er ulik fra sted til sted. Mange sjøsamer bruker mye fisk, mens reindriftssamer lager mye mat av rein. En viktig tanke er felles: **Bruk hele dyret.** Kjøttet tørkes og røykes, margen spises, og skinn og horn blir til duodji, samisk håndverk.", f: FIG.nosame() },
    { t: "Ildstedet, **árran** på nordsamisk, er midten i lávvuen. Der lages maten, og der sitter gjestene. Å by på kaffe betyr at man har tid til deg. Noen har **gáffevuostá**, en mild ost som ikke smelter, i koppen.", f: FIG.noarran() },
    { t: "**Bidos** er festmat i mange samiske hjem, ofte 6. februar, på samefolkets dag. Reinkjøtt trekker lenge i sin egen kraft. Ordet skrives biđus eller biđos på nordsamisk. Potet og gulrot er forholdsvis nye i gryta, og det viser hvordan en tradisjon tar opp nye ting.", f: FIG.nobid() },
    { t: "**Flere tradisjoner** hører til i Norge. Mange kvener lager kaffeost, kaffijuusto. Skogfinnene har motti, en grov melrett av havre. Romanifolket har hatt med seg matlaging på bål langs veien. Innvandrere har gitt oss kebab, curry og taco. Alt sammen lages på norske kjøkken i dag." },
    { t: "Maten har også en vond side av historien. I fornorskingstiden ble mange samer og kvener presset til å skjule språk og skikker, også ved bordet. Derfor betyr det noe å bruke de riktige navnene, og å spørre dem som eier tradisjonen." },
    { t: "Prøv å lage gáhkku. Det heter gáhkko på lulesamisk og gahkkoe på sørsamisk. Brødet kan stekes i panne, på takke eller ved bålet. Sammenlign med pitabrød og naan: Hva er likt, og hva er annerledes?", f: FIG.nogah() }
  ],
  B: `1 # tradisjon # noe som går videre fra generasjon til generasjon
1 # Sápmi # området der samene bor, i Norge, Sverige, Finland og Russland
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
1 # spekeskinke
1 # klippfisk
1 # saltsild
1 # fenalår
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
3 # boassu # boaššu # plassen innerst, bak ildstedet, for mat og kokekar
3 # reahpen # reahpen # åpningen øverst der røyken går ut
4 # loaidu # loaidu # plassen på sidene der man sitter og sover
2 # ris # bjørkeriset # ligger på bakken og gir et mykt og tørt gulv` }
  ],
  Q: `1 # Hvorfor ble så mye mat tørket og saltet før i tiden? # Den måtte holde seg hele vinteren # Folk likte ikke fersk mat|Det var forbudt å fryse mat|Den ble lettere å bære på festene # Uten fryser måtte man ta bort vannet eller tilsette salt. # Hva manglet kjøkkenet for 200 år siden?
1 # Hva er bidos? # ei gryte med reinkjøtt # et søtt brød med rosiner|en røykt fisk|en ost til kaffen # Samisk festmat, kokt i sin egen kraft. # Hvilket dyr er viktig i mange samiske retter?
1 # Hvilken matrett er kåret til Norges nasjonalrett? # fårikål # lapskaus|pinnekjøtt|taco # Den ble kåret i 1972 og igjen i 2014. # Tenk på lam og kål.
1 # Hva er forskjellen på lefse og flatbrød? # Lefse er myk, flatbrød er tørt og sprøtt # Lefse er alltid salt, flatbrød er søtt|Lefse er av ris, flatbrød er av mais|Lefse hever, flatbrød er gjæret # Flatbrødet er så tørt at det holder seg i mange måneder. # Hvilken kan du brette?
2 # Hvorfor henges tørrfisken i Lofoten ut seint på vinteren? # Det er kaldt nok til at den ikke råtner, og mildt nok til at den tørker # Da er det flest turister som kan se på|Da skinner sola hele døgnet|Da er fisken allerede saltet av havet # Rundt null grader og litt vind er ideelt. Fluene er heller ikke kommet. # Hva skjer hvis det er for varmt eller for kaldt?
2 # Hva betyr det å «bruke hele dyret»? # Kjøtt, innmat, skinn og bein blir til mat og ting # Å spise hele dyret på én dag|Å koke dyret uten å dele det|Å kjøpe alt kjøttet samtidig # Det gir mindre svinn og viser respekt for dyret. # Hva kan skinn og horn bli til?
2 # Hvilken av disse rettene har fått navn fra stedet eller måten den lages på? # persetorsk, fordi fisken blir presset # fårikål, fordi den lages av fisk|ribbe, fordi den er revet|vafler, fordi de er flate # Persing betyr pressing. Fisken blir fast og mild. # Hvilket navn beskriver noe man gjør med maten?
2 # Hva er riktig å si om samisk mat? # Den varierer mellom kyst, skog og vidde # Den er lik i hele Sápmi|Den lages bare på museer|Den består bare av kjøtt # Sjøsamisk mat har mye fisk, og mange planter og bær er også viktige. # Er landskapet likt overalt?
3 # Hvorfor er klippfisk så vanlig i Portugal? # Den tålte lang transport og passet til fastedager uten kjøtt # Portugal har ikke hav|Den er billigere enn vann|Nordmenn flyttet dit med torsken # Saltet og tørket fisk kunne ligge i måneder på et seilskip. # Hva trengte sjøfolk og katolske land?
3 # En restaurant kaller storfegryte med potet for «bidos». Hva er problemet? # Navnet hører til en samisk rett med reinkjøtt # Storfe kan ikke kokes|Potet er ikke lov i gryter|Navnet er vanskelig å stave # Man kan gjerne lage noe inspirert av bidos, men bør si det. # Hva forventer gjesten når hen leser navnet?
3 # Poteten kom til Norge på 1700-tallet. Hvorfor ble den så viktig? # Den ga mye mat på lite jord og tålte klimaet # Den kunne tørkes til mel uten arbeid|Den var søtere enn sukker|Kongen forbød alt annet korn # Den hadde også C-vitamin, så færre fikk skjørbuk. # Hva trengte folk på en liten gård i nord?
3 # Hva er mest presist å skrive i en oppgave? # «Mange reindriftssamer lager bidos til fest.» # «Samene levde av bidos.»|«Alle samer elsker bidos.»|«Bidos er en gammel rett fra vikingene.» # Bruk nåtid, og si hvem det gjelder. # Hvilken setning unngår «alle» og fortid?
4 # Kaffeost lages både av samer, kvener og folk i Nord-Sverige og Finland. Hva viser det? # Naboer har delt og lært av hverandre # Noen må ha stjålet oppskriften|Osten er ikke tradisjon hos noen|Grensene har alltid gått der de går nå # Matkulturer følger sjelden landegrenser. # Hva skjer når folk bor nær hverandre lenge?
4 # Mange samiske barn på internatskoler fikk bare norsk mat. Hvorfor er det en del av fornorskingen? # Mat er kultur, og den ble borte sammen med språket # Norsk mat er sunnere for barn|Skolene hadde ikke noe valg av land|Barna ba om det selv # Både språk, klær og mat ble holdt unna. Staten har senere beklaget fornorskingen. # Hva mistet barna i tillegg til språket?
4 # Pinnekjøtt er vanlig på Vestlandet og ribbe på Østlandet. Hva er en god forklaring? # Sauer passet i vest, mens kornbygdene hadde fôr til gris # Loven bestemte det i 1814|Folk i vest tåler ikke svin|Det finnes ikke sau på Østlandet # Maten kommer av hva landskapet egner seg til. I dag spises begge deler i hele landet. # Hva slags jord og dyr var det i de to landsdelene?
4 # Hva er den viktigste likheten mellom suovas, spekeskinke og klippfisk? # Salt og lite vann hemmer bakterier # De er alle laget av fisk|De må alltid spises rå|De kommer fra samme gård # Suovas blir saltet og så røykt. De tre har ulike råvarer, men samme prinsipp. # Hva er gjort med alle tre?
5 # Er taco norsk mat? Hvilket svar er best begrunnet? # Den er meksikansk fra start, men den norske fredagstacoen er blitt en egen tradisjon # Nei, for mat kan aldri flytte|Ja, for den ble funnet opp i Stavanger|Nei, for bare mat uten krydder er norsk # Også poteten var utenlandsk en gang. Det handler om hva folk gjør til sitt. # Hva skjedde med poteten?
5 # Klassen skal lage samisk mat 6. februar. Hva er den beste forberedelsen? # lete etter samiske kilder og spørre noen som kjenner maten # kle seg ut som reindriftssamer|bruke en oppskrift fra et tilfeldig nettsted uten navn|kalle vanlig lapskaus for bidos # Klær som kofte har betydning og er ikke kostymer. Kunnskapen bør komme fra dem som eier den. # Hvem kan mest om dette?
5 # Rakfisk kan være farlig hvis den lages feil. Hva er en klok måte å ta vare på tradisjonen på? # la fagfolk lage den med riktig salt og temperatur, og fortelle hvorfor # slutte å snakke om den|prøve seg fram på skolekjøkkenet|bruke mindre salt, så den blir sunnere # Mindre salt og høyere temperatur kan gi botulisme. Kunnskap om metoden er en del av tradisjonen. # Hvordan kan maten være trygg uten å forsvinne?
5 # En kokebok vil vise «Norge på et fat» med fem retter. Hvilket utvalg viser mest av landet? # klippfisk, bidos, fårikål, motti og en moderne linsegryte # fem slags julemiddager med svin|fem retter fra samme dal|fem kaker fra 1900-tallet # Det tar med kyst, vidde, innland, en minoritet og nyere innvandring. # Hvilket utvalg har flest landskap og folk?`,
  X: [
    [1.6, 1, 4, (r, n) => { const l = r.trekk(NOR, 4), x = l[0], v = r.hel(0, 2); if (v === 0) return { type: "valg", sp: `Hvilken rett er dette?\n\n{lilla:«${stor1(x[1])}»}`, svar: x[0], feil: l.slice(1).map(y => y[0]), losning: `${stor1(x[0])}: ${x[1]}, ${x[2]}.`, hint: `Retten er ${x[2]}.`.replace("er kåret", "er kåret").replace("er heter", "heter").replace("er spises", "spises") }; if (v === 1) return { type: "valg", sp: `Hva er **${x[0]}**?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `${stor1(x[0])}: ${x[1]}, ${x[2]}.`, hint: "Se om navnet røper en råvare eller en metode." }; return { type: "par", sp: "Hvilken beskrivelse hører til hver rett?", par: l.map(y => [stor1(y[0]), y[1]]), losning: l.map(y => `**${stor1(y[0])}:** ${y[1]}, ${y[2]}.`).join("\n") }; }],
    [1.3, 1, 5, (r, n) => { const l = r.trekk(NOS, 4), x = l[0]; return n > 1 && r.sjanse(.4) ? { type: "par", sp: "Hva betyr ordene?", par: l.map(y => [y[0], y[1]]), losning: l.map(y => `**${stor1(y[0])}:** ${y[1]}.`).join("\n") } : { type: "valg", sp: `Hva er **${x[0]}**?`, svar: x[1], feil: l.slice(1).map(y => y[1]), losning: `**${stor1(x[0])}:** ${x[1]}.`, hint: "Tenk på bildene og ordene fra forklaringen." }; }],
    [1.5, 2, 5, (r, n) => { const D = [["reinkjøtt", 500, "g"], ["kraft", 10, "dl"], ["poteter", 4, ""], ["gulrøtter", 2, ""]], G = [["melk", 5, "dl"], ["smør", 50, "g"], ["gjær", 25, "g"], ["mel", 650, "g"]], b = r.sjanse(.5), x = r.av(b ? D : G), g = b ? 4 : 15, p = b ? r.av([6, 8, 10, 12, 14, 20]) : r.av([30, 45, 60, 75]), s = x[1] * p / g; return rt({ sp: `Oppskriften på **${b ? "bidos" : "gáhkku"}** er til **${g} ${b ? "personer" : "brød"}** og har ${x[2] ? `**${tall(x[1])} ${x[2]} ${x[0]}**` : `**${x[1]} ${x[0]}**`}.\n\nHvor mye trengs til **${p} ${b ? "personer" : "brød"}**?`, svar: s, enhet: x[2] || x[0], tol: .01, l: [[`${p}:${g}=${tall(p / g)}`, "ganger så mye"], [`${tall(p / g)}\\cdot${tall(x[1])}=${tall(s)}`, x[2] || x[0]]], hint: "Hvor mange ganger større er selskapet enn oppskriften?" }); }]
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

}
