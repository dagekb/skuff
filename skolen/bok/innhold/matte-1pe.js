/* Matematikk 1P, kapittel 5: Sammensatte måleenheter. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Sammensatte måleenheter", laer: [
    "Lese enheten og se hvilket regnestykke som ligger bak",
    "Regne med fart, tempo og reisetid",
    "Regne med energi, effekt, drivstofforbruk og datafart",
    "Regne med tetthet, dose og nedbør",
    "Velge en måleenhet som svarer på det du egentlig spør om"],
  inn: [D`«Halvert reisetid!» sto det med store bokstaver på side 14 i rapporten. Hurtigbåten bruker 9 minutter over fjorden, og ferja bruker 18. Det var ingen tvil om det, og Behold ferja hadde ikke noe svar.

    «Ni minutter til hva da?» sa Randi. Ingen skjønte hva hun mente. «Dere skal jo ikke til kaia. Dere skal til tannlegen.»`,
    D`Fart måles i kilometer per time, strøm i kilowattimer, tetthet i gram per kubikkcentimeter og reisetid i minutter fra dør til dør. Slike enheter er satt sammen av andre. De forteller både hva som er målt, og hvordan det er regnet ut. I dette kapittelet lærer du å lese dem, bytte mellom dem og velge den som svarer på det riktige spørsmålet.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Enheten er et regnestykke", ferd: ["m11-enheter"], antall: 1, inn: [
      D`Ordet «per» betyr «delt på». Kilometer per time er kilometer delt på timer, og kroner per kilo er kroner delt på kilo. Skråstreken i km/h er rett og slett en brøkstrek. Har du glemt hvordan du regner ut fart, kan du altså lese det i enheten.`,
      { tab: [["Størrelse", "Enhet", "Regnestykke"], ["Fart", "km/h", "vei : tid"], ["Tetthet", "g/cm³", "masse : volum"], ["Literpris", "kr/L", "pris : volum"], ["Forbruk", "L/mil", "liter : mil"], ["Folketetthet", "personer/km²", "personer : areal"]], t: "Enheten sier hva som skal deles på hva." },
      D`Noen enheter er ganget sammen i stedet. En **kilowattime** (kWh) er kilowatt *ganger* timer, og et månedsverk er én person ganger én måned. Står det ingen skråstrek og ikke noe «per», er det som regel ganging.

      ### Å regne med enhetene
      Du kan forkorte enheter akkurat som tall. Det er en gratis kontroll:

      $$80\,\frac{\text{km}}{\text{h}}\cdot 2,5\text{ h}=200\text{ km}\qquad \frac{200\text{ km}}{80\text{ km/h}}=2,5\text{ h}$$

      I det første stykket forsvinner timene, og det blir igjen kilometer. Det er det vi vil ha når vi spør om lengde. Hadde det blitt igjen noe rart, som km/h², hadde regnestykket vært galt. Mange tror at de må huske om de skal gange eller dele. Det trenger du ikke. Prøv begge deler med enhetene, og velg den som gir en enhet du kjenner igjen.`,
      { eks: D`Et rør fyller 12 liter i minuttet. Hvor lang tid tar det å fylle et kar på 1,5 m³?`, los: [
        D`Gjør om til samme enhet: $1,5\text{ m}^3=1\,500$ liter.`,
        D`$\frac{1\,500\text{ L}}{12\text{ L/min}}=125$ min. Literne forsvinner, og minutter blir igjen.`,
        D`125 minutter er 2 timer og 5 minutter.`] },
      D`### Fra km/h til m/s
      Ferja holder 18 km/h. Hvor mange meter er det i sekundet? Bytt ut hver enhet med det den er lik: 1 km er 1000 m, og 1 time er 3600 sekunder.

      $$18\text{ km/h}=\frac{18\cdot 1000\text{ m}}{3600\text{ s}}=\frac{18}{3,6}\text{ m/s}=5\text{ m/s}$$`,
      { regel: D`Fra km/h til m/s: **del på 3,6**. Fra m/s til km/h: **gang med 3,6**.

        Tallet i km/h er alltid størst.`, navn: "Tallet 3,6" },
      { feil: D`1 time og 30 minutter er 1,3 timer.`, rett: D`Det er 60 minutter i en time, ikke 100. 30 minutter er $\frac{30}{60}=0,5$ timer, så det er 1,5 timer. Gjør alltid minutter om til timer ved å dele på 60 før du regner med km/h.` },
      D`Hvorfor deler vi, når både 1000 og 3600 er store tall? Fordi et sekund er så kort. På en time rekker ferja 18 000 meter, men den timen har 3600 sekunder å fordele dem på. Fem meter i sekundet er omtrent som en rolig sykkeltur. Slike sammenlikninger er verdt å ha i hodet: Du går i 5 km/h, løper i 10 til 15 og sykler i 15 til 25.`,
      { eks: D`Til sjøs måles fart i knop. 1 knop er 1,852 km/h. Hvor mange knop går ferja i?`, los: [
        D`$\frac{18}{1,852}\approx 9,7$ knop.`,
        D`Kontroll: En knop er nesten 2 km/h, så tallet i knop skal være litt over halvparten av tallet i km/h.`] },
      { tenk: D`Rapporten oppgir utslippet fra ferja som «6,4 kg CO₂ per passasjer». Hvilke to tall er delt på hverandre? Hvilke andre enheter kunne de ha brukt?`, svar: D`Årlig utslipp (426 000 kg) er delt på antall passasjerer (67 000). De kunne ha brukt kg per overfart (66,5), kg per kilometer (12,3) eller tonn per år (426). Hver av dem svarer på hvert sitt spørsmål.` }
    ], oppg: [
      O(1, D`Hva må du dele på hva for å finne a) L/min b) kr/m² c) sider/time?`, D`a) liter på minutter b) kroner på kvadratmeter c) sider på timer`),
      O(2, D`Gjør om: a) 72 km/h til m/s b) 12 m/s til km/h c) 2 timer og 15 minutter til timer`, D`a) 20 m/s b) 43,2 km/h c) 2,25 timer`),
      O(3, D`En leilighet på 62 m² koster 3 410 000 kr. En annen på 48 m² koster 2 784 000 kr. Hvilken har lavest kvadratmeterpris?`, D`$\frac{3\,410\,000}{62}=55\,000$ kr/m² og $\frac{2\,784\,000}{48}=58\,000$ kr/m². Den største.`),
      O(4, D`En vannpumpe leverer 5 liter i sekundet. Hvor mange kubikkmeter er det i timen? Finn tallet du må gange med for å gå fra L/s til m³/h.`, D`$5\cdot 3600=18\,000$ L $=18$ m³ i timen. Du ganger med 3,6.`),
      O(5, D`Forklar hvorfor tallet 3,6 dukker opp både når km/h blir til m/s og når L/s blir til m³/h.`, D`I begge tilfellene er det 1000 av den lille enheten i den store (1000 m i 1 km, 1000 L i 1 m³) og 3600 sekunder i en time. $\frac{3600}{1000}=3,6$.`)
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Fart, tempo og reisetid", ferd: ["m11p-fart"], antall: [1, 1, 1, 1, 1], inn: [
      D`Fart er vei delt på tid. Kjenner du to av de tre, kan du finne den tredje. Du trenger ikke huske tre formler, for alle kommer fra $v=\frac{s}{t}$, der $s$ er veien, $t$ er tida og $v$ er farten. Ganger du med $t$ på begge sider, får du veien alene. Deler du etterpå på $v$, får du tida alene.`,
      { regel: D`$$v=\frac{s}{t}\qquad s=v\cdot t\qquad t=\frac{s}{v}$$

        Bruk enheter som passer sammen: km, timer og km/h, eller meter, sekunder og m/s.`, navn: "Vei, fart og tid" },
      { eks: D`Fra Ytterneset til sykehuset i byen er det 31 km. Bilturen tar 30 minutter. Bussen bruker 40 minutter. Finn gjennomsnittsfarten til begge.`, los: [
        D`Bilen: 30 minutter er 0,5 timer. $\frac{31}{0,5}=62$ km/h.`,
        D`Bussen: 40 minutter er $\frac{40}{60}\approx 0,667$ timer. $\frac{31}{0,667}\approx 46,5$ km/h.`,
        D`Bussen kjører ikke saktere enn bilen mellom stoppene. Gjennomsnittet synker fordi klokka går mens den står stille.`] },
      D`### Tempo
      Løpere snakker sjelden om km/h. De sier hvor mange minutter de bruker *per kilometer*, og det kalles **tempo**. Det er brøken snudd: tid delt på vei. Høy fart er mange kilometer i timen, men høyt tempo er *få* minutter per kilometer.

      Hvorfor bruke to mål for det samme? Fordi de svarer på ulike spørsmål. Skal du løpe 10 km og lurer på hvor lang tid det tar, er tempoet best: Du ganger bare med 10. Skal du løpe i en time og lurer på hvor langt du kommer, er farten best. Velg det målet som gir det enkleste regnestykket.`,
      { eks: D`Ylva løper 8 km på 44 minutter. Hva er tempoet, og hva er farten i km/h?`, los: [
        D`Tempo: $\frac{44}{8}=5,5$ minutter per km. 0,5 minutt er 30 sekunder, så det skrives 5:30.`,
        D`Fart: På 60 minutter rekker hun $\frac{60}{5,5}\approx 10,9$ km. Farten er 10,9 km/h.`] },
      D`### Gjennomsnittsfart
      Du sykler 10 km i 30 km/h og 10 km tilbake i 10 km/h, for da er det motvind. Hva er gjennomsnittsfarten? Mange svarer 20 km/h, for det ligger midt mellom. Men gjennomsnittet av to farter er bare riktig hvis du har brukt like lang tid på hver av dem, og det har du ikke her.`,
      { eks: D`Regn ut gjennomsnittsfarten på sykkelturen.`, navn: "Fella med gjennomsnitt", los: [
        D`Tida bort: $\frac{10}{30}=\frac{1}{3}$ time, altså 20 minutter. Tida hjem: $\frac{10}{10}=1$ time.`,
        D`Hele turen er 20 km på 80 minutter, altså $\frac{4}{3}$ timer. $20:\frac{4}{3}=15$ km/h.`,
        D`Den lave farten teller mest fordi du bruker så mye *lengre tid* på den delen av turen: 60 av 80 minutter går med til å slite i motvinden.`] },
      { feil: D`Gjennomsnittsfarten er gjennomsnittet av fartene: $\frac{30+10}{2}=20$ km/h.`, rett: D`Gjennomsnittsfart er alltid **hele veien delt på hele tida**. Du kan bare ta snittet av fartene hvis du har holdt dem like *lenge*.` },
      { f: graf({ x: [0, 90], y: [0, 24], b: 440, h: 230, steg: 10, stegY: 4, xnavn: "minutter", ynavn: "km syklet", f: [] }, M => { const p = [[0, 0], [20, 10], [80, 20]].map(([x, y]) => `${n1(M.X(x))} ${n1(M.Y(y))}`); return `<path d="M${p.join("L")}" fill="none" stroke="${FARGE.bla}" stroke-width="3" stroke-linejoin="round"/><path d="M${p[0]}L${p[2]}" fill="none" stroke="${FARGE.oransje}" stroke-width="2.6" stroke-dasharray="7 6"/>` + tx(M.X(12), M.Y(10.6), "30 km/h", { s: 15.5, f: "bla" }) + tx(M.X(58), M.Y(18.4), "10 km/h", { s: 15.5, f: "bla" }) + tx(M.X(56), M.Y(10.6), "snitt 15 km/h", { s: 15.5, f: "oransje" }); }), t: D`I en slik graf er farten det samme som hvor bratt linja er.` },
      { tenk: D`Kan gjennomsnittsfarten bli 30 km/h for hele turen hvis du sykler fort nok hjem i stedet?`, svar: D`20 km i 30 km/h skal ta 40 minutter. Bort bruker du 20. Da må du sykle hjem på 20 minutter, altså også i 30 km/h. Vil du ha høyere snitt enn 30, må du hjem fortere enn du dro.` }
    ], oppg: [
      O(1, D`Du går 4,5 km på 50 minutter. Hva er farten i km/h?`, D`$\frac{4,5}{50}\cdot 60=5,4$ km/h.`),
      O(2, D`En buss kjører 57 km i 76 km/h. Hvor mange minutter tar det?`, D`$\frac{57}{76}=0,75$ timer $=45$ minutter.`),
      O(3, D`Tempoet til en løper er 4:15 per km. Hvor lang tid bruker løperen på 10 km? Hva er farten?`, D`4 min 15 s er 4,25 minutter. $4,25\cdot 10=42,5$ minutter, altså 42:30. Farten er $\frac{60}{4,25}\approx 14,1$ km/h.`),
      O(4, D`Lyden går omtrent 340 m/s. Du ser lynet, og sju sekunder etter hører du tordenen. Hvor langt unna var det? Hvorfor virker regelen «del antall sekunder på tre, så får du kilometer»?`, D`$340\cdot 7=2\,380$ m, altså 2,4 km. På tre sekunder går lyden $3\cdot 340=1\,020$ m, som er omtrent 1 km.`),
      O(5, D`En bilist kjører 90 km i 80 km/h i stedet for 90 km/h. Hvor mange minutter lengre tid tar det? Hva sparer bilisten på å øke fra 100 til 110 km/h på den samme strekningen? Forklar hvorfor det siste er mindre.`, D`$\frac{90}{80}=1,125$ t $=67,5$ min mot 60 min: 7,5 minutter. $\frac{90}{100}=54$ min og $\frac{90}{110}\approx 49,1$ min: 4,9 minutter. Tid og fart er omvendt proporsjonale, og kurven flater ut når farten blir høy.`)
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Energi, drivstoff og data", ferd: ["m11p-forbruk"], antall: [1, 1, 1, 1, 1], inn: [
      D`Kjøleskapet bruker litt strøm hele døgnet. Vannkokeren bruker mye i tre minutter. Hvilken av dem koster mest i året? For å svare trenger vi to ord som ofte blandes.

      **Effekt** er hvor fort energien brukes. Den måles i watt (W) eller kilowatt (kW), og 1 kW er 1000 W. **Energi** er hvor mye som er brukt til sammen. På strømregningen måles den i kilowattimer (kWh). Effekt er som farten på bilen, og energi er som kilometerne du har kjørt.`,
      { regel: D`energi (kWh) = effekt (kW) · tid (timer)

        En ovn på 1 kW som står på i 1 time, bruker 1 kWh.`, navn: "Kilowattimer" },
      { eks: D`En vannkoker på 2 200 W er på i 12 minutter om dagen. Et kjøleskap bruker i snitt 20 W hele døgnet. Hvilken bruker mest energi på et år?`, navn: "Vannkoker mot kjøleskap", los: [
        D`Vannkokeren: 2,2 kW i $\frac{12}{60}=0,2$ timer gir $2,2\cdot 0,2=0,44$ kWh om dagen.`,
        D`Kjøleskapet: 0,02 kW i 24 timer gir $0,02\cdot 24=0,48$ kWh om dagen.`,
        D`På et år: $0,44\cdot 365\approx 161$ kWh og $0,48\cdot 365\approx 175$ kWh. Kjøleskapet bruker litt mest, selv om effekten er 110 ganger så liten.`] },
      { feil: D`En ovn på 1 500 W står på i 4 timer. Den bruker $1\,500\cdot 4=6\,000$ kWh.`, rett: D`Svaret blir i watt-timer, ikke kilowattimer. Gjør om først: 1,5 kW · 4 timer = 6 kWh. 6 000 kWh ville ha varmet et hus i mange måneder, så svaret er urimelig.` },
      D`### Ferje på strøm
      En batteriferje lades ved kai. For Lomvær er det regnet ut at den trenger omtrent 115 kWh fra strømnettet på hver overfart. Hva koster det, og hvor kraftig må laderen være?`,
      { eks: D`Sammenlikn 25 liter diesel til 11,50 kr per liter med 115 kWh til 1,20 kr per kWh. Finn også effekten når ferja lader i ti minutter.`, los: [
        D`Diesel: $25\cdot 11,50=287,50$ kr. Strøm: $115\cdot 1,20=138$ kr. Strømmen koster under halvparten.`,
        D`Ti minutter er $\frac{1}{6}$ time. Effekten er $115:\frac{1}{6}=115\cdot 6=690$ kW.`,
        D`Det er like mye som 345 vannkokere på 2 kW. Så kraftig strøm må bygges ut til kaia, og det koster penger som ikke synes i prisen per kWh.`] },
      D`### Hvilket «per» skal vi bruke?
      Rapporten sier at hurtigbåten bruker 23 liter på en overfart, mot 25 på ferja. «8 % grønnere», står det. Men et forbruk kan oppgis på mange måter:`,
      { tab: [["Dieselforbruk", "Ferja", "Hurtigbåten"], ["per overfart", "25 L", "23 L"], ["per kilometer", "4,6 L", "4,3 L"], ["per minutt", "1,4 L", "2,6 L"], ["biler med", "35", "0"]], t: "Alle radene er riktige. De svarer på hvert sitt spørsmål." },
      D`Per overfart er hurtigbåten litt bedre. Per minutt er den mye verre, men det er det ingen grunn til å bry seg om, for den er framme etter halve tida. Den nederste raden er viktigere: Hurtigbåten tar ingen biler. Skal bilene over, må det en båt til, og den bruker også diesel.

      ### Data
      Filer måles i **byte**, men farten på nettet måles i **bit** per sekund. Én byte er 8 bit. En linje på 100 Mbit/s henter derfor $\frac{100}{8}=12,5$ megabyte (MB) i sekundet.`,
      { eks: D`Hvor lang tid tar det å laste ned et spill på 45 GB med 100 Mbit/s?`, los: [
        D`45 GB er 45 000 MB. $\frac{45\,000}{12,5}=3\,600$ sekunder, altså én time.`,
        D`Glemmer du de 8 bitene, får du 450 sekunder, eller 7,5 minutter. Det er åtte ganger for lite.`] },
      { tenk: D`Et strømselskap skriver at en familie bruker «16 000 kWh i døgnet». Kan det stemme?`, svar: D`Nei. Det ville vært $\frac{16\,000}{24}\approx 667$ kW hele tida, nesten like mye som ferjeladeren. 16 000 kWh er et vanlig forbruk for en enebolig i *året*, altså omtrent 44 kWh i døgnet.` }
    ], oppg: [
      O(1, D`En panelovn på 800 W står på i 10 timer. Hvor mange kWh bruker den? Hva koster det når prisen er 1,30 kr per kWh?`, D`$0,8\cdot 10=8$ kWh. $8\cdot 1,30=10,40$ kr.`),
      O(2, D`En bil har brukt 31,5 liter på 45 mil. Hva er forbruket per mil? Hvor langt kommer den på 50 liter?`, D`$\frac{31,5}{45}=0,7$ L/mil. $\frac{50}{0,7}\approx 71$ mil.`),
      O(3, D`Du strømmer film med 5 Mbit/s i to timer. Hvor mange GB bruker du?`, D`To timer er 7 200 s. $5\cdot 7\,200=36\,000$ Mbit. Delt på 8 er det 4 500 MB $=4,5$ GB.`),
      O(4, D`En elbil bruker 1,9 kWh per mil. En hurtiglader gir 150 kW. Hvor mange mil får bilen inn på ti minutter hvis effekten er like høy hele tida? Hvorfor blir det mindre i virkeligheten?`, D`$150\cdot\frac{1}{6}=25$ kWh. $\frac{25}{1,9}\approx 13$ mil. Effekten synker når batteriet blir fullere, og når det er kaldt.`),
      O(5, D`En overfart med dieselferja gir 66,5 kg CO₂. En familie på fire lar bilen stå og går om bord. Noen sier at de har spart «6,3 kg hver». Hvordan har de regnet, og hvorfor er det tvilsomt?`, D`De har delt 66,5 på 10,5 passasjerer i snitt. Men ferja bruker nesten like mye diesel enten familien er med eller ikke. Snittet per passasjer sier ikke hva én passasjer mer eller mindre fører til.`)
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Tetthet, dose og nedbør", ferd: ["m11p-tetthet"], antall: [1, 1, 1, 1, 0], inn: [
      D`Er Lomvær et tynt befolket sted? 1. januar 2026 bodde det 321 mennesker på øya, og den er 8,6 km² stor. **Befolkningstettheten** er antall mennesker delt på arealet.`,
      { eks: D`Regn ut befolkningstettheten på Lomvær, og sammenlikn med Norge: 5 627 400 innbyggere på 304 096 km² land (SSB, 1. januar 2026).`, los: [
        D`Lomvær: $\frac{321}{8,6}\approx 37$ innbyggere per km².`,
        D`Norge: $\frac{5\,627\,400}{304\,096}\approx 19$ innbyggere per km².`,
        D`Den vesle øya er altså dobbelt så tett befolket som landet. Oslo har til sammenlikning 1 709 per km².`] },
      { f: (() => { const pr = (ox, n, fr) => { let s = "", x = fr; const u = []; let vakt = 0; while (u.length < n && vakt++ < 4000) { x = (x * 1103515245 + 12345) % 2147483648; const a = 12 + (x / 2147483648) * 146; x = (x * 1103515245 + 12345) % 2147483648; const b = 12 + (x / 2147483648) * 146; if (u.every(([c, d]) => Math.hypot(a - c, b - d) > 14)) u.push([a, b]); } u.forEach(([a, b]) => { s += C(ox + a, 10 + b, 4.2, "bla", { o: 1, b: 0 }); }); return s; }; return svg(420, 212, R(10, 10, 170, 170, "gronn", { o: .14 }) + R(230, 10, 170, 170, "gronn", { o: .14 }) + pr(10, 19, 7) + pr(230, 37, 23) + F.tx(95, 201, "Norge: 19", { s: 16.5 }) + F.tx(315, 201, "Lomvær: 37", { s: 16.5 }), "To like store ruter på én kvadratkilometer, den ene med 19 prikker og den andre med 37", 450); })(), t: D`Hver rute er 1 km², og hver prikk er en innbygger.` },
      D`Tettheten er et gjennomsnitt. I virkeligheten bor nesten alle på Lomvær langs den ene stranda, og fjellet er tomt. Slik er det med Norge også. Tettheten forteller derfor lite om hvor nær naboen er, men den er god å ha når du skal sammenlikne områder av ulik størrelse. Lomvær har 321 innbyggere og Oslo over 700 000, og det alene sier ikke noe om hvor trangt det er.

      ### Massetetthet
      Et stoff har også en tetthet: masse delt på volum. Vann har tettheten 1 kg per liter. Det er det samme som 1 g/cm³ og 1000 kg/m³.`,
      { regel: D`$$\text{tetthet}=\frac{\text{masse}}{\text{volum}}\qquad \text{masse}=\text{tetthet}\cdot\text{volum}$$

        En ting flyter når tettheten er lavere enn tettheten til væska.`, navn: "Massetetthet" },
      { eks: D`En stein veier 675 g. Når den senkes i et fullt kar, renner det 250 cm³ vann ut. Hva er tettheten?`, los: [
        D`Steinen tar like mye plass som vannet den skjøv ut: 250 cm³.`,
        D`$\frac{675}{250}=2,7$ g/cm³. Steinen synker, og 2,7 er vanlig for granitt.`] },
      D`«Alkekongen» er av stål, og stål har tetthet på nesten 8 g/cm³. Likevel flyter den. Det er fordi det meste av ferja er luft. En båt på 390 tonn synker ned til den har skjøvet unna 390 tonn sjøvann. Sjøvann veier omtrent 1,025 tonn per kubikkmeter, så det er rundt 380 m³. Kommer det 20 biler om bord, synker ferja litt dypere, til den har skjøvet unna like mye vann som bilene veier.

      ### Dose og nedbør
      En **dose** oppgis ofte per kilo kroppsvekt. Skal en hund ha 2 mg per kg, trenger en på 18 kg $18\cdot 2=36$ mg. Er medisinen flytende med 12 mg per milliliter, blir det $\frac{36}{12}=3$ mL. Regn alltid i to trinn: først hvor mye virkestoff, så hvor mye væske.

      **Nedbør** måles i millimeter. Det høres merkelig ut at regn måles i lengde, men tenk deg et flatt tak der ikke noe renner av. Etter 1 mm regn ligger det et lag på 1 mm. På 1 m² er det $1\text{ m}\cdot 1\text{ m}\cdot 0,001\text{ m}=0,001$ m³, og det er akkurat 1 liter.`,
      { regel: D`1 mm nedbør er 1 liter på hver kvadratmeter.`, navn: "Millimeter regn" },
      { feil: D`En kommune har 8 400 innbyggere og er 350 km². Tettheten er $\frac{350}{8\,400}\approx 0,04$.`, rett: D`«Innbyggere per km²» betyr innbyggere delt på km²: $\frac{8\,400}{350}=24$. Brøken den andre veien svarer på noe annet: hvor mange km² det er til hver.` },
      { tenk: D`Is har tettheten 0,92 g/cm³, og sjøvann 1,025 g/cm³. Hvor stor del av et isfjell er over vann?`, svar: D`Isfjellet skyver unna sin egen masse i sjøvann. Da er $\frac{0,92}{1,025}\approx 0,90$ av volumet under vann. Omtrent 10 % stikker opp.` }
    ], oppg: [
      O(1, D`En kommune har 6 300 innbyggere på 420 km². Hva er befolkningstettheten?`, D`$\frac{6\,300}{420}=15$ innbyggere per km².`),
      O(2, D`Det regnet 25 mm på et tak på 140 m². Hvor mange liter ble det? Hvor mange vannkanner på 10 liter er det?`, D`$25\cdot 140=3\,500$ liter, altså 350 kanner.`),
      O(3, D`En gullfarget ring veier 9,6 g og har volumet 1,2 cm³. Rent gull har tettheten 19,3 g/cm³. Er ringen av rent gull?`, D`Nei. $\frac{9,6}{1,2}=8$ g/cm³, som er mye lavere. Det er nærmere messing eller stål.`),
      O(4, D`En plen på 260 m² skal ha 30 g gjødsel per m². Gjødsla selges i sekker på 5 kg. Hvor mange sekker trengs, og hvor mye blir igjen?`, D`$260\cdot 30=7\,800$ g $=7,8$ kg. To sekker er 10 kg, og 2,2 kg blir igjen.`),
      O(5, D`Utsira hadde 219 innbyggere på 6 km² og Træna 443 på 16 km² (SSB, 1. januar 2026). Hvor mange måtte ha flyttet til Træna for at tettheten skulle bli den samme som på Utsira?`, D`Utsira: $\frac{219}{6}=36,5$ per km². Træna: $36,5\cdot 16=584$. Det måtte ha flyttet 141 dit.`)
    ] },
/* ---------------------------------------------------------------- 5E */
  { navn: "Test deg selv", km: "KM322 KM328", inn: [
      D`Oppgavene her blander alle slags enheter. Er du i tvil om hvilket regnestykke du skal bruke, begynner du bakerst: Hvilken enhet skal svaret ha? Ordne så tallene slik at de andre enhetene forsvinner.

      Når du er ferdig, spør du om svaret er rimelig. Et menneske som løper i 90 km/h, en dusj til 300 kr eller et hus som bruker 5 kWh i året, er tegn på at en enhet er blandet sammen med en annen. Den vanligste årsaken er at minutter er brukt som timer, eller at watt er brukt som kilowatt.`,
      { eks: D`En dusj bruker 9 liter i minuttet, og vannet må varmes fra 7 til 38 grader. Det trengs 0,036 kWh per liter. Strømmen koster 1,25 kr per kWh. Hva koster en dusj på 8 minutter?`, navn: "Tre enheter på rad", los: [
        D`Svaret skal være i kroner. Vi har min, L/min, kWh/L og kr/kWh. Ganger vi alle, forsvinner minutter, liter og kWh.`,
        D`$8\cdot 9=72$ liter. $72\cdot 0,036\approx 2,6$ kWh.`,
        D`$2,6\cdot 1,25\approx 3,25$ kr. Hvert ekstra minutt koster 40 øre.`] },
      D`### Fra dør til dør
      Torsdag 12. mars bestemte de seg for å måle det Randi hadde spurt om. Startstedet var døra på Lomvær Handel. Målet var tannlegen i byen, 31 kilometer fra kaia på Ytterneset.`,
      { les: "Ni minutter til hva da?", tekst: D`Brage kjørte med faren sin i bil. Samira tok bussen. Hurtigbåten fantes ikke, så hun gikk om bord i ferja som alle andre, stoppet klokka da den la fra kai, og skrev «9 min» i stedet for 18.

        «Er det lov?» spurte Brage.

        «Det er deres tall. Vi bruker det. Resten måler vi.»

        Litt over klokka seks satt de på hver sin stol på venterommet hos en tannlege som ikke ventet dem. Bilen hadde brukt 65 minutter fra dør til dør. Med hurtigbåt og buss ble det 71.

        «Seks minutter *lengre*», sa Brage. «Halvert reisetid!»

        Samira regnet videre. «For folk som skal hit», sa hun. «Men vi skal på skolen. Den ligger ved kaia. For oss ville hurtigbåten vært raskest.»

        «Det trenger vi vel ikke si?»

        Ingen svarte. Brage husket plutselig hvem som sist hadde sagt det, og at det hadde stått på side 31. Så skrev han det opp selv.` },
      { f: stang([{ navn: "Ferje og bil", d: [[5, "5", "lilla"], [10, "kø 10", "gul"], [18, "ferje 18", "bla"], [2, "", "gul"], [30, "bil 30", "gronn"]] }, { navn: "Hurtigbåt og buss", d: [[5, "5", "lilla"], [5, "5", "gul"], [9, "båt 9", "bla"], [12, "venter 12", "gul"], [40, "buss 40", "gronn"]] }], { b: 500, h: 44, luft: 34, hele: 72 }), t: D`Minutter fra døra på Lomvær Handel til tannlegen i byen: 65 og 71.` },
      { tab: [["Hvor skal du?", "Ferja", "Hurtigbåt"], ["Over fjorden", "18 min", "9 min"], ["Til skolen", "30 min", "21 min"], ["Til tannlegen", "65 min", "71 min"]], t: "Skoleveien er 5 min til kaia, 3 min venting, båten og 4 min å gå." },
      D`Alle tre radene er sanne. «Halvert» gjelder bare den øverste, og den reisen er det ingen som tar, for ingen bor på den ene kaia og skal til den andre. For elevene blir skoleveien 30 % kortere. For den som skal til byen, blir den 9 % lengre. Den som vil at hurtigbåten skal se bra ut, stopper klokka på kaia. Den som vil at ferja skal se bra ut, snakker bare om tannlegen.`,
      { f: premisser(5) }
    ], oppg: [
      O(1, D`Gjør om: a) 54 km/h til m/s b) 25 m/s til km/h c) 40 minutter til timer`, D`a) 15 m/s b) 90 km/h c) $\frac{40}{60}\approx 0,67$ timer`),
      O(2, D`En støvsuger på 700 W brukes 1,5 timer i uka. Hvor mange kWh blir det på et år med 52 uker?`, D`$0,7\cdot 1,5\cdot 52=54,6$ kWh.`),
      O(2, D`En planke er 3 m lang, 12 cm bred og 2,5 cm tykk. Den veier 4,5 kg. Finn tettheten i g/cm³.`, D`$300\cdot 12\cdot 2,5=9\,000$ cm³. $\frac{4\,500}{9\,000}=0,5$ g/cm³.`),
      O(3, D`En elev på Lomvær tar båten til og fra skolen 380 ganger på et skoleår. Hvor mange timer hadde eleven spart med hurtigbåten? Hvor mange skoledager på seks timer er det?`, D`$380\cdot 9=3\,420$ minutter $=57$ timer. $\frac{57}{6}=9,5$ skoledager.`),
      O(3, D`Et tog bruker 2 timer og 24 minutter på 204 km, medregnet 9 minutter med stopp. Finn gjennomsnittsfarten for hele turen, og farten mens toget er i bevegelse.`, D`2 t 24 min er 2,4 t: $\frac{204}{2,4}=85$ km/h. Uten stopp: 2,25 t og $\frac{204}{2,25}\approx 90,7$ km/h.`),
      O(4, D`En familie på tre dusjer 9 minutter hver om dagen med 12 liter i minuttet. De bytter til et dusjhode på 8 liter i minuttet. Hvor mye vann sparer de på et år? Hva sparer de i strøm når det trengs 0,036 kWh per liter og en kWh koster 1,25 kr?`, D`$3\cdot 9\cdot 4=108$ liter om dagen og $108\cdot 365=39\,420$ liter i året. $39\,420\cdot 0,036\approx 1\,419$ kWh, altså omtrent 1 774 kr.`),
      O(4, D`Målet i byen flyttes fra tannlegen til et kjøpesenter 8 km fra kaia. Bilen bruker 10 minutter dit og bussen 14. Hvilken reisemåte er raskest nå, og med hvor mye? Bruk de andre tallene fra figuren.`, D`Ferje og bil: $5+10+18+2+10=45$ min. Hurtigbåt og buss: $5+5+9+12+14=45$ min. De bruker like lang tid.`),
      O(5, D`«Farten vår er femti prosent høyere, så dere er framme på halve tida», sier et busselskap. Forklar hva som er galt, og finn ut hvor mye høyere farten må være for at reisetida skal halveres.`, D`Med 50 % høyere fart blir tida $\frac{1}{1,5}\approx 0,67$ av den gamle, altså 33 % kortere. Skal tida halveres, må farten dobles: 100 % høyere.`)
    ] }
  ],
  sam: [
    D`**Per betyr delt på.** Enheten forteller hvilket regnestykke som ligger bak, og du kan forkorte enheter som tall.`,
    D`**Tid:** Gjør minutter om til timer ved å dele på 60. **Fart:** km/h delt på 3,6 er m/s.`,
    D`**Gjennomsnittsfart** er hele veien delt på hele tida.`,
    D`**Energi** (kWh) er effekt (kW) ganger tid (timer).`,
    D`**Tetthet** er masse delt på volum, eller antall delt på areal. 1 mm regn er 1 liter per m².`,
    D`Velg den enheten som svarer på det du spør om, og si hvor målingen begynner og slutter.`],
  samf: svg(500, 128, [["km/h", "vei : tid", "bla"], ["kWh", "effekt · tid", "oransje"], ["g/cm³", "masse : volum", "gronn"], ["per km²", "antall : areal", "lilla"]].map(([a, b, f], i) => R(8 + i * 123, 14, 115, 100, f, { r: 10, o: .16 }) + F.tx(65.5 + i * 123, 58, a, { s: 22, f }) + F.tx(65.5 + i * 123, 91, b, { s: 15.5, v: 500 })).join(""), "Fire enheter og regnestykkene bak dem", 540) }
]];
}
