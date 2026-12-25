/* Lærebok: Matematikk S1, kapittel 14 Eksamen og det siste valget. Hodet og hjelperne står i matte-s1.js.
   Eksamensreglene: Udir, desember 2026. Tallene i siste delkapittel er regnet ut i spillkafeen.md og slutt.py (skrivebordsmappen). */
{
const { D, kap, graf, konto, fortegn, tabell, tusen, n1, tx, inni, kode, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const ALLE = "KM3122 KM3133 KM3135 KM3136 KM3138 KM3139 KM3141 KM3142 KM3143";
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 14 */
{ navn: "Eksamen og det siste valget", laer: [
    "Vite hva som blir vurdert, og hva som skiller et middels svar fra et godt",
    "Vite hva du må kunne uten kalkulator og uten datamaskin",
    "Løse et helt øvingssett i to deler og rette det selv",
    "Bruke det du har lært, til å belyse et valg som matematikken ikke kan ta"],
  inn: [
    D`Dette kapitlet har tre deler. Først handler det om vurdering, og om hva som må sitte i hodet når du bare har blyant og linjal. Så kommer et helt øvingssett i to deler, med fasit og fulle løsninger. Settet er på samme tid en stor «Test deg selv» for hele boka. Til slutt er det søndag 30. august 2026, og Ylva skal lese av kontoen.`
  ],
  del: [
/* ---------------------------------------------------------------- 14A */
  { navn: "Slik blir du vurdert", km: "KM3135", inn: [
      D`I S1 får du én standpunktkarakter. Læreren setter den ut fra det du viser at du kan mot slutten av året: på prøver, i samtaler, i det selvstendige arbeidet med datasett og når du bruker digitale verktøy og programmering. Noen kan i tillegg trekkes ut til eksamen, enten skriftlig eller muntlig. Den skriftlige lages av Utdanningsdirektoratet og er lik for hele landet. Den muntlige er lokal og har en forberedelsesdel.

      Både lærer og sensor ser etter mer enn riktige tall. Velger du en metode som passer? Kan en annen følge deg? Begrunner du? Vet du hva svaret betyr for den situasjonen oppgaven handler om? Det siste er særlig viktig i et fag som skal brukes i økonomi og samfunnsfag. Se på to svar på samme oppgave.`,
      { eks: D`En bedrift har overskuddet $O(x)=-0,5x^2+60x-1000$ kr når den lager $x$ enheter per dag. I dag lager den 40. Hva vil du råde bedriften til?`, navn: "To svar som begge er regnet riktig", los: [
        D`**Svar A:** «$O'(x)=-x+60$, $x=60$. Svar: 60.»`,
        D`**Svar B:** «$O'(x)=-x+60$, så $O'(40)=20$. I dag øker altså overskuddet med omtrent 20 kr for hver ekstra enhet, og bedriften bør lage flere. $O'(x)=0$ gir $x=60$, og siden $O'$ går fra positiv til negativ der, er det et toppunkt.

          $O(40)=600$ og $O(60)=800$. Overskuddet kan øke med 200 kr per dag.

          Rådet er å gå opp mot 60 enheter, *hvis* bedriften har kapasitet og får solgt alt til samme pris. Nær 60 betyr noen enheter fra eller til lite: $O(55)=787,50$. Bedriften trenger derfor ikke treffe nøyaktig.»`] },
      D`Svar A viser at eleven kan derivere. Svar B svarer på *spørsmålet*: Hva bør de gjøre? Det forteller hva tallene betyr i dag, begrunner at det er en topp, sier hvor mye det er å tjene, og nevner hva rådet forutsetter. Setningen om at 55 er nesten like bra, viser at eleven forstår hvordan en graf ser ut nær et toppunkt. Det tok kanskje fire minutter mer.

      Det samme gjelder i sannsynlighetsregningen.`,
      { eks: D`«Sannsynligheten for regn er 0,2 hver dag i juni. Da regner det nøyaktig 6 av de 30 dagene.» Vurder påstanden.`, navn: "Middels og godt", los: [
        D`**Middels svar:** «Galt, for det er tilfeldig. Det kan bli 5 eller 7.»`,
        D`**Godt svar:** «6 er *forventningsverdien*, $30\cdot 0,2$, altså snittet over mange år med juni. Er dagene uavhengige, er antallet binomisk, og $P(X=6)=\binom{30}{6}\cdot 0,2^6\cdot 0,8^{24}\approx 0,18$. Det er det mest sannsynlige tallet, men det skjer bare omtrent hvert femte år. I tillegg er dagene neppe uavhengige. Regnvær varer gjerne i flere dager, og da blir både svært våte og svært tørre måneder vanligere.»`,
        D`Forskjellen: Det gode svaret bruker fagordene riktig, regner ut noe som er relevant, og vurderer modellen.`] },
      { f: graf({ x: [0, 108], y: [-1150, 1000], steg: 20, stegY: 500, b: 420, h: 240, xnavn: "x", ynavn: "kr", f: [{ f: x => -.5 * x * x + 60 * x - 1000, fra: 0, til: 104, farge: "bla", navn: "O", navnX: 98, ved: 1 }, { f: x => 600 + 20 * (x - 40), fra: 18, til: 62, farge: "rod", stiplet: true }], punkt: [{ x: 40, y: 600, farge: "rod" }, { x: 60, y: 800, farge: "gronn" }] }, M => tx(M.X(43), M.Y(470), "i dag", { s: 14.5, f: "rod", a: "start" })), t: "En rask skisse gjør rådet i svar B lett å forstå. Tangenten viser hvor fort overskuddet øker i dag." },
      D`### Muntlig eksamen
      På muntlig eksamen legger du fram noe du har forberedt, og svarer på spørsmål fra læreren din og en sensor. Øv på å svare høyt på korte spørsmål som begynner med «hvorfor» eller «hva hvis»: Hvorfor er grensekostnaden lik grenseinntekten der overskuddet er størst? Hva hvis prisen må være et helt tall? Hvorfor deler vi på $k!$ når rekkefølgen er likegyldig? Hvorfor ble de fleste utslagene på Kasims vekt falske?

      Blir du stående fast, så si hva du *vet*, og hva du ville gjort for å finne ut resten. Bruker du KI når du forbereder deg, må du kunne forsvare hvert ord selv. Hva som er lov underveis i året, sier læreren din.`
    ], oppg: [
      { grad: 1, sp: D`Hva mangler? Oppgaven var: «Når er folketallet i kommunen størst?» Svaret er: «$F'(t)=0$, $t=12$.»`, svar: "En begrunnelse for at det er et toppunkt, hva t måles i, og svaret som en setning, for eksempel: «Folketallet er størst tolv år etter 2020, altså i 2032.»" },
      { grad: 3, sp: D`Skriv et bedre svar: «Prisen går opp 10 % og så ned 10 %. Da er vi tilbake.»`, svar: D`Vekstfaktoren er $1,10\cdot 0,90=0,99$. Prisen er 1 prosent lavere enn før, for de siste 10 prosentene regnes av et større tall.` },
      { grad: 5, sp: "Velg en figur i boka og forklar den høyt på to minutter for noen som ikke har faget. Hvilke fagord måtte du forklare? Skriv ned to spørsmål du fikk, eller kunne ha fått.", svar: "Svarene er ulike. En god forklaring begynner med hva aksene viser, tar ett punkt av gangen og ender med hva figuren kan brukes til." }
    ] },
/* ---------------------------------------------------------------- 14B */
  { navn: "Med bare blyant", km: "KM3134 KM3140 KM3141", inn: [
      D`Fra våren 2027 er det ikke lov å bruke datamaskin på noen av delene av den skriftlige eksamenen, og alt skrives på papir. Den våren varer del 1 tre timer, og du har bare skrivesaker og linjal. Del 2 varer to timer. Da kan du bruke egne notater på papir, trykte hjelpemidler og en enkel vitenskapelig kalkulator, men ikke en som er grafisk, kan programmeres eller løser likninger. Regler kan endres, så sjekk udir.no for det året du går opp. Der finner du også eksamensveiledningen, som sier hva som følger med oppgavesettet.

      Digitale verktøy er fortsatt en del av faget og av standpunktkarakteren. Men dette må du kunne *uten*:`,
      { tab: [["Emne", "For hånd"], ["Logaritmer", "reglene, eksakte svar, løse likninger"], ["Grenser og kontinuitet", "faktorisere, dele på høyeste potens, sjekke skjøten i en delt funksjon"], ["Derivasjon", "definisjonen på enkle uttrykk, alle reglene"], ["Drøfting", "fortegnslinje, topp, bunn, vendepunkt, tangent, skisse"], ["Økonomi", "sette opp O(x) eller O(p), grensekostnad, begrunne at det er størst"], ["Telling", "små binomialkoeffisienter, velge riktig type utvalg"], ["Sannsynlighet", "tre, tabell, betinget, E(X), skrive opp binomisk og hypergeometrisk"], ["Programmer", "lese, rette en feil, si hva som skrives ut"]], t: "Det som må sitte" },
      D`### Tall det er godt å ha i hodet
      Du trenger ikke mange. $\ln(2)\approx 0,69$, $\ln(3)\approx 1,10$, $\ln(10)\approx 2,30$ og $e\approx 2,72$ gir deg de fleste andre: $\ln(6)=\ln(2)+\ln(3)\approx 1,79$. Med $\lg(2)\approx 0,30$ og $\lg(3)\approx 0,48$ klarer du det samme for tierlogaritmen. Fordoblingstiden er omtrent $70$ delt på prosenten. Kvadrattallene opp til 15 og potensene av 2 opp til 1024 sparer mye tid. I del 1 skal svarene som regel være eksakte, så skriv $\frac{\ln(5)}{2}$ og la det stå. Overslaget er til deg selv, så du ser om svaret er rimelig.`,
      { eks: "Medlemstallet i en forening var 640, 576, 518 og 467 i fire år på rad. Finn en modell uten digitale verktøy, og anslå vekstfarten etter to år.", navn: "Regresjon uten maskin", los: [
        D`*Er den lineær?* Differansene er $-64$, $-58$ og $-51$. De er ikke like.`,
        D`*Er den eksponentiell?* Kvotientene er $\frac{576}{640}=0,90$, $\frac{518}{576}\approx 0,90$ og $\frac{467}{518}\approx 0,90$. Ja.`,
        D`Modellen er $M(t)=640\cdot 0,9^t$, der $t$ er år etter den første tellingen.`,
        D`$M'(t)=640\cdot\ln(0,9)\cdot 0,9^t$, så $M'(2)\approx 518\cdot(-0,105)\approx -54,6$.`,
        D`Kontroll fra tabellen: $\frac{467-576}{2}=-54,5$. Foreningen mister omtrent 55 medlemmer i året rundt $t=2$.`] },
      { regel: D`- **Derivert:** Sett inn to nære verdier, og se om $\frac{f(a+h)-f(a-h)}{2h}$ passer.
        - **Likning:** Sett løsningen inn i den *opprinnelige* likningen.
        - **Topp eller bunn:** Regn ut verdien like ved på begge sider.
        - **Sannsynlighet:** Ligger svaret mellom 0 og 1? Er summen av alle 1?
        - **Telling:** Prøv samme metode på et så lite tilfelle at du kan skrive opp alle.
        - **Økonomi:** Har svaret rimelig størrelse og riktig enhet?`, navn: "Seks kontroller uten hjelpemidler" },
      D`### Slik øver du
      Å lese løsninger gir en følelse av å forstå, og den følelsen er ofte falsk. Lukk boka og løs oppgaven på et blankt ark. Går det ikke, se på *ett* steg og prøv igjen. Kom tilbake til den samme oppgaven noen dager senere. Bland emnene, slik øvingssettet gjør, for på en prøve står det ikke hvilket kapittel oppgaven kommer fra.

      Skriv notatene til del 2 selv, for hånd. Et ark med det *du* pleier å glemme, er mer verdt enn hele denne boka, som du uansett ikke rekker å lete i. Legg inn ett ferdig eksempel av hver type, og hva du skal gjøre når du står fast.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Anslå $\ln(12)$ og $\lg(6)$ når $\ln(2)\approx 0,69$, $\ln(3)\approx 1,10$, $\lg(2)\approx 0,30$ og $\lg(3)\approx 0,48$.`, svar: D`$2\cdot 0,69+1,10=2,48$ og $0,78$` },
      { grad: 2, sp: UTEN + D`En verdi er 50, 60, 72 og 86,4 ved $t=0, 1, 2, 3$. Finn en modell.`, svar: D`Kvotientene er 1,2: $f(t)=50\cdot 1,2^t$` },
      { grad: 4, sp: UTEN + D`Noen har funnet at $f(x)=x\cdot e^{x}$ har $f'(x)=e^x$. Vis med ett tall at det må være galt, uten å bruke produktregelen.`, svar: D`I $x=0$ sier uttrykket at stigningen er 1, og det stemmer tilfeldigvis. Men i $x=1$: $f(1)=e\approx 2,7$ og $f(2)=2e^2\approx 14,8$. Grafen stiger 12 på én enhet, og stigningen kan ikke være bare $e$ i starten og $e^2\approx 7,4$ på slutten.` }
    ] },
/* ---------------------------------------------------------------- 14C */
  { navn: "Øvingssett, del 1", km: ALLE, inn: [
      D`Settet er laget for denne boka. Et ekte sett kan ha andre oppgavetyper og en annen fordeling av poengene. Bruk bare skrivesaker og linjal, og sett av tre timer. Del 1 har 44 poeng, så du har omtrent fire minutter per poeng. Alle svar skal ha utregning eller begrunnelse, og de skal være eksakte.

      Les gjennom alt først. Begynn med det du kan. Har du ikke skrevet noe nytt på fem minutter, så la det være plass på arket og gå videre.`,
      { eks: "Hva betyr ordene i oppgavene?", navn: "Les bestillingen", los: [
        D`**Bestem** og **finn:** Regn ut, og vis hvordan.`,
        D`**Vis at:** Svaret er gitt. Du skal vise hver overgang fram til det, og ikke bruke det underveis.`,
        D`**Avgjør** og **vurder:** Ta stilling, og begrunn.`,
        D`**Tolk:** Skriv en setning om situasjonen, med enhet. Ingen ny utregning trengs.`] },
      D`### Oppgave 1 (3 poeng)
      Deriver funksjonene.

      **a)** $f(x)=x^4-8x+\frac{3}{x}$

      **b)** $g(x)=x^3\cdot e^{2x}$

      **c)** $h(x)=\ln(3x^2+2)$

      ### Oppgave 2 (3 poeng)
      Regn ut.

      **a)** $\lg(50)+\lg(20)$

      **b)** $\frac{8^{\frac{2}{3}}\cdot 2^{-1}}{\sqrt{4}}$

      **c)** $\ln(e^3)-2\ln(\sqrt{e})$

      ### Oppgave 3 (4 poeng)
      Løs likningene.

      **a)** $5\cdot 3^x=405$

      **b)** $\lg(x)+\lg(x-9)=1$

      **c)** $9^x-12\cdot 3^x+27=0$

      ### Oppgave 4 (3 poeng)
      **a)** Bestem $\lim_{x\to 3}\,\frac{x^2-x-6}{x^2-9}$.

      **b)** Kostnaden ved å lage $x$ enheter er $K(x)=80x+20\,000$ kr. Bestem $\lim_{x\to\infty}\,\frac{K(x)}{x}$, og tolk svaret.

      ### Oppgave 5 (3 poeng)
      Funksjonen $f$ er gitt ved

      $$f(x)=\cases{x^2+1 & x<2 \\ ax-1 & x\geq 2}$$

      **a)** Bestem $a$ slik at $f$ er kontinuerlig i $x=2$.

      **b)** Avgjør om $f$ er deriverbar i $x=2$ for denne verdien av $a$.

      ### Oppgave 6 (6 poeng)
      Funksjonen $f$ er gitt ved $f(x)=x^3-9x^2+15x+25$.

      **a)** Vis at $f(x)=(x+1)(x-5)^2$, og bestem nullpunktene.

      **b)** Bestem topp- og bunnpunktet.

      **c)** Bestem vendepunktet og likningen for tangenten der.

      **d)** Skisser grafen, og bestem den største verdien $f$ har når $x\in[-1, 8]$.

      ### Oppgave 7 (2 poeng)
      Bruk definisjonen av den deriverte til å vise at $f(x)=2x^2+x$ har $f'(x)=4x+1$.

      ### Oppgave 8 (4 poeng)
      En vare selges til prisen $p$ kr. Da selges det $x=90-p$ enheter. Kostnaden er $K(x)=30x+500$ kr.

      **a)** Vis at overskuddet er $O(p)=-p^2+120p-3200$.

      **b)** Bestem prisen som gir størst overskudd, og hvor stort det er.

      **c)** Vis at grenseinntekten er lik grensekostnaden når prisen er den du fant i b.

      ### Oppgave 9 (3 poeng)
      Du har fem romaner og fire diktsamlinger og skal velge tre bøker.

      **a)** På hvor mange måter kan du gjøre det når rekkefølgen er likegyldig?

      **b)** Bøkene trekkes tilfeldig. Bestem sannsynligheten for to romaner og én diktsamling.

      **c)** På hvor mange måter kan du velge tre av bøkene og sette dem i rekkefølge på en hylle?

      ### Oppgave 10 (4 poeng)
      I en butikk er 40 prosent av kundene medlemmer. Halvparten av medlemmene bruker selvbetjent kasse. Det gjør også 25 prosent av de andre kundene.

      **a)** Bestem sannsynligheten for at en tilfeldig kunde bruker selvbetjent kasse.

      **b)** En kunde bruker selvbetjent kasse. Bestem sannsynligheten for at kunden er medlem.

      **c)** Avgjør om «medlem» og «selvbetjent kasse» er uavhengige hendelser.

      ### Oppgave 11 (3 poeng)
      På en skolefest koster det 10 kr å trekke en lapp. Gevinsten er 0, 10 eller 50 kr med sannsynlighetene 0,6, 0,3 og 0,1.

      **a)** Bestem forventet *netto* gevinst for den som trekker.

      **b)** Hvor stor måtte den høyeste gevinsten vært for at spillet skulle vært rettferdig?

      ### Oppgave 12 (3 poeng)
      Se på programmet under.

      **a)** Beskriv det tilfeldige forsøket som simuleres.

      **b)** Skriv opp et regnestykke som gir den sannsynligheten programmet anslår.`,
      { f: kode(["from random import randint", "", "treff = 0", "for i in range(10000):", "    x = 0", "    for k in range(5):", "        if randint(1, 6) == 6:", "            x = x + 1", "    if x == 2:", "        treff = treff + 1", "print(treff / 10000)"]), t: "Programmet i oppgave 12" },
      D`### Oppgave 13 (3 poeng)
      Avgjør om påstandene er riktige. Begrunn svarene.

      **a)** Er $P(A)>0$, $P(B)>0$ og $P(A\cap B)=0$, så er $A$ og $B$ uavhengige.

      **b)** Er $f$ voksende for alle $x$, så er $f'$ også voksende.

      **c)** $\binom{n}{2}+\binom{n+1}{2}=n^2$ for alle hele tall $n\geq 2$.

      ### Før du leverer
      Sett løsningene inn i likningene. Se om skissen passer med fortegnslinja. Regn ut $f$ for ett tall til. Les så hver oppgavetekst en gang til, og spør: Har jeg svart på akkurat dette?`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Ekstra: Løs likningen $\ln(2x-1)=0$ og ulikheten $2^x>32$.`, svar: D`$x=1$ og $x>5$` },
      { grad: 3, sp: UTEN + D`Ekstra: $X$ er binomisk med $n=5$ og $p=\frac{1}{2}$. Bestem $P(X\geq 4)$.`, svar: D`$\frac{5+1}{32}=\frac{3}{16}$` },
      { grad: 4, sp: UTEN + D`Ekstra: Bestem $k$ slik at $f(x)=x^3+kx^2$ har et vendepunkt i $x=2$. Har grafen da et toppunkt?`, svar: D`$f''(x)=6x+2k=0$ for $x=2$ gir $k=-6$. $f'(x)=3x^2-12x=3x(x-4)$ skifter fra pluss til minus i $x=0$, så ja: $(0, 0)$.` }
    ] },
/* ---------------------------------------------------------------- 14D */
  { navn: "Øvingssett, del 2", km: "KM3122 KM3133 KM3136 KM3139 KM3140", inn: [
      D`Nå kan du bruke notatene dine, trykte hjelpemidler og en enkel vitenskapelig kalkulator. Du har to timer. Del 2 har 25 poeng, altså nesten fem minutter per poeng. Oppgavene er uavhengige av hverandre, så begynn med den du liker best.

      Skriv opp uttrykket du taster, og ikke bare svaret. Da ser den som retter, hva du har tenkt, og du kan selv finne en tastefeil. Rund av først til slutt. Trenger du en graf, så lag en rask skisse med tre eller fire regnede punkter.`,
      { eks: D`Du skal regne ut $\binom{20}{3}\cdot 0,15^3\cdot 0,85^{17}$ på en enkel kalkulator. Hva skriver du på arket?`, navn: "Vis hva du taster", los: [
        D`$\binom{20}{3}=\frac{20\cdot 19\cdot 18}{6}=1140$. Binomialkoeffisienten tar du for hånd hvis kalkulatoren ikke har nCr.`,
        D`$P(X=3)=1140\cdot 0,15^3\cdot 0,85^{17}\approx 0,243$`,
        D`Kontroll: Forventet antall er $20\cdot 0,15=3$, så 3 bør være blant de mest sannsynlige verdiene. Da er 0,24 rimelig. Hadde du fått 0,00021, var koeffisienten glemt.`] },
      D`### Oppgave 1 (6 poeng)
      Tabellen viser hvor mange som abonnerer på nettutgaven av en lokalavis, $t$ år etter starten.`,
      { tab: [[D`$t$`, "0", "1", "2", "3", "4"], ["Abonnenter", "1200", "1296", "1400", "1512", "1633"]] },
      D`**a)** Vis at antallet vokser omtrent eksponentielt, og bestem en modell $A(t)$.

      **b)** Hvor fort øker antallet når $t=4$, ifølge modellen? Tolk svaret.

      **c)** Det bor 4000 husstander i området. Når når modellen dette tallet? Vurder om det er rimelig å bruke modellen så langt.

      ### Oppgave 2 (5 poeng)
      Fra ett år til det neste gikk lønnen til Nora fra 520 000 kr til 551 200 kr. Konsumprisindeksen steg fra 128,0 til 133,1.

      **a)** Hvor mange prosent steg lønnen, og hvor mange prosent steg prisene?

      **b)** Hvor mange prosent endret reallønnen seg?

      **c)** Indeksen var 100 ni år før den var 133,1. Bestem den gjennomsnittlige prisveksten per år.

      **d)** Hvor lang tid tar det før prisene er doblet hvis veksten fortsetter slik?

      ### Oppgave 3 (5 poeng)
      Et spisested har 30 plasser og tar imot 32 bestillinger på én plass hver. Erfaringen er at 92 prosent av gjestene møter.

      **a)** Bestem sannsynligheten for at det blir for få plasser.

      **b)** Nevn et vilkår for modellen din som trolig ikke er oppfylt, og forklar hvordan det kan påvirke svaret.

      **c)** Fem av de 32 har meldt fra om allergi. Kjøkkenet kontrollerer seks tilfeldig valgte bestillinger. Bestem sannsynligheten for at minst én av dem gjelder allergi.

      ### Oppgave 4 (5 poeng)
      En forening arrangerer en busstur. Bussen har 50 plasser. Når 30 blir med, er prisen 400 kr per person. For hver ekstra deltaker blir prisen 5 kr lavere *for alle*. Bussen koster 4 000 kr, og maten koster 60 kr per person.

      **a)** La $x$ være antall deltakere ut over 30. Vis at overskuddet er $O(x)=-5x^2+190x+6200$.

      **b)** Hvor mange deltakere gir størst overskudd? Hva blir prisen og overskuddet?

      **c)** Bussen blir byttet ut med en som har 44 plasser. Hvor mange bør de nå ta med? Begrunn uten å regne ut alle mulighetene.

      ### Oppgave 5 (4 poeng)
      Et program leter etter fusk i innleverte oppgaver. Det slår ut på 95 prosent av dem som inneholder fusk, og på 4 prosent av de andre. Anta at 2 prosent av oppgavene inneholder fusk. En rektor sier: «Når programmet slår ut, er det 95 prosent sikkert at eleven har fusket.»

      **a)** Undersøk påstanden.

      **b)** Hvor stor andel av oppgavene måtte ha inneholdt fusk for at rektoren skulle hatt rett?

      ### Etterpå
      Skriv ned hvor sikker du er på hver oppgave, fra 1 til 5, *før* du ser på løsningene. Var du sikker på noe som var galt, er det den feilen du lærer mest av. Var du usikker på noe som var riktig, vet du nå mer enn du trodde.`
    ], oppg: [
      { grad: 3, sp: MED + D`Ekstra: En vare selges i $x(p)=4000\cdot e^{-0,04p}$ eksemplarer når prisen er $p$ kr. Hvert eksemplar koster 10 kr å lage. Hvilken pris gir størst overskudd?`, svar: D`$O(p)=4000(p-10)e^{-0,04p}$ gir $O'(p)$ $=4000e^{-0,04p}$ $\cdot\left(1-0,04(p-10)\right)$. $O'(p)=0$ gir $p=35$ kr. $O'$ går fra pluss til minus, så det er et toppunkt.` },
      { grad: 4, sp: MED + "Ekstra: En quiz har 8 spørsmål med tre alternativer. Hva er sannsynligheten for minst seks riktige ved gjetting?", svar: D`$\binom{8}{6}\frac{2^2}{3^8}+\binom{8}{7}\frac{2}{3^8}+\frac{1}{3^8}=\frac{112+16+1}{6561}\approx 0,020$` }
    ] },
/* ---------------------------------------------------------------- 14E */
  { navn: "Løsninger til del 1", km: ALLE, inn: [
      D`Rett ditt eget svar før du leser løsningen. Gi poeng for det som *står* på arket, ikke for det du tenkte. En annen vei til målet er like god når hvert steg holder.

      Har du riktig svar, men mangler begrunnelsen, bør du trekke litt. Har du feil svar på grunn av en regnefeil tidlig, men riktig metode hele veien, bør du gi mesteparten. Slik tenker de fleste som retter. Bruk en annen farge når du retter, og skriv ned *hva slags* feil det var: slurv, glemt regel eller misforstått oppgave. De tre krever ulik medisin.`,
      { tab: [["Oppgave", "Svar"], ["1", D`$4x^3-8-\frac{3}{x^2}$; $\,(2x^3+3x^2)e^{2x}$; $\,\frac{6x}{3x^2+2}$`], ["2", "3; 1; 2"], ["3", D`$x=4$; $\,x=10$; $\,x=1$ eller $x=2$`], ["4", D`$\frac{5}{6}$; 80 kr`], ["5", D`$a=3$; nei`], ["6", D`$-1$ og 5; topp $(1, 32)$, bunn $(5, 0)$; $(3, 16)$ og $y=-12x+52$; 81`], ["8", "60 kr, 400 kr"], ["9", D`84; $\frac{10}{21}$; 504`], ["10", D`0,35; $\frac{4}{7}$; ikke uavhengige`], ["11", D`$-2$ kr; 70 kr`], ["12", D`$10\cdot\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^3$`], ["13", "galt; galt; riktig"]], t: "Fasit til del 1" },
      { eks: "Derivasjon og regning", navn: "Oppgave 1 og 2", los: [
        D`**1a** $\frac{3}{x}=3x^{-1}$, så $f'(x)=4x^3-8-3x^{-2}=4x^3-8-\frac{3}{x^2}$.`,
        D`**1b** Produktregelen, med kjerneregelen på $e^{2x}$: $g'(x)=3x^2\cdot e^{2x}+x^3\cdot 2e^{2x}=(2x^3+3x^2)e^{2x}$.`,
        D`**1c** Kjerneregelen med $u=3x^2+2$: $h'(x)=\frac{1}{u}\cdot 6x=\frac{6x}{3x^2+2}$.`,
        D`**2a** $\lg(50\cdot 20)=\lg(1000)=3$. **2b** $8^{\frac{2}{3}}=2^2=4$, så $\frac{4\cdot\frac{1}{2}}{2}=1$. **2c** $3-2\cdot\frac{1}{2}=2$.`] },
      { eks: "Likninger", navn: "Oppgave 3", los: [
        D`**a** $3^x=81=3^4$, så $x=4$.`,
        D`**b** $\lg(x(x-9))=1$ gir $x^2-9x-10=0$, og $x=10$ eller $x=-1$. Logaritmene krever $x>9$, så $x=10$. Kontroll: $\lg(10)+\lg(1)=1+0=1$.`,
        D`**c** Sett $u=3^x$. Da er $9^x=u^2$: $u^2-12u+27=0$ gir $u=3$ eller $u=9$. $3^x=3$ gir $x=1$, og $3^x=9$ gir $x=2$.`] },
      { eks: "Grenser og kontinuitet", navn: "Oppgave 4 og 5", los: [
        D`**4a** Innsetting gir $\frac{0}{0}$. $\frac{(x+2)(x-3)}{(x+3)(x-3)}=\frac{x+2}{x+3}\to\frac{5}{6}$ når $x\to 3$.`,
        D`**4b** $\frac{80x+20\,000}{x}=80+\frac{20\,000}{x}\to 80$. Når produksjonen blir svært stor, er kostnaden per enhet nesten bare de variable 80 kr. De faste kostnadene er fordelt på så mange at de knapt merkes.`,
        D`**5a** Fra venstre: $2^2+1=5$. Fra høyre, og i punktet: $2a-1$. Likhet gir $a=3$.`,
        D`**5b** For $x<2$ er $f'(x)=2x$, som går mot 4. For $x>2$ er $f'(x)=3$. Stigningene er ulike, så grafen har en knekk, og $f$ er ikke deriverbar i 2.`] },
      { eks: D`$f(x)=x^3-9x^2+15x+25$`, navn: "Oppgave 6", los: [
        D`**a** $(x+1)(x-5)^2=(x+1)(x^2-10x+25)$ $=x^3-10x^2+25x+x^2-10x+25$ $=x^3-9x^2+15x+25$. Nullpunktene er $-1$ og 5.`,
        { t: D`**b** $f'(x)=3x^2-18x+15=3(x-1)(x-5)$.`, f: fortegn([1, 5], [["3", [1, 1, 1], ["", ""]], ["x − 1", [-1, 1, 1], ["0", ""]], ["x − 5", [-1, -1, 1], ["", "0"]], ["f'(x)", [1, -1, 1], ["0", "0"]]], { b: 420 }) },
        D`Toppunkt $(1, f(1))=(1, 32)$ og bunnpunkt $(5, f(5))=(5, 0)$.`,
        D`**c** $f''(x)=6x-18$ skifter fortegn i $x=3$, og $f(3)=4\cdot 4=16$. Vendepunktet er $(3, 16)$. $f'(3)=27-54+15=-12$. Tangenten: $y=16-12(x-3)=-12x+52$.`,
        D`**d** Største verdi kan ligge i et toppunkt eller i et endepunkt. $f(-1)=0$, $f(1)=32$ og $f(8)=9\cdot 9=81$. Den største verdien er 81.`] },
      { f: graf({ x: [-2, 9.4], y: [-16, 92], steg: 1, stegY: 40, b: 420, h: 280, f: [{ f: x => (x + 1) * (x - 5) ** 2, fra: -1, til: 8, farge: "bla", navn: "f", navnX: 7.4, ved: 1, dx: -14 }, { f: x => -12 * x + 52, fra: .6, til: 5.2, farge: "rod", stiplet: true }], punkt: [{ x: 1, y: 32, farge: "gronn" }, { x: 5, y: 0, farge: "gronn" }, { x: 3, y: 16, farge: "rod" }, { x: 8, y: 81, farge: "oransje" }] }), t: "Skissen i oppgave 6: topp, bunn (grønne), vendepunkt med tangent (rød) og høyeste verdi i endepunktet (oransje)" },
      { eks: "Definisjonen og økonomien", navn: "Oppgave 7 og 8", los: [
        D`**7** $f(x+h)-f(x)=2(x+h)^2+(x+h)-2x^2-x$ $=4xh+2h^2+h$. Delt på $h$ blir det $4x+2h+1$, som går mot $4x+1$ når $h\to 0$.`,
        D`**8a** $O=p\cdot x-K=p(90-p)-30(90-p)-500$ $=90p-p^2-2700+30p-500=-p^2+120p-3200$.`,
        D`**8b** $O'(p)=-2p+120=0$ gir $p=60$, og $O''(p)=-2<0$, så det er et toppunkt. $O(60)=-3600+7200-3200=400$ kr.`,
        D`**8c** $x=90-p$ gir $p=90-x$. Da er $I(x)=90x-x^2$ og $I'(x)=90-2x$. Med $p=60$ er $x=30$ og $I'(30)=30$. Grensekostnaden er $K'(x)=30$ for alle $x$. De er like.`] },
      { eks: "Telling og sannsynlighet", navn: "Oppgave 9 til 12", los: [
        D`**9a** $\binom{9}{3}=\frac{9\cdot 8\cdot 7}{6}=84$. **9b** $\frac{\binom{5}{2}\binom{4}{1}}{84}=\frac{40}{84}=\frac{10}{21}$. **9c** $9\cdot 8\cdot 7=504$.`,
        D`**10a** $0,4\cdot 0,5+0,6\cdot 0,25=0,20+0,15=0,35$.`,
        D`**10b** $\frac{0,20}{0,35}=\frac{4}{7}$. **10c** $P(\text{medlem})=0,4\neq\frac{4}{7}$, så hendelsene er avhengige.`,
        D`**11a** $0\cdot 0,6+10\cdot 0,3+50\cdot 0,1=8$. Netto: $8-10=-2$ kr. **11b** $3+0,1v=10$ gir $v=70$ kr.`,
        D`**12a** Fem terninger kastes (eller én fem ganger), og det telles hvor ofte det blir nøyaktig to seksere. **12b** $\binom{5}{2}\cdot\left(\frac{1}{6}\right)^2\cdot\left(\frac{5}{6}\right)^3$, omtrent 0,16.`] },
      { eks: "Tre påstander", navn: "Oppgave 13", los: [
        D`**a** Galt. Uavhengighet krever $P(A\cap B)=P(A)\cdot P(B)$. Høyre side er positiv, mens venstre side er 0. To hendelser som aldri skjer samtidig, er tvert imot sterkt avhengige: Skjer den ene, vet du at den andre ikke gjør det.`,
        D`**b** Galt. $f(x)=1-e^{-x}$ vokser for alle $x$, fordi $f'(x)=e^{-x}>0$. Men $f'$ avtar. Grafen stiger hele tiden, men stadig langsommere.`,
        D`**c** Riktig. $\frac{n(n-1)}{2}+\frac{(n+1)n}{2}=\frac{n(n-1+n+1)}{2}=\frac{2n^2}{2}=n^2$.`] },
      D`### Hva betyr poengene?
      Settet er ikke prøvd ut på mange elever, så ingen kan si hvilken karakter en poengsum svarer til. Bruk det heller slik: Lag tre bunker av oppgavene. Den første er de du fikk til uten å nøle. Den andre er de du nesten fikk til. Den tredje er de du ikke forsto. Den *midterste* er den du bør bruke tid på, for der er det kortest vei til noe nytt. Finn delkapitlet i boka, gjør de røde boksene med vanlige feil en gang til, og løs to oppgaver av samme type før du går videre.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`En elev løste oppgaven «Løs $\lg(x)+\lg(x-9)=1$» slik: «$x+x-9=10$, $x=9,5$». Hvilken regel er brukt feil?`, svar: D`Summen av logaritmer er logaritmen til *produktet*: $\lg(x(x-9))$, ikke $\lg(x+x-9)$. Prøven avslører feilen: $\lg(9,5)+\lg(0,5)=\lg(4,75)\neq 1$.` },
      { grad: 3, sp: UTEN + D`En elev fant at $f(x)=x^3-9x^2+15x+25$ har størst verdi 32 når $0\leq x\leq 8$. Hva ble glemt? For hvilke $b>0$ er 32 den største verdien når $0\leq x\leq b$?`, svar: D`Endepunktet: $f(8)=81$. $f(x)=32$ gir $x^3-9x^2+15x-7=(x-1)^2(x-7)=0$, så $f(7)=32$. Den største verdien er 32 når $1\leq b\leq 7$.` }
    ] },
/* ---------------------------------------------------------------- 14F */
  { navn: "Løsninger til del 2", km: "KM3122 KM3133 KM3136 KM3139 KM3140", inn: [
      D`I del 2 er det sjelden regningen som er vanskelig. Det er å sette opp uttrykket og å si noe fornuftig om svaret. Se derfor særlig på den første og den siste setningen i hver løsning.`,
      { tab: [["Oppgave", "Svar"], ["1", D`$A(t)=1200\cdot 1,08^t$; omtrent 126 per år; etter 15,6 år`], ["2", "6,0 % og 4,0 %; opp 1,9 %; 3,2 %; omtrent 22 år"], ["3", "0,262; se løsningen; 0,673"], ["4", "49 deltakere, 305 kr, 8 005 kr; 44 deltakere"], ["5", "0,33; 44 prosent"]], t: "Fasit til del 2" },
      { eks: "Abonnentene", navn: "Oppgave 1", los: [
        D`**a** Kvotientene er $\frac{1296}{1200}=1,080$, $\frac{1400}{1296}\approx 1,080$, $\frac{1512}{1400}=1,080$ og $\frac{1633}{1512}\approx 1,080$. De er like, så veksten er eksponentiell med 8 prosent i året: $A(t)=1200\cdot 1,08^t$.`,
        D`**b** $A'(t)=1200\cdot\ln(1,08)\cdot 1,08^t$, og $A'(4)\approx 1200\cdot 0,0770\cdot 1,3605\approx 125,6$. Fire år etter starten øker antallet med omtrent 126 abonnenter per år. Det passer med tabellen, der økningen det siste året var 121.`,
        D`**c** $1,08^t=\frac{4000}{1200}$ gir $t=\frac{\ln(10/3)}{\ln(1,08)}\approx 15,6$ år. Da skulle hver eneste husstand abonnert, og året etter flere enn alle. Veksten må flate ut lenge før. Modellen bygger på fire år og bør bare brukes noen få år framover.`] },
      { eks: "Lønn og priser", navn: "Oppgave 2", los: [
        D`**a** $\frac{551\,200}{520\,000}=1,06$ og $\frac{133,1}{128,0}\approx 1,0398$. Lønnen steg 6,0 prosent, prisene 4,0 prosent.`,
        D`**b** $\frac{1,06}{1,0398}\approx 1,0194$. Reallønnen steg med 1,9 prosent. (Trekker du fra i stedet, får du 2,0. Det er en god tilnærming når prosentene er små, men ikke helt riktig.)`,
        D`**c** $100\cdot a^9=133,1$ gir $a=1,331^{\frac{1}{9}}\approx 1,0323$. Prisene steg i snitt 3,2 prosent per år.`,
        D`**d** $1,0323^t=2$ gir $t=\frac{\ln(2)}{\ln(1,0323)}\approx 21,8$, altså omtrent 22 år.`] },
      { eks: "Spisestedet", navn: "Oppgave 3", los: [
        D`**a** La $X$ være antall som møter. $X$ er omtrent binomisk med $n=32$ og $p=0,92$. $P(X>30)=P(X=31)+P(X=32)=32\cdot 0,92^{31}\cdot 0,08+0,92^{32}\approx 0,193+0,069=0,262$.`,
        D`**b** Gjestene er neppe uavhengige. De kommer i følge, og blir én syk, avlyser gjerne hele bordet. Da blir det oftere enten fullt eller mange tomme. Et følge på fire som alle møter, trekker i samme retning. Sannsynligheten for at *alle* 32 møter, er trolig større enn 0,069.`,
        D`**c** Uten tilbakelegging, så antallet er hypergeometrisk. $P(\text{ingen})=\frac{\binom{27}{6}}{\binom{32}{6}}=\frac{27\cdot 26\cdot 25\cdot 24\cdot 23\cdot 22}{32\cdot 31\cdot 30\cdot 29\cdot 28\cdot 27}\approx 0,327$. Minst én: $1-0,327=0,673$.`] },
      { eks: "Bussturen", navn: "Oppgave 4", los: [
        D`**a** Det er $30+x$ deltakere, og hver betaler $400-5x$ kr. $O(x)=(30+x)(400-5x)-60(30+x)-4000=(30+x)(340-5x)-4000$. Ganget ut: $10\,200-150x+340x-5x^2-4000=-5x^2+190x+6200$.`,
        D`**b** $O'(x)=-10x+190=0$ gir $x=19$, og $O''(x)=-10<0$. 49 deltakere er innenfor bussens 50 plasser. Prisen blir $400-95=305$ kr og overskuddet $O(19)=8\,005$ kr.`,
        D`**c** Nå er $0\leq x\leq 14$. Der er $O'(x)=190-10x\geq 50>0$, så $O$ vokser hele veien. Da er endepunktet best: 44 deltakere. Overskuddet blir $O(14)=7\,880$ kr, bare 125 kr mindre.`] },
      { f: graf({ x: [0, 34], y: [0, 9500], steg: 5, stegY: 2000, b: 420, h: 250, xnavn: "x", ynavn: "kr", f: [{ f: x => -5 * x * x + 190 * x + 6200, fra: 0, til: 32, farge: "bla", navn: "O", navnX: 30, ved: 1 }], punkt: [{ x: 19, y: 8005, farge: "gronn", navn: "19", dy: -10 }, { x: 14, y: 7880, farge: "oransje", navn: "14", dx: -8, dy: -10 }], linje: [{ x1: 20, y1: 0, x2: 20, y2: 8000, farge: "graa", stiplet: true }] }), t: "Overskuddet når $x$ er antall deltakere ut over 30. Den stiplede linja er der den første bussen er full. Med den minste må de stoppe ved den oransje prikken." },
      { eks: "Rektorens påstand", navn: "Oppgave 5", los: [
        D`**a** Tenk på 1000 oppgaver. 20 inneholder fusk, og 19 av dem blir funnet. 980 er ærlige, og $0,04\cdot 980\approx 39$ av dem gir utslag. Av 58 utslag er bare 19 riktige: $\frac{19}{19+39,2}\approx 0,33$.`,
        D`Rektoren har byttet om $P(\text{utslag}\mid\text{fusk})=0,95$ og $P(\text{fusk}\mid\text{utslag})=0,33$. To av tre som blir mistenkt, er uskyldige. Et utslag kan være en grunn til å se nærmere på en oppgave, men ikke til å konkludere.`,
        D`**b** La andelen være $p$. $\frac{0,95p}{0,95p+0,04(1-p)}=0,95$ gir $p=0,95p+0,04(1-p)$ når vi deler på 0,95. Da er $0,05p=0,04-0,04p$, $0,09p=0,04$ og $p=\frac{4}{9}\approx 0,44$. Nesten halvparten av oppgavene måtte ha inneholdt fusk.`] },
      D`### Hva kan du lære av andres løsninger?
      Sammenlign gjerne med en i klassen. Løste dere en oppgave på to ulike måter, har dere fått en gratis kontroll. Oppgave 4c kan løses med derivasjon, med en verditabell eller ved å se at toppen på parabelen ligger til høyre for det som er lov. Alle tre er gode, men de tar ulik tid, og bare den første og den siste gir en *begrunnelse* som ville holdt med tusen plasser.

      Legg også merke til hvor ofte et godt svar slutter med et forbehold. Det er ikke å være usikker på seg selv. Det er å være presis om hva regningen faktisk viser: *Hvis* veksten fortsetter, *hvis* gjestene er uavhengige, *hvis* det bare er to prosent som fusker. Det finnes et fag på universitetet som nesten bare handler om å si slike setninger riktig. Det heter statistikk, og du får mer av det i S2.`
    ], oppg: [
      { grad: 3, sp: MED + "Bussturen igjen: Prisen for bussen stiger fra 4 000 til 5 000 kr. Hvordan endrer det hvor mange deltakere som er best, og hvordan endrer det overskuddet? Forklar uten å regne alt på nytt.", svar: "Antallet er det samme, 49, for en fast kostnad forsvinner når vi deriverer. Overskuddet blir 1 000 kr lavere." },
      { grad: 4, sp: MED + "Fuskeprogrammet slår ut på en oppgave. Læreren ber eleven forklare den muntlig. Anta at 90 prosent av dem som har fusket, ikke klarer det, mens 15 prosent av de andre heller ikke gjør det. Hvor sannsynlig er fusk hvis eleven ikke klarer det? Start med at 33 prosent av utslagene er fusk.", svar: D`$\frac{0,33\cdot 0,90}{0,33\cdot 0,90+0,67\cdot 0,15}=\frac{0,297}{0,3975}\approx 0,75$. To uavhengige tegn sier mye mer enn ett, men én av fire er fortsatt uskyldig.` }
    ] },
/* ---------------------------------------------------------------- 14G */
  { navn: "Det siste valget", km: "KM3133 KM3135", inn: [
      D`Søndag 30. august 2026 stenger Siste brikke klokka åtte. Ylva setter seg ved bordet nærmest disken med kassaboka. Kasim tørker av de andre bordene en gang til, selv om de er rene.

      Hun legger sammen to ganger. Så snur hun boka, så han kan se selv.

      Det står 96 550 kr på kontoen.`,
      { f: konto({ til: 52, strl: 3.4, linje: [{ x1: 0, y1: 100, x2: 52, y2: 100, farge: "rod", stiplet: true }] }, M => tx(M.X(26), M.Y(100) - 24, "avtalen: 100 000 kr", { s: 14.5, f: "rod" }) + `<circle cx="${n1(M.X(52))}" cy="${n1(M.Y(96.55))}" r="6" fill="${FARGE.rod}" stroke="var(--kort)" stroke-width="1"/>`), t: "Ett år, 52 uker, 17 640 spilletimer. Kontoen var over streken fra midten av mai til midten av juli." },
      D`Det mangler 3 450 kr. Ingen av dem sier noe. Kasim blar bakover. På hver tirsdag siden februar, utenom skoleferien i sommer, står det «400 kr» på en egen linje. 21 tirsdager. $21\cdot 400=8\,400$. Uten dem hadde det stått 104 950 kr der.

      Han har regnet det ut på fem sekunder. Hun så det komme for flere uker siden, og hadde ikke tenkt å nevne det.

      Avtalen henger bak disken. «Under 100 000 kr» er sant. Da følger resten. Det er ingen omvendt påstand å gjemme seg bak denne gangen.

      ### To ark på bordet
      Kasim har laget to ark. På det første står det hva som skjer hvis de legger ned. En kafé i nabobyen har tilbudt 120 000 kr for alt av spill og utstyr. Lånet har vokst med 0,5 prosent i måneden i femten måneder.`,
      { eks: "Hva sitter de igjen med hvis de legger ned?", navn: "Det første arket", los: [
        D`Gjelda: $200\,000\cdot 1,005^{15}\approx 215\,537$ kr.`,
        D`$96\,550+120\,000-215\,537=1\,013$ kr.`,
        D`Ingen gjeld og omtrent tusen kroner, 506,50 til hver. Men de 300 000 kr de la inn selv, er borte.`] },
      D`På det andre arket står det hva som kan skje hvis de fortsetter i ett år til: gode, vanlige og dårlige kvartaler, som i kapittel 13. I juli brukte han 100 000 kr som startbeløp. Nå må han regne om.`,
      { eks: "Hvert kvartal endrer kontoen seg med +43 000 kr (0,4), +8 000 kr (0,3) eller −57 000 kr (0,3). De starter med 96 550 kr. Finn den eksakte sannsynligheten for at kontoen går tom innen fire kvartaler.", navn: "Det andre arket", los: [
        D`Vi skriver $g$, $v$ og $d$ for gode, vanlige og dårlige kvartaler, og leter etter alle rekkefølgene som ender under null. To dårlige på rad i starten er nok: $96\,550-114\,000<0$. Sannsynlighet $0,3^2=0,09$.`,
        D`Ett vanlig kvartal hjelper ikke: $vdd$ og $dvd$ gir $-9\,450$. Hver har sannsynligheten $0,3^3=0,027$, til sammen $0,054$.`,
        D`Ikke to heller: $vvdd$, $vdvd$ og $dvvd$ gir $-1\,450$. Til sammen $3\cdot 0,3^4=0,0243$.`,
        D`Ett godt kvartal tåler to dårlige, men ikke tre: $gddd$ og $dgdd$ gir $2\cdot 0,4\cdot 0,3^3=0,0216$.`,
        D`Summen er $0,09+0,054+0,0243+0,0216=0,1899$. Med 100 000 kr hadde de tre rekkefølgene i steg 3 gått bra så vidt, og risikoen ville vært 0,1656. De 3 450 kronene er altså ikke bare et tall på en kvittering.`] },
      D`I snitt vokser kontoen med 2 500 kr i kvartalet, samtidig som gjelda synker fra 215 537 til 179 488 kr på et år. Forventningsverdien sier at de bør fortsette. Risikoen er 19 prosent, omtrent som å få en sekser på terningen, og går det galt, sitter de igjen med gjeld og ingen kafé.

      ### Hva er best?
      Det kommer an på hva «best» betyr.`,
      { tab: [["Hvis det viktigste er …", "bør de …"], ["høyest forventet beløp", "fortsette"], ["å være helt sikre på å slippe gjeld", "legge ned"], ["å holde det de har avtalt", "legge ned"], ["at stedet finnes neste år også", "fortsette, for da er det i hvert fall mulig"]], t: "Fire mål, to svar" },
      D`«Vi legger ned», sier Kasim.

      Ylva ser på ham. Det var han som ville la være å skrive noen avtale. Det var hun som fant fram kvitteringen.

      «Jeg har drevet kafeen i ti tusen år», sier han. «Nitten av hundre ganger er pengene borte innen et år, og da skylder vi fortsatt på lånet. Nå kan vi gå herfra med tusen kroner og ingen gjeld. Du ba om å få vite det verste først. Dette er det.»

      «Regelen er feil», sier Ylva.

      «Det var *din* regel.»

      «Ja. Og hvis vi hadde kastet ut tirsdagsgjengen, ville den sagt at vi skulle fortsette. Samme kafé, samme kaffe, færre folk. Jeg vil ikke styre etter en regel som sier det.»

      Kasim er stille en stund. «Alle som bryter en avtale, har en god grunn», sier han.

      Det har han rett i. Det går godt an å mene at han hadde rett i resten også. De ble sittende til over midnatt.`,
      { snakk: "Hva ville du valgt? Hvilken rad i tabellen er viktigst for deg? Hvilket nytt tall kunne fått deg til å ombestemme deg?" },
      D`### Det de bestemte
      De fortsatte. Under avtalen skrev de en ny, og denne gangen var det Kasim som ville ha en grense: Etter hvert kvartal må kontoen tåle ett dårlig kvartal til, altså minst 57 000 kr. Følger de den slavisk, kan kontoen aldri gå tom. Prisen er at de da må stoppe i løpet av året med sannsynligheten 0,49. En regel som skal beskytte mot det verste, stopper også mange år som ville gått bra.

      Derfor skrev de den annerledes. *Kommer kontoen under 57 000 kr, setter vi oss ned samme kveld.* Den nye regelen bestemmer ingenting. Den sier når de må bestemme seg. Begge skrev under.

      ### Svaret på spørsmålet
      Hva er det beste valget når du bare får prøve én gang? Matematikken kan finne den beste prisen, det beste antallet bord og sannsynligheten for å gå tom. Den kan vise hva hvert valg koster, og hva du må tro på for å ta det. Men den finner alltid det beste *når du har bestemt hva best betyr*. Den avgjørelsen kommer først, og den er din.

      Husk også at forventningsverdien handler om det lange løp. Får du bare ett forsøk, må du i tillegg spørre hva som er det verste som kan skje, og om du kan leve med det. Og når du ser tilbake: Døm valget etter det du visste da, ikke etter hvordan terningen falt. Gode valg kan gå dårlig, og dårlige valg kan gå bra. Etter ett forsøk er det umulig å se forskjell.

      ### Under disken
      Kasim skulle slå av lyset da han så at det sto noe igjen på bordet ved vinduet. Det var lokket til en av de tomme skoeskene fra kjelleren. Noen hadde tegnet ruter på innsiden med blå penn. I rutene sto det brikker, og han kjente igjen flere av dem: et tårn uten hest, en gul bonde, en terning med avslitt ener, en liten plastku. Alt hadde ligget i esken under disken, blant det ingen fant hjemmet til.

      På en lapp sto det: *Ikke rydd bort. Vi er ikke ferdige. Hilsen tirsdagsgjengen.*

      «Hva slags spill er det?» sa Kasim.

      Ylva bøyde seg over brettet. Hun talte rutene, og så brikkene.

      «Det har ingen regler ennå», sa hun, og dro ut en stol.`
    ], oppg: [
      { grad: 2, sp: "Kjøperen setter ned tilbudet fra 120 000 til 110 000 kr. Hva ville Ylva og Kasim sittet igjen med hvis de la ned? Hvor lavt kan tilbudet være uten at de får gjeld?", svar: D`$96\,550+110\,000-215\,537=-8\,987$ kr, altså gjeld. Grensen er $215\,537-96\,550=118\,987$ kr.` },
      { grad: 3, sp: "Hva ville sannsynligheten for å gå tom innen fire kvartaler vært hvis de startet med 110 000 kr? (Kvartalene gir +43 000 kr, +8 000 kr eller −57 000 kr med sannsynlighetene 0,4, 0,3 og 0,3.)", svar: D`Regn i tusen. $dd$: $110-114<0$, sannsynlighet 0,09. $vdd$ og $dvd$ gir 4 og går bra så vidt, men kommer det en dårlig til ($vddd$ og $dvdd$), er kontoen tom: $2\cdot 0,3^4=0,0162$. $gddd$ og $dgdd$: $153-171<0$, $2\cdot 0,4\cdot 0,3^3=0,0216$. I alt $0,1278$.` },
      { grad: 4, sp: "Den nye grensen er 57 000 kr. Vis at kontoen aldri kan gå tom i løpet av ett kvartal hvis den er over grensen. Hva er sannsynligheten for at de er under grensen allerede etter det første kvartalet, når de starter med 96 550 kr?", svar: D`Det verste som kan skje på ett kvartal, er $-57\,000$, så $57\,000-57\,000=0$. Etter et dårlig kvartal står det 39 550 kr. Sannsynligheten er 0,3.` },
      { grad: 5, sp: "Skriv en halv side om et valg du selv kan komme til å ta bare én gang. Hva er alternativene? Hva kan regnes ut? Hva må du gjette på? Hva betyr «best» for deg i akkurat dette valget?", svar: "Svarene er ulike. Se etter at du skiller mellom det som kan regnes ut, det du antar, og det som er et spørsmål om hva som er viktig for deg." }
    ] }
  ],
  sam: [
    "Et godt svar viser metoden, begrunner, tolker tallet i situasjonen og sier hva det forutsetter.",
    "Fra våren 2027: ingen datamaskin på eksamen. Del 1 med skrivesaker og linjal, del 2 med notater og enkel kalkulator. Sjekk udir.no for ditt år.",
    "En modell uten maskin: Se på differanser og kvotienter, og bruk to punkter.",
    "Kontroller med innsetting, med et lite tilfelle eller med verdier like ved.",
    "Matematikken finner det beste når du har bestemt hva «best» betyr."
  ],
  samf: F.svg(460, 176, [["Hva er best?", "Det må du bestemme.", "oransje", 6], ["Hva følger?", "Det kan du regne ut.", "bla", 160], ["Hva velger du?", "Det må du stå for.", "gronn", 314]].map(([a, b, f, xx], i) => `<rect x="${xx}" y="14" width="140" height="96" rx="6" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(xx + 70, 54, a, { s: 16 }) + F.tx(xx + 70, 82, b, { s: 13, v: 600 }) + (i < 2 ? F.linje(xx + 140, 62, xx + 153, 62, { b: 2.4, pil: true }) : "")).join("") + `<path d="M384 112 V146 H76 V116" fill="none" stroke="${FARGE.graa}" stroke-width="2" stroke-dasharray="6 5"/>` + F.tx(230, 166, "Nye opplysninger? Begynn på nytt.", { s: 14.5, v: 600 }), { alt: "Tre spørsmål i et valg", maks: 530 })
}
])];
}
