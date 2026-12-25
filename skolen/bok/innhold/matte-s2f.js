/* Matematikk S2, kapittel 6: Modeller og virkelige tall. Kilder: SSB 05307 (røyking), SSB 05244 (bredbånd), Verdensbanken SP.POP.TOTL (folketall, tall fra FN). Tilpasningene er regnet med minste kvadraters metode i Python. */
{
const { D, kap, n1, tx, inni, graf, areal, fortegn, kode, abc, svar, UTEN, MED } = BOKER["matte-s2"].hj;
const film = t => 6400 / (1 + 48 * Math.exp(-.26 * t)), filmD = t => .26 * film(t) * (1 - film(t) / 6400), royk = t => 32.2 * .941 ** t, verden = t => 12.1 / (1 + 3.06 * Math.exp(-.0287 * t)), bredb = t => 82.7 / (1 + 40.8 * Math.exp(-.803 * t));
const RO = [31, 29, 29, 26, 26, 25, 23, 21, 20, 20, 19, 17, 16, 15, 13, 13, 12, 11, 11, 9, 9, 8, 8, 7, 8, 7, 6], BB = [2, 3, 9, 18, 29, 51, 63, 71, 72, 82, 84, 83];
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 6 */
{ navn: "Modeller og virkelige tall", laer: [
    "Velge mellom lineære, eksponentielle og logistiske modeller ut fra hvordan tallene endrer seg",
    "Finne doblingstid, halveringstid, bæreevne og vendepunkt, og si hva de betyr",
    "Vurdere en modell med avvik, gyldighetsområde og sunn fornuft",
    "Tolke verdien, den deriverte og integralet av en modell i en virkelig situasjon"],
  inn: [
    D`I kapittel 1 regnet vi på Kasims video. Den startet med 40 visninger og fikk 30 prosent flere hver dag. Hvis veksten fortsatte, ville den på dag 60 hatt over 200 millioner visninger på ett døgn.

    Det hadde den ikke. Tirsdag 2. februar 2027, mens eskene lå på trykkeriet og kafeen var stille, hentet Kasim fram tallene. Etter førti dager hadde videoen 6360 visninger til sammen. Siden hadde nesten ingenting skjedd.

    «Modellen var feil», sa Ylva.

    «Den var riktig i en uke», sa Kasim.

    De hadde rett begge to. En modell er en funksjon som omtrent beskriver noe virkelig, i en periode, for et formål. Spørsmålet er aldri om den er sann. Spørsmålet er hvor lenge den holder, og hvordan du merker at den har sluttet.`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Hvilken modell passer?", ferd: ["m13-modeller"], antall: [1, 1, 0, 1, 1], inn: [
      D`Får du en tabell med tall, er det første du skal se på *hvordan tallene endrer seg*. Regn ut to ting: forskjellen fra ett tall til det neste, og forholdet mellom dem. Det tar et par minutter og sier mer enn en graf på øyemål.`,
      { tab: [["Når $t$ øker like mye hver gang …", "… prøv denne"], ["er *forskjellene* omtrent like", D`lineær: $f(t)=at+b$`], ["er *forholdene* omtrent like", D`eksponentiell: $f(t)=a\cdot b^t$`], ["starter forholdene høyt og synker mot 1", D`logistisk: $f(t)=\frac{B}{1+ae^{-kt}}$`], ["øker eller synker forskjellene jevnt", D`andregrad: $f(t)=at^2+bt+c$`]], t: "Endringen avslører typen." },
      { eks: "En podkast hadde 800 lyttere i uke 2 og 2700 lyttere i uke 5. Finn en lineær og en eksponentiell modell. Hvor mange lyttere gir de to modellene i uke 8?", navn: "To punkter, to modeller", los: [
        D`Lineær: $a=\frac{2700-800}{3}\approx 633$ flere per uke. I uke 8 gir det $2700+1900=4600$.`,
        D`Eksponentiell: $b^3=\frac{2700}{800}=3,375$, så $b=\sqrt[3]{3,375}=1,5$. Startverdien er $a=\frac{800}{1,5^2}\approx 356$.`,
        D`I uke 8 gir det $2700\cdot 1,5^3\approx 9113$, nesten det dobbelte av den lineære.`,
        "Begge treffer de to tallene nøyaktig. Med bare to målinger kan ikke matematikken velge for deg. Da må du vite noe om podkaster."] },
      D`### Regresjon og avvik
      Har du mange målinger, treffer ingen enkel funksjon alle. **Avviket** (residualet) i et punkt er målt verdi minus verdien fra modellen. **Regresjon** finner den funksjonen av en valgt type som har minst mulig sum av *kvadrerte* avvik. Da teller positive og negative avvik like mye, og ett stort avvik teller mer enn mange små.

      Regresjonen velger de beste tallene i formelen. Typen må du velge selv. Bommer du på den, får du fortsatt et svar, og det ser like presist ut.`,
      { eks: "Fem målinger ga 12, 15, 19, 24 og 30 for $x$ lik 1, 2, 3, 4 og 5. Regresjon gir den lineære modellen $f(x)=4,5x+6,5$. Finn avvikene, og vurder modellen.", navn: "Avvikene forteller", los: [
        D`Modellen gir 11, 15,5, 20, 24,5 og 29. Avvikene er $1;\ -0,5;\ -1;\ -0,5;\ 1$.`,
        "Summen av avvikene er null. Slik blir det alltid med en lineær regresjon, så det sier ingenting om hvor god den er.",
        "Mønsteret sier derimot mye: pluss, minus, minus, minus, pluss. Modellen er for lav i begge ender og for høy i midten. Tallene krummer, og linja gjør det ikke.",
        D`Forholdene er 1,25, 1,27, 1,26 og 1,25. De er nesten like, så en **eksponentiell** modell er bedre. Den blir omtrent $9,5\cdot 1,26^x$.`] },
      { rad: [{ f: graf({ x: [0, 5.9], y: [0, 34], steg: 1, stegY: 10, h: 230, b: 320, xnavn: "x", ynavn: "", f: [{ f: x => 4.5 * x + 6.5, farge: "oransje" }], punkt: [12, 15, 19, 24, 30].map((y, i) => ({ x: i + 1, y, farge: "bla" })) }), t: "På øyemål ser linja ganske bra ut." }, { f: graf({ x: [0, 5.9], y: [-1.6, 1.6], steg: 10, stegY: 1, h: 230, b: 320, xnavn: "x", ynavn: "avvik", f: [], punkt: [1, -.5, -1, -.5, 1].map((y, i) => ({ x: i + 1, y, farge: "rod" })) }, M => [1, -.5, -1, -.5, 1].map((y, i) => `<path d="M${n1(M.X(i + 1))} ${n1(M.Y(0))}V${n1(M.Y(y))}" fill="none" stroke="${FARGE.rod}" stroke-width="2"/>` + tx(M.X(i + 1), M.Y(0) + (y < 0 ? -7 : 17), i + 1, { s: 12.5 })).join("")), t: "Avvikene alene viser en bue. Et mønster i avvikene betyr at modellen har gal form." }] },
      { regel: D`En god modell har små avvik *uten mønster*, gir mulige verdier i hele **gyldighetsområdet**, og bygger på en grunn til at tallene skulle oppføre seg slik.`, navn: "Tre krav til en modell" },
      D`Du kan alltid få avvikene mindre ved å ta en mer innviklet funksjon. Gjennom fem punkter går det for eksempel et polynom av fjerde grad som treffer alle nøyaktig. Det beskriver ikke virkeligheten bedre. Det har bare lært seg tallene utenat, og mellom og utenfor punktene kan det svinge vilt. Velg den enkleste modellen som gjør jobben.

      ### Innenfor og utenfor
      Å bruke en modell mellom målingene kalles interpolasjon. Det går som regel bra. Å bruke den utenfor kalles ekstrapolasjon, og der bør du bli mer forsiktig for hvert skritt. En modell som passer for uke 2 til 5, sier litt om uke 6 og nesten ingenting om uke 50. Verdiene der du har grunn til å stole på modellen, er gyldighetsområdet. Skriv det alltid opp sammen med formelen.`,
      { feil: "«Avvikene er små, så modellen er god til å spå med.»", rett: "Små avvik sier at modellen passer med det som *har* skjedd. Den lineære, den eksponentielle og den logistiske modellen kan ligge nesten oppå hverandre i begynnelsen og være helt uenige senere." },
      { tenk: "En lineær modell for høyden til et barn mellom 4 og 10 år har små avvik uten mønster. Hva gir den når barnet er 30? Hvilket av de tre kravene er brutt, og for hvilke aldre?", svar: "Med rundt seks centimeter i året gir den en voksen på omtrent to og en halv meter. Det er kravet om mulige verdier i hele gyldighetsområdet. Modellen er fin fra 4 til 10 år, og kanskje litt til, men veksten stopper i slutten av tenårene, og det vet ikke linja." }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Hvilken type modell passer best?", "3, 7, 11, 15, 19", "5, 10, 20, 40, 80", "2, 12, 60, 150, 190, 199"), svar: svar("lineær, alle forskjellene er 4", "eksponentiell, alle forholdene er 2", "logistisk, forholdene synker fra 6 mot 1") },
      { grad: 2, sp: UTEN + D`En eksponentiell modell går gjennom $(0,80)$ og $(3,270)$. Finn modellen, og finn $f(1)$.`, svar: D`$b^3=\frac{270}{80}=\frac{27}{8}$, så $b=1,5$. $f(x)=80\cdot 1,5^x$ og $f(1)=120$.` },
      { grad: 3, sp: MED + D`Målingene er 10, 14, 17, 19 og 20 for $x$ lik 0, 1, 2, 3 og 4. Lineær regresjon gir $f(x)=2,5x+11$. Finn avvikene og summen av kvadratene. Hvilken type modell ville du prøvd i stedet?`, svar: D`Modellen gir 11, 13,5, 16, 18,5 og 21. Avvikene er $-1;\ 0,5;\ 1;\ 0,5;\ -1$, og kvadratsummen er 3,5. Mønsteret er en bue nedover. Forskjellene er 4, 3, 2 og 1, så en andregradsmodell passer nøyaktig: $10+4,5x-0,5x^2$.` },
      { grad: 4, sp: "En bedrift har økt salget med 20, 21, 19 og 20 enheter de fire siste månedene. Lederen vil bruke en eksponentiell modell «fordi alle vekstbedrifter vokser eksponentielt». Hva sier tallene? Når ville forskjellen på modellene blitt viktig?", svar: "Forskjellene er nesten like, så tallene peker mot en lineær modell. På kort sikt gir de to nesten samme svar. Skal lederen planlegge flere år fram, blir den eksponentielle mye høyere, og da kan bedriften ansette og bygge for et salg som aldri kommer." },
      { grad: 5, sp: D`Vis at når $f(t)=a\cdot b^t$, ligger punktene $(t,\ln f(t))$ på en rett linje. Hva er stigningstallet og konstantleddet? Hvordan kan du bruke det til å teste om en tabell er eksponentiell?`, svar: D`$\ln f(t)=\ln a+t\ln b$. Stigningstallet er $\ln b$, og konstantleddet er $\ln a$. Ta logaritmen av målingene og se om de ligger langs en rett linje. Det er lettere å se om noe er rett enn om en bue har riktig krumning.` }
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Samme prosent hver gang", ferd: ["m13-eksponentiell"], antall: [1, 1, 1, 1, 1], inn: [
      D`I 1973 røykte 42 prosent av de voksne i Norge hver dag. I 2026 var det 6 prosent. Statistisk sentralbyrå har spurt hvert år, og her er noen av svarene:`,
      { tab: [["År", "Andel", "Forhold"], ["2000", "31 %", "–"], ["2005", "25 %", "0,81"], ["2010", "19 %", "0,76"], ["2015", "13 %", "0,68"], ["2020", "9 %", "0,69"], ["2025", "7 %", "0,78"]], t: "Andelen dagligrøykere blant dem som er 16–79 år. Forholdet er regnet ut fra tallet fem år tidligere. Kilde: Statistisk sentralbyrå, tabell 05307." },
      D`Forskjellene synker: 6, 6, 6, 4 og 2 prosentpoeng. Forholdene holder seg rundt 0,74, uten noen klar retning. Det peker mot en eksponentiell modell. Med $t$ i år etter 2000 gir regresjon på alle tallene fra 2000 til 2026

      $$f(t)=32,2\cdot 0,941^t$$

      Vekstfaktoren 0,941 sier at andelen har gått ned med 5,9 prosent hvert år. Det er prosent *av andelen*, ikke prosentpoeng. Fra 20 prosent er det en nedgang på 1,2 prosentpoeng.`,
      { f: graf({ x: [0, 31], y: [0, 37], steg: 5, stegY: 10, h: 250, b: 420, xnavn: "år etter 2000", ynavn: "%", f: [{ f: royk, fra: 0, til: 26, farge: "oransje" }, { f: royk, fra: 26, til: 30.5, farge: "oransje", stiplet: true }], punkt: RO.map((y, i) => ({ x: i, y, farge: "bla" })) }), t: "Andelen dagligrøykere fra 2000 til 2026 og den eksponentielle modellen. Avvikene er høyst 1,5 prosentpoeng." },
      { regel: D`En størrelse $f(t)=a\cdot b^t$ med $a>0$ og $b>0$ blir doblet når $b^t=2$ og halvert når $b^t=\frac{1}{2}$.

        - Er $b>1$, er **doblingstiden** $\frac{\ln 2}{\ln b}$.
        - Er $b<1$, er **halveringstiden** $\frac{\ln 0,5}{\ln b}$.

        Tiden er den samme uansett hvor vi starter.`, navn: "Doblingstid og halveringstid" },
      { eks: "Hvor lang er halveringstiden for andelen dagligrøykere? Når når modellen 5 prosent?", navn: "Halveringstiden", los: [
        D`$\frac{\ln 0,5}{\ln 0,941}\approx 11,4$. Andelen halveres på litt over **elleve år**.`,
        D`Kontroll mot tabellen: Fra 25 prosent i 2005 skulle andelen være omtrent 12,5 i 2016. Det stemmer med tallet fra SSB, som er 12 prosent for 2016.`,
        D`$32,2\cdot 0,941^t=5$ gir $t=\frac{\ln\frac{5}{32,2}}{\ln 0,941}\approx 30,6$. Det er i løpet av 2030, *hvis* nedgangen fortsetter i samme takt.`] },
      D`### Med $e$ som grunntall
      Alle eksponentialfunksjoner kan skrives med $e$, for $b^t=e^{t\ln b}$. Her er $\ln 0,941\approx -0,061$, så $f(t)=32,2e^{-0,061t}$. Fordelen kommer når vi deriverer:

      $$f'(t)=-0,061\cdot 32,2e^{-0,061t}$$

      $$f'(t)=-0,061\cdot f(t)$$

      **Vekstfarten er proporsjonal med størrelsen selv.** Det er selve kjennetegnet på eksponentiell vekst. En befolkning får flere barn jo flere foreldre det er. En gjeld får mer renter jo større den er. Og når det er færre røykere igjen, er det færre som kan slutte.

      ### Gyldighetsområdet
      Hva sier modellen om fortiden? $f(-27)=32,2\cdot 0,941^{-27}\approx 166$. I 1973 skulle altså 166 prosent ha røykt. Den ekte utviklingen var en annen: Fra 1973 til 2000 gikk andelen fra 42 til 31 prosent, bare 1,1 prosent ned per år. Så skjedde det noe rundt årtusenskiftet. Røyken forsvant fra norske serveringssteder 1. juni 2004, men nedgangen var i gang før det. En modell kan vise *at* farten endret seg. Hvorfor må du finne ut på en annen måte.`,
      { eks: D`Nigeria hadde 97,1 millioner innbyggere i 1990 og 214,0 millioner i 2020 (tall fra FN, gjengitt av Verdensbanken). Finn den årlige veksten og doblingstiden. Hva gir modellen for 2025?`, navn: "Et land som vokser", los: [
        D`$b^{30}=\frac{214,0}{97,1}\approx 2,204$, så $b=2,204^{\frac{1}{30}}\approx 1,0267$. Folketallet har vokst med 2,7 prosent i året.`,
        D`Doblingstiden er $\frac{\ln 2}{\ln 1,0267}\approx 26$ år.`,
        D`For 2025: $214,0\cdot 1,0267^5\approx 244$ millioner. Tallet fra FN er 237,5 millioner. Veksten har begynt å bremse.`] },
      { feil: "«Andelen går ned med 5,9 prosent i året, så etter 17 år er den null.»", rett: D`Da har du trukket fra 5,9 prosent av *startverdien* hver gang. Prosenten regnes av det som er igjen, og derfor blir den eksponentielle modellen aldri null: $0,941^{17}\approx 0,36$.` },
      { tenk: "Etter hvert blir det kanskje igjen en gruppe som ikke slutter. Hvordan ville det vist seg i forholdene i tabellen? Hvordan kunne du endret modellen?", svar: D`Forholdene ville nærmet seg 1. Du kunne lagt til en konstant: $f(t)=c+a\cdot b^t$, der $c$ er andelen som blir igjen. Tallet for 2020–2025 (0,78) kan være et tegn, men ett tall er for lite til å si det.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc(D`En modell er $f(t)=500\cdot 1,08^t$, der $t$ er antall år.`, "Hva er startverdien og veksten i prosent?", D`Sett opp (uten å regne ut) likningen for doblingstiden.`), svar: svar("500 og 8 prosent per år", D`$1,08^t=2$, altså $t=\frac{\ln 2}{\ln 1,08}$`) },
      { grad: 2, sp: MED + D`Verdien av en maskin synker med 15 prosent i året. Finn halveringstiden. Hvor mange prosent er igjen etter 10 år?`, svar: D`$\frac{\ln 0,5}{\ln 0,85}\approx 4,3$ år. $0,85^{10}\approx 0,197$, altså omtrent 20 prosent.` },
      { grad: 3, sp: MED + "Et land har 12 millioner innbyggere og vokser med 1,4 prosent i året. Nabolandet har 20 millioner og krymper med 0,5 prosent. Når har de like mange, hvis det fortsetter slik?", svar: D`$12\cdot 1,014^t=20\cdot 0,995^t$ gir $\left(\frac{1,014}{0,995}\right)^t=\frac{5}{3}$. $t=\frac{\ln\frac{5}{3}}{\ln 1,014-\ln 0,995}\approx 27$ år.` },
      { grad: 4, sp: UTEN + D`En størrelse vokser slik at $f'(t)=0,04f(t)$, og $f(0)=200$. Finn $f(t)$. Hvor lang er doblingstiden, uttrykt med $\ln 2$? Er den årlige veksten 4 prosent, litt mer eller litt mindre?`, svar: D`$f(t)=200e^{0,04t}$. Doblingstiden er $\frac{\ln 2}{0,04}=25\ln 2$. Vekstfaktoren er $e^{0,04}$, som er litt mer enn 1,04, så veksten er litt mer enn 4 prosent.` },
      { grad: 5, sp: D`En gammel huskeregel sier at doblingstiden er omtrent $\frac{70}{p}$ år når veksten er $p$ prosent. Forklar regelen med at $\ln(1+x)\approx x$ når $x$ er liten. Hvor god er den for 2, 7 og 20 prosent?`, svar: D`$\frac{\ln 2}{\ln(1+\frac{p}{100})}\approx\frac{0,693}{p/100}\approx\frac{70}{p}$. For 2 %: 35,0 mot 35. For 7 %: 10,2 mot 10. For 20 %: 3,8 mot 3,5. Regelen blir dårligere når $p$ er stor, for da er $\ln(1+x)$ tydelig mindre enn $x$.` }
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Vekst som bremser", ferd: ["m13-logistisk"], antall: [1, 1, 1, 1, 1], inn: [
      D`Hvorfor stoppet videoen? Fordi byen tok slutt. I starten kjente nesten ingen til den, og alle som delte, delte med noen nye. Etter to uker hadde de fleste av dem som kunne bry seg, sett den. Da nyttet det ikke å dele mer. Her er det samlede antallet visninger:`,
      { tab: [["Dag", "Visninger", "Modellen"], ["5", "440", "454"], ["10", "1380", "1402"], ["15", "3190", "3246"], ["20", "4980", "5060"], ["30", "6230", "6277"], ["40", "6360", "6391"]], t: D`Samlet antall visninger (oppdiktet) og modellen $N(t)=\frac{6400}{1+48e^{-0,26t}}$.` },
      { regel: D`**Logistisk vekst** følger en funksjon på formen

        $$N(t)=\frac{B}{1+ae^{-kt}}$$

        der $B$, $a$ og $k$ er positive.

        - $B$ er **bæreevnen**, den øvre grensen: $N(t)\to B$ når $t\to\infty$.
        - Startverdien er $N(0)=\frac{B}{1+a}$.
        - Er $a>1$, er veksten raskest ved $t=\frac{\ln a}{k}$. Da er $N=\frac{B}{2}$, og vekstfarten er $\frac{kB}{4}$.`, navn: "Den logistiske modellen" },
      { f: graf({ x: [0, 42], y: [0, 7600], steg: 10, stegY: 2000, h: 260, b: 420, xnavn: "dag", ynavn: "", f: [{ f: film, farge: "bla" }, { f: t => 131 * Math.exp(.26 * t), fra: 0, til: 15.5, farge: "rod", stiplet: true }, { f: () => 6400, farge: "graa", stiplet: true }], punkt: [[5, 440], [10, 1380], [15, 3190], [20, 4980], [30, 6230], [40, 6360]].map(([x, y]) => ({ x, y, farge: "bla" })) }, M => tx(M.X(18), M.Y(6400) - 11, "bæreevnen B = 6400", { s: 15.5, a: "start", f: "graa" }) + tx(M.X(16.5), M.Y(3200) + 5, "raskest vekst her", { s: 15.5, a: "start" })), t: "Den første uka er det nesten umulig å se forskjell på logistisk (blå) og eksponentiell (rød) vekst." },
      D`### Hvorfor akkurat halvveis?
      Den vanlige veien er å derivere to ganger. Det finnes en kortere. Skriv $u=ae^{-kt}$, så $N=\frac{B}{1+u}$ og $u'=-ku$. Kjerneregelen gir

      $$N'(t)=\frac{-B}{(1+u)^2}\cdot(-ku)$$

      $$N'(t)=k\cdot\frac{B}{1+u}\cdot\frac{u}{1+u}$$

      Den andre brøken er $N$, og den siste er $1-\frac{N}{B}$, for $1-\frac{1}{1+u}=\frac{u}{1+u}$. Altså:

      $$N'(t)=k\cdot N\cdot\left(1-\frac{N}{B}\right)$$

      Dette er verdt å lese som en setning. Vekstfarten er $k$ ganger antallet som alt er med, ganger *andelen som er igjen*. Når $N$ er liten, er parentesen nesten 1, og vi har eksponentiell vekst. Når $N$ nærmer seg $B$, blir parentesen null, og det stopper.

      Uttrykket $kN\left(1-\frac{N}{B}\right)$ er dessuten en andregradsfunksjon av $N$ med nullpunkter i 0 og $B$. Toppen ligger midt mellom, i $N=\frac{B}{2}$, og der er vekstfarten $k\cdot\frac{B}{2}\cdot\frac{1}{2}=\frac{kB}{4}$.`,
      { eks: D`Når vokste videoen raskest, og hvor mange nye visninger fikk den per dag da? Når hadde den fått 90 prosent av alle visningene?`, navn: "Toppen og slutten", los: [
        D`$t=\frac{\ln 48}{0,26}\approx 14,9$, altså rundt dag 15. Da var vekstfarten $\frac{0,26\cdot 6400}{4}=416$ visninger per dag.`,
        D`90 prosent av 6400 er 5760: $\frac{6400}{1+48e^{-0,26t}}=5760$ gir $1+48e^{-0,26t}=\frac{10}{9}$.`,
        D`Da er $e^{-0,26t}=\frac{1}{9\cdot 48}=\frac{1}{432}$, og $t=\frac{\ln 432}{0,26}\approx 23,3$. Etter 23–24 dager var det meste over.`] },
      D`### Å finne modellen selv
      Uten regresjon kan du komme langt med tre opplysninger. Les av bæreevnen der tallene flater ut. Bruk startverdien til å finne $a$. Bruk ett punkt til for å finne $k$, helst omtrent midt på, der grafen er bratt. I praksis er $B$ vanskeligst: Har ikke tallene begynt å flate ut ennå, kan svært ulike verdier av $B$ passe nesten like godt. Den som spår toppen før halvveis, gjetter. Det gjelder videoer, epidemier og salg av nye varer, og det er grunnen til at tidlige prognoser så ofte bommer med det dobbelte eller mer.`,
      { feil: D`«$a=48$, så videoen startet med 48 visninger.»`, rett: D`Startverdien er $\frac{B}{1+a}=\frac{6400}{49}\approx 131$. Tallet $a$ sier hvor mange ganger så mange som *mangler* i forhold til dem som er med: $\frac{6400-131}{131}\approx 48$.` },
      { tenk: "Veksten er raskest når halvparten er nådd. En butikksjef ser at antall nye kunder per uke har begynt å synke, og sier: «Nå er vi ferdige.» Hva ville du svart?", svar: "Er veksten logistisk, er de omtrent halvveis når tallet på nye kunder begynner å synke. Like mange står igjen som de har fått til nå. Det er *veksten* som er på vei ned, ikke antallet kunder." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En modell er $N(t)=\frac{600}{1+5e^{-0,2t}}$. Finn bæreevnen, startverdien og vekstfarten der den er størst.`, svar: D`$B=600$, $N(0)=\frac{600}{6}=100$, og størst vekstfart er $\frac{0,2\cdot 600}{4}=30$ per tidsenhet.` },
      { grad: 2, sp: UTEN + D`Finn $a$ når bæreevnen er 900 og startverdien er 30. Når vokser modellen raskest hvis $k=0,5$? Svar med logaritme.`, svar: D`$\frac{900}{1+a}=30$ gir $a=29$. $t=\frac{\ln 29}{0,5}=2\ln 29$` },
      { grad: 3, sp: MED + "Et rykte sprer seg på en skole med 1000 personer. Klokka 8 kjenner 10 av dem til det. Klokka 10 er det 50. Lag en logistisk modell, og finn når halvparten har hørt det.", svar: D`$a=\frac{1000}{10}-1=99$. $\frac{1000}{1+99e^{-2k}}=50$ gir $99e^{-2k}=19$ og $k=\frac{1}{2}\ln\frac{99}{19}\approx 0,825$. Halvparten: $t=\frac{\ln 99}{0,825}\approx 5,6$ timer, altså rundt halv to.` },
      { grad: 4, sp: UTEN + D`I en logistisk modell med $a=9$ og bæreevne 100 er $N(0)=10$. Vis at det tar like lang tid å gå fra 10 til 50 som fra 50 til 90.`, svar: D`$N=50$ når $9e^{-kt}=1$, altså $t_1=\frac{\ln 9}{k}$. $N=90$ når $9e^{-kt}=\frac{1}{9}$, altså $e^{-kt}=\frac{1}{81}$ og $t_2=\frac{\ln 81}{k}=\frac{2\ln 9}{k}=2t_1$. Kurven er symmetrisk om vendepunktet.` },
      { grad: 5, sp: D`Vis at $\frac{B}{N}-1=ae^{-kt}$ i den logistiske modellen. Forklar hvordan du kan bruke det til å finne $a$ og $k$ med lineær regresjon når $B$ er kjent. Prøv på tabellen over videoen med $B=6400$, dag 5 og dag 20.`, svar: D`$N=\frac{B}{1+ae^{-kt}}$ gir $1+ae^{-kt}=\frac{B}{N}$. Da er $\ln\left(\frac{B}{N}-1\right)=\ln a-kt$, som er lineær i $t$. Dag 5: $\ln\left(\frac{6400}{440}-1\right)\approx 2,607$. Dag 20: $\ln\left(\frac{6400}{4980}-1\right)\approx -1,255$. $k\approx\frac{2,607+1,255}{15}\approx 0,257$ og $\ln a\approx 3,89$, så $a\approx 49$.` }
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Åtte milliarder målinger", ferd: ["m13-datasett"], antall: [0, 0, 0, 0, 1], inn: [
      D`Nå tar vi et ekte datasett fra start til slutt. Tallene er verdens folketall i milliarder, hentet fra Verdensbanken, som bruker FNs beregninger.`,
      { tab: [["År", "Folketall", "Økning siste ti år"], ["1960", "3,02", "–"], ["1970", "3,68", "0,66"], ["1980", "4,44", "0,76"], ["1990", "5,30", "0,86"], ["2000", "6,16", "0,86"], ["2010", "7,00", "0,84"], ["2020", "7,85", "0,85"]], t: "Verdens folketall i milliarder. I 2025 var tallet 8,22. Kilde: Verdensbanken, SP.POP.TOTL, hentet i desember 2026." },
      D`**1. Hva er målt, og av hvem?** Ingen har telt alle. Mange land har folketellinger bare hvert tiende år, og noen sjeldnere. Tallene er beregninger, og de rettes bakover når det kommer nye opplysninger. For vårt formål er de gode nok.

      **2. Velg tidsaksen.** La $t$ være antall år etter 1960. Setter vi inn årstallet selv, blir $b^{1960}$ et tall ingen har glede av.

      **3. Se på endringene.** Fram til 1990 øker forskjellene. Etterpå er de nesten like. Forholdene synker hele veien: 1,218, 1,206, 1,194, 1,163, 1,136 og 1,122. Veksten i *prosent* har altså gått ned lenge, selv om veksten i *antall* har vært stor.`,
      { eks: "Tenk deg at året er 1975, og at du bare kjenner tallene fra 1960 til 1975. Da gir regresjon $f(t)=3,00\\cdot 1,0205^t$. Hvilken doblingstid gir den? Hva spår den for 2025, og hvor feil er det?", navn: "Spådommen fra 1975", los: [
        D`Doblingstiden er $\frac{\ln 2}{\ln 1,0205}\approx 34$ år.`,
        D`2025 er $t=65$: $3,00\cdot 1,0205^{65}\approx 11,2$ milliarder.`,
        D`Det ekte tallet er 8,22. Modellen bommer med 3 milliarder mennesker, enda den passet nesten perfekt med alle tallene den var laget av.`] },
      D`**4. Prøv en modell til.** Når forholdene synker mot 1, kan veksten være logistisk. Regresjon på alle årene fra 1960 til 2025 gir

      $$N(t)=\frac{12,1}{1+3,06e^{-0,0287t}}$$

      Den er aldri mer enn 0,05 milliarder unna tallene i disse 66 årene.`,
      { f: graf({ x: [0, 146], y: [0, 14.5], steg: 20, stegY: 2, h: 280, b: 430, xnavn: "år etter 1960", ynavn: "", f: [{ f: t => 3 * 1.0205 ** t, fra: 0, til: 75, farge: "rod", stiplet: true }, { f: verden, fra: 0, til: 65, farge: "bla" }, { f: verden, fra: 65, til: 143, farge: "bla", stiplet: true }], punkt: [[0, 3.02], [10, 3.68], [20, 4.44], [30, 5.3], [40, 6.16], [50, 7], [60, 7.85], [65, 8.22]].map(([x, y]) => ({ x, y, farge: "bla" })) }, M => tx(M.X(70), M.Y(13.4), "spådd i 1975", { s: 15.5, f: "rod", a: "end" }) + tx(M.X(122), M.Y(9.4), "logistisk", { s: 15.5, f: "bla" })), t: "Heltrukket der vi har tall, stiplet der vi bare har en formel." },
      D`**5. Spør hva modellen sier om framtiden, og om det er til å tro.** Den logistiske modellen gir 9,8 milliarder i 2050 og 11,5 i 2100, og nærmer seg så 12,1. FN bruker en annen metode. De regner på fødsler, dødsfall og alder i hvert land for seg. I 2024 kom de til at folketallet når en topp på omtrent 10,3 milliarder i 2080-årene, og så *synker*. En logistisk modell kan ikke synke. Den kan altså ha små avvik i 65 år og likevel ha gal form.

      Tallet 12,1 er heller ikke en måling av hvor mange jorda har plass til, selv om ordet *bæreevne* kan høres slik ut. Det er bare det tallet som får denne formelen til å passe best.`,
      { regel: D`1. Oppgi kilde, år og hva som er målt.
        2. Velg hva $t=0$ skal bety, for eksempel året 1960.
        3. Se på forskjeller og forhold før du velger type.
        4. Tilpass modellen, og se på avvikene.
        5. Si hvor modellen gjelder, og hva den *ikke* kan svare på.`, navn: "Fem steg med et datasett" },
      { feil: "«Regresjonen ga 12,1 milliarder, så forskerne vet at det er plass til 12,1 milliarder.»", rett: "Bæreevnen i en modell er en konstant i en formel. Tar du bort de siste ti årene fra datasettet, blir den en annen. Tall som flytter seg når du legger til noen målinger, bør oppgis med forsiktighet." },
      { tenk: "Veksten i antall var størst rundt 1990 (nesten 92 millioner på ett år) og nesten like stor i 2012. Hva sier det om hvor sikkert vendepunktet er? Modellen legger det til 1999.", svar: "Når økningen har vært nesten like stor i over tjue år, er kurven nesten rett der, og vendepunktet er dårlig bestemt. Et årstall som 1999 ser presist ut, men «et sted mellom 1985 og 2015» er ærligere." }
    ], oppg: [
      { grad: 1, sp: "En modell for elever på en skole bruker $t$ som antall år etter 2015. Hvilken $t$ hører til 2027, og hvilket år hører til $t=-4$?", svar: D`$t=12$ og 2011` },
      { grad: 2, sp: MED + D`Bruk den logistiske modellen til å regne ut folketallet i 2010 og 2025. Hvor mange prosent bommer den i 2025?`, svar: D`$N(50)\approx 7,00$ og $N(65)\approx 8,21$. Avviket er 0,01 av 8,22, altså omtrent 0,1 prosent.` },
      { grad: 3, sp: MED + "Bruk tallene for 1990 og 2020 i tabellen til å lage en lineær modell. Hva spår den for 2050? Sammenlign med den logistiske.", svar: D`$\frac{7,85-5,30}{30}=0,085$ milliarder per år. For 2050: $7,85+30\cdot 0,085=10,4$. Den logistiske gir 9,8. Den lineære tar ikke hensyn til at prosentveksten synker.` },
      { grad: 4, sp: D`En avis skriver: «Verdens befolkning vokser stadig raskere.» Bruk tabellen til å vurdere påstanden. Skriv en setning som er riktig.`, svar: "Fram til omtrent 1990 var økningen per tiår stadig større. Siden har den holdt seg på rundt 0,85 milliarder, og i prosent har den gått ned hele tiden. For eksempel: «Verdens befolkning øker fortsatt med omtrent 80 millioner i året, men prosenten har gått ned siden 1970-årene.»" },
      { grad: 5, sp: "Finn et datasett på ssb.no som du tror er logistisk eller eksponentielt, med minst ti år. Gå gjennom de fem stegene, og skriv en halv side. Ta med en grunn til at modellen kan svikte.", svar: "Vurder deg selv: Er tabellnummer og år oppgitt? Har du begrunnet valget av type med forskjeller eller forhold? Har du sett etter mønster i avvikene? Har du sagt hvor modellen gjelder, og pekt på noe bestemt som kan endre utviklingen?" }
    ] },
/* ---------------------------------------------------------------- 6E */
  { navn: "Tre spørsmål til samme graf", ferd: ["m13-analyse"], antall: [0, 1, 1, 1, 1], inn: [
      D`En ferdig modell kan svare på tre slags spørsmål. Hvor mye er det *nå*? Hvor fort *endrer* det seg? Hvor mye er det blitt *til sammen*? Det første svaret er funksjonsverdien, det andre den deriverte og det tredje integralet. Å velge riktig er ofte hele oppgaven.`,
      { tab: [["Modellen $f(t)$ gir", D`$f'(t)$ gir`, D`$\int_a^b f(t)\,dt$ gir`], ["personer til stede", "personer per time", "persontimer"], ["visninger per dag", "endring i visninger per dag, per dag", "visninger"], ["kroner per måned", "kroner per måned, per måned", "kroner"], ["andel i prosent", "prosentpoeng per år", "(sjelden noe nyttig)"]], t: "Enhetene avgjør hva svaret betyr." },
      { regel: D`Har $f$ enheten $E$ og $t$ enheten $T$, har $f'(t)$ enheten $E$ *per* $T$, og $\int_a^b f(t)\,dt$ har enheten $E$ *ganger* $T$.`, navn: "Enhetsregelen" },
      { eks: D`Antall personer i en svømmehall $t$ timer etter åpning er $f(t)=t^3-24t^2+144t$ for $0\leq t\leq 12$. Når er det flest der, og hvor mange er det? Når tømmes hallen raskest? Hvor mange er det i snitt?`, navn: "En dag i svømmehallen", los: [
        D`$f'(t)=3t^2-48t+144=3(t-4)(t-12)$. Den er positiv før 4 og negativ mellom 4 og 12. Flest er det etter **4 timer**: $f(4)=64-384+576=256$ personer.`,
        D`$f''(t)=6t-48=0$ gir $t=8$, og der går $f''$ fra negativ til positiv, så $f'$ er lavest. $f'(8)=3\cdot 4\cdot(-4)=-48$. Etter 8 timer synker antallet med 48 personer i timen, raskere enn ellers.`,
        D`Det samlede er $\int_0^{12}f(t)\,dt=\left[\frac{t^4}{4}-8t^3+72t^2\right]_0^{12}=5184-13\,824+10\,368=1728$ **persontimer**.`,
        D`Snittet er $\frac{1728}{12}=144$ personer. Er hver gjest der i to timer i snitt, har det vært omtrent $\frac{1728}{2}=864$ gjester innom.`] },
      { f: areal({ x: [0, 13.2], y: [0, 300], steg: 2, stegY: 100, h: 240, b: 410, xnavn: "t", ynavn: "personer", f: [{ f: t => t ** 3 - 24 * t * t + 144 * t, fra: 0, til: 12 }], punkt: [{ x: 4, y: 256, farge: "rod" }, { x: 8, y: 128, farge: "gronn" }], flate: { f: t => t ** 3 - 24 * t * t + 144 * t, g: () => 0, a: 0, b: 12, farge: "bla", o: .14 } }, M => tx(M.X(4) + 9, M.Y(256) - 6, "flest", { s: 15.5, f: "rod", a: "start" }) + tx(M.X(8) + 9, M.Y(128) - 6, "tømmes raskest", { s: 15.5, f: "gronn", a: "start" }) + tx(M.X(4), M.Y(70), "1728 persontimer", { s: 15.5, f: "bla" })), t: "Toppunktet, vendepunktet og arealet svarer på tre ulike spørsmål." },
      D`### Fra samlet til per dag, og tilbake
      Videoen i 6C er beskrevet med *samlet* antall visninger, $N(t)$. Vil du vite hvor mange som så den per dag, må du derivere. På dag 10 er $N(10)\approx 1402$ og $N'(10)=0,26\cdot 1402\cdot\left(1-\frac{1402}{6400}\right)\approx 285$ visninger per dag.

      Går du den andre veien, fra visninger per dag til samlet antall, må du integrere. Fundamentalteoremet knytter de to sammen: $\int_{10}^{20}N'(t)\,dt=N(20)-N(10)=5060-1402=3658$. Snittet i de ti dagene var 366 visninger per dag, mens den største farten var 416.`,
      { rad: [{ f: graf({ x: [0, 42], y: [0, 7200], steg: 10, stegY: 2000, h: 210, b: 320, xnavn: "dag", ynavn: "", f: [{ f: film, farge: "bla" }], punkt: [{ x: 14.9, y: 3200, farge: "rod" }] }), t: "Samlet antall visninger. Brattest i det røde punktet." }, { f: areal({ x: [0, 42], y: [0, 480], steg: 10, stegY: 100, h: 210, b: 320, xnavn: "dag", ynavn: "", f: [{ f: filmD, farge: "oransje" }], punkt: [{ x: 14.9, y: 416, farge: "rod" }], flate: { f: filmD, g: () => 0, a: 10, b: 20, farge: "oransje", o: .3 } }), t: "Visninger per dag. Det fargede arealet er 3658 visninger." }] },
      D`### Når du bare har målinger
      Uten formel kan du fortsatt svare på de tre spørsmålene. Bruk forskjeller mellom målinger i stedet for den deriverte, og trapeser i stedet for integralet. Fra tabellen i 6C: Mellom dag 15 og dag 20 kom det $4980-3190=1790$ visninger på fem dager, altså omtrent 358 per dag. Det er ikke farten på dag 15 eller dag 20, men snittet imellom.

      ### Å skrive tolkningen
      En tolkning har tre deler: *når*, *hva* og *hvor mye med enhet*. «$f'(8)=-48$» er en utregning. «Åtte timer etter åpning synker antallet i hallen med omtrent 48 personer i timen» er en tolkning. Legg merke til ordet «omtrent». Den deriverte er farten akkurat da, og en time senere er den en annen.`,
      { feil: "«Det var flest nye visninger på slutten, for da var tallet størst.»", rett: "Det *samlede* tallet er størst på slutten. De *nye* visningene per dag var flest rundt dag 15 og nesten null på slutten. Størst verdi og størst vekst er sjelden samme sted." },
      { tenk: "Andelen dagligrøykere er en funksjon av tiden. Hva betyr den deriverte? Hvorfor er integralet av andelen over 26 år vanskelig å tolke, mens gjennomsnittsverdien er grei?", svar: "Den deriverte er endringen i prosentpoeng per år. Integralet får enheten prosent ganger år, og det er ikke noe vi kjenner fra før. Deler vi på 26 år, får vi den gjennomsnittlige andelen i perioden, omtrent 16 prosent, og det kan alle forstå." }
    ], oppg: [
      { grad: 1, sp: abc(D`$f(t)$ er antall liter bensin en by bruker per dag, $t$ dager etter nyttår. Hva betyr`, D`$f(31)$`, D`$f'(31)=-200$`, D`$\int_0^{31}f(t)\,dt$`), svar: svar("forbruket per dag 31 dager etter nyttår", "forbruket er i ferd med å synke med omtrent 200 liter per dag for hver dag", "hvor mange liter byen bruker til sammen de første 31 dagene") },
      { grad: 2, sp: UTEN + D`Antall aktive brukere av en app (i tusen) er $f(t)=-t^2+8t+20$ for $0\leq t\leq 8$, der $t$ er antall måneder. Finn det største antallet og når det er. Finn gjennomsnittet.`, svar: D`$f'(t)=-2t+8=0$ gir $t=4$ og $f(4)=36$, altså 36 000. $\frac{1}{8}\left[-\frac{t^3}{3}+4t^2+20t\right]_0^8=-\frac{64}{3}+32+20=\frac{92}{3}\approx 30,7$ tusen.` },
      { grad: 3, sp: MED + D`Bruk $N(t)=\frac{6400}{1+48e^{-0,26t}}$. Finn $N'(5)$ og $N'(25)$, og forklar forskjellen med ord selv om tallene er nesten like.`, svar: D`$N(5)\approx 454$ og $N'(5)\approx 110$. $N(25)\approx 5969$ og $N'(25)\approx 104$. På dag 5 er det få som deler, men nesten alle er nye. På dag 25 er det mange som deler, men få som ikke har sett den.` },
      { grad: 4, sp: UTEN + D`En butikk regner med at salget per dag i en kampanje er $s(t)=90+60e^{-0,1t}$ varer, $t$ dager etter start. Finn hvor mange varer de selger på 30 dager (eksakt), og hvor mange av dem som skyldes kampanjen når vanlig salg er 90 per dag.`, svar: D`$\int_0^{30}s(t)\,dt=2700+600\left(1-e^{-3}\right)$. Kampanjen gir $600\left(1-e^{-3}\right)$ varer, omtrent 570. Den kan aldri gi mer enn 600.` },
      { grad: 5, sp: D`Vis at i en logistisk modell er den gjennomsnittlige vekstfarten mellom to tidspunkter alltid mindre enn eller lik $\frac{kB}{4}$. Når blir den nesten like stor?`, svar: D`$N'(t)=kN\left(1-\frac{N}{B}\right)\leq\frac{kB}{4}$ for alle $t$. Integrerer vi over et intervall og deler på bredden, kan ikke snittet bli større enn den største verdien. Det blir nesten likt når intervallet er smalt og ligger rundt vendepunktet.` }
    ] },
/* ---------------------------------------------------------------- 6F */
  { navn: "Test deg selv", km: "KM3127 KM3129", inn: [
      D`Her er et helt arbeid slik det kan se ut når noen har fått en tabell og beskjed om å lage en modell. Les det som en sensor. Hvor er det godt, og hva mangler?`,
      { tab: [["År", "Andel", "År", "Andel"], ["2000", "2 %", "2006", "63 %"], ["2001", "3 %", "2007", "71 %"], ["2002", "9 %", "2008", "72 %"], ["2003", "18 %", "2009", "82 %"], ["2004", "29 %", "2010", "84 %"], ["2005", "51 %", "2011", "83 %"]], t: "Andelen av befolkningen med bredbånd hjemme. Kilde: Statistisk sentralbyrå, tabell 05244, som stopper i 2011." },
      { eks: "Lag en modell for hvordan bredbånd spredte seg i Norge, og bruk den til å svare på når det gikk raskest.", navn: "Et helt arbeid", los: [
        "**Data.** SSB har spurt et utvalg av befolkningen hvert år. Tallene er hele prosent og har en usikkerhet på et par prosentpoeng. Det synes: Andelen går fra 71 til 72 og så til 82, og det er neppe slik det gikk til.",
        D`**Valg av type.** Forholdene går fra 3,0 (2001–2002) via 1,6 til 1,0. Verdiene flater ut mot slutten, og en andel kan ikke passere 100 prosent. Begge deler peker mot en logistisk modell.`,
        D`**Modell.** Med $t$ år etter 2000 gir regresjon $N(t)=\frac{82,7}{1+40,8e^{-0,803t}}$.`,
        D`**Kontroll.** Startverdien er $\frac{82,7}{41,8}\approx 2,0$, som stemmer. Det største avviket er i 2008: 72 målt mot 77,6. Avvikene bytter fortegn uten noe tydelig mønster.`,
        D`**Svar.** Veksten var raskest for $t=\frac{\ln 40,8}{0,803}\approx 4,6$, altså sommeren 2004. Da økte andelen med $\frac{0,803\cdot 82,7}{4}\approx 16,6$ prosentpoeng i året. SSBs egne tall har det største hoppet mellom 2004 og 2005, fra 29 til 51.`,
        "**Vurdering.** Modellen sier at andelen aldri passerer 83 prosent. Det er galt: I 2021 hadde 98 prosent av befolkningen internett hjemme, ifølge SSB. Modellen beskriver den første bølgen, da de som ville ha bredbånd, skaffet seg det. Etterpå kom fiber og strømmetjenester, og da var det en annen historie. Modellen kan brukes til å beskrive årene 2000–2011, men ikke til å spå."] },
      { f: graf({ x: [0, 12.4], y: [0, 102], steg: 2, stegY: 20, h: 240, b: 410, xnavn: "år etter 2000", ynavn: "%", f: [{ f: bredb, farge: "oransje" }], punkt: BB.map((y, i) => ({ x: i, y, farge: "bla" })) }), t: "Målingene og modellen. Punktet for 2008 ligger godt under kurven." },
      D`### Hva sensoren ser etter
      Arbeidet over får god uttelling, og det er verdt å se hvorfor. Kilden er navngitt. Valget av modell er *begrunnet* før det er brukt. Svaret kommer med både tidspunkt og enhet, og det er sjekket mot tabellen. Og viktigst: Vurderingen sier noe bestemt om *hva* som er galt, og hvorfor. «Modellen er ikke helt nøyaktig» ville ikke gitt noe.

      Kunne det vært bedre? Ja. Det kunne stått hvor mange som er spurt. Det kunne vært prøvd en modell til, slik at leseren så at den logistiske var et godt valg og ikke bare det eneste. Og sommeren 2004 burde kanskje vært «i løpet av 2004 eller 2005», for årlige målinger kan ikke peke ut en sommer.

      ### Før du leverer
      Regn ut modellens verdi for den første og den siste målingen. Stemmer de ikke omtrent, har du sannsynligvis satt inn årstallet i stedet for $t$, eller mistet et minustegn i eksponenten. Se så på det største avviket, og prøv å forklare det. Finner du ingen forklaring, skriver du det. Det er et ærligere svar enn å late som om avviket ikke er der.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`En andel følger $N(t)=\frac{80}{1+3e^{-0,5t}}$ prosent. Finn $N(0)$ og verdien $N(t)$ nærmer seg.`, svar: D`20 prosent og 80 prosent` },
      { grad: 2, sp: UTEN + "Fire målinger med like lang tid imellom er 40, 60, 90 og 135. Finn en modell. Hva var verdien ett steg *før* den første målingen?", svar: D`Forholdene er 1,5, så $f(t)=40\cdot 1,5^t$. $f(-1)=\frac{40}{1,5}=\frac{80}{3}\approx 26,7$.` },
      { grad: 2, sp: MED + D`Et beløp på 50 000 kr vokser med 3,2 prosent i året. Finn doblingstiden, og hvor fort beløpet vokser (i kroner per år) når $t=10$.`, svar: D`$\frac{\ln 2}{\ln 1,032}\approx 22,0$ år. $f'(t)=50\,000\ln 1,032\cdot 1,032^t$, og $f'(10)\approx 1575\cdot 1,370\approx 2158$ kr per år.` },
      { grad: 3, sp: UTEN + D`Vis at $N(t)=\frac{B}{1+ae^{-kt}}$ alltid er stigende når $B$, $a$ og $k$ er positive.`, svar: D`$N'(t)=\frac{Bkae^{-kt}}{(1+ae^{-kt})^2}$. Alle faktorene er positive, så $N'(t)>0$ for alle $t$.` },
      { grad: 3, sp: MED + D`Et selskap har 200 kunder, og markedet er på 5000. Etter 3 måneder har de 700 kunder. Lag en logistisk modell. Når får de flest nye kunder per måned, og hvor mange?`, svar: D`$a=\frac{5000}{200}-1=24$. $\frac{5000}{1+24e^{-3k}}=700$ gir $24e^{-3k}\approx 6,143$ og $k=\frac{1}{3}\ln\frac{24}{6,143}\approx 0,454$. Flest etter $\frac{\ln 24}{0,454}\approx 7,0$ måneder: $\frac{0,454\cdot 5000}{4}\approx 568$ per måned.` },
      { grad: 4, sp: D`En kommune har fått to prognoser for elevtallet. Den ene er lineær, den andre eksponentiell. For de siste åtte årene er kvadratsummen av avvikene 310 for den lineære og 295 for den eksponentielle. Bør kommunen velge den eksponentielle? Hva ville du spurt om?`, svar: "Forskjellen er for liten til å avgjøre noe. Spør om avvikene har mønster, hva som driver elevtallet (fødsler, flytting, boligbygging), og hvor langt fram prognosen skal brukes. De som begynner på skolen om fem år, er allerede født, så et bedre utgangspunkt enn begge modellene er å telle dem." },
      { grad: 4, sp: UTEN + D`En mengde følger $f(t)=200te^{-0,5t}$ gram etter $t$ timer. Når er mengden størst, og når avtar den raskest?`, svar: D`$f'(t)=200(1-0,5t)e^{-0,5t}=0$ gir $t=2$. $f''(t)=200(0,25t-1)e^{-0,5t}=0$ gir $t=4$, og der går $f''$ fra negativ til positiv, så den avtar raskest etter 4 timer.` },
      { grad: 5, sp: D`To forskere tilpasser hver sin logistiske modell til de samme tidlige målingene av en epidemi. Den ene får $B=8000$ og den andre $B=30\,000$, og begge har små avvik. Forklar hvordan det er mulig, og hva du ville rådet en kommune til å gjøre.`, svar: D`Så lenge $N$ er mye mindre enn $B$, er $N'\approx kN$, og modellene er nesten like. $B$ merkes først når kurven begynner å bremse. Rådet bør si begge tallene, si at de ikke kan skilles ennå, og vise hva som må planlegges for det verste av dem. Når veksten per dag slutter å øke, er de omtrent halvveis.` }
    ] }
  ],
  sam: [
    "Se på forskjeller og forhold før du velger modell: like forskjeller gir lineær, like forhold gir eksponentiell, og forhold som synker mot 1, peker mot logistisk.",
    D`Eksponentiell vekst: $f'(t)=k\cdot f(t)$. Doblingstiden er $\frac{\ln 2}{\ln b}$.`,
    D`Logistisk vekst: $N(t)=\frac{B}{1+ae^{-kt}}$. Raskest vekst når $N=\frac{B}{2}$, og da er farten $\frac{kB}{4}$.`,
    "Avvik med mønster betyr gal form. Små avvik betyr ikke at modellen kan spå.",
    D`$f(t)$ er hvor mye nå, $f'(t)$ er hvor fort, og $\int_a^b f(t)\,dt$ er hvor mye til sammen. Enhetene avslører hvilken du trenger.`],
  samf: graf({ x: [0, 42], y: [0, 7600], steg: 10, stegY: 2000, h: 230, b: 410, xnavn: "t", ynavn: "N", f: [{ f: film, farge: "bla" }, { f: () => 6400, farge: "graa", stiplet: true }], punkt: [{ x: 14.9, y: 3200, farge: "rod" }] }, M => tx(M.X(3), M.Y(6400) - 7, "B", { s: 17, a: "start", f: "graa" }) + tx(M.X(16.4), M.Y(3200) + 5, "halvveis, raskest vekst", { s: 15.5, a: "start", f: "rod" })) }
])];
}
