/* Lærebok: Matematikk R1, kapittel 2 (kontinuitet). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 2 */
{ navn: "Kontinuitet", laer: [
    "Avgjøre om en funksjon er kontinuerlig i et punkt, og begrunne det med grenseverdier",
    "Regne med funksjoner som har delt forskrift, og velge konstanter så bitene møtes",
    "Kjenne igjen funksjoner som gjør sprang, og forklare hvorfor de er nyttige",
    "Bruke skjæringssetningen til å vise at en likning har en løsning, og finne den med halveringsmetoden"],
  inn: [
    D`I dag når du ikke fram til Nigardsbreen uten å passere en innsjø, Nigardsbrevatnet. Den ligger der isen lå før. Fram til 1973 sto brefronten ute i vannet. Når en bre ender i vann, smelter den ikke bare. Den *kalver*: En blokk så stor som et hus løsner og faller. Før klokka 14.03 er breen 15 meter lengre enn etter.

    Hvordan ser grafen til en slik størrelse ut? Smeltingen gir en jevn kurve. Kalvingen gir et sprang. Begge deler finnes i naturen, og matematikken trenger et ord som skiller dem.`],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Når bitene møtes", ferd: ["m12-delt-forskrift"], antall: [1, 0, 2, 1, 1], inn: [
      D`Mange lærer at en funksjon er kontinuerlig hvis du kan tegne grafen uten å løfte blyanten. Det er en god førstehjelp, men den svikter når du ikke har grafen, og den sier ikke *hvorfor*. Med grenseverdier kan vi si det presist. Vi vil at verdien i punktet skal være den verdien naboene peker mot.`,
      { regel: D`$f$ er **kontinuerlig** i $x=a$ når

        $$\lim_{x\to a}f(x)=f(a)$$

        Er $f$ kontinuerlig i alle punktene i definisjonsmengden, sier vi bare at $f$ er kontinuerlig. En funksjon som er definert i $a$, men ikke er kontinuerlig der, er **diskontinuerlig** i $a$.`, navn: "Kontinuitet" },
      D`Den korte likningen inneholder tre krav på én gang. $f(a)$ må finnes. Grenseverdien må finnes, og det betyr at grensen fra venstre og grensen fra høyre er like. Og de to tallene må være det *samme*. Slår ett av kravene feil, er ikke funksjonen kontinuerlig i punktet. I et endepunkt av definisjonsmengden, som $x=0$ for $\sqrt{x}$, bruker vi grensen fra den siden som finnes.

      De funksjonene du kjenner best, er kontinuerlige: polynomer, rotfunksjoner, eksponentialfunksjoner og logaritmer, og alt du lager ved å legge sammen, gange, dele (der nevneren ikke er null) og sette dem inn i hverandre. Det følger av reglene for grenseverdier, og vi godtar det uten bevis. Derfor er det sjelden noe å undersøke midt inne i et uttrykk. Det er i *skjøtene* det skjer noe.

      ### Funksjoner i flere biter
      En funksjon kan ha ulike uttrykk i ulike deler av definisjonsmengden. Vi sier at den har **delt forskrift**:

      $$f(x)=\cases{x^2 & x<1\\x+1 & x\geq 1}$$

      Skal du finne $f(3)$, ser du først etter hvilken linje 3 hører til. $3\geq 1$, så $f(3)=3+1=4$. Den øverste linja har ingenting med saken å gjøre.`,
      { eks: D`Er $f$ kontinuerlig i $x=1$?`, navn: "Å undersøke en skjøt", los: [
        D`Fra venstre gjelder den øverste linja: $\lim_{x\to 1^-}f(x)=1^2=1$.`,
        D`Fra høyre gjelder den nederste: $\lim_{x\to 1^+}f(x)=1+1=2$. Også $f(1)=2$.`,
        D`Grensene er ulike, så $\lim_{x\to 1}f(x)$ finnes ikke. $f$ er ikke kontinuerlig i $x=1$. Grafen gjør et sprang på 1.`] },
      { rad: [
        { f: graf({ x: [-1, 3], y: [-1, 4], b: 240, h: 250, f: [{ f: x => x * x, fra: -1, til: 1, farge: "bla" }, { f: x => x + 1, fra: 1, til: 3, farge: "bla" }], punkt: [{ x: 1, y: 1, hul: true, farge: "bla" }, { x: 1, y: 2, farge: "bla" }] }), t: D`Nederste linje $x+1$: sprang` },
        { f: graf({ x: [-1, 3], y: [-1, 4], b: 240, h: 250, f: [{ f: x => x * x, fra: -1, til: 1, farge: "gronn" }, { f: x => x, fra: 1, til: 3, farge: "gronn" }], punkt: [{ x: 1, y: 1, farge: "gronn" }] }), t: D`Nederste linje $x$: bitene møtes` }] },
      D`Den høyre figuren viser hvordan vi kan reparere spranget. Vi flytter den ene biten opp eller ned til den treffer den andre. Regnestykket er alltid det samme: Sett $x$-verdien i skjøten inn i begge uttrykkene, og krev at svarene er like.`,
      { eks: D`Bestem $a$ og $b$ slik at $g$ blir kontinuerlig for alle $x$ når $g(x)=\cases{x+2 & x<-1\\ax^2+b & -1\leq x<2\\3x+1 & x\geq 2}$`, navn: "To skjøter, to ukjente", los: [
        D`Inne i hver bit er $g$ et polynom og derfor kontinuerlig. Vi trenger bare å se på skjøtene.`,
        D`Skjøten $x=-1$: Fra venstre $-1+2=1$. Midtstykket gir $a\cdot(-1)^2+b=a+b$. Krav: $a+b=1$.`,
        D`Skjøten $x=2$: Midtstykket gir $4a+b$, og fra høyre $3\cdot 2+1=7$. Krav: $4a+b=7$.`,
        D`Trekk den første likningen fra den andre: $3a=6$, så $a=2$ og $b=-1$. Midtstykket er $2x^2-1$.`,
        D`Kontroll: $2\cdot 1-1=1$ og $2\cdot 4-1=7$. Begge skjøtene stemmer.`] },
      { f: graf({ x: [-4, 4], y: [-3, 13], stegY: 1, h: 290, f: [{ f: x => x + 2, fra: -4, til: -1, farge: "bla" }, { f: x => 2 * x * x - 1, fra: -1, til: 2, farge: "oransje" }, { f: x => 3 * x + 1, fra: 2, til: 4, farge: "gronn" }], punkt: [{ x: -1, y: 1, farge: "rod" }, { x: 2, y: 7, farge: "rod" }] }), t: D`Grafen til $g$ med $a=2$ og $b=-1$. Den er kontinuerlig, men har to knekker.` },
      { feil: D`$f(x)=\frac{1}{x}$ er diskontinuerlig i $x=0$, for grafen har et brudd der.`, rett: D`$f$ er ikke definert i 0, så spørsmålet gir ikke mening der. I alle punkter der $f$ *er* definert, er den kontinuerlig. Presist sier vi at $f$ er kontinuerlig i hele definisjonsmengden sin, men ikke definert i $x=0$. Vil du beskrive grafen, kan du si at den har et brudd eller en vertikal asymptote.` },
      D`### Hull som kan tettes
      I kapittel 1 så vi på $\frac{x^2-4}{x-2}$, som har et hull i $(2, 4)$. Funksjonen er ikke definert i 2, men grenseverdien finnes. Da kan vi *utvide* funksjonen ved å bestemme at verdien i 2 skal være 4:

      $$F(x)=\cases{\frac{x^2-4}{x-2} & x\neq 2\\4 & x=2}$$

      $F$ er kontinuerlig overalt, og den er rett og slett $x+2$ i forkledning. Et hull kan alltid tettes slik. Et sprang kan ikke tettes med ett punkt, for der er naboene uenige om hvor punktet skulle ligge.

      ### Kontinuerlig med knekk
      At bitene møtes, betyr ikke at overgangen er jevn. Tallverdien $|x|$ er en funksjon med delt forskrift: $-x$ når $x<0$ og $x$ når $x\geq 0$. Bitene møtes i origo, men stigningstallet hopper fra $-1$ til 1. Funksjonen er kontinuerlig, men ikke *deriverbar* i 0. Vil du ha en jevn overgang i en skjøt, må du stille to krav: Verdiene må være like, *og* de deriverte må være like. Mer om det i kapittel 3.`,
      { tenk: D`I et digitalt verktøy tegner du en funksjon med delt forskrift, og grafen har en loddrett strek i skjøten. Er streken en del av grafen?`, svar: D`Nei. En funksjon kan ikke ha flere verdier for samme $x$. Noen programmer tegner en strek mellom to nabopunkter uansett, og ved et sprang blir den loddrett.` },
      { f: cas([["Dersom(x < 1, x^2, x + 1)", "funksjonen i første eksempel"], ["Dersom(x < -1, x + 2, x < 2, 2x^2 - 1, 3x + 1)", D`funksjonen $g$ med tre biter`]]), t: "I GeoGebra skriver du vilkår og uttrykk annenhver gang. Det siste uttrykket gjelder resten." }
    ], oppg: [
      { grad: 2, sp: abc(D`$f(x)=\cases{5-x & x\leq 2\\x^2-1 & x>2}$`, D`Finn $f(0)$, $f(2)$ og $f(3)$.`, D`Er $f$ kontinuerlig i $x=2$? Begrunn med grenseverdier.`), svar: svar("5, 3 og 8", D`Fra venstre: $5-2=3$. Fra høyre: $4-1=3$. $f(2)=3$. Alle tre er like, så $f$ er kontinuerlig i 2.`) },
      { grad: 3, sp: D`Funksjonen $h(x)=\frac{x^2-5x+6}{x-3}$ er ikke definert i $x=3$. Hvilken verdi må vi gi $h(3)$ for at $h$ skal bli kontinuerlig?`, svar: D`$\frac{(x-3)(x-2)}{x-3}=x-2\to 1$. Vi setter $h(3)=1$.` },
      { grad: 4, sp: D`Lag en funksjon med delt forskrift der bitene er $x^2$ og en rett linje, og der overgangen i $x=3$ er både kontinuerlig og uten knekk.`, svar: D`Linja må gå gjennom $(3, 9)$ og ha samme stigningstall som $x^2$ har der, $2\cdot 3=6$. $y=9+6(x-3)=6x-9$. For eksempel $x^2$ for $x<3$ og $6x-9$ for $x\geq 3$. Linja er tangenten.` },
      { grad: 5, sp: D`Er dette mulig? Forklar, og gi et eksempel hvis det er det: a) En funksjon er kontinuerlig i alle punkter unntatt ett. b) Både $f$ og $g$ er diskontinuerlige i $x=0$, men $f+g$ er kontinuerlig der.`, svar: svar(D`Ja, for eksempel $f(x)=0$ for $x<0$ og $f(x)=1$ for $x\geq 0$.`, D`Ja. La $f$ være funksjonen i a), og la $g(x)=1$ for $x<0$ og $g(x)=0$ for $x\geq 0$. Da er $f(x)+g(x)=1$ for alle $x$.`) },
      { grad: 5, sp: D`Bestem $k$ slik at $f(x)=\cases{\frac{\sqrt{x+16}-4}{x} & x\neq 0\\k & x=0}$ blir kontinuerlig i 0.`, svar: D`$k$ må være grenseverdien. Utvid med $\sqrt{x+16}+4$: $\frac{x}{x(\sqrt{x+16}+4)}\to\frac{1}{8}$. $k=\frac{1}{8}$.` }
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Sprang med vilje", ferd: ["m12-trapp"], antall: [2, 1, 2, 1, 2], inn: [
      { f: graf({ x: [0, 5], y: [0, 180], stegY: 30, h: 250, xnavn: "timer", ynavn: "kroner", f: [1, 2, 3, 4, 5].map(i => ({ f: () => 30 * i, fra: i - 1, til: i, farge: "bla" })), punkt: [1, 2, 3, 4, 5].flatMap(i => [{ x: i, y: 30 * i, farge: "bla" }, { x: i - 1, y: 30 * i, hul: true, farge: "bla" }]) }), t: "Prisen for parkering når det koster 30 kr per påbegynt time" },
      D`Står bilen i 59 minutter, betaler du 30 kr. Står den i 61 minutter, betaler du 60 kr. Grafen over er en trapp, og funksjonen kalles en **trappefunksjon**: Den er konstant en stund, gjør et sprang, og er konstant igjen. De fylte punktene ligger i høyre ende av hvert trinn, for etter nøyaktig 2 timer har du ikke påbegynt den tredje.

      Matematikere skriver ofte slike funksjoner med $⌈t⌉$, som betyr «rund $t$ opp til nærmeste hele tall». Prisen er $P(t)=30\cdot⌈t⌉$. Tilsvarende betyr $⌊t⌋$ «rund ned». I Python heter de «ceil» og «floor».`,
      { eks: D`Beskriv hva som skjer med $P(t)=30\cdot⌈t⌉$ i $t=2$.`, navn: "Et sprang med symboler", los: [
        D`Fra venstre: Når $t$ er litt mindre enn 2, rundes det opp til 2. $\lim_{t\to 2^-}P(t)=60$.`,
        D`Fra høyre: Når $t$ er litt større enn 2, rundes det opp til 3. $\lim_{t\to 2^+}P(t)=90$.`,
        D`$P(2)=60$. Grensene er ulike, så $P$ er diskontinuerlig i $t=2$. Spranget er $90-60=30$ kr.`] },
      D`### Hvorfor vi trenger diskontinuerlige funksjoner
      Et sprang i en modell er ikke en feil. Ofte er det hele poenget.

      - **Regler og priser.** Porto, frakt og aldersgrenser må gi et klart svar, også ett gram over grensen.
      - **Telling.** Antall passasjerer, barn i en familie eller tilfeller av en sykdom kan bare være hele tall.
      - **Brytere.** En termostat er av eller på. En datamaskin bygger alt den gjør, på to nivåer, 0 og 1.
      - **Brå hendelser.** En pasient får en sprøyte, og mengden medikament i blodet hopper. En isblokk faller i vannet, og breen er kortere.
      - **Grove målinger.** Et digitalt termometer med én desimal hopper fra 4,1 til 4,2 selv om temperaturen stiger jevnt.

      Det siste punktet er verdt å tenke over. Funksjonen vi *måler*, kan ha sprang selv om den vi måler *på*, ikke har det.`,
      { eks: D`En pasient har 0 mg av et medikament i blodet. Klokka 8 får pasienten 80 mg, og klokka 14 får pasienten 80 mg til. Kroppen halverer mengden hver tredje time. Finn et uttrykk for mengden $m(t)$ de første tolv timene, der $t$ er timer etter klokka 8.`, navn: "Sagtannkurven", los: [
        D`De første seks timene: $m(t)=80\cdot 0,5^{\frac{t}{3}}$. Etter 6 timer er det igjen $80\cdot 0,5^2=20$ mg.`,
        D`I $t=6$ kommer 80 mg til. Mengden hopper fra 20 til 100 mg.`,
        D`Etterpå halveres det nye tallet: $m(t)=100\cdot 0,5^{\frac{t-6}{3}}$ for $6\leq t\leq 12$. Etter 12 timer er det 25 mg igjen.`,
        D`$\lim_{t\to 6^-}m(t)=20$ og $\lim_{t\to 6^+}m(t)=100$. $m$ er diskontinuerlig i $t=6$, og det skal den være.`] },
      { f: graf({ x: [0, 12], y: [0, 120], stegY: 20, h: 230, steg: 1, xnavn: "timer", ynavn: "mg", f: [{ f: t => 80 * .5 ** (t / 3), fra: 0, til: 6, farge: "bla" }, { f: t => 100 * .5 ** ((t - 6) / 3), fra: 6, til: 12, farge: "bla" }], punkt: [{ x: 6, y: 20, hul: true, farge: "bla" }, { x: 6, y: 100, farge: "bla" }] }), t: "Mengden medikament i blodet gjennom tolv timer" },
      D`### Et sprang som ikke finnes
      «Jeg vil ikke ha lønnsøkning, for da havner jeg i et høyere skattetrinn og sitter igjen med mindre.» Er det sant? Tenk deg et land der man betaler 20 % skatt av alt opp til 300 000 og 40 % av det som er *over*. Skatten er

      $$S(x)=\cases{0,2x & x\leq 300\,000\\60\,000+0,4(x-300\,000) & x>300\,000}$$

      I skjøten gir begge linjene 60 000. $S$ er altså kontinuerlig. Det som hopper, er *skatteprosenten på den neste krona*, altså stigningstallet til grafen. Slik er den norske trinnskatten også bygd opp. Tjener du én krone mer, betaler du 40 øre mer i skatt og sitter igjen med 60 øre mer. Myten bygger på at man blander sammen funksjonen og den deriverte.`,
      { f: graf({ x: [0, 600], y: [0, 200], steg: 100, stegY: 20, h: 240, xnavn: "lønn (tusen)", ynavn: "skatt (tusen)", f: [{ f: x => .2 * x, fra: 0, til: 300, farge: "bla" }, { f: x => 60 + .4 * (x - 300), fra: 300, til: 600, farge: "oransje" }], punkt: [{ x: 300, y: 60, farge: "rod" }] }), t: "Skatten er kontinuerlig med en knekk. Det er stigningstallet som hopper, fra 0,2 til 0,4." },
      { feil: D`Prisen øker med tida, så før eller siden koster parkeringen akkurat 75 kr.`, rett: D`En trappefunksjon hopper over verdiene mellom trinnene. Prisen går rett fra 60 til 90 kr. Bare kontinuerlige funksjoner er nødt til å være innom alt imellom.` }
    ], oppg: [
      { grad: 2, sp: D`Er størrelsen best beskrevet med en kontinuerlig funksjon eller med en som gjør sprang? a) antall mål i en kamp b) temperaturen i en ovn c) saldoen på en bankkonto d) høyden over havet på en gåtur`, svar: D`Kontinuerlig: b) og d). Sprang: a) og c).` },
      { grad: 3, sp: D`Et leketøysfly veier 1,2 kg og koster 89 kr å sende. Er pakken over 2 kg, koster den 149 kr. Porto er en funksjon av vekten. Skriv den med delt forskrift for vekter opp til 5 kg, og finn de ensidige grensene i 2 kg.`, svar: D`$P(x)=\cases{89 & 0<x\leq 2\\149 & 2<x\leq 5}$ Fra venstre 89 kr, fra høyre 149 kr.` },
      { grad: 4, sp: abc(D`En butikk selger kabel for 40 kr per meter. Kjøper du 20 meter eller mer, koster hver meter 34 kr.`, D`Skriv samlet pris $K(x)$ med delt forskrift.`, D`Finn spranget i $x=20$. Hvorfor er det negativt?`, D`For hvilke lengder under 20 meter er det billigere å kjøpe 20 meter?`), svar: svar(D`$K(x)=40x$ for $x<20$ og $K(x)=34x$ for $x\geq 20$`, D`Fra 800 til 680 kr, altså $-120$ kr. Rabatten gjelder alle metrene.`, D`$40x>680$ gir $x>17$. Trenger du mellom 17 og 20 meter, lønner det seg å kjøpe 20.`) },
      { grad: 5, sp: D`En målestasjon registrerer vannstanden $v(t)$ i en elv hvert tiende minutt og viser den siste målingen helt til den neste kommer. Skisser hvordan den viste verdien $w(t)$ ser ut når elva stiger jevnt, og forklar hvor $w$ er diskontinuerlig. Hva skjer med avstanden mellom $v$ og $w$ hvis man måler hvert minutt i stedet?`, svar: D`$w$ er en trapp som ligger under den rette linja $v$ og treffer den hvert tiende minutt. $w$ gjør et sprang ved hver måling. Stiger elva med $s$ cm per minutt, er avstanden aldri over $10s$ cm. Med måling hvert minutt er den høyst $s$ cm. Når tida mellom målingene går mot null, går avstanden også mot null.` }
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Du må innom", km: "KM3118 KM3110", inn: [
      D`Lørdag klokka 8 går du fra fjellstua og opp til toppen. Du bruker hele dagen, med pauser, og er framme klokka 16. Du sover på toppen. Søndag klokka 8 går du ned igjen den samme stien, og du er nede før klokka 16. Finnes det et sted på stien der du er på *nøyaktig samme klokkeslett* begge dagene?

      Det føles som om det må komme an på farten og pausene. Men svaret er ja, uansett. Tenk deg at en venn går opp på søndag på akkurat samme måte som du gikk på lørdag. Da må dere møtes et sted, for dere går på samme sti hver deres vei. Der dere møtes, er stedet du leter etter.`,
      { f: graf({ x: [8, 16], y: [0, 900], steg: 1, stegY: 100, h: 270, xnavn: "klokka", ynavn: "meter over stua", f: [{ f: t => { const p = [[8, 0], [10, 300], [11, 300], [13, 560], [14, 600], [16, 900]]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return 900; }, navn: "opp", navnX: 15, ved: 1, farge: "bla" }, { f: t => { const p = [[8, 900], [9.5, 700], [10.5, 700], [12, 250], [13, 200], [14, 0]]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return 0; }, navn: "ned", navnX: 9, ved: 1, farge: "oransje" }] }, M => `<circle cx="${n1(M.X(11.58))}" cy="${n1(M.Y(375.6))}" r="8" fill="none" stroke="${FARGE.rod}" stroke-width="3"/>`), t: "To kontinuerlige kurver, den ene fra bunnen til toppen og den andre motsatt vei. De må krysse hverandre." },
      D`Bak resonnementet ligger en egenskap ved kontinuerlige funksjoner: De kan ikke komme fra en verdi til en annen uten å være innom alle verdiene imellom.`,
      { regel: D`Er $f$ kontinuerlig på hele intervallet $[a, b]$, og er $k$ et tall mellom $f(a)$ og $f(b)$, finnes det minst én $c$ mellom $a$ og $b$ med $f(c)=k$.

        Spesielt: Har $f(a)$ og $f(b)$ ulikt fortegn, har $f$ minst ett nullpunkt mellom $a$ og $b$.`, navn: "Skjæringssetningen" },
      D`Setningen virker selvsagt når man ser på en graf. Å bevise den er likevel ikke lett, for beviset må bygge på hva de reelle tallene egentlig *er*. På de rasjonale tallene er den faktisk usann: $x^2-2$ går fra $-1$ til 2 når $x$ går fra 1 til 2, men ingen brøk har kvadratet 2. Vi godtar setningen uten bevis.

      Legg merke til hva den *ikke* sier. Den sier ikke hvor $c$ er, og heller ikke at det bare finnes én. Den sier heller ingenting hvis $f$ har et sprang.`,
      { eks: D`Vis at likningen $x^3+x=4$ har en løsning mellom 1 og 2, og at det er den eneste.`, navn: "En likning uten formel", los: [
        D`Samle alt på én side: $f(x)=x^3+x-4$. Vi leter etter et nullpunkt.`,
        D`$f(1)=1+1-4=-2$ og $f(2)=8+2-4=6$. Fortegnene er ulike.`,
        D`$f$ er et polynom og derfor kontinuerlig. Etter skjæringssetningen finnes det minst ett nullpunkt mellom 1 og 2.`,
        D`Både $x^3$ og $x$ vokser når $x$ vokser. Da vokser $f$ hele veien og kan ikke få samme verdi to ganger. Løsningen er den eneste.`] },
      D`### Halveringsmetoden
      Setningen forteller at løsningen finnes, og den kan også brukes til å finne den. Del intervallet i to. Er fortegnet i midten det samme som i venstre ende, ligger nullpunktet i høyre halvdel, og omvendt. Ta den halvdelen, og gjør det samme igjen. For hver runde blir intervallet halvparten så langt.`,
      { tab: [["Intervall", "Midten", D`$f$ i midten`], [D`$[1, 2]$`, "1,5", "0,875"], [D`$[1; 1,5]$`, "1,25", D`$-0,797$`], [D`$[1,25; 1,5]$`, "1,375", D`$-0,025$`], [D`$[1,375; 1,5]$`, "1,4375", "0,408"]], t: D`Fire runder med $f(x)=x^3+x-4$. Løsningen ligger mellom 1,375 og 1,4375.` },
      { f: kode(["def f(x):", "    return x**3 + x - 4", "", "a = 1", "b = 2", "while b - a > 0.000001:", "    m = (a + b)/2", "    if f(a)*f(m) <= 0:", "        b = m", "    else:", "        a = m", "", "print(round((a + b)/2, 5))"], { ut: ["1.3788"] }), t: "Halveringsmetoden som program" },
      D`Linje 8 er hjertet i programmet. $f(a)\cdot f(m)$ er negativt nettopp når de to har ulikt fortegn, og da ligger nullpunktet mellom $a$ og $m$. For hver runde halveres intervallet, og etter 20 runder er det under en milliondel av det opprinnelige, for $2^{20}$ er litt over en million. Metoden er treg sammenlignet med andre, men den er trygg: Så lenge $f$ er kontinuerlig og du starter med ulike fortegn, *må* den lykkes.`,
      { feil: D`$f(x)=\frac{1}{x-1}$ har $f(0)=-1$ og $f(2)=1$. Fortegnene er ulike, så det finnes et nullpunkt mellom 0 og 2.`, rett: D`$f$ er ikke definert i $x=1$, så den er ikke kontinuerlig på hele $[0, 2]$. Setningen kan ikke brukes. En brøk med teller 1 er aldri null. Skriv alltid opp at funksjonen er kontinuerlig på intervallet før du bruker setningen.` },
      D`### Hva vet vi om hullet i måleserien?
      I 1966 var tilbaketrekningen av Nigardsbreen 2145 m, og i 1972 var den 2479 m. Årene imellom ble ikke målt. Sto fronten noen gang 2300 m lenger inne enn i 1900?

      Regner vi med at fronten flytter seg kontinuerlig, er svaret ja, og skjæringssetningen er begrunnelsen. Men i disse årene sto fronten i vann og kalvet. Da kan $R$ ha hoppet over noen verdier, og strengt tatt vet vi ikke om akkurat 2300 ble hoppet over. Et sprang er i så fall på noen meter, så vi kan trygt si at fronten var *svært nær* 2300 m. Slik er det ofte når matematikk møter virkeligheten: Setningen er sikker, men forutsetningen er en modell.`
    ], oppg: [
      { grad: 1, sp: D`En kontinuerlig funksjon har $f(2)=5$ og $f(6)=-1$. Hva kan du si sikkert? a) $f$ har et nullpunkt mellom 2 og 6. b) $f$ er innom 3. c) $f$ er innom 7. d) $f$ har akkurat ett nullpunkt mellom 2 og 6.`, svar: D`a) og b) er sikre, for 0 og 3 ligger mellom $-1$ og 5. c) og d) kan være sanne, men vi vet det ikke.` },
      { grad: 2, sp: D`Vis at likningen $x^3-3x+1=0$ har en løsning mellom 0 og 1.`, svar: D`$f(x)=x^3-3x+1$ er kontinuerlig, $f(0)=1$ og $f(1)=-1$. Ulike fortegn gir minst ett nullpunkt mellom 0 og 1.` },
      { grad: 2, sp: D`Gjør tre runder med halveringsmetoden for hånd på $x^2=7$ med startintervallet $[2, 3]$. Bruk kalkulator til kvadratene.`, svar: D`$f(x)=x^2-7$. Midt 2,5: $6,25-7<0$, så $[2,5; 3]$. Midt 2,75: $7,5625-7>0$, så $[2,5; 2,75]$. Midt 2,625: $6,890625-7<0$, så $[2,625; 2,75]$. ($\sqrt{7}\approx 2,6458$.)` },
      { grad: 3, sp: D`Hvor mange runder trengs for at intervallet $[1, 2]$ skal bli kortere enn 0,001?`, svar: D`Lengden etter $n$ runder er $\frac{1}{2^n}$. $2^{10}=1024>1000$, så 10 runder er nok, og 9 er for lite.` },
      { grad: 4, sp: D`Vis at grafene til $f(x)=2^x$ og $g(x)=5-x$ skjærer hverandre nøyaktig én gang, og finn $x$ med én desimal.`, svar: D`La $h(x)=2^x-5+x$. $h$ er kontinuerlig, $h(1)=-2$ og $h(2)=1$, så det finnes et nullpunkt mellom 1 og 2. Både $2^x$ og $x$ vokser, så $h$ vokser og har bare ett. $h(1,7)\approx -0,05$ og $h(1,75)\approx 0,11$, så nullpunktet ligger mellom 1,70 og 1,75. Skjæringen er for $x\approx 1,7$.` },
      { grad: 5, sp: D`Skriv beviset for fjellturen med symboler. La $o(t)$ være høyden på vei opp og $n(t)$ høyden på vei ned ved klokkeslett $t$, og se på $d(t)=o(t)-n(t)$. Hvilke forutsetninger bruker du?`, svar: D`Høyden av fjellstua er 0 og toppen $H>0$. $d(8)=0-H<0$. Klokka 16 er du på toppen den første dagen og nede den andre: $d(16)=H-0>0$. $o$ og $n$ er kontinuerlige, for man kan ikke hoppe fra ett sted til et annet, så $d$ er kontinuerlig. Etter skjæringssetningen finnes en $t$ med $d(t)=0$, altså $o(t)=n(t)$. Er stien slik at samme høyde kan bety to ulike steder, bruker vi avstanden langs stien i stedet for høyden.` },
      { grad: 5, sp: D`Et bord med fire ben står og vipper på et ujevnt, men kontinuerlig gulv. Noen påstår at man alltid kan få det til å stå støtt bare ved å dreie det rundt sin egen akse, høyst en kvart omgang. Prøv å forklare hvorfor påstanden er rimelig. Tips: Når bordet dreies en kvart omgang, bytter benparene plass.`, svar: D`La $d$ være hvor mye høyere benpar A må løftes enn benpar B for at alle skal nå gulvet. Dreier vi 90°, står B der A sto, så $d$ har skiftet fortegn. Er gulvet kontinuerlig, endrer $d$ seg kontinuerlig med vinkelen. Etter skjæringssetningen er $d=0$ for en vinkel imellom, og der står bordet støtt. (Forutsetninger: Bena er like lange og står i et kvadrat, og gulvet er ikke altfor bratt.)` }
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Test deg selv", km: "KM3118 KM3110", inn: [
      D`Spørsmål om kontinuitet kommer i mange former: «undersøk», «avgjør», «bestem $k$», «gjør rede for» og «gi et eksempel». Bak dem alle står den samme likningen, $\lim_{x\to a}f(x)=f(a)$, og et godt svar viser at du har sjekket alle delene av den.`,
      { tab: [["Oppgaven sier", "Et fullt svar har med"], ["Undersøk om den er kontinuerlig", D`Grensen fra venstre, grensen fra høyre, $f(a)$ og en konklusjon`], [D`Bestem $k$`, "Kravet om like verdier i skjøten, løsningen og en kontroll"], ["Vis at likningen har en løsning", "At funksjonen er kontinuerlig på intervallet, og to verdier med ulikt fortegn"], ["Gi et eksempel fra praksis", D`Hva $x$ og $f(x)$ er, hvor spranget er, og hva det betyr`]], t: "Hva sensor ser etter" },
      { eks: D`Et svømmebasseng fylles med 40 m³ vann i timen i 5 timer. Så stenges krana, og bassenget lekker 2 m³ i timen. Etter 9 timer tømmes det 30 m³ på et øyeblikk. Skriv vannmengden $V(t)$ med delt forskrift for $0\leq t\leq 12$, og undersøk kontinuiteten.`, navn: "Fra tekst til funksjon", los: [
        D`Første bit: $V(t)=40t$ for $0\leq t\leq 5$. $V(5)=200$.`,
        D`Andre bit: Fra 200 går det ned med 2 per time etter $t=5$: $V(t)=200-2(t-5)=210-2t$ for $5<t<9$.`,
        D`I $t=9$ er grensen fra venstre $210-18=192$. Så hopper mengden til $192-30=162$.`,
        D`Tredje bit: $V(t)=162-2(t-9)=180-2t$ for $9\leq t\leq 12$.`,
        D`I $t=5$: $40\cdot 5=200$ og $210-10=200$. Bitene møtes, så $V$ er kontinuerlig der, med en knekk. I $t=9$: 192 fra venstre og 162 fra høyre. $V$ er diskontinuerlig der, med et sprang på $-30$ m³.`] },
      { f: graf({ x: [0, 13], y: [0, 240], stegY: 40, h: 240, steg: 1, xnavn: "timer", ynavn: "m³", f: [{ f: t => 40 * t, fra: 0, til: 5, farge: "bla" }, { f: t => 210 - 2 * t, fra: 5, til: 9, farge: "oransje" }, { f: t => 180 - 2 * t, fra: 9, til: 12, farge: "gronn" }], punkt: [{ x: 9, y: 192, hul: true, farge: "oransje" }, { x: 9, y: 162, farge: "gronn" }] }), t: D`Vannmengden: knekk i $t=5$ og sprang i $t=9$` },
      D`Legg merke til formen $200-2(t-5)$ i eksemplet. Den er lettere å sette opp enn $210-2t$, for du leser rett ut hva som skjer: Vi starter på 200 og teller tida *fra* 5. Mange feil i delte forskrifter kommer av at man skriver $200-2t$ og glemmer at klokka ikke starter på null i den andre biten. Kontroller alltid ved å sette inn skjøten.

      ### Forklar med egne ord
      Kan du svare på disse uten å se i boka? Hva er forskjellen på et hull, et sprang og en knekk? Hvorfor er $\frac{1}{x}$ en kontinuerlig funksjon selv om grafen er i to deler? Hvorfor må vi vite at en funksjon er kontinuerlig før vi kan stole på halveringsmetoden? Når er det *bra* at en modell gjør et sprang?

      Det siste spørsmålet er verdt mest. Kompetansemålet ber deg gi eksempler på anvendelser av diskontinuerlige funksjoner. Et godt eksempel har tre ting: Du sier hva variabelen er, du viser spranget med to ensidige grenseverdier, og du forklarer hvorfor det ikke kunne vært annerledes. «Porto» alene er et stikkord, ikke et eksempel.

      Et råd om halveringsmetoden til slutt: Skriv resultatene i en tabell med venstre ende, høyre ende, midten og fortegnet i midten, også når du regner for hånd. Da er det lett å se at intervallet alltid har ulike fortegn i endene. Er de like, har du tatt feil halvdel en gang tidligere. Svaret oppgir du med så mange desimaler som *begge* endene er enige om når de rundes av, og ikke flere. Står det 1,375 og 1,391 i endene, er 1,4 et trygt svar og 1,38 ennå bare en gjetning.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$f(x)=\cases{2x+1 & x<3\\10-x & x\geq 3}$ Er $f$ kontinuerlig i $x=3$?`, svar: D`Ja. Fra venstre $2\cdot 3+1=7$, fra høyre $10-3=7$ og $f(3)=7$.` },
      { grad: 2, sp: UTEN + D`Bestem $k$ slik at $f(x)=\cases{x^2+k & x\leq 2\\3x-5 & x>2}$ blir kontinuerlig.`, svar: D`$4+k=1$ gir $k=-3$.` },
      { grad: 2, sp: UTEN + D`Prisen for å leie en kajakk er 120 kr per påbegynt time. Finn $\lim_{t\to 3^-}P(t)$, $\lim_{t\to 3^+}P(t)$ og $P(3)$.`, svar: "360 kr, 480 kr og 360 kr" },
      { grad: 3, sp: UTEN + D`Vis at likningen $x^4=3x+2$ har minst to løsninger.`, svar: D`$f(x)=x^4-3x-2$ er kontinuerlig. $f(-1)=1+3-2=2$, $f(0)=-2$ og $f(2)=16-6-2=8$. Fortegnet skifter mellom $-1$ og 0 og mellom 0 og 2, så det er minst én løsning i hvert intervall.` },
      { grad: 3, sp: MED + D`En mobilabonnent betaler 199 kr i måneden for opptil 5 GB. Går man over, koster hver påbegynte GB 49 kr ekstra. Hva koster det å bruke 7,2 GB? Hvor i intervallet fra 0 til 8 er prisen diskontinuerlig?`, svar: D`2,2 GB over gir tre påbegynte: $199+3\cdot 49=346$ kr. Diskontinuerlig i 5, 6 og 7.` },
      { grad: 4, sp: UTEN + abc(D`$f(x)=\cases{\frac{x^2-x-2}{x-2} & x<2\\ax+1 & x\geq 2}$`, D`Finn $\lim_{x\to 2^-}f(x)$.`, D`Bestem $a$ slik at $f$ blir kontinuerlig.`, D`Har grafen en knekk i $x=2$ for denne $a$?`), svar: svar(D`$\frac{(x-2)(x+1)}{x-2}=x+1\to 3$`, D`$2a+1=3$ gir $a=1$.`, D`Nei. Begge bitene er da linja $y=x+1$.`) },
      { grad: 5, sp: UTEN + D`Er påstanden sann? «Hvis $f$ er kontinuerlig på $[0, 1]$, og $0\leq f(x)\leq 1$ for alle $x$ der, finnes det en $x$ med $f(x)=x$.» Bevis den, eller finn et moteksempel. Tips: Se på $f(x)-x$.`, svar: D`Sann. La $g(x)=f(x)-x$, som er kontinuerlig. $g(0)=f(0)\geq 0$ og $g(1)=f(1)-1\leq 0$. Er en av dem 0, har vi funnet $x$. Ellers har de ulikt fortegn, og skjæringssetningen gir en $x$ med $g(x)=0$, altså $f(x)=x$.` }
    ] }
  ],
  sam: [
    D`$f$ er kontinuerlig i $a$ når $\lim_{x\to a}f(x)=f(a)$: Grensene fra begge sider og funksjonsverdien er samme tall.`,
    D`Polynomer, røtter, eksponentialfunksjoner og logaritmer er kontinuerlige der de er definert. Undersøk skjøtene.`,
    D`Skal bitene møtes, setter du skjøten inn i begge uttrykkene og krever like verdier.`,
    D`Trappefunksjoner og andre funksjoner med sprang beskriver priser, telling, brytere og brå hendelser.`,
    D`En knekk er kontinuerlig, men stigningstallet hopper.`,
    D`Skjæringssetningen: En kontinuerlig funksjon på $[a, b]$ er innom alle verdier mellom $f(a)$ og $f(b)$. Ulike fortegn gir et nullpunkt.`
  ],
  samf: (() => { const liten = (o, navn, under) => `<div style="text-align:center">${graf({ x: [-2, 3], y: [-1, 4], b: 210, h: 190, tallvis: false, xnavn: "", ynavn: "", ...o })}<div style="font-weight:700">${navn}</div><div style="font-size:.88em">${under}</div></div>`;
    return `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.6em 1.4em;width:100%;max-width:470px;margin-inline:auto">` + liten({ f: [{ f: x => .4 * x * x + .6, fra: -2, til: 3 }], punkt: [{ x: 1, y: 1, farge: "bla" }] }, "Kontinuerlig", "grense = verdi") + liten({ f: [{ f: x => x < 1 ? .3 * x + 1.7 : 4 - 2 * x, fra: -2, til: 2.4 }], punkt: [{ x: 1, y: 2, farge: "bla" }] }, "Knekk", "kontinuerlig, men stigningen hopper") + liten({ f: [{ f: x => .5 * x + 1.5, fra: -2, til: 3 }], punkt: [{ x: 1, y: 2, hul: true, farge: "bla" }] }, "Hull", "grensen finnes, verdien mangler") + liten({ f: [{ f: x => .5 * x + .5, fra: -2, til: 1, farge: "bla" }, { f: x => .3 * x + 2.2, fra: 1, til: 3, farge: "bla" }], punkt: [{ x: 1, y: 1, hul: true, farge: "bla" }, { x: 1, y: 2.5, farge: "bla" }] }, "Sprang", "ulike grenser fra hver side") + "</div>"; })()
}
]];
}
