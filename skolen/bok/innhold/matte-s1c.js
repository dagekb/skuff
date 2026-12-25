/* Lærebok: Matematikk S1, kapittel 3 Kontinuitet. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, konto, graf, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 3 */
{ navn: "Kontinuitet", laer: [
    "Forklare hva det vil si at en funksjon er kontinuerlig i et punkt",
    "Undersøke funksjoner med delt forskrift, og bestemme en ukjent slik at bitene møtes",
    "Gi eksempler på priser, regler og avgifter som er diskontinuerlige, og forklare hvorfor de er det",
    "Bruke skjæringssetningen og halveringsmetoden til å finne løsninger du ikke kan regne ut"],
  inn: [
    D`«To minutter kostet meg seksti kroner», sier gjesten. Han har spilt backgammon i 62 minutter, og på veggen står det: *60 kr per påbegynt time*. Ylva peker på skiltet. Kasim gir ham pengene tilbake.

    Etter stengetid tegner de to grafer på baksiden av en kvittering. Den ene er regelen på veggen. Den andre er det gjesten syntes han burde betale: én krone per minutt.`,
    { rad: [
      { f: graf({ x: [0, 4], y: [0, 260], steg: 1, stegY: 60, b: 260, h: 230, xnavn: "timer", ynavn: "kr", f: [0, 1, 2, 3].map(i => ({ f: () => 60 * (i + 1), fra: i, til: i + 1, farge: "bla" })), punkt: [0, 1, 2, 3].flatMap(i => [{ x: i, y: 60 * (i + 1), hul: true, farge: "bla" }, { x: i + 1, y: 60 * (i + 1), farge: "bla" }]) }), t: "60 kr per påbegynt time" },
      { f: graf({ x: [0, 4], y: [0, 260], steg: 1, stegY: 60, b: 260, h: 230, xnavn: "timer", ynavn: "kr", f: [{ f: t => 60 * t, fra: 0, til: 4, farge: "oransje" }] }), t: "1 kr per minutt" }] },
    D`De to prisene er like ved hver hele time. Forskjellen er hva som skjer *mellom* dem. Til høyre gir to minutter ekstra to kroner ekstra. Til venstre gir to minutter ekstra enten ingenting eller seksti kroner, alt etter når de kommer.

    Kafeen går over til å ta betalt per minutt. Men regelen de selv har skrevet under på, er av det andre slaget: 100 000 kr på kontoen, og de kan fortsette. 99 999 kr, og de legger ned.`
  ],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Henger det sammen?", ferd: ["m12-delt-forskrift"], antall: [0, 1, 1, 0, 0], inn: [
      D`En liten endring i $x$ skal gi en liten endring i $f(x)$. Slik oppfører det meste seg: Litt mer kaffe koster litt mer, og litt høyere fart gir litt lengre bremselengde. Funksjoner som er slik, kaller vi *kontinuerlige*. Med grenseverdier kan vi si det helt presist.`,
      { regel: D`En funksjon $f$ er **kontinuerlig** i $x=a$ når

        $$\lim_{x\to a}f(x)=f(a)$$

        Er $f$ definert i $a$, men ikke kontinuerlig der, er den **diskontinuerlig** i $a$. Er $f$ kontinuerlig i alle punkter i definisjonsmengden, sier vi at $f$ er en kontinuerlig funksjon.`, navn: "Kontinuitet" },
      D`Den lille likningen krever tre ting på én gang: at $f(a)$ finnes, at grenseverdien finnes (altså at venstre og høyre er enige), og at de to er samme tall. Svikter én av dem, er det slutt.

      Polynomer, rotfunksjoner, eksponentialfunksjoner og logaritmer er kontinuerlige overalt der de er definert, og det er også summer, produkter og brøker av dem. Derfor er det sjelden noe å undersøke midt inne i en formel. Problemene oppstår i **skjøtene**, når en funksjon er satt sammen av flere uttrykk.`,
      { eks: D`Trygdeavgiften på lønn i 2026 regnes slik: Tjener du 99 650 kr eller mindre, betaler du ingenting. Over det betaler du 25 prosent av det som er *over* grensen, helt til det lønner seg å betale den vanlige satsen, 7,6 prosent av *hele* lønna. Skriv avgiften $A(x)$ som en funksjon med delt forskrift. (Kilde: Skatteetaten.)`, navn: "En ekte regel med tre biter", los: [
        D`Første bit: $A(x)=0$ for $x\leq 99\,650$.`,
        D`Andre bit: $A(x)=0,25(x-99\,650)$. Den gjelder til de to siste er like: $0,25(x-99\,650)=0,076x$, altså $0,174x=24\,912,50$ og $x\approx 143\,175$.`,
        D`Tredje bit: $A(x)=0,076x$ for $x>143\,175$.`,
        D`Til sammen, med grensene $a=99\,650$ og $b=143\,175$: $A(x)=\cases{0 & x\leq a\\0,25(x-a) & a<x\leq b\\0,076x & x>b}$`] },
      { f: graf({ x: [0, 220], y: [0, 18], steg: 20, stegY: 2, h: 250, xnavn: "lønn (tusen kr)", ynavn: "avgift (tusen kr)", f: [{ f: () => 0, fra: 0, til: 99.65, farge: "bla" }, { f: x => .25 * (x - 99.65), fra: 99.65, til: 143.175, farge: "oransje" }, { f: x => .076 * x, fra: 143.175, til: 215, farge: "gronn" }, { f: x => .076 * x, fra: 99.65, til: 143.175, stiplet: true, farge: "gronn" }], punkt: [{ x: 99.65, y: 0, farge: "rod" }, { x: 143.175, y: 10.881, farge: "rod" }] }), t: "Trygdeavgiften i 2026. Bitene møtes i begge skjøtene, så grafen er sammenhengende, men den har to knekker. Den stiplede linja viser hva avgiften ville vært uten opptrapping." },
      D`Er den kontinuerlig? I $x=99\,650$ er grensen fra venstre 0 og fra høyre $0,25\cdot 0=0$. Det stemmer. I $x=143\,175$ er grensen fra venstre $0,25\cdot 43\,525\approx 10\,881$, og fra høyre $0,076\cdot 143\,175\approx 10\,881$. Det stemmer også.

      Det er ingen tilfeldighet. Hadde avgiften gått rett fra null til 7,6 prosent ved grensen, ville en som tjente 99 651 kr, fått en regning på 7 573 kr for den siste krona. Opptrappingen er laget for at dette ikke skal skje. **Lovgiverne har brukt matematikk til å gjøre en diskontinuerlig regel kontinuerlig.**`,
      { eks: D`Bestem $k$ slik at $f(x)=\cases{x^2-3x & x\leq 4\\kx+12 & x>4}$ blir kontinuerlig.`, navn: "Få bitene til å møtes", los: [
        D`Begge bitene er polynomer, så det eneste stedet å undersøke er $x=4$.`,
        D`Fra venstre (og i selve punktet): $16-12=4$. Fra høyre: $4k+12$.`,
        D`Vi krever $4k+12=4$, som gir $k=-2$.`,
        D`Kontroll: $-2\cdot 4+12=4$. Bitene møtes i $(4, 4)$.`] },
      { eks: D`Er $f(x)=\cases{\frac{x^2-x-6}{x-3} & x\neq 3\\4 & x=3}$ kontinuerlig i 3?`, navn: "Et hull som er fylt feil", los: [
        D`Funksjonsverdien finnes: $f(3)=4$.`,
        D`Grenseverdien: $\frac{(x-3)(x+2)}{x-3}=x+2\to 5$.`,
        D`$5\neq 4$, så $f$ er diskontinuerlig i 3. Hadde vi satt $f(3)=5$, ville hullet vært fylt riktig, og funksjonen ville vært kontinuerlig.`] },
      { feil: D`$f(x)=\frac{1}{x}$ er diskontinuerlig, for grafen er i to deler.`, rett: D`Tallet 0 er ikke med i definisjonsmengden, og da er det ikke noe punkt der å undersøke. I alle punkter der $f$ er definert, er den kontinuerlig. Huskeregelen «kan tegnes uten å løfte blyanten» virker bare når definisjonsmengden er ett sammenhengende intervall.` },
      { tenk: "Kan en funksjon være kontinuerlig og likevel ha en knekk? Se på trygdeavgiften.", svar: "Ja. Kontinuitet handler bare om at bitene møtes. I en knekk møtes de, men med ulik stigning. Hva en knekk betyr, er tema i neste kapittel." }
    ], oppg: [
      { grad: 1, sp: UTEN + abc(D`$f(x)=\cases{x+5 & x<2\\3x+1 & x\geq 2}$`, D`Finn $f(1)$, $f(2)$ og $f(4)$.`, D`Finn de to ensidige grenseverdiene i 2.`, D`Er $f$ kontinuerlig i 2?`), svar: svar("6, 7 og 13", "7 og 7", D`Ja, for begge grensene er lik $f(2)=7$.`) },
      { grad: 2, sp: UTEN + D`Bestem $k$ slik at $g(x)=\cases{kx-1 & x<3\\x^2+2 & x\geq 3}$ blir kontinuerlig.`, svar: D`$3k-1=11$ gir $k=4$.` },
      { grad: 2, sp: MED + D`Bruk $A(x)$ i eksemplet, og finn trygdeavgiften for en som tjener 80 000 kr, 120 000 kr og 160 000 kr i 2026. Hvor stor prosent av lønna er det?`, svar: D`0 kr (0 %). $0,25\cdot 20\,350=5\,087,50$ kr (4,2 %). $0,076\cdot 160\,000=12\,160$ kr (7,6 %).` },
      { grad: 3, sp: MED + D`Et vannverk tar 20 kr per kubikkmeter for de første 50 kubikkmeterne og 35 kr for hver kubikkmeter over 50. Skriv prisen $P(x)$ med delt forskrift, og vis at den er kontinuerlig.`, svar: D`$P(x)=20x$ for $x\leq 50$ og $P(x)=1000+35(x-50)$ for $x>50$. I $x=50$ gir begge 1000, så $P$ er kontinuerlig.` },
      { grad: 4, sp: UTEN + D`Bestem $a$ og $b$ slik at $f(x)=\cases{2x+a & x<1\\x^2+5 & 1\leq x\leq 3\\bx+2 & x>3}$ er kontinuerlig overalt.`, svar: D`I $x=1$: $2+a=6$ gir $a=4$. I $x=3$: $3b+2=14$ gir $b=4$.` },
      { grad: 5, sp: MED + D`Et land har ingen skatt på inntekt opp til 100 000 kr. Tjener man mer, betales 10 prosent av *hele* inntekten. Forklar hvorfor dette er urimelig, og foreslå en opptrapping der avgiften er kontinuerlig og aldri mer enn 30 prosent av det som er over 100 000. Hvor lang blir opptrappingen?`, svar: D`Den som går fra 100 000 til 100 001 kr, får 10 000 kr i skatt for én krone. Forslag: $0,30(x-100\,000)$ til den er lik $0,10x$. $0,20x=30\,000$ gir $x=150\,000$. Opptrappingen går fra 100 000 til 150 000 kr. Da er skatten 15 000 kr begge veier.` }
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Regler med trinn", ferd: ["m12-trapp"], antall: [0, 1, 1, 1, 0], inn: [
      D`Ved et stortingsvalg blir 19 av de 169 plassene delt ut som *utjevningsmandater*. For å være med og konkurrere om dem må et parti ha minst 4 prosent av stemmene i hele landet. Det kalles **sperregrensen**, og den står i Grunnloven § 59. Et parti med 3,99 prosent får ingen av de 19. Med 4,00 prosent kan det få flere. Noen hundre stemmer kan altså flytte flere plasser på Stortinget.

      Antall mandater som funksjon av stemmetallet er en **trappefunksjon**: Den står stille lenge, og så gjør den et sprang. Samfunnet er fullt av dem. Aldersgrenser, gebyrer, karakterer, porto, prisklasser og frister er alle regler som må si ja eller nei et bestemt sted.`,
      { regel: D`En **trappefunksjon** er konstant i hvert intervall og gjør sprang mellom dem. I hvert sprang er de ensidige grenseverdiene ulike, og funksjonen er diskontinuerlig der.`, navn: "Trappefunksjoner" },
      { eks: D`Prisen på Siste brikke var 60 kr per påbegynt time. La $P(t)$ være prisen for $t$ timer. Undersøk $P$ i $t=2$, og finn hvor $P$ er diskontinuerlig for $0<t\leq 4$.`, navn: "Regelen på veggen", los: [
        D`Litt under 2 timer er vi i den andre påbegynte timen: $\lim_{t\to 2^-}P(t)=120$. Akkurat ved 2 timer er bare to påbegynt, så $P(2)=120$.`,
        D`Litt over 2 timer er den tredje påbegynt: $\lim_{t\to 2^+}P(t)=180$.`,
        D`$120\neq 180$, så grenseverdien finnes ikke, og $P$ er diskontinuerlig i 2. Spranget er 60 kr.`,
        D`Det samme skjer i $t=1$ og $t=3$. I $t=4$ slutter intervallet vi ser på.`] },
      D`### Hvorfor finnes slike regler?
      En trapp er enkel å forklare og enkel å kontrollere. Det er lettere å telle påbegynte timer enn minutter, og lettere å sjekke at noen er 18 enn at de er modne nok. Prisen for enkelheten er at to nesten like tilfeller blir behandlet helt ulikt. Skal du vurdere en slik regel, er det tre spørsmål som hjelper:

      - **Hvor er spranget, og hvor stort er det?**
      - **Hvem står like ved siden av, og kan de påvirke hvilken side de havner på?** Er spranget stort, lønner det seg å tilpasse seg. Et firma kan la være å ansette nummer 50 hvis det utløser nye krav.
      - **Kunne regelen vært kontinuerlig?** Trygdeavgiften kunne det. Stemmerett kan ikke være delvis.`,
      { feil: "Diskontinuerlige funksjoner er noe matematikere har funnet på. I virkeligheten er alt kontinuerlig.", rett: "Temperatur, tid og avstand endrer seg uten sprang, men alt som *telles* eller *bestemmes*, gjør det som regel ikke. Antall gjester går fra 12 til 13 uten å være innom 12,5. En konto hopper når lønna kommer." },
      D`### Når du vet at funksjonen er kontinuerlig
      Kontinuitet er også et verktøy. Går en sammenhengende kurve fra under en linje til over den, må den krysse linja et sted. Det høres opplagt ut, men det er bare sant når kurven ikke hopper.`,
      { regel: D`Er $f$ kontinuerlig på $[a, b]$, tar $f$ alle verdier mellom $f(a)$ og $f(b)$.

        Spesielt: Har $f(a)$ og $f(b)$ ulikt fortegn, har $f$ minst ett nullpunkt mellom $a$ og $b$.`, navn: "Skjæringssetningen" },
      D`Kontoen til kafeen de første ukene følger omtrent modellen $S(t)=21,6+2,4t+78,4\cdot 0,8^t$, i tusen kroner etter $t$ uker. (Den bygger på besøksmodellen fra kapittel 2.) Når passerer den 60 på vei ned? Likningen $S(t)=60$ har $t$ både i et vanlig ledd og i en eksponent, og den kan ikke løses med noen regel du har. Men $S$ er kontinuerlig, $S(4)\approx 63,3$ og $S(5)\approx 59,3$. Skjæringssetningen sier at svaret finnes, og at det ligger mellom 4 og 5.`,
      { eks: D`Finn løsningen av $S(t)=60$ mellom 4 og 5 ved å halvere intervallet gang på gang.`, navn: "Halveringsmetoden", los: [
        D`Midten er 4,5, og $S(4,5)\approx 61,1$. Det er over 60, så kurven krysser senere. Nytt intervall: 4,5 til 5.`,
        D`Midten er 4,75, og $S(4,75)\approx 60,2$. Fortsatt over. Nytt intervall: 4,75 til 5.`,
        D`Midten er 4,875, og $S(4,875)\approx 59,7$. Det er under 60. Nytt intervall: 4,75 til 4,875.`,
        D`Hver runde halverer usikkerheten. Etter ti runder er intervallet kortere enn 0,001. Svaret er $t\approx 4,80$, altså mot slutten av den femte uka.`] },
      { f: kode(["def S(t):", "    return 21.6 + 2.4*t + 78.4*0.8**t", "", "a = 4", "b = 5", "while b - a > 0.001:", "    m = (a + b)/2", "    if S(m) > 60:   # senere", "        a = m", "    else:           # tidligere", "        b = m", "print(round(a, 3), round(b, 3))"], { ut: ["4.795 4.796"] }), t: "Halveringsmetoden som program. Løkka går til intervallet er kortere enn 0,001." },
      { tenk: "Den ekte kontoen gikk fra 63 400 kr etter uke 4 til 59 220 kr etter uke 5. Kan vi bruke skjæringssetningen og si at det på et tidspunkt sto nøyaktig 60 000 kr der?", svar: "Nei. Den ekte kontoen er ikke kontinuerlig. Den hopper hver gang noen betaler, og når husleia trekkes. Den kan ha gått rett fra 61 200 til 56 200. Setningen gjelder modellen, ikke kontoen." }
    ], oppg: [
      { grad: 1, sp: abc("Er størrelsen kontinuerlig eller diskontinuerlig som funksjon av tida?", "Temperaturen ute", "Antall passasjerer på en buss", "Høyden til et barn", "Saldoen på en bankkonto"), svar: svar("Kontinuerlig", "Diskontinuerlig", "Kontinuerlig", "Diskontinuerlig") },
      { grad: 2, sp: abc("En utleier tar 200 kr per påbegynte døgn for et telt.", "Hva koster 2,0 døgn, og hva koster 2,1 døgn?", D`Skriv de to ensidige grenseverdiene i $t=2$.`), svar: svar("400 kr og 600 kr", D`$\lim_{t\to 2^-}P(t)=400$ og $\lim_{t\to 2^+}P(t)=600$`) },
      { grad: 3, sp: UTEN + D`Vis at likningen $x^3+x=5$ har en løsning mellom 1 og 2. Gjør to halveringer, og oppgi det nye intervallet.`, svar: D`$f(x)=x^3+x-5$ er kontinuerlig, $f(1)=-3$ og $f(2)=5$. $f(1,5)=-0,125<0$, så løsningen er mellom 1,5 og 2. $f(1,75)\approx 2,11>0$, så den er mellom 1,5 og 1,75.` },
      { grad: 3, sp: D`Et kinosenter gir gruppepris: 150 kr per person når dere er færre enn 10, og 110 kr per person når dere er 10 eller flere. Hva betaler 9 personer, og hva betaler 10? Hva bør en gruppe på 8 gjøre?`, svar: D`9 personer: 1350 kr. 10 personer: 1100 kr. Åtte personer betaler 1200 kr, mens ti billetter koster 1100 kr. De bør kjøpe ti og la to stå tomme. Totalprisen gjør et sprang *nedover*, og da lønner det seg å tilpasse seg.` },
      { grad: 4, sp: UTEN + D`En elev skriver: «$f(x)=\frac{1}{x-2}$ har $f(1)=-1$ og $f(3)=1$. De har ulikt fortegn, så $f$ har et nullpunkt mellom 1 og 3.» Hva er galt?`, svar: D`$f$ er ikke definert i $x=2$, så den er ikke kontinuerlig på hele $[1, 3]$. Da kan ikke skjæringssetningen brukes. $\frac{1}{x-2}$ er aldri null.` },
      { grad: 5, sp: "Velg en regel med et sprang fra samfunnet (en aldersgrense, en støtteordning, en karakterskala, et gebyr). Beskriv den som en funksjon, finn spranget, og drøft om den burde gjøres kontinuerlig. Ta med ett argument for og ett mot.", svar: "Et godt svar sier hva x og f(x) er, oppgir de to ensidige grenseverdiene, og peker på hvem som står like ved grensen. For kontinuerlig: nesten like tilfeller behandles nesten likt, og ingen lokkes til å tilpasse seg. Mot: regelen blir vanskeligere å forklare og kontrollere, og noen ting (stemmerett, førerkort) kan ikke gis delvis." }
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Test deg selv", km: "KM3142", inn: [
      D`Kompetansemålet for dette kapitlet har to deler: Du skal kunne *gjøre rede for og argumentere for* om en funksjon er kontinuerlig i et punkt, og du skal kunne *gi eksempler* på praktiske anvendelser av diskontinuerlige funksjoner. Den første delen er regning med en konklusjon. Den andre er å se på en regel, en pris eller en grense i samfunnet og kjenne igjen matematikken i den.`,
      { tab: [["Hva slags brudd", "Grenseverdien", D`$f(a)$`, "Eksempel"], ["Hull", "finnes", "mangler eller er et annet tall", D`$\frac{x^2-4}{x-2}$ i $x=2$`], ["Sprang", "finnes ikke (ulike sider)", "finnes som regel", "pris per påbegynt time"], ["Vertikal asymptote", "finnes ikke (vokser)", "mangler", D`$\frac{1}{x-2}$ i $x=2$`]], t: D`Tre måter en graf kan være brutt på i $x=a$. I tillegg finnes knekken, som *ikke* er et brudd.` },
      { eks: D`En kopibutikk tar 2 kr per side for de første 20 sidene. Bestiller du flere enn 20, koster *alle* sidene 1,50 kr. Skriv prisen $P(x)$ med delt forskrift, og undersøk om den er kontinuerlig. Er det noe rart med regelen?`, navn: "Fra tekst til svar", los: [
        D`$P(x)=\cases{2x & 0\leq x\leq 20\\1,5x & x>20}$`,
        D`Begge bitene er kontinuerlige. I skjøten: $P(20)=40$ og $\lim_{x\to 20^-}P(x)=40$, men $\lim_{x\to 20^+}P(x)=30$.`,
        D`$40\neq 30$, så $P$ er diskontinuerlig i 20, med et sprang på 10 kr *ned*. Totalprisen faller når du legger til en side.`,
        D`Det rare: 21 sider koster 31,50 kr, mens 20 sider koster 40. Ingen bør bestille 16 til 20 sider, for $2\cdot 16=32$ er mer enn 31,50. Butikken kunne unngått det ved å la rabatten gjelde bare sidene *over* 20.`] },
      { f: graf({ x: [0, 34], y: [0, 60], steg: 4, stegY: 10, h: 245, xnavn: "sider", ynavn: "kr", f: [{ f: x => 2 * x, fra: 0, til: 20, farge: "bla" }, { f: x => 1.5 * x, fra: 20, til: 32, farge: "bla" }, { f: x => 40 + 1.5 * (x - 20), fra: 20, til: 27.5, farge: "oransje", stiplet: true, }, { f: () => 31.5, fra: 15.75, til: 21, farge: "rod", stiplet: true }], punkt: [{ x: 20, y: 40, farge: "bla" }, { x: 20, y: 30, hul: true, farge: "bla" }] }, M => tx(M.X(26), M.Y(54), "rabatt bare over 20", { s: 15, f: "oransje", a: "middle" }) + tx(M.X(23.5), M.Y(27), "slik regelen er", { s: 15, f: "bla", a: "start" })), t: "Kopibutikken. Den røde streken viser at 16 til 20 sider koster mer enn 21. Med den stiplede oransje regelen ville grafen vært sammenhengende." },
      D`### Et fullt svar
      Når oppgaven sier «undersøk om $f$ er kontinuerlig i $a$», skal sensor kunne se *fire* ting: grensen fra venstre, grensen fra høyre, $f(a)$ og en konklusjon med begrunnelse. Regner du ut de tre tallene og stopper, mangler svaret. Skriver du «ja, fordi grafen henger sammen», mangler argumentet.

      Når oppgaven ber om et eksempel fra virkeligheten, holder det ikke å si «porto». Si hva $x$ er, hva $f(x)$ er, hvor spranget er og hvor stort det er. Da har du vist at du forstår at en regel *er* en funksjon. Ta gjerne med hvem som havner på hver side av spranget. Et tall blir først interessant når det finnes noen som taper eller tjener på det.

      Forveksle heller ikke ordene. *Definert* handler om ett punkt: Finnes $f(a)$? *Grenseverdi* handler om nabolaget: Hva nærmer funksjonen seg? *Kontinuerlig* betyr at punktet og nabolaget passer sammen.

      ### Tilbake til avtalen
      La $B(x)$ være hva Ylva og Kasim skal gjøre når det står $x$ kr på kontoen den siste kvelden: 1 betyr fortsette, 0 betyr legge ned. Da er $\lim_{x\to 100\,000^-}B(x)=0$ og $\lim_{x\to 100\,000^+}B(x)=1$. Hele året avhenger av et eneste punkt. Er det en god regel? Den er tydelig, og ingen av dem kan krangle seg ut av den. Men den spør ikke *hvorfor* det mangler noen kroner. Den ser bare på hvilken side av streken tallet havner. Ha det i bakhodet.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Er $f(x)=\cases{4-x & x<1\\3x & x\geq 1}$ kontinuerlig i $x=1$? Begrunn.`, svar: D`Ja. Fra venstre $4-1=3$, fra høyre $3\cdot 1=3$, og $f(1)=3$.` },
      { grad: 2, sp: UTEN + D`Bestem $a$ slik at $f(x)=\cases{ax^2 & x\leq 2\\x+10 & x>2}$ blir kontinuerlig.`, svar: D`$4a=12$ gir $a=3$.` },
      { grad: 2, sp: UTEN + D`For hvilke $x$ er $f(x)=\frac{x+1}{x^2-9}$ ikke definert? Er $f$ kontinuerlig i $x=0$?`, svar: D`$x=3$ og $x=-3$. Ja, $f$ er definert i 0, og brøker av polynomer er kontinuerlige der de er definert.` },
      { grad: 3, sp: UTEN + D`$g(x)=\cases{\frac{x^2+2x-8}{x-2} & x\neq 2\\c & x=2}$. Hvilken verdi må $c$ ha for at $g$ skal være kontinuerlig?`, svar: D`$\frac{(x-2)(x+4)}{x-2}=x+4\to 6$, så $c=6$.` },
      { grad: 3, sp: MED + D`En budtjeneste tar 89 kr for pakker opp til og med 5 kg, 139 kr opp til og med 10 kg og 219 kr opp til og med 20 kg. Du skal sende 11 kg. Hva koster det i én pakke, og hva koster det i to? Hva har svaret med kontinuitet å gjøre?`, svar: D`Én pakke: 219 kr. To pakker: 5 kg og 6 kg koster $89+139=228$ kr, og 10 kg og 1 kg koster det samme. Én pakke er billigst. Prisen er diskontinuerlig i 5 og 10 kg, og derfor må man prøve ulike delinger i stedet for å regne pris per kilo.` },
      { grad: 4, sp: UTEN + D`Vis at $f(x)=x^4-4x+1$ har minst to nullpunkter mellom 0 og 2.`, svar: D`$f$ er kontinuerlig. $f(0)=1$, $f(1)=-2$ og $f(2)=9$. Fortegnet skifter mellom 0 og 1 og mellom 1 og 2, så det er minst ett nullpunkt i hvert intervall.` },
      { grad: 5, sp: MED + D`Finn løsningen av $2^x=5-x$ med to desimaler ved å halvere. Forklar hvordan du vet at begge desimalene er riktige.`, svar: D`$f(x)=2^x+x-5$ har $f(1)=-2$ og $f(2)=1$. Halvering gir 1,5 ($-0,67$), 1,75 ($0,11$), 1,625 ($-0,29$), 1,6875 ($-0,09$), 1,71875 ($0,01$), 1,703 ($-0,04$), 1,711 ($-0,02$), 1,715 ($-0,002$), 1,717 ($0,005$) og 1,716 ($0,001$). Løsningen ligger mellom 1,715 og 1,716, og alle tall der rundes av til 1,72.` }
    ] }
  ],
  sam: [
    D`$f$ er kontinuerlig i $a$ når $\lim_{x\to a}f(x)=f(a)$. Da finnes $f(a)$, sidene er enige, og de to er samme tall.`,
    "Uttrykk bygget av polynomer, røtter, eksponentialfunksjoner og logaritmer er kontinuerlige der de er definert. Undersøk skjøtene i en delt forskrift.",
    "Skal bitene møtes, setter du skjøten inn i begge uttrykkene og krever at de er like.",
    "Trappefunksjoner beskriver regler som må si ja eller nei: påbegynte timer, aldersgrenser, sperregrensen.",
    D`Skjæringssetningen: En kontinuerlig funksjon på $[a, b]$ er innom alle verdier mellom $f(a)$ og $f(b)$. Halveringsmetoden finner løsningen så nøyaktig du vil.`
  ],
  samf: (() => { const b = 470, h = 176, X = i => 14 + i * 154; let s = ""; const boks = (i, t, u, f) => `<rect x="${X(i)}" y="58" width="134" height="52" rx="4" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(X(i) + 67, 81, t, { s: 14.5 }) + F.tx(X(i) + 67, 101, u, { s: 13.5, v: 600 }); s += F.tx(b / 2, 28, "Er f kontinuerlig i a?", { s: 19 }) + boks(0, "f(a)", "finnes verdien?", "bla") + boks(1, "venstre = høyre?", "finnes grensen?", "oransje") + boks(2, "grense = f(a)?", "er de samme tall?", "gronn") + F.linje(X(0) + 138, 84, X(1) - 4, 84, { b: 2.2, pil: true }) + F.linje(X(1) + 138, 84, X(2) - 4, 84, { b: 2.2, pil: true }) + F.tx(X(0) + 67, 134, "nei: hull", { s: 14.5, f: "rod" }) + F.tx(X(0) + 67, 152, "eller asymptote", { s: 14.5, f: "rod" }) + F.tx(X(1) + 67, 134, "nei: sprang", { s: 14.5, f: "rod" }) + F.tx(X(2) + 67, 134, "nei: feil fylt hull", { s: 14.5, f: "rod" }) + F.tx(X(2) + 67, 160, "ja: kontinuerlig", { s: 15.5, f: "gronn" }); return F.svg(b, h, s, { alt: "Tre spørsmål som avgjør om en funksjon er kontinuerlig", maks: 520 }); })()
}
])];
}
