/* Matte 8, kapittel 5: Regneuttrykk og formler. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Regneuttrykk og formler", laer: [
    "Lage uttrykk fra virkelige situasjoner, og si hva hvert ledd betyr",
    "Trekke sammen ledd og løse opp parenteser",
    "Sette tall inn i en formel, og snu formelen når du trenger noe annet",
    "Bruke formler i et regneark"],
  inn: [D`I uke 11 ringer det første telefonene. En familie vil leie hallen til bursdag. Et kor vil øve før konsert. En forening vil ha møte. Alle spør om det samme: Hva koster det?

    Idris har svart tre ulike ting på tre samtaler. Han trenger en regel som gir et svar uansett hvor lenge folk vil bli. Etter en times diskusjon skriver Marte på tavla: *400 kroner for å låse opp og vaske, og 250 kroner per time.*

    Det er alt som trengs. Nå mangler de bare å skrive det så kort at det får plass i et regneark.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Fra situasjon til uttrykk", ferd: ["m8-lageuttrykk"], antall: 1, inn: [
      D`Regn ut prisen for noen konkrete utleier først, og skriv hele regnestykket, ikke bare svaret:`,
      { tab: [["Timer", "Regnestykke", "Pris"], ["2", D`$250\cdot 2+400$`, "900 kr"], ["3", D`$250\cdot 3+400$`, "1150 kr"], ["5", D`$250\cdot 5+400$`, "1650 kr"], ["$t$", D`$250\cdot t+400$`, "?"]], t: "Bare ett tall skifter fra linje til linje. Det får en bokstav." },
      D`Antall timer skifter. Vi kaller det $t$. En bokstav som kan stå for ulike tall, heter en **variabel**. 400 er det samme uansett hvor lenge leietakeren blir, og kalles en **konstant**. $250t+400$ er et **uttrykk**. Gangetegnet mellom et tall og en bokstav pleier vi å sløyfe, så $250\cdot t$ skrives $250t$.

      Uttrykket har to **ledd**, og begge betyr noe: $250t$ er betalingen for tiden, og 400 er betalingen for å få døra opp. Kan du ikke si hva et ledd betyr, er det sannsynligvis feil.`,
      { f: maskin("5", "250 · 5 + 400", "1650"), t: "Uttrykket er en maskin: Et antall timer inn, en pris ut." },
      { eks: D`Medlemskapet koster 120 kr per hallår. I kafeen koster toast 25 kr. Skriv et uttrykk for det et medlem betaler på ett år med $n$ toaster. Hva blir det for 14 toaster?`, los: [
        D`Kontingenten er lik for alle: 120. Toastene koster 25 for hver: $25n$.`,
        D`Uttrykket er $25n+120$.`,
        D`For $n=14$: $25\cdot 14+120=350+120=470$ kr.`] },
      D`### En bokstav er et tall, ikke en ting
      Koster et eple $e$ kroner, er $3e$ ikke «tre epler». Det er *prisen* for tre epler. Koster en banan $b$ kroner, er $3e+2b$ prisen for tre epler og to bananer. Med $e=6$ og $b=4$ blir det $18+8=26$ kr. Bokstaven står alltid for et tall, og derfor bør du skrive ned hva slags tall det er før du begynner: «La $t$ være antall timer.»`,
      { regel: D`1. Regn ut to eller tre konkrete tilfeller, og skriv regnestykkene helt ut.
        2. Finn tallet som skifter. Gi det en bokstav, og skriv hva bokstaven betyr.
        3. Skriv uttrykket.
        4. Prøv det på et tilfelle du kan regne ut på en annen måte.`, navn: "Å lage et uttrykk" },
      { eks: D`Et lydanlegg kan leies for 90 kr per time, men de to første timene er gratis. Skriv et uttrykk for prisen for $x$ timer.`, los: [
        D`5 timer: betal for $5-2=3$ timer, altså $90\cdot(5-2)=270$ kr.`,
        D`8 timer: $90\cdot(8-2)=540$ kr.`,
        D`$x$ timer: $90(x-2)$. Parentesen må være med, for det er *hele* det reduserte timetallet som skal ganges med 90.`,
        D`Uttrykket gjelder bare når $x$ er 2 eller mer. For $x=1$ gir det $-90$, og ingen betaler deg for å låne anlegget.`] },
      { feil: D`$90x-2$ er prisen når de to første timene er gratis.`, rett: D`Det uttrykket trekker fra 2 *kroner*, ikke 2 timer. Prøv med 5 timer: $90\cdot 5-2=448$, mens riktig pris er 270 kr. Kontrollen med et enkelt tall tar ti sekunder og finner feilen med en gang.` },
      { eks: D`I uke 11 har hallen $m$ medlemmer. Skriv uttrykk for: dobbelt så mange, 12 færre, en tredel av medlemmene, og tre ganger så mange pluss 5.`, los: [
        D`Dobbelt så mange: $2m$. 12 færre: $m-12$.`,
        D`En tredel: $\frac{m}{3}$ (eller $\frac{1}{3}m$, det er det samme).`,
        D`Tre ganger så mange pluss 5: $3m+5$. Hadde det stått «tre ganger så mange som 5 mer enn $m$», ville det vært $3(m+5)$.`] },
      { tenk: D`Hva kan uttrykket $1000-45x$ handle om? Finn på en situasjon. Hva betyr hvert ledd, og for hvilke $x$ gir det mening?`, svar: D`For eksempel: Du har 1000 kr og bruker 45 kr hver dag. $x$ er antall dager, og uttrykket er det du har igjen. Det gir mening så lenge $x$ er et helt tall fra 0 til 22, for $45\cdot 22=990$, og på dag 23 er det ikke nok penger.` }
    ], oppg: [
      O(1, abc(D`Skriv et uttrykk.`, "Prisen for $x$ boller til 15 kr", "Alderen til en som er 4 år eldre enn $a$ år", "Lengden på hver bit når et tau på $m$ meter deles i fem like biter"), svar("$15x$", "$a+4$", D`$\frac{m}{5}$`)),
      O(1, abc(D`Regn ut verdien av $4x-7$ når`, "$x=5$", "$x=2$", "$x=0$"), svar("13", "1", "$-7$")),
      O(2, D`En drosje koster 60 kr i oppstart og 18 kr per kilometer. Skriv et uttrykk for prisen for $k$ kilometer, og si hva hvert ledd betyr. Hva koster en tur på 12 km?`, D`$18k+60$. $18k$ er betalingen for kjørelengden, og 60 er det du betaler uansett. 12 km: $216+60=276$ kr.`),
      O(2, D`Hva betyr $2v+3b$ når en voksenbillett koster $v$ kroner og en barnebillett $b$ kroner? Regn det ut når $v=140$ og $b=80$.`, D`Prisen for to voksne og tre barn. $280+240=520$ kr.`),
      O(3, D`En treningsavtale koster 299 kr per måned, men den første måneden er gratis. I tillegg betaler du 200 kr for et kort. Skriv et uttrykk for det du har betalt etter $m$ måneder. Hvilke verdier av $m$ passer uttrykket for?`, D`$299(m-1)+200$. Det passer for $m=1$ og oppover, og $m$ må være et helt tall.`),
      O(3, D`Uttrykket $30-2x$ er lengden på et stykke tau i meter. Finn på hva $x$ kan være, og hvilke verdier det kan ha.`, D`For eksempel: Du klipper av $x$ biter på 2 m fra et tau på 30 m. $x$ må være et helt tall fra 0 til 15.`),
      O(4, D`Et rektangel har kortside $x$ meter, og langsiden er 3 meter lengre. Skriv et uttrykk for omkretsen og ett for arealet. Regn ut begge når $x=6$, og kontroller ved å tegne.`, D`Omkrets: $2x+2(x+3)=4x+6$. Areal: $x(x+3)$. For $x=6$: 30 m og $6\cdot 9=54$ m².`),
      O(4, D`Noen venner deler en regning på 1200 kr likt, og hver av dem betaler i tillegg 35 kr for sin egen drikke. Tre elever skal skrive et uttrykk for hva *hver person* betaler når de er $n$ personer. De skriver $\;1200+35n$, $\;\frac{1200}{n}+35$ og $\frac{1200+35}{n}$. Hvem har rett? Hva svarer de to andre uttrykkene på?`, D`Det andre er riktig. Det første er det alle betaler til sammen, med drikke. Det tredje deler prisen for én eneste drikke på alle, og passer ikke med situasjonen.`),
      O(5, D`Et uttrykk gir 11 når $x=2$ og 23 når $x=5$. Finn et uttrykk på formen $ax+b$ som passer. Finn så ett til som ikke er på den formen.`, D`Når $x$ øker med 3, øker svaret med 12, altså 4 per steg: $4x+3$. Et annet er for eksempel $4x+3+(x-2)(x-5)$, for det siste leddet er null både for $x=2$ og for $x=5$.`),
      O(5, D`Lag en prisliste for en tjeneste du kunne tilbudt, med en fast del, en del som avhenger av tiden, og en rabatt som starter etter en viss tid. Skriv uttrykkene som trengs, og forklar når hvert av dem gjelder.`, D`Åpen oppgave. For eksempel hundelufting: $50+80t$ for opp til 3 timer, og $50+80\cdot 3+60(t-3)$ når $t$ er over 3. Kontroller at de to uttrykkene gir samme pris for $t=3$, så det ikke lønner seg å jukse på grensen.`)
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Regne med bokstaver", ferd: ["m8-uttrykk"], antall: [1, 1, 1, 1, 0], inn: [
      D`En fredag er hallen leid ut to ganger: først til koret i $t$ timer, så til foreningen like lenge. Prisen er $250t+400+250t+400$. Det ser langt ut, men kan skrives mye kortere.

      $250t$ er 250 ganger et tall, og $250t$ en gang til er til sammen $500t$. $400+400=800$. Altså $500t+800$. Vi har **trukket sammen** ledd av samme slag.`,
      { f: stang([{ navn: "3x + 2x", d: [[1, "x", "bla"], [1, "x", "bla"], [1, "x", "bla"], [1, "x", "oransje"], [1, "x", "oransje"]] }, { navn: "5x", d: [[5, "5x", "bla"]] }], { b: 420 }), t: D`$3x+2x=(x+x+x)+(x+x)=5x$` },
      D`Grunnen er den distributive loven, lest baklengs. $3x+2x$ har $x$ som felles faktor, og $(3+2)\cdot x=5x$. Det gjelder bare når bokstavdelen er helt lik. $3x+4$ kan ikke trekkes sammen, for 4 er ikke ganget med $x$. $3x+2y$ kan heller ikke, og $x$ og $x^2$ er også ulike slag: $x$ er en lengde, $x^2$ er et areal.`,
      { eks: D`Trekk sammen $7x+5-2x+3y-9+y$.`, los: [
        D`Finn leddene som hører sammen. **Fortegnet foran leddet følger med:** $7x$ og $-2x$, $\;3y$ og $+y$, $\;5$ og $-9$.`,
        D`$7x-2x=5x$. $\;3y+y=4y$, for $y$ er det samme som $1y$. $\;5-9=-4$.`,
        D`Svaret er $5x+4y-4$. Her er det ingen like ledd igjen, så vi er ferdige.`] },
      D`### Gange inn i en parentes
      Seks grupper leier hver sin kveld på $t$ timer. Prisen er $6(250t+400)$. Hvert ledd i parentesen skal ganges med 6, akkurat som i kapittel 1:`,
      { f: felt([5, 2.4], [2.2], ["1500t", "2400"], { navnB: ["250t", "400"], navnH: ["6"], k: 40, alt: "Rektangel med høyde 6 delt i to: 6 ganger 250t og 6 ganger 400" }), t: D`$6(250t+400)=1500t+2400$` },
      D`### Minus foran parentesen
      Jonatan har 500 kr og kjøper noe til $x$ kroner og en brus til 30 kr. Han har igjen $500-(x+30)$. Han må trekke fra *begge* deler: $500-x-30=470-x$.

      Hadde han hatt en rabattkupong på 30 kr, ville han betalt $x-30$, og hatt igjen $500-(x-30)$. Nå trekker han fra 30 kr for mye hvis han trekker fra hele $x$, så de må legges til igjen: $500-x+30=530-x$. **Alle** leddene i parentesen skifter fortegn.`,
      { regel: D`- **Trekke sammen:** Bare ledd med helt lik bokstavdel. $5x-2x=3x$.
        - **Gange inn:** Hvert ledd i parentesen ganges. $a(b+c)=ab+ac$.
        - **Pluss foran parentesen:** Parentesen kan fjernes uten videre.
        - **Minus foran parentesen:** Alle leddene inni skifter fortegn. $-(a-b)=-a+b$.`, navn: "Regne med bokstaver" },
      { eks: D`Trekk sammen $4(2x-3)-2(x-5)$.`, los: [
        D`Første parentes: $4\cdot 2x-4\cdot 3=8x-12$.`,
        D`Andre parentes ganges med $-2$. $-2\cdot x=-2x$ og $-2\cdot(-5)=+10$.`,
        D`$8x-12-2x+10=6x-2$.`,
        D`**Kontroll med et tall:** Velg $x=3$. Før: $4\cdot(6-3)-2\cdot(3-5)=12+4=16$. Etter: $6\cdot 3-2=16$. Like, så det er nok riktig.`] },
      { feil: D`$10x-(4x-3)=10x-4x-3=6x-3$`, rett: D`Minustegnet gjelder begge leddene. $-(4x-3)=-4x+3$, så svaret er $6x+3$. Prøv med $x=1$: $10-(4-3)=9$. $6+3=9$ stemmer, mens $6-3=3$ ikke gjør det.` },
      D`### Bokstav ganger bokstav
      $x\cdot x=x^2$, og $2x\cdot 3x=6x^2$, for tallene ganges for seg og bokstavene for seg. Ikke bland dette med $x+x=2x$. Er du usikker, setter du inn et tall: For $x=5$ er $x\cdot x=25$ og $x+x=10$.`,
      { eks: D`Runa utvider dansegulvet. Det var $x$ meter på hver side. Nå blir det 3 meter lengre i den ene retningen. Skriv arealet uten parentes, og finn hvor mye større det ble.`, f: felt([3.4, 2], [3.4], ["x²", "3x"], { navnB: ["x", "3"], navnH: ["x"], k: 30, farger: ["bla", "oransje"], alt: "Kvadrat med side x og et rektangel på 3 ganger x ved siden av" }), los: [
        D`Den nye langsiden er $x+3$, så arealet er $x(x+3)$.`,
        D`Gang inn: $x\cdot x+x\cdot 3=x^2+3x$.`,
        D`Gulvet var $x^2$ før. Det har altså blitt $3x$ m² større. Var $x=7$, er det 21 m².`] },
      { tenk: D`Er $2x$ større enn $x$?`, svar: D`Det kommer an på $x$. Er $x$ positivt, ja. Er $x=0$, er de like. Er $x$ negativt, for eksempel $-3$, er $2x=-6$ mindre enn $x$. En bokstav kan stå for alle slags tall så lenge ingen har sagt noe annet.` }
    ], oppg: [
      O(1, abc(D`Trekk sammen.`, "$4a+3a$", "$9x-x$", "$5b+2+b+6$", "$7y-3-7y$"), svar("$7a$", "$8x$", "$6b+8$", "$-3$")),
      O(1, abc(D`Gang inn i parentesen.`, "$3(x+5)$", "$2(4a-1)$", "$x(x+2)$"), svar("$3x+15$", "$8a-2$", "$x^2+2x$")),
      O(2, abc(D`Trekk sammen så mye som mulig.`, "$6x+4y-2x+y$", "$8-(a+3)$", "$5n-(2n-7)$"), svar("$4x+5y$", "$5-a$", "$3n+7$")),
      O(2, abc(D`Løs opp parentesene, og trekk sammen.`, "$2(x+3)+4(x-1)$", "$5(2a-1)-3a$", "$3(b+2)-(b-4)$"), svar("$6x+2$", "$7a-5$", "$2b+10$")),
      O(3, D`Finn feilen, og rett den: $\;6x-2(x-4)=6x-2x-8=4x-8$. Vis med et tall for $x$ at $4x-8$ er galt.`, D`$-2\cdot(-4)=+8$, så svaret er $4x+8$. For $x=0$ er uttrykket $-2\cdot(-4)=8$, mens $4x-8$ gir $-8$.`),
      O(3, abc(D`Hva skal stå i ruta?`, "$□(x+4)=5x+20$", "$3(□-2)=12a-6$", "$8x-(3x+□)=5x-9$"), svar("5", "$4a$", "9")),
      O(4, D`I en tallmur er hver stein summen av de to under. Nederst står $x$, $\;x+2$ og $\;3$. Hva står øverst? Hva må $x$ være for at det øverste tallet skal bli 25?`, D`Andre rad: $2x+2$ og $x+5$. Øverst: $3x+7$. $3x+7=25$ gir $x=6$.`),
      O(4, abc(D`Er uttrykkene like for alle verdier av $x$? Begrunn med utregning, eller finn et tall som viser forskjellen.`, "$2(x+3)$ og $2x+3$", "$\\frac{6x+9}{3}$ og $2x+3$", "$(x+1)^2$ og $x^2+1$"), svar("Nei. For $x=0$ er de 6 og 3.", "Ja. Begge leddene i telleren deles på 3.", "Nei. For $x=1$ er de 4 og 2. Riktig er $x^2+2x+1$, som du ser hvis du tegner et kvadrat med side $x+1$ og deler det i fire.")),
      O(5, D`Lag et uttrykk med minst én parentes og et minustegn foran den, som blir $x+10$ når det er trukket sammen. Lag så ett som blir 0 uansett hva $x$ er.`, D`For eksempel: $3x+4-(2x-6)=x+10$, og $2(x+3)-(2x+6)=0$.`),
      O(5, D`Et kvadrat i kalenderen består av fire datoer: $n$, $n+1$, $n+7$ og $n+8$. Gang de to på skrå med hverandre, altså $(n+1)(n+7)$ og $n(n+8)$, og trekk det minste fra det største. Prøv med to ulike steder i kalenderen. Vis med bokstaver at svaret alltid er 7.`, D`$(n+1)(n+7)=n^2+7n+n+7=n^2+8n+7$, og $n(n+8)=n^2+8n$. Forskjellen er 7.`)
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Formler", ferd: ["m8-formler"], antall: [1, 0, 1, 1, 0], inn: [
      D`Når et uttrykk får et navn og et likhetstegn, blir det en **formel**. $K=250t+400$ sier hvordan prisen $K$ i kroner henger sammen med tiden $t$ i timer. En formel er en oppskrift som alltid virker, så lenge du putter inn riktig slags tall.

      Du kjenner flere fra før: $A=l\cdot b$ for arealet av et rektangel, og $s=v\cdot t$, som sier at strekning er fart ganger tid.`,
      { eks: D`Koret skal øve fra 17.30 til 20.15. Hva koster det?`, los: [
        D`Fra 17.30 til 20.15 er det 2 timer og 45 minutter. Formelen vil ha **timer**, ikke timer og minutter.`,
        D`45 minutter er $\frac{45}{60}=0,75$ timer. Altså er $t=2,75$.`,
        D`$K=250\cdot 2,75+400=687,50+400=1087,50$ kr.`] },
      { feil: D`2 timer og 45 minutter er 2,45 timer.`, rett: D`En time har 60 minutter, ikke 100. Del minuttene på 60: $45:60=0,75$. Da blir det 2,75 timer. 30 minutter er 0,5 timer, 15 er 0,25 og 6 minutter er 0,1.` },
      D`### Snu formelen
      En leietaker har 2000 kr. Hvor lenge kan hen leie? Nå er $K$ kjent og $t$ ukjent. Vi kan prøve oss fram, eller vi kan snu formelen én gang for alle, så $t$ står alene. Da gjør vi det samme på begge sider av likhetstegnet, for da er sidene fortsatt like.`,
      { f: F.steg([[D`K=250t+400`, "vi vil ha t alene"], [D`K-400=250t`, "trekk fra 400 på begge sider"], [D`\frac{K-400}{250}=t`, "del begge sidene på 250"]]) },
      D`$t=\frac{2000-400}{250}=\frac{1600}{250}=6,4$ timer, altså 6 timer og 24 minutter. Legg merke til rekkefølgen: Formelen ganger først og legger til etterpå. Når vi går baklengs, må vi trekke fra først og dele etterpå. Slik er det med sokker og sko også. Det som kom på sist, må av først.`,
      { regel: D`Å **snu en formel** er å få en annen bokstav alene. Gjør det samme på begge sider, og ta det som er lengst unna bokstaven, først.

        $$A=\frac{g\cdot h}{2}\quad\Rightarrow\quad 2A=g\cdot h\quad\Rightarrow\quad h=\frac{2A}{g}$$`, navn: "Snu formelen" },
      { eks: D`Bussen til Kverndal kjører 72 km på 1 time og 12 minutter. Hvor fort kjører den i gjennomsnitt?`, los: [
        D`$s=v\cdot t$. Vi vil ha farten, så vi deler på $t$: $v=\frac{s}{t}$.`,
        D`1 time og 12 minutter er $1+\frac{12}{60}=1,2$ timer.`,
        D`$v=\frac{72}{1,2}=60$ km/t. Enhetene passer: kilometer delt på timer.`] },
      D`### Hva skjer når noe dobles?
      Dobler du $t$ i $s=v\cdot t$, dobles strekningen. Dobler du $t$ i $K=250t+400$, dobles *ikke* prisen: 2 timer koster 900 kr og 4 timer 1400 kr. Det faste leddet dobles jo ikke. Og dobler du siden i $A=s^2$, blir arealet fire ganger så stort. Å spørre «hva skjer hvis …» er en god måte å bli kjent med en formel på.

      ### Formler i et regneark
      Et **regneark** er laget for formler. Hver rute, en **celle**, har et navn etter kolonne og rad. En formel begynner med likhetstegn og viser til cellene. Gangetegnet skrives som en stjerne.`,
      { f: ark([["Leietaker", "Timer", "Pris"], ["Kor", "2,75", "=250*B2+400"], ["Bursdag", "5", "=250*B3+400"], ["Møte", "3", "=250*B4+400"], ["Sum", "", "=SUM(C2:C4)"]], ["C2"]), t: "Når formelen i C2 kopieres nedover, blir B2 til B3 og B4 av seg selv. I noen regneark skriver du SUMMER i stedet for SUM." },
      D`Fordelen kommer når noe endrer seg. Bytter du 5 timer med 6, regnes både prisen og summen ut på nytt. Skal prisen per time endres, må du derimot rette alle formlene. Derfor er det lurt å legge 250 og 400 i egne celler, for eksempel E1 og E2, og skrive =$E$1*B2+$E$2. Dollartegnet låser cellen, så den ikke flytter seg når formelen kopieres.`,
      { eks: D`Hva står det i C5 i regnearket over?`, los: [
        D`C2: $250\cdot 2,75+400=1087,50$. C3: $250\cdot 5+400=1650$. C4: $250\cdot 3+400=1150$.`,
        D`Summen er $1087,50+1650+1150=3887,50$ kr.`] }
    ], oppg: [
      O(1, D`Bruk $K=250t+400$ til å finne prisen for 4 timer og for 1 time og 30 minutter.`, D`1400 kr, og $250\cdot 1,5+400=775$ kr.`),
      O(1, abc(D`Gjør om til timer med desimaltall.`, "30 minutter", "1 time og 15 minutter", "24 minutter", "3 timer og 6 minutter"), svar("0,5", "1,25", "0,4", "3,1")),
      O(2, D`Formelen $F=1,8C+32$ gjør om fra grader celsius til grader fahrenheit. Hva er 20 °C og $-10$ °C i fahrenheit?`, D`$36+32=68$ °F og $-18+32=14$ °F.`),
      O(2, D`En syklist holder 18 km/t. Hvor langt kommer hen på 40 minutter? Hvor lang tid tar 30 km?`, D`40 minutter er $\frac{2}{3}$ time: $18\cdot\frac{2}{3}=12$ km. $t=\frac{30}{18}=1\frac{2}{3}$ time, altså 1 time og 40 minutter.`),
      O(3, abc(D`Snu formelen, så bokstaven i parentes står alene.`, "$A=l\\cdot b$ $\\;(b)$", "$O=2l+2b$ $\\;(l)$", "$F=1,8C+32$ $\\;(C)$"), svar(D`$b=\frac{A}{l}$`, D`$l=\frac{O-2b}{2}$`, D`$C=\frac{F-32}{1,8}$`)),
      O(3, D`Regnearket skal regne ut hva tre innkjøp koster. Hva skal stå i C2, C3 og C5? Hva blir tallet i C5?`, D`C2: =A2*B2, C3: =A3*B3 og C5: =SUM(C2:C4), eller =C2+C3+C4. Tallet blir $360+450+280=1090$.`, { f: ark([["Antall", "Pris", "Kroner"], ["12", "30", "?"], ["6", "75", "?"], ["8", "35", "=A4*B4"], ["Sum", "", "?"]]) }),
      O(4, D`Lyden går omtrent 340 meter i sekundet. Lag en formel for hvor mange kilometer unna et lyn er når det går $n$ sekunder før du hører tordenet. Forklar hvorfor folk sier «del på tre».`, D`Strekningen i kilometer er $\frac{340n}{1000}=0,34n$. Siden 0,34 er omtrent $\frac{1}{3}$, er det nesten det samme som å dele antall sekunder på tre.`),
      O(4, abc(D`Hva skjer med svaret når $x$ dobles? Prøv med tall, og forklar.`, "$y=5x$", "$y=5x+20$", "$y=5x^2$", D`$y=\frac{60}{x}$`), svar("Det dobles.", "Det øker, men blir mindre enn dobbelt så stort (når $x$ er positiv).", "Det blir fire ganger så stort.", "Det halveres.")),
      O(5, D`Ved hvilken temperatur viser celsius og fahrenheit det samme tallet? Bruk $F=1,8C+32$. Prøv deg fram i en tabell, eller sett $F=C$.`, D`$C=1,8C+32$ gir $-0,8C=32$ og $C=-40$. Ved $-40$ grader viser begge det samme.`),
      O(5, D`Lag en egen formel med to variabler for noe du vet noe om, for eksempel tiden det tar å laste ned filer, eller hvor mye deig som trengs til boller. Forklar bokstavene og enhetene, regn ut to eksempler, og snu formelen én gang.`, D`Åpen oppgave. For eksempel: $M=40b+20$, der $M$ er gram mel (med 20 g til utbaking) og $b$ er antall boller. 12 boller gir 500 g. Snudd: $b=\frac{M-20}{40}$, så 1 kg mel gir 24,5, altså 24 boller.`)
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Test deg selv", km: "KM13301 KM13303", inn: [
      D`### Et budsjett uten tall
      Idris liker formler, for de kan stå ferdig før tallene er kjent. I uke 12 setter han opp en for neste hallår, det året som avgjør alt. Da er det ingen støtte. Pengene må komme fra medlemmene, utleien og kafeen.

      Han lar $m$ være antall medlemmer. Hvert av dem betaler 120 kr, det høyeste avtalen tillater. Avtalen tillater også seks utleiekvelder, og han regner med at en kveld varer i 5 timer. Kafeen har til nå gått med 80 kr i overskudd per uke, og et hallår er 40 uker.`,
      { eks: D`Lag en formel for inntektene $I$ i et hallår med $m$ medlemmer. Hva blir de hvis medlemstallet er 96, som nå?`, los: [
        D`Kontingent: $120m$. Den er det eneste leddet som avhenger av $m$.`,
        D`Utleie: $6\cdot(250\cdot 5+400)=6\cdot 1650=9900$.`,
        D`Kafé: $80\cdot 40=3200$.`,
        D`$I=120m+9900+3200=120m+13\,100$.`,
        D`For $m=96$: $I=120\cdot 96+13\,100=11\,520+13\,100=24\,620$ kr.`] },
      { f: stang([{ navn: "Inn", d: [[11520, "11 520", "bla"], [9900, "9900", "oransje"], [3200, "", "gronn"]] }, { navn: "Ut", d: [[36000, "ca. 36 000", "graa"]] }], { b: 460 }), t: "Kontingent (blå), utleie (oransje) og kafé (grønn, 3200) med 96 medlemmer, sammenlignet med det gjengen tror de bruker på et år." },
      D`«Og hva bruker vi på et år?» spør Jonatan. Idris blar. Lyset alene er 10 800. Internett, materialer, vask og reparasjoner kommer i tillegg, og han tipper på et sted rundt 36 000 til sammen. Det blir stille. Så sier Runa det alle tenker: De må ha flere medlemmer, eller mindre utgifter, eller begge deler.

      Legg merke til hva formelen gjorde. Den ga ikke bare et svar, den viste hva svaret *avhenger av*. Konstanten 13 100 kan de ikke gjøre mye med, for avtalen setter tak på utleien. Det er $m$ de kan påvirke. Hvert nytt medlem betyr 120 kroner mer, og det gjelder enten de er 96 eller 196.

      Formelen har også en svakhet. Den sier ingenting om hvor sikre tallene er. At seks kvelder blir leid ut, og at hver varer i nøyaktig 5 timer, er noe Idris *antar*. Han skriver antakelsene rett under formelen, så ingen glemmer dem. Det er en vane det er verdt å ta etter, for en formel ser alltid like sikker ut, enten tallene i den er målt eller gjettet.

      ### Før du begynner
      - Skriv hva bokstavene betyr, og hvilken enhet de har.
      - Regn ut uttrykket for et enkelt tall. Blir det rimelig?
      - Har du trukket sammen, prøver du samme tall før og etter.
      - Skal du snu en formel, gjør du alltid det samme på begge sider.`
    ], oppg: [
      O(1, D`Trekk sammen $9x-4+2x+7$.`, D`$11x+3$`),
      O(1, D`Regn ut $3a^2-5$ når $a=4$.`, D`$3\cdot 16-5=43$`),
      O(2, D`Løs opp og trekk sammen: $\;4(x-2)-(x-8)$.`, D`$4x-8-x+8=3x$`),
      O(2, D`Et band får 1500 kr for å stille opp og 40 kr for hver solgte billett. Skriv en formel for lønna $L$ når de selger $b$ billetter. Hvor mange må de selge for å tjene 5000 kr?`, D`$L=40b+1500$. Snudd: $b=\frac{L-1500}{40}=\frac{3500}{40}=87,5$, altså 88 billetter.`),
      O(3, D`En rektangulær scene er dobbelt så lang som den er bred. Kall bredden $b$. Skriv formler for omkretsen og arealet. Hva er omkretsen når arealet er 50 m²?`, D`$O=6b$ og $A=2b^2$. $2b^2=50$ gir $b^2=25$ og $b=5$, så omkretsen er 30 m.`),
      O(3, D`En elev påstår at $5x-3x=2$. Hva har eleven tenkt, og hvordan kan du vise at det er feil?`, D`Hen har strøket $x$ som om den ble borte. $5x-3x=2x$. For $x=10$ er det $50-30=20$, ikke 2.`),
      O(4, D`Snu formelen $K=\frac{p}{n}+35$ så $n$ står alene. Hva kan formelen handle om?`, D`$K-35=\frac{p}{n}$, så $n(K-35)=p$ og $n=\frac{p}{K-35}$. Den kan for eksempel handle om en regning $p$ delt på $n$ personer, der hver i tillegg betaler 35 kr.`),
      O(4, D`Bruk formelen $I=120m+13\,100$. Hvor mye øker inntektene for hvert nye medlem? Hvor mange medlemmer trengs for å få inn 36 000 kr? Er det realistisk på en skole med 240 elever?`, D`120 kr per medlem. $m=\frac{36\,000-13\,100}{120}\approx 190,8$, altså 191 medlemmer. Det er omtrent fire av fem elever på skolen. Det er mulig, men ikke noe å satse alt på.`),
      O(5, D`Tenk på et tall. Gang det med 4, legg til 12, del på 2 og trekk fra det dobbelte av tallet du startet med. Vis med bokstaver at svaret alltid blir 6. Endre så på oppskriften slik at svaret alltid blir 10.`, D`$\frac{4x+12}{2}-2x=2x+6-2x=6$. Legg til 20 i stedet for 12, så blir det 10.`),
      O(5, D`To firmaer tar betalt for transport: $\;A=12k+300$ og $\;B=15k+150$, der $k$ er antall kilometer. Lag en formel for forskjellen $A-B$, og trekk sammen. Hva forteller den deg når $k$ er liten, og når $k$ er stor?`, D`$A-B=12k+300-15k-150=150-3k$. Når $k$ er mindre enn 50, er forskjellen positiv, og A er dyrest. Når $k$ er over 50, er den negativ, og B er dyrest. Ved 50 km koster de det samme.`)
    ] }
  ],
  sam: [
    D`En variabel er en bokstav som står for et tall som kan skifte. En konstant er et tall som ikke skifter. Skriv alltid hva bokstaven betyr.`,
    D`Lag uttrykk ved å regne ut noen konkrete tilfeller først, og bytt ut tallet som skifter, med en bokstav.`,
    D`Bare ledd med helt lik bokstavdel kan trekkes sammen. Fortegnet foran leddet følger med.`,
    D`Hvert ledd i en parentes ganges. Minus foran parentesen skifter fortegn på alle leddene.`,
    D`Når du snur en formel, gjør du det samme på begge sider, og tar det som er lengst unna, først.`,
    D`Pass på enhetene: 45 minutter er 0,75 timer. I regneark begynner formler med likhetstegn og viser til celler.`] }
]];
}
