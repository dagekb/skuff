/* Lærebok: Matte 1T, kapittel 11–12. Se matte-1t.js for figurhjelperne. */
{
const { tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-1t"].hj;
BOKER["matte-1t"].mer = [...(BOKER["matte-1t"].mer || []), () => [
{ navn: "Modellering", laer: [
    "Finne ut hva som varierer i en situasjon, og sette opp en formel",
    "Bruke regresjon til å finne en modell som passer til målinger",
    "Vurdere hvor godt en modell passer, og hvor den slutter å gjelde",
    "Lese tekster med tall kritisk, og kontrollere påstander med egen regning"],
  inn: [D`Statistikeren George Box skrev at alle modeller er gale, men at noen er nyttige. En modell er et forenklet bilde av virkeligheten. Et kart viser ikke hvert tre, og nettopp derfor kan du bruke det. På samme måte tar en matematisk modell med det viktigste og lar resten ligge.

  Spørsmålet er derfor aldri om en modell er *sann*. Spørsmålet er om den er god nok til det vi skal bruke den til, og når den slutter å være det. I dette kapitlet lager du modeller på to måter: ved å tenke deg fram til formelen, og ved å tilpasse en funksjon til målte tall.`],
  del: [
  { navn: "Fra situasjon til formel", ferd: ["m11-formeloppsett"], inn: [
      D`En brusboks rommer 33 cl. Hvordan bør den se ut for at det skal gå med minst mulig metall? Høy og smal, eller lav og bred? Vi begynner som alltid med å spørre: Hva er **fast**, og hva **varierer**?

      Volumet er fast, 330 cm³. Radien $r$ og høyden $h$ varierer. Overflaten varierer også, og det er den vi er ute etter.`,
      { f: F.svg(210, 200, `<path d="M40 48v120a62 17 0 0 0 124 0v-120" fill="${FARGE.bla}" fill-opacity=".15" stroke="${FARGE.ink}" stroke-width="2.6"/><ellipse cx="102" cy="48" rx="62" ry="17" fill="${FARGE.bla}" fill-opacity=".25" stroke="${FARGE.ink}" stroke-width="2.6"/><path d="M40 168a62 17 0 0 1 124 0" fill="none" stroke="${FARGE.graa}" stroke-width="2" stroke-dasharray="6 5"/>` + F.linje(102, 48, 164, 48, { f: "rod", b: 3 }) + tx(133, 41, "r", { f: "rod" }) + tx(178, 113, "h", { f: "rod" }), { alt: "Sylinder med radius r og høyde h", maks: 210 }), t: D`Boksen som sylinder` },
      { eks: D`Finn en formel for overflaten av boksen som bare inneholder radien $r$.`, los: [
        D`Overflaten er topp, bunn og sideflate. Klipper vi opp sideflaten, får vi et rektangel med bredden $2\pi r$ og høyden $h$: $O=2\pi r^2+2\pi rh$.`,
        D`Det er to variabler. Volumet binder dem sammen: $\pi r^2h=330$, så $h=\frac{330}{\pi r^2}$.`,
        D`Sett inn: $2\pi r\cdot\frac{330}{\pi r^2}=\frac{660}{r}$. Altså $O(r)=2\pi r^2+\frac{660}{r}$, der $r>0$.`,
        D`Kontroll med et enkelt tall: $r=2$ gir $h\approx 26,3$ og $O\approx 25,1+330=355,1$. Det stemmer med $2\pi\cdot 4+2\pi\cdot 2\cdot 26,3$.`] },
      { f: graf({ x: [0, 8], y: [0, 500], stegY: 100, h: 250, xnavn: "cm", ynavn: "cm²", f: [{ f: r => 2 * Math.PI * r * r + 660 / r, fra: 1.36, til: 7.9, navn: "O", navnX: 6.5, ved: 1 }], punkt: [{ x: 3.74, y: 264.4, farge: "rod" }] }, M => tx(M.X(3.74), M.Y(264) + 24, "(3,74; 264)", { f: "rod", s: 15 })), t: "Overflaten som funksjon av radien. Graftegneren finner bunnpunktet." },
      D`Den beste radien er omtrent 3,7 cm, og da er høyden 7,5 cm. Boksen er like høy som den er bred. Men går du i butikken, er en vanlig 33 cl boks omtrent 6,6 cm bred og 11,5 cm høy. Har fabrikken regnet feil?

      Nei, vi har forenklet. Modellen regner med at metallet er like tykt overalt. I virkeligheten er lokket mye tykkere enn sidene, og da lønner det seg å gjøre det mindre. En smal boks er også lettere å holde rundt. Modellen er altså ikke feil regnet, men den mangler noe som viser seg å være viktig. Slik er modellering: Vi lager en enkel modell, sammenlikner med virkeligheten, og forbedrer.`,
      { regel: D`1. **Hva spørres det om?** Det blir funksjonsverdien.
        2. **Hva varierer, og hva er fast?** Gi det som varierer, bokstaver. Skriv hva de betyr, med enhet.
        3. **Hva henger sammen?** Bruk det til å få én variabel.
        4. **Hvilke verdier er mulige?** Det blir definisjonsmengden.
        5. **Stemmer det?** Kontroller med et tall du kan regne ut i hodet.`, navn: "Fra tekst til funksjon" },
      { eks: D`En ballong med 6 liter luft tas med ned i sjøen. Trykket er 1 bar ved overflaten og øker med omtrent 1 bar for hver tiende meter. Volumet av luft er omvendt proporsjonalt med trykket. Finn volumet som funksjon av dybden.`, los: [
        D`Dybden $d$ i meter varierer. Trykket er $p(d)=1+0,1d$ bar, en lineær funksjon.`,
        D`Omvendt proporsjonalt betyr at volum ganger trykk er konstant. Ved overflaten er det $6\cdot 1=6$. Altså er $V(d)=\frac{6}{1+0,1d}$ for $d\geq 0$.`,
        D`Utforsk: $V(10)=\frac{6}{2}=3$, $V(20)=\frac{6}{3}=2$ og $V(30)=\frac{6}{4}=1,5$. De første 10 meterne tar halvparten.`,
        D`Den vannrette asymptoten er $y=0$. Volumet kan bli så lite vi vil, men aldri null. Derfor må dykkere aldri holde pusten på vei *opp*: Lufta i lungene ville fra 10 meters dyp utvidet seg til det dobbelte.`] },
      { feil: D`En bil koster 500 kr i leie og 90 øre per kilometer, så $P(x)=90x+500$.`, rett: D`Enhetene må være like. 90 øre er 0,90 kr: $P(x)=0,90x+500$. Kontroller med 100 km: 590 kr er rimelig, 9500 kr er det ikke.` },
      { tenk: D`En eske med lokk skal ha kvadratisk bunn med side $x$ dm og romme 8 dm³. Finn overflaten som funksjon av $x$. Hvilken $x$ tror du gir minst overflate?`, svar: D`Høyden er $\frac{8}{x^2}$, så $O(x)=2x^2+4x\cdot\frac{8}{x^2}=2x^2+\frac{32}{x}$. Terningen med $x=2$ er best: $O(2)=24$ dm². (For eksempel er $O(1)=34$ og $O(4)=40$.)` }
    ], oppg: [
      { grad: 2, sp: D`Et stearinlys er 24 cm høyt når det tennes, og brenner ned 1,6 cm i timen. Sett opp en funksjon for høyden, og finn definisjonsmengden.`, svar: D`$h(t)=24-1,6t$. Lyset er brent ned når $t=15$, så $D_h=[0, 15]$ (timer).` },
      { grad: 4, sp: D`Et vindu har form som et rektangel med en halvsirkel på toppen. Omkretsen av hele vinduet er 6 m. La bredden være $2r$. Finn et uttrykk for arealet som bare inneholder $r$.`, linjer: 5, svar: D`$2r+2h+\pi r=6$ gir $h=3-r-\frac{\pi r}{2}$. $A(r)=2rh+\frac{\pi r^2}{2}=6r-2r^2-\frac{\pi r^2}{2}$.` },
      { grad: 5, sp: D`To biler kjører fra samme kryss, den ene rett nord i 60 km/h, den andre rett øst i 80 km/h. Den andre starter en halv time senere. Finn avstanden mellom dem $t$ timer etter at den første startet, for $t\geq 0,5$. Når er den 100 km?`, linjer: 5, svar: D`$a(t)=\sqrt{(60t)^2+(80(t-0,5))^2}=\sqrt{10\,000t^2-6400t+1600}$. $a(t)=100$ gir $100t^2-64t-84=0$ og $t\approx 1,29$ timer, ca. 1 t 17 min.` }
    ] },
  { navn: "Regresjon", ferd: ["m11-regresjon"], inn: [
      D`Ofte finnes det ingen formel vi kan tenke oss fram til. Vi har bare målinger. Tabellen viser hvor mye CO₂ det har vært i lufta på Mauna Loa, og punktene ligger nesten på en linje. **Regresjon** er å finne den funksjonen som passer best til slike punkter. Vi bestemmer hvilken *type* funksjon det skal være, og et digitalt verktøy finner tallene.`,
      { tab: [[D`År etter 1960, $x$`, "0", "10", "20", "30", "40", "50", "60"], [D`CO₂ i ppm, $y$`, "316,91", "325,68", "338,76", "354,45", "369,71", "390,10", "414,21"]], t: "Årsmiddel. Kilde: NOAA Global Monitoring Laboratory" },
      D`### Hva betyr «best»?
      For hvert punkt finnes et **avvik**: den målte verdien minus verdien modellen gir. Noen er positive og noen negative. Verktøyet kvadrerer alle avvikene, legger dem sammen og velger den funksjonen som gjør summen så liten som mulig. Det heter **minste kvadraters metode**. Kvadratene sørger for at pluss og minus ikke opphever hverandre, og at store avvik teller mye.`,
      { f: graf({ x: [0, 6], y: [0, 8], h: 250, xnavn: "x", ynavn: "y", f: [{ f: x => 1.1 * x + 1, navn: "modell", navnX: 5.3, ved: -1 }], punkt: [[1, 2.9], [2, 2.4], [3, 5.1], [4, 4.6], [5, 7.1]].map(([x, y]) => ({ x, y, farge: "gronn" })) }, M => [[1, 2.9], [2, 2.4], [3, 5.1], [4, 4.6], [5, 7.1]].map(([x, y]) => F.linje(M.X(x), M.Y(y), M.X(x), M.Y(1.1 * x + 1), { f: "rod", b: 3 })).join("") + tx(M.X(3) - 10, M.Y(4.85) + 4, "avvik", { f: "rod", s: 15, a: "end" })), t: "De røde strekene er avvikene. Regresjon gjør summen av kvadratene så liten som mulig." },
      { eks: D`Finn en lineær modell for CO₂-innholdet med et digitalt verktøy, og tolk tallene.`, los: [
        D`Skriv de to radene inn i regnearket i graftegneren, merk tallene og velg regresjonsanalyse med lineær modell.`,
        D`Vi får omtrent $f(x)=1,61x+310,2$ med $R^2\approx 0,979$.`,
        D`Stigningstallet betyr at mengden i gjennomsnitt øker med 1,61 ppm per år. Konstantleddet er verdien modellen gir i 1960. Den målte var 316,91, så avviket er 6,7.`] },
      D`Tallet $R^2$ ligger mellom 0 og 1 og sier hvor godt modellen passer til *målingene*. Er det 1, ligger alle punktene på grafen. 0,979 høres flott ut. Men se på alle avvikene i rekkefølge: 6,7, $-0,6$, $-3,6$, $-4,1$, $-4,9$, $-0,6$ og 7,4. De er positive i endene og negative i midten. Det er et **mønster**, og et mønster betyr at modellen har feil form. Målingene krummer oppover.`,
      { eks: D`Prøv en andregradsmodell på de samme tallene. Bruk begge modellene til å anslå verdien for 2025, og sammenlikn med det som faktisk ble målt, 427,35 ppm.`, los: [
        D`Regresjon med polynom av grad 2 gir omtrent $g(x)=0,0134x^2+0,810x+316,8$ med $R^2\approx 0,9995$. Alle avvikene er nå mindre enn 1,5, og de har ikke noe tydelig mønster.`,
        D`2025 er $x=65$. Den lineære gir $f(65)=1,61\cdot 65+310,2\approx 414,9$.`,
        D`Andregradsmodellen gir $g(65)=0,0134\cdot 65^2+0,810\cdot 65+316,8\approx 426,1$.`,
        D`Den lineære bommer med over 12 ppm, den andre med litt over 1. Målingen fra 2025 var ikke med da vi lagde modellen, så dette er en ærlig prøve.`] },
      { f: graf({ x: [0, 70], y: [300, 440], steg: 10, stegY: 20, h: 270, xnavn: "år", ynavn: "ppm", f: [{ f: x => 1.61 * x + 310.2, farge: "graa", stiplet: true, navn: "f", navnX: 66, ved: -1 }, { f: x => .01338 * x * x + .8104 * x + 316.84, fra: 0, til: 69, navn: "g", navnX: 55, ved: 1 }], punkt: [...[316.91, 325.68, 338.76, 354.45, 369.71, 390.10, 414.21].map((y, i) => ({ x: i * 10, y, farge: "gronn" })), { x: 65, y: 427.35, farge: "rod" }] }), t: "Målingene, den lineære modellen (stiplet) og andregradsmodellen. Det røde punktet er målingen fra 2025." },
      D`Verktøyet gjør altså noe du kunne gjort selv, bare med mye mer regning. Dette programmet regner ut summen av kvadratene for begge modellene:`,
      { f: kode(["x = [0, 10, 20, 30, 40, 50, 60]", "y = [316.91, 325.68, 338.76, 354.45, 369.71, 390.10, 414.21]", "", "def lin(x):", "    return 1.61*x + 310.2", "", "def kvad(x):", "    return 0.01338*x**2 + 0.8104*x + 316.84", "", "for modell in [lin, kvad]:", "    s = 0", "    for i in range(7):", "        avvik = y[i] - modell(x[i])", "        s = s + avvik**2", "    print(round(s, 1))"], { ut: ["154.2", "3.8"] }), t: "Summen av kvadratene av avvikene for to modeller" },
      D`Linje 1 og 2 er **lister** med målingene. Linje 12 lar $i$ gå fra 0 til 6, og $y[i]$ er tall nummer $i$ i lista, der vi teller fra null. Linje 13 regner ut avviket, og linje 14 legger til kvadratet. Prøv å endre 1.61 eller 310.2 litt. Du klarer ikke å få den første summen særlig lavere.

      ### Hvor langt gjelder modellen?
      Å bruke en modell mellom målingene kalles **interpolasjon** og er som regel trygt. Å bruke den utenfor kalles **ekstrapolasjon**, og da må vi være forsiktige. $g(-60)$ skulle gi verdien for år 1900. Modellen sier 316 ppm, omtrent det samme som i 1960, men målinger i gamle iskjerner viser at det var rundt 296. Modellen er laget for 1960–2020. Den vet ingenting om resten.

      Området der modellen er til å stole på, kalles **gyldighetsområdet**. Tenk alltid gjennom det, og begrunn det med situasjonen.`,
      { eks: D`Andelen elbiler blant nye personbiler i Norge var 0,3, 1,4, 2,8, 5,5 og 12,5 % i årene 2010 til 2014 (SSB, tabell 14020). Lag en eksponentiell modell, og vurder den.`, los: [
        D`Med $x$ som år etter 2010 gir regresjon omtrent $E(x)=0,41\cdot 2,42^x$. Tallene passer ganske bra i de fem årene.`,
        D`Vekstfaktoren betyr at andelen økte med 142 % per år, altså mer enn en dobling.`,
        D`Modellen gir $E(6)\approx 82$ % for 2016 og $E(7)\approx 199$ % for 2017. Det siste er **umulig**, for en andel kan ikke bli over 100 %.`,
        D`De virkelige tallene var 15,6 % i 2016 og 20,8 % i 2017. Først i 2025 var andelen oppe i 95,9 %. Eksponentiell vekst varer aldri evig når det finnes et tak.`] },
      { tab: [["Mønster i punktene eller situasjonen", "Prøv denne typen"], ["Like stor økning hver gang", "Lineær"], ["Samme prosent hver gang", "Eksponentiell"], ["Går opp og så ned, eller bøyer jevnt", "Polynom av grad 2"], [D`Går gjennom origo, og dobling av $x$ gir en fast faktor`, "Potens"]], t: "Velg ut fra både punktene og det du vet om situasjonen." },
      { eks: D`Tabellen viser hvor langt seks planeter er fra sola (i jordavstander, AE) og hvor mange jordår de bruker på en runde. Finn en modell, og bruk den på Uranus, som er 19,19 AE unna.`, los: [
        { t: D`Dataene:`, f: tabell([["Planet", "Merkur", "Venus", "Jorda", "Mars", "Jupiter", "Saturn"], ["AE", "0,387", "0,723", "1", "1,524", "5,203", "9,58"], ["År", "0,241", "0,615", "1", "1,881", "11,86", "29,4"]]) },
        D`Med avstand 0 ville omløpstiden vært 0, så en potensfunksjon er rimelig. Regresjon gir $T(a)=1,00\cdot a^{1,50}$, med nesten ingen avvik.`,
        D`Uranus: $T(19,19)=19,19^{1,5}\approx 84,1$ år. Den virkelige verdien er 84,0 år.`,
        D`Her virker ekstrapolasjonen godt. Grunnen er at modellen ikke er tilfeldig: Johannes Kepler oppdaget denne loven i 1618, og Newton viste at den følger av tyngdekraften.`] },
      { feil: D`Vi velger grad 6, for da er $R^2=1$.`, rett: D`Et polynom av grad 6 kan gå nøyaktig gjennom sju punkter uansett hva de viser. Mellom og utenfor dem kan det svinge vilt. En enkel modell med litt avvik er nesten alltid bedre enn en innviklet uten.` },
      { tenk: D`En baby er 50 cm ved fødselen og vokser 25 cm det første året. Hvor lang er «modellen» $L(x)=25x+50$ etter 18 år? Hva er et rimelig gyldighetsområde?`, svar: D`$L(18)=500$ cm, altså fem meter. Modellen passer i det første året, og kanskje litt til. Barn vokser saktere etter hvert.` }
    ], oppg: [
      { grad: 3, sp: D`Folketallet i Norge (i tusen, 1. januar, SSB) var 4606, 4858, 5166, 5368 og 5594 i årene 2005, 2010, 2015, 2020 og 2025. Finn en lineær modell med $x$ som år etter 2005. Hva gir den for 2026, og hvor stort er avviket når tallet ble 5627?`, svar: D`Omtrent $f(x)=49,7x+4621$. $f(21)\approx 5665$. Avviket er $5627-5665=-38$, altså 38 000 personer færre enn modellen.` },
      { grad: 4, sp: D`Bruk modellen fra forrige oppgave til å regne deg tilbake til 1951. Da var det 3280 tusen innbyggere. Hva forteller det om gyldigheten? Når sier modellen at folketallet var null?`, svar: D`$f(-54)\approx 1937$, langt under det riktige. Modellen gir null for $x\approx -93$, altså rundt 1912, og det er tydelig galt. Den gjelder bare rundt årene 2005–2025.` },
      { grad: 5, sp: abc(D`Målingene er $(1, 2)$, $(2, 5)$ og $(3, 6)$. Vi prøver modellene $y=ax$.`, D`Vis at summen av kvadratene av avvikene er $S(a)=14a^2-60a+65$.`, D`Finn den $a$ som gjør $S$ minst.`), linjer: 6, svar: svar(D`$(2-a)^2+(5-2a)^2+(6-3a)^2$ $=4-4a+a^2+25-20a+4a^2+36-36a+9a^2$ $=14a^2-60a+65$`, D`$S'(a)=28a-60=0$ gir $a=\frac{15}{7}\approx 2,14$. Dette er regresjon for hånd.`) }
    ] },
  { navn: "Matematikk i tekster", ferd: ["m11-mattetekst"], antall: 0, inn: [
      D`«Dobbelt så mange får sykdommen.» «Prisene faller kraftig.» «Ni av ti er fornøyd.» Tall i tekster ser ut som fakta, men de er valgt ut av noen som vil fortelle deg noe. Ofte er tallene riktige, og likevel er inntrykket galt. Da trenger du ikke avansert matematikk. Du trenger å stille de riktige spørsmålene.`,
      { regel: D`1. **Hva sier teksten egentlig?** Skriv påstanden med egne ord.
        2. **Av hva?** Prosent av hva, dobbelt av hva, flere enn når?
        3. **Hvilke tall trenger jeg, og hvilke mangler?**
        4. **Regn etter.** Stemmer det, omtrent?
        5. **Hvem har laget teksten,** og hva er kilden?`, navn: "Fem spørsmål til en tekst med tall" },
      { eks: D`I 2023 var 82,4 % av nye personbiler i Norge elbiler. I 2024 var andelen 88,9 % (SSB, tabell 14020). En overskrift sier: «Elbilandelen økte med 6,5 prosent.» En annen: «Nesten 9 av 10 norske biler er elbiler.» Vurder begge.`, los: [
        D`$88,9-82,4=6,5$. Det er forskjellen mellom to prosenttall, altså 6,5 **prosentpoeng**.`,
        D`Økningen i prosent er $\frac{88,9-82,4}{82,4}\approx 0,079$, altså 7,9 %. Den første overskriften bruker feil ord.`,
        D`Den andre har glemt ordet *nye*. Tallet gjelder biler solgt det året. På veiene kjører også millioner av biler kjøpt tidligere, så andelen av *alle* biler er mye lavere.`] },
      D`### Relativ og absolutt endring
      «Medisinen øker risikoen med 50 %» høres skremmende ut. Men er risikoen i utgangspunktet 2 av 10 000, blir den 3 av 10 000. Da er det ett ekstra tilfelle per 10 000 personer. Endringen på 50 % er **relativ**, den på ett tilfelle er **absolutt**. En god tekst oppgir begge. Finner du bare den ene, bør du lete etter den andre.

      ### Diagrammer som lurer øyet
      I et søylediagram sammenlikner øyet *høydene*. Det er bare rettferdig når aksen begynner på null.`,
      { f: (() => { const sy = (x0, fra, til, tekst) => { const Y = v => 150 - (v - fra) / (til - fra) * 112; let s = F.linje(x0 + 34, 26, x0 + 34, 150, { b: 2 }) + F.linje(x0 + 34, 150, x0 + 204, 150, { b: 2 }); [fra, (fra + til) / 2, til].forEach(v => { s += F.linje(x0 + 29, Y(v), x0 + 34, Y(v), { b: 2 }) + F.tx(x0 + 25, Y(v) + 5, tall(v), { s: 13, a: "end" }); }); [[82.4, "2023", 58], [88.9, "2024", 130]].forEach(([v, n, dx]) => { s += `<rect x="${x0 + dx}" y="${n1(Y(v))}" width="46" height="${n1(150 - Y(v))}" fill="${FARGE.bla}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x0 + dx + 23, 168, n, { s: 14 }); }); return s + F.tx(x0 + 120, 192, tekst, { s: 14, f: "rod" }); }; return F.svg(450, 200, sy(0, 80, 90, "aksen starter på 80") + sy(228, 0, 100, "aksen starter på 0"), { alt: "To søylediagrammer med samme tall og ulike akser", maks: 560 }); })(), t: "Samme to tall, 82,4 og 88,9 %. Til venstre ser den ene søyla nesten fire ganger så høy ut." },
      D`For linjediagrammer er det vanlig at aksen ikke starter på null, for der er det *endringen* vi ser etter. CO₂-grafen tidligere i kapitlet startet på 300. Det er greit, men tallene på aksen må synes, og leseren må se på dem.`,
      { eks: D`En annonse sier: «Lån 10 000 kr i dag! Bare 1000 kr i måneden.» Med liten skrift: «12 terminer. Etableringsgebyr 950 kr betales ved utbetaling.» Hva koster lånet egentlig?`, los: [
        D`Du betaler $12\cdot 1000+950=12\,950$ kr.`,
        D`Lånet koster altså $12\,950-10\,000=2950$ kr, og det er 29,5 % av det du lånte.`,
        D`Den virkelige årsrenten er enda mye høyere, fordi du betaler tilbake litt hver måned og derfor i snitt bare skylder omtrent halvparten. I Norge har långivere plikt til å opplyse om **effektiv rente**, og det er det tallet du skal sammenlikne.`] },
      D`### Overslag avslører det meste
      Når et tall virker rart, holder det ofte med et grovt overslag. Rund av til tall du kan regne med i hodet, og se om størrelsen stemmer.`,
      { eks: D`Noen påstår at alle menneskene på jorda kunne fått plass på Hinnøya, den største øya langs norskekysten, hvis de sto tett. Øya er omtrent 2200 km². Kan det stemme?`, los: [
        D`Det var omtrent 8,2 milliarder mennesker på jorda i 2025. La oss si at fire kan stå på en kvadratmeter. Det er tett, men mulig.`,
        D`De trenger $\frac{8,2\cdot 10^9}{4}\approx 2,1\cdot 10^9$ m².`,
        D`1 km² er $10^6$ m², så det blir omtrent $2,1\cdot 10^3=2100$ km².`,
        D`Påstanden stemmer så vidt, hvis vi ser bort fra fjell, vann og hvordan de skulle kommet seg dit. Svaret avhenger av antakelsen om fire per kvadratmeter, så den må stå der.`] },
      { feil: D`Grafen viser at issalg og drukningsulykker øker samtidig. Altså er is farlig.`, rett: D`At to størrelser følger hverandre, kalles **korrelasjon**. Det betyr ikke at den ene er årsak til den andre. Her er varmt vær en felles årsak: Da spiser folk is, og da bader de.` },
      { tenk: D`En butikk setter først prisen opp med 25 % og reklamerer så med «25 % avslag på alt». Hva er den virkelige rabatten sammenliknet med den opprinnelige prisen?`, svar: D`$1,25\cdot 0,75=0,9375$. Rabatten er bare 6,25 %.` }
    ], oppg: [
      { grad: 1, sp: D`På en strømregning står det: «Forbruk 1240 kWh. Pris 1,15 kr per kWh. Fastledd 129 kr.» Regn ut hva du skal betale. Hva ble prisen per kWh når fastleddet regnes med?`, svar: D`$1240\cdot 1,15+129=1555$ kr. $\frac{1555}{1240}\approx 1,25$ kr per kWh.` },
      { grad: 1, sp: D`Butikk A har «Kjøp 3, betal for 2». Butikk B har 30 % på alt. Du skal ha tre like varer. Hvor er det billigst? Hva hvis du bare trenger én?`, svar: D`A gir $\frac{1}{3}\approx 33$ % rabatt og er billigst for tre. Trenger du bare én, er B billigst.` },
      { grad: 2, sp: D`«Antallet innbrudd i bygda økte med 200 %!» Det var 1 innbrudd i fjor. Hvor mange var det i år? Hvorfor er prosenttallet lite egnet her?`, svar: D`$1\cdot 3=3$ innbrudd. Når tallene er så små, kan tilfeldigheter gi enorme prosenter. Det er mer ærlig å skrive «fra ett til tre».` },
      { grad: 2, sp: D`«Fri bruk for bare 99 kr i måneden!» Med liten skrift: «Gjelder de tre første månedene. Deretter 299 kr. 12 måneders binding.» Hva betaler du minst til sammen, og hva er prisen per måned i snitt?`, svar: D`$3\cdot 99+9\cdot 299=2988$ kr, altså 249 kr per måned.` },
      { grad: 3, sp: D`«Vi har kuttet utslippene med 10 % hvert år i fem år, altså halvert dem.» Regn etter.`, svar: D`$0,9^5\approx 0,59$. Utslippene er kuttet med ca. 41 %, ikke 50 %.` },
      { grad: 3, sp: D`«Hos oss tjener de ansatte i snitt 700 000 kr.» I bedriften er det ni ansatte med 520 000 kr og en sjef. Hva tjener sjefen? Hva er medianen, og hvilket tall ville du brukt i en stillingsannonse?`, svar: D`$10\cdot 700\,000-9\cdot 520\,000=2\,320\,000$ kr. Medianen er 520 000 kr, og den forteller hva en vanlig ansatt tjener.` },
      { grad: 3, sp: D`«Hjertet ditt slår rundt tre milliarder ganger i løpet av livet.» Kan det stemme? Skriv ned hva du antar.`, linjer: 3, svar: D`Med 70 slag i minuttet i 80 år: $70\cdot 60\cdot 24\cdot 365\cdot 80\approx 2,9\cdot 10^9$. Ja, det stemmer bra.` },
      { grad: 4, sp: D`En tekst sier at en by «vokser eksponentielt». Folketallet har vært 40 000, 41 200, 42 400 og 43 600 de siste fire årene. Har teksten rett? Hva ville tallene vært med eksponentiell vekst fra de to første?`, svar: D`Nei, det øker med 1200 hvert år, altså lineært. Vekstfaktoren 1,03 ville gitt 42 436 og 43 709. Forskjellen er liten i starten, men vokser.` },
      { grad: 4, sp: abc(D`En tekst sier: «Isbreen er 1200 meter lang. Forskerne har to modeller. I den ene blir den 15 meter kortere hvert år. I den andre blir den 1,5 % kortere hvert år.»`, D`Sett opp begge modellene.`, D`Når er breen halvert i hver av dem?`, D`Hva gir de etter 100 år? Kommenter.`), linjer: 5, svar: svar(D`$A(x)=1200-15x$ og $B(x)=1200\cdot 0,985^x$`, D`A: 40 år. B: $\frac{\lg 0,5}{\lg 0,985}\approx 46$ år.`, D`$A(100)=-300$, som er umulig. $B(100)\approx 265$ m. De er nesten like i starten, men helt forskjellige på lang sikt.`) },
      { grad: 5, sp: D`En avis skriver: «Skole B er best. Der består 79 % av elevene, mot 66 % ved skole A.» Her er tallene bak: Ved A bestod 18 av 20 på realfag og 48 av 80 på andre fag. Ved B bestod 68 av 80 på realfag og 11 av 20 på andre fag. Regn ut prosenten for hver gruppe. Hva oppdager du, og hvordan er det mulig?`, linjer: 5, svar: D`A: 90 % og 60 %. B: 85 % og 55 %. A er best i *begge* grupper, men dårligst totalt. Grunnen er at B har mange flere i gruppen der de fleste består. Dette kalles Simpsons paradoks.` }
    ] },
  { navn: "Test deg selv", km: "KM12757 KM12762 KM12760", inn: [
      D`I oppgaver om modellering er det sjelden ett riktig svar. To elever kan velge forskjellige modeller og begge få full uttelling, hvis de begrunner godt. Omvendt kan en elev med riktig formel miste mange poeng ved ikke å forklare noe. Bruk listen når du er ferdig med en oppgave:`,
      { tab: [["Spørsmål", "Hvis nei"], ["Har jeg skrevet hva variablene betyr, med enhet?", D`Skriv det først, for eksempel «$x$ er antall år etter 2010»`], ["Har jeg begrunnet valget av funksjonstype?", "Vis til mønsteret i tallene og til situasjonen"], ["Har jeg kontrollert modellen mot minst én måling?", "Regn ut avviket"], ["Har jeg sagt hvor modellen gjelder?", "Skriv hva som skjer langt utenfor målingene"], ["Har jeg svart med en hel setning?", "Gå tilbake til det oppgaven spurte om"]], t: "Sjekkliste for modellering" },
      { eks: D`En te avkjøles i et rom på 20 °C. Temperaturen er 85, 69, 57,5 og 48,3 °C etter 0, 5, 10 og 15 minutter. **a** Vis at temperaturen ikke er lineær. **b** Undersøk forskjellen mellom teen og rommet, og lag en modell. **c** Når er teen 40 grader? Vurder modellen.`, navn: "Å finne modellen selv", los: [
        D`**a** På de tre periodene synker den med 16, 11,5 og 9,2 grader. Endringen er ikke den samme, så modellen er ikke lineær.`,
        D`**b** Forskjellen er 65, 49, 37,5 og 28,3. Forholdene er $\frac{49}{65}\approx 0,754$, $\frac{37,5}{49}\approx 0,765$ og $\frac{28,3}{37,5}\approx 0,755$. De er nesten like, altså eksponentiell.`,
        D`Vekstfaktoren for 5 minutter er omtrent 0,758, og per minutt $0,758^{\frac{1}{5}}\approx 0,946$. Modellen blir $T(t)=20+65\cdot 0,946^t$.`,
        D`**c** $65\cdot 0,946^t=20$ gir $t=\frac{\lg\frac{20}{65}}{\lg 0,946}\approx 21$ minutter.`,
        D`Modellen har asymptoten $y=20$, som er romtemperaturen. Den er derfor rimelig også lenge etter målingene, så lenge rommet holder samme temperatur og ingen rører i koppen.`] },
      { f: graf({ x: [0, 60], y: [0, 100], steg: 10, stegY: 20, h: 240, xnavn: "min", ynavn: "°C", f: [{ f: t => 20 + 65 * .946 ** t, navn: "T", navnX: 28, ved: 1 }, { f: () => 20, stiplet: true, farge: "graa" }], punkt: [[0, 85], [5, 69], [10, 57.5], [15, 48.3]].map(([x, y]) => ({ x, y, farge: "gronn" })) }, M => tx(M.X(12), M.Y(20) + 19, "romtemperatur", { f: "graa", s: 14.5 })), t: "Målingene og modellen. Kurven nærmer seg romtemperaturen." },
      { eks: D`Et skiutstyrsfirma selger 400 par ski i året til 3000 kr. En analyse sier at de mister 20 kunder for hver hundrelapp prisen settes opp. Finn inntekten som funksjon av prisen $p$, og bestem prisen som gir størst inntekt.`, navn: "Modell fra tekst til svar", los: [
        D`Antall solgte er en lineær funksjon av prisen. Stigningstallet er $\frac{-20}{100}=-0,2$, og grafen går gjennom $(3000, 400)$.`,
        D`$400=-0,2\cdot 3000+b$ gir $b=1000$. Altså $A(p)=1000-0,2p$. Den er null når $p=5000$, så $0\leq p\leq 5000$.`,
        D`Inntekten er pris ganger antall: $I(p)=p(1000-0,2p)=1000p-0,2p^2$.`,
        D`$I'(p)=1000-0,4p=0$ gir $p=2500$. Prisen bør altså settes **ned**, og inntekten blir $I(2500)=1\,250\,000$ kr mot 1 200 000 kr i dag.`,
        D`Men firmaet har også utgifter per par. Det tjener ikke nødvendigvis mer på å selge flere til lavere pris. Modellen svarer på spørsmålet om inntekt, ikke om overskudd.`] },
      D`Den siste setningen i hvert av eksemplene er like viktig som regningen. Der forteller vi hva modellen har tatt for gitt. En grei måte å finne slike antakelser på er å spørre: «Hva måtte være annerledes for at svaret skulle bli helt galt?» For teen er det temperaturen i rommet. For skiene er det kostnaden per par, og om kundene virkelig oppfører seg slik analysen sier.

      Tenk også over hvor mange siffer det er rimelig å ta med. Et svar som 20,83 minutter for en kopp te later som om vi vet mer enn vi gjør. «Omtrent 21 minutter» er både ærligere og lettere å bruke. Behold mange siffer mens du regner, men få når du svarer.

      Sammenlikner du to modeller, holder det ikke å vise til den høyeste $R^2$-verdien. Se på avvikene, og tenk på hva som skjer langt fram i tid. Blir verdien negativ? Går den over et naturlig tak? Slike spørsmål avgjør ofte valget, og de viser at du bruker sunn fornuft sammen med matematikken.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Et bad tar 180 L. Det renner inn 12 L per minutt, og det er 24 L der fra før. Sett opp en funksjon for vannmengden, med definisjonsmengde.`, svar: D`$V(t)=12t+24$. Fullt når $t=13$, så $D_V=[0, 13]$ (minutter).` },
      { grad: 1, sp: UTEN + D`Oppslutningen om et parti gikk fra 20 % til 24 %. Hvor stor er økningen i prosentpoeng og i prosent?`, svar: D`4 prosentpoeng, og $\frac{4}{20}=20$ %.` },
      { grad: 2, sp: UTEN + D`En modell for høyden til en gutt er $h(x)=6x+80$ cm, der $x$ er alderen i år, $2\leq x\leq 12$. Tolk tallene 6 og 80. Hvorfor stemmer ikke modellen for $x=0$?`, svar: D`Han vokser 6 cm per år. 80 er bare tallet formelen gir for $x=0$, som er utenfor gyldighetsområdet. Nyfødte er ca. 50 cm, og de vokser mye raskere enn 6 cm det første året.` },
      { grad: 2, sp: MED + D`Målingene $(0, 200)$, $(1, 260)$, $(2, 338)$ og $(3, 439)$ er gitt. Finn ut hvilken funksjonstype som passer, og finn modellen.`, svar: D`Forholdene er 1,30, 1,30 og 1,30: eksponentiell. $f(x)=200\cdot 1,3^x$.` },
      { grad: 3, sp: UTEN + D`Et rektangel med areal 50 har bredden $x$. Finn omkretsen som funksjon av $x$. Hva skjer med omkretsen når $x$ blir svært liten?`, svar: D`$O(x)=2x+\frac{100}{x}$. Når $x$ nærmer seg null, vokser omkretsen uten grense. Rektanglet blir svært langt og smalt.` },
      { grad: 3, sp: MED + D`Verdensrekorden på 100 m for menn var 10,6 s i 1912, 9,95 s i 1968 og 9,58 s i 2009. Lag en lineær modell med $x$ som år etter 1912, ut fra første og siste rekord. Hva gir den for 1968? Når ville rekorden bli 0 sekunder, og hva sier det om modellen?`, svar: D`$f(x)=10,6-\frac{1,02}{97}x\approx 10,6-0,0105x$. 1968: ca. 10,0 s, nær 9,95. Null når $x\approx 1008$, altså rundt år 2920. Det er umulig, så modellen kan bare brukes i en begrenset tid.` },
      { grad: 4, sp: MED + D`Bruk andregradsmodellen $g(x)=0,0134x^2+0,810x+316,8$ for CO₂. Hvor fort økte mengden i 1960 og i 2020 ifølge modellen? Når passerer den 450 ppm?`, svar: D`$g'(x)=0,0268x+0,810$. 0,81 ppm per år i 1960 og ca. 2,4 i 2020. $g(x)=450$ gir $x\approx 74$, altså rundt 2034, hvis utviklingen fortsetter som før.` },
      { grad: 4, sp: UTEN + D`En sylinder uten lokk har volumet $16\pi$ cm³. Vis at overflaten er $O(r)=\pi r^2+\frac{32\pi}{r}$, og regn ut $O(2)$ og $O(4)$.`, svar: D`$h=\frac{16}{r^2}$, og $O=\pi r^2+2\pi r\cdot\frac{16}{r^2}$. $O(2)=20\pi$ og $O(4)=24\pi$.` },
      { grad: 5, sp: MED + abc(D`En ny art er satt ut på en øy. Bestanden er 20, 34, 57, 93 og 146 dyr etter 0, 1, 2, 3 og 4 år.`, D`Undersøk forholdet mellom hvert tall og det forrige. Er veksten eksponentiell?`, D`En biolog foreslår modellen $N(t)=\frac{600}{1+29\cdot 0,57^t}$. Hvor godt passer den?`, D`Hva skjer med $N(t)$ når $t$ blir stor? Hva kan tallet 600 bety?`), bred: true, svar: svar(D`1,70, 1,68, 1,63 og 1,57. Forholdet synker, så veksten er nesten eksponentiell i starten, men bremser.`, D`$N$ gir 20,0, 34,2, 57,6, 94,2 og 148. Den passer godt.`, D`$0,57^t$ går mot null, så $N(t)$ går mot 600. Det er trolig så mange dyr øya har mat til.`) }
    ] }
  ],
  sam: [
    D`Finn hva som er fast og hva som varierer. Skriv hva variablene betyr, med enhet, og finn definisjonsmengden.`,
    D`Regresjon finner funksjonen som gjør summen av kvadratene av avvikene minst. Du må velge funksjonstypen selv.`,
    D`Et mønster i avvikene betyr at modellen har feil form, selv om $R^2$ er høy.`,
    D`Mellom målingene er en modell ofte trygg. Utenfor må gyldigheten begrunnes.`,
    D`Spør «prosent av hva?», skill mellom prosent og prosentpoeng, og mellom relativ og absolutt endring.`,
    D`At to størrelser følger hverandre, beviser ikke at den ene er årsaken til den andre.`] },
]];
}
