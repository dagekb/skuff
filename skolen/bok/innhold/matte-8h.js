/* Matte 8, kapittel 8: Funksjoner. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
// Funksjon av rette linjestykker gjennom punktene
const knekk = p => x => { for (let i = 1; i < p.length; i++) if (x <= p[i][0] + 1e-9) { const [a, b] = p[i - 1], [c, d] = p[i]; return b + (d - b) * (x - a) / (c - a); } return p[p.length - 1][1]; };
const TEMP = [[8, 9], [10, 12], [12, 18], [14, 20], [16, 20], [18, 15], [20, 11]], KAR = [[0, 0], [8, 16], [11, 16], [12, 24], [24, 24], [25, 16], [31, 0]];
// De fire måtene å vise en funksjon på, med piler mellom
const FIRE = (() => { const boks = (x, y, t, f, i) => R(x, y, 184, 118, f, { r: 4, o: .35 }) + tx(x + 92, y + 22, t, { s: 16 }) + i; let s = L(194, 69, 226, 69, { pil: true }) + L(226, 52, 194, 52, { pil: true }) + L(194, 241, 226, 241, { pil: true }) + L(226, 224, 194, 224, { pil: true }) + L(94, 128, 94, 166, { pil: true }) + L(112, 166, 112, 128, { pil: true }) + L(310, 128, 310, 166, { pil: true }) + L(328, 166, 328, 128, { pil: true });
  s += boks(10, 10, "Situasjon", "bla", ["500 liter i en tank.", "20 liter renner ut", "hvert minutt."].map((t, i) => tx(102, 54 + i * 22, t, { s: 14.5 })).join(""));
  s += boks(226, 10, "Tabell", "gronn", [["x", 0, 1, 2, 3], ["y", 500, 480, 460, 440]].map((r, i) => r.map((v, j) => tx(244 + j * 37, 66 + i * 30, String(v), { s: 14.5 })).join("")).join("") + L(234, 75, 402, 75, { b: 1.4 }));
  s += boks(10, 168, "Graf", "oransje", L(40, 272, 180, 272, { pil: true, b: 2 }) + L(40, 276, 40, 196, { pil: true, b: 2 }) + L(40, 208, 152, 272, { f: "rod", b: 3 }));
  s += boks(226, 168, "Formel", "lilla", tx(318, 238, "y = 500 − 20x", { s: 18 })); return svg(420, 296, s, "Fire bokser: situasjon, tabell, graf og formel, med piler mellom dem", 520); })();
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Funksjoner", laer: [
    "Forklare hva en funksjon er, og lese en graf begge veier",
    "Tegne grafen til en lineær funksjon, og finne formelen til en linje",
    "Finne stigningen fra tekst, tabell, graf og to punkter",
    "Gå mellom situasjon, tabell, graf og formel",
    "Sammenligne to tilbud, og gi et råd som holder"],
  inn: [D`I uke 21 henger Jonatan et termometer på stolpen og leser det av annenhver time en hel lørdag. Kvelden etter ligger det sju tall på et ark. Tallene sier litt. Når Runa tegner dem inn i et rutenett og trekker strek mellom dem, sier de plutselig mye mer: når ovnene ble skrudd på, når folk kom, og når de gikk hjem.

    Dette kapitlet handler om størrelser som henger sammen, og om å velge den beste måten å vise det på.`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Hva er en funksjon?", ferd: ["m8-funksjon"], antall: [0, 0, 1, 1, 0], inn: [
      { f: graf({ x: [8, 20], y: [0, 24], stegY: 4, steg: 2, h: 250, b: 420, xnavn: "kl.", ynavn: "°C", f: [{ f: knekk(TEMP), farge: "rod" }], punkt: TEMP.map(([x, y]) => ({ x, y, farge: "rod" })) }), t: "Temperaturen i hallen en lørdag i uke 21." },
      D`Klokkeslettet bestemmer temperaturen. Spør du hvor varmt det var klokka 12, finnes det ett svar: 18 grader. Vi sier at temperaturen er en **funksjon** av klokkeslettet.

      Det vi velger eller kjenner, kaller vi ofte $x$, og det står bortover. Det som følger av det, kaller vi $y$, og det står oppover. Prisen for å leie hallen er en funksjon av antall timer. Arealet av et kvadrat er en funksjon av siden.`,
      { regel: D`$y$ er en **funksjon** av $x$ når hver verdi av $x$ gir **nøyaktig én** verdi av $y$.`, navn: "Funksjon" },
      D`Ordet «nøyaktig» er viktig, men det gjelder bare den ene veien. To ulike $x$ kan godt gi samme $y$. Det var 20 grader både klokka 14 og klokka 16. Det motsatte går ikke: Det kan ikke ha vært både 12 og 18 grader på stolpen klokka 12.`,
      { eks: D`Er dette funksjoner? a) Antall toaster → pris. b) Alder → høyde for elevene i en klasse. c) Tall → kvadratet av tallet.`, los: [
        D`**a)** Ja. Åtte toaster har én bestemt pris.`,
        D`**b)** Nei. To elever kan være 13 år og ha ulik høyde. Da gir samme $x$ to ulike $y$.`,
        D`**c)** Ja. 3 gir alltid 9. At også $-3$ gir 9, gjør ingenting.`] },
      D`### Les grafen begge veier
      - **Fra $x$ til $y$:** Hvor varmt var det klokka 10? Gå opp fra 10 til grafen, og bort til aksen: 12 grader. Det er alltid ett svar.
      - **Fra $y$ til $x$:** Når var det 15 grader? Gå bort fra 15 til grafen, og ned. Her treffer du *to* ganger: omtrent klokka 11 og klokka 18.

      Du kan også lese hvordan det endrer seg. Brattest opp er grafen mellom 10 og 12, for da ble det fort varmere. Mellom 14 og 16 er den vannrett. Det betyr ikke at termometeret sto stille, men at temperaturen gjorde det.`,
      { eks: D`Regelen for en funksjon er «gang med 4, og trekk fra 3». Hva er $y$ når $x=5$? Hva er $x$ når $y=25$?`, los: [
        D`Formelen er $y=4x-3$. For $x=5$: $y=20-3=17$.`,
        D`$y=25$ gir likningen $4x-3=25$. Da er $4x=28$ og $x=7$.`,
        D`Å gå fra $x$ til $y$ er å sette inn. Å gå fra $y$ til $x$ er å løse en likning.`] },
      D`### Hvilke verdier er mulige?
      Med $K=250t+400$ kan $t$ være 2,5, men ikke $-3$. Er $x$ antall toaster, kan $x$ bare være 0, 1, 2, 3 og så videre. Da er grafen egentlig en rekke punkter, ikke en strek. Mange trekker streken likevel for å se mønsteret, og det er greit så lenge du ikke leser av prisen for 3,4 toaster.`,
      { feil: D`Grafen viser hvor langt Emre er hjemmefra. Den går oppover, så han må ha syklet i oppoverbakke.`, rett: D`Grafen er ikke et bilde av veien. Den går oppover fordi *avstanden* blir større etter hvert som *tiden* går. Les alltid hva som står på aksene før du tolker formen.` },
      { tenk: D`Kan en graf som er en sirkel, vise en funksjon?`, svar: D`Nei. Gå opp fra et punkt på $x$-aksen midt under sirkelen. Du treffer sirkelen to ganger, så samme $x$ gir to $y$. En loddrett linje skal aldri treffe grafen til en funksjon mer enn én gang.` }
    ], oppg: [
      O(1, D`En funksjon har regelen $y=6x+2$. Fyll ut: Hva er $y$ når $x$ er 0, 1, 4 og 10?`, D`2, 8, 26 og 62`),
      O(1, abc(D`Hva er en funksjon av hva? Skriv en setning for hver.`, "prisen på bensin i tanken og antall liter", "hvor lang tid turen tar og hvor langt det er (med fast fart)"), svar("Prisen er en funksjon av antall liter.", "Tiden er en funksjon av avstanden.")),
      O(2, D`Bruk temperaturgrafen i starten av delkapitlet. Hvor varmt var det klokka 18? Når var det varmest? Omtrent hvor lenge var det over 12 grader?`, D`15 grader. Mellom klokka 14 og 16. Fra klokka 10 til omtrent halv åtte om kvelden, altså rundt 9 og en halv time.`),
      O(2, abc(D`Er $y$ en funksjon av $x$? Begrunn.`, "x: 1, 2, 3, 4. y: 5, 5, 5, 5", "x: 1, 2, 2, 3. y: 4, 5, 7, 8"), svar("Ja. Hver $x$ har én $y$. At alle er like, er lov.", "Nei. $x=2$ gir både 5 og 7.")),
      O(3, D`Skriv opp hvilke verdier $x$ kan ha: $x$ er antall minutter siden en tank på 60 liter begynte å tømmes med 5 liter i minuttet, og $y$ er vannet som er igjen.`, D`Alle tall fra og med 0 til og med 12: $0\leq x\leq 12$. Etter 12 minutter er tanken tom.`),
      O(4, D`Grafen viser vannhøyden i et badekar i centimeter. Tiden er i minutter. Fortell historien, og ta med minst fem ting som skjer.`, D`Vannet fylles i 8 minutter, til 16 cm. Kranen skrus av, og ingenting skjer på 3 minutter. Så setter noen seg oppi, og vannet stiger til 24 cm. Etter 12 minutter i badet reiser personen seg, og vannet synker til 16 cm igjen. Til slutt tas proppen ut, og karet er tomt etter 6 minutter.`, { bred: true, f: graf({ x: [0, 36], y: [0, 28], stegY: 4, steg: 4, h: 230, b: 420, xnavn: "min", ynavn: "cm", f: [{ f: knekk(KAR), farge: "bla", til: 31 }] }) }),
      O(4, D`Tegn en graf som viser høyden på et flagg over bakken mens det heises. Tegn en for en som drar jevnt i tauet, og en for en som drar i rykk. Forklar forskjellen.`, D`Jevnt: en rett linje oppover og så vannrett. I rykk: en trapp med korte, bratte stykker (drar) og vannrette stykker (flytter hendene).`),
      O(5, D`Finn på en situasjon der $y$ er en funksjon av $x$, men $x$ ikke er en funksjon av $y$. Forklar hvorfor.`, D`For eksempel temperaturen i hallen: Hvert klokkeslett har én temperatur, men 15 grader hører til to klokkeslett. Eller kvadratet av et tall: 9 kommer fra både 3 og $-3$.`)
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Lineære funksjoner", ferd: ["m8-linear"], antall: [1, 1, 0, 1, 0], inn: [
      D`Prisen for hallen er $K=250t+400$. Lag en tabell, sett hvert par inn som et punkt, og se hva som skjer.`,
      { tab: [["t", "0", "1", "2", "3", "4"], ["K", "400", "650", "900", "1150", "1400"]] },
      { f: graf({ x: [0, 6], y: [0, 2000], stegY: 500, h: 180, b: 420, xnavn: "timer", ynavn: "kr", f: [{ f: x => 250 * x + 400, farge: "bla" }], punkt: [0, 1, 2, 3, 4].map(x => ({ x, y: 250 * x + 400, farge: "bla" })) }), t: "Punktene ligger på en rett linje." },
      D`Punktene ligger på en rett linje, og det er ingen tilfeldighet. For hver time bortover går vi like mye opp, 250 kr, hver eneste gang. Når trinnene er like, blir trappa rett. En slik funksjon kalles **lineær**.`,
      { regel: D`En **lineær funksjon** kan skrives

        $$y=ax+b$$

        - $b$ er **konstantleddet**. Det er verdien når $x=0$, og der krysser linja $y$-aksen.
        - $a$ er **stigningstallet**. Så mye endrer $y$ seg når $x$ øker med 1.`, navn: "Lineær funksjon" },
      { rad: [{ f: graf({ x: [-3, 3], y: [-4, 6], b: 270, h: 262, f: [{ f: x => 2 * x + 3 }, { f: x => 2 * x }, { f: x => 2 * x - 3 }] }), t: D`Samme $a=2$, og $b$ er 3, 0 og $-3$.` }, { f: graf({ x: [-3, 3], y: [-4, 6], b: 270, h: 262, f: [{ f: x => 2 * x + 1 }, { f: x => .5 * x + 1 }, { f: x => -x + 1 }] }), t: D`Samme $b=1$, og $a$ er 2, $0,5$ og $-1$.` }], t: "Endrer du b, flyttes linja opp eller ned. Endrer du a, blir den brattere eller slakere. Er a negativ, går den nedover." },
      { eks: D`Ligger punktet $(4,\,9)$ på linja $y=3x-2$?`, los: [
        D`Punktet har $x=4$ og $y=9$. Sett inn $x$: $3\cdot 4-2=10$.`,
        D`Linja er på 10, ikke på 9. Punktet ligger rett *under* linja.`] },
      { eks: D`Hvor krysser linja $y=-3x+12$ de to aksene?`, los: [
        D`$y$-aksen: Der er $x=0$, og da er $y=12$. Punktet er $(0,\,12)$.`,
        D`$x$-aksen: Der er $y=0$. Løs $-3x+12=0$, som gir $x=4$. Punktet er $(4,\,0)$.`] },
      { eks: D`Tegn grafen til $y=2x-1$ uten å lage en hel tabell.`, f: graf({ x: [-3, 4], y: [-3, 6], b: 330, h: 250, f: [{ f: x => 2 * x - 1, farge: "bla" }], punkt: [{ x: 0, y: -1, farge: "rod" }, { x: 1, y: 1, farge: "rod" }, { x: 3, y: 5, farge: "gronn" }], linje: [{ x1: 0, y1: -1, x2: 1, y2: -1, farge: "oransje" }, { x1: 1, y1: -1, x2: 1, y2: 1, farge: "oransje" }] }), los: [
        D`$b=-1$: Sett et punkt der linja krysser $y$-aksen, i $(0,\,-1)$.`,
        D`$a=2$: Gå 1 til høyre og 2 opp. Da er du i $(1,\,1)$.`,
        D`Trekk linja gjennom dem. **Kontroll med et tredje punkt:** $x=3$ gir $y=5$, og $(3,\,5)$ ligger på linja.`] },
      D`### Når tallene er store, små eller brøker
      Er stigningstallet en brøk, slipper du å gå 1 bortover. I $y=\frac{2}{3}x+1$ går linja 2 opp når du går 3 bort, for $3\cdot\frac{2}{3}=2$. Slik treffer du hjørnene i rutenettet, og tegningen blir nøyaktig.

      Er tallene store, må du velge en skala før du begynner. For prisen på hallen passer det dårlig med én rute per krone. Finn den største verdien du trenger, og del den på hvor mange ruter du har. 2000 kr på åtte ruter gir 250 kr per rute. Skalaen kan være ulik på de to aksene, men den må være jevn hele veien langs hver av dem.

      Tegn alltid minst tre punkter. To punkter ligger *alltid* på en rett linje, også når det ene er regnet feil. Det tredje avslører deg.`,
      { feil: D`$y=3-2x$ har stigningstallet 3, for det står først.`, rett: D`Stigningstallet er tallet som er ganget med $x$. $y=3-2x$ er det samme som $y=-2x+3$. Linja krysser $y$-aksen i 3 og går 2 *ned* for hvert steg bortover.` }
    ], oppg: [
      O(1, abc(D`Skriv stigningstallet og konstantleddet.`, "$y=4x+7$", "$y=x-5$", "$y=10-3x$"), svar("$a=4$, $b=7$", "$a=1$, $b=-5$", "$a=-3$, $b=10$")),
      O(1, D`Lag en tabell for $y=3x-2$ med $x$ lik $-1$, 0, 1, 2 og 3.`, D`$-5$, $-2$, 1, 4 og 7`),
      O(2, D`Tegn $y=x+2$ og $y=-x+4$ i det samme koordinatsystemet. Hvor møtes de? Kontroller punktet i begge formlene.`, D`I $(1,\,3)$: $1+2=3$ og $-1+4=3$.`),
      O(2, D`En funksjon er lineær. Fyll ut det som mangler: x: 0, 1, 2, 3, 4 og y: 7, 11, ?, ?, 23. Skriv formelen.`, D`15 og 19. $y=4x+7$.`),
      O(3, D`Finn formelen til hver av de tre linjene.`, D`Blå: $y=x+1$. Oransje: $y=-2x+3$. Grønn: $y=\frac{1}{2}x-2$.`, { bred: true, f: graf({ x: [-4, 5], y: [-5, 5], b: 360, h: 380, f: [{ f: x => x + 1, farge: "bla" }, { f: x => -2 * x + 3, farge: "oransje" }, { f: x => .5 * x - 2, farge: "gronn" }] }) }),
      O(3, D`Linja $y=ax+2$ går gjennom punktet $(3,\,14)$. Finn $a$.`, D`$3a+2=14$ gir $a=4$.`),
      O(4, D`Tre av disse punktene ligger på samme rette linje: $A(0,\,5)$, $\;B(2,\,9)$, $\;C(3,\,12)$, $\;D(5,\,15)$. Hvilket punkt er det som ikke passer? Finn formelen til linja.`, D`$C$. Fra $A$ til $B$ og fra $A$ til $D$ stiger linja 2 per steg, så $y=2x+5$. For $x=3$ gir den 11, ikke 12.`),
      O(5, D`En linje går gjennom $(0,\,6)$ og krysser $x$-aksen der $x=4$. Finn formelen. Finn så formelen til en linje som krysser $x$-aksen i det samme punktet, men som synker dobbelt så bratt. Hvor krysser den $y$-aksen?`, D`Linja synker 6 når $x$ øker med 4, så stigningstallet er $\frac{-6}{4}=-1,5$ og formelen $y=-1,5x+6$. Den andre har stigningstall $-3$. $0=-3\cdot 4+b$ gir $b=12$, altså $y=-3x+12$. Den krysser $y$-aksen i $(0,\,12)$.`),
      O(5, D`Lag formlene til fire linjer som til sammen lager en firkant rundt punktet $(0,\,0)$. Bruk minst to ulike stigningstall. Hva må være likt for at to av sidene skal være parallelle?`, D`For eksempel $y=x+3$, $\;y=x-3$, $\;y=-x+3$ og $y=-x-3$. Parallelle linjer har samme stigningstall. (Firkanten er et kvadrat som står på spissen.)`)
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Stigning betyr «per»", ferd: ["m8-stigning"], antall: [0, 1, 1, 0, 1], inn: [
      D`250 kroner *per* time. 270 kroner *per* uke. 6 nye medlemmer *per* uke. Hver gang du møter ordet **per**, har du et stigningstall. Det forteller hvor mye $y$ endrer seg for hver *ene* $x$.

      Stigningstallet kan gjemme seg på mange steder. Regnestykket er det samme overalt: endringen i $y$ delt på endringen i $x$.`,
      { regel: D`$$a=\frac{\text{endring i }y}{\text{endring i }x}$$

        Øker $y$, er stigningstallet positivt. Minker $y$, er det negativt. Står $y$ stille, er det null.`, navn: "Stigningstallet" },
      { eks: D`**Fra en tabell.** Et trykkeri har denne prislisten. Hva koster hver plakat, og hva er den faste prisen?`, f: tabell([["Plakater", "20", "40", "60", "80"], ["Kroner", "560", "760", "960", "1160"]]), los: [
        D`$x$ øker med 20 om gangen, og $y$ med 200. Stigningstallet er $\frac{200}{20}=10$ kr per plakat.`,
        D`20 plakater koster $20\cdot 10=200$ kr i tillegg til det faste. Det faste er $560-200=360$ kr.`,
        D`Formelen er $y=10x+360$. Kontroll: $10\cdot 80+360=1160$.`] },
      { eks: D`**Fra to punkter.** Hallen hadde 60 medlemmer i uke 4, 96 i uke 10 og 120 i uke 20. Hvor mange kom til per uke?`, f: graf({ x: [0, 24], y: [0, 140], stegY: 20, steg: 4, h: 260, b: 420, xnavn: "uke", ynavn: "", f: [{ f: knekk([[4, 60], [10, 96], [20, 120]]), fra: 4, til: 20, farge: "bla" }], punkt: [{ x: 4, y: 60, farge: "rod" }, { x: 10, y: 96, farge: "rod" }, { x: 20, y: 120, farge: "rod" }], linje: [{ x1: 4, y1: 60, x2: 10, y2: 60, farge: "oransje", stiplet: true }, { x1: 10, y1: 60, x2: 10, y2: 96, farge: "oransje", stiplet: true }] }), los: [
        D`Fra uke 4 til uke 10: $\frac{96-60}{10-4}=\frac{36}{6}=6$ medlemmer per uke.`,
        D`Fra uke 10 til uke 20: $\frac{120-96}{20-10}=\frac{24}{10}=2,4$ medlemmer per uke.`,
        D`Stigningen er ikke den samme. Medlemstallet er altså *ikke* en lineær funksjon av tiden. Det vokser fortsatt, men stadig saktere.`] },
      { feil: D`3 timer koster 330 kr, og 5 timer koster 530 kr. Da er stigningstallet 200.`, rett: D`200 kr er for *to* timer. Del på endringen i $x$ også: $\frac{530-330}{5-3}=\frac{200}{2}=100$ kr per time.` },
      D`### Når det blir mindre
      Ved starten av hallåret satte Idris av 10 800 kr til lyset. Hver uke går det 270 kr. Da er det som er igjen, en lineær funksjon med negativt stigningstall: $y=-270x+10\,800$. Etter 10 uker er det $10\,800-2700=8100$ kr igjen. Når er det tomt? $-270x+10\,800=0$ gir $x=40$. Akkurat da er hallåret slutt.`,
      { eks: D`**Fra en graf til en setning.** Bensinen i en bil er gitt ved $y=-0,6x+45$, der $x$ er antall mil og $y$ er liter. Hva betyr tallene, og hvor langt kommer bilen?`, los: [
        D`45 er antall liter ved start. $-0,6$ betyr at bilen bruker 0,6 liter per mil.`,
        D`Tanken er tom når $-0,6x+45=0$, altså når $x=\frac{45}{0,6}=75$ mil.`,
        D`Ingen kjører til det er helt tomt, så i praksis bør du fylle en god stund før.`] },
      { tenk: D`To biler kjører fra samme sted. I et koordinatsystem med tid bortover og avstand oppover er den ene grafen brattere. Hva vet du da? Og hva hvis den ene grafen er en kurve som blir brattere og brattere?`, svar: D`Den bratteste grafen hører til bilen med størst fart, for stigningstallet er kilometer per time. En kurve som blir brattere, betyr at farten øker.` }
    ], oppg: [
      O(1, abc(D`Hva er stigningstallet? Ta med enhet.`, "Et tre vokser 40 cm i året.", "Et lys brenner ned 3 cm i timen.", "En bil står parkert. ($y$ er avstanden hjemmefra.)"), svar("40 cm per år", "$-3$ cm per time", "0 km per time")),
      O(1, D`I en tabell er $x$: 0, 1, 2, 3 og $y$: 50, 62, 74, 86. Finn stigningstallet og formelen.`, D`$a=12$ og $y=12x+50$.`),
      O(2, D`En tank har 90 liter etter 2 minutter og 150 liter etter 5 minutter. Hvor mye renner inn per minutt? Hvor mye var det i tanken ved start?`, D`$\frac{60}{3}=20$ liter per minutt. Ved start: $90-40=50$ liter.`),
      O(3, D`Finn formelen for den rette linja gjennom $(2,\,11)$ og $(6,\,23)$.`, D`$a=\frac{12}{4}=3$. $11=3\cdot 2+b$ gir $b=5$. $y=3x+5$.`),
      O(4, D`Tre stearinlys tennes samtidig. A: $y=30-2x$. B: $y=24-1,5x$. C: $y=20-x$. $x$ er timer, og $y$ er centimeter. Hvilket er lengst ved start, hvilket brenner fortest, og hvilket varer lengst?`, D`A er lengst (30 cm) og brenner fortest (2 cm per time). A varer 15 timer, B 16 timer og C 20 timer, så C varer lengst.`),
      O(4, D`Trappetrinnene i en trapp er 17 cm høye og 28 cm dype. En rullestolrampe skal stige høyst 1 cm for hver 15. centimeter bortover. Hva er stigningstallet i trappa og i rampa? Hvor lang må rampa være bortover for å komme like høyt som fem trappetrinn?`, D`Trappa: $\frac{17}{28}\approx 0,61$. Rampa: høyst $\frac{1}{15}\approx 0,067$. Fem trinn er 85 cm, så rampa må være minst $85\cdot 15=1275$ cm, altså 12,75 m.`),
      O(5, D`Gjennomsnittsfarten er stigningen mellom to punkter. En løper bruker 10 minutter på de første 2 kilometerne og 15 minutter på de neste 2. Regn ut farten i km/t på hver del og på hele løpet. Hvorfor blir svaret på det siste ikke midt mellom de to første?`, D`12 km/t og 8 km/t. Hele løpet: 4 km på 25 minutter er 9,6 km/t. Løperen brukte lengre *tid* på den langsomme delen, så den teller mer. Midt mellom hadde vært 10.`)
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Fire måter å vise det samme på", ferd: ["m8-representasjoner"], antall: [0, 0, 1, 1, 0], inn: [
      D`Den samme funksjonen kan vises som en situasjon, en tabell, en graf og en formel. Ingen av dem er den riktige. De er gode til hver sin ting, og ofte får du én av dem og trenger en annen. En kunde gir deg situasjonen. En maskin vil ha formelen. Den som skal bestemme noe, vil helst se grafen.`,
      { tab: [["Måte", "God til"], ["Situasjon", "å fortelle hva tallene betyr"], ["Tabell", "å slå opp bestemte verdier, og oppdage mønster"], ["Graf", "å se hele utviklingen, og sammenligne"], ["Formel", "å regne ut hva som helst, også langt fram"]] },
      { f: FIRE, t: "Du skal kunne gå fra hver av dem til hver av de andre." },
      { eks: D`**Fra tabell til formel.** Er dette lineære funksjoner? Finn i så fall formelen.`, f: tabell([["x", "0", "1", "2", "3"], ["A", "80", "65", "50", "35"], ["B", "3", "6", "12", "24"]]), los: [
        D`A minker med 15 hver gang: $a=-15$. Startverdien er 80: $b=80$. Formelen er $y=-15x+80$.`,
        D`B øker med 3, 6 og 12. Økningen er ikke den samme, så B er ikke lineær. (Tallene dobles hver gang, som papirlagene i kapittel 2.)`] },
      { eks: D`**Fra graf til formel og situasjon.** Finn formelen til grafen, og finn på noe den kan handle om.`, f: graf({ x: [0, 8], y: [0, 180], stegY: 20, h: 270, b: 380, f: [{ f: x => 15 * x + 45, farge: "bla" }], punkt: [{ x: 1, y: 60, farge: "rod" }, { x: 5, y: 120, farge: "rod" }] }), los: [
        D`Skjæringen med $y$-aksen ligger mellom to rutelinjer, og er vanskelig å lese nøyaktig. Bruk heller punkter der grafen treffer et hjørne: $(1,\,60)$ og $(5,\,120)$.`,
        D`$a=\frac{120-60}{5-1}=\frac{60}{4}=15$.`,
        D`Ett steg til venstre for $(1,\,60)$ er vi 15 lavere: $b=45$. Formelen er $y=15x+45$.`,
        D`For eksempel: En utleier av sykler tar 45 kr for hjelm og 15 kr per kvarter.`] },
      D`### Tabell og graf i regneark
      I et regneark slipper du å regne ut hver rute. Skriv $x$-verdiene i kolonne A, og formelen én gang i kolonne B. Kopier den nedover, så følger cellenavnet med.`,
      { f: ark([["x (minutter)", "y (liter)"], ["0", "=500-20*A2"], ["1", "=500-20*A3"], ["2", "=500-20*A4"], ["3", "=500-20*A5"]], ["B2"]), t: "Rutene i kolonne B viser 500, 480, 460 og 440. Marker begge kolonnene og velg punktdiagram, så har du grafen." },
      D`Legg merke til at formelen i B3 ikke er den samme som i B2, men den *gjør* det samme: Den ser alltid på ruta til venstre for seg selv.

      Regnearket er også den raskeste måten å undersøke hva som skjer hvis noe endres. Bytt 20 med 25 i alle rutene, og se hvor mye fortere tanken blir tom.`,
      { feil: D`Punktene (0, 400), (1, 650) og (3, 1150) ligger på linje, men i mitt diagram får grafen en knekk.`, rett: D`Da har du trolig skrevet 0, 1, 3 med like stor avstand på $x$-aksen. På en tallinje må avstanden fra 1 til 3 være dobbelt så lang som fra 0 til 1. I regneark skjer det samme hvis du velger linjediagram i stedet for punktdiagram.` }
    ], oppg: [
      O(1, D`Skriv formelen: En T-skjorte koster 80 kr å trykke, og det koster 200 kr å komme i gang. $x$ er antall skjorter.`, D`$y=80x+200$`),
      O(2, D`Lag en tabell og en graf til situasjonen: Lea har 600 kr og bruker 75 kr hver uke. Når er pengene brukt opp?`, D`$y=-75x+600$. x: 0, 2, 4, 6, 8 gir y: 600, 450, 300, 150, 0. Etter 8 uker er de brukt opp.`),
      O(2, D`En graf starter i $(0,\,20)$ og går gjennom $(4,\,60)$. Skriv formelen og en situasjon som passer.`, D`$y=10x+20$. For eksempel et tre som er 20 cm høyt, og som vokser 10 cm i måneden.`),
      O(3, D`En tabell viser $x$: 2, 4, 6 og $y$: 19, 27, 35. Finn formelen, og regn ut $y$ når $x=100$. Hvorfor er formelen bedre enn grafen til dette?`, D`$a=\frac{8}{2}=4$ og $b=19-8=11$. $y=4x+11$ gir 411. En graf som rekker til 100, må være svært stor for å kunne leses nøyaktig.`),
      O(4, D`Regnearket skal vise hva det koster å leie hallen. Hvilken formel skal stå i B2 for at den kan kopieres nedover? Hva viser B5? Hva må endres hvis timeprisen settes til 280?`, D`=250*A2+400. B5 viser $250\cdot 4+400=1400$. 250 må byttes med 280 i B2, og så må formelen kopieres på nytt.`, { f: ark([["Timer", "Pris"], ["1", "?"], ["2", ""], ["3", ""], ["4", "?"]]) }),
      O(4, abc(D`Hvilken måte å vise funksjonen på ville du valgt? Begrunn.`, "Du skal fortelle kommunen hvordan medlemstallet har utviklet seg.", "Du skal henge opp en prisliste i døra.", "Du skal programmere en billettautomat."), svar("Graf, for da ses utviklingen på et øyeblikk.", "Tabell, for folk vil slå opp sitt eget antall timer.", "Formel, for automaten må kunne regne ut alle tilfeller.")),
      O(5, D`Lag en oppgave der én opplysning er gitt som tekst, én som tabell og én som graf, og der alle tre trengs for å finne svaret. Skriv fasit.`, D`Åpen oppgave. For eksempel: Teksten gir det faste beløpet, tabellen gir prisen per stykk, og grafen viser hvor mange som kommer hver dag. Spørsmålet er hva en bestemt dag koster.`)
    ] },
/* ---------------------------------------------------------------- 8E */
  { navn: "Hva lønner seg?", ferd: ["m8-sammenlikne"], antall: [1, 0, 1, 0, 0], inn: [
      D`Gjengen vil ha kinokvelder. De kan leie en projektor for 300 kr per kveld, eller kjøpe en brukt for 2100 kr og regne 50 kr per kveld i slitasje. Hva er billigst?

      Det finnes ikke ett svar. Det kommer an på hvor mange kvelder det blir. Blir det bare én, er det tåpelig å kjøpe. Blir det femti, er det tåpelig å leie. Et sted imellom snur det, og det er det stedet vi leter etter. La $x$ være antall kvelder. Å leie koster $y=300x$, og å kjøpe koster $y=50x+2100$.`,
      { f: graf({ x: [0, 14], y: [0, 4000], stegY: 500, steg: 2, h: 290, b: 420, xnavn: "kvelder", ynavn: "kr", f: [{ f: x => 300 * x, farge: "bla", navn: "leie", navnX: 4.6, ved: 1 }, { f: x => 50 * x + 2100, farge: "oransje", navn: "kjøpe", navnX: 11.6, ved: -1 }], punkt: [{ x: 8.4, y: 2520, farge: "rod" }] }), t: "Den nederste linja er billigst. Der linjene krysser, koster det like mye." },
      { eks: D`Finn ut nøyaktig når det lønner seg å kjøpe.`, los: [
        D`Prisene er like når $300x=50x+2100$. Det gir $250x=2100$ og $x=8,4$.`,
        D`Antall kvelder er et helt tall, så de koster aldri nøyaktig det samme. Prøv på hver side: 8 kvelder koster 2400 kr å leie og 2500 kr å kjøpe. 9 kvelder koster 2700 og 2550.`,
        D`**Rådet:** Lei hvis det blir høyst 8 kvelder. Kjøp hvis det blir 9 eller flere.`] },
      { regel: D`1. Lag en formel for hvert tilbud. Bruk samme bokstav til samme ting.
        2. Tegn begge grafene, eller lag en tabell, så du ser omtrent hvor de krysser.
        3. Sett formlene lik hverandre, og løs likningen.
        4. Gi et råd som gjelder på begge sider av krysningspunktet.`, navn: "Å sammenligne to tilbud" },
      D`### Skal vi bytte lampene?
      I uke 22 kommer Idris med et forslag. De 48 gamle lampene kan byttes med LED-lamper, som gir like mye lys med halvparten av strømmen. Det koster 300 kr per lampe, altså 14 400 kr. Til gjengjeld går strømutgiftene ned fra 270 til 135 kr i uka.`,
      { eks: D`Når har LED-lampene tjent inn det de kostet?`, f: graf({ x: [0, 160], y: [0, 45000], stegY: 5000, steg: 20, h: 290, b: 420, xnavn: "uker", ynavn: "kr", f: [{ f: x => 270 * x, farge: "rod", navn: "gamle", navnX: 138, ved: 1 }, { f: x => 135 * x + 14400, farge: "gronn", navn: "LED", navnX: 46, ved: 1 }] }), los: [
        D`Gamle lamper: $y=270x$. LED: $y=135x+14\,400$.`,
        D`$270x=135x+14\,400$ gir $135x=14\,400$ og $x\approx 106,7$ uker.`,
        D`Et hallår er 40 uker. $106,7:40\approx 2,7$. Lampene lønner seg først godt ute i det *tredje* hallåret.`] },
      D`«Avtalen vår gjelder i ett», sier Jonatan. For kommunen, som eier huset, er lampene kanskje et godt kjøp. For gjengen er de det ikke. Idris krysser dem ut. Det samme regnestykket kan gi to ulike råd, for det kommer an på hvor langt fram man kan se.`,
      { feil: D`Tilbud A har lavest pris per time, så A er billigst.`, rett: D`Lavest pris per time betyr at linja er *slakest*. Den kan likevel starte høyt. A blir billigst til slutt, men bare hvis du bruker nok timer til å tjene inn det faste beløpet.` }
    ], oppg: [
      O(1, D`Firma A tar 200 kr fast og 50 kr per time. Firma B tar 90 kr per time. Hva er billigst for 2 timer, og for 10 timer?`, D`2 timer: A 300 kr og B 180 kr, så B. 10 timer: A 700 kr og B 900 kr, så A.`),
      O(2, D`Når koster de to firmaene i oppgaven over like mye? Skriv et råd med ord.`.replace("de to firmaene i oppgaven over", "et firma som tar 200 kr fast og 50 kr per time, og et som tar 90 kr per time,"), D`$50x+200=90x$ gir $x=5$. Under 5 timer er det uten fast beløp billigst, over 5 timer er det andre billigst. Ved 5 timer koster begge 450 kr.`),
      O(2, D`To firmaer leier ut verktøy til prisene $y=20x+500$ og $y=70x$, der $x$ er antall timer. En elev løser $20x+500=70x$, får $x=10$ og skriver: «Begge koster 10 kr.» Hva er galt? Skriv svaret riktig, og gi et råd.`, D`$x$ er timer, ikke kroner. Ved 10 timer koster begge 700 kr. Leier du i færre timer, er det uten fast beløp billigst. Leier du lenger, er det andre billigst.`),
      O(3, D`Tre mobilabonnementer: A koster 149 kr og 20 kr per GB. B koster 229 kr og 10 kr per GB. C koster 349 kr uansett. Hvilket er billigst for 5 GB, for 10 GB og for 15 GB?`, D`5 GB: A 249, B 279, C 349. A er billigst. 10 GB: A 349, B 329, C 349. B er billigst. 15 GB: A 449, B 379, C 349. C er billigst.`),
      O(3, D`Oskar er 40 meter foran Nora i et løp. Oskar løper 5 meter i sekundet, og Nora 6,6. Når tar hun ham igjen? Hvor langt har Nora løpt da?`, D`$6,6x=5x+40$ gir $x=25$ sekunder. Nora har løpt 165 meter.`),
      O(4, D`Lag formler for to tilbud som koster like mye ved akkurat 12 enheter, der det ene ikke har noe fast beløp.`, D`For eksempel $y=30x$ og $y=20x+120$. Begge er 360 ved 12. Forskjellen i pris per enhet, ganget med 12, må være lik det faste beløpet.`),
      O(4, D`Hvor lenge ville LED-lampene brukt på å tjene seg inn hvis strømmen kostet dobbelt så mye? Hva hvis hallen var åpen 60 timer i uka i stedet for 30, men strømprisen var som før? Kommenter.`, D`Dobbel strømpris gir 540 mot 270 kr i uka, og $\frac{14\,400}{270}\approx 53,3$ uker. Dobbel åpningstid gir nøyaktig det samme. Jo mer strøm man bruker, og jo dyrere den er, desto raskere lønner sparing seg.`),
      O(5, D`En kamerat skal velge mellom å kjøpe en brukt sykkel for 2500 kr eller å fortsette med buss for 40 kr per dag. Lag en modell. Hvilke opplysninger mangler, hva vil du anta, og hva blir rådet ditt?`, D`Åpen oppgave. Med bare disse tallene lønner sykkelen seg etter $\frac{2500}{40}=62,5$, altså fra 63 dager. Reparasjoner, månedskort på bussen, vinterføre, hva sykkelen kan selges for, og tid hører også hjemme i vurderingen.`)
    ] },
/* ---------------------------------------------------------------- 8F */
  { navn: "Test deg selv", km: "KM13302 KM13306", inn: [
      D`### Hvor mange blir vi?
      Regnestykket fra uke 12 henger fortsatt på veggen: Med 191 medlemmer går budsjettet opp uten at de må kutte noe. Nå er det uke 22, og Marte vil vite om de kommer dit i tide.`,
      { eks: D`Medlemstallet økte fra 96 i uke 10 til 120 i uke 20. Anta at det fortsetter å øke like mye per uke. Lag en modell. Hvor mange medlemmer gir den i uke 38, og når blir de 191?`, f: graf({ x: [0, 56], y: [0, 240], stegY: 40, steg: 8, h: 260, b: 420, xnavn: "uke", ynavn: "", f: [{ f: x => 2.4 * x + 72, fra: 10, til: 53, farge: "bla" }], punkt: [{ x: 4, y: 60, farge: "rod" }, { x: 10, y: 96, farge: "rod" }, { x: 20, y: 120, farge: "rod" }], linje: [{ x1: 38, y1: 0, x2: 38, y2: 163.2, farge: "graa", stiplet: true }, { x1: 0, y1: 191, x2: 49.6, y2: 191, farge: "oransje", stiplet: true }] }), los: [
        D`Stigningstallet er $\frac{120-96}{20-10}=2,4$ medlemmer per uke.`,
        D`$120=2,4\cdot 20+b$ gir $b=72$. Modellen er $y=2,4x+72$.`,
        D`Uke 38: $2,4\cdot 38+72=163,2$, altså omtrent 163 medlemmer.`,
        D`191 medlemmer: $2,4x+72=191$ gir $x\approx 49,6$. Det er nesten ti uker etter at hallåret er slutt.`] },
      D`Er modellen god? Den passer ikke med uke 4, for da gir den $2,4\cdot 4+72=81,6$, mens de bare var 60. Den kan heller ikke gjelde i det uendelige, for skolen har bare 240 elever. Og folk slutter også, selv om nesten ingen har gjort det til nå. En rett linje er en *antakelse*, og den blir dårligere jo lenger ut du går. Trolig er 163 et høyt anslag, siden veksten alt har bremset én gang.

      Kunne de brukt punktene fra uke 4 og uke 20 i stedet? Da blir stigningen $\frac{120-60}{20-4}=3,75$ medlemmer per uke, og modellen lover omtrent 187 medlemmer i uke 38. Det høres mye bedre ut. Men den modellen treffer dårlig midt i, for i uke 10 gir den bare 82 eller 83, og da var de alt 96. Marte ble glad i ti sekunder, til Jonatan pekte på feilen. Du kan nesten alltid finne to punkter som gir det svaret du ønsker deg. Da er det fristende å slutte å lete, nettopp når du burde fortsette. Derfor må du kunne begrunne valget *før* du ser hva det fører til.

      «Så vi klarer det ikke med flere medlemmer», sier Runa.

      «Ikke *bare* med det», sier Idris. «Men en krone vi ikke bruker, er like god som en krone vi tjener.» Han skriver «36 000» på tavla og tegner en pil nedover fra tallet. Så ser de opp på lampene, alle fire.

      ### Når du skal lage en modell
      - Velg to punkter du stoler på, og finn stigningen.
      - Test modellen på et punkt du *ikke* brukte.
      - Si hvor den gjelder, og hvor den ikke gjelder.
      - Skriv svaret med passe mange sifre. «163,2 medlemmer» høres nøyaktig ut, men er det ikke.`
    ], oppg: [
      O(1, D`Finn $y$ når $x=6$ og $y=-2x+20$. Finn også $x$ når $y=0$.`, D`$y=8$, og $x=10$.`),
      O(1, D`Skriv formelen til linja som krysser $y$-aksen i 7 og synker med 3 for hvert steg til høyre.`, D`$y=-3x+7$`),
      O(2, D`En sparkesykkel koster 12 kr å låse opp og 3 kr per minutt. Lag formel, tabell for 0, 5, 10 og 15 minutter, og graf. Hvor lenge kan du kjøre for 100 kr?`, D`$y=3x+12$. 12, 27, 42 og 57 kr. $3x+12\leq 100$ gir $x\leq 29,3$, altså 29 minutter.`),
      O(2, D`Er $y$ en lineær funksjon av $x$? x: 1, 3, 5, 9 og y: 10, 16, 22, 34. Pass på at $x$ ikke øker like mye hver gang.`, D`Ja. $\frac{6}{2}=3$, $\;\frac{6}{2}=3$ og $\frac{12}{4}=3$. Formelen er $y=3x+7$.`),
      O(3, D`Grafen viser avstanden hjem for Idris, som sykler fra hallen. Hvor langt er det hjem? Hvor lenge sto han stille? Når syklet han fortest, og hva var farten i km/t?`, D`4 km. Han sto stille i 5 minutter. Fortest var han på den siste delen: 2 km på 8 minutter er 15 km/t. (På den første delen: 2 km på 10 minutter, 12 km/t.)`, { bred: true, f: graf({ x: [0, 24], y: [0, 5], steg: 2, stegY: 1, h: 220, b: 400, xnavn: "min", ynavn: "km", f: [{ f: knekk([[0, 4], [10, 2], [15, 2], [23, 0]]), til: 23, farge: "bla" }] }) }),
      O(3, D`Kontroller påstanden: «Linja gjennom $(1,\,5)$ og $(4,\,14)$ går også gjennom $(10,\,32)$.»`, D`$a=\frac{9}{3}=3$ og $b=2$. $3\cdot 10+2=32$. Påstanden stemmer.`),
      O(4, D`Et treningssenter har to avtaler. A: 299 kr per måned uten binding. B: 199 kr per måned, men du må betale 1200 kr i innmelding. Hvor lenge må du være medlem for at B skal lønne seg? Hva ville du spurt om før du bestemte deg?`, D`$299x=199x+1200$ gir $x=12$. B lønner seg når du er medlem i mer enn 12 måneder. Spør for eksempel om bindingstid, og om du kan få igjen penger hvis du flytter.`),
      O(4, D`En elev tegner grafen til $y=0,5x+3$ og får en linje som er brattere enn $y=2x$. Hva kan ha gått galt?`, D`Hen kan ha gått 2 opp for hvert steg bort (blandet $\frac{1}{2}$ og 2), eller ha brukt ulik skala på aksene uten å tenke på det. Riktig er 1 opp for hvert andre steg bort.`),
      O(5, D`Modellen $y=2,4x+72$ ga 163 medlemmer i uke 38. Lag en annen modell som også passer med tallene, men som gir et lavere tall. Hvordan ville du argumentert for at din er bedre?`, D`For eksempel kan veksten halveres hver tiende uke: 24 nye fra uke 10 til 20, 12 fra 20 til 30 og omtrent 5 fra 30 til 38. Det gir rundt 137. Argumentet er at veksten alt har gått fra 6 til 2,4 per uke, og at det blir færre elever igjen som ikke er med.`),
      O(5, D`To linjer har formlene $y=ax+b$ og $y=cx+d$. Hva må gjelde for $a$, $b$, $c$ og $d$ hvis linjene aldri skal møtes? Og hvis de skal ligge oppå hverandre? Koble svaret til likninger uten løsning.`, D`De møtes aldri når $a=c$ og $b\neq d$ (parallelle). De faller sammen når $a=c$ og $b=d$. Setter vi $ax+b=ax+d$, forsvinner $x$, og vi står igjen med $b=d$: usant i det første tilfellet, alltid sant i det andre.`)
    ] }
  ],
  samf: graf({ x: [0, 6], y: [0, 500], stegY: 100, h: 250, b: 440, xnavn: "timer", ynavn: "kr", f: [{ f: x => 50 * x + 150, farge: "bla", navn: "y = 50x + 150", navnX: 1.5 }, { f: x => 100 * x, farge: "oransje", navn: "y = 100x", navnX: 4.35 }], punkt: [{ x: 3, y: 300, farge: "rod" }, { x: 0, y: 150, farge: "bla" }] }, M => tx(M.X(3) + 12, M.Y(300) + 24, "like dyrt ved 3 timer", { s: 14.5, f: "rod", a: "start" }) + tx(M.X(0) + 10, M.Y(150) + 24, "b = 150", { s: 14.5, f: "bla", a: "start" })),
  sam: [
    D`$y$ er en funksjon av $x$ når hver $x$ gir nøyaktig én $y$. Les alltid hva aksene viser.`,
    D`En lineær funksjon kan skrives $y=ax+b$, og grafen er en rett linje. $b$ er startverdien, og $a$ er stigningstallet.`,
    D`Stigningstallet er endringen i $y$ delt på endringen i $x$. Det svarer til ordet «per».`,
    D`Situasjon, tabell, graf og formel er fire måter å vise det samme på. Velg den som passer til spørsmålet.`,
    D`To tilbud koster like mye der grafene krysser. Finn punktet med en likning, og gi et råd for hver side av det.`,
    D`En modell er en forenkling. Test den på noe du ikke brukte da du lagde den, og si hvor den slutter å gjelde.`] }
]];
}
