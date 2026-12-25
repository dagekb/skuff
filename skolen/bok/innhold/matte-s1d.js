/* Lærebok: Matematikk S1, kapittel 4 Den deriverte. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, KAFE, konto, sekanter, under, graf, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const KO = t => 32 * t - 8 * t * t;
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 4 */
{ navn: "Den deriverte", laer: [
    "Regne ut og tolke gjennomsnittlig vekstfart, og finne momentan vekstfart som en grenseverdi",
    "Finne den deriverte fra definisjonen, og forklare hvert steg",
    "Avgjøre om en funksjon er deriverbar i et punkt, og knytte svaret til knekker i virkelige regler",
    "Bruke riktig språk om vekst: forskjellen på hvor mye, hvor fort, og om farten øker"],
  inn: [
    D`Åpningskvelden 1. september var alt gratis, og køen til disken gikk ut på fortauet. Kasim telte den hver halvtime, for gøy, og skrev tallene på en serviett.`,
    { tab: [["Klokka", "17", "18", "19", "20"], ["På hel time", "0", "24", "32", "24"], ["En halvtime senere", "14", "30", "30", ""]], t: "Køen på åpningskvelden" },
    D`Klokka 18 var køen på 24. Klokka 20 var den også på 24. For den som bare får vite tallet, er de to øyeblikkene like. For den som sto bak disken, var de helt forskjellige: Klokka 18 kom det flere og flere, og Kasim ringte etter hjelp. Klokka 20 begynte det å gå mot slutten.

    *Hvor mye* er ett spørsmål. *Hvor fort, og hvilken vei* er et annet. Hele dette kapitlet handler om det andre, og om hvordan man kan snakke presist om fart i et øyeblikk der ingenting rekker å skje.`
  ],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Hvor fort akkurat nå?", ferd: ["m12-vekstfart"], km: "KM3141", antall: [1, 0, 1, 1, 0], inn: [
      D`Kontoen til kafeen sank fra 100 000 kr ved åpningen til 63 400 kr etter fire uker. I snitt sank den med $\frac{100\,000-63\,400}{4}=9\,150$ kr i uka. De neste fem ukene sank den videre til 53 770 kr, i snitt $1\,926$ kr i uka. Den falt altså hele tida, men mye saktere mot slutten.`,
      { regel: D`Den **gjennomsnittlige vekstfarten** til $f$ fra $x=a$ til $x=b$ er

        $$\frac{f(b)-f(a)}{b-a}$$

        Det er stigningstallet til **sekanten**, linja gjennom de to punktene på grafen. Enheten er enheten på $y$-aksen per enhet på $x$-aksen.`, navn: "Gjennomsnittlig vekstfart" },
      { f: konto({ til: 9, h: 270, f: [{ f: t => 100 - 9.15 * t, fra: 0, til: 4, farge: "rod" }, { f: t => 63.4 - 1.926 * (t - 4), fra: 4, til: 9, farge: "gronn" }] }, M => tx(M.X(2.2), M.Y(86), "−9,15 per uke", { s: 15, f: "rod", a: "start" }) + tx(M.X(6), M.Y(66), "−1,93 per uke", { s: 15, f: "gronn", a: "start" })), t: "Kontoen etter hver av de ni første ukene, med to sekanter. Begge har negativt stigningstall, men den grønne er mye mindre bratt." },
      D`Fortegnet forteller retningen, og tallverdien forteller hvor fort. Regn alltid i rekkefølgen «sluttverdi minus startverdi», så kommer fortegnet av seg selv.

      ### Ordene lurer oss
      Avisene skriver ofte om vekst, og det er lett å lese feil. Konsumprisindeksen, som måler hvor dyrt det er å leve, steg med omtrent 5,5 prosent i 2023 og med omtrent 3 prosent i 2024 (SSB). «Prisveksten falt» er da en riktig overskrift. Men *prisene* falt ikke. De steg bare saktere. Det samme gjelder folketall, gjeld og utslipp.`,
      { tab: [["Det som blir sagt", "Størrelsen", "Vekstfarten"], ["Prisene øker.", "vokser", "positiv"], ["Prisveksten avtar.", "vokser fortsatt", "positiv, men blir mindre"], ["Prisene faller.", "synker", "negativ"], ["Fallet bremser.", "synker fortsatt", "negativ, men nærmer seg 0"]], t: "Fire setninger som ofte blir blandet sammen" },
      { feil: "«Arbeidsledigheten øker saktere enn før», så da er det færre arbeidsledige nå.", rett: D`Det er *flere* arbeidsledige nå enn før. Farten er lavere, men den er fortsatt positiv. Spør deg alltid: Handler setningen om tallet, eller om hvor fort tallet endrer seg?` },
      D`### Fra tidsrom til øyeblikk
      Køen på åpningskvelden passer med modellen $k(t)=32t-8t^2$, der $t$ er timer etter klokka 17. Hvor fort vokste den klokka 18, altså når $t=1$? Et øyeblikk har ingen lengde, så vi måler over korte tidsrom som *starter* der, og gjør dem kortere og kortere.`,
      { tab: [["Fram til", "Timer", "Endring i køen", "Per time"], ["19.00", "1", "$32-24=8$", "8"], ["18.30", "0,5", "$30-24=6$", "12"], ["18.06", "0,1", "$25,52-24=1,52$", "15,2"], ["18.00.36", "0,01", "$24,1592-24=0,1592$", "15,92"]], t: "Snittet fra klokka 18.00 nærmer seg 16 når tidsrommet krymper." },
      { regel: D`Den **momentane vekstfarten** til $f$ i $x=a$ er det tallet den gjennomsnittlige vekstfarten nærmer seg når intervallet krymper mot $a$. Det er stigningstallet til **tangenten** i punktet, og vi skriver det $f'(a)$, som leses «f derivert av a».`, navn: "Momentan vekstfart" },
      { f: sekanter({ x: [0, 4.4], y: [0, 40], steg: 1, stegY: 8, h: 290, xnavn: "timer", ynavn: "i kø", f: KO, a: 1, hh: [1, .5], stig: 16, kurve: { navn: "k", navnX: 3.4, ved: 1, til: 4 } }), t: "To sekanter og tangenten (rød) i punktet (1, 24). Jo nærmere det andre punktet kommer, jo mer ligner sekanten på tangenten." },
      { eks: D`Modellen gir $k'(1)=16$, $k'(2)=0$ og $k'(3)=-16$. Forklar hva hvert av tallene betyr.`, navn: "Tolke en derivert", los: [
        D`$k'(1)=16$: Klokka 18 vokste køen med en fart på 16 personer per time. Farten endrer seg, så det betyr *ikke* at det var 16 flere klokka 19. Det var bare 8 flere, for veksten bremset.`,
        D`$k'(2)=0$: Klokka 19 sto køen stille et øyeblikk. Like mange kom som gikk. Tangenten er vannrett, og det er her køen er lengst.`,
        D`$k'(3)=-16$: Klokka 20 krympet køen med 16 personer per time.`,
        D`Svaret på gåten i innledningen er altså at $k(1)=k(3)$, mens $k'(1)$ og $k'(3)$ har motsatt fortegn.`] },
      { tenk: D`Kan en størrelse være stor og ha vekstfart 0? Kan den være 0 og ha stor vekstfart?`, svar: D`Ja, begge deler. Køen var på sitt største da farten var 0. Klokka 17 var køen 0, og da vokste den raskest av alle: $k'(0)=32$.` }
    ], oppg: [
      { grad: 1, sp: MED + "Folketallet i Norge var 4 858 199 i 2010, 5 367 580 i 2020 og 5 594 340 i 2025 (SSB, 1. januar). Finn den gjennomsnittlige vekstfarten i de to periodene, med enhet. Når vokste folketallet fortest?", svar: D`2010–2020: $\frac{509\,381}{10}\approx 50\,900$ personer per år. 2020–2025: $\frac{226\,760}{5}\approx 45\,400$ personer per år. Fortest i den første perioden.` },
      { grad: 2, sp: MED + "Det ble født 61 807 barn i Norge i 2009, 51 480 i 2022 og 55 401 i 2025 (SSB). Finn den gjennomsnittlige vekstfarten i de to periodene, og beskriv utviklingen med én setning.", svar: D`2009–2022: $\frac{51\,480-61\,807}{13}\approx -794$ barn per år. 2022–2025: $\frac{55\,401-51\,480}{3}=1\,307$ barn per år. Det ble født langt færre barn i 2022 enn i 2009, men så steg tallet igjen.` },
      { grad: 2, sp: abc(D`Et nettsted har $B(t)$ brukere $t$ dager etter lansering, og $B(10)=4\,000$ og $B'(10)=-150$. Avgjør om påstanden er riktig.`, "Etter ti dager mister nettstedet brukere.", "Etter elleve dager er det nøyaktig 3 850 brukere.", "Det var flest brukere den første dagen."), svar: svar("Riktig. Vekstfarten er negativ.", "Ikke sikkert. Farten gjelder bare i øyeblikket, så 3 850 er et anslag.", "Ikke sikkert. Vi vet bare at antallet synker etter ti dager.") },
      { grad: 3, sp: MED + D`En ny låt er strømmet $n(t)=50t^2$ ganger etter $t$ timer. Finn den gjennomsnittlige vekstfarten fra 4 til 5 timer, fra 4 til 4,1 og fra 4 til 4,01. Hva ser $n'(4)$ ut til å være?`, svar: D`450, 405 og 400,5 strømminger per time. $n'(4)=400$ per time.` },
      { grad: 4, sp: D`La $E(p)$ være antall billetter en kino selger når prisen er $p$ kr. Hva er enheten til $E'(p)$? Hva betyr $E'(130)=-4$? Hvorfor venter vi at $E'(p)$ er negativ?`, svar: D`Billetter per krone. Når prisen er 130 kr, taper kinoen omtrent 4 billetter for hver krone prisen settes opp. Høyere pris gir vanligvis færre kjøpere.` },
      { grad: 5, sp: D`En statsråd sier: «Køene i helsevesenet vokser, men de vokser saktere enn før vi overtok.» En politiker fra opposisjonen svarer: «Køene har aldri vært lengre.» Kan begge ha rett? Tegn en graf som passer, og forklar med $f$ og $f'$.`, svar: D`Ja. Grafen stiger hele tida, men blir slakere: $f'(t)>0$, og $f'(t)$ avtar. Statsråden snakker om $f'$, opposisjonen om $f$. Siden $f'$ er positiv, er $f$ alltid størst akkurat nå. En god journalist ville spurt når $f'$ blir negativ.` }
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Definisjonen", ferd: ["m12-definisjon-derivert"], antall: [0, 1, 1, 1, 0], inn: [
      D`Tabellen over køen tydet på at $k'(1)=16$. Men «tyder på» holder ikke. Vi kan gjøre alle radene i tabellen på én gang ved å la lengden på tidsrommet være en bokstav, $h$. Køen fra $t=1$ til $t=1+h$ endrer seg med

      $$k(1+h)-k(1)=32(1+h)-8(1+h)^2-24$$

      Vi ganger ut: $32+32h-8-16h-8h^2-24=16h-8h^2$. Den gjennomsnittlige vekstfarten er da $\frac{16h-8h^2}{h}=16-8h$. Sett inn $h=1$, $0,5$ og $0,1$, så får du tallene i tabellen. Og når $h\to 0$, går uttrykket mot nøyaktig 16.

      Dette er en grenseverdi av samme slag som i kapittel 2: $\frac{0}{0}$ ved innsetting, og så en felles faktor $h$ som kan forkortes.`,
      { regel: D`Den **deriverte** av $f$ i $x$ er

        $$f'(x)=\lim_{h\to 0}\,\frac{f(x+h)-f(x)}{h}$$

        når grenseverdien finnes. Da er $f$ **deriverbar** i $x$.`, navn: "Definisjonen av den deriverte" },
      D`Les den som en setning: *endringen i $f$ delt på endringen i $x$, når endringen i $x$ krymper mot null*. Du vil også se skrivemåtene $\frac{\Delta y}{\Delta x}$ for snittet og $\frac{dy}{dx}$ for den deriverte. Den siste er fra Leibniz på 1600-tallet, og økonomer bruker den fortsatt mye.

      Når du lar $x$ være en bokstav, får du alle punktene med én utregning. Svaret blir en ny funksjon, *den deriverte funksjonen*.`,
      { eks: D`Finn $k'(t)$ fra definisjonen når $k(t)=32t-8t^2$. Når er $k'(t)=0$?`, navn: "Hele køen på en gang", los: [
        D`$k(t+h)=32(t+h)-8(t+h)^2=32t+32h-8t^2-16th-8h^2$`,
        D`Trekk fra $k(t)$. Alt uten $h$ skal forsvinne: $k(t+h)-k(t)=32h-16th-8h^2$.`,
        D`Del på $h$: $\frac{h(32-16t-8h)}{h}=32-16t-8h$`,
        D`$k'(t)=\lim_{h\to 0}(32-16t-8h)=32-16t$. Den er 0 når $t=2$, altså klokka 19.`] },
      D`I steg 2 ligger en innebygd kontroll: Blir det stående et ledd *uten* $h$, har du regnet feil.

      Legg merke til hva vi har vunnet. Med tabellen måtte vi begynne på nytt for hvert klokkeslett. Nå holder det å sette inn: Klokka 17.30 er $k'(0,5)=24$, og klokka 20.30 er $k'(3,5)=-24$. Vi har byttet ut mange små målinger med én utregning, og den er ikke et anslag. Den er nøyaktig, så lenge modellen er det. Det siste forbeholdet er viktig. Den deriverte arver alle feilene til funksjonen den kommer fra. Er modellen for køen dårlig, er farten vi regner ut, like dårlig.`,
      { eks: D`Et firma tar 1 000 kr for å gjøre klart et motiv som skal trykkes på T-skjorter. Fordelt på $x$ skjorter er det $f(x)=\frac{1000}{x}$ kr per skjorte. Finn $f'(x)$ fra definisjonen, og tolk $f'(50)$.`, navn: "En brøk", los: [
        D`$f(x+h)-f(x)=\frac{1000}{x+h}-\frac{1000}{x}=\frac{1000x-1000(x+h)}{x(x+h)}=\frac{-1000h}{x(x+h)}$`,
        D`Å dele på $h$ er å stryke $h$ i telleren: $\frac{-1000}{x(x+h)}$.`,
        D`$f'(x)=\lim_{h\to 0}\,\frac{-1000}{x(x+h)}=-\frac{1000}{x^2}$`,
        D`$f'(50)=-0,4$. Når du bestiller 50, synker denne kostnaden per skjorte med omtrent 40 øre for hver skjorte til. Kontroll: $f(51)-f(50)\approx -0,39$.`] },
      { feil: D`$(x+h)^2=x^2+h^2$`, rett: D`$(x+h)^2=x^2+2xh+h^2$. Uten leddet $2xh$ får du at den deriverte av $x^2$ er 0, altså at $x^2$ ikke endrer seg. Setter du $h=0$ *før* du har forkortet, får du $\frac{0}{0}$, og hele poenget er borte.` },
      { eks: D`La $f(x)=ax+b$ være en rett linje. Finn $f'(x)$. Hva sier svaret om faste kostnader?`, navn: "Den kjedeligste funksjonen", los: [
        D`$\frac{a(x+h)+b-(ax+b)}{h}=\frac{ah}{h}=a$, uansett hva $x$ og $h$ er. $f'(x)=a$.`,
        D`Konstanten $b$ forsvant. En bedrift med kostnaden $K(x)=30x+20\,000$ har $K'(x)=30$. Husleia på 20 000 påvirker hvor *mye* det koster, men ikke hvor mye *mer* det koster å lage én til. Det kommer vi til å få bruk for i kapittel 7.`] },
      D`### Kontroll med program
      Et program kan ikke ta grenseverdien, men det kan komme nær. Dette bruker definisjonen direkte, med mindre og mindre $h$:`,
      { f: kode(["def k(t):", "    return 32*t - 8*t**2", "", "for h in [1, 0.1, 0.01, 0.001]:", "    print(h, round((k(1 + h) - k(1))/h, 4))"], { ut: ["1 8.0", "0.1 15.2", "0.01 15.92", "0.001 15.992"] }), t: "Definisjonen brukt fire ganger. Tallene nærmer seg 16." },
      { tenk: D`Hvorfor kan vi ikke bare sette $h=0$ i programmet?`, svar: D`Da deler programmet på null og stopper med en feilmelding. Å forkorte bort $h$ er noe et menneske (eller et CAS) gjør med *uttrykket*. Programmet over regner bare med tall.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc(D`La $f(x)=x^2+4x$.`, D`Finn $f(1)$ og $f(1+h)$.`, D`Finn $\frac{f(1+h)-f(1)}{h}$, og la $h\to 0$.`), svar: svar(D`$5$ og $(1+h)^2+4(1+h)=5+6h+h^2$`, D`$6+h\to 6$, så $f'(1)=6$.`) },
      { grad: 2, sp: UTEN + D`Finn $f'(x)$ fra definisjonen når $f(x)=3x^2-5x$. Hva er $f'(2)$?`, svar: D`$f(x+h)-f(x)=6xh+3h^2-5h$. Delt på $h$: $6x+3h-5\to 6x-5$. $f'(2)=7$.` },
      { grad: 3, sp: UTEN + D`Finn $f'(x)$ fra definisjonen når $f(x)=x^3$.`, svar: D`$(x+h)^3=x^3+3x^2h+3xh^2+h^3$. Differansen delt på $h$ er $3x^2+3xh+h^2\to 3x^2$.` },
      { grad: 3, sp: UTEN + D`En elev finner den deriverte av $f(x)=x^2+7$ og skriver: «$\frac{(x+h)^2+7-x^2+7}{h}=\frac{2xh+h^2+14}{h}$. Når $h\to 0$, blir dette uendelig stort.» Finn feilen, og rett den.`, svar: D`Parentesen mangler: $f(x+h)-f(x)=(x+h)^2+7-(x^2+7)$. Da faller 7 bort, og svaret blir $2x+h\to 2x$. Kontrollen er at alle ledd uten $h$ skal forsvinne.` },
      { grad: 4, sp: UTEN + D`Finn $f'(x)$ fra definisjonen når $f(x)=\sqrt{x+1}$ og $x>-1$. Tips: Bruk den konjugerte.`, svar: D`Sett $s=\sqrt{x+h+1}$ og $r=\sqrt{x+1}$. Da er $s^2-r^2=h$, så $\frac{s-r}{h}=\frac{h}{h(s+r)}=\frac{1}{s+r}$. Når $h\to 0$, går $s\to r$, og $f'(x)=\frac{1}{2\sqrt{x+1}}$.` },
      { grad: 5, sp: UTEN + D`Uttrykket $\frac{f(a+h)-f(a-h)}{2h}$ kalles den *symmetriske* differansen. Regn den ut for $f(x)=x^2$ og for $f(x)=x^3$. Sammenlign med $\frac{f(a+h)-f(a)}{h}$. Hvilken er nærmest $f'(a)$ når $h$ er liten?`, svar: D`$x^2$: $\frac{4ah}{2h}=2a$, helt nøyaktig. $x^3$: $\frac{6a^2h+2h^3}{2h}=3a^2+h^2$. Den vanlige gir $2a+h$ og $3a^2+3ah+h^2$. Den symmetriske er mye nærmere, for $h^2$ er mye mindre enn $h$ når $h$ er liten.` }
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Når tangenten mangler", ferd: ["m12-deriverbar"], antall: [0, 1, 1, 0, 0], inn: [
      D`I forrige kapittel så vi at trygdeavgiften $A(x)$ er kontinuerlig. Men hva er $A'(99\,650)$, akkurat i grensen? Den deriverte er hvor mye avgiften øker per krone du tjener ekstra. Under grensen er det 0. Like over er det 0,25. Vi bruker definisjonen fra hver side:

      $$\lim_{h\to 0^-}\,\frac{0-0}{h}=0\qquad\lim_{h\to 0^+}\,\frac{0,25h-0}{h}=0,25$$

      De to er uenige, så grenseverdien finnes ikke. $A$ er *ikke deriverbar* i 99 650. På grafen ser vi det som en **knekk**. I en knekk er det ikke mulig å peke på én bestemt tangent.`,
      { rad: [
        { f: graf({ x: [-1, 5], y: [-1, 5], b: 210, h: 190, tallvis: false, xnavn: "", ynavn: "", f: [{ f: x => .5 * x + 1, fra: -1, til: 2, farge: "bla" }, { f: x => 2 - .8 * (x - 4), fra: 2, til: 5, farge: "bla" }], punkt: [{ x: 2, y: 2, hul: true, farge: "bla" }, { x: 2, y: 3.6, farge: "bla" }] }), t: "Sprang" },
        { f: graf({ x: [-1, 5], y: [-1, 5], b: 210, h: 190, tallvis: false, xnavn: "", ynavn: "", f: [{ f: x => x < 2 ? 1 + .1 * x : 1.2 + 1.2 * (x - 2), farge: "bla" }], punkt: [{ x: 2, y: 1.2, farge: "rod" }] }), t: "Knekk" },
        { f: graf({ x: [-1, 5], y: [-1, 5], b: 210, h: 190, tallvis: false, xnavn: "", ynavn: "", f: [{ f: x => 2 + 1.5 * Math.cbrt(x - 2), farge: "bla" }], linje: [{ x1: 2, y1: .2, x2: 2, y2: 3.8, farge: "rod", stiplet: true }], punkt: [{ x: 2, y: 2, farge: "rod" }] }), t: "Loddrett tangent" }] },
      { regel: D`$f$ er **ikke deriverbar** i $x=a$ når grafen har

        - et **sprang** eller et hull der (ikke kontinuerlig)
        - en **knekk** der (ulik stigning fra hver side)
        - en **loddrett tangent** der (stigningstallet vokser over alle grenser)`, navn: "Tre vanlige grunner til at den deriverte mangler" },
      { eks: D`Undersøk om $f(x)=|2x-6|$ er deriverbar i $x=3$.`, navn: "Tallverdien", los: [
        D`$|2x-6|$ er $6-2x$ når $x<3$, og $2x-6$ når $x\geq 3$. $f(3)=0$.`,
        D`Fra venstre er stigningen $-2$, fra høyre er den 2. (For rette linjer er den deriverte bare stigningstallet.)`,
        D`$-2\neq 2$, så $f$ er ikke deriverbar i 3. Den er derimot kontinuerlig der, for begge bitene går mot 0.`] },
      { eks: D`Bestem $a$ og $b$ slik at $f(x)=\cases{x^2+1 & x\leq 2\\ax+b & x>2}$ blir deriverbar i 2.`, navn: "En skjøt som ikke merkes", los: [
        D`*Bitene må møtes:* $2^2+1=2a+b$, altså $2a+b=5$.`,
        D`*De må møtes med samme stigning:* Den deriverte av $x^2+1$ er $2x$, som er 4 i $x=2$. Linja har stigning $a$. Altså er $a=4$.`,
        D`$8+b=5$ gir $b=-3$. Linja $y=4x-3$ er tangenten til parabelen i punktet $(2, 5)$.`] },
      D`Eksemplet viser at vi alltid må sjekke *begge* kravene. Det er ikke tilfeldig at møtet kommer først:`,
      { regel: D`Er $f$ deriverbar i $a$, er $f$ kontinuerlig i $a$.

        Det omvendte gjelder ikke. En knekk er kontinuerlig uten å være deriverbar.`, navn: "Deriverbar er strengere enn kontinuerlig" },
      D`Hvorfor er det slik? Når $h$ ikke er 0, kan vi skrive endringen i $f$ som

      $$f(a+h)-f(a)=\frac{f(a+h)-f(a)}{h}\cdot h$$

      Er $f$ deriverbar, går brøken mot et *bestemt tall*, $f'(a)$, når $h\to 0$. Den andre faktoren går mot 0. Produktet går da mot $f'(a)\cdot 0=0$. Altså går $f(a+h)$ mot $f(a)$, og det er akkurat hva kontinuitet betyr. Dette er et *bevis*: tre setninger som gjelder for alle funksjoner på én gang.

      ### Knekker i lommeboka
      I samfunnet er knekker vanlige, for vi liker regler som består av rette linjer. Hver gang en sats endrer seg ved en grense, får grafen en knekk der, og den deriverte gjør et sprang. Se på overtid: En jobb gir 220 kr timen opp til 37,5 timer og 330 kr timen for timene over. Lønna $L(t)$ er kontinuerlig, for ingen timer hoppes over. Men $L'(t)$ går fra 220 rett til 330. Når noen spør «hva tjener du i timen?», er svaret den deriverte, og ved 37,5 har spørsmålet ikke noe svar.`,
      { f: under({ x: [0, 60], steg: 10, b: 400, fs: [{ f: t => t <= 37.5 ? .22 * t : 8.25 + .33 * (t - 37.5), navn: "L(t) i tusen kr", y: [-3, 16], stegY: 4, h: 145, farge: "bla", punkt: [{ x: 37.5 }] }, { f: t => t < 37.5 ? 220 : 330, navn: "L'(t) i kr per time", y: [-60, 400], stegY: 100, h: 140, farge: "oransje", til: 37.4 }], merk: [37.5], xnavn: "timer" }).replace("</svg>", (() => { const b = 400, X = v => 40 + v / 60 * (b - 54), o = 8 + 145 + 12, Y = v => o + 140 - (v + 60) / 460 * 140; return `<path d="M${n1(X(37.6))} ${n1(Y(330))}H${n1(X(60))}" stroke="${FARGE.oransje}" stroke-width="3.2" stroke-linecap="round"/></svg>`; })()), t: "Lønna er sammenhengende med en knekk. Den deriverte, altså timelønna, gjør et sprang." },
      { feil: D`$f'(a)=0$ betyr at $f$ ikke er deriverbar i $a$.`, rett: D`Null er et helt vanlig stigningstall. Tangenten er vannrett, som klokka 19 på åpningskvelden. Ikke deriverbar betyr at det *ikke finnes noe* stigningstall.` },
      { tenk: "Trygdeavgiften øker med 25 øre per krone mellom 99 650 og 143 175 kr, og med 7,6 øre per krone over. Er det rimelig at den som tjener mindre, betaler mer av den neste krona?", svar: "Det er prisen for en myk start. Avgiften skal hentes inn fra 0 til 7,6 prosent av hele lønna, og da må den stige bratt en stund. Alternativet er et sprang i selve avgiften. Hva som er rimelig, er et politisk spørsmål. Matematikken viser bare at man må velge mellom et sprang og et bratt stykke." }
    ], oppg: [
      { grad: 1, sp: "Hvor er funksjonen ikke deriverbar, og hvorfor?", f: graf({ x: [0, 9], y: [0, 6], steg: 1, b: 330, h: 230, f: [{ f: x => x + 1, fra: 0, til: 2, farge: "bla" }, { f: x => 1.5 + .75 * (x - 2), fra: 2, til: 4, farge: "bla" }, { f: x => 5 - .5 * (x - 6) ** 2, fra: 4, til: 8.6, farge: "bla" }], punkt: [{ x: 2, y: 3, farge: "bla" }, { x: 2, y: 1.5, hul: true, farge: "bla" }] }), svar: D`I $x=2$ (sprang) og i $x=4$ (knekk). I $x=6$ er det en topp med vannrett tangent, og der er funksjonen deriverbar.` },
      { grad: 2, sp: UTEN + D`Er $f(x)=\cases{3x & x<1\\x+2 & x\geq 1}$ kontinuerlig i 1? Er den deriverbar i 1?`, svar: D`Kontinuerlig: ja, begge bitene gir 3. Deriverbar: nei, stigningen er 3 fra venstre og 1 fra høyre.` },
      { grad: 3, sp: MED + D`Bruk overtidseksemplet. Skriv $L(t)$ med delt forskrift, og finn lønna for 45 timer. Hva er *gjennomsnittlig* timelønn for den uka?`, svar: D`$L(t)=220t$ for $t\leq 37,5$ og $L(t)=8\,250+330(t-37,5)$ for $t>37,5$. $L(45)=10\,725$ kr. Snittet er $\frac{10\,725}{45}\approx 238$ kr per time.` },
      { grad: 4, sp: UTEN + D`Bestem $a$ og $b$ slik at $f(x)=\cases{ax^2 & x<1\\6x+b & x\geq 1}$ blir deriverbar i 1. (Den deriverte av $ax^2$ er $2ax$.)`, svar: D`Samme stigning: $2a=6$ gir $a=3$. Bitene møtes: $3=6+b$ gir $b=-3$.` },
      { grad: 5, sp: UTEN + D`Bruk definisjonen til å undersøke om $f(x)=x\cdot|x|$ er deriverbar i $x=0$. Tegn grafen.`, svar: D`$\frac{f(h)-f(0)}{h}=\frac{h\cdot|h|}{h}=|h|\to 0$ fra begge sider. Altså er $f'(0)=0$, og $f$ er deriverbar i 0. Grafen er $-x^2$ til venstre og $x^2$ til høyre, og de møtes med samme vannrette tangent. At $|x|$ står i uttrykket, betyr altså ikke at det må bli en knekk.` }
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Test deg selv", km: "KM3141", inn: [
      D`Du har nå fire måter å tenke på den deriverte på. De er samme tall, men de svarer på hvert sitt spørsmål, og en god elev bytter mellom dem uten å bli bedt om det.`,
      { tab: [["Blikk", D`$f'(a)$ er`, "Brukes når"], ["Regning", D`$\lim_{h\to 0}\,\frac{f(a+h)-f(a)}{h}$`, "du skal bevise eller begrunne"], ["Graf", D`stigningstallet til tangenten i $x=a$`, "du skal lese av eller tegne"], ["Virkelighet", "vekstfarten akkurat da, med enhet", "du skal tolke"], ["Anslag", D`omtrent endringen i $f$ når $x$ øker med 1`, "du skal gi et raskt svar"]], t: "Fire blikk på det samme tallet" },
      D`Det siste blikket er det økonomer bruker mest. Er $K'(200)=35$, koster det omtrent 35 kr å lage enhet nummer 201. Det er bare omtrent riktig, for den deriverte gjelder akkurat i 200, og ikke hele veien til 201. Er grafen nesten rett på et så kort stykke, spiller det liten rolle. Skal du derimot anslå hva 100 enheter til vil koste, holder ikke tangenten lenger, og du må tilbake til selve funksjonen.`,
      { eks: D`Kontoen til kafeen følger omtrent modellen $S(t)$ med $S(6)=56,6$ og $S'(6)=-2,2$ (tusen kr, $t$ i uker). Gi et anslag for $S(7)$. Modellen gir egentlig 54,8. Hvorfor bommet anslaget, og hvilken vei?`, navn: "Hvor langt rekker en tangent?", los: [
        D`Anslag: $56,6-2,2=54,4$.`,
        D`Den egentlige verdien er høyere, 54,8. Fallet bremset i løpet av uka, så kontoen sank mindre enn tangenten sa.`,
        D`Når farten endrer seg, ligger grafen på den ene siden av tangenten. Her ligger den over. I kapittel 6 får dette sitt eget navn, *krumning*.`] },
      { eks: D`En influensasesong har $I(t)=60t^2-4t^3$ syke $t$ uker etter starten, for $0\leq t\leq 15$. Den deriverte er $I'(t)=120t-12t^2$. Finn $I(5)$ og $I'(5)$, og forklar hva som er forskjellen på dem. Når er flest syke?`, navn: "To tall om samme uke", los: [
        D`$I(5)=1500-500=1000$. Fem uker etter starten er 1 000 personer syke.`,
        D`$I'(5)=600-300=300$. Da øker antallet med 300 syke per uke. Begge tallene trengs: Det første sier hvor stor belastningen er i dag, det andre om den er på vei opp eller ned.`,
        D`Antallet er størst når det slutter å øke: $120t-12t^2=12t(10-t)=0$ gir $t=10$ (og $t=0$, som er starten). $I(10)=6000-4000=2000$.`] },
      { f: graf({ x: [0, 18], y: [0, 2400], steg: 2, stegY: 400, h: 270, xnavn: "uker", ynavn: "syke", f: [{ f: t => 60 * t * t - 4 * t ** 3, fra: 0, til: 15, navn: "I", navnX: 13, ved: 1, farge: "bla" }, { f: t => 1000 + 300 * (t - 5), fra: 2.2, til: 8.6, farge: "rod" }, { f: () => 2000, fra: 7.4, til: 12.6, farge: "gronn" }], punkt: [{ x: 5, y: 1000, farge: "rod" }, { x: 10, y: 2000, farge: "gronn" }] }), t: "Antall syke, med tangenten etter 5 uker (stigning 300) og på toppen (stigning 0)" },
      D`### Spør deg selv
      Kan du forklare for en i en annen klasse hvorfor «prisveksten falt» og «prisene falt» ikke er det samme? Kan du skrive definisjonen av den deriverte uten å se, og si med ord hva hver del av brøken er? Vet du hva som skjer med et konstantledd når du deriverer, og kan du si hvorfor det må bli slik? Kan du tegne en funksjon som er kontinuerlig overalt, men ikke deriverbar i ett punkt, og finne en slik i en lønnsslipp?

      Merk deg også hva du *ikke* trenger å gjøre lenger. Definisjonen er grunnmuren, men ingen bygger huset på nytt hver gang de skal inn. I neste kapittel lager vi regler som gir den deriverte på noen sekunder. Hver av dem er bevist én gang for alle med definisjonen, og derfor kan vi stole på dem.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`En butikk hadde 420 kunder mandag og 510 fredag. Finn gjennomsnittlig vekstfart per dag.`, svar: D`$\frac{510-420}{4}=22,5$ kunder per dag` },
      { grad: 2, sp: UTEN + abc(D`Tangenten til grafen til $f$ i punktet $(4, 10)$ går også gjennom $(6, 4)$.`, D`Finn $f(4)$ og $f'(4)$.`, D`Gi et anslag for $f(4,5)$.`), svar: svar(D`$f(4)=10$ og $f'(4)=\frac{4-10}{6-4}=-3$`, D`$10-3\cdot 0,5=8,5$`) },
      { grad: 2, sp: UTEN + D`Finn $f'(x)$ fra definisjonen når $f(x)=5-2x^2$.`, svar: D`$\frac{-2(x+h)^2+2x^2}{h}=\frac{-4xh-2h^2}{h}=-4x-2h\to -4x$` },
      { grad: 3, sp: MED + "En fabrikk har kostnaden $K(x)$ kr for $x$ enheter. $K(400)=52\\,000$ og $K'(400)=85$. Hva koster omtrent enhet nummer 401? Hva har de 400 første kostet i snitt? Hvorfor er tallene ulike?", svar: D`Omtrent 85 kr. Snittet er $\frac{52\,000}{400}=130$ kr. I snittet er de faste kostnadene med. Den deriverte ser bare på hva én til koster.` },
      { grad: 3, sp: UTEN + D`Tegn grafen til en funksjon som har $f(2)=3$, $f'(2)=0$, $f(5)=1$ og $f'(5)=1$, og som er kontinuerlig, men ikke deriverbar i $x=4$.`, svar: D`Mange er riktige. Kontroller: vannrett tangent i $(2, 3)$, stigning 1 gjennom $(5, 1)$ og en knekk (ikke et sprang) når $x=4$.` },
      { grad: 4, sp: UTEN + D`Vis med definisjonen at den deriverte av $g(x)=f(x)+c$ er $f'(x)$ når $c$ er en konstant.`, svar: D`$\frac{g(x+h)-g(x)}{h}=\frac{f(x+h)+c-f(x)-c}{h}=\frac{f(x+h)-f(x)}{h}\to f'(x)$` },
      { grad: 5, sp: D`Fra 2009 til 2022 sank fødselstallet i Norge med i snitt 794 barn per år. Tenk deg at en avis i 2022 skriver: «Fortsetter det slik, fødes det siste barnet om 65 år.» Kontroller regnestykket ($51\,480$ barn i 2022), og forklar hva som er galt med tankegangen.`, svar: D`$\frac{51\,480}{794}\approx 65$, så divisjonen stemmer. Men en gjennomsnittlig vekstfart sier hva som *har* skjedd, ikke hva som *vil* skje. Den forutsetter at farten er konstant i 65 år, og allerede etter 2022 snudde tallet: Det steg til 55 401 i 2025. En sekant er en linje gjennom to punkter, ikke en spådom.` }
    ] }
  ],
  sam: [
    D`Gjennomsnittlig vekstfart: $\frac{f(b)-f(a)}{b-a}$, stigningstallet til sekanten.`,
    D`Den deriverte: $f'(x)=\lim_{h\to 0}\,\frac{f(x+h)-f(x)}{h}$, stigningstallet til tangenten og den momentane vekstfarten.`,
    D`Fortegnet til $f'$ sier hvilken vei, og tallverdien sier hvor fort. Ta alltid med enheten.`,
    D`At veksten avtar, betyr at $f'$ blir mindre. $f$ vokser så lenge $f'$ er positiv.`,
    D`$f$ er ikke deriverbar ved et sprang, en knekk eller en loddrett tangent. Deriverbar $\Rightarrow$ kontinuerlig, men ikke omvendt.`,
    D`Den deriverte av $ax+b$ er $a$. Faste kostnader påvirker ikke hva én til koster.`
  ],
  samf: graf({ x: [0, 4.6], y: [0, 40], steg: 1, stegY: 8, b: 460, h: 300, tallvis: false, xnavn: "", ynavn: "", f: [{ f: KO, fra: 0, til: 4, farge: "bla" }, { f: t => 24 + 16 * (t - 1), fra: .1, til: 1.95, farge: "rod" }, { f: () => 32, fra: 1.2, til: 2.8, farge: "gronn" }, { f: t => 24 - 16 * (t - 3), fra: 2.4, til: 4.1, farge: "oransje" }], punkt: [{ x: 1, y: 24, farge: "rod" }, { x: 2, y: 32, farge: "gronn" }, { x: 3, y: 24, farge: "oransje" }] }, M => tx(M.X(.78), M.Y(27), "f' > 0", { s: 17, f: "rod", a: "end" }) + tx(M.X(.78), M.Y(27) + 18, "vokser", { s: 14, f: "rod", a: "end" }) + tx(M.X(2.1), M.Y(35), "f' = 0", { s: 17, f: "gronn", a: "start" }) + tx(M.X(3.3), M.Y(26), "f' < 0", { s: 17, f: "oransje", a: "start" }) + tx(M.X(3.3), M.Y(26) + 18, "synker", { s: 14, f: "oransje", a: "start" }) + tx(M.X(2), M.Y(14), "samme høyde", { s: 14.5 }) + tx(M.X(2), M.Y(14) + 18, "ulik fart", { s: 14.5 }) + F.linje(M.X(1.45), M.Y(17), M.X(1.08), M.Y(22), { b: 1.6, pil: true, f: "graa" }) + F.linje(M.X(2.55), M.Y(17), M.X(2.92), M.Y(22), { b: 1.6, pil: true, f: "graa" }))
}
])];
}
