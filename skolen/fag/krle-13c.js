/* Religion og etikk VG3, del 3: eksistens, dialog, etikk, teknologi og filosofi. */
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

/* ============================== ETISKE MODELLER ============================== */
FIG.mo_fem = () => spalter([["Pliktetikk", "bla", ["Hvilken regel gjelder?", "Kant"]], ["Konsekvensetikk", "oransje", ["Hva fører det til?", "Bentham, Mill"]], ["Dydsetikk", "gronn", ["Hva ville et godt menneske gjort?", "Aristoteles, Konfucius"]], ["Nærhetsetikk", "rosa", ["Hva trenger den andre av meg?", "Løgstrup, Levinas"]], ["Diskursetikk", "lilla", ["Hva kan alle berørte godta?", "Habermas"]]], { pause: .15 });
FIG.mo_saar = () => F.tabell([["Modell", "Styrke", "Svakhet"], ["Plikt", "verner den enkelte", "hva når to plikter kolliderer?"], ["Konsekvens", "tar følgene på alvor", "flertallet kan ofre mindretallet"], ["Dyd", "ser hele mennesket", "gir få klare svar"], ["Nærhet", "ser den sårbare", "hva med dem langt borte?"], ["Diskurs", "alle blir hørt", "ikke alle kan snakke for seg"]]);
FIG.mo_portrett = () => rekken([[F.filosof("kant", { b: 110 }), "Immanuel Kant"], [F.filosof("mill", { b: 110 }), "John Stuart Mill"], [F.filosof("aristoteles", { b: 110 }), "Aristoteles"]], 125);
FIG.mo_trikk = () => F.bilde("trikk", { maks: 420 });
rel({
  id: "re-modeller", navn: "Fem etiske modeller", ikon: "🧮", om: "Plikt, konsekvens, dyd, nærhet og diskurs: hva de spør om, og hvor de svikter.",
  forklar: () => [
    { t: "**Moral** er det vi mener er rett og galt i praksis. **Etikk** er å tenke systematisk over moralen: Hvorfor er dette rett? En etisk modell er et par briller. Den får fram noe og gjør noe annet uskarpt.", f: FIG.mo_fem() },
    { t: "**Pliktetikk:** En handling er rett når den følger en regel som bør gjelde for alle. Immanuel Kant kalte dette **det kategoriske imperativ**. Han la til at mennesker alltid må behandles som *mål i seg selv*, aldri *bare* som et middel. Det er kjernen i tanken om menneskeverd.", f: FIG.mo_portrett() },
    { t: "**Konsekvensetikk:** Det rette er det som gir best følger. **Utilitarismen** til Jeremy Bentham og John Stuart Mill sier: størst mulig lykke for flest mulig. *Handlingsutilitarisme* vurderer hver handling, *regelutilitarisme* spør hvilke regler som gir best følger over tid. **Trikkeproblemet** prøver tanken: Skal du lede trikken over på et spor der én dør, for å redde fem?", f: FIG.mo_trikk() },
    { t: "**Dydsetikk:** Aristoteles spør hva slags menneske vi bør bli. En **dyd** (også skrevet *dygd*) er en god egenskap som øves opp, og den ligger gjerne på **den gylne middelvei**: Mot er midt mellom feighet og dumdristighet. Også Konfucius og mange religioner legger vekt på karakter.", f: F.tabell([["For lite", "Passe", "For mye"], ["feighet", "**mot**", "dum­dristighet"], ["gjerrighet", "**gavmildhet**", "sløsing"]]) },
    { t: "**Nærhetsetikk:** Knud Ejler Løgstrup skrev at vi alltid holder noe av den andres liv i våre hender. Emmanuel Levinas mente at den andres *ansikt* stiller et krav til oss før vi rekker å tenke på regler. Ansvaret oppstår i møtet.", f: F.bilde("samtale", { maks: 360 }) },
    { t: "**Diskursetikk:** Jürgen Habermas (1929–2026) mente at en norm er gyldig når alle som berøres, kunne godtatt den i en fri samtale. Kravet er at alle får delta, og at det beste argumentet vinner, ikke den sterkeste. Modellen passer godt i lagarbeid og politikk.", f: F.flyt(["Alle berørte får delta", "Ingen blir presset", "Det beste argumentet teller", "Normen gjelder når alle kan godta den"], { farger: ["lilla", "lilla", "lilla", "gronn"] }) },
    { t: "**Kritikk:** Ingen av modellene er uten problemer. Derfor kombinerer vi dem. En god drøfting viser hva de er enige om, hvor de skiller lag, og hva det kommer av.", f: FIG.mo_saar() },
    { t: "**Flere ord du trenger:** Et **etisk dilemma** er et valg der minst to verdier står mot hverandre. Ordene i tabellen hjelper deg å si presist hva folk er uenige om.", f: F.tabell([["Begrep", "Forklaring"], ["egenverdi", "verdi noe har i seg selv, ikke som middel"], ["sinnelags­etikk", "hensikten bak handlingen teller mest"], ["etisk relativisme", "rett og galt avhenger av kultur eller person"]]) },
    { t: "**Slik bruker du dem til muntlig:** 1) Hva er dilemmaet, og hvem berøres? 2) Hva sier to eller tre modeller? 3) Hva er svakheten ved hvert svar? 4) Konkluder med forbehold. Vis at *begrunnelsen* er viktigere enn svaret.", f: F.bilde("etikk", { utforsk: true, maks: 460 }) }
  ],
  B: `1 # pliktetikk # en handling er rett når den følger en regel som bør gjelde for alle # pliktetikken|deontologi
1 # konsekvensetikk # en handling er rett når den gir best følger # konsekvensetikken|utilitarisme
1 # dydsetikk # det viktige er hva slags menneske man er og øver seg på å bli # dydsetikken|dygdsetikk|dygdsetikken|dydetikk
2 # nærhetsetikk # ansvaret oppstår i møtet med et annet menneske # nærhetsetikken
2 # diskursetikk # en norm er gyldig når alle berørte kunne godtatt den i en fri samtale # diskursetikken
2 # etisk dilemma # valg der minst to verdier står mot hverandre # =
3 # det kategoriske imperativ # Kants krav om å handle etter regler som kan gjelde for alle # kategorisk imperativ|kategoriske imperativ
3 # utilitarisme # lære om størst mulig lykke for flest mulig # utilitarismen
3 # den gylne middelvei # balansen mellom for mye og for lite av en egenskap # gylne middelvei
4 # egenverdi # verdi noe har i seg selv, ikke som middel # egenverdien
4 # sinnelagsetikk # etikk som legger vekt på hensikten bak handlingen # sinnelagsetikken
4 # etisk relativisme # synet at rett og galt avhenger av kultur eller person # relativisme|relativismen`,
  D: `1234 # etikk # plikt = Spør hvilken regel som bør gjelde for alle|konsekvens = Spør hva som gir best følger for flest mulig|dyd = Spør hvilke egenskaper man bør øve opp|naerhet = Spør hva den andre trenger av deg nå`,
  Q: `1 # Hva spør en konsekvensetiker om? # Hva handlingen fører til # Hvilken regel som gjelder for alle ~ Det spør pliktetikeren om.|Hva slags menneske man bør være ~ Det spør dydsetikeren om.|Hva flertallet har vedtatt i en lov # Følgene avgjør. Hensikten er mindre viktig.
1 # Hvilken tenker knyttes til pliktetikken? # Immanuel Kant # John Stuart Mill ~ Han var utilitarist.|Aristoteles ~ Han står bak dydsetikken.|Knud Ejler Løgstrup ~ Han er kjent for nærhetsetikk. # Kant levde i Königsberg på 1700-tallet.
1 # Hva er en dyd? # En god egenskap man øver opp # En lov som er vedtatt av kongen|En handling uten noen følger|En regel som gjelder for bare én person # Mot, ærlighet og måtehold er klassiske eksempler.
1 # Hva er forskjellen på moral og etikk? # Etikk er å tenke systematisk over moralen # Moral gjelder religiøse, etikk gjelder ikke-religiøse|Moral er lovens krav, etikk er det vi føler|Det er ingen forskjell i faglig språkbruk # Moral er normene vi lever etter. Etikk er refleksjonen over dem.
2 # Hva mener Kant med å behandle mennesker som mål i seg selv? # De har verdi i seg selv og må aldri bare brukes som middel # De må alltid få det som de vil i alle saker|De skal vurderes etter hvor nyttige de er|De må selv sette seg tydelige mål i livet # Du kan godt få hjelp av noen, for eksempel en baker. Men du kan ikke lure eller utnytte.
2 # Hva er forskjellen på handlings- og regelutilitarisme? # Den ene vurderer enkelthandlingen, den andre regelen # Den ene er for religiøse, den andre for ateister|Den ene teller penger, den andre teller mennesker|Den ene er en pliktetikk, den andre en dydsetikk # Regelutilitaristen kan avvise en løgn som hjelper nå, fordi en regel om å lyve ville skadet tilliten.
2 # Hva er mot etter læren om den gylne middelvei? # Balansen mellom feighet og dumdristighet # Det motsatte av å tenke seg om først|Å alltid velge det farligste alternativet|Å gjøre det samme som flertallet gjør # For lite blir feighet, for mye blir dumdristighet.
2 # Hva krever diskursetikken? # At alle berørte får delta i en fri samtale # At den som kan mest, tar avgjørelsen alene|At flertallet får bestemme uten å begrunne det|At alle følger den eldste tradisjonen de har # Ingen skal presses, og argumentene skal kunne prøves av alle.
2 # Hva er Løgstrups etiske fordring? # Et krav om å ta vare på den delen av den andres liv som vi har makt over # Et krav om å følge loven til punkt og prikke|Et krav om å regne ut summen av lykke|Et krav om å tenke på seg selv først # Vi holder noe av den andres liv i hendene, og det gir oss ansvar uten at noen har bedt om det.
3 # Hvilken modell ligger bak argumentet «Tenk om alle gjorde det»? # Pliktetikk # Nærhetsetikk|Dydsetikk|Diskursetikk # Det er en hverdagslig form av det kategoriske imperativ: Kan regelen gjelde for alle?
3 # Hvorfor kan utilitarismen true mindretallet? # Summen av lykke kan øke selv om noen få ofres # Den teller bare de rikes lykke og velstand|Den forbyr mindretallet å stemme ved valg|Den bygger på at noen folk er mer verdt # Mill forsøkte å løse det ved å legge vekt på rettigheter og på kvaliteten i lykken.
3 # Hva er en vanlig innvending mot nærhetsetikken? # Den sier lite om ansvaret for mennesker vi aldri kommer til å møte # Den er for opptatt av regler og lover|Den mangler ethvert syn på ansvar|Den krever at man regner ut alle følger # Klima, handel og flyktninger gjelder folk langt borte. Forsvarere sier at møtet kan være begynnelsen på et videre ansvar.
3 # Hvilken innvending rammer diskursetikken? # Dyr, små barn og framtidige mennesker kan ikke delta # Den tillater at de sterkeste bestemmer alt|Den krever at man tror på en gud|Den ble laget for bare ett bestemt land # Andre må tale på deres vegne, og det er vanskelig å gjøre rettferdig.
3 # Hva ville Kant sagt om å lyve for å unngå bråk? # Løgn kan ikke bli en regel for alle # Løgn er rett så lenge ingen får vite om det|Løgn er rett når den gjør flest mulig glade|Løgn er en dyd som må øves i passe mengde # Hvis alle løy når det passet, ville ingen tro på noen, og løgnen ville ikke virke.
34 # Hva er sinnelagsetikk? # Å legge vekt på hensikten bak handlingen # Å legge vekt på antallet som får det bedre|Å legge vekt på hva naboene mener er rett|Å legge vekt på om handlingen lykkes # «Han mente det godt» er et sinnelagsargument. Det kan forklare, men ikke alltid forsvare.
4 # I trikkeproblemet nekter noen å trekke i spaken. Hvilken begrunnelse er *pliktetisk*? # Ingen skal brukes som middel, heller ikke for å redde flere andre # Det er uansett for sent til å redde alle fem|Den ene kan være viktigere enn de fem andre|Et modig menneske handler alltid raskt # Å la noe skje er for mange noe annet enn å gjøre det. Konsekvensetikeren vil spørre om forskjellen betyr noe når utfallet er verre.
4 # Hvordan kan en pliktetiker og en konsekvensetiker komme til *samme* svar? # Regelen kan både være riktig og gi gode følger # De bruker samme modell under to ulike navn|Pliktetikeren endrer regelen når følgene er dårlige|Konsekvensetikeren følger loven uansett # Begge kan mene at vi bør holde løfter: Den ene fordi det er en plikt, den andre fordi tillit gir gode følger.
4 # To plikter kolliderer: å holde på en hemmelighet og å hjelpe en venn i fare. Hva viser det om pliktetikken? # Den mangler en enkel regel for å rangere plikter # Den er ubrukelig og bør ikke læres bort|Den sier at man alltid skal tie stille|Den er egentlig en form for konsekvensetikk # Senere pliktetikere, som W.D. Ross, mener at noen plikter veier tyngre i en bestemt situasjon.
4 # Hva er forskjellen på etisk relativisme og toleranse? # Man kan være tolerant og likevel mene at noe er galt # Relativisme er å være streng, toleranse er å være snill|Toleranse krever at man ikke mener noe selv|Relativisme betyr at menneskerettighetene er absolutte # Relativisten sier at det ikke finnes noe felles mål for rett og galt. Den tolerante godtar at andre er uenige.
45 # En klasse bruker bare konsekvensetikk på alle dilemmaer. Hva mister de? # Blikket for rettigheter, for karakteren vår og for båndene mellom oss # Muligheten til å snakke om hva som skjer etterpå|Muligheten til å ta hensyn til mange mennesker|Blikket for hva handlingen fører til i praksis # Modellene utfyller hverandre. De tre andre svarene er nettopp det konsekvensetikken får fram.
5 # Hva er mest presist om forholdet mellom Kants imperativ og den gylne regel? # Kant spør om en regel for alle, ikke om egne ønsker # De er det samme, og Kant siterte Bibelen|Den gylne regel gjelder bare for kristne|Kants regel handler om følger, den gylne om plikt # Den gylne regel tar utgangspunkt i hva *jeg* ønsker. Kant ville at regelen skulle kunne gjelde uavhengig av hva noen liker.
5 # Hvordan kan man best forsvare at vi trenger flere modeller? # Ulike modeller fanger opp ulike moralske hensyn # Da kan man alltid finne et svar man liker|Da slipper man å ta stilling til saken|Da blir alle svar like godt begrunnet # Å velge modell etter ønsket svar er misbruk. Å prøve svaret mot flere modeller gjør det bedre begrunnet.`,
  P: `1 # Pliktetikk legger vekt på regler som bør gjelde for alle. # Pliktetikk legger mest vekt på følgene.
1 # Dydsetikk handler om karakter. # Dydsetikk handler om å telle hvor mange som får det bedre.
2 # Utilitarismen er en form for konsekvensetikk. # Utilitarismen er en form for pliktetikk.
2 # Nærhetsetikk tar utgangspunkt i møtet mellom mennesker. # Nærhetsetikk tar utgangspunkt i statens lover.
3 # To modeller kan gi samme svar med ulik begrunnelse. # To etiske modeller gir alltid motsatte svar.
3 # Diskursetikken krever at ingen presses. # Diskursetikken lar den sterkeste avgjøre.
4 # Alle modellene har kjente svakheter. # Pliktetikken er den eneste modellen uten svakheter.
5 # En etisk konklusjon kan være godt begrunnet uten å være den eneste mulige. # I et ekte dilemma finnes det alltid ett svar uten ulemper.`,
  A: `123 # Koble modellen til spørsmålet. # Pliktetikk = Hvilken regel bør gjelde for alle?|Konsekvensetikk = Hva blir følgene?|Dydsetikk = Hva slags menneske vil jeg være?|Nærhetsetikk = Hva trenger den andre av meg?|Diskursetikk = Hva kan alle berørte godta?
345 # Koble tenkeren til kjernen. # Kant = Mennesket er mål i seg selv|Mill = Størst mulig lykke for flest mulig|Aristoteles = Den gylne middelvei|Løgstrup = Vi holder noe av den andres liv i hendene|Levinas = Den andres ansikt stiller et krav|Habermas = Gyldige normer må tåle en fri samtale`,
  S: [ { g: "12", sp: "Hvilken modell ligger bak argumentet?", k: ["Plikt", "Konsekvens", "Dyd"], t: `0 # «Et løfte er et løfte.»
0 # «Man skal ikke lyve, punktum.»
0 # «Regelen gjelder for meg også.»
1 # «Da får flest mulig det bra.»
1 # «Det kommer til å skade flere enn det hjelper.»
1 # «Ingen blir lei seg hvis vi gjør det på denne måten.»
2 # «En ærlig person ville sagt det.»
2 # «Jeg vil øve på å være tålmodig.»
2 # «Slik blir man et modig menneske.»` },
    { g: "345", sp: "Hvilken modell ligger bak argumentet?", k: ["Plikt", "Konsekvens", "Nærhet", "Diskurs"], t: `0 # «Hun har rett til å få vite sannheten, uansett hva den fører til.»
0 # «Vi kan ikke bruke ham som et middel for å nå målet vårt.»
1 # «Ordningen gir kortere ventetid for tusenvis av pasienter.»
1 # «Skadene i dag er mindre enn skadene vi unngår senere.»
2 # «Da jeg så ansiktet hans, skjønte jeg at jeg måtte bli.»
2 # «Han stolte på meg. Det holder som grunn.»
3 # «De som bor der, må få være med og bestemme.»
3 # «Regelen er god fordi alle fikk lagt fram argumentene sine.»`, hint: "Se etter nøkkelord: rett, følger, møtet, være med å bestemme." } ],
  R: `234 # Sett arbeidet med et dilemma i en god rekkefølge. # Finn ut hva dilemmaet er, og hvem som berøres|Beskriv verdiene som står mot hverandre|Vurder saken med to eller tre modeller|Pek på svakheter ved svarene|Konkluder med begrunnelse og forbehold # Den som konkluderer først, leter lett bare etter støtte for svaret.`,
  Y: `345 # Kravet om å handle etter regler som kan gjelde for alle, heter [det kategoriske imperativ|den gylne middelvei|den etiske fordring]. Synet at rett er det som gir størst lykke for flest, er [utilitarisme|relativisme|sinnelagsetikk]. Dyden ligger ofte [midt mellom|over|utenfor] to ytterpunkter. # Kant, Mill og Aristoteles i tre setninger.`,
  M: `345 # Tenkt diskusjon om en venn som har jukset på eksamen. Trykk på setningene som er konsekvensetiske. # Juks er galt, uansett hvem som gjør det.|*Hvis vi sier fra, kan hun miste studieplassen.|En god venn er ærlig.|*Hvis ingen sier fra, mister alle tilliten til karakterene.|Jeg så hvor redd hun var. # De to merkede viser til følger, men peker i hver sin retning. Samme modell kan altså gi argumenter for begge valg.`,
  rask: `Følgene avgjør # konsekvens # plikt|dyd|diskurs|nærhet
Regel for alle # plikt # konsekvens|nærhet|diskurs|dyd
Karakter og øving # dyd # plikt|konsekvens|diskurs|nærhet
Møtet med den andre # nærhet # dyd|diskurs|plikt|konsekvens
Fri samtale for alle # diskurs # nærhet|dyd|konsekvens|plikt
Kategorisk imperativ # Kant # Mill|Løgstrup|Platon|Hume
Den gylne middelvei # Aristoteles # Kant|Bentham|Levinas|Habermas
Lykke for flest # Mill # Kant|Løgstrup|Konfucius|Levinas`
});

/* ============================== ETIKK I PRAKSIS ============================== */
FIG.et_chat = () => F.chat([["Mina", "Du må love å ikke si det til noen."], ["Jonas", "Lover. Hva er det?"], ["Mina", "Jeg har ikke spist ordentlig på flere uker. Ikke si det til mamma."]]);
FIG.et_vekt = () => F.flyt(["Hva er saken?", "Hvem berøres, også de som ikke er til stede?", "Hvilke verdier står mot hverandre?", "Hva sier modellene?", "Hva kan jeg stå for, og hva er prisen?"]);
FIG.et_bilde = () => kilde("La ut bildet av deg fra festen. Alle syntes det var kjempegøy! Slapp av, du er jo ikke gjenkjennelig (nesten).", "post", TENKT + "melding til en venn");
rel({
  id: "re-etikk", navn: "Etikk i relasjoner og på nett", ikon: "🧭", om: "Løfter, grenser, identitet og kommunikasjon: ekte dilemmaer sett med flere modeller.",
  forklar: () => [
    { t: "En venn forteller deg en hemmelighet, og så skjønner du at vennen din er i fare. Løftet drar én vei, omsorgen en annen. Det er et **etisk dilemma**: Minst to viktige verdier står mot hverandre, og alle valg har en pris.", f: FIG.et_chat() },
    { t: "Begynn alltid med å **finne problemet**. Hva er det egentlig vi må velge mellom? Hvem berøres? Mange svar går i surr fordi folk snakker om ulike spørsmål.", f: FIG.et_vekt() },
    { t: "**Hemmeligheten sett med modellene:** Pliktetikeren spør om plikten til å holde løfter kan veie tyngre enn plikten til å hjelpe. Konsekvensetikeren ser på faren ved å tie. Nærhetsetikeren hører hva Mina egentlig ber om. Når liv og helse står i fare, er de fleste enige om at voksne må få vite." },
    { t: "**Kommunikasjon på nett** har egne problemer: Vi ser ikke ansiktet til den andre, innholdet kan spres for alltid, og spøk leses som alvor. Å dele bilder av andre uten **samtykke** krenker **integriteten** deres, altså retten til å ha grenser for kropp, tanker og privatliv.", f: FIG.et_bilde() },
    { t: "**Samtykke** er også kjernen i nære relasjoner. Et ja som er presset fram, er ikke et ja. Overgrep er alltid ansvaret til den som begår det, aldri til den som blir utsatt. Alarmtelefonen 116 111 svarer hele døgnet.", f: spalter([["Frivillig", "gronn", ["uten press"]], ["Informert", "bla", ["man vet hva man sier ja til"]], ["Kan trekkes tilbake", "oransje", ["også underveis"]], ["Konkret", "lilla", ["gjelder bare det man sa ja til"]]], { pause: .3 }) },
    { t: "**Identitet:** Hvem bestemmer hvem du er? Navn, tro, legning, kjønn og bakgrunn blir ofte tema i grupper. Diskursetikken minner om at den det gjelder, må få snakke selv. **Anerkjennelse** er å bli sett som den man er og som likeverdig.", f: F.bilde("familier", { utforsk: true, maks: 440 }) },
    { t: "**Kulturer er uenige**, og folk innad er det også: Hvor mye bestemmer familien over valg av utdanning og partner? Man kan legge vekt på *autonomi* (selvbestemmelse) eller *lojalitet* og fellesskap. Tvangsekteskap er forbudt, men mye av det vanskelige ligger mellom råd og press. Å bestemme over noen «til deres eget beste» kalles **paternalisme**.", f: spalter([["Autonomi", "bla", ["Jeg velger selv", "fare: ensomhet og press om å lykkes"]], ["Lojalitet", "oransje", ["Vi velger sammen", "fare: den enkelte blir ikke hørt"]]], { pause: .3 }) },
    { t: "**Å tie eller si fra:** Mange yrker har **taushetsplikt**. Samtidig har alle **avvergeplikt**: Man må prøve å hindre alvorlige lovbrudd når det er mulig. En **norm** er en forventning om hva man bør gjøre, og noen ganger er normen å tie. Å gjøre det man mener er rett når det koster, er **moralsk mot**." },
    { t: "**Til muntlig:** Bruk en konkret sak. Si hvilke verdier som kolliderer, prøv minst to modeller, og vis at du ser prisen ved ditt eget svar. Det er drøftingen som vurderes, ikke hva du mener." }
  ],
  B: `1 # samtykke # frivillig og informert ja, som kan trekkes tilbake # samtykket
1 # verdi # noe vi mener er viktig og verdt å ta vare på # verdien|verdier
2 # norm # regel eller forventning om hvordan man bør handle # normen|normer
2 # integritet # retten til å ha grenser for kropp, tanker og privatliv # integriteten
2 # anerkjennelse # å bli sett som den man er, og som likeverdig # anerkjennelsen
3 # lojalitet # å stå ved og støtte dem man hører sammen med # lojaliteten
3 # paternalisme # å bestemme over noen «til deres eget beste» # paternalismen
3 # taushetsplikt # plikt til å tie om det man får vite i en rolle # taushetsplikten
4 # moralsk mot # å gjøre det man mener er rett, selv om det koster # =
4 # avvergeplikt # plikt til å hindre alvorlige lovbrudd når man kan # avvergeplikten`,
  Q: `1 # Hva er et etisk dilemma? # Et valg der viktige verdier står mot hverandre, og alt har en pris # Et valg der det ene alternativet er forbudt ved lov|Et spørsmål som bare filosofer kan svare på|En krangel mellom to som ikke liker hverandre # Er det ene alternativet klart galt, er det en fristelse, ikke et dilemma.
1 # Hva må til for at et samtykke skal være gyldig? # Det må være frivillig # Det må være skrevet på papir og signert|Det må være gitt minst ett døgn i forveien|Det gjelder for alltid når det først er gitt # Det må også være informert, og det kan når som helst trekkes tilbake.
1 # Hvilken verdi står på spill når noen deler et privat bilde av deg uten å spørre? # Integritet # Nysgjerrighet|Effektivitet|Høflighet # Integritet handler om grensene dine og hvem som får bestemme over dem.
1 # Hvem har ansvaret når noen blir utsatt for et overgrep? # Den som begår overgrepet # Den som ble utsatt, hvis nei ikke ble sagt tydelig|Begge to, siden det alltid er to parter i en sak|Vennene som var på samme fest # Det gjelder uansett hva den utsatte hadde på seg, drukket eller gjort.
2 # Se på samtalen mellom Mina og Jonas. Hvilke verdier kolliderer? # Å holde løfter og å ta vare på # Ærlighet og god oppførsel ved bordet|Rettferdighet og lik lønn for likt arbeid|Religionsfrihet og ytringsfrihet # Jonas har gitt et løfte, men det Mina forteller, kan være farlig. # Hva har Jonas lovet, og hva ser han nå? # et_chat
2 # Hva kan Jonas gjøre som ivaretar *både* tilliten og omsorgen? # Si til Mina at han må fortelle det til en voksen, og bli med henne # Love at han aldri skal si det, uansett hvor syk hun blir|Fortelle det til klassen, så flere kan hjelpe henne|Late som om han ikke har lest meldingen hennes # Åpenhet om hva han gjør, gjør bruddet på løftet mindre. Helsesykepleier, foreldre eller lærer kan hjelpe videre.
2 # Les meldingen om bildet. Hva mangler? # Samtykke fra den som er på bildet # En forklaring på hvem som tok bildet|En advarsel til dem som skal se på bildet|Et bedre bilde uten uskarpe områder # «Alle syntes det var gøy» sier ingenting om hva den avbildede mener. # Hvem ble spurt, og hvem ble ikke spurt? # et_bilde
2 # Hva er paternalisme? # Å bestemme over noen fordi man mener det er til deres eget beste # Å la være å bry seg om hva andre gjør|Å kreve at fedre skal ha mer fri fra jobben|Å følge rådene fra foreldrene sine frivillig # Det kan være rett overfor små barn og galt overfor voksne som forstår hva de velger.
3 # Hvorfor er det lettere å såre på nett enn ansikt til ansikt, sett med nærhetsetikken? # Vi ser ikke hvordan den andre reagerer # Folk på nett har tykkere hud enn andre|Språket på nett har ingen betydning for noen|Reglene for god oppførsel gjelder ikke på nett # Ansiktet minner oss om den andres sårbarhet. Uten det forsvinner noe av kravet.
3 # En pliktetiker vurderer en hvit løgn om en gave. Hva er kjernen i vurderingen? # Om det å lyve når det passer, kan være en regel for alle # Hvor glad giveren blir av å høre løgnen|Hvor mye gaven har kostet i butikken|Om noen kommer til å oppdage løgnen senere # De tre andre handler om følger eller omstendigheter.
3 # Hvordan vil diskursetikken vurdere en gruppechat som lager regler for hva som er lov å dele? # Reglene er gode hvis alle fikk være med på dem # Reglene er gode hvis de er strenge nok|Reglene er gode hvis den eldste har laget dem|Regler for en gruppechat er uten etisk betydning # Også den som sjelden sier noe, og den som er blitt såret, må bli hørt.
3 # Foreldre vil at sønnen skal ta over firmaet. Han vil bli sykepleier. Hvilke verdier kolliderer? # Autonomi og lojalitet # Ærlighet og sparsommelighet|Ytringsfrihet og personvern|Toleranse og likegyldighet # Begge verdiene kan være ekte og viktige for *ham*. Dilemmaet ligger ofte inne i personen selv.
34 # Når er det riktig å kalle familiens råd for *press*? # Når et nei får følger som man har grunn til å frykte # Når rådet er noe man er uenig i|Når rådet gjelder jobb, penger eller partner|Når rådet blir gitt mer enn én gang # Trusler om utestengelse, vold eller økonomisk straff gjør valget ufritt.
4 # En venn ber deg si hva du *egentlig* synes om troen hennes. Hvilket svar viser både ærlighet og respekt? # Si at du er uenig, og forklare hvorfor uten å latterliggjøre # Si at du er enig, siden religion er et følsomt tema|Si at det er tull, siden ærlighet alltid er viktigst|Si at du ikke har lov til å mene noe om andres tro # Å respektere en person er ikke det samme som å være enig med henne.
4 # En influenser skriver åpent om en venns sykdom «for å hjelpe andre». Hva er det sterkeste argumentet *mot*? # Vennens historie brukes som et middel # Det er kjedelig for følgerne å lese om sykdom|Sykdom er et tema som ikke hører hjemme på nett|Innlegget kan gi influenseren flere følgere # Kants tanke om mål i seg selv treffer her. Med et reelt samtykke ville vurderingen endret seg.
4 # Du ser at en medelev blir fryst ut, men er redd for å bli den neste. Hvilket begrep passer best på det som kreves? # Moralsk mot # Paternalisme|Etisk relativisme|Taushetsplikt # Å gjøre det rette når det koster. Dydsetikeren vil si at mot øves i små situasjoner først.
4 # En skeiv elev blir «støttet» av klassekamerater som forteller andre om det uten å spørre. Hva er den etiske feilen? # De tar fra eleven retten til å fortelle selv # De burde sagt det til hele skolen med en gang|De er for opptatt av andres identitet til å være venner|De har brutt en lov om taushetsplikt for elever # Hensikten kan være god, men autonomien krenkes. Det kan også utsette eleven for fare.
4 # Hva er en god konsekvensetisk grunn til *ikke* å dele et rykte som er sant? # Skaden kan bli stor og kan ikke tas tilbake # Det er alltid galt å snakke om andre mennesker|Sannheter er alltid mindre viktige enn løgner|Et rykte som er sant, er ikke lenger et rykte # Sannhet er ikke det eneste hensynet. Pliktetikeren vil heller spørre om en regel om å dele alt sant kan gjelde for alle.
45 # Hvorfor kan «jeg tuller bare» være etisk utilstrekkelig? # Hensikten opphever ikke virkningen på den andre # Humor er aldri tillatt i etikken|Det er bare den som ler, som kan vurdere en spøk|Spøker har ingen avsender og dermed ikke noe ansvar # Sinnelagsetikk og konsekvensetikk trekker i hver sin retning her. Å høre på den som ble rammet, er et godt første steg.
5 # To venner er dypt uenige om abort. Hvilken framgangsmåte er etisk best begrunnet? # Lytte, gjengi den andres syn riktig og så si sitt eget # La den som blir mest opprørt, få det siste ordet|Unngå hverandre til en av dem skifter mening|Finne ut hvem av dem som har flest på sin side # Diskursetikken krever at argumentene høres, og nærhetsetikken at personen blir sett. Målet er ikke nødvendigvis enighet.
5 # «Alle kulturer har sin moral, så vi kan ikke kritisere tvangsekteskap.» Hva er den beste innvendingen? # Ofrene i kulturen er ofte selv uenige i praksisen # Vår egen kultur har aldri gjort noe galt|Kulturer har ingen innvirkning på moral|Tvangsekteskap finnes ikke lenger i verden # Relativismen gjør kulturen ensartet og overhører mindretallet. Menneskerettighetene sier dessuten at ekteskap krever fritt samtykke fra begge.`,
  P: `1 # Et samtykke kan trekkes tilbake. # Et samtykke gjelder for alltid når det er gitt.
1 # Et dilemma har minst to verdier som står mot hverandre. # Et dilemma har alltid ett klart riktig svar.
2 # Den som deler et bilde, har ansvar for å ha spurt. # Det er opp til den avbildede å oppdage at bildet er delt.
2 # Man kan respektere en person og være uenig i troen hennes. # Å være uenig i noens tro er å krenke personen.
3 # God hensikt fjerner ikke alltid ansvaret for skaden. # Med god hensikt er man uten ansvar for det som skjer.
3 # Lojalitet og selvbestemmelse kan begge være viktige verdier. # Lojalitet er alltid mindre verdt enn selvbestemmelse.
4 # Det kan være rett å bryte et løfte når noens liv er i fare. # Et løfte må alltid holdes, også når noens liv er i fare.
5 # Enkeltpersoner i en kultur kan være uenige om normene. # Alle i en kultur er enige om hva som er rett og galt.`,
  A: `234 # Koble situasjonen til verdien som krenkes mest. # Et privat bilde deles uten å spørre = Integritet|En voksen datter får ikke velge utdanning = Autonomi|En elev får dårligere karakter på grunn av navnet = Likeverd|En kamerat lyver om hvor pengene ble av = Ærlighet|En syk nabo blir sittende alene = Omsorg`,
  S: [ { g: "1234", sp: "Hvilken modell bruker personen? Saken: Skal du si fra om at en kollega stjeler?", sp1: "Saken: Skal du si fra om at en kollega stjeler? Hvilken modell brukes?", k: ["Plikt", "Konsekvens", "Dyd", "Nærhet"], t: `0 # «Tyveri er galt, uansett hvem som gjør det.»
0 # «Jeg har skrevet under på at jeg skal melde fra.»
1 # «Hvis ingen sier fra, kan butikken gå konkurs.»
1 # «Hun mister jobben, men ti andre får beholde sin.»
2 # «Jeg vil være en som tør å være ærlig.»
2 # «Feighet blir til en vane hvis jeg tier.»
3 # «Jeg må først snakke med henne og høre hvordan hun har det.»
3 # «Hun så så redd ut. Jeg kan ikke bare gå fra henne.»` },
    { g: "345", sp: "Dilemma eller fristelse?", sp1: "Er dette et dilemma eller en fristelse?", k: ["Dilemma", "Fristelse"], t: `0 # Å fortelle en venn sannheten og såre henne, eller tie og svikte ærligheten # To verdier kolliderer
0 # Å bryte et løfte for å hindre at noen blir skadet # To plikter kolliderer
0 # Å passe en syk far eller ta drømmejobben i en annen by # Omsorg mot eget liv
0 # Å overtale en pasient eller respektere at hen sier nei til behandling # Omsorg mot selvbestemmelse
1 # Å beholde en lommebok man fant, selv om navnet står i # Det rette er klart, men det frister å la være
1 # Å skrive av på prøven når læreren går ut # Det rette er klart
1 # Å dele et sårende rykte for å få latter # Det finnes ingen viktig verdi på den andre siden
1 # Å la en annen få skylden for noe man selv har gjort # Det rette er klart, men koster` } ],
  Y: `345 # Å bestemme over noen til deres eget beste kalles [paternalisme|relativisme|autonomi]. Et ja som er presset fram, er ikke et gyldig [samtykke|dilemma|norm]. Å gjøre det rette når det koster, krever [moralsk mot|taushetsplikt|toleranse]. # Bruk begrepene når du forklarer hvorfor en sak er vanskelig.`,
  L: [ { g: "345", tittel: "Jobbintervjuet", tekst: `Tenkt eksempel:

Sanna søker jobb i en familiebedrift. I intervjuet spør sjefen om hun er religiøs. Sanna er aktiv i en menighet, men sier: «Ikke spesielt.»

Etterpå sier broren: «Du burde sagt sannheten. Å lyve om hvem du er, er å svikte deg selv.»
Venninnen sier: «Han har ikke lov til å spørre om det. Du gjorde det som trengtes for å få jobben.»
Moren sier: «Hvordan har du det med det nå?»`, q: `Hvilken etisk modell ligger nærmest det broren sier? # Dydsetikk # Konsekvensetikk|Diskursetikk|Utilitarisme # Han er opptatt av hva løgnen gjør med hvem hun er. Man kan også høre en plikt til ærlighet i det han sier.
Hvilken modell ligger nærmest det moren sier? # Nærhetsetikk # Pliktetikk|Utilitarisme|Diskursetikk # Hun begynner med datteren og ikke med en regel eller et resultat.
Hvorfor har venninnen et poeng om spørsmålet fra sjefen? # Arbeidsgivere kan normalt ikke innhente opplysninger om livssyn # Det er forbudt å være religiøs på jobben|Alle må oppgi livssyn til staten i stedet|Religion har ingen betydning for noen # Likestillings- og diskrimineringsloven setter grenser for hva arbeidsgivere kan spørre om. Det finnes unntak, for eksempel for enkelte stillinger i trossamfunn.
Hvem har brukt et konsekvensargument? # Venninnen # Broren|Moren|Ingen av dem # «Det som trengtes for å få jobben» viser til resultatet.` } ]
});

/* ============================== TEKNOLOGI OG MENNESKEVERD ============================== */
FIG.te_crispr = () => F.flyt(["Behandle syke: endringen gjelder bare pasienten", "Endre et embryo: endringen går i arv", "Forbedre friske: hvem bestemmer hva som er «bedre»?"], { farger: ["gronn", "oransje", "rod"] });
FIG.te_ki = () => F.chat([["Bruker", "Skal jeg få lån?"], ["Banken", "Systemet sier nei."], ["Bruker", "Hvorfor?"], ["Banken", "Det kan vi ikke forklare. Slik er modellen."]]);
FIG.te_tab = () => F.tabell([["Spørsmål", "Verdi som står på spill"], ["Får jeg vite hvorfor?", "autonomi"], ["Behandles vi likt?", "rettferdighet"], ["Hvem har ansvaret?", "ansvar"], ["Blir jeg et middel?", "menneskeverd"]]);
rel({
  id: "re-teknologi", navn: "Teknologi og menneskeverd", ikon: "🤖", om: "Genredigering, kunstig intelligens og omsorg: Hva skjer med mennesket når vi kan stadig mer?",
  forklar: () => [
    { t: "I 2018 fortalte en kinesisk forsker at han hadde endret genene til tvillinger før de ble født (**genredigering**). Forskere over hele verden protesterte, og han ble dømt til fengsel. At vi *kan* noe, svarer ikke på om vi *bør*.", f: FIG.te_crispr() },
    { t: "**Menneskeverd** betyr at alle har samme verdi, uavhengig av evner, helse og nytte. Mennesket er aldri bare et middel, det vil si noe med **instrumentell verdi**. Begrunnelsene er ulike: skapt i Guds bilde (jødedom og kristendom), Guds forvalter (islam), det felles levende (flere østlige tradisjoner), fornuft og sårbarhet (humanismen). Konklusjonen kan likevel deles.", f: F.bilde("menneskerett", { utforsk: true, maks: 420 }) },
    { t: "**Gen- og bioteknologi:** Fosterdiagnostikk kan gi trygghet og behandling. Kritikere frykter et **sorteringssamfunn** og spør hva det sier til dem som lever med en diagnose. Tilhengere legger vekt på kvinnens **autonomi** og på å unngå alvorlig sykdom.", f: spalter([["Taler for", "gronn", ["trygghet og behandling", "den gravides autonomi"]], ["Taler mot", "oransje", ["sorteringspress", "signalet til dem som lever med en diagnose"]]], { pause: .3 }) },
    { t: "**Kunstig intelligens** kan finne kreft tidlig og oversette mellom språk. Den kan også videreføre fordommer i dataene den er trent på (**algoritmisk skjevhet**), og ta avgjørelser ingen kan forklare. Spørsmålet om **ansvar** blir vanskelig når ingen enkeltperson har bestemt.", f: FIG.te_ki() },
    { t: "**Å bruke modellene:** Konsekvensetikeren veier gevinst mot risiko. Pliktetikeren spør om noen blir bare et middel. Dydsetikeren spør hva teknologien gjør med oss: Blir vi mer eller mindre omsorgsfulle? Nærhetsetikeren spør om en robot kan *møte* et menneske. Diskursetikeren spør hvem som fikk være med å bestemme.", f: FIG.te_tab() },
    { t: "**Religiøse stemmer** er delt også her. Den katolske kirke avviser abort etter fosterdiagnostikk og forskning som ødelegger embryoer. Mange jøder legger stor vekt på plikten til å helbrede. Mange muslimske lærde godtar assistert befruktning innenfor ekteskapet. Buddhister spør gjerne om hensikten og om lidelsen." },
    { t: "**Transhumanismen** vil bruke teknologi til å overskride menneskets grenser, for eksempel aldring. Kritikere spør om sårbarhet og død også er en del av det å være menneske, og hvem som får råd." },
    { t: "**Til muntlig:** Skill mellom *behandling* og *forbedring*, og mellom *hva som er mulig, lovlig og rett*. **Føre-var-prinsippet** sier at usikkerhet om alvorlig skade er grunn til forsiktighet. Motargumentet er at det også har en pris å la være. **Teknologideterminisme** er troen på at teknologien styrer uansett. Da glemmer man at mennesker velger." }
  ],
  B: `1 # menneskeverd # den like verdien alle har, uavhengig av evner og nytte # menneskeverdet
1 # kunstig intelligens # datasystemer som løser oppgaver som ellers krever menneskelig tenkning # KI|AI|kunstig intelligens
2 # genredigering # å endre arvestoffet målrettet, for eksempel med CRISPR # genredigeringen
2 # fosterdiagnostikk # undersøkelser av fosteret for å finne sykdom eller egenskaper # fosterdiagnostikken
2 # føre-var-prinsippet # å være forsiktig når alvorlig skade er mulig, men usikker # føre var|føre-var
3 # transhumanisme # ideen om å overskride menneskets grenser med teknologi # transhumanismen
3 # sorteringssamfunn # samfunn der noen liv velges bort på grunn av egenskaper # sorteringssamfunnet
3 # algoritmisk skjevhet # at et datasystem behandler grupper ulikt på grunn av dataene # =
4 # instrumentell verdi # verdi noe har som middel til noe annet # =
4 # teknologideterminisme # troen på at teknologien alene styrer samfunnet # teknologideterminismen`,
  Q: `1 # Hva betyr menneskeverd? # At alle har samme verdi, uansett evner, helse og nytte # At de flinkeste har høyest verdi i samfunnet|At mennesker er sterkere enn andre arter|At alle har like mye penger og eiendom # Verdien kan ikke fortjenes eller mistes.
1 # Hva er forskjellen på behandling og forbedring? # Behandling retter på sykdom, forbedring øker friske evner # Behandling er dyrt, mens forbedring er gratis|Behandling skjer på sykehus, forbedring skjer på skolen|Behandling er for barn, forbedring er for voksne # Grensen kan være uklar, for eksempel når det gjelder vaksiner, briller og veksthormon.
1 # Hva sier føre-var-prinsippet? # Vær forsiktig når alvorlig skade er mulig # Ta sjansen når gevinsten er stor nok for mange|Vent alltid til alle andre har prøvd først|Forby all teknologi som er yngre enn ti år # Usikkerhet er da en grunn til å vente eller begrense, ikke til å fortsette som før.
1 # Hvorfor vakte de genredigerte tvillingene i 2018 så sterke reaksjoner? # Endringene kan gå i arv # Barna ble født utenfor Kina|Metoden var helt ukjent for forskere|Foreldrene hadde betalt for lite # I tillegg var risikoen ukjent, og det fantes tryggere måter å beskytte barna mot smitte på.
2 # Se på samtalen om lånet. Hvilken verdi er mest truet? # Retten til en begrunnelse # Retten til å få alle lån man ber om|Bankens rett til å tjene penger|Datamaskinens rett til å bestemme selv # Uten begrunnelse kan ingen klage eller oppdage feil. EUs personvernregler (GDPR) gir rettigheter når avgjørelser tas helt automatisk. # Hva får brukeren ikke vite? # te_ki
2 # Hvordan kan et datasystem bli diskriminerende uten at noen ønsket det? # Det lærer av data der gamle skjevheter allerede ligger # Systemet velger side etter hvem som betaler|Alle datasystemer er laget for å skille mellom folk|Systemet gjør flere feil jo lenger det brukes # Er det nesten bare ansatt menn før, kan systemet «lære» at menn passer best.
2 # Hva er hovedpoenget i kritikken av et *sorteringssamfunn*? # At noen liv kan oppfattes som mindre verdt # At foreldre får for mye informasjon om økonomi|At sykehus bruker for mye tid på papirarbeid|At barn blir sortert etter alder på skolen # Kritikken kommer både fra religiøse og fra organisasjoner for funksjonshemmede. Andre legger mest vekt på den gravides valg.
2 # Hvilken begrunnelse for menneskeverdet er kristen og jødisk? # Mennesket er skapt i Guds bilde og har derfor en ukrenkelig verdi # Mennesket er det mest intelligente dyret|Mennesket er en strøm av foranderlige deler|Mennesket skaper sin egen verdi ved arbeid # Tanken finnes i Første Mosebok og er brukt av begge tradisjoner.
3 # Hva er en pliktetisk innvending mot å skape et barn for å redde et sykt søsken? # Barnet kan bli brukt som et middel og ikke ønsket for sin egen skyld # Behandlingen kan koste mer enn den gir igjen|Søskenet kommer kanskje til å bli frisk uansett|Foreldrene kan få for mange barn å passe på # Kants krav er at ingen brukes *bare* som middel. Er barnet ønsket for sin egen skyld, blir vurderingen en annen.
3 # Hva er det sterkeste *konsekvensetiske* argumentet for å bruke KI i kreftdiagnostikk? # Flere kan få riktig behandling tidligere # Leger har plikt til å bruke det nyeste|Maskiner er mer ærlige enn mennesker|Pasienten har rett til å møte en robot # Konsekvensetikeren må også regne med feil, skjevheter og hva som skjer med tilliten.
3 # En omsorgsrobot gjør en gammel mann mindre ensom. Hva vil en *nærhetsetiker* spørre om? # Om det finnes noen som egentlig møter ham og tar ansvar # Om roboten er billigere enn en ansatt|Om roboten følger alle norske lover|Om de fleste gamle ønsker seg robot # Nærhetsetikken handler om ansvar i møtet mellom mennesker. Roboten har ikke noe ansvar.
3 # Hva ønsker transhumanister? # Å overskride menneskets biologiske grenser # Å bevare mennesket slik det alltid har vært|Å gjøre dyr og mennesker juridisk like|Å fjerne all teknologi fra helsevesenet # Lengre liv, bedre hukommelse og sterkere kropper er vanlige mål.
34 # Hva er forskjellen på at noe er *lovlig*, og at det er *rett*? # Loven kan mangle svar eller være etisk omstridt # Loven sier alltid nøyaktig det etikken sier|Bare det som er lovlig, kan drøftes etisk|Etikk gjelder bare for dem som er religiøse # Teknologi løper ofte fortere enn lovene, og lover endres når folk argumenterer.
4 # En selvkjørende bil må velge hvem den skal beskytte i en ulykke. Hvorfor er dette vanskeligere enn trikkeproblemet? # Valget må programmeres på forhånd for alle # Bilen kan ikke bremse like raskt som en trikk|Mennesker sitter aldri i selvkjørende biler|Ingen kan bli skadet av en maskin uten vilje # I trikkeproblemet handler én person i øyeblikket. Her lager vi en regel som gjelder tusenvis av ganger.
4 # Noen tror på Gud og er *for* genterapi, andre på samme tro er *mot*. Hva kan forklare det? # De legger ulik vekt på å helbrede og å la være å «leke Gud» # Den ene gruppen har misforstått sin egen religion|Religion har ingenting å si om medisinske spørsmål|Genterapi er omtalt med ulike regler i Bibelen # Plikten til å lindre lidelse og ydmykhet overfor skaperverket er begge religiøse verdier.
4 # «Teknologien kommer uansett, så det er ingen vits i å diskutere.» Hva kalles holdningen? # Teknologideterminisme # Føre-var-prinsippet|Transhumanisme|Diskursetikk # Motargumentet er at mennesker velger hva som utvikles, betales for og reguleres.
4 # Hvem har ansvaret når en KI gir et farlig råd? Hvilket svar er best begrunnet? # Ansvaret må fordeles på dem som lager, selger og bruker # Maskinen, siden det var den som ga rådet|Ingen, siden maskiner ikke kan ha skyld|Alltid brukeren, siden ingen er tvunget til å spørre # Ansvar krever noen som kan forstå og endre. Derfor må det være klart på forhånd hvem som står for hva.
45 # Et sykehus vil la en algoritme avgjøre hvem som får intensivplass. Hva ville *diskursetikken* kreve først? # At berørte får være med på å lage kriteriene # At algoritmen er den raskeste på markedet|At den eldste legen godkjenner svaret|At den som betaler mest, får komme først # Pasienter, pårørende og fagfolk må kunne godta begrunnelsen, også når svaret går dem imot.
5 # Hva er den beste innvendingen mot at menneskeverdet bygger på fornuft? # Spedbarn og folk med demens ville da fått lavere verdi enn andre # Fornuft er mindre viktig enn styrke og helse|Maskiner har aldri gjort noe fornuftig|Bare religiøse mennesker er fornuftige # Mange svarer at verdien hører til det å være menneske, eller at sårbarhet er et bedre grunnlag.
5 # En dag kan en KI kanskje oppføre seg som om den lider. Hva må avklares for å si at den har *egenverdi*? # Om den faktisk opplever noe selv # Om den er dyrere enn et menneske å lage|Om den kan svare raskere enn vi kan|Om den er laget i et demokratisk land # Å virke som om man føler er ikke det samme som å føle. Vi mangler foreløpig en sikker måte å avgjøre det på, og det er i seg selv et etisk problem.`,
  P: `1 # Menneskeverdet er likt for alle. # Menneskeverdet øker med utdanning og inntekt.
1 # At noe er teknisk mulig, betyr ikke at det er rett. # Alt som er teknisk mulig, bør gjøres.
2 # KI kan videreføre fordommer fra dataene. # KI er alltid helt nøytral.
2 # Endringer i et embryo kan gå i arv. # Endringer i et embryo kan aldri gå i arv.
3 # Troende er uenige om bioteknologi. # Alle troende er imot bioteknologi.
3 # Også det å la være å bruke teknologi kan ha en pris. # Det er alltid uten risiko å la være å bruke ny teknologi.
4 # Grensen mellom behandling og forbedring kan være uklar. # Grensen mellom behandling og forbedring er alltid helt klar.
5 # Mennesker kan påvirke hvilken teknologi som blir utviklet. # Teknologien utvikler seg uten at mennesker kan påvirke det.`,
  A: `234 # Koble modellen til spørsmålet om en omsorgsrobot. # Pliktetikk = Blir den gamles verdighet respektert?|Konsekvensetikk = Får flere bedre omsorg totalt?|Dydsetikk = Hva slags mennesker blir vi av å overlate omsorg til maskiner?|Nærhetsetikk = Hvem møter blikket hans?|Diskursetikk = Har de gamle selv fått uttale seg?`,
  S: [ { g: "1234", sp: "Behandling eller forbedring?", k: ["Behandling", "Forbedring"], t: `0 # Genterapi mot en alvorlig blodsykdom # Sykdom rettes på
0 # Proteser etter en ulykke # Tapt funksjon gis tilbake
0 # Medisin mot depresjon # Sykdom lindres
0 # Operasjon for grå stær # Synet gis tilbake
1 # Endre gener for å få høyere barn # Friske egenskaper økes
1 # Hjerneimplantat for å huske mer enn normalt # Friske evner økes
1 # Doping i idrett # Friske evner økes
1 # Medisin for konsentrasjon tatt av friske studenter før eksamen # Ingen sykdom behandles` },
    { g: "2345", sp: "Hvilken verdi er det personen forsvarer?", sp1: "Hvilken verdi forsvares?", k: ["Autonomi", "Rettferdighet", "Menneskeverd"], t: `0 # «Det er min kropp, og jeg vil bestemme selv.»
0 # «Hun må få vite nok til å kunne velge.»
0 # «Ingen skal samle data om meg uten at jeg vet det.»
1 # «Behandlingen kan ikke bare være for de rike.»
1 # «Systemet må ikke gi noen bydeler dårligere tilbud.»
1 # «Like søkere må behandles likt.»
2 # «Et liv med Downs syndrom er like mye verdt.»
2 # «Pasienten er en person, ikke et nummer i en modell.»
2 # «Et menneske må aldri bli bare et reservelager.»` } ],
  Y: `345 # At alle er like mye verdt uansett evner, kalles [menneskeverd|instrumentell verdi|nytteverdi]. Å være forsiktig når alvorlig skade er mulig, er [føre-var-prinsippet|transhumanisme|determinisme]. Når et system behandler grupper ulikt på grunn av dataene, er det [algoritmisk skjevhet|autonomi|genredigering]. # Presise begreper gjør at du kan drøfte ny teknologi du aldri har hørt om før.`,
  M: `345 # Tenkt høringssvar om KI i skolen. Trykk på setningene som bygger på menneskeverd eller pliktetikk. # Systemet sparer lærerne for mange timer.|*Elever må ikke brukes som prøvekaniner uten å bli spurt.|Karakterene kan bli bedre i snitt.|*Hver elev har rett til å bli vurdert av noen som kan forklare vurderingen.|Det er billigere enn nye lærebøker. # De andre setningene er konsekvensargumenter. En god drøfting veier dem mot hverandre.`
});

/* ============================== NATURENS EGENVERDI ============================== */
FIG.na_ringer = () => F.flyt(["Mennesket (antroposentrisme)", "Alle som kan føle smerte (patosentrisme)", "Alt levende (biosentrisme)", "Hele økosystemer (økosentrisme)"], { farger: ["oransje", "rosa", "gronn", "bla"] });
FIG.na_naess = () => rekken([[F.filosof("naess", { b: 140 }), "Arne Næss (1912–2009)"]], 180);
FIG.na_elv = () => toKilder(kilde("Elva er en levende helhet fra fjellene til havet.", "Fra en omskrevet lovtekst", "Etter Te Awa Tupua-loven, New Zealand", "2017"), kilde("Kraftverket gir strøm til titusen hjem. Fossen er en ressurs.", "Fra et leserinnlegg", TENKT + "innbygger"));
rel({
  id: "re-egenverdi", navn: "Naturens egenverdi", ikon: "🌲", om: "Dypøkologi, forvalteransvar og urfolks syn: Har en elv verdi uten oss?",
  forklar: () => [
    { t: "I 2017 fikk elva Whanganui i New Zealand status som juridisk person. Maorier omtaler den som en forfar. Kan en elv ha rettigheter? Spørsmålet handler om **egenverdi**: Er naturen verdifull i seg selv, eller bare fordi *vi* har nytte av den?", f: FIG.na_elv() },
    { t: "Vi skiller mellom **egenverdi** (verdi i seg selv) og **instrumentell verdi** (verdi som middel). Et sentralt spørsmål er *hvem som teller moralsk*. Svarene kan tegnes som ringer som blir større.", f: FIG.na_ringer() },
    { t: "**Antroposentrisme** setter mennesket i sentrum. Det betyr ikke nødvendigvis rovdrift: Vi kan verne naturen av hensyn til dem som skal leve etter oss (**generasjonsrettferdighet**). **Patosentrisme** tar med alle som kan lide. Peter Singer kaller det *spesiesisme* å se bort fra smerten til andre arter." },
    { t: "**Biosentrisme** gir alt levende verdi. Albert Schweitzer kalte det *ærefrykt for livet*. **Økosentrisme** ser helheten: arter, elver og økosystemer. Den norske filosofen **Arne Næss** kalte synet sitt **dypøkologi**: Alt liv har egenverdi, og mennesket er en knute i et stort nettverk.", f: FIG.na_naess() },
    { t: "**Religiøse stemmer:** I Bibelen skal mennesket både «råde» og «dyrke og passe» jorda. Mange kristne leser det som **forvalteransvar**. I islam er mennesket khalifa, Guds stedfortreder. Hinduisme, buddhisme og særlig jainisme har ahimsa. I samisk tradisjon er naturen noe man lever *med*.", f: rekken([[F.symbol("jainisme", { b: 100 }), "jainisme: ikke-vold mot alt liv"], [F.symbol("samisk", { b: 100 }), "samisk symbol: sola"]], 170) },
    { t: "Historikeren Lynn White hevdet i 1967 at kristendommens syn på mennesket som hersker hadde mye av skylden for miljøkrisen. Andre peker på industri og økonomi, og på at rovdrift finnes i alle kulturer. Debatten førte til **økoteologi**, som leser skaperverket på nytt.", f: F.bilde("skapelsen", { utforsk: true, maks: 460 }) },
    { t: "**Teknologi og natur:** Vindkraft kan dempe klimaendringer og samtidig ødelegge naturområder og reinbeite. Da står ikke natur mot utbygging, men *natur mot natur* og mot rettighetene til folk som lever der.", f: spalter([["Taler for", "gronn", ["mindre klimagasser", "strøm og arbeidsplasser"]], ["Taler mot", "oransje", ["tap av naturmangfold", "reindrift og urfolks rettigheter"]]], { pause: .3 }) },
    { t: "**Til muntlig:** Vis at to personer kan være enige om å verne en foss og ha helt ulike grunner. Prøv så grensene: Hva med mygg, virus og ulv? Den som sier at alt har lik verdi, må forklare hvordan vi skal velge." }
  ],
  B: `1 # egenverdi # verdi noe har i seg selv # egenverdien
1 # instrumentell verdi # verdi noe har som middel for noe annet # nytteverdi
2 # antroposentrisme # mennesket i sentrum for etikken # antroposentrismen
2 # biosentrisme # alt levende har moralsk verdi # biosentrismen
2 # økosentrisme # hele økosystemer har moralsk verdi # økosentrismen
2 # forvalteransvar # tanken om at mennesket skal ta vare på jorda på vegne av Gud eller etterkommere # forvaltertanken|forvalteransvaret
3 # dypøkologi # Arne Næss' lære om at alt liv har egenverdi # dypøkologien
3 # patosentrisme # alle som kan lide, teller moralsk # patosentrismen
3 # spesiesisme # å se bort fra andre arters interesser bare fordi de er andre arter # spesiesismen|artsisme
4 # økoteologi # teologi som tar utgangspunkt i skaperverket og miljøkrisen # økoteologien
4 # generasjonsrettferdighet # hensynet til dem som skal leve etter oss # =`,
  Q: `1 # Hva betyr det at naturen har egenverdi? # Den er verdifull i seg selv # Den er verdifull fordi den gir oss mat og tømmer|Den er verdifull fordi turister betaler for den|Den er verdifull bare når noen eier den # Det motsatte er instrumentell verdi, altså nytte for noe annet.
1 # Hvilket syn setter mennesket i sentrum? # Antroposentrisme # Biosentrisme|Økosentrisme|Patosentrisme # *Antropos* er gresk for menneske.
1 # Hvem utviklet dypøkologien? # Arne Næss # Albert Schweitzer ~ Han skrev om ærefrykt for livet.|Peter Singer ~ Han er kjent for dyreetikk.|Lynn White ~ Han kritiserte kristendommens natursyn. # Næss var filosof, klatrer og aktivist.
1 # Hva legger mange kristne i forvalteransvaret? # At jorda er betrodd oss, og at vi må svare for hvordan vi steller den # At jorda tilhører den som er sterkest|At mennesket ikke kan påvirke naturen|At naturen er en gud som må tilbes # Forvalteren eier ikke det hen passer på, og må stå til ansvar.
2 # Hvem teller moralsk etter patosentrismen? # Alle som kan lide # Alle levende organismer, også planter|Bare mennesker med rettslig handleevne|Hele fjell, elver og økosystemer # *Pathos* betyr lidelse eller følelse. Derfor er sansing og smerte avgjørende.
2 # Les de to kildene om elva og fossen. Hva er forskjellen? # Den ene viser elvas egenverdi, den andre fossens nytteverdi # Den ene er religiøs, den andre er vitenskapelig|Den ene gjelder et land langt borte, den andre Norge|Den ene er for elver, den andre er mot vann # Den første omtaler elva som et vesen, den andre som et middel. # Hvilken rolle har elva i hver tekst? # na_elv
2 # Hva kritiserer Singer med ordet spesiesisme? # At smerte vektes ulikt bare på grunn av art # At noen arter er mer utbredt enn andre arter|At forskere deler inn naturen i ulike arter|At mennesker har kjæledyr i stedet for barn # Han sammenligner det med rasisme og sexisme. Kritikere mener at mennesket har en særstilling som gjør sammenligningen feil.
2 # Hva hevdet Lynn White i 1967? # At kristent menneskesyn hadde bidratt til miljøkrisen # At kristne var de eneste som vernet naturen|At miljøkrisen bare var oppspinn fra media|At hinduer og buddhister hadde skapt industrien # Artikkelen utløste en stor debatt og var med på å få fram økoteologien.
3 # Kan en antroposentriker være for strengt naturvern? # Ja, fordi mennesker trenger natur # Nei, da er man egentlig økosentriker|Nei, for da har naturen ingen verdi|Ja, men bare i sitt eget land # Begrunnelsen er hensynet til mennesker nå og i framtiden. Handlingen kan være lik, grunnen ulik.
3 # Hva mener Næss med at mennesket er en del av et nettverk? # Vi blir til gjennom forholdet til alt annet # Vi bør samarbeide mer på tvers av land|Vi er den viktigste knuten i nettet|Vi er helt uavhengige av andre arter # Når selvet utvides til å gjelde natur og andre, blir naturvern også en form for omsorg for en selv.
3 # Hva er en vanlig innvending mot biosentrismen? # Vi må drepe noe levende for å leve, uansett hva vi spiser # Planter er viktigere enn dyr og mennesker|Alt levende er allerede godt nok beskyttet|Den gir mennesket for stor plass i naturen # Schweitzer svarte at vi må leve med skylden og aldri drepe uten grunn.
3 # Hvilken religion har ikke-vold mot alt levende som et særlig strengt ideal? # Jainismen # Sikhismen|Jødedommen|Shinto # Jainistiske munker og nonner kan feie veien foran seg for ikke å tråkke på insekter.
34 # Hva er generasjonsrettferdighet? # Hensynet til dem som kommer etter oss # At foreldre og barn har like mange stemmer|At eldre mennesker får høyere pensjon|At hver generasjon får bestemme alt selv # Grunnloven § 112 sier at naturens ressurser skal forvaltes slik at retten til et sunt miljø også ivaretas for etterslekten.
4 # Et vindkraftverk planlegges i et reinbeiteområde. Hvorfor er «natur mot utbygging» en for enkel beskrivelse? # Klima, naturmangfold og urfolks rettigheter står mot hverandre # Vindkraft har ingen virkning på naturen|Rein har ikke noe med naturen å gjøre|Utbygging er alltid til det beste for naturen # Begge sider kan bruke miljøargumenter. Saken krever at flere verdier veies.
4 # Hvordan ville en *økosentriker* og en *patosentriker* vært uenige om å skyte en fremmed art som truer et økosystem? # Den ene ser på helheten, den andre på enkeltdyrets lidelse # Den ene er for all jakt, den andre er mot all mat|Den ene tror på Gud, den andre er ateist|De ville aldri kunne være uenige om dette # Økosentrikeren kan godta jakt for artsmangfoldets skyld. Patosentrikeren spør om smerten kan unngås.
4 # Hva er problemet med å si at «urfolk lever i harmoni med naturen»? # Det kan gjøre levende folk til et romantisk bilde # Det er forbudt å omtale urfolk i skolen|Urfolk har aldri brukt natur til noe som helst|Det gir naturen for stor plass i debatten # Utsagnet kan være ment positivt, men skjuler kunnskap, konflikter, økonomi og rettigheter.
4 # Hvilken bibeltolkning passer best med økoteologi? # Mennesket skal dyrke og passe jorda # Jorda er bare et venterom før himmelen|Mennesket kan bruke dyr akkurat som det vil|Naturen er falt og derfor uten verdi # Økoteologer legger vekt på at skaperverket kalles godt før mennesket er skapt.
45 # Hva kan være den praktiske virkningen av å gi en elv juridisk status? # Noen kan gå til sak på elvas vegne # Elva kan ikke lenger brukes av mennesker|Elva blir eid av staten alene|Elva regnes som hellig for alle i landet # I Whanganui er to vergepersoner utnevnt, én fra staten og én fra maoriene.
5 # «Hvis alt liv har lik verdi, kan vi ikke behandle en infeksjon med antibiotika.» Hvordan kan en biosentriker svare? # Lik verdi hindrer ikke at vi forsvarer livet # Bakterier er ikke levende organismer|Det stemmer, og derfor er medisin galt|Sykdom er naturens måte å straffe oss på # Næss mente at vi må kunne dekke livsviktige behov. Utfordringen er å si hva som er livsviktig.
5 # Hva er den sterkeste grunnen til å snakke om egenverdi og ikke bare nytte? # Natur uten nytte ville ellers stå uten vern # Nytte kan aldri måles på noen måte|Egenverdi gir høyere pris på tomter|Nytteargumenter er alltid løgn # Hvis bare nytten teller, kan en art ingen bruker, ofres. Motargumentet er at det er vanskelig å begrunne egenverdi for folk med ulike livssyn.`,
  P: `1 # Instrumentell verdi er verdi som middel. # Instrumentell verdi er verdi i seg selv.
1 # Arne Næss var en norsk filosof. # Arne Næss var en svensk biskop.
2 # Man kan verne natur av hensyn til mennesker. # Den som setter mennesket i sentrum, må være mot naturvern.
2 # Dypøkologien sier at alt liv har egenverdi. # Dypøkologien sier at bare mennesker har egenverdi.
3 # Kristne tolker forholdet mellom menneske og natur ulikt. # Alle kristne mener at naturen er uten verdi.
3 # Mange religioner har tanker om ansvar for naturen. # Bare én religion har tanker om naturen.
4 # Klimatiltak kan komme i konflikt med naturvern. # Klimatiltak og naturvern peker alltid i samme retning.
5 # Ulike begrunnelser kan føre til samme vernetiltak. # Folk må ha samme natursyn for å samarbeide om vern.`,
  A: `234 # Koble synet til hvem eller hva som teller moralsk. # Antroposentrisme = Mennesker|Patosentrisme = Alle som kan føle smerte|Biosentrisme = Alt levende|Økosentrisme = Hele økosystemer`,
  S: [ { g: "2345", sp: "Hvilket natursyn ligger bak utsagnet?", k: ["Menneskesentrert", "Alle som kan lide", "Alt levende", "Hele økosystemet"], t: `0 # «Vi må verne skogen så barna våre får ren luft.»
0 # «Fisken må ikke bli borte, for kysten lever av den.»
1 # «Laksen kjenner smerte. Da kan vi ikke behandle den hvordan som helst.»
1 # «Det avgjørende er ikke om dyret tenker, men om det har det vondt.»
2 # «Også mosen på steinen har rett til å leve.»
2 # «Ærefrykt for alt liv, stort og lite.»
3 # «Ulven hører til fordi hele fjellet henger sammen.»
3 # «Myra som helhet er viktigere enn det enkelte treet.»`, hint: "Spør: Hvem eller hva er det personen vil beskytte, og for hvis skyld?" },
    { g: "1234", sp: "Egenverdi eller nytteverdi?", k: ["Egenverdi", "Nytteverdi"], t: `0 # «Fossen er vakker, også når ingen ser den.»
0 # «Arten har rett til å finnes.»
0 # «Elva er en slektning.»
1 # «Skogen lagrer karbon for oss.»
1 # «Biene gir oss mat verdt milliarder.»
1 # «Turister kommer hit for å se fjorden.»
1 # «Planten kan inneholde en ny medisin.»` } ],
  Y: `345 # Mennesket i sentrum: [antroposentrisme|biosentrisme|økosentrisme]. Alt levende har verdi: [biosentrisme|antroposentrisme|spesiesisme]. Arne Næss kalte sitt syn [dypøkologi|økoteologi|utilitarisme]. # Synene kan ordnes som ringer, fra mennesket og utover.`,
  M: `345 # Tenkt folkemøte om en foss. Trykk på setningene som bygger på fossens *egenverdi*. # Kraften kan gi billig strøm.|*Fossen har rent her lenge før oss og har rett til å få renne.|Turistene kommer for å se den.|*Noen ting er ikke til for vår skyld.|Arbeidsplassene er viktige for bygda. # De tre andre er nytteargumenter, både for og mot utbygging.`
});

/* ============================== EKSISTENSIELLE SPØRSMÅL ============================== */
FIG.ek_svar = () => F.tabell([["Tradisjon", "Hva skjer etter døden?"], ["Kristendom", "Oppstandelse, dom og evig liv; ulike syn på fortapelse"], ["Islam", "Oppstandelse, dom, paradis eller helvete"], ["Jødedom", "Ulike syn, mest vekt på livet her og nå"], ["Hinduisme", "Gjenfødelse, og moksha som mål"], ["Buddhisme", "Gjenfødelse uten en fast sjel, nirvana som mål"], ["Livssyns­humanisme", "Livet er slutt, men vi lever videre i minner og i det vi har gjort"]]);
FIG.ek_syn = () => spalter([["Meningen er gitt", "bla", ["av Gud, kosmos eller naturen", "vår oppgave: finne den og leve etter den"]], ["Meningen skapes", "oransje", ["av mennesker selv", "vår oppgave: velge og ta ansvar"]], ["Spørsmålet er feil stilt", "gronn", ["mening finnes i øyeblikket", "vår oppgave: gi slipp på begjæret etter svar"]]], { pause: .3 });
FIG.ek_epikur = () => kilde("Når vi er til, er ikke døden der, og når døden er der, er ikke vi til.", "Fra et brev, oversatt", "Epikur", "ca. 300 f.Kr.");
FIG.ek_fork = () => kilde("Alt har sin tid, det er en tid for alt som skjer under himmelen: en tid for å fødes, en tid for å dø.", "Hellig tekst, gjengitt", "Forkynneren kapittel 3 (Bibelen)", "trolig 200-tallet f.Kr.");
rel({
  id: "re-eksistens", navn: "De store spørsmålene", ikon: "🌌", om: "Mening, frihet, lidelse og død: religiøse og filosofiske svar på det å være menneske.",
  forklar: () => [
    { t: "Hvorfor er jeg til? Hva skjer når jeg dør? Er jeg fri? Dette er **eksistensielle spørsmål**. De angår alle, kan ikke avgjøres med et forsøk, og svaret påvirker hvordan vi lever.", f: F.bilde("livssyn", { utforsk: true, maks: 440 }) },
    { t: "Svarene på spørsmålet om **mening** kan deles i tre. Noen mener at meningen er *gitt*, andre at vi *skaper* den, og noen at selve letingen må slippes. **Nihilisten** mener at ingenting har mening eller verdi i seg selv (**nihilisme**).", f: FIG.ek_syn() },
    { t: "**Døden:** Læren om de siste ting heter **eskatologi**. Mange tror at sjelen er noe annet enn kroppen (**dualisme**), andre at de er ett. Innenfor hver tradisjon er folk uenige. Ritualene er ofte minst like viktige som læren: De gir de sørgende noe å gjøre når ordene ikke strekker til.", f: FIG.ek_svar() },
    { t: "Filosofen **Epikur** mente at døden ikke angår oss, for vi merker den ikke. Kritikere svarer at vi likevel kan sørge over det vi mister, og over dem vi mister.", f: FIG.ek_epikur() },
    { t: "**Eksistensialismen** legger vekt på valget. Søren Kierkegaard skrev om *angsten* som følger med friheten. Jean-Paul Sartre mente at mennesket først er til og siden gjør seg selv til noe. Vi er dømt til å velge. Albert Camus skrev om **det absurde**: Vi trenger mening, men verden er taus.", f: F.flyt(["Jeg er til", "Jeg må velge", "Valgene gjør meg til den jeg er", "Jeg har ansvaret"], { farger: ["graa", "oransje", "bla", "gronn"] }) },
    { t: "**Lidelse:** Viktor Frankl overlevde nazistenes leirer og mente at mennesket kan bære mye når det har noe å leve for. Buddhismen søker årsaken til lidelsen i begjæret. Kristne kan peke på en Gud som selv lider. Andre sier at noe lidelse ikke har noen mening, og at svaret er å hjelpe.", f: F.bilde("begravelse", { maks: 380 }) },
    { t: "**Fri vilje:** Hvis alt har en årsak, kan jeg da velge? *Deterministen* sier nei. *Kompatibilisten* sier at fri er den som handler etter egne ønsker uten tvang. Islam og kristendom har egne debatter om Guds allmakt og menneskets ansvar." },
    { t: "**Til muntlig:** Skill mellom å *gjøre rede for* et svar, å *sammenligne* svar og å *reflektere* over dem. Du trenger ikke fortelle hva du selv tror. Blir slike tanker tunge, er det godt å snakke med noen. Mental Helse svarer hele døgnet på telefon 116 123." }
  ],
  B: `1 # eksistensielle spørsmål # spørsmål om mening, død, frihet og det å være til # eksistensielt spørsmål
1 # sjel # det mange mener er menneskets innerste, som ikke er kropp # sjelen
2 # nihilisme # synet at ingenting har mening eller verdi i seg selv # nihilismen
2 # fri vilje # evnen til selv å velge mellom ulike handlinger # =
2 # eskatologi # læren om de siste ting: død, dom og evighet # eskatologien
3 # eksistensialisme # filosofi om frihet, valg og ansvar for eget liv # eksistensialismen
3 # determinisme # synet at alt som skjer, er bestemt av årsaker # determinismen
3 # dualisme # synet at kropp og sjel er to ulike ting # dualismen
4 # kompatibilisme # synet at fri vilje og årsaker kan forenes # kompatibilismen
4 # det absurde # spriket mellom vårt behov for mening og en verden som er taus # det absurde|absurd`,
  Q: `1 # Hva kjennetegner et eksistensielt spørsmål? # Det handler om det å være menneske og angår hvordan vi vil leve # Det kan avgjøres med et nøyaktig forsøk|Det gjelder bare folk som er religiøse|Det har ett svar som alle er enige om # Mening, død, frihet og ansvar er typiske temaer.
1 # Hvilket av disse er et eksistensielt spørsmål? # Hva gir livet mitt mening? # Hvor mange innbyggere har Norge?|Når ble Den norske kirke stiftet?|Hvilken blodtype er vanligst? # De tre andre kan besvares med fakta.
1 # Hva er det vanlige synet på døden i livssynshumanismen? # At livet er slutt når vi dør # At sjelen fødes på nytt i en annen kropp|At alle blir dømt på den siste dagen|At vi møter våre kjære igjen etter døden # Det kan gjøre dette ene livet ekstra verdifullt, mener mange humanister.
1 # Hva heter målet om å bli fri fra gjenfødelse i hinduismen? # Moksha # Jihad ~ Det er anstrengelse på Guds vei i islam.|Sabbat ~ Det er hviledagen i jødedommen.|Nåde ~ Det er sentralt i kristendommen. # Moksha betyr frigjøring.
2 # Les Epikur. Hva er argumentet hans? # Vi opplever ikke å være døde # Døden er en straff for dem som har levd dårlig|Sjelen lever videre i en bedre verden|Døden kan unngås med riktig mat og trening # Han ville fjerne frykten, ikke gleden over livet. # Hvem er til stede når døden er det? # ek_epikur
2 # Hva mente Kierkegaard med at frihet gir angst? # At det kan svimle for oss når vi oppdager at vi selv må velge # At bare de som er syke, er redde for noe|At frihet er farlig og bør begrenses ved lov|At modige mennesker aldri er redde for noe # Han sammenlignet det med å se ned i et dyp og bli svimmel: Mulighetene både skremmer og trekker.
2 # Hvordan skiller buddhistisk og hinduistisk gjenfødelse seg fra hverandre? # Buddhismen lærer at det ikke finnes en fast sjel # Hinduismen avviser at handlinger har følger|Buddhismen lærer at alle blir født som dyr|Hinduismen lærer at gjenfødelse skjer bare én gang # Bildet av en flamme som tenner et nytt lys brukes ofte: Noe går videre, men ikke en uforanderlig ting.
2 # Hva er determinisme? # Alt som skjer, er bestemt av årsaker # Alt som skjer, er helt tilfeldig|Alt som skjer, er noe vi selv har valgt|Alt som skjer, er til det beste for oss # Da er også valgene våre et ledd i en kjede av årsaker.
3 # Hva mente Sartre med at eksistensen kommer før essensen? # Vi er først til, og gjør oss siden til noe gjennom valgene våre # Vi er skapt med en bestemt oppgave i verden|Vi arver personligheten vår fra foreldrene|Vi må først forstå verden for å kunne leve # En kniv er laget for å skjære. Mennesket har ifølge Sartre ingen slik bruksanvisning.
3 # Hvorfor mente Viktor Frankl at spørsmålet om mening er viktig? # Den som har noe å leve for, kan bære mer enn man skulle tro # Den som finner meningen, slipper all lidelse|Den som er rik, trenger ikke å tenke på mening|Den som spør om mening, er blitt psykisk syk # Han var psykiater og bygde på erfaringer fra konsentrasjonsleirene.
3 # Hvordan kan en *kompatibilist* forsvare at vi er frie? # Vi er frie når vi handler etter egne ønsker # Vi er frie fordi ingenting har noen årsak|Vi er bare frie når vi gjør noe helt uventet|Vi er frie fordi loven i landet sier at vi er det # Årsaker finnes, men det avgjørende er om vi blir tvunget.
3 # Les teksten fra Forkynneren. Hvilken holdning til livet uttrykker den? # Livet har rytmer vi ikke rår over # Mennesket bestemmer selv når alt skal skje|Døden er et tegn på at noe har gått galt|Bare det som er gledelig, har plass i livet # Teksten brukes ofte i begravelser, også av folk som ikke er religiøse. # Hvem bestemmer tidene i teksten? # ek_fork
34 # Hva er et *ritual* sin rolle når noen dør? # Det gir sorgen form og samler fellesskapet # Det gjør at de etterlatte slipper å sørge|Det beviser hva som skjer etter døden|Det er bare viktig for den som er død # Også ikke-religiøse gravferder har faste ledd: ord, musikk, stillhet og avskjed.
4 # To venner mister en bestefar. Den ene finner trøst i tanken om et gjensyn, den andre i minnene. Hva har svarene *felles*? # Begge gir båndet til den døde en plass i livet videre framover # Begge bygger på troen på en udødelig sjel|Begge avviser at døden er trist for noen|Begge kan prøves og måles vitenskapelig # Innholdet er ulikt, men funksjonen ligner. Her kan du bruke en funksjonell synsvinkel.
4 # Hva er den sterkeste innvendingen mot Epikurs syn på døden? # At vi kan tape noe uten å merke tapet # At Epikur ikke selv var død da han skrev det|At alle mennesker egentlig tror på et liv etter døden|At filosofer ikke bør skrive om slike temaer # Filosofen Thomas Nagel peker på at døden kan være et onde fordi den tar fra oss muligheter.
4 # «Hvis livet ikke har en gitt mening, er alt tillatt.» Hvordan vil en livssynshumanist svare? # Ansvaret overfor andre gjelder, også når ingen mening er gitt på forhånd # Da er alt tillatt, og det er en god ting|Livet har en gitt mening, men den er hemmelig|Bare loven avgjør hva som gir livet mening # Humanisten vil begrunne moral i empati, fornuft og menneskeverd.
4 # Hvordan kan man forene Guds allmakt og menneskets ansvar? Hvilket svar finnes i både islam og kristendom? # Gud vet hva vi velger, men vi velger selv # Gud har ingen kunnskap om det vi gjør|Mennesket har like stor makt som Gud|Ingen mennesker har noe ansvar for noe # Andre i begge tradisjonene har lagt mer vekt på forutbestemmelse. Spenningen er gammel og diskuteres fortsatt.
45 # Hva er forskjellen på å si «livet er meningsløst» og «livet har ikke én gitt mening»? # Det siste gir rom for en mening som vi selv og sammen med andre skaper # Det er ingen forskjell på de to setningene|Det første er religiøst, det andre er kristent|Det siste betyr at ingenting er viktig for noen # Den første setningen er nærmere nihilismen, den andre nærmere eksistensialisme og humanisme.
5 # Hvordan kan man være uenig om livets mening uten at det ene svaret er *ufornuftig*? # Svarene bygger på ulike grunnantakelser # Alle svar om mening er like dårlig begrunnet|Mening er bare et ord uten noe innhold|Den som har lest mest, vil alltid ha rett # Vi kan likevel prøve om et svar henger sammen, og om det går an å leve etter det.
5 # «Religion er bare til for å trøste mot døden.» Hva svekker påstanden mest? # Noen religioner lover ikke noe godt etter døden # Mange mennesker er ikke redde for å dø|Trøst er aldri viktig for religiøse|Alle religioner har den samme læren om døden # I gammel gresk religion og i tidlige deler av den hebraiske bibelen er dødsriket en skyggetilværelse. Religion handler også om fellesskap, etikk og natur.`,
  P: `1 # Eksistensielle spørsmål angår både religiøse og ikke-religiøse. # Bare religiøse mennesker stiller eksistensielle spørsmål.
1 # Folk innenfor samme tradisjon kan ha ulike syn på døden. # Alle i samme religion har nøyaktig samme syn på døden.
2 # Buddhismen lærer at det ikke finnes et uforanderlig selv. # Buddhismen lærer at sjelen er uforanderlig og evig.
2 # Eksistensialister legger vekt på valg og ansvar. # Eksistensialister mener at alt i livet er bestemt på forhånd.
3 # Kierkegaard var kristen og regnes som forløper for eksistensialismen. # Alle som regnes til eksistensialismen, var ateister.
3 # Nihilisme og humanisme er ulike syn. # Livssynshumanister mener at ingenting har verdi.
4 # Et ritual kan ha verdi også for den som ikke tror. # Ritualer har bare verdi for den som tror på et liv etter døden.
5 # Et syn på mening kan prøves mot om det henger sammen. # Syn på mening kan ikke drøftes i det hele tatt.`,
  A: `123 # Koble tradisjonen til forestillingen om det siste målet. # Kristendom = Evig liv i fellesskap med Gud|Islam = Paradis etter dommen|Hinduisme = Moksha, frigjøring fra samsara|Buddhisme = Nirvana, lidelsens opphør|Livssynshumanisme = Et godt liv her og nå, også for dem som kommer etter
345 # Koble tenkeren til tanken. # Epikur = Døden angår oss ikke, for vi merker den ikke|Kierkegaard = Friheten til å velge gir angst|Sartre = Mennesket gjør seg selv til den det er|Frankl = Den som har noe å leve for, kan bære mye|Nietzsche = Når gamle verdier faller, må vi skape nye`,
  S: [ { g: "2345", sp: "Hvor kommer meningen fra ifølge utsagnet?", k: ["Meningen er gitt", "Meningen skapes"], t: `0 # «Gud har en plan med livet mitt.»
0 # «Jeg er født til å følge min dharma.»
0 # «Naturen har gitt mennesket et mål: å utvikle fornuften.» # Slik tenkte Aristoteles.
0 # «Vi er satt på jorda for å tjene Gud.»
1 # «Livet er et blankt ark, og jeg skriver det selv.»
1 # «Det er vi som gjør dagene viktige for hverandre.»
1 # «Ingen har laget en bruksanvisning for meg.»
1 # «Jeg bestemte meg for at musikken skulle være grunnen.»` },
    { g: "1234", sp: "Eksistensielt spørsmål eller faktaspørsmål?", k: ["Eksistensielt", "Fakta"], t: `0 # Hvorfor finnes det lidelse?
0 # Er jeg den samme som jeg var som barn?
0 # Hva skylder jeg andre mennesker?
0 # Finnes det noe større enn oss?
1 # Hvor mange blir gravlagt uten religiøs seremoni?
1 # Når skrev Kierkegaard «Enten – Eller»?
1 # Hva heter målet i buddhismen?
1 # Hvor mange søyler er det i islam?` } ],
  Y: `345 # Synet at alt er bestemt av årsaker, heter [determinisme|dualisme|nihilisme]. Synet at kropp og sjel er to ulike ting, heter [dualisme|determinisme|eksistensialisme]. Læren om de siste ting heter [eskatologi|etikk|epistemologi]. # Tre begreper som gjør en drøfting mer presis.`,
  M: `345 # Tenkt samtale etter en begravelse. Trykk på setningene som uttrykker en *religiøs* tolkning av døden. # Jeg savner stemmen hans hver dag.|*Nå er han hos Gud, tror jeg.|Vi må ta vare på båten hans.|*Vi møtes igjen en gang.|Det var fint at så mange kom. # De andre setningene uttrykker sorg, minner og fellesskap, som er felles for religiøse og ikke-religiøse.`
});

/* ============================== DIALOG ============================== */
FIG.di_tre = () => spalter([["Debatt", "oransje", ["mål: vinne", "lytter etter svakheter"]], ["Dialog", "gronn", ["mål: forstå", "lytter etter mening"]], ["Forhandling", "bla", ["mål: bli enige om noe praktisk", "lytter etter interesser"]]], { pause: .3 });
FIG.di_syn = () => F.tabell([["Syn", "Hva sier det om andre religioner?"], ["Eksklusivisme", "Bare min religion er sann eller frelser"], ["Inklusivisme", "Min er sannest, men andre har del i sannheten"], ["Pluralisme", "Flere religioner kan være like gode veier"]]);
FIG.di_chat = () => F.chat([["Elias", "Hvis du er muslim, må du mene at jeg havner i helvete."], ["Amina", "Har jeg sagt det?"], ["Elias", "Nei, men det står vel i boka."], ["Amina", "Spør meg heller hva jeg tror. Det er mange syn på det."]]);
rel({
  id: "re-dialog", navn: "Dialog og uenighet", ikon: "🤝", om: "Å ta andres perspektiv, bygge sterke versjoner av andres syn og leve godt med uenighet.",
  forklar: () => [
    { t: "I februar 2015 inviterte unge muslimer til ring rundt synagogen i Oslo for å vise at jøder skulle være trygge. Over tusen mennesker kom. De var ikke enige om tro, men om *hvordan* uenige mennesker bør leve sammen.", f: F.bilde("samtale", { utforsk: true, maks: 420 }) },
    { t: "**Dialog** er ikke det samme som debatt, og heller ikke det samme som **toleranse**, å la andre leve etter syn man er uenig i. I debatten vil du vinne. I dialogen vil du forstå og bli forstått. Begge har sin plass, men det går galt når den ene tror det er dialog og den andre debatt.", f: FIG.di_tre() },
    { t: "**Å ta andres perspektiv** (perspektivtaking) betyr å kunne gjengi den andres syn så godt at hen selv sier: «Ja, slik er det.» Det krever at du skiller mellom *å forstå* og *å være enig*. Prøven på forståelse er at du kan lage den **sterkeste versjonen** av synet. En fordreid og svak versjon kalles en **stråmann**." },
    { t: "**Hva gjør vi med sannheten?** Troende har ulike syn på andre religioner. En eksklusivist kan være en god dialogpartner: Man trenger ikke mene at alle har rett for å vise respekt.", f: FIG.di_syn() },
    { t: "Filosofen **Martin Buber**, som var jøde, skilte mellom et *jeg–det*-forhold, der den andre er en ting jeg bruker eller vurderer, og et *jeg–du*-forhold, der jeg møter et helt menneske. Mange vanskelige samtaler snur når noen går fra «det» til «du».", f: FIG.di_chat() },
    { t: "**Dialog i Norge:** Samarbeidsrådet for tros- og livssynssamfunn (STL) ble stiftet i 1996 og samler religiøse og Human-Etisk Forbund. Den norske kirke og Islamsk Råd Norge begynte faste samtaler i 1993, og sa i 2007 sammen at alle må få skifte religion fritt. Når man *gjør* noe praktisk sammen, som leksehjelp, kalles det **diapraksis**.", f: F.tidslinje([[1893, "Religionenes parlament i Chicago"], [1993, "Kristne og muslimer i Norge starter faste samtaler"], [1996, "STL stiftes"], [2007, "Felles erklæring om retten til å skifte tro"], [2015, "Ringen rundt synagogen i Oslo"]]) },
    { t: "**Kritikk av dialogen:** Den kan bli en samtale mellom ledere, mest menn, mens kvinner, unge og tvilere ikke er med. Den kan bli så høflig at det vanskelige aldri sies. Og noen grupper har mer makt enn andre rundt bordet. Noen frykter også **synkretisme**, at religionene blandes sammen." },
    { t: "**Når det blir vanskelig:** Spør før du svarer. Kritiser syn og handlinger, ikke personer. Si fra når noen blir krenket. Menneskerettighetene er en ramme, for uten likeverd finnes det ingen dialog. Uenighet er normalt i et demokrati, og **uenighetsfellesskap** er et godt ord for det." }
  ],
  B: `1 # dialog # samtale der målet er å forstå hverandre # dialogen
1 # debatt # samtale der partene vil overbevise eller vinne # debatten
2 # perspektivtaking # å sette seg inn i hvordan verden ser ut for en annen # =
2 # toleranse # å la andre leve etter syn man selv er uenig i # toleransen
3 # eksklusivisme # synet at bare én religion er sann eller frelser # eksklusivismen
3 # inklusivisme # synet at andre religioner kan ha del i sannheten i min # inklusivismen
3 # religionspluralisme # synet at flere religioner kan være likeverdige veier # pluralisme|pluralismen
3 # synkretisme # blanding av elementer fra ulike religioner # synkretismen
4 # uenighetsfellesskap # fellesskap der folk er uenige, men løser problemer sammen # uenighetsfellesskapet
4 # stråmann # en fordreid og svakere versjon av motpartens syn # stråmannen|stråmannsargument`,
  H: `1893 # Religionenes parlament i Chicago # religiøse ledere fra øst og vest møttes i Chicago
1993 # faste kristen-muslimske samtaler i Norge # Den norske kirke og Islamsk Råd Norge begynte å møtes fast
1996 # STL # Samarbeidsrådet for tros- og livssynssamfunn ble stiftet
2007 # erklæringen om retten til å skifte tro # kristne og muslimer i Norge støttet retten til å konvertere
2015 # ringen rundt synagogen i Oslo # unge muslimer inviterte til ring rundt synagogen`,
  Q: `1 # Hva er målet med dialog? # Å forstå hverandre bedre # Å få flest poeng fra publikum|Å få den andre til å skifte tro|Å bli enige om alt før man går hjem # Enighet kan være et resultat, men er ikke et krav.
1 # Hva betyr toleranse? # Å leve med syn man er uenig i # Å mene at alle syn er like riktige|Å aldri si hva man selv mener om noe|Å støtte alt andre velger å gjøre # Er man enig, trenger man ikke å tolerere noe.
1 # Hva er STL? # Et samarbeidsråd for tros- og livssynssamfunn # Et politisk parti for religiøse i Norge|Et trossamfunn som blander flere religioner|En domstol som avgjør religiøse konflikter # Både religiøse samfunn og Human-Etisk Forbund er med.
1 # Hvilket spørsmål åpner best for dialog? # Hva betyr dette for deg? # Hvordan kan du tro på noe så dumt?|Er det sant at dere hater oss andre?|Hvorfor tar du ikke avstand fra det? # Det ber om erfaring og ikke om forsvar.
2 # Les samtalen mellom Elias og Amina. Hva er problemet med det Elias gjør? # Han forteller henne hva hun tror, i stedet for å spørre # Han stiller for mange åpne spørsmål|Han snakker om religion med en venninne|Han er uenig med henne om helvete # Han slutter fra en religion til en person. Amina ber om å bli spurt selv. # Hvem har sagt hva? # di_chat
2 # Hva kjennetegner et «jeg–du»-forhold hos Buber? # Den andre møtes som et helt menneske og ikke som et middel # Den andre brukes til å nå et mål|Den andre er en i den nærmeste familien|Den andre har samme tro som en selv # Motstykket er «jeg–det», der den andre blir en ting eller et tilfelle.
2 # Hva var viktig i den felles erklæringen fra 2007? # Alle har rett til å skifte religion uten å bli presset eller straffet # Alle bør ha samme religion som foreldrene|Kristne og muslimer har samme lære om Gud|Misjon skal være forbudt for alle i Norge # Den norske kirke og Islamsk Råd Norge sto sammen om den.
2 # Hva er en stråmann? # En svak versjon av den andres syn # En person som leder en dialog|Et argument som ingen kan svare på|En religiøs figur laget av halm # «Du er mot julegudstjeneste, altså vil du forby jul» er et eksempel.
3 # Kan en *eksklusivist* delta i religionsdialog? # Ja, for å forstå andre krever ikke at man selv gir opp det man tror er sant # Nei, dialog krever at alle regner alle religioner som sanne|Ja, men bare hvis hen later som om hen tviler|Nei, for eksklusivister vil aldri møte andre folk # Mange dialogdeltakere holder fast ved at egen tro er sann, og er åpne om det.
3 # Hva skiller *inklusivisme* fra *pluralisme*? # Inklusivisten måler andre med sin egen tro # Inklusivisten mener at ingen religion er sann|Inklusivisten vil ha bare én stat i verden|Inklusivisten nekter å snakke med ateister # Inklusivisten kan si at gode hinduer er på vei mot den kristne Gud uten å vite det. Hinduen kan oppleve det som å bli tolket av andre.
3 # Hvorfor er det nyttig å lage den *sterkeste* versjonen av motpartens syn? # Da prøver man det beste argumentet # Da blir motparten sliten og gir seg|Da slipper man å ha et eget syn|Da blir samtalen mye kortere # Tåler ditt eget syn møtet med den sterkeste versjonen, er det godt begrunnet.
3 # Hva var betydningen av ringen rundt synagogen i 2015? # Solidaritet på tvers av tro, uten at uenigheten måtte skjules # At jødedom og islam ble slått sammen|At synagogen ble stengt av sikkerhetsgrunner|At deltakerne ble enige om Midtøsten # Handlingen viste felles ansvar for trygghet, uten at noen måtte skjule uenighet.
34 # Hva er forskjellen på *diapraksis* og en teologisk samtale? # I diapraksis gjør man noe praktisk sammen # I diapraksis diskuterer man bare hellige tekster|Diapraksis er bare for religiøse ledere|Diapraksis er en debatt med en vinner # Leksehjelp, gravplasser og flyktningarbeid kan bygge tillit før man snakker om lære.
4 # I et dialogmøte er alle ti deltakerne menn over 50 år. Hvilken innvending er mest treffende? # Viktige erfaringer innad i gruppene mangler # Menn er dårligere til å snakke sammen enn kvinner|Dialog fungerer bare med like mange fra hver by|Eldre mennesker kan ikke mye om religion # Hvem som får representere en gruppe, er også et spørsmål om makt.
4 # En elev sier: «I min tro er homofilt samliv synd.» En skeiv medelev er i rommet. Hvordan kan læreren ivareta begge? # Skille mellom å fortelle om et syn og å ramme en person # Forby alle spørsmål om religion resten av året|La klassen stemme over hvem av dem som har rett|Be den skeive eleven gå ut mens saken diskuteres # Trosfrihet gir rett til å ha et syn. Retten til et trygt miljø gjelder samtidig, og alle skal møtes med likeverd. Læreren kan også vise at det finnes ulike syn innenfor samme tro.
4 # Hvilken situasjon trenger *ikke* først og fremst dialog, men at noen griper inn? # En elev får trusler på grunn av hijab # To elever er uenige om det finnes en gud|En klasse skal planlegge en felles avslutning|En hindu og en kristen snakker om bønn # Når noens sikkerhet er truet, må det stanses først. Dialog forutsetter trygghet.
4 # Hvorfor kan det være *respektfullt* å si at man er uenig i en annens tro? # Man tar synet på alvor som et syn # Man får den andre til å skamme seg|Man slipper å høre mer om troen|Man viser at man selv vet best # Å tie av «hensyn» kan også være å behandle den andre som et barn. Måten og situasjonen avgjør.
45 # «Dialog er meningsløst når ingen skifter mening.» Hvilket svar er best? # Forståelse og tillit kan øke, også når ingen av dem skifter mening # Det stemmer, så debatt er alltid å foretrekke|De fleste skifter mening uten å si det høyt|Dialog har som mål at alle skal bli like # Målet kan være å leve sammen, løse praktiske saker og hindre at fordommer får feste.
5 # Hvor går grensen for hva man bør ha toleranse for? Hvilket svar er best begrunnet? # Der andres rettigheter blir krenket # Der noen føler seg uvel over et syn|Der flertallet mener noe annet|Der synet er annerledes enn loven # Karl Popper pekte på et paradoks: Grenseløs toleranse overfor dem som vil avskaffe toleransen, kan ende med at den forsvinner.
5 # Hva er den sterkeste kritikken *mot* religionspluralismen som ramme for dialog? # Den gir religionene et felles innhold de selv ikke godtar # Den fører til at religionene snakker sammen for ofte|Den er laget av folk som ikke var religiøse selv|Den hevder at bare kristendommen er sann # Når man sier at alle egentlig mener det samme, tar man ikke forskjellene på alvor. Forsvarere mener at det gir rom for likeverd.`,
  P: `1 # Man kan forstå et syn uten å være enig i det. # Den som forstår et syn, må også være enig i det.
1 # Dialog og debatt har ulike mål. # Dialog og debatt er to ord for det samme.
2 # Human-Etisk Forbund er med i STL. # STL er bare for religiøse organisasjoner.
2 # Troende kan ha ulike syn på andre religioner. # Alle troende mener at andre religioner er verdiløse.
3 # En eksklusivist kan møte andre med respekt. # En eksklusivist kan aldri delta i dialog.
3 # Felles praktisk arbeid kan bygge tillit. # Tillit må alltid komme før man kan gjøre noe sammen.
4 # Hvem som får delta, er et spørsmål om makt. # I dialog har alle alltid like mye makt.
5 # Menneskerettighetene er en ramme for uenighet. # I dialog må man godta alle handlinger som andre begrunner med tro.`,
  S: [ { g: "123", sp: "Dialog eller debatt?", k: ["Dialog", "Debatt"], t: `0 # «Fortell mer om hvorfor det er viktig for deg.»
0 # «Har jeg forstått deg riktig når jeg sier at …?»
0 # «Det visste jeg ikke. Hvordan gjør dere det hjemme?»
0 # «Jeg er uenig, men jeg ser hvorfor du tenker slik.»
1 # «Argumentet ditt faller på tre punkter.»
1 # «Publikum ser at jeg har rett.»
1 # «Du svarte ikke på spørsmålet mitt. Poeng til meg.»
1 # «Jeg skal bevise at du tar feil.»` },
    { g: "345", sp: "Hvilket syn på andre religioner uttrykkes?", k: ["Eksklusivisme", "Inklusivisme", "Pluralisme"], t: `0 # «Det finnes én sann vei, og den har vi fått.»
0 # «Andre religioner er oppriktige, men de tar feil om Gud.»
0 # «Bare gjennom vår tro kan man bli frelst.»
1 # «Alt godt i andre religioner peker mot vår Gud.»
1 # «Andre har glimt av sannheten som vi har helt.»
1 # «En god ateist følger Gud uten å vite det.»
2 # «Religionene er ulike stier opp på samme fjell.»
2 # «Ingen religion har monopol på det hellige.»
2 # «Lampene er ulike, men lyset er det samme.»`, hint: "Spør: Hvem har sannheten, og hvor mye av den har de andre?" } ],
  R: `234 # Sett stegene i en god samtale om et omstridt tema i rekkefølge. # Bli enige om rammer: ingen personangrep|Spør og lytt til den andre|Gjengi det du hørte, og la den andre rette deg|Si hva du selv mener, med grunner|Finn ut hva dere er enige og uenige om # Den som svarer før hen har gjengitt, svarer lett på noe den andre ikke har sagt.`,
  Y: `345 # Å leve med syn man er uenig i, kalles [toleranse|synkretisme|eksklusivisme]. En fordreid versjon av den andres syn er en [stråmann|dialog|diapraksis]. Et fellesskap som tåler uenighet, kalles et [uenighetsfellesskap|enhetssamfunn|teokrati]. # Presise ord hjelper når samtalen blir vanskelig.`,
  M: `345 # Tenkt klassedebatt om bønnerom på skolen. Trykk på setningene som viser *perspektivtaking*. # Dette er en skole og ikke en kirke.|*Hvis jeg skulle be fem ganger om dagen, hadde jeg også lett etter et rolig sted.|Rommet koster penger.|*Jeg skjønner at noen er redde for press fra andre elever.|Flertallet bør bestemme. # De merkede setningene setter seg inn i to *ulike* gruppers situasjon. De andre er argumenter uten det.`,
  L: [ { g: "345", tittel: "Avslutning før jul", tekst: `Tenkt eksempel:

Et elevråd skal planlegge avslutningen før jul.

Oda: «Vi har alltid gått i kirken. Det er en del av skolen.»
Yusuf: «Jeg har ikke noe imot kirken, men jeg vil ikke be der.»
Live: «Jeg er humanetiker. Jeg vil ikke måtte velge mellom klassen og livssynet mitt.»
Oda: «Så da skal vi kutte ut alt, fordi noen er mot jul?»
Yusuf: «Det sa vi ikke. Kan vi finne noe der alle er sammen, og så kan de som vil, gå i kirken etterpå?»`, q: `Hva gjør Oda i den siste replikken sin? # Lager en stråmann # Gjengir de andre riktig|Kommer med et kompromiss|Stiller et åpent spørsmål # Ingen har sagt at de er mot jul eller vil kutte ut alt.
Hva er interessen bak det Live sier? # Å høre til uten å skjule livssynet sitt # Å få klassen til å melde seg ut av kirken|Å få fri fra skolen den siste dagen|Å hindre de andre i å gå i kirken # Å finne interessen bak standpunktet gjør det lettere å finne løsninger.
Hva kjennetegner Yusufs forslag? # Det skiller fellesskap fra religiøs handling # Det gjør alle elevene mer religiøse|Det gir flertallet alt de har bedt om|Det utsetter saken til året etter # Alle får være sammen, og deltakelse i det religiøse blir frivillig.
Hva må på plass for at løsningen skal være likeverdig? # Et like godt opplegg for dem som ikke går i kirken # At de som ikke går i kirken, får fravær|At alle må forklare hvorfor de ikke blir med|At avslutningen blir holdt på en lørdag # Ellers blir valget i praksis en straff.` } ]
});

/* ============================== ANTIKKENS MENNESKESYN ============================== */
FIG.an_sjel = () => F.flyt(["Fornuft: skal styre", "Vilje og mot: skal støtte fornuften", "Begjær: skal holdes i tømme"], { farger: ["bla", "oransje", "rosa"] });
FIG.an_tre = () => rekken([[F.filosof("sokrates", { b: 110 }), "Sokrates (ca. 470–399 f.Kr.)"], [F.filosof("platon", { b: 110 }), "Platon (ca. 427–347 f.Kr.)"], [F.filosof("aristoteles", { b: 110 }), "Aristoteles (384–322 f.Kr.)"]], 130);
FIG.an_sok = () => kilde("Et liv uten selvransakelse er ikke verdt å leve for et menneske.", "Fra en forsvarstale, oversatt", "Sokrates, slik Platon gjengir ham", "Apologien");
FIG.an_prot = () => kilde("Mennesket er alle tings mål.", "Bevart sitat, oversatt", "Protagoras", "400-tallet f.Kr.");
FIG.an_stoa = () => F.tabell([["I vår makt", "Ikke i vår makt"], ["meningene våre", "været og ulykker"], ["valgene våre", "hva andre synes om oss"], ["holdningen vår", "at vi en dag skal dø"]]);
FIG.an_hule = () => F.bilde("hule", { maks: 440 });
FIG.an_hule0 = () => F.bilde("hule", { navn: false, maks: 440 });
rel({
  id: "re-antikk", navn: "Antikkens menneskesyn", ikon: "🏛️", om: "Sofistene, Sokrates, Platon, Aristoteles, stoikerne og Epikur om hva et menneske er.",
  forklar: () => [
    { t: "Et **menneskesyn** svarer på tre spørsmål: Hva *er* et menneske? Hva *bør* det bli? Hva er forholdet mellom den enkelte og fellesskapet? Antikkens greske filosofer ga svar vi fortsatt bygger på og krangler med.", f: FIG.an_tre() },
    { t: "**Sofistene** var lærere i talekunst. Protagoras mente at mennesket er målestokken for alt: Det finnes ikke noen sannhet uavhengig av oss. Det er et tidlig **relativistisk** syn.", f: FIG.an_prot() },
    { t: "**Sokrates** svarte med spørsmål. Han mente at sann kunnskap finnes, og at den som virkelig vet hva som er rett, også gjør det. Å granske seg selv er menneskets viktigste oppgave. Han ble dømt til døden i Aten i 399 f.Kr.", f: FIG.an_sok() },
    { t: "**Platon** mente at det vi sanser, bare er skygger av evige og fullkomne former (**idélæren**). I **hulelignelsen** tror fangene at skyggene på veggen er hele virkeligheten. Den som kommer seg ut, ser tingene selv og til slutt sola, bildet på det gode. Veien dit er bratt.", f: F.bilde("hule", { utforsk: true, maks: 440 }) },
    { t: "Platon var **dualist**: Sjelen er udødelig, kroppen en midlertidig bolig. Sjelen har tre deler, og fornuften skal styre. Slik tenkte han også om staten: De kloke skal styre, de modige forsvare, og resten skaffe det alle trenger. Kritikere ser en farlig tanke om at noen er født til å bestemme.", f: FIG.an_sjel() },
    { t: "**Aristoteles** så sjelen som kroppens *form*, ikke som en egen ting. Mennesket har fornuft og er et **samfunnsvesen** (*zoon politikon*) som hører hjemme i bystaten, **polis**. Alt har et mål, *telos* (**teleologi**). Menneskets mål er **eudaimonia**: å blomstre ved å bruke evnene sine godt sammen med andre.", f: F.filosof("aristoteles", { b: 150 }) },
    { t: "Etter Aleksander den store kom nye skoler. **Stoisismen** lærte at alle mennesker har del i verdensfornuften, enten de er slave som Epiktet eller keiser som Marcus Aurelius. Visdom er å skille mellom det vi rår over og ikke. **Epikureismen** etter Epikur søkte sinnsro (**ataraksia**) gjennom vennskap og enkle gleder.", f: FIG.an_stoa() },
    { t: "**Kritikk og arv:** Aristoteles forsvarte slaveri og mente at kvinner burde styres av menn. Noen få kvinner er likevel kjent som filosofer, som **Hypatia** i Alexandria rundt år 400. Kristne, jødiske og muslimske tenkere bygde videre: Augustin på Platon, og Ibn Rushd, Maimonides og Thomas Aquinas på Aristoteles. I vår tid har Alasdair MacIntyre fornyet dydsetikken.", f: F.bilde("filosof-hypatia", { maks: 200 }) }
  ],
  B: `1 # menneskesyn # oppfatning av hva et menneske er og bør være # menneskesynet
1 # polis # gresk bystat # polisen
2 # sofister # lærere i talekunst i antikkens Hellas # sofistene
2 # eudaimonia # Aristoteles' ord for et godt og blomstrende liv # eudaimonien
2 # zoon politikon # mennesket som samfunnsvesen hos Aristoteles # =
2 # hulelignelsen # Platons fortelling om fanger som ser skygger # Platons hulelignelse
3 # idélæren # Platons lære om evige og fullkomne former # ideelæren|idelæren
3 # stoisisme # lære om sinnsro og om å godta det vi ikke rår over # stoisismen
3 # epikureisme # lære om lykke gjennom vennskap og måteholdne gleder # epikureismen
4 # teleologi # tanken om at alt har et mål eller formål # teleologien
4 # ataraksia # sinnsro og fravær av uro # =`,
  D: `123 # hule # fanger = Mennesker som tar det de ser, for hele virkeligheten|skygger = Sanseinntrykk og inntrykk fra andre|fri = Den som begynner å tenke selv|sol = Sannheten og det gode`,
  H: `-399 # Sokrates' død # Sokrates ble dømt og måtte drikke gift i Aten
-387 # Akademiet # Platon grunnla skolen sin (omtrent dette året)
-335 # Lykeion # Aristoteles åpnet sin egen skole i Aten
-300 # Stoa # Zenon begynte å undervise i Aten, og stoisismen ble til (omtrent dette året)
415 # Hypatia blir drept # filosofen og matematikeren ble drept av en mobb i Alexandria`,
  Q: `1 # Hva er et menneskesyn? # En oppfatning av hva mennesket er og bør være # En undersøkelse av hvordan øyet virker|Et syn på hvilke dyr mennesket ligner mest på|En statistikk over befolkningen i et land # Menneskesynet ligger ofte skjult under etikk, politikk og religion.
1 # Hvem skrev hulelignelsen? # Platon # Epikur|Marcus Aurelius|Protagoras # Den står i dialogen *Staten*.
1 # Hva mente Aristoteles at mennesket er av natur? # Et samfunnsvesen # Et vesen som er ondt fra fødselen|En sjel som er fanget i en kropp|Et vesen som bare søker nytelse # Den som lever helt utenfor fellesskapet, er enten et dyr eller en gud, skrev han.
1 # Hva er kjernen i stoisismen? # Å godta det vi ikke rår over # Å søke mest mulig nytelse hver dag|Å tvile på all kunnskap hele livet|Å trekke seg helt bort fra andre # Vi rår over holdninger og valg, ikke over skjebnen.
2 # Les sitatet fra Protagoras. Hvilket syn uttrykker det? # Relativisme # Dualisme|Stoisisme|Monoteisme # Hvis mennesket er målestokken, kan noe være sant for meg og ikke for deg. Protagoras var sofist. # Hvem avgjør hva som er sant? # an_prot
2 # Hva mente Platon med de tre delene av sjelen? # Fornuften bør styre mot og begjær # Begjæret bør få bestemme over fornuften|Hvert menneske har bare én av de tre|Alle delene forsvinner når kroppen vokser # Når fornuften styrer, er mennesket rettferdig og helt.
2 # Hva er forskjellen på Platons og Aristoteles' syn på sjelen? # Aristoteles knytter sjelen tett til kroppen # Platon mener at sjelen ikke finnes i det hele tatt|Aristoteles mener at sjelen er en gud|Platon mener at dyr har en bedre sjel # Platon mente at sjelen kan leve uten kroppen. For Aristoteles er sjelen det som gjør kroppen levende.
2 # Hva var Sokrates' metode? # Å stille spørsmål helt til svaret var prøvd fra flere sider # Å holde lange foredrag mot god betaling|Å skrive ned alle svarene i en lærebok|Å spørre guder om råd og følge dem blindt # Han sammenlignet seg med en jordmor som hjelper andre å føde tankene sine. Selv skrev han ingenting.
2 # Hva betyr *eudaimonia*? # Et helt liv der man blomstrer og bruker evnene sine godt # En kort følelse av glede og rus|Et liv uten kontakt med andre mennesker|En belønning gudene gir etter døden # Ordet oversettes ofte med lykke, men handler om hele livet.
3 # Hva skal hulelignelsen vise om kunnskap? # At vi kan ta skinn for virkelighet, og at innsikt krever innsats # At mennesker trives best i mørke rom|At sanser gir oss den sikreste kunnskapen|At bare filosofer har rett til å snakke # Den som har sett sola, har også en plikt til å gå tilbake til de andre, mener Platon.
3 # Hvorfor kan stoisismen kalles en tidlig tanke om *likeverd*? # Alle har del i den samme fornuften # Stoikerne avskaffet slaveriet i Romerriket|Stoikerne mente at alle skal ha like mye penger|Keiseren ga alle folk stemmerett samtidig # Epiktet var slave og ble en av de viktigste stoikerne. Stoikerne avskaffet likevel ikke slaveriet.
3 # Mange tror at epikureere levde for luksus og nytelse. Hva er riktigere? # De søkte ro gjennom enkle gleder # De avviste all glede som synd|De levde alene uten venner i ørkenen|De mente at smerte gjør oss bedre # Vennskap, brød og vann var nok, mente Epikur. Den som trenger lite, er vanskelig å gjøre ulykkelig.
3 # Hva er en teleologisk tanke hos Aristoteles? # At mennesket har et mål i sin natur # At verden er blitt til ved en tilfeldighet|At fjerne ting kan ses med riktig utstyr|At tiden går i ring uten noen retning # *Telos* er gresk for mål. En eikenøtt har som mål å bli en eik.
34 # Sett deg inn i Platons statstanke. Hvem bør styre? # De som har størst innsikt # De som er rikest|De som får flest stemmer|De som er sterkest i krig # Platon var skeptisk til demokratiet, som hadde dømt læreren hans til døden.
4 # Hvordan ville Platon og Aristoteles vært uenige om hvor vi finner kunnskap om det gode livet? # Platon søker evige ideer, Aristoteles studerer livet slik det leves # Platon spør folk på torget, Aristoteles spør bare guder|Platon stoler på sansene, Aristoteles stoler på drømmer|De var enige om alt, siden den ene var læreren til den andre # Raffaels maleri av skolen i Aten viser det: Platon peker opp, Aristoteles holder hånden ut mot jorda.
4 # Hvordan kan en stoiker svare på kritikken om at læren gjør folk *passive*? # Vi har plikt til å gjøre det som er i vår makt, også for fellesskapet # Det stemmer, for stoikere skal aldri handle|Andre menneskers problemer angår ingen|Følelser er viktigere enn handlinger # Marcus Aurelius styrte et rike. Kritikere mener likevel at urett kan bli godtatt som skjebne.
4 # Hvordan ble Aristoteles viktig for religionene i middelalderen? # Tenkere brukte ham til å forene tro og fornuft # Han ble regnet som profet i kristendommen|Han skrev kommentarer til Koranen og Bibelen|Kirken forbød alle å lese ham i tusen år # Ibn Sina og Ibn Rushd i islam, Maimonides i jødedommen og Thomas Aquinas i kristendommen brukte ham på hver sin måte.
4 # Hvordan preget Platon kristen tenkning gjennom Augustin? # Skillet mellom sjel og kropp fikk stor plass # Læren om mange guder ble tatt inn i kirken|Tanken om gjenfødelse ble kirkens lære|Alle kristne sluttet å tro på oppstandelsen # Den bibelske tanken om oppstandelse legger vekt på hele mennesket. De to synene har levd i spenning.
45 # Aristoteles skrev at noen er slaver «av natur». Hvordan bør vi bruke ham i dag? # Prøve ideene hans kritisk, også mot hans egne grunntanker # Slutte å lese ham, siden han tok feil om noe viktig|Godta slaveriet, siden han var en stor filosof|Late som om han aldri skrev noe om slaveri # Hvis alle mennesker har fornuft, rammer det hans eget forsvar for slaveri.
5 # Hva er den beste innvendingen mot Sokrates' tanke om at den som vet det gode, gjør det? # Vi handler ofte mot det vi godt vet er rett, av lyst eller frykt # Ingen vet egentlig noe om det gode|Sokrates levde for lenge siden til å ha rett|Kunnskap finnes bare i bøker og ikke i folk # Aristoteles tok opp dette som *viljessvakhet*. Sokrates ville svart at da vet vi det ikke *ordentlig*.
5 # En sosial medie-strøm kalles «vår tids hule». Hva er den mest presise bruken av bildet? # Vi ser et utvalg og tror det er hele virkeligheten # Vi sitter innendørs og ser på en skjerm for lenge|Alt vi ser på nett, er løgn laget av fiender|Bare de som er filosofer, kan bruke nettet trygt # Skyggene er ikke nødvendigvis løgn, men utsnitt. Poenget er å lære hvem som bærer figurene, og hvor lyset kommer fra.`,
  P: `1 # Sokrates skrev ingen bøker. # Sokrates skrev hulelignelsen.
1 # Aristoteles var elev av Platon. # Platon var elev av Aristoteles.
2 # Platon mente at sjelen er udødelig. # Platon mente at sjelen dør sammen med kroppen.
2 # Epiktet var stoiker og hadde vært slave. # Epiktet var keiser i Romerriket.
3 # Epikur la vekt på vennskap og måtehold. # Epikur anbefalte et liv i luksus.
3 # Aristoteles så mennesket som et samfunnsvesen. # Aristoteles mente at mennesket helst bør leve alene.
4 # Muslimske filosofer kommenterte og utviklet Aristoteles. # Aristoteles var ukjent for muslimske filosofer.
5 # En filosof kan ha gode ideer og samtidig forsvare urett. # Alle ideene til en stor filosof er riktige.`,
  A: `123 # Koble tenkeren til tanken. # Protagoras = Mennesket er målestokken for alt|Sokrates = Gransk deg selv og det du tror du vet|Platon = Den synlige verden er en skygge av ideene|Aristoteles = Mennesket er et samfunnsvesen med fornuft|Epikur = Sinnsro gjennom vennskap og enkle gleder
345 # Koble tanken i antikken til tenkeren som bygde videre på den. # Platons skille mellom sjel og kropp = Augustin|Aristoteles og kristen tro = Thomas Aquinas|Aristoteles og jødisk tro = Maimonides|Aristoteles og islamsk filosofi = Ibn Rushd|Dyd som øving, i moderne etikk = Alasdair MacIntyre`,
  S: [ { g: "2345", sp: "Hvem kunne ha sagt det?", k: ["Platon", "Aristoteles", "En stoiker"], t: `0 # «Sjelen lengter tilbake til det den en gang så.»
0 # «Sansene viser oss bare skygger.»
0 # «Den som har sett det gode, bør styre staten.»
1 # «Vi blir modige ved å gjøre modige handlinger.»
1 # «Sjelen er kroppens form og kan ikke skilles ut som en ting.»
1 # «Lykken er å bruke evnene sine godt gjennom et helt liv.»
2 # «Det er ikke hendelsene som plager oss, men meningene våre om dem.»
2 # «Skill mellom det du rår over, og det du ikke rår over.»
2 # «Slave eller fri, vi har del i den samme fornuften.»` } ],
  Y: `345 # Platon skilte skarpt mellom sjel og kropp og var [dualist|relativist|stoiker]. Aristoteles kalte det blomstrende livet [eudaimonia|ataraksia|polis]. Tanken om at alt har et mål, kalles [teleologi|teodisé|teologi]. # Legg merke til at teleologi og teologi er to forskjellige ord.`,
  M: `345 # Trykk på setningene som uttrykker et *dualistisk* menneskesyn. # Mennesket er et samfunnsvesen.|*Kroppen er bare et klesplagg sjelen legger av seg.|Dyd kommer av øving.|*Mitt egentlige jeg er sjelen, og den kan ikke dø.|Lykke krever venner. # De tre andre setningene kan også en som ser kropp og sjel som én helhet, være enig i.`,
  rask: `Hulelignelsen # Platon # Epikur|Protagoras|Aristoteles|Epiktet
Samfunnsvesen # Aristoteles # Platon|Epikur|Protagoras|Zenon
Alle tings mål # Protagoras # Sokrates|Platon|Epikur|Aristoteles
Stilte spørsmål på torget # Sokrates # Epikur|Augustin|Zenon|Aristoteles
Keiser og stoiker # Aurelius # Epikur|Sokrates|Epiktet|Platon
Slave og stoiker # Epiktet # Aurelius|Epikur|Platon|Protagoras
Enkle gleder og vennskap # Epikur # Zenon|Platon|Protagoras|Epiktet
Drept i Alexandria # Hypatia # Epikur|Sokrates|Zenon|Platon`
});

/* ============================== OPPLYSNINGSTIDEN ============================== */
FIG.op_kant = () => kilde("Ha mot til å bruke din egen forstand! Det er altså opplysningens valgspråk.", "Fra en artikkel, oversatt", "Immanuel Kant", "1784");
FIG.op_natur = () => spalter([["Hobbes", "rod", ["Naturen: alles krig mot alle", "Løsning: en sterk stat"]], ["Locke", "bla", ["Naturen: frie med rettigheter", "Løsning: en stat som verner dem"]], ["Rousseau", "gronn", ["Naturen: fredelig og god", "Problem: samfunnet skaper ulikhet"]]], { pause: .3 });
FIG.op_kilder = () => toKilder(kilde("Mennesker fødes og forblir frie og like i rettigheter.", "Erklæring, oversatt", "Den franske nasjonalforsamlingen", "1789"), kilde("Kvinnen fødes fri og forblir mannens like i rettigheter.", "Erklæring, oversatt", "Olympe de Gouges", "1791"));
FIG.op_tid = () => F.tidslinje([[1637, "Descartes: Jeg tenker, altså er jeg til"], [1690, "Locke: rettigheter og erfaring"], [1762, "Rousseau: Samfunnskontrakten"], [1784, "Kant: Hva er opplysning?"], [1792, "Wollstonecraft: kvinners rettigheter"]]);
rel({
  id: "re-opplysning", navn: "Opplysningstiden", ikon: "🕯️", om: "Fornuft, frihet og rettigheter: fra Descartes til Kant, og stemmene som ble holdt utenfor.",
  forklar: () => [
    { t: "**Opplysningstiden** er 1700-tallets bevegelse for fornuft, frihet og kunnskap. I 1784 skrev Kant at opplysning er å komme ut av en umyndighet vi selv har skylden for. Vi er umyndige når vi lar andre tenke for oss, fordi det er mest behagelig.", f: FIG.op_kant() },
    { t: "**Veien dit:** På 1600-tallet spurte filosofene hva vi kan vite sikkert. Descartes tvilte på alt og fant ett fast punkt: Jeg tenker, altså er jeg til (*cogito, ergo sum*). Mennesket ble først og fremst et *tenkende jeg*.", f: FIG.op_tid() },
    { t: "**Rasjonalister** som Descartes mente at fornuften er den viktigste kilden til kunnskap. **Empirister** som Locke og Hume mente at alt begynner med erfaring. Locke så sinnet til barnet som en tom tavle (**tabula rasa**): Da blir oppdragelse og samfunn svært viktig.", f: F.tabell([["", "Rasjonalisme", "Empirisme"], ["Kilde til kunnskap", "fornuften", "erfaringen"], ["Barnet ved fødselen", "har medfødte ideer", "er en tom tavle"], ["Tenkere", "Descartes, Spinoza", "Locke, Hume"]]) },
    { t: "**Hva er mennesket uten stat?** Svaret avgjør hva slags samfunn du ønsker deg. Tanken om **samfunnskontrakten** sier at makten kommer fra folket og ikke fra Gud. Montesquieu ville dessuten dele makten mellom lovgivere, regjering og domstoler (**maktfordeling**).", f: FIG.op_natur() },
    { t: "**Kant** forente rasjonalisme og empirisme, og satte **autonomien** i sentrum: Mennesket er fritt når det gir seg selv en moralsk lov. Derfor har mennesket *verdighet* og ikke *pris*. Tanken om at slike verdier gjelder alle, heter **universalisme** og er en viktig bakgrunn for menneskerettighetene.", f: F.filosof("kant", { b: 150 }) },
    { t: "**Religion:** De fleste opplysningsfilosofene var ikke ateister. Mange var tilhengere av **deismen**: Gud har skapt verden, men griper ikke inn. Voltaire kjempet for toleranse. Kant ville ha en religion innenfor fornuftens grenser." },
    { t: "**Hvem var med?** «Alle» betydde ofte hvite menn med eiendom. Olympe de Gouges og Mary Wollstonecraft krevde de samme rettighetene for kvinner. Slavehandelen fortsatte, og flere filosofer, også Kant, skrev nedsettende om folk i andre verdensdeler. I Haiti brukte slavegjorte frihetstanken til å frigjøre seg.", f: FIG.op_kilder() },
    { t: "**Til muntlig:** Drøft om opplysningen er *fullført*, *mislykket* eller *uferdig*. Etter andre verdenskrig spurte Horkheimer og Adorno om fornuften kan bli et redskap for å beherske mennesker. **Instrumentell fornuft** spør bare hvordan, aldri hvorfor. Habermas mente at svaret på fornuftens feil er mer samtale, ikke mindre fornuft." }
  ],
  B: `1 # opplysningstiden # 1700-tallets bevegelse for fornuft, frihet og kunnskap # opplysningstida
1 # fornuft # evnen til å tenke, begrunne og trekke slutninger # fornuften
2 # rasjonalisme # synet at fornuften er viktigste kilde til kunnskap # rasjonalismen
2 # empirisme # synet at kunnskap bygger på erfaring # empirismen
2 # samfunnskontrakt # tenkt avtale der folket gir staten makt # samfunnskontrakten
2 # autonomi # evnen og retten til å bestemme over seg selv # autonomien
3 # deisme # tro på en skaper som ikke griper inn i verden # deismen
3 # tabula rasa # tanken om at sinnet er en tom tavle ved fødselen # =
3 # maktfordeling # Montesquieus tanke om å dele statens makt # maktfordelingen|maktfordelingsprinsippet
4 # universalisme # synet at noen verdier og rettigheter gjelder alle # universalismen
4 # instrumentell fornuft # fornuft som bare spør etter midler, ikke etter mål # =`,
  H: `1637 # Descartes' bok om metoden # Descartes ga ut boka om metoden, med «Jeg tenker, altså er jeg til»
1690 # Lockes bøker om erfaring og styresett # Locke ga ut bøker om kunnskap og statsmakt (trykket i 1689, datert 1690)
1762 # Rousseaus «Samfunnskontrakten» # Rousseau skrev at makten kommer fra folket
1784 # Kants «Hva er opplysning?» # Kant oppfordret alle til å bruke sin egen forstand
1789 # den franske menneskerettserklæringen # nasjonalforsamlingen vedtok at mennesker er frie og like i rettigheter
1792 # Wollstonecrafts bok om kvinners rettigheter # Wollstonecraft krevde utdanning og rettigheter for kvinner`,
  Q: `1 # Hva var et hovedideal i opplysningstiden? # Å bruke sin egen fornuft # Å følge tradisjonen uten spørsmål|Å avskaffe all form for vitenskap|Å gi kongen makt over folks tanker # Kunnskap og kritikk skulle gjøre menneskene friere.
1 # Hvem skrev «Jeg tenker, altså er jeg til»? # Descartes # Kant|Rousseau|Hobbes # På latin: *Cogito, ergo sum*.
1 # Hva mente Locke med at sinnet er en tom tavle? # At det vi vet, kommer til oss gjennom erfaring # At mennesker flest er lite begavet|At barn ikke bør gå på skolen|At vi glemmer alt når vi blir gamle # Da er ikke noen født til å herske over andre på grunn av medfødt kunnskap.
1 # Hvor kommer statens makt fra ifølge samfunnskontrakten? # Fra folket # Fra Gud|Fra hæren|Fra de eldste slektene # Tanken utfordret kongedømmet «av Guds nåde».
2 # Les sitatet av Kant. Hva hindrer oss i å være opplyst? # Mangel på mot til å tenke selv # Mangel på intelligens hos folk flest|Mangel på bøker og gode skoler|Mangel på en klok konge som styrer # Han mener at umyndigheten er selvforskyldt når den skyldes latskap og feighet. # Hva er det Kant ber leseren om å ha? # op_kant
2 # Hva er forskjellen på Hobbes og Rousseau om mennesket i naturtilstanden? # Hobbes ser krig, Rousseau ser fred # Hobbes ser fred, Rousseau ser krig|Begge mener at mennesket er født ondt|Ingen av dem skrev noe om mennesket # Hobbes skrev mens England var preget av borgerkrig. Rousseau mente at eiendom og ulikhet ødela oss.
2 # Hva mente deister? # At Gud skapte verden, men ikke griper inn i det som skjer der # At det helt sikkert ikke finnes noen gud|At Gud styrer alle hendelser hver dag|At det finnes mange guder i naturen # Bildet av en urmaker ble ofte brukt.
2 # Hva var budskapet til Mary Wollstonecraft? # Kvinner trenger utdanning og rettigheter # Kvinner er av natur mindre fornuftige|Kvinner bør styre samfunnet alene|Kvinner bør holde seg unna politikk # Ulikheten skyldtes oppdragelsen, ikke naturen, mente hun.
3 # Sammenlign de to erklæringene fra 1789 og 1791. Hva avslører de Gouges? # At den første i praksis utelot kvinner da den sa «mennesker» # At den første var skrevet av kongen selv|At kvinner allerede hadde de samme rettighetene|At rettigheter bare bør gjelde for franskmenn # Ved å bytte ut «mennesker» med «kvinnen» viser hun hva «mennesker» egentlig betydde. # Hvem nevnes i hver tekst? # op_kilder
3 # Hva mener Kant med at mennesket har *verdighet* og ikke *pris*? # Det er et mål i seg selv og kan ikke byttes mot noe annet # Det er for dyrt å betale lønn til alle|Det får sin verdi av arbeidet det gjør|Det må gjøre seg fortjent til respekt # Ting har pris og kan erstattes. Et menneske er et mål i seg selv.
3 # Hvordan forener Kant rasjonalisme og empirisme? # Erfaring gir stoffet, fornuften gir formen # Fornuften gir oss alt vi trenger å vite|Erfaring er det eneste vi kan stole på|Kunnskap er umulig, uansett kilde # Vi ser for eksempel alltid verden ordnet i tid, rom og årsaker, mente han.
3 # Hva innebærer *autonomi* hos Kant? # Å gi seg selv en moralsk lov # Å gjøre akkurat det man har lyst til|Å slippe å ta hensyn til andre|Å følge loven av frykt for straff # Den som bare følger lysten, er styrt av lysten og ikke fri.
34 # Hva er *universalisme*? # At noen rettigheter gjelder alle # At alle kulturer er helt like|At verdensrommet er uendelig stort|At rettigheter må fortjenes # Menneskerettighetene bygger på denne tanken. Relativister spør om de likevel er preget av Vesten.
4 # Hvordan utfordret revolusjonen i Haiti (1791–1804) opplysningstiden? # Den krevde friheten for dem som var holdt utenfor # Den viste at frihetstanken var ukjent i Karibia|Den innførte eneveldet på nytt i Frankrike|Den ble støttet av alle slaveeierne på øya # Haiti ble den første staten grunnlagt av tidligere slavegjorte.
4 # Hvordan kan man si at kristendommen både *hemmet* og *fremmet* opplysningstankene? # Kirker sensurerte, men likeverd hadde også kristne røtter # Kirken forbød all lesing, men tillot all skriving|Kristne var alltid imot fornuften, men for vitenskapen|Kirken spilte ingen rolle for tenkningen på 1700-tallet # Mange opplysningsfolk var prester. I Norge kalles noen av dem *potetprester*, fordi de spredte nyttig kunnskap.
4 # Hume skrev at vi aldri *ser* selve årsaken, bare at noe følger etter noe annet. Hvorfor er det viktig? # Det setter grenser for sikker kunnskap # Det beviser at ingenting har noen årsak|Det viser at vitenskapen er en religion|Det gjør all erfaring verdiløs # Kant sa at Hume vekket ham av en dogmatisk slummer.
4 # Hvilken likhet er det mellom opplysningstidens menneskesyn og livssynshumanismen? # Tillit til fornuften og den enkeltes frihet # Troen på at Gud skapte verden som en urmaker|Tanken om at sjelen blir født på nytt|Synet på mennesket som syndig fra fødselen # Mange humanister regner opplysningstiden som en viktig rot, sammen med antikken og renessansen.
45 # Kritikere sier at Kants menneskeverd gjelder *fornuftige* vesener. Hva blir problemet? # Små barn og alvorlig syke kan falle utenfor # Da får bare filosofer lov til å stemme|Da må alle mennesker bestå en logikkprøve|Da blir følelser viktigere enn regler # Mange kantianere svarer at verdien gjelder mennesket som slag. Andre bygger heller på sårbarhet.
5 # Horkheimer og Adorno hevdet at fornuften kan slå om i barbari. Hvilket eksempel passer best til tanken? # Byråkrati og teknikk brukt til folkemord # En forsker som gjør en regnefeil|Et samfunn som slutter å bruke tall|En stat som gir alle gratis skole # Fornuft som bare spør *hvordan* og aldri *hvorfor*, kalles instrumentell.
5 # Hvordan bør vi vurdere at Kant både begrunnet menneskeverdet og skrev rasistisk? # Prinsippet hans kan brukes til å kritisere det han selv skrev # Alt han skrev, må derfor være galt|Det spiller ingen rolle hva han skrev om andre|Rasismen var riktig på hans egen tid # Vi må se begge deler. Samtidige av ham kritiserte rasisme og slaveri, så tiden forklarer ikke alt.`,
  P: `1 # Kant oppfordret folk til å tenke selv. # Kant mente at vanlige folk ikke burde tenke selv.
1 # Rousseau skrev om samfunnskontrakten. # Rousseau forsvarte kongens makt fra Gud.
2 # Empirister legger vekt på erfaring. # Empirister mener at erfaring er uten betydning.
2 # Mange opplysningsfilosofer trodde på Gud. # Alle opplysningsfilosofene var ateister.
3 # Olympe de Gouges krevde rettigheter for kvinner. # Erklæringen fra 1789 ga kvinner stemmerett.
3 # Autonomi hos Kant henger sammen med moral. # Autonomi hos Kant betyr å gjøre det man har lyst til.
4 # Frihetsidealene levde samtidig med slavehandelen. # Slavehandelen var avskaffet før opplysningstiden.
5 # Opplysningstidens egne prinsipper kan brukes til å kritisere den. # Man må velge mellom å godta eller forkaste hele opplysningstiden.`,
  A: `123 # Koble tenkeren til tanken. # Descartes = Jeg tenker, altså er jeg til|Locke = Sinnet er en tom tavle|Rousseau = Samfunnet har fordervet det gode mennesket|Kant = Mennesket er mål i seg selv|Wollstonecraft = Kvinner har samme fornuft som menn
345 # Koble spørsmålet til den som er kjent for å stille det. # Hva kan jeg ikke tvile på? = Descartes|Hvordan kan vi vite at noe er en årsak? = Hume|Hvordan bør statens makt deles? = Montesquieu|Hvorfor kalles bare menn frie? = Olympe de Gouges|Hvordan unngår vi alles krig mot alle? = Hobbes`,
  S: [ { g: "1234", sp: "Rasjonalist eller empirist?", k: ["Rasjonalist", "Empirist"], t: `0 # «Sikker kunnskap finnes ved ren tenkning.»
0 # «Sansene kan lure meg, men ikke logikken.»
0 # «Noen ideer er medfødte.»
1 # «Alt i sinnet har først vært i sansene.»
1 # «Et nyfødt barn vet ingenting om verden.»
1 # «Vis meg det du har observert.»
1 # «Uten erfaring er tankene tomme ord.»` },
    { g: "345", sp: "Hvem ligger tanken nærmest?", k: ["Hobbes", "Rousseau", "Kant"], t: `0 # «Uten en sterk stat ville vi aldri vært trygge.»
0 # «Mennesker er drevet av frykt og egeninteresse.»
0 # «Vi gir fra oss frihet for å slippe krig.»
1 # «Den første som gjerdet inn jord og sa at den var hans, skapte ulikheten.»
1 # «Barnet er godt fra naturens hånd.»
1 # «Vi har mistet noe ekte på veien mot sivilisasjonen.»
2 # «Handle bare slik at regelen din kan gjelde for alle.»
2 # «Den frie følger loven hen selv har innsett er rett.»
2 # «Et menneske har ingen pris.»` } ],
  Y: `345 # Synet at kunnskap bygger på erfaring, er [empirisme|rasjonalisme|deisme]. Troen på en skaper som ikke griper inn, er [deisme|ateisme|empirisme]. Å gi seg selv en moralsk lov kaller Kant [autonomi|tabula rasa|naturtilstand]. # Tre begreper som går igjen i drøftinger om opplysningstiden.`,
  M: `345 # Trykk på setningene som er *kritikk* av opplysningstiden. # Fornuften gjorde det mulig å utfordre eneveldet.|*Frihet for «alle» gjaldt i praksis menn med eiendom.|Maktfordeling er fortsatt viktig i demokratier.|*Fornuft uten etikk kan bli et redskap for undertrykking.|Toleranse ble et ideal. # En god drøfting tar med begge sider og sier hvilken målestokk kritikken bruker.`
});

/* ============================== DET MODERNE MENNESKET ============================== */
FIG.md_tid = () => F.tidslinje([[1844, "Marx skriver om fremmedgjøring"], [1859, "Darwin: Artenes opprinnelse"], [1900, "Freud: Drømmetydning"], [1943, "Sartre: Væren og intet"], [1949, "de Beauvoir: Det annet kjønn"]]);
FIG.md_krenk = () => F.flyt(["Kopernikus: Jorda er ikke i sentrum", "Darwin: Mennesket er i slekt med dyrene", "Freud: Jeget er ikke herre i eget hus"], { farger: ["bla", "gronn", "lilla"] });
FIG.md_freud = () => F.tabell([["Del", "Styres av", "Eksempel"], ["Detet", "drifter", "«Jeg vil ha det nå!»"], ["Jeget", "virkeligheten", "«Kan det vente litt?»"], ["Overjeget", "normer", "«Sånt gjør man ikke.»"]]);
FIG.md_marx = () => kilde("Det er ikke menneskenes bevissthet som bestemmer deres væren, men omvendt deres samfunnsmessige væren som bestemmer deres bevissthet.", "Fra et forord, oversatt", "Karl Marx", "1859");
FIG.md_to = () => toKilder(kilde("Kunden er en ressurs vi skal utnytte bedre.", "møtereferat", TENKT + "bedrift"), kilde("Jeg er ikke en kunde på sykehjemmet. Jeg heter Ragnhild.", "Fra et leserinnlegg", TENKT + "beboer"));
rel({
  id: "re-moderne", navn: "Det moderne mennesket", ikon: "🪞", om: "Marx, Darwin, Nietzsche, Freud, eksistensialistene, Arendt og Foucault om hvem vi er.",
  forklar: () => [
    { t: "Freud skrev at mennesket har fått tre slag mot selvbildet sitt. Hvert av dem gjorde oss mindre enestående. Moderne filosofi handler mye om hva som er igjen når mennesket ikke lenger er midtpunktet.", f: FIG.md_krenk() },
    { t: "**Marx:** Mennesket er et *arbeidende* og samfunnsmessig vesen. Når arbeideren ikke rår over arbeidet sitt og det hun lager, blir hun **fremmedgjort**. Tankene våre er preget av hvordan vi lever og hvem som har makt.", f: FIG.md_marx() },
    { t: "**Darwin** viste at mennesket er blitt til ved evolusjon. **Naturalismen** forklarer mennesket med naturens lover. Mange troende forener evolusjon med tro på en skaper, mens noen avviser den. Et filosofisk spørsmål står igjen: Er moral og bevissthet *bare* biologi? Den som svarer med én enkel årsak på noe sammensatt, driver **reduksjonisme**.", f: FIG.md_tid() },
    { t: "**Nietzsche** mente at de gamle verdiene hadde mistet kraften, og at mennesket måtte skape nye. Han kritiserte medlidenhet og flokkmentalitet. Nazistene misbrukte tekstene hans, som søsteren hadde redigert. Selv foraktet han antisemittisme." },
    { t: "**Freud:** Mye av det vi gjør, styres av det **ubevisste**. Jeget må forhandle mellom drifter, normer og virkelighet. Flere av teoriene hans er omstridt eller forlatt i dag, men tanken om at vi ikke er gjennomsiktige for oss selv, har festet seg.", f: FIG.md_freud() },
    { t: "**Eksistensialistene:** Sartre mente at vi skaper oss selv gjennom valg. Simone de Beauvoir viste at friheten ikke er likt fordelt: Kvinnen er gjort til «den andre», og kjønnsrollen er en **sosial konstruksjon**: noe man *blir* gjort til, ikke bare er født med.", f: spalter([["Sartre", "bla", ["Vi er dømt til å være frie"]], ["De Beauvoir", "oransje", ["Friheten er ulikt fordelt"]]], { pause: .3 }) },
    { t: "**Samfunn og makt:** Hannah Arendt fulgte rettssaken mot Adolf Eichmann og skrev om *det ondes banalitet*: Store forbrytelser kan utføres av folk som slutter å tenke selv. Michel Foucault undersøkte **disiplinering**: hvordan skoler, fengsler og fag får oss til å styre oss selv etter normer. Frantz Fanon beskrev hva kolonimakt gjør med selvbildet.", f: F.tabell([["Tenker", "Spørsmål"], ["Arendt", "Hva skjer når vi slutter å tenke selv?"], ["Foucault", "Hvem bestemmer hva som er normalt?"], ["Fanon", "Hva gjør undertrykking med selvbildet?"]]) },
    { t: "**Hans Skjervheim** advarte mot *objektivering*: å møte den andre som et faktum og ikke som en deltaker. Spør deg til muntlig: Hva slags menneskesyn ligger i et skoletall, en diagnose eller en algoritme?", f: FIG.md_to() }
  ],
  B: `1 # det ubevisste # det i sinnet vi ikke selv har oversikt over # ubevisst|det ubevisste
1 # evolusjon # at arter endrer seg over tid gjennom naturlig utvalg # evolusjonen
2 # fremmedgjøring # å miste råderett over eget arbeid og kjenne seg som en fremmed # fremmedgjøringen|fremmedgjort
2 # naturalisme # synet at alt kan forklares med naturen og dens lover # naturalismen
2 # overjeget # delen av sinnet som rommer normer og samvittighet hos Freud # overjeg
3 # objektivering # å behandle et menneske som en ting # objektiveringen
3 # det ondes banalitet # Arendts tanke om ondskap utført av tankeløse mennesker # =
3 # disiplinering # å forme folk til å styre seg selv etter normer # disiplineringen
4 # reduksjonisme # å forklare noe sammensatt med bare én enkel årsak # reduksjonismen
4 # sosial konstruksjon # noe som er skapt av mennesker i fellesskap og kan endres # =`,
  H: `1859 # Darwins «Artenes opprinnelse» # Darwin forklarte evolusjon ved naturlig utvalg
1883 # Nietzsches «Slik talte Zarathustra» # den første delen av Nietzsches bok om Zarathustra kom ut
1900 # Freuds «Drømmetydning» # Freud ga ut boka om drømmer og det ubevisste (trykket i 1899)
1949 # Beauvoirs «Det annet kjønn» # de Beauvoir skrev at kvinnen er gjort til den andre
1963 # Arendts bok om Eichmann # Arendt beskrev det ondes banalitet`,
  Q: `1 # Hva mente Freud med det ubevisste? # At vi styres av mer enn vi selv vet om # At vi er bevisstløse når vi sover|At vi aldri husker noe fra barndommen|At vi mangler evnen til å tenke # Drømmer og forsnakkelser kunne avsløre det skjulte, mente han.
1 # Hva la Marx vekt på når han beskrev mennesket? # Arbeid og samfunnsforhold # Drømmer og barndom ~ Det passer til Freud.|Bønn og faste|Arv og gener # Vi skaper verden og oss selv gjennom arbeid.
1 # Hva handler *Det annet kjønn* av Simone de Beauvoir om? # Hvordan kvinnen er blitt gjort til «den andre» # At kvinner og menn har ulik hjerne|At ekteskapet er innstiftet av Gud|At menn bør få bestemme mer hjemme # Boka fra 1949 er en av de viktigste i feministisk filosofi.
1 # Hva viste Darwin om mennesket? # At vi er i slekt med andre arter # At vi er skapt på sju dager|At vi stammer fra dagens sjimpanser|At vi er den sterkeste arten # Vi og sjimpansene har felles stamfar. Vi stammer ikke fra dem som lever nå.
2 # Les sitatet av Marx. Hva former tankene våre ifølge ham? # Måten vi lever og arbeider sammen på # Stjernene vi er født under|Ideene som finnes i en egen verden|Språket vi snakker i drømme # Han snudde på Platon: Livet kommer før ideene. # Hva er det som bestemmer hva? # md_marx
2 # Hva er forskjellen på *detet* og *overjeget* hos Freud? # Detet er drifter, overjeget er normer # Detet er kroppen, overjeget er hjernen|Detet er barnet, overjeget er den voksne|Detet er godt, overjeget er ondt # Jeget må megle mellom dem.
2 # Hva mente Hannah Arendt med det ondes banalitet? # At store forbrytelser kan utføres av vanlige folk som lar være å tenke # At ondskap er kjedelig og derfor ikke verdt å studere|At alle mennesker innerst inne er like onde|At Eichmann var uskyldig i det han var tiltalt for # Hun mente ikke at forbrytelsen var liten eller at han var uten skyld. Forskere diskuterer fortsatt om hun leste Eichmann riktig.
2 # Hva er *fremmedgjøring* hos Marx? # Arbeideren mister råderetten over arbeidet sitt # Arbeideren flytter til et fremmed land|Arbeideren får en ny og ukjent sjef|Arbeideren tror ikke lenger på Gud # Da blir også forholdet til andre og til seg selv fremmed.
3 # Hva er *objektivering* i eksemplene fra bedriften og sykehjemmet? # At et menneske omtales som en ting å bruke # At et menneske blir beskrevet riktig og nøytralt|At et menneske får vite hva det koster|At et menneske snakker om seg selv # Ragnhild krever å bli møtt som en person med navn. # Hva blir kunden kalt? # md_to
3 # Hva mener Foucault med at makt *former* oss? # Vi lærer å overvåke og styre oss selv # Politiet bruker mer vold enn før i tiden|De rike eier de fleste fabrikkene i landet|Lovene er de samme i alle land # Karakterer, timeplaner og diagnoser gjør at vi sammenligner oss med en norm.
3 # Hvordan skiller Sartre og de Beauvoir seg når de skriver om frihet? # Hun viser tydeligere hvordan samfunnet begrenser noen # Han mener at frihet ikke finnes, hun at den finnes|Hun mener at frihet bare gjelder for menn|Han skriver bare om frihet fra religion # Sartre la først mest vekt på den enkeltes valg. Begge regnes som eksistensialister.
3 # Hvorfor er det misvisende å kalle Nietzsche nazist? # Han døde lenge før og foraktet antisemittisme # Han var medlem av et annet parti i Tyskland|Han skrev bare om musikk og kunst|Han brøt med Hitler før krigen # Søsteren redigerte etterlatte tekster. Det er likevel lov å spørre om noe i tekstene gjorde misbruket lettere.
34 # Hva er *reduksjonisme*? # Å forklare noe sammensatt med bare én årsak # Å gjøre teksten kortere før man leverer|Å mene at mennesker har ingen verdi|Å skrive om natur i stedet for kultur # «Kjærlighet er *bare* kjemi» er et typisk eksempel. Kjemien finnes, men ordet «bare» er påstanden.
4 # En leder sier at «folk er late av natur og må kontrolleres». Hvordan ville en eksistensialist innvende? # Mennesket har ingen fast natur å skylde på # Lederen har rett, men bør si det penere|Latskap skyldes gener og kan ikke endres|Kontroll er bra fordi Gud ser alt vi gjør # Ingen er lat slik en stein er hard. Vi velger, også innenfor rammer.
4 # Hvordan kan en *kristen* forholde seg til evolusjonsteorien? Hva er riktigst? # Mange ser den som måten Gud skaper på, mens andre avviser den # Alle kristne avviser den, siden den strider mot Bibelen|Alle kristne godtar den uten å tenke over det|Kristne har ikke lov til å mene noe om biologi # Den katolske kirke og Den norske kirke ser ikke noen nødvendig konflikt. Kreasjonister leser skapelsesfortellingen bokstavelig.
4 # Hva kan Fanons analyse av kolonimakt tilføre samtalen om menneskesyn? # At undertrykte kan ta inn den andres nedvurderende blikk # At kolonitiden stort sett var til det beste for alle|At menneskesyn ikke har noe med politikk å gjøre|At alle folk har opplevd det samme # Det kan sammenlignes med fornorskingen, der mange lærte å skamme seg over det samiske.
4 # Hva kritiserer Skjervheim når han skiller mellom *deltaker* og *tilskuer*? # At vi gjør andre til fakta i stedet for å ta dem på alvor # At folk ser for mye på idrett og for lite på kunst|At forskere deltar for mye i politikken|At elever snakker for mye i timene # Sier noen «regnet er urettferdig mot meg», kan du svare på påstanden (deltaker) eller tenke «nå er han sur igjen» (tilskuer).
45 # Freuds teorier er vanskelige å prøve vitenskapelig. Hvorfor leses han likevel i filosofi? # Han endret spørsmålene vi stiller om oss selv # Alt han skrev, er senere bevist i forsøk|Han var den første som skrev om sjelen|Filosofi har ingen krav til begrunnelser # En tenker kan være viktig for idéhistorien uten at alle teoriene holder.
5 # Hvilken spenning finnes mellom *naturalismen* og tanken om *menneskeverd*? # Naturen viser hva som er, ikke hva som bør være # Naturalister mener alltid at mennesker er verdiløse|Menneskeverd er et begrep fra biologien|Naturen gir alle arter de samme juridiske rettighetene # Fra Hume har vi skillet mellom *er* og *bør*. Naturalister må begrunne verdier på en annen måte, for eksempel i empati og fellesskap.
5 # Hvis samfunnet former oss helt, hva blir igjen av ansvaret? Hvilken posisjon er best begrunnet? # Vi er formet, men kan bli bevisst på det og handle annerledes # Ingen kan noen gang klandres for noe de har gjort|Alle er fullt ansvarlige, uansett tvang og oppvekst|Ansvar er et ord bare religiøse kan bruke # Å oppdage makten er ofte det første skrittet mot å endre den. Både Marx, de Beauvoir og Fanon skrev for å forandre.`,
  P: `1 # Freud la vekt på det ubevisste. # Freud mente at vi har full oversikt over oss selv.
1 # Mennesket og sjimpansen har felles stamfar. # Mennesket stammer fra sjimpanser som lever i dag.
2 # Marx mente at samfunnsforhold preger tankene våre. # Marx mente at tankene våre er uavhengige av samfunnet.
2 # Sartre mente at vi er ansvarlige for valgene våre. # Sartre mente at naturen vår bestemmer hvem vi blir.
3 # Arendt mente at Eichmann var skyldig. # Arendt mente at Eichmann burde frikjennes.
3 # Nietzsche døde i 1900. # Nietzsche støttet Hitler i 1930-årene.
4 # Et tall kan bære med seg et menneskesyn. # Tall om mennesker er alltid uten verdivalg.
5 # Å forklare noe er ikke det samme som å unnskylde det. # Den som forklarer hvorfor noe skjedde, har også unnskyldt det.`,
  A: `123 # Koble tenkeren til stikkordet. # Marx = Fremmedgjøring|Freud = Det ubevisste|Darwin = Naturlig utvalg|de Beauvoir = Den andre|Arendt = Det ondes banalitet|Foucault = Disiplinering
345 # Koble spørsmålet til tenkeren som kunne ha stilt det. # Hvem eier det du har laget? = Marx|Hva er det du ikke vil vite om deg selv? = Freud|Hvem har bestemt hva som er normalt? = Foucault|Tenkte du selv, eller fulgte du bare ordre? = Arendt|Snakker du til meg eller om meg? = Skjervheim|Hvilke verdier har du skapt selv? = Nietzsche`,
  S: [ { g: "2345", sp: "Hvilket menneskesyn bygger utsagnet på?", k: ["Naturalisme", "Eksistensialisme", "Marxisme"], t: `0 # «Forelskelse er hormoner som sørger for at arten overlever.»
0 # «Moral er en egenskap som har gitt flokken fordeler.»
0 # «Vi er dyr med uvanlig stor hjerne.»
1 # «Du er summen av valgene dine.»
1 # «Å la være å velge er også et valg.»
1 # «Ingen kan leve livet ditt for deg.»
2 # «Det er de som eier, som bestemmer hva vi tror er naturlig.»
2 # «Jobben tar tiden min, og det jeg lager, er ikke mitt.»
2 # «Endre arbeidslivet, så endrer du menneskene.»` },
    { g: "1234", sp: "Detet, jeget eller overjeget?", k: ["Detet", "Jeget", "Overjeget"], t: `0 # «Jeg vil ha hele kaka med en gang!»
0 # «Jeg har lyst til å slå.»
1 # «Hvis jeg venter til i morgen, får jeg råd til begge deler.»
1 # «Jeg er sint, men det lønner seg å snakke først.»
2 # «Du burde skamme deg.»
2 # «En skikkelig person sier alltid takk.»` } ],
  Y: `345 # Å gjøre et menneske til en ting kalles [objektivering|disiplinering|evolusjon]. Å forklare noe sammensatt med én enkel årsak kalles [reduksjonisme|naturalisme|humanisme]. Hos Marx blir arbeideren [fremmedgjort|ubevisst|opplyst] når hun ikke rår over arbeidet sitt. # Begrepene kan brukes på skole, arbeidsliv og sosiale medier.`,
  M: `345 # Tenkt artikkel om ungdom og skjerm. Trykk på setningene som er *reduksjonistiske*. # Skjermbruk henger sammen med flere forhold.|*Ungdoms uro er rett og slett et dopaminproblem.|Noen bruker nettet for å finne venner.|*Alt dette kommer av evolusjonen, ferdig forklart.|Årsakene varierer fra person til person. # Kjemi og evolusjon kan være en del av forklaringen. Problemet er påstanden om at det er *hele* forklaringen.`
});

/* ============================== ØSTLIGE MENNESKESYN ============================== */
FIG.os_tre = () => rekken([[F.filosof("konfucius", { b: 120 }), "Konfucius (551–479 f.Kr.). Ingen vet hvordan han så ut."], [F.symbol("taoisme", { b: 110 }), "yin og yang"], [F.symbol("hinduisme", { b: 110 }), "Om, hellig lyd i hinduismen"], [F.symbol("buddhisme", { b: 110 }), "dharmahjulet"]], 140);
FIG.os_konf = () => kilde("Det du ikke ønsker for deg selv, skal du ikke gjøre mot andre.", "Fra Samtalene, oversatt", "Konfucius, slik elevene gjenga ham", "ca. 400-tallet f.Kr.");
FIG.os_rel = () => F.tabell([["Forhold i konfusianismen", "Gjensidig plikt"], ["hersker og undersått", "omsorg og lojalitet"], ["foreldre og barn", "kjærlighet og respekt"], ["ektefeller", "ulike oppgaver"], ["eldre og yngre søsken", "vennlighet og ærbødighet"], ["venner", "tillit"]]);
FIG.os_selv = () => spalter([["Advaita vedanta", "oransje", ["Selvet (atman) er ett med det guddommelige (brahman)", "Oppdag hvem du egentlig er"]], ["Buddhisme", "gronn", ["Det finnes ikke noe fast selv (anatta)", "Slipp taket i «jeg» og «mitt»"]]], { pause: .3 });
FIG.os_vogn = () => F.flyt(["hjul + aksel + vognkasse = «vogn»", "kropp + følelser + tanker + vilje + bevissthet = «jeg»", "Tar du bort delene, finner du ingen egen «vogn» og ikke noe eget «jeg»"], { farger: ["bla", "gronn", "lilla"] });
rel({
  id: "re-ostlig", navn: "Østlige menneskesyn", ikon: "☯️", om: "Konfucius, taoismen, vedanta og buddhistisk filosofi om selvet og fellesskapet.",
  forklar: () => [
    { t: "«Østlig filosofi» er en merkelapp på mange tradisjoner som er like uenige med hverandre som de vestlige. Her møter du fire: konfusianisme, taoisme, vedanta og buddhistisk filosofi.", f: FIG.os_tre() },
    { t: "**Konfucius** levde i en urolig tid i Kina. Mennesket blir menneske gjennom *forholdene* sine. **Ren** er medmenneskelighet, og **li** er høflighet og riter som øver den opp. Det gode samfunnet begynner i familien og hos den som øver på seg selv.", f: FIG.os_konf() },
    { t: "**Etterfølgerne var uenige:** Mengzi mente at mennesket er godt av natur, som en spire som må få vokse. Xunzi mente at vi er egoistiske av natur og må formes av oppdragelse. Sammenlign med Rousseau og Hobbes, som diskuterte det samme to tusen år senere.", f: FIG.os_rel() },
    { t: "**Taoismen** (daoismen) er kritisk til regler og ambisjoner. Boka *Daodejing* er etter tradisjonen skrevet av **Laozi**, men ingen vet om han har levd. **Dao** er veien alt følger. **Wu wei** er å handle uten å tvinge, som vannet som finner veien. *Yin* og *yang* er motsetninger som utfyller hverandre, som mørkt og lyst.", f: F.symbol("taoisme", { b: 130 }) },
    { t: "**Zhuangzi**, den andre store taoisten, drømte en gang at han var en sommerfugl. Da han våknet, spurte han: Er jeg Zhuangzi som har drømt at jeg var en sommerfugl, eller en sommerfugl som nå drømmer at den er Zhuangzi? Kan vi være sikre på hva som er virkelig?" },
    { t: "**Vedanta** bygger på Upanishadene i hinduismen. Filosofen Shankara mente at det innerste selvet, **atman**, er ett med **brahman**, det som ligger bak alt. Opplevelsen av å være atskilt er uvitenhet. Andre hinduistiske filosofer, som Ramanuja og Madhva, var uenige og holdt på forskjellen mellom sjelen og Gud.", f: FIG.os_selv() },
    { t: "**Buddhistisk filosofi** sier at det vi kaller «jeg», er en strøm av skiftende deler: **anatta**, ikke-selv. I en gammel dialog forklarer munken Nagasena det med en vogn. Nagarjuna gikk videre og sa at *alt* er tomt for egen, uavhengig eksistens (**shunyata**, tomhet).", f: FIG.os_vogn() },
    { t: "**Samsara** og karma gir et menneskesyn der livet er en del av noe større enn én livstid, og der dyr og mennesker hører sammen. Derfor er **ahimsa**, ikke-vold mot alt levende, et viktig ideal, særlig i jainismen.", f: F.bilde("samsara", { utforsk: true, maks: 440 }) },
    { t: "**Pass på motsetningen «øst mot vest»:** «Østen er kollektiv og åndelig, Vesten er individualistisk og fornuftig» er en stereotypi. India har hatt streng logikk og materialister, og Vesten har mystikere og fellesskapstenkere. Sammenlign *tenkere*, ikke himmelretninger." }
  ],
  B: `1 # konfusianisme # tradisjon etter Konfucius om medmenneskelighet, riter og familie # konfusianismen
1 # taoisme # kinesisk tradisjon om å leve i pakt med veien, dao # taoismen|daoisme|daoismen
2 # ren # medmenneskelighet hos Konfucius # =
2 # li # høflighet, skikk og riter hos Konfucius # =
2 # wu wei # å handle uten å tvinge # =
2 # atman # det innerste selvet i hinduistisk filosofi # =
2 # brahman # det som ligger bak og i alt som finnes, i hinduistisk filosofi # =
3 # anatta # læren om at det ikke finnes et fast selv # anatman|ikke-selv
3 # advaita vedanta # retning som lærer at atman og brahman er ett # advaita
4 # shunyata # tomhet: ingenting finnes uavhengig av alt annet # shunyata|tomhet
4 # ahimsa # ikke-vold mot alt levende # =`,
  Q: `1 # Hvem er kjent for begrepene *ren* og *li*? # Konfucius # Laozi ~ Han knyttes til taoismen.|Buddha|Shankara ~ Han var filosof i hinduismen. # Han levde i Kina 551–479 f.Kr. ifølge tradisjonen.
1 # Hva betyr *wu wei*? # Å handle uten å tvinge # Å arbeide hardt hver dag|Å ofre til forfedrene|Å adlyde keiseren blindt # Det er ikke latskap, men å virke i takt med tingene.
1 # Hva lærer buddhismen om selvet? # At det ikke finnes et fast og uforanderlig selv # At selvet er en liten gnist av Gud|At selvet dør og forsvinner for godt|At selvet er sterkere enn alle andre # Læren heter anatta på pali.
1 # Hvor er menneskets viktigste læringssted ifølge Konfucius? # I familien og de nære forholdene # I stillhet, langt borte fra andre|I kamp mot andre folk|I drømmer og syner # Den som lærer omsorg og respekt der, kan også styre et rike godt.
2 # Les sitatet av Konfucius. Hva kalles denne tanken? # Den gylne regel i negativ form # Det kategoriske imperativ|Den gylne middelvei|Læren om karma # Lignende regler finnes i mange tradisjoner, uavhengig av hverandre. # Hva skal du *ikke* gjøre? # os_konf
2 # Hva var Mengzi og Xunzi uenige om? # Om mennesket er godt eller egoistisk av natur # Om keiseren var en gud eller et menneske|Om Konfucius hadde levd på ordentlig|Om India eller Kina hadde den eldste kulturen # Begge mente likevel at oppdragelse er viktig: for å dyrke spiren eller for å rette det skjeve.
2 # Hva mente Shankara? # At selvet egentlig er ett med brahman # At selvet er en samling av skiftende deler|At mennesket er helt atskilt fra Gud|At bare den synlige verden er virkelig # Retningen heter advaita, som betyr «ikke-to».
2 # Hva skal bildet av vognen vise i buddhistisk filosofi? # At «jeg» er et navn på deler som virker sammen # At kroppen er en vogn som sjelen kjører|At livet er en reise med et klart mål|At mennesker trenger faste redskaper # Bildet finnes i *Milindapanha*, en samtale mellom en munk og en konge. # Hva er igjen når alle delene er borte? # os_vogn
3 # Hvordan skiller Shankara og Buddha seg i synet på selvet? # Den ene finner et evig selv, den andre finner ikke noe # Den ene er ateist, den andre er kristen|Den ene tror på karma, den andre avviser karma|Den ene skrev på latin, den andre på gresk # Begge mener at det vanlige bildet vi har av oss selv, er en illusjon. # Hva står øverst i hver spalte? # os_selv
3 # Hvordan ville en taoist kritisere Konfucius? # Regler og riter gjør oss kunstige # Riter er altfor lite strenge|Familien er uviktig i forhold til staten|Fornuften bør styre over naturen # Det gode kommer når man slutter å presse det fram, mener taoisten.
3 # Hva er Nagarjunas tanke om *tomhet*? # At ting bare finnes i forhold til annet # At ingenting i verden finnes|At livet er uten verdi og glede|At verdensrommet er uten stjerner # Tomhet betyr avhengighet, ikke nihilisme. Et barn er bare barn i forhold til foreldre.
3 # Zhuangzi og sommerfuglen: Hvilket filosofisk problem reiser historien? # Hvordan vi vet hva som er virkelig # Hvordan dyr og insekter kommuniserer|Hvorfor drømmer varsler om framtiden|Hvem som har rett til å eie naturen # Descartes stilte et lignende spørsmål, men svarte på en annen måte.
34 # Hva har Mengzi og Rousseau felles? # Troen på at mennesket er godt av natur # Troen på at staten må være streng|Avvisning av all oppdragelse|Interesse for gjenfødelse # Likheten er slående, men Mengzi så familien og ritene som veien, mens Rousseau var kritisk til samfunnets skikker.
4 # En elev skriver: «I Østen tenker de på gruppen, i Vesten på seg selv.» Hva er den beste rettingen? # Å vise til tenkere som bryter med mønsteret # Å bytte om, så Østen blir individualistisk|Å skrive at alle kulturer er helt like|Å droppe sammenligninger mellom kulturer # Taoister søkte frihet fra fellesskapets krav, og Aristoteles så mennesket som et samfunnsvesen.
4 # Hvordan kan læren om *anatta* begrunne medfølelse? # Skillet mellom min og din lidelse blir mindre viktig # Andre finnes ikke, så deres lidelse er uviktig|Medfølelse gir et sterkere og større selv|Bare den som har et fast selv, kan lide # Filosofen Shantideva argumenterte slik på 700-tallet.
4 # Hvordan kan konfusianismen både *støtte* og *kritisere* makt? # Undersåtter skal være lojale, men herskeren må være god # Herskeren er alltid en gud og kan ikke kritiseres|Den krever valg hvert fjerde år|Den avviser alle former for styre # Mengzi mente at en hersker som undertrykker folket, mister retten til å styre.
4 # Hva er en vanlig feministisk kritikk av konfusiansk tradisjon? # At kvinner fikk en underordnet plass i forholdene # At den ga kvinner for mye makt i staten|At den bare handler om kvinner og barn|At den ble grunnlagt av en kvinne # Dagens konfusianske tenkere diskuterer om *ren* kan tenkes uten rangordningen.
45 # Hva er *forskjellen* mellom stoikernes sinnsro og taoistenes wu wei? # Stoikeren styrer med fornuft, taoisten slipper grepet # Stoikeren søker rus, taoisten søker rikdom|Stoikeren tror på karma, taoisten tror på nåde|Stoikeren skrev om natur, taoisten bare om staten # Begge vil leve i tråd med naturen, men forstår «naturen» ulikt.
5 # Kan man ha moralsk ansvar uten et fast selv? Hvordan svarer mange buddhister? # Ja, handlinger virker videre i en ubrutt strøm # Nei, uten et selv er alle handlinger like gode|Ja, for selvet er egentlig evig og uforanderlig|Nei, ansvar er noe bare guder kan ha # Den voksne er ikke helt den samme som barnet, men heller ikke en annen.
5 # Hva er mest krevende når vi oversetter *ren* med «kjærlighet» eller *dao* med «Gud»? # Vi legger egne forestillinger inn i ordet # Ordene får for mange bokstaver på norsk|Ordene er forbudt å oversette|Oversettelsen blir alltid riktig # Derfor beholder fagfolk ofte originalordet og forklarer det.`,
  P: `1 # Konfucius la vekt på familie og riter. # Konfucius mente at mennesket bør leve helt alene.
1 # Yin og yang utfyller hverandre. # Yin er det onde og yang er det gode.
2 # Buddhismen lærer ikke-selv. # Buddhismen lærer at sjelen er evig og uforanderlig.
2 # Shankara mente at atman og brahman er ett. # Shankara mente at det ikke finnes noe selv.
3 # Østlige tenkere har vært uenige med hverandre. # Alle østlige tenkere har det samme menneskesynet.
3 # Tomhet i buddhismen betyr at alt henger sammen med noe annet. # Tomhet i buddhismen betyr at ingenting har noen verdi.
4 # I India fantes det også materialistiske filosofer. # Indisk filosofi har alltid vært religiøs.
5 # Lignende tanker kan oppstå uavhengig av hverandre. # Når to tenkere ligner, må den ene ha lest den andre.`,
  A: `123 # Koble tradisjonen til kjernen. # Konfusianisme = Mennesket blir til gjennom forhold og plikter|Taoisme = Lev i takt med veien, uten å tvinge|Advaita vedanta = Selvet er ett med det guddommelige|Buddhisme = Det finnes ikke noe fast selv|Jainisme = Ikke skad noe levende
345 # Koble tanken til en som ligner i en annen tradisjon. # Mengzi: mennesket er godt av natur = Rousseau|Xunzi: mennesket må formes av regler = Hobbes|Zhuangzi: Hvordan vet jeg at jeg er våken? = Descartes|Buddhismen: «jeg» er en strøm av inntrykk = Hume|Konfucius: dyd kommer av øving = Aristoteles`,
  S: [ { g: "2345", sp: "Hvilken tradisjon hører utsagnet til?", k: ["Konfusianisme", "Taoisme", "Buddhisme"], t: `0 # «En sønn skal være en sønn, og en far skal være en far.»
0 # «Øv på høflighet til den kommer fra hjertet.»
0 # «Den som styrer seg selv, kan styre et rike.»
1 # «Vannet er mykt, men det sliper steinen.»
1 # «Jo flere regler, desto flere tyver.»
1 # «Den kloke gjør ingenting med makt, og alt blir gjort.»
2 # «Det du kaller deg selv, er som en elv: aldri den samme.»
2 # «Slipp taket i det du klamrer deg til.»
2 # «Alt som er satt sammen, går i oppløsning.»`, hint: "Forhold og plikter, naturlig flyt, eller forgjengelighet?" } ],
  Y: `345 # Medmenneskelighet heter [ren|dao|karma] hos Konfucius. Å handle uten å tvinge heter [wu wei|ahimsa|li]. Læren om ikke-selv heter [anatta|atman|brahman]. # Legg merke til at anatta (anatman) betyr «ikke atman».`,
  M: `345 # Trykk på setningene som passer med læren om *anatta*. # Innerst inne er jeg en uforanderlig sjel.|*Jeg er en strøm av tanker, følelser og vaner.|Mitt sanne jeg er ett med Gud.|*Når jeg leter etter «meg», finner jeg bare noe som skifter.|Jeg er den Gud har skapt meg til. # «Mitt sanne jeg er ett med Gud» ligner advaita vedanta. De to andre passer bedre med blant annet kristne, jødiske og muslimske tanker om sjelen.`
});

/* ============================== MENNESKESYN PÅ TVERS ============================== */
FIG.mn_tab = () => F.tabell([["Spørsmål", "To ytterpunkter"], ["Hva er vi laget av?", "ånd og kropp, eller bare kropp"], ["Er vi frie?", "fri vilje, eller bestemt av årsaker"], ["Er vi gode?", "gode, eller tilbøyelige til det onde"], ["Hvem kommer først?", "den enkelte, eller fellesskapet"], ["Er vi spesielle?", "unntaket i naturen, eller en del av den"]]);
FIG.mn_rel = () => F.tabell([["Tradisjon", "Mennesket er …"], ["Kristendom", "skapt i Guds bilde, synder, elsket av Gud"], ["Islam", "Guds stedfortreder, født med en ren natur"], ["Jødedom", "skapt i Guds bilde, kan velge mellom to tilbøyeligheter"], ["Hinduisme", "en sjel på vei gjennom mange liv"], ["Buddhisme", "en strøm uten fast selv, kan våkne"], ["Livssyns­humanisme", "et naturvesen med fornuft og empati"]]);
FIG.mn_ubuntu = () => toKilder(kilde("Et menneske er et menneske gjennom andre mennesker.", "Ordtak, oversatt", "Zulu og xhosa, Sør-Afrika", "muntlig tradisjon"), kilde("Jeg tenker, altså er jeg til.", "Fra en bok, oversatt", "René Descartes", "1637"));
FIG.mn_venn = () => F.flyt(["1. Finn målestokken: kropp og sjel? frihet? godhet?", "2. Beskriv begge syn med deres egne ord", "3. Vis likheter og forskjeller", "4. Forklar hva forskjellen betyr i praksis"]);
rel({
  id: "re-menneskesyn", navn: "Menneskesyn på tvers", ikon: "🧍", om: "Sammenlign religiøse, filosofiske, afrikanske og samiske ideer om mennesket.",
  forklar: () => [
    { t: "«Jeg tenker, altså er jeg til», skrev Descartes. Et ordtak fra det sørlige Afrika begynner i den andre enden: Et menneske er et menneske gjennom andre mennesker. Begge svarer på det samme spørsmålet: **Hva gjør deg til deg?**", f: FIG.mn_ubuntu() },
    { t: "For å sammenligne menneskesyn trenger du faste **spørsmål**. Disse fem dekker mye. De fleste tradisjoner ligger et sted mellom ytterpunktene. **Monisme** er synet at alt i bunn og grunn er av én art. Læren om mennesket kalles **antropologi**.", f: FIG.mn_tab() },
    { t: "**Religionene:** Se på tabellen, og husk at hver linje er en forenkling. Kristne er for eksempel uenige om hvor mye arvesynden har ødelagt. I islam finnes ingen arvesynd. Mange viser til *fitra*, den rene naturen vi er født med. At mennesket er skapt i Guds bilde, kalles **gudsbildelikhet**.", f: FIG.mn_rel() },
    { t: "**Den enkelte og fellesskapet:** **Individualisme** setter den enkelte først, **kollektivisme** fellesskapet. **Ubuntu** er et **relasjonelt** menneskesyn fra det sørlige Afrika: Vi blir til gjennom hverandre. Erkebiskop Desmond Tutu brukte tanken i forsoningsarbeidet i Sør-Afrika etter apartheid. I samisk tradisjon har slekt, siida og landskap vært en del av hvem man er.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "**Er vi gode?** Hobbes, Xunzi og kristen lære om synd legger vekt på det vi må beskyttes mot. Rousseau, Mengzi og mange humanister legger vekt på det gode som kan vokse. Synet får følger: Skal skolen *kontrollere* eller *stole på* elevene?", f: spalter([["Mennesket må vernes mot seg selv", "oransje", ["Hobbes, Xunzi", "læren om synd"]], ["Det gode kan vokse", "gronn", ["Rousseau, Mengzi", "mange humanister"]]], { pause: .3 }) },
    { t: "**Menneskesyn i praksis:** Du finner dem i lover, reklame, helsevesen og algoritmer. Straffer vi for å hevne, avskrekke eller hjelpe? *Restorativ rett* vil reparere skaden og forholdet mellom partene. «En tyv er alltid en tyv» er **essensialisme**: Man gir noen en fast og nødvendig kjerne.", f: F.bilde("menneskerett", { maks: 380 }) },
    { t: "**Verdenserklæringen** fra 1948 sier at alle er født frie og like i verdighet, men begrunner det ikke med én bestemt tro. Filosofen Jacques Maritain, som var med i UNESCOs forarbeid, fortalte at de var enige om rettighetene *så lenge ingen spurte hvorfor*. Er det en styrke eller en svakhet?" },
    { t: "**Framgangsmåten** til muntlig er den samme hver gang. Velg målestokk først. Ellers blir det to foredrag etter hverandre og ingen sammenligning.", f: FIG.mn_venn() }
  ],
  B: `1 # individualisme # syn som setter den enkelte først # individualismen
1 # kollektivisme # syn som setter fellesskapet først # kollektivismen
2 # ubuntu # afrikansk tanke om at vi blir mennesker gjennom andre # =
2 # gudsbildelikhet # tanken om at mennesket er skapt i Guds bilde # gudbilledlikhet|gudbilledlighet|gudsbilledlikhet
2 # fitra # den rene naturen mennesket er født med, i islam # =
2 # arvesynd # kristen lære om at alle mennesker har del i synden # arvesynden
3 # monisme # synet at alt i bunn og grunn er av én art # monismen
3 # essensialisme # synet at noe har en fast og nødvendig kjerne # essensialismen
4 # relasjonelt menneskesyn # syn der mennesket blir til gjennom forhold til andre # =
4 # antropologi # læren om mennesket # antropologien`,
  Q: `1 # Hva betyr *ubuntu*? # At vi blir mennesker gjennom andre # At den sterkeste har rett|At mennesket er alene i verden|At fornuften er viktigst av alt # Tanken finnes i flere språk og kulturer i det sørlige Afrika.
1 # Hva betyr gudsbildelikhet i jødedom og kristendom? # At mennesket har fått del i noe som ligner Gud, for eksempel fornuft og ansvar # At Gud har armer og bein som et menneske|At mennesker kan bli guder når de dør|At man skal lage bilder av Gud # Tanken brukes til å begrunne menneskeverdet. Hva likheten består i, er omdiskutert.
1 # Hvilket syn setter den enkelte foran fellesskapet? # Individualisme # Kollektivisme|Ubuntu|Konfusianisme # De fleste samfunn har innslag av begge.
1 # Hva er en vanlig muslimsk forestilling om mennesket? # At vi er født med en ren natur # At vi er født med arvesynd|At vi blir født mange ganger|At vi ikke har noe ansvar # Den rene naturen kalles fitra. Mennesket er også Guds stedfortreder på jorda.
2 # Les ordtaket og sitatet av Descartes. Hva er den viktigste forskjellen? # Den ene begynner med fellesskapet, den andre med jeget # Den ene er religiøs, den andre er politisk|Den ene er skriftlig, den andre er en lov|Den ene handler om dyr, den andre om planter # Forskjellen gjelder hvor vi begynner når vi skal forklare hva et menneske er. # Hvem er med i hver av setningene? # mn_ubuntu
2 # Hva er forskjellen på kristent og muslimsk syn på synd ved fødselen? # Mange kristne lærer arvesynd, islam gjør det ikke # Islam lærer arvesynd, kristendommen gjør det ikke|Begge lærer at barn er født uten følelser|Ingen av dem har ord for synd # Også i kristendommen er synet på arvesynd ulikt. Den ortodokse kirke legger mer vekt på dødeligheten enn på nedarvet skyld.
2 # Hvordan brukte Desmond Tutu tanken om ubuntu? # I forsoningen etter apartheid # I kampen for å innføre apartheid|I en lov om fordeling av jord|I en bok om bønn og faste # Sannhets- og forsoningskommisjonen lot ofre og overgripere møtes. Noen mente at det gikk på bekostning av rettferdigheten.
2 # Hva er et *relasjonelt* menneskesyn? # At vi blir til gjennom forhold til andre # At alle mennesker er i familie genetisk|At vi bør være sammen hele tiden|At bare gifte mennesker er hele # Ubuntu, konfusianisme, Martin Buber og nærhetsetikken har trekk av dette.
3 # Hvilke to har mest likt syn på om mennesket er godt av natur? # Mengzi og Rousseau # Hobbes og Mengzi|Xunzi og Rousseau|Epikur og Hobbes # Begge mente at det gode er der fra starten og må få vokse.
3 # En kommune vil belønne elever med penger for å møte på skolen. Hvilket menneskesyn ligger under? # At vi styres av belønning # At vi er skapt for å søke sannhet|At vi blir til gjennom fellesskap|At vi helst vil lære av oss selv # Andre vil si at belønningen kan ødelegge den indre lysten til å lære.
3 # Hvordan skiller *restorativ* rett seg fra ren gjengjeldelse? # Den vil reparere skaden og forholdet mellom partene # Den gir alltid lengre fengselsstraff|Den lar den skyldige gå uten følger|Den lar offeret bestemme straffen alene # Konfliktrådet i Norge arbeider slik. Menneskesynet bak er at folk kan ta ansvar og endre seg.
3 # Hva kan et *samisk* perspektiv føye til i en sammenligning av menneskesyn? # At slekt og landskap kan være en del av den man er # At alle samer har nøyaktig det samme synet i dag|At mennesket er uten bånd til stedet det bor|At bare reindriftssamer har en egen kultur # Som i alle folk er det stor variasjon. Mange samer er kristne, andre er ikke religiøse, og noen er opptatt av eldre tradisjoner.
34 # Hva er *essensialisme*? # Å tenke at noe har en fast kjerne # Å tenke at alt er like viktig|Å tenke at bare penger er viktig|Å tenke at alt forandrer seg # Sartre avviste det for mennesket. Essensialisme om folkegrupper er ofte en rot til fordommer.
4 # Hvorfor er Verdenserklæringen *uten* en religiøs begrunnelse? # Folk med ulike livssyn skulle kunne slutte seg til # Alle som skrev den, var ateister|Religion var forbudt i FN i 1948|Teksten ble for lang med begrunnelser # Forslag om å nevne Gud ble diskutert og lagt bort. Ulike tradisjoner kan begrunne rettighetene på sin egen måte.
4 # Hvordan kan et *mørkt* syn på menneskets natur gi *godt* vern om den enkelte? # Da deler man makten, så ingen kan misbruke den # Da gir man all makt til den som er snillest|Da slutter man å lage lover og regler|Da stoler man på at alle gjør det rette # Mistillit til makt er en viktig grunn til domstoler, valg og fri presse.
4 # Buddhist og kristen sammen i et sorgarbeid: Hva kan de være enige om, tross ulikt syn på sjelen? # At lidelse skal møtes med medfølelse # At sjelen er evig og skapt av Gud|At det ikke finnes noe fast selv|At døden bare er en illusjon # Enighet i praksis kan leve sammen med uenighet i lære.
45 # Hva er en god innvending mot å si at «i Afrika har de ubuntu»? # Det gjør et helt kontinent til én tanke # Ubuntu er en europeisk oppfinnelse|Ingen i Afrika er opptatt av fellesskap|Ordet er for vanskelig å oversette # Afrika har over femti land og et par tusen språk. Tanken er dessuten omdiskutert blant afrikanske filosofer.
5 # Et selskap sier at appen «kjenner deg bedre enn du selv gjør». Hvilket menneskesyn er mest *utfordret*? # Tanken om det frie og selvstendige jeget # Tanken om at mennesket er et dyr|Tanken om at vi preges av vaner|Tanken om at mye i oss er ubevisst # Appen bygger på at vi er forutsigbare. Kantianeren vil spørre om vi blir styrt som midler.
5 # Hva er det beste kjennetegnet på en *god* sammenligning av to menneskesyn? # Samme spørsmål stilles til begge, og variasjonen innad er med # Det ene synet får dobbelt så mye plass som det andre|Konklusjonen sier hvem som har mest rett|Alle forskjellene blir forklart med geografi # Uten felles målestokk blir det to beskrivelser. Uten variasjon blir det stereotypier.`,
  P: `1 # Et menneskesyn kan være religiøst eller ikke-religiøst. # Bare religiøse mennesker har et menneskesyn.
1 # Ubuntu legger vekt på fellesskapet. # Ubuntu legger vekt på at hver er seg selv nok.
2 # I islam er mennesket Guds stedfortreder på jorda. # I islam er mennesket født med arvesynd.
2 # Jøder og kristne deler tanken om at mennesket er skapt i Guds bilde. # Bare kristne mener at mennesket er skapt i Guds bilde.
3 # Synet på straff bygger på et menneskesyn. # Synet på straff har ingenting med menneskesyn å gjøre.
3 # Kristne er uenige om hvor fri viljen er. # Alle kristne har samme syn på arvesynd og fri vilje.
4 # Man kan være enig om rettigheter med ulik begrunnelse. # Man må ha samme tro for å være enig om menneskerettigheter.
5 # Ingen kultur har bare ett menneskesyn. # Hver kultur har ett menneskesyn som alle deler.`,
  A: `234 # Koble tradisjonen til tanken om mennesket. # Islam = Født med en ren natur, Guds stedfortreder|Kristendom = Skapt i Guds bilde og avhengig av nåde|Hinduisme = En sjel på vei gjennom mange liv|Buddhisme = En strøm uten fast selv|Livssynshumanisme = Et naturvesen med fornuft og empati|Ubuntu = Menneske gjennom andre mennesker`,
  S: [ { g: "123", sp: "Den enkelte eller fellesskapet først?", sp1: "Hva setter utsagnet først?", k: ["Den enkelte", "Fellesskapet"], t: `0 # «Følg din egen vei, uansett hva andre sier.»
0 # «Ingen kan velge for meg.»
0 # «Rettighetene mine går foran gruppens ønsker.»
1 # «Vi er, derfor er jeg.»
1 # «En gren alene knekker, en bunt holder.»
1 # «Det du gjør, faller tilbake på hele familien.»
1 # «Man blir klok av å være en del av noe større.»` },
    { g: "345", sp: "Hvilket syn på menneskets natur ligger bak tiltaket?", sp1: "Hvilket syn på mennesket ligger bak?", k: ["Vi er til å stole på", "Vi må holdes i tømme"], t: `0 # Butikken har ubetjent kasse uten kontroll.
0 # Skolen lar elevene føre fraværet sitt selv.
0 # Fengselet har åpne dører og opplæring.
1 # Arbeidsplassen måler hvert tastetrykk.
1 # Alle elever må levere telefonen i et låst skap.
1 # Straffen økes for å skremme andre.`, hint: "Tenk på Rousseau og Hobbes." } ],
  Y: `345 # Synet som setter den enkelte først, kalles [individualisme|kollektivisme|monisme]. Tanken om at vi blir til gjennom andre, er et [relasjonelt|dualistisk|naturalistisk] menneskesyn. Å tenke at noe har en fast og nødvendig kjerne kalles [essensialisme|humanisme|relativisme]. # Begrepene gir deg en målestokk når du sammenligner.`,
  M: `345 # Tenkt innlegg om straff. Trykk på setningene som viser troen på at mennesker *kan endre seg*. # Den som gjør noe galt, skal få igjen.|*Med utdanning i fengselet kan han få et nytt liv.|Straffen må være streng nok til å skremme.|*Hun kan møte den hun skadet og ta ansvar.|En tyv er alltid en tyv. # «En tyv er alltid en tyv» er essensialistisk: Den gjør en handling til en fast egenskap ved personen.`,
  L: [ { g: "345", tittel: "To taler ved åpningen av et ungdomshus", tekst: `Tenkt eksempel:

Taler 1: «Dette huset skal gi hver enkelt av dere rom til å bli den dere vil. Ingen skal få fortelle dere hvem dere er. Vær modige, velg selv, og stå for det.»

Taler 2: «Dette huset er bygd av hender dere aldri får se. Dere er barn av noen, naboer til noen og snart forbilder for noen. Spør ikke bare hva du vil bli, men hvem som trenger deg.»`, q: `Hvilket menneskesyn preger taler 1? # Individualistisk # Relasjonelt|Dualistisk|Deterministisk # Frihet, valg og mot til å være seg selv står i sentrum. Sartre ville nikket.
Hvilken tradisjon ligger nærmest taler 2? # Ubuntu # Eksistensialisme|Epikureisme|Naturalisme # Mennesket beskrives gjennom forholdene til andre. Konfucius og nærhetsetikken ligger også nær.
Hva er en rettferdig innvending mot taler 1? # Friheten til å velge er ikke likt fordelt # Ungdom bør aldri få velge noe selv|Taleren er mot alle former for fellesskap|Valgfrihet finnes bare i rike familier # De Beauvoir pekte på at samfunnet gir noen færre muligheter enn andre.
Hva er en rettferdig innvending mot taler 2? # Fellesskapets forventninger kan bli et press # Ingen har egentlig foreldre eller naboer|Taleren sier at frihet er forbudt|Forbilder finnes ikke i virkeligheten # Den som ikke passer inn, kan trenge friheten taler 1 snakker om.` } ]
});

/* ============================== TIL MUNTLIG EKSAMEN ============================== */
FIG.mu_ord = () => F.tabell([["Oppgaveord", "Det betyr"], ["gjøre rede for", "forklar tydelig, uten å vurdere"], ["sammenligne", "likheter og forskjeller ut fra samme målestokk"], ["analysere", "del opp og vis hvordan delene virker"], ["drøfte", "vei argumenter mot hverandre og konkluder"], ["reflektere", "tenk videre, også over ditt eget ståsted"]]);
FIG.mu_disp = () => F.flyt(["Åpning: et konkret eksempel", "Problemstilling og begreper", "Hoveddel: 2–3 poenger med kilder", "Motargument og svar", "Konklusjon med forbehold"]);
FIG.mu_prob = () => spalter([["For vid", "rod", ["«Islam»", "«Er religion bra?»"]], ["For smal", "oransje", ["«Når ble STL stiftet?»", "svaret er ett tall"]], ["Passe", "gronn", ["«Hvordan kan religion både støtte og utfordre makt? Drøft med to eksempler.»"]]], { pause: .3 });
rel({
  id: "re-muntlig", navn: "Til muntlig eksamen", ikon: "🎤", om: "Problemstilling, drøfting, kilder og fagbegreper: slik viser du det du kan.", lang: true, uprovd: true,
  forklar: () => [
    { t: "Etter læreplanen kan du trekkes ut til **muntlig eksamen med forberedelsesdel** i religion og etikk. Eksamen lages og sensureres lokalt, så spør læreren hvordan det gjøres hos dere. Du skal vise at du kan *bruke* faget, ikke bare gjengi det." },
    { t: "**Les oppgaveordet først.** Mange mister uttelling fordi de gjør rede for når de skulle drøfte.", f: FIG.mu_ord() },
    { t: "**En god problemstilling** er åpen, avgrenset og mulig å svare på med faget. Begynn gjerne med «hvordan», «i hvilken grad» eller «på hvilke måter».", f: FIG.mu_prob() },
    { t: "**Å drøfte** er å la to gode synspunkter møtes. Bruk «på den ene siden», men stopp ikke der. Si *hvorfor* argumentene veier ulikt, hvilke premisser de bygger på, og hva som må til for at konklusjonen skal holde.", f: F.flyt(["Synspunkt A og grunnene for det", "Synspunkt B og grunnene for det", "Hvorfor veier de ulikt?", "Konklusjon"], { farger: ["bla", "oransje", "lilla", "gronn"] }) },
    { t: "**Bygg opp innlegget:** Et konkret eksempel fanger lytteren og gir deg noe å vende tilbake til.", f: FIG.mu_disp() },
    { t: "**Vis fagspråk og nyanser:** «mange muslimer», «i protestantisk tradisjon», «ifølge SSB i 2026». Skill mellom innenfraperspektiv og utenfraperspektiv. Si *Den norske kirke lærer*, ikke *vi tror*. Da viser du at du både kjenner stoffet og rollen din." },
    { t: "**I samtalen:** Får du et spørsmål du ikke kan svare på, tenk høyt: «Det vet jeg ikke sikkert, men ut fra …» Du viser forståelse ved å koble til noe du kan. Å be om å få spørsmålet gjentatt er helt greit.", f: F.bilde("samtale", { utforsk: true, maks: 400 }) },
    { t: "**Øv slik:** Snakk høyt i fem minutter uten manus. Få noen til å stille tre oppfølgingsspørsmål. Lag en tabell med tradisjoner, tenkere og begreper, og øv på å *koble* dem til saker i nyhetene." }
  ],
  B: `1 # problemstilling # spørsmålet innlegget ditt skal svare på # problemstillingen
1 # konklusjon # svaret du kommer fram til etter drøftingen # konklusjonen
2 # drøfte # å veie argumenter mot hverandre # drøfting
2 # avgrensning # å velge hva man tar med og ikke tar med # avgrensningen|avgrense
2 # premiss # påstand som en konklusjon bygger på # premisset
3 # motargument # argument som taler mot det du selv hevder # motargumentet
3 # utenfraperspektiv # å beskrive en religion med forskerens begreper # utenfraperspektivet
3 # innenfraperspektiv # å beskrive en religion slik de troende forstår den # innenfraperspektivet
4 # forbehold # å si hvor langt konklusjonen gjelder # forbeholdet`,
  Q: `1 # Hva betyr det å *gjøre rede for*? # Å forklare noe tydelig uten å vurdere # Å si hva man selv mener og hvorfor|Å veie argumenter mot hverandre|Å finne feil i det andre har sagt # Redegjørelsen er grunnlaget. Drøftingen kommer etterpå.
1 # Hvilken problemstilling egner seg best til *drøfting*? # I hvilken grad kan religion skape samhold i Norge? # Hvor mange er medlem i Den norske kirke?|Når ble Verdenserklæringen vedtatt?|Hva heter muslimenes hellige bok? # De andre har ett faktasvar.
1 # Hva bør en konklusjon gjøre? # Svare på problemstillingen # Ta opp et helt nytt tema|Gjenta innledningen ord for ord|Be sensor om å bestemme svaret # Den skal bygge på det du har drøftet, og gjerne ha et forbehold.
1 # Hvilket uttrykk er mest presist? # Mange muslimer faster i ramadan # Muslimer faster alltid i ramadan|Alle fra Midtøsten faster i ramadan|Folk faster i ramadan # Syke, gravide, reisende og barn er fritatt, og noen faster ikke. «Mange» er både riktig og respektfullt.
2 # Hva er galt med problemstillingen «Er religion bra?» # Den er for vid og har uklare begreper # Den kan bare besvares av religiøse|Den er for kort til å bli godkjent|Den har allerede et kjent faktasvar # Bra for hvem, til hva, og hvilken religion? Avgrens til et eksempel, et sted og en tid.
2 # Oppgaven sier *sammenlign*. Hva må du ha? # En felles målestokk for det du sammenligner # Like mange setninger om hvert av temaene|Et svar på hvilken religion som er best|Minst seks ulike religioner i samme svar # Uten samme spørsmål til begge blir det to separate redegjørelser.
2 # Hva viser at en elev skiller mellom innenfra- og utenfraperspektiv? # «Kristne tror at Jesus sto opp. Forskere spør hva troen betyr for dem.» # «Jesus sto opp, og derfor feirer vi påske.»|«Forskere har bevist at Jesus sto opp.»|«Det er tull at noen kan stå opp fra døden.» # «Kristne tror at …» verken bekrefter eller avviser troen, og så følger forskernes spørsmål.
2 # Hva bør du gjøre når du bruker et tall? # Oppgi hvor det kommer fra, og hvilket år det gjelder # Runde det opp, så det blir lettere å huske|Bruke det uten kilde for å spare tid|Bruke det som bevis for at noe er rett # Et tall sier hva som *er*, ikke hva som *bør være*.
3 # Hva er forskjellen på et motargument og en stråmann? # Et motargument møter synet slik det faktisk er # Et motargument er alltid svakere enn synet|En stråmann er et argument med gode kilder|Det er to ord for nøyaktig det samme # Bruk den sterkeste versjonen av motparten. Da blir drøftingen din bedre.
3 # Sensor spør om noe du ikke vet. Hva viser best kompetanse? # Si hva du er usikker på, og resonner ut fra det du kan # Finne på et svar som høres overbevisende ut|Skifte tema uten å svare på spørsmålet|Si at spørsmålet ikke er relevant # Å være presis om usikkerhet er en faglig styrke.
3 # «Islam er en fredelig religion.» «Islam er en voldelig religion.» Hva er problemet med *begge* påstandene? # De gir én egenskap til noe svært variert # De bruker for korte setninger i en drøfting|De handler om religion og ikke om etikk|De er sagt av folk uten utdanning # Dette gjelder alle religioner. Spør heller hvordan tekster og tradisjoner *brukes*, av hvem og når.
3 # Hvilken setning er en *premiss* i argumentet «Dyr kan lide, og derfor bør vi ikke plage dem»? # Dyr kan lide # Vi bør ikke plage dyr|Dyr har ingen rettigheter|Derfor # Det finnes også en skjult premiss: at det er galt å påføre unødig lidelse.
34 # Hva er en *skjult premiss*? # En antakelse argumentet trenger, men ikke sier # En kilde man har glemt å oppgi|En løgn i konklusjonen|En setning som er strøket ut # Å finne den er en av de beste måtene å drøfte på.
4 # Tema: religionskritikk. Hvilken disposisjon viser mest *drøfting*? # Marx' kritikk, et troende svar, og en vurdering av begge # Barndommen, familien og de siste årene til Marx|Hva Marx, Freud og Hume skrev, i alfabetisk rekkefølge|Hvorfor alle religioner er feil, med fem eksempler # Møtet mellom synspunkter og en begrunnet vurdering er det som gjør det til drøfting.
4 # En elev sier: «Statistikken viser at færre er medlemmer av kirken, altså tror færre.» Hva kan sensor spørre om? # Om medlemskap og tro er det samme # Om eleven selv er medlem i kirken|Om statistikk er lov å bruke i faget|Om kirken har mange nok ansatte # Man kan tro uten å være medlem, og være medlem uten å tro. Eleven bør ha en ekstra kilde om tro.
4 # Hvordan kan du bruke *samme* sak til å vise flere kompetansemål? # Se den med både etikk, politikk og menneskesyn # Gjenta den samme forklaringen flere ganger|Velge en sak som ingen har hørt om|Fortelle hva du selv mener om saken # Vindkraft på reinbeiteland kan for eksempel handle om urfolk, naturens egenverdi, politikk og rettigheter.
4 # Hvilken konklusjon er best formulert? # Religion kan styrke samhold, men eksemplene viser at det avhenger av hvem som slipper til # Religion styrker alltid samhold, og det er herved bevist i dette innlegget|Det er umulig å si noe som helst om samhold, for alle mener forskjellig|Jeg liker samhold, og derfor mener jeg at religion er bra # Den svarer, viser til drøftingen og sier hvor langt svaret gjelder.
45 # En medelev sier i innlegget: «Vi i Vesten er opplyste, mens de er styrt av tradisjon.» Hvilken faglig innvending er best? # Utsagnet setter opp to ensartede grupper som ikke finnes # Utsagnet er for kort til å få god karakter|Utsagnet er ikke hentet fra læreboka|Utsagnet er greit, siden det er en mening # Her kan du bruke begrepene «vi og de», orientalisme og kulturell variasjon.
5 # Hva skiller en *reflektert* konklusjon fra «alle får mene sitt»? # Den tar stilling og viser grensene for eget svar # Den lar være å ta stilling, for å virke nøytral|Den er lengre og har flere fremmedord|Den gjentar det læreboka konkluderer med # Uenighet gjør det ikke umulig å si at noen svar er bedre begrunnet enn andre.
5 # Du skal drøfte om menneskerettighetene er *vestlige*. Hvilken argumentasjon er sterkest? # Skille mellom hvor ideene ble formulert, og hvem de kan begrunnes av # Vise at de fleste som har brutt dem, ikke bor i Vesten|Vise at Vesten alltid har fulgt dem uten unntak|Si at spørsmålet er for politisk til å drøftes # Opphav og gyldighet er to spørsmål. I arbeidet med Verdenserklæringen var blant andre Peng Chun Chang fra Kina, Charles Malik fra Libanon og Hansa Mehta fra India med.`,
  P: `1 # En drøfting trenger argumenter fra flere sider. # En drøfting er å si hva man mener så tydelig som mulig.
1 # Et eksempel gjør en påstand lettere å forstå. # Eksempler hører ikke hjemme i et faglig innlegg.
2 # En problemstilling bør være avgrenset. # En problemstilling bør være så vid som mulig.
2 # Tall bør ha kilde og årstall. # Tall trenger ingen kilde når man snakker muntlig.
3 # Det er lov å si at man er usikker, og så resonnere. # Man bør aldri vise at man er usikker på noe.
3 # Du kan drøfte et syn du selv ikke deler. # Du kan bare drøfte syn du selv er enig i.
4 # En skjult premiss kan utfordres. # En skjult premiss er alltid sann.
5 # Hvor en idé kommer fra, avgjør ikke om den er riktig. # En idé er feil hvis den kommer fra en annen kultur.`,
  A: `123 # Koble oppgaveordet til det du skal gjøre. # gjøre rede for = Forklare tydelig uten å vurdere|sammenligne = Vise likheter og forskjeller|drøfte = Veie argumenter mot hverandre|analysere = Dele opp og vise hvordan delene virker|reflektere = Tenke videre, også over eget ståsted
345 # Koble saken til begrepet som gir best faglig dybde. # Skolegudstjeneste = Livssynsåpent samfunn|Vindkraft på reinbeiteland = Urfolks rettigheter og egenverdi|En algoritme velger jobbsøkere = Strukturell diskriminering|Et politisk parti bruker et religiøst symbol = Religion som merkelapp|En gruppe leser hellige tekster på nytt = Religionskritikk innenfra`,
  R: `123 # Sett delene av et muntlig innlegg i rekkefølge. # Et konkret eksempel som åpning|Problemstilling og forklaring av begreper|Hovedargumenter med kilder|Motargument og svar på det|Konklusjon med forbehold # Rekkefølgen kan varieres, men lytteren må tidlig få vite hva du skal svare på.`,
  S: [ { g: "123", sp: "Hvilket oppgaveord passer til spørsmålet?", k: ["Gjør rede for", "Sammenlign", "Drøft"], t: `0 # Hva går den åttedelte veien ut på?
0 # Hva mente Kant med autonomi?
0 # Hvilke regler gjelder for støtte til trossamfunn?
1 # Hva er likt og ulikt i synet på døden i islam og hinduisme?
1 # Hvordan skiller Hobbes' menneskesyn seg fra Rousseaus?
1 # Hva har humanistisk og kristen konfirmasjon felles?
2 # Bør religiøse argumenter brukes i politikken?
2 # I hvilken grad er Norge sekularisert?
2 # Er dypøkologi en god rettesnor i klimapolitikken?` },
    { g: "345", sp: "Hva gjør setningen i en drøfting?", k: ["Påstand", "Begrunnelse", "Forbehold"], t: `0 # Religion styrker fellesskapet i lokalsamfunnet.
0 # Dialog bør være en del av skolen.
0 # Sekularisering er et upresist begrep.
1 # For i undersøkelsen svarer mange at de har funnet venner i menigheten.
1 # Fordi elevene da lærer å gjengi syn de er uenige i.
1 # Det ser vi av at medlemstall og oppmøte utvikler seg ulikt.
2 # Dette gjelder bare de tre samfunnene som er undersøkt.
2 # Tallene er fra 2018 og kan ha endret seg.
2 # Andre definisjoner av religion ville gitt et annet svar.` } ],
  Y: `345 # Påstanden en konklusjon bygger på, kalles en [premiss|avgrensning|disposisjon]. Å beskrive religionen med forskerens begreper er et [utenfraperspektiv|innenfraperspektiv|motargument]. Å si hvor langt svaret gjelder, er å ta et [forbehold|standpunkt|oppgaveord]. # Tre grep som løfter et muntlig svar.`,
  M: `345 # Fra et tenkt elevinnlegg om sekularisering. Trykk på setningene som viser *drøfting*. # I 2025 var 60,9 prosent medlem av Den norske kirke.|*Tallet går ned, men medlemskap forteller ikke nødvendigvis hva folk tror.|Kirken har elleve bispedømmer.|*På den andre siden vokser andre trossamfunn, så det er for enkelt å si at religionen forsvinner.|Bispemøtet ledes av en preses. # De andre setningene er fakta. De kan være nyttige, men drøfter ikke noe alene.`,
  L: [ { g: "345", tittel: "Utdrag fra en prøvemuntlig", tekst: `Tenkt eksempel:

Sensor: «Du sa at religion skaper konflikt. Kan du utdype?»
Elev: «Ja, for eksempel i Nord-Irland. Der var det katolikker mot protestanter.»
Sensor: «Var det uenighet om troslære de kjempet om?»
Elev: «Hm. Egentlig handlet det mye om hvem som skulle styre, og om rettigheter. Så kanskje religion var mer et kjennetegn på gruppene enn selve årsaken.»
Sensor: «Hva gjør det med påstanden din?»
Elev: «Den må bli mer presis. Religion kan forsterke en konflikt når den faller sammen med andre skiller.»`, q: `Hva gjør eleven best i denne samtalen? # Justerer påstanden når den blir utfordret # Holder fast ved det første svaret sitt|Lærer utenat hva som skjedde i Nord-Irland|Får sensor til å svare på spørsmålene # Å endre en påstand med god grunn er tegn på faglig styrke, ikke svakhet.
Hvilken funksjon får religion i elevens nye forklaring? # Den er et kjennetegn på gruppene # Den er den eneste årsaken|Den er uten betydning|Den er en løsning på konflikten # Begrepet «merkelapp» eller «identitetsmarkør» kunne vært brukt her.
Hvordan ble konklusjonen til slutt bedre? # Den sier *når* noe gjelder # Den gjelder nå for alle konflikter|Den ble kortere og lettere å huske|Den nevner flere religioner # «Når den faller sammen med andre skiller» er en presis betingelse.
Hvilket oppfølgingsspørsmål ville gitt eleven best sjanse til å vise mer? # Kan du nevne et eksempel der religion har dempet en konflikt? # Hva heter hovedstaden i Nord-Irland?|Hvilken av sidene synes du hadde rett?|Når startet konflikten i Nord-Irland? # Da må eleven prøve påstanden mot et motsatt eksempel, for eksempel Desmond Tutu i Sør-Afrika.` } ],
  fri: { g: "45", l: [
    { sp: "Skriv åpningen på et muntlig innlegg om **religion og makt**. Ha med et konkret eksempel, en avgrenset problemstilling og en forklaring av ett fagbegrep.", min: 70, sjekk: ["Åpningen har et konkret eksempel", "Problemstillingen er åpen og avgrenset", "Ett fagbegrep er forklart med egne ord", "Språket er nøytralt overfor dem det handler om"], eksempel: "I 1980-årene ledet biskop Desmond Tutu gudstjenester som også var protester mot apartheid i Sør-Afrika. Samtidig brukte andre kristne Bibelen til å forsvare det samme systemet. Eksemplet viser at én religion kan stå på begge sider av en maktkamp. Jeg vil derfor drøfte denne problemstillingen: På hvilke måter kan religion både utfordre og legitimere politisk makt? Å legitimere betyr å gi makt en begrunnelse som får folk til å godta den. Jeg avgrenser meg til kristendom i Sør-Afrika og i Latin-Amerika." },
    { sp: "Velg et etisk dilemma om **teknologi**. Vurder det med to etiske modeller, pek på en svakhet ved hver, og konkluder med et forbehold.", min: 90, sjekk: ["Dilemmaet er tydelig, og verdiene er nevnt", "To modeller er brukt riktig", "En svakhet ved hver modell er med", "Konklusjonen er begrunnet og har et forbehold"], eksempel: "Et sykehus vurderer å la en algoritme foreslå hvem som skal få undersøkelse først. Effektivitet og like muligheter kan stå mot retten til en begrunnelse. En konsekvensetiker vil spørre om flere får riktig hjelp i tide. Gjør de det, taler mye for systemet. Svakheten er at noen få kan rammes hardt av feil uten at det synes i summen. En pliktetiker vil kreve at hver pasient behandles som et mål i seg selv og får vite hvorfor. Svakheten er at kravet kan forsinke hjelp til andre. Jeg mener at algoritmen kan brukes som råd, så lenge et menneske har ansvaret og kan forklare avgjørelsen. Konklusjonen forutsetter at systemet er prøvd for skjevheter." },
    { sp: "Sammenlign **to menneskesyn** fra ulike tradisjoner. Bruk minst to felles spørsmål som målestokk, og vis variasjon innenfor minst én av tradisjonene.", min: 90, sjekk: ["De to synene måles med de samme spørsmålene", "Både likheter og forskjeller er med", "Variasjon innenfor en tradisjon er nevnt", "Fagbegreper er brukt riktig"], eksempel: "Jeg sammenligner kristent og buddhistisk menneskesyn ut fra to spørsmål: Finnes det et fast selv, og hva er problemet i menneskelivet? Mange kristne mener at mennesket er skapt i Guds bilde og har en sjel som Gud kjenner. Buddhismen lærer derimot anatta: Det vi kaller jeg, er en strøm av skiftende deler. Problemet er synd og brutt forhold til Gud i kristendommen, og begjær og uvitenhet i buddhismen. Begge ser altså at mennesket trenger forandring, og begge legger vekt på omsorg for andre. Innenfor kristendommen er det likevel uenighet: Noen legger mye vekt på arvesynden, mens andre, for eksempel i den ortodokse tradisjonen, snakker mer om sykdom og helbredelse enn om skyld." }
  ] }
});
}
