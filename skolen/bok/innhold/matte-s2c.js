/* Matematikk S2, kapittel 3: Integralet. Hjelperne ligger i matte-s2.js. Fødselstall: SSB 05531. Gini-koeffisienten: SSB 07756 */
{
const { D, kap, n1, tx, inni, graf, areal, under, kode, abc, svar, UTEN, MED, tabell, histo } = BOKER["matte-s2"].hj;
const paam = t => 14 * Math.exp(-.1 * t), lor = x => .77 * x * x + .23 * x;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 3 */
{ navn: "Integralet", laer: [
    "Tilnærme et areal med rektangler, og forklare hva som skjer når de blir smalere",
    "Antiderivere potenser, eksponentialfunksjoner og $\\frac{1}{x}$, og vite hva konstanten $C$ betyr",
    "Forklare hvorfor derivasjon og integrasjon er motsatte regnearter",
    "Regne ut bestemte integraler og arealer mellom grafer",
    "Tolke integralet av en endringsfart som en samlet endring"],
  inn: [
    D`Torsdag 1. oktober 2026 la Kasim et ark ved kassa: «Vi lager et spill. Skriv deg på, så sier vi fra når det er ferdig.» Den første dagen skrev 14 seg på. Den andre dagen kom det 13, og den tredje 11. Etter en uke var det sju om dagen.

    «Hvor mange blir det til slutt?» spurte Kasim.

    Ylva tegnet en graf over hvor mange som kom *per dag*. Den falt, og den falt pent. Men det var ikke farten Kasim spurte om. Han spurte om *summen*. Veien fra en fart til en samlet mengde heter integrasjon, og den er kjernen i dette kapitlet. Du får bruk for den til samlet kostnad i kapittel 4 og til sannsynligheter i kapittel 8 og 9.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "En sum av smale rektangler", ferd: ["m13-rektangelsum"], antall: [1, 2, 2, 0, 1], inn: [
      D`En glatt modell for påmeldingene er $f(t)=14\cdot e^{-0,1t}$, der $t$ er antall dager siden arket ble lagt ut og $f(t)$ er påmeldinger per dag. Vi vil vite hvor mange som skriver seg på i løpet av de 30 første dagene.

      Var farten konstant, hadde det vært enkelt. 14 per dag i 30 dager er $14\cdot 30=420$, arealet av et rektangel med bredde 30 og høyde 14. Nå synker farten hele tiden. Men i løpet av *fem* dager synker den ikke så mye. Vi deler de 30 dagene i seks biter, later som om farten er konstant i hver bit, og legger sammen seks rektangler.`,
      { rad: [{ f: areal({ x: [0, 32], y: [0, 15.5], steg: 10, stegY: 5, b: 330, h: 220, xnavn: "t", ynavn: "", f: [{ f: paam, fra: 0, til: 31.5 }], sum: { f: paam, a: 0, b: 30, n: 6, type: "v" } }), t: "Høyden tas fra venstre kant. Summen er 169,0, for mye." }, { f: areal({ x: [0, 32], y: [0, 15.5], steg: 10, stegY: 5, b: 330, h: 220, xnavn: "t", ynavn: "", f: [{ f: paam, fra: 0, til: 31.5 }], sum: { f: paam, a: 0, b: 30, n: 6, type: "h", farge: "gronn" } }), t: "Høyden tas fra høyre kant. Summen er 102,5, for lite." }] },
      D`Den ene summen er for stor og den andre for liten, så det ekte tallet ligger et sted mellom. Et spenn på over 66 personer er ikke mye til svar. Men se hva som skjer når bitene blir smalere:`,
      { tab: [["Antall rektangler", "Bredde", "Venstre", "Høyre"], ["6", "5 dager", "169,0", "102,5"], ["30", "1 dag", "139,8", "126,5"], ["100", "0,3 dager", "135,0", "131,0"], ["1000", "0,03 dager", "133,2", "132,8"]], t: "Begge kolonnene nærmer seg det samme tallet, omtrent 133." },
      { regel: D`Del intervallet fra $a$ til $b$ i $n$ like brede biter med bredde $\Delta x=\frac{b-a}{n}$, og velg et punkt $x_i$ i hver bit. Det **bestemte integralet** er grenseverdien

        $$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\cdot\Delta x$$

        Er $f$ kontinuerlig, finnes grenseverdien, og den blir den samme hvilke punkter vi enn velger.`, navn: "Det bestemte integralet" },
      D`Tegnet er en langstrakt S, for *sum*. Tallene $a$ og $b$ er **grensene**, funksjonen er **integranden**, og $dx$ minner om bredden på stripene. Les integralet som «summen av høyde ganger bredde». Det er et *tall*. Det spiller ingen rolle om variabelen heter $x$ eller $t$.

      Hvor kom forskjellen på venstre og høyre fra? De to summene har de samme rektanglene bortsett fra ett: Venstresummen har med det første og høyresummen det siste. Forskjellen er derfor alltid $\Delta x\cdot(f(a)-f(b))$. Her er det $5\cdot(14-0,7)\approx 66,5$. Halverer du bredden, halverer du usikkerheten.

      ### Den nøyaktige verdien
      Noen få ganger kan grenseverdien regnes ut med rekkene fra kapittel 1. Det er verdt å se det én gang, for da er integralet ikke lenger en påstand om at tallene «ser ut til» å nærme seg noe.`,
      { eks: D`Finn $\int_0^b x\,dx$ og $\int_0^1 e^x\,dx$ fra definisjonen.`, navn: "To summer med kjent svar", los: [
        D`Med $n$ striper er bredden $\frac{b}{n}$, og høyre kant i stripe $i$ er $\frac{ib}{n}$. Summen er $\sum_{i=1}^{n}\frac{ib}{n}\cdot\frac{b}{n}=\frac{b^2}{n^2}\cdot\frac{n(n+1)}{2}$, for $1+2+\ldots+n$ er et trekanttall.`,
        D`Det er $\frac{b^2}{2}\cdot\frac{n+1}{n}$, som går mot $\frac{b^2}{2}$. Det stemmer med arealet av en trekant.`,
        D`For $e^x$ med $h=\frac{1}{n}$ og venstre kant er summen $h\left(1+e^h+e^{2h}+\ldots+e^{(n-1)h}\right)$. Det er en geometrisk rekke med kvotient $e^h$.`,
        D`Summen blir $h\cdot\frac{e^{nh}-1}{e^h-1}=(e-1)\cdot\frac{h}{e^h-1}$, siden $nh=1$. Når $h\to 0$, går $\frac{e^h-1}{h}$ mot den deriverte av $e^x$ i 0, som er 1. Integralet er **$e-1\approx 1,718$**.`] },
      { f: kode(["from math import exp", "", "def f(t):", "    return 14 * exp(-0.1 * t)", "", "a, b, n = 0, 30, 1000", "dx = (b - a) / n", "s = 0", "for i in range(n):", "    s = s + f(a + i * dx) * dx", "print(round(s, 2))"], { ut: ["133.23"] }), t: D`Programmet legger sammen 1000 rektangler med høyde fra venstre kant. Skriver du $a+(i+1)\cdot dx$ i linje 10, får du høyresummen.` },
      D`### Under aksen
      Der $f(x)$ er negativ, blir $f(x)\cdot\Delta x$ negativt, og rektanglet trekkes fra. Et integral er derfor arealet over $x$-aksen *minus* arealet under. Er grafen like mye over som under, blir integralet null, uten at det betyr at ingenting har skjedd. Et selskap som tjener 3 millioner om sommeren og taper 3 millioner om vinteren, har null i samlet overskudd, men har hatt et begivenhetsrikt år.`,
      { feil: "«Venstresummen er alltid for stor.»", rett: "Den er for stor når funksjonen synker i hele intervallet, slik som her. Stiger funksjonen, er venstresummen for liten. Både stiger og synker den, kan du ikke si det uten å regne." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut venstresummen for $f(x)=8-\frac{1}{2}x^2$ fra 0 til 4 med fire rektangler. Er den for stor eller for liten?`, svar: D`$f(0)+f(1)+f(2)+f(3)=8+7,5+6+3,5=25$. Funksjonen synker, så den er for stor. (Integralet er $\frac{64}{3}\approx 21,3$.)` },
      { grad: 2, sp: UTEN + D`Finn høyresummen for den samme funksjonen. Hvor stor kan feilen i de to summene høyst være?`, svar: D`$7,5+6+3,5+0=17$. Integralet ligger mellom 17 og 25, så feilen er høyst 8.` },
      { grad: 3, sp: D`Bruk geometri til å finne $\int_0^6 (x-2)\,dx$. Tegn figur.`, svar: D`Under aksen fra 0 til 2: en trekant med areal $\frac{2\cdot 2}{2}=2$. Over fra 2 til 6: $\frac{4\cdot 4}{2}=8$. Integralet er $8-2=6$.` },
      { grad: 4, sp: D`Vis med 30 rektangler at venstresummen for påmeldingene er en geometrisk rekke, og regn ut summen med formelen.`, svar: D`$\sum_{i=0}^{29}14e^{-0,1i}$ har $a_1=14$ og $k=e^{-0,1}$. Summen er $14\cdot\frac{1-e^{-3}}{1-e^{-0,1}}\approx 139,8$.` },
      { grad: 5, sp: D`En funksjon er voksende i $[a,b]$. Vis at forskjellen på høyre- og venstresum med $n$ like brede striper er $\frac{(b-a)(f(b)-f(a))}{n}$, og bruk det til å finne hvor mange striper som trengs for at $\int_0^2 e^x\,dx$ skal ha feil under 0,01.`, svar: D`Summene har alle leddene felles unntatt $f(b)\Delta x$ og $f(a)\Delta x$. $\frac{2(e^2-1)}{n}<0,01$ gir $n>1277,8$, altså 1278 striper. Da ligger integralet mellom to tall med mindre enn 0,01 i avstand.` }
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Å derivere baklengs", ferd: ["m13-antiderivasjon"], antall: [1, 2, 2, 1, 1], inn: [
      D`Trykkeriet svarte på hva en ekstra eske koster: «Når dere alt har bestilt $x$ esker, koster den neste omtrent $0,2x+90$ kroner.» Jo flere, desto dyrere, for da må de sette inn kveldsskift. Det er altså *endringen* i kostnaden de oppgir, ikke kostnaden selv. Kaller vi samlet kostnad $K(x)$, vet vi at $K'(x)=0,2x+90$. Hva er $K(x)$?

      Vi må finne en funksjon som *blir* $0,2x+90$ når den deriveres. Prøv $0,1x^2+90x$. Det virker. Men $0,1x^2+90x+5000$ virker like bra, for konstanter forsvinner når vi deriverer.`,
      { regel: D`$F$ er en **antiderivert** til $f$ når $F'(x)=f(x)$ for alle $x$ der $f$ er definert. Alle de antideriverte på et intervall er like, bortsett fra en konstant. Vi skriver

        $$\int f(x)\,dx=F(x)+C$$

        og kaller det det **ubestemte integralet**.`, navn: "Antiderivert" },
      D`At det ikke finnes *andre* muligheter, følger av at en funksjon med derivert lik null i et helt intervall må være konstant der. Har $F$ og $G$ samme derivert, er $(F-G)'=0$, og da er $F-G$ et tall.

      Konstanten $C$ er ikke pynt. For trykkeriet er den det som må betales *før* den første esken: $K(0)=C$. Den er 64 000 kroner. Grensekostnaden kan aldri fortelle deg hva de faste kostnadene er. Det må du vite fra et annet sted, og derfor trenger du ett punkt på grafen for å bestemme $C$.`,
      { f: graf({ x: [0, 850], y: [0, 260], steg: 200, stegY: 50, h: 240, b: 400, xnavn: "esker", ynavn: "1000 kr", f: [{ f: x => (.1 * x * x + 90 * x) / 1000, farge: "graa", stiplet: true }, { f: x => (.1 * x * x + 90 * x) / 1000 + 32, farge: "graa", stiplet: true }, { f: x => (.1 * x * x + 90 * x) / 1000 + 64, farge: "bla" }, { f: x => (.1 * x * x + 90 * x) / 1000 + 96, farge: "graa", stiplet: true }], punkt: [{ x: 0, y: 64, farge: "rod" }] }, M => tx(M.X(15), M.Y(124), "K(0) = 64", { s: 15.5, f: "rod", a: "start" })), t: D`Alle kurvene har den samme deriverte, $0,2x+90$. De er forskjøvet loddrett. Punktet $(0, 64)$ avgjør hvilken som er kostnaden.` },
      { regel: D`$$\int x^r\,dx=\frac{x^{r+1}}{r+1}+C\qquad (r\neq -1)$$

        $$\int\frac{1}{x}\,dx=\ln|x|+C$$

        $$\int e^{kx}\,dx=\frac{1}{k}e^{kx}+C\qquad (k\neq 0)$$

        $$\int a^x\,dx=\frac{a^x}{\ln a}+C\qquad (a>0,\ a\neq 1)$$

        Konstante faktorer kan settes utenfor, og summer integreres ledd for ledd.`, navn: "Reglene du trenger" },
      D`Hver av reglene er en derivasjonsregel lest baklengs. Den første sier: Øk eksponenten med én, og del på den nye. For $r=-1$ ville det gitt deling på null, og derfor trengs den andre regelen. Absoluttverdien er med fordi $\frac{1}{x}$ også finnes for negative $x$, mens $\ln x$ ikke gjør det.

      For $e^{kx}$ er det fristende å gange med $k$, slik du gjør når du deriverer. Baklengs må du *dele*. Er du i tvil, derivér svaret. Den kontrollen tar fem sekunder, og den finner alle feil av denne typen.`,
      { eks: D`Finn $\int\left(6x^2-\frac{4}{x}+3\sqrt{x}\right)dx$ og $\int\left(2e^{-0,5x}+\frac{1}{x^3}\right)dx$.`, navn: "Skriv om først", los: [
        D`Røtter og brøker skrives som potenser: $3\sqrt x=3x^{1/2}$ og $\frac{1}{x^3}=x^{-3}$.`,
        D`Det første: $6\cdot\frac{x^3}{3}-4\ln|x|+3\cdot\frac{x^{3/2}}{3/2}+C=2x^3-4\ln|x|+2x\sqrt x+C$.`,
        D`Det andre: $2\cdot\frac{e^{-0,5x}}{-0,5}+\frac{x^{-2}}{-2}+C=-4e^{-0,5x}-\frac{1}{2x^2}+C$.`,
        D`Kontroll av $-4e^{-0,5x}$: Den deriverte er $-4\cdot(-0,5)e^{-0,5x}=2e^{-0,5x}$.`] },
      { eks: D`Folketallet i en by endrer seg med $N'(t)=120\cdot e^{0,03t}$ personer per år, der $t=0$ er i dag. I dag bor det 18 000 der. Finn $N(t)$.`, navn: "Å bestemme C", los: [
        D`$N(t)=\frac{120}{0,03}e^{0,03t}+C=4000e^{0,03t}+C$`,
        D`$N(0)=4000+C=18\,000$ gir $C=14\,000$.`,
        D`$N(t)=4000e^{0,03t}+14\,000$. Om ti år gir modellen $4000e^{0,3}+14\,000\approx 19\,399$ innbyggere.`,
        D`Merk at $C$ *ikke* er 18 000. Startverdien er $N(0)$, og der er også $4000e^0$ med. Dette er den vanligste feilen i oppgaver med eksponentialfunksjoner.`] },
      { feil: D`$\int 2x\cdot x^2\,dx=x^2\cdot\frac{x^3}{3}+C$`, rett: D`Det finnes ingen regel som sier at et produkt integreres faktor for faktor. Gang ut først: $\int 2x^3\,dx=\frac{x^4}{2}+C$. Det samme gjelder brøker: Del hvert ledd i telleren på nevneren når nevneren har ett ledd.` },
      D`Ikke alle funksjoner har en antiderivert som kan skrives med de funksjonene du kjenner. $e^{-x^2}$ er det mest kjente eksemplet. Du kan lete resten av skoleåret uten å finne noen formel, og det er bevist at den ikke finnes. Akkurat den funksjonen ligger bak hele normalfordelingen. Derfor får du en *tabell* i kapittel 9.`
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Finn det ubestemte integralet.", D`$\int(4x^3-6x+5)\,dx$`, D`$\int e^{2x}\,dx$`, D`$\int\frac{3}{x}\,dx$`), svar: svar(D`$x^4-3x^2+5x+C$`, D`$\frac{1}{2}e^{2x}+C$`, D`$3\ln|x|+C$`) },
      { grad: 2, sp: UTEN + D`Finn $F(x)$ når $F'(x)=6x^2-4$ og $F(1)=3$.`, svar: D`$F(x)=2x^3-4x+C$, og $2-4+C=3$ gir $C=5$.` },
      { grad: 3, sp: UTEN + D`Finn $\int\frac{x^3+4x-2}{x}\,dx$ og $\int(x+3)^2\,dx$.`, svar: D`$\int\left(x^2+4-\frac{2}{x}\right)dx=\frac{x^3}{3}+4x-2\ln|x|+C$ og $\int(x^2+6x+9)\,dx=\frac{x^3}{3}+3x^2+9x+C$` },
      { grad: 4, sp: D`En vare selger $s(t)$ enheter til og med uke $t$, og $s'(t)=300e^{-0,2t}$. Ved start er ingenting solgt. Finn $s(t)$. Hvor mange selges det til sammen på lang sikt?`, svar: D`$s(t)=-1500e^{-0,2t}+C$ og $s(0)=0$ gir $C=1500$. $s(t)=1500(1-e^{-0,2t})$, som går mot 1500.` },
      { grad: 5, sp: D`Vis ved derivasjon at $F(x)=x\ln x-x$ er en antiderivert til $\ln x$ for $x>0$. Bruk det til å finne en antiderivert til $\ln(5x)$.`, svar: D`$F'(x)=\ln x+x\cdot\frac{1}{x}-1=\ln x$. $\ln(5x)=\ln 5+\ln x$, så $x\ln 5+x\ln x-x$ er en antiderivert.` }
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "To ideer møtes", ferd: ["m13-fundamental", "m13-bestemt-integral"], antall: [1, 1, 2, 1, 1], inn: [
      D`Du har nå to ting som ikke ser ut til å ha noe med hverandre å gjøre. Det bestemte integralet er en grenseverdi av summer. Antiderivasjon er å derivere baklengs. Likevel har de fått nesten samme tegn, og det er ikke slurv. Setningen som binder dem sammen, er en av de viktigste i matematikken.

      Se på påmeldingene igjen. La $A(x)$ være antall påmeldte fra start til dag $x$, altså arealet under $f(t)=14e^{-0,1t}$ fra 0 til $x$. Hvor fort vokser $A$? Spør du Kasim, er svaret opplagt: Antall påmeldte vokser med akkurat så mange som skriver seg på per dag. Det er jo $f(x)$. Altså er $A'(x)=f(x)$.`,
      { regel: D`Er $f$ kontinuerlig, og $A(x)=\int_a^x f(t)\,dt$, så er

        $$A'(x)=f(x)$$`, navn: "Analysens fundamentalteorem, del 1" },
      D`Tro ikke på det uten å prøve. Etter ti dager er det $A(10)\approx 88,50$ navn på arket, og farten er $f(10)=14e^{-1}\approx 5,15$ per dag. Vi går et lite stykke $h$ videre og ser på den gjennomsnittlige veksten:`,
      { tab: [["$h$ (dager)", D`$\frac{A(10+h)-A(10)}{h}$`], ["1", "4,901"], ["0,1", "5,125"], ["0,01", "5,148"], ["0,001", "5,150"]], t: D`Når $h$ blir mindre, nærmer vekstfarten til arealet seg høyden på grafen, $f(10)\approx 5,150$.` },
      { f: areal({ x: [0, 21], y: [0, 15.5], steg: 5, stegY: 5, b: 420, h: 240, xnavn: "t", ynavn: "", f: [{ f: paam, fra: 0, til: 20.5, navn: "f", navnX: 3, ved: 1 }], flate: [{ f: paam, a: 0, b: 10, farge: "bla", o: .28 }, { f: paam, a: 10, b: 13, farge: "oransje", o: .5 }] }, M => tx(M.X(4.6), M.Y(3.4), "A(x)", { s: 18, f: "bla" }) + tx(M.X(10), M.Y(0) + 34, "x", { s: 16, f: "ink" }) + tx(M.X(13.3), M.Y(0) + 34, "x + h", { s: 16, f: "ink" }) + tx(M.X(13.6), M.Y(5.6), "ny stripe", { s: 15.5, f: "oransje", a: "start" })).replace(/viewBox="0 0 (\d+) (\d+)"/, (m, b, h) => `viewBox="0 0 ${b} ${+h + 22}"`), t: D`Når $x$ øker med $h$, kommer den oransje stripen til. Den er $h$ bred og omtrent $f(x)$ høy.` },
      D`**Bevis når $f$ er avtakende.** Stripen fra $x$ til $x+h$ får plass inni et rektangel med høyde $f(x)$, og den rommer et rektangel med høyde $f(x+h)$. Derfor er

      $$f(x+h)\cdot h\leq A(x+h)-A(x)\leq f(x)\cdot h$$

      Del på $h>0$:

      $$f(x+h)\leq\frac{A(x+h)-A(x)}{h}\leq f(x)$$

      Når $h\to 0$, går $f(x+h)$ mot $f(x)$, fordi $f$ er kontinuerlig. Brøken i midten er klemt mellom to uttrykk som begge går mot $f(x)$, så den har ikke noe valg. Men grenseverdien av den brøken er definisjonen av $A'(x)$. For negative $h$ går det på samme måte. Er $f$ ikke avtakende, bruker vi den største og den minste verdien i stripen i stedet, og argumentet er det samme.

      ### Hva har startpunktet å si?
      Hadde vi begynt å telle navn på dag 3 i stedet for dag 0, ville tallet på arket vært lavere hver eneste dag, men det ville vokst like fort. Den nedre grensen $a$ bestemmer altså bare *hvor mye* $A(x)$ er forskjøvet opp eller ned. To arealfunksjoner til samme $f$ skiller seg med en konstant. Det er den samme konstanten $C$ som i det ubestemte integralet, og nå ser du hva den kan bety: arealet av det stykket den ene tar med og den andre ikke.

      ### Konsekvensen: en snarvei
      La $F$ være *en hvilken som helst* antiderivert til $f$. Både $A$ og $F$ har $f$ som derivert, så $A(x)=F(x)+C$. Siden $A(a)=0$ (ingen bredde, ikke noe areal), er $C=-F(a)$. Setter vi inn $x=b$, står det:`,
      { regel: D`Er $f$ kontinuerlig og $F'=f$, så er

        $$\int_a^b f(x)\,dx=F(b)-F(a)$$

        Differansen skrives ofte $\left[F(x)\right]_a^b$. Konstanten $C$ faller bort, så den kan du utelate.`, navn: "Analysens fundamentalteorem, del 2" },
      D`Uendelig mange rektangler er byttet ut med to innsettinger. For påmeldingene er $F(t)=-140e^{-0,1t}$, og på 30 dager får de $-140e^{-3}+140\approx 133$ navn på arket. Det var tallet tabellen i 3A kravlet seg mot.`,
      { eks: D`Regn ut $\int_1^3\left(x^2-\frac{6}{x^2}\right)dx$, $\int_1^{e^2}\frac{3}{x}\,dx$ og $\int_0^{\ln 4}e^{\frac{x}{2}}\,dx$ uten hjelpemidler.`, navn: "Tre integraler for hånd", los: [
        D`$\left[\frac{x^3}{3}+\frac{6}{x}\right]_1^3=(9+2)-\left(\frac{1}{3}+6\right)=\frac{14}{3}$`,
        D`$\left[3\ln x\right]_1^{e^2}=3\cdot 2-3\cdot 0=6$`,
        D`$\left[2e^{\frac{x}{2}}\right]_0^{\ln 4}=2e^{\ln 2}-2=4-2=2$, siden $\frac{\ln 4}{2}=\ln 2$.`,
        D`Skriv alltid parentes rundt $F(a)$. Hele uttrykket skal trekkes fra, også leddene med minus.`] },
      { regel: D`Når $f$ og $g$ er kontinuerlige i hele intervallet, er

        $$\int_a^b f(x)\,dx+\int_b^c f(x)\,dx$$

        $$=\int_a^c f(x)\,dx$$

        $$\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$$

        $$\int_a^b\left(p\cdot f(x)+q\cdot g(x)\right)dx$$

        $$=p\int_a^b f(x)\,dx+q\int_a^b g(x)\,dx$$`, navn: "Regneregler for bestemte integraler" },
      { eks: D`Vi vet at $\int_0^5 f(x)\,dx=12$ og $\int_3^5 f(x)\,dx=4$. Finn $\int_0^3\left(2f(x)-1\right)dx$.`, navn: "Regne uten å kjenne funksjonen", los: [
        D`$\int_0^3 f(x)\,dx=12-4=8$`,
        D`$\int_0^3\left(2f(x)-1\right)dx=2\cdot 8-3=13$. Integralet av tallet 1 fra 0 til 3 er bredden, 3.`] },
      D`### Funksjoner som er laget av arealer
      Teoremet sier også noe om funksjoner uten noen formel. Hver kontinuerlig funksjon *har* en antiderivert, nemlig arealet under den. At vi ikke kan skrive den med kjente funksjoner, betyr bare at den mangler navn. Noen av dem har fått et. Den naturlige logaritmen kan defineres som et areal:

      $$\ln x=\int_1^x\frac{1}{t}\,dt\qquad (x>0)$$

      Er du vant til å tenke på $\ln x$ som «det tallet $e$ må opphøyes i», er dette uventet. Men del 1 av teoremet sier at den deriverte av høyresiden er $\frac{1}{x}$, og for $x=1$ er begge sidene null. Da må de være like. I kapittel 9 møter du en annen funksjon av samme slag. Den er arealet under klokkekurven, den heter $\Phi$, og for å finne verdiene må du summere smale striper eller slå opp i en tabell der noen har gjort det for deg.

      Det er nyttig å skille mellom tre ting som ligner hverandre på papiret. $\int_a^b f(x)\,dx$ er et *tall*. $\int_a^x f(t)\,dt$ er *én* funksjon av den øvre grensen. $\int f(x)\,dx$ er *alle* de antideriverte på en gang. Fundamentalteoremet er grunnen til at vi tillater oss å bruke samme tegn om alle tre.`,
      D`### Gjennomsnittet av en funksjon
      Hva er *gjennomsnittlig* antall påmeldinger per dag de første ti dagene? Det samlede antallet er $\int_0^{10}14e^{-0,1t}\,dt=140\left(1-e^{-1}\right)\approx 88,5$. Fordelt på ti dager blir det 8,85 per dag. Et rektangel med høyde 8,85 og bredde 10 har samme areal som området under kurven.`,
      { regel: D`Gjennomsnittet av en kontinuerlig funksjon $f$ i intervallet fra $a$ til $b$ er

        $$\frac{1}{b-a}\int_a^b f(x)\,dx$$`, navn: "Gjennomsnittsverdien" },
      D`### Å lese $A$ ut av $f$
      Del 1 gir også en måte å *se* på. Når $f$ er positiv, vokser $A$. Når $f$ er negativ, synker $A$. Der $f$ skifter fra pluss til minus, har $A$ et toppunkt. Og der $f$ selv er høyest, vokser $A$ raskest: Der har $A$ et vendepunkt.`,
      { f: under({ x: [0, 6.4], steg: 1, b: 380, merk: [2, 4], xnavn: "x", fs: [{ f: x => -(x * x) / 2 + 2 * x, navn: "f", y: [-3, 2.6], stegY: 1, h: 126, farge: "bla", til: 5.7, nx: .35, ny: 1.7 }, { f: x => -(x ** 3) / 6 + x * x, navn: "A", y: [0, 6], stegY: 2, h: 126, farge: "oransje", til: 5.9, nx: 1, ny: 2.6, punkt: [{ x: 4 }, { x: 2, farge: "gronn" }] }], alt: "En funksjon og arealfunksjonen under hverandre" }), t: D`$f(x)=2x-\frac{1}{2}x^2$ og $A(x)=\int_0^x f(t)\,dt$. $A$ har vendepunkt der $f$ er størst, og toppunkt der $f$ blir null.` },
      { eks: D`La $A(x)=\int_0^x\left(2t-\frac{1}{2}t^2\right)dt$. Finn $A(3)$, $A'(3)$ og største verdi for $x\geq 0$.`, navn: "Arealfunksjonen", los: [
        D`$A(x)=x^2-\frac{x^3}{6}$, så $A(3)=9-4,5=4,5$.`,
        D`$A'(3)=f(3)=6-4,5=1,5$. Her trengs det ingen integrasjon.`,
        D`$A'(x)=f(x)=0$ når $x=4$, og $f$ skifter fra pluss til minus der. Største verdi er $A(4)=16-\frac{64}{6}=\frac{16}{3}$.`] },
      D`### Tre setninger du bør kunne si høyt
      1. «Arealet vokser like fort som grafen er høy.» Det er del 1.
      2. «For å finne arealet trenger jeg bare to verdier av en antiderivert.» Det er del 2.
      3. «Integralet av en endringsfart er den samlede endringen.» Det er den samme formelen med andre navn på bokstavene, og den vi bruker mest resten av boka.

      Den siste setningen er også en måte å huske hvorfor minustegnet er der. Vil du vite hvor mye du har spart i løpet av mars, tar du det du hadde 31. mars, og trekker fra det du hadde da måneden begynte. Ingen ville lagt dem sammen. Du trenger heller ikke å vite hva du hadde i februar, eller om noen fikk forskudd. Bare de to endene teller, enda pengene kom litt etter litt hver dag imellom.`,
      { feil: D`$\int_{-1}^{1}\frac{1}{x^2}\,dx=\left[-\frac{1}{x}\right]_{-1}^{1}=-1-1=-2$`, rett: D`Integranden er positiv, så svaret kan ikke være negativt. Funksjonen er ikke definert for $x=0$, og teoremet krever at den er kontinuerlig i hele intervallet. Integralet finnes ikke.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $\int_0^3(x^2+2)\,dx$ og $\int_1^{e^3}\frac{1}{x}\,dx$.`, svar: D`$\left[\frac{x^3}{3}+2x\right]_0^3=15$ og $\left[\ln x\right]_1^{e^3}=3$` },
      { grad: 2, sp: UTEN + D`Finn $A'(x)$ når $A(x)=\int_2^x\sqrt{t^3+1}\,dt$. Hva er $A(2)$?`, svar: D`$A'(x)=\sqrt{x^3+1}$ og $A(2)=0$` },
      { grad: 3, sp: UTEN + D`Finn $b>0$ slik at $\int_0^b(4-2x)\,dx=3$. Hvorfor blir det to svar?`, svar: D`$4b-b^2=3$ gir $b=1$ eller $b=3$. Fra 1 til 3 er det like mye areal over som under aksen, så det siste stykket legger ikke til noe.` },
      { grad: 4, sp: D`Grafen til $f$ er en rett linje fra $(0, 6)$ til $(4, -2)$. La $A(x)=\int_0^x f(t)\,dt$. Finn $A(4)$ og toppunktet til $A$.`, svar: D`$f(x)=6-2x$, som er null for $x=3$. $A(x)=6x-x^2$. $A(4)=8$ og toppunktet er $(3, 9)$.` },
      { grad: 5, sp: D`For hvilke verdier av $k>0$ er $\int_0^k e^{-x}\,dx>0,99$? Hva skjer med integralet når $k\to\infty$, og hva sier det om et område som er uendelig langt?`, svar: D`$1-e^{-k}>0,99$ gir $k>\ln 100\approx 4,61$. Integralet går mot 1. Området er uendelig langt, men har endelig areal, akkurat som en uendelig rekke kan ha endelig sum.` }
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Areal mellom grafer", ferd: ["m13-areal"], antall: [0, 2, 0, 1, 1], inn: [
      D`Hvor mye skiller to grafer seg fra hverandre, ikke i ett punkt, men samlet? Tegn en smal, loddrett stripe mellom dem. Den går fra den nederste grafen til den øverste, så høyden er differansen. Legg sammen alle stripene, og du har arealet.`,
      { regel: D`La $f$ og $g$ være kontinuerlige. Er $f(x)\geq g(x)$ for alle $x$ mellom $a$ og $b$, er arealet mellom grafene

        $$\int_a^b\left(f(x)-g(x)\right)dx$$

        Øverste minus nederste. Det gjelder også når grafene ligger under $x$-aksen.`, navn: "Areal mellom to grafer" },
      { eks: D`Finn arealet av området som er avgrenset av $f(x)=4x-x^2$ og $g(x)=x$.`, navn: "Finn grensene først", los: [
        D`Skjæringspunktene: $4x-x^2=x$ gir $x(3-x)=0$, så $x=0$ og $x=3$.`,
        D`I $x=1$ er $f(1)=3$ og $g(1)=1$. Altså er $f$ øverst mellom skjæringspunktene.`,
        D`$\int_0^3(3x-x^2)\,dx=\left[\frac{3x^2}{2}-\frac{x^3}{3}\right]_0^3=\frac{27}{2}-9=\frac{9}{2}$`] },
      { f: areal({ x: [-.6, 4.6], y: [-.9, 4.8], steg: 1, b: 360, h: 250, f: [{ f: x => 4 * x - x * x, navn: "f", navnX: 2.9, ved: 1 }, { f: x => x, navn: "g", navnX: 4.2, ved: 1 }], flate: { f: x => 4 * x - x * x, g: x => x, a: 0, b: 3, farge: "gronn" }, punkt: [{ x: 0, y: 0 }, { x: 3, y: 3 }] }), t: D`Området mellom $f(x)=4x-x^2$ og $g(x)=x$ har areal 4,5.` },
      D`Bytter grafene plass underveis, må du dele opp. Ellers trekkes det ene arealet fra det andre. Et areal mellom en graf og $x$-aksen er samme sak, for aksen er grafen til $y=0$. Der $f$ er negativ, er aksen øverst, og høyden på stripen er $0-f(x)$.`,
      { eks: D`Finn det samlede arealet av områdene mellom $x$-aksen og grafen til $f(x)=x^3-x^2-2x$.`, navn: "Når grafen krysser aksen", los: [
        D`$x(x^2-x-2)=x(x-2)(x+1)$, så nullpunktene er $-1$, $0$ og $2$.`,
        D`Antiderivert: $F(x)=\frac{x^4}{4}-\frac{x^3}{3}-x^2$. Vi har $F(-1)=-\frac{5}{12}$, $F(0)=0$ og $F(2)=-\frac{8}{3}$.`,
        D`Fra $-1$ til 0 er integralet $0+\frac{5}{12}$, og fra 0 til 2 er det $-\frac{8}{3}$.`,
        D`Arealet er $\frac{5}{12}+\frac{8}{3}=\frac{37}{12}\approx 3,08$. Integralet rett over fra $-1$ til 2 ville gitt $-\frac{9}{4}$, som ikke er arealet av noe.`] },
      { f: areal({ x: [-1.7, 2.7], y: [-2.6, 1.6], steg: 1, b: 360, h: 230, f: [{ f: x => x ** 3 - x * x - 2 * x, navn: "" }], flate: { f: x => x ** 3 - x * x - 2 * x, a: -1, b: 2, farge: "bla", todelt: true } }, M => tx(M.X(-.55), M.Y(.95), "5/12", { s: 16, f: "bla" }) + tx(M.X(1.15), M.Y(-.95), "8/3", { s: 16, f: "rod" })), t: "Det blå arealet teller positivt i integralet, det røde negativt." },
      D`### Hvor ulikt er ulikt?
      Still opp alle i landet etter inntekt, lavest først. La $L(x)$ være andelen av all inntekt som går til de fattigste $x$ av befolkningen. Hadde alle like mye, ville halvparten av folket hatt halvparten av inntekten, og $L(x)=x$. I virkeligheten ligger grafen under. Den kalles **Lorenzkurven**, og arealet mellom den og linja $y=x$ måler ulikheten.

      Kurven starter alltid i $(0,0)$ og slutter i $(1,1)$, for null prosent av folket har null prosent av inntekten, og alle til sammen har alt. Den krummer oppover, siden hver ny person har minst like mye som den forrige. Trekanten under linja har areal $\frac{1}{2}$. **Gini-koeffisienten** er hvor stor del av trekanten arealet mellom dem utgjør. Det er det samme som å gange arealet med 2:

      $$G=2\int_0^1\left(x-L(x)\right)dx$$

      Får alle like mye, er $G=0$. Får én person alt, er den nesten 1.`,
      { eks: D`En enkel modell for Lorenzkurven i Norge er $L(x)=0,77x^2+0,23x$. Finn Gini-koeffisienten. Hvor mye av inntekten har den fattigste femdelen i modellen, og hvor mye har den rikeste?`, navn: "Gini-koeffisienten", los: [
        D`$x-L(x)=0,77x-0,77x^2$, og $\int_0^1 0,77(x-x^2)\,dx=0,77\left(\frac{1}{2}-\frac{1}{3}\right)=\frac{0,77}{6}$.`,
        D`$G=2\cdot\frac{0,77}{6}\approx 0,257$. Statistisk sentralbyrå oppgir **0,256** for 2024 (inntekt etter skatt per forbruksenhet, tabell 07756).`,
        D`Den fattigste femdelen: $L(0,2)=0,0308+0,046\approx 7,7$ prosent.`,
        D`Den rikeste: $1-L(0,8)=1-0,6768\approx 32,3$ prosent, altså 4,2 ganger så mye. SSB oppgir 3,9. Modellen treffer arealet godt, men ikke formen helt. Den er valgt for å passe til ett tall, og da kan du ikke vente at den passer til alle.`] },
      { f: areal({ x: [0, 1.08], y: [0, 1.08], steg: .2, stegY: .2, b: 340, h: 300, xnavn: "x", ynavn: "", f: [{ f: x => x, fra: 0, til: 1, farge: "oransje" }, { f: lor, fra: 0, til: 1, farge: "bla" }], flate: { f: x => x, g: lor, a: 0, b: 1, farge: "gronn" }, punkt: [{ x: .2, y: lor(.2), farge: "bla" }, { x: .8, y: lor(.8), farge: "bla" }] }, M => tx(M.X(.36), M.Y(.5), "alle får likt", { s: 15.5, f: "oransje", a: "end" }) + tx(M.X(.72), M.Y(.42), "L(x)", { s: 17, f: "bla", a: "start" })), t: "Andel av folket bortover, andel av inntekten oppover. Gini-koeffisienten er det grønne arealet ganger 2." },
      { feil: D`«$f(x)-g(x)$ ble negativt, så arealet er negativt.»`, rett: "Et areal er aldri negativt. Du har trukket fra i feil rekkefølge. Test ett tall mellom grensene, og se hvilken graf som er øverst." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn arealet mellom grafen til $f(x)=6x-3x^2$ og $x$-aksen.`, svar: D`Nullpunkter 0 og 2. $\left[3x^2-x^3\right]_0^2=12-8=4$` },
      { grad: 2, sp: UTEN + D`Finn arealet av området avgrenset av $f(x)=x^2-3x$ og $g(x)=2x$.`, svar: D`$x^2-5x=0$ gir 0 og 5, og $g$ er øverst. $\int_0^5(5x-x^2)\,dx=\frac{125}{2}-\frac{125}{3}=\frac{125}{6}$` },
      { grad: 3, sp: UTEN + D`Et kjellervindu har form som området mellom $x$-aksen og grafen til $f(x)=3-\frac{1}{3}x^2$, målt i desimeter. Hvor bredt er vinduet, og hvor stort er arealet?`, svar: D`Nullpunktene er $\pm 3$, så det er 6 dm bredt. $\left[3x-\frac{x^3}{9}\right]_{-3}^{3}=6-(-6)=12$ dm²` },
      { grad: 3, sp: UTEN + D`Grafen til $f(x)=x^2-4$ og $x$-aksen avgrenser et område. Finn arealet. Hva blir $\int_0^4 f(x)\,dx$, og hvorfor er det ikke arealet mellom grafen og aksen fra 0 til 4?`, svar: D`$\int_{-2}^{2}(4-x^2)\,dx=\frac{32}{3}$. $\int_0^4(x^2-4)\,dx=\frac{64}{3}-16=\frac{16}{3}$. Fra 0 til 2 er grafen under aksen, så arealet der trekkes fra. Arealet er $\frac{16}{3}+\frac{32}{3}=16$.` },
      { grad: 4, sp: abc(D`Et land har Lorenzkurven $L(x)=x^p$ med $p>1$.`, D`Vis at $G=\frac{p-1}{p+1}$.`, D`Hva er $p$ når $G=0,5$? Hvor mye har den rikeste tidelen?`), svar: svar(D`$2\left(\frac{1}{2}-\frac{1}{p+1}\right)=1-\frac{2}{p+1}=\frac{p-1}{p+1}$`, D`$2(p-1)=p+1$ gir $p=3$. $1-0,9^3=0,271$, altså 27 prosent.`) },
      { grad: 5, sp: D`Linja $y=k$ deler området mellom $y=x^2$ og $y=4$ i to deler med like store arealer. Finn $k$.`, svar: D`Arealet mellom $y=x^2$ og $y=k$ er $\frac{4}{3}k\sqrt k$. For $k=4$ er det $\frac{32}{3}$. Halvparten gir $\frac{4}{3}k^{3/2}=\frac{16}{3}$, så $k^{3/2}=4$ og $k=4^{2/3}\approx 2,52$.` }
    ] },
/* ---------------------------------------------------------------- 3E */
  { navn: "Fra fart til samlet endring", ferd: ["m13-samlet"], antall: [0, 2, 2, 1, 1], inn: [
      D`Leser du fundamentalteoremet andre veien, handler det ikke om areal i det hele tatt:

      $$\int_a^b F'(t)\,dt=F(b)-F(a)$$

      Integralet av en *endringsfart* er den *samlede endringen*. Det er derfor integraler dukker opp i økonomi, medisin og befolkningsstatistikk, der ingen er opptatt av arealer. Arealet er bare et bilde av summen.

      Usikker på hva et integral betyr? Se på enhetene. Høyden på stripen har enheten på $y$-aksen, bredden har enheten på $x$-aksen, og de ganges. Påmeldinger *per dag* ganger *dager* blir påmeldinger. Kroner *per eske* ganger *esker* blir kroner.`,
      { tab: [["Høyde", "Bredde", "Integralet er"], ["personer per år", "år", "endring i folketall"], ["kroner per eske", "esker", "endring i kostnad"], ["milligram per time", "timer", "milligram"], ["sannsynlighet per gram", "gram", "sannsynlighet"]], t: "Enheten på et integral er produktet av enhetene på aksene. Den siste raden får du bruk for i kapittel 8." },
      D`### Barna som ble født i 2025
      Statistisk sentralbyrå oppgir hvor mange som ble født hver måned. Månedene er ulikt lange, så vi deler på antall dager og får fødsler *per dag*. Da blir grafen en trapp med tolv trinn, og hvert trinn er like bredt som måneden er lang. Arealet av trinnet blir igjen antall fødte den måneden.`,
      { f: (() => { const F2 = [4479, 4141, 4494, 4650, 4961, 4904, 5206, 5269, 4952, 4696, 4089, 3560], M = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], X = d => 46 + d / 365 * 366, Y = v => 200 - v / 190 * 180; let s = "", d = 0; [0, 50, 100, 150].forEach(v => { s += F.linje(42, Y(v), 412, Y(v), { b: .8, f: "graa" }) + F.tx(37, Y(v) + 5, String(v), { s: 14, a: "end", v: 600 }); }); F2.forEach((f, i) => { const v = f / M[i]; s += `<rect x="${n1(X(d))}" y="${n1(Y(v))}" width="${n1(X(M[i]) - X(0))}" height="${n1(200 - Y(v))}" fill="${FARGE.bla}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="1.2"/>` + F.tx(X(d + M[i] / 2), 219, "jfmamjjasond"[i], { s: 15, v: 600 }); d += M[i]; }); return F.svg(420, 228, s + F.linje(42, 200, 416, 200, { b: 2 }) + tx(50, 14, "fødte per dag", { s: 15, a: "start" }), { alt: "Fødte per dag i hver måned i 2025", maks: 490 }); })(), t: "Levendefødte per dag i Norge i 2025. Flest i august (170), færrest i desember (115). Hele arealet er 55 401 barn. Kilde: SSB, tabell 05531." },
      D`En rektangelsum er altså ikke bare en tilnærming til noe finere. Ofte er det summen som er virkeligheten, og den glatte kurven som er modellen.

      ### Husk hvor du startet
      Integralet gir *endringen*. Vil du vite hvor mye det er, må du legge til det som var der fra før:

      $$F(b)=F(a)+\int_a^b F'(t)\,dt$$`,
      { eks: D`I en by flytter det inn $400+30t$ personer per år og ut $550-20t$ per år, der $t$ er antall år fra i dag. Folketallet er 20 000. Når er det lavest, og hva er det om åtte år? Vi ser bort fra fødsler og dødsfall.`, navn: "Inn og ut", los: [
        D`Netto endring per år er inn minus ut: $N'(t)=(400+30t)-(550-20t)=50t-150$.`,
        D`$N'(t)=0$ når $t=3$, og fortegnet skifter fra minus til pluss. Folketallet er lavest **om tre år**.`,
        D`$N(3)=20\,000+\int_0^3(50t-150)\,dt=20\,000+\left[25t^2-150t\right]_0^3=20\,000-225=19\,775$`,
        D`$N(8)=20\,000+(1600-1200)=20\,400$. Mellom år 3 og år 6 tar de igjen det tapte, og deretter vokser byen forbi utgangspunktet.`] },
      { f: areal({ x: [0, 8.9], y: [-180, 280], steg: 1, stegY: 100, b: 400, h: 230, xnavn: "t", ynavn: "", f: [{ f: t => 50 * t - 150, fra: 0, til: 8.4 }], flate: { f: t => 50 * t - 150, a: 0, b: 8, farge: "gronn", todelt: true } }, M => tx(M.X(1.5), M.Y(-172), "−225", { s: 16, f: "rod" }) + tx(M.X(6.6), M.Y(66), "+625", { s: 16, f: "gronn" })), t: "Netto innflytting per år. Rødt areal er tapte innbyggere, grønt er nye. Til sammen blir det 400." },
      D`Tilbake til arket ved kassa. Kasim spurte i oktober hvor mange det ble til slutt, og nå kan vi svare.`,
      { eks: D`Hvor mange skriver seg på arket til slutt, hvis modellen $f(t)=14e^{-0,1t}$ gjelder for alltid? Når er halvparten kommet?`, navn: "Svaret til Kasim", los: [
        D`Til og med dag $x$ er det $A(x)=140\left(1-e^{-0,1x}\right)$.`,
        D`Når $x$ vokser, går $e^{-0,1x}$ mot null, og $A(x)$ går mot **140**.`,
        D`Halvparten er 70: $1-e^{-0,1x}=0,5$ gir $x=\frac{\ln 2}{0,1}\approx 6,9$ dager.`,
        D`Halvparten kom altså den første uka, og de fleste av dem kjenner Kasim. «Et ark ved kassa måler ikke hvor mange som vil kjøpe», sa Ylva. «Det måler hvor mange som er her.» Hun har rett. Integralet er regnet riktig, men modellen svarer på et annet spørsmål.`] },
      { feil: "«Farten er 200 personer per år ved start og 300 om fem år. Da har det kommet 100 personer.»", rett: "100 er endringen i *farten*. Antall personer er integralet av farten: Med jevn økning er det $\\frac{200+300}{2}\\cdot 5=1250$. Spør alltid om du har fått oppgitt en mengde eller en endringsfart." }
    ], oppg: [
      { grad: 1, sp: abc("Hva slags størrelse får du når du integrerer?", "Vannføring i liter per minutt over en time", "Marginalskatt i kroner per tjente krone over et intervall av inntekter", "Vekst i centimeter per år over en barndom"), svar: svar("Liter vann", "Kroner i skatt på den delen av inntekten", "Centimeter, altså hvor mye barnet har vokst") },
      { grad: 2, sp: UTEN + D`En festival slipper inn $60t-10t^2$ hundre personer per time, der $t$ går fra 0 til 6 timer etter åpning. Hvor mange slipper inn til sammen?`, svar: D`$\int_0^6(60t-10t^2)\,dt=\left[30t^2-\frac{10t^3}{3}\right]_0^6=1080-720=360$ hundre, altså 36 000.` },
      { grad: 3, sp: MED + D`Et legemiddel brytes ned med $25e^{-0,25t}$ mg per time. Hvor mye er brutt ned etter 8 timer, og hvor stor var dosen hvis alt til slutt brytes ned?`, svar: D`$\int_0^8 25e^{-0,25t}\,dt=100(1-e^{-2})\approx 86,5$ mg. Dosen var 100 mg.` },
      { grad: 4, sp: MED + D`En strømmetjeneste får $900e^{0,05t}$ nye abonnenter per måned og mister 1500 per måned. Når slutter abonnenttallet å falle? Hvor mye har det falt da?`, svar: D`$900e^{0,05t}=1500$ gir $t=\frac{\ln\frac{5}{3}}{0,05}\approx 10,2$ måneder. $\int_0^{10,2}(900e^{0,05t}-1500)\,dt=18\,000\cdot\frac{2}{3}-1500\cdot 10,217\approx -3325$. Det har falt med omtrent 3300.` },
      { grad: 5, sp: D`Vis at gjennomsnittsverdien av en lineær funksjon i $[a,b]$ er gjennomsnittet av verdiene i endepunktene. Gi et eksempel som viser at det ikke gjelder for andre funksjoner.`, svar: D`$\frac{1}{b-a}\left[\frac{px^2}{2}+qx\right]_a^b=\frac{p(a+b)}{2}+q$, som er $\frac{f(a)+f(b)}{2}$. For $f(x)=x^2$ fra 0 til 1 er gjennomsnittet $\frac{1}{3}$, mens endepunktene gir $\frac{1}{2}$.` }
    ] },
/* ---------------------------------------------------------------- 3F */
  { navn: "Test deg selv", km: "KM3125 KM3126", inn: [
      D`Et integral kan bety tre ting på eksamen: en grenseverdi av summer, en differanse $F(b)-F(a)$ eller en samlet mengde. Oppgaven sier sjelden hvilken av dem den vil ha. Ordet «forklar» peker mot summen, «regn ut» mot differansen, og «tolk» mot mengden.

      ### Feilene som koster mest
      - **Minustegnet foran $F(a)$.** Skriv parentes, også når $F(a)$ er null.
      - **Deling eller ganging med $k$.** Derivér svaret i hodet.
      - **Areal i stedet for integral.** Spør de om areal, må du se etter nullpunkter. Spør de om integral eller samlet endring, skal det negative være med.
      - **Startverdien.** Et integral av en endringsfart svarer på «hvor mye har det endret seg?», ikke «hvor mye er det?».`,
      { eks: D`En funksjon $f$ er gitt ved $f(x)=e^x-2$. Finn nullpunktet, og regn ut arealet mellom grafen og $x$-aksen fra 0 til $\ln 4$ uten hjelpemidler.`, navn: "Begge deler i én oppgave", los: [
        D`$e^x=2$ gir $x=\ln 2$. Grafen er under aksen til venstre for $\ln 2$ og over til høyre.`,
        D`$F(x)=e^x-2x$. Da er $F(0)=1$, $F(\ln 2)=2-2\ln 2$ og $F(\ln 4)=4-4\ln 2$, siden $2\ln 4=4\ln 2$.`,
        D`Fra 0 til $\ln 2$ er integralet $1-2\ln 2<0$. Arealet der er $2\ln 2-1$.`,
        D`Fra $\ln 2$ til $\ln 4$ er det $(4-4\ln 2)-(2-2\ln 2)=2-2\ln 2$.`,
        D`Til sammen: $2\ln 2-1+2-2\ln 2=1$. Alle logaritmene forsvant. Slikt hender oftere på eksamen enn i livet.`] },
      { f: areal({ x: [-.5, 1.7], y: [-1.6, 2.6], steg: .5, stegY: 1, b: 360, h: 230, f: [{ f: x => Math.exp(x) - 2 }], flate: { f: x => Math.exp(x) - 2, a: 0, b: Math.log(4), farge: "bla", todelt: true } }), t: D`$f(x)=e^x-2$. Det røde og det blå arealet er 1 til sammen, mens integralet er $3-4\ln 2\approx 0,23$.` },
      D`### Kontroller uten fasit
      Et integral er omtrent gjennomsnittshøyden ganger bredden. Tegn en rask skisse, gjett høyden, og gang. For $\int_1^3\left(x^2-\frac{6}{x^2}\right)dx$ går høyden fra $-5$ til $8,3$, og bredden er 2. Et svar på 4,7 er rimelig, mens 47 er det ikke.

      Den andre kontrollen er å derivere. Den tredje er enheter. Bruker du alle tre, er det vanskelig å levere et galt svar uten å merke det. Legg også merke til fortegnet. Er grafen over aksen i hele intervallet, og du får et negativt tall, har du byttet om grensene eller mistet en parentes. Da er det bedre å finne feilen enn å stryke minustegnet.

      ### Når du skal forklare
      Blir du bedt om å gjøre rede for fundamentalteoremet, holder det ikke å skrive opp formelen. Vis at du kjenner de *to* ideene, summen og den antideriverte, og si hvorfor de henger sammen. Et godt svar har tre deler: Hva $A(x)$ er, hvorfor den nye stripen er omtrent $f(x)\cdot h$, og hvorfor det gir $A'(x)=f(x)$. Tegn figuren. Den gjør halve jobben. Til slutt sier du hva det kan brukes til: Vi slipper å regne ut en grenseverdi hver gang.

      Mange lærere spør dessuten hva resultatet *betyr* i en situasjon. Øv på å si det med vanlige ord: Integralet av nye medlemmer per måned fra januar til juni er hvor mange flere medlemmer foreningen har i juni enn i januar. Klarer du ikke setningen, er det enhetene du skal se på.

      Pass også på forutsetningen. Teoremet krever at funksjonen er kontinuerlig i hele intervallet. Er det et hull eller en loddrett asymptote mellom grensene, kan regnestykket gi et pent tall som ikke betyr noe.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $\int_0^1(6x^2-4x+1)\,dx$.`, svar: D`$\left[2x^3-2x^2+x\right]_0^1=1$` },
      { grad: 2, sp: UTEN + D`Regn ut $\int_1^4\frac{x+2}{\sqrt x}\,dx$.`, svar: D`$\int_1^4\left(x^{1/2}+2x^{-1/2}\right)dx=\left[\frac{2}{3}x^{3/2}+4x^{1/2}\right]_1^4=\frac{16}{3}+8-\frac{2}{3}-4=\frac{26}{3}$` },
      { grad: 2, sp: UTEN + D`Finn $f(x)$ når $f'(x)=4e^{2x}+1$ og $f(0)=5$.`, svar: D`$f(x)=2e^{2x}+x+C$, og $2+C=5$ gir $C=3$.` },
      { grad: 3, sp: UTEN + D`Finn arealet av området mellom $f(x)=x^2$ og $g(x)=8-x^2$.`, svar: D`Skjæring i $x=\pm 2$. $\int_{-2}^{2}(8-2x^2)\,dx=\left[8x-\frac{2x^3}{3}\right]_{-2}^{2}=\frac{64}{3}$` },
      { grad: 3, sp: "Forklar hva programmet regner ut, og hva utskriften omtrent må bli.", f: kode(["s = 0", "dx = 0.01", "for i in range(300):", "    x = i * dx", "    s = s + (2 * x + 1) * dx", "print(s)"]), svar: D`En venstresum for $\int_0^3(2x+1)\,dx=\left[x^2+x\right]_0^3=12$. Funksjonen stiger, så utskriften blir litt under 12 (nøyaktig 11,97).` },
      { grad: 4, sp: UTEN + D`Bestem $a>0$ slik at arealet mellom $f(x)=a-x^2$ og $x$-aksen blir 36.`, svar: D`Nullpunktene er $\pm\sqrt a$. Arealet er $\frac{4}{3}a\sqrt a=36$. Da er $a\sqrt a=27$, så $a=9$.` },
      { grad: 4, sp: MED + D`Vannstanden i et magasin endrer seg med $h'(t)=2t-\frac{1}{4}t^2$ cm per uke i de 12 første ukene etter 1. april. Når er vannstanden høyest, og hvor mye høyere er den da enn ved start? Hva har endringen vært etter 12 uker?`, svar: D`$h'(t)=0$ for $t=8$ (pluss før, minus etter). $\int_0^8 h'(t)\,dt=64-\frac{512}{12}\approx 21,3$ cm. Etter 12 uker: $144-\frac{1728}{12}=0$. Vannstanden er tilbake der den startet.` },
      { grad: 5, sp: D`La $g(x)=\int_0^x f(t)\,dt$ der $f$ er kontinuerlig og positiv. Avgjør om påstandene alltid er riktige, og begrunn: a) $g$ er voksende for $x>0$. b) $g$ går mot uendelig når $x\to\infty$. c) Er $f$ avtakende, krummer grafen til $g$ nedover.`, svar: svar(D`Riktig, for $g'(x)=f(x)>0$.`, D`Galt. $f(t)=e^{-t}$ gir $g(x)=1-e^{-x}$, som aldri passerer 1.`, D`Riktig. $g'=f$ er avtakende, og da er grafen til $g$ krum nedover.`) }
    ] }
  ],
  sam: [
    D`$\int_a^b f(x)\,dx$ er grenseverdien av $\sum f(x_i)\cdot\Delta x$. Areal under aksen teller negativt.`,
    D`Antiderivasjon er derivasjon baklengs. Husk $C$, og del på $k$ i $\int e^{kx}\,dx=\frac{1}{k}e^{kx}+C$.`,
    D`**Fundamentalteoremet:** Er $A(x)=\int_a^x f(t)\,dt$, er $A'(x)=f(x)$. Derfor er $\int_a^b f(x)\,dx=F(b)-F(a)$.`,
    "Areal mellom grafer: øverste minus nederste. Del opp der grafene krysser hverandre.",
    "Integralet av en endringsfart er den samlede endringen. Legg til startverdien hvis du vil vite hvor mye det er."],
  samf: areal({ x: [0, 21], y: [0, 15.5], steg: 5, stegY: 5, b: 420, h: 210, xnavn: "t", ynavn: "", f: [{ f: paam, fra: 0, til: 20.5 }], sum: { f: paam, a: 0, b: 20, n: 10, type: "m", farge: "gronn" } }) }
])];
}
