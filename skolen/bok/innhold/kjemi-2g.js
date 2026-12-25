/* Kjemi 2, kapittel 7: Hjelpere. Katalysatorer og enzymer. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande } = BOKER["kjemi-2"].v;
const hylle = () => { const r = terning(17), farger = ["#b9a28a", "#8f9aa3", "#7c5a3c", "#c9c1b0", "#5d6b75", "#a8703f", "#d8cfc0", "#6f7f62", "#9c8f9f"]; return fig(640, 330, R(0, 0, 640, 330, "#efe9df", 6, 0) + seri(5, j => R(0, 62 + j * 58, 640, 7, "#a9855c", 0, 1.4) + seri(21, i => { const x = 14 + i * 29.6, y = 62 + j * 58, h = 14 + r() * 14, valgt = j === 2 && i === 13; return R(x, y - 42, 17, 42, "#f7fbfc", 5, 1.6) + R(x + 2, y - 2 - h, 13, h, valgt ? "#3b3f45" : farger[Math.floor(r() * 9)], 3, 0) + (valgt ? R(x - 6, y - 50, 29, 58, "none", 7, 4, ROD) : ""); })) + strek("M407 296V190", ROD, 3) + TX(407, 322, "magnetitt fra Sverige", { s: 19, f: ROD }), "Hyller med over hundre små prøverør fylt med pulver i ulike farger. Ett av dem er ringet inn: magnetitt fra Sverige", 640); };
const fe = (x0, y, n) => seri(n, i => C(x0 - 4 + i * 29.6, y, 15.6, "#9aa4ac", 1.8)) + seri(n - 1, i => C(x0 + 10.8 + i * 29.6, y + 25, 15.6, "#7f8a93", 1.8)), nn = (x, y) => C(x, y, 13, "#6d9bd3", 2) + TX(x, y + 6, "N", { s: 16, f: "#fff" }), hh = (x, y) => C(x, y, 9.5, "#fff", 2) + TX(x, y + 5, "H", { s: 13, f: MORK });
const overflate = () => { const kort = (x, y, tall, t, s) => R(x, y, 306, 176, "#f1f5f7", 6, 1.4, "#b8c2c8") + `<g transform="translate(${x} ${y})">` + fe(24, 128, 10) + s + TX(12, 25, tall + " " + t, { s: 18.5, a: "start" }) + `</g>`; return fig(640, 560, kort(6, 6, "1", "gassen lander", nn(70, 64) + nn(91, 64) + pil(80, 82, 80, 100, BLA, 3) + hh(196, 60) + hh(212, 60) + pil(204, 74, 204, 100, BLA, 3)) + kort(328, 6, "2", "N₂ rives fra hverandre", nn(76, 100) + nn(136, 100) + pil(98, 86, 78, 76, ROD, 3) + pil(114, 86, 134, 76, ROD, 3) + hh(204, 103) + hh(232, 103)) + kort(6, 192, "3", "hydrogen kobles på", nn(98, 100) + hh(122, 96) + hh(180, 103) + pil(170, 98, 136, 94, BLA, 3) + hh(236, 103)) + kort(328, 192, "4", "ett om gangen", nn(120, 96) + hh(97, 90) + hh(143, 90) + hh(212, 103) + pil(200, 96, 156, 82, BLA, 3)) + kort(6, 378, "5", "NH₃ slipper taket", nn(100, 60) + hh(78, 68) + hh(122, 68) + hh(100, 38) + pil(100, 104, 100, 80, GRONN, 3)) + kort(328, 378, "6", "plassen er ledig igjen", ""), "Seks bilder av ammoniakk som dannes på en jernoverflate: gassen lander, nitrogenmolekylet rives i to, hydrogen kobles på ett atom om gangen, og ammoniakk slipper taket så plassen blir ledig", 640); };
const mm = diagram({ x: [0, 20, 5], y: [0, 100, 25], xn: "substrat (mmol/L)", yn: "fart (% av største)", b: 600, h: 320, serier: [{ p: pk(0, 20, .5, s => 100 * s / (s + 2)), f: BLA, navn: "enzym", sted: [6, 88], a: "end" }, { p: pk(0, 20, .5, s => 100 * s / (s + 8)), f: ROD, navn: "med konkurrerende hemmer", sted: [19.6, 44], a: "end" }], alt: "Farten øker raskt med mengden substrat og flater ut mot 100 prosent. Med en konkurrerende hemmer stiger den saktere, men går mot samme grense" });
const temp = diagram({ x: [0, 80, 20], y: [0, 30, 10], xn: "temperatur (°C)", yn: "mL O₂ på 30 s", b: 600, h: 320, serier: [{ p: [[5, 7.4], [15, 12.1], [25, 18.3], [37, 24.2], [50, 15.8], [60, 3.1], [70, .4]], f: ORANSJE, punkt: true }], ekstra: (X, Y) => [[5, 7.4, 1.1], [15, 12.1, .9], [25, 18.3, 1.4], [37, 24.2, 1.2], [50, 15.8, 3.2], [60, 3.1, 1.1], [70, .4, .4]].map(([x, y, u]) => strek(`M${X(x)} ${Y(y - u)}V${Y(y + u)}M${X(x) - 6} ${Y(y - u)}h12M${X(x) - 6} ${Y(y + u)}h12`, S, 1.8)).join("") + TX(X(17), Y(25.5), "raskere molekyler", { s: 18, f: BLA }) + TX(X(66), Y(18), "enzymet\nødelegges", { s: 18, f: ROD }), alt: "Oksygen fra katalase i potet ved ulike temperaturer. Farten øker til 37 grader og faller så brått. Loddrette streker viser standardavvik" });
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 7 HJELPERE ==================== */
{ navn: "Hjelpere", f: hylle(),
  laer: ["forklare hvordan en katalysator gir en ny vei med lavere aktiveringsenergi", "skille homogen og heterogen katalyse, og følge en reaksjon på en overflate", "gjøre rede for hva katalysatorer betyr i industrien, i bilen og i lufta", "forklare hvordan enzymer virker, og hvorfor de tåler så lite", "undersøke et enzym og vurdere målingene"],
  inn: [
    `Kjemikeren Alwin Mittasch fikk en enkel og uoverkommelig oppgave: Finn et stoff som får nitrogen og hydrogen til å reagere fort nok til at det lønner seg. Ingen teori kunne si hvilket. Gruppen hans hos BASF bygde små ovner og prøvde alt de hadde. Fram til 1910 rakk de omtrent 2500 blandinger og 6500 forsøk.

I november 1909 ga et stykke magnetitt, jernmalm fra Sverige, uventet mye ammoniakk. Rent jern var dårlig. Malmen inneholdt små mengder av noe annet, og jakten gikk videre på *hva*. Svaret ble jern med litt aluminiumoksid, kalium og kalsium. I hovedsak brukes den samme blandingen ennå.

Lysbueovnen hadde ingen slik hjelper. Den hadde bare varme. Det er mye av forklaringen på at den ikke finnes lenger.`
  ],
  del: [
  { navn: "En ny vei over fjellet", ferd: ["kj2-katalyse"], km: "KM6216", antall: [1, 1, 1, 1, 1], inn: [
    `En reaksjon kan være spontan og likevel ikke skje. Hydrogenperoksid i en brun flaske har all grunn til å bli til vann og oksygen, men bruker måneder på det. Strø litt mangandioksid oppi, eller drypp det på et skrubbsår, og det bruser over på sekunder.

Stoffet du tilsatte, er der fortsatt etterpå. Det er en **katalysator**: et stoff som øker farten uten å bli brukt opp. Den gjør ikke den gamle veien lettere. Den tilbyr en *ny* vei, der det høyeste punktet er lavere.`,
    { f: F.energiprofil({ dH: -98, Ea: 75, kat: 49, vis: ["Ea", "dH", "kat"], navn: ["H₂O₂", "H₂O + ½ O₂"] }), t: "Spalting av hydrogenperoksid. Uten katalysator er toppen 75 kJ/mol. Med platina er den omtrent 49." },
    `Hvor mye hjelper det? Andelen kollisjoner som har nok energi, er omtrent $e^{-E_a/(R \\cdot T)}$. Senkes toppen med ΔE, øker farten derfor med en faktor:

$$\\text{faktor} = e^{\\Delta E/(R \\cdot T)}$$

Det er den samme typen uttrykk som ga oss K i kapittel 4, og den er like hissig. Små endringer i energien gir enorme endringer i fart.`,
    { eks: "Spalting av H₂O₂ har Eₐ = 75 kJ/mol uten katalysator, 57 kJ/mol med jodidioner og 49 kJ/mol med platina. Hvor mange ganger raskere går den ved 25 °C?", navn: "Atten kilojoule", los: ["**R · T:** 8,31 · 298 = 2476 J/mol = 2,48 kJ/mol.", "**Jodid:** 75 − 57 = 18 kJ/mol. $e^{18/2{,}48} = e^{7{,}27} \\approx 1400$.", "**Platina:** 75 − 49 = 26 kJ/mol. $e^{26/2{,}48} = e^{10{,}5} \\approx 36\\,000$.", "**Vurdering:** En reaksjon som tar et år, tar et kvarter. Regnestykket forutsetter at molekylene ellers treffer hverandre like godt på begge veiene, og det gjør de sjelden. Tallet er en størrelsesorden, ikke en måling."] },
    `Legg merke til hva katalysatoren *ikke* gjør. Start og slutt er de samme, så ΔH og ΔG er uendret, og da er K det også. Toppen senkes like mye sett fra begge sider. En katalysator for ammoniakk er derfor også en katalysator for å spalte ammoniakk.

### Homogen og heterogen

I **homogen** katalyse er katalysatoren i samme fase som reaktantene. H⁺ i en ester-blanding og jodid i hydrogenperoksid er eksempler. Den virker overalt, men er vanskelig å få ut etterpå.

I **heterogen** katalyse er den i en annen fase, nesten alltid et fast stoff med gass eller væske rundt. Den er lett å skille fra, men bare overflaten virker. Derfor lages den som fint pulver, nett eller porøse korn. Et stykke på størrelse med en sukkerbit kan ha en overflate på over hundre kvadratmeter, fordi det er fullt av porer.

### Slik ser det ut på jernet

Nitrogenmolekylet holdes sammen av en trippelbinding på 945 kJ/mol. Ingen gassmolekyler ved 400 °C har sjanse til å bryte den alene. På en jernoverflate skjer det i små skritt.`,
    { f: overflate(), t: "Ammoniakk på jern, forenklet. Bilde 2 er flaskehalsen." },
    `At det foregår slik, var en antagelse i over femti år. Tyskeren Gerhard Ertl gjorde den om til kunnskap. Han brukte rene krystaller av jern i nesten tomt rom, slapp på litt gass og målte hva som satt på overflaten. Når nitrogen lå på jernet og han slapp til hydrogen, forsvant nitrogen*atomene*. Da måtte molekylet være delt først. Ertl fikk nobelprisen i kjemi i 2007 for arbeidet med reaksjoner på overflater, nesten hundre år etter at prosessen var i gang. Fabrikken kom først, forklaringen sist.

### Å slå feil, og å bli forgiftet

En katalysator kan også *velge*. Brenner du ammoniakk i luft, vil den helst bli til nitrogen og vann. Det er verdiløst. Leder du den gjennom et fint nett av platina og rhodium ved omtrent 900 °C, blir over 90 % til NO:

$$\\text{4 NH₃(g) + 5 O₂(g) }$$ $$\\text{ → 4 NO(g) + 6 H₂O(g)}$$

Dette er **Ostwald-prosessen**, og det er slik NO til salpetersyre lages i dag. Gassen må forbi nettet på en brøkdel av et sekund, ellers går det for langt.

En liten del blir til lystgass, N₂O, som ingen vil ha. I hundre år gikk den rett ut. Yara utviklet i Porsgrunn en egen katalysator som ligger rett under platinanettet og fjerner over 90 % av den.`,
    { eks: "FNs klimapanel regner med 7 kg N₂O per tonn salpetersyre fra et middels anlegg uten rensing. N₂O varmer 273 ganger så mye som CO₂ over hundre år. Hvor mye CO₂ tilsvarer det for salpetersyren til én tønne, 63 kg?", navn: "Gassen ingen så", los: ["**N₂O:** 0,063 tonn · 7 kg/tonn = 0,44 kg.", "**Omregnet:** 0,44 kg · 273 = 120 kg CO₂-ekvivalenter.", "**Med katalysator som tar 90 %:** 12 kg.", "**Vurdering:** 120 kg er mye mer enn de 41 kg CO₂ det koster å lage ammoniakken i dag. En liten gass i skyggen av en stor. Den som bare teller CO₂, ser ikke det meste."] },
    `Katalysatorer kan også **forgiftes**. Svovel og karbonmonoksid setter seg fast på jernet og slipper ikke. En overflate med hvert tiende sete opptatt av svovel er ikke 90 % god, men mye dårligere, for nitrogen trenger flere ledige naboplasser for å bli delt. Derfor renses hydrogenet grundig. Av samme grunn måtte blyet ut av bensinen da bilene fikk katalysator:

$$\\text{2 CO + 2 NO → 2 CO₂ + N₂}$$

I bilen gjør altså platina, palladium og rhodium det motsatte av lysbuen. NO, som kostet så mye å lage, blir til nitrogen igjen.`,
    { feil: "En katalysator gir mer produkt.", rett: "Den gir samme likevekt, bare raskere. Men den kan gi mer *indirekte*: Når reaksjonen går fort nok ved lavere temperatur, kan fabrikken kjøre kjøligere, og da er K for en eksoterm reaksjon større. Det er temperaturen som gir mer produkt, og katalysatoren som gjør den mulig." }
  ], oppg: [
    { grad: 1, sp: "Hva endres, og hva endres ikke, når du tilsetter en katalysator? Aktiveringsenergi, ΔH, ΔG, K, fart mot høyre, fart mot venstre.", svar: "Endres: aktiveringsenergien, farten mot høyre og farten mot venstre. Endres ikke: ΔH, ΔG og K." },
    { grad: 2, sp: "Homogen eller heterogen?\na) jern i ammoniakkfabrikken\nb) svovelsyre når en ester lages\nc) kloratomer som bryter ned ozon\nd) mangandioksid i hydrogenperoksid", svar: "a) Heterogen. b) Homogen. c) Homogen (alt er gass). d) Heterogen." },
    { grad: 3, sp: "En katalysator senker Eₐ fra 90 til 72 kJ/mol. Hvor mange ganger raskere går reaksjonen ved disse temperaturene?\na) 298 K\nb) 673 K\nc) Hva sier forskjellen om når katalysatorer er til mest nytte?", svar: "a) e^(18 000 : 2476) = 1400 ganger. b) e^(18 000 : 5593) = 25 ganger. c) De hjelper mest når det er kaldt. I varme har mange molekyler nok energi uansett." },
    { grad: 3, sp: "Ostwald-prosessen er 4 NH₃ + 5 O₂ → 4 NO + 6 H₂O(g). Regn ut ΔH°. Dannelsesentalpiene er −46 for NH₃, +90 for NO og −242 for H₂O(g), alle i kJ/mol. Trengs det oppvarming når den først er i gang?", svar: "4 · 90 + 6 · (−242) − 4 · (−46) = 360 − 1452 + 184 = −908 kJ. Nei, den varmer seg selv. Varmen brukes til å lage damp." },
    { grad: 4, sp: "Bruk figuren av jernoverflaten.\na) Hvorfor blir reaksjonen langsom hvis ammoniakk sitter for godt fast på overflaten?\nb) Hvorfor blir den også langsom hvis nitrogen sitter for *løst*?\nc) Kjemikere sier at en god katalysator er «akkurat passe». Forklar.", svar: "a) Da er setene opptatt av produktet, og nytt nitrogen får ikke plass. b) Da slipper N₂ taket før bindingen er brutt. c) Den må binde reaktantene sterkt nok til å svekke bindingene deres, men svakt nok til at produktet går. Jern og ruthenium ligger nær midten, og derfor er de gode til ammoniakk." },
    { grad: 5, sp: "En pressemelding sier: «Ny katalysator lager ammoniakk ved romtemperatur og vanlig trykk!» Skriv fem spørsmål du ville stilt før du trodde på det, og forklar hva svarene ville betydd.", svar: "For eksempel: Hvor mye ammoniakk per time og per gram katalysator (mengden kan være ørsmå milligram)? Er det kontrollert at nitrogenet kommer fra N₂-gassen, for eksempel med ¹⁵N, og ikke fra forurensning i luft, vann eller katalysatoren selv? Hvor kommer hydrogenet og energien fra? Hvor lenge virker den? Har andre fått det til? Mange slike funn har vist seg å være ammoniakk fra omgivelsene, så spørsmål to er det viktigste." }
  ] },
  { navn: "Kroppens verktøy", ferd: ["kj2-enzymer"], km: "KM6216 KM6221", antall: [1, 1, 1, 1, 1], inn: [
    `På røttene til kløver og erter sitter det små knuter. I dem bor bakterier som gjør det samme som fabrikken på Herøya, men ved 15 °C, i jord, uten trykk. De bruker et enzym med jern og molybden, **nitrogenase**:

$$\\text{N₂ + 8 H⁺ + 8 e⁻ }$$ $$\\text{ → 2 NH₃ + H₂}$$

Det er ikke gratis. For hvert N₂-molekyl går det med omtrent 16 ATP, cellens energimynt, og sukkeret til dem får bakterien av planten. Kløver betaler altså for gjødselen sin. Bonden som sår kløver mellom kornårene, bruker en katalysator som ble utviklet lenge før Mittasch.`,
    { f: F.bilde("enzymkatalyse", { navn: true, anim: false }), t: "Et enzym er et stort protein med et lite arbeidsbord." },
    `**Enzymer** er proteiner som virker som katalysatorer. Det var ikke opplagt. Da James Sumner i 1926 fikk enzymet urease til å danne krystaller og hevdet at det var et protein, ble han ignorert eller ikke trodd. Tjue år senere fikk han nobelprisen.

Et enzym har en lomme, det **aktive setet**, der ett bestemt molekyl passer. Det heter **substratet**. I lommen sitter aminosyrer med riktig ladning på riktig sted. De holder substratet i den stillingen der bindingen er lettest å bryte, og noen ganger låner de bort et proton underveis.

Emil Fischer sammenlignet i 1894 enzym og substrat med lås og nøkkel. Bildet forklarer hvorfor hvert enzym bare gjør én jobb. Men det sier at låsen er stiv, og det er den ikke. I 1958 foreslo Daniel Koshland at enzymet *former seg* rundt substratet, som en hanske rundt en hånd. Det heter **indusert tilpasning**. Fischers modell var ikke feil. Den var nyttig i seksti år og er det fortsatt, men den forklarte ikke alt som ble målt.

### Når alle setene er opptatt

Gi enzymet mer substrat, og det går fortere. Til et punkt. Når alle lommene er i bruk, hjelper det ikke med mer. Enzymet er **mettet**.`,
    { f: mm, t: "Begge kurvene går mot samme grense. Hemmeren gjør bare at det trengs mer substrat for å komme dit." },
    `En **konkurrerende hemmer** ligner på substratet og tar plassen. Er det mye substrat, vinner substratet likevel. En **ikke-konkurrerende hemmer** fester seg et annet sted og endrer formen på lommen. Da hjelper det ikke med mer substrat.

I jorda finnes urease, det samme enzymet som Sumner studerte. Det spalter urea til ammoniakk og karbondioksid. Går det for fort, fordamper ammoniakken før planten får den. Derfor finnes det gjødsel med en urease-hemmer blandet inn. I en gjennomgang av 34 forsøk falt tapet fra 23 % til 9 %. Her er poenget altså å gjøre en katalysator *dårligere*.

### Den tåler så lite

Farten øker med temperaturen, som for alle reaksjoner. Men et enzym holdes i form av svake krefter: hydrogenbindinger, ladninger og fettete deler som søker sammen. Blir det for varmt, slipper de. Lommen faller fra hverandre, og enzymet er **denaturert**.

pH virker på samme måte. Aminosyrene i lommen har syre- og basegrupper. Endrer du pH, tar de opp eller gir fra seg protoner, og ladningene stemmer ikke lenger. Pepsin i magen virker best ved pH 2, trypsin i tarmen ved pH 8. Ingen av dem ville fungert på jobben til den andre. Også salt og tungmetaller kan ødelegge formen.`,
    { gjor: `**På skolen med lærer.** Katalase finnes i nesten alle levende celler. Den spalter hydrogenperoksid: 2 H₂O₂ → 2 H₂O + O₂.

1. Skjær like store skiver av rå potet, omtrent 5 g. Legg dem i vann ved 5, 15, 25, 37, 50, 60 og 70 °C i ti minutter.
2. Ha potet og 20 mL vann fra samme bad i en kolbe. Tilsett 5,0 mL 3 % H₂O₂, sett på korken med slange, og ta tiden.
3. Samle gassen i en målesylinder fylt med vann, opp ned i en bolle. Les av etter 30 sekunder.
4. Gjør alt tre ganger. Ta med en kontroll med kokt potet.

**Risiko:** 3 % H₂O₂ kan irritere øyne og hud. Bruk briller. Aldri tett kork uten slange: Gassen må ut. **Avfall:** Skylles ned med mye vann.`, navn: "Bobler av potet" },
    { f: temp, t: "Målingene til Julie og Ravn. Punktene er gjennomsnitt av tre, strekene er standardavvik." },
    { eks: "Se på figuren. Hvilken temperatur er best? Hvor sikre kan de være? Hvorfor er streken så lang ved 50 °C?", navn: "Hva sier punktene?", los: ["**Det høyeste punktet** er 37 °C, med 24,2 ± 1,2 mL.", "**Men** det er ikke målt mellom 25 og 50 °C ellers. Toppen kan ligge et sted mellom 30 og 45. Riktig svar er: «omtrent 37 °C, trolig mellom 30 og 45 °C».", "**50 °C:** Enzymet er i ferd med å bli ødelagt, og da betyr det mye om skiven lå i badet i ni eller elleve minutter. Små forskjeller i tid gir store forskjeller i resultat.", "**Neste forsøk:** Mål ved 30, 34, 41 og 45 °C, og ta tiden nøyaktig. Det er et bedre råd enn «vi burde vært mer nøyaktige»."] },
    `Se på venstre side av kurven også. Fra 15 til 25 °C øker farten med halvparten. En tommelfingerregel sier at en vanlig reaksjon dobler farten på ti grader. Her begrenses den trolig av noe annet, for eksempel hvor fort H₂O₂ trenger inn i poteten. Det er verdt å skrive i rapporten: Dere måler ikke enzymet alene, men hele poteten.`,
    { feil: "Enzymer dør når det blir for varmt.", rett: "Et enzym er et molekyl og har aldri vært levende. Det mister formen, og da passer ikke substratet lenger. Kulde ødelegger det derimot ikke, bare bremser. Derfor holder mat seg i fryseren, og derfor starter forråtnelsen igjen når den tiner." }
  ], oppg: [
    { grad: 1, sp: "Skriv ett ord for hver forklaring.\na) stoffet et enzym virker på\nb) lommen der det skjer\nc) at enzymet mister formen\nd) at alle setene er opptatt", svar: "a) Substrat. b) Aktivt sete. c) Denaturering. d) Metning." },
    { grad: 2, sp: "Hvorfor hjelper det å dryppe sitron på eplebiter så de ikke blir brune? Bruningen skyldes et enzym som virker best rundt pH 6.", svar: "Sitronsyren senker pH. Da endres ladningene i enzymet, det mister formen eller virker dårligere, og bruningen går mye saktere. (Askorbinsyren i sitron reagerer også med oksygen.)" },
    { grad: 3, sp: "Farten til et enzym følger $v = \\frac{v_{maks} \\cdot s}{K + s}$, der $s$ er konsentrasjonen av substrat og K = 2,0 mmol/L.\na) Hvor mange prosent av største fart har det ved s = 2,0, 8,0 og 20 mmol/L?\nb) Hva betyr K i praksis?\nc) Hvilken av kurvene i figuren er dette?", svar: "a) 50 %, 80 % og 91 %. b) Konsentrasjonen som gir halv fart. Liten K betyr at enzymet får tak i substratet også når det er lite av det. c) Den øverste, uten hemmer." },
    { grad: 3, sp: "Katalase kan senke Eₐ for spalting av H₂O₂ fra 75 til omtrent 8 kJ/mol. Regn ut hvor mange ganger raskere det går ved 25 °C, med samme forenkling som i forrige delkapittel. Sammenlign med platina.", svar: "e^(67 000 : 2476) = e^27,1 = 6 · 10¹¹ ganger. Platina ga 36 000. Enzymet er altså millioner av ganger bedre, ifølge dette grove regnestykket." },
    { grad: 4, sp: "Metanol er giftig fordi et enzym i leveren gjør det om til metansyre. Det samme enzymet virker på etanol, og binder etanol mye bedre. Ved forgiftning gir sykehuset etanol eller en medisin som blokkerer enzymet.\na) Hva slags hemming er etanolen?\nb) Hvorfor gir det kroppen tid?\nc) Hvorfor er dette noe bare sykehuset skal gjøre?", svar: "a) Konkurrerende: Etanol tar plassen i det aktive setet. b) Metanolen blir ikke til metansyre så lenge setet er opptatt, og skilles ut uendret eller fjernes med dialyse. c) Mengden må styres med blodprøver over lang tid, og pasienten trenger ofte dialyse og behandling for surt blod. Ved mistanke: ring 113 med en gang." },
    { grad: 5, sp: "Et vaskemiddel har enzymer som bryter ned protein og fett, og reklameres med «full virkning ved 20 °C».\na) Hvorfor vil produsenten ha enzymer fra bakterier som lever i kaldt vann?\nb) Vaskevann har pH rundt 10. Hva slags problem gir det?\nc) Planlegg en undersøkelse som tester påstanden. Ta med kontroll, variabler, hvordan du måler resultatet, og hvordan du skiller virkningen av enzymet fra resten av vaskemiddelet.", svar: "a) De har en form som er bøyelig nok til å virke i kulde. b) De fleste proteiner denatureres der, så enzymene må være valgt eller endret til å tåle det. c) For eksempel: like tøybiter med samme mengde størknet eggeplomme. Vask ved 20 °C med (1) vaskemiddelet, (2) det samme kokt og avkjølt, så enzymene er ødelagt, og (3) bare vann. Samme volum, tid og røring, tre av hver. Mål med bilder under likt lys eller vei bitene tørre før og etter. Forskjellen mellom 1 og 2 er enzymet." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6216 KM6219", antall: 0, inn: [
    `Spørsmål om katalyse handler nesten alltid om å holde to ting fra hverandre: hvor *langt* en reaksjon går, og hvor *fort*. Skriv ordene øverst på arket.`,
    { tab: [["Spørsmålet nevner …", "det handler om …"], ["utbytte, K, ΔG", "hvor langt: katalysatoren hjelper ikke"], ["tid, fart, topp", "hvor fort: katalysatoren hjelper"], ["overflate, nett, korn", "heterogen katalyse"], ["svovel, bly, CO", "forgiftning av overflaten"], ["pH, varme, salt", "enzymet mister formen"], ["mer substrat hjelper ikke", "metning eller ikke-konkurrerende hemming"]] },
    { eks: "En lærer viser to forsøk med H₂O₂. I det ene er det litt MnO₂, i det andre en bit kokt lever. Det første bruser kraftig, det andre ikke. Forklar begge, og forutsi hva som skjer om MnO₂ kokes først.", navn: "Kokt og ukokt", los: ["**MnO₂** er et fast uorganisk stoff. Molekylene fester seg på overflaten og spaltes. Det er heterogen katalyse.", "**Rå lever** ville bruset, for den inneholder mye katalase. **Kokt lever** bruser ikke: Enzymet er denaturert, og lommen er borte.", "**Kokt MnO₂** vil bruse som før. Det er ikke noe form å ødelegge, bare atomer i et gitter som tåler mye mer enn 100 °C.", "**Det forsøket viser:** at det var et *protein* som virket i leveren. Kokingen er kontrollen."] },
    `### To svar på samme spørsmål

*«Hvorfor bruker ammoniakkfabrikken en katalysator når den ikke gir større utbytte?»*`,
    { les: "Middels svar", tekst: `Katalysatoren senker aktiveringsenergien, og da går reaksjonen raskere. Fabrikken tjener mer når det går fort.` },
    { les: "Godt svar", tekst: `Reaksjonen er eksoterm, så K er størst ved lav temperatur. Men N≡N-bindingen er så sterk at ingenting skjer i kulde. Uten katalysator måtte fabrikken varmet opp så mye at nesten ingen ammoniakk var igjen ved likevekt. Jernet lar nitrogenet bli delt på overflaten, og da går det fort nok allerede ved rundt 400 °C, der likevekten gir et brukbart utbytte ved høyt trykk. Katalysatoren endrer altså ikke K ved en bestemt temperatur, men den gjør det mulig å bruke en temperatur der K er større. Dessuten fjernes ammoniakken underveis, og gassen som ikke har reagert, går rundt på nytt.` },
    `Det første svaret er riktig om fart, men svarer ikke på innvendingen i spørsmålet. Det andre viser hvordan fart og likevekt henger sammen, og hvorfor katalysatoren likevel gir mer ammoniakk per døgn *og* per runde.

### Fire feller

- **Å si at katalysatoren «ikke deltar».** Den deltar i høyeste grad. Den kommer bare ut igjen like hel.
- **Å si at den «gir energi».** Den senker kravet. Energien kommer fra molekylenes egen bevegelse.
- **Å bruke «lås og nøkkel» som hele sannheten.** Nevn at enzymet former seg.
- **Å tro at varme alltid gir fart.** For enzymer snur det brått.

### Hvem fant opp ammoniakkfabrikken?

I bøkene står det ofte to navn: Haber og Bosch. Haber viste i 1909 at det gikk an, på et bord. Assistenten Robert Le Rossignol konstruerte ventilene som tålte trykket. Mittasch og gruppen hans fant jernet. Carl Bosch fant ut hvorfor stålrørene sprakk, og bygde fabrikken som startet i 1913. Nernst hadde alt tvunget Haber til å måle på nytt. Ertl forklarte det hele på 1970-tallet. Ingen av dem hadde klart det alene. Slik er de fleste oppdagelser når man ser etter, også når bare ett navn får plass på døra.

Skal du skrive om hvordan kunnskap blir til i kjemi, er dette et godt eksempel å bruke. Det har alt: en uenighet om et tall, et apparat som måtte finnes opp, tusenvis av kjedelige forsøk, en teori som kom til slutt, og et resultat som både ga mat og sprengstoff. Skriv hvem som gjorde hva, og hva de trengte fra hverandre.

### Fraktbrevet

Sjuende linje: ingen katalysator, bare varme. Nitrogenet i tønna ble revet løs med rå makt. Det neste det møter, er det motsatte. I en rot på jordet venter enzymer som lirker av oksygenatomene ett for ett og setter på hydrogen i stedet: nitrat, nitritt, ammonium. Først da kan nitrogenet få noe det ikke har hatt siden vi møtte det: en binding til karbon.`
  ], oppg: [
    { grad: 1, sp: "Nevn to forskjeller og to likheter mellom platina i en bilkatalysator og katalase i en potet.", svar: "Likheter: Begge senker aktiveringsenergien, og begge er uendret etterpå. Forskjeller: Platina tåler høy temperatur, det gjør ikke katalase. Katalase virker på ett stoff, platina på mange." },
    { grad: 2, sp: "Bilen din står i kulda, og katalysatoren virker ikke de første minuttene. Hvorfor? Hva betyr det for korte kjøreturer?", svar: "Den må opp i noen hundre grader før molekylene har nok energi også på den nye veien. På korte turer slippes mye av eksosen ut urenset." },
    { grad: 3, sp: "I en prosess er K = 6 ved 500 K. En ny katalysator gjør at likevekt nås på 2 minutter i stedet for 3 timer.\na) Hva er K nå?\nb) Hva er det i så fall fabrikken tjener på?", svar: "a) Fortsatt 6. b) At samme anlegg rekker 90 ganger så mange runder, eller at temperaturen kan senkes hvis reaksjonen er eksoterm, så K blir større." },
    { grad: 3, sp: "Kloratomer bryter ned ozon: Cl + O₃ → ClO + O₂ og ClO + O → Cl + O₂. Skriv den samlede reaksjonen, og pek ut katalysatoren og mellomproduktet.", svar: "O₃ + O → 2 O₂. Cl er katalysator (brukes og kommer tilbake). ClO er mellomprodukt (dannes og brukes)." },
    { grad: 4, sp: "Julie og Ravn gjentar potetforsøket med pH 3, 5, 7, 9 og 11 ved 25 °C og får 2, 9, 19, 15 og 4 mL.\na) Hva er deres beste anslag for optimum?\nb) De brukte saltsyre og natronlut til å stille pH, uten buffer. Hvorfor er det et problem?\nc) Hva må holdes likt?", svar: "a) Omtrent pH 7–8. 7 er høyest, men 9 er nesten like god, så toppen ligger trolig litt over 7. b) Poteten og reaksjonen kan endre pH underveis. En buffer holder den. c) Temperatur, potetmasse og overflate, mengde og konsentrasjon av H₂O₂, tid." },
    { grad: 5, sp: "Velg én av påstandene, og skriv et svar på omtrent ti setninger med argumenter for og mot:\na) «Naturen er alltid en bedre kjemiker enn fabrikken.»\nb) «Det er bortkastet å prøve 6500 forsøk i blinde.»", svar: "Poenger for a: Nitrogenase virker i 15 °C uten trykk og med nøyaktig valg av produkt. Mot: Det koster 16 ATP per N₂, går langsomt og gir små mengder per areal; en fabrikk lager over tusen tonn i døgnet. Poenger for b: Teori kunne spart tid, og slik søkes det mer i dag med beregninger. Mot: Ingen teori fantes i 1909, forsøkene var systematiske og ikke blinde (resultatene ble notert og brukt), og svaret holdt i over hundre år. Et godt svar definerer «bedre», bruker minst to fakta på hver side og konkluderer." }
  ] }
  ],
  sam: [
    "En katalysator gir en ny vei med lavere aktiveringsenergi. Den endrer farten, ikke ΔH, ΔG eller K.",
    "**Homogen:** samme fase. **Heterogen:** på en overflate. Gassen lander, bindinger brytes, produktet slipper.",
    "Jern lager ammoniakk, platina og rhodium lager NO. Svovel og CO forgifter overflaten.",
    "**Enzymer** er proteiner med et aktivt sete. De former seg rundt substratet.",
    "Farten flater ut når enzymet er mettet. Konkurrerende hemmere kan overvinnes med mer substrat.",
    "For høy temperatur eller feil pH denaturerer enzymet."
  ], samf: fraktbrev(7) }
]];
}
