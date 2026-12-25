/* Matte R2, kapittel 5: Volum og buelengde. Hode og hjelpere står i matte-r2.js.
   Tunnelprofilet T10,5 er tegnet og regnet ut fra målene i utkastet til håndbok N500 (2015): veggradius 4,79 m med sentrum 1,57 m over veien og 0,725 m til siden, hengradius 5,95 m med sentrum 0,664 m over veien.
   Sprengningsprofilet er 0,4 m utenfor og går 0,5 m under veien. Integralet gir 74,59 m², det samme som håndboka. */
{
const { D, tx, n1, abc, svar, graf, areal, omdrei, UTEN, MED } = BOKER["matte-r2"].hj;
// Halve bredden av tunnelprofilet i høyden y, med veggradius rv og hengradius rh
const halv = (rv, rh) => y => y <= .664 + rh * .7808 ? .725 + Math.sqrt(Math.max(0, rv * rv - (y - 1.57) ** 2)) : Math.sqrt(Math.max(0, rh * rh - (y - .664) ** 2));
const profil = () => { const k = 34, cx = 215, by = 262, X = x => cx + x * k, Y = y => by - y * k; const vei = (rv, rh, y0) => { const h = halv(rv, rh), topp = .664 + rh, l = []; for (let i = 0; i <= 70; i++) { const y = y0 + (topp - y0) * Math.sin(Math.PI / 2 * i / 70); l.push([h(y), y]); } return "M" + [...l.map(([x, y]) => `${n1(X(-x))} ${n1(Y(y))}`), ...l.reverse().map(([x, y]) => `${n1(X(x))} ${n1(Y(y))}`)].join(" L") + " Z"; };
  const y1 = 3.6, w = halv(5.19, 6.35)(y1);
  return F.svg(440, 306, `<path d="${vei(5.19, 6.35, -.5)}" fill="${FARGE.graa}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2" stroke-dasharray="7 4"/><path d="${vei(4.79, 5.95, 0)}" fill="var(--kort)" stroke="${FARGE.bla}" stroke-width="3"/><rect x="${n1(X(-w))}" y="${n1(Y(y1) - 7)}" width="${n1(2 * w * k)}" height="14" fill="${FARGE.oransje}" fill-opacity=".6" stroke="${FARGE.oransje}" stroke-width="1.5"/>` + tx(cx, Y(y1) - 14, "w(y)", { s: 17, f: "oransje" }) + F.linje(X(-5.25), Y(0), X(5.25), Y(0), { b: 3 }) + tx(cx, Y(0) - 10, "veibane 10,5 m", { s: 16 }) + F.linje(X(w) + 6, Y(y1), X(6.35), Y(y1), { b: 1.4, f: "graa" }) + tx(X(6.35) - 4, Y(y1) - 8, "dy", { s: 16, f: "oransje", a: "end" }) + F.linje(16, Y(0), 16, Y(6.7), { b: 2, pil: true }) + tx(26, Y(6.2), "y", { s: 16, a: "start" }), { alt: "Tverrsnittet av et tunnelløp med en vannrett stripe", maks: 470 }); };
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 5 */
{ navn: "Volum og buelengde", laer: [
    "Finne volumet av en gjenstand når du kjenner tverrsnittet",
    "Regne ut volumet av omdreiningslegemer om x-aksen og y-aksen",
    "Utlede formlene for volumet av en kjegle og ei kule",
    "Finne lengden av en krum graf og overflaten av et omdreiningslegeme",
    "Vurdere hvilke forenklinger et regnestykke bygger på"],
  inn: [
    D`Når Rogfast er ferdig, skal det være sprengt ut to tunnelløp på 26,7 kilometer hver, med to kjørefelt i hvert løp. Hvor mye stein blir det?

    Spørsmålet er ikke bare for moro. Steinen må fraktes ut, og noen må vite hvor mange lastebiler som trengs og hvor den skal legges. På Kvitsøy, en øykommune med noen få hundre innbyggere, skal det ifølge Statens vegvesen sprenges ut omtrent 3,6 millioner kubikkmeter stein.

    For et rør med rette vegger og sirkelrund åpning hadde vi en formel. Men en tunnel er ikke rund. Veggene er buer av én sirkel, taket er en bue av en større, og bunnen er flat. Kapitlet handler om hvordan ett eneste grep, å skjære i tynne skiver, løser oppgaven for tunneler, kuler, glass og vaser, og hvordan nesten det samme grepet gir lengden av en krum linje.`
  ],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Volum i skiver", ferd: ["m13-volum"], antall: [1, 1, 1, 1, 1], inn: [
      D`Skjær en brødform i skiver. Hver skive er nesten en flat plate med grunnflate $A$ og tykkelse $\Delta x$, og volumet er omtrent $A\cdot\Delta x$. Legg sammen skivene, og gjør dem tynnere. Da står det et integral.`,
      { regel: D`Et legeme ligger mellom $x=a$ og $x=b$, og tverrsnittet vinkelrett på $x$-aksen har arealet $A(x)$. Er $A$ kontinuerlig, er volumet

        $$V=\int_a^b A(x)\,dx$$`, navn: "Volum som integral av tverrsnittet" },
      D`Formelen sier det samme som fundamentalteoremet gjorde om areal: Volumet vokser like fort som tverrsnittet er stort. To legemer som har like store tverrsnitt i alle høyder, har derfor samme volum, uansett hvor skjeve de er. En stabel mynter veier det samme om du skyver den på skrå.`,
      { f: profil(), t: "Tverrsnittet av ett tunnelløp, tegnet etter målene i et utkast til vegvesenets håndbok fra 2015. Den stiplede linja er det som sprenges ut. Mellomrommet er plass til sikring i tak og vegger og til veien under." },
      { eks: D`Det stiplede profilet er satt sammen av to sirkelbuer. Målt i meter er bredden i høyden $y$ over veibanen $w(y)=1,45+2\sqrt{5,19^2-(y-1,57)^2}$ opp til $y=5,62$, og $w(y)=2\sqrt{6,35^2-(y-0,664)^2}$ derfra og opp til toppen, $y=7,014$. Finn arealet, og volumet av stein per meter tunnel.`, navn: "Hvor mye stein?", los: [
        D`Vi skjærer *flaten* i vannrette striper. Arealet er $\int_{-0,5}^{5,62}w(y)\,dy+\int_{5,62}^{7,014}w(y)\,dy$.`,
        D`Et digitalt verktøy gir 74,59 kvadratmeter til sammen. Det er nøyaktig det tallet håndboka oppgir for denne tunneltypen.`,
        D`Tverrsnittet er det samme hele veien, så volumet per meter er 74,59 kubikkmeter. En salve på 5,5 meter gir omtrent 410 kubikkmeter fjell.`,
        D`To løp på 26 700 meter: $2\cdot 26\,700\cdot 74,59\approx 3\,983\,000$, altså omtrent 4,0 millioner kubikkmeter.`] },
      D`Tidsskriftet MIT Technology Review skrev i 2026 at prosjektet skal ta ut omtrent 8,5 millioner kubikkmeter. Det er over dobbelt så mye. Har vi regnet feil? Regnestykket er riktig for det det svarer på. Men vi har bare med de to hovedløpene. I tillegg kommer armen til Kvitsøy, tverrforbindelser, sjakter, nisjer og tekniske rom. Og steinen som ligger i en haug, tar større plass enn fjellet den kom fra, fordi det er luft mellom steinene. Kilden sier ikke hvilket av volumene tallet gjelder. Et modellsvar som ikke stemmer, er derfor ikke verdiløst. Det forteller deg hva du må spørre om.

      ### Omdreiningslegemer
      Dreier vi området under en graf en hel runde om $x$-aksen, får vi et **omdreiningslegeme**. Tverrsnittet er en sirkel med radius $f(x)$, så $A(x)=\pi f(x)^2$.`,
      { regel: D`Når $f$ er kontinuerlig på $[a, b]$, og området mellom grafen og $x$-aksen dreies 360° om $x$-aksen, er volumet

        $$V=\pi\int_a^b f(x)^2\,dx$$

        Dreies området *mellom* to grafer med $f(x)\geq g(x)\geq 0$, er tverrsnittet en ring, og

        $$V=\pi\int_a^b\left(f(x)^2-g(x)^2\right)dx$$`, navn: "Dreining om x-aksen" },
      { eks: D`Området under $f(x)=\sqrt{x}$ fra $x=0$ til $x=4$ dreies om $x$-aksen. Finn volumet.`, navn: "En skål på siden", f: omdrei({ r: x => Math.sqrt(x), a: .0001, b: 4, skiver: 5, skive: { x: 2.2, dx: .3, navn: "r = f(x)" }, merk: [[4, "4"]], k: 50 }), los: [
        D`Skiva ved $x$ har radius $\sqrt{x}$ og areal $\pi\cdot(\sqrt{x})^2=\pi x$.`,
        D`$V=\pi\int_0^4 x\,dx=\pi\left[\frac{x^2}{2}\right]_0^4=8\pi\approx 25,1$`] },
      { eks: D`Vis at volumet av ei kule med radius $r$ er $\frac{4}{3}\pi r^3$, og at volumet av en kjegle med radius $r$ og høyde $h$ er $\frac{1}{3}\pi r^2h$.`, navn: "Bevis for to kjente formler", los: [
        D`**Kula:** Halvsirkelen $f(x)=\sqrt{r^2-x^2}$ dreies om $x$-aksen fra $-r$ til $r$. Tverrsnittet er $\pi(r^2-x^2)$.`,
        D`$V=\pi\left[r^2x-\frac{x^3}{3}\right]_{-r}^{r}=\pi\left(\frac{2r^3}{3}+\frac{2r^3}{3}\right)=\frac{4}{3}\pi r^3$`,
        D`**Kjegla:** Linja $f(x)=\frac{r}{h}x$ dreies fra 0 til $h$. $V=\pi\int_0^h\frac{r^2}{h^2}x^2\,dx=\frac{\pi r^2}{h^2}\cdot\frac{h^3}{3}=\frac{1}{3}\pi r^2h$`] },
      D`Du har brukt begge formlene siden ungdomsskolen. Tretallet i nevneren er det samme som i $\int x^2\,dx=\frac{x^3}{3}$. Det gjelder alle spisse legemer, også pyramider, for der vokser tverrsnittet med kvadratet av avstanden fra spissen.

      ### Dreining om y-aksen
      Dreies en graf om $y$-aksen, ligger skivene flatt. Radien er $x$, og tykkelsen er $dy$. Vi må uttrykke $x^2$ med $y$ og bruke $y$-verdier som grenser.`,
      { eks: D`Grafen til $y=x^2$ fra $x=0$ til $x=2$ dreies om $y$-aksen og blir en skål. Hvor mye rommer den?`, navn: "En skål som står", f: omdrei({ r: x => Math.sqrt(x), a: .0001, b: 4, rundt: "y", k: 38 }), los: [
        D`I høyden $y$ er radien $x=\sqrt{y}$, så tverrsnittet er $\pi x^2=\pi y$. Høyden går fra 0 til 4.`,
        D`$V=\pi\int_0^4 y\,dy=8\pi$. Skåla er den samme som i det første eksemplet, reist opp.`] },
      { feil: D`Området mellom $y=2x$ og $y=x^2$ dreies om $x$-aksen. $V=\pi\int_0^2(2x-x^2)^2\,dx$.`, rett: D`Differansen skal ikke kvadreres. Ringen har areal $\pi R^2-\pi r^2$, ikke $\pi(R-r)^2$. Riktig er $\pi\int_0^2\left(4x^2-x^4\right)dx=\pi\left[\frac{4x^3}{3}-\frac{x^5}{5}\right]_0^2=\frac{64\pi}{15}\approx 13,4$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Området under $f(x)=2$ fra $x=0$ til $x=5$ dreies om $x$-aksen. Hvilken figur blir det? Finn volumet med integral, og kontroller med den vanlige formelen.`, svar: D`En sylinder med radius 2 og høyde 5. $\pi\int_0^5 4\,dx=20\pi$, og $\pi r^2h=\pi\cdot 4\cdot 5=20\pi$.` },
      { grad: 2, sp: UTEN + D`Området under $f(x)=x^2+1$ fra $x=0$ til $x=2$ dreies om $x$-aksen. Finn volumet.`, svar: D`$\pi\int_0^2(x^4+2x^2+1)\,dx=\pi\left(\frac{32}{5}+\frac{16}{3}+2\right)=\frac{206\pi}{15}\approx 43,1$` },
      { grad: 3, sp: UTEN + D`Området under $f(x)=e^{-\frac{x}{2}}$ fra $x=0$ til $x=b$ dreies om $x$-aksen. Finn volumet uttrykt med $b$. Hva skjer når $b\to\infty$?`, svar: D`$\pi\int_0^b e^{-x}\,dx=\pi(1-e^{-b})$, som går mot $\pi$. Legemet er uendelig langt, men volumet er endelig.` },
      { grad: 3, sp: D`En pyramide har kvadratisk grunnflate med side 6 og høyde 10. Finn volumet ved å integrere tverrsnittet fra spissen og ned.`, svar: D`I avstanden $x$ fra spissen er siden $\frac{6}{10}x$, så $A(x)=0,36x^2$. $V=\int_0^{10}0,36x^2\,dx=0,12\cdot 1000=120$.` },
      { grad: 4, sp: abc(D`En perle lages av ei kule med radius 5 mm ved å bore et sylinderformet hull med radius 3 mm midt gjennom.`, D`Vis at hullet går fra $x=-4$ til $x=4$.`, "Finn volumet av det som er igjen."), svar: svar(D`Kula har radius 3 der $25-x^2=9$, altså $x=\pm 4$.`, D`Ringen har areal $\pi(25-x^2-9)=\pi(16-x^2)$. $V=\pi\int_{-4}^{4}(16-x^2)\,dx=\frac{256\pi}{3}\approx 268$ mm³.`) },
      { grad: 5, sp: D`Gjenta forrige oppgave for ei kule med radius $R$ og et hull med radius $\sqrt{R^2-h^2}$, slik at hullet får lengden $2h$. Hva er overraskende med svaret?`, svar: D`I ringen er den ytre radien i andre $R^2-x^2$ og den indre $R^2-h^2$, så arealet er $\pi(h^2-x^2)$, og $V=\pi\int_{-h}^{h}(h^2-x^2)\,dx=\frac{4}{3}\pi h^3$. Volumet avhenger bare av lengden på hullet, ikke av $R$. Ei perle og ei massiv kule så stor som jorda har like mye igjen når hullene er like lange.` }
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Hvor lang er en bue?", ferd: ["m13-buelengde"], antall: [1, 1, 1, 0, 1], inn: [
      D`Mellom Randaberg og Bokn er veien brattere enn på kartet. Kartet viser avstanden *bortover*. Veien går også ned og opp, og den er derfor litt lenger. Hvor mye?

      Vi deler veien i små biter. En bit som går $\Delta x$ bortover og $\Delta y$ oppover, er nesten rett, og Pytagoras gir lengden:

      $$\Delta s\approx\sqrt{(\Delta x)^2+(\Delta y)^2}=\sqrt{1+\left(\frac{\Delta y}{\Delta x}\right)^2}\cdot\Delta x$$

      Når $\Delta x\to 0$, går brøken mot den deriverte, og summen går mot et integral.`,
      { f: graf({ x: [0, 6], y: [0, 5], b: 380, h: 250, f: [{ f: x => .5 + .12 * x * x, navn: "f", navnX: 5.4, farge: "bla" }], linje: [{ x1: 3, y1: 1.58, x2: 4.6, y2: 1.58, farge: "gronn" }, { x1: 4.6, y1: 1.58, x2: 4.6, y2: 3.039, farge: "gronn" }, { x1: 3, y1: 1.58, x2: 4.6, y2: 3.039, farge: "rod" }], punkt: [{ x: 3, y: 1.58, farge: "rod" }, { x: 4.6, y: 3.039, farge: "rod" }] }, M => tx(M.X(3.8), M.Y(1.58) + 20, "Δx", { s: 16, f: "gronn" }) + tx(M.X(4.6) + 8, M.Y(2.2), "Δy", { s: 16, f: "gronn", a: "start" }) + tx(M.X(3.6) - 8, M.Y(2.5), "Δs", { s: 16, f: "rod", a: "end" })), t: D`En liten bit av grafen er nesten rett. Her er biten tegnet stor, så forskjellen synes.` },
      { regel: D`Når $f'$ er kontinuerlig på $[a, b]$, er lengden av grafen fra $x=a$ til $x=b$

        $$L=\int_a^b\sqrt{1+f'(x)^2}\,dx$$

        Dreies grafen om $x$-aksen, og er $f(x)\geq 0$, er arealet av flaten den beskriver

        $$O=2\pi\int_a^b f(x)\sqrt{1+f'(x)^2}\,dx$$`, navn: "Buelengde og overflate" },
      D`Overflaten forstår vi slik: Den lille biten $\Delta s$ går rundt i en sirkel med omkrets $2\pi f(x)$ og tegner et smalt bånd med areal omtrent $2\pi f(x)\cdot\Delta s$. Endeflatene er ikke med.`,
      { eks: D`I den eldre planen falt tunnelen 5,15 % i 6800 meter, steg 1,00 % i 7400 meter, falt 4,50 % i 2200 meter og 1,35 % i 2400 meter. Hvor mye lenger er veien enn avstanden på kartet?`, navn: "Veien og kartet", los: [
        D`På hver strekning er $f'(x)$ konstant, så lengden er $\sqrt{1+f'(x)^2}$ ganger avstanden.`,
        D`$6800\cdot\left(\sqrt{1+0,0515^2}-1\right)\approx 9,0$ meter. De andre strekningene gir 0,4, 2,2 og 0,2 meter.`,
        D`Til sammen er veien omtrent 12 meter lenger på nesten 19 kilometer. Stigningen er så liten at den nesten ikke betyr noe for lengden, enda den betyr alt for dybden.`,
        D`Forklaringen er kvadratet: $0,05^2=0,0025$. Små stigninger blir *svært* små når de kvadreres. Husk det til siste kapittel.`] },
      { eks: D`Finn lengden av grafen til $f(x)=x^{\frac{3}{2}}$ fra $x=0$ til $x=4$.`, navn: "Når rota går opp", los: [
        D`$f'(x)=\frac{3}{2}\sqrt{x}$ gir $1+f'(x)^2=1+\frac{9}{4}x$.`,
        D`$L=\int_0^4\sqrt{1+\frac{9}{4}x}\,dx$. Med $u=1+\frac{9}{4}x$ er $dx=\frac{4}{9}du$, og grensene blir 1 og 10.`,
        D`$L=\frac{4}{9}\left[\frac{2}{3}u^{\frac{3}{2}}\right]_1^{10}=\frac{8}{27}\left(10\sqrt{10}-1\right)\approx 9,07$`,
        D`Rimelig? Den rette linja fra $(0, 0)$ til $(4, 8)$ er $\sqrt{80}\approx 8,94$. Buen må være litt lenger.`] },
      D`Slike eksempler er plukket ut fordi de går opp. For de fleste funksjoner gjør rottegnet at integralet ikke har noen formel. Allerede for parabelen $y=x^2$ er $\int_0^2\sqrt{1+4x^2}\,dx\approx 4,65$ noe vi helst overlater til en maskin. Hvordan maskinen gjør det, er tema for neste kapittel.

      ### Overflaten av ei kule`,
      { eks: D`Vis at overflaten av ei kule med radius $r$ er $4\pi r^2$. Hvor stor er overflaten av den delen som ligger mellom to parallelle plan med avstand $h$?`, navn: "Bevis", los: [
        D`Halvsirkelen $f(x)=\sqrt{r^2-x^2}$ har $f'(x)=\frac{-x}{\sqrt{r^2-x^2}}$.`,
        D`$1+f'(x)^2=1+\frac{x^2}{r^2-x^2}=\frac{r^2}{r^2-x^2}$, så $f(x)\cdot\sqrt{1+f'(x)^2}=r$. Rota forsvinner!`,
        D`Mellom $x=c$ og $x=c+h$ er overflaten $2\pi\int_c^{c+h}r\,dx=2\pi rh$. Hele kula har $h=2r$, og det gir $4\pi r^2$.`,
        D`I endepunktene $x=\pm r$ er $f'$ ikke definert. Men svaret $2\pi rh$ gjelder så nær endene vi vil, og vi lar $h$ gå mot $2r$.`] },
      D`Den midterste linja sier noe underlig. Overflaten av et belte på kula avhenger bare av *tykkelsen* $h$, ikke av hvor på kula vi skjærer. Skjær et kulerundt brød i like tykke skiver. Skiva fra midten er stor med en smal, bratt skorpe. Endeskiva er liten, men skorpa ligger nesten flatt. Alle skivene har nøyaktig like mye skorpe.`,
      { feil: D`$L=\int_a^b\sqrt{1+f(x)^2}\,dx$`, rett: D`Under rottegnet står den *deriverte*. Kontroller med en vannrett linje, $f(x)=5$: Lengden fra 0 til 3 skal være 3. Med $f'(x)=0$ stemmer det. Med $f(x)=5$ får du $3\sqrt{26}$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn lengden av grafen til $f(x)=\frac{3}{4}x+1$ fra $x=0$ til $x=8$ med integral, og kontroller med Pytagoras.`, svar: D`$\int_0^8\sqrt{1+\frac{9}{16}}\,dx=\frac{5}{4}\cdot 8=10$. Punktene er $(0, 1)$ og $(8, 7)$, og $\sqrt{8^2+6^2}=10$.` },
      { grad: 2, sp: abc(D`Sett opp integralet for buelengden. Du skal ikke regne det ut.`, D`$f(x)=x^3$ fra 0 til 2`, D`$f(x)=\ln(x)$ fra 1 til 5`), svar: svar(D`$\int_0^2\sqrt{1+9x^4}\,dx$`, D`$\int_1^5\sqrt{1+\frac{1}{x^2}}\,dx$`) },
      { grad: 3, sp: UTEN + D`Vis at når $f(x)=\frac{x^2}{8}-\ln(x)$, er $1+f'(x)^2$ et fullstendig kvadrat. Finn lengden av grafen fra $x=1$ til $x=4$.`, svar: D`$f'(x)=\frac{x}{4}-\frac{1}{x}$ og $1+f'(x)^2=\frac{x^2}{16}+\frac{1}{2}+\frac{1}{x^2}=\left(\frac{x}{4}+\frac{1}{x}\right)^2$. $L=\left[\frac{x^2}{8}+\ln(x)\right]_1^4=\frac{15}{8}+\ln(4)\approx 3,26$.` },
      { grad: 3, sp: UTEN + D`Linja $f(x)=\frac{1}{2}x$ fra $x=0$ til $x=4$ dreies om $x$-aksen. Finn overflaten av kjegla, uten bunnen.`, svar: D`$2\pi\int_0^4\frac{x}{2}\cdot\frac{\sqrt{5}}{2}\,dx=\frac{\pi\sqrt{5}}{2}\cdot 8=4\sqrt{5}\,\pi\approx 28,1$. Kontroll: $\pi r s$ med $r=2$ og $s=\sqrt{20}$ gir $4\sqrt{5}\,\pi$.` },
      { grad: 4, sp: D`En kabel som henger fritt mellom to like høye fester, følger grafen til $f(x)=\frac{a}{2}\left(e^{\frac{x}{a}}+e^{-\frac{x}{a}}\right)$. Vis at $\sqrt{1+f'(x)^2}=\frac{f(x)}{a}$. Finn lengden av kabelen når $a=20$ meter og festene er i $x=\pm 20$.`, svar: D`$f'(x)=\frac{1}{2}(e^{\frac{x}{a}}-e^{-\frac{x}{a}})$ og $1+f'(x)^2=\frac{1}{4}(e^{\frac{x}{a}}+e^{-\frac{x}{a}})^2$. Lengden er arealet under $f$ delt på 20, og det blir $20(e-e^{-1})\approx 47,0$ meter, 7 meter mer enn avstanden mellom festene.` },
      { grad: 5, sp: D`Grafen til $f(x)=\frac{1}{x}$ for $x\geq 1$ dreies om $x$-aksen og blir et uendelig langt horn. Vis at volumet er endelig, men at overflaten ikke er det. Du kan bruke at $\sqrt{1+\frac{1}{x^4}}\geq 1$. Kan man fylle hornet med maling, men ikke male det?`, svar: D`$V=\pi\int_1^b\frac{1}{x^2}\,dx=\pi\left(1-\frac{1}{b}\right)$, som går mot $\pi$. $O\geq 2\pi\int_1^b\frac{1}{x}\,dx=2\pi\ln(b)$, som vokser over alle grenser. Matematisk maling uten tykkelse kan fylle hornet og dermed også dekke innsiden, når laget får bli tynnere og tynnere. Paradokset kommer av at vi tenker oss et malingslag med *fast* tykkelse, og det får ikke plass der hornet er smalere enn laget.` }
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Test deg selv", ferd: [], km: "KM3120 KM3101 KM3102", inn: [
      D`Alle formlene i kapitlet er ett og samme resonnement: Del opp i små biter, finn et uttrykk for *én* bit, og legg sammen. Den som husker resonnementet, trenger ikke å pugge formlene, og kan dessuten lage nye når ingen av dem passer.`,
      { tab: [["Du vil finne", "Én liten bit", "Integralet"], ["Areal", D`stripe: $f(x)\,dx$`, D`$\int f(x)\,dx$`], ["Volum", D`skive: $A(x)\,dx$`, D`$\int A(x)\,dx$`], ["Volum om $x$-aksen", D`sylinder: $\pi f(x)^2\,dx$`, D`$\pi\int f(x)^2\,dx$`], ["Lengde", D`skrå strek: $ds$`, D`$\int\sqrt{1+f'(x)^2}\,dx$`], ["Overflate", D`bånd: $2\pi f(x)\,ds$`, D`$2\pi\int f(x)\,ds$`]].map(r => r.map(c => D`${c}`)), t: D`Fem ganger samme idé. Den skrå streken er $ds=\sqrt{dx^2+dy^2}$, og det er $\sqrt{1+f'(x)^2}\,dx$.` },
      { eks: D`Ei skål har form som grafen til $y=\frac{x^2}{4}$ dreid om $y$-aksen. Målene er i centimeter, og skåla er 9 cm dyp. Den fylles med 50 kubikkcentimeter vann i sekundet. Hvor lang tid tar det å fylle den, og hvor fort stiger vannet når det er 5 cm dypt?`, navn: "Volum, areal og fart sammen", f: omdrei({ r: y => 2 * Math.sqrt(y), a: .0001, b: 9, rundt: "y", k: 14 }), los: [
        D`I høyden $y$ er $x^2=4y$, så tverrsnittet er $A(y)=4\pi y$.`,
        D`Når vannet er $h$ cm dypt, er volumet $V(h)=\int_0^h 4\pi y\,dy=2\pi h^2$.`,
        D`Hele skåla rommer $2\pi\cdot 81=162\pi\approx 509$ kubikkcentimeter. Det tar $\frac{509}{50}\approx 10$ sekunder.`,
        D`Etter $t$ sekunder er $2\pi h^2=50t$, og $h(t)=\sqrt{\frac{25t}{\pi}}$. Vi deriverer heller likningen: $4\pi h\cdot h'=50$, så $h'=\frac{50}{4\pi h}$.`,
        D`For $h=5$ er $h'=\frac{50}{20\pi}\approx 0,80$ cm per sekund.`,
        D`Nevneren $4\pi h$ er arealet av vannflaten. Farten er altså vannføringen delt på arealet av overflaten. Det er fundamentalteoremet igjen: $V'(h)=A(h)$.`] },
      D`### Fire feller
      **Glemt kvadrat.** Tverrsnittet er en sirkel, så $f(x)$ skal kvadreres *før* du integrerer. $\left(\int f(x)\,dx\right)^2$ er noe helt annet.

      **Differansen kvadrert.** Mellom to grafer er det ringer. Kvadrer hver for seg, og trekk fra.

      **Feil akse.** Dreier du om $y$-aksen, skal både integranden og grensene være uttrykt med $y$. Tegn alltid én skive med radius og tykkelse på. Er tykkelsen $dy$, skal det stå $dy$.

      **Derivert og funksjon byttet om.** I buelengden står $f'$ under rottegnet. I volumet står $f$.

      En rask kontroll avslører de fleste feil: Legg legemet i en sylinder som er akkurat stor nok. Volumet må være mindre enn sylinderens, og er det en kjegle inni legemet, må det være større enn kjeglas. For buelengder er den rette linja mellom endepunktene alltid en nedre grense, siden ingen vei er kortere enn den.

      ### Kan du bevisene?
      Kjegle, kule og kuleoverflate er tre korte utledninger som viser at du behersker metoden, og de er fine å ha klare til en muntlig prøve. Øv også på å begrunne *formlene* selv: Hvorfor er volumet integralet av tverrsnittet? Hva er det som blir tilnærmet i en skive, og hvorfor forsvinner feilen når skivene blir tynnere? Hvorfor er det nok å vite at tverrsnittet er kontinuerlig?

      ### Når modellen møter virkeligheten
      Tunnelen lærte oss at et riktig integral kan svare på feil spørsmål. Før du stoler på et volum, bør du spørre: Er tverrsnittet virkelig det samme overalt? Hva er ikke tatt med? Hvilke mål har noen *målt*, og hvor nøyaktig? Gjelder tallet stoffet slik det ligger, eller slik det blir når det er hakket opp, tørket eller pakket? På eksamen gir slike vurderinger uttelling. På en byggeplass avgjør de hvor mange lastebiler som står og venter uten noe å gjøre.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Området under $f(x)=\frac{2}{x}$ fra $x=1$ til $x=4$ dreies om $x$-aksen. Finn volumet.`, svar: D`$\pi\int_1^4\frac{4}{x^2}\,dx=4\pi\left[-\frac{1}{x}\right]_1^4=4\pi\cdot\frac{3}{4}=3\pi$` },
      { grad: 2, sp: UTEN + D`Grafen til $y=x^3$ fra $x=0$ til $x=2$ dreies om $y$-aksen. Sett opp integralet for volumet av skåla, og regn det ut.`, svar: D`$x=y^{\frac{1}{3}}$, så $V=\pi\int_0^8 y^{\frac{2}{3}}\,dy=\pi\cdot\frac{3}{5}\cdot 8^{\frac{5}{3}}=\frac{96\pi}{5}\approx 60,3$` },
      { grad: 3, sp: UTEN + D`Området mellom grafene til $f(x)=\sqrt{x}$ og $g(x)=x$ dreies om $x$-aksen. Finn volumet.`, svar: D`De møtes i $x=0$ og $x=1$, og $\sqrt{x}$ er øverst. $\pi\int_0^1(x-x^2)\,dx=\pi\left(\frac{1}{2}-\frac{1}{3}\right)=\frac{\pi}{6}$.` },
      { grad: 3, sp: MED + D`Lufteanlegget i Rogfast har en sjakt på Kvitsøy som er 211 meter dyp. Anta at den er en sylinder med diameter 9,0 meter. Hvor mange kubikkmeter fjell er det, og hvor mange lastebiler med 15 kubikkmeter løs stein blir det hvis steinen tar 60 % mer plass som løs? (Diameteren og tallet 60 % er antakelser.)`, svar: D`$\pi\cdot 4,5^2\cdot 211\approx 13\,423$ kubikkmeter fast fjell. Løst blir det $13\,423\cdot 1,6\approx 21\,477$, og det er 1432 lass.` },
      { grad: 4, sp: UTEN + D`Ei skål er formet som nedre halvdel av ei kule med radius $R$. Den fylles til dybden $h$. Vis at volumet av vannet er $\pi h^2\left(R-\frac{h}{3}\right)$. Kontroller med $h=R$.`, svar: D`Mål $y$ fra bunnen. Tverrsnittet har radius i andre lik $R^2-(R-y)^2=2Ry-y^2$. $\pi\int_0^h(2Ry-y^2)\,dy=\pi\left(Rh^2-\frac{h^3}{3}\right)$, som er det samme. Med $h=R$: $\frac{2}{3}\pi R^3$, en halv kule.` },
      { grad: 4, sp: D`Kasper skal finne volumet når området under $f(x)=x+1$ fra 0 til 3 dreies. Han finner arealet, $\frac{15}{2}$, og ganger med $\pi$ og kvadrerer: $\frac{225\pi}{4}$. Forklar hva han har gjort galt, og finn riktig svar.`, svar: D`Han har kvadrert summen i stedet for å summere kvadratene. Riktig: $\pi\int_0^3(x+1)^2\,dx=\pi\left[\frac{(x+1)^3}{3}\right]_0^3=21\pi\approx 66$. Hans svar er omtrent 177. Kontroll: Legemet ligger inni en sylinder med radius 4 og lengde 3, og den har volum $48\pi\approx 151$.` },
      { grad: 5, sp: D`Lag et glass eller en vase ved å velge en funksjon og dreie grafen om en akse. Den skal romme mellom 200 og 400 kubikkcentimeter. Vis utregningen, og drøft hva glasset ville veid, og hvilke forenklinger du har gjort.`, svar: D`Eksempel: $f(x)=2+\frac{x}{5}$ fra $x=0$ til $x=10$ cm. $V=\pi\int_0^{10}\left(2+\frac{x}{5}\right)^2dx=\pi\cdot\frac{5}{3}\left(4^3-2^3\right)=\frac{280\pi}{3}\approx 293$. Vekta krever tykkelsen på glasset: overflaten ganger tykkelsen ganger massetettheten, pluss bunnen. Forenklinger: Veggen har ingen tykkelse, bunnen er flat, og glasset fylles helt til kanten.` }
    ] }
  ],
  sam: [
    D`Volumet av et legeme er integralet av tverrsnittet: $V=\int_a^b A(x)\,dx$.`,
    D`Dreining om $x$-aksen: $V=\pi\int_a^b f(x)^2\,dx$. Mellom to grafer: $V=\pi\int_a^b(f(x)^2-g(x)^2)\,dx$.`,
    D`Dreining om $y$-aksen: Uttrykk $x^2$ med $y$, og bruk $V=\pi\int x^2\,dy$.`,
    D`Buelengden er $\int_a^b\sqrt{1+f'(x)^2}\,dx$. Overflaten av et omdreiningslegeme er $2\pi\int_a^b f(x)\sqrt{1+f'(x)^2}\,dx$.`,
    D`Kula: $V=\frac{4}{3}\pi r^3$ og $O=4\pi r^2$. Kjegla: $V=\frac{1}{3}\pi r^2h$.`,
    "Et riktig integral kan svare på feil spørsmål. Si hva modellen ikke tar med."],
  samf: F.svg(640, 214, (() => { const kol = (x, f, t, u, tegn) => `<rect x="${x}" y="6" width="200" height="200" rx="8" fill="${FARGE[f]}" fill-opacity=".14" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(x + 100, 32, t, { s: 18 }) + tegn(x) + F.tx(x + 100, 192, u, { s: 17 }); return kol(8, "bla", "Volum", "π ∫ f(x)² dx", x => `<ellipse cx="${x + 86}" cy="104" rx="18" ry="54" fill="${FARGE.bla}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2"/><path d="M${x + 86} 50 h26 a18 54 0 0 1 0 108 h-26" fill="${FARGE.bla}" fill-opacity=".2" stroke="${FARGE.ink}" stroke-width="2"/>` + F.linje(x + 86, 104, x + 86, 50, { b: 2.4, f: "rod" }) + F.tx(x + 76, 84, "f", { s: 17, f: "rod", a: "end" }) + F.tx(x + 99, 174, "dx", { s: 15 })) + kol(220, "gronn", "Lengde", "∫ √(1 + f′(x)²) dx", x => F.linje(x + 40, 146, x + 150, 146, { b: 2.4 }) + F.linje(x + 150, 146, x + 150, 64, { b: 2.4 }) + F.linje(x + 40, 146, x + 150, 64, { b: 3, f: "rod" }) + F.tx(x + 95, 164, "dx", { s: 16 }) + F.tx(x + 158, 110, "dy", { s: 16, a: "start" }) + F.tx(x + 84, 94, "ds", { s: 16, f: "rod" })) + kol(432, "oransje", "Overflate", "2π ∫ f(x) ds", x => `<ellipse cx="${x + 82}" cy="104" rx="15" ry="42" fill="none" stroke="${FARGE.ink}" stroke-width="2"/><ellipse cx="${x + 120}" cy="104" rx="19" ry="54" fill="none" stroke="${FARGE.ink}" stroke-width="2"/>` + F.linje(x + 82, 62, x + 120, 50, { b: 3.4, f: "rod" }) + F.linje(x + 82, 146, x + 120, 158, { b: 3.4, f: "rod" }) + F.tx(x + 98, 48, "ds", { s: 16, f: "rod" })); })(), { alt: "En skive, et skrått linjestykke og et bånd", maks: 640 })
}
]];
}
