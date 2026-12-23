/* Samfunnsfag 7, kapittel 2: Jorda vi deler. Klimatall fra WMO, NOAA, Global Carbon Budget 2025 og SSB. Breene fra NVE. Hvaltallene fra IWC og forskning på antarktisk blåhval. */
{
const H = BOKER["samfunn-7"].h;
// Stanga i breen: mai og september
const stang = () => { const felt = (x, tittel, sno, stikker, tekst) => `<rect x="${x}" y="30" width="230" height="214" rx="8" fill="${FARGE.bla}" opacity=".12"/><path d="M${x} 150H${x + 230}V236a8 8 0 0 1 -8 8H${x + 8}a8 8 0 0 1 -8 -8z" fill="#cfe6f5" stroke="var(--ink)" stroke-width="1.5"/>` + (sno ? `<path d="M${x} 74q58 -8 115 0t115 0V150H${x}z" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/>` : `<path d="M${x} 150H${x + 230}v22H${x}z" fill="#fff" opacity=".9"/><path d="M${x} 172H${x + 230}" stroke="${FARGE.rod}" stroke-width="2.5" stroke-dasharray="7 5"/>`) + `<path d="M${x + 116} ${sno ? 50 : 72}V226" stroke="${FARGE.rod}" stroke-width="6" stroke-linecap="round"/>` + F.tx(x + 115, 20, tittel, { s: 16 }) + tekst; const lt = (x, y, t, f = "#2b2118", a = "middle") => `<text x="${x}" y="${y}" font-size="14" font-weight="700" text-anchor="${a}" fill="${f}">${t}</text>`;
  return F.svg(490, 252, felt(4, "Mai: vinterens snø", true, 0, lt(60, 118, "snø") + lt(180, 118, "3 meter")) + felt(256, "September: sommeren er over", false, 0, lt(304, 100, "all snøen") + lt(304, 118, "er borte") + lt(430, 166, "smeltet is") + lt(430, 100, "stanga") + lt(430, 118, "stikker opp")) + `<text x="60" y="200" font-size="14" font-weight="700" text-anchor="middle" fill="#2b2118">bre-is</text><text x="312" y="212" font-size="14" font-weight="700" text-anchor="middle" fill="#2b2118">bre-is</text>`, { alt: "Til venstre er en stang i breen nesten dekket av snø i mai. Til høyre er snøen smeltet i september, og et lag av isen under er også borte.", maks: 520 }); };
// Krakken med tre bein
const krakk = () => { const bein = (x1, x2, n, u, f) => `<path d="M${x1 - 13} 92H${x1 + 13}L${x2 + 10} 218H${x2 - 10}z" fill="${FARGE[f]}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(x2, 240, n, { s: 17 }) + F.tx(x2, 259, u, { s: 13.5, v: 500 }); return F.svg(500, 268, bein(150, 92, "Miljø", "natur, klima, hav", "gronn") + bein(250, 250, "Mennesker", "helse, skole, rettferd", "oransje") + bein(350, 408, "Økonomi", "arbeid, penger, varer", "bla") + `<rect x="96" y="44" width="308" height="50" rx="12" fill="${FARGE.gul}" stroke="var(--ink)" stroke-width="2.5"/><text x="250" y="76" font-size="19" font-weight="700" text-anchor="middle" fill="#2b2118">Bærekraftig utvikling</text>`, { alt: "En krakk med tre bein: miljø, mennesker og økonomi. Setet er bærekraftig utvikling.", maks: 480 }); };
// Avfallstrappa, best øverst
const avfall = () => { const L = [["Unngå avfall", "Kjøp det du trenger, og ta vare på det.", 440, "gronn"], ["Bruk om igjen", "Arv, bytt, reparer og selg brukt.", 370, "turkis"], ["Lag noe nytt av materialet", "Papir, metall, glass og plast.", 300, "gul"], ["Brenn og bruk varmen", "", 230, "oransje"], ["Fylling", "", 150, "graa"]]; return F.svg(500, 284, L.map(([n, t, b, f], i) => `<path d="M${250 - b / 2} ${6 + i * 55}H${250 + b / 2}L${rd(250 + (L[i + 1] ? L[i + 1][2] : 90) / 2 + 4)} ${56 + i * 55}H${rd(250 - (L[i + 1] ? L[i + 1][2] : 90) / 2 - 4)}z" fill="${FARGE[f]}" opacity=".85" stroke="var(--ink)" stroke-width="2"/><text x="250" y="${t ? 28 + i * 55 : 36 + i * 55}" font-size="16" font-weight="700" text-anchor="middle" fill="#1d1a2f">${n}</text>` + (t ? `<text x="250" y="${46 + i * 55}" font-size="13" font-weight="600" text-anchor="middle" fill="#1d1a2f">${t}</text>` : "")).join(""), { alt: "Avfallspyramiden med spissen ned. Best er å unngå avfall, så å bruke om igjen, så å gjenvinne, så å brenne. Fylling er siste utvei.", maks: 460 }); };

BOKER["samfunn-7"].mer = [...(BOKER["samfunn-7"].mer || []), () => [

/* ==================== 2 JORDA VI DELER ==================== */
{
  navn: "Jorda vi deler",
  f: F.bilde("havniva", { navn: true, anim: false }),
  laer: ["Forklare drivhuseffekten og hvorfor jorda blir varmere", "Gi eksempler på konsekvenser av klimaendringer og på hva mennesker, kommuner og land kan gjøre", "Forklare hva bærekraftig utvikling er, og drøfte et dilemma", "Undersøke en global utfordring, foreslå løsninger og presentere det du fant"],
  inn: [
    { rad: [{ f: H.billett({ fra: "Grenfoss", til: "Otta", nr: "2206", slag: "2. klasse", f: "bla" }) }, { f: H.bak("Gerd", "Breen", "bla") }], t: "Billetten helt til høyre i den midterste raden. Her står det 2. klasse. De eldre billettene er merket med 3. klasse, men den ble fjernet på norske tog i 1956." },
    `Gerd er lett å finne. Hun er 88 år og bor i en leilighet 200 meter fra stasjonen. På kjøkkenbordet ligger det alt et bilde da Tomine og Hamza kommer: en ung kvinne med ryggsekk, solbriller av metall og en seks meter lang stang over skulderen.

    «Sommeren 1962», sier hun. «Jeg var 24 og student. Jeg skulle til Jotunheimen og måle en isbre som heter Storbreen. Da jeg kjøpte billett, spurte den i luka hva i all verden jeg skulle med den stanga. Jeg sa at jeg skulle finne ut om breen vokste eller krympet. *Og gjør den det?* Det visste jeg jo ikke ennå. Derfor skulle jeg dit.»

    «Husker du hvem som satt i luka?» spør Hamza.

    «Jeg husker blekk på langfingeren», sier Gerd. «Og at vedkommende alltid spurte hvorfor folk reiste. Da jeg kom hjem, leverte jeg billetten tilbake, sammen med svaret.»`
  ],
  del: [
  /* ---------- 2A ---------- */
  { navn: "Klimaet endrer seg", ferd: ["sf7-klima"], km: "KM14692", inn: [
    `### Hvordan måler man en bre?
    Gerd og de andre studentene boret lange stenger ned i isen om våren. I mai målte de hvor mye snø som hadde lagt seg. I september gikk de tilbake og så hvor mye av stanga som stakk opp.

    Ett slikt tall sier nesten ingenting. En snøfattig vinter kan være en tilfeldighet. Men målingene på Storbreen begynte i 1949 og har fortsatt hvert eneste år siden. Bare én bre i verden, i Sverige, har en lengre måleserie. Når du har over 75 tall på rad, ser du et mønster: Fronten av breen har trukket seg mer enn en kilometer tilbake siden 1902, og siden år 2000 har alle de målte breene i Norge blitt mindre.`,
    { f: stang(), t: "Kom det mer snø om vinteren enn det som smeltet om sommeren, vokste breen. Her smeltet all snøen, og litt til. Breen ble mindre dette året." },
    `Det er forskjellen på vær og klima. **Været** er én vinter. **Klimaet** er mønsteret over minst 30 år.`,
    `### En dyne av gass
    Lufta rundt jorda slipper sollyset inn. Lyset varmer bakken, og bakken sender varmen ut igjen. Men noen gasser i lufta, **klimagassene**, fanger opp en del av varmen og sender den tilbake. Det heter **drivhuseffekten**.`,
    { f: F.bilde("drivhus", { navn: true, anim: false }), t: "Drivhuseffekten. Følg varmen fra sola, ned til bakken og ut igjen." },
    `Uten den ville gjennomsnittet på jorda ha vært rundt 18 minusgrader. Drivhuseffekten er altså bra. Problemet er at vi gjør dyna tykkere. Når vi brenner **fossile brennstoffer**, det vil si kull, olje og gass, slipper vi ut karbondioksid (CO₂) som har ligget under bakken i millioner av år. Metan fra kyr, rismarker og søppelfyllinger er en annen klimagass. Den virker sterkere, men forsvinner raskere. I tillegg hugges skog som ellers ville ha tatt opp CO₂.`,
    `Siden 1958 har forskere målt CO₂ på toppen av en vulkan på Hawaii, langt fra fabrikker og byer:`,
    { f: F.utvikling([[1960, 316.9], [1970, 325.7], [1980, 338.8], [1990, 354.5], [2000, 369.7], [2010, 390.1], [2020, 414.2], [2025, 427.4]], { enhet: "deler CO₂ per million deler luft", farge: "rod", fraNull: false, d: -1 }), t: "CO₂ i lufta på Mauna Loa, Hawaii. Kilde: NOAA. Se nøye på tallene til venstre: aksen begynner ikke på null." },
    { tenk: "Aksen i diagrammet begynner på 300. Hva gjør det med inntrykket du får? Er det juks?", svar: "Kurven ser brattere ut enn om aksen hadde begynt på 0. Det er ikke juks så lenge tallene står der, for da kan alle lese av at økningen er fra 317 til 427, altså omtrent 35 prosent. Men du må alltid lese av aksen før du lar deg imponere av en kurve." },
    `Luftbobler i gammel is fra Grønland og Antarktis viser at det var rundt 280 deler per million før industrien kom i gang på 1700-tallet. Økningen er altså på omtrent halvparten. FNs klimapanel, der hundrevis av forskere går gjennom all forskningen, slår fast at det er mennesker som har varmet opp jorda.

    I 2025 var jorda omtrent 1,4 grader varmere enn på slutten av 1800-tallet. De elleve årene fra 2015 til 2025 er de elleve varmeste som er målt.

    ### 1,4 grader høres lite ut
    Tenk på kroppen din. Når den er 1,4 grader varmere enn normalt, har du feber. Gjennomsnittet for hele jorda pleier å være svært stabilt, så små tall betyr store endringer:`,
    { f: F.flyt(["Lufta blir varmere.", "Varm luft tørker ut jorda noen steder. Andre steder gir den kraftigere regn, for varm luft kan holde på mer vann.", "Avlinger svikter, eller elver flommer over.", "Mat blir dyrere, og noen må flytte."], { farger: ["rod", "oransje", "gul", "lilla"], d: -1 }), t: "Én av mange kjeder fra årsak til virkning." },
    `Havet stiger også, både fordi vann tar større plass når det blir varmt, og fordi is på land smelter. Det ser du på tegningen i starten av kapitlet. For Tuvalu i Stillehavet, der det høyeste punktet er under fem meter over havet, er det alvorlig. Landet har gjort en avtale med Australia som lar noen av innbyggerne flytte dit hvert år.

    I Norge merker vi det på andre måter: mer styrtregn og flom, kortere vintre og makrell lenger nord enn før. For reindriften kan mildvær midt på vinteren være en katastrofe. Da fryser regnet til is på bakken, og reinen kommer ikke ned til laven.`,
    `### Hvem slipper ut mest?
    Her finnes det to måter å regne på, og de gir helt ulike svar. Kina slipper ut mest i alt. Men i Kina bor det 1,4 milliarder mennesker. Deler vi på antall innbyggere, ser det helt annerledes ut. Se på diagrammet lenger ned.

    De som har sluppet ut minst, blir ofte rammet hardest, fordi de lever av jorda og har minst penger til å beskytte seg. Derfor krangler landene også om *hvem som skal betale*. Det kalles spørsmålet om klimarettferdighet.`,
    { f: F.soyler([["USA", 14.2, "rod"], ["Kina", 8.7, "oransje"], ["Norge", 6.6, "bla"], ["Verden", 4.7, "graa"], ["India", 2.2, "gronn"], ["Tsjad", .1, "lilla"]], { over: true, steg: 5, d: -1, enhet: "tonn" }), t: "Tonn CO₂ per innbygger i 2024. Utslipp fra varer vi kjøper fra andre land, telles der varen blir laget. Kilde: Global Carbon Budget 2025." },
    `### Hva kan gjøres?
    Det finnes to slags svar, og vi trenger begge:
    - **Kutte utslipp:** strøm fra sol, vind og vann, tog og sykkel, varme hus som bruker lite energi, mindre matsvinn, å ta vare på skog og myr.
    - **Tilpasse seg:** flomvern, varsling av hetebølger, nye såkorn, og å la være å bygge der det kan gå ras.

    Fordi lufta er felles, hjelper det lite om bare ett land gjør noe. I **Parisavtalen** fra 2015 ble nesten alle land enige om å holde oppvarmingen godt under to grader, og helst under halvannen. Hvert land lager sine egne mål og må fortelle de andre hvordan det går. Ingen kan tvinges, og et land kan melde seg ut. USA gikk ut i januar 2026.`,
    { f: F.sektor([["Olje og gass", 10.9, "brun"], ["Industri", 10.7, "graa"], ["Biler og busser", 7.1, "rod"], ["Fly, skip og maskiner", 7.1, "bla"], ["Jordbruk", 4.4, "gronn"], ["Annet", 3.6, "gul"]], { d: -1 }), t: "Utslippene i Norge i 2025 var omtrent 44 millioner tonn. Det er 14 prosent mindre enn i 1990. Kilde: SSB, tabell 13931." },
    `Norge har lovet å kutte minst 55 prosent innen 2030 og 70 til 75 prosent innen 2035, sammenlignet med 1990. Deler av kuttene skal skje i samarbeid med EU. *Hvordan* det skal gjøres, er partiene uenige om. Skal Norge lete etter mer olje og gass? Noen svarer nei, for forbrenningen varmer kloden. Andre svarer ja, for det gir arbeid og inntekter, og Europa trenger gass så lenge det ikke finnes nok annen energi. Skal det bli dyrere å slippe ut, eller billigere å la være? Her finnes det ikke ett fasitsvar, men gode og dårlige begrunnelser.`,
    { feil: "«Det var minus 20 grader i går, så jorda kan ikke bli varmere.»", rett: "En kald dag er vær. Klima er gjennomsnittet over minst 30 år, for hele jorda. Det kommer kalde dager i framtida også, men sjeldnere." },
    { regel: "Årsak: Vi slipper ut klimagasser. Virkning: Jorda blir varmere, isen på land smelter, havet stiger, og været blir villere. Svar: kutte utslipp *og* tilpasse seg, og gjøre det sammen.", navn: "Klimaendringene på tre linjer" }
  ], oppg: [
    { grad: 1, sp: "Kutte utslipp eller tilpasse seg? Skriv K eller T. a) sykle til trening b) bygge høyere brygge c) kaste mindre mat d) varsle om flom e) bytte ut kull med vindkraft", svar: "a) K, b) T, c) K, d) T, e) K" },
    { grad: 2, sp: "Les av diagrammet fra Mauna Loa. a) Omtrent hvor mye CO₂ var det i lufta i 1990? b) Mellom hvilke to tiår steg det med mest: 1960 til 1970 eller 2010 til 2020?", svar: "a) Omtrent 354 deler per million. b) 2010 til 2020 (omtrent 24 mot 9). Økningen går altså raskere nå." },
    { grad: 3, sp: "Forklar for en på 4. trinn hvorfor Gerd måtte måle breen både i mai og i september, og hvorfor det ikke er nok å måle ett år.", linjer: 4, svar: "For eksempel: I mai måler man hvor mye snø som kom om vinteren. I september ser man hvor mye som smeltet. Da vet man om breen vokste eller krympet det året. Men ett år kan være uvanlig. Først når man har målt i mange år, ser man om breen virkelig er i ferd med å forsvinne." },
    { grad: 4, sp: "«Norge er så lite at det ikke har noe å si hva vi gjør.» Skriv et svar på påstanden der du bruker minst to tall fra delkapitlet.", linjer: 5, svar: "For eksempel: Det er sant at Norge bare står for en liten del av utslippene i verden. Men hver nordmann slipper i snitt ut 6,6 tonn CO₂, tre ganger så mye som en inder. Hvis alle små land tenkte slik, ville ingen gjøre noe, og sammen er de ganske store. Norge har dessuten lovet minst 55 prosent kutt innen 2030, og var i 2025 kommet til 14 prosent." },
    { grad: 5, sp: "Kommunen din har råd til bare *ett* av tiltakene nedenfor i år. Velg, begrunn valget med fem til åtte setninger, og nevn minst én ulempe ved det. a) solceller på skolen b) større rør som tar unna styrtregn c) gratis buss for ungdom", linjer: 7, svar: "For eksempel: Jeg velger b. Vi har hatt flom i sentrum to ganger på fem år, og det koster mye å reparere etterpå. Rørene hjelper alle som bor der. Ulempen er at de ikke kutter noen utslipp, så vi gjør ikke noe med årsaken. Solceller kutter litt utslipp og sparer penger over tid, men hjelper ikke når det regner. Gratis buss kan gjøre at færre blir kjørt, men bare hvis bussen går ofte nok. (Alle tre kan velges hvis du begrunner godt.)" }
  ] },
  /* ---------- 2B ---------- */
  { navn: "En krakk på tre bein", ferd: ["sf7-baerekraft"], km: "KM14692", inn: [
    `Tilbake på stasjonen er Gunnar i gang med å regne. Det koster kommunen rundt 300 000 kroner i året bare å holde taket tett. «Billigst er å rive», sier han. «Da kan tomta selges, og det kan bygges tolv leiligheter der.»

    «Men er det bærekraftig?» spør Farah.

    «Det spørs hva du mener med det», sier Gunnar. Det har han helt rett i.`,
    `### Hva ordet betyr
    I 1987 la en gruppe som var satt ned av FN, fram rapporten «Vår felles framtid». Lederen var Gro Harlem Brundtland, som også var statsminister i Norge. Rapporten gjorde ordet **bærekraftig utvikling** kjent over hele verden. Det betyr å dekke behovene til dem som lever i dag, uten å ødelegge mulighetene for dem som kommer etter.

    Tenk på en fiskebestand. Vokser det opp 1000 fisk i året, kan du ta 900 hvert år så lenge det finnes hav. Tar du 1500, spiser du av framtida.

    ### Alle beina må holde
    Bærekraft handler om tre ting på en gang:`,
    { f: krakk(), t: "Er ett av beina for kort, velter krakken." },
    { feil: "«Bærekraft er det samme som å ta vare på naturen.»", rett: "Miljøet er ett av tre bein. En løsning som er bra for naturen, men som gjør at folk mister jobben og ikke får noe i stedet, er heller ikke bærekraftig." },
    { eks: "Ungdomsrådet prøver krakken på forslaget om å **rive stasjonen og bygge leiligheter**.", los: ["*Miljø:* Et gammelt tømmerhus blir avfall, og nytt hus krever betong og materialer. På den andre siden bygges det midt i byen, så folk kan gå til butikken, og ingen skog blir hugget.", "*Mennesker:* Tolv familier får et sted å bo. Men byen mister et hus mange er glade i, og et sted der ungdom kunne ha møttes.", "*Økonomi:* Kommunen slipper utgiftene og får penger for tomta.", "*Konklusjon:* Ett bein er sterkt, og to er usikre. Nå må de gjøre det samme med de andre forslagene før de sammenligner."] },
    `### Sytten mål for hele verden
    I 2015 ble alle landene i FN enige om 17 **bærekraftsmål** som skal nås innen 2030. De gjelder både rike og fattige land. Her er noen av dem:`,
    { tab: [["Mål", "Handler om", "Et tiltak som virker"], ["1 og 2", "Utrydde fattigdom og sult", "Skolemat: flere barn kommer på skolen og lærer mer"], ["4 og 5", "God utdanning og likestilling", "At jenter får gå på skole like lenge som gutter"], ["6", "Rent vann", "Brønner som folk i landsbyen selv kan reparere"], ["13 og 14", "Klima og liv i havet", "Fiskekvoter og mindre utslipp"], ["17", "Samarbeid for å nå målene", "At land deler penger og kunnskap"]], t: "Mål som henger sammen. Går du på skole, har du større sjanse for å slippe fattigdom." },
    `Verden ligger langt etter planen. FN regner med at bare en liten del av målene blir nådd i tide. Noe går likevel riktig vei: Færre barn dør, flere har strøm, og langt færre er ekstremt fattige enn da foreldrene dine var barn.`,
    `### Tingene våre
    En vanlig bomullsskjorte krever rundt 2 700 liter vann før den henger i butikken, mest til å dyrke bomullen. Telefonen din inneholder metaller fra gruver i mange land. **Forbruk** er det vi kjøper og bruker. Du kan ikke styre gruvene, men du kan bestemme hvor lenge telefonen skal vare. Avfall har en rangering, der det beste står øverst:`,
    { f: avfall(), t: "Pyramiden med spissen ned. Jo høyere opp, jo mindre går til spille." },
    `Legg merke til at å sortere søppel kommer på tredjeplass. **Ombruk** (samme ting en gang til) er bedre enn **gjenvinning** (materialet blir til noe nytt), fordi det nesten ikke krever energi. Og det beste er det du aldri kjøpte.

    Du kan også spørre hvem som har laget varen. **Rettferdig handel** betyr at de som dyrker kakaoen eller syr skjorta, får en lønn å leve av og trygge forhold. Noen varer er merket for å vise det.

    ### Når noe godt står mot noe annet godt
    Et **dilemma** er et valg der alle svarene har en ulempe. Skal det bygges vindmøller på fjellet? De gir strøm uten utslipp, men de tar plass fra reinen og endrer landskapet. Slike spørsmål blir ikke løst av at noen roper høyest. Det hjelper å stille fire spørsmål:
    1. Hvem får fordelene?
    2. Hvem får ulempene, og er de blitt spurt?
    3. Kan det gjøres om igjen hvis vi angrer?
    4. Finnes det en tredje løsning?`,
    { snakk: "Velg ett dilemma og bruk de fire spørsmålene: a) Skal skolen slutte med engangsbestikk hvis noen da må ansettes for å vaske opp? b) Skal det bygges hyttefelt som gir arbeid i en kommune der mange flytter? c) Skal dere få nye nettbrett når de gamle virker, men er trege?" },
    { tenk: "Ville du heller ha kjøpt en ny jakke som er laget av gjenvunnet plast, eller en brukt jakke av vanlig stoff? Hvilken er best for miljøet?", svar: "Som regel den brukte, for den finnes allerede og krever nesten ingen ny energi. Gjenvinning er bra, men det går med strøm, vann og transport for å lage noe nytt. Men hvis den brukte aldri blir brukt av deg, hjelper det lite." },
    { regel: "Bærekraftig utvikling: Dekk behovene i dag uten å ødelegge for dem som kommer. Sjekk alltid alle tre beina: miljø, mennesker og økonomi.", navn: "Krakkeprøven" }
  ], oppg: [
    { grad: 1, sp: "Hvilket bein på krakken hører setningen til? Skriv miljø, mennesker eller økonomi. a) Elva blir ren nok til å bade i. b) Kafeen gir ni nye jobber. c) Alle barna får lære å svømme.", svar: "a) miljø, b) økonomi, c) mennesker" },
    { grad: 2, sp: "Du har en genser som er blitt for liten. Skriv fire ting du kan gjøre med den, og sett dem i rekkefølge fra best til dårligst for miljøet.", linjer: 4, svar: "For eksempel: 1) La en yngre søster eller venn arve den, eller selg den brukt. 2) Sy den om til noe annet du bruker. 3) Levere den i tekstilinnsamling, så stoffet kan gjenvinnes. 4) Kaste den i restavfallet, der den blir brent." },
    { grad: 3, sp: "Prøv krakken på forslaget om å gjøre Grenfoss stasjon om til ungdomshus og museum. Det koster 14 millioner kroner. Skriv én eller to setninger om hvert bein.", linjer: 6, svar: "For eksempel: Miljø: Huset blir brukt videre, så det trengs lite nytt materiale. Men det må isoleres, for gamle hus bruker mye strøm. Mennesker: Ungdom får et sted å være, og byen tar vare på historien sin. Økonomi: Det er dyrt, og pengene må tas fra noe annet, for eksempel veier eller skoler." },
    { grad: 4, sp: "En kommune vil bygge ny skole på dyrka mark, fordi det er billigst. Bruk de fire spørsmålene om dilemmaer, og skriv et råd til kommunen.", linjer: 7, svar: "For eksempel: 1) Elevene og kommunen får fordelene. 2) Bonden og framtidige mennesker som trenger mat, får ulempene. Bonden må spørres. 3) Nei, god matjord som er bygd ned, er nesten umulig å få tilbake. 4) Kanskje kan den gamle skolen bygges ut, eller skolen kan bygges i flere etasjer på en tomt der det alt er asfalt. Rådet mitt er å undersøke den tredje løsningen først." },
    { grad: 5, sp: "Noen mener at rike land må slutte å bruke stadig mer for at verden skal bli bærekraftig. Andre mener at vekst og ny teknologi er det som løser problemene. Forklar begge synene så godt at de som mener det, ville ha nikket. Skriv til slutt hva du selv tror, og hvorfor.", linjer: 8, svar: "For eksempel: Det første synet: Jorda har grenser. Hvis alle skulle bruke like mye som oss, trengs det mer enn vi har, så noen må bruke mindre. Det andre synet: Vekst har løftet milliarder ut av fattigdom, og penger og forskning har gitt oss solceller, vaksiner og biler uten eksos. Selv tror jeg at vi trenger noe av begge deler, for teknologi hjelper bare hvis vi ikke samtidig dobler forbruket." }
  ] },
  /* ---------- 2C ---------- */
  { navn: "Hvalen, og hva land kan få til sammen", km: "KM14692", inn: [
    `Bak på Peders billett står det bare «Hvalen». Haldis har funnet en side til fra ham, skrevet hjemme på gården om høsten 1931.`,
    { f: F.kilde("I våres var vi 41 kokerier i isen, og 29 av dem var norske. Aldrig har det været tat så meget hval. Nu er lagrene fulle av olje som ingen vil kjøpe, og hele flåten ligger i oplag. Jeg har søkt på kraftverket.\n\nJeg tænker på at vi mot slutten av turen måtte lete i dagevis efter en blåhval. Det første året så vi dem hver time.", { slag: "dagbok", hvem: "Peder", naar: "oktober 1931", tenkt: true }) },
    `Peder er oppdiktet, men tallene hans stemmer. Hvalolje ble brukt til margarin og såpe. I sesongen 1930/31 ble det tatt rundt 40 000 hval i Antarktis, flere enn noen gang før. Norge var størst. Prisen på olje falt sammen, og neste sesong ble den norske flåten liggende hjemme. Så begynte det igjen, med stadig flere land.`,
    { f: F.soyler([["Før fangsten", 200, "bla"], ["Tidlig i\n1970-årene", .4, "rod"], ["Rundt\n2026", 4, "gronn"]], { over: true, steg: 50, d: -1, enhet: "tusen dyr" }), t: "Antarktisk blåhval, det største dyret som noen gang har levd. Tallene er anslag fra forskere. Søylen for 1970-årene er 400 dyr, så liten at den nesten ikke synes." },
    `### Hvorfor stoppet ingen?
    Alle visste at det ble færre hval. Likevel fortsatte de. Se det fra rederiets side: Lar *vi* en hval svømme, tar det neste skipet den. Da er det best å ta den selv. Når alle tenker slik, går det galt for alle.

    Dette mønsteret finnes overalt der noe er felles og ingen eier det: fisk i havet, beitemark, ren luft. Løsningen er nesten alltid den samme. De som bruker det felles godet, må bli enige om regler, noen må måle, og noen må kontrollere.`,
    { gjor: "Fire spillere, en skål med 20 knapper (fisken) og en pose med minst 30 til. I hver runde tar alle samtidig 0, 1, 2 eller 3 knapper, uten å snakke sammen. Etterpå dobles det som er igjen i skålen, men det kan aldri bli mer enn 20. Spill ti runder, eller til skålen er tom. Tell hvor mange dere fikk til sammen. Spill så en gang til, men nå får dere snakke sammen og lage regler først. Hva skjedde med summen?", navn: "Fiskespillet" },
    `### Det virket
    I 1946 ble hvalfangstlandene enige om en felles kommisjon, **IWC**. Den satte kvoter, men de var altfor høye. Først midt i 1960-årene ble blåhvalen fredet, og noen fortsatte å fange den ulovlig. Fra 1986 ble det stans i all fangst for salg. Nå øker den antarktiske blåhvalen med noen få prosent i året. Den er fortsatt langt fra like tallrik som før, men den er her.

    Et annet eksempel er ozonlaget, som beskytter oss mot farlig stråling fra sola. I 1985 fortalte forskere at det var blitt et hull i det over Antarktis. Årsaken var gasser fra blant annet kjøleskap og spraybokser. To år senere ble landene enige om **Montrealprotokollen**, som steg for steg forbød gassene. Alle land i verden er med, og ozonlaget er i ferd med å bli helt igjen.

    Hva hadde disse sakene felles? Forskere målte. Det fantes noe annet å bruke i stedet. Landene lagde regler, og reglene ble kontrollert.`,
    { visste: "Norge fanger fortsatt vågehval, en mindre hvalart, og har reservert seg mot stansen fra 1986. De som er for, sier at det finnes over hundre tusen vågehval i våre havområder, at bestanden tåler det, og at kjøttet er mat med lite utslipp. De som er mot, sier at hvalen kan lide når den blir skutt, at de fleste land har sluttet, og at få spiser kjøttet. Hva mener du, og hva trenger du å vite mer om?", navn: "To syn på vågehval" },
    `### Slik undersøker du en global utfordring
    En **global utfordring** er et problem som ikke stopper ved grensene, og som ingen land kan løse alene. Klima, plast i havet, pandemier og flukt er eksempler. Når du skal undersøke en slik sak, hjelper det å følge fem trinn:
    1. **Velg og avgrens.** «Vann» er for stort. «Hvorfor mangler mange i verden trygt drikkevann?» går an å svare på.
    2. **Finn årsakene.** Let etter flere enn én.
    3. **Finn konsekvensene.** Hvem blir rammet, og hvordan? Tenk på alle tre beina på krakken.
    4. **Foreslå løsninger på tre nivåer:** hva kan jeg gjøre, hva kan kommunen eller staten gjøre, og hva må landene gjøre sammen?
    5. **Presenter.** Si det viktigste først, vis ett godt tall eller kart, og oppgi kildene.`,
    { eks: "Farah prøver oppskriften på **trygt drikkevann**.", los: ["*Avgrense:* Hvorfor mangler mange trygt drikkevann hjemme, og hva hjelper?", "*Årsaker:* Fattigdom, tørke, krig som ødelegger rør, og byer som vokser fortere enn vannverket. FN sier at rundt én av fire mennesker i verden, 2,1 milliarder, manglet trygt drikkevann hjemme i 2024.", "*Konsekvenser:* Barn blir syke av skittent vann. Mange steder er det jenter som henter vannet, og de mister skoletimer. Altså både helse, likestilling og økonomi.", "*Løsninger:* Jeg: støtte en organisasjon som borer brønner, og fortelle andre om det. Staten: gi bistand til vannverk. Land sammen: avtaler om elver som renner gjennom flere land.", "*Presentere:* Hun velger ett tall (én av fire), ett kart og ett eksempel fra en landsby, og skriver kildene nederst."] },
    { regel: "Et felles gode trenger felles regler, målinger og kontroll. Når du foreslår løsninger, så tenk på tre nivåer: jeg, kommune og stat, land sammen.", navn: "Når noe tilhører alle" },
    { f: H.notat("2 av 8 billetter.\n\nPeder: reiste for å tjene penger. Gerd: reiste for å finne ut noe.\n\nDen i luka spurte ALLTID hvorfor. Er det det tavla handler om? Hvorfor folk reiser?\n\nFarah tror at B. er en forkortelse for «billettluka». Tollef tror det er et navn.", "15. september") }
  ], oppg: [
    { grad: 2, sp: "I en innsjø er det 800 fisk, og hvert år kommer det 200 nye. Fem fiskere deler sjøen. a) Hva skjer med antallet hvis hver av dem tar 30 fisk i året? b) Hva skjer hvis hver tar 50? c) Alle øker til 60. Hvor mange fisk er igjen etter fem år?", svar: "a) De tar 150, så det blir 50 flere hvert år. b) De tar 250, så det blir 50 færre hvert år. c) De tar 300, og det blir 100 færre hvert år. Etter fem år er det 300 igjen." },
    { grad: 3, sp: "Bruk diagrammet over blåhvalen. a) Omtrent hvor mange ganger flere blåhval er det nå enn tidlig i 1970-årene? b) Omtrent hvor mange prosent er det av antallet før fangsten? c) En avis skriver «Blåhvalen er reddet». Hva svarer du?", linjer: 3, svar: "a) Omtrent ti ganger flere (4 000 mot 400). b) 4 av 200 er 2 prosent, altså bare to av hundre. c) For eksempel: Den er på bedring, men langt fra trygg. Det tar lang tid, for en blåhval får bare én unge hvert andre eller tredje år." },
    { grad: 4, sp: "Landene klarte å bli kvitt gassene som ødela ozonlaget på noen tiår. Med klimagassene går det mye tregere. Finn minst to grunner til forskjellen.", linjer: 4, svar: "For eksempel: Ozongassene ble laget av få firmaer og brukt til få ting, og det fantes andre gasser som kunne erstatte dem. Olje, kull og gass brukes til nesten alt: strøm, biler, varme og fabrikker. Noen land tjener mye på å selge dem, og de som har sluppet ut minst, må ofte betale like mye for å bytte." },
    { grad: 1, sp: "Hva er et felles gode som ingen eier alene? Skriv ja eller nei. a) fisken i havet b) sykkelen din c) lufta vi puster i d) en isbod på torget e) ozonlaget", svar: "a) ja, b) nei, c) ja, d) nei, e) ja" },
    { grad: 2, sp: "Sett i rekkefølge. a) Landene lager Montrealprotokollen. b) Ozonlaget begynner å bli helt igjen. c) Forskere måler et hull i ozonlaget. d) Kjøleskap og spraybokser slipper ut skadelige gasser.", svar: "d, c, a, b" },
    { grad: 3, sp: "Forklar hvorfor et rederi kunne fortsette med hvalfangst selv om alle der visste at hvalen ble borte. Hva måtte til for at de skulle slutte?", linjer: 4, svar: "Hvis ett rederi sluttet, ville de andre ta hvalen, og rederiet ville bare tape penger. Derfor nyttet det ikke at én sluttet alene. Alle måtte bli enige om de samme reglene, og noen måtte kontrollere at reglene ble fulgt." },
    { grad: 4, sp: "Velg en global utfordring, for eksempel plast i havet, matsvinn, smittsomme sykdommer eller tap av regnskog. Følg de fire første trinnene i oppskriften, og skriv stikkord til hvert.", linjer: 9, svar: "For eksempel plast i havet. Avgrense: Hvordan havner plast i havet, og hvordan kan det bli mindre? Årsaker: mye engangsplast, mangel på søppelhenting mange steder, tapt fiskeutstyr. Konsekvenser: dyr setter seg fast eller spiser det, det blir småbiter i maten, strender må ryddes. Løsninger: jeg bruker flaske om igjen, kommunen henter og sorterer, landene lager felles regler om hvilken plast som kan lages." },
    { grad: 5, sp: "Lag en presentasjon på to minutter eller en plakat om utfordringen du undersøkte. Den skal ha en åpning som får folk til å lytte, ett tall med kilde og årstall, én årsak, én konsekvens og ett forslag på hvert av de tre nivåene. Skriv åpningen og avslutningen her.", linjer: 7, svar: "For eksempel: Åpning: «Tenk deg at du må gå en halvtime for hver bøtte vann. Hver dag. Før skolen.» Avslutning: «Jeg kan ikke bore en brønn i Etiopia. Men jeg kan be politikerne mine om at Norge hjelper til. Det tok meg ti minutter å skrive brevet.» Sjekk at tallet har kilde og årstall, og at forslagene henger sammen med årsakene." }
  ] }
  ],
  sam: ["Klimagasser holder på varmen rundt jorda. Når vi brenner kull, olje og gass, blir det mer CO₂ i lufta, og jorda blir varmere.", "Vær er i dag. Klima er mønsteret over minst 30 år.", "Oppvarmingen gir høyere hav, mer tørke noen steder og kraftigere regn andre steder. De som har sluppet ut minst, rammes ofte hardest.", "Vi må både kutte utslipp og tilpasse oss. I Parisavtalen fra 2015 samarbeider nesten alle land.", "Bærekraftig utvikling er å dekke behovene i dag uten å ødelegge for dem som kommer etter. Den står på tre bein: miljø, mennesker og økonomi.", "Unngå avfall først, bruk om igjen, og gjenvinn så. Et dilemma er et valg der alle svarene har ulemper.", "Hvalen og ozonlaget viser at land kan løse store problemer sammen når noen måler, det finnes regler, og reglene blir kontrollert."]
}
]];
}
