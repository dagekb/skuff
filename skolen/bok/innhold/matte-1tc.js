/* Lærebok: Matte 1T, kapittel 9–10. Se matte-1t.js for figurhjelperne. */
{
const { tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-1t"].hj;
BOKER["matte-1t"].mer = [...(BOKER["matte-1t"].mer || []), () => [
{ navn: "Flere typer funksjoner", laer: [
    "Finne asymptoter til rasjonale funksjoner og forklare hvor de kommer fra",
    "Bruke potensfunksjoner og løse potenslikninger",
    "Beskrive eksponentiell vekst med startverdi og vekstfaktor",
    "Bruke logaritmer til å finne en ukjent eksponent",
    "Avgjøre hvilken type funksjon som passer til en situasjon"],
  inn: [D`Polynomer er snille. De har ingen hull og ingen bratte stup, og langt ute går de rett til værs. Mye i verden oppfører seg annerledes. Prisen per person på en leid buss blir lavere jo flere som er med, men den blir aldri null. Vekten av en fisk vokser mye raskere enn lengden. Et medikament forsvinner fra kroppen, fort i starten og så saktere og saktere.

  Slike sammenhenger har hver sin funksjonstype, med hver sin karakteristiske form. Kjenner du fire eller fem slike former, har du et språk for å beskrive svært mye av det som vokser, krymper og jevner seg ut.`],
  del: [
  { navn: "Rasjonale funksjoner", ferd: ["m11-rasjonale-funksjoner"], inn: [
      D`En klasse leier buss for 9000 kr. I tillegg koster turen 350 kr per person. Er $x$ elever med, blir den samlede prisen $350x+9000$ kroner, og prisen per elev blir

      $$P(x)=\frac{350x+9000}{x}$$

      Dette er en **rasjonal funksjon**: en brøk med polynomer i teller og nevner. Med én elev koster turen 9350 kr. Med 30 elever koster den 650 kr per elev. Med tusen elever ville den kostet 359 kr. Prisen nærmer seg 350 kr, men kommer aldri helt ned, for de 9000 kronene må alltid deles av noen.`,
      { f: graf({ x: [0, 60], y: [0, 1600], steg: 10, stegY: 200, h: 260, xnavn: "elever", ynavn: "kr", f: [{ f: x => 350 + 9000 / x, fra: 7.25, til: 60, navn: "P", navnX: 17, ved: 1 }, { f: () => 350, stiplet: true, farge: "rod" }] }, M => tx(M.X(47), M.Y(350) + 19, "y = 350", { f: "rod", s: 15.5 })), t: D`Prisen per elev. Den stiplede linja $y=350$ er en asymptote.` },
      { regel: D`En **asymptote** er en rett linje som grafen kommer så nær vi vil.

        - En **loddrett asymptote** $x=a$ får vi der nevneren er null og telleren ikke er det.
        - En **vannrett asymptote** $y=b$ får vi når funksjonsverdien nærmer seg $b$ når $x$ blir svært stor, eller svært langt mot minus.`, navn: "Asymptoter" },
      D`### Hvorfor blir det slik?
      Se på $f(x)=\frac{2x+3}{x-1}$. Først det loddrette. Nær $x=1$ er telleren omtrent 5, mens nevneren er nesten null. Og hva er 5 delt på nesten ingenting? Det er noe enormt.`,
      { tab: [["$x$", "$0,9$", "$0,99$", "$0,999$", "$1,001$", "$1,01$", "$1,1$"], [D`$\frac{2x+3}{x-1}$`, "$-48$", "$-498$", "$-4998$", "$5002$", "$502$", "$52$"]], t: D`Til venstre for 1 er nevneren negativ, til høyre er den positiv. Derfor stuper grafen på den ene siden og skyter til værs på den andre.` },
      D`Så det vannrette. For $x=1\,000\,000$ er $f(x)=\frac{2\,000\,003}{999\,999}$. Tallene 3 og 1 betyr nesten ingenting, og brøken er omtrent $\frac{2x}{x}=2$. Enda tydeligere blir det med polynomdivisjonen fra kapittel 8: $(2x+3):(x-1)$ er $2$ med rest $5$, altså

      $$f(x)=2+\frac{5}{x-1}$$

      Når $x$ er stor, er $\frac{5}{x-1}$ nesten null, og $f(x)$ er nesten 2. Omskrivingen viser begge asymptotene i ett blikk.`,
      { eks: D`Finn asymptotene til $f(x)=\frac{2x+3}{x-1}$, og skisser grafen.`, los: [
        D`Nevneren er null når $x=1$, og telleren er da $5\neq 0$. Loddrett asymptote: $x=1$.`,
        D`Forholdet mellom tallene foran $x$ er $\frac{2}{1}$. Vannrett asymptote: $y=2$.`,
        D`Nullpunkt: Brøken er null når *telleren* er null. $2x+3=0$ gir $x=-1,5$. Skjæring med $y$-aksen: $f(0)=\frac{3}{-1}=-3$.`,
        { t: D`Tegn asymptotene stiplet først, så punktene, og til slutt de to delene av grafen:`, f: graf({ x: [-7, 9], y: [-6, 10], stegY: 2, steg: 2, h: 290, f: [{ f: x => 2 + 5 / (x - 1), fra: -7, til: .37, farge: "bla" }, { f: x => 2 + 5 / (x - 1), fra: 1.62, til: 9, farge: "bla", navn: "f", navnX: 3.2, ved: 1 }, { f: () => 2, stiplet: true, farge: "rod" }], linje: [{ x1: 1, y1: -6, x2: 1, y2: 10, farge: "rod", stiplet: true }], punkt: [{ x: -1.5, y: 0, farge: "gronn" }, { x: 0, y: -3, farge: "gronn" }] }, M => tx(M.X(1) + 8, M.Y(-4.6), "x = 1", { f: "rod", s: 15, a: "start" }) + tx(M.X(-5.6), M.Y(2) - 8, "y = 2", { f: "rod", s: 15 })) }] },
      { feil: D`Asymptoten til $\frac{4x}{x+3}$ er 3.`, rett: D`To feil på en gang. Nevneren $x+3$ er null når $x=-3$, ikke 3. Og en asymptote er en **linje**, så den skrives som en likning: $x=-3$. Den vannrette er $y=4$.` },
      D`Er graden i nevneren høyere enn i telleren, vinner nevneren, og den vannrette asymptoten er $y=0$. Er graden høyere i telleren, vokser brøken uten grense, og da finnes det ingen vannrett asymptote.

      Pass også på ordene «og telleren ikke er det» i regelen. I $\frac{x^2-4}{x-2}$ er *både* teller og nevner null når $x=2$. Forkorter vi, får vi $x+2$. Grafen er en rett linje med ett punkt som mangler, og det er ingen asymptote der.`,
      { eks: D`En saftblanding har 2 dl konsentrat i 10 dl ferdig blanding. Du heller i $x$ dl konsentrat til. Finn andelen konsentrat som funksjon av $x$. Når er den 50 %, og hva sier asymptoten?`, los: [
        D`Konsentratet blir $2+x$ og hele blandingen $10+x$ dl: $K(x)=\frac{2+x}{10+x}$, der $x\geq 0$.`,
        D`$\frac{2+x}{10+x}=\frac{1}{2}$ gir $2(2+x)=10+x$, så $x=6$. Du må helle i 6 dl.`,
        D`Vannrett asymptote: $y=\frac{1}{1}=1$, altså 100 %. Uansett hvor mye konsentrat du heller i, blir det igjen litt vann.`,
        D`Den loddrette asymptoten $x=-10$ ligger utenfor definisjonsmengden og har ingen betydning her.`] },
      { tenk: D`Kan en graf krysse sin egen vannrette asymptote? Undersøk $g(x)=\frac{2x}{x^2+1}$ for $x=-10$, $-1$, $0$, $1$ og $10$.`, svar: D`Verdiene er omtrent $-0,2$, $-1$, $0$, $1$ og $0,2$. Asymptoten er $y=0$, og grafen krysser den i origo. Asymptoten sier bare hva som skjer langt ute.` }
    ], oppg: [
      { grad: 2, sp: D`Finn asymptotene og nullpunktet til $f(x)=\frac{6-3x}{x+4}$.`, svar: D`$x=-4$ og $y=-3$. Nullpunktet er $x=2$.` },
      { grad: 4, sp: D`En rasjonal funksjon $f(x)=\frac{ax+b}{x+c}$ har asymptotene $x=2$ og $y=3$ og nullpunktet $x=4$. Finn $a$, $b$ og $c$.`, svar: D`$c=-2$ og $a=3$. $3\cdot 4+b=0$ gir $b=-12$. $f(x)=\frac{3x-12}{x-2}$.` },
      { grad: 5, sp: D`Løs ulikheten $\frac{2x+3}{x-1}>2$ ved å bruke omskrivingen $2+\frac{5}{x-1}$.`, svar: D`Den er sann når $\frac{5}{x-1}>0$, altså når $x>1$. Grafen ligger over asymptoten bare til høyre for $x=1$.` }
    ] },
  { navn: "Potensfunksjoner og potenslikninger", ferd: ["m11-potensfunksjoner"], inn: [
      D`En torsk på 50 cm veier litt over en kilo. Hva veier en på 100 cm? Mange svarer det dobbelte. Men fisken er ikke bare dobbelt så lang. Den er også dobbelt så høy og dobbelt så bred. Da blir den $2\cdot 2\cdot 2=8$ ganger så tung.`,
      { f: F.svg(400, 176, (() => { const kube = (x, y, a, n) => { const d = a * .42, k = a / n, e = d / n; let s = `<path d="M${x} ${y}h${a}v${-a}h${-a}z" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2"/><path d="M${x} ${y - a}l${d} ${-d}h${a}l${-d} ${d}z" fill="${FARGE.bla}" fill-opacity=".14" stroke="${FARGE.ink}" stroke-width="2"/><path d="M${x + a} ${y}l${d} ${-d}v${-a}l${-d} ${d}z" fill="${FARGE.bla}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="2"/>`; for (let i = 1; i < n; i++) s += [[x + i * k, y, 0, -a], [x, y - i * k, a, 0], [x + i * k, y - a, d, -d], [x + i * e, y - a - i * e, a, 0], [x + a + i * e, y - i * e, 0, -a], [x + a, y - i * k, d, -d]].map(q => F.linje(q[0], q[1], q[0] + q[2], q[1] + q[3], { b: 1.4 })).join(""); return s; }; return kube(50, 138, 46, 1) + kube(220, 138, 92, 2) + F.tx(73, 164, "side 1, volum 1", { s: 14.5 }) + F.tx(280, 164, "side 2, volum 8", { s: 14.5 }); })(), { alt: "To terninger, den ene med dobbelt så lang side", maks: 460 }), t: D`Dobbelt så lang side gir $2^2=4$ ganger så stor sideflate og $2^3=8$ ganger så stort volum.` },
      { regel: D`En **potensfunksjon** har formen $f(x)=a\cdot x^b$. Den ukjente står i **grunntallet**, og eksponenten er et fast tall.

        Når $x$ ganges med $k$, ganges $f(x)$ med $k^b$.`, navn: "Potensfunksjon" },
      D`Den siste setningen er lett å bevise: $f(kx)=a(kx)^b=a\cdot k^b\cdot x^b=k^b\cdot f(x)$. Den er hele poenget med potensfunksjoner. Dobler du $x$, blir svaret *alltid* $2^b$ ganger så stort, uansett hvor du begynner.`,
      { f: graf({ x: [0, 5], y: [0, 6], h: 280, f: [{ f: x => x * x, fra: 0, til: 2.45, navn: "b = 2", navnX: 2.1, ved: 1 }, { f: x => Math.sqrt(x), fra: 0, til: 5, navn: "b = ½", navnX: 4, ved: 1 }, { f: x => 1 / x, fra: .167, til: 5, navn: "b = −1", navnX: 3.7, ved: 1, dy: -2 }], punkt: [{ x: 1, y: 1, farge: "rod" }] }), t: D`$f(x)=x^b$ for tre verdier av $b$. Alle går gjennom $(1, 1)$, for $1^b=1$.` },
      { tab: [["Eksponenten", "Formen når $x>0$", "Eksempel"], [D`$b>1$`, "Stiger brattere og brattere", D`Vekten av en fisk, $b=3$`], [D`$b=1$`, "Rett linje gjennom origo: proporsjonalitet", D`Pris og antall kilo`], [D`$0<b<1$`, "Stiger, men flater ut", D`Svingetiden til en pendel, $b=\frac{1}{2}$`], [D`$b=-1$`, "Synker mot null: omvendt proporsjonalitet", D`Tid og fart på en fast strekning`]], t: "Når $a$ er positiv, bestemmer eksponenten formen." },
      D`Regelen om lengde, areal og volum forklarer mye i naturen. Gjør vi et dyr dobbelt så høyt uten å endre fasongen, blir vekten åtte ganger så stor. Men tverrsnittet av beina, som skal bære vekten, blir bare fire ganger så stort. Derfor har elefanter mye tykkere bein i forhold til høyden enn antiloper har. En mus forstørret til elefant ville knekt beina.

      ### Potenslikninger
      En **potenslikning** har den ukjente i grunntallet, som $x^3=125$. Få potensen alene, og gjør så det motsatte av å opphøye: ta roten, eller opphøy begge sider i den omvendte eksponenten.`,
      { eks: D`Løs likningene **a)** $\;2x^3=250$ $\quad$ **b)** $\;x^4=81$ $\quad$ **c)** $\;x^6=-1$ $\quad$ **d)** $\;x^{\frac{3}{2}}=27$ for $x>0$.`, los: [
        D`**a)** $x^3=125$ gir $x=\sqrt[3]{125}=5$. Bare én løsning, for et negativt tall i tredje er negativt.`,
        D`**b)** $x=\pm\sqrt[4]{81}=\pm 3$. Med en jevn eksponent er det to løsninger, for minustegnene opphever hverandre.`,
        D`**c)** Ingen løsning. En jevn potens er aldri negativ.`,
        D`**d)** Opphøy begge sider i $\frac{2}{3}$, for $\frac{3}{2}\cdot\frac{2}{3}=1$: $x=27^{\frac{2}{3}}=(\sqrt[3]{27})^2=9$.`] },
      { feil: D`$x^3=27$ gir $x=27:3=9$.`, rett: D`$9^3=729$. Å dele på 3 er det motsatte av å *gange* med 3. Det motsatte av å opphøye i tredje er å ta tredjeroten: $x=3$.` },
      { eks: D`For fisk i vanlig god form regner fiskere ofte med at vekten er $m(L)=0,01L^3$ gram, der $L$ er lengden i cm. Hvor lang er en torsk på 8 kg?`, los: [
        D`Gjør om til gram: $0,01L^3=8000$.`,
        D`Del på 0,01: $L^3=800\,000$.`,
        D`$L=\sqrt[3]{800\,000}\approx 92,8$. Torsken er omtrent 93 cm lang.`,
        D`Kontroll av størrelsen: $m(50)=0,01\cdot 125\,000=1250$ g, og en på 100 cm veier 10 kg. Da er 93 cm rimelig.`] },
      { eks: D`Biologen Max Kleiber undersøkte på 1930- og 1940-tallet hvor mye energi dyr bruker. Et pattedyr på $M$ kg bruker i hvile omtrent $E(M)=70\cdot M^{0,75}$ kcal i døgnet. Sammenlikn en mus på 20 g med en elefant på 4000 kg.`, los: [
        D`Mus: $E(0,02)=70\cdot 0,02^{0,75}\approx 3,7$ kcal. Elefant: $E(4000)=70\cdot 4000^{0,75}\approx 35\,200$ kcal.`,
        D`Per kilo bruker musa $\frac{3,7}{0,02}\approx 190$ kcal, elefanten $\frac{35\,200}{4000}\approx 9$ kcal.`,
        D`Eksponenten er under 1. Derfor vokser energibruken saktere enn vekten, og små dyr må spise nesten hele tiden.`] },
      { eks: D`Grafen til en potensfunksjon går gjennom $(1, 3)$ og $(4, 24)$. Finn funksjonen.`, los: [
        D`$f(1)=a\cdot 1^b=a$. Altså er $a=3$.`,
        D`$f(4)=3\cdot 4^b=24$ gir $4^b=8$.`,
        D`Skriv begge med grunntall 2: $2^{2b}=2^3$, så $b=\frac{3}{2}$.`,
        D`$f(x)=3x^{\frac{3}{2}}$. Kontroll: $3\cdot(\sqrt{4})^3=3\cdot 8=24$.`] },
      { tenk: D`En pizza med diameter 30 cm koster 150 kr. Hva burde en på 40 cm koste hvis prisen følger arealet?`, svar: D`Arealet er proporsjonalt med diameteren i andre: $\left(\frac{40}{30}\right)^2\approx 1,78$. Prisen blir omtrent 267 kr.` }
    ], oppg: [
      { grad: 2, sp: D`En modell av et fly er i målestokk 1 : 50. Hvor mange ganger så stort er arealet av vingene på det virkelige flyet? Og volumet av kroppen?`, svar: D`$50^2=2500$ ganger så stort areal og $50^3=125\,000$ ganger så stort volum.` },
      { grad: 4, sp: D`Effekten fra en vindturbin er proporsjonal med vindfarten i tredje. Hvor mange prosent øker effekten når vinden øker fra 8 til 10 m/s?`, svar: D`$\left(\frac{10}{8}\right)^3=1,25^3\approx 1,95$. Effekten øker med ca. 95 %, altså nesten en dobling.` },
      { grad: 5, sp: D`En ballong blåses opp til volumet er doblet. Hvor mange prosent øker radien, og hvor mange prosent øker overflaten?`, svar: D`Radien ganges med $2^{\frac{1}{3}}\approx 1,26$, altså 26 %. Overflaten ganges med $2^{\frac{2}{3}}\approx 1,59$, altså 59 %.` }
    ] },
  { navn: "Eksponentialfunksjoner", ferd: ["m11-eksponential"], inn: [
      D`Husker du riskornene på sjakkbrettet i kapittel 1? Ett korn på den første ruta, to på den andre, og så dobbelt så mange for hver rute. I fortellingen ler kongen av den beskjedne bønnen. Han slutter å le når kornene skal telles opp. På den siste ruta alene skal det ligge $2^{63}$ korn, over ni trillioner.

      Kongen tenkte lineært. Han så for seg at det skulle komme *noen flere* korn hver gang. Men antallet ble *ganget* med det samme for hvert steg, og det er noe helt annet.`,
      { regel: D`En **eksponentialfunksjon** har formen

        $$f(x)=a\cdot b^x$$

        $a$ er **startverdien**, fordi $f(0)=a\cdot b^0=a$. Tallet $b$ er positivt og kalles **vekstfaktoren**. For hvert steg på 1 ganges verdien med $b$.`, navn: "Eksponentialfunksjon" },
      D`Vekstfaktoren kjenner du fra kapittel 2. Øker noe med 7 % per år, er $b=1,07$. Minker det med 7 %, er $b=0,93$. Nå er det nye at $x$ kan være et hvilket som helst tall, også 2,5 år eller $-3$ år. Et negativt tall betyr at vi regner bakover i tid.`,
      { rad: [
        { f: graf({ x: [-1, 8], y: [0, 500], steg: 2, stegY: 100, b: 320, h: 250, f: [{ f: x => 100 * 1.2 ** x, navn: "100 · 1,2ˣ", navnX: 5.5, ved: 1 }, { f: x => 100 + 20 * x, navn: "100 + 20x", navnX: 5.6, ved: -1 }] }), t: "Vekst med 20 % og med 20 hver gang" },
        { f: graf({ x: [-1, 8], y: [0, 500], steg: 2, stegY: 100, b: 320, h: 250, f: [{ f: x => 400 * .7 ** x, navn: "400 · 0,7ˣ", navnX: 2.1, ved: 1 }] }), t: D`Vekstfaktor under 1: grafen synker mot $y=0$` }] },
      D`Legg merke til to ting. Den eksponentielle grafen starter roligere enn vi venter, og så løper den fra linja. Og når vekstfaktoren er under 1, blir verdien aldri null, for et positivt tall ganget med 0,7 er fortsatt positivt. $x$-aksen er en vannrett asymptote.

      ### Tre typer vekst som ligner
      Ser du en tabell med måltall, kan du ofte avgjøre typen med enkel regning:`,
      { tab: [["Type", "Uttrykk", "Kjennetegn i en tabell med faste steg"], ["Lineær", D`$ax+b$`, D`**Differansen** er den samme hver gang`], ["Eksponentiell", D`$a\cdot b^x$`, D`**Forholdet** mellom et tall og det forrige er det samme`], ["Potens", D`$a\cdot x^b$`, D`Dobles $x$, ganges verdien alltid med det samme`]], t: "Lineær: legg til. Eksponentiell: gang med." },
      { feil: D`$f(x)=x^2$ er eksponentiell fordi den vokser så fort.`, rett: D`Se på hvor $x$ står. I $x^2$ står den i grunntallet, og det er en potensfunksjon. I $2^x$ står den i eksponenten. For $x=20$ er $x^2=400$, mens $2^x=1\,048\,576$.` },
      { eks: D`En bil koster 420 000 kr og taper 15 % av verdien hvert år. Sett opp en modell, og finn verdien etter 5 år.`, los: [
        D`Vekstfaktoren er $1-0,15=0,85$. Startverdien er 420 000. $V(x)=420\,000\cdot 0,85^x$.`,
        D`$V(5)=420\,000\cdot 0,85^5\approx 186\,000$. Etter 5 år er bilen verdt omtrent 186 000 kr.`,
        D`Det første året tapte den 63 000 kr. Det femte året tapte den $V(4)-V(5)\approx 219\,000-186\,000=33\,000$ kr. Prosenten er den samme, men kronene blir færre.`] },
      D`### Å finne vekstfaktoren
      Ofte kjenner vi to målinger og ikke prosenten. Da setter vi opp en likning. Den ukjente er grunntallet, så det blir en potenslikning.`,
      { eks: D`En kommune hadde 8000 innbyggere i 2015 og 9200 i 2023. Hva var den gjennomsnittlige prosentvise veksten per år?`, los: [
        D`Fra 2015 til 2023 er det 8 år: $8000\cdot b^8=9200$.`,
        D`$b^8=1,15$, så $b=1,15^{\frac{1}{8}}\approx 1,0176$.`,
        D`Veksten var omtrent 1,8 % per år. Å dele 15 % på 8 gir 1,875 %, og det er litt for mye. Grunnen er at hver ny prosent regnes av et større tall.`] },
      { eks: D`Halveringstiden til koffein i kroppen er omtrent 5 timer hos mange voksne. Du drikker en kopp kaffe med 90 mg koffein klokka 16. Hvor mye er igjen klokka 24?`, los: [
        D`Etter $t$ timer har mengden halvert seg $\frac{t}{5}$ ganger: $K(t)=90\cdot 0,5^{\frac{t}{5}}$.`,
        D`$K(8)=90\cdot 0,5^{1,6}\approx 30$. Ved midnatt er omtrent en tredel igjen, 30 mg.`,
        D`Vekstfaktoren per time er $0,5^{\frac{1}{5}}\approx 0,871$. Mengden synker altså med ca. 13 % i timen, og vi kunne skrevet $K(t)=90\cdot 0,871^t$.`] },
      D`### Når noe nærmer seg et annet tall enn null
      En kopp te på 85 °C i et rom på 20 °C blir ikke null grader. Det er *forskjellen* mellom teen og rommet, 65 grader, som krymper eksponentielt. Da skriver vi for eksempel $T(t)=20+65\cdot 0,96^t$, der $t$ er minutter. Asymptoten er $y=20$, altså romtemperaturen. Teen kommer så nær den vi vil, men ikke under.`,
      { tenk: D`En dam har vannliljer som dobler arealet hver dag. Etter 30 dager er dammen helt dekket. Når var den halvt dekket? Når var den dekket med omtrent 3 %?`, svar: D`Halvt dekket etter 29 dager. $0,5^5\approx 0,031$, så 3 % var dekket etter 25 dager. Fem dager før slutten så det altså nesten tomt ut.` }
    ], oppg: [
      { grad: 2, sp: abc(D`Avgjør om tabellene viser lineær eller eksponentiell vekst, og finn uttrykket. $x$ er 0, 1, 2 og 3.`, D`5, 8, 11, 14`, D`5, 10, 20, 40`, D`800, 600, 450, 337,5`), svar: svar(D`Lineær: $3x+5$`, D`Eksponentiell: $5\cdot 2^x$`, D`Eksponentiell: $800\cdot 0,75^x$`) },
      { grad: 4, sp: D`En eksponentialfunksjon har $f(2)=45$ og $f(4)=405$. Finn uttrykket.`, svar: D`$b^2=\frac{405}{45}=9$ gir $b=3$. $a\cdot 9=45$ gir $a=5$. $f(x)=5\cdot 3^x$.` },
      { grad: 5, sp: D`Vis at når $f(x)=a\cdot b^x$, så er $\frac{f(x+h)}{f(x)}$ det samme for alle $x$. Forklar med ord hva det betyr.`, linjer: 4, svar: D`$\frac{a\cdot b^{x+h}}{a\cdot b^x}=b^h$, som ikke inneholder $x$. På like lange tidsrom ganges verdien alltid med det samme tallet, uansett når vi begynner. Derfor har en eksponentialfunksjon en fast doblingstid.` }
    ] },
  { navn: "Logaritmer", ferd: ["m11-logaritmer"], inn: [
      D`Når er 1000 kr blitt til 2000 kr hvis renten er 4 % per år? Vi må løse $1,04^x=2$. Den ukjente står i eksponenten, og der hjelper verken røtter eller abc-formelen. Vi trenger en ny regneart som svarer på spørsmålet: «Hvilken eksponent gir dette tallet?»`,
      { regel: D`**Logaritmen** til et positivt tall $a$ er den eksponenten vi må opphøye 10 i for å få $a$:

        $$10^{\lg a}=a$$`, navn: "Hva en logaritme er" },
      D`Altså er $\lg 1000=3$ fordi $10^3=1000$, og $\lg 0,01=-2$ fordi $10^{-2}=0,01$. For tall imellom må vi bruke kalkulator: $\lg 500\approx 2,70$. Det er rimelig, for 500 ligger mellom 100 og 1000. Vi kan ikke ta logaritmen av null eller negative tall, for 10 opphøyd i noe er alltid positivt.

      På kalkulatoren heter tasten LOG eller lg. I CAS og Python må du passe på, for der kan «log» bety en logaritme med et annet grunntall.`,
      { f: F.svg(470, 126, (() => { const X = e => 26 + (e + 8) * 27; let s = F.linje(8, 62, 464, 62, { b: 2, pil: true }); for (let e = -8; e <= 7; e++) s += F.linje(X(e), 56, X(e), 68, { b: 1.8 }) + (e % 2 ? "" : F.tx(X(e), 87, "10", { s: 13, a: "end" }) + F.tx(X(e) + 1, 80, String(e).replace("-", "−"), { s: 10, a: "start" })); [[-7, "virus", 0], [-4.1, "hårstrå", 0], [-2.3, "maur", 0], [.23, "menneske", 0], [3.39, "Galdhøpiggen", 0], [7.1, "jorda", 1]].forEach(([e, t, l, an, dx]) => { s += `<circle cx="${X(e)}" cy="62" r="5" fill="${FARGE.rod}" stroke="#1d1a2f" stroke-width="1.5"/>` + F.linje(X(e), 55, X(e), l ? 42 : 28, { b: 1.2, f: "rod" }) + F.tx(X(e) + (dx || 0), l ? 37 : 22, t, { s: 13.5, f: "rod", a: an || (e > 6 ? "end" : "middle") }); }); return s + F.tx(235, 116, "meter", { s: 14 }); })(), { alt: "Logaritmisk skala i meter", maks: 560 }), t: D`Lengder på en logaritmisk skala. Hvert steg er en tidobling, så virus og jordkloden får plass på samme linje.` },
      D`### Regnereglene kommer fra potensene
      En logaritme *er* en eksponent. Derfor må reglene ligne på potensreglene.`,
      { regel: D`For positive tall $a$ og $b$:

        $$\lg(a\cdot b)=\lg a+\lg b\qquad \lg\frac{a}{b}=\lg a-\lg b\qquad \lg a^x=x\cdot\lg a$$`, navn: "Logaritmereglene" },
      D`**Bevis for den første.** Vi skriver begge tallene som potenser av 10, og det kan vi alltid: $a=10^{\lg a}$ og $b=10^{\lg b}$. Når vi ganger potenser, legger vi sammen eksponentene:

      $$a\cdot b=10^{\lg a}\cdot 10^{\lg b}=10^{\lg a+\lg b}$$

      Altså er $\lg a+\lg b$ den eksponenten 10 må ha for å gi $a\cdot b$. Men det er jo definisjonen av $\lg(a\cdot b)$. Den andre regelen vises på samme måte med deling.

      **Bevis for den siste.** $a^x=(10^{\lg a})^x=10^{x\cdot\lg a}$. Eksponenten er $x\cdot\lg a$, og dermed er $\lg a^x=x\cdot\lg a$.

      Den siste regelen er den nyttigste. Den flytter den ukjente *ned* fra eksponenten, der vi kan få tak i den.`,
      { eks: D`Løs likningen $3\cdot 2^x=60$.`, los: [
        D`Få potensen alene først: $2^x=20$. (Å gange $3\cdot 2$ til 6 er galt, for bare 2-tallet er opphøyd i $x$.)`,
        D`To like store positive tall har samme logaritme: $\lg 2^x=\lg 20$.`,
        D`Flytt eksponenten ned: $x\cdot\lg 2=\lg 20$.`,
        D`Del på tallet $\lg 2$: $x=\frac{\lg 20}{\lg 2}\approx 4,32$. Kontroll: $3\cdot 2^{4,32}\approx 59,9$.`] },
      { eks: D`Hvor lang tid tar det før 1000 kr er blitt 2000 kr med 4 % rente per år? Hva om startbeløpet var 50 000 kr og vi ventet på 100 000?`, los: [
        D`$1000\cdot 1,04^x=2000$ gir $1,04^x=2$.`,
        D`$x=\frac{\lg 2}{\lg 1,04}\approx 17,7$. Det tar nesten 18 år.`,
        D`Med 50 000 blir likningen etter deling den samme, $1,04^x=2$. **Doblingstiden** avhenger bare av vekstfaktoren.`] },
      { feil: D`$\frac{\lg 20}{\lg 2}=\lg 10=1$`, rett: D`Regelen sier at $\lg 20-\lg 2=\lg\frac{20}{2}$. En brøk *av* logaritmer er noe annet: $\frac{\lg 20}{\lg 2}\approx\frac{1,301}{0,301}\approx 4,32$. Heller ikke $\lg(a+b)$ kan deles opp.` },
      { eks: D`I levende vesener er andelen karbon-14 omtrent konstant. Når de dør, halveres den hvert 5730. år. Ismannen Ötzi ble funnet i en isbre i Alpene i 1991, og målinger viste at han hadde omtrent 57 % igjen. Hvor lenge er det siden han levde?`, los: [
        D`Andelen etter $t$ år er $0,5^{\frac{t}{5730}}$. Vi løser $0,5^{\frac{t}{5730}}=0,57$.`,
        D`Ta logaritmen: $\frac{t}{5730}\cdot\lg 0,5=\lg 0,57$.`,
        D`$t=5730\cdot\frac{\lg 0,57}{\lg 0,5}\approx 4650$ år.`,
        D`Modellen bygger på at andelen i lufta alltid har vært den samme. Det har den ikke. Forskerne retter svaret med treringer der de kjenner alderen, og kommer til omtrent 5300 år. Ötzi levde altså før pyramidene i Egypt ble bygd.`] },
      D`### Når den ukjente står inne i logaritmen
      Da går vi motsatt vei: Få logaritmen alene, og bruk begge sider som eksponent for 10.`,
      { eks: D`Løs likningene **a)** $\;2\lg x+1=7$ $\quad$ **b)** $\;\lg x+\lg(x-15)=2$.`, los: [
        D`**a)** $2\lg x=6$, så $\lg x=3$ og $x=10^3=1000$.`,
        D`**b)** Slå sammen med den første regelen: $\lg\left(x(x-15)\right)=2$. Da er $x(x-15)=10^2=100$.`,
        D`$x^2-15x-100=0$ gir $(x-20)(x+5)=0$, så $x=20$ eller $x=-5$.`,
        D`Kontroll: $\lg(-5)$ finnes ikke, så $x=-5$ er en falsk løsning. $x=20$ gir $\lg 20+\lg 5=\lg 100=2$. Svaret er $x=20$.`] },
      { visste: D`Skotten John Napier ga ut de første logaritmetabellene i 1614. De gjorde ganging om til pluss, og sparte astronomene for måneder med regning. I over 350 år, helt til lommeregneren kom på 1970-tallet, hadde ingeniører og skoleelever tabeller eller regnestaver som bygde på logaritmer.` },
      { tenk: D`$\lg 2\approx 0,30$ og $\lg 3\approx 0,48$. Finn $\lg 6$, $\lg 8$, $\lg 20$ og $\lg 1,5$ uten kalkulator.`, svar: D`$\lg 6\approx 0,78$, $\lg 8=3\lg 2\approx 0,90$, $\lg 20=\lg 2+1\approx 1,30$ og $\lg 1,5=\lg 3-\lg 2\approx 0,18$.` }
    ], oppg: [
      { grad: 2, sp: D`Mellom hvilke to hele tall ligger $\lg 7350$? Hvor mange siffer har et helt tall når logaritmen til tallet er 8,4?`, svar: D`Mellom 3 og 4, for $10^3<7350<10^4$. Tallet ligger mellom $10^8$ og $10^9$ og har 9 siffer.` },
      { grad: 4, sp: D`Lydnivået i desibel er $L=10\cdot\lg\frac{I}{I_0}$, der $I$ er lydintensiteten og $I_0$ er et fast tall. Hvor mange desibel øker nivået når intensiteten dobles?`, svar: D`$10\lg\frac{2I}{I_0}-10\lg\frac{I}{I_0}=10\lg 2\approx 3$. Nivået øker med 3 dB, uansett hvor høyt det var.` },
      { grad: 5, sp: D`Løs ulikheten $0,9^x<0,5$. Hvorfor må tegnet snus underveis?`, svar: D`$x\cdot\lg 0,9<\lg 0,5$. $\lg 0,9\approx -0,046$ er negativ, så tegnet snus når vi deler: $x>\frac{\lg 0,5}{\lg 0,9}\approx 6,58$.` }
    ] },
  { navn: "Test deg selv", km: "KM12768 KM12755 KM12757", inn: [
      D`Nå har du møtt alle funksjonstypene i 1T. Mange oppgaver begynner med at du må velge type selv, og valget avgjør hele resten. Spør deg hva som skjer når $x$ blir stor. Vokser funksjonen uten grense? Flater den ut? Nærmer den seg en linje? Tabellen samler det viktigste.`,
      { tab: [["Type", "Uttrykk", "Langt til høyre", "Likningen løses med"], ["Polynom", D`$ax^n+…$`, "Opp eller ned, leddet av høyest grad bestemmer", "Faktorisering, abc-formelen"], ["Rasjonal", D`$\frac{ax+b}{cx+d}$`, D`Nærmer seg $y=\frac{a}{c}$`, "Gang med fellesnevner"], ["Potens", D`$a\cdot x^b$`, D`Opp når $b>0$, mot null når $b<0$`, "Rot"], ["Eksponential", D`$a\cdot b^x$`, D`Opp når $b>1$, mot null når $b<1$`, "Logaritme"]], t: "Fire funksjonstyper" },
      { eks: D`Tre størrelser er målt for $x=1$, $2$ og $4$. Hvilken type passer: lineær, potens eller eksponential? **A**: 6, 12, 48. **B**: 6, 12, 24. **C**: 6, 24, 96.`, navn: "Finn funksjonstypen", los: [
        D`Stegene er ikke like lange (fra 2 til 4 er det *to* steg), så vi må være nøye.`,
        D`**B**: Når $x$ dobles, dobles verdien hver gang. $2^b=2$ gir $b=1$. Det er $6x$, en potensfunksjon som også er lineær.`,
        D`**C**: Når $x$ dobles, ganges verdien med 4 hver gang. $2^b=4$ gir $b=2$. Funksjonen er $6x^2$.`,
        D`**A**: Fra 1 til 2 ganges det med 2, fra 2 til 4 med $4=2^2$. Det er en fast vekstfaktor på 2 per steg: $3\cdot 2^x$. Kontroll: $3\cdot 2^4=48$.`] },
      { eks: D`Klokka 8 er det 2000 bakterier i en skål, og klokka 11 er det 5400. Veksten er eksponentiell. Finn en modell, og finn når antallet passerer 100 000.`, navn: "Modell med to målinger", los: [
        D`La $x$ være timer etter klokka 8. $N(x)=2000\cdot b^x$ og $N(3)=5400$ gir $b^3=2,7$.`,
        D`$b=\sqrt[3]{2,7}\approx 1,392$. Veksten er omtrent 39 % i timen.`,
        D`$2000\cdot 1,392^x=100\,000$ gir $1,392^x=50$ og $x=\frac{\lg 50}{\lg 1,392}\approx 11,8$.`,
        D`11,8 timer etter klokka 8 er litt før klokka 20 samme kveld.`,
        D`Modellen kan ikke gjelde lenge. Etter tre døgn ville den gitt over 40 billioner bakterier, men næringen i skåla tar slutt lenge før det.`] },
      { f: graf({ x: [0, 14], y: [0, 140], steg: 2, stegY: 20, h: 240, xnavn: "timer", ynavn: "tusen", f: [{ f: x => 2 * 1.392 ** x, navn: "N", navnX: 9.5, ved: 1 }, { f: () => 100, stiplet: true, farge: "graa" }], punkt: [{ x: 11.83, y: 100, farge: "rod" }] }, M => tx(M.X(11.83) - 12, M.Y(100) - 10, "(11,8; 100)", { f: "rod", s: 15, a: "end" })), t: "Grafisk kontroll: Kurven krysser 100 tusen etter omtrent 11,8 timer." },
      D`### Ha dette i hodet
      Ved regning med eksponentialfunksjoner er det lett å avrunde for tidlig. Setter du inn 1,39 i stedet for 1,3925 i eksemplet over, blir svaret noe feil, og etter mange steg kan feilen bli stor. Behold flere desimaler underveis, eller bruk uttrykket $\sqrt[3]{2,7}$ helt til slutt. Avrund først når du svarer.

      Husk også at $x$ må få en tydelig betydning. «Antall timer etter klokka 8» er presist. «Tiden» er det ikke. Sensorer trekker ofte for slike ting, og verre: Du kan selv komme til å tolke svaret galt.

      Kontroller med graf når du kan. Skjæringspunktet mellom $y=N(x)$ og $y=100\,000$ skal gi samme svar som logaritmene. Gjør det ikke det, er det lurt å se på innskrivingen først. Den vanligste feilen er en glemt parentes i eksponenten.

      Legg til slutt merke til hvordan verktøyene henger sammen. En potenslikning har den ukjente nede, og da tar vi roten. En eksponentiallikning har den ukjente oppe, og da tar vi logaritmen. Er du i tvil, still deg spørsmålet: Hvor står $x$?

      Til slutt et råd om begrunnelser. Får du spørsmål om hvorfor du valgte en eksponentiell modell, holder det ikke å skrive at grafen ser slik ut. Vis til situasjonen: Størrelsen endrer seg med en fast prosent, eller forholdet mellom målingene er omtrent det samme. Det er slike setninger som viser at du har forstått.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn asymptotene til $f(x)=\frac{4x-1}{2x+6}$.`, svar: D`$x=-3$ og $y=2$` },
      { grad: 1, sp: UTEN + abc("Løs likningene.", D`$x^3=64$`, D`$2^x=64$`, D`$\lg x=-1$`), svar: svar(D`$x=4$`, D`$x=6$`, D`$x=0,1$`) },
      { grad: 2, sp: UTEN + D`Skriv så enkelt som mulig: $\lg 40+\lg 5-\lg 2$.`, svar: D`$\lg\frac{40\cdot 5}{2}=\lg 100=2$` },
      { grad: 2, sp: MED + D`En ulvebestand er på 850 dyr og minker med 6 % per år. Sett opp en modell og finn når det er under 500.`, svar: D`$850\cdot 0,94^x=500$ gir $x=\frac{\lg\frac{500}{850}}{\lg 0,94}\approx 8,6$. Etter knapt 9 år.` },
      { grad: 3, sp: UTEN + D`En potensfunksjon har $f(2)=12$ og $f(4)=48$. Finn uttrykket.`, svar: D`Doblet $x$ gir 4 ganger så stor verdi, så $b=2$. $a\cdot 4=12$ gir $a=3$. $f(x)=3x^2$.` },
      { grad: 3, sp: MED + D`En sum på 60 000 kr vokste til 81 000 kr på 7 år. Hva var den årlige renten i gjennomsnitt?`, svar: D`$b=1,35^{\frac{1}{7}}\approx 1,0438$. Omtrent 4,4 % per år.` },
      { grad: 4, sp: UTEN + D`Løs likningen $\lg(x+6)=2\lg x$.`, svar: D`$x+6=x^2$ gir $x=3$ eller $x=-2$. $\lg(-2)$ finnes ikke, så $x=3$.` },
      { grad: 4, sp: MED + abc(D`Et verksted har 45 000 kr i faste kostnader i måneden, og 120 kr per produsert lampe.`, D`Finn et uttrykk $E(x)$ for kostnaden per lampe når det lages $x$ lamper.`, D`Hvor mange må lages for at kostnaden per lampe skal bli under 200 kr?`, D`Hva er den vannrette asymptoten, og hva betyr den?`), bred: true, svar: svar(D`$E(x)=\frac{120x+45\,000}{x}$`, D`$\frac{45\,000}{x}<80$ gir $x>562,5$, altså minst 563 lamper.`, D`$y=120$. Kostnaden per lampe kan ikke komme ned i 120 kr.`) },
      { grad: 5, sp: UTEN + D`Løs likningen $10^{2x}-7\cdot 10^x+10=0$. Tips: Sett $u=10^x$.`, svar: D`$u^2-7u+10=0$ gir $u=2$ eller $u=5$. Da er $x=\lg 2$ eller $x=\lg 5$.` },
      { grad: 5, sp: MED + D`En by har 90 000 innbyggere og vokser med 1,2 % per år. En annen har 120 000 og minker med 0,8 % per år. Når er de like store, og hvor mange bor det da i hver?`, svar: D`$90\,000\cdot 1,012^x=120\,000\cdot 0,992^x$ gir $\left(\frac{1,012}{0,992}\right)^x=\frac{4}{3}$, så $x=\frac{\lg\frac{4}{3}}{\lg\frac{1,012}{0,992}}\approx 14,4$ år. Da bor det ca. 106 900 i hver.` }
    ] }
  ],
  sam: [
    D`Rasjonal funksjon: brøk med polynomer. Loddrett asymptote der nevneren er null og telleren ikke er det. Vannrett asymptote finner vi ved å tenke på svært store $x$.`,
    D`Potensfunksjon $a\cdot x^b$: $x$ står i grunntallet. Ganges $x$ med $k$, ganges verdien med $k^b$.`,
    D`Potenslikning: få potensen alene og ta roten. Jevn eksponent kan gi to løsninger.`,
    D`Eksponentialfunksjon $a\cdot b^x$: $a$ er startverdien og $b$ vekstfaktoren. Forholdet mellom et tall og det forrige er konstant.`,
    D`$\lg a$ er eksponenten som gir $10^{\lg a}=a$. $\lg(ab)=\lg a+\lg b$, $\lg\frac{a}{b}=\lg a-\lg b$ og $\lg a^x=x\lg a$.`,
    D`Eksponentiallikning: få potensen alene, ta logaritmen på begge sider, og flytt eksponenten ned.`] },
{ navn: "Vekstfart og derivasjon", laer: [
    "Finne gjennomsnittlig vekstfart og forklare hva den betyr",
    "Forklare hvordan sekanter blir til en tangent, og hva den deriverte er",
    "Derivere polynomer, både fra definisjonen og med regler",
    "Finne tangenter, toppunkter og bunnpunkter ved regning",
    "Lese sammenhengen mellom grafen til en funksjon og grafen til den deriverte",
    "Finne den beste løsningen på et problem"],
  inn: [D`Speedometeret i en bil gjør noe merkelig. Fart er strekning delt på tid. Men speedometeret viser farten *akkurat nå*, i ett eneste øyeblikk. I et øyeblikk går det null tid, og bilen flytter seg null meter. Hvordan kan null delt på null bli 80 km/h?

  Spørsmålet plaget filosofer i to tusen år. På 1600-tallet fant Isaac Newton og Gottfried Wilhelm Leibniz svaret, uavhengig av hverandre, og striden om hvem som var først, varte til de døde. Ideen deres kalles derivasjon. Den er kanskje det mest nyttige matematikken har laget, og du kommer til å bruke den i hvert eneste realfag etter dette.`],
  del: [
  { navn: "Gjennomsnittlig og momentan vekstfart", ferd: ["m11-vekstfart"], inn: [
      D`På toppen av vulkanen Mauna Loa på Hawaii har forskere målt CO₂ i lufta siden 1958. Tallene er oppgitt i ppm, som betyr milliondeler. Når vi skal si hvor *fort* mengden øker, må vi sammenlikne to målinger og ta hensyn til hvor lang tid som er gått.`,
      { tab: [["År", "1960", "1970", "2015", "2025"], [D`CO₂ i ppm`, "316,91", "325,68", "401,01", "427,35"]], t: "Årsmiddel, Mauna Loa. Kilde: NOAA Global Monitoring Laboratory" },
      { eks: D`Hvor mye økte CO₂-innholdet i gjennomsnitt per år fra 1960 til 1970, og fra 2015 til 2025?`, los: [
        D`Endring i mengde delt på endring i tid: $\frac{325,68-316,91}{1970-1960}=\frac{8,77}{10}\approx 0,88$ ppm per år.`,
        D`$\frac{427,35-401,01}{2025-2015}=\frac{26,34}{10}\approx 2,63$ ppm per år.`,
        D`Mengden øker altså omtrent tre ganger så fort nå som på 1960-tallet. Det kan vi ikke se av en enkelt måling.`] },
      { regel: D`Den **gjennomsnittlige vekstfarten** til $f$ fra $x=a$ til $x=b$ er

        $$\frac{\text{endring i }y}{\text{endring i }x}=\frac{f(b)-f(a)}{b-a}$$

        Den er stigningstallet til linja gjennom de to punktene på grafen. Linja kalles en **sekant**.`, navn: "Gjennomsnittlig vekstfart" },
      D`Kjenner du igjen brøken? Det er formelen for stigningstallet fra kapittel 4. For en rett linje er vekstfarten den samme overalt. For andre grafer avhenger den av hvilket intervall du ser på.

      ### Fra gjennomsnitt til akkurat nå
      Gjennomsnitt skjuler mye. Flåmsbana stiger fra 2 til 866 meter over havet på 20,2 km. Det er i snitt omtrent 43 meter per kilometer, men på det bratteste er stigningen 55. Vil vi vite hvor bratt det er i *ett punkt*, må vi se på et kortere og kortere stykke rundt punktet.`,
      { rad: [[4, 2.5], [2.5, 1.75], [1.02, 1]].map(([b, k], i) => ({ f: graf({ x: [-1, 5], y: [-2, 9], stegY: 2, b: 220, h: 230, f: [{ f: x => x * x / 2, farge: "bla" }, { f: x => .5 + (i === 2 ? 1 : k) * (x - 1), farge: i === 2 ? "rod" : "oransje" }], punkt: i === 2 ? [{ x: 1, y: .5, farge: "rod" }] : [{ x: 1, y: .5, farge: "rod" }, { x: b, y: b * b / 2, farge: "gronn" }] }), t: ["Sekant fra 1 til 4, stigningstall 2,5", "Sekant fra 1 til 2,5, stigningstall 1,75", "Tangent i 1, stigningstall 1"][i] })) },
      D`Når det grønne punktet glir inn mot det røde, dreier sekanten. Den nærmer seg en helt bestemt linje: **tangenten**. Den berører grafen i punktet og har samme retning som grafen akkurat der.`,
      { regel: D`Den **momentane vekstfarten** i et punkt er stigningstallet til tangenten i punktet. Det er tallet den gjennomsnittlige vekstfarten nærmer seg når intervallet blir kortere og kortere.`, navn: "Momentan vekstfart" },
      { eks: D`Temperaturen i en kopp te er tegnet under, sammen med tangenten når $t=10$. Hvor fort synker temperaturen etter 10 minutter?`, los: [
        { t: D`Finn to punkter på **tangenten** som er lette å lese av, gjerne langt fra hverandre:`, f: graf({ x: [0, 40], y: [0, 100], steg: 5, stegY: 20, h: 260, xnavn: "min", ynavn: "°C", f: [{ f: x => 20 + 65 * .96 ** x, navn: "T", navnX: 34, ved: 1 }, { f: x => 63.21 - 1.764 * (x - 10), fra: 0, til: 35, farge: "rod", navn: "tangent", navnX: 25.5, ved: -1 }], punkt: [{ x: 10, y: 63.2, farge: "rod" }, { x: 0, y: 80.85, farge: "gronn" }, { x: 30, y: 27.9, farge: "gronn" }] }) },
        D`Tangenten går omtrent gjennom $(0, 81)$ og $(30, 28)$. Stigningstallet er $\frac{28-81}{30-0}=\frac{-53}{30}\approx -1,8$.`,
        D`Etter 10 minutter synker temperaturen med omtrent 1,8 grader per minutt. Minustegnet betyr at den synker, ikke at det er kuldegrader.`] },
      { feil: D`Temperaturen etter 10 minutter er 63 °C, så vekstfarten er 63.`, rett: D`63 °C er *verdien*. Vekstfart handler om *endring*, og enheten avslører det: grader **per minutt**. Enheten er alltid enheten til $y$ delt på enheten til $x$.` },
      { eks: D`La $f(x)=x^2+2x$. Finn den gjennomsnittlige vekstfarten fra 1 til $1+h$. Hva skjer når $h$ blir svært liten?`, los: [
        D`$f(1)=3$ og $f(1+h)=(1+h)^2+2(1+h)=1+2h+h^2+2+2h=h^2+4h+3$.`,
        D`Endring i $y$: $h^2+4h+3-3=h^2+4h$. Endring i $x$: $(1+h)-1=h$.`,
        D`$\frac{h^2+4h}{h}=\frac{h(h+4)}{h}=h+4$, så lenge $h\neq 0$.`,
        D`Er $h=0,1$, blir svaret 4,1. Er $h=0,001$, blir det 4,001. Vekstfarten nærmer seg 4, så den momentane vekstfarten i $x=1$ er 4.`] },
      { tenk: D`To kameraer på en vei med fartsgrense 80 km/h står 5 km fra hverandre. En bil bruker 3 minutter og 20 sekunder mellom dem. Ingen har målt farten i noe enkelt punkt. Hvorfor kan vi likevel være sikre på at bilen har kjørt for fort?`, svar: D`Gjennomsnittsfarten er $\frac{5000}{200}=25$ m/s, altså 90 km/h. Hadde den momentane farten vært høyst 80 km/h hele veien, kunne ikke gjennomsnittet blitt over 80. Den må ha vært minst 90 km/h i minst ett øyeblikk.` }
    ], oppg: [
      { grad: 2, sp: D`Norge hadde 4 078 900 innbyggere i 1980, 4 478 497 i 2000 og 5 594 340 i 2025 (SSB, 1. januar). Finn den gjennomsnittlige veksten per år i de to periodene.`, svar: D`1980–2000: $\frac{399\,597}{20}\approx 20\,000$ personer per år. 2000–2025: $\frac{1\,115\,843}{25}\approx 44\,600$ per år.` },
      { grad: 3, sp: D`La $f(x)=x^2-6x$. Finn $b$ slik at den gjennomsnittlige vekstfarten fra 1 til $b$ er null. Forklar svaret med symmetrien til parabelen.`, svar: D`$f(1)=-5$. $b^2-6b=-5$ gir $b=5$ (eller $b=1$). Punktene ligger like langt fra symmetrilinja $x=3$.` },
      { grad: 5, sp: D`La $f(x)=x^2$. Vis at den gjennomsnittlige vekstfarten fra $a-h$ til $a+h$ er den samme for alle $h>0$. Hva forteller det om den momentane vekstfarten i $x=a$?`, linjer: 4, svar: D`$\frac{(a+h)^2-(a-h)^2}{(a+h)-(a-h)}=\frac{4ah}{2h}=2a$. Den er $2a$ også når $h$ er så liten vi vil, så den momentane vekstfarten i $x=a$ er $2a$.` }
    ] },
  { navn: "Den deriverte fra definisjonen", ferd: ["m11-derivert-def"], antall: 1, inn: [
      D`Nå skal vi gjøre ideen fra forrige delkapittel om til en presis regnemåte. Vi ser på punktet der $x$-verdien er $x$, og et punkt litt lenger bort, der den er $x+h$. Bokstaven $h$ er avstanden mellom dem.`,
      { f: graf({ x: [0, 5], y: [0, 9], h: 300, f: [{ f: x => .3 * x * x + 1, navn: "f", navnX: 4.75, ved: 1 }, { f: x => 1.432 + 1.56 * (x - 1.2), farge: "oransje", fra: .3, til: 5 }], punkt: [{ x: 1.2, y: 1.432, farge: "rod" }, { x: 4, y: 5.8, farge: "gronn" }], linje: [{ x1: 1.2, y1: 1.432, x2: 4, y2: 1.432, farge: "graa", stiplet: true }, { x1: 4, y1: 1.432, x2: 4, y2: 5.8, farge: "graa", stiplet: true }] }, M => tx(M.X(2.6), M.Y(1.432) + 19, "h", { f: "rod" }) + tx(M.X(4) + 9, M.Y(3.5), "f(x + h) − f(x)", { f: "rod", s: 14, a: "start" }) + tx(M.X(1.2) - 12, M.Y(1.432) - 12, "(x, f(x))", { s: 14, a: "end" }) + tx(M.X(4) - 12, M.Y(5.8) - 10, "(x + h, f(x + h))", { s: 14, a: "end" })), t: D`Stigningstallet til sekanten er høyden i trekanten delt på bredden.` },
      D`Den gjennomsnittlige vekstfarten er altså $\frac{f(x+h)-f(x)}{h}$. Så lar vi $h$ gå mot null. Det tallet brøken nærmer seg, kaller vi en **grenseverdi**, og vi skriver $\lim_{h \to 0}$. Tegnet leses «grenseverdien når $h$ går mot null».`,
      { regel: D`Den **deriverte** av $f$ er

        $$f'(x)=\lim_{h \to 0}\frac{f(x+h)-f(x)}{h}$$

        $f'(x)$ leses «f derivert av x». Det er den momentane vekstfarten, altså stigningstallet til tangenten, for hver $x$.`, navn: "Definisjonen av den deriverte" },
      D`Her er løsningen på gåten om speedometeret. Vi deler aldri null på null. Vi deler noe lite på noe lite, og ser hvilket tall svaret *nærmer seg*. Prøver vi med $f(x)=x^2$ i $x=3$, ser vi det tydelig:`,
      { tab: [[D`$h$`, "$1$", "$0,1$", "$0,01$", "$-0,01$", "$-0,1$"], [D`$\frac{(3+h)^2-9}{h}$`, "$7$", "$6,1$", "$6,01$", "$5,99$", "$5,9$"]], t: D`Fra begge sider nærmer tallene seg 6. Altså er $f'(3)=6$.` },
      D`En tabell gir en god gjetning, men ikke et bevis. Og vi vil slippe å lage en ny tabell for hvert punkt. Derfor regner vi med bokstaver. Framgangsmåten er alltid den samme.`,
      { regel: D`1. Finn $f(x+h)$ ved å sette $x+h$ inn for *hver* $x$.
        2. Trekk fra hele $f(x)$, med parentes. Alle ledd uten $h$ skal falle bort.
        3. Sett $h$ utenfor og forkort.
        4. La $h$ gå mot null.`, navn: "Å derivere fra definisjonen" },
      { eks: D`Vis at den deriverte av $f(x)=x^2$ er $f'(x)=2x$.`, los: [
        D`$f(x+h)=(x+h)^2=x^2+2xh+h^2$ etter første kvadratsetning.`,
        D`$f(x+h)-f(x)=x^2+2xh+h^2-x^2=2xh+h^2$. Leddene uten $h$ er borte, som de skal.`,
        D`$\frac{2xh+h^2}{h}=\frac{h(2x+h)}{h}=2x+h$`,
        D`$\lim_{h \to 0}(2x+h)=2x$. Vi får $f'(3)=6$, som i tabellen, og nå vet vi svaret i alle andre punkter også.`] },
      { feil: D`$f(x+h)=x^2+h$`, rett: D`Hele $x+h$ skal opphøyes: $(x+h)^2=x^2+2xh+h^2$. Tenk på $f$ som en maskin. Alt du putter inn, blir kvadrert.` },
      { eks: D`Finn den deriverte av $f(x)=3x^2-5x+4$ fra definisjonen.`, los: [
        D`$f(x+h)=3(x+h)^2-5(x+h)+4=3x^2+6xh+3h^2-5x-5h+4$`,
        D`Trekk fra $(3x^2-5x+4)$: $6xh+3h^2-5h$. Legg merke til at 4-tallet forsvant. En konstant flytter grafen opp eller ned, men gjør den ikke brattere.`,
        D`$\frac{h(6x+3h-5)}{h}=6x+3h-5$`,
        D`Når $h\to 0$, blir $f'(x)=6x-5$.`] },
      D`### Med et program
      En datamaskin kan ikke la $h$ gå mot null, men den kan bruke en svært liten $h$. Det kalles **numerisk derivasjon**, og svaret er en tilnærming.`,
      { f: kode(["def f(x):", "    return 3*x**2 - 5*x + 4", "", "x = 2", "for h in [1, 0.1, 0.01, 0.001]:", "    vekstfart = (f(x + h) - f(x))/h", "    print(h, round(vekstfart, 4))"], { ut: ["1 10.0", "0.1 7.3", "0.01 7.03", "0.001 7.003"] }), t: "Et program som nærmer seg den deriverte" },
      D`Linje 1 og 2 lager funksjonen. Linje 5 går gjennom fire verdier av $h$, og for hver av dem regner linje 6 ut brøken i definisjonen. Parentesen rundt telleren må være med. Tallene nærmer seg 7, og det stemmer med $f'(2)=6\cdot 2-5=7$. Bytt ut linje 2, og programmet virker for en hvilken som helst funksjon. Det er nyttig når funksjonen er så innviklet at vi ikke har noen regel for den, som $1,04^x$ i 1T.

      Skal vi da alltid velge $h$ så liten som mulig? Nei. Maskinen regner med omtrent 16 siffer. Er $h$ altfor liten, blir $f(x+h)$ og $f(x)$ helt like for maskinen, og svaret blir 0. En $h$ mellom 0,001 og 0,000 001 pleier å være fin. Prøv selv, og se når svarene begynner å bli rare.`,
      { tenk: D`Hva er den deriverte av $f(x)=4x+7$? Finn svaret uten å regne, og kontroller med definisjonen.`, svar: D`Grafen er en rett linje med stigningstall 4, så $f'(x)=4$ overalt. $\frac{4(x+h)+7-(4x+7)}{h}=\frac{4h}{h}=4$.` }
    ], oppg: [
      { grad: 1, sp: D`La $f(x)=5x$. Finn $f(x+h)$, og regn ut $\frac{f(x+h)-f(x)}{h}$.`, svar: D`$f(x+h)=5x+5h$. Brøken blir $\frac{5h}{h}=5$, uansett $x$ og $h$. Det er stigningstallet til linja.` },
      { grad: 2, sp: D`Finn $f'(x)$ fra definisjonen når $f(x)=3x^2$.`, svar: D`$f(x+h)=3x^2+6xh+3h^2$. Brøken blir $\frac{6xh+3h^2}{h}=6x+3h$, og $f'(x)=6x$.` },
      { grad: 3, sp: D`Hva skriver programmet ut, omtrent? Finn først $f'(x)$ fra definisjonen.`, f: kode(["def f(x):", "    return x**2 + 3*x", "", "x = 4", "h = 0.0001", "print((f(x + h) - f(x))/h)"]), svar: D`Brøken i definisjonen blir $2x+h+3$, så $f'(x)=2x+3$ og $f'(4)=11$. Programmet skriver et tall svært nær 11.` },
      { grad: 3, sp: D`Finn $f'(x)$ fra definisjonen når $f(x)=x^2+7x$.`, linjer: 4, svar: D`Telleren er $(x+h)^2+7(x+h)$ $-(x^2+7x)=2xh+h^2+7h$. Delt på $h$ blir det $2x+h+7$. Grenseverdien er $f'(x)=2x+7$.` },
      { grad: 4, sp: D`Vis med definisjonen at $(x^3)'=3x^2$. Du trenger at $(x+h)^3=x^3+3x^2h+3xh^2+h^3$.`, linjer: 4, svar: D`$\frac{3x^2h+3xh^2+h^3}{h}=3x^2+3xh+h^2$. De to siste leddene går mot null.` },
      { grad: 4, sp: D`En ball triller ned en slak bakke og har kommet $s(t)=0,5t^2$ meter etter $t$ sekunder. Finn farten $s'(t)$ fra definisjonen. Hvor fort triller ballen etter 6 sekunder?`, svar: D`$\frac{0,5(t+h)^2-0,5t^2}{h}=t+0,5h$, så $s'(t)=t$. Etter 6 sekunder er farten 6 m/s.` },
      { grad: 5, sp: D`Vis med definisjonen at når $f(x)=\frac{1}{x}$, er $f'(x)=-\frac{1}{x^2}$.`, svar: D`$\frac{1}{x+h}-\frac{1}{x}=\frac{-h}{x(x+h)}$. Delt på $h$ blir det $-\frac{1}{x(x+h)}$. Når $h$ går mot null, står $-\frac{1}{x^2}$ igjen.` },
      { grad: 5, sp: abc(D`La $f(x)=ax^2+bx+c$.`, D`Finn $f'(x)$ fra definisjonen.`, D`For hvilken $x$ er $f'(x)=0$? Hvor har du sett svaret før, og hvorfor er det rimelig?`), linjer: 6, svar: svar(D`$\frac{2axh+ah^2+bh}{h}=2ax+ah+b$, så $f'(x)=2ax+b$.`, D`$x=-\frac{b}{2a}$. Det er symmetrilinja til parabelen. Der ligger topp- eller bunnpunktet, og tangenten er vannrett.`) }
    ] },
  { navn: "Derivasjonsregler for polynomer", ferd: ["m11-derivasjon"], inn: [
      D`Du vet nå at $(x^2)'=2x$ og $(x^3)'=3x^2$. Den deriverte av $x$ er 1, for linja $y=x$ har stigningstall 1. Ser du mønsteret? Eksponenten flytter ned foran, og den nye eksponenten er én mindre.

      Dette mønsteret gjelder alltid, og det sparer oss for svært mye arbeid. Definisjonen forteller hva den deriverte *er*. Reglene forteller hvordan vi finner den på få sekunder. Du må kunne begge deler: reglene for å regne, og definisjonen for å forstå hva du har regnet ut. På eksamen kan oppgaven be om begge, så les nøye om det står «fra definisjonen» eller bare «deriver».`,
      { f: felt([5, 1], [5, 1], ["x²", "x · h", "x · h", "h²"], { navnB: ["x", "h"], navnH: ["x", "h"], farger: ["bla", "gul", "gul", "rod"], k: 34 }), t: D`Hvorfor $(x^2)'=2x$? Gjør siden i et kvadrat $h$ lengre. Da kommer det til to striper med areal $x\cdot h$ og et bitte lite hjørne. Når $h$ blir liten, er tilveksten omtrent $2x\cdot h$, altså $2x$ per $h$.` },
      { regel: D`$$(x^n)'=n\cdot x^{n-1}$$

        **Tall foran følger med:** $(k\cdot f(x))'=k\cdot f'(x)$

        **Ledd for ledd:** $(f(x)+g(x))'=f'(x)+g'(x)$

        **En konstant blir borte:** $(c)'=0$`, navn: "Derivasjonsregler" },
      D`### Hvorfor regelen gjelder for alle $n$
      Tenk deg at vi ganger ut $(x+h)^n=(x+h)(x+h)…(x+h)$, med $n$ parenteser. Fra hver parentes velger vi enten $x$ eller $h$. Velger vi $x$ i alle, får vi $x^n$. Velger vi $h$ i akkurat én av dem, får vi $x^{n-1}h$, og det kan vi gjøre på $n$ måter, én for hver parentes. Alle andre valg gir $h$ minst to ganger. Derfor er

      $$(x+h)^n=x^n+n\cdot x^{n-1}h+\text{ledd med }h^2\text{ eller mer}$$

      Vi trekker fra $x^n$ og deler på $h$. Igjen står $n\cdot x^{n-1}$ og ledd som fortsatt har $h$ i seg. Når $h$ går mot null, blir de borte. Dermed er $(x^n)'=n\cdot x^{n-1}$ for alle positive hele tall $n$.

      De andre reglene er like rimelige. Vokser én størrelse med 3 per time og en annen med 5 per time, vokser summen med 8 per time. Og gjør vi en graf tre ganger så høy, blir den tre ganger så bratt.

      Merk at regelen også dekker $x$ alene: $x=x^1$, og $(x^1)'=1\cdot x^0=1$. En konstant som 7 kan skrives $7x^0$, og ganger vi med eksponenten 0, blir det null. Til daglig er det nok å huske at $5x$ blir 5, og at et tall uten $x$ forsvinner.`,
      { eks: D`Deriver $f(x)=2x^3-5x^2+4x-9$, og finn $f'(2)$.`, los: [
        D`Ledd for ledd: $(2x^3)'=2\cdot 3x^2=6x^2$.`,
        D`$(-5x^2)'=-5\cdot 2x=-10x$, $(4x)'=4$ og $(-9)'=0$.`,
        D`$f'(x)=6x^2-10x+4$`,
        D`$f'(2)=6\cdot 4-10\cdot 2+4=8$. Grafen til $f$ stiger i $x=2$, og tangenten har stigningstall 8.`] },
      { feil: D`$f(x)=2x^3-5x^2+4x-9$ og $x=2$ gir $f(2)=-5$, så $f'(2)=(-5)'=0$.`, rett: D`Deriver **først**, og sett inn tallet til slutt. Setter du inn først, er funksjonen blitt et tall, og alt om endring er borte.` },
      { eks: D`Deriver **a)** $\;f(x)=(x+2)(x-3)$ $\quad$ **b)** $\;g(x)=\frac{x^4}{4}+\frac{x^2}{6}$ $\quad$ **c)** $\;s(t)=v_0t+4,9t^2$`, los: [
        D`**a)** Reglene gjelder for summer, ikke for produkter. Gang ut først: $f(x)=x^2-x-6$, så $f'(x)=2x-1$. (Deriverer vi hver faktor, får vi $1\cdot 1=1$, og det er galt.)`,
        D`**b)** $\frac{x^4}{4}=\frac{1}{4}x^4$, så leddet blir $\frac{1}{4}\cdot 4x^3=x^3$. $\frac{1}{6}\cdot 2x=\frac{1}{3}x$. Altså $g'(x)=x^3+\frac{1}{3}x$.`,
        D`**c)** Her er $t$ variabelen, og $v_0$ er et fast tall. $s'(t)=v_0+9,8t$. Bokstaven spiller ingen rolle, bare hva som varierer.`] },
      { eks: D`$f(x)=x^2-8x+3$. For hvilken $x$ er vekstfarten 4? Når er den null?`, los: [
        D`$f'(x)=2x-8$`,
        D`$2x-8=4$ gir $x=6$. Der har tangenten stigningstall 4.`,
        D`$2x-8=0$ gir $x=4$. Der er tangenten vannrett, og det er bunnpunktet til parabelen.`] },
      { tenk: D`To funksjoner har samme deriverte: $f'(x)=g'(x)=2x$. Må $f$ og $g$ være like?`, svar: D`Nei. $x^2$ og $x^2+5$ har samme deriverte. Grafene er like bratte for hver $x$, men den ene ligger høyere. De kan bare være forskjellige med en konstant.` }
    ], oppg: [
      { grad: 2, sp: D`Omkretsen av en sirkel er $O(r)=2\pi r$ og arealet er $A(r)=\pi r^2$. Finn $A'(r)$. Hva legger du merke til?`, svar: D`$A'(r)=2\pi r$, som er omkretsen. Gjør vi radien litt større, kommer det til en smal ring med lengde $2\pi r$.` },
      { grad: 4, sp: D`$f(x)=ax^3+bx$ har $f'(1)=11$ og $f'(2)=29$. Finn $a$ og $b$.`, svar: D`$f'(x)=3ax^2+b$. $3a+b=11$ og $12a+b=29$ gir $9a=18$, $a=2$ og $b=5$.` },
      { grad: 5, sp: D`Finn en funksjon $f$ slik at $f'(x)=6x^2-4x+1$ og $f(1)=5$.`, svar: D`$f(x)=2x^3-2x^2+x+c$. $f(1)=1+c=5$ gir $c=4$. $f(x)=2x^3-2x^2+x+4$.` }
    ] },
  { navn: "Tangenter, toppunkter og bunnpunkter", ferd: ["m11-tangent"], inn: [
      D`Den deriverte gir stigningstallet til tangenten. Da er det kort vei til hele likningen, for en rett linje er bestemt av stigningstallet og ett punkt. Og punktet har vi: Det er der linja berører grafen.

      Hvorfor bry seg om tangenter? Fordi de er enkle. Nær berøringspunktet er en krum graf nesten rett, og da kan vi regne med linja i stedet for kurven. Ingeniører og programmerere gjør det hele tiden, for det går fort og gir små feil.`,
      { regel: D`Tangenten til $f$ i punktet der $x=x_1$, er linja $y=ax+b$ der

        - stigningstallet er $a=f'(x_1)$
        - linja går gjennom $(x_1, f(x_1))$, og det bruker vi til å finne $b$`, navn: "Likningen for en tangent" },
      { eks: D`Finn likningen for tangenten til $f(x)=x^2-4x+5$ i punktet der $x=3$.`, los: [
        D`Punktet: $f(3)=9-12+5=2$, altså $(3, 2)$.`,
        D`Stigningstallet: $f'(x)=2x-4$, så $a=f'(3)=2$.`,
        D`Sett inn punktet i $y=2x+b$: $2=2\cdot 3+b$ gir $b=-4$.`,
        { t: D`Tangenten er $y=2x-4$:`, f: graf({ x: [-1, 6], y: [-3, 8], h: 250, f: [{ f: x => x * x - 4 * x + 5, navn: "f", navnX: .85, ved: 1 }, { f: x => 2 * x - 4, farge: "rod", navn: "y = 2x − 4", navnX: 4.5, ved: -1 }], punkt: [{ x: 3, y: 2, farge: "rod" }] }) }] },
      { feil: D`Stigningstallet er $f(3)=2$.`, rett: D`$f(3)$ er $y$-verdien i punktet, $f'(3)$ er stigningstallet. I eksemplet er begge tilfeldigvis 2, så svaret ble riktig ved et uhell. Gjør du det samme med $x=4$, går det galt: $f(4)=5$, men $f'(4)=4$.` },
      D`### Der grafen snur
      Går du over en fjelltopp, er det et øyeblikk der du verken går opp eller ned. I et toppunkt eller bunnpunkt på en polynomgraf er tangenten derfor **vannrett**, og da er den deriverte null.

      Likningen $f'(x)=0$ gir oss kandidatene. Men hvordan vet vi om det er en topp eller en bunn? Da ser vi på fortegnet til den deriverte på hver side. Er den positiv før og negativ etter, har vi gått opp og begynner å gå ned. Da står vi på en topp. Er den negativ før og positiv etter, har vi gått ned i en dal og er på vei opp igjen.

      Lag fortegnslinje på samme måte som i kapittel 7 og 8, men husk at den nå gjelder $f'(x)$ og ikke $f(x)$. En positiv derivert sier ingenting om at grafen ligger over $x$-aksen, bare at den er på vei oppover.`,
      { regel: D`1. Finn $f'(x)$ og løs $f'(x)=0$.
        2. Tegn fortegnslinje for $f'(x)$.
        3. Fra pluss til minus: **toppunkt**. Fra minus til pluss: **bunnpunkt**.
        4. Finn $y$-verdien ved å sette $x$ inn i $f(x)$, ikke i $f'(x)$.`, navn: "Å finne toppunkter og bunnpunkter" },
      { eks: D`Finn eventuelle topp- og bunnpunkter på grafen til $f(x)=x^3-6x^2+9x+1$.`, los: [
        D`$f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$. Den er null når $x=1$ og $x=3$.`,
        { t: D`Fortegnslinje for den deriverte:`, f: fortegn([1, 3], [["x − 1", [-1, 1, 1], ["0"]], ["x − 3", [-1, -1, 1], ["", "0"]], ["f′(x)", [1, -1, 1], ["0", "0"]]]) },
        D`I $x=1$ går den fra pluss til minus: toppunkt. $f(1)=1-6+9+1=5$, så toppunktet er $(1, 5)$.`,
        D`I $x=3$ går den fra minus til pluss: bunnpunkt. $f(3)=27-54+27+1=1$, så bunnpunktet er $(3, 1)$.`] },
      { f: graf({ x: [-1, 5], y: [-3, 8], h: 250, f: [{ f: x => x ** 3 - 6 * x * x + 9 * x + 1, navn: "f", navnX: 4.15, ved: -1 }, { f: () => 5, fra: 0, til: 2, farge: "rod" }, { f: () => 1, fra: 2, til: 4, farge: "rod" }], punkt: [{ x: 1, y: 5, farge: "gronn" }, { x: 3, y: 1, farge: "gronn" }] }, M => tx(M.X(1), M.Y(5) - 12, "(1, 5)", { s: 15, f: "gronn" }) + tx(M.X(3), M.Y(1) - 13, "(3, 1)", { s: 15, f: "gronn" })), t: "I toppunktet og bunnpunktet er tangenten vannrett." },
      { eks: D`Undersøk punktet der $x=0$ på grafen til $g(x)=x^3$.`, los: [
        D`$g'(x)=3x^2$ er null når $x=0$. Tangenten er vannrett der.`,
        D`Men $3x^2$ er positiv på *begge* sider av null. Grafen stiger før punktet og fortsetter å stige etterpå.`,
        D`Altså er $(0, 0)$ verken topp- eller bunnpunkt. Et slikt punkt kalles et **terrassepunkt**. Derfor holder det ikke å løse $f'(x)=0$. Fortegnslinja må med.`] },
      { tenk: D`En tredjegradsfunksjon har enten to ekstremalpunkter eller ingen. Forklar hvorfor den ikke kan ha akkurat ett.`, svar: D`Den deriverte er en andregradsfunksjon, altså en parabel. Den kan skifte fortegn to ganger eller ingen. Har den bare ett nullpunkt, berører parabelen aksen uten å skifte fortegn.` }
    ], oppg: [
      { grad: 3, sp: D`Finn likningene for tangentene til $f(x)=x^2-4$ i de to nullpunktene. Hvor krysser tangentene hverandre?`, svar: D`I $x=2$: $y=4x-8$. I $x=-2$: $y=-4x-8$. De krysser i $(0, -8)$, på symmetrilinja.` },
      { grad: 4, sp: D`Linja $y=5x+k$ er tangent til $f(x)=x^2-x+2$. Finn $k$ og berøringspunktet.`, svar: D`$2x-1=5$ gir $x=3$ og $f(3)=8$. $8=15+k$ gir $k=-7$. Punktet er $(3, 8)$.` },
      { grad: 5, sp: D`Finn likningene for de to tangentene til $y=x^2$ som går gjennom punktet $(1, -3)$, som ikke ligger på grafen.`, linjer: 6, svar: D`Kall berøringspunktet $(a, a^2)$. Tangenten er $y=2ax-a^2$. Sett inn punktet: $-3=2a-a^2$, så $a=3$ eller $a=-1$. Tangentene er $y=6x-9$ og $y=-2x-1$.` }
    ] },
  { navn: "Grafen til f og grafen til f′", ferd: ["m11-derivert-graf"], inn: [
      D`Den deriverte er selv en funksjon, og den har sin egen graf. Legger vi de to grafene under hverandre, kan vi lese den ene ut fra den andre. For hver $x$ er *høyden* på den nederste grafen lik *stigningstallet* på den øverste.`,
      { f: graf({ x: [-2, 5], y: [-3, 6], h: 210, b: 380, f: [{ f: x => (x ** 3 - 4.5 * x * x + 12) / 3, navn: "f", navnX: 4.35, ved: 1, farge: "bla" }], punkt: [{ x: 0, y: 4, farge: "gronn" }, { x: 3, y: -.5, farge: "gronn" }], linje: [{ x1: 0, y1: -3, x2: 0, y2: 4, farge: "graa", stiplet: true }, { x1: 3, y1: -3, x2: 3, y2: -.5, farge: "graa", stiplet: true }] }) },
      { f: graf({ x: [-2, 5], y: [-4, 6], h: 210, b: 380, f: [{ f: x => x * x - 3 * x, navn: "f′", navnX: 4.35, ved: 1, farge: "oransje" }], punkt: [{ x: 0, y: 0, farge: "gronn" }, { x: 3, y: 0, farge: "gronn" }], linje: [{ x1: 3, y1: 0, x2: 3, y2: 6, farge: "graa", stiplet: true }] }), t: D`Øverst $f$, nederst $f'$. Der $f$ har topp- eller bunnpunkt, krysser $f'$ $x$-aksen.` },
      { tab: [[D`Grafen til $f'$ …`, D`… betyr at grafen til $f$ …`], [D`ligger over $x$-aksen`, "stiger"], [D`ligger under $x$-aksen`, "synker"], [D`krysser fra over til under`, "har et toppunkt"], ["krysser fra under til over", "har et bunnpunkt"], [D`har sitt laveste punkt, under $x$-aksen`, "synker brattest akkurat der"]], t: D`Fortegnet til $f'$ forteller retningen til $f$.` },
      { feil: D`Grafen til $f'$ har bunnpunkt i $x=1,5$, så $f$ har bunnpunkt der også.`, rett: D`Se på figuren: I $x=1,5$ er $f$ på vei rett nedover, og der er den brattest. $f$ har bunnpunkt der $f'$ **krysser aksen** på vei opp, i $x=3$. Dette er en klassisk feil, for det er lett å glemme hvilken graf en ser på.` },
      D`### Å drøfte en funksjon
      Å **drøfte** en funksjon vil si å beskrive den så fullstendig som mulig: Hvor stiger og synker den, og hvor er topp- og bunnpunktene? Ofte hører også nullpunkter, asymptoter og verdimengde med. Nå har du verktøy til alt dette, og en god rekkefølge er: derivert, nullpunkter til den deriverte, fortegnslinje, konklusjon.

      Pass på ordbruken. Når vi sier hvor $f$ stiger, svarer vi med $x$-verdier: «$f$ stiger når $x<0$». Når vi oppgir et toppunkt, trengs begge koordinatene. Spør oppgaven etter den *største verdien*, er svaret en $y$-verdi. Og skal du oppgi når noe er størst, er det $x$-verdien som teller. Les spørsmålet en gang til før du skriver svaret. Å svare på feil spørsmål er en av de vanligste grunnene til poengtap i oppgaver der funksjoner skal drøftes.`,
      { eks: D`Drøft funksjonen $f(x)=\frac{1}{3}x^3-\frac{3}{2}x^2+4$, som er tegnet over.`, los: [
        D`$f'(x)=x^2-3x=x(x-3)$. Den er null når $x=0$ og $x=3$.`,
        { t: D`Fortegnslinje:`, f: fortegn([0, 3], [["x", [-1, 1, 1], ["0"]], ["x − 3", [-1, -1, 1], ["", "0"]], ["f′(x)", [1, -1, 1], ["0", "0"]]]) },
        D`$f$ stiger når $x<0$ og når $x>3$. $f$ synker når $0<x<3$.`,
        D`Toppunkt: $f(0)=4$, altså $(0, 4)$. Bunnpunkt: $f(3)=9-13,5+4=-0,5$, altså $(3; -0,5)$.`,
        D`Leddet av høyest grad er $\frac{1}{3}x^3$, så $f$ har ingen største eller minste verdi når alle $x$ er tillatt.`] },
      D`### Den største verdien i et intervall
      Når definisjonsmengden er et intervall, kan den største verdien ligge i et toppunkt *eller* i et endepunkt. I endepunktet trenger ikke den deriverte være null. Tenk på en bakke som bare slutter på toppen av en skrent. Vi må altså sammenlikne alle kandidatene.`,
      { eks: D`Finn den største og den minste verdien til $f(x)=x^3-3x^2$ når $x\in[-1, 4]$.`, los: [
        D`$f'(x)=3x^2-6x=3x(x-2)$ er null når $x=0$ og $x=2$. Begge ligger i intervallet.`,
        D`Regn ut verdien i nullpunktene til den deriverte og i begge endepunktene: $f(-1)=-4$, $f(0)=0$, $f(2)=-4$ og $f(4)=16$.`,
        D`Største verdi er 16, i endepunktet $x=4$. Minste verdi er $-4$, både for $x=-1$ og $x=2$.`] },
      { tenk: D`Grafen til $f'$ er en rett linje som går gjennom $(2, 0)$ og har negativt stigningstall. Hva kan du si om $f$?`, svar: D`$f$ er en andregradsfunksjon. Den stiger når $x<2$ og synker når $x>2$, altså en parabel med toppunkt i $x=2$. Hvor høyt toppunktet ligger, kan vi ikke vite.` }
    ], oppg: [
      { grad: 2, sp: D`$f'(x)=2(x+1)(x-4)$. Hvor stiger $f$, og hva slags punkt har $f$ i $x=4$?`, svar: D`$f$ stiger når $x<-1$ og når $x>4$. I $x=4$ har $f$ et bunnpunkt.` },
      { grad: 4, sp: D`Drøft $f(x)=x^4-8x^2+3$. Finn topp- og bunnpunkter, og verdimengden.`, linjer: 6, svar: D`$f'(x)=4x(x-2)(x+2)$. Bunnpunkter $(-2, -13)$ og $(2, -13)$, toppunkt $(0, 3)$. Grafen går opp i begge ender, så $V_f=[-13, \rightarrow\rangle$.` },
      { grad: 5, sp: D`For hvilke verdier av $k$ har $f(x)=x^3+kx^2+3x$ både toppunkt og bunnpunkt?`, svar: D`$f'(x)=3x^2+2kx+3$ må ha to nullpunkter: $4k^2-36>0$, altså $k<-3$ eller $k>3$.` }
    ] },
  { navn: "Den deriverte i praksis", ferd: ["m11-derivert-praksis"], inn: [
      D`«Prisveksten avtar» betyr ikke at prisene går ned. Det betyr at de øker, men saktere enn før. Mange misforståelser i nyhetene handler om at noen blander *hvor mye* med *hvor fort*. Med derivasjon kan vi holde dem fra hverandre.`,
      { tab: [["Uttrykk", "Spørsmål", "Hvis $V$ er liter og $t$ er minutter"], [D`$V(5)$`, "Hvor mye er det?", "liter"], [D`$\frac{V(5)-V(0)}{5}$`, "Hvor fort har det gått i snitt?", "liter per minutt"], [D`$V'(5)$`, "Hvor fort går det akkurat da?", "liter per minutt"]], t: "Tre tall som er lette å blande" },
      { regel: D`Enheten til $f'(x)$ er alltid enheten til $f(x)$ delt på enheten til $x$.

        Er $f'(x)$ positiv, øker størrelsen. Er den negativ, minker den. Er den null, står den stille akkurat da.`, navn: "Å tolke den deriverte" },
      { eks: D`En ball kastes rett opp. Etter $t$ sekunder er høyden $h(t)=20t-5t^2$ meter. Finn og tolk $h'(1)$, $h'(2)$ og $h'(3)$. Hvor fort går ballen når den lander?`, los: [
        D`$h'(t)=20-10t$. Høyde i meter delt på tid i sekunder gir m/s, så den deriverte er **farten**.`,
        D`$h'(1)=10$: Ballen er på vei opp med 10 m/s. $h'(2)=0$: Den er på toppen. $h'(3)=-10$: Den er på vei ned med 10 m/s.`,
        D`Den lander når $20t-5t^2=0$, altså $5t(4-t)=0$ og $t=4$. $h'(4)=-20$. Den treffer bakken med 20 m/s, like fort som den ble kastet.`] },
      { rad: [
        { f: graf({ x: [0, 5], y: [0, 25], stegY: 5, b: 330, h: 230, xnavn: "s", ynavn: "m", f: [{ f: t => 20 * t - 5 * t * t, fra: 0, til: 4, navn: "h", navnX: .75, ved: 1 }], punkt: [{ x: 2, y: 20, farge: "gronn" }] }), t: "Høyden: en parabel med toppunkt etter 2 sekunder" },
        { f: graf({ x: [0, 5], y: [-25, 25], stegY: 10, b: 330, h: 230, xnavn: "s", ynavn: "m/s", f: [{ f: t => 20 - 10 * t, fra: 0, til: 4, farge: "oransje", navn: "h′", navnX: 1, ved: 1 }], punkt: [{ x: 2, y: 0, farge: "gronn" }] }), t: "Farten: en rett linje som er null på toppen" }] },
      D`Modellen ser bort fra luftmotstand. Tallet 5 kommer av tyngdekraften, som gir alt som faller fritt, omtrent 10 m/s mer fart nedover for hvert sekund. Mer nøyaktig er tallet 9,8.

      ### Å bruke den deriverte til å anslå
      Nær et punkt er tangenten og grafen nesten like. Derfor kan vi bruke den deriverte til raske overslag. Vet vi at en innsjø stiger med 3 cm per time akkurat nå, regner vi med omtrent 6 cm de neste to timene. Etter et døgn kan det være helt annerledes.

      I økonomi kalles $K'(x)$ **grensekostnaden**. Den forteller omtrent hva det koster å lage én enhet til når vi allerede lager $x$.`,
      { eks: D`Kostnaden ved å lage $x$ stoler i måneden er $K(x)=0,2x^2+150x+20\,000$ kr. Finn $K'(100)$, og sammenlikn med hva stol nummer 101 faktisk koster.`, los: [
        D`$K'(x)=0,4x+150$, så $K'(100)=190$ kr per stol.`,
        D`Den nøyaktige kostnaden er $K(101)-K(100)$. Leddet 20 000 faller bort: $0,2\cdot(101^2-100^2)+150=0,2\cdot 201+150=190,20$ kr.`,
        D`Grensekostnaden er nesten nøyaktig lik. Kan verkstedet selge en stol til for mer enn 190 kr, lønner det seg.`] },
      { eks: D`$N(t)$ er antall innbyggere i en by $t$ år etter 2020. Forklar hva $N(4)=52\,000$ og $N'(4)=-300$ betyr, og anslå folketallet i 2026.`, los: [
        D`$N(4)=52\,000$: I 2024 bor det 52 000 i byen.`,
        D`$N'(4)=-300$: I 2024 *minker* folketallet med omtrent 300 personer per år. Det betyr ikke at det bor et negativt antall der.`,
        D`2026 er to år senere. Holder farten seg, bor det omtrent $52\,000-2\cdot 300=51\,400$ i byen.`] },
      { feil: D`Den deriverte er negativ, så temperaturen er under null.`, rett: D`$T'(5)=-2$ betyr at temperaturen *synker* med 2 grader per minutt etter 5 minutter. Suppa kan godt være 80 grader.` },
      { tenk: D`«Arbeidsledigheten øker, men økningen er i ferd med å bremse opp.» La $L(t)$ være antall ledige. Hva sier setningen om $L'(t)$? Er $L'(t)$ positiv eller negativ, og øker eller minker den?`, svar: D`$L'(t)$ er positiv, fordi antallet øker. Men $L'(t)$ minker. Når $L'(t)$ er blitt null, har ledigheten nådd en topp.` }
    ], oppg: [
      { grad: 2, sp: D`Et tre er $h(t)$ meter høyt $t$ år etter planting. Skriv med symboler: «Etter 12 år er treet 6 meter høyt og vokser med 40 cm per år.»`, svar: D`$h(12)=6$ og $h'(12)=0,4$` },
      { grad: 3, sp: D`Et badekar tappes. Vannmengden er $V(t)=0,5t^2-20t+200$ liter etter $t$ minutter, $0\leq t\leq 20$. Hvor fort renner vannet ut i starten, og etter 15 minutter? Når er karet tomt?`, svar: D`$V'(t)=t-20$. Ved start renner det ut 20 L/min, etter 15 min 5 L/min. $V(20)=200-400+200=0$: tomt etter 20 minutter.` },
      { grad: 5, sp: D`En bil bremser. Bremselengden er $s(t)=25t-3t^2$ meter etter $t$ sekunder. Hvor lang tid tar det før bilen stopper, hvor langt kommer den, og hvor fort kjørte den i km/h?`, svar: D`$s'(t)=25-6t=0$ gir $t\approx 4,2$ s. $s\left(\frac{25}{6}\right)\approx 52$ m. Farten var $s'(0)=25$ m/s, altså 90 km/h.` }
    ] },
  { navn: "Optimering", ferd: ["m11-optimering"], inn: [
      D`Hvilken pris gir størst inntekt? Hvilken form på en boks sparer mest metall? Hvor skal en bro bygges for at veien skal bli kortest? Slike spørsmål heter **optimering**, og alle løses etter samme mønster. Det vanskelige er sjelden å derivere. Det vanskelige er å gjøre teksten om til *én* funksjon med *én* variabel.`,
      { regel: D`1. Tegn figur. Bestem hva som skal bli størst eller minst.
        2. Velg en variabel $x$, og skriv de andre størrelsene med $x$. Ofte finnes det en opplysning som binder dem sammen.
        3. Sett opp funksjonen. Hvilke verdier kan $x$ ha?
        4. Deriver, løs $f'(x)=0$, og vis med fortegn at det er et topp- eller bunnpunkt.
        5. Sjekk endepunktene, og svar på det oppgaven spør om, med enhet.`, navn: "Slik løser du en optimeringsoppgave" },
      { eks: D`Du har 40 m gjerde og skal lage en rektangelformet hundegård inntil en husvegg. Veggen er den ene siden, så gjerdet trengs bare på tre sider. Hvor stort kan arealet bli?`, los: [
        { t: D`Kall de to sidene som står ut fra veggen, $x$ meter. Da er det $40-2x$ meter igjen til den siste siden.`, f: geo({ p: { A: [0, 0], B: [20, 0], C: [20, 10], D: [0, 10], V: [-3, 10], W: [23, 10] }, flate: [["ABCD", "gronn", .15]], l: [["AB", "40 − 2x"], ["BC", "x"], ["DA", "x"], ["VW", "vegg", { b: 7, f: "graa", tf: "ink", ved: 1 }]], n: { A: "", B: "", C: "", D: "", V: "", W: "" }, b: 380, hoy: 220, kant: 38 }) },
        D`Arealet er $A(x)=x(40-2x)=40x-2x^2$. Begge sidene må være positive, så $0<x<20$.`,
        D`$A'(x)=40-4x$ er null når $x=10$. Den er positiv før og negativ etter, så dette er et toppunkt.`,
        D`$A(10)=10\cdot 20=200$. Det største arealet er 200 m², med 10 m ut fra veggen og 20 m langs den.`] },
      D`Legg merke til hva vi gjorde i det første steget. Lengden og bredden kunne begge variere, men gjerdet på 40 m bandt dem sammen. Slik ble to ukjente til én. En slik opplysning finnes nesten alltid. Let etter den.`,
      { f: graf({ x: [0, 22], y: [0, 240], steg: 2, stegY: 40, h: 230, xnavn: "m", ynavn: "m²", f: [{ f: x => 40 * x - 2 * x * x, fra: 0, til: 20, navn: "A", navnX: 15.6, ved: 1 }, { f: () => 200, fra: 6, til: 14, farge: "rod" }], punkt: [{ x: 10, y: 200, farge: "rod" }] }), t: D`Arealet som funksjon av $x$. Er hagen veldig smal eller veldig grunn, blir arealet lite. Det beste ligger et sted imellom, der tangenten er vannrett.` },
      D`
      ### Hva med geometrien?
      For et fritt rektangel med fast omkrets er kvadratet alltid best. Det beviste du kanskje allerede i kapittel 7, der du viste at $x(12-x)\leq 36$. Men med en vegg som hjelp er det beste rektanglet dobbelt så langt som det er bredt. Halve gjerdet går til lengden og halve til de to breddene. Små endringer i problemet kan altså gi et helt annet svar.`,
      { eks: D`En kafé selger 120 boller om dagen når prisen er 30 kr. En undersøkelse tyder på at hver krone de setter opp prisen, gir 3 færre solgte. Bollene koster 8 kr å lage. Hvilken pris gir størst overskudd?`, los: [
        D`La $x$ være antall kroner prisen settes opp. Prisen er $30+x$, og det selges $120-3x$ boller.`,
        D`Fortjenesten per bolle er $30+x-8=22+x$. Overskuddet er $O(x)=(22+x)(120-3x)$.`,
        D`Gang ut før du deriverer: $O(x)=2640+54x-3x^2$ og $O'(x)=54-6x$.`,
        D`$O'(x)=0$ gir $x=9$. Grafen er en parabel som vender ned, så det er et toppunkt.`,
        D`Prisen bør være 39 kr. Da selger de 93 boller og tjener $31\cdot 93=2883$ kr om dagen. Med dagens pris tjener de 2640 kr.`] },
      { feil: D`$O'(x)=0$ gir $x=9$, så prisen bør være 9 kr.`, rett: D`Gå alltid tilbake til hva $x$ betyr. Her er $x$ *økningen*. Skriv derfor hva variabelen står for med en gang, og les spørsmålet på nytt før du svarer.` },
      { eks: D`I kapittel 8 fant vi med graftegner at kvadrater på omtrent 3,9 cm gir størst eske av en papplate på 30 cm × 20 cm. Vis det ved regning.`, los: [
        D`Volumet er $V(x)=x(30-2x)(20-2x)$, der $0<x<10$. Gang ut: $(30-2x)(20-2x)=600-100x+4x^2$, så $V(x)=4x^3-100x^2+600x$.`,
        D`$V'(x)=12x^2-200x+600$. Del likningen $V'(x)=0$ på 4: $3x^2-50x+150=0$.`,
        D`abc-formelen: $x=\frac{50\pm\sqrt{2500-1800}}{6}=\frac{50\pm\sqrt{700}}{6}$, altså $x\approx 3,92$ eller $x\approx 12,74$.`,
        D`Den siste ligger utenfor definisjonsmengden. $V'(3)=108>0$ og $V'(5)=-100<0$, så $x\approx 3,92$ gir et toppunkt.`,
        D`Kvadratene bør ha side 3,9 cm. Graftegneren ga det samme, men nå vet vi *hvorfor*, og vi kjenner det eksakte svaret.`] },
      D`Er funksjonen vanskelig å derivere for hånd, kan du bruke CAS eller graftegner. Tenkingen er den samme. Du må fortsatt lage funksjonen selv, bestemme hvilke verdier som er mulige, og tolke svaret. Det kan ingen maskin gjøre for deg uten at du vet hva du spør om.`,
      { tenk: D`I hundegård-oppgaven viser det seg at tomta bare er 8 meter dyp ut fra veggen. Hva blir det største arealet nå?`, svar: D`Da er $0<x\leq 8$. $A'(x)>0$ i hele intervallet, så arealet øker hele veien, og det største er i endepunktet: $A(8)=8\cdot 24=192$ m².` }
    ], oppg: [
      { grad: 3, sp: D`Finn to tall med sum 20 slik at det ene tallet ganget med kvadratet av det andre blir størst mulig. Begge tallene er positive.`, svar: D`$P(x)=(20-x)x^2=20x^2-x^3$ og $P'(x)=40x-3x^2=x(40-3x)$. Toppunkt for $x=\frac{40}{3}$. Tallene er $\frac{40}{3}$ og $\frac{20}{3}$.` },
      { grad: 4, sp: D`Et rektangel har to hjørner på $x$-aksen og to på parabelen $y=12-x^2$, over aksen. Finn det største arealet.`, linjer: 5, svar: D`Høyre hjørne i $x$ gir bredden $2x$: $A(x)=2x(12-x^2)=24x-2x^3$. $A'(x)=24-6x^2=0$ gir $x=2$. Arealet er $4\cdot 8=32$.` },
      { grad: 5, sp: D`En hyttetomt er en rettvinklet trekant med kateter 40 m og 30 m. En rektangelformet platting skal ha et hjørne i den rette vinkelen og det motsatte hjørnet på hypotenusen. Vis at den største plattingen dekker halve tomta.`, linjer: 6, svar: D`Med $x$ langs den lange kateten gir formlikhet høyden $30-\frac{3}{4}x$. $A(x)=30x-\frac{3}{4}x^2$ og $A'(x)=30-\frac{3}{2}x=0$ gir $x=20$. $A(20)=20\cdot 15=300$, og tomta er $\frac{40\cdot 30}{2}=600$ m².` }
    ] },
  { navn: "Test deg selv", km: "KM12758 KM12759", inn: [
      D`Derivasjon er en stor del av 1T, og du kan møte den på mange måter på en eksamen: i ren regning, i drøfting av grafer og i praktiske problemer med tekst. Før du begynner på oppgavene, bør du kunne si disse setningene med egne ord:`,
      { tab: [["Ord", "Betydning", "På grafen"], ["Gjennomsnittlig vekstfart", D`$\frac{f(b)-f(a)}{b-a}$`, "Stigningstallet til sekanten"], ["Momentan vekstfart", D`$f'(a)$`, "Stigningstallet til tangenten"], ["Den deriverte", D`$\lim_{h \to 0}\frac{f(x+h)-f(x)}{h}$`, "En ny funksjon som gir stigningstallet overalt"], ["Ekstremalpunkt", D`$f'$ skifter fortegn`, "Topp eller bunn, vannrett tangent"]], t: "Fire begreper som henger sammen" },
      { eks: D`Funksjonen $f(x)=x^3+ax^2+bx+2$ har bunnpunktet $(2, -2)$. Finn $a$ og $b$, og finn toppunktet.`, navn: "Å finne en funksjon ut fra egenskapene", los: [
        D`Bunnpunktet gir *to* opplysninger. Punktet ligger på grafen: $f(2)=8+4a+2b+2=-2$, altså $4a+2b=-12$ og $2a+b=-6$.`,
        D`Tangenten er vannrett: $f'(x)=3x^2+2ax+b$, og $f'(2)=12+4a+b=0$, altså $4a+b=-12$.`,
        D`Trekk den første fra den andre: $2a=-6$, så $a=-3$ og $b=0$. $f(x)=x^3-3x^2+2$.`,
        D`$f'(x)=3x^2-6x=3x(x-2)$ er null også når $x=0$. Der går den fra pluss til minus. Toppunktet er $(0, 2)$.`] },
      { eks: D`I et basseng renner det vann både inn og ut. Etter $t$ timer er vannmengden $V(t)=t^3-12t^2+36t+20$ m³, der $0\leq t\leq 9$. Når er det mest vann, og når minker vannmengden raskest?`, navn: "En sammensatt oppgave fra praksis", los: [
        D`$V'(t)=3t^2-24t+36=3(t-2)(t-6)$. Mengden øker fram til $t=2$, minker til $t=6$ og øker igjen.`,
        D`Kandidater: $V(2)=8-48+72+20=52$, og endepunktet $V(9)=729-972+324+20=101$. Det er mest vann ved slutten, 101 m³.`,
        D`Mengden minker raskest der $V'(t)$ er *minst*. $V'$ er en parabel med bunnpunkt midt mellom nullpunktene, $t=4$. $V'(4)=48-96+36=-12$.`,
        D`Etter 4 timer minker mengden med 12 m³ per time. Hadde vi bare sett på toppunktet, ville det første svaret blitt galt.`] },
      { f: graf({ x: [0, 10], y: [-40, 120], stegY: 20, h: 260, xnavn: "timer", ynavn: "", f: [{ f: t => t ** 3 - 12 * t * t + 36 * t + 20, fra: 0, til: 9, navn: "V", navnX: 8.35, ved: 1 }, { f: t => 3 * t * t - 24 * t + 36, fra: 0, til: 9, navn: "V′", navnX: 8.3, ved: -1 }], punkt: [{ x: 2, y: 52, farge: "gronn" }, { x: 6, y: 20, farge: "gronn" }, { x: 4, y: -12, farge: "rod" }] }), t: D`Vannmengden $V$ i m³ og vekstfarten $V'$ i m³ per time. Det røde punktet viser når mengden minker raskest.` },
      D`### Slik får du full uttelling
      Mange kan regne riktig og likevel miste poeng. Skriv $f'(x)=0$ før du løser likningen, så leseren ser hva du gjør. Tegn fortegnslinja, eller skriv hvilke fortegn den deriverte har på hver side. «Det er et toppunkt fordi $f'(x)=0$» er ikke en begrunnelse, for det samme gjelder bunnpunkter og terrassepunkter.

      Skill mellom $x$-verdien, $y$-verdien og punktet. Avslutt praktiske oppgaver med en hel setning og riktig enhet. Og kontroller: Er svaret innenfor definisjonsmengden? Kan endepunktene slå det du fant?

      Har du graftegner, er kontrollen lett. Tegn $f$, og se om toppunktet ligger der regningen sier. Du kan også tegne $f'$ og se om den krysser aksen på riktig sted. Uten hjelpemidler kan du sette inn et tall på hver side av punktet i $f$. Er begge verdiene lavere, er det en topp.

      Står du fast, begynn med det du kan. Å derivere og løse $f'(x)=0$ gir nesten alltid noen poeng, og ofte ser du veien videre når du har gjort det.

      Gjør også en siste sjekk av selve deriveringen. Graden skal ha gått ned med én, og konstantleddet skal være borte. Er begge deler i orden, er det sjelden noe galt. Regner du med definisjonen, skal alle leddene uten $h$ forsvinne når du trekker fra. Blir ett av dem stående, har du glemt en parentes, og da er det lett å finne ut hvor feilen er.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Deriver $f(x)=4x^3-x^2+7x-3$.`, svar: D`$f'(x)=12x^2-2x+7$` },
      { grad: 1, sp: UTEN + D`Finn den gjennomsnittlige vekstfarten til $f(x)=x^2-3x$ fra $x=1$ til $x=5$.`, svar: D`$\frac{10-(-2)}{4}=3$` },
      { grad: 2, sp: UTEN + D`Finn likningen for tangenten til $f(x)=x^2+3x$ i punktet der $x=-1$.`, svar: D`$f(-1)=-2$ og $f'(-1)=1$. $y=x-1$.` },
      { grad: 2, sp: UTEN + D`Finn $f'(x)$ fra definisjonen når $f(x)=2x^2+1$.`, svar: D`$\frac{2(x+h)^2+1-(2x^2+1)}{h}$ $=\frac{4xh+2h^2}{h}=4x+2h$. Når $h\to 0$, blir $f'(x)=4x$.` },
      { grad: 3, sp: UTEN + D`Finn topp- og bunnpunktene til $f(x)=x^3-12x+5$.`, svar: D`$f'(x)=3(x+2)(x-2)$. Toppunkt $(-2, 21)$ og bunnpunkt $(2, -11)$.` },
      { grad: 3, sp: MED + D`Antall syke i en epidemi er $S(t)=-t^3+30t^2+100$ etter $t$ dager, $0\leq t\leq 25$. Når er flest syke, og hvor mange? Når øker antallet raskest?`, svar: D`$S'(t)=-3t^2+60t=0$ gir $t=20$ og $S(20)=4100$. $S'$ er størst midt mellom nullpunktene, etter 10 dager.` },
      { grad: 4, sp: UTEN + D`Tangenten til $f(x)=x^2+ax+5$ i $x=2$ er parallell med $y=7x-1$. Finn $a$ og likningen for tangenten.`, svar: D`$f'(2)=4+a=7$ gir $a=3$. $f(2)=15$ og $15=14+b$ gir $b=1$. Tangenten er $y=7x+1$.` },
      { grad: 4, sp: MED + D`En lukket eske skal ha kvadratisk bunn med side $x$ cm, og det skal brukes 600 cm² papp. Vis at $V(x)=150x-\frac{x^3}{2}$, og finn det største volumet. Hvilken form har esken da?`, svar: D`$2x^2+4xh=600$ gir $h=\frac{300-x^2}{2x}$ og $V=x^2h=150x-\frac{x^3}{2}$. $V'(x)=150-\frac{3}{2}x^2=0$ gir $x=10$. Da er også $h=10$. Esken er en terning på 1000 cm³, altså 1 liter.` },
      { grad: 5, sp: UTEN + D`Vis at $f(x)=x^3+3x^2+5x-4$ stiger for alle $x$, og forklar hvorfor $f$ da har nøyaktig ett nullpunkt.`, svar: D`$f'(x)=3x^2+6x+5=3(x+1)^2+2$, som alltid er minst 2. Grafen stiger hele tiden, så den kan krysse aksen høyst én gang. En tredjegradsgraf krysser den minst én gang.` },
      { grad: 5, sp: UTEN + D`En tangent til $y=x^2$ i punktet $(a, a^2)$ med $a>0$ danner en trekant sammen med $x$-aksen og linja $x=a$. Vis at arealet er en fjerdedel av $a^3$.`, svar: D`Tangenten er $y=2ax-a^2$ og krysser $x$-aksen i $x=\frac{a}{2}$. Trekanten har grunnlinje $\frac{a}{2}$ og høyde $a^2$. Arealet er $\frac{1}{2}\cdot\frac{a}{2}\cdot a^2=\frac{a^3}{4}$.` }
    ] }
  ],
  sam: [
    D`Gjennomsnittlig vekstfart $\frac{f(b)-f(a)}{b-a}$ er stigningstallet til en sekant. Momentan vekstfart er stigningstallet til tangenten.`,
    D`$f'(x)=\lim_{h \to 0}\frac{f(x+h)-f(x)}{h}$`,
    D`$(x^n)'=n\cdot x^{n-1}$. Deriver ledd for ledd. Konstanter blir borte. Gang ut parenteser først.`,
    D`Tangenten i $x_1$ har stigningstallet $f'(x_1)$ og går gjennom $(x_1, f(x_1))$.`,
    D`$f'(x)>0$: $f$ stiger. $f'(x)<0$: $f$ synker. Skifter $f'$ fra pluss til minus, er det et toppunkt. Fra minus til pluss er det et bunnpunkt.`,
    D`Enheten til $f'(x)$ er enheten til $y$ per enhet av $x$.`,
    D`Optimering: lag en funksjon av én variabel, deriver, finn toppen eller bunnen, sjekk endepunktene og svar på spørsmålet.`] }
]];
}
