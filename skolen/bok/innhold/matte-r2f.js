/* Matte R2, kapittel 6: Numeriske metoder. Hode og hjelpere står i matte-r2.js. */
{
const { D, tx, n1, abc, svar, kode, graf, areal, UTEN, MED } = BOKER["matte-r2"].hj;
const rot = x => Math.sqrt(1 + 4 * x * x), hf = h => h ** 3 - 3 * h * h + 1;
// Halveringer av [0, 1] for f(h) = h³ − 3h² + 1, tegnet som stadig kortere streker
const halver = () => { const X = v => 60 + v * 330; let a = 0, b = 1, s = ""; for (let i = 0; i < 6; i++) { const y = 28 + i * 27, m = (a + b) / 2; s += F.linje(X(0), y, X(1), y, { b: 1, f: "graa" }) + F.linje(X(a), y, X(b), y, { b: 7, f: "bla" }) + F.linje(X(m), y - 9, X(m), y + 9, { b: 2.4, f: "rod" }) + F.tx(24, y + 6, i, { s: 16 }); if (hf(a) * hf(m) < 0) b = m; else a = m; } const r = .6527036; return F.svg(420, 206, s + F.linje(X(r), 12, X(r), 178, { b: 1.8, f: "gronn", stiplet: true }) + F.tx(X(0), 198, "0", { s: 16 }) + F.tx(X(1), 198, "1", { s: 16 }) + F.tx(X(r), 198, "0,6527…", { s: 16, f: "gronn" }), { alt: "Seks intervaller, hvert halvparten så langt som det forrige", maks: 460 }); };
const newton = () => { const f = x => x * x - 2, p = [3, 11 / 6]; p.push(p[1] - f(p[1]) / (2 * p[1])); return graf({ x: [0, 4], y: [-3, 8], b: 380, h: 290, steg: 1, f: [{ f, navn: "f", navnX: 3.1, farge: "bla" }], linje: [{ x1: p[0], y1: f(p[0]), x2: p[1], y2: 0, farge: "rod" }, { x1: p[1], y1: f(p[1]), x2: p[2], y2: 0, farge: "oransje" }, { x1: p[0], y1: 0, x2: p[0], y2: f(p[0]), farge: "graa", stiplet: true }, { x1: p[1], y1: 0, x2: p[1], y2: f(p[1]), farge: "graa", stiplet: true }], punkt: [{ x: p[0], y: f(p[0]), farge: "rod" }, { x: p[1], y: f(p[1]), farge: "oransje" }] }, M => tx(M.X(p[0]) + 14, M.Y(0) - 9, "x₀", { s: 16 }) + tx(M.X(p[1]) + 15, M.Y(0) + 30, "x₁", { s: 16, f: "rod" }) + tx(M.X(p[2]) - 8, M.Y(0) + 30, "x₂", { s: 16, f: "oransje" })); };
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 6 */
{ navn: "Numeriske metoder", laer: [
    "Regne ut integraler med rektangler, midtpunkter og trapeser",
    "Vurdere hvor stor feilen er, og hva som skjer når steget halveres",
    "Finne nullpunkter med halveringsmetoden og Newtons metode",
    "Skrive, lese og feilsøke programmer som bruker metodene",
    "Vite når metodene svikter, og hvorfor"],
  inn: [
    D`Et tunnelløp er sprengt. Hvor mange kvadratmeter er åpningen? I forrige kapittel hadde vi en formel, men det var for tunnelen på *tegningen*. Fjellet bryr seg ikke om tegningen. Etter sprengningen måler en skanner hvor veggen faktisk ble. Ut kommer en lang rekke tall, og ingen funksjon.

    Slik er det ofte. Vi har målinger i stedet for en formel. Eller vi har en formel, men den kan ikke integreres. Eller vi har en likning som ingen metode løser for hånd. I alle tilfellene er løsningen den samme: Gi opp det eksakte svaret, og lag en følge av tall som nærmer seg det.

    Da melder det seg to spørsmål som eksakt regning aldri stiller. *Hvor feil er svaret?* Og *hvor fort blir det bedre?*`
  ],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Integraler uten antiderivert", ferd: ["m13-numerisk-integral"], antall: [1, 1, 1, 2, 1], inn: [
      D`Lengden av parabelen $y=x^2$ fra 0 til 2 er $\int_0^2\sqrt{1+4x^2}\,dx$. Vi har ingen metode for den. Men vi har definisjonen: summen av smale rektangler. Den virker alltid, og spørsmålet er bare hvordan vi får mest nøyaktighet for arbeidet.

      I stedet for å ta høyden i venstre kant kan vi ta den på *midten* av hver stripe. Eller vi kan bytte ut de flate toppene med skrå, så hver stripe blir et trapes med to parallelle sider $f(x_i)$ og $f(x_{i+1})$.`,
      { rad: [{ f: areal({ x: [0, 2], y: [0, 5], steg: 1, b: 270, h: 230, f: [{ f: rot, farge: "bla" }], sum: { f: rot, a: 0, b: 2, n: 4, type: "m", farge: "oransje" } }), t: D`Midtpunkter med $n=4$: 4,627` }, { f: areal({ x: [0, 2], y: [0, 5], steg: 1, b: 270, h: 230, f: [{ f: rot, farge: "bla" }], sum: { f: rot, a: 0, b: 2, n: 4, type: "t", farge: "gronn" } }), t: D`Trapeser med $n=4$: 4,687` }], t: D`To tilnærminger til $\int_0^2\sqrt{1+4x^2}\,dx\approx 4,64678$. Allerede med fire striper er begge nær.` },
      { regel: D`Del $[a, b]$ i $n$ like deler med $\Delta x=\frac{b-a}{n}$ og $x_i=a+i\cdot\Delta x$.

        **Midtpunktmetoden:** $\Delta x\cdot\left(f(m_1)+f(m_2)+\ldots+f(m_n)\right)$, der $m_i$ er midten av del nummer $i$.

        **Trapesmetoden:** $\Delta x\cdot\left(\frac{f(x_0)+f(x_n)}{2}+S\right)$, der $S=f(x_1)+f(x_2)+\ldots+f(x_{n-1})$ er summen av verdiene mellom endepunktene`, navn: "To bedre summer" },
      D`Hvorfor teller endene halvt i trapesmetoden? Arealet av én stripe er $\frac{f(x_i)+f(x_{i+1})}{2}\cdot\Delta x$. Når vi legger sammen, er hver høyde *inni* med i to striper, den på venstre og den på høyre side. Endene er bare med i én.`,
      { eks: D`Bruk trapesmetoden med $n=4$ til å finne en tilnærming til $\int_0^2\frac{1}{1+x^2}\,dx$.`, navn: "For hånd", los: [
        D`$\Delta x=\frac{1}{2}$, og punktene er $0$, $\frac{1}{2}$, 1, $\frac{3}{2}$ og 2.`,
        D`Verdiene er 1, $\frac{4}{5}$, $\frac{1}{2}$, $\frac{4}{13}$ og $\frac{1}{5}$.`,
        D`$\frac{1}{2}\left(\frac{1}{2}+0,8+0,5+0,3077+\frac{0,2}{2}\right)=\frac{1}{2}\cdot 2,2077\approx 1,104$`,
        D`En maskin gir 1,1071. Vi bommet med 0,003 etter fem funksjonsverdier.`] },
      D`### Halver steget, og se på feilen
      Hvor mange striper trengs? Vi lar et program prøve. Den nøyaktige verdien er 4,64678 med fem desimaler.`,
      { f: kode(["def f(x):", "    return (1 + 4*x**2)**0.5", "", "def midt(a, b, n):", "    dx = (b - a)/n", "    s = 0", "    for i in range(n):", "        s = s + f(a + (i + 0.5)*dx)", "    return s*dx", "", "def trapes(a, b, n):", "    dx = (b - a)/n", "    s = (f(a) + f(b))/2", "    for i in range(1, n):", "        s = s + f(a + i*dx)", "    return s*dx", "", "for n in [4, 8, 16, 32]:", "    print(n, round(midt(0, 2, n), 5), round(trapes(0, 2, n), 5))"], { ut: ["4 4.62672 4.68706", "8 4.64173 4.65689", "16 4.64552 4.64931", "32 4.64647 4.64742"] }), t: "Antall striper, midtpunktmetoden og trapesmetoden." },
      { tab: [[D`$n$`, "Feil, venstre kant", "Feil, midten", "Feil, trapes"], ["4", "−0,7405", "−0,0201", "+0,0403"], ["8", "−0,3803", "−0,0051", "+0,0101"], ["16", "−0,1927", "−0,0013", "+0,0025"], ["32", "−0,0970", "−0,0003", "+0,0006"]], t: "Halveres steget, blir feilen med venstre kant halvert. Med midtpunkter og trapeser blir den en firedel." },
      D`Les kolonnene nedover. Med venstre kant må vi doble arbeidet for å halvere feilen. Med de to andre metodene gir dobbelt arbeid en firedel av feilen, og tidobbelt arbeid gir to desimaler til. Vi sier at feilen er omtrent proporsjonal med $\Delta x$ i den første metoden og med $(\Delta x)^2$ i de to andre. (Det gjelder når funksjonen er glatt, altså når den andrederiverte er kontinuerlig på hele intervallet.)

      Slik kan du anslå feilen selv når du *ikke* kjenner svaret: Regn ut med $n$ og $2n$ striper. Endrer svaret seg i fjerde desimal, er de tre første antakelig riktige.

      ### For stort eller for lite?
      Fortegnene i tabellen er ikke tilfeldige. Grafen vender den hule siden opp, og da ligger de skrå toppene *over* grafen. Trapesmetoden gir for mye. Midtpunktmetoden gir for lite. Vender den hule siden ned, er det omvendt. Integralet ligger altså mellom de to, og det er en ærligere opplysning enn et svar med ti desimaler.`,
      { eks: D`En skanner har målt bredden av et tunnelløp i ni høyder med lik avstand, fra bunnen til toppen 7,514 meter over. Breddene i meter er 10,97, 11,58, 11,82, 11,72, 11,27, 10,40, 8,99, 6,65 og 0. (Tallene er regnet ut fra tegningen, så vi kjenner fasiten: 74,59 kvadratmeter.) Finn arealet av åpningen.`, navn: "Bare målinger", los: [
        D`Det er åtte striper, så $\Delta y=\frac{7,514}{8}=0,93925$ meter.`,
        D`Halve endene: $\frac{10,97+0}{2}=5,485$. Summen av de sju i midten er 72,43.`,
        D`$0,93925\cdot(5,485+72,43)\approx 73,2$ kvadratmeter`,
        D`Det er 1,4 kvadratmeter for lite. Taket buer utover, så de skrå kantene skjærer av litt hele veien, mest øverst. Skal svaret bli bedre, trengs flere målinger *der*, ikke jevnt fordelt.`] },
      { feil: D`Programmet har linja `+"«for i in range(0, n + 1)»"+D` og legger sammen $f(a+i\cdot dx)\cdot dx$. Med flere rektangler blir det bare bedre.`, rett: D`Da blir det $n+1$ rektangler på en strekning med plass til $n$. Med $i=n$ står det siste utenfor intervallet. Feilen blir borte når $n\to\infty$, og derfor er den lett å overse. Test alltid programmet på et integral du kan for hånd, for eksempel $f(x)=1$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Bruk trapesmetoden med $n=2$ på $\int_0^2 x^2\,dx$. Finn også den nøyaktige verdien og feilen.`, svar: D`$\Delta x=1$: $\frac{0}{2}+1+\frac{4}{2}=3$. Nøyaktig: $\frac{8}{3}\approx 2,67$. Feilen er $\frac{1}{3}$, for mye.` },
      { grad: 2, sp: UTEN + D`Farten til en syklist ble målt hvert femte sekund: 0, 3, 5, 6 og 6 meter per sekund. Anslå hvor langt syklisten kom på 20 sekunder.`, svar: D`Trapesmetoden: $5\cdot\left(\frac{0}{2}+3+5+6+\frac{6}{2}\right)=5\cdot 17=85$ meter.` },
      { grad: 3, sp: UTEN + D`Grafen til $f$ stiger og vender den hule siden ned på $[a, b]$. Sett disse i stigende rekkefølge: integralet, venstresummen, høyresummen, trapessummen.`, svar: D`Venstresummen, trapessummen, integralet, høyresummen. Trapessummen er gjennomsnittet av venstre- og høyresummen, og den er for liten fordi kordene ligger under grafen.` },
      { grad: 3, sp: MED + D`Skriv om programmet så det finner $\int_0^1 e^{-x^2}\,dx$ med fire riktige desimaler. Hvordan vet du at de er riktige?`, svar: D`Bytt f og grensene. Med $n=100$ gir midtpunktmetoden 0,74683 og trapesmetoden 0,74682. Prøver vi flere striper, endrer ikke de fire første desimalene seg i noen av dem: 0,7468.` },
      { grad: 4, sp: D`Kall trapessummen med $n$ striper $T_n$. Vis at $T_{2n}=\frac{1}{2}(T_n+M_n)$, der $M_n$ er midtpunktsummen. Hva er fordelen med det i et program?`, svar: D`Med $2n$ striper er punktene de gamle endepunktene *og* de gamle midtpunktene, og bredden er halvparten. De gamle punktene gir $\frac{1}{2}T_n$, og midtpunktene, som alle har full vekt, gir $\frac{1}{2}M_n$. Programmet kan gjenbruke alt det har regnet ut når $n$ dobles.` },
      { grad: 5, sp: abc(D`Når $n$ dobles, blir feilen i trapesmetoden omtrent en firedel. La $I$ være integralet.`, D`Vis at det gir $I\approx T_{2n}+\frac{1}{3}(T_{2n}-T_n)$.`, D`Prøv formelen med tallene $T_4=4,68706$ og $T_8=4,65689$ fra programmet. Hvor mye bedre ble svaret?`), svar: svar(D`$T_n-I\approx 4(T_{2n}-I)$ gir $3I\approx 4T_{2n}-T_n$, og det er det samme.`, D`$4,65689-\frac{0,03017}{3}\approx 4,64683$. Feilen er omtrent 0,00005, mot 0,0101 for $T_8$. (Metoden heter Simpsons metode.)`) }
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Jakten på nullpunktet", ferd: ["m13-halvering", "m13-newton"], antall: [1, 2, 2, 2, 1], inn: [
      D`Ei halvkuleformet skål med radius 1 desimeter skal fylles nøyaktig halvfull. Hvor dypt blir vannet? I kapittel 5 fant vi at volumet ved dybden $h$ er $\pi h^2\left(1-\frac{h}{3}\right)$, og hele skåla rommer $\frac{2\pi}{3}$. Halvparten er $\frac{\pi}{3}$, så vi får

      $$h^2\left(1-\frac{h}{3}\right)=\frac{1}{3}\quad\text{eller}\quad h^3-3h^2+1=0$$

      Ingen pene nullpunkter å gjette på, og ingen formel i dette faget. Men vi vet at $f(h)=h^3-3h^2+1$ er 1 når $h=0$ og $-1$ når $h=1$. Et sted imellom må den være null.`,
      { regel: D`Er $f$ kontinuerlig på $[a, b]$, og har $f(a)$ og $f(b)$ motsatt fortegn, finnes det minst ett nullpunkt mellom $a$ og $b$.`, navn: "Skjæringssetningen" },
      D`Vi bruker setningen uten bevis. Den virker opplagt, for en sammenhengende strek kan ikke komme fra oversiden til undersiden av aksen uten å krysse den. Men begge forutsetningene trengs. $\frac{1}{x}$ skifter fortegn mellom $-1$ og 1 uten å være null noe sted, fordi den ikke er kontinuerlig der.

      ### Halveringsmetoden
      Prøv midten av intervallet. Er fortegnet skiftet i venstre halvdel, er nullpunktet der. Ellers er det i høyre. Halver igjen.`,
      { f: halver(), t: D`Intervallet der nullpunktet må være, etter 0 til 5 halveringer. Den røde streken er midten som blir prøvd neste gang.` },
      { f: kode(["def f(h):", "    return h**3 - 3*h**2 + 1", "", "a = 0", "b = 1", "antall = 0", "while b - a > 0.001:", "    m = (a + b)/2", "    if f(a)*f(m) <= 0:", "        b = m", "    else:", "        a = m", "    antall = antall + 1", "", "print(antall, a, b)"], { ut: ["10 0.65234375 0.6533203125"] }), t: D`Etter ti halveringer vet vi at $0,652<h<0,654$. Vannet må stå omtrent 6,5 centimeter dypt i ei skål med radius 10 centimeter.` },
      D`Testen i linje 9 er verdt å forstå. Produktet $f(a)\cdot f(m)$ er negativt akkurat når de to har motsatt fortegn. Er det null, har vi truffet nullpunktet på prikken, eller $a$ var nullpunktet fra før, og da er det også riktig å beholde venstre halvdel.

      ### Hvor mange halveringer?
      Etter $n$ halveringer er intervallet $\frac{b-a}{2^n}$ langt. Vi vet derfor *på forhånd* hvor mange steg som trengs. Fra lengde 1 til en milliondel må $2^n>10^6$, så $n=20$ er nok. For hver ny desimal trengs litt over tre halveringer, fordi $2^{3,32}\approx 10$. Metoden er langsom, men den svikter aldri når forutsetningene er oppfylt. Den forteller til og med hvor stor feilen høyst kan være: aldri mer enn lengden av intervallet, og høyst halvparten hvis vi svarer med midten. Er det flere nullpunkter i det første intervallet, finner metoden ett av dem, men den sier ikke fra om at det finnes flere. Da må du lete i hvert delintervall for seg, og det krever at du vet omtrent hvor de er.

      ### Newtons metode
      Halveringsmetoden bruker bare *fortegnet* til $f$. Det er å kaste bort opplysninger. Vet vi verdien og stigningen i et punkt, kan vi følge tangenten ned til aksen og lande mye nærmere.`,
      { f: newton(), t: D`$f(x)=x^2-2$ og startverdien $x_0=3$. Tangenten treffer aksen i $x_1\approx 1,833$. Neste tangent treffer i $x_2\approx 1,462$. Nullpunktet er $\sqrt{2}\approx 1,414$.` },
      { eks: D`Finn en formel for $x_{n+1}$ når du kjenner $x_n$.`, navn: "Bevis", los: [
        D`Tangenten i $(x_n, f(x_n))$ har likningen $y-f(x_n)=f'(x_n)\cdot(x-x_n)$.`,
        D`Den skjærer $x$-aksen der $y=0$: $-f(x_n)=f'(x_n)\cdot(x-x_n)$.`,
        D`Er $f'(x_n)\neq 0$, kan vi dele: $x=x_n-\frac{f(x_n)}{f'(x_n)}$. Det er $x_{n+1}$.`] },
      { regel: D`Velg en startverdi $x_0$, og bruk

        $$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$

        så lenge $f'(x_n)\neq 0$.`, navn: "Newtons metode" },
      D`Det er en rekursiv sammenheng, akkurat som i kapittel 1. Nærmer følgen seg et tall $r$ der $f'(r)\neq 0$, må $r=r-\frac{f(r)}{f'(r)}$, altså $f(r)=0$. Nullpunktene er likevektene til følgen.`,
      { f: kode(["def f(h):", "    return h**3 - 3*h**2 + 1", "", "def df(h):", "    return 3*h**2 - 6*h", "", "x = 0.5", "for i in range(4):", "    x = x - f(x)/df(x)", "    print(i + 1, round(x, 10))"], { ut: ["1 0.6666666667", "2 0.6527777778", "3 0.6527036468", "4 0.6527036447"] }), t: "Ett steg gir én riktig desimal, to steg gir tre, tre steg gir åtte. Etter fire er alle ti riktige." },
      D`Sammenlign med halveringsmetoden, som brukte ti steg på tre desimaler. I nærheten av et nullpunkt blir antall riktige desimaler omtrent *doblet* for hvert steg i Newtons metode. Grunnen er at feilen i neste steg er omtrent proporsjonal med *kvadratet* av feilen i dette. En feil på 0,001 blir til noe i størrelsesorden 0,000001.

      Hvor kommer kvadratet fra? Newtons metode later som om grafen er en rett linje fra gjettet og bort til nullpunktet. Avviket mellom en glatt graf og tangenten vokser med kvadratet av avstanden fra tangeringspunktet. Går vi halvparten så langt bort, er avviket bare en firedel. For $f(x)=x^2$ kan du se det direkte: Tangenten i $x=1$ er $2x-1$, og avviket er $x^2-2x+1=(x-1)^2$. Det er derfor metoden er så god når vi er *nær*, og så upålitelig når vi er langt unna.

      ### Å velge en startverdi
      Begge metodene trenger en begynnelse, og den må du finne selv. Lag en liten tabell med funksjonsverdier, eller skisser grafen, og se hvor fortegnet skifter. For $f(h)=h^3-3h^2+1$ gir $h=-1, 0, 1, 2, 3$ verdiene $-3$, 1, $-1$, $-3$ og 1. Fortegnet skifter tre ganger, og en tredjegradslikning har høyst tre løsninger, så vi har funnet alle. Bare den mellom 0 og 1 kan være en dybde i skåla. Matematikken gir oss tre tall, og situasjonen velger ett.`,
      { eks: D`Bruk Newtons metode på $f(x)=x^2-a$ til å lage en oppskrift for $\sqrt{a}$. Finn $\sqrt{2}$ med to steg fra $x_0=1$, som brøk.`, navn: "En oppskrift fra oldtida", los: [
        D`$x_{n+1}=x_n-\frac{x_n^2-a}{2x_n}=\frac{x_n^2+a}{2x_n}=\frac{1}{2}\left(x_n+\frac{a}{x_n}\right)$`,
        D`Oppskriften sier: Ta gjennomsnittet av gjettet og $a$ delt på gjettet. Er gjettet for stort, er den andre for liten.`,
        D`$x_1=\frac{1}{2}(1+2)=\frac{3}{2}$ og $x_2=\frac{1}{2}\left(\frac{3}{2}+\frac{4}{3}\right)=\frac{17}{12}\approx 1,4167$. Det nøyaktige er 1,4142.`] },
      D`### Når det går galt
      Newtons metode er rask, men gir ingen garantier. Fire ting kan skje: Tangenten er vannrett, så vi deler på null. Vi havner i et *annet* nullpunkt enn det vi lette etter. Følgen stikker av mot uendelig. Eller den går i ring.`,
      { eks: D`Prøv Newtons metode på $f(x)=x^3-2x+2$ med $x_0=0$.`, navn: "I ring", los: [
        D`$f(0)=2$ og $f'(0)=-2$, så $x_1=0-\frac{2}{-2}=1$.`,
        D`$f(1)=1$ og $f'(1)=1$, så $x_2=1-\frac{1}{1}=0$.`,
        D`Vi er tilbake der vi startet, og følgen hopper mellom 0 og 1 for alltid. Med $x_0=-2$ virker metoden fint og gir $x\approx -1,769$.`] },
      { tab: [["", "Halvering", "Newton"], ["Krever", D`$f$ kontinuerlig, to verdier med ulikt fortegn`, D`$f$ deriverbar, ett godt gjett`], ["Fart", "én desimal per 3–4 steg", "dobbelt så mange desimaler per steg"], ["Sikkerhet", "virker alltid, kjent feilgrense", "kan svikte, feilen må sjekkes"]], t: "Mange programmer bruker begge: noen halveringer først, og så Newton." },
      { feil: D`$f(0)=1$ og $f(3)=1$ har samme fortegn, så $f$ har ingen nullpunkter mellom 0 og 3.`, rett: D`Setningen sier hva som skjer når fortegnene er *ulike*. Er de like, sier den ingenting. $f(h)=h^3-3h^2+1$ har $f(0)=1$ og $f(3)=1$, og likevel to nullpunkter imellom.` },
      { feil: D`Programmet stopper når $|x_{n+1}-x_n|$ er mindre enn 0,001, altså er feilen mindre enn 0,001.`, rett: D`At to steg er like, betyr ikke at de er riktige. Kontroller med fortegnet: Er $f(x-0,001)$ og $f(x+0,001)$ av ulikt fortegn, og $f$ kontinuerlig, ligger nullpunktet imellom. *Da* er du sikker.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Vis at $x^3+x=5$ har en løsning mellom 1 og 2. Gjør to halveringer.`, svar: D`$f(x)=x^3+x-5$ er kontinuerlig, $f(1)=-3$ og $f(2)=5$. $f(1,5)=-0,125$, så løsningen er i $[1,5; 2]$. $f(1,75)\approx 2,11$, så den er i $[1,5; 1,75]$.` },
      { grad: 2, sp: UTEN + D`Bruk Newtons metode på $f(x)=x^3+x-5$ med $x_0=1$ til å finne $x_1$ og $x_2$ som brøk eller med tre desimaler.`, svar: D`$f'(x)=3x^2+1$. $x_1=1-\frac{-3}{4}=1,75$. $x_2=1,75-\frac{2,109}{10,1875}\approx 1,543$. (Løsningen er 1,516.)` },
      { grad: 3, sp: D`Du vil finne et nullpunkt i $[2, 10]$ med feil under $10^{-4}$. Hvor mange halveringer trengs?`, svar: D`$\frac{8}{2^n}<10^{-4}$ gir $2^n>80\,000$, så $n>\log_2(80\,000)\approx 16,3$. Det trengs 17.` },
      { grad: 3, sp: D`Forklar med en figur hva som skjer hvis startverdien i Newtons metode er et toppunkt på grafen. Hva hvis den er *nær* et toppunkt?`, svar: D`I toppunktet er tangenten vannrett. Den treffer aldri aksen, og vi deler på null. Nær toppunktet er tangenten nesten vannrett og treffer aksen svært langt unna, ofte nær et helt annet nullpunkt.` },
      { grad: 4, sp: D`Lag Newtons formel for å finne $\frac{1}{a}$ som nullpunktet til $f(x)=\frac{1}{x}-a$. Vis at formelen ikke inneholder noen divisjon. Hvorfor kan det være nyttig?`, svar: D`$f'(x)=-\frac{1}{x^2}$, så $x_{n+1}=x_n+x_n^2\left(\frac{1}{x_n}-a\right)=2x_n-a\,x_n^2=x_n(2-a\,x_n)$. En maskin som bare kan legge sammen og gange, kan dermed dele. Slik gjør en del prosessorer det.` },
      { grad: 4, sp: D`Yusuf bruker halveringsmetoden på $f(x)=\frac{1}{x-1}$ i $[0; 3]$ og får at nullpunktet er 1,000. Undersøk hva som har gått galt.`, svar: D`$f(0)=-1$ og $f(3)=0,5$ har ulikt fortegn, men $f$ er ikke kontinuerlig i $x=1$. Metoden finner stedet der fortegnet skifter, og det er asymptoten. Yusuf ville oppdaget det ved å regne ut $f(1,001)=1000$, som slett ikke er nær null.` },
      { grad: 5, sp: D`Bruk Newtons metode på $f(x)=\sqrt[3]{x}$ med en startverdi $x_0\neq 0$. Vis at $x_{n+1}=-2x_n$. Hva skjer, og hvilken forutsetning svikter?`, svar: D`$f'(x)=\frac{1}{3}x^{-\frac{2}{3}}$, så $\frac{f(x)}{f'(x)}=3x$ og $x_{n+1}=x_n-3x_n=-2x_n$. Avstanden til nullpunktet dobles hver gang, og følgen hopper fram og tilbake og divergerer. $f$ er ikke deriverbar i nullpunktet $x=0$, for tangenten er loddrett der.` }
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Test deg selv", ferd: [], km: "KM3101 KM3102 KM3105", inn: [
      D`Å regne numerisk virker som noe man overlater til en maskin. Men maskinen velger verken metode, startverdi eller antall steg, og den sier ikke fra når forutsetningene mangler. Den jobben er din, både her og på en arbeidsplass.`,
      { eks: D`For hvilken $b>0$ er $\int_0^b e^{-x^2}\,dx=0,5$?`, navn: "Alt på en gang", los: [
        D`Vi kan ikke finne en antiderivert, men la $A(b)=\int_0^b e^{-x^2}\,dx$ og let etter nullpunktet til $g(b)=A(b)-0,5$.`,
        D`Newtons metode trenger den deriverte. Den får vi gratis! Fundamentalteoremet sier at $g'(b)=A'(b)=e^{-b^2}$, for integranden er kontinuerlig.`,
        D`$b_{n+1}=b_n-\frac{A(b_n)-0,5}{e^{-b_n^2}}$, der $A(b_n)$ regnes ut numerisk i hvert steg.`,
        D`Med $b_0=0,5$ og midtpunktmetoden gir programmet under $b\approx 0,551039$.`,
        D`Rimelig? Grafen er litt under 1 hele veien, så $b$ må være litt større enn 0,5.`] },
      { f: kode(["from math import exp", "", "def A(b):", "    n = 1000", "    dx = b/n", "    s = 0", "    for i in range(n):", "        x = (i + 0.5)*dx", "        s = s + exp(-x**2)*dx", "    return s", "", "b = 0.5", "for i in range(3):", "    b = b - (A(b) - 0.5)/exp(-b**2)", "    print(round(b, 6))"], { ut: ["0.549716", "0.551038", "0.551039"] }), t: "Et integral inni en likning: midtpunktmetoden inni Newtons metode, og fundamentalteoremet som lim." },
      { f: areal({ x: [0, 2], y: [0, 1.2], steg: .5, stegY: .2, b: 380, h: 210, f: [{ f: x => Math.exp(-x * x), navn: "y", navnX: 1.3, farge: "bla" }], flate: { f: x => Math.exp(-x * x), a: 0, b: .551039, farge: "bla", o: .35 } }, M => tx(M.X(.27), M.Y(.45), "0,5", { s: 18, f: "bla" }) + tx(M.X(.551), M.Y(0) - 8, "b", { s: 17, f: "rod" })), t: D`Arealet skal være nøyaktig en halv. Der den loddrette kanten står, er høyden $e^{-b^2}$, og det er den farten arealet vokser med.` },
      D`### Å lese et program uten maskin
      På skriftlig eksamen finnes det ingen datamaskin, men programmer kan stå i oppgavene. Da må du *være* maskinen. Lag en tabell med én kolonne for hver variabel og én rad for hver runde i løkka, og før inn verdiene i den rekkefølgen linjene blir utført. Fyll ut de to eller tre første radene. Som regel ser du da hva programmet gjør, og kan forklare det med ord: «Programmet finner omtrent arealet under …».

      Spør deg selv om fire ting. Hva er startverdiene? Hva endres i hver runde? Når stopper løkka? Hva skrives ut, og er det *etter* løkka eller inni den? Innrykket avgjør.

      ### Hva du skal kunne for hånd
      Du skal kunne sette opp en trapessum eller rektangelsum med noen få striper og regne den ut. Du skal kunne utføre to eller tre halveringer og ett eller to steg med Newtons metode. Og du skal kunne *utlede* Newtons formel fra tangenten. Alt dette er brøkregning. En enkel kalkulator hjelper med tallene i del 2, men i del 1 er de valgt slik at de går.

      ### Tre vanlige feller
      **Å stole på desimalene.** Et svar med ti desimaler fra en metode med feil i tredje er ikke nøyaktig, bare langt. Oppgi så mange sifre som du kan forsvare.

      **Å glemme forutsetningen.** Halvering krever en kontinuerlig funksjon og ulike fortegn. At feilen blir en firedel når steget halveres, krever at funksjonen er glatt. Newton krever at $f'$ ikke er null i nærheten. Skriv forutsetningen som en egen linje i løsningen, så ser du selv om den mangler. Bredden av tunnelprofilet, $w(y)$, synker brått mot null helt øverst. Der har grafen loddrett tangent, og da går det saktere: Feilen i trapessummen blir bare omtrent en tredel for hver halvering.

      **Å la én test være nok.** Kjør programmet på noe du vet svaret på. Endre $n$ og se at svaret stabiliserer seg. Prøv gjerne to metoder som skal gi feil på hver sin side.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Finn en tilnærming til $\int_1^3\frac{1}{x}\,dx$ med trapesmetoden og $n=2$. Hva er den nøyaktige verdien?`, svar: D`$1\cdot\left(\frac{1}{2}+\frac{1}{2}+\frac{1}{6}\right)=\frac{7}{6}\approx 1,17$. Nøyaktig: $\ln(3)\approx 1,10$. Trapesmetoden gir for mye fordi grafen vender den hule siden opp.` },
      { grad: 2, sp: abc(UTEN + "Hva skriver programmet ut, og hva har det regnet ut?"), f: kode(["s = 0", "for i in range(1, 5):", "    s = s + i**2*0.5", "print(s)"]), svar: D`$0,5\cdot(1+4+9+16)=15$. Python skriver det som 15.0, fordi 0.5 er et desimaltall. Det kan leses som en høyresum for $f(x)=4x^2$ fra 0 til 2 med fire striper: $f\left(\frac{i}{2}\right)\cdot\frac{1}{2}=\frac{i^2}{2}$. (Andre tolkninger er mulige.)` },
      { grad: 3, sp: UTEN + D`Bruk Newtons metode med ett steg til å finne en tilnærming til $\sqrt{10}$ som brøk. Velg startverdien selv.`, svar: D`Med $x_0=3$: $x_1=\frac{1}{2}\left(3+\frac{10}{3}\right)=\frac{19}{6}\approx 3,1667$. Det nøyaktige er 3,1623.` },
      { grad: 3, sp: D`Likningen $e^{-x}=x$ har én løsning. Vis at den ligger mellom 0 og 1, og forklar hvorfor det ikke kan være flere.`, svar: D`$f(x)=e^{-x}-x$ er kontinuerlig, $f(0)=1$ og $f(1)=e^{-1}-1<0$, så det finnes en løsning der. $f'(x)=-e^{-x}-1<0$ for alle $x$, så $f$ er synkende overalt og kan bare være null ett sted. (Løsningen er 0,567.)` },
      { grad: 4, sp: UTEN + D`Vis at når $f$ er en lineær funksjon, gir både trapesmetoden og midtpunktmetoden nøyaktig svar, uansett $n$.`, svar: D`For en lineær funksjon er området under grafen i hver stripe *et* trapes, så trapesmetoden er eksakt. Arealet av et trapes er bredden ganger gjennomsnittet av de to høydene, og for en rett linje er det høyden på midten. Derfor er midtpunktmetoden også eksakt.` },
      { grad: 5, sp: D`Beskriv et program som finner lengden av en graf uten å bruke den deriverte, bare med Pytagoras på korte linjestykker. Vil svaret bli for stort eller for lite? Hva skjer når antall linjestykker dobles?`, svar: D`Del $[a, b]$ i $n$ deler med bredde d. For hver i regner programmet ut $h=f(x+d)-f(x)$ og legger $\sqrt{d^2+h^2}$ til summen. Rette linjer er den korteste veien mellom to punkter, så summen er aldri for stor. Settes et nytt punkt inn på en bit, blir to korter til sammen minst like lange som den ene. Lengden vokser derfor mot den riktige når antallet dobles, og feilen blir omtrent en firedel når grafen er glatt.` }
    ] }
  ],
  sam: [
    "Numeriske metoder lager en følge av tall som nærmer seg svaret. Spør alltid hvor stor feilen er.",
    D`**Midtpunkter og trapeser:** Halveres steget, blir feilen omtrent en firedel når funksjonen er glatt. Med høyden i kanten blir den bare halvert.`,
    D`**Skjæringssetningen:** En kontinuerlig funksjon som skifter fortegn mellom $a$ og $b$, har et nullpunkt der.`,
    D`**Halvering:** Behold halvdelen der fortegnet skifter. Etter $n$ steg er intervallet $\frac{b-a}{2^n}$ langt.`,
    D`**Newtons metode:** $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$. Rask nær nullpunktet, men den kan svikte.`,
    "Test programmer på noe du vet svaret på, og oppgi ikke flere sifre enn du kan forsvare."],
  samf: F.svg(640, 214, (() => { const kol = (x, w, f, t, u, tegn) => `<rect x="${x}" y="6" width="${w}" height="200" rx="8" fill="${FARGE[f]}" fill-opacity=".14" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(x + w / 2, 32, t, { s: 18 }) + tegn(x) + F.tx(x + w / 2, 192, u, { s: 16 }); const y = (i) => 150 - 22 - 2.6 * i * i; return kol(8, 200, "gronn", "Trapeser", "skrå topper", x => { let s = ""; for (let i = 0; i < 5; i++) { const a = x + 32 + i * 27; s += `<path d="M${a} 156 L${a} ${n1(y(i))} L${a + 27} ${n1(y(i + 1))} L${a + 27} 156 Z" fill="${FARGE.gronn}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="1.8"/>`; } return s; }) + kol(220, 200, "bla", "Halvering", "sikker og langsom", x => [[30, 170], [100, 170], [100, 135], [117, 135]].map(([a, b], i) => F.linje(x + 24, 62 + i * 30, x + 176, 62 + i * 30, { b: 1, f: "graa" }) + F.linje(x + a, 62 + i * 30, x + b, 62 + i * 30, { b: 7, f: "bla" })).join("") + F.linje(x + 126, 48, x + 126, 166, { b: 2, f: "gronn", stiplet: true })) + kol(432, 200, "oransje", "Newton", "rask, uten garanti", x => { let q = ""; for (let i = 0; i <= 30; i++) { const u = i / 30 * 130; q += (i ? " L" : "M") + n1(x + 40 + u) + " " + n1(154 - (u * u / 170 - 12)); } const u = 120, yy = u * u / 170 - 12, v = u - yy / (2 * u / 170); return F.linje(x + 20, 154, x + 186, 154, { b: 2 }) + `<path d="${q}" fill="none" stroke="${FARGE.bla}" stroke-width="3"/>` + F.linje(x + 40 + u, 154 - yy, x + 40 + v, 154, { b: 3, f: "rod" }) + F.linje(x + 40 + u, 154 - yy, x + 40 + u, 154, { b: 1.6, f: "graa", stiplet: true }) + `<circle cx="${n1(x + 40 + v)}" cy="154" r="5" fill="${FARGE.rod}"/>`; }); })(), { alt: "Trapeser, halvering og Newtons metode", maks: 640 })
}
]];
}
