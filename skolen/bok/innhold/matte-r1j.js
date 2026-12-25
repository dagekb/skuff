/* Lærebok: Matematikk R1, kapittel 10 (omvendte funksjoner). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
const LB = t => 2967 / (1 + 129.7 * Math.exp(-.0861 * t));
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 10 */
{ navn: "Omvendte funksjoner", laer: [
    "Avgjøre om en funksjon har en omvendt funksjon, og finne den",
    "Forklare hvordan grafen, definisjonsmengden og verdimengden endrer seg",
    "Finne den deriverte av en omvendt funksjon uten å kjenne forskriften",
    "Si hvilke egenskaper den omvendte arver"],
  inn: [
    D`Hittil har vi spurt: *Hvor var breen i 1950?* Vi setter inn $t=50$ og får $R$. Men tenk deg at du går innover dalen mot Nigardsbreen og stopper ved en stein. Da er spørsmålet motsatt: *Når lå isen her?* Du kjenner $R$ og vil finne $t$.

    Å snu et spørsmål på denne måten gjør vi hele tiden. Hvor mange grader Fahrenheit er 20 °C, og hvor mange grader Celsius er 80 °F? Hva blir prisen for 3 kg, og hvor mange kilo får jeg for 200 kroner? Noen ganger går det fint å snu, andre ganger er det umulig. I dette kapitlet finner du ut hva som avgjør det.`],
  del: [
/* ---------------------------------------------------------------- 10A */
  { navn: "Fram og tilbake", ferd: ["m12-omvendte"], antall: [1, 1, 1, 1, 1], inn: [
      { regel: D`Den **omvendte funksjonen** til $f$ skrives $f^{-1}$ og gjør det motsatte av $f$:

        $$f(a)=b\quad\Leftrightarrow\quad f^{-1}(b)=a$$

        Derfor er $f^{-1}(f(x))=x$ og $f(f^{-1}(x))=x$. Definisjonsmengden til den ene er verdimengden til den andre.`, navn: "Omvendt funksjon" },
      D`Du kjenner allerede noen par: $e^x$ og $\ln(x)$, $x^3$ og $\sqrt[3]{x}$, «gang med 1,25» og «del på 1,25». Skrivemåten kan lure deg, for $f^{-1}(x)$ er *ikke* det samme som $\frac{1}{f(x)}$. Minus én er her ikke en eksponent, men et navn som betyr «baklengs». I GeoGebra og på kalkulatoren finner du den samme skrivemåten på knappen for $\sin^{-1}$, som går fra sinus tilbake til vinkelen.
`,
      { f: rute({ x: [-4, 5], y: [-4, 5], k: 26, p: {}, kurve: [{ r: t => [t, t], fra: -3.8, til: 4.8, farge: "graa", stiplet: true, navn: ["y = x", 4.1, 14, 26] }, { r: t => [t, Math.exp(t)], fra: -4, til: 1.6, farge: "bla", navn: ["eˣ", 1.2, -20, 0] }, { r: t => [Math.exp(t), t], fra: -4, til: 1.6, farge: "gronn", navn: ["ln(x)", 1.05, 14, 20] }], ekstra: (X, Y) => [[0, 1], [1, Math.E]].map(([a, b]) => `<path d="M${n1(X(a))} ${n1(Y(b))}L${n1(X(b))} ${n1(Y(a))}" stroke="${FARGE.rod}" stroke-width="1.8" stroke-dasharray="4 4"/><circle cx="${n1(X(a))}" cy="${n1(Y(b))}" r="5" fill="${FARGE.rod}"/><circle cx="${n1(X(b))}" cy="${n1(Y(a))}" r="5" fill="${FARGE.rod}"/>`).join(""), alt: "Grafene til e opphøyd i x og ln x er speilbilder i linja y lik x" }), t: D`Punktet $(a, b)$ på den ene grafen blir til $(b, a)$ på den andre. Grafene er speilbilder i linja $y=x$.` },
      D`### Når går det an å snu?
      La oss prøve med målingene av breen. *Når lå fronten 300 meter innenfor stedet den lå i 1900?* I tabellen finner vi 301 meter i 1922, 295 i 1929 og 298 i 1931. Fronten passerte altså stedet minst tre ganger, en gang på vei inn, en gang på vei ut og en gang inn igjen. Spørsmålet har ikke ett svar, og da finnes det ingen omvendt *funksjon*, for en funksjon skal gi nøyaktig ett tall ut.`,
      { rad: [
        { f: serie({ x: [1914, 1938], y: [150, 450], fra: 1914, til: 1936, steg: 6, stegY: 50, b: 280, h: 250, strl: 3.6 }, M => `<path d="M${n1(M.X(1914))} ${n1(M.Y(300))}H${n1(M.X(1938))}" stroke="${FARGE.rod}" stroke-width="2.4" stroke-dasharray="6 5"/>`), t: "Målingene: Linja ved 300 m treffer tre ganger" },
        { f: graf({ x: [0, 100], y: [0, 3000], steg: 20, stegY: 500, b: 280, h: 250, xnavn: "t", ynavn: "R", f: [{ f: LB, farge: "bla" }], linje: [{ x1: 0, y1: 1500, x2: 56.7, y2: 1500, farge: "rod", stiplet: true }, { x1: 56.7, y1: 0, x2: 56.7, y2: 1500, farge: "rod", stiplet: true }], punkt: [{ x: 56.7, y: 1500, farge: "rod" }] }), t: "Modellen: Hver vannrett linje treffer én gang" }], t: "Bare den høyre grafen kan snus." },
      { regel: D`$f$ er **injektiv** (en-entydig) når to ulike $x$-verdier aldri gir samme $y$-verdi. Da treffer hver vannrett linje grafen høyst én gang, og $f$ har en omvendt funksjon.

        En funksjon som er **monoton**, altså voksende hele veien eller avtakende hele veien, er alltid injektiv.`, navn: "Når finnes den omvendte?" },
      D`Den siste setningen er lett å bevise: Er $f$ voksende og $x_1<x_2$, så er $f(x_1)<f(x_2)$. De kan altså ikke være like. Og nå har du et verktøy: Er $f'(x)>0$ på et intervall, er $f$ voksende der, og da kan den snus. Derivasjon avgjør om den omvendte finnes, også når du ikke klarer å finne en formel for den.

      ### Slik finner du forskriften
      Skriv $y=f(x)$, og løs likningen for $x$. Da har du regnet baklengs. Til slutt bytter du navn på variablene, slik at den omvendte også får $x$ som variabel.`,
      { eks: D`Finn den omvendte til $f(x)=\frac{2x+1}{x-3}$, og finn definisjonsmengden og verdimengden til begge.`, navn: "Løs for x", los: [
        D`$y=\frac{2x+1}{x-3}$. Gang med nevneren: $yx-3y=2x+1$.`,
        D`Samle $x$: $yx-2x=3y+1$, altså $x(y-2)=3y+1$ og $x=\frac{3y+1}{y-2}$.`,
        D`Bytt navn: $f^{-1}(x)=\frac{3x+1}{x-2}$.`,
        D`$f$ er definert for $x\neq 3$ og får alle verdier unntatt 2. $f^{-1}$ er definert for $x\neq 2$ og får alle verdier unntatt 3. De har byttet plass, og det har asymptotene også.`,
        D`Kontroll med et tall: $f(4)=9$ og $f^{-1}(9)=\frac{28}{7}=4$.`] },
      { eks: D`$f(x)=x^2-4x+7$ har ingen omvendt når $x$ kan være alle tall. Finn et område der den har det, og finn $f^{-1}$.`, navn: "Begrens først", los: [
        D`$f'(x)=2x-4$ er positiv for $x>2$. På $[2, \infty\rangle$ er $f$ voksende, så der går det.`,
        D`Fullstendig kvadrat: $y=(x-2)^2+3$, så $(x-2)^2=y-3$ og $x-2=\pm\sqrt{y-3}$.`,
        D`Vi har valgt $x\geq 2$, så $x-2$ er ikke negativ. Bare pluss er mulig: $x=2+\sqrt{y-3}$.`,
        D`$f^{-1}(x)=2+\sqrt{x-3}$ for $x\geq 3$. Hadde vi valgt $x\leq 2$, ville svaret vært $2-\sqrt{x-3}$.`] },
      { eks: D`Bruk den logistiske modellen $R(t)=\frac{2967}{1+129,7e^{-0,0861t}}$ til å finne når isfronten lå 1500 meter innenfor stedet fra 1900.`, navn: "Når lå isen her?", los: [
        D`Snu modellen én gang for alle: $1+129,7e^{-0,0861t}=\frac{2967}{R}$ gir $e^{-0,0861t}=\frac{2967-R}{129,7R}$.`,
        D`$t=\frac{1}{0,0861}\ln\left(\frac{129,7R}{2967-R}\right)$ for $0<R<2967$.`,
        D`$R=1500$ gir $t=\frac{1}{0,0861}\ln\left(\frac{194\,550}{1467}\right)\approx 56,8$, altså i 1956 eller 1957.`,
        D`Målingene viser 1468 m i 1956 og 1503 m i 1957. Så godt treffer modellen her. Men husk at den gjelder *fram til* 1988.`] }
    ], oppg: [
      { grad: 2, sp: D`Finn den omvendte funksjonen: a) $f(x)=3-2x$ b) $g(x)=e^{2x}+1$ c) $h(x)=\ln(x-4)$`, svar: svar(D`$f^{-1}(x)=\frac{3-x}{2}$`, D`$g^{-1}(x)=\frac{1}{2}\ln(x-1)$, $x>1$`, D`$h^{-1}(x)=e^x+4$`) },
      { grad: 3, sp: D`Fra Celsius til Fahrenheit: $F(c)=1,8c+32$. Finn den omvendte, og si hva den gjør. Finnes det en temperatur som er lik på begge skalaene? Hva har det med linja $y=x$ å gjøre?`, svar: D`$F^{-1}(x)=\frac{x-32}{1,8}$ gjør Fahrenheit om til Celsius. $1,8c+32=c$ gir $c=-40$. Der krysser grafen linja $y=x$, og speilbildet går gjennom samme punkt.` },
      { grad: 4, sp: D`Vis at $f(x)=x^3+x$ har en omvendt funksjon som er definert for alle reelle tall. Finn $f^{-1}(10)$ og $f^{-1}(-2)$ uten å finne forskriften.`, svar: D`$f'(x)=3x^2+1>0$, så $f$ er voksende og injektiv. $f(x)\to\pm\infty$ når $x\to\pm\infty$, og $f$ er kontinuerlig, så alle verdier forekommer. $f(2)=10$ gir $f^{-1}(10)=2$, og $f(-1)=-2$ gir $f^{-1}(-2)=-1$.` },
      { grad: 5, sp: D`En funksjon kan være injektiv uten å være monoton. Finn et eksempel. Må den i så fall være diskontinuerlig når den er definert på hele $\mathbb{R}$? Begrunn med skjæringssetningen.`, svar: D`Eksempel: $f(x)=x$ for $x\neq 0$ og $x\neq 1$, med $f(0)=1$ og $f(1)=0$. Ja: Er $f$ kontinuerlig, men ikke monoton, finnes $a<b<c$ der $f(b)$ er størst eller minst av de tre. Da antar $f$ samme verdi på begge sider av $b$, etter skjæringssetningen, og er ikke injektiv.` }
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "Stigningen snudd på hodet", ferd: ["m12-omvendt-derivert"], antall: [1, 1, 1, 1, 1], inn: [
      D`I 1956 trakk breen seg tilbake 64 meter i året, ifølge modellen. Hvor lang tid brukte den på én meter? Det er lett: $\frac{1}{64}$ år, altså litt under seks døgn. Går du 64 meter på ett år, går du én meter på en sekstifiredel av et år. Du har nettopp derivert en omvendt funksjon. $R'(t)$ måles i meter per år. Den omvendte, $t(R)$, har vekstfarten målt i *år per meter*, og de to tallene er inverse. Akkurat slik er det med løpere også. Noen oppgir farten i kilometer per time, andre i minutter per kilometer, og stiger den ene, synker den andre.`,
      { regel: D`La $f$ være deriverbar og ha en omvendt funksjon på et intervall. Er $f(a)=b$ og $f'(a)\neq 0$, så er

        $$\left(f^{-1}\right)'(b)=\frac{1}{f'(a)}$$

        Med $x$ som variabel: $\left(f^{-1}\right)'(x)=\frac{1}{f'(f^{-1}(x))}$.`, navn: "Den deriverte av en omvendt" },
      D`### To måter å se det på
      **Med grafen.** Speiling i $y=x$ bytter om «bort» og «opp». En tangent som går 1 bort og 2 opp, blir til en tangent som går 2 bort og 1 opp. Stigningstallet 2 blir til $\frac{1}{2}$.`,
      { f: rute({ x: [-1, 7], y: [-1, 7], k: 29, kurve: [{ r: t => [t, t], fra: -.8, til: 6.6, farge: "graa", stiplet: true }, { r: t => [t, t * t / 2 + .5], fra: 0, til: 3.55, farge: "bla", navn: ["f", 3.2, -16, 0] }, { r: t => [t * t / 2 + .5, t], fra: 0, til: 3.55, farge: "gronn", navn: ["f⁻¹", 3.4, 2, 26] }, { r: t => [2 + t, 2.5 + 2 * t], fra: -1.4, til: 1.9, farge: "rod" }, { r: t => [2.5 + 2 * t, 2 + t], fra: -1.4, til: 1.9, farge: "rod" }], ekstra: (X, Y) => `<circle cx="${n1(X(2))}" cy="${n1(Y(2.5))}" r="5.5" fill="${FARGE.rod}"/><circle cx="${n1(X(2.5))}" cy="${n1(Y(2))}" r="5.5" fill="${FARGE.rod}"/>` + tx(X(1.42), Y(4.7), "stigning 2", { s: 15.5, f: "rod" }) + tx(X(4.3), Y(1.75), "stigning ½", { s: 15.5, f: "rod" }), alt: "En graf og den omvendte med tangenter i to punkter som er speilbilder" }), t: D`Tangentene i speilpunktene har inverse stigningstall.` },
      D`**Med kjerneregelen.** Vi vet at $f(f^{-1}(x))=x$ for alle $x$ i definisjonsmengden til $f^{-1}$. Deriver begge sider. Kjernen er $f^{-1}(x)$, og vi får

      $$f'(f^{-1}(x))\cdot\left(f^{-1}\right)'(x)=1$$

      Del på den første faktoren, og regelen står der. Beviset forutsetter at $f^{-1}$ faktisk er deriverbar. Det er den når $f'\neq 0$, og det godtar vi uten bevis. Figuren gjør det rimelig: Speiler du en glatt kurve, blir den fortsatt glatt.`,
      { eks: D`$f(x)=x^3+x$. Finn likningen for tangenten til $f^{-1}$ i $x=10$.`, navn: "Uten forskrift", los: [
        D`Vi trenger $a$ slik at $f(a)=10$. $2^3+2=10$, så $a=2$ og $f^{-1}(10)=2$.`,
        D`$f'(x)=3x^2+1$ gir $f'(2)=13$.`,
        D`$\left(f^{-1}\right)'(10)=\frac{1}{13}$.`,
        D`Tangenten går gjennom $(10, 2)$: $y=2+\frac{1}{13}(x-10)$.`] },
      { feil: D`$\left(f^{-1}\right)'(10)=\frac{1}{f'(10)}=\frac{1}{301}$.`, rett: D`10 er en *$y$-verdi* for $f$. Tallet som skal inn i $f'$, er den $x$-verdien som gir 10, altså 2. Skriv alltid opp paret $f(2)=10$ først, så ser du hvem som er hvem.` },
      { eks: D`Bruk regelen til å bevise at $(\ln(x))'=\frac{1}{x}$ og at $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$ for $x>0$.`, navn: "Gamle regler på ny måte", los: [
        D`$\ln(x)$ er den omvendte til $f(x)=e^x$, og $f'(x)=e^x$.`,
        D`$(\ln(x))'=\frac{1}{f'(\ln(x))}=\frac{1}{e^{\ln(x)}}=\frac{1}{x}$.`,
        D`$\sqrt{x}$ er den omvendte til $f(x)=x^2$ for $x\geq 0$, og $f'(x)=2x$.`,
        D`$(\sqrt{x})'=\frac{1}{f'(\sqrt{x})}=\frac{1}{2\sqrt{x}}$ når $x>0$.`] },
      D`I kapittel 5 måtte vi arbeide mye mer for den deriverte av $\ln(x)$. Nå tar det én linje. Slik er det ofte i matematikken: Med et bedre verktøy blir det vanskelige lett.

      ### Der den deriverte er null
      Regelen krever $f'(a)\neq 0$. Hva skjer ellers? $f(x)=x^3$ har vannrett tangent i origo. Speiler vi den, blir den loddrett, og en loddrett linje har ikke noe stigningstall. Derfor er $\sqrt[3]{x}$ ikke deriverbar i 0, selv om grafen er helt sammenhengende. Det er akkurat det eksemplet du møtte i kapittel 3, og nå vet du hvor det kommer fra. Er $f'(a)$ *nesten* null, blir stigningstallet til den omvendte svært stort. Da gir en liten målefeil i $b$ en stor feil i $a$. Vil du vite *når* breen lå et sted, er svaret svært usikkert for steder der den nesten sto stille. Rundt 1980 endret fronten seg bare noen få meter i året, og da kan en målefeil på ti meter flytte svaret flere år.

      ### Oppskriften i praksis
      Oppgaver av denne typen har nesten alltid samme form. Du får $f$ og et tall $b$, og skal finne den deriverte av den omvendte i $b$. Finn først $a$ ved å løse $f(a)=b$. I skoleoppgaver kan du som regel gjette løsningen, for likningen er laget slik at et lite helt tall passer. Deriver så $f$, sett inn $a$, og snu brøken. Skal du ha tangenten, går den gjennom $(b, a)$ og ikke gjennom $(a, b)$. Tegn gjerne begge punktene i en liten skisse, så ser du med en gang om du har byttet dem om.`
    ], oppg: [
      { grad: 2, sp: D`$f(3)=7$ og $f'(3)=4$. $f$ har en omvendt funksjon. Hva er $f^{-1}(7)$ og $\left(f^{-1}\right)'(7)$?`, svar: D`3 og $\frac{1}{4}$` },
      { grad: 3, sp: D`Et badekar fylles slik at vannhøyden er $h(t)$ cm etter $t$ minutter. $h(5)=20$ og $h'(5)=3$. Hva betyr $\left(h^{-1}\right)'(20)$, og hva er verdien med enhet?`, svar: D`$\frac{1}{3}$ minutt per cm: Når vannet står på 20 cm, tar det omtrent 20 sekunder å stige én cm til.` },
      { grad: 4, sp: D`Vis med regelen at $\left(\sqrt[n]{x}\right)'=\frac{1}{n}x^{\frac{1}{n}-1}$ for $x>0$. Stemmer det med potensregelen?`, svar: D`$f(x)=x^n$ har $f'(x)=nx^{n-1}$, og $f^{-1}(x)=x^{\frac{1}{n}}$. Innsatt i $f'$ gir det $n\cdot x^{\frac{n-1}{n}}$. Den deriverte av den omvendte er da $\frac{1}{n}x^{-\frac{n-1}{n}}$, og $-\frac{n-1}{n}=\frac{1}{n}-1$. Ja, det er potensregelen med $r=\frac{1}{n}$.` },
      { grad: 5, sp: D`$f(x)=x+e^x$. Vis at $f$ har en omvendt funksjon, og finn $\left(f^{-1}\right)'(1)$. Bruk lineær tilnærming til å løse $x+e^x=1,1$ omtrent.`, svar: D`$f'(x)=1+e^x>0$. $f(0)=1$ og $f'(0)=2$, så $\left(f^{-1}\right)'(1)=\frac{1}{2}$. $f^{-1}(1,1)\approx 0+\frac{1}{2}\cdot 0,1=0,05$. Kontroll: $0,05+e^{0,05}\approx 1,1013$.` }
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Hva den omvendte arver", km: "KM3116 KM3111", inn: [
      D`Kjenner du grafen til $f$, vet du egentlig alt om $f^{-1}$. Speilingen bevarer noen egenskaper, bytter om på andre og snur noen på hodet. Det er nyttig å ha oversikten, for da kan du drøfte en omvendt funksjon uten å ha forskriften.`,
      { tab: [[D`$f$`, D`$f^{-1}$`], [D`punktet $(a, b)$`, D`punktet $(b, a)$`], ["definisjonsmengde", "verdimengde"], [D`nullpunkt i $x=a$`, D`skjærer $y$-aksen i $a$`], [D`vertikal asymptote $x=c$`, D`horisontal asymptote $y=c$`], ["voksende", "voksende"], ["avtakende", "avtakende"], [D`stigningstall $k$`, D`stigningstall $\frac{1}{k}$`]], t: "Speilingen oversatt" },
      { eks: D`Bevis at når $f$ er voksende, er også $f^{-1}$ voksende.`, navn: "Et kontrapositivt bevis", los: [
        D`Vi skal vise: Er $b_1<b_2$, så er $f^{-1}(b_1)<f^{-1}(b_2)$. Kall de to verdiene $a_1$ og $a_2$, så $f(a_1)=b_1$ og $f(a_2)=b_2$.`,
        D`Anta at $a_1\geq a_2$. Siden $f$ er voksende, er da $f(a_1)\geq f(a_2)$, altså $b_1\geq b_2$.`,
        D`Det er umulig når $b_1<b_2$. Altså er $a_1<a_2$, og $f^{-1}$ er voksende.`] },
      D`### Krumningen
      $e^x$ krummer oppover, og $\ln(x)$ krummer nedover. Er det alltid slik? Se for deg speilingen: Buen til en voksende funksjon som ligger *under* linja mellom to punkter, havner *over* linja etter speiling. For voksende funksjoner bytter altså krumningen. For avtakende funksjoner gjør den ikke det. Se på et eksempel: $\frac{1}{x}$ for $x>0$ krummer oppover, og den er sin egen omvendte. Vi kan bevise begge deler på én gang med kjerneregelen.`,
      { eks: D`Finn en formel for $\left(f^{-1}\right)''$, og bruk den til å forklare krumningen.`, navn: "Deriver en gang til", los: [
        D`Skriv $g=f^{-1}$. Da er $g'(x)=\frac{1}{f'(g(x))}=\left(f'(g(x))\right)^{-1}$.`,
        D`Kjerneregelen to ganger: $g''(x)=-\left(f'(g(x))\right)^{-2}\cdot f''(g(x))\cdot g'(x)$.`,
        D`Sett inn $g'(x)=\frac{1}{f'(g(x))}$: $g''(x)=-\frac{f''(a)}{(f'(a))^3}$ der $a=g(x)$.`,
        D`Er $f$ voksende, er $(f'(a))^3>0$, og $g''$ har motsatt fortegn av $f''$. Krumningen snus. Er $f$ avtakende, er $(f'(a))^3<0$, og fortegnet blir det samme.`] },
      D`Noen funksjoner er sine egne omvendte. Bruker du dem to ganger, er du tilbake der du startet: $\frac{1}{x}$, $10-x$ og funksjonen på figuren. Slike brukes blant annet i kryptering, der samme operasjon skal kunne låse og låse opp.`,
      { f: D`${graf({ x: [-1, 8], y: [-1, 8], stegY: 1, b: 290, h: 280, f: [{ f: x => x, farge: "graa", stiplet: true }, { f: x => 8 / (x + 1) - 1, fra: 0, til: 7, farge: "oransje" }], punkt: [{ x: 0, y: 7, farge: "rod" }, { x: 7, y: 0, farge: "rod" }, { x: 1, y: 3, farge: "rod" }, { x: 3, y: 1, farge: "rod" }] })}`, t: D`$f(x)=\frac{8}{x+1}-1$ er sin egen omvendte: Grafen er symmetrisk om $y=x$.` },
      D`### Finne verdier når likningen ikke kan løses
      Ofte finnes den omvendte, men ikke som en formel du kan skrive opp. $x^3+x=20$ har akkurat én løsning, men hva er den? Da lar vi en datamaskin lete. Siden $f$ er voksende, vet vi alltid om vi har gjettet for høyt eller for lavt, og kan halvere intervallet hver gang.`,
      { f: kode(["def f(x):", "    return x**3 + x", "", "def omvendt(y):", "    a = -100", "    b = 100", "    while b - a > 0.000001:", "        m = (a + b)/2", "        if f(m) < y:", "            a = m", "        else:", "            b = m", "    return round((a + b)/2, 4)", "", "print(omvendt(10), omvendt(20), omvendt(-2))"], { ut: ["2.0 2.5917 -1.0"] }), t: D`Funksjonen omvendt(y) finner $f^{-1}(y)$ ved halvering. Den virker for alle voksende, kontinuerlige funksjoner når svaret ligger mellom $-100$ og 100.` },
      D`Programmet bygger på to ting du kjenner: Skjæringssetningen sier at løsningen ligger i det intervallet vi beholder, og monotonien sier at det bare er én. Uten monotonien kunne programmet funnet én løsning og latt som det var den eneste. Det er et godt eksempel på hvorfor vi beviser ting også når vi har en datamaskin: Beviset forteller når du kan stole på den.

      I GeoGebra kan du skrive Invers(f) for å finne forskriften når det går an. Men kontroller svaret mot definisjonsmengden, for programmet vet ikke hvilken del av grafen du mener når funksjonen må begrenses først. For grafen holder det å skrive Speil(f, y = x), og den virker også når det ikke finnes noen formel.`
    ], oppg: [
      { grad: 1, sp: D`$f$ er voksende, har nullpunkt i $x=2$, går gjennom $(5, 9)$ og har den horisontale asymptoten $y=12$. Hva vet du om $f^{-1}$?`, svar: D`Den er voksende, skjærer $y$-aksen i $(0, 2)$, går gjennom $(9, 5)$ og har den vertikale asymptoten $x=12$.` },
      { grad: 3, sp: D`Vis at $f(x)=\frac{x+3}{x-1}$ er sin egen omvendte. For hvilke $a$ er $f(x)=\frac{x+a}{x-1}$ det?`, svar: D`$y(x-1)=x+a$ gir $x(y-1)=y+a$, så $x=\frac{y+a}{y-1}$. Samme forskrift for alle $a$. Bare $a=-1$ må utelates, for da er $f(x)=1$ konstant.` },
      { grad: 4, sp: D`En elev påstår: «Grafene til $f$ og $f^{-1}$ krysser alltid hverandre på linja $y=x$.» Undersøk med $f(x)=2-x$ og $f(x)=x^3$. Vis at påstanden er sann når $f$ er voksende.`, svar: D`$2-x$ er sin egen omvendte, så *alle* punktene er felles, også $(0, 2)$. Er $f$ voksende og $f(a)=f^{-1}(a)=b$, er også $f(b)=a$. Er $a<b$, må $f(a)<f(b)$, altså $b<a$. Selvmotsigelse. Tilsvarende for $a>b$, så $a=b$.` },
      { grad: 5, sp: D`Hvor mange runder går løkka i programmet når den starter med et intervall på 200 og stopper når det er mindre enn $10^{-6}$? Hvor mange ekstra runder koster hvert nye desimaltall?`, svar: D`$\frac{200}{2^n}<10^{-6}$ gir $n>\frac{\ln(2\cdot 10^8)}{\ln(2)}\approx 27,6$, altså 28 runder. Ett siffer til krever $\frac{\ln(10)}{\ln(2)}\approx 3,3$ runder i gjennomsnitt.` }
    ] },
/* ---------------------------------------------------------------- 10D */
  { navn: "Test deg selv", km: "KM3116 KM3110", inn: [
      D`Omvendte funksjoner dukker sjelden opp under eget navn i praktiske oppgaver. De ligger gjemt i spørsmålet. «Når er temperaturen 50 grader?», «Hvilken dose gir denne konsentrasjonen?», «Hvor mange kilometer rekker batteriet?». Alle ber deg gå fra $y$ til $x$. Skal du svare én gang, løser du en likning. Skal du svare mange ganger, for ulike verdier, lønner det seg å finne den omvendte funksjonen først.`,
      { eks: D`Lufttrykket i høyden $z$ km er omtrent $p(z)=1013e^{-0,12z}$ hPa. Klokka til en fjellklatrer måler trykk og viser høyde. Finn funksjonen den bruker, og finn hvor mange meter høyden endrer seg per hPa når trykket er 700 hPa.`, navn: "Høydemåleren", los: [
        D`$p$ er avtakende, så den omvendte finnes. $\frac{p}{1013}=e^{-0,12z}$ gir $z=-\frac{1}{0,12}\ln\left(\frac{p}{1013}\right)$.`,
        D`$z(700)=-\frac{1}{0,12}\ln(0,691)\approx 3,08$ km.`,
        D`Direkte: $z'(p)=-\frac{1}{0,12p}$, så $z'(700)\approx -0,0119$ km per hPa, altså omtrent 12 meter lavere for hver hPa trykket øker.`,
        D`Med regelen: $p'(z)=-0,12p=-84$ hPa per km, og $\frac{1}{-84}\approx -0,0119$. Samme svar.`,
        D`Tolkning: Faller lufttrykket med 10 hPa mens klatreren sover, viser klokka 120 meter for høyt om morgenen.`] },
      { rad: [
        { f: graf({ x: [0, 9], y: [0, 1100], stegY: 200, b: 280, h: 230, xnavn: "z", ynavn: "p (hPa)", f: [{ f: z => 1013 * Math.exp(-.12 * z), farge: "bla" }], punkt: [{ x: 3.08, y: 700, farge: "rod" }] }), t: "Trykket som funksjon av høyden" }, { f: graf({ x: [300, 1100], y: [0, 10], steg: 200, stegY: 2, b: 280, h: 230, xnavn: "p", ynavn: "z (km)", f: [{ f: p => -Math.log(p / 1013) / .12, fra: 305, til: 1013, farge: "gronn" }], punkt: [{ x: 700, y: 3.08, farge: "rod" }] }), t: "Høyden som funksjon av trykket" }], t: "Klokka måler p og viser z." },
      D`Siste linje viser hvorfor det er verdt å derivere den omvendte. Klokka gjør ikke feil. Den bruker en riktig funksjon med feil forutsetning, nemlig at trykket ved havet er 1013 hPa. Derfor skal en klatrer stille inn klokka hver gang hun står et sted med kjent høyde. Du har sett mønsteret før: Breen fulgte også en riktig utregning, helt til forutsetningen sviktet.

      Legg også merke til at svaret avhenger av hvor klatreren er. Ved havet er $z'(1013)\approx -0,0082$, altså drøyt åtte meter per hPa. Høyere opp er lufta tynnere, og da må man klatre lenger for at trykket skal synke like mye. Den deriverte av den omvendte er en *funksjon*, ikke ett tall.

      ### Slik unngår du de vanligste feilene
      Gi variablene navn etter hva de betyr, i stedet for å bytte om $x$ og $y$. I eksemplet over heter de $p$ og $z$ hele veien, og da er det umulig å blande dem. Skriv opp ett tallpar, for eksempel «trykket er 700 når høyden er 3,08», og bruk det som kontroll begge veier. Sjekk definisjonsmengden: En logaritme tåler ikke negative tall, og en kvadratrot heller ikke, så den omvendte har ofte en begrensning som ikke synes i den opprinnelige funksjonen. Og når du deriverer, spør: Hvilken enhet skal svaret ha? Meter per hPa og hPa per meter er to helt ulike ting, og enheten avslører med en gang om du har glemt å snu brøken.

      Husk også at det ikke er *funksjonen* alene som avgjør om den kan snus, men funksjonen sammen med definisjonsmengden. $x^2$ kan ikke snus på hele tallinja, men den kan snus på $[0, \infty\rangle$, og også på $[3, 5]$. En kurve som går opp og ned, kan deles i biter der hver bit er monoton. Bitene finner du med fortegnslinja til $f'$, og så har hver av dem sin egen omvendte.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn $f^{-1}(x)$ når $f(x)=\frac{x}{4}-3$, og kontroller med et tall.`, svar: D`$f^{-1}(x)=4(x+3)=4x+12$. $f(8)=-1$ og $f^{-1}(-1)=8$.` },
      { grad: 2, sp: UTEN + D`$f(x)=\sqrt{x+5}$. Finn $D_f$ og $V_f$, og finn $f^{-1}$ med definisjonsmengde.`, svar: D`$D_f=[-5, \infty\rangle$ og $V_f=[0, \infty\rangle$. $f^{-1}(x)=x^2-5$ for $x\geq 0$.` },
      { grad: 3, sp: UTEN + D`$f(x)=x^5+2x+1$. Forklar hvorfor $f^{-1}$ finnes, og finn $\left(f^{-1}\right)'(4)$.`, svar: D`$f'(x)=5x^4+2>0$. $f(1)=4$ og $f'(1)=7$, så svaret er $\frac{1}{7}$.` },
      { grad: 3, sp: MED + D`Massen til en kylling er $m(t)=40\cdot 1,09^t$ gram etter $t$ dager. Finn en funksjon som gir alderen når du kjenner massen, og bruk den på 250 g og 500 g. Hvorfor er forskjellen lik fordoblingstiden?`, svar: D`$t(m)=\frac{\ln(m/40)}{\ln(1,09)}$. $t(250)\approx 21,3$ og $t(500)\approx 29,3$ dager. Når massen dobles, øker telleren med $\ln(2)$. Forskjellen er derfor $\frac{\ln(2)}{\ln(1,09)}\approx 8,0$ dager, altså fordoblingstiden.` },
      { grad: 4, sp: UTEN + D`$f(x)=x+\frac{1}{x}$ for $x>0$. Vis at $f$ ikke har noen omvendt funksjon, men at den har det for $x\geq 1$. Finn forskriften.`, svar: D`$f(2)=f\left(\frac{1}{2}\right)=2,5$. $f'(x)=1-\frac{1}{x^2}>0$ for $x>1$. $x^2-yx+1=0$ gir $x=\frac{y\pm\sqrt{y^2-4}}{2}$. Produktet av røttene er 1, så den som er minst 1, har pluss: $f^{-1}(x)=\frac{x+\sqrt{x^2-4}}{2}$, $x\geq 2$.` },
      { grad: 5, sp: UTEN + D`La $f$ være deriverbar på et intervall rundt 0, med $f(0)=0$ og $f'(x)=1+(f(x))^2$. Forklar at $f$ har en omvendt funksjon $g$. Vis at $g'(x)=\frac{1}{1+x^2}$. Hvor bratt er $g$ på det meste?`, svar: D`$f'(x)\geq 1>0$, så $f$ er voksende og har en omvendt. $g'(x)=\frac{1}{f'(g(x))}=\frac{1}{1+(f(g(x)))^2}=\frac{1}{1+x^2}$. Størst for $x=0$, der stigningstallet er 1.` }
    ] }
  ],
  sam: [
    D`$f(a)=b\Leftrightarrow f^{-1}(b)=a$. $f^{-1}$ er ikke $\frac{1}{f}$.`,
    D`Den omvendte finnes når $f$ er injektiv. Er $f'>0$ (eller $f'<0$) på et intervall, er den det.`,
    D`Forskriften: Løs $y=f(x)$ for $x$. Velg riktig fortegn foran rottegn.`,
    D`Grafene er speilbilder i $y=x$. Definisjonsmengde og verdimengde bytter plass.`,
    D`$\left(f^{-1}\right)'(b)=\frac{1}{f'(a)}$ der $f(a)=b$. Enheten blir også snudd.`,
    D`Er $f$ voksende, er $f^{-1}$ voksende med motsatt krumning.`
  ],
  samf: F.svg(560, 150, `<rect x="205" y="16" width="150" height="50" rx="8" fill="${FARGE.bla}" fill-opacity=".16" stroke="${FARGE.bla}" stroke-width="2.4"/><rect x="205" y="90" width="150" height="50" rx="8" fill="${FARGE.gronn}" fill-opacity=".16" stroke="${FARGE.gronn}" stroke-width="2.4"/>` + F.tx(280, 48, "f", { s: 21, f: "bla" }) + F.tx(280, 122, "f⁻¹", { s: 21, f: "gronn" }) + F.tx(70, 84, "a", { s: 24 }) + F.tx(490, 84, "b", { s: 24 }) + F.linje(92, 66, 200, 42, { b: 2.6, pil: true, f: "bla" }) + F.linje(360, 42, 468, 66, { b: 2.6, pil: true, f: "bla" }) + F.linje(468, 92, 360, 116, { b: 2.6, pil: true, f: "gronn" }) + F.linje(200, 116, 92, 92, { b: 2.6, pil: true, f: "gronn" }), { alt: "f sender a til b, og den omvendte sender b tilbake til a", maks: 600 })
}
]];
}
