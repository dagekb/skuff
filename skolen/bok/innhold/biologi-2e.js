/* Biologi 2, kapittel 5. Arv. Mendels tall er fra artikkelen hans 1866 (5474 og 1850, 6022 og 2001, 315/101/108/32). Rynkete erter: Bhattacharyya m.fl. 1990. Genkartet: Sturtevant 1913. Fisher om Mendel 1936. Laksen: Barson m.fl. 2015 og Czorlich m.fl. 2018 (Tana). Kjikvadrattabellen er regnet ut. Familiene, krysningene i oppgavene og fiskene i kontingenstabellen er laget for boka. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
const vgllfig = () => diagram({ x: [0, 2, 1], xt: v => ["EE", "EL", "LL"][v], y: [0, 1.25, .25], xn: "genotype", yn: "flere år i havet enn EE", b: 540, h: 290, L: 58, serier: [{ p: [[0, 0], [1, .57], [2, .71]], f: ORANSJE, glatt: false, navn: "hunner", sted: [.62, .62] }, { p: [[0, 0], [1, .11], [2, 1.17]], f: BLA, glatt: false, navn: "hanner", sted: [1.5, .32] }], alt: "Linjer for hanner og hunner. Hunner med ett L-allel er nesten like lenge i havet som hunner med to. Hanner med ett L-allel kommer nesten like tidlig hjem som hanner uten" });
const kjikurve = (df = 3, kr = 7.81, xm = 14) => { const g = x => Math.pow(x, df / 2 - 1) * Math.exp(-x / 2), n = 280, d = xm / n; const p = Array.from({ length: n + 1 }, (_, i) => [i * d, i || df >= 2 ? g(i * d) : 0]); const sum = { 3: 2.50663, 2: 2, 4: 4 }[df], q = p.map(([x, y]) => [x, y / sum]); const mx = .26, X = x => 44 + x / xm * 560, Y = y => 212 - y / mx * 176, vei = l => l.map(([x, y], i) => `${i ? "L" : "M"}${rd(X(x))} ${rd(Y(y))}`).join(""); const h = q.filter(([x]) => x >= kr); return fig(640, 258, P(vei(h) + `L${rd(X(xm))} 212L${rd(X(h[0][0]))} 212Z`, "#f1b3a4", 0) + strek(vei(q), BLA, 3) + strek("M44 24V212H612", S, 2.2) + seri(8, i => TX(X(i * 2), 234, tall(i * 2), { s: 16, v: 500 }) + strek(`M${rd(X(i * 2))} 212v6`, S, 1.6)) + strek(`M${rd(X(kr))} 212V96`, ROD, 2.4, 'stroke-dasharray="6 5"') + TX(X(kr) + 8, 104, `kritisk verdi ${tall(kr)}`, { s: 18, a: "start", f: ROD }) + TX(X(kr) + 8, 130, "5 % av tilfellene havner her", { s: 17, a: "start", v: 500 }) + TX(612, 254, "verdien av χ²", { s: 17, a: "end" }) + TX(50, 18, "hvor ofte flaks alene gir verdien", { s: 17, a: "start" }), `Kurve over kjikvadratverdier når nullhypotesen er sann, med ${df} frihetsgrader. Fem prosent av arealet ligger til høyre for ${tall(kr)}`, 600); };
const genkart = l => { const X = v => 50 + v * 21; return fig(640, 128, strek(`M20 60H620`, "#9db7d6", 14) + l.map(([n, v, f]) => R(X(v) - 5, 42, 10, 36, f, 3, 1.8) + TX(X(v), 30, n, { s: 19 })).join("") + l.slice(1).map(([n, v], i) => { const u = l[i][1]; return strek(`M${X(u)} 92v10M${X(v)} 92v10M${X(u)} 97H${X(v)}`, S, 1.8) + TX((X(u) + X(v)) / 2, 122, `${tall(v - u)} cM`, { s: 17 }); }).join(""), "Et genkart: " + l.map(x => x[0]).join(", ") + " på rekke med avstandene i centimorgan", 600); };
const kobletfig = () => { const kr = (x, y, a, b, f) => R(x, y, 18, 92, f, 9, 2) + TX(x + 9, y + 28, a, { s: 17 }) + (b ? TX(x + 9, y + 74, b, { s: 17 }) : ""); const M = "#f0b7c4", F0 = "#b9d3ee"; return fig(640, 196, TX(140, 20, "ulike kromosomer", { s: 18 }) + kr(70, 38, "A", "", M) + kr(96, 38, "a", "", F0) + kr(166, 38, "B", "", M) + kr(192, 38, "b", "", F0) + TX(140, 156, "AB, Ab, aB og ab", { s: 18, v: 500 }) + TX(140, 182, "like ofte", { s: 18 }) + strek("M300 10V186", S, 1.2, 'stroke-dasharray="5 6" opacity=".5"') + TX(470, 20, "samme kromosom", { s: 18 }) + kr(444, 38, "A", "B", M) + kr(472, 38, "a", "b", F0) + TX(470, 156, "AB og ab ofte", { s: 18, v: 500 }) + TX(470, 182, "Ab og aB sjelden", { s: 18 }), "Til venstre ligger genene på ulike kromosomer, og alle fire kombinasjonene er like vanlige. Til høyre ligger de på samme kromosom, og AB og ab er mye vanligere enn Ab og aB", 600); };
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [

/* ==================== 5 ARV ==================== */
{ navn: "Arv", f: vgllfig(),
  laer: ["sette opp og tolke krysninger med ett og to gener", "kjenne igjen koblede gener og regne ut rekombinasjonsfrekvens", "forklare kjønnsbundet arv", "lese slektstavler, finne arvegang og regne ut sannsynligheter", "bruke kjikvadrattest på tellinger, og si hva resultatet betyr"],
  inn: [
    `Figuren viser noe merkelig. Laks har to utgaver av genet *vgll3*. **E** (for *early*) gjør at fisken kommer tidlig hjem fra havet, **L** (for *late*) at den blir lenge ute. Hver laks har to kopier av genet, og kan altså være EE, EL eller LL.

Se på dem i midten. Hunnene med én av hver oppfører seg nesten som LL. Hannene med én av hver oppfører seg nesten som EE. Samme gen, samme genotype, motsatt resultat.

Det er god biologi i det. En hunn tjener på å bli stor, for store hunner har mye mer rogn. En hann kan klare seg med å være liten og komme tidlig. Søsken med samme arv lever hvert sitt liv.

For å forstå hvordan to kopier av et gen blir til én egenskap, må vi begynne i en klosterhage.`
  ],
  del: [
  { navn: "Mendels regler", ferd: ["bi2-mendel"], antall: [2, 1, 1, 1, 1], inn: [
    `På 1850- og 60-tallet dyrket munken Gregor Mendel erter i hagen til klosteret i Brünn, dagens Brno i Tsjekkia. Han krysset planter med runde frø med planter med rynkete. *Alle* avkommene fikk runde frø. Så lot han dem bestøve seg selv. Nå dukket de rynkete opp igjen. Han telte 5474 runde og 1850 rynkete, nesten nøyaktig 3 : 1.

De fleste på den tiden trodde at arv var som å blande maling. Da skulle det rynkete vært borte for alltid, eller alle blitt litt rynkete. Mendel skjønte at arven må komme i *biter* som ikke blandes. Vi kaller dem gener.

### To av hvert

Hver plante har to **alleler** av hvert gen, ett fra hver forelder. **R** gir runde frø og er **dominant**: Ett er nok. **r** gir rynkete og er **recessivt**: Det må være to. RR og rr er **homozygote**. Rr er **heterozygot**.

Når kjønnscellene lages, skilles de to allelene, så hver celle får bare ett. Det er Mendels første lov. I dag vet vi at det er meiosen han så virkningen av.`,
    { f: F.krysning("Rr", "Rr"), t: "Rr × Rr. Genotypene er 1 : 2 : 1, fenotypene 3 : 1." },
    `Hva *er* egentlig en rynkete ert? I 1990 fant forskere svaret. Genet koder for et enzym som lager forgrenet stivelse. I r-utgaven har et stykke DNA satt seg midt i genet, så enzymet ikke virker. Frøet får da mindre stivelse og mer sukker. Sukker trekker til seg vann, og når erten tørker, skrumper den. Nå skjønner du også hvorfor R er dominant: Ett virkende gen lager nok enzym.`,
    { regel: "1. Skriv genotypen til foreldrene.\n2. Skriv kjønnscellene hver av dem kan lage.\n3. Fyll ut skjemaet.\n4. Tell genotyper, og oversett til fenotyper.\n\nHar du en plante med runde frø, og vil vite om den er RR eller Rr, krysser du den med rr. Det heter **testkrysning**. Blir ett eneste frø rynkete, er den Rr.", navn: "Slik setter du opp en krysning" },
    `### Når det ikke er enten–eller

Ved **ufullstendig dominans** blir heterozygoten en mellomting. Rød løvemunn krysset med hvit gir rosa.

Ved **kodominans** synes begge fullt ut. Det gjelder blodtypene våre. $I^A$ og $I^B$ gir hver sin type sukker på de røde blodcellene. Har du begge, har du begge deler, og blodtypen er AB. Allelet $i$ gir ingen av dem og er recessivt.

Hos laksen er dominansen avhengig av *kjønnet*. E er nesten dominant hos hannene, L er nesten dominant hos hunnene. Dominans er altså ikke en egenskap ved allelet alene. Det handler om hva én kopi får til i en bestemt kropp.`,
    { eks: "En mor med blodtype A og en far med blodtype B får et barn med blodtype 0. Hvordan er det mulig? Hva er sjansen for at neste barn får AB?", f: F.krysning("IAi", "IBi"), navn: "Et barn med blodtype 0", los: ["**Barnet** er $ii$ og har fått $i$ fra begge.", "**Da må** mor være $I^Ai$ og far $I^Bi$. (AA og BB er umulig her.)", "**Skjemaet** har fire ruter: $I^AI^B$, $I^Ai$, $I^Bi$ og $ii$.", "**Svar:** AB er én av fire, altså 25 %. Hva det første barnet fikk, spiller ingen rolle for det neste."] },
    `### To gener på en gang

Mendel fulgte også to egenskaper samtidig: form (R, r) og farge (Y gul, y grønn). Han krysset RrYy med RrYy og telte 556 frø: 315 runde gule, 101 rynkete gule, 108 runde grønne og 32 rynkete grønne. Det er nær 9 : 3 : 3 : 1.

Hvorfor akkurat det? Fordi genene fordeles **uavhengig** av hverandre når de ligger på ulike kromosomer. Det er Mendels andre lov.`,
    { f: F.krysning("RrYy", "RrYy"), t: "16 like sannsynlige ruter: 9 runde gule, 3 runde grønne, 3 rynkete gule og 1 rynket grønn.", stor: true },
    { eks: "Hva er sjansen for at RrYyAa × RrYyAa gir et avkom med genotypen rryyA–, altså rynket, grønn og med minst ett A?", navn: "Snarveien: ett gen om gangen", los: ["**Et skjema** ville hatt $8 \\cdot 8 = 64$ ruter. Ta heller ett gen om gangen.", "**rr:** $\\frac{1}{4}$. **yy:** $\\frac{1}{4}$. **A–:** $\\frac{3}{4}$.", "**Uavhengige hendelser ganges:** $\\frac{1}{4} \\cdot \\frac{1}{4} \\cdot \\frac{3}{4} = \\frac{3}{64} \\approx 4{,}7\\,\\%$.", "**Når gjelder det ikke?** Når genene ligger nær hverandre på samme kromosom. Det er neste delkapittel."] },
    { feil: "«Dominante alleler er de vanligste, og de fortrenger de andre.»", rett: "Dominant sier bare at ett allel er nok til at egenskapen synes. Å ha seks fingre på en hånd kan skyldes et dominant allel, men er sjeldent. Hvor vanlig et allel er, avgjøres av andre ting. Det er tema i kapittel 6." },
    { tenk: "To foreldre er bærere av et recessivt allel (Aa). De har tre barn, og ingen har egenskapen. Hva er sjansen for det? Hva er sjansen for at det fjerde barnet får den?", svar: "Hvert barn har $\\frac{3}{4}$ sjanse for å slippe. Tre på rad: $\\left(\\frac{3}{4}\\right)^3 = \\frac{27}{64} \\approx 42\\,\\%$. Det fjerde barnet har $\\frac{1}{4}$ sjanse for å få den, uansett hvordan det gikk med de tre første." }
  ], oppg: [
    { grad: 1, sp: "Runde erter er dominant. Hvilken fenotype og hvilket forhold får du?\na) RR × rr\nb) Rr × rr\nc) Rr × RR", svar: "a) alle runde (Rr)\nb) 1 : 1, halvparten runde og halvparten rynkete\nc) alle runde (halvparten RR og halvparten Rr)" },
    { grad: 2, sp: "En løvemunn med rosa blomster krysses med en hvit. Rosa er heterozygot. Hva blir forholdet? Hva får du når to rosa krysses?", svar: "Rosa × hvit: halvparten rosa, halvparten hvite.\nRosa × rosa: 1 rød : 2 rosa : 1 hvit." },
    { grad: 3, sp: "RrYy krysses med rrYy.\na) Hvor stor del av avkommet blir runde og gule?\nb) Hvor stor del blir rynkete og grønne?\nc) Hvor mange rynkete gule venter du av 400?", svar: "Form: $\\frac{1}{2}$ runde, $\\frac{1}{2}$ rynkete. Farge: $\\frac{3}{4}$ gule, $\\frac{1}{4}$ grønne.\na) $\\frac{3}{8}$\nb) $\\frac{1}{8}$\nc) $\\frac{1}{2} \\cdot \\frac{3}{4} \\cdot 400 = 150$" },
    { grad: 4, sp: "En EL-hann og en EL-hunn av laks får 800 unger. Hvor mange av hver genotype venter du? Anta at E er helt dominant hos hanner og L helt dominant hos hunner, og at halvparten er hanner. Hvor mange av ungene er da «sene»? Hvorfor stemmer ikke 3 : 1?", svar: "200 EE, 400 EL og 200 LL.\nHanner (400): bare LL er sene, altså 100. Hunner (400): EL og LL er sene, altså 300. Til sammen 400 sene.\nForholdet blir 1 : 1, fordi heterozygotene fordeler seg på hver sin side etter kjønn: Hos hanner er det 1 sen av 4, hos hunner 3 av 4." },
    { grad: 5, sp: "Hos labrador styrer B om pelsen er svart (B–) eller brun (bb). Et annet gen, E, bestemmer om fargen kommer ut i hårene: ee gir gul pels uansett B. To svarte hunder, begge BbEe, får mange valper.\na) Hvilket forhold mellom svarte, brune og gule venter du?\nb) Forklar hva dette sier om forholdet mellom gen og egenskap.\nc) To gule foreldre får bare gule valper. Kan to brune foreldre få gule?", svar: "a) 9 B–E– (svart), 3 bbE– (brun), 3 B–ee og 1 bbee (begge gul). Altså 9 : 3 : 4.\nb) Genene arves uavhengig, men virker i samme rekke: Det ene lager fargestoffet, det andre frakter det ut. Når det siste leddet mangler, spiller det ingen rolle hva det første gjør. En egenskap kan altså kreve flere gener, og ett gen kan skjule virkningen av et annet.\nc) Ja. Brune er bbE–. Er begge bbEe, får en firedel av valpene bbee og blir gule." }
  ] },

  { navn: "Gener på samme kromosom", ferd: ["bi2-koblede"], antall: [2, 1, 1, 1, 1], inn: [
    `Mendels andre lov sier at gener fordeles uavhengig. Men laksen har titusenvis av gener og bare 29 par kromosomer. Mange må dele. Gener på samme kromosom er **koblet**. De reiser sammen, som passasjerer i samme buss.`,
    { f: kobletfig(), t: "Kjønnscellene fra AaBb. Til høyre har individet fått AB fra den ene forelderen og ab fra den andre." },
    `Men bussen kan bytte passasjerer. Ved **overkrysning** i meiosen bytter kromosomene i et par biter, og da kan A havne sammen med b. Slike nye kombinasjoner heter **rekombinanter**. De kan bare oppstå hvis byttet skjer *mellom* de to genene. Ligger genene tett, er det sjelden. Ligger de langt fra hverandre, skjer det ofte.

### Mål avstanden ved å telle

Den beste krysningen å telle på er AaBb × aabb. Forelderen aabb bidrar bare med ab, så avkommet viser rett ut hvilken kjønnscelle det fikk fra den andre.

$$\\text{rekombinasjonsfrekvens}$$

$$= \\frac{\\text{antall rekombinanter}}{\\text{alle avkom}} \\cdot 100\\,\\%$$

Én prosent kalles 1 **centimorgan** (cM), etter Thomas Hunt Morgan, som fant koblede gener hos bananfluer.`,
    { eks: "En plante AaBb har AB fra den ene forelderen og ab fra den andre. Den krysses med aabb. Avkommet er 415 AaBb, 405 aabb, 92 Aabb og 88 aaBb. Er genene koblet, og hvor langt er det mellom dem?", navn: "Fra telling til avstand", los: ["**Uten kobling** ville det vært 250 av hver.", "**Her** er det to store grupper og to små. Genene er koblet.", "**De store** er like foreldrene (AB og ab). **De små** er rekombinanter: $92 + 88 = 180$.", "**Frekvens:** $\\frac{180}{1000} = 0{,}18 = 18\\,\\%$.", "**Svar:** Omtrent 18 cM."] },
    `En student i Morgans laboratorium, Alfred Sturtevant, skjønte i 1911 hva tallene kunne brukes til. Er det 8 mellom A og B, 12 mellom B og C og nesten 20 mellom A og C, må B ligge i midten. Han fortalte senere at han gikk hjem og brukte det meste av natten på å tegne, og lot leksene ligge. Det ble verdens første genkart, trykt i 1913. Ingen visste da at gener er laget av DNA, og likevel stemte rekkefølgen.`,
    { f: genkart([["A", 0, "#eeb43a"], ["B", 8, "#8cc59a"], ["C", 20, "#e48a8a"]]), t: "Rekkefølgen finner du ved å se hvilke avstander som kan legges sammen." },
    `Frekvensen blir aldri over 50 prosent. Ligger genene svært langt fra hverandre, skjer det så mange bytter at det er like tilfeldig som om de lå på hvert sitt kromosom.

### Gener på X

Pattedyr og laks har kjønnskromosomer: Hunner har vanligvis XX og hanner XY. Et gen på Y setter i gang utviklingen til hann. Hos laks er X og Y ellers nesten like. Hos pattedyr har Y svært få gener, mens X har hundrevis, og de fleste av dem har ikke noe med kjønn å gjøre.

Sitter et recessivt allel på X, må en kvinne ha *to* for at det skal synes. En mann trenger bare *ett*. Han har ikke noe annet X som kan dekke over.`,
    { eks: "Rød-grønn fargesynssvakhet er X-bundet og recessiv. En kvinne er bærer, og mannen har vanlig fargesyn. Hvilke barn kan de få?", f: F.krysning("XBXb", "XBY"), navn: "Fra mor til sønn", los: ["**Mor:** $X^BX^b$. **Far:** $X^BY$.", "**Døtrene** får $X^B$ fra far. Ingen får egenskapen, men halvparten blir bærere.", "**Sønnene** får Y fra far og ett av mors X. Halvparten får $X^bY$, og dermed egenskapen.", "**Skriv alltid X og Y.** Skriver du bare Bb × B, mister du oversikten over hvem som er sønner og døtre."] },
    `Omtrent 8 av 100 menn har slikt fargesyn, men bare rundt 1 av 200 kvinner. Tallene henger sammen. Når 8 prosent av X-ene har allelet, er sjansen for å få to av dem $0{,}08 \\cdot 0{,}08 = 0{,}0064$, omtrent 1 av 160. At det er litt færre, skyldes at egenskapen kan komme av to ulike gener på X. En kvinne med ett slikt allel for hvert av dem har vanlig fargesyn.

En far gir *aldri* X til sønnen sin. En egenskap som går fra far til sønn, er altså ikke X-bundet.`,
    { feil: "«Koblede gener betyr at to egenskaper har med hverandre å gjøre.»", rett: "Koblet sier bare at genene *ligger* nær hverandre. Rødt hår og et blodtypegen kunne ligget side om side uten at det ene påvirket det andre." },
    { tenk: "Når du krysser AaBb × aabb, blir de store gruppene Aabb og aaBb, og de små AaBb og aabb. Hva sier det om foreldrene til AaBb-planten?", svar: "De store gruppene viser hvordan allelene satt sammen fra før. A satt sammen med b på det ene kromosomet, og a med B på det andre. Planten fikk altså Ab fra den ene forelderen og aB fra den andre." }
  ], oppg: [
    { grad: 1, sp: "En krysning AaBb × aabb gir disse antallene. Er genene koblet?\na) 101, 99, 103, 97\nb) 240, 236, 11, 13\nc) 12, 15, 238, 235", svar: "a) nei\nb) ja\nc) ja" },
    { grad: 2, sp: "En krysning AaBb × aabb gir 240, 236, 11 og 13 avkom i de fire gruppene. Regn ut rekombinasjonsfrekvensen.", svar: "Alle: $240 + 236 + 11 + 13 = 500$. Rekombinanter: 24. $\\frac{24}{500} = 4{,}8\\,\\%$, altså omtrent 5 cM." },
    { grad: 3, sp: "Avstanden mellom to gener er 6 cM. AB/ab krysses med ab/ab. Hvor mange av 1500 avkom venter du av hver genotype?", svar: "Rekombinanter: $0{,}06 \\cdot 1500 = 90$, altså 45 Aabb og 45 aaBb.\nResten er 1410: 705 AaBb og 705 aabb." },
    { grad: 4, sp: "En kvinne har rød-grønn fargesynssvakhet. Mannen har vanlig fargesyn. Hva kan du si helt sikkert om sønnene og døtrene deres, og om faren til kvinnen? En annen kvinne har vanlig fargesyn, men faren hennes har det ikke. Hva er sjansen for at en sønn får det?", svar: "Hun er $X^bX^b$. Alle sønnene får $X^b$ og har egenskapen. Alle døtrene får $X^b$ fra henne og $X^B$ fra far: De er bærere med vanlig fargesyn. Faren hennes må ha gitt henne et $X^b$, og siden han bare har ett X, har han selv egenskapen.\nDen andre kvinnen har fått $X^b$ fra faren og er sikkert bærer. Hver sønn har 50 % sjanse." },
    { grad: 5, sp: "Tre gener måles to og to: A–B 7 %, B–C 15 %, A–C 20 %.\na) Hvilken rekkefølge ligger de i?\nb) $7 + 15 = 22$, men A–C ble målt til 20 %. Forklar hvorfor den lange avstanden blir målt for kort.\nc) Hva betyr det for hvordan du bør lage et genkart?", svar: "a) A–B–C, for den største avstanden er mellom A og C.\nb) Av og til skjer det *to* overkrysninger, én mellom A og B og én mellom B og C. Da er A og C på samme kromosom igjen, og individet telles ikke som rekombinant, selv om det har skjedd to bytter.\nc) Bruk mange gener med korte avstander og legg avstandene sammen. Da mister du få doble bytter." }
  ] },
  { navn: "Slektstavler", ferd: ["bi2-stamtavler"], antall: [2, 1, 1, 1, 1], inn: [
    `Mendel kunne krysse erter som han ville. Mennesker kan vi ikke krysse. Da må vi lese familier slik de er. En **slektstavle** er et kart over hvem som har en egenskap. Den kan ofte vise hvordan egenskapen arves, og hvor stor sjansen er for neste barn.

Firkant er mann, sirkel er kvinne. Fylt betyr at personen *har egenskapen*. En vannrett strek binder et par sammen, og barna henger under. Generasjonene har romertall, og personene telles fra venstre: II-4 er person nummer fire i andre generasjon.

### To spor som avgjør mye

**Foreldre uten egenskapen får barn med den.** Da er den **recessiv**. Begge foreldrene bærer et skjult allel.

**To foreldre med egenskapen får et barn uten.** Da er den **dominant**. Var den recessiv, ville begge vært aa, og da kunne de bare fått aa.

Er barnet som avslører det, en **datter**, vet du enda mer. Da sitter genet på et vanlig kromosom, et **autosom**. Hvorfor? En datter med en recessiv X-bundet egenskap må ha fått allelet fra faren også. Da ville han hatt egenskapen selv.`,
    { rad: [{ f: F.slektstavle({ par: ["m", "k"], barn: ["m", "k*", "k"] }, { nummer: true }), t: "Recessiv, og autosomal." }, { f: F.slektstavle({ par: ["m*", "k*"], barn: ["k*", "k", "m*"] }, { nummer: true }), t: "Dominant, og autosomal." }], t: "Se etter II-2 i begge. Ett barn er nok til å avgjøre det." },
    { tab: [["Arvegang", "Typiske tegn", "Det som feller den"], ["Autosomal recessiv", "hopper over generasjoner, like mange av hvert kjønn", "to med egenskapen får barn uten"], ["Autosomal dominant", "finnes i hver generasjon", "to uten får barn med"], ["X-bundet recessiv", "mest hos menn, fra mor til sønn", "en datter har den, men faren ikke"], ["X-bundet dominant", "en far med den gir den til alle døtrene", "en far med den har en datter uten"]], t: "Prøv å *felle* en arvegang i stedet for å lete etter en som passer." },
    { eks: "Hvilke arveganger er mulige her?", f: F.slektstavle({ par: ["m", "k"], barn: ["m", { par: ["k", "m"], barn: ["m*", "k", "m"] }, "m*"] }, { nummer: true }), navn: "Fell én om gangen", los: ["**Dominant?** Foreldrene i I har ikke egenskapen, men II-4 har den. Dominant er felt.", "**Recessiv, autosomal?** Da er I-1 og I-2 Aa. II-2 må være Aa, og mannen hennes, II-3, må også være Aa. Det går.", "**Recessiv, X-bundet?** I-2 er bærer og gir allelet til sønnen II-4 og til datteren II-2, som gir det videre til sønnen III-1. Det går også.", "**Hva er mest sannsynlig?** Bare menn har egenskapen. For at den skal være autosomal, må en mann utenfra tilfeldigvis også være bærer. Er allelet sjeldent, er X-bundet mest sannsynlig.", "**Hva avgjør?** Får én datter i slekten egenskapen, uten at faren har den, er X felt. En gentest avgjør det med en gang."] },
    `### Regn ut sjansen

Når du vet arvegangen, kan du regne. Skriv aa på alle som har en recessiv egenskap. De andre har minst én A. Foreldrene til en med aa må begge ha minst én a.

Den vanligste fellen er å glemme det du allerede vet.`,
    { eks: "Cystisk fibrose er autosomal recessiv. Aylins bror har det. Aylin og foreldrene har det ikke. Partneren hennes kommer fra en familie uten kjente tilfeller, i en befolkning der 1 av 50 er bærere. Hva er sjansen for at et barn får sykdommen?", f: F.krysning("Aa", "Aa"), navn: "Aylin og broren", los: ["**Foreldrene** er Aa begge to, siden broren er aa.", "**Aylin** er ikke aa. Stryk den ruten. Av de tre som er igjen, er to Aa. Sjansen for at hun er bærer, er $\\frac{2}{3}$, ikke $\\frac{1}{2}$.", "**Partneren** er bærer med sjansen $\\frac{1}{50}$.", "**Er begge bærere,** er sjansen $\\frac{1}{4}$ for hvert barn.", "**Gang:** $\\frac{2}{3} \\cdot \\frac{1}{50} \\cdot \\frac{1}{4} = \\frac{1}{300} \\approx 0{,}3\\,\\%$.", "**Hva kan hun gjøre?** En gentest kan gjøre anslaget om til et ja eller nei."] },
    `### Når tavlen ikke stemmer

Virkeligheten er rotete. En dominant variant gir ikke alltid egenskapen hos alle som har den. Andelen som får den, kalles **penetrans**. Er den 80 prosent, kan en person ha varianten uten å merke det og likevel gi den videre. Nye mutasjoner kan dukke opp hos et barn uten at noen av foreldrene har dem. Litt DNA ligger dessuten i mitokondriene, og dem får vi nesten alltid bare fra mor. Og mange vanlige sykdommer, som hjerteinfarkt og type 2-diabetes, påvirkes av hundrevis av gener og av hvordan vi lever. Da finnes det ingen enkel tavle.

Bak hver firkant og sirkel er det et menneske. Derfor sier vi «en person *med* cystisk fibrose». Den som skal testes for en sykdom hen kanskje får, har etter bioteknologiloven krav på veiledning først. En prøve kan fortelle noe om søsken og barn også, og noen vil helst ikke vite.`,
    { feil: "«Egenskapen finnes bare hos gutter i denne familien, derfor er den X-bundet.»", rett: "Med tre søsken kan det være tilfeldig. Finn noe som *feller* de andre mulighetene, eller skriv «mest sannsynlig» og forklar hvorfor." },
    { tenk: "Kan en X-bundet recessiv egenskap finnes hos en kvinne? Hvordan må foreldrene hennes være?", svar: "Ja. Hun må ha fått allelet fra begge. Da har faren egenskapen, for han har bare ett X. Moren er bærer eller har egenskapen selv." }
  ], oppg: [
    { grad: 1, sp: "Tegn en slektstavle: To foreldre uten egenskapen har en sønn med, en datter uten og en datter med. Er egenskapen dominant eller recessiv? Er den X-bundet?", svar: "Firkant og sirkel uten fyll, med strek mellom. Under: fylt firkant, tom sirkel, fylt sirkel.\nRecessiv, for foreldrene har den ikke. Den kan ikke være X-bundet, for en datter har den, og faren har den ikke." },
    { grad: 2, sp: "Skriv genotypen til alle i tavlen. Egenskapen er autosomal og recessiv.", f: F.slektstavle({ par: ["m*", "k"], barn: ["k", "m*", { par: ["k", "m"], barn: ["k*", "m"] }] }, { nummer: true }), svar: "I-1 aa, I-2 Aa (hun har gitt a til II-2).\nII-1 Aa, II-2 aa, II-3 Aa (alle får a fra I-1), II-4 Aa.\nIII-1 aa. III-2 kan være AA eller Aa, og skrives A–." },
    { grad: 3, sp: "Hvilken arvegang passer best? Begrunn ved å felle de andre.", f: F.slektstavle({ par: ["m*", "k"], barn: ["k*", "m", { par: ["m*", "k"], barn: ["m", "k*", "k"] }] }, { nummer: true }), svar: "II-3 er en far med egenskapen og har datteren III-3 uten. Da er X-bundet dominant felt.\nII-3 har fått egenskapen fra faren I-1, for moren har den ikke. X-bundet recessiv er bare mulig hvis både I-2 og II-4 er bærere, for begge har fått et barn med egenskapen som trenger et allel fra dem.\nAutosomal recessiv krever akkurat det samme: at både I-2 og II-4 tilfeldigvis er bærere.\nEgenskapen finnes i hver generasjon og hos begge kjønn. Autosomal dominant krever ingen slike tilfeldigheter og passer best, men de to recessive kan ikke utelukkes helt." },
    { grad: 4, sp: "En autosomal dominant sykdom viser seg først etter 40 års alder. Marius er 25 og frisk. Moren hans har sykdommen, faren ikke, og mormor var frisk hele livet.\na) Hva er sjansen for at Marius har varianten?\nb) Han vil ha barn. Hva er sjansen for at et barn arver den, slik vi vet det nå?\nc) Han vil ikke teste seg, men søsteren vil. Hvilket dilemma gir det?", svar: "a) Moren er Aa, siden mormor var frisk og hadde aa. (Hun kunne bare gi videre a.) Marius har 50 % sjanse. At han er frisk nå, sier lite, siden sykdommen kommer senere.\nb) $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$.\nc) Søsteren har rett til å vite om seg selv. Svaret hennes sier ikke sikkert noe om Marius, for søsken arver hver for seg. Men det kan bli snakket om i familien, og han har rett til å slippe å få vite det han ikke vil. Genetisk veiledning kan hjelpe dem med å bli enige om hva som skal sies." },
    { grad: 5, sp: "En autosomal recessiv egenskap finnes hos 1 av 2500 i en befolkning, og 1 av 25 er bærere. I en slekt der egenskapen finnes, får to søskenbarn barn sammen. Deres felles besteforeldre er et par der den ene er bærer og den andre ikke.\na) Hva er sjansen for at hvert av søskenbarna er bærer?\nb) Hva er sjansen for at barnet deres får egenskapen?\nc) Sammenlign med to tilfeldige personer, og drøft hva tallene betyr for et par som spør deg om råd.", svar: "a) Forelderen til søskenbarnet er bærer med sjansen $\\frac{1}{2}$, og gir allelet videre med $\\frac{1}{2}$. Altså $\\frac{1}{4}$ for hver. (Vi ser bort fra at andre i slekten kan være bærere.)\nb) $\\frac{1}{4} \\cdot \\frac{1}{4} \\cdot \\frac{1}{4} = \\frac{1}{64} \\approx 1{,}6\\,\\%$.\nc) Tilfeldige: $\\frac{1}{25} \\cdot \\frac{1}{25} \\cdot \\frac{1}{4} = \\frac{1}{2500} = 0{,}04\\,\\%$. Risikoen er omtrent 39 ganger større, men fortsatt under 2 %, så over 98 % av barna får den ikke. Begge deler er sant, og et godt råd sier begge. Det bør også nevnes at en gentest kan gi et sikrere svar, og at valget er deres." }
  ] },

  { navn: "Er det bare flaks?", ferd: ["bi2-kjikvadrat"], antall: [2, 1, 1, 1, 1], inn: [
    `Aila krysser to planter som begge skal være Rr. Hun venter 3 : 1 og får 40 avkom: 27 runde og 13 rynkete. Forventet var 30 og 10. Er noe galt, eller er det bare flaks?

Mathias gjør det samme med ti ganger så mange, og får 270 og 130. Andelen er den samme. Men nå begynner de å lure. Hvorfor føles det annerledes?

**Kjikvadrattesten** setter tall på følelsen. Du bruker den når du har *talt* noe i grupper og vil vite om tallene passer med det du ventet.

### Oppskriften

1. **Nullhypotese:** Avviket er bare tilfeldig. Forholdet *er* 3 : 1, og neste forsøk kan like gjerne bomme andre veien.
2. **Forventet antall** ut fra nullhypotesen. Summen skal være den samme som du talte.
3. **Regn ut** for hver gruppe, og legg sammen:

$$\\chi^2 = \\sum \\frac{(O - E)^2}{E}$$

4. **Frihetsgrader:** antall grupper minus 1.
5. **Slå opp** den kritiske verdien for 5 prosent. Er din *større*, forkaster du nullhypotesen.

**O** er det du observerte, **E** det du forventet. Avviket kvadreres, så pluss og minus ikke opphever hverandre. Vi deler på E fordi 3 feil av 10 betyr mer enn 3 feil av 1000.`,
    { tab: [["Frihetsgrader", "5 %", "1 %", "0,1 %"], ["1", "3,84", "6,63", "10,83"], ["2", "5,99", "9,21", "13,82"], ["3", "7,81", "11,34", "16,27"], ["4", "9,49", "13,28", "18,47"], ["5", "11,07", "15,09", "20,52"]], t: "Kritiske verdier. Vanligvis bruker du kolonnen for 5 %." },
    { eks: "Test Ailas og Mathias' tall mot 3 : 1.", navn: "Samme andel, ulikt svar", los: ["**Aila:** O = 27 og 13, E = 30 og 10.", "$\\chi^2 = \\frac{(27-30)^2}{30} + \\frac{(13-10)^2}{10} = 0{,}3 + 0{,}9 = 1{,}2$", "**Mathias:** O = 270 og 130, E = 300 og 100.", "$\\chi^2 = \\frac{(-30)^2}{300} + \\frac{30^2}{100} = 3 + 9 = 12$", "**Frihetsgrader:** $2 - 1 = 1$. **Kritisk verdi:** 3,84.", "**Aila:** $1{,}2 < 3{,}84$. Avviket kan godt være tilfeldig. Vi forkaster ikke nullhypotesen.", "**Mathias:** $12 > 3{,}84$, og også større enn 10,83. Vi forkaster. Noe annet enn 3 : 1 er på gang.", "**Lærdom:** Ti ganger så mange planter gir ti ganger så stor $\\chi^2$ når andelen er den samme. Store tall avslører små avvik."] },
    { f: kjikurve(), t: "Slik fordeler $\\chi^2$ seg når nullhypotesen er sann, her med 3 frihetsgrader. Store verdier er sjeldne." },
    `### Hvorfor «minus 1»?

Frihetsgrader er hvor mange av tallene som kan variere fritt. Vet du at det er 40 planter og 27 er runde, er resten gitt. Det er ett fritt tall. Med fire grupper er det tre.

### Mendel på prøve

Mendels fire tall var 315, 101, 108 og 32. Av 556 venter vi 312,75, 104,25, 104,25 og 34,75. Det gir $\\chi^2 = 0{,}47$ med 3 frihetsgrader. Godt under 7,81.

I 1936 regnet statistikeren Ronald Fisher gjennom *alle* forsøkene til Mendel samlet. Tallene passet for godt. Så lite tilfeldighet venter man nesten aldri. Har noen pyntet på dem? Kanskje sluttet Mendel å telle når det så pent ut, eller en medhjelper visste hva han håpet på. Forskere diskuterer det fortsatt. Lovene hans er bekreftet tusenvis av ganger, så dem er det ingenting galt med. Men en svært *liten* $\\chi^2$ kan også være verdt å stusse over.

### Henger to ting sammen?

Testen kan også vise om to egenskaper er uavhengige. Da er nullhypotesen at de *ikke* har med hverandre å gjøre. Sett tallene i en tabell med rader og kolonner, og regn ut forventet antall for hver rute:

$$E = \\frac{\\text{radsum} \\cdot \\text{kolonnesum}}{\\text{alle}}$$

Frihetsgradene er (rader − 1) · (kolonner − 1).`,
    { eks: "Noor har 70 skjell fra hunner i en elv. Hun kjenner genotypen for vgll3 og hvor lenge de var i havet. Er det en sammenheng?", f: F.svg(560, 190, `<g transform="translate(4 4)">${[["", "1 vinter", "2–3 vintre", "sum"], ["EE", "14", "6", "20"], ["EL", "10", "14", "24"], ["LL", "6", "20", "26"], ["sum", "30", "40", "70"]].map((r, i) => r.map((t, j) => R(j * 138, i * 36, 134, 32, !i || !j || i === 4 || j === 3 ? "#e7ebf1" : "#fff", 3, 1.6) + TX(j * 138 + 67, i * 36 + 22, t, { s: 18, v: !i || !j ? 600 : 500 })).join("")).join("")}</g>`, { alt: "Tabell med 70 hunner. EE: 14 én vinter og 6 flere. EL: 10 og 14. LL: 6 og 20. Summer 30 og 40", maks: 560 }), navn: "Fra gen til livsløp", los: ["**Nullhypotese:** Genotype og tid i havet har ikke med hverandre å gjøre.", "**Forventet for EE, 1 vinter:** $\\frac{20 \\cdot 30}{70} \\approx 8{,}57$. For EE, 2–3: $20 - 8{,}57 = 11{,}43$.", "**De andre:** EL 10,29 og 13,71. LL 11,14 og 14,86.", "**Bidragene:** $3{,}44 + 2{,}58 + 0{,}01 + 0{,}01 + 2{,}37 + 1{,}78 \\approx 10{,}2$.", "**Frihetsgrader:** $(3 - 1)(2 - 1) = 2$. Kritisk verdi 5,99.", "**Svar:** $10{,}2 > 5{,}99$. Vi forkaster nullhypotesen. Det er en sammenheng.", "**Se hvor den kommer fra:** De største bidragene er fra EE og LL. Midtgruppen er nær det vi ventet."] },
    { regel: "- Bruk **antall**, aldri prosent.\n- Hver *forventet* verdi bør være minst 5. Ellers slår du sammen grupper.\n- Hvert individ telles én gang.\n- Del på E, ikke på O.\n- «Ikke forkastet» betyr ikke «bevist». Kanskje hadde du for få.", navn: "Når kan du bruke testen?" },
    { feil: "«$\\chi^2 = 12$, og det er mye, så teorien stemmer godt.»", rett: "Stor verdi betyr stort *avvik*. Teorien stemmer dårlig." },
    { tenk: "En klasse på 25 gjør hver sin kjikvadrattest på krysninger der nullhypotesen faktisk er sann. Hvor mange av dem vil trolig forkaste den likevel? Er de dårlige til å regne?", svar: "5 % av 25 er 1,25, altså en eller to. De har regnet riktig. Grensen på 5 % betyr at vi godtar å ta feil i én av tjue tilfeller når det ikke er noe der. Derfor må viktige funn gjentas." }
  ], oppg: [
    { grad: 1, sp: "Du har fire grupper, og $\\chi^2 = 6{,}2$. Hvor mange frihetsgrader er det? Forkaster du nullhypotesen på 5 %-nivå?", svar: "3 frihetsgrader, kritisk verdi 7,81. $6{,}2 < 7{,}81$, så vi forkaster ikke." },
    { grad: 2, sp: "En krysning skal gi 3 : 1. Du får 44 og 16. Regn ut $\\chi^2$, og skriv konklusjonen i en hel setning.", svar: "E = 45 og 15. $\\chi^2 = \\frac{1}{45} + \\frac{1}{15} \\approx 0{,}09$. Det er mindre enn 3,84.\nAvviket fra 3 : 1 kan godt være tilfeldig, og vi forkaster ikke nullhypotesen." },
    { grad: 3, sp: "I et valgkammer kan 60 skrukketroll velge mellom fuktig og tørt. 42 velger fuktig og 18 tørt. Test om de velger tilfeldig. Hva kan du si, og hva kan du ikke si?", svar: "E = 30 og 30. $\\chi^2 = \\frac{12^2}{30} + \\frac{12^2}{30} = 9{,}6$. Kritisk verdi 3,84 (1 frihetsgrad), også over 6,63.\nVi forkaster. De velger ikke tilfeldig. Flere valgte fuktig.\nVi kan ikke si *hvorfor*. Kanskje var det også mørkere der, eller de fulgte etter hverandre. Skrukketroll klumper seg, og da er ikke valgene uavhengige." },
    { grad: 4, sp: "RrYy × RrYy gir 250 avkom: 152 runde gule, 39 runde grønne, 53 rynkete gule og 6 rynkete grønne. Test mot 9 : 3 : 3 : 1. Hvilken gruppe bidrar mest, og hva kan forklare det?", svar: "E: 140,63 – 46,88 – 46,88 – 15,63.\nBidrag: 0,92 + 1,32 + 0,80 + 5,93 = 8,97. Kritisk verdi 7,81 (3 frihetsgrader). Vi forkaster.\nNesten alt kommer fra de rynkete grønne: 6 i stedet for omtrent 16. Mulige forklaringer: Slike frø spirer dårligere og ble ikke talt. Eller genene er koblet, med R sammen med y hos foreldrene, slik at ry-kjønnsceller blir sjeldne. Eller det var tilfeldig: Det skjer i omtrent 3 av 100 forsøk." },
    { grad: 5, sp: "Et firma skriver: «I vår test ble 80 % av brukerne friskere. Kjikvadrattesten gir $\\chi^2 = 36$, så det er bevist at pillen virker.» Du får vite at de regnet med prosenttall: 80 mot 20, forventet 50 og 50. Det var 15 personer, og de fleste har en sykdom som går over av seg selv. Finn alle feilene, og regn riktig så langt det går.", svar: "1. De brukte prosent. 80 % av 15 er 12 personer. Med antall: O = 12 og 3, E = 7,5 og 7,5. $\\chi^2 = \\frac{4{,}5^2}{7{,}5} \\cdot 2 = 5{,}4$. Fortsatt over 3,84, men langt fra 36.\n2. Nullhypotesen «halvparten blir friske» er gal. Blir de fleste friske av seg selv, måtte vi vite hvor mange, og bruke det som forventet.\n3. Det er ingen kontrollgruppe med narrepille.\n4. En test kan ikke bevise at pillen er årsaken.\nRiktig forsøk: Del mange pasienter tilfeldig i to, gi den ene gruppen narrepille, og test sammenhengen med en tabell med to rader og to kolonner." }
  ] },

  { navn: "Test deg selv", km: "KM6283", inn: [
    `Arveoppgaver ser ofte ulike ut, men det første skrittet er nesten alltid det samme: Skriv genotypene du *vet*, og bare dem.

### Skriv det så sensor kan følge deg

I arveoppgaver får du poeng for veien, ikke bare svaret. Skriv hva bokstavene betyr, før du bruker dem: «A = lilla, a = hvit.» Velg bokstaver der stor og liten er lette å skille. S og s er et dårlig valg for hånd. Skriv kjønnscellene. Regner du sannsynlighet, så si om du ganger fordi begge deler må skje, eller legger sammen fordi det finnes flere veier. Avslutt med en setning der du svarer på det det ble spurt om, for eksempel sjansen for en *sønn med* egenskapen, som ikke er det samme som sjansen for at en sønn har den.

Den siste er verdt å stoppe ved. Er mor bærer av et X-bundet allel, er sjansen $\\frac{1}{2}$ for at en sønn har egenskapen, men bare $\\frac{1}{4}$ for at neste barn blir en sønn med den.`,
    { tab: [["Ser du …", "tenk på …"], ["3 : 1", "to heterozygote, ett gen"], ["1 : 1", "testkrysning, eller XX × XY"], ["1 : 2 : 1 i utseende", "ufullstendig dominans"], ["9 : 3 : 3 : 1", "to gener, ulike kromosomer"], ["9 : 3 : 4", "ett gen skjuler et annet"], ["to store og to små grupper", "koblede gener"], ["mest hos hanner", "X-bundet"], ["en jevn klokkeform", "mange gener og miljø"]], t: "Forholdstall er spor. Test dem med kjikvadrat når du er i tvil." },
    { eks: "To akvariefisk med normal farge får 91 normale og 37 bleke unger. Av de 128 er 66 hunner og 62 hanner, og alle de bleke er hanner. Hva er arvegangen?", navn: "Slik setter du sporene sammen", los: ["**Foreldre uten, avkom med:** Blek er recessiv.", "**Bare hanner:** Tyder på X-bundet. Mor er $X^AX^a$, far $X^AY$.", "**Forventet:** Alle hunner normale. Halvparten av hannene bleke.", "**Tall:** 62 hanner, så vi venter 31 bleke og 31 normale. Vi har 37 og 25.", "**Test:** $\\chi^2 = \\frac{6^2}{31} + \\frac{6^2}{31} \\approx 2{,}3 < 3{,}84$. Det passer.", "**Hva om du bare hadde testet 3 : 1?** Da er E = 96 og 32, og $\\chi^2 \\approx 1{,}0$. Det passer også! Kjønnet var det avgjørende sporet, ikke forholdet."] },
    `### Når ett gen ikke er nok

De fleste egenskapene folk bryr seg om, følger ingen av forholdene i tabellen. Høyde, melkemengde og veksten til en laks påvirkes av hundrevis av gener og av miljøet. Slike egenskaper kjenner du igjen på tre ting. Verdiene fordeler seg jevnt, uten klare grupper. Ungene ligger som regel et sted mellom foreldrene, men med stor spredning. Og velger du de største som foreldre, blir neste generasjon litt større, ikke dobbelt så stor.

Da hjelper det ikke med krysningsskjema, for ingen har én genotype du kan peke på. Du må måle mange individer, regne ut snitt og standardavvik, og sammenligne slektninger med dem som ikke er i slekt. At *ett* gen forklarer 39 prosent av forskjellene i alder hos laks, er derfor svært uvanlig.

### Konvolutten: to bokstaver

Hvert skjell i arkivet kan nå få en genotype: EE, EL eller LL. Det samme DNA-et avslører kjønnet. Laks har XX og XY som oss, og et lite gen på Y-kromosomet viser at det er en hann, selv om fiskeren har krysset av feil på konvolutten.

Hvorfor finnes *begge* allelene fortsatt? Var det ene bedre enn det andre, skulle det dårlige vært borte for lenge siden. Forskerne som fant genet, har et svar: Det som er bra for en hann, er ofte dårlig for en hunn. E-allelet lønner seg når det havner i en hann, og L-allelet når det havner i en hunn. Neste generasjon stokkes de på nytt. Ingen av dem vinner. Slik kan uenighet mellom kjønnene holde på variasjonen i en hel art.

Slik kan det holde seg lenge, så lenge ingen endrer reglene.`,
    { tab: [["En art", "En stamme", "Et sted"], ["Både E og L finnes i laksebestander over store deler av Europa.", "Noen elver har mest L og er kjent for storlaks. Andre har mest E.", "Hva som lønner seg, avhenger av elva: hvor lang, hvor stri, hvor mye vann."]], t: "Tre svar, etter kapittel 5." },
    `Neste spørsmål gir seg selv. Kan forholdet mellom E og L i en elv *endre* seg? Og hvor fort?`
  ], oppg: [
    { grad: 1, sp: "Oversett til vanlig norsk: homozygot, heterozygot, recessiv, rekombinant, autosomal.", svar: "homozygot: to like alleler\nheterozygot: to ulike alleler\nrecessiv: synes bare når det er to\nrekombinant: avkom med en ny kombinasjon av alleler\nautosomal: på et kromosom som ikke er et kjønnskromosom" },
    { grad: 2, sp: "En mor er bærer av et X-bundet recessivt allel. Faren har ikke egenskapen. Hva er sjansen for hvert av disse?\na) En sønn har den.\nb) Neste barn er en sønn med den.\nc) Neste barn er en bærer.", svar: "a) $\\frac{1}{2}$\nb) $\\frac{1}{4}$\nc) $\\frac{1}{4}$ (en datter som får allelet)" },
    { grad: 3, sp: "En laksehunn har genotypen EL, og hannen er EE. De får 240 unger. Test om 131 EL og 109 EE passer med det du venter.", svar: "Forventet 1 : 1, altså 120 av hver. $\\chi^2 = \\frac{11^2}{120} + \\frac{11^2}{120} \\approx 2{,}02 < 3{,}84$. Det passer. Avviket kan være tilfeldig." },
    { grad: 4, sp: "Hos marsvin er svart (B) dominant over hvit (b) og korthåret (H) over langhåret (h). Et svart, korthåret marsvin krysses med et hvitt, langhåret. Over flere kull får de 34 svarte korthårede, 30 svarte langhårede, 33 hvite korthårede og 31 hvite langhårede. Finn genotypen til det svarte, og avgjør om genene er koblet.", svar: "Det hvite, langhårede er bbhh og gir bare bh. Alle fire kombinasjonene finnes, så det svarte er BbHh.\nForventet uten kobling: 128 delt på 4 er 32 av hver. $\\chi^2 = \\frac{4 + 4 + 1 + 1}{32} \\approx 0{,}31$, mye mindre enn 7,81. Ingen tegn til kobling. De ligger på ulike kromosomer eller langt fra hverandre." },
    { grad: 5, sp: "Et klekkeri tar egg fra én stor hunn (LL) og melke fra tre små hanner (EE), og setter ut 50 000 unger i elva. I elva fra før er allelene omtrent like vanlige.\na) Hvilken genotype får alle ungene?\nb) Hvor lenge vil trolig hunnene og hannene blant dem bli i havet?\nc) Drøft to farer ved å gjøre dette år etter år med så få foreldre.", svar: "a) EL alle sammen.\nb) Hunnene kommer nesten som LL, altså sent. Hannene nesten som EE, altså tidlig.\nc) 1. Lite variasjon: Alle er halv- eller helsøsken. Etter noen år blir mange i elva i slekt, og skjulte skadelige alleler møtes oftere (innavl). Mange sjeldne alleler går tapt fordi så få foreldre bare har med noen av dem.\n2. Klekkeriet velger foreldrene, ikke elva. Fiskene er ikke prøvd mot flom, sult eller konkurranse om gyteplass, og ungene overlever i kar der andre egenskaper lønner seg. Over tid kan bestanden bli dårligere tilpasset.\nEn bedre plan bruker mange foreldre, bytter dem ut hvert år, tar dem fra elva selv og slipper ungene ut tidlig." }
  ] }
  ],
  samf: F.bilde("kryss", { navn: ["p", "gam", "f2"], anim: false }),
  sam: [
    "Hvert individ har to alleler av hvert gen og gir ett videre. Dominant betyr at ett er nok, ikke at det er vanlig.",
    "Rr × Rr gir 3 : 1. RrYy × RrYy gir 9 : 3 : 3 : 1 når genene fordeles uavhengig. Ta ett gen om gangen og gang.",
    "Koblede gener ligger på samme kromosom. Rekombinasjonsfrekvens = rekombinanter delt på alle. 1 % er 1 cM.",
    "X-bundet recessiv: mest hos menn, fra mor til sønn, aldri fra far til sønn.",
    "Slektstavle: To uten får barn med: recessiv. To med får barn uten: dominant. Er barnet en datter, er det autosomalt.",
    "Bruk det du vet: En frisk søster til en med en recessiv sykdom er bærer med sjansen 2/3.",
    "Kjikvadrat: sum av (O − E)² delt på E. Større enn kritisk verdi: Forkast nullhypotesen. Bruk antall, aldri prosent.",
    "Genet vgll3 virker ulikt hos hanner og hunner. Det kan være grunnen til at begge allelene finnes."
  ] }
]];
}
