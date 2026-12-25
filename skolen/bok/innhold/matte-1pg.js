/* Matematikk 1P, kapittel 7: Funksjoner og modeller. Regresjonene er regnet ut slik GeoGebra gjør det. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Funksjoner og modeller", laer: [
    "Lese og bruke funksjoner, definisjonsmengde og verdimengde",
    "Finne funksjonsuttrykket til en rett linje",
    "Sammenlikne avtaler med funksjoner",
    "Tolke toppunkter, nullpunkter og stigning",
    "Lage lineære, eksponentielle og potensmodeller",
    "Finne modeller fra målinger med regresjon",
    "Si hvor langt en modell gjelder"],
  inn: [D`På side 37 i rapporten var det en graf. En rett linje gikk nedover fra venstre mot høyre, og nederst til høyre sto det: *Lomvær 2040: 224 innbyggere.* «Behovet vil altså falle», sto det under.

    «Det er jo ferdig avgjort», sa Brage. «De har regnet oss bort.»

    Samira kikket på linja. Den begynte i 2005. Selv kom hun til øya i 2023, og siden hadde det bare kommet flere. «Hva skjer hvis vi begynner et annet sted?» sa hun.`,
    D`En modell er en forenklet beskrivelse av virkeligheten. Den kan vise deg noe du ellers ikke hadde sett, og den kan lure deg med stor nøyaktighet. I dette kapittelet lærer du å lage modeller med funksjoner, regne med dem og si høyt når de slutter å gjelde.`],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Hva en funksjon er", ferd: ["m11-funksjonsbegrep"], antall: 1, inn: [
      D`Ferja legger ut fra Lomvær og holder jevn fart, 0,3 km i minuttet. Etter $x$ minutter er det igjen

      $$s(x)=5,4-0,3x$$

      kilometer til Ytterneset. Dette er en **funksjon**: en regel som gir nøyaktig ett svar for hver verdi du setter inn. $s$ er navnet på funksjonen, $x$ er det du setter inn, og $s(x)$ er det du får ut. $s(10)$ leses «s av 10».

      Skrivemåten kan se fremmed ut, men den sparer mye plass. «Hvor langt er det igjen etter ti minutter?» blir til $s(10)$. «Når er det halvannen kilometer igjen?» blir til likningen $s(x)=1,5$. Mange av de oppgavene som virker vanskelige, handler bare om å oversette mellom disse to språkene.`,
      { eks: D`Finn $s(10)$ og løs $s(x)=1,5$. Hva betyr svarene?`, los: [
        D`Sett inn 10 for $x$: $s(10)=5,4-0,3\cdot 10=2,4$. Etter 10 minutter er det 2,4 km igjen.`,
        D`$5,4-0,3x=1,5$ gir $0,3x=3,9$ og $x=13$. Det er 1,5 km igjen etter 13 minutter.`,
        D`I det første spørsmålet kjenner du *tida*. I det andre kjenner du *avstanden*.`] },
      { f: graf({ x: [0, 20], y: [0, 6], b: 440, h: 250, steg: 2, stegY: 1, xnavn: "minutter", ynavn: "km igjen", f: [{ f: x => 5.4 - .3 * x, fra: 0, til: 18, navn: "s", navnX: 5, ved: 1 }], punkt: punkter([[10, 2.4], [13, 1.5]]), linje: [{ x1: 10, y1: 0, x2: 10, y2: 2.4, farge: "oransje" }, { x1: 0, y1: 2.4, x2: 10, y2: 2.4, farge: "oransje" }] }), t: D`Å finne $s(10)$: Begynn på 10 på $x$-aksen, gå opp til grafen og bort til $y$-aksen.` },
      D`En graf er alle punktene $(x, s(x))$ på én gang. Du leser den fra $x$-aksen når du kjenner det du setter inn, og fra $y$-aksen når du kjenner svaret. Går du fra $y$-aksen, kan du treffe grafen flere steder, og da er det flere løsninger.

      ### Hvilke tall er lov?
      Kan du sette inn 40 minutter? Da får du $-6,6$ km. Ferja er framme etter 18 minutter, så regelen gjelder bare for $x$ fra 0 til 18. De verdiene kaller vi **definisjonsmengden**, $D_s=[0, 18]$. Verdiene som kommer ut, er **verdimengden**, $V_s=[0,\ 5,4]$.`,
      { regel: D`**Definisjonsmengden** er alle $x$ som er lov. **Verdimengden** er alle verdiene funksjonen da får.

        $[0, 18]$ betyr fra og med 0 til og med 18. $\langle 0, 18\rangle$ betyr at endene *ikke* er med. En pil, $[0, \rightarrow\rangle$, betyr at det ikke er noen øvre grense.`, navn: "Hva som går inn og ut" },
      D`Definisjonsmengden kommer av to ting. Enten er det virkeligheten som setter grensa, som når ferja er framme. Eller så er det regnereglene: Du kan ikke dele på null, og du kan ikke ta kvadratroten av et negativt tall. I $f(x)=\frac{12}{x-2}$ kan $x$ være alt unntatt 2.

      I praktiske oppgaver er det nesten alltid virkeligheten som bestemmer. Da må du tenke selv, for ingen datamaskin sier fra om at ferja har stoppet. Antall billetter kan ikke være negativt eller halvt, en tank kan ikke bli mer enn full, og en dag har 24 timer.`,
      { eks: D`$f(x)=x^2-3x$. Finn $f(4)$, $f(-1)$ og $f(x+1)$.`, navn: "Å sette inn", los: [
        D`$f(4)=4^2-3\cdot 4=16-12=4$.`,
        D`$f(-1)=(-1)^2-3\cdot(-1)=1+3=4$. Sett negative tall i parentes.`,
        D`$f(x+1)=(x+1)^2-3(x+1)=x^2+2x+1-3x-3=x^2-x-2$. *Hele* $x+1$ skal inn overalt der det sto $x$.`] },
      { feil: D`$f(x+1)$ er det samme som $f(x)+1$.`, rett: D`$s(10+1)$ er avstanden ett minutt seinere: 2,1 km. $s(10)+1$ er avstanden etter ti minutter pluss én kilometer: 3,4 km. Det ene endrer det du setter inn, og det andre endrer det du får ut.` },
      { tenk: D`Er «antall søsken» en funksjon av «person»? Er «person» en funksjon av «antall søsken»?`, svar: D`Den første er det, for hver person har ett bestemt antall søsken. Den andre er det ikke, for det er mange personer som har to søsken. En funksjon må gi nøyaktig ett svar.` }
    ], oppg: [
      O(1, D`$g(x)=7x-4$. Finn $g(3)$, og løs $g(x)=31$.`, D`$g(3)=17$. $7x=35$ gir $x=5$.`),
      O(2, D`Temperaturen i et fryserom etter $x$ timer uten strøm er $T(x)=-20+1,5x$ grader. Hva betyr $T(4)=-14$? Når er det 0 grader?`, D`Etter fire timer er det $-14$ grader. $1,5x=20$ gir $x\approx 13,3$ timer.`),
      O(3, D`Et stearinlys på 18 cm blir 1,2 cm kortere hver time. Skriv en funksjon for høyden, og finn definisjonsmengden og verdimengden.`, D`$h(x)=18-1,2x$. Lyset er brent opp når $x=\frac{18}{1,2}=15$. $D_h=[0, 15]$ og $V_h=[0, 18]$.`),
      O(4, D`$f(x)=x^2+2x$. Finn $f(-3)$ og $f(x-1)$. Skriv så enkelt som mulig.`, D`$f(-3)=9-6=3$. $f(x-1)=x^2-2x+1+2x-2=x^2-1$.`),
      O(5, D`En funksjon har definisjonsmengden $[0, 6]$ og verdimengden $[-2, 5]$, og $f(0)=5$. Tegn to helt ulike grafer som passer.`, D`Her finnes mange svar. Begge grafene må begynne i $(0, 5)$, slutte ved $x=6$, nå ned til $-2$ minst ett sted og aldri gå over 5 eller under $-2$.`)
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Rette linjer", ferd: ["m11-lineaer"], antall: 1, inn: [
      D`Når noe endrer seg like mye hver gang $x$ øker med 1, blir grafen en rett linje. Da er funksjonen **lineær**. Fart som holdes jevnt, timelønn, leie med fast startpris og en tank som fylles, er alle eksempler. Det finnes to tall som bestemmer hele linja: hvor den begynner, og hvor bratt den er.`,
      { regel: D`$$f(x)=ax+b$$

        $a$ er **stigningstallet**: så mye øker $f$ når $x$ øker med 1.

        $b$ er **konstantleddet**: verdien når $x=0$, der linja skjærer $y$-aksen.`, navn: "Lineær funksjon" },
      { f: graf({ x: [0, 8], y: [0, 12], b: 400, h: 260, steg: 1, stegY: 2, f: [{ f: x => 1.5 * x + 2, navn: "y = 1,5x + 2", navnX: 3.2, ved: 1 }], linje: [{ x1: 4, y1: 8, x2: 6, y2: 8, farge: "rod" }, { x1: 6, y1: 8, x2: 6, y2: 11, farge: "gronn" }] }, M => F.tx(M.X(5), M.Y(8) + 19, "2 bort", { s: 15.5, f: "rod" }) + F.tx(M.X(6) + 8, M.Y(9.5) + 5, "3 opp", { s: 15.5, f: "gronn", a: "start" })), t: D`$a=\frac{3}{2}=1,5$. Linja begynner i 2 på $y$-aksen.` },
      D`Er $a$ positiv, stiger linja. Er $a$ negativ, synker den. To linjer med samme stigningstall er **parallelle**, for de stiger like fort og kan aldri ta igjen hverandre. Er stigningstallet null, er linja vannrett. Da endrer ikke $y$ seg i det hele tatt, slik det er med et abonnement der prisen er den samme uansett hvor mye du bruker det.

      ### Fra to punkter til en formel
      Kjenner du to punkter på linja, vet du alt om den, for det går bare én rett linje gjennom to punkter. Mellom to punkter er stigningstallet hvor mye $y$ har endret seg, delt på hvor mye $x$ har endret seg. Den greske bokstaven $\Delta$ (delta) betyr «endringen i».

      $$a=\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}$$`,
      { eks: D`1. januar 2022 bodde det 309 mennesker på Lomvær, og 1. januar 2026 bodde det 321. Lag en lineær funksjon for folketallet $x$ år etter 2022.`, los: [
        D`Punktene er $(0, 309)$ og $(4, 321)$.`,
        D`$a=\frac{321-309}{4-0}=\frac{12}{4}=3$. Det er tre flere hvert år.`,
        D`$b=309$, for det er verdien når $x=0$. Altså $N(x)=3x+309$.`] },
      { eks: D`En handverker tar 1 370 kr for 2 timer og 2 720 kr for 5 timer. Prisen er lineær. Finn formelen.`, navn: "Når ingen av punktene er på y-aksen", los: [
        D`$a=\frac{2\,720-1\,370}{5-2}=\frac{1\,350}{3}=450$ kr per time.`,
        D`Sett inn ett av punktene for å finne $b$: $1\,370=450\cdot 2+b$, så $b=470$.`,
        D`$p(x)=450x+470$. Prøv det andre punktet: $450\cdot 5+470=2\,720$. Det stemmer.`,
        D`470 kr er det du betaler for at handverkeren i det hele tatt kommer.`] },
      { feil: D`$a=\frac{5-2}{2\,720-1\,370}\approx 0,002$.`, rett: D`Brøken er opp ned. Stigningstallet er «$y$ per $x$», altså kroner per time. Kronene skal stå øverst. Sjekk alltid enheten, og spør om svaret er rimelig: Ingen handverker jobber for to tidels øre i timen.` },
      D`### Å tegne linja
      Du trenger bare to punkter for å tegne en rett linje, men ta gjerne med et tredje. Ligger det ikke på linja, har du regnet feil et sted. Velg $x$-verdier som ligger langt fra hverandre, for da blir linja mer nøyaktig enn om punktene ligger tett.

      Husk også at en linje i en modell sjelden kan fortsette i det uendelige. $N(x)=3x+309$ er laget av to tall med fire års mellomrom. Setter du inn $x=-50$, får du 159 innbyggere i 1972. Det forteller ingenting om hvor mange som bodde der da.`,
      { tenk: D`To punkter gir alltid en rett linje. Hvorfor er det likevel tvilsomt å lage en modell av bare to målinger?`, svar: D`Fordi linja alltid treffer begge punktene, uansett om sammenhengen er lineær eller ikke. Det er først når det tredje punktet også ligger på linja, at du har noe som tyder på at modellen er god.` }
    ], oppg: [
      O(1, D`Finn stigningstallet og konstantleddet til $y=-2x+9$. Stiger eller synker linja?`, D`$a=-2$ og $b=9$. Den synker med 2 for hver $x$.`),
      O(2, D`En rett linje går gjennom $(1, 7)$ og $(4, 16)$. Finn funksjonsuttrykket.`, D`$a=\frac{9}{3}=3$. $7=3\cdot 1+b$ gir $b=4$: $y=3x+4$.`),
      O(3, D`På boksen med lakk står det at 5 m² krever 0,9 liter, og 12 m² krever 1,95 liter. Lag en lineær funksjon. Hva kan konstantleddet bety?`, D`$a=\frac{1,05}{7}=0,15$ L per m². $b=0,9-0,75=0,15$ L. Det kan være det som blir igjen i pensel og boks.`),
      O(4, D`Finn likningen for linja som er parallell med $y=-0,5x+3$ og går gjennom $(6, 4)$. Tegn begge linjene.`, D`$a=-0,5$. $4=-0,5\cdot 6+b$ gir $b=7$: $y=-0,5x+7$. Linjene ligger 4 fra hverandre hele veien, målt loddrett.`),
      O(5, D`Ligger punktene $(2, 5)$, $(6, 13)$ og $(11, 24)$ på en rett linje? Vis det ved å regne.`, D`Fra det første til det andre er $a=\frac{8}{4}=2$. Fra det andre til det tredje er $a=\frac{11}{5}=2,2$. Nei, de ligger ikke på en rett linje.`)
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Hvilken avtale lønner seg?", ferd: ["m11p-avtaler"], antall: [1, 1, 1, 1, 1], inn: [
      D`Samira vil trene i klatrehallen ved skolen. Hun kan betale 140 kr hver gang, eller hun kan kjøpe medlemskap for 390 kr i måneden og betale 40 kr hver gang. Hva er best? Svaret er ikke en avtale. Svaret er «det kommer an på». Matematikken kan fortelle henne nøyaktig hva det kommer an på, og hvor grensa går. Resten må hun svare på selv: Hvor ofte kommer hun egentlig til å gå der?`,
      { eks: D`Lag en funksjon for hver avtale. Når lønner det seg med medlemskap?`, los: [
        D`La $x$ være antall besøk i måneden. $A(x)=140x$ og $B(x)=40x+390$.`,
        D`De koster det samme når $140x=40x+390$. Da er $100x=390$ og $x=3,9$.`,
        D`Du kan ikke klatre 3,9 ganger. For 3 besøk er A billigst (420 mot 510 kr), og for 4 er B billigst (560 mot 550 kr).`] },
      { f: graf({ x: [0, 9], y: [0, 1000], b: 450, h: 270, steg: 1, stegY: 200, xnavn: "besøk", ynavn: "kr", f: [{ f: x => 140 * x, til: 7, navn: "A: per gang", navnX: 5.2, ved: 1 }, { f: x => 40 * x + 390, navn: "B: medlemskap", navnX: 6.9, ved: -1 }], punkt: [{ x: 3.9, y: 546, farge: "rod" }] }), t: D`Den nederste grafen er den billigste. De bytter plass i $x=3,9$.` },
      { regel: D`1. Bestem hva $x$ er, og lag en funksjon for hver avtale.
        2. Finn ut hvor de koster det samme.
        3. Prøv et tall på hver side av krysningen.
        4. Svar med ord: «A lønner seg hvis …»`, navn: "Å sammenlikne avtaler" },
      D`Krysningen kan du også tenke deg til. Medlemskapet koster 390 kr, og hver gang sparer det 100 kr. Du må altså spare inn 390 kr, og det tar 3,9 besøk. Slik kan du regne i hodet når du står i en butikk: det faste beløpet delt på det du sparer hver gang.

      ### Når prisen har et knekkpunkt
      Mange avtaler har et tak, en grense eller en rabatt som begynner et sted. Da er grafen satt sammen av flere rette linjer. Strøm er et eksempel. Husholdninger i Norge kan i 2027 velge mellom to ordninger. Med **Norgespris** betaler de 45 øre per kWh for selve strømmen, uansett hva den koster i markedet. Uten Norgespris betaler de markedsprisen, men staten dekker 90 % av det som er over 79 øre (**strømstøtte**). Begge prisene er uten moms, og nettleia kommer i tillegg.`,
      { f: graf({ x: [0, 220], y: [0, 110], b: 460, h: 270, steg: 20, stegY: 20, visX: 40, xnavn: "markedspris (øre)", ynavn: "du betaler (øre)", f: [{ f: x => x <= 79 ? x : 79 + .1 * (x - 79), navn: "med strømstøtte", navnX: 150, ved: 1 }, { f: () => 45, navn: "Norgespris", navnX: 150, ved: -1 }], punkt: [{ x: 45, y: 45, farge: "rod" }, { x: 79, y: 79, farge: "bla" }] }), t: D`Satser for 2027, uten moms. Kilder: Store norske leksikon og Energidepartementet.` },
      { eks: D`Hva betaler en husholdning per kWh når markedsprisen er 30, 60 og 180 øre? Regn ut: a) med strømstøtte b) med Norgespris`, navn: "To ordninger for strøm", los: [
        D`a) 30 øre og 60 øre, for begge er under 79. For 180 øre: $79+0,1\cdot(180-79)=89,1$ øre.`,
        D`b) 45 øre i alle tilfellene.`,
        D`I timer med markedspris under 45 øre er strømstøtten best. I timer over er Norgespris best. Hva som lønner seg for hele året, kommer an på alle timene til sammen, og du må velge *før* du vet prisene.`] },
      { feil: D`Avtalen med lavest pris per gang er alltid best.`, rett: D`Ikke hvis den har et fast beløp som du aldri rekker å tjene inn. Begynn med å anslå hvor mye *du* faktisk kommer til å bruke. Selgeren begynner gjerne med å anslå det for deg.` },
      { tenk: D`Hvem tar risikoen når strømprisen blir veldig høy, med hver av de to ordningene?`, svar: D`Med Norgespris tar staten hele risikoen, både opp og ned, for husholdningen betaler det samme. Med strømstøtte tar husholdningen risikoen opp til 79 øre, og staten tar det meste av den over det.` }
    ], oppg: [
      O(1, D`Å leie sykkel koster 60 kr pluss 25 kr per time hos A, og 40 kr per time hos B. Hva koster to og seks timer hos hver av dem?`, D`To timer: A 110 kr, B 80 kr. Seks timer: A 210 kr, B 240 kr.`),
      O(2, D`Å leie en henger koster 150 kr pluss 60 kr timen hos ett firma, og 90 kr timen hos et annet. Når er de like dyre? Hvem er billigst for en hel dag på åtte timer?`, D`$150+60x=90x$ gir $30x=150$ og $x=5$ timer. For åtte timer: 630 mot 720 kr. Det første er billigst.`),
      O(3, D`En enkeltbillett koster 42 kr, og et månedskort 798 kr. Hvor mange turer må du ta i måneden for at kortet skal lønne seg?`, D`$\frac{798}{42}=19$. Ved 19 turer koster de det samme, så du må ta minst 20.`),
      O(4, D`En parkeringsplass tar 35 kr per påbegynt time, men høyst 210 kr per døgn. Tegn grafen for 0 til 10 timer. Når når du taket? Hva koster 3 timer og 10 minutter?`, D`Grafen er en trapp som stiger 35 kr for hver time til 210 kr. Du når taket når den sjette timen begynner, altså etter mer enn 5 timer. 3 t 10 min er fire påbegynte timer: 140 kr.`),
      O(5, D`Lag to avtaler som koster det samme for 12 besøk, der den ene er billigst for få besøk og den andre for mange. Vis at det stemmer.`, D`For eksempel $A(x)=50x$ og $B(x)=20x+360$. For 12 besøk koster begge 600 kr. For 10 besøk koster de 500 og 560 kr, og for 15 besøk 750 og 660 kr.`)
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Hva grafen forteller", ferd: ["m11p-grafer"], antall: [1, 1, 1, 1, 1], inn: [
      D`Brage vil finne ut hva vaflene bør koste. Er de for billige, tjener de lite på hver. Er de for dyre, kjøper ingen. Etter tre lørdager har han en modell: Koster en vaffel $x$ kroner, selger de $200-4x$ vafler. Hver vaffel koster 5 kr å lage, så de tjener $x-5$ kroner på hver. Overskuddet er

      $$O(x)=(x-5)(200-4x)=-4x^2+220x-1\,000$$`,
      { f: graf({ x: [0, 60], y: [-1000, 2500], b: 460, h: 300, steg: 10, stegY: 500, xnavn: "pris (kr)", ynavn: "overskudd (kr)", f: [{ f: x => -4 * x * x + 220 * x - 1000, fra: 0, til: 55, navn: "O", navnX: 15, ved: 1 }], punkt: [{ x: 5, y: 0, farge: "bla" }, { x: 50, y: 0, farge: "bla" }, { x: 27.5, y: 2025, farge: "rod" }] }, M => tx(M.X(27.5), M.Y(2025) - 14, "(27,5, 2025)", { s: 16, f: "rod" })), t: D`Nullpunktene er 5 og 50. Toppunktet ligger midt mellom dem.` },
      D`Funksjonen har et ledd med $x^2$. Den er en **andregradsfunksjon**, og grafen er en bue som kalles en parabel. Tre ting på grafen har egne navn:

      - **Nullpunktene** er der grafen skjærer $x$-aksen, altså der $O(x)=0$. Her går kiosken akkurat i null.
      - **Toppunktet** er det høyeste punktet. Her er overskuddet størst.
      - **Skjæring med $y$-aksen** er verdien når $x=0$. Gir de bort vaflene, taper de 1 000 kr.

      Nå kan du lese hele historien i grafen. Er prisen under 5 kr, taper de på hver vaffel. Så stiger overskuddet, først bratt og så saktere, til det når toppen. Etter det mister de flere kunder enn de tjener på den høye prisen, og ved 50 kr er det ingen som kjøper lenger.`,
      { eks: D`Hvilken pris gir størst overskudd, og hvor stort blir det?`, los: [
        D`Nullpunktene er 5 og 50. En parabel er symmetrisk, så toppen ligger midt mellom: $x=\frac{5+50}{2}=27,5$.`,
        D`$O(27,5)=(27,5-5)\cdot(200-4\cdot 27,5)=22,5\cdot 90=2\,025$ kr.`,
        D`Ingen har 50 øre i lomma lenger, så prisen kan være 27 eller 28 kr. Begge gir 2 024 kr.`] },
      { feil: D`Toppunktet er $(27,5,\ 2\,025)$, så den beste prisen er 2 025 kr.`, rett: D`Den første koordinaten er prisen, og den andre er overskuddet. Spørsmålet «hvilken pris?» besvares på $x$-aksen, og «hvor mye?» på $y$-aksen.` },
      D`### Med graftegner
      En **graftegner** som GeoGebra gjør det samme. I timene bruker du den på en datamaskin. Slik ser det ut når du skriver opp på papir hva du har gjort:`,
      { f: gg([["O(x) = Funksjon(-4x^2 + 220x - 1000, 0, 55)", "tegner grafen for $x$ fra 0 til 55"], ["Nullpunkt(O)", "$(5, 0)$ og $(50, 0)$"], ["Ekstremalpunkt(O, 0, 55)", "$(27,5,\\ 2025)$"], ["y = 1400", "en vannrett linje"], ["Skjæring(O, y = 1400)", "$(15, 1400)$ og $(40, 1400)$"]]), t: "Først det du skriver, og etter pila det programmet svarer." },
      D`Programmet gir tall, men ikke mening. Linje 5 må du selv oversette: Overskuddet er 1 400 kr når prisen er 15 kr eller 40 kr, og høyere når prisen ligger mellom.

      ### Hvor fort endrer det seg?
      Den **gjennomsnittlige vekstfarten** mellom to punkter er endringen i $y$ delt på endringen i $x$, akkurat som et stigningstall. Fra 10 til 20 kr øker overskuddet fra 800 til 1 800 kr:

      $$\frac{1\,800-800}{20-10}=100$$

      Overskuddet stiger altså med 100 kr i snitt for hver krone prisen går opp. Fra 30 til 40 kr synker det med 60 kr per krone. Enheten er alltid enheten på $y$-aksen per enhet på $x$-aksen.

      Vekstfarten forteller også når det haster. Nær toppen er den nesten null, og da betyr det lite om prisen er 26 eller 29 kr. Langt nede i bakken betyr hver krone mye.`,
      { tenk: D`Modellen sier at de selger $200-4\cdot 60=-40$ vafler hvis prisen er 60 kr. Hva betyr det?`, svar: D`Ingenting. Antallet kan ikke være negativt, så modellen gjelder ikke for priser over 50 kr. Den er trolig dårlig lenge før det også, for ingen har prøvd å selge en vaffel på kaia til 45 kr.` }
    ], oppg: [
      O(1, D`En graf viser temperaturen gjennom et døgn. Toppunktet er $(15, 8)$ og bunnpunktet $(5, -3)$. Når er det varmest og kaldest, og hvor stor er forskjellen?`, D`Varmest klokka 15 med 8 grader, kaldest klokka 5 med $-3$. Forskjellen er 11 grader.`),
      O(2, D`En ball er $h(x)=-5x^2+20x$ meter over bakken etter $x$ sekunder. Regn ut $h(1)$, $h(2)$ og $h(4)$. Hva betyr det siste svaret?`, D`15 m, 20 m og 0 m. Etter fire sekunder treffer ballen bakken.`),
      O(3, D`Nullpunktene til en andregradsfunksjon er 2 og 12. For hvilken $x$ ligger toppunktet? Finn toppunktet når $f(x)=-x^2+14x-24$.`, D`$x=\frac{2+12}{2}=7$. $f(7)=-49+98-24=25$. Toppunktet er $(7, 25)$.`),
      O(4, D`Vannstanden i et tjern er $v(x)=0,02x^2-1,2x+60$ cm etter $x$ dager uten regn, for $0\le x\le 30$. Finn den gjennomsnittlige vekstfarten fra dag 0 til dag 10 og fra dag 20 til dag 30. Hva forteller de?`, D`$v(0)=60$, $v(10)=50$: $-1$ cm per dag. $v(20)=44$, $v(30)=42$: $-0,2$ cm per dag. Vannet synker saktere og saktere.`),
      O(5, D`Bruk vaffelmodellen. Brage får gratis røre, så hver vaffel koster ikke noe å lage. Skriv den nye funksjonen, og finn den beste prisen. Hvorfor blir den lavere enn før?`, D`$O(x)=x(200-4x)=-4x^2+200x$. Nullpunktene er 0 og 50, så toppen er i $x=25$, og $O(25)=2\,500$ kr. Når hver vaffel er gratis å lage, taper de ingenting på å selge flere billigere.`)
    ] },
/* ---------------------------------------------------------------- 7E */
  { navn: "En modell og hva den betyr", ferd: ["m11-modell"], antall: [1, 1, 1, 1, 1], inn: [
      D`Å **modellere** er å gå en runde: fra virkeligheten til matematikken og tilbake igjen. Du velger hva som skal være med, lager en funksjon, regner og spør om svaret er rimelig. Er det ikke det, går du runden en gang til. Det vanskeligste er forenklingen. Tar du med for lite, blir modellen feil. Tar du med alt, blir den så innviklet at ingen kan bruke den.`,
      { f: svg(500, 176, [[78, 40, "Virkelighet", "gronn"], [252, 40, "Forenkling", "gul"], [424, 40, "Funksjon", "bla"], [424, 136, "Svar", "lilla"], [165, 136, "Er det rimelig?", "oransje"]].map(([x, y, t, f]) => R(x - 71, y - 23, 142, 46, f, { r: 10, o: .18 }) + F.tx(x, y + 6, t, { s: 16.5 })).join("") + L(151, 40, 178, 40, { pil: true }) + L(325, 40, 350, 40, { pil: true }) + L(424, 65, 424, 110, { pil: true }) + L(351, 136, 240, 136, { pil: true }) + L(120, 111, 90, 66, { pil: true }), "Runden i modellering: fra virkelighet til forenkling, funksjon, svar og spørsmålet om det er rimelig, og tilbake til virkeligheten", 540), t: "Modellering er sjelden ferdig etter én runde." },
      { eks: D`En batteriferje med 1 500 kWh i batteriet bruker 100 kWh per overfart. Batteriet bør ikke komme under 20 %. Lag en modell for hvor mye som er igjen etter $x$ overfarter uten lading. Når gjelder den?`, navn: "Batteriet", los: [
        D`Det synker like mye hver gang, så modellen er lineær: $B(x)=1\,500-100x$.`,
        D`1 500 er energien i et fullt batteri. $-100$ er det som brukes på hver overfart.`,
        D`20 % av 1 500 er 300. $1\,500-100x=300$ gir $x=12$. Modellen gjelder for $0\le x\le 12$.`,
        D`I motvind og kulde bruker ferja mer. Da holder ikke modellen helt til 12.`] },
      { regel: D`Verdiene av $x$ der modellen kan brukes, er **gyldighetsområdet**.

        Tallene i modellen har alltid en betydning og en enhet. Kan du ikke si hva de betyr, har du ikke forstått modellen.`, navn: "Gyldighetsområde" },
      D`### Velge type
      Det finnes noen få typer som dekker det meste:

      - Øker det med **like mye** hver gang: lineær, $ax+b$.
      - Øker det med **like mange prosent** hver gang: eksponentiell, $a\cdot b^x$.
      - Har det en topp eller en bunn: andregrad, $ax^2+bx+c$.
      - Øker det *like mange ganger* når $x$ dobles: potens, $a\cdot x^b$.

      Areal er et eksempel på det siste. Dobler du siden i et kvadrat, blir arealet alltid fire ganger så stort, enten siden var 1 cm eller 1 km. Volum er et annet: Der blir det åtte ganger så mye.`,
      { eks: D`For å holde en båt i farten $v$ km/h trengs en motoreffekt på omtrent $P(v)=0,057\cdot v^3$ kW for ei ferje på størrelse med «Alkekongen». Hva skjer hvis farten settes ned fra 18 til 12 km/h?`, navn: "En potensmodell for fart", los: [
        D`$P(18)=0,057\cdot 18^3\approx 332$ kW og $P(12)=0,057\cdot 12^3\approx 98$ kW.`,
        D`Turen på 5,4 km tar da $\frac{5,4}{12}=0,45$ timer, altså 27 minutter i stedet for 18.`,
        D`Energien blir $332\cdot 0,3\approx 100$ kWh i 18 km/h og $98\cdot 0,45\approx 44$ kWh i 12 km/h.`,
        D`Ni minutter lengre tur gir altså under halvparten av energibruken. Det koster passasjerene tid.`] },
      D`Eksponenten 3 er den som forteller mest. Dobles farten, blir effekten $2^3=8$ ganger så stor, uansett hva $a$ er. Det er derfor det er så dyrt å ha det travelt til sjøs. Modellen gjelder vanlige skrog. En hurtigbåt løfter seg delvis ut av vannet, og da må en annen modell til.`,
      { feil: D`$M(x)=850\cdot 1,06^x$ betyr at det kommer 1,06 nye medlemmer i året.`, rett: D`1,06 er vekstfaktoren. Medlemstallet øker med 6 % i året. 850 er antallet i starten. I $M(x)=850+6x$ er det derimot 6 nye medlemmer i året.` },
      { tenk: D`Hva er utelatt i batterimodellen? Nevn minst tre ting.`, svar: D`Vind, strøm og bølger, temperatur, hvor mange biler som er om bord, strøm til lys og varme, og at batteriet blir dårligere med årene. Modellen er grei så lenge vi vet at 100 kWh er et snitt, og har noe å gå på.` }
    ], oppg: [
      O(1, D`En tank inneholder 60 liter og fylles med 8 liter i minuttet. Lag en modell. Tanken rommer 300 liter. Hva er gyldighetsområdet?`, D`$V(x)=60+8x$. $60+8x=300$ gir $x=30$. Modellen gjelder for $0\le x\le 30$ minutter.`),
      O(2, D`Hva betyr tallene i modellen? a) $K(x)=1,8x+350$, kostnaden i kroner for å kjøre $x$ km med en leiebil b) $F(x)=1\,200\cdot 0,93^x$, antall fugler etter $x$ år`, D`a) 1,80 kr per km og 350 kr i fast leie. b) 1 200 fugler ved start, og 7 % færre hvert år.`),
      O(3, D`Vekta av kuler av det samme stoffet er $m(d)=a\cdot d^3$, der $d$ er diameteren i cm. En kule med diameter 5 cm veier 500 g. Finn $a$, og finn vekta av en kule på 8 cm.`, D`$a=\frac{500}{125}=4$. $m(8)=4\cdot 512=2\,048$ g.`),
      O(4, D`Hvor lang tid tar turen på 5,4 km i 15 km/h, og hvor mye energi går med etter modellen $P(v)=0,057v^3$? Hvor mange prosent spares i forhold til 18 km/h?`, D`$\frac{5,4}{15}=0,36$ timer, altså 21,6 minutter. $P(15)\approx 192$ kW, og $192\cdot 0,36\approx 69$ kWh. Det er omtrent 31 % mindre enn 100 kWh.`),
      O(5, D`Velg noe fra hverdagen som du mener følger en av de fire typene. Lag modellen, si hva tallene betyr, og hvor den slutter å gjelde.`, D`For eksempel: Telefonen lades fra 20 % med 1,2 prosentpoeng i minuttet: $L(x)=20+1,2x$. 20 er nivået ved start. Modellen gjelder til omtrent 80 % ($x=50$), for deretter går ladingen saktere.`)
    ] },
/* ---------------------------------------------------------------- 7F */
  { navn: "Like mye eller like mange prosent", ferd: ["m11p-vekst"], antall: [1, 1, 1, 1, 1], inn: [
      D`En ny bil til 300 000 kr taper kanskje 15 % av verdien hvert år. Det første året er det 45 000 kr. Det andre året regnes 15 % av det bilen er verdt *da*, 255 000 kr, og det blir 38 250 kr. Prosenten er den samme hele tida, men kronene blir færre.

      Hvert år ganges verdien med vekstfaktoren 0,85. Etter $x$ år har den blitt ganget $x$ ganger:

      $$V(x)=300\,000\cdot 0,85^x$$`,
      { regel: D`En **eksponentialfunksjon** kan skrives

        $$f(x)=a\cdot b^x$$

        $a$ er startverdien, og $b$ er vekstfaktoren. Er $b$ over 1, vokser den. Er $b$ mellom 0 og 1, minker den.`, navn: "Eksponentiell vekst" },
      { f: graf({ x: [0, 10], y: [0, 320], b: 450, h: 260, steg: 1, stegY: 40, xnavn: "år", ynavn: "tusen kr", f: [{ f: x => 300 * .85 ** x, navn: "V", navnX: 3.2, ved: 1 }], punkt: punkter([[0, 300], [1, 255], [2, 216.75], [3, 184.2], [5, 133.1], [8, 81.7]]) }), t: D`Kurven faller fort først og så saktere, og den når aldri helt ned til null.` },
      { eks: D`Hva er bilen verdt etter fem år? Hvor mange prosent har den tapt til sammen?`, los: [
        D`$V(5)=300\,000\cdot 0,85^5\approx 133\,100$ kr.`,
        D`$0,85^5\approx 0,444$. Den har 44,4 % av verdien igjen, og har tapt 55,6 %.`,
        D`Ikke 75 %, selv om $5\cdot 15=75$. Prosentene regnes av stadig mindre beløp.`] },
      D`### Lineær mot eksponentiell
      Du setter 10 000 kr på en konto og kan velge: 600 kr i året, eller 4 % i året. Den første modellen er lineær, $L(x)=10\,000+600x$. Den andre er eksponentiell, $E(x)=10\,000\cdot 1,04^x$.`,
      { tab: [["År", "0", "1", "10", "20", "30"], ["600 kr i året", "10 000", "10 600", "16 000", "22 000", "28 000"], ["4 % i året", "10 000", "10 400", "14 802", "21 911", "32 434"]], t: "De fire prosentene ligger bak i tjue år. Så går de forbi." },
      D`4 % av 10 000 kr er bare 400 kr, så i begynnelsen er de faste 600 kronene best. Men 4 % regnes av et beløp som vokser. Etter 21 år er den eksponentielle størst, og etterpå øker forskjellen for hvert år. Slik er det alltid: Vokser noe med en fast prosent, går det til slutt forbi alt som vokser med et fast beløp. Spørsmålet er hvor lenge du må vente.

      ### Når når den grensa?
      Et ferjebatteri mister omtrent 2,5 % av kapasiteten i året. Når kapasiteten er under 80 %, må det skiftes. Når skjer det? Vi vil løse $0,975^x=0,8$. Uten graftegner prøver du deg fram, og det er en helt grei metode når du gjør det ryddig.`,
      { eks: D`Finn ut hvor mange år batteriet varer.`, navn: "Å prøve seg fram på en ryddig måte", los: [
        { t: D`Begynn med en gjetning, og se om den er for høy eller for lav.`, f: tabell([["År", "5", "8", "9", "10"], ["Igjen", "88,1 %", "81,7 %", "79,6 %", "77,6 %"]]) },
        D`Etter 8 år er det over 80 %, og etter 9 år er det under. Batteriet må skiftes i løpet av det niende året.`,
        D`Kontrakten varer i ti år. Den som skal regne på batteriferja, må altså ha med et batteriskifte.`] },
      { feil: D`2,5 % i året betyr at 20 % er borte etter $\frac{20}{2,5}=8$ år.`, rett: D`Det ville vært riktig om det var 2,5 *prosentpoeng* av det nye batteriet hvert år. Her regnes prosenten av det som er igjen, og da tar det litt lengre tid. Forskjellen er liten når prosenten er lav og årene få.` },
      { tenk: D`Et rykte deles slik at antallet som har hørt det, dobles hver time. Klokka 8 har to elever hørt det. Skolen har 400 elever. Når vet alle det, og hva er galt med modellen mot slutten?`, svar: D`$2\cdot 2^x=400$ gir $2^x=200$, og $2^8=256$. Etter modellen vet alle det før klokka 16. Mot slutten går det saktere, for de fleste du forteller det til, har alt hørt det.` }
    ], oppg: [
      O(1, D`Et bakterietall er 500 og øker med 20 % i timen. Skriv funksjonen, og finn antallet etter tre timer.`, D`$f(x)=500\cdot 1,2^x$. $f(3)=500\cdot 1,728=864$.`),
      O(2, D`Avgjør om veksten er lineær eller eksponentiell: a) 4, 7, 10, 13 b) 4, 8, 16, 32 c) 200, 180, 162, 145,8`, D`a) Lineær (+3). b) Eksponentiell (ganger 2). c) Eksponentiell (ganger 0,9).`),
      O(3, D`En pc til 12 000 kr taper 30 % av verdien hvert år. Hva er den verdt etter to og fire år? Når er den verdt under 2 000 kr?`, D`$12\,000\cdot 0,7^2=5\,880$ kr og $12\,000\cdot 0,7^4\approx 2\,881$ kr. $0,7^5$ gir 2 017 kr og $0,7^6$ gir 1 412 kr. Det skjer i løpet av det sjette året.`),
      O(4, D`En verdi øker eksponentielt fra 800 til 1 250 på to år. Hva er vekstfaktoren per år?`, D`$b^2=\frac{1\,250}{800}=1,5625$, så $b=\sqrt{1,5625}=1,25$. Den øker med 25 % i året.`),
      O(5, D`Du får tilbud om en sommerjobb på 30 dager. Velg mellom 1 000 kr dagen, eller 1 øre den første dagen, 2 øre den andre, 4 øre den tredje og så videre. Hva får du den tjuende dagen og den trettiende dagen med det siste tilbudet?`, D`Dag 20: $2^{19}=524\,288$ øre $\approx 5\,243$ kr. Dag 30: $2^{29}=536\,870\,912$ øre, altså nesten 5,4 millioner kr på én dag. Den første veka får du til sammen 1,27 kr.`)
    ] },
/* ---------------------------------------------------------------- 7G */
  { navn: "Fra målinger til modell", ferd: ["m11p-regresjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`Virkelige tall ligger sjelden pent på en linje. Her er folketallet på Lomvær. Rapporten brukte tallene til og med 2025, og Ylva har lagt til det nye tallet fra januar 2026.`,
      { tab: [["År", "2005", "2010", "2015", "2020", "2022"], ["Folketall", "412", "389", "358", "326", "309"], ["**År**", "**2023**", "**2024**", "**2025**", "**2026**", ""], ["Folketall", "310", "313", "318", "321", ""]], t: "Folketallet på Lomvær 1. januar." },
      D`Å finne den funksjonen som passer best til alle punktene, kalles **regresjon**. Du velger typen, og verktøyet finner tallene. «Best» betyr at avstandene til punktene er så små som mulig til sammen.

      ### Med GeoGebra
      Skriv årene som antall år etter 2005, altså 0, 5, 10, 15, 17, 18, 19, 20 og 21. Legg tallene i to kolonner i regnearket, og lag en liste med punkter. Den heter vanligvis L1.`,
      { f: gg([["RegLin(L1)", "$f(x)=-5,01x+409,13$"], ["RegEksp(L1)", "$g(x)=410,62\\cdot 0,986^x$"], ["f(35)", "$233,8$"], ["g(35)", "$251,0$"]]), t: "35 år etter 2005 er 2040." },
      { f: graf({ x: [0, 36], y: [0, 450], b: 480, h: 300, steg: 5, stegY: 50, visY: 100, xnavn: "år etter 2005", ynavn: "innbyggere", f: [{ f: x => 409.13 - 5.009 * x, til: 35, navn: "f", navnX: 29, ved: -1 }, { f: x => 410.62 * .98604 ** x, til: 35, navn: "g", navnX: 30, ved: 1 }], punkt: [[0, 412], [5, 389], [10, 358], [15, 326], [17, 309], [18, 310], [19, 313], [20, 318], [21, 321]].map(([x, y]) => ({ x, y, farge: "rod" })) }), t: "Den rette linja og eksponentialfunksjonen er nesten like så lenge det finnes målinger." },
      D`Begge modellene følger punktene ganske godt, og de er nesten like helt fram til i dag. I 2040 skiller de 17 personer. Det er nettopp der ingen har målt.

      ### For hånd
      På papir gjør du nesten det samme. Tegn punktene, og legg linjalen slik at det er omtrent like mange punkter over som under. Velg så to punkter *på linja*, langt fra hverandre, og finn formelen slik du gjorde i 7B. Svaret blir litt ulikt fra person til person, og det er helt greit. Skriv alltid hvilke to punkter du valgte, så andre kan følge deg. Et vanlig feilgrep er å velge to av *målingene* i stedet for to punkter på linja. Da bryr modellen seg bare om de to og glemmer alle de andre.`,
      { eks: D`Linja du har tegnet, går gjennom $(0, 410)$ og $(20, 310)$. Hva blir modellen, og hva gir den for 2015? Hvor stort er avviket?`, los: [
        D`$a=\frac{310-410}{20}=-5$ og $b=410$. Modellen er $N(x)=-5x+410$.`,
        D`2015 er $x=10$: $N(10)=360$.`,
        D`I tabellen står det 358. **Avviket** er 2 personer.`] },
      D`### En annen form
      Oddvar har veid og målt torsk i mange år. Han ga dem fem fisker. Vekt er knyttet til volum, og da er det rimelig å prøve en potensfunksjon.`,
      { tab: [["Lengde (cm)", "45", "58", "70", "84", "102"], ["Vekt (kg)", "0,85", "1,8", "3,2", "5,6", "9,9"]] },
      { f: gg([["RegPot(L2)", "$m(x)=0,0000089\\cdot x^{3,01}$"], ["m(90)", "$6,8$"]]), t: "En torsk på 90 cm veier omtrent 6,8 kg." },
      D`Eksponenten ble 3,01. Det er nesten 3, og slik skal det være: Blir fisken dobbelt så lang, blir den også dobbelt så bred og dobbelt så høy, altså $2^3=8$ ganger så tung. Når tallet fra regresjonen passer med noe vi skjønner, stoler vi mer på modellen.`,
      { feil: D`Den modellen som passer best med punktene, er den riktige.`, rett: D`En modell med mange nok ledd kan treffe hvert eneste punkt og likevel gi tull rett utenfor dem. Velg typen ut fra hva du vet om saken, og bruk regresjonen til å finne tallene.` },
      { tenk: D`Hvorfor kan vi ikke bare koble punktene sammen med rette streker og bruke det som modell?`, svar: D`Da får vi med alle tilfeldige hopp, og vi får ingen formel. Strekene sier heller ikke noe om hva som skjer etter det siste punktet. En modell skal vise mønsteret, ikke hver ujevnhet.` }
    ], oppg: [
      O(1, D`En modell gir 46 for $x=5$. Målingen var 43. Hvor stort er avviket?`, D`3.`),
      O(2, D`Hvilken type modell vil du prøve? a) punktene stiger jevnt b) punktene stiger først og faller så c) punktene faller fort og flater ut`, D`a) Lineær b) Andregradsfunksjon c) Eksponentialfunksjon`),
      O(3, D`Fem målinger er $(1, 12)$, $(2, 15)$, $(3, 19)$, $(4, 21)$ og $(5, 25)$. Tegn dem, legg en rett linje så godt du kan, og finn en formel.`, D`Regresjon gir $y=3,2x+8,8$. Et svar med stigningstall mellom 3 og 3,5 og konstantledd mellom 8 og 9,5 er bra.`),
      O(4, D`Bruk torskemodellen $m(x)=0,0000089\cdot x^{3,01}$. Hva veier en torsk på 30 cm? Hvor sikker er du på svaret?`, D`Omtrent 0,25 kg. Den er mindre enn alle Oddvar målte, så modellen er brukt utenfor målingene. Svaret er likevel rimelig, for fisken har omtrent den samme formen.`),
      O(5, D`Avviket for modellen $N(x)=-5x+410$ er 2 personer i 2015. Regn ut avviket for 2022 og 2026. Hva forteller fortegnet, og hva kan det bety at det har snudd?`, D`2022: $N(17)=325$, målt 309, altså 16 under modellen. 2026: $N(21)=305$, målt 321, altså 16 over. Først falt folketallet raskere enn modellen, og så har det steget. Da er en rett linje kanskje feil type, eller så har noe endret seg.`)
    ] },
/* ---------------------------------------------------------------- 7H */
  { navn: "Hvor langt gjelder modellen?", km: "KM330 KM322 KM372", inn: [
      D`På side 37 i rapporten sto det 224 innbyggere i 2040. Med tallet for 2026 ble det 234. Ylva prøvde en gang til, men nå tok hun bare med årene fra 2022. Da fikk hun $h(x)=3,2x+307,8$, der $x$ er antall år etter 2022. I 2040 er $x=18$, og $h(18)\approx 365$.`,
      { f: graf({ x: [2005, 2041], y: [0, 450], b: 490, h: 310, steg: 5, stegY: 50, visY: 100, xnavn: "", ynavn: "innbyggere", f: [{ f: x => 409.13 - 5.009 * (x - 2005), fra: 2005, til: 2040, navn: "alle årene", navnX: 2032, ved: -1 }, { f: x => 307.8 + 3.2 * (x - 2022), fra: 2022, til: 2040, navn: "bare fra 2022", navnX: 2031, ved: 1 }], punkt: [[2005, 412], [2010, 389], [2015, 358], [2020, 326], [2022, 309], [2023, 310], [2024, 313], [2025, 318], [2026, 321], [2040, 233.8, "bla"], [2040, 365.4, "oransje"]].map(([x, y, f]) => ({ x, y, farge: f || "rod" })) }), t: "De samme målingene, to utvalg og to framtider: 234 eller 365." },
      D`Begge linjene er regnet riktig. Forskjellen på 131 mennesker kommer bare av *hvilke år* som er med. «Da bruker vi 365», sa Brage. Samira sa ingenting. Hun så på spørsmål to på lista.

      Det var det samme fylket hadde gjort da de valgte 2021 som startår. Fem år er lite, og de fem årene var plukket ut fordi de passet. Skal du velge et utvalg, må du ha en grunn som ikke er svaret du ønsker deg.`,
      { eks: D`Finnes det en grunn til at 2022 er et spesielt år på Lomvær? Hva taler for og imot å begynne der?`, navn: "Å begrunne et utvalg", los: [
        D`**For:** 1. juli 2022 ble ferja gratis. Det kan ha gjort det lettere å bo på øya. Da er årene før og etter to ulike situasjoner.`,
        D`**Imot:** At to ting skjer samtidig, viser ikke at den ene er årsaken. I 2022 var også pandemien over, og folk flyttet på seg av mange grunner.`,
        D`**Imot:** Med få innbyggere betyr én familie mye. Flytter en familie på fem, er hele økningen fra et og et halvt år borte.`] },
      D`### Mellom og utenfor
      Å bruke modellen *mellom* målingene kalles **interpolasjon** og er som regel trygt. For 2012 gir den første modellen 374, og det er nok ganske nær. Å bruke den *utenfor* kalles **ekstrapolasjon** og er noe annet. Da går du ut fra at det som har skjedd til nå, fortsetter på samme måte. Jo lenger ut du går, jo mer står på den antakelsen, og jo mindre står på tallene.`,
      { regel: D`Når du bruker en modell til å si noe om framtida:

        - Si hvilke målinger den bygger på, og hvorfor du valgte akkurat dem.
        - Si hva du går ut fra at ikke endrer seg.
        - Gi heller et område enn ett tall.
        - Si hvor langt du mener at den holder.`, navn: "Å være ærlig om en modell" },
      D`En modell kan også svare på et spørsmål som virker rart: Når er øya tom? $409,13-5,009x=0$ gir $x\approx 82$, altså i 2087. Ingen tror det. Men en modell som gir et umulig svar langt ute, har begynt å bli dårlig lenge før det. Den eksponentielle modellen gir omtrent 130 i 2087 og aldri null. Det er heller ikke noe bevis for at den er riktig.`,
      { eks: D`Skriv et ærlig svar på spørsmålet «Hvor mange bor det på Lomvær i 2040?»`, los: [
        D`«Fortsetter nedgangen fra de siste tjue årene, blir det rundt 230 til 250. Fortsetter økningen fra de siste fire, blir det rundt 365.»`,
        D`«Vi vet ikke hvilken av dem som er mest sannsynlig. Folketallet snudde omtrent da ferja ble gratis, men vi kan ikke vise at det var derfor.»`,
        D`«Hvilken ferje fylket velger, kan i seg selv påvirke svaret.»`] },
      { feil: D`Datamaskinen har regnet det ut med fem desimaler, så det må være nøyaktig.`, rett: D`Desimalene sier hvor nøyaktig *utregningen* er. De sier ingenting om hvor godt modellen passer med framtida. 233,8 innbyggere i 2040 er en påstand om at ingenting endrer seg på 14 år.` },
      { tenk: D`Rapporten bruker folketallet i 2040 som grunn til å ta bort ferja. Hva er det merkelige med det?`, svar: D`Modellen forutsetter at alt annet blir som før. Men tar de bort ferja, er ikke alt som før. Folketallet kan da falle *fordi* de handlet etter modellen. Modellen er brukt som om den ikke hadde noe å gjøre med avgjørelsen.` }
    ], oppg: [
      O(1, D`En modell for høyden til en solsikke er laget av målinger fra uke 1 til uke 8. Er det trygt å bruke den for uke 5? For uke 30?`, D`Uke 5 ligger mellom målingene, så det er ganske trygt. Uke 30 ligger langt utenfor, og da har planten trolig visnet.`),
      O(2, D`Modellen $L(x)=0,9x+51$ gir lengden til en baby i cm når den er $x$ uker, for $0\le x\le 13$. Hva gir den for 13 uker og for 10 år (520 uker)? Hva sier det siste svaret deg?`, D`13 uker: 62,7 cm. 520 uker: 519 cm. Et barn er ikke over fem meter, så modellen kan ikke brukes så langt utenfor gyldighetsområdet.`),
      O(3, D`Hvor mange innbyggere gir modellen $h(x)=3,2x+307,8$ for 2030? Hva gir modellen $f(x)=409,13-5,009x$ (år etter 2005) for det samme året? Hvor stor er forskjellen?`, D`$h(8)=333,4$ og $f(25)\approx 283,9$. Forskjellen er omtrent 50 personer, allerede fire år etter den siste målingen.`),
      O(4, D`En nettbutikk har solgt for 2, 4, 8 og 16 tusen kroner de fire første månedene. Eieren sier: «Om et år selger vi for 65 millioner i måneden.» Hvor kommer tallet fra, og hva er galt?`, D`Salget dobles hver måned. Etter tolv måneder til er det $16\,000\cdot 2^{12}\approx 65,5$ millioner. Utregningen er riktig, men fire små tall sier lite om et helt år. Det finnes ikke uendelig mange kunder.`),
      O(5, D`Lag en modell for noe som har endret seg på stedet der du bor (folketall, elevtall, priser). Bruk to ulike startår, og skriv to setninger om framtida som begge er regnet riktig, men som gir motsatt inntrykk.`, D`Her blir svarene ulike. Du finner folketall for kommunen din hos SSB. Et godt svar oppgir begge startårene og sier hvilken modell du selv ville brukt, og hvorfor.`)
    ] },
/* ---------------------------------------------------------------- 7I */
  { navn: "Test deg selv", km: "KM322 KM330 KM329", inn: [
      D`Her er alle funksjonstypene blandet. Spør først: Hva skjer med $y$ når $x$ øker? Legges det til, ganges det, eller snur det? Lag en liten tabell hvis du er i tvil. Finn først forskjellen mellom ett tall og det neste. Er den lik hele veien, er du ferdig. Er den ikke det, deler du hvert tall på det forrige i stedet.`,
      { tab: [["Type", "Formel", "Kjennetegn"], ["Lineær", D`$ax+b$`, "øker like mye hver gang"], ["Andregrad", D`$ax^2+bx+c$`, "har en topp eller en bunn"], ["Eksponentiell", D`$a\cdot b^x$`, "øker like mange prosent"], ["Potens", D`$a\cdot x^b$`, "øker like mange ganger når x dobles"]] },
      { eks: D`Tabellen viser hvor mye som er igjen av en medisin i blodet. Hvilken type modell passer? Lag den, og finn hvor mye som er igjen etter åtte timer.`, navn: "Hvilken type er det?", f: tabell([["Timer", "0", "1", "2", "3"], ["Milligram", "80", "68", "57,8", "49,1"]]), los: [
        D`Differansene er $-12$, $-10,2$ og $-8,7$. De er ikke like, så den er ikke lineær.`,
        D`Forholdene er $\frac{68}{80}=0,85$, $\frac{57,8}{68}=0,85$ og $\frac{49,1}{57,8}\approx 0,85$. De er like, så modellen er eksponentiell.`,
        D`$f(x)=80\cdot 0,85^x$, og $f(8)\approx 21,8$ mg.`,
        D`Tallet 0,85 betyr at 15 % av det som er i blodet, forsvinner hver time. Kroppen fjerner altså mest når det er mye der, og mindre etter hvert.`] },
      D`### To tall på et ark
      Regnearket til journalisten lå fortsatt på maskinen til Ylva. Nå hadde de to saker å bestemme seg for: hva de skulle gjøre med feilen på plakaten, og hvilken framtid de skulle vise fram.`,
      { les: "Søndag kveld", tekst: D`De satt i styrhuset på «Alkekongen», som lå ved kai til mandag morgen. Randi hadde gitt dem nøkkelen på ett vilkår: Ingen skulle røre noe som blinket.

        «Vi viser begge», sa Samira. «To hundre og trettifire og tre hundre og sekstifem. Med startårene.»

        «Da ser det ut som vi ikke vet det», sa Brage.

        «Vi vet det ikke.»

        Brage så ut på fjorden. Det tok lang tid før han sa noe. «Hvis vi viser begge der», sa han, «må vi vel si det om plakaten også.»

        Ylva hadde ventet i nesten to uker på at noen skulle si det. Hun hadde håpet at det ble en annen enn henne, og hun hadde ikke trodd at det ble Brage.

        «Oddvar kommer til å eksplodere», sa Torjus.

        «Ja», sa Ylva. «Men han eksploderer jo av nyhetene også.»` },
      { f: premisser(7) },
      D`Det er et ubehagelig arbeid å si hvor langt en modell gjelder. Det gjør tallet ditt svakere i en diskusjon. Men det gjør deg vanskeligere å felle, for motparten kan ikke avsløre noe du alt har sagt. En som bare viser fram 365, kan stoppes med ett spørsmål. En som viser begge, må møtes med et argument.

      Det gjelder også på en eksamen. Skriver du «modellen gjelder trolig bare noen få år fram, for den bygger på fem målinger», har du vist at du forstår den. Skriver du «det blir 365,4 innbyggere», har du bare vist at du kan bruke en kalkulator.`,
      { tenk: D`Hvilket spørsmål er det som stopper den som bare viser fram 365?`, svar: D`«Hvorfor begynner du i 2022?» Det er spørsmål to på lista, og Samira stilte det til fylket allerede i desember.` }
    ], oppg: [
      O(1, D`Skriv funksjonen: a) starter på 50 og øker med 4 for hver $x$ b) starter på 50 og øker med 4 % for hver $x$`, D`a) $f(x)=4x+50$ b) $f(x)=50\cdot 1,04^x$`),
      O(2, D`En drone er $h(x)=-2x^2+16x$ meter over bakken etter $x$ sekunder. Når er den høyest, og hvor høyt? Når lander den?`, D`Nullpunktene er 0 og 8. Toppen er i $x=4$: $h(4)=32$ m. Den lander etter 8 sekunder.`),
      O(2, D`En svømmehall koster 95 kr per besøk. Et årskort koster 2 280 kr. Hvor mange besøk må du ha for at kortet skal lønne seg?`, D`$\frac{2\,280}{95}=24$. Det lønner seg fra og med det 25. besøket.`),
      O(3, D`Folketallet i en bygd er 1 200 og synker med 1,5 % i året. Hvor mange bor det der om ti år? Hva ville det ha blitt hvis det sank med 18 personer i året?`, D`$1\,200\cdot 0,985^{10}\approx 1\,032$. Lineært: $1\,200-180=1\,020$.`),
      O(3, D`En båt bruker 40 kW i 8 km/h. Hvor stor effekt trengs i 12 km/h når effekten er $P(v)=a\cdot v^3$?`, D`Farten er 1,5 ganger så høy. $1,5^3=3,375$, så effekten er $40\cdot 3,375=135$ kW.`),
      O(4, D`En graf går gjennom $(0, 3)$, $(1, 6)$ og $(2, 12)$. Vis at en lineær funksjon ikke passer. Finn en eksponentialfunksjon som passer, og bruk den til å finne $f(5)$.`, D`Økningen er 3 og så 6, altså ikke lik. $f(x)=3\cdot 2^x$ passer med alle tre. $f(5)=96$.`),
      O(4, D`En vannkoker med 1 liter vann på 10 grader blir 25 grader varmere hvert minutt. Lag en modell, og finn gyldighetsområdet. Hva skjer etterpå?`, D`$T(x)=25x+10$. Vannet koker ved 100 grader: $x=3,6$. Modellen gjelder for $0\le x\le 3,6$. Etterpå holder temperaturen seg på 100 grader til vannkokeren slår seg av.`),
      O(5, D`To elever lager hver sin modell av de samme fem målingene. Den ene passer litt dårligere med punktene, men kan forklares. Den andre treffer alle punktene, men er en lang formel ingen forstår. Hvilken ville du ha brukt? Begrunn svaret.`, D`Som oftest den første. Den fanger mønsteret, og du kan si når den slutter å gjelde. Den andre følger også tilfeldige feil i målingene og kan svinge vilt rett utenfor dem. Et godt svar nevner også hva modellen skal brukes til.`)
    ] }
  ],
  sam: [
    D`**Funksjon:** Hver $x$ gir nøyaktig ett svar. $D_f$ er de $x$ som er lov, og $V_f$ er verdiene som kommer ut.`,
    D`**Lineær:** $f(x)=ax+b$, der $a=\frac{\Delta y}{\Delta x}$ og $b$ er verdien for $x=0$.`,
    D`**Avtaler:** Finn hvor de koster det samme, og prøv et tall på hver side.`,
    D`**Andregrad:** Toppunktet ligger midt mellom nullpunktene.`,
    D`**Eksponentiell:** $f(x)=a\cdot b^x$ med startverdi og vekstfaktor. **Potens:** $f(x)=a\cdot x^b$.`,
    D`**Regresjon** finner tallene. Du må selv velge type og si hvor modellen gjelder.`],
  samf: svg(520, 158, [["Lineær", "ax + b", "bla", x => 82 - x * .6], ["Andregrad", "ax² + bx + c", "rod", x => 22 + (x - 48) ** 2 * .036], ["Eksponentiell", "a · bˣ", "oransje", x => 98 - 7 * 1.0262 ** x], ["Potens", "a · x³", "gronn", x => 104 - x ** 3 * .0000885]].map(([n, u, f, g], i) => { const ox = 16 + i * 128; let p = ""; for (let x = 0; x <= 96; x += 3) p += (x ? "L" : "M") + (ox + x) + " " + n1(g(x)); return L(ox, 106, ox + 106, 106, { pil: true, b: 1.8 }) + L(ox, 106, ox, 10, { pil: true, b: 1.8 }) + `<path d="${p}" fill="none" stroke="${FARGE[f]}" stroke-width="3" stroke-linecap="round"/>` + F.tx(ox + 50, 128, n, { s: 15.5, f }) + F.tx(ox + 50, 149, u, { s: 15.5, v: 500 }); }).join(""), "Grafene til en lineær funksjon, en andregradsfunksjon, en eksponentialfunksjon og en potensfunksjon", 560) }
]];
}
