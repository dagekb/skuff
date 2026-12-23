/* Religion og etikk VG3, del 1: religionsbegrepet, kilder og tolkning, og de store religions- og livssynstradisjonene. Fakta er sjekket mot blant annet SNL, SSB og Pew Research. */
{
/* ---------- Hjelpere (de samme står i krle-13.js, krle-13b.js og krle-13c.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde
   D  grad # tegning # del = forklaring|del = forklaring … (trykk på delen, eller si hva den heter)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring                    A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring                          M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }        L  { g, tittel, tekst, q: linjer som i Q }: tekster med flere spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]                                     fri  { g, l: [oppgaver] }
   Tekster merket «Tenkt …» er laget for oppgavene. De viser hvordan noen kan tenke, men er ikke sitater. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".", delnavn = (b, k) => BILDER[b].deler[k][0].replace(/-\n/g, "").replace(/\n/g, " ");
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må ha kommet først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av alternativene.", merk: "Les alt før du trykker.", tekst: "Begrepet er forklart i innledningen til temaet.", tall: "Tenk på hva som skjedde rett før og rett etter.", trykk: "Se på hele tegningen først. Hva har du lært om plassen til hver del?" };
const enQ = (r, x) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || HINT[fl ? "flervalg" : "valg"], losning: los, ...(fig ? { fig: FIG[fig]() } : {}) }; };
const rel = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), H = rader(o.H).map(h => [+h[0], h[1], h[2]]), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), D = rader(o.D).map(d => [d[0], d[1], del(d[2]).map(p => p.split("=").map(z => z.trim()))]), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask);
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const lag = {
    q: (r, n) => enQ(r, r.av(paa(Q, n))),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv fagbegrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    d: (r, n) => {
      const [, b, l] = r.av(paa(D, n)), [p, h] = r.av(l), navn = delnavn(b, p), k = r.tall(), los = `**${stor(navn)}**: ${pkt(h)}`, blant = l.map(q => q[0]);
      if (k > .8 && l.length > 3) { const u = r.trekk(l, 4); return { type: "par", sp: "Koble tallene på tegningen til riktig forklaring.", fig: F.bilde(b, { tall: u.map(q => q[0]) }), par: u.map((q, i) => [String(i + 1), q[1]]), losning: u.map((q, i) => ({ t: `${i + 1} er **${delnavn(b, q[0])}**: ${pkt(q[1])}` })) }; }
      if (k < .45 || n > 2 && k < .65) return { type: "trykk", bilde: b, svar: p, blant, sp: n < 3 && k < .2 ? `Trykk på ${/^[A-ZÆØÅ]/.test(navn) || !/ /.test(navn) ? navn : "«" + navn + "»"}.` : `Trykk på det forklaringen passer til:\n\n«${stor(pkt(h))}»`, losning: los };
      return { type: "valg", sp: "Hva heter det som er merket med spørsmålstegn?", fig: F.bilde(b, { spor: p }), svar: navn, feil: r.trekk(l.filter(q => q[0] !== p), 3).map(q => delnavn(b, q[0])), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${aar(x[0])}: ${pkt(stor(x[2]))}`).join("\n"), x = r.av(H), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; };
      if (k < .45 || n === 5) { const l = ulikt(H).slice(0, n < 3 ? 4 : 5).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i kronologisk rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)];
      return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde i ${aar(x[0])}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), losning: vis(l) } : { type: "valg", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: aar(x[0]), feil: l.slice(1).map(y => aar(y[0])), losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.3) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n${/«/.test(x[0]) ? x[0] : "«" + x[0] + "»"}`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(t[2])}`.replace(/([.!?»])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    },
    l: (r, n) => { const x = r.av(o.L.filter(t => t.g.includes(n))); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig && x.fig() }, deler: rader("0 # " + x.q.trim().split("\n").join("\n0 # ")).map(q => enQ(r, q)) }; },
    f: (r, n) => ({ type: "fri", ...r.av(o.fri.l) })
  };
  const lager = n => [[6, "q", paa(Q, n)], [1.3, "p", nar(P, n)], [n < 3 ? 1.8 : .9, "b", B], [2, "d", paa(D, n)], [1.1, "h", H], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [1.2, "m", paa(M, n)], [1.6, "s", S.filter(s => s.g.includes(n))], [1.1, "l", (o.L || []).filter(t => t.g.includes(n))], [.7, "f", o.fri && o.fri.g.includes(n) ? [1] : []]].filter(x => x[2].length).map(x => [x[0], lag[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, H: _h, D: _d, R: _r, A: _a, Y: _y, M: _m, S: _s, L: _l, X: _x, fri: _f, rask: _k, ...f } = o;
  ferdighet({ fag: "krle", trinn: 13, kap: "Religion og etikk", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), TENKT = "Tenkt eksempel: ", toKilder = (a, b) => `<div style="display:grid;gap:10px">${a}${b}</div>`;
// Tegninger ved siden av hverandre (symboler, portretter, ruter), med tekst under: rekken([[svg, "tekst"], …], bredde)
const rekken = (l, b = 96) => `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-start">${l.map(([s, t], i) => `<figure class="a-vis" style="--d:${rd(.1 + i * .2)}s;--v:.4s;margin:0;width:${b}px;text-align:center;font-size:14px;line-height:1.3"><div>${s}</div><figcaption style="margin-top:4px;font-weight:600">${T(t)}</figcaption></figure>`).join("")}</div>`;

/* ============================== HVA ER RELIGION? ============================== */
FIG.symbolrad = () => rekken([[F.symbol("kristendom"), "kristendom"], [F.symbol("islam"), "islam"], [F.symbol("jodedom"), "jødedom"], [F.symbol("hinduisme"), "hinduisme"], [F.symbol("buddhisme"), "buddhisme"], [F.symbol("humanisme"), "humanisme"]], 84);
FIG.def_tylor = () => kilde("Den minste definisjonen av religion er troen på åndelige vesener.", "Fra en bok, oversatt", "E.B. Tylor: Primitive Culture", "1871");
FIG.def_fotball = () => kilde("Hver søndag går vi i samme retning, med de samme fargene. Vi synger de samme sangene. Navnene på de store ligger ved porten, og barna får høre om dem før de kan lese. Når det går dårlig, bærer vi hverandre.", "Fra et tenkt innlegg", "Supporter av et fotballag");
FIG.def_tabell = () => F.tabell([["", "Substansiell", "Funksjonell"], ["Spør om", "hva religion er", "hva religion gjør"], ["Ser på", "innhold: guder, det hellige", "virkning: fellesskap, mening"], ["Styrke", "tydelig grense", "fanger opp mangfold"], ["Svakhet", "kan bli for trang", "kan bli for vid"]]);
rel({
  id: "re-religionsbegrepet", navn: "Hva er religion?", ikon: "🧭", om: "Substansielle og funksjonelle definisjoner, dimensjoner og begrepene du trenger.",
  forklar: () => [
    { t: "Hva har en katolsk messe, stille meditasjon i et kloster og en fest for forfedrene til felles? Vi kaller alt sammen **religion**, men forskerne er ikke enige om hva ordet betyr. Det spiller en rolle: Definisjonen avgjør hva vi legger merke til, og hvem som får rettigheter som trossamfunn.", f: FIG.symbolrad() },
    { t: "En **substansiell** definisjon sier hva religion *er*, altså hva den handler om. Et klassisk eksempel er antropologen E.B. Tylor, som i 1871 skrev at religion er troen på åndelige vesener. Andre bruker ord som *det hellige* eller *en virkelighet utover den vi kan måle*, det **transcendente**.", f: FIG.def_tylor() },
    { t: "En **funksjonell** definisjon sier hva religion *gjør* for mennesker og samfunn: skaper fellesskap, gir mening, trøster, legitimerer makt. Sosiologen Émile Durkheim skilte det *hellige* fra **det profane**, altså det hverdagslige. Tro og ritualer knyttet til det hellige samler mennesker i ett moralsk fellesskap, mente han.", f: spalter([["For den enkelte", "bla", ["mening og håp", "trøst i sorg", "retning for livet"]], ["For samfunnet", "gronn", ["samhold og felles normer", "felles høytider", "støtte til, eller kritikk av, makten"]]]) },
    { t: "Begge typene har svakheter. Krever vi troen på guder, kan deler av buddhismen falle utenfor. Sier vi at religion er alt som gir fellesskap og mening, blir kanskje fotball og politikk også religion. Den første definisjonen er for **trang**, den andre for **vid**.", f: FIG.def_tabell() },
    { t: "Mange løser det ved å beskrive flere sider ved religion samtidig. Religionsforskeren Ninian Smart skrev om **dimensjoner**. De er nyttige når du skal beskrive eller sammenligne: Du slipper å la læren alene bestemme.", f: spalter([["Lære", "rod", ["Hva tror de?"]], ["Fortelling", "oransje", ["Hvilke myter og historier?"]], ["Ritual", "gronn", ["Hva gjør de?"]], ["Etikk", "bla", ["Hvordan bør man leve?"]], ["Erfaring", "lilla", ["Hva føler og opplever de?"]], ["Fellesskap", "turkis", ["Hvordan er de organisert? (sosial)"]], ["Det materielle", "brun", ["Bygninger, klær, kunst"]]], { pause: .15 }) },
    { t: "**Livssyn** er et videre ord: et helhetlig syn på virkeligheten, mennesket og hvordan vi bør leve. Det kan være religiøst eller **sekulært** (ikke-religiøst). En *ateist* tror ikke at det finnes noen gud, en *agnostiker* mener at vi ikke kan vite det, og en *livssynshumanist* har i tillegg et positivt syn på menneskeverd og etikk.", f: spalter([["Monoteisme", "bla", ["tro på én gud"]], ["Polyteisme", "oransje", ["tro på flere guder"]], ["Panteisme", "gronn", ["Gud og verden er ett"]], ["Ateisme", "graa", ["ingen tro på guder"]]]) },
    { t: "Begrepet har også fått **kritikk**. Det ble formet i Europa med kristendommen som mønster, så lære og hellig bok fikk for stor plass. Mange språk har ikke hatt et ord som betyr nøyaktig det samme. Det arabiske *din* og det indiske *dharma* favner annerledes.", f: F.bilde("symboler", { utforsk: true, maks: 460 }) },
    { t: "**Religioner er ikke tette bokser.** Elementer fra ulike religioner smelter ofte sammen, for eksempel når et vietnamesisk hjem har både buddhafigur og alter for forfedrene. Det kalles **synkretisme**. Å tro at alle i en gruppe deler én uforanderlig kjerne, kalles **essensialisme**. Det bør du unngå." },
    { t: "**Til muntlig:** En definisjon er et verktøy, ikke en fasit. Si hvilken du bruker, hva den får fram, og hva den overser. Prøv den gjerne på et grensetilfelle, som en supporterklubb eller en yogagruppe." }
  ],
  B: `1 # religion # begrep for tro, ritualer og fellesskap knyttet til noe hellig eller overskridende
1 # livssyn # helhetlig syn på virkeligheten, mennesket og hvordan vi bør leve # livssynet
1 # monoteisme # tro på én eneste gud # monoteismen
1 # polyteisme # tro på flere guder # polyteismen
2 # substansiell definisjon # forklaring som bygger på hva religion inneholder # substansielle definisjoner|substansiell
2 # funksjonell definisjon # forklaring som bygger på hva religion gjør for folk og samfunn # funksjonelle definisjoner|funksjonell
2 # sekulær # ikke-religiøs, eller uavhengig av religion # sekulært
2 # agnostiker # en som mener at vi ikke kan vite om det finnes noen gud # agnostikeren|agnostisk
3 # panteisme # tanken om at Gud og naturen eller verden er det samme # panteismen
3 # ritual # handling som gjentas etter et fast mønster og har symbolsk betydning # ritualet|rituale|rite
3 # myte # fortelling som gir svar på grunnleggende spørsmål i en religion # myten
3 # det profane # det hverdagslige, i motsetning til det hellige # profan|profant|det profane
4 # synkretisme # sammensmelting av elementer fra ulike religioner # synkretismen
4 # essensialisme # å tro at alle i en gruppe deler én uforanderlig kjerne # essensialismen
4 # det transcendente # det som overskrider verden slik vi kan erfare og måle den # transcendent|transcendens|det transcendente`,
  Q: `1 # Hva spør en substansiell definisjon om? # Hva religion er # Hva religion gjør for samfunnet ~ Det er en funksjonell definisjon.|Hvor mange medlemmer religionen har|Hvilken religion som er den eldste # Substansiell kommer av «substans», altså innhold. Slike definisjoner peker på noe religioner handler om, som guder eller det hellige.
1 # Hva spør en funksjonell definisjon om? # Hva religion gjør # Hva religion inneholder ~ Det er en substansiell definisjon.|Om det religionen lærer, er sant eller usant|Når religionen oppsto # Funksjonelle definisjoner ser på virkningen: samhold, mening, trøst eller makt.
1 # Hva kalles troen på én gud? # Monoteisme # Polyteisme ~ Poly betyr mange.|Ateisme ~ En ateist tror ikke på noen gud.|Panteisme ~ Der er Gud og verden det samme. # Mono betyr én. Jødedom, kristendom og islam er monoteistiske.
1 # Hva skiller en agnostiker fra en ateist? # Agnostikeren mener at vi ikke kan vite # Agnostikeren tror på mange guder samtidig|Agnostikeren går i kirken, men bare i høytidene|Det er ingen forskjell, for ordene betyr det samme # En ateist tror ikke at det finnes noen gud. En agnostiker lar spørsmålet stå åpent fordi svaret ligger utenfor det vi kan vite.
1 # Hva er et livssyn? # Et helhetlig syn på livet og verden # En annen måte å si «kirke» på|En tro på minst én allmektig gud|En lov om hva trossamfunn får gjøre # Livssyn er et videre begrep enn religion. Det kan være religiøst eller sekulært.
2 # Les kilden. Hva slags definisjon er dette? # Substansiell # Funksjonell ~ Tylor sier ikke noe om hva troen fører til.|Økonomisk|Juridisk # Tylor peker på innholdet: troen på åndelige vesener. # Sier han hva religion er, eller hva den gjør? # def_tylor
2 # «Religion er det som binder mennesker sammen og gir dem felles normer.» Hva slags definisjon er det? # Funksjonell # Substansiell ~ Setningen sier ikke hva folk tror på.|Teologisk|Monoteistisk # Definisjonen handler om hva religion gjør: den binder sammen og gir normer.
2 # Hvorfor passer ikke Tylors definisjon godt på alle former for buddhisme? # Troen på guder eller ånder er ikke alltid sentral # Buddhismen har ingen etikk eller ritualer|Buddhismen er yngre enn definisjonen hans|Buddhister bruker ikke ordet tro, bare ordet kunnskap # I mange former for buddhisme er innsikt, etikk og meditasjon viktigere enn guder, selv om guder og ånder også finnes i praksis mange steder.
2 # Hvilken av Smarts dimensjoner hører en pilegrimsreise først og fremst til? # Ritualdimensjonen # Læredimensjonen|Fortellingsdimensjonen|Den etiske dimensjonen # En pilegrimsreise er noe man gjør etter et fast mønster. Den har også med erfaring og fellesskap å gjøre, men handlingen er kjernen.
2 # Hvilken dimensjon beskriver du når du forteller hvordan en menighet er organisert? # Den sosiale dimensjonen # Den materielle dimensjonen|Erfaringsdimensjonen|Læredimensjonen # Hvem som leder, hvem som er medlem og hvilke roller som finnes, hører til den sosiale dimensjonen.
3 # Hva er hovedproblemet med en svært vid funksjonell definisjon? # Nesten alt kan bli religion # Den holder kristendommen utenfor|Den kan bare brukes om samfunn før år 1800|Den forutsetter at forskeren selv er troende # Hvis alt som gir fellesskap og mening er religion, mister ordet evnen til å skille religion fra annet.
3 # Les innlegget. Hva slags definisjon kan gjøre fotball til religion? # En funksjonell definisjon # En substansiell definisjon ~ Da måtte det handlet om guder eller noe hellig i egentlig forstand.|En monoteistisk definisjon|Ingen definisjon kan det # Innlegget beskriver samhold, sanger, tradisjon og trøst. Det er funksjoner som religion også kan ha. # Hva gjør fotballen for denne supporteren? # def_fotball
3 # Hvorfor sier kritikere at religionsbegrepet er formet av kristendommen? # Det legger stor vekt på tro, lære og hellig bok # Det ble først brukt av jødiske rabbinere|Det handler bare om det som skjer i kirker|Det krever at alle religioner har en pave # I mange tradisjoner er det viktigere hva man gjør, og hvem man hører sammen med, enn hva man mener.
3 # En elev sier: «Alle muslimer er innerst inne like.» Hva kalles denne feilen? # Essensialisme # Synkretisme ~ Det er når elementer fra ulike religioner smelter sammen.|Agnostisisme|Sekularisering # Essensialisme er å gjøre en mangfoldig gruppe til noe ensartet med én fast kjerne.
3 # Et begravelsesritual blander kristne bønner med lokal forfedredyrkelse. Hvilket fagbegrep passer? # Synkretisme # Ateisme|Fundamentalisme ~ Fundamentalister vil gjerne ha en ren lære, uten blanding.|Monoteisme # Synkretisme er sammensmelting. De fleste religioner har tatt opp i seg noe fra omgivelsene sine.
34 # Durkheims definisjon regnes som funksjonell, men har også et substansielt element. Hvilket? # At den viser til det hellige # At den nevner antall medlemmer|At den krever tro på én personlig gud|At den bygger på hans egen tro # Durkheim sier både hva troen handler om (hellige ting) og hva den gjør (samler folk i et moralsk fellesskap).
4 # En kommune skal avgjøre om en gruppe skal få låne et lokale gratis som «religiøst samfunn». Hvorfor blir definisjonen viktig? # Den avgjør hvem som får rettigheten # Den avgjør hvilken religion som er sann|Den viser hvor mange som tror i kommunen|Den er bare viktig for forskere, ikke i praksis # Definisjoner har følger i jus og politikk: skattefritak, tilskudd, vigselsrett og vern mot diskriminering.
4 # Hva er den beste innvendingen mot å beskrive hinduismen bare gjennom «det hinduer tror på»? # Praksis og tilhørighet kan være viktigere enn lære # Hinduismen har ingen lære eller filosofi|Hinduer har aldri skrevet ned tekster|Tro er et privat spørsmål som ikke kan undersøkes # En ren læredefinisjon overser ritualer, familie, fester og levemåte. Smarts dimensjoner hjelper deg å se helheten.
4 # Hva mener vi med at en definisjon er et verktøy? # Den velges etter hva vi vil undersøke # Den er riktig når flertallet er enige om den|Den kan ikke kritiseres av andre forskere|Den gjelder bare for den religionen den er laget til # Vil du studere samhold, passer en funksjonell definisjon. Vil du skille religion fra politikk, trenger du et substansielt element.
45 # Statsideologien i et land har hellige tekster, fester, helter og en lære om hvordan verden ender. Hvem vil lettest kalle den religion? # En som bruker en funksjonell definisjon # En som bruker Tylors definisjon|En som krever tro på det overnaturlige|En som bare regner registrerte trossamfunn # Ideologien fyller mange av de samme funksjonene. Den som krever åndelige vesener eller en overskridende virkelighet, vil si nei.
5 # Hvilket forskningsspørsmål passer best sammen med en substansiell definisjon? # Hvordan forstår menigheten Gud? # Hvordan styrker høytidene samholdet i bygda?|Hvilken trøst gir begravelsen de etterlatte?|Hvordan brukes religion til å støtte makten? # Å spørre hvordan menigheten forstår Gud, er å spørre om innholdet i troen. De tre andre spør om virkninger.
5 # En forsker foreslår å slutte å bruke ordet «religion» fordi det er vestlig. Hva er det beste motargumentet? # Vi kan bruke ordet kritisk og gjøre rede for det # Ordet er for gammelt til å endres|Alle språk har alltid hatt nøyaktig samme ord|Uten ordet kan ingen gruppe få statsstøtte # Alle fagbegreper har en historie. Løsningen kan være å vise hvor begrepet kommer fra, og være åpen om hva det skjuler.
5 # «Yoga på treningssenteret er religion.» Hvilket svar er faglig best? # Det kommer an på definisjonen og på hva utøveren legger i det # Ja, for alt som kommer fra India, er religion|Nei, for religion kan aldri ha med kroppen å gjøre|Ja, for alle som gjør yoga, er hinduer uten å vite det # Yoga har røtter i indiske religioner, men brukes i dag både religiøst, åndelig og som ren trening.`,
  P: `1 # Forskerne har ikke én felles definisjon av religion. # Forskerne ble enige om én definisjon av religion for hundre år siden.
1 # Et livssyn kan være sekulært. # Et livssyn må alltid inneholde troen på en gud.
2 # Funksjonelle definisjoner ser på hva religion gjør. # Funksjonelle definisjoner ser bare på hva de hellige tekstene sier.
2 # Substansielle definisjoner kan bli for trange. # Substansielle definisjoner tar alltid med alle former for religion.
3 # Samme fenomen kan være religion etter én definisjon og ikke etter en annen. # Om noe er religion, er et spørsmål med ett målbart svar.
3 # Religionsbegrepet er preget av europeisk historie. # Religionsbegrepet er utviklet uavhengig av kultur og historie.
4 # Smarts dimensjoner er laget for å beskrive, ikke for å rangere religioner. # Smarts dimensjoner viser hvilken religion som er mest utviklet.
4 # En definisjon får fram noe og skjuler noe annet. # En god definisjon viser alltid hele virkeligheten.
5 # Definisjoner av religion kan ha juridiske følger. # Definisjoner av religion har bare betydning i lærebøker.`,
  A: `123 # Koble dimensjonen til et eksempel. # Lære = Forklaringen av treenigheten|Fortelling = Historien om utgangen av Egypt|Ritual = Vaskingen før bønnen|Etikk = Regelen om ikke å skade levende vesener|Erfaring = Følelsen av fred under meditasjon|Fellesskap = Valget av menighetsråd|Det materielle = Et ikon malt med gull # Smarts dimensjoner overlapper. Her er hvert eksempel valgt slik at én dimensjon er tydeligst.
345 # Koble forskeren eller tenkeren til tanken om religion. # E.B. Tylor = Religion er tro på åndelige vesener|Émile Durkheim = Religion samler folk i et moralsk fellesskap|Karl Marx = Religion lindrer, men skjuler urett|Ninian Smart = Religion har flere dimensjoner|Rudolf Otto = Religion springer ut av erfaringen av det hellige # Tylor og Otto legger vekt på innholdet, Durkheim og Marx på hva religion gjør i samfunnet, og Smart prøver å beskrive bredden.`,
  Y: `234 # En definisjon som sier hva religion er, kalles [substansiell|funksjonell|normativ]. En definisjon som sier hva religion gjør, kalles [funksjonell|substansiell|bokstavelig]. Den siste kan bli for [vid|trang|gammel], fordi også politikk og idrett kan gi mening og samhold. # Trang: noe som burde vært med, faller ut. Vid: noe som ikke burde vært med, kommer med.
45 # Når vi tror at alle i en religion deler én fast kjerne, kalles det [essensialisme|synkretisme|agnostisisme]. Motgiften er å se etter [mangfold|gjennomsnitt|sannhet] innenfor tradisjonen og å skille mellom [læren og det folk gjør|rett og galt|gammelt og nytt]. # Religioner lever gjennom mennesker som tolker og velger ulikt.`,
  S: [
    { g: "123", sp: "Er definisjonen substansiell eller funksjonell?", k: ["Substansiell", "Funksjonell"], t: `0 # «Religion er troen på overnaturlige vesener.» # Den sier hva troen handler om
0 # «Religion er menneskets forhold til det hellige.» # Det hellige er innholdet
0 # «Religion er læren om Gud eller guder.» # Innholdet er guder
0 # «Religion er troen på en virkelighet bak den synlige.» # Den peker på en egen virkelighet
1 # «Religion er det som gir livet mening og retning.» # Den sier hva religion gir oss
1 # «Religion er limet som holder et samfunn sammen.» # Den handler om samhold
1 # «Religion er et svar på menneskets behov for trøst.» # Den handler om et behov som dekkes
1 # «Religion er et middel til å rettferdiggjøre makt.» # Den ser på virkningen i samfunnet` },
    { g: "2345", sp: "Hva slags gudsforståelse beskrives?", sp1: "Hva slags gudsforståelse er dette?", k: ["Monoteisme", "Polyteisme", "Panteisme", "Ateisme"], t: `0 # «Det finnes bare én Gud, som har skapt alt.»
0 # «Gud er én og har ingen ved siden av seg.»
1 # «Vi ofrer til havets gud før vi seiler og til krigens gud før slaget.»
1 # «Gudinnen for grøden og guden for tordenen har hver sin fest.»
2 # «Gud er ikke bak naturen. Gud er naturen selv.»
2 # «Alt som finnes, er deler av det samme guddommelige hele.»
3 # «Det finnes ingen guder. Verden kan forklares uten dem.»
3 # «Jeg tror at mennesker har laget gudene, ikke omvendt.»` }
  ],
  M: `345 # Trykk på setningene som bygger på en funksjonell forståelse av religion. # Religion handler om forholdet til Gud.|*Høytidene gjør at bygda møtes på tvers av gamle konflikter.|Den hellige boka sier at verden er skapt.|*Troen ga henne styrke til å stå i sykdommen.|*Kroningen i kirken ga kongen legitimitet.|Mange tror at engler finnes. # De tre merkede setningene sier hva religion gjør: samler, styrker og gir makten støtte. De andre beskriver innhold.`,
  rask: `Tro på én gud # monoteisme # polyteisme|ateisme|panteisme|deisme
Tro på flere guder # polyteisme # monoteisme|ateisme|agnostisk|teisme
Gud og verden er ett # panteisme # polyteisme|ateisme|humanisme|dualisme
Kan ikke vite om Gud # agnostiker # ateist|teist|humanist|teolog
Ikke-religiøs # sekulær # hellig|rituell|monoteist|mystisk
Hva religion gjør # funksjonell # substansiell|normativ|historisk|juridisk
Hva religion er # substansiell # funksjonell|økonomisk|politisk|statistisk
Blanding av religioner # synkretisme # ateisme|askese|kanon|dogmatikk`
});

/* ============================== INNENFRA OG UTENFRA ============================== */
FIG.per_to = () => toKilder(kilde("Når jeg faster, kjenner jeg at jeg kommer nærmere Gud. Sulten minner meg på hva jeg har å være takknemlig for.", "intervju", TENKT + "muslimsk kvinne, 19 år"), kilde("Fasten markerer hvem som hører til fellesskapet, og knytter familien sammen rundt måltidet etter solnedgang.", "Fra en fagartikkel", TENKT + "religionsforsker"));
rel({
  id: "re-perspektiv", navn: "Innenfra og utenfra", ikon: "👁️", om: "Å beskrive tro uten å være for eller imot, og å se mangfoldet i hver tradisjon.",
  forklar: () => [
    { t: "Samme handling kan beskrives på to måter. En som faster, sier kanskje at hun kommer nærmere Gud. En forsker sier at fasten styrker samholdet. Begge kan ha rett, for de svarer på ulike spørsmål. For å forstå den første trenger du **empati**: å leve deg inn i hvordan hun opplever det.", f: FIG.per_to() },
    { t: "**Innenfraperspektivet** (emisk) gjengir de troendes egen forståelse, med deres egne ord. **Utenfraperspektivet** (etisk, her uten noe med moral å gjøre) bruker begreper utenfra, som *ritual*, *makt* eller *identitet*. Et godt faglig svar bruker begge og sier hvilket som er hvilket.", f: spalter([["Innenfra", "bla", ["«Gud er til stede i nattverden.»", "de troendes egne ord", "mål: forstå"]], ["Utenfra", "oransje", ["«Nattverden er et ritual som markerer fellesskap.»", "fagets begreper", "mål: forklare og sammenligne"]]]) },
    { t: "Faget sier ikke hvem som har rett om Gud. Det kalles gjerne **metodisk agnostisisme**: Vi lar sannhetsspørsmålet ligge. Derfor skriver vi «kristne tror at …» og «i islam regnes Koranen som …», ikke «Gud skapte …» og heller ikke «de innbiller seg at …»." },
    { t: "**Teologi** og **religionsvitenskap** er to ulike fag. Teologen arbeider ofte innenfor en tradisjon og kan spørre hva kirken *bør* lære. Religionsviteren beskriver og forklarer religion som et menneskelig fenomen. En påstand om hvordan noe bør være, er **normativ**. En påstand om hvordan noe er, er **deskriptiv**.", f: spalter([["Deskriptiv", "gronn", ["«Mange hinduer spiser ikke storfekjøtt.»"]], ["Normativ", "rod", ["«Hinduer bør ikke spise storfekjøtt.»"]]]) },
    { t: "Ingen religion snakker med én stemme. Det er forskjell på den offisielle **læren** og **levd religion**, det folk faktisk gjør og tenker til daglig. Alder, kjønn, klasse, land og familie spiller inn. En katolikk i Manila og en i Molde deler mye, men ikke alt.", f: F.bilde("samtale", { utforsk: { snakker: ["en stemme", "Én troende er en god kilde til sin egen tro, men ikke til alle andres."], lytter: ["de andre", "Den som lytter, får fram forskjeller som en lærebok gjerne hopper over."], ulike: ["ulike livssyn", "Forskjellene innenfor én religion kan være større enn forskjellene mellom to religioner."] } }) },
    { t: "**Pass på fire feller:** å dømme andre etter egen kultur (*etnosentrisme*), å slutte fra noen få til hele gruppen (*generalisering*), å tro at alle deler én fast kjerne (*essensialisme*) og å sammenligne egne idealer med andres verste praksis. Sammenlign idealer med idealer og praksis med praksis." },
    { t: "**Til muntlig:** Begynn gjerne med «Sett innenfra …» og «Sett utenfra …». Da viser du at du kan skifte perspektiv, og det er noe av det sensor ser etter." }
  ],
  B: `1 # innenfraperspektiv # å gjengi de troendes egen forståelse # innenfraperspektivet|innenfra-perspektiv
1 # utenfraperspektiv # å beskrive religion med fagets begreper # utenfraperspektivet|utenfra-perspektiv
2 # deskriptiv # beskrivende, sier hvordan noe er # deskriptivt|beskrivende
2 # normativ # vurderende, sier hvordan noe bør være # normativt
2 # levd religion # tro og praksis slik folk faktisk lever den i hverdagen # =
3 # teologi # fag som ofte tolker en religion innenfor dens egen tradisjon # teologien
3 # religionsvitenskap # fag som beskriver og forklarer religion uten å ta stilling til om den er sann # religionsvitenskapen
3 # etnosentrisme # å bedømme andre ut fra normene i sin egen kultur # etnosentrismen
4 # metodisk agnostisisme # å la spørsmålet om religionen er sann, ligge når man forsker # =
4 # generalisering # å slutte fra noen få til en hel gruppe # generaliseringen|generalisere
4 # empati # evnen til å leve seg inn i hvordan andre opplever noe # empatien`,
  Q: `1 # «Når jeg ber, snakker jeg med Gud.» Hvilket perspektiv er dette? # Innenfra # Utenfra ~ En som ser utenfra, ville brukt et fagord som «ritual».|Normativt|Sekulært # Den som ber, forteller om bønnen med sine egne ord.
1 # Hvilken setning er skrevet slik faget ønsker? # Kristne tror at Jesus sto opp fra de døde. # Jesus sto opp fra de døde på den tredje dagen.|Kristne innbiller seg at Jesus sto opp igjen.|Alle vet at oppstandelsen er en oppdiktet historie. # Setningen gjengir troen uten å si om den er sann eller usann.
1 # Hva betyr det at en påstand er normativ? # Den sier hvordan noe bør være # Den sier hvordan noe faktisk er ~ Det er en deskriptiv påstand.|Den er støttet av tall fra statistikk|Den er vanlig og normal i samfunnet # Ord som «bør», «rett» og «galt» er tegn på en normativ påstand.
1 # Hva er levd religion? # Troen slik folk praktiserer den i hverdagen, også når den avviker fra læren # Læren slik den står i trosbekjennelsen|En religion som fortsatt har minst en million medlemmer|Religion som bare finnes i historiebøker # Levd religion kan avvike fra den offisielle læren, for eksempel når folk velger hvilke regler de følger.
2 # Hvilket utsagn er et utenfraperspektiv på dåpen? # Den er et overgangsritual som gir barnet en plass i fellesskapet # Barnet blir Guds barn i dåpen|I dåpen får barnet del i Kristi død og oppstandelse|Vannet renser barnet fra synd # Overgangsritual er et fagbegrep. De andre gjengir hvordan ulike kristne selv forklarer dåpen.
2 # Hva skiller gjerne en teolog fra en religionsviter? # Teologen kan spørre hva kirken bør lære # Religionsviteren må selv være ateist|Teologen kan bare arbeide med Det gamle testamentet|Religionsviteren undersøker bare religioner som har dødd ut # Teologi arbeider ofte innenfor en tradisjon og kan være normativ. Begge kan være kritiske og grundige.
2 # Hvilken setning er deskriptiv? # Mange buddhister mediterer aldri selv. # Buddhister burde meditere mer.|Meditasjon er bedre enn bønn.|Det er galt å meditere uten lærer. # Den sier hvordan noe er. De andre vurderer.
2 # Du har intervjuet én jødisk elev om sabbaten. Hva kan du si etterpå? # Hvordan denne eleven forstår sabbaten # Hvordan jøder i Norge feirer sabbaten|Hva som er den riktige måten å feire sabbat på|Hva alle ortodokse jøder mener om arbeid # Ett intervju er en god kilde til én persons erfaring. Skal du si noe om mange, trenger du flere kilder.
3 # Hva menes med metodisk agnostisisme? # Forskeren lar være å avgjøre om troen er sann # Forskeren må tvile på alle kildene sine|Forskeren må melde seg ut av sitt eget trossamfunn|Forskeren skal bevise at religionen ikke stemmer # Det er en arbeidsmåte, ikke et livssyn. En troende forsker kan bruke den like godt som en ikke-troende.
3 # En journalist sammenligner den kristne nestekjærligheten med vold utført av noen hinduer. Hva er galt med sammenligningen? # Den setter et ideal opp mot praksis # Den bruker to religioner som er like gamle|Den burde bare handlet om kristendommen|Den er for full av fagbegreper # Rettferdig er det å sammenligne idealer med idealer og praksis med praksis.
3 # «De spiser med hendene. Så usivilisert!» Hvilken feil gjør den som sier dette? # Etnosentrisme # Synkretisme|Metodisk agnostisisme ~ Den som arbeider slik, dømmer nettopp ikke.|Sekularisering # Egne normer brukes som målestokk for alle andre.
3 # Se på de to kildene om fasten. Hva er forholdet mellom dem? # De svarer på ulike spørsmål og kan begge være riktige # Den ene må være løgn når den andre er sann|Forskeren har rett, og kvinnen tar feil|Begge er normative og kan ikke brukes # Kvinnen forteller hva fasten betyr for henne. Forskeren forklarer hva den gjør i fellesskapet. # Hva vil hver av dem finne ut eller fortelle? # per_to
34 # Hvorfor er setningen «Islam sier at kvinner skal gå med hijab» faglig svak? # Religioner taler ikke med én stemme # Hijab har ingen ting med islam å gjøre|Setningen er for kort til å være riktig|Den er skrevet av en som ikke er muslim # Bedre: «Mange muslimer mener at …, mens andre tolker versene slik at …»
4 # En religionsforsker er selv kristen. Hva er den beste vurderingen? # Metoden og kildene avgjør om forskningen er god # Hun kan ikke forske på religion på en redelig måte|Hun kan bare skrive sant om kristendommen|Hun trenger ikke å gjøre rede for ståstedet sitt # Alle har et ståsted, også ateister. Åpenhet, etterprøvbarhet og kildebruk er det som teller.
4 # Hva er faren ved å bruke bare utenfraperspektivet? # Vi forklarer troen uten å forstå hva den betyr for folk # Vi blir enige i alt det de troende sier|Vi kan ikke lenger sammenligne to religioner|Vi får vite for mye om følelsene deres # «Bønn er bare stressmestring» kan være en forklaring, men den overser det som er viktigst for den som ber.
4 # Hva er faren ved å bruke bare innenfraperspektivet? # Vi kan overse makt, historie og uenighet innenfor gruppen # Vi kan ikke gjengi hva noen faktisk har sagt|Vi får aldri vite hva høytidene heter|Vi blir nødt til å avvise alle tekstene # Den som forteller, ser ikke alltid eller vil ikke alltid fortelle om konflikter, historie og interesser.
45 # Hvordan bør du omtale en sak der medlemmene er uenige om hva religionen krever? # Vise flere stemmer og hvem som mener hva # Velge den strengeste tolkningen, for den er mest ekte|Velge tolkningen flest ikke-troende liker best|Unngå emnet fordi det er omstridt # Det strengeste er ikke nødvendigvis det mest opprinnelige. Uenighet er en del av religionen.
5 # En lærer ber klassen «leke» en dåp for å forstå kristendommen. Hvilken innvending er mest relevant? # Å utføre et hellig ritual på lek kan krenke noen # Dåpen er for vanskelig å forstå for elever|Man kan ikke lære noe av å se på bilder|Ritualer må alltid holdes hemmelige # Observasjon og samtale gir innsikt uten at noen må delta i en religiøs handling. Det er også grunnen til at elever kan få fritak fra slike aktiviteter.
5 # Du skal undersøke hvorfor unge velger konfirmasjon. Hvilken plan gir både innenfra- og utenfraperspektiv? # Intervjue konfirmanter og se på statistikk over tid # Lese bare hva kirken skriver i brosjyrene|Spørre en venn og gå ut fra at alle tenker slik|Regne ut hva festene koster i snitt # Intervjuene får fram begrunnelsene. Statistikken viser mønstre som den enkelte ikke ser.`,
  P: `1 # «Muslimer tror at Koranen er Guds ord» er en nøytral setning. # «Koranen er Guds ord» er en nøytral setning.
1 # Innenfraperspektivet bruker de troendes egen forståelse. # Innenfraperspektivet er forskerens teori om religionen.
2 # Det finnes stor variasjon innenfor hver religion. # Alle som tilhører samme religion, tror og gjør det samme.
2 # En deskriptiv setning beskriver. # En deskriptiv setning sier hva som er rett og galt.
3 # Man kan forstå et syn uten å være enig i det. # Å forstå et syn er det samme som å støtte det.
3 # Forskere kan være både religiøse og ikke-religiøse. # Bare ikke-religiøse kan forske på religion.
4 # Den strengeste tolkningen er ikke nødvendigvis den eldste. # Den strengeste tolkningen er alltid den mest opprinnelige.
5 # Forskerens eget ståsted bør gjøres kjent. # Forskere har ikke noe ståsted når de arbeider.`,
  Y: `234 # Å gjengi troen med de troendes egne ord er et [innenfraperspektiv|utenfraperspektiv|normativt perspektiv]. Å forklare den med fagbegreper er et [utenfraperspektiv|innenfraperspektiv|religiøst perspektiv]. Faget tar ikke stilling til om troen er [sann|gammel|vanlig]. # Et godt svar bruker begge perspektivene og sier fra når det skifter.`,
  S: [
    { g: "1234", sp: "Er setningen sett innenfra eller utenfra?", k: ["Innenfra", "Utenfra"], t: `0 # «I nattverden møter jeg Jesus.»
0 # «Når jeg gir gaver til Ganesha, rydder han hindringene bort.»
0 # «Sabbaten er Guds gave til oss.»
0 # «Meditasjonen fører meg nærmere oppvåkningen.»
0 # «Vi samles for å takke Gud for året som har gått.»
1 # «Ritualet markerer overgangen fra barn til voksen.»
1 # «Pilegrimsreisen styrker gruppens identitet.»
1 # «Matreglene trekker en grense mellom oss og de andre.»
1 # «Fortellingen gir makthaverne legitimitet.»
1 # «Høytiden skaper bånd mellom generasjonene.»` },
    { g: "2345", sp: "Beskriver setningen (deskriptiv), eller vurderer den (normativ)?", k: ["Deskriptiv", "Normativ"], t: `0 # Den norske kirke har hatt kvinnelige prester siden 1961.
0 # Mange jøder tenner lys fredag kveld.
0 # Katolikker og protestanter er uenige om pavens rolle.
0 # Noen hinduer er vegetarianere, andre ikke.
1 # Kirken bør vie alle som ønsker det.
1 # Det er respektløst å gå inn i et tempel med sko på.
1 # Ingen burde få kritisere hellige bøker.
1 # Religion hører ikke hjemme i skolen.
1 # Trossamfunn må bli mer demokratiske.` }
  ],
  M: `345 # Trykk på setningene som ikke er faglig nøytrale. # Jødedommen har flere retninger.|*De ortodokse er de eneste som tar troen på alvor.|I noen synagoger sitter kvinner og menn hver for seg.|*Dette er en gammeldags skikk som snart vil forsvinne.|Medlemmene begrunner skikken på ulike måter. # Den første dømmer om hvem som er ekte troende. Den andre er en spådom og en vurdering forkledd som et faktum.`,
  L: [
    { g: "345", tittel: "To rapporter fra samme gudstjeneste", tekst: `**Elev A:** Det var mye rart. Folk slo korsets tegn hele tiden og kysset bilder på veggen. Presten gikk fram og tilbake bak en slags vegg. De sto oppreist i nesten to timer, så de må være veldig strenge. Slik er ortodokse kristne.

**Elev B:** Vi besøkte en ortodoks menighet i Oslo en søndag. Mange tente lys og kysset ikonene. En kvinne fortalte at hun ikke ber *til* bildet, men til den som er avbildet. De fleste sto, og eldre satt på benker langs veggen. Et ritual med lys, røkelse og sang ser ut til å engasjere hele kroppen. Jeg vet ikke om det er slik i alle ortodokse kirker.`, q: `Hva er hovedforskjellen på de to tekstene? # B skiller mellom observasjon, andres forklaring og egen tolkning # A bruker flere fagbegreper enn B gjør|B er selv ortodoks, mens A ikke er det|A har vært i kirken lenger enn B # B er tydelig på hva som er observasjon, hva som er innenfraperspektiv, og hva som er egen tolkning.
Hvilken feil gjør A i den siste setningen? # Generaliserer fra ett besøk # Bruker et innenfraperspektiv|Skriver at menigheten ligger i Oslo|Gjengir hva en kvinne har sagt # «Slik er ortodokse kristne» slutter fra én gudstjeneste til en hel tradisjon.
Hvilken setning hos B er et innenfraperspektiv? # At kvinnen ikke ber til bildet # At eldre satt på benker langs veggen|At ritualet ser ut til å engasjere hele kroppen|At besøket var en søndag # Her gjengir B hvordan en troende selv forklarer handlingen.
Hvorfor er «de må være veldig strenge» en svak slutning hos A? # Å stå kan ha andre grunner # De som var der, satt hele tiden|Ortodokse kristne har ingen regler|Man kan ikke observere om folk står # A fyller inn en grunn uten å spørre. For mange ortodokse er det å stå et uttrykk for respekt og glede.` }
  ]
});

/* ============================== KILDER ============================== */
FIG.k_ssb = () => F.soyler([["Kristne", 391], ["Islam", 202], ["Livssyn", 159], ["Buddhisme", 23], ["Hinduisme", 15]], { enhet: "tusen medlemmer", over: true, b: 420 });
FIG.k_isspr = () => F.tabell([["Svar", "1991", "2018"], ["Vet at Gud finnes", "20 %", "13 %"], ["Tror, men tviler", "25 %", "16 %"], ["Tror ikke på Gud", "10 %", "26 %"], ["Kan ikke vite det", "12 %", "19 %"]]);
FIG.k_misjon = () => kilde("Finnerne dyrker avguder på fjellet og spør trommen til råds. De er i djevelens vold og må reddes ut av mørket.", "Fra en innberetning", TENKT + "misjonær i nord, tidlig på 1700-tallet. «Finner» betyr her samer");
FIG.k_brosjyre = () => kilde("Hos oss er alle velkomne! Vi er et varmt og åpent fellesskap med noe for alle aldre.", "nett", TENKT + "nettsiden til en menighet", "2026");
FIG.k_ki = () => F.chat([["Eleven", "Hva mener buddhister om dødsstraff? Gi meg en kilde."], ["KI", "Alle buddhister er imot dødsstraff. Se Hansen (2019): Buddhist Law Today, side 42."]]);
rel({
  id: "re-kilder", navn: "Kilder til tro", ikon: "🔎", om: "Hellige tekster, intervjuer, tall og nett: Hva kan kilden fortelle, og hva kan den ikke?",
  forklar: () => [
    { t: "Vil du vite hva hinduer tror, kan du lese Bhagavadgita, spørre naboen, besøke et tempel eller se på statistikk. Kildene svarer på **hvert sitt spørsmål**. En kilde er ikke god eller dårlig i seg selv. Den er god *til noe*.", f: F.bilde("helligeboker", { utforsk: true, maks: 440 }) },
    { t: "**Primærkilder** kommer fra tradisjonen eller menneskene selv: hellige tekster, bønner, bygninger, intervjuer. **Sekundærkilder** er framstillinger *om* dem: lærebøker, leksikon og forskning. En hellig tekst sier hva som er skrevet, ikke hva folk gjør i dag.", f: spalter([["Hellig tekst", "bla", ["viser idealer og fortellinger", "viser ikke dagens praksis"]], ["Intervju", "gronn", ["viser én persons tanker", "kan ikke generaliseres"]], ["Statistikk", "oransje", ["viser omfang og utvikling", "viser ikke hva troen betyr"]], ["Observasjon", "lilla", ["viser hva folk gjør", "viser ikke hvorfor"]]]) },
    { t: "Vær nøye med **hva tallene måler**. Statistisk sentralbyrå teller *registrerte medlemmer*. I 2026 var 800 697 personer medlem av et tros- eller livssynssamfunn utenfor Den norske kirke. Tallene sier ikke hvor mange som tror, og mange med muslimsk eller buddhistisk bakgrunn er ikke registrert noe sted.", f: FIG.k_ssb() },
    { t: "Spørreundersøkelser måler noe annet: **hva folk svarer**. I 1991 svarte 10 prosent i Norge at de ikke tror på Gud. I 2018 var det 26 prosent. Samtidig var rundt sju av ti medlem av Den norske kirke. Medlemskap, tro og praksis er tre ulike ting.", f: FIG.k_isspr() },
    { t: "Mye av det vi vet om eldre samisk religion, er skrevet av **misjonærer** som ville utrydde den. Slike kilder kan ikke bare kastes: De navngir steder, guder og gjenstander. Men de må leses mot avsenderens formål. Skjevheten som formålet gir, kalles **tendens**.", f: FIG.k_misjon() },
    { t: "**To måter å undersøke på:** Kvalitativ metode går i dybden, kvantitativ metode teller. De som er med, kalles **utvalget**. Spør også om **begrepsvaliditet**: Måler undersøkelsen det den sier at den måler? «Medlem» er for eksempel et dårlig mål på «troende».", f: spalter([["Kvalitativ metode", "gronn", ["få personer, i dybden", "intervju", "feltarbeid: å være til stede over tid"]], ["Kvantitativ metode", "oransje", ["mange personer, i bredden", "spørreundersøkelse", "register og statistikk"]]]) },
    { t: "**Verktøykassen:** Hvem står bak? Når og hvorfor er det laget? Hvem er det laget for? Snakker kilden innenfra eller utenfra? Er den **representativ**, altså typisk for gruppen? Hva sier andre kilder?", f: F.flyt(["Hvem har laget kilden, og hvorfor?", "Innenfra eller utenfra?", "Gjelder det én, noen eller mange?", "Stemmer det med andre kilder?", "Hva kan jeg bruke den til?"]) },
    { t: "**Pass på:** Kunstig intelligens skriver flytende, men kan finne på både påstander og kilder. En kilde du ikke har åpnet, har du ikke brukt. Til muntlig teller det mer å si «denne kilden kan vise …, men ikke …» enn å ramse opp mange." }
  ],
  B: `1 # primærkilde # kilde som kommer direkte fra tradisjonen eller menneskene selv # primærkilden|primærkilder
1 # sekundærkilde # framstilling som bygger på andre kilder # sekundærkilden|sekundærkilder
2 # representativ # typisk for den gruppen den skal si noe om # representativt|representativitet
2 # tendens # skjevhet som kommer av hvem som har laget kilden, og hvorfor # tendensen
2 # observasjon # å se og notere hva folk gjør # observasjonen
3 # kvalitativ metode # å gå i dybden med få personer, for eksempel i intervjuer # kvalitativ|kvalitative metoder
3 # kvantitativ metode # å telle og måle, for eksempel i spørreundersøkelser # kvantitativ|kvantitative metoder
3 # utvalg # de personene som faktisk er med i en undersøkelse # utvalget
4 # feltarbeid # å være til stede i et miljø over tid for å forstå det # feltarbeidet
4 # begrepsvaliditet # om vi faktisk måler det vi sier at vi måler # validitet`,
  Q: `1 # Hva er en primærkilde til kristen gudstjeneste? # Et opptak av en gudstjeneste # En lærebok om verdensreligioner|En leksikonartikkel om kirkeåret|En filmanmeldelse i en avis # Opptaket viser selve handlingen. De andre er framstillinger laget av noen som skriver om noe.
1 # Hva kan et intervju med én sikh fortelle deg? # Hva troen betyr for den personen # Hva alle sikher i verden mener|Hvor mange sikher det finnes i Norge|Hva som er den eneste riktige læren # Ett intervju gir dybde, men ikke bredde.
1 # Hva teller Statistisk sentralbyrå når de oppgir tall for trossamfunn? # Registrerte medlemmer # Hvor mange som ber hver dag|Alle som har foreldre fra et land med religionen|Hvor sterkt folk tror # Trossamfunnene må føre opp medlemmene sine for å få tilskudd. Det er disse tallene SSB bruker.
1 # Hvorfor bør du se hvem som står bak en nettside om en religion? # Avsenderen har ofte et formål # Bare kirker har lov til å skrive om tro|Nettsider kan ikke brukes i faget|Avsenderen bestemmer om religionen er sann # Et trossamfunn, en motstander og et leksikon velger ut ulike ting.
2 # Les teksten fra menighetens nettside. Hva er den best egnet som kilde til? # Hvordan menigheten vil framstå # Hvor mange som går dit hver uke|Om alle faktisk føler seg velkomne|Hva naboene mener om menigheten # Teksten er skrevet for å invitere. Den viser selvbildet, ikke nødvendigvis erfaringen til alle. # Hva er formålet med teksten? # k_brosjyre
2 # Se på diagrammet over medlemmer utenfor Den norske kirke i 2026 (SSB). Hva kan du slutte? # Kristne samfunn er samlet størst # Flest i Norge er muslimer|Buddhister ber sjeldnere enn hinduer|Det finnes 391 kristne i Norge # Tallene er i tusen, og Den norske kirke med rundt 3,4 millioner medlemmer er ikke med. Diagrammet sier ingenting om hvor ofte folk ber. # Les hva aksen viser. # k_ssb
2 # Hva viser tabellen fra SSB om utviklingen fra 1991 til 2018? # Flere svarer at de ikke tror på Gud # Alle har meldt seg ut av kirken|Halvparten er sikre på at Gud finnes|Andelen som tviler, har økt # Fra 10 til 26 prosent. Andelen som «tror, men tviler», gikk ned fra 25 til 16 prosent. # Sammenlign de to kolonnene. # k_isspr
2 # Hvilken metode passer best for å finne ut *hvorfor* noen konverterer? # Dybdeintervjuer # Å telle medlemmer hvert år|Å lese vedtektene til trossamfunnet|Å lese grunnloven # Spørsmål om grunner og mening krever at folk får fortelle. Tall kan vise hvor mange, ikke hvorfor.
2 # Hvilken metode passer best for å finne ut *hvor mange* unge som går til gudstjeneste? # En spørreundersøkelse med stort utvalg # Et intervju med en prest|Å lese salmeboka|Et besøk på julaften # Omfang krever tall fra mange. Et besøk på julaften ville gitt et svært skjevt bilde.
3 # Les innberetningen. Hvordan bør en historiker bruke den? # Som kilde til misjonærens syn, og med varsomhet til samisk praksis # Som en nøytral beskrivelse av samisk religion|Ikke i det hele tatt, fordi den er partisk|Som bevis på at samene ble tvunget til å slå på tromme # Kilden røper at tromme og hellige steder ble brukt, men ordvalget viser et mål om å omvende. # Hvem skrev den, og hva ville han oppnå? # k_misjon
3 # 60,9 prosent av befolkningen var medlem av Den norske kirke i 2025 (SSB). Hva kan du *ikke* slutte av det? # At 60,9 prosent tror på Gud # At de fleste i Norge er medlem|At kirken er det største trossamfunnet|At nesten fire av ti ikke er medlem # Folk kan være medlem på grunn av tradisjon, familie eller høytider uten å tro, og tro uten å være medlem.
3 # Hvorfor kan tallet på registrerte buddhister være lavere enn tallet på dem som regner seg som buddhister? # Mange er ikke innmeldt i et samfunn # SSB teller ikke buddhister|Buddhister har ikke lov til å registrere seg|Buddhister må være munker for å telle # Formelt medlemskap er ikke like viktig i alle tradisjoner.
3 # Hva er problemet med KI-svaret i samtalen? # Påstanden er for absolutt, og kilden må sjekkes # Buddhister kan ikke ha en mening om dødsstraff|Svaret er for kort til å være riktig|Buddhismen har ingen regler om liv og død # «Alle» er nesten alltid feil om en religion, og KI kan finne på titler og sidetall. Søk opp boka før du bruker den. # Se etter ordet «alle», og tenk over hvordan du kan kontrollere kilden. # k_ki
3 # En ateistisk organisasjon har laget en film om vold i religionens navn. Hvordan kan den brukes? # Som kilde til kritikken, sammen med andre kilder # Som en full oversikt over hva religion er|Ikke i det hele tatt, for den er vinklet|Som bevis på at troende er mer voldelige # En vinklet kilde kan være nyttig når du sier hvem som står bak, og lar andre komme til orde.
4 # En nettavis skriver: «Hver tredje nordmann tror på engler.» Hva bør du spørre om først? # Hvordan spørsmålet var stilt, og hvem som svarte # Om engler finnes i virkeligheten|Om journalisten selv er kristen|Hvordan engler blir framstilt i kunsten # Formuleringen og utvalget avgjør hva tallet betyr. «Tror du på noe slikt som engler?» gir andre svar enn «Vet du at engler finnes?»
4 # Hvorfor er Koranen alene en for smal kilde til hvordan muslimer i Norge lever? # Tekster tolkes, og praksis varierer # Koranen er skrevet for lenge siden og leses ikke lenger|Muslimer i Norge leser bare oversettelser|Koranen handler ikke om hvordan man bør leve # Mellom teksten og hverdagen ligger tolkning, tradisjon, familie, land og egne valg. Supplér med intervjuer og forskning.
4 # Du vil sammenligne kristne og muslimer i en klasse på 25. Fire er muslimer. Hva er det største problemet hvis du lager prosenttall? # Utvalget er for lite til å si noe om grupper # Prosent kan ikke brukes om tro|Klassen har for mange kristne til å være norsk|Muslimer svarer alltid likt # Én person tilsvarer 25 prosent av de muslimske elevene. Tilfeldigheter får altfor stor plass.
4 # To kilder om samme trossamfunn motsier hverandre: en avhopper og en leder. Hva er best? # Bruke begge og forklare hvor de snakker fra # Stole på lederen, som kjenner læren best|Stole på avhopperen, som ikke har noe å skjule|Forkaste begge, siden de er uenige # Begge har erfaring og interesser. Uenigheten er i seg selv viktig kunnskap.
45 # SSB skriver at medlemstallet i trossamfunn utenfor Den norske kirke økte med 25 390 fra 2025 til 2026. Hva kan være en forklaring du må undersøke, ikke bare anta? # At flere er blitt mer religiøse # At flere er registrert som medlemmer|At tallet gjelder samfunn utenfor kirken|At livssynssamfunn også er regnet med # Økningen kan skyldes innvandring, bedre registrering, innmeldinger til livssynssamfunn eller økt tro. Tallet alene avgjør det ikke.
5 # Hvilken kombinasjon gir det beste grunnlaget for å drøfte «Blir norske 18-åringer mer religiøse»? # Undersøkelser over flere år og intervjuer # Et intervju med en ung influenser|Medlemstall for alle aldre samlet|En debatt med mange kommentarer på nett # Du trenger tall om akkurat aldersgruppen over tid, og intervjuer for å forstå hva de legger i «religiøs».
5 # Du skal si noe om nattverden i Den norske kirke. Hvilken kilde er *normativ*? # Kirkens egen lærebok om hva nattverden er # En opptelling av hvor mange som deltar|En observasjon fra en søndag i mai|Et intervju om hvorfor noen lar være # Læreboka sier hvordan nattverden skal forstås. De andre sier noe om hvordan den faktisk brukes.
5 # Hva er den sterkeste grunnen til å oppgi hva en kilde *ikke* kan vise? # Det hindrer at vi trekker for store slutninger # Det gjør teksten lenger|Det viser at kilden ikke er til å stole på|Det er et krav bare når kilden er hellig # Å avgrense er et tegn på faglig styrke, ikke svakhet.`,
  P: `1 # En hellig tekst er en primærkilde. # En hellig tekst er en sekundærkilde til den samme religionen.
1 # Medlemskap og tro er ikke det samme. # Alle som er medlem av et trossamfunn, tror på det samme.
2 # Intervjuer kan gi innsikt i hva troen betyr for noen. # Intervjuer kan vise hvor mange som tror i hele landet.
2 # En partisk kilde kan være nyttig når vi vet hvem som står bak. # En partisk kilde kan ikke brukes til noe som helst.
3 # Måten et spørsmål er stilt på, påvirker svarene. # Folk svarer det samme uansett hvordan spørsmålet er stilt.
3 # Statistikk viser mønstre, men sjelden grunner. # Statistikk forklarer hvorfor den enkelte tror.
4 # Misjonærers tekster må leses mot formålet deres. # Misjonærers tekster er nøytrale fordi de var til stede.
5 # Uenighet mellom kilder kan være et funn i seg selv. # Uenighet mellom kilder betyr at begge må forkastes.`,
  A: `234 # Koble spørsmålet til kilden som passer best. # Hva lærer kirken offisielt om dåpen? = Kirkens trosbekjennelse og liturgi|Hvor mange er medlem av Den norske kirke? = Statistisk sentralbyrå|Hva føler en ungdom under ramadan? = Et intervju|Hva gjør folk under en puja? = Observasjon i et tempel|Hvordan ble samisk religion omtalt på 1700-tallet? = Innberetninger fra misjonærer|Hva har forskere funnet ut om konvertering? = Fagartikler`,
  S: [
    { g: "1234", sp: "Primær- eller sekundærkilde til jødedommen?", sp1: "Primær- eller sekundærkilde?", k: ["Primærkilde", "Sekundærkilde"], t: `0 # Toraen
0 # Et intervju med en rabbiner om troen hans
0 # En sedertallerken som er i bruk
0 # En dagbok skrevet av en jødisk jente
0 # Bønnene som leses i synagogen
1 # En lærebok i religion og etikk
1 # En leksikonartikkel om sabbaten
1 # En dokumentar om synagoger i Europa
1 # En oppgave skrevet av en student om jødiske høytider` },
    { g: "345", sp: "Kvalitativ eller kvantitativ metode?", k: ["Kvalitativ", "Kvantitativ"], t: `0 # Tre timers samtale med to konvertitter # Få personer, mye dybde
0 # Et halvt år som deltakende observatør i en moské # Feltarbeid gir dybde
0 # Gruppeintervju med fem konfirmanter # Få personer, og de forklarer selv
0 # Å lese dagbøkene til en nonne # Én person i dybden
1 # Telefonundersøkelse med 1500 svar # Mange svar som kan telles
1 # Medlemstall fra SSB for ti år # Tall over tid
1 # Å telle hvor mange dåp som ble holdt i 2025 # Opptelling
1 # Skjema der 900 elever krysser av for hvor ofte de ber # Faste svar som kan telles` }
  ],
  M: `45 # En elev konkluderer etter å ha intervjuet to hinduer i Oslo. Trykk på slutningene som går for langt. # Begge sa at de feirer diwali hjemme.|*Hinduer i Norge feirer alltid diwali hjemme.|Den ene var vegetarianer, den andre ikke.|*Derfor er omtrent halvparten av alle hinduer vegetarianere.|Begge syntes det var fint å bli spurt. # To personer kan vise at variasjon finnes, men ikke hvor vanlig noe er.`,
  R: `234 # Sett arbeidet med en undersøkelse i en god rekkefølge. # Lag en problemstilling|Velg kilder og metode som passer|Samle inn svar og tekster|Vurder hvor sikre kildene er|Skriv en konklusjon med forbehold # Problemstillingen styrer valget av metode. Kildene vurderes før du konkluderer.`
});

/* ============================== HELLIGE TEKSTER OG TOLKNING ============================== */
FIG.t_genesis = () => toKilder(kilde("Gud skapte verden på seks døgn. Teksten sier det rett ut.", "intervju", TENKT + "leser 1"), kilde("Teksten er et dikt om at verden er god og villet. Den er ikke en naturfagbok.", "intervju", TENKT + "leser 2"));
FIG.t_lag = () => F.flyt(["Teksten", "Tradisjonen: hvordan har den vært lest før?", "Situasjonen til den som leser", "Tolkningen: Hva betyr det for oss?"], { farger: ["bla", "lilla", "oransje", "gronn"] });
FIG.t_boker = () => F.bilde("helligeboker", { navn: true, maks: 460 });
rel({
  id: "re-tolkning", navn: "Hellige tekster og tolkning", ikon: "📜", om: "Hvorfor samme vers kan føre til helt ulike liv, og hvem som får bestemme.",
  forklar: () => [
    { t: "To mennesker leser den samme siden i den samme boka og er dypt uenige. Slik er det i alle religioner med hellige tekster. Tekster taler ikke av seg selv. De må **tolkes**, og læren om tolkning heter **hermeneutikk**.", f: FIG.t_genesis() },
    { t: "Først må noen avgjøre *hvilke* tekster som teller. En fastlagt samling hellige skrifter kalles en **kanon**. Den jødiske, den katolske og den protestantiske Bibelen har for eksempel ikke nøyaktig de samme bøkene.", f: F.bilde("helligeboker", { utforsk: { bibelen: ["Bibelen", "Kristen kanon: Det gamle og Det nye testamentet. Katolske og ortodokse bibler har flere bøker i Det gamle testamentet enn de protestantiske."], koranen: ["Koranen", "114 kapitler (surer). Regnes av muslimer som Guds ord på arabisk. En oversettelse regnes gjerne som en tolkning."], toraen: ["Toraen", "De fem Mosebøkene, første del av den jødiske bibelen, Tanakh. Tolkningen fortsetter i Talmud."], vedaene: ["Vedaene", "Hinduismens eldste tekster. De regnes som «det som er hørt» (shruti). Eposene hører til «det som er husket» (smriti)."], tripitaka: ["Tripitaka", "«De tre kurvene»: klosterregler, Buddhas taler og filosofisk utdyping. Theravada bygger på utgaven på pali. Mahayana har mange flere tekster."], guru: ["Guru Granth Sahib", "Sikhenes hellige bok, som siden 1708 regnes som den levende guruen."] } }) },
    { t: "Så kommer lesemåten. En **bokstavelig** lesning tar ordene slik de står. En **symbolsk** lesning ser etter en dypere mening. En **historisk-kritisk** lesning spør hvem som skrev, når, for hvem og på hvilken måte. De fleste troende veksler mellom flere.", f: spalter([["Bokstavelig", "rod", ["Hva står det?"]], ["Symbolsk", "lilla", ["Hva er det bilde på?"]], ["Historisk-kritisk", "bla", ["Hvordan ble teksten til?"]], ["Kontekstuell", "gronn", ["Hva sier prinsippet i vår tid?"]]], { pause: .15 }) },
    { t: "**Hvem har myndighet til å tolke?** I den katolske kirken er tradisjonen og læreembetet viktige ved siden av Bibelen. Luther la vekt på *Skriften alene*. I jødedommen er selve diskusjonen hellig: Talmud tar vare på rabbinere som er uenige.", f: FIG.t_lag() },
    { t: "I islam er Koranen den øverste kilden. Koranforklaring heter **tafsir**. **Hadith** er overleveringer om hva Muhammed sa og gjorde, og lærde vurderer dem blant annet etter kjeden av fortellere. Selvstendig rettslig tolkning kalles **ijtihad**. Hvor fritt den kan brukes, er muslimer uenige om." },
    { t: "Også hinduer og buddhister tolker. Gandhi leste krigen i Bhagavadgita som et bilde på kampen i menneskets indre, mens andre har lest den som en plikt til å kjempe. I mahayana regnes nye sutraer som Buddhas ord. I theravada gjør man ikke det." },
    { t: "**Fundamentalisme** er å holde fast ved en grunnleggende lære som ufeilbarlig og avvise moderne tolkninger. Ordet kom fra protestanter i USA tidlig på 1900-tallet og brukes nå om flere religioner. Vær varsom: Det blir ofte brukt som skjellsord, og en streng livsstil er ikke det samme som fundamentalisme." },
    { t: "**Feministisk tolkning** finnes i alle de store religionene. Mange viser til at tekstene er lest av menn i århundrer, og leter fram glemte kvinner og andre lesemåter. Motstandere svarer at meningen ligger fast. **Til muntlig:** Spør alltid *hvem tolker, med hvilken metode, og med hvilken myndighet?*" }
  ],
  B: `1 # tolkning # å finne ut hva en tekst betyr # tolkningen|fortolkning
2 # kanon # fastlagt samling av hellige skrifter # kanonen
2 # hermeneutikk # læren om å tolke tekster # hermeneutikken
2 # bokstavelig lesning # å forstå teksten ordrett slik den står # =
3 # historisk-kritisk metode # å undersøke når, hvordan og hvorfor en tekst ble til # historisk-kritisk|den historisk-kritiske metoden
3 # hadith # overlevering om hva Muhammed sa eller gjorde # hadithen|hadither|hadithene
3 # Talmud # samling av jødiske lovdrøftinger og fortellinger # Talmuden
3 # tafsir # forklaring og tolkning av Koranen # =
4 # ijtihad # selvstendig rettslig tolkning i islam # =
4 # fundamentalisme # å holde fast ved en grunnleggende lære som ufeilbarlig og avvise moderne tolkninger # fundamentalismen
4 # sola scriptura # prinsippet om at Skriften alene er øverste kilde til læren # skriften alene`,
  Q: `1 # Hva er en kanon? # En fastlagt samling hellige skrifter # En bønn som leses høyt i kor|En leder som avgjør hva teksten betyr|En kirke bygd til minne om en helgen # Kanon betyr opprinnelig rettesnor eller målestokk.
1 # Hva kjennetegner en bokstavelig lesning? # Teksten forstås ordrett # Teksten leses som et bilde på noe annet ~ Det er en symbolsk lesning.|Teksten vurderes ut fra når den ble skrevet|Teksten avvises som usann # Seks dager betyr da seks døgn.
1 # Les de to svarene om skapelsen. Hva er de uenige om? # Hvordan teksten skal leses # Om teksten står i Bibelen|Hvilket språk teksten ble skrevet på|Hvem som skrev den ned først # Leser 1 leser bokstavelig, leser 2 symbolsk. Begge kan være kristne eller jøder. #  # t_genesis
1 # Hva heter de fem Mosebøkene på hebraisk? # Tora # Talmud ~ Talmud er en samling av senere drøftinger.|Koran|Veda # Toraen er den første og viktigste delen av den jødiske bibelen.
2 # Hva er en hadith? # En overlevering om hva Muhammed sa og gjorde # Et kapittel i Koranen ~ Det heter en sure.|En lov vedtatt av kalifen i Bagdad|En bønn som leses fem ganger om dagen # Hadithene er samlet og vurdert av lærde og er en viktig kilde ved siden av Koranen.
2 # Hva spør den historisk-kritiske metoden om? # Når, hvordan og hvorfor teksten ble til # Om Gud har skrevet teksten med egen hånd|Hvilke vers som er vakrest å lese høyt|Hva teksten betyr for meg personlig i dag # Metoden bruker språk, historie og sammenligning av håndskrifter, slik man gjør med andre gamle tekster.
2 # Hva la Luther vekt på med prinsippet «Skriften alene»? # Bibelen står over kirkelig tradisjon # Bare prester skal få lese i Bibelen|Bibelen skal bare finnes på latin|Alle andre bøker skal forbys # Han mente at paver og kirkemøter kunne ta feil. Derfor ble det viktig at folk kunne lese på sitt eget språk.
2 # Hvordan er Talmud bygd opp? # Som en samtale der flere syn får stå # Som en fortelling om skapelsen og syndfloden|Som en liste med bønner for hver dag|Som et brev fra Moses til folket # Også syn som tapte, er tatt med. Uenighet regnes som en del av tradisjonen.
3 # Hvorfor regnes oversettelser av Koranen gjerne som tolkninger? # Åpenbaringen er gitt på arabisk # Oversetterne har alltid lagt til egne kapitler|Oversettelser er forbudt i islam|Koranen er skrevet på et språk ingen lenger forstår # Alle oversettelser innebærer valg. For muslimer er dessuten selve ordlyden på arabisk Guds ord.
3 # Hva er ijtihad? # Selvstendig rettslig tolkning # Den femte av islams søyler|Pilegrimsreisen utenom hajj-måneden|En skole for koranlesning # Noen mener at rommet for ijtihad er stort i vår tid. Andre vil holde seg til det lovskolene har kommet fram til.
3 # Hvorfor har den katolske og den protestantiske Bibelen ulikt innhold? # De regner ulike skrifter med i Det gamle testamentet # De bruker ulike evangelier|Protestantene har fjernet Paulus' brev|Den katolske mangler Det nye testamentet # De ekstra bøkene, blant annet Tobit og Makkabeerbøkene, kalles deuterokanoniske av katolikker og apokryfe av mange protestanter.
3 # Hvordan leste Gandhi krigen i Bhagavadgita? # Som et bilde på en indre kamp # Som en historisk rapport om et slag|Som et forbud mot å lese hellige bøker|Som en befaling om å gripe til våpen # Han fant støtte for ikke-vold i en tekst der helten rådes til å kjempe. Det viser hvor mye lesemåten betyr.
3 # Hva mener vi med *fundamentalisme* i faglig forstand? # Å avvise moderne tolkninger av en grunnleggende lære # Å være villig til å bruke vold ~ Det er ikke det samme. De fleste fundamentalister er ikke voldelige.|Å tro på mer enn én hellig tekst|Å være opptatt av historien til religionen # Ordet kommer fra amerikansk protestantisme tidlig på 1900-tallet og brukes i dag om strømninger i flere religioner.
4 # Paulus skriver at kvinner skal tie i forsamlingen. En prest mener at dette ikke gjelder i dag. Hvilken begrunnelse er *kontekstuell*? # Rådet var gitt til en bestemt menighet i en bestemt tid # Bibelen er ikke viktig for kristne lenger|Paulus har ikke skrevet noen brev|Paulus var ikke en av de tolv disiplene # En kontekstuell lesning leter etter prinsippet og spør hva det betyr under nye forhold. Andre kristne mener at påbudet fortsatt står.
4 # Hvorfor er det upresist å si at «Koranen sier» noe om en omstridt sak? # Vers leses i sammenheng og tolkes ulikt # Koranen inneholder ingen regler|Ingen vet hva som står i Koranen|Koranen forandrer seg fra år til år # Lærde og vanlige muslimer kan være uenige om hva et vers betyr, hvem det gjaldt, og hvordan det forholder seg til andre vers.
4 # Hva er det typiske argumentet fra feministisk teologi? # Tolkningene er preget av at menn har tolket # Alle hellige tekster bør brennes|Bare kvinner kan forstå hellige tekster|Tekstene handler ikke om mennesker # Feministiske teologer arbeider ofte innenfor egen tradisjon og leter etter andre lesemåter og glemte stemmer.
4 # Hvilken påstand ville en fundamentalist og en liberal teolog trolig vært enige om? # Teksten er viktig for hvordan vi skal leve # Teksten må leses i lys av moderne vitenskap|Teksten er uten feil i alle detaljer|Teksten er bare menneskers verk # Uenigheten gjelder hvordan teksten skal leses, ikke om den har betydning.
45 # «De som leser bokstavelig, tolker ikke. De bare leser.» Hva er den beste innvendingen? # Å velge bokstavelig lesning er også et tolkningsvalg # Ingen leser noen gang noe bokstavelig|Bokstavelig lesning er ulovlig i de fleste kirker|Bare forskere kan tolke # Leseren avgjør hvilke vers som er ordrette bud, hvilke som er bilder, og hvilke som veier tyngst.
5 # En tekst støtter både slaveri og befrielse, etter hvilke vers man velger. Hva viser det? # Leserens valg og situasjon preger tolkningen # Teksten er uten betydning for historien|Alle tolkninger er like godt begrunnet|Bare den eldste tolkningen kan være riktig # Både slaveeiere og slaver i USA brukte Bibelen. Det betyr ikke at alle lesninger er like gode: De kan vurderes etter sammenheng, metode og følger.
5 # Hvilket spørsmål avslører best hvem som har *makt* over tolkningen? # Hvem får undervise og avgjøre tvister? # Hvor mange sider har boka?|Hvor gammel er boka?|Når på dagen leses det høyt? # Utdanning, kjønn og embete har ofte avgjort hvem som får tolke med autoritet.`,
  P: `1 # Samme tekst kan tolkes på flere måter. # En hellig tekst har bare én mulig tolkning i alle land.
1 # Koranen er delt inn i surer. # Koranen er delt inn i evangelier.
2 # Talmud tar vare på uenighet mellom rabbinere. # Talmud inneholder bare det alle rabbinere var enige om.
2 # Historisk-kritisk metode brukes også av troende forskere. # Historisk-kritisk metode brukes bare av motstandere av religion.
3 # Fundamentalisme finnes i flere religioner. # Fundamentalisme finnes bare i én religion.
3 # Hinduismen har mange hellige tekster og ingen felles kanon for alle. # Hinduismen har én bok som alle hinduer må følge.
4 # Å velge en lesemåte er også å tolke. # Den som leser bokstavelig, tolker ikke.
5 # Tolkninger kan vurderes etter metode og sammenheng. # Alle tolkninger er like godt begrunnet.`,
  A: `123 # Koble teksten til tradisjonen. # Tora = Jødedom|Koranen = Islam|Bhagavadgita = Hinduisme|Tripitaka = Buddhisme|Evangeliene = Kristendom|Guru Granth Sahib = Sikhisme # Alle disse brukes i dag, både ved ritualer og til studier.
345 # Koble begrepet til betydningen. # Tafsir = Forklaring av Koranen|Midrasj = Jødisk utlegning av bibeltekster|Sola scriptura = Bibelen som øverste kilde i protestantisk lære|Shruti = «Det som er hørt», de eldste hinduiske tekstene|Kanon = Fastlagt samling skrifter|Hermeneutikk = Læren om tolkning`,
  S: [
    { g: "1234", sp: "Bokstavelig, symbolsk eller historisk-kritisk lesning?", sp1: "Hva slags lesning er dette?", k: ["Bokstavelig", "Symbolsk", "Historisk-kritisk"], t: `0 # «Det står seks dager, altså var det seks døgn.»
0 # «Jona var i fiskens buk i tre dager, for det står det.»
0 # «Teksten sier ti tusen hester. Da var det ti tusen.»
1 # «Ørkenen i fortellingen er et bilde på ensomhet.»
1 # «Syndfloden handler egentlig om å begynne på nytt.»
1 # «Slaget i teksten er kampen mellom det gode og det onde i oss.»
2 # «Ordbruken tyder på at to forfattere har skrevet på teksten.»
2 # «Loven ligner på eldre lover fra Babylon.»
2 # «Brevet ble skrevet til en menighet i konflikt rundt år 55.»` }
  ],
  Y: `345 # Læren om å tolke tekster heter [hermeneutikk|kanon|retorikk]. En lesning som spør når og for hvem teksten ble skrevet, er [historisk-kritisk|bokstavelig|rituell]. Om noen mener at et prinsipp må brukes på nytt i vår tid, leser de [kontekstuelt|ordrett|kronologisk]. # Lesemåtene utelukker ikke hverandre. Mange kombinerer dem.`,
  M: `345 # Trykk på setningene som viser til *hvem* som har myndighet til å tolke. # Teksten er skrevet på gresk.|*Biskopene avgjør hva læren betyr.|Fortellingen er fire kapitler lang.|*Hver troende kan lese og forstå selv, sa reformatorene.|*Bare den som har studert i mange år, bør gi råd om loven. # De tre setningene gir tre ulike svar: embetet, den enkelte og de lærde.`,
  rask: `De fem Mosebøkene # Tora # Talmud|Koranen|Veda|Sutra
Overlevering, Muhammed # hadith # sure|Tora|sutra|dogme
Kapittel i Koranen # sure # vers|hadith|salme|brev
Samling hellige tekster # kanon # liturgi|dogme|sakrament|moské
Læren om tolkning # hermeneutikk # etikk|logikk|estetikk|retorikk
Hinduismens eldste # Vedaene # Koranen|Tora|Bibelen|Talmud
«De tre kurvene» # Tripitaka # Talmud|Gita|Koranen|Tora`
});

/* ============================== JØDEDOM ============================== */
FIG.jo_retn = () => spalter([["Ortodoks", "bla", ["Halakha er Guds bud og bindende", "kvinner og menn sitter gjerne hver for seg"]], ["Konservativ (masorti)", "gronn", ["Halakha er bindende, men utvikler seg", "mange har kvinnelige rabbinere"]], ["Reform og liberal", "oransje", ["etikken i budene veier tyngst", "den enkelte velger praksis", "likestilling mellom kjønnene"]]]);
FIG.jo_uenig = () => toKilder(kilde("Heisen stopper av seg selv i hver etasje på sabbaten. Da slipper jeg å trykke på en knapp og tenne en strøm.", "intervju", TENKT + "ortodoks jøde"), kilde("Jeg kjører bil til synagogen. Sabbaten handler for meg om hvile og fellesskap, ikke om å unngå brytere.", "intervju", TENKT + "liberal jøde"));
FIG.jo_sab = () => F.bilde("sabbat", { maks: 420 });
rel({
  id: "re-jodedom", navn: "Jødedom", ikon: "✡️", om: "Pakten, Toraen og et folk som har holdt sammen gjennom historien.",
  forklar: () => [
    { t: "Rundt et bord en fredag kveld tennes to lys. **Sabbaten** begynner. Slik har jøder gjort i Bagdad, Vilnius, New York og Oslo. Jødedommen er både en **religion** og en tilhørighet til et **folk**. Derfor kan man være jøde uten å være religiøs.", f: FIG.jo_sab() },
    { t: "**Lære:** Gud er én, skaper og lovgiver. Bekjennelsen *Sjema Israel* sier at Herren er én. Midt i fortellingen står **pakten**: Gud velger folket, og folket forplikter seg på Guds bud. Utvelgelsen forstås gjerne som et ansvar, ikke som et privilegium.", f: F.flyt(["Pakten med Abraham: løftet om et folk", "Utgangen av Egypt: fra slaveri til frihet", "Sinai: folket får Toraen", "Folket lever etter budene"], { farger: ["lilla", "oransje", "bla", "gronn"] }) },
    { t: "**Tekster:** Den jødiske bibelen kalles **Tanakh**: Tora (loven), Nevi'im (profetene) og Ketuvim (skriftene). **Talmud** samler rabbinernes drøftinger av hvordan budene skal følges. Den jødiske loven og levemåten kalles **halakha**. Tradisjonen regner 613 bud i Toraen.", f: F.tabell([["Del", "Innhold"], ["Tora", "de fem Mosebøkene"], ["Nevi'im", "profetene"], ["Ketuvim", "salmer og andre skrifter"], ["Talmud", "senere drøftinger av loven"]]) },
    { t: "**Praksis:** Jødedommen legger stor vekt på det man *gjør*: sabbat, bønn, matregler (kosher), høytider og omsorg for den svake. Å redde et liv (**pikuach nefesj**) går foran nesten alle andre bud. Trykk på delene i synagogen.", f: F.bilde("synagoge", { utforsk: true }) },
    { t: "**Året** går fra ettertanke til glede: *rosh hashana* (nyttår), *yom kippur* (forsoningsdagen, den helligste dagen), *sukkot* (løvhyttefesten) og *hanukka* (innvielsen av tempelet). Om våren feires *pesach*, der familien gjenforteller utgangen av Egypt.", f: F.bilde("pesach", { utforsk: true }) },
    { t: "**Mangfold:** De tre store retningene er uenige om hvor bindende halakha er i dag. I tillegg finnes svært tradisjonelle miljøer (haredim), ulike kulturelle tradisjoner som askenasisk og sefardisk, og mange sekulære jøder.", f: FIG.jo_retn() },
    { t: "**Håp og ansvar:** Mange jøder håper på **messias**, en person eller en tid som bringer fred og rettferdighet. Jesus regnes ikke som messias. Andre legger mest vekt på det mennesker selv kan gjøre. **Tikkun olam**, å reparere verden, brukes i dag mye om arbeid for rettferdighet og miljø." },
    { t: "**Historie:** Da romerne ødela tempelet i Jerusalem i år 70, ble synagogen, hjemmet og studiet av Toraen det viktigste. Jødene levde som minoritet mange steder (**diasporaen**), ofte forfulgt. Under holocaust ble rundt seks millioner jøder drept. I 1948 ble staten Israel opprettet. Hva staten betyr religiøst, er jøder uenige om." },
    { t: "**I Norge** var jøder utestengt av Grunnloven fra 1814 til 1851. 773 ble deportert under okkupasjonen, og de fleste ble drept i Auschwitz. I dag er det synagoger i Oslo og Trondheim. I 2026 var 770 personer registrert medlem (SSB), men flere regner seg som jøder.", f: F.tidslinje([[1814, "Utestengt av Grunnloven"], [1851, "Forbudet oppheves"], [1892, "Menighet i Oslo"], [1942, "Deportasjonene"]]) }
  ],
  B: `1 # Tora # de fem Mosebøkene # Toraen
1 # sabbat # hviledagen fra fredag kveld til lørdag kveld # sabbaten|sjabbat|shabbat
1 # rabbiner # lærer og veileder i jødisk lov og tro # rabbineren|rabbi
2 # kosher # tillatt etter de jødiske matreglene # koscher
2 # pakt # avtalen mellom Gud og folket # pakten
2 # diaspora # jøder som lever spredt utenfor det gamle hjemlandet # diasporaen
3 # halakha # den jødiske loven og levemåten # halakhaen|halacha
3 # Tanakh # den jødiske bibelen # Tanak|Tanach
3 # yom kippur # forsoningsdagen, den helligste dagen i året # jom kippur
4 # tikkun olam # tanken om å reparere og forbedre verden # =
4 # askenasisk # som hører til den jødiske tradisjonen fra Sentral- og Øst-Europa # askenasi|askenasiske
4 # sefardisk # som hører til den jødiske tradisjonen fra Spania og Portugal # sefardi|sefardiske`,
  D: `12 # synagoge # skap = Her står torarullene, på veggen mot Jerusalem|bima = Plattformen der Toraen blir lest høyt|lys = Lampen som alltid brenner foran toraskapet|menora = Lysestaken med sju armer, et minne om tempelet|tora = Håndskrevet rull med de fem Mosebøkene
234 # pesach # maror = Bitter urt som minner om slaveriet|karpas = Grønn urt som dyppes i saltvann, som tårer|charoset = Blanding som minner om leiren slavene brukte|matse = Minner om at de måtte dra før deigen fikk heve|bein = Minner om lammet kvelden før utgangen av Egypt`,
  Q: `1 # Når begynner sabbaten? # Fredag kveld # Lørdag morgen ~ Et jødisk døgn begynner ved solnedgang.|Søndag morgen|Onsdag kveld # Døgnet regnes fra solnedgang til solnedgang, slik skapelsesfortellingen sier «det ble kveld, og det ble morgen».
1 # Hva minnes man i pesach? # Utgangen av Egypt # Innvielsen av tempelet ~ Det er hanukka.|Skapelsen av verden|Moses' fødselsdag # Pesach forteller om veien fra slaveri til frihet.
1 # Hva betyr det at mat er kosher? # Den følger de jødiske matreglene # Den er laget uten salt og krydder|Den er velsignet av en prest|Den spises bare på sabbaten # Reglene gjelder blant annet hvilke dyr som kan spises, slaktemåten, og at kjøtt og melk holdes fra hverandre.
1 # Hvorfor kan man være jøde uten å være religiøs? # Jødisk identitet er også tilhørighet til et folk # Jødedommen har ingen gud|Alle som liker jødisk mat, regnes som jøder|Religionen er avskaffet # Etter tradisjonell regel er den som har jødisk mor, jøde. Andre kan konvertere.
2 # Hvorfor blir utvelgelsen ofte forstått som et ansvar? # Pakten innebærer forpliktelser # Den gir jøder rett til å bestemme over andre|Den gjelder bare rabbinere|Den ble avsluttet i 1948 # Folket skal leve etter Toraen. Andre folk trenger etter jødisk syn ikke å bli jøder for å leve rett.
2 # Hva heter forsoningsdagen, da mange faster i et helt døgn? # Yom kippur # Hanukka|Purim|Sukkot # Yom kippur avslutter de ti botsdagene som begynner med nyttårsfesten rosh hashana.
2 # Hvorfor ble synagogen viktigere etter år 70? # Tempelet var ødelagt # Toraen ble skrevet ned dette året|Romerne ble jøder|Sabbaten ble flyttet til søndag # Ofringene hørte til tempelet. Da det var borte, ble bønn, studium og hjemmet sentrale.
2 # Les de to utsagnene om sabbaten. Hva er de uenige om? # Hvordan hvilebudet skal følges # Om sabbaten er viktig|Hvilken dag sabbaten faller på|Om det finnes en Gud # Begge verdsetter sabbaten. Uenigheten gjelder hva «arbeid» er, og hvor bindende halakha er i dag. # Finn det de er enige om først. # jo_uenig
2 # Hva er forskjellen på Tora og Talmud? # Talmud er drøftinger av hvordan Toraen skal forstås # Toraen er yngre enn Talmud|Talmud er bare for kvinner|Det er to navn på den samme boka # Talmud ble til over flere århundrer og ble samlet rundt 200–600 e.Kr.
3 # Hva skiller særlig reformjødedom fra ortodoks jødedom? # Synet på hvor bindende halakha er # Troen på én Gud|Om man feirer pesach|Om Moses finnes i Toraen # Reformjøder legger mer vekt på etikken og på den enkeltes valg. Ortodokse ser halakha som gitt av Gud.
3 # En lege må arbeide på sabbaten for å redde en pasient. Hva sier jødisk tradisjon? # Å redde liv går foran sabbatsbudet # Legen må vente til stjernene er oppe|Bare ikke-jøder får lov til å hjelpe|Legen må først spørre rabbineren om lov # Prinsippet heter pikuach nefesj. Det setter liv over nesten alle andre bud.
3 # Hvorfor er setningen «jødedommen er Det gamle testamentet» upresis? # Den overser Talmud og senere tradisjon # Jøder leser ikke bibeltekster|Det gamle testamentet ble til i Roma på 300-tallet|Jøder bruker bare Det nye testamentet # Jødedommen har utviklet seg videre i to tusen år. Dessuten kaller jøder sin bibel Tanakh.
3 # Hva ønsket man å understreke med navnet *bar mitsva*? # At ungdommen selv får ansvar for budene # At barnet nå kan gifte seg|At barnet blir døpt|At barnet får velge religion for første gang # Uttrykket betyr omtrent «budets sønn». Bat mitsva er «budets datter».
34 # Hva har messiastroen vanligvis innebåret i jødedommen? # Håp om en framtid med fred og rettferdighet # Tro på at Jesus er Guds sønn ~ Det er den kristne læren.|At alle jøder må bo i samme land i dag|At messias allerede styrer verden fra himmelen # Noen venter en person, andre en messiansk tid. Mange reformjøder legger vekt på menneskers eget arbeid for en bedre verden.
4 # Noen jøder mener at staten Israel har religiøs betydning, andre at den er et politisk prosjekt, og noen få svært ortodokse grupper avviser staten av religiøse grunner. Hva viser dette? # At jødisk tro og synet på staten er to ulike spørsmål # At jødedommen ikke har noe med Israel å gjøre|At alle jøder støtter det samme partiet|At bare ortodokse er ekte jøder # Å holde jøder i Norge ansvarlige for hva en stat gjør, er en vanlig form for antisemittisme.
4 # Hva er den beste forklaringen på at jødedommen kunne overleve uten tempel og land? # Tekst, familie og felles praksis kunne tas med # Jødene misjonerte aktivt og fikk mange nye|Keiserne i Roma beskyttet dem i alle århundrer|De sluttet å følge gamle regler # Den bærbare delen av religionen, særlig Toraen og hjemmets ritualer, ble bærende.
4 # Et barn av jødisk far og kristen mor regner seg som jøde. Hvorfor kan menigheter svare ulikt? # Reglene for tilhørighet varierer mellom retningene # Jødedommen har ingen regler om hvem som er jøde|Bare staten kan avgjøre hvem som er jøde|Tilhørigheten avgjøres av hva barnet heter # Ortodoks halakha følger morslinjen. Deler av reformjødedommen godtar også barn av jødisk far.
45 # Hvilken etisk tanke finner du i uttrykket *tikkun olam*? # At mennesket har medansvar for å gjøre verden bedre # At verden snart går under, så vi kan slutte å handle|At bare Gud kan gjøre noe for andre|At vi skal trekke oss bort fra samfunnet # Uttrykket betyr omtrent «å reparere verden» og brukes i dag mye om sosial rettferdighet og miljø.
5 # Hva er den beste grunnen til å skille mellom kritikk av en stat og antisemittisme? # Kritikk retter seg mot handlinger, antisemittisme mot jøder som gruppe # Kritikk av Israel er alltid antisemittisme|Antisemittisme sluttet i 1945|Stater kan ikke kritiseres etter folkeretten # Kritikken blir antisemittisk når den bruker gamle forestillinger om jødisk makt, eller gjør alle jøder ansvarlige.
5 # Jødedommen kalles av og til en «handlingens religion». Hva er en god innvending? # Tro, bønn og hengivelse er også sentralt # Jøder har ingen bud om handlinger|Alle religioner er uten handlinger|Bare kristne kan ha bud # Slagordet får fram noe viktig om halakha, men kan bli en stereotypi. Mystikk og gudstro har også en stor plass.`,
  P: `1 # Synagogen er stedet for bønn, studium og fellesskap. # Synagogen er stedet der det ofres dyr.
1 # Jødedommen er en monoteistisk religion. # Jødedommen er en polyteistisk religion.
2 # Jesus har ingen plass som frelser i jødedommen. # Jøder regner Jesus som Guds sønn.
2 # Pesach feires om våren. # Pesach feires midt på vinteren.
3 # Noen jødiske retninger har kvinnelige rabbinere. # Ingen jødiske retninger har kvinnelige rabbinere.
3 # Jøder i Norge har minoritetsvern som nasjonal minoritet. # Jøder i Norge regnes som et urfolk.
4 # Jøder er uenige om hva staten Israel betyr religiøst. # Alle jøder er enige om hva staten Israel betyr religiøst.
5 # Jødisk identitet kan være religiøs, kulturell eller begge deler. # Den som slutter å tro, er ikke lenger jøde etter jødisk tradisjon.`,
  A: `123 # Koble høytiden til innholdet. # Rosh hashana = Nyttår med ettertanke|Yom kippur = Bot og forsoning|Sukkot = Minnet om ørkenvandringen|Hanukka = Innvielsen av tempelet|Pesach = Utgangen av Egypt|Sjavuot = Toraen gis på Sinai
345 # Koble fagordet til forklaringen. # Halakha = Loven og levemåten|Pikuach nefesj = Å redde liv går foran|Kasjrut = Matreglene|Minjan = De ti som trengs til felles bønn|Mitsva = Et bud, og også en god gjerning|Kiddusj = Velsignelsen over vinen`,
  S: [ { g: "2345", sp: "Hvilken retning passer utsagnet best til?", sp1: "Hvilken retning passer utsagnet best til?", k: ["Ortodoks", "Reform/liberal"], t: `0 # «Budene er gitt av Gud og gjelder til alle tider.»
0 # «Vi følger halakha i alt, også når det er upraktisk.»
0 # «Kvinner og menn sitter hver for seg i synagogen.»
0 # «Jeg bruker ikke bil eller telefon på sabbaten.»
1 # «Hver generasjon må finne ut hvilke bud som fortsatt gir mening.»
1 # «Etikken i profetene er viktigere enn renhetsreglene.»
1 # «Rabbineren vår er en kvinne, og vi sitter sammen.»
1 # «Deler av gudstjenesten er på norsk, så alle kan følge med.»`, hint: "Hvem mener at loven er bindende i alle detaljer?" } ],
  R: `234 # Sett hendelsene i jødisk historie i rekkefølge. # Kong David gjør Jerusalem til hovedstad|Tempelet ødelegges av babylonerne|Romerne ødelegger det andre tempelet|Talmud blir samlet|Forbudet mot jøder i Norge oppheves|Holocaust # Davids tid regnes til rundt år 1000 f.Kr. Tempelet falt i 587 f.Kr. og 70 e.Kr. Talmud ble samlet rundt 200–600 e.Kr. Det norske forbudet falt i 1851.`,
  Y: `345 # Den jødiske loven heter [halakha|haggada|hanukka]. Rabbinernes drøftinger er samlet i [Talmud|Tanakh|Tripitaka]. Å redde et liv går [foran|etter|utenom] nesten alle andre bud. # Loven er altså et system der noen plikter veier tyngre enn andre.`,
  rask: `Jødisk hviledag # sabbat # ramadan|advent|vesak|diwali
Jødisk bibel # Tanakh # Talmud|Koranen|Veda|Avesta
Forsoningsdagen # Yom kippur # Purim|Hanukka|Pesach|Sukkot
Utgangen av Egypt # pesach # purim|sukkot|hanukka|rosh hashana
Jødisk lov # halakha # sharia|dharma|kanon|zakat
Lærer i jødedommen # rabbiner # imam|pave|guru|munk
Følger matreglene # kosher # halal|vegansk|hellig|profan`
});

/* ============================== KRISTENDOM ============================== */
FIG.kr_grener = () => F.flyt(["Oldkirken: én kirke med felles bekjennelser", "1054: brudd mellom øst (ortodoks) og vest (katolsk)", "1500-tallet: reformasjonen gir protestantiske kirker", "1906 og framover: pinsebevegelsen vokser over hele verden"], { farger: ["lilla", "bla", "oransje", "rod"] });
FIG.kr_tab = () => F.tabell([["", "Katolsk", "Ortodoks", "Luthersk"], ["Ledelse", "paven", "patri­arker", "bisper og råd"], ["Sakra­menter", "sju", "sju", "to"], ["Kilde", "Skrift og tradisjon", "Skrift og tradisjon", "Skriften alene"], ["Kvinner som prest", "nei", "nei", "oftest ja"]]);
FIG.kr_nattverd = () => toKilder(kilde("Brødet og vinen blir virkelig Kristi kropp og blod, selv om de ser ut som før.", "Fra en lærebok", TENKT + "syn A"), kilde("Vi spiser og drikker til minne om det Jesus gjorde for oss.", "Fra en lærebok", TENKT + "syn B"));
FIG.kr_verden = () => F.soyler([["Kristne", 28.8], ["Muslimer", 25.6], ["Uten religion", 24.2], ["Hinduer", 14.9], ["Buddhister", 4.1]], { enhet: "prosent", over: true, b: 420 });
rel({
  id: "re-kristendom", navn: "Kristendom", ikon: "✝️", om: "Treenighet, frelse og sakramenter, og en religion med mange kirker.",
  forklar: () => [
    { t: "Kristendommen begynte som en liten bevegelse innenfor jødedommen. I 2020 regnet 28,8 prosent av verdens befolkning seg som kristne (Pew). De fleste bor i dag utenfor Europa: i Amerika, Afrika og Asia. Den katolske kirken er størst, med rundt 1,4 milliarder døpte.", f: FIG.kr_verden() },
    { t: "**Jesus Kristus** står i sentrum. Kristne tror at Gud ble menneske i ham (**inkarnasjonen**), at han døde på korset, og at han sto opp fra de døde (**oppstandelsen**). Budskapet kalles **evangeliet**, «godt budskap». Gud er én, men i tre personer: Far, Sønn og Hellig Ånd. Dette kalles **treenigheten** og ble formulert på kirkemøter på 300-tallet, blant annet i Nikea i år 325.", f: F.svg(300, 170, A.inn(`<path d="M150 22L262 146H38Z" fill="none" stroke="${FARGE.lilla}" stroke-width="4"/>`) + F.tx(150, 16, "Faderen", { s: 15, v: 700 }) + F.tx(46, 164, "Sønnen", { s: 15, v: 700 }) + F.tx(236, 164, "Den hellige ånd", { s: 15, v: 700 }) + F.tx(150, 108, "Gud", { s: 22, v: 800 }), { alt: "Trekant med Faderen, Sønnen og Den hellige ånd i hjørnene og Gud i midten", maks: 340 }) },
    { t: "**Menneskesyn og frelse:** Mennesket er skapt i Guds bilde og har uendelig verdi, men er også preget av **synd**, som skiller det fra Gud og andre. Frelsen er Guds **nåde**. Hvor mye menneskets egne gjerninger betyr, var et av stridsspørsmålene under reformasjonen. Læren om de siste tider og det endelige målet heter **eskatologi**." },
    { t: "**Sakramentene** er hellige handlinger der kristne mener at Gud gir sin nåde. Katolikker og ortodokse regner med sju, lutheranere med to: dåp og nattverd. Kirkene forstår nattverden ulikt. Katolikker lærer at brød og vin blir Kristi kropp og blod (**transsubstansiasjon**). For mange reformerte og baptister er den mest et minnemåltid. Trykk på delene i kirkerommet.", f: F.bilde("katolsk", { utforsk: true }) },
    { t: "**Tre hovedgrener** er katolsk, ortodoks og protestantisk. Bruddet mellom øst og vest knyttes til 1054, reformasjonen til 1500-tallet. De protestantiske kirkene er mange: lutherske, reformerte, metodister, baptister og andre. Den anglikanske kirken regnes ofte som en mellomting. Ortodokse kirker kjenner du igjen på **ikonostasen**, veggen med ikoner foran alteret.", f: FIG.kr_grener() },
    { t: "**Pinsebevegelsen** og karismatiske kirker vokser raskt, særlig i Afrika, Latin-Amerika og Asia. De legger vekt på Åndens gaver, helbredelse og personlig omvendelse. Samtidig arbeider mange kirker for enhet gjennom **økumenikk**, for eksempel i Kirkenes verdensråd fra 1948.", f: FIG.kr_tab() },
    { t: "**Etikk:** Det doble kjærlighetsbudet, å elske Gud og sin neste som seg selv, er et felles utgangspunkt. Likevel er kristne uenige om blant annet kvinnelige prester, skilsmisse, abort og likekjønnet vigsel. Den norske kirke har siden 2017 en liturgi som også brukes ved vigsel av likekjønnede par, og prester kan reservere seg." },
    { t: "**Til muntlig:** Vis likhet og forskjell. En katolikk, en ortodoks og en pinsevenn deler troen på Jesus som frelser, men har ulike svar på hvem som leder kirken, hva som skjer i nattverden, og hvordan Ånden virker." }
  ],
  B: `1 # treenighet # læren om at Gud er én i tre personer # treenigheten
1 # nåde # Guds kjærlighet som mennesket får uten å ha gjort seg fortjent til den # nåden
1 # evangelium # godt budskap, også navnet på fortellingene om Jesu liv # evangeliet|evangelier
2 # sakrament # hellig handling der Guds nåde blir gitt # sakramentet|sakramenter
2 # reformasjonen # oppgjøret med pavekirken på 1500-tallet som ga nye kirker # reformasjon
2 # oppstandelsen # troen på at Jesus ble levende igjen etter døden # oppstandelse
3 # inkarnasjon # læren om at Gud ble menneske i Jesus # inkarnasjonen
3 # økumenikk # arbeidet for enhet og samarbeid mellom kirkene # økumenikken|økumenisk
3 # ikonostase # veggen med ikoner foran alteret i ortodokse kirker # ikonostasen
4 # transsubstansiasjon # katolsk lære om at brød og vin blir Kristi kropp og blod # transsubstansiasjonen|transsubstansiasjonslæren
4 # karismatisk # som legger vekt på Åndens gaver, for eksempel tungetale # karismatisk kristendom|karismatiske
4 # eskatologi # læren om de siste tider og det endelige målet # eskatologien`,
  D: `123 # katolsk # tabernakel = Skapet der det innviede brødet oppbevares|skriftestol = Her kan man bekjenne synder og få tilgivelse|vievann = Velsignet vann som mange korser seg med når de kommer inn|krusifiks = Kors med den korsfestede Jesus|maria = Statue av Jesu mor, som katolikker ber om forbønn
234 # ortodoks # ikonostase = Veggen med ikoner som skiller kirkerommet fra alteret|dorer = Dørene som bare prestene går gjennom under gudstjenesten|maria = Ikonet av Gudsmoren, til venstre for midtdørene|kristus = Ikonet av Jesus, til høyre for midtdørene|kors = Har ofte tre tverrstreker i denne tradisjonen`,
  Q: `1 # Hva betyr treenigheten? # Gud er én i tre personer # Det finnes tre ulike guder ~ Kristne avviser dette. De tror på én Gud.|Jesus hadde tre disipler|Bibelen er delt i tre deler # Far, Sønn og Hellig Ånd er etter kristen lære ett i vesen.
1 # Hvilke to sakramenter har den lutherske kirken? # Dåp og nattverd # Dåp og konfirmasjon ~ Konfirmasjon er ikke et sakrament i luthersk lære.|Nattverd og vigsel|Skriftemål og faste # Lutherske kirker regner det som sakrament som er innstiftet av Jesus og knyttet til et ytre tegn.
1 # Hva er innholdet i det doble kjærlighetsbudet? # Å elske Gud og nesten # Å elske familien og landet|Å tilgi to ganger|Å be morgen og kveld # Jesus samler loven i disse to budene, som begge finnes i Toraen.
1 # Hvem leder den katolske kirken? # Paven # Kongen|Patriarken av Konstantinopel ~ Han regnes som den fremste blant likestilte ledere i de ortodokse kirkene.|Kirkemøtet i Trondheim # Paven er biskop av Roma og regnes som apostelen Peters etterfølger.
2 # Se på diagrammet fra Pew for 2020. Hvilken påstand stemmer? # Omtrent hver fjerde i verden er uten religiøs tilhørighet # Flertallet i verden er kristne|Det er flere hinduer enn muslimer|Buddhister er flere enn de uten religion # 24,2 prosent er nesten en fjerdedel. Kristne er den største gruppen, men ikke et flertall. # Les av hver søyle, og sammenlign med 50 prosent. # kr_verden
2 # Hva var et viktig stridsspørsmål i reformasjonen? # Om mennesket frelses ved tro alene # Om Gud finnes|Om Jesus hadde levd|Om påsken skulle feires # Luther mente at frelsen er en gave som tas imot i tro. Den katolske kirken la vekt på at tro og gjerninger hører sammen.
2 # Hva minnes kristne på *langfredag* og *påskedag*? # Korsfestelsen og oppstandelsen # Fødselen og dåpen|Det siste måltidet og pinsen|Himmelfarten og dommen # Uten oppstandelsen ville korset etter kristen lære bare vært et nederlag.
2 # Se på tabellen over kirkene. Hva har katolske og ortodokse kirker felles? # Sju sakramenter # Paven som leder|Kvinnelige prester|Skriften som eneste kilde # Begge har også Skrift og tradisjon som kilder, og begge har bare menn som prester. # Se på én rad om gangen. # kr_tab
3 # Hva menes med at Jesus er «sann Gud og sant menneske»? # Han er fullt ut begge deler # Han er halvt gud og halvt menneske|Han var et menneske som senere ble opphøyd til engel|Han så ut som et menneske, men var det ikke # Læren om inkarnasjonen ble slått fast i oldkirken, blant annet på kirkemøtet i Kalkedon i 451.
3 # Les de to synene på nattverden. Hvilken tradisjon passer best til syn A? # Katolsk # Baptistisk ~ Baptister legger vekt på minnet, som i syn B.|Reformert|Humanistisk # Syn A er læren om transsubstansiasjon. Lutheranere mener at Kristus er til stede i brødet og vinen, men forklarer det annerledes. # Hva mener A at det skjer med brødet? # kr_nattverd
3 # Hvorfor døper baptister bare dem som selv kan bekjenne troen? # De ser dåpen som en bekreftelse på en personlig tro # De mener at bare prester og munker kan døpes|De regner ikke Bibelen som viktig|De døper aldri noen # Kirker med barnedåp legger vekt på at Guds nåde kommer først. Begge viser til Det nye testamentet.
3 # Hva er pinsebevegelsen særlig opptatt av? # Den hellige ånds gaver # Å gjenopprette latin i messen|Å bygge ikonostaser i alle kirker|Å avskaffe Det nye testamentet # Tungetale, helbredelse og profeti er vanlig. Bevegelsen knyttes gjerne til vekkelsen i Los Angeles i 1906.
34 # Hva mener vi når vi sier at kristendommens tyngdepunkt har flyttet seg? # De fleste kristne bor nå utenfor Europa # Paven har flyttet til Afrika|Bibelen skrives på nytt i Asia|Europa har ikke lenger kristne # Kirkene vokser i Afrika, mens andelen kristne har gått ned i Europa. Det preger både teologi, musikk og lederskap.
4 # En menighet i Den norske kirke og en katolsk menighet svarer ulikt på om kvinner kan bli prester. Hvilken forskjell ligger bak? # Synet på tradisjonens og embetets myndighet # Om kvinner er skapt i Guds bilde|Om kirken har bruk for prester|Om Bibelen skal leses på gudstjenesten # Den katolske kirken viser til apostlene og tradisjonen. Den norske kirke ordinerte sin første kvinnelige prest i 1961.
4 # Hvorfor kan to kristne være uenige om likekjønnet vigsel og begge vise til Bibelen? # De vektlegger og tolker ulike tekster og prinsipper # Den ene har en utgave uten disse versene|Bibelen er oversatt feil i Norge|Bare den ene har lest hele Bibelen # Noen viser til enkeltvers og skapelsesordningen, andre til kjærlighetsbudet og den historiske sammenhengen.
4 # Hva er mest presist om forholdet mellom Den norske kirke og staten i dag? # Den er et eget rettssubjekt, men nevnt i Grunnloven # Kongen utnevner fortsatt alle biskopene|Kirken er forbudt å støtte med offentlige midler|Staten bestemmer liturgien i kirken # Endringen kom i 2012 og 2017. Grunnloven kaller kirken Norges folkekirke, og staten skal støtte den og andre samfunn på lik linje.
45 # Bonhoeffer deltok i motstanden mot Hitler, mens store deler av kirken tilpasset seg. Hva viser det? # Samme tro kan føre til ulike politiske valg # Kristendommen er i seg selv en politisk ideologi|Kristne er alltid på lag med staten|Bare teologer kan gjøre motstand # Eksempelet brukes ofte for å drøfte lydighet, samvittighet og ansvar.
5 # Hvordan kan læren om at mennesket er skapt i Guds bilde brukes i en debatt om menneskeverd? # Som religiøs begrunnelse for at alle har samme verdi # Som bevis på at bare kristne har menneskeverd|Som argument for at kroppen er uten verdi|Som grunn til å rangere mennesker etter evner # Andre begrunner menneskeverdet med fornuft, sårbarhet eller menneskerettigheter. Begrunnelsene er ulike, konklusjonen kan være den samme.
5 # Hva er den beste innvendingen mot å si at «kristendommen er en europeisk religion»? # Den oppsto i Midtøsten og er størst utenfor Europa # Europa har hatt få kristne gjennom historien|Kristendommen er like gammel som hinduismen|De første kristne bodde i Latin-Amerika # Kirker i Etiopia, Egypt, Syria og India er blant de eldste i verden.`,
  P: `1 # Kristne tror på én Gud. # Kristne tror på tre guder.
1 # Dåp og nattverd finnes i de fleste kirkesamfunn. # Bare lutheranere har dåp.
2 # Ikoner er viktige i ortodoks fromhetsliv. # Ikoner er forbudt i den ortodokse kirken.
2 # Den katolske kirken har sju sakramenter. # Den katolske kirken har to sakramenter.
3 # Lutherske kirker legger vekt på frelse ved tro alene. # Lutherske kirker lærer at frelsen kjøpes med gode gjerninger.
3 # Pinsebevegelsen vokste fram på 1900-tallet. # Pinsebevegelsen er den eldste kristne kirken.
4 # Kristne er uenige om likekjønnet vigsel. # Alle kristne kirker har samme syn på likekjønnet vigsel.
5 # Noen av verdens eldste kirker ligger i Afrika og Asia. # Kristendommen kom til Afrika først på 1800-tallet.`,
  A: `234 # Koble kirkesamfunnet til et typisk trekk. # Katolsk = Paven og sju sakramenter|Ortodoks = Ikoner og patriarker|Luthersk = Frelse ved tro alene|Baptistisk = Dåp av dem som selv tror|Pinsebevegelsen = Åndens gaver og helbredelse|Anglikansk = Mellomting mellom katolsk og protestantisk # Trekkene er typiske, men det finnes variasjon innenfor alle kirkene.`,
  S: [ { g: "1234", sp: "Hvilken kirke passer trekket best til?", sp1: "Hvilken kirke passer trekket best til?", k: ["Katolsk", "Ortodoks", "Luthersk"], t: `0 # Paven er kirkens øverste leder
0 # Tabernakel med innviet brød og helligmesse ledet fra Roma
0 # Læren om transsubstansiasjon
1 # Ikonostase foran alteret
1 # Selvstendige kirker ledet av patriarker
1 # Den guddommelige liturgi med ikoner og røkelse
2 # Bare to sakramenter
2 # Kvinner kan bli prester og biskoper i de fleste land
2 # Skriften alene som øverste norm` } ],
  R: `234 # Sett hendelsene i kirkehistorien i rekkefølge. # Jesus blir korsfestet|Kirkemøtet i Nikea|Bruddet mellom øst og vest|Luther legger fram tesene sine|Den norske kirke får sin første kvinnelige prest # Rundt år 30, 325, 1054, 1517 og 1961.`,
  Y: `345 # Læren om at Gud ble menneske, kalles [inkarnasjon|oppstandelse|reformasjon]. At frelsen er en gave, uttrykkes med ordet [nåde|bot|gjerning]. Arbeidet for enhet mellom kirkene heter [økumenikk|eskatologi|askese]. # Alle tre er kjerneord når du skal beskrive kristendommen presist.`,
  M: `345 # Tenkt innlegg fra en debatt i en menighet. Trykk på setningene som bygger på *tradisjonen*, ikke på Bibelen direkte. # Paulus skriver om kjærligheten i brevet til korinterne.|*Kirken har aldri gjort dette før, og det bør veie tungt.|I evangeliene møter Jesus kvinner med respekt.|*Kirkefedrene var enige om dette spørsmålet. # Hvilken vekt tradisjonen skal ha, er en av hovedforskjellene mellom katolsk og protestantisk tenkning.`,
  rask: `Gud i tre personer # treenighet # monisme|dualisme|panteisme|deisme
Dåp og nattverd # sakramenter # dogmer|salmer|helgener|kirkeår
Leder av katolsk kirke # paven # patriark|imam|biskop|abbed
Vegg med ikoner # ikonostase # tabernakel|minbar|bima|alter
Gud blir menneske # inkarnasjon # himmelfart|faste|syndefall|omvendelse
Kirkemøtet i 325 # Nikea # Trondheim|Roma|Worms|Kairo
Jesus blir levende # oppstandelse # skapelse|dåp|pinse|syndefall
Samarbeid mellom kirker # økumenikk # askese|mystikk|kanon|liturgi`
});

/* ============================== ISLAM ============================== */
FIG.is_grener = () => spalter([["Sunni", "gronn", ["rundt 85–90 prosent av muslimene", "de fire første kalifene var rettmessige ledere", "fire store lovskoler"]], ["Sjia", "bla", ["rundt 10–15 prosent", "Ali og etterkommerne hans skulle lede (imamene)", "stor vekt på minnet om Hussein i Karbala"]], ["Sufisme", "lilla", ["en mystisk vei, ikke en egen gren", "finnes både blant sunni og sjia", "søker nærhet til Gud, ofte med musikk og dikt"]]]);
FIG.is_hijab = () => toKilder(kilde("Hijaben er bønnen min i hverdagen. Jeg valgte den selv da jeg var sytten.", "intervju", TENKT + "muslimsk kvinne, 22 år"), kilde("For meg handler troen om hvordan jeg behandler folk. Jeg går uten, og det er mellom Gud og meg.", "intervju", TENKT + "muslimsk kvinne, 24 år"));
FIG.is_kart = () => F.kart("verden", { farg: ["ID", "PK", "IN", "BD", "NG", "EG", "IR", "TR"].reduce((a, k) => ({ ...a, [k]: "gronn" }), {}), alt: "Åtte land med mange muslimer er farget: Indonesia, Pakistan, India, Bangladesh, Nigeria, Egypt, Iran og Tyrkia" });
rel({
  id: "re-islam", navn: "Islam", ikon: "☪️", om: "Guds enhet, Koranen, fem søyler og mange måter å være muslim på.",
  forklar: () => [
    { t: "Ordet *islam* henger sammen med ord for fred og overgivelse, og en *muslim* er en som overgir seg til Gud. I 2020 var 25,6 prosent av verdens befolkning muslimer (Pew). Landet med flest er ikke arabisk: Indonesia ligger sammen med Pakistan og India på toppen. De grønne landene er blant dem med flest muslimer.", f: FIG.is_kart() },
    { t: "**Lære:** Kjernen er **tawhid**, Guds absolutte enhet. Gud (*Allah* på arabisk) er én, uten bilde og uten likemann. Muslimer tror at Gud har sendt profeter til alle folk, blant dem Ibrahim, Musa og Isa (Jesus), og at **Muhammed** er den siste. Derfor kalles han profetenes segl.", f: F.tabell([["De seks trospunktene", ""], ["1", "Gud"], ["2", "englene"], ["3", "de hellige bøkene"], ["4", "profetene"], ["5", "dommens dag"], ["6", "Guds forutbestemmelse"]]) },
    { t: "**Praksis:** De fem søylene er trosbekjennelsen, bønnen, almissen, fasten og pilegrimsferden. De knytter troen til kroppen, tiden og fellesskapet. Sjiamuslimer deler praksisen, men ordner den noe annerledes.", f: F.bilde("femsoyler", { utforsk: { tro: ["shahada", "Bekjennelsen til én Gud og til Muhammed som Guds sendebud."], bonn: ["salat", "Fem daglige bønnetider, vendt mot Mekka. Mange sjiamuslimer ber dem samlet tre ganger."], almisse: ["zakat", "En fast del av formuen, vanligvis 2,5 prosent, går til dem som trenger det."], faste: ["saum", "Faste fra daggry til solnedgang i ramadan. Syke, gravide, reisende og barn har fritak."], ferd: ["hajj", "Pilegrimsreise til Mekka én gang i livet for den som har helse og råd."] } }) },
    { t: "**Koranen** regnes som Guds ord, åpenbart for Muhammed på arabisk fra omkring år 610 til han døde i 632. Ved siden av står **sunna**, profetens eksempel, kjent gjennom hadith. I år 622 utvandret de første muslimene til Medina (**hijra**), og da begynner den islamske tidsregningen." },
    { t: "**Sharia** betyr omtrent «veien» og er Guds vilje for hvordan mennesker bør leve: bønn, faste, familie, handel og etikk. Det finnes ikke én lovbok som heter sharia. Lærdes tolkning kalles **fiqh**, og den varierer mellom lovskoler, land og tider. Mange muslimer i Norge forstår sharia mest som en personlig rettesnor." },
    { t: "**Sunni og sjia** skilte lag i striden om hvem som skulle lede **umma**, fellesskapet av muslimer, etter Muhammeds død. Lederen ble kalt **kalif**. For sjia er minnet om Hussein, Muhammeds barnebarn som ble drept ved Karbala i 680, en kilde til sorg og til kamp mot urett. **Sufismen** søker en indre erfaring av Gud.", f: FIG.is_grener() },
    { t: "**Mangfold:** Muslimer er uenige om hijab, musikk, politikk og kjønnsroller. *Islamsk feminisme* arbeider for likestilling med Koranen som grunnlag. Et ord som *jihad* betyr anstrengelse. Mange lærde kaller kampen mot egne svakheter den viktigste, mens ordet også har vært brukt om krig etter bestemte regler.", f: FIG.is_hijab() },
    { t: "**I moskeen** finner du som regel kalligrafi og mønstre i stedet for bilder av mennesker. Muhammed avbildes vanligvis ikke. **Imamen** leder bønnen. Moskeen er også møtested, skole og hjelpesentral. I 2026 var 201 899 personer registrert i muslimske trossamfunn i Norge (SSB). Trykk på delene.", f: F.bilde("moske", { utforsk: true }) }
  ],
  B: `1 # tawhid # læren om Guds absolutte enhet # =
1 # shahada # den islamske trosbekjennelsen # sjahada|shahadaen
1 # hajj # pilegrimsferden til Mekka # hajjen
1 # imam # leder av bønnen, og i sjia også profetens rettmessige etterfølger # imamen
2 # zakat # almisse som går til dem som trenger det # =
2 # sunna # profetens eksempel, slik det er kjent gjennom hadith # sunnaen
2 # umma # det verdensvide fellesskapet av muslimer # ummah|ummaen
3 # fiqh # lærdes tolkning av hvordan man skal leve etter Guds vilje # =
3 # sharia # Guds vilje for hvordan mennesker bør leve, «veien» # sjaria
3 # hijra # utvandringen fra Mekka til Medina i 622 # hijraen
4 # sufisme # mystisk vei i islam som søker nærhet til Gud # sufismen
4 # jihad # anstrengelse på Guds vei, både mot egne svakheter og i forsvar # =
4 # kalif # etterfølger etter Muhammed som leder av samfunnet # kalifen|kalifer`,
  D: `12 # moske # mihrab = Nisjen som viser retningen mot Mekka|minbar = Talerstolen der fredagsprekenen holdes|vask = Her vasker man seg før bønnen|teppe = Et rent underlag å be på|tider = Viser når de fem bønnene er, etter solas gang
234 # hajj # kaba = Pilegrimene går sju ganger rundt den|arafat = Her står pilegrimene i bønn fra middag til solnedgang, hajjens høydepunkt|muz = Her overnatter de under åpen himmel og samler småstein|mina = Teltbyen der småstein kastes mot tre søyler|klaer = Viser likhet: Menn går i to enkle, hvite tøystykker`,
  Q: `1 # Hva er kjernen i islams gudssyn? # Guds enhet # Treenigheten ~ Den er kristen lære, og den avvises i islam.|At Gud finnes i statuer|At det finnes én gud for hvert folk # Læren heter tawhid. Å stille noe ved siden av Gud regnes som den alvorligste synden.
1 # Hvilken stilling har Muhammed i islam? # Den siste av profetene # Guds sønn|En gud som ble menneske|Den eneste profeten som har levd # Muslimer regner blant andre Ibrahim, Musa og Isa som profeter før ham. Muhammed tilbes ikke.
1 # Hvilke måltider spises vanligvis under ramadan? # Et før daggry og et etter solnedgang # Bare frokost og lunsj midt på dagen|Ingen måltider på en hel måned|Bare brød og vann gjennom hele døgnet # Fasten gjelder når det er lyst. Måltidet etter solnedgang heter iftar.
1 # Hva heter skriften muslimer regner som Guds ord? # Koranen # Hadith ~ Hadithene handler om hva Muhammed sa og gjorde.|Tanakh|Det nye testamentet # Koranen består av 114 surer.
2 # Hva var striden mellom sunni og sjia opprinnelig om? # Hvem som skulle lede etter Muhammed # Om Koranen skulle leses på arabisk|Om det var én eller flere guder|Om Mekka eller Roma var hellig # Sunni støttet Abu Bakr som kalif. Sjia mente at Ali, profetens fetter og svigersønn, var den rette.
2 # Hva er mest presist om sharia? # Guds vilje for et rett liv, som må tolkes # En straffelov som er lik i alle muslimske land|En bok på 114 kapitler skrevet av kalifer|Et kapittel i Koranen om straff # Mye av sharia handler om bønn, faste, arv og ærlig handel. Tolkningen kalles fiqh.
2 # Hva skjedde i år 622? # Utvandringen til Medina # Muhammed ble født|Koranen ble samlet|Slaget ved Karbala ~ Det sto i 680. # Hijra er startpunktet for den islamske tidsregningen.
2 # Hvor i verden bor flest muslimer? # I Sør- og Sørøst-Asia # I Midtøsten og Nord-Afrika|I Europa|I Sør-Amerika # Indonesia, Pakistan, India og Bangladesh har til sammen svært mange av verdens muslimer.
2 # Hvorfor pynter mange moskeer med kalligrafi og mønstre i stedet for bilder? # For å unngå at noe tilbes ved siden av Gud # Fordi maling var ukjent da islam oppsto|Fordi bare konger kunne betale for bilder|Fordi mønstre er en av de fem søylene # Bildeforbudet er tolket ulikt gjennom historien, men i moskeer er det vanlig å unngå bilder av mennesker og dyr.
3 # Hva er forskjellen på sharia og fiqh? # Sharia er Guds vilje, fiqh er menneskers tolkning # Fiqh er for sunni, sharia er for sjia|Sharia er eldst, fiqh er en ny religion|Det er to ord for nøyaktig det samme # Skillet er viktig: Mange muslimer mener at tolkningen kan være feil eller må endres, selv om Guds vilje ikke gjør det.
3 # Hva minnes sjiamuslimer på dagen ashura? # Husseins død ved Karbala # Muhammeds fødsel|Åpenbaringen av Koranen|Slutten på fasten # Hussein var Muhammeds barnebarn. Fortellingen handler om å stå opp mot urett selv når man taper.
3 # Hva søker sufien først og fremst? # En indre erfaring av Guds nærhet # Politisk makt i umma|En ny hellig bok|Å avskaffe de fem søylene # Dikt, musikk og gjentatte gudsnavn (dhikr) er vanlig. Noen strenge retninger er kritiske til sufismen.
3 # Les de to utsagnene om hijab. Hva er den beste faglige slutningen? # Troende muslimer praktiserer ulikt # Bare den første er ekte muslim|Hijab har ikke noe med religion å gjøre|Begge er tvunget av familien # Begge begrunner valget med troen. To stemmer viser at variasjonen finnes, ikke hvor vanlig hvert valg er. # Hva begrunner hver av dem valget med? # is_hijab
34 # Hva er en *islamsk feminists* typiske argument? # Koranens budskap om likeverd er blitt overskygget av mannlige tolkninger # Religion må avskaffes for at kvinner skal bli frie ~ Det er en sekulær religionskritikk, ikke islamsk feminisme.|Koranen handler bare om menn|Kvinner bør ikke lese Koranen selv # Amina Wadud og Fatima Mernissi er kjente navn. De argumenterer innenfor tradisjonen.
4 # Hvorfor er det misvisende å oversette *jihad* bare med «hellig krig»? # Ordet betyr anstrengelse og brukes også om kampen mot egne svakheter # Ordet finnes ikke i Koranen|Ordet handler bare om å faste|Krig er ikke omtalt i islamsk tradisjon # Klassiske lærde drøftet også krig, med strenge regler for hvem som kunne føre den og hvordan. Å gjengi bare én side blir ensidig.
4 # I noen land er familieretten bygd på tolkninger av sharia, i andre ikke. Hva viser det? # Forholdet mellom religion og stat varierer # Islam krever samme statsform overalt|Bare land uten sharia har muslimer|Koranen er forskjellig fra land til land # Tyrkia har hatt en sekulær forfatning siden 1920-årene, mens andre land nevner sharia som kilde til lovene.
4 # Hvorfor er det problematisk å spørre «Er islam forenlig med demokrati?» som om det fantes ett svar? # Muslimer har ulike syn og lever under ulike styresett # Demokrati er et begrep fra Koranen|Islam har ikke noe med samfunnet å gjøre|Bare forskere fra Vesten kan svare # Et bedre spørsmål er hvordan bestemte grupper begrunner syn på folkestyre, og hva som påvirker dem.
45 # Hvilken tanke om mennesket gjør at mange muslimer engasjerer seg i miljøvern? # Mennesket er Guds forvalter på jorda # Jorda er uten verdi sammenlignet med himmelen|Bare Gud har lov til å plante trær|Naturen er en egen gud ved siden av Allah # Ordet er khalifa. Det brukes også om kalifer, men her betyr det forvalter eller stedfortreder.
5 # Islam har ingen lære om arvesynd. Hvilken følge kan det ha for synet på frelse? # Mennesket trenger rettledning, ikke en frelser som soner # Mennesket kan ikke gjøre noe galt|Ingen blir stilt til ansvar|Bare imamer kan bli frelst # Etter islamsk syn fødes alle med en naturlig retning mot Gud (fitra). Man står selv til ansvar, og Gud er barmhjertig.
5 # Både kristne og muslimer gir Jesus stor plass. Hva er den viktigste forskjellen? # I islam er han profet, ikke Guds sønn # I islam er han ikke nevnt i Koranen|I islam er han den siste profeten|I kristendommen er han bare en lærer # Koranen forteller om Isa, født av jomfruen Maryam. Korsfestelsen forstås også annerledes.`,
  P: `1 # Muslimer ber vendt mot Mekka. # Muslimer ber vendt mot Medina.
1 # Muhammed regnes som profet, ikke som gud. # Muslimer tilber Muhammed.
2 # Flertallet av verdens muslimer er sunni. # Flertallet av verdens muslimer er sjia.
2 # Syke og gravide kan la være å faste i ramadan. # Alle må faste i ramadan, også små barn og alvorlig syke.
3 # De lærdes tolkning av sharia kalles fiqh. # Sharia er en ferdig lovbok som er lik overalt.
3 # Sufismen er en mystisk retning som finnes i flere grener av islam. # Sufismen er en egen religion uten tilknytning til islam.
4 # Det finnes feminister som bygger på Koranen. # Ingen muslimer begrunner likestilling med Koranen.
5 # Både land med islam som statsreligion og land med sekulær forfatning kan ha muslimsk flertall. # Alle land med muslimsk flertall har det samme styresettet.`,
  A: `123 # Koble søylen til handlingen. # Shahada = Bekjenne troen på én Gud|Salat = Be til faste tider|Zakat = Gi av det man eier|Saum = Faste i ramadan|Hajj = Reise til Mekka
345 # Koble ordet til forklaringen. # Hadith = Overlevering om Muhammed|Tafsir = Koranforklaring|Fiqh = Rettslig tolkning|Hijra = Utvandringen i 622|Umma = Fellesskapet av muslimer|Ashura = Minnet om Hussein`,
  S: [ { g: "2345", sp: "Passer utsagnet til sunni, sjia eller begge?", sp1: "Sunni, sjia eller begge?", k: ["Særlig sunni", "Særlig sjia", "Begge"], t: `0 # De fire første kalifene regnes som rettledede ledere
0 # Hanafi og maliki er kjente lovskoler
0 # Abu Bakr var den rette til å lede etter Muhammed
1 # Imamen er en etterkommer av Ali med særlig myndighet
1 # Sørgetog til minne om Hussein på ashura
1 # Ayatolla er en tittel for høyt utdannede lærde
2 # Koranen er Guds ord
2 # Muhammed er den siste profeten
2 # Man faster i måneden ramadan
2 # Pilegrimsferden går til Mekka` } ],
  Y: `345 # Læren om Guds enhet heter [tawhid|tafsir|takbir]. Guds vilje for et rett liv kalles [sharia|sunna|sure], og de lærdes tolkning av den heter [fiqh|zakat|hajj]. # Skillet mellom de to siste gir rom for uenighet og endring.`,
  R: `345 # Sett hendelsene i rekkefølge. # De første åpenbaringene kommer til Muhammed|Muslimene utvandrer til Medina|Muhammed dør, og Abu Bakr blir kalif|Ali blir den fjerde kalifen|Hussein blir drept ved Karbala # Omkring 610, 622, 632, 656 og 680.`,
  X: [["2345", .8, r => { const [svar, sp, los] = r.av([["ID", "Hvilket øyrike i Sørøst-Asia har et av verdens aller største muslimske folketall?", "Indonesia har godt over 200 millioner muslimer. De fleste er sunni."], ["IR", "Hvilket land har sjiaislam som statsreligion?", "Iran har stort sjiamuslimsk flertall og har vært en islamsk republikk siden 1979."], ["SA", "I hvilket land ligger Mekka og Medina?", "Begge byene ligger i vest i Saudi-Arabia."], ["TR", "Hvilket land fikk en sekulær forfatning i mellomkrigstiden, selv om de fleste er muslimer?", "Tyrkia ble republikk i 1923, og islam ble tatt ut av grunnloven som statsreligion i 1928."], ["PK", "Hvilket land ble opprettet i 1947 som et hjemland for muslimer i Britisk India?", "Pakistan ble skilt ut da India ble selvstendig. Mange norske muslimer har bakgrunn herfra."], ["EG", "I hvilket land ligger al-Azhar, et av de viktigste lærestedene i sunniislam?", "Al-Azhar ligger i Kairo og ble grunnlagt på 900-tallet."]]); return { type: "kart", kart: "verden", utsnitt: [-14, 18, 48, 145], svar, sp: sp + " Trykk på landet.", losning: los, hint: "Tenk på hvor i Asia eller Nord-Afrika landet ligger." }; }]],
  rask: `Guds enhet # tawhid # tafsir|zakat|hajj|umma
Almisse i islam # zakat # salat|saum|hajj|iftar
Utvandringen i 622 # hijra # hajj|hijab|hadith|hilal
Pilegrimsferden # hajj # hijra|zakat|salat|id
Minnet om Hussein # ashura # id|iftar|ramadan|hajj
Mystikk i islam # sufisme # sunna|fiqh|salat|sharia
Viser retningen # mihrab # minbar|minaret|imam|kuppel
Flest muslimer er # sunni # sjia|sufi|druser|ahmadi`
});

/* ============================== HINDUISME ============================== */
FIG.hi_veier = () => spalter([["Karma marga", "oransje", ["handlingens vei", "gjøre sin plikt uten å tenke på lønn"]], ["Jnana marga", "bla", ["innsiktens vei", "forstå at atman og brahman hører sammen"]], ["Bhakti marga", "rosa", ["kjærlighetens vei", "hengivelse til en gud"]]]);
FIG.hi_to = () => toKilder(kilde("Bak alle gudene er det én virkelighet, brahman. Bildene hjelper oss å samle tankene.", "intervju", TENKT + "hindu, tilhenger av advaita"), kilde("Krishna er en person jeg elsker og snakker med. Jeg vil være nær ham, ikke smelte sammen med ham.", "intervju", TENKT + "hindu, Krishna-tilbeder"));
rel({
  id: "re-hinduisme", navn: "Hinduisme", ikon: "🕉️", om: "Samsara, karma og moksha, og et mangfold av guder, tekster og veier.",
  forklar: () => [
    { t: "Hinduismen har ingen grunnlegger, ingen felles trosbekjennelse og ingen øverste leder. Ordet kommer av elven Indus og ble brukt av utenforstående om folk som bodde bortenfor den. Mange hinduer kaller tradisjonen **sanatana dharma**, «den evige orden». I 2020 var 14,9 prosent av verdens befolkning hinduer (Pew), de aller fleste i India og Nepal.", f: F.bilde("hindutempel", { utforsk: true }) },
    { t: "**Virkeligheten:** Alt levende går rundt i **samsara**, kretsløpet av fødsel, død og gjenfødsel. **Karma** betyr at handlinger får følger, i dette livet eller et senere. **Atman** er det innerste selvet, og **brahman** er den grunnleggende virkeligheten i alt. Målet er **moksha**, frigjøring fra kretsløpet.", f: F.bilde("samsara", { navn: true, maks: 380 }) },
    { t: "Forholdet mellom atman og brahman er omstridt. I **advaita** («ikke-to») er de dypest sett ett. I mer teistiske retninger er sjelen og Gud forskjellige, og frelsen er et evig kjærlighetsforhold. Begge deler er hinduisme.", f: FIG.hi_to() },
    { t: "**Tre veier** til frigjøring går igjen i Bhagavadgita. Mange kombinerer dem.", f: FIG.hi_veier() },
    { t: "**Gudene:** Store retninger samler seg om Vishnu, Shiva eller gudinnen (Devi). Vishnu kommer til jorda i ulike skikkelser, **avatarer**, blant andre Rama og Krishna. **Puja** er tilbedelsen hjemme eller i tempelet. *Darshan* er å se og bli sett av guden i bildet (**murti**). Mat som er ofret, deles etterpå som *prasad*.", f: F.bilde("puja", { utforsk: true }) },
    { t: "**Dharma** er plikt, lov og rett levemåte, og ett av fire livsmål sammen med velstand (*artha*), nytelse (*kama*) og moksha. **Ahimsa**, å ikke skade levende vesener, er et viktig ideal. Dharma har tradisjonelt vært ulik etter alder, kjønn og sosial gruppe." },
    { t: "**Kastesystemet** deler inn i fire *varna* og tusenvis av *jati*. Utenfor sto **dalitene**, som ble utsatt for grov diskriminering. Grunnloven i India fra 1950 forbyr «urørbarhet», men diskriminering finnes fortsatt." },
    { t: "**Kritikk innenfra** har en lang historie. Bhakti-poeter avviste kasteskiller, reformatorer på 1800-tallet kjempet mot enkebrenning (*sati*), Gandhi arbeidet for dalitene, og B.R. Ambedkar forlot hinduismen i 1956 og ble buddhist sammen med flere hundre tusen andre." },
    { t: "**Til muntlig:** Bruk ordet *tradisjoner*. Si gjerne «i mange former for hinduisme» og gi eksempler. Skill mellom det filosofiske, det rituelle og det sosiale. I Norge har mange hinduer tamilsk eller nordindisk bakgrunn, og 14 903 var registrert medlem i 2026 (SSB)." }
  ],
  B: `1 # samsara # kretsløpet av fødsel, død og gjenfødsel # =
1 # karma # at handlinger får følger, også i senere liv # =
1 # moksha # frigjøring fra kretsløpet # moksa
1 # puja # tilbedelse med lys, blomster og gaver # pujaen
2 # atman # det innerste selvet i mennesket # =
2 # brahman # den grunnleggende virkeligheten i alt # =
2 # dharma # orden, plikt og rett måte å leve på # =
2 # avatar # en skikkelse guden viser seg i på jorda # avataren|avatarer
3 # bhakti # kjærlig hengivelse til en gud # =
3 # murti # gudebilde som guden kan være til stede i # murtien
3 # ahimsa # ikke å skade levende vesener # =
4 # varna # de fire sosiale hovedgruppene i de gamle tekstene # =
4 # dalit # person fra gruppene som ble regnet som utenfor kastene # daliter|dalitene
4 # advaita # lære om at atman og brahman dypest sett er ett # advaita vedanta`,
  D: `1234 # hindutempel # helligdom = Det innerste rommet, der gudebildet står|murti = Bildet guden kan være til stede i|aarti = Lys som svinges foran guden mens folk synger|gaver = Maten deles etterpå som prasad|klokke = Ringes når man kommer inn for å be|kolam = Pyntet mønster som ønsker velkommen`,
  Q: `1 # Hva er samsara? # Kretsløpet av fødsel og død # Frigjøringen fra kretsløpet ~ Det er moksha.|En hellig elv i Nord-India|En stor gudinne med åtte armer # Alt levende blir født på nytt til det når frigjøring.
1 # Hva er målet for mange hinduer? # Moksha # Karma ~ Karma er følgene av handlinger, ikke et mål.|Samsara|Puja # Moksha betyr frigjøring.
1 # Hva er karma? # At handlinger får følger # Flaks og uflaks som ingen kan påvirke|En straff som gudene finner på|En fast bønn om morgenen # Karma er en lov om sammenheng mellom handling og følge, ikke tilfeldig skjebne.
1 # Hva skjer i en puja? # Man ærer en gud med lys og gaver # Man bekjenner syndene sine for en prest|Man skriver ned nye hellige tekster|Man velger landsbyens leder # Puja kan være hverdagslig foran husalteret eller stor i et tempel.
2 # Hvorfor er det vanskelig å si når hinduismen begynte? # Den har ingen grunnlegger # Den er yngre enn alle kildene|Hinduer teller ikke år|Den oppsto samtidig i alle land # Tradisjonene har vokst sammen over mer enn tre tusen år.
2 # Hva er en avatar i hinduismen? # En skikkelse guden viser seg i # En prest som leder tempelet|Et bilde man bruker på nettet|En person uten kaste # Krishna og Rama er avatarer av Vishnu. Dataordet er lånt fra dette begrepet.
2 # Hva er *prasad*? # Mat som er ofret til guden og deles etterpå # Vann fra Ganges som selges på flaske|En hellig tekst om skapelsen|Prisen man betaler for å få komme inn # Å dele maten er å få del i velsignelsen.
2 # Se på de tre veiene. Hvilken vei følger den som arbeider for andre uten å tenke på belønning? # Karma marga # Jnana marga ~ Det er innsiktens vei.|Bhakti marga ~ Det er hengivelsens vei.|Ingen av dem # Å handle uten å klamre seg til resultatet er et hovedbudskap i Bhagavadgita. # Hvilket ord betyr handling? # hi_veier
3 # Les de to utsagnene. Hva er uenigheten? # Om sjelen og Gud til slutt er ett # Om Krishna finnes i hinduismen|Om man kan bruke bilder i bønn|Om gjenfødsel er mulig # Det første er advaita, det andre en teistisk bhakti-tradisjon. # Se på ordene «én virkelighet» og «smelte sammen». # hi_to
3 # Hvorfor kan man ikke uten videre kalle hinduismen polyteistisk? # Mange ser gudene som sider ved én virkelighet # Hinduer tror ikke på noen guder|Det finnes bare tre guder, og de er like|Ordet kan bare brukes om det gamle Hellas # Noen hinduer tror på mange guder, noen på én høyeste gud, og noen på et upersonlig brahman.
3 # Hva er sammenhengen mellom karma og dharma? # Å leve etter dharma gir gode følger # Dharma opphever karma helt|Karma gjelder bare prester, dharma bare konger|De to ordene betyr det samme # Dharma sier hva som er rett å gjøre. Karma er følgene av det man gjør.
3 # Hva er *darshan*? # Å se guden og bli sett # Å ofre et dyr i tempelet|Å gå rundt en stupa|Å faste i ni dager # Gudebildet er ikke bare et minne. Etter innvielsen kan guden være til stede i det.
3 # Hva sier den indiske grunnloven fra 1950 om «urørbarhet»? # Den er forbudt # Den gjelder bare på landsbygda|Den er en privatsak som staten ikke regulerer|Den er innført for å bevare tradisjonen # Ambedkar ledet komiteen som skrev grunnloven. Diskriminering finnes likevel fortsatt.
34 # Hvorfor konverterte Ambedkar til buddhismen? # Han mente at den avviste kasteskiller # Han ville bli munk i Tibet|Han ble tvunget av britene|Han ønsket flere guder # Han var selv dalit. Konverteringen i 1956 var både religiøs og politisk.
4 # En hindu sier: «Kaste er en sosial skikk, ikke religion.» En annen sier: «Kaste er begrunnet i tekstene.» Hva gjør du med uenigheten? # Viser at begge syn finnes, og hva de bygger på # Velger den første, for den er mest moderne|Velger den andre, for den er mest kritisk|Skriver at hinduer ikke forstår sin egen religion # Forholdet mellom kaste og religion er omstridt også blant forskere.
4 # Hvordan kan læren om karma brukes både til å forsvare og til å kritisere urett? # Den kan forklare ulikhet, men også kreve at man handler rett # Den gjelder bare mennesker som er rike|Den sier at handlinger ikke betyr noe|Den forbyr alle former for kritikk # Noen har brukt karma til å si at fattige har fortjent sin plass. Andre sier at det gir dårlig karma å undertrykke andre.
4 # Hva er de fire livsmålene i klassisk hinduisme? # Dharma, artha, kama og moksha # Fødsel, barndom, alderdom og død|Vishnu, Shiva, Brahma og Devi|Tro, bønn, faste og almisse # Plikt, velstand, nytelse og frigjøring. Et godt liv kan altså romme glede og penger, innenfor rammen av dharma.
4 # Hvorfor kalte Gandhi dalitene *harijan*, «Guds barn», og hvorfor liker mange daliter ikke ordet? # Det var ment vennlig, men kan virke nedlatende # Det betyr fiende på hindi|Det var et navn britene hadde funnet på|Det ble brukt bare om muslimer # Mange foretrekker *dalit*, «knust» eller «undertrykt», fordi ordet setter navn på uretten og er valgt av dem selv.
45 # Mange hinduer i Norge feirer i leide lokaler i helgen og ikke på den nøyaktige festdagen. Hva er dette et eksempel på? # At praksis tilpasses når religion flytter # At hinduismen er i ferd med å forsvinne|At festene ikke har religiøs betydning|At hinduer har gått over til kristendommen # Religion i diaspora endrer seg ofte: helgefester, norskspråklig undervisning og flere tradisjoner under samme tak.
5 # Hva er den mest treffende sammenligningen mellom moksha og kristen frelse? # Begge er endelige mål, men utfrielsen skjer fra ulike ting # De er det samme, bare på to språk|Moksha er et sted, frelsen er en tilstand i naturen|Begge handler om å få et nytt og bedre liv på jorda # Moksha er frihet fra samsara. Kristen frelse er frihet fra synd og død og et liv med Gud. Å si at de er like, skjuler forskjellen.
5 # Hva er en god kritisk innvending mot begrepet «hinduisme»? # Det samler svært ulike tradisjoner under ett navn # Det er et ord hinduer aldri bruker om seg selv|Det er laget for å beskrive buddhismen|Det gjelder bare tempelet i Oslo # Begrepet ble vanlig i britisk tid. Mange hinduer bruker det likevel stolt i dag.`,
  P: `1 # Hinduismen har mange hellige tekster. # Hinduismen har bare én hellig bok.
1 # Mange hinduer har et alter hjemme. # Hinduer kan bare be i et tempel.
2 # Krishna regnes som en avatar av Vishnu. # Krishna er navnet på en hellig elv.
2 # Noen hinduer er vegetarianere, andre spiser kjøtt. # Alle hinduer er vegetarianere.
3 # Bhakti betyr hengivelse til en gud. # Bhakti er regler for handel og eiendom.
3 # Hinduer har ulike syn på om det finnes én eller flere guder. # Alle hinduer er enige om hvor mange guder som finnes.
4 # Kastediskriminering er forbudt i India, men finnes fortsatt. # Kastediskriminering er lovlig etter den indiske grunnloven.
5 # Kritikk av kaste har kommet både innenfra og utenfra. # Kritikk av kaste har bare kommet fra europeere.`,
  A: `234 # Koble begrepet til forklaringen. # Atman = Det innerste selvet|Brahman = Den grunnleggende virkeligheten|Samsara = Kretsløpet av liv|Moksha = Frigjøringen|Dharma = Plikt og orden|Ahimsa = Ikke-vold # Atman og brahman er nøkkelen til mye hinduisk filosofi.
123 # Koble tekst eller fest til innholdet. # Vedaene = De eldste tekstene|Bhagavadgita = Samtale mellom Arjuna og Krishna|Ramayana = Eposet om Rama og Sita|Diwali = Lysfest om høsten|Holi = Fargefest om våren`,
  S: [ { g: "2345", sp: "Hvilken vei til frigjøring passer best?", sp1: "Hvilken vei til frigjøring er dette?", k: ["Handling (karma)", "Innsikt (jnana)", "Hengivelse (bhakti)"], t: `0 # «Jeg gjør plikten min og lar resultatet være Guds.»
0 # «Jeg hjelper naboen uten å vente takk.»
0 # «Å stelle de syke er tjenesten min.»
1 # «Jeg studerer Upanishadene med en lærer.»
1 # «Jeg mediterer for å se at selvet og det høyeste er ett.»
1 # «Uvitenhet er det som binder oss.»
2 # «Jeg synger Krishnas navn hver kveld.»
2 # «Jeg gir blomster til Lakshmi av kjærlighet.»
2 # «Gud er min nærmeste venn.»` } ],
  Y: `345 # Det innerste selvet kalles [atman|avatar|artha]. I advaita er det dypest sett ett med [brahman|dharma|karma]. Frigjøringen fra [samsara|puja|bhakti] heter moksha. # Andre retninger mener at selvet og Gud alltid er to.`,
  M: `345 # Trykk på setningene som generaliserer for mye. # Mange hinduer feirer diwali.|*Hinduer spiser aldri kjøtt.|Noen ser gudene som sider ved brahman.|*Alle hinduer følger kastereglene.|Ganesha er en populær gud. # «Aldri» og «alle» passer dårlig på en så mangfoldig tradisjon.`,
  rask: `Kretsløpet av liv # samsara # moksha|dharma|puja|karma
Frigjøring # moksha # samsara|karma|varna|puja
Handling og følge # karma # atman|murti|bhakti|prasad
Plikt og orden # dharma # moksha|puja|avatar|atman
Det innerste selvet # atman # brahman|avatar|dalit|murti
Gudebilde # murti # mantra|puja|varna|veda
Vishnu på jorda # avatar # guru|dalit|bodhisattva|atman
Ikke-vold # ahimsa # advaita|artha|ashram|atman`
});

/* ============================== BUDDHISME ============================== */
FIG.bu_sann = () => F.flyt(["**Dukkha:** Livet rommer lidelse og utilfredshet", "**Årsaken:** begjær og uvitenhet", "**Opphøret:** lidelsen kan ta slutt", "**Veien:** den åttedelte veien"], { farger: ["rod", "oransje", "gronn", "bla"] });
FIG.bu_retn = () => spalter([["Theravada", "oransje", ["Sri Lanka, Thailand, Myanmar", "palikanon", "munker og nonner viktige", "ideal: arhat"]], ["Mahayana", "gronn", ["Kina, Japan, Korea, Vietnam", "mange nye sutraer", "ideal: bodhisattva", "zen og Det rene land"]], ["Vajrayana", "rod", ["Tibet, Mongolia, Bhutan", "bygger på mahayana", "ritualer, mantraer, lærere (lamaer)"]]]);
FIG.bu_brev = () => kilde("Jeg går til tempelet på Buddhas fødselsdag, gir mat til munkene og prøver å la være å lyve. Meditert har jeg aldri. Det tar vel munkene seg av.", "intervju", TENKT + "buddhist med thailandsk bakgrunn, 54 år");
rel({
  id: "re-buddhisme", navn: "Buddhisme", ikon: "☸️", om: "Lidelsen, veien ut av den og tanken om at ingenting har et fast selv.",
  forklar: () => [
    { t: "Hvorfor er vi så ofte utilfredse, også når alt går bra? Det spørsmålet er utgangspunktet i buddhismen. Siddharta Gautama levde for rundt 2500 år siden i det som i dag er Nepal og Nord-India. Tradisjonen forteller at han forlot et rikt liv, prøvde streng askese og fant **middelveien** mellom dem. Slik ble han **Buddha**, «den våkne».", f: F.bilde("siddharta", { maks: 440 }) },
    { t: "**De fire edle sannhetene** er bygd opp som en legetime: Hva er sykdommen? Hva er årsaken? Kan den kureres? Hva er medisinen?", f: FIG.bu_sann() },
    { t: "**Den åttedelte veien** er medisinen. *Visdom* er rett syn og hensikt. *Etikk* er rett tale, handling og levevei. *Meditasjon* er rett innsats, oppmerksomhet og konsentrasjon. *Rett* betyr her hel og velrettet, og delene øves samtidig. Trykk på eikene i hjulet.", f: F.bilde("attedeltevei", { utforsk: true }) },
    { t: "**Tre kjennetegn** gjelder alt som finnes: Det er foranderlig (*anicca*), det kan ikke gi varig tilfredshet (*dukkha*), og det mangler et fast selv (*anatta*). Her skiller buddhismen seg fra mye hinduisk tenkning, som regner med et evig atman.", f: spalter([["Anicca", "bla", ["Alt forandrer seg."]], ["Dukkha", "rod", ["Ingenting gir varig ro."]], ["Anatta", "lilla", ["Det finnes ikke et fast «jeg»."]]]) },
    { t: "**Gjenfødsel uten sjel?** Mange buddhister bruker bildet av en flamme som tenner et nytt lys: Det er en sammenheng, men ingen ting som flytter seg over. Karma er viljen bak handlingene. **Nirvana** er at begjær, hat og uvitenhet er sluknet." },
    { t: "**De tre juvelene** er Buddha, dharma (læren) og sangha (fellesskapet). Lekfolk følger gjerne fem leveregler: ikke drepe, ikke stjele, ikke misbruke seksualitet, ikke lyve og ikke ruse seg. Mange gir mat til munker og nonner og får **fortjeneste** tilbake.", f: F.bilde("buddhistmunk", { utforsk: true }) },
    { t: "**Retninger:** I theravada er idealet *arhaten*, som når nirvana. I mahayana er det **bodhisattvaen**, som utsetter sin egen endelige frigjøring for å hjelpe andre. Der er også **shunyata** viktig: Alt er tomt for en selvstendig kjerne. Vajrayana er mest utbredt i Tibet. I alle retninger øver mange på **metta**, kjærlig vennlighet.", f: FIG.bu_retn() },
    { t: "**Myter å rydde opp i:** Buddha regnes ikke som en skapergud, men guder og ånder finnes i mange buddhistiske samfunn. Ikke alle mediterer. Buddhister er ikke alltid fredelige: Også buddhismen har vært brukt i nasjonalisme og konflikt. I Norge var 22 802 registrert i 2026 (SSB)." }
  ],
  B: `1 # dukkha # lidelse eller utilfredshet # =
1 # nirvana # tilstanden der begjær, hat og uvitenhet er sluknet # =
1 # sangha # fellesskapet, særlig av munker og nonner # sanghaen
2 # dharma (i buddhismen) # læren Buddha ga videre # dharma|dharmaen
2 # den åttedelte veien # veien ut av lidelsen gjennom visdom, etikk og meditasjon # åttedelte vei|den edle åttedelte veien
2 # middelveien # balansen mellom luksus og streng askese # middelvei
3 # anatta # læren om at det ikke finnes et fast selv # anatman|ikke-selv
3 # anicca # at alt er foranderlig # anitya|forgjengelighet
3 # bodhisattva # en som utsetter sin egen frigjøring for å hjelpe andre # bodhisattvaen
4 # metta # kjærlig vennlighet mot alle levende vesener # =
4 # shunyata # tomhet, at alt mangler en selvstendig kjerne # sunyata|tomhet
4 # arhat # en som har nådd nirvana, idealet i theravada # arhaten`,
  D: `123 # attedeltevei # tale = Å snakke sant og vennlig|handling = Å ikke drepe, stjele eller gjøre urett|levevei = Å tjene til livet uten å skade andre|oppmerksom = Å være bevisst kropp, følelser og tanker|konsentrasjon = Å samle sinnet i meditasjon|syn = Å forstå de fire edle sannhetene
234 # buddhisttempel # stupa = Kuppel med relikvier eller minner, som man går rundt|buddha = Figur som minner om den våkne og læren hans|lotus = Bilde på renhet som vokser opp av gjørma|flagg = Bønner som vinden sprer, særlig i Tibet og Nepal`,
  Q: `1 # Hva betyr tittelen Buddha? # Den våkne # Den allmektige|Den døpte|Guds sønn # Tittelen gjelder en som har våknet til innsikt. Siddharta Gautama er den mest kjente.
1 # Hva er årsaken til lidelsen etter den andre edle sannheten? # Begjær # Uflaks|Sinte guder|At vi ber for lite # Vi klamrer oss til ting som ikke varer. Bak begjæret ligger uvitenhet.
1 # Hva heter målet i buddhismen? # Nirvana # Samsara ~ Det er kretsløpet man vil ut av.|Dukkha|Sangha # Nirvana betyr omtrent «utslokking»: Begjær, hat og uvitenhet slukner.
1 # Hvilke tre områder dekker den åttedelte veien? # Visdom, etikk og meditasjon # Bønn, faste og almisse|Kunst, musikk og dans|Tro, håp og kjærlighet # Inndelingen gjør det lettere å huske de åtte leddene.
2 # Hvorfor blir de fire edle sannhetene sammenlignet med en legetime? # De går fra problem til årsak og behandling # De handler om hvilke urter munker bruker|Buddha var utdannet lege|De ble først brukt på sykehus # Dukkha er sykdommen, begjær årsaken, opphøret er mulig, og veien er behandlingen.
2 # Hva menes med *anatta*? # At det ikke finnes et fast selv # At alle har en evig sjel ~ Det ligner mer på læren om atman.|At ingen bør ha egne meninger|At mennesker er uten verdi # Vi er en strøm av kropp, følelser og tanker som stadig forandrer seg.
2 # Hva er en bodhisattva? # En som vil hjelpe alle til frigjøring # En munk som har gitt opp å meditere|Et tempel med mange etasjer|En straffende gud # Idealet er særlig viktig i mahayana. Avalokiteshvara, medfølelsens bodhisattva, er svært populær.
2 # Hvordan hører lekfolk og munker sammen i mange buddhistiske land? # Lekfolk gir mat, munkene gir undervisning # Munkene arbeider på gårdene til lekfolket|Lekfolk har ikke lov til å møte munker|Munkene betaler lekfolk for å be # Å gi er en god handling som gir fortjeneste. Munker og nonner bevarer læren.
2 # Les intervjuet. Hva er den beste slutningen? # Buddhistisk liv kan være mer enn meditasjon # Dette er ikke en ekte buddhist|Meditasjon er forbudt for lekfolk|De fleste munker lar være å meditere # For mange er gaver, høytider og leveregler kjernen. Bildet av den mediterende buddhisten er delvis formet i Vesten. # Hva gjør personen, og hva gjør personen ikke? # bu_brev
3 # Hva er middelveien? # Balansen mellom nytelse og selvpining # Å være halvt buddhist og halvt hindu|Å meditere midt på dagen|Å velge det flertallet mener # Tradisjonen forteller at Siddharta hadde prøvd både palassliv og streng faste før han fant den.
3 # Hva er theravada og mahayana uenige om? # Hvilke tekster som er hellige # Om Buddha har levd|Om lidelse finnes|Om karma har betydning # Mahayana godtar mange sutraer som theravada ikke regner med. Idealene er også ulike.
3 # Hvordan kan det finnes gjenfødsel når det ikke finnes en sjel? # Det er en årsakskjede, slik én flamme tenner en annen # Sjelen gjemmer seg i kroppen til neste liv|Gud skaper en kopi av personen|Det går ikke, så buddhister avviser gjenfødsel # Det som føres videre, er virkninger av handlinger, ikke et uforandret jeg.
3 # Hva betyr *rett levevei*? # Et arbeid som ikke skader andre # Å bo på landet og dyrke sin egen mat|Å tjene mest mulig og gi alt bort|Å bli munk før man er tretti # Handel med våpen, mennesker og rusmidler er klassiske eksempler på det man bør unngå.
34 # Hvorfor ble spørsmålet om nonner omstridt på 1900- og 2000-tallet? # Den fulle nonneordinasjonen hadde dødd ut i noen tradisjoner # Buddha forbød kvinner å høre læren|Det finnes ingen kvinner som vil bli nonner|Nonner er vanligere enn munker i alle land # Noen vil gjenopprette ordinasjonen med hjelp fra mahayana. Andre mener at det bryter reglene.
4 # Hva er *engasjert buddhisme*? # Å bruke buddhistiske idealer i arbeid for fred og rettferd # Å gifte seg i et buddhistisk tempel|Å meditere minst fem timer om dagen|En regel om at munker må stemme ved valg # Uttrykket knyttes særlig til den vietnamesiske munken Thich Nhat Hanh, som arbeidet for fred under Vietnamkrigen.
4 # Buddhistiske munker har også støttet nasjonalisme og fiendskap mot minoriteter, blant annet i Myanmar. Hvordan bør det omtales? # Som en bruk av religionen, sammen med stemmene som protesterer # Som bevis på at buddhismen egentlig er voldelig|Det bør holdes skjult for å vise respekt|Som noe munkene selv ikke har ansvar for # Ingen religion er bare fredelig eller voldelig. Vis hvem som handler, hvorfor, og hvem som er uenige.
4 # Er buddhismen en religion eller en filosofi? Hva er det beste svaret? # Den har begge sider, og svaret avhenger av definisjonen # Bare filosofi, for buddhister har ingen ritualer|Bare religion, for den har ingen filosofiske tekster|Ingen av delene, for den er en treningsform # Templer, høytider og ordensliv finnes ved siden av avansert filosofi.
45 # Hva er spenningen i å bruke *mindfulness* på arbeidsplasser? # Metoden er løsrevet fra etikken og målet i buddhismen # Metoden har ingen forbindelse til buddhismen|Metoden er forbudt for ikke-buddhister|Metoden krever at man blir munk # Noen ser det som nyttig og universelt. Andre mener at det blir et verktøy for å tåle dårlige forhold.
5 # «Hvis det ikke finnes noe selv, har ingen ansvar.» Hva vil en buddhist typisk svare? # Handlinger får følger selv om selvet er foranderlig # Det stemmer, derfor finnes det ingen etikk i buddhismen|Ansvaret ligger hos gudene|Bare munker har ansvar # Læren om selvet skal svekke egoismen, ikke ansvaret. Personen i morgen henger sammen med den som handler i dag.
5 # Hvilken forskjell mellom buddhismens anatta og Descartes' «Jeg tenker, altså er jeg til» er viktigst? # Descartes finner et sikkert jeg, buddhisten bare tanker som kommer og går # Descartes mener at tanker ikke finnes|Buddhister mener at bare kroppen finnes|Begge konkluderer med at jeget er evig # Sammenligningen er nyttig fordi begge undersøker egen erfaring, men ender ulikt.`,
  P: `1 # Buddha betyr «den våkne». # Buddha betyr «den allmektige».
1 # Etikk er en del av den åttedelte veien. # Den åttedelte veien handler bare om å sitte stille.
2 # Alt er foranderlig etter buddhistisk lære. # Buddhismen lærer at sjelen er evig og uforanderlig.
2 # Mange buddhister mediterer sjelden eller aldri. # Alle buddhister mediterer hver dag.
3 # Bodhisattva-idealet står sterkt i mahayana. # Bodhisattva-idealet er avvist i mahayana.
3 # Zen er en del av mahayana-tradisjonen. # Zen er en egen religion som oppsto i Europa.
4 # Buddhismen kan også bli brukt i nasjonalistiske konflikter. # Buddhister har aldri vært innblandet i konflikter.
5 # Karma handler om viljen bak handlingen. # Karma er en gud som deler ut straff.`,
  A: `234 # Koble begrepet til betydningen. # Dukkha = Lidelse og utilfredshet|Anicca = Foranderlighet|Anatta = Ikke-selv|Sangha = Fellesskapet|Nirvana = Utslokking av begjær|Metta = Kjærlig vennlighet # Anicca, dukkha og anatta er de tre kjennetegnene.
123 # Koble retningen til landet der den er mest utbredt. # Theravada = Thailand|Zen = Japan|Vajrayana = Bhutan|Mahayana med vietnamesisk preg = Vietnam`,
  S: [ { g: "2345", sp: "Theravada, mahayana eller vajrayana?", sp1: "Hvilken retning passer best?", k: ["Theravada", "Mahayana", "Vajrayana"], t: `0 # Bygger på palikanon og avviser senere sutraer
0 # Er størst i Sri Lanka, Thailand og Myanmar
0 # Har arhaten som ideal
1 # Har zen og Det rene land som kjente skoler
1 # Er størst i Kina, Japan, Korea og Vietnam
1 # Er kjent for Lotus-sutraen
2 # Er hovedformen i Tibet og Bhutan
2 # Dalai Lama er den mest kjente læreren
2 # Bruker sandmandalaer og hemmelige ritualer med lærer` },
    { g: "1234", sp: "Hvilken del av den åttedelte veien hører øvelsen til?", sp1: "Visdom, etikk eller meditasjon?", k: ["Visdom", "Etikk", "Meditasjon"], t: `0 # Å forstå de fire edle sannhetene
0 # Å innse at alt forandrer seg
1 # Å la være å lyve om en kollega
1 # Å si nei til en jobb i våpenhandel
1 # Å ikke ta det som ikke er gitt
2 # Å følge pusten uten å bli dratt med av tankene
2 # Å legge merke til sinnet før det tar over
2 # Å samle oppmerksomheten om én ting` } ],
  R: `123 # Sett de fire edle sannhetene i riktig rekkefølge. # Livet rommer lidelse|Lidelsen har en årsak|Lidelsen kan opphøre|Det finnes en vei til opphøret # Problem, årsak, mulighet og metode.`,
  Y: `345 # Alt er foranderlig, altså [anicca|atman|ahimsa]. Vi mangler et fast selv, altså [anatta|advaita|arhat]. Den som klamrer seg til det som ikke varer, møter [dukkha|metta|sangha]. # De tre kjennetegnene henger sammen: Vi lider fordi vi vil at det foranderlige skal være fast.`,
  rask: `Lidelse, utilfredshet # dukkha # nirvana|metta|sangha|sutra
Ikke-selv # anatta # atman|anicca|arhat|metta
Alt forandrer seg # anicca # anatta|dukkha|mantra|karma
Fellesskapet # sangha # sutra|stupa|samsara|zen
Hjelper alle først # bodhisattva # arhat|lama|guru|avatar
Størst i Thailand # theravada # mahayana|zen|vajrayana|sikhisme
Tibetansk buddhisme # vajrayana # theravada|zen|advaita|sjia
Kjærlig vennlighet # metta # dukkha|anicca|karma|stupa`
});

/* ============================== LIVSSYNSHUMANISME ============================== */
FIG.hu_sammen = () => F.tabell([["", "Om Gud", "Om etikk"], ["Ateist", "tror ikke", "sier ingenting"], ["Agnostiker", "kan ikke vite", "sier ingenting"], ["Livssyns­humanist", "lever uten tro på gud", "menneskeverd, fornuft, medfølelse"]]);
rel({
  id: "re-livssynshumanisme", navn: "Livssynshumanisme", ikon: "🧑‍🤝‍🧑", om: "Et livssyn uten gud, med mennesket, fornuften og medfølelsen i sentrum.",
  forklar: () => [
    { t: "Kan man ha faste verdier uten å tro på en gud? Ja, svarer livssynshumanister. **Livssynshumanisme** er et sekulært livssyn der mennesket selv har ansvaret for å gi livet mening og finne ut hva som er rett.", f: rekken([[F.symbol("humanisme", { b: 130 }), "Det lykkelige mennesket, et mye brukt symbol"]], 170) },
    { t: "**Tre ord som blandes sammen:** En ateist tror ikke at det finnes noen gud. En agnostiker mener at vi ikke kan vite det. Begge sier noe om *gud*, men ingenting om hvordan vi bør leve. En livssynshumanist har i tillegg et positivt program.", f: FIG.hu_sammen() },
    { t: "**Virkelighet og kunnskap:** De fleste livssynshumanister er **naturalister**: Verden er den naturlige verden, og mennesket er blitt til gjennom evolusjon. Kunnskap får vi gjennom erfaring, fornuft og vitenskap. Påstander skal kunne prøves og endres." },
    { t: "**Mennesket og etikken:** Alle har lik verdi i kraft av å være mennesker. Etikken bygges på **medfølelse, fornuft og ansvar**, ikke på bud fra en gud. **Autonomi**, retten til å bestemme over seg selv, står sterkt. Mange viser til menneskerettighetene og den gylne regel, og mange tar med hensynet til dyr og natur.", f: spalter([["Fornuft", "bla", ["Hva er godt begrunnet?"]], ["Empati", "rosa", ["Hvordan har den andre det?"]], ["Ansvar", "gronn", ["Ingen andre rydder opp for oss."]]]) },
    { t: "**Praksis:** I Norge er Human-Etisk Forbund, stiftet i 1956, den største organisasjonen. Den tilbyr navnefest, konfirmasjon, vigsel og gravferd, og arbeider for en **sekulær stat** som ikke er knyttet til én religion. Livssynssamfunnene hadde til sammen 159 275 registrerte medlemmer i 2026 (SSB). Trykk på delene i seremonien.", f: F.bilde("humankonfirmasjon", { utforsk: true }) },
    { t: "**Historie:** Røttene går til tenkere i det gamle Hellas og til renessansens humanister, som ofte var kristne. I opplysningstiden ble fornuft og religionskritikk viktig. I 1952 vedtok humanister fra flere land *Amsterdam-erklæringen*, som er fornyet flere ganger.", f: F.tidslinje([[1500, "Renessansehumanister"], [1750, "Opplysningstid"], [1952, "Amsterdam-erklæringen"]], {}) },
    { t: "**Kritikk:** Troende spør gjerne hva menneskeverdet hviler på hvis det ikke er gitt av Gud. Andre mener at humanismen setter mennesket for høyt over andre arter (**antroposentrisme**), eller at den har for stor tro på fornuften (**rasjonalisme**). Humanister svarer at verdier kan begrunnes med erfaring av lidelse og med samtale mellom likeverdige." },
    { t: "**Til muntlig:** Ordet *humanisme* brukes om flere ting. Kristne kan også være humanister i vid forstand, altså opptatt av menneskeverd. **Livssyns**humanisme er det sekulære livssynet. Grunnloven § 2 nevner «vår kristne og humanistiske arv»." }
  ],
  B: `1 # livssynshumanisme # sekulært livssyn med mennesket og fornuften i sentrum # livssynshumanismen|sekulær humanisme|humanetikk|human-etikk
1 # ateist # en som ikke tror at det finnes noen gud # ateisten
1 # empati # evnen til å leve seg inn i hvordan andre har det # empatien|medfølelse
2 # menneskeverd # den like verdien alle har i kraft av å være mennesker # menneskeverdet
2 # sekulær stat # stat som ikke er knyttet til én religion # =
3 # naturalisme # syn på verden der alt har naturlige forklaringer # naturalismen
3 # autonomi # evnen og retten til å bestemme over seg selv # autonomien
3 # renessansehumanisme # interesse for mennesket og antikkens tekster på 1400- og 1500-tallet # renessansehumanismen
4 # antroposentrisme # å sette mennesket i sentrum for all verdi # antroposentrismen
4 # rasjonalisme # å legge stor vekt på fornuften som kilde til kunnskap # rasjonalismen`,
  D: `12 # humankonfirmasjon # tale = Her snakker noen til ungdommene om livet og ansvaret|ungdom = De har gått på kurs om etikk og identitet|bevis = Viser at kurset er fullført|musikk = Fast innslag i seremonien, der andre ville hatt salmer`,
  Q: `1 # Hva er sentralt i livssynshumanismen? # Mennesket og fornuften # Bønn til menneskets skaper|Håpet om gjenfødsel|Lydighet mot en hellig bok # Livssynet er sekulært og legger ansvaret på oss mennesker.
1 # Hvilken organisasjon er den største for livssynshumanister i Norge? # Human-Etisk Forbund # Kirkens Bymisjon|Samarbeidsrådet for tros- og livssynssamfunn|Buddhistforbundet # Forbundet ble stiftet i 1956 og er blant de største av sitt slag i verden.
1 # Hva er en humanistisk navnefest? # En feiring av et nytt barn uten dåp # En fest der man skifter etternavn|En dåp som holdes hjemme|En minnestund for en som er død # Barnet ønskes velkommen med taler, musikk og familie.
1 # Hva skiller livssynshumanismen fra kristendommen? # Den bygger ikke på troen på en gud # Den er mot menneskerettighetene|Den har ingen verdier|Den feirer ingen overganger i livet # Mange verdier er felles, men begrunnelsen er en annen.
2 # Hva har livssynshumanismen som ateisme alene ikke har? # Et syn på etikk og menneskeverd # Et krav om å gå på møter hver uke|En tro på at mennesket er udødelig|Et forbud mot religion # Ateisme sier bare at man ikke tror på noen gud. # Se på den siste kolonnen. # hu_sammen
2 # Hvor henter livssynshumanister etikken sin fra? # Fornuft, erfaring og medfølelse # Åpenbaringer i hellige bøker|Horoskop og stjernetegn|Det flertallet mener til enhver tid # Verdier må begrunnes med argumenter andre kan prøve.
2 # Hvorfor var mange av renessansens humanister kristne? # Humanisme betydde interesse for mennesket og antikken # De visste ikke hva ordet kristen betydde|De fleste var ateister i hemmelighet|Kirken påla alle å bli humanister # Erasmus av Rotterdam er et godt eksempel. Det sekulære livssynet kom senere.
2 # Hva mener en naturalist? # Verden kan forklares uten overnaturlige krefter # Naturen er en gud som bør tilbes|Bare det man selv har sett, er virkelig|Alt i naturen er godt for mennesket # Naturalisme er vanlig blant livssynshumanister.
2 # Hva var formålet da humanister fra flere land møttes i Amsterdam i 1952? # Å formulere felles grunnverdier # Å starte en ny kirke|Å skrive en hellig bok|Å forby religion i Europa # Erklæringen er fornyet, blant annet i 2002 og 2022.
3 # En kristen sier: «Uten Gud er alt tillatt.» Hva er et typisk humanistisk svar? # Vi kan begrunne moral med hva som skader og hjelper mennesker # Ja, derfor bør vi ikke ha regler|Moral er bare smak og behag for alle|Gud finnes, men bryr seg ikke om moral # Humanister viser til empati, fornuft og at samfunn trenger felles normer.
3 # Hva er spørsmålet i innvendingen om *antroposentrisme*? # Om mennesket får for stor plass på bekostning av natur og dyr # Om mennesket er skapt på den sjette dagen|Om for få mennesker får stemme|Om humanister misliker mennesker # Mange humanister svarer med å utvide omsorgen til alle som kan lide.
3 # Hvorfor er mange livssynshumanister for en sekulær stat? # Staten skal behandle alle livssyn likt # De vil at staten skal være ateistisk|De vil stenge kirkene|De mener at staten er hellig # En sekulær stat er ikke det samme som en stat mot religion. Også mange troende ønsker den.
3 # Hvilken påstand er en vanlig misforståelse? # Livssynshumanister har ingen verdier # Livssynshumanister har egne seremonier|Livssynshumanister kan samarbeide med troende|Livssynshumanister er uenige om en del spørsmål # Livssynet er nettopp et sett av verdier, med menneskeverd øverst.
34 # Mange foreldre velger humanistisk konfirmasjon selv om de ikke er medlemmer. Hva viser det? # At ritualer kan ha verdi uten et bestemt livssyn # At de har konvertert|At konfirmasjon er påbudt ved lov|At seremonien egentlig er kristen # Overgangsritualer samler familien og markerer at noen blir voksne. Funksjonen kan være viktigere enn læren.
4 # Hva er det sterkeste argumentet *mot* at menneskeverdet må begrunnes religiøst? # Mennesker med ulike livssyn trenger en felles begrunnelse # Religiøse mennesker tror ikke på menneskeverd|Menneskeverdet ble funnet opp i 1956|Fornuften er lik hos alle dyr # Verdenserklæringen fra 1948 lot med vilje begrunnelsen stå åpen, så ulike tradisjoner kunne slutte seg til.
4 # Hva er det sterkeste argumentet *for* at humanismen trenger å svare på hva menneskeverdet hviler på? # Lik verdi følger ikke av det vitenskapen kan måle # Naturen viser at alle er like sterke|Humanister er ikke gode mennesker|Ingen har noen gang spurt om det # Evolusjonen forteller hvordan vi ble til, ikke hvorfor vi bør behandle hverandre som likeverdige. Det må begrunnes på en annen måte.
4 # En humanist og en buddhist er enige om å redusere lidelse. Hvor kan de være uenige? # Om karma og gjenfødsel # Om lidelse er vondt|Om mennesker kan gjøre noe|Om vi bør være vennlige # Felles etikk kan hvile på ulike virkelighetssyn.
45 # Hvordan svarer mange livssynshumanister på spørsmålet om meningen med livet? # Mening er noe mennesker skaper sammen # Meningen er gitt av universet før vi blir født|Spørsmålet er forbudt å stille|Meningen er å leve så lenge som mulig # Kjærlighet, arbeid, kunst og ansvar kan gi mening selv om livet er endelig.
5 # Grunnloven § 2 sier at verdigrunnlaget «forblir vår kristne og humanistiske arv». Hva er en *kritisk* innvending? # Formuleringen kan få andre livssyn til å føle seg utenfor # Loven gjør Norge til en ateistisk stat|Loven sier at alle må være medlem av kirken|Humanisme er ikke nevnt i loven # Forsvarere svarer at setningen beskriver historien, og at samme paragraf forplikter staten på demokrati, rettsstat og menneskerettigheter.
5 # Kan livssynshumanismen kalles en religion? Hva er det faglig beste svaret? # Etter en funksjonell definisjon har den mange fellestrekk # Ja, fordi alle organisasjoner er religioner|Nei, fordi den ikke har noen seremonier|Ja, fordi humanister ber til mennesket # Den gir mening, fellesskap og ritualer. Etter en substansiell definisjon med det hellige er den ikke religion, og de fleste humanister avviser ordet.`,
  P: `1 # Livssynshumanister lever uten tro på en gud. # Livssynshumanister ber til mennesket som gud.
1 # Human-Etisk Forbund tilbyr både vigsel og gravferd. # Human-Etisk Forbund tilbyr bare konfirmasjon.
2 # En ateist kan ha svært ulike verdier. # Alle ateister er livssynshumanister.
2 # Mange kristne kaller seg humanister i vid forstand. # Kristne kan ikke være opptatt av menneskeverd.
3 # En sekulær stat kan verne om religionsfriheten. # En sekulær stat må forby religion.
3 # Humanister kan være uenige om dyrs rettigheter. # Humanister har samme svar på alle etiske spørsmål.
4 # Livssynshumanismen har fått kritikk for å sette mennesket i sentrum. # Livssynshumanismen blir aldri kritisert.
5 # Etikk kan begrunnes uten henvisning til en gud. # Alle filosofer er enige om at etikk krever en gud.`,
  A: `234 # Koble livssynet til kjernen. # Ateisme = Det finnes ingen gud|Agnostisisme = Vi kan ikke vite om Gud finnes|Livssynshumanisme = Mennesket har ansvar og lik verdi|Naturalisme = Alt har naturlige forklaringer|Panteisme = Gud er i alt som finnes|Deisme = Gud skapte verden, men griper ikke inn`,
  S: [ { g: "2345", sp: "Hvem ville trolig sagt dette?", sp1: "Hvem ville trolig sagt dette?", k: ["Livssynshumanist", "Agnostiker", "Kristen"], t: `0 # «Vi har dette ene livet, og vi har ansvar for hverandre.»
0 # «Etikk bygger på medfølelse og fornuft, ikke på bud ovenfra.»
0 # «Mening er noe vi skaper sammen, uten hjelp fra en gud.»
1 # «Om det finnes en gud, kan ingen vite.»
1 # «Jeg lar gudsspørsmålet stå åpent.»
1 # «Både troende og ateister hevder mer enn de kan vite.»
2 # «Menneskeverdet er gitt av Gud, som skapte oss i sitt bilde.»
2 # «Nåden er større enn feilene mine.»
2 # «Jesu oppstandelse gir håp også i døden.»` } ],
  Y: `345 # Den som ikke tror på noen gud, er [ateist|deist|panteist]. Den som i tillegg bygger etikken på menneskeverd og fornuft, er [livssynshumanist|agnostiker|teolog]. Kritikere spør om dette synet blir for [antroposentrisk|polyteistisk|bokstavelig], altså for menneskesentrert. # Å kunne gjengi kritikk er like viktig som å kunne gjengi læren.`,
  M: `345 # Trykk på argumentene som en livssynshumanist kan bruke uten å vise til Gud. # *Alle kan føle smerte, derfor bør vi unngå å påføre den.|Mennesket er skapt i Guds bilde.|*Hvis reglene skal gjelde for alle, må de kunne begrunnes for alle.|Budene ble gitt på Sinai.|*Vi vet av erfaring hva krenkelser gjør med folk. # De tre viser til sårbarhet, gjensidighet og erfaring.`
});

/* ============================== SAMMENLIGNING ============================== */
FIG.sa_tab = () => spalter([["Kristendom", "lilla", ["Virkelighet: Gud og skaperverket", "Problem: synd", "Mål: frelse"]], ["Islam", "gronn", ["Virkelighet: én Gud, skaperen", "Problem: å glemme Gud", "Mål: paradis"]], ["Hinduisme", "oransje", ["Virkelighet: samsara og brahman", "Problem: uvitenhet", "Mål: moksha"]], ["Buddhisme", "gul", ["Virkelighet: alt er i endring", "Problem: begjær", "Mål: nirvana"]], ["Livssynshumanisme", "bla", ["Virkelighet: naturen", "Problem: urett og lidelse", "Mål: et godt liv her"]]], { pause: .2 });
FIG.sa_abraham = () => F.bilde("abraham", { navn: true, maks: 380 });
FIG.sa_oppgave = () => kilde("Hinduismen og kristendommen er egentlig like. Begge har én gud i tre: Brahma, Vishnu og Shiva er det samme som Faderen, Sønnen og Den hellige ånd.", "Fra en elevtekst", TENKT + "elev på VG3");
rel({
  id: "re-sammenligning", navn: "Å sammenligne livssyn", ikon: "⚖️", om: "Likheter og forskjeller mellom østlige og vestlige tradisjoner, uten å rangere.",
  forklar: () => [
    { t: "«Alle religioner er egentlig like.» «Religioner er helt forskjellige.» Begge setningene er for enkle. Å **sammenligne** er å velge ett tema, se på det samme hos to eller flere, og forklare både likheter og forskjeller.", f: F.flyt(["Velg et tema, for eksempel menneskesyn", "Beskriv hver tradisjon med dens egne ord", "Finn likheter", "Finn forskjeller", "Forklar hvorfor, og ta forbehold"]) },
    { t: "Et nyttig grep er tre spørsmål: **Hvordan er virkeligheten? Hva er problemet? Hva er målet?** Det første gjelder **virkelighetssynet**. Læren om målet, frelse eller frigjøring, heter **soteriologi**. Oversikten er forenklet. Bak hver linje er det uenighet.", f: FIG.sa_tab() },
    { t: "**Abrahamittiske** religioner (jødedom, kristendom og islam) deler troen på én Gud som handler i historien, profeter og hellige skrifter. De er uenige om Jesus, om hvilken åpenbaring som er endelig, og om hvordan mennesket får del i frelsen.", f: FIG.sa_abraham() },
    { t: "Religioner fra **India** (hinduisme, buddhisme, jainisme og sikhisme) deler begreper som karma og gjenfødsel, men bruker dem ulikt. Buddhismen avviser et evig selv. Sikhismen er monoteistisk, avviser kaste og legger vekt på arbeid, deling og likeverd.", f: F.bilde("langar", { maks: 420 }) },
    { t: "**Tid og historie:** Det sies ofte at vestlige religioner ser tiden som en linje og østlige som et hjul. Det fanger noe, men er grovt: Kirkeåret går også i ring, og buddhister snakker om historiens gang. Bruk slike modeller med forbehold.", f: spalter([["Lineær tid", "bla", ["skapelse → historie → fullendelse", "ett liv"]], ["Syklisk tid", "oransje", ["oppkomst → undergang → ny oppkomst", "mange liv"]]]) },
    { t: "**Etikk:** Den gylne regel finnes i mange tradisjoner. Det viser et felles utgangspunkt, men ikke at alle er enige om hva regelen krever i konkrete saker.", f: F.bilde("gyldenregel", { utforsk: true }) },
    { t: "**Hva sier religionene om hverandre?** Troende i samme religion kan ha ulike syn på andre religioner. Tre ord hjelper deg å sortere dem.", f: spalter([["Eksklusivisme", "rod", ["Bare én religion er sann."]], ["Inklusivisme", "oransje", ["Min er sann, men andre kan ha del i sannheten."]], ["Pluralisme", "gronn", ["Flere religioner kan være likeverdige veier."]]], { pause: .3 }) },
    { t: "**Vanlige feller:** 1) Å bruke kristne begreper på alt, som «hinduismens bibel». 2) Å tvinge fram likheter. 3) Å la én tradisjon være målestokk. 4) Å glemme at forskjellene *innenfor* en religion kan være større enn mellom to.", f: FIG.sa_oppgave() }
  ],
  B: `1 # abrahamittiske religioner # jødedom, kristendom og islam, som alle viser til Abraham # abrahamittisk|abrahamittisk religion
2 # syklisk tid # tanken om at verden går i kretsløp # syklisk
2 # lineær tid # tanken om at historien går fra en start mot et mål # lineær
2 # menneskesyn # oppfatning av hva et menneske er og hva det er verdt # menneskesynet
2 # virkelighetssyn # oppfatning av hva som finnes, og hvordan verden henger sammen # virkelighetssynet
3 # eksklusivisme # tanken om at bare én religion er sann # eksklusivismen
3 # inklusivisme # tanken om at egen religion er sann, men at andre kan ha del i sannheten # inklusivismen
3 # pluralisme # tanken om at flere religioner kan være likeverdige veier # pluralismen|religiøs pluralisme
4 # langar # gratis fellesmåltid i sikhismens gudshus # =
4 # soteriologi # lære om frelse eller frigjøring # =`,
  Q: `1 # Hvilke tre religioner kalles abrahamittiske? # Jødedom, kristendom og islam # Hinduisme, buddhisme og sikhisme|Kristendom, shinto og taoisme|Islam, hinduisme og jainisme # Alle tre viser til Abraham (Ibrahim) som forfar eller forbilde i troen.
1 # Hvilket begrep er felles for hinduisme og buddhisme? # Karma # Treenighet|Tawhid|Halakha # Begge har også samsara, men de er uenige om hva som gjenfødes.
1 # Hva er første skritt i en god sammenligning? # Å velge et felles tema # Å finne ut hvilken religion som er best|Å telle medlemmene|Å skrive ned bare likhetene # Uten et felles tema sammenligner du epler og pærer.
1 # Hvilken tradisjon er monoteistisk og har røtter i India? # Sikhismen # Buddhismen|Islam ~ Islam er monoteistisk, men oppsto på Den arabiske halvøya.|Taoismen # Guru Nanak la grunnlaget rundt år 1500 i Punjab.
2 # Se på oversikten. Hva skiller buddhisme og kristendom i synet på hva som er *problemet*? # Begjær mot synd # Uvitenhet mot fattigdom|Ingen av dem mener at det finnes et problem|Kristendommen har ingen lære om det # Problemet henger sammen med løsningen: Begjær må slukne, synd må tilgis. # Les linjen «Problem» i begge rutene. # sa_tab
2 # Hva er jøder, kristne og muslimer uenige om når det gjelder Jesus? # Hvem han var # Om han het Jesus|Om han var jøde|Om han levde før Moses # Guds sønn for kristne, profet for muslimer, og for de fleste jøder en jødisk lærer uten religiøs særstilling.
2 # Hvorfor er uttrykket «islams prest» om en imam upresist? # En imam har ikke samme rolle som en prest med sakramenter # Islam har ingen ledere av noe slag|Imamer må være katolikker|Prest er et ord som er forbudt i Norge # Begreper hentet fra én religion kan gi feil bilde av en annen. Forklar heller hva imamen gjør.
2 # Hva kan den gylne regel vise i en sammenligning? # At tradisjoner kan dele en etisk grunntanke # At alle religioner har samme lære|At kristendommen er kilden til all moral|At etikk er uten betydning i religion # Regelen finnes i ulike ordlyder. Den sier lite om uenighet i konkrete saker.
3 # Les elevteksten. Hva er hovedfeilen? # Den presser to ulike læresetninger til å bli like # Den nevner for få guder|Den skulle handlet om buddhisme|Den bruker for mange fagord # Trimurti er tre guder med ulike oppgaver, og læren er ikke sentral for alle hinduer. Treenigheten sier at Gud er én i tre personer. # Er forholdet mellom de tre det samme i begge? # sa_oppgave
3 # En kristen mener at bare de som tror på Jesus, blir frelst. Hva kalles synet? # Eksklusivisme # Pluralisme|Inklusivisme|Synkretisme # Inklusivisten ville sagt at også andre kan ha del i Guds nåde. Pluralisten ser flere likeverdige veier.
3 # Et kjent bilde er at religionene er ulike stier til samme fjelltopp. Hvilket syn uttrykker det? # Pluralisme # Eksklusivisme|Ateisme|Fundamentalisme # Kritikere spør hvem som står høyt nok til å se at det er samme topp.
3 # Hva er den viktigste forskjellen på gjenfødsel i hinduisme og buddhisme? # Buddhismen avviser at et fast selv flytter med # Hinduismen avviser at handlinger betyr noe|Bare buddhister kan gjenfødes som dyr|Det finnes ingen forskjell # Atman (evig selv) mot anatta (ikke-selv) er et klassisk sammenligningspunkt.
3 # Hvorfor er «vestlige» og «østlige» religioner et problematisk skille? # Religionene har oppstått og spredt seg på tvers av skillet # Alle religioner er fra Asia, så ordene er like|Ingen vet hvor India ligger|Øst og vest er religiøse symboler # Kristendom og islam oppsto i Vest-Asia, og buddhister finnes i alle verdensdeler. Læreplanen bruker ordene, men du bør vise at du ser svakheten.
34 # Hva har dåp, bar mitsva og humanistisk konfirmasjon til felles? # De er overgangsritualer # De er sakramenter|De krever tro på Gud|De holdes ved samme alder # Ritualene markerer at noen får ny plass i fellesskapet. Innhold og begrunnelse er ulike.
4 # Hvordan kan du sammenligne synet på døden i islam og livssynshumanisme uten å favorisere? # Beskrive begge med deres egne begrunnelser # Spørre hvem som har best trøst å gi|Forklare hvorfor den ene er mer realistisk|Bruke islam som målestokk for begge # Islam lærer oppstandelse og dom. Humanister ser gjerne døden som slutten og legger vekt på minner og ettermæle.
4 # «Buddhismen er mer fredelig enn islam.» Hva er det faglige problemet? # Påstanden generaliserer og sammenligner idealer med nyheter # Buddhismen har ingen tekster om fred|Man har ikke lov til å si noe om fred|Islam er yngre enn buddhismen # Begge tradisjoner har fredsidealer, og begge har vært brukt i konflikter.
4 # Hva er et godt eksempel på ulikhet *innenfor* en religion som er større enn ulikheten mellom to? # En sufi og en kristen mystiker kan ha mer til felles enn to muslimer # Alle kristne er likere hverandre enn noen andre|To jøder er alltid uenige om alt|Hinduer og buddhister har samme gud # Mystikere i flere religioner beskriver lengsel etter å forenes med Gud. Slike likheter på tvers er verdt å nevne, med forbehold.
45 # Du skal sammenligne menneskesynet i kristendom og buddhisme. Hvilken disposisjon er best? # Verdi, problem og mål hos begge, og så forklaring # Alt om kristendommen først, deretter alt om buddhismen|En liste over høytider i begge|Først hva jeg synes, så hva de tror # Samme kategorier for begge gjør at leseren ser likhetene og forskjellene.
5 # En forsker advarer mot å lete etter «hellige bøker» i alle religioner. Hvorfor? # Muntlig tradisjon kan være like viktig # Bøker er forbudt i de fleste religioner|Bare kristne kan lese|Tekster kan ikke sammenlignes # I samisk religion, mange afrikanske religioner og lenge også i vedisk tradisjon ble kunnskapen båret muntlig.
5 # Hva mister vi hvis vi sier at alle religioner er veier til samme mål? # De troendes egne ulike mål # Muligheten til å se noen likheter|Respekten for religion|Navnene på gudene # Nirvana, moksha og paradis er ikke tre navn på det samme. Å ta forskjellene på alvor er også en form for respekt.`,
  P: `1 # Islam og kristendom er begge monoteistiske. # Islam er polyteistisk og kristendom monoteistisk.
1 # Sikhismen har egne hellige skrifter. # Sikhismen er en gren av islam.
2 # Buddhisme og hinduisme har ulike syn på selvet. # Buddhisme og hinduisme lærer det samme om selvet.
2 # Overgangsritualer finnes i mange livssyn. # Overgangsritualer finnes bare i kristendommen.
3 # En pluralist mener at flere religioner kan være likeverdige veier. # En pluralist mener at bare én religion er sann.
3 # Forskjeller innenfor en religion kan være store. # Forskjeller finnes bare mellom religioner.
4 # Kategorier som «østlig» og «vestlig» er grove forenklinger. # Kategoriene «østlig» og «vestlig» følger nøyaktige grenser.
5 # En god sammenligning kan romme både likheter og forskjeller. # En god sammenligning må ende med en vinner.`,
  A: `123 # Koble tradisjonen til gudshuset. # Kristendom = Kirke|Islam = Moské|Jødedom = Synagoge|Sikhisme = Gurdwara|Hinduisme = Mandir # Buddhister har templer, klostre og stupaer, og ordet varierer med landet.
2345 # Koble tradisjonen til det endelige målet. # Buddhisme = Nirvana|Hinduisme = Moksha|Kristendom = Evig liv med Gud ved nåde|Livssynshumanisme = Et godt og meningsfullt liv her og nå # Målene henger sammen med hva tradisjonen mener er menneskets grunnproblem.`,
  S: [ { g: "1234", sp: "Hvilken tradisjon hører begrepet til?", sp1: "Hvilken tradisjon hører begrepet til?", k: ["Jødedom", "Islam", "Hinduisme", "Buddhisme"], t: `0 # halakha
0 # Yom kippur
0 # Talmud
1 # tawhid
1 # zakat
1 # hijra
2 # brahman
2 # avatar
2 # varna
3 # anatta
3 # bodhisattva
3 # De fire edle sannhetene` },
    { g: "345", sp: "Eksklusivisme, inklusivisme eller pluralisme?", sp1: "Hvilket syn på andre religioner er dette?", k: ["Eksklusivisme", "Inklusivisme", "Pluralisme"], t: `0 # «Bare vår vei fører til frelse.»
0 # «De andre tar feil og må omvende seg.»
0 # «Sannheten er åpenbart hos oss og ingen andre steder.»
1 # «Vår tro er den fulle sannheten, men andre har fått glimt av den.»
1 # «Guds nåde kan nå også dem som ikke kjenner vår religion.»
2 # «Religionene er likeverdige svar på det samme mysteriet.»
2 # «Ingen religion har rett til å kalle seg den eneste veien.»` } ],
  Y: `345 # Jødedom, kristendom og islam er [abrahamittiske|polyteistiske|sykliske] religioner. Buddhismen deler læren om [karma|arvesynd|pakten] med hinduismen, men avviser et evig [selv|liv|hat]. # Sammenligningen må få fram både slektskap og brudd.`,
  rask: `Gudshus i sikhismen # gurdwara # moské|mandir|synagoge|stupa
Mål i buddhismen # nirvana # paradis|moksha|frelse|umma
Mål i hinduismen # moksha # nirvana|hajj|nåde|sabbat
Fellesmåltid, sikher # langar # iftar|nattverd|kiddusj|prasad
Bare én sann vei # eksklusivisme # pluralisme|inklusivisme|ateisme|synkretisme
Flere likeverdige veier # pluralisme # eksklusivisme|teisme|deisme|askese
Tiden går i ring # syklisk # lineær|statisk|evig|sekulær`
});
}
