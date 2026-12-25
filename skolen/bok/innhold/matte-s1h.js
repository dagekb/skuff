/* Lærebok: Matematikk S1, kapittel 8 Modeller og tall fra samfunnet. Hodet og hjelperne står i matte-s1.js.
   Tallene er hentet fra Statistikkbanken (SSB) i desember 2026: folketall fra tabell 05803, fødte fra 05803, arbeidsledige (AKU) fra 08517 og konsumprisindeksen fra 14700 (2025 = 100, årsgjennomsnitt regnet ut av månedstallene). */
{
const { D, kap, graf, under, n1, tx, inni, kode, cas, tabell, stolper, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const FODT = [61807, 61442, 60220, 60255, 58995, 59084, 59058, 58890, 56633, 55120, 54495, 52979, 56060, 51480, 51980, 54013, 55401];
const KPI = [56.4, 57.1, 58.6, 58.9, 59.7, 61.1, 61.6, 63.9, 65.3, 66.9, 67.7, 68.2, 69.6, 71.1, 72.6, 75.2, 76.6, 78.7, 80.4, 81.5, 84.3, 89.2, 94.1, 97.1, 100];
const SERV = [42.4, 44.2, 45.7, 47, 47.9, 49, 50.8, 53.3, 55.8, 57.8, 59.7, 62.1, 64.1, 65.9, 67.8, 70.1, 72.5, 74.6, 76.9, 79.3, 81.6, 86.7, 93.1, 96.5, 100];
const LEDIG = [4.6, 3.4, 2.5, 2.7, 3.3, 3.8, 3.4, 3.3, 3.8, 3.6, 4.5, 4.7, 4.2, 3.8, 3.7, 4.6, 4.4, 3.2, 3.6, 4, 4.5];
const REL = SERV.map((s, i) => s / KPI[i] * 100), RM = x => -.0225 * x * x + 1.589 * x + 74.7, FL = t => 61.63 - .587 * t, PK = t => -.161 * t ** 3 + 1.57 * t * t - .372 * t + 80.4, PD = t => -.483 * t * t + 3.14 * t - .372;
const lin = (M, l, f, w = 2.4) => l.slice(1).map((q, i) => F.linje(M.X(l[i][0]), M.Y(l[i][1]), M.X(q[0]), M.Y(q[1]), { f, b: w })).join("") + l.map(q => `<circle cx="${n1(M.X(q[0]))}" cy="${n1(M.Y(q[1]))}" r="3.4" fill="${FARGE[f]}"/>`).join("");
const aar = (M, fra, til, st, y0) => { let s = ""; for (let a = fra; a <= til; a += st) s += F.linje(M.X(a - fra), M.Y(y0) - 4, M.X(a - fra), M.Y(y0) + 4, { b: 2 }) + tx(M.X(a - fra), M.Y(y0) + 19, String(a), { s: 14.5 }); return s; };
// Linjediagram med årstall på x-aksen: x er år etter startåret, og y-aksen kan starte et annet sted enn i 0
const aars = ({ start, slutt, st = 4, y, stegY, serier = [], b = 400, h = 260, ynavn, f = [], punkt = [], xnavn = "" }, ekstra) => graf({ x: [0, (slutt - start) * 1.06], y, steg: st, stegY, b, h, tallvis: false, xnavn, ynavn, f, punkt }, M => { let s = ""; for (let v = Math.ceil(y[0] / stegY) * stegY; v < y[1] - 1e-9; v += stegY) if (v !== 0 || y[0] < 0) s += F.tx(M.X(0) - 6, M.Y(v) + (v === y[0] ? -4 : 5), tall(Math.round(v * 100) / 100), { s: 13.5, a: "end" }); return s + serier.map(q => lin(M, q.d.map((v, i) => [i, v]), q.f)).join("") + aar(M, start, slutt, st, Math.max(0, y[0])) + (ekstra ? ekstra(M) : ""); }).replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, (_, w, H) => `viewBox="-8 0 ${+w + 8} ${+H + 10}"`);
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 8 */
{ navn: "Modeller og tall fra samfunnet", laer: [
    "Rydde i et datasett, regne ut det som svarer på spørsmålet, og vise det på en ærlig måte",
    "Velge modell, bruke regresjon og vurdere modellen med avvikene",
    "Regne med vekstfaktor, fordoblingstid og halveringstid",
    "Lese tall om priser, lønn, arbeid og befolkning uten å bli lurt",
    "Derivere egne modeller av ekte data, og gjennomføre og vurdere et selvstendig arbeid"],
  inn: [
    D`Tirsdag 10. februar 2026 henger det et ark på døra: *Går du på skole? På tirsdager sitter du gratis til klokka fem.* Ylva og Kasim diskuterte det i ti minutter. Kasim ringte en av ungdommene. Ylva kjøpte kakao og brød.

    I kassaboka førte hun det opp på en egen linje: «Tirsdag, 400 kr». «Skal du virkelig føre det?» spurte Kasim. «Selvfølgelig», sa Ylva. «Det er ikke det samme som å angre på det.»

    Et tall i en tabell er alltid et svar på et spørsmål noen har stilt. Hva koster det? Hvor mange kom? Tallet sier ingenting om det ingen spurte om. I dette kapitlet arbeider du med ekte tall om Norge: hvor mange som blir født, hva ting koster, og hvor mange som er uten arbeid. De fleste er hentet fra Statistisk sentralbyrå (SSB), der alle kan hente dem gratis. Verktøyene er regresjon og derivasjon. Det vanskeligste er likevel å stille et godt spørsmål og å gi et svar som ikke lover for mye.`
  ],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Hva sier tallene?", ferd: ["m12-datasett"], antall: [0, 1, 1, 1, 0], inn: [
      D`«Det fødes stadig færre barn i Norge.» Stemmer det? SSB har svaret for hvert eneste år. Her er antall fødte fra 2009 til 2025, i tusen. Målinger av det samme år for år kalles en **tidsserie**:`,
      { f: aars({ start: 2009, slutt: 2025, st: 4, y: [0, 70], stegY: 10, ynavn: "tusen", serier: [{ d: FODT.map(v => v / 1000), f: "bla" }] }), t: "Levendefødte i Norge 2009–2025. Kilde: SSB, tabell 05803." },
      D`Tallet gikk fra 61 807 i 2009 til 51 480 i 2022, og opp igjen til 55 401 i 2025. Var påstanden riktig? Den var det lenge. De siste årene har pilen pekt den andre veien. Et «stadig» holder sjelden så lenge som den som sier det, tror.`,
      { regel: D`1. **Still et spørsmål** som tallene kan svare på.
        2. **Hent og rydd.** Hvem har målt? Hva er målt, og i hvilken enhet? Mangler noe? Er det brudd i serien?
        3. **Regn ut det som svarer på spørsmålet:** endring, prosent, tall per innbygger, vekstfart.
        4. **Vis det** i en figur som gir riktig inntrykk.
        5. **Svar**, og si hvor sikkert svaret er.`, navn: "Fra data til funn" },
      { eks: "Folketallet har også endret seg. Hvor mange ble født per 1000 innbyggere i 2010 og i 2025?", navn: "Per hvem?", los: [
        { t: "Tallene vi trenger (folketall 1. januar):", f: tabell([["År", "Fødte", "Folketall", "Per 1000"], ["2010", D`$61\,442$`, D`$4\,858\,199$`, "12,6"], ["2025", D`$55\,401$`, D`$5\,594\,340$`, "9,9"]]) },
        D`2010: $\frac{61\,442}{4\,858\,199}\cdot 1000\approx 12,6$. 2025: $\frac{55\,401}{5\,594\,340}\cdot 1000\approx 9,9$.`,
        D`Antallet fødte sank med $1-\frac{55\,401}{61\,442}\approx 9,8$ prosent. Målt per innbygger sank det med $1-\frac{9,90}{12,65}\approx 21,7$ prosent, altså dobbelt så mye. Begge tallene er riktige. Skal du bygge fødestuer, trenger du det første. Skal du si noe om hvor vanlig det er å få barn, er det andre bedre.`] },
      D`Skal du sammenligne steder eller år med ulikt folketall, må du nesten alltid regne *per innbygger*. Oslo har flere innbrudd enn Vardø. Det sier mest om hvor mange som bor der.

      ### Akser som overdriver
      Under er de samme fødselstallene tegnet på nytt. Den loddrette aksen starter på 50 000. Figuren er ikke gal, for tallene står der. Men øyet ditt leser *høyder*, og nå ser det ut som om nesten ingen ble født i 2022. Skal du vise små endringer, kan det være riktig å kutte aksen. Da må du si fra om det.`,
      { f: aars({ start: 2009, slutt: 2025, st: 4, y: [50, 63], stegY: 2, h: 220, ynavn: "tusen", serier: [{ d: FODT.map(v => v / 1000), f: "rod" }] }).replace(/>2009</, ">2009<"), t: "Nøyaktig de samme tallene. Andreaksen starter på 50 tusen." },
      { feil: "Tallet for 2022 ligger under det som ellers ser ut til å være trenden. Jeg fjerner det, så blir grafen penere.", rett: "En **uteligger** er et tall som skiller seg tydelig fra resten. Den kan være en feil, og da skal den rettes. Den kan også være den viktigste opplysningen i hele datasettet. Undersøk den, og hvis du tar den bort, sier du fra om at du har gjort det, og hvorfor." },
      D`### Sammen er ikke det samme som derfor
      Fra 2009 til 2022 sank antallet fødte. I de samme årene steg antallet strømmetjenester. Ingen vil vel påstå at det ene er grunnen til det andre. Når to størrelser følger hverandre, heter det **samvariasjon**, og det finnes fire mulige forklaringer: Den første påvirker den andre, den andre påvirker den første, noe tredje påvirker begge, eller det er tilfeldig. Med mange nok tallrekker finner du alltid noen som passer sammen.`,
      { tenk: "Ylvas nye linje i kassaboka sier at tirsdagene koster 400 kr. Hva er det tallet ikke sier noe om?", svar: "For eksempel om noen av ungdommene kommer tilbake på en lørdag og betaler, om de forteller andre om stedet, eller om kafeen er et hyggeligere sted når de er der. Det første kan man i prinsippet telle. Det siste er vanskeligere å gi et tall." }
    ], oppg: [
      { grad: 1, sp: MED + "Antallet fødte var 52 979 i 2020 og 56 060 i 2021 (SSB). Hvor mange prosent økte det?", svar: D`$\frac{56\,060}{52\,979}\approx 1,058$, altså 5,8 prosent.` },
      { grad: 2, sp: "En kommune med 8 000 innbyggere hadde 12 trafikkulykker i fjor. Nabokommunen med 30 000 innbyggere hadde 33. Hvor er det flest ulykker, og hvor er det flest per innbygger? Hvilket tall ville du brukt, og hva kan likevel være misvisende?", svar: D`Flest i nabokommunen. Per 1000: $\frac{12}{8}=1,5$ mot $\frac{33}{30}=1,1$, altså flest per innbygger i den første. Per innbygger er best til å sammenligne, men går det en stor hovedvei gjennom den lille kommunen, er det trafikken og ikke innbyggerne som teller. Og 12 er så få at tilfeldigheter betyr mye.` },
      { grad: 3, sp: "I uker med mye trening har en elev også mange timer søvn. Gi tre ulike forklaringer på samvariasjonen, og foreslå hvordan man kunne finne ut hvilken som er riktig.", svar: "Trening kan gi bedre søvn. God søvn kan gi overskudd til trening. Ferie kan gi mer tid til begge. Man kan la et lodd avgjøre hvilke uker det skal trenes ekstra, og se om søvnen følger med. Da er det i hvert fall ikke ferien eller overskuddet som bestemmer treningen." },
      { grad: 4, sp: "«Antallet anmeldte sykkeltyverier er halvert siden forsikringsselskapet sluttet å kreve anmeldelse.» Hva kan du slutte om hvor mange sykler som blir stjålet? Hvilke andre tall ville du be om?", svar: "Lite. Tallet måler *anmeldelser*, og en grunn til å anmelde er borte. Det er et brudd i serien. Man kan be om antall forsikringssaker, spørreundersøkelser der folk svarer på om de har mistet en sykkel, og tallene fra andre land eller selskaper der reglene ikke ble endret." },
      { grad: 5, sp: D`To sykehus har operert pasienter. Sykehus A: 100 lette tilfeller (98 ble friske) og 400 vanskelige (300 friske). Sykehus B: 400 lette (384 friske) og 100 vanskelige (70 friske). Regn ut andelen friske for hver gruppe og totalt. Forklar det som skjer.`, svar: D`Lette: A 98 %, B 96 %. Vanskelige: A 75 %, B 70 %. A er best i begge. Totalt: A $\frac{398}{500}=79,6$ %, B $\frac{454}{500}=90,8$ %. B ser best ut totalt fordi det får de lette tilfellene. Dette kalles Simpsons paradoks. Summen kan lyve når gruppene er satt ulikt sammen.` }
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Nær alle punktene", ferd: ["m12-regresjon"], antall: [1, 0, 1, 1, 0], inn: [
      D`Fødselstallene hopper litt fra år til år, men retningen er tydelig nok til at vi kan prøve en rett linje. Hvilken av de uendelig mange linjene er best? Ingen linje går gjennom alle punktene, så vi må bestemme oss for hva «nesten» betyr.

      Avstanden fra et punkt til grafen, målt loddrett, kalles **avviket** eller **residualen**: målt verdi minus verdien fra modellen. Avviket er positivt når punktet ligger over grafen. Vi kan ikke bare legge sammen avvikene, for da opphever pluss og minus hverandre. I stedet kvadrerer vi dem. Den linja som gjør summen av kvadratene *minst*, regnes som den beste.`,
      { regel: D`**Regresjon** er å finne den funksjonen av en bestemt type som passer best til et datasett. Vanligvis betyr «best» at summen av kvadratene av avvikene er minst mulig. Metoden heter **minste kvadraters metode**.

        I GeoGebra legger du punktene i en liste og bruker RegLin, RegPoly (med graden til slutt), RegEksp eller RegPot.`, navn: "Regresjon" },
      { eks: D`Punktene er $(0, 2)$, $(1, 3)$ og $(2, 7)$. Hvilken linje er best: $y=2x+2$ eller $y=2,5x+1,5$?`, navn: "To linjer, tre punkter", los: [
        { t: "Avvikene er målt verdi minus verdien fra linja:", f: tabell([["Punkt", D`$y=2x+2$`, D`$y=2,5x+1,5$`], [D`$(0, 2)$`, "0", "0,5"], [D`$(1, 3)$`, "−1", "−1"], [D`$(2, 7)$`, "1", "0,5"], ["Sum av kvadratene", "2", "1,5"]]) },
        D`Den andre linja er bedre, enda den første går gjennom ett av punktene. Det er faktisk den beste av alle linjer. (Prøv i GeoGebra.)`] },
      D`### Fødselstallene
      La $t$ være antall år etter 2009. Regresjon på de 17 årene gir

      $$F(t)=-0,587t+61,63$$

      i tusen. Modellen sier at det har blitt født omtrent 590 færre barn for hvert år som gikk. Er den god? Det ser vi best ved å tegne avvikene for seg.`,
      { f: under({ x: [0, 17], steg: 4, b: 420, xnavn: "t", fs: [{ f: FL, navn: "F(t)", y: [48, 65], stegY: 4, h: 150, farge: "bla", nx: 1.4, ny: 58.4, punkt: FODT.map((v, i) => ({ x: i, y: v / 1000 })) }, { f: () => 0, navn: "avvik", y: [-3.6, 4.2], stegY: 2, h: 130, farge: "oransje", nx: 2, ny: 3.2, punkt: FODT.map((v, i) => ({ x: i, y: v / 1000 - FL(i) })) }] }), t: "Antall fødte (i tusen) t år etter 2009, linja fra regresjonen, og avvikene" },
      D`Avvikene ligger ikke tilfeldig. Først er de små, så tre år på rad over null, så en lang periode under (bare 2021 skiller seg ut) og til slutt godt over. Når avvikene har et *mønster*, er det noe modellen ikke har fått med seg. En rett linje tror at framtida er mer av det samme.

      Se hva den sier om 2040: $F(31)=43,4$ tusen. Kanskje. Så setter vi $F(t)=0$ og får $t=105$: I år 2114 blir det ifølge modellen født null barn i Norge. Ingen tror på det. Modellen beskriver *årene 2009–2025* nokså bra, og den er laget av bare de årene.`,
      { tab: [["Hva skjer når x øker med 1?", "Modelltype", "Typisk eksempel"], [D`$y$ øker med det *samme*`, "lineær", "drosjetur, fast timelønn"], [D`$y$ ganges med det *samme*`, "eksponentiell", "renter, prisvekst, smitte i starten"], [D`endringen øker med det samme`, "andregrads", "inntekt når prisen må ned"], [D`$y$ nærmer seg et tak eller et gulv`, "konstant pluss eksponentiell", D`besøket $320-280\cdot 0,8^t$`]], t: "Tenk etter hvilken type som passer til saken, før du tilpasser." },
      { feil: "Jeg prøvde alle modellene, og sjettegradsfunksjonen hadde minst avvik. Den er best.", rett: "En modell med mange konstanter kan svinge seg gjennom nesten alle punkter. Da har den lært støyen utenat. Mellom og utenfor punktene kan den være helt vill. Velg den *enkleste* modellen som har riktig form og avvik uten tydelig mønster." },
      D`### Innenfor og utenfor
      Å bruke modellen mellom målingene kalles **interpolasjon** og er som regel trygt. Å bruke den utenfor kalles **ekstrapolasjon** og blir mer og mer usikkert jo lenger unna du går. Når du leser prognoser for år 2060, er det ekstrapolasjon du leser. Seriøse prognoser kommer derfor med flere alternativer: høyt, middels og lavt.`,
      { tenk: "Kasim regnet i kapittel 2 ut at besøket ville flate ut på 320 spilletimer i uka. I andre uke av desember var det 352. Hva slags feil var det?", svar: "Modellen var laget av ukene i høst, og desember lå utenfor. Det var ekstrapolasjon. I tillegg er desember en annen type uker: Folk har julebord, ferie og gaver å kjøpe. Modellen kunne ikke vite det." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En modell er $y=3x+5$. Målingen for $x=4$ er 19. Hva er avviket?`, svar: D`Modellen gir 17. Avviket er $19-17=2$.` },
      { grad: 2, sp: UTEN + D`Punktene er $(1, 1)$, $(2, 4)$ og $(3, 4)$. Regn ut summen av kvadratene av avvikene for $y=1,5x$ og for $y=2x-1$. Hvilken linje er best?`, svar: D`$y=1,5x$: avvik $-0,5$, $1$ og $-0,5$, sum $1,5$. $y=2x-1$: avvik 0, 1 og $-1$, sum 2. Den første er best.` },
      { grad: 3, sp: MED + D`Bruk modellen $F(t)=-0,587t+61,63$ til å anslå antall fødte i 2016 og i 2021. Hva var avvikene når det egentlig ble født 58 890 og 56 060?`, svar: D`$F(7)\approx 57,52$: avvik $+1,37$ tusen. $F(12)\approx 54,59$: avvik $+1,47$ tusen.` },
      { grad: 3, sp: "Avvikene fra en lineær modell er −5, 0, 3, 4, 3, 0 og −5. Skisser hvordan punktene ligger i forhold til linja. Hvilken modelltype ville du prøvd i stedet?", svar: "Punktene ligger under linja i begge ender og over i midten. De følger en bue som krummer nedover. Prøv en andregradsfunksjon." },
      { grad: 4, sp: UTEN + D`En linje $y=kx$ skal passe best mulig til $(1, 3)$ og $(3, 4)$. Skriv summen av kvadratene som en funksjon av $k$, og finn den beste $k$ ved derivasjon.`, svar: D`$S(k)=(3-k)^2+(4-3k)^2$. $S'(k)=-2(3-k)-6(4-3k)=20k-30=0$ gir $k=1,5$. $S''(k)=20>0$, så det er et minimum.` },
      { grad: 5, sp: UTEN + D`Gitt punktene $(-1, y_1)$, $(0, y_2)$ og $(1, y_3)$. Finn $a$ og $b$ som gjør summen av kvadratene minst for $y=ax+b$. Tips: Hold først $b$ fast og deriver med hensyn på $a$, og gjør så omvendt.`, svar: D`$S=(y_1+a-b)^2+(y_2-b)^2+(y_3-a-b)^2$. Med hensyn på $a$: $2(y_1+a-b)-2(y_3-a-b)=0$ gir $a=\frac{y_3-y_1}{2}$. Med hensyn på $b$: $-2(y_1+a-b)-2(y_2-b)-2(y_3-a-b)=0$ gir $b=\frac{y_1+y_2+y_3}{3}$. Linja går altså gjennom gjennomsnittspunktet, og det gjør regresjonslinjer alltid.` }
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Når det dobler seg", ferd: ["m12-eksponentiell-vekst"], antall: [1, 1, 1, 0, 0], inn: [
      D`Ifølge SSB bodde det 881 499 mennesker i Norge i 1800. I 1900 var det 2 217 971. Hvor lang tid tok det før folketallet ble doblet? Og hva skjedde videre?

      Når det ikke kommer eller drar mange, avhenger antall nyfødte av hvor mange som finnes fra før. Dobbelt så mange folk får omtrent dobbelt så mange barn. Da er vekstfarten *proporsjonal med mengden*, og vi får eksponentiell vekst.`,
      { regel: D`En eksponentiell modell kan skrives på to måter:

        $$N(t)=N_0\cdot a^t=N_0\cdot e^{kt}, \text{ der } k=\ln(a)$$

        - $a$ er vekstfaktoren per tidsenhet. Er $a>1$, vokser $N$. Er $0<a<1$, avtar den.
        - **Fordoblingstiden** er $T=\frac{\ln(2)}{\ln(a)}$. **Halveringstiden** er $T=\frac{\ln(0,5)}{\ln(a)}$.
        - $N'(t)=k\cdot N(t)$: Vekstfarten er en fast andel av mengden.`, navn: "Eksponentiell modell" },
      { eks: "Lag en eksponentiell modell for folketallet i Norge ut fra tallene for 1800 og 1900. Finn fordoblingstiden. Hva sier modellen om 1850 og 2025?", navn: "Hundre år fram og litt til", los: [
        D`$a^{100}=\frac{2\,217\,971}{881\,499}\approx 2,516$ gir $a=2,516^{\frac{1}{100}}\approx 1,00927$. Folketallet økte med 0,93 prosent i året i snitt.`,
        D`Fordoblingstid: $\frac{\ln(2)}{\ln(1,00927)}\approx 75$ år.`,
        D`1850: $881\,499\cdot 1,00927^{50}\approx 1\,398\,000$. SSB oppgir 1 384 149. Avviket er bare 1 prosent, og 1850 var ikke med i utregningen. (Derfor passer det godt som kontroll.)`,
        D`2025: $881\,499\cdot 1,00927^{225}\approx 7,03$ millioner. Det virkelige tallet er 5,59 millioner. Veksten avtok på 1900-tallet, da familiene ble mindre.`] },
      { f: aars({ start: 1750, slutt: 2025, st: 50, y: [0, 7.6], stegY: 1, h: 270, ynavn: "millioner", f: [{ f: x => .881499 * 1.00927 ** (x - 50), fra: 0, til: 276, farge: "oransje", stiplet: true, navn: "modellen", navnX: 226, ved: 1 }], punkt: [[1750, 641980], [1769, 739180], [1800, 881499], [1825, 1035345], [1850, 1384149], [1875, 1796752], [1900, 2217971], [1925, 2738298], [1950, 3249954], [1975, 3997525], [2000, 4478497], [2025, 5594340]].map(([a, v]) => ({ x: a - 1750, y: v / 1e6, farge: a === 1800 || a === 1900 ? "oransje" : "bla" })) }), t: "Folketallet i Norge 1750–2025 (SSB, tabell 05803) og modellen som er laget av tallene for 1800 og 1900" },
      { eks: D`Prisene i et land stiger med 4 prosent i året. Hvor lang tid går det før pengene er verdt halvparten? Hva om prisveksten er 2 prosent?`, navn: "Pengene som krymper", los: [
        D`Er prisene doblet, får du halvparten så mye for samme sum. Vi trenger altså fordoblingstiden til prisene.`,
        D`4 prosent: $\frac{\ln(2)}{\ln(1,04)}\approx 17,7$ år.`,
        D`2 prosent: $\frac{\ln(2)}{\ln(1,02)}\approx 35,0$ år. Halvparten så rask prisvekst gir omtrent dobbelt så lang tid.`] },
      D`Det siste er en nyttig huskeregel. For små prosenter er $\ln(1+\frac{p}{100})\approx\frac{p}{100}$, og $\ln(2)\approx 0,69$. Fordoblingstiden er altså omtrent $\frac{70}{p}$ perioder. Med 4 prosent gir det 17,5 år, og med 2 prosent 35. Slik kan du kontrollere svaret ditt i hodet, også på en eksamen uten hjelpemidler.

      ### Kontinuerlig vekst
      Hvorfor har vi to skrivemåter? Med $a^t$ er prosenten per år lett å lese av. Med $e^{kt}$ er *vekstfarten* lett å lese av: $N'(t)=k\cdot N(t)$. For Norge på 1800-tallet er $k=\ln(1,00927)\approx 0,00923$. I 1900 vokste folketallet altså med omtrent $0,00923\cdot 2\,217\,971\approx 20\,500$ personer i året, ifølge modellen.`,
      { feil: "Folketallet økte med 151,6 prosent på 100 år, altså 1,516 prosent i året.", rett: D`Vekst legges ikke sammen, den ganges. Den årlige vekstfaktoren er $2,516^{\frac{1}{100}}\approx 1,0093$, altså 0,93 prosent. Med 1,516 prosent i året ville folketallet blitt $1,01516^{100}\approx 4,5$ ganger så stort.` },
      { visste: D`Et rykte som hver person forteller til én ny hver time, når 1, 2, 4, 8 … personer. Etter 23 timer har $2^{23}=8\,388\,608$ hørt det, flere enn det bor i Norge. Slik går det ikke i virkeligheten, for etter en stund møter du bare folk som alt har hørt det. Derfor bremser all vekst før eller siden. Modellene for det kommer i S2.` },
      { tenk: "Er det mulig at noe vokser eksponentielt, men likevel sakte?", svar: "Ja. «Eksponentielt» betyr at det øker med en fast prosent, ikke at det går fort. En bankkonto med 0,1 prosent rente vokser eksponentielt, og den bruker nesten 700 år på å doble seg. I dagligtale brukes ordet ofte om alt som øker mye, og det er upresist." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En kommune har 6 400 innbyggere, og tallet halveres på 40 år. Hvor mange er det etter 80 år, og etter 120 år, hvis utviklingen fortsetter?`, svar: "1 600 og 800" },
      { grad: 2, sp: MED + D`Et fagforbund vokste fra 12 000 til 15 000 medlemmer på seks år. Finn den årlige veksten i prosent og fordoblingstiden.`, svar: D`$a=1,25^{\frac{1}{6}}\approx 1,0379$: 3,8 prosent. $\frac{\ln(2)}{\ln(1,0379)}\approx 18,6$ år.` },
      { grad: 2, sp: UTEN + D`Skriv $N(t)=500e^{0,1t}$ på formen $500\cdot a^t$, og finn et uttrykk for fordoblingstiden.`, svar: D`$a=e^{0,1}$. Fordoblingstid $\frac{\ln(2)}{0,1}=10\ln(2)$.` },
      { grad: 3, sp: MED + D`I et land er folketallet 9 millioner og synker med 0,6 prosent i året. Når er det under 7 millioner? Hvor fort synker det, i personer per år, akkurat nå?`, svar: D`$0,994^t=\frac{7}{9}$ gir $t=\frac{\ln\left(\frac{7}{9}\right)}{\ln(0,994)}\approx 41,8$ år. $N'(0)=9\,000\,000\cdot\ln(0,994)\approx -54\,200$ personer per år.` },
      { grad: 4, sp: MED + D`I dag bor det 200 000 i A-by og 320 000 i B-by. A-by vokser med 2,5 prosent i året og B-by med 1 prosent. Når er byene like store, og hvor store er de da?`, svar: D`$\left(\frac{1,025}{1,01}\right)^t=1,6$ gir $t=\frac{\ln(1,6)}{\ln(1,025)-\ln(1,01)}\approx 31,9$ år. Da bor det omtrent 439 000 i hver.` },
      { grad: 5, sp: UTEN + D`En størrelse vokser eksponentielt og er $A$ ved tiden $0$ og $B$ ved tiden $T$. Vis at verdien midt i perioden er $\sqrt{AB}$, og at det alltid er mindre enn gjennomsnittet $\frac{A+B}{2}$ når $A\neq B$.`, svar: D`$N(t)=A\cdot\left(\frac{B}{A}\right)^{\frac{t}{T}}$, så $N\left(\frac{T}{2}\right)=A\sqrt{\frac{B}{A}}=\sqrt{AB}$. $\frac{A+B}{2}-\sqrt{AB}=\frac{(\sqrt{A}-\sqrt{B})^2}{2}>0$. Midt i perioden ligger altså en eksponentiell graf alltid under korden sin.` }
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Priser, lønn og arbeid", ferd: ["m12-samfunn"], antall: [1, 0, 1, 1, 0], inn: [
      D`Tre slags tall går igjen i nesten alle nyheter om økonomi: indekser, prosentpoeng og reallønn. Forstår du dem, forstår du det meste. Forstår du dem ikke, kan hvem som helst få deg til å tro nesten hva som helst.

      ### Indeks
      **Konsumprisindeksen** (KPI) måler hva det koster å leve et vanlig liv. SSB følger prisene på hundrevis av varer og tjenester, og veier dem etter hvor mye folk bruker på dem. Selve tallet har ingen enhet. Ett år settes til 100, og de andre årene måles i forhold til det. I 2019 var indeksen 80,4 og i 2025 var den 100. Prisene hadde altså steget med $\frac{100}{80,4}\approx 1,244$, eller 24,4 prosent.`,
      { regel: D`- **Prisvekst** fra år 1 til år 2: $\frac{\text{KPI}_2}{\text{KPI}_1}-1$. Del alltid indekser på hverandre. Ikke trekk dem fra hverandre.
        - **Prosentpoeng** er forskjellen mellom to prosenttall. Fra 4 % til 6 % er 2 *prosentpoeng*, men 50 *prosent*.
        - **Reallønn** er lønn målt i kjøpekraft. Faktoren for reallønna er $\frac{\text{lønnsfaktor}}{\text{prisfaktor}}$.`, navn: "Tre begreper" },
      { eks: "En lærling tjente 210 000 kr i 2021 og 247 000 kr i 2025. KPI var 84,3 i 2021 og 100 i 2025. Fikk lærlingen bedre råd?", navn: "Mer lønn, mindre å rutte med", los: [
        D`Lønnsfaktor: $\frac{247\,000}{210\,000}\approx 1,176$. Lønna steg med 17,6 prosent.`,
        D`Prisfaktor: $\frac{100}{84,3}\approx 1,186$. Prisene steg med 18,6 prosent.`,
        D`Reallønn: $\frac{1,176}{1,186}\approx 0,992$. Kjøpekraften *sank* med omtrent 0,8 prosent, selv om lønna økte med 37 000 kr.`,
        D`For å ha like god råd som i 2021 måtte lærlingen tjent $210\,000\cdot 1,186\approx 249\,000$ kr.`] },
      D`### Uten arbeid
      Hva vil det si å være arbeidsledig? Ikke bare å være uten jobb, for da ville både pensjonister og de fleste skoleelever talt med. I SSBs arbeidskraftundersøkelse må du være uten arbeid, ha søkt arbeid de siste fire ukene *og* kunne begynne innen to uker. Ledigheten i prosent er antall ledige delt på **arbeidsstyrken**, som er de sysselsatte og de ledige til sammen. Den som gir opp å søke, forsvinner ut av både telleren og nevneren. Da synker ledigheten uten at noen har fått jobb.`,
      { f: aars({ start: 2005, slutt: 2025, st: 5, y: [0, 5.6], stegY: 1, h: 240, ynavn: "prosent", serier: [{ d: LEDIG, f: "oransje" }] }), t: "Arbeidsledige i prosent av arbeidsstyrken, 15–74 år. Kilde: SSB, tabell 08517. Undersøkelsen ble lagt om i 2021." },
      { eks: "Ledigheten var 3,2 prosent i 2022 og 4,5 prosent i 2025. Beskriv endringen på tre måter.", navn: "Tre riktige overskrifter", los: [
        D`I prosentpoeng: $4,5-3,2=1,3$. «Ledigheten opp 1,3 prosentpoeng.»`,
        D`I prosent: $\frac{4,5}{3,2}\approx 1,41$. «Ledigheten har økt med 41 prosent.»`,
        D`I personer: fra 96 000 til 136 000. «40 000 flere arbeidsledige.»`,
        D`Alle tre er riktige, og de gir helt forskjellig inntrykk. Når du leser en slik overskrift, spør du hva de to andre ville vært. Skriver du den selv, er det ryddigst å gi både nivået og endringen: «Ledigheten økte fra 3,2 til 4,5 prosent.»`] },
      { feil: "Ledigheten økte fra 3,2 til 4,5 prosent, altså med 1,3 prosent.", rett: D`Det er 1,3 *prosentpoeng*. 1,3 prosent av 3,2 er bare 0,04. Feilen er vanlig, også hos folk som burde vite bedre.` },
      { eks: "Hvor mange var i arbeidsstyrken i 2025?", navn: "Baklengs", los: [
        D`136 000 ledige er 4,5 prosent av arbeidsstyrken $A$: $0,045\cdot A=136\,000$.`,
        D`$A=\frac{136\,000}{0,045}\approx 3,02$ millioner. Siden 4,5 er avrundet, kan det riktige tallet ligge et stykke unna. Med $4,45$ får du 3,06 millioner, og med $4,55$ får du 2,99.`] },
      { tenk: "En partileder sier at ledigheten har gått ned mens partiet satt i regjering. En annen sier at det er flere uten jobb enn før. Kan begge ha rett?", svar: "Ja. Vokser arbeidsstyrken, kan andelen synke selv om antallet øker. De kan også bruke ulike startår, ulike aldersgrupper eller ulike definisjoner. Spør begge om hva de har målt, og fra når." }
    ], oppg: [
      { grad: 1, sp: UTEN + "Et parti gikk fra 20 til 25 prosents oppslutning. Hvor mange prosentpoeng er det? Hvor mange prosent?", svar: "5 prosentpoeng, 25 prosent" },
      { grad: 2, sp: MED + "KPI var 75,2 i 2016 og 100 i 2025. En sykkel kostet 4 000 kr i 2016. Hva ville den kostet i 2025 hvis prisen hadde fulgt KPI?", svar: D`$4000\cdot\frac{100}{75,2}\approx 5\,320$ kr` },
      { grad: 2, sp: MED + "Lønna til en renholder økte med 5,2 prosent et år da prisene steg med 3,1 prosent. Hvor mye økte reallønna?", svar: D`$\frac{1,052}{1,031}\approx 1,0204$, altså 2,0 prosent. (Ikke 2,1, som man får ved å trekke fra.)` },
      { grad: 3, sp: MED + "Blant unge mellom 15 og 24 år var ledigheten 10 prosent i 2022 og 14 prosent i 2025 (SSB). Sammenlign økningen med økningen for alle, fra 3,2 til 4,5. Bruk både prosentpoeng og prosent.", svar: "Unge: 4 prosentpoeng og 40 prosent. Alle: 1,3 prosentpoeng og 41 prosent. Målt i prosent er økningen omtrent lik, men målt i prosentpoeng er den tre ganger så stor for de unge." },
      { grad: 4, sp: MED + "I et land er det 2 850 000 sysselsatte og 150 000 ledige. Så gir 30 000 ledige opp å søke jobb, mens 10 000 av de andre ledige får arbeid. Hva var ledigheten før og etter? Hvor mye av nedgangen skyldes nye jobber?", svar: D`Før: $\frac{150}{3000}=5,00$ %. Etter: $\frac{110}{2970}\approx 3,70$ %. Hadde bare de 10 000 fått jobb, ville den vært $\frac{140}{3000}\approx 4,67$ %. En fjerdedel av nedgangen skyldes jobbene. Resten er folk som ikke telles lenger.` },
      { grad: 5, sp: UTEN + D`Lønna vokser med $l$ prosent og prisene med $p$ prosent. Vis at reallønna vokser med nøyaktig $\frac{l-p}{1+\frac{p}{100}}$ prosent. Når er det trygt å bare trekke fra?`, svar: D`$\frac{1+\frac{l}{100}}{1+\frac{p}{100}}-1=\frac{\frac{l-p}{100}}{1+\frac{p}{100}}$. Gang med 100. Nevneren er nær 1 når prisveksten er liten. Med $p=3$ er feilen bare 3 prosent av svaret. Med $p=50$ er den stor.` }
    ] },
/* ---------------------------------------------------------------- 8E */
  { navn: "Prisene bremser", ferd: ["m12-modell-derivasjon"], km: "KM3140", antall: [0, 1, 1, 1, 0], inn: [
      D`I 2021 begynte prisene å stige fortere enn de hadde gjort på mange år. Strøm, mat og drivstoff ble dyrere omtrent samtidig. Når var det verst? For å svare trenger vi ikke KPI selv, men *vekstfarten* til KPI. Og da trenger vi en funksjon å derivere.`,
      { eks: "Tabellen viser årsgjennomsnittet av KPI. Lag en modell, og finn ut når prisene steg raskest.", navn: "Når var det verst?", los: [
        { t: D`La $t$ være antall år etter 2019:`, f: tabell([["t", "0", "1", "2", "3", "4", "5", "6"], ["KPI", "80,4", "81,5", "84,3", "89,2", "94,1", "97,1", "100"]]) },
        D`*Form:* Økningene er 1,1, 2,8, 4,9, 4,9, 3,0 og 2,9. De blir først større og så mindre. Grafen har altså et vendepunkt. En andregradsfunksjon har aldri det, så vi prøver tredje grad.`,
        D`RegPoly av grad 3 gir $P(t)=-0,161t^3+1,57t^2-0,372t+80,4$. Avvikene er høyst 0,5, så den passer godt.`,
        D`$P'(t)=-0,483t^2+3,14t-0,372$ er vekstfarten, i indekspoeng per år.`,
        D`Den er størst der $P''(t)=-0,966t+3,14=0$, altså $t=\frac{3,14}{0,966}\approx 3,25$. $P'''(t)<0$, så det er et maksimum. $P'(3,25)\approx 4,7$.`,
        D`Et årsgjennomsnitt hører hjemme midt i året, så $t=3$ er sommeren 2022, og $t=3,25$ er tidlig på høsten 2022. Da steg indeksen med omtrent 4,7 poeng i året. Målt i prosent er det $\frac{P'(3,25)}{P(3,25)}\approx\frac{4,7}{90,2}\approx 5,2$ prosent.`] },
      { f: under({ x: [0, 8.2], steg: 1, b: 420, merk: [3.25], xnavn: "t", fs: [{ f: PK, navn: "P(t)", y: [74, 104], stegY: 10, h: 160, farge: "bla", fra: 0, til: 8, nx: .7, ny: 87, punkt: [80.4, 81.5, 84.3, 89.2, 94.1, 97.1, 100].map((v, i) => ({ x: i, y: v })) }, { f: PD, navn: "P'(t)", y: [-3, 5.6], stegY: 2, h: 130, farge: "oransje", fra: 0, til: 7.2, nx: 5.9, ny: 3.9, punkt: [{ x: 3.25 }] }] }), t: "KPI fra 2019 (t = 0) til 2025 (t = 6), modellen og den deriverte. Etter t = 6 er modellen på egen hånd." },
      D`Se hva modellen sier etter 2025. $P'(t)$ blir negativ, og $P(8)\approx 95,5$. Ifølge modellen skulle prisene *falle* med nesten 5 prosent fram til 2027. Det er ingen grunn til å tro det. Et tredjegradspolynom må før eller siden stupe eller stikke av, uansett hva det handler om. Modellen er en god beskrivelse av årene 2019–2025 og en dårlig spåmann.

      Også ved *endene* av datasettet skal du være forsiktig med den deriverte. $P'(6)\approx 1,1$, men prisene steg i virkeligheten med 2,9 poeng det siste året. Kurven er i ferd med å svinge nedover, fordi ingen punkter til høyre holder den oppe.`,
      { regel: D`1. **Velg form** ut fra hvordan dataene endrer seg, og finn modellen med regresjon.
        2. **Kontroller** mot dataene: Er avvikene små og uten mønster?
        3. **Deriver**, og si hva den deriverte betyr, med enhet: «y-enheter per x-enhet».
        4. **Finn det du spør etter:** størst verdi ($f'=0$) eller størst vekstfart ($f''=0$).
        5. **Avgrens:** Skriv hvilke $x$ modellen gjelder for, og vær varsom ved endene.`, navn: "Å derivere en modell" },
      { feil: D`$P'(3,25)=4,7$ betyr at prisene var 4,7 prosent høyere enn året før.`, rett: D`Den deriverte har enheten *indekspoeng per år*, ikke prosent. For å få prosent må du dele på $P(3,25)$. Er indeksen 100, er det samme tall. Ellers er det ikke det.` },
      D`### Det folk mener når de sier «inflasjon»
      **Inflasjonen** er den *relative* vekstfarten til prisene, $\frac{P'(t)}{P(t)}$. Når avisene skriver at «inflasjonen faller», snakker de altså om hvordan den deriverte endrer seg. Prisene selv kan fortsatt stige, bare saktere. Det forklarer hvorfor mange blir irriterte når de hører at inflasjonen er på vei ned: Melka ble jo ikke billigere. De ser på $P$, og økonomen ser på $P'$.`,
      { tenk: D`Fra 9. februar til påske 2026 hadde Siste brikke disse ukene: 418, 431, 452, 447, 436, 455 og 398 spilletimer. Etterspørselsmodellen sa 440. Er modellen bekreftet?`, svar: "Gjennomsnittet er 434, og det er veldig nær. Modellen har fått en ordentlig prøve: Den ble brukt til å spå noe nytt, og det stemte. Det er et mye bedre tegn enn at den passet til de fem ukene den ble laget av. Men sju uker om vinteren sier fortsatt ikke noe om sommeren." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$B(t)=-2t^2+24t+100$ er antall besøkende per dag på en utstilling $t$ uker etter åpningen. Finn $B'(2)$, og forklar hva tallet betyr.`, svar: D`$B'(t)=-4t+24$, $B'(2)=16$. Etter to uker øker besøket med 16 per dag for hver uke som går.` },
      { grad: 2, sp: UTEN + D`Samme modell, $B(t)=-2t^2+24t+100$. Når er besøket størst, og hvor stort er det?`, svar: D`$B'(t)=0$ gir $t=6$. $B(6)=172$ besøkende per dag.` },
      { grad: 3, sp: MED + D`Antall biler med en ny type motor (i tusen) følger $M(t)=-0,5t^3+6t^2+3t+10$, der $t$ er år etter 2018 og $0\leq t\leq 8$. Når var veksten størst, og hvor stor var den? Hva sier modellen om år 2032?`, svar: D`$M'(t)=-1,5t^2+12t+3$, $M''(t)=-3t+12=0$ gir $t=4$ (2022). $M'(4)=27$ tusen biler i året. $M(14)=-144$, som er umulig. Modellen gjelder ikke så langt.` },
      { grad: 4, sp: MED + D`Bruk $P(t)=-0,161t^3+1,57t^2-0,372t+80,4$ til å regne ut den relative vekstfarten $\frac{P'(t)}{P(t)}$ i prosent for $t=1$, $t=3$ og $t=5$. Sammenlign med den virkelige prisveksten fra 2021 til 2022, som var 5,8 prosent.`, svar: D`$t=1$: $\frac{2,285}{81,4}\approx 2,8$ %. $t=3$: $\frac{4,70}{89,1}\approx 5,3$ %. $t=5$: $\frac{3,25}{97,7}\approx 3,3$ %. Tallet 5,8 er gjennomsnittet over hele året fra midten av 2021 til midten av 2022, mens modellen jevner ut toppen.` },
      { grad: 5, sp: UTEN + D`Vis at $\frac{f'(t)}{f(t)}=(\ln(f(t)))'$ når $f(t)>0$. Bruk det til å forklare hvorfor en kurve som er rett på en logaritmisk akse, har konstant prosentvis vekst.`, svar: D`Kjerneregelen: $(\ln(f(t)))'=\frac{1}{f(t)}\cdot f'(t)$. På en logaritmisk akse tegnes $\ln(f(t))$ (ganget med en konstant). Er grafen rett, er den deriverte konstant, altså er $\frac{f'(t)}{f(t)}$ konstant. Veksten er en fast andel av verdien.` }
    ] },
/* ---------------------------------------------------------------- 8F */
  { navn: "Et eget arbeid", km: "KM3132 KM3140", inn: [
      D`I S1 skal du planlegge og gjennomføre et *selvstendig arbeid* med ekte tall om samfunnet og økonomien, og legge fram det du finner. Her er et helt eksempel, slik en elev kunne levert det. Les det som en sensor: Hva er bra, og hva mangler? Vurderingen kommer etterpå.`,
      { les: "Har det blitt dyrere å gå på kafé?", tekst: D`**Spørsmål.** Alt blir dyrere. Men har kafé- og restaurantbesøk blitt dyrere *enn andre ting*? Og går det i så fall fortere eller saktere enn før?

        **Data.** Jeg bruker konsumprisindeksen fra SSB, tabell 14700. Der finnes totalindeksen og en egen indeks for «Serveringstjenester», som er kafeer, restauranter og lignende. Jeg har hentet månedstallene fra 2001 til 2025 og regnet ut gjennomsnittet for hvert år. Tallene ble hentet i desember 2026.

        **Metode.** For hvert år har jeg delt indeksen for servering på totalindeksen og ganget med 100. Jeg kaller det den *relative prisen* $R$. Øker $R$, har servering blitt dyrere sammenlignet med det meste annet. Så har jeg laget en modell med regresjon og derivert den.` },
      { tab: [["År", "Servering", "Alt", "R"], ["2001", "42,4", "56,4", "75,2"], ["2005", "47,9", "59,7", "80,2"], ["2009", "55,8", "65,3", "85,5"], ["2013", "64,1", "69,6", "92,1"], ["2017", "72,5", "76,6", "94,6"], ["2021", "81,6", "84,3", "96,8"], ["2025", "100", "100", "100"]], t: "Hvert fjerde år. Alle 25 årene er brukt i utregningene. 2025 = 100." },
      { les: "Resultat", tekst: D`Fra 2001 til 2025 steg prisen på servering med $\frac{100}{42,4}-1\approx 136$ prosent, mens alle prisene samlet steg med $\frac{100}{56,4}-1\approx 77$ prosent. Den relative prisen økte fra 75,2 til 100, altså med 33 prosent.

        En rett linje passet dårlig. Avvikene var negative i begynnelsen, positive i midten og negative til slutt. Et andregradspolynom passet bedre, med avvik på høyst 1,9:

        $$R(x)=-0,0225x^2+1,589x+74,7$$

        Her er $x$ antall år etter 2001. Den deriverte er $R'(x)=-0,0450x+1,589$. I 2001 økte den relative prisen med $R'(0)\approx 1,6$ poeng i året. I 2025 var det nede i $R'(24)\approx 0,5$.` },
      { f: aars({ start: 2001, slutt: 2025, st: 4, y: [60, 106], stegY: 10, h: 270, ynavn: "R", f: [{ f: RM, fra: 0, til: 24, farge: "bla", navn: "R(x)", navnX: 20, ved: -1 }], punkt: REL.map((v, i) => ({ x: i, y: v, farge: "oransje" })) }), t: "Prisen på servering i forhold til alle priser (2025 = 100). Andreaksen starter på 60. Kilde: SSB, tabell 14700, egne utregninger." },
      { les: "Drøfting og konklusjon", tekst: D`Ja, det har blitt dyrere å gå på kafé enn å kjøpe det meste annet. Men forskjellen øker stadig saktere. Modellen sier at den ville nådd toppen 35 år etter 2001, altså i 2036. Det tør jeg ikke tro på, for det er langt utenfor dataene.

        Hvorfor? Tallene sier ikke det. En mulig forklaring er at servering krever mange folk, og at lønna har steget mer enn prisene. En kelner kan ikke betjene dobbelt så mange bord som i 2001, mens en fabrikk kan ha blitt mye mer effektiv. For å undersøke det kunne jeg sammenlignet med frisører og andre tjenester som gjøres for hånd.

        **Svakheter.** Indeksen er et gjennomsnitt for alle typer steder i hele landet. Den sier hvor mye prisene har *endret* seg, ikke hva noe koster. Den tar heller ikke hensyn til om porsjonene har blitt mindre.` },
      D`### Vurdering
      Her er hva en lærer kunne skrevet.

      - **Spørsmålet** er godt, for det kan besvares med tall, og det er ikke avgjort på forhånd. «Enn andre ting» gjør hele forskjellen.
      - **Data og metode** er beskrevet så godt at en annen kan gjøre det samme. Tabellnummeret og datoen er med. Det som mangler, er *ett* år med full utregning av $R$, så leseren kan se nøyaktig hva som er gjort.
      - **Modellen** er begrunnet med avvikene, ikke bare med at den «så fin ut». Den deriverte er tolket med ord og enhet.
      - **Drøftingen** skiller mellom hva tallene viser, og hva eleven *tror*. Det er det som løfter arbeidet mest.
      - **Det største hullet:** Hovedfunnet er at økningen bremser, og det hviler på $R'(24)$, som ligger helt i enden av datasettet. Eleven burde ha prøvd om det holder på en annen måte.

      Det siste kan rettes opp med noen få linjer. Slik kunne eleven ha gjort det:`,
      { eks: D`Kontroller påstanden om at den relative prisen økte saktere mot slutten, uten å bruke modellen.`, navn: "En kontroll som løfter arbeidet", los: [
        D`Først den utregningen som manglet: I 2013 var $R=\frac{64,1}{69,6}\cdot 100\approx 92,1$.`,
        D`Gjennomsnittlig vekstfart 2001–2013: $\frac{92,1-75,2}{12}\approx 1,41$ poeng i året.`,
        D`Gjennomsnittlig vekstfart 2013–2025: $\frac{100-92,1}{12}\approx 0,66$ poeng i året.`,
        D`Den andre halvparten av perioden hadde under halvparten så rask økning. Konklusjonen holder altså også uten modellen. Hvor *mye* den bremser, er mer usikkert: Et tredjegradspolynom gir $R'(24)\approx 0,2$ i stedet for 0,5. Et ærlig svar er «mellom 0,2 og 0,7 poeng i året».`] },
      D`Legg merke til at kontrollen bare bruker tre verdier av $R$ og gjennomsnittlig vekstfart fra kapittel 4. Når et enkelt og et avansert verktøy gir samme svar, er det mye lettere å tro på det.`,
      { gjor: D`**Slik kommer du i gang.** Gå til ssb.no/statbank. Velg et tema, åpne en tabell, og velg variabler og år. Last ned som regneark. Skriv ned tabellnummeret og datoen. Bruk så skjemaet:

        - Mitt spørsmål: …
        - Tallene jeg trenger, og hvor de finnes: …
        - Det jeg *tror* jeg kommer til å finne: …
        - Det som kan gjøre svaret misvisende: …

        Skriv det tredje punktet *før* du ser på tallene. Det er den enkleste måten å oppdage at du tok feil på, og det er da du lærer noe.`, navn: "Ditt eget arbeid" }
    ], oppg: [
      { grad: 1, sp: MED + "Regn ut den relative prisen på servering i 2010, da indeksen for servering var 57,8 og totalindeksen 66,9.", svar: D`$\frac{57,8}{66,9}\cdot 100\approx 86,4$` },
      { grad: 2, sp: "Hvilke av disse spørsmålene egner seg til et arbeid med SSB-tall? Forklar.\n\na) Er det for dyrt å bo i Oslo?\n\nb) Har leieprisene i Oslo steget mer enn lønna siden 2015?\n\nc) Hvor mange innbyggere har Norge?", svar: svar("Nei, ikke slik det står. «For dyrt» er en mening. Det må gjøres om til noe som kan måles.", "Ja. Det kan besvares med to tallrekker, og svaret er ikke opplagt.", "Nei. Det er bare ett oppslag, og det er ingenting å analysere.") },
      { grad: 3, sp: MED + D`Bruk modellen $R(x)=-0,0225x^2+1,589x+74,7$ til å finne den relative prisen i 2015 og hvor fort den økte da. Den virkelige verdien var 93,4. Hva er avviket?`, svar: D`$R(14)\approx 92,5$ og $R'(14)\approx 0,96$ poeng per år. Avviket er omtrent $0,9$.` },
      { grad: 4, sp: "En elev vil undersøke «om innvandring påvirker ledigheten» og har funnet at begge økte i en periode. Skriv en kort tilbakemelding som hjelper eleven videre, både om metode og om ordvalg.", svar: "For eksempel: Du har funnet samvariasjon i én periode. Se på flere perioder og flere land, og let etter en tredje ting som påvirker begge, som tilstanden i økonomien. Definer hva du mener med begge ordene, og oppgi tabellene. Skriv «i denne perioden økte begge», ikke «fører til». Spør også hvem som skal lese det, og om overskriften din lover mer enn tallene kan holde." },
      { grad: 5, sp: "Lag en plan på én side for et eget arbeid. Den skal inneholde spørsmål, datakilde med tabellnummer, metode med minst én modell og én derivert som betyr noe, to mulige feilkilder, og hvordan du vil vise resultatet. Bytt med en medelev, og vurder hverandres planer etter lista i delkapitlet.", svar: "Et godt svar har et spørsmål som kan få et uventet svar, en kilde en annen kan finne igjen, en begrunnelse for valg av modell, og en derivert med enhet og tolkning («hvor mye øker … per år»). Feilkildene skal være konkrete for akkurat disse tallene." }
    ] },
/* ---------------------------------------------------------------- 8G */
  { navn: "Test deg selv", km: "KM3132 KM3140", inn: [
      D`Kapitlet har handlet om å gå fra tall til modell og tilbake til virkeligheten. Den siste biten er den som oftest blir glemt. Her er en sjekkliste du kan bruke på dine egne svar, og på andres. Ingen av spørsmålene krever regning. De krever at du stopper opp:`,
      { tab: [["Spørsmål", "Fordi …"], ["Hvem har målt, og når?", "Tall uten kilde kan ikke kontrolleres."], ["Prosent av hva?", "Prosent og prosentpoeng er ikke det samme."], ["Per hvem?", "Store steder har mer av alt."], ["Hvor starter aksen?", "En kuttet akse forstørrer forskjeller."], ["Har avvikene et mønster?", "Da har modellen feil form."], ["Innenfor eller utenfor dataene?", "Utenfor er det en gjetning."], ["Kan noe tredje forklare begge?", "Samvariasjon er ikke årsak."]], t: "Sju spørsmål til et tall" },
      { eks: "Et treningssenter har notert antall medlemmer ved nyttår: 800, 920, 1 058 og 1 217 (år 0, 1, 2 og 3). Finn en modell, og bruk den til å finne vekstfarten etter tre år. Senteret har plass til 2 000. Når er det fullt?", navn: "En hel oppgave", los: [
        D`*Form:* $\frac{920}{800}=1,15$, $\frac{1058}{920}=1,15$ og $\frac{1217}{1058}\approx 1,150$. Samme faktor hvert år, altså eksponentiell.`,
        D`*Modell:* $M(t)=800\cdot 1,15^t$. Her trengs ikke regresjon, for faktoren er den samme hele veien.`,
        D`*Vekstfart:* $M'(t)=800\cdot\ln(1,15)\cdot 1,15^t$, så $M'(3)\approx 170$. Etter tre år øker medlemstallet med omtrent 170 i året.`,
        D`*Fullt:* $1,15^t=2,5$ gir $t=\frac{\ln(2,5)}{\ln(1,15)}\approx 6,56$, altså midt i det sjuende året.`,
        D`*Vurdering:* Det er tre og et halvt år utenfor dataene. Et nytt senter i nabolaget eller et mettet marked vil bremse veksten. Svaret er et anslag på det *tidligste* tidspunktet det er rimelig å regne med.`] },
      { f: graf({ x: [0, 7.6], y: [0, 2300], steg: 1, stegY: 500, h: 250, xnavn: "år", ynavn: "medlemmer", f: [{ f: t => 800 * 1.15 ** t, fra: 0, til: 3, farge: "bla" }, { f: t => 800 * 1.15 ** t, fra: 3, til: 7.2, farge: "bla", stiplet: true, navn: "M(t)", navnX: 4.6, ved: 1 }, { f: () => 2000, stiplet: true, farge: "rod" }], punkt: [[0, 800], [1, 920], [2, 1058], [3, 1217]].map(([x, y]) => ({ x, y, farge: "oransje" })).concat([{ x: 6.56, y: 2000, farge: "rod" }]) }), t: "Hel strek der det finnes data, og stiplet der vi gjetter. Den vannrette linja er plassen de har." },
      D`Legg merke til at figuren skiller mellom det vi vet og det vi tror. Det koster ingenting å tegne slik, og leseren ser med én gang hvor modellen begynner å gjette.

      ### Regresjon på eksamen
      På den skriftlige eksamen i S1 fra våren 2027 har du ikke datamaskin på noen av delene. Du kan derfor ikke gjøre selve regresjonen. Men du kan få *oppgitt* en modell og bli bedt om å vurdere avvik, velge mellom to modeller, derivere, tolke og kritisere. Det er den delen av arbeidet som krever et menneske. I det selvstendige arbeidet og på prøver i klassen kan du bruke alle verktøy læreren din tillater.

      ### Tilbake til arket på døra
      Hva burde stå i Ylvas kassabok? «Tirsdag, 400 kr» er et godt tall. Det er målt, det har en enhet, og det kan legges sammen med andre tall. Det er fristende å tro at det som kan føres i en tabell, er viktigere enn det som ikke kan det. Statistikere er de første til å advare mot det. De vet hvor mye arbeid som ligger bak hver rute i tabellen, og hvor mange spørsmål som måtte legges bort for at den skulle bli så ryddig.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Verdien av en maskin synker fra 80 000 til 60 000 kr på ett år. Sett opp en eksponentiell og en lineær modell. Hva sier hver av dem om år 4?`, svar: D`$80\,000\cdot 0,75^t$ gir $80\,000\cdot\frac{81}{256}=25\,312,50$ kr. $80\,000-20\,000t$ gir 0 kr.` },
      { grad: 2, sp: MED + "KPI steg fra 94,1 i 2023 til 97,1 i 2024. Hvor stor var prisveksten i prosent?", svar: D`$\frac{97,1}{94,1}\approx 1,032$, altså 3,2 prosent` },
      { grad: 3, sp: MED + D`Antall brukere av en nettavis (i tusen) følger $U(t)=90-60\cdot 0,7^t$, der $t$ er år etter starten. Hvor mange var det ved starten? Hvor mange kan det bli? Hvor fort øker tallet etter to år?`, svar: D`$U(0)=30$ tusen. Det nærmer seg 90 tusen. $U'(t)=-60\ln(0,7)\cdot 0,7^t$, så $U'(2)\approx 10,5$ tusen per år.` },
      { grad: 3, sp: "En avis skriver: «Kriminaliteten er doblet!» I teksten står det at antallet saker i en liten kommune gikk fra 3 til 6. Hva er riktig, hva er misvisende, og hvordan ville du skrevet det?", svar: "Doblingen er riktig regnet. Men 3 og 6 er så små tall at slike svingninger kommer av seg selv, og «kriminaliteten» er videre enn det som er telt. Bedre: «Seks anmeldte saker i fjor, mot tre året før. Tallene er små og svinger mye.»" },
      { grad: 4, sp: MED + D`Gjelda til et land er 4 000 milliarder og vokser med 5 prosent i året. Verdien av alt som lages i landet (BNP), er 6 000 milliarder og vokser med 3 prosent. Finn et uttrykk for gjelda i prosent av BNP etter $t$ år, og finn ut når den passerer 90 prosent.`, svar: D`$g(t)=\frac{4000\cdot 1,05^t}{6000\cdot 1,03^t}\cdot 100\approx 66,7\cdot 1,0194^t$. $1,0194^t=1,35$ gir $t=\frac{\ln(1,35)}{\ln(1,05)-\ln(1,03)}\approx 15,6$ år.` },
      { grad: 5, sp: MED + D`To modeller for et datasett med åtte målinger ($x=0, 1, \ldots, 7$) er $f(x)=2x+10$ og $g(x)=0,1x^2+1,3x+10,7$. Avvikene for $f$ er 0,8, −0,1, −0,1, −0,6, −0,4, −0,5, 0,2 og 0,7. Avvikene for $g$ er 0,1, −0,2, 0,2, −0,1, 0,1, −0,2, 0,1 og 0. Hvilken modell vil du velge? Bruk både summen av kvadratene og mønsteret i avvikene. Hva ville du undersøkt før du brukte modellen til å spå?`, svar: D`Sum av kvadrater: 1,96 for $f$ og 0,16 for $g$. Avvikene for $f$ danner en skål (pluss, minus, pluss), mens de for $g$ hopper uten mønster. $g$ har altså bedre form, og ikke bare lavere sum. Før jeg spådde, ville jeg spurt hvorfor sammenhengen skulle krumme oppover, og om det finnes en grense. Utenfor målingene skiller modellene lag: For $x=30$ gir de 70 og omtrent 140.` }
    ] }
  ],
  sam: [
    "Still et spørsmål, hent og rydd, regn ut, vis ærlig, og svar med forbehold. Regn per innbygger når du sammenligner steder.",
    "Regresjon gjør summen av kvadratene av avvikene minst mulig. Mønster i avvikene betyr feil form.",
    D`Eksponentiell vekst: $N(t)=N_0\cdot a^t=N_0\cdot e^{kt}$. Fordoblingstid $\frac{\ln(2)}{\ln(a)}$, omtrent $\frac{70}{p}$ perioder ved $p$ prosent.`,
    "Del indekser på hverandre. Skill mellom prosent og prosentpoeng. Reallønn: lønnsfaktor delt på prisfaktor.",
    D`$f'$ til en modell er vekstfarten, med enhet. Veksten er størst der $f''=0$. Vær varsom ved endene og utenfor dataene.`,
    "Et selvstendig arbeid skal kunne gjentas av en annen, og det skiller mellom det tallene viser, og det du tror."
  ],
  samf: F.svg(460, 176, [["Spørsmål", "bla", "Hva vil du", "vite?"], ["Data", "turkis", "Hvem har målt,", "og hva?"], ["Modell", "oransje", "Form, avvik,", "derivert"], ["Svar", "gronn", "Hva viser den,", "og hva ikke?"]].map(([n, f, a, c], i) => { const x = 6 + i * 114; return `<rect x="${x}" y="20" width="102" height="96" rx="6" fill="${FARGE[f]}" fill-opacity=".18" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(x + 51, 46, n, { s: 16.5 }) + F.tx(x + 51, 76, a, { s: 13, v: 600 }) + F.tx(x + 51, 95, c, { s: 13, v: 600 }) + (i < 3 ? F.linje(x + 102, 68, x + 113, 68, { b: 2.4, pil: true }) : ""); }).join("") + `<path d="M399 116V148H57V121" fill="none" stroke="${FARGE.graa}" stroke-width="2.2" stroke-dasharray="6 5"/><path d="M50 128L57 117L64 128" fill="none" stroke="${FARGE.graa}" stroke-width="2.2"/>` + tx(228, 153, "Et godt svar gir et nytt spørsmål", { s: 14.5 }), { alt: "Fra spørsmål til svar", maks: 520 })
}
])];
}
