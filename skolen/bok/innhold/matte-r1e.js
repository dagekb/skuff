/* Lærebok: Matematikk R1, kapittel 5 (derivasjonsregler). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
// maskiner etter hverandre: [navn, fart] i hver boks, størrelser mellom dem
const maskiner = (st, bokser, { b = 520 } = {}) => { const n = bokser.length, w = 132, g = (b - n * w) / (n + 1); let s = ""; bokser.forEach(([t, fart, farge], i) => { const x = g + i * (w + g); s += `<rect x="${n1(x)}" y="44" width="${w}" height="54" rx="8" fill="${FARGE[farge]}" fill-opacity=".16" stroke="${FARGE[farge]}" stroke-width="2.4"/>` + F.tx(x + w / 2, 78, t, { s: 19 }) + F.tx(x + w / 2, 30, fart, { s: 16, f: farge }); });
  for (let i = 0; i <= n; i++) { const x = i * (w + g); s += F.linje(x + 8, 71, x + g - 6, 71, { b: 3, pil: true }) + F.tx(x + g / 2, 122, st[i], { s: 18 }); } return F.svg(b, 134, s, { alt: "Maskiner etter hverandre: " + st.join(", "), maks: 600 }); };
// rektangel med sidene u og v som begge vokser litt
const rektangel = ({ u = "u", v = "v", du = "Δu", dv = "Δv", a, c, d, e, w = 210, h = 120, dw = 46, dh = 36 }) => F.svg(w + dw + 90, h + dh + 50, [[0, 0, w, h, "bla", a], [w, 0, dw, h, "oransje", c], [0, h, w, dh, "gronn", d], [w, h, dw, dh, "rod", e]].map(([x, y, ww, hh, f, t]) => `<rect x="${56 + x}" y="${34 + y}" width="${ww}" height="${hh}" fill="${FARGE[f]}" fill-opacity=".2" stroke="${FARGE.ink}" stroke-width="1.8"/>` + F.tx(56 + x + ww / 2, 40 + y + hh / 2, t, { s: 17, f: f === "bla" ? "bla" : f })).join("") + F.tx(56 + w / 2, 24, u, { s: 19 }) + F.tx(56 + w + dw / 2, 24, du, { s: 17 }) + F.tx(42, 40 + h / 2, v, { s: 19, a: "end" }) + F.tx(48, 40 + h + dh / 2, dv, { s: 17, a: "end" }), { alt: "Rektangel der begge sidene vokser litt", maks: 460 });
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 5 */
{ navn: "Derivasjonsregler", laer: [
    "Derivere potenser, røtter, eksponentialfunksjoner og logaritmer",
    "Bruke kjerneregelen, produktregelen og kvotientregelen, også sammen",
    "Bevise reglene fra definisjonen av den deriverte",
    "Velge riktig regel, forenkle først når det lønner seg, og kontrollere svaret"],
  inn: [
    D`Ingen snekker lager en ny hammer hver gang det skal slås inn en spiker. Hittil har du derivert med definisjonen, og det virker alltid, men det tar tid. I dette kapitlet lager vi verktøykassa. Vi bruker definisjonen *én* gang på hver type funksjon, og etterpå har vi en regel som kan brukes for alltid.

    Du kommer til å bruke reglene hver eneste time resten av året. Derfor må de sitte. Men i R1 skal du også kunne svare på hvorfor de er sanne, og på eksamen kan du bli bedt om å bevise en av dem. Les bevisene med blyant i hånda. De er korte, og de fleste har samme oppskrift: Skriv opp brøken fra definisjonen, form den om, og la $h$ gå mot null.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Potensregelen", ferd: ["m12-potensregelen"], antall: [1, 1, 2, 1, 2], inn: [
      { f: rektangel({ u: "x", v: "x", du: "h", dv: "h", a: "x²", c: "xh", d: "xh", e: "h²", w: 150, h: 150, dw: 34, dh: 34 }), t: D`Et kvadrat med side $x$ som vokser med $h$ på begge sidene` },
      D`Når siden i et kvadrat øker fra $x$ til $x+h$, kommer det til to striper på $xh$ og en liten rute på $h^2$. Arealet endrer seg med $2xh+h^2$. Deler vi på $h$, får vi $2x+h$, og når $h$ går mot null, blir det $2x$. Den lille ruta forsvinner i grensen, for den er liten i *begge* retninger. Gjør du det samme med en kube, kommer det til tre plater på $x^2h$, og den deriverte av $x^3$ blir $3x^2$. Mønsteret kan vi bevise for alle positive hele eksponenter på én gang.`,
      { regel: D`$$(x^r)'=r\cdot x^{r-1}$$

        gjelder for alle reelle tall $r$. Er $r$ ikke et helt tall, må $x>0$. Er $r$ negativ, må $x\neq 0$. Dessuten er

        - $(k\cdot f(x))'=k\cdot f'(x)$
        - $(f(x)+g(x))'=f'(x)+g'(x)$
        - $(k)'=0$ for en konstant $k$`, navn: "Potensregelen, konstanter og summer" },
      D`### Bevis når eksponenten er et positivt helt tall
      La $f(x)=x^n$. Vi bruker definisjonen på formen $f'(a)=\lim_{x\to a}\frac{x^n-a^n}{x-a}$. Telleren kan faktoriseres:

      $$x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\ldots+a^{n-1})$$

      Kontroller det ved å gange ut: Ganger du den lange parentesen med $x$ og så med $-a$, faller alle leddene bort parvis, unntatt det første og det siste. Nå kan $x-a$ forkortes. Igjen står en sum av $n$ ledd, og når $x$ går mot $a$, går *hvert* ledd mot $a^{n-1}$. Summen går mot $n\cdot a^{n-1}$, og det er påstanden.

      At vi kan derivere ledd for ledd og sette konstanter utenfor, følger av regnereglene for grenseverdier fra kapittel 1. Brøken for $f+g$ er nemlig summen av brøken for $f$ og brøken for $g$, og grensen av en sum er summen av grensene.

      For $r=\frac{1}{2}$ og $r=-1$ har vi alt vist regelen: $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$ og $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$ i kapittel 3. For andre eksponenter bruker vi den nå, og beviser den i 5C, når vi har fått tak i $e^x$.`,
      { eks: D`Deriver $f(x)=4x^3-2\sqrt{x}+\frac{3}{x^2}$.`, navn: "Skriv om, og deriver", los: [
        D`Alt må være potenser: $f(x)=4x^3-2x^{\frac{1}{2}}+3x^{-2}$.`,
        D`Ledd for ledd: $f'(x)=4\cdot 3x^2-2\cdot\frac{1}{2}x^{-\frac{1}{2}}+3\cdot(-2)x^{-3}$`,
        D`Rydd opp: $f'(x)=12x^2-\frac{1}{\sqrt{x}}-\frac{6}{x^3}$. Eksponenten $-2$ minus 1 er $-3$. Den blir *lavere*.`] },
      { eks: D`Hvor på grafen til $f(x)=x^3-3x^2+1$ er tangenten parallell med linja $y=9x$?`, navn: "Baklengs", los: [
        D`Parallelle linjer har samme stigningstall. Vi løser $f'(x)=9$.`,
        D`$3x^2-6x=9$ gir $x^2-2x-3=0$, altså $(x-3)(x+1)=0$. $x=3$ eller $x=-1$.`,
        D`$f(3)=27-27+1=1$ og $f(-1)=-1-3+1=-3$. Punktene er $(3, 1)$ og $(-1, -3)$. Spørsmålet gjaldt punkter, så $y$-verdiene må med.`] },
      { f: graf({ x: [-3, 5], y: [-6, 6], h: 300, f: [{ f: x => x ** 3 - 3 * x * x + 1, navn: "f", navnX: 1.4, ved: 1, farge: "bla" }, { f: x => 1 + 9 * (x - 3), farge: "rod" }, { f: x => -3 + 9 * (x + 1), farge: "rod" }], punkt: [{ x: 3, y: 1, farge: "rod" }, { x: -1, y: -3, farge: "rod" }] }, M => tx(M.X(3) + 12, M.Y(1) + 6, "(3, 1)", { s: 15, a: "start" }) + tx(M.X(-1) - 12, M.Y(-3) + 2, "(−1, −3)", { s: 15, a: "end" })), t: "To tangenter med stigningstall 9" },
      { feil: D`$\left(\frac{1}{x^3}\right)'=\frac{1}{3x^2}$. Nevneren deriveres for seg.`, rett: D`En brøk deriveres aldri ved å derivere teller og nevner hver for seg. Skriv $\frac{1}{x^3}=x^{-3}$. Den deriverte er $-3x^{-4}=-\frac{3}{x^4}$. Fortegnet er en god kontroll: $\frac{1}{x^3}$ synker for positive $x$, så den deriverte må være negativ.` },
      D`Før du deriverer, bør du alltid spørre om uttrykket kan gjøres enklere. $\frac{x^3+4x}{x}$ er $x^2+4$ (når $x\neq 0$), og $(x+2)(x-2)$ er $x^2-4$. Da holder potensregelen. Å forenkle først er ikke juks. Det er god matematikk.

      ### Å derivere to ganger
      Den deriverte er selv en funksjon, og den kan deriveres på nytt. Resultatet kalles den **andrederiverte** og skrives $f''(x)$. For $f(x)=x^3-3x^2+1$ er $f'(x)=3x^2-6x$ og $f''(x)=6x-6$. Den andrederiverte forteller hvor fort *stigningstallet* endrer seg. Det kjenner du fra fysikken: Er $s(t)$ strekningen en stein har falt, er $s'(t)$ farten, og $s''(t)$ er hvor fort farten endrer seg, altså akselerasjonen. Når noen sier at «prisene stiger fortsatt, men ikke så fort som før», sier de at den deriverte er positiv og den andrederiverte negativ. I kapittel 6 blir den andrederiverte et av de viktigste verktøyene vi har.`
    ], oppg: [
      { grad: 1, sp: abc(D`Deriver:`, D`$f(x)=x^7$`, D`$g(x)=3x^2-5x+8$`, D`$h(x)=\frac{1}{x^4}$`), svar: svar(D`$7x^6$`, D`$6x-5$`, D`$-\frac{4}{x^5}$`) },
      { grad: 2, sp: abc(D`Deriver:`, D`$f(x)=x\sqrt{x}$`, D`$g(x)=\frac{x^4-3x}{x^2}$`), svar: svar(D`$x^{\frac{3}{2}}$ gir $\frac{3}{2}\sqrt{x}$.`, D`$x^2-3x^{-1}$ gir $2x+\frac{3}{x^2}$.`) },
      { grad: 4, sp: D`Volumet av en kule er $V(r)=\frac{4}{3}\pi r^3$. Deriver, og kjenn igjen formelen du får. Forklar hvorfor det må bli slik. Tips: Tenk på et tynt lag maling.`, svar: D`$V'(r)=4\pi r^2$, overflaten av kula. Øker radien med en liten $h$, kommer det til et tynt skall med volum omtrent lik overflate ganger tykkelse, $4\pi r^2\cdot h$. Deler vi på $h$, får vi overflaten.` },
      { grad: 5, sp: D`Gang ut $(x+h)^4$ ved hjelp av $(x+h)^2\cdot(x+h)^2$, og bruk definisjonen til å vise at $(x^4)'=4x^3$. Hvilke ledd er det som overlever når $h\to 0$?`, svar: D`$x^4+4x^3h+6x^2h^2+4xh^3+h^4$. Minus $x^4$ og delt på $h$: $4x^3+6x^2h+4xh^2+h^3$. Bare leddet som hadde *én* $h$ før vi delte, overlever.` }
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "En funksjon inni en annen", ferd: ["m12-kjerneregelen"], antall: [1, 2, 1, 1, 2], inn: [
      D`En drone stiger rett opp med 3 meter i sekundet. Temperaturen synker med 0,0065 grader for hver meter. Hvor fort synker temperaturen rundt dronen? Du gjør det sikkert i hodet: Hvert sekund er 3 meter, og hver meter er 0,0065 grader, så det blir $3\cdot 0,0065=0,0195$ grader i sekundet. To vekstfarter etter hverandre skal *ganges*. Det er hele kjerneregelen.

      Slike kjeder finnes i mange funksjoner. Når du regner ut $(3x+1)^4$, gjør du først $3x+1$ og opphøyer etterpå. Det som regnes ut først, ligger innerst og kalles **kjernen**, $u=3x+1$. Funksjonen er sammensatt av to maskiner. Den første tar inn $x$ og gir ut $u$. Den andre tar inn $u$ og gir ut $y$. Setter du inn $x=1$, blir $u=4$ og $y=256$.`,
      { f: maskiner(["x", "u", "y"], [["u = 3x + 1", "3 ganger så fort", "oransje"], ["y = u⁴", "4u³ ganger så fort", "bla"]]), t: D`Øker $x$ litt, øker $u$ tre ganger så mye, og $y$ endrer seg $4u^3$ ganger så mye som $u$.` },
      { regel: D`Er $f(x)=g(u)$ der $u$ er en funksjon av $x$, og begge er deriverbare, er

        $$f'(x)=g'(u)\cdot u'(x)$$

        Den deriverte av det ytre, ganger den deriverte av kjernen. For potenser: $(u^r)'=r\cdot u^{r-1}\cdot u'$.`, navn: "Kjerneregelen" },
      { eks: D`Deriver $f(x)=(3x+1)^4$.`, navn: "Fire steg", los: [
        D`Kjernen er $u=3x+1$, og $u'=3$.`,
        D`Den ytre funksjonen er $g(u)=u^4$, og $g'(u)=4u^3$.`,
        D`Gang sammen: $f'(x)=4u^3\cdot 3=12u^3$.`,
        D`Sett kjernen tilbake: $f'(x)=12(3x+1)^3$. Svaret skal bare inneholde $x$.`] },
      { eks: D`Deriver $f(x)=\sqrt{x^2+1}$ og $g(x)=\frac{1}{(2x-5)^3}$.`, navn: "Røtter og brøker er også potenser", los: [
        D`$f(x)=(x^2+1)^{\frac{1}{2}}$ med $u=x^2+1$ og $u'=2x$.`,
        D`$f'(x)=\frac{1}{2}u^{-\frac{1}{2}}\cdot 2x=\frac{x}{\sqrt{x^2+1}}$`,
        D`$g(x)=(2x-5)^{-3}$ med $u=2x-5$ og $u'=2$.`,
        D`$g'(x)=-3u^{-4}\cdot 2=-\frac{6}{(2x-5)^4}$`] },
      { feil: D`$\left((2x+1)^5\right)'=5(2x+1)^4$`, rett: D`Kjernen må deriveres også: $5(2x+1)^4\cdot 2=10(2x+1)^4$. Glemmer du dette ofte, så test med noe du kan fra før: $(2x)^2=4x^2$ har den deriverte $8x$. Uten $u'$ får du $2\cdot 2x=4x$, som er galt. Med $u'$ får du $4x\cdot 2=8x$.` },
      D`### Bevis
      Vi vil finne grensen av $\frac{g(u(x+h))-g(u(x))}{h}$. Kall endringen i kjernen for $k=u(x+h)-u(x)$, slik at $u(x+h)=u+k$. Fordi $u$ er deriverbar, er den kontinuerlig, og derfor går $k$ mot null når $h$ gjør det. Er $k\neq 0$, kan vi gange og dele med $k$:

      $$\frac{g(u+k)-g(u)}{h}=\frac{g(u+k)-g(u)}{k}\cdot\frac{k}{h}$$

      Den første brøken går mot $g'(u)$ og den andre mot $u'(x)$. Produktet går mot $g'(u)\cdot u'(x)$, og det var det vi skulle vise.

      Men hva om $k=0$ for noen $h$ på veien? Det kan skje, for eksempel når kjernen er konstant, og da har vi delt på null. Hullet kan tettes slik vi tettet hull i kapittel 2: Når $k=0$, bestemmer vi at den første brøken skal ha verdien $g'(u)$. Da er den kontinuerlig i $k=0$, og likningen over stemmer også der, for begge sider er null. Resten av beviset er uendret.

      Kjerneregelen er også grunnen til at enheter alltid går opp. I droneeksemplet er det ytre i grader per meter og kjernen i meter per sekund. Ganger vi dem, forkortes meterne, og svaret kommer i grader per sekund. Bruk enhetene som kontroll når du setter opp en slik kjede selv.`,
      { eks: D`En ballong blåses opp med 100 cm³ luft i sekundet. Hvor fort vokser radien når den er 10 cm?`, navn: "Når alt henger sammen med tida", los: [
        D`$V=\frac{4}{3}\pi r^3$, der $r$ endrer seg med tida. $r$ er altså en kjerne.`,
        D`Deriver med hensyn på tida: $V'(t)=4\pi r^2\cdot r'(t)$.`,
        D`Sett inn det vi vet: $100=4\pi\cdot 10^2\cdot r'(t)$.`,
        D`$r'(t)=\frac{100}{400\pi}\approx 0,080$ cm per sekund. Når radien er dobbelt så stor, vokser radien fire ganger så sakte, enda lufta strømmer like fort.`] },
      { tenk: D`Med Leibniz' skrivemåte heter kjerneregelen $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$. Er det bare å forkorte $du$?`, svar: D`Det ser slik ut, og det er en god huskeregel. Men $\frac{dy}{du}$ er ikke en brøk. Det er en grenseverdi av brøker. Beviset over viser at det likevel går bra, fordi vi forkorter $k$ *før* vi tar grensen.` }
    ], oppg: [
      { grad: 2, sp: abc(D`Deriver:`, D`$f(x)=(x^2-3)^5$`, D`$g(x)=\sqrt{4x+9}$`), svar: svar(D`$10x(x^2-3)^4$`, D`$\frac{2}{\sqrt{4x+9}}$`) },
      { grad: 3, sp: D`En sirkelformet oljeflekk har radius $r(t)=2+0,5t$ meter etter $t$ timer. Finn hvor fort arealet vokser etter 6 timer, på to måter: med kjerneregelen, og ved å gange ut først.`, svar: D`$A=\pi r^2$. $A'(t)=2\pi r\cdot r'=2\pi\cdot 5\cdot 0,5=5\pi\approx 15,7$ m² per time. Ganget ut: $A(t)=\pi(4+2t+0,25t^2)$ og $A'(t)=\pi(2+0,5t)$, som gir $5\pi$ for $t=6$.` },
      { grad: 4, sp: D`En stige på 5 m står mot en vegg. Foten glir utover med 0,3 m/s. Høyden der stigen treffer veggen, er $y=\sqrt{25-x^2}$, der $x$ er avstanden fra foten til veggen. Hvor fort synker toppen når $x=3$ og når $x=4,9$? Hva skjer når $x$ nærmer seg 5, og hvorfor er modellen da urealistisk?`, svar: D`$y'(t)=\frac{-x}{\sqrt{25-x^2}}\cdot x'(t)$. For $x=3$: $-\frac{3}{4}\cdot 0,3=-0,225$ m/s. For $x=4,9$: omtrent $-1,48$ m/s. Når $x\to 5$, går farten mot uendelig. I virkeligheten mister stigen kontakten med veggen før det.` },
      { grad: 5, sp: D`Funksjonen $f(f(x))$ er sammensatt av $f$ med seg selv. La $f(x)=x^2+1$. Finn den deriverte av $f(f(x))$ med kjerneregelen, og kontroller ved å gange ut. Lag deretter en regel for den deriverte av $f(f(f(x)))$.`, svar: D`$f'(f(x))\cdot f'(x)=2(x^2+1)\cdot 2x=4x^3+4x$. Ganget ut: $(x^2+1)^2+1=x^4+2x^2+2$, som gir det samme. Tre lag: $f'(f(f(x)))\cdot f'(f(x))\cdot f'(x)$.` }
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Sin egen deriverte", ferd: ["m12-derivere-e-ln"], antall: [1, 2, 1, 2, 2], inn: [
      D`Finnes det en funksjon som er lik sin egen deriverte? Altså en størrelse som hele tida vokser *akkurat så fort som den er stor*? Er det 5 av den, vokser den med 5 per tidsenhet. Er det 1000, vokser den med 1000. I kapittel 4 fant vi et grunntall som gir stigningstall 1 i $(0, 1)$. Det viser seg at det er nok.`,
      { regel: D`- $(e^x)'=e^x$
        - $(\ln(x))'=\frac{1}{x}$ for $x>0$
        - $(a^x)'=a^x\cdot\ln(a)$ for $a>0$

        Med kjerne: $(e^u)'=e^u\cdot u'$ og $(\ln(u))'=\frac{u'}{u}$.`, navn: "Eksponential- og logaritmefunksjoner" },
      D`### Bevis for den første
      Vi bruker definisjonen og potensregelen $e^{x+h}=e^x\cdot e^h$:

      $$\frac{e^{x+h}-e^x}{h}=\frac{e^x\cdot e^h-e^x}{h}=e^x\cdot\frac{e^h-1}{h}$$

      $e^x$ inneholder ikke $h$ og står fast når $h$ går mot null. Den siste brøken går mot 1, som vi godtok i kapittel 4. Grensen er derfor $e^x\cdot 1=e^x$. Legg merke til hvor lite som skulle til: Kjenner vi stigningstallet i *ett* punkt, kjenner vi det i alle.`,
      { f: graf({ x: [-2, 3], y: [0, 8], h: 310, f: [{ f: x => Math.exp(x), navn: "eˣ", navnX: 1.95, ved: 1, farge: "bla" }, { f: x => 1 + x, fra: -1, til: 1.4, farge: "gronn" }, { f: x => Math.E * x, fra: 0, til: 2, farge: "rod" }], punkt: [{ x: 0, y: 1, farge: "gronn" }, { x: 1, y: Math.E, farge: "rod" }, { x: -1, y: 0, farge: "gronn" }], linje: [{ x1: 1, y1: 0, x2: 1, y2: Math.E, farge: "rod", stiplet: true, b: 2 }] }, M => tx(M.X(1) + 10, M.Y(1.3), "e", { s: 17, f: "rod", a: "start" }) + tx(M.X(.6), M.Y(0) - 8, "1", { s: 16, f: "rod" })), t: D`Tangenten i et punkt på $e^x$ treffer $x$-aksen nøyaktig 1 til venstre for punktet, for stigningstallet er lik høyden.` },
      D`### Bevis for den andre
      La $x>0$. Brøken for $\ln(x)$ kan skrives om med en logaritmeregel:

      $$\frac{\ln(x+h)-\ln(x)}{h}=\frac{1}{h}\ln\left(1+\frac{h}{x}\right)$$

      Kall logaritmen for $k$. Da er $1+\frac{h}{x}=e^k$, og løser vi for $h$, får vi $h=x(e^k-1)$. Brøken blir

      $$\frac{k}{x(e^k-1)}=\frac{1}{x}\cdot\frac{k}{e^k-1}$$

      Når $h$ går mot null, går også $k$ mot null, for $\ln$ er kontinuerlig og $\ln(1)=0$. Den siste brøken er den omvendte av $\frac{e^k-1}{k}$, som går mot 1. Dermed blir grensen $\frac{1}{x}$.

      Den tredje regelen er nå bare kjerneregelen: $a^x=e^{x\ln(a)}$ har kjernen $x\ln(a)$ med den deriverte $\ln(a)$, så $(a^x)'=e^{x\ln(a)}\cdot\ln(a)=a^x\ln(a)$.

      ### Løftet fra 5A
      Nå kan vi bevise potensregelen for *alle* reelle eksponenter $r$ når $x>0$. Vi skriver $x^r=e^{r\ln(x)}$. Kjernen er $r\ln(x)$, og den deriverte av den er $\frac{r}{x}$. Derfor er

      $$(x^r)'=e^{r\ln(x)}\cdot\frac{r}{x}=x^r\cdot\frac{r}{x}=r\cdot x^{r-1}$$

      Én linje, og den dekker røtter, brøker og $x^{\sqrt{2}}$. Er eksponenten et negativt helt tall, gjelder regelen også for $x<0$. Det får du ved å skrive $x^{-n}=\left(x^n\right)^{-1}$ og bruke kjerneregelen.`,
      { eks: D`Deriver $f(x)=3e^{-0,5x}$, $g(x)=\ln(x^2+1)$ og $h(x)=\ln(5x)$.`, navn: "Med kjerne", los: [
        D`$f$: Kjernen er $-0,5x$. $f'(x)=3e^{-0,5x}\cdot(-0,5)=-1,5e^{-0,5x}$. Eksponenten står urørt.`,
        D`$g$: Kjernen er $x^2+1$. $g'(x)=\frac{1}{x^2+1}\cdot 2x=\frac{2x}{x^2+1}$.`,
        D`$h$: Kjernen er $5x$. $h'(x)=\frac{1}{5x}\cdot 5=\frac{1}{x}$. Femtallet forsvinner.`,
        D`Det siste er ikke så rart: $\ln(5x)=\ln(5)+\ln(x)$, og $\ln(5)$ er en konstant.`] },
      { eks: D`En oppdrettsmerd har $N(t)=500\cdot 1,04^t$ fisker med lus etter $t$ dager. Hvor fort øker tallet etter 10 dager?`, navn: "Vekstfart i en modell", los: [
        D`$N'(t)=500\cdot 1,04^t\cdot\ln(1,04)$`,
        D`$N(10)\approx 740$ og $\ln(1,04)\approx 0,0392$.`,
        D`$N'(10)\approx 740\cdot 0,0392\approx 29$ fisker per dag.`,
        D`Fire prosent av 740 er 29,6. Hvorfor ikke nøyaktig det samme? 4 % er økningen over en *hel dag*. $\ln(1,04)$ gir farten i *øyeblikket*, og den er litt mindre, siden farten øker i løpet av dagen.`] },
      { feil: D`$(e^x)'=x\cdot e^{x-1}$, etter potensregelen.`, rett: D`Potensregelen gjelder når den ukjente står i *grunntallet*, som i $x^3$. I $e^x$ står den i *eksponenten*. $(x^e)'=e\cdot x^{e-1}$, men $(e^x)'=e^x$. Se alltid etter hvor $x$ er, før du velger regel.` },
      D`### Vekst som er proporsjonal med seg selv
      Funksjoner på formen $N(t)=C\cdot e^{kt}$ har en egenskap som ingen andre har: $N'(t)=k\cdot N(t)$. Veksten er hele tida en fast andel av det som er der. Det er derfor de dukker opp når bakterier formerer seg, når penger får rente og når radioaktive stoffer brytes ned (da er $k$ negativ). Dobbelt så mange bakterier får dobbelt så mange avkom, og dobbelt så mye penger gir dobbelt så mye rente. Overalt der *mer gir mer*, bør du tenke på $e$. I kapittel 9 møter du en modell der andelen *ikke* er fast, og den oppfører seg helt annerledes.`
    ], oppg: [
      { grad: 2, sp: abc(D`Deriver:`, D`$f(x)=e^{x^2}$`, D`$g(x)=5\ln(x)-e^{2x}$`), svar: svar(D`$2xe^{x^2}$`, D`$\frac{5}{x}-2e^{2x}$`) },
      { grad: 3, sp: D`En kopp kaffe har temperaturen $T(t)=21+64e^{-0,04t}$ grader etter $t$ minutter. Finn $T'(0)$ og $T'(30)$, og tolk svarene. Hva går $T'(t)$ mot når $t\to\infty$?`, svar: D`$T'(t)=-2,56e^{-0,04t}$. $T'(0)=-2,56$ og $T'(30)\approx -0,77$ grader per minutt. Kaffen kjøles raskest i starten. $T'(t)\to 0$, for temperaturen flater ut mot 21 grader.` },
      { grad: 4, sp: D`Tangenten til $f(x)=e^x$ i punktet med $x=a$ treffer $x$-aksen i $x=a-1$. Vis det. Finn også punktet der tangenten går gjennom origo.`, svar: D`Tangenten: $y=e^a+e^a(x-a)$. $y=0$ gir $1+x-a=0$, altså $x=a-1$. Gjennom origo: $a-1=0$, så $a=1$ og punktet er $(1, e)$.` },
      { grad: 5, sp: D`Anta at $f$ er deriverbar og $f'(x)=k\cdot f(x)$ for alle $x$. Vis at $f(x)=C\cdot e^{kx}$. Tips: Skriv $g(x)=f(x)\cdot e^{-kx}$, og bruk produktregelen fra neste delkapittel. Hva vet du om en funksjon som har den deriverte 0 overalt?`, svar: D`$g'(x)=f'(x)e^{-kx}+f(x)\cdot(-k)e^{-kx}=(kf(x)-kf(x))e^{-kx}=0$. En funksjon med derivert 0 overalt er konstant. Altså er $g(x)=C$ og $f(x)=C\cdot e^{kx}$.` }
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Produktregelen", ferd: ["m12-produktregelen"], antall: [1, 2, 1, 2, 2], inn: [
      D`Den deriverte av en sum er summen av de deriverte. Er den deriverte av et *produkt* produktet av de deriverte? Det er lett å prøve. $x^2$ er $x\cdot x$. Begge faktorene har den deriverte 1, og $1\cdot 1=1$. Men vi vet at svaret er $2x$. Gjetningen er altså gal, og det trengs bare ett moteksempel for å felle den.

      For å finne den riktige regelen ser vi på et rektangel med sidene $u$ og $v$. Begge vokser litt.`,
      { f: rektangel({ a: "u · v", c: "Δu · v", d: "u · Δv", e: "", w: 190, dw: 78 }), t: D`Når begge sidene vokser, kommer det til to striper og en liten rute i hjørnet.` },
      D`Arealet øker med $\Delta u\cdot v+u\cdot\Delta v$, pluss den lille ruta $\Delta u\cdot\Delta v$. Deler vi på $h$ og lar den gå mot null, blir de to første leddene $u'\cdot v$ og $u\cdot v'$. Den lille ruta forsvinner, som i 5A.`,
      { regel: D`Er $u$ og $v$ deriverbare funksjoner av $x$, er

        $$(u\cdot v)'=u'\cdot v+u\cdot v'$$`, navn: "Produktregelen" },
      D`### Bevis for produktregelen
      Telleren i definisjonen er $u(x+h)\cdot v(x+h)-u(x)\cdot v(x)$. Vi legger til og trekker fra det samme tallet, $u(x)\cdot v(x+h)$. Det endrer ingenting, men gjør at vi kan faktorisere:

      $$(u(x+h)-u(x))\cdot v(x+h)+u(x)\cdot(v(x+h)-v(x))$$

      Del på $h$. Den første delen blir $\frac{u(x+h)-u(x)}{h}\cdot v(x+h)$. Brøken går mot $u'(x)$. Fordi $v$ er deriverbar, er den også kontinuerlig, så $v(x+h)$ går mot $v(x)$. Den andre delen går mot $u(x)\cdot v'(x)$. Til sammen får vi $u'v+uv'$.

      Se en gang til på der vi brukte kontinuiteten. Setningen fra kapittel 3, at deriverbar medfører kontinuerlig, var ikke bare pynt. Uten den hadde beviset et hull.`,
      D`### Hva leddene betyr
      I en kommune bor det 40 000 mennesker, og tallet øker med 500 i året. Hver av dem bruker 7000 kWh strøm i året, og det tallet *synker* med 100 kWh i året fordi husene blir bedre isolert. Øker eller minker det samlede forbruket? Produktregelen svarer, og den svarer med to ledd vi kan forstå hver for seg.`,
      { eks: D`Finn vekstfarten til det samlede strømforbruket $T=N\cdot F$.`, navn: "Flere folk, mindre strøm", los: [
        D`$T'=N'\cdot F+N\cdot F'$ med $N=40\,000$, $N'=500$, $F=7000$ og $F'=-100$.`,
        D`Første ledd: De nye innbyggerne bruker $500\cdot 7000=3\,500\,000$ kWh.`,
        D`Andre ledd: De som alt bor der, sparer $40\,000\cdot 100=4\,000\,000$ kWh.`,
        D`$T'=3\,500\,000-4\,000\,000=-500\,000$. Forbruket synker med en halv million kWh i året.`] },
      { eks: D`Deriver $f(x)=x^2\cdot e^x$, og løs $f'(x)=0$.`, navn: "Fire biter først", los: [
        D`$u=x^2$ og $v=e^x$. Da er $u'=2x$ og $v'=e^x$.`,
        D`$f'(x)=2x\cdot e^x+x^2\cdot e^x$`,
        D`Faktoriser: $f'(x)=x(x+2)e^x$.`,
        D`$e^x$ er aldri null, så $f'(x)=0$ bare når $x=0$ eller $x=-2$. Faktorisert form er alltid best når du skal løse likninger eller finne fortegn.`] },
      { feil: D`$(x^2\cdot e^x)'=2x\cdot e^x$. Jeg deriverte hver faktor og ganget sammen.`, rett: D`Det blir $u'\cdot v'$, og en slik regel finnes ikke. Du må ha *to* ledd. I hvert ledd er bare én av faktorene derivert, og den andre står som før.` },
      { f: graf({ x: [-6, 2], y: [-1, 3], h: 230, f: [{ f: x => x * x * Math.exp(x), navn: "f", navnX: .8, ved: -1, farge: "bla" }, { f: x => 2 * x * Math.exp(x), navn: "2x · eˣ", navnX: -1.5, ved: -1, farge: "rod", stiplet: true }], punkt: [{ x: -2, y: 4 * Math.exp(-2), farge: "gronn" }, { x: 0, y: 0, farge: "gronn" }] }), t: D`$f(x)=x^2e^x$ har vannrett tangent både i $x=-2$ og $x=0$. Den gale «deriverte» $2x\cdot e^x$ er bare null i $x=0$.` },
      D`Du trenger ikke produktregelen hver gang du ser et gangetegn. I $7e^x$ er 7 en konstant faktor, og den settes utenfor. $x(x^2+4)$ er raskere å gange ut. Regelen trengs når begge faktorene inneholder $x$ og de ikke lar seg slå sammen, som i $x^2e^x$ og $x\ln(x)$. Faktoriser gjerne etterpå. Uttrykket $x(x+2)e^x$ forteller med én gang hvor den deriverte er null, og det gjør ikke $2xe^x+x^2e^x$. Gjør det til en vane å sette $e^x$ utenfor parentesen. Den er aldri null, så den kan du se bort fra når du leter etter nullpunkter.`
    ], oppg: [
      { grad: 2, sp: abc(D`Deriver:`, D`$f(x)=x\cdot\ln(x)$`, D`$g(x)=(x+3)\cdot e^x$`), svar: svar(D`$\ln(x)+1$`, D`$(x+4)e^x$`) },
      { grad: 3, sp: D`En rektangulær isflate er 80 m lang og 50 m bred. Lengden minker med 2 m i uka og bredden med 1 m i uka. Hvor fort minker arealet nå? Kontroller med hva arealet er om en uke, og forklar forskjellen.`, svar: D`$A'=-2\cdot 50+80\cdot(-1)=-180$ m² per uke. Om en uke er arealet $78\cdot 49=3822$, og $4000-3822=178$. Forskjellen på 2 m² er hjørneruta $2\cdot 1$, og farten avtar mens isen krymper.` },
      { grad: 4, sp: D`Lag en regel for $(u\cdot v\cdot w)'$ ved å bruke produktregelen to ganger. Bruk den på $x\cdot e^x\cdot\ln(x)$.`, svar: D`$((uv)w)'=(uv)'w+uvw'=u'vw+uv'w+uvw'$. Her: $e^x\ln(x)+xe^x\ln(x)+e^x$.` },
      { grad: 5, sp: D`Bruk produktregelen på $f(x)=(g(x))^2=g(x)\cdot g(x)$. Kjenner du igjen svaret? Bruk samme idé til å vise at $(x^{n+1})'=(n+1)x^n$ hvis vi alt vet at $(x^n)'=nx^{n-1}$. Hva slags bevis kan dette bli begynnelsen på?`, svar: D`$g'g+gg'=2g\cdot g'$, som er kjerneregelen. $x^{n+1}=x\cdot x^n$ har den deriverte $1\cdot x^n+x\cdot nx^{n-1}=(n+1)x^n$. Fordi regelen er sann for $n=1$, er den da sann for $n=2$, og så for 3, og så videre. Dette er et bevis ved *induksjon*, som du møter i R2.` }
    ] },
/* ---------------------------------------------------------------- 5E */
  { navn: "Kvotientregelen", ferd: ["m12-brokregelen"], antall: [1, 1, 2, 2, 2], inn: [
      D`I et land øker verdien av alt som lages, med 3 % i året. Blir folk rikere? Det kommer an på hvor fort *folketallet* øker. Verdien per innbygger er en brøk, og når både telleren og nevneren vokser, kan brøken gå begge veier. Når telleren vokser alene, vokser brøken. Når nevneren vokser alene, *minker* den. Begge deler må med i regelen. Derfor må det komme et minus et sted. Regelen kalles **kvotientregelen** eller brøkregelen.`,
      { regel: D`Er $u$ og $v$ deriverbare og $v(x)\neq 0$, er

        $$\left(\frac{u}{v}\right)'=\frac{u'\cdot v-u\cdot v'}{v^2}$$

        Rekkefølgen er viktig: Telleren deriveres først.`, navn: "Kvotientregelen" },
      D`### Bevis for kvotientregelen
      Vi trenger ikke begynne forfra. En brøk er et produkt, $\frac{u}{v}=u\cdot v^{-1}$. Kjerneregelen med $v$ som kjerne gir $(v^{-1})'=-v^{-2}\cdot v'$. Så bruker vi produktregelen:

      $$\left(u\cdot v^{-1}\right)'=u'\cdot v^{-1}-u\cdot v^{-2}\cdot v'=\frac{u'}{v}-\frac{uv'}{v^2}$$

      Utvid den første brøken med $v$, så har begge nevneren $v^2$, og regelen står der. Glemmer du regelen på en prøve, kan du altså lage den selv.

      ### Hvem vinner kappløpet?
      Vi kan bruke regelen til å svare på spørsmålet om landet. Vi regner med at $u$ og $v$ er positive. Brøken $\frac{u}{v}$ vokser når telleren i regelen er positiv, altså når $u'v>uv'$. Del begge sider på $uv$:

      $$\frac{u'}{u}>\frac{v'}{v}$$

      $\frac{u'}{u}$ er veksten i telleren som andel av telleren, altså den *prosentvise* veksten. Verdien per innbygger øker akkurat når verdien vokser med flere prosent enn folketallet. Det høres kanskje opplagt ut, men nå er det bevist, og det gjelder for alle brøker med positive tall: fart, pris per kilo, befolkningstetthet og energi per vare.`,
      { eks: D`Deriver $f(x)=\frac{x^2}{x+1}$.`, navn: "Med parenteser", los: [
        D`$u=x^2$, $u'=2x$, $v=x+1$, $v'=1$.`,
        D`$f'(x)=\frac{2x(x+1)-x^2\cdot 1}{(x+1)^2}$. Sett parentes rundt $x+1$, ellers blir det feil.`,
        D`$f'(x)=\frac{2x^2+2x-x^2}{(x+1)^2}=\frac{x(x+2)}{(x+1)^2}$`,
        D`La nevneren stå i andre. Den er positiv, så fortegnet til $f'(x)$ avgjøres av telleren alene.`] },
      { eks: D`Hvor har $f(x)=\frac{\ln(x)}{x}$ vannrett tangent?`, navn: "To regler på én gang", los: [
        D`$f'(x)=\frac{\frac{1}{x}\cdot x-\ln(x)\cdot 1}{x^2}=\frac{1-\ln(x)}{x^2}$`,
        D`En brøk er null når telleren er null: $\ln(x)=1$, så $x=e$.`,
        D`$f(e)=\frac{1}{e}$. Punktet er $\left(e, \frac{1}{e}\right)$.`] },
      { f: graf({ x: [0, 10], y: [-1, 1], stegY: .5, h: 230, f: [{ f: x => x > 0 ? Math.log(x) / x : NaN, fra: .3, farge: "bla" }, { f: x => 1 / Math.E, farge: "rod", stiplet: true }], punkt: [{ x: Math.E, y: 1 / Math.E, farge: "rod" }] }, M => tx(M.X(Math.E) + 4, M.Y(1 / Math.E) - 14, "(e, 1/e)", { s: 16, f: "rod" })), t: D`Grafen til $\frac{\ln(x)}{x}$ med vannrett tangent for $x=e$` },
      D`Ikke alle brøker trenger regelen. $\frac{x^2+3}{2}$ er bare $\frac{1}{2}x^2+\frac{3}{2}$, og $\frac{5}{x^2}$ er $5x^{-2}$. Er enten telleren eller nevneren en konstant, går det raskere uten. Og $\frac{x^3+4x}{x}$ bør forkortes før du gjør noe som helst.

      ### Når nevneren er null
      En brøk er ikke definert der nevneren er null, og da finnes ikke den deriverte der heller. $\frac{x^2}{x+1}$ er ikke definert for $x=-1$, og grafen har en vertikal asymptote der. Skriv det opp *før* du deriverer. Når du etterpå skal finne ut hvor funksjonen vokser og synker, må du huske at grafen er delt i to stykker, og at den kan synke på begge sider av asymptoten uten at verdiene henger sammen. Til gjengjeld er nevneren i den deriverte, $v^2$, alltid positiv ellers. Hele fortegnet ligger i telleren, og det gjør kvotientregelen lettere å bruke enn den ser ut. Gang derfor aldri ut nevneren.`,
      { snakk: D`Prøv å derivere $\frac{x^2}{x+1}$ med produktregelen på $x^2\cdot(x+1)^{-1}$. Hvilken måte synes dere er enklest, og hva må til for å se at svarene er like?` }
    ], oppg: [
      { grad: 2, sp: abc(D`Deriver:`, D`$f(x)=\frac{3x-1}{x+2}$`, D`$g(x)=\frac{e^x}{x}$`), svar: svar(D`$\frac{7}{(x+2)^2}$`, D`$\frac{(x-1)e^x}{x^2}$`) },
      { grad: 3, sp: D`Vis at grafen til $g(x)=\frac{ax+b}{x}$ aldri kan ha en vannrett tangent når $b\neq 0$.`, svar: D`$g(x)=a+\frac{b}{x}$ gir $g'(x)=-\frac{b}{x^2}$, som aldri er null når $b\neq 0$. (Kvotientregelen gir det samme: $\frac{ax-(ax+b)}{x^2}$.)` },
      { grad: 4, sp: D`En bedrift har kostnaden $K(x)$ kroner for $x$ enheter. Enhetskostnaden er $E(x)=\frac{K(x)}{x}$. Vis at $E'(x)=0$ akkurat når $K'(x)=E(x)$, og forklar med ord hvorfor det er rimelig.`, svar: D`$E'(x)=\frac{K'(x)\cdot x-K(x)}{x^2}=0$ gir $K'(x)=\frac{K(x)}{x}=E(x)$. Koster den neste enheten mindre enn snittet, trekker den snittet ned. Koster den mer, trekker den det opp. Snittet står stille når de er like.` },
      { grad: 5, sp: D`Bevis kvotientregelen på en annen måte: La $f=\frac{u}{v}$, skriv $u=f\cdot v$, og bruk produktregelen. Hvilken forutsetning må du gjøre her som ikke trengs i beviset i teksten?`, svar: D`$u'=f'v+fv'$ gir $f'=\frac{u'-fv'}{v}=\frac{u'-\frac{u}{v}v'}{v}=\frac{u'v-uv'}{v^2}$. Vi må anta at $f$ er deriverbar. Det følger av beviset i teksten, men ikke av dette.` }
    ] },
/* ---------------------------------------------------------------- 5F */
  { navn: "Test deg selv", ferd: ["m12-velg-regel"], antall: [1, 1, 1, 1, 2], inn: [
      D`Å derivere er lett når du vet hvilken regel du skal bruke. Det vanskelige er å *se* det. Et godt spørsmål er: Tenk deg at jeg satte inn et tall for $x$ og regnet ut uttrykket. Hva ville jeg gjort *aller sist*?`,
      { tab: [["Det siste er å …", "Regel", "Eksempel"], ["legge sammen", "ledd for ledd", D`$x^2+e^x$`], ["gange to uttrykk med $x$", "produktregelen", D`$x^2\cdot e^{3x}$`], ["dele på et uttrykk med $x$", "kvotientregelen", D`$\frac{\ln(x)}{x+3}$`], ["opphøye, ta rot, $e$ eller $\\ln$", "kjerneregelen", D`$\sqrt{x^2+e^x}$`]], t: "Den siste operasjonen bestemmer den første regelen." },
      D`Når den første regelen er brukt, står du igjen med mindre uttrykk som skal deriveres. Still det samme spørsmålet til hvert av dem. Slik arbeider du deg utenfra og inn, som når du skreller en løk. Skriv opp $u$, $v$, $u'$ og $v'$ til det sitter. Det tar ti sekunder og sparer mange feil.`,
      { eks: D`Deriver $f(x)=x^2\cdot e^{3x}$.`, navn: "Produkt med en kjerne inni", los: [
        D`Det siste er å gange. Produktregelen: $u=x^2$ og $v=e^{3x}$.`,
        D`$u'=2x$. $v$ trenger kjerneregelen: $v'=3e^{3x}$.`,
        D`$f'(x)=2x\cdot e^{3x}+x^2\cdot 3e^{3x}$`,
        D`$f'(x)=x(3x+2)e^{3x}$`] },
      { eks: D`Deriver $f(x)=\ln\left(\frac{\sqrt{x}}{x+1}\right)$ for $x>0$.`, navn: "Forenkle først", los: [
        D`Kjerneregel, kvotientregel og rot i ett uttrykk? Bruk heller logaritmereglene.`,
        D`$f(x)=\ln(\sqrt{x})-\ln(x+1)=\frac{1}{2}\ln(x)-\ln(x+1)$`,
        D`$f'(x)=\frac{1}{2x}-\frac{1}{x+1}$`,
        D`Med fellesnevner: $f'(x)=\frac{x+1-2x}{2x(x+1)}=\frac{1-x}{2x(x+1)}$.`] },
      D`### Tre måter å kontrollere på
      **Med tall.** Velg en $x$-verdi, og sammenlign formelen din med den numeriske brøken. Det finner nesten alle feil. Programmet under gjør det for $x^2e^{3x}$.`,
      { f: kode(["from math import exp", "", "def f(x):", "    return x**2*exp(3*x)", "", "def df(x):", "    return x*(3*x + 2)*exp(3*x)", "", "h = 0.000001", "for x in [-1, 0.5, 1]:", "    brok = (f(x + h) - f(x))/h", "    print(x, round(df(x), 3), round(brok, 3))"], { ut: ["-1 0.05 0.05", "0.5 7.843 7.843", "1 100.428 100.428"] }), t: "Stemmer de to siste tallene på hver linje, er formelen nesten helt sikkert riktig." },
      D`**Med CAS.** Skriv inn funksjonen og be om den deriverte. Svaret kan se annerledes ut enn ditt. Da kan du be om faktorisert form, eller trekke det ene svaret fra det andre og se om det blir null.

      **Med fornuften.** Synker grafen, skal den deriverte være negativ. Er funksjonen en lengde i meter og $x$ et tidspunkt i sekunder, skal den deriverte være i meter per sekund. Denne kontrollen krever ingen hjelpemidler, og den er bedre enn du tror.`,
      { f: cas([["Derivert(x^2*e^(3x))", D`$3x^2e^{3x}+2xe^{3x}$`], ["Faktoriser(3x^2*e^(3x) + 2x*e^(3x))", D`$x(3x+2)e^{3x}$`], ["Derivert(ln(sqrt(x)/(x + 1)))", D`$\frac{-x+1}{2x^2+2x}$`]]), t: "Derivert og Faktoriser i GeoGebra. Skrivemåten i svaret kan variere litt." },
      D`### Bevisene
      Kan du gjennomføre disse fem uten å se? Potensregelen for hele eksponenter, produktregelen, kvotientregelen fra de to andre, $(e^x)'=e^x$ og $(\ln(x))'=\frac{1}{x}$. Hver av dem har ett triks: faktorisering av $x^n-a^n$, å legge til og trekke fra $u(x)v(x+h)$, å skrive $v^{-1}$, å trekke $e^x$ utenfor, og å kalle logaritmen for $k$. Husker du trikset, kommer resten av seg selv. Husk også å si hvilke forutsetninger du bruker. I produktregelen er det kontinuiteten til $v$ som ofte blir glemt.

      ### Den vanligste feilen av alle
      Den er ikke å velge feil regel. Det er å velge riktig regel og så glemme kjernen inni. I $x\cdot e^{-2x}$ husker mange produktregelen, men skriver $v'=e^{-2x}$. Gå tilbake til hver bit du deriverte, og spør: Var det bare $x$ der inne, eller var det noe mer?

      ### Hvor mye skal du skrive?
      På en oppgave der det bare står «deriver», holder det med uttrykket, regelen brukt og et ryddig svar. Står det «vis at», er svaret oppgitt, og da er det *mellomregningen* som gir poeng. Hopp aldri over et steg der, og ikke arbeid baklengs fra svaret uten å si det. Er oppgaven å finne hvor den deriverte er null, må du faktorisere. Da er det dumt å stoppe ved det første riktige uttrykket.

      Trenger du bare verdien av den deriverte i ett punkt, som $f'(2)$, kan du ofte sette inn tallet med en gang du har derivert, uten å rydde opp først. Det gir færre steg og færre feil.

      ### Når svaret ditt ikke ligner på fasiten
      Det betyr ikke at det er galt. $\frac{1}{2x}-\frac{1}{x+1}$ og $\frac{1-x}{2x(x+1)}$ er det samme uttrykket, og begge er fullgode svar. Sett inn et enkelt tall, for eksempel $x=1$ eller $x=2$, i begge. Blir verdiene like, er du nesten sikkert i mål, og resten er bare omskriving. Blir de ulike, vet du at det er en feil et sted, og da leter du i denne rekkefølgen: fortegn, glemt kjerne, og til slutt parenteser som mangler. Skriv mellomregningen slik at du *kan* lete. Den som hopper over tre steg for å spare tid, må ofte begynne på nytt.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Deriver: a) $f(x)=x^4-6x$ b) $g(x)=e^{4x}$ c) $h(x)=(5x-2)^3$`, svar: svar(D`$4x^3-6$`, D`$4e^{4x}$`, D`$15(5x-2)^2$`) },
      { grad: 2, sp: UTEN + D`Deriver: a) $f(x)=xe^{-2x}$ b) $g(x)=\frac{x}{e^x}$ c) $h(x)=\ln(3x+1)$`, svar: svar(D`$(1-2x)e^{-2x}$`, D`$\frac{1-x}{e^x}$`, D`$\frac{3}{3x+1}$`) },
      { grad: 3, sp: UTEN + D`Deriver: a) $f(x)=\ln(x^5)$ b) $g(x)=(\ln(x))^5$ c) $h(x)=\frac{2x+6}{x^2-9}$`, svar: svar(D`$5\ln(x)$ gir $\frac{5}{x}$.`, D`$\frac{5(\ln(x))^4}{x}$`, D`Forkort: $\frac{2(x+3)}{(x-3)(x+3)}=\frac{2}{x-3}$, som gir $-\frac{2}{(x-3)^2}$.`) },
      { grad: 3, sp: UTEN + abc(D`$g(2)=3$ og $g'(2)=-1$. Finn $f'(2)$ når`, D`$f(x)=x\cdot g(x)$`, D`$f(x)=(g(x))^2$`, D`$f(x)=\ln(g(x))$`), svar: svar(D`$g(2)+2g'(2)=1$`, D`$2\cdot 3\cdot(-1)=-6$`, D`$-\frac{1}{3}$`) },
      { grad: 4, sp: UTEN + D`Finn alle punktene på grafen til $f(x)=x\sqrt{6-x}$, $x<6$, der tangenten er vannrett.`, svar: D`$f'(x)=\sqrt{6-x}-\frac{x}{2\sqrt{6-x}}=\frac{12-3x}{2\sqrt{6-x}}$. $f'(x)=0$ for $x=4$. Punktet er $(4, 4\sqrt{2})$.` },
      { grad: 4, sp: UTEN + D`To elever har derivert $f(x)=\frac{1}{x^2+1}$. Den ene har $-\frac{2x}{(x^2+1)^2}$ med kvotientregelen, den andre $-(x^2+1)^{-2}\cdot 2x$ med kjerneregelen. Er begge riktige? Forklar hvordan du kunne ha oppdaget en fortegnsfeil uten å derivere på nytt.`, svar: D`Ja, det er samme uttrykk skrevet på to måter. Nevneren $x^2+1$ vokser når $x>0$, så $f$ synker der, og den deriverte må være negativ for positive $x$.` },
      { grad: 5, sp: UTEN + D`Deriver $f(x)=x^x$ for $x>0$. Hvorfor virker verken potensregelen eller regelen for $a^x$? Finn også hvor $f'(x)=0$.`, svar: D`Både grunntallet og eksponenten varierer. $x^x=e^{x\ln(x)}$. Kjernen har den deriverte $\ln(x)+1$, så $f'(x)=x^x(\ln(x)+1)$. $f'(x)=0$ for $\ln(x)=-1$, altså $x=\frac{1}{e}$.` },
      { grad: 5, sp: UTEN + D`Den *logaritmisk deriverte* av $f$ er $\frac{f'(x)}{f(x)}$, og den er lik $(\ln(f(x)))'$ når $f(x)>0$. Vis at når $f=u\cdot v$ og både $u$ og $v$ er positive, er $\frac{f'}{f}=\frac{u'}{u}+\frac{v'}{v}$. Bruk det til å forklare: Øker prisen med 3 % i året og salget med 2 % i året, øker inntekten med omtrent 5 % i året.`, svar: D`$\ln(uv)=\ln(u)+\ln(v)$. Deriver begge sider. $\frac{f'}{f}$ er veksten som andel av verdien. For inntekt = pris · salg legges andelene sammen: $0,03+0,02=0,05$. (Eksakt over et helt år: $1,03\cdot 1,02=1,0506$.)` }
    ] }
  ],
  sam: [
    D`$(x^r)'=rx^{r-1}$. Skriv røtter og brøker som potenser først.`,
    D`Kjerneregelen: $f'(x)=g'(u)\cdot u'$. Glem aldri å gange med den deriverte av kjernen.`,
    D`$(e^x)'=e^x$, $(\ln(x))'=\frac{1}{x}$ og $(a^x)'=a^x\ln(a)$.`,
    D`Produktregelen: $(uv)'=u'v+uv'$, ikke $u'v'$.`,
    D`Kvotientregelen: $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$`,
    D`Den siste regneoperasjonen i uttrykket bestemmer den første regelen.`,
    D`Forenkle først, og kontroller med fortegn, tall eller CAS.`
  ],
  samf: maskiner(["x", "u", "v", "y"], [["u = x² + 1", "2x", "oransje"], ["v = ln(u)", "1/u", "gronn"], ["y = v³", "3v²", "bla"]], { b: 620 }).replace("</svg>", F.tx(310, 158, "y′ = 2x · (1/u) · 3v²", { s: 19, f: "rod" }) + "</svg>").replace('viewBox="0 0 620 134"', 'viewBox="0 0 620 170"')
}
]];
}
