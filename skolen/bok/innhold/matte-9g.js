/* Matte 9, kapittel 7: Statistikk i mediene. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// En befolkning på 96, der en tredel er røde og bor til høyre. valg: plassene som er spurt
const UTV = (valg, alt) => { let u = ""; for (let i = 0; i < 96; i++) { const x = i % 16, y = i >> 4, X = 14 + x * 17.5, Y = 14 + y * 18; u += C(X, Y, 5, x > 10 || i === 25 || i === 58 ? "rod" : "bla", { k: "none", b: 0 }) + (valg.includes(i) ? `<circle cx="${X}" cy="${Y}" r="8.4" fill="none" stroke="${K}" stroke-width="2.4"/>` : ""); } return svg(292, 118, u, alt, 310); };
const VEI = [275, 310, 280, 257, 224, 242, 233, 255, 212, 208, 168, 145, 187, 147, 117, 135, 106, 108, 108, 93, 80, 116, 110, 87, 106].map((v, i) => [2001 + i, v]);
const AVIS = b => akse([["Mulig fart", 5.8, "5,8", "graa"], ["«Terna»", 6, "6,0", "rod"]], 5.7, 6.1, .1, { b: b || 230, h: 210, enhet: "knop" });
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Statistikk i mediene", laer: [
    "Avgjøre om et utvalg kan si noe om en større gruppe",
    "Skille mellom prosent og prosentpoeng, og mellom dobbel risiko og stor risiko",
    "Finne grepene som gjør et diagram misvisende, og tegne det om",
    "Vise hvordan de samme tallene kan brukes til å fremme ulike syn",
    "Lese en nyhet med tall kritisk uten å avvise alt"],
  inn: [
    { les: "Bilag 7: Avissida", av: "Tangnes Avis, lørdag 27. juni 1959, side 3", f: AVIS(), t: "«Slik seilte hun, hvis vi skal tro henne». Tallene er i knop.", tekst: D`*9 av 10 lesere: Hun var ikke der*

      Vi spurte leserne: «Bør en seiler som leverer falsk logg, få beholde plassen på lista?» 42 skrev til oss. 38 svarte nei.

      *Annonse:* Konrad Sand & Co. Alt i tauverk og seilduk. Årets vinner «Havørn» er rigget hos oss.

      *Rutebåten til Utholmen* går 08.15, 12.15 og 17.00. Alle tider er sommertid.` },
    D`Alle tallene på sida er riktige. 38 av 42 er 90 prosent, og 6,0 er mer enn 5,8. Likevel får leseren et bilde som ikke stemmer. Slik er det ofte: Det er sjelden selve tallene som lyver. Det er hvem som ble spurt, hva de ble spurt om, hvordan det er tegnet, og hva som er utelatt.`],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Kan du stole på tallene?", ferd: ["m9-utvalg"], antall: [1, 1, 0, 1, 1], inn: [
      D`Du kan sjelden spørre alle. Derfor spør du noen få, et **utvalg**, og lar dem svare for hele gruppen. Det kan gå svært bra. En skje suppe er nok til å vite hvordan gryta smaker, *hvis du har rørt om først*.`,
      { rad: [{ f: UTV([3, 9, 13, 21, 28, 38, 45, 53, 64, 71, 78, 90], "96 prikker der 12 tilfeldige er spurt"), t: "Tilfeldig utvalg: 12 er spurt, og 4 av dem er røde." }, { f: UTV([32, 33, 34, 35, 48, 49, 50, 51, 64, 65, 66, 67], "96 prikker der 12 i samme hjørne er spurt"), t: "De tolv nærmeste er spurt. Ingen er røde." }] },
      D`En tredel av alle er røde. Det tilfeldige utvalget treffer omtrent. Det andre bommer helt, enda det er like stort. Å spørre flere hjelper ikke hvis du spør på feil sted.`,
      { regel: D`Før du stoler på en undersøkelse, spør:

        1. **Hvem** ble spurt? Er de trukket tilfeldig, eller har de meldt seg selv?
        2. **Hvor mange** ble spurt, og hvor mange lot være å svare?
        3. **Hva** ble de spurt om? Leder spørsmålet mot et svar?
        4. **Hvem** har laget den, og hva vil de?`, navn: "Fire spørsmål" },
      D`Når folk melder seg selv, får du mest svar fra dem som er sinte eller svært fornøyde. Avstemninger på nettsider er derfor underholdning, ikke kunnskap, også når tusenvis har svart.

      ### Prosent og prosentpoeng
      Forskjellen mellom to prosenttall måles i **prosentpoeng**. Vil du si hvor stor endringen er *i forhold til* det som var, bruker du prosent.`,
      { eks: D`I 2016 leste 39 % av befolkningen en papiravis en vanlig dag. I 2025 var det 15 %. Hvor stor er nedgangen? (Kilde: SSB, Norsk mediebarometer)`, los: [
        D`I prosentpoeng: $39-15=24$. Andelen sank med 24 prosentpoeng.`,
        D`I prosent: $\frac{24}{39}\approx 0,615$. Andelen sank med omtrent 62 %.`,
        D`Begge er riktige. «Ned 24 prosent» er derimot feil, og den feilen er vanlig i aviser.`] },
      D`### Dobbelt så mye av hva?
      «Dobbelt så stor risiko» høres farlig ut. Går noe fra 1 til 2 tilfeller per 100 000, er det en dobling, men det er fortsatt svært sjeldent. Spør alltid etter tallene bak. Det gjelder også når gruppene er ulike store: Ti ulykker i en by er mindre enn ti ulykker i en grend, *per innbygger*.`,
      { eks: D`I 2024 omkom 40 personer med fritidsbåt i Norge. 10 av dem hadde på flyteutstyr, 30 hadde ikke. Noen sier: «En firedel hadde vest, og de druknet likevel. Da hjelper det jo ikke.» Hva er galt? (Kilde: Sjøfartsdirektoratet, foreløpige tall)`, los: [
        D`Vi vet bare hvem som *omkom*. For å vite om vesten hjelper, må vi vite hvor mange som falt i vannet med vest og overlevde.`,
        D`Tenk deg at 80 % av dem som er på sjøen, bruker vest. Hjalp den ikke, skulle vi ventet at 80 % av de omkomne hadde på vest, altså 32. Det var 10.`,
        D`Tallet peker altså motsatt vei. Hvor stor virkningen er, kan vi ikke regne ut før vi kjenner den ekte andelen som bruker vest.`] },
      { feil: D`De dagene det selges mest is, blir flest solbrent. Altså er is farlig for huden.`, rett: D`At to ting følger hverandre, betyr ikke at den ene er *årsaken* til den andre. Begge øker når sola skinner. Let alltid etter noe tredje.` }
    ], oppg: [
      O(1, D`Du vil vite hvor mye elevene på skolen leser. Hvem bør du spørre? a) de som er på biblioteket b) klassen din c) femti elever trukket fra hele elevlista. Begrunn.`, D`c. På biblioteket finner du dem som leser mest, og klassen din er like gammel og har kanskje en ivrig norsklærer.`),
      O(2, D`Andelen som har bok som fritidslesing en vanlig dag, var 25 % i 2016 og 26 % i 2025 (SSB). Skriv endringen både i prosentpoeng og prosent. Er det grunnlag for overskriften «Boka er tilbake»?`, D`1 prosentpoeng, altså 4 %. Nei. Tallene har ligget mellom 21 og 26 hele tiden, så en så liten endring kan være tilfeldig.`, {}),
      O(2, D`Skriv om til nøytrale spørsmål: a) «Synes du også at skoledagen er for lang?» b) «Hvor bra var foredraget?»`, D`For eksempel a) «Hva synes du om lengden på skoledagen: for kort, passe eller for lang?» b) «Hva synes du om foredraget, fra 1 (dårlig) til 5 (bra)?»`),
      O(3, D`Et stoff i drikkevannet gjør at 3 i stedet for 2 av 1 000 000 blir syke. En avis skriver «50 % større risiko», en annen «én av en million flere». Hvilken er riktig? Hvilken gir leseren mest nyttig informasjon?`, D`Begge er riktige. Den siste forteller hvor vanlig det er, og er mest nyttig for den som skal vurdere faren. Aller best er begge tallene: fra 2 til 3 per million.`),
      O(3, D`En kommune har 4000 innbyggere og 12 innbrudd i året. Nabobyen har 50 000 og 110 innbrudd. Hvor er det størst sjanse for innbrudd?`, D`I kommunen: $\frac{12}{4000}=0,003$, altså 3 per 1000. Byen: $\frac{110}{50\,000}=0,0022$, altså 2,2 per 1000.`),
      O(4, D`En skole prøver leksefri i ett år. Karakterene går opp. Rektor konkluderer med at lekser er bortkastet. Nevn tre andre mulige forklaringer, og foreslå en bedre undersøkelse.`, D`For eksempel nytt kull, nye lærere, lettere prøver, eller at elevene visste at de ble undersøkt. Bedre: Trekk tilfeldig hvilke klasser som får leksefri, og sammenlikn med dem som ikke gjør det, med samme prøve.`),
      O(4, D`To av hundre som tar en test, er syke. Testen finner begge, men slår også ut på 5 av de 98 friske. Du får utslag. Hvor stor er sjansen for at du er syk?`, D`7 får utslag, og 2 av dem er syke: $\frac{2}{7}\approx 29$ %. De fleste som får utslag, er friske, fordi det er så mange flere friske å ta feil av.`),
      O(5, D`Lag en undersøkelse om noe du lurer på. Skriv spørsmålet i to utgaver, en nøytral og en som leder. Spør 15 personer med hver, og trekk lodd om hvem som får hvilken. Hva fant du?`, D`Åpen oppgave. Loddtrekningen er det viktigste: Da er forskjellen mellom gruppene enten tilfeldig eller laget av spørsmålet. Med 15 i hver gruppe må forskjellen være ganske stor før du kan stole på den.`)
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Misvisende diagrammer", ferd: ["m9-misvisende"], antall: [1, 1, 1, 0, 1], inn: [
      D`Et diagram skal gjøre tall lettere å se. Øyet leser høyder, lengder og flater før hjernen leser tallene på aksen. Den som tegner, bestemmer derfor hva du tror før du har tenkt. Her er avisas diagram en gang til, ved siden av de samme tallene tegnet ærlig:`,
      { rad: [{ f: AVIS(), t: "Aksen starter på 5,7." }, { f: akse([["Mulig fart", 5.8, "5,8", "graa"], ["«Terna»", 6, "6,0", "rod"]], 0, 7, 1, { enhet: "knop" }), t: "Aksen starter på 0." }] },
      { eks: D`Hvor mye høyere ser «Terna» ut i avisas diagram enn den mulige farten? Hvor mye høyere er tallet egentlig?`, los: [
        D`Søylene er $5,8-5,7=0,1$ og $6,0-5,7=0,3$ høye. Den ene er *tre ganger* så høy som den andre.`,
        D`Tallene: $\frac{6,0}{5,8}\approx 1,034$. Farten er 3,4 % høyere.`,
        D`Forskjellen er reell, for 6,0 *er* mer enn båten klarer. Men en feil på 3,4 % kan komme av en unøyaktig klokke eller en unøyaktig formel. Det gjør ikke en faktor på tre.`] },
      { regel: D`Se etter dette:
        - **Kuttet akse.** Søyler skal starte på 0. I linjediagrammer kan aksen kuttes, men det må gå tydelig fram.
        - **Ujevne steg** på tidslinja.
        - **Bilder og figurer** som vokser i to eller tre retninger.
        - **Utvalgt periode.** Hvorfor starter diagrammet akkurat der?
        - **«Til sammen hittil».** En slik kurve kan aldri gå ned.
        - **Manglende** enhet, kilde eller antall spurte.`, navn: "Vanlige grep" },
      D`### Hvor starter historien?
      Ingen av de to diagrammene under har kuttet akse eller feil tall. De viser antall drepte i trafikken i Norge.`,
      { f: kurve([["", VEI.slice(19, 22), "rod"]], { x: [2020, 2022], y: [0, 120], steg: 1, stegY: 40, b: 400, h: 200 }), t: "Drepte i veitrafikkulykker 2020–2022. Kilde: SSB, tabell 06752." },
      { f: kurve([["", VEI, "rod"]], { x: [2001, 2025], y: [0, 350], steg: 4, stegY: 50, b: 460, h: 230 }), t: "Drepte i veitrafikkulykker 2001–2025. Kilde: SSB, tabell 06752." },
      D`Den første viser en økning på 45 % fra 2021 til 2022, og den er sann. Den andre viser at tallet er mer enn halvert siden 2001, og det er også sant. Den som bare får se den første, tror at utviklingen er et annet sted enn den er. Se også at tallene hopper opp og ned fra år til år. Små tall gjør det. Ett år alene sier lite.`,
      { feil: D`Butikken har hatt 500, 900, 1200 og 1300 kunder til sammen etter fire uker, så det går stadig bedre.`, rett: D`Regn ut hver uke: 500, 400, 300 og 100. Det går stadig dårligere. Tallet «til sammen» vokser likevel, for det kan ikke gjøre noe annet.` },
      { tenk: D`Når er det riktig å kutte aksen i et linjediagram?`, svar: D`Når små endringer betyr mye og 0 ikke er et naturlig sted å begynne, for eksempel kroppstemperatur eller havnivå. En feberkurve fra 0 til 40 °C ville sett flat ut enten du var frisk eller svært syk. Merk aksen tydelig.` }
    ], oppg: [
      O(1, D`Hvor mange ganger så høy *ser* B ut som A? Hvor mange prosent mer er det egentlig?`, D`$(48-40):(42-40)=4$ ganger så høy. Egentlig: $\frac{48}{42}\approx 1,14$, altså 14 % mer.`, { f: akse([["A", 42, "42"], ["B", 48, "48", "oransje"]], 40, 50, 2) }),
      O(2, D`Et firma viser fem år på en tidslinje med like stor avstand: 1990, 2000, 2010, 2020, 2024. Tallene er 10, 20, 30, 40, 44. Hvordan ser det ut? Hva har egentlig skjedd med farten?`, D`Det ser ut som veksten har bremset kraftig på slutten. Egentlig er den 1 per år hele veien. Det siste steget er bare fire år.`),
      O(3, D`Et firma har doblet salget og viser det med to melkekartonger. Den nye er dobbelt så høy, dobbelt så bred og dobbelt så dyp. Hvor mange ganger så mye melk ser det ut til å være? Hvordan burde det vært tegnet?`, D`$2^3=8$ ganger. Tegn to like store kartonger i stedet for én, eller bruk vanlige søyler.`),
      O(3, D`Fra 2020 til 2024 omkom 20, 26, 34, 23 og 40 personer med fritidsbåt (Sjøfartsdirektoratet, foreløpige tall). Finn gjennomsnittet. Hvilke to år ville du valgt for å vise størst mulig økning? Og for å vise nedgang?`, D`$143:5=28,6$. Økning: 2020 til 2024, dobling. Nedgang: 2022 til 2023, 32 %. Begge deler er sant, og ingen av dem sier noe sikkert om trenden.`),
      O(3, D`Tegn et ærlig søylediagram av tallene 96, 98, 101 og 103. Tegn så ett der veksten ser enorm ut. Skriv hva du gjorde.`, D`Det ærlige starter på 0, og søylene er nesten like. Det andre kan starte på 95, være høyt og smalt, og mangle tall på aksen.`),
      O(4, D`I en rapport er fem årstall bundet sammen med en myk, bølgende kurve i stedet for rette linjer. Hva kan leseren komme til å tro? Hvorfor er punktene viktigere enn kurven?`, D`At noen har målt mellom årene, og at tallet var høyere eller lavere der kurven bølger. Bare punktene er målt. Kurven er pynt, og toppen av en bølge kan ligge over alle de ekte tallene.`),
      O(4, D`Et sektordiagram på nett viser hvilke fag elevene liker: 62 % gym, 48 % mat og helse og 35 % matte. Hva er galt? Hva slags diagram skulle vært brukt?`, D`Summen er 145 %, så elevene kunne velge flere. Et sektordiagram viser deler av en helhet og må bli 100 %. Bruk søyler.`),
      O(5, D`Finn et diagram i en avis, en reklame eller på nett. Prøv det mot lista i ramma. Tegn det om så det blir mer ærlig, eller forklar hvorfor det er bra som det er.`, D`Åpen oppgave. Ta med kilden, og skriv hva som er forskjellig på det du *så* først og det tallene sier.`)
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Samme tall, ulike historier", ferd: ["m9-synspunkt"], antall: [1, 0, 1, 0, 0], inn: [
      D`Du trenger ikke lyve for å få folk til å tro noe. Det holder å velge. Se på tre måter å bruke tallene for trafikkdrepte på:`,
      { tab: [["Overskrift", "Regnestykket", "Hvem kan ha skrevet den?"], ["«Flere dør på veiene»", "Fra 87 i 2024 til 106 i 2025: opp 22 %", "noen som vil ha flere kontroller"], ["«Tryggere enn noen gang?»", "Fra 275 i 2001 til 106 i 2025: ned 61 %", "noen som mener at tiltakene virker"], ["«Omtrent som før»", "108 i 2018, 110 i 2023, 106 i 2025", "noen som mener at utviklingen har stoppet opp"]], t: "Kilde for tallene: SSB, tabell 06752." },
      D`Alle tre er regnet riktig. De svarer bare på hvert sitt spørsmål. Den midterste har et spørsmålstegn, og det er lurt av den som skrev den, for i 2021 var tallet 80.

      Den som vil overbevise deg, har fire ting å velge mellom.`,
      { regel: D`- **Start og slutt.** Hvilke år sammenliknes?
        - **Målet.** Antall, prosent, per innbygger, gjennomsnitt eller median?
        - **Sammenlikningen.** Mer enn hva? Bedre enn hvem?
        - **Ordene.** «Bare 10 %» og «hele 10 %» er samme tall.

        Spør alltid: Hva ville motparten vist fram av de samme tallene?`, navn: "Slik velges tall" },
      { eks: D`En klatreklubb hadde 40 medlemmer i 2021 og 60 i 2026. En håndballklubb hadde 400 og 460. Begge søker om penger fra kommunen til flere treningstimer. Hva vil hver av dem skrive?`, los: [
        D`Klatreklubben: $\frac{20}{40}=0,5$. «Vi har vokst med 50 % på fem år.»`,
        D`Håndballklubben: $460-400=60$. «Vi har fått 60 nye medlemmer, tre ganger så mange som klatreklubben.» Prosenten, 15 %, nevner de ikke.`,
        D`Kommunen bør se på begge deler, og på noe ingen av dem skrev: hvor mange timer hver klubb har fra før, per medlem.`] },
      D`### Lese uten å bli kyniker
      Det er fristende å konkludere med at man kan bevise hva som helst med statistikk. Det er feil. Du kan *velge* tall som støtter hva som helst, men de som velger skjevt, kan avsløres, nettopp fordi tallene kan kontrolleres. En mening uten tall er vanskeligere å prøve. Det beste vernet er å lete etter hele tallrekka, finne kilden og lure på hva som mangler. For norske forhold er SSB et godt sted å begynne.`,
      { feil: D`Avisa bruker tall jeg ikke liker, så den er partisk.`, rett: D`Prøv tallene du *liker*, like hardt som dem du ikke liker. Det er lettest å la seg lure av det man allerede tror.` },
      { snakk: D`Finn to overskrifter om samme sak i to ulike aviser. Bruker de samme tall? Hvilke tall har den ene med som den andre har utelatt? Prøv å forklare valget uten å si at noen lyver.` }
    ], oppg: [
      O(1, D`«Bare én av fire turer med rutebåten er full.» Skriv en overskrift av det samme tallet som skal få noen til å legge ned ruta, og en som skal få den bevart.`, D`For eksempel «Tre av fire turer går med ledige plasser» og «Fullt på hver fjerde tur».`),
      O(2, D`I 2016 brukte 73 % en avis på papir eller nett en vanlig dag. I 2025 var det 67 % (SSB). For papiravis var tallene 39 % og 15 %. Skriv en overskrift for en som mener at avisene er i krise, og en for en som mener at folk fortsatt leser aviser.`, D`For eksempel «Papiravisa har mistet over halvparten av leserne på ni år» og «To av tre leser fortsatt avis hver dag». Begge er riktige.`),
      O(3, D`Prisen på et månedskort gikk fra 400 kr til 500 kr. Selskapet sier at rabatten i forhold til enkeltbilletter fortsatt er 60 %. Hvem har rett: den som sier at prisen har økt 25 %, eller den som sier at tilbudet er like godt?`, D`Begge kan ha rett. Er rabatten fortsatt 60 %, har enkeltbillettene også blitt 25 % dyrere. Kortet er like godt *sammenliknet med enkeltbilletter*, men det koster mer enn før.`),
      O(3, D`En lege har 95 % vellykkede operasjoner, en annen 88 %. Hvorfor kan den andre likevel være den beste? Hvilket tall trenger du?`, D`Den andre kan få de vanskeligste pasientene. Du må sammenlikne like tilfeller: hvor mange som lykkes blant dem med samme alvorlighet.`),
      O(4, D`Kommunen skal kanskje stenge svømmehallen. Tallene (oppdiktet): 21 000 besøk i 2016, 18 000 i 2021 og 19 500 i 2025. Den koster 3,9 millioner kr i året. Kommunen har 6500 innbyggere. Skriv tre setninger for å stenge og tre for å beholde. Bruk bare riktige tall.`, D`For eksempel mot: færre besøk enn i 2016 (ned 7 %), hvert besøk koster 200 kr, hver innbygger betaler 600 kr i året. For: besøket har økt med over 8 % siden 2021, 19 500 besøk er tre per innbygger, 600 kr per innbygger er under 2 kr dagen.`),
      O(4, D`«Folk som eier piano, lever lenger. Kjøp piano.» Skriv et svar på høyst fire setninger til den som lager reklamen.`, D`For eksempel: De som eier piano, har ofte god råd og god plass, og god råd henger sammen med god helse. Det er ikke pianoet som gjør det. For å vite det måtte dere delt ut pianoer ved loddtrekning. Da ville dere nok funnet liten eller ingen forskjell.`),
      O(5, D`Bruk vindtallene fra Utsira i kapittel 6 (juni og oktober 2026). Skriv en reklametekst for en seilskole som bare holder kurs i oktober, uten en eneste usann setning. Skriv så en liste over det du utelot.`, D`Åpen oppgave. Teksten kan for eksempel peke på at en firedel av dagene hadde under 6,1 m/s, og at det sjelden er vindstille. Utelatt: at halvparten av dagene hadde 9,6 m/s eller mer, og at juni var roligere og jevnere.`)
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Test deg selv", inn: [
      D`Det er lett å finne feil når noen sier at den er der. Øv deg derfor på å stille spørsmålene også når alt ser ryddig ut. Begynn gjerne med dette: Hva er det tallet egentlig teller?`,
      { eks: D`Et treningssenter skriver: «Medlemmene våre har økt formen med 80 %!» Med liten skrift: 25 medlemmer fikk tilbud om en formtest. 10 møtte. 8 av dem ble bedre. Hva er galt?`, los: [
        D`80 % er *andelen som ble bedre*, 8 av 10. Det er ikke hvor mye formen økte.`,
        D`15 av 25 møtte ikke. De kan ha sluttet å trene. Regnes de med, vet vi bare at 8 av 25, altså 32 %, ble bedre.`,
        D`Ingen har sagt hvor mye bedre, eller hva som skjedde med folk som ikke trente der.`,
        D`Senteret har laget undersøkelsen selv og tjener på svaret. Det betyr ikke at den er gal, men at du bør se ekstra nøye etter.`] },
      D`### Protokollen, linje 7
      Avisa sier: *9 av 10 mener at hun ikke rundet fyret.*

      Prøv de fire spørsmålene. *Hvem?* 42 lesere som selv tok seg bryet med å skrive. *Hvor mange lot være?* Det står ikke. *Hva ble de spurt om?* Om en som leverer *falsk* logg, bør få beholde plassen. Det er et helt annet spørsmål, og svaret ligger alt i ordet «falsk». Selv den som trodde på Astri, kunne svart nei. *Hvem har laget den?* En avis med en annonse fra regattasjefen på samme side.

      Skriv *holder ikke*. Og selv om undersøkelsen hadde vært perfekt, ville den bare fortalt hva folk mente. Hvor en båt var klokka to en lørdag, avgjøres ikke ved avstemning.

      Legg merke til én ting til. «Havørn» ble årets vinner, og den eies av mannen som strøk konkurrenten. Det beviser ingen ting om hva som skjedde ved fyret. Det forklarer bare hvorfor noen andre burde ha regnet. Når en person både har interesse i svaret og bestemmer det, kalles det en **interessekonflikt**.

      Les til slutt hele avissida en gang til, også det som ikke handler om saken. Det er en god vane.

      ### Før du begynner
      - Hvem, hvor mange, hva og av hvem?
      - Forskjellen mellom prosenttall er prosentpoeng.
      - Finn startpunktet på aksen og på tidslinja.
      - Lag motpartens overskrift av de samme tallene.`
    ], oppg: [
      O(1, D`Andelen som svømmer, øker fra 20 % til 25 %. Hvor mange prosentpoeng og prosent er det?`, D`5 prosentpoeng, 25 %.`),
      O(1, D`Hvorfor er en avstemning på en nettside et dårlig utvalg?`, D`Folk velger selv om de vil svare, og de som er mest opptatt av saken, svarer oftest. Noen kan dessuten svare flere ganger.`),
      O(2, D`Skisser hvordan 200, 210 og 220 ser ut som søyler når aksen starter på 190. Hvor mange ganger så høy er den siste som den første?`, D`Høydene er 10, 20 og 30. Den siste er tre ganger så høy, enda tallet bare er 10 % større.`),
      O(2, D`Et lag har fått 30 mål til sammen etter tre kamper, 38 etter fire og 43 etter fem. Hvordan utvikler det seg?`, D`Snittet i de tre første var 10 per kamp, så 8 og så 5. Det går nedover.`),
      O(3, D`En vaskemiddelreklame sier «fjerner 99 % av flekkene». Et annet middel fjerner 98 %. Den første sier derfor at konkurrenten lar dobbelt så mange flekker sitte. Er det riktig? Er det rimelig?`, D`Riktig: 2 % er det dobbelte av 1 %. Om det er rimelig, kan diskuteres. Av hundre flekker er forskjellen én.`),
      O(3, D`Prisen på strøm var 1,00 kr i januar, 0,40 kr i juli og 0,90 kr i januar året etter. Lag to sanne overskrifter som ser ut til å motsi hverandre.`, D`For eksempel «Strømprisen er mer enn doblet på et halvt år» og «Strømmen er 10 % billigere enn i fjor».`),
      O(4, D`En skole har 12 % fravær og en annen 8 %. En avis tegner det med en akse fra 6 % til 13 % og skriver «Fraværet er tredobbelt». Finn feilen, og skriv en riktig setning.`, D`Søylene blir 6 og 2 høye, så den ene ser tre ganger så høy ut. Riktig: Fraværet er 4 prosentpoeng, altså 50 %, høyere.`),
      O(4, D`I en klasse på 25 har 60 % av jentene og 40 % av guttene lest boka. Noen sier at halvparten av klassen har lest den. Kan du være sikker? Når stemmer det?`, D`Nei. Det stemmer bare hvis det er like mange jenter som gutter, og det går ikke med 25. Med 15 jenter og 10 gutter er det $9+4=13$ av 25, altså 52 %.`),
      O(5, D`Du skal lage avissida på nytt, slik den burde vært. Skriv overskrift, tegn ett diagram, og ta med tre opplysninger som leseren trengte for å dømme selv. Bruk bare det du vet fra bilagene så langt.`, D`Åpen oppgave. En god side sier hva som er kontrollert og ikke: at farten forutsetter at klokkene går likt, at også de andre båtene er for raske, at fyret kunne ses på den avstanden, og hvem som leder juryen.`)
    ] }
  ],
  sam: [
    D`Et utvalg kan si noe om alle bare når det ligner på alle. Tilfeldig trekning er best.`,
    D`Forskjellen mellom to prosenttall er prosentpoeng. Endringen i forhold til startverdien er prosent.`,
    D`Søyler skal starte på 0. Se etter ujevne steg, bilder som vokser i flere retninger, utvalgte perioder og «til sammen hittil».`,
    D`At to ting følger hverandre, betyr ikke at den ene er årsak til den andre.`,
    D`Riktige tall kan velges ut for å støtte et syn. Spør hva motparten ville vist.`,
    D`Finn kilden, året og antallet. Prøv tall du liker, like hardt som andre.`] }
]];
}
