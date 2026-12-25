/* Lærebok: Matematikk R1, kapittel 12 (parameterframstilling og bevegelse). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
const SVING = [[0, 0], [5.8, 1.5], [10.1, 5.5], [12, 11.2], [10.9, 17], [7.2, 21.6], [1.7, 23.9]];
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 12 */
{ navn: "Parameterframstilling og bevegelse", laer: [
    "Beskrive linjer og kurver med en parameter, og gå tilbake til en vanlig likning",
    "Avgjøre om to som beveger seg, møtes, og finne når de er nærmest hverandre",
    "Finne fart og akselerasjon som vektorer, fra en formel eller fra målepunkter",
    "Forklare hva fartsvektoren og akselerasjonsvektoren forteller om bevegelsen"],
  inn: [
    D`Et kart viser *hvor* stien går. Det sier ingenting om *når* du er hvor, eller om du går fort eller sakte. Grafen til en funksjon har det samme problemet. Den kan heller ikke gå tilbake, krysse seg selv eller lage en sirkel.

    I dette kapitlet lar vi både $x$ og $y$ være funksjoner av tida. Da kan vi beskrive en båt, en ball, en drone eller en stake som følger med isen nedover. Alt du kan om derivasjon, kommer til nytte en gang til, nå i to retninger samtidig.`],
  del: [
/* ---------------------------------------------------------------- 12A */
  { navn: "Kart med klokke", ferd: ["m12-parameterframstilling"], antall: [1, 1, 1, 1, 1], inn: [
      D`En båt på et fjellvann er i punktet $(1, 1)$ når vi starter klokka. Hvert minutt flytter den seg 2 ruter mot øst og 1 rute mot nord. Etter $t$ minutter er den i $(1+2t,\ 1+t)$. Tallet $t$ som styrer det hele, kalles en **parameter**.`,
      { f: rute({ x: [0, 11], y: [0, 7], k: 32, kurve: [{ r: t => [1 + 2 * t, 1 + t], fra: 0, til: 4.8, farge: "bla", tid: [0, 1, 2, 3, 4], td: [8, 18] }], v: [[[1, 1], [3, 2], "", { f: "rod" }]], alt: "En rett bane med tidspunkter" }), t: D`Punktene viser hvor båten er etter 0, 1, 2, 3 og 4 minutter. Den røde pilen er retningsvektoren $[2, 1]$.` },
      { regel: D`Linja gjennom $(x_0, y_0)$ med **retningsvektor** $[a, b]$ har **parameterframstillingen**

        $$\cases{x=x_0+at\\y=y_0+bt}$$

        Vi skriver det også som en posisjonsvektor: $\vec{r}(t)=[x_0+at,\ y_0+bt]$.`, navn: "Parameterframstilling for en linje" },
      D`Framstillingen er bare regelen fra forrige kapittel: Start i origo, gå til et kjent punkt, og fortsett et antall retningsvektorer. Merk at den *samme linja* har uendelig mange parameterframstillinger. Du kan starte i et annet punkt på linja, og du kan velge $[4, 2]$ eller $[-2, -1]$ i stedet for $[2, 1]$. Da kjører båten dobbelt så fort, eller den andre veien, men langs samme linje. En parameterframstilling inneholder altså mer enn en likning. Den er et kart *med klokke*.

      Skal du avgjøre om to framstillinger gir samme linje, trenger du to kontroller. Retningsvektorene må være parallelle, og et punkt fra den ene linja må ligge på den andre. Er bare det første oppfylt, er linjene parallelle, men ulike.`,
      { eks: D`Finn en parameterframstilling for linja gjennom $A=(2, 5)$ og $B=(8, 2)$. Ligger $(12, 0)$ på linja? Skriv også linja på formen $y=ax+b$.`, navn: "Gjennom to punkter", los: [
        D`$\vec{AB}=[6, -3]$. Den er parallell med $[2, -1]$, som er enklere: $x=2+2t$ og $y=5-t$.`,
        D`$(12, 0)$: $2+2t=12$ gir $t=5$, og $5-t=0$ gir også $t=5$. *Samme* $t$ i begge, så punktet ligger på linja.`,
        D`Finn $t$ av den første: $t=\frac{x-2}{2}$. Sett inn i den andre: $y=5-\frac{x-2}{2}=-\frac{1}{2}x+6$.`,
        D`Kontroll: $x=2$ gir 5 og $x=8$ gir 2.`] },
      { feil: D`Linja gjennom $(2, 5)$ og $(8, 2)$ er $x=2+8t$, $y=5+2t$.`, rett: D`Her er *punktet* $B$ brukt som retning. Retningen er $\vec{AB}$, slutt minus start. Prøv $t=1$: Du skal havne i $B$ hvis du bruker $\vec{AB}$ som retningsvektor.` },
      D`### Kurver
      Det er ingen grunn til at $x$ og $y$ må være lineære funksjoner. Ta $\vec{r}(t)=[t+1,\ t^2-2t]$. Fra den første koordinaten er $t=x-1$, og innsatt i den andre får vi $y=(x-1)^2-2(x-1)=x^2-4x+3$. Punktet beveger seg altså langs en parabel. Å fjerne parameteren på denne måten kaster klokka og beholder kartet. Pass på at du ikke kaster for mye: Er $t$ begrenset, for eksempel til $t\geq 0$, er også $x$ begrenset, og da får du bare et stykke av parabelen.

      Noen kurver kan ikke skrives som $y=f(x)$. På en sirkel hører to $y$-verdier til samme $x$, og kurven til høyre krysser seg selv. For parameterframstillinger er det ikke noe problem.`,
      { rad: [
        { f: rute({ x: [-4, 4], y: [-4, 4], k: 30, kurve: [{ r: t => [3 * Math.cos(t), 3 * Math.sin(t)], fra: 0, til: 2 * Math.PI, farge: "bla", tid: [0, 1, 2, 3, 4, 5], tdx: { 0: [7, -8], 1: [8, -6], 2: [-8, -8], 3: [-7, -8], 4: [-8, 16], 5: [8, 16] }, tekst: t => String(t) }], alt: "Sirkel med radius 3" }), t: D`$[3\cos(t),\ 3\sin(t)]$` },
        { f: rute({ x: [-4, 4], y: [-4, 4], k: 30, kurve: [{ r: t => [t * t - 3, t * t * t - 4 * t], fra: -2.4, til: 2.4, farge: "gronn", tid: [-2, -1, 0, 1, 2], tdx: { "-2": [10, 16], "-1": [-8, -8], 0: [-7, -8], 1: [-8, 16], 2: [10, -10] }, tekst: t => t === -2 ? "" : t === 2 ? "−2 og 2" : String(t).replace("-", "−") }], alt: "Kurve som krysser seg selv" }), t: D`$[t^2-3,\ t^3-4t]$` }], t: D`Tallene viser $t$. Den høyre kurven er i $(1, 0)$ både for $t=-2$ og $t=2$.` },
      { eks: D`Vis at $\vec{r}(t)=[3\cos(t),\ 3\sin(t)]$ beskriver en sirkel. Hva endrer seg med $[5+3\cos(2t),\ 1+3\sin(2t)]$?`, navn: "Sirkelen", los: [
        D`$x^2+y^2=9\left(\cos^2(t)+\sin^2(t)\right)$. Parentesen er 1 (enhetsformelen fra 1T), så $x^2+y^2=9$. Alle punktene har avstanden 3 til origo.`,
        D`I den andre er sentrum flyttet til $(5, 1)$, for vi går først dit og så ut på sirkelen.`,
        D`$2t$ i stedet for $t$ gjør at runden går dobbelt så fort. Kurven er like stor.`] },
      D`I GeoGebra skriver du Kurve(3cos(t), 3sin(t), t, 0, 2π). De to siste tallene er start og slutt for parameteren. Lager du en glider a og punktet (3cos(a), 3sin(a)), kan du dra i glideren og se bevegelsen. I Python lager du to lister, en med $x$-verdier og en med $y$-verdier, og tegner dem mot hverandre.`
    ], oppg: [
      { grad: 2, sp: D`Finn en parameterframstilling for linja gjennom $(-1, 4)$ som a) er parallell med $[3, 2]$ b) står vinkelrett på $[3, 2]$`, svar: svar(D`$[-1+3t,\ 4+2t]$`, D`$[-1-2t,\ 4+3t]$, fordi $[-2, 3]\cdot[3, 2]=0$.`) },
      { grad: 3, sp: D`Finn likningen for kurven $\vec{r}(t)=[2t,\ 4-t^2]$ uten parameter. Hvilken del av kurven får du når $0\leq t\leq 2$?`, svar: D`$t=\frac{x}{2}$ gir $y=4-\frac{x^2}{4}$. Fra $(0, 4)$ til $(4, 0)$.` },
      { grad: 4, sp: D`$\vec{r}(t)=[t^2, t^4]$ og $\vec{s}(t)=[t, t^2]$ gir begge $y=x^2$ når parameteren fjernes. Beskriver de samme kurve? Beskriver de samme bevegelse?`, svar: D`Nei til begge. $\vec{r}$ har $x=t^2\geq 0$, så den gir bare høyre halvdel av parabelen. Den kommer inn mot origo når $t<0$ og snur der. $\vec{s}$ går gjennom hele parabelen fra venstre mot høyre. Når parameteren fjernes, må du derfor ta med hvilke $x$ som er mulige.` },
      { grad: 5, sp: D`Kurven $[t^2-3,\ t^3-4t]$ krysser seg selv. Finn punktet ved regning: Anta at $t$ og $s$ gir samme punkt og at $t\neq s$.`, svar: D`$t^2=s^2$ og $t\neq s$ gir $s=-t$. Da er $t^3-4t=-t^3+4t$, altså $2t(t^2-4)=0$. $t=0$ gir $s=t$ og er ikke lov. $t=\pm 2$ gir punktet $(1, 0)$.` }
    ] },
/* ---------------------------------------------------------------- 12B */
  { navn: "Krysser de, eller møtes de?", ferd: ["m12-linjer-mote"], antall: [1, 1, 1, 1, 1], inn: [
      D`To skispor krysser hverandre i skogen. Betyr det at to løpere kolliderer? Bare hvis de er i krysset *samtidig*. Skillet er så viktig at det har sin egen skrivemåte: ulike bokstaver når du leter etter krysset, samme bokstav når du leter etter møtet. Bruker du samme bokstav når du leter etter krysset, finner du bare de kryssene der begge tilfeldigvis er til stede på samme tid, og konkluderer lett med at linjene ikke krysser hverandre i det hele tatt.`,
      { regel: D`**Skjæringspunkt:** Bruk to parametere, $t$ og $s$. Løs $\vec{r}_1(t)=\vec{r}_2(s)$. To likninger, to ukjente.

        **Møte:** Bruk samme $t$. Løs $\vec{r}_1(t)=\vec{r}_2(t)$. To likninger, *én* ukjent. Begge må stemme for samme $t$.`, navn: "Kryss eller møte" },
      { eks: D`To båter på en fjord følger $\vec{a}(t)=[2t,\ 1+t]$ og $\vec{b}(t)=[10-t,\ 1+2t]$. Enheten er hundre meter, og $t$ er minutter. Krysser banene hverandre? Kolliderer båtene? Når er de nærmest hverandre?`, navn: "To båter", los: [
        D`Kryss: $2t=10-s$ og $1+t=1+2s$. Den andre gir $t=2s$. Innsatt: $4s=10-s$, så $s=2$ og $t=4$. Banene krysser i $(8, 5)$.`,
        D`Båt $\vec{a}$ er der etter 4 minutter, båt $\vec{b}$ etter 2. De kolliderer ikke.`,
        D`Vektoren fra $\vec{a}$ til $\vec{b}$ er $\vec{d}(t)=[10-t-2t,\ 1+2t-1-t]=[10-3t,\ t]$.`,
        D`$|\vec{d}|^2=(10-3t)^2+t^2=10t^2-60t+100$. Den deriverte er $20t-60$, som er null for $t=3$ og går fra minus til pluss.`,
        D`Da er $|\vec{d}|=\sqrt{90-180+100}=\sqrt{10}\approx 3,2$, altså omtrent 320 meter.`] },
      { f: rute({ x: [0, 11], y: [0, 9], k: 32, kurve: [{ r: t => [2 * t, 1 + t], fra: 0, til: 5.2, farge: "bla", tid: [0, 1, 2, 3, 4], td: [6, 18], tekst: t => String(t) }, { r: t => [10 - t, 1 + 2 * t], fra: 0, til: 3.8, farge: "gronn", tid: [0, 1, 2, 3], td: [9, -3], tekst: t => String(t) }], v: [[[6, 4], [7, 7], "", { f: "rod", pil: false, stiplet: true }]], alt: "To baner som krysser hverandre, med tidspunkter" }), t: D`Tallene er minutter. Den røde streken er avstanden når den er minst, etter 3 minutter.` },
      D`Vi deriverte $|\vec{d}|^2$ og ikke $|\vec{d}|$. Det er lov, og det sparer deg for et rottegn: Siden avstanden aldri er negativ, er den minst akkurat når kvadratet av den er minst.

      Legg også merke til hva $\vec{d}(t)$ egentlig er. Det er det en passasjer i den første båten ser. For passasjeren står egen båt stille, og den andre glir forbi langs en rett linje. Nærmest er de når synslinja står vinkelrett på denne bevegelsen: $\vec{d}\cdot[-3, 1]=0$. Regn ut, og du får $10t=30$, altså $t=3$ en gang til.`,
      { f: kode(["def ax(t): return 2*t", "def ay(t): return 1 + t", "def bx(t): return 10 - t", "def by(t): return 1 + 2*t", "", "minst = 1000", "for i in range(0, 1001):", "    t = i/100", "    d = ((bx(t) - ax(t))**2 + (by(t) - ay(t))**2)**0.5", "    if d < minst:", "        minst = d", "        tid = t", "", "print(tid, round(minst, 3))"], { ut: ["3.0 3.162"] }), t: D`Programmet prøver hvert hundredels minutt i ti minutter. Bytt ut de fire første linjene, så virker det for alle bevegelser.` },
      D`### Avstanden fra et punkt til en linje
      Skal du finne avstanden fra et punkt som står stille, til en linje, er det samme metode. La $F$ være et punkt på linja med en ukjent $t$, lag vektoren $\vec{PF}$, og krev enten at den står vinkelrett på retningsvektoren, eller at lengden i andre har derivert lik null. Du gjorde begge deler i 11E.

      ### Isen går framover mens breen går bakover
      Når fronten trekker seg tilbake, er det lett å tro at isen trekker seg oppover dalen. Det gjør den aldri. Isen flyter alltid nedover. Fronten flytter seg bakover bare når det smelter mer enn det kommer til. Tenk på en rulletrapp som går ned, mens noen sager av de nederste trinnene.`,
      { eks: D`En stake står i isen 300 meter fra fronten. Isen flyter 40 meter i året mot fronten, og fronten trekker seg 35 meter tilbake i året. (Tallene er oppdiktet, men rimelige for en brearm.) Når smelter staken ut?`, navn: "Staken i isen", los: [
        D`Legg $x$-aksen nedover dalen med $x=0$ der staken står nå. Staken: $x=40t$. Fronten: $x=300-35t$.`,
        D`De møtes når $40t=300-35t$, altså $t=4$.`,
        D`Da har staken flyttet seg 160 meter *ned* dalen, og fronten 140 meter *opp*.`] }
    ], oppg: [
      { grad: 2, sp: D`Finn skjæringspunktet mellom linjene $[1+t,\ 2+3t]$ og $[7-s,\ s]$.`, svar: D`$1+t=7-s$ og $2+3t=s$ gir $1+t=5-3t$, så $t=1$ og $s=5$. Punktet er $(2, 5)$.` },
      { grad: 3, sp: D`Finn avstanden fra $P=(7, 1)$ til linja $[1+t,\ 3+2t]$.`, svar: D`$\vec{PF}=[t-6,\ 2t+2]$. $1(t-6)+2(2t+2)=0$ gir $t=0,4$. $\vec{PF}=[-5,6;\ 2,8]$, lengden er $\sqrt{39,2}\approx 6,26$.` },
      { grad: 4, sp: D`Lag en bevegelse $\vec{b}(t)$ som møter $\vec{a}(t)=[3t,\ 12-2t]$ for $t=2$, starter i $(0, 0)$ og går langs en rett linje med jevn fart. Hvor mange svar finnes det?`, svar: D`$\vec{a}(2)=[6, 8]$, så $\vec{b}(t)=[3t, 4t]$. Med jevn fart fra $(0, 0)$ ved $t=0$ er det bare ett svar.` },
      { grad: 5, sp: D`To båter beveger seg med hver sin konstante fartsvektor. Vis at avstanden mellom dem har nøyaktig ett minimum, eller er konstant. Hva må gjelde for at minimumet er null?`, svar: D`$\vec{d}(t)=\vec{d}_0+t\vec{u}$ der $\vec{u}$ er forskjellen i fart. $|\vec{d}|^2=|\vec{u}|^2t^2+2t\,\vec{d}_0\cdot\vec{u}+|\vec{d}_0|^2$. Er $\vec{u}\neq\vec{0}$, er det en andregradsfunksjon som krummer oppover, med ett bunnpunkt. Ellers er den konstant. Minimumet er null når $\vec{d}_0\parallel\vec{u}$ eller $\vec{d}_0=\vec{0}$. (Det kan ligge i fortiden.)` }
    ] },
/* ---------------------------------------------------------------- 12C */
  { navn: "Fart og akselerasjon", ferd: ["m12-fart-akselerasjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`Hvor fort går noe som beveger seg langs en kurve? Vi gjør som i kapittel 3: ser på en kort tid $h$ og lar den gå mot null. Forskjellen er at forflytningen nå er en *vektor*, $\vec{r}(t+h)-\vec{r}(t)$. Deler vi den på $h$, får vi gjennomsnittsfarten som vektor, og i grensen farten i øyeblikket.

      Tenk på det du ser ut av bilvinduet. Speedometeret viser ett tall, for eksempel 80. Kompasset viser en retning. Fartsvektoren er begge deler i én størrelse, og den er grunnen til at en navigasjonsapp kan gjette hvor du er om ti sekunder, også inne i en tunnel uten signaler: Den går ut fra at vektoren holder seg omtrent som den var, akkurat som i lineær tilnærming.`,
      { f: rute({ x: [0, 10], y: [0, 7], k: 34, akser: false, kurve: [{ r: t => [1 + 1.6 * t, 1 + 2.6 * t - .38 * t * t], fra: 0, til: 5.2, farge: "bla" }], v: [[[2.6, 3.22], [7.4, 5.32], "", { f: "oransje", b: 2.6 }], [[2.6, 3.22], [5, 5.125], "", { f: "gronn", b: 2.6 }], [[2.6, 3.22], [4.6, 5.52], "v", { f: "rod", ved: 1 }]], p: { "r(t)": [2.6, 3.22, -9, -4], "_a": [7.4, 5.32], "_b": [5, 5.125] }, alt: "Sekantvektorer langs en bane og fartsvektoren" }), t: D`Forflytningen (oransje, så grønn) dreier mot tangenten når $h$ blir mindre. Fartsvektoren $\vec{v}$ ligger langs tangenten.` },
      { regel: D`Når $\vec{r}(t)=[x(t),\ y(t)]$:

        - **Fartsvektoren** er $\vec{v}(t)=\vec{r}\,'(t)=[x'(t),\ y'(t)]$
        - **Banefarten** er $|\vec{v}(t)|$
        - **Akselerasjonsvektoren** er $\vec{a}(t)=\vec{v}\,'(t)=[x''(t),\ y''(t)]$`, navn: "Fart og akselerasjon" },
      { eks: D`Bevis at vi kan derivere hver koordinat for seg.`, navn: "Bevis", los: [
        D`$\vec{r}(t+h)-\vec{r}(t)=[x(t+h)-x(t),\ y(t+h)-y(t)]$, for vektorer trekkes fra koordinat for koordinat.`,
        D`Å dele på $h$ er å gange med tallet $\frac{1}{h}$, og det gjør vi også i hver koordinat:

          $\left[\frac{x(t+h)-x(t)}{h},\ \frac{y(t+h)-y(t)}{h}\right]$.`,
        D`Når $h\to 0$, går den første koordinaten mot $x'(t)$ og den andre mot $y'(t)$, etter definisjonen av den deriverte.`] },
      { eks: D`En håndball kastes fra 1,8 meters høyde. Posisjonen i meter etter $t$ sekunder er $\vec{r}(t)=[12t;\ 1,8+9t-4,9t^2]$ når vi ser bort fra luftmotstand. Finn farten i kastøyeblikket, høyeste punkt, og hvor ballen lander.`, navn: "Et kast", los: [
        D`$\vec{v}(t)=[12;\ 9-9,8t]$ og $\vec{a}(t)=[0;\ -9,8]$. Akselerasjonen er tyngdeakselerasjonen, rett ned hele tida.`,
        D`$|\vec{v}(0)|=\sqrt{12^2+9^2}=15$ m/s. Vinkelen er gitt ved $\tan(\alpha)=\frac{9}{12}$, $\alpha\approx 36,9°$.`,
        D`Høyest når den *andre* koordinaten til farten er null: $9-9,8t=0$, $t\approx 0,92$. Høyden er da omtrent 5,9 m. Farten er ikke null, men $[12, 0]$.`,
        D`Bakken: $1,8+9t-4,9t^2=0$ gir $t\approx 2,02$ (den andre løsningen er negativ). Da er $x=12\cdot 2,02\approx 24,2$ m.`,
        D`Farten ved landing er $|[12;\ -10,8]|\approx 16,1$ m/s, litt mer enn i starten, fordi ballen havner lavere enn der den ble sluppet.`] },
      { f: rute({ x: [0, 26], y: [0, 8], enhet: 2, k: 32, xnavn: "x (m)", ynavn: "y (m)", kurve: [{ r: t => [12 * t, 1.8 + 9 * t - 4.9 * t * t], fra: 0, til: 2.019, farge: "bla" }], v: [[[0, 1.8], [4.8, 5.4], "", { f: "rod" }], [[11.02, 5.93], [15.8, 5.93], "v", { f: "rod", ved: 1 }], [[11.02, 5.93], [11.02, 2.01], "a", { f: "gronn", ved: 1 }], [[19.2, 3.66], [23.99, .98], "", { f: "rod" }], [[19.2, 3.66], [19.2, -.26], "", { f: "gronn" }]], alt: "Ballbane med fartsvektorer og akselerasjonsvektorer" }), t: D`Fartsvektoren følger banen. Akselerasjonen er den samme overalt. (Pilene er tegnet i en annen målestokk enn banen.)` },
      D`### Hva akselerasjonen gjør
      I dagligtalen betyr akselerasjon at noe går fortere. I matematikken betyr det at farts*vektoren* endrer seg, og det kan den gjøre på to måter: Lengden kan endre seg, eller retningen. En bil som kjører gjennom en sving med speedometeret låst på 50, akselererer. Bildøra må dytte deg innover for at du skal bli med i svingen, og det kjenner du mot skulderen. Bremsing er også akselerasjon, med en vektor som peker bakover. Ordet «gass» og ordet «akselerasjon» betyr altså ikke det samme.

      Skalarproduktet skiller de to tilfellene.`,
      { eks: D`Bevis at banefarten øker når $\vec{v}\cdot\vec{a}>0$, og at den er konstant når $\vec{v}\cdot\vec{a}=0$ hele tida.`, navn: "Opp eller ned i fart?", los: [
        D`Banefarten øker akkurat når kvadratet av den øker. $|\vec{v}|^2=(x')^2+(y')^2$.`,
        D`Deriver med kjerneregelen: $2x'x''+2y'y''=2(x'x''+y'y'')=2\,\vec{v}\cdot\vec{a}$.`,
        D`Den deriverte har samme fortegn som $\vec{v}\cdot\vec{a}$. Er den null hele tida, er $|\vec{v}|^2$ konstant.`] },
      { feil: D`I det høyeste punktet er $\vec{v}=[0, 0]$, for der stopper ballen.`, rett: D`Ballen slutter bare å *stige*. Den beveger seg fortsatt bortover med 12 m/s. Sett andrekoordinaten lik null, ikke hele vektoren. Bare et kast rett opp har $\vec{v}=\vec{0}$ på toppen.` }
    ], oppg: [
      { grad: 2, sp: D`$\vec{r}(t)=[t^2+1,\ t^3-3t]$. Finn $\vec{v}(2)$, banefarten i $t=2$ og $\vec{a}(2)$. Øker eller minker banefarten da?`, svar: D`$\vec{v}=[2t, 3t^2-3]$: $[4, 9]$, banefart $\sqrt{97}\approx 9,8$. $\vec{a}=[2, 6t]$: $[2, 12]$. $\vec{v}\cdot\vec{a}=116>0$, så den øker.` },
      { grad: 3, sp: D`Når har kurven $[t^2+1,\ t^3-3t]$ vannrett tangent, og når har den loddrett tangent?`, svar: D`Vannrett når $3t^2-3=0$: $t=\pm 1$, punktene $(2, -2)$ og $(2, 2)$. Loddrett når $2t=0$: $t=0$, punktet $(1, 0)$.` },
      { grad: 4, sp: D`En drone har $\vec{a}(t)=[0, 2]$, $\vec{v}(0)=[3, -4]$ og $\vec{r}(0)=[1, 6]$. Finn en $\vec{v}(t)$ og en $\vec{r}(t)$ som passer, ved å gjette og kontrollere med derivasjon. Når er banefarten minst?`, svar: D`$\vec{v}(t)=[3,\ 2t-4]$ og $\vec{r}(t)=[1+3t,\ t^2-4t+6]$. Banefarten er minst når $2t-4=0$: $t=2$, da er den 3.` },
      { grad: 5, sp: D`Et kast går fra $(0, 0)$ med $\vec{v}(0)=[p, q]$, og $\vec{r}(t)=[pt;\ qt-5t^2]$. Vis at det lander i $x=\frac{pq}{5}$. Hvilken retning gir lengst kast når startfarten $\sqrt{p^2+q^2}$ er fast?`, svar: D`$qt-5t^2=0$ gir $t=\frac{q}{5}$ og $x=\frac{pq}{5}$. $(p-q)^2\geq 0$ gir $pq\leq\frac{p^2+q^2}{2}$, med likhet når $p=q$. Altså 45°.` }
    ] },
/* ---------------------------------------------------------------- 12D */
  { navn: "Rundt og rundt", km: "KM3115 KM3119 KM3111", inn: [
      D`En syklist kjører gjennom en rundkjøring med jevn fart. Banen er en sirkel, og posisjonen kan skrives med cosinus og sinus. Vi vet ennå ikke hvordan de deriveres. Det kommer i R2. Likevel kan vi si nesten alt om bevegelsen, for vi har to andre verktøy: et bevis som ikke trenger noen formel, og numerisk derivasjon.`,
      { eks: D`Et punkt beveger seg på en sirkel om origo med radius $R$. Bevis at fartsvektoren alltid står vinkelrett på posisjonsvektoren.`, navn: "Bevis uten formel", los: [
        D`At punktet er på sirkelen, betyr at $x(t)^2+y(t)^2=R^2$ for alle $t$.`,
        D`Deriver begge sider. Kjerneregelen gir $2x\cdot x'+2y\cdot y'=0$, for $R^2$ er en konstant.`,
        D`Del på 2: $xx'+yy'=0$. Det er nettopp $\vec{r}\cdot\vec{v}=0$.`] },
      D`Du har nå bevist noe du har visst siden ungdomsskolen, at tangenten til en sirkel står vinkelrett på radien. Og beviset sier mer: Det gjelder også når farten varierer, for vi har ikke brukt noe om hvor fort punktet går. Regelen gjelder for en syklist som bremser, for en huske og for en slegge rett før kasteren slipper den. Når sleggen slippes, fortsetter den langs fartsvektoren, altså langs tangenten, og ikke rett ut fra sentrum slik mange tror.

      Samme triks én gang til: Er *banefarten* konstant, er $|\vec{v}|^2$ konstant, og da er $\vec{v}\cdot\vec{a}=0$. I en sirkelbevegelse med jevn fart står altså akselerasjonen vinkelrett på farten, som igjen står vinkelrett på radien. Da ligger den langs radien. Hvilken vei? Deriverer vi $\vec{r}\cdot\vec{v}=0$, får vi $|\vec{v}|^2+\vec{r}\cdot\vec{a}=0$. Da er $\vec{r}\cdot\vec{a}$ negativ, så akselerasjonen peker *inn mot sentrum*. Det er ingen kraft som drar syklisten utover. Det er veien som dytter syklisten innover.

      ### Når du bare har målepunkter
      En sykkelcomputer kjenner ingen formler. Den har en liste med posisjoner, en for hvert sekund. Her er en (oppdiktet) tur gjennom en rundkjøring, i meter:`,
      { tab: [["t (s)", "x (m)", "y (m)"], ...SVING.map(([x, y], i) => [String(i), x.toFixed(1).replace(".", ","), y.toFixed(1).replace(".", ",")])], t: "Posisjoner fra en sykkelcomputer" },
      { eks: D`Anslå fartsvektoren og akselerasjonsvektoren for $t=3$.`, navn: "Fra punkter til vektorer", los: [
        D`Symmetrisk differanse i hver koordinat: $\vec{v}(3)\approx\frac{1}{2}\left(\vec{r}(4)-\vec{r}(2)\right)$.

          Det er $\frac{1}{2}[0,8;\ 11,5]=[0,4;\ 5,75]$.`,
        D`Banefarten er $\sqrt{0,4^2+5,75^2}\approx 5,8$ m/s, altså omtrent 21 km/t.`,
        D`Akselerasjonen er endringen i fart. Fra 2 til 3 er snittfarten $[1,9;\ 5,7]$, fra 3 til 4 er den $[-1,1;\ 5,8]$.`,
        D`Differansen er $\vec{a}(3)\approx[-3,0;\ 0,1]$. Lengden er omtrent 3 m/s².`,
        D`Kontroll: $\vec{v}\cdot\vec{a}\approx -1,2+0,6=-0,6$. Vinkelen mellom dem er omtrent 92°, altså nesten rett. Akselerasjonen peker rett mot venstre, og der ligger sentrum.`] },
      { f: rute({ x: [-4, 16], y: [-2, 26], enhet: 2, k: 21, hopp: 2, xnavn: "x", ynavn: "y", kurve: [{ r: t => [12 * Math.sin(t / 2), 12 - 12 * Math.cos(t / 2)], fra: 0, til: 6.28, farge: "graa", stiplet: true }], v: [[[12, 11.2], [12.4, 16.95], "v", { f: "rod", ved: -1 }], [[12, 11.2], [6, 11.4], "a", { f: "gronn", ved: -1 }]], ekstra: (X, Y) => SVING.map(([x, y], i) => `<circle cx="${n1(X(x))}" cy="${n1(Y(y))}" r="4.4" fill="${FARGE.bla}" stroke="#1d1a2f" stroke-width="1.5"/>` + tx(X(x) + (i > 3 ? 9 : i === 3 ? 10 : 8), Y(y) + (i === 3 ? 16 : i > 3 ? -6 : i === 1 ? -10 : i === 0 ? 30 : 16), String(i), { s: 14, f: "bla", a: "start" })).join("") + `<circle cx="${n1(X(0))}" cy="${n1(Y(12))}" r="4" fill="${FARGE.ink}"/>` + tx(X(0) + 8, Y(12) - 7, "sentrum", { s: 14, a: "start" }), alt: "Målepunkter i en rundkjøring med fartsvektor og akselerasjonsvektor" }), t: D`Blå punkter: posisjonen hvert sekund. $\vec{a}$ er tegnet dobbelt så lang. Den peker mot sentrum.` },
      { f: kode(["x = [0, 5.8, 10.1, 12.0, 10.9, 7.2, 1.7]", "y = [0, 1.5, 5.5, 11.2, 17.0, 21.6, 23.9]", "", "for t in range(1, 6):", "    vx = (x[t+1] - x[t-1])/2", "    vy = (y[t+1] - y[t-1])/2", "    ax = x[t+1] - 2*x[t] + x[t-1]", "    ay = y[t+1] - 2*y[t] + y[t-1]", "    fart = (vx**2 + vy**2)**0.5", "    aks = (ax**2 + ay**2)**0.5", "    print(t, round(fart, 1), round(aks, 1))"], { ut: ["1 5.8 2.9", "2 5.8 2.9", "3 5.8 3.0", "4 5.7 2.9", "5 5.8 2.9"] }), t: D`Farten og størrelsen på akselerasjonen for hvert sekund. Begge er nesten konstante.` },
      D`Uttrykket $x_{t+1}-2x_t+x_{t-1}$ er forskjellen mellom to nabodifferanser, altså en numerisk andrederivert når tidssteget er 1 sekund. Er steget $h$, må du dele på $h^2$.

      Se hvor godt anslagene passer med hverandre. Punktene er laget fra en sirkel med radius 12 meter og fart 6 m/s, og så avrundet. Den numeriske farten blir litt for lav hele veien, omtrent 5,8. Det er ingen tilfeldighet: En rett strek mellom to punkter på en sirkel er kortere enn buen. Slik er det med alle sportsklokker. De kutter svingene. Derfor viser klokka litt for kort løype på en sti med mange svinger.`
    ], oppg: [
      { grad: 1, sp: D`Et punkt på en sirkel om origo er i $(3, 4)$ og beveger seg mot klokka med banefart 10. Finn fartsvektoren.`, svar: D`Vinkelrett på $[3, 4]$, mot klokka: $[-4, 3]$, som har lengde 5. $\vec{v}=[-8, 6]$.` },
      { grad: 2, sp: D`Bruk tabellen til å anslå fartsvektoren for $t=1$ og banefarten.`, svar: D`$\frac{1}{2}[10,1;\ 5,5]=[5,05;\ 2,75]$. Banefarten er omtrent 5,8 m/s.` },
      { grad: 4, sp: D`Et punkt beveger seg slik at $\vec{r}\cdot\vec{v}=0$ hele tida. Bevis at det holder seg på en sirkel om origo (eller står stille i origo). Er beviset i teksten altså en ekvivalens?`, svar: D`Den deriverte av $|\vec{r}|^2=x^2+y^2$ er $2\vec{r}\cdot\vec{v}=0$. En funksjon med derivert lik null på et intervall er konstant, så $|\vec{r}|$ er konstant. Ja, begge retninger gjelder.` },
      { grad: 5, sp: D`Vis at $\frac{f(a+h)-2f(a)+f(a-h)}{h^2}$ gir nøyaktig $f''(a)$ for alle andregradsfunksjoner. Hva blir feilen for $f(x)=x^4$?`, svar: D`For $px^2+qx+r$ blir telleren $2ph^2$, og $f''=2p$. For $x^4$: $(a+h)^4+(a-h)^4-2a^4=12a^2h^2+2h^4$. Svaret er $12a^2+2h^2$, og feilen er $2h^2$.` }
    ] },
/* ---------------------------------------------------------------- 12E */
  { navn: "Test deg selv", km: "KM3115 KM3112", inn: [
      D`Nesten alle oppgaver om bevegelse er bygd av de samme spørsmålene. Lær deg hva hvert av dem betyr matematisk, så ser du at en lang oppgave bare er flere korte som er satt sammen.`,
      { tab: [["Spørsmålet", "Betyr"], ["Hvor er den etter 3 sekunder?", D`$\vec{r}(3)$`], ["Når treffer den bakken?", D`$y(t)=0$`], ["Når er den høyest?", D`$y'(t)=0$`], ["Hvor fort går den?", D`$|\vec{v}(t)|$`], ["Når går den mot nordøst?", D`$x'(t)=y'(t)>0$`], ["Når er den nærmest P?", D`$\vec{PR}\cdot\vec{v}=0$`]], t: D`Oversettelser. $R$ er punktet som beveger seg.` },
      { eks: D`Nora sparker en ball mot et gjerde som er 3 meter høyt og står 18 meter unna. Posisjonen i meter etter $t$ sekunder er omtrent $\vec{r}(t)=[15t;\ 8t-5t^2]$. Går ballen over? Hvilken retning har den idet den passerer gjerdet? Hvor lander den?`, navn: "Over gjerdet?", los: [
        D`Ved gjerdet er $15t=18$, så $t=1,2$. Høyden er $8\cdot 1,2-5\cdot 1,44=9,6-7,2=2,4$ meter. Ballen treffer gjerdet.`,
        D`Farten rett før er $\vec{v}(1,2)=[15;\ 8-12]=[15, -4]$. Ballen er på vei ned, $\tan(v)=\frac{4}{15}$, altså 14,9° under vannrett.`,
        D`Hadde gjerdet ikke stått der, ville den landet når $8t-5t^2=0$, altså $t=1,6$ og $x=24$ meter.`,
        D`Hva må Nora endre? Med $\vec{v}(0)=[15, q]$ er høyden ved gjerdet $1,2q-7,2$. Den er over 3 når $q>8,5$. Det er nok med litt mer løft.`] },
      { f: rute({ x: [0, 26], y: [0, 6], enhet: 2, k: 32, xnavn: "x (m)", ynavn: "y (m)", kurve: [{ r: t => [15 * t, 8 * t - 5 * t * t], fra: 0, til: 1.2, farge: "bla" }, { r: t => [15 * t, 8 * t - 5 * t * t], fra: 1.2, til: 1.6, farge: "bla", stiplet: true }, { r: t => [15 * t, 9 * t - 5 * t * t], fra: 0, til: 1.8, farge: "gronn", navn: ["q = 9", 1.05, 18, -14] }], v: [[[18, 0], [18, 3], "", { f: "oransje", pil: false, b: 6 }]], alt: "To ballbaner og et gjerde" }), t: D`Blå: sparket i eksemplet. Grønn: $q=9$, som går over.` },
      D`Legg merke til rekkefølgen i løsningen. Vi brukte først den opplysningen som ga $t$, og alt annet fulgte av det. I bevegelsesoppgaver er $t$ nesten alltid nøkkelen: Finn tidspunktet først, selv om det ikke er tidspunktet oppgaven spør etter. Skriv det ned med enhet, og bruk det videre uten å runde av for tidlig.

      ### Velg modell med omtanke
      Ballen i eksemplet følger en parabel fordi vi har sett bort fra lufta. For en håndball over 25 meter er det en grei tilnærming. For en fjærball er det helt feil. En fjærball som slås ut med 50 m/s, kunne landet over 200 meter unna i modellen. I virkeligheten bremser lufta den så hardt at den faller nesten rett ned lenge før det. Når du bruker en ferdig formel, skal du alltid kunne si hva den ser bort fra, og om det betyr noe her.

      Det samme gjelder en linje med konstant fart. En båt kjører ikke helt rett, og farten er ikke helt jevn. Over tre minutter spiller det liten rolle for svaret. Over tre timer kan den være langt unna der modellen sier. Avvikene vokser med tida, og det gjør de i alle modeller som starter i nåtida og går framover. I siste kapittel skal du se det skje for breen.

      ### En siste kontroll
      Har du regnet ut en fartsvektor, så tegn den på banen. Den skal ligge langs tangenten og peke dit ting er på vei. Har du regnet ut en akselerasjon, skal den peke mot innsiden av svingen, eventuelt på skrå framover eller bakover hvis farten også endrer seg. Stemmer ikke pilene med figuren, er det regningen som må sjekkes, ikke figuren.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Skriv en parameterframstilling for linja $y=3x-2$, og en til for den samme linja.`, svar: D`For eksempel $[t,\ 3t-2]$ og $[1+2t,\ 1+6t]$.` },
      { grad: 2, sp: UTEN + D`$\vec{r}(t)=[t^2-4t,\ 2t]$. Når beveger punktet seg rett oppover? Hvor er det da?`, svar: D`$\vec{v}=[2t-4, 2]$. Rett opp når $t=2$, i $(-4, 4)$.` },
      { grad: 3, sp: UTEN + D`To maur går langs $[t,\ 2t]$ og $[6-t,\ t+2]$ (cm, sekunder). Hvor krysser sporene hverandre? Hvor nær hverandre kommer maurene?`, svar: D`$t=6-s$ og $2t=s+2$ gir $t=\frac{8}{3}$: $\left(\frac{8}{3}, \frac{16}{3}\right)$. $\vec{d}=[6-2t,\ 2-t]$, $|\vec{d}|^2=5t^2-28t+40$, minst for $t=2,8$: $\sqrt{0,8}\approx 0,89$ cm.` },
      { grad: 4, sp: UTEN + D`$\vec{r}(t)=[t^2,\ t^3-3t]$. Vis at kurven går gjennom $(3, 0)$ to ganger, og finn vinkelen mellom de to tangentene der. (Eksakt verdi av cosinus holder.)`, svar: D`$t=\pm\sqrt{3}$. $\vec{v}=[2t, 3t^2-3]$: $[2\sqrt{3}, 6]$ og $[-2\sqrt{3}, 6]$. $\cos(\alpha)=\frac{-12+36}{48}=\frac{1}{2}$, altså 60°.` },
      { grad: 4, sp: MED + D`En drone flyr $\vec{r}(t)=[8t-t^2;\ 6t-0,5t^2]$ meter, $0\leq t\leq 6$. Når er banefarten 5 m/s, og hvor stor er vinkelen mellom farten og akselerasjonen da?`, svar: D`$\vec{v}=[8-2t,\ 6-t]$. $(8-2t)^2+(6-t)^2=25$ gir $5t^2-44t+75=0$, $t\approx 2,31$ (den andre er 6,49 og utenfor). $\vec{v}\approx[3,38;\ 3,69]$, $\vec{a}=[-2, -1]$. $\cos(\alpha)\approx -0,93$, $\alpha\approx 159°$.` },
      { grad: 5, sp: UTEN + D`En stige med lengde 5 meter står mot en vegg. Foten glir utover med jevn fart 1 m/s, $x(t)=t$. Finn posisjonen og fartsvektoren til toppen av stigen. Hva skjer med farten når $t\to 5$, og hva sier det om modellen?`, svar: D`Toppen er i $\left[0,\ \sqrt{25-t^2}\right]$, og $\vec{v}=\left[0,\ \frac{-t}{\sqrt{25-t^2}}\right]$. Farten går mot $-\infty$, og det er umulig. Modellen må svikte før $t=5$: Toppen slipper veggen, eller foten kan ikke gli jevnt.` }
    ] }
  ],
  sam: [
    D`Linje: $\vec{r}(t)=[x_0+at,\ y_0+bt]$, et punkt og en retningsvektor. Samme linje har mange framstillinger.`,
    D`Fjern parameteren: Finn $t$ av den ene likningen, og sett inn i den andre.`,
    D`Kryss: ulike parametere. Møte: samme $t$.`,
    D`Nærmest: Minste verdi av $|\vec{d}(t)|^2$, eller $\vec{d}$ vinkelrett på den relative farten.`,
    D`$\vec{v}=\vec{r}\,'$ ligger langs tangenten, banefarten er $|\vec{v}|$, og $\vec{a}=\vec{v}\,'$.`,
    D`Banefarten øker når $\vec{v}\cdot\vec{a}>0$. I en sirkel med jevn fart peker $\vec{a}$ mot sentrum.`
  ],
  samf: rute({ x: [0, 14], y: [0, 6], k: 38, akser: false, kurve: [{ r: t => [.6 + 2.2 * t, .6 + 3.1 * t - .55 * t * t], fra: 0, til: 5.6, farge: "bla", tid: [1, 3, 5], td: [2, 22], tdx: { 3: [-10, 20] } }], v: [[[2.8, 3.15], [5, 5.15], "v", { f: "rod", ved: 1 }], [[7.2, 4.95], [9.4, 4.75], "v", { f: "rod", ved: 1, midt: .8 }], [[7.2, 4.95], [7.2, 3], "a", { f: "gronn", ved: 1 }], [[11.6, 2.35], [13.8, .15], "v", { f: "rod", ved: 1 }]], alt: "Bane med tidspunkter, fartsvektorer langs tangenten og en akselerasjonsvektor", maks: 640 })
}
]];
}
