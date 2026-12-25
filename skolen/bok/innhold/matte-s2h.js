/* Matematikk S2, kapittel 8: Fordelinger og simulering. 120 spill fra høsten er simulert med fast frø (oppdiktet); fordelingen i simuleringen er regnet ut nøyaktig med et eget skript. */
{
const { D, kap, n1, tx, inni, graf, areal, kode, abc, svar, UTEN, MED, fordeling, histo } = BOKER["matte-s2"].hj;
const hyp = [.1117, .3573, .3685, .1445, .0181], bin = [.1296, .3456, .3456, .1536, .0256], T4 = x => 3 / 32 * x * (4 - x);
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 8 */
{ navn: "Fordelinger og simulering", laer: [
    "Kjenne igjen situasjoner som er binomiske, hypergeometriske eller ingen av delene",
    "Simulere en tilfeldig prosess i Python og si hvor nøyaktig svaret er",
    "Sammenligne en simulering med virkelige data",
    "Regne ut sannsynligheter og forventningsverdier med tetthetsfunksjoner"],
  inn: [
    D`Læreren ventet fortsatt på svar. Ylva hadde regnet ut at et spill på 36 kast tar 27 minutter. Men hvor ofte *er* det 36 kast?

    Det finnes ingen formel for det. Hvert kast er enkelt, men spillet slutter når esken er tom, og esken kan aldri bli fullere enn 36. Da holder ikke reglene fra forrige kapittel.

    «Vi har jo spilt», sa Kasim. Han fant fram permen fra høsten. Tolv tirsdager, fra 15. september til 1. desember, hadde gjengen testet spillet, ti ganger hver kveld. Noen hadde skrevet opp antall kast hver gang. 120 tall med blå penn.

    «Og vi har en datamaskin», sa Ylva. «Den kan spille ti tusen ganger mens du lager kaffe.»`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Hvilken fordeling er det?", ferd: ["m13-fordelinger"], antall: [1, 1, 1, 1, 1], inn: [
      D`Noen fordelinger dukker opp så ofte at de har fått navn. Kjenner du igjen situasjonen, slipper du å bygge den opp fra bunnen av. Det vanskelige er ikke formlene. Det er å se hvilken som passer.`,
      { regel: D`Et forsøk gjøres $n$ ganger, **uavhengig** av hverandre, og med *samme* sannsynlighet $p$ for treff hver gang. Da er antall treff $X$ **binomisk fordelt**, og

        $$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$$

        $\mu=np$ og $\sigma=\sqrt{np(1-p)}$.`, navn: "Binomisk fordeling" },
      { regel: D`En mengde har $N$ elementer, og $M$ av dem har et kjennetegn. Trekk $n$ stykker tilfeldig **uten å legge tilbake**. Da er antallet $X$ med kjennetegnet **hypergeometrisk fordelt**, og

        $$P(X=k)=\frac{\binom{M}{k}\cdot\binom{N-M}{n-k}}{\binom{N}{n}}$$

        $\mu=n\cdot\frac{M}{N}$.`, navn: "Hypergeometrisk fordeling" },
      D`Forskjellen ligger i om forsøkene påvirker hverandre. Kaster du en terning, starter den på nytt hver gang. Trekker du elever ut av en klasse, er det én færre å velge blant neste gang.`,
      { eks: "Læreren vil bestille 15 esker. Trykkeriet sier at to prosent av eskene mangler en brikke, uavhengig av hverandre. Hva er sannsynligheten for at minst én av de 15 er mangelfull? For høyst én?", navn: "Femten esker", los: [
        D`Hver eske er et forsøk med $p=0,02$, og de er uavhengige. Antallet er binomisk med $n=15$.`,
        D`«Minst én» er det motsatte av «ingen»: $P(X\geq 1)=1-0,98^{15}\approx 1-0,739=0,261$.`,
        D`$P(X=1)=15\cdot 0,02\cdot 0,98^{14}\approx 0,226$. Høyst én: $0,739+0,226=0,965$.`,
        "Det er altså én sjanse av fire for at noe mangler et sted. Læreren bør telle brikkene før timen begynner."] },
      { eks: "I klassen er det 30 elever, og 12 av dem har spilt spillet før. Fire trekkes ut til å vise de andre. Hva er sannsynligheten for at nøyaktig to av dem har spilt før?", navn: "Fire elever", los: [
        "Ingen kan trekkes to ganger, så forsøkene henger sammen. Dette er hypergeometrisk.",
        D`$P(X=2)=\frac{\binom{12}{2}\cdot\binom{18}{2}}{\binom{30}{4}}=\frac{66\cdot 153}{27\,405}\approx 0,368$.`,
        D`Hadde vi regnet binomisk med $p=\frac{12}{30}=0,4$, ville svaret blitt $6\cdot 0,4^2\cdot 0,6^2\approx 0,346$. Ikke helt galt, men galt.`] },
      { f: fordeling(hyp.map((p, k) => [k, p, bin[k]]), { begge: true, xnavn: "k", h: 220, b: 400, des: 2, topp: .44, tallOver: false }), t: "Antall elever som har spilt før. Blå stolper: hypergeometrisk, det riktige. Oransje: binomisk med samme forventningsverdi. Den binomiske er litt bredere." },
      D`Den hypergeometriske er smalere fordi trekningen retter seg selv: Har du trukket mange av den ene typen, er det færre igjen av dem. Er mengden stor i forhold til utvalget, merkes det ikke. Et meningsmålingsbyrå som spør 1000 av fire millioner velgere, kan trygt regne binomisk. En vanlig tommelfingerregel er at utvalget bør være under en tidel av mengden.

      ### Ingen av delene
      Mange situasjoner er verken binomiske eller hypergeometriske. Antall kast til spillet er over, er en av dem, for der er ikke $n$ bestemt på forhånd. Andre ganger ser alt binomisk ut, men forsøkene henger sammen: om naboene i en blokk mister strømmen, om elever i samme klasse blir syke, om en fotballspiller som nettopp har scoret, scorer igjen. Da kan svaret bli svært galt, og som regel blir store avvik mye *vanligere* enn formelen sier.`,
      { feil: "«Det er 20 spørsmål, og jeg kan svare rett eller galt på hvert. Antall rette svar er binomisk.»", rett: D`Bare hvis sannsynligheten er den samme på alle spørsmålene og svarene er uavhengige. Det stemmer for den som gjetter blindt på alle. Har du lest til prøven, er noen spørsmål lette og andre vanskelige.` },
      { tenk: D`Trykkeriet pakker eskene i den rekkefølgen de kommer av båndet. Går maskinen som teller brikker, i stå, mangler det en i *flere esker på rad*. Hva skjer da med sannsynligheten for «ingen mangler» når læreren bestiller 15 etter hverandre, hvis det fortsatt er to prosent i snitt?`, svar: "Den blir større enn 0,739. Feilene klumper seg, så de fleste bestillinger får ingen, og noen få får mange. Forventningsverdien er den samme, men eskene er ikke uavhengige, og antallet er ikke binomisk." }
    ], oppg: [
      { grad: 1, sp: abc("Binomisk, hypergeometrisk eller ingen av delene?", "Antall seksere på 20 kast med en terning", "Antall jenter når 5 trekkes fra en klasse på 28", "Antall kast til den første sekseren", "Antall regnværsdager i en uke"), svar: svar("binomisk", "hypergeometrisk", "ingen av delene, for antall forsøk er ikke bestemt", "ingen av delene, for dager etter hverandre er ikke uavhengige") },
      { grad: 2, sp: MED + "På en flervalgsprøve med 8 spørsmål er det fire svar på hvert. Du gjetter på alt. Finn sannsynligheten for nøyaktig to rette, og for minst ett.", svar: D`$\binom{8}{2}\cdot 0,25^2\cdot 0,75^6\approx 0,311$ og $1-0,75^8\approx 0,900$` },
      { grad: 3, sp: MED + "Av 50 epler i en kasse er 10 støtt. Du tar 5 uten å se. Finn sannsynligheten for at ingen er støtt, både riktig og med binomisk tilnærming.", svar: D`$\frac{\binom{40}{5}}{\binom{50}{5}}\approx 0,311$. Binomisk: $0,8^5\approx 0,328$.` },
      { grad: 4, sp: MED + "Sannsynligheten for å få svar på en henvendelse er 0,1. Hvor mange må du sende for at sannsynligheten for minst ett svar skal være minst 95 prosent? Hva har du forutsatt?", svar: D`$1-0,9^n\geq 0,95$ gir $n\geq\frac{\ln 0,05}{\ln 0,9}\approx 28,4$, altså 29. Forutsetningen er at mottakerne svarer uavhengig av hverandre og med samme sannsynlighet.` },
      { grad: 5, sp: D`Vis at $P(X=0)$ i den hypergeometriske fordelingen kan skrives som produktet $\frac{N-M}{N}\cdot\frac{N-M-1}{N-1}\cdot\ldots$ med $n$ faktorer. Forklar hvorfor det nærmer seg $(1-p)^n$ når $N$ er stor og $p=\frac{M}{N}$ holdes fast.`, svar: D`Første gang er det $N-M$ av $N$ uten kjennetegnet, neste gang $N-M-1$ av $N-1$, og så videre. Når $N$ er stor og $n$ er liten i forhold, er alle brøkene nesten lik $\frac{N-M}{N}=1-p$, og produktet av $n$ slike er $(1-p)^n$.` }
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Ti tusen spill på ett sekund", ferd: ["m13-simuler"], antall: [1, 1, 1, 1, 1], inn: [
      D`Er en sannsynlighet vanskelig å regne ut, kan du gjøre forsøket mange ganger og telle. Det er å **simulere**. Python har to verktøy du trenger:

      - «random()» gir et tilfeldig desimaltall fra 0 til 1. Testen «random() < 0.02» er sann i 2 prosent av tilfellene.
      - «randint(1, 6)» gir et tilfeldig helt tall fra 1 til 6, med begge endene.

      Linja «seed(1)» bestemmer hvor rekken av tilfeldige tall begynner. Med samme tall får du de samme resultatene hver gang, og da kan andre kontrollere deg. Vi prøver først på noe vi kan fasiten på, de 15 eskene fra 8A.`,
      { f: kode(["from random import seed, random", "", "seed(1)", "for N in [100, 10000, 1000000]:", "    treff = 0", "    for i in range(N):", "        mangler = 0", "        for eske in range(15):", "            if random() < 0.02:", "                mangler = mangler + 1", "        if mangler >= 1:", "            treff = treff + 1", "    print(N, treff / N)"], { ut: ["100 0.26", "10000 0.2589", "1000000 0.261457"] }), t: "Andelen bestillinger med minst én mangelfull eske. Den riktige sannsynligheten er 0,2614." },
      { regel: D`**De store talls lov.** Gjenta et forsøk uavhengig mange ganger. Når antallet $N$ vokser, nærmer andelen treff seg sannsynligheten $p$.

        Standardavviket til andelen er $\sqrt{\frac{p(1-p)}{N}}$. Hundre ganger så mange forsøk gir omtrent én riktig desimal til.`, navn: "Hvor nøyaktig?" },
      D`Med $p=0,26$ er standardavviket 0,044 for $N=100$, 0,0044 for ti tusen og 0,00044 for en million. Det at det *første* anslaget traff så godt, var altså flaks.

      ### Så til spillet
      Nå kan vi skrive reglene rett inn i programmet. Funksjonen «spill» spiller ett helt spill og gir tilbake antall kast.`,
      { f: kode(["from random import seed, randint", "", "def spill():", "    brikker, kast = 36, 0", "    while brikker > 0:", "        t = randint(1, 6)", "        kast = kast + 1", "        if t == 1:", "            brikker = min(36, brikker + 1)", "        elif t == 6:", "            brikker = brikker - 3", "        else:", "            brikker = brikker - 1", "    return kast", "", "seed(1)", "N = 10000", "a = [spill() for i in range(N)]", "snitt = sum(a) / N", "s = (sum((x-snitt)**2 for x in a)/(N-1))**0.5", "print(round(snitt, 1), round(s, 1))", "print(sum(x > 60 for x in a) / N)"], { ut: ["36.3 6.9", "0.0026"] }), t: "Linje 9 sørger for at esken aldri får mer enn 36 brikker. Den siste linja teller spill på over 60 kast." },
      D`Et spill varer i snitt 36,3 kast, og standardavviket er 6,9. Med 45 sekunder per kast tar 60 kast 45 minutter, og bare 0,3 prosent av spillene er lengre. Læreren kan være trygg.

      Hvor mye kan vi stole på det tallet?`,
      { eks: "I simuleringen var 26 av 10 000 spill lengre enn 60 kast. Hvor nøyaktig er anslaget 0,0026?", navn: "Sjeldne hendelser", los: [
        D`Standardavviket til andelen er omtrent $\sqrt{\frac{0,0026\cdot 0,9974}{10\,000}}\approx 0,0005$.`,
        D`To standardavvik til hver side gir fra 0,0016 til 0,0036. Vi vet altså at det er et par–tre spill av tusen, men ikke mer.`,
        "Forholdsmessig er det en stor usikkerhet: tjue prosent av anslaget. For sjeldne hendelser må det mange forsøk til, for det er *antall treff* som bestemmer nøyaktigheten, og her er det bare 26."] },
      D`### Stemmer det med virkeligheten?
      En simulering svarer på hva som skjer *i modellen*. For å vite om modellen er god, må vi sammenligne med spill noen faktisk har spilt. Her er permen fra høsten ved siden av det datamaskinen venter for 120 spill:`,
      { tab: [["Antall kast", "Gjengen", "Simulert"], ["under 25", "5", "3,1"], ["25–29", "16", "14,7"], ["30–34", "34", "36,2"], ["35–39", "29", "30,2"], ["40–44", "20", "22,4"], ["45–49", "7", "8,4"], ["50 eller mer", "9", "4,9"], ["Gjennomsnitt", "36,3", "36,3"], ["Standardavvik", "7,9", "6,9"]], t: "120 testspill (oppdiktet) og forventet antall per 120 i simuleringen." },
      { f: histo([5, 16, 34, 29, 20, 7, 5, 4], { x0: 20, w: 5, steg: 5, xnavn: "kast", l2: [3.1, 14.7, 36.2, 30.2, 22.4, 8.4, 3.6, 1.3], h: 220, b: 410, topp: 40, ny: 62 }), t: "Søyler: gjengens spill. Oransje strek: simuleringen. Den siste søylen er 55 kast eller mer." },
      D`«Likt på desimalen», sa Kasim. Han skrev «ca. 36 kast» på en gul lapp og satte den på skjermen. Så ringte han læreren.

      ### Hva simuleringen *ikke* vet
      Et program gjør det du har skrevet. Alt du har tatt for gitt, ligger i koden uten å si fra. Derfor skal en simulering alltid leveres sammen med en liste over antakelser. Her antar vi at alle seks sidene er like sannsynlige, for det er det «randint(1, 6)» betyr. Vi antar at kastene er uavhengige, at ingen teller feil, og at alle husker reglene.`,
      { feil: "«Jeg kjørte programmet én gang med N = 100 og fikk 0,31. Altså er sannsynligheten 0,31.»", rett: D`Med $N=100$ kan svaret lett bli 0,22 eller 0,35. Oppgi hvor mange forsøk du har gjort, og ikke flere desimaler enn du kan stå for. En simulering gir et *anslag*, ikke et bevis.` },
      { tenk: "Hvor mange kast varer et spill hvis alle seks sider gir én brikke? Hvorfor er det likevel nyttig å prøve programmet med nettopp den regelen?", svar: "Da varer det alltid nøyaktig 36 kast. Når du vet svaret på forhånd, kan du kontrollere at programmet virker. Prøv alltid en ny simulering på et tilfelle med kjent fasit først." }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Skriv en test i Python som er sann med sannsynligheten", "0,35, med «random()»", D`$\frac{1}{3}$, med «randint»`), svar: svar("random() < 0.35", "for eksempel randint(1, 6) <= 2") },
      { grad: 2, sp: UTEN + "Hva regner programmet ut et anslag for? Finn den nøyaktige verdien.", f: kode(["from random import randint", "", "N = 10000", "treff = 0", "for i in range(N):", "    a = randint(1, 6)", "    b = randint(1, 6)", "    if a + b == 7:", "        treff = treff + 1", "print(treff / N)"]), svar: D`Sannsynligheten for at summen av to terninger er 7. Den er $\frac{6}{36}=\frac{1}{6}\approx 0,167$.` },
      { grad: 3, sp: MED + D`Du simulerer en sannsynlighet som er rundt 0,2. Hvor mange forsøk må du ha for at standardavviket til andelen skal bli 0,001?`, svar: D`$\sqrt{\frac{0,2\cdot 0,8}{N}}=0,001$ gir $N=\frac{0,16}{0,000001}=160\,000$.` },
      { grad: 4, sp: "En venn vil simulere at en familie får barn til de har fått en av hvert kjønn, og finne antall barn i snitt. Beskriv programmet med ord eller kode. Hvilke antakelser gjør du? Bør du også regne ut svaret for hånd?", svar: D`Start med ett barn. Trekk nye med «random() < 0.5» til begge kjønn finnes, tell barna, gjenta mange ganger og ta snittet. Antakelser: begge kjønn er like sannsynlige, og fødslene er uavhengige. For hånd: Etter det første barnet er det i snitt 2 til (ventetid med $p=0,5$), altså 3. Det er en god kontroll.` },
      { grad: 5, sp: D`Hvor mange simuleringer må til for at et anslag med 95 prosent sikkerhet skal ligge høyst 0,01 fra sannsynligheten, samme hva den er? Bruk at andelen i 95 prosent av tilfellene ligger innenfor to standardavvik.`, svar: D`$2\sqrt{\frac{p(1-p)}{N}}\leq 0,01$. Produktet $p(1-p)$ er høyst 0,25, så $2\cdot\frac{0,5}{\sqrt N}\leq 0,01$ gir $\sqrt N\geq 100$ og $N\geq 10\,000$.` }
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Når alt er mulig, og ingenting er sannsynlig", ferd: ["m13-tetthet"], antall: [1, 1, 1, 1, 1], inn: [
      D`Hva er sannsynligheten for at en eske veier *nøyaktig* 1240 gram? Ikke 1240,1, ikke 1239,997, men 1240 med uendelig mange nuller bak kommaet. Den er null. Det samme gjelder alle andre vekter. Likevel veier esken noe.

      Vekt, tid og lengde er **kontinuerlige** variabler. De kan ta alle verdier i et intervall, og da må vi spørre på en annen måte. Ikke «hvor sannsynlig er 1240?», men «hvor sannsynlig er *mellom* 1239 og 1241?».

      I kapittel 3 lærte du at arealet under en graf får enheten på $y$-aksen ganger enheten på $x$-aksen. Sett «sannsynlighet per gram» på den ene og «gram» på den andre, så blir arealet en sannsynlighet.`,
      { regel: D`En kontinuerlig stokastisk variabel $X$ har en **tetthetsfunksjon** $f$ med to egenskaper: $f(x)\geq 0$ for alle $x$, og hele arealet under grafen er 1. Sannsynligheten for et intervall er

        $$P(a\leq X\leq b)=\int_a^b f(x)\,dx$$

        Det spiller ingen rolle om endepunktene er med.`, navn: "Tetthetsfunksjon" },
      { regel: D`Er $f$ null utenfor intervallet fra $c$ til $d$, er

        $$\mu=E(X)=\int_c^d x\cdot f(x)\,dx$$

        $$Var(X)=\int_c^d x^2f(x)\,dx-\mu^2$$`, navn: "Forventning og varians" },
      D`Kjenner du igjen dem? Det er formlene fra kapittel 7, med integral i stedet for sum og $f(x)\,dx$ i stedet for $P(X=x)$. En stripe med bredde $dx$ har sannsynligheten $f(x)\,dx$, og integralet legger sammen stripene.`,
      { eks: D`Tiden en gjest bruker på å lese reglene til spillet, er $X$ minutter, med tetthet $f(x)=\frac{3}{32}x(4-x)$ for $0\leq x\leq 4$ og 0 ellers. Vis at $f$ er en tetthetsfunksjon. Finn $P(X<1)$, forventningsverdien og standardavviket.`, navn: "Fire minutter er nok", los: [
        D`$x(4-x)\geq 0$ i intervallet, så $f$ er aldri negativ. $\frac{3}{32}\int_0^4(4x-x^2)\,dx=\frac{3}{32}\left(32-\frac{64}{3}\right)=\frac{3}{32}\cdot\frac{32}{3}=1$.`,
        D`$P(X<1)=\frac{3}{32}\left[2x^2-\frac{x^3}{3}\right]_0^1=\frac{3}{32}\cdot\frac{5}{3}=\frac{5}{32}\approx 0,16$.`,
        D`Grafen er symmetrisk om $x=2$, så $\mu=2$. Med integral: $\frac{3}{32}\int_0^4(4x^2-x^3)\,dx=\frac{3}{32}\cdot\left(\frac{256}{3}-64\right)=2$.`,
        D`$\frac{3}{32}\int_0^4(4x^3-x^4)\,dx=\frac{3}{32}\cdot 51,2=4,8$, så $Var(X)=4,8-4=0,8$ og $\sigma\approx 0,89$ minutter.`] },
      { f: areal({ x: [0, 4.9], y: [0, .46], steg: 1, stegY: .1, h: 220, b: 400, xnavn: "min", ynavn: "", f: [{ f: T4, fra: 0, til: 4 }], flate: { f: T4, g: () => 0, a: 0, b: 1, farge: "oransje", o: .45 } }, M => tx(M.X(.72), M.Y(.05), "0,16", { s: 15.5 })), t: "Hele arealet er 1. Den fargede delen er sannsynligheten for å bruke under ett minutt." },
      D`### Tid mellom hendelser
      Dørklokka i kafeen ringer i snitt hvert femte minutt på en stille formiddag, og gjestene kommer uavhengig av hverandre. Tiden $X$ til neste ring har da tettheten $f(x)=0,2e^{-0,2x}$ for $x\geq 0$. Arealet fra 0 til $b$ er $1-e^{-0,2b}$, og det nærmer seg 1 når $b\to\infty$, slik det skal.

      Sannsynligheten for at det går under tre minutter, er $\int_0^3 0,2e^{-0,2x}\,dx=1-e^{-0,6}\approx 0,45$. For mer enn ti minutter er den $e^{-2}\approx 0,14$. Selv om snittet er fem minutter, er korte pauser vanligst, og de lange gir følelsen av at ingen kommer.`,
      { eks: D`En buss går hvert tolvte minutt, og du kommer til holdeplassen på et tilfeldig tidspunkt. Finn tettheten til ventetiden $X$, sannsynligheten for å vente mellom 3 og 5 minutter, og forventet ventetid.`, navn: "Jevnt fordelt", los: [
        D`Alle ventetider fra 0 til 12 er like sannsynlige, så $f$ er konstant. Arealet må bli 1, så $f(x)=\frac{1}{12}$.`,
        D`$P(3\leq X\leq 5)=\frac{5-3}{12}=\frac{1}{6}$.`,
        D`$\mu=\int_0^{12}\frac{x}{12}\,dx=\left[\frac{x^2}{24}\right]_0^{12}=6$ minutter.`] },
      { feil: D`«$f(2)=0,375$, så sannsynligheten for å bruke 2 minutter er 37,5 prosent.»`, rett: D`$f(2)$ er sannsynlighet *per minutt* rundt 2. Den må ganges med en bredde. Sannsynligheten for mellom 1,9 og 2,1 minutter er omtrent $0,375\cdot 0,2=0,075$. En tetthet kan til og med være større enn 1, hvis intervallet er smalt.` },
      { tenk: D`Du har et histogram over 5000 målinger av vekt og vil sammenligne det med en tetthetsfunksjon. Høyden på søylene er antall målinger. Hva må du gjøre med søylene først?`, svar: D`Arealet må bli 1. Del hver høyde på det samlede antallet målinger *og* på bredden av søylen. Da har også søylene enheten «andel per gram», og de kan tegnes i samme koordinatsystem som $f$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$f(x)=2x$ for $0\leq x\leq 1$ og 0 ellers. Vis at $f$ er en tetthetsfunksjon, og finn $P(X<0,5)$.`, svar: D`$2x\geq 0$ og $\left[x^2\right]_0^1=1$. $P(X<0,5)=0,25$.` },
      { grad: 2, sp: UTEN + D`Finn $k$ slik at $f(x)=kx^2$ for $0\leq x\leq 3$ blir en tetthetsfunksjon. Finn $P(1\leq X\leq 2)$.`, svar: D`$\left[\frac{kx^3}{3}\right]_0^3=9k=1$ gir $k=\frac{1}{9}$. $P=\left[\frac{x^3}{27}\right]_1^2=\frac{7}{27}$.` },
      { grad: 3, sp: UTEN + D`Finn forventningsverdien og variansen for tettheten $f(x)=2x$ for $0\leq x\leq 1$.`, svar: D`$\mu=\int_0^1 2x^2\,dx=\frac{2}{3}$. $\int_0^1 2x^3\,dx=\frac{1}{2}$, så $Var(X)=\frac{1}{2}-\frac{4}{9}=\frac{1}{18}$.` },
      { grad: 4, sp: UTEN + D`**Medianen** $m$ er tallet der $P(X\leq m)=0,5$. Finn medianen for ventetiden med tetthet $0,2e^{-0,2x}$, uttrykt med $\ln 2$. Er den større eller mindre enn forventningsverdien, som er 5?`, svar: D`$1-e^{-0,2m}=0,5$ gir $m=5\ln 2$, omtrent 3,5 minutter. Den er mindre: De få lange ventetidene trekker snittet opp uten å flytte medianen.` },
      { grad: 5, sp: UTEN + D`Vis ved derivasjon at $F(x)=-(x+5)e^{-0,2x}$ er en antiderivert til $0,2xe^{-0,2x}$. Bruk det til å vise at forventningsverdien til ventetiden er 5. (Du kan bruke at $b\,e^{-0,2b}\to 0$ når $b\to\infty$.)`, svar: D`Produktregelen: $F'(x)=-e^{-0,2x}+0,2(x+5)e^{-0,2x}$, som er lik $0,2xe^{-0,2x}$. $\int_0^b0,2xe^{-0,2x}\,dx=F(b)-F(0)$, der $F(0)=-5$ og $F(b)\to 0$. Grensen er 5.` }
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Test deg selv", km: "KM3124 KM3126", inn: [
      D`Når du skal velge fordeling, still spørsmålene i rekkefølge. Det første nei-et sier hvor du skal.`,
      { tab: [["Spørsmål", "Hvis nei"], ["Teller du noe (0, 1, 2 …)?", "Kontinuerlig: tetthet og integral"], ["Er antall forsøk bestemt på forhånd?", "Verken binomisk eller hypergeometrisk"], ["Er forsøkene uavhengige?", "Trekkes det uten tilbakelegging, er det hypergeometrisk. Ellers: simuler"], ["Er sannsynligheten den samme i alle forsøkene?", "Simuler, eller del opp i grupper"]], t: "Fire ja betyr binomisk fordeling." },
      { eks: "Kasim vil gi bort en gratis kaffe til den første gjesten hver dag som gjetter riktig hvilken av de tre kortstokkene som mangler et kort. Alle gjetter tilfeldig, og høyst fem får prøve. Finn sannsynligheten for at det blir kaffe, både med regning og med en simulering du beskriver.", navn: "To veier til samme svar", los: [
        D`Kaffe deles ut hvis *minst én* av fem gjetter rett. Var forsøkene uavhengige, ville det blitt $1-\left(\frac{2}{3}\right)^5\approx 0,868$.`,
        "Men er de uavhengige? Hører den andre gjesten hva den første gjettet, og at det var galt, er det bare to kortstokker igjen. Den tredje kan da ikke bomme. Alt avhenger av om gjettingen er åpen eller hemmelig.",
        D`Er den hemmelig, er svaret 0,868. Er den åpen, er det 1 så snart tre har prøvd.`,
        "Simulering av den hemmelige: Trekk et tall med randint(1, 3) for hver av de fem, og tell opp hvis minst ett av dem er 1. Gjenta ti tusen ganger. Standardavviket til anslaget er omtrent 0,003, så svaret bør ligge mellom 0,86 og 0,88."] },
      D`### Tre feller i simulering
      Den første er å nullstille telleren på feil sted. Står «treff = 0» inne i den ytterste løkka, husker programmet bare det siste forsøket. Den andre er å bruke de samme tilfeldige tallene om igjen, for eksempel ved å skrive «seed(1)» inne i løkka. Da blir alle forsøkene helt like. Den tredje er den farligste: Programmet er riktig, men det simulerer noe annet enn det du tror. Les reglene høyt fra koden, linje for linje, og se om det er *ditt* problem du hører.

      ### Rimelighet
      En sannsynlighet er mellom 0 og 1. En tetthet kan være større enn 1, men aldri negativ. Forventningsverdien ligger alltid inne i intervallet der tettheten ikke er null, og for en symmetrisk tetthet ligger den midt i. Får du noe annet, let etter feilen før du går videre.

      Skal du sammenligne en simulering med data, se på mer enn ett tall. To fordelinger kan ha samme gjennomsnitt og likevel være ulike. Se på spredningen, og se på endene.

      Til slutt en vane som er verdt poeng: Skriv alltid ned hva $X$ er. «La $X$ være antall mangelfulle esker av 15» tar fem sekunder. Uten den setningen er det umulig for andre å se om binomisk var et godt valg, og det er lett å regne ut sannsynligheten for noe annet enn det oppgaven spør om. Skriv også hva du antar. «Vi regner med at eskene er uavhengige» er en hel setning, og den hører med.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$X$ er binomisk med $n=100$ og $p=0,2$. Finn $\mu$ og $\sigma$.`, svar: D`$\mu=20$ og $\sigma=\sqrt{16}=4$` },
      { grad: 2, sp: UTEN + D`En tetthetsfunksjon er en trekant med grunnlinje fra 0 til 4 og topp i $x=2$. Hvor høy er den? Finn $P(X\leq 1)$ ved å se på arealer.`, svar: D`Arealet $\frac{4h}{2}=1$ gir $h=0,5$. $f(1)=0,25$, så $P(X\leq 1)=\frac{1\cdot 0,25}{2}=\frac{1}{8}$.` },
      { grad: 2, sp: UTEN + "I en skål er det 6 røde og 4 blå kuler. Du trekker 3 uten å legge tilbake. Finn sannsynligheten for at alle er røde. Hvor mange røde venter du?", svar: D`$\frac{6}{10}\cdot\frac{5}{9}\cdot\frac{4}{8}=\frac{1}{6}$. Forventet antall er $3\cdot 0,6=1,8$.` },
      { grad: 3, sp: "Programmet skal anslå sannsynligheten for minst én sekser på fire kast, men skriver alltid 0.0 eller 0.0001. Finn feilen.", f: kode(["from random import randint", "", "N = 10000", "for i in range(N):", "    treff = 0", "    k = 0", "    for j in range(4):", "        if randint(1, 6) == 6:", "            k = k + 1", "    if k >= 1:", "        treff = treff + 1", "print(treff / N)"]), svar: D`Linje 5 nullstiller telleren for hvert forsøk. Flytt den over løkka. Den riktige sannsynligheten er $1-\left(\frac{5}{6}\right)^4\approx 0,518$.` },
      { grad: 3, sp: MED + "I et lotteri med 20 lodd er det fem gevinster. Du kjøper fire lodd. Finn sannsynligheten for minst én gevinst.", svar: D`$1-\frac{\binom{15}{4}}{\binom{20}{4}}=1-\frac{1365}{4845}\approx 0,718$` },
      { grad: 4, sp: UTEN + D`Ventetiden på en telefon har tettheten $f(x)=ke^{-kx}$ for $x\geq 0$. Vis at $P(X>a)=e^{-ka}$. Vis så at $P(X>a+b\mid X>a)=P(X>b)$, og forklar med ord hva det betyr for en som har ventet lenge.`, svar: D`$\int_0^ake^{-kx}\,dx=1-e^{-ka}$, så $P(X>a)=e^{-ka}$. Den betingede sannsynligheten er $\frac{e^{-k(a+b)}}{e^{-ka}}=e^{-kb}$. Køen husker ikke at du har ventet: Det er like langt igjen i snitt som da du ringte.` },
      { grad: 4, sp: MED + "En skole med 400 elever har 40 som er venstrehendte. En gruppe på 20 trekkes tilfeldig. Bruk binomisk tilnærming til å finne sannsynligheten for ingen venstrehendte. Er tilnærmingen rimelig? Hvilken vei bommer den?", svar: D`$0,9^{20}\approx 0,122$. Utvalget er en tjuedel av skolen, så den er rimelig. Den riktige er litt mindre (0,115), for hver høyrehendt som trekkes, gjør venstrehendte litt mer sannsynlig neste gang.` },
      { grad: 5, sp: D`Et program trekker et tall $u$ med «random()» og regner ut $x=\sqrt u$. Vis at $P(X\leq x)=x^2$ for $0\leq x\leq 1$, og finn tettheten til $X$. Hvilken tetthet i 8C er det? Hvordan kan du simulere ventetiden med $P(X\leq x)=1-e^{-0,2x}$?`, svar: D`$\sqrt u\leq x$ betyr $u\leq x^2$, og sannsynligheten for det er $x^2$. Tettheten er den deriverte, $2x$, som i den første oppgaven i «Oppgaver til 8C». For ventetiden: Løs $u=1-e^{-0,2x}$, som gir $x=-5\ln(1-u)$. Regn det ut for hver $u$ fra «random()».` }
    ] }
  ],
  sam: [
    D`**Binomisk**: bestemt antall uavhengige forsøk med samme $p$. **Hypergeometrisk**: trekning uten tilbakelegging.`,
    "En **simulering** gir et anslag. Den blir ti ganger så nøyaktig med hundre ganger så mange forsøk, og den kan aldri bli bedre enn antakelsene den bygger på.",
    D`For kontinuerlige variabler er sannsynlighet et **areal** under tetthetsfunksjonen: $P(a\leq X\leq b)=\int_a^b f(x)\,dx$. Hele arealet er 1.`,
    D`$E(X)=\int x\cdot f(x)\,dx$ er formelen fra kapittel 7 med integral i stedet for sum.`,
    "Skriv alltid ned hva variabelen er, og hva du antar."],
  samf: areal({ x: [0, 4.6], y: [0, .46], steg: 1, stegY: 1, h: 200, b: 380, xnavn: "x", ynavn: "f", f: [{ f: T4, fra: 0, til: 4 }], flate: { f: T4, g: () => 0, a: 1.5, b: 3, farge: "oransje", o: .45 } }, M => tx(M.X(2.25), M.Y(.15), "areal = P", { s: 16 })) }
])];
}
