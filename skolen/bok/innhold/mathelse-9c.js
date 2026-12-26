/* Mat og helse 9, kapittel 3: Mat og helse over tid. Rammen og fasiten står i mathelse-9.js */
{
const B9 = BOKER["mathelse-9"], { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tavla, ruter } = B9.v;
/* Liggende søyler med tekst: l = [[navn, tall, farge?]], strek = [tall, tekst] */
const stolper = (l, alt, { maks, enhet = "", mal, venstre = 170, h = 34 } = {}) => {
  const M = maks || Math.max(...l.map(x => x[1])), B = 640 - venstre - 84, X = v => venstre + v / M * B, H = (enhet || mal ? 34 : 6) + l.length * h, y0 = enhet || mal ? 34 : 6;
  return fig(640, H + 4, (enhet ? TX(0, 20, enhet, { s: 17, a: "start", v: 500 }) : "") + l.map(([n, v, f = BLA], i) => { const y = y0 + i * h; return TX(venstre - 10, y + 21, n, { s: 18, a: "end", v: 500 }) + R(venstre, y + 4, Math.max(2, X(v) - venstre), h - 10, f, 3, 1.6) + TX(X(v) + 8, y + 21, String(v).replace(".", ","), { s: 18, a: "start", v: 700 }); }).join("") + (mal ? strek(`M${X(mal[0])} 26V${H}`, ROD, 2.4, 'stroke-dasharray="6 5"') + TX(X(mal[0]), 20, mal[1], { s: 17, v: 700, f: ROD }) : ""), alt, 640);
};
/* Hundre prikker, n av dem fylt med rødt og m med oransje i tillegg */
const hundre = (n, m, x0, y0) => seri(100, i => C(x0 + (i % 10) * 25, y0 + Math.floor(i / 10) * 20, 8, i < n ? ROD : i < n + m ? GUL : "#e4e1d8", 1.4));
/* Månedene med D-vitamin fra sola */
const solaret = () => { const m = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], sol = [0, 0, 0, .5, 1, 1, 1, 1, .7, 0, 0, 0]; return fig(640, 172, m.map((n, i) => R(8 + i * 52, 20, 48, 62, sol[i] ? sol[i] === 1 ? "#f6c945" : "#f9e3a0" : "#8fa3bf", 6, 1.6) + (sol[i] ? C(32 + i * 52, 51, 12, "#fff3bf", 1.6) + seri(8, k => { const a = k * Math.PI / 4; return strek(`M${rd(32 + i * 52 + Math.cos(a) * 15)} ${rd(51 + Math.sin(a) * 15)}L${rd(32 + i * 52 + Math.cos(a) * 20)} ${rd(51 + Math.sin(a) * 20)}`, S, 1.6); }) : P(`M${26 + i * 52} 40a13 13 0 1 0 14 20a15 15 0 0 1 -14 -20Z`, "#dfe6f0", 1.6)) + TX(32 + i * 52, 104, n, { s: 18 })).join("") + R(8, 124, 20, 16, "#f6c945", 3, 1.4) + TX(36, 139, "huden kan lage vitamin D av sola", { s: 18, a: "start", v: 500 }) + R(8, 148, 20, 16, "#8fa3bf", 3, 1.4) + TX(36, 163, "vitamin D må komme fra maten", { s: 18, a: "start", v: 500 }), "De tolv månedene. Fra april til september kan huden lage vitamin D av sola i Norge. Fra oktober til mars må det komme fra maten", 640); };
/* Fotografiet fra 1972: disken, kokken halvt bortvendt og tre kopper */
const foto72 = () => { const D = "#5b4a38", M = "#9b8467", L = "#e2d2b4", H = "#f3e9d3", kopp = x => R(x, 236, 46, 40, H, 6, 2.2, D) + P(`M${x + 46} 244c18 -2 18 24 0 24`, "none", 5, D) + strek(`M${x + 12} 222q-6 -8 0 -16M${x + 28} 222q-6 -8 0 -16`, H, 2.4);
  return fig(520, 340, R(2, 2, 516, 336, "#fbf7ee", 4, 1.6, "#c9bda4") + R(22, 22, 476, 276, L, 0, 0) + R(22, 22, 476, 120, "#cbb692", 0, 0) + R(300, 40, 170, 92, "#b39c78", 2, 2, D) + seri(4, i => strek(`M312 ${62 + i * 18}h104M436 ${62 + i * 18}h22`, H, 2.6)) + strek("M40 96H250", D, 4) + [52, 92, 132].map(x => P(`M${x} 96v-22h26v22Z`, H, 2, D)).join("") +
    P("M176 232C172 172 184 140 214 134C246 140 262 172 258 232Z", H, 2.4, D) + strek("M196 142C200 176 200 206 198 232M236 142C234 160 236 176 234 190", M, 2.4) + strek("M186 190H252", D, 3) + strek("M214 190l-12 26M218 190l10 26", D, 2.6) + E(219, 106, 22, 27, "#a98a66", 2.2, D) + P("M196 108C190 78 212 70 228 76C242 80 244 92 240 98C230 92 222 96 218 108C214 124 206 126 200 122Z", D, 0) + P("M252 166C270 176 282 196 290 214l-12 8C268 204 258 194 250 190Z", H, 2.2, D) +
    R(22, 232, 476, 66, M, 0, 2.2, D) + R(22, 232, 476, 10, "#7f6a50", 0, 0) + kopp(64) + kopp(338) + kopp(420) + TX(32, 324, "Dampen, 1972", { s: 19, a: "start", v: 500, f: D }), "Et gammelt, brunt fotografi. En mann i hvite kokkeklær og forkle står halvt bortvendt bak en disk med tre kopper. På veggen henger menyen. Under står det Dampen, 1972", 520); };
Object.assign(B9.v, { stolper, hundre });

B9.mer = [...(B9.mer || []), () => [
{ navn: "Mat og helse over tid",
  laer: ["forklare hva vitaminer og mineraler gjør, og hvor de finnes", "tilberede mat så næringsstoffene blir med til bordet", "bruke Kostholdsplanleggeren og vurdere hva tallene ikke sier", "forklare hvordan kosthold kan påvirke risikoen for sykdom, uten å gi noen skylden", "lese overskrifter med prosent uten å la deg lure"],
  inn: [
    `«Kokken på Dampen holdt meg i live», sier Odd Arne. «Jeg var atten da jeg begynte på verftet, og jeg var alltid sulten.»

«Jeg spiste det samme som ham i tretten år», sier Arnfinn. «Han har fått sukkersyke, og jeg har høyt blodtrykk. Så det kan ikke ha vært så sunt.»

Det er torsdag 12. mars. Fem mennesker har spist den samme maten på samme sted, på samme dag i uka, i mange år. Rigmor er snart 90 og går tur hver dag. Unni har skjørt skjelett og har brukket håndleddet to ganger. Bjarne har aldri vært syk «mer enn to dager».

Hva gjorde maten med dem?

Det ærlige svaret er at ingen kan vite det. De arbeidet ulikt, sov ulikt og har ulike gener. Noen røykte. Men når forskere følger *hundretusener* av mennesker i tiår etter tiår, blir det mulig å se mønstre. Dette kapitlet handler om hva mønstrene sier, og om hvorfor de aldri kan fortelle hvem sin skyld noe er.

På tavla står det en regel, og den gjelder hele kapitlet: *Vi snakker om maten, ikke om kroppen til noen.*`
  ],
  del: [
  { navn: "Vitaminer og mineraler", ferd: ["mh9-vitaminer"], antall: [1, 1, 1, 1, 1], inn: [
    `Bjarne dro til sjøs som sekstenåring og husker historiene de gamle fortalte. For to-tre hundre år siden kunne halve mannskapet dø på en lang seilas. Tannkjøttet blødde, gamle sår åpnet seg, og folk ble så slappe at de ikke kom ut av køya. Sykdommen heter **skjørbuk**. De hadde mat nok: skipskjeks, salt kjøtt og øl. I 1747 ga skipslegen James Lind to syke sjømenn appelsiner og sitron hver dag, og etter seks dager var den ene tilbake i arbeid. Det manglet noe i maten, men ingen visste hva. Stoffet ble funnet først rundt 1930. Vi kaller det vitamin C.

Karbohydrater, fett og protein gir energi og byggemateriale. **Vitaminer** og **mineraler** gir ingen energi i det hele tatt, men uten dem får ikke kroppen brukt resten. Vi trenger bare bitte små mengder. De måles i **milligram** (mg, tusendels gram) og **mikrogram** (µg, milliondels gram).`,
    { f: F.bilde("naering", { navn: true }), t: "Viktige vitaminer og mineraler, med gode kilder." },
    `Vitaminer lages av planter, dyr og bakterier. Mineraler, som jern og kalsium, er grunnstoffer fra berg, jord og hav. Vitaminene deles i to grupper, og forskjellen betyr noe på kjøkkenet:`,
    { tab: [["", "Fettløselige", "Vannløselige"], ["Hvilke", "A, D, E og K", "C og B-vitaminene"], ["I kroppen", "kan lagres", "lagres lite (unntatt B12)"], ["I gryta", "blir i maten", "lekker ut i vannet"], ["Husk", "litt fett til maten", "kort tid, lite vann"]] },
    `### Fra råvare til gaffel

Vitamin C løser seg i vann og tåler dårlig varme. Koker du grønnsaker lenge i mye vann, havner en del av vitaminene i vasken. Bruker du kokevannet i en suppe eller saus, har du ikke mistet dem.`,
    { f: stolper([["rå", 126, "#d9574c"], ["ovnsbakt", 103, "#e08a5b"], ["kokt", 95, "#e9b79a"]], "Vitamin C i rød paprika per 100 gram: rå 126, ovnsbakt 103 og kokt 95 milligram", { enhet: "mg vitamin C i 100 g rød paprika" }), t: "Selv kokt paprika har mye mer enn en rå appelsin (54 mg)." },
    `### Fire å passe på

De fleste i Norge får nok av nesten alt når de spiser variert. Fire stoffer er det lurt å kjenne ekstra godt.

**Jern** er med på å frakte oksygen i blodet. Får du for lite over lang tid, kan du bli slapp og tungpustet. De som menstruerer, trenger mer. Vitamin C i det samme måltidet øker **opptaket**, altså hvor mye som kommer inn i blodet. Te og kaffe til maten gjør det motsatte.`,
    { f: stolper([["leverpostei", 6.7, "#a8653f"], ["havregryn", 4.1, "#d8b77a"], ["kokte linser", 2.4, "#8a6a3f"], ["kjøttdeig", 1.9, "#b5452c"], ["egg", 1.8, "#f0c95a"]], "Jern i 100 gram mat: leverpostei 6,7, havregryn 4,1, kokte linser 2,4, kjøttdeig 1,9 og egg 1,8 milligram", { enhet: "mg jern per 100 g" }), t: "Jernet i kjøtt tas lettere opp enn jernet i planter. Derfor hjelper det med vitamin C til linsene." },
    `Se på side 41 igjen: linser og kikerter med jern, tomat med vitamin C og noe surt på toppen. Kokken satte sammen maten akkurat slik en ernæringsfysiolog ville anbefalt. Om han visste det, vet vi ikke.

**Vitamin D** hjelper kroppen å bygge skjelettet av kalsium. Huden lager det selv når sola står høyt nok.`,
    { f: solaret(), t: "Omtrentlig for Norge. Lengst nord er sesongen kortere." },
    `Fra oktober til og med mars må vitamin D komme fra maten: fet fisk, egg og melk eller margarin med tilsatt vitamin. For mange er tran eller et tilskudd et enkelt svar i mørketida.

**Kalsium** finnes i melk, yoghurt, ost, grønnkål og plantedrikk med tilsatt kalsium. Skjelettet bygges tettest mens du er ung, og det lageret bruker du av resten av livet.

**Jod** styrer **stoffskiftet**, altså hvor fort kroppen bygger opp og bryter ned stoffer. Kokt torsk har 325 µg per 100 g, brunost 202, egg 56, melk 16 og laks bare 4. Planter har nesten ikke jod. Fra 2025 kan norske produsenter ha mer jod i saltet. Målet er ikke at vi skal spise mer salt, men at saltet vi likevel bruker, gjør mer nytte.`,
    { feil: "Mange tror at mer alltid er bedre, og at en vitaminpille kan rette opp resten.", rett: "Fettløselige vitaminer lagres i kroppen, og for mye kan skade. En pille mangler dessuten fiberen, proteinet og alt det andre i maten." },
    { tab: [["Hvem", "Kan trenge ekstra"], ["lite sol og lite fet fisk", "vitamin D"], ["kraftig menstruasjon", "jern"], ["planlegger å bli gravid", "folat"], ["spiser vegansk", "B12, jod og kalsium"], ["spedbarn", "vitamin D"]], t: "Tror du at du mangler jern, tar legen en enkel blodprøve. Ikke ta jerntabletter på egen hånd." },
    { eks: "Et vegansk kosthold mangler naturlig B12. Hvilke tre veier finnes for å få det, og hvorfor er det ikke nok å spise mer grønnsaker?", los: ["B12 lages av bakterier og finnes naturlig bare i mat fra dyr.", "Mer grønnsaker gir altså mer av alt annet, men fortsatt ikke B12.", "Mulighetene er mat som er **beriket** (tilsatt B12), som noen plantedrikker, eller et tilskudd. Den tredje er å ha med litt melk, ost eller egg, men da er kostholdet ikke lenger vegansk."] },
    { gjor: "**Du trenger:** 1 brokkoli, kasserolle med lokk, 1 dl målebeger, et høyt glass og en klokke.\n\n1. Del brokkolien i like store buketter, i to hauger.\n2. Kok den ene haugen i 1 liter vann i ti minutter. Hell kokevannet i glasset.\n3. Damp den andre i 1 dl vann under lokk i fire minutter.\n4. Smak blindt. Gi poeng for smak, farge og knas.\n\n**Se etter:** Vannet i glasset har fått farge og smak som var i brokkolien. Vitamin C kan du ikke se, men det har gått samme vei.", navn: "Forsøk: Hva ble igjen i vannet?" },
    { f: F.oppskrift({ tittel: "Linsesuppe med rå paprika", porsjoner: 4, tid: "35 min", bilde: F.rett("suppe", { alt: "En skål suppe" }), ting: [[3, "dl", "røde linser"], [1, "", "løk"], [2, "", "gulrøtter"], [2, "fedd", "hvitløk"], [2, "ss", "olje"], [1, "ts", "spisskummen"], [1, "boks", "hakkede tomater (400 g)"], [1, "l", "vann"], [1, "", "terning grønnsaksbuljong"], [1, "", "rød paprika"], [.5, "", "sitron"]], utstyr: ["gryte", "kniv og fjøl"], steg: ["Hakk løk, gulrot og hvitløk. Fres dem i oljen i fem minutter. Rør inn spisskummen.", "Skyll linsene. Ha dem i gryta med tomat, vann og buljong.", "La suppa småkoke i ca. 20 minutter, til linsene går i stykker når du rører.", "Skjær paprikaen i små terninger imens.", "Smak til med sitronsaft. Strø paprikaen over i skålene, ikke i gryta."], tips: "Røde linser er avskallet og trenger ikke bløtlegging. Sjekk buljongen for selleri og gluten." }), t: "Jern fra linsene, vitamin C fra rå paprika og sitron." },
    `**Slik vet du at den er ferdig:** Linsene har mistet formen, og suppa er tykk uten jevning. Den tykner videre når den står, så spe med litt vann dagen etter. **Smak på forskjellen:** Ta en skje før og etter sitronen.`
  ], oppg: [
    { grad: 1, sp: "Sorter i fettløselige og vannløselige: B12, D, C, A, folat, K, E.", svar: "Fettløselige: A, D, E, K. Vannløselige: B12, C, folat (et B-vitamin)." },
    { grad: 2, sp: "Hvor mange prosent av C-vitaminet mistet paprikaen da den ble\n\na) bakt i ovnen\n\nb) kokt?", svar: "a) 126 − 103 = 23 mg, og 23 : 126 ≈ 18 %. b) 126 − 95 = 31 mg, og 31 : 126 ≈ 25 %." },
    { grad: 3, sp: "Gjør om frokosten så jernopptaket blir bedre, uten å bytte hovedrett: havregrøt med sukker og kanel, og en kopp te.", svar: "For eksempel: bær eller appelsin på grøten i stedet for bare sukker, og vent med teen til en time etter maten. Vitamin C øker opptaket, og te senker det." },
    { grad: 4, sp: "Hvor mange gram kokt torsk og hvor mange desiliter melk trengs for å få 150 µg jod? (1 dl melk veier ca. 100 g.) Hva betyr svarene for den som ikke spiser fisk?", svar: "Torsk: 150 : 325 · 100 ≈ 46 g. Melk: 150 : 16 ≈ 9,4 dl. Uten hvit fisk må jodet komme fra flere kilder, som melk, ost, egg og jodert salt, eller fra tilskudd." },
    { grad: 4, sp: "James Lind ga seks par sjømenn seks ulike behandlinger, og de to som fikk frukt, ble friske. Bruk det du lærte om smaksprøver, og finn én styrke og én svakhet ved forsøket.", svar: "Styrke: Han sammenlignet grupper som ellers fikk samme mat og stell, og endret bare én ting. Svakhet: Bare to personer i hver gruppe, så flaks kunne spilt inn. De visste også hva de fikk." },
    { grad: 5, sp: "Lag en middag for en veganer i januar som gir jern med godt opptak, kalsium og jod. Hvilke stoffer må likevel komme fra beriket mat eller tilskudd? Begrunn.", svar: "For eksempel linse- eller kikertgryte med rå paprika og grønnkål, laget med jodert salt, og beriket havredrikk til. Linser gir jern, paprika vitamin C, grønnkål og drikk kalsium. Vitamin B12 og D finnes ikke naturlig i en slik middag, og jod fra salt alene blir lite, så beriket mat eller tilskudd trengs." }
  ] },
  { navn: "Tall fra nettet", ferd: ["mh9-digitalt"], antall: [1, 1, 1, 1, 1], inn: [
    `Var det sunn mat, det de fikk på Dampen? I stedet for å mene noe kan klassen regne. **Matvaretabellen** er en gratis oversikt på nettet over hva som finnes i over to tusen matvarer. Mye av det er analysert i laboratorium. **Kostholdsplanleggeren.no** bruker de samme tallene og regner for deg. Begge er laget av myndighetene (Helsedirektoratet og Mattilsynet).

Ine legger inn én porsjon av torsdagsretten, slik den står på tavla. Den krokete er ukjent, så den må hun hoppe over.`,
    { tab: [["Én porsjon", "Protein", "Fiber", "Jern"], ["linser, tørre, 40 g", "8,2 g", "9,2 g", "3,0 mg"], ["ris, tørr, 40 g", "3,1 g", "0,4 g", "0 mg"], ["kikerter, 60 g", "3,7 g", "4,8 g", "0,8 mg"], ["hakket tomat, 200 g", "1,6 g", "2,0 g", "1,4 mg"], ["løk, 120 g", "1,2 g", "4,8 g", "0,2 mg"], ["**Sum**", "**17,8 g**", "**21,2 g**", "**5,4 mg**"]], t: "Regnet ut fra Matvaretabellen (2026), avrundet. Salt og olje er ikke tatt med." },
    `«Tjueen gram fiber», leser Milan. «Er det mye?»

Voksne bør ha minst 25 til 35 gram om dagen. Én tallerken fra 1971 dekker altså det meste. Å vite om et tall er stort, er halve jobben. Alene er det bare et tall.

### Slik gjør du det

Når du skal registrere mat, trenger du tre ting: **hva**, **hvor mye** og **hvordan det var laget**. «Pasta» er for lite. «Fullkornspasta, kokt, 3 dl» gir et bedre svar. Velg også riktig utgave av maten: *kokt* eller *tørr*. Linser har 20 g protein per 100 g når de er tørre, og bare 8 g når de er kokt. Det er ikke fordi proteinet forsvinner, men fordi de har drukket vann.`,
    { eks: "Hvor mye fiber er det i en porsjon havregrøt laget av 1 dl havregryn? 1 dl veier 40 g, og havregryn har 12 g fiber per 100 g.", los: ["Ett gram havregryn har $12:100=0,12$ g fiber.", "40 gram har $40\\cdot 0,12=4,8$ g.", "Rådet for voksne er 25–35 g om dagen, så det er omtrent en sjettedel. Med bær og frø på toppen blir det mer."] },
    `### Møt Kim

På skolen bruker vi en **tenkt person**, ikke oss selv. Det er en grunn til det. Hva du spiser, og hvordan det går med kroppen din, er private opplysninger. Kim, 15 år, finnes ikke og har ingenting imot å bli sett på.`,
    { f: B9.v.stolper([["fiber", 62], ["vitamin C", 138, "#8fbf7a"], ["vitamin D", 35, "#d9574c"], ["kalsium", 106, "#8fbf7a"], ["jern", 81], ["jod", 58]], "Kims uke i prosent av anbefalt: fiber 62, vitamin C 138, vitamin D 35, kalsium 106, jern 81 og jod 58", { maks: 150, mal: [100, "anbefalt = 100 %"] }), t: "Kims uke i januar, i snitt per dag." },
    `Se etter **mønster**, ikke etter feil. Lite fiber og litt lite jern kan bety lite grovt brød og belgvekster. Lite jod og vitamin D kan bety lite fisk. Da er spørsmålet: *Hvilken mat kunne fylt på?* Én fiskemiddag, en brødskive med makrell i tomat og grovere brød løser det meste, uten at Kim trenger å slutte med noe.`,
    { eks: "Kims vitamin D var 8, 12, 165, 10 og 5 prosent av anbefalt fra mandag til fredag. Hva er snittet, og hva skjedde på onsdag?", los: ["Summen er $8+12+165+10+5=200$.", "Snittet er $200:5=40$ prosent.", "Onsdag var det laks til middag. Én porsjon fet fisk trekker opp hele uka.", "Derfor sier én enkelt dag nesten ingenting. Kroppen jevner ut, og det må du gjøre når du regner også. Se på minst en uke."] },
    `### Det verktøyet ikke vet

Et program som viser tall med komma, virker veldig sikkert. Men svaret er aldri bedre enn det du putter inn.

- **Folk glemmer.** Smøret på skiva, melka i kaffen og det de spiste stående.
- **Folk gjetter.** En «liten» porsjon pasta kan være 1 dl eller 3 dl.
- **Folk endrer seg.** Når vi vet at vi blir målt, spiser vi litt annerledes.
- **Maten varierer.** To brød med samme navn kan ha 4 g og 8 g fiber.

**Anbefalingene** er dessuten laget for grupper og har litt å gå på. Å ligge på 90 prosent en uke er ikke det samme som å mangle noe.

### Hvem eier appen?`,
    { tab: [["", "Offentlig verktøy", "Gratis app (tenkt)"], ["Laget av", "myndighetene", "et firma"], ["Lever av", "offentlige penger", "reklame og pluss-utgave"], ["Mattallene", "fra Matvaretabellen", "lagt inn av brukere"], ["Gir karakter", "nei", "rødt, gult, grønt"]] },
    `Mange apper gir maten farger eller poeng, eller teller energi mot et mål om å forandre kroppen. De er ikke laget for folk som vokser. Olje og nøtter får gjerne rødt for alt fettet, enda de er bra å ha i kosten. Spør alltid: *Hvem har laget den, hva lever den av, og hvor blir det av opplysningene mine?*

Kjennes det stressende å registrere mat, er det lurt å slutte. Blir mat eller kropp noe du tenker på hele tida, kan du snakke med en voksen du stoler på, helsesykepleier eller Alarmtelefonen 116 111. Den er gratis og åpen hele døgnet.`,
    { f: F.oppskrift({ tittel: "Havregrøt med bær", porsjoner: 2, tid: "10 min", bilde: F.rett("havregrot", { alt: "En skål havregrøt med bær" }), ting: [[2, "dl", "havregryn"], [3, "dl", "melk eller havredrikk"], [3, "dl", "vann"], [2, "krm", "salt"], [1.5, "dl", "bær, ferske eller fryste"], [2, "ss", "solsikkefrø eller nøtter"]], utstyr: ["kasserolle", "sleiv"], steg: ["Ha havregryn, vann og melk i kasserollen. Kok opp mens du rører.", "Skru ned, og la grøten småkoke i ca. fem minutter. Rør i bunnen.", "Rør inn saltet. La grøten hvile i ett minutt, så den tykner.", "Server med bær og frø på toppen."], tips: "Importerte, fryste bær skal koke i ett minutt først. Noen partier har hatt virus som gir magesyke." }), t: "Billig, og 4,8 g fiber i hver porsjon før bærene." },
    `**Slik vet du at den er ferdig:** Grøten slipper bunnen når du rører, og den renner sakte av sleiva. **Varier:** Riv et eple i sammen med litt kanel, eller bytt ut melka med vann og ha en skje peanøttsmør på toppen.`
  ], oppg: [
    { grad: 1, sp: "Skriv disse om, så de kan brukes i Kostholdsplanleggeren:\n\na) «litt fisk»\n\nb) «brødskiver med pålegg»", svar: "For eksempel: a) torsk, kokt, 150 g. b) to skiver grovt brød (ca. 80 g), 10 g margarin og 20 g gulost." },
    { grad: 2, sp: "Bruk tabellen over torsdagsretten. Hvor stor del av fiberen kommer fra linser og kikerter til sammen?", svar: "9,2 + 4,8 = 14,0 g av 21,2 g. 14,0 : 21,2 ≈ 66 %, altså to tredeler." },
    { grad: 3, sp: "Alex fikk disse tallene for en uke, i prosent av anbefalt: fiber 118, vitamin C 155, vitamin D 28, kalsium 61, jern 112, jod 34. Hvilken måte å spise på kan gi et slikt mønster, og hvilke to matvarer ville hjulpet mest?", svar: "Mye grønt og grovt, men lite melk og fisk, kanskje vegansk. Plantedrikk med tilsatt kalsium (og gjerne jod, D og B12) ville hjulpet, og hvit eller fet fisk hvis Alex spiser det. Ellers tilskudd av D og jod." },
    { grad: 4, sp: "Regn ut hvor mye protein retten får per porsjon hvis den krokete er\n\na) potet (100 g kokt, 2 g protein)\n\nb) reker (50 g, ca. 10 g protein)\n\nc) tørr pasta (25 g, 12 g protein per 100 g)\n\nKan regnestykket fortelle hvilken det var?", svar: "a) 19,8 g. b) 27,8 g. c) 17,8 + 3,0 = 20,8 g. Nei. Det forteller hva retten ville inneholdt, men ikke hva kokken brukte. Næringstall er ikke spor." },
    { grad: 4, sp: "To elever registrerer den samme lunsjen og får 7 g og 9 g fiber. Nevn tre forklaringer, og si hvordan de kan finne ut hvilken som stemmer.", svar: "De har valgt ulike brød, ulik vekt på skivene, eller én har glemt noe (som gulrota). De kan legge listene ved siden av hverandre og sammenligne linje for linje." },
    { grad: 5, sp: "En kommune vil at alle elever skal registrere det de spiser i en app i en uke, «for å bedre folkehelsa». Skriv et kort høringssvar med to innvendinger og ett bedre forslag.", svar: "For eksempel: Opplysninger om mat og helse er private og kan komme på avveie. Å bli målt kan skape stress, og tallene blir upålitelige fordi folk endrer seg. Bedre: anonyme spørreskjemaer med frivillig deltakelse, eller å registrere hva kantina selger." }
  ] },

  { navn: "Mat og sykdom", ferd: ["mh9-sykdom"], antall: [1, 1, 1, 1, 1], inn: [
    `Odd Arne har selv bedt om å få snakke med klassen. «Jeg fikk diabetes type 2 da jeg var seksti», sier han. «Det første naboen spurte om, var hva jeg hadde *spist*.» Han ser i bordet. «Broren min spiser kake hver dag. Han har ikke fått noe.»

Ingen blir syk av én pizza, og ingen blir frisk av én salat. Det som betyr noe, er **mønsteret gjennom mange år**, og selv da er maten bare én av mange ting som virker inn.`,
    { tab: [["Kan vi ofte gjøre noe med", "Styrer vi lite over"], ["mat og drikke", "genene våre"], ["bevegelse og søvn", "alder"], ["tobakk", "penger og arbeidstid"], ["å gå til legen i tide", "flaks og uflaks"]] },
    { regel: "Kosthold kan endre **risikoen** i en stor gruppe. Det kan aldri fortelle hvorfor ett bestemt menneske ble sykt. Sykdom er aldri et bevis på at noen har gjort noe galt.", navn: "Den viktigste setningen i kapitlet" },
    `**Risiko** er hvor sannsynlig noe er. Kostrådene bygger på hundrevis av studier der forskere har fulgt mange mennesker lenge. De som følger rådene, har i snitt lavere risiko for hjerte- og karsykdom, diabetes type 2 og noen typer kreft.

### Hjertet og fettet

Alt fett er ikke likt. **Mettet fett** er som regel fast i romtemperatur, som i smør, ost og fett kjøtt. **Umettet fett** er flytende, som i rapsolje, nøtter og fet fisk.`,
    { f: F.bilde("fettsyrer", { navn: true }), t: "I mettet fett er kjeden rett og pakkes tett. I umettet fett har den en knekk." },
    `Mye mettet fett gjennom mange år gir høyere **kolesterol** i blodet. Da kan fett legge seg i veggene i blodårene, årene blir trangere, og hjertet eller hjernen kan få for lite blod. Umettet fett gjør det motsatte. Derfor er rådet å *bytte*, ikke å kutte: rapsolje i panna i stedet for smør, laks i stedet for pølse. Kroppen trenger fett.

### Saltet du ikke ser

**Salt** binder vann i kroppen og kan gi høyere blodtrykk. Rådet for voksne er høyst 5,75 gram om dagen, omtrent en teskje. Det meste kommer ikke fra saltbøssa. Det ligger i maten når du kjøper den.`,
    { f: B9.v.stolper([["kaviar", 5.5, "#e9a08c"], ["salami", 4.9, "#c96a58"], ["kokt skinke", 2.4, "#eab7ae"], ["ferdigpizza", 1.2, "#e8c56d"], ["gulost", 1.2, "#f0d36b"], ["grovt brød", 1.1, "#c49a66"], ["havregryn", 0, "#d8c9a5"]], "Salt per 100 gram: kaviar 5,5, salami 4,9, kokt skinke 2,4, ferdigpizza 1,2, gulost 1,2, grovt brød 1,1 og havregryn 0 gram", { enhet: "g salt per 100 g" }), t: "Tall fra Matvaretabellen (2026). Brødet er ikke saltest, men mange spiser mye av det." },
    `Tunga venner seg til mindre salt på noen uker. Syre, urter, løk og godt brunet mat gir smak uten salt. Det er en av grunnene til at det står noe surt på toppen av retten på side 41.

### Diabetes er to sykdommer`,
    { tab: [["", "Type 1", "Type 2"], ["Hva skjer", "kroppen slutter å lage insulin", "insulinet virker dårligere"], ["Skyldes det maten?", "nei", "mat, gener, alder og bevegelse virker sammen"], ["Behandling", "insulin hele livet", "mat, bevegelse, ofte medisin"]], t: "Insulin er hormonet som slipper sukker fra blodet inn i cellene." },
    `Type 1 kan ingen spise seg til. Kroppens eget forsvar angriper cellene som lager insulin. Type 2 kommer oftest hos voksne.

### Hva fiber gjør

Etter et måltid stiger blodsukkeret. Loff og brus får det til å gå raskt opp og raskt ned. **Fiber** gjør at maten brytes ned saktere, så kurven blir lavere og rundere. Fiber er også mat for de gode bakteriene i tykktarmen, og folk som spiser mye fullkorn, har lavere risiko for tarmkreft.`,
    { sim: "blodsukkermat", o: { mat: "grovt", fiber: "ja" }, t: "Grovt brød med grønnsaker og bønner (grønn kurve) sammenlignet med loff alene (stiplet)." },
    `### Overskrifter med prosent

I 2015 meldte Verdens helseorganisasjon (WHO) at 50 gram **bearbeidet kjøtt** hver dag, altså røkt, saltet eller konservert kjøtt som bacon og pølse, øker risikoen for tarmkreft med omtrent 18 prosent. Det høres enormt ut. Men 18 prosent *av hva*?`,
    { f: fig(640, 278, TX(130, 24, "spiser lite", { s: 19 }) + B9.v.hundre(5, 0, 18, 50) + TX(130, 268, "5 av 100", { s: 20, v: 700, f: ROD }) + TX(480, 24, "50 g hver dag", { s: 19 }) + B9.v.hundre(5, 1, 368, 50) + TX(480, 268, "6 av 100", { s: 20, v: 700, f: ROD }), "To ganger hundre prikker. Til venstre er fem røde, til høyre er fem røde og én gul"), t: "Omtrent så mange får tarmkreft i løpet av livet. Den gule prikken er de 18 prosentene." },
    { eks: "Risikoen er 5 av 100 og øker med 18 prosent. Hvor stor blir den, og hvor mange flere av 1000 blir syke?", los: ["18 prosent av 5 er $0,18\\cdot 5=0,9$.", "Ny risiko: $5+0,9=5,9$, altså omtrent 6 av 100.", "Av 1000 mennesker blir det 59 i stedet for 50, altså 9 flere.", "«18 prosent høyere» er **relativ risiko**. «Fra 5 til 6 av 100» er **absolutt risiko**. Begge er sanne, men bare den siste lar deg vurdere hvor mye det betyr."] },
    `Rådet om å spise lite bearbeidet kjøtt er godt, for det gjelder mange mennesker og mange år. Men du trenger ikke være redd for pølsa på 17. mai.`,
    { snakk: "Naboen spurte Odd Arne hva han hadde spist. Hva kunne naboen sagt i stedet? Hvorfor er det lett å tro at syke har seg selv å takke?" },
    { f: F.oppskrift({ tittel: "Ovnsbakte rotgrønnsaker med kikerter", porsjoner: 4, tid: "50 min", ovn: "210 grader", bilde: F.rett("ovnsgronnsaker", { alt: "Ovnsbakte grønnsaker" }), ting: [[4, "", "gulrøtter"], [.5, "", "kålrot"], [4, "", "poteter"], [1, "", "rødløk"], [1, "boks", "kikerter (400 g)"], [2, "ss", "rapsolje"], [1, "ts", "tørket timian"], [.5, "ts", "salt"], "Dressing", [2, "dl", "yoghurt naturell"], [.5, "", "sitron"]], utstyr: ["stekebrett med bakepapir"], steg: ["Skru ovnen på 210 grader. Skrell og skjær rotgrønnsakene i like biter, ca. 2 cm.", "Skyll kikertene, og tørk dem godt med papir.", "Vend alt i olje, timian og salt. Fordel det i ett lag på brettet.", "Stek i 35–40 minutter. Snu én gang.", "Rør yoghurt og saften av sitronen, og server ved siden av."], tips: "Ligger bitene oppå hverandre, damper de og blir bløte. Bruk heller to brett. Uten melk: hummus i stedet for yoghurt." }), t: "Fiber, umettet fett og lite salt, og smaken kommer fra bruningen." },
    `**Slik vet du at de er ferdige:** Kantene er brune, og en kniv glir rett gjennom den største gulrotbiten. **Varier:** Persillerot, rødbete, søtpotet eller hodekål i båter går like godt.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på diabetes type 1 og type 2? Svar med to setninger.", svar: "Ved type 1 slutter kroppen å lage insulin, og det skyldes ikke maten. Ved type 2 virker insulinet dårligere, og gener, alder, bevegelse og mat kan spille sammen." },
    { grad: 2, sp: "En lunsj er to skiver grovt brød (80 g), gulost (20 g) og kokt skinke (20 g). Hvor mye salt er det? Bruk figuren.", svar: "Brød: 0,8 · 1,1 = 0,88 g. Ost: 0,2 · 1,2 = 0,24 g. Skinke: 0,2 · 2,4 = 0,48 g. Til sammen 1,6 g. Det er over en firedel av de 5,75 grammene som er rådet for en hel dag." },
    { grad: 3, sp: "Gjør om rådene så de sier hva man kan gjøre *mer* av:\n\na) «Slutt med loff.»\n\nb) «Ikke stek i smør.»\n\nc) «Kutt ut pølse.»", svar: "For eksempel: a) «Prøv et grovere brød til halvparten av skivene.» b) «Stek i rapsolje.» c) «Ha fisk eller bønner på taco eller pasta én gang i uka.»" },
    { grad: 4, sp: "«Ny studie: Kaffe dobler risikoen for sjelden sykdom!» I artikkelen står det at risikoen går fra 1 til 2 av 10 000. Skriv en ny overskrift som er like kort, men ærligere, og forklar hvorfor den gamle ikke var løgn.", svar: "For eksempel: «Kaffe kan gi én ekstra syk per 10 000.» En økning fra 1 til 2 er en dobling, så det gamle tallet var riktig, men leseren fikk ikke vite utgangspunktet." },
    { grad: 4, sp: "Folk som spiser mye fullkorn, er i snitt friskere. Nevn to andre forklaringer enn kornet, og fortell hva forskere kan gjøre for å finne ut mer.", svar: "De kan også trene mer, røyke mindre eller ha bedre råd. Forskerne kan sammenligne folk som er like på de andre områdene, følge dem lenge, se om mange studier peker samme vei, og prøve å finne ut hvordan fiber virker i kroppen." },
    { grad: 5, sp: "Arnfinn sier: «Vi spiste det samme i tretten år. Han ble syk, jeg ble det ikke av det samme. Altså betyr ikke maten noe.» Svar ham vennlig og med fagord.", svar: "For eksempel: To personer er altfor få til å si noe om risiko. Gener, arbeid, alder, søvn og flaks er også ulike, og én lunsj i uka er en liten del av kosten. I store grupper ser vi at kosthold flytter risikoen, men det kan aldri forklare hvorfor akkurat én ble syk." }
  ] },
  { navn: "Test deg selv", inn: [
    `Å snakke om mat og helse krever to ting på en gang: at du har orden på tallene, og at du er grei mot folk. Her er et eksempel på hvordan man leser en overskrift med begge deler på plass.`,
    { eks: "En nettavis skriver: «Folk som spiser frokost, lever lenger. Hopper du over frokosten, øker risikoen for hjertesykdom med 20 prosent!» Vurder påstanden.", navn: "Mønstersvar: å lese en helsenyhet", los: ["**Hva er tallet?** 20 prosent er relativ risiko. Avisa skriver ikke hva risikoen var i utgangspunktet. Er den 5 av 100, blir den 6 av 100. Er den 1 av 1000, blir den 1,2 av 1000.", "**Er det årsak eller sammenheng?** Folk som hopper over frokosten, kan også sove mindre, røyke mer eller arbeide nattskift. Da kan det være det som gir risikoen.", "**Hvem er undersøkt?** Var det 50 eller 50 000 mennesker? Var de voksne? Da sier studien lite om en på 14.", "**Hva sier flere kilder?** Én studie er ett innlegg i en samtale. Kostrådene bygger på mange studier som peker samme vei.", "**Hvordan sies det?** «Hopper du over» peker på leseren. En bedre setning er: «Frokost er en god vane for mange, men det er helheten som teller.»"] },
    `Bruk de samme fem spørsmålene neste gang noen deler en helsenyhet: *tallet, årsaken, hvem, flere kilder, ordene.*

### Uka etter

Unni har med seg en pose til klassen torsdag 19. mars. Det er et fotografi, tatt på kafeen i 1972. På disken damper det av tre kopper. Bak den står en ung mann i hvitt forkle, halvt bortvendt, som om han ikke vil være med. Det er det eneste bildet noen har av ham.

`,
    { f: foto72(), t: "Det eneste bildet av kokken. Ingen kan si akkurat hvilken måned det er tatt." },
    `«Spiste han aldri sammen med dere?» spør Ine.

«Jo da», sier Unni. «Men aldri ertesuppa. Og en måned i året spiste han ikke lunsj i det hele tatt. Han sto og serverte oss, og selv drakk han ikke en kopp kaffe engang.»

«Vi trodde han hadde vondt i magen», sier Odd Arne. «Vi spurte om han var syk. Han sa bare nei, og så lo han. Litt trist, tror jeg nå.»

«Hvilken måned var det?» spør Thuy.

De fem ser på hverandre. «Oktober», sier Arnfinn. «Det var de første årene.» «Nei, det var på sensommeren», sier Unni, «for det var varmt på kjøkkenet, og jeg syntes synd på ham.» «Det siste året var det i juni», sier Rigmor. «Det husker jeg, for det var rett før han stengte.»

Milan skriver opp alle tre. «Noen av dere må huske feil», sier han.

Kristin ser på regelen på tavla. *Vi snakker om maten, ikke om kroppen til noen.* «Vi vet ikke hvorfor han ikke spiste», sier hun. «Det kan være mange grunner, og det var hans egen sak. Men det står i loggen, for dere har alle sagt det samme: én måned, hvert år.»

Thuy skriver det ned akkurat slik de sa det: *Oktober, de første årene. Sensommeren, midt på syttitallet. Juni, i 1983.* Hun stryker ingen av dem.

### Det tallene ga oss

Klassen vet nå mer om retten enn de fleste vet om middagen sin. Den har mye fiber, protein fra to slags belgvekster, jern sammen med vitamin C, og nesten ikke mettet fett. Den er laget av billige varer som tåler lagring. Slik mat finnes over hele verden, i land der mange har lite penger og lange arbeidsdager. *Hvem lager akkurat denne?* Det sier ikke Matvaretabellen noe om.`
  ], oppg: [
    { grad: 1, sp: "Hvilket stoff er det?\n\na) Frakter oksygen i blodet.\n\nb) Styrer stoffskiftet, finnes i hvit fisk.\n\nc) Lages i huden om sommeren.\n\nd) Hjelper jernopptaket.", svar: "a) Jern. b) Jod. c) Vitamin D. d) Vitamin C." },
    { grad: 2, sp: "Lag en huskelapp på tre linjer om hvordan man tar vare på vitaminene når man koker brokkoli.", svar: "For eksempel: Lite vann eller damp, og kok vannet opp først. Kort tid, 3–4 minutter. Bruk kokevannet i saus eller suppe." },
    { grad: 3, sp: "Forklar hvorfor det er riktig å si «rapsolje er et godt valg for hjertet», men galt å si «hen fikk hjerteinfarkt fordi hen brukte smør».", svar: "Det første gjelder risiko i store grupper over lang tid. Det andre påstår at vi vet årsaken hos ett menneske, og det gjør vi ikke. Gener, alder, røyking og flaks virker også inn." },
    { grad: 3, sp: "Hva gir mest jern, 40 g havregryn (4,1 mg per 100 g) eller 100 g kokte linser (2,4 mg per 100 g)? Regn ut begge.", svar: "Havregryn: 0,4 · 4,1 = 1,64 mg. Linser: 2,4 mg. Porsjonen med linser gir altså mest, enda havregryn har mer per 100 g." },
    { grad: 4, sp: "En risiko er 2 av 100. En reklame sier at en pille *halverer* risikoen. Hvor mange av 100 slipper sykdommen på grunn av pillen? Hvor mange må ta pillen for at én skal ha nytte av den?", svar: "Risikoen blir 1 av 100, så én av 100 slipper sykdommen. 100 personer må ta pillen for at én skal ha nytte av den." },
    { grad: 4, sp: "Arnfinn, Unni og Rigmor sier oktober, sensommer og juni. Milan tror at minst to husker feil. Finn en forklaring der alle tre har rett.", svar: "De snakker om ulike år. Måneden kan ha flyttet seg: oktober i begynnelsen av 70-årene, sensommeren midt i, og juni i 1983. Noe som kommer litt tidligere hvert år, ville gitt akkurat dette mønsteret." },
    { grad: 5, sp: "Tenk deg at Arnfinn mener oktober 1971, og at Rigmor mener juni 1983. Hvor mange måneder har perioden flyttet seg, og hvor mange dager blir det omtrent per år?", svar: "Fra oktober og bakover til juni er det omtrent fire måneder, eller ca. 130 dager med litt slingringsmonn, på 12 år. Det er omtrent 11 dager per år." },
    { grad: 5, sp: "Skriv et kort råd om mat til en gruppe på din alder. Det skal være sant, konkret, uten skam og uten å love noe. Bytt med en medelev, og finn det svakeste ordet hos hverandre.", svar: "For eksempel: «Ha noe grovt og noe med farge i matpakka de fleste dagene. Det metter lenger, og du får fiber og vitaminer på kjøpet.» Svake ord å se etter: alltid, aldri, må, usunn, garantert." }
  ] }
  ],
  sam: ["Vitaminer og mineraler gir ikke energi, men trengs i små mengder. A, D, E og K er fettløselige, C og B er vannløselige.", "Kok kort i lite vann. Vitamin C øker opptaket av jern fra planter.", "Vitamin D må komme fra maten om vinteren. Jod finnes i hvit fisk, melk, ost og egg.", "Digitale verktøy er bare så gode som det du legger inn. Se på mønsteret i en uke. Det du spiser, er private opplysninger.", "Risiko gjelder grupper. Sykdom er aldri et bevis på at noen har gjort noe galt.", "Bytt mettet fett med umettet, velg grovt, og husk at det meste av saltet ligger i ferdig mat.", "Spør alltid «prosent av hva?». Fra 5 til 6 av 100 er 18–20 prosent mer, men bare én av 100."] }
]];
}
