/* Matte 10, kapittel 8: Python. Tegnesakene og tallene i rammen står i matte-10.js.
   Alle programmene er kjørt med Python 3, og utskriften i boka er det programmet skrev. Endres et program, må det kjøres på nytt. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Python", laer: [
    "Lese et program linje for linje og si hva det skriver",
    "Forklare hva et helt program gjør, med egne ord",
    "Finne og rette feil, også når programmet kjører",
    "Bruke et program til å utforske tall og finne moteksempler",
    "Forklare hvorfor mange riktige eksempler ikke er et bevis"],
  inn: [D`I mai hadde Runde to elleve reparasjoner, og Malene skrev ut like mange kvitteringer. Hver gang måtte hun regne ut prisen på nytt: hundre kroner, pluss hundre og femti per time. En gang falt kommaet i 175,0 ut, og hun ba om 1750 kroner for en halvtimes jobb.

    «Dette kan maskinen gjøre», sa Amira. Hun hadde lært Python på skolen. Et program gjør ikke feil av å være trøtt. Det gjør nøyaktig det du har skrevet, og det kan være et problem i seg selv: Har du skrevet noe annet enn det du mente, får du et galt svar på et millisekund.

    I dette kapitlet handler det mest om å *lese* kode. De fleste kommer til å bruke programmer andre har laget, enten det er mennesker eller kunstig intelligens. Da er det nyttig å kunne se om de gjør det de skal.`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Les koden", ferd: ["m10-kode"], antall: [1, 1, 1, 1, 0], inn: [
      D`Python leser linjene ovenfra og ned, én om gangen. En **variabel** er et navn på noe som er lagret. Tegnet = betyr *legg det som står til høyre, inn i variabelen til venstre*. Det er ikke det samme som likhetstegnet i en likning.`,
      { f: kode(["timer = 3", "pris = 100 + 150 * timer", "timer = timer + 1", "print(timer, pris)"], { ut: ["4 550"] }), t: "Prisen ble regnet ut mens timer var 3. Den endrer seg ikke av seg selv etterpå." },
      D`Linje 3 er umulig som likning, for ingen tall er én større enn seg selv. Som kode betyr den: Ta det som ligger i *timer*, legg til 1, og legg svaret tilbake.

      ### Løkker
      En **for-løkke** gjentar linjene som er rykket inn. *range(1, 5)* gir 1, 2, 3 og 4. Det siste tallet er aldri med. En **while-løkke** gjentar så lenge en betingelse er sann.`,
      { eks: D`Følg programmet med en tabell. Hva skriver det?`, f: kode(["total = 0", "for t in [1, 2, 0.5]:", "    pris = 100 + 150 * t", "    total = total + pris", "print(total)"], { ut: ["825.0"] }), los: [
        D`Lag én kolonne for hver variabel og én rad for hver runde.`,
        D`Runde 1: $t=1$, pris 250 og total 250. Runde 2: $t=2$, pris 400 og total 650. Runde 3: $t=0,5$, pris 175 og total 825.`,
        D`*print* står uten innrykk og kjøres bare én gang, etter løkka. Python bruker punktum som desimaltegn, og skriver 825.0 fordi det er regnet med et desimaltall.`] },
      { tab: [["Runde", "t", "pris", "total"], ["før", "", "", "0"], ["1", "1", "250", "250"], ["2", "2", "400", "650"], ["3", "0.5", "175", "825"]], t: "En slik tabell er det sikreste verktøyet du har når du skal lese kode på en prøve." },
      D`### Valg
      Med *if*, *elif* og *else* velger programmet én vei. Det prøver vilkårene ovenfra og tar det *første* som er sant. Legg merke til to tegn: == spør om to ting er like, og % gir *resten* ved deling. $17:5$ er 3 med 2 i rest, så 17 % 5 er 2, og 17 // 5 er 3.`,
      { f: kode(["def pris(timer):", "    if timer <= 0.25:", "        return 50", "    elif timer > 5:", "        return 90 * timer + 400", "    else:", "        return 150 * timer + 100", "", "print(pris(0.25), pris(2), pris(6))"], { ut: ["50 400 940"] }), t: "Et forslag til nye priser. def lager en funksjon, og return gir svaret tilbake." },
      D`En **funksjon** i Python likner en funksjon i matematikken: Du gir den et tall, og den gir ett tilbake. Funksjonen over har en *delt forskrift*. Den er lik $150x+100$ for noen verdier av $x$ og $90x+400$ for andre. Slike funksjoner er vanlige i virkeligheten, for eksempel i skatt, porto og strømpriser.`,
      { tab: [["I matematikk", "I Python"], [D`$2x^2-3$`, "2 * x ** 2 - 3"], [D`$\frac{a+b}{2}$`, "(a + b) / 2"], [D`$x\le 5$`, "x <= 5"], [D`$x=5$ (er de like?)`, "x == 5"], [D`$x\ne 5$`, "x != 5"], [D`$\sqrt{x}$`, "x ** 0.5"]], t: "Gangetegnet må alltid skrives." },
      { feil: D`*for i in range(5)* går fra 1 til 5.`, rett: D`Den gir 0, 1, 2, 3 og 4. Det er fem runder, men verken 5 eller starten du kanskje ventet. Skal du ha 1 til 5, må du skrive *range(1, 6)*.` },
      { regel: D`1. Les hele programmet én gang, og gjett hva det skal gjøre.
        2. Lag en tabell med variablene, og følg runde for runde.
        3. Se nøye på innrykket: Hva er *inni* løkka, og hva kommer etterpå?
        4. Kontroller den første og den siste runden ekstra godt.`, navn: "Å lese et program" }
    ], oppg: [
      O(1, D`Hva skriver programmet?`, D`14`, { f: kode(["a = 5", "b = a + 4", "a = a + b", "print(a)"], { feil: true }) }),
      O(1, D`Hva svarer Python? a) 23 // 4 b) 23 % 4 c) 3 ** 3 d) 10 / 4`, D`a) 5 b) 3 c) 27 d) 2.5`),
      O(2, D`Hva skriver programmet, og hva gjør det?`, D`20. Det legger sammen partallene 2, 4, 6 og 8.`, { f: kode(["s = 0", "for i in range(2, 9, 2):", "    s = s + i", "print(s)"], { feil: true }) }),
      O(3, D`Følg programmet med en tabell. Hvor mange linjer skriver det?`, D`Tre linjer: 40, 20 og 10. Når $x$ er 5, er ikke $x>5$ sant, og løkka stopper.`, { f: kode(["x = 40", "while x > 5:", "    print(x)", "    x = x // 2"], { feil: true }) }),
      O(3, D`I eksempelet la programmet sammen prisene for tre jobber. Hva må endres hvis det skal finne *gjennomsnittet*?`, D`Siste linje: *print(total / 3)*. Bedre: lagre lista i en variabel *l* og bruk *len(l)*, så virker det for alle lengder.`),
      O(4, D`Hva skriver programmet for *n = 5*? Skriv en formel for svaret med $n$.`, D`15. Summen av tallene fra 1 til $n$: $\frac{n(n+1)}{2}$`, { f: kode(["n = 5", "k = 0", "for i in range(1, n + 1):", "    for j in range(i):", "        k = k + 1", "print(k)"], { feil: true }) }),
      O(5, D`Skriv en Python-funksjon *trinnskatt(lonn)* for 2027 som gir 0 opp til 235 150, 1,7 % av det som er over opp til 331 050, og i tillegg 4,0 % av det som er over 331 050. (Se bort fra høyere trinn.) Hva gir den for 480 000?`, D`Med *if lonn <= 235150: return 0*, *elif lonn <= 331050: return (lonn - 235150) \* 0.017* og *else: return 95900 \* 0.017 + (lonn - 331050) \* 0.04*. Svaret er 7588,30.`)
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Forklar og finn feilen", ferd: ["m10-python"], antall: [1, 1, 1, 1, 1], inn: [
      D`Se på programmet. Hva gjør det?`,
      { f: kode(["salg = [6600, 1700, 1200, 3500, 5300, 4000]", "storst = salg[0]", "for s in salg:", "    if s > storst:", "        storst = s", "print(storst)"], { ut: ["6600"] }), t: "Lista er det Runde to solgte sykler for på de seks første salgsdagene." },
      D`Du kan svare på to måter. Den første: *Den lager en variabel, går gjennom lista, og hvis s er større enn storst, settes storst lik s.* Det er sant, men det er bare koden om igjen. Den andre: *Den finner den største verdien i lista. Den begynner med den første og bytter når den møter en større.* Da viser du at du har forstått. En god forklaring sier først **hva** programmet er til, og så **hvordan** det får det til.

      En **liste** er flere verdier i rekkefølge. Den første har nummer 0, så *salg[0]* er 6600. *len(salg)* er antallet, her 6.

      ### Tre slags feil
      - **Skrivefeil:** Et kolon mangler, eller en parentes er ikke lukket. Python stopper med en gang og sier omtrent hvor.
      - **Kjørefeil:** Koden er riktig skrevet, men noe umulig skjer underveis, for eksempel deling på null.
      - **Tankefeil:** Programmet kjører uten problemer og gir galt svar. Ingen sier fra. Det er den farligste.`,
      { eks: D`Programmet skal finne gjennomsnittet av salgene. Finn feilen.`, f: kode(["salg = [6600, 1700, 1200, 3500, 5300, 4000]", "total = 0", "for s in salg:", "    total = s", "print(total / len(salg))"], { ut: ["666.6666666666666"] }), los: [
        D`*Kan svaret stemme?* Det minste salget er 1200. Et gjennomsnitt kan ikke være mindre enn det minste tallet. Altså er noe galt, selv om Python ikke klager.`,
        D`*Følg variabelen:* total blir 6600, så 1700, så 1200 og til slutt 4000. Den blir *byttet ut* hver gang i stedet for å vokse.`,
        D`*Rett:* Linje 4 skal være *total = total + s*. Da blir summen 22 300 og gjennomsnittet omtrent 3717 kroner.`,
        D`*Prøv igjen med en liste du kan regne ut i hodet*, for eksempel [10, 20, 30]. Svaret skal bli 20.`] },
      D`Legg merke til rekkefølgen. Først spurte vi om svaret var *rimelig*, og så lette vi etter feilen. Den som ikke gjør et overslag, oppdager aldri at det finnes en feil.

      ### Sjekk kantene
      Mange feil bor der noe begynner eller slutter. Er det < eller <=? Er den siste med? Prøv derfor alltid tre tall: ett tydelig innenfor, ett tydelig utenfor og ett *akkurat på* grensen.`,
      { eks: D`Regelen er at alle som er 16 eller eldre, betaler full pris. Hvorfor er dette programmet feil?`, f: kode(["def billett(alder):", "    if alder > 16:", "        return 120", "    return 60", "", "print(billett(12), billett(30), billett(16))"], { ut: ["60 120 60"] }), los: [
        D`12 og 30 gir riktig svar. Tester du bare med dem, ser alt fint ut.`,
        D`16 ligger på grensen og gir 60. Det skulle vært 120, for 16-åringer er med.`,
        D`Rett til *alder >= 16*.`] },
      { regel: D`- *Hva:* én setning om hva programmet er til.
        - *Hvordan:* det viktigste steget, med vanlige ord.
        - *Når:* Hvilke verdier virker det for? Hva skjer med null, negative tall eller en tom liste?
        - *Test:* et tall du vet svaret på, og tallene på grensen.`, navn: "Å forklare og kontrollere et program" },
      D`Det samme gjelder når koden er skrevet av et program med kunstig intelligens. Slike programmer skriver ofte kode som virker, og av og til kode som *ser* riktig ut. De kan ikke vite hva du egentlig trengte. Det er du som må lese den, teste den og stå for svaret.`
    ], oppg: [
      O(1, D`Skrivefeil, kjørefeil eller tankefeil? a) Du deler på antallet i en tom liste. b) Du har glemt kolon etter *while x > 0*. c) Du har skrevet 0.25 i stedet for 1.25 når prisen skal øke med 25 %.`, D`a) kjørefeil b) skrivefeil c) tankefeil`),
      O(2, D`Forklar med én setning hva programmet gjør. Hva skriver det?`, D`Det teller hvor mange av salgsdagene som ga 4000 kr eller mer. Det skriver 3.`, { f: kode(["salg = [6600, 1700, 1200, 3500, 5300, 4000]", "a = 0", "for s in salg:", "    if s >= 4000:", "        a = a + 1", "print(a)"], { feil: true }) }),
      O(3, D`Programmet skal legge sammen tallene fra 1 til 10. Det skriver 45. Hva er feil?`, D`*range(1, 10)* stopper på 9. Det skal stå *range(1, 11)*, og svaret er 55.`, { f: kode(["s = 0", "for i in range(1, 10):", "    s = s + i", "print(s)"], { feil: true }) }),
      O(3, D`Programmet skal sette ned prisen med 20 % og så legge på 25 % avgift. Hva skriver det? Hvilken feil er det?`, D`420.0. Avgiften er regnet av prisen *før* avslaget. Linje 3 skal være *avgift = ny \* 0.25*, og svaret blir 400.0.`, { f: kode(["pris = 400", "ny = pris * 0.8", "avgift = pris * 0.25", "print(ny + avgift)"], { feil: true }) }),
      O(4, D`Løkka stopper aldri. Hvorfor? Rett den på to måter.`, D`$x$ blir 10, 7, 4, 1, $-2$ … og er aldri nøyaktig 0. Bruk *while x > 0*, eller la steget være 1, 2, 5 eller 10.`, { f: kode(["x = 10", "while x != 0:", "    print(x)", "    x = x - 3"], { feil: "uendelig" }) }),
      O(4, D`En elev skal finne ut om et tall er primtall. Prøv programmet med 7, 9 og 1. Når svarer det feil?`, D`7: True. 9: False. 1: True, men 1 er ikke et primtall. Legg til *if n < 2: return False*.`, { f: kode(["def primtall(n):", "    for d in range(2, n):", "        if n % d == 0:", "            return False", "    return True"], { feil: true }) }),
      O(5, D`Lag et kort program med én tankefeil. Skriv hva det *skal* gjøre, og la en annen finne feilen uten å kjøre det.`, D`Åpen oppgave. Gode steder å gjemme en feil: grensen i *range*, > i stedet for >=, en variabel som ikke blir satt til null, eller en linje med feil innrykk.`)
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Utforsk tall", ferd: ["m10-utforsk"], inn: [
      D`Et program kan prøve tusen tall mens du blunker. Derfor er det et godt verktøy når du vil *oppdage* noe. Arbeidet går i fem steg:
      1. Regn ut noen tilfeller for hånd.
      2. Skriv et program som gir de samme svarene.
      3. La det prøve mange flere, og se etter et mønster.
      4. Skriv mønsteret som en påstand, en **hypotese**.
      5. Bevis den, eller finn ett **moteksempel**.`,
      { eks: D`Regn ut $n^3-n$ for noen hele tall. Er det noe de har felles?`, f: kode(["for n in range(2, 9):", "    print(n ** 3 - n, end=\" \")"], { ut: ["6 24 60 120 210 336 504"] }), los: [
        D`*For hånd:* $2^3-2=6$ og $3^3-3=24$. Programmet stemmer med det.`,
        D`*Mønster:* Alle er i 6-gangen. Hypotese: $n^3-n$ er delelig med 6 for alle hele tall $n$.`,
        D`*Prøv flere:* Et program kan sjekke at *(n \*\* 3 - n) % 6* er 0 for alle tall til 1000. Det gjør det.`,
        D`*Bevis:* $n^3-n=n(n^2-1)=(n-1)\cdot n\cdot (n+1)$ etter konjugatsetningen. Det er tre hele tall på rad. Minst ett av dem er partall, og ett er i 3-gangen. Da er produktet delelig med både 2 og 3, altså med 6.`] },
      D`Hvorfor trengte vi steg 5? Programmet hadde jo prøvd tusen tall. Se på dette, som Amira viste de andre i en pause.`,
      { eks: D`Er $n^2-n+41$ alltid et primtall?`, f: kode(["def primtall(n):", "    if n < 2:", "        return False", "    for d in range(2, n):", "        if n % d == 0:", "            return False", "    return True", "", "n = 1", "while primtall(n ** 2 - n + 41):", "    n = n + 1", "print(n, n ** 2 - n + 41)"], { ut: ["41 1681"] }), los: [
        D`For hånd: 41, 43, 47, 53, 61. Alle er primtall.`,
        D`Programmet leter etter det første tallet der det *ikke* stemmer. Det går bra 40 ganger på rad. Så kommer $n=41$.`,
        D`Der er $41^2-41+41=41^2=1681$, og det er $41\cdot 41$. Hypotesen er falsk.`] },
      { feil: D`Det stemte for 40 tall på rad, så det stemmer alltid.`, rett: D`Rett 40 ganger, og likevel feil. Ett moteksempel er nok til å felle en påstand. Hvor mange eksempler som helst er ikke nok til å bevise den, for det finnes uendelig mange tall igjen.` },
      D`Datamaskinen er altså best til to ting: å gi deg ideer, og å ødelegge dårlige. Beviset må komme fra algebra eller fra en figur, slik du gjorde i kapittel 1.

      ### Når ingen kjenner svaret
      Velg et helt tall. Er det partall, deler du på 2. Er det oddetall, ganger du med 3 og legger til 1. Gjenta. Fra 6 får du 6, 3, 10, 5, 16, 8, 4, 2, 1. Kommer du alltid til 1?`,
      { f: kode(["n = 27", "steg = 0", "while n != 1:", "    if n % 2 == 0:", "        n = n // 2", "    else:", "        n = 3 * n + 1", "    steg = steg + 1", "print(steg)"], { ut: ["111"] }), t: "Fra 26 trengs det 10 steg, og fra 27 hele 111." },
      { visste: D`Spørsmålet kalles *Collatz-problemet* etter den tyske matematikeren Lothar Collatz. Datamaskiner har prøvd alle tall opp til mer enn $10^{20}$, og alle endte på 1. Likevel er det fortsatt et åpent spørsmål. Ingen har klart å bevise at det alltid skjer.` },
      { regel: D`Bruk et program når du vil prøve mange tilfeller, lete etter et mønster eller finne et moteksempel. Bruk algebra når du vil vite at noe *alltid* gjelder.`, navn: "Når lønner det seg å programmere?" }
    ], oppg: [
      O(1, D`Finn et moteksempel til påstanden: «Alle oddetall større enn 1 er primtall.»`, D`$9=3\cdot 3$. Også 15, 21 og 25 passer.`),
      O(2, D`Programmet skriver 1, 9, 36, 100 og 225. Skriv en hypotese. Hva blir det neste?`, D`Alle er kvadrattall: $1^2$, $3^2$, $6^2$, $10^2$, $15^2$. Det neste er $21^2=441$. (Tallene er summer av kubikktall.)`, { f: kode(["s = 0", "for n in range(1, 6):", "    s = s + n ** 3", "    print(s)"], { feil: true }) }),
      O(3, D`Hvilke siste sifre kan et kvadrattall ha? Undersøk for hånd eller med *n \*\* 2 % 10*. Kan 4 238 647 være et kvadrattall?`, D`0, 1, 4, 5, 6 og 9. Nei, for det slutter på 7.`),
      O(3, D`Forklar hvorfor det er nok å prøve $n$ fra 0 til 9 når du vil vite hvilke siste sifre $n^2$ kan ha.`, D`Siste siffer i $n^2$ avhenger bare av siste siffer i $n$: $(10a+b)^2=100a^2+20ab+b^2$, og de to første leddene slutter på 0. Da er dette også et *bevis*.`),
      O(4, D`Påstand: $2^n-1$ er et primtall når $n$ er et primtall. Prøv $n=2$, 3, 5, 7 og 11. (Hint: $23\cdot 89$)`, D`3, 7, 31 og 127 er primtall, men $2^{11}-1=2047=23\cdot 89$. Påstanden er falsk.`),
      O(4, D`Ta et kvadrat av et oddetall, og trekk fra 1. Undersøk om svaret alltid er delelig med 8. Bevis det.`, D`$(2k+1)^2-1=4k^2+4k=4k(k+1)$. Ett av tallene $k$ og $k+1$ er partall, så $k(k+1)$ er delelig med 2 og hele uttrykket med 8.`),
      O(5, D`Skriv et program som finner alle hele tall $a\le b<c\le 30$ med $a^2+b^2=c^2$. Hvor mange finner det? Se på dem: Hvilke er bare en annen trekant ganget opp?`, D`Tre løkker inni hverandre gir 11 svar. 3-4-5 ganget opp gir 6-8-10, 9-12-15, 12-16-20, 15-20-25 og 18-24-30. 5-12-13 gir 10-24-26. De nye er 7-24-25, 8-15-17 og 20-21-29.`)
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "La maskinen lete", inn: [
      D`Du kan løse mange oppgaver uten å kjenne en metode, hvis du har en maskin som prøver. Det kalles gjerne *å prøve alle muligheter*. Runde to hadde solgt sykler for 22 300 kroner på de seks første salgsdagene. Barnesyklene kostet 400 og voksensyklene 900. Kan du finne ut hvor mange det var av hver, bare fra summen?`,
      { eks: D`Skriv et program som finner alle mulighetene.`, f: kode(["for b in range(0, 56):", "    for v in range(0, 25):", "        if 400 * b + 900 * v == 22300:", "            print(b, v, b + v)"], { ut: ["4 23 27", "13 19 32", "22 15 37", "31 11 42", "40 7 47", "49 3 52"] }), los: [
        D`Er alle barnesykler, kan det høyst være $22\,300:400\approx 55,8$, altså 55. Er alle voksensykler, høyst 24. Derfor slutter løkkene der.`,
        D`Programmet prøver $56\cdot 25=1400$ kombinasjoner. Seks av dem passer.`,
        D`Summen alene er altså *ikke* nok. Vet du at det var 32 sykler til sammen, er det bare 13 barnesykler og 19 voksensykler som passer. Da har du to opplysninger om to ukjente, akkurat som i et likningssett.`] },
      D`Likningssettet er raskere for hånd og gir også svar som ikke er hele tall. Programmet er best når det finnes *flere* svar, eller når det er tilleggskrav som er vanskelige å skrive som likninger.

      ### Pass på hvor maskinen leter
      I kapittel 3 var inntekten på en salgsdag $x(15-x)$ hundre kroner når prisen var $x$ hundrelapper. La maskinen finne den beste prisen:`,
      { f: kode(["best = 0", "for x in range(0, 16):", "    inntekt = x * (15 - x)", "    if inntekt > best:", "        best = inntekt", "        pris = x", "print(pris, best)"], { ut: ["7 56"] }), t: "Programmet sier 700 kroner. Toppunktet er i 750." },
      D`Programmet prøvde bare hele hundrelapper. Toppen ligger midt mellom 7 og 8, og der så det aldri etter. Det nevnte heller ikke at 8 er like bra som 7. Et program finner det beste av det du ba det prøve, ikke det beste som finnes. Skriv derfor alltid ned *hvor* det lette og med hvor store steg.

      ### Halver og halver
      Hvordan løser du $x^3+x=20$? Du har ingen formel for den. Men $2^3+2=10$ er for lite, og $3^3+3=30$ er for mye. Løsningen ligger mellom 2 og 3. Prøv midt imellom, og behold den halvdelen der løsningen må være. Gjenta. Det kalles **halveringsmetoden** eller halveringssøk.`,
      { eks: D`Finn løsningen med tre desimaler.`, f: kode(["lav = 2", "hoy = 3", "while hoy - lav > 0.0001:", "    midt = (lav + hoy) / 2", "    if midt ** 3 + midt < 20:", "        lav = midt", "    else:", "        hoy = midt", "print(round(lav, 3), round(hoy, 3))"], { ut: ["2.592 2.592"] }), los: [
        D`Første runde: 2,5 gir $15,625+2,5=18,125$. Det er for lite, så løsningen er mellom 2,5 og 3.`,
        D`Avstanden halveres hver runde. Etter 10 runder er den mindre enn en tusendel: $(\frac{1}{2})^{10}=\frac{1}{1024}$.`,
        D`Svaret er $x\approx 2,592$. Kontroll: $2,592^3+2,592\approx 20,01$.`] },
      D`Metoden virker fordi $x^3+x$ vokser hele tiden. Går en graf både opp og ned, kan det være flere løsninger, og da må du lete ett sted av gangen. Det er slik mange kalkulatorer finner svar bak skjermen.

      ### Maskinen avrunder
      Skriver du *print(0.1 + 0.2)*, svarer Python 0.30000000000000004. Maskinen lagrer tall i totallssystemet, og der har 0,1 uendelig mange sifre, slik $\frac{1}{3}$ har hos oss. Feilen er ufattelig liten, men den gjør at *0.1 + 0.2 == 0.3* er *False*. Bruk derfor ikke == på desimaltall. Regner du med penger, kan du regne i hele øre.`,
      { regel: D`Å prøve alt lønner seg når det er få nok muligheter, når svaret er hele tall, eller når du ikke kjenner noen metode. Kontroller med et svar du kan regne ut selv, og skriv hvor programmet lette.`, navn: "Når lønner det seg å prøve alt?" }
    ], oppg: [
      O(1, D`Hva skriver programmet? Hvilken likning løser det?`, D`4 og 9, på hver sin linje. Likningen er $x^2-13x+36=0$.`, { f: kode(["for x in range(-20, 21):", "    y = x ** 2 - 13 * x + 36", "    if y == 0:", "        print(x)"], { feil: true }) }),
      O(2, D`Et program prøver alle hele tall fra $-20$ til 20 i likningen $2x^2-7x+3=0$. Det finner bare $x=3$. Hvorfor?`, D`Den andre løsningen er $x=\frac{1}{2}$, og den er ikke et helt tall.`),
      O(3, D`Et rektangel har omkrets 50 cm og areal 144 cm². Beskriv hvordan et program kan finne sidene. Finn dem.`, D`Prøv $a$ fra 1 til 24, sett $b=25-a$ og sjekk om $a\cdot b=144$. Sidene er 9 cm og 16 cm.`),
      O(3, D`Du har 5-kroner, 10-kroner og 20-kroner. Hvor mange måter kan du betale nøyaktig 40 kr på? Skriv dem opp på en ordnet måte, eller lag et program.`, D`9 måter. Med to 20-kroner: 1. Med én: 0, 1 eller 2 tiere, altså 3. Med ingen: 0 til 4 tiere, altså 5.`),
      O(4, D`Løs $x^3=50$ med halveringsmetoden for hånd. Begynn mellom 3 og 4, og gjør fire runder.`, D`3,5 gir 42,9 (for lite). 3,75 gir 52,7. 3,625 gir 47,6. 3,6875 gir 50,1. Løsningen er mellom 3,625 og 3,6875 ($\sqrt[3]{50}\approx 3,684$).`),
      O(5, D`Kredittkortgjelden er 15 000 kr, månedsrenta 1,75 % og avdraget 500 kr i måneden, rentene medregnet. Skriv et program som teller månedene til gjelden er borte. Endre så beløpet til 1000 kr.`, D`*while gjeld > 0: gjeld = gjeld \* 1.0175 - 500* med teller gir 43 måneder. Med 1000 kr blir det 18 måneder. Dobbelt så mye i måneden gir mindre enn halve tiden, for mer går til avdrag.`)
    ] },
/* ---------------------------------------------------------------- 8E */
  { navn: "Test deg selv", inn: [
      D`Arket med timer hadde hengt på døra siden september. Folk skrev 1.30 når de hadde jobbet én time og tretti minutter. I slutten av mai skrev Jesper et program som la sammen alt. Han prøvde det først på tre linjer.`,
      { eks: D`Programmet virker, men er svaret riktig?`, f: kode(["timer = [1.30, 0.45, 2.15]", "total = 0", "for t in timer:", "    total = total + t", "print(total)"], { ut: ["3.9"] }), los: [
        D`*Overslag:* 1 t 30 min, 45 min og 2 t 15 min er til sammen 4 t 30 min. Programmet sier 3,9.`,
        D`*Feilen:* 1.30 betyr «én time og tretti minutter» for den som skrev, men 1,3 timer for Python. Det er 1 time og 18 minutter. En time har 60 minutter, ikke 100.`,
        D`*Rettingen:* Skill timer og minutter. Hele timer er *int(t)*. Minuttene er *round((t - int(t)) \* 100)*. De må deles på 60 før de legges til.`] },
      { f: kode(["timer = [1.30, 0.45, 2.15]", "total = 0", "for t in timer:", "    hele = int(t)", "    minutter = round((t - hele) * 100)", "    total = total + hele + minutter / 60", "print(total)"], { ut: ["4.5"] }), t: "Nå stemmer det: 4,5 timer er 4 timer og 30 minutter." },
      D`Dette er en typisk tankefeil. Koden var riktig skrevet, og regningen var riktig. Det var *betydningen* av tallene som var feil. Hadde Jesper matet inn hele arket med en gang, ville han sett et tall som så fint ut, og ingen ville ha protestert. Timene deres hadde blitt for få, og de hadde aldri fått vite det. Fordi han begynte med tre linjer han kunne regne ut i hodet, fant han feilen på et minutt. Slike små prøver er aldri bortkastet tid i arbeid med kode. De er den raskeste måten å bli trygg på.

      ### Når du skal svare på en oppgave med kode
      Du får kanskje spørsmålet *«Hva skriver programmet?»*, *«Forklar hva programmet gjør»* eller *«Finn feilen»*. Det er tre ulike oppgaver:`,
      { tab: [["Spørsmålet", "Det du skal levere"], ["Hva skriver det?", "Nøyaktig utskrift. Vis tabellen du brukte."], ["Forklar hva det gjør", "Formålet først, så det viktigste steget. Ikke linje for linje."], ["Finn feilen", "Hvilken linje, hvorfor den er feil, og hvordan den skal være."]], t: "Les spørsmålet en gang til før du leverer." },
      { f: `<div style="display:flex;flex-wrap:wrap;gap:.6em 1.2em;justify-content:center"><div class="b-sit" style="max-width:15em;text-align:left">${T("**Middels:** «Programmet går gjennom lista og legger til t i total.»")}</div><div class="b-sit" style="max-width:17em;text-align:left">${T("**Bedre:** «Programmet finner hvor mange timer det er til sammen. Det legger tallene fra lista til en sum som starter på 0.»")}</div></div>`, t: "To svar på «Forklar hva programmet gjør»." },
      D`Dette bør du kunne før du går videre:
      - følge variablene i en løkke med en tabell
      - forklare et program med egne ord
      - skille mellom skrivefeil, kjørefeil og tankefeil
      - teste et program med kjente tall og på grensene
      - bruke et program til å lete etter mønstre og moteksempler
      - si hvorfor tusen riktige eksempler ikke er et bevis`
    ], oppg: [
      O(1, D`Hva skriver programmet?`, D`3 9 27 81`, { f: kode(["x = 3", "for i in range(4):", "    print(x, end=\" \")", "    x = x * 3"], { feil: true }) }),
      O(2, D`Sett linjene i riktig rekkefølge, slik at programmet finner hvor mange år det tar før 5000 kr har blitt til 6000 kr med 4 % rente. Hva må stå med innrykk?`, D`Startverdiene (2 og 4), så *while* (1), så 3 og 5 i valgfri rekkefølge, og til slutt 6. Linje 3 og 5 skal ha innrykk. Programmet skriver 5.`, { f: kode(["while p < 6000:", "p = 5000", "aar = aar + 1", "aar = 0", "p = p * 1.04", "print(aar)"], { feil: "stokket" }) }),
      O(3, D`Forklar hva funksjonen gjør, og hva den gir for 48 og 36.`, D`Den finner det største tallet som går opp i begge (største felles faktor), ved å prøve nedover fra det minste. Svaret er 12.`, { bred: true, f: kode(["def f(a, b):", "    d = min(a, b)", "    while a % d != 0 or b % d != 0:", "        d = d - 1", "    return d"], { feil: true }) }),
      O(3, D`Er $n^2+n+1$ alltid et primtall? Prøv $n=1$, 2, 3 og 4.`, D`3, 7 og 13 er primtall, men $n=4$ gir $21=3\cdot 7$. Påstanden er falsk.`),
      O(4, D`Vis for hånd at $n^2+n$ alltid er et partall, og beskriv et program som tester det for tallene 1 til 1000. Hva gir beviset som testen ikke gir?`, D`$n^2+n=n(n+1)$, og ett av to tall på rad er partall. Testen sjekker *(n \*\* 2 + n) % 2 == 0*. Beviset gjelder også for alle tall over 1000.`),
      O(5, D`Skriv en funksjon *pris(minutter)* for Runde to som regner 100 kr pluss 150 kr per time, men tar imot tiden i minutter og runder opp til nærmeste påbegynte halvtime. Hvilke fire verdier vil du teste med?`, D`For eksempel: *halve = (minutter + 29) // 30* og *return 100 + 75 \* halve*. Test med 1 (175), 30 (175), 31 (250) og 60 (250) minutter.`)
    ] }
  ],
  sam: [
    D`En variabel er et navn på noe som er lagret. = legger noe inn, og == spør om to ting er like.`,
    D`Følg en løkke med en tabell. *range(a, b)* tar med $a$, men ikke $b$.`,
    D`Forklar hva programmet er til, ikke bare hva hver linje gjør.`,
    D`Tankefeil gir galt svar uten varsel. Gjør et overslag, og test på grensene.`,
    D`Ett moteksempel feller en påstand. Tusen eksempler beviser den ikke.`,
    D`Et program finner det beste av det du ba det prøve. Skriv ned hvor det lette.`],
  samf: svg(560, 150, [["Prøv", "for hånd", "bla"], ["Program", "mange tall", "gul"], ["Hypotese", "et mønster", "oransje"], ["Bevis", "gjelder alltid", "gronn"]].map(([a, b, f], i) => { const x = 8 + i * 118 + (i === 3 ? 70 : 0), y = i === 3 ? 10 : 45; return R(x, y, 104, 58, f, { o: .4, r: 8 }) + tx(x + 52, y + 26, a, { s: 17 }) + tx(x + 52, y + 46, b, { s: 13.5, v: 500 }); }).join("") + R(432, 82, 124, 58, "rod", { o: .3, r: 8 }) + tx(494, 108, "Moteksempel", { s: 17 }) + tx(494, 128, "påstanden er feil", { s: 13.5, v: 500 }) + L(114, 74, 124, 74, { b: 3 }) + L(232, 74, 242, 74, { b: 3 }) + L(350, 68, 426, 44, { b: 3, pil: true }) + L(350, 80, 426, 106, { b: 3, pil: true }), "Prøv, program, hypotese, og så enten bevis eller moteksempel", 600) }
]];
}
