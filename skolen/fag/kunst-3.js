/* ==================== Kunst og håndverk 3. trinn: tre og leire, nål, garn og ull ====================
   Planen med kapitler, rekkefølge og mål ligger i plan/kunst-3.js. Fakta om materialer og teknikker følger tegnefilene (tegn/handverk.js, design.js, kunst.js). */
{
/* ---------- Hjelpere (de samme står i alle filene for kunst og håndverk på 3. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Bildekoder: v:sag (verktøy) · s:never (materiale) · t:tove:2 (steg i en teknikk) · r:kniv (trygt) · f:kniv (farlig) · g:tine (gjenstand) · h:lavvo (bygg) · d:tak_sal (bygningsdel) · p:hund (piktogram)
   x:hund (forbudsskilt) · o:gresk (ornament) · m:fugl (motiv) · j:tapp (skjøt) · u:barn (utsnitt) · k:ramme:fyr (komposisjon) · op:jeans:til · rep:sokk:for · dr:sari (drakt) · w:bolgen (kunstverk) · eller et navn i FIG.
   En ting med bilde skrives «never @ s:never». «@ s:never» er bare bildet.
   Spørsmål:  grad # spørsmål # svar # feil|feil >> hvorfor det er feil|feil # forklaring # hint # bildekode
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Ting:      kurvnummer # ting # hvorfor den hører til der */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {};
// Ekte kunstverk uten tittel, med en nøytral tekst for skjermlesere så svaret ikke røpes
const VERK = (id, b, o = {}) => F.kunstverk(id, { liten: !!b && b < 200, maks: b || 320, alt: "Et kunstverk", ...o });
const figur = (f, b) => { if (!f) return undefined; const [k, id, d] = f.split(":").map(q => q.trim()), a = { alt: "Tegning", ...(b ? { b } : {}) }; if (id === undefined) return FIG[k](b);
  return { v: () => F.verktoy(id, { b: b || 130 }), s: () => F.stoffprove(id, { b: b || 130, alt: "Et materiale" }), t: () => F.teknikk(id, +d, { b: b || 300, nr: false, alt: "Et steg i arbeidet" }), r: () => F.trygg(id, true, { b: b || 300, alt: "Slik gjør du det trygt" }), f: () => F.trygg(id, false, { b: b || 300, alt: "Noe her er farlig" }), g: () => F.gjenstand(id, a), h: () => F.bygg(id, { b: b || 230, alt: "Et bygg" }), d: () => F.bygningsdel(id, a), p: () => F.piktogram([id], { slag: "skilt" }), x: () => F.piktogram([id], { slag: "forbud" }), o: () => F.ornament(id, { alt: "Et mønster" }), m: () => F.motiv(id), j: () => F.treskjot(id, { b: b || 240, vis: d || "fra", alt: "To trebiter som skal settes sammen" }), u: () => F.utsnitt(id), k: () => F.komposisjon(id, d || "fyr"), op: () => F.oppsirkulert(id, { vis: d || "begge", ...a }), rep: () => F.reparasjon(id, d || "for", a), dr: () => F.drakt(id, a), w: () => VERK(id, b) }[k](); };
const ord = s => s.split("@")[0].trim();
const X = (s, b = 120) => { const [t, f] = s.split("@").map(x => x.trim()); return f ? (t ? { f: figur(f, b), t } : { f: figur(f, b) }) : t; };
const Xs = (l, b) => l.map(x => X(x, b));
// Flere figurer side om side, med tekst under: rad([["v:sag", "sag"], …])
const rad = (l, b = 120) => `<div style="display:flex;flex-wrap:wrap;gap:10px 16px;justify-content:center;align-items:flex-end">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center;font-weight:700;font-size:16px;line-height:1.25">${f[0] === "<" ? f : figur(f, b)}${t ? `<div>${escT(t)}</div>` : ""}</div>`).join("")}</div>`;
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const f = D(feil).map(x => x.split(">>").map(y => y.trim())); return { n: +n, sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, fig }; });
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
// ---------- Oppgavene: hver av disse gir en funksjon (n, r) => oppgave ----------
const spm = (Q, hint) => (n, r) => { const q = r.av(Q.filter(x => x.n === n)), f = r.trekk(q.feil, 3), h = Object.fromEntries(f.filter(x => q.hvis[x]).map(x => [x, q.hvis[x]])); return { type: "valg", sp: q.sp, svar: X(q.svar), feil: Xs(f), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, ...(Object.keys(h).length ? { hvis: h } : {}) }; };
const sant = (S, hint, sp = "Hvilke setninger er sanne?") => (n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const sort = (sp, kurver, T0, antall, hint, b = 84) => (n, r) => { const br = r.bland(kurver.map((_, i) => i)), m = typeof antall === "function" ? antall(n) : antall, ut = kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1)); for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [X(t[0], b), br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => { const l = ut.filter(t => t[1] === i).map(t => ord(t[0])); return `**${k}:** ${l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l) + "."}`; }).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") }; };
const parO = (sp, L, antall, hint, b = 100) => (n, r) => { const l = []; for (const x of r.bland(L)) if (l.length < (typeof antall === "function" ? antall(n) : antall) && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(([a, c]) => [X(a, b), X(c, b)]), hint, losning: l.map(([a, c, h]) => h || `${stor1(ord(a) || "Bildet")}: ${pkt(ord(c))}`).join("\n") }; };
// Steg i en teknikk: [id, navn, korte setninger (én til hvert bilde i F.teknikk(id)), laveste grad, 1 = rekkefølgen er ikke fast]
const steg = (LL, hint = "Tenk: hva må være ferdig før du kan gjøre det neste?") => (n, r) => { const [id, navn, L, , fri] = r.av(LL.filter(x => (x[3] || 1) <= n)), i = r.hel(0, L.length - 1), slag = n === 1 || fri ? r.av(["bilde", "tekst"]) : n === 2 ? r.av(["bilde", "rekke", "neste"]) : r.av(["rekke", "rekke", "neste", "for"]), los = `${stor1(navn)}, steg for steg:\n` + L.map((x, j) => `${j + 1}. ${x}`).join("\n");
  if (slag === "bilde") return { type: "valg", sp: `Hvilket bilde passer til dette?\n«${L[i]}»`, svar: { f: figur(`t:${id}:${i + 1}`, 160) }, feil: L.map((_, j) => j).filter(j => j !== i).map(j => ({ f: figur(`t:${id}:${j + 1}`, 160) })), hint: "Se på hendene og redskapene.", losning: los };
  if (slag === "tekst") return { type: "valg", sp: "Hva skjer på bildet?", fig: figur(`t:${id}:${i + 1}`), svar: L[i], feil: L.filter((_, j) => j !== i), hint: "Se på hendene og redskapene.", losning: los };
  if (slag === "rekke") return { type: "rekke", sp: `${stor1(navn)}: sett ${n < 4 ? "bildene" : "stegene"} i riktig rekkefølge.`, svar: L.map((x, j) => n < 3 ? { f: figur(`t:${id}:${j + 1}`, 150), t: x } : n === 3 ? { f: figur(`t:${id}:${j + 1}`, 170) } : x), hint, losning: los };
  const j = slag === "for" ? r.hel(1, L.length - 1) : r.hel(0, L.length - 2), k = slag === "for" ? j - 1 : j + 1; return { type: "valg", sp: slag === "for" ? `${stor1(navn)}. Hva gjorde du rett før dette?\n«${L[j]}»` : `${stor1(navn)}. Nå har du gjort dette:\n«${L[j]}»\nHva er neste steg?`, fig: n < 4 ? figur(`t:${id}:${j + 1}`) : undefined, svar: L[k], feil: L.filter((_, q) => q !== j && q !== k), hint, losning: los }; };
// En plan der ett eller to steg er gale. P = [[navn, [riktige steg i rekkefølge]]], G = [[galt steg, hvorfor]]
const feilO = (P, G, hint) => (n, r) => { const [navn, l] = r.av(P), g = r.trekk(G, n > 4 ? 2 : 1), ut = r.trekk(l.map((_, i) => i), 4).sort((a, b) => a - b).map(i => l[i]); g.forEach(x => ut.splice(r.hel(0, ut.length), 0, x[0])); return { type: "merk", sp: `${navn} Trykk på ${g.length > 1 ? "de to setningene som er gale" : "setningen som er gal"}.`, biter: ut, svar: g.map(x => ut.indexOf(x[0])).sort((a, b) => a - b), hint, losning: g.map(x => `«${x[0]}» er galt. ${x[1]}`).join("\n") }; };
const rekkeO = (L, hint) => (n, r) => { const [, sp, l, h] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "rekke", sp, svar: Xs(l, 120), hint: h || hint, losning: l.map((x, i) => `${i + 1}. ${ord(x)}`).join("\n") }; };
const trykkO = L => (n, r) => { const [, bilde, del, sp, los, hint, blant] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "trykk", sp, bilde, svar: del, ...(blant ? { blant } : {}), losning: los, hint }; };
const tegnO = L => (n, r) => { const [, sp, sjekk, los, o] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "tegnfelt", sp, sjekk, losning: los, ...o }; };
const raskO = L => (r, n) => { const [q, s, nok] = r.av(L); return { q, svar: s, feil: r.trekk([...new Set(L.filter(x => x[1] !== s && (!nok || x[2] === nok)).map(x => x[1]))], 3) }; };
// Hvilke slags oppgaver som trekkes på hver grad
const velg = o => (n, r) => r.av(o[n])(n, r);
const NAVN = ["Amina", "Jonas", "Sara", "Emil", "Leila", "Oskar", "Nora", "Yusuf", "Ida", "Tobias", "Mei", "Elias", "Fatima", "Henrik", "Aslak", "Zofia", "Ravi", "Tiril", "Adam", "Hanna"];

/* ================= SPIKKE ================= */
const SPIKK_STEG = [["spikke", "Spikke", ["Sitt i ro med god plass rundt deg.", "Ta det første sponet, bort fra deg.", "Ta tynne spon til enden er spiss.", "Sett kniven i slira når du er ferdig."]]];
const SPIKK_Q = lesQ(`
1 # Hvor skal kniven være når du ikke spikker? # i slira # i lomma|på stolen|i gresset # Slira dekker den skarpe kanten, så ingen skjærer seg. # Den har sitt eget hus.
1 # Hvilken vei skal kniven gå når du spikker? # bort fra deg # mot magen din|mot hånda som holder|mot den som sitter ved siden av # Glipper kniven, går den da ut i lufta og ikke i deg. # Hva om kniven glipper? # r:kniv
1 # Hvem skal være med når du spikker? # en voksen som kan det # ingen|en lillebror|en venn på din alder # En voksen viser hvordan du gjør det, og kan hjelpe hvis noe går galt. # Kniv er skarpt verktøy.
1 # Hvordan er det tryggest å spikke? # å sitte i ro # å gå rundt|å stå på en stubbe|å løpe # Når du sitter, kan du ikke snuble med kniven i hånda. # Hva om du snubler?
1 # Hvilket verktøy bruker vi til å spikke? # @ v:spikkekniv # @ v:saks|@ v:skrutrekker|@ v:hammer # Spikkekniven har en skarp kant og en plate som stopper hånda. # Du skal skjære tynne spon.
1 # Hva heter det lille huset til kniven? # slire # skaft|egg|kasse # Kniven bor i slira når den ikke er i bruk. # Den verner både fingrene og eggen.
2 # Hva heter den skarpe kanten på kniven? # eggen # ryggen|skaftet|slira # Eggen er kanten som skjærer. # Ordet ligner på noe høna legger.
2 # Hvilken del av kniven holder du i? # skaftet # eggen|spissen|ryggen # Skaftet er laget for hånda. # Det er av tre eller plast, og passer i hånda.
2 # Hvor langt unna skal den nærmeste sitte når du spikker? # minst en armlengde # en fingerbredde|en håndbredde|det spiller ingen rolle # Strekk ut armen. Når du ikke noen, er det god plass. # Du kan måle med din egen kropp.
2 # Du skal bare hente litt vann. Hva gjør du med kniven? # setter den i slira først # tar den med i hånda|legger den i gresset|gir den til en venn # Kniven skal i slira hver gang du reiser deg. # Den skal aldri ligge åpen.
2 # Hvorfor har spikkekniven en liten plate foran skaftet? # så hånda ikke glir fram på eggen # så kniven blir penere|så kniven flyter i vann|så kniven blir lettere å løfte # Plata heter parerplate. Den stopper fingrene. # Hva er rett foran plata? # v:spikkekniv
2 # En venn vil låne kniven. Hva gjør du? # setter den i slira og rekker skaftet først # rekker den med spissen først|kaster den forsiktig bort|legger den på fanget hans # Da tar vennen din tak i skaftet, og ingen kommer nær eggen. # Hvilken del skal vennen ta i?
3 # Hvorfor er en skarp kniv tryggere enn en sløv? # Du trenger mindre kraft, så den glipper sjeldnere. # Den er så lett at den ikke kan skjære deg.|Den er tryggere fordi den alltid er mye mindre.|Du trenger ikke slire til en skarp kniv. # Med en sløv kniv må du trykke hardt. Da er det lett å gli. # Hva må du gjøre når kniven ikke skjærer?
3 # Kniven setter seg fast i pinnen hele tiden. Hva gjør du? # snur pinnen og spikker fra den andre enden # trykker så hardt du kan|vrir kniven rundt|spikker mot deg i stedet # Da skjærer du sammen med fibrene, og kniven glir lett. # Treet har en retning.
3 # Hvorfor er en fersk pinne fin å spikke i? # Den er mykere enn en tørr. # Den er lengre enn en tørr.|Den er hardere enn en tørr.|Den har ingen fibre. # Fersk ved er full av vann, og da er den myk. # Kjenn på en fersk grein og en gammel planke.
3 # Hva er best å begynne å spikke på? # en rett, fersk pinne av bjørk # en gammel planke med kvister|en rund stein fra stranda|en bit av en sponplate # Rett og fersk ved uten kvister er lettest. # Tenk på hva som er mykt og jevnt.
3 # Hvilken vei går fibrene i en pinne? # på langs, fra ende til ende # på tvers, som ringer|i en spiral utenpå|de ligger hulter til bulter # Fibrene følger stammen og greina fra rot til topp. # Tenk på hvordan en pinne flises opp.
3 # Hvorfor skal du ta tynne spon? # Da er det lettere å styre kniven. # Da blir kniven aldri sløv.|Da trenger du ikke en voksen.|Da blir pinnen lengre. # Tykke spon krever mye kraft, og da kan kniven gå for langt. # Tenk på hvor mye kraft du må bruke.
4 # Spissen på pinnen din blir skjev. Hva hjelper? # å dreie pinnen litt for hvert spon # å bare spikke på én side|å bruke en større kniv|å dyppe spissen i vann # Dreier du hele veien rundt, tar du like mye på alle sidene. # Tenk på hvordan en blyant spisses.
4 # Hvorfor er det vanskelig å spikke der det er en kvist? # Der svinger fibrene, og veden er hard. # Der er det hull i pinnen.|Der er veden myk som smør.|Der er barken alltid borte. # Rundt kvisten bøyer fibrene av, og kniven stopper. # Hva skjer med fibrene der greina vokste ut?
4 # Du fikk et lite kutt i fingeren. Hva gjør du først? # trykker rent tøy mot såret og sier fra # gjør pinnen ferdig først|skjuler det for de voksne|rister hånda til det slutter # Trykk stopper blodet. Si alltid fra til en voksen, også om små kutt. # Hva stopper blodet?
4 # Hvordan er det med kniver på skolen? # Læreren deler dem ut og teller dem inn igjen. # Alle tar med sin egen kniv i sekken.|Man kan ha kniv i lomma hvis den er liten.|Den største eleven passer på knivene. # Kniven hører til i verkstedet eller på tur med voksne. Ta den aldri med på skolen på egen hånd. # Hvem har ansvaret i verkstedet?
4 # Hvorfor skal skaftet på kniven være tørt? # Et vått skaft er glatt, og hånda kan gli. # Et vått skaft gjør eggen sløv.|Et vått skaft gjør kniven tyngre å bære.|Et vått skaft lager flekker på pinnen. # Når hånda glir, kan den havne på eggen. # Tenk på såpe i hånda.
4 # Du vil lage en rørepinne til saft. Hvilket tre er lurt? # en fersk bjørkegrein # en bit av en gammel, malt planke|en grein av et tre du ikke kjenner|en bit av en sponplate med lim # Maling og lim skal ikke i maten. Bjørk er trygt og jevnt å spikke i. # Rørepinnen skal i noe man drikker.
5 # Tobias spikket en smørekniv der fibrene gikk på tvers av bladet. Den knakk. Hvorfor? # Tre brekker lett langs fibrene. # Smør er for hardt for tre.|Tre blir alltid svakt når man spikker.|Bladet hadde for få kvister. # Når fibrene går på tvers av bladet, er det lite som holder dem sammen. Legg fibrene på langs. # Hvilken vei er en pinne lettest å dele?
5 # «Jeg vil ha en sløv kniv, for den er ikke farlig.» Hva er det beste svaret? # Med en sløv kniv må du trykke, og da glipper den. # Det er riktig, for sløve kniver kan ikke skjære.|Det er riktig, for da trenger du ikke en voksen.|Kniver blir farlige først når de er lange. # Skarp kniv og rolige, små spon er tryggest. # Hva skjer når du må bruke mye kraft?
5 # Aslak satte et ferskt skaft stramt i et hull. En måned etter var det løst. Hvorfor? # Veden tørket og krympet. # Hullet vokste av seg selv.|Fersk ved blir større når den tørker.|Skaftet mistet fibrene sine. # Fersk ved har vann i seg. Når vannet går ut, blir veden tynnere. # Hva forsvinner når ved tørker?
5 # Du skal spikke en krok av ei grein. Hvor er kroken sterkest? # der fibrene følger svingen i greina # der fibrene er skåret tvers over|der veden er tynnest|der det er sprekker # Naturlige kroker holder godt, fordi fibrene går hele veien rundt svingen. # Hva holder sammen treet?
5 # Mei og Adam spikker. Mei sitter og skjærer bort fra seg. Adam står og skjærer mot tommelen. Hva må Adam endre på? # både hvordan han står og veien kniven går # bare veien kniven går|bare hvordan han står|ingenting, begge gjør det trygt # Han skal sitte i ro og skjære bort fra seg og hånda som holder. # Se etter mer enn én ting.
5 # Hvorfor tar mange bort barken først når de lager en plantepinne? # Da ser de fibrene, og kniven glir jevnere. # Da blir pinnen dobbelt så lang.|Da blir pinnen giftfri for plantene.|Da kan de spikke uten slire. # Uten bark ser du hvilken vei fibrene går, og hvor kvistene er. # Hva gjemmer seg under barken?
`);
const SPIKK_S = lesS(`
1 # Du skal sitte når du spikker. # Du skal gå når du spikker.
1 # Kniven bor i slira. # Kniven bor i lomma.
1 # En voksen er med når du spikker. # Det går fint å spikke helt alene.
2 # Hånda som holder pinnen, er bak kniven. # Hånda som holder pinnen, er foran kniven.
2 # Eggen er den skarpe kanten. # Eggen er delen du holder i.
2 # Du rekker kniven med skaftet først. # Du rekker kniven med spissen først.
3 # Skjær langs fibrene. # Skjær på tvers av fibrene, så går det lettest.
3 # Fersk ved er mykere enn tørr. # Tørr ved er mykere enn fersk.
4 # En skarp kniv krever mindre kraft. # En sløv kniv krever mindre kraft.
4 # Si fra til en voksen om små kutt også. # Små kutt trenger ingen å vite om.
4 # Rundt kvister er veden hard. # Rundt kvister er veden ekstra myk.
5 # Ved krymper når den tørker. # Ved vokser når den tørker.
5 # Tre brekker lettest langs fibrene. # Tre brekker lettest på tvers av fibrene.
5 # Setter kniven seg fast, kan du snu pinnen. # Setter kniven seg fast, må du trykke hardere.
`);
const SPIKK_T = lesT(`
0 # Sitter med føttene i gulvet
0 # Skjærer bort fra seg
0 # Har en armlengde til de andre
0 # Setter kniven i slira før hun går
0 # Tar tynne spon
0 # Rekker skaftet først
0 # Har en voksen ved siden av seg
0 # Bruker en skarp kniv
1 # Går mens han spikker # Den som går, kan snuble med kniven i hånda.
1 # Skjærer mot tommelen # Glipper kniven, treffer den tommelen.
1 # Legger kniven åpen i gresset # Ingen ser en kniv i gresset.
1 # Sitter tett inntil en venn # Vennen kan få kniven i seg.
1 # Trykker hardt med en sløv kniv # Da glipper kniven lett.
1 # Peker på noen med kniven # Kniven skal aldri peke mot folk.
1 # Løper med kniven i hånda # Kniven skal i slira før du reiser deg.
1 # Har kniven i skolesekken # Kniv tar du aldri med på skolen på egen hånd.
`);
const KNIVDEL = [["spiss", "delen som er lengst fram", "Trykk på spissen.", 1], ["egg", "den skarpe kanten som skjærer", "Trykk på eggen, den skarpe kanten.", 1], ["rygg", "den butte, tykke siden", "Trykk på ryggen på kniven.", 2], ["vern", "stopper hånda så den ikke glir fram", "Trykk på delen som stopper hånda.", 2], ["skaft", "det du holder i", "Trykk på delen du skal holde i.", 1], ["slire", "beskytter eggen når kniven ikke er i bruk", "Trykk på det kniven skal ligge i etterpå.", 1]];
const KNAVN = { spiss: "spiss", egg: "egg", rygg: "rygg", vern: "parerplate", skaft: "skaft", slire: "slire" };
const pinner = (n, r) => { const v = r.av(["del", "rest", "tid"]), hvem = r.av(NAVN);
  if (v === "del") { const a = r.hel(6, n > 4 ? 14 : 10), k = r.hel(2, n > 4 ? 5 : 4); return { type: "tall", sp: `${hvem} vil spikke ${tallord(k)} plantepinner. Hver skal være ${a} cm. Hvor lang må greina være?`, svar: a * k, enhet: "cm", hint: "Hvor mange cm trengs til alle pinnene til sammen?", losning: `${k} pinner på ${a} cm: ${k} · ${a} = ${a * k} cm.` }; }
  if (v === "rest") { const a = r.hel(8, 15), k = r.hel(2, 3), x = r.hel(2, 7), L = a * k + x; return { type: "tall", sp: `En grein er ${L} cm. ${hvem} lager ${tallord(k)} pinner på ${a} cm av den. Hvor mange cm blir det til overs?`, svar: x, enhet: "cm", hint: "Finn først ut hvor mye pinnene bruker til sammen.", losning: `Pinnene bruker ${k} · ${a} = ${a * k} cm. Da er det ${L} − ${a * k} = ${x} cm igjen.` }; }
  const m = r.hel(4, 9), k = r.hel(3, 6); return { type: "tall", sp: `${hvem} bruker omtrent ${m} minutter på å spikke én spiss. Hvor mange minutter trengs til ${tallord(k)} spisser?`, svar: m * k, enhet: "minutter", hint: `Legg sammen ${m} for hver spiss.`, losning: `${k} · ${m} = ${m * k} minutter. Ta gjerne en pause, så du holder deg våken og rolig.` }; };
ferdighet({
  id: "kh3-spikke", fag: "kunst", trinn: 3, kap: "Tre og leire", navn: "Spikke trygt", ikon: "🔪", om: "Bruk kniv på en trygg måte, og få treet til å bli slik du vil.",
  forklar: () => [
    { t: "Folk har spikket like lenge som det har vært kniver. Trykk på delene på kniven og finn ut hva de heter.", f: F.bilde("kniv_deler", { utforsk: { spiss: "Lengst fram. Pek den aldri mot noen.", egg: "Den skarpe kanten. Det er den som skjærer.", rygg: "Den butte siden.", vern: ["parerplate", "Stopper hånda, så den ikke glir fram på eggen."], skaft: "Her holder du.", slire: "Her bor kniven når den ikke er i bruk." } }) },
    { t: "**Sitt i ro** med føttene i gulvet. Strekk ut armen: når du ikke noen, er det god nok plass. En voksen som kan det, er alltid med.", f: F.teknikk("spikke", 1, { nr: false }) },
    { t: "Skjær **bort fra deg**. Hånda som holder pinnen, er **bak** kniven. Glipper kniven, går den ut i lufta.", f: F.trygg("kniv", true) },
    { t: "Slik må du ikke gjøre. Her går kniven rett mot hånda.", f: F.trygg("kniv", false) },
    { t: "Tre er bygd av lange, tynne **fibre**, som sugerør i en bunt. De går på langs. Skjær samme vei som fibrene, og ta tynne spon. Setter kniven seg fast, snur du pinnen og spikker fra den andre enden.", f: F.teknikk("spikke", 3, { nr: false }) },
    { t: "Velg en rett, fersk pinne uten kvister. Bjørk og osp er fine. Fersk ved er mykere enn tørr. Spør den som eier skogen, før du tar en grein. En grein som nettopp har blåst ned, er også fersk.", f: rad([["s:bjork", "bjørk"], ["s:osp", "osp"]], 140) },
    { t: "En **skarp** kniv er tryggere enn en sløv. Med en sløv kniv må du trykke hardt, og da glipper den lett. Skjærer du deg, trykker du rent tøy mot såret og sier fra til en voksen, også når det er et lite kutt." },
    { t: "Ferdig? Sett kniven i slira med en gang. Skal en annen ha den, rekker du den med **skaftet først**.", f: F.teknikk("spikke", 4, { nr: false }) },
    { t: "**Nå er det din tur.** Lag en plantepinne sammen med en voksen. Du trenger kniv og en fersk pinne, tykk som tommelen din og omtrent 20 cm lang. Spikk den ene enden spiss, og ta bort litt bark øverst, så du kan skrive navnet på planten. Sett av et kvarter. Det virker når pinnen står støtt i jorda og du kan lese navnet.", f: rad([["s:bjork", "pinne"], ["v:spikkekniv", "kniv"], ["v:blyant", "blyant"]], 110) }
  ],
  oppgave: velg({
    1: [spm(SPIKK_Q), spm(SPIKK_Q), sant(SPIKK_S), steg(SPIKK_STEG), sort("Hvem spikker trygt?", ["Trygt", "Farlig"], SPIKK_T, 4, "Kunne noen bli skåret?"), trykkO(KNIVDEL.filter(x => x[3] === 1).map(([k, , sp]) => [1, "kniv_deler", k, sp, `Delen heter ${KNAVN[k]}.`, "Se på formen til hver del.", ["spiss", "egg", "skaft", "slire"]]))],
    2: [spm(SPIKK_Q), spm(SPIKK_Q), sant(SPIKK_S), steg(SPIKK_STEG), sort("Hvem spikker trygt?", ["Trygt", "Farlig"], SPIKK_T, 6, "Kunne noen bli skåret?"), trykkO(KNIVDEL.map(([k, , sp]) => [2, "kniv_deler", k, sp, `Delen heter ${KNAVN[k]}.`, "Se på formen til hver del."]))],
    3: [spm(SPIKK_Q), spm(SPIKK_Q), sant(SPIKK_S), steg(SPIKK_STEG), sort("Hvem spikker trygt?", ["Trygt", "Farlig"], SPIKK_T, 7, "Kunne noen bli skåret?"), parO("Hva gjør delene på kniven?", KNIVDEL.map(([k, om]) => [stor1(KNAVN[k]), om]), 4, "Se for deg kniven i hånda.")],
    4: [spm(SPIKK_Q), spm(SPIKK_Q), sant(SPIKK_S), steg(SPIKK_STEG), pinner, tegnO([[4, "Tegn en ting du vil spikke, for eksempel en krok, en skje eller en båt. Tegn den stor.", ["Jeg har tegnet hele tingen.", "Jeg har tegnet en pil som viser hvilken vei fibrene skal gå.", "Jeg har skrevet hvor lang den skal være."], "En skisse hjelper deg å tenke før du skjærer. Fibrene bør gå på langs av de tynne delene, for da blir de sterke.", { format: "liggende" }]]), feilO([["Leila skal spikke en plantepinne.", ["Finn en rett, fersk pinne.", "Sett deg med god plass rundt deg.", "Skjær tynne spon bort fra deg.", "Drei pinnen litt for hvert spon.", "Sett kniven i slira."]]], [["Hold hånda foran eggen.", "Hånda skal alltid være bak kniven."], ["Gå rundt mens du spikker.", "Du skal sitte i ro."], ["Trykk hardt med en sløv kniv.", "Da glipper kniven lett. Bruk en skarp kniv."], ["Legg den åpne kniven i gresset.", "Kniven skal i slira når den ikke er i bruk."]], "Hvor kunne noen skjære seg?")],
    5: [spm(SPIKK_Q), spm(SPIKK_Q), spm(SPIKK_Q), sant(SPIKK_S), pinner, feilO([["Ravi skal spikke en smørekniv.", ["Tegn formen på et emne der fibrene går på langs.", "Sett deg med god plass rundt deg.", "Skjær tynne spon bort fra deg.", "Snu emnet når kniven setter seg fast.", "Puss langs fibrene.", "Sett kniven i slira."]], ["Hanna skal spikke en krok av ei grein.", ["Finn ei fersk grein med en naturlig krok.", "Sett deg med føttene i gulvet.", "Ta av barken med tynne spon.", "Spikk spissen rund, så den ikke stikker.", "Sett kniven i slira før du reiser deg."]]], [["Rekk den åpne kniven til en venn med spissen først.", "Sett kniven i slira, og rekk skaftet først."], ["Spikk mot hånda som holder.", "Hånda skal være bak kniven."], ["Velg en gammel, tørr bit full av kvister.", "Fersk, rett ved uten kvister er lettest og tryggest."], ["Hold emnet mot låret og skjær nedover.", "Kniven skal gå bort fra kroppen."]], "Se etter både utstyr, fibre og sikkerhet.")]
  }),
  rask: raskO([["Skarp kant på kniven", "eggen"], ["Her holder du", "skaftet"], ["Kniven bor her", "slira"], ["Tykk, butt side", "ryggen"], ["Lengst fram på kniven", "spissen"], ["Skjær denne veien", "bort fra deg"], ["Pinnen er myk når den er", "fersk"], ["De går på langs i treet", "fibrene"], ["Her er veden hard", "kvisten"]])
});

/* ================= LIM, SPIKER OG SKRUE ================= */
const SAM_STEG = [["lime", "Lime tre", ["Prøv om bitene passer uten lim.", "Stryk trelim tynt utover hele flaten.", "Sett på to tvinger som presser bitene sammen.", "Tørk bort limet som tyter ut, med en fuktig klut."]], ["spikre", "Spikre", ["Gjør spissen på spikeren litt butt.", "Velg steder som ikke er for nær enden.", "Hold spikeren med en tang, og slå den fast.", "Slå rett ned til hodet er helt nede."], 2, 1], ["skru_tre", "Skru sammen", ["Bor et hull som er litt tynnere enn skruen.", "Sett skruen i hullet.", "Trykk og skru med klokka.", "Stopp når hodet er helt nede i treet."], 2]];
const SAM_Q = lesQ(`
1 # Hvilket verktøy slår inn spiker? # @ v:hammer # @ v:fuksvans|@ v:stjerneskrutrekker|@ v:penselflat # Hammeren har et tungt hode som slår spikeren ned. # Det må være tungt.
1 # Hvilket verktøy skrur inn en skrue? # @ v:stjerneskrutrekker # @ v:hammer|@ v:saks|@ v:sandpapir # Skrutrekkeren passer i sporet på skruen og dreier den rundt. # Skruen skal rundt og rundt.
1 # Hva holder trebitene sammen mens limet tørker? # @ v:tvinge # @ v:hammer|@ v:linjal|@ v:fuksvans # Tvinga presser bitene mot hverandre. # Den klemmer som en stor klype.
1 # Hva beskytter øynene når du hamrer? # @ v:vernebriller # @ v:forkle|@ v:hansker|@ v:horselsvern # Spiker og fliser kan sprette. Brillene stopper dem. # Du tar dem på hodet, foran øynene.
1 # Hva fester du to trebiter med når ingenting skal synes? # trelim # tegnestifter|teip|spiker # Limet ligger mellom bitene, og ingen ser det. # Det ligger inni.
1 # Hvilken av disse er en skrue? # @ v:skrue # @ v:spiker|@ v:treplugg|@ v:naalepute # En skrue har en gjenge som går rundt som en trapp. # Se etter noe som snor seg.
2 # Hvordan holder du en liten spiker uten å slå deg på fingrene? # med en tang # med to fingre|med tærne|med munnen # Tanga holder fingrene langt fra hammeren. # Hva kan være mellom fingrene og hammeren? # f:hammer
2 # Hvor holder du på hammeren? # langt nede på skaftet # helt oppe ved hodet|på selve hodet|midt på hodet og skaftet # Da får hodet fart, og hammeren gjør jobben for deg. # Tenk på en lang svingende arm.
2 # Hvilken vei skrur du en vanlig skrue inn? # med klokka # mot klokka|fram og tilbake|det er helt likt # Med klokka går den inn, og mot klokka går den ut. # Tenk på viserne på en klokke.
2 # Det tyter lim ut mellom bitene. Hva gjør du? # tørker det bort med en fuktig klut # lar det bli til neste dag|strør sagmugg på|skrur av tvinga # Tørket lim er hardt og vanskelig å få bort. # Gjør det mens limet er vått. # t:lime:3
2 # Hvor mye lim trenger du? # et tynt lag over hele flaten # en stor klatt midt på|så mye at det renner|bare en prikk i hjørnet # Et tynt, jevnt lag holder bedre enn et tykt. # Limet skal nå overalt, men ikke flyte.
2 # Hva kan skje når du slår en spiker helt ytterst på en trebit? # Treet kan sprekke. # Spikeren blir lengre.|Treet blir mykere.|Hammeren blir sløv. # Spikeren presser fibrene fra hverandre, og ytterst er det lite som holder. # Tenk på fibrene i treet.
3 # Hvorfor borer vi et lite hull før vi skrur? # Da sprekker ikke treet så lett. # Da trenger vi ikke skrue.|Da blir skruen lengre.|Da kan vi skru mot klokka. # Hullet gir plass til skruen, så den ikke presser treet fra hverandre. # Hvor skal treet gjøre av seg?
3 # Hva er lettest å ta fra hverandre igjen? # to biter som er skrudd # to biter som er limt|to biter som er spikret og limt|to biter som er limt med tvinge # Skruen kan skrus ut igjen. Limet sitter for alltid. # Tenk på hva som kan gå motsatt vei.
3 # Hvorfor må flatene være rene før du limer? # Støv ligger mellom limet og treet. # Rent tre er alltid tykkere.|Limet lukter bedre da.|Støv gjør at limet tørker for fort. # Da fester limet seg i støvet i stedet for i treet. # Hva skal limet få tak i?
3 # Bitene er limt. Hvorfor må de stå i ro med tvinger? # Limet trenger press og tid. # Treet må hvile etter sagingen.|Limet må få litt sol.|Tvingene varmer opp treet. # Uten press blir det luft mellom bitene, og da holder limet dårlig. # Hva gjør tvinga? # t:lime:3
3 # Du skal pusse en trebit glatt. Hvilket sandpapir begynner du med? # det grove, med lavt tall # det fine, med høyt tall|det spiller ingen rolle|det våte # Det grove tar bort mye. Så gjør det fine flaten glatt. # Lavt tall er grovt, høyt tall er fint.
3 # Hvorfor legger du små trebiter mellom tvinga og det du limer? # så tvinga ikke lager merker # så limet blir billigere|så det går fortere å tørke|så bitene blir lengre # Tvinga er hard, og myk ved får lett bulker. # Se på der tvinga trykker.
4 # Beinet på en krakk skal kunne byttes senere. Hva fester du det med? # skrue # trelim|spiker og lim|tapet- og papirlim # Skruer kan skrus ut igjen, så krakken kan repareres. # Hva kan du ta ut uten å ødelegge?
4 # Hvorfor gjør mange spissen på spikeren litt butt først? # Da knuser den fibrene i stedet for å skille dem. # Da går spikeren fortere rundt.|Da ser spikeren kortere ut.|Da blir spikeren sterkere mot rust. # En spiss spiker kan kile fibrene fra hverandre, så treet sprekker. # Tenk på hva en kile gjør. # t:spikre:1
4 # Du skal feste et skilt til en trebit, men det skal ikke synes noe foran. Hva velger du? # trelim på baksiden # to store spikre foran|fire skruer foran|en skrue midt på # Lim på baksiden synes ikke. # Hva ligger skjult?
4 # To spikre skal inn i den samme trebiten. Hvordan setter du dem? # litt forskjøvet, ikke på samme linje # rett etter hverandre på samme linje|i det samme hullet|begge helt ytterst # På samme linje går de i de samme fibrene, og da kan treet sprekke. # Tenk på fibrene, som går på langs.
4 # Skrutrekkeren hopper ut av skruen hele tiden. Hva er mest sannsynlig galt? # Den passer ikke i sporet. # Skruen er for ny.|Treet er for tørt.|Du skrur for sakte. # Velg en skrutrekker som fyller hele sporet, og trykk mens du skrur. # Se på spissen og på hodet til skruen.
4 # Limet løsnet etter en time. Hva er mest sannsynlig grunn? # Bitene var ikke presset lenge nok. # Laget med lim var for tynt og jevnt.|Treet hadde for mange fibre.|Flatene var for rene. # Trelim må ha press til det er tørt. Les på flaska hvor lenge. # Hva gjør en tvinge?
5 # Hvorfor bruker noen både lim og spiker? # Spikeren holder bitene i ro mens limet tørker. # Spikeren gjør limet gjennomsiktig.|Limet gjør spikeren kortere.|Da trenger de ikke måle først. # Da får limet press uten tvinge, og bitene sitter ekstra godt. # Hva trenger limet mens det tørker?
5 # Du skal lage en kasse som skal flyttes flatpakket og settes sammen igjen. Hva passer best? # skruer # trelim|spiker|lim og spiker # Skruer kan tas ut og settes inn igjen. # Kassen skal tas fra hverandre uten skade.
5 # Hvilken skjøt har mest flate å lime på? # @ j:finger # @ j:butt|@ j:gjaering # Når delene griper inn i hverandre, får limet flere flater å holde i. # Tell flatene som møtes.
5 # Yusuf sier: «Jo mer lim, jo sterkere.» Hva er riktigst? # Et tynt lag og godt press er sterkest. # Han har rett, det skal renne av lim.|Lim trenger ikke press hvis det er mye av det.|Det er best uten lim på hele flaten. # Er laget tykt, holder limet bare i seg selv og ikke i treet. # Hva skal limet få tak i?
5 # En hylle ble festet med lim på en malt vegg av tre. Den falt ned. Hvorfor? # Limet satt fast i malingen, og malingen løsnet. # Maling gjør tre for tungt.|Lim virker bare på vegger av stein.|Hyller kan aldri festes. # Trelim må få tak i selve treet. Her er skruer et bedre valg. # Hva var det limet egentlig festet seg i?
5 # Du har pusset kassen, og nå er treet litt loddent. Hva gjør du? # pusser lett med finere sandpapir langs fibrene # pusser på tvers med det groveste|tar på et tykt lag lim|skjærer med kniv # Fint papir tar de små hårene. Puss langs fibrene, så synes ikke ripene. # Lavt tall er grovt, høyt tall er fint.
`);
const SAM_S = lesS(`
1 # Hammeren slår inn spiker. # Hammeren skrur inn skruer.
1 # Bruk briller når du hamrer. # Du trenger ikke briller når du hamrer.
1 # Limet må tørke før du bruker tingen. # Du kan bruke tingen med en gang limet er på.
2 # Hold hammeren langt nede på skaftet. # Hold hammeren helt oppe ved hodet.
2 # Skruen går inn når du skrur med klokka. # Skruen går inn når du skrur mot klokka.
2 # En tang kan holde små spikre. # Små spikre må du holde med fingrene.
3 # Skruer kan tas ut igjen. # Trelim kan skrus ut igjen.
3 # Et tynt lag lim holder best. # Et tykt lag lim holder best.
3 # Lavt tall på sandpapir betyr grovt. # Lavt tall på sandpapir betyr fint.
4 # Et hull først hindrer at treet sprekker. # Et hull først gjør at treet sprekker.
4 # Puss langs fibrene. # Puss på tvers av fibrene.
5 # Den lengste delen av spikeren skal ned i den nederste biten. # Den lengste delen av spikeren skal være i den øverste biten.
5 # Lim holder dårlig på støvete flater. # Lim holder best når det er støv på flatene.
`);
const SAM_T = lesT(`
0 # Bitene skal aldri fra hverandre, og ingenting skal synes
0 # Du skal feste to tynne finerbiter flatt mot hverandre
0 # Du limer en liten figur på en trekloss
0 # Et knust skaft skal bli helt igjen
2 # Beina på et bord skal kunne tas av når dere flytter
2 # Lokket på batterirommet skal kunne åpnes igjen
2 # En hylle skal kunne settes opp og tas ned igjen
2 # Delene i en flatpakke skal settes sammen, og kanskje flyttes senere
`);
const SPIKERFIG = (t, sp) => { const k = 26; return F.svg(260, 40 + 7 * k, `<rect x="40" y="30" width="180" height="${t * k}" fill="#f0cf96" stroke="#8a5a2b" stroke-width="3"/><rect x="40" y="${30 + t * k}" width="180" height="${Math.min(4, 7 - t) * k}" fill="#e2b877" stroke="#8a5a2b" stroke-width="3"/><path d="M130 30v${sp * k - 8}l0 8" stroke="#6b7686" stroke-width="8"/><rect x="116" y="22" width="28" height="9" rx="3" fill="#6b7686"/>${F.tx(24, 34 + t * k / 2, "A", { s: 20 })}${F.tx(24, 38 + t * k + 40, "B", { s: 20 })}`, { alt: "En spiker gjennom to trebiter, A øverst og B nederst", maks: 280 }); };
const spikerlengde = (n, r) => { const mm = n > 4, e = mm ? "mm" : "cm", t = r.av(mm ? [12, 15, 18, 20, 25, 30] : [1, 2, 3]), v = mm && r.sjanse(.5); return v ? { type: "tall", sp: `En spiker er ${3 * t} ${e} lang. En tredel av den er i den øverste biten, og resten er i den nederste. Hvor mange ${e} er i den nederste biten?`, svar: 2 * t, enhet: e, hint: "Del spikeren i tre like lange deler først.", losning: `Hver tredel er ${t} ${e}. To tredeler er ${t} + ${t} = ${2 * t} ${e}.` } : { type: "tall", sp: `Regel: En tredel av spikeren skal være i den øverste biten, og to tredeler i den nederste. Den øverste biten er ${t} ${e} tykk. Hvor lang spiker trenger du?`, svar: 3 * t, enhet: e, hint: `${t} ${e} er én av tre like lange deler.`, losning: `Alle de tre delene er ${t} ${e}. ${t} + ${t} + ${t} = ${3 * t} ${e}.` }; };
const antallskruer = (n, r) => { const h = r.hel(3, 6), p = r.av([2, 4]), hvem = r.av(NAVN), har = h * p + r.hel(1, 5); return r.sjanse(.5) ? { type: "tall", sp: `${hvem} lager en vegg til ei hytte av ${tallord(h)} planker. Hver planke festes med ${tallord(p)} skruer. Hvor mange skruer trengs?`, svar: h * p, enhet: "skruer", hint: "Like mange skruer til hver planke.", losning: `${h} · ${p} = ${h * p} skruer.` } : { type: "tall", sp: `${hvem} har ${har} spikre. En kasse skal lages av ${tallord(h)} planker, og hver planke skal ha ${tallord(p)} spikre. Hvor mange spikre blir igjen?`, svar: har - h * p, enhet: "spikre", hint: "Finn først ut hvor mange spikre kassen trenger.", losning: `Kassen trenger ${h} · ${p} = ${h * p} spikre. ${har} − ${h * p} = ${har - h * p} igjen.` }; };
const VKT = [["v:hammer", "slå inn spiker"], ["v:stjerneskrutrekker", "skru inn skruer"], ["v:tvinge", "presse sammen det som limes"], ["v:limflaske", "lime treflater sammen"], ["v:sandpapir", "gjøre treet glatt"], ["v:vernebriller", "beskytte øynene"], ["v:knipetang", "dra ut spiker"], ["v:fuksvans", "sage av en planke"], ["v:vinkel", "tegne en strek rett på kanten"], ["v:tommestokk", "måle hvor lang planken er"], ["v:skrustikke", "holde treet fast mens du sager"], ["v:syl", "lage et lite merke før du borer"]];
ferdighet({
  id: "kh3-sammen", fag: "kunst", trinn: 3, kap: "Tre og leire", navn: "Lim, spiker og skrue", ikon: "🔨", om: "Sett sammen tre på tre måter, og velg den som passer.",
  forklar: () => [
    { t: "To trebiter kan settes sammen på mange måter. Her lærer du tre av dem: **lim**, **spiker** og **skrue**.", f: rad([["v:limflaske", "lim"], ["v:spiker", "spiker"], ["v:skrue", "skrue"]], 110) },
    { t: "**Lim:** Prøv først om bitene passer. Flatene skal være rene. Stryk limet tynt utover hele flaten. Et tynt lag holder bedre enn et tykt.", f: F.teknikk("lime", 2, { nr: false }) },
    { t: "Trelim trenger **press og tid**. Tvinga klemmer bitene sammen. Tørk bort det som tyter ut, mens det er vått. Hvor lenge det må stå, leser du på flaska.", f: F.teknikk("lime", 3, { nr: false }) },
    { t: "**Spiker:** Ta på briller. Hold spikeren med en tang, så er fingrene trygge. Slå lett først, så hardere. Hold langt nede på skaftet, så får hammeren fart.", f: F.trygg("hammer", true) },
    { t: "Ikke slå spikeren helt ytterst. Da presser den fibrene fra hverandre, og treet sprekker. Den lengste delen av spikeren skal ned i den nederste biten (B).", f: SPIKERFIG(2, 5.6) },
    { t: "**Skrue:** Bor et lite hull først, sammen med en voksen. Da sprekker ikke treet. Skru **med klokka** for å få skruen inn, og **mot klokka** for å få den ut.", f: F.teknikk("skru_tre", 3, { nr: false }) },
    { t: "Hvilken skal du velge? **Lim** når ingenting skal synes. **Spiker** når det skal gå fort. **Skrue** når tingen skal kunne tas fra hverandre eller repareres." },
    { t: "**Nå er det din tur.** Lag en bokstøtte av to trebiter på omtrent 12 cm, sammen med en voksen. Lim den ene kanten på den andre, så de står som en L, og fest med to spikre. Puss kantene. Arbeidet tar en halvtime, og så må limet tørke. Det virker når den står rett opp og holder tre bøker på plass.", f: rad([["v:limflaske", "lim"], ["v:hammer", "hammer"], ["v:sandpapir", "sandpapir"]], 110) }
  ],
  oppgave: velg({
    1: [spm(SAM_Q), spm(SAM_Q), sant(SAM_S), steg(SAM_STEG), parO("Hva brukes verktøyet til?", VKT.slice(0, 6).map(([k, t]) => ["@ " + k, t]), 3, "Se for deg at du holder det i hånda.")],
    2: [spm(SAM_Q), spm(SAM_Q), sant(SAM_S), steg(SAM_STEG), parO("Hva brukes verktøyet til?", VKT.map(([k, t]) => ["@ " + k, t]), 4, "Se for deg at du holder det i hånda.")],
    3: [spm(SAM_Q), spm(SAM_Q), sant(SAM_S), steg(SAM_STEG), sort("Hva passer best her?", ["Lim", "Skrue"], SAM_T.map(([t, k]) => [t, k ? 1 : 0]), 4, "Skal det kunne tas fra hverandre igjen?"), antallskruer, parO("Hva brukes verktøyet til?", VKT.map(([k, t]) => ["@ " + k, t]), 5, "Se for deg at du holder det i hånda.")],
    4: [spm(SAM_Q), spm(SAM_Q), sant(SAM_S), steg(SAM_STEG), sort("Hva passer best her?", ["Lim", "Skrue"], SAM_T.map(([t, k]) => [t, k ? 1 : 0]), 6, "Skal det kunne tas fra hverandre igjen?"), antallskruer, spikerlengde, feilO([["Sara limer sammen to biter.", ["Prøv om bitene passer.", "Børst bort støvet.", "Stryk på et tynt lag trelim.", "Sett på to tvinger.", "Tørk bort limet som tyter ut."]]], [["Ta på et så tykt lag at det renner.", "Et tynt lag holder best."], ["Ta av tvingene etter ett minutt.", "Limet må ha press til det er tørt. Les på flaska."], ["Strø sagmugg mellom bitene først.", "Flatene skal være rene."]], "Hva trenger limet?")],
    5: [spm(SAM_Q), spm(SAM_Q), sant(SAM_S), spikerlengde, spikerlengde, antallskruer, feilO([["Henrik spikrer sammen en kasse.", ["Ta på vernebriller.", "Mål og merk hvor spikrene skal stå.", "Hold spikeren med en tang.", "Slå noen lette slag først.", "Slå til hodet er helt nede."]], ["Tiril skrur fast et bord.", ["Mål og merk stedene.", "Spenn bitene sammen.", "Bor et tynt hull sammen med en voksen.", "Velg en skrutrekker som passer i sporet.", "Trykk og skru med klokka."]]], [["Hold spikeren med fingrene rett under hammeren.", "Bruk en tang, så er fingrene langt unna."], ["Skru mot klokka for å få skruen inn.", "Med klokka går den inn."], ["Sett festet helt ytterst på kanten.", "Der sprekker treet lett."], ["Bor et hull som er bredere enn skruen.", "Da får skruen ikke tak. Hullet skal være litt tynnere."]], "Se etter både sikkerhet og om det vil holde.")]
  }),
  rask: raskO([["Slår inn spiker", "hammer"], ["Presser det som limes", "tvinge"], ["Beskytter øynene", "vernebriller"], ["Drar ut spiker", "knipetang"], ["Gjør treet glatt", "sandpapir"], ["Kan skrus ut igjen", "skrue"], ["Måler planken", "tommestokk"], ["Skrur skruen inn", "skrutrekker"], ["Sager av planken", "sag"]])
});

/* ================= LEIRE ================= */
const LEI_STEG = [["klypekopp", "Klypekopp", ["Rull en ball av leire.", "Press tommelen ned i midten.", "Klyp veggen tynnere, og drei koppen.", "Glatt kanten med en fuktig finger."]], ["polse", "Kopp av pølser", ["Trill pølser som er like tykke.", "Lag en flat bunn, og legg på den første pølsa.", "Bygg oppover, pølse for pølse.", "Dra leira fra pølse til pølse, så skjøten blir borte."]], ["plate", "Eske av plater", ["Kjevl leira ut mellom to lister.", "Skjær ut delene etter en mal.", "Riss kantene, og ta på slikker.", "Trykk delene sammen, og glatt hjørnene."], 2], ["skjote_leire", "Sette på en hank", ["Riss kryss i leira der delene skal møtes.", "Stryk på slikker.", "Trykk delen på plass.", "Legg en tynn pølse rundt skjøten, og glatt den ut."], 2]];
const LEI_Q = lesQ(`
1 # Hva bruker du til å rulle leira flat? # @ v:kjevle # @ v:hammer|@ v:svamp|@ v:saks # Kjevlet ruller over leira, så den blir en jevn plate. # Du kan bruke det samme når du baker.
1 # Hva er limet når du skal feste leire til leire? # slikker # trelim|teip|sand # Slikker er leire som er rørt ut med vann. # Det er laget av leire og vann.
1 # Hvordan kjennes frisk leire? # myk og litt våt # hard som stein|varm som suppe|luftig som ull # Leira er full av vann, og derfor kan du forme den. # Tenk på hva som gjør den lett å forme.
1 # Hva former du først når du skal lage en klypekopp? # en ball # en firkant|en lang stang|en stjerne # Du ruller en ball og presser tommelen ned i den. # Den triller.
1 # Hva skjer med leire som ligger i lufta? # Den tørker og blir hard. # Den blir våtere.|Den smelter.|Den blir til sand med en gang. # Vannet i leira går ut i lufta. # Hvor blir vannet av?
1 # Du vil bygge en vase av leirepølser. Hva gjør du først? # triller pølsene # maler vasen|brenner vasen|setter på blomster # Du må ha pølser før du kan legge dem oppå hverandre. # Hva må du ha klart først? # t:polse:1
2 # Hva heter det når leira er fast som en hard ost? # lærhard # brent|glasert|smeltet # Da kan du skjære i den og sette på en hank uten at den faller sammen. # Det første ordet er navnet på et materiale av hud.
2 # Hva gjør du før du setter hanken på koppen? # risser i leira og tar på slikker # maler begge delene|tørker delene helt først|smører på trelim # Ripene og slikkeren får delene til å gripe i hverandre. # Riss, slikker, trykk.
2 # Du skal ta vare på leira til neste uke. Hva gjør du? # pakker den tett inn i plast # legger den i sola|setter den i ovnen|lar den ligge på benken # Plasten holder på vannet, så leira ikke tørker. # Hva må ikke forsvinne fra leira?
2 # Hvorfor ruller du leira mellom to like tykke lister? # Da blir plata like tykk overalt. # Da blir leira varmere.|Da tørker leira med en gang.|Da slipper du å bruke kjevle. # Kjevlet hviler på listene og kan ikke gå lenger ned. # Hva hviler kjevlet på? # t:plate:1
2 # Hvor skal du skylle leirehendene først? # i en bøtte med vann # rett i vasken|i do|på genseren # Leire kan tette røret i vasken. I bøtta synker leira til bunns. # Leire synker i vann.
2 # Hva kaller vi ting av brent leire? # keramikk # plastikk|papp|metall # Kopper, fat og potter kan være keramikk. # Kaffekoppen er ofte laget av det.
3 # Hvorfor skal veggen være like tykk hele veien? # Da tørker alt like fort. # Da blir leira mykere i ovnen.|Da kan den ikke knuse mer.|Da trenger den ikke brennes. # Tørker én del før en annen, drar leira i seg selv og sprekker. # Tynn leire tørker fortere enn tykk.
3 # Bunnen er tykk som en never, og resten er tynn. Hva kan skje? # Den kan sprekke når den tørker. # Den blir til glass.|Den blir mykere for hver dag.|Den flyter bort. # Den tynne delen blir tørr først, og da drar den i den tykke. # Hvilken del tørker først?
3 # Hvordan kjenner du at leira ikke er tørr ennå? # Den er kald mot kinnet. # Den er veldig lett.|Den lukter av røyk.|Den er blank som glass. # Vann som går ut i lufta, gjør leira kald. Helt tørr leire kjennes ikke kald. # Prøv med kinnet eller håndbaken.
3 # Hvorfor må figuren være helt tørr før den brennes? # Vann blir til damp og kan sprenge den. # Vannet farger ovnen blå.|Tørr leire blir lettere å bøye.|Våt leire smelter til sand. # Dampen trenger mye mer plass enn vannet. # Hva blir vann til når det koker?
3 # Hva gjør en keramikkovn med leira? # gjør den hard for alltid # gjør den myk igjen|vasker den ren|maler den i farger # Etter brenning kan leira ikke bli myk igjen. # Tenk på forskjellen på en kopp og en leireklump.
3 # Hvem åpner og styrer keramikkovnen? # en voksen som kan det # den som er ferdig først|den som er høyest i klassen|alle etter tur # Ovnen blir rundt 1000 grader, og den må kjølne helt først. # Den er mye varmere enn en stekeovn.
3 # Hva er slikker? # leire rørt ut med vann # vann med såpe|smeltet glass|lim fra butikken # Slikker er tykk som rømme og fester leire til leire. # Den er laget av det samme som koppen.
4 # Hanken falt av da koppen tørket. Hva ble trolig glemt? # å risse og bruke slikker # å bruke nok maling|å telle pølsene|å synge mens man jobbet # Uten riper og slikker ligger delene bare inntil hverandre. # Hva er limet for leire?
4 # Du vil ha en vase som blir videre oppover. Hvordan legger du pølsene? # litt lenger ut for hver runde # rett oppå hverandre|litt lenger inn for hver runde|på høykant # Hver pølse stikker litt utenfor den forrige, og da blir vasen videre. # Tenk på en bolle.
4 # Hvorfor brettes ikke våte leireplater opp til en eske med en gang? # Veggene er så myke at de siger sammen. # Leira er for lett til å stå.|Esker må alltid lages av tre.|Våt leire er for varm. # La platene bli lærharde, så står de av seg selv. # Hva skjer med en myk vegg?
4 # Hvorfor skal leirestøv tørkes med våt klut og ikke feies? # Da kommer ikke støvet opp i lufta. # Da blir støvet til glasur.|Da blir golvet hardere.|Da lukter det bedre i rommet. # Støvet er så fint at du puster det inn. Bruk en våt klut eller en svamp. # Hva skjer når du feier noe som er svært fint?
4 # En figur er tykk som en knyttneve. Hva gjør du før den tørker helt? # huler den ut fra undersiden # legger på mer leire|legger den i vann|dekker den med maling # Tynne vegger tørker jevnt, og vannet slipper ut. # Hva er galt med tykk leire? # t:hulform:2
4 # Kan du drikke av en kopp av selvherdende leire? # Nei, den tåler ikke vann. # Ja, når den er malt.|Ja, hvis den er stor nok.|Ja, etter en dag i fryseren. # Leira er bare tørket, ikke brent. Bruk den til pynt eller tørre ting. # Er den brent?
5 # Et hus av leire skal ha vegger, tak og skorstein. Hvilken måte passer best til veggene? # plater # én stor ball|tynne pølser i spiral|drypp av slikker # Plater er rette og flate, slik vegger er. # Hvilken form har en vegg?
5 # Oskar vil lage en rund krukke som er høyere enn hånda. Hvilken måte passer? # pølser # en klypekopp av én ball|en flat plate|et relieff # Med pølser kan du bygge høyt, litt om gangen. # Hvordan kan du bygge høyt uten at alt siger?
5 # Koppen skal være 9 cm høy når den er ferdig. Hvor høy lager du den? # litt høyere enn 9 cm # akkurat 9 cm|mye lavere enn 9 cm|det går ikke an å vite noe om det # Leira krymper når den tørker og brennes. # Hva blir borte fra leira?
5 # Sara satte tørr hank på en våt kopp. Hanken løsnet. Hvorfor? # Delene krympet ikke like mye. # Hanken var for pen.|Koppen var for rund.|Slikker virker bare på tre. # Den våte koppen krymper mens den tørre hanken står stille. Sett sammen deler som er like fuktige. # Hva skjer når våt leire tørker?
5 # Hvor finner du best ut om en krukke av pølser henger godt sammen? # på innsiden, der pølsene er glattet sammen # på fargen utenpå|på hvor tung krukka er|på hvor mange pølser den har # Er leira dratt fra pølse til pølse, henger veggen sammen. # Utsiden kan godt ha synlige pølser. # t:polse:4
5 # En sprekk i en våt kopp kan ofte reddes. Hva med en sprekk i en helt tørr kopp? # Den er mye vanskeligere å reparere. # Den går bort av seg selv.|Den limes med vann på ett sekund.|Den blir borte når du maler over. # Tørr leire trekker seg sammen og tar ikke imot ny, våt leire. Reparer mens leira er fuktig. # Krymper den nye biten like mye som koppen?
`);
const LEI_S = lesS(`
1 # Leira er myk når den er våt. # Leira er hardest når den er våt.
1 # En klypekopp begynner som en ball. # En klypekopp begynner som en flat firkant.
1 # Slikker er leire og vann. # Slikker er sand og lim.
2 # Plast hindrer at leira tørker. # Plast får leira til å tørke fortere.
2 # Riss begge delene før du fester dem. # Delene må være helt glatte når du fester dem.
3 # Leira må være helt tørr før den brennes. # Leira skal være våt når den brennes.
3 # Brent leire kan aldri bli myk igjen. # Brent leire blir myk igjen i vann.
3 # Veggene skal være like tykke overalt. # Veggene bør være tykke noen steder og tynne andre.
4 # Leira krymper når den tørker. # Leira vokser når den tørker.
4 # Leirestøv tørkes opp med våt klut. # Leirestøv feies opp med tørr kost.
5 # Tykke figurer bør hules ut. # Tykke figurer tørker fortest.
5 # Deler som skal sammen, bør være like fuktige. # En del bør være tørr og en våt når de skal sammen.
`);
const LEI_T = lesT(`
0 # en liten skål som passer i hånda
0 # en liten, rund bolle til ringer
0 # en liten, rund holder til et telys
0 # en liten kopp uten skjøter
1 # en høy, rund vase
1 # en krukke som er høyere enn hånda
1 # en bolle med synlige striper rundt
1 # en stor potte med bue på midten
2 # veggene i et lite hus
2 # en firkantet eske
2 # et flatt fat med blader trykket inn
2 # et navneskilt til døra
`);
const LEI_TILST = lesT(`
0 # Du kan rulle den til en ball
0 # Den henger fast i fingrene
0 # Du kan trille pølser av den
0 # Den er full av vann
0 # Du kan trykke et blad ned i den, så det blir merke
1 # Den er hard som stein
1 # Den kan aldri bli myk igjen
1 # Den kan ha glasur på seg
1 # Du kan spise suppe av den når den er glasert
1 # Den knuser hvis du mister den
`);
const krympe = (n, r) => { const v = r.av(["en", "ferdig", "polse"]), hvem = r.av(NAVN); if (v === "polse") { const h = r.hel(6, 14), t = r.av(n > 4 ? [1, 2] : [1]); return { type: "tall", sp: `${hvem} bygger en krukke av leirepølser. Hver pølse er ${t} cm tykk. Krukka skal bli ${h * t} cm høy. Hvor mange pølser må ligge oppå hverandre?`, svar: h, enhet: "pølser", hint: "Hvor mye høyere blir krukka for hver pølse?", losning: `Hver pølse gir ${t} cm. ${h} · ${t} = ${h * t}, så det trengs ${h} pølser. Glatter ${hvem} hardt, blir de litt flatere, og da trengs det kanskje én til.` }; }
  const k = r.hel(1, 4), a = 10 * k; return v === "en" ? { type: "tall", sp: `Denne leira krymper 1 cm for hver 10 cm. En skål er ${a} cm bred når den er våt. Hvor bred er den når den er brent?`, svar: a - k, enhet: "cm", hint: `Hvor mange ganger går 10 cm i ${a} cm?`, losning: `${a} cm er ${k} · 10 cm, så den krymper ${k} cm. ${a} − ${k} = ${a - k} cm.` } : { type: "tall", sp: `Denne leira krymper 1 cm for hver 10 cm. ${hvem} vil ha et fat som er ${a - k} cm når det er brent. Hvor stort må fatet være når leira er våt?`, svar: a, enhet: "cm", hint: "Det må være større enn det ferdige fatet. Prøv 10, 20, 30 eller 40.", losning: `Er fatet ${a} cm, krymper det ${k} cm. ${a} − ${k} = ${a - k} cm. Det passer.` }; };
const krympsim = (n, r) => { const cm = r.hel(9, 19), leire = r.av(["leirgods", "steingods"]), f = SIM.krymp.verdi({ leire, cm }).ferdig; return { type: "sim", sp: `Skåla skal være omtrent ${Math.round(f)} cm bred når den er ferdig brent. Hvor bred må du lage den når leira er myk?`, sim: "krymp", start: { leire, cm: cm > 13 ? 6 : 20 }, maal: { ferdig: [Math.round(f) - .5, Math.round(f) + .5] }, riktige: { cm }, vis: ["cm"], hint: "Dra i glideren og les av «Ferdig brent».", losning: `Lager du den ${cm} cm, krymper den til omtrent ${Math.round(f)} cm. Du må alltid lage den litt større enn du vil ha den.` }; };
const LEIREDEL = [["myk", "Trykk på leira som er myk nok til å forme.", "Myk leire er full av vann."], ["laer", "Trykk på koppen som er lærhard: fast nok til å få hank.", "Lærhard leire er fast som ost."], ["torr", "Trykk på koppen som er helt tørr og svært skjør.", "Tørr leire er lys og skjør."]];
ferdighet({
  id: "kh3-leire", fag: "kunst", trinn: 3, kap: "Tre og leire", navn: "Forme leire", ikon: "🏺", om: "Klyp, trill og kjevl, og sett sammen deler som holder.",
  forklar: () => [
    { t: "Leire er svært fint slitt stein blandet med vann. Når den er våt, kan du forme den til nesten hva du vil.", f: F.stoffprove("leirevaat", { b: 200 }) },
    { t: "**Klypekopp:** Rull en ball. Press tommelen ned, men ikke helt gjennom. Klyp veggen tynnere mens du dreier. Den skal være like tykk rundt hele.", f: F.teknikk("klypekopp", 3) },
    { t: "**Pølser:** Trill pølser, og legg dem oppå hverandre. Dra leira fra pølse til pølse på innsiden, så de henger sammen. Slik kan du bygge høyt.", f: F.teknikk("polse", 3) },
    { t: "**Plater:** Kjevl leira flat mellom to like tykke lister, og skjær ut deler. Fint til hus, esker og skilt.", f: F.teknikk("plate", 1) },
    { t: "Skal to deler sammen, husker du: **riss, slikker, trykk**. Riss kryss i begge delene, stryk på slikker (leire og vann), og trykk dem sammen.", f: F.teknikk("skjote_leire", 2) },
    { t: "Leira tørker, blir hard og **krymper** litt. Hvis en vegg er tykk ett sted og tynn et annet, tørker den ujevnt og kan sprekke. Lag tykke figurer hule inni.", f: F.teknikk("hulform", 2) },
    { t: "I ovnen blir leira hard for alltid. Den må være **helt tørr** først. Er den kald mot kinnet, er det fortsatt vann i den. Bare voksne bruker ovnen.", f: F.verktoy("keramikkovn", { b: 170 }) },
    { t: "**Nå er det din tur.** Lag en kopp til blyanter. Du trenger leire, et kjevle, en gaffel og litt vann. Lag en rund bunn, og bygg fem pølser oppover. Riss med gaffelen, ta på slikker, og glatt innsiden. Sett av en skoletime. Vask bordet med våt klut etterpå. La koppen tørke sakte i noen dager. Den virker når blyantene står i den uten at den velter, og ingen av pølsene har løsnet.", f: rad([["s:leirevaat", "leire"], ["v:slikker", "slikker"], ["v:svamp", "svamp"]], 110) }
  ],
  oppgave: velg({
    1: [spm(LEI_Q), spm(LEI_Q), sant(LEI_S), steg(LEI_STEG), steg(LEI_STEG), sort("Myk leire eller brent leire?", ["Myk leire", "Brent leire"], LEI_TILST, 4, "Brent leire er hard, som en kopp.")],
    2: [spm(LEI_Q), spm(LEI_Q), sant(LEI_S), steg(LEI_STEG), steg(LEI_STEG), sort("Myk leire eller brent leire?", ["Myk leire", "Brent leire"], LEI_TILST, 6, "Brent leire er hard, som en kopp."), trykkO(LEIREDEL.map(([k, sp, l]) => [2, "leire_brent", k, sp, l, "Se på fargen, og på om den er formet ennå.", ["myk", "laer", "torr"]]))],
    3: [spm(LEI_Q), spm(LEI_Q), sant(LEI_S), steg(LEI_STEG), sort("Hvilken måte passer best?", ["Klypekopp", "Pølser", "Plater"], LEI_T, 6, "Er den liten og rund, høy og rund, eller flat med rette kanter?"), rekkeO([[3, "Fra klump til ferdig kopp: Sett i rekkefølge.", ["Form koppen av myk leire.", "Sett på hanken når koppen er lærhard.", "La koppen tørke helt.", "Brenn koppen i ovnen."]], [3, "Hva skjer med leira? Begynn med den våteste.", ["myk leire", "lærhard leire", "helt tørr leire", "brent leire"]], [3, "Du skal feste en nese på en leirefigur. Sett i rekkefølge.", ["Riss kryss på begge delene.", "Stryk på slikker.", "Trykk nesa på plass.", "Glatt skjøten."]]], "Hvor mye vann er det i leira?")],
    4: [spm(LEI_Q), spm(LEI_Q), sant(LEI_S), steg(LEI_STEG), krympe, krympsim, sort("Hvilken måte passer best?", ["Klypekopp", "Pølser", "Plater"], LEI_T, 8, "Er den liten og rund, høy og rund, eller flat med rette kanter?"), feilO([["Yusuf lager en kopp med hank.", ["Rull en ball, og press tommelen ned.", "Klyp veggen like tykk rundt hele.", "La koppen bli lærhard.", "Riss kryss i både koppen og hanken.", "Stryk på slikker, og trykk hanken på."]]], [["Brenn koppen mens den er våt.", "Leira må være helt tørr før den brennes."], ["Fest hanken med trelim.", "Slikker er limet for leire."], ["Press tommelen helt gjennom bunnen.", "Da blir det hull i koppen."]], "Hva kan få koppen til å gå i stykker?")],
    5: [spm(LEI_Q), spm(LEI_Q), sant(LEI_S), krympe, krympsim, feilO([["Amina lager et hus av plater.", ["Kjevl leira mellom to like tykke lister.", "Skjær ut veggene etter en mal av papp.", "La platene bli lærharde.", "Riss kantene, og ta på slikker.", "Legg en tynn pølse i hjørnene inni."]], ["Elias lager en høy krukke.", ["Trill pølser som er like tykke.", "Riss bunnen, og ta på slikker.", "Legg pølsene oppå hverandre.", "Dra leira sammen på innsiden.", "La krukka tørke sakte og helt."]]], [["Sett platene sammen når de er helt tørre.", "Tørr leire tar ikke imot slikker. Den skal være lærhard."], ["Lag den ene veggen dobbelt så tykk som de andre.", "Ulik tykkelse tørker ujevnt og kan sprekke."], ["Fei opp leirestøvet med en tørr kost.", "Tørk støvet med våt klut, så du ikke puster det inn."], ["Sett den rett fra benken i ovnen mens den er kald og fuktig.", "Den må være helt tørr."]], "Tenk på vann, tykkelse og støv."), rekkeO([[5, "Eske av plater: Sett i rekkefølge.", ["Kna leira.", "Kjevl leira ut til en jevn plate.", "Skjær ut delene etter en mal.", "Vent til platene er lærharde.", "Fest dem med riss og slikker."]], [5, "Høy vase av pølser: Sett i rekkefølge.", ["Lag en flat bunn.", "Riss kanten på bunnen.", "Legg på den første pølsa.", "Bygg oppover, runde for runde.", "La vasen tørke sakte."]], [5, "En tykk figur: Sett i rekkefølge.", ["Form figuren.", "La den bli lærhard.", "Hul den ut fra undersiden.", "La den tørke helt.", "Brenn den i ovnen."]]], "Hva må være klart før du kan gjøre det neste?")]
  }),
  rask: raskO([["Leire og vann, brukt som lim", "slikker"], ["Fast som ost", "lærhard"], ["Ruller leira flat", "kjevle"], ["Brent leire heter", "keramikk"], ["Begynner som en ball", "klypekopp"], ["Hindrer at leira tørker", "plast"], ["Gjør leira hard for alltid", "ovnen"], ["Tørker opp leirestøv", "våt klut"]])
});

/* ================= STING ================= */
const ST_STEG = [["forsting", "Forsting", ["Stikk opp fra undersiden, så knuten gjemmer seg.", "Stikk ned ett steg fram.", "Stikk opp igjen etter et like stort mellomrom.", "Fortsett ned og opp hele veien."]], ["trenaal", "Tre i nåla", ["Klipp tråden på skrå.", "Stikk tråden gjennom nåløyet.", "Dra tråden et stykke gjennom.", "Lag en knute i den lange enden."]], ["kastesting", "Kastesting", ["Stikk nåla gjennom begge stoffene bakfra.", "Før tråden over kanten.", "Stikk bakfra igjen, litt lenger fram.", "Fortsett med like stor avstand langs hele kanten."], 2], ["attersting", "Attersting", ["Stikk opp ett sting inn på linja.", "Gå ett steg tilbake til starten av linja, og stikk ned.", "Gå to steg fram under stoffet, og kom opp.", "Stikk ned i hullet der forrige sting sluttet.", "Fortsett til sømmen er tett."], 3]];
const BST = { forsting: ["t:forsting:4", "forsting"], attersting: ["t:attersting:5", "attersting"], kastesting: ["t:kastesting:4", "kastesting"] };
const ST_Q = lesQ(`
1 # Hvor skal nåla være når du tar pause? # @ v:naalepute # @ v:garnnoste|@ v:stoffsaks|@ v:maalebaand # I nåleputa ser alle hvor nåla er, og ingen stikker seg. # Det skal være et mykt, trygt sted.
1 # Hvor lang er det lurt at tråden er? # som underarmen din # som hele rommet|som en finger|som to armer og et bein # En passe kort tråd lager færre floker. # Mål med din egen kropp.
1 # Hva hindrer at tråden glir ut av stoffet? # en knute i enden # litt lim på fingeren|en saks|et eple # Knuten er større enn hullet nåla lager. # Det sitter i enden av tråden.
1 # Hva heter hullet i nåla? # øyet # munnen|øret|nesa # Tråden skal gjennom øyet. # Du har to av dem i ansiktet.
1 # Hva klipper du stoff med? # @ v:stoffsaks # @ v:synaal|@ v:fingerbol|@ v:hammer # Stoffsaksa er skarp og lages for stoff. # Den har to blader.
1 # Hvordan går tråden i forsting? # opp og ned # rundt og rundt i ring|bare opp|i knuter # Nåla går ned, opp, ned, opp. # Følg nåla. # t:forsting:4
2 # Hva heter disse stingene? # forsting # attersting|kastesting|korssting # Forsting har like lange sting og mellomrom. # Er det mellomrom mellom stingene? # t:forsting:4
2 # Hva heter disse stingene? # attersting # forsting|kastesting|korssting # Attersting ligger tett i tett oppå stoffet. # Er det mellomrom mellom stingene? # t:attersting:5
2 # Hva heter disse stingene? # kastesting # forsting|attersting|korssting # Tråden går over kanten hver gang. # Se hvor tråden går i forhold til kanten. # t:kastesting:4
2 # Hvorfor stikker du opp fra undersiden første gang? # Da gjemmer knuten seg. # Da blir tråden lengre.|Da blir nåla skarpere.|Da trenger du ikke knute. # Knuten blir liggende på baksiden, der ingen ser den. # Hvor havner knuten?
2 # Hvorfor klipper du tråden på skrå før du trer nåla? # Da blir enden spiss. # Da blir tråden tykkere.|Da får tråden en ny farge.|Da blir tråden kortere enn nåla. # En spiss ende går lettere gjennom øyet. # Tenk på formen på enden. # t:trenaal:1
2 # Hva beskytter fingeren når du skyver nåla gjennom tykt stoff? # @ v:fingerbol # @ v:garnnoste|@ v:sytraad|@ v:maalebaand # Fingerbølet er hardt, så nåla ikke går inn i fingeren. # Det sitter på fingeren.
3 # Hvilket sting er sterkest når du skal sy en veske? # attersting # forsting med store mellomrom|bare en knute|ett langt sting # Attersting ligger tett og går dobbelt under stoffet. # Vesken skal bære noe tungt.
3 # Hva er kastesting ekstra godt til? # å hindre at kanten rakner # å måle stoffet|å gjøre stoffet lengre|å farge kanten # Tråden legger seg rundt kanten og holder på trådene. # Hvor går tråden? # t:kastesting:4
3 # Hvorfor er det mellomrom i forsting? # Tråden ligger under stoffet der. # Tråden er røket der.|Nåla har hoppet over tre hull.|Stoffet er tynnere der. # Annethvert sting ligger på baksiden. # Snu stoffet og se.
3 # Hvor syr du når to stoffbiter skal bli til en pose? # et lite stykke innenfor kanten # helt ytterst på kanten|midt på posen|utenfor stoffet # Stykket utenfor sømmen heter sømmonn. Uten det rakner sømmen ut av stoffet. # Hva skjer hvis nåla går ut i kanten?
3 # Du har sydd sømmen ferdig. Hva gjør du med tråden? # fester den på baksiden, og klipper # drar til den ryker|lar nåla henge|syr videre på bordet # Fester du ikke, løsner stingene ett for ett. # Hva hindrer at stingene løsner?
3 # Du mister en nål på gulvet. Hva gjør du? # sier fra og leter til den er funnet # går et annet sted|lar den ligge til i morgen|henter bare en ny # En nål på gulvet kan stikke noen i foten. Tell nålene før og etter. # Hvem kan tråkke der?
4 # Stoffet krøller seg langs sømmen. Hva er mest sannsynlig? # Tråden er strammet for hardt. # Stingene er for små.|Nåla er for blank.|Tråden har feil farge. # Dra bare til tråden ligger flatt. Stryk sømmen ut med fingrene. # Hva drar stoffet sammen?
4 # Hvorfor går det mer tråd til attersting enn til forsting? # Tråden går dobbelt under stoffet. # Nåla er større.|Stoffet er alltid tykkere.|Tråden blir kortere av varme. # For hvert sting går du to steg fram under og ett tilbake oppå. # Hva skjer på baksiden?
4 # Sømmen på bamsen sprakk da den ble full av vatt. Hva kan du gjøre bedre? # sy tettere, med attersting # sy løsere, med store hopp|klippe bort sømmonnet|fylle i enda mer vatt # Tette attersting tåler at vatten presser. # Hvilke sting tåler mest?
4 # Hva gjør du først når du har sydd feil? # spretter opp stingene som er feil # klipper stoffet i to|syr over med ti nye lag|kaster stoffet # Feil sting kan alltid sprettes opp og sys på nytt. # Kan du komme deg tilbake?
4 # Hvorfor skal knappenåler settes på tvers av sømmen? # Da er de lette å dra ut mens du syr. # Da blir stoffet lengre.|Da trenger du ingen tråd.|Da blir de usynlige. # De holder stoffet samlet, og du tar ut én og én når du kommer til dem. # Hva skjer med nålene når du kommer syende?
4 # Hvorfor legger du de fine sidene inn mot hverandre når du syr en pose? # Da havner sømmonnet på innsiden når du vrenger. # Da blir posen dobbelt så stor.|Da slipper du å sy bunnen.|Da kan du bruke lim. # Den fine siden heter rettsiden. Etterpå vrenger du, og sømmen er gjemt. # Hva skjer når du vrenger posen?
5 # Du skal henge opp noe tungt i en stropp på en ryggsekk. Hvilken søm velger du? # attersting i en firkant # én rad med lange forsting|kastesting på én side|en knute midt på # Mange tette sting på fire sider deler vekten. # Hvordan kan flere sting hjelpe hverandre?
5 # Zofia sier: «Forsting er dårlige sting.» Hva er det beste svaret? # De passer fint til pynt og til å holde noe fast en stund. # Hun har rett, ingen bruker dem.|De er sterkere enn alle andre sting.|De virker bare på papir. # Hvert sting har sin jobb. Forsting er raske å sy og lette å ta ut igjen. # Når trenger du ikke det sterkeste?
5 # Kanten på en filtlapp skal ikke sys med kastesting mot rakning. Hvorfor er det greit? # Filt rakner ikke, for fibrene er presset sammen. # Filt er laget av tre.|Filt er så tynt at det ikke synes.|Filt er alltid limt på. # Vevd stoff har tråder som kan løsne. Filt har bare fibre som henger i hverandre. # Har filt tråder som kan løsne?
5 # En klut er sydd med forsting. Du drar i den ene enden av tråden. Hva skjer? # Stoffet rynker seg. # Stingene blir til attersting.|Tråden blir dobbelt så tykk.|Stoffet blir lengre. # Tråden kan gli gjennom hullene, og da samler stoffet seg. Slik lages også rynker og snøreposer. # Kan tråden gli?
5 # Du skal sy lapp på kneet av ei bukse. Hvor stor skal lappen være? # større enn hullet på alle kanter # like stor som hullet|mindre enn hullet|akkurat like bred som buksa # Stoffet rett ved hullet er slitt. Sy der stoffet er helt, minst 2 cm utenfor. # Hvordan er stoffet tett ved hullet?
`);
const ST_S = lesS(`
1 # Nåla skal stå i nåleputa. # Nåla skal ligge løst på bordet.
1 # Tråden skal gjennom øyet på nåla. # Tråden skal rundt spissen på nåla.
1 # En lang tråd lager lett floker. # En lang tråd lager aldri floker.
2 # Forsting går opp og ned. # Forsting går over kanten.
2 # Kastesting går rundt kanten. # Kastesting ligger midt på stoffet.
2 # Knuten skal ligge på baksiden. # Knuten skal ligge på framsiden.
3 # Attersting er sterkere enn forsting. # Forsting er sterkere enn attersting.
3 # Sy et stykke innenfor kanten. # Sy helt ytterst på kanten.
4 # Attersting bruker mer tråd enn forsting. # Forsting bruker mer tråd enn attersting.
4 # Strammer du for mye, rynker stoffet seg. # Jo hardere du strammer, jo glattere blir stoffet.
5 # En lapp skal være større enn hullet. # En lapp skal være like stor som hullet.
5 # Vevd stoff kan rakne i kanten. # Filt rakner mye mer enn vevd stoff.
`);
const ST_T = lesT(`
0 # en rask pynterad på en klut
0 # å holde to stoffer sammen en liten stund
0 # en tråd du kan dra i så stoffet rynker seg
0 # like lange sting og mellomrom
1 # en sterk søm i bunnen av en veske
1 # sting som ligger tett i tett
1 # å skrive navnet ditt med en hel linje
1 # sømmen i en bukse som må tåle mye
2 # å lukke kanten på en pute
2 # en kant som ikke skal rakne
2 # tråden ligger på skrå rundt kanten
2 # å sy filtbiter sammen kant mot kant
`);
const mask = (n, r) => { const st = n < 3 ? "forsting" : r.av(n < 4 ? ["forsting", "attersting", "attersting"] : ["attersting", "attersting", "forsting"]), s = st === "forsting" ? r.hel(2, 6) : r.hel(3, 9); return { type: "mask", sp: st === "forsting" ? "Du syr forsting. Hvor skal nåla nå?" : "Du syr attersting. Hvor skal nåla nå?", sting: st, sydd: s, hint: st === "forsting" ? "Like langt hver gang, og alltid framover." : "Oppå går du ett steg tilbake. Under går du to steg fram.", losning: st === "forsting" ? "I forsting går nåla ett steg fram hver gang, annenhver gang ned og opp." : "I attersting går nåla ett steg tilbake oppå stoffet, og to steg fram under." }; };
const veskeregn = (n, r) => { const v = r.av(["sting", "monn", "traad"]), hvem = r.av(NAVN); if (v === "sting") { const cm = r.hel(5, 12), k = r.av([2, 3]); return { type: "tall", sp: `${hvem} syr attersting. Det blir ${tallord(k)} sting på hver centimeter. Sømmen er ${cm} cm. Hvor mange sting blir det?`, svar: cm * k, enhet: "sting", hint: "Like mange sting på hver centimeter.", losning: `${cm} · ${k} = ${cm * k} sting.` }; }
  if (v === "monn") { const b = r.hel(8, 20), h = r.av([1, 2]); return { type: "tall", sp: `En pose skal være ${b} cm bred. ${hvem} må ha ${h} cm ekstra stoff på hver side til sømmen. Hvor bredt skal stoffet klippes?`, svar: b + 2 * h, enhet: "cm", hint: "Hvor mange sider har posen?", losning: `To sider med ${h} cm er ${2 * h} cm. ${b} + ${2 * h} = ${b + 2 * h} cm.` }; }
  const k = r.hel(2, 6); return { type: "tall", sp: `Til 10 cm med attersting går det omtrent 30 cm tråd. Hvor mange cm tråd trengs til ${10 * k} cm?`, svar: 30 * k, enhet: "cm", hint: `${10 * k} cm er ${tallord(k)} ganger så langt som 10 cm.`, losning: `${k} · 30 = ${30 * k} cm. En så lang tråd lager floker, så ${hvem} bør dele den i flere.` }; };
ferdighet({
  id: "kh3-sting", fag: "kunst", trinn: 3, kap: "Nål, garn og ull", navn: "Tre slags sting", ikon: "🪡", om: "Sy forsting, attersting og kastesting, og velg det som passer.",
  forklar: () => [
    { t: "Med nål og tråd kan du sette sammen stoff. Tråden skal være så lang som **underarmen** din. Klipp den på skrå, stikk den gjennom øyet, og lag en knute i den lange enden.", f: F.teknikk("trenaal", 2) },
    { t: "**Forsting:** Opp, ned, opp, ned, med like store steg. Stikk opp fra undersiden første gang, så gjemmer knuten seg.", f: F.teknikk("forsting", 4, { nr: false }) },
    { t: "**Attersting:** Oppå går du ett steg **tilbake**. Under går du to steg **fram**. Da ligger stingene tett, og sømmen blir sterk.", f: F.teknikk("attersting", 5) },
    { t: "Dra i glideren og se tråden bevege seg, både oppå og under stoffet. Bytt mellom forsting og attersting.", f: F.sim("stingbane", { sting: "attersting", p: 20 }, { bare: { sting: ["forsting", "attersting"] } }) },
    { t: "**Kastesting:** Tråden går rundt **kanten** hver gang. Da rakner ikke stoffet, og du kan lukke en pute.", f: F.teknikk("kastesting", 4) },
    { t: "Trygg søm: Nåla står i **nåleputa** når du ikke syr, aldri i munnen eller i genseren. Tell nålene før og etter. Mister du en, sier du fra og leter til den er funnet.", f: F.verktoy("naalepute", { b: 170 }) },
    { t: "Når sømmen er ferdig, tar du to små sting på samme sted på baksiden. Så klipper du tråden. Ble det feil, spretter du opp og prøver igjen. Det gjør alle som syr." },
    { t: "**Nå er det din tur.** Sy en liten pose. Du trenger to stoffbiter på omtrent 12 × 15 cm, nål, tråd og knappenåler. Legg de fine sidene inn mot hverandre, og sy attersting langs tre sider, 1 cm innenfor kanten. Vreng posen, og pynt med forsting langs åpningen. Sett av en time. Posen virker når du kan ha fem klinkekuler i den og riste uten at noen faller ut.", f: rad([["v:synaal", "nål"], ["v:sytraad", "tråd"], ["v:knappenaal", "knappenåler"]], 110) }
  ],
  oppgave: velg({
    1: [spm(ST_Q), spm(ST_Q), sant(ST_S), steg(ST_STEG), steg(ST_STEG), parO("Hva brukes det til?", [["@ v:naalepute", "her står nålene"], ["@ v:synaal", "drar tråden gjennom stoffet"], ["@ v:stoffsaks", "klipper stoff"], ["@ v:maalebaand", "måler stoffet"], ["@ v:knappenaal", "holder to stoffer sammen"], ["@ v:fingerbol", "beskytter fingeren"], ["@ v:sytraad", "blir til stingene"]], 3, "Se for deg at du syr.")],
    2: [spm(ST_Q), spm(ST_Q), sant(ST_S), steg(ST_STEG), mask, mask, parO("Hva heter stingene?", Object.values(BST).map(([f, t]) => ["@ " + f, t]), 3, "Ser du mellomrom, en tett linje eller en kant?", 160)],
    3: [spm(ST_Q), spm(ST_Q), sant(ST_S), steg(ST_STEG), mask, sort("Hvilket sting passer?", ["Forsting", "Attersting", "Kastesting"], ST_T, 6, "Tenk: raskt, sterkt eller rundt kanten?")],
    4: [spm(ST_Q), spm(ST_Q), sant(ST_S), steg(ST_STEG), mask, veskeregn, sort("Hvilket sting passer?", ["Forsting", "Attersting", "Kastesting"], ST_T, 8, "Tenk: raskt, sterkt eller rundt kanten?"), feilO([["Fatima syr en pose.", ["Legg de fine sidene inn mot hverandre.", "Fest med knappenåler på tvers.", "Sy 1 cm innenfor kanten.", "Fest tråden med to små sting.", "Vreng posen."]]], [["Sy igjen alle de fire sidene.", "Da får du ikke noe inn i posen. Én side må være åpen."], ["Klipp bort knuten før du begynner.", "Uten knute glir tråden ut."], ["Hold nåla mellom tennene mens du klipper.", "Nåla skal i nåleputa, aldri i munnen."]], "Se etter både sikkerhet og om posen vil virke.")],
    5: [spm(ST_Q), spm(ST_Q), sant(ST_S), mask, veskeregn, veskeregn, feilO([["Adam syr en bamse.", ["Klipp to like deler, med litt ekstra til sømmen.", "Legg de fine sidene inn mot hverandre.", "Sy attersting nesten hele veien rundt.", "La det være en åpning, og vreng bamsen.", "Fyll med ull, og lukk med kastesting."]], ["Ida syr en lapp på buksa.", ["Klipp bort løse tråder rundt hullet.", "Klipp en lapp som er større enn hullet.", "Brett inn kantene på lappen.", "Fest lappen med knappenåler.", "Sy tett rundt hele kanten."]]], [["Bruk en tråd på tre meter, så slipper du å tre på nytt.", "Lang tråd lager floker. Mål med underarmen."], ["Dra i tråden så hardt du kan etter hvert sting.", "Da rynker stoffet seg."], ["Legg de løse nålene på stolen ved siden av deg.", "Nålene skal i nåleputa."], ["Sy bare tre store forsting langs hele kanten.", "Det er for få sting til å holde."]], "Vil det holde, og er det trygt?")]
  }),
  rask: raskO([["Opp, ned, opp, ned", "forsting"], ["Ett steg tilbake", "attersting"], ["Rundt kanten", "kastesting"], ["Her står nålene", "nålepute"], ["Hullet i nåla", "øyet"], ["Holder tråden fast i enden", "knuten"], ["Beskytter fingeren", "fingerbøl"], ["Klipper stoff", "stoffsaks"], ["Ekstra stoff til sømmen", "sømmonn"]])
});

/* ================= HEKLE ================= */
const HE_STEG = [["fingerhekling", "Fingerhekling", ["Lag en løkke, og stikk to fingre gjennom.", "Klyp tak i garnet, og dra en ny løkke gjennom.", "Gjør det samme mange ganger, til båndet er langt nok.", "Klipp garnet, og dra enden helt gjennom."]], ["luftmasker", "Luftmasker", ["Lag en løkke, og sett den på heklenåla.", "Legg garnet over nåla.", "Dra garnet gjennom løkka.", "Gjør det samme igjen, så kjeden vokser."]]];
const HE_Q = lesQ(`
1 # Hva hekler du med når du ikke har heklenål? # fingrene # tærne|en gaffel|en blyantspisser # Å hekle med fingrene heter fingerhekling. # Du har redskapen med deg.
1 # Hvilken av disse er en heklenål? # @ v:heklenaal # @ v:strikkepinner|@ v:synaal|@ v:knappenaal # Heklenåla har en krok i enden. # Se etter en liten krok.
1 # Hva trenger du til fingerhekling? # garn # leire|spiker|maling # Garn og ti fingre er nok. # Det ligger ofte i et nøste.
1 # Hva lager du når du fingerhekler lenge? # et langt bånd # en ball|en tallerken|et ark # Hver løkke gjør båndet litt lengre. # t:fingerhekling:3
1 # Hva skal løkka gjennom når du hekler? # løkka du lagde før # et knapphull|øyet i en synål|et sugerør # Hver ny løkke dras gjennom den gamle. # Løkkene henger sammen.
1 # Hva har heklenåla i enden? # en krok # et øye|et hjul|en saks # Kroken fanger tråden. # Den fanger tråden.
2 # Hva heter det du lager når du drar garnet gjennom én løkke? # en luftmaske # en rettmaske|et attersting|en knopp # En rekke luftmasker blir en kjede. # Det første ordet er noe du puster i.
2 # Hvor mange løkker er det på nåla når du hekler luftmasker? # én # ingen|to|fem # Når du drar garnet gjennom, blir det én ny løkke igjen. # Se på bildet. # t:luftmasker:4
2 # Hva kaller vi det når garnet legges over nåla? # et kast # et hopp|en knute|et sting # Du tar et kast, og så drar du det gjennom løkka. # Det er også noe du gjør med en ball. # t:luftmasker:2
2 # Hva skjer hvis du drar nåla helt ut og trekker i garnet? # Løkkene rakner. # Løkkene blir hardere.|Garnet blir kortere.|Kjeden blir en knute. # Løkkene holder hverandre fast. Uten den siste løsner de én etter én. # Hva holder den siste løkka?
2 # Hvordan avslutter du et heklet bånd? # klipper garnet og drar enden gjennom # brenner enden|drar ut den siste løkka|limer garnet til bordet # Da er det ingen løkke igjen som kan rakne. # Hva hindrer at det rakner? # t:fingerhekling:4
2 # Du ser en rad med små v-er på båndet. Hva er hver v? # én maske # ett kast|én knute|ett nøste # Tell v-ene, så vet du hvor mange masker du har laget. # Hva kan du telle på båndet?
3 # Hvorfor er noen løkker trange og andre store? # Garnet strammes ulikt. # Nåla bytter form.|Garnet er vått.|Løkkene er av ulik farge. # Prøv å dra like mye hver gang. Det kommer med øving. # Hva gjør hendene dine?
3 # Løkkene er så stramme at kroken ikke kommer gjennom. Hva gjør du? # holder garnet litt løsere # drar garnet strammere|bruker en tynnere tråd til nåla|klipper løkka # Løkka skal gli lett på nåla. # Hva må løkka ha plass til?
3 # Hva er likt i hekling og fingerhekling? # En løkke dras gjennom en løkke. # Du bruker alltid to pinner.|Du syr med en tråd i øyet.|Garnet må være vått. # Bare redskapen er forskjellig: en krok eller fingrene. # Se på hva som skjer med garnet.
3 # Du vil ha et tykkere bånd. Hva kan du gjøre? # bruke to tråder samtidig # telle høyere|hekle fortere|snu nøstet # To tråder gir tykkere løkker. # Hva blir båndet laget av?
3 # Hvilken nål passer til tykt garn? # en tykk heklenål # den tynneste du finner|en synål|en nål uten krok # Kroken må få tak i hele tråden. # Kroken skal ha plass til garnet.
3 # Hva skiller hekling fra strikking? # I hekling er det oftest én løkke på nåla. # I hekling bruker du alltid tre nåler.|I hekling bruker du aldri garn.|I hekling har nåla et øye. # I strikking ligger alle maskene på pinnen, og i hekling bare den du jobber med. # Hvor mange masker ligger på redskapen?
4 # Du skal lage et armbånd. Hvordan vet du at kjeden er lang nok? # legger den rundt håndleddet # veier den|teller til hundre|holder den opp mot lyset # Mål alltid på der det skal sitte, og ha litt ekstra til knuten. # Hvor skal det sitte?
4 # Kjeden din snor seg som en krøll. Hva er mest sannsynlig? # Du strammer for hardt. # Garnet har for lys farge.|Du har for mange fingre i bruk.|Nøstet er for rundt. # Stramme løkker drar kjeden sammen. Hold løsere, og dra kjeden lett ut. # Hva skjer når garnet er stramt?
4 # Hva kan du bruke et langt fingerheklet bånd til? # å surre det til et sitteunderlag # å spikre med|å blande i leire|å sage av en list # Legg båndet som en snegle, og sy rundene sammen. # Båndet er mykt og langt.
4 # Du oppdager at du hoppet over noe for tre løkker siden. Hva gjør du? # rekker opp til feilen og hekler på nytt # begynner alltid helt på nytt|klipper ut løkka|later som ingenting # Hekling er lett å rekke opp: dra i garnet, og stopp ved feilen. # Hva er bra med at løkkene kan rakne?
4 # Hvorfor er ullgarn fint å lære å hekle med? # Det er mykt og strekker seg litt. # Det er hardt som ståltråd.|Det kan ikke rekkes opp.|Det har ingen fibre. # Garn som gir litt etter, er lettere å dra gjennom løkka. # Kjenn på garnet.
4 # Hvorfor velger mange lyst garn når de skal lære? # Løkkene er lette å se. # Lyst garn er alltid lengre.|Lyst garn kan ikke rakne.|Lyst garn trenger ikke nål. # I svart garn er det vanskelig å se hvor kroken skal inn. # Hva må du kunne se?
5 # Mei fingerheklet 1 meter tau, men brukte mye mer enn 1 meter garn. Hvorfor? # Garnet går fram og tilbake i hver løkke. # Garnet krymper av å bli tatt på.|Meteren er lengre på et tau.|Nøstet blir tyngre når man hekler. # En løkke trenger mye mer tråd enn den er lang. # Rekk opp én løkke og mål den.
5 # Hvilken ting er dårligst å hekle av bomullsgarn? # en pannekakespade # en grytelapp|et bokmerke|en liten bamse # En spade må være stiv. Garn er mykt. # Hva må tingen tåle?
5 # Et heklet hår til en dukke skal være krøllete. Hva gjør du? # hekler stramme luftmasker # hekler svært løse luftmasker|bruker rett garn uten løkker|stryker garnet flatt # Stramme løkker snor seg, og her er det akkurat det du vil. # En «feil» kan være nyttig.
5 # Hvorfor må du dra enden helt gjennom når du er ferdig? # Den siste løkka har ingen løkke som holder den. # Enden blir penere i fargen.|Garnet blir lengre slik.|Den første løkka løsner ellers. # Alle de andre løkkene holdes av den neste. Den siste må låses. # Hvem holder den siste løkka?
5 # Hanna vil ha et stivt sitteunderlag av tau hun har heklet. Hva hjelper mest? # sy rundene tett sammen # hekle så løst hun kan|bruke tynnere garn|la det være hull mellom rundene # Tett sydde runder støtter hverandre. # Hva gjør noe stødig?
5 # Et armbånd av luftmasker gikk opp av seg selv etter en dag. Hva var trolig galt? # Enden var ikke låst. # Garnet var for mykt.|Kjeden hadde for mange masker.|Armbåndet var rundt. # Klipp, dra enden gjennom den siste løkka, og stram. # Hva gjør du helt til slutt?
`);
const HE_S = lesS(`
1 # Heklenåla har en krok. # Heklenåla har et øye.
1 # Du kan hekle med fingrene. # Du kan bare hekle med maskin.
1 # Nye løkker dras gjennom gamle. # Nye løkker limes på de gamle.
2 # En rad med luftmasker blir en kjede. # En rad med luftmasker blir en firkant.
2 # Et heklet bånd kan rekkes opp. # Et heklet bånd kan aldri rakne.
3 # Tykt garn trenger tykk nål. # Tykt garn trenger tynn nål.
3 # Løkka skal gli lett på nåla. # Løkka skal sitte så stramt som mulig.
4 # Et nytt kast blir til en ny løkke. # Et nytt kast fjerner en løkke.
4 # Mål armbåndet på armen. # Armbånd skal alltid være 50 masker.
5 # Den siste løkka må låses. # Den første løkka må klippes av.
5 # Det går med mer garn enn båndet er langt. # Det går med like mye garn som båndet er langt.
`);
const KJEDE = k => { const b = 20 * k + 50; return F.svg(b, 70, Array.from({ length: k }, (_, i) => `<path d="M${18 + i * 20} 20L${34 + i * 20} 35L${18 + i * 20} 50" fill="none" stroke="var(--rod)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join("") + `<path d="M${18 + k * 20} 35h26" stroke="var(--rod)" stroke-width="6" stroke-linecap="round"/>`, { alt: "En kjede av masker", maks: Math.min(520, b * 1.5) }); };
const kjedetell = (n, r) => { const k = r.hel(5, n > 1 ? 16 : 11); return { type: "tall", sp: "Hver v er én maske. Hvor mange masker har kjeden?", fig: KJEDE(k), svar: k, enhet: "masker", hint: "Pek på hver v mens du teller.", losning: `Det er ${k} små v-er, altså ${k} masker.` }; };
const heregn = (n, r) => { const v = r.av(n < 4 ? ["cm", "rest"] : ["cm", "rest", "farge", "tid"]), hvem = r.av(NAVN); if (v === "cm") { const p = r.av([2, 3]), cm = r.hel(5, 15); return { type: "tall", sp: `${hvem} lager ${tallord(p)} luftmasker på hver centimeter. Kjeden skal bli ${cm} cm. Hvor mange masker trengs?`, svar: p * cm, enhet: "masker", hint: "Like mange masker på hver centimeter.", losning: `${cm} · ${p} = ${p * cm} masker.` }; }
  if (v === "rest") { const m = r.hel(30, 60), l = r.hel(8, m - 10); return { type: "tall", sp: `Et armbånd trenger ${m} masker. ${hvem} har laget ${l}. Hvor mange masker er igjen?`, svar: m - l, enhet: "masker", hint: "Finn forskjellen.", losning: `${m} − ${l} = ${m - l} masker.` }; }
  if (v === "farge") { const f = r.hel(3, 5), a = r.hel(4, 9); return { type: "tall", sp: `${hvem} bytter farge for hver ${a}. maske. Hvor mange masker er kjeden når alle de ${tallord(f)} fargene er brukt én gang?`, svar: a * f, enhet: "masker", hint: "Like mange masker i hver farge.", losning: `${f} · ${a} = ${a * f} masker.` }; }
  const cm = r.av([10, 20]), t = r.hel(3, 6), L = r.hel(3, 5); return { type: "tall", sp: `${hvem} fingerhekler ${cm} cm på ${tallord(t)} minutter. Hvor mange minutter tar ${cm * L} cm?`, svar: t * L, enhet: "minutter", hint: `${cm * L} cm er ${tallord(L)} ganger så langt.`, losning: `${L} · ${t} = ${t * L} minutter.` }; };
const HE_T = lesT(`
0 # har en krok i enden
0 # bruker én nål uten øye
0 # har oftest én løkke på nåla
0 # kan gjøres med fingrene og bli et bånd
1 # bruker to pinner
1 # har mange masker på pinnen samtidig
1 # flytter maskene fra den ene pinnen til den andre
2 # tråden går gjennom et øye
2 # setter sammen to stoffbiter
2 # nåla har spiss ende og hull i den andre
`);
ferdighet({
  id: "kh3-hekle", fag: "kunst", trinn: 3, kap: "Nål, garn og ull", navn: "Hekle med fingre og nål", ikon: "🧶", om: "Lag tau og kjeder av garn, løkke for løkke.",
  forklar: () => [
    { t: "Hekling er løkker som dras gjennom løkker. Du trenger bare garn, og fingrene eller en **heklenål** med krok.", f: rad([["v:garnnoste", "garn"], ["v:heklenaal", "heklenål"]], 150) },
    { t: "**Fingerhekling:** Lag en løkke. Stikk to fingre gjennom den, og klyp tak i garnet.", f: F.teknikk("fingerhekling", 1) },
    { t: "Dra garnet gjennom, så du får en ny løkke. Den nye løkka holder den gamle. Stram litt, og gjør det igjen.", f: F.teknikk("fingerhekling", 2) },
    { t: "**Med heklenål:** Legg garnet over nåla. Det heter et **kast**. Dra kastet gjennom løkka. Nå har du laget én **luftmaske**.", f: F.teknikk("luftmasker", 3) },
    { t: "Mange luftmasker blir en kjede. Hver liten v er én maske, så du kan telle dem.", f: KJEDE(8) },
    { t: "Løkkene skal gli lett på nåla. Strammer du for hardt, kommer ikke kroken gjennom, og kjeden krøller seg. Hold garnet litt løsere. Store og små løkker om hverandre er helt vanlig når du lærer." },
    { t: "Ble det feil? Dra i garnet, så rakner løkkene, og du kan begynne derfra. Når du er **ferdig**, klipper du garnet og drar enden helt gjennom den siste løkka. Da er båndet låst.", f: F.teknikk("fingerhekling", 4) },
    { t: "**Nå er det din tur.** Lag et armbånd med fingerhekling. Du trenger omtrent to meter tykt garn. Hekle til kjeden når løst rundt den tykkeste delen av hånda, lås den, og knyt endene sammen. Det tar rundt ti minutter. Armbåndet virker når du kan dra i begge endene uten at det rakner, og når du får det av og på over hånda.", f: F.teknikk("fingerhekling", 3) }
  ],
  oppgave: velg({
    1: [spm(HE_Q), spm(HE_Q), sant(HE_S), steg(HE_STEG), steg(HE_STEG), kjedetell],
    2: [spm(HE_Q), spm(HE_Q), sant(HE_S), steg(HE_STEG), steg(HE_STEG), kjedetell],
    3: [spm(HE_Q), spm(HE_Q), sant(HE_S), steg(HE_STEG), heregn, sort("Hekle, strikke eller sy?", ["Hekle", "Strikke", "Sy"], HE_T, 6, "Se for deg redskapen: krok, to pinner eller nål med øye.")],
    4: [spm(HE_Q), spm(HE_Q), sant(HE_S), steg(HE_STEG), heregn, heregn, sort("Hekle, strikke eller sy?", ["Hekle", "Strikke", "Sy"], HE_T, 7, "Se for deg redskapen: krok, to pinner eller nål med øye."), feilO([["Nora hekler en kjede av luftmasker.", ["Lag en løkke, og sett den på nåla.", "Legg garnet over nåla.", "Dra garnet gjennom løkka.", "Gjenta til kjeden er lang nok.", "Klipp garnet, og dra enden gjennom."]]], [["Ta nåla ut av løkka og dra i garnet for hver maske.", "Da rakner kjeden."], ["Tre garnet gjennom øyet på heklenåla.", "Heklenåla har krok, ikke øye."], ["Stram løkka til kroken ikke kan røre seg.", "Løkka skal gli lett på nåla."]], "Følg garnet i tankene.")],
    5: [spm(HE_Q), spm(HE_Q), sant(HE_S), heregn, feilO([["Tobias fingerhekler et armbånd.", ["Lag en løkke i garnet.", "Stikk to fingre gjennom løkka.", "Dra en ny løkke gjennom.", "Mål båndet rundt håndleddet.", "Klipp garnet, og dra enden gjennom."]], ["Leila lager et sitteunderlag av heklet tau.", ["Velg tykt garn.", "Fingerhekle et svært langt tau.", "Lås enden, så tauet ikke rakner.", "Legg tauet som en snegle.", "Sy rundene tett sammen."]]], [["Klipp av hver løkke når den er ferdig.", "Løkkene må henge sammen, ellers rakner alt."], ["Dra den siste løkka ut for å låse båndet.", "Da rakner det. Enden skal dras gjennom løkka."], ["Bruk et stykke garn som er akkurat like langt som båndet skal bli.", "Løkker bruker mye mer garn enn båndet er langt."]], "Hvor ville det rakne eller ta slutt?"), rekkeO([[5, "Lag et heklet armbånd: Sett i rekkefølge.", ["Velg garn og nål som passer sammen.", "Lag den første løkka.", "Hekle luftmasker.", "Prøv om kjeden rekker rundt hånda.", "Lås enden.", "Knyt armbåndet sammen."]], [5, "Du fant en feil i kjeden. Sett i rekkefølge.", ["Ta nåla ut av løkka.", "Dra i garnet til du er ved feilen.", "Sett nåla i løkka igjen.", "Hekle videre."]], [5, "Lag et sitteunderlag: Sett i rekkefølge.", ["Fingerhekle et langt tau.", "Lås enden på tauet.", "Rull tauet til en flat snegle.", "Sy rundene sammen.", "Prøvesitt."]]], "Hva må være klart før du kan gjøre det neste?")]
  }),
  rask: raskO([["Nåla med krok", "heklenål"], ["Garn lagt over nåla", "et kast"], ["Én løkke i en kjede", "luftmaske"], ["Hekle uten nål", "fingerhekling"], ["Når løkkene løsner", "rakner"], ["Garnet er rullet til", "et nøste"], ["Liten v i kjeden", "én maske"]].map(([q, s]) => [q, s]))
});

/* ================= TOVING ================= */
const TO_STEG = [["tove", "Tove ull", ["Legg tynne lag med ull på kryss.", "Fukt med lunkent såpevann.", "Gni i små sirkler med flate hender.", "Skyll ut såpa, og form tingen ferdig."]]];
const TO_Q = lesQ(`
1 # Hvilket dyr får vi mest ull fra? # sauen # kua|hønen|fisken # Sauen klippes, og ulla vokser ut igjen. # Det sier «bæ».
1 # Hva tover du av? # @ s:kardet # @ s:papir|@ s:furu|@ s:plast # Kardet ull er myk og luftig og klar til toving. # Se etter noe mykt og luftig.
1 # Hva trenger du i tillegg til ull og vann når du tover? # såpe # sukker|sand|lim # Såpa gjør at hendene glir, og at fibrene hekter seg lettere. # Du bruker det når du vasker hendene.
1 # Hvordan skal vannet være når du tover? # lunkent eller varmt # iskaldt|kokende|frossent # Varme hjelper ulla å henge sammen, men du skal ikke brenne deg. # Det skal være godt å ta i.
1 # Hvordan gnir du ulla i starten? # lett # hardt|med hammer|med tennene # Gnir du hardt med en gang, flytter ulla seg, og det blir hull. # Ulla er løs i starten. # t:tove:3
1 # Hva skjer med ulla når du har tovet lenge? # Den blir tett og mindre. # Den blir til tråd.|Den blir løs og større.|Den blir borte. # Fibrene henger sammen, og stoffet krymper. # Kjenn på en tovet lue.
2 # Hvordan legger du ullagene? # på kryss # alle samme vei|i en haug|i en lang pølse # Annethvert lag ligger på tvers av det forrige. Da henger ulla sammen i alle retninger. # Tenk på et rutemønster. # t:tove:1
2 # Hva heter det å børste ulla så fibrene ligger samme vei? # å karde # å hekle|å sage|å brenne # Karder er brett med mange små pigger. # Det bruker redskapen på bildet. # v:karder
2 # Hva er spesielt med ullfibrene? # De har små skjell. # De er hule som sugerør.|De er laget av plast.|De er helt glatte. # Skjellene hekter seg i hverandre når du tover. # Hva kan hekte seg fast?
2 # Hvorfor må du skylle når du er ferdig? # Såpa skal ut av ulla. # Ulla skal bli skitten.|Ulla skal bli løs igjen.|Fargen skal bort. # Såpe som blir igjen, kan slite på ulla og klø mot huden. # Hva har du hatt i ulla?
2 # Hva bruker du toving til? # luer, votter og figurer # vinduer og speil|kniver og sager|aviser # Tovet ull er tett, myk og varm. # Hva er godt å ha på seg om vinteren?
2 # Hvilken av disse er tovet ull? # @ s:tovet # @ s:raaull|@ s:garn|@ s:vevd # Tovet ull er tett, uten tråder du kan dra ut. # Se etter noe tett uten løkker.
3 # Hvorfor kan tovet ull klippes uten å rakne? # Fibrene er hektet i hverandre. # Fibrene er limt til papir.|Stoffet er vevd ekstra stramt.|Ulla er blitt til plast. # Det finnes ingen lange tråder som kan gli ut. # Finnes det tråder i tovet ull?
3 # Hva kan skje med en ullgenser som vaskes for varmt? # Den tover seg og blir liten. # Den blir til bomull.|Den blir lengre i armene.|Den smelter bort. # Varme, vann, såpe og bevegelse er akkurat det du trenger for å tove. # Hva skjer i vaskemaskinen?
3 # Hvorfor er ull varm å ha på seg? # Den holder på mye luft. # Den lager varme selv.|Den er malt med varm farge.|Den er tung som stein. # Lufta mellom fibrene stenger kulda ute. # Hva er det mellom de krøllete fibrene?
3 # Votten skal passe hånda di. Hvor stor legger du ulla ut? # mye større enn hånda # akkurat like stor|litt mindre enn hånda|som en lillefinger # Ull krymper mye når den toves. # Hva skjer med størrelsen?
3 # Du ser et hull i ulla mens du tover. Hva gjør du? # legger på litt ny ull og gnir videre # drar i kantene|klipper hullet større|vasker med kaldt vann # Ny ull hekter seg fast så lenge resten ikke er helt tett. # Hva mangler der?
3 # Er vannet på golvet et problem når du tover? # Ja, tørk det opp så ingen sklir. # Nei, såpevann er aldri glatt.|Nei, det skal alltid være vått.|Ja, men bare hvis vannet er kaldt. # Såpevann er svært glatt på golvet. # Tenk på føttene.
4 # Du vil tove en ball med noe hardt inni. Hva gjør du? # legger ulltråder på kryss rundt kjernen # legger all ulla på én side|limer kjernen fast i bordet|bruker så mye vann at ulla flyter bort # Tynne lag på alle sider dekker kjernen jevnt. # Hvordan pakker du inn noe rundt?
4 # Et garn er merket «tåler maskinvask». Hvorfor kan det være dårlig til toving? # Skjellene på fibrene er gjort glatte. # Garnet er alltid for tykt.|Garnet er for rent.|Merkelappen må være med. # Når skjellene er borte eller dekket, hekter ikke fibrene seg i hverandre. # Hva må fibrene kunne gjøre?
4 # Hvorfor tover ikke bomull? # Fibrene har ikke skjell som hekter seg. # Bomull tåler ikke vann.|Bomull er for hvit.|Bomull er laget av olje. # Bomull er frøhår fra en plante, og fibrene er glattere. # Hva har ullfibrene som andre mangler?
4 # Ulla er blitt en løs, bløt klump etter to minutter. Hva mangler? # mer gniding # mer tørr ull oppå bordet|en saks|en natt i fryseren # Toving tar tid. Begynn lett, og gni hardere når ulla henger sammen. # Hva har du gjort for lite av?
4 # Hvordan prøver du om ulla er ferdig tovet? # klyper i den og ser om fibre løsner # veier den på en vekt|lukter på den|tegner den av # Løfter du bare noen løse fibre, må du gni mer. Løfter hele stoffet seg, er det tett. # Hva skal henge sammen?
4 # Hvorfor klippes sauer? # Ulla vokser hele tiden og blir tung og varm. # Ulla faller av hver natt.|Sauen fryser om sommeren.|Ulla blir til skinn. # Klippingen gjør ikke vondt når den gjøres riktig, omtrent som en hårklipp. # Hva skjer med håret ditt?
5 # En tovet lue ble for stor. Hva kan du gjøre? # gni videre i varmt såpevann # legge den i kaldt vann uten å røre den|dra i alle kanter|tørke den på et stort hode # Mer varme og gniding gjør ulla tettere og mindre. # Hva fikk den til å krympe?
5 # Ravi la all ulla samme vei. Stoffet revnet lett den ene veien. Hvorfor? # Få fibre gikk på tvers og holdt igjen. # Ulla var for myk.|Vannet var for rent.|Han brukte for mange lag. # Når lagene ligger på kryss, er stoffet sterkt begge veier. # Hvilken vei gikk fibrene?
5 # Folk har tovet ull i flere tusen år. Hvorfor passet det så godt for folk som flyttet med dyrene sine? # De trengte bare ull, vann og hender. # De hadde store fabrikker med seg.|De kunne ikke ha dyr.|De hadde bare bomull. # Uten vev kunne de lage tepper, klær og telt der de var. # Hva hadde de med seg?
5 # Hva passer best til såler i støvler? # tovet ull # silkepapir|strikket blonde|bobleplast # Tovet ull er tett, varm og tåler slit. # Det skal være varmt og tåle at noen går på det.
5 # En vott ble 20 cm, men mønsteret var 30 cm. Er noe galt? # Nei, ull krymper når den toves. # Ja, den skulle blitt 40 cm.|Ja, vann gjør alltid ull større.|Ja, mønster og vott er alltid like store. # Mønsteret må være større enn det ferdige. # Hva skjer i såpevannet?
5 # Aslak vil lage et sitteunderlag som tåler litt snø. Hvorfor er tovet ull et godt valg? # Ulla varmer selv om den blir litt fuktig. # Ulla blir til is og holder formen.|Ulla slipper ut all varmen.|Ulla veier mer enn stein. # Ull kan ta opp en del fukt før den kjennes våt. # Hvordan er en ullsokk når det er litt vått?
`);
const TO_S = lesS(`
1 # Ull kommer fra sauen. # Ull kommer fra et tre.
1 # Såpe hjelper når du tover. # Såpe ødelegger tovingen.
1 # Gni lett i begynnelsen. # Gni så hardt du kan i begynnelsen.
2 # Ullagene legges på kryss. # Ullagene legges alle samme vei.
2 # Ull krymper når den toves. # Ull vokser når den toves.
3 # Tovet ull rakner ikke når du klipper. # Tovet ull rakner straks du klipper.
3 # Luft i ulla holder på varmen. # Ulla lager varme helt av seg selv.
4 # Ullfibre har små skjell. # Ullfibre er glatte som glass.
4 # Bomull tover seg ikke som ull. # Bomull tover seg bedre enn ull.
5 # Mønsteret må være større enn det du vil ha. # Mønsteret må være mindre enn det du vil ha.
5 # Varmt vann og gniding får ulla til å krympe. # Kaldt vann i ro får ulla til å krympe mest.
`);
const TO_T = lesT(`
0 # lunkent vann
0 # såpe
0 # hender som gnir
0 # små skjell på fibrene
0 # tynne lag på kryss
1 # iskaldt vann uten bevegelse
1 # en hammer
1 # tråd og nål med øye
1 # tørr ull som ligger i ro
1 # glatte plastfibre
`);
const ULLVEI = [["sauen klippes", "ulla vaskes", "ulla kardes", "ulla toves med såpe", "en varm sitteplate er ferdig"], ["sauen klippes", "ulla vaskes", "ulla kardes", "ulla spinnes til garn", "garnet strikkes til en lue"]];
const toveregn = (n, r) => { const v = r.av(n < 4 ? ["lag", "krymp"] : ["lag", "krymp", "krymp2", "gram"]), hvem = r.av(NAVN); if (v === "lag") { const l = r.hel(3, 6), m = r.hel(3, 9); return { type: "tall", sp: `${hvem} legger ${tallord(l)} lag ull. I hvert lag er det ${m} totter. Hvor mange totter trengs?`, svar: l * m, enhet: "totter", hint: "Like mange totter i hvert lag.", losning: `${l} · ${m} = ${l * m} totter.` }; }
  if (v === "krymp") { const f = r.hel(12, 24), k = r.hel(5, 10); return { type: "tall", sp: `Et ullstykke er ${f + k} cm langt. Etter toving er det ${f} cm. Hvor mange cm har det krympet?`, svar: k, enhet: "cm", hint: "Finn forskjellen på før og etter.", losning: `${f + k} − ${f} = ${k} cm.` }; }
  if (v === "krymp2") { const f = r.hel(4, 10) * 2, a = f / 2 * 3; return { type: "tall", sp: `${hvem} har prøvd: 3 cm ull blir til 2 cm når den toves. Sålen skal bli ${f} cm. Hvor lang må ulla legges ut?`, svar: a, enhet: "cm", hint: `Hvor mange biter på 2 cm er det i ${f} cm?`, losning: `${f} cm er ${f / 2} biter på 2 cm. Hver bit var 3 cm før. ${f / 2} · 3 = ${a} cm.` }; }
  const g = r.av([10, 20, 30]), k = r.hel(3, 8); return { type: "tall", sp: `Det trengs ${g} gram ull til én tovet ball. Hvor mange gram trengs til ${tallord(k)} baller?`, svar: g * k, enhet: "gram", hint: "Like mye ull til hver ball.", losning: `${k} · ${g} = ${g * k} gram.` }; };
const ullrekke = (n, r) => { const l = r.av(ULLVEI), k = n < 3 ? 4 : 5, s = n < 3 ? r.hel(0, 1) : 0, v = l.slice(s, s + k); return { type: "rekke", sp: r.av(["Fra sau til ferdig ting: Sett i rekkefølge.", "Hva skjer med ulla? Sett i rekkefølge."]), svar: v.map(stor1), hint: "Ulla må være ren før den kan børstes.", losning: v.map((x, i) => `${i + 1}. ${stor1(x)}`).join("\n") }; };
ferdighet({
  id: "kh3-toving", fag: "kunst", trinn: 3, kap: "Nål, garn og ull", navn: "Tove ull", ikon: "🐑", om: "Gjør myk ull til tett, varmt stoff med vann og såpe.",
  forklar: () => [
    { t: "Ull kommer fra sauen. Først klippes sauen, så vaskes ulla, og så **kardes** den. Da ligger fibrene samme vei, og ulla er myk og luftig.", f: rad([["s:raaull", "rå ull"], ["v:karder", "karder"], ["s:kardet", "kardet ull"]], 110) },
    { t: "Hver ullfiber har **små skjell**, så små at du må ha mikroskop for å se dem. Med varme, vann, såpe og gniding hekter fibrene seg i hverandre. Det heter å **tove**." },
    { t: "Legg tynne lag med ull **på kryss**. Da blir stoffet sterkt begge veier.", f: F.teknikk("tove", 1) },
    { t: "Fukt med lunkent såpevann, og trykk ulla flat. Søler du på golvet, tørker du opp med en gang, for såpevann er glatt.", f: F.teknikk("tove", 2) },
    { t: "Gni i små sirkler med flate hender. **Lett først**, hardere når ulla henger sammen. Klyp i ulla: løfter hele stoffet seg, er det tett.", f: F.teknikk("tove", 3) },
    { t: "Ull **krymper** når den toves. Legg derfor ulla ut mye større enn det du vil ha. Til slutt skyller du ut såpa, former tingen og lar den tørke.", f: F.teknikk("tove", 4) },
    { t: "Tovet ull er varm fordi den holder på luft. Den kan klippes uten å rakne. I flere tusen år har folk laget klær, tepper og telt av den.", f: F.stoffprove("tovet", { b: 180 }) },
    { t: "**Nå er det din tur.** Tov en ball. Du trenger kardet ull, lunkent vann, litt såpe og et håndkle. Rull en liten, stram ulldott. Legg tynne lag på kryss rundt den, dypp den i såpevann, og trill den lett mellom hendene. Trill hardere etter noen minutter. Sett av en halvtime. Ballen virker når den er fast, og når den spretter litt hvis du slipper den i bordet.", f: rad([["s:kardet", "ull"], ["s:tovet", "tovet ull"]], 140) }
  ],
  oppgave: velg({
    1: [spm(TO_Q), spm(TO_Q), sant(TO_S), steg(TO_STEG), steg(TO_STEG), sort("Hva hjelper når du skal tove?", ["Hjelper", "Hjelper ikke"], TO_T, 4, "Tenk varme, såpe og bevegelse.")],
    2: [spm(TO_Q), spm(TO_Q), sant(TO_S), steg(TO_STEG), ullrekke, sort("Hva hjelper når du skal tove?", ["Hjelper", "Hjelper ikke"], TO_T, 6, "Tenk varme, såpe og bevegelse.")],
    3: [spm(TO_Q), spm(TO_Q), sant(TO_S), steg(TO_STEG), ullrekke, toveregn, toveregn],
    4: [spm(TO_Q), spm(TO_Q), sant(TO_S), steg(TO_STEG), toveregn, toveregn, feilO([["Emil tover et sitteunderlag.", ["Mål ut et stykke som er større enn det skal bli.", "Legg tynne lag med ull på kryss.", "Fukt med lunkent såpevann.", "Gni lett i små sirkler.", "Skyll ut såpa, og la det tørke."]]], [["Bruk kokende vann rett på hendene.", "Vannet skal være lunkent eller varmt, så du ikke brenner deg."], ["Gni så hardt du kan med en gang.", "Da flytter ulla seg, og det blir hull. Begynn lett."], ["La såpevannet bli liggende på golvet.", "Såpevann er glatt. Tørk opp med en gang."]], "Se etter både sikkerhet og om ulla vil henge sammen."), tegnO([[4, "Tegn mønsteret ditt på et sitteunderlag av tovet ull. Tenk på at tovet ull gir myke kanter, så bruk store former.", ["Jeg har tegnet formen på underlaget.", "Jeg har brukt minst tre store former.", "Jeg har skrevet hvor mange cm det skal bli."], "Små, tynne streker blir utydelige i ull. Store former i ulike farger synes godt.", { format: "kvadrat", farger: ["svart", "rod", "bla", "gul", "gronn"] }]])],
    5: [spm(TO_Q), spm(TO_Q), sant(TO_S), toveregn, toveregn, ullrekke, feilO([["Tiril tover en ball.", ["Rull en liten, stram ulldott.", "Legg tynne lag på kryss rundt dotten.", "Dypp ballen i lunkent såpevann.", "Trill lett mellom hendene.", "Trill hardere når ballen henger sammen."]], ["Jonas tover en pose til briller.", ["Lag en mal som er større enn brillene.", "Legg ull på begge sider av malen.", "Gni til ulla er tett.", "Klipp en åpning, og ta ut malen.", "Skyll, og la posen tørke."]]], [["Bruk bomull, så går det fortere.", "Bomull har ikke skjell og tover seg ikke som ull."], ["Legg alle lagene samme vei.", "Lagene skal ligge på kryss."], ["Lag den nøyaktig så stor som den skal bli.", "Ull krymper, så du må begynne større."], ["Hopp over såpa, og bruk iskaldt vann.", "Såpe og varme hjelper fibrene å hekte seg."]], "Hva vet du om ullfibre?")]
  }),
  rask: raskO([["Dyret som gir ull", "sauen"], ["Børste ull", "karde"], ["Glir og hjelper fibrene", "såpe"], ["Slik legges lagene", "på kryss"], ["Når ull blir mindre", "krymper"], ["De sitter på fibrene", "små skjell"], ["Gjør ull tett med vann", "tove"], ["Gjør ull til garn", "spinne"]])
});
}
