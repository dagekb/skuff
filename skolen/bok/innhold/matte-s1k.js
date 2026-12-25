/* Lærebok: Matematikk S1, kapittel 11 Sannsynlighet. Hodet og hjelperne står i matte-s1.js.
   RUL er fem simuleringer av 3000 spill på 10 kr på rødt i rulett (Python, random.seed(37)), med saldoen for hvert hundrede spill. */
{
const { D, kap, graf, tusen, fordeling, stolper, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const RUL = [[0, -100, -200, -320, -180, -400, -400, -240, -460, -520, -580, -560, -360, -480, -520, -400, -400, -580, -620, -400, -400, -420, -380, -420, -620, -720, -800, -860, -860, -860, -900], [0, -160, -120, -40, 40, -220, -360, -360, -540, -460, -500, -600, -560, -700, -740, -800, -860, -880, -940, -860, -820, -900, -940, -800, -900, -1080, -1160, -1200, -1300, -1400, -1600], [0, 0, -40, -160, -280, -340, -300, -300, -220, -160, -200, -380, -360, -400, -440, -300, -300, -260, -360, -300, -540, -480, -560, -620, -420, -560, -500, -460, -400, -500, -600], [0, -140, -260, -500, -540, -440, -260, -440, -380, -500, -540, -360, -500, -700, -640, -600, -640, -660, -660, -560, -580, -620, -500, -520, -640, -580, -620, -580, -780, -760, -720], [0, -60, 140, -20, -160, -220, -300, -300, -160, -260, -300, -400, -440, -340, -300, -320, -280, -200, -160, -420, -220, -40, -240, -180, -200, -180, -260, -240, -360, -420, -440]];
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 11 */
{ navn: "Sannsynlighet", laer: [
    "Regne med betinget sannsynlighet, og avgjøre om hendelser er uavhengige",
    "Snu en betinget sannsynlighet med naturlige frekvenser og med Bayes' setning",
    "Sette opp fordelingen til en stokastisk variabel",
    "Regne ut og tolke forventningsverdien, også for pengespill og forsikring"],
  inn: [
    D`I mai har Kasim funnet opp noe. I januar telte de brikkene i alle spillene, og tolv av 300 manglet noe. Da de var gjort i stand, noterte han hva hver eske veier når den er hel. Nå kan han sette en eske på kjøkkenvekta og se om den er for lett. Han har prøvd det ut: Mangler esken noe, slår vekta ut ni av ti ganger. Er den hel, slår den likevel ut én av ti ganger, for folk legger skrablapper, servietter og sine egne terninger oppi.

    Siden har det gått fire måneder, og ting forsvinner i samme takt som før. En søndag veier han alle sammen. Førti esker havner på gulvet. De teller brikkene i alle førti. *Elleve* mangler noe.

    «Vekta er jo nitti prosent sikker», sier Kasim. «Hvordan kan den ta feil i 29 av 40?»

    Vekta er det ikke noe galt med. Det er spørsmålet som er snudd. Han vet hvor ofte vekta slår ut *når esken mangler noe*. Han vil vite hvor ofte esken mangler noe *når vekta slår ut*. De to tallene høres like ut, og forskjellen på dem har sendt uskyldige i fengsel. Dette kapitlet handler om hva ny kunnskap gjør med en sannsynlighet, og hva du kan regne med i det lange løp.`
  ],
  del: [
/* ---------------------------------------------------------------- 11A */
  { navn: "Når du vet noe mer", ferd: ["m12-betinget"], antall: [1, 1, 1, 1, 0], inn: [
      D`Ylva og Kasim spurte 120 nye gjester om de hadde fått hjelp med reglene første gang, og noterte hvem som kom igjen innen en måned:`,
      { tab: [["", "Kom igjen", "Kom ikke igjen", "Sum"], ["Fikk hjelp", "60", "20", "80"], ["Fikk ikke hjelp", "18", "22", "40"], ["**Sum**", "78", "42", "**120**"]], t: "Hva 120 gjester gjorde" },
      D`En tilfeldig gjest kom igjen med sannsynligheten $\frac{78}{120}=0,65$. Men så får du vite at gjesten *fikk hjelp*. Da er det bare den øverste raden som er aktuell, og sannsynligheten blir $\frac{60}{80}=0,75$. Den nye opplysningen har gjort utvalget mindre, og derfor endret svaret.`,
      { regel: D`Den **betingede sannsynligheten** for $A$ gitt $B$ er

        $$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

        Ganger vi med $P(B)$, får vi **produktsetningen**:

        $$P(A\cap B)=P(B)\cdot P(A\mid B)$$`, navn: "Betinget sannsynlighet" },
      { eks: D`La $H$ være at gjesten fikk hjelp, og $I$ at gjesten kom igjen. Finn $P(I\mid H)$, $P(I\mid\overline{H})$ og $P(H\mid I)$.`, navn: "Hvem er nevneren?", los: [
        D`$P(I\mid H)=\frac{60}{80}=0,75$: Av dem som fikk hjelp, kom tre av fire igjen.`,
        D`$P(I\mid\overline{H})=\frac{18}{40}=0,45$: Av dem som ikke fikk hjelp, kom færre enn halvparten igjen.`,
        D`$P(H\mid I)=\frac{60}{78}\approx 0,77$: Av dem som kom igjen, hadde 77 prosent fått hjelp.`,
        D`Det første og det siste tallet er like i telleren, men har ulik nevner. Det som står *bak* streken, er gruppen du deler på.`] },
      D`Beviser tabellen at hjelp får folk til å komme igjen? Nei. Kanskje er de som spør om hjelp, mer interesserte fra før. Men forskjellen på 0,75 og 0,45 er stor nok til at det er verdt å prøve å hjelpe flere og se hva som skjer.

      ### Uavhengige hendelser
      Endrer *ikke* den nye opplysningen sannsynligheten, er hendelsene uavhengige.`,
      { regel: D`$A$ og $B$ er **uavhengige** når $P(A\mid B)=P(A)$ (vi antar at $P(B)>0$). Da, og bare da, er

        $$P(A\cap B)=P(A)\cdot P(B)$$`, navn: "Uavhengighet" },
      D`To terningkast er uavhengige. Terningen har ikke hukommelse. To kort som trekkes etter hverandre *uten* å legge det første tilbake, er avhengige. Og hendelser i virkeligheten er oftere avhengige enn folk tror. Er sannsynligheten for strømbrudd 1 prosent i to nabohus, er ikke sannsynligheten for at begge mister strømmen $0,01\cdot 0,01$, for det er samme ledning.`,
      { eks: "Det regner på 40 prosent av lørdagene. Når det regner, er kafeen full med sannsynligheten 0,7. Når det er opphold, er den det med sannsynligheten 0,35. Hvor stor del av lørdagene er kafeen full? Er «regn» og «fullt» uavhengige?", navn: "To veier til samme sted", los: [
        { t: "Et valgtre viser veiene. Gang langs grenene:", f: F.valgtre([{ navn: "regn", p: "0,4", barn: [{ navn: "fullt", p: "0,7" }, { navn: "ikke fullt", p: "0,3" }] }, { navn: "opphold", p: "0,6", barn: [{ navn: "fullt", p: "0,35" }, { navn: "ikke fullt", p: "0,65" }] }], { b: 420 }) },
        D`Regn og fullt: $0,4\cdot 0,7=0,28$. Opphold og fullt: $0,6\cdot 0,35=0,21$.`,
        D`Legg sammen de to veiene: $P(F)=0,28+0,21=0,49$. Dette heter **total sannsynlighet**.`,
        D`$P(F\mid R)=0,7$ er ikke lik $P(F)=0,49$. Hendelsene er avhengige.`] },
      { feil: "Myntkast har vist kron fem ganger på rad. Nå må det snart bli mynt.", rett: D`Kastene er uavhengige, så sannsynligheten for mynt er fortsatt $\frac{1}{2}$. Det var *på forhånd* lite sannsynlig med seks kron på rad. Men de fem første har alt skjedd, og mynten vet det ikke. Feilen heter *spillerens feilslutning* (gambler's fallacy).` },
      { tenk: "To spill trekkes tilfeldig fra hylla, og 12 av 300 mangler noe. Hvor mye feil gjør du hvis du regner trekningene som uavhengige?", svar: D`Riktig: $\frac{12}{300}\cdot\frac{11}{299}\approx 0,00147$. Uavhengig: $0,04^2=0,0016$. Feilen er liten, for å ta bort ett av 300 endrer nesten ingenting. Når du trekker få fra mange, er tilnærmingen god. Det får vi bruk for i kapittel 12.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$P(B)=0,5$ og $P(A\cap B)=0,2$. Finn $P(A\mid B)$.`, svar: "0,4" },
      { grad: 2, sp: UTEN + D`$P(A)=0,3$ og $P(B)=0,6$. Hva er $P(A\cap B)$ hvis hendelsene er uavhengige? Hva er $P(A\cup B)$ da?`, svar: "0,18 og 0,72" },
      { grad: 2, sp: UTEN + "Du kaster en terning og får vite at tallet er større enn 3. Hva er sannsynligheten for at det er et partall?", svar: D`Mulige: 4, 5, 6. Partall: 4 og 6. $\frac{2}{3}$` },
      { grad: 3, sp: MED + "Et fly har to motorer som svikter uavhengig av hverandre med sannsynligheten 0,0001 hver. Finn sannsynligheten for at begge svikter, og forklar hvorfor tallet i virkeligheten er større.", svar: D`$0,0001^2=10^{-8}$. Motorene er ikke helt uavhengige: Samme drivstoff, samme mekaniker, samme fugleflokk og samme vær kan slå ut begge.` },
      { grad: 4, sp: UTEN + D`Vis: Er $A$ og $B$ uavhengige, er også $A$ og $\overline{B}$ uavhengige.`, svar: D`$P(A\cap\overline{B})=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)(1-P(B))=P(A)\cdot P(\overline{B})$` },
      { grad: 5, sp: "Du har tre kort: ett er rødt på begge sider, ett er blått på begge sider, og ett er rødt på den ene og blått på den andre. Du trekker et kort og legger det på bordet. Siden du ser, er rød. Hva er sannsynligheten for at den andre siden også er rød? Forklar hvorfor svaret ikke er en halv.", svar: D`Det finnes tre røde sider, og de er like sannsynlige. To av dem hører til det helrøde kortet. $P=\frac{2}{3}$. Å si «det er ett av to kort» er feil, for det helrøde kortet viser rødt dobbelt så ofte.` }
    ] },
/* ---------------------------------------------------------------- 11B */
  { navn: "Snu spørsmålet", km: "KM3133", inn: [
      D`Tilbake til vekta. Vi kjenner tre tall: 4 prosent av spillene mangler noe, vekta slår ut hos 90 prosent av dem, og den slår ut hos 10 prosent av de hele. Vi vil vite hvor stor del av *utslagene* som er ekte. Den enkleste måten er å slutte å tenke på prosenter og heller tenke på 1000 esker. Slike hele antall kalles **naturlige frekvenser**.`,
      { f: tusen("1000 | esker", [["mangler noe", 40, [["slår ut", 36], ["slår ikke ut", 4]]], ["hele", 960, [["slår ut", 96], ["slår ikke ut", 864]]]], { merk: [0, 2] }), t: "Tusen esker. De gule rutene er alle utslagene: 36 ekte og 96 falske." },
      D`Vekta slår ut på $36+96=132$ esker, og 36 av dem mangler noe. $\frac{36}{132}\approx 0,27$. Nesten tre av fire utslag er falske. Kasims 11 av 40 var altså ikke uflaks, men omtrent det han burde ventet.

      Hvorfor? Fordi de hele eskene er så *mange*. Ti prosent av svært mange er mer enn nitti prosent av få. Det er andelen som mangler noe fra før, som avgjør, og den kalles **grunnfrekvensen**.`,
      { regel: D`**Med naturlige frekvenser:** Tenk deg 1000 (eller 10 000). Del dem i to grupper. Del hver gruppe etter hva testen sier. Finn andelen du leter etter.

        **Med formel (Bayes' setning):**

        $$P(A\mid B)=\frac{P(A)\cdot P(B\mid A)}{P(A)\cdot P(B\mid A)+P(\overline{A})\cdot P(B\mid\overline{A})}$$`, navn: "Å snu en betinget sannsynlighet" },
      D`Nevneren er bare den totale sannsynligheten for $B$, som i 11A. Med tallene til vekta: $\frac{0,04\cdot 0,9}{0,04\cdot 0,9+0,96\cdot 0,1}=\frac{0,036}{0,132}\approx 0,27$. Det er nøyaktig de samme tallene som på figuren, delt på 1000. Setningen har navn etter presten Thomas Bayes. Arbeidet hans ble lagt fram i 1763, to år etter at han døde.`,
      { eks: "En sykdom rammer 1 prosent. En test oppdager 90 prosent av de syke, og gir falsk alarm hos 5 prosent av de friske. Du tester positivt. Hva er sannsynligheten for at du er syk?", navn: "Er du syk?", los: [
        D`Tenk på 10 000 personer. 100 er syke, og testen finner 90 av dem.`,
        D`9 900 er friske. 5 prosent av dem får falsk alarm: 495.`,
        D`Positive i alt: $90+495=585$. Syke av dem: $\frac{90}{585}\approx 0,154$.`,
        D`Omtrent 15 prosent. Det er *ikke* fordi testen er ubrukelig. Den økte sannsynligheten fra 1 til 15 prosent. Men én positiv test alene er ikke nok, og derfor tar leger gjerne en test til av en annen type.`] },
      D`Tallene er oppdiktet, men mønsteret er det samme for alle masseundersøkelser: Leter du etter noe sjeldent, vil de fleste treffene være falske. Det gjelder også kameraer som skal kjenne igjen ettersøkte i en folkemengde, og programmer som skal finne elever som har jukset. Kurven under viser hvor avgjørende grunnfrekvensen er for Kasims vekt.`,
      { f: graf({ x: [0, 54], y: [0, 108], steg: 10, stegY: 20, h: 260, xnavn: "% som mangler noe", ynavn: "% ekte utslag", f: [{ f: x => 100 * .9 * x / (.9 * x + .1 * (100 - x)), fra: 0, til: 50, farge: "bla" }], punkt: [{ x: 4, y: 27.27, farge: "rod" }, { x: 10, y: 50, farge: "oransje" }, { x: 50, y: 90, farge: "gronn" }] }, M => tx(M.X(5.5), M.Y(25), "4 %: 27 % ekte", { s: 14.5, f: "rod", a: "start" }) + tx(M.X(12), M.Y(47), "10 %: 50 % ekte", { s: 14.5, f: "oransje", a: "start" })), t: "Samme vekt, ulik hylle. Først når halvparten av eskene mangler noe, er 90 prosent av utslagene ekte." },
      { feil: "Bare én av en million har denne DNA-profilen. Tiltaltes profil passer. Altså er det én til en million at tiltalte er uskyldig.", rett: D`Det første tallet er $P(\text{treff}\mid\text{uskyldig})$. Påstanden er om $P(\text{uskyldig}\mid\text{treff})$. Finnes det 5 millioner andre som kunne ha gjort det, vil omtrent fem av dem også passe. Uten andre bevis er det langt fra sikkert. Feilen er så vanlig i retten at den har fått navn: *aktors feilslutning*.` },
      D`### En test til
      Kasim foreslår å veie alle de 132 på nytt. Hvis de to veiingene var uavhengige, ville $36\cdot 0,9=32,4$ av de defekte og $96\cdot 0,1=9,6$ av de hele slått ut igjen, og $\frac{32,4}{42}\approx 77$ prosent av utslagene ville vært ekte. Men de er ikke uavhengige. Ligger det en serviett i esken, ligger den der andre gang også. En test nummer to hjelper bare hvis den kan ta feil av *andre grunner* enn den første. Å telle brikkene er en slik test.`,
      { tenk: "Vekta slo *ikke* ut på 868 av de 1000 eskene. Hvor sikker kan du være på at en av dem er hel?", svar: D`$\frac{864}{868}\approx 0,995$. Her er vekta svært nyttig: Kasim slipper å telle 868 esker og overser bare 4. En test kan være dårlig til å slå fast noe og god til å utelukke det.` }
    ], oppg: [
      { grad: 1, sp: UTEN + "Av 1000 e-poster er 400 søppelpost. Filteret stopper 240 av dem, og dessuten 12 av de 600 ekte. Hvor stor del av de stoppede er søppelpost?", svar: D`$\frac{240}{252}\approx 0,95$` },
      { grad: 2, sp: MED + "Hver tjuende bil i en kontroll kjører uten gyldig forsikring. En kamerasjekk finner 80 prosent av dem, men slår også ut på 2 prosent av de andre. Tegn et tre med 1000 biler. Hvor stor del av utslagene er riktige?", svar: D`50 uten forsikring: 40 utslag. 950 med: 19 utslag. $\frac{40}{59}\approx 0,68$` },
      { grad: 3, sp: MED + "I en by støtter 60 prosent partiet A. Blant dem svarer 50 prosent på en spørreundersøkelse, mens bare 30 prosent av de andre svarer. Hvor stor del av *svarene* støtter A? Hva lærer du om undersøkelser?", svar: D`$\frac{0,6\cdot 0,5}{0,6\cdot 0,5+0,4\cdot 0,3}=\frac{0,30}{0,42}\approx 0,71$. Undersøkelsen overdriver med 11 prosentpoeng, selv om ingen lyver. Hvem som svarer, er like viktig som hva de svarer.` },
      { grad: 4, sp: UTEN + D`En test finner alle syke, og gir falsk alarm hos andelen $f$ av de friske. Andelen syke er $p$. Hvor liten må $f$ være for at minst halvparten av de positive skal være syke? Hva blir kravet når $p=0,01$?`, svar: D`$\frac{p}{p+(1-p)f}\geq\frac{1}{2}$ gir $(1-p)f\leq p$, altså $f\leq\frac{p}{1-p}$. For $p=0,01$: $f\leq\frac{1}{99}\approx 0,0101$. Falske alarmer må være omtrent like sjeldne som sykdommen.` },
      { grad: 5, sp: "Et skjermspill lar deg velge én av tre luker. Bak én er det en premie. Etter at du har valgt, åpner programlederen, som vet hvor premien er, en av de *andre* lukene og viser at den er tom. Du får bytte. Bør du det? Løs oppgaven med 900 tenkte spillere, og forklar hva som ville vært annerledes hvis programlederen åpnet en luke på måfå.", svar: "Alle 900 velger luke 1. 300 har premien der og taper på å bytte. For de 600 andre må programlederen åpne den eneste tomme luka som er igjen, og de vinner på å bytte. Bytt: 2/3 mot 1/3. Åpnes en luke på måfå, viser den premien for 300 av spillerne, og de er ute. Av de 600 som er igjen, vinner 300 på å bytte og 300 på å bli. Da er det likt. Det er det programlederen *vet*, som gir deg informasjon." }
    ] },
/* ---------------------------------------------------------------- 11C */
  { navn: "Tall som tilfeldigheten velger", ferd: ["m12-stokastisk"], km: "KM3137", antall: [1, 0, 2, 1, 1], inn: [
      D`Hvor lenge blir neste gjest? Hvor mange kommer på fredag? Hvor mange seksere får du på fire kast? Svaret på alle tre er et *tall*, og ingen vet det på forhånd. Et slikt tall kaller vi en **stokastisk variabel**. Ordet kommer fra gresk og har med å gjette å gjøre. Vi bruker store bokstaver, gjerne $X$, om variabelen, og små bokstaver om verdiene den kan få.`,
      { regel: D`En **stokastisk variabel** $X$ gir hvert utfall en tallverdi. **Sannsynlighetsfordelingen** til $X$ forteller hvor sannsynlig hver verdi er. Alle sannsynlighetene er mellom 0 og 1, og

        $$P(X=x_1)+P(X=x_2)+\ldots+P(X=x_n)=1$$`, navn: "Stokastisk variabel" },
      { eks: D`Ylva har målt hvor mange hele timer gjestene blir. Fordelingen til $X$ står i tabellen. Finn $k$, og regn ut $P(X\geq 3)$ og $P(X\geq 3\mid X\geq 2)$.`, navn: "Hvor lenge blir de?", los: [
        { t: "Dette vet vi:", f: tabell([[D`$x$`, "1", "2", "3", "4"], [D`$P(X=x)$`, "0,3", D`$k$`, "0,2", "0,1"]]) },
        D`Summen skal være 1: $k=1-0,3-0,2-0,1=0,4$.`,
        D`$P(X\geq 3)=0,2+0,1=0,3$`,
        D`$P(X\geq 3\mid X\geq 2)=\frac{0,3}{0,7}\approx 0,43$. Av dem som har blitt i to timer, blir 43 prosent enda lenger. (Den som er i $X\geq 3$, er også i $X\geq 2$, så snittet er bare $X\geq 3$.)`] },
      D`### Fra utfall til fordeling
      Av og til er fordelingen målt. Andre ganger kan vi regne den ut ved å telle. Kast to terninger, og la $S$ være summen. Det er 36 like sannsynlige utfall. Bare ett av dem gir 2, men seks gir 7. Derfor er det flere sjuere enn toere i verden, uten at noen terning har bestemt seg for det.`,
      { f: fordeling([1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((v, i) => [i + 2, v / 36]), { b: 460, des: 3, xnavn: "s", merk: k => k >= 10 }), t: D`Fordelingen til summen av to terninger. De oransje stolpene er $P(S\geq 10)=\frac{6}{36}=\frac{1}{6}$.` },
      { eks: D`I et spill kaster du to terninger og beholder den høyeste. La $M$ være det høyeste tallet. Finn fordelingen til $M$.`, navn: "Den høyeste av to", los: [
        D`Det er lettere å finne $P(M\leq m)$ først. At den høyeste er høyst $m$, betyr at *begge* er høyst $m$: $P(M\leq m)=\left(\frac{m}{6}\right)^2=\frac{m^2}{36}$.`,
        D`$P(M=m)=P(M\leq m)-P(M\leq m-1)=\frac{m^2-(m-1)^2}{36}=\frac{2m-1}{36}$`,
        { t: "Sett inn:", f: tabell([[D`$m$`, "1", "2", "3", "4", "5", "6"], [D`$P(M=m)$`, D`$\frac{1}{36}$`, D`$\frac{3}{36}$`, D`$\frac{5}{36}$`, D`$\frac{7}{36}$`, D`$\frac{9}{36}$`, D`$\frac{11}{36}$`]]) },
        D`Kontroll: $1+3+5+7+9+11=36$. Sannsynligheten for å få en sekser som den høyeste er nesten en tredel.`] },
      D`Trikset i eksemplet er verdt å huske. $P(X\leq x)$ kalles en **kumulativ** sannsynlighet. Når du kjenner den, finner du enkeltverdiene som en differanse. Tabeller, kalkulatorer og regneark gir ofte de kumulative tallene, og du får bruk for det i neste kapittel.

      Da må du oversette fra norsk til ulikheter, og det er der de fleste poengene forsvinner. Ord som «minst», «høyst», «færre» og «flere» ser uskyldige ut, men flytter grensen med én. Et godt råd er å skrive opp hvilke tall som er *med*. Skal $X$ være minst 3, er 3, 4, 5 og oppover med. Resten, 0, 1 og 2, er altså $X\leq 2$.`,
      { tab: [["Det står …", "Du regner …"], ["høyst 3", D`$P(X\leq 3)$`], ["færre enn 3", D`$P(X\leq 2)$`], ["minst 3", D`$1-P(X\leq 2)$`], ["flere enn 3", D`$1-P(X\leq 3)$`], ["fra og med 3 til og med 5", D`$P(X\leq 5)-P(X\leq 2)$`]], t: "Når X bare kan være hele tall" },
      { feil: D`La $X$ være «rød kule».`, rett: D`«Rød kule» er en *hendelse*, ikke et tall. En stokastisk variabel må ha tallverdier: «La $X$ være *antall* røde kuler.» Skriv alltid den setningen først. Den er verdt poeng, og den gjør resten lettere.` },
      { tenk: "Hvorfor kan ikke Ylva bruke sin fordeling fra vinteren til å si noe sikkert om hvor lenge gjestene blir i juli?", svar: "Fordelingen er laget av målinger, og den forutsetter at gjestene oppfører seg som før. I juli er det andre folk i byen, og solen skinner lenger. Modellen er god så lenge situasjonen den er målt i, varer." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$P(X=0)=0,2$, $P(X=1)=0,5$ og $P(X=2)=a$. $X$ kan ikke få andre verdier. Finn $a$ og $P(X\geq 1)$.`, svar: D`$a=0,3$ og $P(X\geq 1)=0,8$` },
      { grad: 2, sp: UTEN + D`To mynter kastes. La $X$ være antall kron. Sett opp fordelingen.`, svar: D`$P(X=0)=\frac{1}{4}$, $P(X=1)=\frac{1}{2}$, $P(X=2)=\frac{1}{4}$` },
      { grad: 3, sp: UTEN + D`To terninger kastes. La $D$ være forskjellen mellom det høyeste og det laveste tallet. Finn fordelingen til $D$. Hvilken forskjell er vanligst?`, svar: D`$P(D=0)=\frac{6}{36}$, og for $d=1, \ldots, 5$ er $P(D=d)=\frac{2(6-d)}{36}$: $\frac{10}{36}, \frac{8}{36}, \frac{6}{36}, \frac{4}{36}, \frac{2}{36}$. Forskjellen 1 er vanligst.` },
      { grad: 4, sp: UTEN + D`$P(X=x)=\frac{c}{x}$ for $x=1, 2, 3, 4$. Bestem $c$, og finn $P(X\geq 2)$.`, svar: D`$c\left(1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}\right)=\frac{25c}{12}=1$ gir $c=\frac{12}{25}$. $P(X\geq 2)=1-\frac{12}{25}=\frac{13}{25}$` },
      { grad: 5, sp: UTEN + D`Du kaster en terning til du får en sekser. La $X$ være antall kast. Finn $P(X=n)$ og $P(X>n)$. Vis at $P(X>m+n\mid X>m)=P(X>n)$, og forklar med ord hva det betyr.`, svar: D`$P(X=n)=\left(\frac{5}{6}\right)^{n-1}\cdot\frac{1}{6}$ og $P(X>n)=\left(\frac{5}{6}\right)^n$. $\frac{(5/6)^{m+n}}{(5/6)^m}=\left(\frac{5}{6}\right)^n$. Har du ventet i $m$ kast, er ventetiden videre like lang som om du begynte nå. Terningen har ingen hukommelse.` }
    ] },
/* ---------------------------------------------------------------- 11D */
  { navn: "I det lange løp", ferd: ["m12-forventningsverdi"], antall: [1, 1, 2, 1, 0], inn: [
      D`Kunne Ylva oppsummere fordelingen over hvor lenge gjestene blir, med ett eneste tall? Tenk deg 1000 gjester. Omtrent 300 blir én time, 400 blir to, 200 blir tre og 100 blir fire. Til sammen er det $300+800+600+400=2\,100$ timer, altså 2,1 timer i snitt. Vi kan hoppe over de 1000 gjestene og regne rett med sannsynlighetene.`,
      { regel: D`**Forventningsverdien** til $X$ er

        $$E(X)=x_1\cdot P(X=x_1)+x_2\cdot P(X=x_2)+\ldots+x_n\cdot P(X=x_n)$$

        Det er gjennomsnittet i det lange løp. At gjennomsnittet av mange uavhengige forsøk nærmer seg $E(X)$, kalles **store talls lov**.

        For konstanter $a$ og $b$ er $E(aX+b)=a\cdot E(X)+b$.`, navn: "Forventningsverdi" },
      D`For gjestene er $E(X)=1\cdot 0,3+2\cdot 0,4+3\cdot 0,2+4\cdot 0,1=2,1$. Ingen blir i 2,1 hele timer. Forventningsverdien er ikke det du skal *forvente* neste gang. Navnet er litt uheldig. Den forteller hva du kan regne med når det skjer mange ganger.`,
      { eks: "Før jul hang det en plakat på kafeen: «Fire seksere i ett kast, og kvelden er gratis!» En kveld er verdt omtrent 180 kr. Hver gjest får ett kast. Hva koster tilbudet i snitt per kast?", navn: "Gratis kveld", los: [
        D`$P(\text{fire seksere})=\left(\frac{1}{6}\right)^4=\frac{1}{1296}$`,
        D`La $X$ være kostnaden for ett kast: 180 kr med sannsynligheten $\frac{1}{1296}$, ellers 0.`,
        D`$E(X)=180\cdot\frac{1}{1296}+0\approx 0,14$ kr.`,
        D`Fjorten øre. Plakaten var billig reklame, og sannheten er at nesten ingen vinner. Kommer det 500 kast, venter vi $\frac{500}{1296}\approx 0,39$ gratiskvelder. Hvor sannsynlig er det at det blir minst én? Det regner vi ut i kapittel 12.`] },
      D`### Når det koster å være med
      Et spill om penger er **rettferdig** når forventet *netto* gevinst er null. Ingen pengespill som drives av et selskap, er det, og det kan de ikke være. Selskapet skal ha dekket utgiftene og ha noe igjen.`,
      { eks: "I europeisk rulett er det 37 felter: 18 røde, 18 svarte og ett grønt. Setter du 100 kr på rødt, vinner du 100 kr hvis det blir rødt. Ellers taper du innsatsen. Finn forventet gevinst.", navn: "Det ene grønne feltet", los: [
        D`Netto gevinst $X$ er 100 med sannsynligheten $\frac{18}{37}$ og $-100$ med sannsynligheten $\frac{19}{37}$.`,
        D`$E(X)=100\cdot\frac{18}{37}-100\cdot\frac{19}{37}=-\frac{100}{37}\approx -2,70$ kr.`,
        D`I snitt taper du 2,70 kr for hver hundrelapp du setter på bordet. Det høres lite ut. Men spiller du 100 kr om gangen, 60 ganger i timen, i fire timer, er forventet tap $240\cdot 2,70\approx 650$ kr.`] },
      { f: graf({ x: [-3.2, 32], y: [-1750, 420], steg: 5, stegY: 500, h: 290, tallvis: false, xnavn: "", ynavn: "kr", f: [{ f: x => -100 * 10 / 37 * x, fra: 0, til: 30, stiplet: true, farge: "rod" }] }, M => RUL.map((l, i) => `<path d="${l.map((v, j) => (j ? "L" : "M") + n1(M.X(j)) + " " + n1(M.Y(v))).join("")}" fill="none" stroke="${FARGE[["bla", "oransje", "gronn", "lilla", "turkis"][i]]}" stroke-width="2.2"/>`).join("") + [-1500, -1000, -500].map(v => F.tx(M.X(0) - 6, M.Y(v) + 5, tall(v), { s: 13, a: "end" })).join("") + tx(M.X(31.5), M.Y(0) - 9, "3000 spill", { s: 14, a: "end" })), t: "Fem spillere setter 10 kr på rødt 3000 ganger (simulert). Den stiplede linja er forventningsverdien. Saldoen er tegnet for hvert hundrede spill. Etter noen hundre spill lå to av dem litt foran, men det varte ikke." },
      D`Se på figuren. Etter noen hundre spill ligger enkelte i pluss, og det er de som forteller om det etterpå. Etter 3000 spill ligger alle i minus. Linja *huset vinner i lengden* er ikke et slagord, men en konsekvens av store talls lov. Huset spiller nemlig mange tusen spill hver dag. For dem er det lange løp nådd før lunsj.

      Slik er det med alt pengespill. I Lotto går omtrent halvparten av innsatsen tilbake til spillerne som premier (Store norske leksikon, 2024). Forventet tap er altså rundt 50 kr for hver hundrelapp. Resten går til drift og gode formål. Ingen måte å velge tall på, og ingen måte å øke innsatsen på, kan gjøre en negativ forventningsverdi positiv. Automater og nettspill er i tillegg laget for at du skal spille *lenge*, og det er da forventningsverdien får virke.`,
      { visste: "Blir spill et problem for deg eller noen du er glad i, kan du ringe Hjelpelinjen på 800 800 40 eller chatte på hjelpelinjen.no. Du kan være anonym, og de snakker også med pårørende." },
      { eks: "En mobil til 6 000 kr blir ødelagt i løpet av et år med sannsynligheten 0,08. En forsikring koster 700 kr i året og har en egenandel på 1 000 kr. Hva er forventet utgift med og uten forsikring? Er det dumt å forsikre seg?", navn: "Den omvendte rouletten", los: [
        D`Uten: $E=6000\cdot 0,08=480$ kr.`,
        D`Med: $700+1000\cdot 0,08=780$ kr.`,
        D`I snitt koster forsikringen 300 kr ekstra i året. Den som kan betale en ny mobil uten å merke det, bør la være.`,
        D`For den som *ikke* har råd til å tape 6 000 kr, kan 300 kr være en rimelig pris for å slippe å bekymre seg. Derfor forsikrer nesten alle huset sitt. Forventningsverdien er lik for alle. Hva et stort tap betyr, er det ikke.`] },
      { feil: "Forventningsverdien er positiv, så jeg bør si ja.", rett: "Det gjelder hvis du får gjøre det *mange* ganger og tåler tapene underveis. Får du bare prøve én gang, må du også spørre hva som er det verste som kan skje, og om du kan leve med det. Mer om det i siste kapittel." }
    ], oppg: [
      { grad: 1, sp: UTEN + "Finn forventningsverdien til antall øyne på en terning.", svar: D`$\frac{1+2+3+4+5+6}{6}=3,5$` },
      { grad: 2, sp: UTEN + "En skoleklasse selger 500 lodd à 20 kr. Det er én gevinst på 3 000 kr, fem på 200 kr og tjue på 50 kr. Finn forventet netto gevinst for ett lodd.", svar: D`Forventet premie: $\frac{3000+1000+1000}{500}=10$ kr. Netto: $-10$ kr. Halvparten går til klassen.` },
      { grad: 2, sp: UTEN + D`$E(X)=4$. Finn $E(3X-5)$ og $E(10-X)$.`, svar: "7 og 6" },
      { grad: 3, sp: MED + "Du skal betale for å kaste to terninger. Blir begge seksere, får du 100 kr. Blir nøyaktig én sekser, får du 10 kr. Hva må det koste for at spillet skal være rettferdig?", svar: D`$100\cdot\frac{1}{36}+10\cdot\frac{10}{36}=\frac{200}{36}\approx 5,56$ kr` },
      { grad: 4, sp: UTEN + "Du kaster en terning og får like mange kroner som øyne. Du kan velge å kaste om igjen én gang, men da må du beholde det andre kastet. Når bør du kaste om, og hva er forventet gevinst med beste strategi?", svar: D`Et nytt kast gir 3,5 i snitt. Kast om ved 1, 2 og 3. $E=\frac{4+5+6}{6}+\frac{3}{6}\cdot 3,5=2,5+1,75=4,25$ kr` },
      { grad: 5, sp: MED + "En spiller dobler innsatsen hver gang hun taper på rødt i rulett: 10, 20, 40 … kr, og stopper når hun vinner. Hun har 1 270 kr. Hvor mange ganger kan hun tape på rad? Hvor mye er hun oppe når hun vinner? Finn sannsynligheten for å tape alt og forventet gevinst. Hvorfor virker ikke systemet?", svar: D`$10+20+\ldots+640=1270$: sju tap. Vinner hun, er hun alltid 10 kr oppe. $P(\text{tap})=\left(\frac{19}{37}\right)^7\approx 0,009416$. $E\approx 10\cdot 0,990584-1270\cdot 0,009416\approx -2,05$ kr. Hun bytter mange små gevinster mot et sjeldent, stort tap, og summen er fortsatt negativ. Alle innsatsene har negativ forventning, og da får summen det også.` }
    ] },
/* ---------------------------------------------------------------- 11E */
  { navn: "Test deg selv", km: "KM3133 KM3137", inn: [
      D`Sannsynlighet er den delen av faget der magefølelsen tar oftest feil. Det gjelder også leger, dommere og matematikklærere. Hjelpen er nesten alltid å gjøre situasjonen mer konkret: Tegn et tre, tenk på 1000 personer, eller skriv opp utfallene. Her er de vanligste fellene, og hva du gjør med dem.`,
      { tab: [["Fella", "Motgiften"], [D`Bytte om $P(A\mid B)$ og $P(B\mid A)$`, "Spør hvilken gruppe du deler på."], ["Glemme grunnfrekvensen", "Tenk på 1000."], ["Gange når hendelsene er avhengige", D`$P(A\cap B)=P(A)\cdot P(B\mid A)$`], ["Tro at terningen husker", "Uavhengig er uavhengig."], ["Regne ulike utfall som like sannsynlige", "Skriv opp de like sannsynlige først."], [D`Tro at $E(X)$ er det vanligste utfallet`, "Det er et gjennomsnitt i det lange løp."]], t: "Seks feller" },
      { eks: "En kommune vurderer en omstridt sykkelvei. 45 prosent av innbyggerne er under 40 år. Av dem er 70 prosent for. Av de andre er 40 prosent for. En tilfeldig innbygger er for. Hva er sannsynligheten for at personen er under 40? Tre tilfeldige innbyggere spørres. Hva er sannsynligheten for at minst én er for?", navn: "To spørsmål, to verktøy", los: [
        D`Tenk på 1000: 450 er under 40, og 315 av dem er for. 550 er 40 eller eldre, og 220 av dem er for. For i alt: $535$.`,
        D`$P(\text{under 40}\mid\text{for})=\frac{315}{535}\approx 0,59$. Andelen er større blant dem som er for, enn i hele befolkningen (0,45).`,
        D`$P(\text{for})=0,535$. Kommunen er så stor at vi kan regne de tre som uavhengige.`,
        D`Minst én: $1-0,465^3\approx 0,899$.`] },
      { f: tusen("1000 | innbyggere", [["under 40 år", 450, [["for", 315], ["ikke for", 135]]], ["40 år og eldre", 550, [["for", 220], ["ikke for", 330]]]], { merk: [0, 2] }), t: "Sykkelveien. De gule rutene er alle som er for." },
      D`### Hva betyr egentlig 70 prosent?
      At en terning gir sekser med sannsynligheten $\frac{1}{6}$, kan vi kontrollere ved å kaste mange ganger. Men hva betyr det at det er 70 prosent sjanse for regn i morgen? Det blir jo bare én morgendag. En rimelig tolkning er at blant alle dagene der meteorologen sier 70 prosent, regner det på omtrent sju av ti. Du kan ikke si at varselet var feil fordi det ble sol. Du må se på mange varsler for å vurdere det.

      Det samme gjelder når noen gir et foretak 60 prosent sjanse for å lykkes, eller en operasjon 95. Tallet handler om alle de lignende tilfellene. For den det gjelder, er det enten eller.

      Derfor kan også to fornuftige mennesker være uenige om en sannsynlighet uten at den ene regner feil. De har kanskje valgt ulike grupper å sammenligne med. Er en ny kafé lik alle nye bedrifter, eller lik andre kafeer i små byer? Når du møter et slikt tall, er det lurt å spørre: Sannsynligheten for *hva*, blant *hvilke*, og hvem har talt dem?

      ### Vekta på kjøkkenet
      Kasim beholdt vekta. Han regnet ut at den sparte ham for å telle brikkene i 260 esker hver gang, mot at han i snitt overså én. Ni esker fikk reservebrikker fra andre spill eller fikk en ny terning. To ble tatt ut av hylla. Brikkene ingen kjente igjen, la de i en gammel skoeske under disken, sammen med de andre.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$P(A)=0,4$, $P(B)=0,5$ og $P(A\cap B)=0,2$. Er $A$ og $B$ uavhengige?`, svar: D`Ja, for $0,4\cdot 0,5=0,2$.` },
      { grad: 2, sp: UTEN + D`En lykkehjul gir 0, 10 eller 50 kr med sannsynlighetene 0,7, 0,2 og 0,1. Finn $E(X)$. Er det lurt å betale 10 kr for å snurre?`.replace("En lykkehjul", "Et lykkehjul"), svar: D`$E(X)=7$ kr. Nei, i snitt taper du 3 kr.` },
      { grad: 3, sp: MED + "Av alle ansatte i en bedrift er 30 prosent kvinner. 20 prosent av kvinnene og 10 prosent av mennene er ledere. Hvor stor del av lederne er kvinner? Er «kvinne» og «leder» uavhengige?", svar: D`$\frac{0,3\cdot 0,2}{0,3\cdot 0,2+0,7\cdot 0,1}=\frac{0,06}{0,13}\approx 0,46$. Nei, for 0,46 er ikke 0,30.` },
      { grad: 3, sp: UTEN + D`En pose har to røde og tre blå kuler. Du trekker én og én *uten* å legge tilbake, til du får en rød. La $X$ være antall trekninger. Finn fordelingen og $E(X)$.`, svar: D`$P(X=1)=\frac{2}{5}$, $P(X=2)=\frac{3}{5}\cdot\frac{2}{4}=\frac{3}{10}$, $P(X=3)=\frac{3}{5}\cdot\frac{2}{4}\cdot\frac{2}{3}=\frac{1}{5}$, $P(X=4)=\frac{1}{10}$. $E(X)=0,4+0,6+0,6+0,4=2$` },
      { grad: 4, sp: MED + D`En nettbutikk taper 400 kr hver gang en kunde betaler med et stjålet kort. Det skjer i 0,5 prosent av kjøpene. Et kontrollprogram stopper 80 prosent av dem, men stopper også 3 prosent av de ekte kjøpene, som ellers ville gitt 60 kr i fortjeneste. Lønner programmet seg?`, svar: D`Per kjøp: Spart $400\cdot 0,005\cdot 0,8=1,60$ kr. Tapt $60\cdot 0,995\cdot 0,03\approx 1,79$ kr. Nei, ikke hvis alle som blir stoppet, gir opp. Klarer 11 prosent eller flere av dem å fullføre likevel, går det omtrent opp.` },
      { grad: 5, sp: UTEN + D`La $X$ være et helt tall fra 0 til $n$. Vis at $E(X)=P(X\geq 1)+P(X\geq 2)+\ldots+P(X\geq n)$, og bruk det til å finne $E(M)$ for den høyeste av to terninger.`, svar: D`$P(X=k)$ er med i leddene $P(X\geq 1), \ldots, P(X\geq k)$, altså $k$ ganger. Summen blir $\sum k\cdot P(X=k)=E(X)$. For $M$: $P(M\geq m)=1-\frac{(m-1)^2}{36}$, så $E(M)=6-\frac{0+1+4+9+16+25}{36}=6-\frac{55}{36}=\frac{161}{36}\approx 4,47$.` }
    ] }
  ],
  sam: [
    D`$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$. Det som står bak streken, er gruppen du deler på.`,
    D`Uavhengige: $P(A\cap B)=P(A)\cdot P(B)$. Ellers: $P(A\cap B)=P(B)\cdot P(A\mid B)$.`,
    "Skal du snu en betinget sannsynlighet, tenk på 1000. Er det du leter etter, sjeldent, blir de fleste utslagene falske.",
    "En stokastisk variabel er et tall som tilfeldigheten bestemmer. Sannsynlighetene i fordelingen har summen 1.",
    D`$E(X)$ er summen av verdi ganger sannsynlighet: gjennomsnittet i det lange løp. $E(aX+b)=aE(X)+b$.`,
    "Pengespill har negativ forventningsverdi. Huset vinner i lengden."
  ],
  samf: tusen("1000 | i alt", [["A", 100, [["B", 80], ["ikke B", 20]]], ["ikke A", 900, [["B", 90], ["ikke B", 810]]]], { merk: [0, 2] }).replace(/<\/svg>\s*$/, F.tx(220, 232, "P(B | A) = 80 av 100 = 0,80", { s: 15.5 }) + F.tx(220, 256, "P(A | B) = 80 av 170 ≈ 0,47", { s: 15.5 }) + "</svg>").replace(/viewBox="0 0 440 208"/, 'viewBox="0 0 440 268"')
}
])];
}
