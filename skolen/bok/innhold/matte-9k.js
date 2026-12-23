/* Matte 9, kapittel 11: Funksjoner på vei mot 10. trinn. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Papiravis en gjennomsnittsdag, prosent, 2016-2025. Kilde: SSB, tabell 11556
const AVISL = [39, 32, 30, 27, 24, 22, 21, 17, 15, 15];
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Funksjoner på vei mot 10. trinn", laer: [
    "Kjenne igjen proporsjonale og omvendt proporsjonale størrelser i tabell, formel og graf",
    "Finne stigningstallet og formelen til en linje når du kjenner to punkter",
    "Forklare hva stigningstall og konstantledd betyr i en situasjon",
    "Lage en lineær modell ut fra målinger, og si hvor langt den kan brukes"],
  inn: [
    { les: "Bilag 11: «Havørns» loggbok", av: "Lørdag 20. juni 1959. Funnet i klubbens arkiv i 2026", tekst: D`- *09.30* Klokka stilt etter radioen.
      - *10.00* Startskudd. Vind NV, laber bris.
      - *14.07* Rundet Gråskallen som første båt.
      - *18.14* I mål som første båt. Tre hurra. *K. S.*` },
    D`Legg den ved siden av fyrvokterens journal (bilag 6). Der står det at den første båten rundet kl. 13.07. Sju minutter over begge steder, men ikke samme time. To rekker med tall som følger hverandre med fast avstand, er en funksjon. I dette kapitlet lærer du å lese hva slike funksjoner sier.`],
  del: [
/* ---------------------------------------------------------------- 11A */
  { navn: "Proporsjonal og omvendt proporsjonal", ferd: ["m9-proporsjonal"], antall: [1, 1, 1, 0, 0], inn: [
      D`En nautisk mil er 1,852 km. To er dobbelt så langt, ti er ti ganger så langt. Når den ene størrelsen dobles, dobles den andre. Slike størrelser er **proporsjonale**, og da er $\frac{y}{x}$ det samme tallet hver gang.`,
      { rad: [{ f: graf({ x: [0, 8], y: [0, 16], b: 290, h: 250, steg: 1, stegY: 2, xnavn: "nm", ynavn: "km", f: [{ f: x => 1.852 * x, farge: "bla" }] }), t: D`Proporsjonal: $y=1,852x$. Rett linje gjennom origo.` }, { f: graf({ x: [0, 13], y: [0, 13], b: 290, h: 250, steg: 1, stegY: 1, xnavn: "knop", ynavn: "timer", f: [{ f: x => 24 / x, fra: 1.8, til: 13, farge: "oransje" }], punkt: [[4, 6], [6, 4], [8, 3], [12, 2]].map(([x, y]) => ({ x, y, farge: "rod" })) }), t: D`Omvendt proporsjonal: $y=\frac{24}{x}$. En bue som aldri når aksene.` }] },
      D`Den andre grafen viser hvor lang tid en båt bruker på 24 nautiske mil. Med 4 knop tar det 6 timer, med 8 knop 3 timer. *Dobbel* fart gir *halv* tid. Slike størrelser er **omvendt proporsjonale**, og da er det produktet $x\cdot y$ som er det samme tallet hver gang: $4\cdot 6=8\cdot 3=24$.`,
      { regel: D`- **Proporsjonale:** $\frac{y}{x}=k$, altså $y=kx$. Grafen er en rett linje gjennom origo.
        - **Omvendt proporsjonale:** $x\cdot y=k$, altså $y=\frac{k}{x}$. Grafen er en bue.

        $k$ kalles proporsjonalitetskonstanten.`, navn: "To slags sammenheng" },
      { eks: D`Hva slags sammenheng er det i hver tabell?`, f: tabell([["$x$", "2", "5", "8"], ["$y$ i A", "9", "22,5", "36"], ["$y$ i B", "20", "8", "5"], ["$y$ i C", "7", "13", "19"]]), los: [
        D`A: $9:2=4,5$, $\;22,5:5=4,5$ og $36:8=4,5$. Proporsjonal: $y=4,5x$.`,
        D`B: $2\cdot 20=40$, $\;5\cdot 8=40$ og $8\cdot 5=40$. Omvendt proporsjonal: $y=\frac{40}{x}$.`,
        D`C: Verken forholdene (3,5 og 2,6) eller produktene (14 og 65) er like. Ingen av delene. Det er likevel et mønster: $y$ øker med 6 når $x$ øker med 3.`] },
      D`Konstanten $k$ har alltid en betydning, og enheten forteller hvilken. I $y=1,852x$ er $k$ antall kilometer per nautisk mil. I $x\cdot y=24$ er $k$ distansen: knop ganger timer blir nautiske mil.

      ### To tall er for lite
      Pass på at du ikke bestemmer deg for fort. Koster 2 boller 50 kr og 3 boller 75 kr, *kan* prisen være proporsjonal. Men kanskje får du ti for 200. Har du bare to tall, finnes det mange regler som passer til begge. Derfor bør du regne ut forholdet eller produktet for minst tre par, og helst vite hvorfor sammenhengen må være slik.

      ### Fart og tid lurer oss
      Se en gang til på buen. Går du fra 4 til 6 knop, sparer du 2 timer. Går du fra 6 til 8, er det også to knop mer, men nå sparer du bare 1 time. Det samme gjelder på veien: På 60 km sparer du 15 minutter på å kjøre 80 i stedet for 60 km/t, men bare 9 minutter på å kjøre 100 i stedet for 80. Jo fortere det alt går, desto mindre er det å hente, og bremselengden øker mer og mer.`,
      { feil: D`To malere bruker 6 timer på et gjerde, så 720 malere bruker ett minutt.`, rett: D`Regnestykket er riktig: $2\cdot 6\cdot 60=720$. Men modellen er sprengt. 720 personer får ikke plass ved gjerdet. Omvendt proporsjonalitet forutsetter at alle kan jobbe like godt hele tiden.` }
    ], oppg: [
      O(1, D`Er størrelsene proporsjonale, omvendt proporsjonale eller ingen av delene? Skriv formelen når det går.`, D`A: proporsjonale, $y=4x$. B: omvendt proporsjonale, $y=\frac{24}{x}$. C: ingen av delene.`, { f: tabell([["A", "$x$", "3", "5", "8"], ["", "$y$", "12", "20", "32"], ["B", "$x$", "2", "4", "6"], ["", "$y$", "12", "6", "4"], ["C", "$x$", "1", "2", "3"], ["", "$y$", "5", "7", "9"]]) }),
      O(2, D`4 meter tau koster 92 kr. Hva koster 7 meter? Skriv formelen for prisen av $x$ meter.`, D`$92:4=23$ kr per meter. 161 kr. $y=23x$.`),
      O(2, D`Maten om bord rekker i 12 dager til 5 personer. Hvor lenge rekker den til 4?`, D`$12\cdot 5=60$ dagsrasjoner. $60:4=15$ dager.`),
      O(3, D`En drosje koster 65 kr pluss 15 kr per kilometer. Er prisen proporsjonal med lengden? Vis det med to tall.`, D`Nei. 10 km koster 215 kr, og 20 km koster 365 kr. Det er mindre enn det dobbelte.`),
      O(3, D`Du skal kjøre 120 km. Lag en formel for tiden $t$ når farten er $v$. Hvor mange minutter sparer du på å øke farten fra 80 til 90 km/t? Fra 30 til 40 km/t?`, D`$t=\frac{120}{v}$. 80 til 90: fra 90 til 80 minutter, altså 10 minutter. 30 til 40: fra 240 til 180 minutter, altså en time.`),
      O(4, D`«Når to størrelser vokser sammen, er de proporsjonale.» Finn to eksempler som viser at det er feil, ett fra geometri og ett fra hverdagen.`, D`For eksempel siden og arealet av et kvadrat (dobbel side gir fire ganger så stort areal), og alder og høyde.`),
      O(4, D`Et rektangel har arealet 36 cm². Lag en formel for bredden når du kjenner lengden. Er omkretsen også proporsjonal eller omvendt proporsjonal med lengden? Undersøk med lengdene 4, 6, 9 og 12.`, D`$b=\frac{36}{l}$. Omkretsene er 26, 24, 26 og 30: ingen av delene.`),
      O(5, D`Et tannhjul med 40 tenner driver et med 16 tenner. Det store går rundt 60 ganger i minuttet. Hvor fort går det lille? Forklar hvorfor turtall og antall tenner er omvendt proporsjonale.`, D`$40\cdot 60:16=150$ ganger i minuttet. Like mange tenner må passere på begge hjulene hvert minutt, så tenner ganger turtall er det samme.`),
      O(5, D`$y$ er proporsjonal med $x$, og $z$ er omvendt proporsjonal med $y$. Hva er sammenhengen mellom $z$ og $x$? Bevis det.`, D`$y=kx$ og $z=\frac{m}{y}=\frac{m}{kx}$. Da er $z\cdot x=\frac{m}{k}$, som er et fast tall. De er omvendt proporsjonale.`)
    ] },
/* ---------------------------------------------------------------- 11B */
  { navn: "Stigningstall og to punkter", ferd: ["m9-stigningstall"], antall: [0, 1, 1, 0, 0], inn: [
      D`I $y=ax+b$ sier $a$ hvor mye $y$ endrer seg når $x$ øker med 1. Det kalles **stigningstallet**. $b$ er **konstantleddet**, verdien av $y$ når $x=0$. Har du formelen, er det lett å tegne linja. Nå skal vi motsatt vei: fra linja til formelen.`,
      { f: graf({ x: [-1, 8], y: [-2, 12], b: 330, h: 330, steg: 1, stegY: 1, f: [{ f: x => 2 * x - 1, farge: "bla" }], linje: [{ x1: 2, y1: 3, x2: 6, y2: 3, farge: "oransje" }, { x1: 6, y1: 3, x2: 6, y2: 11, farge: "rod" }], punkt: [{ x: 2, y: 3, farge: "ink" }, { x: 6, y: 11, farge: "ink" }] }, M => tx(M.X(4), M.Y(3) + 34 - 16, "4 bort", { s: 15.5, f: "oransje" }) + tx(M.X(6) + 8, M.Y(7) + 5, "8 opp", { s: 15.5, f: "rod", a: "start" })), t: D`Fra $(2,3)$ til $(6,11)$ er det 4 bort og 8 opp. Da er det 2 opp for hver 1 bort.` },
      { regel: D`Går en linje gjennom $(x_1,y_1)$ og $(x_2,y_2)$, er stigningstallet

        $$a=\frac{y_2-y_1}{x_2-x_1}$$

        altså endringen i $y$ delt på endringen i $x$.`, navn: "Stigningstallet" },
      D`Får du det samme tallet hvilke to punkter du enn velger på linja? Ja, og grunnen finner du i kapittel 2. Alle trappene du kan tegne under en rett linje, er rettvinklede trekanter med de samme vinklene. De er **formlike**, og da er forholdet mellom sidene alltid det samme.

      - $a>0$: Linja stiger mot høyre.
      - $a<0$: Den synker.
      - $a=0$: Den er vannrett.
      - To linjer med samme $a$ er **parallelle**.
      - En loddrett linje har ikke noe stigningstall, for da måtte du delt på 0.`,
      D`### Fra to punkter til formel
      To punkter er nok til å bestemme en rett linje, for det går bare én linje gjennom dem. Først finner du $a$ med trappa. Da vet du hvor bratt linja er, men ikke hvor høyt den ligger. Det er uendelig mange parallelle linjer å velge mellom, og du må finne den ene som går gjennom punktene dine. Derfor setter du inn et av punktene og finner $b$. Det spiller ingen rolle hvilket av dem du velger. Ta det som gir de enkleste tallene, og bruk det andre til å kontrollere.`,
      { eks: D`Finn formelen for linja gjennom $(2,3)$ og $(6,11)$.`, los: [
        D`$a=\frac{11-3}{6-2}=\frac{8}{4}=2$. Da er $y=2x+b$.`,
        D`Bruk det ene punktet til å finne $b$: $3=2\cdot 2+b$, så $b=-1$.`,
        D`$y=2x-1$. Kontroller med det *andre* punktet: $2\cdot 6-1=11$. Det stemmer.`] },
      { eks: D`Finn formelen for linja gjennom $(-1,8)$ og $(3,-4)$.`, los: [
        D`Pass på fortegnene: $a=\frac{-4-8}{3-(-1)}=\frac{-12}{4}=-3$.`,
        D`$8=-3\cdot (-1)+b$ gir $8=3+b$ og $b=5$. $y=-3x+5$.`,
        D`Kontroll: $-3\cdot 3+5=-4$.`] },
      D`Et veiskilt som sier 8 %, oppgir også et stigningstall. Veien stiger 8 meter for hver 100 meter du kommer fram målt vannrett, så $a=0,08$. En bakke på 100 % er altså ikke loddrett. Den stiger én meter for hver meter, og det er 45°. Det er brattere enn de fleste trapper, og ingen vanlig vei er i nærheten av det. På et skilt med 8 % er vinkelen under 5 grader.`,
      { feil: D`$(1,2)$ og $(4,8)$ gir $a=\frac{4-1}{8-2}=\frac{1}{2}$.`, rett: D`Brøken er snudd. $y$ skal øverst: $\frac{8-2}{4-1}=2$. Tenk *opp* delt på *bort*. Og begynn med det samme punktet oppe og nede.` }
    ], oppg: [
      O(1, D`Hva er stigningstall og konstantledd? a) $y=3x-4$ b) $y=2-x$ c) $y=5$`, D`a) 3 og −4 b) −1 og 2 c) 0 og 5`),
      O(2, D`Finn formelen for linja gjennom a) $(1,4)$ og $(3,10)$ b) $(0,7)$ og $(4,-1)$`, D`a) $y=3x+1$ b) $y=-2x+7$`),
      O(3, D`Ligger punktene $(2,5)$, $\;(5,11)$ og $(9,19)$ på samme linje? Bruk stigningstall.`, D`Ja. $\frac{6}{3}=2$ og $\frac{8}{4}=2$. Linja er $y=2x+1$.`),
      O(3, D`En rampe går 6 meter bort og 45 cm opp. Hva er stigningen i prosent? Hvor lang må rampa være bortover hvis stigningen skal være 5 %?`, D`$0,45:6=0,075$, altså 7,5 %. $0,45:0,05=9$ m.`),
      O(4, D`Finn formelen for linja som er parallell med $y=2x-3$ og går gjennom $(-1,4)$.`, D`$4=2\cdot (-1)+b$ gir $b=6$: $y=2x+6$`),
      O(4, D`To elever finner stigningstallet mellom $(3,7)$ og $(8,-3)$. Den ene starter med det første punktet, den andre med det siste. Får de samme svar? Vis det, og forklar hvorfor.`, D`$\frac{-3-7}{8-3}=\frac{-10}{5}=-2$ og $\frac{7-(-3)}{3-8}=\frac{10}{-5}=-2$. Både teller og nevner bytter fortegn, og da er brøken den samme.`),
      O(5, D`Tegn $y=2x+1$ og $y=-\frac{1}{2}x+1$ med samme mål på begge aksene. Hva er vinkelen mellom dem? Prøv også $y=3x$ og $y=-\frac{1}{3}x$. Lag en regel, og prøv å forklare den ved å dreie en trapp 90 grader.`, D`90°. Regel: Linjer står vinkelrett på hverandre når produktet av stigningstallene er −1. Dreies trappa «1 bort og 2 opp» 90° mot venstre, blir den til «2 tilbake og 1 opp»: stigning $-\frac{1}{2}$.`),
      O(5, D`En trekant har hjørnene $A=(0,0)$, $\;B=(4,2)$ og $C=(3,4)$. Vis på to måter at den er rettvinklet, med stigningstall og med Pytagoras.`, D`$AB$ har stigning $\frac{1}{2}$ og $BC$ har $\frac{2}{-1}=-2$. Produktet er −1. $AB^2=20$, $\;BC^2=5$ og $AC^2=25$, og $20+5=25$.`)
    ] },
/* ---------------------------------------------------------------- 11C */
  { navn: "Lineære modeller", ferd: ["m9-modeller"], antall: [1, 0, 1, 0, 0], inn: [
      D`En **modell** er en forenklet beskrivelse av noe virkelig. Endrer noe seg like mye hver gang, passer en rett linje. Da er $b$ verdien ved start, og $a$ endringen for hver enhet. En tank med 900 liter som lekker 12 liter i timen, har $V=900-12t$. Her er stigningstallet negativt, og det er riktig, for det blir mindre vann i tanken.

      I virkeligheten ligger målinger sjelden på en helt rett linje. Punktene under viser hvor stor andel av befolkningen som leste papiravis en vanlig dag. $x$ er antall år etter 2016.`,
      { f: graf({ x: [0, 16], y: [0, 40], b: 430, h: 250, steg: 1, stegY: 5, xnavn: "år", ynavn: "%", f: [{ f: x => 35.2 - 2.6 * x, fra: 0, til: 9, farge: "bla" }, { f: x => 35.2 - 2.6 * x, fra: 9, til: 13.5, farge: "bla", stiplet: true }], punkt: AVISL.map((y, x) => ({ x, y, farge: "rod" })) }), t: "Kilde: SSB, Norsk mediebarometer (tabell 11556), 2016 til 2025. Den stiplede delen er en framskriving." },
      { eks: D`Lag en lineær modell for papiravisene. Bruk punktene for 2018 og 2023, som ligger midt i flokken: $(2,30)$ og $(7,17)$.`, los: [
        D`$a=\frac{17-30}{7-2}=\frac{-13}{5}=-2,6$. Andelen synker med 2,6 prosentpoeng i året.`,
        D`$30=-2,6\cdot 2+b$ gir $b=35,2$. Modellen er $y=-2,6x+35,2$.`,
        D`Sammenlikn med en måling vi ikke brukte: 2020 er $x=4$, og modellen gir 24,8. Målt: 24.`,
        D`For 2016 gir modellen 35, men målt er 39. Endepunktene passer dårligst.`] },
      D`### Hvor langt rekker modellen?
      I 2030 er $x=14$. Modellen gir $-2,6\cdot 14+35,2=-1,2$ prosent. En negativ andel lesere finnes ikke. Et sted på veien må kurven flate ut, og se på de to siste punktene: Det kan hende at den alt har begynt. Noen kommer kanskje til å lese papiravis så lenge det finnes en.

      Å regne *mellom* målingene er som regel trygt. Å regne *utenfor* dem er å tippe at alt fortsetter som før. Jo lenger ut du går, desto dårligere er grunnen under deg. Skriv derfor alltid ned hvor modellen kommer fra, og hvor langt du mener at den holder.`,
      { regel: D`1. Bestem hva $x$ og $y$ er, med enheter.
        2. Finn $a$ og $b$ fra situasjonen eller fra to punkter.
        3. Prøv modellen på et tall du ikke har brukt.
        4. Skriv ned hvilke $x$-verdier den gjelder for.`, navn: "Slik lager du en lineær modell" },
      { eks: D`Treningssenter A koster 299 kr i måneden. Senter B koster 189 kr i måneden, men 990 kr i innmelding. Når er det likt, og hvilket bør du velge?`, los: [
        D`A: $y=299x$. B: $y=189x+990$, der $x$ er antall måneder.`,
        D`Likt når $299x=189x+990$. Da er $110x=990$ og $x=9$.`,
        D`Skal du trene i mindre enn 9 måneder, velger du A. Ellers B. Grafisk er 9 måneder skjæringspunktet mellom linjene, for dette er et likningssett.`] },
      { feil: D`En baby vokser 25 cm det første året, så en tiåring er 3 meter høy.`, rett: D`$50+25\cdot 10=300$. Modellen var god i ett år. Babyer vokser fort i begynnelsen og så saktere, så en rett linje kan ikke brukes i ti.` }
    ], oppg: [
      O(1, D`Stoler stables oppå hverandre. Høyden i centimeter er $y=7x+84$, der $x$ er antall stoler *utenom den nederste*. Hva betyr 84 og 7? Hvor høy er en stabel med 10 stoler?`, D`84 cm er høyden av én stol, og 7 cm er det hver ny stol legger til. 10 stoler: $7\cdot 9+84=147$ cm.`),
      O(2, D`Når er tanken i starten av avsnittet halvtom? Når er den tom? For hvilke $t$ gjelder modellen?`, D`Halvtom etter 37,5 timer, tom etter 75. Den gjelder for $0\leq t\leq 75$.`),
      O(2, D`Vann fryser ved 0 °C, som er 32 °F, og koker ved 100 °C, som er 212 °F. Lag formelen for å gjøre celsius om til fahrenheit. Hva er 20 °C?`, D`$a=\frac{180}{100}=1,8$ og $b=32$: $y=1,8x+32$. 20 °C er 68 °F.`),
      O(3, D`Et lys er 17 cm etter 2 timer og 9,5 cm etter 5 timer. Lag en modell. Hvor langt var lyset, og hvor lenge brenner det?`, D`$a=\frac{9,5-17}{3}=-2,5$ og $b=22$. Det var 22 cm og brenner i $22:2,5=8,8$ timer.`),
      O(4, D`Verdensrekorden på 100 meter for menn var 9,95 sekunder i 1968 og 9,58 i 2009. Lag en lineær modell. Hva sier den om rekorden i 2050? Om år 3100? Hva er galt?`, D`$a=\frac{-0,37}{41}\approx -0,009$ sekunder i året. 2050: omtrent 9,21. År 3100: under 0 sekunder. Modellen kan ikke gjelde så lenge, for det finnes en grense for hvor fort et menneske kan løpe.`),
      O(4, D`Tabellen viser omtrentlig bremselengde på tørr asfalt. Vis at en rett linje passer dårlig. Regn ut $\frac{y}{x^2}$ for alle fire. Hva finner du?`, D`Økningen er 10, 13 og 18 meter, altså ikke lik. $\frac{y}{x^2}$ er omtrent 0,005 hver gang. Bremselengden er proporsjonal med *kvadratet* av farten: $y=0,005x^2$.`, { f: tabell([["Fart (km/t)", "40", "60", "80", "100"], ["Meter", "8", "18", "31", "49"]]) }),
      O(4, D`Finn på en situasjon som passer til $y=-15x+240$. Skriv hva $x$ og $y$ er, hvor lenge modellen gjelder, og hva som kan ødelegge den.`, D`For eksempel: Du har 240 kr og kjøper is til 15 kr. $x$ er antall is. Den gjelder til $x=16$. Den ryker hvis prisen endres.`),
      O(5, D`Finn noe du kan stable, for eksempel kopper, bøker eller mynter. Mål høyden av 2, 4, 6 og 8. Lag en modell, og bruk den til å forutsi høyden av 15. Mål etterpå. Hvor mye bommet du, og hvorfor?`, D`Åpen oppgave. Kopper som står i hverandre, har et konstantledd (høyden av én kopp utenom kanten). For like bøker er det nær 0. Avvik kommer av unøyaktig måling og luft mellom tingene.`)
    ] },
/* ---------------------------------------------------------------- 11D */
  { navn: "Test deg selv", inn: [
      D`En graf, en tabell, en formel og en beskrivelse med ord kan fortelle det samme. Når du står fast, bytter du form. En tabell gjør formelen konkret, og grafen viser hva slags sammenheng det er. Formelen er best når du skal regne ut noe nøyaktig.`,
      { eks: D`Et vannverk har målt vannstanden i et magasin. Etter 3 døgn uten regn var den 41,8 m. Etter 10 døgn var den 40,4 m. Når når den 39,0 m, hvis det fortsetter?`, los: [
        D`$a=\frac{40,4-41,8}{10-3}=\frac{-1,4}{7}=-0,2$. Vannet synker 20 cm i døgnet.`,
        D`$41,8=-0,2\cdot 3+b$ gir $b=42,4$. $y=-0,2x+42,4$.`,
        D`$39,0=-0,2x+42,4$ gir $0,2x=3,4$ og $x=17$ døgn. Det forutsetter at det ikke regner, og at folk bruker like mye vann.`] },
      D`### Protokollen, linje 11
      Juryen sier: *Fra 10.00 til 14.00 er det fire timer.*

      Det kan ingen nekte for. Men hvor kommer de to tallene fra? 10.00 er startskuddet på brygga. 14.00 står i en journal på et fyr. Du har tre hendelser som er notert to steder:`,
      { tab: [["Hendelse", "Den ene", "Den andre"], ["Start", "09.00 («Terna»)", "10.00 (brygga)"], ["Første båt", "13.07 (fyret)", "14.07 («Havørn»)"], ["«Terna» i mål", "19.00 («Terna»)", "20.00 (brygga)"]] },
      D`Kaller vi det første klokkeslettet $x$ og det andre $y$, begge i minutter, er $y=x+60$ alle tre gangene. Tenk på hva tallene i formelen betyr.

      *Stigningstallet er 1.* Når den ene klokka går ett minutt, går den andre også ett. En klokke som går for fort eller for sakte, ville fått et annet stigningstall. Begge klokkene er altså gode.

      *Konstantleddet er 60.* Klokkene er ikke stilt likt. «Terna» og fyret hører sammen, og brygga og «Havørn» hører sammen.

      Skriv *holder ikke*. Juryen trakk to klokkeslett fra hverandre uten å spørre om de kom fra samme klokke. Det er som å trekke kroner fra euro. Gå nå tilbake til linje 1 i protokollen, og regn ut farten til «Terna» en gang til. Gjør det samme med «Havørn».

      Merk deg også hvem som kunne ha oppdaget dette. «14.07» sto i regattasjefens egen loggbok, og fyrjournalen med 13.07 lå på bordet foran ham. Om han så det, vet vi ikke.

      Nå gjenstår det å sette bitene sammen, og å svare på ett spørsmål: Hvorfor akkurat én time? Svaret står i et av bilagene du alt har lest.

      ### Før du begynner
      - Er $\frac{y}{x}$ fast? Er $x\cdot y$ fast? Eller ingen av delene?
      - Stigningstall: opp delt på bort.
      - Finn $b$ med det ene punktet, og kontroller med det andre.
      - Hvor lenge gjelder modellen?`
    ], oppg: [
      O(1, D`$y$ er proporsjonal med $x$, og $y=21$ når $x=6$. Finn $k$. Hva er $y$ når $x=10$?`, D`$k=3,5$ og $y=35$.`),
      O(1, D`Seks kopimaskiner bruker 40 minutter på en jobb. Hvor lang tid bruker åtte?`, D`$6\cdot 40=240$, og $240:8=30$ minutter.`),
      O(2, D`Finn formelen for linja gjennom $(2,9)$ og $(5,3)$.`, D`$y=-2x+13$`),
      O(2, D`En linje går gjennom origo og $(4,-6)$. Er $x$ og $y$ proporsjonale? Finn formelen.`, D`Ja, $y=-1,5x$.`),
      O(3, D`En klokke går 2 minutter for fort hver time. Den ble stilt riktig kl. 8. Lag en formel for hvor mange minutter klokka viser etter kl. 8 når det egentlig har gått $x$ minutter. Hva viser den når den riktige tiden er 20.00?`, D`$y=\frac{62}{60}x$. 12 timer er 720 minutter, og $y=744$. Klokka viser 20.24.`),
      O(3, D`Leie av kajakk koster 150 kr pluss 60 kr per time hos A og 90 kr per time hos B. Når er A billigst?`, D`$150+60x<90x$ gir $x>5$. Når du leier i mer enn 5 timer.`),
      O(4, D`To biler kjører mot hverandre fra to byer som ligger 210 km fra hverandre. Den ene holder 80 km/t, den andre 60 km/t. Lag en modell for hver av dem, målt fra den første byen, og finn når og hvor de møtes.`, D`$y=80t$ og $y=210-60t$. $140t=210$, så $t=1,5$ timer, 120 km fra den første byen.`),
      O(4, D`En elev sier: «Grafen til $y=\frac{12}{x}$ kommer til slutt ned til 0.» Hva svarer du? Finn en $x$ som gjør $y$ mindre enn 0,001.`, D`Nei. 12 delt på et tall kan aldri bli 0. Men $y$ kan bli så liten du vil: $x>12\,000$.`),
      O(5, D`Lag en oppgave der man skal finne formelen for en linje ut fra to punkter, og der svaret blir $y=-\frac{3}{4}x+5$. Punktene skal bare ha hele tall.`, D`Velg $x$-verdier i firegangen: $(4,2)$ og $(8,-1)$, for eksempel. Kontroll: $\frac{-1-2}{8-4}=-\frac{3}{4}$.`)
    ] }
  ],
  sam: [
    D`Proporsjonale størrelser: $y=kx$, og forholdet $\frac{y}{x}$ er fast. Grafen går gjennom origo.`,
    D`Omvendt proporsjonale størrelser: $y=\frac{k}{x}$, og produktet $x\cdot y$ er fast.`,
    D`Stigningstallet er endringen i $y$ delt på endringen i $x$. Parallelle linjer har samme stigningstall.`,
    D`Finn $b$ ved å sette inn ett punkt. Kontroller med det andre.`,
    D`En lineær modell passer når endringen er like stor hver gang. Den gjelder bare så langt du har grunn til å tro det.`] }
]];
}
