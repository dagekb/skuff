/* Lærebok: Matematikk R1, kapittel 13 (vurdering, eksamen og den andre konvolutten). Se matte-r1.js for hodet og figurhjelperne.
   Eksamensreglene: Udir, desember 2026. Breen: NVE (frontmålinger og massebalanse, Rapport 41/2026), J. Oerlemans, Annals of Glaciology 24 (1997), H. Åkesson mfl., The Cryosphere 19 (2025). */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
const LB = t => 2967 / (1 + 129.7 * Math.exp(-.0861 * t));
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 13 */
{ navn: "Eksamen og den andre konvolutten", laer: [
    "Vite hva som blir vurdert i R1, og hva som skiller et middels svar fra et godt",
    "Forberede deg til en skriftlig eksamen uten datamaskin",
    "Løse et helt øvingssett i to deler og rette det selv",
    "Svare på hva en modell kan si om framtida"],
  inn: [
    D`Dette kapitlet har tre deler. Først får du vite hvordan faget blir vurdert, og hva du må kunne med bare blyant og linjal. Så kommer et helt øvingssett med løsninger. Til slutt åpner vi den andre konvolutten og svarer på spørsmålet boka begynte med.`],
  del: [
/* ---------------------------------------------------------------- 13A */
  { navn: "Slik blir du vurdert", km: "KM3111 KM3114", inn: [
      D`I R1 får du én standpunktkarakter. Læreren setter den ut fra det du viser at du kan mot slutten av året, på prøver, i samtaler, i det selvstendige arbeidet og i arbeid med digitale verktøy og programmering. Noen kan i tillegg trekkes ut til eksamen, enten skriftlig eller muntlig. Den skriftlige lages av Utdanningsdirektoratet og er lik for hele landet. Den muntlige lages på skolen eller i fylket og har en forberedelsesdel.

      Et riktig svar er bare en del av det som teller. Læreren og sensoren ser etter om du velger en metode som passer, om en annen kan følge utregningen, om du begrunner, og om du vet hva svaret betyr. Her er to svar på samme oppgave.`,
      { eks: D`Temperaturen i en kopp te er $T(t)=20+60e^{-0,1t}$ grader etter $t$ minutter. Når synker temperaturen med 2 grader per minutt?`, navn: "To riktige svar", los: [
        D`**Svar A:** «$T'=-6e^{-0,1t}$. $-6e^{-0,1t}=-2$. $t=11$.»`,
        D`**Svar B:** «$T'(t)=60\cdot(-0,1)e^{-0,1t}=-6e^{-0,1t}$ etter kjerneregelen. Den er negativ fordi teen kjølner. At temperaturen synker med 2 grader per minutt, betyr at $T'(t)=-2$:

          $e^{-0,1t}=\frac{1}{3}$ gir $t=10\ln(3)\approx 11,0$.

          Etter omtrent 11 minutter synker den med 2 grader i minuttet. Da er $T=20+60\cdot\frac{1}{3}=40$ grader. Det er rimelig, for i starten sank den med 6 grader i minuttet.»`] },
      { f: graf({ x: [0, 40], y: [0, 90], steg: 10, stegY: 20, b: 390, h: 240, xnavn: "t", ynavn: "°C", f: [{ f: t => 20 + 60 * Math.exp(-.1 * t), farge: "bla", navn: "T", navnX: 27, ved: 1 }, { f: t => 40 - 2 * (t - 10 * Math.log(3)), fra: 0, til: 30, farge: "rod", stiplet: true }], punkt: [{ x: 10 * Math.log(3), y: 40, farge: "rod" }], linje: [{ x1: 0, y1: 20, x2: 40, y2: 20, farge: "graa", stiplet: true }] }), t: D`Tangenten i $t\approx 11$ har stigningstallet $-2$. En rask skisse som denne gjør svaret troverdig.` },
      D`Begge har regnet riktig. Svar A viser at eleven kan derivere og løse en likning, og det er bra. Svar B viser mer: hvilken regel som er brukt, hva fortegnet betyr, et eksakt svar, en avrunding med enhet og en kontroll. Det tok kanskje to minutter lenger. Legg også merke til hva som hadde skjedd med en liten feil. Hadde A skrevet $T'=6e^{-0,1t}$, ville likningen med $-2$ ikke hatt noen løsning, og ingen kunne sett hva eleven tenkte. I svar B hadde setningen om fortegnet avslørt feilen med en gang.

      Det samme gjelder når du skal ta stilling til en påstand.`,
      { eks: D`Er påstanden riktig? «Hvis $f'(a)=0$, har $f$ et topp- eller bunnpunkt i $x=a$.»`, navn: "Middels og godt", los: [
        D`**Middels svar:** «Nei, for eksempel $x^3$.»`,
        D`**Godt svar:** «Påstanden er gal. Et moteksempel er $f(x)=x^3$. Der er $f'(x)=3x^2$, så $f'(0)=0$. Men $f'(x)>0$ på begge sider av 0, så $f$ er voksende hele veien og har et terrassepunkt, ikke et ekstremalpunkt. Det som mangler i påstanden, er at $f'$ må *skifte fortegn* i $a$.»`,
        D`Forskjellen: Det gode svaret viser at moteksemplet virker, bruker fagordene riktig og reparerer påstanden.`] },
      D`### Når du viser høy kompetanse
      Du trenger ikke skrive langt. Men du skal kunne forklare *hvorfor* en regel gjelder, bruke flere deler av faget i samme oppgave, velge mellom metoder og si hva en modell bygger på. Et vanlig kjennetegn på de beste besvarelsene er at de oppdager egne feil: «Dette kan ikke stemme, for arealet blir negativt. Jeg finner ikke feilen, men svaret må ligge mellom 0 og 10.» Det er mye bedre enn å late som ingenting.

      ### Muntlig eksamen
      På en muntlig eksamen får du vise det en skriftlig prøve ikke fanger. Du legger fram noe du har forberedt, og svarer på spørsmål fra læreren din og en sensor. Tren på å svare høyt på korte spørsmål som begynner med «hvorfor»: Hvorfor deler vi på $h$ før vi lar $h$ gå mot null? Hvorfor må vi sjekke endepunktene? Hvorfor er $f^{-1}$ ikke det samme som $\frac{1}{f}$? Hvorfor bommet modellene av breen?

      Får du et spørsmål du ikke kan svare på, så si hva du *kan* si. «Jeg husker ikke beviset, men jeg vet at det begynner med definisjonen, og jeg kan prøve.» Bruker du KI når du forbereder deg, må du kunne forsvare hvert ord selv. Hva som er lov underveis i året, sier læreren din.`
    ], oppg: [
      { grad: 1, sp: D`Hva mangler i dette svaret? «$A(x)=x(20-2x)$, $A'=20-4x=0$, $x=5$.» Oppgaven var: Finn det største arealet en innhegning langs en vegg kan ha når du har 20 meter gjerde.`, svar: D`Svaret på det som ble spurt om: arealet, $A(5)=50$ m². Dessuten hva $x$ er, og en begrunnelse for at det er et toppunkt.` },
      { grad: 3, sp: D`Skriv et bedre svar: «$\lim_{x\to 2}\frac{x^2-4}{x-2}=\frac{0}{0}=0$.»`, svar: D`Innsetting gir $\frac{0}{0}$, som ikke er et tall, så vi må skrive om. For $x\neq 2$ er $\frac{(x-2)(x+2)}{x-2}=x+2$. Grenseverdien er 4.` },
      { grad: 5, sp: D`Velg et bevis fra boka. Forklar det høyt på to minutter for en annen, uten å se i boka. Hvor stoppet det opp? Skriv ned tre spørsmål en sensor kunne stilt.`, svar: D`Svarene er ulike. Gode spørsmål handler om *forutsetningene* («må $f$ være deriverbar her?») og om *det avgjørende steget* («hvorfor la du til og trakk fra det samme?»).` }
    ] },
/* ---------------------------------------------------------------- 13B */
  { navn: "Eksamen uten datamaskin", km: "KM3111 KM3119", inn: [
      D`Fra og med våren 2027 er den skriftlige eksamenen i matematikk annerledes enn før. Datamaskin er ikke lov på noen av delene. Alt skrives på papir. Du kan altså ikke bruke GeoGebra til å tegne, derivere eller finne en regresjon på selve eksamen.`,
      { tab: [["", "Del 1", "Del 2"], ["Tid", "3 timer", "2 timer"], ["Lov", "Skrivesaker og linjal", "Egne notater på papir, trykte hjelpemidler, enkel vitenskapelig kalkulator"], ["Ikke lov", "Alt annet", "Datamaskin. Kalkulator som tegner grafer, løser likninger eller kan programmeres"]], t: "Skriftlig eksamen våren 2027. Kilde: Udir, desember 2026. Regler kan endres, så sjekk udir.no og spør læreren din." },
      D`GeoGebra og Python er fortsatt en del av faget. Du blir vurdert i dem gjennom året, og du kan få se et program eller et skjermbilde på papir og måtte forklare det. Hva som følger med i oppgavesettet, for eksempel formler, står i eksamensveiledningen for faget. Se etter den i god tid.

      ### Det du må kunne for hånd
      Gå gjennom lista, og sett merke ved det du er usikker på:

      - derivasjonsreglene, også kombinert, og definisjonen av den deriverte
      - grenseverdier ved faktorisering, ved å dele på høyeste potens og med konjugert uttrykk
      - likninger med $e^x$ og $\ln(x)$, og andregradslikninger
      - fortegnslinje, ekstremalpunkter, vendepunkter, tangent og en ryddig skisse
      - polynomdivisjon, fullstendige kvadrater og brøkregning
      - eksakte svar: $\ln(3)$, $\frac{\sqrt{2}}{2}$, $2e^{-1}$
      - vektorregning, og den kjente cosinusverdien når vinkelen er 30°, 45°, 60° eller 90°
      - lese et kort Python-program og fylle ut en tabell over variablene

      ### Regresjon uten datamaskin
      På del 2 kan du få en tabell og bli bedt om en modell. Da må du regne den ut fra noen få punkter. Velg punkter som ligger langt fra hverandre og ser typiske ut, og kontroller med dem du ikke brukte.`,
      { eks: D`En bakteriekultur dekker 3,0, 4,1, 5,6 og 7,7 cm² etter 0, 1, 2 og 3 timer. Lag en modell, og finn vekstfarten etter 2 timer.`, navn: "Modell med enkel kalkulator", los: [
        D`Se på kvotientene: $\frac{4,1}{3,0}\approx 1,37$, $\frac{5,6}{4,1}\approx 1,37$ og $\frac{7,7}{5,6}\approx 1,38$. De er nesten like, så veksten er omtrent eksponentiell.`,
        D`Bruk første og siste punkt: $3,0\cdot a^3=7,7$ gir $a=\sqrt[3]{2,567}\approx 1,369$.`,
        D`$A(t)=3,0\cdot 1,369^t$. Kontroll: $A(1)\approx 4,1$ og $A(2)\approx 5,6$.`,
        D`$A'(t)=3,0\cdot 1,369^t\cdot\ln(1,369)$, så $A'(2)\approx 5,62\cdot 0,314\approx 1,8$ cm² per time.`,
        D`Kontroll fra tabellen: $\frac{7,7-4,1}{2}=1,8$.`] },
      { eks: D`Du har derivert $f(x)=\sqrt{x^3+1}$ og fått $f'(x)=\frac{3x^2}{2\sqrt{x^3+1}}$. Kontroller med kalkulatoren.`, navn: "Sjekk en derivert", los: [
        D`Velg et enkelt tall, for eksempel $x=2$. Formelen gir $f'(2)=\frac{12}{2\cdot 3}=2$.`,
        D`Symmetrisk differanse med $h=0,01$: $\frac{\sqrt{2,01^3+1}-\sqrt{1,99^3+1}}{0,02}\approx 2,0000$.`,
        D`Det stemmer. Hadde du glemt kjernen, ville formelen gitt $\frac{1}{6}$, og feilen hadde vært avslørt på et halvt minutt.`] },
      D`### Tida og notatene
      Settet sier hvor mange poeng hver oppgave gir. Del tida på poengene, og sett av de siste ti minuttene til kontroll. Står du fast, setter du et merke og går videre. Ofte kan du løse c) uten å ha klart b), hvis du skriver hva du går ut fra.

      Egne notater er lov på del 2. Lag dem selv, og lag dem korte. Det meste av nytten ligger i arbeidet med å velge ut. To ark med regler, ett eksempel til hver metode og en huskeliste for hva et svar skal inneholde, er bedre enn en perm du må lete i.`
    ], oppg: [
      { grad: 1, sp: D`En del 1 har 42 poeng, og du vil ha 20 minutter til kontroll. Hvor mange minutter har du per poeng? Hva betyr det for en oppgave på 3 poeng?`, svar: D`$\frac{160}{42}\approx 3,8$ minutter per poeng, altså 11–12 minutter.` },
      { grad: 2, sp: UTEN + D`Anslå $\ln(10)$ når du vet at $\ln(2)\approx 0,693$ og $\ln(5)\approx 1,609$. Anslå så $\ln(8)$ og $\ln(2,5)$.`, svar: D`$\ln(10)=\ln(2)+\ln(5)\approx 0,693+1,609=2,302$. $\ln(8)=3\ln(2)\approx 2,079$. $\ln(2,5)=\ln(5)-\ln(2)\approx 0,916$.` },
      { grad: 4, sp: UTEN + D`Skisser grafen til $f(x)=xe^{-x}$ uten kalkulator. Finn nullpunkt, ekstremalpunkt, vendepunkt og hva som skjer når $x\to\infty$. Bruk at $e\approx 2,7$.`, svar: D`Nullpunkt $x=0$. $f'(x)=(1-x)e^{-x}$: toppunkt $\left(1, \frac{1}{e}\right)\approx(1;\ 0,37)$. $f''(x)=(x-2)e^{-x}$: vendepunkt $\left(2, \frac{2}{e^2}\right)\approx(2;\ 0,27)$. $f(x)\to 0$ når $x\to\infty$, og $f(x)\to-\infty$ når $x\to-\infty$.` }
    ] },
/* ---------------------------------------------------------------- 13C */
  { navn: "Øvingssett, del 1", km: "KM3098 KM3110 KM3111 KM3112 KM3116 KM3117 KM3118 KM3119", inn: [
      D`Settet er laget for denne boka. Et ekte sett kan ha andre oppgavetyper og en annen fordeling av poengene. Bruk bare skrivesaker og linjal, og sett av tre timer. Del 1 har 42 poeng. Alle svar skal ha utregning eller begrunnelse. Gi eksakte svar.

      Bruk de første fem minuttene på å lese gjennom alt. Sett en liten ring rundt de oppgavene du vet at du får til, og begynn med dem. Skriv på hvert ark hvilken oppgave det hører til, og la det være plass til å føye til noe senere. Bli ferdig med en deloppgave før du går videre, men gi deg selv en grense: Har du ikke skrevet noe nytt på fem minutter, er det på tide å bytte oppgave.`,
      { eks: D`Hva betyr ordene i oppgavene?`, navn: "Les bestillingen", los: [
        D`**Finn** og **bestem:** Regn ut, og vis hvordan.`,
        D`**Vis at:** Svaret er gitt. Du skal vise hver overgang fram til det.`,
        D`**Undersøk** og **avgjør:** Ta stilling, og begrunn. Et moteksempel holder hvis noe er galt.`,
        D`**Skisser:** Riktig form og riktige punkter, men ikke nødvendigvis nøyaktig målestokk.`] },
      D`### Oppgave 1 (4 poeng)
      Deriver funksjonene.

      **a)** $f(x)=2x^3-\frac{4}{x}$

      **b)** $g(x)=x^2\cdot e^{3x}$

      **c)** $h(x)=\frac{\ln(x)}{x^2}$

      ### Oppgave 2 (3 poeng)
      Bestem grenseverdiene.

      **a)** $\lim_{x\to 3}\frac{x^2-9}{x^2-x-6}$

      **b)** $\lim_{x\to\infty}\frac{3x^2-x}{2x^2+5}$

      **c)** $\lim_{x\to 0}\frac{\sqrt{x+4}-2}{x}$

      ### Oppgave 3 (4 poeng)
      Løs likningene.

      **a)** $e^{2x}-5e^x+6=0$

      **b)** $\ln(x)+\ln(x+2)=\ln(15)$

      ### Oppgave 4 (1 poeng)
      Skriv så enkelt som mulig: $\ln(8e^2)-3\ln(2)$

      ### Oppgave 5 (3 poeng)
      Funksjonen $f$ er gitt ved

      $$f(x)=\cases{ax^2+b & x<1\\2x+\ln(x) & x\geq 1}$$

      Bestem $a$ og $b$ slik at $f$ blir både kontinuerlig og deriverbar i $x=1$.

      ### Oppgave 6 (7 poeng)
      Funksjonen $f$ er gitt ved $f(x)=-x^3+3x^2$.

      **a)** Finn nullpunktene.

      **b)** Finn topp- og bunnpunktet på grafen.

      **c)** Finn vendepunktet og likningen for vendetangenten.

      **d)** Skisser grafen.

      **e)** Hva er den største og den minste verdien til $f$ når $-2\leq x\leq 3$?

      ### Oppgave 7 (3 poeng)
      Funksjonen $f$ er gitt ved $f(x)=x^3+2x-1$.

      **a)** Forklar hvorfor $f$ har en omvendt funksjon.

      **b)** Bestem $\left(f^{-1}\right)'(2)$.

      ### Oppgave 8 (5 poeng)
      Punktene $A=(1, 1)$, $B=(5, 3)$ og $C=(2, 4)$ er hjørner i en trekant.

      **a)** Bestem vinkel $A$.

      **b)** Bestem arealet av trekanten.

      **c)** Punktet $D$ ligger på linja gjennom $A$ og $B$ slik at $CD$ står vinkelrett på $AB$. Bestem koordinatene til $D$.

      ### Oppgave 9 (4 poeng)
      **a)** Bruk definisjonen av den deriverte til å vise at $f(x)=\frac{1}{x}$ har $f'(x)=-\frac{1}{x^2}$.

      **b)** Vis at $x\ln(x)\geq x-1$ for alle $x>0$.

      ### Oppgave 10 (2 poeng)
      Hva skriver programmet, og hva er det programmet prøver å finne?`,
      { f: kode(["def f(x):", "    return x**2 - 2", "", "a = 1", "b = 2", "for i in range(3):", "    m = (a + b)/2", "    if f(m) > 0:", "        b = m", "    else:", "        a = m", "print(a, b)"]) },
      D`### Oppgave 11 (3 poeng)
      Grafen til den *deriverte* av en funksjon $f$ er tegnet under.

      **a)** For hvilke $x$ har $f$ toppunkt og bunnpunkt?

      **b)** For hvilken $x$ har $f$ vendepunkt?

      **c)** Avgjør om påstanden er riktig: $f(0)>f(1)$`,
      { f: graf({ x: [-3, 4], y: [-3, 5], b: 380, h: 270, f: [{ f: x => (x + 1) * (x - 2), farge: "oransje", navn: "f′", navnX: 2.75, ved: -1 }] }), t: D`Grafen til $f'$ i oppgave 11` },
      D`### Oppgave 12 (3 poeng)
      Et punkt beveger seg slik at posisjonen etter $t$ sekunder er $\vec{r}(t)=[t^2-4t,\ t^2]$, der $t\geq 0$.

      **a)** Når beveger punktet seg rett oppover, og hvor er det da?

      **b)** Når står fartsvektoren vinkelrett på akselerasjonsvektoren? Hva vet du om banefarten akkurat da?

      ### Før du leverer
      Har du tid igjen, så bruk den på kontroller som går fort. Sett løsningene inn i likningene. Sjekk at tangenten går gjennom punktet. Se om skissen din passer med fortegnslinja. Regn ut ett punkt til på grafen. Les oppgavetekstene en gang til, og spør for hver: Har jeg svart på akkurat dette?

      Ta så en pause på minst en halvtime før del 2. På en virkelig eksamen går du rett videre, men her er det læringen som teller, ikke utholdenheten.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Ekstra: Deriver $f(x)=\ln(x^2+4)$, og finn stigningstallet til tangenten i $x=2$.`, svar: D`$f'(x)=\frac{2x}{x^2+4}$ og $f'(2)=\frac{4}{8}=\frac{1}{2}$.` },
      { grad: 3, sp: UTEN + D`Ekstra: For hvilke verdier av $k$ har $f(x)=x^3+kx$ nøyaktig ett nullpunkt? Bruk derivasjon eller faktorisering.`, svar: D`$x(x^2+k)=0$. $x=0$ er alltid et nullpunkt. For $k\geq 0$ er det det eneste. For $k<0$ er det tre.` },
      { grad: 4, sp: UTEN + D`Ekstra: $|\vec{a}|=2$, $|\vec{b}|=3$ og $|\vec{a}+\vec{b}|=\sqrt{19}$. Bestem vinkelen mellom $\vec{a}$ og $\vec{b}$.`, svar: D`$19=4+2\vec{a}\cdot\vec{b}+9$ gir $\vec{a}\cdot\vec{b}=3$. $\cos(\alpha)=\frac{3}{6}=\frac{1}{2}$, altså 60°.` }
    ] },
/* ---------------------------------------------------------------- 13D */
  { navn: "Øvingssett, del 2", km: "KM3109 KM3111 KM3115", inn: [
      D`Nå kan du bruke egne notater på papir, trykte hjelpemidler og en enkel vitenskapelig kalkulator. Du har to timer. Del 2 har 24 poeng. Les hele settet først. Oppgavene er uavhengige av hverandre, så du kan begynne med den du liker best. Regn omtrent fem minutter per poeng.

      Skriv opp uttrykket du taster inn, og ikke bare svaret. Da kan den som retter, se hva du har gjort, og du kan selv finne en tastefeil. Rund av først i det siste svaret, og oppgi enhet når størrelsen har en. Trenger du en graf for å se hva som skjer, så lag en rask skisse med tre–fire regnede punkter. Den behøver ikke være pen for å være nyttig.`,
      { eks: D`Du taster $\frac{1}{1+68}$ og skriver bare 0,0145 på arket. Hvorfor bør du skrive ned mer enn det?`, navn: "Vis hva du taster", los: [
        D`Skriv $\frac{1}{1+68}=\frac{1}{69}\approx 0,0145$. Da ser leseren hvor tallet kommer fra.`,
        D`Bruk brøken, ikke 0,0145, i neste utregning. $800\cdot\frac{1}{69}\approx 11,59$, mens $800\cdot 0,0145=11,6$. Her er forskjellen liten, men i en potens kan den bli stor.`] },
      D`### Oppgave 1 (6 poeng)
      I en kommune er det 2500 boliger. Antallet boliger med varmepumpe følger modellen

      $$N(t)=\frac{2400}{1+11e^{-0,35t}}$$

      der $t$ er antall år etter 1. januar 2020.

      **a)** Hvor mange boliger hadde varmepumpe da $t=0$? Hvilket tall nærmer modellen seg på lang sikt?

      **b)** Når har antallet nådd halvparten av det modellen nærmer seg?

      **c)** For modellen gjelder $N'=0,35\cdot N\cdot\left(1-\frac{N}{2400}\right)$. Bruk formelen til å vise at vekstfarten er størst når $N=1200$, og finn hvor stor den er.

      **d)** Modellen $M(t)=200\cdot 1,4^t$ ligger nær $N$ de to første årene. Forklar hvorfor den ikke kan brukes i 2030.

      ### Oppgave 2 (4 poeng)
      Et rektangel har ett hjørne i origo, to sider langs aksene og hjørnet $P$ på grafen til $f(x)=6e^{-0,5x}$, der $x>0$.`,
      { f: graf({ x: [0, 8], y: [0, 7], b: 390, h: 250, f: [{ f: x => 6 * Math.exp(-.5 * x), farge: "bla", navn: "f", navnX: 5.5, ved: 1 }], punkt: [{ x: 3, y: 6 * Math.exp(-1.5), farge: "rod", navn: "P", dx: 10, dy: -10 }] }, M => `<rect x="${n1(M.X(0))}" y="${n1(M.Y(6 * Math.exp(-1.5)))}" width="${n1(M.X(3) - M.X(0))}" height="${n1(M.Y(0) - M.Y(6 * Math.exp(-1.5)))}" fill="${FARGE.gul}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="1.8"/>`), t: "Rektanglet i oppgave 2 for én plassering av P" },
      D`**a)** Vis at arealet av rektanglet er $A(x)=6x\cdot e^{-0,5x}$.

      **b)** Bestem det største arealet rektanglet kan ha.

      **c)** Undersøk om det finnes et rektangel der *omkretsen* er mindre enn 6.

      ### Oppgave 3 (5 poeng)
      Tabellen viser temperaturen i en kopp kaffe. I rommet er det 21 °C.`,
      { tab: [["Tid (min)", "0", "10", "20", "30"], ["Temperatur (°C)", "85", "64", "50", "40,5"]] },
      D`**a)** Vis at *forskjellen* mellom kaffen og rommet synker omtrent eksponentielt.

      **b)** Bestem en modell på formen $T(t)=21+C\cdot e^{-kt}$.

      **c)** Hvor fort synker temperaturen etter 10 minutter? Svar både med modellen og med tallene i tabellen, og sammenlign.

      ### Oppgave 4 (5 poeng)
      To droner flyr i samme høyde. Etter $t$ sekunder er posisjonene, i meter, $\vec{a}(t)=[6t,\ 8t]$ og $\vec{b}(t)=[100-4t,\ 3t]$.

      **a)** Finn punktet der banene krysser hverandre, og avgjør om dronene kolliderer.

      **b)** Når er dronene nærmest hverandre, og hvor langt er det mellom dem da?

      **c)** Dronene skal holde minst 50 meters avstand. I hvor mange sekunder brytes regelen?

      ### Oppgave 5 (4 poeng)
      En tangent til grafen til $f(x)=\frac{1}{x}$, $x>0$, danner en trekant sammen med koordinataksene. Emil påstår: «Alle disse trekantene har samme areal.» Undersøk påstanden, og bevis eller motbevis den.

      ### Etterpå
      Skriv ned hvilken oppgave du er mest usikker på, og hvor sikker du er på hver av de andre, på en skala fra 1 til 5. Gjør det *før* du ser på løsningene. Var du sikker på noe som var galt, er det den feilen du lærer mest av.`
    ], oppg: [
      { grad: 3, sp: MED + D`Ekstra: En modell for snødybden er $S(t)=80e^{-0,02t}$ cm, der $t$ er dager. Når minker dybden med 1 cm per dag?`, svar: D`$S'(t)=-1,6e^{-0,02t}=-1$ gir $t=50\ln(1,6)\approx 23,5$ dager.` },
      { grad: 5, sp: MED + D`Ekstra: Finn det punktet på grafen til $y=e^x$ som ligger nærmest linja $y=x$. Hvor stor er avstanden?`, svar: D`Avstanden fra $(x, e^x)$ til linja er $\frac{e^x-x}{\sqrt{2}}$. $e^x-1=0$ gir $x=0$: punktet $(0, 1)$, avstand $\frac{1}{\sqrt{2}}\approx 0,71$. Tangenten der er parallell med linja.` }
    ] },
/* ---------------------------------------------------------------- 13E */
  { navn: "Løsninger til del 1", km: "KM3098 KM3110 KM3111 KM3112 KM3116 KM3117 KM3118 KM3119", inn: [
      D`Rett ditt eget svar før du leser løsningen. Gi poeng for det som *står* på arket, ikke for det du tenkte. En annen vei til målet er like god når hvert steg holder.`,
      { tab: [["Oppgave", "Svar"], ["1", D`$6x^2+\frac{4}{x^2}$, $\ xe^{3x}(2+3x)$, $\ \frac{1-2\ln(x)}{x^3}$`], ["2", D`$\frac{6}{5}$, $\ \frac{3}{2}$, $\ \frac{1}{4}$`], ["3", D`$x=\ln(2)$ eller $x=\ln(3)$; $\ x=3$`], ["4", "2"], ["5", D`$a=\frac{3}{2}$, $b=\frac{1}{2}$`], ["6", D`0 og 3; bunn $(0, 0)$, topp $(2, 4)$; $(1, 2)$, $y=3x-1$; 20 og 0`], ["7", D`$\frac{1}{5}$`], ["8", D`45°, 5, $D=(3, 2)$`], ["10", "1.375 1.5"], ["11", D`$-1$ og 2; $\frac{1}{2}$; riktig`], ["12", D`$t=2$ i $(-4, 4)$; $t=1$`]], t: "Kort fasit. Oppgave 9 er bevis." },
      { eks: D`Derivasjon og grenser`, navn: "Oppgave 1 og 2", los: [
        D`$\frac{4}{x}=4x^{-1}$, så $f'(x)=6x^2+4x^{-2}=6x^2+\frac{4}{x^2}$.`,
        D`Produktregelen, og kjerneregelen på $e^{3x}$: $g'(x)=2xe^{3x}+x^2\cdot 3e^{3x}=xe^{3x}(2+3x)$.`,
        D`Kvotientregelen: $h'(x)=\frac{\frac{1}{x}\cdot x^2-\ln(x)\cdot 2x}{x^4}=\frac{x-2x\ln(x)}{x^4}=\frac{1-2\ln(x)}{x^3}$.`,
        D`Faktoriser: $\frac{(x-3)(x+3)}{(x-3)(x+2)}=\frac{x+3}{x+2}\to\frac{6}{5}$ når $x\to 3$.`,
        D`Del på $x^2$ over og under: $\frac{3-\frac{1}{x}}{2+\frac{5}{x^2}}\to\frac{3}{2}$.`,
        D`Utvid med $\sqrt{x+4}+2$: $\frac{x}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\to\frac{1}{4}$.`] },
      { eks: D`Likninger og logaritmer`, navn: "Oppgave 3 og 4", los: [
        D`Sett $u=e^x$: $u^2-5u+6=(u-2)(u-3)=0$. $e^x=2$ eller $e^x=3$, altså $x=\ln(2)$ eller $x=\ln(3)$.`,
        D`$\ln(x(x+2))=\ln(15)$ gir $x^2+2x-15=0$, så $x=3$ eller $x=-5$. $\ln(-5)$ finnes ikke. Bare $x=3$ er en løsning.`,
        D`$\ln(8)+\ln(e^2)-\ln(2^3)=\ln(e^2)=2$.`] },
      { feil: D`Å svare $x=3$ og $x=-5$ i 3b.`, rett: D`Sett alltid prøve i logaritmelikninger. Overgangen fra to logaritmer til én kan gi falske løsninger, for $x(x+2)$ kan være positiv selv om begge faktorene er negative.` },
      { eks: D`Delt funksjon og drøfting`, navn: "Oppgave 5 og 6", f: graf({ x: [-3, 4], y: [-5, 21], stegY: 5, b: 380, h: 280, f: [{ f: x => -(x ** 3) + 3 * x * x, fra: -2, til: 3.4, farge: "bla", navn: "f", navnX: -1.6, ved: 1 }, { f: x => 3 * x - 1, fra: -1.2, til: 3.6, farge: "rod", stiplet: true }], punkt: [{ x: 0, y: 0, farge: "gronn" }, { x: 2, y: 4, farge: "gronn" }, { x: 1, y: 2, farge: "oransje" }, { x: -2, y: 20, farge: "gronn" }] }), los: [
        D`Kontinuerlig: $a+b=2\cdot 1+\ln(1)=2$. Deriverbar: $2a\cdot 1=2+\frac{1}{1}=3$. Altså $a=\frac{3}{2}$ og $b=\frac{1}{2}$.`,
        D`**6a:** $-x^3+3x^2=-x^2(x-3)=0$ gir $x=0$ og $x=3$.`,
        D`**6b:** $f'(x)=-3x^2+6x=-3x(x-2)$. Fortegnet går $-$, $+$, $-$. Bunnpunkt $(0, 0)$ og toppunkt $(2, 4)$.`,
        D`**6c:** $f''(x)=-6x+6$ skifter fortegn i $x=1$. Vendepunktet er $(1, 2)$. $f'(1)=3$, så $y=2+3(x-1)=3x-1$.`,
        D`**6d:** Merk av nullpunktene, bunnen, toppen og vendepunktet, og trekk en jevn kurve gjennom dem.`,
        D`**6e:** Sammenlign $f(-2)=20$, $f(0)=0$, $f(2)=4$ og $f(3)=0$. Størst er 20, minst er 0. Toppunktet er *ikke* den største verdien.`] },
      { eks: D`Omvendt funksjon og vektorer`, navn: "Oppgave 7 og 8", los: [
        D`**7a:** $f'(x)=3x^2+2>0$ for alle $x$. $f$ er voksende, altså injektiv, og har en omvendt.`,
        D`**7b:** $f(1)=2$ og $f'(1)=5$. Derfor er $\left(f^{-1}\right)'(2)=\frac{1}{5}$.`,
        D`**8a:** $\vec{AB}=[4, 2]$ og $\vec{AC}=[1, 3]$. $\cos(A)=\frac{4+6}{\sqrt{20}\cdot\sqrt{10}}=\frac{10}{\sqrt{200}}=\frac{1}{\sqrt{2}}$, så $A=45°$.`,
        D`**8b:** $\frac{1}{2}|4\cdot 3-1\cdot 2|=5$.`,
        D`**8c:** $D=(1+4t,\ 1+2t)$, $\vec{CD}=[4t-1,\ 2t-3]$. $4(4t-1)+2(2t-3)=20t-10=0$ gir $t=\frac{1}{2}$ og $D=(3, 2)$.`] },
      { eks: D`To bevis`, navn: "Oppgave 9", los: [
        D`**a:** Telleren først: $\frac{1}{x+h}-\frac{1}{x}=\frac{x-(x+h)}{x(x+h)}=\frac{-h}{x(x+h)}$.

          Del på $h$: $\frac{f(x+h)-f(x)}{h}=\frac{-1}{x(x+h)}$. Når $h\to 0$, går dette mot $-\frac{1}{x^2}$.`,
        D`**b:** La $g(x)=x\ln(x)-x+1$. Produktregelen gir $g'(x)=\ln(x)+x\cdot\frac{1}{x}-1=\ln(x)$, som er negativ for $0<x<1$ og positiv for $x>1$.`,
        D`Altså har $g$ sin minste verdi i $x=1$, og $g(1)=0$. Da er $g(x)\geq 0$ for alle $x>0$, og det er påstanden.`] },
      { eks: D`Program, graf og bevegelse`, navn: "Oppgave 10, 11 og 12", los: [
        D`**10:** $m=1,5$: $f(m)=0,25>0$, så $b=1,5$. $m=1,25$: $f(m)<0$, så $a=1,25$. $m=1,375$: $f(m)=1,890625-2<0$, så $a=1,375$. Det skriver 1.375 1.5 og nærmer seg $\sqrt{2}$ ved halvering.`,
        D`**11a:** $f'$ går fra pluss til minus i $x=-1$ (toppunkt) og fra minus til pluss i $x=2$ (bunnpunkt).`,
        D`**11b:** $f'$ har bunnpunkt i $x=\frac{1}{2}$. Der er $f''=0$ med fortegnsskifte. **11c:** $f'<0$ mellom 0 og 1, så $f$ er avtakende der. Påstanden er riktig.`,
        D`**12a:** $\vec{v}=[2t-4,\ 2t]$. $2t-4=0$ gir $t=2$, og andrekoordinaten er $4>0$. Punktet er i $(-4, 4)$.`,
        D`**12b:** $\vec{a}=[2, 2]$. $2(2t-4)+2\cdot 2t=8t-8=0$ gir $t=1$. Da er banefarten minst: $\vec{v}\cdot\vec{a}$ går fra negativ til positiv, så farten slutter å synke og begynner å øke.`] },
      D`### Hva sier resultatet?
      Legg ikke for mye vekt på poengsummen. Det finnes ingen fast grense mellom karakterene her, og på en ekte eksamen vurderer sensorene helheten. Se heller på hvor poengene forsvant, og sorter dem i tre bunker.

      Den første bunken er *slurv*: et fortegn, en glemt parentes, et tall skrevet feil av. Den blir mindre av å øve på kontroll, ikke av å øve på stoff. Gå tilbake og finn ut hvilken kontroll som ville avslørt hver feil. Innsetting i likningen? Et raskt blikk på skissen? En enhet?

      Den andre er *hull*: Du visste ikke hvordan du skulle begynne. Skriv ned hvilket delkapittel oppgaven hører til, og gjør oppgavene med to og tre prikker der før du prøver settet igjen. Det tar en time eller to per hull, og det er den mest lønnsomme tida du bruker.

      Den tredje er *forklaring*: Regningen var riktig, men begrunnelsen manglet. Her holder det ofte med én setning til. Øv på å skrive den setningen hver gang, også i oppgaver der ingen har bedt om den. «Altså er $f$ avtakende der» eller «fordi $e^x$ aldri er null» tar fem sekunder.

      Vent en uke eller to før du tar settet på nytt. Får du til en oppgave du nettopp har sett løsningen på, viser det bare at du husker løsningen.`
    ], oppg: [
      { grad: 2, sp: D`Velg to av dine egne feil fra del 1. Skriv for hver av dem hvilken bunke den hører til, og hvilken kontroll som ville avslørt den.`, svar: D`Svarene er ulike. Eksempel: «Feil fortegn i $y=3x-1$. Slurv. Innsetting av $(1, 2)$ ville avslørt det på fem sekunder.»` },
      { grad: 4, sp: D`Lag en ny versjon av oppgave 5 der $f$ er $ax^2+b$ for $x<2$ og en funksjon du velger selv for $x\geq 2$. Kan du velge funksjonen slik at det *ikke* finnes noen løsning?`, svar: D`Er $g$ funksjonen til høyre, må $4a+b=g(2)$ og $4a=g'(2)$. Det har alltid nøyaktig én løsning når $g$ er deriverbar (fra høyre) i 2. Uten løsning blir det bare hvis $g$ mangler derivert der, for eksempel $g(x)=\sqrt{x-2}$.` }
    ] },
/* ---------------------------------------------------------------- 13F */
  { navn: "Løsninger til del 2", km: "KM3109 KM3111 KM3115", inn: [
      D`I del 2 teller forklaringen mer enn i del 1, for kalkulatoren kan ikke gjøre den for deg. Løsningene her er skrevet slik en god besvarelse kunne sett ut, med litt flere mellomregninger enn du trenger.`,
      { eks: D`Varmepumpene`, navn: "Oppgave 1", los: [
        D`**a:** $N(0)=\frac{2400}{12}=200$. Når $t\to\infty$, går $e^{-0,35t}$ mot 0 og $N$ mot 2400.`,
        D`**b:** $N=1200$ når nevneren er 2, altså $11e^{-0,35t}=1$. $t=\frac{\ln(11)}{0,35}\approx 6,85$. Det er i november 2026.`,
        D`**c:** Se på $N'$ som en funksjon av $N$: $0,35N-\frac{0,35}{2400}N^2$. Det er en parabel som krummer nedover med nullpunkter i 0 og 2400. Toppunktet ligger midt mellom, i $N=1200$.`,
        D`Da er $N'=0,35\cdot 1200\cdot\frac{1}{2}=210$ boliger per år.`,
        D`**d:** $M(10)=200\cdot 1,4^{10}\approx 5785$. Det er mer enn dobbelt så mange boliger som det finnes i kommunen. $M$ mangler en bremse, og den blir viktig når mange alt har varmepumpe.`] },
      D`Legg merke til at c) kan løses uten å derivere i det hele tatt. Du kan også derivere uttrykket med hensyn på $N$ og få $0,35-\frac{0,7}{2400}N=0$. Begge deler er fullgode svar.`,
      { eks: D`Rektanglet`, navn: "Oppgave 2", los: [
        D`**a:** Bredden er $x$ og høyden er $f(x)=6e^{-0,5x}$. Arealet er $x\cdot 6e^{-0,5x}=6xe^{-0,5x}$.`,
        D`**b:** $A'(x)=6e^{-0,5x}+6x\cdot(-0,5)e^{-0,5x}=6e^{-0,5x}(1-0,5x)$.`,
        D`$e^{-0,5x}$ er alltid positiv, så $A'$ skifter fortegn fra pluss til minus i $x=2$. Det største arealet er $A(2)=12e^{-1}\approx 4,41$.`,
        D`**c:** $O(x)=2x+12e^{-0,5x}$, $O'(x)=2-6e^{-0,5x}=0$ gir $e^{-0,5x}=\frac{1}{3}$ og $x=2\ln(3)\approx 2,20$. $O'$ går fra minus til pluss, så dette er den minste verdien.`,
        D`$O(2\ln(3))=4\ln(3)+4\approx 8,39$. Omkretsen er aldri mindre enn det, så et rektangel med omkrets under 6 finnes ikke.`] },
      { eks: D`Kaffen`, navn: "Oppgave 3", los: [
        D`**a:** Forskjellene er 64, 43, 29 og 19,5. Kvotientene er $\frac{43}{64}\approx 0,672$, $\frac{29}{43}\approx 0,674$ og $\frac{19,5}{29}\approx 0,672$. De er nesten like, så forskjellen synker eksponentielt.`,
        D`**b:** $C=85-21=64$. Bruk siste måling: $64e^{-30k}=19,5$ gir $k=-\frac{1}{30}\ln\left(\frac{19,5}{64}\right)\approx 0,0396$. $T(t)=21+64e^{-0,0396t}$.`,
        D`Kontroll: $T(10)\approx 64,1$ og $T(20)\approx 50,0$.`,
        D`**c:** $T'(t)=-2,53e^{-0,0396t}$, så $T'(10)\approx -1,71$ °C per minutt.`,
        D`Fra tabellen: $\frac{50-85}{20}=-1,75$ °C per minutt. Tallene er nesten like. Det siste er et gjennomsnitt over 20 minutter, så en liten forskjell er ventet.`] },
      { eks: D`Dronene`, navn: "Oppgave 4", los: [
        D`**a:** $6t=100-4s$ og $8t=3s$. Den andre gir $s=\frac{8}{3}t$. Innsatt: $6t+\frac{32}{3}t=100$, så $t=6$ og $s=16$. Banene krysser i $(36, 48)$.`,
        D`Den første dronen er der etter 6 sekunder, den andre etter 16. De kolliderer ikke.`,
        D`**b:** $\vec{d}(t)=\vec{b}-\vec{a}=[100-10t,\ -5t]$ og $|\vec{d}|^2=(100-10t)^2+25t^2=125t^2-2000t+10\,000$.`,
        D`Den deriverte $250t-2000$ er null for $t=8$ og går fra minus til pluss. $|\vec{d}(8)|=|[20, -40]|=\sqrt{2000}\approx 44,7$ meter.`,
        D`**c:** $125t^2-2000t+10\,000<2500$ gir $t^2-16t+60<0$, altså $(t-6)(t-10)<0$. Regelen brytes i 4 sekunder, fra $t=6$ til $t=10$.`] },
      { eks: D`Emils påstand`, navn: "Oppgave 5", f: graf({ x: [0, 5], y: [0, 5], b: 330, h: 290, f: [{ f: x => 1 / x, fra: .2, til: 5, farge: "bla" }, { f: x => 4 - 4 * x, fra: 0, til: 1, farge: "rod" }, { f: x => 1 - x / 4, fra: 0, til: 4, farge: "gronn" }], punkt: [{ x: .5, y: 2, farge: "rod" }, { x: 2, y: .5, farge: "gronn" }] }), los: [
        D`Prøv først: I $x=1$ er tangenten $y=-x+2$, og arealet er $\frac{2\cdot 2}{2}=2$. I $x=2$ er den $y=-\frac{1}{4}x+1$, og arealet er $\frac{4\cdot 1}{2}=2$. Påstanden ser riktig ut.`,
        D`Bevis for et vilkårlig punkt $\left(a, \frac{1}{a}\right)$ med $a>0$. $f'(a)=-\frac{1}{a^2}$ gir tangenten $y=\frac{1}{a}-\frac{1}{a^2}(x-a)=-\frac{1}{a^2}x+\frac{2}{a}$.`,
        D`Skjæring med $y$-aksen: $\frac{2}{a}$. Med $x$-aksen: $\frac{1}{a^2}x=\frac{2}{a}$ gir $x=2a$.`,
        D`Arealet er $\frac{1}{2}\cdot 2a\cdot\frac{2}{a}=2$, uansett hva $a$ er. Emil har rett.`] },
      { feil: D`«Jeg prøvde $a=1$, $a=2$ og $a=10$ og fikk 2 hver gang. Altså er påstanden bevist.»`, rett: D`Tre eksempler er en god grunn til å *tro* på påstanden, men ikke et bevis. Først når du regner med bokstaven $a$, dekker du alle tilfellene. Eksemplene er likevel verdt å ta med, for de viser at du har undersøkt.` },
      D`### Når du har rettet begge delene
      Sammenlign de to delene. Mange gjør det best på del 1, fordi oppgavene der er korte og metoden er lett å kjenne igjen. Gjelder det deg, bør du øve på å *begynne*: Les en lang oppgave, og skriv bare det første steget. Hva er ukjent, hva er oppgitt, og hvilket ord i teksten forteller hvilken metode som passer? Gjør det med fem oppgaver fra «Test deg selv» uten å regne dem ut.

      Andre gjør det best på del 2 og mister poeng på regning uten kalkulator. Da hjelper det å øve litt hver dag i noen uker, heller enn mye én kveld. Ti minutter med brøk, potenser og derivasjon om dagen gir resultater fort.

      Se også på hvordan du brukte tida. Skrev du ned klokkeslettet ved hver oppgave, ser du hvor det stoppet opp. Den vanligste tidstyven er ikke de vanskelige oppgavene, men en lett oppgave der du ikke ville gi deg med en regnefeil. Lær deg å gå videre og komme tilbake.`
    ], oppg: [
      { grad: 3, sp: MED + D`I kaffeoppgaven: Når er kaffen 30 °C ifølge modellen? Tror du på svaret?`, svar: D`$64e^{-0,0396t}=9$ gir $t=\frac{\ln(64/9)}{0,0396}\approx 49,5$ minutter. Det er 20 minutter etter siste måling, men modellen har en god begrunnelse og har passet hele veien, så det er rimelig hvis romtemperaturen er den samme.` },
      { grad: 4, sp: UTEN + D`Undersøk om trekantene i oppgave 5 har samme areal også for $f(x)=\frac{k}{x}$, der $k>0$.`, svar: D`Tangenten i $a$: $y=-\frac{k}{a^2}x+\frac{2k}{a}$. Den skjærer aksene i $\frac{2k}{a}$ og $2a$. Arealet er $2k$, altså likt for alle $a$.` },
      { grad: 5, sp: UTEN + D`Finnes det andre funksjoner med samme egenskap? Undersøk $f(x)=\frac{1}{x^2}$, og si hva som gjør $\frac{1}{x}$ spesiell.`, svar: D`Tangenten i $a$: $y=-\frac{2}{a^3}x+\frac{3}{a^2}$. Skjæringer: $\frac{3}{a^2}$ og $\frac{3a}{2}$. Arealet er $\frac{9}{4a}$, som avhenger av $a$. For $\frac{1}{x}$ er produktet av koordinatene, $x\cdot f(x)$, konstant, og skjæringspunktene er akkurat dobbelt så store som koordinatene.` }
    ] },
/* ---------------------------------------------------------------- 13G */
  { navn: "Den andre konvolutten", km: "KM3109 KM3114", inn: [
      D`I 2003 lå fronten av Nigardsbreen 2373 meter innenfor stedet den lå i 1900, og breen hadde gått fram i femten år. Finn lappen du skrev i kapittel 9. Hva trodde du kom til å skje? Her er målingene fra 2004 til 2026.`,
      { f: serie({ til: 2026, x: [1900, 2030], y: [0, 3500], h: 310, f: [{ f: a => LB(a - 1900), fra: 1900, til: 1988, farge: "graa" }, { f: a => LB(a - 1900), fra: 1988, til: 2027, farge: "graa", stiplet: true }] }, M => Object.keys(BRE).filter(a => +a > 2003).map(a => `<circle cx="${n1(M.X(+a))}" cy="${n1(M.Y(BRE[a]))}" r="4.2" fill="${FARGE.rod}" stroke="var(--kort)" stroke-width=".8"/>`).join("") + tx(M.X(1976), M.Y(3080), "modellen fra 1988", { s: 15, f: "graa" }) + tx(M.X(2012), M.Y(2080), "etter 2003", { s: 16, f: "rod" })), t: "Hele måleserien, 1900–2026. Kilde: NVE." },
      D`Breen snudde en gang til. På 23 år har fronten trukket seg 779 meter tilbake. I 2019 passerte den 2967 meter, taket i den logistiske modellen. I 2026 lå den 3152 meter innenfor stedet fra 1900. Det var aldri noe tak.

      Forklaringen ligger i regnskapet for snø og smelting, massebalansen, som NVE har målt siden 1962.`,
      { tab: [["Periode", "Snitt per år", "Fronten"], ["1962–1988", "+0,07 m", "trekker seg tilbake, så stopper den"], ["1989–2000", "+0,57 m", "går fram"], ["2001–2025", "−0,22 m", "trekker seg tilbake fra 2003"]], t: "Massebalansen på Nigardsbreen i meter vann. Regnet ut fra NVEs årlige tall." },
      D`Den første raden ser merkelig ut. Regnskapet gikk i pluss, og likevel trakk fronten seg over 800 meter tilbake. En viktig grunn er at det tar mange år før det som skjer øverst på breen, merkes nede ved fronten. Rundt 1970 svarte fronten fortsatt på årene før 1962. Etter 2000 er regnskapet negativt, mest fordi mer snø og is smelter om sommeren enn før.`,
      { eks: D`Fronten gikk fra 2373 m i 2003 til 3152 m i 2026. Hvor ligger den i 2040?`, navn: "To måter å spå på", los: [
        D`Farten i perioden er $\frac{3152-2373}{23}\approx 33,9$ meter per år.`,
        D`**Slik mange skriver:** «I 2040 er $R=3152+14\cdot 33,9\approx 3626$ m.»`,
        D`**Slik du nå kan skrive:** «Hvis tilbaketrekningen fortsetter med samme fart som i snittet for 2003–2026, ligger fronten omtrent 3630 meter innenfor i 2040. Farten har variert mye før, og den avhenger av klimaet og av terrenget foran og under isen. Derfor viser regnestykket en retning og en størrelse, ikke et sted.»`,
        D`Regningen er den samme. Forskjellen er at det andre svaret sier hva det bygger på, så leseren kan vurdere om det holder.`] },
      D`### Den beste modellen
      Kunne noen ha visst det? I 1997 publiserte den nederlandske forskeren Johannes Oerlemans en modell av Nigardsbreen. Den var av et helt annet slag enn våre. Den bygde ikke på formen til en kurve, men på hvordan is flyter, på terrenget under breen og på målt massebalanse. Den gjenskapte lengden på breen siden 1748 nesten perfekt.

      Oerlemans lot modellen gå videre. *Hvis* klimaet ble som i årene 1962–1993, ville breen gå fram omtrent 800 meter. Det skjedde ikke. Var modellen dårlig? Nei. Klimaet ble ikke slik. Og det visste han godt at det kunne hende, for han kjørte også andre utgaver. *Hvis* temperaturen steg med 0,02 grader i året, ville breen gå litt fram en stund og så trekke seg raskt tilbake, og i 2100 ville bare en tidel av isen fra 1950 være igjen. Fortiden ga ham modellen. Den ga ham ikke framtida.

      ### Svaret
      I åpningen av boka spurte vi hva en modell egentlig kan si om framtida. Nå har du sett seks modeller av den samme breen: fire polynomer, en eksponentialfunksjon og en logistisk. Alle ble derivert riktig. Alle regnestykkene holdt. Likevel bommet alle, for *hvis*-delen holdt ikke.

      Her er svaret: **En modell sier ikke hva som vil skje. Den sier hva som følger av det du antar.** Det høres kanskje mindre ut enn man håpet på. Men det er mer enn det ser ut til. En modell kan sammenligne framtider. Den kan si hva som må til for at noe skal skje, og hva som må til for å unngå det. Den kan fortelle hvilken antakelse som betyr mest, og dermed hva det er viktigst å måle.

      I 2025 regnet en gruppe forskere på hele Jostedalsbreen. Fram til 2100 kan den miste mellom 12 og 74 prosent av volumet. Spennet er stort, men ikke fordi noen har regnet slurvete. Mye av det kommer av at klimamodellene er uenige, særlig om nedbøren. I tillegg har forskerne latt én størrelse stå åpen: hvor mye klimagass vi slipper ut. Den kan ingen derivere seg fram til.`,
      { f: F.svg(560, 190, (() => { const X = v => 60 + v * 4.7, B = (y, a, b, f, t) => `<rect x="${n1(X(a))}" y="${y}" width="${n1(X(b) - X(a))}" height="26" rx="5" fill="${FARGE[f]}" fill-opacity=".5" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(X(0) + 4, y - 7, t, { s: 17, a: "start" }) + F.tx(X(a) - 6, y + 19, a + " %", { s: 17, a: "end" }) + F.tx(X(b) + 6, y + 19, b + " %", { s: 17, a: "start" }); return B(34, 12, 74, "bla", "middels utslipp (RCP4.5)") + B(98, 53, 74, "rod", "høye utslipp (RCP8.5)") + F.linje(X(0), 144, X(102), 144, { b: 2 }) + [0, 25, 50, 75, 100].map(v => F.linje(X(v), 140, X(v), 149, { b: 2 }) + F.tx(X(v), 168, v + " %", { s: 16 })).join(""); })(), { alt: "Beregnet tap av is fra Jostedalsbreen fram til 2100: 12 til 74 prosent ved middels utslipp og 53 til 74 prosent ved høye utslipp", maks: 620 }), t: "Hvor mye av volumet Jostedalsbreen kan miste fram til 2100. Resultatene fra én klimamodell som forskerne mente var urealistisk, er ikke med. Kilde: Åkesson mfl., The Cryosphere, 2025." },
      { gjor: D`Skriv en siste lapp, og legg den i en konvolutt du åpner i 2040. Skriv ned hvor du tror fronten ligger da, som et tall og et spenn. Skriv hvilken modell du har brukt, hvilke målinger den bygger på, og hva du antar. Skriv til slutt hva som ville fått deg til å skifte mening underveis.

        NVE måler fronten hver høst og legger tallene åpent ut. Den dagen du åpner konvolutten, finnes svaret.`, navn: "Den tredje konvolutten" }
    ], oppg: [
      { grad: 2, sp: MED + D`Regn ut gjennomsnittlig vekstfart i $R$ for periodene 1988–2003 (2651 til 2373 m) og 2003–2026 (2373 til 3152 m). Hva blir snittet for hele perioden 1988–2026, og hva skjuler det?`, svar: D`$-18,5$ og $33,9$ m per år. Samlet: $\frac{3152-2651}{38}\approx 13,2$ m per år. Snittet skjuler at breen først gikk fram og så tilbake, altså et bunnpunkt i 2003.` },
      { grad: 4, sp: D`Velg tre av modellene i boka (av breen eller av noe annet). Skriv for hver av dem setningen «Hvis …, så …» slik at *hvis*-delen sier hva modellen tar for gitt.`, svar: D`Eksempel: «Hvis temperaturen i rommet er 21 °C hele tida, så er kaffen 30 °C etter omtrent 50 minutter.» «Hvis taket for bestanden ikke endrer seg, så går den mot 1000.» Se etter at antakelsen kunne vært gal, og at du sier hva som da skjer.` },
      { grad: 5, sp: D`En kamerat sier: «Klimaforskerne har tatt feil før, så modellene er verdiløse.» Skriv et svar på en halv side der du bruker det du har lært om breen, om antakelser og om hva en modell kan og ikke kan.`, svar: D`Et godt svar skiller mellom en gal *modell* og en *antakelse* som ikke ble oppfylt, bruker et konkret eksempel med tall (Oerlemans traff fortiden siden 1748, men forutsatte klimaet fra 1962–1993), innrømmer det kameraten har rett i, og sier hva modellene likevel kan: sammenligne framtider og vise hva som betyr mest.` }
    ] }
  ],
  sam: [
    D`Vis hvilken regel du bruker, hva tallene betyr, og at svaret er rimelig. Svar på det det blir spurt om.`,
    D`Fra våren 2027: ingen datamaskin på eksamen. Del 1 bare med skrivesaker og linjal, del 2 med notater og enkel kalkulator.`,
    D`Modell uten datamaskin: Se på differanser og kvotienter, bruk to punkter, og kontroller med resten.`,
    D`Kontroller en derivert med symmetrisk differanse, en likning med innsetting og en påstand med et eksempel før du beviser den.`,
    D`En modell sier ikke hva som vil skje. Den sier hva som følger av det du antar.`
  ],
  samf: F.svg(560, 130, (() => { const B = (x, b, t, f) => `<rect x="${x}" y="38" width="${b}" height="54" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(x + b / 2, 72, t, { s: 19, f: f }); return B(14, 150, "hvis …", "oransje") + B(204, 152, "regning", "bla") + B(396, 150, "så …", "gronn") + F.linje(166, 65, 200, 65, { b: 2.6, pil: true }) + F.linje(358, 65, 392, 65, { b: 2.6, pil: true }) + F.tx(89, 116, "må undersøkes", { s: 17 }) + F.tx(280, 116, "kan bevises", { s: 17 }) + F.tx(471, 116, "følger", { s: 17 }); })(), { alt: "Hvis-delen må undersøkes, regningen kan bevises, og så-delen følger", maks: 600 })
}
]];
}
