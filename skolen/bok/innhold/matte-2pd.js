/* Lærebok: Matematikk 2P, kapittel 4: likninger, likningssett og ulikheter. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Tørketromlene: kondens 4 500 kr og 4,0 kWh per runde, varmepumpe 7 200 kr og 1,6 kWh per runde, strøm 1,25 kr per kWh (eksempeltall). 2 700 : 3 = 900 runder. */
{
const { D, K, n1, tx, L, R, C, P, svg, graf, linje, stang, kurve, tabell, stolper, O, punkter, paastand, dom } = BOKER["matte-2p"].hj;
// Skålvekt i balanse med tekst på hver side
const vekt = (a, b, { f = "bla", b2 = 330 } = {}) => { const m = b2 / 2, l = m - 82, r = m + 82; return svg(b2, 128, R(l - 74, 28, 148, 34, f, { o: .3, r: 3 }) + F.tx(l, 51, a, { s: 17 }) + R(r - 74, 28, 148, 34, "oransje", { o: .3, r: 3 }) + F.tx(r, 51, b, { s: 17 }) + L(l - 78, 63, r + 78, 63, { b: 3 }) + P(`M${m} 64L${m - 26} 116H${m + 26}Z`, "graa", { o: .4 }) + L(m - 60, 117, m + 60, 117), `Vekt i balanse: ${a} på den ene siden og ${b} på den andre`, 420); };
// Tallinje med et område: fyldig strek fra p til q. fylt sier om endepunktet er med
const omr = (fra, til, steg, p, q, { fp = true, fq = true, t = "" } = {}) => { const b = 440, X = v => 26 + (v - fra) / (til - fra) * (b - 58); let s = L(6, 34, b - 5, 34, { pil: true }); for (let v = fra; v <= til + 1e-9; v += steg) s += L(X(v), 28, X(v), 40) + F.tx(X(v), 60, tall(v), { s: 15 }); const a = p === null ? 8 : X(p), c = q === null ? b - 14 : X(q); s += `<line x1="${n1(a)}" y1="34" x2="${n1(c)}" y2="34" stroke="${FARGE.oransje}" stroke-width="6" opacity=".75"/>`; if (p !== null) s += C(X(p), 34, 7, fp ? "oransje" : "flate", { k: "oransje", w: 2.6 }); if (q !== null) s += C(X(q), 34, 7, fq ? "oransje" : "flate", { k: "oransje", w: 2.6 }); if (t) s += tx((a + c) / 2, 18, t, { s: 16, f: "oransje" }); return svg(b, 68, s, `Tallinje med området ${t} markert`, 520); };
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 4 */
{ navn: "Likninger og ulikheter", laer: [
    "Gjøre om en tekst til en likning, og løse den med regning, prøving eller graf",
    "Forklare hvorfor det du gjør med en likning, er lov",
    "Løse likningssett ved å sette inn, ved å trekke fra og grafisk",
    "Løse ulikheter, og forklare når og hvorfor tegnet snur",
    "Velge metode ut fra oppgaven, og kontrollere svaret med en annen metode"],
  inn: [D`Påstand nummer fire kom fra en elektrobutikk. Eller egentlig fra Tarjei, som hadde vært i en.`,
    { f: paastand(4) },
    D`Tørketrommelen hjemme hos ham hadde gitt opp i januar. Butikken hadde to å velge mellom. **Kondenstrommelen** kostet 4 500 kr og bruker 4,0 kWh strøm for hver runde. **Varmepumpetrommelen** kostet 7 200 kr og bruker 1,6 kWh.

    «I lengden», gjentok Jon Isak. «Hvor lang er en lengde?» Det var ikke ment som et fint spørsmål, men Eldbjørg skrev det på tavla. Når noen sier at noe lønner seg i lengden, har de laget en ulikhet uten å løse den. I dette kapittelet løser vi den.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Likninger", ferd: ["m12p-likninger"], antall: 1, inn: [
      D`En **likning** sier at to uttrykk er like store, og at det er ett tall vi ikke kjenner ennå. Å løse den er å finne tallet. Vanskeligst er ofte ikke regningen, men å få øye på likningen i teksten. Tre spørsmål hjelper:

      1. Hva er det jeg ikke vet? Kall det $x$, og skriv ned enheten.
      2. Hvilken størrelse kan jeg skrive på to måter?
      3. Sett de to måtene lik hverandre.`,
      { eks: D`Kopperegningen var på 4 154 kr. Trykkeriet tok 890 kr for å sette opp maskinen og 68 kr for hver kopp. Hvor mange kopper var det?`, los: [
        D`Kall antall kopper $x$. Prisen kan skrives på to måter: 4 154 kr, og $890+68x$ kr.`,
        D`Likningen er $890+68x=4\,154$.`,
        D`Trekk fra 890 på begge sider: $68x=3\,264$.`,
        D`Del på 68 på begge sider: $x=\frac{3\,264}{68}=48$. Det var 48 kopper.`,
        D`Kontroll: $890+68\cdot 48=890+3\,264=4\,154$. Det stemmer.`] },
      { rad: [{ f: vekt("890 + 68x", "4 154"), t: "Like tungt på begge sider." }, { f: vekt("68x", "3 264"), t: "Ta bort 890 fra begge." }], t: "En likning er en vekt i balanse." },
      D`Hvorfor er det lov å trekke fra 890? Tenk på vekta. Tar du bort like mye fra begge skålene, er den fortsatt i balanse. Tallet $x$ er det samme som før. Det er hele begrunnelsen for all likningsløsning.`,
      { regel: D`Du kan legge til, trekke fra, gange og dele med det samme tallet på begge sider av en likning. Tallet du ganger eller deler med, kan ikke være null.

        Ganger eller deler du, gjelder det **alle leddene**.`, navn: "Hva som er lov" },
      { feil: D`$\frac{x+240}{3}=185$. Jeg ganger med 3 og får $x+240=185$.`, rett: D`Du må gange *begge* sidene. $\frac{x+240}{3}\cdot 3=185\cdot 3$ gir $x+240=555$, og $x=315$.` },
      D`### Samme oppgave, fire måter
      Hanna har 2 600 kr på konto og bruker 140 kr i uka. Emil har 800 kr og sparer 160 kr i uka. Når har de like mye? Kall antall uker $x$. Da har Hanna $2\,600-140x$ kr, og Emil har $800+160x$ kr.

      **Med regning.** Vi samler $x$-ene på den ene siden og tallene på den andre.

      $$2\,600-140x=800+160x$$

      $$2\,600-800=160x+140x$$

      $$1\,800=300x$$

      $$x=6$$

      **Med prøving.** Et regneark eller en tabell med noen verdier er nok. Se etter raden der de to tallene er like.`,
      { tab: [["Uker", "Hanna", "Emil"], ["0", "2 600", "800"], ["2", "2 320", "1 120"], ["4", "2 040", "1 440"], ["**6**", "**1 760**", "**1 760**"], ["8", "1 480", "2 080"]], t: "Mellom uke 4 og uke 8 bytter de plass. Der må svaret ligge." },
      D`**Med graf.** Tegn begge uttrykkene som linjer. Der de krysser, har de samme verdi.`,
      { f: graf({ x: [0, 10], y: [0, 2800], b: 440, h: 270, steg: 1, stegY: 400, xnavn: "uker", ynavn: "kr", f: [{ f: x => 2600 - 140 * x, navn: "Hanna", navnX: 1.6, ved: 1, farge: "bla" }, { f: x => 800 + 160 * x, navn: "Emil", navnX: 1.4, ved: 1, farge: "oransje" }], punkt: [{ x: 6, y: 1760, navn: "", farge: "rod" }] }, M => tx(M.X(6), M.Y(1760) - 24, "(6, 1 760)", { s: 15.5, f: "rod" })), t: "Krysningspunktet gir begge svarene: når det skjer, og hvor mye de har da." },
      D`**Med et resonnement.** I starten er forskjellen 1 800 kr. Hver uke bruker Hanna 140 kr og Emil legger til 160 kr, så forskjellen krymper med 300 kr. $\frac{1\,800}{300}=6$ uker. Se på likningen igjen: $1\,800=300x$ er nøyaktig den samme tanken, skrevet med symboler.`,
      { tab: [["Metode", "Bra når", "Svakheten"], ["Regning", "du vil ha nøyaktig svar", "ikke alle likninger lar seg løse slik"], ["Prøving", "likningen er uvanlig, eller du har regneark", "du kan overse en løsning"], ["Graf", "du vil se helheten", "avlesningen er omtrentlig"], ["Resonnement", "noe endrer seg jevnt", "lett å rote når det blir mange ledd"]], t: "Ingen av dem er «den riktige». Bruk én til å løse og en annen til å kontrollere." },
      D`### Når x er opphøyd i noe
      I kapittel 1 fant du startverdier og vekstfaktorer. Også det er likninger. Står det $x^2$ eller $b^5$, fjerner du potensen med en rot.`,
      { eks: D`Leia for en hybel har økt fra 9 800 kr til 11 900 kr på fire år. Hva var den årlige vekstfaktoren?`, los: [
        D`$9\,800\cdot b^4=11\,900$`,
        D`$b^4=\frac{11\,900}{9\,800}\approx 1,2143$`,
        D`$b=\sqrt[4]{1,2143}\approx 1,050$. Leia har steget med omtrent 5,0 % i året.`] },
      { eks: D`Et kvadratisk rom er 14 m². Hvor lange er veggene?`, los: [
        D`Kall lengden $x$. Da er $x^2=14$.`,
        D`Det er to tall som gir 14 når de ganges med seg selv: $x=\sqrt{14}\approx 3,74$ og $x=-\sqrt{14}\approx -3,74$.`,
        D`En vegg kan ikke være negativ. Veggene er omtrent 3,74 m. Teksten bestemmer hvilken løsning som gjelder.`] },
      D`### Når x er i eksponenten
      Hvor mange år tar det før 5 000 kr er blitt 10 000 kr med 4 % rente? Likningen er $5\,000\cdot 1,04^x=10\,000$, eller $1,04^x=2$. Her hjelper ikke en rot, for $x$ står oppe. Men prøving gjør det. $1,04^{17}\approx 1,948$ og $1,04^{18}\approx 2,026$. Det skjer i løpet av det attende året. Er du trygg på logaritmer, kan du også regne $\frac{\lg 2}{\lg 1,04}\approx 17,7$.

      ### Å snu en formel
      En formel er en likning med flere bokstaver. Du kan løse den for den bokstaven du trenger, akkurat som når du løser for $x$.`,
      { eks: D`I en amerikansk oppskrift står det at ovnen skal være 350 °F. Sammenhengen er $F=1,8C+32$. Finn en formel for $C$, og regn ut temperaturen.`, los: [
        D`Trekk fra 32: $F-32=1,8C$.`,
        D`Del på 1,8: $C=\frac{F-32}{1,8}$.`,
        D`$C=\frac{350-32}{1,8}\approx 177$. Still ovnen på 175 °C.`] },
      { tenk: D`Løs $3(x+2)=3x+6$. Hva skjer, og hva betyr det?`, svar: D`Du får $6=6$, uten $x$. Likningen er riktig for alle tall, fordi de to sidene er det samme uttrykket. Får du derimot noe umulig, som $6=8$, finnes det ingen løsning.` }
    ], oppg: [
      O(1, D`Løs likningene: a) $5x+12=47$ b) $\frac{x}{4}-3=6$ c) $7x-5=3x+19$`, D`a) 7 b) 36 c) 6`),
      O(1, D`En låsesmed tar 950 kr for å komme og 720 kr per time. Regningen var på 2 750 kr. Lag en likning, og finn ut hvor lenge vedkommende jobbet.`, D`$950+720x=2\,750$ gir $x=2,5$ timer.`),
      O(2, D`En genser koster 623 kr etter 30 % avslag. Hva kostet den før?`, D`$0,70x=623$ gir $x=890$ kr.`),
      O(2, D`Løs likningene, og kontroller svarene: a) $4(x-3)=2x+8$ b) $\frac{2x+6}{5}=4$`, D`a) $4x-12=2x+8$ gir $x=10$. b) $2x+6=20$ gir $x=7$.`),
      O(3, D`Fire venner deler en leiebil. Nora betaler i tillegg 300 kr for bensin alene, og ender med å betale 1 175 kr. Hva kostet bilen å leie?`, D`$\frac{x}{4}+300=1\,175$ gir $x=3\,500$ kr.`),
      O(3, D`En bil er verdt 310 000 kr og faller med 15 % i året. Prøv deg fram, og finn ut etter hvor mange hele år den er verdt mindre enn 150 000 kr.`, D`$310\,000\cdot 0,85^4\approx 161\,800$ og $310\,000\cdot 0,85^5\approx 137\,500$. Etter 5 år.`),
      O(4, D`Arealet av et rektangel er 54 m², og den ene siden er 3 m lengre enn den andre. a) Lag en likning. b) Finn sidene ved å prøve deg fram. c) Hvilken løsning til har likningen, og hvorfor kan den ikke brukes?`, D`a) $x(x+3)=54$ b) $6\cdot 9=54$. Sidene er 6 m og 9 m. c) $x=-9$ gir også $-9\cdot (-6)=54$, men en side kan ikke være negativ.`),
      O(5, D`Formelen for reallønn er $R=\frac{100L}{K}$, der $L$ er lønna og $K$ er KPI. a) Løs den for $L$. b) Løs den for $K$. c) Hva må lønna være når KPI er 108, hvis reallønna skal være 550 000 kr?`, D`a) $L=\frac{RK}{100}$ b) $K=\frac{100L}{R}$ c) $\frac{550\,000\cdot 108}{100}=594\,000$ kr.`)
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Likningssett", ferd: ["m12p-likningssett"], antall: [1, 1, 1, 1, 0], inn: [
      D`Nasrin fant to kvitteringer fra trykkeriet med koppene. Den ene var for 48 kopper og 4 154 kr. Den andre var fra en prøvebestilling som aldri ble hentet: 20 kopper, 2 250 kr. Kan vi finne ut hva trykkeriet tar for oppstart og for hver kopp, uten å spørre?

      Her er det *to* ting vi ikke vet. Da trenger vi også to opplysninger. Kall oppstarten $x$ og prisen per kopp $y$.

      $$\cases{x+48y=4\,154 \\ x+20y=2\,250}$$

      Dette heter et **likningssett**. Løsningen er et tallpar som passer i *begge* likningene samtidig.

      ### Trekk likningene fra hverandre
      Oppstarten er den samme på begge kvitteringene. Hele forskjellen i pris skyldes altså de 28 ekstra koppene.

      $$28y=4\,154-2\,250=1\,904$$

      $$y=\frac{1\,904}{28}=68$$

      Hver kopp koster 68 kr. Da er oppstarten $2\,250-20\cdot 68=890$ kr. Metoden virker når den ene ukjente forsvinner når vi trekker fra.`,
      { f: stang([{ navn: "48 kopper", d: [[890, "890", "gul"], [1360, "20 kopper", "bla"], [1904, "28 kopper til: 1 904 kr", "oransje"]] }, { navn: "20 kopper", d: [[890, "890", "gul"], [1360, "20 kopper", "bla"]] }], { b: 480, alt: "To kvitteringer som stenger: begge har oppstart 890 og 20 kopper. Den lengste har 28 kopper til, som koster 1 904 kr" }), t: "Det som er likt på de to kvitteringene, forsvinner når vi trekker fra." },
      D`### Sett inn
      En metode som alltid virker på slike par av likninger, er **innsettingsmetoden**. Du bruker den ene likningen til å skrive en ukjent ved hjelp av den andre.`,
      { regel: D`1. Løs den enkleste likningen for den ene ukjente.
        2. Sett uttrykket inn i den andre likningen. Nå er det bare én ukjent igjen.
        3. Løs, og finn den andre ukjente.
        4. Kontroller i begge likningene.`, navn: "Innsettingsmetoden" },
      { eks: D`Et revylag solgte 140 billetter for til sammen 14 400 kr. Voksenbilletten koster 120 kr og ungdomsbilletten 60 kr. Hvor mange av hver ble det solgt?`, los: [
        D`$x$ er antall voksne og $y$ antall ungdommer. $\cases{x+y=140 \\ 120x+60y=14\,400}$`,
        D`Den øverste er enklest: $y=140-x$.`,
        D`Sett inn: $120x+60(140-x)=14\,400$.`,
        D`Gang ut: $120x+8\,400-60x=14\,400$, så $60x=6\,000$ og $x=100$.`,
        D`$y=140-100=40$. Det var 100 voksne og 40 ungdommer.`,
        D`Kontroll: $100+40=140$, og $100\cdot 120+40\cdot 60=12\,000+2\,400=14\,400$.`] },
      D`Den samme oppgaven kan også løses med et resonnement: Hadde alle vært ungdommer, ville laget fått $140\cdot 60=8\,400$ kr. De fikk 6 000 kr mer. Hver voksen gir 60 kr ekstra, og $\frac{6\,000}{60}=100$. Sammenlign med $60x=6\,000$ over. Det er det samme regnestykket.

      ### Tegn dem
      Hver av likningene er en rett linje. Løser vi begge for $y$, får vi $y=140-x$ og $y=240-2x$. Alle punktene på den første linja passer med antallet. Alle på den andre passer med pengene. Bare ett punkt passer med begge.`,
      { f: graf({ x: [0, 160], y: [0, 260], b: 440, h: 290, steg: 20, stegY: 40, xnavn: "voksne", ynavn: "ungdom", f: [{ f: x => 140 - x, navn: "140 billetter", navnX: 34, ved: -1, til: 140, farge: "bla" }, { f: x => 240 - 2 * x, navn: "14 400 kr", navnX: 26, ved: 1, til: 120, farge: "oransje" }], punkt: [{ x: 100, y: 40, navn: "(100, 40)", farge: "rod" }] }), t: "Punktet (100, 40) ligger på begge linjene. Derfor er det løsningen." },
      { feil: D`$x=100$. Ferdig.`, rett: D`Løsningen av et likningssett er to tall. Skriv også $y=40$, og svar med ord: 100 voksne og 40 ungdommer.` },
      D`### Når det ikke finnes noe svar
      Et mobilabonnement koster 149 kr i måneden og 20 kr per ekstra GB. Et annet koster 199 kr og 20 kr per ekstra GB. Når koster de det samme? Aldri. Linjene er parallelle, og forskjellen er 50 kr hele tida. Prøver du å regne, får du $149=199$, og det er likningens måte å si «det går ikke» på.

      Du kan også få et svar som er umulig av en annen grunn. Får du 57,5 voksne, er det ikke matematikken som er feil. Da er det opplysningene. Noen har telt feil, eller det fantes en tredje billettype.

      ### Når den ene ikke er en rett linje
      Metodene virker også når den ene likningen er av et annet slag. Et rektangulært bed har omkretsen 20 m og arealet 24 m². Da er $x+y=10$ og $xy=24$. Setter vi inn, får vi $x(10-x)=24$. Prøver vi oss fram, finner vi $4\cdot 6=24$ og $6\cdot 4=24$. Grafene krysser hverandre to ganger, men det er det samme bedet, bare snudd.`,
      { f: graf({ x: [0, 12], y: [0, 12], b: 380, h: 300, steg: 2, stegY: 2, xnavn: "x (m)", ynavn: "y (m)", f: [{ f: x => 10 - x, navn: "x + y = 10", navnX: 2.2, ved: -1, til: 10, dx: 6, dy: 6, farge: "bla" }, { f: x => 24 / x, navn: "xy = 24", navnX: 9.4, ved: 1, fra: 2, farge: "gronn" }], punkt: [{ x: 4, y: 6, navn: "(4, 6)", farge: "rod" }, { x: 6, y: 4, navn: "(6, 4)", farge: "rod" }] }), t: "To krysningspunkter, to løsninger av likningssettet." },
      { tenk: D`Hvorfor er det som regel nok med to likninger når det er to ukjente, og for lite med én?`, svar: D`Én likning gir en hel linje av mulige svar. $x+y=140$ passer med 0 og 140, 1 og 139 og så videre. Den andre likningen plukker ut det ene punktet som også passer med pengene. Bare når de to linjene er parallelle, går det ikke.` }
    ], oppg: [
      O(1, D`Sjekk om $x=5$ og $y=3$ er en løsning av likningssettet $\cases{2x+y=13 \\ x-y=1}$`, D`Nei. $2\cdot 5+3=13$ stemmer, men $5-3=2$, ikke 1. Begge må stemme.`),
      O(1, D`Løs likningssettet ved å sette inn: $\cases{y=x+4 \\ 3x+y=24}$`, D`$3x+x+4=24$ gir $x=5$ og $y=9$.`),
      O(2, D`To kaffe og tre boller koster 179 kr. To kaffe og fem boller koster 249 kr. Hva koster hver av delene?`, D`Forskjellen er to boller: 70 kr, så en bolle koster 35 kr. To kaffe koster $179-105=74$ kr, så en kaffe koster 37 kr.`),
      O(3, D`En parkeringsautomat har 86 mynter, bare tiere og tjuere. Verdien er 1 240 kr. Hvor mange er det av hver?`, D`$x+y=86$ og $10x+20y=1\,240$. $10x+20(86-x)=1\,240$ gir $x=48$. Det er 48 tiere og 38 tjuere.`),
      O(3, D`Strømavtale A koster 49 kr i måneden og 6 øre per kWh i påslag. Avtale B koster 19 kr og 10 øre per kWh. a) Sett opp to uttrykk for månedsprisen utenom selve strømmen. b) Ved hvilket forbruk koster de det samme?`, D`a) A: $49+0,06x$, B: $19+0,10x$. b) $30=0,04x$ gir $x=750$ kWh.`),
      O(4, D`En båt kjører 24 km med strømmen på 1,5 timer og 24 km mot strømmen på 2 timer. Finn farten til båten i stille vann og farten til strømmen.`, D`Med: $b+s=16$ km/h. Mot: $b-s=12$ km/h. Legg sammen: $2b=28$, så $b=14$ km/h og $s=2$ km/t.`),
      O(4, D`En skoleklasse påstår at de solgte 60 lodd for 1 330 kr. Loddene kostet 20 kr eller 50 kr. Vis at noe er galt. Finn en salgssum i nærheten som er mulig.`, D`$20(60-y)+50y=1\,330$ gir $30y=130$ og $y\approx 4,33$. Det går ikke. Med 4 femtilapper blir det 1 320 kr, og med 5 blir det 1 350 kr.`),
      O(5, D`Lag et likningssett der løsningen er $x=12$ og $y=7$, og en tekst fra virkeligheten som passer til. La noen andre løse den, og sjekk at de finner svaret uten å spørre deg om noe.`, D`For eksempel: «19 personer reiste med buss. Voksne betalte 50 kr og barn 25 kr. Det ble 775 kr til sammen.» $x+y=19$ og $50x+25y=775$.`)
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Ulikheter", ferd: ["m12p-ulikheter"], antall: 1, inn: [
      D`I hverdagen spør vi sjelden når to ting er *like*. Vi spør når noe er nok, når noe blir for dyrt, eller når det ene blir bedre enn det andre. Da trenger vi en **ulikhet**.`,
      { tab: [["Tegn", "Leses", "Ord som betyr det samme"], ["$x<16$", "x er mindre enn 16", "under 16"], ["$x\\le 16$", "x er mindre enn eller lik 16", "høyst 16, maks 16"], ["$x>16$", "x er større enn 16", "over 16, mer enn 16"], ["$x\\ge 16$", "x er større enn eller lik 16", "minst 16, fra og med 16"]], t: "Den åpne siden av tegnet vender mot det største tallet." },
      { eks: D`Leila har 2 000 kr til en fest. Lokalet koster 800 kr og maten 75 kr per gjest. Hvor mange kan hun invitere?`, los: [
        D`Kall antall gjester $x$. Utgiftene er $800+75x$, og de kan være *høyst* 2 000 kr: $800+75x\le 2\,000$.`,
        D`Trekk fra 800: $75x\le 1\,200$.`,
        D`Del på 75: $x\le 16$. Hun kan invitere høyst 16.`] },
      { f: omr(0, 24, 4, 0, 16, { t: "x ≤ 16" }), t: "Prikken er fylt fordi 16 er med. En åpen prikk betyr at tallet ikke er med." },
      D`Du løser altså en ulikhet nesten som en likning. Men bare nesten.

      ### Tegnet som snur
      Jon Isak ville lage budsjett for en ny sesong. De begynner med 3 000 kr. Hver episode koster 250 kr i strøm, kaffe og nettplass, og det skal alltid være minst 500 kr igjen på kontoen. Jon Isak satte opp ulikheten på tavla. Den var riktig:

      $$3\,000-250x\ge 500$$

      $$-250x\ge -2\,500$$

      Så delte han på $-250$ og skrev $x\ge 10$. «Vi må altså lage *minst* ti episoder for å ha råd til det», sa han. Det ble stille en stund. Eldbjørg bladde om i den lille boka si.

      Svaret er omvendt. De kan lage *høyst* ti. Hvorfor? Se på noe enklere: $2<5$. Gang begge med $-1$. Da får du $-2$ og $-5$. På tallinja har de byttet side av null, og den som lå lengst til høyre, ligger nå lengst til venstre.`,
      { f: linje(-6, 6, { merk: [[2, "bla", "2"], [5, "oransje", "5"], [-2, "bla", "−2"], [-5, "oransje", "−5"]], steg: 1, vis: 2 }), t: "2 er mindre enn 5, men −2 er større enn −5." },
      { regel: D`Du løser en ulikhet som en likning, med ett unntak:

        Når du **ganger eller deler med et negativt tall**, må ulikhetstegnet snu.`, navn: "Når tegnet snur" },
      D`Riktig blir det slik: $-250x\ge -2\,500$ gir $x\le 10$. Er du usikker, finnes det to måter å slippe unna på. Du kan flytte $x$-leddet over til den siden der det blir positivt: $3\,000-500\ge 250x$, så $2\,500\ge 250x$ og $10\ge x$. Eller du kan prøve et tall. Med $x=2$ står det igjen 2 500 kr, og det er mer enn nok. Altså må 2 være med i løsningen.`,
      { eks: D`Fergebilletten koster 62 kr per tur. Et kort koster 540 kr, og da koster hver tur 35 kr. Når lønner det seg å kjøpe kortet?`, los: [
        D`Kortet lønner seg når det koster mindre: $540+35x<62x$.`,
        D`Trekk fra $35x$: $540<27x$.`,
        D`Del på 27: $20<x$, altså $x>20$. Det lønner seg fra og med 21 turer.`,
        D`Kontroll: 21 turer koster $21\cdot 62=1\,302$ kr uten kort og $540+21\cdot 35=1\,275$ kr med.`] },
      { f: graf({ x: [0, 32], y: [0, 2000], b: 440, h: 270, steg: 4, stegY: 400, xnavn: "turer", ynavn: "kr", f: [{ f: x => 62 * x, navn: "uten kort", navnX: 24, ved: 1, farge: "bla" }, { f: x => 540 + 35 * x, navn: "med kort", navnX: 27, ved: -1, farge: "oransje" }], punkt: [{ x: 20, y: 1240, farge: "rod" }] }, M => L(M.X(20), M.Y(0), M.X(20), M.Y(1240), { stiplet: true, f: "rod", b: 1.8 })), t: "Til høyre for den stiplede linja ligger grafen for kortet lavest. Der er det billigst." },
      D`På grafen leser du ulikheten ved å spørre: *Hvilken linje ligger nederst her?* Krysningspunktet gir grensa, og på hver side av den er det bare ett av valgene som er best.

      ### Hele tall og sunn fornuft
      Svaret på en ulikhet er ofte et desimaltall, men gjester, turer og billetter kommer i hele. Da kan du ikke runde av på vanlig måte. Gir ulikheten $x\le 16,8$ gjester, er svaret 16, for den syttende blir for dyr. Gir den $x\ge 16,2$ turer, må du opp til 17.

      ### To grenser samtidig
      I et kjøleskap skal melka stå mellom 0 og 4 grader. Det skriver vi $0\le T\le 4$. Slike **dobbeltulikheter** dukker opp hver gang noe skal være innenfor: en vekt som skal treffe 500 gram pluss-minus 10, eller en trapp der trinnene må være riktige.`,
      { eks: D`Et fotobyrå tar 1 200 kr for oppmøte og 15 kr per bilde. Regningen skal være mellom 1 800 og 2 400 kr. Hvor mange bilder kan de bestille?`, los: [
        D`$1\,800\le 1\,200+15x\le 2\,400$`,
        D`Trekk fra 1 200 på alle tre stedene: $600\le 15x\le 1\,200$.`,
        D`Del på 15: $40\le x\le 80$. Fra og med 40 til og med 80 bilder.`] },
      { f: omr(0, 100, 20, 40, 80, { t: "40 ≤ x ≤ 80" }), t: "Begge endepunktene er med." },
      { feil: D`«Under 18» og «18 eller yngre» er det samme.`, rett: D`Den som er 18, er med i det siste, men ikke i det første. $x<18$ er ikke $x\le 18$. I lover, tilbud og statistikk er det ofte akkurat grensa det blir krangel om.` }
    ], oppg: [
      O(1, D`Skriv som ulikhet: a) Du må være minst 150 cm. b) Heisen tar høyst 630 kg. c) Det er mer enn 12 grader.`, D`a) $h\ge 150$ b) $m\le 630$ c) $T>12$`),
      O(1, D`Løs ulikhetene: a) $4x+7<31$ b) $9x-5\ge 40$ c) $\frac{x}{3}\le 7$`, D`a) $x<6$ b) $x\ge 5$ c) $x\le 21$`),
      O(2, D`Løs ulikhetene, og prøv et tall for å kontrollere: a) $-3x<12$ b) $20-4x\ge 8$ c) $5x-9>8x+6$`, D`a) $x>-4$ b) $x\le 3$ c) $-3x>15$, så $x<-5$.`),
      O(2, D`En varebil kan laste 850 kg. Sjåføren veier 80 kg, og hver sekk sement veier 25 kg. Hvor mange sekker er det plass til?`, D`$80+25x\le 850$ gir $x\le 30,8$. Høyst 30 sekker.`),
      O(3, D`Et museum koster 180 kr per besøk. Et årskort koster 650 kr. Hvor mange besøk må du ha for at kortet skal lønne seg?`, D`$180x>650$ gir $x>3,6$. Minst 4 besøk.`),
      O(3, D`Oskar har 14 500 kr og bruker 1 150 kr i måneden mer enn han tjener. Når er saldoen under 5 000 kr?`, D`$14\,500-1\,150x<5\,000$ gir $1\,150x>9\,500$ og $x>8,26$. Etter 9 måneder.`),
      O(4, D`Prøv deg fram: Folketallet i en kommune synker med 1,8 % i året. I dag er det 4 300. Etter hvor mange hele år er tallet under 4 000?`, D`$4\,300\cdot 0,982^x<4\,000$. $0,982^4\cdot 4\,300\approx 3\,999$. Etter 4 år, men bare så vidt.`),
      O(4, D`Tre trykkerier vil trykke plakater. A: 12 kr per plakat. B: 400 kr og 7 kr per plakat. C: 1 000 kr og 4 kr per plakat. Tegn grafene, og finn ut når hvert av dem er billigst.`, D`A mot B: $12x=400+7x$ gir 80. B mot C: $400+7x=1\,000+4x$ gir 200. A er billigst under 80 plakater, B mellom 80 og 200, og C over 200.`),
      O(5, D`En elev løser $\frac{12}{x}>3$ ved å gange med $x$ og får $x<4$. Er det riktig? Prøv $x=2$, $x=5$ og $x=-1$, og forklar hva som går galt.`, D`$x=2$ gir $6>3$, sant. $x=5$ gir $2,4>3$, usant. $x=-1$ gir $-12>3$, usant, selv om $-1<4$. Når du ganger med $x$, vet du ikke om $x$ er positiv eller negativ. Riktig svar er $0<x<4$.`)
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Dommen, og test deg selv", km: "KM449", inn: [
      D`Nå løser vi ulikheten til Tarjei. Strømmen koster 1,25 kr per kWh, med nettleie. Kall antall runder i tørketrommelen $x$.`,
      { eks: D`Når er varmepumpetrommelen billigst? Den koster 7 200 kr og bruker 1,6 kWh per runde. Kondenstrommelen koster 4 500 kr og bruker 4,0 kWh.`, navn: "Påstand 4", los: [
        D`Pris per runde: $4,0\cdot 1,25=5$ kr for kondens og $1,6\cdot 1,25=2$ kr for varmepumpe.`,
        D`Ulikheten: $7\,200+2x<4\,500+5x$.`,
        D`Samle: $2\,700<3x$, så $x>900$. Den dyreste er billigst når den har gått mer enn 900 runder.`,
        D`Med ord: Den koster 2 700 kr mer og sparer 3 kr hver gang. $\frac{2\,700}{3}=900$.`] },
      { f: graf({ x: [0, 1600], y: [0, 14000], b: 460, h: 290, steg: 200, stegY: 2000, xnavn: "runder", ynavn: "kr", f: [{ f: x => 4500 + 5 * x, navn: "kondens", navnX: 1330, ved: 1, farge: "bla" }, { f: x => 7200 + 2 * x, navn: "varmepumpe", navnX: 1400, ved: -1, farge: "oransje" }], punkt: [{ x: 900, y: 9000, farge: "rod" }] }, M => L(M.X(900), M.Y(0), M.X(900), M.Y(9000), { stiplet: true, f: "rod", b: 1.8 })), t: "Hele prisen, fra kjøp til siste runde. Etter 900 runder ligger varmepumpa lavest." },
      D`Så var det Jon Isaks spørsmål: Hvor lang er lengden? Tarjeis familie tørker tre ganger i uka. Da er det $3\cdot 52=156$ runder i året, og $\frac{900}{156}\approx 5,8$ år. Bor du alene og tørker én gang i uka, tar det over 17 år. Da er trommelen sannsynligvis død først.`,
      { f: dom(4), t: "Det eneste de strøk, var to ord. De to ordene var hele problemet." },
      D`«Men strømprisen endrer seg jo», sa Nasrin. Hun hadde rett, og derfor regnet de en gang til. Er strømprisen $p$ kr per kWh, sparer varmepumpa $2,4p$ kr per runde. Grensa er da $\frac{2\,700}{2,4p}$ runder.`,
      { tab: [["Strømpris (kr per kWh)", "0,50", "1,00", "1,25", "2,00"], ["Runder før det lønner seg", "2 250", "1 125", "900", "563"]], t: "Jo dyrere strøm, jo raskere lønner den dyre maskinen seg." },
      D`Tallet 900 gjelder altså for én strømpris. Eldbjørg ville ha det med i teksten til episoden: *Regnet med 1,25 kr per kWh.* En påstand med et tall i er bedre enn en uten, men det er forutsetningene som gjør at andre kan kontrollere den.

      Regnestykket sier heller ikke alt om valget. Trommelen kan gå i stykker før den har tjent seg inn. Den kan også vare lenger enn noen tror. Den billigste løsningen av alle er et tørkestativ til 300 kr, og det sto ikke i butikken i det hele tatt. Slik er det med ulikheter: De svarer nøyaktig på det du spør om, og bare på det.

      Tarjei kjøpte varmepumpetrommelen. Han har siden talt runder med strek på veggen i vaskerommet. Da episoden kom ut, var han på 11. Det betyr at han fortsatt lå 2 667 kr bak den billige, og det syntes han var greit å vite før han begynte å skryte.

      ### Test deg selv
      Oppgavene er blandet. Noen spør når noe er likt, og noen når noe er bedre. Les dem en gang bare for å avgjøre hvilken av delene det er. Bestem deg så for en metode, og bruk en annen til å kontrollere. Klarer du å forklare hvorfor de to gir samme svar, kan du dette kapittelet.`,
      { tab: [["I teksten står det", "Da lager du"], ["når koster de det samme, hvor mange var det", "en likning"], ["to priser, to antall, to ukjente", "et likningssett"], ["høyst, minst, lønner seg, rekker pengene", "en ulikhet"], ["mellom … og …", "en dobbeltulikhet"]], t: "Les etter ordene." }
    ], oppg: [
      O(1, D`Løs: a) $6x-4=2x+20$ b) $6x-4>2x+20$ c) Hva er forskjellen på svarene?`, D`a) $x=6$ b) $x>6$ c) Likningen har ett svar. Ulikheten har uendelig mange, og 6 er grensa.`),
      O(1, D`Finn to tall med sum 31 og differanse 9.`, D`$2x=40$, så tallene er 20 og 11.`),
      O(2, D`LED-pæren koster 89 kr og bruker 0,008 kWh i timen. Den gamle pæren koster 0 kr, for den henger der alt, og bruker 0,060 kWh i timen. Strømmen koster 1,25 kr per kWh. Etter hvor mange timer lønner det seg å bytte?`, D`Sparer $0,052\cdot 1,25=0,065$ kr i timen. $0,065x>89$ gir $x>1\,369$ timer. Det er omtrent et år med 4 timer om dagen.`),
      O(3, D`En buss med 52 seter er full. Voksne har betalt 240 kr og studenter 160 kr, i alt 10 080 kr. Hvor mange studenter er det?`, D`$240(52-s)+160s=10\,080$ gir $80s=2\,400$ og $s=30$.`),
      O(3, D`En skriver koster 900 kr, og hver side koster 1,40 kr i blekk. En annen koster 2 300 kr, og hver side koster 0,35 kr. a) Når er den dyreste billigst? b) Du skriver ut 200 sider i året. Hva ville du ha valgt?`, D`a) $2\,300+0,35x<900+1,40x$ gir $x>1\,333,3$, altså fra 1 334 sider. b) Det tar nesten sju år. Den billige, med mindre du regner med å skrive ut mye mer.`),
      O(4, D`Rett påstanden så den blir sann: «Årskort på trikken lønner seg alltid.» Årskortet koster 8 600 kr, og et månedskort koster 860 kr.`, D`$860x>8\,600$ gir $x>10$. For eksempel: «Årskort på trikken lønner seg hvis du ellers ville kjøpt månedskort i minst elleve måneder.»`),
      O(4, D`Bruk innsettingsmetoden og en graf på likningssettet $\cases{2x+y=11 \\ x+2y=10}$ Forklar hvorfor det er lettere å regne enn å lese av hvis svaret ikke hadde vært hele tall.`, D`$y=11-2x$ gir $x+22-4x=10$, så $x=4$ og $y=3$. På en graf kan du bare lese av omtrent, for eksempel 3,7. Regning gir det nøyaktige tallet.`),
      O(5, D`To maskiner koster $A$ og $B$ kr å kjøpe og $a$ og $b$ kr per gang å bruke, der $A<B$ og $a>b$. Vis at den dyreste lønner seg når $x>\frac{B-A}{a-b}$, og si med ord hva telleren og nevneren er.`, D`$B+bx<A+ax$ gir $B-A<(a-b)x$. Siden $a-b$ er positiv, kan vi dele uten å snu tegnet. Telleren er hvor mye mer den koster å kjøpe, og nevneren er hvor mye du sparer hver gang.`)
    ] }
  ],
  sam: [
    D`**Likning:** Gjør det samme med begge sidene. Ganger eller deler du, gjelder det alle leddene.`,
    D`**Fire metoder:** regning, prøving, graf og resonnement. Løs med én og kontroller med en annen.`,
    D`**Likningssett:** to ukjente trenger to opplysninger. Sett inn, trekk fra eller tegn. Svaret er et tallpar.`,
    D`**Ulikhet:** Løs som en likning, men snu tegnet når du ganger eller deler med et negativt tall.`,
    D`**Graf:** Krysningspunktet er løsningen av likningen. Til hver side av det ser du hvem som er lavest.`,
    D`**I lengden:** Del prisforskjellen på det du sparer hver gang.`],
  samf: svg(500, 210, [["Når er det likt?", "likning", 250, "="], ["Når er det best?", "ulikhet", 90, "<"]].map(([a, b, , t], i) => { const x0 = 14 + i * 250; return L(x0, 170, x0 + 220, 170) + L(x0, 170, x0, 20) + L(x0, 140, x0 + 210, 60, { f: "bla", b: 3 }) + L(x0, 80, x0 + 210, 110, { f: "oransje", b: 3 }) + (i ? R(x0 + 115, 22, 96, 148, "gronn", { o: .16, k: "none" }) : "") + C(x0 + 114, 96.5, 6, "rod") + F.tx(x0 + 108, 200, `${a} ${b[0].toUpperCase() + b.slice(1)}`, { s: 15.5 }); }).join(""), "Til venstre krysningspunktet mellom to linjer, som er løsningen av en likning. Til høyre området der den ene linja er lavest, som er løsningen av en ulikhet", 560) }
]];
}
