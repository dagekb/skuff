/* Lærebok: Matematikk R1, kapittel 9 (logistisk vekst og numeriske metoder). Se matte-r1.js for hodet og figurhjelperne.
   Solsikkene: H. S. Reed og R. H. Holland, PNAS 5 (1919), side 140. Målingene av breen: NVE. Alle modellene er tilpasset og regnet over med skript. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
const log = (B, a, k) => t => B / (1 + a * Math.exp(-k * t)), dlog = (B, a, k) => t => { const u = a * Math.exp(-k * t); return B * k * u / (1 + u) ** 2; };
const LB = log(2967, 129.7, .0861), dLB = dlog(2967, 129.7, .0861), SOL = [[7, 17.93], [14, 36.36], [21, 67.76], [28, 98.10], [35, 131], [42, 169.5], [49, 205.5], [56, 228.3], [63, 247.1], [70, 250.5], [77, 253.8], [84, 254.5]], LS = log(261, 20.2, .0877);
// målt vekstfart (meter per år) mellom årstallene, som søyler
const PER = [[1900, 1910, 9.8], [1910, 1920, 17.4], [1920, 1930, 1.7], [1930, 1940, 22], [1940, 1950, 58.3], [1950, 1960, 61.3], [1960, 1972, 64.5], [1972, 1988, 10.75]];
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 9 */
{ navn: "Logistisk vekst og numeriske metoder", laer: [
    "Lage, derivere og tolke logistiske modeller",
    "Forklare hvorfor veksten er størst ved halvparten av taket",
    "Finne den deriverte numerisk, fra en formel eller fra målinger",
    "Velge steglengde, og vite når en datamaskin tar feil"],
  inn: [
    D`Den eksponentielle modellen av breen sprakk fordi ingenting vokser uten grense. En gjærdeig i en bolle, en øy full av kaniner, en by der alle til slutt har hørt ryktet: Før eller siden er det ikke plass til mer. Vi trenger en modell som vet det.

    I dette kapitlet får du den. Den er laget for vekst som starter som eksponentiell og ender mot et tak, og den passer forbløffende godt på solsikker, epidemier og nye teknologier. Vi bruker den på Nigardsbreen også. Og så åpner vi den første konvolutten.`],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Vekst som bremser", ferd: ["m12-logistisk"], antall: [1, 1, 1, 1, 1], inn: [
      D`I 1919 publiserte H. S. Reed og R. H. Holland et datasett som fortsatt brukes i lærebøker. De hadde målt høyden på solsikker en gang i uka i tolv uker. Tallene er gjennomsnitt i centimeter.`,
      { f: graf({ x: [0, 90], y: [0, 300], steg: 10, stegY: 50, h: 280, xnavn: "t (dager)", ynavn: "h (cm)", f: [{ f: LS, fra: 0, til: 88, farge: "gronn" }], punkt: SOL.map(([x, y]) => ({ x, y, farge: "gul" })), linje: [{ x1: 0, y1: 261, x2: 88, y2: 261, farge: "graa", stiplet: true }, { x1: 0, y1: 130.5, x2: 34.3, y2: 130.5, farge: "rod", stiplet: true }, { x1: 34.3, y1: 0, x2: 34.3, y2: 130.5, farge: "rod", stiplet: true }] }, M => tx(M.X(14), M.Y(261) - 8, "taket B", { s: 15.5 }) + tx(M.X(15), M.Y(130.5) - 8, "halve taket", { s: 15.5, f: "rod" })), t: D`Høyden på solsikker, målt hver uke. Kurven er en logistisk modell. Kilde: Reed og Holland, PNAS, 1919.` },
      D`Først vokser plantene stadig fortere, for større blader fanger mer lys. Midt på sommeren går det fortest. Så bremser det, og etter ti uker er de ferdig utvokst. Formen kalles en S-kurve, og du finner den igjen mange steder: i antallet som har hørt et rykte, i andelen som har skaffet seg mobiltelefon, i en bakteriekultur som bruker opp maten sin. Alltid er det slik at noe *sprer seg* eller *bygger på seg selv*, og at noe annet setter en grense.`,
      { regel: D`En **logistisk modell** har formen

        $$N(t)=\frac{B}{1+a\cdot e^{-kt}}$$

        der $B$, $a$ og $k$ er positive. $B$ er **bæreevnen** eller taket: $N(t)\to B$ når $t\to\infty$. Startverdien er $N(0)=\frac{B}{1+a}$.`, navn: "Logistisk modell" },
      D`Hvorfor blir det et tak? $e^{-kt}$ går mot null når $t$ vokser, og da går nevneren mot 1. Hvorfor ligner starten på eksponentiell vekst? Når $t$ er liten og $a$ stor, er ettallet i nevneren ubetydelig, og $N(t)\approx\frac{B}{a}\cdot e^{kt}$.

      ### To krefter mot hverandre
      Skriver vi opp vekstfarten, ser vi hva modellen egentlig påstår.`,
      { regel: D`For en logistisk modell er

        $$N'(t)=k\cdot N\cdot\left(1-\frac{N}{B}\right)$$

        Vekstfarten er størst når $N=\frac{B}{2}$, for $t=\frac{\ln(a)}{k}$. Da er den $\frac{k\cdot B}{4}$.`, navn: "Vekstfarten" },
      { eks: D`Bevis påstandene i regelen.`, navn: "Bevis", los: [
        D`Skriv $u=e^{-kt}$, så $N=B(1+au)^{-1}$. Kjerneregelen gir $N'=-B(1+au)^{-2}\cdot(-kau)=\frac{Bkau}{(1+au)^2}$.`,
        D`Samtidig er $1-\frac{N}{B}=1-\frac{1}{1+au}=\frac{au}{1+au}$.`,
        D`Altså er $kN\left(1-\frac{N}{B}\right)=k\cdot\frac{B}{1+au}\cdot\frac{au}{1+au}$, som er det samme som $N'$.`,
        D`Deriver $N'=kN-\frac{k}{B}N^2$ en gang til: $N''=kN'-\frac{2k}{B}NN'=kN'\left(1-\frac{2N}{B}\right)$.`,
        D`$N'$ er alltid positiv. $N''$ skifter derfor fra pluss til minus akkurat når $N=\frac{B}{2}$. Da er $1+ae^{-kt}=2$, så $e^{-kt}=\frac{1}{a}$ og $t=\frac{\ln(a)}{k}$. Vekstfarten er $k\cdot\frac{B}{2}\cdot\frac{1}{2}=\frac{kB}{4}$.`] },
      D`Faktoren $kN$ er den eksponentielle delen: Jo flere, desto fortere. Faktoren $1-\frac{N}{B}$ er bremsen. Den er nesten 1 i starten, en halv midtveis og nesten null ved taket. Den sier hvor stor del av plassen som er *ledig*. Et rykte trenger både noen som forteller og noen som ikke har hørt det. Er halvparten i hver gruppe, går det fortest. Setningen «mer gir mer» fra kapittel 5 har altså fått et tillegg: Mer gir mer, så lenge det er plass.

      Legg merke til at du kan regne ut vekstfarten uten å kjenne tida. Vet du hvor stor bestanden er akkurat nå, og kjenner du $k$ og $B$, holder det. Det er slik en fiskeforsker tenker: Hun vet ikke når bestanden «startet», og det spiller heller ingen rolle.`,
      { eks: D`RegLogist på solsikkene gir $h(t)=\frac{261}{1+20,2e^{-0,0877t}}$. Når vokste de raskest, og hvor fort? Når var de 2 meter?`, navn: "Solsikkene", los: [
        D`$t=\frac{\ln(20,2)}{0,0877}\approx 34,3$ dager. Høyden er da halve taket, 130,5 cm.`,
        D`Vekstfarten er $\frac{0,0877\cdot 261}{4}\approx 5,7$ cm per dag.`,
        D`Kontroll: Fra dag 28 til dag 42 vokste de $\frac{169,5-98,1}{14}=5,1$ cm per dag i gjennomsnitt. Rimelig.`,
        D`$\frac{261}{1+20,2e^{-0,0877t}}=200$ gir $e^{-0,0877t}=\frac{0,305}{20,2}$, så $t=\frac{-\ln(0,0151)}{0,0877}\approx 47,8$ dager.`] },
      { feil: D`$B=261$, så plantene var 261 cm ved start. Vekstfarten er størst i begynnelsen, for da er det mest plass.`, rett: D`$B$ er *taket*. Startverdien er $\frac{261}{21,2}\approx 12$ cm. I begynnelsen er det mye plass, men lite som vokser. Vekstfarten er størst midt imellom, ved halve taket.` }
    ], oppg: [
      { grad: 2, sp: D`Et rykte sprer seg på en skole etter modellen $N(t)=\frac{800}{1+399e^{-1,2t}}$, der $t$ er dager. Hvor mange visste det ved start? Når har halvparten hørt det? Hvor mange nye hører det per dag da?`, svar: D`$N(0)=\frac{800}{400}=2$. $t=\frac{\ln(399)}{1,2}\approx 5,0$ dager. $\frac{1,2\cdot 800}{4}=240$ elever per dag.` },
      { grad: 3, sp: D`Løs likningen $\frac{B}{1+ae^{-kt}}=\frac{9B}{10}$ for $t$, og også for $\frac{B}{10}$. Vis at tida fra 10 % til 90 % av taket alltid er $\frac{2\ln(9)}{k}\approx\frac{4,4}{k}$.`, svar: D`90 %: $ae^{-kt}=\frac{1}{9}$, $t=\frac{\ln(9a)}{k}$. 10 %: $ae^{-kt}=9$, $t=\frac{\ln(a/9)}{k}$. Differansen er $\frac{\ln(9a)-\ln(a/9)}{k}=\frac{\ln(81)}{k}=\frac{2\ln(9)}{k}$.` },
      { grad: 4, sp: D`Etter fire uker med en ny sykdom har antallet smittede vært 100, 200, 400 og 790. En sier «eksponentielt», en annen «logistisk». Hva kan de bli enige om, og hva må de måle for å avgjøre det?`, svar: D`Begge modellene er nesten like i starten, så tallene kan ikke skille dem. 790 i stedet for 800 kan være tilfeldig. De må følge *veksten i prosent*: Er den fast, er det eksponentielt. Synker den jevnt etter hvert som flere er smittet, er det logistisk. Først nær halve taket blir forskjellen tydelig.` },
      { grad: 5, sp: D`Vis at grafen til en logistisk modell er symmetrisk om vendepunktet. Tips: La $T=\frac{\ln(a)}{k}$, og vis at $N(T+s)+N(T-s)=B$ for alle $s$.`, svar: D`$ae^{-k(T+s)}=a\cdot\frac{1}{a}\cdot e^{-ks}=e^{-ks}$. $N(T+s)=\frac{B}{1+e^{-ks}}$ og $N(T-s)=\frac{B}{1+e^{ks}}$. Utvid den siste med $e^{-ks}$: $\frac{Be^{-ks}}{e^{-ks}+1}$. Summen er $\frac{B(1+e^{-ks})}{1+e^{-ks}}=B$.` }
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Den første konvolutten", km: "KM3109 KM3114", inn: [
      D`Vi står fortsatt i 1988. Siden midten av 1970-tallet har fronten av Nigardsbreen nesten stått stille. Serien ligner en S-kurve, og denne gangen har vi også en *grunn* til å vente et tak. Når fronten trekker seg tilbake, mister breen den laveste og varmeste delen sin. Dermed smelter det mindre. Til slutt er breen så kort at smeltingen er like stor som snøfallet, og da stopper tilbaketrekningen. En logistisk modell er altså ikke bare en kurve som passer. Den har en forklaring.`,
      { eks: D`RegLogist på målingene 1900–1988 gir $R(t)=\frac{2967}{1+129,7e^{-0,0861t}}$. Når var tilbaketrekningen raskest, og hva sier modellen om framtida?`, navn: "Breen med tak", los: [
        D`Raskest for $t=\frac{\ln(129,7)}{0,0861}\approx 56,5$, altså i 1956. Farten er $\frac{0,0861\cdot 2967}{4}\approx 64$ meter i året. Målingene fra 1950 til 1960 gir 61.`,
        D`Taket er 2967 m. I 1988 gir modellen $R(88)\approx 2782$ m, mot målt 2651.`,
        D`Farten i 1988 er $k\cdot R\left(1-\frac{R}{B}\right)$. Med $R=2782$ er parentesen 0,0623, og farten blir omtrent 15 m i året. Den synker.`,
        D`I år 2000 er $R(100)\approx 2898$ m. Fronten skal altså krype omtrent 250 meter lenger inn enn målingen i 1988, og så legge seg til ro.`] },
      { rad: [
        { f: serie({ b: 280, h: 260, steg: 30, f: [{ f: a => LB(a - 1900), fra: 1900, til: 1990, farge: "rod" }], strl: 2.4 }), t: "Målinger og logistisk modell" },
        { f: graf({ x: [1900, 1999], y: [0, 80], steg: 30, stegY: 20, b: 280, h: 260, xnavn: "år", ynavn: "m per år", f: [] }, M => PER.map(([a, b, v]) => `<rect x="${n1(M.X(a))}" y="${n1(M.Y(v))}" width="${n1(M.X(b) - M.X(a))}" height="${n1(M.Y(0) - M.Y(v))}" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.bla}" stroke-width="1.4"/>`).join("") + `<path d="${Array.from({ length: 91 }, (q, i) => (i ? "L" : "M") + n1(M.X(1900 + i)) + " " + n1(M.Y(dLB(i)))).join("")}" fill="none" stroke="${FARGE.rod}" stroke-width="3"/>`), t: D`Målt vekstfart (søyler) og $R'(t)$` }], t: "Modellen treffer størrelsen godt og farten brukbart. Kilde til målingene: NVE." },
      D`Dette er den beste modellen vi har hatt. Den har tre konstanter, en forklaring, og den deriverte ligger nær målt vekstfart fra 1930 til 1972. Etterpå er den for høy, men den er på vei ned. Hvis du skulle satset penger på framtida i 1988, ville du satset på denne.

      Ett varsel fantes riktignok i avvikene. Fra 1975 til 1988 går de jevnt nedover, fra godt over null til 130 meter under. Modellen ville videre, men breen ville ikke.

      ### Vi åpner konvolutten
      Her er målingene fra 1989 til 2003.`,
      { f: serie({ til: 2003, x: [1900, 2010], y: [0, 3500], h: 300, f: [{ f: a => LB(a - 1900), fra: 1900, til: 1988, farge: "graa" }, { f: a => LB(a - 1900), fra: 1988, til: 2004, farge: "graa", stiplet: true }] }, M => Object.keys(BRE).filter(a => +a > 1988 && +a <= 2003).map(a => `<circle cx="${n1(M.X(+a))}" cy="${n1(M.Y(BRE[a]))}" r="4.2" fill="${FARGE.rod}" stroke="var(--kort)" stroke-width=".8"/>`).join("") + tx(M.X(1994), M.Y(3080), "modellen", { s: 15.5, f: "graa" }) + tx(M.X(1996), M.Y(2080), "målt", { s: 16.5, f: "rod" })), t: "Røde punkter: målingene 1989–2003. Kilde: NVE." },
      D`Breen snudde. Den stoppet ikke ved et tak. Den gikk *fram*, nesten hvert år, 278 meter på femten år. I 2003 lå fronten der den hadde ligget en gang rundt 1970.`,
      { tab: [["Modell", "År 2000", "Bom"], ["Grad 1", "3160 m", "768 m"], ["Grad 2", "3974 m", "1582 m"], ["Grad 3", "3060 m", "668 m"], ["Grad 4", "1020 m", "1372 m"], ["Logistisk", "2898 m", "506 m"], ["Målt", "2392 m", ""]], t: "Spådommene fra 1988 mot målingen i 2000" },
      D`Den logistiske modellen bommet minst, men ingen av dem traff. Og den hadde til og med feil *retning*: $R'(t)$ er positiv for alle $t$ i en logistisk modell, så den kan rett og slett ikke beskrive en bre som går fram. Den eneste som hadde riktig retning, var fjerdegradsmodellen, som vi lo av i kapittel 7. Den hadde rett av feil grunn og overdrev framgangen seks ganger. Å ha rett er altså ikke nok til å ha en god modell.

      ### Hva gikk galt denne gangen?
      Ikke tilpasningen, og ikke formen. Den gale antakelsen lå gjemt i bokstaven $B$. Vi antok at taket var *fast*. Men taket er bestemt av balansen mellom snø og smelting, og den er bestemt av været. Fra 1989 kom det en rekke snørike vintre på Vestlandet. NVE sine målinger viser et gjennomsnittlig overskudd på 0,57 m vann i året fra 1989 til 2000. Breen fikk mer mat, og den vokste.

      Modellen hadde en skjult *hvis*-del: Hvis klimaet fortsetter som i perioden målingene kommer fra, går fronten mot 2967 meter. Den setningen kan godt ha vært riktig. Det var været som ikke holdt seg til den.`,
      { tenk: D`Hent lappen du skrev i kapittel 7. Hva trodde du, og hva var begrunnelsen din? Var det begrunnelsen eller tallet som var feil? Skriv en ny lapp: Hva skjer med fronten *etter* 2003, og hva bygger du det på?`, svar: D`Det finnes ingen fasit her. Se etter om begrunnelsen din handlet om årsaker (snø, temperatur, terreng) eller bare om formen på kurven. Den andre konvolutten åpnes i siste kapittel.` }
    ], oppg: [
      { grad: 2, sp: D`Regn ut gjennomsnittlig vekstfart for $R$ mellom 1988 (2651 m) og 2003 (2373 m). Hva betyr fortegnet?`, svar: D`$\frac{2373-2651}{15}\approx -18,5$ m per år. Tilbaketrekningen minker, altså går breen fram 18,5 meter i året.` },
      { grad: 3, sp: D`Bruk formelen $R'=kR\left(1-\frac{R}{B}\right)$ til å regne ut hvor fort modellen trodde at breen trakk seg tilbake i år 2000. Sammenlign med målingene 1999: 2417 m og 2001: 2396 m.`, svar: D`$R(100)\approx 2898$, og $1-\frac{2898}{2967}\approx 0,0233$. $0,0861\cdot 2898\cdot 0,0233\approx 5,8$ m per år. Målt: $\frac{2396-2417}{2}\approx -10,5$ m per år.` },
      { grad: 4, sp: D`En avis skrev i 1995 (oppdiktet sitat): «Breen vokser. Klimaendringene er avlyst.» Bruk det du har lært om årsak, periode og antakelser til å skrive et svar på tre til fem setninger.`, svar: D`Se etter: Én bre i noen få år sier noe om været der, ikke om hele kloden. Fram- og tilbakegang avhenger av både snø og temperatur. En kort periode kan gå mot en lang tendens. Avisen trekker en årsaksslutning som tallene ikke gir grunnlag for.` },
      { grad: 5, sp: D`Foreslå hvordan du kunne laget en modell der taket $B$ ikke er fast, men avhenger av klimaet. Hvilke data ville du trenge? Hva måtte du vite om framtida for å bruke modellen?`, svar: D`$B$ kunne vært en funksjon av gjennomsnittlig massebalanse eller av temperatur og snøfall. Man trenger målinger av klimaet sammen med fronten over lang tid. For å bruke modellen framover må man *anta* et klima, så modellen gir et svar for hvert klima man setter inn.` }
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Den deriverte med små steg", ferd: ["m12-numerisk-derivasjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`I kapittel 3 definerte vi den deriverte som en grenseverdi. En datamaskin kan ikke la $h$ gå *mot* null, men den kan bruke et lite tall. Det er nok til å finne vekstfarten for en funksjon vi ikke klarer å derivere, eller for målinger der det ikke finnes noen formel. Nesten alt som regnes ut om vær, strømninger og styrken til bruer, bygger på denne ideen: Bytt ut grenseverdien med et lite steg, og la maskinen gjøre det mange ganger.`,
      { regel: D`Med en liten $h$ er

        $$f'(a)\approx\frac{f(a+h)-f(a)}{h}\qquad\text{(framoverdifferanse)}$$

        $$f'(a)\approx\frac{f(a+h)-f(a-h)}{2h}\qquad\text{(symmetrisk differanse)}$$

        Den symmetriske er nesten alltid mye bedre.`, navn: "Numerisk derivasjon" },
      { f: sekanter({ x: [0, 3.2], y: [-.5, 5], steg: 1, stegY: 1, h: 290, f: x => .5 * x * x * x - x * x + x + .6, a: 1.5, hh: [], stig: 1.5 * 2.25 - 3 + 1, kurve: { navnX: 2.35, ved: 1 }, ekstra: M => { const f = x => .5 * x * x * x - x * x + x + .6, L = (p, q, c, x0) => { const k = (f(q) - f(p)) / (q - p), g = x => f(p) + k * (x - p); return `<path d="M${n1(M.X(x0))} ${n1(M.Y(g(x0)))}L${n1(M.X(2.65))} ${n1(M.Y(g(2.65)))}" stroke="${FARGE[c]}" stroke-width="2.6" stroke-dasharray="7 5" fill="none"/>` + [p, q].map(v => `<circle cx="${n1(M.X(v))}" cy="${n1(M.Y(f(v)))}" r="4.6" fill="${FARGE[c]}"/>`).join(""); }; return L(1.5, 2.3, "oransje", .8) + L(.7, 2.3, "gronn", .3); } }), t: D`Rød: tangenten. Oransje: framoverdifferansen. Grønn: den symmetriske, som er mest parallell med tangenten.` },
      D`Hvorfor er den symmetriske bedre? Bruk $f(x)=x^3$ og regn ut begge brøkene for hånd.`,
      { eks: D`Finn feilen i de to metodene for $f(x)=x^3$.`, navn: "Hvor stor er feilen?", los: [
        D`Framover: $\frac{(a+h)^3-a^3}{h}=\frac{3a^2h+3ah^2+h^3}{h}=3a^2+3ah+h^2$. Feilen er $3ah+h^2$.`,
        D`Symmetrisk: $(a+h)^3-(a-h)^3=6a^2h+2h^3$, for leddene med $h^2$ opphever hverandre. Delt på $2h$ blir det $3a^2+h^2$. Feilen er bare $h^2$.`,
        D`Med $a=1$ og $h=0,01$ er feilene $0,0301$ og $0,0001$. Den symmetriske er 300 ganger bedre.`,
        D`Gjør vi $h$ ti ganger mindre, blir den første feilen omtrent ti ganger mindre, den andre *hundre* ganger mindre.`] },
      D`Da er det fristende å velge $h$ så liten som mulig. Men en datamaskin regner med omtrent 16 sifre, og når $h$ blir bitte liten, er $f(a+h)$ og $f(a)$ like i nesten alle sifrene. Differansen består da mest av avrundingsfeil, og den deler vi på et bitte lite tall. Se hva som skjer når $h$ går fra en tidel til $10^{-17}$:`,
      { f: kode(["def f(x):", "    return x**3", "", "a = 1", "for n in [1, 3, 5, 8, 11, 14, 17]:", "    h = 10**(-n)", "    d = (f(a + h) - f(a - h))/(2*h)", "    print(n, d)"], { ut: ["1 3.0100000000000016", "3 3.0000009999998634", "5 3.000000000097369", "8 2.9999999928698173", "11 3.000000248221113", "14 2.9976021664879227", "17 0.0"] }), t: D`Den deriverte av $x^3$ i $x=1$ skal være 3. Best svar får vi rundt $h=10^{-5}$. Deretter blir det verre igjen.` },
      { feil: D`(f(a + h) - f(a - h))/2*h`, rett: D`Python regner fra venstre: Først deles det på 2, så *ganges* det med $h$. Skriv parentes rundt hele nevneren: /(2*h). Sjekk alltid en ny funksjon på noe du kan svaret på, for eksempel $x^2$ i $x=3$.` },
      D`### Når du bare har målinger
      I en tabell kan du ikke velge $h$ fritt. Du må bruke avstanden mellom målingene, eller et helt antall av dem. Da gjelder et nytt valg: Korte steg fanger raske endringer, men også all støy. Lange steg gir et roligere tall, men visker ut detaljene. Støy er alt som gjør at to målinger er ulike uten at det du undersøker, har endret seg: en unøyaktig avlesning, en stein i veien for målebåndet, et uvanlig varmt døgn rett før målingen.`,
      { eks: D`Bruk målingene av breen til å anslå $R'$ i 1948 med $h=1$ og $h=5$ år. $R$ var 607 i 1943, 808 i 1947, 1045 i 1949 og 1302 i 1953.`, navn: "Fra tabellen", los: [
        D`$h=1$: $\frac{1045-808}{2}=118,5$ meter per år.`,
        D`$h=5$: $\frac{1302-607}{10}=69,5$ meter per år.`,
        D`Den logistiske modellen gir $R'(48)\approx 56$.`,
        D`Ingen av tallene er feil. Rundt 1948 gikk det uvanlig fort, og $h=1$ fanger det. $h=5$ viser farten i tiåret. Velg etter hva du spør om, og skriv alltid hvilken $h$ du brukte.`] },
      { visste: D`Speedometeret i en bil er en numerisk derivasjon. Det teller hvor mange ganger hjulet dreier i løpet av et kort tidsrom og deler på tida. GPS-klokka di gjør det samme med posisjoner, og derfor hopper farten når signalet er dårlig.` }
    ], oppg: [
      { grad: 2, sp: D`Bruk symmetrisk differanse med $h=0,1$ til å anslå $f'(2)$ for $f(x)=\frac{1}{x}$. Hva er det eksakte svaret?`, svar: D`$\frac{\frac{1}{2,1}-\frac{1}{1,9}}{0,2}\approx -0,2506$. Eksakt: $-\frac{1}{4}$.` },
      { grad: 3, sp: D`Vis at symmetrisk differanse gir *nøyaktig* riktig svar for alle andregradsfunksjoner, uansett $h$.`, svar: D`For $f(x)=px^2+qx+r$ er $f(a+h)-f(a-h)=p\cdot 4ah+q\cdot 2h$. Delt på $2h$: $2pa+q=f'(a)$.` },
      { grad: 4, sp: D`Symmetrisk differanse på $f(x)=|x|$ i $x=0$ gir 0, uansett $h$. Hva gir framoverdifferansen? Forklar hvorfor en datamaskin kan gi et svar som ikke finnes, og foreslå en test som ville avslørt det.`, svar: D`Framoverdifferansen gir 1. Datamaskinen sjekker ikke om grenseverdien finnes, den bare regner ut en brøk. Test: Regn ut framover med $h$ og med $-h$. Er de ulike ($1$ og $-1$) også når $h$ er liten, finnes ikke den deriverte.` },
      { grad: 5, sp: D`**Newtons metode** finner nullpunkter med tangenter: Start med en gjetning $x_0$, og gå dit tangenten krysser $x$-aksen. Vis at det gir $x_1=x_0-\frac{f(x_0)}{f'(x_0)}$. Bruk metoden to ganger på $f(x)=x^2-2$ med $x_0=1,5$. Når kan metoden svikte?`, svar: D`Tangenten $y=f(x_0)+f'(x_0)(x-x_0)$ er null for $x=x_0-\frac{f(x_0)}{f'(x_0)}$. $x_1=1,5-\frac{0,25}{3}\approx 1,41667$ og $x_2\approx 1,414216$. ($\sqrt{2}\approx 1,414214$.) Den svikter når $f'(x_0)$ er null eller nesten null.` }
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Test deg selv", km: "KM3109 KM3110 KM3114 KM3119", inn: [
      D`Du har nå fem måter å finne en vekstfart på. De svarer på litt ulike spørsmål, og et godt tegn på at du behersker dem, er at du kan velge *før* du begynner å regne.`,
      { tab: [["Du har", "Bruk"], ["En formel", "Derivasjonsreglene"], ["En formel du ikke klarer å derivere", "Symmetrisk differanse med liten h"], ["En tabell", "Symmetrisk differanse med avstanden i tabellen"], ["En graf", "Tegn tangenten og les av to punkter"], ["En tabell og en god forklaring", "Lag en modell og deriver den"]], t: "Fem veier til vekstfarten" },
      D`Ingen av dem fritar deg fra å tenke. En formel som er derivert riktig, kan gi feil svar om modellen er gal. En tabell uten feil kan gi et villedende svar om $h$ er valgt dårlig. Den beste kontrollen er å bruke *to* metoder og sammenligne. Er svarene omtrent like, kan du stole på dem. Er de svært ulike, har du funnet noe interessant, enten en regnefeil eller en egenskap ved det du undersøker.`,
      { eks: D`Andelen husstander i et boligfelt som har solceller, følger $P(t)=\frac{60}{1+29e^{-0,5t}}$ prosent, der $t$ er år etter 2024. En installatør vil vite når det blir mest å gjøre, og hvor mange av de 900 husstandene som bestiller det året.`, navn: "Når blir det travelt?", los: [
        D`«Mest å gjøre» betyr størst vekstfart, ikke størst andel. Den er størst ved halve taket, 30 %.`,
        D`$t=\frac{\ln(29)}{0,5}\approx 6,7$, altså i 2030 eller 2031.`,
        D`$P'=\frac{0,5\cdot 60}{4}=7,5$ prosentpoeng per år. 7,5 % av 900 er omtrent 68 husstander i året.`,
        D`Kontroll med symmetrisk differanse: $\frac{P(7,2)-P(6,2)}{1}\approx 7,5$. Det stemmer.`,
        D`Forbehold: Taket på 60 % er en antakelse. Blir solceller billigere, eller strømmen dyrere, flytter det seg. Akkurat som for breen.`] },
      { rad: [
        { f: graf({ x: [0, 16], y: [0, 70], steg: 4, stegY: 10, b: 280, h: 220, xnavn: "t", ynavn: "P (%)", f: [{ f: log(60, 29, .5), farge: "bla" }], punkt: [{ x: 6.73, y: 30, farge: "rod" }] }), t: "Andelen med solceller" }, { f: graf({ x: [0, 16], y: [0, 9], steg: 4, stegY: 1, b: 280, h: 220, xnavn: "t", ynavn: "P′", f: [{ f: dlog(60, 29, .5), farge: "oransje" }], punkt: [{ x: 6.73, y: 7.5, farge: "rod" }] }), t: "Hvor fort andelen vokser" }], t: "Solceller i boligfeltet" },
      D`### Tre modeller, tre slags tak
      Det er lett å bli så glad i den logistiske modellen at man bruker den overalt. Men det finnes flere kurver som flater ut. En kopp te kjølner mot romtemperaturen og flater ut, men den har ingen langsom start, og da passer $T(t)=21+64e^{-0,04t}$ bedre. En løpers fart øker raskt og flater ut uten noen S-form. Et tak alene er altså ikke nok til å velge logistisk. Du må også ha en begynnelse der *mer gir mer*.

      Still derfor to spørsmål: Er det noe som gjør at veksten øker når det blir mer? Og er det noe som bremser når det blir enda mer? Svarer du ja på begge, og kan du si *hva* det er, har du en god grunn til å prøve en logistisk modell. Svarer du bare ja på det siste, bør du lete etter en annen. Og spør til slutt om taket er bundet til noe som kan endre seg. Det spørsmålet glemte vi for breen. Vi kunne svare på hvorfor det fantes et tak, men ikke på hva som bestemte hvor høyt det lå.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$N(t)=\frac{500}{1+4e^{-0,3t}}$. Hva er startverdien og taket? Hva er $N$ når veksten er raskest?`, svar: D`$N(0)=100$, taket er 500, og veksten er raskest når $N=250$.` },
      { grad: 2, sp: UTEN + D`$f(2,9)=5,2$, $f(3)=5,5$ og $f(3,1)=5,9$. Anslå $f'(3)$ med framoverdifferanse og symmetrisk differanse. Hvilken stoler du mest på?`, svar: D`Framover: $\frac{0,4}{0,1}=4$. Symmetrisk: $\frac{0,7}{0,2}=3,5$. Den symmetriske er vanligvis best.` },
      { grad: 3, sp: UTEN + D`En logistisk bestand har $k=0,4$ per år og $B=1000$. Bestanden er 200. Finn vekstfarten med formelen $N'=kN\left(1-\frac{N}{B}\right)$. Ved hvilken annen bestand er vekstfarten like stor?`, svar: D`$0,4\cdot 200\cdot 0,8=64$ per år. Uttrykket er symmetrisk om 500, så $N=800$ gir også $0,4\cdot 800\cdot 0,2=64$.` },
      { grad: 4, sp: MED + D`Et oppdrettsanlegg vil ta ut like mange fisker hvert år uten at bestanden minker. Veksten følger formelen i forrige oppgave. a) Hvor stor bør bestanden være for at uttaket skal bli størst mulig, og hvor stort er det? b) Hva skjer hvis de tar ut 110 i året?`, svar: svar(D`$N=500$ gir $\frac{0,4\cdot 1000}{4}=100$ fisker per år.`, D`Veksten er aldri over 100, så bestanden minker hvert år og dør til slutt ut.`) },
      { grad: 5, sp: MED + D`En elev har laget en logistisk modell av antall treningssentre i en by og fått $B=40$. Året etter åpner nummer 41. Er modellen motbevist? Diskuter hva et slikt avvik kan bety, og hva eleven bør gjøre.`, svar: D`En modell er ikke en påstand som ett tall kan motbevise, men antakelsen om et fast tak på 40 er svekket. Avviket kan være tilfeldig, taket kan være usikkert beregnet, eller det kan ha økt fordi byen vokser. Eleven bør se på flere år, tilpasse på nytt, og oppgi hvor usikkert $B$ er.` }
    ] }
  ],
  sam: [
    D`Logistisk modell: $N(t)=\frac{B}{1+ae^{-kt}}$. $B$ er taket, og $N(0)=\frac{B}{1+a}$.`,
    D`$N'=kN\left(1-\frac{N}{B}\right)$: vekst ganger ledig plass. Størst for $N=\frac{B}{2}$, da er den $\frac{kB}{4}$.`,
    D`Taket er en antakelse. Endrer forholdene seg, flytter taket seg.`,
    D`Symmetrisk differanse $\frac{f(a+h)-f(a-h)}{2h}$ er bedre enn framoverdifferanse.`,
    D`For stor $h$ gir en dårlig sekant. For liten $h$ gir avrundingsfeil. I målinger gir liten $h$ mye støy.`
  ],
  samf: F.svg(560, 230, (() => { const X = t => 40 + t * 12.4, Y = v => 200 - v * 1.62, f = log(100, 40, .2); return F.linje(30, 200, 548, 200, { b: 2, pil: true }) + F.linje(40, 206, 40, 14, { b: 2, pil: true }) + `<path d="M${X(0)} ${Y(100)}H${X(40)}M${X(0)} ${Y(50)}H${X(18.44)}V200" fill="none" stroke="${FARGE.graa}" stroke-width="1.8" stroke-dasharray="6 5"/>` + `<path d="${Array.from({ length: 81 }, (q, i) => (i ? "L" : "M") + n1(X(i / 2)) + " " + n1(Y(f(i / 2)))).join("")}" fill="none" stroke="${FARGE.bla}" stroke-width="4"/><circle cx="${X(18.44)}" cy="${Y(50)}" r="6.5" fill="${FARGE.rod}" stroke="${FARGE.ink}" stroke-width="1.6"/>` + F.tx(X(4), Y(100) - 8, "taket B", { s: 18 }) + F.tx(X(4), Y(50) - 8, "B/2", { s: 18 }) + F.tx(X(19.6), Y(44), "raskest her", { s: 18, f: "rod", a: "start" }) + F.tx(X(7), Y(24), "mer gir mer", { s: 17, f: "gronn" }) + F.tx(X(33), Y(78), "plassen tar slutt", { s: 17, f: "oransje" }); })(), { alt: "S-kurve med tak, halvt tak og punktet der veksten er raskest", maks: 640 })
}
]];
}
