/* Matematikk S2, kapittel 11: Eksamen og det siste kastet. Eksamensreglene: Udir, slått opp i desember 2026. Tallene er regnet ut med skript.
   Svaret på den røde tråden står bare i siste delkapittel. 300 kast med den gamle terningen: random.Random(2) med sannsynlighet 0,21 for blank og for sekser. Wolfs terning: E.T. Jaynes (1979), «Concentration of distributions at entropy maxima». */
{
const { D, kap, n1, tx, inni, graf, areal, kode, abc, svar, UTEN, MED, phi, Phi, klokke, stolper, fordeling } = BOKER["matte-s2"].hj;
const A = "KM3131 KM3130 KM3126 KM3125 KM3128 KM3129 KM3127 KM3145 KM3124 KM3123 KM3144", B = "KM3131 KM3127 KM3123 KM3144";
const df = x => x * x - 4 * x + 3;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 11 */
{ navn: "Eksamen og det siste kastet", laer: [
    "Vite hvordan eksamen er lagt opp våren 2027, og hva du må kunne for hånd",
    "Skrive svar som viser at du forstår, og ikke bare at du regner",
    "Løse et helt øvingssett i to deler og rette det selv",
    "Bruke statistikk til å ta et valg, og si hva du bygger det på"],
  inn: [
    D`I bakrommet står det 499 esker. På disken ligger det en liste over butikker som vil ha dem. Salget skal starte i mai, og alt er klart, bortsett fra at ti ungdommer mener at noe er galt.

    De må vente til siste delkapittel. Først kommer det du trenger til eksamen: hvordan den er lagt opp, hva sensor ser etter, og et øvingssett med fulle løsninger.`],
  del: [
/* ---------------------------------------------------------------- 11A */
  { navn: "Hva et godt svar inneholder", km: "KM3144 KM3128", inn: [
      D`I S2 får du én standpunktkarakter, satt av læreren din. Du kan i tillegg bli trukket ut til eksamen. Den er enten skriftlig, og da laget av Utdanningsdirektoratet, eller muntlig, og da lokal, med en forberedelsesdel. Slik er den skriftlige våren 2027:`,
      { tab: [["", "Del 1", "Del 2"], ["Tid", "3 timer", "2 timer"], ["Hjelpemidler", "skrivesaker og linjal", "egne notater på papir, trykte hjelpemidler, enkel vitenskapelig kalkulator"], ["Ikke lov", "kalkulator, notater", "datamaskin, og kalkulator som er grafisk, kan programmeres eller løser likninger"]], t: "Alt skrives på papir. Regler kan endres: Sjekk udir.no for det året du går opp." },
      D`I eksamensveiledningen på udir.no står det også hvilke formler og tabeller du får utdelt. Slå det opp i god tid, så du vet hva du må ha med selv.

      Sensor retter ikke bare tall. Det spørres hele tiden: Har du valgt riktig metode, kan jeg følge deg, og vet du hva svaret betyr? Se på to svar som begge er regnet riktig.`,
      { eks: "En klinikk sier at ventetiden i snitt er høyst 20 minutter. Pasientene mener at den er lengre. 64 tilfeldige pasienter har et snitt på 21,8 minutter, og standardavviket er 8 minutter. Vurder påstanden til klinikken.", navn: "Middels og godt", los: [
        D`**Middels:** «$z=\frac{21,8-20}{1}=1,8$. $p=0,036<0,05$. $H_0$ forkastes.»`,
        D`**Godt:** «La $\mu$ være forventet ventetid. $H_0$: $\mu=20$ og $H_1$: $\mu>20$, for pasientene mener at den er *lengre*. Jeg velger nivå 5 %.

          $n=64$ er stort nok til at gjennomsnittet er tilnærmet normalfordelt, selv om ventetider er skjevt fordelt. Standardavviket til snittet er $\frac{8}{\sqrt{64}}=1$.

          $z=1,8$, og p-verdien er 0,036. Jeg forkaster $H_0$. Tallene tyder på at ventetiden i snitt er over 20 minutter.

          Et 95 % konfidensintervall går fra 19,8 til 23,8 minutter. Overskridelsen er altså liten, trolig mellom null og fire minutter. Pasientene må være trukket fra ulike dager og tider for at dette skal gjelde klinikken i det hele tatt.»`] },
      D`Det middels svaret har alt som kan leses av en kalkulator. Det gode svaret har hypotesene med begrunnelse, forutsetningen, en konklusjon om *ventetid* og ikke om $H_0$, og et mål på hvor mye det dreier seg om.

      Slik er det i resten av faget også. Oppgaven kan være kort: «Det er regnet ut at $K'(200)=35$. Tolk svaret.»`,
      { tab: [["Svar", "Vurdering"], ["«Det koster 35 kr.»", "Galt. Hva koster 35 kr?"], ["«Grensekostnaden er 35 når x = 200.»", "Riktig, men bare en omskriving"], ["«Når bedriften lager 200 enheter, øker kostnaden med omtrent 35 kr hvis den lager én til. Får den mer enn 35 kr for den, lønner det seg.»", "Godt: enhet, betydning og bruk"]], t: "Å tolke er å si hva tallet betyr for noen." },
      D`### Hvis det blir muntlig
      Du legger fram noe du har forberedt, og svarer på spørsmål. Øv på å forklare høyt, uten å lese. Gode spørsmål å øve på er de som begynner med «hvorfor»: Hvorfor er grensekostnaden lik grenseinntekten der overskuddet er størst? Hvorfor deler vi på $n-1$? Hvorfor er ikke p-verdien sannsynligheten for at nullhypotesen er sann? Hvorfor blir et gjennomsnitt normalfordelt når tallene ikke er det?

      Står du fast, si hva du vet, og hva du ville prøvd. «Jeg er ikke sikker, men jeg ville begynt med å tegne» er et mye bedre svar enn stillhet.`
    ], oppg: [
      { grad: 1, sp: D`Skriv et bedre svar: «$\int_0^{12} S'(t)\,dt=4300$.» $S(t)$ er antall kroner på en konto etter $t$ måneder.`, svar: "«I løpet av de første tolv månedene økte beløpet på kontoen med 4300 kroner.» Det sier ikke hvor mye som sto der fra før." },
      { grad: 3, sp: D`Et svar lyder: «Modellen $N(t)=\frac{800}{1+15e^{-0,3t}}$ viser at det blir 800 til slutt.» Skriv om, så det viser hva modellen kan og ikke kan si.`, svar: D`«Ifølge modellen nærmer antallet seg 800 når $t$ blir stor. Bæreevnen er et anslag ut fra målingene vi har. Den kan endre seg, og jo lenger fra målingene vi går, desto mer usikker er modellen.»` },
      { grad: 5, sp: "Velg en påstand fra en avis eller en reklame der det står «forskning viser». Skriv ned fem spørsmål du ville stilt før du trodde på den. Prøv å finne svaret på to av dem.", svar: "Svarene er ulike. Gode spørsmål: Hvor mange var med, og hvordan ble de valgt? Hva ble de sammenlignet med? Hvor stor var forskjellen? Var hypotesen bestemt på forhånd? Hvem betalte? Er det gjentatt av andre?" }
    ] },
/* ---------------------------------------------------------------- 11B */
  { navn: "Uten datamaskin", km: "KM3127 KM3126 KM3123", inn: [
      D`I faget bruker du digitale verktøy til datasett og simulering, og de teller i standpunktkarakteren. På den skriftlige eksamenen har du dem ikke. Da må du kjenne igjen hva som lar seg gjøre for hånd, og ha en plan for resten.`,
      { tab: [["Emne", "Må sitte uten hjelpemidler"], ["Rekker", D`$a_n$ og $S_n$, konvergens, å lese $\sum$ og løkker`], ["Integral", D`antiderivert av potenser, $\frac{1}{x}$ og $e^{kx}$, bestemt integral, areal med fortegn`], ["Økonomi", D`grensekostnad og grenseinntekt, fra $K'$ til $K$, det beste antallet`], ["Vekst", D`eksponentiell og logistisk: startverdi, bæreevne, $k$, raskest vekst`], ["Fordelinger", D`$E(X)$, $Var(X)$, summer, konstanten i en tetthet`], ["Normalfordeling", "standardisere, bruke en utdelt tabell begge veier"], ["Tester", "sette opp hypoteser, tolke en p-verdi, type I og II"]], t: "Lag en strek ved det du kan forklare for en annen." },
      D`### Tall det er greit å huske
      68, 95 og 99,7 prosent for ett, to og tre standardavvik. 1,645 for ensidig 5 %, 1,96 for tosidig 5 % og 2,576 for tosidig 1 %. $\ln 2\approx 0,69$, $\ln 3\approx 1,10$ og $e\approx 2,72$. Penger som vokser med $p$ prosent, dobles på omtrent $\frac{70}{p}$ år.

      ### En modell uten regresjon
      I del 2 kan du bli bedt om å finne en modell fra noen få tall. Uten datamaskin bruker du like mange punkter som modellen har ukjente.`,
      { eks: D`Strømmen blir borte i et kjølelager. Lufta ute holder 22 °C. Inne er det 4 °C når strømbruddet begynner, og 10 °C fem timer senere. Finn en modell på formen $f(t)=22-ae^{-kt}$ for temperaturen etter $t$ timer. Når er det 16 °C inne?`, navn: "To punkter og et tak", los: [
        D`Taket er kjent: Når $t\to\infty$, går $f(t)$ mot 22, temperaturen ute.`,
        D`$f(0)=22-a=4$ gir $a=18$.`,
        D`$f(5)=22-18e^{-5k}=10$ gir $18e^{-5k}=12$, så $e^{-5k}=\frac{2}{3}$ og $k=\frac{\ln 1,5}{5}\approx 0,0811$.`,
        D`$f(t)=16$ gir $e^{-kt}=\frac{1}{3}$ og $t=\frac{\ln 3}{0,0811}\approx 13,5$ timer. Kontroll: De første seks gradene tok fem timer. De neste seks bør ta lengre tid, og det gjør de.`,
        "To punkter gir en kurve som går nøyaktig gjennom begge, men sier ikke noe om hvor god modellen er. Har du et tredje punkt, bruk det til å kontrollere med."] },
      { regel: D`- Rekker: Regn ut de to første leddene for seg.
        - Integral: Deriver svaret ditt.
        - Areal: Tell ruter på en skisse.
        - Nåverdi: Den skal være mindre enn summen av betalingene.
        - Sannsynlighet: mellom 0 og 1, og på riktig side av en halv.
        - Standardavvik: Skal nesten alle verdiene ligge innenfor tre av dem?`, navn: "Seks kontroller på ti sekunder" },
      D`### Notatene til del 2
      Notatene er dine egne, på papir, og de er mest verdt når du har skrevet dem selv. Ta med ett ferdig eksempel av hver type: et annuitetslån, en logistisk modell, et konfidensintervall og en hypotesetest i fem steg. Skriv formlene med ord ved siden av («standardavvik til *snittet*»). Skriv også opp de tre feilene du gjør oftest. Skal du bruke en normaltabell du har med selv, så prøv den hjemme først, så du vet om den gir arealet til venstre.

      Lær kalkulatoren din. Den kan regne ut gjennomsnitt og standardavvik av en liste, men den har to standardavvik. $s$ (ofte $s_x$ eller $\sigma_{n-1}$) er for et utvalg. Prøv med tallene 2, 4 og 6: $s$ skal bli 2, og det andre 1,63.`,
      { feil: D`«Jeg skrev 0,0179 på arket, for det sto på kalkulatoren.»`, rett: D`Skriv uttrykket du tastet, for eksempel $1-P(Z\leq 2,10)=1-0,9821$. Da får du poeng for metoden selv om du leser av feil rad, og du kan finne feilen selv når du går gjennom.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Omtrent hvor lang tid tar det før et beløp dobles med 3,5 prosent rente i året? Hvor mye er 100 000 kr verdt etter 60 år?`, svar: D`Omtrent $\frac{70}{3,5}=20$ år. Tre doblinger på 60 år gir omtrent 800 000 kr (nøyaktig 787 809 kr).` },
      { grad: 3, sp: MED + D`En verdi er 80 ved $t=0$ og 50 ved $t=4$. Finn en eksponentiell modell $f(t)=C\cdot e^{kt}$. Når er verdien halvert?`, svar: D`$C=80$ og $k=\frac{1}{4}\ln\frac{5}{8}\approx -0,1175$. Halvert når $t=\frac{\ln 2}{0,1175}\approx 5,9$.` },
      { grad: 4, sp: UTEN + D`Noen har funnet at $\int_0^2 xe^x\,dx=2e^2$. Vis med en enkel skisse eller et overslag at det må være galt.`, svar: D`Funksjonen vokser fra 0 til $2e^2\approx 14,8$ og krummer opp. Arealet må være *mindre* enn trekanten med grunnlinje 2 og høyde $2e^2$, som har areal $2e^2$. (Riktig svar er $e^2+1\approx 8,4$.)` }
    ] },
/* ---------------------------------------------------------------- 11C */
  { navn: "Øvingssett, del 1", km: A, inn: [
      D`Settet er laget for denne boka. Et ekte sett kan se annerledes ut og ha en annen fordeling av poengene. Sett av tre timer. Bare skrivesaker og linjal er lov. Del 1 har 46 poeng, så du har knapt fire minutter per poeng. Svarene skal være eksakte når det er mulig, og alle skal ha utregning eller begrunnelse.`,
      { eks: D`Bestem $\int_1^e\frac{2}{x}\,dx$. (2 poeng)`, navn: "Hva to poeng ser ut som", los: [
        D`Én linje for metoden: $\int_1^e\frac{2}{x}\,dx=\left[2\ln x\right]_1^e$.`,
        D`Én linje for svaret: $2\ln e-2\ln 1=2$.`,
        "Bare «2» uten den første linja er sjelden nok. Den som retter, kan ikke se om du regnet eller gjettet."] },
      D`### Oppgave 1 (4 poeng)
      Bestem integralene.

      **a)** $\int\left(6x^2-4x+\frac{1}{x}\right)dx$

      **b)** $\int_0^{\ln 3}2e^{2x}\,dx$

      **c)** $\int_1^4\frac{3}{\sqrt x}\,dx$

      ### Oppgave 2 (4 poeng)
      I en aritmetisk følge er $a_3=11$ og $a_7=27$.

      **a)** Bestem en formel for $a_n$.

      **b)** Hvilket nummer har leddet 199?

      **c)** Bestem summen av de 20 første leddene.

      ### Oppgave 3 (4 poeng)
      Vi har rekken $6+6(1-x)+6(1-x)^2+\ldots$

      **a)** For hvilke $x$ konvergerer rekken?

      **b)** Vis at summen er $\frac{6}{x}$ når den konvergerer.

      **c)** Kan summen bli 2? Kan den bli 4?

      ### Oppgave 4 (3 poeng)
      Du setter inn 10 000 kr på en konto 1. januar hvert år, til sammen ti ganger. Renten er 3 prosent per år.

      **a)** Vis at beløpet på kontoen like etter den siste innbetalingen er $10\,000\cdot\frac{1,03^{10}-1}{0,03}$ kr.

      **b)** Bruk at $1,03^{10}\approx 1,344$ til å anslå hvor mye av beløpet som er renter.

      ### Oppgave 5 (3 poeng)
      **a)** Hva skriver programmet ut?

      **b)** Hva nærmer utskriften seg hvis tallet 4 byttes ut med et veldig stort tall? Begrunn.`,
      { f: kode(["a = 100", "s = 0", "for i in range(4):", "    s = s + a", "    a = a / 2", "print(s)"]) },
      D`### Oppgave 6 (5 poeng)
      En bedrift lager $x$ enheter per dag. Grensekostnaden er $K'(x)=2x+10$ kr, og de faste kostnadene er 300 kr per dag. Grenseinntekten er $I'(x)=130-4x$ kr, og $I(0)=0$.

      **a)** Bestem $K(x)$ og $I(x)$.

      **b)** Hvor mange enheter gir størst overskudd, og hvor stort er det?

      **c)** Regn ut $\int_{20}^{25}\left(I'(x)-K'(x)\right)dx$, og tolk svaret.

      ### Oppgave 7 (4 poeng)
      Figuren viser grafen til den *deriverte* $f'(x)=x^2-4x+3$ til en funksjon $f$. Vi vet at $f(0)=2$.

      **a)** Hvor er $f$ voksende, og hvor er den avtagende? Bestem $x$-verdiene til topp- og bunnpunktet.

      **b)** Bestem $f(x)$.

      **c)** Vis at $f(3)=f(0)$. Hva forteller det om de to fargede områdene?`,
      { f: areal({ x: [-.6, 4.4], y: [-1.6, 3.8], steg: 1, stegY: 1, b: 400, h: 250, f: [{ f: df, fra: -.15, til: 4.15, farge: "bla", navn: "f ′", navnX: 3.9, ved: -1, dx: -8 }], flate: { f: df, g: () => 0, a: 0, b: 3, farge: "oransje", o: .35 } }) },
      D`### Oppgave 8 (4 poeng)
      Antall kaniner på en øy $t$ måneder etter at de ble satt ut, er $N(t)=\frac{1200}{1+5e^{-0,4t}}$.

      **a)** Hvor mange ble satt ut, og hva er bæreevnen?

      **b)** Når er det 600 kaniner? Svar eksakt.

      **c)** Det kan vises at $N'=0,4N\left(1-\frac{N}{1200}\right)$. Hvor mange kaniner er det når antallet vokser fortest, og hvor stor er vekstfarten da?

      ### Oppgave 9 (5 poeng)`,
      { tab: [[D`$x$`, "0", "2", "5"], [D`$P(X=x)$`, "0,3", "0,5", "0,2"]] },
      D`**a)** Vis at $E(X)=2$ og $Var(X)=3$.

      **b)** La $S$ være summen av 48 uavhengige variabler med samme fordeling som $X$. Bestem forventningsverdien og standardavviket til $S$.

      **c)** Bestem en tilnærmet verdi for $P(S>108)$. Hvilken setning bruker du? (Se tabellen i oppgave 11.)

      ### Oppgave 10 (4 poeng)
      En kontinuerlig variabel har tettheten $f(x)=k(4-x^2)$ for $0\leq x\leq 2$ og 0 ellers.

      **a)** Vis at $k=\frac{3}{16}$.

      **b)** Bestem $P(X\leq 1)$.

      **c)** Bestem forventningsverdien.

      ### Oppgave 11 (3 poeng)
      $X$ er normalfordelt med $\mu=50$ og $\sigma=4$.`,
      { tab: [[D`$z$`, "0,5", "1,0", "1,5", "2,0"], [D`$P(Z\leq z)$`, "0,6915", "0,8413", "0,9332", "0,9772"]] },
      D`**a)** Bestem $P(46\leq X\leq 58)$.

      **b)** Bestem tallet $c$ slik at $P(X>c)=0,3085$.

      ### Oppgave 12 (3 poeng)
      Avgjør om påstandene er riktige eller gale. Begrunn.

      **a)** En stor p-verdi viser at nullhypotesen er sann.

      **b)** Går leddene i en rekke mot null, så konvergerer rekken.

      **c)** Er $X$ og $Y$ uavhengige med standardavvik 3 og 4, har $X-Y$ standardavvik 5.

      ### Før du leverer
      Deriver de antideriverte. Sett tallene fra oppgave 2 inn i formelen din. Se om sannsynlighetene ligger mellom 0 og 1. Les så hver oppgavetekst en gang til: Står det «begrunn», og har du gjort det?`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Ekstra: Regn ut $\sum_{i=1}^{4}(3i-1)$.`, svar: D`$2+5+8+11=26$` },
      { grad: 3, sp: UTEN + D`Ekstra: Bestem $a>0$ slik at $\int_0^a(2x+1)\,dx=12$.`, svar: D`$a^2+a-12=0$ gir $a=3$ (den andre løsningen er $-4$).` },
      { grad: 4, sp: UTEN + D`Ekstra: En evig betaling på 9000 kr per år, første gang om ett år, har nåverdi 300 000 kr. Hvor stor er renten? Hvor mye av nåverdien kommer fra betalingene *etter* de første $n$ årene, uttrykt ved $n$?`, svar: D`$\frac{9000}{r}=300\,000$ gir $r=3$ prosent. Resten er $\frac{300\,000}{1,03^n}$ kr.` }
    ] },
/* ---------------------------------------------------------------- 11D */
  { navn: "Øvingssett, del 2", km: B, inn: [
      D`Nå har du to timer, og du kan bruke egne notater på papir, trykte hjelpemidler og en enkel vitenskapelig kalkulator. Normaltabellen finner du i 9A. Del 2 har 25 poeng, altså nesten fem minutter per poeng. Oppgavene er uavhengige av hverandre.

      Bruk de første fem minuttene til å lese alt, og sett et kryss ved den oppgaven du er sikrest på. Begynn der. Skriv alltid opp uttrykket før du taster, og ta vare på mellomsvarene i kalkulatoren i stedet for å runde av.`,
      { eks: D`Regn ut $\frac{250\,000\cdot 0,005}{1-1,005^{-36}}$ på en enkel kalkulator.`, navn: "Tast innenfra", los: [
        D`Start med potensen: $1,005^{-36}\approx 0,835645$. Lagre den, eller skriv ned minst seks desimaler.`,
        D`Nevneren: $1-0,835645=0,164355$. Telleren: 1250.`,
        D`$\frac{1250}{0,164355}\approx 7605,5$.`,
        D`Kontroll: Uten renter ville det blitt $\frac{250\,000}{36}\approx 6944$. Litt mer enn det er rimelig. Hadde du rundet potensen av til 0,84, ville du fått 7812, og det er 200 kroner feil hver måned.`] },
      { tab: [["Oppgave", "Poeng", "Minutter"], ["Les alt", "", "5"], ["1", "6", "26"], ["2", "5", "21"], ["3", "5", "21"], ["4", "5", "21"], ["5", "4", "16"], ["Kontroll", "", "10"]], t: "En plan for to timer. Går tiden ut på en oppgave, la det stå plass og gå videre." },
      D`### Oppgave 1 (6 poeng)
      Sara og Jonas låner 400 000 kr til en bil med henger. Renten er 0,45 prosent per måned, og lånet skal betales ned med 60 like store månedlige beløp, det første om en måned.

      **a)** Bestem terminbeløpet.

      **b)** Hvor mye betaler de i renter til sammen?

      **c)** Hvor mye skylder de like etter den 24. betalingen?

      **d)** Bestem den effektive årsrenten.

      ### Oppgave 2 (5 poeng)
      I et hytteområde kan 900 hytter koble seg til et nytt vannverk. Da det åpnet, var 20 hytter koblet til. To år senere var det 150.

      **a)** Bestem $a$ og $k$ slik at $N(t)=\frac{900}{1+ae^{-kt}}$ passer med tallene, der $t$ er antall år etter åpningen.

      **b)** Når er halvparten av hyttene koblet til, ifølge modellen? Hva er spesielt med dette tidspunktet?

      **c)** Hvor mange nye hytter blir koblet til i det tredje og fjerde året til sammen? Nevn én grunn til at modellen kan være gal.

      ### Oppgave 3 (5 poeng)
      Det står 450 gram på glassene fra en honningprodusent. Vekten av innholdet er normalfordelt med forventningsverdi 456 gram og standardavvik 4 gram.

      **a)** Hvor stor andel av glassene inneholder under 450 gram?

      **b)** Glassene selges i kasser med 12. Bestem sannsynligheten for at minst ett glass i kassen inneholder under 450 gram. Hva må du forutsette?

      **c)** Hvilken forventningsverdi må maskinen stilles på for at bare 1 prosent skal være under 450 gram?

      **d)** Bestem sannsynligheten for at *gjennomsnittet* i en kasse er under 455 gram, når maskinen står på 456.

      ### Oppgave 4 (5 poeng)
      Ved en stor skole sov 35 prosent av elevene mindre enn sju timer per natt. Så ble skolestarten flyttet fra klokka 8 til 9. Rektor håper at andelen har gått ned. Av 150 tilfeldig valgte elever svarer nå 42 at de sover mindre enn sju timer.

      **a)** Gjennomfør en hypotesetest med signifikansnivå 5 prosent.

      **b)** Rektor sier: «Nå er det bevist at sen skolestart gir mer søvn.» Vurder uttalelsen.

      **c)** Lag et 95 % konfidensintervall for andelen som nå sover mindre enn sju timer.

      ### Oppgave 5 (4 poeng)
      En forening vil dele ut en pris på 50 000 kr hvert år, første gang om ett år. Renten er 4 prosent per år.

      **a)** Hvor mye penger trengs i dag hvis prisen skal deles ut for alltid?

      **b)** Hvor mye trengs hvis prisen i tillegg skal øke med 2 prosent hvert år?

      **c)** Foreningen har 1 000 000 kr. Hvor mange hele priser på 50 000 kr rekker det til?

      ### Etterpå
      Gi hver deloppgave et tall fra 1 til 5 for hvor sikker du er, *før* du ser på løsningene. Det er en liten hypotesetest av deg selv. Der du var sikker og tok feil, har du funnet noe det er verdt å bruke en time på.`,
    ], oppg: [
      { grad: 3, sp: MED + "Ekstra: Farten til en elv er målt til 0, 0,8, 1,3, 1,1 og 0 meter per sekund i avstandene 0, 5, 10, 15 og 20 meter fra bredden. Elva er 2 meter dyp overalt. Bruk trapesmetoden til å anslå hvor mange kubikkmeter vann som renner forbi per sekund.", svar: D`Arealet under fartsgrafen er $5\cdot(0+0,8+1,3+1,1+0)=16$ m² per sekund. Ganget med dybden blir det 32 m³ per sekund.` },
      { grad: 4, sp: MED + "Ekstra: Antall feil per side i en bok har forventningsverdi 0,4 og standardavvik 0,6. Bestem en tilnærmet sannsynlighet for at en bok på 225 sider har over 100 feil.", svar: D`Summen har forventning 90 og standardavvik $\sqrt{225}\cdot 0,6=9$. Med kontinuitetskorreksjon er $z=\frac{100,5-90}{9}\approx 1,17$, og $1-0,8790\approx 0,12$. Sidene må være uavhengige.` }
    ] },
/* ---------------------------------------------------------------- 11E */
  { navn: "Løsninger til del 1", km: A, inn: [
      D`Rett med en annen farge. Gi poeng for det som står på arket, og ikke for det du tenkte. En annen metode er like god når hvert steg holder.`,
      { tab: [["Oppgave", "Svar"], ["1", D`$2x^3-2x^2+\ln|x|+C$; $\,8$; $\,6$`], ["2", D`$a_n=4n-1$; nr. 50; $\,820$`], ["3", D`$0<x<2$; –; nei; ja`], ["4", D`–; omtrent 14 700 kr`], ["5", D`187.5; $\,200$`], ["6", D`$x^2+10x+300$ og $130x-2x^2$; $\,20$ enheter, 900 kr; $\,-75$ kr`], ["7", D`topp $x=1$, bunn $x=3$; $\,\frac{1}{3}x^3-2x^2+3x+2$; like store`], ["8", D`200 og 1200; $\,t=\frac{5\ln 5}{2}$; $\,600$, 120 per måned`], ["9", D`–; 96 og 12; omtrent 0,16`], ["10", D`–; $\frac{11}{16}$; $\frac{3}{4}$`], ["11", D`0,8185; $\,52$`], ["12", "galt; galt; riktig"]], t: "Fasit til del 1. En strek betyr «vis at»." },
      { eks: "Integraler og følger", navn: "Oppgave 1 og 2", los: [
        D`**1a** $2x^3-2x^2+\ln|x|+C$. **1b** $\left[e^{2x}\right]_0^{\ln 3}=e^{2\ln 3}-1=9-1=8$. **1c** $\int_1^4 3x^{-\frac{1}{2}}\,dx=\left[6\sqrt x\right]_1^4=12-6=6$.`,
        D`**2a** Fra ledd 3 til ledd 7 er det fire steg: $4d=16$, så $d=4$ og $a_1=11-8=3$. $a_n=3+4(n-1)=4n-1$.`,
        D`**2b** $4n-1=199$ gir $n=50$. **2c** $a_{20}=79$ og $S_{20}=20\cdot\frac{3+79}{2}=820$.`] },
      { eks: "Rekken med x", navn: "Oppgave 3", los: [
        D`**a** Rekken er geometrisk med $k=1-x$. Den konvergerer når $-1<1-x<1$, altså $0<x<2$.`,
        D`**b** Summen er $\frac{a_1}{1-k}=\frac{6}{1-(1-x)}=\frac{6}{x}$.`,
        D`**c** $\frac{6}{x}=2$ gir $x=3$, men der konvergerer ikke rekken. Summen kan altså ikke bli 2. $\frac{6}{x}=4$ gir $x=1,5$, som er lov. Summen kan bli 4.`] },
      { eks: "Sparing og program", navn: "Oppgave 4 og 5", los: [
        D`**4a** Den siste innbetalingen har ikke fått rente, den nest siste har fått i ett år, og den første i ni. Summen er $10\,000\left(1+1,03+\ldots+1,03^9\right)$, en geometrisk rekke med 10 ledd og $k=1,03$. Formelen gir $10\,000\cdot\frac{1,03^{10}-1}{1,03-1}$.`,
        D`**4b** $10\,000\cdot\frac{0,344}{0,03}\approx 114\,700$ kr. Det er satt inn 100 000 kr, så omtrent 14 700 kr er renter.`,
        D`**5a** $100+50+25+12,5=187,5$. Python skriver 187.5.`,
        D`**5b** Rekken er geometrisk med $k=\frac{1}{2}$, så summen nærmer seg $\frac{100}{1-\frac{1}{2}}=200$.`] },
      { eks: "Overskudd og den deriverte", navn: "Oppgave 6 og 7", los: [
        D`**6a** $K(x)=x^2+10x+300$, for $K(0)=300$. $I(x)=130x-2x^2$, for $I(0)=0$.`,
        D`**6b** $I'(x)=K'(x)$ gir $130-4x=2x+10$ og $x=20$. For mindre $x$ er grenseinntekten størst, for større $x$ er grensekostnaden det, så det er et maksimum. $I(20)=1800$ og $K(20)=900$. Overskuddet er 900 kr.`,
        D`**6c** $\int_{20}^{25}(120-6x)\,dx=\left[120x-3x^2\right]_{20}^{25}=1125-1200=-75$. Går bedriften fra 20 til 25 enheter, blir overskuddet 75 kr lavere per dag.`,
        D`**7a** $f'(x)=(x-1)(x-3)$. $f$ vokser når $x<1$ og når $x>3$, og avtar mellom. Topp i $x=1$, bunn i $x=3$.`,
        D`**7b** $f(x)=\frac{1}{3}x^3-2x^2+3x+C$, og $f(0)=2$ gir $C=2$.`,
        D`**7c** $f(3)=9-18+9+2=2=f(0)$. Da er $\int_0^3f'(x)\,dx=0$. De to områdene er like store, ett over og ett under aksen (begge $\frac{4}{3}$).`] },
      { eks: "Kaninene", navn: "Oppgave 8", los: [
        D`**a** $N(0)=\frac{1200}{6}=200$. Når $t\to\infty$, går $e^{-0,4t}\to 0$, så bæreevnen er 1200.`,
        D`**b** $1+5e^{-0,4t}=2$ gir $e^{0,4t}=5$ og $t=\frac{\ln 5}{0,4}=\frac{5\ln 5}{2}$ måneder.`,
        D`**c** $N'$ er en andregradsfunksjon av $N$ med nullpunkter 0 og 1200, så den er størst midt mellom, for $N=600$. Da er $N'=0,4\cdot 600\cdot\frac{1}{2}=120$ kaniner per måned.`] },
      { eks: "Sannsynlighet", navn: "Oppgave 9 til 11", los: [
        D`**9a** $E(X)=0+1+1=2$. $E(X^2)=4\cdot 0,5+25\cdot 0,2=7$, så $Var(X)=7-4=3$.`,
        D`**9b** $E(S)=96$. $Var(S)=48\cdot 3=144$, så standardavviket er 12.`,
        D`**9c** Sentralgrensesetningen: 48 uavhengige variabler med samme fordeling, så $S$ er tilnærmet normalfordelt. $z=\frac{108-96}{12}=1$, og $P(S>108)\approx 1-0,8413\approx 0,16$. (Med kontinuitetskorreksjon blir svaret litt lavere, 0,15.)`,
        D`**10a** $\int_0^2(4-x^2)\,dx=8-\frac{8}{3}=\frac{16}{3}$. Arealet skal være 1, så $k=\frac{3}{16}$. Da er også $f(x)\geq 0$ i intervallet.`,
        D`**10b** $\frac{3}{16}\left[4x-\frac{x^3}{3}\right]_0^1=\frac{3}{16}\cdot\frac{11}{3}=\frac{11}{16}$.`,
        D`**10c** $\frac{3}{16}\int_0^2(4x-x^3)\,dx=\frac{3}{16}(8-4)=\frac{3}{4}$.`,
        D`**11a** $z=-1$ og $z=2$: $0,9772-(1-0,8413)=0,8185$. **11b** Arealet til venstre er 0,6915, så $z=0,5$ og $c=50+0,5\cdot 4=52$.`] },
      { eks: "Tre påstander", navn: "Oppgave 12", los: [
        D`**a** Galt. En stor p-verdi betyr at resultatet er vanlig når $H_0$ er sann. Det kan være like vanlig når $H_0$ er litt gal.`,
        D`**b** Galt. I rekken $1+\frac{1}{2}+\frac{1}{3}+\ldots$ går leddene mot null, men summen vokser over alle grenser.`,
        D`**c** Riktig. Variansene legges sammen også for en differanse: $9+16=25$, og $\sqrt{25}=5$.`] },
      D`### Hva betyr poengene?
      Et øvingssett har ingen offisielle karaktergrenser, så ikke let etter dem. Bruk poengene til å finne ut hva du skal øve på. Sorter feilene i tre bunker: *slurv* (du kunne det), *hull* (du kunne det ikke) og *lesing* (du svarte på noe annet). Slurv kurerer du med kontroller, hull med å gå tilbake til kapitlet, og lesing med å streke under spørsmålet før du begynner.

      Mange mister flest poeng på deloppgave c, ikke fordi den er vanskelig, men fordi de er ferdige i hodet etter b. Ordet «tolk» eller «begrunn» gir ofte et poeng for én god setning. Det finnes ikke billigere poeng i faget.

      Ta settet en gang til om to uker, uten å se på dette. Går det bedre, vet du hvorfor. Går det likt, er det metoden for øving som bør endres, og ikke bare antall timer. Å lese en løsning og nikke er ikke det samme som å kunne lage den. Prøv å skrive løsningen på oppgave 3 på et tomt ark nå, og se.

      ### Én oppgave, flere veier
      Oppgave 7c kan løses uten å finne $f$: Regn ut $\int_0^3(x^2-4x+3)\,dx=9-18+9=0$. Oppgave 6b kan løses ved å skrive opp $O(x)=-3x^2+120x-300$ og finne toppen på parabelen. Oppgave 2c kan løses ved å legge sammen ti par på 82. Har du løst noe på to måter og fått samme svar, trenger du ingen fasit.`
    ], oppg: [
      { grad: 3, sp: UTEN + D`Lag selv en oppgave der svaret på a er $\int_0^2f(x)\,dx=0$ uten at $f(x)=0$ hele veien. Skriv en løsning, og en kontroll.`, svar: D`Svarene er ulike. For eksempel $f(x)=x-1$: $\left[\frac{x^2}{2}-x\right]_0^2=0$. Kontroll: To like store trekanter, én under og én over aksen.` },
      { grad: 4, sp: UTEN + D`Endre oppgave 3 slik at rekken konvergerer for *alle* $x>0$. Finn summen av den nye rekken.`, svar: D`For eksempel $6+6e^{-x}+6e^{-2x}+\ldots$ Kvotienten er $e^{-x}$, som er mellom 0 og 1 når $x>0$. Summen er $\frac{6}{1-e^{-x}}$.` }
    ] },
/* ---------------------------------------------------------------- 11F */
  { navn: "Løsninger til del 2", km: B, inn: [
      D`Små forskjeller i siste desimal kommer av avrunding og betyr ingenting. Store forskjeller betyr noe.`,
      { tab: [["Oppgave", "Svar"], ["1", D`7622 kr; 57 321 kr; 252 796 kr; 5,54 %`], ["2", D`$a=44$, $k\approx 1,087$; etter 3,5 år; 424`], ["3", D`0,067; 0,56; 459,3 g; 0,19`], ["4", D`$p\approx 0,044$, forkastes; –; 21 % til 35 %`], ["5", "1 250 000 kr; 2 500 000 kr; 41"]], t: "Fasit til del 2" },
      { eks: "Billånet", navn: "Oppgave 1", los: [
        D`**a** Lånet er lik nåverdien av de 60 beløpene. Det gir $T=\frac{400\,000\cdot 0,0045}{1-1,0045^{-60}}\approx 7622$ kr.`,
        D`**b** $60\cdot 7622,02-400\,000\approx 57\,321$ kr.`,
        D`**c** Resten av lånet er nåverdien av de 36 beløpene som gjenstår: $7622,02\cdot\frac{1-1,0045^{-36}}{0,0045}\approx 252\,796$ kr.`,
        D`**d** $1,0045^{12}-1\approx 0,0554$, altså 5,54 prosent. Er det gebyrer på lånet, er den høyere.`] },
      { eks: "Vannverket", navn: "Oppgave 2", los: [
        D`**a** $N(0)=\frac{900}{1+a}=20$ gir $a=44$. $N(2)=150$ gir $1+44e^{-2k}=6$, så $e^{2k}=\frac{44}{5}$ og $k=\frac{\ln 8,8}{2}\approx 1,087$.`,
        D`**b** $44e^{-kt}=1$ gir $t=\frac{\ln 44}{1,087}\approx 3,5$ år. Da er veksten raskest.`,
        D`**c** $N(4)-N(2)\approx 574-150=424$ hytter. Modellen bygger på bare to tall og forutsetter at alle vil koble seg til. Noen har egen brønn, og prisen kan endre seg.`] },
      { f: graf({ x: [0, 8.4], y: [0, 1050], steg: 1, stegY: 300, b: 410, h: 230, xnavn: "år", ynavn: "hytter", f: [{ f: x => 900 / (1 + 44 * Math.exp(-1.08738 * x)), fra: 0, til: 8, farge: "bla" }, { f: () => 900, fra: 0, til: 8, farge: "graa", stiplet: true }], punkt: [{ x: 0, y: 20, farge: "rod" }, { x: 2, y: 150, farge: "rod" }, { x: 3.48, y: 450, farge: "gronn" }] }, M => tx(M.X(3.75), M.Y(400), "raskest vekst", { s: 15.5, f: "gronn", a: "start" })), t: "De to målingene er røde. En rask skisse viser om svarene i b og c er rimelige." },
      { eks: "Honningen", navn: "Oppgave 3", los: [
        D`**a** $z=\frac{450-456}{4}=-1,5$, og $1-0,9332=0,0668$.`,
        D`**b** Er glassene uavhengige, er sannsynligheten for at ingen er under, $0,9332^{12}\approx 0,436$. Minst ett: 0,56.`,
        D`**c** $P(Z\leq 2,33)=0,99$, så $\mu-2,33\cdot 4=450$ gir $\mu\approx 459,3$ gram.`,
        D`**d** Standardavviket til snittet er $\frac{4}{\sqrt{12}}\approx 1,155$. $z=\frac{455-456}{1,155}\approx -0,87$, og $1-0,8078=0,19$. Snittet er normalfordelt selv om $n$ bare er 12, fordi vekten er det.`] },
      { eks: "Skolestarten", navn: "Oppgave 4", los: [
        D`**a** $H_0$: $p=0,35$ og $H_1$: $p<0,35$. Under $H_0$ er antallet tilnærmet binomisk (skolen er stor) med $\mu=52,5$ og $\sigma=\sqrt{150\cdot 0,35\cdot 0,65}\approx 5,84$. $z=\frac{42,5-52,5}{5,84}\approx -1,71$, og p-verdien er $1-0,9564\approx 0,044$. Den er under 0,05, så vi forkaster $H_0$. Andelen ser ut til å ha gått ned.`,
        D`**b** «Bevist» er for sterkt. Er ingenting endret, kommer et så lavt tall likevel i 4 av 100 utvalg. Testen sier heller ikke *hvorfor* andelen er lavere. Årstid, nye elever eller nye mobilregler kan også forklare det. Og elevene har svart selv.`,
        D`**c** $0,28\pm 1,96\cdot\sqrt{\frac{0,28\cdot 0,72}{150}}\approx 0,28\pm 0,072$, fra 21 til 35 prosent.`] },
      { eks: "Prisen", navn: "Oppgave 5", los: [
        D`**a** $\frac{50\,000}{1,04}+\frac{50\,000}{1,04^2}+\ldots=\frac{50\,000}{0,04}=1\,250\,000$ kr.`,
        D`**b** Nå er kvotienten $\frac{1,02}{1,04}<1$, og det første leddet er fortsatt $\frac{50\,000}{1,04}$. Summen er $\frac{50\,000}{1,04-1,02}=2\,500\,000$ kr. To prosent økning i året dobler prisen på «for alltid».`,
        D`**c** $50\,000\cdot\frac{1-1,04^{-n}}{0,04}=1\,000\,000$ gir $1,04^{-n}=0,2$ og $n=\frac{\ln 5}{\ln 1,04}\approx 41,04$. Det rekker til 41 hele priser, og litt til overs.`] },
      D`### Se på forbeholdene
      Gå gjennom løsningene en gang til og let etter setninger som *ikke* er regning: «hvis glassene er uavhengige», «modellen bygger på bare to tall», «er det gebyrer på lånet». Det er slike setninger som skiller en som kan formler, fra en som kan faget. De trenger ikke være mange. Én per oppgave holder, hvis den er den viktigste.

      Legg også merke til at oppgave 3d og 9c i del 1 begge handler om en sum eller et snitt av flere, men begrunnelsen er ulik. I den ene er tallene normalfordelte fra før. I den andre trenger vi sentralgrensesetningen, og da må $n$ være stor. Skriver du «normalfordelt fordi $n=12$ er stort nok», er svaret riktig og begrunnelsen gal.

      ### Lag et sett selv
      Den beste øvingen som finnes, er å lage tre oppgaver til en annen, med løsninger. Du oppdager fort hvilke tall som går opp, hvilke opplysninger som mangler, og hva du egentlig ikke forstår. Bytt, løs og rett. Vær like streng som du håper sensor ikke er.

      Regn med at det du lager, først blir for vanskelig. Det er vanlig. Da kan du dele oppgaven i a, b og c, der a viser veien inn. Slik er de fleste eksamensoppgaver laget, og når du vet det, ser du at a nesten alltid er et hint til b.`
    ], oppg: [
      { grad: 3, sp: MED + "Billånet igjen: Etter 24 betalinger får Sara og Jonas 50 000 kr og bruker dem på lånet. Hva blir det nye terminbeløpet hvis lånet fortsatt skal være nedbetalt til samme tid?", svar: D`Restgjelden blir 202 796 kr. $T=\frac{202\,796\cdot 0,0045}{1-1,0045^{-36}}\approx 6114$ kr.` },
      { grad: 4, sp: MED + "Skolestarten igjen: Hvor få av de 150 elevene måtte svart «mindre enn sju timer» for at nullhypotesen skulle blitt forkastet på 1 %-nivå?", svar: D`$\frac{k+0,5-52,5}{5,84}\leq -2,33$ gir $k\leq 38,4$, altså 38 eller færre.` }
    ] },
/* ---------------------------------------------------------------- 11G */
  { navn: "Det siste kastet", km: "KM3144 KM3123 KM3124", inn: [
      D`Tirsdag 27. april 2027. Gjengen har satt seg ved vindusbordet. Esken er åpen, men ingen spiller.

      «Den gamle var bedre», sier en av dem.

      Ylva står med ryggen til og tørker av kaffemaskinen. Hun stopper.

      «Den gamle hva?»

      «Terningen.»

      Den ligger fortsatt i en av rutene på skoeskelokket i vinduet, blank på den siden der eneren skulle vært. Den har vært med på alle tirsdagene i høst. Ingen har tenkt på den siden trykkeriet sendte en ny.

      Ylva setter fra seg kluten. De har brukt en hel kveld på å teste den nye terningen, fordi det var den som *føltes* feil. Ingen har spurt hva den føltes feil i forhold til.

      Kasim finner skyvelæret i verktøykassa. Den gamle terningen er 16,0 millimeter én vei. 16,0 millimeter den andre. Mellom den blanke siden og sekseren er den 14,9.

      «Noen har ikke bare slitt bort en prikk», sier han. «De har pusset bort en millimeter.»`,
      { regel: D`En terning som er flatere i én retning, lander oftere på de to store sidene. Her er det den *blanke* og *sekseren*, for de ligger rett overfor hverandre.`, navn: "Flat terning" },
      D`Det er det samme som skjedde med Rudolf Wolf i kapittel 10. Fysikeren E.T. Jaynes gikk gjennom tallene hans i 1979. Den hvite terningen ga for få treere og firere: 2897 og 2841 av 20 000, der det skulle vært 3333. De to sidene ligger overfor hverandre. Jaynes sluttet at terningen måtte ha vært litt for *lang* i den retningen. Han hadde aldri sett den.

      Ylva tar fram et ark. Hun skriver hypotesen. Så nivået. Så datoen. Først da får de lov til å kaste.`,
      { eks: D`La $p$ være sannsynligheten for blank eller sekser med den *gamle* terningen. Den kastes 300 ganger. Resultatet blir 65 blanke, 40 toere, 46 treere, 44 firere, 45 femmere og 60 seksere. Hva er konklusjonen?`, navn: "Den gamle terningen", los: [
        D`$H_0$: $p=\frac{1}{3}$. $H_1$: $p>\frac{1}{3}$. Ensidig, for målingen med skyvelæret sa hvilken vei det skulle gå før noen kastet. Nivå 5 %.`,
        D`Under $H_0$ er $\mu=100$ og $\sigma\approx 8,16$, som sist. De fikk $65+60=125$.`,
        D`$z=\frac{124,5-100}{8,16}\approx 3,00$, og p-verdien er $1-0,9987=0,0013$.`,
        D`De forkaster $H_0$. Den gamle terningen gir for mange blanke og seksere. Anslaget er $\frac{125}{300}\approx 0,42$, og et 95 % konfidensintervall går fra 0,36 til 0,47.`] },
      { f: stolper([["blank", 65, "oransje", "65"], ["2", 40, "bla", "40"], ["3", 46, "bla", "46"], ["4", 44, "bla", "44"], ["5", 45, "bla", "45"], ["6", 60, "oransje", "60"]]), t: "300 kast med den gamle terningen (oppdiktet). En rettferdig terning gir 50 av hver i snitt." },
      D`Det er stille en stund.

      «Så det er ikke noe galt med den nye», sier Kasim.

      «Nei», sier Ylva. «Det er det som er galt med den.»

      ### Tallet de så på, og tallet ved siden av
      Ungdommene lagde spillet med den gamle terningen. Reglene ble skrevet etter den. Alle de 120 testspillene ble spilt med den. Programmet i kapittel 8 brukte en rettferdig, for det er det «randint(1, 6)» betyr. Likevel stemte gjennomsnittet på desimalen, og Kasim skrev det på en gul lapp. Hvorfor avslørte det ikke forskjellen?`,
      { eks: D`La $q$ være sannsynligheten for blank eller sekser, med $\frac{q}{2}$ på hver, og la $X$ være antall brikker som forlater esken i ett kast. Finn $E(X)$ og $Var(X)$.`, navn: "Derfor stemte snittet", los: [
        D`$X$ er $-1$ med sannsynlighet $\frac{q}{2}$, 1 med $1-q$ og 3 med $\frac{q}{2}$.`,
        D`$E(X)=-\frac{q}{2}+(1-q)+\frac{3q}{2}=1$. Uansett hvor skjev terningen er!`,
        D`$Var(X)=(-2)^2\cdot\frac{q}{2}+0+2^2\cdot\frac{q}{2}=4q$. Rettferdig: $\frac{4}{3}\approx 1,33$. Skjev med $q=0,42$: 1,68.`,
        "Blank og sekser trekker like mye hver sin vei. Snittet røper ingenting. Spredningen røper alt."] },
      { tab: [["", "Rettferdig", "Skjev", "Gjengen"], ["Gjennomsnitt", "36,2", "36,2", "36,3"], ["Standardavvik", "6,8", "7,7", "7,9"], ["Under 25 kast", "2,6 %", "4,2 %", "4,2 %"], ["50 kast eller mer", "4,1 %", "5,7 %", "7,5 %"]], t: D`Antall kast i et spill, regnet ut nøyaktig for $q=\frac{1}{3}$ og $q=0,42$, og de 120 testspillene fra høsten.` },
      D`Standardavvikene sto i tabellen i kapittel 8, rett under gjennomsnittet: 7,9 mot 6,9. «Vi så på feil linje», sier Ylva.

      Med den skjeve terningen skjer det mer. Det blir flere spill der esken nesten fylles opp igjen, og flere der noen tar tre og tre og er ute på et blunk. Ungdommene hadde sagt det rett ut 13. april: *Alle spillene blir like lange nå. Det skjer ikke noe.* De hadde rett hele tiden. De visste bare ikke hva de hadde rett i.

      ### «Ingen kommer til å merke det»
      Det er Kasim som sier det. 499 esker er pakket og lukket, og i hver av dem ligger en feilfri terning. De kan sende dem ut som de er. Ylva regner.`,
      { eks: D`En kjøper får en skjev terning ($p=0,42$) og tester $H_0$: $p=\frac{1}{3}$ mot $H_1$: $p>\frac{1}{3}$ med nivå 5 %. Hvor sannsynlig er det at skjevheten blir oppdaget med 60 kast? Med 300?`, navn: "Hvem kan merke det?", los: [
        D`60 kast: Under $H_0$ er $\mu=20$ og $\sigma\approx 3,65$. $\frac{k-0,5-20}{3,65}\geq 1,645$ gir $k\geq 26,5$, altså 27 treff.`,
        D`Med $p=0,42$ er $\mu=25,2$ og $\sigma\approx 3,82$. $P(X\geq 27)\approx P\left(Z\geq\frac{26,5-25,2}{3,82}\right)=P(Z\geq 0,34)=0,37$.`,
        D`300 kast: 114 treff eller flere. $P\left(Z\geq\frac{113,5-126}{8,55}\right)=P(Z\geq -1,46)=0,93$.`,
        "Med 60 kast er det større sjanse for å overse det enn for å se det."] },
      D`«Der ser du», sier Kasim. «Nesten ingen kan merke forskjell.»

      «Vi merket den», sier jenta som la terningen på servietten.

      Ingen har noe å svare på det. Ti mennesker har spilt et spill i over et halvt år. De hadde ingen p-verdi. De hadde bare lagt merke til noe, og blitt ved til noen gikk og så etter.

      Ylva blar opp på en ny side. En ny terning koster 11 kroner når den må lages etter mål, og 500 blir 5500. En lapp til hvert lokk koster 2, til sammen 1000. Overskuddet er 61 000 hvis alt blir solgt, lånet koster 10 132, og da er det 44 368 kroner igjen. De går i null når de har solgt 387 esker, og ikke 344.

      «En åpnet eske er en brukt eske», sier Kasim.

      «Ja», sier Ylva.

      ### Mandag 31. mai
      Det tar hele kvelden. Ti ungdommer på rekke og rad, 499 lokk av, én terning ut, én terning inn, lokk på. Ylva åpner den første. Fabrikken har laget de nye etter mål: 16,0, 16,0 og 14,9 millimeter, like skjeve alle sammen. På lokket klistrer Kasim lappen de har blitt enige om:

      *Terningen er skjev. Like skjev for alle.*

      Etterpå vil han betale dem. Han foreslår ti prosent av overskuddet. Ungdommene går ut på fortauet og snakker sammen. Så kommer de inn igjen.

      «Tirsdagene», sier de.

      «Dem har dere jo», sier Kasim.

      «For alltid.»`,
      { eks: "Gratis tirsdager koster kafeen 400 kroner per gang, og det er omtrent 44 av dem i året når sommerferien ikke er med. Renten er 0,5 prosent per måned. Hva er «for alltid» verdt i dag, hvis beløpet aldri endrer seg og vi regner som om det betales ved slutten av hvert år?", navn: "Hva alltid koster", los: [
        D`Årlig: $44\cdot 400=17\,600$ kr. Årsrenten er $1,005^{12}-1\approx 0,06168$.`,
        D`En evig rekke av like betalinger har nåverdien $\frac{17\,600}{0,06168}\approx 285\,000$ kr.`,
        D`Det er over seks ganger så mye som de tjener på spillet hvis hver eneste eske blir solgt.`] },
      D`Ylva ser på tallet. Hun snur arket. Så skriver hun «Tirsdager, for alltid» på linja for beløp, og skriver under.

      ### Hvor sikker må du være?
      Det var spørsmålet boka begynte med. En bank, en fabrikk og en forsker svarer ulikt, og nå vet du hvorfor. Hvor sikker du må være, avhenger av hva det koster å ta feil, og av hvilken feil det er. Det tallet står ikke i noen tabell.

      Men noe av svaret er det samme for alle. Bestem hva som skal få deg til å skifte mening, *før* du ser etter. Si hva du har målt, og hva du bare har antatt. Når noe føles galt, og testen sier at det er i orden, så spør om du har testet den riktige tingen.

      ### 1. juni og utover
      Salget startet tirsdag 1. juni. Tretten uker senere, tirsdag 31. august, var 391 esker solgt. Prognosen hadde sagt 400.

      «Vi er i pluss», sa Kasim.

      «Med 1858 kroner», sa Ylva.

      «Er det signifikant?»

      «Nei», sa hun. «Men det er sant.»

      Mandag 1. november kom det et brev. Det var fra læreren som hadde 45 minutter.

      *Hei! Spillet varer akkurat passe. Elevene leste det som står på lokket, og ville teste det. De kastet terningen 60 ganger og fikk 24 blanke og seksere. p-verdien ble 0,17, så vi beholdt nullhypotesen. Vi finner altså ikke noe galt med den. Er dere sikre?*

      Kasim leste over skulderen hennes. «Er vi det?»

      «Sikre nok til å skrive det på lokket», sa Ylva. Hun fant fram et kort og en penn.

      *At dere ikke fant noe, betyr ikke at det ikke er noe der. Kast 300 nye. Hilsen Siste brikke.*

      Så la hun brevet i skoesken under disken, sammen med den gamle terningen, og skrev på lokket at ingen måtte rydde det bort.`
    ], oppg: [
      { grad: 2, sp: MED + D`Kontroller p-verdien i brevet fra læreren: 24 treff på 60 kast, $H_0$: $p=\frac{1}{3}$ mot $H_1$: $p>\frac{1}{3}$.`, svar: D`$\mu=20$, $\sigma\approx 3,65$, $z=\frac{23,5-20}{3,65}\approx 0,96$ og $1-0,8315\approx 0,17$. Det stemmer.` },
      { grad: 3, sp: MED + D`Hvorfor ber Ylva dem kaste 300 *nye* og ikke 240 til?`, svar: "Den som legger til flere kast fordi det første resultatet ikke ble som ventet, og stopper når det passer, får flere falske alarmer enn signifikansnivået sier. Nye kast gir en ren test, bestemt på forhånd. Med 300 kast er sannsynligheten for å oppdage skjevheten 0,93." },
      { grad: 4, sp: MED + "Kostnaden for en tirsdag vil trolig følge prisene. Hva er «for alltid» verdt hvis beløpet øker med 2 prosent hvert år, og det første årsbeløpet fortsatt er 17 600 kr?", svar: D`$\frac{17\,600}{0,06168-0,02}\approx 422\,000$ kr` },
      { grad: 4, sp: "I april testet de den nye terningen med 300 kast og beholdt nullhypotesen. Forklar hvorfor det var et riktig svar på feil spørsmål. Hvilket av de fem stegene i en hypotesetest gikk galt?", svar: "Testen var riktig utført, og den nye terningen var i orden. Feilen lå før det første steget: Ungdommene sa at noe var *annerledes*, og det ble oversatt til at den nye måtte være skjev. Ingen spurte hva den ble sammenlignet med." },
      { grad: 5, sp: "Hva ville du gjort med de 499 eskene? Skriv en halv side. Ta med minst ett tall, én ting du ikke kan regne ut, og hva som skulle fått deg til å skifte mening.", svar: "Svarene er ulike. Se etter at du skiller mellom det du vet, det du antar, og det du mener er viktig." }
    ] }
  ],
  sam: [
    "Et godt svar har metode, begrunnelse, forutsetning og en konklusjon om *saken*, med enhet.",
    "Våren 2027: del 1 på tre timer med bare skrivesaker og linjal, del 2 på to timer med notater på papir og enkel kalkulator. Sjekk udir.no for ditt år.",
    D`En modell uten datamaskin: Bruk like mange punkter som ukjente, og kontroller med et punkt til.`,
    "Sorter feilene i slurv, hull og lesing. De krever ulik øving.",
    "Se på mer enn gjennomsnittet. Og spør om du har testet den riktige tingen."],
  samf: klokke({ mu: 100, sigma: 8.165, del: [[113.5, null, "bla"]], flere: [[126, 8.55, "oransje"]], merk: [[100, "100"], [113.5, "113,5"], [126, "126"]], xnavn: "", b: 430, h: 190, fra: 3, til: 6.4 }) }
])];
}
