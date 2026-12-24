/* Matte 10, kapittel 10, andre del: øvingssettet (10E og 10F). Alle svarene er regnet ut med skript. Løsningene står i matte-10l.js og følger navnene på oppgavene (Kajakken, Lånet …), så endres en oppgave her, må løsningen endres der. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar, boble, del10 } = BOKER["matte-10"].hj;
del10.push(() => [
/* ---------------------------------------------------------------- 10E */
  { navn: "Øvingssett, del 1", inn: [
      D`Her begynner et helt øvingssett. Det er delt i to, slik den skriftlige eksamenen i matematikk etter 10. trinn er våren 2027: Til sammen har du fem timer. Begge delene deles ut ved starten. **Del 1** er uten hjelpemidler og må leveres innen to timer. Når du har levert den, kan du bruke hjelpemidlene på **del 2**. Slike regler kan bli endret, så se på *udir.no* eller spør læreren din.

      Du trenger ikke ta hele settet på én dag. Mange lærer mer av å gjøre en tredel om gangen og se grundig på løsningene etterpå. Vil du øve på å holde ut lenge, tar du det i ett, med pauser og noe godt å spise.

      ### Slik bruker du settet
      1. Finn fram blyant, linjal og ark. Legg bort alt annet i del 1.
      2. Les gjennom alle oppgavene. Sett et lite merke ved dem du kan.
      3. Ta dem med merke først. Gå så videre til resten.
      4. Rett selv med fasiten bakerst. Bruk løsningene i 10G der du ikke forstår hvorfor.
      5. Skriv en liste med *tre* ting du vil øve mer på. Lager du en lang liste, blir det sjelden noe av den.`,
      { eks: D`Hvor mye bør du skrive? Oppgaven er: «Løs likningen $x^2-2x-8=0$.»`, los: [
        D`*For lite:* «4 og $-2$.» Svaret er riktig, men ingen kan se hvordan du fant det. Er ett av tallene feil, har du ingenting å vise til.`,
        D`*Passe:* «To tall med sum 2 og produkt $-8$: 4 og $-2$. $(x-4)(x+2)=0$ gir $x=4$ eller $x=-2$. Prøve: $16-8-8=0$ og $4+4-8=0$.»`,
        D`*For mye:* en hel side om hva en andregradslikning er. Skriv det som trengs for å følge deg, og ikke mer.`] },
      { f: svg(530, 88, [[0, 15, "les", "graa"], [15, 90, "del 1", "bla"], [105, 15, "sjekk", "gul"], [120, 20, "mat", "graa"], [140, 135, "del 2", "gronn"], [275, 25, "sjekk", "gul"]].map(([a, n, t, f]) => R(10 + a * 1.7, 26, n * 1.7, 36, f, { o: f === "graa" ? .12 : .4 }) + tx(10 + (a + n / 2) * 1.7, 50, n, { s: 14.5, v: 500 }) + tx(10 + (a + n / 2) * 1.7, t === "mat" ? 80 : 17, t, { s: 15 })).join(""), "En mulig fordeling av fem timer: lese 15 minutter, del 1 90, sjekk 15, mat 20, del 2 135 og sjekk 25"), t: "Et forslag til hvordan 300 minutter kan brukes. Finn ut hva som passer for deg." },
      D`Oppgavene er sortert etter hvor krevende de er. På en ekte prøve står de i en annen rekkefølge, og der må du selv finne ut hvilke som er lette for deg.

      ### Hvis du ikke får til en oppgave
      Se bare på den *første* linja i løsningen. Dekk til resten, og prøv igjen. Er det fortsatt vanskelig, leser du én linje til. Når du har sett hele løsningen, legger du den bort og løser oppgaven på nytt neste dag. Først da vet du om du kan den.`
    ], oppg: [
      O(1, D`**Rekkefølgen.** Regn ut: a) $3-2\cdot (4-9)$ b) $\frac{2}{3}+\frac{1}{4}$ c) $3^{-1}\cdot 3^3$`, D`a) 13 b) $\frac{11}{12}$ c) 9`),
      O(1, D`**Prosenten.** a) Finn 35 % av 260. b) En jakke til 480 kr settes ned med 15 %. Hva koster den nå?`, D`a) 91 b) 408 kr`),
      O(1, D`**Diagrammet.** 150 elever har svart på hvordan de kommer til skolen. Er påstandene sanne eller usanne? a) 40 % går. b) Tre ganger så mange tar buss som blir kjørt. c) En tredel sykler. d) Mer enn halvparten går eller sykler.`, D`a) sann b) sann c) usann (en femdel) d) sann`, { f: stolper([["går", 60, "gronn", "60"], ["sykler", 30, "gul", "30"], ["buss", 45, "bla", "45"], ["kjøres", 15, "oransje", "15"]], { b: 250, h: 170, topp: 65 }) }),
      O(2, D`**Akvariet.** Et akvarium er 50 cm langt, 30 cm bredt og 40 cm høyt. a) Hvor mange liter rommer det? b) Vannet står 5 cm fra kanten. Hvor mange liter er det i akvariet? c) En stein blir lagt på bunnen, og vannet stiger 2 cm. Hvor stort volum har steinen?`, D`a) 60 liter b) 52,5 liter c) 3000 cm³ (3 dm³)`),
      O(2, D`**Likningene.** Løs: a) $4x-7=2x+5$ b) $\frac{x}{3}+1=\frac{x}{2}$ c) $x^2-6x+5=0$`, D`a) 6 b) 6 c) 1 og 5`),
      O(2, D`**Uttrykket.** Skriv $(x+3)^2-(x+3)(x-3)$ så enkelt du kan, og faktoriser svaret.`, D`$6x+18=6(x+3)$`),
      O(2, D`**Linja.** a) Finn funksjonsuttrykket til grafen. b) Hva er endringen per enhet, og hva betyr den? c) Hva er nullpunktet?`, D`a) $y=-2x+6$ b) $-2$: $y$ minker med 2 når $x$ øker med 1 c) 3`, { f: graf({ x: [-1, 5], y: [-3, 7], b: 230, h: 270, steg: 1, f: [{ f: x => -2 * x + 6 }], maks: 260 }) }),
      O(3, D`**Fire tabeller.** Hvilken funksjonstype passer til hver av A, B, C og D? Skriv uttrykkene.`, D`A: eksponentiell, $2^x$. B: brøk, $\frac{12}{x}$. C: andregrad, $x^2$. D: lineær, $3x+2$`, { f: tabell([["x", 1, 2, 3, 4], ["A", 2, 4, 8, 16], ["B", 12, 6, 4, 3], ["C", 1, 4, 9, 16], ["D", 5, 8, 11, 14]]) }),
      O(3, D`**Likningssettet.** Løs $\cases{x+2y=7\\3x-y=7}$ med en metode du velger selv. Vis at svaret passer i begge.`, D`$x=3$ og $y=2$`),
      O(3, D`**Kulene.** I en pose er det 2 røde og 3 blå kuler. Du trekker to uten å legge tilbake. Hva er sannsynligheten for minst én rød?`, D`$1-\frac{3}{5}\cdot \frac{2}{4}=\frac{7}{10}$`),
      O(3, D`**Programmet.** Hva skriver programmet? Forklar med én setning hva det finner ut.`, D`3. Det teller hvor mange ganger 800 må halveres før det er 100 eller mindre.`, { f: kode(["p = 800", "n = 0", "while p > 100:", "    p = p / 2", "    n = n + 1", "print(n)"], { feil: true }) }),
      O(4, D`**Diagonalen.** Diagonalen i et kvadrat er 8 cm. Finn arealet uten å finne siden.`, D`$s^2+s^2=64$ gir $s^2=32$ cm².`),
      O(4, D`**Feilen.** En elev løste $x^2=9x$ ved å dele på $x$ og fikk $x=9$. Hva er galt? Vis en riktig løsning.`, D`$x$ kan være 0, og da kan du ikke dele. $x(x-9)=0$ gir $x=0$ eller $x=9$.`),
      O(4, D`**Hjertet.** Et hjerte slår omtrent 70 slag i minuttet. Omtrent hvor mange slag blir det på et år? Bruk runde tall, og skriv svaret på standardform.`, D`Ca. $3,7\cdot 10^7$. Alt mellom $3,5\cdot 10^7$ og $4\cdot 10^7$ er et godt overslag.`),
      O(5, D`**Kvadratene.** a) Vis at differansen mellom kvadratene av to hele tall på rad alltid er et oddetall. b) Bruk det til å finne $51^2-50^2$ i hodet. c) Kan 87 skrives som en slik differanse?`, D`a) $(n+1)^2-n^2=2n+1$ b) 101 c) Ja: $44^2-43^2$`),
      O(5, D`**Skissen.** Gitt $f(x)=x^2-6x+5$. Finn nullpunktene, symmetrilinja og bunnpunktet, og tegn en skisse. For hvilke $x$ er $f(x)$ negativ?`, D`1 og 5, $x=3$ og (3, $-4$). Negativ for $1<x<5$`)
    ] },
/* ---------------------------------------------------------------- 10F */
  { navn: "Øvingssett, del 2", inn: [
      D`I del 2 kan du bruke hjelpemidler, for eksempel graftegner, regneark og kalkulator. Oppgavene er lengre, og de har flere spørsmål som henger sammen. Her er det flere spørsmål enn på en vanlig eksamen, så du har noe å velge i. Vil du øve med klokka, tar du fem av de åtte oppgavene på tre timer.

      Mange tror at verktøyet gjør jobben. Det gjør *regningen*. Du må fortsatt velge funksjon, velge område, tolke det du ser, og skrive det ned.

      ### Slik viser du arbeid du har gjort digitalt
      En sensor ser ikke skjermen din mens du arbeider. Det som skal vurderes, må derfor stå i svaret:
      - *Hva du skrev inn:* funksjonen, likningen eller regnearkformelen
      - *Hvilket område du så på:* for eksempel $x$ fra 0 til 10
      - *Hva du gjorde:* «fant bunnpunktet», «fant skjæringen mellom grafene»
      - *Hva du leste av*, med passe mange desimaler
      - *Hva det betyr*, i en hel setning med enhet`,
      { eks: D`Overskuddet på en salgsdag er $O(x)=-20x^2+320x-600$ kroner når varen koster $x$ kroner. Hvilken pris gir størst overskudd?`, f: `<div style="max-width:34em;margin:auto">${boble("Besvarelse 1", "Jeg brukte et graftegneprogram og fikk (8, 680).", "oransje")}${boble("Besvarelse 2", D`Jeg tegnet $O(x)=-20x^2+320x-600$ for $x$ fra 0 til 16 og fant toppunktet: (8, 680). **Overskuddet er størst når varen koster 8 kroner. Da er det 680 kroner.** Kontroll: Symmetrilinja er $x=\frac{-320}{2\cdot (-20)}=8$. Er prisen under omtrent 2 eller over 14 kroner, går vi med tap.`, "gronn")}</div>`, los: [
        D`Den første har funnet det riktige punktet, men svarer ikke på spørsmålet. Er 8 prisen eller overskuddet?`,
        D`Den andre skriver hva som er gjort, svarer med ord og kontrollerer på en annen måte. Den legger til noe nyttig: hvor det går galt.`] },
      { tab: [["Regneark", "Skriv i svaret"], ["hva cellene inneholder", "B2 er lånet, C2 er renta"], ["formelen du kopierte", "=B2*0,06"], ["hvor du fant svaret", "summen i C8"]], t: "Vis minst én rad med formler, ikke bare tallene." },
      { regel: D`Skriv inn, velg område, gjør, les av, svar med ord. Prøv alltid å kontrollere ett tall for hånd.`, navn: "Digitalt svar i fem ledd" },
      D`Kontrollen er det mange hopper over. Den trenger ikke være lang. Sett ett tall inn i formelen for hånd, og se om det passer med tabellen eller grafen. Gjør det ikke det, er det nesten alltid en parentes, et fortegn eller et komma som er skrevet feil inn. Da er det godt å oppdage det *før* du har brukt tallet i fire spørsmål til.

      ### Når du får et tall med mange desimaler
      Programmet svarer kanskje 20,63770232. Tenk på hva tallet betyr. Er det meter i en fjord, er 21 meter passe. Er det kroner, holder to desimaler. Må du videre med svaret i neste spørsmål, bruker du alle desimalene i regningen og runder først av når du svarer.

      Et verktøy kan også svare «ingen løsning» eller finne bare én av to. Se på grafen før du stoler på svaret.`
    ], oppg: [
      O(2, D`**Kajakken.** Tre firmaer leier ut kajakk. A tar 250 kr og 60 kr per time. B tar 110 kr per time. C tar 480 kr for hele dagen, uansett hvor mange timer.

        a) Skriv funksjonene for A, B og C. b) Når koster A og B like mye? c) Hva koster det hos hver av dem i 4 timer? d) For hvilke tider lønner hvert av firmaene seg? e) Firma A vil være billigst et sted. Hva kan de endre?`, D`a) $A(t)=250+60t$, $B(t)=110t$, $C(t)=480$ b) 5 timer (550 kr) c) 490, 440 og 480 kr d) B fram til ca. 4,4 timer, deretter C. A lønner seg aldri. e) For eksempel 200 kr fast: Da er A billigst mellom 4 og ca. 4,7 timer.`, { bred: 1 }),
      O(2, D`**Lånet.** Du låner 60 000 kr til 6 % rente og skal betale ned på 5 år med én innbetaling i året.

        a) Sett opp en tabell for et serielån. b) Hva blir rentene til sammen? c) Som annuitetslån er terminbeløpet 14 244 kr. Hvor mye dyrere er det? d) Hvor stort er avdraget det første året i annuitetslånet? e) Gi én grunn til å velge hver av dem.`, D`a) Avdrag 12 000. Renter 3600, 2880, 2160, 1440 og 720 b) 10 800 kr c) $71\,220-70\,800=420$ kr d) $14\,244-3600=10\,644$ kr e) Serielånet er billigst. Annuitetslånet har lavere innbetaling de første årene.`, { bred: 1 }),
      O(3, D`**Søvnen.** Ni elever i 10A og ni i 10B har skrevet opp hvor mange timer de sov natt til mandag.

        10A: 6, 7, 7, 8, 8, 8, 9, 9, 10

        10B: 5, 5, 7, 8, 8, 8, 9, 11, 11

        a) Finn gjennomsnittet og medianen i hver klasse. b) Finn variasjonsbredden. c) Lag et diagram som viser forskjellen på klassene. d) En tiende elev i 10A har sovet 4 timer. Hva skjer med gjennomsnittet og medianen? e) En elev skriver: «Klassene sover like mye.» Hva er riktig i påstanden, og hva mangler?`, D`a) 8 og 8 timer i begge klassene b) 4 og 6 timer c) for eksempel to stolpediagrammer med samme akser d) Gjennomsnittet synker til 7,6. Medianen er fortsatt 8. e) Sentralmålene er like, men spredningen er større i 10B.`, { bred: 1 }),
      O(3, D`**Vannstrålen.** En stråle fra en hageslange følger $h(x)=-0,25x^2+1,5x+1$, der $x$ er meter bortover og $h(x)$ er høyden i meter.

        a) Hvor høyt holdes slangen? b) Finn det høyeste punktet. c) Hvor langt når strålen? d) Et gjerde på 2 m står 5 m unna. Går strålen over? e) Finn endringen per enhet fra $x=0$ til $x=3$, og forklar hva den sier. f) Hvor gjelder modellen?`, D`a) 1 m b) (3, 3,25) c) ca. 6,6 m d) Ja, $h(5)=2,25$ m, altså 25 cm over e) 0,75: I snitt stiger strålen 0,75 m per meter. f) Fra 0 til ca. 6,6 m, når det ikke blåser`, { bred: 1 }),
      O(4, D`**Kassa.** En åpen kasse uten lokk skal ha kvadratisk bunn med side $x$ dm og romme 32 liter.

        a) Vis at høyden er $\frac{32}{x^2}$ dm. b) Vis at overflaten er $S(x)=x^2+\frac{128}{x}$. c) Lag en tabell for $x$ lik 2, 3, 4, 5 og 6. d) Finn målene som gir minst overflate. e) Hvor lang er den lengste pinnen som får plass inni denne kassa? f) Hva skjer med $S(x)$ når $x$ blir svært liten, og når $x$ blir svært stor?`, D`a) $x^2\cdot h=32$ b) bunn $x^2$ og fire sider $4x\cdot \frac{32}{x^2}$ c) 68, 51,7, 48, 50,6 og 57,3 dm² d) $x=4$ dm og høyde 2 dm e) $\sqrt{16+16+4}=6$ dm f) Den blir svært stor i begge tilfellene.`, { bred: 1, f: rom([ROM.kasse(4, 4, 2, { k: 30, t: ["x", "x", "h"] })], { alt: "Kasse med kvadratisk bunn" }) }),
      O(4, D`**Terningspillet.** På skolens høstfest koster det 20 kr å kaste to terninger. Blir summen 12, vinner du 200 kr. Blir den 11, vinner du 100 kr. Ellers får du ingenting. En elev har skrevet programmet under.

        a) Forklar hva programmet finner. b) Kontroller svaret med en utregning. c) Hvor mye kan arrangøren vente å tjene på 300 spill? d) Hva er sannsynligheten for minst én gevinst på fem spill? e) Hva må det koste for at spillet skal gå i null? f) Hvordan ville du forklare en venn at det ikke lønner seg å spille mange ganger?`, D`a) Gevinsten per spill i gjennomsnitt b) $\frac{200+2\cdot 100}{36}\approx 11,11$ kr c) ca. 2667 kr d) $1-(\frac{11}{12})^5\approx 0,35$ e) 11,11 kr f) For eksempel: I snitt taper du nesten 9 kr hver gang. Jo flere ganger du spiller, desto sikrere er det at du taper.`, { bred: 1, f: kode(["g = 0", "for a in range(1, 7):", "    for b in range(1, 7):", "        if a + b == 12:", "            g = g + 200", "        elif a + b == 11:", "            g = g + 100", "print(round(g / 36, 2))"], { ut: ["11.11"] }) }),
      O(5, D`**Lyset i fjorden.** I en klar fjord blir lyset 20 % svakere for hver meter nedover. Ved overflaten er det 100 %.

        a) Skriv en funksjon $L(x)$ for lyset på $x$ meters dybde. b) Hvor mye er igjen på 5 meter? c) På hvilken dybde er lyset halvert? d) Planter i havet trenger omtrent 1 % av lyset for å leve. Hvor dypt kan de vokse? e) I en annen fjord er det 1 % igjen på 10 meter. Hvor mange prosent svakere blir lyset per meter der? f) Hvorfor passer ikke en lineær modell?`, D`a) $L(x)=100\cdot 0,8^x$ b) ca. 33 % c) ca. 3,1 m d) ca. 21 m e) $v^{10}=0,01$ gir $v\approx 0,631$, altså ca. 37 % f) Den ville gitt null lys på 5 m og så negativt lys. Hver meter tar en andel av det som er igjen, ikke like mye.`, { bred: 1 }),
      O(5, D`**Klasseturen.** En klasse med 24 elever trenger 30 000 kr til en tur om seks måneder. Lag en plan som viser hvordan de kan få det til. Den skal ha minst to inntekter, et budsjett per måned, tre antakelser og et svar på hva som skjer hvis den største inntekten blir 25 % lavere.`, D`Åpen oppgave. En god plan har tall det går an å kontrollere, for eksempel 24 elever à 200 kr, kaffesalg på sju kvelder og en dugnad. Se løsningen i 10G for ett forslag.`, { bred: 1 })
    ] }
]);
}
