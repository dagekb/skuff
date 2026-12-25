/* Biologi 1, kapittel 8: Sykdom og forsvar.
   Ekte: flokkimmunitetsterskelen 1 - 1/R0 (regnet ut med skript: R0 1,3 -> 23 %, 2 -> 50 %, 5 -> 80 %, 7 -> 86 %, 12 -> 92 %, 18 -> 94 %; sesonginfluensa oppgis oftest med R0 1,3-2),
   vCJS: 178 dodsfall i Storbritannia, forste 1995 og siste 2016 (NCJDRSU, feb. 2025), aldri påvist i Norge; sporadisk CJS 0,5-2 per million per år, 4-11 meldt i Norge årlig (FHI),
   skrantesjuke er ikke dokumentert overført til menneske, og VKM har vurdert risikoen som svært lav (2017 og senere),
   barnevaksinasjonsprogrammet verner mot 12 sykdommer (FHI 2026), NORM/NORM-VET 2025 og WHO. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser } = BOKER["biologi-1"].v;
const flokkfig = () => { const b = 640, rute = (x0, t, imm, fro0) => { let u = TX(x0 + 140, 30, t, { s: 18 }), fro = fro0;
    const rnd = () => (fro = (fro * 1103515245 + 12345) % 2147483648) / 2147483648;
    const nr = [...Array(40).keys()]; for (let i = 39; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [nr[i], nr[j]] = [nr[j], nr[i]]; }
    const er = new Set(nr.slice(0, imm)), syk = [];
    for (let i = 0; i < 40; i++) { const kx = x0 + 38 + (i % 8) * 36, ky = 54 + Math.floor(i / 8) * 34, im = er.has(i);
      u += C(kx, ky, 11, im ? "#cfe3c3" : "#ffffff", 2, im ? "#5f8f34" : "#8a93a3"); if (!im) syk.push([kx, ky]); }
    return { u, syk }; };
  const a = rute(10, "16 av 40 immune (40 %)", 16, 11), c = rute(330, "38 av 40 immune (95 %)", 38, 5);
  let u = a.u + c.u;
  u += a.syk.slice(0, 12).map(([x, y]) => C(x, y, 5, "#d1603a", 0)).join("") + (c.syk[0] ? C(c.syk[0][0], c.syk[0][1], 5, "#d1603a", 0) : "");
  u += TX(160, 250, "smitten finner nye verter", { s: 17 }) + TX(480, 250, "smitten stopper opp", { s: 17 });
  return fig(b, 266, u, "To grupper på 40 personer: i den ene er under halvparten immune og mange blir smittet, i den andre er nesten alle immune og smitten stopper", 620); };
const rkurve = () => diagram({ x: [0, 6, 1], y: [0, 70, 10], xn: "smitterunde", yn: "nye smittede", b: 540, h: 300, L: 56,
  serier: [{ p: Array.from({ length: 7 }, (_, i) => [i, Math.pow(2, i)]), f: ROD, navn: "R = 2", sted: [4.1, 32], a: "end" },
           { p: Array.from({ length: 7 }, (_, i) => [i, Math.pow(1.2, i)]), f: BLA, navn: "R = 1,2", sted: [5.3, 11], a: "end" },
           { p: Array.from({ length: 7 }, (_, i) => [i, Math.pow(0.7, i)]), f: GRONN, navn: "R = 0,7", sted: [5.3, 3], a: "end" }],
  alt: "Tre kurver over seks smitterunder: R lik 2 vokser bratt, R lik 1,2 vokser svakt, og R lik 0,7 synker mot null" });
const smittestoffer = () => { const b = 640, kort = (x, navn, mal, f, punkt) => R(x, 36, 196, 196, f, 10, 2) + TX(x + 98, 62, navn, { s: 19 }) + mal + punkt.map((t, i) => TX(x + 14, 152 + i * 26, t, { s: 16, a: "start" })).join("");
  const virus = C(108, 104, 22, "#dbe8f5", 2.4, BLA) + Array.from({ length: 10 }, (_, i) => { const v = i / 10 * 2 * Math.PI; return strek(`M${(108 + 22 * Math.cos(v)).toFixed(1)} ${(104 + 22 * Math.sin(v)).toFixed(1)}l${(7 * Math.cos(v)).toFixed(1)} ${(7 * Math.sin(v)).toFixed(1)}`, BLA, 2.4); }).join("");
  const bakt = R(298, 88, 76, 34, "#dcead4", 17, 2.4) + C(336, 105, 7, "#7fb449", 0) + strek("M374 105q16 -10 26 2", "#5f8f34", 2.4);
  const prion = spiralfig(560, 104);
  return fig(b, 250, kort(10, "virus", virus, "#f5f8fb", ["arvestoff: ja", "celle: nei", "formerer seg i celler"])
    + kort(226, "bakterie", bakt, "#f6faf3", ["arvestoff: ja", "celle: ja", "deler seg selv"])
    + kort(442, "prion", prion, "#fdf5ef", ["arvestoff: nei", "celle: nei", "brettes feil"]),
    "Tre kort som sammenligner virus, bakterie og prion", 620); };
const spiralfig = (x, y) => { let d = ""; for (let i = 0; i <= 40; i++) { const t = i / 40, vx = x - 26 + t * 52, vy = y + Math.sin(t * 9) * 16; d += (i ? "L" : "M") + vx.toFixed(1) + " " + vy.toFixed(1); } return strek(d, "#c97b3f", 3.4); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 8 SYKDOM OG FORSVAR ==================== */
{ navn: "Sykdom og forsvar", f: smittestoffer(),
  laer: ["forklare hvordan virus formerer seg, og hvorfor de endrer seg", "gjøre rede for hvordan bakterier vokser og gjør skade", "forklare det medfødte og det ervervede immunforsvaret", "regne ut og drøfte flokkimmunitet", "drøfte bruk av antibiotika og hvordan resistens oppstår"],
  inn: [
    `Et smittestoff er noe som kommer inn i en vert, lager flere av seg selv og kommer seg videre. Det er hele definisjonen.

Mellom virus, bakterier og prioner er forskjellene store nok til at de må behandles hver for seg. Bakterier er celler og kan drepes med stoffer som angriper bakterieceller. Virus er ikke celler og må bekjempes på andre måter. Prioner er bare proteiner, og de verken lever eller dør.

Hele dette kapitlet handler om hvordan smitte sprer seg og nedkjempes. Underveis blir det tydeligere hvorfor sykdommen i Nordfjella var et så ubehagelig funn: Den tilhører den ene gruppen vi har minst å stille opp med mot.`
  ],
  del: [
  { navn: "Virus", ferd: ["bi1-virus"], km: "KM6297", antall: [2, 1, 1, 1, 1], inn: [
    `Et virus er arvestoff i en proteinkappe. Det har ingen ribosomer, ikke noe stoffskifte og ingen egen evne til å lage noe.`,
    { f: F.bilde("virus", { navn: true }), t: "Arvestoff inne i et kapsid. Noen virus har i tillegg en hinne av fett fra verten." },
    `### Levende eller ikke?

Virus har arvestoff, de utvikler seg ved mutasjon og seleksjon, og de er tilpasset vertene sine. Men de kan ikke skaffe seg energi selv, og de kan ikke formere seg uten en celle.

De fleste biologer regner dem derfor ikke som levende. Det viktige er ikke hva man kaller dem, men hvordan de virker: De er parasitter inne i celler.`,
    { tab: [["", "Virus", "Bakterie"], ["celle", "nei", "ja"], ["ribosomer", "nei", "ja"], ["størrelse", "20–300 nm", "1–5 µm"], ["antibiotika", "virker ikke", "virker ofte"]] },
    `### Hvordan et virus lager kopier`,
    { f: F.bilde("virusformering", { navn: true }), t: "Feste, inngang, kopiering, sammensetting, utslipp." },
    `1. **Feste.** Et overflateprotein på viruset passer til en reseptor på cellen.
2. **Inngang.** Hele viruset tas inn, eller arvestoffet føres inn.
3. **Kopiering.** Cellens ribosomer og enzymer lager virusproteiner og nytt arvestoff.
4. **Sammensetting.**
5. **Utslipp.** Cellen sprekker, eller virusene knopper seg ut.

Én infisert celle kan gi hundrevis av nye virus.

### Hvorfor viruset finner akkurat de cellene

Reseptoren avgjør alt. Influensaviruset fester seg til bestemte sukkergrupper på celler i luftveiene, og det er derfor du får symptomer der. HIV fester seg til CD4 på T-hjelpeceller, og det er derfor immunforsvaret svekkes.

Reseptoren avgjør også hvilke arter et virus kan smitte. Når et virus hopper til en ny art, er det som regel fordi reseptoren der ligner nok.

Dette er den samme logikken som i kapittel 3: et molekyl som passer til et annet.

### Retrovirus og latens

**HIV** er et retrovirus. Det har RNA og enzymet **revers transkriptase**, som skriver RNA om til DNA. DNA-et bygges inn i cellens eget arvestoff, og der blir det.

Noen virus kan ligge **latent**, altså sovende, i årevis. Vannkoppviruset kan våkne senere som helvetesild.

### Hvorfor influensavaksinen må fornyes

RNA-virus kopierer arvestoffet uten god korrekturlesing, og de gjør mange feil. Influensaviruset endrer overflateproteinene litt hvert år, slik at gammel immunitet passer dårligere. Det kalles antigendrift.

Av og til skjer noe større: To influensavirus infiserer samme dyr og bytter arvestoffbiter. Da kan det oppstå et virus nesten ingen har møtt før, og det er slik en pandemi kan starte.

### Hvor viruset kom fra

De fleste nye virussykdommer hos mennesker kommer fra dyr. Det kalles **zoonoser**.

Et virus som er godt tilpasset én vert, formerer seg godt der, og varianter som i tillegg passer til en annen art, oppstår sjelden. Men når mennesker og dyr kommer tett på hverandre, og når viruset muterer ofte, kan et overflateprotein tilfeldigvis passe godt nok til en reseptor hos den nye arten.

Da er det to hindre igjen. Viruset må klare å formere seg i den nye verten, og det må klare å komme videre til neste individ. Mange smitteoverføringer stopper på det siste punktet: Én person blir syk, og der stopper det.

Det er derfor overvåking av sykdom hos dyr er en del av helseberedskapen, og ikke bare et landbruksspørsmål.

### R-tallet

**R** er hvor mange én smittet person i gjennomsnitt smitter videre.`,
    { f: rkurve(), t: "Seks smitterunder med tre ulike R. Litt over eller litt under 1 gir helt ulik utvikling." },
    `Er R over 1, vokser utbruddet. Er R under 1, dør det ut. Det er ikke mer komplisert, og det er derfor alle tiltak i et utbrudd handler om det samme: å få R under 1.

Legg merke til formen på kurvene. Med R = 2 er det 1 smittet i runde 0 og 64 i runde 6. Veksten er eksponentiell, og eksponentiell vekst ser lenge ut som ingenting.`,
    { feil: "Antibiotika hjelper mot influensa og forkjølelse.", rett: "Antibiotika virker på bakterier. Virus har verken cellevegg eller egne ribosomer, så det er ingenting for antibiotika å angripe. Mot noen virussykdommer finnes antivirale legemidler, som virker på en helt annen måte." },
    { eks: "Et virus har R = 1,3. Hvor mange smittede er det etter 10 runder, og hva skjer hvis tiltak får R ned til 0,8?", navn: "Å regne på et utbrudd", los: ["**Modellen:** antall etter $n$ runder er $R^n$, med én smittet i starten.", "**Med R = 1,3:** $1{,}3^{10} = 13{,}8$. Altså omkring 14 nye smittede i den tiende runden.", "**Etter 20 runder:** $1{,}3^{20} = 190$. Veksten tar seg kraftig opp etter hvert.", "**Med R = 0,8:** $0{,}8^{10} = 0{,}107$. Utbruddet er nesten borte.", "**Poenget:** Forskjellen mellom 1,3 og 0,8 er ikke stor i seg selv, men over mange runder blir resultatet helt forskjellig.", "**Forbehold:** Dette er en forenklet modell. Den forutsetter at alle smitter like mye, og at ingen blir immune underveis."] }
  ], oppg: [
    { grad: 1, sp: "Hvilke to deler har alle virus, og hva mangler de som bakterier har?", svar: "Alle virus har arvestoff (DNA eller RNA) og en proteinkappe (kapsid). De mangler celle, ribosomer og eget stoffskifte." },
    { grad: 2, sp: "Sett virusformeringen i riktig rekkefølge: sammensetting, feste til reseptor, utslipp, kopiering, inngang i cellen.", svar: "Feste til reseptor, inngang i cellen, kopiering, sammensetting, utslipp." },
    { grad: 3, sp: "Forklar hvorfor influensavaksinen må fornyes hvert år, mens meslingvaksinen varer i mange år.", svar: "Influensaviruset er et RNA-virus som kopierer arvestoffet med mange feil. Overflateproteinene endrer seg litt hvert år, og antistoffene fra i fjor passer da dårligere. Vaksinen må oppdateres til de variantene som er i omløp.\nMeslingviruset endrer overflaten sin svært lite. Antistoffene og hukommelsescellene som dannes, passer derfor like godt mange år senere." },
    { grad: 4, sp: "Et virus har R = 1,1. En kommune innfører tiltak som senker R til 0,9. Forklar hvorfor denne lille endringen har stor betydning, og hva som kan gjøre at utbruddet likevel ikke stopper.", svar: "Med R over 1 vokser utbruddet i hver runde, og veksten er eksponentiell. Med R under 1 blir hver runde mindre enn den forrige, og utbruddet dør ut av seg selv. Grensen ved 1 er altså et vippepunkt, ikke en jevn skala.\nMed R = 1,1 er det etter 20 runder omkring 6,7 ganger så mange som i starten. Med R = 0,9 er det 0,12 ganger, altså nesten ingen.\nDet som likevel kan hindre at utbruddet stopper: R er et gjennomsnitt. Noen smitter mange flere enn andre, og i grupper med tett kontakt kan R lokalt være høyt selv om snittet er lavt. Dessuten kan tiltak virke en stund og så bli fulgt dårligere, og smitte kan komme inn på nytt utenfra." },
    { grad: 5, sp: "Hvorfor er det vanskeligere å lage legemidler mot virus enn mot bakterier? Forklar med utgangspunkt i hvordan de to formerer seg.", svar: "Bakterier er celler med egne strukturer vi ikke har: cellevegg av peptidoglykan, egne ribosomer, egne enzymer for DNA-kopiering. Et legemiddel kan angripe disse og skade bakterien uten å skade oss særlig.\nVirus bruker cellens eget maskineri. Ribosomene, aminosyrene og mye av enzymapparatet er vårt. Et stoff som stopper kopieringen av viruset, risikerer derfor å stoppe cellens egen virksomhet.\nDe antivirale midlene som finnes, retter seg mot de få trinnene som er virusets egne: festingen til reseptoren, revers transkriptase hos retrovirus, eller virusets egne enzymer, for eksempel proteasen som klipper lange proteinkjeder til ferdige virusdeler. De må i tillegg gis tidlig, før viruset har rukket å formere seg mye.\nDet er også grunnen til at forebygging med vaksine ofte er mer effektivt mot virussykdommer enn behandling." }
  ] },

  { navn: "Bakterier og andre mikrober", ferd: ["bi1-bakterier"], antall: [2, 1, 1, 1, 1], inn: [
    `De fleste bakterier er ufarlige eller nyttige. En voksen person har flere bakterieceller på og i seg enn man kan telle, og de aller fleste gjør enten ingenting eller noe nyttig.`,
    { f: F.bilde("bakterie", { navn: true }), t: "En bakteriecelle: DNA uten kjerne, cellevegg, og ofte plasmider." },
    `### Bygningen

Bakterier er **prokaryote**: De har ikke cellekjerne. DNA-et ligger som en ring i cytoplasmaet. Mange har i tillegg **plasmider**, små DNA-ringer med ekstra gener. Celleveggen er av **peptidoglykan**, et stoff vi ikke har.

Nettopp fordi vi ikke har peptidoglykan, kan penicillin angripe det uten å skade oss. Det kommer vi tilbake til.

### To grupper`,
    { tab: [["", "Gram-positiv", "Gram-negativ"], ["cellevegg", "tykk", "tynn"], ["ytre membran", "nei", "ja"], ["farge", "lilla", "rosa"], ["eksempel", "streptokokker", "E. coli"]] },
    `Gramfargingen er over hundre år gammel og brukes fortsatt, fordi den sier noe om hvilke antibiotika som kan virke. Den ytre membranen hos gram-negative bakterier holder mange stoffer ute.

### Vekst`,
    { sim: "bakterievekst", o: {}, tid: 0, t: "Bakterievekst med ulik temperatur. Still på temperaturen og se hvor fort tallet dobler seg. Tallene er en modell." },
    `Bakterier deler seg i to. Under gode forhold kan *E. coli* gjøre det på omkring 20 minutter.

Etter 10 delinger er én blitt til 1024. Etter 20 delinger er den blitt til over en million. Det er den samme eksponentielle veksten som i R-tallet, og den er like lett å undervurdere.

Veksten går i fire faser: **lag** (tilpasning), **log** (jevn dobling), **stasjonær** (mat og plass tar slutt) og **død**.

Dette er grunnen til at kjøleskap virker: Kulde forlenger doblingstiden kraftig. Og det er grunnen til at rester må kjøles raskt ned, ikke stå og bli langsomt kalde.

### Hvordan de gjør skade

Noen bakterier **invaderer** vev direkte. Andre lager **giftstoffer**, toksiner. Botulinumtoksin er blant de kraftigste giftstoffene som finnes.

Forskjellen har praktisk betydning: Oppvarming dreper bakteriene, men den ødelegger ikke alltid giftstoffene de allerede har laget. Derfor hjelper det ikke alltid å varme opp mat som har stått for lenge.

Noen bakterier danner **sporer** som tåler koking lenge, og som spirer igjen når forholdene blir gode.

### Andre mikrober`,
    { tab: [["Mikrobe", "Celle", "Eksempel"], ["virus", "ingen", "influensa"], ["bakterie", "prokaryot", "salmonella"], ["sopp", "eukaryot", "fotsopp"], ["parasitt", "eukaryot", "malaria"]] },
    `Sopp og encellede parasitter er eukaryote, som oss. Cellene deres ligner våre, og det er derfor det er vanskeligere å lage legemidler som rammer dem uten å ramme oss. Prinsippet er alltid det samme: Finn noe de har og vi ikke har.

### Når smitten lever i miljøet

De fleste smittestoffer dør forholdsvis raskt utenfor en vert. Bakteriesporer er et unntak, og prioner et enda større et.

Prionet er ikke levende, og det kan ikke dø. Det brytes langsomt ned som alle proteiner, men det tåler uttørking, frost, UV-stråling og vanlige desinfeksjonsmidler. I jord kan det binde seg til leirpartikler og bli liggende.

Her ligger den vanskeligste delen av Nordfjella-saken. Et beite der smittede dyr har gått i årevis, kan inneholde smittestoff etter at dyrene er borte. Hvor lenge, og hvor mye, vet ingen sikkert.

### Forsøk med bakterier

Vil du dyrke bakterier på skolen, gjelder noen regler, og de er ikke formaliteter.

Arbeidet skal skje på skolen, sammen med en lærer, og læreren bestemmer hva som skal dyrkes og hvordan. Skålene tapes igjen og åpnes aldri etterpå. Dyrk ved romtemperatur, ikke ved kroppstemperatur, og kast skålene slik læreren sier, uten å åpne dem.

Grunnen er enkel: Du vet ikke hva som vokser. En skål med en blanding av ukjente bakterier er ikke farlig å se på, men den skal ikke åpnes, og den skal ikke dyrkes under forhold som favoriserer det som trives i en kropp.`,
    { feil: "Rent og sterilt er det samme.", rett: "Rent betyr at det meste av smuss og mikrober er fjernet. Sterilt betyr at alt er drept, også sporer, og det krever som regel damp under trykk ved høy temperatur. Et kjøkken kan bli rent, men blir aldri sterilt." },
    { gjor: "Sett en skål med gelé fra læreren åpen i klasserommet i ti minutter, tape den igjen, og la den stå i en uke i romtemperatur. Tell koloniene gjennom lokket. Hvor mange slags ser du ut til å ha fått? Skålen skal ikke åpnes.", navn: "Hva ligger i lufta?" },
    { eks: "En gryte med risrester står på kjøkkenbenken i åtte timer og varmes så godt opp. Hvorfor kan den likevel gi matforgiftning?", navn: "Når oppvarming ikke er nok", los: ["**Bakterien:** *Bacillus cereus* er vanlig i ris, og den danner sporer.", "**Sporene:** De overlevde kokingen første gang.", "**I romtemperatur:** Sporene spirer, bakteriene vokser, og noen av dem lager et giftstoff.", "**Ved oppvarming:** Bakteriene dør, men giftstoffet tåler varme godt.", "**Resultat:** Maten kan være fri for levende bakterier og likevel gjøre deg syk.", "**Tiltaket:** Kjøl ris og pasta raskt ned etter koking, og la det ikke stå framme."] }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det at en bakterie er prokaryot? Nevn to deler bakterier har som vi ikke har.", svar: "Prokaryot betyr at cellen ikke har cellekjerne. DNA-et ligger fritt i cytoplasmaet.\nDeler vi ikke har: cellevegg av peptidoglykan, og plasmider. Mange har også flageller." },
    { grad: 2, sp: "En bakterie deler seg hvert 20. minutt. Hvor mange er det etter 3 timer hvis det var 10 i starten?", svar: "3 timer er 180 minutter, altså 9 delinger.\nAntall = 10 · 2⁹ = 10 · 512 = 5120 bakterier." },
    { grad: 3, sp: "Forklar hvorfor bakterieveksten flater ut og til slutt stopper, selv om temperaturen er god hele tiden.", svar: "I begynnelsen er det rikelig med næring og plass, og veksten er eksponentiell (logfasen).\nEtter hvert brukes næringen opp, plassen blir trang, og avfallsstoffer hoper seg opp. Noen av dem senker pH. Da deler like mange seg som det dør, og antallet holder seg (stasjonærfasen).\nTil slutt dør flere enn som deler seg, og antallet synker. Temperaturen er altså bare én av flere faktorer, og det er den som er mest begrensende, som bestemmer, akkurat som i fotosyntesen." },
    { grad: 4, sp: "Hvorfor er det vanskeligere å lage legemidler mot sopp og encellede parasitter enn mot bakterier?", svar: "Et godt legemiddel må treffe noe mikroben har, og som vi ikke har.\nBakterier er prokaryote. De har cellevegg av peptidoglykan, egne ribosomer av en annen type enn våre, og egne enzymer. Det gir mange mulige angrepspunkter.\nSopp og encellede parasitter er eukaryote, som oss. De har cellekjerne, mitokondrier og ribosomer av samme type som våre. Forskjellene er færre og mindre, og et stoff som skader dem, skader derfor lettere våre egne celler.\nSoppmidler utnytter en av de få forskjellene som finnes: at soppens cellemembran inneholder ergosterol, mens vår inneholder kolesterol." },
    { grad: 5, sp: "Forklar hvorfor prioner er vanskeligere å bli kvitt i miljøet enn bakterier og virus, og hva det betyr for håndteringen av et område der smitten har vært.", svar: "Bakterier og virus er avhengige av kjemi som kan ødelegges. De tørker ut, de ødelegges av UV-stråling, og de drepes av varme og vanlige desinfeksjonsmidler fordi proteiner og membraner skades.\nEt prion er allerede et feilfoldet protein. Det har ingen membran og ingen arvestoff som kan skades, og den feilfoldede formen er usedvanlig stabil. Den tåler uttørking, frost, UV og vanlige desinfeksjonsmidler, og det kreves langvarig behandling ved svært høy temperatur for å ødelegge den sikkert.\nI jord kan prioner binde seg til leirpartikler, og da blir de liggende. Planter kan ta opp prioner, og dyr kan få dem i seg sammen med jord og planter.\nFor håndteringen betyr det at tiltak må regnes i år, ikke i uker. Det handler om hvor lenge et område bør stå tomt for dyr, om salteplasser bør fjernes, om kadaver må hentes ut, og om utstyr må behandles på en annen måte enn vanlig. Det betyr også at ingen kan love at et område er helt fritt for smitte." }
  ] },

  { navn: "Immunforsvaret", ferd: ["bi1-immun"], antall: [2, 1, 1, 1, 1], inn: [
    `Du får en flis i fingeren. Etter noen timer er stedet rødt, varmt, hovent og ømt. Det meste av dette er ikke skaden. Det er forsvaret.

Kroppen har tre lag: ytre sperrer, det **medfødte** forsvaret og det **ervervede**.`,
    { f: F.bilde("forsvar", { navn: true }), t: "Huden, slimet, syren og de gode bakteriene stopper det meste." },
    `### Ytre sperrer

Huden er et tett, flerlaget epitel. Slimhinnene fanger partikler i slim som transporteres bort av flimmerhår. Magesyren har pH omkring 2. Tårer og spytt inneholder **lysozym**, et enzym som bryter ned bakterienes cellevegg. Og normalfloraen av bakterier opptar plassen, så det er mindre rom for andre.

De aller fleste mikrober kommer aldri lenger enn hit.

### Det medfødte forsvaret

Kommer noe gjennom, settes betennelse i gang. Skadde celler og mastceller skiller ut blant annet **histamin**. Blodårene utvider seg og blir mer gjennomtrengelige, slik at væske og hvite blodceller kommer til.

Det er dette som gir de fire tegnene: rødt (mer blod), varmt (mer blod), hovent (væske) og ømt (trykk og signalstoffer).

**Fagocytter**, som makrofager og nøytrofile granulocytter, spiser mikrober. Dette svaret er likt hver gang, uansett hvilken mikrobe det er, og det kommer i løpet av timer.

### Det ervervede forsvaret`,
    { f: F.bilde("immun", { navn: true }), t: "Fra antigen til antistoff og hukommelse." },
    `Det ervervede forsvaret kjenner igjen **antigener**: molekyler som er særegne for en bestemt mikrobe.

Kroppen har millioner av ulike B-celler og T-celler, og de er laget **før** du blir smittet. Hver av dem kjenner igjen ett bestemt antigen. Når det antigenet dukker opp, er det den ene cellen som passer, som begynner å dele seg.

Dette kalles **klonal seleksjon**, og det er naturlig seleksjon i miniatyr: Variasjonen finnes på forhånd, og omgivelsene velger.

Noen av de nye cellene blir **plasmaceller**, som lager antistoffer. Andre blir **hukommelsesceller**, som blir liggende.

### Hvem gjør hva

**Antistoffer** er Y-formede proteiner. De dreper ikke mikroben selv. De nøytraliserer den (dekker til det den fester seg med), klumper mikrober sammen, og merker dem slik at fagocyttene spiser dem.

**T-hjelpeceller** setter i gang og styrer hele responsen. Det er disse HIV angriper, og det er derfor ubehandlet HIV-infeksjon svekker hele forsvaret, ikke bare én del av det.

**T-drepeceller** dreper kroppens egne celler som er infisert av virus. Det må gjøres innenfra, for antistoffer kommer ikke inn i en celle.`,
    { tab: [["", "Medfødt", "Ervervet"], ["fart", "timer", "dager"], ["presisjon", "likt for alle", "ett antigen"], ["hukommelse", "nei", "ja"]] },
    `### Hukommelse

Andre gang samme antigen kommer, er hukommelsescellene klare. Svaret kommer raskere, blir sterkere og varer lenger. Ofte merker du ingenting.

Det er dette en vaksine utnytter.

### Når forsvaret tar feil

Ved **allergi** reagerer forsvaret kraftig på noe ufarlig, med antistoffet IgE og frigjøring av histamin.

Ved **autoimmun sykdom** angriper det egne celler. Diabetes type 1 og multippel sklerose er eksempler.

Et transplantert organ kan bli **avstøtt**, fordi det bærer andre overflatemolekyler enn kroppens egne.

Et «sterkest mulig» immunforsvar er altså ikke målet. Målet er et forsvar som skiller riktig.

### Hvorfor prionet slipper unna

Her er en av de tydeligste forskjellene mellom prionsykdom og alt annet i dette kapitlet.

Immunforsvaret kjenner igjen det som er fremmed. Et prion er ikke fremmed. Det er kroppens eget protein, bare brettet feil. Det er ingen ny aminosyrerekke å kjenne igjen, og nesten ingenting å lage antistoff mot.

Derfor gir prionsykdom ikke den vanlige betennelsen, ingen feber og ikke noe antistoffsvar som kan måles. Inne i hjernevevet skjer det likevel noe: støttecellene svulmer opp og formerer seg, og det er en av forandringene patologen leter etter. Men det er en lokal reaksjon i vevet, ikke et svar som kan måles i en blodprøve. Det er også grunnen til at det ennå ikke finnes noen virksom vaksine, og til at man ikke kan se på et blodprøvesvar at dyret er smittet.

Prionet går i tillegg inn i lymfevevet, altså midt i forsvarsapparatet, og bruker det som formeringssted. Det er en sykdom som bruker forsvaret som vertshus.`,
    { feil: "Betennelse er alltid noe galt som må stoppes.", rett: "Betennelse er en nødvendig del av forsvaret og av tilhelingen. Problemet er betennelse som er for kraftig, eller som ikke gir seg. Derfor brukes betennelsesdempende midler med omtanke, ikke rutinemessig." },
    { eks: "Hvorfor blir du sykere første gang du møter en mikrobe enn andre gang?", navn: "Hvorfor andre gang er lettere", los: ["**Første gang:** Det medfødte forsvaret svarer i løpet av timer, men det stopper ikke alltid mikroben.", "**Ventetiden:** Det tar 5–10 dager å finne den riktige B-cellen, få den til å dele seg og produsere antistoffer. I mellomtiden formerer mikroben seg.", "**Symptomene:** Mye av det du kjenner, er forsvarets arbeid: feber, slapphet, hevelse.", "**Andre gang:** Hukommelsescellene finnes alt. Antistoffnivået stiger innen et døgn eller to, og det blir høyere enn første gang.", "**Resultatet:** Mikroben rekker ikke å bygge seg opp, og du merker lite eller ingenting.", "**Vaksinens rolle:** Den gir deg «første gang» uten sykdommen."] }
  ], oppg: [
    { grad: 1, sp: "Nevn tre ytre sperrer mot mikrober, og si hvordan hver av dem virker.", svar: "Eksempler: Huden er et tett lag celler som få mikrober kommer gjennom. Slimhinnene fanger mikrober i slim som transporteres bort av flimmerhår. Magesyren har så lav pH at de fleste mikrober dør. Tårer og spytt inneholder lysozym, som bryter ned bakterienes cellevegg. Normalfloraen tar plassen fra andre bakterier." },
    { grad: 2, sp: "Hva er forskjellen på det medfødte og det ervervede immunforsvaret? Nevn tre forskjeller.", svar: "Fart: medfødt svarer i løpet av timer, ervervet i løpet av dager.\nPresisjon: medfødt svarer likt på alt, ervervet kjenner igjen ett bestemt antigen.\nHukommelse: medfødt har ingen, ervervet lager hukommelsesceller slik at neste møte går raskere." },
    { grad: 3, sp: "Forklar hva klonal seleksjon er, og hvorfor det ligner naturlig seleksjon.", svar: "Kroppen lager millioner av ulike B- og T-celler på forhånd, før den har møtt noen mikrobe. Hver av dem kjenner igjen ett bestemt antigen.\nNår et antigen kommer inn, er det bare de cellene som passer, som blir aktivert og begynner å dele seg. De lager mange like kopier, altså kloner.\nLikheten med naturlig seleksjon: Variasjonen finnes på forhånd og er tilfeldig. Omgivelsene velger ut hvem som formerer seg. Forskjellen er at det skjer på dager, inne i én kropp, og at det ikke går i arv." },
    { grad: 4, sp: "Antistoffer virker ikke mot en celle som allerede er infisert av virus. Forklar hvorfor, og hva kroppen gjør i stedet.", svar: "Antistoffer er store proteiner som finnes i blodet og i vevsvæsken, utenfor cellene. De kan ikke passere cellemembranen. Når viruset først er inne i en celle, er det utenfor antistoffenes rekkevidde.\nI stedet viser cellen fram biter av virusproteinene på overflaten sin, i molekyler som kalles MHC. T-drepeceller kontrollerer slike framvisninger, og en celle som viser fram noe fremmed, blir drept.\nDet er en kostbar løsning, siden kroppens egne celler ofres, men det er den eneste måten å stoppe produksjonen av nye virus på.\nAntistoffene har likevel en rolle: De fanger opp frie virus på vei mellom celler, og hindrer at smitten sprer seg videre." },
    { grad: 5, sp: "En sykdom gir verken feber, betennelse eller målbart antistoffsvar. Hva kan det fortelle om hva slags sykdom det er, og hvilke følger har det for diagnostikk og behandling?", svar: "Det peker bort fra vanlige infeksjoner. Både bakterier, virus, sopp og parasitter bærer molekyler som er fremmede for kroppen, og de utløser derfor et svar som kan måles.\nEt fravær av svar tyder på at det som skader, ikke oppfattes som fremmed. Det passer på prionsykdom, der det skadelige er kroppens eget protein i feil form. Det kan også passe på arvelige sykdommer, forgiftninger og enkelte kreftformer.\nFølger for diagnostikk: Man kan ikke bruke antistofftester, og heller ikke betennelsesmarkører. Man må i stedet påvise selve det unormale stoffet, i vev. Det er grunnen til at prøver fra hjerne og lymfeknuter er nødvendige ved prionsykdom.\nFølger for behandling: Vaksine er ikke mulig på vanlig måte, for det finnes ikke noe fremmed antigen å lære forsvaret å kjenne. Behandling må i tilfelle rettes mot selve feilfoldingen eller mot produksjonen av proteinet, og slik behandling finnes ikke i dag." }
  ] },

  { navn: "Vaksiner", ferd: ["bi1-vaksiner"], km: "KM6295", antall: [2, 1, 1, 1, 1], inn: [
    `En vaksine gir immunforsvaret et antigen uten sykdommen, slik at hukommelsen er på plass før den ekte mikroben kommer.`,
    { f: F.bilde("vaksine", { navn: true }), t: "Antistoffnivået etter vaksine og etter senere smitte." },
    `### Typer`,
    { tab: [["Type", "Inneholder", "Eksempel"], ["levende, svekket", "svak mikrobe", "MMR"], ["inaktivert", "drept mikrobe", "polio"], ["del av mikroben", "ett protein", "HPV"], ["mRNA", "oppskriften", "noen koronavaksiner"]] },
    `**Levende, svekkede** vaksiner formerer seg litt i kroppen og gir ofte et sterkt og langvarig svar. De brukes ikke til personer med sterkt svekket immunforsvar.

**Inaktiverte** vaksiner kan ikke gi sykdommen, men svaret blir svakere, og det trengs flere doser.

**Delvaksiner** inneholder ett protein eller et giftstoff som er gjort ufarlig (stivkrampe). De er svært trygge.

**mRNA-vaksiner** gir cellene oppskriften på ett protein. mRNA-et ligger i en liten fettdråpe som cellen tar inn i en blære, og derfra slipper mRNA-et ut i cellen. Ribosomene lager proteinet, og immunforsvaret lærer det å kjenne. mRNA-et går ikke inn i cellekjernen, endrer ikke DNA-et og brytes ned i løpet av kort tid.

### Flokkimmunitet`,
    { f: flokkfig(), t: "Samme smitte i to grupper. Når få er mottakelige, finner den ikke nye verter." },
    `Når mange nok er immune, finner smittestoffet så få nye verter at utbruddet stopper, også for dem som ikke er vaksinert.

Det beskytter dem som ikke kan vaksineres: spedbarn, folk under kreftbehandling og personer med immunsvikt.

Hvor mange som må være immune, kan regnes ut:

$$\\text{terskel} = 1 - \\frac{1}{R_0}$$

$R_0$ er hvor mange én smittet i gjennomsnitt smitter i en befolkning der ingen er immune.`,
    { tab: [["Sykdom", "R₀", "Terskel"], ["influensa", "1,3–2", "23–50 %"], ["polio", "5–7", "80–86 %"], ["difteri", "6–7", "83–86 %"], ["meslinger", "12–18", "92–94 %"]], t: "R₀ er anslag. Tallet varierer mellom befolkninger og situasjoner, og terskelen varierer med det." },
    `Dette er grunnen til at kravene er så ulike. Meslinger er blant de mest smittsomme sykdommene som finnes, og derfor må nesten alle være immune. Faller dekningen fra 95 til 90 %, er det nok til at utbrudd kan oppstå igjen.

### I Norge

Barn får tilbud om gratis vaksiner gjennom **barnevaksinasjonsprogrammet**, som verner mot 12 sykdommer. Det er frivillig.

Tall fra Folkehelseinstituttet våren 2026 viser at dekningen er over 90 % for alle de tre årskullene som følges (2-, 9- og 16-åringer). I 2025 tok 84 % av gravide kikhostevaksine, som gir spedbarnet antistoffer før det er gammelt nok til sin egen dose.

HPV-vaksinen tilbys på 7. trinn. En studie fra Folkehelseinstituttet publisert i august 2026 viste at HPV-type 16, den viktigste årsaken til livmorhalskreft, nesten er borte blant unge kvinner som ble vaksinert før de fylte 15 år.

### Hvorfor flere doser

Første dose gir et svar som bygger seg opp over uker og så faller. Neste dose treffer hukommelsesceller som alt finnes, og da blir svaret både høyere og mer varig. Det er den samme forskjellen som mellom første og andre møte med en mikrobe.

Noen vaksiner gir god beskyttelse etter én dose, andre trenger tre, og noen må friskes opp med jevne mellomrom. Stivkrampevaksinen anbefales fornyet omtrent hvert tiende år.

Tidspunktene i et vaksinasjonsprogram er ikke tilfeldige. De er satt slik at beskyttelsen kommer før barnet er mest utsatt, men etter at antistoffene fra mor er på vei ut, siden de ellers kan nøytralisere vaksinen.

### Sikkerhet

En vaksine prøves først i laboratoriet, deretter i tre faser på mennesker: først på få personer (sikkerhet), så på flere hundre (dose og immunrespons), så på tusenvis (virker den, og hvor vanlige er bivirkninger). Etter godkjenning overvåkes den videre, fordi svært sjeldne reaksjoner bare kan oppdages når mange nok har fått den.

Vanlige bivirkninger er vondt i armen, litt feber og slapphet i et døgn. Det er tegn på at forsvaret arbeider.

Påstanden om at MMR-vaksinen gir autisme stammer fra en artikkel fra 1998 som senere ble trukket tilbake. Den er undersøkt i mange store studier med millioner av barn, og ingen av dem finner noen sammenheng.`,
    { feil: "Vaksinen gir en mild variant av sykdommen.", rett: "Reaksjonen etter en vaksine er immunforsvarets arbeid, ikke sykdommen. Inaktiverte vaksiner og delvaksiner inneholder ikke noe som kan formere seg i det hele tatt." },
    { eks: "En sykdom har R₀ = 15. Hvor stor andel må være immune for at utbrudd skal stoppe, og hva skjer hvis dekningen er 85 %?", navn: "Å regne terskelen", los: ["**Formelen:** $1 - \\frac{1}{R_0}$.", "**Utregning:** $1 - \\frac{1}{15} = 1 - 0{,}0667 = 0{,}933$, altså 93,3 %.", "**Ved 85 % dekning:** Andelen mottakelige er 15 %, ikke 6,7 %.", "**Effektivt R:** $R = R_0 \\cdot 0{,}15 = 15 \\cdot 0{,}15 = 2{,}25$.", "**Betydning:** R er godt over 1, og utbrudd kan vokse.", "**Forbehold:** Formelen forutsetter at immune og mottakelige er jevnt blandet. I virkeligheten samler de uvaksinerte seg ofte i grupper, og da kan utbrudd oppstå selv med høy dekning i snitt."] }
  ], oppg: [
    { grad: 1, sp: "Hva gjør en vaksine med immunforsvaret?", svar: "Den gir immunforsvaret et ufarlig antigen fra mikroben, eller oppskriften på det. Da aktiveres B- og T-celler, og det dannes hukommelsesceller, uten at man får sykdommen." },
    { grad: 2, sp: "En sykdom har R₀ = 4. Hvor stor andel må være immune for at utbrudd skal stoppe?", svar: "Terskel = 1 − 1/R₀ = 1 − 1/4 = 0,75, altså 75 %." },
    { grad: 3, sp: "Forklar hva flokkimmunitet er, og hvorfor det har betydning for personer som ikke kan vaksineres.", svar: "Flokkimmunitet er at smittestoffet finner for få mottakelige verter til at det kan spre seg videre, fordi en stor nok andel av befolkningen er immun.\nDet betyr at også de uvaksinerte sjelden møter smitten. Spedbarn som er for små for vaksinen, personer under kreftbehandling og personer med immunsvikt kan ikke beskyttes på annen måte enn ved at de rundt dem er immune.\nFlokkimmunitet er altså ikke noe man har selv. Det er noe en gruppe har, og det forsvinner når andelen immune synker under terskelen." },
    { grad: 4, sp: "Hvorfor kan et utbrudd av meslinger oppstå i et land der 93 % av befolkningen er vaksinert?", svar: "Terskelen for meslinger ligger på 92–94 %, så 93 % er helt på grensen. Men det er ikke hovedforklaringen.\nFormelen forutsetter at immune og mottakelige er jevnt blandet. I virkeligheten er de ikke det. De uvaksinerte samler seg ofte i bestemte miljøer, skoler eller områder, og der kan den lokale dekningen være 60 eller 70 %. Lokalt er R da godt over 1.\nI tillegg er ingen vaksine 100 % effektiv. Noen få vaksinerte er likevel mottakelige, og meslinger er så smittsomt at selv små lommer av mottakelige er nok.\nDerfor er nasjonale gjennomsnitt alene ikke tilstrekkelig. Det er fordelingen som avgjør." },
    { grad: 5, sp: "Drøft hvorfor vaksinasjon både er et individuelt og et felles spørsmål. Bruk minst ett regnestykke, og få fram flere syn i beste form.", svar: "Eksempel:\nFor den enkelte: En vaksine gir beskyttelse mot en sykdom som kan være alvorlig. Risikoen ved vaksinen er svært liten, men ikke null, og den som vaksineres, bærer den risikoen selv.\nFor fellesskapet: Beskyttelsen avhenger av andelen immune. Med R₀ = 15 må 93,3 % være immune. Er dekningen 85 %, blir R = 15 · 0,15 = 2,25, og utbrudd kan vokse. Den enkeltes valg påvirker altså andre.\nEt syn i beste form: Den som er skeptisk, peker gjerne på at det gjelder ens egen eller ens barns kropp, at tilliten til myndigheter ikke kan kreves, og at frivillighet er et viktig prinsipp. Det er en reell verdi, ikke bare uvitenhet.\nEt annet syn i beste form: Den som mener flere bør vaksinere seg, peker på at spedbarn og immunsvekkede ikke kan velge selv, og at deres beskyttelse helt avhenger av andres valg.\nI Norge er programmet frivillig, og dekningen er likevel over 90 %. Det taler for at informasjon, tilgjengelighet og tillit virker bedre enn tvang, men det forutsetter at tilliten opprettholdes." }
  ] },

  { navn: "Antibiotika og resistens", ferd: ["bi1-antibiotika"], km: "KM6294", antall: [2, 1, 1, 1, 1], inn: [
    `I 1928 kom Alexander Fleming tilbake til laboratoriet og fant en skål der bakteriene ikke vokste rundt en flekk med muggsopp. Soppen lagde et stoff som drepte dem. Stoffet var **penicillin**.

Det tok over ti år før det kunne brukes som medisin, og det krevde arbeid av mange. Fra 1940-årene har antibiotika reddet et ufattelig antall liv.

### Hvordan de virker

Et antibiotikum må treffe noe bakterier har, og som vi ikke har.`,
    { tab: [["Angriper", "Virkning", "Eksempel"], ["celleveggen", "bakterien sprekker", "penicillin"], ["ribosomene", "ingen proteiner", "tetrasyklin"], ["DNA-kopiering", "kan ikke dele seg", "ciprofloksacin"]] },
    `Vi har ingen cellevegg, og ribosomene våre er bygd litt annerledes enn bakterienes. Det er hele grunnlaget for at antibiotika kan brukes.

### Hvordan resistens oppstår`,
    { f: F.bilde("resistens", { navn: true }), t: "Medisinen lager ikke resistensen. Den velger den ut." },
    `I en stor gruppe bakterier finnes det av og til én med en mutasjon som gjør at den tåler medisinen. Mutasjonen oppsto tilfeldig, og den oppsto **før** behandlingen.

Når medisinen dreper alle de andre, får denne ene all plassen og all maten. Etter noen timer er etterkommerne dens i flertall.

Dette er naturlig seleksjon, i løpet av dager i stedet for årtusener. Og det er verdt å si tydelig: **Medisinen skaper ikke resistensen. Den velger den ut.**

### To veier

**Loddrett:** fra mor til datter ved deling.

**Vannrett:** på et **plasmid** som gis videre til en annen bakterie, også til en annen art. Et plasmid kan bære gener for resistens mot flere midler samtidig.

Den vannrette veien er grunnen til at resistens kan spre seg mye raskere enn arvelige egenskaper gjør hos dyr og planter.

### Hvordan bakteriene klarer seg

- Et **enzym** som ødelegger medisinen (betalaktamase kutter penicillinringen).
- **Pumper** som sender stoffet ut igjen.
- **Endret mål**, slik at medisinen ikke passer.
- **Tettere vegg**, så mindre slipper inn.

### Tall

En stor gjennomgang publisert i *The Lancet* i 2022 anslo at 1,27 millioner dødsfall i 2019 skyldtes resistente bakterier direkte, og at nesten 5 millioner dødsfall hadde sammenheng med resistens. Verdens helseorganisasjon regner antibiotikaresistens blant de største truslene mot global helse.

I Norge er situasjonen god. Overvåkingssystemene NORM og NORM-VET, opprettet i 2000, rapporterte for 2025 at forekomsten av resistens fortsatt er lav, både hos mennesker og hos dyr. Omkring 85 % av all antibiotikabruk skjer utenfor sykehus, og penicilliner er mest brukt.

Et av de tydeligste eksemplene på hva forebygging kan gjøre, kommer fra oppdrettsnæringen. I 1987 ble det solgt omkring 48 tonn antibiotika til oppdrettsfisk. I 2025 var tallet 498 kilo, og bare 1 % av lokalitetene med laks og regnbueørret ble behandlet. Nedgangen på omkring 99 % skyldes først og fremst effektive vaksiner.

Vaksiner er altså også et tiltak mot resistens: Den infeksjonen som aldri oppstår, trenger ingen antibiotika.

### Smalt eller bredt

Et **smalspektret** middel treffer få arter. Et **bredspektret** treffer mange.

Bredspektret virker som det tryggeste valget, siden det dekker flere muligheter. Men det rammer også normalfloraen, og det gir seleksjonstrykk på mange bakteriearter samtidig. Derfor er regelen å velge så smalt som mulig, og å finne ut hvilken bakterie det faktisk er.

I laboratoriet dyrkes bakterien, og små skiver med ulike midler legges på skålen. Rundt en skive der midlet virker, blir det en klar **hemningssone**. Størrelsen på sonen måles og sammenlignes med faste grenser.

### Hva den enkelte kan gjøre

- Ikke be om antibiotika mot forkjølelse eller influensa. Det er virus.
- Ta kuren slik legen sier.
- Bruk aldri rester, og aldri andres medisin. Lever rester til apoteket.
- Vask hendene, og ta vaksinene du får tilbud om.`,
    { feil: "Det er kroppen som blir resistent.", rett: "Det er bakterien. Resistens er en egenskap hos bakterier, og den kan overføres mellom bakterier, også mellom arter. En person kan bære resistente bakterier uten å være syk." },
    { eks: "Hvorfor skal man ta hele kuren, når man er frisk etter tre dager?", navn: "En begrunnelse som har blitt nyansert", los: ["**Den vanlige begrunnelsen:** De mest motstandsdyktige bakteriene overlever lengst, og avbryter man, kan nettopp de være igjen.", "**Hva som er riktig i den:** Infeksjonen kan blusse opp igjen hvis for få bakterier er borte, og da trengs en ny kur.", "**Hva som er nyansert senere:** For flere infeksjoner viser studier at kortere kurer virker like godt, og at lang behandling gir mer seleksjonstrykk på normalfloraen.", "**Hva som gjelder nå:** Lengden på kuren skal være så kort som dokumentasjonen tillater, og retningslinjene er endret for flere infeksjoner.", "**Rådet til deg:** Følg den kuren legen har skrevet ut, og ikke forkort eller forleng den på egen hånd.", "**Lærdommen:** Et godt råd kan bli bedre når ny kunnskap kommer. Det er ikke det samme som at det gamle var tull."] }
  ], oppg: [
    { grad: 1, sp: "Hvorfor virker ikke antibiotika mot forkjølelse?", svar: "Forkjølelse skyldes virus. Virus har verken cellevegg, egne ribosomer eller eget stoffskifte, og antibiotika angriper nettopp slike ting hos bakterier. Det finnes ingenting for antibiotika å virke på." },
    { grad: 2, sp: "Sett i riktig rekkefølge og forklar: medisinen dreper de følsomme, en bakterie har en mutasjon fra før, den resistente får plassen, de resistente blir i flertall.", svar: "1. En bakterie har en mutasjon fra før, som gjør at den tåler medisinen.\n2. Medisinen dreper de følsomme bakteriene.\n3. Den resistente får plassen og næringen alene.\n4. De resistente blir i flertall, fordi de deler seg videre." },
    { grad: 3, sp: "Forklar hvorfor resistens kan spre seg mye raskere mellom bakterier enn egenskaper gjør mellom dyr.", svar: "Hos dyr går gener bare loddrett, fra foreldre til avkom, og hver generasjon tar år.\nBakterier deler seg på minutter til timer, så den loddrette veien er rask i seg selv. I tillegg kan de overføre gener vannrett, på plasmider, til andre bakterier som lever samtidig, også til andre arter.\nDermed kan et resistensgen spre seg i en bakteriebestand uten at bakteriene som får det, er i slekt. Et plasmid kan dessuten bære gener for flere resistensegenskaper samtidig, slik at én overføring gir motstand mot flere midler på én gang." },
    { grad: 4, sp: "En lege velger et smalspektret middel i stedet for et bredspektret, selv om det bredspektrede ville dekket flere muligheter. Forklar begrunnelsen.", svar: "Et bredspektret middel rammer mange bakteriearter, også de nyttige i tarmen og på huden. Det gir seleksjonstrykk på alle disse samtidig, og resistente varianter blant dem kan senere gi fra seg gener til sykdomsfremkallende bakterier.\nI tillegg kan tap av normalflora i seg selv gi problemer, fordi andre mikrober får plass.\nEt smalspektret middel treffer den bakterien som faktisk forårsaker sykdommen, og skåner resten. Prisen er at legen må vite eller ha god grunn til å tro hvilken bakterie det er, og det krever av og til prøve og dyrking.\nAvveiningen er altså mellom å treffe sikkert med en gang, og å begrense skadevirkningene på lengre sikt. Ved alvorlig, akutt sykdom kan bredspektret være riktig først, og så byttes ut når prøvesvaret kommer." },
    { grad: 5, sp: "Drøft hva som skal til for å bremse antibiotikaresistens, på tre nivåer: den enkelte, helsetjenesten og samfunnet. Bruk minst ett tall fra kapitlet.", svar: "Eksempel:\nDen enkelte: ikke be om antibiotika mot virusinfeksjoner, følge kuren som er skrevet ut, aldri bruke rester eller andres medisin, vaske hendene og ta vaksiner. Dette reduserer både bruk og smittespredning.\nHelsetjenesten: stille diagnose før behandling, velge smalspektret, bruke korte kurer der det er dokumentert, og ha gode rutiner for smittevern i sykehus. Siden omkring 85 % av bruken skjer utenfor sykehus, ligger det største potensialet hos fastleger og legevakt.\nSamfunnet: overvåking (NORM og NORM-VET siden 2000), regler for bruk i husdyrhold, og forskning på nye midler. Forebygging kan ha svært stor virkning: Antibiotikabruken i oppdrett falt fra omkring 48 tonn i 1987 til 498 kilo i 2025, først og fremst på grunn av vaksiner.\nMotforestilling: Resistens kjenner ikke landegrenser. Norge kan ha lav forekomst og likevel få problemer gjennom reise, import og handel. Derfor er internasjonalt arbeid, og tilgang til antibiotika i land som mangler dem, en del av løsningen og ikke bare en moralsk tilleggsbetraktning." }
  ] },

  { navn: "Test deg selv", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Hva slags smittestoff er dette, og hvor i forsvaret møtes det?`,
    { tab: [["Ser du …", "tenk på …"], ["antibiotika virker ikke", "virus, sopp eller resistens"], ["andre gang var lettere", "hukommelsesceller"], ["flere doser trengs", "inaktivert vaksine"], ["ingen betennelse", "ikke noe fremmed antigen"], ["spres mellom arter", "plasmid"]] },
    `### Den fjerde gruppen

Dette kapitlet har handlet om virus, bakterier, sopp og parasitter. Nordfjella-saken handler om noe som ikke passer inn i noen av dem.`,
    { tab: [["", "Bakterie", "Virus", "Prion"], ["arvestoff", "ja", "ja", "nei"], ["immunsvar", "ja", "ja", "nei"], ["vaksine mulig", "ofte", "ofte", "ingen i dag"], ["drepes av koking", "som regel", "ja", "nei"]], t: "Prionet faller utenfor på alle punktene som pleier å hjelpe oss." },
    `Alle verktøyene i dette kapitlet forutsetter noe som ikke finnes hos et prion: et fremmed molekyl å kjenne igjen, en celledeling å stoppe, et arvestoff å ødelegge.

Det eneste som står igjen, er å hindre at smitten kommer dit den ikke er. Det er grunnen til at tiltakene mot skrantesjuke handler om flytting av dyr, om kadaver, om salteplasser og om grenser mellom områder, og ikke om behandling.

### Kan mennesker bli syke?

Dette er spørsmålet alle stiller, og det fortjener et ærlig svar.

Det finnes ett kjent tilfelle av at en prionsykdom har gått fra dyr til menneske. I Storbritannia førte kugalskap (BSE) hos storfe til **variant Creutzfeldt-Jakobs sykdom** hos mennesker, i hovedsak gjennom kjøttprodukter med nervevev i. Til sammen har 178 mennesker dødd av sykdommen i Storbritannia, det første i 1995 og det siste i 2016 (tall fra februar 2025). Sykdommen er aldri påvist i Norge.

Det er denne historien som ligger under alt det som har skjedd i Nordfjella. Den viste at en artsgrense kan krysses.

For skrantesjuke er svaret så langt annerledes: Det er ikke dokumentert at sykdommen har smittet til mennesker, verken fra levende dyr eller fra kjøtt. Vitenskapskomiteen for mat og miljø har vurdert spørsmålet flere ganger, blant annet i 2017 og 2021, og har hver gang konkludert med at risikoen er svært lav.

Likevel er rådet klart: Kjøtt fra dyr som har testet positivt, skal ikke spises, og jegere blir bedt om å vente på prøvesvaret før kjøttet brukes.

Legg merke til hva slags resonnement dette er. Det er ikke «vi vet at det er farlig». Det er heller ikke «vi vet at det er trygt». Det er: Konsekvensen hvis vi tar feil, er alvorlig og ugjenkallelig, og kostnaden ved å være forsiktig er lav. Da velger man å være forsiktig.

Du møter det samme resonnementet igjen i neste kapittel, der det har et navn: føre-var-prinsippet.

### Hvorfor de to sykdommene ikke er like

Det er fristende å si at skrantesjuke er kugalskap om igjen. Det er ikke riktig, og forskjellene peker i begge retninger.

Kugalskap spredte seg gjennom fôr. Storfe fikk kjøttbeinmel som inneholdt rester av andre dyr, og da fôret ble forbudt, stoppet spredningen. Smitten gikk gjennom et ledd mennesker kontrollerte.

Skrantesjuke spres mellom dyr som lever fritt, gjennom spytt, urin, avføring og et beite ingen kontrollerer. Det finnes ikke ett enkelt ledd å forby.

På den andre siden er det forskjeller som trekker motsatt vei. Smitten til mennesker fra storfe gikk gjennom kjøttprodukter der nervevev kunne følge med, i en tid uten testing. I Norge testes felte hjortedyr, og kjøtt fra dyr som har testet positivt, skal ikke spises. Prionet hos hjortedyr er dessuten ikke det samme som prionet hos storfe, og hvor lett et prion krysser en artsgrense, avhenger av hvor likt vertens eget protein er.

Den ærlige konklusjonen er at de to sykdommene ligner nok til at ingen kan vifte bort spørsmålet, og er ulike nok til at svaret for den ene ikke er svaret for den andre.

### Sporadisk, arvelig, smittsom

Til slutt en opprydding som hører hjemme her.

Prionsykdom hos mennesker finnes i tre former. **Sporadisk** Creutzfeldt-Jakobs sykdom oppstår uten kjent årsak, trolig ved at et protein tilfeldigvis brettes feil. Den rammer 0,5 til 2 personer per million i året, i Norge meldes 4 til 11 tilfeller årlig, og gjennomsnittsalderen ved sykdomsdebut er 57 til 62 år. **Arvelige** former skyldes mutasjon i genet for prionproteinet. **Smittsomme** former, som variant CJS, kommer utenfra.

At den samme sykdommen kan oppstå spontant, arves og smitte, er uvanlig, og det er en følge av at årsaken er en form på et protein. Formen kan oppstå av seg selv, den kan gjøres mer sannsynlig av en mutasjon, eller den kan komme utenfra.`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Kugalskap smittet til menneske.", "Kan skrantesjuke gjøre det?", "Skal alle felte dyr testes?"], ["Ingen slik smitte er dokumentert.", "Hvor mye smitte tåler et menneske?", "Hva skal jegere få lov til å bruke kjøttet til?"], ["Prionet overlever vanlig varmebehandling.", "Hvor lenge ligger smitten i et beite?", "Hvor lenge skal et område være uten dyr?"]], t: "Tavla, om risiko man ikke kan måle." }
  ], oppg: [
    { grad: 1, sp: "Virus, bakterie eller ingen av delene?\na) influensa\nb) salmonellose\nc) skrantesjuke\nd) stivkrampe", svar: "a) Virus.\nb) Bakterie.\nc) Ingen av delene, det er et prion.\nd) Bakterie (sykdommen skyldes et giftstoff fra bakterien)." },
    { grad: 2, sp: "Hvorfor finnes det ingen virksom vaksine mot prionsykdommer?", svar: "En vaksine virker ved at immunforsvaret lærer å kjenne igjen noe fremmed. Prionet er kroppens eget protein, bare brettet feil, og har samme aminosyrerekke som det normale. Det er derfor ikke noe fremmed antigen å lage hukommelse mot. Det forskes på vaksiner som skal få immunforsvaret til å reagere på den feilbrettede formen alene, men ingen av dem virker godt nok til å brukes." },
    { grad: 3, sp: "Sammenlign hvordan en bakterieinfeksjon, en virusinfeksjon og en prionsykdom bekjempes eller ikke bekjempes av kroppen.", svar: "Bakterieinfeksjon: ytre sperrer stopper det meste, fagocytter spiser bakterier, antistoffer merker og nøytraliserer dem, og giftstoffer kan nøytraliseres. Antibiotika kan hjelpe.\nVirusinfeksjon: antistoffer fanger frie virus mellom celler, og T-drepeceller dreper infiserte celler innenfra. Hukommelse gir beskyttelse ved neste møte. Antivirale midler finnes mot noen virus.\nPrionsykdom: ingen av delene virker. Forsvaret oppfatter ikke prionet som fremmed, det finnes ingen celle å drepe og ingen formering å stoppe. Kroppen har ingen forsvarslinje mot det, og det finnes ingen behandling." },
    { grad: 4, sp: "Forklar hvorfor rådet om ikke å spise kjøtt fra dyr som har testet positivt, er fornuftig selv om risikoen vurderes som svært lav.", svar: "Vurderingen «svært lav risiko» betyr ikke «ingen risiko». Den bygger på at det ikke er dokumentert smitte til mennesker, men dokumentasjonen dekker få år, og prionsykdommer har svært lang inkubasjonstid. Fravær av påviste tilfeller er derfor et svakere bevis enn det ser ut som.\nI tillegg finnes det ett kjent eksempel på at en prionsykdom krysset artsgrensen, nemlig kugalskap.\nAvveiningen er usymmetrisk: Kostnaden ved å la være å spise kjøttet fra et positivt dyr er liten, mens konsekvensen hvis man tar feil, er en dødelig sykdom uten behandling.\nDet er dette som er føre-var-resonnementet: Når usikkerheten er stor og konsekvensen alvorlig, lar man usikkerheten telle i den forsiktige retningen." },
    { grad: 5, sp: "Et nytt smittestoff dukker opp hos et dyr i Norge. Hvilke spørsmål må besvares, og i hvilken rekkefølge, for å vite hvor alvorlig det er? Bruk minst fem av begrepene fra dette kapitlet.", svar: "Eksempel på rekkefølge:\n1. Hva er det? Virus, bakterie, sopp, parasitt eller prion. Det avgjør alt videre, blant annet om antibiotika eller vaksine er aktuelt.\n2. Hvordan smitter det? Direkte kontakt, luft, mat, vann, vektorer eller miljø. Smittevei bestemmer hvilke tiltak som kan virke.\n3. Hvor stort er R₀? Under 1 dør utbruddet ut av seg selv, over 1 vokser det.\n4. Hvor lang er inkubasjonstiden, og skiller dyret ut smitte før det blir sykt? Et smittestoff som skilles ut i symptomfri fase, er mye vanskeligere å stoppe.\n5. Hvilke arter kan det smitte? Reseptorer og proteinlikhet avgjør artsgrensen, og en zoonose er mer alvorlig.\n6. Overlever det i miljøet? Sporer og prioner gjør det, og da må tiltakene vare lenger.\n7. Finnes det behandling eller vaksine? Hvis ikke, står bare forebygging igjen.\nFor skrantesjuke er svarene på 4, 6 og 7 ugunstige: lang inkubasjonstid med utskilling av smitte, smittestoff som blir liggende i miljøet, og verken behandling eller vaksine." }
  ] }
  ],
  samf: flytkort([["smittestoff", "#fdf0c8"], ["smittevei", "#dbe8f5"], ["mottakelig vert", "#f6dccb"], ["tiltak", "#dcead4"]], { h: 70, alt: "Smittestoff, smittevei, mottakelig vert og tiltak" }),
  sam: [
    "Et virus er arvestoff i en proteinkappe. Det formerer seg bare inne i en celle, og reseptoren bestemmer hvilke celler og arter det kan smitte.",
    "RNA-virus muterer raskt. Derfor må influensavaksinen fornyes hvert år.",
    "R over 1 gir vekst, R under 1 gir utdøing. Veksten er eksponentiell.",
    "Bakterier er prokaryote, har cellevegg av peptidoglykan og deler seg i to. Noen lager giftstoffer som tåler oppvarming.",
    "Immunforsvaret har tre lag: ytre sperrer, medfødt forsvar (raskt og likt) og ervervet forsvar (tregt, presist og med hukommelse).",
    "Klonal seleksjon: variasjonen i B- og T-celler finnes før smitten kommer, og antigenet velger ut den som passer.",
    "Antistoffer virker utenfor celler. T-drepeceller tar infiserte celler innenfra.",
    "En vaksine gir hukommelse uten sykdom. Terskelen for flokkimmunitet er $1 - 1/R_0$.",
    "Antibiotika treffer noe bakterier har og vi ikke har. Resistens oppstår ved mutasjon og velges ut av behandlingen, og spres også vannrett på plasmider.",
    "Prioner har verken arvestoff eller celle, gir ikke immunsvar, og det finnes verken vaksine eller behandling."
  ] }
]];
}
