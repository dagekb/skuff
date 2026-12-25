/* Matte R2, kapittel 11: Vurdering, øvingssett med løsninger, og svaret på det store spørsmålet. Hode og hjelpere står i matte-r2.js.
   Kilder til 11G: Engineering News-Record (Skanska, Rogfast), I. Lewén: Use of gyrotheodolite in underground control network (KTH, 2006). */
{
const { D, tx, n1, abc, svar, kode, graf, areal, pigraf, rom, UTEN, MED } = BOKER["matte-r2"].hj;
const PI = Math.PI;
const knekk = x => x <= 2 ? x : x <= 6 ? 4 - x : x - 8;                       // f i oppgave 6, del 1
const Fk = x => x <= 2 ? x * x / 2 : x <= 6 ? 4 * x - x * x / 2 - 4 : x * x / 2 - 8 * x + 32;   // F(x) = ∫₀ˣ f
const DYP = [0, .8, 1.5, 1.9, 1.6, .9, 0], dyp = x => { const i = Math.min(5, Math.floor(x / 2)); return DYP[i] + (DYP[i + 1] - DYP[i]) * (x / 2 - i); };
const SIG = .0003 * PI / 200, GYR = .0008 * PI / 200, aapen = km => { const n = km / .15; return 1000 * SIG * 150 * Math.sqrt(n * (n + 1) * (2 * n + 1) / 6); }, gyro = km => 1000 * GYR * 150 * Math.sqrt(km / .15);
// Polygondrag: hvert ledd får sin egen lille feil i retning, og alle feilene følger med videre
const drag = () => {
  const feil = [2, 3.5, -1.5, 4, 2.5, 3], l = 86; let v = 0, x = 40, y = 120, d = `M${x} ${y}`, s = "", pk = [[x, y]];
  feil.forEach(f => { v += f; x += l * Math.cos(v * PI / 180); y -= l * Math.sin(v * PI / 180); d += `L${n1(x)} ${n1(y)}`; pk.push([x, y]); });
  s += F.linje(40, 120, 40 + 6 * l + 14, 120, { b: 2.4, f: "graa", stiplet: true }) + `<path d="${d}" fill="none" stroke="${FARGE.bla}" stroke-width="3.4"/>`;
  s += pk.map(([a, b], i) => `<circle cx="${n1(a)}" cy="${n1(b)}" r="5.5" fill="${i ? FARGE.bla : FARGE.ink}" stroke="${FARGE.ink}" stroke-width="1.2"/>`).join("");
  s += F.linje(x, y + 8, x, 114, { b: 2.4, f: "rod", pil: true }) + F.linje(x, 112, x, y + 9, { b: 2.4, f: "rod", pil: true }) + tx(x + 12, (y + 120) / 2 + 5, "feil til siden", { s: 17, f: "rod", a: "start" });
  return F.svg(690, 160, s + tx(40, 150, "åpningen", { s: 17 }) + tx(300, 150, "slik tunnelen skulle gå", { s: 17, f: "graa" }) + tx(230, 66, "slik målingene sier at den går", { s: 17, f: "bla" }), { alt: "Et polygondrag der små vinkelfeil hoper seg opp", maks: 640 });
};
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 11 */
{ navn: "Eksamen og det store spørsmålet", laer: [
    "Skrive løsninger som viser hvordan du tenker, og hva som skiller et middels svar fra et godt",
    "Vite hva du må kunne for hånd på en eksamen uten datamaskin",
    "Løse et helt øvingssett i to deler, og rette det selv",
    "Bruke rekker, integraler, vinkler og programmering på ett og samme problem"],
  inn: [
    D`Dette er siste kapittel, og det har to jobber. Den første er praktisk. Du får vite hvordan faget blir vurdert, og du får et fullt øvingssett med løsninger.

    Den andre er å betale en gjeld. På side én lå det et spørsmål og ventet: To lag graver mot hverandre under en fjord, og ingen av dem kan se den andre. Hvordan vet de at de kommer til å møtes? Du har hatt alle brikkene en stund uten å få vite at det var det de var. Svaret kommer til slutt, og det krever ikke noe nytt.`
  ],
  del: [
/* ---------------------------------------------------------------- 11A */
  { navn: "Slik blir du vurdert", ferd: [], km: "KM3099 KM3104", inn: [
      D`I R2 får du én standpunktkarakter. Læreren setter den ut fra det du viser at du kan mot slutten av året, skriftlig, muntlig og i arbeid med digitale verktøy, programmering og datasett. I tillegg kan du bli trukket ut til eksamen. Den er enten skriftlig, laget av Utdanningsdirektoratet og lik for hele landet, eller muntlig, laget lokalt og med en forberedelsesdel. (Kilde: læreplanen MAT03-02.)

      Du har vært gjennom dette i R1, og reglene er de samme. Det nye i R2 er at oppgavene er lengre, og at *bevis* og *begrunnelser* teller mer. Da er det ikke lenger nok å komme fram til riktig tall. Se på to svar som begge har noe rett.`,
      { eks: D`Løs likningen $\sin(2x)=\cos(x)$ for $x\in[0, 2\pi]$.`, navn: "Middels og godt", los: [
        D`**Middels svar:** «$2\sin(x)\cos(x)=\cos(x)$. Deler på $\cos(x)$: $\sin(x)=\frac{1}{2}$. $x=\frac{\pi}{6}$ og $x=\frac{5\pi}{6}$.»`,
        D`**Godt svar:** «$2\sin(x)\cos(x)-\cos(x)=0$, altså $\cos(x)(2\sin(x)-1)=0$. Et produkt er null når en av faktorene er det.

          $\cos(x)=0$ gir $x=\frac{\pi}{2}$ og $x=\frac{3\pi}{2}$. $\sin(x)=\frac{1}{2}$ gir $x=\frac{\pi}{6}$ og $x=\frac{5\pi}{6}$. Det er fire løsninger. Kontroll: $\sin(\pi)=0=\cos\left(\frac{\pi}{2}\right)$.»`,
        D`Forskjellen: Det første svaret bruker riktig identitet, og løsningene stemmer. Men divisjonen forutsetter $\cos(x)\neq 0$, og akkurat der gjemmer det seg to løsninger til.`] },
      { f: pigraf({ fra: 0, til: 2, steg: .5, y: [-1.3, 1.3], stegY: 1, f: [{ f: x => Math.sin(2 * x), farge: "bla" }, { f: x => Math.cos(x), farge: "rod" }], punkt: [PI / 6, PI / 2, 5 * PI / 6, 3 * PI / 2].map(x => ({ x, y: Math.cos(x), farge: "gul" })) }), t: D`$\sin(2x)$ (blå) og $\cos(x)$ (rød) møtes fire ganger. En rask skisse hadde avslørt at to manglet.` },
      { eks: D`Vis at $1+3+5+\ldots+(2n-1)=n^2$ for alle $n\geq 1$.`, navn: "Når nesten alt er på plass", los: [
        D`**Middels svar:** «$n=1$: $1=1^2$. Stemmer. Anta at det stemmer for $n=k$. $k^2+2k+1=(k+1)^2$. Stemmer for $k+1$ også.»`,
        D`**Godt svar:** «*Grunnlag:* For $n=1$ er venstresiden 1 og høyresiden $1^2=1$. *Trinn:* Anta at $1+3+\ldots+(2k-1)=k^2$ for en bestemt $k\geq 1$. Det neste leddet er $2(k+1)-1=2k+1$. Summen av de $k+1$ første er da $k^2+2k+1=(k+1)^2$, der vi brukte antakelsen på de $k$ første leddene. Det er påstanden for $n=k+1$. Ved induksjon gjelder den for alle $n\geq 1$.»`,
        D`Regningen er den samme. Det gode svaret sier *hva* som antas, *hvor* det brukes, og *hva* som dermed er bevist.`] },
      D`### Høy kompetanse kan se beskjeden ut
      Du trenger ikke skrive mye. Det som skiller, er som regel én setning på rett sted: «Metoden krever at $f$ er kontinuerlig på $[a, b]$, og det er den.» «Den negative løsningen forkastes, for $t$ er tid.» «Rekka konvergerer fordi $|k|<1$.» Slike setninger viser at du vet når en regel gjelder, og ikke bare hvordan den brukes.

      Den andre kjenningen er at du kan gå fram og tilbake mellom flere måter å se det samme på. Et bestemt integral er en grenseverdi av summer, et areal med fortegn, en differanse mellom to verdier av en antiderivert og et tall et program kan regne ut. Den som velger riktig av de fire, sparer mye arbeid.

      ### Muntlig eksamen
      Muntlig får du sagt det du ellers bare tenker. Tren på å forklare bevis høyt med en tavle eller et ark, og på korte spørsmål om *hvorfor*: Hvorfor må induksjonsbeviset ha et grunnlag? Hvorfor får vi en konstant når vi integrerer? Hvorfor er vektorproduktet av to parallelle vektorer null? Hvorfor finner ikke Newtons metode alltid nullpunktet?

      Har du laget en modell i et selvstendig arbeid, så vær klar til å forsvare hvert valg du har gjort. Det holder ikke at programmet gjorde det. Hvilke hjelpemidler som er lov, også KI, sier læreren din.

      ### Gjør dine egne feil til en liste
      Før en prøve er det lite å hente på å regne det du allerede kan. Bla gjennom det du har fått tilbake i løpet av året, og skriv ned hver feil med noen få ord: «glemte absoluttverdi i ln», «feil fortegn i delvis», «delte på noe som kunne være null». De fleste har færre typer feil enn de tror, ofte fem eller seks. Les lista rett før du begynner, og en gang til når du er ferdig.`
    ], oppg: [
      { grad: 2, sp: D`Hva mangler i dette svaret? «$\int\frac{1}{x-3}\,dx=\ln(x-3)$»`, svar: D`Absoluttverdien og konstanten: $\ln|x-3|+C$. Uten absoluttverdien gjelder svaret bare for $x>3$.` },
      { grad: 3, sp: D`Skriv et bedre svar: «Summen av den uendelige rekka $1+3+9+\ldots$ er $\frac{1}{1-3}=-\frac{1}{2}$.»`, svar: D`Rekka er geometrisk med $k=3$. Formelen $\frac{a_1}{1-k}$ krever $-1<k<1$. Her vokser leddene, delsummene går mot uendelig, og rekka divergerer. En sum av positive tall kan dessuten ikke være negativ.` },
      { grad: 5, sp: D`Velg fundamentalteoremet, formelen for avstand fra et punkt til et plan eller et induksjonsbevis. Forklar det høyt på tre minutter uten å se i boka, og skriv ned hvor det stoppet. Lag så tre spørsmål en sensor kunne ha stilt.`, svar: D`Svarene varierer. Gode spørsmål handler om forutsetninger («hva går galt hvis $f$ ikke er kontinuerlig?»), om det avgjørende steget («hvorfor kan du bruke hvilket som helst punkt i planet?») og om hva som er bevist.` }
    ] },
/* ---------------------------------------------------------------- 11B */
  { navn: "Fem timer uten datamaskin", ferd: [], km: "KM3101 KM3105", inn: [
      D`Fra og med våren 2027 er datamaskin ikke lov på noen del av den skriftlige eksamenen i matematikk. Alt skrives på papir. For R2 betyr det mer enn for de fleste andre matematikkfag, for her har CAS lenge tatt seg av integralene, regresjonen og de stygge likningene.`,
      { tab: [["", "Del 1", "Del 2"], ["Tid", "3 timer", "2 timer"], ["Lov", "skrivesaker og linjal", "også egne notater på papir, trykte hjelpemidler og enkel vitenskapelig kalkulator"], ["Kalkulatoren", "ikke lov", "rot, logaritmer, sinus, cosinus, tangens og standardavvik, men ikke grafer, programmer eller likningsløser"]], t: "Skriftlig eksamen fra våren 2027. Kilde: Udir, desember 2026. Sjekk udir.no, for regler kan endres." },
      D`Digitale verktøy og programmering er fortsatt en del av faget og av standpunktkarakteren. På eksamen kan du få se et program på papir og bli bedt om å forklare det, rette det eller si hva det skriver ut. Hvilke formler som følger med, står i eksamensveiledningen for faget. Finn den i god tid, og marker formlene som *ikke* står der. Det er dem du må pugge.

      ### Dette må sitte uten hjelp
      - summen av aritmetiske og geometriske rekker, konvergensområde og induksjon
      - de antideriverte til $x^n$, $\frac{1}{x}$, $e^{kx}$, $\sin(kx)$ og $\cos(kx)$, og derivasjonsreglene fra R1
      - delvis integrasjon, substitusjon med nye grenser og delbrøk med to faktorer
      - volum av et omdreiningslegeme, og areal mellom to grafer
      - eksakte verdier av sinus og cosinus, *alle* løsningene i et intervall, og omskriving til $A\sin(kx+\varphi)$
      - skalarprodukt, vektorprodukt, likninger for plan og kuler, og avstander
      - fart og akselerasjon fra en parameterframstilling
      - hvordan rektangelmetoden, halveringsmetoden og Newtons metode virker

      ### Hvilken metode?
      Det vanskeligste med integraler er sjelden regningen. Det er å velge. Prøv i denne rekkefølgen, for den går fra det billigste til det dyreste:

      1. Kan uttrykket skrives om til noe du har en regel for? Gang ut, del opp brøken eller bruk en identitet.
      2. Står den deriverte av kjernen ved siden av? Da er det substitusjon.
      3. Er det et produkt av to ulike slags funksjoner, som $x\cdot e^x$ eller $x\cdot\ln(x)$? Da er det delvis integrasjon.
      4. Er det en brøk med en nevner du kan faktorisere? Da er det delbrøk.
      5. Ingen av delene? Kanskje spør oppgaven bare etter et oppsett eller en tilnærming.`,
      { eks: D`Du har funnet at $\int_0^2\frac{x}{x^2+1}\,dx=\frac{1}{2}\ln(5)$. Kontroller på to måter med enkel kalkulator.`, navn: "Sjekk et integral", los: [
        D`**Deriver tilbake:** Den antideriverte er $\frac{1}{2}\ln(x^2+1)$, og kjerneregelen gir $\frac{1}{2}\cdot\frac{2x}{x^2+1}=\frac{x}{x^2+1}$. Det stemmer.`,
        D`**Regn grovt:** Midtpunktmetoden med fire rektangler har midtpunkter i 0,25, 0,75, 1,25 og 1,75, og bredden er 0,5.`,
        D`Funksjonsverdiene er 0,235, 0,480, 0,488 og 0,431. Summen er 1,634, og $0,5\cdot 1,634\approx 0,817$.`,
        D`$\frac{1}{2}\ln(5)\approx 0,805$. De ligger tett nok. Hadde du glemt halvparten, ville du fått 1,61, og da hadde de fire rektanglene sagt fra.`] },
      { f: areal({ x: [0, 2.4], y: [0, .65], steg: .5, stegY: .2, b: 380, h: 210, f: [{ f: x => x / (x * x + 1), farge: "bla" }], sum: { f: x => x / (x * x + 1), a: 0, b: 2, n: 4, type: "m", farge: "oransje" } }), t: "Fire rektangler på to minutter er en billig forsikring." },
      D`### Tid og notater
      Del tida på poengene, og hold av noen minutter til slutt. Mange deloppgaver kan løses uten den forrige. Skriv «Jeg bruker at svaret i a er …», og gå videre.

      Notatene til del 2 bør være korte og skrevet av deg. Et ark med regler og ett med ferdig oppsatte eksempler, for eksempel lån, svingning og avstand i rommet, er nyttigere enn hele boka. Har du ikke brukt notatene på en eneste øvingsoppgave, vet du ikke hva som mangler i dem.`
    ], oppg: [
      { grad: 2, sp: UTEN + abc(D`Hvilken metode passer? Du skal ikke regne ut.`, D`$\int x\sin(x)\,dx$`, D`$\int\frac{x+1}{x^2-4}\,dx$`, D`$\int\sin(x)\cos^4(x)\,dx$`, D`$\int\frac{x^2+1}{x}\,dx$`), svar: svar("Delvis integrasjon.", D`Delbrøk, for $x^2-4=(x-2)(x+2)$.`, D`Substitusjon med $u=\cos(x)$.`, D`Del opp brøken: $x+\frac{1}{x}$.`) },
      { grad: 3, sp: MED + D`Bruk midtpunktmetoden med to rektangler til å anslå $\int_0^1\sqrt{1+x^3}\,dx$. Hvorfor vet du at svaret er litt for lite eller litt for stort?`, svar: D`$\frac{1}{2}\left(\sqrt{1+0,25^3}+\sqrt{1+0,75^3}\right)\approx\frac{1}{2}(1,0078+1,1924)=1,100$. Grafen krummer oppover (hul side opp) på $[0, 1]$, og da ligger midtpunktrektanglene litt for lavt. (Et program gir 1,111.)` },
      { grad: 4, sp: UTEN + D`Uten kalkulator: Vis at $\int_0^1\frac{1}{1+x^4}\,dx$ ligger mellom $\frac{1}{2}$ og 1. Finn en bedre nedre grense ved å sammenligne med $\frac{1}{1+x^2}$ eller med ei rett linje.`, svar: D`Integranden ligger mellom $\frac{1}{2}$ (i $x=1$) og 1 (i $x=0$), og bredden er 1. På $[0, 1]$ er $x^4\leq x^2$, så $\frac{1}{1+x^4}\geq\frac{1}{1+x^2}$. Med linja: $\frac{1}{1+x^4}\geq 1-\frac{x}{2}$, for $\left(1-\frac{x}{2}\right)(1+x^4)=1-\frac{x}{2}+x^4\left(1-\frac{x}{2}\right)\leq 1$ når $x^3(2-x)\leq 1$, og det gjelder på $[0, 1]$. Arealet under linja er $\frac{3}{4}$.` }
    ] },
/* ---------------------------------------------------------------- 11C */
  { navn: "Øvingssett, del 1", ferd: [], km: "KM3106 KM3105 KM3100 KM3120 KM3107 KM3108 KM3104 KM3099", inn: [
      D`Settet er skrevet for denne boka og ligner på en eksamen i omfang og form. Et virkelig sett kan ha andre oppgaver og en annen fordeling. Del 1 har 44 poeng og varer i tre timer. Bare skrivesaker og linjal er lov. Gi eksakte svar, og vis hvordan du kommer fram til dem.`,
      { eks: D`Hvor begynner du når du har ti oppgaver og tre timer?`, navn: "De fem første minuttene", los: [
        D`Les alt. Skriv ✓, ? eller – ved hver deloppgave: kan, kanskje, vet ikke.`,
        D`180 minutter minus 15 til kontroll er 165. Delt på 44 poeng blir det knapt 4 minutter per poeng. En oppgave på 6 poeng skal altså ikke ta mer enn en snau halvtime.`,
        D`Ta alle ✓ først. Da har du trygge poeng og ro i hodet når du går løs på resten.`] },
      D`### Oppgave 1 (6 poeng)
      Bestem integralene.

      **a)** $\int_1^2\left(3x^2-\frac{2}{x}\right)dx$

      **b)** $\int x\cdot e^{2x}\,dx$

      **c)** $\int x\sqrt{x^2+1}\,dx$

      **d)** $\int\frac{x+5}{(x-1)(x+2)}\,dx$

      ### Oppgave 2 (4 poeng)
      **a)** I en aritmetisk følge er $a_3=11$ og $a_8=31$. Bestem summen av de 20 første leddene.

      **b)** Gitt den uendelige rekka $1+\frac{x-2}{3}+\left(\frac{x-2}{3}\right)^2+\ldots$ Bestem konvergensområdet, og bestem $x$ slik at summen er 2.

      **c)** Kan summen av rekka i b være $\frac{1}{3}$? Begrunn.

      ### Oppgave 3 (3 poeng)
      Bruk induksjon til å vise at for alle $n\geq 1$ er

      $$1\cdot 2+2\cdot 3+3\cdot 4+\ldots+n(n+1)=\frac{n(n+1)(n+2)}{3}$$

      ### Oppgave 4 (5 poeng)
      **a)** Løs likningen $2\cos^2(x)+\sin(x)=1$ for $x\in[0, 2\pi]$.

      **b)** Funksjonen $f(x)=\sqrt{3}\sin(2x)+\cos(2x)+1$ er gitt for $x\in[0, \pi]$. Skriv den på formen $A\sin(2x+\varphi)+d$, og bestem toppunktet.

      ### Oppgave 5 (4 poeng)
      Et flatestykke er avgrenset av grafene til $f(x)=2x$ og $g(x)=x^2$.

      **a)** Bestem arealet.

      **b)** Flatestykket dreies én gang rundt $x$-aksen. Bestem volumet.

      ### Oppgave 6 (3 poeng)
      Figuren viser grafen til en funksjon $f$ på $[0, 8]$. La $F(x)=\int_0^xf(t)\,dt$.

      **a)** Bestem $F(4)$ og $F(8)$.

      **b)** For hvilken $x$ er $F(x)$ størst, og i hvilket intervall har grafen til $F$ den hule siden ned?

      **c)** Hvor mange løsninger har likningen $F(x)=1$? Begrunn.`,
      { f: graf({ x: [-.6, 8.8], y: [-2.8, 2.8], b: 420, h: 240, f: [{ f: knekk, farge: "bla", fra: 0, til: 8 }], punkt: [[0, 0], [2, 2], [6, -2], [8, 0]].map(([x, y]) => ({ x, y, farge: "bla" })) }), t: D`Grafen til $f$ i oppgave 6. Den består av tre rette linjestykker.` },
      D`### Oppgave 7 (7 poeng)
      Punktene $A(2, 0, 0)$, $B(0, 3, 0)$, $C(0, 0, 6)$ og $P(4, 3, 2)$ er gitt.

      **a)** Bestem $\vec{AB}\times\vec{AC}$, og vis at planet gjennom $A$, $B$ og $C$ har likningen $3x+2y+z=6$.

      **b)** Bestem avstanden fra $P$ til planet, og bruk den til å finne volumet av pyramiden $ABCP$.

      **c)** Ei kule har sentrum i $P$ og tangerer planet. Bestem likningen for kula og koordinatene til tangeringspunktet.

      ### Oppgave 8 (4 poeng)
      Et punkt følger banen $\vec{r}(t)=\left[t^2, \frac{1}{3}t^3-t\right]$.

      **a)** Vis at banefarten er $t^2+1$.

      **b)** Hvor lang er banen fra $t=0$ til $t=3$?

      **c)** Banen krysser seg selv i ett punkt på $x$-aksen. Bestem punktet.

      ### Oppgave 9 (4 poeng)
      Et program ser slik ut:`,
      { f: kode(["a = 2", "for i in range(4):", "    a = 3*a - 2", "print(a)"]), t: "Programmet i oppgave 9" },
      D`**a)** Hva skriver programmet ut?

      **b)** Programmet regner ut ledd i en følge der $a_1=2$. Vis at $a_n=3^{n-1}+1$ passer med både startverdien og rekursjonsformelen.

      **c)** Endre programmet slik at det skriver ut nummeret på det første leddet som er større enn én million.

      ### Oppgave 10 (4 poeng)
      Avgjør om påstandene er riktige. Begrunn.

      **a)** Hvis $\int_a^bf(x)\,dx=0$, er $f(x)=0$ for alle $x\in[a, b]$.

      **b)** Hvis leddene i en rekke går mot null, konvergerer rekka.

      **c)** Hvis $\vec{a}\times\vec{b}=\vec{b}\times\vec{a}$, er $\vec{a}\times\vec{b}=\vec{0}$.

      ### Før du legger bort blyanten
      Deriver svarene i oppgave 1. Sett løsningene inn i likningen i 4a. Sjekk at $A$, $B$, $C$ og tangeringspunktet passer i likningen for planet. Alt dette tar fem minutter til sammen, og det er her de billigste poengene ligger. Skriv også klokkeslettet på arket når du leverer, så vet du neste gang hvor lang tid du trengte.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Har du tid igjen: Bestem $\int_0^{\pi}\sin(x)\cos(x)\,dx$ på to måter.`, svar: D`Med $u=\sin(x)$ går begge grensene til 0, så integralet er 0. Med $\sin(x)\cos(x)=\frac{1}{2}\sin(2x)$ får vi $\left[-\frac{1}{4}\cos(2x)\right]_0^\pi=0$.` },
      { grad: 4, sp: UTEN + D`Har du enda mer tid: For hvilke verdier av $a$ tangerer planet $x+2y+2z=a$ kula $x^2+y^2+z^2=9$?`, svar: D`Avstanden fra origo til planet er $\frac{|a|}{3}$, og den må være 3. $a=9$ eller $a=-9$.` }
    ] },
/* ---------------------------------------------------------------- 11D */
  { navn: "Øvingssett, del 2", ferd: [], km: "KM3106 KM3104 KM3103 KM3101 KM3121 KM3108", inn: [
      D`Del 2 varer i to timer og har 24 poeng, altså fem minutter per poeng. Du kan bruke egne notater, trykte hjelpemidler og en enkel vitenskapelig kalkulator. Oppgavene kommer fra praktiske situasjoner, og tallene er laget for boka. Rund av til slutt, og ta med enheter.`,
      { eks: D`En oppgave sier: «Effekten til en ovn er $P(t)$ kilowatt. Hvor mye energi bruker den fra $t=1$ til $t=4$?» Hva skriver du først?`, navn: "Sett opp før du taster", los: [
        D`Skriv integralet: $\int_1^4P(t)\,dt$, med enheten kilowattimer. Da har du vist at du forstår sammenhengen, også om resten går galt.`,
        D`Skriv den antideriverte, og sett inn grensene. Først da tar du fram kalkulatoren.`,
        D`Står kalkulatoren på radianer? Test med $\sin(\pi)$. Den skal gi 0, eller et tall som er så lite at det like gjerne kunne vært det.`] },
      D`### Oppgave 1 (4 poeng)
      Hedda låner 400 000 kroner til en brukt båt med plass til å bo i. Renta er 0,45 % per måned, og lånet skal betales ned med 120 like store månedlige beløp. Det første betales én måned etter at lånet er tatt opp.

      **a)** Vis at månedsbeløpet blir omtrent 4321 kroner. Hvor mye betaler hun i renter til sammen?

      **b)** Hvor mange måneder tar det hvis hun betaler 6000 kroner i måneden i stedet?

      **c)** Hva skjer hvis hun betaler 1800 kroner i måneden?

      ### Oppgave 2 (5 poeng)
      På en skyfri dag i juni er effekten til et solcelleanlegg

      $$P(t)=6\sin\left(\frac{\pi}{16}(t-5)\right), \quad t\in[5, 21]$$

      målt i kilowatt, der $t$ er klokkeslettet i timer.

      **a)** I hvilket tidsrom er effekten minst 3 kW?

      **b)** Hvor fort øker effekten klokka 8?

      **c)** Hvor mye energi gir anlegget den dagen?

      **d)** Dagen etter var det skyet, og målingen viste 40 kWh. Noen foreslår modellen $k\cdot P(t)$ for den dagen. Finn $k$, og kommenter forslaget.

      ### Oppgave 3 (5 poeng)
      En bekk er 12 meter bred. Dybden er målt for hver andre meter fra bredd til bredd, og vannet renner med omtrent 0,7 meter per sekund.`,
      { f: graf({ x: [-.6, 13], y: [-2.6, .5], steg: 2, stegY: 1, b: 440, h: 190, xnavn: "m", ynavn: "m", f: [{ f: x => -dyp(x), farge: "bla", fra: 0, til: 12 }], punkt: DYP.map((d, i) => ({ x: 2 * i, y: -d, farge: "bla" })), linje: DYP.map((d, i) => ({ x1: 2 * i, y1: d ? -.5 : 0, x2: 2 * i, y2: -d, farge: "graa", stiplet: true })) }), t: "Tverrsnittet av bekken" },
      { tab: [["Avstand (m)", "0", "2", "4", "6", "8", "10", "12"], ["Dybde (m)", "0", "0,8", "1,5", "1,9", "1,6", "0,9", "0"]], t: "Målte dybder i oppgave 3" },
      D`**a)** Bruk trapesmetoden til å anslå arealet av tverrsnittet. Hvor mange kubikkmeter vann passerer hvert sekund?

      **b)** Noen foreslår å bruke parabelen $d(x)=\frac{1,9}{36}x(12-x)$ som modell for dybden. Finn arealet med et integral, og sammenlign med a.

      **c)** Hvilket av de to anslagene stoler du mest på? Begrunn med tallene i tabellen.

      ### Oppgave 4 (5 poeng)
      I et vann ble det satt ut 100 ørret. La $N(t)$ være antall ørret etter $t$ år. Biologene regner med at

      $$N'(t)=0,0005\cdot N(t)\cdot(800-N(t))$$

      **a)** Forklar at $N(t)=\frac{800}{1+7e^{-0,4t}}$ passer med opplysningene.

      **b)** Når øker bestanden raskest, og hvor mange flere ørret blir det per år da?

      **c)** Når det er 400 ørret i vannet, åpnes det for fiske. Undersøk hva som skjer på lang sikt hvis det fiskes 60 ørret i året, og hvis det fiskes 90.

      ### Oppgave 5 (5 poeng)
      To droner flyr med konstant fart. Etter $t$ sekunder er de i

      $$\vec{r}_1(t)=[3t, 4t, 20] \quad\text{og}\quad \vec{r}_2(t)=[50-4t, 3t, 26]$$

      der alle mål er i meter.

      **a)** Vis at dronene har samme fart, og at rutene står vinkelrett på hverandre.

      **b)** Hvor nær hverandre kommer dronene, og når?

      **c)** Hva er den korteste avstanden mellom *rutene*? Forklar hvorfor svaret ikke er det samme som i b.

      ### Når du er ferdig
      Les spørsmålene om igjen med svarene dine ved siden av. Har du svart på det siste ordet i hver oppgave? «Kommenter», «begrunn» og «forklar» er egne poeng, og de er lette å glemme når tallet er på plass. Se etter at enhetene er med, at klokkeslett er skrevet som klokkeslett, og at antall måneder og antall fisk er hele tall.

      Legg så arbeidet til side en stund. Du retter bedre når du har glemt litt av det du *mente* å skrive.`
    ], oppg: [
      { grad: 3, sp: MED + D`Ekstra til oppgave 1: Hvor stort lån kan Hedda ta opp hvis hun vil betale 5000 kroner i måneden i 120 måneder med samme rente?`, svar: D`$5000\cdot\frac{1-1,0045^{-120}}{0,0045}\approx 462\,800$ kroner.` },
      { grad: 4, sp: MED + D`Ekstra til oppgave 2: Finn gjennomsnittseffekten fra klokka 5 til 21, og sammenlign med den største effekten. Avhenger forholdet mellom dem av hvor stort anlegget er?`, svar: D`$\frac{61,1}{16}\approx 3,8$ kW. Forholdet til 6 kW er $\frac{2}{\pi}\approx 0,64$, og det er likt for alle halve sinusbuer, for amplituden kan settes utenfor integralet.` }
    ] },
/* ---------------------------------------------------------------- 11E */
  { navn: "Løsninger til del 1", ferd: [], km: "KM3106 KM3105 KM3100 KM3120 KM3107 KM3108 KM3104 KM3099", inn: [
      D`Rett strengt. Gi poeng for det som står på arket, og vær streng med deg selv der du «egentlig visste det». En annen metode enn den under gir full uttelling når hvert steg er begrunnet.`,
      { tab: [["Oppgave", "Svar"], ["1", D`$7-2\ln(2)$; $\ \left(\frac{1}{2}x-\frac{1}{4}\right)e^{2x}+C$; $\ \frac{1}{3}(x^2+1)^{\frac{3}{2}}+C$; $\ 2\ln|x-1|-\ln|x+2|+C$`], ["2", D`820; $\ -1<x<5$ og $x=\frac{7}{2}$; nei`], ["4", D`$\frac{\pi}{2}$, $\frac{7\pi}{6}$, $\frac{11\pi}{6}$; topp $\left(\frac{\pi}{6}, 3\right)$`], ["5", D`$\frac{4}{3}$; $\ \frac{64\pi}{15}$`], ["6", D`4 og 0; $x=4$, $\langle 2, 6\rangle$; to`], ["7", D`$[18, 12, 6]$; $\sqrt{14}$ og 14; tangerer i $(1, 1, 1)$`], ["8", D`12; $(3, 0)$`], ["9", "82; ledd nummer 14"], ["10", "gal, gal, riktig"]], t: "Kort fasit. Oppgave 3 er et bevis." },
      { eks: D`Fire integraler, fire metoder`, navn: "Oppgave 1", los: [
        D`**a)** $\left[x^3-2\ln|x|\right]_1^2=(8-2\ln(2))-(1-0)=7-2\ln(2)$`,
        D`**b)** Delvis med $u=x$ og $v'=e^{2x}$: $x\cdot\frac{1}{2}e^{2x}-\int\frac{1}{2}e^{2x}\,dx=\frac{1}{2}xe^{2x}-\frac{1}{4}e^{2x}+C$`,
        D`**c)** $u=x^2+1$ gir $x\,dx=\frac{1}{2}du$: $\ \frac{1}{2}\int u^{\frac{1}{2}}\,du=\frac{1}{3}u^{\frac{3}{2}}+C=\frac{1}{3}(x^2+1)^{\frac{3}{2}}+C$`,
        D`**d)** $x+5=a(x+2)+b(x-1)$. $x=1$ gir $a=2$, og $x=-2$ gir $b=-1$. Integralet er $2\ln|x-1|-\ln|x+2|+C$.`] },
      { eks: D`Rekker og induksjon`, navn: "Oppgave 2 og 3", los: [
        D`**2a)** $5d=31-11=20$ gir $d=4$ og $a_1=3$. $a_{20}=3+19\cdot 4=79$, og $S_{20}=20\cdot\frac{3+79}{2}=820$.`,
        D`**2b)** $k=\frac{x-2}{3}$, og $-1<k<1$ gir $-1<x<5$. Summen er $\frac{1}{1-\frac{x-2}{3}}=\frac{3}{5-x}$. Den er 2 når $5-x=\frac{3}{2}$, altså $x=\frac{7}{2}$, som ligger i konvergensområdet.`,
        D`**2c)** $\frac{3}{5-x}=\frac{1}{3}$ gir $x=-4$. Der konvergerer ikke rekka, så svaret er nei. Summen er alltid større enn $\frac{1}{2}$.`,
        D`**3)** *Grunnlag:* $1\cdot 2=2$ og $\frac{1\cdot 2\cdot 3}{3}=2$. *Trinn:* Anta at formelen gjelder for $n=k$. Legg til neste ledd, $(k+1)(k+2)$:

          $$\frac{k(k+1)(k+2)}{3}+(k+1)(k+2)=\frac{(k+1)(k+2)(k+3)}{3}$$

          Det er formelen for $n=k+1$. Ved induksjon gjelder den for alle $n\geq 1$.`] },
      { eks: D`Trigonometri og volum`, navn: "Oppgave 4 og 5", los: [
        D`**4a)** $\cos^2(x)=1-\sin^2(x)$ gir $2\sin^2(x)-\sin(x)-1=0$. Andregradsformelen: $\sin(x)=1$ eller $\sin(x)=-\frac{1}{2}$. Løsningene er $\frac{\pi}{2}$, $\frac{7\pi}{6}$ og $\frac{11\pi}{6}$.`,
        D`**4b)** $A=\sqrt{3+1}=2$. $\cos(\varphi)=\frac{\sqrt{3}}{2}$ og $\sin(\varphi)=\frac{1}{2}$ gir $\varphi=\frac{\pi}{6}$. $f(x)=2\sin\left(2x+\frac{\pi}{6}\right)+1$. Størst når $2x+\frac{\pi}{6}=\frac{\pi}{2}$: toppunkt $\left(\frac{\pi}{6}, 3\right)$.`,
        D`**5a)** Grafene møtes når $x^2=2x$, altså i 0 og 2. $\int_0^2(2x-x^2)\,dx=4-\frac{8}{3}=\frac{4}{3}$.`,
        D`**5b)** Tverrsnittet er en ring: $\pi\int_0^2\left((2x)^2-(x^2)^2\right)dx=\pi\left[\frac{4}{3}x^3-\frac{1}{5}x^5\right]_0^2=\pi\left(\frac{32}{3}-\frac{32}{5}\right)=\frac{64\pi}{15}$.`] },
      { eks: D`Integralet som funksjon`, navn: "Oppgave 6", f: graf({ x: [-.6, 8.8], y: [-.6, 4.8], b: 380, h: 230, f: [{ f: Fk, farge: "rod", fra: 0, til: 8 }, { f: () => 1, farge: "graa", stiplet: true, fra: 0, til: 8.4 }], punkt: [{ x: 4, y: 4, farge: "rod" }, { x: Math.SQRT2, y: 1, farge: "gul" }, { x: 8 - Math.SQRT2, y: 1, farge: "gul" }] }), los: [
        D`**a)** Trekanten over aksen har areal $\frac{4\cdot 2}{2}=4$, så $F(4)=4$. Trekanten under er like stor, så $F(8)=4-4=0$.`,
        D`**b)** $F'=f$, som er positiv før 4 og negativ etter. $F$ er størst i $x=4$. Den hule siden er ned der $F''=f'$ er negativ, altså der $f$ synker: $\langle 2, 6\rangle$.`,
        D`**c)** $F$ er kontinuerlig, vokser fra 0 til 4 og synker så fra 4 til 0. Hver av de to delene passerer 1 nøyaktig én gang, så det er to løsninger.`] },
      { eks: D`Plan, pyramide og kule`, navn: "Oppgave 7", f: F.svg(420, 210, `<circle cx="210" cy="92" r="78" fill="${FARGE.oransje}" fill-opacity=".2" stroke="${FARGE.oransje}" stroke-width="2.6"/>` + F.linje(30, 170, 390, 170, { b: 4, f: "bla" }) + F.linje(210, 92, 210, 170, { b: 3, f: "rod" }) + `<path d="M210 156h14v14" fill="none" stroke="${FARGE.ink}" stroke-width="1.8"/>` + [[210, 92, "P", -14, 4], [210, 170, "T", -14, 24]].map(([x, y, t, dx, dy]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${FARGE.ink}"/>` + tx(x + dx, y + dy, t, { s: 18 })).join("") + tx(236, 130, "√14", { s: 18, f: "rod" }) + tx(340, 196, "planet, sett fra siden", { s: 16, f: "bla" }), { alt: "Kula tangerer planet i T, og radien PT står vinkelrett på planet", maks: 400 }), los: [
        D`**a)** $\vec{AB}=[-2, 3, 0]$ og $\vec{AC}=[-2, 0, 6]$ har vektorproduktet $[18, 12, 6]=6\cdot[3, 2, 1]$. Med normalvektor $[3, 2, 1]$ og punktet $A$ blir likningen $3(x-2)+2y+z=0$, altså $3x+2y+z=6$.`,
        D`**b)** Avstanden er $\frac{|3\cdot 4+2\cdot 3+2-6|}{\sqrt{14}}=\frac{14}{\sqrt{14}}=\sqrt{14}$. Grunnflata er $\frac{1}{2}\cdot 6\sqrt{14}=3\sqrt{14}$, og volumet er $\frac{1}{3}\cdot 3\sqrt{14}\cdot\sqrt{14}=14$.`,
        D`**c)** Radien er avstanden: $(x-4)^2+(y-3)^2+(z-2)^2=14$. Linja fra $P$ langs normalen er $(4+3t, 3+2t, 2+t)$. Innsatt i planet: $20+14t=6$ gir $t=-1$ og $T=(1, 1, 1)$.`] },
      { eks: D`Bane, program og påstander`, navn: "Oppgave 8, 9 og 10", los: [
        D`**8a)** $\vec{v}=[2t, t^2-1]$, og $4t^2+(t^2-1)^2=t^4+2t^2+1=(t^2+1)^2$. Roten er $t^2+1$, som alltid er positiv.`,
        D`**8b)** $\int_0^3(t^2+1)\,dt=9+3=12$. **8c)** $y=0$ når $t=0$ eller $t=\pm\sqrt{3}$. De to siste gir samme punkt, $(3, 0)$.`,
        D`**9a)** $2\to 4\to 10\to 28\to 82$. **9b)** $3^0+1=2$, og $3a_n-2=3(3^{n-1}+1)-2=3^n+1=a_{n+1}$.`,
        D`**9c)** Sett n = 1 før løkka, og bytt for-løkka med «while a <= 1000000:». Inne i løkka legger du til en linje til: «n = n + 1». Skriv ut n til slutt. Det blir 14, for $3^{12}=531\,441$ og $3^{13}=1\,594\,323$.`,
        D`**10a)** Gal. $\int_{-1}^1x\,dx=0$. Positive og negative bidrag kan oppheve hverandre. **10b)** Gal. Den harmoniske rekka $1+\frac{1}{2}+\frac{1}{3}+\ldots$ divergerer.`,
        D`**10c)** Riktig. Vi vet at $\vec{b}\times\vec{a}=-\vec{a}\times\vec{b}$. Er de like, er $2(\vec{a}\times\vec{b})=\vec{0}$. (Det skjer når vektorene er parallelle, eller når en av dem er nullvektoren.)`] },
      { feil: D`5b: $V=\pi\int_0^2(2x-x^2)^2\,dx=\frac{16\pi}{15}$`, rett: D`Her er differansen kvadrert, ikke kvadratene trukket fra hverandre. Tverrsnittet er en ring med ytre radius $2x$ og indre radius $x^2$. Arealet er $\pi(2x)^2-\pi(x^2)^2$.` },
      D`### Hva feilene forteller
      Se på hver feil du har gjort, og sett den i en av tre bunker. *Slurv* er noe du retter selv med en gang du ser det. *Hull* er noe du ikke kunne. *Valg* er når du kunne metoden, men ikke så at det var den som trengtes. De tre krever helt ulik øving.

      **Slurv** forsvinner ikke av at du skjerper deg. Den forsvinner av kontroller. Skriv ned hvilken kontroll som ville funnet feilen: å derivere svaret, å sette inn, å sjekke fortegnet eller å anslå størrelsen.

      **Hull** tettes ett for ett. Gå tilbake til delkapitlet, dekk til løsningen i eksemplet, og gjør det på nytt. Gjør så to oppgaver til samme dag, og én en uke etter.

      **Valg** er det som oftest skiller i R2. Øv ved å blande. Ta fram ti oppgaver fra ulike kapitler, og skriv bare metoden og det første steget for hver. Det tar et kvarter og er mer verdt enn ti oppgaver av samme slag på rad.

      ### Hva poengene gis for
      I oppgave 3 er det ett poeng for grunnlaget, ett for å bruke antakelsen riktig og ett for en konklusjon som sier hva som er bevist. I oppgave 7 kan du få alle poengene på c selv om avstanden i b ble feil, hvis du regner riktig videre med det du fikk. I oppgave 10 gir «gal» uten moteksempel lite eller ingenting. Mange mister flere poeng på manglende begrunnelser enn på regnefeil, og det er en trøst, for det første er mye raskere å gjøre noe med.

      Så et ord om tida. Brukte du mer enn en halvtime på en av oppgavene, så spør deg hva du ventet på. I en lang utregning er det ofte et tegn på at en kortere vei finnes. I oppgave 7b kunne du regnet ut grunnflata med avstandsformelen og cosinus, men lengden av vektorproduktet lå der allerede fra a. Oppgavene i et godt sett henger sammen, og svaret i én deloppgave er som regel verktøyet i den neste.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Hvorfor er summen i oppgave 2b alltid større enn $\frac{1}{2}$ når rekka konvergerer?`, svar: D`$S=\frac{3}{5-x}$, og $-1<x<5$ gir $0<5-x<6$. Da er $S>\frac{3}{6}$.` },
      { grad: 4, sp: UTEN + D`I oppgave 5: Finn volumet når det samme flatestykket dreies rundt $y$-aksen.`, svar: D`Uttrykt med $y$ er grensene $x=\frac{y}{2}$ og $x=\sqrt{y}$ for $y\in[0, 4]$. $\pi\int_0^4\left(y-\frac{y^2}{4}\right)dy=\pi\left(8-\frac{16}{3}\right)=\frac{8\pi}{3}$.` }
    ] },
/* ---------------------------------------------------------------- 11F */
  { navn: "Løsninger til del 2", ferd: [], km: "KM3106 KM3104 KM3103 KM3101 KM3121 KM3108", inn: [
      D`Her teller oppsettet og tolkningen mer enn på del 1. Små forskjeller i siste siffer kommer av avrunding og trekker ikke ned.`,
      { eks: D`Båtlånet`, navn: "Oppgave 1", los: [
        D`**a)** Lånet er summen av alle beløpene regnet tilbake til i dag. Med månedsbeløpet $T$ og $k=\frac{1}{1,0045}$ gir den geometriske rekka $400\,000=T\cdot\frac{1-1,0045^{-120}}{0,0045}$.`,
        D`$T=\frac{400\,000\cdot 0,0045}{1-1,0045^{-120}}\approx 4321$ kroner. Rentene er $120\cdot 4321,26-400\,000\approx 118\,550$ kroner.`,
        D`**b)** $1-1,0045^{-n}=\frac{400\,000\cdot 0,0045}{6000}=0,3$, så $1,0045^{n}=\frac{1}{0,7}$ og $n=\frac{-\ln(0,7)}{\ln(1,0045)}\approx 79,4$. Det blir 80 måneder, der det siste beløpet er mindre.`,
        D`**c)** Renta den første måneden er $400\,000\cdot 0,0045=1800$ kroner. Hele beløpet går til renter, og hun skylder 400 000 for alltid.`] },
      { eks: D`Solcellene`, navn: "Oppgave 2", los: [
        D`**a)** $\sin(u)\geq\frac{1}{2}$ for $u\in\left[\frac{\pi}{6}, \frac{5\pi}{6}\right]$. Med $u=\frac{\pi}{16}(t-5)$ blir $t-5$ mellom $\frac{16}{6}$ og $\frac{80}{6}$, altså $t$ mellom 7,67 og 18,33: fra 7.40 til 18.20.`,
        D`**b)** $P'(t)=\frac{6\pi}{16}\cos\left(\frac{\pi}{16}(t-5)\right)$, og $P'(8)\approx 0,98$. Effekten øker med nesten 1 kW per time.`,
        D`**c)** $\int_5^{21}P(t)\,dt=6\cdot\frac{16}{\pi}\cdot 2=\frac{192}{\pi}\approx 61,1$ kWh`,
        D`**d)** $k=\frac{40}{61,1}\approx 0,65$. Energien for dagen blir riktig, men modellen sier at skyene tok like stor andel hele tida. Skyer kommer og går. Vil vi vite effekten klokka 14, hjelper ikke $k$.`] },
      { eks: D`Bekken`, navn: "Oppgave 3", los: [
        D`**a)** Endepunktene er null, så trapesmetoden gir $2\cdot(0,8+1,5+1,9+1,6+0,9)=13,4$ kvadratmeter. Vannføringen er $13,4\cdot 0,7\approx 9,4$ kubikkmeter per sekund.`,
        D`**b)** $\frac{1,9}{36}\int_0^{12}(12x-x^2)\,dx=\frac{1,9}{36}\cdot 288=15,2$ kvadratmeter. Det er 13 % mer.`,
        D`**c)** Parabelen gir 1,06 meter for $x=2$ og $x=10$, men målingene er 0,8 og 0,9. For $x=4$ gir den 1,69 mot 1,5. Den er for dyp overalt utenom midten, så trapesmetoden er mest til å stole på. Den er trolig litt for lav, fordi bunnen buer seg nedover mellom målingene.`] },
      { eks: D`Ørreten`, navn: "Oppgave 4", f: graf({ x: [0, 860], y: [0, 110], steg: 200, stegY: 20, b: 390, h: 230, xnavn: "N", ynavn: "", f: [{ f: n => .0005 * n * (800 - n), farge: "bla", fra: 0, til: 800 }, { f: () => 60, farge: "oransje", stiplet: true, fra: 0, til: 820 }, { f: () => 90, farge: "rod", stiplet: true, fra: 0, til: 820 }], punkt: [{ x: 200, y: 60, farge: "oransje" }, { x: 600, y: 60, farge: "oransje" }] }), los: [
        D`**a)** $N(0)=\frac{800}{1+7}=100$, bæreevnen er 800, og $k=cB=0,0005\cdot 800=0,4$. Logistiske funksjoner oppfyller $N'=cN(B-N)$.`,
        D`**b)** Raskest når $N=400$: $7e^{-0,4t}=1$ gir $t=\frac{\ln(7)}{0,4}\approx 4,9$ år. Da er $N'=0,0005\cdot 400\cdot 400=80$ ørret per år.`,
        D`**c)** Med fiske er $N'=0,0005N(800-N)-60$. Den er null når $N=200$ eller $N=600$, og positiv mellom. Fra 400 vokser bestanden og nærmer seg 600.`,
        D`Med 90 er $N'\leq 80-90=-10$ uansett. Bestanden synker hele tida, først sakte og så fortere, og til slutt er vannet tomt. Grafen viser det: Den røde linja ligger over hele parabelen.`] },
      { eks: D`Dronene`, navn: "Oppgave 5", los: [
        D`**a)** Fartsvektorene er $[3, 4, 0]$ og $[-4, 3, 0]$. Begge har lengde 5 meter per sekund, og skalarproduktet er $-12+12+0=0$.`,
        D`**b)** $\vec{r}_2-\vec{r}_1=[50-7t, -t, 6]$. Kvadratet av lengden er $(50-7t)^2+t^2+36=50t^2-700t+2536$. Den deriverte er null når $t=7$, og da er kvadratet 86. Avstanden er $\sqrt{86}\approx 9,3$ meter etter 7 sekunder.`,
        D`**c)** Rutene ligger i hvert sitt vannrette plan, i høyde 20 og 26. Avstanden er 6 meter. Sett ovenfra krysser rutene hverandre der $3s=50-4t$ og $4s=3t$, altså $s=6$ og $t=8$. Den første dronen er i krysset to sekunder før den andre, og derfor er de aldri 6 meter fra hverandre.`] },
      { feil: D`Oppgave 4c: «Det kan fiskes 80 i året, for så mye øker bestanden på det meste.»`, rett: D`På papiret går det akkurat, hvis bestanden er nøyaktig 400. Kommer det ett dårlig år, og bestanden synker litt under, er veksten mindre enn 80, og da synker den videre av seg selv. En likevekt som ikke tåler et dytt, er ikke noe å bygge regler på.` },
      D`### Hva gikk igjen?
      Fire av de fem oppgavene hadde samme oppbygning: et uttrykk er gitt, noe skal regnes ut, og så skal du *mene* noe om det. Den siste delen er lett å hoppe over når klokka går. Bestem deg derfor på forhånd for at alle svar på «kommenter» og «begrunn» får minst to setninger: én om hva regnestykket viser, og én om hva det ikke viser.

      Legg også merke til hvor lite kalkulatoren egentlig gjorde. Den tok logaritmer og en cosinus. Alt annet var oppsett. Har du brukt mye tid på tasting, har du trolig satt inn tall for tidlig. Regn med bokstaver så lenge du kan, og sett inn tallene i siste linje.

      ### Overslag som redder deg
      Hver av oppgavene kan kontrolleres på et halvt minutt. Månedsbeløpet må være større enn $\frac{400\,000}{120}\approx 3333$, for det er det hun ville betalt uten renter. Energien fra solcellene må være mindre enn $6\cdot 16=96$ kilowattimer, for effekten er aldri over 6. Tverrsnittet av bekken må være mindre enn $12\cdot 1,9=22,8$. Dronene kan ikke være nærmere enn 6 meter, for så stor er høydeforskjellen. Slike grenser finner ikke riktig svar, men de finner gale svar, og det er ofte det du trenger klokka ti på halv to.

      ### Hvis du vil ha mer å øve på
      Tidligere eksamensoppgaver ligger på nettsidene til Utdanningsdirektoratet. De er laget etter andre regler, med datamaskin på en av delene, så noen av dem passer ikke lenger som de står. Bruk dem likevel. Spør deg for hver oppgave: Kunne denne vært løst med papir og en enkel kalkulator? Svaret er oftere ja enn man skulle tro, og når det er nei, kan du som regel stoppe når oppsettet er ferdig.

      En annen måte å øve på er å lage oppgaver selv. Ta en av oppgavene over, bytt tallene, og løs den. Da oppdager du fort hvilke tall som gjør oppgaven pen, og hvilke som gjør den umulig, og det gir en forståelse av oppgaven som du ikke får av å løse den.`
    ], oppg: [
      { grad: 3, sp: MED + D`I oppgave 1 betaler Hedda 6000 i måneden. Omtrent hvor mye mindre betaler hun i renter enn med 120 beløp?`, svar: D`Hun betaler omtrent $6000\cdot 79,44\approx 476\,600$ til sammen, altså renter for omtrent 76 600 kroner. Det er omtrent 42 000 kroner mindre.` },
      { grad: 5, sp: UTEN + D`I oppgave 4: Vis at hvis det fiskes $h$ ørret i året, finnes det en likevekt bare når $h\leq 80$. Finn likevektene uttrykt ved $h$, og forklar hvilken av dem som er stabil.`, svar: D`$0,0005N(800-N)=h$ gir $N^2-800N+2000h=0$ og $N=400\pm 20\sqrt{400-5h}$. Roten finnes når $h\leq 80$. Den største er stabil: Litt over den er $N'<0$, litt under er $N'>0$, så bestanden trekkes tilbake. Ved den minste er det omvendt.` }
    ] },
/* ---------------------------------------------------------------- 11G */
  { navn: "Hvordan vet de at de møtes?", ferd: [], km: "KM3106 KM3105 KM3102 KM3103", inn: [
      D`Oppe i dagen er det lett. Mottakere som bruker satellitter, bestemmer posisjonen til faste punkter ved hver tunnelåpning, og alle punktene ligger i samme koordinatsystem. Slik vet laget på Kvitsøy svært nøyaktig hvor laget på Bokn begynner, og hvilken retning de skal ha.

      Så går de inn i fjellet, og signalene fra satellittene er borte. Fra nå av må hvert nytt punkt måles fra det forrige. Et instrument som kalles totalstasjon, står i et kjent punkt, sikter bakover mot et annet kjent punkt og måler vinkelen og avstanden til et nytt. Så flyttes det fram, og alt gjentas. Slik får tunnelen en rekke av punkter, som et langt bein med mange ledd.

      Avstandene er ikke problemet. De måles med lys og blir gode til et par millimeter. Problemet er vinklene.`,
      { f: drag(), t: "Hvert ledd får en bitte liten feil i retningen, og alle leddene etter arver den. Feilene er overdrevet mange tusen ganger." },
      D`I kapittel 7 fant vi at feilen til siden er avstanden ganger feilen i vinkelen, målt i radianer. En feil i den *første* vinkelen dreier hele resten av tunnelen. En feil i den *siste* dreier bare det siste leddet. Den første feilen teller altså mye mer enn den siste.

      Vinkelfeilene er små og tilfeldige, noen til høyre og noen til venstre. Da legger vi ikke sammen feilene, men *kvadratene* av dem, og tar roten til slutt. Det er omtrent som Pytagoras, og vi bruker det her uten bevis. Regelen gjelder når feilene er uavhengige av hverandre. Svaret er en *typisk* feil. Omtrent 95 av 100 ganger blir den virkelige feilen mindre enn det dobbelte.`,
      { eks: D`En tunnel drives 7,5 kilometer med 50 ledd på 150 meter. Hver vinkel har en typisk feil på 0,30 milligon. Hvor stor blir den typiske feilen til siden?`, navn: "Femti små feil", los: [
        D`Først radianer: 200 gon er $\pi$, så $\sigma=0,0003\cdot\frac{\pi}{200}\approx 4,71\cdot 10^{-6}$.`,
        D`Feilen i den første vinkelen virker over 50 ledd og gir $\sigma\cdot 150\cdot 50$ til siden. Den neste gir $\sigma\cdot 150\cdot 49$, og så videre ned til $\sigma\cdot 150\cdot 1$.`,
        D`Vi legger sammen kvadratene. Det som er felles, kan settes utenfor: $(150\sigma)^2\cdot(1^2+2^2+\ldots+50^2)$.`,
        D`Der er den. I kapittel 2 beviste du med induksjon at summen er $\frac{50\cdot 51\cdot 101}{6}=42\,925$.`,
        D`Feilen til siden er $150\sigma\cdot\sqrt{42\,925}\approx 150\cdot 4,71\cdot 10^{-6}\cdot 207\approx 0,146$ meter.`] },
      D`Femten centimeter er en typisk feil, og den kan bli det dobbelte. Tallene i eksemplet er ikke tilfeldige. De er hentet fra en masteroppgave om jernbanetunnelene gjennom Hallandsås i Sverige (I. Lewén, KTH, 2006). Der tok regnestykket med mye mer enn vårt, og svaret ble 13 centimeter. Kravet var at de to sidene skulle treffe innenfor 10 centimeter, og målingene fikk bare bruke 5 av dem. Det holdt ikke.

      Stol heller ikke på Pytagoras-regelen bare fordi det står her. Vi kan grave to tusen tunneler på en datamaskin og se hvordan det går.`,
      { f: kode(["from random import gauss, seed", "from math import pi, sqrt", "", "seed(1)", "s = 0.0003*pi/200", "kvadrater = 0", "for tunnel in range(2000):", "    retning = 0", "    side = 0", "    for i in range(50):", "        retning = retning + gauss(0, s)", "        side = side + 150*retning", "    kvadrater = kvadrater + side**2", "print(round(sqrt(kvadrater/2000), 3))"], { ut: ["0.149"] }), t: D`Funksjonen gauss(0, s) gir en tilfeldig feil med typisk størrelse $s$. Feilen legges til retningen og blir der. Formelen ga 0,146.` },
      D`### Problemet er arven
      Hvor fort vokser feilen? For mange ledd er kvadratsummen omtrent $\int_0^nx^2\,dx=\frac{n^3}{3}$, akkurat som søylene og integralet i kapittel 3. Tar vi roten, vokser feilen som $n^{1,5}$. Blir tunnelen dobbelt så lang, blir feilen $2^{1,5}\approx 2,8$ ganger så stor. Lange tunneler er altså ikke bare lengre. De er vanskeligere.

      Løsningen er et instrument som ikke arver noe. En **gyroteodolitt** har et hjul som spinner fort, og som retter seg inn mot nord fordi jorda dreier under det. Det trenger verken sikt, signaler eller et forrige punkt. Det kan stå midt i fjellet og si hvilken vei som er nord. Hver måling er litt *dårligere* enn med totalstasjonen, omtrent 0,8 milligon. Men feilen blir i sitt eget ledd og går ikke videre.`,
      { eks: D`Regn på den samme tunnelen når retningen i hvert ledd måles for seg med en typisk feil på 0,8 milligon.`, navn: "Uten arv", los: [
        D`$\delta=0,0008\cdot\frac{\pi}{200}\approx 1,26\cdot 10^{-5}$ radianer, nesten tre ganger så stor som før.`,
        D`Hvert ledd gir nå $150\delta$ til siden, uansett hvor det er i tunnelen. Kvadratsummen er $50\cdot(150\delta)^2$.`,
        D`Feilen er $150\delta\cdot\sqrt{50}\approx 0,013$ meter.`,
        D`Et instrument som er nesten tre ganger så unøyaktig, gir elleve ganger så godt resultat. Feilen vokser som $\sqrt{n}$ i stedet for $n^{1,5}$.`] },
      { f: graf({ x: [-1, 13], y: [0, 340], steg: 2, stegY: 50, b: 440, h: 270, xnavn: "km", ynavn: "mm", f: [{ f: aapen, farge: "rod", fra: 0, til: 12.4 }, { f: gyro, farge: "gronn", fra: 0, til: 12.4 }, { f: () => 50, farge: "graa", stiplet: true, fra: 0, til: 12.4 }] }, M => tx(M.X(7.4), M.Y(232), "bare vinkler", { s: 17, f: "rod" }) + tx(M.X(10.4), M.Y(66), "5 cm", { s: 17, f: "graa" }) + tx(M.X(8.6), M.Y(24), "gyro i hvert ledd", { s: 17, f: "gronn" })), t: "Typisk feil til siden etter vår modell, med ledd på 150 meter" },
      D`I praksis måler ingen med gyro i hvert ledd, for det tar tid. I den svenske beregningen holdt det med fem gyromålinger for å komme ned fra 13 til omtrent 5 centimeter. Oppgaven slår fast at tunneler over omtrent 6 kilometer trenger dem.

      ### Lufta lurer også
      Lysstrålen fra instrumentet går ikke helt rett. Den bøyes der lufta har ulik temperatur, og nær en tunnelvegg er det alltid en slik forskjell. Under Den engelske kanal ble avviket i retning 17,6 milligon etter 6,5 kilometer når de siktet nær veggen, og bare 2,4 når de siktet midt i tunnelen. Den feilen er ikke tilfeldig. Den trekker samme vei hver gang, og da hjelper ingen kvadratregel. Man må vite om den og flytte instrumentet.

      ### Svaret
      Hvordan vet de at de møtes? **De vet ikke at de treffer nøyaktig. De vet hvor stor feilen kan bli, og de visste det før den første salven.** Målingene ble planlagt på papiret først. Regnestykket sa hvor mange punkter, hvor gode instrumenter og hvor mange kontroller som måtte til, for at feilen skulle bli mindre enn det tunnelen tåler. Er regnestykket godt, er møtet en konsekvens.

      Prosjektlederen i Skanska, som driver fra Bokn, sier at de med dagens teknologi klarer å møtes innenfor 5 centimeter (Engineering News-Record, 2025). Tunnelløpet er 10,5 meter bredt, så det er en halv prosent av bredden. Da du åpnet boka, hørtes det kanskje ut som skryt. Nå kan du regne på det.

      ### Hva vi har forenklet
      Vi har bare sett på feil til siden. Lengde og høyde måles og kontrolleres for seg. Vi har latt alle leddene være like lange, regnet fra én side og sett bort fra feil i punktene ved åpningen. Vi vet ikke hvilke retningsinstrumenter som brukes i Rogfast, for det har vi ikke funnet publisert. Regnestykkene over gjelder derfor lange tunneler generelt. Og gjennomslagene har ikke skjedd ennå. Etter planen kommer de i 2028 og 2029. Da blir avviket målt, og du kan lese i avisen om regnestykket holdt.

      Se til slutt på hva som skulle til: en sum fra kapittel 2, et integral fra kapittel 3, en simulering som i kapittel 6, radianer fra kapittel 7 og koordinater i rommet fra kapittel 8. Ingen av delene handlet om tunneler. Det er noe av det merkeligste med matematikk. Du lærer den til ett formål, og så ligger den og venter på et annet.`
    ], oppg: [
      { grad: 2, sp: MED + D`Feilen i en enkelt vinkel er 0,30 milligon, altså $4,71\cdot 10^{-6}$ radianer. Hvor mye til siden gir den etter 9 kilometer? Sammenlign med tykkelsen på en finger.`, svar: D`$9000\cdot 4,71\cdot 10^{-6}\approx 0,042$ meter, altså 4 centimeter. Det er et par fingerbredder fra én eneste vinkel.` },
      { grad: 3, sp: MED + D`Hva om Rogfast ble drevet fra bare én side, 26,7 kilometer, med ledd på 150 meter og samme vinkelfeil som i eksemplet? Bruk formelen for kvadratsummen med $n=178$.`, svar: D`$\frac{178\cdot 179\cdot 357}{6}=1\,895\,789$, og roten er omtrent 1377. $150\cdot 4,71\cdot 10^{-6}\cdot 1377\approx 0,97$ meter. Nesten en meter i typisk feil, og den kunne blitt opp mot to meter.` },
      { grad: 4, sp: UTEN + D`To lag driver hver sin halvdel av en tunnel, med uavhengige feil. Bruk at feilen vokser som $L^{1,5}$, og vis at den samlede typiske feilen blir halvparten av det ett lag ville hatt på hele lengden.`, svar: D`Hver halvdel gir $\left(\frac{1}{2}\right)^{1,5}$ av feilen. Kvadratene er $\frac{1}{8}$ hver, summen er $\frac{1}{4}$, og roten av den er $\frac{1}{2}$.` },
      { grad: 5, sp: D`Du får bruke gyroen bare én gang i en tunnel med $n$ ledd. Den nullstiller feilen i retning (vi ser bort fra feilen i selve gyroen). Etter hvor mange ledd bør du måle? Bruk $\frac{n^3}{3}$ for kvadratsummen, og finn ut hvor mye mindre feilen blir.`, svar: D`Måler du etter $m$ ledd, blir kvadratsummen omtrent $g(m)=\frac{m^3}{3}+\frac{(n-m)^3}{3}$. $g'(m)=m^2-(n-m)^2=0$ gir $m=\frac{n}{2}$, midt i tunnelen. Da er $g=\frac{n^3}{12}$, en firedel av før, så feilen blir halvert.` },
      { grad: 5, sp: D`Endre programmet slik at det bruker en ny, uavhengig retning i hvert ledd i stedet for å legge feilene sammen. Hvilken linje endrer du? Forklar for en som ikke har lest boka, hvorfor den ene linja betyr så mye.`, svar: D`Bytt linje 11 til «retning = gauss(0, s)», og sett s til 0.0008*pi/200. Da får du omtrent 0,013. Forklaringen bør si at i den første utgaven husker retningen alle tidligere feil, og i den andre starter den på nytt hver gang.` }
    ] }
  ],
  sam: [
    "Et godt svar sier hvilken regel som er brukt, at forutsetningene er oppfylt, og hva svaret betyr.",
    "Fra våren 2027: ingen datamaskin på eksamen. Del 1 bare med skrivesaker og linjal, del 2 også med notater og enkel kalkulator.",
    D`Velg metode før du regner: skriv om, substitusjon, delvis, delbrøk, og til slutt numerisk.`,
    "Sorter feilene dine i slurv, hull og valg, og øv ulikt på dem.",
    D`Uavhengige tilfeldige feil legges sammen med kvadrater. Arves feilen videre, vokser den som $n^{1,5}$. Måles hvert ledd for seg, vokser den som $\sqrt{n}$.`,
    "Lagene i en lang tunnel vet ikke at de treffer nøyaktig. De vet hvor stor feilen kan bli."],
  samf: F.svg(640, 170, (() => { const b = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="${FARGE[f]}" fill-opacity=".18" stroke="${FARGE[f]}" stroke-width="2.2"/>` + tx(x + w / 2, y + 29, t, { s: 17 }), p = (a, c, d, e) => F.linje(a, c, d, e, { b: 2.4, pil: true }); return b(8, 10, 176, "vinkler i radianer", "bla") + b(232, 10, 176, "kvadratsummen", "rod") + b(456, 10, 176, "integralet av x²", "oransje") + b(232, 112, 176, "de møtes", "gronn") + p(110, 60, 226, 124) + p(320, 60, 320, 106) + p(530, 60, 414, 124); })(), { alt: "Vinkler, kvadratsummen og integralet gir svaret på om de møtes", maks: 640 })
}
]];
}
