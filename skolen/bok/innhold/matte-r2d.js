/* Matte R2, kapittel 4: Integrasjonsmetoder. Hode og hjelpere står i matte-r2.js. Trigonometriske integraler venter til kapittel 7. */
{
const { D, tx, n1, abc, svar, cas, graf, areal, UTEN, MED } = BOKER["matte-r2"].hj;
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 4 */
{ navn: "Integrasjonsmetoder", laer: [
    "Bruke substitusjon, også i bestemte integraler med nye grenser",
    "Bruke delvis integrasjon, og velge hvilken faktor som skal deriveres",
    "Dele en brøk opp i delbrøker og integrere den",
    "Kjenne igjen hvilken metode et integral trenger",
    "Utlede substitusjon og delvis integrasjon fra derivasjonsreglene"],
  inn: [
    D`Etter en sprengning i en tunnel er lufta full av gass og støv. Ingen får gå inn til fronten før viftene har blåst det ut. Tenk deg en måler et stykke bak fronten. Først øker konsentrasjonen, fordi gassen kommer drivende. Så minker den, fordi frisk luft følger etter. En enkel modell for det måleren viser, er

    $$g(t)=12t\cdot e^{-\frac{t}{6}}$$

    der $t$ er minutter etter sprengningen og $g$ er milliondeler gass i lufta. (Modellen er vår, laget for å ligne på formen.)`,
    { f: areal({ x: [0, 40], y: [0, 30], steg: 5, stegY: 5, b: 380, h: 220, xnavn: "min", ynavn: "milliondeler", f: [{ f: t => 12 * t * Math.exp(-t / 6), navn: "g", navnX: 9, farge: "bla" }], flate: { f: t => 12 * t * Math.exp(-t / 6), a: 0, b: 40, farge: "bla", o: .2 } }), t: D`Toppen kommer etter 6 minutter. Arealet under grafen er den samlede dosen måleren har vært utsatt for.` },
    D`Hvor mye gass passerer måleren *i alt*? Fra forrige kapittel vet vi at svaret er arealet under grafen, altså $\int g(t)\,dt$. Men finn en antiderivert! Funksjonen er et produkt av $t$ og en eksponentialfunksjon, og vi har ingen regel for produkter.

    Vi har derivasjonsregler for produkter og sammensatte funksjoner. Leser vi dem baklengs, får vi to metoder som løser de fleste integralene i dette faget. Den tredje metoden i kapitlet er ren algebra: å dele en brøk i biter vi kan fra før.`
  ],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Substitusjon", ferd: ["m13-substitusjon"], antall: [1, 2, 1, 2, 1], inn: [
      D`Deriverer vi $\frac{1}{5}(x^2+1)^5$ med kjerneregelen, får vi $(x^2+1)^4\cdot 2x$. Den som får $\int 2x(x^2+1)^4\,dx$ i hånda, må altså kjenne igjen to ting: en *kjerne* $u=x^2+1$, og den deriverte av kjernen, $2x$, som ganges med. Da er det bare den ytre funksjonen $u^4$ som skal integreres.`,
      { regel: D`Når $f$ og $u'$ er kontinuerlige, er

        $$\int f(u(x))\cdot u'(x)\,dx=\int f(u)\,du$$

        I praksis setter vi $u=u(x)$, bytter ut $u'(x)\,dx$ med $du$, integrerer med hensyn på $u$ og setter tilbake.`, navn: "Integrasjon ved substitusjon" },
      { eks: D`Vis at regelen stemmer.`, navn: "Bevis", los: [
        D`La $F$ være en antiderivert til $f$, altså $F'(u)=f(u)$. Høyre side er da $F(u)+C$, der $u=u(x)$.`,
        D`Vi deriverer $F(u(x))$ med kjerneregelen: $\left(F(u(x))\right)'=F'(u(x))\cdot u'(x)=f(u(x))\cdot u'(x)$.`,
        D`Det er nettopp integranden på venstre side. Altså er $F(u(x))+C$ svaret også der.`] },
      D`Regelen er kjerneregelen lest fra høyre mot venstre, verken mer eller mindre. Skrivemåten $du=u'(x)\,dx$ er et regnskap som sørger for at vi ikke mister den deriverte av kjernen på vegen.`,
      { eks: D`Finn $\int 2x(x^2+1)^4\,dx$.`, navn: "Kjernen og den deriverte er der", los: [
        D`$u=x^2+1$ gir $du=2x\,dx$.`,
        D`$\int u^4\,du=\frac{u^5}{5}+C=\frac{(x^2+1)^5}{5}+C$`] },
      { eks: D`Finn $\int\frac{6x^2}{x^3+2}\,dx$.`, navn: "Nesten den deriverte", los: [
        D`$u=x^3+2$ gir $du=3x^2\,dx$. Vi har $6x^2\,dx$, og det er $2\,du$.`,
        D`$\int\frac{2}{u}\,du=2\ln|u|+C=2\ln|x^3+2|+C$`,
        D`En konstant faktor som mangler eller er for stor, er aldri et problem. Den kan settes utenfor. En *variabel* faktor kan ikke det.`] },
      D`### Å finne kjernen
      Let etter noe som står *inni* noe annet: i en parentes med eksponent, under et rottegn, i en eksponent eller i en nevner. Prøv det som $u$, deriver, og se om resten av integranden er $u'$ ganget med et tall. Er den ikke det, prøver du en annen kjerne. Ingen ser alltid riktig valg ved første forsøk, og et mislykket forsøk koster bare en linje.

      Etter byttet skal *alt* være uttrykt med $u$. Står det både $x$ og $u$ i integralet, er du ikke ferdig med å bytte.

      ### Bestemte integraler: ta med grensene
      I et bestemt integral er grensene verdier av $x$. Bytter vi variabel, må grensene byttes også. Da slipper vi til gjengjeld å gå tilbake til $x$.`,
      { eks: D`Regn ut $\int_0^2 x\,e^{-x^2}\,dx$.`, navn: "Nye grenser", los: [
        D`$u=-x^2$ gir $du=-2x\,dx$, altså $x\,dx=-\frac{1}{2}\,du$.`,
        D`Når $x=0$, er $u=0$. Når $x=2$, er $u=-4$.`,
        D`$-\frac{1}{2}\int_0^{-4}e^u\,du=-\frac{1}{2}\left[e^u\right]_0^{-4}=-\frac{1}{2}(e^{-4}-1)=\frac{1-e^{-4}}{2}\approx 0,49$`,
        D`At den «øvre» grensen er mindre enn den «nedre», gjør ingenting. Regelen $\int_a^b=-\int_b^a$ tar seg av fortegnet.`] },
      { rad: [{ f: areal({ x: [0, 3], y: [0, 1], stegY: .2, b: 300, h: 210, f: [{ f: x => x * Math.exp(-x * x), farge: "bla" }], flate: { f: x => x * Math.exp(-x * x), a: 0, b: 2, farge: "bla", o: .3 } }), t: D`$x\,e^{-x^2}$ fra $x=0$ til $x=2$` }, { f: areal({ x: [0, 5], y: [0, 1], stegY: .2, b: 300, h: 210, xnavn: "w", f: [{ f: x => .5 * Math.exp(-x), farge: "oransje" }], flate: { f: x => .5 * Math.exp(-x), a: 0, b: 4, farge: "oransje", o: .35 } }), t: D`$\frac{1}{2}e^{-w}$ fra $w=0$ til $w=4$` }], t: D`Med $w=x^2$ blir den ene flaten til den andre. Formen er helt forskjellig, men arealet er det samme: 0,49.` },
      D`### Når kjernen må løses for x
      Noen ganger er ikke den deriverte av kjernen til stede, men substitusjonen hjelper likevel, fordi resten kan uttrykkes med $u$.`,
      { eks: D`Regn ut $\int_0^3 x\sqrt{x+1}\,dx$.`, navn: "Bytt ut alt", los: [
        D`$u=x+1$ gir $du=dx$ og $x=u-1$. Grensene blir 1 og 4.`,
        D`$\int_1^4(u-1)\sqrt{u}\,du=\int_1^4\left(u^{\frac{3}{2}}-u^{\frac{1}{2}}\right)du$`,
        D`$=\left[\frac{2}{5}u^{\frac{5}{2}}-\frac{2}{3}u^{\frac{3}{2}}\right]_1^4=\left(\frac{64}{5}-\frac{16}{3}\right)-\left(\frac{2}{5}-\frac{2}{3}\right)=\frac{62}{5}-\frac{14}{3}=\frac{116}{15}$`,
        D`Rotleddet $\sqrt{x+1}$ kunne ikke ganges ut. Rotleddet $\sqrt{u}$ kan ganges inn i parentesen. Det var hele gevinsten.`] },
      D`To spesialtilfeller er så vanlige at de er verdt å kunne. Er kjernen lineær og $k\neq 0$, får vi $\int f(kx+m)\,dx=\frac{1}{k}F(kx+m)+C$. Og står den deriverte av nevneren i telleren, er $\int\frac{u'(x)}{u(x)}\,dx=\ln|u(x)|+C$. Begge følger rett av regelen.`,
      { feil: D`$\int e^{x^2}\,dx=\frac{1}{2x}e^{x^2}+C$, for den deriverte av kjernen er $2x$.`, rett: D`Å dele på den deriverte av kjernen er bare lov når den er en konstant. Deriver svaret med produktregelen, så kommer det et ekstra ledd. Her mangler faktoren $2x$ i integranden, og da finnes det ingen formel med de vanlige funksjonene.` },
      { feil: D`$\int_0^2 2x(x^2+1)^3\,dx=\int_0^2 u^3\,du=4$`, rett: D`Grensene 0 og 2 er verdier av $x$. For $u=x^2+1$ er grensene 1 og 5: $\int_1^5 u^3\,du=\left[\frac{u^4}{4}\right]_1^5=\frac{625-1}{4}=156$.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + D`Velg en kjerne $u$, og skriv opp $du$.`, D`$\int 3x^2(x^3-4)^6\,dx$`, D`$\int\frac{2x+3}{x^2+3x+5}\,dx$`, D`$\int\frac{(\ln x)^3}{x}\,dx$`), svar: svar(D`$u=x^3-4$ og $du=3x^2\,dx$`, D`$u=x^2+3x+5$ og $du=(2x+3)\,dx$`, D`$u=\ln(x)$ og $du=\frac{1}{x}\,dx$`) },
      { grad: 2, sp: UTEN + D`Finn de tre integralene i forrige oppgave.`, svar: svar(D`$\frac{(x^3-4)^7}{7}+C$`, D`$\ln(x^2+3x+5)+C$. Uttrykket er alltid positivt, så tallverditegn trengs ikke.`, D`$\frac{(\ln x)^4}{4}+C$`) },
      { grad: 3, sp: UTEN + D`Regn ut $\int_0^4\frac{x}{\sqrt{x^2+9}}\,dx$ med substitusjon og nye grenser.`, svar: D`$u=x^2+9$ gir $x\,dx=\frac{1}{2}du$ og grensene 9 og 25. $\frac{1}{2}\int_9^{25}u^{-\frac{1}{2}}\,du=\left[\sqrt{u}\right]_9^{25}=5-3=2$.` },
      { grad: 4, sp: UTEN + D`Regn ut $\int_0^3\frac{4x}{x^2+1}\,dx$ eksakt, og skriv svaret som én logaritme.`, svar: D`$u=x^2+1$ gir $4x\,dx=2\,du$ og grensene 1 og 10. $\left[2\ln(u)\right]_1^{10}=2\ln(10)=\ln(100)$.` },
      { grad: 4, sp: D`Iben løser $\int(2x+1)\cdot 2\,dx$ med $u=2x+1$ og får $\frac{(2x+1)^2}{2}+C$. Tobias ganger ut og får $2x^2+2x+C$. Vis at begge har rett.`, svar: D`$\frac{(2x+1)^2}{2}=\frac{4x^2+4x+1}{2}=2x^2+2x+\frac{1}{2}$. Svarene skiller seg med en konstant.` },
      { grad: 5, sp: D`Bruk en substitusjon til å vise at $\int_0^a f(x)\,dx=\int_0^a f(a-x)\,dx$. Bruk det til å finne $\int_0^2\frac{x^2}{x^2+(2-x)^2}\,dx$ uten å finne noen antiderivert.`, svar: D`$u=a-x$ gir $du=-dx$, og grensene 0 og $a$ blir $a$ og 0. $\int_0^a f(a-x)\,dx=-\int_a^0 f(u)\,du=\int_0^a f(u)\,du$. Kall integralet $I$. Etter regelen er også $I=\int_0^2\frac{(2-x)^2}{(2-x)^2+x^2}\,dx$. Legger vi sammen de to, blir integranden 1, så $2I=2$ og $I=1$.` }
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Delvis integrasjon", ferd: ["m13-delvis"], antall: [1, 2, 1, 1, 1], inn: [
      D`Produktregelen sier at $(u\cdot v)'=u'v+uv'$. Integrerer vi begge sidene, står det $uv$ på venstre side og summen av to integraler på høyre. Det betyr at vi kan *bytte* det ene integralet mot det andre.`,
      { regel: D`Når $u'$ og $v'$ er kontinuerlige, er

        $$\int u\cdot v'\,dx=u\cdot v-\int u'\cdot v\,dx$$

        For bestemte integraler: $\int_a^b u\,v'\,dx=\left[u\,v\right]_a^b-\int_a^b u'\,v\,dx$.`, navn: "Delvis integrasjon" },
      { eks: D`Vis at regelen stemmer.`, navn: "Bevis", los: [
        D`Produktregelen: $(uv)'=u'v+uv'$, altså $uv'=(uv)'-u'v$.`,
        D`Vi integrerer ledd for ledd. En antiderivert til $(uv)'$ er $uv$, så $\int uv'\,dx=uv-\int u'v\,dx$.`] },
      D`Navnet passer godt: Vi integrerer bare *en del* av uttrykket, faktoren $v'$. Prisen er et nytt integral. Metoden lønner seg derfor bare når $u'v$ er enklere enn $uv'$. Kunsten er å velge hvilken faktor som skal deriveres.`,
      { eks: D`Finn $\int x\,e^{2x}\,dx$.`, navn: "La potensen forsvinne", los: [
        D`Vi velger $u=x$, for da blir $u'=1$. Da må $v'=e^{2x}$, så $v=\frac{1}{2}e^{2x}$.`,
        D`$\int x\,e^{2x}\,dx=\frac{1}{2}x\,e^{2x}-\int\frac{1}{2}e^{2x}\,dx=\frac{1}{2}x\,e^{2x}-\frac{1}{4}e^{2x}+C$`,
        D`Kontroll: $\frac{1}{2}e^{2x}+x\,e^{2x}-\frac{1}{2}e^{2x}=x\,e^{2x}$.`,
        D`Hadde vi valgt $u=e^{2x}$ og $v'=x$, ville det nye integralet inneholdt $x^2e^{2x}$, og vi hadde gått feil veg.`] },
      D`En huskeregel holder langt: La en potens av $x$ være $u$ når den andre faktoren er en eksponentialfunksjon, for eksponentialfunksjoner blir ikke verre av å integreres, mens potensen blir enklere av å deriveres. Er den andre faktoren en logaritme, snur vi: Da er logaritmen $u$. Regelen er ikke en lov. Den riktige prøven er alltid om det *nye* integralet ble lettere enn det gamle.

      Nå kan vi løse integralet fra starten av kapitlet.`,
      { eks: D`Måleren i tunnelen viste $g(t)=12t\cdot e^{-\frac{t}{6}}$ milliondeler etter $t$ minutter. Finn $\int_0^{60}g(t)\,dt$ og gjennomsnittet den første timen.`, navn: "Dosen", los: [
        D`$u=12t$ gir $u'=12$, og $v'=e^{-\frac{t}{6}}$ gir $v=-6e^{-\frac{t}{6}}$.`,
        D`$\int g(t)\,dt=-72t\,e^{-\frac{t}{6}}+\int 72\,e^{-\frac{t}{6}}\,dt=-72t\,e^{-\frac{t}{6}}-432\,e^{-\frac{t}{6}}+C$`,
        D`$\left[-72(t+6)e^{-\frac{t}{6}}\right]_0^{60}=432-4752e^{-10}\approx 431,8$`,
        D`Enheten er milliondeler ganger minutter. Gjennomsnittet den første timen er $\frac{431,8}{60}\approx 7,2$ milliondeler, enda toppen var på $\frac{72}{e}\approx 26,5$.`] },
      D`Merk at gjennomsnittet synker hvis vi venter lenger, mens dosen nesten ikke endrer seg. Etter en time er alt som betyr noe, alt kommet. Leddet $4752e^{-10}$ er omtrent 0,2, og det er hele resten.

      ### Logaritmer: velg den som u
      Det finnes ingen enkel regel for $\int\ln(x)\,dx$. Men den *deriverte* av $\ln(x)$ er enkel. Da må logaritmen være $u$, selv når det ikke ser ut til å være noen annen faktor.`,
      { eks: D`Regn ut $\int_1^e\ln(x)\,dx$.`, navn: "En usynlig faktor", los: [
        D`Vi skriver $\ln(x)\cdot 1$ og velger $u=\ln(x)$ og $v'=1$. Da er $u'=\frac{1}{x}$ og $v=x$.`,
        D`$\int\ln(x)\,dx=x\ln(x)-\int\frac{1}{x}\cdot x\,dx=x\ln(x)-x+C$`,
        D`$\left[x\ln(x)-x\right]_1^e=(e-e)-(0-1)=1$`] },
      { f: areal({ x: [0, 4], y: [0, 2], stegY: 1, b: 380, h: 210, f: [{ f: x => Math.log(x), fra: 1, til: 4, navn: "y = ln(x)", navnX: 3.5, farge: "bla" }], flate: { f: x => Math.log(x), a: 1, b: Math.E, farge: "bla", o: .35 } }, M => { let q = `M${n1(M.X(0))} ${n1(M.Y(0))}`; for (let i = 0; i <= 30; i++) { const y = i / 30; q += ` L${n1(M.X(Math.exp(y)))} ${n1(M.Y(y))}`; } return `<path d="${q} L${n1(M.X(0))} ${n1(M.Y(1))} Z" fill="${FARGE.oransje}" fill-opacity=".3" stroke="none"/><path d="M${n1(M.X(0))} ${n1(M.Y(1))} H${n1(M.X(Math.E))} V${n1(M.Y(0))}" fill="none" stroke="${FARGE.ink}" stroke-width="2" stroke-dasharray="6 4"/>` + tx(M.X(.85), M.Y(.5) + 5, "∫ v du", { s: 16, f: "oransje" }) + tx(M.X(2.2), M.Y(.3) + 5, "∫ u dv", { s: 16, f: "bla" }) + tx(M.X(Math.E) + 4, M.Y(0) + 32, "e", { s: 15 }); }).replace(/viewBox="0 0 380 (\d+)"/, (m, h) => `viewBox="0 0 380 ${+h + 16}"`), t: D`Regelen som figur. Rektangelet har areal $u\cdot v=1\cdot e$. Den oransje delen er arealet mellom grafen og $y$-aksen, $\int_0^1 e^y\,dy=e-1$. Da er det 1 igjen til den blå.` },
      D`### To ganger på rad
      Står det $x^2$ i stedet for $x$, må potensen deriveres to ganger før den er borte. Da bruker vi metoden to ganger, med samme rollefordeling begge gangene. Bytter du roller i andre runde, kommer du tilbake dit du startet.`,
      { eks: D`Regn ut $\int_0^1 x^2e^x\,dx$.`, navn: "To runder", los: [
        D`Runde 1: $u=x^2$ og $v'=e^x$ gir $\int x^2e^x\,dx=x^2e^x-\int 2x\,e^x\,dx$.`,
        D`Runde 2: $\int 2x\,e^x\,dx=2x\,e^x-\int 2e^x\,dx=2x\,e^x-2e^x+C$.`,
        D`Til sammen: $\int x^2e^x\,dx=x^2e^x-2x\,e^x+2e^x+C=(x^2-2x+2)e^x+C$. (Fortegnet foran $C$ spiller ingen rolle.)`,
        D`$\left[(x^2-2x+2)e^x\right]_0^1=e-2\approx 0,72$`] },
      { feil: D`$\int x\,e^x\,dx=x\,e^x-e^x$ og $\int x\,e^{-x}\,dx=x\,e^{-x}-e^{-x}$.`, rett: D`I det andre er $v=-e^{-x}$, og minustegnet skal med *begge* stedene: $-x\,e^{-x}-\int(-e^{-x})\,dx=-x\,e^{-x}-e^{-x}+C$. (Og i det første mangler $C$.) Skriv opp $u$, $u'$, $v'$ og $v$ i en liten firkant før du setter inn. Det tar ti sekunder.` },
      { tenk: D`Hvorfor kan vi velge $v=\frac{1}{2}e^{2x}$ uten å ta med en konstant?`, svar: D`En hvilken som helst antiderivert duger. Med $v+K$ får vi leddet $uK$ i tillegg først, og så trekkes $\int u'K\,dx=uK$ fra igjen. $K$ faller bort. Noen ganger er det til og med lurt å velge $K$ slik at det nye integralet blir enklere.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + D`Hvilken faktor vil du velge som $u$? Begrunn.`, D`$\int x\,e^{5x}\,dx$`, D`$\int x^3\ln(x)\,dx$`, D`$\int(2x+1)e^x\,dx$`), svar: svar(D`$u=x$, for da blir $u'=1$.`, D`$u=\ln(x)$, for vi kan derivere den, men ikke integrere den direkte.`, D`$u=2x+1$, for da blir $u'=2$.`) },
      { grad: 2, sp: UTEN + D`Finn de tre integralene i forrige oppgave.`, svar: svar(D`$\frac{1}{5}x\,e^{5x}-\frac{1}{25}e^{5x}+C$`, D`$\frac{x^4}{4}\ln(x)-\frac{x^4}{16}+C$`, D`$(2x+1)e^x-2e^x+C=(2x-1)e^x+C$`) },
      { grad: 2, sp: UTEN + D`Regn ut $\int_1^e x\ln(x)\,dx$ eksakt.`, svar: D`$\left[\frac{x^2}{2}\ln(x)-\frac{x^2}{4}\right]_1^e=\frac{e^2}{4}+\frac{1}{4}=\frac{e^2+1}{4}$` },
      { grad: 3, sp: UTEN + D`Finn arealet mellom grafen til $f(x)=x\,e^{-\frac{x}{2}}$ og $x$-aksen fra $x=0$ til $x=6$.`, svar: D`$u=x$ og $v=-2e^{-\frac{x}{2}}$. En antiderivert er $-(2x+4)e^{-\frac{x}{2}}$. Arealet er $4-16e^{-3}\approx 3,20$.` },
      { grad: 4, sp: UTEN + D`Vis at $\int_1^e(\ln x)^2\,dx=e-2$.`, svar: D`$u=(\ln x)^2$ og $v'=1$ gir $x(\ln x)^2-\int 2\ln(x)\,dx$, som er $x(\ln x)^2-2x\ln(x)+2x$. Med grensene: $(e-2e+2e)-2=e-2$.` },
      { grad: 5, sp: D`La $I_n=\int_0^1 x^ne^x\,dx$. Vis at $I_n=e-n\cdot I_{n-1}$ for $n\geq 1$, og bruk det til å finne $I_3$. Forklar uten å regne ut integralet hvorfor $I_n\to 0$ når $n\to\infty$.`, svar: D`$u=x^n$ og $v'=e^x$ gir $\left[x^ne^x\right]_0^1$ minus $n\int_0^1 x^{n-1}e^x\,dx$, altså $I_n=e-n\,I_{n-1}$. $I_0=e-1$, $I_1=1$, $I_2=e-2$ og $I_3=e-3(e-2)=6-2e\approx 0,56$. På $[0, 1]$ er $0\leq x^ne^x\leq e\cdot x^n$, og $\int_0^1 e\,x^n\,dx=\frac{e}{n+1}$, som går mot null.` }
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Delbrøkoppspalting", ferd: ["m13-delbrok"], antall: [1, 1, 1, 1, 1], inn: [
      D`Å legge sammen to brøker er greit: $\frac{2}{x+1}+\frac{3}{x-2}=\frac{2(x-2)+3(x+1)}{(x+1)(x-2)}=\frac{5x-1}{x^2-x-2}$. Skal vi integrere, er det venstre side vi vil ha. De to små brøkene kan vi, for $\int\frac{A}{x-a}\,dx=A\ln|x-a|+C$. Den store kan vi ikke.

      **Delbrøkoppspalting** er å gå baklengs: å finne de små brøkene når vi har den store.`,
      { f: areal({ x: [-5, 6], y: [-8, 8], steg: 1, stegY: 2, b: 400, h: 270, f: [{ f: x => 2 / (x + 1), til: -1.02, farge: "gronn", stiplet: true }, { f: x => 2 / (x + 1), fra: -.98, farge: "gronn", stiplet: true }, { f: x => 3 / (x - 2), til: 1.98, farge: "oransje", stiplet: true }, { f: x => 3 / (x - 2), fra: 2.02, farge: "oransje", stiplet: true }, { f: x => (5 * x - 1) / (x * x - x - 2), til: -1.02, farge: "bla" }, { f: x => (5 * x - 1) / (x * x - x - 2), fra: -.98, til: 1.98, farge: "bla" }, { f: x => (5 * x - 1) / (x * x - x - 2), fra: 2.02, farge: "bla" }], linje: [{ x1: -1, y1: -8, x2: -1, y2: 8, farge: "graa", stiplet: true }, { x1: 2, y1: -8, x2: 2, y2: 8, farge: "graa", stiplet: true }] }), t: D`Den blå grafen er $\frac{5x-1}{x^2-x-2}$. Den er summen av de to stiplede. Nær $x=-1$ er det nesten bare den grønne som teller, nær $x=2$ nesten bare den oransje.` },
      { regel: D`Er graden til telleren *lavere* enn graden til nevneren, og har nevneren ulike nullpunkter $a$ og $b$, finnes det tall $A$ og $B$ slik at

        $$\frac{p(x)}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}$$

        Med tre ulike nullpunkter får vi tre delbrøker, og så videre.`, navn: "Delbrøker" },
      { eks: D`Finn $\int\frac{5x-1}{x^2-x-2}\,dx$.`, navn: "Velg lure x-verdier", los: [
        D`Nevneren er $(x+1)(x-2)$. Vi setter $\frac{5x-1}{(x+1)(x-2)}=\frac{A}{x+1}+\frac{B}{x-2}$.`,
        D`Vi ganger med fellesnevneren: $5x-1=A(x-2)+B(x+1)$.`,
        D`Likheten gjelder for alle $x$ unntatt $-1$ og 2. Men begge sider er polynomer, og da gjelder den også der. Vi kan altså velge de $x$-verdiene som gjør et ledd til null.`,
        D`$x=2$: $9=3B$, så $B=3$. $x=-1$: $-6=-3A$, så $A=2$.`,
        D`$\int\left(\frac{2}{x+1}+\frac{3}{x-2}\right)dx=2\ln|x+1|+3\ln|x-2|+C$`] },
      D`Den tredje linja er verdt å tenke over. To polynomer som er like for alle $x$ unntatt to verdier, må være like overalt, for forskjellen mellom dem er et polynom med uendelig mange nullpunkter, og det er bare nullpolynomet. Uten den begrunnelsen har vi satt inn verdier der den opprinnelige brøken ikke finnes.

      Vi kan også finne $A$ og $B$ ved å sammenligne leddene. Høyre side er $(A+B)x+(B-2A)$. Skal den være lik $5x-1$ for alle $x$, må $A+B=5$ og $B-2A=-1$. Trekker vi den andre likningen fra den første, får vi $3A=6$. Metoden gir et likningssett og er litt lengre, men den virker også når nevneren ikke har pene nullpunkter, og den er en god kontroll.

      ### Sjekk graden først
      Er graden til telleren like høy som eller høyere enn graden til nevneren, må vi dele først. Ellers finnes det ingen $A$ og $B$ som passer.`,
      { eks: D`Finn $\int\frac{x^2+3}{x^2-1}\,dx$.`, navn: "Polynomdivisjon først", los: [
        D`Gradene er like. $\frac{x^2+3}{x^2-1}=\frac{(x^2-1)+4}{x^2-1}=1+\frac{4}{x^2-1}$.`,
        D`$\frac{4}{(x-1)(x+1)}=\frac{A}{x-1}+\frac{B}{x+1}$ gir $4=A(x+1)+B(x-1)$. $x=1$ gir $A=2$, og $x=-1$ gir $B=-2$.`,
        D`$\int\left(1+\frac{2}{x-1}-\frac{2}{x+1}\right)dx=x+2\ln|x-1|-2\ln|x+1|+C$`] },
      { eks: D`Regn ut $\int_2^3\frac{1}{x^2-1}\,dx$ eksakt.`, navn: "Med grenser", los: [
        D`$\frac{1}{x^2-1}=\frac{1}{2}\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$`,
        D`$\frac{1}{2}\left[\ln(x-1)-\ln(x+1)\right]_2^3=\frac{1}{2}\left[\ln\left(\frac{x-1}{x+1}\right)\right]_2^3$. Begge uttrykkene er positive, så tallverditegnene kan sløyfes.`,
        D`$=\frac{1}{2}\left(\ln\left(\frac{1}{2}\right)-\ln\left(\frac{1}{3}\right)\right)=\frac{1}{2}\ln\left(\frac{3}{2}\right)\approx 0,20$`] },
      D`Å samle logaritmene med $\ln(a)-\ln(b)=\ln\left(\frac{a}{b}\right)$ gjør nesten alltid slike svar penere og lettere å kontrollere. Se også på intervallet: Integranden er ikke definert i $\pm 1$, så grensene 0 og 3 ville vært ulovlige her, selv om formelen fint gir et tall da også.

      ### Et integral du får bruk for
      I kapittel 10 møter vi vekst som bremses av en øvre grense $B$. Da trenger vi $\int\frac{1}{y(B-y)}\,dy$. Oppsettet $1=a(B-y)+b\,y$ gir $a=\frac{1}{B}$ når $y=0$ og $b=\frac{1}{B}$ når $y=B$, så

      $$\frac{1}{y(B-y)}=\frac{1}{B}\left(\frac{1}{y}+\frac{1}{B-y}\right)$$

      Pass på fortegnet når den andre brøken integreres: $\int\frac{1}{B-y}\,dy=-\ln|B-y|+C$, for kjernen $B-y$ har den deriverte $-1$.`,
      { feil: D`$\frac{x^2}{x^2-4}=\frac{A}{x-2}+\frac{B}{x+2}$, som gir $A=1$ og $B=-1$.`, rett: D`Sett inn $x=0$: Venstre side er 0, høyre side er $-\frac{1}{2}-\frac{1}{2}=-1$. Det passer ikke. Gradene er like, så 1-tallet fra divisjonen mangler: $\frac{x^2}{x^2-4}=1+\frac{1}{x-2}-\frac{1}{x+2}$. En slik kontroll med ett tall bør du alltid ta.` },
      { feil: D`$\int\frac{1}{x^2-1}\,dx=\ln|x^2-1|+C$`, rett: D`Regelen $\int\frac{u'}{u}\,dx=\ln|u|+C$ krever at telleren er den *deriverte* av nevneren. Her måtte det stått $2x$ i telleren. Med 1 i telleren trengs delbrøker.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + D`Finn $A$ og $B$.`, D`$\frac{7x+1}{(x-1)(x+3)}=\frac{A}{x-1}+\frac{B}{x+3}$`, D`$\frac{6}{x(x-3)}=\frac{A}{x}+\frac{B}{x-3}$`), svar: svar(D`$x=1$: $8=4A$, $A=2$. $x=-3$: $-20=-4B$, $B=5$.`, D`$x=0$: $6=-3A$, $A=-2$. $x=3$: $6=3B$, $B=2$.`) },
      { grad: 2, sp: UTEN + D`Finn de ubestemte integralene av de to brøkene i forrige oppgave.`, svar: svar(D`$2\ln|x-1|+5\ln|x+3|+C$`, D`$-2\ln|x|+2\ln|x-3|+C=2\ln\left|\frac{x-3}{x}\right|+C$`) },
      { grad: 3, sp: UTEN + D`Regn ut $\int_4^6\frac{2x-5}{x^2-5x+6}\,dx$ på to måter: med delbrøker og med substitusjon.`, svar: D`Delbrøker: $\frac{1}{x-2}+\frac{1}{x-3}$ gir $\left[\ln(x-2)+\ln(x-3)\right]_4^6=\ln(12)-\ln(2)=\ln(6)$. Substitusjon: $u=x^2-5x+6$ har $u'=2x-5$, og grensene blir 2 og 12. $\ln(12)-\ln(2)=\ln(6)$. Se etter $\frac{u'}{u}$ før du begynner med delbrøker.` },
      { grad: 4, sp: UTEN + D`Finn $\int\frac{x^3+x}{x^2-1}\,dx$.`, svar: D`Divisjon: $x^3+x=x(x^2-1)+2x$, så brøken er $x+\frac{2x}{x^2-1}$. Telleren er den deriverte av nevneren, så svaret er $\frac{x^2}{2}+\ln|x^2-1|+C$.` },
      { grad: 4, sp: UTEN + D`Finn $\int\frac{2x^2-3x+4}{x(x-1)(x-2)}\,dx$.`, svar: D`La $A$, $B$ og $D$ stå over $x$, $x-1$ og $x-2$. Da er $2x^2-3x+4$ lik $A(x-1)(x-2)$ $+Bx(x-2)$ $+Dx(x-1)$. $x=0$: $4=2A$. $x=1$: $3=-B$. $x=2$: $6=2D$. Brøken er $\frac{2}{x}-\frac{3}{x-1}+\frac{3}{x-2}$, og svaret er $2\ln|x|-3\ln|x-1|+3\ln|x-2|+C$.` },
      { grad: 5, sp: D`Nevneren $(x-1)^2$ har bare ett nullpunkt. Vis at $\frac{3x-1}{(x-1)^2}$ ikke kan skrives som $\frac{A}{x-1}$ alene, men som $\frac{A}{x-1}+\frac{B}{(x-1)^2}$. Finn $A$ og $B$, og finn integralet.`, svar: D`$\frac{A}{x-1}=\frac{A(x-1)}{(x-1)^2}$, og $A(x-1)$ er null for $x=1$, mens $3x-1$ er 2. Med to ledd: $3x-1=A(x-1)+B$. $x=1$ gir $B=2$, og $x$-leddet gir $A=3$. Integralet er $3\ln|x-1|-\frac{2}{x-1}+C$.` }
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Test deg selv", ferd: [], km: "KM3120 KM3101", inn: [
      D`Derivasjon er et håndverk: Følg reglene, så kommer du fram. Integrasjon er mer som et puslespill. Ingen oppgave forteller deg hvilken metode du skal bruke, og på en prøve er det nettopp *valget* som skiller. Still de samme spørsmålene i samme rekkefølge hver gang.`,
      { tab: [["Spør deg selv", "Eksempel", "Metode"], ["Kan jeg skrive det om?", D`$\frac{x^2+1}{x}$, $(x-3)^2$`, "grunnreglene"], ["Står den deriverte av en kjerne ved siden av?", D`$x\,e^{x^2}$, $\frac{\ln(x)}{x}$, $\frac{2x}{x^2+1}$`, "substitusjon"], ["Er det en brøk med en nevner som kan faktoriseres?", D`$\frac{1}{x^2-9}$`, "delbrøker (sjekk graden)"], ["Er det et produkt av to ulike slags funksjoner?", D`$x\,e^x$, $x\ln(x)$`, "delvis integrasjon"], ["Ingen av delene?", D`$e^{-x^2}$, $\sqrt{x^3+1}$`, "kanskje bare numerisk"]], t: "Fem spørsmål, i denne rekkefølgen" },
      { eks: D`Regn ut $\int_0^4 e^{\sqrt{x}}\,dx$.`, navn: "To metoder i samme oppgave", los: [
        D`Kjernen $\sqrt{x}$ er ubehagelig, så vi bytter den ut: $u=\sqrt{x}$, altså $x=u^2$ og $dx=2u\,du$. Grensene 0 og 4 blir 0 og 2.`,
        D`$\int_0^4 e^{\sqrt{x}}\,dx=\int_0^2 2u\,e^u\,du$. Nå er det et produkt.`,
        D`Delvis integrasjon: $\left[2u\,e^u\right]_0^2-\int_0^2 2e^u\,du=4e^2-(2e^2-2)$`,
        D`$=2e^2+2\approx 16,8$`,
        D`Rimelig? Grafen stiger fra 1 til $e^2\approx 7,4$ over en bredde på 4, så arealet må ligge mellom 4 og 29,6.`] },
      { f: areal({ x: [0, 5], y: [0, 8], stegY: 2, b: 360, h: 230, f: [{ f: x => Math.exp(Math.sqrt(x)), fra: 0, til: 4.4, navn: "y", navnX: 3.2, farge: "bla" }], flate: { f: x => Math.exp(Math.sqrt(x)), a: 0, b: 4, farge: "bla", o: .25 }, linje: [{ x1: 0, y1: (2 * Math.E ** 2 + 2) / 4, x2: 4, y2: (2 * Math.E ** 2 + 2) / 4, farge: "rod", stiplet: true }] }), t: D`Arealet under $e^{\sqrt{x}}$. Den stiplede linja viser gjennomsnittet, $\frac{2e^2+2}{4}\approx 4,19$. Rektangelet under den har samme areal.` },
      D`### Hva maskinen kan, og hva du må kunne
      Et CAS-program finner alle integralene i kapitlet på et øyeblikk. Men det svarer gjerne på en annen form enn din, og da må du avgjøre om svarene er like. Trekk dem fra hverandre: Er differansen en konstant, er begge riktige.`,
      { f: cas([["Integral(1/(x^2-1), 2, 3)", D`$-\frac{1}{2}\ln(2)+\frac{1}{2}\ln(3)$`], ["Integral(x^3*e^(x^2), 0, 1)", D`$\frac{1}{2}$`], ["Integral(e^(-x^2), 0, 1)", D`$\approx 0,7468$`]]), t: "Første linje er det samme som svaret vårt, skrevet på en annen måte. Den siste finnes det ingen formel for, og da gir programmet et tall." },
      D`På skriftlig eksamen har du ikke CAS eller grafverktøy i noen av delene. Alt i dette kapitlet må sitte for hånd: substitusjon med nye grenser, delvis integrasjon inntil to ganger og delbrøker med to eller tre faktorer.

      ### Kan du bevisene?
      Begge de korte bevisene i kapitlet er av typen som passer på en muntlig prøve, for de viser sammenhengen mellom derivasjon og integrasjon. Forklar for en medelev:

      1. hvorfor $\int f(u(x))\,u'(x)\,dx=F(u(x))+C$. Hvilken derivasjonsregel er det, og hva er $F$?
      2. hvordan delvis integrasjon følger av produktregelen. Hvor kommer minustegnet fra?
      3. hvorfor vi kan sette inn $x=2$ i $5x-1=A(x-2)+B(x+1)$, når brøken vi startet med, ikke er definert der.

      ### Kontroller alltid
      Et ubestemt integral kan alltid kontrolleres ved å derivere. Har du brukt substitusjon, skal kjerneregelen gi deg den deriverte av kjernen tilbake. Har du brukt delvis integrasjon, skal to av leddene oppheve hverandre. Skjer ikke det, er det en feil et sted. For bestemte integraler tar du et overslag: laveste og høyeste funksjonsverdi ganger bredden gir grenser som svaret må ligge mellom.

      Vanlige feller er å glemme $du$, å beholde de gamle grensene, å miste et minustegn når $v=-e^{-x}$, og å dele opp en brøk der telleren har for høy grad.`,
      { visste: D`Joseph Liouville viste på 1830-tallet at noen funksjoner ikke har noen antiderivert som kan skrives med de vanlige funksjonene. Ingen metode, lært eller ulært, vil noen gang finne en slik formel for $e^{-x^2}$. Likevel er arealet under hele den grafen helt presist: $\sqrt{\pi}$. Hvor $\pi$ kommer fra, er en av de vakre overraskelsene i matematikken på universitetet.` }
    ], oppg: [
      { grad: 1, sp: abc(D`Hvilken metode vil du bruke? Du skal ikke regne ut.`, D`$\int x^2\,e^{x^3}\,dx$`, D`$\int x^2e^{-x}\,dx$`, D`$\int\frac{x+5}{x^2+x-2}\,dx$`, D`$\int\frac{x^2+x}{\sqrt{x}}\,dx$`), svar: svar(D`Substitusjon med $u=x^3$.`, "Delvis integrasjon, to ganger.", D`Delbrøker, med $x^2+x-2=(x-1)(x+2)$.`, D`Skriv om til potenser: $x^{\frac{3}{2}}+x^{\frac{1}{2}}$.`) },
      { grad: 2, sp: UTEN + D`Regn ut a, c og d i forrige oppgave.`, svar: D`a) $\frac{1}{3}e^{x^3}+C$. c) $\frac{2}{x-1}-\frac{1}{x+2}$ gir $2\ln|x-1|-\ln|x+2|+C$. d) $\frac{2}{5}x^{\frac{5}{2}}+\frac{2}{3}x^{\frac{3}{2}}+C$.` },
      { grad: 3, sp: UTEN + D`Regn ut $\int_0^1 x^3e^{x^2}\,dx$.`, svar: D`$w=x^2$ gir $x\,dx=\frac{1}{2}dw$, og integralet blir $\frac{1}{2}\int_0^1 w\,e^w\,dw=\frac{1}{2}\left[(w-1)e^w\right]_0^1=\frac{1}{2}$.` },
      { grad: 3, sp: UTEN + D`Finn arealet mellom grafen til $f(x)=\frac{\ln(x)}{x}$, $x$-aksen og linja $x=e^2$.`, svar: D`Nullpunktet er $x=1$. Med $u=\ln(x)$: $\int_0^2 u\,du=2$.` },
      { grad: 4, sp: abc(D`En pumpe leverer $p(t)=20t\,e^{-0,5t}$ kubikkmeter per time $t$ timer etter start.`, "Når leverer den mest?", "Hvor mye har den levert etter 4 timer?", "Hvor mye kan den levere i alt?"), svar: svar(D`$p'(t)=20e^{-0,5t}(1-0,5t)=0$ gir $t=2$ timer.`, D`En antiderivert er $-(40t+80)e^{-0,5t}$. $80-240e^{-2}\approx 47,5$ kubikkmeter.`, D`Når $t\to\infty$, går $(40t+80)e^{-0,5t}$ mot 0. Den nærmer seg 80 kubikkmeter.`) },
      { grad: 4, sp: D`Finn feilen: «$\int\frac{1}{x}\,dx$ med delvis integrasjon, $u=\frac{1}{x}$ og $v'=1$: $\int\frac{1}{x}\,dx=\frac{1}{x}\cdot x-\int\left(-\frac{1}{x^2}\right)x\,dx=1+\int\frac{1}{x}\,dx$. Altså er $0=1$.»`, svar: D`Alle utregningene er riktige. Men $\int\frac{1}{x}\,dx$ er ikke ett tall, det er alle antideriverte. De to sidene er samme familie av funksjoner, og 1-tallet går inn i konstanten. Man kan ikke trekke fra og sitte igjen med 0. Med grenser blir $\left[1\right]_a^b=0$, og alt stemmer.` },
      { grad: 5, sp: D`Lag tre integraler: ett som løses med substitusjon, ett med delvis integrasjon og ett med delbrøker. Alle skal ha svaret $\ln(2)$ med grensene du velger. Forklar hvordan du gikk fram.`, svar: D`Mange svar er mulige. Substitusjon: $\int_0^1\frac{2x}{x^2+1}\,dx=\ln(2)$. Delbrøker: $\int_a^b\frac{1}{x(x+1)}\,dx=\left[\ln\left(\frac{x}{x+1}\right)\right]_a^b$, og $a=\frac{1}{2}$ og $b=2$ gir $\ln\left(\frac{2}{3}\right)-\ln\left(\frac{1}{3}\right)=\ln(2)$. Delvis: $\int_0^{\ln(2)}(x+1)e^x\,dx=\left[x\,e^x\right]_0^{\ln(2)}=2\ln(2)$, så halvparten av den funksjonen gir $\ln(2)$. Det lønner seg å starte med svaret og derivere.` }
    ] }
  ],
  sam: [
    D`**Substitusjon** er kjerneregelen baklengs: $\int f(u(x))\,u'(x)\,dx=\int f(u)\,du$. I bestemte integraler byttes grensene samtidig.`,
    D`**Delvis integrasjon** er produktregelen baklengs: $\int u\,v'\,dx=u\,v-\int u'\,v\,dx$. Velg $u$ slik at $u'$ blir enklere. Er det en logaritme der, er den $u$.`,
    D`**Delbrøker:** Er graden i telleren lavest, kan $\frac{p(x)}{(x-a)(x-b)}$ skrives som $\frac{A}{x-a}+\frac{B}{x-b}$. Ellers må vi dele først.`,
    D`$\int\frac{u'(x)}{u(x)}\,dx=\ln|u(x)|+C$ og $\int f(kx+m)\,dx=\frac{1}{k}F(kx+m)+C$`,
    "Noen funksjoner har ingen antiderivert som kan skrives med de vanlige funksjonene. Da må vi regne numerisk.",
    "Alle ubestemte integraler kan kontrolleres ved å derivere."],
  samf: F.svg(640, 262, (() => { const boks = (x, y, w, h, f, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + l.map((q, i) => F.tx(x + w / 2, y + 27 + i * 25, q, { s: i ? 16.5 : 17.5, v: i ? 600 : 700 })).join(""); const pil = (y) => F.linje(316, y, 372, y, { b: 2.6, pil: true, f: "rod" }); return F.tx(160, 22, "Å derivere", { s: 17 }) + F.tx(506, 22, "Å integrere", { s: 17 }) + boks(10, 34, 300, 64, "bla", ["Kjerneregelen", "F(u)′ = f(u) · u′"]) + pil(66) + boks(380, 34, 250, 64, "bla", ["Substitusjon", "bytt u′ dx med du"]) + boks(10, 112, 300, 64, "oransje", ["Produktregelen", "(uv)′ = u′v + uv′"]) + pil(144) + boks(380, 112, 250, 64, "oransje", ["Delvis integrasjon", "uv minus et nytt integral"]) + boks(10, 190, 300, 64, "gronn", ["Fellesnevner", "legg sammen små brøker"]) + pil(222) + boks(380, 190, 250, 64, "gronn", ["Delbrøker", "del en stor brøk"]); })(), { alt: "Tre regler og de tre metodene man får ved å lese dem baklengs", maks: 640 })
}
]];
}
