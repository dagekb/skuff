/* Biologi 1, kapittel 6: Planter og formering. Vinterbeitet, laven og reinens år.
   Ekte: lav er sopp og alge (eller cyanobakterie) sammen, reinlav er sju arter i slekten Cladonia i Norge og mangler ytre barklag (SNL),
   en godt utviklet lavmatte på 5-6 cm trenger 15-25 år uten forstyrrelser og en nedbeitet lavmatte 20-25 år (NINA),
   brunst fra midten av september til midten av oktober i 3-4 uker, eggløsning på nytt etter 18-20 dager, drektighet 220-235 dager, kalving mai-juni, kalv 4-7 kg (SNL),
   reineieres erfaring med at ro, åpent landskap og flere voksne bukker gir kortere brunst og mer samlet kalving (Veterinærinstituttet, rapport 50/2026).
   Menneskets syklus og fosterutvikling er standard fysiologi. Tegnesakene kommer fra biologi-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser } = BOKER["biologi-1"].v;
const lavsnitt = () => { const bb = 640, x0 = 130, x1 = 560, y0 = 40; let fro = 7, u = R(x0, y0, x1 - x0, 150, "#f7f9fb", 8, 2);
  const rnd = () => (fro = (fro * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 150; i++) { const x = x0 + 6 + rnd() * (x1 - x0 - 16), y = y0 + 8 + rnd() * 134; u += strek(`M${x.toFixed(1)} ${y.toFixed(1)}q6 -5 13 1`, "#b9a98f", 1.6); }
  for (let i = 0; i < 40; i++) { const x = x0 + 14 + (i % 20) * 21.2, y = y0 + 48 + (i > 19 ? 14 : 0) + (i % 3) * 4; u += C(x, y, 5.4, "#7aa84a", 1, "#4f7a2a"); }
  u += TX(x0 - 12, y0 + 20, "sopptråder", { s: 17, a: "end" }) + TX(x0 - 12, y0 + 62, "alger", { s: 17, a: "end" }) + TX(x1 + 12, y0 + 140, "feste", { s: 17, a: "start" })
    + TX(320, 214, "Soppen gir hus og vann. Algen gir sukker fra fotosyntesen.", { s: 17 });
  return fig(bb, 228, u, "Et snitt gjennom en lav: tette sopptråder med et lag grønne algeceller inni", 620); };
const reinaret = () => { const b = 640, MND = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"], x0 = 56, w = (580 - x0) / 12;
  const felt = (a, n, f, t, y) => R(x0 + a * w, y, n * w, 34, f, 4, 1.6) + (t ? TX(x0 + (a + n / 2) * w, y + 23, t, { s: 16 }) : "");
  let u = MND.map((m, i) => TX(x0 + (i + .5) * w, 36, m, { s: 15, f: "#5a6275" }) + strek(`M${(x0 + i * w).toFixed(1)} 44V152`, "#d5dbe6", 1)).join("");
  u += TX(x0 - 8, 75, "året", { s: 17, a: "end" }) + TX(x0 - 8, 127, "beite", { s: 17, a: "end" });
  u += felt(4, 1.6, "#dcead4", "kalving", 52) + felt(8.4, 1.2, "#f6dccb", "brunst", 52);
  u += felt(0, 4.4, "#e9edf2", "lav under snøen", 104) + felt(4.4, 4.6, "#dcead4", "gress, urter og sopp", 104) + felt(9, 3, "#e9edf2", "lav igjen", 104);
  u += TX(320, 180, "fra brunst til kalving: 220–235 døgn", { s: 17 });
  return fig(b, 196, u, "Et år med kalving i mai, brunst i september og oktober, lav som vinterbeite og gress og urter om sommeren", 620); };
const lavvekst = () => diagram({ x: [0, 30, 5], y: [0, 6, 1], xn: "år uten beiting", yn: "tykkelse på lavmatta (cm)", b: 540, h: 300, L: 56,
  serier: [{ p: Array.from({ length: 31 }, (_, i) => [i, 6 * (1 - Math.exp(-i / 9))]), f: GRONN, punkt: false, navn: "lavmatte bygges opp", sted: [13, 2.2] }],
  alt: "En kurve som stiger bratt de første ti årene og flater ut mot omtrent 6 cm etter 20 til 25 år" });
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 6 PLANTER OG FORMERING ==================== */
{ navn: "Planter og formering", f: lavsnitt(),
  laer: ["forklare hvordan vann og sukker transporteres i en plante", "forklare fotosyntesen og hva som begrenser den", "gjøre rede for hvordan planter styrer vekst med hormoner", "sammenligne kjønnet og ukjønnet formering, og forklare hva blomsten gjør", "beskrive hormonsyklusen og fosterutviklingen hos mennesket"],
  inn: [
    `Alt i de forrige kapitlene har handlet om dyret. Men ingen rein hadde eksistert uten det som vokser under den.

Vinterbeitet i Nordfjella er lav. Lav er ikke en plante. Den er to organismer som lever sammen: en sopp som bygger huset, og alger eller cyanobakterier som driver fotosyntese inne i det. Soppen får sukker. Algen får vann, mineraler og ly.

Reinlav er en gruppe på sju arter i slekten *Cladonia* i Norge. De mangler det ytre barklaget andre lav har, og det er en del av forklaringen på at de kan ta opp vann raskt når tåka kommer, og tørke inn like fort etterpå.

De vokser langsomt, bare noen millimeter i året. En godt utviklet lavmatte på fem–seks centimeter har brukt 15 til 25 år på å bli slik. Beites den ned, tar det omtrent like lang tid å bygge den opp igjen.`,
    { f: lavvekst(), t: "Slik bygges en nedbeitet lavmatte opp igjen. Kurven er en modell laget for denne boka, med noen millimeter tilvekst i året og langsommere vekst etter hvert." },
    `Det tallet er verdt å henge opp i hodet. Et beite er ikke fornybart på samme måte som en eng.`
  ],
  del: [
  { navn: "Hvordan planter lever", ferd: ["bi1-plantefysiologi"], antall: [2, 1, 1, 1, 1], inn: [
    `Planter står stille og lager maten sin selv. Begge deler setter rammene for hvordan de er bygd.`,
    { f: F.bilde("planten", { navn: true }), t: "Rot, stengel, blad og blomst. Hver del har sin oppgave." },
    `### Vann opp

**Rothårene** gir rota enorm overflate. Vann tas opp ved **osmose**, fordi konsentrasjonen av oppløste stoffer er høyere inne i rotcellene enn i jordvæsken. Mineraler tas opp med **aktiv transport**, og det krever ATP. Derfor trenger røtter oksygen, og derfor drukner planter i vannmettet jord.

Vannet går oppover i **vedrørene** (xylem), som er døde, hule celler satt sammen til rør. Drivkraften er ikke en pumpe, men fordampning.

Når vann fordamper fra bladet, trekkes vannsøylen opp. Det går fordi vannmolekyler henger sammen (**kohesjon**) og fordi de henger ved rørveggene (**adhesjon**). Hele søylen henger altså og dras oppover ovenfra. Det kalles **transpirasjonssug**.

Et stort bjørketre kan flytte flere hundre liter vann på en varm dag, uten en eneste bevegelig del.

### Sukker rundt

I **silrørene** (floem) fraktes sukker fra der det lages eller lagres, til der det trengs: rotspisser, knopper, frukter. Retningen kan skifte med årstiden. Silrørene er levende celler, og transporten koster energi.

Huskeregel: ved er vann, sil er sukker.

### Bladet`,
    { f: F.bilde("bladsnitt", { navn: ["kutikula", "overhud", "palisade", "svampvev", "ledning"] }), t: "Et snitt gjennom et blad. I underhuden ligger en spalteåpning mellom to lukkeceller, og det er der gassene går inn og ut." },
    `Bladet har to motstridende oppgaver: slippe inn CO₂ og holde på vannet. Løsningen er **spalteåpninger** som kan åpnes og lukkes.

To **lukkeceller** omgir hver åpning. Når de fylles med vann, buler de og åpningen blir større. Når de mister vann, lukker den seg. I tørke lukkes åpningene, og da stopper også CO₂-tilførselen, slik at fotosyntesen bremser. Planten velger tørst framfor sult, eller omvendt.

### Fotosyntesen

$$6\\ \\text{CO}_2 + 6\\ \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\ \\text{O}_2$$

Lysenergi blir til kjemisk energi i sukker. Reaksjonen foregår i **kloroplastene**.

Farten bestemmes av det det er minst av: lys, CO₂ eller varme. Det kalles en **begrensende faktor**. Når en kurve over fotosyntese mot lysstyrke flater ut, er det ikke lyset som begrenser lenger.

Planter driver også **celleånding**, hele døgnet. Om dagen er fotosyntesen størst, og planten gir fra seg oksygen i sum. Om natta går bare celleåndingen, og da gir den fra seg CO₂.

$$\\text{netto fotosyntese} = \\text{brutto fotosyntese} - \\text{celleånding}$$

I svakt lys er de to like store. Det punktet kalles **kompensasjonspunktet**, og under det taper planten sukker.

Dette er noe av forklaringen på at lav vokser så sakte i fjellet. Lav har ingen røtter og ingen spalteåpninger. Den er aktiv bare når den er fuktig, og i fjellet er den tørr store deler av tiden. Lavmatten i Nordfjella er bygd opp av korte perioder med tåke og duskregn, år etter år.

### Hormoner

Planter styrer veksten med hormoner.

- **Auksin** lages i skuddspissen og samler seg på skyggesiden. Der strekker cellene seg mer, og stengelen bøyer seg mot lyset (**fototropisme**).
- **Gibberellin** får frø til å spire og stengler til å strekke seg.
- **Abscisinsyre** lukker spalteåpninger i tørke og holder frø i dvale.
- **Etylen** er en gass som modner frukt. Derfor modner en banan raskere i pose sammen med et eple.

### Mineraler og sopp

Planter trenger **nitrogen** til proteiner og DNA, **fosfor** til DNA og ATP, og **magnesium** til klorofyll. I fjellet er særlig nitrogen en mangelvare.

Mange planter har **mykorrhiza**: sopptråder som vokser inn i eller rundt røttene. Soppen henter vann og mineraler fra et mye større jordvolum enn røttene rekker over, og får sukker tilbake. Det er det samme samarbeidet som i laven, bare med rollene plassert i jorda.`,
    { feil: "Massen i et tre kommer fra jorda.", rett: "Det meste kommer fra karbondioksid i lufta, satt sammen med vann til sukker. Jorda bidrar med vann og mineraler, som er nødvendige, men små i masse." },
    { eks: "En gartner måler fotosyntesen i et drivhus og får nesten ingen økning når hen setter på mer lys. Hva kan være årsaken, og hvordan kan hen finne det ut?", navn: "Hva begrenser?", los: ["**Prinsippet:** Farten bestemmes av den faktoren det er minst av.", "**Kandidater:** CO₂-konsentrasjonen, temperaturen, vann, eller mangel på mineraler.", "**Test én om gangen:** Hold alt annet likt, og øk CO₂. Går fotosyntesen opp, var CO₂ den begrensende faktoren.", "**Gjenta:** Øk temperaturen noen grader, med lys og CO₂ fast.", "**Merk deg:** Dette er en kontrollert undersøkelse som i kapittel 1: én variabel om gangen, resten konstant.", "**Praktisk svar:** I lukkede drivhus er CO₂ ofte det som begrenser, og mange tilfører derfor CO₂."] }
  ], oppg: [
    { grad: 1, sp: "Hva fraktes i vedrør, og hva fraktes i silrør? Hvilken vei går det i hver av dem?", svar: "Vedrør (xylem): vann og mineraler, oppover. Silrør (floem): sukker, begge veier, fra der det lages eller lagres, til der det brukes." },
    { grad: 2, sp: "Forklar hvorfor en plante kan tørke inn selv om det står vann i jorda, hvis jorda er svært salt.", svar: "Opptaket av vann skjer ved osmose. Vann går dit det er mest oppløst stoff. Er jordvæsken saltere enn innholdet i rotcellene, går vannet ut av rota i stedet for inn. Planten står da i vann og tørker likevel." },
    { grad: 3, sp: "Hvorfor vokser lav så sakte, og hvorfor er det et problem for forvaltningen av et villreinområde?", svar: "Lav har ingen røtter og ingen spalteåpninger, og den kan ikke styre vanntapet. Den er bare aktiv når den er fuktig, og tørker inn og stopper ellers. Veksten blir derfor summen av mange korte perioder, og en matte vokser bare noen millimeter i året.\nFor forvaltningen betyr det at vinterbeitet ikke kan brukes hardt og raskt fornyes. En nedbeitet lavmatte trenger 15–25 år på å bygges opp igjen. Da må antall dyr tilpasses det beitet tåler over mange år, ikke over én sesong, og slitasje fra ferdsel på tørre rabber tar også lang tid å reparere." },
    { grad: 4, sp: "En elev sier: «Planter puster ut oksygen og dyr puster ut karbondioksid, derfor passer de sammen.» Vurder utsagnet faglig.", svar: "Det er riktig i sum over et døgn med lys, men formuleringen skjuler to ting.\nFor det første driver planter celleånding hele døgnet, akkurat som dyr. De bruker oksygen og lager karbondioksid. Om dagen er fotosyntesen større, så netto blir det oksygen ut.\nFor det andre er «puster ut» et uheldig ord. Gassene går inn og ut ved diffusjon gjennom spalteåpninger, ikke ved en pustebevegelse.\nEn bedre formulering: Fotosyntese og celleånding er motsatte prosesser som begge foregår i planter. Over tid binder planter mer karbon enn de frigjør, og det er grunnen til at de bygger masse." },
    { grad: 5, sp: "Planlegg et forsøk som viser at lys påvirker veksten av en plante, og som tåler kritikk. Hva er variabelen, hva holder du likt, hva måler du, og hvor mange planter trenger du?", svar: "Eksempel: Variabel: lysmengde. To grupper erter, en i fullt lys og en i halvmørke.\nLikt: samme jord, samme potter, samme vanning, samme temperatur, samme art og frøparti, samme sådato.\nMåler: høyde hver dag i to uker, og tørrvekt til slutt. Tørrvekt er bedre enn høyde, fordi planter i mørke strekker seg uten å bygge masse.\nAntall: minst ti planter per gruppe, slik at gjennomsnittet ikke bestemmes av én plante. Oppgi gjennomsnitt og spredning.\nKritikk å møte: lyskilden gir også varme, så temperaturen må måles begge steder; plantene i den ene gruppen kan stå nærmere vinduet og få trekk; og den som måler, bør ikke vite hvilken gruppe som er hvilken når tørrvekten veies." }
  ] },

  { navn: "Formering", ferd: ["bi1-formering"], km: "KM6301", antall: [2, 1, 1, 1, 1], inn: [
    `### To måter

**Ukjønnet formering** har én forelder. Avkommet er genetisk likt forelderen, og det lages med mitose. Jordbærutløpere, potetknoller og løkbarn er eksempler.

**Kjønnet formering** blander arv fra to. Det krever meiose, kjønnsceller og at to av dem møtes.`,
    { tab: [["", "Ukjønnet", "Kjønnet"], ["foreldre", "én", "to"], ["avkom", "genetisk likt", "nye kombinasjoner"], ["fart", "rask", "langsommere"], ["ny sykdom", "alle like utsatt", "noen kan klare seg"]] },
    `I et stabilt miljø kan kopier være en god strategi: Forelderen klarte seg, så kopien gjør det antakelig også. Når noe endrer seg, er variasjon en forsikring. Mange planter gjør begge deler, og velger etter forholdene.

### Blomsten`,
    { f: F.bilde("blomst", { navn: true }), t: "Blomsten delt i to. Støvbærerne lager pollen, fruktknuten har frøemner." },
    `**Pollinering** er at pollen lander på arret. **Befruktning** er noe annet og skjer senere: Pollenkornet vokser en **pollenslange** ned gjennom griffelen, og hanncellene føres ned til frøemnet.

Blomsterplanter har **dobbel befruktning**: Én hanncelle smelter sammen med eggcellen og blir til kimen. En annen gir opphav til **frøhviten**, næringen i frøet. Frøemnet blir til frø, og fruktknuten blir til frukt.

Fjellplanter har et kort år. Mange av dem, som reinrose og fjellsyre, blomstrer rett etter snøsmeltingen og har knoppene klare fra høsten før. Noen formerer seg også ukjønnet, med utløpere eller småplanter i blomsterstanden, fordi insektene er få og sommeren er kort.

### Hos dyr

**Ytre befruktning:** Torsk gyter millioner av egg i vannet. Svært få blir voksne.

**Indre befruktning:** Sædcellene føres inn i hunnen. Da trengs færre egg, og mange arter bruker mye energi på hvert avkom.`,
    { tab: [["Art", "Avkom", "Omsorg"], ["torsk", "millioner av egg", "ingen"], ["kjøttmeis", "8–12 egg", "mye"], ["rein", "vanligvis én kalv", "svært mye"]] },
    `### Reinens år`,
    { f: reinaret(), t: "Brunst om høsten, kalving om våren. Hele drektigheten går gjennom vinteren." },
    `Brunsten varer fra midten av september til midten av oktober, i tre til fire uker. Bukkene bruker nesten ikke tid på å spise og kan tape 20–30 % av kroppsvekten. En simle som ikke blir befruktet, får eggløsning på nytt etter 18–20 dager.

Drektigheten varer 220–235 døgn, og kalvene kommer i mai og juni. Kalven veier 4–7 kilo og står på beina samme dag. Den må det: Et dyr som ikke kan følge flokken, blir ikke med.

Her er en sammenheng som reineiere kjenner godt, og som er skrevet ned i en rapport fra Veterinærinstituttet der seks reineiere er intervjuet: Når flokken får ro, når landskapet er åpent, og når det er nok voksne bukker, blir brunsten kort og samlet. Da blir også kalvingen samlet. Er bukkene få eller unge, trekker brunsten ut, og kalvene kommer spredt over lengre tid.

En samlet kalving er en fordel. Rovdyr og rovfugler tar en viss mengde kalver, og når alle kommer samtidig, er sjansen for hver enkelt bedre. Det samme prinsippet finnes hos mange byttedyr, og kalles metning: Når alt kommer på én gang, rekker ikke rovdyrene over.

Dette er en biologisk grunn til at sammensetningen av en flokk, ikke bare antallet, har betydning. Det gjelder uansett hva som er årsaken til at de voksne bukkene blir færre.

### Hos mennesket`,
    { f: F.bilde("menssyklus", { navn: true }), t: "Hormonene gjennom en syklus. Lengden varierer mye fra person til person." },
    `Fire hormoner styrer syklusen:

- **FSH** får en eggblære til å vokse.
- Eggblæren lager **østrogen**, som bygger opp slimhinnen i livmora.
- En topp av **LH** utløser **eggløsningen**.
- Restene av eggblæren blir **det gule legemet** og lager **progesteron**, som holder slimhinnen klar.

Blir egget ikke befruktet, bryter det gule legemet seg ned, hormonene synker, og slimhinnen støtes ut. Det er menstruasjonen.

Syklusen er i gjennomsnitt omkring 28 dager, men variasjonen mellom personer, og fra måned til måned hos samme person, er stor. En syklus på 24 eller 35 dager er ikke uvanlig.

### Fra egg til foster

Befruktningen skjer i egglederen. Zygoten deler seg mens den er på vei, og etter omtrent en uke fester cellekula seg i livmorslimhinnen.

**Morkaken** er organet der mors blod og fosterets blod kommer tett inntil hverandre uten å blandes. Oksygen, næring og antistoffer går over, og avfall går tilbake. Hormonet **hCG** fra fosteranlegget holder det gule legemet i gang de første ukene, og det er hCG en graviditetstest måler.`,
    { f: F.bilde("foster", { navn: true }), t: "Fosteret med morkake og navlestreng." },
    `**Prevensjon** virker på ulike måter. Kondom hindrer sædceller i å nå egget og er det eneste som også beskytter mot seksuelt overførbare infeksjoner. Hormonelle metoder, som p-piller, p-stav og hormonspiral, hindrer eggløsning eller gjør det vanskeligere for sædceller og for feste i livmora.

Hva som passer for den enkelte, er et spørsmål for helsesykepleier eller lege. På ung.no finnes pålitelig informasjon.`,
    { feil: "Pollinering og befruktning er det samme.", rett: "Pollinering er transporten av pollen til arret. Befruktning er at hanncellen og eggcellen smelter sammen, og det kan skje timer eller dager senere, etter at pollenslangen har vokst ned." },
    { eks: "Hvorfor lager en torsk millioner av egg, mens en rein lager én kalv i året?", navn: "To strategier", los: ["**Hva koster et avkom?** Et torskeegg er lite og billig. En reinkalv har kostet morens kropp en hel vinter med drektighet, og deretter melk.", "**Hva er sjansen for å overleve?** Et torskeegg driver fritt i havet og blir spist av nesten alt. En reinkalv følger moren, blir diet og forsvart.", "**Regn på det:** Hvis sjansen for å overleve er én av en million, må det millioner til for å erstatte to foreldre. Er sjansen én av to, holder det med noen få.", "**Begge virker:** Strategiene gir i gjennomsnitt omtrent to voksne per par i en stabil bestand. Det er bare måten de kommer dit på, som er ulik.", "**Konsekvens:** Arter med få avkom og lang oppvekst tåler høy dødelighet dårlig, og bruker lang tid på å bygge seg opp igjen. Det gjelder reinen."] }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på ukjønnet og kjønnet formering? Gi ett eksempel på hver.", svar: "Ukjønnet formering har én forelder, skjer med mitose, og avkommet er genetisk likt. Eksempel: utløpere hos jordbær.\nKjønnet formering har to foreldre og krever meiose og befruktning. Avkommet får nye kombinasjoner av gener. Eksempel: frø hos en blomsterplante, eller en reinkalv." },
    { grad: 2, sp: "Sett i riktig rekkefølge: befruktning, pollenslange vokser, pollinering, frø dannes, frukt dannes.", svar: "Pollinering, pollenslangen vokser, befruktning, frø dannes, frukt dannes." },
    { grad: 3, sp: "Forklar hvorfor en samlet kalving er en fordel for reinen, og hva som kan gjøre kalvingen mindre samlet.", svar: "Når alle kalvene kommer i løpet av noen få dager, er det så mange på én gang at rovdyr og rovfugler ikke rekker over mer enn en liten andel. Sjansen for hver enkelt kalv blir større enn om de kom spredt utover.\nKalvingen blir mindre samlet hvis brunsten trekker ut. Det skjer blant annet når det er få eller unge voksne bukker, og når flokken blir forstyrret i brunsten. Simler som ikke blir befruktet i første runde, får ny eggløsning etter 18–20 dager, og kalver da tilsvarende senere." },
    { grad: 4, sp: "Et dyr som bare lager kopier av seg selv, sprer seg raskt. Hvorfor har likevel nesten alle store dyr kjønnet formering?", svar: "Fordi kopier er like utsatt for det samme. En parasitt eller en sykdom som klarer én, klarer alle. Kjønnet formering gir nye kombinasjoner hver generasjon, slik at det hele tiden finnes individer som er litt annerledes.\nI tillegg samler kopier opp skadelige mutasjoner over generasjoner, uten noen måte å kvitte seg med dem på. Med kjønnet formering kan skadelige og gunstige varianter skilles fra hverandre.\nPrisen er at hvert individ bare gir videre halvparten av genene sine, og at det må brukes tid og energi på å finne en partner. For store, langlevde dyr, som møter mange generasjoner av raskt skiftende parasitter, lønner det seg likevel." },
    { grad: 5, sp: "Sammenlign hvordan en blomsterplante og et pattedyr løser de samme fire oppgavene: å lage kjønnsceller, å få dem til å møtes, å gi næring til avkommet og å spre avkommet. Skriv som en tabell eller i avsnitt.", svar: "Eksempel.\nLage kjønnsceller: Planten lager pollen i støvbærerne og eggceller i frøemnene, ofte i samme blomst. Pattedyret har atskilte individer med testikler og eggstokker. Begge bruker meiose.\nFå dem til å møtes: Planten står stille og bruker vind, insekter eller fugler som transport, og en pollenslange for de siste millimeterne. Pattedyret flytter seg selv, og befruktningen er indre.\nNæring til avkommet: Planten legger næring i frøet (frøhvite eller frøblad) og slipper det deretter. Pattedyret gir næring gjennom morkaken og deretter melk, over måneder eller år.\nSpre avkommet: Planten bruker vind, vann, dyr som spiser frukten, eller eksplosjon av kapsler. Pattedyret har unger som går selv, og spredningen skjer ved at ungdyr vandrer.\nFelles trekk: Begge må løse avveiningen mellom mange og billige avkom, og få og dyre." }
  ] },

  { navn: "Test deg selv", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Handler dette om **transport og energi** i en plante, eller om **formering**? Og hvis det handler om formering: ukjønnet eller kjønnet, og hvem møter hvem?`,
    { tab: [["Ser du …", "tenk på …"], ["vann som går oppover", "transpirasjonssug, kohesjon"], ["sukker som flyttes", "silrør"], ["en kurve som flater ut", "begrensende faktor"], ["avkom som er helt like", "ukjønnet formering"], ["hormoner i en syklus", "FSH, østrogen, LH, progesteron"]] },
    `### Et år delt i åtte

Reindrift er den andre måten å leve med rein på i Norge. Jakt på villrein er eldre, helt tilbake til tiden etter istiden, men reindriften har formet fjellet i hundrevis av år. I nord deles året ikke i fire årstider, men i åtte, etter hva flokken gjør.`,
    { f: F.bilde("reindrift", { navn: true }), t: "De åtte årstidene i reindrifta. Året følger flokken, ikke kalenderen." },
    `Åtte årstider er ikke poesi. Det er en praktisk inndeling av et år der arbeidet skifter karakter hver sjette uke: kalving, merking, sommerbeite, brunst, slakting, flytting, vinterbeite, vårflytting.

Språket følger med. I nordsamisk finnes et stort antall ord for snø og føreforhold, i en oversikt fra 2012 er det samlet om lag 318 ord. Hvert av dem beskriver noe en reineier må kunne skille: snø som dyrene kan grave gjennom, snø med islag, snø som bærer en skuter, snø som har smeltet og frosset igjen.

Det er kunnskap av samme type som denne boka handler om. Et begrep er en måling: Det deler verden i kategorier som har konsekvenser.

Ved utgangen av driftsåret 2024/25 var det 538 siidaandeler i den samiske reindriften, med drøyt 3000 personer, og per 31. mars 2025 var det 217 152 tamrein i Norge.

### Når beitet låses

Her er grunnen til at snøbegrepene betyr noe.

Reinen graver seg ned til laven med klauvene. Kommer det mildvær og regn midt på vinteren, og det deretter fryser, legger det seg et islag over bakken eller gjennom snøen. Da kommer ikke dyrene ned til maten, selv om maten er der.

Dette kalles låste beiter. I vinteren 2024–25 var omkring 147 000 rein, altså over to tredeler av tamreinen i landet, rammet av slike forhold. Da må dyrene flyttes eller fôres, og begge deler er dyrt, slitsomt og krever at det finnes et sted å flytte til.

Villreinen i Nordfjella hadde ingen å flytte den.

### Tamrein og villrein, igjen

Nordfjella grenser til områder med tamrein. Siden villrein og tamrein er samme art, var det klart fra første dag at tamreinflokkene i nærheten måtte undersøkes. Det ble gjort i stort omfang, med prøver fra slakting år etter år, for å kunne si med rimelig sikkerhet at flokkene var frie for smitte.

Det er også verdt å merke seg hva en slik beslutning betyr for folk. Et villreinområde er et sted. Et reinbeitedistrikt er et levebrød, en familie og en kultur, og regler som gjelder dyrene, treffer mennesker direkte. Naturmangfoldloven sier at myndighetene skal legge vekt på kunnskap som bygger på generasjoners erfaring med naturen, blant annet samisk bruk, og ikke bare på forskning. Vi kommer tilbake til loven i kapittel 9.

### Hva et beite egentlig er

Til slutt er det verdt å samle trådene fra dette kapitlet, for de hører sammen.

Et beite er lagret solenergi. Laven har bundet karbon i korte, fuktige perioder gjennom tjue år. Når en rein graver den fram i februar, henter den ut energi som er samlet opp lenge før kalven ble født.

Det betyr at et vinterbeite oppfører seg mer som en sparekonto enn som en lønn. Du kan ta ut mer enn tilveksten i noen år, men da tømmes kontoen, og den fylles ikke opp igjen før det har gått tiår.

Sommerbeitet er det motsatte. Gress og urter vokser raskt, og det som beites ned i juni, kan være tilbake i august. Derfor er det nesten alltid vinterbeitet som setter grensen for hvor mange dyr et fjellområde kan holde, ikke sommerbeitet.

Dette er en av de få tingene i hele denne boka der tallet er tydelig og lite omstridt. Resten av kapitlet handler om det som er vanskeligere å måle.

### Tavla

Denne gangen er tavla litt annerledes. Den handler om beitet.`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Lavmatta trenger 15–25 år på å bygges opp.", "Hvor mye beite tåler området på sikt?", "Hvor mange dyr skal det være plass til?"], ["Brunst og kalving henger sammen med flokkens sammensetning.", "Hva skjer med kalvingen hvis mange voksne bukker forsvinner?", "Skal det tas hensyn til alder og kjønn, og ikke bare antall?"], ["Tamrein og villrein er samme art.", "Kan smitten nå tamreinflokkene?", "Hvem skal bære kostnaden ved å undersøke?"]], t: "Tavla, om beite og flokk." },
    `Legg merke til at ingen av spørsmålene i siste kolonne kan besvares av biologi alene. Biologien sier hva som skjer hvis man velger det ene eller det andre. Hva man bør velge, er et annet slags spørsmål, og det er temaet i kapittel 9.`
  ], oppg: [
    { grad: 1, sp: "Hva er en lav bygd av, og hva får hver av partene ut av samarbeidet?", svar: "En lav er en sopp sammen med alger eller cyanobakterier. Soppen gir hus, feste, vann og mineraler. Algen driver fotosyntese og gir sukker." },
    { grad: 2, sp: "En lavmatte på 5 cm er beitet helt ned. Omtrent hvor lenge må området være i fred før matta er like tykk igjen, og hvorfor tar det så lang tid?", svar: "Omtrent 15–25 år. Lav vokser bare når den er fuktig, og en matte legger bare på seg noen millimeter i året. Den har verken røtter eller spalteåpninger og kan ikke holde på vannet selv." },
    { grad: 3, sp: "Hvorfor kan en vinter med mildvær og regn være farligere for rein enn en vinter med mye snø og jevn kulde?", svar: "Mildvær og regn midt på vinteren gjør snøen våt. Når det fryser igjen, dannes et islag over bakken eller inne i snøen. Da kommer ikke dyrene ned til laven, selv om beitet er uberørt under isen.\nJevn kulde med tørr snø er lettere å grave i. Snømengden i seg selv er altså ikke det avgjørende, men hvordan snøen er. Det er nettopp slike skiller de samiske snøbegrepene beskriver." },
    { grad: 4, sp: "Forklar hvorfor det kan ha betydning for en reinbestand hvor mange voksne bukker den har, og ikke bare hvor mange dyr til sammen. Bruk det du har lært om brunst og kalving.", svar: "Brunsten er kort, tre til fire uker, og simlene må befruktes i løpet av den. Med nok voksne bukker blir brunsten samlet, og de fleste simlene befruktes i første runde.\nEr bukkene få eller unge, trekker brunsten ut. Simler som ikke blir befruktet, får ny eggløsning etter 18–20 dager og kalver tilsvarende senere.\nSpredt kalving gir dårligere beskyttelse mot rovdyr, fordi det ikke lenger er mange kalver på én gang. Sene kalver får også kortere sommer til å vokse før første vinter.\nDerfor er sammensetningen av bestanden, altså alder og kjønn, en del av tilstanden, ikke bare totalt antall dyr." },
    { grad: 5, sp: "Skriv en kort tekst der du forklarer hvorfor kunnskap fra folk som driver med rein, kan være et nødvendig tillegg til forskning når et område skal forvaltes. Gi minst to konkrete eksempler, og nevn også hva slik kunnskap ikke kan svare på.", svar: "Eksempel: Reineiere observerer de samme dyrene og det samme landskapet hver dag, hele året, i mange år. Det gir et datagrunnlag ingen forskningsprosjekt har råd til å samle inn.\nEksempel 1: Sammenhengen mellom ro i brunsten, antall voksne bukker og hvor samlet kalvingen blir. Det er erfaring fra mange år med de samme flokkene.\nEksempel 2: Snø- og føreforhold. Begrepene skiller mellom snøtyper som avgjør om dyrene kommer ned til laven, og de er mer presise enn «mye snø».\nHva slik kunnskap ikke kan svare på: om et dyr som ser friskt ut, bærer smitte. Det krever laboratorieprøver. Den kan heller ikke alene si hvor mange dyr som er smittet i en bestand, for det krever et utvalg og statistikk.\nKonklusjon: De to kildene svarer på ulike spørsmål. Erfaring ser mønstre over tid og rom, forskning måler det som ikke er synlig. Naturmangfoldloven krever at begge deler legges til grunn." }
  ] }
  ],
  samf: flytkort([["lys", "#fdf0c8"], ["fotosyntese", "#dcead4"], ["sukker", "#dbe8f5"], ["lav", "#e9edf2"], ["rein", "#f6dccb"]], { h: 70, alt: "Fra lys til fotosyntese, sukker, lav og rein" }),
  sam: [
    "Vann går opp i vedrør, drevet av fordampning fra bladene (transpirasjonssug). Sukker går i silrør, begge veier.",
    "Spalteåpningene åpnes av lukkeceller som fylles med vann. I tørke lukkes de, og fotosyntesen bremser.",
    "Fotosyntese: $6\\ \\text{CO}_2 + 6\\ \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\ \\text{O}_2$. Farten bestemmes av den begrensende faktoren.",
    "Planter driver celleånding hele døgnet. Netto fotosyntese er brutto minus celleånding.",
    "Auksin bøyer skuddet mot lyset. Etylen modner frukt. Abscisinsyre lukker spalteåpninger.",
    "Lav er sopp og alge sammen, og vokser svært langsomt. Mykorrhiza er sopp og planterot sammen.",
    "Ukjønnet formering gir kopier, kjønnet formering gir variasjon. Mange planter gjør begge deler.",
    "Pollinering er pollen på arret. Befruktning skjer når hanncellen når eggcellen, etter at pollenslangen har vokst ned.",
    "Reinens brunst er i september og oktober, drektigheten varer 220–235 døgn, og kalvene kommer i mai og juni.",
    "Menneskets syklus styres av FSH, østrogen, LH og progesteron. Lengden varierer mye fra person til person."
  ] }
]];
}
