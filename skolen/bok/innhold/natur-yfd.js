/* Naturfag VG1 yrkesfag, kapittel 4: materialer. Tråden: gulvet i låven.
   Kilder: NS-EN 338 (konstruksjonsvirke C24: trykk langs fibrene 21, på tvers 2,5 N/mm²), Eurokode 1, EN 1991-1-1 (anbefalt nyttelast fra 5 kN/m² der folk kan stå tett, kategori C5; det norske tillegget er ikke lest, så teksten sier bare hva ingeniøren bruker), portalens tall for sement (7–8 % av CO₂) og omsmeltet aluminium (5 % av energien),
   Heidelberg Materials (Brevik åpnet 18.6.2025, 400 000 tonn i året, omtrent halvparten av utslippet), Miljødirektoratet 1.12.2026 (kreosotbehandlet tre kan ikke selges eller gis bort fra 16.12.2027), M29 (CCA-impregnert tre er farlig avfall).
   Gulvet: 5 kN/m² · 210 m² = 1050 kN, 75 kg · 9,81 = 736 N per person, 1427 personer. Høyet i 1987: 20 tonn på 300 m² = 67 kg per m². */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, TRE, TREM, MOERK, BETONG, STAAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer, folk } = BOKER["natur-yf"].v;
/* ---------- Bjelken som bøyes ---------- */
const bjelke = (arm) => { const bue = d => `M40 ${92 + d}Q320 ${148 + d} 600 ${92 + d}`; return fig(640, arm ? 236 : 236, P("M40 92Q320 148 600 92V164Q320 220 40 164Z", BETONG, 2.6) + (arm ? strek("M52 154Q320 207 588 154", "#8a4a22", 6) : "") + P("M46 168l-24 44h48Z", STAAL, 2) + P("M594 168l-24 44h48Z", STAAL, 2) + pil(320, 24, 320, 112, S, 5) + TX(332, 48, "last", { s: 20, a: "start" }) + pil(150, 124, 210, 133, BLA, 4) + pil(490, 124, 430, 133, BLA, 4) + TX(320, 148, "trykk: presses sammen", { s: 18, f: BLA }) + pil(210, 172, 150, 163, ROD, 4) + pil(430, 172, 490, 163, ROD, 4) + (arm ? TX(320, 224, "strekk: her ligger stålet", { s: 18, f: ROD }) : TX(320, 224, "strekk: dras fra hverandre", { s: 18, f: ROD })), "En bjelke som bøyes av en last på midten. Øverst presses materialet sammen. Nederst dras det fra hverandre, og der ligger armeringsstålet", 600); };
/* ---------- Tre: langs og på tvers ---------- */
const trefiber = () => { const ror = (x, y, vei) => vei ? seri(7, i => R(x + i * 20, y, 18, 110, i % 2 ? "#dcb67f" : "#e8c795", 6, 1.8)) : seri(6, i => R(x, y + i * 19, 138, 17, i % 2 ? "#dcb67f" : "#e8c795", 6, 1.8)); return fig(640, 226, ror(70, 64, true) + pil(139, 6, 139, 60, S, 5) + ror(430, 64, false) + pil(499, 6, 499, 60, S, 5) + TX(139, 200, "langs: 21 N per mm²", { s: 20 }) + TX(499, 206, "på tvers: 2,5 N per mm²", { s: 20 }) + TX(318, 112, "samme\ntre,\nsnudd", { s: 19, v: 500 }), "To klosser av tre bygget opp av rør. Den ene presses langs rørene og tåler 21 newton per kvadratmillimeter. Den andre presses på tvers og tåler 2,5", 580); };
/* ---------- Strekkprøven ---------- */
const strekk = () => diagram({ x: [0, 25, 5], y: [0, 500, 100], xn: "forlengelse (%)", yn: "kraft per mm² (N)", b: 520, h: 310, L: 56, serier: [{ p: [[0, 0], [.4, 355], [2, 358], [6, 440], [13, 490], [19, 480], [22, 430]], f: "#3f6ea5", glatt: false, punkt: false }, { p: [[0, 0], [.2, 60]], f: ROD, glatt: false, punkt: false }], ekstra: (X, Y) => C(X(22), Y(430), 6, "#3f6ea5", 2) + C(X(.2), Y(60), 6, ROD, 2) + TX(X(1.2), Y(52), "glass: knekker uten varsel", { s: 17, a: "start", f: ROD, halo: "#fff" }) + TX(X(5.4), Y(370), "stål: gir etter, men holder", { s: 17, a: "start", f: "#2c5685", halo: "#fff" }) + TX(X(22) + 4, Y(430) + 26, "ryker", { s: 17, f: "#2c5685", halo: "#fff" }), alt: "Diagram med forlengelse bortover og kraft per kvadratmillimeter oppover. Glass går rett opp til 60 og knekker nesten uten å bli lengre. Stål går til 355, strekker seg over 20 prosent og ryker til slutt" });
/* ---------- Fillen som tar fyr ---------- */
const fille = () => fig(640, 232, TX(150, 22, "hengt opp", { s: 20 }) + TX(486, 22, "krøllet sammen", { s: 20 }) + strek("M40 48H262", S, 3) + P("M88 48q-10 60 4 128q28 -14 56 2q28 -14 58 0q10 -66 0 -130Z", "#ead9b0", 2.4) + strek("M118 74q-6 40 2 74M160 74q6 40 0 74", "#c9a86a", 2) + [[70, 92, 30, 84], [70, 140, 30, 146], [218, 92, 262, 84], [218, 140, 262, 146]].map(p => pil(...p, ORANSJE, 3.4)).join("") + TX(150, 214, "varmen slipper ut", { s: 19, v: 500 }) + `<g>${C(486, 112, 74, "#ead9b0", 2.6)}${C(486, 114, 44, "#f0a860", 0)}${C(486, 116, 24, "#d9482f", 0)}</g>` + strek("M430 88q30 -30 60 -4q24 -22 52 10M426 128q28 24 62 2q26 24 58 -4M462 52q8 20 -6 34", "#a88a52", 2.4) + TX(486, 214, "varmen blir inne", { s: 19, v: 500 }), "To oljete filler. Den ene henger utbrettet, og varmen slipper ut på alle kanter. Den andre er krøllet sammen, og midten er rødglødende", 580);
/* ---------- Trengselen på én kvadratmeter ---------- */
const trengsel = () => { const rute = (x, n, t, under) => R(x, 34, 170, 170, "#f3ead9", 2, 3) + TX(x + 85, 22, t, { s: 20 }) + n.map(([a, b], i) => E(x + a * 170, 34 + b * 170, 27, 17, ["#c94f4f", "#3f78b5", "#4d9a5b", "#e0a030", "#8a63b0", "#5b9aa0", "#b0705a"][i % 7], 2) + C(x + a * 170, 34 + b * 170, 11, "#e7b98f", 1.8)).join("") + TX(x + 85, 230, under, { s: 18, v: 500 }); return fig(640, 240, rute(10, [[.35, .3], [.68, .72]], "etter areal", "1–2 personer") + rute(235, [[.24, .22], [.74, .24], [.26, .74], [.76, .76]], "tett konsert", "4 personer") + rute(460, [[.2, .14], [.72, .12], [.45, .36], [.18, .58], [.78, .58], [.34, .86], [.8, .88]], "1427 i låven", "nesten 7 personer"), "Tre ruter på én kvadratmeter sett ovenfra: 1 til 2 personer, 4 personer og nesten 7 personer", 610); };
const korttre = () => { const l = [["hva skal det\ntåle?", "trykk, strekk, slag\nvann, varme", "#dbe8f5"], ["hvilket\nmateriale?", "styrke, vekt\npris, utslipp", "#fdf0c8"], ["hvilken\noverflate?", "sperre, sink\neller oksid", "#e2ecd5"], ["hva skjer\netterpå?", "skru løs, bruk\nigjen, lever", "#fbe3d6"]]; return fig(640, 134, l.map(([a, b, f], i) => R(i * 162, 0, 154, 132, f, 8, 2) + TX(i * 162 + 77, 28, a, { s: 19 }) + TX(i * 162 + 77, 84, b, { s: 17, v: 500 })).join(""), "Fire kort med spørsmålene: hva skal det tåle, hvilket materiale, hvilken overflate og hva skjer etterpå", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 4 MATERIALER ==================== */
{ navn: "Materialer", f: bjelke(true),
  laer: ["forklare egenskapene til tre, metall, betong og plast ut fra hvordan de er bygget", "velge materiale til en oppgave og begrunne valget, også med hensyn til miljø", "forklare hvordan rust, sopp og sol ødelegger, og hvordan en overflate beskytter", "arbeide trygt med maling, olje, støv og gammelt materiale"],
  inn: [
    `Tiril ligger på magen under låvegulvet med en hodelykt og en syl. Hun stikker sylen i den ene bjelken etter den andre. I friskt tre stopper den etter et par millimeter. I råttent tre går den inn som i smør.

«Dette gulvet bar tjue tonn høy i 1987», sier Gudrun ovenfra. «Da bærer det vel noen ungdommer.»

Det høres rimelig ut. Det er også feil tenkt, og når kapitlet er ferdig, kan du vise henne hvorfor.`,
    `Alt du skal bygge, reparere, vaske, servere på eller stå på, er laget av noe. Å velge riktig «noe» er halve faget på et verksted, og det betyr mer på kjøkken, sykehjem og i salong enn de fleste tenker over.`
  ],
  del: [
  { navn: "Hva tåler det, og hvorfor?", ferd: ["nfy-materialer"], antall: [1, 2, 1, 1, 0], inn: [
    `Hvorfor er en skiftenøkkel av stål, en hjelm av plast og et vindu av glass? Fordi de skal tåle ulike ting. «Sterkt» er et for slapt ord på et verksted. Disse er bedre:`,
    { tab: [["Egenskap", "Betyr", "Høy hos", "Lav hos"], ["**styrke**", "tåler stor kraft", "stål", "skumplast"], ["**hardhet**", "vanskelig å ripe", "glass, herdet stål", "bly, balsatre"], ["**elastisk**", "går tilbake til formen", "gummi, fjærstål", "leire"], ["**sprøtt**", "knekker uten å bøye seg", "glass, keramikk", "kobber"]] },
    `Glass er altså hardt *og* sprøtt. Gummi er mykt og elastisk. En egenskap sier ikke noe om de andre.

### Å dra til det ryker

Hvordan vet vi hva stål tåler? Vi drar i det. En **strekkprøve** klemmer fast en stang i begge ender og drar saktere og saktere fra hverandre, mens et instrument måler kraft og lengde.`,
    { f: strekk(), t: "Stål til bygg og vanlig glass i en strekkprøve. Verdiene er typiske." },
    `Først er stålet elastisk: Slipper du, går det tilbake. Så kommer et punkt der det begynner å gi etter. Det blir lengre og lengre, men holder fortsatt. Det er derfor en stålbjelke *varsler*. Den henger før den faller. Glasset gir ikke noe varsel i det hele tatt.

Bygg blir regnet ut slik at de alltid holder seg langt nede på den rette streken til venstre.

### Se inn i materialet

**Metall:** Ionene ligger i lag, og de frie elektronene holder dem sammen i alle retninger. Skyves ett lag, følger limet med. Derfor kan metall bøyes, bankes og dras til tråd. De samme elektronene frakter strøm og varme. Det er grunnen til at en stålbenk kjennes kald: Den leder varmen bort fra hånda di.

**Glass og keramikk:** Atomene er låst til bestemte naboer. Skyves et lag, ryker bindingene. En liten ripe er nok til å starte en sprekk, og en sprekk løper fort.

**Plast** er lange kjeder. I en **termoplast** ligger de løst om hverandre som spagetti og glir når det blir varmt. Den kan smeltes om. I en **herdeplast** er kjedene bundet sammen på tvers til ett stort nett. Den smelter aldri, men forkuller. Epoksy, stikkontakter og vingene på vindturbiner er herdeplast, og det gjør dem vanskelige å gjenvinne.`,
    { f: F.bilde("metallbinding", { navn: true, anim: false }), t: "I et metall beveger noen av elektronene seg fritt mellom ionene, som et lim som flyter." },
    `**Tre** er bunter av lange, hule fibre av cellulose, limt sammen av lignin.`,
    { f: trefiber(), t: "Hva vanlig konstruksjonsvirke tåler av trykk (klasse C24)." },
    `Tenk på en bunt sugerør. Trykker du fra enden, holder den. Trykker du fra siden, klemmes den flat. Derfor står stolper med fibrene loddrett, og derfor blir det merker i bjelken der en tung stolpe står på den.

Tre tar dessuten opp fuktighet fra lufta og sveller, mest på tvers. Et tregulv trenger en fuge langs veggen. Uten den har det ikke noe annet sted å gjøre av seg enn oppover.

### Trykk øverst, strekk nederst

Legg en linjal over to bøker og trykk midt på. Oversiden presses sammen, og undersiden strekkes. Slik er det i alle bjelker. **Betong** tåler mye trykk, men lite strekk. Støper man inn stål nederst, tar stålet det betongen ikke klarer. Det heter **armert betong** og er tegnet først i kapitlet. Ligger jernet på feil side, er det nesten uten verdi. Det har skjedd.`,
    { gjor: "Legg en linjal av tre eller plast mellom to like høye bokstabler, 25 cm fra hverandre. Heng en pose midt på og legg i mynter eller spiker til linjalen bøyer seg 1 cm. Vei posen. Sett så linjalen på *høykant* (la noen støtte den i endene) og gjør det samme. Hvor mye mer tåler den? Stopp før den knekker, og bruk vernebriller hvis du bruker en plastlinjal.", navn: "Den samme linjalen" },
    `Den tåler mye mer på høykant, enda materialet er det samme. Det er fordi det meste av jobben gjøres ytterst, langt fra midten. Dobler du høyden på en bjelke, blir den *åtte* ganger så stiv ($2^3$). Dobler du bredden, blir den bare dobbelt så stiv. Nå vet du hvorfor gulvbjelker alltid står på høykant.

### Regn før du løfter`,
    { regel: "**Tetthet** er masse per volum: $\\rho=\\dfrac{m}{V}$. Da er $m=\\rho\\cdot V$.\n\nNoen tall i kg per m³: gran ca. 450, vann 1000, betong 2400, aluminium 2700, stål 7850." },
    { eks: "Et støpt trappetrinn er 1,2 m langt, 0,35 m dypt og 0,08 m tykt. Kan to personer løfte det?", los: ["Volum: $1{,}2\\cdot0{,}35\\cdot0{,}08=0{,}0336$ m³.", "Masse: $0{,}0336\\cdot2400\\approx81$ kg.", "På to blir det 40 kg hver. Det er langt over de 25 kiloene fra kapittel 2. Bruk kran, løfteklype eller tralle. Regnestykket tok et halvt minutt. En prolaps tar et halvt år."] },
    { eks: "En fasadeplate av aluminium er 6 m lang. Den kan bli −20 °C en vinternatt og 50 °C i sola. Aluminium utvider seg 0,023 mm per meter per grad. Hvor mye plass må det være?", los: ["Forskjell i temperatur: $50-(-20)=70$ grader.", "Utvidelse: $0{,}023\\cdot6\\cdot70\\approx9{,}7$ mm.", "Nesten én centimeter. Derfor er hullene for skruene avlange, og det skal være en fuge mellom platene. Skrur du den fast i begge ender, buler den."] },
    `### Hva koster det naturen?

- **Sement**, limet i betong, står for omtrent 7–8 prosent av verdens CO₂-utslipp. Halvparten eller mer kommer fra selve kjemien: Kalkstein som varmes, gir fra seg CO₂. Da hjelper det ikke nok å bytte til ren energi. I Brevik åpnet det i juni 2025 et anlegg som skal fange omtrent halvparten av utslippet fra sementfabrikken der, rundt 400 000 tonn i året.
- **Aluminium** krever svært mye strøm å lage fra malm. Å smelte om gammelt tar omtrent 5 prosent av energien.
- **Tre** har tatt opp karbon mens det vokste, og holder på det så lenge bygget står. Men skogen må få vokse opp igjen.`,
    { eks: "Nytt aluminium krever omtrent 15 kWh strøm per kilo. Hva spares når 8 kg listverk smeltes om i stedet for å kastes?", los: ["Nytt: $8\\cdot15=120$ kWh.", "Omsmeltet: 5 prosent av det, altså $120\\cdot0{,}05=6$ kWh.", "Spart: $120-6=114$ kWh. Så mye bruker et kjøleskap på et halvt år eller mer."] },
    `Det letteste å glemme er **levetid**. Et materiale med dobbelt så stort utslipp er like godt hvis det varer dobbelt så lenge, og bedre hvis noen slipper å bytte det midt på vinteren.

### Overalt i arbeidslivet

Saksa i salongen er herdet stål, fordi eggen skal holde. Benkene på kjøkken og sykehus er rustfrie og uten fuger, så de kan vaskes rene. Fjøla av tre skåner knivene. Gjerdet på beitet er forsinket. Kablene hos IT er kobber eller glass. Bak hvert valg har noen spurt hva tingen skal tåle.`
  ], oppg: [
    { grad: 1, sp: "Hvilken egenskap er det snakk om?\na) En fjær går tilbake når du slipper.\nb) En flis sprekker når den faller.\nc) En kniv blir ikke ripet av stekepanna.", svar: "a) elastisk\nb) sprø\nc) hard" },
    { grad: 2, sp: "En betongkloss er 0,4 m · 0,4 m · 0,3 m. Hvor mye veier den?", svar: "V = 0,4 · 0,4 · 0,3 = 0,048 m³. m = 2400 · 0,048 ≈ 115 kg." },
    { grad: 3, sp: "Forklar hvorfor kobbertråd kan bøyes mange ganger, mens en glasstang knekker med en gang.", svar: "I kobber holder de frie elektronene ionene sammen i alle retninger. Når lagene glir over hverandre, blir bindingene med. I glass er hvert atom bundet til bestemte naboer. Når bindingene strekkes for langt, ryker de, og sprekken fortsetter." },
    { grad: 4, sp: "En hylle på 1,2 m skal bære permer. Du har to like planker på 20 mm · 100 mm. Tegn eller beskriv den stiveste måten å bruke dem på, og begrunn med regelen om høyde og bredde.", svar: "Hylla må ha en flate å stå på, så én planke ligger flatt. Den andre settes på høykant under langs forkanten, som en list. En planke på høykant er 100 mm høy i stedet for 20, altså 5 ganger så høy. Stivheten vokser med høyden i tredje: 5³ = 125. Bredden er bare en femdel, så den blir 125 : 5 = 25 ganger så stiv som den samme planken lagt flatt.\nEt svar som sier at de bør limes eller skrus sammen, er enda bedre, for da arbeider de som én bjelke." },
    { grad: 5, sp: "En kommune skal bytte benkene i en park. Valget står mellom gran (må males hvert tredje år), resirkulert plast og forsinket stål. Lag en tabell med tre krav du mener er viktige, vurder de tre materialene, og gi en anbefaling med minst ett forbehold.", svar: "Eksempel:\nKrav 1, tåler vær og hærverk: Stål best, plast bra, gran svakest.\nKrav 2, utslipp: Gran lavest når den lages. Stål høyest, men varer lengst og kan smeltes om.\nKrav 3, godt å sitte på: Gran varmest. Stål er iskaldt i mars, for det leder varmen bort fra kroppen.\nAnbefaling: understell av forsinket stål og sitteflate av gran. Da er delen som slites, billig og lett å bytte, og understellet står i flere tiår.\nForbehold: Det forutsetter at noen faktisk maler. Uten penger til vedlikehold er plast tryggere." }
  ] },

  { navn: "Overflaten tar støyten", ferd: ["nfy-overflate"], antall: [1, 1, 2, 1, 0], inn: [
    `Nesten alt ødelegges fra utsiden. Regn, sol, salt, sopp og skosåler gnager på overflaten. Holder den, holder resten. En god behandling kan gi en bygning eller en maskin flere tiår til, og det er bærekraft i praksis.

### Rust`,
    { f: F.bilde("rust", { navn: ["begge", "kokt", "tort"], anim: false }), t: "Tre spikere etter noen dager. Vannet i det midterste glasset er kokt og har olje på toppen, så lufta ikke slipper ned." },
    `Forsøket viser det: Uten vann skjer det ingenting. Uten oksygen skjer det ingenting. **Rust** trenger begge deler. Det som foregår, er at jernatomer gir fra seg elektroner til oksygen. Vannet frakter ioner mellom stedene der det skjer. Salt i vannet gjør at strømmen går lettere, og derfor ruster en bil langs kysten fortere enn en i innlandet.

Verst er det at rust er *porøs*. Den tar mer plass enn jernet den kom fra, sprekker opp og slipper inn mer vann. Aluminium korroderer også, men laget av oksid er tynt, tett og sitter fast. Det er sin egen maling.

### Tre måter å stoppe det på`,
    { f: F.bilde("korrosjonsvern", { navn: true, anim: false }), t: "Maling stenger ute. Sink ofrer seg." },
    `**Sperre:** Maling, lakk, olje og plast holder vann og luft ute. Det virker til den første ripa. Da begynner rusten i ripa og kryper inn under kanten.

**Sink:** På forsinket stål skjer det noe annet. Sink gir lettere fra seg elektroner enn jern. Kommer det en ripe, er det sinken rundt som blir spist, og jernet i ripa får være i fred.

**Offeranode:** Samme idé, men sinken er en klump som skrus på. Se etter dem under en båt eller i en varmtvannsbereder. Når klumpen nesten er borte, har den gjort jobben, og må byttes.

**Rustfritt stål** har krom i seg som lager et tynt, tett oksidlag av seg selv. Men salt og klor kan slå hull på det. Står det saltvann i kjelen over natta, får den små groper. Det er grunnen til at kjøkkenet skyller med en gang.`,
    { tenk: "Ytterkledningen på låven er festet med gamle, ubehandlede spikere. Rundt hvert spikerhode går det en svart stripe nedover. Hva har skjedd, og hva bør Tiril bruke når hun fester nye bord?", svar: "Spikeren har rustet, og regnvannet har vasket rust og jernioner nedover. Stoffer i treverket reagerer med jernet og blir svarte. Hun bør bruke varmforsinkede eller rustfrie skruer eller spiker. De koster noen kroner mer og varer mange ganger så lenge." },
    `### Tre skal kunne tørke

Tre råtner når sopp får vann og tid. Er treet tørt nok (under omtrent 20 prosent fuktighet), klarer ikke soppen seg. Derfor er **konstruksjonen** viktigere enn malingen: takutstikk, avstand til bakken og luft bak kledningen. Stavkirkene har stått i åtte hundre år på det, og på tjære.

Behandlingen hjelper til:

- **Olje** fyller fibrene. Lett å fornye, må gjøres ofte.
- **Beis** trekker delvis inn.
- **Maling** legger seg utenpå, stopper UV-lyset og holder lenge.

Sola er en undervurdert fiende. UV-lys bryter ned ligninet, limet i treet. Da blir overflaten grå og lodden.`,
    { eks: "Sanna undersøker tre like klosser av furu. Hun veier dem, legger dem i vann et døgn, tørker av og veier igjen. Ubehandlet: 62,0 g og 74,4 g. Oljet: 61,5 g og 67,7 g. Malt: 63,0 g og 65,5 g. Hva finner hun?", los: ["Klossene er ikke helt like tunge, så hun regner i prosent.", "Ubehandlet: $\\dfrac{74{,}4-62{,}0}{62{,}0}=\\dfrac{12{,}4}{62{,}0}=0{,}20=20\\,\\%$.", "Oljet: $\\dfrac{6{,}2}{61{,}5}\\approx10\\,\\%$. Malt: $\\dfrac{2{,}5}{63{,}0}\\approx4\\,\\%$.", "Malingen slipper inn minst vann på ett døgn. Men hun har ikke undersøkt hva som skjer når malingen sprekker etter fem år. Det skriver hun i konklusjonen."] },
    `### Når overflaten er farlig

Her går det galt oftere enn man tror, og sjelden med det samme.`,
    { tab: [["Hva", "Hva skjer", "Gjør slik"], ["løsemidler", "påvirker hjernen, svimmel, kan ta fyr", "vannbasert når du kan, god lufting"], ["epoksy", "allergi som aldri går over", "riktige hansker, ikke en dråpe på huden"], ["isocyanater (skum, lakk)", "varig astma", "bare med opplæring"], ["slipestøv, kvarts fra stein", "skader lungene over år", "avsug, vann på bladet, maske"], ["gammelt bygg", "asbest, bly, PCB", "stopp og spør før du river"]] },
    `Legg merke til hvor mange som *samler seg opp*. Den som sliper betong uten avsug, kjenner ingenting den dagen. Lungene kjenner det om femten år.

**Asbest** er det bare bedrifter med tillatelse fra Arbeidstilsynet som får fjerne. Finner du gamle, grå plater, rørisolasjon eller vinylfliser fra før midten av 1980-tallet, stopper du arbeidet.

**Impregnert tre** er behandlet med midler som dreper sopp. I dag er det mest kobber. Fram til 2002 ble det brukt arsen og krom, og sviller og stolper er satt inn med kreosot. Gammelt impregnert tre er farlig avfall. Fordi det er vanskelig å se forskjell, leveres alt for seg på gjenvinningsstasjonen. Det skal **aldri brennes**, for giften blir igjen i røyken og asken. Fra 16. desember 2027 blir det også forbudt å selge eller gi bort kreosotbehandlet tre. De gamle jernbanesvillene i hagen er på vei ut.

### Fillen som tenner seg selv

Dette bør du huske resten av livet. Filler med **linolje** kan ta fyr helt av seg selv, uten gnist, noen timer etter at du har gått hjem.`,
    { f: fille(), t: "Samme fille, samme olje." },
    `Linolje tørker ikke som vann. Den *reagerer* med oksygen i lufta og blir hard. Reaksjonen gir varme. Er fillen hengt opp, forsvinner varmen. Er den krøllet sammen i en søppelkasse, blir varmen inne. Høyere temperatur gjør at reaksjonen går fortere, som gir mer varme, som gjør at den går enda fortere. Etter noen timer ryker det.

Legg fillene i vann i en metallboks med tett lokk, og lever dem som farlig avfall. Henger du dem til tørk, må det være ute, enkeltvis og langt fra alt som kan brenne.`,
    { eks: "Et golv på 40 m² skal ha to strøk olje. Boksen sier at 1 liter dekker 8 m². Hvor mye trengs, og hvorfor ikke bare kjøpe litt ekstra?", los: ["Areal til sammen: $40\\cdot2=80$ m².", "Mengde: $80:8=10$ liter.", "Rester av olje og maling er farlig avfall. Den billigste og reneste literen er den du ikke kjøpte. Regn, og rund opp til nærmeste spann."] },
    { eks: "Et rekkverk av stål kan males for 12 000 kr og må males på nytt hvert sjette år. Eller det kan varmforsinkes for 30 000 kr og stå i 40 år. Hva koster de per år?", los: ["Maling: $12\\,000:6=2000$ kr per år.", "Forsinking: $30\\,000:40=750$ kr per år.", "Forsinking er dyrest å kjøpe og billigst å eie. I tillegg slipper man sliping, stillas og malingsrester seks ganger. Står rekkverket på et hus som skal rives om fem år, blir svaret et annet. *(Prisene er laget for boka.)*"] },
    { snakk: "Den gamle røde malingen på låven flasser. Skal de skrape og male på nytt før festivalen, eller la den stå? Hva må de vite om malingen først? Hva ville Gudrun, rektor og en som er allergisk mot arbeid i november, hver ha sagt?" }
  ], oppg: [
    { grad: 1, sp: "Hvilke to stoffer trengs for at jern skal ruste?", svar: "Vann og oksygen." },
    { grad: 2, sp: "En vegg på 54 m² skal males to strøk. Dekkevnen er 9 m² per liter. Hvor mye maling trengs?", svar: "54 · 2 = 108 m². 108 : 9 = 12 liter." },
    { grad: 3, sp: "Hvorfor kan en oljet fille ta fyr av seg selv når den er krøllet sammen, men ikke når den henger utbrettet?", svar: "Oljen reagerer med oksygen og gir varme. I en krøllet fille slipper ikke varmen ut. Temperaturen stiger, reaksjonen går fortere, og det blir enda varmere til den tenner. Henger fillen fritt, tar lufta med seg varmen." },
    { grad: 4, sp: "En lærling finner en stabel grønne bord bak et uthus og vil bruke dem i bålpanna. Skriv hva du ville sagt, og hva som bør gjøres med bordene.", svar: "Grønnfargen tyder på impregnering. Eldre bord kan inneholde arsen, og røyk og aske fra dem er svært giftig. De skal ikke brennes, heller ikke i ovn. Lever dem for seg på gjenvinningsstasjonen, og ikke bland dem med vanlig trevirke. Bruk hansker, og støvmaske hvis de må sages. Er bordene hele og nyere, kan de brukes ute igjen." },
    { grad: 5, sp: "Planlegg en undersøkelse som skal vise hvilken av tre behandlinger som beskytter stål best mot rust i saltluft. Ta med hypotese, variabler, kontroll, hvordan du måler rust, og hvordan du ville gjøre det tryggere eller raskere.", svar: "Et godt svar har\n1. en hypotese med begrunnelse, for eksempel: Forsinket stål ruster minst når det er ripet, fordi sinken gir fra seg elektroner først,\n2. like plater, der bare behandlingen varierer,\n3. en ubehandlet plate som kontroll,\n4. en lik ripe i alle, for det er der forskjellen kommer,\n5. samme saltvann, temperatur og tid,\n6. en måling: andelen av flaten med rust talt på et rutenett, eller massen før og etter,\n7. minst tre plater av hvert slag,\n8. en vurdering: Tre uker i saltspray er ikke det samme som tretti år ved kysten." }
  ] },

  { navn: "Test deg selv", km: "KM13897", inn: [
    `### Høyet til Gudrun

Tilbake til gulvet. Tjue tonn høy er mye. Men tallet som teller, er ikke hvor mye som ligger der til sammen. Det er hvor mye som ligger på hver kvadratmeter.`,
    { eks: "Hva veide høyet per kvadratmeter, og hva veier et publikum som står tett, fire personer per kvadratmeter?", los: ["Høyet: $20\\,000$ kg fordelt på 300 m² er $20\\,000:300\\approx67$ kg per m².", "Publikum: $4\\cdot75=300$ kg per m².", "Et tett publikum er mer enn fire ganger så tungt som en låve full av høy.", "Høy hopper heller ikke i takt."], navn: "Tungt til sammen, eller tungt per rute" },
    `Det siste er ingen spøk. Når mange lander samtidig, blir kraften i øyeblikket større enn vekta deres. Derfor regner byggingeniører med en høy verdi der folk kan stå tett. Her bruker de 5 kN per kvadratmeter, som er 5000 newton, eller vekta av rundt 500 kg.

En byggingeniør har vært i låven og regnet. To bjelker var råtne i enden og er byttet, og fire nye stolper er satt under scenen. Med det tåler gulvet 5 kN per kvadratmeter.

### Stauren til Wiktoria`,
    { eks: "Hvor mange personer på 75 kg tåler gulvet når publikum har 210 m²?", los: ["Til sammen: $5000\\cdot210=1\\,050\\,000$ N.", "Én person: $75\\cdot9{,}81\\approx736$ N.", "Antall: $1\\,050\\,000:736\\approx1427$. Hun runder ned til 1400."], navn: "Tallet på døra: gulvet" },
    { f: staurer(4), t: "Wiktoria måtte skjøte stauren." },
    `1400 er høyest av alle så langt. Betyr det at arbeidet med gulvet var bortkastet? Se hvor mange det blir på hver kvadratmeter.`,
    { f: trengsel(), t: "Én kvadratmeter sett ovenfra." },
    `Så tett står folk bare når noe har gått galt. Lenge før gulvet gir etter, blir trengselen selv farlig: Ved fem–seks personer per kvadratmeter klarer man ikke lenger å bestemme hvor man går, og pusten blir tung.

Gulvet er altså ikke det som setter grensen. Det var det *før* bjelkene ble byttet. Nå er det tatt av lista, og Wiktoria kan bruke tida på noe annet. Å vite hva som **ikke** er problemet, er halve jobben med å finne det som er det.

### Slik fant Tiril råten

Sylen fant to dårlige bjelkeender. Men hvorfor akkurat de to, av tjueåtte? Tiril tok med en fuktmåler. Den har to nåler som stikkes inn i treet, og måler hvor godt treet leder strøm. Tørt tre leder nesten ikke. Vått tre leder mye bedre. Altså er det en sensor, slik du møtte dem i kapittel 3.

De friske bjelkene viste 14–16 prosent. De to dårlige viste 29. Over dem fant hun en takrenne som hadde lekket i flere år.

Hadde de bare byttet bjelkene, ville de nye råtnet også. Takrenna kostet 340 kroner. *Finn årsaken før du bytter delen* er en regel som gjelder for biler, kroppen og datamaskiner like mye som for låver.

I rapporten skrev hun tre linjer: hva hun fant, hvordan hun målte, og hva som må sjekkes igjen til våren. Den som overtar etter henne, slipper å begynne med hodelykt og syl.

### Et valg fra start til slutt

Hodan trenger en benkeplate til utdelingen av suppe: 3 meter, lånt inn i låven, våt hele kvelden. Forslagene er en furuplank, en plate i rustfritt stål og en laminert sponplate.`,
    { eks: "Hvilken bør hun velge?", navn: "Mønstersvar: materialvalg", los: ["**Hva skal den tåle?** Varme kjeler, vann, såpe og å bli vasket ren. Den må ikke suge til seg matrester. Hygiene veier tyngst.", "**Furu:** Suger vann, får sprekker der bakterier trives. Kan oljes, men ikke på en kveld. Nei.", "**Laminat:** Tett oppå, men sponplaten sveller hvis vann kommer inn i kanten. Går hvis kantene er hele.", "**Rustfritt stål:** Tett, tåler varme og vask. Tungt i kroner og i utslipp når det lages, men skolekjøkkenet har to stående på lager.", "**Valg:** Stål. Det nest beste materialet hadde vunnet hvis vi måtte kjøpt nytt til én kveld. Men det som finnes, er bedre enn det som må lages."] },
    `### Blandede oppgaver`,
    { regel: "- Skal noe bære? Finn trykk og strekk, og hvor høyt det er.\n- Skal noe løftes eller fraktes? Regn ut volum og masse.\n- Står det ute? Tenk vann, oksygen, salt, sopp og sol.\n- Skal det rives eller kastes? Tenk alder og farlig avfall.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva skal du gjøre med filler med linolje?\na) kaste dem i papiravfallet\nb) legge dem i en krøllet haug til i morgen\nc) legge dem i vann i en metallboks med lokk\nd) brette dem pent i skuffen", svar: "c) legge dem i vann i en metallboks med lokk" },
    { grad: 2, sp: "En pall med 40 sekker à 25 kg står på 1,2 m · 0,8 m. Hvor mye veier det per kvadratmeter?", svar: "Masse: 40 · 25 = 1000 kg. Areal: 1,2 · 0,8 = 0,96 m². 1000 : 0,96 ≈ 1040 kg per m². Det er mer enn tre ganger så mye som et tett publikum. Spør før du setter den på et gammelt gulv." },
    { grad: 3, sp: "En bru av stål er 80 m lang. Stål utvider seg 0,012 mm per meter per grad. Hvor stor er forskjellen i lengde mellom −25 °C og 30 °C?", svar: "Forskjell: 55 grader. 0,012 · 80 · 55 = 52,8 mm, altså over fem centimeter. Derfor har bruer fuger i enden." },
    { grad: 3, sp: "Hvorfor beskytter sink stålet også når det har fått en ripe, mens maling ikke gjør det?", svar: "Maling er bare en sperre. I ripa kommer vann og oksygen til. Sink gir lettere fra seg elektroner enn jern, så det er sinken rundt ripa som reagerer i stedet for jernet." },
    { grad: 4, sp: "Et verksted vurderer å bytte epoksymaling på gulvet med slipt betong uten maling. Hva bør de undersøke om helse, holdbarhet og miljø før de bestemmer seg?", svar: "Helse: Epoksy kan gi varig allergi hos dem som legger den. Sliping av betong gir kvartsstøv, så det må gjøres med avsug og vann. Begge deler er best når verkstedet er stengt.\nHoldbarhet: Bar betong suger olje, som gir flekker og glatte partier. Den kan behandles med et middel som herder overflaten.\nMiljø: Sliping krever ingen ny maling hvert femte år. Epoksy er en herdeplast og kan ikke gjenvinnes.\nDe bør lese databladene, spørre noen som har hatt et slikt gulv i flere år, og prøve et lite område." },
    { grad: 5, sp: "Velg en gjenstand fra faget ditt som består av minst tre materialer. Forklar hvorfor hvert av dem er valgt, hva som svikter først, og hvordan du ville endret den for at den skulle vare lenger eller være lettere å reparere.", svar: "Eksempel (hårføner): Skallet er termoplast, fordi den er lett, isolerer mot strøm og kan støpes. Varmetråden er en legering som tåler glødende varme uten å oksidere bort. Kontakter og ledninger er kobber, fordi det leder godt.\nDet som svikter først, er gjerne ledningen der den bøyes inn i håndtaket.\nForbedring: en ledning som kan skrus av og byttes, og skruer i stedet for klips i skallet. Selve byttet av strømførende deler må gjøres av noen med riktig kompetanse.\nEt godt svar knytter hver egenskap til en grunn, og peker på *ett* svakt punkt." }
  ] }
  ],
  sam: [
    "Styrke, hardhet, elastisk og sprøtt er fire forskjellige ting. Glass er hardt og sprøtt.",
    "Metaller kan bøyes fordi de frie elektronene holder ionene sammen i alle retninger. Tre er sterkest langs fibrene.",
    "En bjelke får trykk øverst og strekk nederst. I betong tar stålet strekket. Høyde betyr mye mer enn bredde.",
    "Masse er tetthet ganger volum. Regn før du løfter.",
    "Rust trenger vann og oksygen. Maling er en sperre, sink ofrer seg, og rustfritt stål lager sitt eget lag.",
    "Oljefiller kan tenne seg selv. Impregnert tre skal aldri brennes. Gamle bygg kan ha asbest."
  ],
  samf: korttre()
}
]];
}
