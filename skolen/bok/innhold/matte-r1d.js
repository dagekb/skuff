/* Lærebok: Matematikk R1, kapittel 4 (potenser og logaritmer). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
// regnestav: to logaritmiske skalaer, den nederste forskjøvet lg(a) mot høyre
const regnestav = (a, b) => { const L = 330, x0 = 24, X = v => x0 + L * Math.log10(v), dx = L * Math.log10(a); let s = `<rect x="6" y="20" width="${L + 40}" height="46" rx="4" fill="${FARGE.gul}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="1.6"/><rect x="${n1(6 + dx)}" y="66" width="${L + 40}" height="46" rx="4" fill="${FARGE.bla}" fill-opacity=".12" stroke="${FARGE.ink}" stroke-width="1.6"/>`;
  for (let v = 1; v <= 10; v++) { s += F.linje(X(v), 50, X(v), 66, { b: 2 }) + F.tx(X(v), 43, v, { s: 16, f: v === a ? "rod" : v === a * b ? "gronn" : "ink" }) + F.linje(X(v) + dx, 66, X(v) + dx, 82, { b: 2 }) + F.tx(X(v) + dx, 101, v, { s: 16, f: v === b ? "rod" : "ink" }); }
  for (let v = 1.5; v < 5; v++) s += F.linje(X(v), 57, X(v), 66, { b: 1.3 }) + F.linje(X(v) + dx, 66, X(v) + dx, 75, { b: 1.3 });
  s += F.linje(x0, 128, x0 + dx, 128, { f: "rod", b: 3 }) + F.linje(x0 + dx, 128, X(a * b), 128, { f: "bla", b: 3 }) + F.linje(x0, 6, X(a * b), 6, { f: "gronn", b: 3 }) + [x0, x0 + dx, X(a * b)].map(x => F.linje(x, 122, x, 134, { b: 2 })).join("") + F.tx(x0 + dx / 2, 150, "lg " + a, { s: 16, f: "rod" }) + F.tx((x0 + dx + X(a * b)) / 2, 150, "lg " + b, { s: 16, f: "bla" }) + F.tx(X(a * b) + 24, 12, "lg " + a * b, { s: 16, f: "gronn", a: "start" });
  return F.svg(L + 52 + dx, 160, s, { alt: `To logaritmiske skalaer der ${a} ganger ${b} leses av som ${a * b}`, maks: 640 }); };
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 4 */
{ navn: "Potenser og logaritmer", laer: [
    "Regne med potenser der eksponenten er en brøk, og se røtter som potenser",
    "Forklare hvor tallet e kommer fra, og hva den naturlige logaritmen er",
    "Bevise logaritmereglene og bruke dem til å skrive om uttrykk",
    "Løse eksponential- og logaritmelikninger, og kontrollere svarene",
    "Tolke logaritmiske skalaer som pH og desibel"],
  inn: [
    D`Sett en krone i en bank som gir 100 % rente i året. Etter et år har du 2 kroner. Men tenk om banken deler renta i to og gir 50 % hvert halvår. Da vokser den første halvårsrenta også, og du ender med $1,5^2=2,25$ kroner. Med rente hver måned blir det 2,61 kr. Hver dag? Hvert sekund? Blir du uendelig rik?

    Spørsmålet ble stilt av Jakob Bernoulli i 1683, og svaret er et av de viktigste tallene i matematikken. I dette kapitlet finner vi det, og vi bygger verktøyet som trengs for å regne med alt som vokser. Du kjenner potensreglene og $\lg$ fra 1T. Nå utvider vi begge.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Røtter er potenser", ferd: ["m12-potensregler"], antall: [1, 1, 2, 2, 1], inn: [
      D`Hva bør $9^{\frac{1}{2}}$ bety? Vi kan ikke gange 9 med seg selv en halv gang. Men vi kan *bestemme* betydningen, og da vil vi at de gamle reglene fortsatt skal gjelde. Skal $a^m\cdot a^n=a^{m+n}$, må

      $$9^{\frac{1}{2}}\cdot 9^{\frac{1}{2}}=9^{\frac{1}{2}+\frac{1}{2}}=9^1=9$$

      Tallet som ganget med seg selv gir 9, er 3. Altså må $9^{\frac{1}{2}}=\sqrt{9}$. På samme måte må $8^{\frac{1}{3}}$ være tallet som opphøyd i tredje blir 8, nemlig $\sqrt[3]{8}=2$. Vi hadde ikke noe valg.`,
      { regel: D`For $a>0$ og hele tall $m$ og $n$ med $n>0$:

        $$a^{\frac{m}{n}}=\sqrt[n]{a^m}=\left(\sqrt[n]{a}\right)^m\qquad a^{-r}=\frac{1}{a^r}$$

        Alle potensreglene gjelder: $a^r\cdot a^s=a^{r+s}$, $\frac{a^r}{a^s}=a^{r-s}$, $(a^r)^s=a^{rs}$, $(ab)^r=a^rb^r$ og $\left(\frac{a}{b}\right)^r=\frac{a^r}{b^r}$.`, navn: "Potenser med brøk" },
      D`Nevneren sier hvilken rot, telleren hvilken potens. Når du regner i hodet, tar du *rota først*, så tallene holder seg små: $32^{\frac{3}{5}}=(\sqrt[5]{32})^3=2^3=8$. Den andre veien måtte du ha funnet femterota av 32 768.

      Hvorfor kreve at $a$ er positiv? Se hva som skjer ellers: $(-8)^{\frac{1}{3}}$ burde være $-2$. Men $\frac{1}{3}=\frac{2}{6}$, og $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Samme tall, to svar.

      Med positive grunntall skjer det aldri. Ta $a^{\frac{2}{4}}$ og $a^{\frac{1}{2}}$. Kall fjerderota av $a$ for $u$. Da er $u^4=a$, og $a^{\frac{2}{4}}=u^2$. Men $(u^2)^2=u^4=a$, så $u^2$ er et positivt tall som ganget med seg selv gir $a$. Det finnes bare ett slikt tall, nemlig $\sqrt{a}$. Verdien avhenger altså ikke av hvordan brøken er skrevet, og definisjonen holder mål. Slike kontroller er kjedelige, men uten dem kunne reglene ha motsagt hverandre. Når matematikere utvider et begrep, stiller de alltid det samme kravet: Det nye skal gi samme svar som det gamle overalt der det gamle virker.`,
      { eks: D`Skriv $\frac{\sqrt{x}\cdot x^2}{\sqrt[3]{x}}$ som én potens, $x>0$.`, navn: "Røtter blir regnbare", los: [
        D`Gjør røttene om til potenser: $\frac{x^{\frac{1}{2}}\cdot x^2}{x^{\frac{1}{3}}}$.`,
        D`Legg sammen over streken og trekk fra under: $\frac{1}{2}+2-\frac{1}{3}=\frac{3}{6}+\frac{12}{6}-\frac{2}{6}=\frac{13}{6}$.`,
        D`Svaret er $x^{\frac{13}{6}}$. Kontroll med $x=64$: $\frac{8\cdot 4096}{4}=8192$, og $64^{\frac{13}{6}}=2^{13}=8192$.`] },
      { eks: D`Løs likningen $x^{\frac{3}{2}}=27$ for $x>0$.`, navn: "En potenslikning", los: [
        D`Vi vil ha $x^1$. Opphøy begge sider i den omvendte eksponenten, $\frac{2}{3}$, for $\frac{3}{2}\cdot\frac{2}{3}=1$.`,
        D`$x=27^{\frac{2}{3}}=(\sqrt[3]{27})^2=3^2=9$`,
        D`Kontroll: $9^{\frac{3}{2}}=(\sqrt{9})^3=27$.`] },
      { f: graf({ x: [0, 5], y: [0, 6], h: 290, f: [{ f: x => x ** .5, farge: "gronn" }, { f: x => x, farge: "graa" }, { f: x => x ** 1.5, farge: "bla" }, { f: x => x * x, farge: "oransje" }] }, M => tx(M.X(4.6), M.Y(2.14) + 22, "r = 1/2", { s: 15.5, f: "gronn" }) + tx(M.X(4.62), M.Y(4.1), "r = 1", { s: 15.5 }) + tx(M.X(3.32), M.Y(5.3), "r = 3/2", { s: 15.5, f: "bla", a: "start" }) + tx(M.X(2.2), M.Y(5.5), "r = 2", { s: 15.5, f: "oransje", a: "end" }) + tx(M.X(1) + 12, M.Y(1) + 20, "(1, 1)", { s: 14.5, a: "start" })), t: D`Grafen til $x^r$. Er $r$ mellom 0 og 1, blir grafen slakere og slakere. Er $r$ over 1, blir den brattere og brattere. Alle går gjennom $(1, 1)$.` },
      D`### Når naturen velger en brøk
      En elefant er omtrent 160 000 ganger så tung som en mus. Bruker den også 160 000 ganger så mye energi? I 1932 samlet Max Kleiber målinger fra dyr i mange størrelser og fant at energibruken i hvile er omtrent proporsjonal med $m^{\frac{3}{4}}$, der $m$ er massen. Forholdet blir

      $$160\,000^{\frac{3}{4}}=(\sqrt[4]{160\,000})^3=20^3=8000$$

      Elefanten bruker altså bare 8000 ganger så mye. Per kilo bruker musa 20 ganger så mye energi som elefanten, og den må spise nesten hele tida. Loven er et mønster i målinger, ikke et bevis, og forskere er fortsatt uenige om hvorfor eksponenten blir omtrent $\frac{3}{4}$.

      ### Hva med $2^{\sqrt{2}}$?
      $\sqrt{2}$ er ikke en brøk, så regelen over hjelper ikke. Men vi kan ta desimaltall som nærmer seg: $2^{1,4}\approx 2,639$, $2^{1,41}\approx 2,657$, $2^{1,414}\approx 2,6647$ og $2^{1,4142}\approx 2,6651$. Tallene nærmer seg en grenseverdi, og vi *definerer* $2^{\sqrt{2}}$ som den. Slik blir $a^x$ definert for alle reelle $x$, og grafen blir uten hull. Vi godtar at potensreglene fortsatt gjelder.`,
      { feil: D`$16^{\frac{1}{2}}=8$, for en halv av 16 er 8. Og $9^{-\frac{1}{2}}=-3$.`, rett: D`Eksponenten $\frac{1}{2}$ betyr kvadratrot: $16^{\frac{1}{2}}=4$. Minus i eksponenten betyr «en delt på», ikke negativt tall: $9^{-\frac{1}{2}}=\frac{1}{\sqrt{9}}=\frac{1}{3}$. En potens av et positivt tall er alltid positiv.` }
    ], oppg: [
      { grad: 1, sp: abc(D`Regn ut uten hjelpemidler:`, D`$25^{\frac{1}{2}}$`, D`$64^{\frac{2}{3}}$`, D`$100^{-\frac{3}{2}}$`), svar: svar("5", "16", D`$\frac{1}{1000}$`) },
      { grad: 2, sp: abc(D`Skriv som $x^r$, der $x>0$:`, D`$x\cdot\sqrt[4]{x}$`, D`$\frac{1}{\sqrt[3]{x^2}}$`, D`$\sqrt{x\sqrt{x}}$`), svar: svar(D`$x^{\frac{5}{4}}$`, D`$x^{-\frac{2}{3}}$`, D`$x^{\frac{3}{4}}$`) },
      { grad: 4, sp: D`En kube har volumet $V$. Vis at overflaten er $6V^{\frac{2}{3}}$. Hvor mange ganger så stor blir overflaten når volumet blir 27 ganger så stort? Hva har dette med avkjøling å gjøre?`, svar: D`Siden er $V^{\frac{1}{3}}$, så overflaten er $6\cdot(V^{\frac{1}{3}})^2=6V^{\frac{2}{3}}$. $27^{\frac{2}{3}}=9$ ganger. En stor kropp har mindre overflate per volum og taper varmen saktere.` },
      { grad: 5, sp: D`Hvilket tall er størst, $2^{\frac{1}{2}}$ eller $3^{\frac{1}{3}}$? Avgjør det uten kalkulator, og finn en metode som også virker for $4^{\frac{1}{4}}$ og $5^{\frac{1}{5}}$.`, svar: D`Opphøy begge i 6: $2^3=8$ og $3^2=9$. Altså er $3^{\frac{1}{3}}$ størst. Metoden er å opphøye i et felles multiplum av nevnerne. $4^{\frac{1}{4}}=2^{\frac{1}{2}}$. Med 15: $(3^{\frac{1}{3}})^{15}=3^5=243$ og $(5^{\frac{1}{5}})^{15}=5^3=125$.` }
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Tallet e og ln", ferd: ["m12-logaritmeregler"], antall: [1, 2, 2, 2, 1], inn: [
      D`Tilbake til krona. Deles renta på 100 % i $n$ like deler, er vekstfaktoren i hver periode $1+\frac{1}{n}$, og etter et år har du $\left(1+\frac{1}{n}\right)^n$ kroner.`,
      { tab: [["Rente legges til", D`$n$`, D`$\left(1+\frac{1}{n}\right)^n$`], ["hvert år", "1", "2"], ["hvert kvartal", "4", "2,4414"], ["hver måned", "12", "2,6130"], ["hver dag", "365", "2,7146"], ["", D`$1\,000\,000$`, "2,71828"]], t: "Oftere rente gir mer, men ikke uten grense." },
      D`To krefter trekker hver sin vei. Grunntallet $1+\frac{1}{n}$ går mot 1, og eksponenten vokser over alle grenser. Resultatet er en grenseverdi. Vi godtar at den finnes, og gir den et eget navn.`,
      { regel: D`$$e=\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n\approx 2,71828$$

        **Den naturlige logaritmen** $\ln(a)$ er tallet vi må opphøye $e$ i for å få $a$, når $a>0$:

        $$\ln(a)=x\quad\Leftrightarrow\quad e^x=a$$

        Derfor er $e^{\ln(a)}=a$ og $\ln(e^x)=x$. Spesielt er $\ln(1)=0$ og $\ln(e)=1$.`, navn: "Tallet e og den naturlige logaritmen" },
      D`$\ln$ er bygd på nøyaktig samme måte som $\lg$ fra 1T, bare med grunntallet $e$ i stedet for 10. Hvorfor velge et så rart grunntall? Se på stigningstallet i $x=0$ for tre eksponentialfunksjoner. Alle går gjennom $(0, 1)$, men med ulik helning.`,
      { f: graf({ x: [-2, 2], y: [0, 5], h: 300, f: [{ f: x => 2 ** x, farge: "gronn", navn: "" }, { f: x => Math.exp(x), farge: "bla" }, { f: x => 3 ** x, farge: "oransje" }, { f: x => 1 + x, farge: "rod", stiplet: true, fra: -1 }], punkt: [{ x: 0, y: 1, farge: "rod" }] }, M => tx(M.X(1.8) + 4, M.Y(3.0) + 6, "2ˣ", { s: 17, f: "gronn", a: "start" }) + tx(M.X(1.3) - 40, M.Y(4.6), "3ˣ", { s: 17, f: "oransje", a: "start" }) + tx(M.X(1.5) + 9, M.Y(4.25), "eˣ", { s: 17, f: "bla", a: "start" }) + tx(M.X(-.95), M.Y(.05) - 30, "y = x + 1", { s: 15, f: "rod", a: "end" })), t: D`Tangenten til $e^x$ i $(0, 1)$ er linja $y=x+1$. Den har stigningstall nøyaktig 1.` },
      { tab: [[D`$h$`, D`$\frac{2^h-1}{h}$`, D`$\frac{e^h-1}{h}$`, D`$\frac{3^h-1}{h}$`], ["0,1", "0,7177", "1,0517", "1,1612"], ["0,01", "0,6956", "1,0050", "1,1047"], ["0,001", "0,6934", "1,0005", "1,0992"]], t: D`Stigningstallet til sekanten fra $(0, 1)$. Grensene er 0,693…, 1 og 1,098….` },
      D`Mellom 2 og 3 finnes altså ett grunntall som gir stigningstallet 1, og det er $e$. Hvorfor akkurat $e$? Velg en stor $n$ og sett $h=\frac{1}{n}$. Da er $e\approx(1+h)^{\frac{1}{h}}$. Opphøy begge sider i $h$, så står det $e^h\approx 1+h$, altså $\frac{e^h-1}{h}\approx 1$. Dette er en forklaring, ikke et fullstendig bevis. Vi godtar uten bevis at $\lim_{h\to 0}\frac{e^h-1}{h}=1$, og i kapittel 5 bygger vi hele derivasjonen av $e^x$ på det.`,
      { regel: D`For $a>0$ og $b>0$:

        - $\ln(a\cdot b)=\ln(a)+\ln(b)$
        - $\ln\left(\frac{a}{b}\right)=\ln(a)-\ln(b)$
        - $\ln(a^r)=r\cdot\ln(a)$`, navn: "Logaritmereglene" },
      D`### Bevis for reglene
      Alle bevisene bruker samme idé: Skriv $a$ og $b$ som potenser av $e$. Det er lov, for $a=e^{\ln(a)}$ og $b=e^{\ln(b)}$ når tallene er positive.

      **Produkt:** $a\cdot b=e^{\ln(a)}\cdot e^{\ln(b)}=e^{\ln(a)+\ln(b)}$. Men vi vet også at $a\cdot b=e^{\ln(ab)}$. To potenser av $e$ er like bare når eksponentene er like, så $\ln(ab)=\ln(a)+\ln(b)$.

      **Brøk:** $\frac{a}{b}=\frac{e^{\ln(a)}}{e^{\ln(b)}}=e^{\ln(a)-\ln(b)}$, og det gir $\ln\left(\frac{a}{b}\right)=\ln(a)-\ln(b)$.

      **Potens:** $a^r=\left(e^{\ln(a)}\right)^r=e^{r\ln(a)}$, og det gir $\ln(a^r)=r\ln(a)$.

      Logaritmereglene er altså potensreglene lest baklengs. Beviset er det samme for $\lg$, med 10 i stedet for $e$.`,
      { f: graf({ x: [-1, 10], y: [-3, 4], h: 260, f: [{ f: x => x > 0 ? Math.log(x) : NaN, fra: .04, til: 10, navn: "ln", navnX: 8.6, ved: 1, farge: "bla" }], punkt: [{ x: 1, y: 0, farge: "rod", navn: "(1, 0)", dx: -6, dy: -16 }, { x: Math.E, y: 1, farge: "rod", navn: "(e, 1)", dx: 24, dy: 20 }], asymptote: [{ x: 0, farge: "graa" }] }), t: D`Grafen til $\ln(x)$. Den er bare definert for positive $x$, og $y$-aksen er vertikal asymptote.` },
      D`Grafen stiger hele veien, men stadig saktere. $\ln$ av en million er omtrent 13,8, og $\ln$ av en milliard er bare 20,7. Likevel finnes det ikke noe tak: Skal $\ln(x)$ bli større enn 100, er det nok å velge $x$ større enn $e^{100}$. For tall mellom 0 og 1 er logaritmen negativ, for da må $e$ opphøyes i noe negativt. Bokstaven $e$ ble innført av Leonhard Euler på 1700-tallet, og tallet kalles derfor også **eulertallet**. Euler viste også at det er irrasjonalt. Desimalene tar aldri slutt, og de begynner aldri å gjenta seg i en fast rekke.`,
      { f: regnestav(2, 3), t: D`En regnestav gjør gange til pluss: Skyv 1 på den nederste skalaen til 2 på den øverste. Over 3 står svaret, $2\cdot 3=6$. Ingeniører regnet slik fram til 1970-tallet.` },
      { eks: D`Skriv $2\ln(x)+\ln(4)-\ln\left(\frac{x}{2}\right)$ som én logaritme, $x>0$.`, navn: "Fra tre til én", los: [
        D`Potensregelen baklengs: $2\ln(x)=\ln(x^2)$.`,
        D`Pluss blir gange, minus blir dele: $\ln\left(x^2\cdot 4\cdot\frac{2}{x}\right)$. Å dele på $\frac{x}{2}$ er å gange med $\frac{2}{x}$.`,
        D`Svaret er $\ln(8x)$. Kontroll med $x=1$: $\ln(4)-\ln\left(\frac{1}{2}\right)$ er det samme som $\ln(4)+\ln(2)$, altså $\ln(8)$.`] },
      { feil: D`$\ln(x+3)=\ln(x)+\ln(3)$`, rett: D`Det finnes ingen regel for logaritmen av en sum. Prøv med $x=1$: $\ln(4)\approx 1,386$, men $\ln(1)+\ln(3)\approx 1,099$. Høyresiden er i virkeligheten $\ln(3x)$. Regelen gjelder *produktet* inni og *summen* utenpå.` },
      D`### Alt kan skrives med e
      Fordi $a=e^{\ln(a)}$, er $a^x=e^{x\ln(a)}$ for alle positive $a$. Vekst med 5 % i året, $1,05^x$, er det samme som $e^{0,0488x}$, for $\ln(1,05)\approx 0,0488$. Alle eksponentialfunksjoner er altså $e^{kx}$ i forkledning, og vi trenger bare å lære å derivere én av dem.`
    ], oppg: [
      { grad: 2, sp: abc(D`Regn ut uten hjelpemidler:`, D`$\ln(e^4)$`, D`$\ln\left(\frac{1}{e^2}\right)$`, D`$e^{\ln(5)+\ln(2)}$`), svar: svar("4", D`$-2$`, "10") },
      { grad: 3, sp: D`Skriv $\ln(12)$ og $\ln\left(\frac{9}{2}\right)$ ved hjelp av $\ln(2)$ og $\ln(3)$.`, svar: D`$12=2^2\cdot 3$ gir $2\ln(2)+\ln(3)$. $\ln\left(\frac{9}{2}\right)=2\ln(3)-\ln(2)$.` },
      { grad: 4, sp: D`Vis at $\lg(x)=\frac{\ln(x)}{\ln(10)}$ for alle $x>0$. Hvorfor holder det at en kalkulator har én av de to tastene?`, svar: D`$x=10^{\lg(x)}$. Ta $\ln$ på begge sider: $\ln(x)=\lg(x)\cdot\ln(10)$. Del på $\ln(10)$. De to logaritmene er proporsjonale, så den ene gir den andre.` },
      { grad: 5, sp: D`En bank gir renta $r$ (som desimaltall) fordelt på $n$ perioder i året. Forklar hvorfor en krone vokser til omtrent $e^r$ kroner når $n$ er svært stor. Tips: Sett $m=\frac{n}{r}$.`, svar: D`$\left(1+\frac{r}{n}\right)^n$. Med $n=mr$ blir det $\left(1+\frac{1}{m}\right)^{mr}=\left(\left(1+\frac{1}{m}\right)^m\right)^r$. Når $n\to\infty$, vil også $m\to\infty$, og det innerste går mot $e$. Grensen er $e^r$. (Strengt tatt er $m$ ikke alltid et helt tall, men grensen er den samme.)` }
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Ned fra eksponenten", ferd: ["m12-eksponentiallikninger"], antall: [1, 2, 2, 1, 2], inn: [
      D`Et eksperiment starter med 1000 bakterier, og antallet dobles hver time. Når er det 10 000? Vi må løse $1000\cdot 2^x=10\,000$, altså $2^x=10$. Siden $2^3=8$ og $2^4=16$, ligger $x$ mellom 3 og 4, og funksjonen $2^x$ er kontinuerlig, så løsningen finnes. Tegner vi grafen til $2^x$ og linja $y=10$, kan vi lese av at de møtes et sted rundt 3,3. Logaritmen gir oss tallet nøyaktig, for den henter $x$ ned fra eksponenten.`,
      { f: graf({ x: [0, 5], y: [0, 16], stegY: 2, h: 250, xnavn: "timer", ynavn: "", f: [{ f: x => 2 ** x, navn: "2ˣ", navnX: 3.75, ved: -1, farge: "bla" }, { f: x => 10, farge: "gronn" }], punkt: [{ x: 3.3219, y: 10, farge: "rod" }], linje: [{ x1: 3.3219, y1: 0, x2: 3.3219, y2: 10, farge: "rod", stiplet: true, b: 2 }] }), t: D`Skjæringen er omtrent $x=3,3$. Se alltid etter et overslag før du regner.` },
      { eks: D`Løs likningen $2^x=10$.`, navn: "Ned med eksponenten", los: [
        D`Begge sider er positive. Ta $\ln$ på begge: $\ln(2^x)=\ln(10)$.`,
        D`Potensregelen gir $x\cdot\ln(2)=\ln(10)$. $\ln(2)$ er bare et tall, omtrent 0,693.`,
        D`$x=\frac{\ln(10)}{\ln(2)}\approx 3,32$. Det tar 3 timer og 19 minutter.`] },
      { regel: D`1. Få potensen *alene* på den ene siden.
        2. Ta $\ln$ på begge sider. $\ln(e^{kx})=kx$ og $\ln(a^x)=x\ln(a)$.
        3. Løs likningen som er igjen.

        Finnes både $e^{2x}$ og $e^x$, setter du $u=e^x$ og får en andregradslikning. Husk at $u$ må være positiv.`, navn: "Framgangsmåte" },
      { eks: D`Løs likningen $5e^{0,2x}-3=17$.`, navn: "Potensen alene først", los: [
        D`Legg til 3: $5e^{0,2x}=20$. Del på 5: $e^{0,2x}=4$.`,
        D`Ta $\ln$: $0,2x=\ln(4)$.`,
        D`$x=5\ln(4)\approx 6,93$. Skriv gjerne det eksakte svaret først og avrund til slutt.`] },
      { eks: D`Løs likningen $e^{2x}-e^x-6=0$.`, navn: "En forkledd andregradslikning", los: [
        D`$e^{2x}=(e^x)^2$. Med $u=e^x$ blir likningen $u^2-u-6=0$.`,
        D`Faktorisert: $(u-3)(u+2)=0$, så $u=3$ eller $u=-2$.`,
        D`$e^x=3$ gir $x=\ln(3)$. $e^x=-2$ har ingen løsning, for $e^x$ er alltid positiv.`,
        D`Likningen har én løsning: $x=\ln(3)\approx 1,10$.`] },
      { feil: D`$e^{2x}-e^x=6$ gir $2x-x=\ln(6)$, så $x=\ln(6)$.`, rett: D`Å ta logaritmen er å gjøre det samme med *hele* siden, ikke med hvert ledd. $\ln(e^{2x}-e^x)$ er logaritmen av en differanse, og den kan ikke deles opp. Prøv svaret: $e^{2\ln(6)}-e^{\ln(6)}=36-6=30$, ikke 6.` },
      D`### Hvorfor er det lov?
      Når vi tar $\ln$ på begge sider, bytter vi ut likningen med en ny. Har den nye de samme løsningene? Ja, så lenge begge sidene er positive. Er to positive tall like, er logaritmene like. Og er de ulike, er logaritmene ulike, for $\ln$ stiger hele veien. Vi verken mister eller får løsninger. Sammenlign med å *kvadrere* begge sider: $-3\neq 3$, men $(-3)^2=3^2$. Der kan det dukke opp falske løsninger, og da må du sette prøve.

      ### Når det ikke finnes noen formel
      Likningen $e^x=x+2$ ser uskyldig ut, men ingen av metodene virker. $x$ står både i eksponenten og utenfor, og da hjelper det ikke å ta logaritmen. Slike likninger løses med graf eller numerisk. La $f(x)=e^x-x-2$. $f(1,1)\approx -0,10$ og $f(1,2)\approx 0,12$, så etter skjæringssetningen finnes det en løsning mellom 1,1 og 1,2. Halveringsmetoden gir $x\approx 1,146$. Det finnes en løsning til, $x\approx -1,841$, og den er lett å overse uten en graf. At det ikke finnes noen formel, betyr ikke at løsningen er mindre virkelig. Det betyr bare at vi må nøye oss med så mange desimaler vi trenger.

      ### Hvor gammel er mannen i isen?
      I 1991 fant to turgåere en død mann i en bre som smeltet i Alpene. Først trodde man at han var en fjellklatrer fra vår tid. Alt som lever, tar opp litt radioaktivt karbon-14, og når livet slutter, halveres mengden på 5730 år. Laboratorier målte at mannen, som ble kalt Ötzi, hadde igjen omtrent 57 % av karbon-14-et man finner i noe levende.`,
      { eks: D`Bruk modellen $\left(\frac{1}{2}\right)^{\frac{t}{5730}}$ til å finne alderen.`, navn: "Karbondatering", los: [
        D`Likningen er $0,5^{\frac{t}{5730}}=0,57$.`,
        D`Ta $\ln$: $\frac{t}{5730}\cdot\ln(0,5)=\ln(0,57)$. Begge logaritmene er negative, og det skal de være.`,
        D`$t=5730\cdot\frac{\ln(0,57)}{\ln(0,5)}\approx 4650$ år.`] },
      D`Men i dag regner forskerne med at han døde for rundt 5200 år siden. Er matematikken feil? Nei, likningen er riktig løst. Modellen forutsetter at lufta alltid har hatt like mye karbon-14, og det har den ikke. Ved å måle på årringer i gamle trær, der alderen kan *telles*, har man laget en tabell som retter opp feilen. Et svar er aldri bedre enn forutsetningene det bygger på. Ta med deg den setningen videre i boka.`,
      { f: cas([["Løs(5e^(0.2x) - 3 = 17)", D`$\{x=5\ln(4)\}$`], ["NLøs(5e^(0.2x) - 3 = 17)", D`$\{x=6,93\}$`], ["NLøs(e^x = x + 2)", D`$\{x=-1,84,\ x=1,15\}$`]]), t: "Digital kontroll. Løs gir eksakt svar, NLøs gir desimaltall. Skrivemåten kan variere litt." }
    ], oppg: [
      { grad: 2, sp: D`En kopp te har temperaturen $T(t)=20+70e^{-0,05t}$ grader etter $t$ minutter. Når er den 60 grader?`, svar: D`$e^{-0,05t}=\frac{40}{70}=\frac{4}{7}$ gir $t=\frac{\ln\left(\frac{4}{7}\right)}{-0,05}\approx 11,2$ minutter.` },
      { grad: 3, sp: D`Løs likningen $3^{x+1}=4^x$. Gi svaret eksakt og med to desimaler.`, svar: D`$(x+1)\ln(3)=x\ln(4)$. $x(\ln(4)-\ln(3))=\ln(3)$. $x=\frac{\ln(3)}{\ln\left(\frac{4}{3}\right)}\approx 3,82$.` },
      { grad: 4, sp: D`Økonomer bruker en huskeregel: Vokser noe med $p$ % i året, er fordoblingstida omtrent $\frac{70}{p}$ år. Finn den eksakte formelen, og undersøk hvor god huskeregelen er for $p=2$, $p=5$ og $p=12$.`, svar: D`$\left(1+\frac{p}{100}\right)^t=2$ gir $t=\frac{\ln(2)}{\ln\left(1+\frac{p}{100}\right)}$. Eksakt: 35,0, 14,2 og 6,1 år. Huskeregelen: 35, 14 og 5,8 år. Den er god for små $p$, fordi $\ln(1+h)\approx h$ når $h$ er liten, og $\ln(2)\approx 0,69$.` },
      { grad: 5, sp: D`For hvilke verdier av $k$ har likningen $e^{2x}-ke^x+4=0$ to løsninger, én løsning og ingen løsning?`, svar: D`$u^2-ku+4=0$ med $u>0$. Diskriminanten er $k^2-16$. Produktet av røttene er 4, så de har samme fortegn, og summen er $k$. To løsninger når $k>4$, én når $k=4$ (da er $u=2$ og $x=\ln(2)$), ingen når $k<4$. For $k\leq -4$ finnes det verdier for $u$, men de er negative.` }
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Når x står inni logaritmen", ferd: ["m12-logaritmelikninger"], antall: [1, 2, 1, 2, 2], inn: [
      D`$\ln(x)=2$ spør ikke etter en eksponent. Den *gir* deg eksponenten og spør etter tallet. Svaret står rett i definisjonen: $x=e^2\approx 7,39$. Å opphøye $e$ i begge sider og å ta $\ln$ på begge sider er motsatte operasjoner, slik kvadrering og kvadratrot er det. Med $\lg$ bruker vi 10 i stedet for $e$: $\lg(x)=2$ gir $x=10^2=100$. Se derfor alltid etter hvilken logaritme som står i oppgaven, før du opphøyer. Å blande de to er en av de vanligste slurvefeilene, og svaret blir helt galt.

      Står det flere logaritmer, samler vi dem først til én med reglene. Men her ligger det en felle, for logaritmer er bare definert for positive tall. Noen av svarene vi regner ut, kan være ulovlige.`,
      { regel: D`1. Finn hvilke $x$ som er lov: Alt inni en logaritme må være positivt.
        2. Samle til én logaritme på hver side, eller til $\ln(\ldots)=$ et tall.
        3. Opphøy $e$ i begge sider, og løs.
        4. Forkast svar som ikke er lov.`, navn: "Framgangsmåte" },
      { eks: D`Løs likningen $\ln(x)+\ln(x-2)=\ln(8)$.`, navn: "Et svar må bort", los: [
        D`$x>0$ og $x-2>0$ gir $x>2$.`,
        D`Slå sammen: $\ln(x(x-2))=\ln(8)$, så $x^2-2x=8$.`,
        D`$x^2-2x-8=(x-4)(x+2)=0$ gir $x=4$ eller $x=-2$.`,
        D`Bare $x=4$ er lov. Kontroll: $\ln(4)+\ln(2)=\ln(8)$.`] },
      { f: graf({ x: [-4, 6], y: [-3, 4], h: 270, f: [{ f: x => x < 0 ? Math.log(x * x - 2 * x) : NaN, fra: -4, til: -.03, farge: "oransje", stiplet: true }, { f: x => x > 2 ? Math.log(x * x - 2 * x) : NaN, fra: 2.02, til: 6, farge: "bla" }, { f: x => Math.log(8), farge: "gronn" }], punkt: [{ x: 4, y: Math.log(8), farge: "bla" }, { x: -2, y: Math.log(8), hul: true, farge: "oransje" }], asymptote: [{ x: 2, farge: "graa" }] }, M => tx(M.X(4.3), M.Y(-1.6), "ln x + ln(x − 2)", { s: 15, f: "bla", a: "middle" }) + tx(M.X(-2.35), M.Y(.35), "bare ln(x² − 2x)", { s: 15, f: "oransje", a: "middle" })), t: D`$\ln(x)+\ln(x-2)$ er bare den blå kurven. $\ln(x^2-2x)$ har begge. Linja er $y=\ln(8)$.` },
      D`Figuren viser hvor det falske svaret kommer fra. Regelen $\ln(a)+\ln(b)=\ln(ab)$ gjelder bare når $a$ og $b$ er positive. Men $x(x-2)$ er positiv også når *begge* faktorene er negative. Idet vi slår sammen, får likningen en ekstra gren og en ekstra løsning. Det er ingen regnefeil at $-2$ dukker opp. Det er en påminnelse om at den nye likningen er litt rausere enn den gamle. Derfor er ikke kontrollen til slutt noe du gjør for å være på den sikre siden. Den er en del av løsningen.`,
      { eks: D`Løs likningen $(\ln(x))^2-\ln(x)-2=0$.`, navn: "Hele logaritmen er ukjent", los: [
        D`$x>0$. Sett $u=\ln(x)$: $u^2-u-2=0$, som gir $(u-2)(u+1)=0$.`,
        D`$\ln(x)=2$ gir $x=e^2$. $\ln(x)=-1$ gir $x=e^{-1}=\frac{1}{e}$.`,
        D`Begge er positive, og begge er løsninger. Her er det altså lov at $u$ er negativ: En *logaritme* kan være negativ, men ikke tallet inni.`] },
      { feil: D`$\ln(x^2)=4$ gir $2\ln(x)=4$, så $\ln(x)=2$ og $x=e^2$.`, rett: D`Regelen $\ln(x^2)=2\ln(x)$ krever $x>0$, men $\ln(x^2)$ er definert også for negative $x$. En løsning har forsvunnet. Riktig: $x^2=e^4$, så $x=\pm e^2$. Når du bruker en regel, må du også ta med forutsetningen.` },
      D`### Logaritmen som drar en rakett
      En rakett kommer fram ved å slynge ut gass bakover. I 1903 publiserte Konstantin Tsiolkovskij formelen

      $$\Delta v=u\cdot\ln\left(\frac{m_0}{m_1}\right)$$

      Her er $\Delta v$ fartsøkningen, $u$ farten gassen har ut av raketten, $m_0$ massen ved start og $m_1$ massen når drivstoffet er brukt opp. For å komme i bane rundt jorda trengs omtrent 9,4 km/s når vi regner med luftmotstand og tyngde. En vanlig rakettmotor gir $u\approx 3,3$ km/s. Da må

      $$\ln\left(\frac{m_0}{m_1}\right)=\frac{9,4}{3,3}\approx 2,85$$

      Vi opphøyer $e$ i begge sider og får $\frac{m_0}{m_1}\approx e^{2,85}\approx 17$.

      Ved start må raketten altså veie 17 ganger så mye som når den er framme. Omtrent 94 % av massen er drivstoff. Logaritmen er grunnen til at raketter er så store: Vil du doble farten, holder det ikke å doble drivstoffet. Du må *kvadrere* masseforholdet. Derfor bygges raketter i trinn, som kastes når de er tomme.`
    ], oppg: [
      { grad: 3, sp: D`Løs likningen $\lg(x+3)+\lg(x)=1$.`, svar: D`$x>0$. $x(x+3)=10$ gir $x^2+3x-10=0$, så $x=2$ eller $x=-5$. Bare $x=2$ er lov.` },
      { grad: 4, sp: D`Finn feilen: «$\ln(x-1)-\ln(x+5)=0$. $\ln\left(\frac{x-1}{x+5}\right)=0$. $\frac{x-1}{x+5}=0$. $x=1$.»`, svar: D`$\ln(a)=0$ gir $a=1$, ikke $a=0$. Riktig: $\frac{x-1}{x+5}=1$ gir $x-1=x+5$, som aldri stemmer. Likningen har ingen løsning. ($x=1$ er heller ikke lov, for $\ln(0)$ finnes ikke.)` },
      { grad: 2, sp: abc(D`Løs likningene:`, D`$2\ln(x)=6$`, D`$\ln(2x-1)=3$. Gi svaret eksakt og med to desimaler.`), svar: svar(D`$x=e^3$`, D`$x=\frac{e^3+1}{2}\approx 10,54$`) },
      { grad: 4, sp: D`En ny rakettmotor har $u=4,5$ km/s. Hvor stor del av startmassen må være drivstoff for å nå 9,4 km/s? Bruk formelen i teksten.`, svar: D`$\frac{m_0}{m_1}=e^{\frac{9,4}{4,5}}\approx 8,1$. $1-\frac{1}{8,1}\approx 0,88$, altså 88 %.` },
      { grad: 5, sp: D`For hvilke verdier av $c$ har likningen $\ln(x)+\ln(6-x)=\ln(c)$ nøyaktig to løsninger? Tolk svaret geometrisk med et rektangel der to nabosider til sammen er 6.`, svar: D`$0<x<6$ og $c>0$. $x^2-6x+c=0$ har diskriminant $36-4c$. To løsninger når $0<c<9$, og begge ligger mellom 0 og 6. $c$ er arealet av et rektangel med sidene $x$ og $6-x$. Det største arealet er 9, for kvadratet.` }
    ] },
/* ---------------------------------------------------------------- 4E */
  { navn: "Skalaer som teller nuller", ferd: ["m12-logaritmer-bruk"], antall: [2, 1, 2, 1, 1], inn: [
      { f: F.svg(520, 150, (() => { const X = e => 40 + (e + 12) * 32; let s = F.linje(10, 82, 512, 82, { b: 2, pil: true }); for (let e = -12; e <= 2; e += 2) s += F.linje(X(e), 75, X(e), 89, { b: 1.8 }) + F.tx(X(e), 108, "10", { s: 14.5, a: "end" }) + F.tx(X(e) + 1, 100, String(e).replace("-", "−"), { s: 11, a: "start" }) + F.tx(X(e), 130, 120 + 10 * e + " dB", { s: 13.5, f: "bla", v: 600 }); [[-12, "så vidt hørbart", 1, "start", -30], [-10, "hvisking", 0], [-6, "samtale", 0], [-4, "trafikk", 1], [-1.5, "konsert", 0], [1, "smerte", 1]].forEach(([e, t, l, an, dx]) => { s += `<circle cx="${X(e)}" cy="82" r="5.5" fill="${FARGE.rod}" stroke="${FARGE.ink}" stroke-width="1.5"/>` + F.linje(X(e), 75, X(e), l ? 34 : 54, { b: 1.2, f: "rod" }) + F.tx(X(e) + (dx || 0), l ? 27 : 47, t, { s: 15.5, f: "rod", a: an || "middle" }); }); return s; })(), { alt: "Lydintensitet på logaritmisk skala fra 10 opphøyd i minus 12 til 100 watt per kvadratmeter", maks: 640 }), t: D`Lydintensitet i W/m² og lydstyrke i desibel (omtrentlige verdier). Hvert steg på skalaen er 100 ganger så mye.` },
      D`Øret er et forbløffende instrument. Den sterkeste lyden vi tåler, har over en million million ganger så stor intensitet som den svakeste vi hører. Tegner du det på en vanlig akse der den sterkeste lyden er 1 meter unna null, havner både hvisking, samtale og trafikk innenfor bredden av et hårstrå. På en **logaritmisk skala** får alt plass, for der betyr hvert steg «så mange *ganger* så mye» i stedet for «så mye *mer*».`,
      { regel: D`- **Lydstyrke:** $L=120+10\lg(I)$, der $I$ er intensiteten i W/m². 10 dB mer er 10 ganger så stor intensitet.
        - **pH:** $\text{pH}=-\lg(c)$, der $c$ er konsentrasjonen av H⁺ i mol/L. Én lavere pH er 10 ganger så surt.
        - **Jordskjelv:** Én høyere styrke er 10 ganger så store utslag på seismografen, og omtrent 32 ganger så mye energi.`, navn: "Tre logaritmiske skalaer" },
      D`Hvor kommer tallet 120 fra? Egentlig måler desibel hvor mange ganger så sterk lyden er som den svakeste vi hører, $I_0=10^{-12}$ W/m². Definisjonen er $L=10\lg\left(\frac{I}{I_0}\right)$. Med brøkregelen for logaritmer blir det $10\lg(I)-10\lg(10^{-12})=10\lg(I)+120$. Du trenger altså ikke pugge begge formlene. Logaritmereglene gjør den ene om til den andre, og 0 dB betyr ikke stillhet. Det betyr «like sterk som den svakeste lyden vi hører».`,
      { eks: D`En elgitar gir 80 dB. Hvor mye gir to like sterke gitarer? Og hvor mange må til for å gi 95 dB?`, navn: "80 + 80 er ikke 160", los: [
        D`Med to gitarer dobles intensiteten: $L_2=120+10\lg(2I)=120+10\lg(I)+10\lg(2)$.`,
        D`$10\lg(2)\approx 3$, så $L_2\approx 83$ dB. En dobling gir alltid 3 dB mer, uansett hvor høyt det var fra før.`,
        D`$n$ gitarer gir $80+10\lg(n)=95$, altså $\lg(n)=1,5$ og $n=10^{1,5}\approx 32$.`] },
      { eks: D`Oslofjordskjelvet i 1904 hadde styrken 5,4. Skjelvet utenfor Japan i 2011 hadde styrken 9,1. Sammenlign utslagene og energien.`, navn: "Fra Oslo til Tohoku", los: [
        D`Forskjellen er $9,1-5,4=3,7$ steg.`,
        D`Utslagene på seismografen var $10^{3,7}\approx 5000$ ganger så store.`,
        D`Det gjelder målinger like langt unna, og for så store skjelv er regelen om utslag en forenkling.`,
        D`Energien øker med faktoren $10^{1,5}\approx 32$ per steg. $10^{1,5\cdot 3,7}=10^{5,55}\approx 350\,000$ ganger så mye energi.`] },
      { feil: D`Vi blander like mye av en løsning med pH 3 og en med pH 5. Blandingen får pH 4, for det er midt imellom.`, rett: D`Det er konsentrasjonene som blandes, ikke logaritmene. $\frac{10^{-3}+10^{-5}}{2}=5,05\cdot 10^{-4}$ mol/L, og $-\lg(5,05\cdot 10^{-4})\approx 3,3$. Den sureste løsningen bestemmer nesten alt. (Vi regner med at stoffene ikke reagerer med hverandre.) Tallene på en logaritmisk skala kan ikke uten videre legges sammen eller tas gjennomsnitt av.` },
      D`### Logaritmen retter ut kurver
      Logaritmer har også en annen nytte: De avslører eksponentiell vekst. Er $y=C\cdot a^x$, gir reglene

      $$\ln(y)=\ln(C)+x\cdot\ln(a)$$

      Det er en rett linje med stigningstall $\ln(a)$. Tegner vi $\ln(y)$ i stedet for $y$, og punktene ligger på en rett linje, har vi eksponentiell vekst. Her er tilbaketrekningen av Nigardsbreen hvert tiende år fra 1910 til 1950, først vanlig, så med logaritme.`,
      { rad: [
        { f: graf({ x: [0, 60], y: [0, 1200], steg: 10, stegY: 200, b: 270, h: 260, xnavn: "t", ynavn: "R", f: [], punkt: [[10, 98], [20, 272], [30, 289], [40, 509], [50, 1092]].map(([x, y]) => ({ x, y, farge: "bla" })) }), t: D`$R$ mot $t$: krum` },
        { f: graf({ x: [0, 60], y: [0, 8], steg: 10, stegY: 1, b: 270, h: 260, xnavn: "t", ynavn: "ln R", f: [{ f: x => 4.1826 + .05448 * x, fra: 5, til: 57, farge: "graa", stiplet: true }], punkt: [[10, 98], [20, 272], [30, 289], [40, 509], [50, 1092]].map(([x, y]) => ({ x, y: Math.log(y), farge: "oransje" })) }), t: D`$\ln(R)$ mot $t$: omtrent rett` }], t: D`$t$ er år etter 1900. Punktene til høyre ligger nær linja $\ln(R)=4,18+0,0545t$.` },
      D`Linja gir $R\approx e^{4,18}\cdot e^{0,0545t}\approx 65,5\cdot 1,056^t$, altså en vekst på mellom 5 og 6 % i året. Ingen av punktene ligger helt på linja, og 1930 ligger godt under. Hvor langt fram kan man stole på den? Svaret kommer i kapittel 7, og det blir ikke pent.`
    ], oppg: [
      { grad: 2, sp: D`Appelsinjuice har pH 3,5. Finn konsentrasjonen av H⁺.`, svar: D`$c=10^{-3,5}\approx 3,2\cdot 10^{-4}$ mol/L` },
      { grad: 3, sp: D`Et øreklokkepar demper lyden med 25 dB. Hvor stor del av intensiteten slipper gjennom?`, svar: D`$10^{-2,5}\approx 0,0032$, altså omtrent 0,3 %.` },
      { grad: 4, sp: D`Regn deg fram til tallet i teksten: Tegnes lydintensitet på en vanlig akse der 10 W/m² er 1 meter fra null, hvor langt fra null er trafikk på 80 dB?`, svar: D`80 dB er $I=10^{-4}$ W/m². $\frac{10^{-4}}{10}=10^{-5}$ m, altså 0,01 mm. Et hårstrå er 0,05 til 0,1 mm.` },
      { grad: 5, sp: D`Er $y=C\cdot x^r$ (en potensfunksjon), får vi ikke en rett linje når vi tegner $\ln(y)$ mot $x$. Hva må vi tegne i stedet? Vis det, og forklar hvordan du kan avgjøre om et datasett følger en eksponentialfunksjon eller en potensfunksjon.`, svar: D`$\ln(y)=\ln(C)+r\ln(x)$. Tegn $\ln(y)$ mot $\ln(x)$, så får vi en rett linje med stigningstall $r$. Tegn begge deler: Blir $\ln(y)$ mot $x$ rett, er det eksponentiell vekst. Blir $\ln(y)$ mot $\ln(x)$ rett, er det en potensfunksjon.` }
    ] },
/* ---------------------------------------------------------------- 4F */
  { navn: "Test deg selv", km: "KM3098 KM3109", inn: [
      D`Oppgavene i dette kapitlet ser ofte vanskeligere ut enn de er. Nesten alltid er første steg å skrive om, slik at alt får samme form: samme grunntall, bare potenser, eller én logaritme på hver side. Tabellen viser hva du kan se etter.`,
      { tab: [["Du ser", "Prøv dette først"], [D`$\sqrt[n]{\ldots}$ eller $x$ i nevneren`, D`Skriv om til $x^r$`], [D`$x$ i en eksponent`, D`Potensen alene, så $\ln$ på begge sider`], [D`$e^{2x}$ og $e^x$`, D`$u=e^x$, og husk $u>0$`], [D`Flere logaritmer`, D`Hvilke $x$ er lov? Samle til én`], [D`$(\ln(x))^2$`, D`$u=\ln(x)$, som kan være negativ`], [D`$x^r=a$`, D`Opphøy i $\frac{1}{r}$`]], t: "Første steg" },
      { eks: D`Mengden av et legemiddel i kroppen er $m(t)=m_0\cdot e^{-kt}$. Etter 6 timer er det igjen 30 % av dosen. Finn $k$ og halveringstida. Når er det igjen 5 %?`, navn: "Ett tall gir alt", los: [
        D`$m(6)=0,3m_0$ gir $e^{-6k}=0,3$, og $m_0$ forsvinner. Vi trenger ikke vite dosen.`,
        D`$-6k=\ln(0,3)$, så $k=-\frac{\ln(0,3)}{6}\approx 0,2007$.`,
        D`Halveringstida: $e^{-kt}=\frac{1}{2}$ gir $t=\frac{\ln(2)}{k}\approx 3,45$ timer.`,
        D`5 %: $t=\frac{-\ln(0,05)}{k}\approx 14,9$ timer.`,
        D`Rimelig? 14,9 timer er 4,3 halveringstider, og $\left(\frac{1}{2}\right)^{4,3}\approx 0,05$. Det stemmer.`] },
      { f: graf({ x: [0, 18], y: [0, 100], steg: 2, stegY: 10, h: 250, xnavn: "timer", ynavn: "prosent av dosen", f: [{ f: t => 100 * Math.exp(-.20066 * t), fra: 0, til: 18, farge: "bla" }], punkt: [{ x: 3.454, y: 50, farge: "gronn", navn: "halvparten", dx: 48, dy: -6 }, { x: 6, y: 30, farge: "rod", navn: "målt: 30 %", dx: 48, dy: -6 }, { x: 14.93, y: 5, farge: "gronn", navn: "5 %", dx: 4, dy: -14 }] }), t: "Én måling er nok når modellen er gitt." },
      D`### Vis at du kan bevisene
      Læreplanen ber deg utforske og forstå reglene, ikke bare bruke dem. En vanlig oppgave er å bevise en av logaritmereglene. Tren til du kan skrive alle tre uten å se: Start med $a=e^{\ln(a)}$, bruk en potensregel, og avslutt med at like potenser av $e$ må ha like eksponenter. Husk å skrive at $a$ og $b$ er positive.

      Kan du også svare på disse med egne ord? Hvorfor må $9^{\frac{1}{2}}$ være 3 og ikke $4,5$? Hva er det spesielle med stigningstallet til $e^x$? Hvorfor finnes ikke $\ln(-2)$? Hvorfor er $\ln(0,3)$ negativ, og hvorfor er det ikke et problem i eksemplet over?

      ### Tre feil som koster poeng
      Den første er å bruke en regel som ikke finnes: $\ln(a+b)$, $(\ln(a))^2$ og $\frac{\ln(a)}{\ln(b)}$ kan ikke forenkles med logaritmereglene. Er du i tvil, tester du med tall. Den andre er å glemme hvilke $x$ som er lov. Skriv kravet *først*, før du begynner å regne, så slipper du å huske det til slutt. Den tredje er å gange sammen tallene i $5\cdot e^{0,2x}$ eller $1000\cdot 2^x$. Eksponenten hører bare til grunntallet, og $1000\cdot 2^x$ er ikke $2000^x$.

      Legg også merke til hva spørsmålet er. «Når er det igjen halvparten?» skal ha et tidspunkt som svar, og «hvor mye er det igjen?» skal ha en mengde. Sett svaret ditt inn i setningen fra oppgaven, og les den høyt. Høres den rar ut, har du kanskje løst en annen likning enn den du ble spurt om. Se til slutt på størrelsen: Gir en kopp te 11 minutter, er det rimelig. Gir den 11 000 minutter eller et negativt tall, har du gjort en feil med fortegnet eller med potensen.

      ### Eksakt eller avrundet?
      Uten hjelpemidler er $5\ln(4)$ et ferdig svar. Prøv ikke å regne det ut. Med hjelpemidler oppgir du gjerne begge, eksakt og med passe mange desimaler. Rund aldri av underveis. Bruker du $k\approx 0,2$ i eksemplet over i stedet for hele tallet, blir det siste svaret 15,0 i stedet for 14,9. I en eksponent kan en liten avrunding gi en stor feil. La derfor mellomresultatene stå i kalkulatoren, og skriv svaret som en formel så lenge du kan.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $16^{\frac{3}{4}}$ og $\ln(\sqrt{e})$.`, svar: D`8 og $\frac{1}{2}$` },
      { grad: 1, sp: UTEN + D`Løs likningene: a) $e^x=5$ b) $\ln(x)=3$ c) $x^{\frac{1}{3}}=2$`, svar: svar(D`$x=\ln(5)$`, D`$x=e^3$`, D`$x=8$`) },
      { grad: 2, sp: UTEN + D`Skriv så enkelt som mulig: $\frac{(2x^{\frac{1}{2}})^4}{8x^{-1}}$, $x>0$.`, svar: D`$\frac{16x^2}{8x^{-1}}=2x^3$` },
      { grad: 2, sp: MED + D`En by har 48 000 innbyggere og vokser med 1,8 % i året. Når passerer den 60 000?`, svar: D`$1,018^t=1,25$ gir $t=\frac{\ln(1,25)}{\ln(1,018)}\approx 12,5$. I løpet av det 13. året.` },
      { grad: 3, sp: UTEN + D`Løs likningen $\ln(x+6)-\ln(x)=\ln(x)$.`, svar: D`$x>0$. $\ln(x+6)=2\ln(x)=\ln(x^2)$ gir $x^2-x-6=0$, så $x=3$ eller $x=-2$. Bare $x=3$ er lov.` },
      { grad: 3, sp: UTEN + D`Løs likningen $e^x+3e^{-x}=4$. Tips: Gang med $e^x$.`, svar: D`$e^{2x}-4e^x+3=0$ gir $e^x=1$ eller $e^x=3$. $x=0$ eller $x=\ln(3)$.` },
      { grad: 4, sp: UTEN + D`Bevis at $\ln\left(\frac{1}{a}\right)=-\ln(a)$ for $a>0$ på to måter: med en logaritmeregel og direkte fra definisjonen.`, svar: D`Regel: $\ln(a^{-1})=-1\cdot\ln(a)$. Definisjonen: La $x=\ln(a)$, så $a=e^x$. Da er $\frac{1}{a}=e^{-x}$, og derfor er $\ln\left(\frac{1}{a}\right)=-x=-\ln(a)$.` },
      { grad: 4, sp: MED + D`Lyset i en innsjø avtar med dybden etter modellen $I(d)=I_0\cdot e^{-kd}$, der $d$ er meter. På 4 meters dyp er det igjen 40 %. Alger trenger omtrent 1 % av lyset i overflaten. Hvor dypt kan de vokse? Brevann er grumsete av steinmel. Hva skjer med $k$ da?`, svar: D`$k=-\frac{\ln(0,4)}{4}\approx 0,229$. $e^{-kd}=0,01$ gir $d=\frac{-\ln(0,01)}{k}\approx 20,1$ meter. I grumsete vann er $k$ større, og lyset når kortere ned.` },
      { grad: 5, sp: UTEN + D`Vis at $a^{\ln(b)}=b^{\ln(a)}$ for alle positive $a$ og $b$.`, svar: D`$a^{\ln(b)}=e^{\ln(a)\cdot\ln(b)}$ og $b^{\ln(a)}=e^{\ln(b)\cdot\ln(a)}$. Eksponentene er like.` },
      { grad: 5, sp: UTEN + D`Lag en likning med $\ln$ der utregningen gir to svar, men der akkurat ett må forkastes. Forklar hvordan du konstruerte den.`, svar: D`For eksempel: Velg svarene 5 og $-1$: $x^2-4x-5=0$, altså $x(x-4)=5$. Del det opp i to logaritmer: $\ln(x)+\ln(x-4)=\ln(5)$. Her må $x>4$, så $-1$ faller bort.` }
    ] }
  ],
  sam: [
    D`$a^{\frac{m}{n}}=(\sqrt[n]{a})^m$ og $a^{-r}=\frac{1}{a^r}$ for $a>0$. Alle potensreglene gjelder.`,
    D`$e=\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n\approx 2,718$. Tangenten til $e^x$ i $(0, 1)$ har stigningstall 1.`,
    D`$\ln(a)$ er eksponenten vi må gi $e$ for å få $a$: $e^{\ln(a)}=a$ og $\ln(e^x)=x$.`,
    D`Logaritmereglene er potensreglene lest baklengs. $\ln(a+b)$ har ingen regel.`,
    D`Eksponentiallikninger: potensen alene, så $\ln$ på begge sider.`,
    D`Logaritmelikninger: finn lovlige $x$ først, samle, opphøy, og forkast.`,
    D`Et steg på en logaritmisk skala betyr «så mange ganger så mye».`
  ],
  samf: F.svg(500, 236, `<rect x="6" y="6" width="206" height="224" rx="12" fill="${FARGE.bla}" fill-opacity=".1" stroke="${FARGE.bla}" stroke-width="2.4"/><rect x="288" y="6" width="206" height="224" rx="12" fill="${FARGE.oransje}" fill-opacity=".12" stroke="${FARGE.oransje}" stroke-width="2.4"/>` + F.tx(109, 34, "tallene", { s: 18, f: "bla" }) + F.tx(391, 34, "logaritmene", { s: 18, f: "oransje" }) + [["a · b", "ln(a) + ln(b)"], ["a : b", "ln(a) − ln(b)"], ["aʳ", "r · ln(a)"], ["1", "0"], ["e", "1"]].map(([u, v], i) => F.tx(109, 72 + i * 35, u, { s: 19 }) + F.tx(391, 72 + i * 35, v, { s: 19 })).join("") + F.linje(218, 94, 280, 94, { pil: true, b: 3, f: "rod" }) + F.tx(249, 84, "ln", { s: 18, f: "rod" }) + F.linje(280, 164, 218, 164, { pil: true, b: 3, f: "rod" }) + F.tx(249, 154, "eˣ", { s: 18, f: "rod" }), { alt: "Gange blir pluss, dele blir minus og potens blir gange når vi går fra tall til logaritmer", maks: 520 })
}
]];
}
