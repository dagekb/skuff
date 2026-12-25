/* Matematikk 1P, kapittel 9: Eksamen og vurdering, og slutten på den røde tråden. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Eksamen og vurdering", laer: [
    "Hva læreren ser etter når hun vurderer deg",
    "Hvordan eksamen er lagt opp fra våren 2027",
    "Regne og tegne det du trenger uten datamaskin",
    "Bruke tida riktig på en eksamen i to deler",
    "Vurdere dine egne svar"],
  inn: [D`Torsdag 28. mai var det folkemøte i gymsalen på Lomvær. Ylva hadde ti minutter, ett ark og ingen maskin, for projektoren virket ikke. Hun måtte kunne tallene, og hun måtte kunne tegne grafen på en tavle.

    Det er omtrent slik en eksamen er. Du sitter med papir og blyant, og det du ikke har forstått, kan ingen maskin gjøre for deg.`,
    D`Dette kapittelet forklarer hvordan du blir vurdert i 1P, og hva som er nytt fra våren 2027. Så får du et øvingssett i to deler, med løsninger. Til slutt får du vite hvordan det gikk med ferja.`],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Slik blir du vurdert", km: "KM330 KM325", inn: [
      D`I 1P får du én **standpunktkarakter**. Læreren setter den ut fra alt du har vist at du kan mot slutten av opplæringen: på prøver, i samtaler, i prosjekter og i arbeid med regneark og graftegner. Noen blir i tillegg trukket ut til eksamen. Karakteren derfra kommer på vitnemålet ved siden av standpunktkarakteren.

      Mange tror at det handler om hvor mange svar som er riktige. Det er bare en del av det. Læreren ser etter om du

      - **forstår** hva regnestykket betyr, og ikke bare følger en oppskrift
      - velger en **metode** som passer, og viser hvordan du gjorde det
      - kan lage en **modell** og si når den slutter å gjelde
      - kan **forklare** og **begrunne** med ord, figur eller utregning
      - ser om et svar er **rimelig**`,
      { eks: D`En vanntank lekker. Etter 2 timer er det 84 liter igjen, og etter 5 timer er det 57 liter. Når er tanken tom?`, navn: "To svar på samme oppgave", f: graf({ x: [0, 13], y: [0, 120], b: 420, h: 220, steg: 1, stegY: 20, visX: 2, xnavn: "timer", ynavn: "liter", f: [{ f: x => 102 - 9 * x, fra: 0, til: 11.33, farge: "bla" }], punkt: punkter([[2, 84], [5, 57]]) }), los: [
        D`**Svar A:** «$(84-57):3=9$. $84+18=102$. $102:9=11,33$. Svar: 11,33.»`,
        D`**Svar B:** «Tanken mister 27 liter på 3 timer, altså 9 liter i timen. Ved start var det $84+2\cdot 9=102$ liter. Modellen er $V(x)=102-9x$. $V(x)=0$ gir $x\approx 11,3$, så den er tom etter omtrent 11 timer og 20 minutter. Da går jeg ut fra at lekkasjen er like stor hele tida. I virkeligheten renner det nok saktere når det er lite vann igjen, så det tar trolig litt lengre tid.»`] },
      D`Begge har regnet riktig, og begge får uttelling. Men svar A lar leseren gjette hva 18 og 102 er, og «11,33» mangler enhet. Svar B forteller hva hvert tall betyr, lager en modell og sier hva den bygger på. Det viser mer av det faget handler om. Forskjellen er ikke at B er flinkere til å regne. B har skrevet tre setninger til.

      Hadde svar A inneholdt en regnefeil, ville det dessuten vært vanskelig å se om det var en slurvefeil eller noe eleven ikke hadde forstått. Mellomregninger er til for deg, for de viser hva du kan også når svaret er galt.`,
      { feil: D`$84:9\approx 9,3$, så tanken er tom etter 9,3 timer.`, rett: D`9,3 timer er tida *fra* det var 84 liter igjen. Da hadde det alt gått 2 timer. Svaret er $2+9,3=11,3$ timer. Les svaret ditt en gang til, og spør: 9,3 timer fra når?` },
      D`### Muntlig-praktisk eksamen
      Noen trekkes ut til en muntlig-praktisk eksamen i stedet for en skriftlig. Den lages på skolen eller i fylket. Da får du en forberedelsesdel der du arbeider med et tema og kan bruke hjelpemidler. Etterpå legger du fram noe, og så snakker du med læreren din og en **sensor**, som er en lærer fra en annen skole.

      Her er det en fordel å ha gjort et modelleringsprosjekt. Velg heller et lite spørsmål du kan svare skikkelig på, enn et stort du bare rekker å begynne på. Og husk at sensoren gjerne spør: «Hva hvis dette tallet hadde vært et annet?» Det er ikke en felle. Det er en sjanse til å vise at du kan mer enn det du har øvd inn.`,
      { tenk: D`Se på en prøve du har fått tilbake. Hvilke poeng mistet du fordi du ikke kunne det, og hvilke fordi du ikke skrev det?`, svar: D`Her er svarene ulike. Mange finner ut at de mister en del på det siste: manglende enhet, manglende begrunnelse eller et svar som ikke passer til spørsmålet. Det er de poengene som er lettest å hente.` }
    ], oppg: [
      O(1, D`Hva mangler i dette svaret? «Moped: $1\,490+12\cdot 189=3\,758$.» Oppgaven var: Hva koster det å kjøpe hjelm til 1 490 kr og ha forsikring til 189 kr i måneden i ett år?`, D`Enhet (kr) og en setning som svarer på spørsmålet: «Hjelm og forsikring koster 3 758 kr det første året.» Utregningen er riktig og godt satt opp.`),
      O(3, D`En elev svarer «Farten var 432 km/h» på en oppgave om en syklist som brukte 25 minutter på 7,2 km. Hva har eleven trolig gjort? Finn riktig svar.`, D`Timer og minutter er blandet. $\frac{7,2}{25}=0,288$ km per minutt, og $0,288\cdot 60\approx 17,3$ km/h. (432 er $7,2\cdot 60$, der delingen på 25 er glemt.) Å se at 432 km/h er umulig, er verdt noe i seg selv.`),
      O(4, D`Skriv et svar som viser høy måloppnåelse: «Et tre var 3,2 m høyt i 2022 og 4,4 m i 2026. Hvor høyt er det i 2040?»`, D`Et godt svar: Treet vokser $\frac{1,2}{4}=0,3$ m i året. $h(x)=0,3x+3,2$, der $x$ er år etter 2022. $h(18)=8,6$ m. Modellen bygger på bare to målinger og på at treet vokser like mye hvert år. Det gjelder neppe når treet blir gammelt, så svaret er usikkert.`)
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Eksamen fra våren 2027", km: "KM372 KM328", inn: [
      D`Den skriftlige eksamenen lages av Utdanningsdirektoratet (Udir), og alle i landet får det samme settet. Den har to deler. Fra og med våren 2027 er det en stor endring: *Datamaskin er ikke lov på noen av delene.* Tidligere brukte elevene PC med regneark og graftegner på del 2. Nå skriver du begge delene på papir.`,
      { tab: [["", "Del 1", "Del 2"], ["Tid høsten 2026", "3 timer", "2 timer"], ["Du kan ha med", "Skrivesaker og linjal", "Egne notater på papir, trykte hjelpemidler, enkel kalkulator"], ["Du kan ikke ha med", "Alt annet", "Datamaskin, kalkulator som tegner grafer, løser likninger eller kan programmeres"]], t: "Kilde: Udir, desember 2026. Reglene kan endre seg. Sjekk udir.no, og spør læreren din." },
      D`En enkel vitenskapelig kalkulator har taster for røtter, potenser og parenteser, og det holder for alt i dette settet. Bruk den samme kalkulatoren hele året, så du vet hvor tastene er.

      Regneark, graftegner og programmering er ikke borte fra faget. De står i læreplanen, og du blir vurdert i dem gjennom året. På eksamen kan du dessuten få se et regneark eller et program på papiret og måtte forklare hva det gjør. Det øvde du på i kapittel 6.

      ### Notatene dine
      Egne notater på papir er lov på del 2. Den beste grunnen til å lage dem er ikke at du får bruk for dem på dagen, men at du lærer mye av å lage dem. Prøv å få alt inn på to ark. Ta med noe slikt:

      - formlene for vekstfaktor, stigningstall og toppunkt, hver med *ett* eksempel
      - omregning mellom m/s og km/h, liter og kubikkmeter, minutter og timer
      - et eksempel på et lån der du regner rente og avdrag måned for måned
      - de fire funksjonstypene med en liten skisse
      - en huskeliste for hva et svar skal ha: enhet, setning, rimelighet

      Har du tretti ark, bruker du tida på å lete.

      ### Tida
      Settet forteller hvor mange poeng hver oppgave er verdt. Bruk det til å fordele tida.`,
      { eks: D`En del 1 har 30 poeng, og du har tre timer. Du vil ha 20 minutter til kontroll. Hvor lang tid har du på en oppgave til 3 poeng?`, navn: "Tid per poeng", los: [
        D`Tre timer er 180 minutter. Uten kontrollen er det $180-20=160$ minutter.`,
        D`$\frac{160}{30}\approx 5,3$ minutter per poeng.`,
        D`3 poeng: $3\cdot 5,3\approx 16$ minutter.`] },
      D`Står du fast lenger enn det, setter du et merke i margen og går videre. Oppgavene bygger sjelden på hverandre. Ofte kan du også gjøre b) uten å ha klart a): Skriv «jeg går ut fra at svaret i a) er 12», og regn videre med det. Da viser du at du kan resten.

      Les hele settet før du begynner, og ta de oppgavene du er tryggest på, først. Det gir ro. Spar de siste minuttene til å se etter tre ting: Har alle svar enhet? Har du svart på det det ble spurt om? Er noen av tallene helt urimelige?`,
      { feil: D`Jeg klarer ikke hele oppgaven, så jeg lar den stå tom.`, rett: D`Skriv det du kan: en figur, en formel, en tabell med to verdier. En tom rute kan ingen gi poeng for. En riktig start kan gi noe.` },
      { visste: D`Settet på de neste sidene kan du ta på tid. Sett deg et sted uten telefon. De fleste blir overrasket over hvor kort to timer er når man må tegne grafene for hånd.` }
    ], oppg: [
      O(1, D`Hvor mange minutter har du per poeng på en del 2 som varer i to timer og har 24 poeng?`, D`$\frac{120}{24}=5$ minutter.`),
      O(2, D`Hva av dette er lov på del 2 fra våren 2027? a) denne boka b) en mobil i flymodus c) en kalkulator som tegner grafer d) egne notater på papir e) en kalkulator med rottast`, D`a), d) og e). Trykte hjelpemidler er lov, så en utskrift eller en bok går bra.`),
      O(5, D`Lag dine egne to ark med notater. Bytt med en annen, og finn én ting den andre har som du mangler, og én ting som kunne ha vært kuttet.`, D`Her er svarene ulike. Gode notater har få ord, ett eksempel til hver formel og er skrevet av den som skal bruke dem.`)
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Det du må kunne for hånd", km: "KM322 KM335", inn: [
      D`Uten datamaskin må du selv gjøre det graftegneren gjorde. Det er mindre enn man skulle tro, og alt sammen har du møtt før i boka. Her er metodene samlet.`,
      { tab: [["På datamaskin", "På papir"], ["Skrive inn en funksjon og se grafen", "Lage en tabell med 5 til 7 verdier og tegne"], ["Finne topp- eller bunnpunktet", "Finne to punkter med samme høyde. Toppen er midt mellom"], ["Finne skjæringspunktet mellom to linjer", "Sette uttrykkene lik hverandre og løse likningen"], ["Lineær regresjon", "Tegne en linje på øyemål og lese av to punkter"], ["Løse en eksponentiell likning", "Prøve seg fram med kalkulator"], ["Kopiere en formel nedover", "Regne tre rader og se mønsteret"]] },
      D`### En graf på frihånd
      Begynn med tabellen. Se så på det største og det minste tallet, og velg en skala som fyller det meste av ruta. Sett navn og enhet på begge aksene. Tegn punktene, og trekk en jevn kurve gjennom dem uten knekker.`,
      { eks: D`Tegn grafen til $f(x)=-x^2+8x-7$ når $1\le x\le 7$. Finn toppunktet ved regning.`, navn: "Tabell, graf og topp", f: graf({ x: [0, 8], y: [0, 10], b: 380, h: 240, steg: 1, stegY: 1, visX: 1, visY: 2, f: [{ f: x => -x * x + 8 * x - 7, fra: 1, til: 7, farge: "bla" }], punkt: punkter([[1, 0], [2, 5], [3, 8], [4, 9], [5, 8], [6, 5], [7, 0]]) }), los: [
        { t: "Tabellen:", f: tabell([["$x$", "1", "2", "3", "4", "5", "6", "7"], ["$f(x)$", "0", "5", "8", "9", "8", "5", "0"]]) },
        D`$f(1)=f(7)=0$, så nullpunktene er 1 og 7.`,
        D`Toppen er midt mellom: $x=\frac{1+7}{2}=4$, og $f(4)=-16+32-7=9$.`,
        D`Toppunktet er $(4, 9)$.`] },
      D`Du trenger ikke nullpunkter for å finne toppen. To punkter med *samme* verdi holder, for eksempel $f(2)=f(6)=5$. Midt mellom 2 og 6 er 4. Det virker fordi en parabel er helt lik på begge sider av toppen.

      ### Prøve seg fram
      En likning der $x$ står i eksponenten, kan du løse ved å prøve. Det er en godkjent metode når du viser hva du prøvde.`,
      { eks: D`Et beløp på 1 200 kr vokser med 6 % i året. Når passerer det 2 000 kr?`, navn: "Prøving med system", los: [
        D`Likningen er $1\,200\cdot 1,06^x=2\,000$.`,
        D`$x=5$ gir 1 606 kr. For lite. $x=10$ gir 2 149 kr. For mye.`,
        D`$x=8$ gir 1 913 kr, og $x=9$ gir 2 027 kr.`,
        D`Det skjer i løpet av det niende året.`] },
      D`Begynn grovt, og gå så inn mellom de to siste. Fire forsøk er som regel nok.

      ### Finne vekstfaktoren
      Kjenner du to verdier, kan du finne vekstfaktoren med en rot. Går noe fra 500 til 720 på to år, er $b^2=\frac{720}{500}=1,44$, og $b=\sqrt{1,44}=1,20$. På tre år bruker du tredjerota, og på ti år tienderota. Finn ut hvor den tasten sitter på din kalkulator, for den heter forskjellige ting.`,
      { feil: D`Jeg taster $12+8:4$ for å regne ut $\frac{12+8}{4}$ og får 14.`, rett: D`Kalkulatoren deler først og legger sammen etterpå. Taster du $(12+8):4$, får du 5. En lang brøkstrek er en skjult parentes, både over og under streken.` },
      { regel: D`1. **Overslag først.** Da oppdager du tastefeil.
        2. **Parentes** rundt hele telleren og hele nevneren.
        3. **Ikke rund av underveis.** Bruk minnet eller svartasten.
        4. **Rund av til slutt**, med like mange sifre som tallene du fikk.`, navn: "Kalkulatoren" },
      { tenk: D`Hvilke av metodene i tabellen er fortsatt nyttige når du *har* en datamaskin?`, svar: D`Alle, som kontroll. Vet du at toppen må være midt mellom to like verdier, ser du med en gang om du har skrevet inn funksjonen feil. Den som bare kan bruke maskinen, må tro på den.` }
    ], oppg: [
      O(1, D`Regn ut på kalkulator: a) $\frac{18,4+7,6}{2,6}$ b) $\sqrt{30^2+16^2}$ c) $2\,500\cdot 1,03^4$`, D`a) 10 b) 34 c) 2 813,77`),
      O(2, D`For en andregradsfunksjon er $f(-1)=12$ og $f(7)=12$. For hvilken $x$ har den topp- eller bunnpunktet sitt?`, D`Midt mellom: $\frac{-1+7}{2}=3$.`),
      O(3, D`Prisen på en vare gikk fra 80 kr til 135 kr på tre år, med like mange prosent hvert år. Finn vekstfaktoren.`, D`$b^3=\frac{135}{80}=1,6875$, og $b=\sqrt[3]{1,6875}\approx 1,19$. Prisen økte omtrent 19 % i året.`),
      O(3, D`Lag en tabell for $f(x)=2x^2-12x+21$ med $x$ fra 0 til 6, og tegn grafen for hånd. Hva er den minste verdien?`, D`Verdiene er 21, 11, 5, 3, 5, 11 og 21. Den minste er 3, for $x=3$.`),
      O(4, D`Bruk prøving til å finne når $5\,000\cdot 0,82^x$ er mindre enn 1 000. Vis hvilke tall du prøvde.`, D`For eksempel: $x=5$ gir 1 854. $x=10$ gir 687. $x=8$ gir 1 022. $x=9$ gir 838. Altså i løpet av den niende perioden, rett etter $x=8$.`)
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Øvingseksamen, del 1", km: "KM373 KM324 KM323", inn: [
      D`Her begynner settet. Det er laget for denne boka, så oppgavene er nye, men typene er slike du kan møte. Et ekte sett kan ha flere eller færre oppgaver. Bruk bare skrivesaker og linjal, og sett av tre timer. Det er 30 poeng til sammen. Alle svar skal ha utregning eller begrunnelse hvis det ikke står noe annet. Der det står «undersøk» eller «er påstanden riktig?», skal du ta stilling og begrunne.`,
      { eks: D`«Undersøk om påstanden er riktig.» Hva skal et slikt svar ha med?`, navn: "Slik leser du ordet «undersøk»", los: [
        D`Et regnestykke der du prøver påstanden på tall du velger selv.`,
        D`En konklusjon: Riktig, galt eller riktig bare noen ganger.`,
        D`En grunn, for eksempel hva i formelen som gjør at det blir slik.`] },
      D`### Oppgave 1 (2 poeng)
      **a)** Skriv 0,000 045 på standardform.

      **b)** Regn ut, og skriv svaret på standardform: $\frac{6\cdot 10^7}{1,5\cdot 10^3}$

      ### Oppgave 2 (1 poeng)
      Skriv tallene i stigende rekkefølge: $\sqrt{10}$, $2^{-1}$, $\frac{3}{4}$, $3\cdot 10^{-1}$ og $5^0$.

      ### Oppgave 3 (2 poeng)
      En jakke koster 600 kr etter at prisen er satt ned 25 %.

      **a)** Hva kostet jakka før?

      **b)** Butikken setter prisen opp igjen til det den var. Hvor mange prosent øker prisen?

      ### Oppgave 4 (2 poeng)
      Et parti fikk 20 % av stemmene ved ett valg og 25 % ved det neste. Hvor mange prosentpoeng gikk partiet fram? Hvor mange prosent er det?

      ### Oppgave 5 (3 poeng)
      Hvilken tabell viser proporsjonale størrelser, hvilken viser omvendt proporsjonale, og hvilken viser ingen av delene? Lag en formel for hver av de to første.`,
      { rad: [{ f: tabell([["$x$", "2", "4", "6"], ["$y$", "15", "30", "45"]]), t: "Tabell A" }, { f: tabell([["$x$", "2", "4", "6"], ["$y$", "10", "14", "18"]]), t: "Tabell B" }, { f: tabell([["$x$", "2", "4", "6"], ["$y$", "30", "15", "10"]]), t: "Tabell C" }] },
      D`### Oppgave 6 (2 poeng)
      **a)** En syklist holder 24 km/h. Hvor langt kommer hun på 40 minutter?

      **b)** Gjør om 15 m/s til km/h.

      ### Oppgave 7 (1 poeng)
      Saft og vann skal blandes i forholdet 1:7. Hvor mye saft trenger du til 4 liter ferdig blanding?

      ### Oppgave 8 (3 poeng)
      Et sykkelverksted tar 400 kr i fast pris og 650 kr per time.

      **a)** Lag en modell for prisen når de bruker $x$ timer.

      **b)** Hva koster en jobb på 3 timer?

      **c)** Mathea fikk en regning på 3 000 kr. Hvor lang tid tok jobben?

      ### Oppgave 9 (3 poeng)
      En enkel modell for hvor mange meter en bil trenger for å stoppe på tørr vei, er $s=0,3v+0,005v^2$. Farten $v$ er i km/h.

      **a)** Hvor lang er strekningen når farten er 40 km/h?

      **b)** «Dobler du farten, dobler du strekningen», sier Karim. Undersøk om det er riktig.

      ### Oppgave 10 (2 poeng)
      Regnearket viser et innkjøp til en klassefest.`,
      { f: ark([["Vare", "Antall", "Pris", "Sum"], ["Kake", "3", "40", "=B2*C2"], ["Brus", "10", "13", "=B3*C3"], ["Sum", "", "", "=SUMMER(D2:D3)"], ["", "", "", "=D4*0,9"]], ["D5"]) },
      D`**a)** Hvilket tall vises i D4?

      **b)** Hvilket tall vises i D5, og hva kan det bety?

      ### Oppgave 11 (2 poeng)
      Hva finner programmet ut, og hvilket tall skriver det?`,
      { f: kode(["belop = 1000", "aar = 0", "while belop < 1200:", "    belop = belop * 1.1", "    aar = aar + 1", "print(aar)"]) },
      D`### Oppgave 12 (3 poeng)
      Grafen viser hvor mange meter over bakken en drage er de første seks minuttene.`,
      { f: graf({ x: [0, 6.8], y: [0, 50], b: 400, h: 250, steg: 1, visX: 1, stegY: 5, visY: 10, xnavn: "min", ynavn: "meter", f: [{ f: x => 30 * x - 5 * x * x, fra: 0, til: 6, farge: "bla" }] }) },
      D`**a)** Når er dragen høyest, og hvor høyt er den da?

      **b)** Finn den gjennomsnittlige vekstfarten fra 0 til 2 minutter. Hva forteller tallet?

      **c)** Funksjonen er $h(x)=30x-5x^2$. For hvilke $x$ er den en modell for høyden? Begrunn svaret.

      ### Oppgave 13 (2 poeng)
      «Når noe øker med 10 % hvert år, er det doblet etter ti år.» Er påstanden riktig? Forklar uten å regne ut det nøyaktige tallet.

      ### Oppgave 14 (2 poeng)
      Folketallet i en bygd er i dag 2 000, og det synker med 3 % i året.

      **a)** Lag en modell $f(x)$ for folketallet om $x$ år.

      **b)** Hva forteller $f(-1)$?`,
      { tenk: D`Du er ferdig med del 1. Hvilke tre oppgaver var du mest usikker på? Skriv det ned før du ser på løsningene.`, svar: D`Her er svarene ulike. Det er nyttig å gjette før du får vite det. Var du sikker på noe som var galt, er det den oppgaven du lærer mest av.` }
    ], oppg: [
      O(1, D`Uten kalkulator: Regn ut $\frac{8\cdot 10^5}{2\cdot 10^{-2}}$ og skriv svaret på standardform.`, D`$4\cdot 10^{5-(-2)}=4\cdot 10^7$`),
      O(2, D`Uten kalkulator: En vare koster 480 kr etter at prisen er satt opp 20 %. Hva kostet den før?`, D`$\frac{480}{1,20}=400$ kr.`),
      O(3, D`Uten kalkulator: En taxi koster 90 kr i start og 20 kr per kilometer. En annen koster 50 kr i start og 25 kr per kilometer. Når er de like dyre?`, D`$90+20x=50+25x$ gir $40=5x$ og $x=8$ km.`),
      O(4, D`Uten kalkulator: Hva er størst, $1,1^{20}$ eller $1,2^{10}$? Bruk at $1,1^2=1,21$.`, D`$1,1^{20}=(1,1^2)^{10}=1,21^{10}$, og det er litt større enn $1,2^{10}$.`)
    ] },
/* ---------------------------------------------------------------- 9E */
  { navn: "Øvingseksamen, del 2", km: "KM322 KM330 KM325 KM328", inn: [
      D`Del 2 har færre, men lengre oppgaver. Du kan bruke egne notater på papir, trykte hjelpemidler og en enkel kalkulator, men ikke datamaskin. Sett av to timer. Det er 25 poeng.

      ### Oppgave 1 (4 poeng)
      Jonas låner 30 000 kr til en bruktbil. Renta er 9 % i året, altså 0,75 % per måned. Han betaler 1 200 kr hver måned.

      **a)** Hvor mye av den første innbetalingen er rente, og hvor mye er avdrag?

      **b)** Hvor mye skylder han etter to måneder?

      **c)** Jonas blir ferdig etter 28 måneder og har da betalt 33 347 kr. Hva har lånet kostet ham? Hva hadde skjedd hvis han betalte 220 kr i måneden?

      ### Oppgave 2 (6 poeng)
      Ida skal bygge hønsegård inntil låveveggen. Hun har 24 meter gjerde til de tre andre sidene. Bredden ut fra veggen er $x$ meter.`,
      { f: svg(420, 206, R(20, 12, 380, 26, "graa", { o: .4 }) + F.tx(210, 31, "låvevegg", { s: 16 }) + R(100, 38, 220, 120, "gronn", { o: .16, w: 1 }) + L(100, 38, 100, 158, { f: "oransje", b: 4 }) + L(100, 158, 320, 158, { f: "oransje", b: 4 }) + L(320, 158, 320, 38, { f: "oransje", b: 4 }) + F.tx(82, 104, "x", { s: 18 }) + F.tx(338, 104, "x", { s: 18 }) + F.tx(210, 184, "lengden langs veggen", { s: 16, v: 500 }), "Hønsegård inntil en låvevegg. Gjerdet går på tre sider, og de to korte sidene er x meter", 440) },
      D`**a)** Forklar at lengden langs veggen er $24-2x$, og at arealet er $A(x)=24x-2x^2$.

      **b)** Hvilke verdier kan $x$ ha?

      **c)** Lag en tabell, og tegn grafen til $A$ for hånd.

      **d)** Hvor stort kan arealet bli, og hvilke mål har hønsegården da?

      **e)** Ida vil at hver høne skal ha minst 4 m². Hvor mange høner er det plass til? Hvilke premisser bygger svaret på?

      ### Oppgave 3 (6 poeng)
      En gruppe elever målte hvor tykk isen på et vann var.`,
      { tab: [["Dager etter 1. desember", "0", "5", "10", "15", "20"], ["Tykkelse i cm", "6", "11", "17", "21", "27"]] },
      D`**a)** Tegn punktene i et koordinatsystem, og trekk en rett linje som passer så godt som mulig.

      **b)** Finn en lineær modell ut fra linja di.

      **c)** Når er isen 35 cm tykk etter modellen?

      **d)** Karim foreslår modellen $g(x)=6\cdot 1,078^x$ i stedet. Regn ut hva den gir etter 10, 20 og 40 dager. Hvilken av de to modellene vil du bruke? Begrunn svaret.

      ### Oppgave 4 (5 poeng)
      En klasse vil leie minibuss én dag. Firma A tar 590 kr og 2,50 kr per kilometer. Firma B tar 240 kr og 4,00 kr per kilometer.

      **a)** Hva koster en tur på 150 km hos hvert firma?

      **b)** For hvilke lengder er det billigst å velge firma A?

      **c)** Turen blir 400 km, og klassen velger firma A. Lag en modell for prisen per person når $n$ personer deler utgiften likt. Hvor mange må de være for at det skal koste under 200 kr hver?

      ### Oppgave 5 (4 poeng)
      Les teksten fra nettsida til en kommune:`,
      { les: "Vi kaster mindre!", tekst: D`Fra 2020 til 2025 gikk mengden restavfall ned fra 1 480 til 1 302 tonn. Det er 12 % mindre. Innbyggerne våre er blitt mye flinkere til å sortere!`, f: tabell([["År", "Innbyggere"], ["2020", "8 900"], ["2025", "8 100"]]), t: "Folketallet står et annet sted på nettsida." },
      D`**a)** Kontroller prosenten i teksten.

      **b)** Regn ut hvor mange kilo restavfall det var per innbygger hvert av de to årene.

      **c)** Vurder den siste setningen. Er det dekning for den?

      ### Før du leverer
      Bruk de siste minuttene på å lese svarene som om en annen hadde skrevet dem. I del 2 er det særlig tre ting som går i glemmeboka: enhetene, navn på aksene, og de små spørsmålene på slutten, som «hvilke premisser» og «begrunn svaret». De er poeng du alt har gjort det meste av arbeidet for.`,
      { eks: D`I oppgave 5 c) skriver en elev: «Nei, for de er færre.» Hva mangler?`, navn: "Fra påstand til begrunnelse", los: [
        D`Eleven har skjønt poenget, men sensor må se *tallene* som viser det.`,
        D`Et bedre svar har tre deler: et tall fra b), hva det betyr, og en konklusjon.`,
        D`Det kan godt være to setninger. Lengden er ikke målet.`] }
    ], oppg: [
      O(2, D`Med kalkulator: Et kredittkort har 1,9 % rente i måneden. Du skylder 8 000 kr og betaler 500 kr. Hvor mye skylder du etterpå?`, D`Rente: $8\,000\cdot 0,019=152$ kr. Avdrag: 348 kr. Du skylder 7 652 kr.`),
      O(3, D`Med kalkulator: Inntekten til en kafé er $I(p)=p(300-5p)$ kr når en bolle koster $p$ kr. Hvilken pris gir størst inntekt?`, D`Nullpunktene er 0 og 60. Toppen er i $p=30$, og $I(30)=4\,500$ kr.`),
      O(4, D`Med kalkulator: Et egg kjøles ned i vann. Temperaturen over vannets er 80 grader ved start og 45 grader etter 4 minutter. Lag en eksponentiell modell, og finn hvor mye som er igjen etter 10 minutter.`, D`$b^4=\frac{45}{80}=0,5625$, så $b\approx 0,866$. $f(x)=80\cdot 0,866^x$, og $f(10)\approx 19$ grader over vannet.`)
    ] },
/* ---------------------------------------------------------------- 9F */
  { navn: "Løsninger til del 1", km: "KM373 KM324 KM335", inn: [
      D`Rett ditt eget svar før du leser løsningen. Gi deg selv poeng for det som *står* på arket, ikke for det du tenkte. Mange av oppgavene kan løses på flere måter, og en annen vei er like god når utregningen henger sammen.`,
      { tab: [["Oppgave", "Svar"], ["1", D`$4,5\cdot 10^{-5}$ og $4\cdot 10^4$`], ["2", D`$3\cdot 10^{-1}$, $2^{-1}$, $\frac{3}{4}$, $5^0$, $\sqrt{10}$`], ["3", "800 kr og 33,3 %"], ["4", "5 prosentpoeng, 25 %"], ["5", D`A: $y=7,5x$. C: $y=\frac{60}{x}$. B er ingen av delene`], ["6", "16 km og 54 km/h"], ["7", "0,5 liter"], ["8", D`$P(x)=650x+400$, 2 350 kr og 4 timer`], ["9", "20 m. Påstanden er gal"], ["10", "250 og 225"], ["11", "2"], ["12", D`45 m etter 3 min, 20 m/min, $0\le x\le 6$`], ["13", "Nei, det er mer enn doblet"], ["14", D`$f(x)=2\,000\cdot 0,97^x$. Folketallet for ett år siden`]], t: "Kort fasit til del 1" },
      D`### Tallregning og prosent
      I de første oppgavene er det lett å gå for fort fram. Skriv ett mellomsteg mer enn du synes du trenger.`,
      { eks: D`Standardform og rekkefølge`, navn: "Oppgave 1 og 2", los: [
        D`Kommaet flyttes fem plasser mot høyre: $0,000\,045=4,5\cdot 10^{-5}$.`,
        D`$\frac{6}{1,5}=4$ og $\frac{10^7}{10^3}=10^4$. Svaret er $4\cdot 10^4$.`,
        D`Som desimaltall: $3\cdot 10^{-1}=0,3$. $2^{-1}=0,5$. $\frac{3}{4}=0,75$. $5^0=1$. $\sqrt{10}$ er litt over 3, for $3^2=9$.`] },
      { eks: D`Jakka og valget`, navn: "Oppgave 3 og 4", los: [
        D`600 kr er 75 % av den gamle prisen: $\frac{600}{0,75}=800$ kr.`,
        D`Økningen er 200 kr, og nå er det 600 kr som er helheten: $\frac{200}{600}=\frac{1}{3}\approx 33,3\,\%$.`,
        D`Partiet gikk fram $25-20=5$ prosentpoeng. Det er $\frac{5}{20}=25\,\%$.`] },
      D`Legg merke til at jakka gikk *ned* 25 % og *opp* 33,3 % og endte på samme pris. Er du usikker på hva som er helheten, spør du: Prosent av hva? Det er alltid tallet du begynner på.

      ### Sammenhenger og enheter
      For å skille tabellene i oppgave 5 er det nok med to prøver: Er $\frac{y}{x}$ den samme hele veien? Er $x\cdot y$ det? Er svaret nei på begge, er de ingen av delene, også når tallene øker pent og jevnt som i tabell B.`,
      { eks: D`Tabeller, fart og blanding`, navn: "Oppgave 5, 6 og 7", los: [
        D`A: $\frac{15}{2}=\frac{30}{4}=\frac{45}{6}=7,5$. Proporsjonale, $y=7,5x$.`,
        D`B: $\frac{10}{2}=5$, men $\frac{14}{4}=3,5$. $2\cdot 10=20$, men $4\cdot 14=56$. Ingen av delene.`,
        D`C: $2\cdot 30=4\cdot 15=6\cdot 10=60$. Omvendt proporsjonale, $y=\frac{60}{x}$.`,
        D`40 minutter er $\frac{2}{3}$ time: $24\cdot\frac{2}{3}=16$ km.`,
        D`$15\cdot 3,6=54$ km/h.`,
        D`Det er $1+7=8$ deler: $\frac{4}{8}=0,5$ liter saft.`] },
      { eks: D`Verkstedet og stoppelengden`, navn: "Oppgave 8 og 9", los: [
        D`$P(x)=650x+400$, og $P(3)=1\,950+400=2\,350$ kr.`,
        D`$650x+400=3\,000$ gir $650x=2\,600$ og $x=4$ timer.`,
        D`$s=0,3\cdot 40+0,005\cdot 40^2=12+8=20$ m.`,
        D`Ved 80 km/h: $24+0,005\cdot 6\,400=24+32=56$ m. Det er nesten tre ganger så langt.`,
        D`Påstanden er gal. Det første leddet dobles, men det andre blir fire ganger så stort, for farten er opphøyd i andre.`] },
      D`### Regneark, program og graf
      Når du skal lese et program uten datamaskin, lager du en liten tabell over hva variablene er etter hver runde. Da slipper du å holde alt i hodet, og du får vist hva du tenker.`,
      { eks: D`Regnearket og programmet`, navn: "Oppgave 10 og 11", f: tabell([["Runde", "belop", "aar"], ["start", "1000", "0"], ["1", "1100", "1"], ["2", "1210", "2"]]), los: [
        D`D2 er $3\cdot 40=120$ og D3 er $10\cdot 13=130$. D4 viser 250.`,
        D`D5 viser $250\cdot 0,9=225$. Det kan bety at de fikk 10 % rabatt.`,
        D`Programmet finner hvor mange år det tar før 1 000 kr er blitt minst 1 200 kr når beløpet øker med 10 % i året.`,
        D`Etter to runder er beløpet 1 210, og da stopper løkka. Det skriver 2.`] },
      { eks: D`Dragen`, navn: "Oppgave 12", los: [
        D`Toppen er midt mellom 0 og 6, altså etter 3 minutter. Da er dragen 45 meter over bakken.`,
        D`Etter 2 minutter er den på 40 meter: $\frac{40-0}{2-0}=20$ meter per minutt. Så fort stiger den i snitt de to første minuttene.`,
        D`Modellen gjelder for $0\le x\le 6$. Utenfor det er $h(x)$ negativ, og en drage flyr ikke under bakken.`] },
      { eks: D`Påstanden og bygda`, navn: "Oppgave 13 og 14", los: [
        D`Øker det med 10 % av det *første* beløpet hvert år, blir det 100 % på ti år, altså nøyaktig doblet.`,
        D`Men fra det andre året regnes prosenten av et større tall. Derfor er det mer enn doblet etter ti år. Påstanden er gal.`,
        D`$f(x)=2\,000\cdot 0,97^x$.`,
        D`$f(-1)$ er folketallet for ett år siden, hvis det sank like mye da. Det må ha vært litt over 2 000.`] },
      { feil: D`$f(-1)$ finnes ikke, for et år kan ikke være negativt.`, rett: D`$x$ er antall år *fra i dag*. Da er $-1$ i fjor. Om modellen passer så langt tilbake, er et annet spørsmål, og det må du vurdere hver gang.` },
      D`Fikk du under halvparten av poengene, er det ikke et tegn på at du ikke får til faget. Det er en liste over hva du skal øve på. Finn kapittelet, gjør oppgavene med to og tre prikker, og prøv igjen om en uke.`
    ], oppg: [
      O(3, D`Velg den oppgaven i del 1 som gikk dårligst. Lag en ny oppgave av samme type med andre tall, og løs den.`, D`Her er svarene ulike. Kan du lage oppgaven slik at tallene går opp, har du forstått den.`),
      O(4, D`En annen elev svarte $15:3,6\approx 4,2$ km/h på oppgaven om 15 m/s. Hvordan kan man se at det er galt, uten å huske regelen?`, D`15 meter i sekundet er raskere enn noen kan løpe. 4,2 km/h er vanlig gange. Svaret må være større enn 15, for på en time går det 3 600 sekunder.`)
    ] },
/* ---------------------------------------------------------------- 9G */
  { navn: "Løsninger til del 2", km: "KM322 KM330 KM325 KM328", inn: [
      D`I del 2 er det flere spørsmål der svaret er avhengig av hva du velger. Linja di i oppgave 3 blir ikke helt lik den som står her. Det er i orden, så lenge du viser hvilke punkter du brukte.`,
      { eks: D`Lånet til Jonas`, navn: "Oppgave 1", los: [
        D`Rente den første måneden: $30\,000\cdot 0,0075=225$ kr. Avdrag: $1\,200-225=975$ kr.`,
        D`Han skylder $30\,000-975=29\,025$ kr. Neste rente er $29\,025\cdot 0,0075\approx 217,69$ kr.`,
        D`Etter to måneder: $29\,025-(1\,200-217,69)=28\,042,69$ kr.`,
        D`Lånet kostet $33\,347-30\,000=3\,347$ kr.`,
        D`Med 220 kr i måneden betaler han mindre enn renta på 225 kr. Da vokser gjelda, og han blir aldri ferdig.`] },
      D`Det siste spørsmålet er det viktigste i oppgaven. Mange husker at lave månedsbeløp høres bra ut, men du kan nå vise med ett regnestykke når de er for lave: når de er mindre enn renta.`,
      { eks: D`Hønsegården til Ida`, navn: "Oppgave 2", f: graf({ x: [0, 13], y: [0, 80], b: 400, h: 240, steg: 1, visX: 2, stegY: 10, visY: 20, xnavn: "meter", ynavn: "m²", f: [{ f: x => 24 * x - 2 * x * x, fra: 0, til: 12, farge: "gronn" }], punkt: punkter([[2, 40], [4, 64], [6, 72], [8, 64], [10, 40]]) }), los: [
        D`To sider er $x$. Resten av gjerdet, $24-2x$, går langs veggen. Arealet er $x(24-2x)=24x-2x^2$.`,
        D`Begge sidene må være større enn null: $0<x<12$.`,
        { t: "Tabell til grafen:", f: tabell([["$x$", "2", "4", "6", "8", "10"], ["$A(x)$", "40", "64", "72", "64", "40"]]) },
        D`Toppen er midt mellom 0 og 12: $x=6$, og $A(6)=72$ m². Hønsegården er da 6 m ut fra veggen og 12 m langs den.`,
        D`$\frac{72}{4}=18$ høner. Det bygger på at Ida bruker alt gjerdet, at det ikke trengs en port eller plass til et hønsehus, og at 4 m² er nok.`] },
      { eks: D`Isen på vannet`, navn: "Oppgave 3", f: graf({ x: [0, 42], y: [0, 60], b: 440, h: 270, steg: 5, visX: 10, stegY: 10, xnavn: "dager", ynavn: "cm", f: [{ f: x => 1.05 * x + 6, fra: 0, til: 40, navn: "lineær", navnX: 33, ved: -1, farge: "bla" }, { f: x => 6 * 1.078 ** x, fra: 0, til: 30.6, navn: "eksponentiell", navnX: 26, ved: 1, farge: "oransje" }], punkt: punkter([[0, 6], [5, 11], [10, 17], [15, 21], [20, 27]], "rod") }), los: [
        D`En linje gjennom $(0, 6)$ og $(20, 27)$ passer godt med alle punktene.`,
        D`Stigningstallet er $\frac{27-6}{20-0}=1,05$, så $f(x)=1,05x+6$.`,
        D`$1,05x+6=35$ gir $x=\frac{29}{1,05}\approx 27,6$, altså etter omtrent 28 dager.`,
        D`$g(10)\approx 12,7$, $g(20)\approx 26,9$ og $g(40)\approx 121$.`,
        D`Etter 10 dager ble det målt 17 cm. Den lineære gir 16,5 og den eksponentielle 12,7. Den lineære passer best.`,
        D`121 cm is etter 40 dager er dessuten urimelig. Men heller ikke den lineære kan brukes lenge: Den gjelder så lenge det er like kaldt.`] },
      D`Det er fristende å si at den eksponentielle modellen er bra fordi den treffer både første og siste punkt. Se alltid på punktene *mellom* også.`,
      { eks: D`Minibussen`, navn: "Oppgave 4", los: [
        D`A: $590+2,50\cdot 150=965$ kr. B: $240+4,00\cdot 150=840$ kr.`,
        D`$590+2,5x=240+4x$ gir $350=1,5x$ og $x\approx 233$ km.`,
        D`A har lavest pris per kilometer og er derfor billigst for turer på mer enn omtrent 233 km.`,
        D`400 km hos A koster $590+1\,000=1\,590$ kr. Per person: $p(n)=\frac{1\,590}{n}$.`,
        D`$\frac{1\,590}{200}=7,95$. De må være minst 8.`] },
      { eks: D`Restavfallet`, navn: "Oppgave 5", los: [
        D`$\frac{1\,302}{1\,480}\approx 0,880$, altså 12 % ned. Prosenten er riktig.`,
        D`2020: $\frac{1\,480\,000}{8\,900}\approx 166$ kg. 2025: $\frac{1\,302\,000}{8\,100}\approx 161$ kg per innbygger.`,
        D`Per person er nedgangen bare omtrent 3 %. Folketallet sank med 9 %, så det meste av nedgangen kommer av at de er færre.`,
        D`Det er altså liten dekning for «mye flinkere». Tallene sier heller ikke om folk *sorterer* mer. De kan ha kastet mindre av andre grunner.`] },
      { feil: D`Kommunen lyver, for prosenten er bare 3.`, rett: D`Begge prosentene er riktige. De svarer på to ulike spørsmål. Det som er galt, er at den ene er brukt til å svare på det andre. Skriv det slik, så er du både mer presis og vanskeligere å motsi.` },
      D`Kjenner du igjen den siste oppgaven? Det er spørsmål én på premisslista: Hva gjelder tallet for? De åtte spørsmålene er ikke bare for ferjer. De passer på nesten alle oppgaver der noen har skrevet en setning om et tall.

      ### Hvor bra gikk det?
      Legg sammen poengene fra begge delene. Det finnes ingen fast grense mellom karakterene her, og på en ekte eksamen er det sensorene som vurderer helheten. Se heller på hvilke *typer* poeng du mistet: regning, forklaring eller vurdering. Mistet du mest på den siste, er kapittel 7 og 8 stedet å lese en gang til.`
    ], oppg: [
      O(3, D`Bruk to andre punkter i isoppgaven, $(5, 11)$ og $(15, 21)$. Hvilken modell får du, og når er isen 35 cm tykk?`, D`Stigningstallet er $\frac{10}{10}=1$, og $f(x)=x+6$. $x+6=35$ gir 29 dager. Det er nesten det samme.`),
      O(4, D`Hønsegården legges fritt på et jorde, uten vegg. Hvor stort areal kan 24 meter gjerde gi som et rektangel?`, D`Sidene er $x$ og $12-x$. $A(x)=12x-x^2$ har toppen i $x=6$. Det gir et kvadrat på 36 m², halvparten så mye som med veggen.`),
      O(5, D`Skriv om teksten på nettsida til kommunen slik at alle setningene har dekning i tallene. Den skal fortsatt være på høyst 30 ord.`, D`For eksempel: «Restavfallet gikk ned 12 % fra 2020 til 2025. Det meste skyldes at vi er blitt færre. Hver innbygger kastet 161 kg i 2025, mot 166 kg i 2020.»`)
    ] },
/* ---------------------------------------------------------------- 9H */
  { navn: "Fylkestinget", km: "KM325 KM328", inn: [
      D`Ti minutter, ett ark og en tavle. På folkemøtet 28. mai tegnet Ylva to søyler for hånd: hurtigbåten 27,9, batteriferja 29,1. Hun begynte aksen på null. Da var de nesten like høye, og det sa hun også: «Det ser ut som ingenting. Det er 1,2 millioner kroner i året.»

      Noen buet. Det var første gang i livet hun ble buet på, og det var av naboer. En av dem spurte hvorfor de ikke bare kunne ha latt være å si det. «Fordi fylket har det samme regnearket», sa Brage. Så satte han seg igjen, rød i ansiktet.

      Da reiste mannen med hunden seg. Han het Kåre, og han jobbet kveldsvakt på sykehjemmet på Ytterneset. Forsvant de seineste avgangene, måtte han bytte vakt. «To komma én», sa han. «Det er meg og hunden.»

      Det sto ikke i noen celle. Samira skrev det på arket.`,
      { eks: D`Hvor mye er 1,2 millioner kroner per reise når det blir omtrent 64 400 reiser i året?`, navn: "Det siste regnestykket", los: [
        D`$\frac{1\,200\,000}{64\,400}\approx 18,60$ kr.`,
        D`Det koster altså fylket 19 kroner mer per reise at folk kan ta med bilen.`,
        D`Premissene: De seineste avgangene er borte, like mange reiser som i 2025, og regnestykket kan bomme med mer enn hele forskjellen.`] },
      { les: "Tirsdag 16. juni", tekst: D`Fylkestinget har 43 medlemmer. Ylva fikk tre minutter, for hun snakket på vegne av ungdomsrådet.

        «Er det billigst for fylket å beholde ei ferje?» spurte en av dem før hun rakk å begynne.

        Ylva så på Oddvar, som satt bakerst på tilhørerplassene. Deretter så hun på arket.

        «Nei», sa hun. «Det koster 1,2 millioner mer i året. Det er 19 kroner per reise. Vi tror det er verdt det. Men det er noe vi *mener*, og det andre er noe vi har regnet ut.»` },
      D`Så begynte ordskiftet. En representant sa at 1,2 millioner var det samme som skolebussen i hennes kommune, og at den også var viktig. Ingen hadde noe godt svar på det, for det var sant. En annen sa at han hadde sittet der i tolv år, og at dette var den første saken der begge sidene hadde det samme tallet.`,
      { les: "Klokka 14.20", tekst: D`«Hva har dere gått ut fra?» spurte en tredje. Samira, som satt ved siden av Oddvar, lo så høyt at hun måtte gå ut på gangen.

        Så stemte de. 24 var for batteriferja, og 19 var imot.` },
      D`Matematikken avgjorde ikke saken. Den avgjorde hva saken kostet. Resten var politikk, og det skal det være. Et regneark kan si hva noe koster, og hvem som betaler. Det kan ikke si hva en øy er verdt.

      Men tenk på hva som hadde skjedd hvis Ylva hadde svart ja. Berit satt i salen med det samme regnearket. Det hadde tatt ett minutt å vise at det var galt, og da hadde ingen trodd på resten heller.`,
      { f: svg(460, 176, bolger(8, 296, 150) + R(312, 146, 140, 24, "graa", { o: .4 }) + ferge(150, 146, 2, { biler: 4 }) + R(292, 30, 160, 76, "gul", { o: .3, r: 4 }) + F.tx(372, 62, "Plass til 35 biler.", { s: 16 }) + F.tx(372, 88, "I snitt 3,4.", { s: 16 }) + L(372, 106, 372, 146, { b: 3 }), "Ferja ved kai og et skilt på kaia der det står: Plass til 35 biler. I snitt 3,4.", 500), t: "Skiltet på ferjekaia på Lomvær. Randi har skrudd det opp selv." },
      D`På ferja hjem sto Oddvar ved rekka. Det blåste, og han sa ikke noe før de var halvveis.

      «Så tapte vi, da», sa han.

      «Vi fikk ferja», sa Ylva.

      «Uten kveldene. Og alle vet at den er dyrest.» Han så på øya som ble større. «Jeg har tapt før», sa han. «Aldri så billig.»

      Den nye ferja skal gå fra 1. januar 2028. Da er de fire i det siste skoleåret sitt og får bruke den i et halvt år. Brage har alt regnet ut hvor mange turer det blir. Samira har spurt hva han har gått ut fra.`,
      { tenk: D`Den nye kontrakten gjelder i ti år. Hvilke av tallene i det felles regnearket ville du ha kontrollert om igjen i 2032, og hvorfor?`, svar: D`For eksempel antall reiser og biler (har folketallet fortsatt å øke?), strømprisen (den kan svinge mye), vedlikeholdet av batteriet og hvor mange som ville ha brukt de seineste avgangene. En modell må prøves mot nye målinger, ellers er den bare en gammel gjetning.` }
    ], oppg: [
      O(1, D`Hvor mange prosent av medlemmene i fylkestinget stemte for batteriferja?`, D`$\frac{24}{43}\approx 55,8\,\%$.`),
      O(2, D`Hvor stor blir ekstrautgiften for fylket i løpet av hele kontrakten på ti år? Hvor mange prosent er det av det batteriferja koster?`, D`$1,2\cdot 10=12$ millioner kr. $\frac{1,2}{29,1}\approx 4,1\,\%$.`),
      O(3, D`Brage regner med 190 skoledager i året, og at halvparten av dem er etter nyttår. Han tar ferja fram og tilbake hver skoledag. Hvor mange turer får han med den nye ferja? Hvilke premisser er tvilsomme?`, D`$95\cdot 2=190$ turer. Tvilsomt: at ferja blir ferdig i tide, at det er like mange skoledager før og etter nyttår, og at han aldri er syk eller sover over på fastlandet.`),
      O(5, D`Finn en sak der du bor der folk er uenige, og der det finnes tall. Skriv ned hva som er regnet ut, og hva som er meninger. Bruk minst fire av de åtte spørsmålene på premisslista.`, D`Her er svarene ulike. Et godt svar har kilder til tallene, sier hvilke premisser hver side bruker, og nevner minst ett tall som er ubeleilig for den siden du selv er enig med.`)
    ] }
  ],
  sam: [
    D`**Vurdering:** Vis forståelse, metode, modell, begrunnelse og rimelighet, ikke bare svaret.`,
    D`**Eksamen fra våren 2027:** To deler på papir, uten datamaskin. Del 1 uten hjelpemidler, del 2 med egne notater og enkel kalkulator. Sjekk udir.no.`,
    D`**For hånd:** tabell og graf, toppen midt mellom to like verdier, prøving med system, rot for å finne vekstfaktoren.`,
    D`**Kalkulatoren:** Overslag først, parentes rundt teller og nevner, og avrunding til slutt.`,
    D`**Et godt svar** har utregning, enhet og en setning, og det sier hva du har gått ut fra.`],
  samf: svg(480, 132, [["Regn", "og vis hvordan", "bla"], ["Forklar", "hva tallet betyr", "oransje"], ["Vurder", "om det stemmer", "gronn"]].map(([t, u, f], i) => R(10 + i * 158, 30, 144, 74, f, { o: .2, r: 6 }) + F.tx(82 + i * 158, 62, t, { s: 18 }) + F.tx(82 + i * 158, 88, u, { s: 15, v: 500 })).join(""), "Tre bokser: Regn og vis hvordan. Forklar hva tallet betyr. Vurder om det kan stemme.", 520) }
]];
}
