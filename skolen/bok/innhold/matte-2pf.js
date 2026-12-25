/* Lærebok: Matematikk 2P, kapittel 6: kumulativ frekvens, utvalg, analyse av et datasett og tall i mediene. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Ekte tall: folketallet i Vågan kommune etter alder per 1. januar (SSB tabell 07459), hentet i desember 2026. Klassene er regnet ut fra tallene for hvert alderstrinn. */
{
const { D, K, n1, tx, L, R, C, P, svg, akse, hist, kurve, tabell, stolper, O, paastand, dom } = BOKER["matte-2p"].hj;
const KUM = [[0, 0], [1, 35.1], [2, 57.9], [3, 72.8], [4, 82.4], [5, 88.7], [6, 92.8], [7, 95.5], [8, 97.1], [9, 98.2], [10, 98.9], [11, 99.4], [12, 99.7], [13, 99.9], [14, 100]];
const V06 = [[0, 18, 114.9], [18, 30, 106.1], [30, 50, 119.8], [50, 67, 116.2], [67, 80, 64.7], [80, 100, 23.3]], V26 = [[0, 18, 99.9], [18, 30, 111.9], [30, 50, 133.3], [50, 67, 126.4], [67, 80, 107.5], [80, 100, 27.5]];
const UNGE = [2068, 2043, 2014, 1985, 2006, 1999, 1969, 1938, 1953, 1931, 1958, 1942, 1959, 1960, 1947, 1885, 1853, 1849, 1826, 1827, 1799], ELDRE = [1307, 1318, 1295, 1299, 1334, 1337, 1372, 1409, 1444, 1463, 1520, 1570, 1609, 1625, 1674, 1749, 1810, 1845, 1890, 1916, 1947];
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 6 */
{ navn: "Data fra lokalsamfunn og medier", laer: [
    "Regne ut relativ og kumulativ frekvens, og bruke dem til å svare på spørsmål",
    "Vurdere om et utvalg er representativt, og finne feilkilder i en undersøkelse",
    "Ta et datasett fra spørsmål til funn: rydde, regne, vise og forklare",
    "Vurdere din egen og andres presentasjon av tall",
    "Avsløre misvisende diagrammer og overskrifter som sier for mye"],
  inn: [D`En lytter fra Vågan i Lofoten hadde fått med seg noe på en kaffebar i Svolvær:`,
    { f: paastand(6) },
    D`Elvestrand finnes bare i denne boka. Vågan finnes på ordentlig. Der bodde det 9 905 mennesker 1. januar 2026, og Statistisk sentralbyrå har tall for hvert eneste alderstrinn, år for år. De ligger åpent på nettet, og hvem som helst kan bruke dem.

    «Så da er det bare å slå opp», sa Tarjei. Det er det. Men et tall du har slått opp, er ikke det samme som et svar. Hva er en pensjonist? Når slutter man å være unge? I dette kapittelet går vi veien fra rå tall til en setning du kan stå for.`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Andeler og løpende summer", ferd: ["m12p-kumulativ"], antall: [1, 1, 1, 0, 0], inn: [
      D`I kapittel 1 så vi hvor mange som lastet ned den siste episoden i høst, dag for dag. Det var 356 den første dagen, 231 den neste og så videre. Etter to uker var det 1 013 til sammen. Jon Isak lurer på noe annet nå: Hvor lenge må de vente før *de fleste* har hentet episoden?

      Da trenger han to nye kolonner. **Relativ frekvens** er andelen av det hele: frekvensen delt på totalen. **Kumulativ frekvens** er en løpende sum: hvor mange det er *til og med* den raden.`,
      { tab: [["Dag", "Frekvens", "Relativ", "Kumulativ"], ["1", "356", "35,1 %", "356"], ["2", "231", "22,8 %", "587"], ["3", "150", "14,8 %", "737"], ["4", "98", "9,7 %", "835"], ["5", "64", "6,3 %", "899"], ["6", "41", "4,0 %", "940"], ["7", "27", "2,7 %", "967"], ["8–14", "46", "4,5 %", "1 013"]], t: "Nedlastinger av den siste episoden i høst. De sju siste dagene er slått sammen." },
      { regel: D`$$\text{relativ frekvens}=\frac{\text{frekvens}}{\text{antall i alt}}$$

        Den **kumulative frekvensen** får du ved å legge til én frekvens om gangen. Det siste tallet skal være lik antallet i alt. Er det ikke det, har du regnet feil et sted.`, navn: "Relativ og kumulativ frekvens" },
      { eks: D`Bruk tabellen til å svare: a) Hvor mange hentet episoden i løpet av de tre første dagene? b) Hvor mange prosent er det? c) Hvor mange hentet den etter dag 5?`, los: [
        D`a) Den kumulative frekvensen for dag 3 er 737.`,
        D`b) $\frac{737}{1\,013}\approx 0,728$, altså 72,8 %. Det er den **kumulative relative frekvensen**.`,
        D`c) De som er igjen når vi trekker fra alle til og med dag 5: $1\,013-899=114$.`] },
      D`### Medianen, kvartilene og de andre
      Den kumulative frekvensen er den raskeste veien til medianen. Nedlasting nummer 507 er i midten av 1 013. Etter dag 1 er vi på 356, og etter dag 2 på 587. Nummer 507 kom altså på dag 2, så medianen er dag 2. Halvparten av nedlastingene kommer i løpet av to dager.

      På samme måte finner vi når 90 % har hentet den: $0,90\cdot 1\,013\approx 912$. Etter dag 5 er vi på 899, og etter dag 6 på 940. Det skjer på dag 6.`,
      { f: kurve([["", KUM, "bla"]], { x: [0, 14], y: [0, 100], steg: 2, stegY: 25, b: 460, h: 250, enhet: "prosent av alle nedlastinger, til og med dag" }), t: "En kumulativ kurve stiger alltid eller ligger flatt. Den går aldri ned, for ingen kan angre en nedlasting." },
      D`Kurven er bratt der det skjer mye og flat der det skjer lite. Vil du lese av medianen, går du inn fra 50 % på den loddrette aksen, bort til kurven og rett ned.

      ### Bare noen spørsmål
      Tabellen svarer på fire slags spørsmål. Legg merke til ordene.`,
      { tab: [["Spørsmålet", "Regnestykket", "Svar"], ["høyst dag 4", "les av", "835"], ["akkurat dag 4", "$835-737$", "98"], ["mer enn dag 4", "$1\\,013-835$", "178"], ["fra og med dag 2 til og med dag 4", "$835-356$", "479"]], t: "Er du i tvil, så skriv opp hvilke dager som skal være med." },
      { feil: D`Den kumulative frekvensen for dag 4 er 835, så 835 hentet episoden på dag 4.`, rett: D`835 er alle *til og med* dag 4. På selve dag 4 var det $835-737=98$.` },
      D`### Hvorfor andeler?
      Skal du sammenligne to grupper av ulik størrelse, er antall nesten ubrukelig. Vågan har 1 947 innbyggere som har fylt 67. Hele Norge har 959 633. Det sier bare at Norge er størst. Andelene er $\frac{1\,947}{9\,905}\approx 19,7\,\%$ og $\frac{959\,633}{5\,627\,400}\approx 17,1\,\%$. *Nå* kan vi si noe: Vågan har en litt eldre befolkning enn landet (tall per 1. januar 2026, kilde: SSB).`,
      { tenk: D`Kan den kumulative frekvensen være lik på to rader etter hverandre? Hva betyr det?`, svar: D`Ja. Da er frekvensen 0 på den siste av dem. Det kom ingen nye.` }
    ], oppg: [
      O(1, D`25 elever svarte på hvor mange bøker de har lest i år. 0 bøker: 6 elever. 1: 9. 2: 7. 3: 3. Lag en tabell med relativ og kumulativ frekvens.`, D`Relativ: 0,24, 0,36, 0,28 og 0,12. Kumulativ: 6, 15, 22 og 25.`),
      O(1, D`Den kumulative frekvensen er 8, 19, 31, 38 og 40 for verdiene 1 til 5. a) Hvor mange er det i alt? b) Hvor mange har verdien 3?`, D`a) 40 b) $31-19=12$`),
      O(2, D`Finn medianen når den kumulative frekvensen er 8, 19, 31, 38 og 40 for verdiene 1 til 5.`, D`Nummer 20 og 21 er i midten. Begge har verdien 3, for 19 har høyst 2. Medianen er 3.`),
      O(2, D`En butikk hadde 1 250 kunder på en lørdag. 14 % kom før klokka 10 og 46 % før klokka 13. Hvor mange kom mellom 10 og 13?`, D`$46-14=32\,\%$, og $0,32\cdot 1\,250=400$ kunder.`),
      O(3, D`Karakterene på en prøve: 1: 2 elever, 2: 5, 3: 9, 4: 8, 5: 4, 6: 2. a) Hvor mange prosent fikk 4 eller bedre? b) Finn medianen med kumulativ frekvens. c) Finn kvartilene.`, D`Det er 30 elever. a) $\frac{14}{30}\approx 46,7\,\%$. b) Kumulativ 2, 7, 16, 24, 28, 30. Nummer 15 og 16 har 3. c) Nedre kvartil er nummer 8: 3. Øvre er nummer 23: 4.`),
      O(3, D`På en skole med 420 elever kommer 63 for sent en gang i måneden eller oftere. På en annen med 180 elever er det 36. Hvilken skole har størst problem? Regn ut andelene.`, D`15 % og 20 %. Den minste skolen har størst andel, selv om det er færre elever.`),
      O(4, D`En kumulativ kurve over ventetid er bratt fra 0 til 10 minutter, flat fra 10 til 25 og litt bratt igjen fra 25 til 30. Forklar hva som kan ha skjedd, og hva du kan si om medianen hvis kurven er på 70 % etter 10 minutter.`, D`Det er to grupper: de fleste ventet kort, ingen ventet mellom 10 og 25 minutter, og noen ventet rundt en halv time. Medianen er under 10 minutter, for 50 % er passert før det.`),
      O(5, D`Elevene i to klasser har svart på det samme spørsmålet. I A sa 12 av 20 ja, og i B sa 18 av 40 ja. a) Finn andelen i hver klasse og samlet. b) Hvorfor er den samlede andelen ikke midt mellom de to?`, D`a) 60 %, 45 % og $\frac{30}{60}=50\,\%$. b) Klasse B er dobbelt så stor og teller dobbelt så mye. $\frac{20\cdot 60+40\cdot 45}{60}=50$.`)
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Hvem har svart?", ferd: ["m12p-utvalg"], antall: [1, 1, 1, 1, 0], inn: [
      D`På slutten av hver episode ber Tarjei lytterne svare på et spørsmål i appen: *Hørte du hele episoden?* Etter episode 5 hadde 84 svart, og 74 av dem sa ja.

      «88 prosent», leste Tarjei høyt. «88 prosent av lytterne våre hører hele episoden!» Han så seg rundt. Eldbjørg skrev.

      Regnestykket er riktig: $\frac{74}{84}\approx 0,88$. Men i 5A så vi på lyttetidene til 20 tilfeldige lyttere. Der var det 6 av 20 som hørte til slutten, altså 30 %. Hvordan kan det være så stor forskjell?

      Se på *når* spørsmålet ble stilt. Det kom på slutten av episoden. De som slo av etter fem minutter, fikk aldri høre det. Tarjei hadde spurt dem som var igjen, om de var der.

      ### Populasjon og utvalg
      Alle du vil vite noe om, kalles **populasjonen**. De du faktisk får svar fra, er **utvalget**. Et utvalg er **representativt** når det ligner på populasjonen i det som betyr noe for spørsmålet. Først da kan du bruke svaret fra de få til å si noe om de mange.`,
      { f: svg(480, 210, (() => { let s = ""; const farge = i => (i * 7 + (i >> 2)) % 10 < 3 ? "oransje" : "bla"; for (let i = 0; i < 100; i++) { s += C(113 + (i % 20) * 13.4, 30 + ((i / 20) | 0) * 15, 4.6, farge(i), { k: "none", o: .8 }); } s += F.tx(240, 14, "populasjonen: 30 av 100 er oransje", { s: 15 }); const g = (x, t, l, u) => R(x, 128, 200, 40, "none", { r: 4 }) + l.map((f, i) => C(x + 19 + i * 18, 148, 6, f ? "oransje" : "bla", { k: "none", o: .85 })).join("") + F.tx(x + 100, 188, t, { s: 15.5 }) + F.tx(x + 100, 206, u, { s: 15, v: 500 }); return s + g(12, "tilfeldig trukket", [0, 1, 0, 0, 1, 0, 0, 0, 1, 0], "3 av 10 oransje") + g(262, "valgte selv å svare", [1, 1, 1, 0, 1, 1, 1, 1, 0, 1], "8 av 10 oransje"); })(), "Hundre prikker der 30 er oransje. Et tilfeldig utvalg på ti har tre oransje. Et utvalg der folk valgte selv, har åtte oransje", 560), t: "Begge utvalgene er på ti. Bare det ene ligner på dem de skal si noe om." },
      D`Den sikreste måten er å **trekke tilfeldig**, slik at alle i populasjonen har like stor sjanse for å bli med. Størrelsen redder ikke et skjevt utvalg. Tusen personer som er trukket ut, sier mer om Norge enn hundre tusen som har valgt å svare på en nettavstemning.

      ### Hvor nøyaktig er det?
      Selv et tilfeldig utvalg treffer sjelden helt. Trekker du på nytt, får du et litt annet svar. Denne usikkerheten kalles **feilmargin**. En tommelfingerregel for andeler er at den er omtrent $\frac{1}{\sqrt{n}}$, der $n$ er antall spurte.`,
      { eks: D`Hvor stor er feilmarginen når antallet tilfeldige personer som er spurt, er: a) 100 b) 400 c) 1 000`, los: [
        D`a) $\frac{1}{\sqrt{100}}=0,10$, altså rundt 10 prosentpoeng opp eller ned.`,
        D`b) $\frac{1}{\sqrt{400}}=0,05$, altså 5 prosentpoeng.`,
        D`c) $\frac{1}{\sqrt{1\,000}}\approx 0,032$, altså rundt 3 prosentpoeng.`,
        D`For å halvere feilmarginen må du spørre *fire* ganger så mange. Derfor stopper mange undersøkelser på omtrent tusen.`] },
      D`Går et parti fra 21 % til 22 % i en måling med tusen spurte, kan endringen altså være helt tilfeldig. Og husk: Feilmarginen handler bare om tilfeldigheter. Er utvalget skjevt, hjelper den ikke. For de 84 lytterne til Tarjei ville regelen gitt 11 prosentpoeng, men feilen var på nesten 60.

      ### Andre feilkilder
      Et utvalg kan være godt trukket og likevel gi feil svar.`,
      { tab: [["Feilkilde", "Hva som skjer", "Eksempel"], ["Frafall", "de som ikke svarer, skiller seg fra resten", "1 000 får skjemaet, 310 svarer"], ["Ledende spørsmål", "spørsmålet peker mot et svar", "«Er du enig i at den farlige veien må utbedres?»"], ["Ønsket svar", "folk svarer det som tar seg best ut", "«Leser du brukervilkårene?»"], ["Dårlig hukommelse", "folk gjetter", "«Hvor mange timer sov du i forrige måned?»"], ["Målefeil", "noe er målt eller skrevet galt", "2180 i stedet for 218"]], t: "Fem ting å se etter i en undersøkelse." },
      { eks: D`En kommune sendte et skjema om et nytt kulturhus til 1 000 tilfeldige innbyggere. 310 svarte, og 217 av dem var for. Ordføreren sier at 70 % av innbyggerne er for. Er det riktig?`, los: [
        D`$\frac{217}{310}=0,70$. 70 % av *dem som svarte*, er for.`,
        D`Svarprosenten er 31 %. Vi vet ikke hva de 690 andre mener.`,
        D`Verste fall: Var alle de 690 imot, ville bare $\frac{217}{1\,000}=21,7\,\%$ vært for. Var alle for, ville det vært $\frac{907}{1\,000}=90,7\,\%$.`,
        D`Sannheten er neppe så ekstrem, men folk som bryr seg mye, svarer oftere. En ærlig setning er: «70 % av de 310 som svarte, er for.»`] },
      { regel: D`Når du skriver om en undersøkelse, tar du alltid med:

        - hvem som er spurt, og hvordan de ble valgt
        - hvor mange som svarte, og hvor mange som ble spurt
        - når det var, og hva spørsmålet var, ord for ord`, navn: "Det leseren trenger å vite" },
      { gjor: D`Lag en undersøkelse med ett spørsmål til skolen din. Bestem populasjonen. Finn en måte å trekke 30 tilfeldige på, som ikke er «de jeg møter i kantina». Skriv spørsmålet på to måter, én nøytral og én ledende, og la to andre avgjøre hvilken som er hvilken. Ikke samle navn eller annet som kan vise hvem som har svart.`, navn: "Tretti tilfeldige" },
      { tenk: D`Hvorfor er «de jeg møter i kantina» et dårlig utvalg?`, svar: D`De som har med mat, er syke, har fri eller spiser et annet sted, kommer aldri med. Og du velger lett folk du kjenner. Da ligner utvalget på deg, ikke på skolen.` }
    ], oppg: [
      O(1, D`Hva er populasjonen, og hva er utvalget? a) Et firma tester 50 lyspærer av 20 000. b) En lærer spør 6 elever i klassen om hvor lang tid leksene tok.`, D`a) Alle de 20 000 pærene, og de 50 som er testet. b) Alle elevene i klassen, og de 6.`),
      O(1, D`Skriv spørsmålet nøytralt: «Synes du også at skolen starter altfor tidlig?»`, D`For eksempel: «Når bør skoledagen starte? Før 8, mellom 8 og 9, etter 9 eller vet ikke.»`),
      O(2, D`Omtrent hvor stor er feilmarginen når 2 500 tilfeldige personer er spurt?`, D`$\frac{1}{\sqrt{2\,500}}=0,02$, altså rundt 2 prosentpoeng.`),
      O(2, D`640 fikk en undersøkelse, og 256 svarte. Hva er svarprosenten og frafallet?`, D`40 % svarte. Frafallet er 60 %.`),
      O(3, D`En avis spør på nettsiden: «Bør bompengene fjernes?» 8 400 svarer, og 91 % sier ja. En tilfeldig undersøkelse med 1 000 spurte gir 58 %. Hvilken tror du mest på? Gi to grunner.`, D`Den tilfeldige. På nettsiden velger folk selv om de vil svare, og de som er mest irriterte, svarer oftest. Samme person kan også svare flere ganger. At det er 8 400 svar, hjelper ikke når utvalget er skjevt.`),
      O(4, D`Et parti gikk fra 4,2 % til 3,8 % i en måling med 1 000 spurte. Overskriften var «Raser under sperregrensa». Vurder overskriften.`, D`Endringen på 0,4 prosentpoeng er mye mindre enn feilmarginen, som for små partier er omtrent 1,2 prosentpoeng. Den kan være tilfeldig. «Raser» er feil ord. En riktigere overskrift er «Fortsatt rundt sperregrensa».`),
      O(4, D`Under andre verdenskrig undersøkte man fly som kom tilbake med kulehull, for å finne ut hvor de trengte mer panser. Matematikeren Abraham Wald sa at de skulle forsterke stedene der det *ikke* var hull. Hvorfor?`, D`Utvalget var bare fly som hadde klart seg hjem. Fly som ble truffet de andre stedene, kom ikke tilbake. Hullene viste altså hvor et fly tåler å bli truffet. Det er samme feil som spørsmålet på slutten av episoden.`),
      O(5, D`Lag en plan for å finne ut hvor stor andel av lytterne til en podkast som hører hele episoden. Forklar populasjon, utvalg, metode og minst to feilkilder du ikke blir kvitt.`, D`For eksempel: Populasjonen er alle som laster ned episode 6. Trekk 200 tilfeldige avspillinger fra loggen, og se hvor langt de kom. Feilkilder: En person kan høre på to enheter, noen lar den gå mens de sover, og de som hører uten nett, kan mangle i loggen.`)
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Fra tall til funn", ferd: ["m12p-datasett"], antall: [1, 1, 1, 1, 0], inn: [
      D`Nå skal vi gjøre hele jobben, fra et spørsmål til en ferdig presentasjon. Jon Isak trengte et datasett til en oppgave på skolen, og han valgte Vågan. Vi følger ham steg for steg, og til slutt vurderer vi resultatet.`,
      { regel: D`1. **Spør.** Hva vil du finne ut?
        2. **Finn data.** Hvem har laget dem, når, og hva teller de?
        3. **Rydd.** Mangler noe, eller er noe umulig?
        4. **Regn.** Velg mål som svarer på spørsmålet.
        5. **Vis.** Velg ett diagram som gjør funnet tydelig.
        6. **Forklar.** Hva fant du, og hva kan du ikke vite?`, navn: "Seks steg" },
      D`### 1. Spør
      «Jeg vil finne noe ut om Vågan» er ikke et spørsmål. «Har Vågan fått en eldre befolkning?» er bedre. Jon Isak endte på: *Hvordan er alderen til innbyggerne i Vågan endret fra 2006 til 2026, og er det mer eller mindre enn i landet ellers?* Da vet han hvilke tall han trenger, og når han er ferdig.

      ### 2. Finn data
      SSB har en tabell med folketallet i hver kommune etter alder (tabell 07459). Jon Isak hentet Vågan for 2006 og 2026 med ett tall per alderstrinn. Det er 106 rader per år. Han skrev opp kilde, tabellnummer og dato før han gjorde noe annet.

      ### 3. Rydd
      Før du regner, må du vite hva ett tall i datasettet *er*. Her er det personer som var registrert som bosatt 1. januar. Studenter som bor i Tromsø, men ikke har meldt flytting, er med. Turister er ikke med.

      Det høres pirkete ut, men det er her det ofte går galt. «Se her», sa Tarjei, som hadde fått fram statistikken til podkasten. «1 090 mennesker hørte episode 4!» Eldbjørg noterte.

      Tallet er riktig, men det teller *nedlastinger*. En som henter episoden både på mobilen og på pc-en, er to nedlastinger og ett menneske. En som henter den og aldri hører den, er én nedlasting og null lyttere. Det riktige er: «Episode 4 er lastet ned 1 090 ganger.»

      Så kontrollerte Jon Isak summene. De 106 tallene for 2026 skal bli 9 905, og det gjorde de. Et år med 40 000 innbyggere eller et alderstrinn med minus tre personer ville vært et tegn på at noe var galt.

      ### 4. Regn
      106 rader er for mye å vise fram. Han samlet dem i klasser.`,
      { tab: [["Alder", "2006", "2026"], ["$[0;\\,18⟩$", "2 068", "1 799"], ["$[18;\\,30⟩$", "1 273", "1 343"], ["$[30;\\,50⟩$", "2 397", "2 667"], ["$[50;\\,67⟩$", "1 976", "2 149"], ["$[67;\\,80⟩$", "841", "1 397"], ["$[80;\\,100⟩$", "466", "550"], ["**I alt**", "**9 021**", "**9 905**"]], t: "Innbyggere i Vågan per 1. januar. De få som har fylt 100, er regnet med i den siste klassen. Kilde: SSB, tabell 07459." },
      { eks: D`Anslå gjennomsnittsalderen i Vågan i 2026 fra tabellen.`, los: [
        D`Klassemidtpunktene er 9, 24, 40, 58,5, 73,5 og 90.`,
        D`Produktene er $9\cdot 1\,799=16\,191$, $24\cdot 1\,343=32\,232$, $40\cdot 2\,667=106\,680$, $58,5\cdot 2\,149=125\,716,5$, $73,5\cdot 1\,397=102\,679,5$ og $90\cdot 550=49\,500$.`,
        D`Summen er 432 999. $\frac{432\,999}{9\,905}\approx 43,7$ år.`,
        D`På samme måte blir snittet for 2006 omtrent 40,4 år. Økningen er på 3,3 år.`] },
      D`Er det mye eller lite? Hos SSB finnes gjennomsnittsalderen for hele landet. Den gikk fra 38,8 til 41,8 år i den samme perioden, altså 3,0 år. Vågan er eldre enn landet, men er blitt eldre i omtrent samme takt. SSB har regnet nøyaktig for Vågan også og fått 40,1 og 43,4. Anslaget fra klassene bommet med 0,3 år begge gangene, og *endringen* ble den samme.

      ### 5. Vis
      Klassene er ulikt brede, så her må høyden i histogrammet være frekvens delt på bredde: personer per alderstrinn. For $[67;\,80⟩$ i 2026 er den $\frac{1\,397}{13}\approx 107$.`,
      { rad: [
        { f: hist(V06, { x: [0, 100, 20], y: [140, 20], b: 250, h: 240, xnavn: "alder", ynavn: "personer per alderstrinn" }), t: "2006" },
        { f: hist(V26.map(k => [...k, "oransje"]), { x: [0, 100, 20], y: [140, 20], b: 250, h: 240, xnavn: "alder", ynavn: "personer per alderstrinn" }), t: "2026" }
      ], t: "Samme akser på begge, ellers kan de ikke sammenlignes. Se på klassen fra 67 til 80 år." },
      D`### 6. Forklar
      Her er det Jon Isak først leverte:`,
      { les: "Første utkast", tekst: D`Folk i Vågan blir eldre. I 2006 var gjennomsnittsalderen 40,4 og nå er den 43,7. Det er fordi de unge flytter ut. Om 20 år kommer den til å være 47.` },
      D`Tallene er riktige. Likevel er det fire ting å gripe fatt i.

      - Det står ikke hvor tallene kommer fra. Ingen kan kontrollere dem.
      - «Fordi de unge flytter ut» er en *forklaring*, og den finnes ikke i datasettet. At folk lever lenger, og at det fødes færre, kan være like viktig. Tallene viser ikke årsaken.
      - «Kommer til å være 47» bruker en modell langt utenfor det han har undersøkt. Det kjenner du fra kapittel 1.
      - Leseren får ikke vite om 3,3 år er mye.

      Så skrev han på nytt:`,
      { les: "Andre utkast", tekst: D`Gjennomsnittsalderen i Vågan økte fra omtrent 40,4 år i 2006 til 43,7 år i 2026 (regnet ut fra SSB, tabell 07459, tall per 1. januar). I hele landet økte den omtrent like mye, med 3,0 år.

        Den største endringen er i gruppa fra 67 til 80 år. Den vokste fra 841 til 1 397 personer, altså med 66 %. I samme periode ble det 13 % færre under 18 år, selv om kommunen fikk nesten 900 flere innbyggere.

        Snittene er anslag, fordi jeg har samlet alderen i klasser. Tallene viser at alderen er endret, men ikke hvorfor. For å finne ut det måtte jeg også ha sett på fødsler, dødsfall og flytting.` },
      { eks: D`Kontroller de to prosentene i det andre utkastet.`, los: [
        D`Fra 67 til 80 år: $\frac{1\,397}{841}\approx 1,661$. Det er en økning på 66 %.`,
        D`Under 18 år: $\frac{1\,799}{2\,068}\approx 0,870$. Det er en nedgang på 13 %.`] },
      D`Hva er det som gjør det andre utkastet bedre? Ikke at det er lengre. Det svarer på spørsmålet han stilte, det sier hvor tallene er fra, det løfter fram det viktigste funnet, og det sier fra om hva det ikke vet.`,
      { tab: [["Spørsmål til en presentasjon", "Utkast 1", "Utkast 2"], ["Er tallene riktige?", "ja", "ja"], ["Står kilde og år?", "nei", "ja"], ["Er noe sammenlignet?", "nei", "med landet"], ["Er det viktigste funnet tydelig?", "delvis", "ja"], ["Er det sagt mer enn tallene viser?", "ja", "nei"], ["Er usikkerheten nevnt?", "nei", "ja"]], t: "Bruk listen på dine egne tekster også. Læreren din kan legge vekt på flere ting." },
      { gjor: D`Gjør det samme med din egen kommune. Finn folketallet etter alder på ssb.no, velg to år, og følg de seks stegene. Skriv til slutt høyst 120 ord. Bytt med en annen, og bruk listen over til å vurdere hverandre. I regneark er disse funksjonene nyttige: SUMMER, GJENNOMSNITT, MEDIAN, KVARTIL og STDAV.P.`, navn: "Din kommune" }
    ], oppg: [
      O(1, D`Finn det tallet som må være feil: vekt på ti epler i gram: 142, 155, 138, 161, 1 490, 150, 147, 139, 158, 144. Hva tror du har skjedd, og hva gjør du?`, D`1 490 gram er umulig. Sannsynligvis er det skrevet en null for mye, og det skal stå 149. Vei eplet på nytt hvis du kan. Hvis ikke, tar du det ut og skriver at du har gjort det.`),
      O(1, D`Hvilket diagram passer? a) hvordan folketallet har endret seg i 20 år b) fordelingen av reisetid for 200 personer c) sammenhengen mellom temperatur og strømforbruk`, D`a) Linjediagram b) Histogram c) Punktdiagram`),
      O(2, D`I 2006 var 1 307 av 9 021 innbyggere i Vågan 67 år eller eldre. I 2026 var det 1 947 av 9 905 (kilde: SSB). Regn ut andelene og endringen i prosentpoeng.`, D`14,5 % og 19,7 %. Økningen er på omtrent 5,2 prosentpoeng.`),
      O(3, D`Bruk tabellen for Vågan. Anslå medianalderen i 2006.`, D`Halvparten av 9 021 er 4 510,5. Til og med $[18;\,30⟩$ er det 3 341. Vi trenger 1 169,5 av 2 397: $30+\frac{1\,169,5}{2\,397}\cdot 20\approx 39,8$ år.`),
      O(3, D`Bruk tabellen for Vågan. Hvilken klasse har vokst mest i antall, og hvilken har vokst mest i prosent?`, D`$[67;\,80⟩$ har vokst mest på begge måter: 556 personer og 66 %.`),
      O(3, D`En elev skriver: «Klassen $[30;\,50⟩$ er størst, så det er flest i trettiårene.» Hva er galt?`, D`Klassen er 20 år bred og dekker både trettiårene og førtiårene. At den er størst, kan komme av at den er bred. Tabellen sier ingenting om hvert tiår.`),
      O(4, D`Lag en kort presentasjon (60–100 ord) av dette datasettet: besøkende på et bibliotek i uke 10: mandag 184, tirsdag 201, onsdag 176, torsdag 260, fredag 142, lørdag 305. Torsdag var det forfatterkveld. Ta med minst ett mål, ett funn og én ting du ikke kan vite.`, D`For eksempel: «Biblioteket hadde 1 268 besøkende i uke 10, i snitt 211 per åpningsdag. Lørdag var travlest med 305. Torsdag hadde 260, som er flere enn de andre hverdagene, som lå mellom 142 og 201. Det kan henge sammen med forfatterkvelden, men én uke er for lite til å vite det sikkert. Vi vet heller ikke om noen kom flere ganger.»`),
      O(5, D`Gjennomsnittet i utkastet er regnet fra klasser. Velg klassen $[80;\,100⟩$ og argumenter for at midtpunktet 90 er for høyt. Hva skjer med anslaget hvis du bruker 85 i 2026?`, D`Det er mange flere på 81 enn på 98, så snittet i klassen er under 90. Med 85 blir produktet $85\cdot 550=46\,750$, og snittet $\frac{430\,249}{9\,905}\approx 43,4$ år. Det er det samme som SSB har regnet ut.`)
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Tall i nyhetene", ferd: ["m12p-medier"], antall: [1, 1, 1, 0, 0], inn: [
      D`Eldbjørg var korrekturleser i Elvestrand Blad fra 1977 til 2011. Hun leste alt før det ble trykt. I tillegg førte avisa liste over **rettelser**, altså feil som ble oppdaget etterpå og rettet i avisa dagen etter. Jon Isak fant listen i et skap og laget et diagram.`,
      { f: akse([["2006", 43, "43"], ["2007", 39, "39"], ["2008", 46, "46"], ["2009", 41, "41"], ["2010", 38, "38"], ["2011", 44, "44"], ["2012", 3, "3", "rod"], ["2013", 1, "1", "rod"], ["2014", 0, "0", "rod"], ["2015", 0, "0", "rod"]], 0, 50, 10, { b: 480, h: 220 }), t: "Rettelser i Elvestrand Blad per år. Fra 2014 til avisa ble lagt ned i 2021 var det ingen." },
      D`«Se så flinke de ble!» sa Tarjei. «Ikke én rettelse på åtte år!»

      Eldbjørg sa bare: «Jeg ble sagt opp ved nyttår 2012.»

      Avisa hadde ikke sluttet å ta feil. Den hadde sluttet å *finne* dem. Søylene viser ikke antall feil, men antall feil som ble oppdaget og rettet. Hun så på koppen sin, snudde den så skriften vendte bort, og spurte om de kunne gå videre.

      Dette er det første og viktigste spørsmålet til et tall i en nyhet: *Hva er det egentlig som er telt?* Når politiet får inn flere anmeldelser av nettsvindel, kan det være mer svindel. Det kan også være at flere anmelder.`,
      { regel: D`1. **Hva** er telt eller målt, og hvem har gjort det?
        2. **Hvem og hvor mange** gjelder det?
        3. **Prosent av hva?** Hvor stort er tallet i utgangspunktet?
        4. **Sammenlignet med hva?** Hvilket år eller sted er valgt?
        5. **Hvem** har nytte av at jeg tror på dette?`, navn: "Fem spørsmål til et tall i nyhetene" },
      D`### Se på aksen
      Månedslønna i Norge var 59 370 kr i snitt i 2024 og 62 070 kr i 2025 (kilde: SSB). Her er de samme to tallene tegnet to ganger:`,
      { rad: [
        { f: akse([["2024", 59370, "59 370", "rod"], ["2025", 62070, "62 070", "rod"]], 59000, 62500, 500, { b: 250, h: 220 }), t: "Aksen starter på 59 000." },
        { f: akse([["2024", 59370, "59 370"], ["2025", 62070, "62 070"]], 0, 70000, 10000, { b: 250, h: 220 }), t: "Aksen starter på 0." }
      ], t: "Økningen er på 4,5 % i begge. Til venstre ser den ut som en åttedobling." },
      { eks: D`Hvor mange ganger så høy er den andre søyla som den første i diagrammet til venstre?`, los: [
        D`Den første er $59\,370-59\,000=370$ høy, og den andre er $62\,070-59\,000=3\,070$.`,
        D`$\frac{3\,070}{370}\approx 8,3$. Øyet ser en økning på 730 %, mens den virkelige er 4,5 %.`,
        D`I et *linjediagram* kan det være greit å kutte aksen, for der leser vi endringer og ikke høyder. Men da skal det gå tydelig fram.`] },
      D`### Prosent av noe lite
      «Risikoen er doblet!» Fra 2 til 4 av 10 000 er en dobling. Det er en økning på 100 %. Det er også en økning på 2 av 10 000, altså 0,02 *prosentpoeng*. Begge deler er sant, og bare den ene blir overskrift. Se etter hvor stort tallet var i utgangspunktet.

      ### Antall eller andel
      By A har 150 innbrudd i året og by B har 45. By A er den tryggeste. Hvordan? A har 60 000 innbyggere og B har 9 000. Per 1 000 innbyggere er det 2,5 innbrudd i A og 5 i B. En stor by har flest av nesten alt, også flest tannleger.`,
      { eks: D`I 2006 var 2 068 innbyggere i Vågan under 18 år, og 1 799 i 2026. Folketallet gikk fra 9 021 til 9 905. Lag to sanne setninger med hvert sitt tall, der den ene høres mer dramatisk ut enn den andre.`, los: [
        D`Antall: $\frac{1\,799}{2\,068}\approx 0,870$. «Antallet barn og unge har sunket med 13 % på 20 år.»`,
        D`Andel: $\frac{2\,068}{9\,021}\approx 22,9\,\%$ og $\frac{1\,799}{9\,905}\approx 18,2\,\%$. «Andelen barn og unge har sunket med 4,8 prosentpoeng.»`,
        D`Regnet i prosent av andelen er nedgangen enda større: $\frac{18,2}{22,9}\approx 0,79$, altså 21 %. Tre tall, én utvikling.`] },
      D`### Når to ting følger hverandre
      Her er prisindeksen og antall innbyggere som har fylt 67 år, i Vågan:`,
      { tab: [["År", "KPI", "67 år eller mer"], ["2006", "61,1", "1 307"], ["2010", "66,9", "1 334"], ["2016", "75,2", "1 520"], ["2020", "81,5", "1 674"], ["2025", "100", "1 916"]], t: "Når den ene øker, øker den andre. Kilde: SSB." },
      D`Blir melka dyrere av at folk i Svolvær fyller 67? Selvfølgelig ikke. Begge tallene stiger med tida, hver av sin grunn. At to størrelser følger hverandre, heter **korrelasjon**. Det beviser ikke at den ene er **årsaken** til den andre. Det kan være tilfeldig, det kan være en tredje ting som påvirker begge, og det kan være at det går motsatt vei av det du tror.`,
      { feil: D`Byer med mange brannmenn har mange branner. Vi bør altså ha færre brannmenn.`, rett: D`Store byer har mange av begge deler. Folketallet er den tredje faktoren som forklarer sammenhengen.` },
      { snakk: D`Finn en nyhet med et tall i overskriften. Bruk de fem spørsmålene. Skriv en ny overskrift som er like kort, men som du kan stå for. Var det mulig? Hva måtte ut?` }
    ], oppg: [
      O(1, D`Et diagram har en akse som går fra 90 til 100. Verdiene er 92 og 98. Hvor mange ganger så høy *ser* den største ut, og hvor mange ganger så stor *er* den?`, D`Ser ut som $\frac{8}{2}=4$ ganger. Er $\frac{98}{92}\approx 1,07$ ganger.`),
      O(1, D`Et sykehus behandler 12 000 pasienter i året og får 60 klager. Et annet behandler 2 000 og får 20. Hvem får flest klager, og hvem får flest per 1 000 pasienter?`, D`Det første får flest (60). Per 1 000: 5 og 10. Det andre får dobbelt så mange per pasient.`),
      O(2, D`«Salget av elsykler har økt med 200 prosent hos oss.» Butikken solgte 2 i fjor. Hvor mange er solgt i år?`, D`6. En økning på 200 % er en tredobling.`),
      O(3, D`Hva kan være den tredje faktoren? a) Når det selges mye is, drukner flere. b) Elever med mange bøker hjemme gjør det bedre på skolen. c) Kommuner med mange kirker har mange innbrudd.`, D`a) Varmt vær. b) For eksempel foreldrenes utdanning. c) Folketallet.`),
      O(3, D`En overskrift sier: «Åtte av ti anbefaler tannkremen.» Skriv tre spørsmål du ville ha stilt.`, D`For eksempel: Hvem ble spurt, og hvem valgte dem ut? Hvor mange var det? Kunne de anbefale flere enn én? Hvem betalte undersøkelsen?`),
      O(4, D`Et firma viser omsetningen sin fra 2021 til 2026 med tall i millioner: 40, 41, 41, 43, 44, 45. Prisene steg med omtrent 24 % i samme periode. Lag en overskrift som firmaet ville brukt, og en som er mer ærlig. Vis regningen.`, D`Firmaet: «Rekordomsetning, fem millioner opp!» $\frac{45}{40}=1,125$. Med priser: $\frac{1,125}{1,24}\approx 0,907$. Ærligere: «Omsetningen økte med 12,5 %, men prisene økte dobbelt så mye. Vi selger for omtrent 9 % mindre enn i 2021, regnet i faste priser.»`),
      O(5, D`Forklar hvorfor «null meldte avvik» kan være et dårlig tegn i en bedrift. Hvilke tall ville du ha bedt om for å finne ut hvordan det står til?`, D`Det kan bety at ingen feil skjer, men også at ingen melder dem, fordi de ikke tør, ikke vet hvordan eller tror det er bortkastet. For eksempel kunne man sett på skader, sykefravær, en anonym undersøkelse blant de ansatte eller kontroller gjort av andre.`)
    ] },
/* ---------------------------------------------------------------- 6E */
  { navn: "Dommen, og test deg selv", km: "KM451 KM452", inn: [
      D`Tilbake til kaffebaren i Svolvær. Er det flere pensjonister enn unger i Vågan? Laget valgte først de definisjonene som lå nærmest: De unge er de som ikke har fylt 18, og pensjonistene er de som har fylt 67.`,
      { f: kurve([["under 18", UNGE.map((v, i) => [2006 + i, v]), "bla"], ["67 eller mer", ELDRE.map((v, i) => [2006 + i, v]), "oransje", 0, [2016.4, 1360]]], { x: [2006, 2026], y: [1200, 2200], steg: 4, stegY: 200, b: 480, h: 270, prikk: false, enhet: "personer" }), t: "Innbyggere i Vågan per 1. januar. Aksen starter på 1 200. Kilde: SSB, tabell 07459." },
      { eks: D`Når krysset linjene hverandre, og hva er forskjellen i 2026?`, navn: "Påstand 6", f: tabell([["1. januar", "Under 18", "67 eller mer"], ["2022", "1 853", "1 810"], ["2023", "1 849", "1 845"], ["2024", "1 826", "1 890"], ["2025", "1 827", "1 916"], ["2026", "1 799", "1 947"]]), los: [
        D`I 2023 var det fire flere unge. I 2024 var det 64 flere eldre. De krysset altså i løpet av 2023.`,
        D`I 2026 er forskjellen $1\,947-1\,799=148$ personer. Det er 8 % flere eldre enn unge.`,
        D`Påstanden stemmer, med disse definisjonene.`] },
      D`«Med disse definisjonene», gjentok Nasrin. Hun hadde prøvd noen andre.`,
      { tab: [["Unger er", "Pensjonister er", "Unger", "Pensjonister"], ["under 18", "67 eller mer", "1 799", "**1 947**"], ["under 20", "67 eller mer", "**2 031**", "1 947"], ["under 13", "70 eller mer", "1 272", "**1 622**"], ["under 18", "62 eller mer", "1 799", "**2 515**"]], t: "Vågan 1. januar 2026. Den største gruppa er uthevet." },
      D`Flytter vi grensa med bare to år, snur svaret. Og ordet *pensjonist* er enda vanskeligere, for mange på 67 jobber fortsatt, og noen på 62 har sluttet. Ingen av delene står i tabellen til SSB. Den vet hvor gamle folk er, ikke hva de gjør.`,
      { f: dom(6), t: "Rettelsen er lengre enn påstanden. Til gjengjeld kan den kontrolleres." },
      D`Tarjei syntes den nye setningen var kjedelig. Det er den. Men nå vet alle hva som er telt, og en som er uenig, kan peke på nøyaktig hvilket ord det gjelder.

      ### Og om ti år?
      Lytteren fra Vågan skrev tilbake og lurte på om dette kom til å fortsette. Et datasett sier bare noe om det som har vært. Skal vi si noe om 2036, må vi lage en modell, og da gjelder reglene fra kapittel 1.`,
      { eks: D`Anslå hvor mange som har fylt 67 i Vågan i 2036, på to måter. I 2016 var det 2 796 som hadde fylt 57, og i 2026 er det 3 195 (kilde: SSB).`, navn: "To veier til 2036", los: [
        D`**Måte 1, lineær modell:** Fra 2006 til 2026 økte tallet fra 1 307 til 1 947. Det er $\frac{640}{20}=32$ personer i året. Om ti år: $1\,947+320=2\,267$.`,
        D`**Måte 2, følg folkene:** De som har fylt 67 i 2036, har alt fylt 57 i dag. Av de 2 796 som hadde fylt 57 i 2016, ble det 1 947 på 67 år eller mer i 2026. Det er $\frac{1\,947}{2\,796}\approx 0,696$. De som mangler, er døde eller har flyttet. Noen har også flyttet inn, og de er med i tallet.`,
        D`Holder den andelen seg, blir det $3\,195\cdot 0,696\approx 2\,224$ i 2036.`,
        D`De to anslagene skiller 43 personer. Når to ulike metoder gir nesten samme svar, kan vi stole litt mer på det. En kommune som planlegger sykehjem, kan si «omtrent 2 200 til 2 300».`] },
      D`Legg merke til at den andre måten bruker mer kunnskap. Den vet at ingen kan fylle 67 uten først å ha vært 57. Et godt datasett sammen med litt sunn fornuft slår ofte en linje gjennom to punkter.

      ### Test deg selv
      Oppgavene er blandet. Før du regner, svarer du på to spørsmål: Hva er det som er telt? Og hvem er ikke med?`,
      { tab: [["Ser du dette", "Så tenk på"], ["et antall", "andelen: hvor mange er det i alt?"], ["en prosentvis økning", "hvor stort var tallet før?"], ["et diagram", "hvor begynner aksen?"], ["en undersøkelse", "hvem svarte, og hvem svarte ikke?"], ["en årsak", "kunne det vært noe tredje?"]], t: "Fem reflekser." }
    ], oppg: [
      O(1, D`Verdiene 1, 2, 3 og 4 har relativ frekvens 0,15, 0,40, 0,25 og 0,20. Det er 60 observasjoner. Finn frekvensene og de kumulative frekvensene.`, D`Frekvenser 9, 24, 15 og 12. Kumulativ 9, 33, 48 og 60.`),
      O(1, D`Hvor mange prosentpoeng og hvor mange prosent er økningen fra 5 % til 8 %?`, D`3 prosentpoeng og 60 %.`),
      O(2, D`En kommune spør om bibliotekets åpningstider ved å legge et skjema på biblioteket. Hva er galt med utvalget?`, D`Bare de som alt er på biblioteket når det er åpent, får svare. De som ikke rekker det på grunn av åpningstidene, blir ikke spurt.`),
      O(3, D`Folketallet i en kommune, per 1. januar: 2016: 12 400. 2026: 11 600. Antall bosatte over 80 år: 620 og 754. a) Regn ut andelene. b) Skriv én setning som er sann og viktig for dem som planlegger sykehjem.`, D`a) 5,0 % og 6,5 %. b) For eksempel: «Antallet innbyggere over 80 år økte med 22 % på ti år, selv om det bor færre i kommunen.» Det er antallet som avgjør hvor mange plasser det trengs.`),
      O(3, D`I en tabell er klassene $[0;\,20⟩$, $[20;\,40⟩$, $[40;\,60⟩$ og $[60;\,100⟩$ med 30, 45, 15 og 10 personer. a) Finn kumulativ frekvens. b) Hvor mange prosent er under 60? c) Anslå medianen.`, D`a) 30, 75, 90, 100 b) 90 % c) $20+\frac{20}{45}\cdot 20\approx 28,9$`),
      O(4, D`To kilder sier ulike ting om samme by: «Volden økte med 25 % i fjor» og «Volden nesten halvert på ti år». Lag tall for elleve år som gjør begge sanne.`, D`For eksempel 90, 85, 80, 75, 70, 65, 60, 56, 52, 40 og så 50. Fra 40 til 50 er 25 % økning. Fra 90 til 50 er en nedgang på $\frac{40}{90}\approx 44\,\%$. Hvilket år du sammenligner med, avgjør historien.`),
      O(5, D`Lag en tabell for vurdering av en presentasjon med tall, med fem rader som *du* mener er viktigst. Bruk den på en nyhetssak eller på en tekst du har skrevet selv, og skriv ned én ting du ville endret.`, D`Her finnes det ingen fasit. En god tabell har med kilden, hva som er telt, om noe er sammenlignet, om diagrammet er ærlig, og om det er sagt mer enn tallene viser.`)
    ] }
  ],
  sam: [
    D`**Relativ frekvens** er andelen. **Kumulativ frekvens** er den løpende summen til og med en verdi.`,
    D`**Utvalg:** Trekk tilfeldig. Et stort utvalg er ikke bedre hvis det er skjevt. Tenk på dem som ikke svarte.`,
    D`**Feilmargin** for andeler er omtrent $\frac{1}{\sqrt{n}}$. Med tusen spurte er det rundt 3 prosentpoeng.`,
    D`**Datasett:** Spør, finn data, rydd, regn, vis og forklar. Oppgi kilde og år.`,
    D`**Diagram:** Se hvor aksen begynner. **Prosent:** Finn ut av hva.`,
    D`**Korrelasjon** er ikke årsak. Let etter en tredje faktor.`,
    D`**Definisjoner** kan snu svaret. Skriv hva du har telt.`],
  samf: svg(500, 118, ["Spør", "Finn", "Rydd", "Regn", "Vis", "Forklar"].map((t, i) => R(6 + i * 82, 36, 74, 46, ["bla", "bla", "gul", "oransje", "gronn", "gronn"][i], { o: .22, r: 4 }) + F.tx(43 + i * 82, 65, t, { s: 16.5 }) + (i < 5 ? L(80 + i * 82, 59, 88 + i * 82, 59, { b: 2 }) : "") + F.tx(43 + i * 82, 26, i + 1, { s: 16, f: "rod" })).join("") + `<path d="M453 86V104H43V88" fill="none" stroke="${K}" stroke-width="1.8" stroke-dasharray="6 5"/>` + F.tx(250, 100, "", { s: 15 }), "Seks steg fra spørsmål til funn. En stiplet linje går fra det siste steget tilbake til det første, for et svar gir ofte et nytt spørsmål", 560) }
]];
}
