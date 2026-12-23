/* Lærebok: Matte 1T, kapittel 9–10. Se matte-1t.js for figurhjelperne. */
{
const { D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-1t"].hj;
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
      { eks: D`En saftblanding har 2 dl konsentrat i 10 dl ferdig blanding. Du heller i $x$ dl konsentrat til. Finn andelen konsentrat som funksjon av $x$. Når er den 50 %, og hva sier asymptoten?`, los: [
        D`Konsentratet blir $2+x$ og hele blandingen $10+x$ dl: $K(x)=\frac{2+x}{10+x}$, der $x\geq 0$.`,
        D`$\frac{2+x}{10+x}=\frac{1}{2}$ gir $2(2+x)=10+x$, så $x=6$. Du må helle i 6 dl.`,
        D`Vannrett asymptote: $y=\frac{1}{1}=1$, altså 100 %. Uansett hvor mye konsentrat du heller i, blir det igjen litt vann.`,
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
      { eks: D`Løs likningene **a** $\;2x^3=250$ **b** $\;x^4=81$ **c** $\;x^6=-1$ **d** $\;x^{\frac{3}{2}}=27$ for $x>0$.`, los: [
        D`**a** $x^3=125$ gir $x=\sqrt[3]{125}=5$. Bare én løsning, for et negativt tall i tredje er negativt.`,
        D`**b** $x=\pm\sqrt[4]{81}=\pm 3$. Med en jevn eksponent er det to løsninger, for minustegnene opphever hverandre.`,
        D`**c** Ingen løsning. En jevn potens er aldri negativ.`,
        D`**d** Opphøy begge sider i $\frac{2}{3}$, for $\frac{3}{2}\cdot\frac{2}{3}=1$: $x=27^{\frac{2}{3}}=(\sqrt[3]{27})^2=9$.`] },
      { feil: D`$x^3=27$ gir $x=27:3=9$.`, rett: D`$9^3=729$. Å dele på 3 er det motsatte av å *gange* med 3. Det motsatte av å opphøye i tredje er å ta tredjeroten: $x=3$.` },
      { eks: D`For fisk i vanlig god form regner fiskere ofte med at vekten er $m(L)=0,01L^3$ gram, der $L$ er lengden i cm. Hvor lang er en torsk på 8 kg?`, los: [
        D`Gjør om til gram: $0,01L^3=8000$.`,
        D`Del på 0,01: $L^3=800\,000$.`,
        D`$L=\sqrt[3]{800\,000}\approx 92,8$. Torsken er omtrent 93 cm lang.`,
        D`Kontroll av størrelsen: $m(50)=0,01\cdot 125\,000=1250$ g, og en på 100 cm veier 10 kg. Da er 93 cm rimelig.`] },
      { eks: D`Den sveitsisk-amerikanske biologen Max Kleiber fant på 1930-tallet at et pattedyr på $M$ kg i hvile bruker omtrent $E(M)=70\cdot M^{0,75}$ kcal i døgnet. Sammenlikn en mus på 20 g med en elefant på 4000 kg.`, los: [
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
      { grad: 4, sp: D`Effekten fra en vindturbin er proporsjonal med vindfarten i tredje. Hvor mange prosent øker effekten når vinden øker fra 8 til 10 m/s?`, svar: D`$\left(\frac{10}{8}\right)^3=1,25^3\approx 1,95$. Effekten øker med ca. 95 %, altså nesten en dobling.` },
      { grad: 5, sp: D`En ballong blåses opp til volumet er doblet. Hvor mange prosent øker radien, og hvor mange prosent øker overflaten?`, svar: D`Radien ganges med $2^{\frac{1}{3}}\approx 1,26$, altså 26 %. Overflaten ganges med $2^{\frac{2}{3}}\approx 1,59$, altså 59 %.` }
    ] },
  { navn: "Eksponentialfunksjoner", ferd: ["m11-eksponential"], inn: [
      D`Et gammelt sagn forteller om han som fant opp sjakkspillet. Som belønning ba han om ett riskorn på den første ruta, to på den andre, fire på den tredje, og så dobbelt så mange for hver rute. Kongen lo av den beskjedne bønnen. Men på den siste ruta skulle det ligge $2^{63}$ korn, og til sammen ble det over 18 trillioner. Det er flere hundre ganger så mye ris som hele verden høster på et år.

      Kongen tenkte lineært. Han så for seg at det skulle komme *noen flere* korn hver gang. Men antallet ble *ganget* med det samme for hvert steg, og det er noe helt annet.`,
      { regel: D`En **eksponentialfunksjon** har formen

        $$f(x)=a\cdot b^x$$

        $a$ er **startverdien**, fordi $f(0)=a\cdot b^0=a$. Tallet $b$ er positivt og kalles **vekstfaktoren**. For hvert steg på 1 ganges verdien med $b$.`, navn: "Eksponentialfunksjon" },
      D`Vekstfaktoren kjenner du fra kapittel 2. Øker noe med 7 % per år, er $b=1,07$. Minker det med 7 %, er $b=0,93$. Nå er det nye at $x$ kan være et hvilket som helst tall, også 2,5 år eller $-3$ år. Et negativt tall betyr at vi regner bakover i tid.`,
      { rad: [
        { f: graf({ x: [-1, 8], y: [0, 500], steg: 2, stegY: 100, b: 320, h: 250, f: [{ f: x => 100 * 1.2 ** x, navn: "100 · 1,2ˣ", navnX: 5.5, ved: 1 }, { f: x => 100 + 20 * x, navn: "100 + 20x", navnX: 5.6, ved: -1 }] }), t: "Vekst med 20 % og med 20 hver gang" },
        { f: graf({ x: [-1, 8], y: [0, 500], steg: 2, stegY: 100, b: 320, h: 250, f: [{ f: x => 400 * .7 ** x, navn: "400 · 0,7ˣ", navnX: 2.1, ved: 1 }] }), t: D`Vekstfaktor under 1: grafen synker mot $y=0$` }] },
      D`Legg merke til to ting. Den eksponentielle grafen starter roligere enn vi venter, og så løper den fra linja. Og når vekstfaktoren er under 1, blir verdien aldri null, for et positivt tall ganget med 0,7 er fortsatt positivt. $x$-aksen er en vannrett asymptote.

      ### Tre typer vekst som ligner
      Ser du en tabell med måltall, kan du ofte avgjøre typen med enkel regning:`,
      { tab: [["Type", "Uttrykk", "Kjennetegn i en tabell med faste steg"], ["Lineær", D`$ax+b$`, D`**Differansen** er den samme hver gang`], ["Eksponentiell", D`$a\cdot b^x$`, D`**Forholdet** mellom et tall og det forrige er det samme`], ["Potens", D`$a\cdot x^b$`, D`Dobles $x$, ganges verdien alltid med det samme`]], t: "Lineær: legg til. Eksponentiell: gang med." },
      { feil: D`$f(x)=x^2$ er eksponentiell fordi den vokser så fort.`, rett: D`Se på hvor $x$ står. I $x^2$ står den i grunntallet, og det er en potensfunksjon. I $2^x$ står den i eksponenten. For $x=20$ er $x^2=400$, mens $2^x=1\,048\,576$.` },
      { eks: D`En bil koster 420 000 kr og taper 15 % av verdien hvert år. Sett opp en modell, og finn verdien etter 5 år.`, los: [
        D`Vekstfaktoren er $1-0,15=0,85$. Startverdien er 420 000. $V(x)=420\,000\cdot 0,85^x$.`,
        D`$V(5)=420\,000\cdot 0,85^5\approx 186\,000$. Etter 5 år er bilen verdt omtrent 186 000 kr.`,
        D`Det første året tapte den 63 000 kr. Det femte året tapte den $V(4)-V(5)\approx 219\,000-186\,000=33\,000$ kr. Prosenten er den samme, men kronene blir færre.`] },
      D`### Å finne vekstfaktoren
      Ofte kjenner vi to målinger og ikke prosenten. Da setter vi opp en likning. Den ukjente er grunntallet, så det blir en potenslikning.`,
      { eks: D`En kommune hadde 8000 innbyggere i 2015 og 9200 i 2023. Hva var den gjennomsnittlige prosentvise veksten per år?`, los: [
        D`Fra 2015 til 2023 er det 8 år: $8000\cdot b^8=9200$.`,
        D`$b^8=1,15$, så $b=1,15^{\frac{1}{8}}\approx 1,0176$.`,
        D`Veksten var omtrent 1,8 % per år. Å dele 15 % på 8 gir 1,875 %, og det er litt for mye. Grunnen er at hver ny prosent regnes av et større tall.`] },
      { eks: D`Halveringstiden til koffein i kroppen er omtrent 5 timer hos mange voksne. Du drikker en kopp kaffe med 90 mg koffein klokka 16. Hvor mye er igjen klokka 24?`, los: [
        D`Etter $t$ timer har mengden halvert seg $\frac{t}{5}$ ganger: $K(t)=90\cdot 0,5^{\frac{t}{5}}$.`,
        D`$K(8)=90\cdot 0,5^{1,6}\approx 30$. Ved midnatt er omtrent en tredel igjen, 30 mg.`,
        D`Vekstfaktoren per time er $0,5^{\frac{1}{5}}\approx 0,871$. Mengden synker altså med ca. 13 % i timen, og vi kunne skrevet $K(t)=90\cdot 0,871^t$.`] },
      D`### Når noe nærmer seg et annet tall enn null
      En kopp te på 85 °C i et rom på 20 °C blir ikke null grader. Det er *forskjellen* mellom teen og rommet, 65 grader, som krymper eksponentielt. Da skriver vi for eksempel $T(t)=20+65\cdot 0,96^t$, der $t$ er minutter. Asymptoten er $y=20$, altså romtemperaturen. Teen kommer så nær den vi vil, men ikke under.`,
      { tenk: D`En dam har vannliljer som dobler arealet hver dag. Etter 30 dager er dammen helt dekket. Når var den halvt dekket? Når var den dekket med omtrent 3 %?`, svar: D`Halvt dekket etter 29 dager. $0,5^5\approx 0,031$, så 3 % var dekket etter 25 dager. Fem dager før slutten så det altså nesten tomt ut.` }
    ], oppg: [
      { grad: 2, sp: abc(D`Avgjør om tabellene viser lineær eller eksponentiell vekst, og finn uttrykket. $x$ er 0, 1, 2 og 3.`, D`5, 8, 11, 14`, D`5, 10, 20, 40`, D`800, 600, 450, 337,5`), svar: svar(D`Lineær: $3x+5$`, D`Eksponentiell: $5\cdot 2^x$`, D`Eksponentiell: $800\cdot 0,75^x$`) },
      { grad: 4, sp: D`En eksponentialfunksjon har $f(2)=45$ og $f(4)=405$. Finn uttrykket.`, svar: D`$b^2=\frac{405}{45}=9$ gir $b=3$. $a\cdot 9=45$ gir $a=5$. $f(x)=5\cdot 3^x$.` },
      { grad: 5, sp: D`Vis at når $f(x)=a\cdot b^x$, så er $\frac{f(x+h)}{f(x)}$ det samme for alle $x$. Forklar med ord hva det betyr.`, linjer: 4, svar: D`$\frac{a\cdot b^{x+h}}{a\cdot b^x}=b^h$, som ikke inneholder $x$. På like lange tidsrom ganges verdien alltid med det samme tallet, uansett når vi begynner. Derfor har en eksponentialfunksjon en fast doblingstid.` }
    ] },
  { navn: "Logaritmer", ferd: ["m11-logaritmer"], inn: [
      D`Når er 1000 kr blitt til 2000 kr hvis renten er 4 % per år? Vi må løse $1,04^x=2$. Den ukjente står i eksponenten, og der hjelper verken røtter eller abc-formelen. Vi trenger en ny regneart som svarer på spørsmålet: «Hvilken eksponent gir dette tallet?»`,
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
      { eks: D`Hvor lang tid tar det før 1000 kr er blitt 2000 kr med 4 % rente per år? Hva om startbeløpet var 50 000 kr og vi ventet på 100 000?`, los: [
        D`$1000\cdot 1,04^x=2000$ gir $1,04^x=2$.`,
        D`$x=\frac{\lg 2}{\lg 1,04}\approx 17,7$. Det tar nesten 18 år.`,
        D`Med 50 000 blir likningen etter deling den samme, $1,04^x=2$. **Doblingstiden** avhenger bare av vekstfaktoren.`] },
      { feil: D`$\frac{\lg 20}{\lg 2}=\lg 10=1$`, rett: D`Regelen sier at $\lg 20-\lg 2=\lg\frac{20}{2}$. En brøk *av* logaritmer er noe annet: $\frac{\lg 20}{\lg 2}\approx\frac{1,301}{0,301}\approx 4,32$. Heller ikke $\lg(a+b)$ kan deles opp.` },
      { eks: D`I levende vesener er andelen karbon-14 omtrent konstant. Når de dør, halveres den hvert 5730. år. Ismannen Ötzi ble funnet i en isbre i Alpene i 1991, og han hadde omtrent 53 % igjen. Hvor gammel er han?`, los: [
        D`Andelen etter $t$ år er $0,5^{\frac{t}{5730}}$. Vi løser $0,5^{\frac{t}{5730}}=0,53$.`,
        D`Ta logaritmen: $\frac{t}{5730}\cdot\lg 0,5=\lg 0,53$.`,
        D`$t=5730\cdot\frac{\lg 0,53}{\lg 0,5}\approx 5250$. Han levde for rundt 5250 år siden, lenge før pyramidene i Egypt ble bygd.`] },
      D`### Når den ukjente står inne i logaritmen
      Da går vi motsatt vei: Få logaritmen alene, og bruk begge sider som eksponent for 10.`,
      { eks: D`Løs likningene **a** $\;2\lg x+1=7$ **b** $\;\lg x+\lg(x-15)=2$.`, los: [
        D`**a** $2\lg x=6$, så $\lg x=3$ og $x=10^3=1000$.`,
        D`**b** Slå sammen med den første regelen: $\lg\left(x(x-15)\right)=2$. Da er $x(x-15)=10^2=100$.`,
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
        D`$b=\sqrt[3]{2,7}\approx 1,392$. Veksten er omtrent 39 % i timen.`,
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
      { grad: 2, sp: MED + D`Antall ulver av en art minker med 6 % per år. Nå er det 850 dyr. Sett opp en modell og finn når det er under 500.`, svar: D`$850\cdot 0,94^x=500$ gir $x=\frac{\lg\frac{500}{850}}{\lg 0,94}\approx 8,6$. Etter knapt 9 år.` },
      { grad: 3, sp: UTEN + D`En potensfunksjon har $f(2)=12$ og $f(4)=48$. Finn uttrykket.`, svar: D`Doblet $x$ gir 4 ganger så stor verdi, så $b=2$. $a\cdot 4=12$ gir $a=3$. $f(x)=3x^2$.` },
      { grad: 3, sp: MED + D`En sum på 60 000 kr vokste til 81 000 kr på 7 år. Hva var den årlige renten i gjennomsnitt?`, svar: D`$b=1,35^{\frac{1}{7}}\approx 1,0438$. Omtrent 4,4 % per år.` },
      { grad: 4, sp: UTEN + D`Løs likningen $\lg(x+6)=2\lg x$.`, svar: D`$x+6=x^2$ gir $x=3$ eller $x=-2$. $\lg(-2)$ finnes ikke, så $x=3$.` },
      { grad: 4, sp: MED + abc(D`Et verksted har 45 000 kr i faste kostnader i måneden, og 120 kr per produsert lampe.`, D`Finn et uttrykk $E(x)$ for kostnaden per lampe når det lages $x$ lamper.`, D`Hvor mange må lages for at kostnaden per lampe skal bli under 200 kr?`, D`Hva er den vannrette asymptoten, og hva betyr den?`), bred: true, svar: svar(D`$E(x)=\frac{120x+45\,000}{x}$`, D`$\frac{45\,000}{x}<80$ gir $x>562,5$, altså minst 563 lamper.`, D`$y=120$. Kostnaden per lampe kan ikke komme ned i 120 kr.`) },
      { grad: 5, sp: UTEN + D`Løs likningen $10^{2x}-7\cdot 10^x+10=0$. Tips: Sett $u=10^x$.`, svar: D`$u^2-7u+10=0$ gir $u=2$ eller $u=5$. Da er $x=\lg 2$ eller $x=\lg 5$.` },
      { grad: 5, sp: MED + D`Et by har 90 000 innbyggere og vokser med 1,2 % per år. En annen har 120 000 og minker med 0,8 % per år. Når er de like store, og hvor mange bor det da i hver?`, svar: D`$90\,000\cdot 1,012^x=120\,000\cdot 0,992^x$ gir $\left(\frac{1,012}{0,992}\right)^x=\frac{4}{3}$, så $x=\frac{\lg\frac{4}{3}}{\lg\frac{1,012}{0,992}}\approx 14,4$ år. Da bor det ca. 106 900 i hver.` }
    ] }
  ],
  sam: [
    D`Rasjonal funksjon: brøk med polynomer. Loddrett asymptote der nevneren er null og telleren ikke er det. Vannrett asymptote finner vi ved å tenke på svært store $x$.`,
    D`Potensfunksjon $a\cdot x^b$: $x$ står i grunntallet. Ganges $x$ med $k$, ganges verdien med $k^b$.`,
    D`Potenslikning: få potensen alene og ta roten. Jevn eksponent kan gi to løsninger.`,
    D`Eksponentialfunksjon $a\cdot b^x$: $a$ er startverdien og $b$ vekstfaktoren. Forholdet mellom et tall og det forrige er konstant.`,
    D`$\lg a$ er eksponenten som gir $10^{\lg a}=a$. $\lg(ab)=\lg a+\lg b$, $\lg\frac{a}{b}=\lg a-\lg b$ og $\lg a^x=x\lg a$.`,
    D`Eksponentiallikning: få potensen alene, ta logaritmen på begge sider, og flytt eksponenten ned.`] },
]];
}
