/* Samfunnskunnskap VG1, del 2: ulikhet, kultur, Sápmi, ytring, arbeidsliv, demokrati, makt, menneskerettigheter, konflikt og vekst. */
{
/* ---------- Hjelpere (de samme står i samfunn-11-sk.js og samfunn-11-skb.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }          X  [[grader, vekt, (r, n) => oppgave], …]
   Kilder, tall og personer er laget for oppgavene når det ikke står noe annet. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Ord som «alle», «bare» og «aldri» er ofte et varselsignal.", rekke: "Hva må være på plass før det neste kan skje?", par: "Ta det du er sikrest på først.", sorter: "Finn ut hva som kjennetegner hver gruppe, og prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", tall: "Skriv opp det du vet, og regn ett steg om gangen." };
const samf = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask), paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const L = {
    q: (r, n) => { const [, sp, svar, feil, los, hint, fig] = r.av(paa(Q, n)), hvis = {}, f = del(feil).map(x => { const [a, b] = x.split("~").map(y => y.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint, losning: los, fig: fig ? FIG[fig]() : undefined }; },
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    r: (r, n) => { const x = r.av(paa(R, n)), l = del(x[2]); return { type: "rekke", sp: x[1], svar: l, losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `${p[0]}: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0].replace(/^«(.*)»$/, "$1")}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${pkt(t[0])} ${pkt(t[2])}` })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.4, "p", nar(P, n)], [n < 3 ? 2 : 1.2, "b", B], [.8, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [.8, "m", paa(M, n)], [1.5, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, R: _r, A: _a, Y: _y, M: _m, S: _s, X: _x, rask: _k, ...f } = o;
  ferdighet({ fag: "samfunn", trinn: 11, kap: "Samfunnskunnskap", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), LAGET = "laget for oppgaven", kr = v => tall(v) + " kr";

/* ============================== ULIKHET ============================== */
FIG.gini = () => F.svg(340, 120, A.tegn(F.linje(30, 60, 310, 60, { f: "graa", b: 4 }), .1, .8) + F.tx(30, 40, "0", { s: 16 }) + F.tx(310, 40, "1", { s: 16 }) + F.tx(24, 90, "Alle har like mye", { s: 13, a: "start", v: 600 }) + F.tx(318, 90, "Én har alt", { s: 13, a: "end", v: 600 }) + A.inn(`<circle cx="99" cy="60" r="9" fill="${FARGE.bla}"/>` + F.tx(99, 36, "Norge ca. 0,25", { s: 14, f: "bla" }), 1));
FIG.giniLand = () => F.soyler([["Land A", 0.25, "bla"], ["Land B", 0.32, "turkis"], ["Land C", 0.41, "oransje"], ["Land D", 0.63, "rod"]], { enhet: "Gini-koeffisient" });
FIG.formue = () => F.soyler([["Rikeste 10 %", 52, "lilla"], ["De andre 90 %", 48, "bla"]], { enhet: "% av nettoformuen i Norge, 2024" });
FIG.toFamilier = () => F.tabell([["", "Familie A", "Familie B"], ["Inntekt i året", "900 000 kr", "900 000 kr"], ["Bolig", "eier, nedbetalt", "leier, 15 000 kr i måneden"], ["Sparing", "400 000 kr", "0 kr"], ["Barn", "1", "4"]]);
FIG.spiral = () => F.flyt(["Familien har lite penger", "Barna er med på færre aktiviteter", "Færre nettverk og mestringer", "Vanskeligere å fullføre skolen", "Lavere inntekt som voksen"], { farger: ["bla", "turkis", "oransje", "rosa", "rod"], ring: true });
samf({
  id: "sf11s-ulikhet", navn: "Sosial ulikhet", ikon: "📊", om: "Hvordan ressurser er fordelt i Norge, hvorfor, og hva det har å si.",
  forklar: () => [
    { t: "**Sosial ulikhet** betyr at goder er systematisk skjevt fordelt mellom grupper: inntekt, formue, utdanning, helse og innflytelse. Forskjeller er ikke det samme som ulikhet. At noen liker jazz og andre rock, er en forskjell.", f: spalter([["Forskjell", "bla", ["Interesser, utseende, smak"]], ["Sosial ulikhet", "oransje", ["Inntekt, helse, bolig, makt", "Følger ofte familien"]]]) },
    { t: "**Gini-koeffisienten** måler hvor jevnt inntekten er fordelt: 0 betyr at alle har like mye, 1 at én har alt. Norge lå på rundt 0,25 i 2024. Det er lavt sammenlignet med de fleste land.", f: FIG.gini() },
    { t: "**Formue er skjevere fordelt enn inntekt.** Formue er det du eier, minus det du skylder. I 2024 eide den rikeste tidelen av husholdningene rundt halvparten av all nettoformue i Norge. Formue går ofte i arv.", f: FIG.formue() },
    { t: "**Absolutt fattigdom** er å mangle det man trenger for å leve. **Relativ fattigdom** er å ha så lite at man ikke kan leve som de fleste rundt seg. I Norge handler det mest om det siste. I 2024 levde rundt 11 prosent av befolkningen i husholdninger med lav inntekt.", f: F.tabell([["Absolutt", "Relativ"], ["mangler mat, vann, tak over hodet", "har ikke råd til det som er vanlig"], ["samme grense overalt", "grensen følger landet"]]) },
    { t: "**Sosial mobilitet** er å bevege seg opp eller ned i forhold til foreldrene. Høy mobilitet betyr at bakgrunnen din bestemmer lite. Gratis skole, studielån og barnehager er tiltak som skal gjøre startpunktet likere. Likevel fullfører barn av høyt utdannede oftere høyere utdanning.", f: FIG.spiral() },
    { t: "**Pass på to feller.** Å si at alt er den enkeltes skyld, overser strukturene. Å si at alt er bestemt av bakgrunnen, overser at folk handler og velger. Hvor stor ulikhet som er rettferdig, er et politisk spørsmål der folk har ulike og ærlige svar." }
  ],
  B: `1 # sosial ulikhet # at goder er systematisk skjevt fordelt mellom grupper # =
1 # formue # det man eier, minus det man skylder # formuen
1 # inntekt # penger man får inn, for eksempel lønn eller pensjon # inntekten
2 # Gini-koeffisient # et mål på ulikhet som går fra null til én # Gini|Gini-koeffisienten|ginikoeffisient
2 # relativ fattigdom # å ha mye mindre enn det som er vanlig i samfunnet # =
2 # absolutt fattigdom # å mangle det mest grunnleggende, som mat og husly # ekstrem fattigdom
2 # sosial mobilitet # å bevege seg opp eller ned sosialt sammenlignet med foreldrene # =
3 # omfordeling # å flytte ressurser mellom grupper, for eksempel med skatt og trygd # omfordelingen
3 # kulturell kapital # kunnskap, språk og vaner som gir fordeler i samfunnet # =
3 # sosial kapital # ressursene man har gjennom nettverk og tillit # =
3 # median # den midterste verdien når alle er sortert etter størrelse # medianen
4 # progressiv skatt # skatt der de som tjener mest, betaler en større andel # =
4 # sosial reproduksjon # at ulikhet går i arv fra en generasjon til den neste # =`,
  Q: `1 # Hva er sosial ulikhet? # At goder er skjevt fordelt mellom grupper # At mennesker har ulike interesser og hobbyer|At noen er høyere enn andre|At folk stemmer på ulike partier # Det handler om systematiske forskjeller i for eksempel inntekt, helse og makt.
1 # Hva er forskjellen på inntekt og formue? # Inntekt kommer inn, formue er det man eier # Inntekt er før skatt, formue er etter skatt|Inntekt er for unge, formue er for eldre|Det er to ord for det samme # En pensjonist kan ha lav inntekt og stor formue, for eksempel et nedbetalt hus.
1 # Hva måler Gini-koeffisienten? # Hvor jevnt inntekten er fordelt # Hvor rikt et land er til sammen|Hvor mange som er arbeidsledige|Hvor høye prisene er i et land # Et rikt land kan ha høy ulikhet, og et fattig land kan ha lav.
1 # Hva betyr en Gini-koeffisient på 0? # At alle har like mye # At ingen har noen penger|At én person har alt|At tallene mangler # Null er helt lik fordeling, og én er helt ulik. Ingen land ligger på ytterpunktene.
1 # Hva er et eksempel på relativ fattigdom i Norge? # Å ikke ha råd til å bli med på det vennene gjør # Å ikke ha tilgang på rent vann|Å ha mindre fritid enn naboen sin|Å velge å bo i en liten leilighet # Relativ fattigdom handler om å falle utenfor det som er vanlig der man bor.
1 # Hvilket tiltak skal gjøre startpunktet likere for barn? # Gratis grunnskole # Høyere pris på barnehage|Betaling for skolebøker|Private leirskoler for noen få # Når skolen er gratis og lik for alle, betyr foreldrenes økonomi mindre.
1 # Hva er sosial mobilitet? # Å få en annen sosial posisjon enn foreldrene # Å flytte til en annen by for å studere|Å ha mange venner i ulike miljøer|Å reise mye i jobben sin # Mobiliteten kan gå både oppover og nedover.
2 # Hvilket land har jevnest fordeling i diagrammet? # Land A # Land B|Land C|Land D # Lavest Gini-koeffisient betyr jevnest fordeling. # Betyr et høyt tall mye eller lite ulikhet? # giniLand
2 # Hva kan vi IKKE lese ut av diagrammet? # Hvilket land som er rikest # Hvilket land som har mest ulikhet|Om land B er jevnere enn land C|Hvilke land som er over 0,3 # Gini sier hvordan inntekten er delt, ikke hvor stor den er. # # giniLand
2 # Hva viser diagrammet om formue i Norge? # Tidelen med mest eier over halvparten # Alle eier omtrent like mye|De fleste i Norge eier ingenting|Formuen er jevnere fordelt enn inntekten # Tallene er for nettoformue i husholdningene i 2024, fra Statistisk sentralbyrå. # Sammenlign størrelsen på gruppene med størrelsen på søylene. # formue
2 # Hvorfor er formue ofte skjevere fordelt enn inntekt? # Formue vokser og går i arv # Formue blir skattlagt hver eneste dag|Alle får utbetalt lik formue ved fødselen|Inntekt kan ikke måles # Den som eier mye, kan tjene på det den eier. Slik kan forskjeller bygge seg opp over generasjoner.
2 # Hva er kulturell kapital? # Språk, kunnskap og vaner som gir fordeler # Penger som brukes på konserter og teater|Kunst som staten eier|Kjennskap til mange mennesker ~ Det kalles sosial kapital. # Begrepet kommer fra sosiologen Pierre Bourdieu.
2 # Hva er sosial kapital? # Nettverk og tillit man kan ha nytte av # Penger man får fra staten|Bøker og utdanning i hjemmet ~ Det er kulturell kapital.|Aksjer i sosiale medier # Mange får sin første jobb gjennom noen de kjenner.
2 # Hva mener vi med omfordeling? # At skatt og trygd jevner ut inntekter # At alle bytter jobb med hverandre|At rike land kjøper varer av fattige land|At butikker deler ut varer gratis # Uten skatter og overføringer ville forskjellene i Norge vært klart større.
3 # Familiene har lik inntekt. Hvem har trolig best råd? # Familie A # Familie B|De har akkurat like god råd|Det kommer an på hvor de jobber # A har nedbetalt bolig, sparepenger og færre å forsørge. Inntekt alene gir ikke hele bildet. # Hva har de igjen når boligen er betalt? # toFamilier
3 # Hva viser tabellen om å måle ulikhet? # Inntekt alene er ikke nok # Formue er det samme som inntekt|Store familier har alltid mer penger|Å leie er alltid billigere enn å eie # Derfor ser forskere også på formue, familiestørrelse og boutgifter. # # toFamilier
3 # Hvor i kretsløpet kan en gratis fotballbane for alle bryte inn? # Ved aktiviteter og nettverk # Ved inntekten som voksen|Ved foreldrenes lønn|Ingen steder # Åpne tilbud gjør at penger betyr mindre for hvem som er med. # Hva er det banen gir barna tilgang til? # spiral
3 # Hvorfor bruker man ofte median i stedet for gjennomsnitt når man snakker om vanlig formue? # Noen få svært rike trekker snittet opp # Medianen er alltid høyere|Gjennomsnittet er vanskelig å regne ut|Loven krever at man bruker median # Medianen er den midterste. Den viser bedre hva som er vanlig når fordelingen er skjev.
3 # Barn av foreldre med lang utdanning tar oftere lang utdanning selv. Hva er en sosiologisk forklaring? # De får hjelp og forventninger hjemmefra # De er født med bedre karakterer|Universitetene slipper bare inn slike elever|Andre barn har ikke lov til å studere # Kulturell kapital, økonomi og forventninger virker sammen. Det er et mønster, ikke en regel for hver enkelt.
3 # Folk med lang utdanning lever i snitt lenger. Hva er den mest dekkende forklaringen? # Arbeid, økonomi og levevaner virker sammen # Utdanning er en slags medisin mot sykdom|De får bedre behandling fordi de betaler mer på sykehus|De er født på sykehus med bedre utstyr # Tunge jobber, bekymringer og dårlig råd sliter på helsen. Årsaken kan også gå andre veien: Sykdom kan hindre utdanning.
3 # Kvinner tjente i snitt rundt 88 prosent av det menn tjente i 2024. Hva forklarer en stor del av gapet? # Kvinner og menn jobber i ulike yrker og sektorer # Kvinner har lavere minstelønn etter loven|Kvinner har ikke lov til å bli ledere|Menn får betalt for å være menn i tariffavtalen # Mange kvinner arbeider i offentlig sektor, og flere menn er ledere eller jobber i godt betalte bransjer. En del av gapet er ikke forklart.
4 # Hvilket argument brukes for at en viss ulikhet kan være bra? # Den kan gi grunn til å ta utdanning og risiko # Den gjør at alle får lik lønn til slutt|Den fjerner behovet for skatt i samfunnet|Den gjør at færre trenger å jobbe # Motargumentet er at stor ulikhet kan svekke tillit og gi barn ulike sjanser. Begge syn finnes i norsk politikk.
4 # Hvilket argument brukes for sterkere utjevning? # Små forskjeller gir høyere tillit # Rike mennesker er dårligere mennesker|Ingen bør få lov til å eie noe|Alle mennesker ønsker seg det samme # Forskere finner ofte at land med små forskjeller har høy tillit, men er uenige om hva som er årsak og virkning.
4 # Hva er progressiv skatt? # De som tjener mest, betaler en større andel # Alle betaler like mange kroner|Skatten øker hvert år for alle|Bare bedrifter betaler skatt # I Norge er en del av inntektsskatten, trinnskatten, progressiv. Hvor bratt den bør være, er et politisk spørsmål.
4 # To elever får samme karakterkrav, men bare den ene har ro til lekser hjemme. Hvilket begrep passer? # Formell likhet, men ikke reell likhet # Reell likhet, men ikke formell likhet|Full likhet på alle områder|Absolutt fattigdom # Reglene er like, men mulighetene er ulike. Formell likhet handler om regler, reell likhet om det man faktisk kan.
4 # Hvorfor kan en økonomisk krise ramme ulikt? # Noen har sparepenger og fast jobb, andre ikke # Kriser rammer bare de rike|Alle taper nøyaktig like mye|Staten bestemmer hvem som skal rammes # De med midlertidige jobber mister ofte arbeidet først. En buffer gjør det lettere å stå gjennom krisen.
5 # En kommune kan enten gi alle barn gratis fritidskort eller bare gi det til familier med lav inntekt. Hva er en fordel med å gi til alle? # Ingen må vise fram at de har dårlig råd # Det koster kommunen mindre penger|Rike familier får mest igjen for det|Da kan ordningen ikke misbrukes av noen # Universelle ordninger gir lite skam, men koster mer. Behovsprøvde ordninger treffer bedre, men noen lar være å søke.
5 # Hva er en ulempe med behovsprøvde ordninger? # Noen søker ikke fordi de skammer seg # Alle får uansett om de trenger det|De er alltid dyrere enn å gi til alle|De kan bare brukes av kommuner # Ordningene krever dessuten kontroll og papirarbeid. Fordelen er at pengene går til dem som trenger det mest.
5 # Gini-koeffisienten i et land går ned fra 0,35 til 0,30. Hvilken slutning er forsvarlig? # Inntektene er blitt jevnere fordelt # Alle i landet er blitt rikere|Fattigdommen er borte|Formuen er også blitt jevnere # Ulikheten kan synke også hvis de rikeste taper mest i en krise. Tallet sier ikke noe om nivået eller om formue.
5 # Hvorfor bør vi være varsomme med å slutte fra gruppe til enkeltperson? # Snitt sier lite om den enkelte # Grupper finnes ikke i virkeligheten|Enkeltpersoner er unntak som ikke teller|Statistikk er alltid feil # Selv om en gruppe i snitt har lav inntekt, gjelder det ikke alle i gruppen. Å overføre fra gruppe til person er en vanlig feil.`,
  P: `1 # Formue er det man eier, minus gjeld. # Formue er det samme som månedslønn.
1 # Et høyt Gini-tall betyr mye ulikhet. # Et høyt Gini-tall betyr at landet er rikt.
2 # Norge har lav inntektsulikhet sammenlignet med de fleste land. # Norge har høyest inntektsulikhet i Europa.
2 # Formue er skjevere fordelt enn inntekt i Norge. # Formue er jevnere fordelt enn inntekt i Norge.
3 # Relativ fattigdom avhenger av hva som er vanlig i samfunnet. # Relativ fattigdom har samme grense i alle land.
3 # Skatt og trygd jevner ut forskjeller. # Skatt og trygd påvirker ikke forskjellene i inntekt.
3 # Bakgrunn påvirker utdanning, men avgjør den ikke. # Alle med samme bakgrunn ender med samme utdanning.
4 # Like regler gir ikke alltid like muligheter. # Når reglene er like, er også mulighetene like.
4 # Folk er uenige om hvor stor ulikhet som er rettferdig. # Det finnes et riktig tall for hvor stor ulikheten bør være.
5 # Et gruppesnitt sier lite om den enkelte. # Alle i en gruppe ligner på gruppens gjennomsnitt.`,
  R: `12 # Sett Gini-verdiene i rekkefølge fra minst til mest ulikhet. # 0,25|0,31|0,40|0,63 # Jo nærmere én, desto mer ulikhet.
345 # Sett leddene i en mulig arverekke for ulikhet i rekkefølge. # Foreldrene har lav inntekt og trang bolig|Barnet har lite ro til skolearbeid|Barnet slutter på videregående|Den unge får usikre jobber|Neste generasjon starter også med lite # Tiltak kan bryte rekken på hvert eneste steg.`,
  A: `23 # Koble eksempelet til begrepet. # Bestefar skaffer deg sommerjobb = sosial kapital|Foreldre som forklarer studiesøknaden = kulturell kapital|Hytta du arver = økonomisk kapital|Datter av renholder blir kirurg = sosial mobilitet|Barnetrygd = overføring fra staten
45 # Koble tiltaket til det leddet det virker på. # gratis kjernetid i barnehagen = tidlig språk og lek|progressiv skatt = fordelingen av inntekt|lån og stipend til studenter = tilgang til høyere utdanning|gratis fastlege for barn = helse uansett økonomi|utleieboliger fra kommunen = et trygt sted å bo`,
  Y: `1 # Gini-koeffisienten går fra 0 til [1|10|100]. Jo høyere tall, desto [mer|mindre|jevnere] ulikhet. # Norge lå på rundt 0,25 i 2024.
2 # Å mangle mat og husly er [absolutt|relativ|sosial] fattigdom. Å ha mye mindre enn andre rundt seg er [relativ|absolutt|kulturell] fattigdom. # I Norge er det mest det siste som måles.
34 # Når bakgrunnen betyr lite for hvor man ender, er den sosiale mobiliteten [høy|lav|absolutt]. Når ulikhet går i arv, kalles det sosial [reproduksjon|mobilitet|kapital]. # Reproduksjon betyr å lage på nytt.
5 # Ordninger som gjelder alle, kalles [universelle|behovsprøvde|progressive]. Ordninger der man må dokumentere behov, er [behovsprøvde|universelle|formelle]. # Velferdsstater bruker begge deler.`,
  M: `23 # Trykk på de to setningene som handler om formue. # Lønnen min økte med 2 prosent i år.|*Besteforeldrene mine eier et hus uten gjeld.|Jeg får stipend hver måned.|*Onkel har aksjer for en halv million.|Søsteren min har fått en sommerjobb. # Formue er det man eier. Lønn, stipend og sommerjobb gir inntekt.
45 # Trykk på setningen som forklarer ulikhet med strukturer. # Hun jobbet hardere enn alle andre.|*Skolene i området hadde store klasser og få lærere.|Han orket ikke å lese til prøven.|Noen er bare heldige. # Strukturer er rammer som gjelder mange, uavhengig av den enkeltes innsats.`,
  S: [
    { g: "123", sp: "Er dette inntekt eller formue?", sp1: "Inntekt eller formue?", k: ["Inntekt", "Formue"], hint: "Kommer pengene inn jevnlig, eller er det noe man eier?", t: `0 # Månedslønn # Kommer inn hver måned
0 # Pensjon # Utbetales jevnlig
0 # Dagpenger # Utbetales jevnlig
0 # Renter fra banken i år # Kommer inn
0 # Barnetrygd # Kommer inn hver måned
1 # En nedbetalt leilighet # Noe man eier
1 # Penger på sparekonto # Noe man eier
1 # Aksjer # Noe man eier
1 # En hytte uten lån # Noe man eier
1 # En dyr malerisamling # Noe man eier` },
    { g: "345", sp: "Forklares ulikheten med individet eller med strukturen?", sp1: "Individ eller struktur?", k: ["Individ", "Struktur"], hint: "Handler det om egne valg eller om rammer som gjelder mange?", t: `0 # «Hun sto på og tok ekstravakter» # Egen innsats
0 # «Han valgte å slutte på skolen» # Eget valg
0 # «Noen er flinkere til å spare enn andre» # Egne vaner
0 # «Hun har et sjeldent talent» # Egen evne
1 # «Den største arbeidsplassen i bygda ble lagt ned» # Gjelder mange
1 # «Husleiene i byen har økt mer enn lønningene» # Rammer utenfor egen kontroll
1 # «Skolen hans hadde ikke rådgiver» # Rammer rundt eleven
1 # «Søkere med utenlandske navn ble sjeldnere innkalt» # Et mønster i arbeidslivet
1 # «Loven ga ikke kvinner adgang til yrket» # En regel som gjaldt mange` }
  ],
  X: [[[2, 3, 4, 5], 1.1, (r, n) => {
    if (n < 4) { const m = r.av([300, 320, 350, 380, 400, 420, 450, 500]) * 1000; return { type: "tall", sp: `Grensen for lav inntekt settes ofte til 60 % av medianinntekten. Medianen i et land er ${tall(m)} kr. Hva blir grensen?`, svar: m * .6, enhet: "kr", hint: "Finn ti prosent først, og gang med seks.", losning: `Ti prosent av ${tall(m)} kr er ${tall(m / 10)} kr. Seks ganger det er ${tall(m * .6)} kr.` }; }
    const b = r.bland([r.hel(20, 28), r.hel(30, 36), r.hel(38, 44), r.hel(46, 60), r.hel(150, 400)]).map(x => x * 10), s = [...b].sort((x, y) => x - y); return { type: "tall", sp: `Fem personer har disse årsinntektene, i tusen kroner: ${b.map(x => tall(x)).join(" · ")}. Hva er **medianen**?`, svar: s[2], enhet: "tusen kr", hint: "Sorter tallene, og finn det midterste.", losning: `Sortert: ${s.map(x => tall(x)).join(" · ")}. Den midterste er ${tall(s[2])}. Gjennomsnittet er ${tall(Math.round(s.reduce((x, y) => x + y) / 5))}, fordi den høyeste inntekten trekker opp.` };
  }]],
  rask: `Eier minus gjeld # formue # inntekt|trygd|median
Lønn og pensjon # inntekt # formue|kapital|gjeld
0 betyr helt likt # Gini # BNP|median|trygd
Midterste verdi # median # gjennomsnitt|sum|Gini
Mangler mat og husly # absolutt # relativ|sosial|formell
Mindre enn de andre # relativ # absolutt|formell|progressiv
Nettverk er kapital # sosial # kulturell|økonomisk|formell
Språk og vaner # kulturell # økonomisk|absolutt|formell
Klatre sosialt # mobilitet # reproduksjon|trygd|median
Ulikhet i arv # reproduksjon # mobilitet|trygd|omfordeling
Skatt og trygd # omfordeling # reproduksjon|inflasjon|arv
Høyere andel av mer # progressiv # flat|relativ|formell`
});

/* ============================== UTENFORSKAP ============================== */
FIG.moderne = () => F.kilde("Vi inviterte alle i klassen til bursdag på bowlingen, 350 kroner per person. Tre svarte at de ikke kunne komme. Det var synd, for alle var jo velkomne!", { slag: "post", hvem: "Elev", naar: "laget for oppgaven" });
FIG.nav = () => F.kilde("Etter ulykken fikk jeg spørsmål om når jeg skulle tilbake i jobb. Ingen spurte hva som måtte til. Da kommunen skaffet heis i bygget, begynte jeg uken etter.", { slag: "intervju", hvem: "Kvinne, 42 år", naar: "laget for oppgaven" });
FIG.soknad = () => F.soyler([["Søker med norskklingende navn", 32, "bla"], ["Søker med utenlandskklingende navn", 24, "oransje"]], { enhet: "innkalt til intervju per 100 søknader" });
FIG.unge = () => F.flyt(["Uro hjemme eller sykdom", "Mye fravær på skolen", "Fullfører ikke videregående", "Vanskelig å få fast jobb", "Færre å være sammen med"], { farger: ["gul", "oransje", "rosa", "rod", "brun"] });
samf({
  id: "sf11s-utenfor", navn: "Utenforskap og inkludering", ikon: "🚪", om: "Hvorfor noen faller utenfor, hva det koster, og hva som virker.",
  forklar: () => [
    { t: "**Utenforskap** er å stå utenfor arenaer de fleste er en del av: skole, arbeid, venner, organisasjoner eller politikk. Det kan være kort eller langvarig, og det kan ramme hvem som helst.", f: spalter([["Arbeid og skole", "bla", ["Ikke i jobb eller utdanning"]], ["Sosialt", "rosa", ["Ensom, ikke invitert"]], ["Politisk", "gronn", ["Ikke hørt, stemmer ikke"]]]) },
    { t: "**Årsakene er sammensatte.** Sykdom, dårlig råd, språk, diskriminering, rus eller en bygning uten heis kan alle stenge folk ute. Ofte forsterker ett problem det neste. Det kan starte med noe lite.", f: FIG.unge() },
    { t: "**Barrierer** kan ligge i samfunnet, ikke i personen. Den **sosiale modellen** for funksjonshemming sier at trappen er problemet, ikke rullestolen. **Universell utforming** er å lage ting slik at flest mulig kan bruke dem fra starten.", f: FIG.nav() },
    { t: "**Diskriminering** er at noen blir behandlet dårligere på grunn av for eksempel etnisitet, funksjonsnedsettelse, kjønn eller tro. Forskere har sendt like søknader med ulike navn, og funnet at navnet påvirker hvem som blir innkalt, også i Norge.", f: FIG.soknad() },
    { t: "**Integrering** er at grupper deltar i samfunnet og beholder det de vil av egen kultur. **Assimilering** er at minoriteten må gi opp sitt eget og bli lik majoriteten. **Segregering** er at grupper lever atskilt. **Inkludering** legger vekt på at også fellesskapet må endre seg.", f: F.tabell([["", "Deltar", "Beholder sitt eget"], ["Integrering", "ja", "ja"], ["Assimilering", "ja", "nei"], ["Segregering", "nei", "ja"]]) },
    { t: "**Pass på språket.** Ord som «utenforstående» kan få det til å høres ut som en egenskap ved personen. Det er en situasjon, og situasjoner kan endres. Mange små ting hjelper: en invitasjon, en billigere aktivitet, en sjef som gir noen en sjanse." }
  ],
  B: `1 # utenforskap # å stå utenfor arenaer de fleste er en del av # utenforskapet
1 # inkludering # å gjøre fellesskapet slik at alle kan delta # inkluderingen
1 # diskriminering # å bli behandlet dårligere på grunn av hvem man er # diskrimineringen
2 # fordom # en negativ mening om en gruppe man ikke har prøvd å kjenne # fordommer
2 # integrering # å delta i samfunnet og samtidig beholde egen kultur # integreringen
2 # assimilering # at en minoritet må bli lik majoriteten # assimileringen
2 # segregering # at grupper lever atskilt fra hverandre # segregeringen
2 # stereotypi # et forenklet bilde av hvordan alle i en gruppe er # stereotypier
3 # universell utforming # å lage ting slik at alle kan bruke dem uten spesialløsning # =
3 # stigmatisering # å gi noen et negativt merke som skygger for alt annet # stigma
3 # barriere # et hinder som gjør det vanskelig å delta # barrierer|barrieren
4 # strukturell diskriminering # at regler og vaner stenger noen ute uten at noen har ment det # =
4 # positiv særbehandling # å gi en underrepresentert gruppe en fordel for å skape likhet # =`,
  Q: `1 # Hva er utenforskap? # Å ikke være med der de fleste andre er med # Å bo utenfor byen eller tettstedet|Å velge å være alene en kveld|Å være uenig med flertallet # Det handler om å stå utenfor over tid, og som regel mot egen vilje.
1 # Hvilken gruppe kan oppleve utenforskap? # Hvem som helst # Bare mennesker som har innvandret|Bare eldre som bor alene|Bare folk uten utdanning # Noen er mer utsatt, men sykdom, samlivsbrudd eller tap av jobb kan ramme alle.
1 # Hva er diskriminering? # Dårligere behandling på grunn av hvem du er # At noen er uenig med deg i en sak|At den best kvalifiserte får jobben|At du må følge de samme reglene som alle # Loven nevner blant annet kjønn, etnisitet, tro, funksjonsnedsettelse, seksuell orientering og alder.
1 # Hva er en fordom? # En mening om en gruppe uten å kjenne den # En kunnskap man har fått på skolen|En dom som er avsagt i retten|En erfaring man har delt med mange # Fordommer kan endres når folk møtes og blir kjent.
1 # Hva er integrering? # Å delta og samtidig beholde egen kultur # Å gi opp språket sitt for å passe inn ~ Det er assimilering.|Å leve atskilt fra resten av samfunnet ~ Det er segregering.|Å bytte statsborgerskap med en gang # Integrering krever innsats både fra den som kommer, og fra samfunnet.
1 # Hva kan du selv gjøre for å motvirke utenforskap i klassen? # Invitere åpent og legge merke til hvem som mangler # La være å si noe, for det ordner seg|Spørre hele klassen hvem som er ensom|Lage en gruppe der bare noen få er med # Små handlinger betyr mye. Er du bekymret for noen, kan du si det til en lærer eller helsesykepleier.
1 # Hva betyr universell utforming? # At flest mulig kan bruke noe fra starten # At alle bygninger ser helt like ut|At verdensrommet blir tatt i bruk|At skilt bare er skrevet på engelsk # Dører som åpner seg selv, teksting av video og ledelinjer i gulvet er eksempler.
2 # Hvorfor var ikke alle i praksis velkomne i bursdagen? # Prisen stengte noen ute # Invitasjonen kom for sent|Ingen liker å spille bowling|Tre av elevene bor for langt unna # 350 kroner kan være mye. Barrieren var usynlig for den som inviterte. # Hva kan ha vært grunnen til de tre avslagene? # moderne
2 # Hvilken løsning er mest inkluderende? # Å finne på noe gratis sammen # Å spørre i klassens chat hvem som har dårlig råd|Å la være å invitere de tre neste gang|Å be alle ta med en dyrere gave # Når terskelen er lav for alle, slipper noen å forklare seg. # Hvilket forslag gjør at ingen må forklare seg? # moderne
2 # Hva var barrieren i intervjuet? # Bygget manglet heis # Kvinnen ville ikke arbeide|Kommunen manglet arbeidsplasser|Kvinnen manglet utdanning # Da heisen kom, begynte hun i jobb. Hindringen lå i bygget. # Hva endret seg før hun begynte? # nav
2 # Hva viser intervjuet om den sosiale modellen? # Omgivelsene kan skape hindringen # Skader er alltid enkeltmenneskets feil|Arbeidsgivere kan ikke gjøre noe|Alle med skader trenger pleie # Den medisinske modellen ser på skaden. Den sosiale modellen ser på samfunnet rundt. # # nav
2 # Hva kaller vi det når en minoritet må gi opp språk og kultur? # Assimilering # Integrering|Inkludering|Segregering # Fornorskingspolitikken overfor samer og kvener er et eksempel fra norsk historie.
2 # Hvilket eksempel er segregering? # Egne skoler for ulike hudfarger # En klasse med mange morsmål|En familie som feirer to høytider|En arbeidsplass med felles lunsj # Det ble praktisert blant annet i sørstatene i USA og i Sør-Afrika under apartheid.
2 # Hva er en stereotypi? # Et forenklet bilde av en gruppe # En sannhet om alle i en gruppe|En lov mot diskriminering|En person som skiller seg ut # Stereotypier kan også virke positive, men de gjør at vi ikke ser enkeltmennesket.
3 # Søknadene i diagrammet var helt like, bortsett fra navnet. Hva er den rimeligste tolkningen? # Navnet påvirket hvem som ble innkalt # Søkerne hadde ulik utdanning og erfaring|Arbeidsgiverne fikk for mange søknader|Alle arbeidsgivere i undersøkelsen var rasister # Når alt annet er likt, må navnet være forklaringen. Vi kan ikke si noe om hver enkelt arbeidsgiver. (Tallene er laget for oppgaven, men ligner på funn i forskning.) # Hva var forskjellig mellom søknadene? # soknad
3 # Hvor mange flere innkallinger per 100 søknader fikk søkerne med norskklingende navn? # 8 # 24|32|56 # 32 minus 24 er 8. Det betyr at den andre gruppen må sende en tredjedel flere søknader for å bli innkalt like ofte. # Les av begge søylene og finn forskjellen. # soknad
3 # Hvorfor er ordet «utenforskap» en beskrivelse av en situasjon, ikke av en person? # Situasjonen kan endres # Personer kan aldri endre seg|Ordet står ikke i ordboken|Ingen er utenfor i Norge # Språket påvirker hvor vi leter etter løsninger: i personen eller i omgivelsene.
3 # Hvor er det trolig billigst og lettest å gripe inn i kjeden? # Tidlig, når fraværet begynner # Når personen er blitt voksen|Etter flere år uten jobb|Det spiller ingen rolle når # Tidlig innsats er ofte mer virkningsfull enn å reparere senere. # Hvor i kjeden har færrest ting gått galt? # unge
3 # Hvilken av disse er strukturell diskriminering? # Et krav om norsk morsmål der det ikke trengs # En elev som sier noe stygt i sinne|En venn som glemmer å svare på en melding|En nabo som ikke hilser # Regelen er lik for alle, men stenger ut mange uten god grunn. Det kan være ulovlig indirekte diskriminering.
3 # Hvorfor koster utenforskap samfunnet penger? # Færre betaler skatt, og flere trenger hjelp # Staten gir bot til dem som står utenfor|Folk utenfor arbeidslivet kjøper for mye|Skoler får mindre plass til elever # Den største kostnaden er likevel den enkelte sin: tapt mestring, helse og fellesskap.
3 # Hva er forskjellen på integrering og inkludering, slik ordene ofte brukes? # Inkludering krever at også fellesskapet endrer seg # Inkludering gjelder bare barn, integrering bare voksne|Integrering er frivillig, inkludering er tvunget|Integrering handler om dyr, inkludering om mennesker # Begge ord brukes om hverandre, men inkludering legger vekt på at rammene må romme alle.
4 # En bedrift ønsker flere menn i barnehagene sine og velger en mann når to søkere er like godt kvalifisert. Hva er dette? # Positiv særbehandling # Ulovlig trakassering|Assimilering|Segregering # Loven åpner for det når målet er likestilling, kvalifikasjonene er omtrent like og tiltaket er midlertidig og rimelig.
4 # Hva er et vanlig argument mot positiv særbehandling? # Noen blir valgt bort på grunn av gruppen sin # Det gjør at ingen får jobb|Det fører alltid til bedre resultater|Det er påbudt i alle bedrifter # Tilhengerne svarer at skjevheten alt finnes, og at tiltaket retter opp. Debatten handler om hva som er rettferdig.
4 # Ungdom i et nabolag blir ofte omtalt som «problemungdom» i avisen. Hva kan bli følgen? # De kan bli stigmatisert, også de som ikke gjør noe galt # De får flere jobbtilbud enn andre ungdommer|Kriminaliteten slutter dagen etter|Avisen mister retten til å skrive om området # Merkelapper kan påvirke både hvordan andre ser dem, og hvordan de ser seg selv.
4 # Hvorfor kan digitalisering skape nytt utenforskap? # Ikke alle har utstyr eller ferdigheter # Digitale tjenester er alltid dyrere|Nettet er stengt om natten|Unge har ikke lov til å bruke nettbank # Når banken, legen og bussen krever app, trengs det alternativer. Noen kaller det digitalt utenforskap.
4 # Undersøkelser viser at språk, jobb og nettverk henger sammen for dem som er nye i Norge. Hvilket tiltak treffer flest av de tre? # Arbeidspraksis med norske kolleger # Et hefte om norsk historie i posten|Et kurs alene foran en skjerm|En gratisbillett til et museum # På en arbeidsplass møter man språk, inntekt og mennesker samtidig.
5 # En kommune sier: «Vi har et tilbud til alle, men ingen med funksjonsnedsettelse kommer.» Hva bør den undersøke først? # Hva som hindrer dem i å komme # Om tilbudet kan legges ned|Om de egentlig ønsker å være hjemme|Hvor mange plakater som er trykt # Spør dem det gjelder. Transport, pris, informasjon og holdninger kan være barrierer kommunen ikke ser.
5 # «Alle som virkelig vil ha jobb, får seg jobb.» Hva er den beste nyanseringen? # Vilje hjelper, men mulighetene er ulike # Ingen som vil ha jobb, får det|Vilje har ingenting å si for noen|Jobb er bare flaks og tilfeldigheter # Helse, språk, arbeidsmarked og diskriminering påvirker også. En god analyse tar med både individ og struktur.
5 # Hvilken indikator ville best vise om et inkluderingstiltak virker? # Om deltakerne er i jobb eller aktivitet et år etter # Hvor mange brosjyrer som er delt ut|Hvor fornøyd kommunen er med seg selv|Hvor mye penger tiltaket har kostet # Man bør også sammenligne med en gruppe som ikke fikk tiltaket. Ellers vet man ikke hva som ville skjedd uansett.`,
  P: `1 # Utenforskap kan ramme alle. # Utenforskap rammer bare dem som ikke anstrenger seg.
1 # Diskriminering er forbudt i Norge. # Diskriminering er lov når arbeidsgiveren er privat.
2 # Integrering er å delta uten å gi opp egen kultur. # Integrering er å bli helt lik majoriteten.
2 # Fordommer kan endres. # Fordommer er medfødte og kan ikke endres.
3 # Hindringer kan ligge i omgivelsene. # Hindringer ligger alltid i personen selv.
3 # Like regler kan slå ulikt ut. # Regler som er like for alle, kan aldri diskriminere.
4 # Merkelapper kan påvirke hvordan folk ser seg selv. # Merkelapper har ingen virkning på dem som får dem.
4 # Tidlig hjelp virker ofte bedre enn sen hjelp. # Det er best å vente til problemene er store.
5 # Et tiltak bør vurderes ut fra virkningen. # Et tiltak er vellykket så lenge meningen var god.`,
  R: `23 # Sett en vei tilbake til fellesskapet i rekkefølge. # En lærer legger merke til fraværet|De snakker sammen om hva som er vanskelig|Eleven får en plan med små mål|Eleven kommer noen timer om dagen|Eleven er tilbake på full tid # Noen må se, og målene må være mulige å nå.
45 # Sett leddene i en selvoppfyllende spådom i rekkefølge. # Læreren venter lite av en elev|Eleven får få utfordringer|Eleven slutter å anstrenge seg|Resultatene blir svake|Læreren føler at hun hadde rett # Forventninger kan skape det de spår. Høye og vennlige forventninger virker motsatt vei.`,
  A: `23 # Koble situasjonen til begrepet. # Et folk forbys å snakke språket sitt på skolen = assimilering|Naboer fra ti land driver korps sammen = integrering|To grupper bor i hver sin bydel og møtes aldri = segregering|Nettsiden kan brukes av blinde = universell utforming|«Alle fra den byen er late» = stereotypi
45 # Koble barrieren til tiltaket som treffer best. # trapp ved inngangen = rampe eller heis|dyr kontingent = gratis medlemskap i ett år|lite norsk = språkpraksis på en arbeidsplass|fordommer hos arbeidsgiver = anonyme søknader|angst for store grupper = små, faste grupper`,
  Y: `1 # Å stå utenfor skole, jobb eller venner over tid kalles [utenforskap|mobilitet|formue]. Å få alle med kalles [inkludering|segregering|konkurranse]. # Begge ord handler om fellesskapet, ikke bare om den enkelte.
2 # Når grupper lever hver for seg, er det [segregering|integrering|inkludering]. Når minoriteten må bli lik majoriteten, er det [assimilering|integrering|variasjon]. # Integrering ligger mellom de to.
34 # Den sosiale modellen sier at hindringen ligger i [omgivelsene|personen|genene]. Da er løsningen å endre [rammene|diagnosen|navnet]. # Et eksempel er å bygge heis.
5 # Når en nøytral regel stenger ute en gruppe uten god grunn, kalles det [indirekte|direkte|positiv] diskriminering. Den kan være ulovlig selv om den er [utilsiktet|skriftlig|gammel]. # Virkningen teller, ikke bare hensikten.`,
  M: `23 # Trykk på setningen som viser en fordom. # Jeg har ikke møtt den nye naboen ennå.|*Folk derfra er ikke til å stole på.|Jeg lurer på om hun liker sjakk.|Hun flyttet inn på mandag. # Setningen dømmer en hel gruppe uten kunnskap om den ene det gjelder.
45 # Trykk på setningen som plasserer problemet i strukturen. # Hun burde ha lært seg å bruke nettet.|Hun er redd for å spørre om hjelp.|*Kontoret har stengt skranken, så timen kan bare bestilles i en app.|Hun liker best å snakke med folk. # Når eneste vei er digital, blir noen stengt ute av selve ordningen.`,
  S: [
    { g: "123", sp: "Er dette integrering, assimilering eller segregering?", sp1: "Hvilket begrep passer?", k: ["Integrering", "Assimilering", "Segregering"], hint: "Deltar gruppen? Får den beholde sitt eget?", t: `0 # En elev bruker hijab og er leder i elevrådet # Deltar og beholder sitt eget
0 # En familie snakker somali hjemme og norsk på jobben # Deltar og beholder språket
0 # Et idrettslag serverer mat som alle kan spise # Fellesskapet tilpasser seg
0 # En innvandrerforening arrangerer 17. mai sammen med korpset # Deltar sammen
1 # Barn blir straffet for å snakke samisk på skolen # Minoriteten må gi opp språket
1 # Bare de som kan majoritetens språk, får kjøpe jord # Slik var reglene en gang i Finnmark
1 # En stat forbyr en minoritets høytider # Kulturen skal bort
2 # Egne busseter for svarte og hvite # Loven skilte grupper
2 # To grupper har hver sine skoler og butikker og møtes aldri # Lever atskilt
2 # En mur skiller bydeler med ulik tro # Lever atskilt` },
    { g: "345", sp: "Ligger barrieren mest hos samfunnet eller hos personen?", sp1: "Hvor ligger barrieren?", k: ["Samfunnet", "Personen"], hint: "Ville hindringen forsvunnet hvis omgivelsene var annerledes?", t: `0 # Filmen mangler teksting # Kan endres av den som lager filmen
0 # Kontingenten koster 6 000 kroner # Prisen kan endres
0 # Arbeidsgiveren svarer ikke søkere med uvante navn # Holdninger hos andre
0 # Bussen kan ikke ta med rullestol # Utformingen er hindringen
0 # Alle møter holdes klokken 16, når barnehagen stenger # Tidspunktet kan endres
1 # En lammende angst gjør det vanskelig å gå ut # Helsen, men omgivelsene kan lette den
1 # En utmattende sykdom gir lite energi # Helsen setter grenser
1 # Sorg gjør at noen trenger tid alene # En naturlig reaksjon
1 # Personen har ikke lyst til å være med på fotball # Eget ønske` }
  ],
  rask: `Beholder og deltar # integrering # assimilering|segregering|stigma
Må gi opp sitt eget # assimilering # integrering|inkludering|mobilitet
Lever atskilt # segregering # integrering|inkludering|mobilitet
Negativt merke # stigma # median|mobilitet|tillit
Mening uten kunnskap # fordom # fakta|erfaring|statistikk
Forenklet gruppebilde # stereotypi # statistikk|identitet|barriere
Hinder for å delta # barriere # norm|rettighet|ressurs
Dørene åpner seg selv # universell # assimilert|segregert|formell
Får alle med # inkludering # segregering|stigma|fordom
Dårligere behandling # diskriminering # integrering|mobilitet|omfordeling`
});

/* ============================== KULTUR, MAJORITET OG MINORITET ============================== */
FIG.isfjell = () => F.svg(340, 250, `<path d="M4 92 H336" stroke="${FARGE.bla}" stroke-width="3"/>` + A.inn(`<path d="M150 8 L190 8 L258 92 H82 Z" fill="${FARGE.turkis}" fill-opacity=".45" stroke="${FARGE.turkis}" stroke-width="2.5"/>`, .1) + A.inn(`<path d="M76 92 H264 L304 160 L244 240 H92 L40 166 Z" fill="${FARGE.bla}" fill-opacity=".2" stroke="${FARGE.bla}" stroke-width="2.5"/>`, .6) + F.tx(170, 52, "Mat, klær,", { s: 14 }) + F.tx(170, 74, "språk, musikk", { s: 14 }) + F.tx(170, 122, "Syn på tid og avstand", { s: 14 }) + F.tx(170, 146, "Hva som er høflig", { s: 14 }) + F.tx(170, 170, "Forhold mellom barn og voksne", { s: 14 }) + F.tx(170, 194, "Syn på ære og rettferdighet", { s: 14 }) + F.tx(170, 218, "Hva et godt liv er", { s: 14 }));
FIG.middag = () => F.chat([["Marta", "Jeg var på middag hos Hodan. Alle spiste av samme fat. Litt uvant, men hyggelig!"], ["Hodan", "Jeg var hos deg i fjor. Dere spurte om jeg ville ha mer bare én gang. Jeg gikk sulten hjem."], ["Marta", "Å nei! Hos oss betyr nei takk nei takk."], ["Hodan", "Hos oss betyr det første nei takk at man er høflig."]]);
FIG.trekornere = () => F.kilde("Mor snakker polsk med meg, far snakker nynorsk, og på jobben går det i engelsk. Folk spør hvor jeg egentlig er fra. Jeg svarer Førde. Da spør de en gang til.", { slag: "intervju", hvem: "Lærling, 18 år", naar: "laget for oppgaven" });
samf({
  id: "sf11s-kultur", navn: "Kultur og mangfold", ikon: "🎭", om: "Kulturuttrykk, identitet og levesett i majoritet og minoriteter i Norge.",
  forklar: () => [
    { t: "**Kultur** er de verdiene, normene og væremåtene vi lærer av andre og fører videre. Noe er synlig, som mat, språk og musikk. Mye ligger under overflaten, og oppdages først når vi møter noen som gjør det annerledes.", f: FIG.isfjell() },
    { t: "**Majoriteten** er flertallet, eller gruppen med mest makt til å bestemme hva som er normalt. En **minoritet** er en mindre gruppe. I Norge er samene **urfolk**. Jøder, kvener/norskfinner, rom, romanifolket/taterne og skogfinner er **nasjonale minoriteter**. I tillegg var 17,5 prosent av befolkningen innvandrere ved starten av 2026.", f: F.tabell([["Gruppe", "Hvorfor denne statusen"], ["Urfolk", "folk i området før statsgrensene kom"], ["Nasjonale minoriteter", "lang tilknytning til landet"], ["Innvandrere", "født i utlandet, flyttet hit"]]) },
    { t: "**Kulturer er ikke bokser.** Forskjellene innenfor en gruppe er ofte like store som mellom grupper. En student i Oslo og en student i Lagos kan ha mer til felles med hverandre enn med sine egne besteforeldre.", f: spalter([["Vanlig i majoriteten", "rod", ["17. mai, brunost, hytte"]], ["Vanlig i en minoritet", "bla", ["Egne høytider, flere språk"]], ["Felles for svært mange", "lilla", ["Musikk, skole, fotball, familie, spill"]]]) },
    { t: "**Etnosentrisme** er å bruke sin egen kultur som målestokk for alle andre. **Kulturrelativisme** er å prøve å forstå en skikk ut fra den kulturen den hører til i. Å forstå er ikke det samme som å godta alt: Menneskerettighetene gjelder for alle.", f: FIG.middag() },
    { t: "**Kultur er alltid i bevegelse.** Den blandes gjennom reiser, handel, flytting og nett. Poteten, juletreet og kebaben kom utenfra. Mange unge har **flerkulturell** identitet og bytter mellom språk og koder flere ganger om dagen.", f: FIG.trekornere() },
    { t: "**Pass på:** «Det er kulturen deres» forklarer sjelden alt. Økonomi, utdanning, alder, bosted og personlighet betyr også mye. Og fornorskingen av samer, kvener og andre viser hva som kan skje når majoriteten bruker makt til å bestemme hvilken kultur som er god nok." }
  ],
  B: `1 # kultur # verdier, normer og væremåter vi lærer av andre og fører videre # kulturen
1 # majoritet # flertallet, eller gruppen med mest makt i samfunnet # majoriteten
1 # minoritet # en gruppe som er mindre i tallet enn flertallet # minoriteten|minoriteter
2 # urfolk # folk som levde i et område før dagens statsgrenser ble trukket # urfolket
2 # nasjonal minoritet # en gruppe med lang tilknytning til landet og egen kultur # nasjonale minoriteter
2 # etnisitet # opplevelsen av å høre til et folk med felles historie og kultur # etnisiteten|etnisk tilhørighet
2 # kulturuttrykk # det vi kan se og høre av en kultur, som musikk, klær og språk # =
3 # etnosentrisme # å bruke sin egen kultur som målestokk for alle andre # =
3 # kulturrelativisme # å forstå en skikk ut fra den kulturen den hører til i # =
3 # fornorsking # politikken som skulle få minoriteter til å gi opp eget språk og kultur # fornorskning|fornorskingen|fornorskningen
4 # hybridkultur # noe nytt som oppstår når kulturer blandes # hybrid
4 # kulturell appropriasjon # at en sterkere gruppe tar i bruk en annens symboler uten respekt # =
4 # flerkulturell # å høre hjemme i mer enn én kultur # =`,
  Q: `1 # Hva er kultur i samfunnsfag? # Verdier, normer og væremåter vi lærer # Bare teater, musikk og kunst ~ Det er et snevrere kulturbegrep.|Noe man er født med i genene|Alt som er laget før år 1900 # Kultur læres, deles og forandres. Derfor kan den også være ulik fra familie til familie.
1 # Hvem er urfolk i Norge? # Samene # Kvenene ~ Kvener er en nasjonal minoritet.|Vikingene|Skogfinnene ~ Skogfinner er en nasjonal minoritet. # Samene levde i Sápmi før statsgrensene ble trukket gjennom området.
1 # Hvilken gruppe er en nasjonal minoritet i Norge? # Jødene # Svenskene|Amerikanerne|Bergenserne # De fem er jøder, kvener/norskfinner, rom, romanifolket/taterne og skogfinner.
1 # Hvilken del av en kultur er lettest å få øye på? # Mat og klær # Synet på rettferdighet|Hva som regnes som høflig|Forventninger til barn # Det synlige er bare toppen. Det usynlige merker vi ofte først når noe blir misforstått.
1 # Hva er en majoritet? # Flertallet, ofte med mest makt # De som kom sist til landet|En gruppe som er forbudt|Alle under 18 år # Majoriteten bestemmer ofte hva som regnes som vanlig, uten å tenke over det.
1 # Hva gjelder i Norge når det gjelder religion? # Alle har rett til å tro eller ikke tro # Alle må være medlem av en kirke|Bare kristne kan holde gudstjeneste|Man må velge tro når man fyller 18 år # Religionsfriheten står i Grunnloven og i menneskerettighetene.
1 # Hvordan får vi kulturen vår? # Vi lærer den av andre # Vi arver den gjennom genene|Vi kjøper den i butikken|Vi velger den på nettet # Den overføres gjennom sosialisering, og vi er selv med på å forandre den.
2 # Hvorfor gikk Hodan sulten hjem? # Ett nei takk ble tolket ulikt # Maten var ikke god nok|Marta ønsket ikke å dele|Hodan hadde spist på forhånd # Samme ord hadde ulik betydning i de to familiene. Slike misforståelser er ingens feil. # Hva betyr «nei takk» hos hver av dem? # middag
2 # Hvilken del av kulturen handler samtalen mest om? # Den usynlige: hva som er høflig # Den synlige: hvilke klær de brukte|Den økonomiske: hva maten kostet|Den politiske: hva de stemmer # Regler for høflighet ligger under overflaten til noen gjør noe annet enn ventet. # # middag
2 # Hva kan være slitsomt med spørsmålet lærlingen får? # At svaret ikke blir trodd # At Førde er vanskelig å skrive|At folk snakker for mange språk|At det bare stilles på jobb # Spørsmålet kan være vennlig ment, men når det gjentas, kan det bety: Du er ikke egentlig herfra. # Hvorfor spør de en gang til? # trekornere
2 # Hva er mest presist om lærlingens identitet? # Den er flerkulturell # Den er halvferdig|Den er bare polsk|Den er bare norsk # Personen har flere språk og tilhørigheter samtidig. Ingen av dem gjør de andre mindre ekte. # # trekornere
2 # Hva er etnosentrisme? # Å måle andre kulturer med sin egen # Å være interessert i andre kulturer|Å lære seg flere språk|Å bo i sentrum av en storby # Alle gjør det litt. Det viktige er å bli oppmerksom på det.
2 # Hva var målet med fornorskingspolitikken? # At minoriteter skulle gi opp språk og kultur # At alle skulle lære flere språk på skolen|At samisk skulle bli hovedspråk|At nordmenn skulle flytte til utlandet # Den varte fra midten av 1800-tallet til etter andre verdenskrig, og rammet samer, kvener/norskfinner og andre hardt.
2 # Hvilket språk regnes som et nasjonalt minoritetsspråk i Norge? # Kvensk # Tysk|Engelsk|Svensk # Kvensk, romani og romanes har vern som minoritetsspråk. Samisk har en egen og sterkere stilling.
3 # To nordmenn på 17 og 80 år er uenige om bordskikk. Hva viser det? # Forskjellene innen en kultur kan være store # Den ene er ikke norsk|Kultur gjelder bare unge mennesker|Bordskikk har ingenting med kultur å gjøre # Alder, klasse og bosted skaper variasjon. Derfor er det upresist å snakke om «norsk kultur» som én ting.
3 # Hva er forskjellen på å forstå en skikk og å godta den? # Man kan forstå hvorfor uten å være enig # Det er ingen forskjell på de to tingene|Å forstå er bare for forskere|Å godta er alltid riktig når det gjelder kultur # Kulturrelativisme som metode hjelper oss å forstå. Som moralsk holdning blir den problematisk når noen skades.
3 # Hvorfor er tacofredag et godt eksempel på kulturblanding? # En rett er blitt norsk på sin egen måte # Taco ble oppfunnet i Norge|Alle i verden spiser taco på fredager|Det viser at norsk mat er borte # Når noe flytter, blir det ofte endret. Resultatet er noe nytt, både her og der det kom fra.
3 # Hvorfor er det problematisk å si at «innvandrere har en kultur»? # Gruppen kommer fra svært ulike steder # Ordet «kultur» kan bare brukes om kunst|Innvandrere har ikke kultur|Kultur er alltid hemmelig # Folk med bakgrunn fra over 200 land har ikke mer til felles med hverandre enn med andre.
3 # En ungdom sier at han er «for norsk hjemme og for utenlandsk ute». Hva er det beste begrepet? # Å stå mellom to kulturer # Å være kulturløs|Å være assimilert|Å være etnosentrisk # Mange kjenner på krav fra begge kanter. Over tid finner de fleste sin egen måte å kombinere på.
3 # Hvorfor kan majoritetens kultur virke usynlig for majoriteten? # Den blir oppfattet som det normale # Den finnes ikke egentlig|Den er forbudt å snakke om|Den er skrevet på et fremmed språk # Når alt er tilpasset deg, merker du det ikke. Fridager, mat og høytider i skolekalenderen er eksempler.
3 # Hva er riktig om samekulturen i dag? # Den er levende og har mange uttrykk # Den finnes bare på museum|Den er lik for alle samer|Den handler bare om reindrift # Samer er kunstnere, lærere, ingeniører, fiskere og reineiere, og bor både i byer og bygder.
4 # Et motemerke selger en kofte-lignende jakke uten å spørre samiske miljøer. Hva er kritikken? # Symboler blir brukt uten respekt eller lov # Samiske klær kan ikke lages i dag|Klær kan ikke ha noe med kultur å gjøre|Alle samer må ha på seg kofte # Kofta forteller om sted og familie. Kritikere kaller slikt kulturell appropriasjon. Andre peker på at kulturer alltid har lånt av hverandre.
4 # Hva er det beste argumentet for at staten støtter minoritetsspråk? # Språk bærer kunnskap og er en rettighet # Da slipper alle å lære norsk|Minoritetsspråk er vakrere enn andre|Det gjør at flere kan flytte til utlandet # Etter fornorskingen har staten også et ansvar for å rette opp skade. Mange av språkene står i fare for å forsvinne.
4 # En kommune må velge mellom juletrefest og «vinterfest». Hva er et poeng fra hver side? # Tradisjon mot at alle skal føle seg invitert # Pris mot kvalitet på treet|Lov mot straff|Språk mot matematikk # Begge verdier er viktige. Mange steder gjør man begge deler, og inviterer åpent til det meste.
4 # Hvorfor er det nyttig å se på makt når vi snakker om kultur? # Majoriteten kan bestemme hva som er «vanlig» # Kultur er bare en form for politikk|Alle grupper har like mye makt|Minoriteter har alltid mest makt # Makt avgjør hvilke språk som brukes på skolen, hvilke høytider som gir fri, og hvilken historie som fortelles.
4 # Noen sier: «Integreringen er mislykket.» Hva bør du spørre om først? # Hva de måler, og for hvem # Hvor lenge de har ment det|Om de liker utenlandsk mat|Hvilket parti de stemmer på # Arbeid, språk, tillit og trivsel kan gi ulike svar. Dessuten varierer det mellom grupper og generasjoner.
5 # «Alle kulturer er like gode, så vi kan ikke kritisere noe.» Hva er den beste innvendingen? # Skikker kan vurderes ut fra om noen skades # Noen folk er mindre verdt enn andre|Bare vår egen kultur er uten feil|Kulturer kan ikke sammenlignes på noen måte # Man kan skille mellom mennesker, som er like mye verdt, og skikker, som kan diskuteres. Det gjelder også skikker i majoriteten.
5 # Norskfødte med innvandrerforeldre tar oftere høyere utdanning enn gjennomsnittet. Hvilken forklaring er en hypotese som kan undersøkes? # Foreldrene har høye forventninger til utdanning # De er født med større hjerner|Universitetene gir dem plass uten å se på karakterer|Alle andre har sluttet å studere # En hypotese må kunne prøves, for eksempel med intervjuer eller spørreskjema. De andre påstandene er enten feil eller uten grunnlag.
5 # Kan en person fra majoriteten i Norge oppleve å være i minoritet? # Ja, for det avhenger av situasjonen # Nei, for det er medfødt|Nei, for det avgjøres av passet|Ja, men bare i utlandet # Man kan være eneste mann på en arbeidsplass eller eneste nordlending på hybelhuset. Men det gir ikke samme erfaring som å tilhøre en gruppe med lite makt overalt.`,
  P: `1 # Kultur er noe vi lærer. # Kultur er noe vi er født med.
1 # Samene er urfolk. # Samene er innvandrere i Norge.
2 # Norge har fem nasjonale minoriteter. # Norge har ingen minoriteter med egne rettigheter.
2 # Fornorskingen var påtvunget og rammet både samer og kvener. # Fornorskingen var frivillig for dem det gjaldt.
2 # Kultur forandrer seg hele tiden. # Ekte kultur forandrer seg aldri.
3 # Det er store forskjeller innenfor en kultur. # Alle i samme kultur tenker likt.
3 # Man kan forstå en skikk uten å støtte den. # Den som forklarer en skikk, støtter den.
4 # Majoriteten legger ofte ikke merke til sin egen kultur. # Bare minoriteter har kultur.
5 # Mennesker har samme verdi, men skikker kan diskuteres. # Å kritisere en skikk er det samme som å si at folk er mindre verdt.`,
  R: `23 # Sett hendelsene i rekkefølge, den eldste først. # Den strenge fornorskingspolitikken starter i skolen|Det første samiske landsmøtet holdes i Trondheim|Sametinget blir åpnet|Sannhets- og forsoningskommisjonen leverer rapporten sin # Fra midten av 1800-tallet, 1917, 1989 og 2023.
45 # Sett stegene i et godt kulturmøte i rekkefølge. # Du legger merke til at noe er annerledes|Du venter med å dømme|Du spør hva det betyr for den andre|Du forklarer hva du er vant til|Dere finner en måte som fungerer for begge # Å vente med å dømme er ofte det vanskeligste steget.`,
  A: `23 # Koble gruppen til opplysningen som passer. # samer = urfolk i fire land|kvener/norskfinner = etterkommere av innvandrere fra dagens Finland og Nord-Sverige|skogfinner = drev svedjebruk på Østlandet|jøder = fikk lovlig adgang til riket igjen i 1851|romanifolket/taterne = levde lenge som reisende
45 # Koble utsagnet til begrepet. # «Vår måte er den eneste normale» = etnosentrisme|«Hva betyr skikken for dem selv?» = kulturrelativisme|«Alle fra det landet er slik» = stereotypi|«Vi lager vår egen blanding» = hybridkultur|«De må bli som oss» = assimilering`,
  Y: `1 # Kultur er noe vi [lærer|arver i genene|kjøper]. Den gruppen som har mest makt, kalles [majoriteten|minoriteten|urfolket]. # Majoriteten er som regel også flertallet.
2 # Samene har status som [urfolk|innvandrere|nasjonal minoritet]. Kvenene har status som [nasjonal minoritet|urfolk|majoritet]. # Begge grupper ble utsatt for fornorsking.
34 # Å bruke sin egen kultur som målestokk er [etnosentrisme|kulturrelativisme|integrering]. Å forstå en skikk innenfra er [kulturrelativisme|etnosentrisme|assimilering]. # Det siste er en nyttig metode, men ikke et krav om å være enig.`,
  M: `23 # Trykk på setningen som er etnosentrisk. # I noen land tar man av seg skoene inne.|*Folk som spiser med hendene, har ikke lært folkeskikk.|I Etiopia deler mange et fat.|Jeg lurer på hvordan de dekker bordet. # Setningen gjør egne bordskikker til målestokk for alle.
45 # Trykk på setningen som nyanserer mest. # Norsk ungdom drikker mye.|Innvandrerungdom drikker ikke.|*Hvor mye ungdom drikker, varierer med alder, vennemiljø og tro i alle grupper.|Ungdom er like over hele verden. # Den nyanserte setningen ser etter variasjon i stedet for å gi én egenskap til alle.`,
  S: [
    { g: "123", sp: "Er dette en synlig eller en usynlig del av kulturen?", sp1: "Synlig eller usynlig?", k: ["Synlig", "Usynlig"], hint: "Kan du ta et bilde av det?", t: `0 # Bunad og kofte # Kan ses
0 # En moské, en kirke og et tempel # Kan ses
0 # Smalahove og sushi # Kan ses og smakes
0 # Joik og rap # Kan høres
0 # Skilt på to språk # Kan ses
1 # Hvor nær det er greit å stå # Merkes først når noen bryter det
1 # Hva som regnes som å komme for sent # En oppfatning
1 # Om man kan si imot en lærer # En norm
1 # Hva barn skal få bestemme # Et syn
1 # Hvilke følelser man viser offentlig # En norm` },
    { g: "345", sp: "Er dette urfolk, nasjonal minoritet eller innvandrere?", sp1: "Hvilken status passer?", k: ["Urfolk", "Nasjonal minoritet", "Innvandrere"], hint: "Var de her før statsgrensene, har de lang tilknytning til landet, eller er de flyttet hit selv?", t: `0 # Samer i Norge # Levde i området før statsgrensene
0 # Maorier i New Zealand # Levde der før europeerne kom
0 # Inuitter på Grønland # Levde der før kolonitiden
1 # Skogfinner i Norge # Lang tilknytning til landet
1 # Jøder i Norge # Lang tilknytning til landet
1 # Rom i Norge # Lang tilknytning til landet
1 # Kvener/norskfinner i Norge # Lang tilknytning til landet
2 # En ingeniør som flyttet fra India til Oslo i fjor # Født i utlandet
2 # En familie som flyktet fra Syria i 2015 # Født i utlandet
2 # En nederlender som kjøpte gård i Telemark # Født i utlandet` }
  ],
  rask: `Samene # urfolk # innvandrere|majoritet|koloni
Kvenene # minoritet # urfolk|majoritet|subkultur
Egen kultur som mål # etnosentrisk # tolerant|hybrid|nøytral
Forstå innenfra # relativisme # rasisme|assimilering|segregering
Flertallet # majoritet # minoritet|urfolk|subkultur
Noe nytt av to kulturer # hybrid # urfolk|segregert|assimilert
Minoritet må bli lik # assimilering # integrering|mobilitet|mangfold
Joik og bunad # synlig # usynlig|juridisk|digitalt
Hva som er høflig # usynlig # synlig|juridisk|økonomisk
Politikk mot samisk # fornorsking # integrering|vekkelse|forsoning`
});

/* ============================== SÁPMI ============================== */
FIG.sapmikart = () => F.kart("europa", { utsnitt: [57.5, 4, 71.5, 41], farg: { NO: "bla", SE: "gul", FI: "turkis", RU: "gronn" }, navn: ["NO", "SE", "FI"], tekst: [["Sápmi", 67.8, 22, "rod", 20], ["Russland", 63.2, 36.2, "ink", 13]], maks: 380, alt: "Kart over Norge, Sverige, Finland og den vestlige delen av Russland. Sápmi er skrevet over den nordlige delen." });
FIG.sapmitid = () => F.tidslinje([[1917, "Første landsmøte", "bla"], [1979, "Protester mot utbygging i Alta", "rod"], [1989, "Sametinget åpner", "gronn"], [2005, "Finnmarksloven", "turkis"], [2021, "Dom om Fosen", "oransje"], [2023, "Rapport om fornorskingen", "lilla"]]);
FIG.internat = () => F.kilde("Jeg var sju år og kunne ikke et ord norsk. På internatet var samisk forbudt i timene. Da jeg fikk egne barn, snakket jeg norsk til dem. Jeg ville at de skulle slippe det samme. Nå går barnebarnet mitt på samiskkurs og lærer meg ord jeg hadde glemt.", { slag: "intervju", hvem: "Bestemor, 78 år", naar: "laget for oppgaven, bygger på vanlige erfaringer" });
FIG.fosen = () => spalter([["Hensyn til kraft", "gul", ["Fornybar strøm", "Inntekter og arbeid", "Mindre utslipp"]], ["Hensyn til reindrift", "gronn", ["Vinterbeite", "Kultur og språk", "Rettigheter som urfolk"]]]);
samf({
  id: "sf11s-sapmi", navn: "Sápmi i dag", ikon: "🦌", om: "Samisk identitet, språk, rettigheter og samfunnsliv på tvers av fire land.",
  forklar: () => [
    { t: "**Sápmi** er samenes tradisjonelle område. Det går gjennom fire stater: Norge, Sverige, Finland og Russland. Sápmi er ikke en egen stat, men samene er **ett folk** med eget flagg, egne språk og en felles nasjonaldag, 6. februar.", f: FIG.sapmikart() },
    { t: "**Mange måter å være samisk på.** Noen driver med rein, men de fleste gjør det ikke. Sjøsamer har levd av fjordfiske og gårdsbruk, og i dag bor mange samer i byene. I Norge brukes særlig **nordsamisk, lulesamisk og sørsamisk**. Språkene er så ulike at nord- og sørsamer ikke uten videre forstår hverandre.", f: spalter([["Uttrykk", "bla", ["Joik, duodji (håndverk), gákti (kofte)", "Film, musikk og litteratur"]], ["Levesett", "gronn", ["Reindrift, fiske, jordbruk", "Byliv, studier og alle slags yrker"]]]) },
    { t: "**Fornorskingen** varte i over hundre år. Skolen skulle gjøre samiske og kvenske barn norske. Mange mistet språket, og mange skjulte bakgrunnen sin. Sannhets- og forsoningskommisjonen la fram historien i 2023, og i 2024 ba Stortinget om unnskyldning.", f: FIG.internat() },
    { t: "**Rettigheter:** Grunnloven § 108 sier at staten skal legge til rette for at det samiske folket kan sikre og utvikle språk, kultur og samfunnsliv. Norge har sluttet seg til **ILO-konvensjon 169** om urfolk. **Sametinget** er folkevalgt og har 39 representanter. Myndighetene har plikt til å **konsultere** når saker angår samene direkte.", f: FIG.sapmitid() },
    { t: "**Interesser kan kollidere.** Vindkraft, gruver, veier og hytter kan ta beiteland. I 2021 slo Høyesterett fast at to vindkraftverk på Fosen krenket retten reindriftssamene har til å utøve sin kultur. Senere ble partene enige om avtaler.", f: FIG.fosen() },
    { t: "**Pass på:** Samisk kultur er ikke fortid, og den er ikke lik for alle. Samehets på nett og i gater forekommer fortsatt, og det kan være straffbart. Å bruke ordene samer selv bruker, og å spørre i stedet for å anta, er en god start." }
  ],
  B: `1 # Sápmi # området der samene tradisjonelt har levd, på tvers av fire land # Sapmi
1 # joik # en gammel samisk måte å synge på, ofte om en person eller et sted # joiken|juoigan
1 # Sametinget # den folkevalgte forsamlingen for samene i Norge # =
2 # duodji # samisk håndverk og kunsthåndverk # =
2 # gákti # samisk kofte med mønstre som kan fortelle om sted og familie # kofte|gakti
2 # reindrift # å leve av å holde rein på store beiteområder # reindriften
3 # konsultasjonsplikt # plikten til å rådføre seg med samene i saker som angår dem # konsultasjonsplikten
3 # ILO 169 # den internasjonale konvensjonen om rettighetene til urfolk # ILO-konvensjon 169
3 # selvbestemmelse # retten et folk har til å styre sin egen utvikling # selvbestemmelsesrett
4 # revitalisering # å få nytt liv i et språk eller en kultur som har vært på vei bort # revitaliseringen
4 # forsoning # å bygge ny tillit etter en urett ved å anerkjenne det som skjedde # forsoningen`,
  Q: `1 # Hvor mange stater går Sápmi gjennom? # Fire # Én|To|Åtte # Norge, Sverige, Finland og Russland.
1 # Når er samenes nasjonaldag? # 6. februar # 17. mai|1. januar|24. oktober # Datoen minner om det første samiske landsmøtet, som startet i Trondheim 6. februar 1917.
1 # Hva er Sametinget i Norge? # En folkevalgt forsamling for samene # Et museum i Karasjok|En domstol for reindrift|Et marked som holdes hver påske # Samer som er registrert i Sametingets valgmanntall, kan stemme. Valget holdes samtidig med stortingsvalget.
1 # Hva er joik? # En samisk sangform # En samisk matrett|En type kniv|Et brettspill # En joik kan handle om, eller heller VÆRE, en person, et dyr eller et sted.
1 # Hva er riktig om samer og reindrift? # De fleste samer driver ikke med rein # Alle samer eier rein|Ingen samer driver med rein i dag|Reindrift er forbudt i Norge # Reindriften er likevel viktig for språk og kultur i mange områder.
1 # Hvilket samisk språk har flest brukere? # Nordsamisk # Sørsamisk|Lulesamisk|Pitesamisk # Alle de samiske språkene er truet, men nordsamisk står sterkest.
1 # Hvor ligger hovedbygningen til Sametinget i Norge? # I Karasjok # I Oslo|I Bodø|I Trondheim # Karasjok ligger i indre Finnmark. Plenumssalen har form som en lavvo.
2 # Hva viser kartet om Sápmi og statsgrensene? # Sápmi krysser grensene # Sápmi er en egen stat|Sápmi ligger bare i Norge|Sápmi er en by i Sverige # Grensene ble trukket gjennom områder der samer alt levde. Det har gjort reindrift og familieliv vanskeligere. # # sapmikart
2 # Hva forbød skolen bestemoren å gjøre? # Å bruke samisk i timene # Å snakke norsk hjemme|Å besøke barnebarnet|Å bo på internat # Internatskoler var en del av fornorskingen mange steder. # Les andre setning. # internat
2 # Hvorfor snakket hun norsk med barna sine? # For å skåne dem # Fordi hun hadde glemt alt samisk|Fordi det var forbudt ved lov hjemme|Fordi barna ba om det # Valget var gjort av omsorg, men førte til at språket ble brutt mellom generasjonene. # Hva ville hun at barna skulle slippe? # internat
2 # Hvilket fenomen er barnebarnet på samiskkurs et eksempel på? # Revitalisering # Fornorsking|Segregering|Assimilering # Mange familier tar nå tilbake et språk som ble borte. Språkkurs, barnehager og apper hjelper. # # internat
2 # Hvilken hendelse kom først? # Protestene mot kraftutbygging i Alta # Åpningen av Sametinget|Finnmarksloven|Dommen om vindkraft på Fosen # Protestene rundt 1980 satte samiske rettigheter på dagsordenen og bidro til det som kom etter. # Se på årstallene. # sapmitid
2 # Hva var rapporten fra 2023 om? # Fornorsking og urett # Salg av Finnmark til Russland|Nye regler for skolemat|Antall rein i Norden # Sannhets- og forsoningskommisjonen undersøkte politikken mot samer, kvener/norskfinner og skogfinner. # # sapmitid
2 # Hva sier Grunnloven § 108? # Staten skal legge til rette for samisk språk og kultur # Samene skal ha egen hær og egen mynt|Samisk skal være eneste språk i Finnmark|Samene skal ikke stemme ved stortingsvalg # Staten har dermed en plikt, ikke bare en mulighet.
2 # Hva kan en gákti fortelle? # Hvor bæreren eller familien kommer fra # Hvor mange rein familien eier|Hva slags bil personen kjører|Hvilket parti personen stemmer på # Farger, bånd og snitt varierer mellom områder. Mange bruker kofta til fest, og noen til hverdags.
3 # Hvorfor ga Høyesterett reindriftssamene medhold i Fosen-saken? # Retten til å utøve kultur var krenket # Vindmøller er alltid ulovlige i Norge|Strømmen var for dyr for folk i området|Kommunen hadde glemt å betale # Dommen fra 2021 bygget på artikkel 27 i FN-konvensjonen om sivile og politiske rettigheter, som verner kulturen til minoriteter.
3 # Hvilket argument i figuren handler om klima? # Mindre utslipp # Vinterbeite|Kultur og språk|Rettigheter som urfolk # Saken er vanskelig fordi begge sider har viktige hensyn. Noen kaller det «grønn kolonialisme» når klimatiltak rammer urfolk. # # fosen
3 # Hvorfor er vinterbeite så viktig i reindriften? # Uten mat om vinteren kan flokken ikke overleve # Reinen selges bare om vinteren|Reinen er inne i fjøs hele sommeren|Turister kommer bare om vinteren # Mister man vinterbeitet, hjelper det lite med gode sommerbeiter. Da kan grunnlaget for driften falle bort.
3 # Hva betyr konsultasjonsplikten? # Staten må rådføre seg, og prøve å bli enig # Sametinget kan alltid nedlegge veto|Samene må spørre staten om lov til å bruke språket|Stortinget må stemme på samisk # Målet er enighet, men plikten er ikke en vetorett. Reglene ble tatt inn i sameloven i 2021.
3 # Hvorfor er samiske stedsnavn på skilt viktig for mange? # De gjør språket og historien synlig # De gjør det lettere å finne fram med GPS|De erstatter norske navn helt|De er billigere å lage enn norske # Synlighet gir status. At noen skilt er blitt ødelagt med skudd og maling, viser at det fortsatt er spenninger.
3 # Hva kan ha vært en langsiktig følge av fornorskingen? # Skam og tap av språk i familier # At alle samer flyttet til Oslo|At norsk ble et truet språk|At skolen ble gratis for alle # Mange skjulte bakgrunnen sin for egne barn. Noen oppdager først som voksne at de har samiske røtter.
3 # Hvorfor skiller Sametinget seg fra Stortinget? # Det har begrenset makt og gjelder samiske saker # Det velges av kongen|Det har flere representanter enn Stortinget|Det bestemmer over skattene i hele Norge # Sametinget forvalter blant annet midler til språk og kultur, og er en viktig stemme i saker som angår samer.
4 # Hvorfor kan det være misvisende å bruke bilder av rein og lavvo hver gang medier omtaler samer? # Det forsterker en stereotypi # Rein og lavvo finnes ikke lenger|Det er forbudt å ta bilder av rein|Samer liker ikke å bli fotografert # Bildene er ikke usanne, men de skjuler mangfoldet. Medier påvirker hva folk tror er «typisk».
4 # Hva er hovedgrunnen til at urfolk har egne rettigheter, og ikke bare de samme som alle? # Statene ble bygd på land de alt brukte # De er flere i tallet enn andre innbyggere|De har bedre kunnskap om lover|De betaler ikke skatt til staten # Egne rettigheter skal gi reell likhet for språk, kultur og levemåte. Samer har også alle de vanlige rettighetene og pliktene.
4 # En gruve kan gi 200 arbeidsplasser i en kommune, men ligger i et kalvingsområde for rein. Hva er en rimelig måte å starte på? # Konsultere og kartlegge følgene først # Bygge først og spørre etterpå|La den som roper høyest, bestemme|Flytte reinen til et annet fylke # Loven krever at berørte samiske interesser blir hørt tidlig. Så må hensynene veies.
4 # Hvorfor hører språk og identitet så tett sammen? # Språket bærer begreper og historier # Språket avgjør hvor man får lov til å bo|Man kan ikke være same uten å snakke samisk|Alle språk har de samme ordene # Samiske språk har for eksempel mange presise ord for snø, terreng og rein. Men mange samer er samer uten å kunne språket.
5 # Stortinget ba om unnskyldning i 2024. Hvorfor er noen likevel kritiske? # Ord må følges av handling # Unnskyldninger er forbudt i politikken|De mener at ingenting galt skjedde|De ville at Sverige skulle be om unnskyldning i stedet # Forsoning krever ofte anerkjennelse, kunnskap og konkrete tiltak, for eksempel til språk.
5 # Hva har Fosen-saken til felles med mange urfolkskonflikter i verden? # Bruk av land mot utbygging # At urfolk alltid er imot fornybar energi|At domstolene aldri blir brukt|At landet ligger ved havet # Lignende spørsmål finnes for eksempel i Canada, Brasil og Australia: Hvem har rett til å bestemme over området?
5 # «Samer har særrettigheter, og det er urettferdig.» Hvilket svar er faglig best? # Rettighetene skal sikre likeverd i praksis # Samer har ingen rettigheter i Norge i dag|Alle nordmenn har de samme særrettighetene|Rettferdighet betyr at alle får nøyaktig det samme # Målet er at samer skal ha like god mulighet til å bruke sitt språk og leve av sin kultur som majoriteten har. Man kan være uenig om virkemidlene.`,
  P: `1 # Sápmi ligger i fire land. # Sápmi ligger bare i Finnmark.
1 # Samisk kultur er levende i dag. # Samisk kultur finnes bare på museer.
2 # Det finnes flere samiske språk. # Alle samer snakker det samme språket.
2 # Stortinget ba om unnskyldning for fornorskingen. # Stortinget har aldri tatt opp fornorskingen.
2 # Sametinget er valgt av samer. # Sametinget er utnevnt av regjeringen.
3 # Konsultasjonsplikt er ikke vetorett. # Sametinget kan stanse alle saker det er uenig i.
3 # Man kan være same uten å snakke samisk. # Bare de som snakker samisk, er samer.
4 # Klimatiltak kan komme i konflikt med rettigheter. # Fornybar energi kan aldri krenke noens rettigheter.
5 # Forsoning tar tid og krever handling. # Forsoning er ferdig når noen har sagt unnskyld.`,
  R: `123 # Sett hendelsene i rekkefølge, den eldste først. # Det første samiske landsmøtet i Trondheim|Protestene mot utbygging i Alta|Sametinget blir åpnet|Høyesteretts dom om Fosen|Stortinget ber om unnskyldning # 1917, rundt 1980, 1989, 2021 og 2024.
45 # Sett leddene i årsakskjeden i rekkefølge. # Skolen forbyr samisk|Foreldre slutter å snakke språket med barna|Færre kan språket i neste generasjon|Språket blir truet|Staten og Sametinget støtter språkopplæring # Kjeden viser at tiltak i skolen kan virke i flere generasjoner, på godt og vondt.`,
  A: `23 # Koble det samiske ordet til forklaringen. # duodji = håndverk|gákti = kofte|joik = sangform|siida = gruppe som samarbeider om rein|Sápmi = samenes område
45 # Koble dokumentet til det det handler om. # Grunnloven § 108 = statens ansvar for samisk språk og kultur|ILO-konvensjon 169 = rettighetene til urfolk|sameloven = Sametinget og bruken av samiske språk|Finnmarksloven = forvaltningen av grunn og naturressurser i Finnmark|rapporten fra 2023 = fornorsking og urett`,
  Y: `1 # Samenes nasjonaldag er 6. [februar|mai|juni]. Den folkevalgte forsamlingen heter [Sametinget|Stortinget|Lagtinget]. # Det første landsmøtet startet på denne datoen i 1917.
2 # Politikken som skulle gjøre samer og kvener norske, kalles [fornorsking|forsoning|konsultasjon]. Den rammet særlig [språket|været|veiene]. # Mange familier mistet morsmålet.
34 # Når saker angår samene direkte, har staten plikt til å [konsultere|erstatte|avvise]. Målet er å bli [enige|raskere ferdig|uavhengige]. # Reglene står i sameloven.
5 # Å få nytt liv i et truet språk kalles [revitalisering|assimilering|segregering]. Det virker best når språket brukes i [hverdagen|gamle bøker|festtaler]. # Barnehage, skole og medier er viktige arenaer.`,
  M: `23 # Trykk på setningen som er en stereotypi. # Jeg har en venn som er sjøsame.|*Samer bor i lavvo året rundt.|Noen samer driver med rein.|Lulesamisk snakkes blant annet i Nordland. # Lavvoen brukes på tur og i arbeid, men samer bor i hus og leiligheter som andre.
45 # Trykk på de to setningene som viser hensyn på hver sin side. # Saken har fått mye omtale.|*Kraftverket gir strøm til tusenvis av boliger.|Møtet varte til midnatt.|*Uten vinterbeitet kan ikke familien fortsette med rein.|Dommen var enstemmig. # De to setningene viser hvorfor saken er vanskelig: Begge handler om noe viktig.`,
  S: [
    { g: "123", sp: "Er dette en del av fornorskingen, eller er det med på å styrke samisk språk og kultur?", sp1: "Fornorsking eller styrking?", k: ["Fornorsking", "Styrking"], hint: "Gjorde det samisk mer eller mindre synlig?", t: `0 # Samisk forbudt i timene # Språket skulle bort
0 # Lærere fikk lønnstillegg når elevene ble fornorsket # Belønning for å fjerne språket
0 # Krav om norsk språk for å kjøpe jord i Finnmark # Regel fra begynnelsen av 1900-tallet
0 # Barn måtte bo på internat langt hjemmefra # Lite kontakt med eget språk
1 # Radio og TV-nyheter på samisk # Språket blir hørt
1 # Veiskilt på to språk # Språket blir sett
1 # Samiske barnehager # Barn lærer språket tidlig
1 # Sametinget åpner i 1989 # Egen folkevalgt stemme
1 # Rett til opplæring i samisk # Loven støtter språket
1 # Samisk film på store festivaler # Kulturen når ut` },
    { g: "345", sp: "Hvilket hensyn handler dette mest om i en sak om vindkraft?", sp1: "Hvilket hensyn er dette?", k: ["Klima og kraft", "Kultur og rettigheter", "Lokal økonomi"], hint: "Handler det om strøm, om retten til kultur eller om penger og arbeid?", t: `0 # Norge trenger mer fornybar strøm # Kraftbehov
0 # Vindkraft slipper ut lite når den er i drift # Klima
0 # Olje og gass må erstattes av noe # Klima
1 # Reinen unngår områder med turbiner # Grunnlaget for reindriften
1 # Artikkel 27 verner kulturen til minoriteter # Menneskerettighet
1 # Språket lever i arbeidet med reinen # Kultur
1 # Området har vært brukt i generasjoner # Rettigheter
2 # Kommunen får skatteinntekter # Penger til tjenester
2 # Bygda får arbeid i byggetiden # Arbeidsplasser
2 # Hytteutleien kan gå ned # Næringsliv` }
  ],
  rask: `Samenes område # Sápmi # Svalbard|Grønland|Lofoten
Nasjonaldagen # 6. februar # 17. mai|6. juni|1. mai
Samisk håndverk # duodji # joik|siida|gákti
Samisk kofte # gákti # duodji|joik|siida
Samisk sangform # joik # duodji|gákti|siida
Sametinget åpnet # 1989 # 1814|1917|2005
Første landsmøte # 1917 # 1814|1989|1945
Urfolkskonvensjon # ILO 169 # GDPR|NATO|EØS
Setet for Sametinget # Karasjok # Tromsø|Bodø|Røros
Størst samisk språk # nordsamisk # sørsamisk|lulesamisk|kvensk
Rådføre seg med # konsultere # fornorske|erstatte|avvise`
});

/* ============================== YTRINGSFRIHET, RASISME, HATEFULLE YTRINGER ============================== */
FIG.trapp = () => F.svg(340, 210, [["Fordommer og vitser", "gul"], ["Utestenging", "oransje"], ["Diskriminering", "rosa"], ["Vold", "rod"]].map(([t, f], i) => A.inn(`<rect x="${10 + i * 40}" y="${160 - i * 42}" width="${320 - i * 40}" height="38" rx="6" fill="${FARGE[f]}" fill-opacity=".28" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(330 - (320 - i * 40) / 2, 185 - i * 42, t, { s: 15 }), .2 + i * .4)).join(""));
FIG.par185 = () => F.kilde("Med bot eller fengsel inntil 3 år straffes den som forsettlig eller grovt uaktsomt offentlig setter frem en diskriminerende eller hatefull ytring.", { slag: "lov", tittel: "Straffeloven § 185", hvem: "utdrag" });
FIG.trad = () => F.chat([["Bruker 1", "Skattene er altfor høye. Regjeringen burde gå av!"], ["Bruker 2", "Enig, dette er den verste politikken på 20 år."], ["Bruker 3", "Det er sånne som deg som burde få juling. Jeg vet hvor du bor."]]);
FIG.gr100 = () => F.kilde("Ytringsfrihet skal finne sted. […] Frimodige ytringer om statsstyret og hvilken som helst annen gjenstand er tillatt for enhver.", { slag: "lov", tittel: "Grunnloven § 100", hvem: "utdrag" });
samf({
  id: "sf11s-ytring", navn: "Ytringsfrihet, rasisme og hat", ikon: "📢", om: "Hvor grensene for ytringsfriheten går, og hvordan rasisme og hatprat kan forebygges.",
  forklar: () => [
    { t: "**Ytringsfrihet** er retten til å si, skrive og vise hva man mener, og til å få informasjon. Den står i Grunnloven § 100. Den verner særlig det som er upopulært, for det alle er enige om, trenger ikke vern.", f: FIG.gr100() },
    { t: "Tre begrunnelser går igjen: **sannhet** (ideer må prøves mot hverandre), **demokrati** (makt må kunne kritiseres) og **autonomi** (hvert menneske må få danne egne meninger).", f: spalter([["Sannhet", "bla", ["Feil blir oppdaget"]], ["Demokrati", "gronn", ["Makten blir kontrollert"]], ["Autonomi", "lilla", ["Vi tenker selv"]]]) },
    { t: "**Friheten har grenser.** Trusler, oppfordring til vold og deling av private bilder er straffbart. Det samme er **hatefulle ytringer** offentlig: å true eller forhåne noen, eller fremme hat mot dem, på grunn av hudfarge, etnisitet, religion, seksuell orientering, kjønnsidentitet eller nedsatt funksjonsevne.", f: FIG.par185() },
    { t: "**Rasisme** er å behandle eller omtale folk som mindre verdt på grunn av hudfarge, etnisk bakgrunn eller kultur. Den kan være åpen eller skjult, og ligge i enkeltpersoner eller i systemer. Biologisk finnes det ikke menneskeraser. **Antisemittisme** er hat mot jøder, og **muslimfiendtlighet** er hat mot muslimer.", f: FIG.trapp() },
    { t: "**Forebygging** skjer på mange nivåer: kunnskap og møter mellom folk, venner som sier fra, redaktører som rydder i kommentarfelt, og lover som blir brukt. Den som er vitne, betyr mye. Du kan støtte den som er rammet, ta vare på bevis og melde fra.", f: F.flyt(["Se: Hva skjer her?", "Støtt den som blir rammet", "Si fra, hvis det er trygt", "Meld fra: skole, nettsted eller politi"], { farger: ["bla", "gronn", "oransje", "rod"] }) },
    { t: "**Pass på:** Ikke alt som sårer, er ulovlig, og ikke alt som er lovlig, er greit. Du har rett til å ytre deg, men ingen plikt til å lytte, og andre har rett til å svare deg. Å bli motsagt er ikke sensur." }
  ],
  B: `1 # ytringsfrihet # retten til å si og skrive hva man mener # ytringsfriheten
1 # rasisme # å behandle folk som mindre verdt på grunn av hudfarge eller etnisk bakgrunn # rasismen
1 # sensur # at myndighetene stanser ytringer før folk får se dem # sensuren
2 # hatefull ytring # en straffbar ytring som forhåner noen på grunn av for eksempel hudfarge eller tro # hatefulle ytringer
2 # antisemittisme # hat eller fordommer mot jøder # antisemittismen
2 # trussel # et varsel om vold eller annet som skal skremme # trusler
2 # redaktør # den som har ansvaret for det en avis eller nettavis publiserer # redaktøren|redaktøransvar
3 # strukturell rasisme # at vaner og systemer gir dårligere vilkår for noen etniske grupper # systemisk rasisme
3 # hverdagsrasisme # små, gjentatte kommentarer og handlinger som sier at noen ikke hører til # =
3 # konspirasjonsteori # en påstand uten holdbare bevis om at en hemmelig gruppe styrer hendelser # konspirasjonsteorier
4 # radikalisering # at noen steg for steg blir villig til å godta vold for et politisk mål # radikaliseringen
4 # injurie # en usann beskyldning som skader noens gode navn og rykte # ærekrenkelse|injurier
4 # avhumanisering # å omtale mennesker som dyr eller ting # =`,
  Q: `1 # Hva er ytringsfrihet? # Retten til å si hva du mener # Retten til at alle hører på deg|Plikten til å mene noe om alt|Retten til å true dem du er uenig med # Friheten gjelder også tegninger, musikk og demonstrasjoner.
1 # Hvor står ytringsfriheten i norsk lov? # I Grunnloven § 100 # I vegtrafikkloven § 3|I arbeidsmiljøloven § 10|I ordensreglementet på skolen # Den er også vernet i den europeiske menneskerettskonvensjonen, artikkel 10.
1 # Hvilken ytring er ikke vernet av ytringsfriheten? # En trussel om vold # Kritikk av statsministeren|En vits om sjefen din|Et forslag om å fjerne kongehuset # Trusler er straffbare. Kritikk, humor og politiske forslag er vernet.
1 # Hva er rasisme? # Å behandle folk som mindre verdt på grunn av bakgrunn # Å være uenig med noen fra et annet land|Å synes at en matrett smaker rart|Å spørre hvilket språk noen snakker # Rasisme rammer en person for det hen er, ikke for det hen mener eller gjør.
1 # Hva kan du gjøre når noen blir hetset? # Støtte den det gjelder # Filme og legge det ut|Le for å unngå bråk|Si at det ikke var så farlig # Et enkelt «det der var ikke greit» eller en melding etterpå kan bety mye. Hent hjelp hvis det føles utrygt.
1 # Hva er sensur? # At staten stanser ytringer på forhånd # At en venn er uenig med deg|At læreren retter skrivefeil|At du sletter din egen kommentar # Forhåndssensur er som hovedregel forbudt i Norge, med snevre unntak, blant annet for å verne barn mot skadelige bilder.
1 # Hva er antisemittisme? # Hat mot jøder # Hat mot politikere|Motstand mot krig|Kritikk av kristendommen # Antisemittismen har dype røtter i Europa og førte til folkemord under andre verdenskrig.
2 # Hvilken kommentar i tråden kan være straffbar? # Den tredje # Den første|Den andre|Ingen av dem # Den inneholder en trussel om vold. De to andre er politisk kritikk, og den er vernet selv om den er skarp. # Hvem av dem varsler om noe som kan skade noen? # trad
2 # Hva beskytter ytringsfriheten i de to første kommentarene? # Kritikk av dem som styrer # Retten til å slippe å betale skatt|Retten til å true en regjering|Retten til å være anonym på jobb # Å kunne kritisere makten er selve kjernen i ytringsfriheten. # # trad
2 # Hvilket ord i lovteksten viser at noe sagt til en venn hjemme ikke rammes på samme måte? # «offentlig» # «bot»|«fengsel»|«ytring» # Loven rammer først og fremst det som sies slik at mange kan få det med seg, også på nett. Sagt til den det gjelder, foran andre, kan det også være straffbart. # # par185
2 # Hva er den høyeste straffen etter denne paragrafen? # Fengsel i 3 år # Bare en advarsel|Fengsel i 1 år|Fengsel i 21 år # Loven sier «bot eller fengsel inntil 3 år». I praksis gis det ofte bøter eller kortere straffer. # # par185
2 # Hva betyr det at frimodige ytringer er tillatt «for enhver»? # Retten gjelder alle # Bare politikere kan ytre seg fritt|Alle må ytre seg offentlig|Bare norske statsborgere har retten # Retten gjelder også barn, utlendinger og folk med upopulære meninger. # # gr100
2 # Hvem har ansvaret for det som står i en nettavis? # Redaktøren # Leserne|Den som eier datamaskinen|Statsministeren # Redaktøren kan holdes ansvarlig, og bestemmer derfor hva som slipper til. Å si nei til et innlegg er ikke sensur.
2 # Hva viser trappen i figuren? # Små ting kan bane vei for større # Alle som forteller vitser, blir voldelige|Vold er det vanligste|Fordommer er ulovlige # Det er ingen automatikk i trappen, men når det nederste blir normalt, blir det neste steget lettere. # Hva ligger nederst, og hva ligger øverst? # trapp
3 # «Jeg synes innvandringspolitikken er for liberal.» Hvordan bør ytringen vurderes? # Som en lovlig politisk mening # Som en straffbar hatytring|Som en trussel mot staten|Som en ærekrenkelse # Man kan mene at politikken bør være strengere eller mer åpen. Det blir noe annet når mennesker blir forhånet eller fratatt menneskeverd.
3 # Hva skiller kritikk av en religion fra hatefulle ytringer? # Om man angriper ideer eller mennesker # Om man bruker store bokstaver|Om religionen er stor eller liten|Om man selv er religiøs # Lærer og skikker kan kritiseres, også skarpt. Å forhåne menneskene som tror, kan være straffbart.
3 # «Du snakker jo så godt norsk!» sagt til en som er født her. Hvorfor kan det være hverdagsrasisme? # Det antyder at hen ikke hører til # Det er alltid ment som en fornærmelse|Det er ulovlig å kommentere språk|Det er en trussel # Hver kommentar er liten og ofte vennlig ment. Når den kommer hver uke, kan den slite.
3 # Hvorfor er vernet av minoritetsmeninger viktig for demokratiet? # Flertallet kan ta feil # Minoriteten har alltid rett|Flertallet har ikke ytringsfrihet|Alle må til slutt mene det samme # Kvinners stemmerett var en gang en upopulær sak. Uten rom for avvikende meninger ville lite endre seg.
3 # Hvorfor er rase et dårlig begrep om mennesker i biologien? # Variasjonen er størst innenfor gruppene # Mennesker har ikke gener|Alle mennesker ser helt like ut|Biologer har ikke lov til å forske på mennesker # Den genetiske variasjonen innenfor en gruppe er mye større enn mellom gruppene. Rase som idé har likevel hatt store følger i historien.
3 # Hva er strukturell rasisme? # Systemer gir dårligere vilkår uten at noen har ment det # At bygninger er bygd av rasister|At staten har en egen lov som gjelder rasisme|At en enkelt person roper noe på gata # Et eksempel kan være rutiner for ansettelse som siler ut navn. Hvor utbredt det er i Norge, blir undersøkt og diskutert.
3 # Hvorfor kan hets gjøre den offentlige debatten dårligere? # Noen slutter å delta # Ingen leser aviser med debatt|Debatten blir for lang|Politikerne får mindre lønn # Når trusler skremmer folk til taushet, svekkes også ytringsfriheten. Da mister alle andre muligheten til å høre hva de ville ha sagt.
4 # En konspirasjonsteori hevder at en skjult gruppe styrer all innvandring. Hva er kjennetegnet på en slik teori? # Mangel på bevis tolkes som bevis # Den er alltid skrevet av eksperter|Den kan enkelt etterprøves|Den har mange pålitelige kilder # «De skjuler det jo» gjør teorien umulig å motbevise. Slike fortellinger har vært med på å begrunne terror.
4 # Hvorfor er 22. juli 2011 viktig i norsk undervisning om ekstremisme? # Hat og konspirasjoner førte til terror mot demokratiet # Det var det første valget med stemmerett for alle|Det var dagen Norge fikk ny grunnlov|Det var en ulykke uten politisk bakgrunn # 77 mennesker ble drept av en høyreekstrem terrorist, mange av dem ungdommer på en politisk leir. Er det tungt å snakke om, er det lurt å ta det opp med noen du stoler på.
4 # Hvilket tiltak er mest rettet mot årsakene til radikalisering? # Fellesskap og noen å snakke med tidlig # Lengre straffer for dem som er dømt|Flere kameraer ved Stortinget|Forbud mot alle demonstrasjoner # Utenforskap, sinne og søken etter mening kan utnyttes av ekstreme grupper. En trygg voksen, skole eller politiets forebyggere kan hjelpe.
4 # Noen mener at hatefulle ytringer bare bør møtes med motargumenter, ikke straff. Hva er det beste argumentet FOR dette synet? # Forbud kan skape martyrer og misbrukes av makthavere # Hatefulle ytringer skader ingen|Motargumenter er forbudt i dag|Straff er alltid dyrere enn aviser # Argumentet MOT er at hets kan true og tie folk, og at noen trenger vern. Land trekker grensen ulikt.
4 # Hva er det beste argumentet FOR at hatefulle ytringer skal være straffbare? # De kan skremme grupper fra å delta i samfunnet # Alle upopulære meninger bør forbys|Staten bør bestemme hva som er sant|Folk har krav på å slippe å bli uenige # Loven skal verne menneskeverdet. Samtidig må grensen være snever, så politisk debatt ikke blir rammet.
4 # Hvorfor er en grense mellom «jeg liker ikke» og «de er skadedyr» så viktig? # Det siste tar fra folk menneskeverdet # Det første er forbudt etter loven|Det siste er bare et bilde uten virkning|Det første gjelder bare mat # Å omtale mennesker som dyr kalles avhumanisering. Det har gått forut for folkemord i historien.
5 # En skole får spørsmål om å avlyse et foredrag fordi noen synes temaet er støtende. Hvilket prinsipp bør veie tungt? # At noe er støtende, er ikke nok til å stanse det # At skolen aldri kan si nei til noen|At flertallet av elevene alltid bestemmer|At alle foredrag må være godkjent av politiet # Skolen har rett til å velge hvem den inviterer, og plikt til å gi et trygt miljø. Men frykt for uenighet er et svakt argument for å avlyse.
5 # En plattform fjerner et innlegg som er lovlig, men sårende. Er det brudd på ytringsfriheten i Grunnloven? # Som regel nei, for loven binder først og fremst staten # Ja, for alle har rett til en konto overalt|Ja, for private firmaer er en del av staten|Nei, for ytringsfriheten gjelder ikke på nett # Private kan ha egne regler. Men når få selskaper styrer mye av debatten, får valgene deres stor betydning. Det er en viktig diskusjon.
5 # Staten har et ansvar for å legge til rette for «en åpen og opplyst offentlig samtale». Hva kan det bety i praksis? # Støtte til medier, bibliotek og skole # Å bestemme hvilke nyheter som er viktigst|Å fjerne alle anonyme kontoer på nett|Å gi alle innbyggere sin egen avis # Formuleringen står i Grunnloven § 100. Ytringsfrihet handler altså ikke bare om at staten skal la være å gripe inn.`,
  P: `1 # Ytringsfriheten gjelder også upopulære meninger. # Ytringsfriheten gjelder bare meninger flertallet liker.
1 # Trusler er straffbart. # Trusler er vernet av ytringsfriheten.
2 # Hatefulle ytringer på nett kan være straffbare. # Straffeloven gjelder ikke på nettet.
2 # Man kan kritisere en religion i Norge. # Kritikk av religion er forbudt i Norge.
3 # Å bli motsagt er ikke sensur. # Når noen svarer deg kritisk, er ytringsfriheten din brutt.
3 # Biologisk finnes det ikke menneskeraser. # Forskning viser at noen folkegrupper er mer verdt enn andre.
4 # Hets kan skremme folk bort fra debatten. # Hets påvirker ikke hvem som deltar i debatten.
4 # Noe kan være lovlig og likevel sårende. # Alt som sårer noen, er forbudt.
5 # Land trekker grensen for ytringsfrihet ulikt. # Alle land har nøyaktig samme grense for ytringsfrihet.`,
  R: `123 # Du ser et hatefullt innlegg om en medelev. Sett stegene i en god rekkefølge. # Ta skjermbilde som bevis|Gi støtte til den det gjelder|Fortelle det til en voksen på skolen|Melde det til nettstedet eller politiet # Ta bildet først, for innlegget kan bli slettet. Ikke del det videre.
45 # Sett leddene i en mulig radikalisering i rekkefølge. # En ung person føler seg utenfor|Han finner fellesskap i en lukket gruppe på nett|Gruppen gir én fiende skylden for alt|Venner utenfor gruppen blir brutt med|Han begynner å mene at vold kan være riktig # Det er mulig å snu på hvert steg. Er du bekymret for noen, er det bra å si det til en voksen.`,
  A: `23 # Koble eksempelet til begrepet. # Staten stopper en avis før den trykkes = sensur|«Jeg kommer og tar deg» = trussel|Et utested nekter å slippe inn folk med mørk hud = diskriminering|En nettavis fjerner en kommentar = redaktørens valg|Å si at jøder styrer verden i hemmelighet = antisemittisk konspirasjonsteori
45 # Koble begrunnelsen for ytringsfrihet til eksempelet. # sannhet = forskere kan kritisere hverandres funn|demokrati = pressen kan avsløre maktmisbruk|autonomi = du kan lese ulike syn og bestemme selv`,
  Y: `1 # Retten til å si hva man mener, kalles [ytringsfrihet|sensur|taushetsplikt]. Den står i [Grunnloven|vegtrafikkloven|ordboken]. # Paragraf 100 har stått der siden 1814 og ble fornyet i 2004.
2 # Offentlige ytringer som forhåner noen på grunn av hudfarge eller tro, er [hatefulle|frimodige|anonyme] og kan være [straffbare|påbudte|hemmelige]. # Straffeloven § 185 setter grensen.
34 # Man kan kritisere [ideer|menneskeverd|hudfarge], men ikke forhåne [mennesker|partier|teorier] for det de er. # Skillet er ikke alltid enkelt, og domstolene avgjør i tvilstilfeller.
5 # Grunnloven gir staten ansvar for å legge til rette for en [åpen og opplyst|kort og enig|lukket og rolig] offentlig samtale. Frie [medier|varer|veier] er en del av dette. # Det kalles statens infrastrukturkrav.`,
  M: `23 # Trykk på setningen som går fra kritikk av en sak til angrep på mennesker. # Jeg er imot at kommunen bygger mottaket.|Prosessen har gått altfor fort.|*De som skal bo der, er ikke verdt mer enn rotter.|Naboene burde vært spurt først. # De andre setningene er lovlig uenighet. Den tredje tar fra folk menneskeverdet.
45 # Trykk på setningen som viser kjennetegnet på en konspirasjonsteori. # Vi vet ikke nøyaktig hvor mange som ble smittet.|Forskerne har endret rådene sine.|*At ingen finner bevis, viser bare hvor flinke de er til å skjule det.|Flere land har fått hver sin kommisjon. # Når mangel på bevis blir gjort til bevis, kan påstanden aldri prøves.`,
  S: [
    { g: "123", sp: "Er ytringen vernet, eller kan den være straffbar?", sp1: "Vernet eller kan være straffbar?", k: ["Vernet", "Kan være straffbar"], hint: "Er det kritikk av ideer og makt, eller trusler og forhånelse av mennesker?", t: `0 # «Regjeringen gjør en elendig jobb» # Kritikk av makten
0 # «Jeg tror ikke på noen gud» # Religionsfrihet og ytringsfrihet
0 # «Monarkiet bør avskaffes» # Politisk mening
0 # En satirisk tegning av en statsråd # Satire er vernet
0 # «Jeg er imot vindkraft» # Politisk mening
0 # «Denne læresetningen er kvinnefiendtlig» # Kritikk av en idé
1 # «Jeg skal knuse vinduene hos deg i natt» # Trussel
1 # Et innlegg som kaller en folkegruppe skadedyr som må bort # Hatefull ytring
1 # Å legge ut private nakenbilder av en eks # Krenker privatlivet
1 # «Møt opp og bank dem» # Oppfordring til vold
1 # Å rope rasistiske skjellsord til en fremmed på bussen # Hatefull ytring foran andre` },
    { g: "345", sp: "Hvem kan gjennomføre tiltaket mot hat og rasisme?", sp1: "Hvem kan gjøre dette?", k: ["Den enkelte", "Skole og medier", "Stat og rettsvesen"], hint: "Hvem har myndighet eller mulighet til akkurat dette?", t: `0 # Å la være å le av en rasistisk vits # Eget valg
0 # Å sende en støttende melding # Egen handling
0 # Å si «det der er ikke greit» # Egen handling
1 # Å lære elever om kildekritikk # Skolens oppgave
1 # Å fjerne hets i kommentarfeltet # Redaksjonens ansvar
1 # Å intervjue folk om mer enn bakgrunnen deres # Medienes valg
2 # Å dømme noen etter straffeloven § 185 # Domstolens oppgave
2 # Å endre loven om diskriminering # Stortingets oppgave
2 # Å lage en handlingsplan mot antisemittisme # Regjeringens oppgave
2 # Å etterforske en trussel # Politiets oppgave` }
  ]
});

/* ============================== DEN NORDISKE MODELLEN ============================== */
FIG.trekant = () => F.svg(350, 240, A.tegn(F.linje(175, 50, 62, 196, { f: "graa", b: 3 }), .1, .5) + A.tegn(F.linje(62, 196, 288, 196, { f: "graa", b: 3 }), .5, .5) + A.tegn(F.linje(288, 196, 175, 50, { f: "graa", b: 3 }), .9, .5) + [[175, 40, "Velferdsstat", "rod"], [82, 204, "Arbeidsliv", "bla"], [268, 204, "Økonomisk styring", "gronn"]].map(([x, y, t, f], i) => A.inn(`<rect x="${x - 76}" y="${y - 22}" width="152" height="40" rx="10" fill="var(--kort)"/><rect x="${x - 76}" y="${y - 22}" width="152" height="40" rx="10" fill="${FARGE[f]}" fill-opacity=".2" stroke="${FARGE[f]}" stroke-width="2.5"/>` + F.tx(x, y + 4, t, { s: 15 }), .2 + i * .4)).join("") + F.tx(175, 140, "Tillit", { s: 17 }));
FIG.forsorg = () => F.soyler([["1950", 7.6, "bla"], ["2020", 4, "turkis"], ["2050", 2.5, "oransje"]], { enhet: "personer på 20 til 66 år for hver på 67 år eller mer", steg: 2, over: true });
FIG.konjunktur = () => spalter([["Oppgangstid", "gronn", ["Bedriftene selger mye og ansetter flere.", "Priser og lønn stiger raskere.", "Motgrep: høyere rente, mindre pengebruk i staten"]], ["Nedgangstid", "oransje", ["Bedriftene selger mindre, og flere mister jobben.", "Priser og lønn stiger saktere.", "Motgrep: lavere rente, mer pengebruk eller lavere skatt"]]]);
// Liggende søyler med navnet til venstre og tallet til høyre
const liggende = (l, { tittel, farge, d = .1 }) => { const m = Math.max(...l.map(x => x[1])); return F.svg(340, 28 + l.length * 27, F.tx(0, 15, tittel, { s: 14, a: "start" }) + l.map(([n, v], i) => F.tx(152, 43 + i * 27, n, { s: 13, a: "end", v: 600 }) + A.voks(`<rect x="160" y="${28 + i * 27}" width="${rd(v / m * 145)}" height="21" rx="3" fill="${FARGE[farge]}" stroke="#1d1a2f" stroke-width="1.5"/>`, "hoyre", d + i * .12) + F.tx(167 + v / m * 145, 43 + i * 27, v, { s: 14, a: "start" })).join(""), { alt: tittel + ": " + l.map(x => x[0] + " " + x[1]).join(", "), maks: 420 }); };
FIG.statinn = () => liggende([["Oljefondet", 25], ["Trygdeavgifter", 22], ["Inntekt og formue", 22], ["Merverdiavgift", 19], ["Annet", 12]], { tittel: "Staten får inn: 100 kr fordelt (2027, forslag)", farge: "gronn" });   // Regjeringens forslag til statsbudsjett for 2027, uten inntektene fra olje og gass, som går inn i fondet
FIG.statut = () => liggende([["Pensjon og trygd", 37], ["Helse", 15], ["Til kommunene", 13], ["Næring og transport", 10], ["Forsvar", 8], ["Utdanning", 4], ["Annet", 13]], { tittel: "Staten bruker: 100 kr fordelt (2025)", farge: "bla", d: .7 });   // SSB, utgifter i statsforvaltningen etter formål, avrundet
FIG.trepart = () => spalter([["Arbeidstakere", "rod", ["Fagforeninger", "Lønn og trygghet"]], ["Arbeidsgivere", "bla", ["Egne organisasjoner", "Lønnsomhet og ro"]], ["Staten", "gronn", ["Lover og velferd", "Mekler ved konflikt"]]]);
FIG.modeller = () => F.tabell([["", "Nordisk", "Liberal", "Konservativ"], ["Hvem får?", "alle", "de fattigste", "de som har arbeidet"], ["Hvem betaler?", "mye skatt", "mer selv", "forsikring via jobb"], ["Eksempel", "Norge, Sverige", "USA", "Tyskland"]]);
samf({
  id: "sf11s-modell", navn: "Den nordiske modellen", ikon: "🤝", om: "Velferdsstat, trepartssamarbeid og økonomi: hvordan det henger sammen, og hva som utfordrer det.",
  forklar: () => [
    { t: "**Den nordiske modellen** er måten de nordiske landene har organisert samfunnet på. Den hviler på tre deler som støtter hverandre: en bred **velferdsstat**, et **organisert arbeidsliv** og en stat som **styrer økonomien** i store trekk. Høy tillit holder det sammen.", f: FIG.trekant() },
    { t: "**Velferdsstaten** gir trygghet fra vugge til grav: helsehjelp, skole, sykepenger, dagpenger og pensjon. Mange ordninger er **universelle**, altså for alle. I Norge samlet **folketrygden** mange ordninger i 1967. Det betales av skatter og avgifter, så modellen trenger at de fleste arbeider.", f: F.flyt(["Mange arbeider", "Mange betaler skatt", "Staten kan betale for velferd", "Skole, helse og barnehage gjør at flere kan arbeide"], { farger: ["bla", "oransje", "rod", "gronn"], ring: true }) },
    { t: "**Trepartssamarbeidet** er at arbeidstakere, arbeidsgivere og stat samarbeider. Hovedavtalen fra 1935 la grunnlaget i Norge. Partene forhandler om lønn, og staten kan mekle og lage lover.", f: FIG.trepart() },
    { t: "**Andre land gjør det annerledes.** Forskeren Gøsta Esping-Andersen skilte mellom tre typer velferdsstater. Virkelige land er alltid blandinger, og alle modellene har fordeler og ulemper.", f: FIG.modeller() },
    { t: "**Økonomien svinger** mellom gode og dårlige tider. Svingningene kalles **konjunkturer**. I 2020 falt verdiskapingen i Norge med nesten 3 prosent. Året etter vokste den med nesten 5. Staten og Norges Bank kan dempe svingningene: staten med skatter og pengebruk (**finanspolitikk**), Norges Bank med **styringsrenten** (**pengepolitikk**). Hvor mye de bør gripe inn, er omstridt.", f: FIG.konjunktur() },
    { t: "**Statsbudsjettet** er planen for hva staten skal få inn og bruke neste år. Regjeringen foreslår, Stortinget vedtar. Det meste kommer fra skatter og avgifter. Inntektene fra olje og gass går inn i **Oljefondet** (rundt 22 000 milliarder kr i 2026). Etter **handlingsregelen** skal staten over tid bare bruke det fondet ventes å tjene, omtrent 3 prosent i året. Resten spares.", f: `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><div style="flex:1 1 260px;max-width:400px">${FIG.statinn()}</div><div style="flex:1 1 260px;max-width:400px">${FIG.statut()}</div></div>` },
    { t: "**Utfordringer:** Flere eldre og færre i arbeidsfør alder, noen som står utenfor arbeid, synkende organisasjonsgrad i enkelte bransjer, global konkurranse og lavere inntekter fra olje og gass på sikt. Løsningene er omstridt: mer skatt, lengre arbeidsliv, private tilbud, ny teknologi, eller mindre velferd?", f: FIG.forsorg() },
    { t: "**Pass på:** Den nordiske modellen er ikke det samme som sosialisme. Landene har markedsøkonomi og private bedrifter. Og oljen er ikke forklaringen alene: Sverige, Danmark og Finland har samme modell uten norske oljeinntekter." }
  ],
  B: `1 # velferdsstat # en stat som gir innbyggerne trygghet ved sykdom, ledighet og alderdom # velferdsstaten
1 # skatt # penger innbyggere og bedrifter betaler til felles oppgaver # skatten|skatter
1 # fagforening # en organisasjon for arbeidstakere # fagforeningen|fagforeninger
2 # trepartssamarbeid # samarbeid mellom arbeidstakere, arbeidsgivere og stat # trepartssamarbeidet
2 # universell ordning # en ordning som gjelder alle, uansett inntekt # universelle ordninger
2 # behovsprøving # at man bare får støtte hvis man kan vise at man trenger det # behovsprøvd
2 # folketrygden # ordningen som blant annet gir sykepenger, dagpenger og pensjon # =
3 # blandingsøkonomi # en økonomi der både marked og stat spiller en stor rolle # =
3 # handlingsregelen # regelen for hvor mye oljepenger som kan brukes hvert år # =
3 # organisasjonsgrad # andelen arbeidstakere som er medlem av en fagforening # organisasjonsgraden
3 # finanspolitikk # styring av økonomien gjennom skatter og statens pengebruk # finanspolitikken
3 # pengepolitikk # styring av økonomien gjennom renten # pengepolitikken
3 # konjunkturer # svingningene i økonomien mellom gode og dårlige tider # konjunktur
3 # statsbudsjettet # planen for hva staten skal få inn og bruke neste år # statsbudsjett
3 # Oljefondet # sparepenger staten har bygd opp av inntekter fra olje og gass # =
4 # eldrebølgen # at andelen eldre i befolkningen øker sterkt # =
4 # gratispassasjer # en som nyter godt av en ordning uten å bidra # gratispassasjeren
4 # arbeidslinjen # tanken om at det skal lønne seg å arbeide framfor å gå på trygd # arbeidslinja`,
  Q: `1 # Hva betaler for mesteparten av velferden i Norge? # Skatter og avgifter # Gaver fra rike privatpersoner|Billettinntekter fra museer|Penger fra andre land # I tillegg brukes en del av avkastningen fra Oljefondet.
1 # Hvem er de tre partene i trepartssamarbeidet? # Arbeidstakere, arbeidsgivere og stat # Stortinget, regjeringen og domstolene|Kongen, regjeringen og kirken|Kunder, butikker og fabrikker # Samarbeidet handler blant annet om lønn, arbeidsmiljø og pensjon.
1 # Hva er en velferdsstat? # En stat som gir trygghet når livet blir vanskelig # En stat der alle har like høy lønn og like stor bolig|En stat uten private bedrifter|En stat der ingen betaler skatt # Hjelp ved sykdom, arbeidsledighet og alderdom er kjernen.
1 # Hva menes med en universell ordning? # At den gjelder alle, uansett inntekt # At den gjelder i hele verden|At bare de fattigste får den|At den må betales for hver gang # Grunnskole og barnetrygd er eksempler.
1 # Hvilket land regnes ikke til den nordiske modellen? # USA # Danmark|Finland|Sverige # I USA betaler folk mer for helse og utdanning selv, eller gjennom forsikring på jobben.
1 # Hvorfor er det viktig for velferdsstaten at mange arbeider? # Da betaler flere skatt, og færre trenger støtte # Da kan staten la være å kreve inn skatt fra bedriftene|Da slipper staten å bygge skoler|Da trenger ingen helsehjelp # Høy sysselsetting er selve motoren i modellen.
1 # Hva er folketrygden? # En ordning med pensjon, sykepenger og annen støtte # En privat forsikring som dekker skader på bil og hus|Et lån fra banken til studenter|En forening for folk i arbeid # Den kom i 1967 og samlet mange tidligere ordninger.
2 # Hva står i midten av trekanten, og hvorfor er det viktig? # Tillit, for folk må tro at andre også bidrar # Kontroll, for ingen kan stole på noen|Olje, for uten den stopper alt|Kongen, for han leder samarbeidet # Folk betaler gjerne skatt når de tror at andre gjør det samme, og at pengene brukes riktig. # Hva må til for at folk skal ville betale skatt? # trekant
2 # Hva gjør staten i trepartssamarbeidet? # Lager lover og kan mekle # Bestemmer lønnen til alle ansatte|Eier alle bedriftene|Er medlem i alle fagforeninger # I Norge er det Riksmekleren som mekler når partene ikke blir enige.
2 # Hvilken modell gir mest støtte ut fra tidligere arbeid og innbetaling? # Den konservative # Den nordiske|Den liberale|Ingen av dem # Der henger rettighetene tett sammen med jobben man har hatt. # Se på raden «Hvem får?». # modeller
2 # Hvilken modell lar folk betale mest selv? # Den liberale # Den nordiske|Den konservative|Alle like mye # Skatten er ofte lavere, men utgifter til helse og utdanning kan være høye. # # modeller
2 # Hva var viktig med Hovedavtalen i 1935? # Partene ble enige om spilleregler # Alle streiker ble forbudt for alltid|Staten overtok fabrikkene|Norge fikk oljeinntekter # Avtalen mellom LO og Arbeidsgiverforeningen kom etter mange harde konflikter og la grunnlaget for samarbeid.
2 # Hva er blandingsøkonomi? # Både stat og marked spiller en stor rolle # Landet bruker flere valutaer samtidig i handelen|Staten bestemmer alle priser|Alt eies av private selskaper # I Norge er de fleste bedrifter private, mens staten eier deler av noen store selskaper og driver mye av velferden.
2 # Hvorfor går barnehager og foreldrepenger inn i modellen? # De gjør at begge foreldre kan arbeide # De gjør at barn slipper å gå på skole|De er en lønn for å få flere barn|De er bare for foreldre uten jobb # Flere kvinner i arbeid har betydd svært mye for økonomien og for likestillingen.
3 # Hva skjer med forholdet mellom arbeidende og eldre i diagrammet? # Færre i arbeidsfør alder per eldre # Flere i arbeidsfør alder per eldre|Forholdet er det samme hele tiden|Antallet eldre går ned # I 1950 var det over sju personer på 20 til 66 år for hver person på 67 år eller mer. I 2020 var det fire, og i 2050 blir det trolig to til tre. (Tall fra SSB. For 2050 er det en framskriving.) # Sammenlign første og siste søyle. # forsorg
3 # Hvilken utfordring viser diagrammet best? # Velferden må betales av færre # Norge får for mange barnehager|Oljen tar slutt i 2050|Lønningene blir for høye # Flere trenger pensjon og pleie, samtidig som det blir færre til å gjøre arbeidet. # # forsorg
3 # Hvorfor omtales den nordiske modellen ofte som en god sirkel? # Delene styrker hverandre # Alle får like mye penger|Den går av seg selv uten politikk|Den kan ikke endres # Trygghet ved ledighet gjør for eksempel at folk tør å bytte jobb, og det gjør næringslivet mer omstillingsdyktig.
3 # Hva betyr gratispassasjerproblemet her? # Noen nyter godene uten å bidra # Noen reiser gratis med bussen til jobb|Noen får lønn uten skattekort|Noen arbeider for mye # Når få er organisert, får også de andre nytte av tariffavtalen. Blir det for mange slike, svekkes systemet.
3 # Hva sier handlingsregelen? # Bruken av oljepenger skal følge forventet avkastning # Alle oljepenger skal brukes det samme året som de blir tjent|Ingen oljepenger skal brukes noen gang|Oljepenger skal bare gå til bistand # Forventet realavkastning er anslått til 3 prosent. Regelen skal gjøre at også kommende generasjoner får nytte av fondet.
3 # Hva er et argument for at eldre skal stå lenger i arbeid? # Flere betaler skatt, og færre får pensjon # Unge får da flere ledige stillinger|Alle eldre har lette yrker|Eldre har ikke rett til pensjon # Motargumentet er at noen har slitsomme yrker og ikke kan jobbe lenger. Derfor diskuteres egne ordninger for dem.
3 # Hva er et argument for flere private tilbud innen helse? # Konkurranse kan gi kortere køer # Da får alle akkurat samme behandling|Da slipper staten å stille krav|Private sykehus koster aldri noe # Motargumentet er at det kan trekke fagfolk ut av det offentlige og øke forskjellene. Hva som veier tyngst, er et politisk spørsmål.
3 # Hvorfor er små lønnsforskjeller en fordel for bedrifter med høy produktivitet? # De får relativt billig høyt utdannet arbeidskraft # De slipper å betale skatt|De får lov til å ansette uten avtale|De kan sette ned lønnen når de vil # Samtidig blir ufaglært arbeid dyrt, og det gjør at bedrifter investerer i maskiner og effektive måter å arbeide på.
2 # Hvem setter styringsrenten i Norge? # Norges Bank # Stortinget|Finansministeren|De største private bankene # Renten er pengepolitikk. Regjeringen har satt målet: Prisene skal stige med nær 2 prosent i året. Selve renten bestemmer banken.
2 # Hva kalles en periode der bedriftene selger mindre og flere blir arbeidsledige? # Nedgangstid # Oppgangstid|Overgangstid|Omstillingstid # Motsatt: I oppgangstider er det mange ledige jobber, og priser og lønn stiger raskere.
2 # Hva er statsbudsjettet? # En plan for statens inntekter og utgifter neste år # En liste over hva alle i landet tjener|Pengene som er spart i Oljefondet|Et lån staten tar opp hver høst # Regjeringen legger fram forslaget i oktober, og Stortinget vedtar budsjettet før nyttår.
2 # Hva bruker staten mest penger på, ifølge diagrammet? # Pensjoner og trygder # Forsvar og politi|Sykehus og leger|Skoler og universiteter # Over en tredel av utgiftene går til alderspensjon, uføretrygd, sykepenger og andre trygder. # Finn den lengste søylen. # statut
3 # Hvor kommer det meste av statens penger fra, ifølge diagrammet? # Skatter og avgifter # Oljefondet ~ Fondet står for omtrent en firedel.|Lån fra utlandet|Salg av statlige bedrifter # Skatt på inntekt og formue, trygdeavgifter og merverdiavgift er til sammen godt over halvparten. Rundt en firedel kommer fra Oljefondet. # Legg sammen søylene som er skatter eller avgifter. # statinn
3 # Et verksted får færre oppdrag og permitterer fem ansatte. Hvorfor kan det også ramme kafeen ved siden av? # De permitterte får mindre å bruke # Kafeen må ansette de fem fra verkstedet|Verkstedet bestemmer prisene på kaffe|Kafeer må stenge når noen permitteres # Den enes forbruk er den andres inntekt. Slik kan en nedgang spre seg i hele økonomien.
3 # Prisene stiger raskt, og folk bruker mye penger. Hva vil en høyere styringsrente vanligvis føre til? # Folk bruker mindre, og prisene stiger saktere # Folk låner mer, og prisene stiger raskere|Lønningene dobles, og prisene er uendret|Skattene blir borte, og ledigheten faller # Når lånene blir dyrere, har folk mindre til overs. Ulempen er at noen bedrifter selger mindre og at flere kan miste jobben.
3 # Det er dårlige tider, og mange mister jobben. Hva kalles det når staten bruker mer penger for å holde aktiviteten oppe? # Motkonjunkturpolitikk # Handlingslammelse|Behovsprøvd velferdspolitikk|Frontfagsmodellen # Tanken knyttes til økonomen John Maynard Keynes. Hvor mye staten bør gripe inn, er økonomer og partier uenige om.
4 # Hvorfor kan det være et problem hvis staten bruker svært mye penger i gode tider? # Prisene og renten kan stige # Da får ingen lenger arbeid|Da blir statsbudsjettet ulovlig|Da slutter folk å betale skatt # Når alle allerede har arbeid, fører mer penger i omløp lett til at bedriftene konkurrerer om folk og varer, og prisene går opp.
4 # Bare 4 av 100 kroner går til utdanning, ifølge diagrammet. Hvorfor er det misvisende å si at Norge bruker lite på skole? # Kommuner og fylker driver de fleste skolene # Foreldrene betaler skolen selv|Lærerne får lønn fra Oljefondet|Diagrammet viser et annet land # Diagrammet viser bare statens egen pengebruk. Mye av skolen betales av kommuner og fylker, som får penger både fra staten og fra egne skatter. Sjekk alltid hva et tall omfatter. # Hvem eier grunnskolene og de videregående skolene? # statut
4 # Oljefondet er bare investert i utlandet. Hva er en viktig grunn til det? # Å hindre at norsk økonomi overopphetes # At norske bedrifter ikke trenger penger|At utenlandske aksjer alltid stiger i verdi|At Norge ikke har lov til å eie aksjer # Mye oljepenger på kort tid kunne gitt høy prisvekst og gjort det vanskelig for andre næringer. Fondet sprer også risikoen på mange land.
4 # Prisene stiger mye, samtidig som mange mister jobben. Hvorfor er det vanskelig å velge rente da? # Høy rente demper prisene, men kan øke ledigheten # Renten kan bare endres én gang i året|Lav rente gir både høyere ledighet og lavere priser|Stortinget må godkjenne renten først # Her står to mål mot hverandre, og Norges Bank må veie dem.
4 # Et land innfører gratis tannhelse for alle, betalt med høyere skatt. Hvilket trekk ved den nordiske modellen er dette? # Universelle velferdsgoder # Behovsprøvd sosialhjelp|Trepartssamarbeid|Privatisering av velferd # Alternativet er å bare hjelpe dem med lav inntekt. Det er billigere, men krever kontroll.
4 # Hvorfor kan sosial dumping true modellen? # Den presser lønn og vilkår nedover # Den gjør at varer blir for dyre|Den gjør at flere blir medlem av fagforeninger|Den gir staten for mye i skatt # Når noen arbeider for svært lav lønn, blir det vanskelig for seriøse bedrifter å konkurrere.
4 # Hvorfor er høy tillit både en årsak til og en virkning av modellen? # Trygghet gir tillit, og tillit gjør trygghet mulig # Tillit er noe som bare finnes i kalde land|Staten måler tilliten og deler den ut|Tillit har ingen sammenheng med økonomi # Slike gjensidige sammenhenger gjør det vanskelig å kopiere modellen til et annet land over natten.
4 # Hvilken påstand skiller best mellom velferdsstat og sosialisme? # Velferdsstaten har marked og privat eierskap # Velferdsstaten har ingen offentlige tilbud|Sosialismen har lavere skatter|Det er ingen forskjell på dem # I den nordiske modellen produserer private bedrifter det meste, mens fellesskapet sørger for trygghet og omfordeling.
4 # Hva er den vanligste kritikken fra dem som vil ha en mindre velferdsstat? # Høy skatt kan svekke lysten til å arbeide # Velferd finnes bare i land som har lav skatt|Offentlige sykehus er farligere enn private|Skatt er ulovlig etter Grunnloven # Tilhengerne svarer at yrkesdeltakelsen i Norden er høy, og at velferden gjør at flere kan arbeide.
5 # Staten bruker mye mer på veier og sykehus midt i en oppgangstid. Samtidig setter Norges Bank opp renten. Hva er problemet? # Tiltakene trekker i hver sin retning # Staten har ikke lov til å bygge i gode tider|Begge tiltakene gjør at folk handler mindre|Renten virker bare på private veier # Statens pengebruk øker farten i økonomien, mens renten skal bremse. Da kan renten måtte settes høyere enn ellers.
5 # Det er nedgangstid. A vil at staten skal bygge mer. B vil kutte skatten. C mener at økonomien retter seg best selv. Hva er uenigheten dypest sett om? # Hvor mye og hvordan staten bør gripe inn # Om det finnes nedgangstider i det hele tatt|Om arbeidsledighet er bra for landet|Om Stortinget skal ha et budsjett # Alle tre synene finnes både blant økonomer og politikere. Hva som virker best, avhenger også av hva som startet nedgangen.
5 # Kan et fattig land innføre den nordiske modellen ved å kopiere lovene? Hva er den beste vurderingen? # Lite trolig, for den bygger på institusjoner og tillit # Ja, for lover virker likt overalt|Nei, for modellen krever kaldt klima|Ja, så lenge landet finner olje # Skattesystem, organisasjoner og tillit er bygd opp over mange tiår. Enkelte ideer kan likevel lånes og tilpasses.
5 # To politikere vil begge redde den nordiske modellen. A vil øke skatten, B vil gi flere oppgaver til private. Hva er de trolig enige om? # At velferden trenger finansiering og folk # At staten bør trekke seg helt ut av velferden|At oljen vil vare evig|At alle bør tjene det samme # Uenigheten handler om virkemidler og hva som er mest rettferdig og effektivt.
5 # Hvordan kan ny teknologi både hjelpe og utfordre modellen? # Den kan spare arbeid, men også gjøre jobber overflødige # Den gjør at ingen lenger blir syke|Den har ingen virkning på arbeidslivet|Den kan bare brukes i private bedrifter # Mye avhenger av om folk får lære nytt, og av hvem som får gevinsten.`,
  P: `1 # Velferd betales blant annet med skatt. # Velferd er gratis å lage.
1 # Norge har markedsøkonomi. # I Norge eier staten alle bedrifter.
2 # Danmark og Sverige har også en nordisk modell. # Den nordiske modellen finnes bare i land med olje.
2 # Trepartssamarbeidet har tre parter. # Trepartssamarbeidet er et samarbeid mellom tre politiske partier.
3 # Når flere arbeider, blir velferden lettere å betale. # Velferden er uavhengig av hvor mange som arbeider.
2 # Stortinget vedtar statsbudsjettet. # Norges Bank vedtar statsbudsjettet.
3 # I nedgangstider får staten ofte inn mindre skatt og betaler mer i dagpenger. # I nedgangstider får staten vanligvis inn mer skatt enn i gode tider.
3 # En eldre befolkning gir større utgifter til pensjon og pleie. # En eldre befolkning gjør velferdsstaten billigere.
4 # Land blander trekk fra ulike velferdsmodeller. # Hvert land følger bare én ren velferdsmodell.
4 # Folk er uenige om hvor stor velferdsstaten bør være. # Forskere har funnet den eneste riktige størrelsen på velferdsstaten.
5 # Den nordiske modellen er bygd opp over lang tid. # Den nordiske modellen ble innført med én lov.`,
  R: `234 # Hvordan blir statsbudsjettet til? Sett det i rekkefølge. # Regjeringen legger fram et forslag|Partiene på Stortinget forhandler|Stortinget vedtar budsjettet|Staten bruker pengene gjennom året|Riksrevisjonen ser etter om pengene ble brukt riktig # Forslaget kommer i oktober, og budsjettet gjelder fra 1. januar.
23 # Sett hendelsene i rekkefølge, den eldste først. # LO blir stiftet|Hovedavtalen blir inngått|Folketrygden innføres|Oljefondet får sitt første innskudd # 1899, 1935, 1967 og 1996.
45 # Sett leddene i den gode sirkelen i rekkefølge. Start med barnehagen. # Barnehager gjør at begge foreldre kan arbeide|Flere arbeider og betaler skatt|Staten får høyere inntekter|Pengene kan brukes på skole og helse|Friske og utdannede folk får bedre jobber # Sirkelen kan også gå andre veien: Lav sysselsetting gir mindre å bruke på velferd.`,
  A: `23 # Koble ordningen til situasjonen den hjelper i. # sykepenger = du blir borte fra jobben med influensa|dagpenger = du mister jobben|alderspensjon = du slutter å arbeide som 67-åring|foreldrepenger = du får barn|studielån = du tar utdanning
34 # Koble inntekten staten får, til situasjonen. # merverdiavgift = du kjøper en genser|skatt på inntekt = du får utbetalt lønn|arbeidsgiveravgift = en bedrift har ansatte|formuesskatt = noen eier for mange millioner|overføring fra Oljefondet = aksjer i utlandet gir avkastning
45 # Koble utfordringen til et forslag som er i debatten. # flere eldre = la folk stå lenger i jobb|sosial dumping = allmenngjøre lønnssatser|mange unge utenfor = lærlingplasser og tett oppfølging|lavere oljeinntekter = bygge opp nye næringer|lange køer på sykehus = flere ansatte eller private tilbud`,
  Y: `1 # Mye av velferden betales med [skatt|lodd|gaver]. Ordninger for alle kalles [universelle|private|behovsprøvde]. # De nordiske landene har mange slike ordninger.
2 # Trepartssamarbeidet er mellom arbeidstakere, arbeidsgivere og [stat|kirke|skole]. Hovedavtalen kom i [1935|1814|1994]. # Den skapte ro etter en periode med mange konflikter.
34 # Når andelen eldre øker, trenger flere [pensjon|barnehage|studielån], mens færre betaler [skatt|kontingent|leie]. # Dette kalles ofte eldrebølgen.
34 # I nedgangstider kan staten [øke|skjule|selge] pengebruken, og Norges Bank kan sette renten [ned|opp]. Målet er å holde [aktiviteten|ledigheten|avgiftene] oppe. # I oppgangstider kan de gjøre det motsatte, så prisene ikke stiger for raskt.
5 # Den nordiske modellen kombinerer [markedsøkonomi|planøkonomi|naturalhusholdning] med omfattende [velferd|sensur|toll]. # Den er derfor verken ren kapitalisme eller sosialisme.`,
  M: `23 # Trykk på setningen som beskriver en universell ordning. # Støtten gis til dem som tjener under 200 000 kroner.|*Alle barn har rett til gratis grunnskole.|De ansatte får rabatt på varene.|Man må søke og legge ved skattemeldingen. # En universell ordning spør ikke om inntekt.
45 # Trykk på setningen som er et argument for behovsprøving. # Alle får det samme beløpet hver måned.|Ordningen er enkel å forstå.|*Pengene går til dem som trenger dem mest.|Ingen må forklare seg for å få støtte. # Behovsprøving treffer smalere. De andre setningene beskriver fordeler ved universelle ordninger.`,
  S: [
    { g: "123", sp: "Er ordningen universell eller behovsprøvd?", sp1: "Universell eller behovsprøvd?", k: ["Universell", "Behovsprøvd"], hint: "Må man vise at man har lav inntekt eller et særlig behov for penger?", t: `0 # Barnetrygd # Gis til alle foreldre med barn i Norge
0 # Gratis grunnskole # For alle barn
0 # Fastlege # Alle har rett til en
0 # Svangerskapskontroll hos jordmor # Gratis for alle gravide
0 # Gratis barnevaksiner # For alle barn
1 # Bostøtte # Avhenger av inntekt og boutgifter
1 # Økonomisk sosialhjelp # Bare når man ikke kan forsørge seg selv
1 # Stipend etter foreldrenes inntekt # Avhenger av inntekt
1 # Lavere barnehagepris ved lav inntekt # Avhenger av inntekt` },
    { g: "234", sp: "Hva er dette vanligvis et tegn på?", sp1: "Oppgangstid eller nedgangstid?", k: ["Oppgangstid", "Nedgangstid"], hint: "Er det mye eller lite å gjøre for bedriftene?", t: `0 # Bedriftene sliter med å finne nok folk # De fleste er alt i arbeid
0 # Lønninger og priser stiger raskt # Mange vil kjøpe det samme
0 # Butikkene ansetter ekstra hjelp # Kundene handler mye
0 # Staten får inn mer skatt enn ventet # Flere arbeider og handler
0 # Mange bygger nytt og bytter bil # Folk tør å bruke penger
1 # Flere søker om dagpenger # Flere har mistet jobben
1 # Restauranter går konkurs fordi gjestene uteblir # Folk sparer på det de kan
1 # Bedrifter permitterer ansatte # Det er for lite å gjøre
1 # Boliger blir liggende usolgt # Færre tør å låne
1 # Staten får inn mindre skatt enn ventet # Færre arbeider og handler` },
    { g: "345", sp: "Hvilken del av den nordiske modellen hører dette til?", sp1: "Hvilken del av modellen?", k: ["Velferdsstat", "Organisert arbeidsliv", "Økonomisk styring"], hint: "Handler det om trygghet for innbyggerne, om avtaler på jobben eller om styring av landets økonomi?", t: `0 # Sykepenger fra NAV # Trygghet ved sykdom
0 # Offentlige sykehus # Helse for alle
0 # Barnehager med makspris # Støtte til familier
1 # Lønnsoppgjøret om våren # Partene forhandler
1 # Tillitsvalgt i bedriften # Ansatte får medvirke
1 # Hovedavtalen fra 1935 # Spilleregler mellom partene
1 # Riksmekleren kaller inn til møte # Mekling mellom partene
2 # Norges Bank endrer styringsrenten # Pengepolitikk
2 # Stortinget vedtar statsbudsjettet # Finanspolitikk
2 # Handlingsregelen for oljepenger # Regel for pengebruk` }
  ],
  X: [[[3, 4, 5], .7, (r, n) => {
    const f = r.av([10000, 15000, 20000, 25000]), k = r.av([10, 20]), b = f * 3 / 100;
    if (n < 5) return { type: "tall", sp: `Tenk deg at Oljefondet er på ${tall(f)} milliarder kr. Hvor mye kan staten bruke i et vanlig år etter handlingsregelen, når forventet avkastning er 3 %?`, svar: b, enhet: "milliarder kr", hint: "Finn én prosent først.", losning: `Én prosent av ${tall(f)} er ${tall(f / 100)}. Gang med 3: ${tall(b)} milliarder kr.` };
    return { type: "tall", sp: `Tenk deg at Oljefondet er på ${tall(f)} milliarder kr og faller med ${k} % i et dårlig aksjeår. Hvor mye mindre blir 3 % av fondet?`, svar: b * k / 100, enhet: "milliarder kr", hint: "Hvor mye er 3 % av fondet før og etter fallet?", losning: `Før: 3 % av ${tall(f)} er ${tall(b)}. Etter fallet er fondet på ${tall(f * (100 - k) / 100)}, og 3 % av det er ${tall(b * (100 - k) / 100)}. Forskjellen er ${tall(b * k / 100)} milliarder kr. I praksis fordeles slike hopp over flere år.` };
  }]],
  rask: `For alle # universell # behovsprøvd|privat|frivillig
Må vise behov # behovsprøvd # universell|lovfestet|privat
Tre parter # stat er med # kirken er med|skolen er med|banken er med
Hovedavtalen # 1935 # 1814|1905|1994
Folketrygden # 1967 # 1899|1935|2001
LO ble stiftet # 1899 # 1814|1945|1967
Mister jobben # dagpenger # sykepenger|stipend|barnetrygd
For syk til jobb # sykepenger # dagpenger|bostøtte|stipend
Flere eldre # eldrebølgen # handlingsregel|streik|allmenngjøring
Stat pluss marked # blandet # planstyrt|lukket|anarkisk
Lavt salg, høy ledighet # nedgangstid # oppgangstid|etterkrigstid|overtid
Vedtar statsbudsjettet # Stortinget # Høyesterett|Norges Bank|Sametinget
Setter styringsrenten # Norges Bank # Stortinget|Riksrevisjonen|NAV`
});

/* ============================== ARBEIDSLIV ============================== */
FIG.kontrakt = () => F.kilde("Prøvetid: 9 måneder. Arbeidstid: etter behov. Overtid: er inkludert i timelønnen. Oppsigelse: ingen frist. Lønn: 185 kr per time.", { slag: "brev", tittel: "Arbeidsavtale, kafé", hvem: "Arbeidsgiver", naar: "laget for oppgaven" });
FIG.oppgjor = () => F.flyt(["Tariffavtalen går ut", "Forhandling mellom partene", "Mekling hos Riksmekleren", "Enighet, eller streik og lockout", "Ny avtale"], { farger: ["graa", "bla", "turkis", "rod", "gronn"] });
FIG.vaktplan = () => F.tabell([["Ansatt, 17 år", "Vakt", "Pause"], ["Fredag", "16.00 til 23.30", "ingen"], ["Lørdag", "12.00 til 21.00", "30 min"], ["Søndag", "13.00 til 18.00", "30 min"]]);
samf({
  id: "sf11s-arbeidsliv", navn: "Arbeidslivet", ikon: "🧰", om: "Rettigheter på jobb, fagforeninger, lønnsoppgjør og et arbeidsmarked i endring.",
  forklar: () => [
    { t: "**Arbeidsmiljøloven** verner alle som jobber. Den kan ikke avtales bort. Du skal alltid ha **skriftlig arbeidsavtale**. Den skal være klar senest sju dager etter at du startet, og med en gang hvis jobben varer under en måned.", f: F.tabell([["Rettighet", "Hovedregel (2026)"], ["Arbeidstid", "9 timer i døgnet, 40 i uken"], ["Overtid", "minst 40 % ekstra"], ["Hvile", "11 timer mellom vakter"], ["Prøvetid", "høyst 6 måneder"], ["Feriepenger", "minst 10,2 %"]]) },
    { t: "**Er du under 18 år,** har du ekstra vern: høyst 8 timer om dagen, ikke overtid, pause på 30 minutter når du jobber over 4,5 timer, og ikke arbeid om natten. Går du på skole og er under 15 år eller skolepliktig, er grensene enda strengere.", f: FIG.vaktplan() },
    { t: "**Tariffavtaler** er avtaler om lønn og vilkår mellom en fagforening og en arbeidsgiver eller deres organisasjon. Norge har ingen generell minstelønn i loven, men i noen bransjer er lønnssatsene **allmenngjort**, så de gjelder alle. Rundt halvparten av arbeidstakerne er organisert (2024).", f: FIG.oppgjor() },
    { t: "**Streik** er at arbeidstakerne legger ned arbeidet. **Lockout** er at arbeidsgiverne stenger dem ute. Begge er lovlige kampmidler når avtalen er gått ut og meklingen har feilet. Er liv og helse i fare, kan Stortinget stanse konflikten med **tvungen lønnsnemnd**." },
    { t: "**Arbeidslivet endrer seg.** Roboter og kunstig intelligens tar over noen oppgaver, plattformer formidler oppdrag, og flere jobber hjemmefra. Noen yrker forsvinner, andre oppstår. De fleste jobber endres mer enn de forsvinner.", f: F.tabell([["Mulighet", "Risiko"], ["tunge løft gjøres av maskiner", "noen mister arbeidet"], ["fleksibel arbeidstid", "uklart hvem som er sjef"], ["nye yrker", "stadig overvåking"]]) },
    { t: "**Pass på:** Mange tror at en muntlig avtale ikke gjelder. Den gjør det, men den er vanskelig å bevise. Skriv ned timene dine, ta vare på vaktplaner og lønnsslipper, og spør Arbeidstilsynet eller fagforeningen hvis noe virker galt." }
  ],
  B: `1 # arbeidsavtale # en skriftlig avtale om jobben, lønnen og arbeidstiden # arbeidskontrakt|arbeidsavtalen
1 # overtid # arbeid utover den alminnelige arbeidstiden # overtiden
1 # streik # at arbeidstakere legger ned arbeidet for å få gjennom krav # streiken
2 # lockout # at arbeidsgiver stenger de ansatte ute i en arbeidskonflikt # lock-out
2 # tariffavtale # en avtale om lønn og vilkår mellom fagforening og arbeidsgiver # tariffavtalen
2 # tillitsvalgt # en ansatt som er valgt til å representere de andre # tillitsvalgte
2 # prøvetid # den første tiden i en jobb, da det er enklere å si opp # prøvetiden
3 # allmenngjøring # at lønnssatsene i en tariffavtale gjelder alle i bransjen # allmenngjort
3 # sosial dumping # at noen får mye dårligere lønn og vilkår enn det som er vanlig # =
3 # mekling # hjelp fra en nøytral part for å bli enige # meklingen
4 # tvungen lønnsnemnd # at Stortinget stopper en konflikt og en nemnd bestemmer resultatet # =
4 # frontfagsmodellen # at industrien forhandler først og setter rammen for de andre # frontfaget
4 # delingsøkonomi # oppdrag og utleie formidlet gjennom digitale plattformer # plattformøkonomi`,
  Q: `1 # Når skal du ha skriftlig arbeidsavtale? # I alle arbeidsforhold # Bare i jobber over ett år|Bare når du er over 18 år|Bare hvis du ber om det # Kravet gjelder også ekstravakter og sommerjobb.
1 # Hva er streik? # Arbeidstakere legger ned arbeidet # Arbeidsgiver stenger de ansatte ute ~ Det er lockout.|En ansatt slutter i jobben|En fabrikk går konkurs # Streik er et lovlig kampmiddel når reglene er fulgt.
1 # Hva gjør en tillitsvalgt? # Representerer de ansatte # Bestemmer lønnen til sjefen|Kontrollerer kundene|Ansetter nye medarbeidere # Tillitsvalgte er valgt av kollegene og snakker med ledelsen på vegne av dem.
1 # Hvor mye ekstra skal du minst ha for overtid? # 40 prosent # 5 prosent|10 prosent|100 prosent # Mange tariffavtaler gir mer enn lovens minstekrav.
1 # Hvem fører tilsyn med arbeidsmiljøet? # Arbeidstilsynet # Datatilsynet|Mattilsynet|Medietilsynet # Du kan ringe for råd eller tipse anonymt om dårlige forhold.
1 # Hva er sant om feriepenger? # Du tjener dem opp mens du jobber # Bare fast ansatte får dem|De er en gave fra sjefen|Du får dem bare hvis du reiser # Satsen er minst 10,2 prosent av lønnen, og de utbetales vanligvis året etter.
1 # Hvorfor organiserer mange seg i fagforeninger? # De står sterkere sammen # Det er påbudt ved lov|De slipper å betale skatt|De får høyere pensjon fra staten # Foreningsfriheten står i Grunnloven. Man har også rett til å la være å organisere seg.
2 # Hvilket punkt i avtalen bryter loven fordi det er for langt? # Prøvetiden # Timelønnen|Arbeidsstedet|Tittelen på avtalen # Prøvetiden kan være på høyst seks måneder. # Hvilket punkt oppgir et antall måneder? # kontrakt
2 # Hva er galt med «overtid er inkludert i timelønnen»? # Overtid skal ha tillegg i lønnen # Overtid er alltid forbudt|Overtid skal betales av staten|Overtid kan bare gis på søndager # Lovens krav på minst 40 prosent kan ikke avtales bort. # # kontrakt
2 # Hvor mange punkter i kontrakten er problematiske? # Minst fire # Ingen|Bare ett|Bare to # Prøvetid, arbeidstid, overtid og oppsigelse. Om timelønnen er lovlig, avhenger av alder og bransje. # Gå gjennom ett punkt om gangen. # kontrakt
2 # Hvilken vakt bryter reglene for en 17-åring på flest måter? # Fredag # Lørdag|Søndag|Ingen av dem # Vakten varer til 23.30, og det er ingen pause. Lørdagsvakten er også for lang: 9 timer. # Se på klokkeslett, lengde og pause. # vaktplan
2 # Hva er problemet med lørdagsvakten til 17-åringen? # Den er lengre enn 8 timer # Den starter for tidlig på dagen|Den er på en lørdag|Den har for lang pause # Fra klokken 12 til 21 er det ni timer. Også uten pausen er det over åtte timer. # Regn ut hvor mange timer vakten varer. # vaktplan
2 # Hva er en tariffavtale? # En avtale om lønn og vilkår for en gruppe # En avtale mellom to venner om å dele utgifter|En liste over priser i en butikk|En lov som gjelder alle land # Den inngås mellom en fagforening og en arbeidsgiver eller en organisasjon for arbeidsgivere.
2 # Hva skjer rett før en eventuell streik? # Partene møtes hos Riksmekleren # Politiet stenger bedriften|De ansatte sier opp jobben|Domstolen velger en vinner # Meklingen skal forsøke å hindre konflikt. Lykkes den ikke, kan streiken starte. # # oppgjor
3 # Hvorfor har ikke Norge én lovfestet minstelønn for alle? # Lønn avtales mellom partene # Alle tjener like mye uansett|EØS-avtalen forbyr det|Stortinget har glemt å lage den # Mange fagforeninger er imot en slik lov, fordi de mener at den kan svekke tariffavtalene. I noen bransjer er satsene likevel allmenngjort.
3 # Hva er poenget med allmenngjøring? # Å hindre at noen får mye lavere lønn # Å gi alle i landet samme lønn|Å avskaffe fagforeningene|Å gjøre det lettere å si opp folk # Den brukes for eksempel i bygg, renhold og fiskeindustri, der det er avdekket sosial dumping.
3 # Hva er arbeidsgivernes interesse i et organisert arbeidsliv? # Ro og forutsigbarhet i avtaleperioden # At de slipper å betale lønn i ferien|At de kan streike mot de ansatte|At staten betaler lønningene # Når avtalen gjelder, er det fredsplikt. Da kan bedriften planlegge.
3 # Et bud kjører for en app og kalles «selvstendig». Hvorfor er det omstridt? # Hen kan miste rettigheter som ansatte har # Apper kan ikke brukes i arbeid|Alle bud tjener for mye|Selvstendige har ikke lov til å sykle # Sykepenger, overtid og oppsigelsesvern henger sammen med å være ansatt. Loven har fått klarere regler for hvem som skal regnes som arbeidstaker.
3 # Hvorfor kan Stortinget gripe inn i en streik? # Når liv og helse er i fare # Når streiken er upopulær|Når bedriften taper penger|Når det er mindre enn ti som streiker # Det heter tvungen lønnsnemnd og er omstridt, fordi streikeretten er en grunnleggende rettighet.
3 # Hvilket yrke er vanskeligst å erstatte helt med en maskin? # Barnehagelærer # Ansatt i billettluke|Den som registrerer skjemaer|Den som sorterer pakker # Omsorg, lek og samspill krever menneskelig nærvær. Men teknologi kan endre deler av jobben.
3 # Hva er frontfagsmodellen? # Industrien forhandler først, og andre følger rammen # De eldste ansatte får lønn først|Alle ledere møter i Stortinget|Den bedriften som tjener mest, bestemmer # Tanken er at lønnen ikke skal vokse mer enn det eksportbedrifter kan tåle i konkurransen med utlandet.
4 # Innføring av kunstig intelligens i et kundesenter fører til færre ansatte, men høyere lønn for de som er igjen. Hvem bør være med å drøfte endringen, etter norsk tradisjon? # Ledelsen og de tillitsvalgte # Bare eierne av selskapet|Bare de som leverer programmet|Bare kundene som ringer # Medbestemmelse er en del av den norske arbeidslivsmodellen og står både i lov og avtaler.
4 # Hva er det beste argumentet for et sterkt oppsigelsesvern? # Ansatte tør å si fra om feil # Bedrifter slipper å tenke på framtiden|Ingen må arbeide|Alle får samme lønn # Motargumentet er at bedrifter kan bli forsiktige med å ansette. Begge hensyn er en del av debatten.
4 # Færre unge organiserer seg i enkelte bransjer. Hva kan bli følgen? # Svakere tariffavtaler # Høyere organisasjonsgrad|Færre arbeidsgivere|Lengre skoledager # Med få medlemmer blir det vanskeligere å få gjennom krav. Motstykket er at noen heller vil forhandle selv.
4 # Bygg, hotell og helse bruker mange arbeidere fra andre land. Hva er en vanlig vurdering? # Det dekker behov, men krever kontroll med vilkårene # Det er forbudt etter EØS-avtalen|Det senker alltid alle lønninger|Det har ingen virkning på økonomien # Forskere finner ulike virkninger i ulike bransjer. Allmenngjøring og tilsyn skal hindre utnytting.
4 # Hva er forskjellen på en rettstvist og en interessetvist? # Den ene gjelder tolking av avtalen, den andre en ny avtale # Den ene er for menn, den andre for kvinner|Den ene er lovlig, den andre er alltid ulovlig|Den ene gjelder staten, den andre bare kommuner # Rettstvister avgjøres i en domstol, Arbeidsretten. Interessetvister kan ende i streik eller lockout.
5 # En by får billigere taxi gjennom en app, men sjåførene tjener mindre. Hvordan kan saken best beskrives? # Fordeler og ulemper er ulikt fordelt # Alle tjener like mye på endringen|Ingen blir påvirket av endringen|Bare staten har interesser i saken # Kunder, sjåfører, selskapet og vanlige taxieiere har ulike interesser. Det gjør reguleringen til et politisk spørsmål.
5 # «Roboter kommer til å gjøre alle arbeidsløse.» Hva viser historien best? # Yrker forsvinner, men nye oppstår # Ingen yrker har noen gang forsvunnet|Teknologi gir alltid flere jobber for alle|Maskiner ble først tatt i bruk etter år 2000 # Ved mekaniseringen av jordbruket flyttet folk til industri og tjenester. Omstillingen kan likevel være svært hard for dem det gjelder.
5 # Hva må til for at omstilling skal oppleves som rettferdig, ifølge mange forskere? # At de som rammes, får hjelp og innflytelse # At den skjer så fort som mulig|At bare unge får nye jobber|At bedriften holder planene hemmelige # Utdanning, trygghet og medvirkning gjør det lettere å godta endringer.`,
  P: `1 # Alle har krav på skriftlig arbeidsavtale. # Sommerjobber trenger ikke arbeidsavtale.
1 # Du kan ikke avtale bort arbeidsmiljøloven. # Reglene gjelder ikke hvis du har skrevet under på noe annet.
2 # Under 18 år skal du ikke arbeide overtid. # Under 18 år kan du arbeide så mye overtid du vil.
2 # Norge har ikke en generell minstelønn i loven. # Norge har samme lovfestede minstelønn i alle yrker.
3 # Lockout settes i gang av arbeidsgiver. # Lockout settes i gang av de ansatte.
3 # En muntlig avtale kan være bindende. # En muntlig avtale om jobb betyr ingenting.
4 # Medbestemmelse er en del av norsk arbeidsliv. # Ansatte i Norge har ikke lov til å mene noe om driften.
4 # Streikeretten har unntak når liv og helse er i fare. # Stortinget kan aldri stanse en streik.
5 # Ny teknologi endrer innholdet i mange yrker. # Ny teknologi påvirker bare industrien.`,
  R: `23 # Sett gangen i et lønnsoppgjør i rekkefølge. # Partene legger fram krav|Partene forhandler|Riksmekleren mekler|Det blir streik|Partene blir enige om en ny avtale # Ofte blir partene enige før det kommer til streik.
45 # Du har fått for lite lønn. Sett stegene i rekkefølge. # Sammenligne timene dine med lønnsslippen|Ta det opp skriftlig med sjefen|Be tillitsvalgt eller fagforening om hjelp|Kreve lønnen gjennom forliksråd eller domstol # Arbeidstilsynet kan gi råd og kontrollere, men kan som regel ikke kreve inn lønn for deg.`,
  A: `23 # Koble situasjonen til regelen. # Vakt på ti timer = overtidstillegg|To vakter med fem timer mellom = krav om 11 timers hvile|Sju måneders prøvetid = høyst seks måneder|Ingen papirer på jobben = krav om skriftlig avtale|Ferie uten betaling = krav på feriepenger
45 # Koble aktøren til den viktigste interessen i et lønnsoppgjør. # fagforening = høyere lønn og trygge vilkår|arbeidsgiverorganisasjon = kostnader bedriften kan tåle|staten = lav ledighet og stabile priser|eksportbedrift = å kunne konkurrere med utlandet|arbeidsledig = flere ledige stillinger`,
  Y: `1 # Når de ansatte legger ned arbeidet, er det [streik|lockout|ferie]. Når arbeidsgiver stenger dem ute, er det [lockout|streik|mekling]. # Begge deler er kampmidler i en arbeidskonflikt.
2 # Overtid skal ha minst [40|10|75] prosent tillegg, og prøvetiden kan være høyst [6|12|24] måneder. # Reglene står i arbeidsmiljøloven.
34 # Når lønnssatser gjøres gjeldende for alle i en bransje, kalles det [allmenngjøring|lønnsnemnd|lockout]. Det skal hindre [sosial dumping|streik|inflasjon]. # Bygg og renhold er eksempler.
5 # Når industrien forhandler først og setter rammen, følger man [frontfagsmodellen|folketrygden|handlingsregelen]. Hensikten er å verne [konkurranseevnen|overtiden|ferien]. # Eksportbedrifter må kunne selge varene sine til priser andre vil betale.`,
  M: `23 # Trykk på de to setningene som viser brudd på reglene. # Emil er 16 år og jobber i butikk.|*Han fikk beskjed om å stå i kassen til midnatt.|Han får 160 kroner i timen.|*Sjefen sa at skriftlig avtale ikke var nødvendig.|Vaktplanen henger på veggen. # Nattarbeid er ikke lov for en 16-åring, og alle skal ha skriftlig avtale.
45 # Trykk på setningen som er et argument for frontfagsmodellen. # Sykepleierne ønsker høyere lønn enn rammen.|*Vokser lønnen for raskt, kan eksportbedrifter miste kunder.|Forhandlingene starter i mars.|Noen mener at modellen låser forskjeller mellom yrker. # Hensynet til konkurranse med andre land er hovedbegrunnelsen. Den siste setningen er en kritikk.`,
  S: [
    { g: "123", sp: "Er dette lov eller ulovlig etter hovedreglene i arbeidsmiljøloven?", sp1: "Lov eller ulovlig?", k: ["Lov", "Ulovlig"], hint: "Tenk på avtale, tid, pause og alder.", t: `0 # En 17-åring jobber fire timer på lørdag # Under åtte timer
0 # En voksen jobber seks timer og har pause # Vanlig arbeidstid med pause
0 # Tre måneders prøvetid # Under seks måneder
0 # Å melde seg inn i en fagforening # Foreningsfriheten står i Grunnloven
0 # Å si nei til å gjøre noe som er farlig for liv og helse # Du har rett til å stanse farlig arbeid
1 # En 16-åring jobber til klokken 01 # Nattarbeid
1 # Lønnen betales uten lønnsslipp # Du har krav på lønnsslipp
1 # Sjefen gir deg sparken fordi du ble medlem av en fagforening # Brudd på oppsigelsesvernet
1 # Seks timers hvile mellom to vakter uten avtale om det # Hovedregelen er 11 timer
1 # Du får ikke skriftlig avtale når du spør # Avtalen er lovpålagt` },
    { g: "345", sp: "Hvem ville trolig si dette i et lønnsoppgjør?", k: ["Fagforening", "Arbeidsgiver"], hint: "Hvem tjener på dette synspunktet?", t: `0 # «Medlemmene våre har tapt kjøpekraft i to år» # Krav om høyere lønn
0 # «Ubekvem arbeidstid må gi bedre betalt» # Vilkår for ansatte
0 # «Vi krever flere faste stillinger» # Trygghet for ansatte
0 # «Overskuddet er skapt av dem på gulvet» # Krav om større andel
1 # «Høyere lønn gjør at vi må øke prisene» # Hensyn til kostnader
1 # «Vi må kunne flytte folk raskt når behovet endrer seg» # Fleksibilitet
1 # «Konkurrentene i utlandet betaler halvparten» # Hensyn til konkurranse
1 # «Sykefraværet koster oss millioner» # Hensyn til kostnader` }
  ],
  X: [[[1, 2, 3, 4, 5], 1.3, (r, n) => {
    const l = r.av([180, 190, 200, 210, 220, 250]);
    if (n < 4) { const t = l * 1.4; return { type: "tall", sp: `Timelønnen er ${l} kr. Overtid gir 40 % tillegg. Hva tjener du per time på overtid?`, svar: t, enhet: "kr", hint: "Finn 40 % av timelønnen, og legg det til.", losning: `40 % av ${l} kr er ${tall(l * .4)} kr. ${l} + ${tall(l * .4)} = ${tall(t)} kr.` }; }
    if (r.sjanse(.5)) { const a = r.av([20000, 30000, 40000, 50000, 60000, 80000]), f = Math.round(a * .102); return { type: "tall", sp: `Du tjente ${tall(a)} kr i sommerjobben. Hvor mye har du krav på i feriepenger, når satsen er 10,2 %?`, svar: f, enhet: "kr", hint: "Gang lønnen med 0,102.", losning: `${tall(a)} · 0,102 = ${tall(f)} kr.` }; }
    const v = r.hel(9, 12), g = l * 9, o = (v - 9) * l * 1.4 || 0, vv = v === 9 ? 10 : v, oo = (vv - 9) * l * 1.4; return { type: "tall", sp: `En voksen jobber ${vv} timer på én dag. De ni første timene gir ${l} kr i timen, og resten er overtid med 40 % tillegg. Hvor mye tjener hen den dagen?`, svar: Math.round((g + oo) * 100) / 100, enhet: "kr", hint: "Regn ut vanlig lønn og overtid hver for seg.", losning: `Vanlig: 9 · ${l} = ${tall(g)} kr. Overtid: ${vv - 9} · ${tall(l * 1.4)} = ${tall(oo)} kr. Til sammen ${tall(g + oo)} kr.` };
  }]],
  rask: `Ansatte legger ned # streik # lockout|mekling|allmenngjøring
Arbeidsgiver stenger # lockout # streik|mekling|pause
Tillegg for overtid # minst 40 % # minst 5 %|minst 100 %|ingen
Lengste prøvetid # 6 måneder # 1 måned|1 år|2 år
Hvile mellom vakter # 11 timer # 4 timer|6 timer|24 timer
Feriepenger, minst # 10,2 % # 2 %|5 %|40 %
Valgt av kollegene # tillitsvalgt # daglig leder|mekler|kunde
Avtale om lønn # tariffavtale # leieavtale|testament|lånebevis
Gjelder hele bransjen # allmenngjort # privat|valgfritt|midlertidig
Svært dårlige vilkår # sosial dumping # overtid|prøvetid|velferd
Industrien først # frontfag # lønnsnemnd|lockout|folketrygd`
});

/* ============================== NÆRING, INNOVASJON ============================== */
FIG.naeringer = () => F.utvikling(null, { serier: [["Primær", [[1946, 32], [1970, 13], [2020, 2]], "gronn"], ["Sekundær", [[1970, 31], [2020, 20]], "oransje"], ["Tertiær", [[1970, 56], [2020, 78]], "bla"]], enhet: "% av de sysselsatte" });
FIG.gronnBygd = () => F.kilde("I 1990 hadde hjørnesteinsbedriften 600 ansatte. Den ble lagt ned i 2009. I dag har industriparken 14 små bedrifter, og en av dem lager batteridrevne båter. Vi er færre enn før, men vi er ikke avhengige av én dør å gå inn gjennom.", { slag: "intervju", hvem: "Ordfører i en kystkommune", naar: "laget for oppgaven" });
FIG.verdikjede = () => F.flyt(["Fisk fanges eller vokser i merd", "Fisken slaktes og fileteres", "Varen pakkes og markedsføres", "Transport og salg", "Middag i et annet land"], { farger: ["bla", "turkis", "gronn", "oransje", "rosa"] });
FIG.pestel = () => F.tabell([["Idé: el-ferge", "Taler for", "Taler mot"], ["Miljø", "lavere utslipp", "batterier krever metaller"], ["Økonomi", "billig i drift", "dyr å kjøpe"], ["Teknologi", "norsk kunnskap", "krever lading på kaia"], ["Politikk", "krav til nye anbud", "støtten kan bli borte"]]);
samf({
  id: "sf11s-naering", navn: "Næringer og innovasjon", ikon: "💡", om: "Hva landet lever av, hvordan ny teknologi endrer det, og hvem omstillingen treffer.",
  forklar: () => [
    { t: "**Næringsgrunnlaget** er det folk lever av. **Primærnæringer** henter ressurser fra naturen, som jordbruk og fiske. **Sekundærnæringer** lager varer, som industri og bygg. **Tertiærnæringer** er tjenester, som skole, handel og helse.", f: spalter([["Primær", "gronn", ["Jordbruk, skogbruk, fiske"]], ["Sekundær", "oransje", ["Industri, bygg, kraft"]], ["Tertiær", "bla", ["Handel, helse, skole, IT"]]]) },
    { t: "**Store skifter:** I 1946 arbeidet rundt en tredel i primærnæringene. I 2020 var det rundt to prosent. Maskiner gjorde at færre kunne produsere mer mat enn før. De fleste arbeider nå med tjenester.", f: FIG.naeringer() },
    { t: "Norge lever i dag mye av **eksport**: olje og gass, fisk, metaller, kraft og tjenester. En **verdikjede** er alle leddene fra råvare til ferdig vare. Jo flere ledd som skjer her, desto mer verdi blir igjen her.", f: FIG.verdikjede() },
    { t: "**Innovasjon** er noe nytt som tas i bruk og skaper verdi. Det kan være et produkt, en tjeneste eller en ny måte å gjøre noe på. En **oppfinnelse** er en ny idé. Den blir først innovasjon når noen faktisk bruker den. En **gründer** starter ny virksomhet.", f: F.flyt(["Et problem eller et behov", "En idé", "Prøver og feil", "Noe som virker, og som folk vil bruke", "Bedriften vokser, eller ideen dør"], { farger: ["rod", "gul", "oransje", "gronn", "bla"] }) },
    { t: "**Drivkrefter for endring:** ny teknologi, klima, globalisering, politikk og hva folk vil kjøpe. Økonomen Joseph Schumpeter kalte det **kreativ ødeleggelse**: Nye løsninger skaper arbeid, samtidig som gamle bedrifter forsvinner. Gevinsten og tapet havner ofte på ulike steder.", f: FIG.pestel() },
    { t: "**Pass på:** Nytt er ikke alltid bedre, og grønt er ikke alltid grønt. Vurder alltid hvem som tjener på en ny teknologi, hvem som kan tape, hva den bruker av energi og råvarer, og hva som skjer når den er utslitt." }
  ],
  B: `1 # primærnæring # arbeid som henter ressurser direkte fra naturen # primærnæringer|primærnæringen
1 # sekundærnæring # industri, bygg og annen produksjon av varer # sekundærnæringer
1 # tertiærnæring # arbeid med tjenester, som skole, handel og helse # tertiærnæringer|tjenesteyting
1 # eksport # salg av varer og tjenester til utlandet # eksporten
2 # innovasjon # noe nytt som tas i bruk og skaper verdi # innovasjonen
2 # gründer # en person som starter ny virksomhet # entreprenør|gründeren
2 # verdikjede # alle leddene fra råvare til ferdig vare hos kunden # verdikjeden
2 # automatisering # at maskiner tar over oppgaver mennesker har gjort # automatiseringen
3 # hjørnesteinsbedrift # en bedrift som en stor del av et lokalsamfunn er avhengig av # hjørnesteinsbedriften
3 # omstilling # å gå over til nye måter å arbeide og tjene penger på # omstillingen
3 # produktivitet # hvor mye som blir laget per arbeidstime # produktiviteten
4 # kreativ ødeleggelse # at nye løsninger skaper arbeid mens gamle bedrifter forsvinner # =
4 # komparativt fortrinn # det et land er relativt best på å lage, sammenlignet med andre # komparative fortrinn
4 # ressursforbannelse # at rike naturressurser kan svekke resten av økonomien # =`,
  Q: `1 # Hvilket yrke hører til primærnæringene? # Fisker # Lærer|Snekker|Selger # Primærnæringer henter ressurser rett fra naturen.
1 # Hvilket yrke hører til tertiærnæringene? # Sykepleier # Bonde|Sveiser på et verft|Skogsarbeider # Tertiærnæringer yter tjenester. De fleste i Norge arbeider der.
1 # Hva er innovasjon? # Noe nytt som blir tatt i bruk # Noe gammelt som blir vedlikeholdt|En idé ingen har hørt om|En regel fra staten # En ny app, en ny måte å organisere hjemmetjenesten på, eller en ny motor kan alle være innovasjon.
1 # Hva er eksport? # Salg til andre land # Kjøp fra andre land ~ Det er import.|Reiser til andre land|Arbeid for staten # Norge eksporterer blant annet olje, gass, fisk og aluminium.
1 # Hva er en gründer? # En som starter ny virksomhet # En som eier et hus|En som er ansatt i kommunen|En som graver tunneler # Gründere tar risiko. Mange nye bedrifter lever bare noen få år.
1 # Hva er automatisering? # Maskiner gjør oppgaver mennesker har gjort # Mennesker lærer å arbeide raskere|Alle får egen bil på jobben|Bedriften flytter til et annet land # Selvbetjente kasser og melkeroboter er eksempler.
1 # Hvor arbeider de fleste i Norge i dag? # I tjenesteyrker # I jordbruket|I fiskeriene|I skogbruket # Nesten åtte av ti arbeidet i tertiærnæringene i 2020.
2 # Hvilken næring gikk mest tilbake fra 1946 til 2020? # Primærnæringene # Tertiærnæringene|Sekundærnæringene|Ingen av dem # Andelen falt fra rundt 32 prosent til rundt 2 prosent. # Hvilken linje går brattest nedover? # naeringer
2 # Hva kan forklare at færre arbeider i jordbruket, selv om vi fortsatt lager mat? # Maskiner gjør mer av arbeidet # Folk spiser mye mindre enn før|Dyrene er blitt færre og mindre|Jordbruk er blitt forbudt mange steder # Produktiviteten har økt kraftig. I tillegg importerer vi en god del mat. # # naeringer
2 # Hvor i verdikjeden skapes det ofte verdi uten at råvaren endres? # Når varen pakkes og markedsføres # Når fisken svømmer i havet|Når middagen er spist opp|Når fisken fanges # Merkevare, design og salg kan gi mer betalt for samme fisk. # Hvilket ledd handler om hvordan kunden ser på varen? # verdikjede
2 # Hva blir følgen hvis fisken sendes ut av landet før den er bearbeidet? # Arbeidsplasser havner andre steder # Fisken får høyere verdi i Norge|Færre får kjøpt fisk i utlandet|Verdikjeden blir borte # Bedriftene gjør det ofte fordi lønningene er lavere der. Noen vil derfor ha regler, andre er imot. # # verdikjede
2 # Hva var problemet med hjørnesteinsbedriften i intervjuet? # Hele bygda var avhengig av den # Den hadde for mange små avdelinger|Den lå for langt fra havet|Den ansatte bare folk utenfra # Da den ble lagt ned, rammet det nesten alle. Flere små bedrifter gjør kommunen mindre sårbar. # Hva mener ordføreren med «én dør»? # gronnBygd
2 # Hva er forskjellen på oppfinnelse og innovasjon? # Innovasjonen er tatt i bruk # Oppfinnelsen er alltid digital|Innovasjonen er alltid billig|Det er ingen forskjell # Mange gode oppfinnelser blir aldri brukt, fordi de er for dyre eller kommer til feil tid.
2 # Hva er produktivitet? # Hvor mye som lages per arbeidstime # Hvor mange timer man jobber i uken|Hvor mange ansatte en bedrift har|Hvor mye bedriften betaler i skatt # Høy produktivitet gjør det mulig å ha høy lønn og kortere arbeidstid.
3 # Hvilket argument i tabellen om el-ferger handler om at teknologien også har en miljøkostnad? # Batterier krever metaller # Dyr å kjøpe|Krever lading på kaia|Støtten kan bli borte # Gruver og batteriproduksjon har egne utslipp og inngrep. Derfor må man se på hele livsløpet. # Hvilken rad handler om miljø? # pestel
3 # Hva viser tabellen om hvorfor ny teknologi blir tatt i bruk? # Mange forhold må passe samtidig # Bare pris avgjør|Bare politikk avgjør|Teknologi blir brukt av seg selv # Krav i offentlige anbud har for eksempel gjort at mange norske ferger går på strøm. # # pestel
3 # Hva mente Schumpeter med «kreativ ødeleggelse»? # Nytt skapes, og noe gammelt går under # Kunst bør ødelegge gamle bygninger|Bedrifter bør ødelegge for hverandre|Staten bør stenge gamle fabrikker # Strømmetjenestene skapte nye jobber, men platebutikkene forsvant.
3 # Hvorfor kan en bygd med én stor bedrift være sårbar? # Mister den bedriften kunder, rammes alle # Små steder har ikke lov til å ha bedrifter|Bedriften må flytte hvert tiår|Alle tjener for godt # Butikken, skolen og idrettslaget lever også av at folk har arbeid.
3 # Hva er en fordel med at staten støtter forskning på ny teknologi? # Private satser ofte lite på det som er usikkert # Staten vet alltid hva som vil lykkes|Bedrifter har ikke lov til å forske|Forskning gir overskudd det første året # Innvendingen er at staten kan støtte feil prosjekter. Begge argumenter brukes i norsk næringspolitikk.
3 # Hvorfor kalles olje og gass ikke-fornybare ressurser? # De blir ikke dannet raskt nok til å erstattes # De kan ikke brukes mer enn én gang i året|De finnes bare i Norge|De er forbudt å fornye # Derfor diskuteres det hva Norge skal leve av etterpå, og hvor raskt overgangen bør gå.
3 # Hva betyr det at Norge har et komparativt fortrinn i kraftkrevende industri? # Landet har hatt god tilgang på vannkraft # Norge har de laveste lønningene|Norge har det beste været for industri|Norge har flest innbyggere # Vannkraft ga grunnlag for aluminium og gjødsel fra tidlig på 1900-tallet. Fossen var viktigere enn råvaren.
4 # En kommune kan få et stort datasenter. Hvilket spørsmål er viktigst for å vurdere verdien lokalt? # Hvor mange jobber det gir per brukt kraft # Hvor mange etasjer bygget får|Om eieren er kjent fra avisen|Hvor mange datamaskiner som er blå # Datasentre bruker mye strøm og areal, men gir ofte få arbeidsplasser. De kan likevel gi inntekter og teknologimiljø.
4 # Hva er «ressursforbannelsen»? # Rike ressurser kan svekke andre næringer # Ressurser som bringer ulykke når de selges|Å ha for få ressurser til å klare seg|Å måtte dele ressursene med nabolandet # Høye lønninger, sterk valuta og korrupsjon er vanlige forklaringer. Oljefondet er en av måtene Norge har forsøkt å unngå det på.
4 # Hvorfor kan klimapolitikk skape uenighet mellom regioner? # Noen steder lever av næringer som må endres # Klimaet er det samme overalt|Regioner bestemmer selv over været|Klimapolitikk gjelder bare i byene # En oljeby og en kommune med havvindindustri får ulike utfordringer. Derfor snakker mange om en «rettferdig omstilling».
4 # En ny app gjør det mulig å leie ut bilen sin til naboer. Hvilken type innovasjon er dette mest? # En ny forretningsmodell # Et nytt råstoff|En ny motor|En ny lov # Bilen er den samme, men måten den brukes og betales på, er ny.
4 # Hva er det beste argumentet mot å bygge landets økonomi på én råvare? # Prisen kan falle, og ressursen kan ta slutt # Én råvare er for lett å transportere|Andre land vil ikke kjøpe råvarer|Det gir for mange ulike yrker # Et variert næringsliv tåler kriser bedre.
5 # En robot kan overta halvparten av arbeidet i en fabrikk. Hvilken vurdering er mest helhetlig? # Se på lønnsomhet, ansatte og lokalsamfunn # Bare spørre hva roboten koster|Bare spørre om de ansatte liker den|Si nei, for all teknologi er skadelig # Uten investering kan fabrikken tape i konkurransen. Med den kan noen miste jobben. Tiltak som opplæring kan endre regnestykket.
5 # I 1970 trodde få at oppdrett av laks ville bli en av Norges største eksportnæringer. Hva kan vi lære av det? # Framtidens næringer er vanskelige å forutsi # Alle nye ideer blir store til slutt|Staten bør alltid velge hva folk skal satse på|Gamle næringer kommer alltid tilbake # Næringen har skapt store verdier og er samtidig omdiskutert på grunn av lakselus, rømming og bruk av fjordene.
5 # Hvordan kan en innovasjon i hjemmetjenesten bidra til den nordiske modellen? # Flere kan få hjelp av færre ansatte # Alle slipper å betale skatt|Eldre slipper å møte mennesker|Kommunen kan stenge alle sykehus # Digitale medisindispensere er et eksempel. Innvendingen er at teknologi kan gi mer ensomhet hvis den erstatter besøk.`,
  P: `1 # Jordbruk er en primærnæring. # Jordbruk er en tertiærnæring.
1 # De fleste i Norge arbeider med tjenester. # De fleste i Norge arbeider i jordbruket.
2 # En innovasjon må tas i bruk. # En idé på et papir er alltid en innovasjon.
2 # Færre bønder kan lage mer mat enn før. # Når færre arbeider i jordbruket, blir det alltid mindre mat.
3 # Ny teknologi kan både skape og fjerne arbeid. # Ny teknologi skaper alltid flere jobber på samme sted.
3 # En verdikjede kan gå gjennom flere land. # En verdikjede må ligge i ett land.
4 # Olje og gass er ikke-fornybare ressurser. # Olje og gass blir fornyet hvert år.
4 # Grønn teknologi kan også ha miljøkostnader. # Grønn teknologi har ingen følger for naturen.
5 # Et variert næringsliv er mindre sårbart. # Det tryggeste er å leve av én stor bedrift.`,
  R: `123 # Sett leddene i en verdikjede for møbler i rekkefølge. # Treet hogges|Sagbruket lager planker|Fabrikken lager stolen|Butikken selger stolen|Kunden bruker stolen # Primær, sekundær og tertiær næring er alle med i kjeden.
45 # Sett det som ble viktig i norsk økonomi, i rekkefølge fra først til sist. # Kraftkrevende industri ved fossene|Olje fra Nordsjøen|Lakseoppdrett som stor eksportnæring|Batteridrevne bilferger # Tidlig på 1900-tallet, fra 1970-tallet, fra 1980- og 1990-tallet og fra 2015.`,
  A: `23 # Koble bedriften til næringen. # gårdsbruk med sau = primærnæring|aluminiumsverk = sekundærnæring|frisørsalong = tertiærnæring
45 # Koble drivkraften til endringen den kan føre til. # ny teknologi = selvbetjente kasser|klimamål = avgift på utslipp|globalisering = produksjonen flyttes til et annet land|endret smak = flere plantebaserte produkter|flere eldre = større behov for velferdsteknologi`,
  Y: `1 # Fiske er en [primærnæring|sekundærnæring|tertiærnæring]. Å selge fisken i butikk er en [tertiærnæring|primærnæring|sekundærnæring]. # Industrien ligger mellom dem i kjeden.
2 # En ny idé er en [oppfinnelse|eksport|omstilling]. Når den tas i bruk og skaper verdi, blir den en [innovasjon|import|næring]. # Mange ideer kommer aldri så langt.
34 # Når nye løsninger tar over for gamle, kalles det [kreativ ødeleggelse|ressursforbannelse|eksport]. Å gå over til nytt arbeid kalles [omstilling|import|automatisering]. # Det første begrepet kommer fra Schumpeter.
5 # Et land med store naturressurser kan bli så avhengig av dem at andre næringer [svekkes|styrkes|starter]. Det kalles [ressursforbannelsen|handlingsregelen|frontfaget]. # Et fond kan dempe virkningen.`,
  M: `23 # Trykk på setningen som viser at oppfinnelsen er blitt en innovasjon. # Hun tegnet en ny type vannpumpe.|Den første modellen lekket.|*I dag brukes pumpen på 300 gårder.|Hun fikk ideen på bussen. # Først når noe blir brukt, har det skapt verdi.
45 # Trykk på de to setningene som viser hvem som kan tape på omstillingen. # Den nye fabrikken får støtte fra staten.|*Kursene holdes i byen, tre timer unna verkstedet som blir lagt ned.|Utslippene går ned med 30 prosent.|*Mange av de ansatte er over 55 år og eier hus som er vanskelige å selge.|Åpningen skjer til høsten. # Gevinsten kan være stor for landet, men tapet samler seg ofte på få steder og hos få personer.`,
  S: [
    { g: "123", sp: "Primær-, sekundær- eller tertiærnæring?", sp1: "Hvilken næring?", k: ["Primær", "Sekundær", "Tertiær"], hint: "Hentes noe fra naturen, lages en vare eller ytes en tjeneste?", t: `0 # Melkebonde # Jordbruk
0 # Reindrift # Bruker beitet i naturen
0 # Fiskebåt # Fiske
0 # Skogsdrift # Skogbruk
1 # Skipsverft # Lager varer
1 # Bakeri som lager brød til butikker # Produksjon
1 # Bygging av hus # Produksjon
1 # Papirfabrikk # Industri
2 # Tannlege # Tjeneste
2 # Hotell # Tjeneste
2 # Politi # Tjeneste
2 # Spillstudio # Tjeneste og IT` },
    { g: "345", sp: "Hvilken drivkraft ligger bak endringen?", k: ["Teknologi", "Politikk", "Marked"], hint: "Skyldes endringen en ny oppfinnelse, et vedtak eller hva folk vil kjøpe?", t: `0 # Roboter pakker varer på lageret # Ny teknologi
0 # Et program oversetter tekster på et sekund # Ny teknologi
0 # Sensorer sier når jordet trenger vann # Ny teknologi
1 # Nye ferger må være uten utslipp for å vinne anbudet # Krav fra myndighetene
1 # Staten innfører avgift på utslipp # Et vedtak
1 # Kommunen regulerer et område til industri # Et vedtak
2 # Kunder vil heller ha brukte møbler # Endret etterspørsel
2 # Prisen på aluminium faller i verden # Endret pris
2 # Turister vil oppleve nordlys # Ny etterspørsel` }
  ],
  rask: `Fiske og jordbruk # primær # sekundær|tertiær|digital
Industri og bygg # sekundær # primær|tertiær|privat
Skole og handel # tertiær # primær|sekundær|lokal
Selge til utlandet # eksport # import|toll|bistand
Kjøpe fra utlandet # import # eksport|avgift|lån
Nytt som blir brukt # innovasjon # tradisjon|import|råvare
Starter bedrift # gründer # megler|tillitsvalgt|ordfører
Alle ledd til kunden # verdikjede # råvare|tariff|toll
Maskiner tar over # automatisering # import|eksport|gjenbruk
Verdi per time # produktivitet # eksport|skatt|inflasjon
Hele bygda lever av den # hjørnestein # gründer|import|fagforening`
});

/* ============================== STYRESETT OG MEDBORGERSKAP ============================== */
FIG.makt3 = () => spalter([["Lovgivende", "bla", ["**Stortinget**", "Vedtar lover og budsjett", "Kontrollerer regjeringen"]], ["Utøvende", "gronn", ["**Regjeringen**", "Foreslår og gjennomfører"]], ["Dømmende", "oransje", ["**Domstolene**", "Dømmer etter loven"]]]);
FIG.valg = () => F.soyler([["Parti A", 45, "bla"], ["Parti B", 30, "oransje"], ["Parti C", 22, "gronn"], ["Parti D", 3, "lilla"]], { enhet: "% av stemmene i et tenkt valg" });
FIG.nivaer = () => F.tabell([["Nivå", "Velges til", "Ansvar for eksempel"], ["Stat", "Stortinget", "sykehus, forsvar, lover"], ["Fylke", "fylkestinget", "videregående skole"], ["Kommune", "kommunestyret", "barnehage, grunnskole"], ["Samepolitikk", "Sametinget", "samisk språk og kultur"]]);
FIG.sak = () => F.flyt(["Regjeringen lager et lovforslag", "Komité på Stortinget behandler det", "Stortinget debatterer og vedtar", "Ny behandling i Stortinget", "Kongen i statsråd sanksjonerer", "Loven trer i kraft"], { farger: ["gronn", "turkis", "bla", "bla", "lilla", "oransje"] });
samf({
  id: "sf11s-styresett", navn: "Demokrati og medborgerskap", ikon: "🗳️", om: "Det norske styresettet, valg og måtene du kan påvirke på.",
  forklar: () => [
    { t: "**Demokrati** betyr folkestyre. I Norge er det **indirekte** (representativt): Vi velger folk som tar avgjørelser for oss. Men demokrati er mer enn valg. Det krever også frie medier, uavhengige domstoler, vern av mindretallet og et maktskifte uten vold.", f: spalter([["Valgene", "bla", ["Frie, hemmelige, jevnlige"]], ["Friheten", "gronn", ["Ytring, møter, organisering"]], ["Rettsstaten", "oransje", ["Loven gjelder også makthaverne"]]]) },
    { t: "Makten er **tredelt**, slik at ingen får for mye. Prinsippet kalles **maktfordeling** og knyttes særlig til Montesquieu, en fransk filosof på 1700-tallet.", f: FIG.makt3() },
    { t: "**Stortinget** har 169 representanter, valgt for fire år fra 19 valgdistrikter. Norge har **forholdstallsvalg**: Partiene får plasser omtrent etter hvor mange stemmer de får. Partier med minst 4 prosent på landsbasis kan få utjevningsmandater. Du har stemmerett ved stortingsvalg det året du fyller 18.", f: FIG.valg() },
    { t: "**Parlamentarisme** betyr at regjeringen må ha støtte i, eller i det minste bli tålt av, Stortinget. Vedtar flertallet **mistillit**, må regjeringen gå av. En regjering uten flertall bak seg kalles en mindretallsregjering, og det er vanlig i Norge. Figuren viser hvordan de to arbeider sammen om en ny lov.", f: FIG.sak() },
    { t: "**Medborgerskap** er å delta i samfunnet og ta ansvar for fellesskapet. Du trenger ikke stemmerett: Du kan starte et **innbyggerforslag**, sitte i ungdomsråd, demonstrere, skrive i avisen, streike med en organisasjon eller klage på et vedtak.", f: FIG.nivaer() },
    { t: "**Pass på:** Kongen har liten politisk makt i dag, selv om Grunnloven sier at «den utøvende makt er hos Kongen». I praksis er det regjeringen. Og «flertallet bestemmer» er ikke hele sannheten: Flertallet kan ikke ta fra noen menneskerettighetene." }
  ],
  B: `1 # demokrati # et styresett der folket har makten # demokratiet|folkestyre
1 # stemmerett # retten til å delta i valg # stemmeretten
1 # medborgerskap # å delta i samfunnet og ta medansvar for fellesskapet # medborgerskapet
2 # representativt demokrati # at folket velger noen til å ta avgjørelser for seg # indirekte demokrati
2 # direkte demokrati # at folket selv stemmer over enkeltsaker # =
2 # maktfordeling # at makten er delt mellom lovgivende, utøvende og dømmende organer # maktfordelingsprinsippet
2 # rettsstat # en stat der loven gjelder også for dem som styrer # rettsstaten
2 # folkeavstemning # at velgerne stemmer over én bestemt sak # folkeavstemningen
3 # parlamentarisme # at regjeringen må ha støtte i eller bli tålt av nasjonalforsamlingen # parlamentarismen
3 # mistillit # et vedtak om at regjeringen eller en statsråd må gå av # mistillitsforslag|mistillitsvotum
3 # sperregrense # andelen stemmer et parti må ha for å få bestemte plasser # sperregrensen
3 # innbyggerforslag # et forslag folk i kommunen kan kreve at politikerne behandler # =
4 # konstitusjonelt monarki # en stat med konge der makten er begrenset av grunnloven # =
4 # sivil ulydighet # å bryte en lov åpent og fredelig for en politisk sak # =`,
  Q: `1 # Hva betyr demokrati? # Folkestyre # Fred mellom land|Styre av de rikeste|Styre av en konge # Ordet kommer fra gresk: «demos» betyr folk, og «kratos» betyr styre eller makt.
1 # Hvem vedtar lovene i Norge? # Stortinget # Kongen|Politiet|Høyesterett # Stortinget er den lovgivende makten.
1 # Når kan du stemme ved stortingsvalg første gang? # Det året du fyller 18 # Dagen du fyller 16|Når du har bodd alene i ett år|Når du har fullført skolen # Du trenger ikke ha fylt år før valgdagen.
1 # Hvor mange representanter har Stortinget? # 169 # 39|100|435 # De velges for fire år om gangen. Stortinget kan ikke oppløses og det kan ikke holdes nyvalg utenom.
1 # Hvorfor er valg hemmelige? # Så ingen kan presse deg # Så ingen vet hvem som vant|Så det går raskere å telle|Så partiene ikke blir uvenner # Stemmeseddelen legges i urnen uten navn.
1 # Hvordan kan en 16-åring påvirke politikken? # Sitte i ungdomsrådet # Stille til valg på Stortinget nå|Dømme i Høyesterett|Sanksjonere lover # Alle kommuner og fylker skal ha ungdomsråd eller en annen ordning der unge kan medvirke.
1 # Hva er en folkeavstemning? # Velgerne stemmer over én sak # Folk teller hvor mange de er|Partiene velger nye ledere|Stortinget stemmer over budsjettet # I Norge er folkeavstemninger rådgivende. Kjente eksempler er avstemningene om EF i 1972 og EU i 1994.
2 # Hvilke to partier kan sammen få flertall i det tenkte valget? # A og B # C og D|B og D|A og D # 45 og 30 er 75 prosent av stemmene. De andre parene får under halvparten. # Hvilke to søyler er til sammen over 50? # valg
2 # Hva kan Parti D ikke regne med i et valg etter norske regler? # Utjevningsmandater # Å få stemmer fra velgere|Å stille lister i flere distrikter|Å delta i valgkampen # Partiet er under sperregrensen på 4 prosent. Det kan likevel få et distriktsmandat hvis det står sterkt ett sted. # Hvor går sperregrensen? # valg
2 # Hva er regjeringens rolle i maktfordelingen? # Å gjennomføre det som er vedtatt # Å dømme i straffesaker|Å skrive avisene|Å kontrollere domstolene # Den er den utøvende makten. I praksis foreslår den også de fleste lovene.
2 # Du vil klage på busstilbudet til den videregående skolen. Hvilket nivå er riktig? # Fylkeskommunen # Kommunen|Stortinget|Sametinget # Fylkeskommunen har ansvar for videregående skole og det meste av kollektivtrafikken. # Hvem har ansvaret for videregående skole? # nivaer
2 # Hvor mange underskrifter er alltid nok til et innbyggerforslag i en kommune? # 300 # 30|3 000|30 000 # To prosent av innbyggerne er også nok. Kommunestyret må ta stilling til forslaget innen seks måneder.
2 # Hvorfor behandler Stortinget lovforslag to ganger? # For å rette feil og tenke seg om # For at kongen skal rekke å lese det|For at saken skal ta minst ett år|For at begge kjønn skal få stemme # Er det uenighet mellom behandlingene, kan det bli en tredje. # # sak
2 # Hva heter det når kongen skriver under på en lov i statsråd? # Sanksjon # Mistillit|Veto|Interpellasjon # I praksis er det en formalitet i dag. Statsministeren skriver også under.
2 # Hva skjer hvis Stortinget vedtar mistillit mot regjeringen? # Regjeringen må gå av # Stortinget må gå av|Det blir nyvalg|Kongen avgjør om den kan fortsette # I mange andre land kan det i stedet skrives ut nyvalg. Det kan det ikke i Norge.
3 # Hvorfor er mindretallsregjeringer vanlige i Norge? # Mange partier gjør flertall vanskelig # Flertallsregjeringer er forbudt|Kongen velger det minste partiet|Velgerne stemmer på regjeringen direkte # Slike regjeringer må finne støtte fra sak til sak. Det gir Stortinget mer makt.
3 # Hva er en fordel med forholdstallsvalg? # Flere syn blir representert # Det blir alltid ett parti med flertall|Velgerne slipper å velge parti|Det krever ingen opptelling # Ulempen er at det kan bli vanskeligere å danne en stabil regjering.
3 # Hvorfor holdes domstolene uavhengige av regjeringen? # Også staten skal kunne tape en sak # Dommere kan ikke lese lover|Regjeringen har ikke tid til å dømme|Domstolene er private selskaper # Dommere kan ikke instrueres av politikere. Fosen-saken er et eksempel der staten fikk et vedtak kjent ugyldig.
3 # Hva er forskjellen på medborgerskap og statsborgerskap? # Det ene er deltakelse, det andre er juridisk # Det ene gjelder voksne, det andre barn|Det ene gjelder Norge, det andre EU|Det er to ord for samme pass # Man kan være en aktiv medborger uten norsk pass, for eksempel i et borettslag eller en organisasjon.
3 # Hvorfor kreves det mer enn vanlig flertall for å endre Grunnloven? # Viktige rettigheter skal ikke endres i hast # Grunnloven er skrevet for hånd|Stortinget har for få møter i året|Bare kongen kan endre den # Forslaget må fremmes i én periode og vedtas med to tredels flertall etter neste valg. Da får velgerne si sitt imellom.
3 # Hva er et argument FOR flere folkeavstemninger? # Velgerne får direkte innflytelse # Politikerne slipper å ha ansvar for noe|Alle spørsmål kan besvares med ja|Mindretall blir alltid bedre vernet # Argumenter mot er at kompliserte saker blir for enkle, og at de som stemmer, ikke alltid er et tverrsnitt.
3 # Hvorfor er det et problem for demokratiet når noen grupper stemmer mye sjeldnere enn andre? # Politikken kan bli preget av dem som stemmer # Valget blir ugyldig etter Grunnloven|Stortinget får færre representanter|Da må valget holdes på nytt # Unge, folk med lav inntekt og innvandrere stemmer i snitt sjeldnere. Partiene kan da legge mindre vekt på sakene deres.
4 # Demonstranter lenker seg fast på et anleggsområde og blir bortvist med bot. De vet at det er ulovlig. Hva kalles det? # Sivil ulydighet # Direkte demokrati|Terror|Parlamentarisme # Kjennetegn er at handlingen er åpen og fredelig, og at de godtar straffen. Om det er riktig, er folk uenige om.
4 # Hvilket argument brukes MOT sivil ulydighet i et demokrati? # Alle må følge vedtak som er lovlig fattet # Demonstrasjoner er forbudt i Norge|Lover kan aldri endres etterpå|Politiet er alltid uenig med demonstrantene # Tilhengerne viser til historien: Kvinnesak, borgerrettigheter og Alta-saken brukte slike metoder.
4 # Hva er flertallstyranni? # At flertallet setter mindretallets rettigheter til side # At ett parti får over halvparten av stemmene|At mange mennesker møter til en demonstrasjon|At mindretallet nekter å stemme # Derfor har demokratier grunnlover, domstoler og menneskerettigheter som også binder flertallet.
4 # Hvordan skiller deltakerdemokrati seg fra konkurransedemokrati? # Det legger vekt på deltakelse mellom valgene # Det tillater bare ett parti|Det har valg hvert år|Det finnes bare i sportslag # Konkurransemodellen ser på demokrati som valg mellom eliter. Deltakermodellen vil ha folk med i flere avgjørelser.
4 # Hvorfor trenger et demokrati frie medier? # Velgerne må få vite hva makthaverne gjør # Politikere trenger noen til å skrive talene sine|Stortinget eier avisene|Medier skal bestemme hvem som vinner # Mediene kalles gjerne den fjerde statsmakten.
5 # En kommune spør ungdomsrådet om råd, men følger det aldri. Hva er den mest treffende kritikken? # Medvirkningen er ikke reell # Ungdomsråd er ulovlige|Kommunen skulle ha valgt et eldreråd|Ungdommer har ikke meninger om kommunen # Rådet er rådgivende, så kommunen kan gå imot. Men uten å bli tatt på alvor mister deltakelsen mening.
5 # I et land er det valg hvert fjerde år, men opposisjonen fengsles og avisene er stengt. Hva er mest presist? # Landet har valg, men er ikke et fullt demokrati # Landet er et demokrati siden det holder valg|Landet er et direkte demokrati|Landet er en rettsstat med få partier # Statsvitere snakker om valgautokrati eller hybridregimer. Valg er nødvendig, men ikke nok.
5 # Hvilket tiltak kan både øke valgdeltakelsen og være omstridt? # Å innføre stemmeplikt # Å gi bedre informasjon om valglokaler|Å la valglokalene være åpne lenger|Å oversette informasjon til flere språk # Noen land, som Australia og Belgia, har stemmeplikt. Tilhengerne sier at det gir et bedre tverrsnitt. Motstanderne sier at retten også omfatter å la være.`,
  P: `1 # Stortinget er folkevalgt. # Stortinget er utnevnt av kongen.
1 # Du kan påvirke uten å ha stemmerett. # Bare de som kan stemme, kan påvirke.
2 # 19 av de 169 plassene på Stortinget er utjevningsmandater. # Alle plassene på Stortinget er utjevningsmandater.
2 # Domstolene er uavhengige av regjeringen. # Statsministeren bestemmer hvordan dommere skal dømme.
3 # Regjeringen må gå av hvis Stortinget vedtar mistillit. # Regjeringen kan sitte uansett hva Stortinget vedtar.
3 # Flertallet kan ikke fjerne menneskerettighetene med et vanlig vedtak. # I et demokrati kan flertallet bestemme absolutt alt.
4 # Valg alene gjør ikke et land til et demokrati. # Alle land som holder valg, er demokratier.
4 # Norge er et konstitusjonelt monarki. # Norge er en republikk med en valgt konge.
5 # Demokratier kan bygges ned steg for steg. # Et demokrati kan aldri bli til noe annet.`,
  R: `123 # Slik blir en lov vanligvis til. Sett det i rekkefølge. # Regjeringen legger fram et forslag|En komité på Stortinget arbeider med saken|Stortinget debatterer og stemmer|Loven sanksjoneres i statsråd|Loven trer i kraft # Før forslaget kommer, har det ofte vært ute på høring, der alle kan si hva de mener.
45 # Sett endringene i stemmeretten i Norge i rekkefølge, den eldste først. # Embetsmenn, bønder og borgere over 25 år får stemme|Alle menn med få unntak får stemme|Alle kvinner får stemme på samme vilkår som menn|Aldersgrensen blir 18 år # 1814, 1898, 1913 og 1978.`,
  A: `23 # Koble organet til oppgaven. # Stortinget = vedta statsbudsjettet|regjeringen = gjennomføre vedtak|Høyesterett = dømme i siste instans|kommunestyret = bestemme over grunnskolene|ungdomsrådet = gi råd på vegne av de unge
45 # Koble påvirkningen til hvor den virker best. # innbyggerforslag = en sak i kommunestyret|høringssvar = et lovforslag på vei til Stortinget|søksmål = et vedtak som kan være ulovlig|klage = et vedtak i din egen sak|underskriftskampanje = å vise at mange er enige`,
  Y: `1 # Folket velger representanter til [Stortinget|Høyesterett|regjeringen] hvert [fjerde|andre|tiende] år. # Regjeringen velges ikke direkte av folket.
2 # Den lovgivende makten er [Stortinget|domstolene|regjeringen]. Den dømmende makten er [domstolene|Stortinget|kongen]. # Regjeringen er den utøvende makten.
34 # At regjeringen må bli tålt av Stortinget, kalles [parlamentarisme|monarki|maktfordeling]. Partier trenger [4|10|2] prosent for å få utjevningsmandater. # Parlamentarismen regnes gjerne fra 1884 i Norge.
5 # Når flertallet krenker mindretallet, kalles det [flertallstyranni|parlamentarisme|konsensus]. [Grunnloven|Valgkampen|Statsbudsjettet] skal hindre det. # Domstolene kan sette til side lover som strider mot den.`,
  M: `23 # Trykk på setningen som handler om den dømmende makten. # Statsråden la fram en ny plan.|Komiteen ba om flere opplysninger.|*Høyesterett kom til at vedtaket var ugyldig.|Partiene debatterte til langt på natt. # Domstolene kan prøve om statens vedtak er lovlige.
45 # Trykk på de to setningene som er varseltegn for et demokrati. # Opposisjonen vant tre nye plasser.|*Regjeringen har byttet ut dommerne som gikk imot den.|Valgdeltakelsen var 77 prosent.|*Den største avisen mistet lisensen etter en kritisk sak.|Statsministeren tapte en avstemning. # Uavhengige domstoler og frie medier er ofte det første som svekkes. Å tape en avstemning er helt normalt.`,
  S: [
    { g: "123", sp: "Hvem har denne oppgaven?", k: ["Stortinget", "Regjeringen", "Domstolene"], hint: "Handler det om å vedta, å gjennomføre eller å dømme?", t: `0 # Vedta en ny straffelov # Lovgivende makt
0 # Bestemme statsbudsjettet # Bevilgende makt
0 # Stille spørsmål til statsråder i spørretimen # Kontroll av regjeringen
0 # Endre Grunnloven # Med to tredels flertall
1 # Lede departementene # Utøvende makt
1 # Legge fram forslag til budsjett # Regjeringen foreslår, Stortinget vedtar
1 # Forhandle med andre land til daglig # Utenrikspolitikken styres av regjeringen
1 # Gi forskrifter med hjemmel i loven # Utøvende makt
2 # Avgjøre om noen er skyldig # Dømmende makt
2 # Avgjøre om et vedtak er i strid med loven # Dømmende makt
2 # Behandle en anke # Dømmende makt` },
    { g: "345", sp: "Er dette direkte eller indirekte demokrati?", sp1: "Direkte eller indirekte?", k: ["Direkte", "Indirekte"], hint: "Bestemmer folk selv i saken, eller velger de noen til å gjøre det?", t: `0 # Folkeavstemningen om EU i 1994 # Folk stemte over selve saken
0 # Alle i borettslaget stemmer over ny lekeplass # Alle avgjør saken
0 # Et allmøte på skolen stemmer over tema for åpen dag # Alle avgjør saken
0 # I noen sveitsiske kantoner møtes velgerne og stemmer over lover # Folk vedtar selv
1 # Elevene velger et elevråd # Rådet avgjør for dem
1 # Stortingsvalg # Representanter tar avgjørelsene
1 # Kommunestyret stemmer over skolebudsjettet # Valgte personer avgjør
1 # Medlemmene velger et styre i idrettslaget # Styret avgjør for dem` }
  ],
  rask: `Vedtar lover # Stortinget # regjeringen|domstolene|politiet
Gjennomfører vedtak # regjeringen # Stortinget|Høyesterett|mediene
Dømmer # domstolene # Stortinget|regjeringen|kommunen
Antall på Stortinget # 169 # 39|100|435
Sperregrensen # 4 % # 2 %|5 %|10 %
År mellom stortingsvalg # 4 # 2|5|6
Regjeringen må gå av # mistillit # sanksjon|høring|anke
Folket stemmer over sak # direkte # indirekte|parlamentarisk|dømmende
Nok navn i en kommune # 300 # 30|3 000|10 000
Tredelt makt # Montesquieu # Marx|Smith|Goffman
Åpent, fredelig lovbrudd # ulydighet # terror|streik|valg`
});

/* ============================== POLITISKE SYSTEMER I ULIKE LAND ============================== */
FIG.mandat = () => F.tabell([["Tenkt land", "Stemmer", "Flertallsvalg", "Forholdstall"], ["Parti A", "42 %", "61 av 100", "42 av 100"], ["Parti B", "38 %", "36 av 100", "38 av 100"], ["Parti C", "20 %", "3 av 100", "20 av 100"]]);
FIG.systemer = () => F.tabell([["Land", "Statsform", "Regjeringen avhenger av"], ["Norge", "monarki", "Stortinget"], ["Tyskland", "forbundsrepublikk", "parlamentet"], ["USA", "forbundsrepublikk", "presidentvalget"], ["Frankrike", "republikk", "president og parlament"]]);
FIG.skala = () => F.svg(350, 110, `<rect x="16" y="44" width="106" height="20" rx="6" fill="${FARGE.gronn}" fill-opacity=".6"/><rect x="122" y="44" width="106" height="20" fill="${FARGE.gul}" fill-opacity=".7"/><rect x="228" y="44" width="106" height="20" rx="6" fill="${FARGE.rod}" fill-opacity=".55"/>` + F.tx(69, 32, "Demokrati", { s: 14 }) + F.tx(175, 32, "Mellomform", { s: 14 }) + F.tx(281, 32, "Autokrati", { s: 14 }) + F.tx(69, 86, "frie valg", { s: 13, v: 600 }) + F.tx(175, 86, "skjeve valg", { s: 13, v: 600 }) + F.tx(281, 86, "ingen ekte valg", { s: 13, v: 600 }));
FIG.landX = () => F.kilde("I landet er det valg hvert femte år. Presidenten har vunnet de seks siste med over 85 prosent. TV-kanalene eies av familien til presidenten. En kjent kritiker ble dømt for «falske nyheter» to uker før valget.", { slag: "nett", hvem: "Reiseguide om et tenkt land", naar: "laget for oppgaven" });
samf({
  id: "sf11s-land", navn: "Sammenligne politiske systemer", ikon: "🌍", om: "Parlamentarisme, presidentstyre, valgordninger og autoritære stater.",
  forklar: () => [
    { t: "Når vi **sammenligner** politiske systemer, bruker vi de samme spørsmålene for hvert land: Hvem har makten? Hvordan får de den? Hvem kontrollerer dem? Hvordan kan de miste den?", f: F.flyt(["Hvem styrer?", "Hvordan kom de til makten?", "Hvem kontrollerer dem?", "Kan de byttes ut fredelig?"], { farger: ["bla", "turkis", "oransje", "gronn"] }) },
    { t: "**Statsform** sier hvem som er statsoverhode: en konge (**monarki**) eller en president (**republikk**). Det sier lite om hvor demokratisk landet er. Norge er et demokratisk monarki, og flere republikker er diktaturer.", f: FIG.systemer() },
    { t: "I et **parlamentarisk** system springer regjeringen ut av parlamentet og kan felles av det. I et **presidentstyre**, som i USA, velges presidenten for seg og kan ikke felles på grunn av politisk uenighet. Kongressen og presidenten kan derfor blokkere hverandre.", f: spalter([["Parlamentarisme", "bla", ["Norge, Tyskland, Storbritannia", "Regjeringen må ha støtte"]], ["Presidentstyre", "oransje", ["USA, Brasil, Mexico", "Fast periode"]], ["Blanding", "lilla", ["Frankrike", "President og statsminister"]]]) },
    { t: "**Valgordningen** former partiene. Med **flertallsvalg i enkeltkretser**, som i Storbritannia, vinner bare den største i hver krets. Det gir ofte få, store partier. Med **forholdstallsvalg**, som i Norden, får også små partier plass.", f: FIG.mandat() },
    { t: "**Autokrati** er styre uten reell folkelig kontroll. Det kan være ettpartistat, militærstyre eller enevelde. Mange autokratier holder valg for å se lovlige ut. Organisasjonen Freedom House regnet at rundt én av fem mennesker levde i et fritt land i 2025.", f: FIG.skala() },
    { t: "**Pass på:** Land plasseres ikke i to bokser. Demokrati er en skala, og land beveger seg begge veier. Vær også forsiktig med å bruke Norge som fasit: Alle systemer har svakheter, og historie og størrelse betyr mye." }
  ],
  B: `1 # republikk # en stat uten konge, der statsoverhodet vanligvis er en president # republikken
1 # monarki # en stat med konge eller dronning som statsoverhode # monarkiet
1 # diktatur # et styre der én person eller gruppe har all makt # diktaturet
2 # presidentstyre # et system der en president velges for seg og leder regjeringen # =
2 # ettpartistat # en stat der bare ett parti får styre # ettpartistaten
2 # opposisjon # partier og grupper som er uenige med dem som styrer # opposisjonen
2 # autokrati # et styre uten reell kontroll fra folket # autokratiet
3 # føderasjon # en forbundsstat der delstatene styrer mye selv # forbundsstat
3 # forholdstallsvalg # et valg der partiene får plasser etter andelen stemmer # =
3 # flertallsvalg # et valg der bare den med flest stemmer i kretsen vinner # =
4 # hybridregime # et styre med både demokratiske og autoritære trekk # =
4 # veto # retten til å stanse et vedtak # vetorett
4 # teokrati # et styre der religiøse ledere har den øverste makten # teokratiet`,
  Q: `1 # Hva er en republikk? # En stat uten monark # En stat uten lover|En stat med bare ett parti|En stat med dronning # Statsoverhodet er vanligvis en president. En republikk kan være både demokratisk og udemokratisk.
1 # Hvilket land er et monarki? # Danmark # Finland|Island|Tyskland # De nordiske monarkiene er Norge, Sverige og Danmark. Finland og Island er republikker.
1 # Hva kjennetegner et diktatur? # Makthaverne kan ikke byttes ut i frie valg # Landet har alltid en konge|Landet har ingen lover|Alle partier får stille til valg # Diktaturer har ofte lover og valg, men de er ikke til å stole på.
1 # Hva heter lederen av regjeringen i Norge? # Statsministeren # Presidenten|Kansleren|Stortingspresidenten # Stortingspresidenten leder møtene på Stortinget.
1 # Hva er opposisjonen? # De som er uenige med dem som styrer # De som vant valget|De som teller stemmene|De som ikke stemmer # I et demokrati kan opposisjonen vinne neste valg.
1 # Hva heter nasjonalforsamlingen i USA? # Kongressen # Riksdagen|Forbundsdagen|Underhuset # Den består av Senatet og Representantenes hus.
1 # Hva er en ettpartistat? # Bare ett parti har lov til å styre # Ett parti vant det siste valget|Landet har en konge|Alle er enige om alt # Kina, Nord-Korea og Vietnam er ettpartistater.
2 # Hvilket land i tabellen har en regjering som ikke avhenger av støtte i parlamentet? # USA # Norge|Tyskland|Frankrike # Presidenten er valgt for en fast periode på fire år og velger ministrene sine, som må godkjennes av Senatet. # Se på den siste kolonnen. # systemer
2 # Hva har Norge og Tyskland til felles, ifølge tabellen? # Regjeringen avhenger av parlamentet # Begge er monarkier|Begge har president med stor makt|Begge er forbundsstater # Statsformen er ulik, men begge land er parlamentariske. # # systemer
2 # Hvilken valgordning passer best til tallene i kolonnen «Flertallsvalg»? # Én vinner i hver valgkrets # Plasser etter prosent av stemmene|Loddtrekning mellom partiene|Kongen fordeler plassene # Parti A vant i 61 kretser med bare 42 prosent av stemmene totalt. # Hvorfor får C så få plasser? # mandat
2 # Hvilket parti taper mest på flertallsvalg i eksempelet? # Parti C # Parti A|Parti B|Ingen av dem # 20 prosent av stemmene ga bare 3 av 100 plasser, fordi velgerne er spredt utover landet. # Sammenlign prosent og plasser for hvert parti. # mandat
2 # Hvilket trekk i teksten tyder på at valgene ikke er frie? # En kritiker ble dømt rett før valget # Valget holdes hvert femte år|Landet har en president|Landet har TV-kanaler # Når motstandere fengsles og mediene eies av makthaverne, er konkurransen ikke reell. # Hva skjedde to uker før valget? # landX
2 # Hvor på skalaen hører landet i reiseguiden trolig hjemme? # Nær autokrati # Et fullt demokrati|Et direkte demokrati|Et parlamentarisk monarki # Det finnes valg på papiret, men de fungerer ikke som kontroll med makten. # # landX
2 # Hva er en forbundsstat? # Delstatene bestemmer mye selv # Landet er medlem av et forbund|Alle lover vedtas i hovedstaden|Landet har to konger # Tyskland, USA, Canada og India er eksempler. Norge er en enhetsstat.
3 # Hvorfor er det ofte to store partier i land med flertallsvalg i enkeltkretser? # Stemmer til små partier gir sjelden plasser # Loven sier at bare to partier er lov|Velgerne har bare to meninger|Små partier får ikke betale for reklame # Mange stemmer derfor taktisk på et av de store. Mønsteret kalles Duvergers lov.
3 # Hva er en fordel med flertallsvalg i enkeltkretser? # Velgerne har én lokal representant # Alle partier får like mange plasser|Alle stemmer teller like mye for resultatet|Regjeringen blir alltid enig med opposisjonen # Tilhengere peker også på at det ofte gir klare flertall. Kritikere peker på at mange stemmer ikke får betydning.
3 # Hva skjer når president og kongress i USA er fra hvert sitt parti? # Det kan bli vanskelig å få vedtatt lover # Presidenten må gå av|Kongressen blir oppløst|Domstolen overtar styret # Maktfordelingen er strengere enn i Norge. Uenighet om budsjettet har noen ganger stengt deler av staten.
3 # Hvorfor kan en president vinne i USA uten å få flest stemmer i landet? # Delstatenes valgmenn avgjør # Stemmene telles ikke i noen delstater|Kongressen velger alltid presidenten|Vinneren trekkes ut ved loddtrekning # Det er 538 valgmenn. I de fleste delstater får vinneren alle valgmennene derfra.
3 # Hvorfor holder autoritære stater valg? # For å se lovlige ut # Fordi de vil bytte leder ofte|Fordi folket ikke bryr seg|Fordi valg er gratis # Valg kan også avsløre hvem som er misfornøyd. Uten reell konkurranse gir de likevel ikke folket kontroll.
3 # Hva er det viktigste kjennetegnet på et teokrati? # Religiøse ledere har øverste makt # Befolkningen er religiøs|Kongen er medlem av en kirke|Landet har mange helligdager # Iran fikk etter revolusjonen i 1979 både valgte organer og en øverste religiøs leder med større makt.
3 # Hvorfor er det nyttig å se på uavhengige domstoler når man sammenligner land? # De viser om makthaverne må følge loven # De viser hvor mange lover landet har|De viser hvor rikt landet er|De viser hvor strenge straffene er # Når regjeringen aldri taper i retten, er det grunn til å spørre om domstolene er frie.
4 # Et land har frie valg og høy valgdeltakelse, men domstolene styres av regjeringen. Hva svekkes mest? # Rettsstaten # Statsformen|Monarkiet|Valgkampen # Uten uavhengige domstoler kan regjeringen bryte loven uten at noen stanser den.
4 # Hvordan kan et demokrati bli svekket uten et kupp? # Kontrollen av makten bygges ned litt etter litt # Folk slutter å snakke om politikk én dag|Et parti taper et valg|En avis skifter eier # Forskere kaller det demokratisk tilbakegang. Ledere kommer til makten ved valg og svekker så medier, domstoler og valgregler.
4 # Norge har mange mindretallsregjeringer, mens Storbritannia oftere har ett parti med flertall. Hva er en viktig årsak? # Ulike valgordninger # Ulikt klima|Ulikt antall innbyggere i hovedstaden|Ulik alder på statsministrene # Forholdstallsvalg gir flere partier og gjør samarbeid nødvendig.
4 # Hva er mest presist om Frankrike? # Makten deles mellom president og statsminister # Landet er et monarki med svak president|Landet er en ettpartistat|Presidenten har bare seremonielle oppgaver # Systemet kalles semipresidentielt. Når presidenten mangler flertall i parlamentet, får statsministeren mer å si.
4 # To land har like lover om ytringsfrihet, men bare i det ene blir journalister fengslet. Hva lærer det oss? # Vi må se på praksis, ikke bare lover # Lover har ingen betydning|Ytringsfrihet kan ikke måles|Journalister bryter alltid loven # Mange autoritære land har fine grunnlover. Derfor bruker forskere flere mål når de vurderer land.
5 # En student vil sammenligne demokrati i Norge og India. Hva er viktigst å være klar over? # Landene er svært ulike i størrelse og historie # India har ikke valg|Norge har flere innbyggere|Land kan ikke sammenlignes # India er verdens mest folkerike land og en forbundsstat med mange språk. En god sammenligning velger klare kriterier og tar hensyn til konteksten.
5 # Noen mener at autokratier er mer effektive fordi de kan ta raske avgjørelser. Hva er en viktig innvending? # Feil blir sjeldnere oppdaget og rettet # Autokratier tar aldri avgjørelser|Demokratier tar alltid riktige avgjørelser|Raske avgjørelser er forbudt i folkeretten # Når ingen tør å kritisere, får lederne dårlig informasjon. Nobelprisvinner Amartya Sen pekte på at sultkatastrofer sjelden rammer demokratier med fri presse.
5 # Et land bytter fra flertallsvalg til forholdstallsvalg. Hva er den mest sannsynlige virkningen etter noen valg? # Flere partier i nasjonalforsamlingen # Færre partier i nasjonalforsamlingen|At landet blir en republikk|At valgdeltakelsen blir hundre prosent # Koalisjoner blir da også vanligere. New Zealand gjorde et slikt bytte på 1990-tallet.`,
  P: `1 # En republikk har ikke konge. # Alle republikker er demokratier.
1 # Norge er et demokratisk monarki. # Et monarki kan ikke være demokratisk.
2 # USA har presidentstyre. # USA har en statsminister som leder regjeringen.
2 # Kina er en ettpartistat. # Kina har frie valg mellom mange partier.
3 # Valgordningen påvirker hvor mange partier som får plass. # Valgordningen har ingen virkning på partiene.
3 # Autoritære land kan også holde valg. # Et land som holder valg, kan ikke være autoritært.
4 # Demokrati kan svekkes litt etter litt. # Demokrati forsvinner bare ved militærkupp.
4 # Man må se på hvordan lover brukes, ikke bare hva de sier. # Grunnloven forteller alltid hvordan et land blir styrt.
5 # Alle politiske systemer har svakheter. # Det norske systemet er uten svakheter.`,
  R: `23 # Sett styreformene i rekkefølge fra mest til minst folkelig kontroll. # Demokrati med frie valg og fri presse|Valg der mediene er styrt av regjeringen|Valg med bare ett lovlig parti|Enevelde uten valg # Skalaen viser graden av kontroll, ikke hvor rikt eller fredelig landet er.
45 # Slik kan et demokrati bli bygd ned. Sett leddene i en typisk rekkefølge. # En leder vinner et fritt valg|Kritiske medier blir kalt fiender av folket|Lojale dommere blir utnevnt|Valgreglene endres til fordel for lederen|Neste valg gir ingen reell konkurranse # Rekkefølgen varierer, men mønsteret er beskrevet i flere land.`,
  A: `23 # Koble landet til kjennetegnet. # Norge = parlamentarisk monarki|USA = presidentstyre og 50 delstater|Storbritannia = én vinner i hver valgkrets|Kina = ettpartistat|Sveits = mange folkeavstemninger
45 # Koble kriteriet til spørsmålet man bør stille. # frie valg = Kan opposisjonen vinne?|rettsstat = Kan staten tape i retten?|frie medier = Kan avisene kritisere regjeringen?|sivilt samfunn = Kan folk organisere seg uten å bli straffet?|vern av minoriteter = Gjelder rettighetene for alle?`,
  Y: `1 # En stat med konge kalles et [monarki|diktatur|parlament]. En stat med president og uten konge er en [republikk|kommune|koloni]. # Statsformen sier ikke om landet er demokratisk.
2 # I et parlamentarisk system må regjeringen ha støtte i [parlamentet|domstolen|hæren]. I USA velges [presidenten|kongressen alene|Høyesterett] for en fast periode på fire år. # Derfor kan president og kongress være uenige i lang tid.
34 # Når den største i hver krets vinner alt, er det [flertallsvalg|forholdstallsvalg|folkeavstemning]. Små partier får da [færre|flere|like mange] plasser enn stemmene skulle tilsi. # Parti med velgere samlet på ett sted er et unntak.
5 # Styre med både valg og autoritære trekk kalles [hybridregime|teokrati|forbundsstat]. Når et demokrati svekkes gradvis, kalles det demokratisk [tilbakegang|bølge|sperregrense]. # Forskere måler det med mange indikatorer.`,
  M: `23 # Trykk på setningen som viser at landet er en forbundsstat. # Landet har 80 millioner innbyggere.|*Hver delstat har egen regjering og bestemmer over skolen.|Presidenten bor i et slott.|Valget holdes i september. # Når delstatene har egne lover og regjeringer, er makten delt mellom flere nivåer.
45 # Trykk på setningen som er en vurdering, ikke et faktum. # Landet har hatt samme president i 24 år.|Tre aviser ble stengt i fjor.|*Folket er trolig fornøyd siden ingen protesterer.|Valgobservatører fikk ikke komme inn. # Mangel på protester kan også skyldes frykt.`,
  S: [
    { g: "123", sp: "Er landet et monarki eller en republikk?", sp1: "Monarki eller republikk?", k: ["Monarki", "Republikk"], hint: "Har landet konge eller dronning som statsoverhode?", t: `0 # Norge # Konge
0 # Sverige # Konge
0 # Danmark # Konge
0 # Storbritannia # Konge
0 # Spania # Konge
0 # Japan # Keiser
0 # Nederland # Konge
1 # Finland # President
1 # Island # President
1 # Tyskland # President med liten makt
1 # Frankrike # President
1 # USA # President
1 # India # President med liten makt` },
    { g: "345", sp: "Tyder dette på demokrati eller autokrati?", sp1: "Demokrati eller autokrati?", k: ["Demokrati", "Autokrati"], hint: "Kan makthaverne kritiseres, kontrolleres og byttes ut?", t: `0 # Statsministeren taper valget og går av neste måned # Fredelig maktskifte
0 # En domstol opphever et vedtak fra regjeringen # Uavhengig domstol
0 # Avisene avslører en statsråd uten å bli straffet # Fri presse
0 # Demonstranter får tillatelse til å gå gjennom byen # Forsamlingsfrihet
0 # Et lite parti kommer inn med fem plasser # Reell konkurranse
1 # Alle partier må godkjennes av lederen # Ingen reell opposisjon
1 # Lederen får 97 prosent i hvert valg # Tyder på at valgene ikke er frie
1 # Nettet stenges før valget # Kontroll av informasjon
1 # Hæren oppløser parlamentet # Militærkupp
1 # Lærere må sverge troskap til partiet # Partiet styrer samfunnet` }
  ],
  rask: `Stat med konge # monarki # republikk|teokrati|føderasjon
Stat uten konge # republikk # monarki|enevelde|kongerike
Bare ett lovlig parti # ettpartistat # forbundsstat|monarki|republikk
Delstater med egne lover # føderasjon # monarki|enhetsstat|kommune
Presidentstyre # USA # Norge|Sverige|Danmark
Prester styrer # teokrati # monarki|republikk|demokrati
Én vinner per krets # flertallsvalg # forholdstall|loddtrekning|konsensus
Uenig med de som styrer # opposisjon # regjering|koalisjon|domstol
Stanse et vedtak # veto # anke|høring|sanksjon
Demokrati og autokrati # hybrid # republikk|monarki|union`
});

/* ============================== MAKT ============================== */
FIG.maktkake = () => F.tabell([["Form for makt", "Bygger på", "Eksempel"], ["Politisk", "lover og vedtak", "kommunestyret stenger en vei"], ["Økonomisk", "penger og eierskap", "en eier flytter fabrikken"], ["Symbolsk", "status og ord", "en ekspert avgjør hva som er «normalt»"], ["Militær", "våpen", "en hær tar en by"], ["Mediemakt", "hva som får plass", "en sak blir forsidestoff"]]);
FIG.mote = () => F.chat([["Leder", "Da er vi enige om å flytte turneringen til mai."], ["Noah", "Skulle vi ikke diskutere det?"], ["Leder", "Det sto ikke på sakslisten, så det tar vi ikke nå."], ["Aisha", "Hvem lager sakslisten?"], ["Leder", "Det er det jeg som gjør."]]);
FIG.lobby = () => F.kilde("Kalender for statsråden: 09.00 møte med bransjeorganisasjonen. 10.00 møte med bransjeorganisasjonen. 13.00 omvisning hos et medlemsselskap. 15.30 telefon, elev som skriver oppgave.", { slag: "avis", hvem: "Offentlig kalender", naar: "laget for oppgaven" });
samf({
  id: "sf11s-makt", navn: "Makt og maktutøvelse", ikon: "♟️", om: "Hva makt er, hvordan den brukes og misbrukes, og hvem som kontrollerer den.",
  forklar: () => [
    { t: "**Makt** er evnen til å få andre til å gjøre noe de ellers ikke ville ha gjort. Det er sosiologen Max Weber sin tanke: Makt er å få gjennom viljen sin, også mot motstand. **Autoritet** er makt som folk godtar som rettmessig.", f: spalter([["Makt", "rod", ["Kan bygge på tvang, penger eller overtalelse"]], ["Autoritet", "gronn", ["Makt som oppfattes som rettmessig (legitim)"]]]) },
    { t: "Makt finnes i **mange former**, og de virker ofte sammen.", f: FIG.maktkake() },
    { t: "**Makt har tre ansikter.** Den synlige: Hvem vinner avstemningen? Den skjulte: Hvem bestemmer hva som kommer på sakslisten? Den usynlige: Hvem former hva folk ønsker seg og tror er mulig? Den siste kalles gjerne ideologisk makt.", f: FIG.mote() },
    { t: "Weber beskrev tre grunnlag for autoritet: **tradisjon** (kongen arver tronen), **karisma** (en leder folk beundrer) og **lov** (en rektor er ansatt etter regler). Moderne stater bygger mest på det siste.", f: spalter([["Tradisjon", "lilla", ["«Slik har det alltid vært»"]], ["Karisma", "rosa", ["«Vi tror på akkurat denne personen»"]], ["Lov", "bla", ["«Valgt eller ansatt etter reglene»"]]]) },
    { t: "**Maktmisbruk** kan være korrupsjon, trusler eller å bruke en stilling til egen fordel. Derfor trengs **kontroll**: Stortinget, domstoler, Riksrevisjonen, Sivilombudet, medier, varslere og velgere. **Lobbyvirksomhet** er lovlig, men åpenhet er viktig.", f: FIG.lobby() },
    { t: "**Pass på:** Makt er ikke noe bare «de der oppe» har, og den er ikke i seg selv ond. Foreldre, lærere og venner har også makt. Spørsmålene er: Er den rettmessig? Er den kontrollert? Og kan den som rammes, si imot?" }
  ],
  B: `1 # makt # evnen til å få gjennom viljen sin, også mot motstand # makten
1 # autoritet # makt som folk godtar som rettmessig # autoriteten|legitim makt
1 # korrupsjon # å bruke en stilling til egen fordel, for eksempel ved å ta imot bestikkelser # korrupsjonen
2 # økonomisk makt # innflytelse som bygger på penger og eierskap # =
2 # symbolsk makt # innflytelse som bygger på status, språk og anerkjennelse # definisjonsmakt
2 # lobbyvirksomhet # å prøve å påvirke politikere på vegne av en gruppe # lobbyisme|lobbying
2 # varsler # en som sier fra om kritikkverdige forhold på jobben # varsleren
3 # legitimitet # at makten blir oppfattet som rettmessig # legitim
3 # voldsmonopol # at bare staten har lov til å bruke fysisk makt, som politi og militær # voldsmonopolet
3 # hersketeknikk # en måte å få andre til å føle seg små på # hersketeknikker
3 # dagsordenmakt # makten til å bestemme hva som blir diskutert # dagsordensmakt
4 # hegemoni # at en gruppes syn blir oppfattet som det naturlige av nesten alle # =
4 # inhabil # å ikke kunne avgjøre en sak fordi man har personlige interesser i den # inhabilitet
4 # maktbalanse # at ulike krefter holder hverandre i sjakk # maktbalansen`,
  Q: `1 # Hva er makt? # Å kunne få andre til å gjøre noe # Å være sterkere enn alle andre fysisk|Å ha mange penger i banken|Å være eldst i en gruppe # Styrke og penger kan gi makt, men makt kan også bygge på kunnskap, status og regler.
1 # Hva er autoritet? # Makt som folk godtar # Makt som bygger på trusler|Makt som ingen vet om|Makt som bare konger har # Vi stopper når politiet vinker, fordi vi mener at de har rett til å gjøre det.
1 # Hva er korrupsjon? # Å misbruke en stilling for egen fordel # Å tape penger på en dårlig investering|Å kritisere en leder offentlig|Å betale skatt for sent # Et eksempel er en ansatt i kommunen som får en gave for å gi en byggetillatelse.
1 # Hvilken form for makt har eieren av en fabrikk? # Økonomisk makt # Dømmende makt|Militær makt|Lovgivende makt # Eieren kan ansette, investere eller flytte. Det kan påvirke en hel kommune.
1 # Hva er en varsler? # En som sier fra om noe galt på jobben # En som setter på brannalarmen for moro|En som sladrer om venner|En som leser opp nyheter # Loven verner varslere mot gjengjeldelse.
1 # Hvilket organ i Norge har lov til å bruke fysisk makt mot innbyggere? # Politiet # Avisene|Fagforeningene|Bankene # Det kalles statens voldsmonopol. Bruken er strengt regulert.
1 # Hvem har makt i et klasserom? # Både lærer og elever # Bare læreren|Bare rektor|Ingen # Læreren har formell makt. Elever har uformell makt over stemning, humor og hvem som slipper til.
2 # Hvilken makt bruker lederen i møtet mest? # Makten over dagsordenen # Militær makt|Makten til å dømme|Økonomisk makt # Den som lager sakslisten, kan hindre at noe blir tatt opp. # Hvorfor ble ikke saken diskutert? # mote
2 # Hva gjør Aisha når hun spør hvem som lager sakslisten? # Hun gjør skjult makt synlig # Hun angriper lederen personlig|Hun ber om å få bli leder|Hun forandrer datoen # Spørsmål om regler og rutiner er ofte det første steget for å endre dem. # # mote
2 # Hvem slapp mest til hos statsråden denne dagen? # Bransjen # Elevene|Pressen|Forskerne # Tre av fire avtaler var med bransjen. Kalenderen sier ikke hva som ble sagt, men viser hvem som hadde tilgang. # Tell avtalene. # lobby
2 # Hvorfor er det bra at kalenderen er offentlig? # Andre kan se hvem som påvirker # Statsråden slipper å møte opp|Bransjen får reklame|Møtene blir da kortere # Åpenhet gjør det mulig for medier og velgere å stille spørsmål. # # lobby
2 # Hvilken form for makt i tabellen har en kjent moteskaper som avgjør hva som er pent i år? # Symbolsk # Politisk|Militær|Dømmende # Den kalles også definisjonsmakt. Leger, kritikere og lærere kan også ha slik makt. # # maktkake
2 # Hva er lobbyvirksomhet? # Å påvirke politikere på vegne av noen # Å arbeide i resepsjonen på et hotell|Å bestikke en dommer ~ Det er korrupsjon og straffbart.|Å stemme på noen andres vegne # Både bedrifter, miljøorganisasjoner og fagforeninger driver lobbyvirksomhet.
2 # En kronprinsesse arver tronen. Hva bygger autoriteten på, etter Webers inndeling? # Tradisjon # Karisma|Lov og valg|Penger # I Norge er arverekkefølgen også fastsatt i Grunnloven, så her virker to grunnlag sammen.
3 # En kjent lege sier i et reklameinnslag at et kosttilskudd virker. Hvilken makt utnyttes? # Symbolsk makt fra tittelen # Politisk makt fra et vedtak|Fysisk makt mot kundene|Makten til å bevilge penger # Tittelen gir tillit. Derfor er det regler for hvordan helsepersonell kan brukes i reklame.
3 # Hva er en hersketeknikk? # Å overse eller latterliggjøre noen # Å lede et møte etter saksliste|Å lære noen å styre en båt|Å argumentere godt for sin sak # Forskeren Berit Ås beskrev blant annet usynliggjøring, latterliggjøring og tilbakeholding av informasjon.
3 # En kommunepolitiker skal avgjøre en byggesak for broren sin. Hva er riktig? # Politikeren er inhabil og må ikke delta # Politikeren kjenner saken best og bør lede møtet|Politikeren kan delta hvis ingen spør|Politikeren må stemme nei # Reglene om habilitet skal sikre at vedtak er rettferdige, og at folk kan stole på dem.
3 # Hvorfor er legitimitet viktig for en regjering? # Uten den må den styre med tvang # Uten den får den ikke bruke flagget|Den gjør at skatten blir lavere|Den gjør at alle er enige # Når folk mener at styret er rettmessig, følger de lover også når ingen ser på.
3 # Hvorfor kan en plattform med én milliard brukere sies å ha politisk betydning? # Den påvirker hva folk får se # Den vedtar lover for brukerne|Den har egne domstoler og fengsler|Den kan kreve inn skatt # Plattformer har økonomisk makt og dagsordenmakt. Hvordan den bør kontrolleres, er omdiskutert.
3 # Hva er Riksrevisjonens oppgave? # Kontrollere statens pengebruk # Trykke sedler og mynter|Dømme i skattesaker|Lede forsvaret # Den rapporterer til Stortinget og er uavhengig av regjeringen.
3 # Hvem kan du klage til hvis du mener at det offentlige har behandlet deg galt? # Sivilombudet # Stortingspresidenten|Konkurransetilsynet|Kringkastingsrådet # Sivilombudet undersøker klager fra innbyggere. Som regel må du ha klaget til forvaltningen først.
4 # Hva menes med maktens usynlige side? # Folk tar et mønster for gitt og protesterer ikke # Noen gjemmer seg under et møte|Lover blir vedtatt om natten|Hæren øver i hemmelighet # Steven Lukes kalte det maktens tredje dimensjon. Et eksempel er da kvinner lenge ble oppfattet som uegnet til politikk, også av mange kvinner.
4 # En hjørnesteinsbedrift antyder at den vil flytte hvis skatten øker. Ingen sier det rett ut i kommunestyret. Hva viser det? # Makt kan virke uten åpne trusler # Bedriften har brutt loven|Kommunen har all makt|Bedrifter har ikke interesser i politikk # Politikerne kan tilpasse seg det de tror vil skje. Det gjør makten vanskelig å måle.
4 # Hvorfor trenger demokratier vern for varslere? # De ser misbruk andre ikke kan se # De har alltid rett i det de sier|De bør få høyere lønn enn sjefen|De skal erstatte politiet # Uten vern vil mange tie av frykt for å miste jobben. Påstandene må likevel undersøkes.
4 # Hva er den viktigste forskjellen på lobbyvirksomhet og korrupsjon? # Korrupsjon gir personlig fordel i bytte for et vedtak # Lobbyvirksomhet er bare for store selskaper|Korrupsjon er lov når beløpet er lite|Det er ingen forskjell # Å argumentere for sin sak er en del av demokratiet. Å kjøpe et vedtak er straffbart.
4 # Et land har mange væpnede grupper som staten ikke kontrollerer. Hva mangler staten? # Voldsmonopol # Handelsavtaler|Statsform|Nasjonalsang # Når staten ikke kan sikre trygghet, kalles den ofte en sårbar eller sviktende stat.
5 # Kvinner fikk stemmerett i Norge i 1913. Hvorfor tok det likevel lang tid før mange kvinner satt på Stortinget? # Formell rett er ikke det samme som reell makt # Kvinner fikk ikke lov til å stille til valg|Grunnloven krevde et flertall av menn|Kvinner stemte bare annethvert år # Normer, nettverk, omsorgsarbeid og nominasjoner virket videre. Likestilling krever mer enn like regler.
5 # En ungdomsgruppe klarer å få stanset en plan om å legge ned et fritidstilbud. Hvilken makt brukte de trolig? # Antall, oppmerksomhet og gode argumenter # Militær makt og trusler|Retten til å dømme|Eierskap til bygget # Grupper uten formell makt kan vinne ved å organisere seg, bruke medier og finne allierte.
5 # Hvordan bør vi vurdere påstanden «alt er makt»? # Den åpner øynene, men kan bli for vid # Den er feil, for makt finnes bare i politikken|Den er riktig, og derfor er alt like galt|Den kan bevises med et regnestykke # Hvis alt kalles makt, blir begrepet lite nyttig. En god analyse sier hvem som har makt over hvem, i hva og hvordan.`,
  P: `1 # Makt kan bygge på kunnskap. # Makt er det samme som fysisk styrke.
1 # Korrupsjon er straffbart. # Korrupsjon er lov så lenge beløpet er lite.
2 # Lobbyvirksomhet er lovlig. # Bare selskaper driver med lobbyvirksomhet.
2 # Politiets bruk av makt er regulert av lover. # Politiet kan bruke så mye makt det vil.
3 # Å bestemme sakslisten er en form for makt. # Bare den som vinner avstemningen, har makt.
3 # En inhabil politiker skal ikke delta i avgjørelsen. # En politiker kan alltid behandle saker om egen familie.
4 # Makt kan virke uten at noen sier noe. # Makt finnes bare når noen gir en ordre.
4 # Åpenhet gjør det lettere å oppdage misbruk. # Hemmelighold gjør maktbruk tryggere for innbyggerne.
5 # Formell likhet gir ikke alltid reell innflytelse. # Når alle har stemmerett, har alle like mye makt.`,
  R: `23 # En journalist avslører maktmisbruk. Sett det i rekkefølge. # En varsler kontakter avisen|Journalisten sjekker dokumenter|Den som kritiseres, får svare|Saken blir publisert|Stortinget krever en forklaring # Retten til å svare (samtidig imøtegåelse) er en viktig regel i pressens etikk.
45 # Sett maktbruken i rekkefølge fra mest synlig til minst synlig. # Politiet fjerner en demonstrant|Et flertall stemmer ned et forslag|En leder lar være å sette saken på sakslisten|Alle tar for gitt at saken er umulig # Jo mindre synlig, desto vanskeligere er makten å protestere mot.`,
  A: `23 # Koble eksempelet til formen for makt. # Banken nekter å gi lån = økonomisk makt|Stortinget vedtar en lov = politisk makt|En kritiker avgjør hva som er god kunst = symbolsk makt|Redaktøren velger forsiden = mediemakt|Soldater stenger en bro = militær makt
45 # Koble kontrollen til den som blir kontrollert. # Riksrevisjonen = departementenes pengebruk|velgerne = de folkevalgte|Høyesterett = om lover følger Grunnloven|Arbeidstilsynet = arbeidsgivere|Datatilsynet = virksomheter som samler data`,
  Y: `1 # Makt som folk godtar som rettmessig, kalles [autoritet|korrupsjon|tvang]. Å ta imot bestikkelser er [korrupsjon|lobbyvirksomhet|karisma]. # Skillet går mellom det rettmessige og misbruket.
2 # Weber skilte mellom autoritet bygd på tradisjon, lov og [karisma|penger|våpen]. En valgt ordfører bygger mest på [lov|tradisjon|karisma]. # Mange ledere har likevel litt av alle tre.
34 # Statens rett til å bruke fysisk makt kalles [voldsmonopol|hegemoni|lobbyisme]. Når noen har personlige interesser i saken, er de [inhabile|legitime|autoritære]. # Begge begreper handler om å holde makten under kontroll.
5 # At en gruppes syn blir tatt for gitt av alle, kalles [hegemoni|inhabilitet|veto]. Begrepet knyttes til [Gramsci|Montesquieu|Smith]. # Han skrev om hvordan makt også ligger i kultur og tenkemåter.`,
  M: `23 # Trykk på setningen som viser en hersketeknikk. # Møtet startet klokken ti.|Sara foreslo en ny plan.|*«Så søtt at du har tenkt selv», sa lederen og så på klokken.|Forslaget ble skrevet ned. # Kommentaren latterliggjør og usynliggjør. Et mulig svar er: «Jeg vil gjerne høre hva dere mener om forslaget.»
45 # Trykk på de to setningene som viser at makten blir kontrollert. # Ministeren holdt en tale.|*En komité ba om å få se alle e-postene.|Regjeringen har sittet i to år.|*Avisen fikk innsyn i regnskapet og publiserte det.|Mange er opptatt av saken. # Offentlighetsloven gir alle rett til å be om innsyn i dokumenter hos det offentlige.`,
  S: [
    { g: "123", sp: "Hvilken form for makt er dette mest?", k: ["Politisk", "Økonomisk", "Symbolsk"], hint: "Bygger den på vedtak, på penger eller på status og ord?", t: `0 # Kommunestyret vedtar å stenge en skole # Et politisk vedtak
0 # Stortinget senker en avgift # Et politisk vedtak
0 # Regjeringen gir en ny forskrift # Et politisk vedtak
0 # Fylkestinget flytter en busslinje # Et politisk vedtak
1 # En investor kjøper opp avisen # Eierskap
1 # Banken setter opp renten på lånet ditt # Penger
1 # En sponsor truer med å trekke seg fra festivalen # Penger
1 # Et selskap flytter 200 arbeidsplasser # Eierskap
2 # En professor blir spurt om hva som er riktig språk # Status og kunnskap
2 # En populær elev avgjør hva som er kult # Status
2 # Et moteblad viser hvordan en kropp «skal» se ut # Definisjonsmakt
2 # En kunstner får en anerkjent pris # Status` },
    { g: "345", sp: "Er dette legitim bruk av makt eller misbruk?", sp1: "Legitim makt eller misbruk?", k: ["Legitim", "Misbruk"], hint: "Følger det reglene, og kan det kontrolleres?", t: `0 # En dommer idømmer bot etter loven # Følger reglene
0 # En lærer gir anmerkning etter ordensreglene # Følger reglene
0 # Politiet stanser en fyllekjører # Følger loven
0 # En regjering øker en avgift etter vedtak i Stortinget # Demokratisk vedtak
0 # En organisasjon legger fram argumentene sine for en komité # Åpen påvirkning
1 # En sjef lover jobb i bytte mot private tjenester # Utnytter stillingen
1 # En ordfører gir kommunens oppdrag til sin egen bedrift # Inhabil og ulovlig
1 # En politimann søker opp en nabo i registeret av nysgjerrighet # Bruker tilgangen til egne formål
1 # En statsleder får dommere fjernet når han taper # Bryter maktfordelingen
1 # En trener truer med å ta deg av laget hvis du sier fra # Trusler for å skjule noe` }
  ],
  rask: `Makt folk godtar # autoritet # korrupsjon|tvang|vold
Misbruk av stilling # korrupsjon # autoritet|karisma|legitimitet
Makt fra penger # økonomisk # symbolsk|dømmende|militær
Makt fra status # symbolsk # økonomisk|militær|lovgivende
Sier fra om noe galt # varsler # lobbyist|megler|vitne
Påvirker politikere # lobbyist # varsler|dommer|velger
Egne interesser i saken # inhabil # legitim|nøytral|uavhengig
Bestemmer sakslisten # dagsorden # tradisjon|karisma|veto
Beundret leder # karisma # lov|arv|veto
Gjøre andre små # hersketeknikk # habilitet|mekling|varsling
Sjekker statens penger # Riksrevisjonen # politiet|Lånekassen|Norges Bank`
});

/* ============================== MENNESKERETTIGHETER ============================== */
FIG.mrtid = () => F.tidslinje([[1948, "FNs verdenserklæring"], [1950, "Den europeiske konvensjonen (EMK)"], [1966, "To FN-konvensjoner: sivile og sosiale rettigheter"], [1989, "Barnekonvensjonen"], [1999, "Menneskerettsloven i Norge"]], { loddrett: true });
FIG.mrgrupper = () => spalter([["Sivile og politiske", "bla", ["Ytring, tro, rettssak, stemmerett", "Staten må la deg være i fred"]], ["Økonomiske, sosiale og kulturelle", "gronn", ["Skole, helse, arbeid, kultur", "Staten må gjøre noe"]]]);
FIG.klagevei = () => F.flyt(["Klage til forvaltningen", "Tingretten", "Lagmannsretten", "Høyesterett", "Menneskerettsdomstolen i Strasbourg"], { farger: ["graa", "bla", "bla", "lilla", "gronn"] });
FIG.artikkel1 = () => F.kilde("Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter.", { slag: "lov", tittel: "Verdenserklæringen, artikkel 1", hvem: "FN", naar: "1948" });
samf({
  id: "sf11s-menneskerett", navn: "Menneskerettighetene", ikon: "🕊️", om: "Hvor menneskerettighetene kommer fra, hvem som må følge dem, og hva som skjer når de brytes.",
  forklar: () => [
    { t: "**Menneskerettigheter** er rettigheter alle har fordi de er mennesker. De er **universelle** (gjelder alle), **umistelige** (kan ikke tas fra deg) og **henger sammen**. Grunntanken er **menneskeverdet**: Alle er like mye verdt.", f: FIG.artikkel1() },
    { t: "**Bakgrunnen** er lang: religion og filosofi, opplysningstiden, den amerikanske og den franske revolusjonen. Etter andre verdenskrig og holocaust ble landene i FN enige om **Verdenserklæringen** i 1948. Den er ikke juridisk bindende alene, men konvensjonene som fulgte, er det for landene som har sluttet seg til.", f: FIG.mrtid() },
    { t: "Vi skiller gjerne mellom **to grupper**. Begge krever at staten både lar være å gjøre noe og faktisk gjør noe.", f: FIG.mrgrupper() },
    { t: "**Staten har plikten.** Den skal **respektere** (ikke krenke selv), **beskytte** (hindre at andre krenker) og **oppfylle** (legge til rette). I Norge står rettighetene i Grunnloven og i menneskerettsloven, der konvensjonene går foran andre lover hvis de er i strid med hverandre.", f: spalter([["Respektere", "bla", ["Ikke fengsle kritikere"]], ["Beskytte", "oransje", ["Stanse vold og hets"]], ["Oppfylle", "gronn", ["Bygge skoler og sykehus"]]]) },
    { t: "**Brudd skjer overalt**, også i Norge. Norge er blant annet dømt i Strasbourg i saker om barnevern, og Høyesterett slo i 2021 fast at vindkraftverket på Fosen krenket retten reindriftssamene har til å utøve kulturen sin. Internasjonalt handler brudd ofte om tortur, fengsling uten dom, diskriminering og manglende ytringsfrihet.", f: FIG.klagevei() },
    { t: "**Pass på:** Rettigheter kan komme i konflikt, for eksempel ytringsfrihet og privatliv. Mange kan begrenses, men bare hvis det står i lov, har et viktig formål og ikke går lenger enn nødvendig. Noen er absolutte: Tortur og slaveri er aldri tillatt." }
  ],
  B: `1 # menneskerettigheter # rettigheter alle har fordi de er mennesker # menneskerettighetene|menneskerettar
1 # menneskeverd # tanken om at alle mennesker er like mye verdt # menneskeverdet
1 # diskriminering # at noen blir behandlet dårligere på grunn av hvem de er # =
2 # konvensjon # en bindende avtale mellom stater # konvensjonen|konvensjoner
2 # universell # noe som gjelder alle mennesker, overalt # universelle
2 # Verdenserklæringen # FNs erklæring om menneskerettigheter fra 1948 # =
2 # barnekonvensjonen # FNs avtale om rettighetene til alle under 18 år # =
3 # ratifisere # å binde seg formelt til en internasjonal avtale # ratifisering|ratifisert
3 # menneskerettsloven # loven som gjør flere konvensjoner til norsk rett # =
3 # diskrimineringsvern # regler som skal hindre at folk blir urettferdig forskjellsbehandlet # =
4 # forholdsmessighet # at et inngrep ikke går lenger enn det som er nødvendig # =
4 # absolutt rettighet # en rettighet som aldri kan begrenses, som forbudet mot tortur # absolutte rettigheter
4 # suverenitet # at en stat bestemmer over seg selv # suvereniteten`,
  Q: `1 # Hvem har menneskerettigheter? # Alle mennesker # Bare norske statsborgere|Bare voksne|Bare de som følger loven # Også fanger, barn og folk uten pass har dem.
1 # Når ble FNs verdenserklæring vedtatt? # I 1948 # I 1814|I 1918|I 1999 # Den ble vedtatt 10. desember, som er menneskerettighetsdagen.
1 # Hva var en viktig bakgrunn for Verdenserklæringen? # Andre verdenskrig og holocaust # Oppdagelsen av olje i Nordsjøen|Den kalde krigens slutt|Innføringen av internett # Landene ville hindre at noe lignende kunne skje igjen.
1 # Hva er menneskeverd? # At alle er like mye verdt # At noen er mer verdt enn andre|At mennesker har høy lønn|At mennesker er sterkere enn dyr # Det er selve grunntanken bak rettighetene.
1 # Hvem har hovedansvaret for at rettighetene blir fulgt? # Staten # Hver enkelt elev|FN-ansatte i New York|Avisene # Konvensjonene binder først og fremst statene. Privatpersoner må følge landets lover.
1 # Hvilken alder gjelder barnekonvensjonen for? # Alle under 18 år # Alle under 6 år|Alle under 12 år|Alle under 25 år # Den gir blant annet rett til skole, vern og å bli hørt.
1 # Hvilken rett bryter staten når folk fengsles for å skrive et kritisk innlegg? # Ytringsfriheten # Retten til skole|Retten til bolig|Retten til ferie # Ytringsfriheten verner særlig kritikk av makten.
2 # Hva viser artikkel 1 om hvem rettighetene gjelder for? # De gjelder fra fødselen for alle # De gjelder fra stemmerettsalderen|De gjelder for dem som er ansatt|De gjelder bare i fredstid # «Født frie» betyr at ingen kan gi eller ta fra deg rettighetene. # Hvilke to ord står først i setningen? # artikkel1
2 # Hva må du vanligvis gjøre før du kan klage til domstolen i Strasbourg? # Prøve saken i norske domstoler først # Samle 300 underskrifter|Bli medlem av et politisk parti|Søke om norsk statsborgerskap # Regelen kalles å «uttømme nasjonale rettsmidler». # Hvilke ledd kommer før Strasbourg? # klagevei
2 # Hvilken rettighet hører til den økonomiske og sosiale gruppen? # Retten til en bolig # Ytringsfriheten|Retten til å stemme|Forbudet mot tortur # Denne typen krever som regel at staten bruker penger og bygger opp tilbud. # # mrgrupper
2 # Hva var nytt i Norge i 1999? # Menneskerettsloven # Verdenserklæringen|Barnekonvensjonen|Grunnloven # Loven gjorde flere konvensjoner til norsk lov, med forrang foran andre lover. # Se på det siste årstallet. # mrtid
2 # Hva er forskjellen på en erklæring og en konvensjon? # Konvensjonen er juridisk bindende # Erklæringen gjelder bare i krig|Konvensjonen gjelder bare i Europa|Erklæringen er alltid skrevet av en konge # Verdenserklæringen har likevel hatt enorm betydning, og mange av reglene er tatt inn i konvensjoner.
2 # Hva slo Høyesterett fast i Fosen-saken i 2021? # At retten til kultur var krenket # At vindkraft er forbudt i Norge|At samer ikke kan drive med rein|At turbinene ble bygd uten strøm # Dommen bygde på FNs konvensjon om sivile og politiske rettigheter, artikkel 27. I 2023 og 2024 ble det inngått avtaler mellom partene.
2 # Hvor ligger Den europeiske menneskerettsdomstolen? # I Strasbourg # I Haag|I Genève|I Brussel # Den hører til Europarådet, ikke EU.
3 # Hvorfor er det viktig at rettighetene også gjelder for dem flertallet ikke liker? # Ellers kunne flertallet ta dem bort # Ellers måtte alle være enige|Ellers ville domstolene bli for dyre|Ellers kunne ingen stemme # Rettighetene er ment som en skranke mot flertallet og staten.
3 # En kommune har ikke bygd rampe til biblioteket. Hvilken plikt har den kanskje brutt? # Plikten til å oppfylle rettigheten # Plikten til å tie|Plikten til å dele ut bøker|Plikten til å holde stengt om søndagen # Staten og kommunene må ikke bare la være å nekte adgang, de må også legge til rette.
3 # Når kan en rettighet som ytringsfrihet begrenses? # Når det står i lov og er nødvendig # Når en minister ikke liker det som sies|Når avisen taper penger|Når flertallet ønsker det # Begrensningen må ha et viktig formål, for eksempel å verne privatlivet til andre.
3 # Hvilken rettighet kan aldri begrenses? # Forbudet mot tortur # Retten til å eie noe|Retten til å demonstrere|Retten til privatliv # Det gjelder også i krig og mot mennesker som selv har gjort noe grusomt.
3 # Hvorfor kritiserer noen menneskerettighetene for å være «vestlige»? # De mener at de bygger mye på tenkning fra Europa og USA # Bare vestlige land har skrevet under|De er skrevet på engelsk og kan ikke oversettes|FN har kontor i New York # Andre svarer at land fra alle verdensdeler var med på å utforme dem, og at folk overalt krever dem.
3 # Hva er en årsak til at brudd kan fortsette selv om de er kjent? # FN har få måter å tvinge en stat på # Bruddene blir da lovlige|Konvensjonene gjelder bare i ett år|Ingen andre land bryr seg # Press, sanksjoner, rapporter og domstoler hjelper, men stater kan nekte å følge opp.
3 # Hva er en frivillig organisasjon som Amnesty eller Røde Kors viktig for i menneskerettighetsarbeidet? # De dokumenterer og sier fra om brudd # De dømmer statsledere til fengsel|De vedtar konvensjonene|De bestemmer hvem som skal ha statsborgerskap # Dokumentasjon er ofte det første steget mot en rettssak eller politisk press.
3 # Hva betyr det at rettighetene er universelle? # De gjelder uansett land, kjønn og religion # De er like for alle selskaper|De blir oppfylt overalt|De er vedtatt av alle innbyggere i verden # At de gjelder overalt, betyr ikke at de alltid blir respektert.
4 # Norge ble dømt i Strasbourg i en barnevernssak i 2019. Hva viser det? # Også rettsstater kan bryte menneskerettighetene # Norge er ikke lenger medlem av Europarådet|Barnevern er forbudt i Europa|Dommen er bare et råd # Saken gjaldt retten til familieliv. Etterpå endret domstolene måten de vurderer slike saker på.
4 # En avis publiserer bilder av en syk skuespiller på sykehus. Hvilke rettigheter er i konflikt? # Ytringsfrihet og privatliv # Retten til skole og retten til arbeid|Religionsfrihet og eiendomsrett|Stemmerett og ytringsfrihet # Domstolene veier hensynene mot hverandre, blant annet om saken har allmenn interesse.
4 # Hvorfor er retten til en rettferdig rettssak viktig også for dem som er skyldige? # Uten den kan hvem som helst bli dømt # Skyldige skal ikke få straff|Dommere trenger flere saker|Den gjelder bare i sivile saker # Reglene verner uskyldige og gjør at folk kan stole på resultatet.
4 # Et land innfører unntakstilstand etter en stor ulykke. Hva sier menneskerettighetene? # Noen rettigheter kan begrenses en periode, andre aldri # Alle rettigheter faller bort|Ingen tiltak er tillatt|Bare hæren kan bestemme # Tiltakene må være nødvendige, midlertidige og ikke diskriminerende.
4 # Hvorfor blir noen uenige om hvor langt klimaansvaret til staten går etter menneskerettighetene? # Rettighetene er skrevet for enkeltpersoner, klima rammer alle # Klima er ikke nevnt i noen avis|Domstoler kan ikke lese forskning|Klimaet er bare et privat spørsmål # Domstolen i Strasbourg har slått fast at stater har plikt til å verne folk mot alvorlige klimafølger, men land har stort rom for valg av tiltak.
5 # En stat fengsler en minoritet «for å beskytte flertallet». Hvilken vurdering er best? # Formålet gjør ikke inngrepet lovlig # Det er greit hvis flertallet er enig|Det er greit hvis staten sier det er midlertidig|Rettigheter gjelder ikke for minoriteter # Fengsling uten individuell vurdering og domstolskontroll er i strid med grunnleggende rettigheter. Historien viser hvor farlig slike begrunnelser kan være.
5 # Et selskap i et annet land bruker barnearbeid i en fabrikk som lager varer til norske butikker. Hvem har ansvar? # Både landet, selskapet og kjøperne kan ha det # Bare barna og foreldrene|Bare staten Norge|Ingen, for varen er lovlig kjøpt # Åpenhetsloven krever at større norske bedrifter undersøker risikoen i leverandørkjeden og forteller om det.
5 # Hva er det sterkeste argumentet for menneskerettigheter mot innvendingen «andre kulturer tenker annerledes»? # De som rammes av brudd, krever dem også selv # Alle kulturer er egentlig like|Vesten har alltid rett i det den sier|FN har bestemt det en gang for alle # Både aktivister, organisasjoner og domstoler i alle verdensdeler bruker menneskerettighetene i sin kamp.`,
  P: `1 # Alle mennesker har menneskerettigheter. # Man må gjøre seg fortjent til menneskerettigheter.
1 # Barn har også menneskerettigheter. # Menneskerettigheter gjelder først fra man er 18 år.
2 # Verdenserklæringen ble vedtatt i 1948. # Verdenserklæringen ble vedtatt i 1814.
2 # Tortur er alltid forbudt. # Tortur er lov hvis saken er viktig nok.
3 # Også Norge er dømt for brudd på menneskerettighetene. # Norge har aldri brutt menneskerettighetene.
3 # Konvensjoner er bindende for landene som slutter seg til. # Konvensjoner er bare råd som ingen trenger å følge.
4 # Noen rettigheter kan begrenses hvis det er nødvendig. # Alle rettigheter kan fritt begrenses av regjeringen.
4 # Rettigheter kan komme i konflikt med hverandre. # Rettigheter kan aldri komme i konflikt med hverandre.
5 # Dokumentasjon kan føre til at noen stilles til ansvar mange år senere. # Brudd kan ikke straffes når det har gått noen år.`,
  R: `123 # Sett hendelsene i rekkefølge, den eldste først. # Erklæringen fra den franske revolusjonen|FNs verdenserklæring|Barnekonvensjonen|Menneskerettsloven i Norge # 1789, 1948, 1989 og 1999.
45 # En familie mener at staten har krenket rettighetene deres. Sett veien i rekkefølge. # Klage på vedtaket|Søksmål i tingretten|Anke til lagmannsretten|Høyesterett avgjør|Klage til domstolen i Strasbourg # De færreste saker går helt til topps, og Strasbourg tar bare imot noen av dem.`,
  A: `23 # Koble rettigheten til situasjonen. # ytringsfrihet = En elev kritiserer rektor i skoleavisen|religionsfrihet = En kollega ber om fri på en høytid|retten til privatliv = Ingen leser brevene dine|retten til utdanning = Et barn uten lovlig opphold går på skole|forbud mot diskriminering = En søker blir ikke valgt bort på grunn av navnet
45 # Koble plikten til eksempelet. # respektere = Politiet sensurerer ikke avisene|beskytte = Staten straffer den som truer en journalist|oppfylle = Kommunen bygger skoler|begrense forholdsmessig = Demonstrasjonen flyttes av hensyn til en ambulansevei|ikke diskriminere = Alle får stemme på like vilkår`,
  Y: `1 # Menneskerettigheter gjelder [alle|voksne|borgere], og de bygger på tanken om like stort [menneskeverd|inntekt|lønn]. # Ingen må gjøre noe for å fortjene dem.
2 # Verdenserklæringen kom i [1948|1814|1989]. En konvensjon er en [bindende|frivillig|hemmelig] avtale mellom stater. # Norge har sluttet seg til mange konvensjoner.
34 # Staten skal respektere, [beskytte|begrense|belønne] og oppfylle rettighetene. Forbudet mot [tortur|streik|reklame] er absolutt. # Et absolutt forbud har ingen unntak.
5 # En begrensning av en rettighet må ha hjemmel i [lov|avisen|flertallet], et legitimt formål og være [nødvendig|populær|billig]. # Dette er vilkårene i Den europeiske menneskerettskonvensjonen.`,
  M: `23 # Trykk på setningen som beskriver et brudd på menneskerettighetene. # Kommunen avslo en søknad om garasje.|*Mannen satt fengslet i to år uten rettssak.|Butikken stengte tidlig.|Regjeringen tapte et valg. # Retten til en rettssak innen rimelig tid er grunnleggende.
45 # Trykk på setningen som gir den beste begrunnelsen for å begrense en rettighet. # «Vi liker ikke det gruppen mener.»|«Det er enklere for politiet.»|*«Marsjen flyttes to kvartaler fordi sykehuset må ha fri vei, og den kan holdes samme dag.»|«Flertallet er enig med oss.» # Tiltaket har et viktig formål, er lite inngripende og gjelder uansett hva gruppen mener.`,
  S: [
    { g: "123", sp: "Hvilken gruppe rettigheter hører dette til?", sp1: "Hvilken gruppe rettigheter?", k: ["Sivile og politiske", "Sosiale og økonomiske"], hint: "Handler det om frihet og deltakelse, eller om skole, helse og arbeid?", t: `0 # Ytringsfrihet # Frihet fra sensur
0 # Stemmerett # Politisk deltakelse
0 # Religionsfrihet # Frihet
0 # Rettferdig rettssak # Vern i møte med staten
0 # Forbud mot slaveri # Vern om friheten
0 # Rett til å demonstrere # Frihet
1 # Rett til skole # Sosial rettighet
1 # Rett til helsehjelp # Sosial rettighet
1 # Rett til mat og bolig # Tilfredsstillende levestandard
1 # Rett til arbeid # Økonomisk rettighet
1 # Rett til hvile og fritid # Sosial rettighet` },
    { g: "345", sp: "Hvilken plikt har staten brutt?", k: ["Respektere", "Beskytte", "Oppfylle"], hint: "Har staten selv gjort noe galt, latt andre gjøre det, eller unnlatt å legge til rette?", t: `0 # Politiet slår en person i håndjern # Staten krenker selv
0 # Staten stenger en kritisk avis # Staten krenker selv
0 # Myndighetene leser private e-poster uten hjemmel i lov # Staten krenker selv
1 # Politiet nekter å etterforske vold mot en minoritet # Staten verner ikke
1 # Myndighetene vet om slavelignende arbeid, men gjør ingenting # Staten verner ikke
1 # Trusler mot en journalist blir ikke tatt på alvor # Staten verner ikke
2 # Det finnes ingen skole i en hel region # Staten legger ikke til rette
2 # Fødende får ikke hjelp fordi det ikke finnes jordmødre # Staten legger ikke til rette
2 # Blinde får ikke stemme hemmelig fordi utstyret mangler # Staten legger ikke til rette` }
  ],
  rask: `Verdenserklæringen # 1948 # 1814|1905|1999
Alle under 18 # barn # borger|velger|elev
Barnekonvensjonen # 1989 # 1948|1905|2010
Domstol i Strasbourg # Europarådet # EU|FN|NATO
Fosen-dommen # 2021 # 1981|1999|2014
Bindende avtale # konvensjon # erklæring|uttalelse|artikkel
Gjelder alle # universell # nasjonal|privat|frivillig
Staten skal ikke krenke # respektere # oppfylle|vedta|måle
Staten skal bygge skole # oppfylle # respektere|dømme|velge
Binde seg formelt # ratifisere # sanksjonere|annullere|sensurere
Alltid forbudt # tortur # streik|kritikk|valg`
});

/* ============================== KONFLIKT ============================== */
FIG.akt = () => F.tabell([["Aktør", "Hva vil de?", "Hva har de å tape?"], ["Kommunen", "inntekter og arbeidsplasser", "tillit hos velgerne"], ["Grunneierne", "leie ut jorda", "utsikt og ro"], ["Reindriften", "beiteland", "levevei og kultur"], ["Kraftselskapet", "bygge vindmøller", "investeringen"], ["Beboerne", "billig strøm, vakker natur", "helse og boligpris"]]);
FIG.trappKonflikt = () => F.svg(350, 200, [["Uenighet", 24, 150, "gronn"], ["Harde ord", 104, 118, "gul"], ["Tap av tillit", 184, 86, "oransje"], ["Fiender", 264, 54, "rod"]].map(([t, x, y, f], i) => A.inn(`<rect x="${x - 14}" y="${y}" width="80" height="${180 - y}" rx="6" fill="${FARGE[f]}" fill-opacity=".25" stroke="${FARGE[f]}" stroke-width="2.5"/>` + F.tx(x + 26, y - 8, t, { s: 13 }), i * .5)).join("") + F.tx(175, 194, "Konflikten vokser", { s: 13, v: 600 }));
FIG.vannkonflikt = () => F.svg(350, 210, `<path d="M120 10 C130 50 90 80 120 110 S 180 160 150 200" fill="none" stroke="${FARGE.bla}" stroke-width="12" stroke-linecap="round" opacity=".55"/>` + `<line x1="20" y1="104" x2="330" y2="104" stroke="${FARGE.graa}" stroke-width="2.5" stroke-dasharray="7 6"/>` + F.tx(250, 46, "Land A (oppstrøms)", { s: 14 }) + F.tx(250, 64, "bygger demning", { s: 13, v: 600 }) + F.tx(250, 156, "Land B (nedstrøms)", { s: 14 }) + F.tx(250, 174, "trenger vann til jordbruk", { s: 13, v: 600 }) + F.tx(56, 60, "Elva", { s: 14, f: "bla" }));
FIG.meninger = () => F.kilde("Bygda har fått plan om hyttefelt med 400 tomter. Rørleggeren sier ja, for han trenger oppdrag. Bonden er redd for vannet i brønnen. Butikken håper på flere kunder. En familie som har bodd i lia i fem generasjoner, sier: Ingen spurte oss.", { slag: "avis", hvem: "Lokalavis", naar: "laget for oppgaven" });
samf({
  id: "sf11s-konflikt", navn: "Konflikter og hvem de rammer", ikon: "⚖️", om: "Utforsk en konflikt: aktører, interesser, nivåer, ulike konsekvenser og veier ut.",
  forklar: () => [
    { t: "En **konflikt** oppstår når noen har mål som ikke kan oppfylles samtidig, eller tror det. Konflikter er normale. Det avgjørende er hvordan de håndteres. De kan være **lokale** (hytter i lia), **nasjonale** (alderspensjon) eller **globale** (krig, vannmangel).", f: spalter([["Lokalt", "gronn", ["Vei, skole, hyttefelt"]], ["Nasjonalt", "bla", ["Skatt, velferd, energi"]], ["Globalt", "oransje", ["Krig, klima, flukt"]]]) },
    { t: "**Start med aktørene.** Hvem er med, hvem snakker for dem, hva vil de, og hva har de å tape? Skill mellom **posisjonen** (det de sier de vil) og **interessen** (hvorfor de vil det). Ofte finnes det en løsning når interessene kommer fram.", f: FIG.akt() },
    { t: "**Spør etter årsakene:** ressurser, makt, verdier, identitet og manglende tillit. Se også på bakgrunnen: Hva skjedde før? Konflikter kan trappes opp trinn for trinn, og det er lettest å snu tidlig.", f: FIG.trappKonflikt() },
    { t: "**Konsekvensene er ulikt fordelt.** De som har minst makt, blir ofte hardest rammet. Undersøk virkninger for alder, kjønn, inntekt, bosted og minoriteter, på kort og lang sikt. Spør: Hvem slapp til, og hvem ble ikke hørt?", f: FIG.meninger() },
    { t: "**Veier ut:** forhandling, mekling, avstemning, domstol, ny lov, sanksjoner og i ytterste fall makt. Internasjonale konflikter kan løses gjennom FN, og krigens regler i **folkeretten** skal verne sivile.", f: FIG.vannkonflikt() },
    { t: "**Pass på:** Vær forsiktig med fortellinger der én side bare er god og den andre bare er ond, og skill mellom forklaring og unnskyldning. Du kan forklare hvorfor noe skjedde, uten å si at det var riktig. Overgrep må kalles overgrep uansett hvem som gjør dem." }
  ],
  B: `1 # aktør # en person, gruppe eller stat som er med i en konflikt # aktøren|aktører
1 # kompromiss # en løsning der alle gir seg litt # kompromisset
1 # interessekonflikt # at noen vil ha ulike ting som ikke kan oppfylles samtidig # =
2 # mekling # hjelp fra en nøytral tredjepart for å bli enige # meklingen
2 # flyktning # en person som har måttet forlate landet sitt av frykt for forfølgelse # flyktninger
2 # folkerett # regler som gjelder mellom stater, blant annet i krig # folkeretten
2 # sanksjon # et tiltak for å presse en stat, for eksempel handelsstans # sanksjoner
3 # internt fordrevet # en person på flukt i sitt eget land # internt fordrevne
3 # eskalering # at en konflikt trappes opp # eskaleringen
3 # stedfortrederkrig # at stormakter støtter hver sin side i en krig andre utkjemper # =
4 # legitim interesse # et ønske det er rettferdig å ta hensyn til # legitime interesser
4 # konfliktanalyse # å undersøke aktører, årsaker, dynamikk og følger systematisk # =
4 # humanitær korridor # en trygg vei for hjelp eller sivile ut av et område i krig # =`,
  Q: `1 # Hva er en aktør i en konflikt? # En gruppe eller person som er med # En som leser om saken|En tidslinje over det som skjedde|En lov som er brutt # En aktør kan være en privatperson, et selskap, en organisasjon eller en stat.
1 # Hva er et kompromiss? # Alle gir seg litt # Den ene får alt|Ingen får noe|Alle taper like mye av ren tilfeldighet # Det er en vanlig løsning i politikken.
1 # Hvilken konflikt er lokal? # Uenighet om en ny gang- og sykkelvei # Krig mellom to stater|Klimaendringer i Stillehavet|En handelsavtale mellom kontinenter # Den berører først og fremst folk i ett område.
1 # Hva gjør en mekler? # Hjelper partene å snakke sammen # Dømmer den ene parten til straff|Velger side fra starten|Betaler partene for å bli enige # En mekler skal være nøytral.
1 # Hva heter det når en person flykter innenfor sitt eget land? # Internt fordrevet # Turist|Arbeidsinnvandrer|Statsløs # De er ofte flere enn dem som krysser en grense.
1 # Hvilken aktør er vanlig i en konflikt mellom stater? # En regjering # En idrettsklubb|Et borettslag|En skoleklasse # Også organisasjoner, selskaper og væpnede grupper kan være med.
1 # Hvorfor er det ikke alltid galt med konflikter? # De kan føre til bedre løsninger # De løser seg alltid av seg selv|De er morsomme å se på|De er forbudt i fredstid # Mange rettigheter i dag kommer fra konflikter som ble håndtert på en fredelig måte.
2 # Hvem kan tape både levevei og kultur på vindmøllene, ifølge tabellen? # Reindriften # Kraftselskapet|Kommunen|Grunneierne # Kultur og levevei lar seg vanskelig erstatte med en sum penger. Også andre har noe å tape: Grunneierne kan miste utsikt og ro. # Let i den siste kolonnen. # akt
2 # Hvem i avissaken uttrykker at prosessen har vært urettferdig? # Familien i lia # Rørleggeren|Butikken|Avisens journalist # «Ingen spurte oss» handler ikke om hytter, men om å ha blitt overhørt. # Hvem snakker om å bli spurt? # meninger
2 # Hva er interessen til bonden i avissaken? # Rent vann i brønnen # Flere kunder i bygda|Å kunne selge tomter|Mer snø om vinteren # Å si nei til planen er posisjonen. Interessen er vannet. # Hva er grunnen bak motstanden? # meninger
2 # Hvor i konflikttrappen er det lettest å gripe inn? # Tidlig, mens det bare er uenighet # Sist, når partene er fiender|Midt i en krig|Etter at alt er over # Da har partene fortsatt tillit til hverandre. # Hva er lavest på trappen? # trappKonflikt
2 # Hvilken interesse har land B i konflikten om elva? # Nok vann til maten # Å bygge høyere fjell|Å få grensen flyttet tilfeldig|Å hindre at det regner # Land A kan ha gode grunner, som elektrisk kraft, og likevel skade land B. # # vannkonflikt
2 # Hvilket tiltak ville best forebygge vannkonflikten på figuren? # En avtale om hvor mye vann som skal slippes gjennom # At begge land bygger høyere murer|At land B slutter med alt jordbruk|At elva får et nytt navn # Slike avtaler finnes for flere store elver. De blir vanskeligere å holde når klimaet endrer seg. # # vannkonflikt
2 # Hvorfor verner krigens regler sivile? # Sivile skal ikke være mål # Sivile er alltid ansvarlige for krigen|Krigen blir da kortere|Sivile skal betale for krigen # Genèvekonvensjonene fra 1949 forplikter partene til å skille mellom stridende og sivile.
3 # Hva er forskjellen på en posisjon og en interesse? # Posisjonen er kravet, interessen er grunnen bak # Posisjonen er løgn, interessen er sann|Posisjonen gjelder penger, interessen makt|Det er ingen forskjell # To søsken vil ha den samme appelsinen. Den ene vil ha saften, den andre skallet til kake. Da kan begge få alt de trenger.
3 # Hvorfor blir noen grupper hardere rammet av en konflikt enn andre? # De har mindre makt og færre ressurser # De har gjort noe for å fortjene det|De liker konflikter bedre|De bor alltid lengst unna # Barn, eldre, fattige og minoriteter har ofte færre muligheter til å flytte, betale seg ut eller bli hørt.
3 # Hvilket spørsmål avslører en skjult aktør i en lokal konflikt? # Hvem finansierer annonsene? # Hvor mange innbyggere har kommunen?|Når ble kirken bygd?|Hva het forrige ordfører? # Penger og interesser kan komme fra selskaper eller organisasjoner utenfor bygda.
3 # Hva skjer ofte når konflikten går fra sak til person? # Den blir vanskeligere å løse # Den løses raskere|Den blir mindre alvorlig|Den slutter å handle om makt # «Du er en løgner» er vanskeligere å komme tilbake fra enn «planen er for dyr».
3 # Hvorfor bør kilder i en konflikt vurderes særlig nøye? # Partene har interesse av å framstille seg godt # Alle kilder i konflikter er falske|Bare den ene siden kan lese|Journalister dekker ikke konflikter # Krig og kamp om opinionen gjør at informasjon blir et våpen. Sammenlign flere uavhengige kilder.
3 # Hva er den viktigste forskjellen på en flyktning og en arbeidsinnvandrer etter folkeretten? # Flyktningen flykter fra forfølgelse # Arbeidsinnvandreren har aldri pass|Flyktningen må komme fra Europa|Arbeidsinnvandreren har mer rett til vern # Flyktningkonvensjonen fra 1951 gir flyktninger særlig vern. I praksis kan en person ha flere grunner til å reise.
3 # Hvordan kan en konflikt i ett land påvirke priser i Norge? # Handel med viktige varer kan stoppe opp # Norge stenger da alle butikker|Kursen på krona blir låst|Norge slutter å eksportere # Korn, gass og gjødsel er eksempler. Dyrere mat rammer hardest i fattige land.
4 # En kommune vurderer hyttefelt. Hvilken framgangsmåte gir best innsikt i hvem som rammes? # Å kartlegge følger for ulike grupper # Å spørre bare de som eier tomter|Å la ordføreren avgjøre alene|Å telle hvor mange som er på folkemøtet # De som ikke møter, som unge, sesongarbeidere eller folk uten eiendom, kan likevel være berørt.
4 # Et selskap lover arbeidsplasser og en gave til idrettslaget. Hva bør en kritisk borger spørre? # Hva får selskapet igjen, og hva skjer etterpå? # Om gaven har fin innpakning|Om idrettslaget liker sport|Om navnet på selskapet er kjent # Å se på hvem som får hva og når, gjør det lettere å forstå hvorfor meninger endrer seg.
4 # Hvorfor kan en våpenhvile være skjør? # Årsakene til konflikten er ikke løst # Soldater får ikke lov til å hvile|Den er alltid ulovlig|Den gjelder bare om vinteren # Fred krever ofte avtaler om makt, ressurser, retur og hvem som skal stilles til ansvar.
4 # Hvorfor er sanksjoner omstridt? # De kan ramme vanlige folk mer enn lederne # De er det samme som krig|De virker alltid med en gang|Bare Norge bruker dem # Tilhengere mener at de er et fredelig middel som kan stanse overgrep. Målrettede sanksjoner skal ramme enkeltpersoner.
4 # Hva er den beste innvendingen mot utsagnet «alle er like skyldige»? # Ansvar kan være ulikt fordelt # Ingen er noen gang skyldige|Bare de fattige har ansvar|Skyld kan bare bestemmes av vinneren # Å være nyansert betyr ikke å si at alle har like stort ansvar. Historikere og domstoler undersøker handlinger og beslutninger.
5 # En elev skal drøfte en konflikt om sykehusnedleggelse. Hvilken disposisjon er best? # Bakgrunn, aktører og interesser, følger for ulike grupper, vurdering av løsninger # Egen mening, flere egne meninger, konklusjon|Historien til hele Norge siden vikingtiden|En liste over alle sykehus i landet # Drøfting krever flere syn, og en konklusjon som bygger på det du har vist.
5 # Klimaendringer rammer en øystat hardere enn landet som slipper ut mest. Hvilket begrep passer best? # Global ulikhet i ansvar og sårbarhet # Naturlig tilfeldighet|Kulturell assimilering|Handelsoverskudd # Øystater har små utslipp, men lite land over havet. I Parisavtalen er det avtalt at rike land skal bidra med støtte.
5 # To naboer krangler om en hekk. Hva kan konfliktforskning lære dem som også gjelder for stater? # At interesser er lettere å forene enn krav # At den største alltid har rett|At avtaler bør brytes først|At stillhet løser alt # Forskjellen er at stater kan bruke våpen og har ingen over seg som kan tvinge dem på samme måte. Derfor trengs avtaler, FN og diplomati.`,
  P: `1 # En konflikt kan løses uten at noen vinner alt. # En konflikt slutter først når den ene har tapt alt.
1 # Selskaper kan være aktører i en konflikt. # Bare stater kan være aktører i en konflikt.
2 # Folk på flukt i sitt eget land er internt fordrevne. # Alle som flytter til et annet land, er flyktninger.
2 # Meklere skal være nøytrale. # En mekler skal støtte den sterkeste.
3 # Ulike grupper kan oppleve samme konflikt ulikt. # En konflikt har samme virkning på alle.
3 # Å forklare en handling er ikke å forsvare den. # Hvis man kan forklare noe, var det riktig.
4 # Krigens regler gjelder begge parter. # Den som ble angrepet, trenger ikke følge krigens regler.
4 # Prosessen kan bety like mye som resultatet. # Folk bryr seg bare om hvem som vinner til slutt.
5 # Nyansert betyr ikke at alle har likt ansvar. # Den som er nyansert, må fordele skylden likt.`,
  R: `123 # Sett trinnene i konflikttrappen i rekkefølge fra lavest til høyest. # Vi er uenige om saken|Vi begynner å skylde på hverandre|Vi stoler ikke på hverandre|Vi ser på hverandre som fiender # Jo høyere opp, desto mer hjelp trengs for å komme ned igjen.
45 # Sett stegene i en god konfliktanalyse i rekkefølge. # Avgrense saken|Kartlegge aktørene|Finne interesser og årsaker|Vurdere følger for ulike grupper|Drøfte mulige løsninger # Rekkefølgen er ikke en lov, men uten aktørene blir det vanskelig å vurdere følgene.`,
  A: `23 # Koble årsaken til eksempelet. # ressurser = To land vil bruke den samme elva|makt = To partier vil styre samme by|identitet = En gruppe får ikke bruke sitt eget språk|verdier = Folk er uenige om aktiv dødshjelp|manglende tillit = En avtale ble brutt i fjor
45 # Koble virkemiddelet til hovedproblemet det skal løse. # mekling = partene snakker ikke sammen|domstol = partene er uenige om hva loven sier|sanksjoner = en stat bryter folkeretten|folkemøte = innbyggere føler seg oversett|sannhetskommisjon = gamle overgrep er ikke anerkjent`,
  Y: `1 # En person eller gruppe som er med i konflikten, er en [aktør|konklusjon|kilde]. Når alle gir seg litt, blir det et [kompromiss|angrep|ultimatum]. # Kompromisser er vanlige i politikken.
2 # Den som krysser en grense av frykt for forfølgelse, kan være [flyktning|turist|pendler]. Den som flykter i eget land, er [internt fordrevet|statsløs|utvandrer]. # Skillet har betydning for hvilke regler som gjelder.
34 # Når en konflikt trappes opp, kalles det [eskalering|mekling|sanksjon]. Å se på hvem som får hva, er å undersøke [interesser|statsformer|normer]. # Eskalering kan komme av at noen føler seg truet.
5 # Å spørre hvem som tjener og taper på en løsning, er å undersøke [fordelingsvirkninger|statsformer|stemmerett]. Når en gruppe ikke er med i samtalen, mangler [representasjon|folkerett|eksport]. # Begge deler er nyttige i drøftinger.`,
  M: `23 # Trykk på setningen som viser en interesse, ikke en posisjon. # Vi krever at skolen forblir åpen.|*Vi er redde for at småbarna får for lang reisevei.|Vi stemmer nei til alle forslag.|Vi møtes igjen på torsdag. # Interessen er grunnen bak kravet. Den åpner for flere løsninger, som skolebuss.
45 # Trykk på setningen som viser at noen er blitt oversett. # Alle foreldre fikk en undersøkelse på e-post.|*De som ikke har norsk som førstespråk, oppdaget saken først da vedtaket var gjort.|Undersøkelsen var frivillig.|Kommunen ventet i to uker på svar. # Når en gruppe ikke har like god tilgang til informasjon, blir ikke prosessen like rettferdig, selv om den er formelt riktig.`,
  S: [
    { g: "123", sp: "På hvilket nivå er konflikten først og fremst?", k: ["Lokalt", "Nasjonalt", "Globalt"], hint: "Hvem må være med på løsningen: folk i kommunen, landet eller flere land?", t: `0 # Et boligområde vil ha lavere fartsgrense # Angår først og fremst nærområdet
0 # Skolegården skal bygges om # Lokalt
0 # Kulturhuset stenges for å spare penger # Kommunalt vedtak
0 # En lokal fotballbane blir til parkering # Lokalt
1 # Uenighet om nivået på alderspensjonen # Stortinget bestemmer
1 # Uenighet om statens bruk av oljepenger # Nasjonal politikk
1 # Streik blant ansatte på alle sykehus i landet # Gjelder hele landet
1 # Uenighet om hvor mange elever det skal være per lærer i loven # Nasjonal lov
2 # Fiskekvoter i havet mellom flere land # Krever avtale mellom stater
2 # Utslipp av klimagasser # Rammer hele verden
2 # Tilgang til medisiner i en pandemi # Krever samarbeid mellom land
2 # Uenighet om regler for skip i internasjonalt farvann # Krever avtaler mellom stater` },
    { g: "345", sp: "Hvem blir trolig mest påvirket negativt?", sp1: "Hvem rammes trolig hardest?", k: ["Unge", "Eldre", "De med lav inntekt"], hint: "Tenk på hvem som bruker tilbudet, og hvem som har færrest alternativer.", t: `0 # Skateparken og fritidsklubben blir stengt # Unge bruker tilbudet mest
0 # Lærlingplasser forsvinner i en krise # Mange er i starten av yrkeslivet
0 # Et krav om lang erfaring i alle stillinger # Unge har ikke hatt tid til å få det
1 # Den siste bussen til legesenteret legges ned i en bygd uten taxi # Mange eldre kjører ikke selv
1 # Et pleiehjem med lokale venner og kjente blir flyttet # Beboerne er eldre
1 # Alle offentlige tjenester blir bare tilgjengelige i en app # Færre eldre er digitale
2 # Maten blir mye dyrere, mens lønnen står stille # Mat er en større del av utgiftene
2 # Leien øker raskere enn lønningene # Mange har få alternativer
2 # Strømprisen dobles, og støtten blir borte # Regningen tar en større del av inntekten` }
  ],
  rask: `Alle gir seg litt # kompromiss # sanksjon|streik|seier
Nøytral hjelp # mekling # reklame|eskalering|lobby
Trappes opp # eskalering # mekling|våpenhvile|sanksjon
Gruppe som er med # aktør # kilde|leser|dommer
Regler mellom stater # folkerett # husregler|skattelov|tariff
Handelsstans # sanksjon # kompromiss|mekling|valg
Rett til vern mot fare # flyktning # turist|pendler|gründer
Flukt i eget land # internt # statsløst|frivillig|midlertidig
Stormakter i bakgrunnen # stedfortreder # kompromiss|protest|streik
Avtaler om krig, 1949 # Genève # Paris|Kyoto|Schengen`
});

/* ============================== VEKST, LEVESTANDARD, LIVSKVALITET ============================== */
FIG.bnphdi = () => F.tabell([["Tenkt land", "BNP per innbygger", "Forventet levealder", "Skoleår"], ["Land A", "60 000 dollar", "74 år", "11"], ["Land B", "20 000 dollar", "78 år", "13"], ["Land C", "5 000 dollar", "68 år", "8"]]);
FIG.fattigdom = () => F.soyler([["1990", 44, "bla"], ["2025", 10, "gronn"]], { enhet: "% av verdens befolkning i ekstrem fattigdom (omtrent)" });
FIG.smultring = () => F.svg(350, 244, `<circle cx="175" cy="112" r="88" fill="${FARGE.gronn}" fill-opacity=".22"/><circle cx="175" cy="112" r="88" fill="none" stroke="${FARGE.gronn}" stroke-width="3"/><circle cx="175" cy="112" r="40" fill="var(--kort)" stroke="${FARGE.oransje}" stroke-width="3"/>` + F.tx(175, 117, "Hullet", { s: 14 }) + F.tx(175, 46, "Trygt og", { s: 13 }) + F.tx(175, 62, "rettferdig rom", { s: 13 }) + F.tx(175, 218, "Indre kant: sosialt gulv", { s: 13, v: 600 }) + F.tx(175, 236, "Ytre kant: økologisk tak", { s: 13, v: 600 }));
FIG.tokrumer = () => F.tabell([["Tenkt land", "BNP per innbygger", "Fornøyd (0–10)"], ["1990", "20 000", "6,2"], ["2005", "36 000", "7,0"], ["2020", "55 000", "7,1"]]);
samf({
  id: "sf11s-vekst", navn: "Vekst, levestandard og livskvalitet", ikon: "📈", om: "Hva BNP måler og ikke måler, hvorfor fattigdom har falt, og om vekst kan bli bærekraftig.",
  forklar: () => [
    { t: "**BNP** (bruttonasjonalprodukt) er verdien av alle ferdige varer og tjenester et land produserer i løpet av et år. Deler vi på antall innbyggere, kan land sammenlignes. **Økonomisk vekst** er at BNP øker. Vi må trekke fra prisøkning for å få **realvekst**.", f: F.flyt(["Alt som lages i landet", "Minus innsatsvarer", "BNP", "Delt på innbyggere"], { farger: ["bla", "graa", "gronn", "turkis"] }) },
    { t: "**Levestandard** er materielle forhold: inntekt, bolig, helse og utdanning. **Livskvalitet** er hvordan livet oppleves: trygghet, venner, mening, frihet og helse. Et land kan ha høyt BNP og likevel dårlige forhold for mange.", f: FIG.bnphdi() },
    { t: "**Vekst har løftet mange.** I 1990 levde rundt 44 prosent av verdens befolkning i ekstrem fattigdom, etter Verdensbankens grense på 3 dollar per dag. I 2025 var det rundt 10 prosent, men det var fortsatt over 800 millioner mennesker. Mye av framgangen skjedde i Asia, særlig i Kina.", f: FIG.fattigdom() },
    { t: "**BNP har svakheter.** Det måler ikke ulønnet omsorgsarbeid, fordeling, natur som ødelegges, eller hvor fornøyde folk er. FN bruker derfor **HDI**, en indeks for levealder, utdanning og inntekt. Norge ligger i toppen, sammen med blant andre Island og Sveits.", f: FIG.tokrumer() },
    { t: "**Bærekraftig utvikling** er å dekke behovene i dag uten å ødelegge for dem som kommer etter. Det har en sosial, en økonomisk og en miljømessig side. Noen mener at grønn teknologi kan gi **grønn vekst**. Andre mener at rike land må bruke mindre, altså **nedvekst**. Økonomen Kate Raworth bruker en smultring for å vise rommet mellom for lite og for mye.", f: FIG.smultring() },
    { t: "**Pass på:** Et gjennomsnitt kan skjule store forskjeller. Høyt BNP per innbygger sier ikke hvem som får pengene. Og to ting som stiger sammen, trenger ikke å ha samme årsak: Land kan få høyere levealder både fordi de blir rikere og fordi de bygger ut skole og helse." }
  ],
  B: `1 # BNP # verdien av alle varer og tjenester et land produserer på et år # bruttonasjonalprodukt|bruttonasjonalproduktet
1 # økonomisk vekst # at et land produserer mer enn før # vekst
1 # levestandard # hvor godt folk har det med inntekt, bolig, helse og skole # levestandarden
1 # livskvalitet # hvordan livet oppleves, med trygghet, helse og mening # livskvaliteten
2 # HDI # en indeks for levealder, utdanning og inntekt # indeksen for menneskelig utvikling|human development index
2 # bærekraftig utvikling # å dekke behovene i dag uten å ødelegge for kommende generasjoner # =
2 # ekstrem fattigdom # å leve under et svært lavt beløp per dag, i 2025 satt til 3 dollar # =
2 # inflasjon # at prisene stiger over tid # inflasjonen
3 # realvekst # vekst når prisøkningen er trukket fra # =
3 # økologisk fotavtrykk # hvor mye natur en person eller et land bruker # fotavtrykk
3 # frikobling # at økonomien vokser mens utslippene går ned # dekobling
4 # nedvekst # tanken om at rike land bør bruke mindre ressurser og ikke jage vekst # =
4 # grønn vekst # økonomisk vekst med mindre belastning på naturen # =
4 # eksternalitet # en kostnad eller nytte som treffer andre enn dem som handler # eksternaliteter`,
  Q: `1 # Hva måler BNP? # Verdien av det et land produserer # Hvor lykkelige innbyggerne er|Hvor mye natur et land har|Hvor mange innbyggere som arbeider # BNP måler økonomisk aktivitet på ett år.
1 # Hva betyr BNP per innbygger? # BNP delt på antall innbyggere # BNP ganget med antall innbyggere|Lønnen til en gjennomsnittlig arbeider|Skatten hver innbygger betaler # Det er et gjennomsnitt, og sier ikke hvor jevnt det er fordelt.
1 # Hva handler livskvalitet om? # Hvordan livet oppleves # Bare hvor mye penger du har|Bare hvor stor bolig du har|Bare hvor lenge du arbeider # Trygghet, helse, venner og mening betyr mye.
1 # Hva er de tre delene i bærekraftig utvikling? # Sosial, økonomisk og miljømessig # Lokal, nasjonal og global|Fast, flytende og gass|Fortid, nåtid og framtid # Alle tre må tas hensyn til samtidig.
1 # Hvor mange bærekraftsmål har FN? # 17 # 3|10|100 # Målene ble vedtatt i 2015 og skal nås innen 2030.
1 # Hva er inflasjon? # At prisene stiger # At prisene faller|At lønningene er like|At flere får arbeid # Når prisene stiger mer enn lønnen, får du mindre for pengene.
1 # Hva inngår i HDI? # Levealder, utdanning og inntekt # Snø, regn og temperatur|Antall biler, båter og fly|Partier, valg og aviser # Derfor kan et land med middels inntekt få en bedre plass hvis folk lever lenge og går lenge på skole.
2 # Hvilket land har høyest levestandard ut fra levealder og skolegang? # Land B # Land A|Land C|Alle er like # Land A har tre ganger så høyt BNP, men dårligere tall for helse og skole. # Hvem har høyest levealder og flest skoleår? # bnphdi
2 # Hva viser sammenligningen av land A og land B best? # Penger alene avgjør ikke hvordan folk har det # Rike land har alltid den beste folkehelsen|Skolegang gjør landet fattigere|BNP og levealder er samme tall # Fordeling, offentlige tjenester og prioriteringer betyr også mye. # # bnphdi
2 # Hvor stor del av verden levde i ekstrem fattigdom i 1990? # Litt under halvparten # Nesten alle|Under en tidel|Tre av fire # Rundt 44 prosent, etter en grense på 3 dollar per dag. # Les av den første søylen. # fattigdom
2 # Hva kan diagrammet om fattigdom ikke vise alene? # Hvorfor andelen har falt # Om andelen har falt|Hvor stor andel det var i 1990|Hvilket år som er sist # For å forstå årsakene trenger vi flere kilder, for eksempel om vekst i Asia, handel, skole og politikk. # # fattigdom
2 # Hva skjedde med tilfredsheten i det tenkte landet fra 2005 til 2020? # Den økte nesten ikke # Den doblet seg|Den falt til null|Den fulgte BNP helt nøyaktig # BNP økte med over halvparten, mens tilfredsheten gikk fra 7,0 til 7,1. # Sammenlign de to nederste radene. # tokrumer
2 # Hvilken forklaring passer best til tabellen om tilfredshet? # Penger betyr mest når man har lite # Rike mennesker lyver om livet sitt|BNP måles feil i alle land|Lykke kan ikke måles med tall # Forskere er uenige om hvor sterk sammenhengen er, men mange finner at effekten av mer penger blir mindre når grunnbehovene er dekket. # # tokrumer
2 # Hvorfor bruker man realvekst i stedet for vanlig vekst? # For å ta hensyn til prisøkningen # For å ta med svart arbeid|For å fjerne eksporten|For å gjøre tallet større # Hvis BNP øker med 5 prosent og prisene med 3, er realveksten omtrent 2 prosent.
3 # Hva ligger i midten av smultringen til Raworth? # Mangel på grunnleggende ting # For mye forbruk|Verdens rikeste land|Økonomisk vekst uten grenser # Målet er å komme ut av hullet uten å gå utenfor ytterkanten. # Hva slags «gulv» er den indre kanten? # smultring
3 # Hva betyr det å gå utenfor ytterkanten av smultringen? # Naturen belastes mer enn den tåler # Alle i landet har nok å spise og drikke|Landet har høyt BNP|Fattigdommen er borte # Modellen legger inn grenser for blant annet klima, ferskvann og artsmangfold. # # smultring
3 # Hvorfor blir et omsorgsyrke regnet inn i BNP, men ikke den samme omsorgen for egne foreldre? # BNP måler stort sett det som omsettes for penger # Omsorg hjemme regnes som fritid i norsk lov|Eldre teller ikke med blant innbyggerne|Staten har glemt å måle det # Derfor kan BNP øke når arbeid flyttes fra hjem til marked, selv om samme arbeid blir gjort.
3 # Hvorfor kan et oljeutslipp faktisk øke BNP? # Opprydding og reparasjoner er økonomisk aktivitet # Oljen blir mer verdt etter at den har ligget i havet|Prisen på fisk blir satt av staten|Utslipp regnes som eksport # Eksempelet brukes ofte for å vise at BNP ikke skiller mellom nyttig og skadelig aktivitet.
3 # Hva er et argument FOR vekst i fattige land? # Mer penger til mat, skole og helse # Rike land blir fattigere av det over tid|Miljøet blir automatisk bedre|Befolkningen slutter å arbeide # Mange mener derfor at det er rike land som må redusere belastningen på naturen først.
3 # Hva betyr frikobling? # Økonomien vokser mens utslippene faller # Et land bryter alle handelsavtaler|Innbyggerne kobler seg av internett|Energiprisene fryses ved lov # Noen land har klart det i en periode. Uenigheten gjelder om det går raskt nok, og om utslipp er flyttet til andre land.
3 # Hvorfor kan et høyt BNP per innbygger skjule fattigdom? # Gjennomsnitt sier ikke noe om fordelingen # BNP måler bare det staten bruker penger på|Fattige blir ikke regnet med|Rike land har ingen fattige # Derfor må man også se på for eksempel Gini-indeksen og andelen med lav inntekt.
4 # Et land hugger ned regnskog og får 8 prosent vekst. Hvilken vurdering er best? # Inntekten nå må veies mot tap på sikt # Veksten er bare et gode for alle|All hogst er ulovlig etter FN|Vekst har ingen sammenheng med natur # Hvem som tjener, hvem som lever av skogen, og hva karbonet betyr for klimaet, hører med i vurderingen.
4 # Hvorfor er land uenige i klimaforhandlinger om hvem som bør kutte mest? # De har ulikt ansvar, ulik evne og ulike behov # De får ikke vite hvor store utslipp andre land har|Bare små land har utslipp av betydning|FN forbyr dem å bli enige # Prinsippet om «felles, men differensiert ansvar» skal ta hensyn til dette. Hvor linjen bør gå, er omstridt.
4 # Hva er den viktigste innvendingen mot nedvekst? # Mindre vekst kan gå ut over arbeid og velferd # Nedvekst gir mer forurensning enn vekst gjør|Nedvekst er ulovlig etter EØS-avtalen|Nedvekst betyr at alle blir rike # Tilhengerne svarer at arbeid kan deles, og at velferd ikke trenger å måles i forbruk.
4 # Hva er den viktigste innvendingen mot grønn vekst? # Teknologien kan komme for sent eller flytte problemene # Den gjør vann farlig å drikke|Den er bare en gammel tradisjon|Den gir ingen jobber noe sted # Tilhengerne svarer at sol, vind og bedre bruk av ressurser har blitt billigere på kort tid.
4 # Hvorfor bør vi bruke flere mål på framgang, ikke bare ett? # Hvert mål viser og skjuler noe # Da slipper vi å samle inn tall|Ett mål er alltid feil|Flere mål gjør alle land like # BNP, HDI, ulikhet, utslipp og livskvalitet svarer på forskjellige spørsmål.
5 # En norsk by vil bli «mer bærekraftig» ved å flytte forurensende produksjon til et annet land. Hva er problemet? # Utslippene er bare flyttet # Byen får for mange arbeidsplasser|Klimaet er annerledes i andre land|Produksjonen blir alltid renere # Man kan regne utslipp der varer lages, eller der de brukes. Da kan bildet av rike land endres mye.
5 # Et rikt og et fattig land skal begge ha «bærekraftig vekst». Hvorfor kan det bety ulike ting? # De starter fra ulike behov og ulikt forbruk # Bærekraftsmålene gjelder bare fattige land|Rike land har ingen ansvar for naturen|Fattige land har ikke natur å ta vare på # For det ene kan strøm til skolene være viktigst, for det andre mindre forbruk og avfall.
5 # Du leser: «Landet har doblet BNP på tjue år, altså har alle fått det bedre.» Hva mangler i argumentet? # Fordeling, priser og livskvalitet # Navnet på landets myntenhet|Antallet fjell i landet|Temperaturen i hovedstaden # Spør: Er det realvekst? Hvem fikk økningen? Hva kostet det i helse og natur?`,
  P: `1 # BNP er et mål på økonomisk aktivitet. # BNP måler hvor lykkelige folk er.
1 # Livskvalitet handler også om trygghet og venner. # Livskvalitet er bare inntekt.
2 # Andelen i ekstrem fattigdom har falt siden 1990. # Andelen i ekstrem fattigdom har økt siden 1990.
2 # HDI tar med helse og utdanning. # HDI måler bare penger.
3 # Et snitt sier ikke hvem som får pengene. # Når snittinntekten øker, får alle mer.
3 # Ulønnet arbeid regnes stort sett ikke med i BNP. # Alt arbeid hjemme er med i BNP.
4 # Folk er uenige om økonomien kan vokse for alltid. # Forskere er enige om at vekst alltid er bra.
4 # Vekst kan redusere fattigdom og samtidig belaste naturen. # Vekst har bare gode sider.
5 # Hvor utslipp blir regnet, påvirker bildet av hvem som har ansvar. # Utslipp kan bare regnes på én måte.`,
  R: `23 # Sett landene i rekkefølge etter BNP per innbygger, lavest først. # Land C: 5 000 dollar|Land D: 12 000 dollar|Land B: 20 000 dollar|Land A: 60 000 dollar # Rekkefølgen etter levealder kan bli en annen.
45 # Slik kan vekst gi bedre levekår i et fattig land. Sett leddene i rekkefølge. # Produksjonen øker|Flere får inntekt og betaler skatt|Staten bygger skoler og helsetilbud|Flere barn lever opp og får utdanning|Nye arbeidstakere har bedre kunnskap # Kjeden er ikke automatisk: Korrupsjon, krig eller svært skjev fordeling kan bryte den.`,
  A: `23 # Koble målet til det det forteller. # BNP per innbygger = gjennomsnittlig produksjon|HDI = levealder, utdanning og inntekt|Gini-indeks = hvor jevnt inntekten er fordelt|CO₂-utslipp = belastning på klimaet|livskvalitetsundersøkelse = hvor fornøyde folk er
45 # Koble synet til den beste begrunnelsen. # grønn vekst = teknologi gjør produksjonen renere|nedvekst = rike land bruker for mye av naturen|vekst først = fattige trenger inntekt før alt annet|global omfordeling = ressursene er skjevt fordelt mellom land|føre-var = usikkerhet er ingen grunn til å vente`,
  Y: `1 # BNP måler [produksjon|lykke|vær]. Deler vi på folketallet, får vi BNP per [innbygger|by|bil]. # Det gjør det lettere å sammenligne land av ulik størrelse.
2 # Bærekraftig utvikling skal dekke behovene i dag uten å ødelegge for [kommende|forrige|rike] generasjoner. Definisjonen kom i en rapport i [1987|1814|2021]. # Den ble laget av en FN-kommisjon ledet av Gro Harlem Brundtland.
34 # Når økonomien vokser og utslippene faller, kalles det [frikobling|inflasjon|nedvekst]. Vekst justert for priser er [realvekst|fotavtrykk|avkastning]. # Begge begreper brukes mye i debatten.
5 # Hvis vi regner utslipp der varene [brukes|produseres|lagres], får rike land med mye import ofte [høyere|lavere|ingen] utslipp enn i regnskapet der de lages. # De to regnskapene svarer på forskjellige spørsmål.`,
  M: `23 # Trykk på setningen som handler om livskvalitet, ikke BNP. # Eksporten økte med fire prosent.|Industrien investerte mer.|*Flere sier at de føler seg trygge når de går hjem om kvelden.|Verdien av produksjonen er høyere enn i fjor. # Trygghet er en opplevelse som ikke vises i BNP.
45 # Trykk på de to setningene som viser ulempene ved veksten i saken. # Fabrikken har skapt 2 000 arbeidsplasser.|*Fiskerne sier at elva er for skitten til å fiske i.|Byen har fått ny skole.|*Mange av arbeiderne har fått pusteproblemer.|Lønningene har økt med 20 prosent. # En god vurdering veier ulempene mot fordelene, og spør om hvem som får hva.`,
  S: [
    { g: "123", sp: "Sier dette mest om økonomi eller livskvalitet?", sp1: "Økonomi eller livskvalitet?", k: ["Økonomi", "Livskvalitet"], hint: "Handler det om produksjon og penger, eller om hvordan folk har det?", t: `0 # BNP økte med 2 prosent # Mål på produksjon
0 # Eksporten av fisk vokste # Handel
0 # Styringsrenten ble satt opp # Pengepolitikk
0 # Bedriftene investerte mer # Produksjon
0 # Statens inntekter fra skatt økte # Økonomi
1 # Folk føler at livet er meningsfullt # Opplevelse
1 # Flere har noen å snakke med # Sosiale forhold
1 # Søvnen er blitt bedre # Helse og trivsel
1 # Naboer stoler på hverandre # Trygghet og fellesskap
1 # Folk har tid til fritid # Balanse i livet` },
    { g: "345", sp: "Hvilken side av bærekraft gjelder tiltaket mest?", sp1: "Hvilken side av bærekraft?", k: ["Miljømessig", "Sosial", "Økonomisk"], hint: "Handler det om natur, om folk og rettferdighet eller om verdiskaping?", t: `0 # Verne et våtmarksområde # Natur
0 # Slutte med plast i fiskegarn # Hindre forurensning
0 # Bygge vindkraft i stedet for kullkraft # Mindre utslipp
1 # Gi alle barn grunnskole # Rettferdighet
1 # Trygge arbeidsforhold i tekstilfabrikker # Arbeidere
1 # Rent drikkevann i alle landsbyer # Helse
2 # Lån til små bedrifter i distriktene # Verdiskaping
2 # Øke eksporten av ferdige varer i stedet for råvarer # Verdiskaping
2 # Skaffe landet stabile inntekter av turisme # Inntekter` }
  ],
  X: [[[2, 3, 4, 5], 1.4, (r, n) => {
    if (n < 4) {
      const mill = r.av([4, 5, 8, 10, 20, 25, 50]), pers = r.av([3000, 5000, 8000, 12000, 20000, 30000, 45000, 60000]), bnp = mill * pers / 1000;
      return { type: "tall", sp: `Et tenkt land har ${mill} millioner innbyggere og et BNP på ${tall(bnp)} milliarder dollar. Hva er BNP per innbygger?`, svar: pers, enhet: "dollar", hint: "Del BNP på antall innbyggere. Én milliard er 1 000 millioner.", losning: `${tall(bnp)} milliarder er ${tall(bnp * 1000)} millioner. ${tall(bnp * 1000)} : ${mill} = ${tall(pers)} dollar per innbygger.` };
    }
    if (r.sjanse(.5)) {
      const v = r.hel(2, 6), p = r.hel(1, v + 2), re = v - p;
      return { type: "tall", sp: `Verdien av produksjonen i et land øker med ${v} %, mens prisene stiger med ${p} %. Hva er realveksten, omtrent, i prosent?`, svar: re, enhet: "%", hint: "Trekk prisøkningen fra den samlede veksten.", losning: `${v} − ${p} = ${tall(re)} %. ${re < 0 ? "Landet produserte altså mindre enn året før." : re === 0 ? "Landet produserte like mye som før, bare til høyere priser." : "Så mye mer ble faktisk produsert."}` };
    }
    const b = r.av([200, 400, 500, 800, 1000]), v = r.av([2, 3, 5, 10]), ny = b * (1 + v / 100);
    return { type: "tall", sp: `BNP i et tenkt land er ${b} milliarder kroner og vokser ${v} % i år. Folketallet er uendret. Hvor mange milliarder er BNP på etter veksten?`, svar: ny, enhet: "milliarder", hint: `Finn ${v} % av ${b}, og legg det til.`, losning: `${v} % av ${b} er ${tall(b * v / 100)}. ${b} + ${tall(b * v / 100)} = ${tall(ny)} milliarder kroner.` };
  }]],
  rask: `Mål på produksjon # BNP # HDI|Gini|KPI
Levealder, skole, inntekt # HDI # BNP|Gini|EMK
Fordeling av inntekt # Gini # BNP|HDI|CO₂
Prisene stiger # inflasjon # frikobling|vekst|nedvekst
FNs bærekraftsmål # 17 # 7|10|50
Vekst, mindre utslipp # frikobling # inflasjon|nedvekst|import
Vekst uten prisøkning # realvekst # inflasjon|avkastning|eksport
Bruke mindre # nedvekst # frikobling|inflasjon|realvekst
Bruk av natur # fotavtrykk # smultring|BNP|import
Brundtland-rapporten # 1987 # 1948|1969|2015
Hvordan livet oppleves # livskvalitet # levestandard|BNP|eksport`
});
}
