/* Biologi 1, kapittel 7: Styring og balanse. Nerver, hormoner, homeostase og livsstil.
   Ekte: svampaktige hull (vakuoler) i hjernevev er det klassiske funnet ved prionsykdom (Veterinærinstituttet),
   fangstmyopati er en kjent følge av langvarig jaging av hjortedyr, og obduksjonen av den første villreinsimla i Nordfjella
   viste revner i muskler, væske i lungene og lungebetennelse med fôrrester.
   Tallene i søvnundersøkelsen er regnet ut med linjalfallformelen t = sqrt(2d/g) og en egen korrelasjonsutregning (r = -0,86). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser } = BOKER["biologi-1"].v;
const hjernevev = () => { const b = 640, rute = (x, t, hull) => { let u = R(x, 46, 230, 180, "#f4ece4", 10, 2) + TX(x + 115, 32, t, { s: 18 });
    let fro = 7; const rnd = () => (fro = (fro * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 52; i++) u += C(x + 16 + rnd() * 198, 60 + rnd() * 152, 4.2, "#c7b19a", 0);
    for (let i = 0; i < hull; i++) u += C(x + 30 + rnd() * 170, 72 + rnd() * 128, 9 + rnd() * 9, "#ffffff", 1.6, "#b9a68f");
    return u; };
  return fig(b, 256, rute(50, "friskt hjernevev", 0) + rute(360, "etter lang tids sykdom", 16) + TX(320, 248, "Hullene er små blærer i nervecellene og i vevet mellom dem.", { s: 17 }),
    "To ruter med hjernevev: den ene jevn, den andre med mange små hull", 620); };
const sovnpunkt = () => diagram({ x: [5, 9.5, 1], y: [180, 220, 10], xn: "søvn natta før (timer)", yn: "reaksjonstid (ms)", b: 540, h: 300, L: 60,
  serier: [{ p: [[5.5, 217], [6, 209], [7, 193], [7.5, 202], [8, 191], [8.5, 187], [9, 193]], f: LILLA, linje: false }],
  alt: "Et punktdiagram med sju målinger: kort søvn gir høyere reaksjonstid, men punktene ligger ikke på en rett linje" });
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 7 STYRING OG BALANSE ==================== */
{ navn: "Styring og balanse", f: F.bilde("nervesystem", { navn: true }),
  laer: ["forklare hvordan et nervesignal oppstår og går videre i en synapse", "gjøre rede for hva hormoner er, og hvorfor bare noen celler svarer", "forklare homeostase med sensor, styringssenter og effektor", "beskrive hvordan temperatur og blodsukker reguleres", "vurdere hvordan søvn, aktivitet, mat, stress og rusmidler virker inn på reguleringen"],
  inn: [
    `En kropp som bare består av organer, er en maskin uten fører. Noe må måle, sammenligne og gripe inn. Det gjøres på to måter: med nerver, som er raske og presise, og med hormoner, som er langsommere og når alle.

Dette kapitlet handler om styringen, og om hva som skjer når den svikter.

Det er også her sykdommen i Nordfjella hører hjemme. Prionsykdom er en nervesykdom. Det som til slutt tar livet av dyret, er at nerveceller dør.`,
    { f: hjernevev(), t: "Hjernevev med og uten langvarig prionsykdom. Hullene er grunnen til at sykdommen kalles spongiform, av latin for svamp." },
    `Navnet på gruppen sykdommer sier det: *transmissible spongiforme encefalopatier*. Overførbare svampaktige hjernesykdommer. Vi tar hele veien dit i kapittel 8. Først må vi vite hva en nervecelle er, og hvorfor det betyr noe at den forsvinner.`
  ],
  del: [
  { navn: "Nervesystemet", ferd: ["bi1-nerver"], antall: [2, 1, 1, 1, 1], inn: [
    `En nervecelle er bygd for én ting: å sende et signal langt og fort.`,
    { f: F.bilde("nervecelle", { navn: true }), t: "Dendritter tar imot, cellekroppen summerer, aksonet sender." },
    `### Hvilepotensialet

I hvile er innsiden av en nervecelle omkring −70 mV i forhold til utsiden.`,
    { tab: [["Ion (mmol/L)", "Utenfor", "Inni"], ["Na⁺", "145", "12"], ["K⁺", "4", "140"], ["Cl⁻", "110", "10"]] },
    `Natrium-kalium-pumpen bruker ATP på å holde disse forskjellene ved like. Den sender tre Na⁺ ut for hver to K⁺ inn.

I hvile slipper membranen K⁺ mye lettere gjennom enn Na⁺. Derfor lekker litt K⁺ ut, og med det forsvinner positiv ladning. Det er mest denne lekkasjen som gjør innsiden negativ.

Cellen er altså ladet, som et batteri, og energien ligger i forskjellene over membranen. Du kjenner igjen prinsippet fra kapittel 3: Konsentrasjonsforskjeller er lagret energi.

### Aksjonspotensialet`,
    { f: F.bilde("aksjonspotensial", { navn: true }), t: "Spenningen over membranen under et aksjonspotensial." },
    `1. Stimuleringen gjør innsiden mindre negativ. Når den når **terskelen** på omkring −55 mV, skjer resten av seg selv.
2. Natriumkanalene åpner seg. Na⁺ strømmer inn, og innsiden blir positiv. Det er **depolarisering**.
3. Natriumkanalene lukkes, kaliumkanalene åpner seg, og K⁺ strømmer ut. Det er **repolarisering**.
4. Pumpen rydder opp etterpå.

Alt dette tar et par millisekunder.

Et aksjonspotensial er alltid like stort. Det er **alt eller ingenting**. Hvordan skiller du da et lett trykk fra et hardt? Ved at sterk stimulering gir flere signaler per sekund, og at flere celler blir med. Styrke er altså kodet som frekvens, ikke som størrelse.

Rett etter et signal er det en kort **refraktærtid** der cellen ikke kan fyre igjen. Det er grunnen til at signalet bare går én vei langs aksonet.

### Fart

**Myelin** er et fettlag som isolerer aksonet. Signalet hopper mellom innsnøringene i stedet for å gå jevnt, og farten kan bli over 100 m/s. Uten myelin er farten omkring 1 m/s.

Ved multippel sklerose angriper immunforsvaret myelinet. Signalene går saktere eller stopper, og det gir utfall som varierer med hvor skaden sitter.

### Synapsen`,
    { f: F.bilde("synapse", { navn: true }), t: "Signalet går kjemisk over spalten mellom to celler." },
    `Mellom to nerveceller er det en spalte. Når signalet når endeknoppen, åpnes kalsiumkanaler, blærer smelter sammen med membranen og tømmer **signalstoff** ut. Stoffet binder seg til reseptorer på neste celle.

Noen synapser **fremmer** og andre **hemmer**. En nervecelle kan ha tusenvis av synapser og summerer alt den får inn, før den avgjør om terskelen nås.

Det er her svært mange legemidler og rusmidler virker: ved å etterligne et signalstoff, blokkere en reseptor eller hindre at stoffet ryddes vekk.

### Reflekser og det autonome`,
    { f: F.bilde("refleks", { navn: true }), t: "Refleksbuen går via ryggmargen. Hjernen får beskjed etterpå." },
    `De fleste **reflekser** kobles i ryggmargen, og de er raskere enn noe som må innom hjernen. Noen kobles i hjernestammen, for eksempel pupillen som trekker seg sammen i lys.

Det **autonome** nervesystemet styrer det du ikke bestemmer. **Sympatikus** gjør kroppen klar til innsats: raskere puls, mer blod til musklene, utvidede pupiller, mindre fordøyelse. **Parasympatikus** gjør det motsatte: hvile og fordøyelse.

### Når nervevevet skades

Nervevev er noe av det kroppen reparerer dårligst. Nerveceller i hjernen deler seg i liten grad, og det som er tapt, blir i hovedsak ikke erstattet. Derfor er hjerneskader varige på en annen måte enn et brudd i et bein.

Hjernen har likevel reserver. Andre celler kan ta over oppgaver, og nettverk kan kobles om. Det er derfor et dyr med prionsykdom kan se friskt ut lenge etter at tapet har begynt, og hvorfor forandringen så kommer forholdsvis raskt når reservene er brukt opp.

Hvilke tegn som kommer først, følger av hvor skaden sitter. Skade i lillehjernen og hjernestammen gir uvant gange og dårlig koordinasjon, og skade i områder som styrer frykt og årvåkenhet, gir dyr som ikke flykter.`,
    { feil: "Signalet går som strøm i en ledning, hele veien.", rett: "Langs aksonet går det som en elektrisk bølge, men over synapsen går det kjemisk, med et signalstoff over en spalte. Det bytter altså språk underveis." },
    { eks: "Hvorfor er det en fordel at hånden trekkes bort fra noe varmt før du kjenner at det er varmt?", navn: "Tiden det tar", los: ["**Veien i refleksen:** sansecelle i huden, inn til ryggmargen, koblingscelle, ut til muskelen. Tre eller fire celler.", "**Veien til bevisstheten:** opp gjennom ryggmargen, gjennom flere koblinger i hjernen, og ut igjen.", "**Tidsforskjellen:** Refleksen bruker omkring 0,1 sekund. En bevisst reaksjon bruker gjerne 0,2 sekunder eller mer, siden ledningsavstanden og antallet synapser er større.", "**Hvorfor det betyr noe:** Skaden på huden øker med tiden. Et tidels sekund kortere kontakt er mindre vevsskade.", "**Prisen:** Refleksen kan ikke vurdere situasjonen. Den slipper også gjenstanden du holder, enten det er en kjele eller noe du helst ikke vil miste."] }
  ], oppg: [
    { grad: 1, sp: "Hva skjer i disse fire trinnene?\na) terskelen nås\nb) depolarisering\nc) repolarisering\nd) refraktærtid", svar: "a) Spenningen når omtrent −55 mV, og natriumkanalene åpner seg.\nb) Na⁺ strømmer inn, og innsiden blir positiv.\nc) K⁺ strømmer ut, og spenningen går tilbake mot hvileverdien.\nd) En kort periode der cellen ikke kan fyre på nytt." },
    { grad: 2, sp: "Forklar hvorfor et hardt trykk kjennes sterkere enn et lett trykk, når alle aksjonspotensialer er like store.", svar: "Styrken kodes som frekvens og antall. Sterk stimulering gir flere aksjonspotensialer per sekund i hver nervecelle, og den aktiverer i tillegg flere nerveceller. Hjernen tolker mange signaler per sekund fra mange celler som sterkt trykk." },
    { grad: 3, sp: "Hvorfor går signalet bare én vei langs aksonet, selv om membranen er lik i begge retninger?", svar: "På grunn av refraktærtiden. Rett bak bølgen er natriumkanalene inaktive og kan ikke åpnes igjen med en gang. Da kan ikke signalet gå tilbake dit det kom fra, og det eneste stedet terskelen kan nås, er framover.\nI tillegg går signalet bare én vei over synapsen, fordi signalstoffet finnes i endeknoppen og reseptorene på den andre siden." },
    { grad: 4, sp: "Et stoff hindrer at et signalstoff ryddes bort fra synapsen etter bruk. Hva skjer med signaloverføringen, og hvorfor kan virkningen avta hvis stoffet brukes ofte over tid?", svar: "Signalstoffet blir liggende lenger i spalten og binder seg til reseptorene flere ganger. Virkningen på den neste cellen blir sterkere og varer lenger enn normalt.\nBrukes stoffet ofte, svarer cellen med å redusere antall reseptorer, eller gjøre dem mindre følsomme. Det kalles toleranse, og er en form for homeostase: Cellen motvirker en vedvarende endring.\nFølgen er at det trengs mer for å få samme virkning, og at den normale signaloverføringen blir svakere enn før når stoffet ikke er der." },
    { grad: 5, sp: "Et dyr mister gradvis nerveceller i lillehjernen og i hjernestammen. Beskriv hvilke tegn som kan komme, i hvilken rekkefølge, og forklar hvorfor det tar lang tid før noe er synlig.", svar: "Eksempel: Først vil ingenting være synlig, fordi hjernen har reserver. Gjenværende celler og nettverk tar over oppgavene til dem som faller fra, og atferden ser normal ut.\nEtter hvert kommer tegn som krever presisjon: litt stivere gange, ujevn bevegelse, vansker med å snu raskt. Lillehjernen finjusterer bevegelser, og den jobben tåler minst tap.\nSenere kommer det som styres av hjernestammen og nærliggende områder: endret årvåkenhet, mindre skyhet, problemer med å svelge, og til slutt sterkt nedsatt allmenntilstand.\nGrunnen til at det tar tid, er at tapet må være stort nok til å overgå reservene. Derfor ser kurven ut som en lang flat strekning etterfulgt av et bratt fall. Det gjør sykdommen vanskelig å oppdage tidlig, og det er grunnen til at prøver fra lymfeknuter er mer nyttige enn å se på dyret." }
  ] },

  { navn: "Hormoner", ferd: ["bi1-hormoner"], antall: [2, 1, 1, 1, 1], inn: [
    `Et **hormon** er et signalstoff som lages i en kjertel, går ut i blodet og virker på målceller andre steder i kroppen.`,
    { f: F.bilde("hormoner", { navn: true }), t: "Kjertlene og noen av hormonene de lager." },
    `Blodet frakter hormonet overalt, men bare celler med riktig **reseptor** svarer. Prinsippet er det samme som i kapittel 3: Signalet treffer alle, og mottakeren avgjør.

### To typer`,
    { tab: [["", "Peptidhormon", "Steroidhormon"], ["løses i", "vann", "fett"], ["reseptor", "på membranen", "inne i cellen"], ["virkning", "ofte rask", "langsom, varer"], ["eksempel", "insulin", "kortisol"]] },
    `Peptidhormoner kommer ikke gjennom membranen og må bruke en reseptor på utsiden og et budstikkesystem på innsiden. Steroidhormoner er fettløselige, går rett gjennom og virker på genene. Derfor tar de lengre tid, og derfor varer virkningen lenger.

Dette er grunnen til at insulin må settes med sprøyte eller penn: Det er et protein, og det ville blitt fordøyd i magen.

### Kjeder og brems

**Hypofysen** er på størrelse med en ert og styrer mange andre kjertler. Selv styres den av **hypothalamus**, som ligger rett over.

For stoffskiftet er kjeden slik:`,
    { f: flytkort([["hypothalamus\nTRH", "#dbe8f5"], ["hypofysen\nTSH", "#e4dcef"], ["skjoldbrusk-\nkjertelen\ntyroksin", "#f6dccb"]], { h: 96, alt: "Hypothalamus sender TRH til hypofysen, som sender TSH til skjoldbruskkjertelen, som lager tyroksin" }), t: "Tyroksin bremser de to første trinnene. Det er negativ tilbakekobling." },
    `Når tyroksinnivået stiger, bremser det produksjonen av TRH og TSH. Når det synker, slipper bremsen. Nivået holder seg dermed jevnt uten at noen styrer det utenfra.

Skjoldbruskkjertelen trenger **jod** for å lage tyroksin. Med for lite jod lages det for lite tyroksin, bremsen uteblir, TSH stiger, og kjertelen vokser. Det er **struma**. I innlandet i Norge var dette vanlig før jod kom inn i kosten gjennom fôr til kyr og jodert salt.

### Nerver og hormoner sammen`,
    { tab: [["", "Nerver", "Hormoner"], ["fart", "millisekunder", "sekunder til dager"], ["hvem treffes", "ett bestemt sted", "alle med reseptor"], ["varighet", "stopper raskt", "varer lenger"]] },
    `Binyrene viser samspillet godt. **Adrenalin** slippes ut på beskjed fra nervesystemet og virker i løpet av sekunder: raskere puls, mer blodsukker, blod til musklene. **Kortisol** kommer gjennom en hormonkjede fra hypofysen, bruker lengre tid og virker over timer: mer glukose fra leveren, dempet immunforsvar, mindre oppbygging.

Begge er nyttige. Kortvarig stress gjør kroppen klar til innsats. Problemet oppstår når påkjenningen varer i uker, slik at kortisolnivået holder seg høyt hele tiden.

### Hvorfor hormoner tar tid å stoppe

Et nervesignal slutter i det øyeblikket det slutter. Et hormon må brytes ned.

Derfor varer uroen i kroppen i noen minutter etter at en prøve er over, selv om du vet at den er ferdig. Adrenalinet som ble sluppet ut, ligger fortsatt i blodet og binder seg til reseptorer, og det tar tid før leveren og nyrene har ryddet det bort.

Hvor lenge et hormon virker, beskrives med **halveringstiden**: tiden det tar før halvparten er borte. Adrenalin har en halveringstid på få minutter. Kortisol bruker omkring en time. Tyroksin bruker nær en uke.

Dette er verdt å vite når man leser om hormoner i nyheter eller reklame. Et stoff med lang halveringstid kan ikke justeres raskt, og virkningen av en dose kan vare lenge etter at man har sluttet å ta den.

### Når en jaget kropp gir opp

Hos ville dyr finnes en tilstand som kalles **fangstmyopati**. Den oppstår når et dyr jages lenge og ikke får ro etterpå.

Musklene arbeider uten nok oksygen, melkesyre hoper seg opp, og pH faller. Muskelceller går i stykker og slipper **myoglobin** ut i blodet. Myoglobin kan tette nyrene, og dyret kan dø timer eller døgn etterpå, selv om det slapp unna.

Dette er grunnen til at obduksjonen av den første villreinsimla i Nordfjella viste to ting samtidig: forandringer i hjernen etter lang tids sykdom, og revner i muskler og væske i lungene etter en avsluttende jaging. Det første hadde pågått i årevis. Det andre skjedde på minutter.

Når man leser en obduksjonsrapport, må man kunne skille de to.`,
    { feil: "Hormoner handler mest om puberteten.", rett: "Hormoner styrer blodsukker, vannbalanse, stoffskifte, vekst, stressrespons, søvnrytme, fordøyelse og mye annet, hele livet." },
    { eks: "En person har lavt stoffskifte. Blodprøven viser lav tyroksinverdi og høy TSH. Hva forteller det om hvor problemet sitter?", navn: "Å lese en hormonkjede", los: ["**Kjeden:** hypothalamus (TRH) → hypofysen (TSH) → skjoldbruskkjertelen (tyroksin).", "**Bremsen:** Mye tyroksin demper TSH, lite tyroksin gir mer TSH.", "**Avlesning:** TSH er høy. Hypofysen prøver altså å få opp produksjonen, og den fungerer.", "**Konklusjon:** Problemet sitter i skjoldbruskkjertelen selv, som ikke svarer på beskjeden.", "**Motsatt tilfelle:** Hadde både TSH og tyroksin vært lave, ville det pekt mot hypofysen eller hypothalamus, altså høyere opp i kjeden.", "**Prinsippet:** To verdier fra samme kjede forteller hvor bruddet er. Én verdi alene gjør ikke det."] }
  ], oppg: [
    { grad: 1, sp: "Hva er et hormon, og hvorfor svarer bare noen celler på det?", svar: "Et hormon er et signalstoff som lages i en kjertel, fraktes med blodet og virker på målceller andre steder. Bare celler som har reseptor for hormonet, kan svare på det." },
    { grad: 2, sp: "Sammenlign nerver og hormoner på tre punkter: fart, hvem som treffes og hvor lenge virkningen varer.", svar: "Fart: nerver virker på millisekunder, hormoner på sekunder til dager.\nHvem treffes: nerver treffer ett bestemt sted, hormoner alle celler med riktig reseptor.\nVarighet: nervesignalet stopper raskt, hormonvirkningen varer lenger fordi hormonet blir i blodet en stund." },
    { grad: 3, sp: "Forklar hvorfor insulin må settes med sprøyte eller penn, mens noen andre legemidler kan tas som tabletter.", svar: "Insulin er et peptidhormon, altså et protein. Tas det gjennom munnen, blir det brutt ned av syre i magesekken og av proteinspaltende enzymer i tynntarmen, og det som eventuelt blir igjen, er for stort til å tas opp.\nFettløselige stoffer, og små molekyler som tåler fordøyelsen, kan tas som tabletter fordi de overlever turen og kan passere tarmveggen." },
    { grad: 4, sp: "Forklar med negativ tilbakekobling hvorfor jodmangel kan gi forstørret skjoldbruskkjertel.", svar: "Skjoldbruskkjertelen trenger jod som byggestein i tyroksin. Med for lite jod lages det for lite tyroksin.\nTyroksin er det som normalt bremser produksjonen av TRH og TSH. Når tyroksinnivået er lavt, uteblir bremsen, og TSH stiger.\nTSH er et vekstsignal til kjertelen. Vedvarende høy TSH får kjertelen til å vokse, selv om den fortsatt ikke kan lage nok tyroksin uten jod. Resultatet er struma.\nDette viser også en begrensning ved tilbakekobling: Systemet øker innsatsen, men innsats hjelper ikke når det mangler en byggestein." },
    { grad: 5, sp: "Et dyr jages lenge og dør to døgn senere, uten synlige skader. Forklar hva som kan ha skjedd i kroppen, og hvorfor dette er viktig å vite for dem som håndterer ville dyr.", svar: "Eksempel: Under langvarig jaging arbeider musklene med for lite oksygen. Melkesyre hoper seg opp, pH i muskelcellene faller, og cellemembraner skades.\nSkadde muskelceller slipper ut myoglobin og kalium i blodet. Myoglobin filtreres i nyrene og kan tette nyrerørene, slik at nyrene svikter. Høyt kalium kan i tillegg gi uregelmessig hjerterytme.\nDyret kan derfor dø timer eller døgn etter at jagingen er over, uten ytre skader. Tilstanden kalles fangstmyopati.\nBetydningen: Alle som merker, bedøver, flytter eller jager ville dyr, må planlegge for korte forløp, rolig håndtering og tilstrekkelig hviletid etterpå. Ellers kan selve undersøkelsen være det som tar livet av dyret, og da er både dyrevelferden og dataene svekket." }
  ] },

  { navn: "Homeostase", ferd: ["bi1-homeostase"], antall: [2, 1, 1, 1, 1], inn: [
    `Ute er det 15 kuldegrader. I badstua er det 80 varmegrader. Begge steder holder kroppen seg på omtrent 37 °C.

**Homeostase** er at kroppen holder det indre miljøet innenfor snevre grenser, selv når det ytre endrer seg.`,
    { tab: [["Blir regulert", "Vanlig nivå"], ["temperatur", "omkring 37 °C"], ["blodsukker før mat", "4–6 mmol/L"], ["pH i blodet", "7,35–7,45"], ["oksygenmetning", "95–100 %"]] },
    `Legg merke til hvor smale grensene er. pH i blodet skal holde seg innenfor et område på 0,1 enheter. Faller den under 7,0 eller stiger over 7,8, er det livstruende.

### De tre delene

Alle reguleringssystemer har de samme delene:

1. En **sensor** måler.
2. Et **styringssenter** sammenligner med en ønsket verdi.
3. En **effektor** gjør noe.

Når svaret virker **mot** endringen, kalles det **negativ tilbakekobling**. Det er det samme prinsippet som i en termostat, og det samme som holdt tyroksinnivået jevnt i forrige delkapittel.`,
    { f: flytkort([["noe\nendrer seg", "#f1e3d3"], ["sensoren\nmerker det", "#dbe8f5"], ["senteret\nsammenligner", "#e4dcef"], ["effektoren\nvirker mot", "#dcead4"]], { h: 92, alt: "Fire ledd: endring, sensor, styringssenter og effektor" }), t: "Negativ tilbakekobling. Resultatet er at nivået svinger litt rundt en verdi." },
    `### Temperatur`,
    { f: F.bilde("temperatur", { navn: true }), t: "Kroppen både lager og kvitter seg med varme." },
    `**Hypothalamus** er styringssenteret. Sensorer i huden og i hypothalamus selv måler.

Er du for varm: Blodårene i huden utvider seg, slik at varme ledes ut. Svettekjertlene skiller ut væske, og fordampingen tar varme med seg. Fordamping av én liter svette fjerner omkring 2400 kJ.

Er du for kald: Blodårene i huden trekker seg sammen, slik at varmt blod holdes i kjernen. Musklene skjelver, og skjelving er muskelarbeid som ikke gjør annet enn å lage varme.

Dette forklarer også to ting fra kapittel 5: hvorfor reinen kan ligge i sterk kulde uten at stoffskiftet må øke merkbart, og hvorfor den har problemer om sommeren. Pelsen er så god at den ikke kan kvitte seg med varme på vanlig vis. Rein svetter lite. De åpner munnen og puster raskt i stedet, og de søker opp mot snøfonner.

### Feber

Feber er ikke at reguleringen svikter. Det er at termostaten stilles høyere. Signalstoffer fra immunforsvaret virker på hypothalamus, og den nye ønskede verdien kan være 39 °C.

Derfor fryser du mens temperaturen stiger: Kroppen oppfatter 37 °C som for kaldt og skjelver for å komme opp. Når feberen går ned igjen, svetter du, fordi 39 °C nå er for varmt.

### Blodsukker`,
    { sim: "blodsukker", o: { k: 60, v: "frisk" }, tid: 0, t: "Blodsukkeret etter et måltid. Still på karbohydratmengden, og sammenlign frisk med diabetes type 1. Tallene er en modell." },
    `Etter et måltid stiger glukosen i blodet. **Betacellene** i bukspyttkjertelen slipper ut **insulin**. Muskel- og fettceller tar opp glukose, og leveren lagrer den som **glykogen**. Blodsukkeret synker.

Mellom måltidene synker glukosen. **Alfacellene** slipper ut **glukagon**. Leveren bryter ned glykogen og slipper glukose ut i blodet.

To hormoner som virker motsatt vei, gir finere styring enn ett. Det er som å ha både gass og brems.

Ved **diabetes type 1** har immunforsvaret ødelagt betacellene, og det lages nesten ikke insulin. Behandlingen er insulin, livet ut. Ved **type 2** svarer cellene dårligere på insulin, og bukspyttkjertelen klarer til slutt ikke å kompensere. Arv har mye å si for begge. For type 2 spiller også alder, aktivitet, søvn og kosthold inn.

### Positiv tilbakekobling

Noen ganger skal en prosess forsterkes til den er ferdig. Under en fødsel gir riene mer **oksytocin**, som gir sterkere rier, som gir mer oksytocin, helt til barnet er født. Blodlevring virker på samme måte.

Positiv tilbakekobling er sjeldnere, nettopp fordi den ikke gir stabilitet. Den gir en avslutning.`,
    { feil: "Homeostase betyr at verdiene er helt konstante.", rett: "De svinger hele tiden litt opp og ned rundt en verdi. Reguleringen er en stadig korreksjon, ikke en fastlåst tilstand." },
    { eks: "Hvorfor blir man dehydrert av å drikke sjøvann?", navn: "Når reguleringen taper", los: ["**Sjøvann:** omkring 35 g salt per liter. Kroppsvæskene har omkring 9 g per liter.", "**Hva skjer:** Saltet tas opp og øker saltkonsentrasjonen i blodet.", "**Svaret:** ADH stiger, og du blir tørst. Men saltet må ut, og det går bare ut gjennom nyrene, oppløst i vann.", "**Grensen:** Nyrene kan konsentrere urinen til omkring 1200 milliosmol per liter, et mål på hvor mye oppløst stoff væsken inneholder. Sjøvann ligger omkring 1000. Marginen er altså liten.", "**Og det er ikke bare salt:** Urinen må samtidig ta med urinstoff og andre avfallsstoffer, og de bruker av den samme plassen.", "**Konklusjon:** Vannet som går med til å skille ut saltet, er omtrent like mye som eller mer enn det du drakk. Nettoresultatet er tap av vann, ikke tilskudd.", "**Sjøfugler:** Mange sjøfugler har egne saltkjertler ved nebbet som skiller ut svært konsentrert saltlake. De kan drikke sjøvann. Vi kan ikke."] }
  ], oppg: [
    { grad: 1, sp: "Hva gjør en sensor, et styringssenter og en effektor? Gi et eksempel fra temperaturreguleringen.", svar: "Sensoren måler, styringssenteret sammenligner med ønsket verdi, og effektoren gjør noe.\nEksempel: Sensorer i huden og i hypothalamus måler temperaturen. Hypothalamus er styringssenteret. Svettekjertlene og blodårene i huden er effektorer." },
    { grad: 2, sp: "Forklar hvorfor man fryser når feberen stiger, og svetter når den går ned.", svar: "Ved feber stiller hypothalamus den ønskede temperaturen høyere, for eksempel til 39 °C. Kroppen på 37 °C er da for kald i forhold til den nye verdien, og setter i gang skjelving og sammentrekning av blodårer i huden. Det kjennes som frysninger.\nNår feberen går ned, settes verdien tilbake til omkring 37 °C. Nå er kroppen for varm, og den svetter for å bli kvitt varmen." },
    { grad: 3, sp: "Hvorfor er det en fordel å ha to hormoner som virker motsatt vei på blodsukkeret, i stedet for ett?", svar: "Med bare ett hormon kan systemet enten øke eller senke, og den motsatte endringen må vente på at hormonet brytes ned. Reguleringen blir treg og upresis.\nMed insulin som senker og glukagon som øker, kan kroppen korrigere i begge retninger raskt, og den kan finjustere ved å endre forholdet mellom dem. Det ligner et kjøretøy med både gass og brems: Man kan holde en jevn fart i både motbakke og utforbakke." },
    { grad: 4, sp: "Sammenlign diabetes type 1 og type 2 med utgangspunkt i hvor i reguleringssløyfen feilen sitter.", svar: "Ved type 1 er det måleren og senderen som er borte. Betacellene i bukspyttkjertelen både måler blodsukkeret og sender beskjeden videre som insulin, og når immunforsvaret har ødelagt dem, kommer det ingen beskjed. Cellene som skal ta imot, virker som de skal, og derfor hjelper det å tilføre insulin utenfra.\nVed type 2 er mottakeren mindre følsom. Insulin produseres, ofte i store mengder til å begynne med, men målcellene svarer dårlig. Signalet sendes, men høres ikke. Over tid kan også produksjonen svikte, fordi betacellene slites ut av å arbeide hardt.\nFølgen for behandlingen: Type 1 krever insulin fra første dag. Ved type 2 kan tiltak som øker cellenes følsomhet, som fysisk aktivitet, ha stor virkning, i tillegg til legemidler og eventuelt insulin senere." },
    { grad: 5, sp: "Velg en reguleringsmekanisme (temperatur, blodsukker, vannbalanse eller pH) og beskriv den fullstendig: hva som måles, hvor sensoren og styringssenteret sitter, hvilke effektorer som brukes, og hva som skjer både når verdien er for høy og for lav.", svar: "Eksempel, vannbalanse:\nMåles: konsentrasjonen av oppløste stoffer i blodet (osmolaliteten), og i tillegg blodtrykk og blodvolum.\nSensor og styringssenter: celler i hypothalamus måler konsentrasjonen. Hypothalamus styrer utskillelsen av ADH fra hypofysens baklapp.\nEffektor: samlerørene i nyrene, som får flere vannkanaler når ADH stiger. I tillegg tørstefølelsen, som er en atferdseffektor.\nFor konsentrert blod, altså for lite vann: ADH stiger, samlerøret henter tilbake mer vann, urinen blir liten og mørk, og du blir tørst.\nFor tynt blod, altså for mye vann: ADH synker, samlerøret slipper vannet forbi, og urinen blir stor i mengde og lys.\nMerknad: Alkohol hemmer ADH, og det er derfor man tisser mye og blir tørst etterpå." }
  ] },

  { navn: "Livsstil og balanse", ferd: ["bi1-livsstil"], km: "KM6292", antall: [2, 1, 1, 1, 1], inn: [
    `Kroppen tåler mye fordi den hele tiden retter opp endringer. Det du gjør ofte, avgjør hvor hardt den må arbeide.

Dette delkapitlet handler ikke om å være perfekt, og ikke om vekt. Det handler om hvilke mekanismer som påvirkes, og om hvordan man vurderer et helseråd.

Mye av helsen avgjøres av ting ingen velger: arv, oppvekst, økonomi og tilfeldigheter. Det som står her, gjelder de mekanismene vi faktisk kan si noe sikkert om.`,
    { tab: [["Kan påvirkes", "Styrer du ikke"], ["søvn", "gener"], ["aktivitet", "alder"], ["mat", "oppvekst og økonomi"], ["tobakk og rus", "tilfeldigheter"]] },
    `### Aktivitet

Utholdenhetstrening gjør hjertet sterkere, slik at slagvolumet øker. Siden minuttvolumet i hvile er det samme, synker hvilepulsen. Musklene får flere mitokondrier og flere kapillærer.

Den best dokumenterte virkningen er at cellene blir **mer følsomme for insulin**. Muskler som har vært i bruk, tar opp glukose lettere, også uten insulin. Virkningen varer et døgn eller to etter en økt. Derfor har det mye å si at det blir gjort jevnlig, ikke bare mye på én gang.

### Søvn

Søvn er ikke en pause. Hjernen sorterer og lagrer minner, immunforsvaret arbeider, og veksthormon skilles ut. Tenåringer trenger vanligvis 8–10 timer, og døgnrytmen forskyves naturlig i puberteten, slik at man blir trøtt senere.

Lite søvn over tid gir høyere kortisol, dårligere insulinfølsomhet og langsommere reaksjoner. Dette er mekanismer vi kjenner, og de kan måles.

### Mat

Maten gir byggesteiner og energi. Fiber gjør at glukosen tas opp langsommere, slik at blodsukkertoppen blir lavere og det trengs mindre insulin. Mye mettet fett kan øke LDL-kolesterolet, og mye salt kan øke blodtrykket hos mange.

Ingen enkelt matvare er farlig i seg selv, og ingen enkelt matvare redder noen. Det er helheten over tid som betyr noe.

### Stress

Kort stress er nyttig: adrenalin, raskere puls, skjerpet oppmerksomhet. Langvarig stress holder kortisolnivået høyt, og det gir dårligere søvn, høyere blodtrykk og et dårligere fungerende immunforsvar.

Kroppen er bygd for å møte en påkjenning og så komme tilbake. Den er ikke bygd for en påkjenning som ikke tar slutt.

### Rusmidler

Alkohol forsterker hemmende signaler i hjernen og demper ADH, derav både virkningen og tørsten dagen etter. Andre rusmidler gir store mengder signalstoff i synapsen.

Hjernen svarer som den alltid gjør på en vedvarende endring: med motregulering. Reseptorene blir færre eller mindre følsomme. Det er **toleranse**, altså homeostase anvendt på et sted der den ikke gagner noen. Det trengs mer for samme virkning, og uten stoffet fungerer systemet dårligere enn før.

Hjernen utvikler seg til midt i 20-årene, og områdene for planlegging og impulskontroll modnes sist.

### Hvordan vet vi hva som er sunt?

Her er kapittel 1 igjen. **Korrelasjon er ikke årsak.** At folk som drikker te lever lenger, kan skyldes alt annet de også gjør.

Rekkefølgen fra svakest til sterkest holdepunkt: én persons erfaring, en observasjonsstudie, en studie med tilfeldig fordeling, og flere slike studier sett under ett. Et enkeltfunn som strider mot alt annet, er oftest feil, ikke et gjennombrudd.

### Undersøkelse: søvn og reaksjonstid

Dette er en undersøkelse du kan gjøre på deg selv, og den krever bare en linjal.

**Framgangsmåte**

1. En annen person holder en linjal loddrett med 0 nederst, mellom tommelen og pekefingeren din, uten at du berører den.
2. Linjalen slippes uten varsel, og du griper så fort du kan.
3. Les av hvor mange centimeter som falt.
4. Ta én øvingsrunde først, og gjør så fem forsøk som du regner gjennomsnittet av.
5. Regn fallengden om til tid: $t = \\sqrt{2d/g}$, med $d$ i meter og $g = 9{,}81$ m/s².
6. Gjør dette til samme tid hver dag i en uke, og skriv opp hvor mange timer du sov natta før.

**Eksempel på utregning:** Linjalen falt 18 cm.

$$t = \\sqrt{\\frac{2 \\cdot 0{,}18}{9{,}81}} = \\sqrt{0{,}0367} = 0{,}192 \\text{ s}$$

Altså 192 millisekunder.

**Tall fra en uke (konstruerte eksempeltall):**`,
    { tab: [["Søvn (t)", "Fall (cm)", "Tid (ms)"], ["5,5", "23,0", "217"], ["6,0", "21,4", "209"], ["7,0", "18,2", "193"], ["7,5", "20,1", "202"], ["8,0", "17,9", "191"], ["8,5", "17,2", "187"], ["9,0", "18,3", "193"]], t: "Hver tid er gjennomsnittet av fem forsøk, regnet om fra fallengden." },
    { f: sovnpunkt(), t: "De samme sju eksempelmålingene som punkter. Sammenhengen er tydelig, men ikke perfekt." },
    `**Hva tallene viser**

Netter med under 7 timers søvn ga i gjennomsnitt 213 ms. Netter med 8 timer eller mer ga 190 ms. Forskjellen er 23 ms, altså omkring 11 % kortere.

Korrelasjonskoeffisienten er −0,86. Minus betyr at mer søvn gir kortere reaksjonstid, og 0,87 betyr at punktene ligger nær en linje, men ikke på den.

**Vurdering av undersøkelsen**

Middels besvarelse: «Jeg sov dårlig og reagerte saktere. Søvn er viktig for reaksjonstiden.»

God besvarelse: «Det er en tydelig sammenheng mellom søvnlengde og reaksjonstid i mine data (r = −0,86), men undersøkelsen har klare svakheter. Jeg er én person, og sju målinger er få. Jeg visste selv hvor mye jeg hadde sovet, og kan ubevisst ha anstrengt meg ulikt. Målingene ble gjort til samme tid på dagen, men ikke etter samme måltid. Dessuten varierte også andre ting i uka: trening, skjermtid og en dag med hodepine, som falt sammen med den korteste natta. Sammenhengen kan derfor delvis skyldes noe annet som følger med dårlig søvn. For å si noe sikrere måtte flere personer gjennomføre det samme over lengre tid, og helst måtte søvnlengden styres, ikke bare observeres.»

Forskjellen mellom de to er ikke mengden tall. Det er at den andre vet hva tallene ikke kan svare på.`,
    { gjor: "Gjør linjalforsøket fem ganger etter hverandre. Ble du raskere underveis? I så fall har du målt læring i tillegg til reaksjonstid, og det er en feilkilde å nevne i rapporten.", navn: "Prøv selv" },
    { feil: "Et godt helseråd kjennes igjen på at det er enkelt.", rett: "Enkle råd er lette å huske, men kroppen har mange systemer som henger sammen. Et råd som lover én stor virkning av én liten endring, er som regel for godt til å være sant." },
    { tenk: "Hvorfor er det vanskeligere å vise at noe er sunt enn å vise at et legemiddel virker?", svar: "Fordi man ikke kan fordele folk tilfeldig til å leve på bestemte måter i tjue år, slik man kan fordele dem til tablett eller narrepille i tre måneder. Derfor bygger mye kunnskap om livsstil på observasjonsstudier, som alltid har risiko for at noe annet følger med." }
  ], oppg: [
    { grad: 1, sp: "Nevn tre ting som påvirker helsen, og som man i stor grad ikke bestemmer selv.", svar: "Eksempler: gener, alder, oppvekstvilkår, økonomi, hvor man bor, og tilfeldigheter som skader eller sykdom." },
    { grad: 2, sp: "Forklar hvorfor hvilepulsen synker når man trener utholdenhet over tid.", svar: "Hjertet blir sterkere, og slagvolumet øker. Kroppen trenger like mye blod i hvile som før, altså omtrent samme minuttvolum. Når hvert slag flytter mer blod, trengs færre slag per minutt, og hvilepulsen synker." },
    { grad: 3, sp: "Forklar med reguleringsmekanismer hvorfor det blir vanskeligere å holde blodsukkeret stabilt etter flere netter med lite søvn.", svar: "Lite søvn gir høyere kortisolnivå. Kortisol øker frigjøringen av glukose fra leveren og motvirker insulinets virkning på cellene.\nSamtidig blir cellene mindre følsomme for insulin. Da må bukspyttkjertelen skille ut mer insulin for samme virkning, og blodsukkertoppene etter måltid blir høyere og varer lenger.\nReguleringen virker altså fortsatt, men den må arbeide hardere for å oppnå det samme, og den treffer dårligere." },
    { grad: 4, sp: "En nettside skriver: «Studie viser at folk som drikker te hver kveld, sover bedre. Drikk te for å sove bedre.» Vurder påstanden.", svar: "Studien viser en korrelasjon, ikke en årsak. Det kan være at teen virker inn på søvnen, men det kan også være omvendt eller skyldes noe tredje.\nMulige forklaringer: Den som har en fast tekopp om kvelden, har ofte en fast kveldsrutine, mindre skjerm den siste timen og mer regelmessig leggetid. Det kan også gå motsatt vei: Den som sover dårlig, dropper kanskje kveldsdrikke i håp om å sove bedre.\nFor å si noe om årsak måtte deltakerne fordeles tilfeldig til te eller noe annet varmt uten te i, helst uten å vite hva de fikk, og søvnen måtte måles på samme måte i begge gruppene over flere uker.\nKonklusjon: Rådet er ufarlig, men begrunnelsen holder ikke. En studie som bare observerer, kan ikke skille teen fra rutinen rundt den." },
    { grad: 5, sp: "Planlegg en undersøkelse av hvordan noe du gjør, påvirker en kroppsfunksjon du kan måle. Beskriv variabel, måling, antall målinger, feilkilder og hva undersøkelsen ikke kan svare på.", svar: "Eksempel: Virker en kort gåtur på blodsukkeret etter et måltid?\nVariabel: ti minutters rolig gange rett etter måltidet, mot å sitte stille.\nMåling: hvis man har tilgang til måleutstyr, blodsukker 30, 60 og 90 minutter etter. Uten slikt utstyr kan man i stedet måle hvilepuls eller opplevd energi, og si tydelig at det er et indirekte mål.\nAntall: minst ti måltider av hver type, fordelt vekselvis, og helst samme måltid hver gang.\nFeilkilder: måltidets sammensetning, tidspunkt på dagen, søvn natta før, stress, og at man vet hvilken gruppe man er i.\nKan ikke svare på: om dette gjelder andre personer, om virkningen varer, og om den har betydning for helsen på lang sikt. Én person over to uker kan vise en tendens, ikke etablere en sammenheng." }
  ] },

  { navn: "Test deg selv", km: "KM6301", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Er dette **nerve** eller **hormon**? Og hvis det er regulering: Hva er sensoren, hva er styringssenteret, og hva er effektoren?`,
    { tab: [["Ser du …", "tenk på …"], ["millisekunder", "nerver"], ["blodet frakter det", "hormon"], ["virker mot endringen", "negativ tilbakekobling"], ["forsterker seg selv", "positiv tilbakekobling"], ["cellen svarer svakere over tid", "færre reseptorer, toleranse"]] },
    `### Hvorfor et dyr slutter å være redd

Et av de tydeligste tegnene på sykdommen er at dyret ikke flykter. For å forstå hvorfor det skjer, trenger man hele dette kapitlet.

Frykt er ikke en følelse som ligger ett sted. Det er en rask vurdering: Sanseinntrykk kommer inn, et nettverk i hjernen sammenligner med erfaring, og hvis vurderingen slår ut, utløses en hel kjede. Sympatikus gjør kroppen klar på brøkdelen av et sekund. Adrenalin kommer rett etter og holder beredskapen oppe. Kortisol kommer etter minutter og varer lenger.

Et villreinsdyr gjør denne vurderingen hver gang det merker noe uvant, og konklusjonen er nesten alltid den samme: Flytt deg.

Når nerveceller forsvinner fra de nettverkene som gjør vurderingen, blir ikke dyret modig. Det blir likegyldig. Beslutningen tas ikke lenger, eller den tas for sent.

Dette er et viktig poeng om hjernen generelt. Atferd er ikke noe som ligger utenpå biologien. Den er en følge av hvilke celler som er i gang.

### Det som ikke kan måles på et levende dyr

Her ligger forklaringen på et praktisk problem som har gått igjen gjennom hele boka.

Hjernen er ikke tilgjengelig. Man kan ikke ta en prøve fra hjernen til et levende dyr. Blodprøver har så langt ikke gitt noe pålitelig svar på denne sykdommen. Det er svært lite prion i blodet, og mengden er for liten til at vanlige metoder finner den.

Det som derimot er tilgjengelig, er lymfevev. Lymfeknutene i svelget og i tarmen inneholder prioner lenge før hjernen gjør det, og det finnes lymfevev i endetarmen som kan nås med en liten vevsprøve. Det var denne metoden som ble brukt på den GPS-merkede bukken i mars 2017.

Metoden er likevel ikke god nok til å friskmelde et enkelt dyr. Prøven kan være negativ selv om dyret er smittet, enten fordi smitten er for ny, eller fordi den ikke har nådd akkurat det stykket vev man tok.

Dermed er vi tilbake ved kapittel 1: En negativ prøve er ikke det samme som et friskt dyr. Det er en prøve som ikke fant noe.

### Hva en god forklaring ser ut som

Dette er et godt sted å øve på noe som går igjen til eksamen.

En svak forklaring er en gjenfortelling: «Dyret blir sykt av prioner og dør.» Den er ikke gal, men den sier ikke hvorfor.

En god forklaring følger en kjede fra årsak til virkning, og den har et nivå i hvert ledd: Prionet får normale proteiner på nervecellenes overflate til å folde seg feil (molekylnivå). De feilfoldede proteinene klumper seg og skader cellen, som dør (cellenivå). Tapet av celler i bestemte områder gir dårlig koordinasjon og mindre frykt (organ- og atferdsnivå). Dyret klarer ikke lenger å skaffe mat eller unngå farer, og dør (individnivå).

Legg merke til at hvert ledd kan kontrolleres hver for seg. Det er det som gjør kjeden til en forklaring og ikke til en fortelling.

### To tidsskalaer i samme dyr

Til slutt er det verdt å feste seg ved noe dette kapitlet har vist to ganger.

Kroppen arbeider på svært ulike tidsskalaer samtidig. Et nervesignal bruker millisekunder. Adrenalin virker i sekunder. Kortisol i timer. Et hormon som tyroksin styrer noe som endrer seg over uker. Prionsykdom bruker år.

Når man skal forstå hva som har skjedd med et dyr, eller med et menneske, må man alltid spørre hvilken tidsskala funnet hører til. Revnene i muskulaturen hos den første simla fortalte om de siste minuttene. Hullene i hjernen fortalte om de siste årene. Begge deler var sanne samtidig.`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Nervevev repareres dårlig.", "Hvor tidlig kan smitte påvises i lymfevev?", "Skal levende dyr prøvetas, når det belaster dem?"], ["Lymfevev har prioner før hjernen.", "Hvor mange negative prøver skal til for å si at et område er fritt?", "Hvor stor usikkerhet er akseptabel?"], ["Jaging kan i seg selv drepe et dyr.", "Hvor mye tåler et dyr i vinterhalvåret?", "Hvordan skal dyr håndteres når de må undersøkes?"]], t: "Tavla, om hva som kan måles." }
  ], oppg: [
    { grad: 1, sp: "Er dette nerve eller hormon?\na) kneet som spretter når legen slår under kneskålen\nb) blodsukkeret som synker etter et måltid\nc) pupillene som trekker seg sammen i sterkt lys\nd) veksten gjennom puberteten", svar: "a) Nerve (refleks).\nb) Hormon (insulin).\nc) Nerve (autonom refleks).\nd) Hormon." },
    { grad: 2, sp: "Sett navn på delene i reguleringen av temperatur: hva er sensor, styringssenter og effektor?", svar: "Sensor: temperaturfølsomme celler i huden og i hypothalamus.\nStyringssenter: hypothalamus.\nEffektorer: blodårene i huden, svettekjertlene og skjelettmusklene (skjelving)." },
    { grad: 3, sp: "Forklar hvorfor et dyr med prionsykdom kan slutte å flykte fra mennesker, med det du vet om nervesystemet.", svar: "Flukt er resultatet av en vurdering som gjøres i nettverk i hjernen: Sanseinntrykk sammenlignes med erfaring, og hvis vurderingen slår ut, aktiveres sympatikus og binyrene.\nNår nerveceller i disse nettverkene dør, blir vurderingen svakere eller uteblir. Dyret oppfatter kanskje mennesket, men beslutningen om å flykte tas ikke, eller den tas for sent.\nDet er altså ikke mot, men tap av funksjon. Det samme gjelder de andre tegnene: ustø gange skyldes tap i lillehjernen, og sikling skyldes at svelgingen ikke lenger styres godt." },
    { grad: 4, sp: "Hvorfor kan man ikke friskmelde et enkelt dyr med én negativ prøve fra lymfevev, og hva kan man likevel bruke slike prøver til?", svar: "Fordi en negativ prøve kan ha tre forklaringer: dyret er friskt, smitten er for ny til at prionene har bygd seg opp, eller prøven traff et stykke vev der det ennå ikke var noe. Prøvens følsomhet er altså ikke 100 %, særlig tidlig i forløpet.\nLikevel er prøvene nyttige i stort antall. Med mange prøver fra en bestand kan man regne på hvor mange smittede dyr som ville gitt minst ett positivt funn, og dermed si noe om hvor høy andelen høyst kan være. Det er samme regnestykke som i kapittel 1.\nMed andre ord: Prøver sier lite om det enkelte dyret og mye om bestanden." },
    { grad: 5, sp: "Beskriv hvordan kroppen svarer på en akutt påkjenning, fra sekund ett til neste dag. Ta med både nerver og hormoner, og forklar hvorfor det er en fordel at svaret har flere trinn med ulik hastighet.", svar: "Eksempel:\nFørste sekunder: Sanseinntrykk vurderes i hjernen, og sympatikus aktiveres. Puls og blodtrykk stiger, blodårer i musklene utvides, pupillene utvides, og fordøyelsen bremses.\nSekunder til minutter: Binyremargen skiller ut adrenalin i blodet. Virkningen ligner sympatikus, men varer lenger, og den når alle celler med reseptorer. Blodsukkeret stiger fordi leveren frigjør glukose.\nMinutter til timer: Hypothalamus og hypofysen setter i gang utskillelse av kortisol fra binyrebarken. Kortisol holder blodsukkeret oppe, demper betennelse og immunforsvar, og prioriterer energi til det akutte.\nNeste dag: Dersom påkjenningen er over, synker kortisolnivået, og kroppen bygger opp igjen. Søvn er en del av gjenoppbyggingen.\nFordelen med flere trinn: Nervesignalet er raskt, men kan ikke holdes gående lenge. Adrenalin dekker de første minuttene, kortisol timene. Dermed får kroppen både umiddelbar reaksjon og uthengende beredskap, uten at ett system må gjøre begge deler.\nUlempen: Hvis påkjenningen aldri tar slutt, blir det siste trinnet værende på, og da blir det skadelig." }
  ] }
  ],
  samf: flytkort([["sensor", "#dbe8f5"], ["styring", "#e3dcf0"], ["effektor", "#f6dccb"], ["svar mot\nendringen", "#dcead4"]], { h: 70, alt: "Sensor, styringssenter, effektor og svaret som virker mot endringen" }),
  sam: [
    "I hvile er innsiden av en nervecelle omkring −70 mV. Natrium-kalium-pumpen og kaliumlekkasjen gjør den negativ.",
    "Aksjonspotensialet: terskel ved omtrent −55 mV, Na⁺ inn (depolarisering), K⁺ ut (repolarisering).",
    "Alt eller ingenting. Styrke kodes som antall signaler per sekund og antall celler.",
    "Myelin gir fart. Over synapsen går signalet kjemisk, med signalstoff og reseptorer.",
    "Hormoner lages i kjertler, fraktes i blodet og virker bare på celler med riktig reseptor.",
    "Peptidhormoner virker fra utsiden av membranen og raskt. Steroidhormoner går inn i cellen og virker lenger.",
    "Homeostase: sensor, styringssenter og effektor. Negativ tilbakekobling virker mot endringen.",
    "Insulin senker blodsukkeret, glukagon øker det. To motsatte hormoner gir finere styring.",
    "Feber er ikke sviktende regulering, men en høyere innstilt verdi i hypothalamus.",
    "Trening øker insulinfølsomheten, søvn påvirker kortisol og reaksjonstid, og toleranse for rusmidler er motregulering i synapsen.",
    "Korrelasjon er ikke årsak. Flere store studier med tilfeldig fordeling er sterkere holdepunkt enn én erfaring."
  ] }
]];
}
