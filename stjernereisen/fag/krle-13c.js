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
    { t: "**Konsekvensetikk:** Det rette er det som gir best følger. **Utilitarismen** til Jeremy Bentham og John Stuart Mill sier: størst mulig lykke for flest mulig. *Handlingsutilitarisme* vurderer hver handling, *regelutilitarisme* spør hvilke regler som gir best følger over tid.", f: FIG.mo_trikk() },
    { t: "**Dydsetikk:** Aristoteles spør hva slags menneske vi bør bli. En **dyd** er en god egenskap som øves opp, og den ligger gjerne på **den gylne middelvei**: Mot er midt mellom feighet og dumdristighet. Også Konfucius og mange religioner legger vekt på karakter.", f: F.flyt(["feighet: for lite", "**mot: passe**", "dumdristighet: for mye"], { farger: ["graa", "gronn", "rod"] }) },
    { t: "**Nærhetsetikk:** Knud Ejler Løgstrup skrev at vi alltid holder noe av den andres liv i våre hender. Emmanuel Levinas mente at den andres *ansikt* stiller et krav til oss før vi rekker å tenke på regler. Ansvaret oppstår i møtet.", f: F.bilde("samtale", { maks: 360 }) },
    { t: "**Diskursetikk:** Jürgen Habermas (1929–2026) mente at en norm er gyldig når alle som berøres, kunne godtatt den i en fri samtale. Kravet er at alle får delta, og at det beste argumentet vinner, ikke den sterkeste. Modellen passer godt i lagarbeid og politikk.", f: F.flyt(["Alle berørte får delta", "Ingen blir presset", "Det beste argumentet teller", "Normen gjelder når alle kan godta den"], { farger: ["lilla", "lilla", "lilla", "gronn"] }) },
    { t: "**Kritikk:** Ingen av modellene er uten problemer. Derfor kombinerer vi dem. En god drøfting viser hva de er enige om, hvor de skiller lag, og hva det kommer av.", f: FIG.mo_saar() },
    { t: "**Slik bruker du dem til muntlig:** 1) Hva er dilemmaet, og hvem berøres? 2) Hva sier to eller tre modeller? 3) Hva er svakheten ved hvert svar? 4) Konkluder med forbehold. Vis at *begrunnelsen* er viktigere enn svaret." }
  ],
  B: `1 # pliktetikk # en handling er rett når den følger en regel som bør gjelde for alle # pliktetikken|deontologi
1 # konsekvensetikk # en handling er rett når den gir best følger # konsekvensetikken|utilitarisme
1 # dydsetikk # det viktige er hva slags menneske man er og øver seg på å bli # dygdsetikk|dydsetikken|dygdetikk
2 # nærhetsetikk # ansvaret oppstår i møtet med et annet menneske # nærhetsetikken
2 # diskursetikk # en norm er gyldig når alle berørte kunne godtatt den i en fri samtale # diskursetikken
2 # etisk dilemma # valg der minst to verdier står mot hverandre # =
3 # det kategoriske imperativ # Kants krav om å handle etter regler som kan gjelde for alle # kategorisk imperativ|kategoriske imperativ
3 # utilitarisme # lære om størst mulig lykke for flest mulig # utilitarismen
3 # den gylne middelvei # balansen mellom for mye og for lite av en egenskap # gylne middelvei
4 # egenverdi # verdi noe har i seg selv, ikke som middel # egenverdien
4 # sinnelagsetikk # etikk som legger vekt på hensikten bak handlingen # sinnelagsetikken
4 # etisk relativisme # synet at rett og galt avhenger av kultur eller person # relativisme|relativismen`,
  D: `1234 # etikk # plikt = Spør hvilken regel som bør gjelde for alle|konsekvens = Spør hva som gir best følger for flest mulig|dygd = Spør hvilke egenskaper man bør øve opp|naerhet = Spør hva den andre trenger av deg nå`,
  Q: `1 # Hva spør en konsekvensetiker om? # Hva handlingen fører til # Hvilken regel som gjelder for alle ~ Det spør pliktetikeren om.|Hva slags menneske man bør være ~ Det spør dydsetikeren om.|Hva flertallet har vedtatt i en lov # Følgene avgjør. Hensikten er mindre viktig.
1 # Hvilken tenker knyttes til pliktetikken? # Immanuel Kant # John Stuart Mill ~ Han var utilitarist.|Aristoteles ~ Han står bak dydsetikken.|Knud Ejler Løgstrup ~ Han er kjent for nærhetsetikk. # Kant levde i Königsberg på 1700-tallet.
1 # Hva er en dyd? # En god egenskap man øver opp # En lov som er vedtatt av kongen|En handling uten noen følger|En regel som gjelder for bare én person # Mot, ærlighet og måtehold er klassiske eksempler.
1 # Hva er forskjellen på moral og etikk? # Etikk er å tenke systematisk over moralen # Moral gjelder religiøse, etikk gjelder ikke-religiøse|Moral er lovens krav, etikk er det vi føler|Det er ingen forskjell i faglig språkbruk # Moral er normene vi lever etter. Etikk er refleksjonen over dem.
2 # Hva mener Kant med å behandle mennesker som mål i seg selv? # De må aldri bare brukes som middel # De må alltid få det som de vil i alle saker|De skal vurderes etter hvor nyttige de er|De må selv sette seg tydelige mål i livet # Du kan godt få hjelp av noen, for eksempel en baker. Men du kan ikke lure eller utnytte.
2 # Hva er forskjellen på handlings- og regelutilitarisme? # Den ene vurderer enkelthandlingen, den andre regelen # Den ene er for religiøse, den andre for ateister|Den ene teller penger, den andre teller mennesker|Den ene er en pliktetikk, den andre en dydsetikk # Regelutilitaristen kan avvise en løgn som hjelper nå, fordi en regel om å lyve ville skadet tilliten.
2 # Hva er mot etter læren om den gylne middelvei? # Balansen mellom feighet og dumdristighet # Det motsatte av å tenke seg om først|Å alltid velge det farligste alternativet|Å gjøre det samme som flertallet gjør # For lite blir feighet, for mye blir dumdristighet.
2 # Hva krever diskursetikken? # At alle berørte får delta i en fri samtale # At den som kan mest, tar avgjørelsen alene|At flertallet får bestemme uten å begrunne det|At alle følger den eldste tradisjonen de har # Ingen skal presses, og argumentene skal kunne prøves av alle.
2 # Hva er Løgstrups etiske fordring? # Et krav om å ta vare på den andres liv # Et krav om å følge loven til punkt og prikke|Et krav om å regne ut summen av lykke|Et krav om å tenke på seg selv først # Vi holder noe av den andres liv i hendene, og det gir oss ansvar uten at noen har bedt om det.
3 # Hvilken modell ligger bak argumentet «Tenk om alle gjorde det»? # Pliktetikk # Nærhetsetikk|Dydsetikk|Diskursetikk # Det er en hverdagslig form av det kategoriske imperativ: Kan regelen gjelde for alle?
3 # Hvorfor kan utilitarismen true mindretallet? # Summen av lykke kan øke selv om noen få ofres # Den teller bare de rikes lykke og velstand|Den forbyr mindretallet å stemme ved valg|Den bygger på at noen folk er mer verdt # Mill forsøkte å løse det ved å legge vekt på rettigheter og på kvaliteten i lykken.
3 # Hva er den vanligste innvendingen mot nærhetsetikken? # Den sier lite om dem vi aldri møter # Den er for opptatt av regler og lover|Den mangler ethvert syn på ansvar|Den krever at man regner ut alle følger # Klima, handel og flyktninger gjelder folk langt borte. Forsvarere sier at møtet kan være begynnelsen på et videre ansvar.
3 # Hvilken innvending rammer diskursetikken? # Dyr, små barn og framtidige mennesker kan ikke delta # Den tillater at de sterkeste bestemmer alt|Den krever at man tror på en gud|Den ble laget for bare ett bestemt land # Andre må tale på deres vegne, og det er vanskelig å gjøre rettferdig.
3 # Hva ville Kant sagt om å lyve for å unngå bråk? # Løgn kan ikke bli en regel for alle # Løgn er rett så lenge ingen får vite om det|Løgn er rett når den gjør flest mulig glade|Løgn er en dyd som må øves i passe mengde # Hvis alle løy når det passet, ville ingen tro på noen, og løgnen ville ikke virke.
34 # Hva er sinnelagsetikk? # Å legge vekt på hensikten bak handlingen # Å legge vekt på antallet som får det bedre|Å legge vekt på hva naboene mener er rett|Å legge vekt på om handlingen lykkes # «Han mente det godt» er et sinnelagsargument. Det kan forklare, men ikke alltid forsvare.
4 # I trikkeproblemet nekter noen å trekke i spaken. Hvilken begrunnelse er *pliktetisk*? # Ingen skal brukes som middel for å redde andre # Det er uansett for sent til å redde alle fem|Den ene kan være viktigere enn de fem andre|Et modig menneske handler alltid raskt # Å la noe skje er for mange noe annet enn å gjøre det. Konsekvensetikeren vil spørre om forskjellen betyr noe når utfallet er verre.
4 # Hvordan kan en pliktetiker og en konsekvensetiker komme til *samme* svar? # Regelen kan både være riktig og gi gode følger # De bruker samme modell under to ulike navn|Pliktetikeren endrer regelen når følgene er dårlige|Konsekvensetikeren følger loven uansett # Begge kan mene at vi bør holde løfter: Den ene fordi det er en plikt, den andre fordi tillit gir gode følger.
4 # To plikter kolliderer: å holde på en hemmelighet og å hjelpe en venn i fare. Hva viser det om pliktetikken? # Den mangler en enkel regel for å rangere plikter # Den er ubrukelig og bør ikke læres bort|Den sier at man alltid skal tie stille|Den er egentlig en form for konsekvensetikk # Senere pliktetikere, som W.D. Ross, mener at noen plikter veier tyngre i en bestemt situasjon.
4 # Hva er forskjellen på etisk relativisme og toleranse? # Man kan være tolerant og likevel mene at noe er galt # Relativisme er å være streng, toleranse er å være snill|Toleranse krever at man ikke mener noe selv|Relativisme betyr at menneskerettighetene er absolutte # Relativisten sier at det ikke finnes noe felles mål for rett og galt. Den tolerante godtar at andre er uenige.
45 # En klasse bruker bare konsekvensetikk på alle dilemmaer. Hva mister de? # Blikket for rettigheter, karakter og relasjoner # Muligheten til å snakke om hva som skjer etterpå|Muligheten til å ta hensyn til mange mennesker|Blikket for hva handlingen fører til i praksis # Modellene utfyller hverandre. De tre andre svarene er nettopp det konsekvensetikken får fram.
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
0 # «Tenk om alle gjorde slik.»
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
    { t: "Noen forteller deg en hemmelighet, og så skjønner du at hun er i fare. Løftet drar én vei, omsorgen en annen. Det er et **etisk dilemma**: Minst to viktige verdier står mot hverandre, og alle valg har en pris.", f: FIG.et_chat() },
    { t: "Begynn alltid med å **finne problemet**. Hva er det egentlig vi må velge mellom? Hvem berøres? Mange svar går i surr fordi folk snakker om ulike spørsmål.", f: FIG.et_vekt() },
    { t: "**Hemmeligheten sett med modellene:** Pliktetikeren spør om plikten til å holde løfter kan veie tyngre enn plikten til å hjelpe. Konsekvensetikeren ser på faren ved å tie. Nærhetsetikeren hører hva Mina egentlig ber om. Når liv og helse står i fare, er de fleste enige om at voksne må få vite." },
    { t: "**Kommunikasjon på nett** har egne problemer: Vi ser ikke ansiktet til den andre, innholdet kan spres for alltid, og spøk leses som alvor. Å dele bilder av andre krever **samtykke**, som må være frivillig, informert og mulig å trekke tilbake.", f: FIG.et_bilde() },
    { t: "**Samtykke** er også kjernen i nære relasjoner. Et ja som er presset fram, er ikke et ja. Overgrep er alltid ansvaret til den som begår det, aldri til den som blir utsatt." },
    { t: "**Identitet:** Hvem bestemmer hvem du er? Navn, tro, legning, kjønn og bakgrunn blir ofte tema i grupper. Diskursetikken minner om at den det gjelder, må få snakke selv. **Anerkjennelse** er å bli sett som den man er og som likeverdig.", f: F.bilde("familier", { maks: 400 }) },
    { t: "**Kulturer er uenige**, og folk innad er det også: Hvor mye bestemmer familien over valg av utdanning og partner? Man kan legge vekt på *autonomi* (selvbestemmelse) eller *lojalitet* og fellesskap. Tvangsekteskap er forbudt, men mye av det vanskelige ligger mellom råd og press." },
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
  Q: `1 # Hva er et etisk dilemma? # Et valg der viktige verdier står mot hverandre # Et valg der det ene alternativet er forbudt ved lov|Et spørsmål som bare filosofer kan svare på|En krangel mellom to som ikke liker hverandre # Er det ene alternativet klart galt, er det en fristelse, ikke et dilemma.
1 # Hva må til for at et samtykke skal være gyldig? # Det må være frivillig # Det må være skrevet på papir og signert|Det må være gitt minst ett døgn i forveien|Det gjelder for alltid når det først er gitt # Det må også være informert, og det kan når som helst trekkes tilbake.
1 # Hvilken verdi står på spill når noen deler et privat bilde av deg uten å spørre? # Integritet # Nysgjerrighet|Effektivitet|Høflighet # Integritet handler om grensene dine og hvem som får bestemme over dem.
1 # Hvem har ansvaret når noen blir utsatt for et overgrep? # Den som begår overgrepet # Den som ble utsatt, hvis hun ikke sa tydelig nei|Begge to, siden det alltid er to parter i en sak|Vennene som var på samme fest # Det gjelder uansett hva den utsatte hadde på seg, drukket eller gjort.
2 # Se på samtalen mellom Mina og Jonas. Hvilke verdier kolliderer? # Å holde løfter og å ta vare på # Ærlighet og god oppførsel ved bordet|Rettferdighet og lik lønn for likt arbeid|Religionsfrihet og ytringsfrihet # Jonas har gitt et løfte, men det Mina forteller, kan være farlig. # Hva har Jonas lovet, og hva ser han nå? # et_chat
2 # Hva kan Jonas gjøre som ivaretar *både* tilliten og omsorgen? # Si til Mina at han må fortelle det til en voksen, og bli med henne # Love at han aldri skal si det, uansett hvor syk hun blir|Fortelle det til klassen, så flere kan hjelpe henne|Late som om han ikke har lest meldingen hennes # Åpenhet om hva han gjør, gjør bruddet på løftet mindre. Helsesykepleier, foreldre eller lærer kan hjelpe videre.
2 # Les meldingen om bildet. Hva mangler? # Samtykke fra den som er på bildet # En forklaring på hvem som tok bildet|En advarsel til dem som skal se på bildet|Et bedre bilde uten uskarpe områder # «Alle syntes det var gøy» sier ingenting om hva den avbildede mener. # Hvem ble spurt, og hvem ble ikke spurt? # et_bilde
2 # Hva er paternalisme? # Å bestemme over noen til deres eget beste # Å la være å bry seg om hva andre gjør|Å kreve at fedre skal ha mer fri fra jobben|Å følge rådene fra foreldrene sine frivillig # Det kan være rett overfor små barn og galt overfor voksne som forstår hva de velger.
3 # Hvorfor er det lettere å såre på nett enn ansikt til ansikt, sett med nærhetsetikken? # Vi ser ikke hvordan den andre reagerer # Folk på nett har tykkere hud enn andre|Språket på nett har ingen betydning for noen|Reglene for god oppførsel gjelder ikke på nett # Ansiktet minner oss om den andres sårbarhet. Uten det forsvinner noe av kravet.
3 # En pliktetiker vurderer en hvit løgn om en gave. Hva er kjernen i vurderingen? # Om løgn kan være en regel for alle # Hvor glad giveren blir av å høre løgnen|Hvor mye gaven har kostet i butikken|Om noen kommer til å oppdage løgnen senere # De tre andre handler om følger eller omstendigheter.
3 # Hvordan vil diskursetikken vurdere en gruppechat som lager regler for hva som er lov å dele? # Reglene er gode hvis alle fikk være med på dem # Reglene er gode hvis de er strenge nok|Reglene er gode hvis den eldste har laget dem|Regler for en gruppechat er uten etisk betydning # Også den som sjelden sier noe, og den som er blitt såret, må bli hørt.
3 # Foreldre vil at sønnen skal ta over firmaet. Han vil bli sykepleier. Hvilke verdier kolliderer? # Autonomi og lojalitet # Ærlighet og sparsommelighet|Ytringsfrihet og personvern|Toleranse og likegyldighet # Begge verdiene kan være ekte og viktige for *ham*. Dilemmaet ligger ofte inne i personen selv.
34 # Når er det riktig å kalle familiens råd for *press*? # Når et nei får følger man frykter # Når rådet er noe man er uenig i|Når rådet gjelder jobb, penger eller partner|Når rådet blir gitt mer enn én gang # Trusler om utestengelse, vold eller økonomisk straff gjør valget ufritt.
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
0 # Å melde fra om en venn som kjører i fylla # Lojalitet mot andres sikkerhet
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
    { t: "I 2018 fortalte en kinesisk forsker at han hadde endret genene til tvillinger før de ble født. Forskere over hele verden protesterte, og han ble dømt til fengsel. At vi *kan* noe, svarer ikke på om vi *bør*.", f: FIG.te_crispr() },
    { t: "**Menneskeverd** betyr at alle har samme verdi, uavhengig av evner, helse og nytte. Begrunnelsene er ulike: skapt i Guds bilde (jødedom og kristendom), Guds forvalter (islam), det felles levende (flere østlige tradisjoner), fornuft og sårbarhet (humanismen). Konklusjonen kan likevel deles.", f: F.bilde("menneskerett", { maks: 400 }) },
    { t: "**Gen- og bioteknologi:** Fosterdiagnostikk kan gi trygghet og behandling. Kritikere spør om samfunnet får et *sorteringspress*, og hva det sier til dem som lever med en diagnose. Tilhengere legger vekt på kvinnens **autonomi** og på å unngå alvorlig sykdom." },
    { t: "**Kunstig intelligens** kan finne kreft tidlig og oversette mellom språk. Den kan også videreføre fordommer i dataene den er trent på, og ta avgjørelser ingen kan forklare. Spørsmålet om **ansvar** blir vanskelig når ingen enkeltperson har bestemt.", f: FIG.te_ki() },
    { t: "**Å bruke modellene:** Konsekvensetikeren veier gevinst mot risiko. Pliktetikeren spør om noen blir bare et middel. Dydsetikeren spør hva teknologien gjør med oss: Blir vi mer eller mindre omsorgsfulle? Nærhetsetikeren spør om en robot kan *møte* et menneske. Diskursetikeren spør hvem som fikk være med å bestemme.", f: FIG.te_tab() },
    { t: "**Religiøse stemmer** er delt også her. Den katolske kirke avviser mye fosterdiagnostikk som kan føre til abort, og bruk av embryoer. Mange jøder legger stor vekt på plikten til å helbrede. Mange muslimske lærde godtar assistert befruktning innenfor ekteskapet. Buddhister spør gjerne om hensikten og om lidelsen." },
    { t: "**Transhumanismen** vil bruke teknologi til å overskride menneskets grenser, for eksempel aldring. Kritikere spør om sårbarhet og død også er en del av det å være menneske, og hvem som får råd." },
    { t: "**Til muntlig:** Skill mellom *behandling* og *forbedring*, og mellom *hva som er mulig, lovlig og rett*. **Føre-var-prinsippet** sier at usikkerhet om alvorlig skade er grunn til forsiktighet. Motargumentet er at det også har en pris å la være." }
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
  Q: `1 # Hva betyr menneskeverd? # At alle har samme verdi uansett evner # At de flinkeste har høyest verdi i samfunnet|At mennesker er sterkere enn andre arter|At alle har like mye penger og eiendom # Verdien kan ikke fortjenes eller mistes.
1 # Hva er forskjellen på behandling og forbedring? # Behandling retter på sykdom, forbedring øker friske evner # Behandling er dyrt, mens forbedring er gratis|Behandling skjer på sykehus, forbedring skjer på skolen|Behandling er for barn, forbedring er for voksne # Grensen kan være uklar, for eksempel når det gjelder vaksiner, briller og veksthormon.
1 # Hva sier føre-var-prinsippet? # Vær forsiktig når alvorlig skade er mulig # Ta sjansen når gevinsten er stor nok for mange|Vent alltid til alle andre har prøvd først|Forby all teknologi som er yngre enn ti år # Usikkerhet er da en grunn til å vente eller begrense, ikke til å fortsette som før.
1 # Hvorfor vakte de genredigerte tvillingene i 2018 så sterke reaksjoner? # Endringene kan gå i arv # Barna ble født utenfor Kina|Metoden var helt ukjent for forskere|Foreldrene hadde betalt for lite # I tillegg var risikoen ukjent, og det fantes tryggere måter å beskytte barna mot smitte på.
2 # Se på samtalen om lånet. Hvilken verdi er mest truet? # Retten til en begrunnelse # Retten til å få alle lån man ber om|Bankens rett til å tjene penger|Datamaskinens rett til å bestemme selv # Uten begrunnelse kan ingen klage eller oppdage feil. EUs personvernregler (GDPR) gir rettigheter når avgjørelser tas helt automatisk. # Hva får brukeren ikke vite? # te_ki
2 # Hvordan kan et datasystem bli diskriminerende uten at noen ønsket det? # Det lærer av data med gamle skjevheter # Maskiner har egne følelser for folk|Alle datasystemer er laget for å skade|Systemet blir slitent når det brukes mye # Er det nesten bare ansatt menn før, kan systemet «lære» at menn passer best.
2 # Hva er hovedpoenget i kritikken av et *sorteringssamfunn*? # At noen liv kan oppfattes som mindre verdt # At foreldre får for mye informasjon om økonomi|At sykehus bruker for mye tid på papirarbeid|At barn blir sortert etter alder på skolen # Kritikken kommer både fra religiøse og fra organisasjoner for funksjonshemmede. Andre legger mest vekt på den gravides valg.
2 # Hvilken begrunnelse for menneskeverdet er kristen og jødisk? # Mennesket er skapt i Guds bilde # Mennesket er det mest intelligente dyret|Mennesket er en strøm av foranderlige deler|Mennesket skaper sin egen verdi ved arbeid # Tanken finnes i Første Mosebok og er brukt av begge tradisjoner.
3 # Hva er en pliktetisk innvending mot å skape et barn for å redde et sykt søsken? # Barnet kan bli brukt som et middel # Behandlingen kan koste mer enn den gir igjen|Søskenet kommer kanskje til å bli frisk uansett|Foreldrene kan få for mange barn å passe på # Kants krav er at ingen brukes *bare* som middel. Er barnet ønsket for sin egen skyld, blir vurderingen en annen.
3 # Hva er det sterkeste *konsekvensetiske* argumentet for å bruke KI i kreftdiagnostikk? # Flere kan få riktig behandling tidligere # Leger har plikt til å bruke det nyeste|Maskiner er mer ærlige enn mennesker|Pasienten har rett til å møte en robot # Konsekvensetikeren må også regne med feil, skjevheter og hva som skjer med tilliten.
3 # En omsorgsrobot gjør en gammel mann mindre ensom. Hva vil en *nærhetsetiker* spørre om? # Om noen egentlig møter ham # Om roboten er billigere enn en ansatt|Om roboten følger alle norske lover|Om de fleste gamle ønsker seg robot # Nærhetsetikken handler om ansvar i møtet mellom mennesker. Roboten har ikke noe ansvar.
3 # Hva ønsker transhumanister? # Å overskride menneskets biologiske grenser # Å bevare mennesket slik det alltid har vært|Å gjøre dyr og mennesker juridisk like|Å fjerne all teknologi fra helsevesenet # Lengre liv, bedre hukommelse og sterkere kropper er vanlige mål.
34 # Hva er forskjellen på at noe er *lovlig*, og at det er *rett*? # Loven kan mangle svar eller være etisk omstridt # Loven sier alltid nøyaktig det etikken sier|Bare det som er lovlig, kan drøftes etisk|Etikk gjelder bare for dem som er religiøse # Teknologi løper ofte fortere enn lovene, og lover endres når folk argumenterer.
4 # En selvkjørende bil må velge hvem den skal beskytte i en ulykke. Hvorfor er dette vanskeligere enn trikkeproblemet? # Valget må programmeres på forhånd for alle # Bilen kan ikke bremse like raskt som en trikk|Mennesker sitter aldri i selvkjørende biler|Ingen kan bli skadet av en maskin uten vilje # I trikkeproblemet handler én person i øyeblikket. Her lager vi en regel som gjelder tusenvis av ganger.
4 # Noen tror på Gud og er *for* genterapi, andre på samme tro er *mot*. Hva kan forklare det? # De legger ulik vekt på å helbrede og å la være å «leke Gud» # Den ene gruppen har misforstått sin egen religion|Religion har ingenting å si om medisinske spørsmål|Genterapi er omtalt med ulike regler i Bibelen # Plikten til å lindre lidelse og ydmykhet overfor skaperverket er begge religiøse verdier.
4 # «Teknologien kommer uansett, så det er ingen vits i å diskutere.» Hva kalles holdningen? # Teknologideterminisme # Føre-var-prinsippet|Transhumanisme|Diskursetikk # Motargumentet er at mennesker velger hva som utvikles, betales for og reguleres.
4 # Hvem har ansvaret når en KI gir et farlig råd? Hvilket svar er best begrunnet? # Ansvaret må fordeles på dem som lager, selger og bruker # Maskinen, siden det var den som ga rådet|Ingen, siden maskiner ikke kan ha skyld|Alltid brukeren, siden ingen er tvunget til å spørre # Ansvar krever noen som kan forstå og endre. Derfor må det være klart på forhånd hvem som står for hva.
45 # Et sykehus vil la en algoritme avgjøre hvem som får intensivplass. Hva ville *diskursetikken* kreve først? # At berørte får være med på å lage kriteriene # At algoritmen er den raskeste på markedet|At den eldste legen godkjenner svaret|At den som betaler mest, får komme først # Pasienter, pårørende og fagfolk må kunne godta begrunnelsen, også når svaret går dem imot.
5 # Hva er den beste innvendingen mot at menneskeverdet bygger på fornuft? # Spedbarn og demente ville fått lavere verdi # Fornuft er mindre viktig enn styrke og helse|Maskiner har aldri gjort noe fornuftig|Bare religiøse mennesker er fornuftige # Mange svarer at verdien hører til det å være menneske, eller at sårbarhet er et bedre grunnlag.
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
    { t: "**Antroposentrisme** setter mennesket i sentrum. Det betyr ikke nødvendigvis rovdrift: Vi kan verne naturen for barnas skyld. **Patosentrisme** tar med alle som kan lide. Peter Singer kaller det *spesiesisme* å se bort fra smerten til andre arter." },
    { t: "**Biosentrisme** gir alt levende verdi. Albert Schweitzer kalte det *ærefrykt for livet*. **Økosentrisme** ser helheten: arter, elver og økosystemer. Den norske filosofen **Arne Næss** kalte synet sitt **dypøkologi**: Alt liv har egenverdi, og mennesket er en knute i et stort nettverk.", f: FIG.na_naess() },
    { t: "**Religiøse stemmer:** I Bibelen skal mennesket både «råde» og «dyrke og passe» jorda. Mange kristne leser det som **forvalteransvar**. I islam er mennesket khalifa, Guds stedfortreder. Hinduisme, buddhisme og særlig jainisme har ahimsa. I samisk tradisjon er naturen noe man lever *med*.", f: rekken([[F.symbol("jainisme", { b: 100 }), "jainisme: ikke-vold mot alt liv"], [F.symbol("samisk", { b: 100 }), "samisk symbol: sola"]], 170) },
    { t: "Historikeren Lynn White hevdet i 1967 at kristendommens syn på mennesket som hersker hadde mye av skylden for miljøkrisen. Andre peker på industri og økonomi, og på at rovdrift finnes i alle kulturer. Debatten førte til **økoteologi**, som leser skaperverket på nytt." },
    { t: "**Teknologi og natur:** Vindkraft kan dempe klimaendringer og samtidig ødelegge naturområder og reinbeite. Da står ikke natur mot utbygging, men *natur mot natur* og mot rettighetene til folk som lever der." },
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
1 # Hva legger mange kristne i forvalteransvaret? # At jorda er betrodd oss # At jorda tilhører den som er sterkest|At mennesket ikke kan påvirke naturen|At naturen er en gud som må tilbes # Forvalteren eier ikke det hen passer på, og må stå til ansvar.
2 # Hvem teller moralsk etter patosentrismen? # Alle som kan lide # Alle levende organismer, også planter|Bare mennesker med rettslig handleevne|Hele fjell, elver og økosystemer # *Pathos* betyr lidelse eller følelse. Derfor er sansing og smerte avgjørende.
2 # Les de to kildene om elva og fossen. Hva er forskjellen? # Egenverdi mot nytteverdi # Den ene er religiøs, den andre er vitenskapelig|Den ene gjelder et land langt borte, den andre Norge|Den ene er for elver, den andre er mot vann # Den første omtaler elva som et vesen, den andre som et middel. # Hvilken rolle har elva i hver tekst? # na_elv
2 # Hva kritiserer Singer med ordet spesiesisme? # At smerte vektes ulikt bare på grunn av art # At noen arter er mer utbredt enn andre arter|At forskere deler inn naturen i ulike arter|At mennesker har kjæledyr i stedet for barn # Han sammenligner det med rasisme og sexisme. Kritikere mener at mennesket har en særstilling som gjør sammenligningen feil.
2 # Hva hevdet Lynn White i 1967? # At kristent menneskesyn hadde bidratt til miljøkrisen # At kristne var de eneste som vernet naturen|At miljøkrisen bare var oppspinn fra media|At hinduer og buddhister hadde skapt industrien # Artikkelen utløste en stor debatt og var med på å få fram økoteologien.
3 # Kan en antroposentriker være for strengt naturvern? # Ja, fordi mennesker trenger natur # Nei, da er hun egentlig økosentriker|Nei, for natur har ingen verdi for henne|Ja, men bare hvis vernet er gratis # Begrunnelsen er hensynet til mennesker nå og i framtiden. Handlingen kan være lik, grunnen ulik.
3 # Hva mener Næss med at mennesket er en del av et nettverk? # Vi blir til gjennom forholdet til alt annet # Vi bør bruke mer internett i friluftslivet|Vi er den viktigste knuten i nettet|Vi er helt uavhengige av andre arter # Når selvet utvides til å gjelde natur og andre, blir naturvern også en form for omsorg for en selv.
3 # Hva er en vanlig innvending mot biosentrismen? # Vi må drepe noe levende for å leve # Planter er viktigere enn dyr og mennesker|Alt levende er allerede godt nok beskyttet|Den gir mennesket for stor plass i naturen # Schweitzer svarte at vi må leve med skylden og aldri drepe uten grunn.
3 # Hvilken religion har ikke-vold mot alt levende som et særlig strengt ideal? # Jainismen # Sikhismen|Jødedommen|Shinto # Jainistiske munker og nonner kan feie veien foran seg for ikke å tråkke på insekter.
34 # Hva er generasjonsrettferdighet? # Hensynet til dem som kommer etter oss # At foreldre og barn har like mange stemmer|At eldre mennesker får høyere pensjon|At hver generasjon får bestemme alt selv # Grunnloven § 112 sier at naturens ressurser skal forvaltes slik at retten til et sunt miljø også ivaretas for etterslekten.
4 # Et vindkraftverk planlegges i et reinbeiteområde. Hvorfor er «natur mot utbygging» en for enkel beskrivelse? # Klima, naturmangfold og urfolks rettigheter står mot hverandre # Vindkraft har ingen virkning på naturen|Rein har ikke noe med naturen å gjøre|Utbygging er alltid til det beste for naturen # Begge sider kan bruke miljøargumenter. Saken krever at flere verdier veies.
4 # Hvordan ville en *økosentriker* og en *patosentriker* vært uenige om å skyte en fremmed art som truer et økosystem? # Den ene ser på helheten, den andre på enkeltdyrets lidelse # Den ene er for all jakt, den andre er mot all mat|Den ene tror på Gud, den andre er ateist|De ville aldri kunne være uenige om dette # Økosentrikeren kan godta jakt for artsmangfoldets skyld. Patosentrikeren spør om smerten kan unngås.
4 # Hva er problemet med å si at «urfolk lever i harmoni med naturen»? # Det kan gjøre levende folk til et romantisk bilde # Det er forbudt å omtale urfolk i skolen|Urfolk har aldri brukt natur til noe som helst|Det gir naturen for stor plass i debatten # Utsagnet kan være ment positivt, men skjuler kunnskap, konflikter, økonomi og rettigheter.
4 # Hvilken bibeltolkning passer best med økoteologi? # Mennesket skal dyrke og passe jorda # Jorda er bare et venterom før himmelen|Mennesket kan bruke dyr akkurat som det vil|Naturen er falt og derfor uten verdi # Økoteologer legger vekt på at skaperverket kalles godt før mennesket er skapt.
45 # Hva kan være den praktiske virkningen av å gi en elv juridisk status? # Noen kan gå til sak på elvas vegne # Elva kan ikke lenger brukes av mennesker|Elva får stemmerett ved kommunevalg|Elva slutter å oversvømme landet rundt # I Whanganui er to vergepersoner utnevnt, én fra staten og én fra maoriene.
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
}
