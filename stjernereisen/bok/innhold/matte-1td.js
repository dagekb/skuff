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
{ navn: "Trigonometri", laer: [
    "Forklare hva sinus, cosinus og tangens er, og bruke dem i rettvinklede trekanter",
    "Bruke enhetssirkelen til å gi mening til sinus og cosinus av stumpe vinkler",
    "Finne eksakte verdier uten kalkulator",
    "Bruke arealsetningen, sinussetningen og cosinussetningen, og bevise dem",
    "Dele opp sammensatte problemer i trekanter"],
  inn: [D`I 1816 begynte astronomen Friedrich Georg Wilhelm Struve å måle jorda. Fra Hammerfest til Svartehavet la han og kollegene et belte av 258 store trekanter. De målte vinklene med kikkert, fra fjelltopp til fjelltopp. Nesten ingen av *lengdene* målte de. De regnet dem ut. Førti år senere visste de hvor lang en bue på 2820 km var, og dermed hvor stor og hvor flattrykt jorda er. Struves meridianbue står i dag på UNESCOs verdensarvliste.

  Trikset er trigonometri: læren om hvordan sidene og vinklene i en trekant henger sammen. Kjenner du én side og to vinkler, kan resten regnes ut uten at du trenger å gå dit.`],
  del: [
  { navn: "Sinus, cosinus og tangens", ferd: ["m11-trig"], inn: [
      D`Tegn to rettvinklede trekanter som begge har en vinkel på 35°. Den ene kan være liten og den andre stor. Den tredje vinkelen må være 55° i begge, så trekantene er **formlike**. Alle sidene i den store er like mange ganger så lange som i den lille.`,
      { f: geo({ p: { A: [0, 0], B: [4.096, 0], C: [4.096, 2.868], D: [8.192, 0], E: [8.192, 5.736] }, flate: [["ADE", "bla", .1], ["ABC", "bla", .2]], l: [["AB"], ["BC", "2,87", { ved: 1, dx: 4 }], ["AC", "5"], ["BD"], ["DE", "5,74"], ["CE", "", {}]], v: [["BAC", "35°", { R: 34 }], ["ABC", "90"], ["ADE", "90"]], n: { A: "", B: "", C: "", D: "", E: "" }, b: 400, hoy: 280, ekstra: (X, Y) => tx(X(5.4), Y(5.0), "hele: 10", { f: "rod", a: "end" }) }), t: D`Den store trekanten er dobbelt så stor. Forholdet mellom den loddrette siden og hypotenusen er det samme: $\frac{2,87}{5}=\frac{5,74}{10}\approx 0,574$.` },
      D`Tallet 0,574 har altså ingenting med *størrelsen* på trekanten å gjøre. Det hører til vinkelen på 35°. Vi kaller det **sinus** til 35°. Det finnes tre slike forhold vi har bruk for, og kalkulatoren kjenner dem for alle vinkler.

      Sidene får navn ut fra vinkelen vi ser på. **Hypotenusen** er den lengste, rett overfor den rette vinkelen. **Motstående katet** ligger rett overfor vinkelen vår. **Hosliggende katet** ligger ved siden av den. Bytter du vinkel, bytter katetene navn.`,
      { regel: D`I en rettvinklet trekant med en spiss vinkel $v$ er

        $$\sin v=\frac{\text{motstående katet}}{\text{hypotenus}}\qquad\cos v=\frac{\text{hosliggende katet}}{\text{hypotenus}}\qquad\tan v=\frac{\text{motstående katet}}{\text{hosliggende katet}}$$`, navn: "Sinus, cosinus og tangens" },
      D`Deler vi sinus på cosinus, forkortes hypotenusen bort: $\frac{\sin v}{\cos v}=\tan v$. Tangens er altså stigningstallet til en linje som danner vinkelen $v$ med $x$-aksen. Skiltet «12 %» foran en bratt bakke betyr at tangens til bakkens vinkel er 0,12.

      ### Å finne en side
      Velg først vinkelen du kjenner. Merk så av hvilken side du vet, og hvilken du vil ha. Da er det bare ett av de tre forholdene som bruker akkurat de to.`,
      { eks: D`En stige på 5 m står mot en vegg og danner 72° med bakken. Hvor høyt når den, og hvor langt fra veggen står foten?`, los: [
        { t: D`Tegn figur. Stigen er hypotenusen.`, f: geo({ p: { A: [0, 0], B: [1.545, 0], C: [1.545, 4.755] }, l: [["AB", "x"], ["BC", "y"], ["AC", "5 m"]], v: [["BAC", "72°", { R: 22 }], ["ABC", "90"]], n: { A: "", B: "", C: "" }, b: 230, hoy: 230 }) },
        D`Høyden $y$ er motstående til 72°, og vi kjenner hypotenusen. Det gir sinus: $\sin 72°=\frac{y}{5}$, så $y=5\cdot\sin 72°\approx 4,755$.`,
        D`Avstanden $x$ er hosliggende: $\cos 72°=\frac{x}{5}$, så $x=5\cdot\cos 72°\approx 1,545$.`,
        D`Stigen når 4,8 m opp og står 1,5 m fra veggen. Kontroll med Pytagoras: $4,755^2+1,545^2\approx 25,0$.`] },
      { eks: D`Du ser toppen av et tre under en vinkel på 28° når du står 40 m unna. Øynene dine er 1,7 m over bakken. Hvor høyt er treet? Hvor lang er siktelinja?`, los: [
        D`Vi kjenner den hosliggende (40 m) og leter etter den motstående. Det gir tangens: $h=40\cdot\tan 28°\approx 21,3$.`,
        D`Legg til øyehøyden: $21,3+1,7=23,0$. Treet er omtrent 23 m.`,
        D`Siktelinja $s$ er hypotenusen: $\cos 28°=\frac{40}{s}$. Gang med $s$ og del på cosinus: $s=\frac{40}{\cos 28°}\approx 45,3$ m. Den må være lengre enn 40 m, og det er den.`] },
      D`### Å finne en vinkel
      Kjenner vi to sider, kan vi regne ut forholdet og gå baklengs. Kalkulatoren har egne taster for det: $\sin^{-1}$, $\cos^{-1}$ og $\tan^{-1}$. Tegnet $^{-1}$ betyr her «den omvendte funksjonen», ikke «én delt på».`,
      { eks: D`Keopspyramiden var 146,6 m høy da den var ny, og grunnflaten er et kvadrat med side 230,3 m. Hvilken vinkel danner sidene med bakken?`, los: [
        D`Tenk deg et loddrett snitt gjennom toppen og midten av to motstående sider. Det gir en rettvinklet trekant der høyden er 146,6 m og den vannrette kateten er halve siden, $\frac{230,3}{2}=115,15$ m.`,
        D`Motstående og hosliggende gir tangens: $\tan v=\frac{146,6}{115,15}\approx 1,273$.`,
        D`$v=\tan^{-1}(1,273)\approx 51,8°$`] },
      { feil: D`$\sin 30°=-0,988$ på kalkulatoren.`, rett: D`Da er den stilt inn på **radianer**, en annen måte å måle vinkler på. Bytt til grader (DEG eller °). Test alltid med $\sin 30°$, som skal bli 0,5.` },
      { tenk: D`$\sin 35°$ og $\cos 55°$ er nøyaktig like. Bruk trekanten øverst til å forklare hvorfor. Hva er $\cos 20°$ uttrykt med sinus?`, svar: D`Kateten som er motstående til 35°, er hosliggende til den andre spisse vinkelen, 55°. Derfor er $\sin v=\cos(90°-v)$, og $\cos 20°=\sin 70°$.` }
    ], oppg: [
      { grad: 2, sp: D`En vei har stigning 100 %. Hvor bratt er den i grader? Og en med 12 %?`, svar: D`$\tan v=1$ gir $v=45°$. $\tan v=0,12$ gir $v\approx 6,8°$.` },
      { grad: 4, sp: D`Preikestolen ligger 604 m over Lysefjorden. Fra en båt ser du kanten under vinkelen 38°. Etter å ha kjørt rett mot fjellet er vinkelen 52°. Hvor langt har båten kjørt?`, svar: D`$\frac{604}{\tan 38°}-\frac{604}{\tan 52°}\approx 773-472=301$ m` },
      { grad: 5, sp: D`Vis at arealet av en likebeint trekant med to sider på $s$ og toppvinkel $2v$ er $s^2\cdot\sin v\cdot\cos v$.`, linjer: 4, svar: D`Høyden deler trekanten i to med vinkelen $v$ på toppen. Høyden er $s\cos v$ og halve grunnlinja $s\sin v$. Arealet er $\frac{1}{2}\cdot 2s\sin v\cdot s\cos v$.` }
    ] },
  { navn: "Enhetssirkelen og stumpe vinkler", ferd: ["m11-enhetssirkel"], inn: [
      D`Hva er $\sin 140°$? I en rettvinklet trekant er begge de andre vinklene mindre enn 90°, så definisjonen vår gir ikke noe svar. Men mange trekanter har en stump vinkel, og vi vil regne på dem også. Derfor lager vi en ny definisjon. Kravet er at den må gi det *samme* som før for spisse vinkler.

      Tegn en sirkel med sentrum i origo og radius 1. Den kalles **enhetssirkelen**. Start på den positive $x$-aksen, og gå $v$ grader mot klokka. Da kommer vi til et punkt på sirkelen.`,
      { f: enhet({ pk: [{ v: 40, navn: "(cos 40°, sin 40°)", t: "40°", ned: true, dx: 6, dy: -10 }], s: 380, ekstra: (X, Y) => tx(X(C(40) / 2) + 6, Y(0) + 20, "cos 40°", { f: "gronn", s: 15 }) + tx(X(C(40)) + 7, Y(S(40) / 2) + 5, "sin 40°", { f: "rod", s: 15, a: "start" }) }), t: D`Hypotenusen er 1. Derfor er den loddrette kateten $\sin 40°$ og den vannrette $\cos 40°$.` },
      { regel: D`$\cos v$ er **førstekoordinaten** og $\sin v$ er **andrekoordinaten** til punktet på enhetssirkelen som hører til vinkelen $v$.

        Tangens er $\tan v=\frac{\sin v}{\cos v}$, når $\cos v\neq 0$.`, navn: "Sinus og cosinus for alle vinkler" },
      D`For spisse vinkler er dette nøyaktig det samme som før, fordi hypotenusen er 1. Men nå gir definisjonen mening for alle vinkler. For en stump vinkel ligger punktet til *venstre* for $y$-aksen. Da er førstekoordinaten negativ, mens andrekoordinaten fortsatt er positiv.`,
      { f: enhet({ pk: [{ v: 40, navn: "40°", ned: true }, { v: 140, navn: "140°", farge: "lilla", ned: true }], s: 380, ekstra: (X, Y) => F.linje(X(C(140)), Y(S(140)), X(C(40)), Y(S(40)), { f: "graa", stiplet: true, b: 2 }) + tx(X(C(40)) + 7, Y(.3), "0,643", { f: "rod", s: 15, a: "start" }) + tx(X(C(140)) - 7, Y(.3), "0,643", { f: "rod", s: 15, a: "end" }) + tx(X(.4), Y(0) + 20, "0,766", { f: "gronn", s: 15 }) + tx(X(-.4), Y(0) + 20, "−0,766", { f: "gronn", s: 15 }) }), t: D`Punktene for 40° og 140° er speilbilder om $y$-aksen. De ligger like høyt, men på hver sin side.` },
      { regel: D`For alle vinkler mellom 0° og 180° er

        $$\sin(180°-v)=\sin v\qquad\cos(180°-v)=-\cos v$$

        $$(\sin v)^2+(\cos v)^2=1$$`, navn: "Sammenhenger fra enhetssirkelen" },
      D`De to første er speilingen på figuren. Den siste er Pytagoras: I trekanten på enhetssirkelen er katetene $\sin v$ og $\cos v$ (eller $-\cos v$ når vinkelen er stump) og hypotenusen 1. Et negativt tall i andre er positivt, så formelen gjelder uansett.`,
      { eks: D`Finn alle vinkler mellom 0° og 180° som passer: **a** $\;\sin v=0,8$ $\quad$ **b** $\;\cos v=-0,3$`, los: [
        D`**a** Kalkulatoren gir $v=\sin^{-1}(0,8)\approx 53,1°$. Men to punkter på halvsirkelen har høyden 0,8. Det andre er speilbildet: $180°-53,1°=126,9°$. Det er **to** løsninger.`,
        D`**b** $v=\cos^{-1}(-0,3)\approx 107,5°$. Bare ett punkt på halvsirkelen har førstekoordinat $-0,3$, så det er **én** løsning.`,
        D`Cosinus skiller altså mellom spisse og stumpe vinkler, men sinus gjør det ikke. Det blir viktig når vi skal finne vinkler i trekanter.`] },
      { feil: D`$\sin v=0,8$ gir $v=53,1°$, ferdig.`, rett: D`Kalkulatoren gir bare den ene. Skriv alltid ned $180°-v$ også, og vurder om begge er mulige i oppgaven.` },
      { eks: D`$v$ er en stump vinkel med $\sin v=\frac{3}{5}$. Finn $\cos v$ og $\tan v$ eksakt.`, los: [
        D`$(\cos v)^2=1-(\sin v)^2=1-\frac{9}{25}=\frac{16}{25}$, så $\cos v=\pm\frac{4}{5}$.`,
        D`Vinkelen er stump, og da er cosinus negativ: $\cos v=-\frac{4}{5}$.`,
        D`$\tan v=\frac{\sin v}{\cos v}=\frac{3}{5}:\left(-\frac{4}{5}\right)=-\frac{3}{4}$. Vi trengte aldri å finne vinkelen.`] },
      { eks: D`En trekant har to sider på 8 cm og 10 cm. Høyden ned på 10-siden, fra enden av 8-siden, er 6 cm. Hvilke vinkler kan det være mellom de to sidene?`, los: [
        D`Høyden er motstående katet i en trekant der 8 er hypotenus: $\sin v=\frac{6}{8}=0,75$.`,
        D`$v\approx 48,6°$ eller $v\approx 180°-48,6°=131,4°$.`,
        D`Begge er mulige. I det siste tilfellet lener 8-siden seg utover, og høyden faller utenfor trekanten.`] },
      D`Det er verdt å huske noen punkter på sirkelen. Ved 0° er punktet $(1, 0)$, ved 90° er det $(0, 1)$ og ved 180° er det $(-1, 0)$. Derfor er $\sin 90°=1$ og $\cos 90°=0$. Siden $\cos 90°=0$, finnes ikke $\tan 90°$. En loddrett linje har jo heller ikke noe stigningstall.

      Fra 0° til 90° vokser sinus fra 0 til 1, og så synker den tilbake til 0 ved 180°. Cosinus synker hele veien, fra 1 til $-1$. Se for deg punktet som vandrer langs halvsirkelen, så slipper du å pugge det.`,
      { tenk: D`Uten kalkulator: Hvilke av tallene er negative? $\sin 170°$, $\cos 95°$, $\tan 120°$, $\cos 89°$, $\sin 91°$.`, svar: D`$\cos 95°$ og $\tan 120°$. Sinus er positiv for alle vinkler mellom 0° og 180°.` }
    ], oppg: [
      { grad: 2, sp: D`$\cos 65°\approx 0,423$ og $\sin 65°\approx 0,906$. Finn $\sin 115°$, $\cos 115°$ og $\sin 25°$ uten kalkulator.`, svar: D`$\sin 115°\approx 0,906$, $\cos 115°\approx -0,423$ og $\sin 25°=\cos 65°\approx 0,423$.` },
      { grad: 4, sp: D`$v$ er en vinkel i en trekant, og $\cos v=-\frac{5}{13}$. Finn $\sin v$ og $\tan v$ eksakt.`, svar: D`$\sin v=\sqrt{1-\frac{25}{169}}=\frac{12}{13}$ (positiv) og $\tan v=-\frac{12}{5}$.` },
      { grad: 5, sp: D`Vis at $1+(\tan v)^2=\frac{1}{(\cos v)^2}$ når $\cos v\neq 0$.`, svar: D`$1+\frac{(\sin v)^2}{(\cos v)^2}=\frac{(\cos v)^2+(\sin v)^2}{(\cos v)^2}=\frac{1}{(\cos v)^2}$` }
    ] },
  { navn: "Eksakte verdier", ferd: ["m11-eksakte"], inn: [
      D`Kalkulatoren sier at $\sin 60°$ er 0,8660254. Det er ikke sant. Det er bare de første desimalene av et tall som aldri slutter. Noen få vinkler har heldigvis verdier vi kan skrive helt nøyaktig med røtter, og de kan vi finne selv med to figurer.

      Den første er en likesidet trekant med side 2. Alle vinklene er 60°. Del den på midten, og vi får en trekant med vinklene 30°, 60° og 90°. Den korte kateten er 1, hypotenusen er 2, og høyden er $\sqrt{2^2-1^2}=\sqrt{3}$.

      Den andre er et kvadrat med side 1, delt langs diagonalen. Da er begge de spisse vinklene 45°, og diagonalen er $\sqrt{1^2+1^2}=\sqrt{2}$.`,
      { rad: [
        { f: geo({ p: { A: [0, 0], B: [2, 0], C: [1, 1.732], N: [1, 0] }, flate: [["ANC", "bla", .16]], l: [["AN", "1"], ["NB", "1"], ["NC", "√3", { ved: 1 }], ["AC", "2"], ["BC", "2"]], v: [["NAC", "60°", { R: 26 }], ["ANC", "90"], ["ACN", "30°", { R: 34 }]], n: { A: "", B: "", C: "", N: "" }, b: 280, hoy: 250 }), t: "En halv likesidet trekant" },
        { f: geo({ p: { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, flate: [["ABC", "bla", .16]], l: [["AB", "1"], ["BC", "1"], ["AC", "√2", { ved: 1 }], ["CD", "", { stiplet: true, f: "graa" }], ["DA", "", { stiplet: true, f: "graa" }]], v: [["BAC", "45°", { R: 30 }], ["ABC", "90"]], n: { A: "", B: "", C: "", D: "" }, b: 260, hoy: 250 }), t: "Et halvt kvadrat" }] },
      { tab: [["$v$", "$0°$", "$30°$", "$45°$", "$60°$", "$90°$"], [D`$\sin v$`, "$0$", D`$\frac{1}{2}$`, D`$\frac{\sqrt{2}}{2}$`, D`$\frac{\sqrt{3}}{2}$`, "$1$"], [D`$\cos v$`, "$1$", D`$\frac{\sqrt{3}}{2}$`, D`$\frac{\sqrt{2}}{2}$`, D`$\frac{1}{2}$`, "$0$"], [D`$\tan v$`, "$0$", D`$\frac{\sqrt{3}}{3}$`, "$1$", D`$\sqrt{3}$`, "finnes ikke"]], t: D`Eksakte verdier. Den nederste raden er den øverste delt på den midterste.` },
      D`Fra figuren får vi $\sin 45°=\frac{1}{\sqrt{2}}$. Ganger vi over og under med $\sqrt{2}$, blir det $\frac{\sqrt{2}}{2}$. Det er samme tall, men uten rot i nevneren.

      Du trenger ikke pugge tabellen. Kan du de to figurene, kan du lage den på et halvt minutt. Det finnes også en huskeregel: Sinus til 0°, 30°, 45°, 60° og 90° er $\frac{\sqrt{0}}{2}$, $\frac{\sqrt{1}}{2}$, $\frac{\sqrt{2}}{2}$, $\frac{\sqrt{3}}{2}$ og $\frac{\sqrt{4}}{2}$.

      For de stumpe vinklene 120°, 135° og 150° bruker vi speilingen fra enhetssirkelen: samme sinus som 60°, 45° og 30°, men motsatt cosinus.`,
      { eks: D`Finn eksakte verdier: **a** $\;\sin 120°$ $\quad$ **b** $\;\cos 135°$ $\quad$ **c** $\;\tan 150°$`, los: [
        D`**a** $120°=180°-60°$, så $\sin 120°=\sin 60°=\frac{\sqrt{3}}{2}$.`,
        D`**b** $135°=180°-45°$, så $\cos 135°=-\cos 45°=-\frac{\sqrt{2}}{2}$.`,
        D`**c** $\tan 150°=\frac{\sin 150°}{\cos 150°}=\frac{1}{2}:\left(-\frac{\sqrt{3}}{2}\right)=-\frac{1}{\sqrt{3}}=-\frac{\sqrt{3}}{3}$.`] },
      { eks: D`I en rettvinklet trekant er en vinkel 30° og den hosliggende kateten 12. Finn de andre sidene eksakt.`, los: [
        D`Motstående katet: $x=12\cdot\tan 30°=12\cdot\frac{\sqrt{3}}{3}=4\sqrt{3}$.`,
        D`Hypotenusen er dobbelt så lang som den korteste kateten i en 30°-60°-90°-trekant: $8\sqrt{3}$.`,
        D`Kontroll: $(4\sqrt{3})^2+12^2=48+144=192$, og $(8\sqrt{3})^2=64\cdot 3=192$.`] },
      { feil: D`$\frac{1}{2}+\frac{\sqrt{3}}{2}\approx 1,37$ er det eksakte svaret.`, rett: D`Tegnet $\approx$ avslører at det er en tilnærming. Det eksakte svaret er $\frac{1+\sqrt{3}}{2}$. Når en oppgave ber om eksakt verdi, skal røttene stå.` },
      { eks: D`Løs likningene for $0°\leq v\leq 180°$: **a** $\;2\sin v-\sqrt{3}=0$ $\quad$ **b** $\;2(\cos v)^2-\cos v-1=0$`, los: [
        D`**a** $\sin v=\frac{\sqrt{3}}{2}$. Fra tabellen er $v=60°$, og speilbildet er $v=120°$.`,
        D`**b** Dette er en andregradslikning i forkledning. Sett $u=\cos v$: $2u^2-u-1=0$ gir $u=\frac{1\pm\sqrt{1+8}}{4}$, altså $u=1$ eller $u=-\frac{1}{2}$.`,
        D`$\cos v=1$ gir $v=0°$. $\cos v=-\frac{1}{2}$ gir $v=180°-60°=120°$.`] },
      D`Hvorfor bry seg om eksakte verdier når vi har kalkulator? For det første viser de mønstre som desimaltall skjuler. Får vi 0,4330127 som svar, er det lite å lære av det. Skriver vi $\frac{\sqrt{3}}{4}$, ser vi at det er arealet av en likesidet trekant med side 1. For det andre samler avrundinger seg opp når vi regner videre. Den som regner eksakt helt til slutten, får det riktige svaret.`,
      { visste: D`Flere vinkler har eksakte verdier, men de er styggere. For eksempel er $\sin 15°=\frac{\sqrt{6}-\sqrt{2}}{4}$ og $\sin 18°=\frac{\sqrt{5}-1}{4}$. Astronomen Ptolemaios i Alexandria brukte slike verdier for nesten 1900 år siden til å lage en tabell for hver halve grad. Den ble brukt i over tusen år. Dagens kalkulatorer regner ut sinus med noen få ganger og pluss hver gang du spør.` },
      D`En vanlig felle er å blande 30° og 60°. Da hjelper det å tenke på størrelsen. $\frac{1}{2}=0,5$ er mindre enn $\frac{\sqrt{3}}{2}\approx 0,87$. Sinus er høyden på enhetssirkelen, og 60° ligger høyere enn 30°. Da må $\sin 60°$ være den største av de to.`,
      { tenk: D`Vis at arealet av en likesidet trekant med side $s$ er $\frac{\sqrt{3}}{4}s^2$.`, svar: D`Høyden er $s\cdot\sin 60°=\frac{\sqrt{3}}{2}s$. Arealet er $\frac{1}{2}\cdot s\cdot\frac{\sqrt{3}}{2}s=\frac{\sqrt{3}}{4}s^2$.` }
    ], oppg: [
      { grad: 3, sp: D`Regn ut eksakt: $(\sin 45°)^2+\cos 60°\cdot\tan 45°$.`, svar: D`$\frac{1}{2}+\frac{1}{2}\cdot 1=1$` },
      { grad: 4, sp: D`En regulær sekskant har side 6 cm. Finn arealet eksakt. Tips: Den består av likesidede trekanter.`, svar: D`Seks trekanter med areal $\frac{\sqrt{3}}{4}\cdot 36=9\sqrt{3}$. Til sammen $54\sqrt{3}$ cm².` },
      { grad: 5, sp: D`Finn alle $v$ mellom 0° og 180° slik at $\sin v=\cos v$, og alle slik at $\sin v=-\cos v$. Begrunn med enhetssirkelen.`, svar: D`Koordinatene er like på linja $y=x$: $v=45°$. De er motsatte på linja $y=-x$: $v=135°$.` }
    ] },
  { navn: "Arealsetningen og sinussetningen", ferd: ["m11-sinussetningen"], inn: [
      D`De fleste trekanter har ingen rett vinkel. Men vi kan alltid lage en ved å trekke en høyde. Det er hele hemmeligheten bak setningene i resten av kapitlet.

      Vi bruker faste navn. Hjørnene heter $A$, $B$ og $C$, og siden rett overfor et hjørne får samme bokstav, men liten: $a$ ligger overfor $A$, og så videre.`,
      { f: geo({ p: { ...trek(50, 5.2, 7), N: [5.2 * C(50), 0] }, flate: [["ABC", "bla", .1]], l: [["AB", "c", { midt: .72 }], ["BC", "a"], ["AC", "b"], ["CN", "h", { stiplet: true, ved: 1, f: "rod" }]], v: [["BAC", "A", { R: 24 }], ["ABC", "B", { R: 24 }], ["CNB", "90"]], n: { N: "" }, b: 360, hoy: 260 }), t: D`Høyden $h$ fra $C$ deler trekanten i to rettvinklede trekanter.` },
      D`I trekanten til venstre er $\sin A=\frac{h}{b}$, altså $h=b\cdot\sin A$. Arealet er grunnlinje ganger høyde delt på to, $\frac{1}{2}\cdot c\cdot h$. Setter vi inn høyden, har vi en formel som ikke trenger den:`,
      { regel: D`Arealet av en trekant er halve produktet av to sider ganget med sinus til **vinkelen mellom dem**:

        $$T=\frac{1}{2}bc\cdot\sin A$$`, navn: "Arealsetningen" },
      { eks: D`En trekantet hage har sidene 12 m og 9 m med vinkelen 110° mellom dem. Finn arealet.`, los: [
        D`Vinkelen ligger mellom de to kjente sidene, så setningen kan brukes direkte.`,
        D`$T=\frac{1}{2}\cdot 12\cdot 9\cdot\sin 110°=54\cdot\sin 110°\approx 50,7$ m².`,
        D`Rimelig? Med en rett vinkel ville arealet vært 54 m², og det er det største mulige. Litt mindre stemmer.`] },
      D`### Sinussetningen
      Se på figuren igjen. Høyden er katet i trekanten til *høyre* også. Der er $\sin B=\frac{h}{a}$, så $h=a\cdot\sin B$. Men det er jo den samme høyden! Altså er $b\cdot\sin A=a\cdot\sin B$. Deler vi begge sider på $\sin A\cdot\sin B$, får vi $\frac{b}{\sin B}=\frac{a}{\sin A}$. Trekker vi høyden fra et annet hjørne, kommer $c$ også med.`,
      { regel: D`I alle trekanter er forholdet mellom en side og sinus til vinkelen rett overfor det samme:

        $$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}$$

        Du kan også snu alle brøkene. Sett den ukjente øverst.`, navn: "Sinussetningen" },
      D`Setningen sier at en stor vinkel har en stor side overfor seg. For å bruke den trenger du et **par**: en side og vinkelen rett overfor. I tillegg må du vite én ting til. Husk at vinkelsummen er 180°. Kjenner du to vinkler, kjenner du alle tre.`,
      { eks: D`Tenk deg at Struves folk har målt en grunnlinje nøyaktig og siktet mot et fjell fra begge ender. Si at $AB=4,20$ km, $\angle A=58°$ og $\angle B=73°$. Hvor langt er det fra $A$ til fjellet $C$?`, los: [
        D`Vinkelen på fjellet: $C=180°-58°-73°=49°$. Da har vi et par: $c=4,20$ og $C=49°$.`,
        D`Den ukjente er $b=AC$, som ligger overfor $B$: $\frac{b}{\sin 73°}=\frac{4,20}{\sin 49°}$.`,
        D`$b=\frac{4,20\cdot\sin 73°}{\sin 49°}\approx 5,32$ km.`,
        D`Nå er $AC$ kjent, og den kan være grunnlinje i neste trekant. Slik kom de seg hele veien til Svartehavet nesten uten å måle flere lengder.`] },
      D`### Når det finnes to trekanter
      Skal vi finne en *vinkel*, må vi være på vakt. Fra enhetssirkelen vet vi at $\sin v=\sin(180°-v)$, og kalkulatoren viser bare den spisse vinkelen.`,
      { eks: D`I trekant $ABC$ er $\angle A=35°$, $b=8$ og $a=5,5$. Finn $\angle B$.`, los: [
        D`Paret er $a$ og $A$. $\frac{\sin B}{8}=\frac{\sin 35°}{5,5}$ gir $\sin B=\frac{8\cdot\sin 35°}{5,5}\approx 0,834$.`,
        D`$B\approx 56,5°$ eller $B\approx 180°-56,5°=123,5°$.`,
        D`Er begge mulige? Den tredje vinkelen blir $180°-35°-56,5°=88,5°$ eller $180°-35°-123,5°=21,5°$. Begge er positive, så det finnes **to** trekanter.`] },
      { f: geo({ p: { A: [0, 0], B: [9.585, 0], C: [6.553, 4.589], D: [3.521, 0] }, flate: [["ABC", "bla", .08], ["ADC", "oransje", .16]], l: [["AB"], ["AC", "8"], ["BC", "5,5"], ["CD", "5,5", { ved: 1, dx: 4 }]], v: [["BAC", "35°", { R: 32 }], ["ABC", "56,5°", { R: 24, f: "bla" }], ["ADC", "123,5°", { R: 16, f: "oransje", rt: 34 }]], n: { D: ["B₂", 0, 20], B: "B₁" }, b: 420, hoy: 270 }), t: D`Samme opplysninger, to trekanter. Siden på 5,5 kan svinge inn eller ut fra $C$ og treffe grunnlinja to steder.` },
      { feil: D`$T=\frac{1}{2}\cdot 8\cdot 5,5\cdot\sin 35°$ i trekanten over.`, rett: D`35° ligger ikke mellom sidene på 8 og 5,5. Vinkelen mellom dem er $C$. Riktig er $\frac{1}{2}\cdot 8\cdot 5,5\cdot\sin 88,5°\approx 22,0$ for den store trekanten.` },
      { tenk: D`Når får vi aldri to løsninger? Prøv samme oppgave med $a=9$ i stedet for 5,5.`, svar: D`$\sin B\approx 0,510$ gir $30,7°$ eller $149,3°$. Men $35°+149,3°>180°$, så bare den spisse passer. Er siden overfor den kjente vinkelen lengst av de to, finnes det alltid bare én trekant.` }
    ], oppg: [
      { grad: 2, sp: D`I trekant $ABC$ er $c=10$, $A=40°$ og $B=75°$. Finn $a$ og arealet.`, svar: D`$C=65°$. $a=\frac{10\sin 40°}{\sin 65°}\approx 7,09$. $T=\frac{1}{2}\cdot 7,09\cdot 10\cdot\sin 75°\approx 34,2$.` },
      { grad: 4, sp: D`En trekant har arealet 30, og to av sidene er 8 og 10. Hvilke vinkler kan det være mellom dem? Hva er det største arealet en trekant med disse to sidene kan ha?`, svar: D`$\sin v=\frac{30}{40}=0,75$ gir $48,6°$ eller $131,4°$. Størst areal er 40, når vinkelen er 90°.` },
      { grad: 5, sp: D`Vis at arealet av en trekant også kan skrives $T=\frac{a^2\sin B\sin C}{2\sin A}$.`, linjer: 4, svar: D`$T=\frac{1}{2}ab\sin C$, og sinussetningen gir $b=\frac{a\sin B}{\sin A}$. Sett inn.` }
    ] },
  { navn: "Cosinussetningen", ferd: ["m11-cosinussetningen"], inn: [
      D`To veier går ut fra et kryss med 40° mellom seg. Den ene er 5 km, den andre 8 km. Hvor langt er det mellom endene? Vi kjenner to sider og vinkelen mellom dem, men vi har ikke noe *par* av side og motstående vinkel. Sinussetningen er til ingen hjelp. Pytagoras gjelder bare når vinkelen er 90°. Vi trenger noe mer.

      Igjen trekker vi høyden. Den deler grunnlinja $c$ i to stykker, $x$ og $c-x$.`,
      { f: geo({ p: { ...trek(50, 5.2, 7), N: [5.2 * C(50), 0] }, flate: [["ANC", "bla", .16], ["NBC", "gul", .25]], l: [["AN", "x"], ["NB", "c − x"], ["BC", "a"], ["AC", "b"], ["CN", "h", { stiplet: true, ved: 1, f: "rod" }]], v: [["BAC", "A", { R: 24 }], ["CNB", "90"]], n: { N: "" }, b: 360, hoy: 260 }), t: D`To rettvinklede trekanter med felles høyde` },
      D`Pytagoras på den gule trekanten gir $a^2=h^2+(c-x)^2$. Pytagoras på den blå gir $h^2=b^2-x^2$. Sett den andre inn i den første og bruk andre kvadratsetning:

      $$a^2=b^2-x^2+c^2-2cx+x^2=b^2+c^2-2cx$$

      Leddene med $x^2$ forsvant. Bare $x$ er igjen, og i den blå trekanten er $\cos A=\frac{x}{b}$, så $x=b\cdot\cos A$. Vi er i mål:`,
      { regel: D`$$a^2=b^2+c^2-2bc\cdot\cos A$$

        Den samme setningen gjelder for de andre sidene. Siden på venstre side ligger alltid rett overfor vinkelen på høyre side.`, navn: "Cosinussetningen" },
      D`Kjenner du igjen begynnelsen? $b^2+c^2$ er Pytagoras. Det siste leddet er en *korreksjon* for at vinkelen ikke er rett. Er $A$ spiss, er $\cos A$ positiv, og $a$ blir kortere enn Pytagoras ville gitt. Er $A$ stump, er $\cos A$ negativ. Da blir korreksjonen et pluss, og $a$ blir lengre. Er $A=90°$, er $\cos A=0$, og vi får Pytagoras tilbake.`,
      { f: F.svg(470, 150, [[55, 0], [90, 150], [125, 320]].map(([v, x0]) => { const X = x => x0 + 14 + x * 13 + (v > 90 ? 34 : 0), Y = y => 118 - y * 13, p = [7 * C(v), 7 * S(v)], a = Math.sqrt(49 + 64 - 112 * C(v)); return `<path d="M${n1(X(0))} ${Y(0)}L${n1(X(8))} ${Y(0)}L${n1(X(p[0]))} ${n1(Y(p[1]))}z" fill="${FARGE.bla}" fill-opacity=".13" stroke="${FARGE.ink}" stroke-width="2.4" stroke-linejoin="round"/>` + F.linje(X(8), Y(0), X(p[0]), Y(p[1]), { f: "rod", b: 3 }) + tx((X(8) + X(p[0])) / 2 + 8, Y(p[1] / 2) - 4, tall(n1(a)), { f: "rod", s: 15, a: "start" }) + tx(X(4), 136, "8", { s: 14 }) + tx(X(p[0] / 2) - 8, Y(p[1] / 2), "7", { s: 14, a: "end" }) + tx(X(0) + (v > 90 ? 16 : 20), Y(0) - (v > 90 ? 12 : 8), v + "°", { s: 13.5, f: "oransje", a: "start" }); }).join(""), { alt: "Tre trekanter med sider 7 og 8 og økende vinkel", maks: 560 }), t: D`Samme to sider, 7 og 8. Når vinkelen øker, blir den tredje siden lengre.` },
      { eks: D`Finn avstanden mellom endene av de to veiene i innledningen.`, los: [
        D`Kall avstanden $a$. Da er $b=5$, $c=8$ og $A=40°$.`,
        D`$a^2=5^2+8^2-2\cdot 5\cdot 8\cdot\cos 40°=89-80\cos 40°\approx 27,7$`,
        D`$a=\sqrt{27,7}\approx 5,3$. Det er 5,3 km mellom endene.`,
        D`Rimelig? Pytagoras ville gitt $\sqrt{89}\approx 9,4$. Vinkelen er mye mindre enn 90°, så det riktige svaret må være klart mindre.`] },
      { feil: D`$89-80\cos 40°=9\cos 40°\approx 6,9$`, rett: D`Ganging kommer før minus. $80\cos 40°$ hører sammen og må regnes ut først: $89-61,3=27,7$.` },
      D`### Å finne en vinkel
      Kjenner vi alle de tre sidene, kan setningen snus. Flytt leddene slik at $\cos A$ står alene:

      $$\cos A=\frac{b^2+c^2-a^2}{2bc}$$

      Her er det ingen tvil om svaret. Hver vinkel mellom 0° og 180° har sin egen cosinus, så vi får aldri to muligheter slik vi kunne få med sinus.`,
      { eks: D`En trekant har sidene 7, 8 og 13. Finn den største vinkelen.`, los: [
        D`Den største vinkelen ligger overfor den lengste siden, 13. Den er altså siden som skal trekkes fra.`,
        D`$\cos A=\frac{7^2+8^2-13^2}{2\cdot 7\cdot 8}=\frac{49+64-169}{112}=\frac{-56}{112}=-\frac{1}{2}$`,
        D`$A=120°$, nøyaktig. Cosinus var negativ, så vi visste at vinkelen var stump før vi regnet den ut.`] },
      { eks: D`En båt går 12 km rett øst, svinger 40° mot nord og går 9 km til. Hvor langt er den fra havna?`, los: [
        { t: D`Tegn figur. Vinkelen *inne i* trekanten er ikke 40°, men $180°-40°=140°$.`, f: geo({ p: { H: [0, 0], S: [12, 0], B: [12 + 9 * C(40), 9 * S(40)], U: [17, 0] }, flate: [["HSB", "bla", .1]], l: [["HS", "12", {}], ["SB", "9", { ved: -1 }], ["HB", "d"], ["SU", "", { stiplet: true, f: "graa" }]], v: [["USB", "40°", { R: 28 }], ["HSB", "140°", { R: 18, f: "bla", rt: 32 }]], n: { S: "", U: "", H: ["havn", -2, 20], B: "båt" }, b: 420, hoy: 200 }) },
        D`$d^2=12^2+9^2-2\cdot 12\cdot 9\cdot\cos 140°=225-216\cos 140°\approx 390,5$`,
        D`$d=\sqrt{390,5}\approx 19,8$ km. Det er litt mindre enn $12+9=21$, slik det må være.`] },
      { tab: [["Du kjenner", "Bruk"], ["To sider og vinkelen mellom dem", "Cosinussetningen (tredje side) eller arealsetningen (areal)"], ["Alle tre sidene", "Cosinussetningen (en vinkel)"], ["En side og to vinkler", "Vinkelsummen og sinussetningen"], ["To sider og vinkelen overfor den ene", "Sinussetningen. Kan gi to trekanter"], ["En rett vinkel", "Pytagoras, sinus, cosinus eller tangens"]], t: "Hvilken setning passer?" },
      { tenk: D`Finnes det en trekant med sidene 3, 4 og 8? Hva skjer hvis du prøver å regne ut den største vinkelen?`, svar: D`$\cos A=\frac{9+16-64}{24}=-1,625$, og cosinus kan aldri bli mindre enn $-1$. Det finnes ingen slik trekant, for $3+4<8$. De to korte sidene når ikke sammen.` }
    ], oppg: [
      { grad: 2, sp: D`I trekant $ABC$ er $a=6$, $b=9$ og $C=60°$. Finn $c$ eksakt.`, svar: D`$c^2=36+81-108\cdot\frac{1}{2}=63$, så $c=\sqrt{63}=3\sqrt{7}$.` },
      { grad: 3, sp: D`Avgjør uten å regne ut vinkler om trekanten med sidene 5, 6 og 8 er spissvinklet, rettvinklet eller stumpvinklet.`, svar: D`$5^2+6^2=61$ og $8^2=64$. Den lengste siden er for lang for en rett vinkel, så $\cos$ er negativ og trekanten er stumpvinklet.` },
      { grad: 5, sp: D`I en trekant er $a^2=b^2+c^2+bc$. Finn $\angle A$. Hva er vinkelen hvis $a^2=b^2+c^2-bc$?`, svar: D`$-2bc\cos A=bc$ gir $\cos A=-\frac{1}{2}$ og $A=120°$. I det andre tilfellet er $\cos A=\frac{1}{2}$ og $A=60°$.` }
    ] },
  { navn: "Hvorfor setningene stemmer", ferd: ["m11-trigbevis"], inn: [
      D`Vi har bevist de tre setningene, men bare for trekanter der høyden faller *inne i* trekanten. Er en vinkel stump, havner høyden utenfor, og da ser figuren annerledes ut. Et bevis som ikke dekker alle tilfeller, er ikke ferdig. Nå tetter vi hullet.`,
      { f: geo({ p: { A: [0, 0], B: [5, 0], C: [5 * C(125), 5 * S(125)], N: [5 * C(125), 0] }, flate: [["ABC", "bla", .14]], l: [["NA", "x", { stiplet: true, f: "graa", tf: "rod" }], ["AB", "c"], ["BC", "a"], ["AC", "b", { ved: -1 }], ["CN", "h", { stiplet: true, f: "rod" }]], v: [["BAC", "A", { R: 22 }], ["CNA", "90"], ["CAN", "180° − A", { R: 34, f: "lilla", rt: 66 }]], n: { N: "" }, b: 420, hoy: 270 }), t: D`Når $A$ er stump, faller høyden utenfor trekanten.` },
      D`### Arealsetningen og sinussetningen
      I den rettvinklede trekanten $ANC$ er vinkelen ved $A$ lik $180°-A$. Derfor er $h=b\cdot\sin(180°-A)$. Men fra enhetssirkelen vet vi at $\sin(180°-A)=\sin A$. Altså er $h=b\cdot\sin A$, akkurat som før. Grunnlinja er fortsatt $c$, så arealet er

      $$T=\frac{1}{2}ch=\frac{1}{2}bc\cdot\sin A$$

      Den samme høyden er også katet i den store trekanten $NBC$, der $\sin B=\frac{h}{a}$. Vi får $a\cdot\sin B=b\cdot\sin A$ som før, og sinussetningen følger.

      Er $A=90°$, er $h=b$ og $\sin A=1$, og begge setningene stemmer også da. Nå er alle tilfellene dekket: spiss, rett og stump.`,
      { eks: D`Bevis cosinussetningen når $A$ er stump.`, navn: "Cosinussetningen for stumpe vinkler", los: [
        D`Kall avstanden fra $N$ til $A$ for $x$. Nå er $NB=c+x$, ikke $c-x$, for høyden står utenfor.`,
        D`Pytagoras på $NBC$: $a^2=h^2+(c+x)^2$. Pytagoras på $ANC$: $h^2=b^2-x^2$.`,
        D`Sett inn: $a^2=b^2-x^2+c^2+2cx+x^2=b^2+c^2+2cx$.`,
        D`I trekant $ANC$ er $x=b\cdot\cos(180°-A)$. Fra enhetssirkelen er $\cos(180°-A)=-\cos A$, så $x=-b\cdot\cos A$.`,
        D`Dermed er $a^2=b^2+c^2+2c\cdot(-b\cos A)=b^2+c^2-2bc\cdot\cos A$. To fortegn har byttet, og resultatet er det samme.`] },
      D`Legg merke til hvor viktig definisjonen av sinus og cosinus for stumpe vinkler er. Den ble ikke valgt tilfeldig. Med enhetssirkelen får vi *én* formel som virker i alle trekanter, i stedet for en formel for hvert tilfelle. God matematikk handler ofte om å velge definisjoner som gjør resten enkelt.`,
      { regel: D`- **Trekk en hjelpelinje** som lager noe du kan fra før, som en rett vinkel.
        - **Skriv den samme størrelsen på to måter**, og sett uttrykkene lik hverandre.
        - **Sjekk alle tilfellene.** Gjelder figuren bare spisse vinkler?
        - **Prøv et spesialtilfelle** til slutt, som 90° eller en likesidet trekant.`, navn: "Ideer du kan ta med til andre bevis" },
      D`### Hva cosinussetningen kan bevise
      En bevist setning kan brukes til å bevise nye. Pytagoras sier at $a^2=b^2+c^2$ når $A=90°$. Gjelder det **omvendte** også? Hvis sidene i en trekant passer i $a^2=b^2+c^2$, må vinkelen da være rett?`,
      { eks: D`Vis at hvis $a^2=b^2+c^2$ i en trekant, så er $A=90°$.`, los: [
        D`Cosinussetningen gjelder i alle trekanter: $a^2=b^2+c^2-2bc\cos A$.`,
        D`Vi vet også at $a^2=b^2+c^2$. Trekker vi likningene fra hverandre, står vi igjen med $2bc\cos A=0$.`,
        D`Sidene $b$ og $c$ er ikke null. Da må $\cos A=0$, og mellom 0° og 180° er det bare $A=90°$ som passer.`,
        D`Snekkere bruker dette. Måler de 3 m og 4 m langs to vegger og får 5 m på skrå, *er* hjørnet rett.`] },
      { eks: D`Vis at to sider i en trekant til sammen alltid er lengre enn den tredje.`, los: [
        D`For en vinkel mellom 0° og 180° er $\cos A>-1$. Derfor er $-2bc\cos A<2bc$.`,
        D`Da er $a^2=b^2+c^2-2bc\cos A<b^2+c^2+2bc=(b+c)^2$, etter første kvadratsetning.`,
        D`Alle lengdene er positive, så $a<b+c$. En omvei er alltid lengre enn den rette veien.`] },
      { feil: D`Jeg tegnet en trekant og målte. Det stemte, så setningen er bevist.`, rett: D`Én trekant viser at setningen stemmer for *den*. Et bevis må gjelde alle. Derfor bruker vi bokstaver, og derfor må vi passe på at figuren ikke har spesielle egenskaper vi lener oss på uten å si det.` },
      { tenk: D`Hva sier arealsetningen om et parallellogram med sidene $a$ og $b$ og vinkelen $v$ mellom dem? Får du samme svar om du bruker den andre vinkelen, $180°-v$?`, svar: D`En diagonal deler det i to like store trekanter, så arealet er $ab\sin v$. Siden $\sin(180°-v)=\sin v$, blir svaret det samme.` }
    ], oppg: [
      { grad: 3, sp: D`Bruk cosinussetningen til å vise at alle vinklene i en likesidet trekant er 60°.`, svar: D`$\cos A=\frac{s^2+s^2-s^2}{2s^2}=\frac{1}{2}$, så $A=60°$. Det samme gjelder de to andre.` },
      { grad: 4, sp: D`Bruk sinussetningen til å vise at hvis to vinkler i en trekant er like store, så er sidene overfor dem like lange.`, svar: D`Er $A=B$, er $\sin A=\sin B$. $\frac{a}{\sin A}=\frac{b}{\sin B}$ gir da $a=b$.` },
      { grad: 5, sp: D`I et parallellogram med sidene $a$ og $b$ er diagonalene $d$ og $e$. Vis at $d^2+e^2=2a^2+2b^2$.`, linjer: 6, svar: D`Vinklene er $v$ og $180°-v$. $d^2=a^2+b^2-2ab\cos v$ og $e^2=a^2+b^2-2ab\cos(180°-v)=a^2+b^2+2ab\cos v$. Legg sammen.` }
    ] },
  { navn: "Sammensatte problemer", ferd: ["m11-trigproblem"], inn: [
      D`I virkeligheten står det ikke hvilken setning du skal bruke. Du må selv finne trekantene. Den viktigste vanen er å tegne en figur og skrive på alt du vet. Så spør du: Finnes det en trekant der jeg kjenner **tre** ting, og minst én av dem er en side? Da kan den løses, og svaret gir ofte det som mangler i neste trekant.`,
      { regel: D`1. Tegn figur og skriv på alle mål.
        2. Finn en trekant der du kjenner nok. Løs den.
        3. Bruk det nye målet i neste trekant.
        4. Behold mange desimaler underveis. Rund av til slutt.
        5. Kontroller: Ligger den lengste siden overfor den største vinkelen?`, navn: "Strategi" },
      { eks: D`Du ser en fjelltopp $T$ under vinkelen 22°. Du går 250 m rett mot fjellet på flat mark og ser toppen under vinkelen 35°. Hvor høyt over deg er toppen?`, los: [
        { t: D`Figur:`, f: geo({ p: { A: [0, 0], B: [250, 0], N: [591, 0], T: [591, 238.8] }, flate: [["ABT", "bla", .16], ["BNT", "gul", .2]], l: [["AB", "250 m"], ["BN"], ["NT", "h"], ["AT"], ["BT"]], v: [["BAT", "22°", { R: 46 }], ["NBT", "35°", { R: 34 }], ["BNT", "90"]], n: { N: "" }, b: 440, hoy: 230 }) },
        D`I den blå trekanten kjenner vi en side og to vinkler. Vinkel $ABT$ er $180°-35°=145°$, så vinkelen ved toppen er $180°-22°-145°=13°$.`,
        D`Sinussetningen: $\frac{BT}{\sin 22°}=\frac{250}{\sin 13°}$, så $BT=\frac{250\cdot\sin 22°}{\sin 13°}\approx 416,3$ m.`,
        D`I den gule trekanten er $BT$ hypotenus: $h=416,3\cdot\sin 35°\approx 239$ m.`] },
      D`Den samme oppgaven kan løses uten sinussetningen. Kall den siste vannrette avstanden $x$. Da er $h=x\tan 35°$ og $h=(x+250)\tan 22°$, altså et likningssett. Når to metoder gir samme svar, kan du stole på det.

      ### Firkanter
      En firkant løses ved å trekke en diagonal. Da får du to trekanter med en felles side.`,
      { eks: D`En tomt har form som firkanten $ABCD$ med $AB=40$ m, $BC=30$ m, $CD=35$ m, $DA=28$ m og $\angle B=95°$. Finn arealet.`, los: [
        { t: D`Trekk diagonalen $AC$. Trekant $ABC$ kjenner vi nok av.`, f: (() => { const AC = Math.sqrt(2500 - 2400 * C(95)), vA = Math.acos((1600 + AC * AC - 900) / (80 * AC)) * 180 / Math.PI, vD = Math.acos((784 + AC * AC - 1225) / (56 * AC)) * 180 / Math.PI; return geo({ p: { A: [0, 0], B: [40, 0], C: [AC * C(vA), AC * S(vA)], D: [28 * C(vA + vD), 28 * S(vA + vD)] }, flate: [["ABC", "bla", .16], ["ACD", "gul", .22]], l: [["AB", "40"], ["BC", "30"], ["CD", "35"], ["DA", "28"], ["AC", "", { stiplet: true, f: "rod" }]], v: [["ABC", "95°", { R: 22 }]], b: 360, hoy: 270 }); })() },
        D`$AC^2=40^2+30^2-2\cdot 40\cdot 30\cdot\cos 95°\approx 2709,2$, så $AC\approx 52,0$ m.`,
        D`I trekant $ACD$ kjenner vi nå alle sidene: $\cos D=\frac{28^2+35^2-2709,2}{2\cdot 28\cdot 35}\approx -0,357$, så $D\approx 110,9°$.`,
        D`Areal: $\frac{1}{2}\cdot 40\cdot 30\cdot\sin 95°+\frac{1}{2}\cdot 28\cdot 35\cdot\sin 110,9°\approx 597,7+457,7\approx 1055$ m².`,
        D`Kontroll: Et rektangel på 38 m × 29 m er 1100 m². Størrelsen er rimelig.`] },
      D`Merk at vi brukte $AC^2$ direkte i neste steg. Da slapp vi å runde av $AC$ og kvadrere den igjen. Slike små valg gjør svaret mer nøyaktig.`,
      { feil: D`Båten svinger 40°, så vinkelen i trekanten er 40°.`, rett: D`40° er hvor mye båten endrer *kurs*. Vinkelen mellom strekningen den kom fra, og den den drar på, er $180°-40°=140°$. Tegn forlengelsen av den første strekningen, så ser du begge.` },
      D`### Vinkler sett fra sentrum
      Sirkler gir mange trekanter gratis, fordi alle radier er like lange. Forbinder vi sentrum med hjørnene i en regulær mangekant, får vi like trekanter som deler de 360° likt mellom seg. Alle er likebeinte, med to sider lik radien. Vi kjenner altså to sider og vinkelen mellom dem, og da er både arealet og den siste siden innen rekkevidde.`,
      { f: F.svg(240, 236, `<circle cx="120" cy="118" r="104" fill="none" stroke="${FARGE.graa}" stroke-width="2" stroke-dasharray="5 5"/>` + (() => { const P = i => [120 + 104 * C(30 * i + 60), 118 - 104 * S(30 * i + 60)], q = [...Array(12)].map((_, i) => P(i)); return `<path d="M120 118L${n1(q[0][0])} ${n1(q[0][1])}L${n1(q[1][0])} ${n1(q[1][1])}z" fill="${FARGE.bla}" fill-opacity=".25"/><path d="M${q.map(a => n1(a[0]) + " " + n1(a[1])).join("L")}z" fill="none" stroke="${FARGE.ink}" stroke-width="2.6" stroke-linejoin="round"/>` + q.map(a => F.linje(120, 118, a[0], a[1], { f: "graa", b: 1.3 })).join("") + F.linje(120, 118, q[0][0], q[0][1], { f: "bla", b: 2.6 }) + F.linje(120, 118, q[1][0], q[1][1], { f: "bla", b: 2.6 }); })() + tx(126, 84, "30°", { s: 14, f: "oransje" }) + tx(156, 82, "10", { s: 15, f: "bla", a: "start" }), { alt: "Regulær tolvkant i en sirkel med radius 10", maks: 260 }), t: D`En regulær 12-kant består av 12 like trekanter.` },
      { eks: D`En sirkelrund plass har radius 10 m. Den skal ha en benk langs kanten som en regulær 12-kant med hjørner på sirkelen. Finn arealet innenfor benken og lengden av hver side.`, los: [
        D`Trekk radier til hjørnene. Det blir 12 trekanter med to sider på 10 m og vinkelen $\frac{360°}{12}=30°$ mellom dem.`,
        D`Arealet av én er $\frac{1}{2}\cdot 10\cdot 10\cdot\sin 30°=25$ m². Til sammen $12\cdot 25=300$ m². (Sirkelen er $100\pi\approx 314$ m².)`,
        D`Siden: $s^2=10^2+10^2-2\cdot 100\cdot\cos 30°=200-100\sqrt{3}\approx 26,8$, så $s\approx 5,18$ m.`] },
      { tenk: D`Bytt ut 12 med $n$ i eksemplet og radien med 1. Vis at arealet blir $\frac{n}{2}\cdot\sin\frac{360°}{n}$. Regn ut for $n=96$ og $n=1000$. Hva nærmer tallet seg?`, svar: D`$n$ trekanter med areal $\frac{1}{2}\sin\frac{360°}{n}$. $n=96$ gir 3,1394 og $n=1000$ gir 3,14157. Tallet nærmer seg $\pi$, arealet av sirkelen.` }
    ], oppg: [
      { grad: 3, sp: D`En flaggstang er blitt skjev og danner 80° med bakken. Den heller mot den siden der skyggen faller. Skyggen er 14 m, og sola står 35° over horisonten. Hvor lang er stanga?`, svar: D`Vinkelen på toppen er $180°-80°-35°=65°$. Lengden er $\frac{14\sin 35°}{\sin 65°}\approx 8,9$ m.` },
      { grad: 4, sp: D`I en regulær femkant er sidene 6 cm. Hver vinkel er 108°. Finn lengden av en diagonal og arealet av femkanten.`, linjer: 5, svar: D`Diagonalen: $d^2=72-72\cos 108°$, $d\approx 9,71$ cm. Trekk så linjer fra sentrum til hjørnene. Det gir 5 trekanter med toppvinkel 72° og grunnlinje 6. Høyden i hver er $\frac{3}{\tan 36°}\approx 4,13$, så arealet er ca. 61,9 cm².` },
      { grad: 5, sp: D`En fotballspiller står 11 m fra målet, rett foran den ene stolpen. Målet er 7,32 m bredt. Under hvilken vinkel ser spilleren målet? En annen står like langt unna, midt foran. Hvem har størst vinkel?`, linjer: 4, svar: D`Den første: $\tan v=\frac{7,32}{11}$ gir $v\approx 33,6°$. Den andre: $2\cdot\tan^{-1}\left(\frac{3,66}{11}\right)\approx 36,8°$, altså størst.` }
    ] },
  { navn: "Test deg selv", km: "KM12765 KM12766 KM12767", inn: [
      D`Du har nå fem redskaper til å regne på trekanter: Pytagoras, de tre forholdene i rettvinklede trekanter, arealsetningen, sinussetningen og cosinussetningen. Det er sjelden regningen som er vanskelig. Det er å velge. Still disse spørsmålene i rekkefølge, og stopp ved det første du kan svare ja på:

      1. Er det en rett vinkel? Bruk Pytagoras eller sinus, cosinus og tangens.
      2. Kjenner jeg et par, altså en side og vinkelen rett overfor? Bruk sinussetningen.
      3. Kjenner jeg to vinkler? Finn den tredje med vinkelsummen, så har du et par.
      4. Ellers: Bruk cosinussetningen.`,
      { eks: D`Trekant $ABC$ har $AB=10$, $AC=8$ og $BC=7$. **a** Finn den største vinkelen. **b** Finn arealet. **c** Finn høyden fra $C$. **d** Halveringslinja til vinkel $C$ treffer $AB$ i $D$. Bruk sinussetningen til å vise at $\frac{AD}{DB}=\frac{8}{7}$.`, navn: "Mye ut av én trekant", los: [
        D`**a** Den ligger overfor $AB$: $\cos C=\frac{8^2+7^2-10^2}{2\cdot 8\cdot 7}=\frac{13}{112}\approx 0,116$, så $C\approx 83,3°$. Trekanten er spissvinklet.`,
        D`**b** $T=\frac{1}{2}\cdot 8\cdot 7\cdot\sin 83,3°\approx 27,8$.`,
        D`**c** Arealet er også $\frac{1}{2}\cdot 10\cdot h$. Da er $h=\frac{2\cdot 27,8}{10}\approx 5,56$.`,
        D`**d** La vinkelen $ADC$ være $u$. Vinkelen $BDC$ er da $180°-u$, og de har samme sinus. I trekant $ADC$ er $\frac{AD}{\sin\frac{C}{2}}=\frac{8}{\sin u}$, og i trekant $BDC$ er $\frac{DB}{\sin\frac{C}{2}}=\frac{7}{\sin u}$.`,
        D`Del den første likningen på den andre. Alt med sinus forkortes bort, og $\frac{AD}{DB}=\frac{8}{7}$ står igjen.`] },
      { f: geo({ p: (() => { const x = (100 + 64 - 49) / 20, y = Math.sqrt(64 - x * x); return { A: [0, 0], B: [10, 0], C: [x, y], D: [10 * 8 / 15, 0] }; })(), flate: [["ADC", "bla", .16], ["DBC", "gul", .22]], l: [["AB"], ["BC", "7"], ["AC", "8"], ["CD", "", { f: "rod" }]], v: [["ADC", "u", { R: 20 }], ["ACD", "", { R: 26, f: "gronn" }], ["DCB", "", { R: 30, f: "gronn" }]], n: { D: ["D", 0, 20] }, b: 400, hoy: 260 }), t: D`Halveringslinja deler siden i samme forhold som de to andre sidene.` },
      { eks: D`Fra en utkikkspost $P$ ser vakten et skip i $A$, 6,0 km unna. Ti minutter senere er skipet i $B$, 8,5 km unna. Vinkelen $APB$ er 48°. Hvor fort går skipet, og hvor nær utkikksposten kommer det hvis det holder rett kurs?`, navn: "Fra peiling til fart", los: [
        D`$AB^2=6,0^2+8,5^2-2\cdot 6,0\cdot 8,5\cdot\cos 48°\approx 108,25-68,25=40,0$, så $AB\approx 6,32$ km.`,
        D`Farten er $6,32\cdot 6\approx 38$ km/h.`,
        D`Den korteste avstanden fra $P$ til linja gjennom $A$ og $B$ er høyden i trekanten. Arealet er $\frac{1}{2}\cdot 6,0\cdot 8,5\cdot\sin 48°\approx 18,95$ km².`,
        D`$h=\frac{2\cdot 18,95}{6,32}\approx 6,0$ km. Skipet var altså nesten nøyaktig på sitt nærmeste da det først ble sett.`] },
      D`I begge eksemplene brukte vi **arealet to ganger**: først for å regne det ut med arealsetningen, så for å finne en høyde. Det er et triks som er verdt å huske. Vil du ha den korteste avstanden fra et punkt til en linje, leter du etter en høyde, og høyden får du fra arealet.

      Vær nøye med avrunding. Vinkler oppgis gjerne med én desimal. En feil på én grad i en vinkel kan gi mange meters feil når avstandene er store. Bruk derfor minnet på kalkulatoren i stedet for å skrive av et avrundet tall.

      Til slutt: Skriv alltid hvilken setning du bruker, og hvorfor den passer. «Jeg kjenner to sider og vinkelen mellom dem, så jeg bruker cosinussetningen» er en kort setning, men den viser at du vet hva du gjør. Skal svaret være eksakt, må du la røttene stå og bruke verdiene for 30°, 45° og 60°.

      Har du tid igjen, kontroller med vinkelsummen eller ved å regne arealet på en annen måte. Du kan også tegne trekanten i målestokk med linjal og gradskive, eller i et geometriprogram. En rask tegning avslører fort om en vinkel er blitt spiss når den skulle vært stump. Husk også at sidene og vinklene følger hverandre: Den lengste siden ligger alltid overfor den største vinkelen, og den korteste overfor den minste. Stemmer ikke det, har du gjort en feil.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn $\sin 150°$, $\cos 120°$ og $\tan 45°$ eksakt.`, svar: D`$\frac{1}{2}$, $-\frac{1}{2}$ og $1$` },
      { grad: 1, sp: MED + D`I trekant $ABC$ er $A=52°$, $b=9$ og $c=14$. Finn arealet.`, svar: D`$\frac{1}{2}\cdot 9\cdot 14\cdot\sin 52°\approx 49,6$` },
      { grad: 2, sp: UTEN + D`En trekant har sidene 3 og 5 med vinkelen 120° mellom dem. Finn den tredje siden.`, svar: D`$9+25-30\cdot\left(-\frac{1}{2}\right)=49$. Siden er 7.` },
      { grad: 2, sp: MED + D`I trekant $ABC$ er $A=41°$, $C=77°$ og $a=12$. Finn $b$ og $c$.`, svar: D`$B=62°$. $b=\frac{12\sin 62°}{\sin 41°}\approx 16,2$ og $c=\frac{12\sin 77°}{\sin 41°}\approx 17,8$.` },
      { grad: 3, sp: UTEN + D`Vinkelen $v$ er stump, og $\sin v=\frac{\sqrt{5}}{3}$. Finn $\cos v$ eksakt.`, svar: D`$(\cos v)^2=1-\frac{5}{9}=\frac{4}{9}$. $\cos v=-\frac{2}{3}$, for $v$ er stump.` },
      { grad: 3, sp: MED + D`I trekant $ABC$ er $A=30°$, $c=10$ og $a=6$. Finn de to mulige verdiene av $C$ og av $b$.`, svar: D`$\sin C=\frac{10\cdot 0,5}{6}=\frac{5}{6}$ gir $C\approx 56,4°$ eller $123,6°$. Da er $B\approx 93,6°$ eller $26,4°$, og $b=12\sin B\approx 12,0$ eller $5,3$.` },
      { grad: 4, sp: UTEN + D`En trekant har sidene $x$, $x+1$ og $x+2$, og vinkelen overfor den lengste siden er 120°. Finn $x$.`, svar: D`$(x+2)^2=x^2+(x+1)^2+x(x+1)$ gir $2x^2-x-3=0$, så $x=\frac{3}{2}$ (den andre er negativ). Sidene er 1,5, 2,5 og 3,5.` },
      { grad: 4, sp: MED + D`Et trapes har parallelle sider på 14 cm og 8 cm. Vinklene ved den lengste siden er 65° og 50°. Finn høyden og de to skrå sidene.`, svar: D`Flytt den ene skrå siden inn, så får du en trekant med grunnlinje 6 og vinklene 65°, 50° og 65°. Den er likebeint. Sidene er $6$ og $\frac{6\sin 50°}{\sin 65°}\approx 5,07$ cm. Høyden er $6\sin 50°\approx 4,60$ cm.` },
      { grad: 5, sp: UTEN + D`Vis at arealet av en trekant med sidene $a$ og $b$ aldri kan bli større enn $\frac{ab}{2}$. Når er det likt?`, svar: D`$T=\frac{1}{2}ab\sin C$, og $\sin C\leq 1$ fordi andrekoordinaten på enhetssirkelen aldri er over 1. Likhet når $C=90°$.` },
      { grad: 5, sp: UTEN + D`I en trekant er $\frac{\cos A}{a}=\frac{\cos B}{b}$. Bruk cosinussetningen til å vise at $a=b$.`, svar: D`$\frac{b^2+c^2-a^2}{2abc}=\frac{a^2+c^2-b^2}{2abc}$. Nevnerne er like, så $b^2-a^2=a^2-b^2$. Da er $a^2=b^2$, og $a=b$ siden begge er positive.` }
    ] }
  ],
  sam: [
    D`I en rettvinklet trekant: $\sin v=\frac{\text{motstående}}{\text{hypotenus}}$, $\cos v=\frac{\text{hosliggende}}{\text{hypotenus}}$ og $\tan v=\frac{\text{motstående}}{\text{hosliggende}}$.`,
    D`På enhetssirkelen er punktet $(\cos v, \sin v)$. $\sin(180°-v)=\sin v$, $\cos(180°-v)=-\cos v$ og $(\sin v)^2+(\cos v)^2=1$.`,
    D`Eksakte verdier: $\sin 30°=\frac{1}{2}$, $\sin 45°=\frac{\sqrt{2}}{2}$, $\sin 60°=\frac{\sqrt{3}}{2}$.`,
    D`Arealsetningen: $T=\frac{1}{2}bc\sin A$, med vinkelen mellom sidene.`,
    D`Sinussetningen: $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}$. Når du finner en vinkel, sjekk også $180°-v$.`,
    D`Cosinussetningen: $a^2=b^2+c^2-2bc\cos A$. Er $A=90°$, er det Pytagoras.`,
    D`Alle bevisene starter med å trekke en høyde og skrive den på to måter.`] }
]];
}
