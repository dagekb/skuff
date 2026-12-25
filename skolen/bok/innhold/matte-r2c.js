/* Matte R2, kapittel 3: Integralet. Hode og hjelpere står i matte-r2.js. Trigonometriske integraler venter til kapittel 7. */
{
const { D, tx, n1, abc, svar, kode, cas, graf, areal, under, UTEN, MED } = BOKER["matte-r2"].hj;
const kv = x => x * x / 4 + 1, sumfig = n => areal({ x: [0, 5], y: [0, 6], b: 250, h: 230, f: [{ f: kv, farge: "bla" }], sum: { f: kv, a: 0, b: 4, n, type: "v" } });
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 3 */
{ navn: "Integralet", laer: [
    "Forklare det bestemte integralet som grenseverdien av en sum",
    "Finne antideriverte, og forklare hvorfor det alltid følger med en konstant",
    "Gjøre rede for analysens fundamentalteorem og bevise det",
    "Regne ut arealer under, over og mellom grafer",
    "Bruke integralet til å finne samlet endring og gjennomsnitt"],
  inn: [
    D`En tunnelbygger får ikke vite hvor dyp tunnelen er. Hun får vite hvor *bratt* den er. I en eldre plan for Rogfast gikk hovedtunnelen fra Randaberg 5,15 % nedover i 6,8 kilometer, så 1,00 % oppover i 7,4 kilometer forbi Kvitsøy, så 4,50 % ned i 2,2 kilometer og til slutt 1,35 % ned i 2,4 kilometer. (Lengdene er lest av en figur i Statens vegvesens rapport 125.) Hvor dypt er man da, når man startet 15 meter over havet?

    5,15 % betyr 51,5 meter ned per kilometer. Vi ganger og legger sammen:

    $$15-51,5\cdot 6,8+10\cdot 7,4-45\cdot 2,2-13,5\cdot 2,4\approx -393$$`,
    { f: areal({ x: [0, 20], y: [-60, 30], steg: 2, stegY: 10, h: 270, b: 400, xnavn: "km", ynavn: "meter per km" }, M => [[0, 6.8, -51.5, "−350 m"], [6.8, 14.2, 10, "+74 m"], [14.2, 16.4, -45, "−99 m"], [16.4, 18.8, -13.5, "−32 m"]].map(([a, b, v, t]) => `<rect x="${n1(M.X(a))}" y="${n1(Math.min(M.Y(v), M.Y(0)))}" width="${n1(M.X(b) - M.X(a))}" height="${n1(Math.abs(M.Y(v) - M.Y(0)))}" fill="${FARGE[v < 0 ? "rod" : "gronn"]}" fill-opacity=".3" stroke="${FARGE[v < 0 ? "rod" : "gronn"]}" stroke-width="2"/>` + tx(M.X((a + b) / 2) + (a > 16 ? 22 : 0), v < 0 ? (a > 16 ? M.Y(v) + 18 : M.Y(v / 2) + 5) : M.Y(v) - 8, t, { s: 14.5, f: v < 0 ? "rod" : "gronn" })).join("")), t: "Stigningen langs tunnelen i den eldre planen. Hver flate er høydeforskjellen på strekningen: høyde (meter per kilometer) ganger bredde (kilometer)." },
    D`Hvert ledd er *arealet av et rektangel* i figuren, regnet med minus når det ligger under aksen. Dybden er summen av arealene. Men en ekte vei knekker ikke. Mellom bakkene er det slake overganger der stigningen endrer seg litt for hver meter. Da er flaten ikke satt sammen av rektangler lenger, og spørsmålet blir: Hvordan finner vi arealet under en *krum* graf?

    Svaret er integralet. Det er en av de største oppdagelsene i matematikken, og det rare er at det henger sammen med derivasjon, som tilsynelatende handler om noe helt annet.`
  ],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Areal i tynne skiver", ferd: ["m13-rektangelsum"], antall: [1, 1, 2, 1, 1], inn: [
      D`Vi vil finne arealet mellom $x$-aksen og grafen til $f(x)=\frac{1}{4}x^2+1$ fra $x=0$ til $x=4$. Vi kan ikke noen formel for en slik flate, men vi kan fylle den med rektangler. Del strekningen i fire like deler med bredde 1, og la høyden være funksjonsverdien i *venstre* kant av hver del:

      $$1\cdot f(0)+1\cdot f(1)+1\cdot f(2)+1\cdot f(3)=1+1,25+2+3,25=7,5$$

      Summen er for liten, for grafen stiger, og hvert rektangel ligger under den. Med smalere rektangler blir de ufylte hjørnene mindre.`,
      { rad: [{ f: sumfig(4), t: D`$n=4$: summen er 7,5` }, { f: sumfig(8), t: D`$n=8$: summen er 8,375` }, { f: sumfig(32), t: D`$n=32$: summen er 9,086` }] },
      D`Velger vi høyden i *høyre* kant i stedet, blir summen for stor. Med $n=32$ er de to summene 9,086 og 9,586. Det egentlige arealet ligger et sted mellom, og vi kan klemme det så hardt vi vil ved å øke $n$. Det tallet begge summene nærmer seg, er **det bestemte integralet**.`,
      { regel: D`La $f$ være kontinuerlig på $[a, b]$. Del intervallet i $n$ like deler med bredde $\Delta x=\frac{b-a}{n}$, og la $x_i$ være et punkt i del nummer $i$. Da er

        $$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\cdot\Delta x$$`, navn: "Det bestemte integralet" },
      D`Tegnet $\int$ er en langstrakt S for *sum*, og $dx$ minner om bredden $\Delta x$. Tallene $a$ og $b$ er **grensene**. Leibniz innførte skrivemåten i 1675, og den er god: Den ser ut som det den betyr.

      Forutsetningen om at $f$ er kontinuerlig, er ikke pynt. Den sørger for at grenseverdien finnes, og at det ikke spiller noen rolle om vi velger venstre kant, høyre kant eller midten. Vi bruker det uten bevis.`,
      { eks: D`Finn $\int_0^1 x^2\,dx$ rett fra definisjonen.`, navn: "Fra sum til grenseverdi", los: [
        D`Vi deler $[0, 1]$ i $n$ deler. Bredden er $\Delta x=\frac{1}{n}$, og høyre kant av del nummer $i$ er $x_i=\frac{i}{n}$.`,
        D`Summen er $\sum_{i=1}^{n}\left(\frac{i}{n}\right)^2\cdot\frac{1}{n}=\frac{1}{n^3}\sum_{i=1}^{n}i^2$. Tallet $n$ er det samme i alle leddene og kan settes utenfor.`,
        D`Kvadratsummen beviste vi i kapittel 2: $\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}=\frac{(n+1)(2n+1)}{6n^2}$.`,
        D`Vi deler teller og nevner på $n^2$: $\frac{\left(1+\frac{1}{n}\right)\left(2+\frac{1}{n}\right)}{6}$. Når $n\to\infty$, går dette mot $\frac{1\cdot 2}{6}=\frac{1}{3}$.`,
        D`$\int_0^1 x^2\,dx=\frac{1}{3}$, nøyaktig.`] },
      D`Parabelen deler altså enhetskvadratet i forholdet 1 til 2. Arkimedes visste det i praksis alt for over 2200 år siden, med en geometrisk rekke i stedet for en grenseverdi. Men se hvor mye arbeid det var! Vi trengte en egen sumformel for akkurat denne funksjonen. Om to delkapitler finner vi en snarvei som gjør det samme på én linje.

      ### Når grafen ligger under aksen
      Definisjonen sier ikke «areal». Den sier sum av $f(x_i)\cdot\Delta x$, og der $f$ er negativ, blir leddene negative. Integralet er derfor arealet *over* aksen minus arealet *under*. Slik fikk vi dybden til tunnelen til å stemme.`,
      { f: areal({ x: [-1, 6], y: [-3, 3], b: 380, h: 230, f: [{ f: x => (x - 3) * (x - 3) * (x - 3) / 9 - (x - 3) * .9 + .3, navn: "f", navnX: .8, farge: "bla" }], flate: { f: x => (x - 3) ** 3 / 9 - (x - 3) * .9 + .3, a: 0, b: 5.4, todelt: true, farge: "gronn" } }, M => tx(M.X(1.5), M.Y(.5), "+", { s: 24, f: "gronn" }) + tx(M.X(4.6), M.Y(-.5) + 8, "−", { s: 24, f: "rod" })), t: D`$\int_0^{5,4}f(x)\,dx$ er det grønne arealet minus det røde.` },
      { regel: D`- $\int_a^b c\cdot f(x)\,dx=c\cdot\int_a^b f(x)\,dx$
        - $\int_a^b\left(f(x)+g(x)\right)dx=\int_a^b f(x)\,dx+\int_a^b g(x)\,dx$
        - $\int_a^c f(x)\,dx+\int_c^b f(x)\,dx=\int_a^b f(x)\,dx$

        Vi setter også $\int_a^a f(x)\,dx=0$ og $\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$.`, navn: "Regneregler for bestemte integraler" },
      D`De to første er reglene for summetegnet, som overlever grenseovergangen. Den tredje sier at et areal kan deles med et loddrett kutt. De to siste er avtaler som gjør at den tredje regelen gjelder uansett rekkefølgen på $a$, $b$ og $c$.

      ### La maskinen summere`,
      { f: kode(["def f(x):", "    return x**2/4 + 1", "", "a, b = 0, 4", "for n in [4, 32, 1000, 100000]:", "    dx = (b - a)/n", "    s = 0", "    for i in range(n):", "        s = s + f(a + i*dx)*dx", "    print(n, round(s, 6))"], { ut: ["4 7.5", "32 9.085938", "1000 9.325336", "100000 9.333253"] }), t: D`Summen nærmer seg $9,3333\ldots=\frac{28}{3}$. Løkka er definisjonen, linje for linje.` },
      { feil: D`$f$ er positiv og stiger, så venstresummen med mange nok rektangler blir større enn arealet.`, rett: D`Stiger grafen, ligger hvert venstre-rektangel under den, uansett hvor smale de er. Venstresummen *nærmer* seg arealet nedenfra, men passerer det aldri. For en synkende graf er det omvendt.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn venstresummen for $\int_0^3(2x+1)\,dx$ med tre rektangler. Er den for stor eller for liten?`, svar: D`$f(0)+f(1)+f(2)=1+3+5=9$. Grafen stiger, så summen er for liten. (Arealet er et trapes: $3\cdot\frac{1+7}{2}=12$.)` },
      { grad: 2, sp: UTEN + D`Bruk geometri til å finne $\int_0^4\sqrt{16-x^2}\,dx$.`, svar: D`Grafen er en kvart sirkel med radius 4. Integralet er $\frac{1}{4}\cdot\pi\cdot 16=4\pi$.` },
      { grad: 2, sp: abc(UTEN + D`$\int_0^5 f(x)\,dx=8$ og $\int_3^5 f(x)\,dx=-2$. Finn`, D`$\int_0^3 f(x)\,dx$`, D`$\int_0^5\left(3f(x)+1\right)dx$`), svar: svar(D`$8-(-2)=10$`, D`$3\cdot 8+5=29$`) },
      { grad: 3, sp: MED + D`Endre programmet så høyden tas i *midten* av hver del. Hvor mange desimaler av $\frac{28}{3}$ blir riktige med $n=32$?`, svar: D`Bytt ut a + i\*dx med a + (i + 0.5)\*dx. Da skriver programmet 9.332031, og det er to riktige desimaler (9,33). Venstresummen gir 9,09. Midten er mye bedre.` },
      { grad: 4, sp: D`Finn $\int_0^b x\,dx$ rett fra definisjonen med høyresummer, og kontroller med arealet av en trekant.`, svar: D`$\Delta x=\frac{b}{n}$ og $x_i=\frac{ib}{n}$. Summen er $\frac{b^2}{n^2}\cdot\frac{n(n+1)}{2}=\frac{b^2}{2}\left(1+\frac{1}{n}\right)$, som går mot $\frac{b^2}{2}$. Trekanten har grunnlinje $b$ og høyde $b$, og arealet er $\frac{b^2}{2}$.` },
      { grad: 5, sp: D`La $f$ være voksende på $[a, b]$. Vis at forskjellen mellom høyresummen og venstresummen med $n$ deler er nøyaktig $\frac{b-a}{n}\cdot(f(b)-f(a))$. Hva forteller det om hvor stor $n$ må være?`, svar: D`Alle funksjonsverdiene unntatt $f(a)$ og $f(b)$ står i begge summene og faller bort. Igjen står $(f(b)-f(a))\cdot\Delta x$. Integralet ligger mellom de to summene, så feilen er høyst dette tallet. Vil vi ha feilen under $\varepsilon$, holder det med $n>\frac{(b-a)(f(b)-f(a))}{\varepsilon}$. Ti ganger så god nøyaktighet krever ti ganger så mange rektangler.` }
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Derivere baklengs", ferd: ["m13-antiderivasjon"], antall: [2, 2, 1, 1, 1], inn: [
      D`Nå skifter vi tema, tilsynelatende. Gitt en funksjon $f$: Finnes det en funksjon som har $f$ som *derivert*? For $f(x)=2x$ er $F(x)=x^2$ et svar. Men $x^2+5$ og $x^2-100$ duger like godt, for konstanten forsvinner når vi deriverer.`,
      { regel: D`$F$ er en **antiderivert** til $f$ på et intervall når $F'(x)=f(x)$ for alle $x$ i intervallet.

        Er $F$ én antiderivert, er alle de andre på formen $F(x)+C$, der $C$ er en konstant, **integrasjonskonstanten**. Vi skriver

        $$\int f(x)\,dx=F(x)+C$$

        og kaller det **det ubestemte integralet**.`, navn: "Antiderivert" },
      { eks: D`Vis at to antideriverte til samme funksjon på et intervall alltid skiller seg med en konstant.`, navn: "Bevis", los: [
        D`La $F$ og $G$ begge være antideriverte til $f$, og sett $H(x)=G(x)-F(x)$. Da er $H'(x)=f(x)-f(x)=0$ i hele intervallet.`,
        D`Anta at $H$ *ikke* er konstant. Da finnes det $p<q$ i intervallet med $H(p)\neq H(q)$, og sekanten mellom de to punktene har stigning ulik null.`,
        D`Et sted mellom $p$ og $q$ har grafen en tangent som er parallell med sekanten. (Det er **middelverdisetningen**, som vi bruker uten bevis.) Der er $H'\neq 0$, og det strider mot første linje.`,
        D`Altså er $H$ konstant, $H(x)=C$, og $G(x)=F(x)+C$.`] },
      D`Legg merke til ordene «på et intervall». Funksjonen $\frac{1}{x}$ er definert på *to* intervaller, $x<0$ og $x>0$, og da kan konstanten være ulik på de to sidene. Det får sjelden betydning i oppgaver, men det forklarer hvorfor et integral aldri kan gå tvers over $x=0$ her.`,
      { f: graf({ x: [-3, 3], y: [-4, 6], b: 360, h: 270, f: [[-3, "graa"], [-1.5, "graa"], [0, "bla"], [1.5, "graa"], [3, "graa"]].map(([c, farge]) => ({ f: x => x * x * x / 3 - x + c, farge })) }, M => [-3, -1.5, 0, 1.5, 3].map(c => { const y = 2.667 - 2 + c; return F.linje(M.X(1.6), M.Y(y - 1.2), M.X(2.4), M.Y(y + 1.2), { b: 2.6, f: "rod" }); }).join("")), t: D`Fem antideriverte til $f(x)=x^2-1$. De er den samme kurven, flyttet opp og ned. I $x=2$ er stigningen 3 på alle sammen.` },
      D`### Reglene
      Hver derivasjonsregel er også en antiderivasjonsregel, lest baklengs. Kontroller hver linje i tabellen ved å derivere høyre side.`,
      { tab: [["Funksjon", "Antiderivert", "Forutsetning"], [D`$x^r$`, D`$\frac{x^{r+1}}{r+1}+C$`, D`$r\neq -1$ (*)`], [D`$\frac{1}{x}$`, D`$\ln|x|+C$`, D`$x\neq 0$`], [D`$e^x$`, D`$e^x+C$`, ""], [D`$e^{kx}$`, D`$\frac{1}{k}e^{kx}+C$`, D`$k\neq 0$`], [D`$a^x$`, D`$\frac{a^x}{\ln(a)}+C$`, D`$a>0$ og $a\neq 1$`], [D`$k\cdot f(x)$`, D`$k\cdot F(x)+C$`, ""], [D`$f(x)+g(x)$`, D`$F(x)+G(x)+C$`, ""]], t: D`Grunnreglene. De trigonometriske kommer i kapittel 7. (*) Er $r$ negativ, må $x\neq 0$. Er $r$ ikke et helt tall, må $x>0$.` },
      D`Hvorfor tallverdi i $\ln|x|$? For negative $x$ er $\ln|x|=\ln(-x)$, og kjerneregelen gir $\frac{1}{-x}\cdot(-1)=\frac{1}{x}$. Regelen virker altså på begge sider av null. Uten tallverditegnet ville vi mistet den ene halvparten. Er det oppgitt i oppgaven at $x>0$, kan tallverditegnet sløyfes.`,
      { eks: D`Finn $\int(6x^2-4x+3)\,dx$.`, navn: "Ledd for ledd", los: [
        D`$6\cdot\frac{x^3}{3}-4\cdot\frac{x^2}{2}+3x+C=2x^3-2x^2+3x+C$`,
        D`Kontroll: Den deriverte er $6x^2-4x+3$. Det stemmer.`] },
      { eks: D`Finn $\int\left(5\sqrt{x}+\frac{3x-2}{x^2}\right)dx$ for $x>0$.`, navn: "Skriv om først", los: [
        D`Vi har ingen regel for røtter eller brøker, bare for potenser. $5\sqrt{x}=5x^{\frac{1}{2}}$, og $\frac{3x-2}{x^2}=\frac{3}{x}-2x^{-2}$.`,
        D`$5\cdot\frac{x^{3/2}}{3/2}+3\ln(x)-2\cdot\frac{x^{-1}}{-1}+C=\frac{10}{3}x\sqrt{x}+3\ln(x)+\frac{2}{x}+C$`,
        D`Kontroll: $\frac{10}{3}\cdot\frac{3}{2}x^{\frac{1}{2}}+\frac{3}{x}-\frac{2}{x^2}=5\sqrt{x}+\frac{3x-2}{x^2}$.`] },
      D`### Å finne konstanten
      Noen ganger vet vi mer enn den deriverte. Kjenner vi *ett* punkt på grafen, er $C$ bestemt.`,
      { eks: D`$F'(x)=4e^{2x}-1$, og grafen til $F$ går gjennom $(0, 5)$. Finn $F(x)$.`, navn: "Ett punkt er nok", los: [
        D`$F(x)=4\cdot\frac{1}{2}e^{2x}-x+C=2e^{2x}-x+C$`,
        D`$F(0)=2+C=5$ gir $C=3$, så $F(x)=2e^{2x}-x+3$.`] },
      { feil: D`$\int e^{3x}\,dx=3e^{3x}+C$`, rett: D`Å gange med 3 er det som skjer når vi *deriverer*. Baklengs må vi dele: $\int e^{3x}\,dx=\frac{1}{3}e^{3x}+C$. Deriver svaret, så ser du at 3-tallet forsvinner.` },
      { feil: D`$\int x\cdot e^x\,dx=\frac{x^2}{2}\cdot e^x+C$`, rett: D`Det finnes ingen regel som sier at vi kan integrere faktor for faktor. Den deriverte av $\frac{x^2}{2}e^x$ er $x\,e^x+\frac{x^2}{2}e^x$ etter produktregelen, og det er noe annet. Produkter trenger en egen metode, som kommer i neste kapittel.` },
      { snakk: D`Derivasjon er en oppskrift som alltid virker. Antiderivasjon er mer som å gå baklengs på en sti der vinden har feid bort sporene. For $e^{-x^2}$ er det til og med bevist at det *ikke* finnes noe svar som kan skrives med de vanlige funksjonene. Betyr det at $e^{-x^2}$ ikke har noen antiderivert? Diskuter, og ta spørsmålet opp igjen etter neste delkapittel.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + "Finn de ubestemte integralene.", D`$\int(8x^3-6x)\,dx$`, D`$\int\frac{4}{x}\,dx$`, D`$\int 6e^{2x}\,dx$`), svar: svar(D`$2x^4-3x^2+C$`, D`$4\ln|x|+C$`, D`$3e^{2x}+C$`) },
      { grad: 2, sp: abc(UTEN + "Skriv om, og integrer.", D`$\int\frac{x^3+2x}{x^2}\,dx$`, D`$\int\frac{6}{x^4}\,dx$`, D`$\int(x-3)^2\,dx$`), svar: svar(D`$\int\left(x+\frac{2}{x}\right)dx=\frac{x^2}{2}+2\ln|x|+C$`, D`$6\cdot\frac{x^{-3}}{-3}+C=-\frac{2}{x^3}+C$`, D`$\frac{x^3}{3}-3x^2+9x+C$`) },
      { grad: 3, sp: UTEN + D`Finn $f(x)$ når $f''(x)=12x-2$, $f'(1)=5$ og $f(0)=4$.`, svar: D`$f'(x)=6x^2-2x+C$, og $f'(1)=4+C=5$ gir $C=1$. $f(x)=2x^3-x^2+x+D$, og $f(0)=D=4$. Altså $f(x)=2x^3-x^2+x+4$.` },
      { grad: 3, sp: D`Vis at $F(x)=x\ln(x)-x$ er en antiderivert til $\ln(x)$ for $x>0$.`, svar: D`$F'(x)=1\cdot\ln(x)+x\cdot\frac{1}{x}-1=\ln(x)$.` },
      { grad: 4, sp: D`Ragnhild får $\frac{(x+1)^2}{2}+C$ når hun integrerer $x+1$. Aksel får $\frac{x^2}{2}+x+C$. Hvem har rett?`, svar: D`Begge. $\frac{(x+1)^2}{2}=\frac{x^2}{2}+x+\frac{1}{2}$, så svarene skiller seg bare med konstanten $\frac{1}{2}$. Den kan gå inn i $C$.` },
      { grad: 5, sp: D`La $F(x)=\ln|x|+2$ for $x>0$ og $F(x)=\ln|x|-7$ for $x<0$. Er $F$ en antiderivert til $\frac{1}{x}$? Hvordan passer det med at to antideriverte bare skiller seg med *én* konstant?`, svar: D`Ja, $F'(x)=\frac{1}{x}$ for alle $x\neq 0$. Setningen om én konstant gjelder på *ett intervall*, og definisjonsmengden her består av to. Beviset bruker en sekant mellom to punkter, og den kan ikke trekkes over $x=0$, der funksjonen ikke finnes.` }
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Analysens fundamentalteorem", ferd: ["m13-fundamental", "m13-bestemt-integral"], antall: [1, 2, 2, 1, 2], inn: [
      D`Vi har to ideer som ikke ser ut til å ha noe med hverandre å gjøre. Den ene er *areal*: en grenseverdi av summer. Den andre er å derivere *baklengs*. Navnene ligner, og begge bruker tegnet $\int$, men det er foreløpig bare et løfte. Nå skal det innfris.

      Trikset er å la arealet *bevege* seg. La $f$ være kontinuerlig, start i et fast punkt $a$, og la $A(x)$ være integralet fra $a$ fram til $x$:

      $$A(x)=\int_a^x f(t)\,dt$$

      Inni integralet bruker vi $t$, fordi $x$ alt er opptatt som grense. $A$ er en funksjon: Flytter du $x$, endrer arealet seg. Da kan vi spørre som vi alltid gjør om en funksjon: *Hvor fort?*`,
      { f: areal({ x: [0, 6], y: [0, 5], b: 380, h: 260, f: [{ f: x => 1.2 + .9 * x - .11 * x * x, navn: "f", navnX: 5.6, ved: 1, farge: "bla" }], flate: [{ f: x => 1.2 + .9 * x - .11 * x * x, a: 1, b: 3.6, farge: "bla", o: .22 }, { f: x => 1.2 + .9 * x - .11 * x * x, a: 3.6, b: 4.3, farge: "oransje", o: .5 }], linje: [{ x1: 3.6, y1: 0, x2: 3.6, y2: 3.014, farge: "rod" }] }, M => tx(M.X(2.3), M.Y(1.2), "A(x)", { s: 18, f: "bla" }) + tx(M.X(1), M.Y(0) + 30, "a", { s: 15 }) + tx(M.X(3.6), M.Y(0) + 30, "x", { s: 15 }) + tx(M.X(4.3) + 8, M.Y(0) + 30, "x + h", { s: 15 }) + tx(M.X(3.6) - 7, M.Y(1.9), "f(x)", { s: 15, f: "rod", a: "end" })).replace(/viewBox="0 0 380 (\d+)"/, (m, h) => `viewBox="0 0 380 ${+h + 16}"`), t: D`Når $x$ flyttes et lite stykke $h$, øker arealet med den oransje stripa. Den er nesten et rektangel med høyde $f(x)$ og bredde $h$.` },
      D`Stripa har areal $A(x+h)-A(x)\approx f(x)\cdot h$. Deler vi på $h$, står den deriverte av $A$ på venstre side. Arealet vokser like fort som grafen er høy! Det gjenstår å gjøre «nesten et rektangel» til et bevis.

      Før beviset kan vi se det skje med tall. Ta $f(t)=t^2$ og $x=2$. Arealet fra 0 til $x$ kan vi regne ut fra definisjonen akkurat som i 3A, og det blir $A(x)=\frac{x^3}{3}$. Hvor mye areal kommer til når vi går et lite stykke videre, og hvor mye blir det *per breddeenhet*?`,
      { tab: [[D`$h$`, D`$A(2+h)-A(2)$`, D`delt på $h$`], ["1", "6,3333", "6,3333"], ["0,1", "0,4203", "4,2033"], ["0,01", "0,0402", "4,0200"], ["0,001", "0,0040", "4,0020"]], t: D`Tallene i siste kolonne nærmer seg $f(2)=4$, høyden på grafen der vi står.` },
      D`Jo smalere stripa er, desto mindre rekker grafen å stige mens vi går over den, og desto bedre er rektangelet. Beviset klemmer stripa mellom to rektangler, ett som er litt for lavt og ett som er litt for høyt, og lar bredden gå mot null.`,
      { regel: D`La $f$ være kontinuerlig på $[a, b]$.

        **Første del:** Er $A(x)=\int_a^x f(t)\,dt$, så er $A'(x)=f(x)$ for alle $x$ mellom $a$ og $b$.

        **Andre del:** Er $F$ en hvilken som helst antiderivert til $f$ på $[a, b]$, så er

        $$\int_a^b f(x)\,dx=F(b)-F(a)$$`, navn: "Analysens fundamentalteorem" },
      { eks: D`Vis at $A'(x)=f(x)$.`, navn: "Bevis for første del", los: [
        D`La $h>0$ være så liten at $x+h$ fortsatt ligger i intervallet. $A(x+h)-A(x)=\int_x^{x+h}f(t)\,dt$, altså arealet av stripa.`,
        D`La $m$ være den minste og $M$ den største verdien $f$ har på $[x, x+h]$. De finnes fordi $f$ er kontinuerlig. Stripa inneholder et rektangel med høyde $m$ og ligger inni et med høyde $M$: $m\cdot h\leq A(x+h)-A(x)\leq M\cdot h$.`,
        D`Vi deler på $h$: $m\leq\frac{A(x+h)-A(x)}{h}\leq M$.`,
        D`La $h\to 0$. Intervallet krymper mot punktet $x$, og fordi $f$ er kontinuerlig, går både $m$ og $M$ mot $f(x)$. Brøken er klemt mellom dem og må gå mot det samme.`,
        D`For $h<0$ går resonnementet på samme måte med stripa på venstre side. Altså er $A'(x)=f(x)$. (I endepunktene $a$ og $b$ finnes bare den ene siden. Der viser beviset at $A$ er kontinuerlig, og det er alt vi trenger i neste bevis.)`] },
      { eks: D`Vis at $\int_a^b f(x)\,dx=F(b)-F(a)$.`, navn: "Bevis for andre del", los: [
        D`$A$ og $F$ er begge antideriverte til $f$, så de skiller seg med en konstant: $A(x)=F(x)+C$.`,
        D`$A(a)=\int_a^a f(t)\,dt=0$ gir $0=F(a)+C$, altså $C=-F(a)$.`,
        D`Da er $\int_a^b f(x)\,dx=A(b)=F(b)-F(a)$.`] },
      D`Stopp og se hva som skjedde. For å finne et areal, en grenseverdi av summer med uendelig mange ledd, trenger vi bare å kjenne en antiderivert i *to punkter*. Alt i mellom ordner seg selv. Isaac Newton og Gottfried Wilhelm Leibniz fant sammenhengen hver for seg på 1600-tallet, og striden om hvem som var først, fortsatte til etter at Leibniz var død.

      Legg også merke til *hvor* forutsetningen om kontinuitet ble brukt: i linja der $m$ og $M$ går mot $f(x)$. Har grafen et sprang akkurat i $x$, kan den minste og den største verdien i stripa være 1 og 5 uansett hvor smal stripa er, og da klemmer de ikke noe sammen.

      Tenk til slutt på veien under fjorden. La $s(x)$ være stigningen $x$ kilometer fra start og $H(x)$ høyden over havet. Den ene delen av teoremet sier at den som kjenner stigningen overalt, kan finne høyden ved å summere: $H(x)=H(0)+\int_0^x s(t)\,dt$. Den andre leser setningen tilbake: Den som kjenner høyden overalt, finner stigningen ved å derivere. Integrasjon og derivasjon er samme vei, gått i hver sin retning.

      ### Slik brukes det
      Vi skriver $\left[F(x)\right]_a^b$ for $F(b)-F(a)$. Konstanten $C$ trenger vi ikke, for den forsvinner i subtraksjonen.`,
      { eks: D`Regn ut $\int_1^4(x^2-4x+5)\,dx$ og $\int_0^1 x^2\,dx$.`, navn: "Bestemte integraler", los: [
        D`$\left[\frac{x^3}{3}-2x^2+5x\right]_1^4=\left(\frac{64}{3}-32+20\right)-\left(\frac{1}{3}-2+5\right)$`,
        D`$=\frac{28}{3}-\frac{10}{3}=6$`,
        D`$\int_0^1 x^2\,dx=\left[\frac{x^3}{3}\right]_0^1=\frac{1}{3}$, det samme som vi slet oss fram til med kvadratsummen.`] },
      D`Merk forskjellen på de to skrivemåtene. $\int x^2\,dx$ er uendelig mange *funksjoner*, én for hver $C$. $\int_0^1 x^2\,dx$ er ett *tall*. Tallet avhenger av funksjonen og grensene, men ikke av hva vi kaller variabelen: $\int_0^1 x^2\,dx$, $\int_0^1 t^2\,dt$ og $\int_0^1 s^2\,ds$ er alle $\frac{1}{3}$. Teoremet er grunnen til at vi likevel bruker samme tegn. Det forteller at de uendelig mange funksjonene kan brukes til å finne det ene tallet, og at det er likegyldig hvilken av dem vi velger. Konstanten faller bort uansett, fordi den står i begge leddene.`,
      { eks: D`Regn ut $\int_0^4 e^{-\frac{x}{2}}\,dx$.`, navn: "Med eksponentialfunksjon", los: [
        D`Med $k=-\frac{1}{2}$ er $\frac{1}{k}=-2$, så en antiderivert er $-2e^{-\frac{x}{2}}$.`,
        D`$\left[-2e^{-\frac{x}{2}}\right]_0^4=-2e^{-2}-(-2e^0)=2-2e^{-2}\approx 1,73$`,
        D`Rimelig? Grafen synker fra 1 til 0,14 over en bredde på 4, så arealet må ligge mellom 0,54 og 4. Det gjør det.`] },
      D`### Arealfunksjonen forteller om grafen
      Første del gir en ny måte å lese grafer på. Kjenner vi grafen til $f$, vet vi hvor $A$ stiger, synker og snur. Der $f$ går fra positiv til negativ, slutter arealet å vokse, og $A$ har et *toppunkt*. Der $f$ går fra negativ til positiv, har $A$ et bunnpunkt. Og er $f$ deriverbar, er $A''(x)=f'(x)$, så $A$ vender den hule siden opp der $f$ stiger, og ned der $f$ synker. Alt vi lærte om drøfting i R1, kan brukes på et areal.`,
      { f: under({ x: [0, 6], steg: 1, b: 380, fs: [{ f: x => 3 - x, navn: "f(t) = 3 − t", y: [-3, 3], stegY: 1, h: 130, farge: "bla", nx: 3.3 }, { f: x => 3 * x - x * x / 2, navn: "A(x)", y: [0, 5], stegY: 1, h: 130, farge: "oransje", nx: .2, punkt: [{ x: 3, navn: "(3; 4,5)", dx: 0, dy: 22 }] }], merk: [3], xnavn: "x", alt: "Grafen til f og arealfunksjonen A" }), t: D`$f(t)=3-t$ og $A(x)=\int_0^x f(t)\,dt=3x-\frac{x^2}{2}$. $A$ er størst der $f$ er null, og $A(6)=0$ fordi de to trekantene er like store.` },
      D`Det gir også svaret på spørsmålet om $e^{-x^2}$. Funksjonen er kontinuerlig, så $A(x)=\int_0^x e^{-t^2}\,dt$ er en antiderivert. Den *finnes*, og vi kan regne ut verdiene så nøyaktig vi vil. Den kan bare ikke skrives med de funksjonene vi har navn på fra før. Slik kunne det også vært med $\ln(x)$, for fundamentalteoremet gir $\ln(x)=\int_1^x\frac{1}{t}\,dt$ når $x>0$. Hadde ingen funnet på logaritmen, ville den dukket opp her, som arealet under en hyperbel.`,
      { feil: D`$\int_{-1}^{1}\frac{1}{x^2}\,dx=\left[-\frac{1}{x}\right]_{-1}^{1}=-1-1=-2$`, rett: D`Funksjonen er positiv overalt, så svaret kan ikke være negativt. Teoremet krever at $f$ er kontinuerlig på *hele* $[a, b]$, og $\frac{1}{x^2}$ er ikke definert i $x=0$. Sjekk alltid forutsetningen først.` },
      { feil: D`$\int_1^3(x^2-2x)\,dx=\frac{27}{3}-9-\frac{1}{3}-1$`, rett: D`Hele $F(1)$ skal trekkes fra, så det må stå parentes: $(9-9)-\left(\frac{1}{3}-1\right)=\frac{2}{3}$. Fortegnsfeil i den andre parentesen er den vanligste feilen i hele integralregningen.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + "Regn ut.", D`$\int_0^2(3x^2+1)\,dx$`, D`$\int_1^e\frac{2}{x}\,dx$`, D`$\int_1^4\frac{1}{\sqrt{x}}\,dx$`), svar: svar(D`$\left[x^3+x\right]_0^2=10$`, D`$\left[2\ln(x)\right]_1^e=2$`, D`$\left[2\sqrt{x}\right]_1^4=4-2=2$`) },
      { grad: 2, sp: abc(D`La $A(x)=\int_1^x(t^2-4)\,dt$.`, D`Hva er $A(1)$ og $A'(3)$?`, D`For hvilken $x>1$ har $A$ et bunnpunkt?`), svar: svar(D`$A(1)=0$ og $A'(3)=9-4=5$`, D`$A'(x)=x^2-4$ skifter fra negativ til positiv i $x=2$.`) },
      { grad: 3, sp: UTEN + D`Finn $b>0$ slik at $\int_0^b(2x-3)\,dx=10$.`, svar: D`$b^2-3b=10$ gir $b=5$ eller $b=-2$. Siden $b>0$, er $b=5$.` },
      { grad: 3, sp: D`Forklar hvorfor $\int_{-a}^{a}x^3\,dx=0$ for alle $a$, først med en figur og så med regning.`, svar: D`Grafen er symmetrisk om origo, så arealet under aksen for $x<0$ er like stort som arealet over for $x>0$, og de opphever hverandre. Med regning: $\left[\frac{x^4}{4}\right]_{-a}^{a}=\frac{a^4}{4}-\frac{a^4}{4}=0$.` },
      { grad: 4, sp: abc(D`En student skriver: «$\int_0^x(2t+1)\,dt=x^2+x+C$».`, "Hva er galt?", D`Hva er den deriverte av $\int_0^x(2t+1)\,dt$, og hva er den deriverte av $\int_0^3(2t+1)\,dt$?`), svar: svar(D`Integralet har grenser og er derfor helt bestemt: $x^2+x$, uten $C$.`, D`Den første er $2x+1$. Den andre er 0, for integralet er et tall (12).`) },
      { grad: 5, sp: D`La $G(x)=\int_0^{x^2}e^{t}\,dt$. Finn $G'(x)$ på to måter: ved å regne ut integralet, og ved å bruke kjerneregelen på $A(u)=\int_0^u e^t\,dt$ med $u=x^2$. Finn så den deriverte av $\int_0^{x^2}e^{-t^2}\,dt$.`, svar: D`$G(x)=e^{x^2}-1$, så $G'(x)=2x\,e^{x^2}$. Med kjerneregelen: $A'(u)\cdot u'=e^u\cdot 2x$, det samme. For den siste finnes ingen formel for integralet, men kjerneregelen virker likevel: $e^{-(x^2)^2}\cdot 2x=2x\,e^{-x^4}$.` },
      { grad: 5, sp: D`Beviset for første del sier at $m$ og $M$ går mot $f(x)$. Vis med funksjonen $f(x)=0$ for $x<1$ og $f(x)=2$ for $x\geq 1$ hva som går galt når $f$ ikke er kontinuerlig. Hvordan ser $A(x)=\int_0^x f(t)\,dt$ ut?`, svar: D`I $x=1$ er $m=0$ og $M=2$ på alle intervaller som inneholder tall på begge sider av 1, uansett hvor små de er. $A(x)=0$ for $x\leq 1$ og $A(x)=2x-2$ for $x>1$. $A$ er kontinuerlig, men har en knekk i $x=1$, så $A'(1)$ finnes ikke.` }
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Areal mellom grafer", ferd: ["m13-areal"], antall: [1, 1, 2, 1, 1], inn: [
      D`Et område avgrenset av to grafer deler vi opp på samme måte som før: i smale, loddrette striper. Er $f$ øverst og $g$ nederst, er stripa ved $x$ så høy som avstanden mellom dem, $f(x)-g(x)$.`,
      { regel: D`Er $f(x)\geq g(x)$ på $[a, b]$, er arealet mellom grafene

        $$A=\int_a^b\left(f(x)-g(x)\right)dx$$`, navn: "Øverste minus nederste" },
      D`Formelen gjelder uansett hvor området ligger i forhold til $x$-aksen. Flytter vi begge grafene opp like mye, endrer ikke $f(x)-g(x)$ seg. Et område helt under aksen er ikke noe spesialtilfelle: Da er det aksen som er øverst, $f(x)=0$, og arealet blir $-\int g(x)\,dx$.`,
      { eks: D`Finn arealet mellom grafene til $f(x)=-x^2+2x+3$ og $g(x)=x+1$.`, navn: "Finn grensene først", f: areal({ x: [-2, 4], y: [-3, 5], b: 340, h: 270, f: [{ f: x => -x * x + 2 * x + 3, navn: "f", navnX: 2.55, farge: "bla" }, { f: x => x + 1, navn: "g", navnX: 3.4, farge: "gronn" }], flate: { f: x => -x * x + 2 * x + 3, g: x => x + 1, a: -1, b: 2 }, punkt: [{ x: -1, y: 0, farge: "rod" }, { x: 2, y: 3, farge: "rod" }] }), los: [
        D`Skjæringspunktene: $-x^2+2x+3=x+1$ gir $x^2-x-2=0$, så $x=-1$ eller $x=2$.`,
        D`Hvem er øverst? For $x=0$ er $f(0)=3$ og $g(0)=1$, så $f$ ligger øverst i hele intervallet. (Grafene er kontinuerlige og kan bare bytte plass der de skjærer hverandre.)`,
        D`$\int_{-1}^{2}(-x^2+x+2)\,dx=\left[-\frac{x^3}{3}+\frac{x^2}{2}+2x\right]_{-1}^{2}$`,
        D`$=\left(-\frac{8}{3}+2+4\right)-\left(\frac{1}{3}+\frac{1}{2}-2\right)=\frac{10}{3}+\frac{7}{6}=\frac{9}{2}$`] },
      D`### Når grafene bytter plass
      Integrerer vi $f(x)-g(x)$ tvers over et skjæringspunkt, blir den ene delen positiv og den andre negativ, og arealene trekkes fra hverandre. Da må vi dele opp.`,
      { eks: D`Finn det samlede arealet mellom grafene til $f(x)=x^3-3x$ og $g(x)=x$.`, navn: "To områder", f: areal({ x: [-3, 3], y: [-4, 4], b: 320, h: 270, f: [{ f: x => x ** 3 - 3 * x, navn: "f", navnX: 1.25, ved: -1, farge: "bla" }, { f: x => x, navn: "g", navnX: 2.7, farge: "gronn", ved: -1 }], flate: { f: x => x ** 3 - 3 * x, g: x => x, a: -2, b: 2, todelt: true } }), los: [
        D`$x^3-3x=x$ gir $x^3-4x=x(x^2-4)=0$, så $x=-2$, $x=0$ eller $x=2$.`,
        D`Fra $-2$ til 0 er $f$ øverst (prøv $x=-1$: $f=2$ og $g=-1$). Fra 0 til 2 er $g$ øverst.`,
        D`$\int_{-2}^{0}(x^3-4x)\,dx=\left[\frac{x^4}{4}-2x^2\right]_{-2}^{0}=0-(4-8)=4$`,
        D`Av symmetrigrunner er det andre området like stort. Samlet areal er 8.`,
        D`Uten oppdeling hadde vi fått $\int_{-2}^{2}(x^3-4x)\,dx=0$. Riktig integral, men galt svar på spørsmålet.`] },
      D`Skrivemåten $\int_a^b|f(x)-g(x)|\,dx$ sier det samme på én linje, og den kan et digitalt verktøy bruke direkte. For hånd må vi uansett finne ut hvor uttrykket skifter fortegn. Er arealet *kjent* og en grense eller en linje ukjent, blir integralet en likning, og den løser vi som andre likninger.`,
      { f: cas([["Løs(x^3 - 3x = x)", D`$x=-2$, $x=0$, $x=2$`], ["Integral(abs(x^3 - 4x), -2, 2)", D`$8$`]]), t: "Kontroll med CAS" },
      { eks: D`Linja $y=\frac{x}{2}$ og grafen til $\sqrt{x}$ avgrenser et område. Finn arealet. Finn så den loddrette linja $x=c$ som deler området under $\sqrt{x}$ fra 0 til 4 i to like store deler.`, navn: "Del et areal", los: [
        D`$\sqrt{x}=\frac{x}{2}$ gir $x=0$ eller $x=4$. Mellom dem ligger $\sqrt{x}$ øverst.`,
        D`$\int_0^4\left(\sqrt{x}-\frac{x}{2}\right)dx=\left[\frac{2}{3}x\sqrt{x}-\frac{x^2}{4}\right]_0^4=\frac{16}{3}-4=\frac{4}{3}$`,
        D`Arealet under $\sqrt{x}$ alene er $\frac{16}{3}$. Vi vil ha $\int_0^c\sqrt{x}\,dx=\frac{8}{3}$.`,
        D`$\frac{2}{3}c^{\frac{3}{2}}=\frac{8}{3}$ gir $c^{\frac{3}{2}}=4$, så $c=4^{\frac{2}{3}}=\sqrt[3]{16}\approx 2,52$.`] },
      { feil: D`Arealet mellom $x$-aksen og $f(x)=x^2-4$ fra $-2$ til 2 er $\int_{-2}^{2}(x^2-4)\,dx=-\frac{32}{3}$.`, rett: D`Integralet er regnet riktig, men et areal er aldri negativt. Grafen ligger under aksen, så aksen er øverst: $\int_{-2}^{2}(0-(x^2-4))\,dx=\frac{32}{3}$.` },
      D`Arbeidsgangen er den samme hver gang. Finn skjæringspunktene, for de gir grensene hvis oppgaven ikke gjør det. Finn ut hvem som er øverst i hvert delintervall. En testverdi er nok, fordi kontinuerlige grafer bare kan bytte plass der de møtes. Sett opp integralet av forskjellen, og trekk sammen *før* du integrerer. Da blir det færre ledd og færre fortegn å holde styr på. En rask skisse tar et halvt minutt og avslører nesten alle feil.`,
      { tenk: D`Hva skjer med arealet mellom to grafer hvis begge funksjonene ganges med 3? Og hvis begge grafene flyttes tre til høyre?`, svar: D`Ganges begge med 3, blir hver stripe tre ganger så høy, og arealet tre ganger så stort. Flyttes begge, flyttes området uten å endre form, og arealet er uendret når grensene flyttes med.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn arealet mellom grafen til $f(x)=4-x^2$ og $x$-aksen.`, svar: D`Nullpunktene er $\pm 2$. $\left[4x-\frac{x^3}{3}\right]_{-2}^{2}=\frac{16}{3}+\frac{16}{3}=\frac{32}{3}$.` },
      { grad: 2, sp: UTEN + D`Finn arealet mellom grafene til $f(x)=x^2$ og $g(x)=2x+3$.`, svar: D`$x^2=2x+3$ gir $x=-1$ og $x=3$. Linja er øverst. $\left[x^2+3x-\frac{x^3}{3}\right]_{-1}^{3}$ er $9+\frac{5}{3}=\frac{32}{3}$.` },
      { grad: 3, sp: UTEN + D`Finn arealet av området mellom grafen til $f(x)=x^2-2x$, $x$-aksen og linjene $x=0$ og $x=3$.`, svar: D`Grafen er under aksen fra 0 til 2 og over fra 2 til 3. $\int_0^2=\left[\frac{x^3}{3}-x^2\right]_0^2=-\frac{4}{3}$ og $\int_2^3=0-\left(-\frac{4}{3}\right)=\frac{4}{3}$. Arealet er $\frac{4}{3}+\frac{4}{3}=\frac{8}{3}$, mens integralet er 0.` },
      { grad: 4, sp: UTEN + D`Grafene til $f(x)=e^x$ og $g(x)=e^{-x}$ og linja $x=\ln(3)$ avgrenser et område. Finn arealet eksakt.`, svar: D`Grafene møtes i $x=0$. $\left[e^x+e^{-x}\right]_0^{\ln(3)}=3+\frac{1}{3}-2=\frac{4}{3}$.` },
      { grad: 4, sp: UTEN + D`For hvilken $k>0$ er arealet mellom $f(x)=kx-x^2$ og $x$-aksen lik 36?`, svar: D`Nullpunktene er 0 og $k$. $\left[\frac{kx^2}{2}-\frac{x^3}{3}\right]_0^k=\frac{k^3}{6}=36$ gir $k^3=216$, altså $k=6$.` },
      { grad: 5, sp: D`En rett linje gjennom origo skal dele området mellom $f(x)=2x-x^2$ og $x$-aksen i to like store deler. Finn stigningstallet $m$ til linja.`, svar: D`Hele arealet er $\frac{2^3}{6}=\frac{4}{3}$. Linja $y=mx$ møter parabelen når $x=2-m$. Med $k=2-m$ er arealet mellom dem $\int_0^k(kx-x^2)\,dx=\frac{k^3}{6}$. Det skal være $\frac{2}{3}$: $k^3=4$, så $m=2-\sqrt[3]{4}\approx 0,41$.` }
    ] },
/* ---------------------------------------------------------------- 3E */
  { navn: "Fra fart til mengde", ferd: ["m13-samlet"], antall: [1, 1, 2, 1, 1], inn: [
      D`Andre del av fundamentalteoremet kan leses fra høyre mot venstre. Skriver vi $f'$ der det sto $f$, blir den

      $$\int_a^b f'(x)\,dx=f(b)-f(a)$$

      **Integralet av en endringsfart er den samlede endringen.** Det gjelder alt som har en endringsfart: strekning og fart, vann og liter per minutt, energi og effekt, dybde og stigning. Setningen gir endringen, ikke mengden. Vil du vite hvor mye det *er*, må du legge til det du startet med.`,
      { regel: D`Enheten til $\int_a^b f(x)\,dx$ er enheten til $f$ ganget med enheten til $x$. Meter per sekund ganger sekunder blir meter. Kilowatt ganger timer blir kilowattimer.`, navn: "Les enheten" },
      D`Regelen følger av definisjonen, for integralet er en sum av produkter $f(x_i)\cdot\Delta x$. Den er den raskeste måten å finne ut hva et integral betyr, og hvilke tall som må gjøres om før du regner.`,
      { eks: D`Når det sprenges under havet, kan borehull treffe sprekker med vann. På Bokn-siden av Rogfast har innlekkasje bremset arbeidet (Anlegg&Transport, desember 2026). Tenk deg at det renner inn 5500 liter i minuttet i starten, og at lekkasjen minker mens fjellet tettes, slik at den etter $t$ timer er $q(t)=5500\cdot e^{-0,2t}$ liter per minutt. (Mengden og modellen er våre, ikke byggherrens.) Hvor mye vann må pumpes ut de ti første timene?`, navn: "Pass på enhetene", los: [
        D`$q$ er i liter per *minutt*, men $t$ er i *timer*. Vi gjør om: $5500\cdot 60=330\,000$ liter per time, altså 330 kubikkmeter per time.`,
        D`$V=\int_0^{10}330\cdot e^{-0,2t}\,dt=\left[-1650\cdot e^{-0,2t}\right]_0^{10}=1650\cdot(1-e^{-2})\approx 1427$`,
        D`Det er omtrent 1430 kubikkmeter, litt over et halvt svømmebasseng på 50 meter.`,
        D`Selv om modellen fikk løpe i det uendelige, ville det aldri kommet mer enn 1650 kubikkmeter, for $e^{-0,2t}$ går mot null.`] },
      D`### Forflytning og strekning
      Integrerer vi farten $v(t)$, får vi endringen i *posisjon*. Går noe fram og så tilbake, teller tilbaketuren negativt. Vil vi vite hvor langt det har beveget seg i alt, må vi integrere $|v(t)|$, altså banefarten.`,
      { eks: D`Et punkt beveger seg langs en linje med farten $v(t)=3t^2-12t+9$ meter per sekund. Finn forflytningen og strekningen de fire første sekundene.`, navn: "Fram og tilbake", f: areal({ x: [0, 5], y: [-4, 10], stegY: 2, b: 350, h: 240, xnavn: "s", ynavn: "m/s", f: [{ f: t => 3 * t * t - 12 * t + 9, fra: 0, til: 4.1, navn: "v", navnX: .35, farge: "bla" }], flate: { f: t => 3 * t * t - 12 * t + 9, a: 0, b: 4, todelt: true, farge: "gronn" } }), los: [
        D`En antiderivert er $s(t)=t^3-6t^2+9t$. Forflytningen er $s(4)-s(0)=64-96+36=4$ meter.`,
        D`Farten er null når $t^2-4t+3=0$, altså for $t=1$ og $t=3$. Mellom dem er den negativ.`,
        D`$s(0)=0$, $s(1)=4$, $s(3)=0$ og $s(4)=4$. Punktet går 4 meter fram, 4 tilbake og 4 fram igjen.`,
        D`Strekningen er 12 meter, tre ganger så lang som forflytningen.`] },
      D`### Inn og ut på samme tid
      Renner det både inn og ut, integrerer vi forskjellen. Og der de to er like store, skjer det noe: Mengden slutter å vokse eller slutter å minke. Det er første del av fundamentalteoremet i praksis.`,
      { eks: D`I et basseng renner det inn $8t-t^2$ kubikkmeter per time, der $t$ er timer etter midnatt og $0\leq t\leq 8$. Pumpene tar hele tida ut 12 kubikkmeter per time. Ved midnatt er det 40 kubikkmeter i bassenget. Når er det minst og når er det mest vann, og hvor mye?`, navn: "Netto endring", los: [
        D`Netto endring er $n(t)=8t-t^2-12=-(t-2)(t-6)$. Den er negativ før $t=2$, positiv mellom 2 og 6 og negativ etter 6.`,
        D`Vannmengden synker altså til kl. 2, stiger til kl. 6 og synker igjen.`,
        D`$\int_0^2 n(t)\,dt=\left[4t^2-\frac{t^3}{3}-12t\right]_0^2=16-\frac{8}{3}-24=-\frac{32}{3}$. Kl. 2 er det $40-\frac{32}{3}\approx 29,3$ kubikkmeter.`,
        D`$\int_2^6 n(t)\,dt=0-\left(-\frac{32}{3}\right)=\frac{32}{3}$. Kl. 6 er det 40 igjen. Fra kl. 6 til 8 forsvinner $\frac{32}{3}$, så også kl. 8 er det omtrent 29,3.`,
        D`Mest vann er det både kl. 0 og kl. 6, minst kl. 2 og kl. 8. Husk å sammenligne med endepunktene. De er lette å glemme når man bare leter der den deriverte er null.`] },
      D`### Gjennomsnitt
      Gjennomsnittet av fem tall er summen delt på fem. Hva er gjennomsnittet av en *funksjon*, som har uendelig mange verdier? Vi tar $n$ verdier med jevn avstand og lar $n$ vokse. Summen $\frac{1}{n}\sum f(x_i)$ er det samme som $\frac{1}{b-a}\sum f(x_i)\cdot\Delta x$, og grenseverdien er et integral.`,
      { regel: D`Gjennomsnittet av en kontinuerlig funksjon $f$ på $[a, b]$ er

        $$\frac{1}{b-a}\int_a^b f(x)\,dx$$

        Det er høyden i rektangelet som har samme bredde og samme areal som området under grafen.`, navn: "Gjennomsnittsverdi" },
      { eks: D`Temperaturen et døgn i mai var omtrent $T(t)=-\frac{1}{8}t^2+3t+2$ grader celsius, der $t$ er timer etter midnatt. Finn gjennomsnittstemperaturen, og når på dagen temperaturen var lik gjennomsnittet.`, navn: "Et døgn", los: [
        D`$\frac{1}{24}\int_0^{24}T(t)\,dt=\frac{1}{24}\left[-\frac{t^3}{24}+\frac{3t^2}{2}+2t\right]_0^{24}=\frac{-576+864+48}{24}=14$`,
        D`Gjennomsnittet var 14 °C. Det høyeste var $T(12)=20$ °C og det laveste $T(0)=2$ °C. Gjennomsnittet er altså *ikke* midt mellom det høyeste og det laveste, som er 11 °C.`,
        D`$-\frac{1}{8}t^2+3t+2=14$ gir $t^2-24t+96=0$, så $t=12\pm 4\sqrt{3}$. Det er litt over kl. 5 og litt før kl. 19.`] },
      { feil: D`Farten er 90 km/t i 20 minutter, så $\int_0^{20}90\,dt=1800$ km.`, rett: D`Timer i farten og minutter i tida passer ikke sammen. $\int_0^{1/3}90\,dt=30$ km. Skriv enhetene ved siden av tallene *før* du integrerer.` }
    ], oppg: [
      { grad: 1, sp: abc("Hva slags størrelse og enhet får vi når vi integrerer", D`effekt i kilowatt over tid i timer?`, D`kostnad per meter over lengde i meter?`, D`akselerasjon i m/s² over tid i sekunder?`), svar: svar("Energi i kilowattimer.", "Kostnad i kroner.", "Endring i fart, i m/s.") },
      { grad: 2, sp: UTEN + D`En tank inneholder 50 liter. Det renner inn $6+2t$ liter per minutt. Hvor mye er det i tanken etter 5 minutter?`, svar: D`$\int_0^5(6+2t)\,dt=\left[6t+t^2\right]_0^5=55$. I tanken er det $50+55=105$ liter.` },
      { grad: 3, sp: UTEN + D`En bil bremser fra 20 m/s med farten $v(t)=20-4t$. Hvor langt går den før den stopper?`, svar: D`Den stopper når $t=5$. $\int_0^5(20-4t)\,dt=\left[20t-2t^2\right]_0^5=50$ meter.` },
      { grad: 3, sp: MED + D`I et løp driver laget $s(t)$ meter tunnel per uke, der $s(t)=55-15e^{-0,1t}$ og $t$ er uker etter start. (Tallene er laget for oppgaven.) Hvor mye driver de i gjennomsnitt per uke det første halvåret, 26 uker?`, svar: D`En antiderivert er $S(t)=55t+150e^{-0,1t}$. $S(26)-S(0)=1430+11,14-150=1291,14$. Delt på 26 blir det omtrent 49,7 meter per uke.` },
      { grad: 4, sp: abc(D`En vogn har farten $v(t)=t^2-6t+8$ m/s langs en rett linje, $0\leq t\leq 5$.`, "Finn forflytningen.", "Finn strekningen.", D`Når er vogna lengst fra startpunktet?`), svar: svar(D`$\left[\frac{t^3}{3}-3t^2+8t\right]_0^5=\frac{125}{3}-75+40=\frac{20}{3}$ meter`, D`$v=0$ for $t=2$ og $t=4$. Posisjonene er $s(2)=\frac{20}{3}$, $s(4)=\frac{16}{3}$ og $s(5)=\frac{20}{3}$. Strekningen er $\frac{20}{3}+\frac{4}{3}+\frac{4}{3}=\frac{28}{3}$ meter.`, D`Både for $t=2$ og $t=5$, $\frac{20}{3}$ meter unna.`) },
      { grad: 5, sp: D`Vis at hvis $f$ er kontinuerlig på $[a, b]$, finnes det alltid et sted der $f(x)$ er lik gjennomsnittet. Hva kan gå galt hvis $f$ har et sprang?`, svar: D`Er $m$ den minste og $M$ den største verdien, er $\int_a^b f(x)\,dx$ minst $m(b-a)$ og høyst $M(b-a)$, så gjennomsnittet ligger mellom $m$ og $M$. En kontinuerlig funksjon tar alle verdier mellom to av verdiene sine (skjæringssetningen), også denne. Med sprang kan verdien hoppes over: $f(x)=0$ på første halvdel og $f(x)=2$ på andre har gjennomsnitt 1, men er aldri 1.` }
    ] },
/* ---------------------------------------------------------------- 3F */
  { navn: "Test deg selv", ferd: [], km: "KM3100 KM3102 KM3120", inn: [
      D`Et integral kan være mange ting. Før du regner, må du avgjøre hva som er *spurt om*: et tall eller en funksjon, et integral eller et areal, en endring eller en mengde.`,
      { tab: [["Spørsmålet", "Det du skal regne ut"], [D`Finn $\int f(x)\,dx$`, D`alle antideriverte, med $C$`], [D`Finn $\int_a^b f(x)\,dx$`, D`tallet $F(b)-F(a)$, som kan være negativt`], ["Finn arealet mellom grafen og aksen", "del opp der grafen skjærer aksen"], ["Hvor mye har det endret seg?", "integralet av endringsfarten"], ["Hvor mye er det?", "startverdien pluss integralet"], ["Hva er gjennomsnittet?", D`integralet delt på $b-a$`]], t: "Seks spørsmål og seks regnestykker" },
      { eks: D`$F$ er en antiderivert til $f(x)=x^2-2x-3$. Grafen til $F$ har et bunnpunkt med $y$-koordinat $-4$. Finn $F(x)$ og arealet mellom grafen til $f$ og $x$-aksen.`, navn: "To grafer på en gang", los: [
        D`$F'(x)=f(x)=(x+1)(x-3)$. $F'$ skifter fra negativ til positiv i $x=3$, så bunnpunktet er der.`,
        D`$F(x)=\frac{x^3}{3}-x^2-3x+C$. $F(3)=9-9-9+C=-4$ gir $C=5$.`,
        D`$F(x)=\frac{x^3}{3}-x^2-3x+5$`,
        D`Arealet: $f$ er negativ mellom $-1$ og 3, så arealet er $-(F(3)-F(-1))$. $F(-1)=-\frac{1}{3}-1+3+5=\frac{20}{3}$.`,
        D`$\frac{20}{3}-(-4)=\frac{32}{3}$. Arealet er *høydeforskjellen* mellom toppunktet og bunnpunktet til $F$.`] },
      { f: under({ x: [-3, 5], steg: 1, b: 380, fs: [{ f: x => x * x - 2 * x - 3, navn: "f", y: [-5, 5], stegY: 2, h: 130, farge: "bla", nx: .3 }, { f: x => x ** 3 / 3 - x * x - 3 * x + 5, navn: "F", y: [-5, 8], stegY: 2, h: 150, farge: "oransje", nx: 1.2, punkt: [{ x: -1, navn: "", farge: "rod" }, { x: 3, navn: "(3, −4)", dx: 10, dy: 6 }] }], merk: [-1, 3], alt: "Grafen til f og den antideriverte F" }), t: D`Der $f$ skjærer aksen, snur $F$. Arealet mellom $f$ og aksen er like stort som fallet i $F$.` },
      D`### Klarer du å gjøre rede for teoremet?
      Læreplanen bruker ordene «gjøre rede for» om både integralet som grenseverdi og fundamentalteoremet. Da holder det ikke å regne ut. Øv på å forklare dette uten notater, gjerne for noen som ikke har R2:

      1. Hva er $\int_a^b f(x)\,dx$? Svaret skal inneholde ordene «sum», «bredde» og «grenseverdi», og ikke ordet «antiderivert».
      2. Hva er $A(x)$, og hvorfor er $A'(x)=f(x)$? Tegn stripa. Si hvor du bruker at $f$ er kontinuerlig.
      3. Hvorfor følger $F(b)-F(a)$ av det? Her trenger du at to antideriverte skiller seg med en konstant.

      Hvis du svarer på det første spørsmålet med «det er den antideriverte», har du byttet om *hva integralet er* og *hvordan vi regner det ut*. Det er en vanlig feil, og den er alvorlig, for da blir teoremet meningsløst: Det sier at to ulike ting er like.

      ### Fortegn, grenser og parenteser
      De fleste regnefeilene er av tre slag. *Fortegn:* $F(a)$ skal trekkes fra i sin helhet, så sett parentes hver gang, også når $a=0$. Husk at $e^0=1$ og $\cos(0)=1$. En nedre grense som er 0, gir altså ikke alltid null. *Grenser:* Et areal krever skjæringspunkter, og en strekning krever at du vet hvor farten er null. *Konstanter:* $C$ hører til i ubestemte integraler og bare der.

      Du har en gratis kontroll på alt sammen. Deriver den antideriverte. Får du tilbake integranden, er den vanskelige delen riktig. Se så på figuren: Er svaret av rimelig størrelse, og har det riktig fortegn?

      ### Når digitale verktøy er med
      I undervisningen kan du bruke CAS eller Python til å kontrollere alt i kapitlet. Bruk dem til det de er gode til: å bekrefte et svar du har regnet ut, å finne skjæringspunkter i likninger du ikke kan løse for hånd, og å tegne grafen før du bestemmer grensene. Verktøyet svarer på det integralet du skriver inn. Om det var det *riktige* integralet, må du avgjøre selv.`
    ], oppg: [
      { grad: 2, sp: abc(UTEN + "Regn ut.", D`$\int\left(x^2-\frac{1}{x}+e^{-x}\right)dx$`, D`$\int_{-1}^{2}(x^2-1)\,dx$`), svar: svar(D`$\frac{x^3}{3}-\ln|x|-e^{-x}+C$`, D`$\left[\frac{x^3}{3}-x\right]_{-1}^{2}=\frac{2}{3}-\frac{2}{3}=0$`) },
      { grad: 2, sp: D`Er integralet i forrige oppgave, som ble 0, også arealet mellom grafen til $x^2-1$ og aksen? Forklar.`, svar: D`Nei. Grafen er under aksen fra $-1$ til 1 (integralet er $-\frac{4}{3}$) og over fra 1 til 2 (integralet er $\frac{4}{3}$). Arealet er $\frac{8}{3}$.` },
      { grad: 3, sp: UTEN + D`Finn $k>1$ slik at $\int_1^k\frac{3}{x}\,dx=6$.`, svar: D`$3\ln(k)=6$ gir $k=e^2$.` },
      { grad: 3, sp: UTEN + D`En ball kastes rett opp fra 2 meter over bakken. Farten er $v(t)=15-10t$ m/s. Finn høyden $h(t)$ og den største høyden.`, svar: D`$h(t)=15t-5t^2+2$. $v=0$ for $t=1,5$, og $h(1,5)=22,5-11,25+2=13,25$ meter.` },
      { grad: 4, sp: UTEN + D`Tangenten til $f(x)=x^2$ i punktet $(2, 4)$, grafen til $f$ og $x$-aksen avgrenser et område. Finn arealet.`, svar: D`Tangenten er $y=4x-4$ og skjærer aksen i $x=1$. Arealet under parabelen fra 0 til 2 er $\frac{8}{3}$. Trekanten under tangenten fra 1 til 2 er $\frac{1\cdot 4}{2}=2$. Området er $\frac{8}{3}-2=\frac{2}{3}$.` },
      { grad: 4, sp: abc(D`Funksjonen $f$ er kontinuerlig, og $\int_0^x f(t)\,dt=x\cdot e^{x}$ for alle $x$.`, D`Finn $f(x)$.`, D`Finn $\int_1^2 f(t)\,dt$.`), svar: svar(D`$f(x)=(x\,e^x)'=e^x+x\,e^x=(1+x)e^x$`, D`$2e^2-e$`) },
      { grad: 5, sp: D`Lag en funksjon $f$ som ikke er konstant, der gjennomsnittet på $[0, 2]$ er 5 og $f(0)=1$. Vis at den oppfyller kravene. Forklar hvordan du fant den.`, svar: D`For eksempel $f(x)=1+4x$: $\frac{1}{2}\left[x+2x^2\right]_0^2=\frac{10}{2}=5$. Man kan starte med $f(x)=1+kx$ og bestemme $k$ av $\frac{1}{2}(2+2k)=1+k=5$. Mange andre svar er riktige, for eksempel $1+3x^2$.` }
    ] }
  ],
  sam: [
    D`Det bestemte integralet er en grenseverdi av summer: $\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\Delta x$. Areal under aksen teller negativt.`,
    D`$F$ er en antiderivert til $f$ når $F'=f$. På et intervall er alle de andre $F(x)+C$.`,
    D`**Fundamentalteoremet**, når $f$ er kontinuerlig: Den deriverte av $\int_a^x f(t)\,dt$ er $f(x)$, og $\int_a^b f(x)\,dx=F(b)-F(a)$.`,
    D`Arealet mellom to grafer er $\int_a^b(\text{øverste}-\text{nederste})\,dx$. Del opp der grafene bytter plass.`,
    D`Integralet av en endringsfart er den samlede endringen. Gjennomsnittet av $f$ er $\frac{1}{b-a}\int_a^b f(x)\,dx$.`,
    D`Kontroller alltid ved å derivere, og sjekk at $f$ er kontinuerlig på hele $[a, b]$.`],
  samf: `<div style="display:grid;gap:1em;width:100%">` + F.svg(640, 196, (() => { const boks = (x, y, w, h, f, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + l.map((q, i) => F.tx(x + w / 2, y + 28 + i * 25, q, { s: i ? 16.5 : 18, v: i ? 600 : 700 })).join(""); return boks(10, 14, 220, 92, "bla", ["Integralet", "grenseverdi av summer", "areal med fortegn"]) + boks(410, 14, 220, 92, "gronn", ["Antiderivert", "F′ = f", "derivasjon baklengs"]) + F.linje(238, 46, 402, 46, { b: 3, pil: true, f: "rod" }) + F.linje(402, 76, 238, 76, { b: 3, pil: true, f: "rod" }) + F.tx(320, 34, "A′(x) = f(x)", { s: 17, f: "rod" }) + F.tx(320, 100, "F(b) − F(a)", { s: 17, f: "rod" }) + F.tx(320, 134, "Analysens fundamentalteorem", { s: 18 }) + F.tx(320, 160, "krever at f er kontinuerlig på hele intervallet", { s: 16, v: 600 }); })(), { alt: "Fundamentalteoremet knytter sammen integralet og antiderivasjon", maks: 640 }) + `</div>`
}
]];
}
