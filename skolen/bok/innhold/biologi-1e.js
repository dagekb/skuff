/* Biologi 1, kapittel 5: Organer og livsprosesser. Sommeren 2017: hvordan virker en reinkropp, og hvor går smitten i den?
   Ekte: reinens nese gjenvinner omkring 70 % av varmen og 80 % av vannet i utpusten ved lave temperaturer (Blix og Johnsen 1983, Johnsen m.fl. 1985; tallene er regnet ut fra målinger på hvilende dyr),
   motstrømsveksling i beina, vom med mikrober som bryter ned lav, reinlav er energirik og proteinfattig,
   rein tåler lave temperaturer før stoffskiftet må økes, prionene påvises i lymfeknuter flere måneder før hjernen (Veterinærinstituttet),
   obex er prøvestedet i hjernen. Menneskekroppens tall er standardtall fra fysiologien. Tegnesakene kommer fra biologi-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser, reinsdyr } = BOKER["biologi-1"].v;
const motstrom = () => { const b = 640, x0 = 90, x1 = 560, yA = 70, yV = 150; const T = [38, 30, 22, 14, 8]; const n = T.length;
  let u = R(x0, yA - 18, x1 - x0, 36, "#f7d2c4", 6, 2) + R(x0, yV - 18, x1 - x0, 36, "#cfe0ef", 6, 2);
  u += TX(x0 - 10, yA + 6, "arterie", { s: 17, a: "end" }) + TX(x0 - 10, yV + 6, "vene", { s: 17, a: "end" }) + TX(x1, yV + 64, "tilbake til kroppen", { s: 16, a: "end", f: "#5a6275" });
  u += pil(x0 + 16, yA, x1 - 16, yA, "#b4430f", 2.6) + pil(x1 - 16, yV, x0 + 16, yV, BLA, 2.6);
  for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * (x1 - x0) / n; u += TX(x, yA - 28, T[i] + " °C", { s: 16, f: "#8f2d1c" }) + TX(x, yV + 40, (T[i] - 2) + " °C", { s: 16, f: "#1f4f86" }) + (i ? strek(`M${x.toFixed(0)} ${yV - 18}V${yA + 18}`, S, 2, 'stroke-dasharray="4 4"') : ""); }
  u += TX(320, 244, "varmen går fra blodet på vei ned til blodet på vei opp", { s: 17 }) + TX(x1, yA - 54, "ned i beinet", { s: 16, a: "end", f: "#5a6275" }) + TX(x0, yA - 54, "fra kroppen", { s: 16, a: "start", f: "#5a6275" });
  return fig(b, 262, u, "To rør ved siden av hverandre. I det øverste går varmt blod nedover og blir kaldere. I det nederste går kaldt blod oppover og blir varmere. Stiplede linjer viser varme som går mellom dem", 620); };
const vomfig = () => { const b = 640; const d = [["vom", "#dcead4", "mikrober gjærer\nlav og cellulose"], ["nettmage", "#e3dcf0", "samler fôret\ni baller"], ["bladmage", "#fdf0c8", "presser ut vann"], ["løpe", "#f6dccb", "syre og enzymer\nsom i vår mage"]];
  let u = ""; d.forEach(([n, f, t], i) => { const x = 20 + i * 156; u += R(x, 40, 136, 96, f, 10, 2) + TX(x + 68, 74, n, { s: 19 }) + TX(x + 68, 104, t, { s: 15, f: "#5a6275" }) + (i ? pil(x - 16, 88, x - 4, 88, S, 2.4) : ""); });
  u += TX(20, 24, "fôret tygges, svelges, gulpes opp og tygges om igjen", { s: 16, a: "start", f: "#5a6275" }) + TX(320, 176, "ut i tarmen: fettsyrer, mikrobeprotein og det som er igjen", { s: 17 });
  return fig(b, 196, u, "Fire mager på rad: vom, nettmage, bladmage og løpe, med piler mellom", 620); };
const smittevei = () => { const b = 640, d = [["munnen", "#dbe8f5"], ["lymfevev i\nsvelg og tarm", "#dcead4"], ["lymfeknuter", "#fdf0c8"], ["nervebaner", "#f6dccb"], ["hjernen", "#e3dcf0"]];
  let u = ""; d.forEach(([n, f], i) => { const x = 14 + i * 126; u += R(x, 30, 112, 86, f, 10, 2) + TX(x + 56, n.includes("\n") ? 66 : 80, n.split("\n")[0], { s: 17 }) + (n.includes("\n") ? TX(x + 56, 90, n.split("\n")[1], { s: 17 }) : "") + (i ? pil(x - 12, 73, x - 2, 73, S, 2.4) : ""); });
  u += TX(14, 150, "påvisbart etter noen måneder", { s: 16, a: "start", f: "#5a6275" }) + TX(626, 150, "påvisbart sent", { s: 16, a: "end", f: "#5a6275" }) + strek("M14 132H626", "#d5dbe6", 1.6);
  return fig(b, 170, u, "Fem bokser på rad: munnen, lymfevev i svelg og tarm, lymfeknuter, nervebaner og hjernen", 620); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 5 ORGANER OG LIVSPROSESSER ==================== */
{ navn: "Organer og livsprosesser", f: motstrom(),
  laer: ["forklare sammenhengen mellom bygning og oppgave i vev og organer", "følge blodet gjennom kretsløpet og regne med minuttvolum", "forklare gassutveksling og hva som styrer pusten", "forklare hvordan maten brytes ned og tas opp, og hva enzymer gjør", "forklare hvordan nyrene holder vann og salt i balanse", "sammenligne hvordan ulike dyr løser de samme oppgavene"],
  inn: [
    `Den syke simla fra mars hadde 41,9 °C i kroppstemperatur. Hun hadde revner i musklene i bakparten, væske i lungene og en lungebetennelse med fôrrester i. Ingen av delene er typisk for skrantesjuke. Alt sammen er det som skjer når en kropp som ikke fungerer, må løpe fra et helikopter og legger seg ned til slutt.

Et dyr dør sjelden av én ting. Det dør av at systemene som holder det i gang, svikter etter tur.

Dette kapitlet handler om de systemene: hvordan en kropp får tak i oksygen og mat, frakter dem rundt, kvitter seg med avfall og holder seg innenfor de grensene den må holde seg innenfor. Underveis følger vi også en annen rute gjennom kroppen: den prionene tar.`,
    { f: smittevei(), t: "Veien smitten ser ut til å ta gjennom kroppen. Hvert trinn tar måneder." }
  ],
  del: [
  { navn: "Fra celle til organsystem", ferd: ["bi1-vev"], antall: [2, 1, 1, 1, 1], inn: [
    `**Vev** er grupper av like celler som gjør samme jobb. Flere vev som samarbeider, er et **organ**. Organer som samarbeider, er et **organsystem**.`,
    { f: F.bilde("vev", { navn: true }), t: "Celle, vev, organ, organsystem, organisme." },
    `### Fire hovedtyper vev hos dyr

**Epitelvev** dekker overflater, både utenpå og inni. Cellene ligger tett i tett, ofte på en tynn plate, og de fornyes ofte. All kontakt mellom kropp og omverden går gjennom et epitel: hud, tarmvegg, luftveier, nyrerør.

**Bindevev** støtter, fester og fyller. Her er cellene få, og mellom dem ligger et grunnstoff de har laget selv: tråder av kollagen, elastiske fibre, kalk i beinvev, væske i blod. At blod regnes som bindevev, overrasker mange, men det passer: celler i et flytende grunnstoff.

**Muskelvev** trekker seg sammen.

**Nervevev** leder signaler.

### Tre slags muskler`,
    { tab: [["Type", "Utseende", "Styring"], ["skjelettmuskel", "stripet", "viljen"], ["hjertemuskel", "stripet og greinet", "av seg selv"], ["glatt muskulatur", "uten striper", "ikke viljen"]] },
    `Glatt muskulatur sitter i tarmveggen, i blodårene, i urinblæra og i livmora. Den arbeider langsomt og blir sjelden sliten. Hjertemuskelen har sin egen rytme, men farten kan justeres utenfra.

### Hvordan en muskel trekker seg sammen`,
    { f: F.bilde("muskelfiber", { navn: true }), t: "Fra muskel til bunt, fiber og myofibril. Innerst ligger trådene." },
    `Innerst ligger tynne tråder av **aktin** og tykke tråder av **myosin**. Myosinhodene griper i aktintrådene og drar dem forbi, bruker **ATP**, slipper og griper på nytt. Trådene blir ikke kortere. De **glir** inn mellom hverandre, og derfor blir muskelen kortere.

En muskel kan bare dra, aldri skyve. Derfor arbeider muskler i par: Når den ene bøyer, må den andre slappe av. Slike par kalles **antagonister**.

Her er en opplysning å ta med videre: Muskelvev kan repareres, men bare til en grense. De store revnene i musklene hos den syke simla var skader fra et dyr som presset seg lenger enn kroppen tålte.

### Organsystemene henger sammen

Når et dyr løper, må pustesystemet hente oksygen, sirkulasjonssystemet frakte det, fordøyelsessystemet ha levert energien, nervesystemet styre det hele, og huden kvitte seg med varmen. Svikter ett ledd, hjelper det ikke at de andre er i orden.

### Epitel som grense

Det er verdt å stoppe ved epitelvevet en gang til. Alt som skal inn i en kropp, må gjennom et epitel, og alt som skal ut, likeså. Det gjelder oksygenet i lungene, næringen i tarmen, vannet i nyrerørene og svetten i huden.

Derfor er epitelene også der kroppen er mest sårbar. Et epitel som er ett cellelag tykt, slipper gjennom mye, raskt. Et epitel med mange lag, som huden, slipper gjennom lite, men tåler slitasje. Kroppen velger tykkelse etter hva stedet skal brukes til: flerlaget der det skal beskytte, ettlaget der det skal utveksle.

Nettopp derfor er tarmveggen et følsomt sted. Den må være tynn for å ta opp næring, og den ligger mot et innhold fullt av mikrober. Løsningen er et slimlag, raskt utskiftede celler og mye lymfevev rett under.

### Vev hos planter

Planter har også vev: **overhud** ytterst, **ledningsvev** med rør for vann og sukker, **grunnvev** som driver fotosyntese og lagrer, og **vekstvev** der cellene deler seg. Vi kommer tilbake til dem i kapittel 6.`,
    { feil: "Blod er ikke et vev, for det er flytende.", rett: "Blod er bindevev. Definisjonen av vev krever ikke at det er fast, men at cellene hører sammen og gjør samme jobb. Grunnstoffet er bare flytende her." },
    { eks: "Hvorfor er tarmveggen bygd av flere ulike vev, når jobben er «å ta opp næring»?", navn: "Et organ er et lag", los: ["**Innerst, mot maten:** epitelvev som tar opp næringsstoffene, og kjertelceller som lager slim og enzymer.", "**Under der:** bindevev med blodårer og lymfeårer som frakter bort det som er tatt opp.", "**Utenpå der igjen:** to lag glatt muskulatur som skyver innholdet videre.", "**Gjennom det hele:** nervevev som styrer både muskelbevegelsene og kjertlene, og lymfevev som vokter mot det som ikke skal inn.", "**Konklusjon:** Jobben «ta opp næring» krever opptak, transport, bevegelse, styring og forsvar. Hvert av dem er et eget vev, og organet er alle sammen."] }
  ], oppg: [
    { grad: 1, sp: "Hvilken vevstype er dette?\na) overhuden\nb) en sene\nc) hjertet\nd) hjernebarken", svar: "a) Epitelvev.\nb) Bindevev.\nc) Muskelvev (hjertemuskel).\nd) Nervevev." },
    { grad: 2, sp: "Forklar hvorfor en muskel må ha en motsatt muskel for å kunne bevege et ledd fram og tilbake.", svar: "En muskel kan bare dra, ikke skyve. Når biceps drar, bøyes armen. For å strekke den igjen må noe dra den andre veien, og det gjør triceps. Uten en motsatt muskel ville leddet blitt stående bøyd." },
    { grad: 3, sp: "Et epitel fornyes ofte, et bindevev sjelden. Forklar hvorfor det passer med oppgavene de har.", svar: "Epitelet ligger mot omverdenen og blir slitt, angrepet av mikrober og utsatt for syre, mat og luft. Celler som blir ødelagt, må erstattes, og derfor har epitelvev stamceller som deler seg hele tiden.\nBindevev gir støtte og styrke. Styrken ligger i grunnstoffet, ikke i cellene, og et sterkt grunnstoff bygges opp over tid. Rask utskifting ville svekket det. Prisen er at sener og brusk gror langsomt." },
    { grad: 4, sp: "Den syke simla hadde revner i musklene og blødninger i bakparten. Hvorfor kan et utmattet dyr få slike skader, og hvorfor er de et tegn på hva som skjedde til slutt, og ikke på selve sykdommen?", svar: "Muskelfibre kan revne når de belastes mer enn de tåler, særlig når dyret er utmattet, underernært eller har dårlig koordinasjon. Når ATP tar slutt i fibrene, blir de stive og lite elastiske, og da skades de lettere.\nSkadene er altså følge av at et svekket dyr har anstrengt seg kraftig, for eksempel i et forsøk på å komme seg unna. Selve sykdommen sitter i nervevevet i hjernen og i lymfevevet, og den gir ingen revner i muskler. Obduksjonen må skille mellom det som drepte dyret der og da, og det som var den underliggende årsaken." },
    { grad: 5, sp: "Lag en oversikt over hvordan fem organsystemer samarbeider når et dyr løper. Skriv én setning per system, og avslutt med hva som skjer hvis ett av dem ikke klarer oppgaven.", svar: "Eksempel:\nFordøyelsessystemet har levert glukose og fettsyrer, som er lagret i lever og muskler.\nPustesystemet henter oksygen og kvitter seg med karbondioksid.\nSirkulasjonssystemet frakter oksygen og næring ut og avfall bort, og øker minuttvolumet.\nNervesystemet styrer bevegelsene og justerer puls og pust etter behov.\nHuden kvitter seg med varmen som blir laget.\nSvikter ett ledd, stopper det hele: Får ikke musklene oksygen, går de over til å lage ATP uten oksygen, melkesyre hoper seg opp, og dyret må stoppe. Klarer ikke huden å kvitte seg med varmen, stiger temperaturen, og proteiner begynner å miste formen." }
  ] },

  { navn: "Blodomløpet", ferd: ["bi1-sirkulasjon"], km: "KM6301", antall: [2, 1, 1, 1, 1], inn: [
    `En celle får oksygen ved diffusjon. Over noen mikrometer er det raskt. Over noen centimeter er det håpløst. Derfor må store dyr ha transport, og transporten er blod i rør.`,
    { f: F.bilde("blodomlop", { navn: true }), t: "Det lille kretsløpet går til lungene, det store til resten av kroppen." },
    `### To pumper i én

Hjertet er to pumper som arbeider samtidig.

Høyre side tar imot blod fra kroppen og sender det til lungene. Venstre side tar imot blod fra lungene og sender det ut i kroppen. Veggen i venstre hjertekammer er tykkest, fordi den skal skape trykk nok til hele kroppen. Lungene ligger nær og tåler mindre trykk.

Klaffene sørger for at blodet går én vei. Lyden du hører i et stetoskop, er klaffene som lukker seg.

### Årene`,
    { tab: [["Åre", "Vegg", "Trykk", "Oppgave"], ["arterie", "tykk og elastisk", "høyt", "bort fra hjertet"], ["kapillær", "én celle tykk", "lavt", "utveksling"], ["vene", "tynn, med klaffer", "lavt", "tilbake til hjertet"]] },
    `Legg merke til at definisjonen går på **retning**, ikke på innhold. Lungearterien fører blod med lite oksygen, fordi den går *fra* hjertet.

Kapillærene er der alt det viktige skjer. En kapillær er så trang at røde blodceller må gå på rekke, og veggen er ett cellelag. Oksygen, næring, avfall og væske går ut og inn her.

### Blodet`,
    { f: F.bilde("blod", { navn: true }), t: "Blod som har stått: plasma øverst, celler nederst." },
    `Omtrent 55 % av blodet er **plasma**, som er vann med salter, proteiner, næringsstoffer og avfall. Resten er celler: **røde blodceller** med hemoglobin, **hvite blodceller** til forsvar, og **blodplater** som tetter sår.

Hemoglobin inneholder jern og binder oksygen der det er mye av det, og slipper det der det er lite. En rein i høyfjellet og en elev på skoleveien bruker samme slags molekyl, bygd på samme måte. Detaljene skiller seg likevel: reinens hemoglobin slipper oksygen nesten like lett i et kaldt bein som i en varm kropp, mens vårt holder hardere på det når det er kaldt.

### Hvor mye pumpes?

$$\\text{minuttvolum} = \\text{slagvolum} \\cdot \\text{puls}$$

I hvile hos et menneske: omtrent 70 mL ganger 70 slag per minutt, altså 4900 mL. Hele blodvolumet går rundt omtrent én gang i minuttet. Under hardt arbeid kan minuttvolumet femdobles, og hos trente mer.

### Lymfen

I kapillærene presses litt væske ut til vevet. Mesteparten kommer tilbake, men ikke alt. Resten samles i **lymfeårene**, går gjennom **lymfeknuter** og føres tilbake til blodet ved kragebeinet.

Lymfeknutene er fulle av immunceller, og alt som kommer fra vevet, passerer dem. Det er fornuftig som forsvar. Det er også grunnen til at prøvene fra de syke reinene ble tatt nettopp i lymfeknuter: Det er dit stoffer fra tarm og svelg kommer først, og det er der prionene kan påvises måneder før de dukker opp i hjernen.

### Framgangsmåte: puls og restitusjon

Dette er en undersøkelse du kan gjøre på en skoletime, og den viser sammenhengen mellom bygning og funksjon på en kropp du har tilgang til: din egen.

**Du trenger:** klokke med sekunder, penn og papir. (Pulsklokke hvis dere har.)

1. Sitt rolig i tre minutter. Mål hvilepulsen: tell slag i 30 sekunder og gang med 2. Gjør det to ganger og bruk gjennomsnittet.
2. Gjør et avtalt arbeid i to minutter, for eksempel opptrinn på en benk i jevnt tempo. Alle i gruppen gjør det samme.
3. Mål pulsen med én gang etterpå, og så etter 1, 2, 3, 4 og 5 minutter.
4. Tegn kurven: tid på x-aksen, puls på y-aksen.

**Det som er interessant, er ikke hvor høy pulsen ble, men hvor fort den kom ned igjen.** Det kalles restitusjon.`,
    { tab: [["Vurdering", "Middels", "God"], ["Målingen", "Pulsen er målt", "Hvilepuls målt to ganger, samme arbeid for alle, tider notert"], ["Framstilling", "Tall i en liste", "Kurve med akser, enheter og navn"], ["Tolkning", "«Pulsen gikk opp»", "Knytter minuttvolum, oksygenbehov og restitusjon sammen"], ["Forbehold", "Ingen", "Nevner at telling i 30 s gir ±2 slag, og at nervøsitet og koffein påvirker"]], t: "Her er det tolkningen og forbeholdene som skiller." },
    { gjor: "**Les kurven din**\n\nSammenlign kurvene i gruppen uten å sette navn på dem. Noen kommer raskere ned enn andre. Diskuter hva som kan forklare forskjellen: trening, alder, hvor hardt hver enkelt faktisk arbeidet, hvor nøyaktig tellingen var, og hvor lenge det er siden noen løp opp trappa til klasserommet.\n\nIkke bruk tallene til å rangere hverandre. Bruk dem til å øve på det som er poenget: at en måling på et menneske alltid har støy, og at forskjeller mellom personer ofte er mindre enn de ser ut.", navn: "Hva kurven kan og ikke kan si" },
    { feil: "Arterier har alltid oksygenrikt blod.", rett: "Arterier fører blod bort fra hjertet. Lungearterien fører blod med lite oksygen til lungene, og lungevenen fører blod med mye oksygen tilbake." },
    { eks: "En utrent person har slagvolum 70 mL og hvilepuls 70 slag per minutt. En godt trent utholdenhetsutøver kan ha slagvolum på 120 mL. Hvilken hvilepuls trengs for å få det samme minuttvolumet?", navn: "Minuttvolum", los: ["**Formelen:** minuttvolum = slagvolum · puls.", "**Utrent:** $70 \\text{ mL} \\cdot 70 = 4900$ mL per minutt.", "**Utøveren trenger det samme:** $4900 : 120 \\approx 41$ slag per minutt.", "**Tolkning:** Et større og sterkere hjerte sender mer blod per slag, og trenger færre slag for den samme jobben. Derfor har godt trente ofte lav hvilepuls.", "**Og under arbeid:** Det store slagvolumet gir et høyere tak. Med puls 180 blir minuttvolumet $120 \\cdot 180 = 21\\,600$ mL mot $70 \\cdot 180 = 12\\,600$ mL."] }
  ], oppg: [
    { grad: 1, sp: "Følg en rød blodcelle fra høyre forkammer og hele veien rundt. Skriv rekkefølgen.", svar: "Høyre forkammer, høyre hjertekammer, lungearterien, kapillærene i lungene, lungevenen, venstre forkammer, venstre hjertekammer, aorta, arterier, kapillærer i kroppen, vener, hulvenen, og tilbake til høyre forkammer." },
    { grad: 2, sp: "Et menneske har slagvolum 80 mL og puls 65.\na) Regn ut minuttvolumet.\nb) Under løping blir slagvolumet 120 mL og pulsen 170. Hvor mye øker minuttvolumet?", svar: "a) $80 \\cdot 65 = 5200$ mL, altså 5,2 L per minutt.\nb) $120 \\cdot 170 = 20\\,400$ mL, altså 20,4 L per minutt. Det er omtrent fire ganger så mye ($20{,}4 : 5{,}2 \\approx 3{,}9$)." },
    { grad: 3, sp: "Hvorfor har kapillærene vegg på bare én celle, mens arteriene har tykk vegg? Knytt svaret til oppgaven hver av dem har.", svar: "Kapillærene skal slippe stoffer gjennom. Jo tynnere veggen er, jo kortere er diffusjonsveien, og jo raskere går utvekslingen. En tykk vegg ville gjort kapillæren ubrukelig.\nArteriene skal tåle trykket rett fra hjertet, og de skal jevne ut trykkstøtene. Derfor har de tykk vegg med elastiske fibre og glatt muskulatur. Muskulaturen kan også endre vidden og dermed styre hvor blodet går." },
    { grad: 4, sp: "Hvorfor tas prøver fra lymfeknuter når man skal lete etter prioner tidlig i forløpet? Bruk det du vet om lymfesystemet.", svar: "Væske som presses ut i vevet, samles i lymfeårene og føres gjennom lymfeknuter før den kommer tilbake til blodet. Alt som tas opp i svelg og tarm, og som ikke går rett i blodet, passerer altså lymfeknuter.\nLymfeknutene er fulle av immunceller, og nettopp disse cellene har mye prionprotein på overflaten. Derfor samler prionene seg der tidlig, mens hjernen ennå er uten forandringer.\nDet gir en praktisk fordel: Prøver fra lymfeknuter kan avsløre smitte måneder før prøver fra hjernen gjør det. Og det gir en begrensning: Et negativt svar helt tidlig i forløpet betyr ikke at dyret er friskt." },
    { grad: 5, sp: "En elev foreslår at kroppen kunne spart energi ved å ha ett stort kretsløp i stedet for to. Vurder forslaget med utgangspunkt i trykk, gassutveksling og hva som ville skjedd med lungene.", svar: "Med ett kretsløp ville blodet gått fra hjertet, gjennom lungene og videre ut i kroppen uten å innom hjertet igjen.\nProblem 1: trykket. Etter kapillærene i lungene er trykket lavt. Da ville blodet møtt hele kroppen med for lite trykk til å nå fram, og særlig til hjernen og beina.\nProblem 2: lungene tåler ikke høyt trykk. Veggene mellom alveolene og kapillærene er så tynne at høyt trykk presser væske ut i lungene. Det er nettopp det som skjer ved lungeødem.\nProblem 3: hastighet. Gassutvekslingen krever at blodet går sakte gjennom lungekapillærene. Med ett kretsløp måtte den samme farten passe for begge formål.\nKonklusjon: To kretsløp gir lavt trykk der det må være lavt, og høyt trykk der det må være høyt. Fisk klarer seg med ett kretsløp, men fisk har også lavere stoffskifte og lever i vann som bærer kroppen." }
  ] },

  { navn: "Gassutveksling", ferd: ["bi1-gassutveksling"], antall: [2, 1, 1, 1, 1], inn: [
    `Cellene bruker oksygen og lager karbondioksid hele tiden. Det skjer i **celleåndingen**, som i korte trekk er:

$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\ \\text{O}_2 \\rightarrow 6\\ \\text{CO}_2 + 6\\ \\text{H}_2\\text{O}$$

En del av energien som frigjøres, lagres som ATP. Resten blir varme. Detaljene i reaksjonsveien hører til i Biologi 2.`,
    { f: F.bilde("lunger", { navn: true }), t: "Fra luftrøret til bronkiene, bronkiolene og alveolene." },
    `### Veien inn

Lufta går gjennom nese eller munn, forbi strupehodet, ned i luftrøret, videre i bronkier og bronkioler, og til slutt ut i et sted mellom 300 og 500 millioner **alveoler**. Luftveiene er kledd med flimmerhår og slim, som frakter støv og mikrober oppover.

### Hvordan lufta kommer inn

Lungene har ingen muskler. De følger brystkassen.

Når **mellomgulvet** trekker seg sammen, går det ned. Ribbeina løftes. Brystkassen blir større, trykket inne i lungene synker under lufttrykket ute, og luft strømmer inn. Når du puster rolig ut, slapper musklene av, og brystkassen går tilbake av seg selv.

Rekkefølgen er altså: muskel, volum, trykk, luft. Ikke omvendt.`,
    { sim: "pust", o: {}, tid: 2, t: "Mellomgulvet ned, volumet opp, trykket ned, luft inn." },
    `### I alveolen`,
    { f: F.bilde("alveole", { navn: true }), t: "Vegg på én celle, kapillær på utsiden, og en vei på under en tusendels millimeter." },
    `Oksygen går fra alveolen til blodet, og karbondioksid motsatt vei. Begge deler er **diffusjon**, drevet av forskjeller i partialtrykk. Det koster ingen energi.

Fire ting gjør utvekslingen rask:

- **stor overflate:** alveolene har til sammen et areal på omkring 70 m²
- **tynn vegg:** under én tusendels millimeter fra luft til blod
- **fuktig hinne:** gassene må løses i væske for å passere
- **stor forskjell i partialtrykk:** pusten fornyer lufta, blodet fornyer seg selv

De samme fire punktene går igjen i alle gassutvekslingsorganer i naturen, fra gjeller til insekttrakeer.

### Hvor mye luft?

$$\\text{luft per minutt} = \\text{pustevolum} \\cdot \\text{pustefrekvens}$$

I ro hos et menneske: omkring 0,5 L ganger 14, altså 7 L i minuttet. Under hardt arbeid kan det bli over 100 L i minuttet hos en trent voksen.

Noe av lufta kommer aldri lenger enn til luftveiene, og den deltar ikke i gassutvekslingen. Dette **dødrommet** er på omkring 150 mL. Ved rolig pust på 0,5 L er det altså bare 350 mL som når alveolene hver gang. Det forklarer hvorfor dyp pust er mer effektiv enn rask, overfladisk pust: Jo større hvert åndedrag er, jo mindre andel går til dødrommet.

### Hva styrer pusten?

Ikke oksygenmangel, men **karbondioksid**. Når CO₂ løses i blodet, dannes karbonsyre, og pH synker litt. Sanseceller i hjernestammen og i de store arteriene merker det, og pusten øker.

Det har en ubehagelig konsekvens: Hyperventilering før dykking fjerner CO₂ uten å tilføre særlig mer oksygen. Da kommer ikke pustetrangen, og man kan besvime under vann før kroppen gir beskjed. Ikke gjør det.

### Reinens nese

Her er et stykke anatomi som er verdt å kjenne til. Reinen lever i tørr vinterluft på minus 20 grader eller kaldere. Hver utpust bærer med seg både varme og vanndamp.

I nesa til reinen er det store, foldede flater. Når dyret puster inn, varmes den kalde lufta opp av flatene, som selv kjøles ned. Når dyret puster ut, treffer den varme, fuktige lufta de samme kalde flatene. Da kondenserer vanndampen, og varmen blir igjen i nesa.

Målinger på hvilende rein i kulde viser at dyret på denne måten tar tilbake omkring 70 % av varmen og omkring 80 % av vannet i utpusten. Tallene gjelder dyr som står i ro; et dyr som løper, puster fortere, og da rekker mindre å kondensere.

Det er den samme ideen som i motstrømsvekslingen i beina, og den samme ideen som i et varmegjenvinningsanlegg i et nytt skolebygg: La det som går ut, varme opp det som kommer inn.`,
    { feil: "Vi puster inn fordi lufta presser seg inn i lungene.", rett: "Vi puster inn fordi brystkassen blir større først. Da synker trykket inne, og lufta følger etter. Rekkefølgen er muskel, volum, trykk, luft." },
    { eks: "Et menneske i ro puster 0,5 L 14 ganger i minuttet. Under løping blir pustevolumet 2,5 L og frekvensen 30. Regn ut begge deler, og si hva som endrer seg mest.", navn: "Luft per minutt", los: ["**I ro:** $0{,}5 \\cdot 14 = 7$ L per minutt.", "**Under løping:** $2{,}5 \\cdot 30 = 75$ L per minutt.", "**Hvor mye mer:** $75 : 7 \\approx 11$ ganger så mye.", "**Hva endret seg mest:** Pustevolumet ble 5 ganger større, frekvensen bare drøyt 2 ganger. Dypere pust bidrar altså mest.", "**Hvorfor det er lurt:** Noe av lufta fyller bare luftveiene og når aldri alveolene. Jo dypere pust, jo mindre andel går til spille."] }
  ], oppg: [
    { grad: 1, sp: "Hva skjer med mellomgulvet, volumet i brystkassen og trykket i lungene når du puster inn?", svar: "Mellomgulvet trekker seg sammen og går ned, volumet i brystkassen øker, og trykket i lungene synker. Da strømmer luft inn." },
    { grad: 2, sp: "Nevn fire egenskaper ved alveolene som gjør gassutvekslingen rask, og forklar kort hvorfor hver av dem hjelper.", svar: "Stor overflate: mer plass der gasser kan passere samtidig.\nTynn vegg: kort diffusjonsvei, og diffusjon går mye raskere over korte avstander.\nFuktig hinne: gassene må løses i væske for å komme gjennom membranene.\nStor forskjell i partialtrykk: diffusjon drives av forskjellen, og den holdes oppe ved at lufta og blodet fornyes." },
    { grad: 3, sp: "Forklar hvorfor en rein med en foldet, stor overflate i nesa taper mindre vann om vinteren enn et dyr uten slike folder.", svar: "Ved innpust kjøles flatene ned av den kalde lufta. Ved utpust møter den varme, fuktige lufta disse kalde flatene, og vanndampen kondenserer der i stedet for å følge med ut.\nVannet blir igjen i nesa og brukes på nytt i neste innpust. Jo større overflate, jo mer rekker å kondensere. Siden dyret ikke kan drikke flytende vann om vinteren uten å bruke energi på å smelte snø, er dette en reell besparelse." },
    { grad: 4, sp: "Hvorfor er det farlig å hyperventilere før man dykker under vann? Bruk det du vet om hva som styrer pusten.", svar: "Pustetrangen styres i hovedsak av karbondioksid, ikke av oksygen. Hyperventilering blåser ut CO₂, mens oksygeninnholdet i blodet nesten ikke øker, fordi hemoglobinet allerede er nesten mettet.\nUnder vann bruker kroppen oksygen som vanlig. Fordi CO₂-nivået startet lavt, kommer ikke signalet om å puste før oksygenet er blitt farlig lavt. Da kan man besvime under vann uten forvarsel.\nKroppens varselsystem måler altså ikke det som er farligst her, og hyperventilering setter varselet ut av spill." },
    { grad: 5, sp: "Sammenlign gassutveksling i en alveole med gassutveksling i en gjelle. Hva er likt, og hva må være ulikt når mediet er vann i stedet for luft?", svar: "Likt: Begge har stor overflate, tynn vegg, fuktig hinne og en forskjell i partialtrykk som holdes oppe ved at mediet og blodet fornyes.\nUlikt: Vann inneholder mye mindre oksygen enn luft, omtrent 7 mL per liter mot 210 mL per liter, og vann er tyngre å flytte. Derfor må fisken føre store mengder vann forbi gjellene, og den kan ikke bruke en «sekk» som fylles og tømmes slik lungene gjør.\nFisken bruker i stedet gjennomstrømming i én retning, og blodet går motsatt vei av vannet. Denne motstrømmen gjør at det hele veien er mer oksygen i vannet enn i blodet ved siden av, og fisken kan ta opp en langt større andel enn den ville klart med samme retning på strømmene.\nI tillegg: Gjellene faller sammen i luft, og da forsvinner overflaten. Derfor dør en fisk på land av kvelning midt i oksygenrik luft." }
  ] },

  { navn: "Fordøyelse", ferd: ["bi1-fordoyelse"], antall: [2, 1, 1, 1, 1], inn: [
    `All fordøyelse handler om det samme: Store molekyler må deles opp til biter som er små nok til å gå gjennom en cellemembran.`,
    { tab: [["Stort molekyl", "Byggesteiner"], ["stivelse", "glukose"], ["protein", "aminosyrer"], ["fett", "fettsyrer og glyserol"]] },
    { f: F.bilde("fordoyelse", { navn: true }), t: "Lever og bukspyttkjertel ligger ved siden av veien og sender væsker inn i tolvfingertarmen." },
    `### Enzymene

Et **enzym** er et protein som får én bestemt reaksjon til å gå raskere, uten selv å bli brukt opp. Stoffet som skal omdannes, **substratet**, må passe i enzymets **aktive sete**.

Det er formen som bestemmer, akkurat som i kapittel 3. Amylase kan ikke kutte protein, like lite som en nøkkel til inngangsdøra passer i en bilmotor.

Hvert enzym har et **optimum** for temperatur og pH. Pepsin i magesekken arbeider best ved pH 2. Trypsin i tynntarmen arbeider best ved pH 8. Blir det for varmt eller pH-en for langt unna, mister proteinet formen. Det kalles **denaturering**, og det er som regel ugjenkallelig. Et stekt egg blir ikke rått igjen.`,
    { sim: "enzymfart", o: { temp: 38, ph: 7, enzym: "amylase" }, tid: 0, t: "Enzymfart mot temperatur og pH. Hvert enzym har sitt eget optimum." },
    `### Veien gjennom

**Munnen:** tygging gir overflate, og amylase i spyttet starter på stivelsen.

**Magesekken:** saltsyre gir pH omkring 2. Den dreper de fleste mikrober og folder ut proteiner, slik at pepsin kommer til. Magesekken beskytter seg selv med et tykt slimlag.

**Tolvfingertarmen:** hydrogenkarbonat fra bukspyttkjertelen nøytraliserer syren, enzymer kommer fra samme sted, og **galle** fra leveren deler fettet i små dråper. Gallen er ikke et enzym. Den lager overflate, slik at lipasen rekker over.

**Tynntarmen:** her tas det meste opp. Overflaten er forstørret i tre trinn: folder i veggen, **tarmtotter** og **mikrototter** på hver celle.`,
    { f: F.bilde("tarmtott", { navn: true }), t: "En tarmtott med kapillærer og en lymfeåre inni." },
    `Sukker og aminosyrer går til blodet og føres rett til **leveren**. Det meste av fettet går først i **lymfen**.

**Tykktarmen:** her hentes vann og salter, og her bor tarmfloraen.

### Hvorfor tarmen også er et forsvarsorgan

I tarmveggen ligger det mye lymfevev. Det er nødvendig: Tarminnholdet er fullt av mikrober, og veggen er bare ett cellelag tykt der opptaket skjer.

Det er også dette lymfevevet som tar opp prioner når et dyr spiser smittet jord eller beiter der et sykt dyr har vært. Smitten går altså inn samme vei som maten, men den tas hånd om av forsvaret i stedet for av fordøyelsen, og forsvaret klarer den ikke.

### Vomma

En rein spiser lav, lyng, gress, urter og sopp. Lav er energirikt og svært proteinfattig, og cellulose kan ingen pattedyr fordøye selv. Vi mangler enzymet.

Løsningen er å leie det inn.`,
    { f: vomfig(), t: "Magen til en drøvtygger har fire kamre. Det første er et gjæringskammer med mikrober." },
    `**Vomma** er et stort kammer med bakterier, protister og sopp. De bryter ned cellulose til kortkjedede fettsyrer, som reinen tar opp gjennom vomveggen. Mikrobene formerer seg, følger med videre, og blir fordøyd i løpen. Slik får reinen protein fra en mat som nesten ikke inneholder protein.

Drøvtygging er å gulpe opp fôret og tygge det om igjen. Det gir mikrobene større overflate å arbeide på, og det kan gjøres liggende, når dyret er i ly.

Mikrobefloraen tilpasser seg maten over uker. Derfor tåler ikke en rein som har levd på lav hele vinteren, en plutselig overgang til kraftfôr. Det er et velkjent problem ved nødfôring, og det er en av grunnene til at fôring av villrein ikke er noe man gjør uten videre.`,
    { feil: "Det meste av maten tas opp i magesekken.", rett: "Magesekken bryter ned og blander. Nesten alt opptak skjer i tynntarmen, der overflaten er forstørret i tre trinn." },
    { eks: "Hvorfor har en planteeter lengre tarm enn et rovdyr av samme størrelse?", navn: "Tarmen og maten", los: ["**Hva er problemet med plantemat?** Celleveggene er av cellulose, som ingen pattedyr kan fordøye selv. Energien ligger innenfor dem.", "**Hvordan løses det?** Mikrober bryter ned cellulose, men de trenger tid. Gjæring tar timer til døgn.", "**Hva betyr det for tarmen?** Den må være lang, eller ha store kamre, så maten blir værende lenge nok.", "**Kjøtt derimot:** Protein og fett ligner på det dyret er bygd av, og kroppens egne enzymer kutter det raskt. Da holder det med en kort tarm.", "**Sjekk det på en tegning:** Tennene forteller det samme. Kvernende jeksler mot skjærende hjørnetenner."] }
  ], oppg: [
    { grad: 1, sp: "Hva gjør galle, og hvorfor er det ikke et enzym?", svar: "Galle deler fettet i små dråper, slik at overflaten blir mye større. Det er ikke et enzym, fordi det ikke kutter noen kjemisk binding. Det gjør bare jobben lettere for lipasen, som er enzymet." },
    { grad: 2, sp: "Hvorfor virker pepsin dårlig i tynntarmen?", svar: "Pepsin har optimum ved pH 2. I tynntarmen er pH 7–8 fordi syren er nøytralisert med hydrogenkarbonat. Da får proteinet en annen form, det aktive setet passer ikke lenger, og enzymet virker svært dårlig." },
    { grad: 3, sp: "Tynntarmen har folder, tarmtotter og mikrototter. Forklar hva dette gjør med opptaket, og nevn to andre steder i biologien der den samme løsningen brukes.", svar: "De tre trinnene forstørrer overflaten enormt, uten at tarmen blir lengre. Mer overflate betyr flere transportproteiner og kortere vei for diffusjon, og dermed raskere opptak.\nSamme løsning: alveolene i lungene, foldene i innermembranen i mitokondriet, gjellene hos fisk, og røtter med rothår hos planter." },
    { grad: 4, sp: "En rein spiser lav hele vinteren. Lav inneholder nesten ikke protein. Forklar hvordan dyret likevel får aminosyrene det trenger.", svar: "Lav er energirikt, og energien ligger i karbohydrater som dyret ikke kan fordøye selv.\nI vomma lever store mengder mikrober. De bryter ned karbohydratene og bruker energien til å vokse og formere seg. Når de gjør det, bygger de sine egne proteiner, blant annet av enkle nitrogenforbindelser.\nMikrobene følger med fôret videre, og i løpen og tynntarmen blir de selv fordøyd. Reinen får altså aminosyrene sine fra mikrobene, ikke fra laven. Lav er brensel til et mikrobesamfunn, og mikrobene er maten." },
    { grad: 5, sp: "Forklar hvorfor smitte som tas opp gjennom munnen, havner i lymfevev og ikke i blodet først, og hvorfor det har betydning for hvordan man leter etter sykdommen. Bruk bygningen av tarmveggen.", svar: "Tarmveggen er bygd for opptak av næringsstoffer. Sukker og aminosyrer tas opp av epitelcellene og går til blodårene i tarmtotten. Det er et kontrollert opptak gjennom transportproteiner.\nPartikler og store molekyler går ikke den veien. De tas i stedet opp i lymfevevet i tarmveggen, der spesialiserte celler henter inn prøver av tarminnholdet for å vise dem til immuncellene. Derfra følger de lymfen til lymfeknutene.\nPrioner følger den ruten. Og fordi cellene i lymfevevet har mye prionprotein på overflaten, er det der de nye prionene lages først.\nFor den som leter, betyr det at lymfeknuter er riktig sted å ta prøven tidlig, mens hjernen først blir positiv senere. Det forklarer også hvorfor prøver fra svelgets mandler og fra lymfevev i endetarmen kan brukes." }
  ] },

  { navn: "Nyrene og vannbalansen", ferd: ["bi1-nyrer"], antall: [2, 1, 1, 1, 1], inn: [
    `Kroppen tåler ikke store endringer i vann- og saltinnhold. Cellene sveller eller krymper, nervene slutter å virke som de skal, og hjertet får problemer. Nyrene holder dette innenfor snevre grenser, og de kvitter seg samtidig med avfall.

### Avfallet

Når proteiner brytes ned, blir det ammoniakk til overs. Ammoniakk er svært giftig allerede i små mengder. Leveren gjør den om til **urinstoff**, som er mye mindre giftig og kan fraktes i blodet til nyrene.

Hvilket stoff dyr skiller ut, henger sammen med hvor mye vann de har: De fleste beinfisk skiller ut ammoniakk direkte over gjellene, pattedyr lager urinstoff, og fugler og krypdyr lager urinsyre, som nesten ikke krever vann. Et egg har ingen do.

### Nefronet`,
    { f: F.bilde("nefron", { navn: true }), t: "Et nefron. Først filtrering, så henting tilbake, og til slutt justering." },
    `Hver nyre har nesten en million **nefroner**. Arbeidet går i tre trinn.

**1. Filtrering.** I **glomerulus** presses væske ut av blodet og inn i **Bowmans kapsel**. Trykket gjør jobben, og filteret sorterer etter størrelse. Vann, salter, glukose, aminosyrer og urinstoff går gjennom. Blodceller og store proteiner blir igjen.

**2. Reabsorpsjon.** Hos et menneske filtreres omkring 180 liter i døgnet, men bare 1–2 liter blir urin. Over 99 % hentes tilbake. All glukosen, alle aminosyrene og mesteparten av vannet og saltene går tilbake til blodet. Dette koster mye ATP, og cellene i nyrerørene er fulle av mitokondrier.

**3. Utskilling og justering.** Noen stoffer skilles aktivt ut i rørene, blant annet H⁺ og mange legemidler.`,
    { tab: [["Stoff", "Filtrert per døgn", "I urinen"], ["vann", "180 L", "omtrent 1,5 L"], ["glukose", "180 g", "0 g"], ["urinstoff", "omtrent 50 g", "omtrent 25 g"]], t: "Tallene gjelder et menneske og er omtrentlige." },
    `### Hvorfor filtrere 180 liter for å lage 1,5?

Det virker sløsete. Men et filter som sorterer etter størrelse, er enkelt og raskt, og det fanger opp alt som er lite, også stoffer kroppen aldri har sett før. Det blir som å tømme hele sekken og legge tilbake det man vil ha, i stedet for å lete etter én bestemt ting i bunnen.

Prisen er energi. Nyrene bruker en stor andel av kroppens hvileenergi.

### Henles sløyfe og ADH

**Henles sløyfe** går ned i nyremargen og opp igjen. Ved å pumpe salt ut i den oppadgående delen gjør den margen svært salt. Når væsken til slutt går ned gjennom **samlerøret** i den salte margen, kan vann trekkes ut ved **osmose** uten at noe må pumpes.

Hvor mye vann som trekkes ut, bestemmes av hormonet **ADH** fra hypofysen. Er blodet for konsentrert, slippes mer ADH ut, samlerøret får flere vannkanaler, og urinen blir liten og mørk. Har du drukket mye, synker ADH, og urinen blir lys.

Alkohol hemmer ADH. Derfor tisser man mye av å drikke alkohol, og blir tørst etterpå.

Dyr som lever tørt, har lange Henles sløyfer og kan lage svært konsentrert urin. Ørkenrotter kan klare seg nesten uten å drikke. Reinen om vinteren har også et vannproblem, men et annet: Vannet finnes, men det er frosset. Derfor sparer nesa vann, og derfor koster det energi å smelte snø i munnen.

### Når noe svikter

Ved **diabetes** kan glukosemengden i filtratet bli større enn pumpene klarer å hente tilbake. Da følger glukose med ut i urinen, og vann følger med glukosen. Det er grunnen til at stor urinmengde og tørste er klassiske tidlige tegn.

Ved alvorlig nyresvikt kan blodet renses med **dialyse**, der det føres forbi en kunstig membran, eller pasienten kan få en nyre fra en giver.`,
    { feil: "Urin og avføring er det samme slags avfall.", rett: "Urin er laget av blod og inneholder stoffer kroppen har brukt. Avføring er for det meste rester som aldri har vært i blodet, pluss tarmbakterier og celler fra tarmveggen." },
    { eks: "En person filtrerer 125 mL i minuttet og skiller ut 1,5 L urin i døgnet. Hvor stor andel av væsken hentes tilbake?", navn: "Hvor mye hentes tilbake?", los: ["**Filtrert per døgn:** $125 \\text{ mL/min} \\cdot 60 \\cdot 24 = 180\\,000$ mL $= 180$ L.", "**I urinen:** 1,5 L.", "**Hentet tilbake:** $180 - 1{,}5 = 178{,}5$ L.", "**Andel:** $178{,}5 : 180 = 0{,}9917$, altså omtrent 99,2 %.", "**Kontroll av rimelighet:** Et menneske har omkring 5 L blod, og blodet inneholder knapt 3 L plasma. 180 L i døgnet betyr at plasmaet filtreres omtrent 60 ganger i døgnet. Det går bare an fordi nesten alt leveres tilbake."] }
  ], oppg: [
    { grad: 1, sp: "Sett de tre trinnene i riktig rekkefølge, og skriv hva som skjer: reabsorpsjon, filtrering, utskilling i rørene.", svar: "1. Filtrering: trykket i glomerulus presser små molekyler og vann ut i Bowmans kapsel.\n2. Reabsorpsjon: glukose, aminosyrer, salter og mesteparten av vannet hentes tilbake til blodet.\n3. Utskilling i rørene: noen stoffer, som H⁺ og legemidler, skilles aktivt ut i urinen." },
    { grad: 2, sp: "Du drikker en liter vann.\na) Hva skjer med ADH?\nb) Hva skjer med urinen?\nc) Hvorfor er dette nyttig?", svar: "a) ADH synker.\nb) Samlerørene slipper gjennom mindre vann, og urinen blir stor i mengde og lys i fargen.\nc) Fordi kroppen kvitter seg med overskuddet og holder saltkonsentrasjonen i blodet stabil. Uten denne reguleringen ville cellene svelle." },
    { grad: 3, sp: "Hvorfor finnes det glukose i urinen hos en person med ubehandlet diabetes, men ikke hos friske?", svar: "Hos friske filtreres glukose fritt, men den hentes fullstendig tilbake av transportproteiner i den proksimale delen av nyrerøret.\nTransportproteinene har en kapasitetsgrense. Er blodsukkeret svært høyt, filtreres mer glukose enn de klarer å hente tilbake, og resten følger med ut. Vann følger etter ved osmose, så urinmengden øker." },
    { grad: 4, sp: "Hvorfor er det en fordel å gjøre nyremargen svært salt, når det koster energi å pumpe saltet dit?", svar: "Fordi den salte margen gjør det mulig å hente tilbake vann uten å pumpe vann.\nVann kan ikke pumpes direkte. Det flytter seg bare ved osmose, altså mot høyere konsentrasjon av oppløst stoff. Ved å bruke energi på å gjøre margen salt, lager kroppen en osmotisk «trekkraft» som kan brukes om og om igjen, på all væsken som passerer i samlerøret.\nI tillegg kan effekten skrus av og på med ADH, uten at pumpingen må endres. Kroppen bygger altså et varig anlegg og styrer bare krana." },
    { grad: 5, sp: "Et dyr skal leve i ørkenen. Beskriv tre tilpasninger i nyrer og atferd som sparer vann, og forklar hvorfor hver av dem virker. Sammenlign til slutt med reinens vannproblem om vinteren.", svar: "Eksempel.\n1. Lange Henles sløyfer gir svært salt marg og dermed mulighet for å trekke ut mye vann i samlerøret. Urinen blir svært konsentrert.\n2. Utskilling av urinsyre i stedet for urinstoff, slik fugler og krypdyr gjør. Urinsyre er tungt løselig og kan skilles ut som en nesten tørr masse.\n3. Atferd: å være aktiv om natten og ligge i skygge eller hule om dagen. Det reduserer fordampning og behovet for kjøling.\nI tillegg kan nesa gjenvinne fuktighet fra utpusten, som hos reinen.\nReinens problem er motsatt i form, men likt i prinsipp: Det finnes rikelig med vann, men det ligger som snø og is. Å smelte snø i munnen koster varme, altså energi. Derfor er det like viktig for reinen å spare vann, og mye av det skjer med den samme løsningen: en nese som tar vannet tilbake." }
  ] },

  { navn: "Samme problem, ulike løsninger", ferd: ["bi1-dyresammenligning"], antall: [2, 1, 1, 1, 1], inn: [
    `Alle dyr må skaffe oksygen, frakte stoffer, kvitte seg med avfall og holde seg i live i det miljøet de lever i. Løsningene er forskjellige, og forskjellene følger av størrelse, miljø og levesett.`,
    { f: F.bilde("pusteorganer", { navn: true }), t: "Hud, trakeer, gjeller og lunger. Fire måter å løse den samme oppgaven på." },
    `### Oksygen

En **meitemark** puster gjennom huden. Det går fordi den er tynn, så ingen celle er langt fra overflaten, og fordi den lever fuktig.

**Insekter** har **trakeer**: rør som greiner seg og fører luft helt fram til cellene. Blodet deres frakter ikke oksygen i det hele tatt. Systemet er effektivt på korte avstander, og det er en av grunnene til at insekter ikke blir store.

**Fisk** har gjeller. Vann inneholder omkring 7 mL oksygen per liter, mot 210 mL per liter i luft. Fisken må altså flytte mye vann, og den må hente ut mye av det som er der.`,
    { tab: [["Motstrøm i gjellen", "Start", "Midt", "Slutt"], ["vann →", "100 %", "60 %", "20 %"], ["blod ←", "90 %", "50 %", "10 %"]], t: "Blodet går motsatt vei av vannet. Da er det hele veien mer oksygen i vannet enn i blodet ved siden av. Tallene er en modell som viser prinsippet." },
    `Dette er den samme ideen som i reinens bein og i reinens nese. **Motstrøm** er en av de virkelig gode ideene i biologien, og den har oppstått flere ganger uavhengig.

### Hjerter`,
    { f: F.bilde("dyrehjerter", { navn: true }), t: "To, tre og fire rom. Flere rom gir bedre skille mellom oksygenrikt og oksygenfattig blod." },
    `**Fisk** har to rom, og blodet går gjennom hjertet én gang per runde. Etter gjellene er trykket lavt, og det setter en grense.

**Amfibier** har tre rom, og blodet blandes noe.

**Fugler og pattedyr** har fire rom og to helt atskilte kretsløp. Det gir høyt trykk til kroppen og lavt til lungene, og det er en forutsetning for et høyt stoffskifte.

Leddyr og de fleste bløtdyr har **åpent kretsløp**: Væsken pumpes ut i hulrom og omgir organene. Virveldyr, leddormer og blekkspruter har **lukket kretsløp**.

Ikke les dette som en rangstige. En makrell svømmer hele livet uten å stoppe, med et hjerte som bare har ett forkammer og ett hjertekammer.

### Varme`,
    { f: F.bilde("tilpasning", { navn: true }), t: "Kropper formet av klimaet de lever i." },
    `**Likevarme** dyr, altså fugler og pattedyr, holder jevn kroppstemperatur ved å produsere varme selv. Det koster mye mat, og det gir frihet: De kan være aktive i kulde og om natten.

**Vekselvarme** dyr følger omgivelsene og klarer seg med en brøkdel av maten. Prisen er at de blir trege når det er kaldt.

Reinen er bygd for kulde på flere måter samtidig: hule dekkhår som isolerer, tett underull, motstrømsveksling i beina, varmegjenvinning i nesa, og klauver som sprer vekten i snø og fungerer som spader når laven ligger under.

Resultatet er at et voksent dyr med vinterpels kan ligge i sterk kulde uten at stoffskiftet må øke merkbart for å holde varmen. Til gjengjeld får den lett varmeproblemer om sommeren, og den søker opp mot snøfonner.

### Mat og kropp`,
    { f: F.bilde("dyretenner", { navn: true }), t: "Tenner formet av maten: kverne eller skjære." },
    `Planteetere har lang tarm eller store gjæringskamre, rovdyr har kort tarm. Tennene forteller det samme: brede jeksler med skarpe kanter til å kverne plantemateriale, eller lange hjørnetenner og skjærende kinntenner til kjøtt.

Reinen har ingen fortenner i overkjeven. Den har en hard gane i stedet, og klipper vegetasjonen mot den med fortennene i underkjeven.

### Og tilbake til saken

Når flere arter har de samme organene, kan de også dele de samme sykdommene. Prionproteinet sitter på de samme celletypene hos alle hjortedyrene: nerveceller og celler i lymfevev. Veien inn er den samme, gjennom munnen og tarmens lymfevev.

Det er derfor spørsmålet «kan elgen bli syk av det samme?» ikke er et spørsmål om geografi, men om anatomi og fysiologi.`,
    { feil: "Dyr med enkle organer er mindre utviklet.", rett: "De er tilpasset noe annet. En løsning er god når den holder dyret i live og gir det avkom. Et insekt uten lunger og et menneske med lunger har begge løst oppgaven, i hver sin størrelsesorden." },
    { eks: "Hvorfor finnes det ikke insekter på størrelse med en katt i dag?", navn: "Grenser som følger av bygningen", los: ["**Oksygenet:** Trakeene fører luft direkte til cellene ved diffusjon. Diffusjon er rask over millimeter og treg over centimeter.", "**Konsekvens:** Jo større dyret er, jo lengre og videre må rørene være, og jo større andel av kroppen går med til rør.", "**Skjelettet:** Et ytre skjelett må skiftes for at dyret skal vokse. I den perioden er dyret bløtt og nesten forsvarsløst, og et stort dyr ville knekket under sin egen vekt.", "**Historien:** I karbontiden, da oksygeninnholdet i lufta var høyere, fantes insekter som var mye større enn i dag.", "**Konklusjon:** Grensen er ikke tilfeldig. Den følger av hvordan dyret er bygd."] }
  ], oppg: [
    { grad: 1, sp: "Koble dyr og pusteorgan: meitemark, gresshoppe, torsk, rein.", svar: "Meitemark: huden. Gresshoppe: trakeer. Torsk: gjeller. Rein: lunger." },
    { grad: 2, sp: "Hvorfor kan en fisk ta opp omtrent 80 % av oksygenet i vannet som passerer gjellene, mens et menneske bare tar opp omkring en firedel av oksygenet i lufta vi puster inn?", svar: "Fisken bruker motstrøm: vannet og blodet går motsatt vei, slik at det hele veien er mer oksygen i vannet enn i blodet ved siden av. Da fortsetter oksygenet å gå over hele veien gjennom gjellen.\nI lungene blandes den nye lufta med luft som allerede er der, og utvekslingen skjer mot en felles blanding. Vi har heller ikke behov for å hente ut mer, siden luft er rik på oksygen." },
    { grad: 3, sp: "Forklar hva motstrøm er, og gi tre eksempler fra kapitlet på hvor prinsippet brukes.", svar: "Motstrøm er at to strømmer går i motsatt retning ved siden av hverandre, slik at det er en forskjell mellom dem hele veien. Da fortsetter overføringen av varme eller stoff langs hele strekningen, i stedet for å stoppe når de to blir like.\nEksempler: gjellene hos fisk (oksygen fra vann til blod), beina hos rein (varme fra arterie til vene), og nesa hos rein (varme og vann mellom innpust og utpust). Henles sløyfe i nyren bygger på et beslektet prinsipp." },
    { grad: 4, sp: "Et dyr som er likevarmt, bruker mange ganger så mye energi som et vekselvarmt dyr av samme størrelse. Hvorfor har likevarme dyr likevel overlevd, og hvor er de i flertall?", svar: "Fordi jevn kroppstemperatur gir noe igjen for pengene: Musklene og nervene virker like godt i kulde, dyret kan være aktivt om natten og om vinteren, og det kan leve i områder der vekselvarme dyr blir for trege.\nDerfor er likevarme dyr i flertall der det er kaldt og der årstidene er sterke: i fjellet, i nord, på havet i kalde strøk.\nVekselvarme dyr dominerer der det er varmt og stabilt, og der mat er uforutsigbar, fordi de kan klare seg lenge uten å spise." },
    { grad: 5, sp: "Velg et dyr du kjenner til, og beskriv hvordan det løser fire oppgaver: oksygen, transport, avfall og temperatur. Pek på minst én sammenheng mellom bygningen og miljøet det lever i.", svar: "Eksempel, torsk: Oksygen hentes fra vann med gjeller og motstrøm. Transporten går i et lukket kretsløp med et hjerte med ett forkammer og ett hjertekammer, der blodet går gjennom gjellene og videre ut i kroppen med lavt trykk. Avfall skilles i stor grad ut som ammoniakk rett over gjellene, fordi det alltid er vann til å fortynne det. Temperaturen følger sjøen, så fisken er vekselvarm, og den sparer dermed mye energi.\nSammenheng med miljøet: Alle fire løsningene forutsetter vann rundt kroppen hele tiden. På land faller gjellene sammen, ammoniakk kan ikke fortynnes, og vekten blir for stor for et skjelett som er bygd for å være i vann.\nEt annet dyr, for eksempel reinen, gir en annen, like god besvarelse så lenge de fire punktene er med og minst én sammenheng med miljøet er forklart." }
  ] },

  { navn: "Test deg selv", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Hvilket **system** er dette, og hvilken **oppgave** løser organet? Og så: Hva i bygningen gjør at det klarer oppgaven?`,
    { tab: [["Ser du …", "tenk på …"], ["stor overflate", "opptak eller utveksling"], ["tynn vegg", "noe skal gjennom"], ["tykk vegg", "trykk"], ["to strømmer mot hverandre", "motstrøm"], ["mange mitokondrier", "aktiv transport"]] },
    `### Et dyr som ser friskt ut

Her er noe av det vanskeligste ved denne sykdommen, og det kan bare forstås med fysiologi.

Et smittet dyr er friskt å se til i årevis. I den tiden ligger prionene i lymfeknutene og formerer seg sakte. Dyret spiser, går i flokken, og føder kalv. Det skiller ut prioner i spytt, urin og avføring før noen kan se noe som helst.

Når prionene når hjernen, begynner nerveceller å dø. Men hjernen har reserver. Andre celler tar over, og oppgaver fordeles på nytt. Lenge merkes ingenting utenfra. Først når tapet er stort nok, kommer tegnene: dyret magrer av selv om det spiser, det går alene, det beveger seg stivt og ukoordinert, det sikler, og det mister skyheten.

Det siste er kanskje det mest talende. Et villreinsdyr som ikke flykter fra et menneske, har mistet noe grunnleggende.

Fra de første tegnene til dyret dør, går det gjerne uker til noen måneder. Hele forløpet, fra smitte til død, er på to til fire år. Nesten hele den tiden ser dyret friskt ut.

### Hvorfor et sykt dyr er mer verdt å teste

Dette gir en praktisk følge som er verdt å tenke gjennom.

Hvis du tester et tilfeldig felt dyr, er sjansen for at nettopp det er smittet, lik andelen smittede i bestanden. Hvis du tester et dyr som faktisk oppfører seg rart eller er avmagret, er sjansen mye større.

I overvåkingen som er bygd opp i Norge, regnes et dyr med tegn på sykdom som 7–10 ganger så mye verdt som et dyr felt i vanlig jakt. Derfor ble jegere, reineiere og folk på tur bedt om å melde fra om dyr som så syke ut, og derfor kan kommunen la slike dyr felles også utenom jakta, slik at de kan testes.

Det er statistikk fra kapittel 1, satt sammen med fysiologi fra dette kapitlet: Når du ikke kan teste alle, må du vite hvor du skal lete.

### Kroppen i en flokk

Fysiologien forklarer også hvorfor flokken er viktig for smitten.

Rein er flokkdyr hele året, og om vinteren står de tett der det er mat å grave fram. De beiter på de samme flekkene, går i hverandres spor, og de gnager på hverandres kastede gevir, trolig for å få kalsium og fosfor. De søker de samme salteplassene.

Alt dette er fornuftig atferd. Flokken gir varsling mot rovdyr, sporene gir lettere gange i dyp snø, og mineralene trengs. Men det er også atferd som flytter spytt, urin og avføring mellom individer.

En sykdom som smitter gjennom munnen, i en flokk som lever slik, har gode kår. Det er ikke noe galt med dyrene. Det er en måte å leve på som har virket i ti tusen år, og som nå virker mot dem.

### Hva kroppen fortalte

Obduksjonen av den første simla ga tre typer funn, og det er nyttig å holde dem fra hverandre:

**Det som var selve sykdommen:** vakuoler i hjernevevet og prionprotein påvist i hjerne og lymfeknuter.

**Det som var følger av sykdommen:** dårligere kondisjon enn ventet for årstiden, og lite kroppsfett. Hun veide 43 kilo og var ikke drektig. Hun var ikke avmagret.

**Det som skjedde helt til slutt:** revner i muskler, væske i lungene og lungebetennelse med fôrrester, altså følgene av å bli jaget og utmattet.

Den tredelingen går igjen i all obduksjon, og den er grunnen til at man ikke kan lese en dødsårsak rett ut av det som ser verst ut.

### Tavla, sommeren 2017`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Et smittet dyr ser friskt ut i årevis.", "Hvor mange friske dyr bærer smitte nå?", "Skal dyr som ser syke ut, felles også utenom jakta?"], ["Syke dyr gir mest informasjon per prøve.", "Hvor lenge har de skilt ut smitte?", "Hvor mye av overvåkingen skal bygge på meldinger fra folk?"], ["Smitten går inn gjennom munnen og videre til lymfevev.", "Hvor mye smitte ligger i beite og jord?", "Skal flokken samles eller spres?"]], t: "Tavla sommeren 2017." },
    `Spørsmålet nederst til høyre er det eneste i hele boka som er stilt feil. Rein samler seg selv. Ingen bestemmer det.`
  ], oppg: [
    { grad: 1, sp: "Hvilket system hører organet til?\na) nefron\nb) alveole\nc) tarmtott\nd) kapillær", svar: "a) Urinveiene (nyrene).\nb) Pustesystemet.\nc) Fordøyelsessystemet.\nd) Sirkulasjonssystemet." },
    { grad: 2, sp: "Tre organer har stor overflate: alveolene, tynntarmen og nyrene. Skriv for hver av dem hva overflaten brukes til.", svar: "Alveolene: utveksling av oksygen og karbondioksid mellom luft og blod.\nTynntarmen: opptak av næringsstoffer fra tarminnholdet til blod og lymfe.\nNyrene: filtrering av blodet og henting tilbake av vann, salter og næringsstoffer. (Overflaten her ligger i de mange nefronene og i rørveggene.)" },
    { grad: 3, sp: "Et smittet dyr ser friskt ut i årevis, men skiller ut smittestoff. Forklar hvorfor det gjør sykdommen vanskelig å stoppe, og knytt det til hvor i kroppen prionene er i denne perioden.", svar: "Prionene ligger og formerer seg i lymfevev, blant annet i svelget og i tarmen, og de skilles ut i spytt, urin og avføring. Hjernen er ennå ikke skadet nok til å gi tegn.\nDermed er dyret smittsomt lenge før noen kan se noe. Et dyr man ikke vet er sykt, blir ikke tatt ut, og det går i flokk med alle de andre.\nSykdommen kan altså ikke stoppes ved å fjerne dyr som ser syke ut. Når det første dyret viser tegn, har smitten allerede vært i bestanden i år." },
    { grad: 4, sp: "Forklar hvorfor et dyr med tegn på sykdom er «verdt mer» i en overvåking enn et tilfeldig felt dyr, og hva som kan gå galt hvis man bare tester syke dyr.", svar: "Sannsynligheten for at et dyr er smittet, er mye høyere når det allerede viser tegn, og en prøve som har stor sjanse for å være positiv, gir mer informasjon per prøve. Derfor vektes slike dyr tungt i beregningene.\nMen hvis man bare tester syke dyr, får man ikke vite noe om hvor stor andel av bestanden som er smittet. Utvalget er skjevt: Man leter der man vet det er mest å finne.\nDerfor trengs begge deler. Tilfeldig felte dyr sier noe om andelen i bestanden, og dyr med tegn gir størst sjanse for å oppdage at sykdommen finnes i det hele tatt. Dette er den samme balansen som i kapittel 1 mellom et representativt utvalg og et målrettet søk." },
    { grad: 5, sp: "Velg tre organer fra dette kapitlet og vis hvordan de henger sammen i ett og samme problem: et dyr som ikke får i seg nok mat om vinteren. Hva skjer i hvert organ, og hva blir sluttresultatet?", svar: "Eksempel.\nVomma: Når fôret er lite og snøen hard, får mikrobene lite å arbeide med. Produksjonen av fettsyrer og mikrobeprotein synker, og dyret får mindre energi og mindre protein.\nLeveren og musklene: Kroppen tærer først på fettlagrene og deretter på muskelprotein. Nedbrytingen av protein gir ammoniakk, som leveren gjør om til urinstoff.\nNyrene: Mer urinstoff må skilles ut, og det krever vann. Om vinteren er vann kostbart, fordi det må smeltes. Dyret må velge mellom å spare vann og å kvitte seg med avfall.\nSirkulasjonen: Mindre muskelmasse og lavere stoffskifte gir lavere kapasitet til å flykte og til å holde varmen.\nSluttresultat: Dyret blir svakere på flere systemer samtidig. Det er nettopp i en slik situasjon en tilleggsbelastning, for eksempel en sykdom som allerede har svekket koordinasjonen, blir avgjørende." }
  ] }
  ],
  samf: flytkort([["munn", "#dbe8f5"], ["tarm", "#dcead4"], ["blod", "#f6dccb"], ["celler", "#fdf0c8"], ["nyrer", "#e3dcf0"]], { h: 70, alt: "Fra munn til tarm, blod, celler og nyrer" }),
  sam: [
    "Vev er celler med samme oppgave. Dyr har epitelvev, bindevev, muskelvev og nervevev.",
    "Muskler drar, aldri skyver, og arbeider derfor i par. Aktin og myosin glir inn i hverandre med ATP.",
    "Hjertet er to pumper. Arterier fører blod bort fra hjertet, vener tilbake, og kapillærene står for utvekslingen.",
    "Minuttvolum = slagvolum · puls. I hvile omkring 5 L per minutt hos et menneske.",
    "Lymfen fører væske fra vevet tilbake til blodet, gjennom lymfeknuter fulle av immunceller.",
    "Gassutveksling krever stor overflate, tynn vegg, fuktig hinne og stor forskjell i partialtrykk.",
    "Pusten styres av karbondioksid og pH, ikke av oksygenmangel.",
    "Enzymer er proteiner med et aktivt sete og et optimum for pH og temperatur. Galle lager overflate, men er ikke et enzym.",
    "Opptaket skjer i tynntarmen, med folder, tarmtotter og mikrototter. Drøvtyggere får cellulose brutt ned av mikrober i vomma.",
    "Nyrene filtrerer omkring 180 L i døgnet og henter over 99 % tilbake. ADH styrer hvor mye vann som hentes tilbake i samlerøret.",
    "Motstrøm går igjen i naturen: i gjeller, i bein og i nesa hos rein."
  ] }
]];
}
