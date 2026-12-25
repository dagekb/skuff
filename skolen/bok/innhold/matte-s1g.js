/* Lærebok: Matematikk S1, kapittel 7 Det beste valget (økonomi). Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, KAFE, graf, under, n1, tx, inni, kode, cas, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const TEST = [[50, 396], [70, 236], [40, 483], [80, 163], [60, 322]];
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 7 */
{ navn: "Det beste valget", laer: [
    "Sette opp funksjoner for kostnad, inntekt og overskudd, og finne dekningspunkt og største overskudd",
    "Bruke grensekostnad og grenseinntekt til å vurdere om det lønner seg med én til",
    "Lage en etterspørselsfunksjon av salgstall, og finne prisen som gir størst inntekt eller overskudd",
    "Løse optimeringsproblemer med grenser og hele tall, og si hva modellene forenkler"],
  inn: [
    D`Første mandag i januar henger det et nytt skilt på veggen: *Denne uka koster en time 50 kr.* Uka etter står det 70. Så 40. Stamgjestene rister på hodet.

    «Vi driver ikke og roter», sier Kasim når noen spør. «Vi måler.»

    Fram til jul kostet timen 60 kr, fordi 60 virket passe. Kontoen har vært nede i 43 500 kr. Nå vil de vite hva timen *burde* koste, og det kan ingen si dem på forhånd. De må spørre gjestene, og den ærligste måten å spørre på er å sette opp en pris og se hvem som kommer.

    Dette kapitlet handler om valg der noe skal bli størst eller minst: overskudd, inntekt, kostnad. Verktøyet er det samme som i kapittel 6. Det nye er språket, og spørsmålet om hva en modell *ikke* ser.`
  ],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Én til?", ferd: ["m12-kostnad-inntekt"], antall: [1, 1, 1, 1, 0], inn: [
      D`Et lite selskap lager syltetøy. Kjøkkenet koster 3 000 kr i uka enten det lages ett glass eller tusen. Hvert glass koster 40 kr i bær, sukker og arbeid. Og jo mer de lager, desto dyrere blir det: overtid, leid hjelp, bær fra lenger unna. Når de lager $x$ glass i uka, er kostnaden omtrent

      $$K(x)=0,1x^2+40x+3000$$

      Glassene selges for 120 kr, så inntekten er $I(x)=120x$. Det som blir igjen, er overskuddet.`,
      { regel: D`- **Kostnaden** $K(x)$ ved å lage $x$ enheter er **faste kostnader**, $K(0)$, pluss **variable kostnader**.
        - **Inntekten** $I(x)$ er alt som kommer inn når $x$ enheter blir solgt.
        - **Overskuddet** er $O(x)=I(x)-K(x)$. Er det negativt, er det et underskudd.
        - Et **dekningspunkt** er en $x$ der $O(x)=0$, altså $I(x)=K(x)$.`, navn: "Tre funksjoner" },
      { eks: D`Finn dekningspunktene og det største overskuddet til syltetøyselskapet.`, navn: "Glass for glass", los: [
        D`$O(x)=120x-(0,1x^2+40x+3000)=-0,1x^2+80x-3000$. Parentesen er viktig: Hele kostnaden skal trekkes fra.`,
        D`Dekningspunkter: $-0,1x^2+80x-3000=0$ gir $x\approx 39,4$ og $x\approx 760,6$. De går med overskudd når de lager fra 40 til og med 760 glass.`,
        D`$O'(x)=-0,2x+80=0$ gir $x=400$, og $O''(x)=-0,2<0$, så det er et maksimum.`,
        D`$O(400)=-16\,000+32\,000-3\,000=13\,000$. 400 glass i uka gir 13 000 kr.`] },
      { f: graf({ x: [0, 850], y: [0, 105], steg: 100, stegY: 20, b: 400, h: 280, xnavn: "glass", ynavn: "tusen kr", f: [{ f: x => .12 * x, farge: "gronn", navn: "I", navnX: 700, ved: 1 }, { f: x => (.1 * x * x + 40 * x + 3000) / 1000, farge: "rod", navn: "K", navnX: 620, ved: -1 }], punkt: [{ x: 39.4, y: 4.73, farge: "graa" }, { x: 760.6, y: 91.27, farge: "graa" }], linje: [{ x1: 400, y1: 35, x2: 400, y2: 48, farge: "bla" }] }, M => tx(M.X(400) - 8, M.Y(52), "13 000 kr", { s: 15, f: "bla", a: "end" })), t: "Overskuddet er avstanden mellom grafene. Den er størst der grafene er parallelle." },
      D`Se på figuren en gang til. Der avstanden er størst, er stigningstallene like. Det er ikke noe særskilt ved syltetøy. $O'(x)=I'(x)-K'(x)$, og den er null når $I'(x)=K'(x)$.

      ### Å tenke på marginen
      $K'(x)$ kalles **grensekostnaden**. Den er omtrent hva det koster å lage *én enhet til*. $I'(x)$ er **grenseinntekten**, omtrent hva én solgt enhet til gir. Den som driver noe, trenger sjelden å se hele grafen. Som regel holder det å spørre: Gir den neste mer enn den koster? Er svaret ja, lag én til. Er svaret nei, har du alt laget for mange.

      Ved 300 glass er $K'(300)=60+40=100$ kr. Glass nummer 301 koster omtrent 100 og selges for 120. Fortsett. Ved 500 er $K'(500)=140$. Hvert av de siste glassene er laget med tap, selv om selskapet samlet går godt.`,
      { feil: "«Vi tjener 13 000 kr på 400 glass, altså 32,50 kr per glass. Lager vi 100 til, tjener vi 3 250 kr mer.»", rett: D`Snittet sier hva glassene *har* gitt. Den neste avgjørelsen handler om de neste glassene. $O(500)=12\,000$, så 100 glass til gir 1 000 kr *mindre*. Bland aldri snitt og grense.` },
      D`De faste kostnadene er borte i den deriverte. Det betyr at husleia ikke har noe å si for *hvor mye* du bør lage, bare for om det blir penger igjen til slutt. Det samme gjelder penger som alt er brukt. Folk har vanskelig for å tro på dette. De ser ferdig en dårlig film fordi billetten var dyr.

      ### Kostnad per enhet
      **Enhetskostnaden** er $\frac{K(x)}{x}$. For syltetøyet er den $0,1x+40+\frac{3000}{x}$. Lager de få, blir kjøkkenleia dyr per glass. Lager de mange, blir overtiden dyr. Den er lavest når $0,1-\frac{3000}{x^2}=0$, altså $x=\sqrt{30\,000}\approx 173$, og da er den omtrent 74,64 kr. Legg merke til at 173 glass gir *billigst syltetøy*, mens 400 gir *mest penger*. Det er to forskjellige spørsmål.`,
      { eks: "Siste brikke har faste kostnader på 20 000 kr i uka. En spilletime gir 60 kr, og i tillegg blir det 10 kr igjen av det gjesten kjøper i kiosken, når slitasjen er trukket fra. Hvor mange spilletimer må de ha i uka?", navn: "Dekningspunktet til kafeen", los: [
        D`$O(x)=70x-20\,000$`,
        D`$O(x)=0$ gir $x=\frac{20\,000}{70}\approx 285,7$. De trenger 286 spilletimer.`,
        "I kapittel 2 regnet de med rundt 290. Høsten 2025 nådde de det først i uke 10, med 288 spilletimer og et overskudd på 160 kr. Alle ukene før det tok penger fra kontoen."] },
      { tenk: "Hvorfor gir grafen til O bare mening for x fra 0 og oppover, og hva forenkler modellen når x er et helt tall?", svar: "Man kan ikke lage et negativt antall glass. Modellen lar x være alle tall, også 399,5, fordi det gjør det mulig å derivere. Så lenge antallet er stort, er feilen ubetydelig." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En elevbedrift lager nøkkelringer. $K(x)=15x+2400$ kr, og hver selges for 35 kr. Finn dekningspunktet og overskuddet når de selger 200.`, svar: D`$O(x)=20x-2400$. Dekningspunkt: 120 nøkkelringer. $O(200)=1600$ kr.` },
      { grad: 2, sp: MED + D`$K(x)=0,2x^2+10x+500$. Finn grensekostnaden når $x=50$, og sammenlign med det enhet nummer 51 egentlig koster.`, svar: D`$K'(50)=30$ kr. $K(51)-K(50)=30,20$ kr.` },
      { grad: 3, sp: UTEN + D`En bedrift har $K(x)=0,05x^2+20x+1200$ og selger alt for 60 kr per enhet. Finn det største overskuddet.`, svar: D`$O(x)=-0,05x^2+40x-1200$. $O'(x)=0$ gir $x=400$, og $O''(x)<0$. $O(400)=6\,800$ kr.` },
      { grad: 3, sp: UTEN + D`$K(x)=0,04x^2+12x+900$. Hvilket antall gir lavest enhetskostnad? Vis at grensekostnaden og enhetskostnaden er like store der.`, svar: D`$\frac{K(x)}{x}=0,04x+12+\frac{900}{x}$ er lavest når $x^2=22\,500$, altså $x=150$. Enhetskostnad: $6+12+6=24$ kr. $K'(150)=12+12=24$ kr.` },
      { grad: 4, sp: "En butikk vurderer å holde åpent på søndager før jul. Det gir 9 000 kr i salg, varene koster 4 500 kr, og lønna er 3 200 kr. Eieren sier: «Husleia er 2 000 kr per dag, så vi taper 700 kr.» Er du enig?", svar: D`Nei. Husleia betales uansett. Det som *endrer* seg, er $9000-4500-3200=1300$ kr i pluss. Søndagen lønner seg, i hvert fall hvis kundene ikke bare flytter handelen fra lørdag. (Om det er lov og ønskelig, er et annet spørsmål.)` },
      { grad: 5, sp: UTEN + D`En vare selges for 15 kr, og $K(x)=x^3-6x^2+15x+10$ ($x$ i tusen, kr i tusen). Vis at $I'(x)=K'(x)$ to steder. Hva slags punkt er hvert av dem? Hva må i tillegg være oppfylt for at $I'=K'$ skal gi størst overskudd?`, svar: D`$3x^2-12x+15=15$ gir $x=0$ og $x=4$. $O(x)=-x^3+6x^2-10$ og $O''(x)=-6x+12$. $O''(0)=12>0$: minst overskudd ($-10$). $O''(4)=-12<0$: størst (22). I tillegg må $O''(x)<0$, altså $I''(x)<K''(x)$: Grensekostnaden må være på vei opp forbi grenseinntekten.` }
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Fem uker, fem priser", ferd: ["m12-ettersporsel"], antall: [1, 1, 1, 1, 0], inn: [
      D`Hvor mange kjøper, hvis prisen er $p$? Den funksjonen heter **etterspørselen**, og den er det viktigste en selger kan vite. Den er også det vanskeligste å få tak i, for ingen kunde går rundt med en lapp i panna. Fra 5. januar 2026 prøvde Ylva og Kasim fem priser, en uke hver:`,
      { tab: [["Uke", "1", "2", "3", "4", "5"], ["Pris per time (kr)", "50", "70", "40", "80", "60"], ["Spilletimer", "396", "236", "483", "163", "322"]], t: "Testukene, 5. januar til 8. februar 2026" },
      D`Prisene hopper opp og ned. Det er med vilje. Hadde de startet på 40 og økt hver uke, ville de ikke visst om folk ble borte på grunn av prisen eller fordi januar gikk mot februar. Når rekkefølgen er blandet, blir alt annet som endrer seg med tida, fordelt på høye og lave priser.

      ### Fra punkter til funksjon
      Tegnet som punkter ligger tallene nesten på en rett linje. **Regresjon** finner den linja som passer best, og GeoGebra gjør det med kommandoen RegLin. (Hva «best» betyr, ser vi på i kapittel 8.) Svaret er

      $$x(p)=800-8p$$`,
      { f: graf({ x: [0, 130], y: [0, 880], steg: 20, stegY: 100, h: 280, xnavn: "pris (kr)", ynavn: "spilletimer", f: [{ f: p => 800 - 8 * p, fra: 40, til: 80, farge: "bla", navn: "x(p)", navnX: 66, ved: 1 }, { f: p => 800 - 8 * p, fra: 0, til: 40, farge: "bla", stiplet: true }, { f: p => 800 - 8 * p, fra: 80, til: 100, farge: "bla", stiplet: true }], punkt: TEST.map(([x, y]) => ({ x, y, farge: "oransje" })) }), t: "De fem ukene og modellen. Den hele delen av linja er det de har målt. Den stiplede delen er gjetning." },
      { regel: D`En **etterspørselsfunksjon** $x(p)$ sier hvor mange enheter som blir solgt når prisen er $p$. En lineær modell har formen $x(p)=a-bp$, der

        - $b$ er hvor mange kunder du mister for hver krone prisen øker
        - $a$ er hvor mange som ville kommet gratis, *hvis* modellen gjaldt helt ned til null
        - $\frac{a}{b}$ er prisen der ingen kjøper lenger`, navn: "Etterspørsel" },
      { eks: D`Hvor godt passer modellen? Regn ut avviket for hver uke, og tolk tallene $800$, $8$ og $100$.`, navn: "Kontroll av modellen", los: [
        { t: "Avviket er det de målte, minus det modellen sier:", f: tabell([["Pris", "40", "50", "60", "70", "80"], ["Målt", "483", "396", "322", "236", "163"], ["Modell", "480", "400", "320", "240", "160"], ["Avvik", "3", "−4", "2", "−4", "3"]]) },
        D`Avvikene er små (høyst 4 av rundt 300) og har ikke noe tydelig mønster. Modellen passer svært godt i dette området.`,
        D`8: Hver krone opp koster dem åtte spilletimer i uka. 100: Ved 100 kr kommer ingen, ifølge modellen. 800: Så mange ville kommet om det var gratis. De to siste tallene er langt utenfor det de har prøvd, og ingen bør satse penger på dem.`] },
      { feil: "Modellen har bare fem punkter og passer nesten perfekt, så nå vet vi hvordan gjestene er.", rett: "Du vet hvordan de var i fem uker i januar og februar. Sommeren, en ny konkurrent eller en kjent strømmeserie kan endre alt. En modell som passer godt til gamle tall, er et godt utgangspunkt, ikke en garanti." },
      D`### Andre former
      Er etterspørselen alltid lineær? Nei. For mange varer passer det bedre at hver *prosent* eller hver krone tar bort en fast *andel* av kundene. Da er modellen eksponentiell, som $x(p)=600e^{-0,02p}$. Der blir det alltid noen igjen, uansett pris. En rett linje er likevel et godt førstevalg når prisene du har prøvd, ligger i et ikke altfor stort område, for alle glatte grafer ligner en rett linje når du ser på en liten bit.

      Etterspørselen avhenger også av *andre* priser. Blir kaffen dyrere, selges det mer te. Blir skriverne billigere, selges det mer blekk. I S1 holder vi alt annet fast og ser på én pris om gangen. Økonomene har et latinsk uttrykk for denne forutsetningen, *ceteris paribus*, «alt annet likt». Det er den viktigste forutsetningen i hele kapitlet, og den holder aldri helt.`,
      { visste: "Butikker på nett kan vise ulike priser til ulike kunder på samme tid og se hva som selger. Da slipper de å vente en uke per pris, og de slipper å lure på om det var været. Metoden kalles gjerne A/B-testing. Om kundene synes det er greit, er en annen sak." },
      { tenk: "Hvorfor er det lurt å prøve prisen 60 kr på nytt i testukene, når de allerede har mange uker med den prisen fra høsten?", svar: "For å få sammenlignbare tall. Høsten var kafeen ny og ukjent, og desember er spesiell. Da de prøvde 60 kr i februar, kom det 322, og i november kom det rundt 300. Skulle de brukt høsttallene, hadde de blandet to ting: prisen og hvor kjent kafeen var." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En parkeringskjeller har etterspørselen $x(p)=500-4p$ biler per dag. Hvor mange parkerer når prisen er 50 kr? Hva betyr 4? Ved hvilken pris er kjelleren tom?`, svar: D`300 biler. Fire biler færre for hver krone prisen øker. Tom ved 125 kr.` },
      { grad: 2, sp: UTEN + D`En kiosk selger 140 is om dagen når prisen er 30 kr, og 100 når prisen er 50 kr. Finn en lineær modell for etterspørselen.`, svar: D`Stigning $\frac{100-140}{50-30}=-2$. $x(p)=-2p+200$` },
      { grad: 3, sp: MED + D`Et museum prøvde fem priser: 20 kr (188 besøkende), 30 kr (161), 40 kr (142), 50 kr (119) og 60 kr (98). Finn en lineær modell med regresjon, og bruk den til å anslå besøket når prisen er 45 kr og når den er 100 kr. Hvilket anslag stoler du på?`, svar: D`$x(p)\approx -2,22p+230,4$. $x(45)=130,5$, altså rundt 130, og $x(100)\approx 8$. Det første, for 45 ligger mellom prisene som er prøvd. 100 er langt utenfor.` },
      { grad: 4, sp: "En butikk økte prisen på varme luer fra 200 til 250 kr 1. november og solgte flere enn i oktober. «Høyere pris gir større salg», konkluderer sjefen. Forklar hva som er galt, og lag en plan for en bedre test.", svar: "To ting endret seg: prisen og årstida. Det ble kaldere, og derfor steg salget. Det kan godt være at det ville steget mer uten prisøkningen. En bedre test: Veksle mellom prisene i korte perioder i tilfeldig rekkefølge i samme sesong, eller la to like butikker ha hver sin pris samtidig. Noter også andre ting som kan påvirke salget." },
      { grad: 5, sp: UTEN + D`**Priselastisiteten** er den relative endringen i etterspørsel delt på den relative endringen i pris: $E(p)=\frac{x'(p)\cdot p}{x(p)}$. Finn $E(40)$, $E(50)$ og $E(60)$ for $x(p)=800-8p$. Vis deretter at inntekten $p\cdot x(p)$ har den deriverte 0 akkurat når $E(p)=-1$.`, svar: D`$E(40)=-\frac{320}{480}=-\frac{2}{3}$, $E(50)=-1$, $E(60)=-\frac{480}{320}=-\frac{3}{2}$. $(p\cdot x(p))'=x(p)+p\cdot x'(p)=0$ gir $\frac{p\cdot x'(p)}{x(p)}=-1$. Tolkning: Er $E=-1$, gir 1 prosent høyere pris 1 prosent færre kunder, og inntekten står stille.` }
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Hva skal en time koste?", ferd: ["m12-pris"], km: "KM3139", antall: [1, 1, 1, 0, 0], inn: [
      D`Nå har de det de trenger. Inntekten fra spilletimene er pris ganger antall:

      $$I(p)=p\cdot x(p)=p(800-8p)=800p-8p^2$$

      $I'(p)=800-16p$ er null når $p=50$. Femti kroner gir størst inntekt, $I(50)=20\,000$ kr i uka. Kasim går for å finne en tusj. «Vent», sier Ylva. «Vi skal ikke ha størst *inntekt*. Vi skal ha mest *igjen*.»`,
      { eks: "Hver spilletime gir 10 kr i tillegg til prisen (kiosken minus slitasje), og de faste kostnadene er 20 000 kr i uka. Hvilken pris gir størst overskudd?", navn: "Svaret", los: [
        D`En spilletime gir $p+10$ kr. Overskuddet er $O(p)=(p+10)(800-8p)-20\,000$.`,
        D`Gang ut: $800p-8p^2+8000-80p-20\,000=-8p^2+720p-12\,000$`,
        D`$O'(p)=-16p+720=0$ gir $p=45$. $O''(p)=-16<0$, så det er et maksimum.`,
        D`$O(45)=-16\,200+32\,400-12\,000=4\,200$ kr i uka, med $x(45)=440$ spilletimer. Til sammenligning gir 60 kr bare $O(60)=2\,400$ kr.`] },
      { f: graf({ x: [0, 130], y: [-13, 22], steg: 20, stegY: 5, h: 300, xnavn: "pris (kr)", ynavn: "tusen kr", f: [{ f: p => (800 * p - 8 * p * p) / 1000, fra: 0, til: 100, farge: "gronn", navn: "I", navnX: 76, ved: 1 }, { f: p => (-8 * p * p + 720 * p - 12000) / 1000, fra: 0, til: 90, farge: "bla", navn: "O", navnX: 80, ved: -1 }], punkt: [{ x: 50, y: 20, farge: "gronn" }, { x: 45, y: 4.2, farge: "bla" }] }, M => tx(M.X(45), M.Y(4.2) - 12, "(45; 4,2)", { s: 15, f: "bla" }) + tx(M.X(55), M.Y(20.6), "(50; 20)", { s: 15, f: "gronn", a: "start" })), t: "Inntekt og overskudd som funksjon av prisen. Toppene ligger ikke på samme sted." },
      D`Hvorfor er den beste prisen *lavere* enn 50? Fordi hver gjest er verdt mer enn prisen. Gjesten kjøper også en brus. Da lønner det seg å lokke inn noen flere. Hadde hver spilletime i stedet *kostet* dem 10 kr, ville det vært omvendt, og den beste prisen ville vært 55 kr. Det er et mønster her:`,
      { regel: D`Er etterspørselen $x(p)=a-bp$, og koster hver enhet $c$ kr å levere, er overskuddet størst når

        $$p=\frac{1}{2}\left(\frac{a}{b}+c\right)$$

        altså midt mellom kostnaden per enhet og den høyeste prisen noen vil betale.`, navn: "Halvveis-regelen" },
      D`Bevis: $O(p)=(p-c)(a-bp)-F$, der $F$ er de faste kostnadene. Produktregelen gir $O'(p)=(a-bp)-b(p-c)=a+bc-2bp$. Uttrykket er null når $p=\frac{a+bc}{2b}=\frac{1}{2}\left(\frac{a}{b}+c\right)$, og $O''(p)=-2b<0$.

      Se hva som *ikke* er med: $F$. Husleia har ingenting å si for hvilken pris som er best. Går husleia opp med 1 000 kr, er 45 kr fortsatt den beste prisen. De får bare 1 000 kr mindre igjen. For kafeen er $\frac{a}{b}=100$ og $c=-10$, så $p=\frac{100-10}{2}=45$.`,
      { feil: "Kostnadene har økt, så vi må sette opp prisen like mye.", rett: D`Øker den *faste* kostnaden, er den beste prisen uendret. Øker kostnaden *per enhet* med 10 kr, skal prisen opp med bare 5 kr når etterspørselen er lineær. Resten må du ta av overskuddet, for ellers mister du for mange kunder.` },
      D`### Hvor følsomt er svaret?
      Nær toppen er grafen flat. $O(44)$ og $O(46)$ er begge 4 192 kr, bare 8 kr under det beste. Det er godt nytt for alle som må velge med usikre tall: Treffer du *omtrent*, går det bra. Det er først når du er langt unna, at det koster: $O(80)=-5\,600$ kr. Hadde de visst dette på forhånd, kunne de spart seg uka med 80 kr. Men det er nettopp slike uker som forteller hvor kanten er.

      Fra 9. februar 2026 koster en spilletime på Siste brikke 45 kr. De skriver det med vannfast tusj denne gangen.`,
      { tenk: "Ylva påpeker at overskuddet nå er 4 200 kr i uka. Hvor mange uker bruker de på å tjene inn det de tapte i høst?", svar: "Det kommer an på hva du regner med. Kontoen er 47 500 kr etter testukene, altså 52 500 kr under det de startet med. Med 4 200 kr i uka tar det tolv og en halv uke. Det forutsetter at etterspørselen er like god hele våren, og det vet de ikke." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$x(p)=300-2p$. Finn prisen som gir størst inntekt, og den største inntekten.`, svar: D`$I(p)=300p-2p^2$. $I'(p)=300-4p=0$ gir $p=75$. $I(75)=11\,250$ kr.` },
      { grad: 2, sp: UTEN + D`Samme etterspørsel, $x(p)=300-2p$, men hver vare koster 30 kr å lage. Finn prisen som gir størst overskudd (uten faste kostnader).`, svar: D`$O(p)=(p-30)(300-2p)$. $O'(p)=360-4p=0$ gir $p=90$. $O(90)=60\cdot 120=7\,200$ kr.` },
      { grad: 3, sp: MED + D`Kiosken på Siste brikke går bedre, og hver spilletime gir nå 20 kr i tillegg til prisen. Finn den nye beste prisen. Hvor mye taper de på å la den stå på 45 kr?`, svar: D`$c=-20$ gir $p=\frac{100-20}{2}=40$. $O(40)=60\cdot 480-20\,000=8\,800$ kr. $O(45)=65\cdot 440-20\,000=8\,600$ kr. De taper 200 kr i uka.` },
      { grad: 3, sp: UTEN + D`En app har etterspørselen $x(p)=600e^{-0,02p}$ (tusen nedlastinger). Det koster ingenting å levere én til. Hvilken pris gir størst inntekt?`, svar: D`$I(p)=600pe^{-0,02p}$. $I'(p)=600(1-0,02p)e^{-0,02p}=0$ gir $p=50$ kr. Fortegnet skifter fra $+$ til $-$.` },
      { grad: 4, sp: MED + D`Et teater har to grupper: ungdom med $x_1(p)=240-4p$ og voksne med $x_2(p)=300-2p$. Finn den største inntekten når hver gruppe har sin egen pris, og når alle betaler det samme. Tips: Ingen ungdommer kommer når $p>60$.`, svar: D`Egne priser: 30 kr og 75 kr gir $3\,600+11\,250=14\,850$ kr. Felles pris opp til 60 kr: $x(p)=540-6p$ gir $p=45$ og $12\,150$ kr. Over 60 kr kommer bare voksne, og det beste er $11\,250$ kr. Felles pris gir altså 12 150 kr. Ungdomsrabatten gir både mer penger og flere ungdommer.` },
      { grad: 5, sp: UTEN + D`En vare har etterspørselen $x(p)=300-2p$ og koster 30 kr å lage. Staten legger en avgift på $t$ kr per enhet, som selgeren betaler. Vis at selgeren setter opp prisen med bare $\frac{t}{2}$. Hvilken avgift gir staten mest penger?`, svar: D`$c=30+t$ gir $p=\frac{1}{2}(150+30+t)=90+\frac{t}{2}$. Kunden og selgeren deler avgiften. Solgt mengde: $300-2p=120-t$. Staten får $T(t)=t(120-t)$, som er størst når $t=60$: $3\,600$ kr. Da er salget halvert fra 120 til 60.` }
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Når noe står i veien", ferd: ["m12-okonomi-optimering"], antall: [0, 1, 1, 1, 0], inn: [
      D`Syltetøyselskapet fra 7A tjente mest på 400 glass i uka. Så får de vite at de bare får tak i bær til 250. Hva nå? Toppunktet er utenfor rekkevidde, og derivere og sette lik null hjelper ikke. Men den deriverte har fortsatt noe å si: $O'(x)=80-0,2x$ er positiv for alle $x$ opp til 400. Hvert glass til gir mer enn det koster, hele veien fram til 250. De bør altså lage så mange de kan.`,
      { regel: D`Skal $f$ gjøres størst mulig når $a\leq x\leq b$, finnes svaret blant

        - stasjonære punkter i intervallet, der $f'(x)=0$
        - endepunktene $a$ og $b$

        Er $f'(x)>0$ i hele intervallet, er $b$ best. Er $f'(x)<0$ i hele intervallet, er $a$ best.`, navn: "Optimering med grenser" },
      { eks: D`Syltetøyselskapet kan lage høyst 250 glass, og $O(x)=-0,1x^2+80x-3000$. Hva er det beste overskuddet? Hva er det verdt for dem å få bær til ett glass til?`, navn: "Bær til 250", los: [
        D`$O'(x)>0$ på hele $[0, 250]$, så $x=250$ er best. $O(250)=-6\,250+20\,000-3\,000=10\,750$ kr.`,
        D`$O'(250)=80-50=30$. Ett glass til er verdt omtrent 30 kr. De kan altså betale litt under 30 kr *ekstra* for bærene til det glasset, og fortsatt tjene på det.`,
        D`Et slikt tall kalles gjerne *skyggeprisen* på grensen. Den forteller hva det er verdt å flytte den litt. Hadde grensen vært 400, ville skyggeprisen vært 0.`] },
      D`### Hele tall
      Personer, biler og bord kommer i hele tall. Når toppunktet havner på et desimaltall, må du sammenligne *begge* naboene. Har grafen bare ett toppunkt, er det beste hele tallet alltid en av dem.`,
      { eks: "En guide tar 500 kr per person for en gruppe på ti. For hver person ut over ti får *alle* 15 kr i rabatt. Guiden kan ha med høyst 25. Hvilken gruppestørrelse gir guiden mest?", navn: "Grupperabatt", los: [
        D`La $x$ være antall personer ut over ti, $0\leq x\leq 15$. Inntekten er $I(x)=(10+x)(500-15x)=5000+350x-15x^2$.`,
        D`$I'(x)=350-30x=0$ gir $x=11,67$.`,
        D`Sammenlign naboene: $I(11)=21\cdot 335=7\,035$ og $I(12)=22\cdot 320=7\,040$.`,
        D`Best er 22 personer, som gir 7 040 kr. Med 25 personer får guiden bare $25\cdot 275=6\,875$ kr, og mer arbeid. En fornuftig guide lar rabatten stoppe ved 22.`] },
      { f: graf({ x: [0, 17], y: [4800, 7400], steg: 2, stegY: 400, h: 250, xnavn: "ekstra personer", ynavn: "kr", f: [{ f: x => 5000 + 350 * x - 15 * x * x, fra: 0, til: 15, farge: "bla", stiplet: true }], punkt: Array.from({ length: 16 }, (_, x) => ({ x, y: 5000 + 350 * x - 15 * x * x, farge: x === 12 ? "gronn" : "bla" })) }), t: "Inntekten for 10 til 25 personer. Andreaksen starter på 4 800 kr, så forskjellene ser større ut enn de er." },
      D`### Lavest mulig kostnad
      Grenser finnes også når noe skal bli *minst*. Her er en som mange opplever hver dag.`,
      { eks: D`En varebil i fart $v$ km/t bruker drivstoff for omtrent $0,1v$ kr per km når $v$ er mellom 40 og 110. Sjåføren koster 360 kr i timen. Hvilken fart gir lavest kostnad per kilometer? Hva om fartsgrensen er 50?`, navn: "Tid eller drivstoff", los: [
        D`Én kilometer tar $\frac{1}{v}$ timer, så sjåføren koster $\frac{360}{v}$ kr per km. $K(v)=\frac{360}{v}+0,1v$.`,
        D`$K'(v)=-\frac{360}{v^2}+0,1=0$ gir $v^2=3\,600$ og $v=60$. $K''(v)=\frac{720}{v^3}>0$, så det er et minimum: $K(60)=6+6=12$ kr per km.`,
        D`Er fartsgrensen 50, er bare $40\leq v\leq 50$ lov. Der er $K'(v)<0$, så kostnaden synker helt fram til grensen. 50 km/t er best: $K(50)=7,20+5=12,20$ kr per km.`,
        D`Å bryte fartsgrensen ville spart firmaet for 20 øre kilometeren. Alt det modellen *ikke* har med, som bøter, ulykker og andre folk, taler imot. Det er en påminnelse om at en funksjon bare minimerer det du har lagt inn i den.`] },
      { feil: D`$O'(x)=0$ gir $x=400$, men det er ikke mulig. Altså har oppgaven ingen løsning.`, rett: D`Oppgaven spør etter det beste *mulige*. Finnes det ikke noe stasjonært punkt i intervallet, ligger svaret i et endepunkt. Fortegnet til den deriverte forteller hvilket.` },
      { tenk: "Siste brikke har 40 stoler. Kan det være en grense som betyr noe når prisen er 45 kr og det kommer 440 spilletimer i uka?", svar: D`440 er godt under det kafeen har plass til på en uke: Med 40 stoler og 50 åpningstimer er det plass til 2 000. Men gjestene kommer ikke jevnt. På en fredagskveld kan grensen være nådd, selv om den ikke er det i snitt. Da kunne det lønt seg med en annen pris akkurat da.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$O(x)=-0,5x^2+60x-400$, men maskinen klarer høyst 50 enheter. Hva er det største overskuddet?`, svar: D`$O'(x)=60-x>0$ for $x\leq 50$, så $x=50$ er best. $O(50)=1\,350$ kr.` },
      { grad: 2, sp: UTEN + D`En kjole syes i hele antall, og $O(x)=-2x^2+27x-40$ (hundre kr). Hvor mange kjoler gir størst overskudd?`, svar: D`$O'(x)=0$ gir $x=6,75$. $O(6)=50$ og $O(7)=51$. Sju kjoler, 5 100 kr.` },
      { grad: 3, sp: MED + D`En konsertsal har 400 plasser. Etterspørselen er $x(p)=1000-3p$. Hvilken pris gir størst inntekt når salen ikke kan ta flere enn 400?`, svar: D`Uten grense: $I'(p)=1000-6p=0$ gir $p\approx 167$ og 500 personer. Det er for mange. $x(p)\leq 400$ gir $p\geq 200$, og der er $I'(p)<0$. Best er $p=200$ kr, 80 000 kr.` },
      { grad: 3, sp: MED + D`En lastebil koster 640 kr i timen for sjåfør og $0,4v$ kr per km i drivstoff. Hvilken fart gir lavest kostnad per km? Hva er best på en vei med fartsgrense 30?`, svar: D`$K(v)=\frac{640}{v}+0,4v$. $K'(v)=0$ gir $v=40$: 32 kr per km. Under 40 synker $K$, så ved grense 30 er 30 best: omtrent 33,30 kr per km.` },
      { grad: 4, sp: MED + D`Et kommunalt bad koster 50 000 kr i døgnet å drive og har $x(p)=1200-4p$ besøkende. Finn prisen som gir størst inntekt. Finn så den *laveste* prisen som gjør at badet går rundt. Hvor mange besøkende er det i de to tilfellene? Hvilken ville du valgt?`, svar: D`$I(p)=1200p-4p^2$ er størst for $p=150$: 600 besøkende og 90 000 kr. Går rundt: $1200p-4p^2=50\,000$ gir $p=50$ (og $p=250$). Med 50 kr kommer 1 000. En kommune som vil at flest mulig skal lære å svømme, bør velge 50. Hva som er «best», må bestemmes før man deriverer.` },
      { grad: 5, sp: UTEN + D`La $f$ være et andregradspolynom med toppunkt i $x=m$. Vis at $f(m+d)=f(m-d)$, og forklar hvorfor det beste hele tallet da alltid er det hele tallet som ligger nærmest $m$. Gjelder det samme for alle funksjoner med ett toppunkt?`, svar: D`$f(x)=-a(x-m)^2+k$ med $a>0$, så $f(m\pm d)=k-ad^2$. Verdien avhenger bare av avstanden til $m$ og er større jo kortere den er. For andre funksjoner gjelder det ikke, for grafen kan være brattere på den ene siden. Da må begge naboene sjekkes.` }
    ] },
/* ---------------------------------------------------------------- 7E */
  { navn: "Test deg selv", km: "KM3139", inn: [
      D`Økonomioppgaver i S1 ser ofte lange ut, men de er nesten alltid bygget av de samme delene. Lær deg å oversette ordene, så er resten regning du kan. Begynn alltid med å skrive opp hva variabelen er. Noen ganger er det antallet $x$, og andre ganger er det prisen $p$. Begge deler er riktig, men du må holde deg til én av dem gjennom hele oppgaven, og svaret må gis for den størrelsen det ble spurt om.`,
      { tab: [["Det står …", "Du skal finne …"], ["Når går bedriften i balanse?", D`$O(x)=0$`], ["Hvor mye koster omtrent den neste?", D`$K'(x)$`], ["Når er enhetskostnaden lavest?", D`$\left(\frac{K(x)}{x}\right)'=0$`], ["Hvilken pris gir størst inntekt?", D`$(p\cdot x(p))'=0$`], ["Hvilken pris gir størst overskudd?", D`$O'(p)=0$, med kostnaden trukket fra`], ["… men det kan lages høyst 250", "Sjekk endepunktet."]], t: "Fra ord til likning" },
      { eks: D`En bedrift kan selge $x$ lamper i uka når prisen er $p=300-0,5x$ kr. $K(x)=0,25x^2+60x+4\,000$. Finn antallet og prisen som gir størst overskudd.`, navn: "Når prisen er gitt ved antallet", los: [
        D`Her er *antallet* variabelen, og prisen avhenger av det. $I(x)=x\cdot(300-0,5x)=300x-0,5x^2$.`,
        D`$O(x)=300x-0,5x^2-(0,25x^2+60x+4000)=-0,75x^2+240x-4000$`,
        D`$O'(x)=-1,5x+240=0$ gir $x=160$. $O''(x)=-1,5<0$, altså maksimum.`,
        D`Prisen må da være $p=300-80=220$ kr. $O(160)=-19\,200+38\,400-4\,000=15\,200$ kr.`,
        D`Kontroll med grensetankegangen: $I'(160)=300-160=140$ og $K'(160)=80+60=140$. De er like.`] },
      { f: graf({ x: [0, 320], y: [0, 48], steg: 40, stegY: 8, h: 270, xnavn: "lamper", ynavn: "tusen kr", f: [{ f: x => (300 * x - .5 * x * x) / 1000, farge: "gronn", navn: "I", navnX: 250, ved: 1 }, { f: x => (.25 * x * x + 60 * x + 4000) / 1000, farge: "rod", navn: "K", navnX: 250, ved: -1 }], punkt: [{ x: 160, y: 35.2, farge: "gronn" }, { x: 160, y: 20, farge: "rod" }], linje: [{ x1: 160, y1: 20, x2: 160, y2: 35.2, farge: "bla", stiplet: true }] }), t: "Inntekten krummer nå, for prisen må ned når det skal selges flere. Overskuddet er fortsatt størst der tangentene er parallelle." },
      D`Legg merke til forskjellen fra syltetøyet i 7A. Der var prisen fast, for et lite selskap merker ikke at det selger noen glass til. Lampeselskapet er så stort i sitt marked at det må ned i pris for å selge flere. Derfor er inntekten en parabel og ikke en rett linje. Hvilken av de to modellene du skal bruke, ser du av om prisen i oppgaven er et tall eller et uttrykk.

      ### Hva modellene forenkler
      Alle funksjonene i dette kapitlet er forenklinger, og en god besvarelse sier det med ett par setninger. De vanligste er disse:

      - **Alt som lages, blir solgt.** I virkeligheten blir det svinn og rester.
      - **Etterspørselen er kjent og fast.** Den er et anslag, og den endrer seg med årstid, mote og konkurrenter.
      - **Bare penger teller.** Trivsel, miljø og rettferdighet står ikke i $O(x)$ med mindre du setter dem inn.
      - **Alle kunder er like.** Modellen teller hvor mange som kommer, ikke hvem.

      Det siste punktet dukket opp på Siste brikke samme uke som den nye prisen ble hengt opp. «Har du sett tirsdagsgjengen i det siste?» spurte Kasim. Ylva bladde i kassaboka. Rundt ti ungdommer hadde kommet hver tirsdag siden høsten og spilt fra skolen sluttet til middag. Den siste tirsdagen de sto der, var uka før prisen ble satt til 70 kr. I tabellen for testukene var de blitt til en del av tallet 236. Funksjonen $x(p)=800-8p$ visste nøyaktig hvor mange som forsvant for hver krone. Den visste ikke hva de het.

      Matematikken hadde ikke gjort noe galt. Den hadde svart på det den ble spurt om.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$K(x)=20x+1500$ og $I(x)=50x$. Finn dekningspunktet.`, svar: D`$30x=1500$ gir $x=50$.` },
      { grad: 2, sp: UTEN + D`$K(x)=0,01x^3-0,6x^2+20x+500$. Finn grensekostnaden når $x=20$ og når $x=30$. For hvilken $x$ er grensekostnaden lavest?`, svar: D`$K'(x)=0,03x^2-1,2x+20$. $K'(20)=8$ og $K'(30)=11$. $K''(x)=0,06x-1,2=0$ gir $x=20$. Lavest ved 20 enheter.` },
      { grad: 3, sp: MED + D`En frisør har 12 kunder om dagen når prisen er 500 kr. Hver prisøkning på 50 kr koster én kunde. Hver kunde koster frisøren 100 kr i utstyr. Hvilken pris gir størst overskudd?`, svar: D`Med $x$ økninger: $O(x)=(400+50x)(12-x)=4800+200x-50x^2$. $O'(x)=200-100x=0$ gir $x=2$. Prisen bør være 600 kr. Ti kunder gir $5\,000$ kr.` },
      { grad: 3, sp: UTEN + D`En bedrift har $O(x)=-0,2x^2+36x-1000$. Finn det største overskuddet når det må lages minst 100 enheter for å holde på arbeiderne.`, svar: D`Toppunktet er $x=90$, som er for lite. For $x\geq 100$ er $O'(x)=36-0,4x<0$, så $x=100$ er best. $O(100)=600$ kr. (I toppunktet: 620 kr.)` },
      { grad: 4, sp: UTEN + D`Etterspørselen er $x(p)=120-2p$, og det koster $c$ kr å lage hver enhet. Ved prisen 40 kr er overskuddet størst mulig. Hva er $c$?`, svar: D`Halvveis-regelen: $40=\frac{1}{2}(60+c)$ gir $c=20$.` },
      { grad: 5, sp: "To iskiosker selger samme is på samme strand. Drøft hva som skjer med priser og overskudd når de konkurrerer, og når de avtaler prisen seg imellom. Hvorfor tror du det siste er forbudt i Norge? Bruk begreper fra kapitlet.", svar: "Når de konkurrerer, vil den som setter prisen litt ned, ta kundene til den andre. Hver kiosk møter en etterspørsel som faller kraftig når bare den selv setter opp prisen. Prisene presses ned mot grensekostnaden, og overskuddet krymper. Avtaler de prisen, oppfører de seg som én bedrift og kan velge den prisen som gir størst samlet overskudd. Den er høyere, og færre får is. Prissamarbeid mellom konkurrenter er forbudt fordi kundene taper mer enn selgerne vinner." }
    ] }
  ],
  sam: [
    D`$O(x)=I(x)-K(x)$. Dekningspunkt: $O(x)=0$. Størst overskudd: $O'(x)=0$, altså $I'(x)=K'(x)$, med $O''(x)<0$.`,
    D`Grensekostnaden $K'(x)$ er omtrent hva én til koster. Faste kostnader påvirker ikke hvor mye som er best.`,
    D`Enhetskostnaden $\frac{K(x)}{x}$ er lavest når den er lik grensekostnaden.`,
    D`Etterspørselen $x(p)$ finnes med regresjon. Inntekten er $p\cdot x(p)$. Med kostnad $c$ per enhet og $x(p)=a-bp$ er beste pris $\frac{1}{2}\left(\frac{a}{b}+c\right)$.`,
    "Er toppunktet umulig, ligger svaret i et endepunkt. Er det ikke et helt tall, sjekk begge naboene.",
    "En modell gjør størst eller minst bare det du har lagt inn i den. Si alltid hva som mangler."
  ],
  samf: graf({ x: [0, 105], y: [-13, 23], steg: 10, stegY: 5, b: 460, h: 300, tallvis: false, xnavn: "pris", ynavn: "kr", f: [{ f: p => (800 * p - 8 * p * p) / 1000, fra: 0, til: 100, farge: "gronn" }, { f: p => (-8 * p * p + 720 * p - 12000) / 1000, fra: 0, til: 90, farge: "bla" }], punkt: [{ x: 50, y: 20, farge: "gronn" }, { x: 45, y: 4.2, farge: "bla" }, { x: 22.09, y: 0, farge: "graa" }, { x: 67.91, y: 0, farge: "graa" }] }, M => tx(M.X(53), M.Y(21.2), "størst inntekt: I' = 0", { s: 15.5, f: "gronn", a: "start" }) + tx(M.X(45), M.Y(4.2) - 13, "størst overskudd: O' = 0", { s: 15.5, f: "bla" }) + tx(M.X(45), M.Y(-3.2), "dekningspunkter: O = 0", { s: 14.5 }) + F.linje(M.X(30), M.Y(-2.2), M.X(23), M.Y(-.9), { b: 1.4, pil: true, f: "graa" }) + F.linje(M.X(60), M.Y(-2.2), M.X(66.5), M.Y(-.8), { b: 1.4, pil: true, f: "graa" }))
}
])];
}
