/* Matte 8, kapittel 9: Programmering. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
// Flytdiagram for en while-løkke
const FLYT = (() => { const p = (x, y, a, b) => L(x, y, a, b, { pil: true, b: 2.2 }); let s = R(90, 6, 180, 44, "gronn", { r: 14, o: .4 }) + tx(180, 34, "Start med 0 kr", { s: 16 }) + p(180, 50, 180, 78) + P("M180 80L290 128L180 176L70 128z", "gul", { o: .6 }) + tx(180, 124, "Er det mindre", { s: 15.5 }) + tx(180, 143, "enn 3000 kr?", { s: 15.5 }) + p(180, 176, 180, 214) + tx(196, 200, "ja", { s: 16, f: "gronn", a: "start" }) + R(90, 216, 180, 44, "bla", { r: 4, o: .4 }) + tx(180, 244, "Legg til 450 kr", { s: 16 });
  s += L(90, 238, 30, 238, { b: 2.2 }) + L(30, 238, 30, 128, { b: 2.2 }) + p(30, 128, 66, 128) + p(290, 128, 334, 128) + tx(311, 118, "nei", { s: 16, f: "rod" }) + R(336, 104, 76, 48, "oransje", { r: 14, o: .4 }) + tx(374, 134, "Ferdig", { s: 16 }); return svg(420, 266, s, "Flytdiagram: Så lenge beløpet er mindre enn 3000 kroner, legges det til 450 kroner", 480); })();
// Hullkortet: 14 felter, med hull der tråden skal løftes
const KORT = (r, tekst = "") => svg(420, 92, P("M22 8H412V84H8V22z", "gul", { o: .3, w: 2 }) + [...r].map((c, i) => C(28 + i * 28, 40, 8.5, c === "X" ? "ink" : "var(--kort)", { w: 1.6 })).join("") + (tekst ? tx(210, 74, tekst, { s: 15, f: "rod" }) : ""), "Et stivt kort med 14 felter på rad, og hull i noen av dem", 500);
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Programmering", laer: [
    "Lese og skrive programmer med løkker og vilkår",
    "Lage dine egne funksjoner i kode",
    "Finne feil, og teste om et program virker",
    "Forbedre en algoritme, så den blir raskere eller mer nøyaktig"],
  inn: [D`Marte har skrevet programmer siden hun var ni. De fleste virket ikke første gang. «Det er ikke meningen heller», sier hun. «Du skriver noe, du ser hva som skjer, og så retter du.»

    I dette kapitlet bruker vi språket Python. Alt kan leses og løses på papir. Å lese kode uten å kjøre den er faktisk den beste måten å lære det på, for da må *du* gjøre det datamaskinen ellers gjør for deg.`],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Løkker", ferd: ["m8-prog-lokker"], antall: [0, 0, 1, 1, 1], inn: [
      D`En **algoritme** er en oppskrift som er så nøyaktig at en maskin kan følge den. Når oppskriften skrives i et språk maskinen forstår, er det et **program**. Dette programmet regner ut hva lyset i hallen har kostet etter hver av de fire første ukene:`,
      { f: kode(["for uke in range(1, 5):", "    print(uke, 270 * uke)"], { ut: ["1 270", "2 540", "3 810", "4 1080"] }) },
      D`Linje 1 starter en **løkke**. Den gjentar det som står med **innrykk** under. **range(1, 5)** gir tallene 1, 2, 3 og 4. Den stopper altså *før* 5. **range(4)** gir også fire tall, men begynner på 0: 0, 1, 2 og 3. **print** skriver ut det som står i parentesen, og stjernen betyr gange.

      ### En variabel som endrer seg
      I programmering er en **variabel** en navngitt plass der programmet husker noe. Likhetstegnet betyr ikke «er lik», men «skal nå være». Derfor er linja **penger = penger + 80** helt fornuftig: Ta det som ligger i penger, legg til 80, og legg svaret tilbake.`,
      { eks: D`Hva skriver programmet ut? Spor det på papir, runde for runde.`, f: kode(["penger = 500", "for uke in range(6):", "    penger = penger + 80", "print(penger)"], { ut: ["980"] }), los: [
        { t: D`Lag en tabell med verdien etter hver runde.`, f: tabell([["Runde", "start", "1", "2", "3", "4", "5", "6"], ["penger", "500", "580", "660", "740", "820", "900", "980"]]) },
        D`Linje 4 har ikke innrykk. Den kjøres bare én gang, når løkka er ferdig. Programmet skriver ut 980.`,
        D`Kontroll med en formel: $500+80\cdot 6=980$. Løkka gjør det samme som den lineære funksjonen $y=80x+500$, bare ett steg om gangen.`] },
      { regel: D`- **for** brukes når du vet hvor mange ganger noe skal gjentas.
        - **while** brukes når det skal gjentas *så lenge* noe er sant.
        - Bare linjer med innrykk er med i løkka.
        - **range(a, b)** starter på $a$ og stopper før $b$.`, navn: "Løkker i Python" },
      D`### Så lenge noe er sant
      Runa sparer 450 kr i måneden til en brukt gitarforsterker til 3000 kr. Hvor mange måneder tar det? Nå vet vi ikke antall runder på forhånd. Det er det vi vil finne ut. Et **flytdiagram** viser gangen i algoritmen:`,
      { f: FLYT },
      { f: kode(["penger = 0", "maaneder = 0", "while penger < 3000:", "    penger = penger + 450", "    maaneder = maaneder + 1", "print(maaneder)"], { ut: ["7"] }), t: "Navn på variabler skrives helst uten æ, ø og å." },
      D`Etter 6 måneder har hun 2700 kr, og $2700<3000$ er sant, så løkka tar en runde til. Etter 7 har hun 3150. Da er vilkåret usant, og programmet går videre til siste linje.`,
      { feil: D`**range(1, 10)** gir tallene fra 1 til 10.`, rett: D`Den stopper *før* 10, så siste tall er 9. Skal du summere tallene fra 1 til og med 10, må du skrive **range(1, 11)**.` },
      { eks: D`I kapittel 4 fant vi at $1+2+3+…+n=\frac{n(n+1)}{2}$. Bruk et program til å kontrollere formelen for $n=100$.`, f: kode(["total = 0", "for i in range(1, 101):", "    total = total + i", "print(total)"], { ut: ["5050"] }), los: [
        D`Programmet legger faktisk sammen alle hundre tallene.`,
        D`Formelen gir $\frac{100\cdot 101}{2}=5050$. Det samme.`,
        D`Dette *beviser* ikke formelen, men det er en god kontroll. Formelen er raskere, og virker også for en milliard.`] }
    ], oppg: [
      O(1, D`Hva skriver programmet ut?`, D`0, 3, 6 og 9, på hver sin linje.`, { f: kode(["for i in range(4):", "    print(3 * i)"]) }),
      O(1, abc(D`Hvilke tall gir disse?`, "range(6)", "range(2, 7)", "range(1, 2)"), svar("0, 1, 2, 3, 4, 5", "2, 3, 4, 5, 6", "bare 1")),
      O(2, D`Spor programmet i en tabell. Hva skriver det ut?`, D`40, 34, 28, 22. Programmet skriver bare det siste: 22.`, { f: kode(["vann = 40", "for i in range(3):", "    vann = vann - 6", "print(vann)"]) }),
      O(2, D`Skriv et program som skriver ut de åtte første tallene i 7-gangen.`, D`**for i in range(1, 9):** og med innrykk **print(7 \* i)**. (Eller range(8) og 7 \* (i + 1).)`),
      O(3, D`Hva skjer hvis linja **print(tall)** får innrykk? Skriv begge utskriftene.`, D`Uten innrykk: bare 16. Med innrykk: 4, 8 og 16, på hver sin linje.`, { f: kode(["tall = 2", "for i in range(3):", "    tall = tall * 2", "print(tall)"]) }),
      O(4, D`Forklar for en som aldri har programmert, hva dette programmet finner ut. Hva skriver det ut?`, D`Det teller hvor mange ganger du kan halvere 100 før det er høyst 1 igjen. 50, 25, 12,5, 6,25, 3,125, 1,5625, 0,78: Svaret er 7.`, { f: kode(["x = 100", "n = 0", "while x > 1:", "    x = x / 2", "    n = n + 1", "print(n)"]) }),
      O(5, D`Skriv et program som finner det første trekanttallet over 500. Bruk en while-løkke. Forklar hvordan du vet at svaret er riktig.`, D`For eksempel: **total = 0**, **n = 0**, **while total <= 500:**, **n = n + 1**, **total = total + n**, og til slutt **print(n, total)**. Svaret er trekanttall nummer 32, som er 528. Kontroll: $\frac{31\cdot 32}{2}=496$ og $\frac{32\cdot 33}{2}=528$.`)
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Vilkår", ferd: ["m8-prog-vilkar"], antall: [1, 0, 1, 1, 0], inn: [
      D`Marte lager et program til døra. Det skal si fra når hallen er full. Da må programmet kunne *velge*:`,
      { f: kode(["personer = 121", "if personer <= 120:", "    print(\"Kom inn\")", "else:", "    print(\"Fullt\")"], { ut: ["Fullt"] }) },
      D`Et **vilkår** er noe som er enten sant eller usant, akkurat som ulikhetene i kapittel 7. Er vilkåret etter **if** sant, kjøres linjene under. Er det usant, kjøres linjene under **else**.`,
      { tab: [["Kode", "Betyr", "Er det sant når x er 5?"], ["x > 5", "større enn 5", "nei"], ["x >= 5", "minst 5", "ja"], ["x == 5", "lik 5", "ja"], ["x != 5", "ikke lik 5", "nei"]], t: "To likhetstegn spør om noe er likt. Ett likhetstegn gir en variabel en verdi." },
      D`### Mer enn to utfall
      De som leier hallen lenge, får rabatt: Timene etter den tredje koster 200 kr i stedet for 250. Med **elif**, en forkortelse for «else if», kan vi ha så mange tilfeller vi vil.`,
      { eks: D`Hva skriver programmet ut for 5 timer? Hva for 3 timer og for 0?`, f: kode(["timer = 5", "if timer <= 0:", "    print(\"Ugyldig\")", "elif timer <= 3:", "    print(250 * timer + 400)", "else:", "    print(250 * 3 + 200 * (timer - 3) + 400)"], { ut: ["1550"] }), los: [
        D`Programmet leser ovenfra og stopper ved det *første* vilkåret som er sant.`,
        D`5 timer: $5\leq 0$ er usant, og $5\leq 3$ er usant. Da brukes else: $750+400+400=1550$.`,
        D`3 timer: Andre vilkår er sant, og det blir $750+400=1150$. 0 timer: Programmet skriver «Ugyldig».`] },
      { feil: D`Programmet spør først om **poeng >= 50** og skriver «Bestått». Så kommer **elif poeng >= 80** med «Svært bra».`, rett: D`Da får ingen «Svært bra». Den som har 85 poeng, har også over 50, og programmet stopper på den første. Sett det strengeste kravet øverst.` },
      D`### Rest og heltallsdeling
      $17:5$ er 3, med 2 i rest. Python har to tegn for dette: **17 // 5** er 3 (hvor mange hele ganger), og **17 % 5** er 2 (resten). Resten er et kraftig verktøy. Er **n % 2** lik 0, er $n$ et partall. Er **n % 7** lik 0, er $n$ delelig med 7.`,
      { eks: D`Lag et program som finner alle faktorene i 91 utenom 1 og 91.`, f: kode(["n = 91", "for d in range(2, n):", "    if n % d == 0:", "        print(d)"], { ut: ["7", "13"] }), los: [
        D`Løkka prøver alle tall fra 2 til og med 90. For hvert av dem sjekker den om divisjonen går opp.`,
        D`Legg merke til innrykkene: print er inne i if, som er inne i løkka.`,
        D`91 er altså ikke et primtall, for $91=7\cdot 13$. Skriver programmet ikke ut noe, er $n$ et primtall.`] },
      D`Vil du kreve to ting samtidig, bruker du **and**. Holder det at én av dem er sann, bruker du **or**. **if n % 3 == 0 and n % 5 == 0** er sant for 15, 30 og 45. Bytter du til **or**, blir det sant for 3, 5, 6, 9, 10 og mange flere.`,
      { tenk: D`Et tall $n$ deles på 2, om og om igjen. Hver gang ser du på resten. Hva kan resten være, og hva sier den om tallet?`, svar: D`Resten kan bare være 0 eller 1. Den er 0 når tallet er et partall, og 1 når det er et oddetall. Ett tall gir altså en rekke av nuller og enere. Det viser seg at rekka er nok til å finne igjen tallet.` }
    ], oppg: [
      O(1, D`Hva skriver programmet ut når **alder** er 12, 13 og 40?`, D`12: Barn. 13: Voksen. 40: Voksen.`, { f: kode(["if alder < 13:", "    print(\"Barn\")", "else:", "    print(\"Voksen\")"]) }),
      O(1, abc(D`Regn ut.`, "20 % 6", "20 // 6", "35 % 5", "3 % 8"), svar("2", "3", "0", "3")),
      O(2, D`Regelen er: Fra og med 10 personer koster det 80 kr per person, ellers 100 kr. Skriv ferdig if-linja, og regn ut prisen for 9 og for 10.`, D`**if antall >= 10:** 9 personer: 900 kr. 10 personer: 800 kr.`, { f: kode(["antall = 9", "if ________ :", "    print(80 * antall)", "else:", "    print(100 * antall)"]) }),
      O(2, D`Hva skriver programmet ut?`, D`6, 12 og 18.`, { f: kode(["for n in range(1, 20):", "    if n % 2 == 0 and n % 3 == 0:", "        print(n)"]), bred: true }),
      O(3, D`Et program går gjennom tallene fra 1 til og med 19 og skriver ut dem som er delelige med 2 *og* 3. Hvor mange tall skriver det ut hvis **and** byttes med **or**?`, D`Med **or** skrives alle som er delelige med 2 eller 3: 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16 og 18. Det er 12 tall.`),
      O(4, D`Et billettprogram skal gi gratis til dem under 6 år, halv pris (75 kr) til dem under 18 og full pris (150 kr) til resten. Skriv programmet. Hvilke aldre vil du teste det med, og hvorfor akkurat dem?`, D`**if alder < 6:** 0, **elif alder < 18:** 75, **else:** 150. Test med 5, 6, 17 og 18, for feil sitter oftest på grensene.`),
      O(5, D`Et år er skuddår hvis det er delelig med 4, men ikke med 100. Unntaket er år som er delelige med 400, for de er skuddår likevel. Skriv vilkåret i kode, og sjekk 1900, 2000, 2024 og 2026 for hånd.`, D`**if (aar % 4 == 0 and aar % 100 != 0) or aar % 400 == 0:** 1900: nei. 2000: ja. 2024: ja. 2026: nei.`)
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Funksjoner i kode", ferd: ["m8-prog-funksjon"], antall: [1, 0, 1, 1, 1], inn: [
      D`Prisen for hallen skal regnes ut igjen og igjen. I stedet for å skrive regnestykket hver gang kan vi gi det et navn. I matematikken skriver vi $K=250t+400$. I Python lager vi en **funksjon**:`,
      { f: kode(["def pris(t):", "    return 250 * t + 400", "", "print(pris(3))", "print(pris(2.75))"], { ut: ["1150", "1087.5"] }), t: "Python bruker punktum som desimaltegn." },
      D`**def** lager funksjonen og gir den navnet pris. Tallet som sendes inn, legges i $t$. **return** sender svaret tilbake til stedet der funksjonen ble brukt. Selve definisjonen skriver ikke ut noe. Det skjer først når vi *kaller* funksjonen med et tall.

      Det er samme idé som i kapittel 8: ett tall inn, nøyaktig ett tall ut. Forskjellen er at datamaskinen gjør regningen, og at navnet kan være et helt ord. **pris(3)** er lettere å forstå enn bare $K$ når du leser programmet igjen om et halvt år.

      Tallet i parentesen kan være hva som helst: et tall, en variabel eller et helt regnestykke. **pris(2 \* 3)** gir prisen for 6 timer. Python regner ut det som står i parentesen først, og sender svaret inn.`,
      { eks: D`Lag en verditabell for prisen fra 0 til 8 timer, annenhver time.`, f: kode(["def pris(t):", "    return 250 * t + 400", "", "for t in range(0, 9, 2):", "    print(t, pris(t))"], { ut: ["0 400", "2 900", "4 1400", "6 1900", "8 2400"] }), los: [
        D`Det tredje tallet i **range(0, 9, 2)** er steget. Tallene blir 0, 2, 4, 6 og 8.`,
        D`Skal timeprisen endres, må den rettes ett eneste sted, i linje 2. Det er en av de viktigste grunnene til å bruke funksjoner.`] },
      { regel: D`**def navn(verdier inn):** lager en funksjon. **return** gir svaret tilbake.

        En funksjon kan ta inn flere verdier, for eksempel **def areal(l, b):**. Rekkefølgen når du kaller den, må være den samme som i definisjonen.`, navn: "Funksjoner i Python" },
      D`### La maskinen løse likningen
      Du kan løse $5x+4=2x+19$ for hånd. En datamaskin kan gjøre det på en helt annen måte: ved å prøve alle tallene i en liste og se hva som passer. Det kalles et **systematisk søk**.`,
      { eks: D`Bruk et program til å løse $5x+4=2x+19$.`, f: kode(["def venstre(x):", "    return 5 * x + 4", "", "def hoyre(x):", "    return 2 * x + 19", "", "for x in range(-100, 101):", "    if venstre(x) == hoyre(x):", "        print(x)"], { ut: ["5"] }), los: [
        D`Programmet prøver 201 tall og finner løsningen 5.`,
        D`**Pass på:** Det finner bare løsninger som er blant tallene det prøver. Er løsningen 2,5, skriver det ikke ut noe. Da betyr ikke tomt svar at likningen er uten løsning.`] },
      { feil: D`Jeg kalte funksjonen med **pris(4)**, men det kom ikke noe på skjermen. Da er funksjonen feil.`, rett: D`**return** gir svaret tilbake til programmet, men viser det ikke. Skriv **print(pris(4))**. Omvendt kan du ikke regne videre med noe som bare er skrevet ut med print inne i funksjonen.` }
    ], oppg: [
      O(1, D`Hva skriver programmet ut?`, D`17 og 5.`, { f: kode(["def f(x):", "    return 4 * x + 5", "", "print(f(3))", "print(f(0))"]) }),
      O(2, D`Skriv en funksjon **areal(l, b)** som gir arealet av et rektangel, og en linje som skriver ut arealet av hallen, 24 m ganger 18 m. Hva blir utskriften?`, D`**def areal(l, b):**, **return l \* b** og **print(areal(24, 18))**. Utskriften er 432.`),
      O(2, D`Skriv formelen som hører til funksjonen, så enkelt som mulig.`, D`$y=3(x+2)-x=2x+6$`, { f: kode(["def g(x):", "    y = 3 * (x + 2) - x", "    return y"]) }),
      O(3, D`Funksjonen skal gi gjennomsnittet av tre tall. Finn feilen. Hva gir den for 3, 6 og 9, og hva skulle den gitt?`, D`Bare $c$ deles på 3, for det mangler parentes. Den gir $3+6+3=12$, men skulle gitt 6. Riktig: **return (a + b + c) / 3**.`, { f: kode(["def snitt(a, b, c):", "    return a + b + c / 3"]) }),
      O(4, D`Skriv et program som finner alle hele tall $x$ fra 0 til 50 som gjør at $x^2$ er mindre enn $10x-16$. Løs det så med hoderegning for noen tall, og si hva programmet vil skrive ut.`, D`**for x in range(51):** og **if x \* x < 10 \* x - 16:** og **print(x)**. Det skriver 3, 4, 5, 6 og 7. (For $x=2$ og $x=8$ er sidene like.)`),
      O(4, D`En pose med røde og blå kuler veier 142 gram. En rød veier 6 gram, og en blå 10. Programmet leter etter alle muligheter. Forklar hvordan det virker, og finn én mulighet for hånd.`, D`Det prøver alle kombinasjoner av $r$ og $b$. Hver gang den ytre løkka har valgt et antall røde, går den indre gjennom alle antall blå. Mulighetene er $(r,\,b)$ lik (2, 13), (7, 10), (12, 7), (17, 4) og (22, 1).`, { f: kode(["for r in range(25):", "    for b in range(15):", "        if 6 * r + 10 * b == 142:", "            print(r, b)"]), bred: true }),
      O(5, D`Skriv en funksjon **siffersum(n)** som legger sammen sifrene i et helt tall. Tips: Siste siffer er **n % 10**, og **n // 10** fjerner det. Spor den for 475.`, D`**total = 0**, **while n > 0:**, **total = total + n % 10**, **n = n // 10**, og til slutt **return total**. For 475: 5, så $5+7=12$, så $12+4=16$.`)
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Test og forbedre", ferd: ["m8-prog-feil"], antall: [0, 0, 0, 1, 1], inn: [
      D`Programmer med feil er normalt. Det viktige er å finne dem før noen andre gjør det. Vi skiller mellom to slag.

      **Programmet stopper.** Da får du en **feilmelding** med linjenummer. Les den. Den er ment som hjelp.`,
      { tab: [["Melding", "Vanlig grunn"], ["SyntaxError", "kolon, parentes eller anførselstegn mangler"], ["IndentationError", "innrykket er feil"], ["NameError", "navnet er skrevet feil eller ikke laget ennå"], ["ZeroDivisionError", "programmet deler på null"]] },
      { eks: D`Hva er galt her?`, f: kode(["tall = 12", "for i in range(3):", "    tall = tal + 4", "print(tall)"], { feil: "NameError" }), los: [
        D`Feilmeldingen er **NameError** i linje 3: Navnet «tal» finnes ikke.`,
        D`Det er en skrivefeil. Riktig er **tall = tall + 4**, og da blir svaret 24.`] },
      D`**Programmet kjører, men svarer feil.** Det kalles en **logisk feil**, og den er mye verre, for ingen sier fra. Da må du *teste*: Kjør programmet med tall der du vet svaret på forhånd.`,
      { eks: D`Programmet skal telle hvor mange partall det er fra 1 til og med 10. Test det.`, f: kode(["antall = 0", "for n in range(1, 10):", "    if n % 2 == 0:", "        antall = antall + 1", "print(antall)"], { ut: ["4"] }), los: [
        D`Vi vet at svaret skal være 5: 2, 4, 6, 8 og 10.`,
        D`Programmet sier 4. Det mangler ett. Prøver vi med små tall, ser vi at det alltid er det siste som ikke er med.`,
        D`Feilen er **range(1, 10)**, som stopper på 9. Rett den til **range(1, 11)**.`] },
      { regel: D`- Test med tall der du **kjenner svaret**.
        - Test **på grensen**, rett under og rett over. Er regelen «minst 18», bruker du 17, 18 og 19.
        - Test **rare tilfeller**: 0, negative tall og svært store tall.
        - Rett én ting om gangen, og test på nytt.`, navn: "Gode tester" },
      D`### Fra treg til rask
      Et program som virker, kan ofte bli bedre. I kapittel 2 fant du $\sqrt{30}$ ved å prøve deg fram. Et program kan begynne på 0 og øke med 0,01 til kvadratet blir minst 30.`,
      { f: kode(["x = 0", "n = 0", "while x * x < 30:", "    x = x + 0.01", "    n = n + 1", "print(round(x, 2), n)"], { ut: ["5.48 548"] }), t: "round(x, 2) runder av til to desimaler. n teller rundene." },
      D`548 runder for to desimaler. Vil du ha to desimaler til, må steget være 100 ganger mindre, og det blir nesten 55 000 runder. Det finnes en smartere måte: Hold styr på en nedre og en øvre grense, prøv **midt imellom**, og kast den halvdelen som ikke kan være riktig.`,
      { f: kode(["lav = 0", "hoy = 30", "for i in range(20):", "    midt = (lav + hoy) / 2", "    if midt * midt < 30:", "        lav = midt", "    else:", "        hoy = midt", "print(round(midt, 4))"], { ut: ["5.4772"] }), t: "Halveringssøk. 20 runder gir fire riktige desimaler." },
      D`I første runde prøver programmet 15. $15^2=225$ er for mye, så svaret må ligge mellom 0 og 15. Neste er 7,5, som også er for mye. Så kommer 3,75, som er for lite. For hver runde blir intervallet halvparten så stort. Etter 20 runder er det bare $30:2^{20}\approx 0,00003$ bredt.

      Samme idé virker når du leter etter et navn i en sortert liste, eller gjetter et tall mellom 1 og 100. Halverer du hver gang, trenger du aldri mer enn 7 gjett, for $2^7=128$ er mer enn 100.`,
      { visste: D`Ada Lovelace skrev i 1843 en lang kommentar til en regnemaskin som aldri ble bygget ferdig. Der beskrev hun, steg for steg, hvordan den kunne regne ut en vanskelig tallrekke. Mange kaller det verdens første publiserte dataprogram.` }
    ], oppg: [
      O(1, D`Programmet stopper med SyntaxError. Hvilken linje er feil, og hva mangler?`, D`Linje 2: Det mangler kolon til slutt.`, { f: kode(["poeng = 45", "if poeng >= 40", "    print(\"Bestått\")"]) }),
      O(1, D`Programmet stopper med NameError i linje 3. Hva er galt?`, D`Python skiller mellom store og små bokstaver. Variabelen heter **pris**, ikke **Pris**. Når det er rettet, skriver programmet ut 1400.`, { f: kode(["timer = 4", "pris = 250 * timer + 400", "print(Pris)"]) }),
      O(2, D`Programmet skal legge sammen 10, 20 og 30, men det skriver ut 30. Hvilken linje er feil? Rett den.`, D`Linje 3. Den legger ikke til, men bytter ut det som sto i **total**. Riktig er **total = total + n**, og da blir svaret 60.`, { f: kode(["total = 0", "for n in range(10, 31, 10):", "    total = n", "print(total)"]) }),
      O(2, D`Et program skal regne ut summen av tallene fra 1 til og med $n$. Skriv tre tester du kan gjøre, og hva svaret skal bli i hver.`, D`For eksempel $n=1$ (svar 1), $n=4$ (svar 10) og $n=100$ (svar 5050). $n=0$ er også en god test (svar 0).`),
      O(3, D`Programmet skal skrive ut det største av to tall. Finn et par tall der det svarer feil, og forklar hvorfor.`, D`Når tallene er like, for eksempel 5 og 5, skrives det ikke ut noe. Bruk **else** i stedet for den andre if-en, eller **>=** i den første.`, { f: kode(["if a > b:", "    print(a)", "if b > a:", "    print(b)"]) }),
      O(3, D`Dette programmet blir aldri ferdig. Hvorfor? Foreslå en rettelse.`, D`$x$ blir 1, 4, 7, 10, 13 og så videre, men aldri akkurat 12. Vilkåret er alltid sant. Bruk **while x < 12:**.`, { f: kode(["x = 1", "while x != 12:", "    x = x + 3"]) }),
      O(4, D`Programmet leter etter faktorer i $n$ ved å prøve alle tall fra 2 til $n-1$. Hvorfor holder det å prøve til $d\cdot d$ blir større enn $n$? Hvor mange tall må prøves for $n=10\,007$ på hver av måtene?`, D`Faktorer kommer i par. Er den ene større enn $\sqrt{n}$, er den andre mindre, og da er den alt funnet. Første måte: 10 005 tall. Andre måte: til og med 100, altså 99 tall.`),
      O(4, D`Du skal gjette et tall mellom 1 og 1000 og får bare vite «høyere» eller «lavere». Beskriv en algoritme, og finn ut hvor mange gjett du trenger på det meste.`, D`Gjett midt i, og fjern den halvdelen som er feil. $2^9=512$ er for lite, og $2^{10}=1024$ er nok, så 10 gjett holder alltid.`),
      O(5, D`Bruk halveringssøk på papir til å finne $\sqrt{30}$ med én riktig desimal. Start med grensene 5 og 6. Hvor mange runder trengte du? Når kan du være *sikker* på at desimalen er riktig?`, D`5,5 (30,25, for mye), 5,25 (27,56), 5,375 (28,89), 5,4375 (29,57), 5,46875 (29,91). Nå vet du at roten er mellom 5,46875 og 5,5. Du er sikker når begge grensene rundes av til det samme, altså 5,5. Her er det sant etter fem runder.`)
    ] },
/* ---------------------------------------------------------------- 9E */
  { navn: "Test deg selv", km: "KM13300", inn: [
      D`### Bokmerket
      I uke 27 skal mønsterpermen tilbake til Torunn. Da Runa løfter den, faller et bokmerke ut. Det er et stivt, gulnet kort med hull i.

      «Det der er fra den siste vevstolen», sier Torunn. «Den leste kort. Ett kort for hver rad i båndet. Er det hull, løftes tråden. Er det ikke hull, blir den liggende.» Hun snur det. På baksiden står et tall med rød blyant: 956.`,
      { f: KORT(biter(956)), t: "Kortet har plass til 14 hull, ett for hver tråd. Der ringen er svart, er det slått hull." },
      D`Det blir stille. 956 er det første tallet på stolpen.

      Marte teller hull fra venstre: fire tomme, tre hull, en tom, fire hull, to tomme. Så husker hun oppgaven med ukens regnestykke fra kapittel 2: $956=512+256+128+32+16+8+4$. Sju toerpotenser. Sju hull.`,
      { f: vev([biter(956)], { vekt: true, s: 26 }), t: "Gi hver tråd en toerpotens, og legg sammen dem som er hevet." },
      { eks: D`Hvordan kan et program gå fra tallet til hullene?`, f: kode(["def rad(n):", "    linje = \"\"", "    for i in range(14):", "        if n % 2 == 1:", "            linje = \"X\" + linje", "        else:", "            linje = \".\" + linje", "        n = n // 2", "    return linje", "", "print(rad(956))"], { ut: ["....XXX.XXXX.."] }), los: [
        D`**n % 2** er 1 hvis tallet er odde. Da må enerpotensen, $2^0=1$, være med, og tråden lengst til høyre er hevet.`,
        D`**n // 2** halverer tallet og kaster resten. Da rykker alle potensene ett hakk ned, og vi kan spørre om neste tråd på samme måte.`,
        D`Etter 14 runder har programmet laget hele raden, fra høyre mot venstre. Den er lik kortet.`] },
      D`Systemet der tall skrives med bare to tegn, kalles **totallsystemet** eller det **binære** tallsystemet. Det er slik datamaskiner lagrer alt de vet. Solveig brukte det i 1979, med blyant.

      Hvert tall på stolpen er altså én rad i et bånd. Elleve tall er elleve rader. Null er ikke en feil, men en tom rad. Og nå skjønner de hvorfor ingen formel passet i uke 9: Tallene er ikke ledd i en følge. Hvert av dem er et lite bilde.

      Marte skriver en løkke rundt funksjonen, og Runa stiller seg bak henne for å se. Rad for rad kommer det siste mønsteret i Kverndal veveri fram.

      «Det er ikke et mønster», sier Runa etter en stund. «Det er *bokstaver*.»

      Hva det står, røper vi ikke her. Du har alt du trenger for å finne det ut selv.`,
      { visste: D`Vevstoler som leste hullkort, ble vanlige på 1800-tallet. Franskmannen Joseph Marie Jacquard sto bak den mest kjente, fra 1804. Senere ble hullkort brukt til å gi tall og programmer til datamaskiner, og det var vanlig helt fram til 1970-årene.` }
    ], oppg: [
      O(1, D`Hva skriver programmet ut?`, D`1, 2, 4, 8 og 16, på hver sin linje. Det er toerpotensene fra $2^0$ til $2^4$.`, { f: kode(["x = 1", "for i in range(5):", "    print(x)", "    x = x * 2"]) }),
      O(1, abc(D`Er vilkåret sant når $n=14$?`, "n % 2 == 0", "n > 14", "n // 4 == 3"), svar("Ja", "Nei", "Ja, for 4 går opp 3 hele ganger i 14.")),
      O(2, D`Skriv et program som skriver ut alle tall fra 1 til 60 som er delelige med både 4 og 6. Hvilke tall blir det?`, D`**for n in range(1, 61):**, **if n % 4 == 0 and n % 6 == 0:** og **print(n)**. Det blir 12, 24, 36, 48 og 60, altså delelig med mfm.`),
      O(2, D`En rad med bare fem tråder har mønsteret X..XX. Hvilket tall er det? Hvilket mønster hører til 10?`, D`$16+2+1=19$. $10=8+2$ gir mønsteret **.X.X.** med fem tråder: tom, X, tom, X, tom.`),
      O(3, D`Spor funksjonen **rad** for $n=13$, men med bare fire runder. Skriv verdien av $n$ og linja etter hver runde.`, D`Start 13. Runde 1: X, og $n$ blir 6. Runde 2: .X, og $n$ blir 3. Runde 3: X.X, og $n$ blir 1. Runde 4: XX.X, og $n$ blir 0. $13=8+4+1$.`),
      O(3, D`Programmet skal finne det minste tallet som er delelig med både 8 og 12. Rett feilen, og si hva svaret skal bli.`, D`Med **or** stopper det alt på 8. Løkka skal fortsette så lenge *minst én* av divisjonene ikke går opp: **while n % 8 != 0 or n % 12 != 0:**. Svaret er 24.`, { f: kode(["n = 1", "while n % 8 != 0 and n % 12 != 0:", "    n = n + 1", "print(n)"]) , bred: true }),
      O(4, D`Skriv en funksjon **tall(linje)** som går motsatt vei: fra en rad med X og punktum til et tall. Beskriv algoritmen med ord hvis du ikke får til koden. Tips: Start med 0. For hvert tegn fra venstre dobler du tallet, og legger til 1 hvis tegnet er X.`, D`**n = 0**, **for tegn in linje:**, **n = n \* 2**, **if tegn == "X":**, **n = n + 1**, og til slutt **return n**. For XX.X: 1, 3, 6, 13.`),
      O(4, D`Hvor mange tråder trenger et bånd for at raden med nummer 1000 skal kunne veves? Hva er det største tallet på et bånd med 10 tråder? Forklar sammenhengen med toerpotenser.`, D`10 tråder, for $2^{10}=1024$ rader har numre fra 0 til 1023. 9 tråder rekker bare til 511.`),
      O(5, D`Tegn hele mønsteret på stolpen på ruteark, 14 ruter bredt og 11 ruter høyt. Tallene er 956, 1056, 824, 160, 1852, 0, 6606, 9513, 9678, 9480 og 6408. Fyll en rute for hver toerpotens som er med. Hva står det?`, D`Første rad er ....XXX.XXXX.. som på kortet. Siste rad er ${biter(6408)} med tre tomme til slutt. Kontroller hver rad ved å legge sammen toerpotensene. Ser du to ord på to og tre bokstaver, har du regnet riktig. Hele mønsteret står i siste del av kapittel 12.`, { bred: true, f: stolpe() }),
      O(5, D`Lag din egen beskjed: Tegn tre eller fire bokstaver på ruteark, regn om hver rad til et tall, og gi tallene til en medelev. Hvilke opplysninger må medeleven ha for å klare å lese den?`, D`Åpen oppgave. Medeleven må vite hvor mange ruter bred raden er (ellers blir starten av raden usikker), at fylte ruter er toerpotenser som legges sammen, og hvilken ende som er 1. Kontroller alle tallene med en omvendt utregning.`)
    ] }
  ],
  sam: [
    D`En algoritme er en nøyaktig oppskrift. En løkke gjentar linjene med innrykk: for når du vet antallet, while når du ikke gjør det.`,
    D`if, elif og else lar programmet velge. Det første vilkåret som er sant, gjelder.`,
    D`**n % 2** gir resten, og **n // 2** gir hvor mange hele ganger det går opp.`,
    D`En funksjon lages med def, og return gir svaret tilbake. Den gjør det samme som en formel.`,
    D`Test med tall du kjenner svaret på, på grensene, og med rare tilfeller. Spor programmet på papir når du er usikker.`,
    D`En algoritme kan ofte forbedres. Å halvere hver gang er mye raskere enn å prøve ett og ett tall.`,
    D`I totallsystemet skrives tall med toerpotenser som enten er med eller ikke er med.`] }
]];
}
