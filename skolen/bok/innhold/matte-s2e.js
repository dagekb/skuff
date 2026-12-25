/* Matematikk S2, kapittel 5: Numeriske metoder. Hjelperne ligger i matte-s2.js. Alle tall er regnet med skript, og programmene er kjørt. */
{
const { D, kap, n1, tx, inni, graf, areal, fortegn, kode, abc, svar, UTEN, MED, phi } = BOKER["matte-s2"].hj;
const kub = x => x ** 3 - 20, kubT = a => x => kub(a) + 3 * a * a * (x - a), lnf = x => Math.log(x) + x - 3;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 5 */
{ navn: "Numeriske metoder", laer: [
    "Regne ut tilnærmingsverdier for integraler med midtpunkter og trapeser, og si noe om feilen",
    "Finne nullpunkter med halveringsmetoden og vite når den virker",
    "Bruke Newtons metode og forklare hvorfor den er rask, og når den svikter",
    "Lese, forklare og rette små programmer som bruker metodene"],
  inn: [
    D`Onsdag 13. januar 2027, kvelden før de skrev under på lånet, leste Ylva det som sto med liten skrift. Etableringsgebyr 1500 kroner, trekkes fra ved utbetaling. Termingebyr 40 kroner per betaling.

    «Det er jo ingenting», sa Kasim.

    «Det er 2460 kroner», sa Ylva. Lånet på 100 000 kroner blir til 98 500 på konto, og terminbeløpet på 4486,33 blir til 4526,33. Fortsatt 24 ganger. Hva er *renten* da? Forbrukere har krav på å få den effektive renten oppgitt. Kafeer må regne selv.

    Er $x$ vekstfaktoren per måned, må gjelden på 98 500 bli null etter 24 betalinger. Med litt rydding gir det likningen

    $$98\,500x^{25}-103\,026,33x^{24}+4526,33=0$$

    Det finnes ingen formel som løser den. Det gjør heller ingenting. Vi trenger ikke det nøyaktige svaret, vi trenger fire desimaler og en måte å vite at de er riktige.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Integraler uten antiderivert", ferd: ["m13-numerisk-integral"], antall: [1, 1, 1, 1, 1], inn: [
      D`I kapittel 3 så vi at noen funksjoner ikke har noen antiderivert som kan skrives med de funksjonene vi kjenner. En av dem kommer til å bli viktig:

      $$f(x)=\frac{1}{\sqrt{2\pi}}e^{-\frac{x^2}{2}}$$

      Arealet under grafen har et helt bestemt tall som svar. Vi må bare finne det på en annen måte: Del opp i smale striper, og legg sammen. Spørsmålet er hvor høye stripene skal være.

      - **Venstresum:** Bruk høyden i venstre kant.
      - **Midtpunktsum:** Bruk høyden midt i stripen.
      - **Trapesmetoden:** Bruk snittet av høydene i de to kantene. Da får stripen en skrå topp og blir et trapes.`,
      { rad: [{ f: areal({ x: [-2.6, 2.6], y: [0, .46], steg: 1, stegY: 1, b: 330, h: 210, xnavn: "x", ynavn: "", f: [{ f: phi }], sum: { f: phi, a: -1, b: 1, n: 4, type: "m" } }), t: "Midtpunkter, fire striper: 0,6878. Litt for mye." }, { f: areal({ x: [-2.6, 2.6], y: [0, .46], steg: 1, stegY: 1, b: 330, h: 210, xnavn: "x", ynavn: "", f: [{ f: phi }], sum: { f: phi, a: -1, b: 1, n: 4, type: "t", farge: "gronn" } }), t: "Trapeser, fire striper: 0,6725. Litt for lite. Det ekte tallet er 0,6827." }] },
      { regel: D`La $f$ være kontinuerlig fra $a$ til $b$. Del intervallet i $n$ like deler med bredde $\Delta x=\frac{b-a}{n}$ og delepunkter $x_0,x_1,\ldots,x_n$. Trapesmetoden gir

        $$\Delta x\cdot\left(\frac{f(x_0)}{2}+f(x_1)+\ldots+\frac{f(x_n)}{2}\right)$$

        Høydene inne i intervallet hører til to trapeser og teller helt. De to i endene hører til ett og teller halvt.`, navn: "Trapesmetoden" },
      { eks: D`Finn en tilnærmingsverdi for $\int_0^2\sqrt{1+x^3}\,dx$ med trapesmetoden og fire deler.`, navn: "For hånd", los: [
        D`$\Delta x=0,5$, og delepunktene er $0;\ 0,5;\ 1;\ 1,5;\ 2$.`,
        D`Funksjonsverdiene er $1;\ 1,0607;\ 1,4142;\ 2,0917;\ 3$.`,
        D`Endene halvt: $0,5+1,5=2$. Resten helt: $1,0607+1,4142+2,0917=4,5666$.`,
        D`Integralet er omtrent $0,5\cdot 6,5666\approx 3,283$.`] },
      D`Hvor godt er 3,283? Vi vet ikke, for vi har ikke fasiten. Men vi kan øke $n$ og se hva som skjer. Slik går det når antallet striper dobles tre ganger:`,
      { tab: [["$n$", "Venstre", "Midtpunkt", "Trapes"], ["5", "2,8681", "3,2279", "3,2681"], ["10", "3,0480", "3,2380", "3,2480"], ["20", "3,1430", "3,2405", "3,2430"], ["40", "3,1917", "3,2411", "3,2417"]], t: D`Tilnærminger til $\int_0^2\sqrt{1+x^3}\,dx$. Med fire desimaler er verdien 3,2413.` },
      D`To ting er verdt å merke seg. Venstresummen kryper framover: Feilen omtrent halveres når antallet dobles. Midtpunkt og trapes er i en annen klasse, for der blir feilen omtrent *en firedel*. Det går fort å tjene på: 40 trapeser er bedre enn tusen rektangler fra venstre.

      Den andre er at trapesene ligger over og midtpunktene under. Grafen krummer oppover her, og da ligger de skrå toppene over grafen. For klokkeformen i figuren krummer grafen nedover mellom $-1$ og 1, og da er det omvendt. Når du har en verdi som sikkert er for stor og en som sikkert er for liten, har du noe bedre enn en god gjetning. Du har en *grense* for hvor feil du kan ta.`,
      { feil: "«Programmet skriver 0,682689499, så svaret har ni riktige desimaler.»", rett: D`Antall siffer på skjermen sier ingenting om hvor mange som er riktige. Kjør programmet med dobbelt så mange deler. De desimalene som ikke rører seg, kan du begynne å stole på.` },
      D`### Med program
      Midtpunktsummen er den enkleste å programmere: Stripe nummer $i$ (når vi teller fra null) har midten i $a+(i+0,5)\cdot\Delta x$.`,
      { f: kode(["from math import exp, sqrt, pi", "", "def f(x):", "    return exp(-x**2/2) / sqrt(2*pi)", "", "a, b, n = -1, 1, 100", "dx = (b - a) / n", "s = 0", "for i in range(n):", "    m = a + (i + 0.5)*dx", "    s = s + f(m)*dx", "print(round(s, 4))"], { ut: ["0.6827"] }), t: "Arealet under klokkekurven mellom −1 og 1. Tallet 0,6827 møter du igjen i kapittel 9." },
      D`### Når du bare har en tabell
      Ofte finnes det ingen formel i det hele tatt, bare målinger. Da er trapesmetoden førstevalget, for den bruker nettopp verdiene du har.`,
      { eks: "En lørdag telte Kasim gjestene i kafeen hver hele time fra klokka 14 til 22: 4, 9, 14, 18, 22, 25, 20, 12 og 5. Hvor mange gjestetimer ble det, og hvor mange gjester var det i snitt?", navn: "Lørdagen", los: [
        D`Tallene er antall gjester på et tidspunkt, og bredden er en time. Arealet under kurven får enheten *gjester ganger timer*. Tre gjester i to timer er seks gjestetimer.`,
        D`Endene halvt: $\frac{4+5}{2}=4,5$. Resten: $9+14+18+22+25+20+12=120$.`,
        D`Omtrent **124,5 gjestetimer**, og i snitt $\frac{124,5}{8}\approx 15,6$ gjester.`,
        D`Vi har antatt at antallet endret seg jevnt mellom tellingene. Kom det en skoleklasse 17.05 og gikk 17.55, er den ikke med.`] },
      { tenk: D`Hva gir trapesmetoden når $f$ er en lineær funksjon? Hvorfor hjelper det ikke å øke $n$ da?`, svar: D`Da følger de skrå toppene grafen nøyaktig, så ett eneste trapes gir det eksakte svaret. Det er ingen feil å gjøre mindre.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Bruk trapesmetoden med to deler på $\int_1^2\frac{1}{x}\,dx$. Hva er den eksakte verdien?`, svar: D`$0,5\cdot\left(\frac{1}{2}+\frac{2}{3}+\frac{1}{4}\right)=\frac{17}{24}\approx 0,708$. Eksakt er det $\ln 2\approx 0,693$.` },
      { grad: 2, sp: UTEN + D`Finn $\int_0^2x^3\,dx$ med trapesmetoden og fire deler, og sammenlign med den eksakte verdien. Forklar fortegnet på feilen.`, svar: D`Endene halvt: $\frac{0+8}{2}=4$. Resten: $0,125+1+3,375=4,5$. Det gir $0,5\cdot 8,5=4,25$. Eksakt er det 4. Grafen krummer oppover, så trapesene ligger over den.` },
      { grad: 3, sp: MED + D`Finn $\int_0^1e^{-x^2}\,dx$ med midtpunkter og fire deler. Oppgi svaret med tre desimaler.`, svar: D`Midtpunktene er 0,125, 0,375, 0,625 og 0,875, og verdiene er omtrent 0,9845, 0,8688, 0,6766 og 0,4650. Summen er 2,9949, og $0,25\cdot 2,9949\approx 0,749$. (Den ekte verdien er 0,747.)` },
      { grad: 4, sp: D`Vannføringen i en bekk ble målt hver andre time: 0,8, 1,4, 2,3, 2,0, 1,1 og 0,7 kubikkmeter per *minutt*. Omtrent hvor mye vann rant forbi på de ti timene?`, svar: D`Endene halvt: $\frac{0,8+0,7}{2}=0,75$. De andre er til sammen 6,8. To timer er 120 minutter: $120\cdot 7,55=906$ kubikkmeter.` },
      { grad: 5, sp: D`Vis at trapesmetoden alltid gir gjennomsnittet av venstresummen og høyresummen med samme $n$. Vis også at venstre- og høyresummen skiller seg med $\Delta x\cdot(f(b)-f(a))$. Hvordan kan du bruke det til å finne ut hvor stor $n$ må være når $f$ er stigende?`, svar: D`Venstresummen tar med $f(x_0)$ til $f(x_{n-1})$ og høyresummen $f(x_1)$ til $f(x_n)$. I snittet teller endene halvt og resten helt. Trekker vi dem fra hverandre, står bare $f(x_n)-f(x_0)$ igjen, ganget med $\Delta x$. Når $f$ stiger, ligger integralet mellom de to, så feilen er høyst $\Delta x\cdot(f(b)-f(a))$. Velg $n$ slik at dette er mindre enn feilen du godtar.` }
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Halveringsmetoden", ferd: ["m13-halvering"], antall: [1, 1, 1, 1, 1], inn: [
      D`Kasim tenker på et tall mellom 1 og 1000, og Ylva skal finne det. For hver gjetning sier han «for høyt» eller «for lavt». Gjetter hun på måfå, kan det ta hele kvelden. Gjetter hun alltid midt i det som er igjen, er hun i mål på høyst ti forsøk, for $2^{10}=1024$.

      Slik kan vi også finne et nullpunkt. Alt vi trenger, er noen som sier hvilken side vi er på, og det gjør *fortegnet* til funksjonen. En kontinuerlig graf kan ikke komme fra undersiden av aksen til oversiden uten å krysse den et sted.`,
      { regel: D`Er $f$ **kontinuerlig** i intervallet fra $a$ til $b$, og har $f(a)$ og $f(b)$ motsatt fortegn, finnes det minst ett nullpunkt mellom $a$ og $b$.

        Regn ut midtpunktet $m=\frac{a+b}{2}$ og fortegnet til $f(m)$. Behold den halvdelen der endene har motsatt fortegn. Gjenta til intervallet er smalt nok.`, navn: "Halveringsmetoden" },
      { eks: D`Løs likningen $\ln x+x=3$ med én desimal.`, navn: "Fire halveringer", los: [
        D`Vi samler alt på én side: $f(x)=\ln x+x-3$. Den er kontinuerlig for $x>0$. $f(2)=\ln 2-1\approx -0,31$ og $f(3)=\ln 3\approx 1,10$. Det ligger et nullpunkt mellom 2 og 3.`,
        D`$f(2,5)\approx 0,42$ er positiv. Nullpunktet ligger mellom 2 og 2,5.`,
        D`$f(2,25)\approx 0,06$ er positiv. Mellom 2 og 2,25.`,
        D`$f(2,125)\approx -0,12$ er negativ. Mellom 2,125 og 2,25.`,
        D`$f(2,1875)\approx -0,03$ er negativ. Mellom 2,1875 og 2,25. Alle tall her blir **2,2** med én desimal. Siden $f'(x)=\frac{1}{x}+1>0$, er det bare denne ene løsningen.`] },
      { f: graf({ x: [1.8, 3.15], y: [-.75, 1.3], steg: .5, stegY: .5, h: 270, b: 400, xnavn: "x", ynavn: "", f: [{ f: lnf, farge: "bla" }], punkt: [{ x: 2, y: lnf(2), farge: "rod" }, { x: 3, y: lnf(3), farge: "gronn" }, { x: 2.5, y: lnf(2.5), farge: "gronn" }, { x: 2.25, y: lnf(2.25), farge: "gronn" }, { x: 2.125, y: lnf(2.125), farge: "rod" }] }, M => [[2, 3], [2, 2.5], [2, 2.25], [2.125, 2.25]].map(([a, b], i) => `<path d="M${n1(M.X(a))} ${n1(M.Y(-.36) + i * 11)}H${n1(M.X(b))}" stroke="${[FARGE.bla, FARGE.gronn, FARGE.gronn, FARGE.rod][i]}" stroke-width="5"/>`).join("")), t: D`Strekene under aksen er intervallene vi har igjen. Bredden halveres for hver gang: 1, 0,5, 0,25 og 0,125.` },
      D`### Hvor mange ganger?
      Etter $n$ halveringer er intervallet $\frac{b-a}{2^n}$ bredt. Fra bredde 1 kommer vi under en tusendel når $2^n>1000$, altså etter 10 halveringer. Hver ekstra riktig desimal koster litt over tre nye halveringer, for $2^3=8$ og $2^4=16$. Det er tregt for hånd. En datamaskin merker det ikke.

      Tilbake til oppvaskmaskinen i kapittel 2. Den kostet 60 000 kroner og sparte 16 000 i året i fem år. Internrenten er den renten $r$ som gjør nåverdien null:

      $$16\,000\cdot\frac{1-(1+r)^{-5}}{r}-60\,000=0$$`,
      { f: kode(["def f(r):", "    return 16000*(1-(1+r)**-5)/r - 60000", "", "a, b = 0.05, 0.15", "n = 0", "while b - a > 0.00001:", "    m = (a + b) / 2", "    if f(a)*f(m) <= 0:", "        b = m", "    else:", "        a = m", "    n = n + 1", "print(n, round((a + b)/2, 4))"], { ut: ["14 0.1043"] }), t: D`Etter 14 halveringer er intervallet smalere enn 0,00001. Internrenten er 10,4 prosent, slik grafen i kapittel 2 viste.` },
      D`Se på linje 8. To tall har motsatt fortegn akkurat når produktet av dem er negativt. Er $f(a)\cdot f(m)\leq 0$, ligger nullpunktet i venstre halvdel, og $m$ blir den nye høyre enden. Ellers ligger det i høyre halvdel. Likhetstegnet er med i tilfelle $m$ treffer nøyaktig.

      ### Forutsetningene er ikke pynt
      Metoden krever to ting, og den advarer deg ikke når de mangler.`,
      { rad: [{ f: graf({ x: [-.6, 4.4], y: [-3.2, 3.2], steg: 1, stegY: 1, h: 210, b: 320, xnavn: "x", ynavn: "", f: [{ f: x => 1 / (x - 2), fra: -.6, til: 1.7, farge: "rod" }, { f: x => 1 / (x - 2), fra: 2.32, til: 4.2, farge: "rod" }] }), t: D`$f(x)=\frac{1}{x-2}$ skifter fortegn i 2, men har ikke noe nullpunkt. Den er ikke kontinuerlig der.` }, { f: graf({ x: [-.6, 4.4], y: [-1.6, 4.8], steg: 1, stegY: 1, h: 210, b: 320, xnavn: "x", ynavn: "", f: [{ f: x => (x - 2) ** 2, fra: -.1, til: 4.1, farge: "bla" }], punkt: [{ x: 2, y: 0, farge: "bla" }] }), t: D`$f(x)=(x-2)^2$ har et nullpunkt i 2, men skifter ikke fortegn. Halvering finner det aldri.` }] },
      { feil: D`«$f(1)$ og $f(5)$ er begge positive, så $f$ har ingen nullpunkter mellom 1 og 5.»`, rett: "Like fortegn i endene sier bare at metoden ikke kan starte der. Grafen kan ha vært nede og snudd, og da er det to nullpunkter, eller fire. Tegn grafen, eller prøv flere startverdier." },
      { tenk: D`Et program med halveringsmetoden stopper når $|f(m)|<0,001$ i stedet for når intervallet er smalt. Når kan det gi et svar langt fra nullpunktet?`, svar: D`Når grafen er svært flat nær aksen. For $f(x)=0,0001(x-5)$ er $|f(m)|<0,001$ allerede når $m$ er ti unna nullpunktet. Bredden på intervallet sier noe om $x$. Verdien av $f$ gjør det ikke alltid.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Vis at $f(x)=x^3+2x-7$ har et nullpunkt mellom 1 og 2. Gjør to halveringer. Hvilket intervall står du igjen med?`, svar: D`$f$ er et polynom og derfor kontinuerlig. $f(1)=-4$ og $f(2)=5$. $f(1,5)=-0,625$, så nullpunktet er mellom 1,5 og 2. $f(1,75)\approx 1,9$ gir intervallet fra 1,5 til 1,75.` },
      { grad: 2, sp: UTEN + D`Et nullpunkt ligger mellom 0 og 8. Hvor mange halveringer må til før intervallet er smalere enn 0,01?`, svar: D`$\frac{8}{2^n}<0,01$ gir $2^n>800$. $2^9=512$ og $2^{10}=1024$, så det må **10** halveringer til.` },
      { grad: 3, sp: D`I programmet for oppvaskmaskinen bytter noen om på linje 9 og 11, så det står $a=m$ først og $b=m$ etterpå. Hva skjer? Får du en feilmelding?`, svar: D`Programmet beholder alltid gal halvdel. Det gir ingen feilmelding og skriver et tall helt i kanten av startintervallet eller et sted uten fortegnsskifte. Kontroller alltid ved å sette svaret inn i $f$.` },
      { grad: 4, sp: MED + D`En maskin koster 40 000 kr og sparer 12 000 kr ved slutten av hvert år i fire år. Vis at internrenten ligger mellom 7 og 8 prosent, og finn den med én desimals nøyaktighet ved halvering.`, svar: D`Nåverdien minus prisen er 647 kr ved 7 % og −254 kr ved 8 %. Ved 7,5 % er den 192, ved 7,75 % −32, ved 7,625 % 80 og ved 7,6875 % 24. Internrenten ligger mellom 7,6875 og 7,75 %, altså **7,7 %**.` },
      { grad: 5, sp: D`Funksjonen $f$ er kontinuerlig, $f(0)=-2$ og $f(8)=5$, og den har tre nullpunkter i intervallet. Forklar hvorfor halveringsmetoden likevel alltid finner ett av dem. Hva avgjør hvilket?`, svar: D`Metoden beholder alltid en halvdel der endene har motsatt fortegn (eller treffer et nullpunkt), så det er alltid minst ett nullpunkt igjen i intervallet. Fortegnene til $f$ i midtpunktene avgjør hvilket. Med andre startverdier kan svaret bli et av de andre.` }
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Newtons metode", ferd: ["m13-newton"], antall: [1, 1, 1, 1, 1], inn: [
      D`Halvering bruker bare fortegnet til $f(m)$. Det er litt sløsing. Verdien sier hvor langt unna aksen vi er, og den deriverte sier hvor bratt det går. Bruker vi begge, kommer vi fram fortere.

      Tenk deg at du står på grafen i tåke og skal ned til havnivå. Du kjenner høyden, og du kjenner hellingen rett under føttene. Det beste gjettet er at bakken fortsetter like bratt. Du går dit den rette linja treffer havet, ser deg om og gjør det samme igjen.`,
      { regel: D`La $f$ være deriverbar. Start med et gjett $x_0$ i nærheten av nullpunktet, og regn ut

        $$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$

        så lenge $f'(x_n)\neq 0$.`, navn: "Newtons metode" },
      D`Formelen er bare tangenten skrevet ut. I punktet $(x_n,f(x_n))$ har den likningen $y-f(x_n)=f'(x_n)(x-x_n)$. Sett $y=0$, og løs for $x$. Der tangenten treffer $x$-aksen, ligger det neste gjettet.`,
      { eks: D`En terning av tre skal romme 20 kubikkdesimeter. Finn siden med tre desimaler uten å bruke rottasten.`, navn: "Siden i en terning", los: [
        D`Siden er nullpunktet til $f(x)=x^3-20$, og $f'(x)=3x^2$. Siden $2,7^3\approx 19,7$, må den være litt under 3. Vi starter i $x_0=3$.`,
        D`$x_1=3-\frac{27-20}{27}=3-0,25926\approx 2,74074$`,
        D`$x_2=2,74074-\frac{2,74074^3-20}{3\cdot 2,74074^2}\approx 2,71467$`,
        D`$x_3\approx 2,71442$, og neste gang endrer ikke de tre første desimalene seg. Siden er **2,714 dm**. Kontroll: $2,714^3\approx 19,99$.`] },
      { f: graf({ x: [2.55, 3.12], y: [-3.8, 9], steg: .1, stegY: 2, h: 270, b: 410, xnavn: "x", ynavn: "", f: [{ f: kub, farge: "bla" }, { f: kubT(3), fra: 2.7407, til: 3.05, farge: "rod" }, { f: kubT(2.74074), fra: 2.71467, til: 2.9, farge: "gronn" }], punkt: [{ x: 3, y: 7, farge: "rod" }, { x: 2.74074, y: kub(2.74074), farge: "gronn" }] }, M => `<path d="M${n1(M.X(2.74074))} ${n1(M.Y(0))}V${n1(M.Y(kub(2.74074)))}" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4"/>` + tx(M.X(3) - 10, M.Y(7) - 6, "x₀", { s: 16, a: "end" }) + tx(M.X(2.755), M.Y(0) - 8, "x₁", { s: 16, a: "start" })), t: D`Den røde tangenten i $x_0=3$ treffer aksen i 2,741. Der starter den grønne. Etter to steg er feilen mindre enn 0,0003.` },
      D`### Hvor fort går det?
      Feilene i eksemplet er 0,29, så 0,026, så 0,00025 og så 0,00000002. Omtrent dobbelt så mange riktige desimaler for hvert steg, når vi først er i nærheten. Halvering trenger mer enn tre steg for hver ny desimal. Prisen er at Newton krever den deriverte, og at metoden ikke gir noe intervall svaret sikkert ligger i.

      ### Den effektive renten
      Nå kan vi hjelpe Ylva. Den **effektive renten** er renten per år når både renters rente og gebyrer er regnet med. Vekstfaktoren per måned er et nullpunkt for

      $$f(x)=98\,500x^{25}$$

      $$-103\,026,33x^{24}+4526,33$$

      Hun gjetter på 2 prosent i måneden, som er altfor mye, og lar programmet gå seks runder.`,
      { f: kode(["L, T = 98500, 4526.33", "", "def f(x):", "    return L*x**25 - (L+T)*x**24 + T", "", "def d(x):", "    return 25*L*x**24 - 24*(L+T)*x**23", "", "x = 1.02", "for i in range(6):", "    x = x - f(x)/d(x)", "    print(i + 1, round(x, 6))", "print(round(x**12, 4))"], { ut: ["1 1.013278", "2 1.009703", "3 1.008276", "4 1.007997", "5 1.007986", "6 1.007986", "1.1002"] }), t: "Månedsrenten er 0,7986 prosent, og den effektive årsrenten er 10,0 prosent." },
      D`Uten gebyrer var den effektive renten $1,006^{12}-1\approx 7,44$ prosent. De små beløpene med liten skrift løfter den til 10,0. Lånet koster $24\cdot 4526,33-98\,500\approx 10\,132$ kroner til sammen, der 2460 er gebyrer.

      «Skriver vi under likevel?» spurte Kasim.

      «Ja», sa Ylva. «Men nå vet vi hva vi skriver under på.»`,
      { feil: D`«Jeg startet i 1,002 og fikk $x=1$. Renten er altså null.»`, rett: D`$x=1$ *er* et nullpunkt, for $98\,500-103\,026,33+4526,33=0$. Det kom inn da vi ganget likningen med $x-1$ for å bli kvitt en brøk, og har ingenting med lånet å gjøre. Newton finner *et* nullpunkt, ikke nødvendigvis det du mente. Kontroller at svaret gir mening.` },
      D`### Når det går galt
      Metoden kan svikte på tre måter. Er $f'(x_n)=0$, er tangenten vannrett og treffer aldri aksen. Er den nesten null, blir du kastet langt av gårde. Og noen ganger peker tangentene feil vei hele tiden. For $f(x)=xe^{-x}$ er det eneste nullpunktet $x=0$. Starter du i $x_0=2$, blir de neste gjettene 4, 5,33, 6,56 og 7,74, og de kommer aldri tilbake.`,
      { f: graf({ x: [-.6, 8.4], y: [-.12, .44], steg: 1, stegY: .1, h: 220, b: 420, xnavn: "x", ynavn: "", f: [{ f: x => x * Math.exp(-x), fra: -.09, til: 8.2, farge: "bla" }, { f: x => 2 * Math.exp(-2) - Math.exp(-2) * (x - 2), fra: 1.2, til: 4, farge: "rod" }, { f: x => 4 * Math.exp(-4) - 3 * Math.exp(-4) * (x - 4), fra: 3.2, til: 5.333, farge: "rod" }], punkt: [{ x: 2, y: 2 * Math.exp(-2), farge: "rod" }, { x: 4, y: 4 * Math.exp(-4), farge: "rod" }] }), t: D`Tangentene til $xe^{-x}$ når vi starter til høyre for toppen. Hvert steg går lenger bort.` },
      { tenk: "Du skal finne et nullpunkt med ti sikre desimaler, og har bare noen få forsøk med Newton før tålmodigheten tar slutt. Hvordan kan de to metodene hjelpe hverandre?", svar: D`Halver et par ganger først, til du har et smalt intervall med fortegnsskifte. Start Newton der. Hopper et gjett ut av intervallet, halverer du en gang til. Mange ferdige programmer gjør omtrent dette.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$f(x)=x^2+x-3$ og $x_0=1$. Finn $x_1$ og $x_2$ som brøker.`, svar: D`$f'(x)=2x+1$. $x_1=1-\frac{-1}{3}=\frac{4}{3}$. $f\left(\frac{4}{3}\right)=\frac{1}{9}$ og $f'\left(\frac{4}{3}\right)=\frac{11}{3}$, så $x_2=\frac{4}{3}-\frac{1}{33}=\frac{43}{33}\approx 1,303$.` },
      { grad: 2, sp: UTEN + D`Vis at Newtons metode på $f(x)=x^2-a$ gir $x_{n+1}=\frac{1}{2}\left(x_n+\frac{a}{x_n}\right)$. Finn $\sqrt{30}$ fra $x_0=5,5$ med ett steg.`, svar: D`$x-\frac{x^2-a}{2x}=\frac{x^2+a}{2x}=\frac{1}{2}\left(x+\frac{a}{x}\right)$. $x_1=\frac{1}{2}\left(5,5+\frac{30}{5,5}\right)\approx 5,4773$ (riktig med fire desimaler: 5,4772).` },
      { grad: 3, sp: MED + D`Løs $e^{-x}=x$ med Newtons metode fra $x_0=0$. Bruk så mange steg som trengs for å få tre sikre desimaler.`, svar: D`$f(x)=x-e^{-x}$, $f'(x)=1+e^{-x}$. $x_1=0,5$, $x_2\approx 0,5663$, $x_3\approx 0,5671$, $x_4\approx 0,5671$. Løsningen er $x\approx 0,567$.` },
      { grad: 4, sp: D`For $f(x)=x^3-3x+5$ er $x_0=1$ et dårlig valg. Hvorfor? Finn et intervall med lengde 1 der nullpunktet må ligge, og velg en bedre startverdi.`, svar: D`$f'(1)=0$, så tangenten er vannrett. $f(-3)=-13$ og $f(-2)=3$, så nullpunktet ligger mellom $-3$ og $-2$. Start for eksempel i $-2,5$ eller $-2$. (Nullpunktet er omtrent $-2,28$.)` },
      { grad: 5, sp: MED + D`En mobil koster 9000 kroner, eller 450 kroner i måneden i 24 måneder. Er $x$ vekstfaktoren per måned, er $f(x)=9000x^{25}-9450x^{24}+450$ null. Vis at $x=1$ er et nullpunkt som ikke har noe med saken å gjøre. Bruk Newton fra $x_0=1,02$ til tallet står stille på fire desimaler, og finn den effektive årsrenten.`, svar: D`$9000-9450+450=0$. $f'(x)=225\,000x^{24}-226\,800x^{23}$. $x_1\approx 1,0163$, $x_2\approx 1,0152$, $x_3\approx 1,0151$ og $x_4\approx 1,0151$. $1,01513^{12}\approx 1,197$, altså omtrent **19,7 prosent** i året.` }
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Test deg selv", km: "KM3126 KM3130", antall: 0, inn: [
      D`Tre metoder, tre forutsetninger: kontinuitet, fortegnsskifte og en derivert som ikke er null. Oppgavene på dette området handler like ofte om å *forklare* en metode som om å bruke den. Kan du si hvorfor hvert steg er der, kan du også rette et program som gjør noe galt.`,
      { tab: [["Spørsmål", "Halvering", "Newton"], ["Trenger", "fortegnsskifte og kontinuitet", "derivert og et godt gjett"], ["Tempo", "omtrent 0,3 desimaler per steg", "dobler antall desimaler nær målet"], ["Garanti", "nullpunktet er i intervallet", "ingen"], ["Svikter når", "grafen bare berører aksen", D`$f'$ er null eller nær null`]], t: "De to metodene for nullpunkter side om side." },
      D`### Les program som en revisor
      Får du et program på papir, må du kjøre det i hodet. Lag en tabell med en kolonne for hver variabel, og fyll ut to eller tre runder. Etterpå spør du hva som ville skjedd med *enklest mulig* tall. Et program som skal finne $\int_0^2x\,dx$, må gi 2. Gjør det ikke det, trenger du ikke prøve det på noe vanskeligere.

      De vanligste feilene er de samme hvert år. Noen glemmer å gange med $\Delta x$. Noen lar løkka gå én gang for mye, så det blir $n+1$ striper. Noen setter startverdien av summen inne i løkka, så den nullstilles hver gang. Og noen lar en while-løkke vente på noe som aldri inntreffer. Ingen av delene gir nødvendigvis en feilmelding.`,
      { eks: D`Programmet skal finne $\int_0^2x^2\,dx$ med trapesmetoden og ti deler, men skriver 2,03. Finn feilen.`, navn: "Finn feilen", f: kode(["def f(x):", "    return x**2", "", "a, b, n = 0, 2, 10", "dx = (b - a) / n", "s = (f(a) + f(b)) / 2", "for i in range(1, n - 1):", "    s = s + f(a + i*dx)", "print(round(s*dx, 2))"], { ut: ["2.03"] }), los: [
        D`Den riktige verdien er $\frac{8}{3}\approx 2,67$. Grafen krummer oppover, så trapesmetoden skal gi litt *mer* enn det. 2,03 er for lite, så noe mangler.`,
        D`Med ti deler er det ni punkter inne i intervallet: $i=1,2,\ldots,9$. «range(1, n - 1)» gir tallene fra 1 til og med 8, for siste tall er aldri med.`,
        D`Den siste høyden, $f(1,8)=3,24$, er glemt. Den er verdt $3,24\cdot 0,2\approx 0,65$, og det er nettopp det som mangler.`,
        "Linje 7 skal være «for i in range(1, n):». Da skriver programmet 2.68."] },
      D`### To metoder i ett program
      Det morsomste skjer når metodene settes sammen. I 5A fant vi at arealet under klokkekurven mellom $-1$ og 1 er 0,6827. Snu spørsmålet: Hvor langt ut må vi gå for å få med 95 prosent av arealet? Vi leter etter en $k$ slik at

      $$\frac{1}{\sqrt{2\pi}}\int_{-k}^{k}e^{-\frac{x^2}{2}}\,dx=0,95$$

      Integralet må regnes ut på nytt for hver $k$ vi prøver. Det tar midtpunktsummen seg av. Arealet vokser når $k$ vokser, så halvering finner svaret.`,
      { f: kode(["from math import exp, sqrt, pi", "", "def areal(k):", "    s, dx = 0, 2*k/200", "    for i in range(200):", "        m = -k + (i + 0.5)*dx", "        s = s + exp(-m**2/2)*dx", "    return s / sqrt(2*pi)", "", "a, b = 0, 5", "while b - a > 0.0001:", "    k = (a + b) / 2", "    if areal(k) > 0.95:", "        b = k", "    else:", "        a = k", "print(round(k, 2))"], { ut: ["1.96"] }), t: "Legg merke til tallet. Det er kanskje det mest brukte tallet i hele statistikken, og du kommer til å se det mange ganger fra kapittel 9 og utover." },
      { tenk: "Hvorfor er det en god idé å la grensene i halveringen være 0 og 5, og ikke 0 og 1? Hva ville programmet skrevet da?", svar: D`Med 0 og 1 er arealet under 0,95 i hele intervallet. Programmet flytter $a$ hver gang og ender på 1.0, uten å si fra om at noe er galt. Startintervallet må inneholde svaret.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Bruk trapesmetoden med to deler på $\int_0^4(x^2+1)\,dx$. Hvor stor er feilen?`, svar: D`$2\cdot\left(\frac{1}{2}+5+\frac{17}{2}\right)=28$. Eksakt er det $\frac{64}{3}+4=\frac{76}{3}$, så feilen er $\frac{8}{3}$.` },
      { grad: 2, sp: UTEN + abc("Hvilken metode ville du valgt, og hvorfor?", D`Et integral av en funksjon du bare har målinger av`, D`En likning der du kjenner et intervall med fortegnsskifte, men ikke kan derivere funksjonen`, D`En likning med et enkelt uttrykk, der du har et godt gjett og vil ha mange desimaler`), svar: svar("trapesmetoden, for den bruker verdiene du har", "halvering", "Newtons metode") },
      { grad: 2, sp: UTEN + "Hva skriver programmet ut? Svar med brøker. Hvilken likning er det i ferd med å løse?", f: kode(["x = 3", "for i in range(2):", "    x = (x + 7/x) / 2", "    print(x)"]), svar: D`$\frac{8}{3}$ og $\frac{127}{48}$. Det er Newtons metode for $x^2-7=0$, så tallene nærmer seg $\sqrt 7\approx 2,6458$.` },
      { grad: 3, sp: D`En tomt ligger mellom en rett vei og en elv. Bredden er målt hver femte meter langs veien: 0, 12, 17, 19, 16, 9 og 0 meter. Finn arealet omtrent. Hva slags elvebredd ville gjort svaret dårlig?`, svar: D`Endene er null, og de andre er til sammen 73 meter. $5\cdot 73=365$ kvadratmeter. Svaret blir dårlig hvis elva har bukter som er smalere enn fem meter, for da faller de mellom målingene.` },
      { grad: 3, sp: UTEN + D`Funksjonen $f(x)=x^4-2$ har et nullpunkt mellom 1 og 2. Finn $x_1$ med Newton fra $x_0=1$. Finn intervallet etter to halveringer.`, svar: D`$x_1=1-\frac{-1}{4}=1,25$. $f(1,5)\approx 3,1>0$ og $f(1,25)\approx 0,44>0$, så intervallet er fra 1 til 1,25.` },
      { grad: 4, sp: MED + D`En tegner har kostnader på 2000 kr i uka før det første bildet er solgt. Overskuddet ved $x$ bilder er $O(x)=300xe^{-0,01x}-50x-2000$ kroner. Hvor mange må hun selge for å gå i null? Bruk Newtons metode fra $x_0=10$.`, svar: D`$O'(x)=300(1-0,01x)e^{-0,01x}-50$. $x_1=10-\frac{214,5}{194,3}\approx 8,90$ og $x_2\approx 8,91$. Hun må selge **9** bilder. Kontroll: $O(8)\approx -185$ og $O(9)\approx 18$.` },
      { grad: 4, sp: D`$f(x)=e^{-x^2}$ er avtagende fra 0 til 1. Forklar at venstresummen er for stor og høyresummen for liten. Hvor mange deler trengs for at forskjellen mellom dem skal være mindre enn 0,001?`, svar: D`I hver stripe er venstre kant høyest og høyre kant lavest. Forskjellen er $\Delta x\cdot(f(0)-f(1))=\frac{1-e^{-1}}{n}$. Den er mindre enn 0,001 når $n>632,1$, altså fra 633 deler.` },
      { grad: 5, sp: D`Se på det siste programmet i dette delkapitlet. Hva må du endre for å finne den $k$ som gir 99 prosent av arealet? Hvorfor kan vi ikke bruke $f(a)\cdot f(m)\leq 0$ direkte på «areal»? Skriv om testen slik at den ligner på den i 5B.`, svar: D`Bytt 0.95 med 0.99 (da blir svaret 2.58). Arealet er alltid positivt og skifter ikke fortegn. Funksjonen $g(k)=\text{areal}(k)-0,95$ gjør det, og testen blir g(a)*g(k) <= 0. Siden $g$ er stigende, er det det samme som å spørre om $g(k)\geq 0$.` }
    ] }
  ],
  sam: [
    D`Kan du ikke antiderivere, kan du legge sammen. **Midtpunktsum** og **trapesmetode** er mye bedre enn venstre- og høyresum: Når antallet deler dobles, blir feilen omtrent en firedel.`,
    D`**Halveringsmetoden** krever at $f$ er kontinuerlig og skifter fortegn. Etter $n$ halveringer er intervallet $\frac{b-a}{2^n}$ bredt.`,
    D`**Newtons metode** følger tangenten til aksen: $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$. Den er rask, men gir ingen garanti.`,
    "Et svar fra et program må kontrolleres: Sett det inn, øk antall steg, og spør om det gir mening.",
    "Den effektive renten på et lån med gebyrer er et nullpunkt, og kan være mye høyere enn renten som står øverst på papiret."],
  samf: graf({ x: [0, 8.6], y: [0, 8.6], steg: 1, stegY: 2, h: 220, b: 400, xnavn: "steg", ynavn: "desimaler", f: [{ f: x => .301 * x, fra: 0, til: 8, farge: "bla", navn: "halvering", navnX: 6.6, ved: 1 }, { f: x => { const e = [.544, 1.58, 3.599, 7.631], i = Math.min(2, Math.floor(x)); return e[i] + (e[i + 1] - e[i]) * (x - i); }, fra: 0, til: 3, farge: "rod", navn: "Newton", navnX: 2.5, ved: 1, dx: -26 }], punkt: [[0, .544], [1, 1.58], [2, 3.599], [3, 7.631]].map(([x, y]) => ({ x, y, farge: "rod" })) }) }
])];
}
