/* Lærebok: Matematikk R1, kapittel 7 (modeller og datasett). Se matte-r1.js for hodet og figurhjelperne.
   Tallene om Nigardsbreen er fra NVE: måleserien (Klimaprodukter bre), massebalansen etter høyde og vannføringen i 2025 (NVE Rapport 41/2026, tabell 3-1 og 3-2).
   Arealene i beltene er fra NVE Rapport 27/2022, tabell 3-1. Arealkolonnen i rapportene for 2022–2025 har summen 47,07 km², men NVE sin egen sum er 44,945, og NVE sine
   gjennomsnitt stemmer bare med arealene fra 27/2022 (sum 44,94, samme kart fra 2020).
   CO₂: NOAA Global Monitoring Laboratory, årsmidler fra Mauna Loa. Alt er regnet over med skript. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
const pol = (...k) => t => k.reduce((s, a) => s * t + a, 0), xp = t => 65.5 * 1.056 ** t;
const LIN = pol(37.4, -580), AND = pol(.35457, 4.6529, -36.83), TRE = pol(-.0091995, 1.61004, -42.078, 367.07), FIRE = pol(-4.31481e-4, .0675189, -2.80882, 48.364, -99.263);
// massebalansen 2025 etter høyde: [midt i beltet i km, areal i km², balanse i m vannekvivalenter]
const MB = [[1.928, .30, 1.28], [1.85, 4.64, 1.20], [1.75, 9.02, 1.08], [1.65, 12.67, .78], [1.55, 7.78, .25], [1.45, 5.18, -.43], [1.35, 1.99, -1.35], [1.25, .74, -2.53], [1.15, .35, -3.75], [1.05, .44, -4.93], [.95, .43, -6.05], [.85, .47, -7.05], [.75, .24, -7.98], [.65, .33, -8.80], [.55, .25, -9.58], [.445, .11, -10.43]];
const bz = pol(-6.27, 19.92, -9.63, -9.39);
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 7 */
{ navn: "Modeller og datasett", laer: [
    "Rydde i et datasett, regne ut det som svarer på spørsmålet, og legge det fram ærlig",
    "Finne modeller med regresjon, og vurdere dem med avvikene",
    "Regne med fordoblingstid, halveringstid og vekstfaktor",
    "Derivere egne modeller og tolke vekstfarten",
    "Gjennomføre og vurdere et selvstendig arbeid med ekte data"],
  inn: [
    D`Et årstall og et antall meter. Så enkelt er datasettet vi har fulgt siden kapittel 1. Likevel har det vært mye arbeid bak hver rad. Nesten hver høst har noen gått fram til breen og målt, og noen har tatt vare på tallene i over hundre år.

    En **modell** er en funksjon som ligner på virkeligheten. Den kan fylle hullene mellom målingene, si hvor fort noe endrer seg, og kanskje si noe om framtida. Men den vet ingenting annet enn det vi putter inn. I dette kapitlet lager du modeller av ekte tall, deriverer dem og prøver å finne ut hvor de slutter å virke. Det siste er vanskeligst, og det er der de fleste feilene blir gjort, også av folk som har dette som jobb.`],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Fra tall til funn", ferd: ["m12-datasett"], antall: [0, 1, 1, 1, 1], inn: [
      D`Ved utløpet av Nigardsbrevatnet står en målestasjon som registrerer hvor mye vann som renner ut. Tabellen viser sommeren 2025 sammen med gjennomsnittet for årene 1963–2024. Tallene er i millioner kubikkmeter.`,
      { tab: [["Måned", "Snitt", "2025", "Forhold"], ["Juni", "30", "27", "0,90"], ["Juli", "58", "78", "1,34"], ["August", "58", "64", "1,10"], ["September", "32", "50", "1,56"], ["Til sammen", "177", "219", "1,24"]], t: "Vann ut av Nigardsbrevatnet, millioner m³. Kilde: NVE." },
      D`Tabellen svarer ikke på noe av seg selv. Først når vi spør, for eksempel «Var 2025 en uvanlig sommer?», vet vi hva vi skal regne ut. Da er det ikke forskjellen i kubikkmeter som er mest interessant, men *forholdet*. Den siste kolonnen er regnet ut av oss. Den viser at det rant 24 % mer vann enn vanlig, og at september skiller seg mest ut.

      ### Rydd før du regner
      Legg sammen månedene i snittkolonnen. Du får 178, men i tabellen står det 177. Er det en feil? Nei, antakelig ikke. Hver måned er avrundet for seg, og da kan summen bomme med én. Slike småting skal du oppdage og forstå før du går videre. Det samme gjelder manglende tall, feil enhet og komma på feil sted. En måling som skiller seg kraftig ut fra de andre, kalles en **uteligger**. Undersøk den. Er den en skrivefeil, kan den rettes eller tas bort. Er den en ekte måling, må den bli med, for den kan være det mest interessante i hele datasettet. Uansett skriver du hva du har gjort.`,
      { feil: D`Det rant 56 % mer vann enn vanlig i september. Altså må breen ha smeltet mye mer enn vanlig i september.`, rett: D`Vannet i elva kommer både fra smelting og fra *regn*. NVE skriver at den høye vannføringen i begynnelsen av september hovedsakelig skyldtes kraftig regn. Tallene viser hvor mye vann som rant, ikke hvor det kom fra.` },
      { eks: D`NVE målte også hvor mye snø og is som smeltet på breen sommeren 2025: Det tilsvarte et 2,23 m dypt lag vann over hele breen på 44,9 km². Hvor stor del av vannet i elva kan ha kommet fra breen?`, navn: "Et overslag med to kilder", los: [
        D`Gjør om til samme enhet: $44,9\text{ km}^2=44,9\cdot 10^6\text{ m}^2$.`,
        D`Smeltevannet var $2,23\cdot 44,9\cdot 10^6\approx 100\cdot 10^6$ m³, altså 100 millioner m³.`,
        D`Andelen er $\frac{100}{219}\approx 0,46$.`,
        D`Litt under halvparten. Resten er regn og snø som smeltet utenfor breen. Overslaget er grovt, for smeltingen er ikke målt i nøyaktig de samme fire månedene som vannføringen.`] },
      D`Dette er en klassisk felle. To størrelser henger ofte sammen uten at den ene er **årsaken** til den andre. Salget av is og antallet drukningsulykker øker samtidig, for begge øker med varmen. Når du finner en sammenheng, må du spørre: Kan det være motsatt? Kan noe tredje forklare begge? Kan det være tilfeldig? Et datasett kan vise at noe *samvarierer*. For å snakke om årsaker trenger du en forklaring i tillegg, helst en som kan prøves.

      ### To ærlige grafer kan si hver sin ting
      Her er tilbaketrekningen av breen fra 1980 til 1988, tegnet to ganger.`,
      { rad: [
        { f: graf({ x: [1979, 1989], y: [2620, 2655], steg: 2, stegY: 5, b: 270, h: 205, xnavn: "år", ynavn: "R (m)", f: [], punkt: [1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988].map(a => ({ x: a, y: BRE[a], farge: "rod" })) }), t: "Aksen starter på 2620" },
        { f: graf({ x: [1979, 1989], y: [0, 3000], steg: 2, stegY: 500, b: 270, h: 205, xnavn: "år", ynavn: "R (m)", f: [], punkt: [1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988].map(a => ({ x: a, y: BRE[a], farge: "bla" })) }), t: "Aksen starter på 0" }], t: "De samme ni tallene. Til venstre ser det ut som breen løper, til høyre som den står." },
      D`Ingen av dem er gale. Den venstre viser variasjonen fra år til år, og den høyre viser at den er liten sammenlignet med alt som har skjedd før. Velg den som svarer på spørsmålet ditt, og gjør leseren oppmerksom på hvor aksen begynner. Det samme gjelder valget av *periode*. Den som bare viser 1924–1930, kan «bevise» at breen vokser. Den som bare viser 1930–1970, kan «bevise» det motsatte. Vis alt du har, eller fortell hvorfor du ikke gjør det.`,
      { regel: D`1. Still et spørsmål som tallene kan svare på.
        2. Skriv ned kilde, dato og hva hver kolonne betyr.
        3. Rydd, og fortell hva du ryddet.
        4. Regn ut det spørsmålet trenger: per person, per år, prosent eller forhold.
        5. Svar, og si hvor sikkert svaret er.`, navn: "Arbeid med datasett" }
    ], oppg: [
      { grad: 1, sp: D`Temperaturen i et kjøleskap ble målt hver time: 4,1 4,3 4,0 44 4,2 4,4. Hvilken måling bør du undersøke, og hva tror du har skjedd? Hva skriver du i rapporten?`, svar: D`44 er en uteligger, trolig 4,4 uten komma. Skriv at målingen ble rettet eller tatt bort, og hvorfor.` },
      { grad: 2, sp: D`Kommune A har 6000 innbyggere og kastet 2700 tonn avfall i fjor. Kommune B har 45 000 innbyggere og kastet 18 000 tonn. Hvem kastet mest? Gi to svar, og si når hvert av dem er riktig å bruke.`, svar: D`B kastet mest til sammen. Per innbygger: A 450 kg, B 400 kg, altså A. Bruk totalen når du skal planlegge et anlegg, og per innbygger når du skal sammenligne folks vaner.` },
      { grad: 4, sp: D`En skole finner at elever som spiser frokost, får bedre karakterer. Overskriften blir «Frokost gir bedre karakterer». Foreslå to andre forklaringer, og beskriv hvordan skolen kunne ha undersøkt om frokosten virkelig er årsaken.`, svar: D`For eksempel: Hjem med faste rutiner gir både frokost og leksetid. Elever som sover nok, rekker frokost og lærer mer. Skolen kunne trukket lodd om hvem som får gratis frokost på skolen, og sammenlignet gruppene over tid.` },
      { grad: 5, sp: D`Snittet for vannføringen er regnet ut fra 62 somrer. Foreslå hva du trenger å vite i tillegg til snittet for å kunne si at 2025 var *uvanlig*, og ikke bare over gjennomsnittet.`, svar: D`Hvor mye somrene pleier å variere, for eksempel standardavviket eller hvor mange av de 62 somrene som hadde mer enn 219 millioner m³. Er 219 vanlig hvert tredje år, er det ikke uvanlig. Er det ny rekord, er det noe helt annet.` }
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Hvilken modell passer?", ferd: ["m12-regresjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`Regresjon er å la et digitalt verktøy finne den funksjonen av en bestemt *type* som ligger nærmest punktene. Typen må du velge selv, og det er det viktigste valget du gjør. Når $x$ øker med like store steg, avslører $y$-verdiene ofte svaret.`,
      { tab: [["Når $x$ øker like mye …", "Modell", "GeoGebra"], [D`øker $y$ like *mye*`, "lineær", "RegLin"], ["øker økningen like mye", "andregrad", "RegPoly"], [D`ganges $y$ med det samme`, "eksponentiell", "RegEksp"], ["flater veksten ut mot et tak", "logistisk", "RegLogist"], [D`(når $x$ *dobles*, ganges $y$ med det samme)`, "potens", "RegPot"]], t: "Kjenn igjen mønsteret" },
      { eks: D`Tabellen viser middelavstanden $r$ fra sola (i enheter av jordas avstand) og omløpstida $T$ (i år) for planetene som var kjent på 1600-tallet. Finn en modell.`, navn: "En modell som holdt", los: [
        { t: D`Merkur, Venus, jorda, Mars, Jupiter og Saturn:`, f: tabell([["$r$", "0,387", "0,723", "1", "1,524", "5,203", "9,54"], ["$T$", "0,241", "0,615", "1", "1,881", "11,86", "29,5"]]) },
        D`$r=0$ må gi $T=0$, og grafen krummer svakt oppover. Vi prøver en potensfunksjon. RegPot gir $T=1,00\cdot r^{1,50}$, og modellen treffer alle seks punktene nesten nøyaktig.`,
        D`Senere ble Uranus ($r=19,19$) og Neptun ($r=30,07$) oppdaget. Modellen gir $T=84,1$ og $T=164,9$ år. Målt: 84,0 og 164,8.`,
        D`Modellen virket tre ganger så langt ute som noen hadde målt. Det er sjelden. Forklaringen er at den ikke bare er en kurve. Newton viste at $T=r^{1,5}$ *følger av* gravitasjonsloven.`] },
      D`Johannes Kepler fant sammenhengen i 1618, etter mange års prøving. Husk eksemplet når vi kommer til breen, for det er forskjellen på en modell med en lov i ryggen og en kurve som tilfeldigvis passer.

      ### Hva regresjon egentlig gjør
      Avstanden loddrett fra et punkt til grafen kalles **avviket** (residualen): målt verdi minus verdien fra modellen. Verktøyet velger konstantene slik at summen av *kvadratene* av avvikene blir minst mulig. Det er et optimeringsproblem, og i det enkleste tilfellet kan vi løse det selv.`,
      { eks: D`Vi vil tilpasse $y=kx$ til punktene $(1, 2)$, $(2, 3)$ og $(3, 7)$. Finn den beste verdien av $k$.`, navn: "Minste kvadraters metode", los: [
        D`Avvikene er $2-k$, $3-2k$ og $7-3k$.`,
        D`Summen av kvadratene er $S(k)=(2-k)^2+(3-2k)^2+(7-3k)^2$.`,
        D`Kjerneregelen: $S'(k)=-2(2-k)-4(3-2k)-6(7-3k)=28k-58$.`,
        D`$S'(k)=0$ gir $k=\frac{58}{28}\approx 2,07$. $S''(k)=28>0$, så det er et minimum.`,
        D`Den beste linja gjennom origo er $y\approx 2,07x$. Ingen av punktene ligger på den.`] },
      D`### Les avvikene
      Avvikene forteller mer enn summen. Ligger de tilfeldig over og under null, har modellen fanget formen. Følger de et mønster, har den *feil form*, uansett hvor små de er. Her er den rette linja som passer best til breen 1900–1988, og avvikene fra den.`,
      { rad: [
        { f: serie({ b: 270, h: 240, f: [{ f: a => LIN(a - 1900), fra: 1916, til: 1990, farge: "rod" }], steg: 30, strl: 2.4 }), t: D`$R(t)=37,4t-580$` },
        { f: graf({ x: [1900, 1990], y: [-600, 600], steg: 30, stegY: 200, b: 270, h: 240, xnavn: "år", ynavn: "avvik (m)", f: [] }, M => Object.keys(BRE).filter(a => +a <= 1988).map(a => `<circle cx="${n1(M.X(+a))}" cy="${n1(M.Y(BRE[a] - LIN(a - 1900)))}" r="2.6" fill="${FARGE.rod}"/>`).join("")), t: "Avvikene: over, under, over, under" }], t: "Mønsteret i avvikene avslører at en rett linje har feil form." },
      { feil: D`Jo høyere grad polynomet har, desto bedre treffer det. Altså er en tolvtegradsfunksjon en bedre modell enn en tredjegradsfunksjon.`, rett: D`Bedre *tilpasning* er ikke bedre *modell*. Gjennom $n$ punkter går det alltid et polynom av grad $n-1$ (når $x$-verdiene er ulike), også om punktene er tilfeldige tall. Mellom punktene kan det svinge vilt. Velg den enkleste modellen som fanger formen, og helst en du kan forklare hvorfor passer.` },
      { f: kode(["t = [10, 20, 30, 40, 50]", "R = [98, 272, 289, 509, 1092]", "", "def f(t):", "    return 65.5*1.056**t", "", "def g(t):", "    return 0.729*t**2 - 21.5*t + 295", "", "for m in [f, g]:", "    s = 0", "    for i in range(5):", "        s = s + (R[i] - m(t[i]))**2", "    print(round(s))"], { ut: ["22010", "27612"] }), t: D`Summen av kvadratene for to modeller av breen 1910–1950. Den eksponentielle vinner, selv om den bare har to konstanter å stille på.` },
      D`Andregradsfunksjonen $g$ har også en annen svakhet: Den har bunnpunkt for $t\approx 15$ og påstår at breen gikk fram før 1915. Det gjorde den ikke. En modell skal vurderes på *alt* den sier, ikke bare på punktene den fikk.`
    ], oppg: [
      { grad: 2, sp: D`Hvilken type modell passer? a) $x$: 0, 1, 2, 3 og $y$: 80, 60, 45, 34 b) $x$: 0, 1, 2, 3 og $y$: 5, 6, 11, 20 c) $x$: 1, 2, 4, 8 og $y$: 3, 12, 48, 192`, svar: svar(D`Eksponentiell. Forholdet er omtrent 0,75.`, D`Andregrad. Økningene er 1, 5, 9, altså 4 mer hver gang.`, D`Potens. $y$ blir firedoblet når $x$ dobles: $y=3x^2$.`) },
      { grad: 3, sp: D`Finn $k$ slik at $y=kx$ passer best mulig til $(1, 4)$, $(2, 6)$ og $(4, 13)$. Bruk minste kvadraters metode for hånd.`, svar: D`$S'(k)=-2(4-k)-4(6-2k)-8(13-4k)=42k-136=0$ gir $k=\frac{136}{42}\approx 3,24$.` },
      { grad: 4, sp: D`En modell har avvikene $3, 1, -2, -3, -2, 0, 3$ i rekkefølge. En annen har $6, -5, 4, -7, 5, -4, 2$. Hvilken modell ville du brukt til å lese av verdier mellom målingene, og hvilken har riktig form? Begrunn.`, svar: D`Den første treffer nærmest og kan brukes mellom målingene. Men avvikene går fra pluss til minus til pluss, så formen er feil. Den andre har tilfeldige fortegn, så formen kan være riktig, men målingene er usikre.` },
      { grad: 5, sp: D`Vis at den beste $k$ i modellen $y=kx$ for punktene $(x_1, y_1), \ldots, (x_n, y_n)$ alltid er

        $$k=\frac{x_1y_1+x_2y_2+\ldots+x_ny_n}{x_1^2+x_2^2+\ldots+x_n^2}$$`, svar: D`$S(k)$ er en sum av ledd $(y_i-kx_i)^2$ med den deriverte $-2x_i(y_i-kx_i)=2kx_i^2-2x_iy_i$. Summen er null når $k$ ganget med summen av $x_i^2$ er lik summen av $x_iy_i$. $S''$ er 2 ganger summen av $x_i^2$, som er positiv, så det er et minimum.` }
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Dobling og halvering", ferd: ["m12-eksponentiell-vekst"], antall: [1, 1, 1, 1, 1], inn: [
      D`Brett et ark i to. Så i to igjen. Klarte du 42 bretter, ville tykkelsen nådd til månen. Det høres galt ut, men $0,1\text{ mm}\cdot 2^{42}$ er 440 000 km. **Eksponentiell vekst** overrasker fordi den er så rolig i begynnelsen. Alt ganges med det samme tallet i hver periode, og når det som ganges blir stort, blir økningene det også.`,
      { regel: D`To skrivemåter for det samme:

        $$N(t)=N_0\cdot a^t\qquad N(t)=N_0\cdot e^{kt}\qquad\text{der }k=\ln(a)$$

        **Fordoblingstiden** $T$ er løsningen av $a^T=2$, altså $T=\frac{\ln(2)}{\ln(a)}=\frac{\ln(2)}{k}$. **Halveringstiden** er løsningen av $a^T=\frac{1}{2}$.`, navn: "Eksponentiell modell" },
      D`$N_0$ er borte fra formlene for $T$. Derfor er fordoblingstiden like lang uansett når du begynner å telle. Det er kjennetegnet på eksponentiell vekst, og det er den raskeste måten å kjenne den igjen på i en graf: Finn tida fra 100 til 200 og fra 200 til 400. Er de like, er du på rett spor.

      Skrivemåten med $a$ er best når du skal snakke om prosent, for $a=1,07$ er 7 % økning per periode. Skrivemåten med $e$ er best når du skal derivere. Da er $N'(t)=k\cdot N(t)$, og $k$ er vekstfarten som andel av mengden i *øyeblikket*. For små tall er de nesten like: $\ln(1,07)=0,0677$.`,
      { eks: D`En bestand av havørn økte fra 500 til 720 par på 4 år. Finn en eksponentiell modell, den årlige veksten i prosent og fordoblingstiden.`, navn: "Fra to opplysninger", los: [
        D`$500\cdot a^4=720$ gir $a^4=1,44$, så $a=1,44^{\frac{1}{4}}\approx 1,0954$.`,
        D`$N(t)=500\cdot 1,0954^t$. Veksten er 9,5 % i året.`,
        D`$T=\frac{\ln(2)}{\ln(1,0954)}\approx 7,6$ år.`,
        D`Kontroll: 7,6 år er nesten to firetallsperioder, og $1,44\cdot 1,44=2,07$. Det stemmer godt med en dobling.`] },
      { feil: D`Bestanden økte med 44 % på 4 år, altså 11 % i året.`, rett: D`$1,11^4=1,52$, som er 52 %. Du kan ikke dele prosenten på antall år, for hvert år regnes prosenten av et større tall. Vekstfaktorer ganges, så vi må ta fjerderoten: $1,44^{\frac{1}{4}}=1,095$.` },
      { eks: D`Et legemiddel har halveringstiden 6 timer. Hvor lenge går det til 10 % er igjen? Hvor fort forsvinner det når det er 80 mg i kroppen?`, navn: "Halvering og fart", los: [
        D`$\left(\frac{1}{2}\right)^{\frac{t}{6}}=0,1$ gir $\frac{t}{6}=\frac{\ln(0,1)}{\ln(0,5)}\approx 3,32$, så $t\approx 19,9$ timer.`,
        D`$k=-\frac{\ln(2)}{6}\approx -0,1155$ per time.`,
        D`$N'=k\cdot N=-0,1155\cdot 80\approx -9,2$ mg per time.`,
        D`Etter to halveringstider er en firedel igjen, ikke null. Etter ti er det under en tusendel.`] },
      D`### Løftet fra kapittel 4
      Vi skrur klokka tilbake til 1950. Nigardsbreen har trukket seg tilbake i femti år, og de siste tjue årene har det gått raskere og raskere. En eksponentiell modell for årene fra 1910 til 1950 er $R(t)=65,5\cdot 1,056^t$. Fordoblingstiden er $\frac{\ln(2)}{\ln(1,056)}\approx 12,7$ år. Hvor er fronten i 1988?`,
      { f: graf({ x: [0, 90], y: [0, 8000], steg: 10, stegY: 1000, h: 290, xnavn: "t (år etter 1900)", ynavn: "R (m)", f: [{ f: xp, fra: 0, til: 50, farge: "rod" }, { f: xp, fra: 50, til: 88, farge: "rod", stiplet: true }] }, M => Object.keys(BRE).filter(a => +a <= 1988).map(a => `<circle cx="${n1(M.X(a - 1900))}" cy="${n1(M.Y(BRE[a]))}" r="2.8" fill="${FARGE[+a <= 1950 ? "bla" : "gronn"]}"/>`).join("") + tx(M.X(66), M.Y(4700), "modellen", { s: 16, f: "rod", a: "end" }) + tx(M.X(78), M.Y(1350), "målt etter 1950", { s: 15.5, f: "gronn" })), t: D`Blå punkter var kjent i 1950. Den stiplede delen er framskrivingen.` },
      D`Modellen gir $R(88)\approx 7900$ meter. Målingen viser 2651. Vi bommer med over fem kilometer, og fortsetter vi til år 2000, har modellen fjernet 15 km av en bre som er omtrent 9 km lang. Så sent som i 1960 så modellen helt fin ut: 1722 mot målt 1705. Tolv år senere var feilen på over 800 meter.

      Hva gikk galt? Ikke regningen. Problemet er at det aldri fantes noen *grunn* til eksponentiell vekst. Bakterier blir flere fordi hver bakterie deler seg. Penger vokser fordi renta regnes av det som står der. En bre har ingenting som gjør at 1000 meter tilbaketrekning skaper dobbelt så mye ny tilbaketrekning som 500. Kurven lignet, og det var alt. En tilpasning uten forklaring er en beskrivelse av fortida, ikke en spådom.`
    ], oppg: [
      { grad: 2, sp: D`En bil har verdien $V(t)=380\,000\cdot 0,86^t$ kroner etter $t$ år. Hvor mange prosent faller den i året? Hva er halveringstiden?`, svar: D`14 % i året. $T=\frac{\ln(0,5)}{\ln(0,86)}\approx 4,6$ år.` },
      { grad: 3, sp: D`Kontroller påstanden om arket: 0,1 mm tykt og brettet 42 ganger. Avstanden til månen er omtrent 384 000 km. Hvor mange bretter trengs for å nå toppen av Galdhøpiggen, 2469 m?`, svar: D`$2^{42}\approx 4,40\cdot 10^{12}$. $4,40\cdot 10^{12}\cdot 10^{-4}$ m $=4,4\cdot 10^8$ m, altså 440 000 km. $10^{-4}\cdot 2^n=2469$ gir $n=\frac{\ln(2,469\cdot 10^7)}{\ln(2)}\approx 24,6$, altså 25 bretter.` },
      { grad: 4, sp: D`En by reklamerer med «10 % vekst siden 2016». Regn ut veksten per år over ti år, og fordoblingstiden hvis det fortsetter. Hvilket av tallene ville du brukt i en debatt der du er for, og der du er mot, å bygge nye skoler?`, svar: D`$1,10^{0,1}\approx 1,0096$, altså 0,96 % i året. Fordobling etter $\frac{\ln(2)}{\ln(1,0096)}\approx 73$ år. Den som er for, sier gjerne 10 %. Den som er mot, sier under 1 % i året. Begge er riktige, men et ærlig innlegg oppgir perioden.` },
      { grad: 5, sp: D`Vis at når $N(t)=N_0\cdot e^{kt}$, er tida det tar å gå fra $N_1$ til $N_2$ lik $\frac{1}{k}\ln\left(\frac{N_2}{N_1}\right)$, uansett når det skjer. Bruk dette til å forklare hvorfor vi aldri når null ved halvering.`, svar: D`$N_1=N_0e^{kt_1}$ og $N_2=N_0e^{kt_2}$ gir $\frac{N_2}{N_1}=e^{k(t_2-t_1)}$. Ta $\ln$ og del på $k$. For å nå 0 måtte $\frac{N_2}{N_1}=0$, men $\ln(0)$ finnes ikke: Når $N_2\to 0^+$, går tida mot uendelig.` }
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Når modellen deriveres", ferd: ["m12-modell-derivasjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`Målinger kan ikke deriveres. De er bare punkter. Men en modell er en funksjon, og den kan vi derivere. Da får vi svar på spørsmål som ingen har målt: Hvor fort gikk det akkurat da? Når gikk det fortest? Når snudde det? Prisen er at svarene kommer fra modellen, og de er aldri bedre enn den.`,
      { eks: D`RegPoly av grad 3 på alle målingene av breen fra 1900 til 1988 gir $R(t)=-0,00920t^3+1,610t^2-42,1t+367$. Finn når tilbaketrekningen var raskest, og hvor rask den var.`, navn: "Raskest når?", los: [
        D`Vekstfarten er $R'(t)=-0,0276t^2+3,220t-42,1$ meter per år.`,
        D`Den er størst der $R''(t)=-0,0552t+3,220=0$, altså $t\approx 58,3$. $R''$ skifter fra positiv til negativ, så det er et maksimum. Det er i 1958.`,
        D`$R'(58,3)\approx 51,8$. Modellen sier omtrent 52 meter i året.`,
        D`Sammenlign: Fra 1950 til 1960 trakk breen seg tilbake 613 m, altså 61 m i året. Modellen treffer tidspunktet godt, men undervurderer farten.`,
        D`Modellen sier også $R(0)=367$ og at breen gikk fram til 1915. Begge deler er galt. I begynnelsen er den ubrukelig.`] },
      D`Legg merke til hvordan svaret ble kontrollert. Vi regnet ut den *gjennomsnittlige* vekstfarten fra målingene i samme periode og sammenlignet. Den kontrollen kan du alltid gjøre, og den tar et halvt minutt.

      Pass også på enhetene. $R(58,3)$ er meter. $R'(58,3)$ er meter *per år*. $R''(58,3)$ er meter per år *per år*, altså hvor mye farten endrer seg fra ett år til det neste. Når du skriver en tolkning, tar du med både tidspunkt, retning, tall og enhet: «I 1958 trakk fronten seg tilbake med omtrent 52 meter i året, ifølge modellen.»`,
      { feil: D`$R'(80)=39$, så i 1980 hadde breen trukket seg tilbake 39 meter.`, rett: D`$R'(80)$ er en *fart*: Ifølge modellen trekker breen seg tilbake 39 meter *per år* i 1980. Hvor langt den har trukket seg tilbake i alt, er $R(80)$. Målingene viser forresten at breen nesten sto stille i 1980. Modellen er dårlig her også.` },
      D`### Fire modeller, ett datasett
      Nå skal vi gjøre noe farlig. Vi står i 1988 og vil vite hvor fronten er i år 2000. Vi har 79 målinger og lar datamaskinen tilpasse polynomer av grad 1, 2, 3 og 4 til *de samme* tallene.`,
      { f: serie({ x: [1900, 2004], y: [0, 4500], h: 330, b: 440, f: [{ f: a => LIN(a - 1900), fra: 1917, til: 2002, farge: "oransje" }, { f: a => AND(a - 1900), fra: 1903, til: 2002, farge: "gronn" }, { f: a => TRE(a - 1900), fra: 1900, til: 2002, farge: "lilla" }, { f: a => FIRE(a - 1900), fra: 1903, til: 2002, farge: "rod" }] }, M => tx(M.X(1986), M.Y(3650), "grad 2", { s: 15.5, f: "gronn", a: "end" }) + tx(M.X(1970), M.Y(2950), "grad 1", { s: 15.5, f: "oransje", a: "end" }) + tx(M.X(1995), M.Y(2690), "grad 3", { s: 15.5, f: "lilla", a: "start" }) + tx(M.X(1986), M.Y(1300), "grad 4", { s: 15.5, f: "rod", a: "end" }) + `<path d="M${n1(M.X(1988))} ${n1(M.Y(0))}V${n1(M.Y(4500))}" stroke="${FARGE.ink}" stroke-width="1.6" stroke-dasharray="5 5"/>` + tx(M.X(1987), M.Y(170), "1988", { s: 14.5, a: "end" })), t: "Alle fire er tilpasset de samme målingene. Til høyre for 1988 er de helt uenige." },
      { tab: [["Modell", "Største avvik", "År 2000"], ["Grad 1", "580 m", "3160 m"], ["Grad 2", "467 m", "3974 m"], ["Grad 3", "367 m", "3060 m"], ["Grad 4", "127 m", "1020 m"]], t: "Avvik fra målingene, og spådommen for år 2000" },
      D`Fjerdegradsmodellen passer desidert best med målingene. Den påstår også at breen skal rykke fram over halvannen kilometer på tolv år, noe den aldri har vært i nærheten av. Den beste tilpasningen ga den villeste spådommen. Forklaringen ligger i leddet $t^4$, som dominerer så snart vi forlater området der målingene holder det i tøyle.

      Hvem av de fire får mest rett? Ingen av oss vet det i 1988. Skriv ned hva du tror, med en begrunnelse, og legg lappen i boka. I kapittel 9 åpner vi den første konvolutten.`,
      { snakk: D`En av dere forsvarer førstegradsmodellen, en tredjegradsmodellen. Dere har ikke lov til å bruke ordet «passer». Hva kan dere si om *hvorfor* breen skulle oppføre seg slik?` }
    ], oppg: [
      { grad: 2, sp: D`Snødybden på en hytte følger modellen $S(t)=-0,02t^2+2,4t+30$ cm, der $t$ er dager etter 1. januar og $0\leq t\leq 120$. Finn $S'(20)$ og tolk svaret. Når er det mest snø, og hvor mye er det da?`, svar: D`$S'(t)=-0,04t+2,4$. $S'(20)=1,6$: 21. januar øker snødybden med 1,6 cm per dag. $S'(t)=0$ for $t=60$, i begynnelsen av mars. $S(60)=102$ cm.` },
      { grad: 3, sp: D`Årsmiddelet av CO₂ i lufta på Mauna Loa var 316,9 ppm i 1960, 338,8 i 1980, 369,7 i 2000 og 414,2 i 2020 (NOAA). Regresjon på målingene hvert tiende år gir $C(t)=0,0134t^2+0,81t+316,8$, der $t$ er år etter 1960. Finn $C'(0)$ og $C'(60)$. Hva betyr det at $C''(t)>0$?`, svar: D`$C'(t)=0,0268t+0,81$. 0,81 ppm per år i 1960 og 2,4 ppm per år i 2020. $C''=0,0268>0$: Økningen går stadig raskere.` },
      { grad: 4, sp: D`Bruk modellen for CO₂ til å anslå verdien i 2025. Den målte verdien var 427,4 ppm. Hvor mye bommer modellen? Er det nok til å si at modellen er dårlig? Hva ville du gjort for å finne ut om den holder til 2050?`, svar: D`$C(65)\approx 426,1$ ppm. Den bommer med 1,3 ppm, omtrent det samme som avvikene ellers, så modellen er fortsatt god fem år etter. Mot 2050 avhenger alt av hvor mye som slippes ut, og det står ikke i modellen. Da må man lage modeller for ulike utslipp.` },
      { grad: 5, sp: D`Forklar hvorfor en polynommodell av grad 2 eller høyere *alltid* må bryte sammen langt nok fram i tid når den skal beskrive noe som er begrenset, for eksempel lengden til en bre. Bruk grenseverdier.`, svar: D`Et polynom av grad minst 1 går mot $\infty$ eller $-\infty$ når $t\to\infty$, for det høyeste leddet dominerer. En brelengde ligger mellom 0 og en øvre grense. Før eller siden er derfor modellen utenfor det mulige området.` }
    ] },
/* ---------------------------------------------------------------- 7E */
  { navn: "Et helt arbeid", km: "KM3113 KM3114", inn: [
      D`Du skal selv gjennomføre et arbeid der du undersøker et ekte datasett fra naturvitenskapen. Her er et slikt arbeid, slik en elev kunne ha levert det. Les det først i ett strekk, uten å regne. Etterpå vurderer vi det sammen.

      ### Hvor på breen avgjøres det?
      *av Tuva, 2Rb*

      **Spørsmålet.** Om vinteren samler det seg snø på Nigardsbreen, og om sommeren smelter snø og is. *Massebalansen* er forskjellen, regnet om til meter vann. Er den positiv, vokser breen. Jeg vil finne ut hvordan massebalansen avhenger av høyden over havet, og hva som ville skjedd med breen hvis det ble omtrent én grad varmere.

      **Dataene.** NVE deler breen i belter på 100 høydemeter og oppgir areal og massebalanse for hvert belte. Jeg bruker balansen i 2025. For hvert belte har jeg brukt høyden midt i beltet, i kilometer.`,
      { tab: [["Høyde $z$ (km)", "Areal (km²)", "Balanse (m)"], ...MB.map(r => [String(r[0]).replace(".", ","), r[1].toFixed(2).replace(".", ","), r[2].toFixed(2).replace(".", ",").replace("-", "−")])], t: "Nigardsbreen 2025. Kilde: NVE. Balansen er fra Rapport 41/2026, arealene fra Rapport 27/2022." },
      D`**Rydding.** Jeg la sammen arealene i NVE-rapporten for 2025 og fikk 47,07 km². Nederst i den samme tabellen står det at hele breen er 44,945 km². Så stor forskjell kan ikke komme av avrunding. I rapporten for 2021 står det andre arealer for de samme beltene, og kartet de bygger på, er det samme, fra 2020. De har summen 44,94. Med dem får jeg også nesten nøyaktig de gjennomsnittene NVE oppgir for 2025. Derfor bruker jeg arealene fra 2021-rapporten. Hvor de andre arealene kommer fra, vet jeg ikke.

      **Modellen.** Punktene krummer først oppover og så nedover, og derfor prøvde jeg en tredjegradsfunksjon. RegPoly ga

      $$b(z)=-6,27z^3+19,92z^2-9,63z-9,39$$

      der $0,389\leq z\leq 1,955$. Det største avviket er 0,16 m. En rett linje bommer med opptil 1,5 m, og avvikene har et tydelig mønster.`,
      { rad: [
        { f: graf({ x: [.2, 2.4], y: [-12, 3], steg: .4, stegY: 3, b: 280, h: 270, xnavn: "z", ynavn: "b (m)", f: [{ f: bz, fra: .389, til: 1.955, farge: "bla" }] }, M => MB.map(r => `<circle cx="${n1(M.X(r[0]))}" cy="${n1(M.Y(r[2]))}" r="3.6" fill="${FARGE.rod}" stroke="var(--kort)" stroke-width=".8"/>`).join("")), t: D`Målingene og modellen $b(z)$` },
        { f: graf({ x: [.2, 2.4], y: [-3, 12], steg: .4, stegY: 3, b: 280, h: 270, xnavn: "z", ynavn: "b′ (m per km)", f: [{ f: z => -18.81 * z * z + 39.84 * z - 9.63, fra: .389, til: 1.955, farge: "oransje" }], punkt: [{ x: 1.059, y: 11.47, farge: "rod" }] }), t: D`$b'(z)$: hvor mye balansen endrer seg per kilometer` }] },
      D`**Derivasjon.** $b'(z)=-18,81z^2+39,84z-9,63$ forteller hvor mye massebalansen endrer seg når vi går oppover. Enheten er meter vann per kilometer høyde. $b''(z)=-37,62z+39,84=0$ gir $z=1,06$. Der er den deriverte størst, 11,5. Går jeg 100 meter oppover fra 1060 moh., blir altså balansen omtrent 1,15 m bedre. Øverst er grafen nesten flat. For $z>1,84$ sier modellen at balansen *synker* med høyden. Målingene viser ikke det, så modellen er feil helt øverst.

      $b(z)=0$ gir $z\approx 1,52$. Over 1520 moh. vinner snøen, under vinner smeltingen. NVE oppgir 1510 moh.

      **Hele breen.** Jeg ganget balansen i hvert belte med arealet, la sammen og delte på hele arealet. Modellen gir $0,06$ m, og tallene i tabellen gir $0,07$ m. NVE oppgir $0,06$ m. Breen var altså nesten i balanse i 2025. Med arealene jeg fant først, ville svaret blitt $-0,01$ m, med feil fortegn.

      **Én grad varmere.** Temperaturen synker med omtrent 0,65 °C for hver 100 meter oppover. Blir det én grad varmere, får hvert sted omtrent det klimaet som var 150 meter lenger nede. Den nye balansen i høyden $z$ blir da $b(z-0,15)$. Jeg brukte et program til å regne ut gjennomsnittet.`,
      { f: kode(["z = [1.928, 1.85, 1.75, 1.65, 1.55, 1.45,", "     1.35, 1.25, 1.15, 1.05, 0.95, 0.85,", "     0.75, 0.65, 0.55, 0.445]", "A = [0.30, 4.64, 9.02, 12.67, 7.78, 5.18,", "     1.99, 0.74, 0.35, 0.44, 0.43, 0.47,", "     0.24, 0.33, 0.25, 0.11]", "", "def b(z):", "    return -6.27*z**3 + 19.92*z**2 - 9.63*z - 9.39", "", "for opp in [0, 0.05, 0.10, 0.15]:", "    s = 0", "    for i in range(16):", "        s = s + A[i]*b(z[i] - opp)", "    print(opp, round(s/sum(A), 2))"], { ut: ["0 0.06", "0.05 -0.23", "0.1 -0.56", "0.15 -0.93"] }), t: "Gjennomsnittlig massebalanse når klimaet flyttes oppover" },
      D`**Svaret.** Med én grad varmere klima ville breen i gjennomsnitt tapt omtrent 0,9 meter vann hvert år. Det er rundt 42 millioner kubikkmeter i året. Det avgjørende er ikke brearmen nede i dalen, selv om smeltingen er størst der. 77 % av arealet ligger over 1500 moh., og omtrent to tredeler av endringen kommer derfra.

      **Hvor sikkert er dette?** Tallene er fra ett enkelt år. NVE målte smeltingen på omtrent ti steder og trakk en kurve gjennom dem, så de 16 radene er ikke 16 uavhengige målinger. Jeg har antatt at også snøfallet flytter seg oppover, og at breen beholder formen. I virkeligheten vil den bli tynnere og kortere, og da mister den de laveste delene, der tapet er størst. Svaret mitt er derfor hva som skjer den første tida, ikke hva som skjer om hundre år.

      **Kilder.** NVE Rapport 41/2026, *Glaciological investigations in Norway 2025*, tabell 3-1 og avsnitt 3.1. NVE Rapport 27/2022, *Glaciological investigations in Norway 2021*, tabell 3-1. Hentet 25. desember 2026.

      Slik slutter arbeidet. Før du bruker det som forbilde, bør du gjøre som en god sensor: velge ut et par av påstandene og regne etter.`,
      { eks: D`Kontroller for hånd at $b'(z)$ er størst for $z\approx 1,06$, og at $b(z)=0$ for $z\approx 1,52$.`, navn: "Regn etter", los: [
        D`Potensregelen: $b'(z)=-18,81z^2+39,84z-9,63$ og $b''(z)=-37,62z+39,84$.`,
        D`$b''(z)=0$ gir $z=\frac{39,84}{37,62}\approx 1,059$. $b''$ går fra positiv til negativ, så $b'$ har et toppunkt der. $z=1,059$ km er et vendepunkt på $b$.`,
        D`En tredjegradslikning løser vi ikke for hånd, men vi kan kontrollere svaret: $b(1,52)\approx -0,02$ og $b(1,53)\approx 0,05$.`,
        D`$b$ er kontinuerlig og skifter fortegn. Etter skjæringssetningen ligger nullpunktet mellom 1,52 og 1,53. Begge påstandene stemmer.`] }
    ], oppg: [
      { grad: 2, sp: D`Bruk $b(z)$ til å finne massebalansen på 1000 moh. Sammenlign med naboradene i tabellen.`, svar: D`$b(1)=-6,27+19,92-9,63-9,39=-5,37$ m. Tabellen har $-4,93$ for 1050 moh. og $-6,05$ for 950 moh. Midt mellom er $-5,49$, så det passer godt.` },
      { grad: 3, sp: D`Tuva kunne brukt lineær tilnærming: $b(z-0,15)\approx b(z)-0,15\cdot b'(z)$. Gjør det for $z=1,65$, og sammenlign med $b(1,50)$. Forklar forskjellen med krumningen.`, svar: D`$b(1,65)\approx 0,787$ og $b'(1,65)\approx 4,896$. Tilnærmingen gir $0,787-0,734\approx 0,05$. Modellen gir $b(1,50)\approx -0,18$. Grafen krummer nedover der, så den ligger under tangenten.` },
      { grad: 5, sp: D`Hvilken antakelse i arbeidet tror du betyr mest for svaret på «én grad varmere»? Foreslå en måte å undersøke det på med data NVE har, for eksempel massebalansen i flere enkeltår.`, svar: D`Eksempel: at vintersnøen også flytter seg oppover. Man kan sammenligne vinter- og sommerbalansen hver for seg i varme og kalde år, og se om det er bare sommeren som endrer seg med temperaturen. Da kan man lage en modell for hver av dem.` }
    ] },
/* ---------------------------------------------------------------- 7F */
  { navn: "Er det et godt arbeid?", km: "KM3113 KM3114", inn: [
      D`Tuvas arbeid har noe mange elevarbeider mangler: et spørsmål som *krever* derivasjon og modell. Hun lurer på hva som skjer når noe endres, og da trenger hun $b(z)$ og $b'(z)$ for å svare. Hadde spørsmålet vært «Hvor mye smelter breen?», kunne hun lest svaret i tabellen.

      Her er det samme datasettet i hendene på en annen elev. Konklusjonen hans lyder:

      *«Grafen viser at det smelter mest nederst. R² ble 0,999, så modellen er riktig. Den deriverte er størst i 1,06. Hvis klimaet blir varmere, vil breen smelte bort.»*

      Regningen er like riktig som Tuvas. Likevel er dette et klart svakere arbeid. Tabellen viser hva som skiller dem.`,
      { tab: [["Middels", "Godt"], ["Finner riktig modell med verktøy", "Begrunner valget og ser på avvikene"], [D`Regner ut at $b'$ er størst i 1,06`, "Forklarer hva det betyr, med enhet"], ["«Modellen er riktig»", "Sier hvor modellen feiler, og viser det"], ["Bruker tallene som de er", "Oppdager at arealene ikke stemmer, og leter etter bedre tall"], ["«Breen vil smelte bort»", "Sier hva som følger av hvilke antakelser"]], t: "Samme data, samme verktøy" },
      { eks: D`Løft setningen «Den deriverte er størst i 1,06» fra middels til god.`, navn: "Fra tall til tolkning", los: [
        D`Hva måler $b'(z)$? Hvor mye massebalansen endrer seg når vi går oppover.`,
        D`Hvilken enhet? Meter vann per kilometer høyde. $b'(1,06)\approx 11,5$.`,
        D`Hva er 1,06? 1060 meter over havet, et stykke nede i brearmen.`,
        D`Hva betyr det for spørsmålet? Der gir en liten endring i klimaet størst utslag *per kvadratmeter*. Men bare rundt to prosent av breen ligger der.`,
        D`Ny setning: «Rundt 1060 moh. øker massebalansen raskest med høyden, omtrent 1,15 m for hver 100 meter. Der er breen mest følsom, men siden arealet er lite, betyr området lite for breen som helhet.»`] },
      D`### Hva kunne vært enda bedre?
      Også Tuva har noe å gå på. Hun bruker ett år, og det kan ha vært spesielt. Hun hopper over hvorfor kurven flater ut øverst. Hun kunne prøvd en modell med færre konstanter, eller delt opp i vinter og sommer. Og tallet 0,65 °C per 100 meter står uten kilde. Slike innvendinger er ikke en katastrofe. Et arbeid som peker på sine egne svakheter, er mer troverdig enn et som later som de ikke finnes.

      ### Slik lager du ditt eget
      Velg et tema du faktisk lurer på noe om. Se etter data med minst ti til femten punkter, en tydelig kilde og en størrelse som *endrer* seg. Skriv spørsmålet før du begynner å regne, og sjekk at det trenger en modell. Sett av like mye tid til vurderingen som til regningen.`,
      { tab: [["Tema", "Hvor du kan lete"], ["Breer, snø, vannføring", "NVE (sildre.nve.no, glacier.nve.no)"], ["Temperatur, nedbør, vind", "Norsk klimaservicesenter (seklima.met.no)"], ["CO₂ og andre klimagasser", "NOAA (gml.noaa.gov)"], ["Fisk og havmiljø", "Havforskningsinstituttet"], ["Folketall, energi, samferdsel", "SSB (statistikkbanken)"], ["Egne målinger", "Nedkjøling, pendel, planter, batteri"]], t: "Åpne kilder til ekte tall. Skriv alltid ned datoen du hentet dem." },
      D`Egne målinger er like gode som nedlastede, og de har én stor fordel: Du vet nøyaktig hvordan tallene ble til, og hvor usikre de er. En kopp te og et termometer kan gi et bedre arbeid enn tusen rader du ikke forstår.

      Bruker du KI til hjelp underveis, må du følge reglene læreren din har satt, og skrive hva du brukte den til. Tallene og kildene må du uansett kontrollere selv. Et språkverktøy kan lage en tabell som ser ekte ut, uten at noen av tallene er målt. Og når du legger fram arbeidet, er det du som må kunne svare på hvorfor du valgte akkurat den modellen.`
    ], oppg: [
      { grad: 1, sp: D`Hvilke av spørsmålene egner seg for et arbeid med modell og derivasjon? a) Hva er høyden til Galdhøpiggen? b) Når avtar temperaturen i en termos raskest? c) Hvor mange elbiler finnes i Norge? d) Når økte antallet elbiler i Norge raskest?`, svar: D`b og d. De handler om hvordan noe endrer seg. a og c har ett tall som svar.` },
      { grad: 3, sp: D`En elev skriver: «Modellen har R² = 0,98 og er derfor svært god.» Skriv om setningen slik at den blir en ordentlig vurdering. Du kan finne på et passende datasett.`, svar: D`Eksempel: «Modellen for temperaturen i teen avviker høyst 1,5 °C fra målingene (R² = 0,98). Avvikene er positive i begynnelsen og negative på slutten, så formen er ikke helt riktig. Den bør ikke brukes etter 60 minutter, der målingene slutter.»` },
      { grad: 4, sp: D`Lag en plan for ditt eget arbeid på høyst ti linjer: spørsmål, kilde, forventet modelltype, hva den deriverte skal brukes til, og hva du tror blir den største svakheten.`, svar: D`Se etter: Er spørsmålet mulig å svare på med tallene? Er modelltypen begrunnet? Brukes den deriverte til å svare på spørsmålet, og ikke bare regnes ut? Er svakheten konkret?` }
    ] },
/* ---------------------------------------------------------------- 7G */
  { navn: "Test deg selv", km: "KM3109 KM3113 KM3114", inn: [
      D`Du får sjelden beskjed om hvilken modell du skal bruke. Da må du selv spørre: Hva vokser, og hva får det til å vokse? Tabellen er en sjekkliste for enhver modell, din egen eller andres.`,
      { tab: [["Spør", "Se etter"], ["Hva bygger den på?", "Hvor mange målinger, fra når, hvem målte"], ["Hvorfor denne typen?", "En forklaring, ikke bare et høyt R²"], ["Passer formen?", "Avvik uten mønster"], ["Hva sier den i ytterkantene?", "Negative lengder, uendelige bestander"], ["Hva brukes den til?", "Mellom målingene eller langt utenfor"], ["Hva er utelatt?", "Alt som kan endre seg senere"]], t: "Seks spørsmål til en modell" },
      D`Skillet mellom å bruke en modell *innenfor* og *utenfor* målingene har egne navn: **interpolasjon** og **ekstrapolasjon**. Mellom to målinger av breen, for eksempel i 1969, er det ganske trygt å bruke en god modell. Breen kan neppe ha gjort store sprell uten at det synes i målingene før og etter. Etter 1988 finnes det ingen slike holdepunkter, og da er det bare antakelsen om at alt fortsetter som før, som bærer svaret.`,
      { f: F.svg(560, 150, (() => { const X = a => 30 + (a - 1890) * 4.1; return `<rect x="${X(1900)}" y="50" width="${X(1988) - X(1900)}" height="44" fill="${FARGE.gronn}" fill-opacity=".25"/><rect x="${X(1988)}" y="50" width="${X(2016) - X(1988)}" height="44" fill="${FARGE.rod}" fill-opacity=".22"/>` + F.linje(20, 94, 548, 94, { b: 2, pil: true }) + [1900, 1988].map(a => F.linje(X(a), 88, X(a), 101, { b: 2.4 }) + F.tx(X(a), 121, String(a), { s: 17 })).join("") + Object.keys(BRE).filter(a => +a <= 1988).map(a => `<circle cx="${n1(X(+a))}" cy="94" r="2.4" fill="${FARGE.bla}"/>`).join("") + F.tx(X(1944), 36, "interpolasjon", { s: 19, f: "gronn" }) + F.tx(X(2003), 36, "ekstrapolasjon", { s: 19, f: "rod" }) + F.tx(X(1944), 78, "mellom målingene", { s: 16.5, v: 600 }) + F.tx(X(2002), 78, "utenfor", { s: 16.5, v: 600 }); })(), { alt: "Tidslinje der området mellom målingene er grønt og området etter er rødt", maks: 600 }), t: "Målingene av Nigardsbreen (blå punkter). Der det ikke finnes noen, må modellen klare seg alene." },
      { eks: D`En kommune har målt vannforbruket i en tørkesommer: 410, 450, 495 og 545 m³ per time i uke 1 til 4. Anlegget klarer 700. Når blir det for lite, og hvor sikkert er svaret?`, navn: "Tørkesommeren", los: [
        D`Forholdene er $\frac{450}{410}\approx 1,098$, $\frac{495}{450}=1,100$ og $\frac{545}{495}\approx 1,101$. Nesten konstante, så vi prøver $V(t)=410\cdot 1,10^{t-1}$.`,
        D`$410\cdot 1,10^{t-1}=700$ gir $t-1=\frac{\ln(700/410)}{\ln(1,10)}\approx 5,6$, så $t\approx 6,6$. I løpet av uke 7.`,
        D`Farten i uke 4: $V'(4)=545\cdot\ln(1,10)\approx 52$ m³ per time per uke.`,
        D`Økningene 40, 45 og 50 passer også med en andregradsmodell. Den gir 600 i uke 5, 660 i uke 6 og 725 i uke 7, altså nesten det samme svaret.`,
        D`Begge modellene antar at tørken varer. Kommer regnet, faller forbruket. Svaret bør derfor være: «*Hvis* tørken varer, når vi grensen i uke 7.»`] },
      D`Siste linje i eksemplet er den viktigste. Ordet *hvis* forandrer et usikkert utsagn om framtida til et sikkert utsagn om en sammenheng. Når to ulike modeller gir nesten samme svar, slik de gjør her, kan vi dessuten stole mer på det. Når de spriker, slik de fire polynomene gjorde, er det et varsel om at tallene alene ikke kan avgjøre saken. Et godt svar på en modelleringsoppgave har derfor tre deler: tallet, enheten og forutsetningen. Mangler den siste, kan leseren tro at modellen vet noe den ikke vet.

      ### Fire ord som avslører deg
      Se etter disse når du leser korrektur på ditt eget arbeid. «Beviser»: Data kan støtte en påstand, men ikke bevise den. «Riktig»: En modell er aldri riktig, den er mer eller mindre brukbar til et bestemt formål. «Vil»: Bytt ut «vil være» med «vil være, hvis …». Og «ca.» uten tall: Skriv hvor stort avviket er. Det tar ett minutt å rette, og det forandrer hele inntrykket av hvor godt du forstår det du har gjort.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`En modell for vekten til en hund er $m(t)=2t+5$ kg de første månedene. Hva er $m'(t)$, og hva betyr det?`, svar: D`$m'(t)=2$. Hunden legger på seg 2 kg per måned.` },
      { grad: 2, sp: UTEN + D`En bestand følger $N(t)=800\cdot 2^{\frac{t}{5}}$, med $t$ i år. Hva er fordoblingstiden? Hvor stor er bestanden etter 15 år? Når var den 200?`, svar: D`5 år. $800\cdot 2^3=6400$. To fordoblinger tidligere: $t=-10$, altså for 10 år siden.` },
      { grad: 3, sp: MED + D`Målingene $(0, 20)$, $(10, 34)$, $(20, 41)$ og $(30, 44)$ viser temperaturen i et badekar som fylles med en svak varmtvannsstråle. Hvilken modelltype foreslår du, og hvorfor er en andregradsmodell uegnet hvis vi vil bruke den til $t=60$?`, svar: D`Økningene er 14, 7 og 3, omtrent halvert hver gang. En modell som flater ut mot et tak, for eksempel $47-27\cdot e^{-kt}$, passer. En parabel får toppunkt og synker etterpå, og ingenting tyder på at vannet blir kaldere mens det varme vannet renner.` },
      { grad: 4, sp: MED + D`Antall sykehusinnlagte i en epidemi er $S(t)=1200t^2e^{-0,4t}$, der $t$ er uker. a) Når er flest innlagt? b) Når øker antallet raskest? c) Hvorfor er svaret på b viktig for sykehuset?`, svar: svar(D`$S'(t)=1200(2t-0,4t^2)e^{-0,4t}=0$ gir $t=5$. $S(5)\approx 4060$.`, D`$S''(t)=0$ gir $0,16t^2-1,6t+2=0$, altså $t\approx 1,46$ og $t\approx 8,54$. Raskest økning ved $t\approx 1,5$.`, D`Da kommer flest nye pasienter per dag i forhold til dem som skrives ut, og sykehuset må øke antall senger raskest.`) },
      { grad: 5, sp: MED + D`Lag to modeller som begge går nøyaktig gjennom $(0, 100)$ og $(1, 110)$, men som gir helt ulike verdier for $x=20$. Hvor mye ulike kan de bli? Hva sier det om hvor mange målinger man trenger?`, svar: D`$100+10x$ gir 300, og $100\cdot 1,1^x$ gir 673. Med $100+10x+c\cdot x(x-1)$ kan vi få hva som helst, for leddet er null i 0 og 1. To punkter kan ikke skille modellene. Flere målinger hjelper, men bare en begrunnelse for typen kan avgjøre hva som skjer utenfor dem.` }
    ] }
  ],
  sam: [
    D`Start med et spørsmål. Rydd, fortell hva du ryddet, og regn ut det spørsmålet trenger.`,
    D`Samvariasjon er ikke årsak. Spør om noe tredje kan forklare begge.`,
    D`Regresjon gjør summen av kvadratene av avvikene minst mulig. Mønster i avvikene betyr feil form.`,
    D`$N_0a^t=N_0e^{kt}$ med $k=\ln(a)$. Fordoblingstiden er $\frac{\ln(2)}{k}$, og $N'=kN$.`,
    D`Den deriverte av modellen er vekstfarten. Ta med tidspunkt, retning, tall og enhet.`,
    D`Interpolasjon er ganske trygt. Ekstrapolasjon krever en grunn, ikke bare en god tilpasning.`,
    D`En modell uten forklaring beskriver fortida. Den spår ikke framtida.`
  ],
  samf: F.svg(560, 178, (() => { const st = [["spørsmål", "bla"], ["data", "turkis"], ["modell", "gronn"], ["derivere", "oransje"], ["tolke", "lilla"]]; return st.map(([t, f], i) => { const x = 8 + i * 111; return `<rect x="${x}" y="34" width="98" height="48" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(x + 49, 64, t, { s: 17.5 }) + (i ? F.linje(x - 13, 58, x - 1, 58, { b: 2.4, pil: true }) : ""); }).join("") + `<path d="M501 82C501 150 278 150 278 90" fill="none" stroke="${FARGE.rod}" stroke-width="2.6" stroke-dasharray="6 5"/><path d="M272 97L278 86L284 97" fill="none" stroke="${FARGE.rod}" stroke-width="2.6"/>` + F.tx(390, 160, "stemmer det ikke? prøv igjen", { s: 17.5, f: "rod" }); })(), { alt: "Fra spørsmål til data, modell, derivasjon og tolkning, med en pil tilbake til modellen", maks: 640 })
}
]];
}
