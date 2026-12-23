/* Naturfag 6, kapittel 7 (En tidel av hjernen): hjernen og nervene, hvordan hjernen gjetter, og puberteten.
   Skilt nr. 150: «Vi bruker bare en tidel av hjernen.» M.F.: «Hva gjør resten, da?» Plansje nr. 153 lå gjemt: «Ikke for barn.» M.F.: «Det er jo barna som trenger den!»
   «bokstvaene» i 7B er skrevet feil med vilje. Notat 7 om nummer 47: blindprøven i 6B (forventning er en feilkilde). Notat 8: kladden til brevet fra Magnhild Fonn, 13 år, 14. august 1934. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, klump, NOTAT, diagram } = BOKER["natur-6"].v;
const HUD1 = "#e9b48c", HUD2 = "#a86b42";
// Linjalen som faller: en som slipper, og en som griper
const linjal = () => { const lin = (x, y) => R(x - 17, y, 34, 218, "#ffe08a", 2, 2.6) + seri(31, i => strek(`M${x - 17} ${y + 212 - i * 6.8}h${i % 5 ? 7 : 14}`, S, i % 5 ? 1.1 : 1.8)) + [0, 10, 20, 30].map(n => TX(x + 7, y + 212 - n * 6.8 + (n ? 5 : 1), n, { s: 12.5 })).join("");
  const slipp = (x, y) => P(`M${x - 118} ${y - 12}C${x - 80} ${y - 16} ${x - 60} ${y - 22} ${x - 34} ${y - 16}L${x + 22} ${y - 12}C${x + 32} ${y - 10} ${x + 32} ${y + 4} ${x + 22} ${y + 5}L${x - 14} ${y + 6}C${x - 30} ${y + 26} ${x - 60} ${y + 30} ${x - 118} ${y + 26}Z`, HUD1, 2.8);
  const bak = (x, y, g) => P(`M${x + 120} ${y - 16}C${x + 80} ${y - 22} ${x + 40} ${y - 34} ${x - 6 - g} ${y - 20}C${x - 26 - g} ${y - 14} ${x - 26 - g} ${y + 4} ${x - 8 - g} ${y + 4}C${x + 24} ${y - 4} ${x + 50} ${y + 6} ${x + 120} ${y + 30}Z`, HUD2, 2.8);
  const tom = (x, y, g) => P(`M${x + 78} ${y + 34}C${x + 50} ${y + 30} ${x + 30} ${y + 22} ${x + 12 + g} ${y + 14}C${x - 2 + g} ${y + 8} ${x + 4 + g} ${y - 8} ${x + 20 + g} ${y - 6}C${x + 44} ${y - 2} ${x + 60} ${y + 2} ${x + 84} ${y - 2}Z`, HUD2, 2.8);
  const erme = (x, y, v, f) => R(x, y, 46, 74, f, 6, 2.8);
  return fig(700, 330, bak(170, 268, 14) + lin(170, 40) + slipp(166, 52) + tom(170, 268, 14) + erme(14, 24, 0, "#5b7fc9") + erme(280, 236, 0, "#3f9b6a") + erme(650, 130, 0, "#3f9b6a") + strek("M192 252H276", "#c0391f", 2.4, 'stroke-dasharray="6 5"') + TX(120, 322, "1. Fingrene er åpne ved 0.", { s: 18 }) + bak(540, 162, 0) + lin(540, 82) + tom(540, 162, 0) + pil(470, 60, 470, 140, "#c0391f", 5) + TX(540, 322, "2. Les av ved fingrene.", { s: 18 }) + TX(456, 46, "slipp!", { s: 18, f: "#c0391f" }), "Linjalprøven. Til venstre holder en person linjalen, og en annen har åpne fingre ved null. Til høyre er linjalen grepet, og avstanden leses av ved fingrene", 580); };
// To synsbedrag: like store sirkler og like grå firkanter
const bedrag = () => { const krans = (x, y, n, r, a, f) => seri(n, i => C(x + a * Math.cos(i * 2 * Math.PI / n), y + a * Math.sin(i * 2 * Math.PI / n), r, f, 0)); return fig(700, 224, krans(100, 104, 6, 28, 66, "#6d7fb8") + C(100, 104, 22, "#f08a00", 0) + krans(272, 104, 8, 9, 38, "#6d7fb8") + C(272, 104, 22, "#f08a00", 0) + TX(186, 216, "A", { s: 20 }) + R(396, 26, 148, 156, "#2c2f3a", 0, 0) + R(544, 26, 148, 156, "#e9ebf0", 0, 0) + R(445, 79, 50, 50, "#8b8f9b", 0, 0) + R(593, 79, 50, 50, "#8b8f9b", 0, 0) + TX(544, 216, "B", { s: 20 }), "To bilder. A: to oransje sirkler, den ene omgitt av store blå sirkler og den andre av små. B: to grå firkanter, den ene på mørk bunn og den andre på lys", 580); };
// Telleprøven: hvor mange tegn er det i hver rute?
const telle = () => { const rad = (y, L, t) => TX(12, y + 34, t, { s: 21, a: "start" }) + L.map(([c, n], i) => R(52 + i * 80, y, 72, 54, "#fffdf5", 5, 2.2) + TX(88 + i * 80, y + 36, Array(n).fill(c).join(" "), { s: 21 })).join(""); return fig(700, 132, rad(4, [["x", 3], ["x", 1], ["x", 4], ["x", 2], ["x", 3], ["x", 4], ["x", 1], ["x", 2]], "A") + rad(72, [["2", 3], ["4", 1], ["3", 4], ["1", 2], ["4", 3], ["1", 4], ["3", 1], ["4", 2]], "B"), "To rader med åtte ruter. I rad A står det ett til fire kryss i hver rute. I rad B står det ett til fire tall i hver rute, og tallene er andre enn antallet", 600); };
// Dominorekka som modell av et signal
const domino = () => fig(640, 134, strek("M10 120H630", "#8a5a34", 6) + seri(12, i => { const v = Math.max(0, 62 - i * 15); return G(56 + i * 46, 118, 1, R(0, -66, 13, 66, i < 5 ? "#ffd23f" : "#cfe0ff", 2, 2.6), v); }) + pil(330, 26, 430, 26, "#c0391f", 5) + TX(270, 32, "signalet", { s: 18, f: "#c0391f" }), "En rekke dominobrikker der de første har falt. En pil viser at fallet går videre mot høyre", 520);
// To jenter som ender like høye
const hoyde = () => diagram({ x: [9, 17, 1], y: [120, 175, 10], xn: "alder (år)", yn: "høyde (cm)", serier: [{ navn: "Ida", f: "#c0391f", sted: [11.2, 157], p: [[9, 136], [10, 143], [11, 151], [12, 158], [13, 163], [14, 165], [15, 166], [16, 167], [17, 167]] }, { navn: "Nora", f: "#2f6fe0", sted: [13.1, 147], p: [[9, 131], [10, 136], [11, 141], [12, 147], [13, 154], [14, 161], [15, 165], [16, 167], [17, 167]] }], alt: "Graf over høyden til Ida og Nora fra 9 til 17 år. Ida vokser fort tidlig, og Nora vokser fort to år senere. Begge blir 167 centimeter", b: 560, h: 330, maks: 500 });
// Hva et ja er
const ja = () => fig(700, 124, [["Frivillig", "Ingen maser,\ntruer eller lokker.", "#cfe0ff"], ["Tydelig", "Stille eller «vet ikke»\ner ikke et ja.", "#ffe2bd"], ["Kan tas tilbake", "Et ja i går gjelder\nikke i dag.", "#d3f0d8"]].map(([t, u, f], i) => R(6 + i * 234, 6, 220, 110, f, 14, 3) + TX(116 + i * 234, 40, t, { s: 20 }) + TX(116 + i * 234, 68, u, { s: 16, v: 500 })).join(""), "Tre felt om hva et ja er: Frivillig, tydelig, og det kan tas tilbake", 600);
// Kladden til brevet
const brev = () => { const L = ["Tindvik, 14. august 1934", "", "Herr professor!", "Jeg heter Magnhild Fonn og er tretten år. I går gjette", "jeg ved Tindbreen og fant en sten i grusen foran isen.", "Den er ikke større enn en kålrot, men så tung at jeg", "måtte hvile fire ganger på veien hjem.", "En magnet henger fast i den. Den ligner ikke på noen", "annen sten her oppe. Læreren sier det er slagg fra", "bruket, men hvem bærer slagg opp til en bre?", "Kan De si meg hva det er?", "Ærbødigst  M. Fonn"]; return fig(620, 400, P("M14 10L604 4L610 388L8 394Z", "#f7edd2", 2.8, "#8d6f3a") + P("M8 200L608 196", "none", 1.6, "#d9c79a") + L.map((t, i) => TX(i ? (i === L.length - 1 ? 330 : 40) : 330, 44 + i * 29, t, { s: 20.5, v: 400, serif: true, a: "start", f: "#4b5163", k: 'font-style="italic"' })).join(""), "Et gammelt brev skrevet med blyant: " + L.filter(Boolean).join(" "), 540); };
BOKER["natur-6"].mer = [...(BOKER["natur-6"].mer || []), () => [

/* ==================== 7 HJERNEN OG KROPPEN ==================== */
{ navn: "En tidel av hjernen", f: skilt(150, "Menneskets hjerne", ["Vi bruker bare en tidel av den."], ["Hva gjør resten, da?  M.F."]),
  laer: ["forklare hvordan hjernen, ryggmargen og nervene samarbeider med resten av kroppen", "skille mellom en refleks og en handling du bestemmer", "forklare hvordan hjernen gjetter, og hvorfor det er en feilkilde", "gjøre rede for forandringene i puberteten, i kroppen og i følelsene", "vite hva grenser og samtykke er, og hvem du kan snakke med"],
  inn: [
    `Dette skiltet har kommet for seint. Det hang ikke bare i Tindvik. Påstanden om «en tidel» har stått i bøker, blader og reklame i rundt hundre år, og mange tror på den ennå.

M.F. stiller igjen det spørsmålet en forsker ville stilt. Hvis ni deler bare lå der, hva skulle de være godt for? Og hvordan kunne man sjekke det?

Bak plansjen med hjernen finner Zahra en annen plansje, rullet sammen og knytt igjen med hyssing. Noen har ikke villet henge den opp. Vi kommer til den.`
  ],
  del: [
  { navn: "Nettet i kroppen", ferd: ["nf6-nerver"], antall: 1, km: "KM13835", inn: [
    `Akkurat nå leser du. Øynene fanger opp mørke streker, hjernen gjør dem om til ord, og hånda blar om. Samtidig puster du, holder balansen og fordøyer mat uten å tenke på det. Alt dette styres av **nervesystemet**.`,
    { f: F.bilde("nervesystem", { navn: true, anim: false }), side: true },
    `Det har tre hoveddeler:

- **Hjernen** tar imot beskjeder, husker, bestemmer og sender ut nye.
- **Ryggmargen** er en tykk bunt med nerver inne i ryggraden. Den er hovedveien mellom hjernen og kroppen.
- **Nervene** går ut til hver finger og tå. Noen bærer beskjeder *inn* om det du sanser. Andre bærer beskjeder *ut* til musklene.

### Cellene som snakker sammen

Nettet er bygd av **nerveceller**. Hjernen har omtrent 86 milliarder av dem. En nervecelle har korte greiner som tar imot, og én lang tråd som sender videre.

Signalet er elektrisk, men det går ikke som strømmen i en kobbertråd. Det hopper bortover tråden ved at bitte små ladde partikler slippes inn og ut gjennom hinnen rundt den. Ved enden slipper cella ut et stoff som får neste celle til å sende videre. De raskeste signalene går med over 100 meter i sekundet. Det er mer enn 360 kilometer i timen.`,
    { f: F.bilde("nervecelle", { navn: ["dendritt", "kropp", "akson", "myelin", "ende"], anim: false }), stor: true, t: "Dendrittene tar imot. Aksonet er tråden signalet går langs. Myelin er et fettlag som gjør at signalet går fortere." },
    { eks: "Du slår stortåa i dørkarmen. Berøringen sendes med 75 meter i sekundet, men den dumpe smerten bare med 1 meter i sekundet. Det er 1,5 meter fra tåa til hjernen. Når kommer de fram?", los: ["Tid er strekning delt på fart.", "Berøringen: $1{,}5:75=0{,}02$ sekunder.", "Smerten: $1{,}5:1=1{,}5$ sekunder.", "Derfor rekker du å tenke «å nei, nå kommer det» før det gjør skikkelig vondt. Det finnes raskere smertenerver også, og de sender det første, skarpe stikket."] },
    `### Hver del har sin jobb

Ulike områder i hjernen er ekstra gode på hver sin ting. Men nesten alt du gjør, bruker mange på en gang. Når du tar imot en ball, må synet, balansen, planene og bevegelsene samarbeide på under et sekund.`,
    { f: F.bilde("hjernekart", { navn: true, anim: false }), stor: true },
    `### Hva gjør resten, da?

Nå kan vi svare M.F. Vi vet at vi bruker hele hjernen, fordi tre slags bevis peker samme vei:

1. **Bilder av hjernen i arbeid.** Fra 1990-tallet har forskere kunnet se hvilke deler som bruker mest oksygen. I løpet av et døgn er alle i bruk, også når du sover.
2. **Skader.** Det finnes knapt et sted i hjernen som kan ødelegges uten at noe blir vanskeligere.
3. **Energi.** Hjernen er en liten del av kroppen, men bruker rundt en femdel av energien når en voksen hviler. Kroppen ville neppe betalt så mye for noe som ikke var i bruk.

### Når det haster: reflekser

Tar du på en varm plate, er hånda borte før du har kjent at det er varmt. Beskjeden rekker ikke å gå opp til hjernen og ned igjen. **Ryggmargen** svarer selv. En slik rask, automatisk bevegelse er en **refleks**.`,
    { f: F.bilde("refleks", { navn: ["sanse", "sansenerve", "marg", "beveg", "muskel", "hjerne"], anim: false }), side: true },
    `Følg veien på tegningen: fra huden, langs **sansenerven** til ryggmargen, og ut igjen langs **bevegelsesnerven** til muskelen. Hjernen får beskjed litt etterpå, og først da sier du au.

Blunking og hosting er også reflekser. De styres fra hjernestammen, nederst i hjernen.

Å gripe en ball er *ikke* en refleks. Da må hjernen se, bestemme og sende beskjed. Det tar lengre tid, og det kan øves opp.`,
    { tenk: "Legen banker deg under kneet med en liten hammer, og leggen spretter. Er det en refleks? Hvorfor tror du legen gjør det?", svar: "Ja. Signalet går til ryggmargen og rett tilbake til lårmuskelen, uten at du bestemmer det. Legen får vite om nervene og ryggmargen virker som de skal." },
    `### Kroppen er ett lag

Ingen del av kroppen arbeider alene. Når du løper til bussen, sier hjernen fra til beinmusklene. Musklene trenger mer oksygen og sukker. Da puster du fortere, hjertet slår raskere, og blodet frakter det dit det trengs. Huden svetter så du ikke blir for varm. Og alt meldes tilbake til hjernen, som justerer.

### Øving, søvn og hjelm

Når du øver, blir forbindelsene mellom nervecellene sterkere. Det er som en sti i skogen: Jo oftere noen går der, jo lettere blir den å følge. Mye av arbeidet gjør hjernen mens du **sover**. De fleste mellom 6 og 13 år trenger 9 til 11 timer.

Hjernen er myk som fast gelé. Bruk **hjelm** når du sykler og står på ski. Slår du hodet hardt og blir kvalm, svimmel, trøtt eller rar, må du stoppe det du holder på med og si fra til en voksen med en gang.`,
    { feil: "Mange tror at noen lærer best med øynene og andre best med ørene.", rett: "Folk kan *like* ulike måter best. Men når forskere har testet det, lærer ikke de som er «øretyper», bedre av å høre. Alle lærer bedre av å bruke flere måter, hente stoffet fram fra hukommelsen, og øve litt flere dager på rad." },
    { gjor: "**Du trenger:** to personer og en linjal på 30 cm.\n\n**Hypotese:** Blir du raskere med øving? Skriv hva du tror, og hvorfor.\n\n1. Den ene holder linjalen i toppen. Den andre har tommel og pekefinger åpne rundt nullpunktet, uten å røre.\n2. Den som holder, slipper uten å si fra. Den andre griper så fort som mulig.\n3. Les av centimeteren rett over fingrene. Gjør det ti ganger, og bytt.\n4. Regn ut gjennomsnittet av de tre første og de tre siste.\n\n**Forklaring:** Jo kortere linjalen falt, jo raskere var du. Tabellen viser tiden. Øyet, hjernen, ryggmargen og musklene må alle være med.\n\n**Feilkilder:** Hva om den som slipper, rører litt på hånda først?", navn: "Forsøk: hvor rask er du?", f: linjal() },
    { tab: [["Linjalen falt", "5 cm", "10 cm", "15 cm", "20 cm", "25 cm", "30 cm"], ["Tid (sekunder)", "0,10", "0,14", "0,17", "0,20", "0,23", "0,25"]], t: "Regnet ut fra hvor fort ting faller." },
    { gjor: "**Du trenger:** 20 dominobrikker eller like trebiter, og en stoppeklokke.\n\n1. Still opp brikkene i rekke, og velt den første.\n2. Prøv med større og mindre avstand. Når går «signalet» fortest?\n3. Ta bort én brikke midt i rekka. Hva skjer?\n\n**Forklaring:** Dette er en **modell** av et nervesignal. Forskere bruker modeller for å tenke om noe de ikke kan se rett på.\n\n- **Likt:** Signalet går videre fra ledd til ledd, bare én vei, og enten går det helt fram, eller så går det ikke.\n- **Ulikt:** Finn minst to ting selv.", navn: "Forsøk: et signal av brikker", f: domino() }
  ], oppg: [
    { grad: 1, sp: "Refleks eller ikke?\n\na) Du blunker når noe kommer mot øyet.\n\nb) Du rekker opp hånda.\n\nc) Du hoster når noe setter seg i halsen.\n\nd) Du sparker en ball.", svar: "a) refleks, b) ikke, c) refleks, d) ikke" },
    { grad: 2, sp: "Sett i riktig rekkefølge det som skjer når du trår på en tegnestift: *muskelen trekker foten opp – sansecella i huden merker stikket – du sier au – signalet kommer til ryggmargen – signalet går ut til muskelen*.", svar: "Sansecella merker stikket → signalet kommer til ryggmargen → signalet går ut til muskelen → muskelen trekker foten opp → du sier au" },
    { grad: 3, sp: "Bruk tabellen for linjalprøven. Ravna griper linjalen ved 20 cm før øving og ved 15 cm etterpå.\n\na) Hvor mye raskere er hun blitt?\n\nb) Hun sykler 5 meter i sekundet. Hvor langt kommer hun på reaksjonstida si før øving?", svar: "a) 0,20 − 0,17 = 0,03 sekunder. b) 5 · 0,20 = 1 meter. Så langt sykler hun før hun begynner å bremse." },
    { grad: 4, sp: "Finn to ting der dominomodellen er *ulik* et ekte nervesignal, og én ting som gjør den nyttig likevel.", linjer: 3, svar: "Ulikt, for eksempel: Brikkene må reises igjen for hånd, mens nervecella er klar igjen på et øyeblikk. Signalet i nerven er elektrisk, ikke et fall. Nerven sender mange signaler i sekundet. En nervecelle er koblet til tusenvis av andre. Nyttig: Den viser at beskjeden går videre selv om ingenting flytter seg hele veien, og at et brudd stopper alt." },
    { grad: 5, sp: "En nettbutikk selger et kosttilskudd: «Vekk de 90 prosentene av hjernen du ikke bruker!» Skriv et svar på 4–6 setninger. Bruk minst to av bevisene, og forklar hvorfor påstanden er god reklame selv om den er gal.", linjer: 6, svar: "Et godt svar viser til for eksempel bilder av hjernen i arbeid, at skader nesten hvor som helst merkes, og at hjernen bruker en femdel av energien. Påstanden selger fordi den lover noe alle ønsker seg: at vi har skjulte krefter som er lette å få tak i." }
  ] },

  { navn: "Hjernen gjetter", km: "KM13850 KM13834 KM13833", inn: [
    `Se på bildene. I A: Hvilken oransje sirkel er størst? I B: Hvilken av de små firkantene er lysest?`,
    { f: bedrag(), stor: true },
    `Mål sirklene med linjal. De er like store. Dekk til bakgrunnen i B med to papirark, så bare de små firkantene synes. De er like grå.

Du kan *vite* det og likevel *se* det galt. Øynene dine er det ingenting i veien med. Det er hjernen som tolker.

### Hvorfor gjetter den?

Fra øynene kommer det en flom av beskjeder hele tida. Hjernen har ikke tid til å regne ut alt på nytt. Den sammenligner med det som er rundt, og med det den har sett før, og gjetter på hva som er mest sannsynlig. Som regel er det lurt. En grå ting i skyggen *er* ofte lysere enn den ser ut.

Slik er det med de andre sansene også. Du hører navnet ditt i et støyende rom. Suppa smaker mer av tomat når den er rød. Og du leser *riktig* ord selv om bokstvaene står litt feil. Så du det?`,
    { tenk: "Når månen står rett over horisonten, ser den kjempestor ut. Et bilde viser at den er like stor som når den står høyt. Hva sier det om hvor «feilen» sitter?", svar: "Den sitter i hjernen, ikke på himmelen. Nær horisonten sammenligner vi med trær og hus og oppfatter månen som større. Et kamera sammenligner ikke." },
    `### Vi ser det vi venter å se

Hjernen gjetter ut fra det vi *venter*. Det er en feilkilde som forskere må ta på alvor. Den heter **forventning**.

Rundt 1904 var det en hest i Tyskland som het Hans. Den kunne regne! Eieren spurte «hva er tre pluss fire?», og Hans stampet sju ganger. Mange lærde folk undersøkte den uten å finne juks. Så prøvde psykologen Oskar Pfungst noe nytt: Han lot noen spørre som *ikke kunne svaret selv*. Da kunne ikke hesten det heller.

Hans leste kroppene til dem som så på. Når den var kommet til riktig tall, slappet folk av og rørte litt på hodet, og da stanset den. Eieren visste det ikke selv, og han lurte ingen. Men *forventningen* hans var med i forsøket.`,
    { regel: "I en **blindprøve** vet ikke den som svarer, hva som er hva. Da kan ikke forventningen påvirke svaret. Når den som *spør* heller ikke vet det, heter det dobbelt blindt. Slik testes nye medisiner.", navn: "Blindprøve" },
    { eks: "Tobias sier at han kan smake forskjell på to slags eplejuice. Hvordan kan klassen finne ut om det stemmer?", los: ["**Blindt:** Zahra heller opp i ti like begre der han ikke ser det, og skriver ned hva som er i hvert. Tobias får dem i tilfeldig rekkefølge. Den som serverer, vet heller ikke hva som er hva.", "**Hva gir gjetning?** Gjetter han bare, får han omtrent 5 av 10 riktige.", "**Resultat:** Tobias får 6 av 10.", "**Slutning:** Det er for nær 5 til at vi kan si at han smaker forskjell. Det betyr ikke at han *ikke* kan det. Med 30 riktige av 40 ville vi vært mye sikrere."] },
    NOTAT(7, "Vi *vil* så gjerne at nummer 47 skal være en meteoritt. Det er et problem, for da er det lett å bare se det som passer.\n\nDerfor lagde vi en blindprøve. Oddny skrev ut 20 nærbilder av overflater: ti av slagg, ni av kjente jernmeteoritter og ett av nummer 47, bare med tall på. 6B hadde aldri hørt om klumpen vår. De skulle dele bildene i to bunker etter hva som lignet på hverandre.\n\n24 elever sorterte. **21 av dem la nummer 47 sammen med meteorittene.** Hadde de bare gjettet, ville det blitt rundt 12."),
    { feil: "Mange tror at de som lar seg lure av synsbedrag, er lette å lure.", rett: "Nesten alle blir lurt av de samme bildene, også forskerne som har laget dem. Det kommer av måten hjernen arbeider på. Det som skiller, er om du *måler* når det er viktig." },
    { gjor: "**Du trenger:** figuren under, en stoppeklokke og minst fem personer.\n\nDu skal si *hvor mange* tegn det er i hver rute, så fort du kan. Ikke si hva som står der.\n\n1. Skriv en hypotese: Går rad A eller rad B fortest?\n2. Ta tiden på rad A og så på rad B.\n3. La halvparten av personene begynne med B. Hvorfor er det lurt?\n4. Regn ut gjennomsnittet for hver rad.\n\n**Forklaring:** Du har lest tall så ofte at hjernen gjør det av seg selv. I rad B må den stoppe det ene svaret for å slippe fram det andre, og det tar tid.", navn: "Forsøk: når hjernen kommer i veien", f: telle() },
    { gjor: "**Du trenger:** et eple, en pære, ei gulrot og litt rå kålrot, skrelt og kuttet i like små terninger av en voksen. Spør om allergi først.\n\n1. Lag en tabell med plass til fem personer.\n2. Hver person har bind for øynene og holder seg for nesa. De smaker på én bit om gangen, i tilfeldig rekkefølge, og gjetter.\n3. Gjør det på nytt uten å holde seg for nesa.\n\n**Resultat:** Tell riktige med og uten nese.\n\n**Forklaring:** Tunga kjenner bare noen få ting: søtt, surt, salt, bittert og umami. Resten av smaken er egentlig lukt.", navn: "Forsøk: smak uten nese" }
  ], oppg: [
    { grad: 1, sp: "Hva er en blindprøve? Forklar med egne ord.", svar: "En prøve der den som skal svare, ikke vet hva som er hva, så forventningen ikke kan påvirke svaret." },
    { grad: 2, sp: "Hvordan fant Pfungst ut at hesten Hans ikke kunne regne?", svar: "Han lot noen spørre som ikke kunne svaret selv. Da fikk ikke hesten hjelp av bevegelsene deres, og den svarte feil." },
    { grad: 3, sp: "I blindprøven med de 20 bildene la 21 av 24 elever nummer 47 sammen med meteorittene.\n\na) Hvor mange prosent er det?\n\nb) Hvorfor var det viktig at 6B ikke hadde hørt om klumpen?", svar: "a) 21 : 24 = 0,875, altså 87,5 %. b) Hadde de visst hva 6A håpet på, kunne de lagt den dit for å være greie, eller fordi de ventet det." },
    { grad: 4, sp: "En reklame sier: «9 av 10 synes at vår såpe lukter best!» Skriv fire spørsmål du ville stilt om undersøkelsen.", linjer: 4, svar: "For eksempel: Hvor mange ble spurt? Hvem var de? Visste de hvilken såpe som var hvilken? Hva ble den sammenlignet med? Hvem betalte for undersøkelsen? I hvilken rekkefølge luktet de?" },
    { grad: 5, sp: "Planlegg en blindprøve som kan vise om folk kjenner forskjell på vann fra springen og vann på flaske. Skriv hva du endrer, hva du måler, hva du holder likt, hvor mange prøver du tar, og hva du ville godtatt som bevis.", linjer: 7, svar: "Endre: hva slags vann. Måle: antall riktige svar. Likt: temperatur, begre, mengde, lys. Tilfeldig rekkefølge, og den som serverer, vet ikke hva som er hva. Minst 20 prøver, gjerne med flere personer. Gjetning gir omtrent halvparten riktig, så 11 av 20 er ikke nok, mens 18 av 20 er et sterkt tegn." }
  ] },

  { navn: "Plansjen som var gjemt", ferd: ["nf6-pubertet"], antall: 1, inn: [
    { f: skilt(153, "Kroppen i puberteten", ["Plansje, 1958. Ikke for barn."], ["Det er jo barna som trenger den!  M.F."], { b: 700 }) },
    `Da skiltet ble skrevet, var det mange voksne som ikke ville snakke om dette. Barn fikk mens uten å vite hva det var, og trodde de var syke. Gutter gikk rundt med spørsmål de ikke turte å stille. M.F. hadde rett: Det er tryggere å vite.

**Puberteten** er årene da kroppen forandrer seg fra barn til voksen. Alle går gjennom den, i sitt eget tempo.

### Det begynner i hjernen

Under hjernen sitter en kjertel på størrelse med ei ert: **hypofysen**. En dag begynner den å sende ut mer av noen stoffer som heter **hormoner**. Et hormon er en beskjed som går med blodet. Beskjeden kommer fram til eggstokkene hos jenter og testiklene hos gutter, og de lager sine egne hormoner: mest **østrogen** hos jenter og mest **testosteron** hos gutter. Alle har litt av begge.`,
    { f: F.bilde("hormoner", { navn: ["hypofyse", "eggstokk", "testikkel"], anim: false }) },
    `Nervene sender raske beskjeder til ett bestemt sted, som en telefonsamtale. Hormonene er langsomme og når hele kroppen, som et oppslag på torget. Derfor skjer det så mye forskjellig på en gang.

De fleste jenter merker de første tegnene mellom 8 og 13 år, og de fleste gutter mellom 9 og 14. Det er et stort spenn. I en vanlig 6. klasse er noen midt i det, og andre har ikke begynt. Begge deler er helt vanlig, og det går ikke an å skynde på eller bremse.`,
    { f: F.bilde("pubertet", { navn: true, anim: false }), stor: true },
    `### For alle

- Du får en **vekstspurt**. Noen vokser 8–10 cm på ett år. Hender og føtter vokser ofte først, så det er ikke rart om du snubler litt.
- Du får **hår** under armene, rundt kjønnsorganene og på beina.
- **Svetten** lukter mer enn før. En dusj og rene klær er nok, og mange begynner å bruke deodorant.
- Talgkjertlene i huden lager mer fett. Tetter det seg i en pore, blir det en **kvise**. Vask ansiktet mildt, og la kvisene være i fred. Plager de deg mye, finnes det god hjelp.`,
    { f: F.bilde("hud", { navn: ["haar", "pore", "talg", "svette", "overhud"], anim: false }) },
    `### Bryster og mens

Hos jenter begynner **brystene** å vokse. Ofte kommer det ene først, og det kan være litt ømt. Hoftene blir bredere.

Et par år senere kommer **mensen**. I Norge får de fleste den når de er 12 eller 13, men alt fra 10 til 15 er vanlig. Slik henger det sammen: Omtrent en gang i måneden modnes et egg i en eggstokk og går ut i egglederen. Livmoren gjør klar et mykt lag, **slimhinnen**, i tilfelle egget blir befruktet og skal vokse til et barn. Blir det ikke det, trengs ikke laget. Det løsner og kommer ut gjennom skjeden sammen med litt blod.`,
    { f: F.bilde("livmor", { navn: ["eggleder", "eggstokk", "egg", "slimhinne", "skjede"], anim: false }) },
    `Mensen varer vanligvis 3 til 8 dager. De første årene kommer den ofte ujevnt. **Bind**, **menstruser**, **tamponger** eller **menskopp** tar imot blodet. Mange har litt vondt i magen, og varme eller bevegelse kan hjelpe. Er det så vondt at du må være hjemme fra skolen, skal du si fra. Det finnes hjelp mot det.

Alle bør vite om mens, også de som aldri får den. Da er det lettere å være en god venn når noen trenger et bind eller en genser å knytte rundt livet.

### Stemme og sædceller

Hos gutter vokser testiklene først, og så penis. **Testiklene** begynner å lage **sædceller**. Penis kan bli stiv av seg selv, også når det ikke passer, og noen får **sædutløsning** mens de sover. Begge deler er vanlig og ingenting å skamme seg over.

Strupehodet vokser, og stemmebåndene blir lengre. Lange strenger gir dypere tone, akkurat som på en gitar. Mens det skjer, kan stemmen sprekke midt i en setning. Etter noen måneder går det over. Noen gutter blir litt ømme eller hovne bak brystvortene en stund. Det er også vanlig og går som regel over av seg selv.`,
    { f: hoyde(), stor: true, t: "Ida og Nora er like gamle." },
    { eks: "Hva forteller grafen om Ida og Nora?", los: ["**Avlesing:** Da de var 12, var Ida 158 cm og Nora 147 cm. Forskjellen var 11 cm.", "**Når vokste de fortest?** Ida vokste 8 cm fra 10 til 11 år. Nora vokste 7 cm fra 12 til 13 og 7 cm fra 13 til 14.", "**Til slutt:** Begge ble 167 cm.", "**Slutning:** Den som er tidlig ute, blir ikke alltid høyest. Du kan ikke se på en tolvåring hvor høy hen blir."] },
    { feil: "Mange tror at noe er galt hvis de er først eller sist i klassen.", rett: "Noen må være først, og noen må være sist. Det betyr nesten alltid bare at kroppen har sin egen klokke. Er du urolig, eller har du ikke merket noe når du er rundt 14, kan du spørre helsesykepleier eller lege. De har fått spørsmålet mange ganger før." },
    { visste: "I 1860-årene var jenter i Norge i gjennomsnitt mellom 15 og 16 år da de fikk mensen. I dag er de knapt 13. Forskerne tror at bedre mat og bedre helse er en viktig grunn." },
    { gjor: "**Du trenger:** en gitar, eller fire gummistrikker spent over en åpen boks.\n\n**Hypotese:** Hva gir dypest tone: en lang eller en kort streng? En tykk eller en tynn?\n\n1. Klimpre på en strikk. Hold så fingeren på midten, og klimpre igjen.\n2. Sammenlign en tykk og en tynn strikk som er strammet omtrent likt.\n3. Legg fingrene lett på halsen, og syng en lys og en dyp tone. Kjenn skjelvingen.\n\n**Forklaring:** Bruk det du fant, til å forklare hvorfor stemmen blir dypere når stemmebåndene vokser.", navn: "Forsøk: hvorfor stemmen blir dypere" }
  ], oppg: [
    { grad: 1, sp: "Skriv tre forandringer som skjer med *alle* i puberteten.", svar: "For eksempel: vekstspurt, hår under armene og rundt kjønnsorganene, mer svette, kviser, følelser som svinger" },
    { grad: 2, sp: "Hvorfor kalles et hormon en beskjed? Hvor kommer den første beskjeden fra?", svar: "Hormonet er et stoff som går med blodet og får deler av kroppen til å gjøre noe. Den første beskjeden kommer fra hypofysen, under hjernen." },
    { grad: 3, sp: "Forklar hva mens er, med ordene *eggstokk, livmor, slimhinne* og *skjede*.", linjer: 3, svar: "Et egg modnes i en eggstokk. Livmoren lager en myk slimhinne i tilfelle egget blir befruktet. Skjer ikke det, løsner slimhinnen og kommer ut gjennom skjeden sammen med litt blod." },
    { grad: 4, sp: "Bruk grafen over Ida og Nora.\n\na) Når er forskjellen størst?\n\nb) På hvor mange år vokser Nora fra 141 til 165 cm? Hvor mye er det i gjennomsnitt per år?", svar: "a) Ved 12 år: 158 − 147 = 11 cm. b) Fra 11 til 15 år, altså 4 år. 24 : 4 = 6 cm per år" },
    { grad: 5, sp: "Skriv det nye skiltet til plansjen fra 1958. Det skal passe for en på 11 år, være riktig og gjøre leseren tryggere. Bruk høyst 60 ord.", linjer: 6, svar: "Et godt skilt sier hva puberteten er, at den starter med hormoner, at tidspunktet varierer mye, og hvor man kan spørre. Tonen er rolig, uten vitser på noens bekostning." }
  ] },

  { navn: "Sint, glad og helt din egen", km: "KM13849", inn: [
    `Inne i den sammenrullede plansjen lå det et ark til. Det er tynt, brettet to ganger og skrevet med blyant. Zahra kjenner igjen bokstavene før hun har lest ett ord.`,
    { f: brev(), stor: true },
    NOTAT(8, "M.F. er **Magnhild Fonn**. Hun var 13 år da hun fant nummer 47. Navnet står også i lønningsbøkene: «M. Fonn, renhold.»\n\nLæreren hennes i 1934 var ung og ny i bygda. Han het Krag.\n\nBrevet er en kladd. Vi vet ennå ikke om hun sendte det, eller om hun fikk svar. På baksida står det, med de samme bokstavene: *Mor sier jeg er blitt så sint i det siste. Jeg er ikke bare sint. Jeg har rett også.*"),
    `Les den siste linja en gang til. Magnhild var tretten og midt i puberteten. Det er lett å si «det er bare hormonene». Men følelser har grunner.

### Hvorfor følelsene svinger

Du kan være glad, rasende og trist på samme dag, og ikke helt vite hvorfor. Det er flere grunner:

- **Hormonene** virker på hjernen også.
- Delen av hjernen som reagerer med **følelser**, blir mer følsom. Delen som planlegger og bremser, helt foran i panna, er først ferdig når du er godt over 20.
- **Livet** forandrer seg. Venner, skole, forventninger og kroppen blir nytt på en gang.
- Mange får for lite **søvn**, og da er alt vanskeligere.

Det betyr ikke at følelsene er feil. Sinne kan fortelle at noe er urettferdig. Men en følelse er ikke det samme som en *handling*. Du velger ikke å bli sint, men du kan velge hva du gjør. En vanlig regel er å vente til pulsen har roet seg før du svarer, enten det er ansikt til ansikt eller i en melding.`,
    { snakk: "Magnhild hadde rett, men ingen hørte på henne. Hva kunne læreren ha svart, selv om han var uenig? Hva kan dere si til en venn som er sint for noe dere ikke forstår?" },
    `### Å bli glad i noen

I puberteten blir mange **forelsket**. Det kan være i en jente eller en gutt, og noen blir det ikke før mye senere, eller nesten aldri. Alt er like riktig. **Seksualitet** handler om kroppen, følelser, nærhet og hvem man blir glad i. Den er din egen. Ingen har rett til å mase om den, spre rykter om den eller gjøre narr av den.

Det er også helt vanlig å ha spørsmål. Helsesykepleier på skolen har taushetsplikt om det meste, og på **ung.no** svarer fagfolk på spørsmål fra unge.

### Kroppen din er din

Du bestemmer over kroppen din. Det gjelder en klem fra en slektning, kiling som er blitt for mye, og alt annet. Når noen vil ta på deg, må de ha et ja. Et slikt ja heter **samtykke**.`,
    { f: ja() },
    `Det går begge veier. Du må også ha et ja før du tar på andre, og før du tar eller deler et bilde av dem. Er du usikker, spør du. Et nei trenger ingen forklaring.

**Ingen har lov til å ta på kjønnsorganene dine, få deg til å ta på deres, vise deg seksuelle bilder eller be om bilder av kroppen din.** Når en voksen eller en eldre ungdom gjør det mot et barn, er det et **overgrep**. Det er ulovlig, og det er **aldri din skyld**, heller ikke hvis du ikke sa nei, hvis du har fått gaver, eller hvis det er lenge siden. Gjør et annet barn noe slikt, skal du også si fra.

En lege eller helsesykepleier kan trenge å undersøke deg. Da skal de forklare hvorfor, og du kan ha med en voksen du stoler på.

Si fra til en voksen du stoler på: hjemme, på skolen, hos helsesykepleier eller noen andre. Blir du ikke hørt av den første, sier du det til en til.

Du kan også ringe **Alarmtelefonen for barn og unge, 116 111**. Det er gratis, og noen tar telefonen hele døgnet. Er det akutt fare, ringer du politiet på **112**.`,
    { feil: "Noen tror at man må si ja hvis man har sagt ja før, eller hvis man er kjærester.", rett: "Et ja gjelder bare akkurat det og akkurat da. Du kan ombestemme deg midt i. Den som bryr seg om deg, stopper." },
    { tenk: "To venner på 12 år har byttet passord «fordi vi stoler på hverandre». Den ene vil ha sitt for seg selv igjen, men er redd for å såre. Hva kan hen si?", svar: "For eksempel: «Jeg stoler på deg. Men jeg vil ha passordet mitt for meg selv, og det gjelder alle.» Tillit er ikke at andre får se alt. Det er lov å bytte passord uten å forklare det." },
    { gjor: "**Du trenger:** ei lita bok og fem minutter om dagen i ei uke.\n\n1. Skriv ned tre ting hver kveld: hvor mange timer du sov natta før, om du var ute eller i bevegelse, og et tall fra 1 til 5 for hvordan dagen var.\n2. Etter ei uke ser du etter mønstre. Er det noe som følges ad?\n3. Hva kan du *ikke* si noe sikkert om etter bare sju dager?\n\n**Husk:** To ting som følges ad, trenger ikke være årsak og virkning. Kanskje sov du dårlig *fordi* dagen var vond, ikke omvendt. Tallene er dine. Du trenger ikke vise dem til noen.", navn: "Undersøkelse: ei uke med følelser" },
    { gjor: "Klassen lager en eske med lokk. Alle legger i minst ett ark med et spørsmål om puberteten, uten navn. Den som ikke har noe spørsmål, skriver «ingen spørsmål», så ingen kan se hvem som skrev hva.\n\nLæreren eller helsesykepleier leser gjennom først og svarer på alle. Avtal reglene sammen før dere begynner: Ingen gjetter hvem som har spurt. Ingen ler av et spørsmål. Ingen må fortelle noe om seg selv.", navn: "Lag en spørsmålseske" }
  ], oppg: [
    { grad: 1, sp: "Hva er telefonnummeret til Alarmtelefonen for barn og unge, og når kan du ringe?", svar: "116 111. Noen tar telefonen hele døgnet, og det er gratis." },
    { grad: 2, sp: "Er dette samtykke? Begrunn.\n\na) «Kan jeg få en klem?» «Ja, gjerne!»\n\nb) «Kan jeg legge ut bildet av deg?» «Eh, jeg vet ikke …»\n\nc) «Du lot meg låne genseren i går, så jeg tok den i dag også.»", svar: "a) Ja, det er frivillig og tydelig. b) Nei, «vet ikke» er ikke et ja. c) Nei, et ja i går gjelder ikke i dag." },
    { grad: 3, sp: "Forklar forskjellen på en følelse og en handling. Lag ett eksempel.", linjer: 3, svar: "En følelse kommer av seg selv, og den er ikke riktig eller gal. En handling er noe du velger å gjøre. Eksempel: Du kan bli sjalu når en venn er sammen med andre (følelse), men du velger om du sier det rolig eller sprer rykter (handling)." },
    { grad: 4, sp: "Zahra sier: «Følelsene i puberteten kommer bare av hormoner.» Hva stemmer, og hva mangler?", linjer: 4, svar: "Det stemmer at hormonene virker på hjernen. Men hjernen er også under ombygging, livet forandrer seg, og lite søvn gjør det verre. Følelser har ofte gode grunner, slik Magnhild hadde." },
    { grad: 5, sp: "Bruk brevet til Magnhild. Skriv opp det hun *observerer*, og det hun *slutter*. Hvilke av bevisene hennes er de samme som gruppa i 6A har funnet? Hva var hun den første som la merke til?", linjer: 6, svar: "Observerer: funnet i grusen foran breen, liten, men svært tung, en magnet henger fast, ligner ikke på annen stein der. Slutter: Det er neppe slagg, for ingen bærer slagg opp til en bre. Gruppa har funnet det samme om tettheten (tung for størrelsen), jernet og stedet. Hun så alt i 1934 at stedet ikke passet med forklaringen om slagg." }
  ] }
  ],
  sam: ["Nervesystemet er **hjernen, ryggmargen og nervene**. De raskeste signalene går med over 100 meter i sekundet.", "Vi bruker **hele** hjernen. Bilder, skader og energibruk viser det samme.", "En **refleks** går via ryggmargen eller hjernestammen, uten at du bestemmer det.", "Hjernen gjetter ut fra det den venter. **Blindprøver** hindrer at forventningen lurer oss.", "Puberteten starter med **hormoner** fra hypofysen, til ulik tid hos alle.", "**Mens** er slimhinnen fra livmoren som løsner når egget ikke er befruktet.", "Følelser har grunner, og **du bestemmer over kroppen din**. Et ja er frivillig, tydelig og kan tas tilbake.", "Overgrep er aldri barnets skyld. **116 111** er åpent hele døgnet."] }
]];
}
