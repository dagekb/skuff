/* Lærebok: Matte 1T, kapittel 11–14. Se matte-1t.js for figurhjelperne. */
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
      { f: F.svg(210, 200, `<path d="M40 48v120a62 22 0 0 0 124 0v-120" fill="${FARGE.bla}" fill-opacity=".15" stroke="${FARGE.ink}" stroke-width="2.6"/><ellipse cx="102" cy="48" rx="62" ry="22" fill="${FARGE.bla}" fill-opacity=".25" stroke="${FARGE.ink}" stroke-width="2.6"/><path d="M40 168a62 22 0 0 1 124 0" fill="none" stroke="${FARGE.graa}" stroke-width="2" stroke-dasharray="6 5"/>` + F.linje(102, 48, 164, 48, { f: "rod", b: 3 }) + tx(127, 62, "r", { f: "rod", s: 14 }) + tx(178, 113, "h", { f: "rod" }), { alt: "Sylinder med radius r og høyde h", maks: 210 }), t: D`Boksen som sylinder` },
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
      { grad: 2, sp: D`Et svømmebasseng rommer 48 m³. Det er 6 m³ vann i det når du skrur på en slange som gir 1,2 m³ i timen. Sett opp en funksjon for vannmengden, og finn definisjonsmengden.`, svar: D`$V(t)=6+1,2t$. Bassenget er fullt når $6+1,2t=48$, altså $t=35$. $D_V=[0, 35]$ (timer).` },
      { grad: 4, sp: D`Et vindu har form som et rektangel med en halvsirkel på toppen. Omkretsen av hele vinduet er 6 m. La bredden være $2r$. Finn et uttrykk for arealet som bare inneholder $r$.`, linjer: 5, svar: D`$2r+2h+\pi r=6$ gir $h=3-r-\frac{\pi r}{2}$. $A(r)=2rh+\frac{\pi r^2}{2}=6r-2r^2-\frac{\pi r^2}{2}$.` },
      { grad: 5, sp: D`To biler kjører fra samme kryss, den ene rett nord i 60 km/h, den andre rett øst i 80 km/h. Den andre starter en halv time senere. Finn avstanden mellom dem $t$ timer etter at den første startet, for $t\geq 0,5$. Når er den 100 km?`, linjer: 5, svar: D`$a(t)^2=(60t)^2$ $+(80(t-0,5))^2$ $=10\,000t^2-6400t+1600$. $a(t)=100$ gir $100t^2-64t-84=0$ og $t\approx 1,29$ timer, ca. 1 t 17 min.` }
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
      { eks: D`Andelen elbiler blant nye personbiler i Norge var 0,3, 1,4, 2,8, 5,5 og 12,5 % i årene 2010 til 2014 (SSB, tabell 14020). Lag en eksponentiell modell, og vurder den.`, los: [
        D`Med $x$ som år etter 2010 gir regresjon omtrent $E(x)=0,41\cdot 2,42^x$. Tallene passer ganske bra i de fem årene.`,
        D`Vekstfaktoren betyr at andelen økte med 142 % per år, altså mer enn en dobling.`,
        D`Modellen gir $E(6)\approx 82$ % for 2016 og $E(7)\approx 199$ % for 2017. Det siste er **umulig**, for en andel kan ikke bli over 100 %.`,
        D`De virkelige tallene var 15,6 % i 2016 og 20,8 % i 2017. Først i 2025 var andelen oppe i 95,9 %. Eksponentiell vekst varer aldri evig når det finnes et tak.`] },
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
      { grad: 4, sp: D`Modellen $f(x)=49,7x+4621$ gir omtrent folketallet i Norge i tusen, $x$ år etter 2005. Den er laget av tall fra 2005 til 2025. Bruk den til å regne deg tilbake til 1951. Da var det 3280 tusen innbyggere. Hva forteller det om gyldigheten? Når sier modellen at folketallet var null?`, svar: D`$f(-54)\approx 1937$, langt under det riktige. Modellen gir null for $x\approx -93$, altså rundt 1912, og det er tydelig galt. Den gjelder bare rundt årene 2005–2025.` },
      { grad: 5, sp: abc(D`Målingene er $(1, 2)$, $(2, 5)$ og $(3, 6)$. Vi prøver modellene $y=ax$.`, D`Vis at summen av kvadratene av avvikene er $S(a)=14a^2-60a+65$.`, D`Finn den $a$ som gjør $S$ minst.`), linjer: 6, svar: svar(D`$(2-a)^2+(5-2a)^2+(6-3a)^2$ $=4-4a+a^2+25-20a+4a^2+36-36a+9a^2$ $=14a^2-60a+65$`, D`$S'(a)=28a-60=0$ gir $a=\frac{15}{7}\approx 2,14$. Dette er regresjon for hånd.`) }
    ] },
  { navn: "Matematikk i tekster", ferd: ["m11-mattetekst"], antall: 0, inn: [
      D`«Dobbelt så mange får sykdommen.» «Prisene faller kraftig.» «Ni av ti er fornøyd.» Tall i tekster ser ut som fakta, men de er valgt ut av noen som vil fortelle deg noe. Ofte er tallene riktige, og likevel er inntrykket galt. Da trenger du ikke avansert matematikk. Du trenger å stille de riktige spørsmålene.`,
      { regel: D`1. **Hva sier teksten egentlig?** Skriv påstanden med egne ord.
        2. **Av hva?** Prosent av hva, dobbelt av hva, flere enn når?
        3. **Hvilke tall trenger jeg, og hvilke mangler?**
        4. **Regn etter.** Stemmer det, omtrent?
        5. **Hvem har laget teksten,** og hva er kilden?`, navn: "Fem spørsmål til en tekst med tall" },
      { eks: D`I 2023 var 82,4 % av nye personbiler i Norge elbiler. I 2024 var andelen 88,9 % (SSB, tabell 14020). En overskrift sier: «Elbilandelen økte med 6,5 prosent.» En annen: «Nesten 9 av 10 norske biler er elbiler.» Vurder begge.`, los: [
        D`$88,9-82,4=6,5$. Det er forskjellen mellom to prosenttall, altså 6,5 **prosentpoeng**.`,
        D`Økningen i prosent er $\frac{88,9-82,4}{82,4}\approx 0,079$, altså 7,9 %. Den første overskriften bruker feil ord.`,
        D`Den andre har glemt ordet *nye*. Tallet gjelder biler solgt det året. På veiene kjører også millioner av biler kjøpt tidligere, så andelen av *alle* biler er mye lavere.`] },
      D`### Relativ og absolutt endring
      «Medisinen øker risikoen med 50 %» høres skremmende ut. Men er risikoen i utgangspunktet 2 av 10 000, blir den 3 av 10 000. Da er det ett ekstra tilfelle per 10 000 personer. Endringen på 50 % er **relativ**, den på ett tilfelle er **absolutt**. En god tekst oppgir begge. Finner du bare den ene, bør du lete etter den andre.

      ### Diagrammer som lurer øyet
      I et søylediagram sammenlikner øyet *høydene*. Det er bare rettferdig når aksen begynner på null.`,
      { f: (() => { const sy = (x0, fra, til, tekst) => { const Y = v => 150 - (v - fra) / (til - fra) * 112; let s = F.linje(x0 + 34, 26, x0 + 34, 150, { b: 2 }) + F.linje(x0 + 34, 150, x0 + 204, 150, { b: 2 }); [fra, (fra + til) / 2, til].forEach(v => { s += F.linje(x0 + 29, Y(v), x0 + 34, Y(v), { b: 2 }) + F.tx(x0 + 25, Y(v) + 5, tall(v), { s: 13, a: "end" }); }); [[82.4, "2023", 58], [88.9, "2024", 130]].forEach(([v, n, dx]) => { s += `<rect x="${x0 + dx}" y="${n1(Y(v))}" width="46" height="${n1(150 - Y(v))}" fill="${FARGE.bla}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x0 + dx + 23, 168, n, { s: 14 }); }); return s + F.tx(x0 + 120, 192, tekst, { s: 14, f: "rod" }); }; return F.svg(450, 200, sy(0, 80, 90, "aksen starter på 80") + sy(228, 0, 100, "aksen starter på 0"), { alt: "To søylediagrammer med samme tall og ulike akser", maks: 560 }); })(), t: "Samme to tall, 82,4 og 88,9 %. Til venstre ser den ene søyla nesten fire ganger så høy ut." },
      D`For linjediagrammer er det vanlig at aksen ikke starter på null, for der er det *endringen* vi ser etter. CO₂-grafen tidligere i kapitlet startet på 300. Det er greit, men tallene på aksen må synes, og leseren må se på dem.`,
      { eks: D`En annonse sier: «Lån 10 000 kr i dag! Bare 1000 kr i måneden.» Med liten skrift: «12 terminer. Etableringsgebyr 950 kr betales ved utbetaling.» Hva koster lånet egentlig?`, los: [
        D`Du betaler $12\cdot 1000+950=12\,950$ kr.`,
        D`Lånet koster altså $12\,950-10\,000=2950$ kr, og det er 29,5 % av det du lånte.`,
        D`Den virkelige årsrenten er enda mye høyere, fordi du betaler tilbake litt hver måned og derfor i snitt bare skylder omtrent halvparten. I Norge har långivere plikt til å opplyse om **effektiv rente**, og det er det tallet du skal sammenlikne.`] },
      D`### Overslag avslører det meste
      Når et tall virker rart, holder det ofte med et grovt overslag. Rund av til tall du kan regne med i hodet, og se om størrelsen stemmer.`,
      { eks: D`Noen påstår at alle menneskene på jorda kunne fått plass på Hinnøya, den største øya langs norskekysten, hvis de sto tett. Øya er omtrent 2200 km². Kan det stemme?`, los: [
        D`Det var omtrent 8,2 milliarder mennesker på jorda i 2025. La oss si at fire kan stå på en kvadratmeter. Det er tett, men mulig.`,
        D`De trenger $\frac{8,2\cdot 10^9}{4}\approx 2,1\cdot 10^9$ m².`,
        D`1 km² er $10^6$ m², så det blir omtrent $2,1\cdot 10^3=2100$ km².`,
        D`Påstanden stemmer så vidt, hvis vi ser bort fra fjell, vann og hvordan de skulle kommet seg dit. Svaret avhenger av antakelsen om fire per kvadratmeter, så den må stå der.`] },
      { feil: D`Grafen viser at issalg og drukningsulykker øker samtidig. Altså er is farlig.`, rett: D`At to størrelser følger hverandre, kalles **korrelasjon**. Det betyr ikke at den ene er årsak til den andre. Her er varmt vær en felles årsak: Da spiser folk is, og da bader de.` },
      { tenk: D`En butikk setter først prisen opp med 25 % og reklamerer så med «25 % avslag på alt». Hva er den virkelige rabatten sammenliknet med den opprinnelige prisen?`, svar: D`$1,25\cdot 0,75=0,9375$. Rabatten er bare 6,25 %.` }
    ], oppg: [
      { grad: 1, sp: D`På en strømregning står det: «Forbruk 1240 kWh. Pris 1,15 kr per kWh. Fastledd 129 kr.» Regn ut hva du skal betale. Hva ble prisen per kWh når fastleddet regnes med?`, svar: D`$1240\cdot 1,15+129=1555$ kr. $\frac{1555}{1240}\approx 1,25$ kr per kWh.` },
      { grad: 1, sp: D`Butikk A har «Kjøp 3, betal for 2». Butikk B har 30 % på alt. Du skal ha tre like varer. Hvor er det billigst? Hva hvis du bare trenger én?`, svar: D`A gir $\frac{1}{3}\approx 33$ % rabatt og er billigst for tre. Trenger du bare én, er B billigst.` },
      { grad: 2, sp: D`«Antallet innbrudd i bygda økte med 200 %!» Det var 1 innbrudd i fjor. Hvor mange var det i år? Hvorfor er prosenttallet lite egnet her?`, svar: D`$1\cdot 3=3$ innbrudd. Når tallene er så små, kan tilfeldigheter gi enorme prosenter. Det er mer ærlig å skrive «fra ett til tre».` },
      { grad: 2, sp: D`«Fri bruk for bare 99 kr i måneden!» Med liten skrift: «Gjelder de tre første månedene. Deretter 299 kr. 12 måneders binding.» Hva betaler du minst til sammen, og hva er prisen per måned i snitt?`, svar: D`$3\cdot 99+9\cdot 299=2988$ kr, altså 249 kr per måned.` },
      { grad: 3, sp: D`«Vi har kuttet utslippene med 10 % hvert år i fem år, altså halvert dem.» Regn etter.`, svar: D`$0,9^5\approx 0,59$. Utslippene er kuttet med ca. 41 %, ikke 50 %.` },
      { grad: 3, sp: D`«Hos oss tjener de ansatte i snitt 700 000 kr.» I bedriften er det ni ansatte med 520 000 kr og en sjef. Hva tjener sjefen? Hva er medianen, og hvilket tall ville du brukt i en stillingsannonse?`, svar: D`$10\cdot 700\,000-9\cdot 520\,000=2\,320\,000$ kr. Medianen er 520 000 kr, og den forteller hva en vanlig ansatt tjener.` },
      { grad: 3, sp: D`«Hjertet ditt slår rundt tre milliarder ganger i løpet av livet.» Kan det stemme? Skriv ned hva du antar.`, linjer: 3, svar: D`Med 70 slag i minuttet i 80 år: $70\cdot 60\cdot 24\cdot 365\cdot 80\approx 2,9\cdot 10^9$. Ja, det stemmer bra.` },
      { grad: 4, sp: D`En tekst sier at en by «vokser eksponentielt». Folketallet har vært 40 000, 41 200, 42 400 og 43 600 de siste fire årene. Har teksten rett? Hva ville tallene vært med eksponentiell vekst fra de to første?`, svar: D`Nei, det øker med 1200 hvert år, altså lineært. Vekstfaktoren 1,03 ville gitt 42 436 og 43 709. Forskjellen er liten i starten, men vokser.` },
      { grad: 4, sp: abc(D`En tekst sier: «Isbreen er 1200 meter lang. Forskerne har to modeller. I den ene blir den 15 meter kortere hvert år. I den andre blir den 1,5 % kortere hvert år.»`, D`Sett opp begge modellene.`, D`Når er breen halvert i hver av dem?`, D`Hva gir de etter 100 år? Kommenter.`), linjer: 5, svar: svar(D`$A(x)=1200-15x$ og $B(x)=1200\cdot 0,985^x$`, D`A: 40 år. B: $\frac{\lg 0,5}{\lg 0,985}\approx 46$ år.`, D`$A(100)=-300$, som er umulig. $B(100)\approx 265$ m. De er nesten like i starten, men helt forskjellige på lang sikt.`) },
      { grad: 5, sp: D`En avis skriver: «Skole B er best. Der består 79 % av elevene, mot 66 % ved skole A.» Her er tallene bak: Ved A bestod 18 av 20 på realfag og 48 av 80 på andre fag. Ved B bestod 68 av 80 på realfag og 11 av 20 på andre fag. Regn ut prosenten for hver gruppe. Hva oppdager du, og hvordan er det mulig?`, linjer: 5, svar: D`A: 90 % og 60 %. B: 85 % og 55 %. A er best i *begge* grupper, men dårligst totalt. Grunnen er at B har mange flere i gruppen der de fleste består. Dette kalles Simpsons paradoks.` }
    ] },
  { navn: "Test deg selv", km: "KM12757 KM12762 KM12760", inn: [
      D`I oppgaver om modellering er det sjelden ett riktig svar. To elever kan velge forskjellige modeller og begge få full uttelling, hvis de begrunner godt. Omvendt kan en elev med riktig formel miste mange poeng ved ikke å forklare noe. Bruk listen når du er ferdig med en oppgave:`,
      { tab: [["Spørsmål", "Hvis nei"], ["Har jeg skrevet hva variablene betyr, med enhet?", D`Skriv det først, for eksempel «$x$ er antall år etter 2010»`], ["Har jeg begrunnet valget av funksjonstype?", "Vis til mønsteret i tallene og til situasjonen"], ["Har jeg kontrollert modellen mot minst én måling?", "Regn ut avviket"], ["Har jeg sagt hvor modellen gjelder?", "Skriv hva som skjer langt utenfor målingene"], ["Har jeg svart med en hel setning?", "Gå tilbake til det oppgaven spurte om"]], t: "Sjekkliste for modellering" },
      { eks: D`En te avkjøles i et rom på 20 °C. Temperaturen er 85, 69, 57,5 og 48,3 °C etter 0, 5, 10 og 15 minutter. **a)** Vis at temperaturen ikke er lineær. **b)** Undersøk forskjellen mellom teen og rommet, og lag en modell. **c)** Når er teen 40 grader? Vurder modellen.`, navn: "Å finne modellen selv", los: [
        D`**a)** På de tre periodene synker den med 16, 11,5 og 9,2 grader. Endringen er ikke den samme, så modellen er ikke lineær.`,
        D`**b)** Forskjellen er 65, 49, 37,5 og 28,3. Forholdene er $\frac{49}{65}\approx 0,754$, $\frac{37,5}{49}\approx 0,765$ og $\frac{28,3}{37,5}\approx 0,755$. De er nesten like, altså eksponentiell.`,
        D`Vekstfaktoren for 5 minutter er omtrent 0,758, og per minutt $0,758^{\frac{1}{5}}\approx 0,946$. Modellen blir $T(t)=20+65\cdot 0,946^t$.`,
        D`**c)** $65\cdot 0,946^t=20$ gir $t=\frac{\lg\frac{20}{65}}{\lg 0,946}\approx 21$ minutter.`,
        D`Modellen har asymptoten $y=20$, som er romtemperaturen. Den er derfor rimelig også lenge etter målingene, så lenge rommet holder samme temperatur og ingen rører i koppen.`] },
      { f: graf({ x: [0, 60], y: [0, 100], steg: 10, stegY: 20, h: 240, xnavn: "min", ynavn: "°C", f: [{ f: t => 20 + 65 * .946 ** t, navn: "T", navnX: 28, ved: 1 }, { f: () => 20, stiplet: true, farge: "graa" }], punkt: [[0, 85], [5, 69], [10, 57.5], [15, 48.3]].map(([x, y]) => ({ x, y, farge: "gronn" })) }, M => tx(M.X(12), M.Y(20) + 19, "romtemperatur", { f: "graa", s: 14.5 })), t: "Målingene og modellen. Kurven nærmer seg romtemperaturen." },
      { eks: D`Et skiutstyrsfirma selger 400 par ski i året til 3000 kr. En analyse sier at de mister 20 kunder for hver hundrelapp prisen settes opp. Finn inntekten som funksjon av prisen $p$, og bestem prisen som gir størst inntekt.`, navn: "Modell fra tekst til svar", los: [
        D`Antall solgte er en lineær funksjon av prisen. Stigningstallet er $\frac{-20}{100}=-0,2$, og grafen går gjennom $(3000, 400)$.`,
        D`$400=-0,2\cdot 3000+b$ gir $b=1000$. Altså $A(p)=1000-0,2p$. Den er null når $p=5000$, så $0\leq p\leq 5000$.`,
        D`Inntekten er pris ganger antall: $I(p)=p(1000-0,2p)=1000p-0,2p^2$.`,
        D`$I'(p)=1000-0,4p=0$ gir $p=2500$. Prisen bør altså settes **ned**, og inntekten blir $I(2500)=1\,250\,000$ kr mot 1 200 000 kr i dag.`,
        D`Men firmaet har også utgifter per par. Det tjener ikke nødvendigvis mer på å selge flere til lavere pris. Modellen svarer på spørsmålet om inntekt, ikke om overskudd.`] },
      D`Den siste setningen i hvert av eksemplene er like viktig som regningen. Der forteller vi hva modellen har tatt for gitt. En grei måte å finne slike antakelser på er å spørre: «Hva måtte være annerledes for at svaret skulle bli helt galt?» For teen er det temperaturen i rommet. For skiene er det kostnaden per par, og om kundene virkelig oppfører seg slik analysen sier.

      Tenk også over hvor mange siffer det er rimelig å ta med. Et svar som 21,23 minutter for en kopp te later som om vi vet mer enn vi gjør. «Omtrent 21 minutter» er både ærligere og lettere å bruke. Behold mange siffer mens du regner, men få når du svarer.

      Sammenlikner du to modeller, holder det ikke å vise til den høyeste $R^2$-verdien. Se på avvikene, og tenk på hva som skjer langt fram i tid. Blir verdien negativ? Går den over et naturlig tak? Slike spørsmål avgjør ofte valget, og de viser at du bruker sunn fornuft sammen med matematikken.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Et bad tar 180 L. Det renner inn 12 L per minutt, og det er 24 L der fra før. Sett opp en funksjon for vannmengden, med definisjonsmengde.`, svar: D`$V(t)=12t+24$. Fullt når $t=13$, så $D_V=[0, 13]$ (minutter).` },
      { grad: 1, sp: UTEN + D`Oppslutningen om et parti gikk fra 20 % til 24 %. Hvor stor er økningen i prosentpoeng og i prosent?`, svar: D`4 prosentpoeng, og $\frac{4}{20}=20$ %.` },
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
      D`Deler vi sinus på cosinus, forkortes hypotenusen bort: $\frac{\sin v}{\cos v}=\tan v$. Tangens er altså stigningstallet til en linje som danner vinkelen $v$ med $x$-aksen. Skiltet «12 %» foran en bratt bakke betyr at tangens til bakkens vinkel er 0,12.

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
        D`Motstående og hosliggende gir tangens: $\tan v=\frac{146,6}{115,15}\approx 1,2731$.`,
        D`$v=\tan^{-1}(1,2731)\approx 51,9°$`] },
      { feil: D`$\sin 30°=-0,988$ på kalkulatoren.`, rett: D`Da er den stilt inn på **radianer**, en annen måte å måle vinkler på. Bytt til grader (DEG eller °). Test alltid med $\sin 30°$, som skal bli 0,5.` },
      { tenk: D`$\sin 35°$ og $\cos 55°$ er nøyaktig like. Bruk trekanten øverst til å forklare hvorfor. Hva er $\cos 20°$ uttrykt med sinus?`, svar: D`Kateten som er motstående til 35°, er hosliggende til den andre spisse vinkelen, 55°. Derfor er $\sin v=\cos(90°-v)$, og $\cos 20°=\sin 70°$.` }
    ], oppg: [
      { grad: 2, sp: D`Hvor stor er vinkelen mellom linja $y=2x$ og $x$-aksen? Og mellom $y=\frac{1}{2}x$ og $x$-aksen? Legg dem sammen. Er svaret tilfeldig?`, svar: D`$\tan v=2$ gir $63,4°$, og $\tan v=0,5$ gir $26,6°$. Summen er 90°, og det er ikke tilfeldig: I en rettvinklet trekant med katetene 1 og 2 er de to spisse vinklene nettopp disse, for motstående og hosliggende katet bytter plass.` },
      { grad: 4, sp: D`Preikestolen ligger 604 m over Lysefjorden. Fra en båt ser du kanten under vinkelen 38°. Etter å ha kjørt rett mot fjellet er vinkelen 52°. Hvor langt har båten kjørt?`, svar: D`$\frac{604}{\tan 38°}-\frac{604}{\tan 52°}\approx 773-472=301$ m` },
      { grad: 5, sp: D`Vis at arealet av en likebeint trekant med to sider på $s$ og toppvinkel $2v$ er $s^2\cdot\sin v\cdot\cos v$.`, linjer: 4, svar: D`Høyden deler trekanten i to med vinkelen $v$ på toppen. Høyden er $s\cos v$ og halve grunnlinja $s\sin v$. Arealet er $\frac{1}{2}\cdot 2s\sin v\cdot s\cos v$.` }
    ] },
  { navn: "Enhetssirkelen og stumpe vinkler", ferd: ["m11-enhetssirkel"], antall: 0, inn: [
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
      { eks: D`Finn alle vinkler mellom 0° og 180° som passer: **a)** $\;\sin v=0,8$ $\quad$ **b)** $\;\cos v=-0,3$`, los: [
        D`**a)** Kalkulatoren gir $v=\sin^{-1}(0,8)\approx 53,1°$. Men to punkter på halvsirkelen har høyden 0,8. Det andre er speilbildet: $180°-53,1°=126,9°$. Det er **to** løsninger.`,
        D`**b)** $v=\cos^{-1}(-0,3)\approx 107,5°$. Bare ett punkt på halvsirkelen har førstekoordinat $-0,3$, så det er **én** løsning.`,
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
      { grad: 1, sp: D`Er tallet positivt eller negativt? Svar uten kalkulator. $\sin 100°$, $\cos 100°$, $\tan 100°$, $\cos 10°$.`, svar: D`Positivt, negativt, negativt, positivt.` },
      { grad: 1, sp: D`Finnes det en annen vinkel mellom 0° og 180° med samme sinus som denne? a) 25° b) 160° c) 90°`, svar: D`**a)** 155° **b)** 20° **c)** Nei` },
      { grad: 1, sp: D`Punktet på enhetssirkelen som hører til 35°, er omtrent $(0,82; 0,57)$. Hvilket punkt hører til 145°? Hva er $\sin 145°$ og $\cos 145°$?`, svar: D`$(-0,82; 0,57)$. $\sin 145°\approx 0,57$ og $\cos 145°\approx -0,82$.` },
      { grad: 2, sp: D`$\cos 65°\approx 0,423$ og $\sin 65°\approx 0,906$. Finn $\sin 115°$, $\cos 115°$ og $\sin 25°$ uten kalkulator.`, svar: D`$\sin 115°\approx 0,906$, $\cos 115°\approx -0,423$ og $\sin 25°=\cos 65°\approx 0,423$.` },
      { grad: 2, sp: D`Finn alle vinkler mellom 0° og 180°: a) $\sin v=0,55$ b) $\cos v=0,55$ c) $\sin v=1$ d) $\cos v=-0,9$`, svar: D`**a)** $33,4°$ og $146,6°$ **b)** $56,6°$ **c)** $90°$ **d)** $154,2°$` },
      { grad: 2, sp: D`Skriv tallene fra minst til størst uten kalkulator: $\cos 160°$, $\sin 160°$, $\cos 90°$, $\sin 80°$, $\cos 100°$.`, svar: D`$\cos 160°$, $\cos 100°$, $\cos 90°$, $\sin 160°$, $\sin 80°$` },
      { grad: 3, sp: D`En bom er 3,2 m lang og festet til en stolpe 1,0 m over bakken. Den ligger vannrett mot høyre og dreies så 125° mot klokka. Hvor høyt over bakken er tuppen? Hvor langt til siden for stolpen er den, og på hvilken side?`, svar: D`$1,0+3,2\sin 125°\approx 3,6$ m over bakken. $3,2\cos 125°\approx -1,8$, altså 1,8 m til venstre.` },
      { grad: 3, sp: D`To sider i en trekant er 10 cm og 12 cm, og vinkelen mellom dem er 130°. Tegn trekanten med 12-siden som grunnlinje. Finn høyden og så arealet.`, svar: D`$h=10\sin 130°\approx 7,66$ cm. Arealet er $\frac{12\cdot 7,66}{2}\approx 46,0$ cm².` },
      { grad: 3, sp: D`Punktet $P$ ligger på øvre halvdel av enhetssirkelen og har førstekoordinat $-0,6$. Finn andrekoordinaten uten kalkulator, og så vinkelen med.`, svar: D`$\sqrt{1-0,36}=0,8$. Vinkelen er $\cos^{-1}(-0,6)\approx 126,9°$.` },
      { grad: 4, sp: D`$v$ er en vinkel i en trekant, og $\cos v=-\frac{5}{13}$. Finn $\sin v$ og $\tan v$ eksakt.`, svar: D`$\sin v=\sqrt{1-\frac{25}{169}}=\frac{12}{13}$ (positiv) og $\tan v=-\frac{12}{5}$.` },
      { grad: 4, sp: D`Linja $y=-2x$ danner en vinkel mellom 0° og 180° med den positive $x$-aksen. Kalkulatoren gir $\tan^{-1}(-2)\approx -63,4°$. Hva er vinkelen, og hvorfor må du rette på svaret?`, svar: D`$180°-63,4°=116,6°$. Kalkulatoren måler *med* klokka når tallet er negativt. En linje går begge veier, så å legge til 180° gir samme linje.` },
      { grad: 5, sp: D`Vis at $1+(\tan v)^2=\frac{1}{(\cos v)^2}$ når $\cos v\neq 0$.`, svar: D`$1+\frac{(\sin v)^2}{(\cos v)^2}=\frac{(\cos v)^2+(\sin v)^2}{(\cos v)^2}=\frac{1}{(\cos v)^2}$` },
      { grad: 5, sp: D`Vis at $(\sin v+\cos v)^2=1+2\sin v\cdot\cos v$. Bruk det til å finne $\sin v\cdot\cos v$ når $\sin v+\cos v=1,2$.`, svar: D`Første kvadratsetning og $(\sin v)^2+(\cos v)^2=1$. $1,44=1+2\sin v\cdot\cos v$ gir $0,22$.` },
      { grad: 5, sp: D`Løs likningen $2(\sin v)^2+3\cos v=3$ for vinkler fra 0° til 180°. Tips: Bytt ut $(\sin v)^2$ med $1-(\cos v)^2$.`, svar: D`Med $u=\cos v$: $2u^2-3u+1=0$, så $u=1$ eller $u=\frac{1}{2}$. Det gir $v=0°$ eller $v=60°$.` }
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
      { eks: D`Finn eksakte verdier: **a)** $\;\sin 120°$ $\quad$ **b)** $\;\cos 135°$ $\quad$ **c)** $\;\tan 150°$`, los: [
        D`**a)** $120°=180°-60°$, så $\sin 120°=\sin 60°=\frac{\sqrt{3}}{2}$.`,
        D`**b)** $135°=180°-45°$, så $\cos 135°=-\cos 45°=-\frac{\sqrt{2}}{2}$.`,
        D`**c)** $\tan 150°=\frac{\sin 150°}{\cos 150°}$ $=\frac{1}{2}:\left(-\frac{\sqrt{3}}{2}\right)$ $=-\frac{1}{\sqrt{3}}=-\frac{\sqrt{3}}{3}$.`] },
      { eks: D`I en rettvinklet trekant er en vinkel 30° og den hosliggende kateten 12. Finn de andre sidene eksakt.`, los: [
        D`Motstående katet: $x=12\cdot\tan 30°=12\cdot\frac{\sqrt{3}}{3}=4\sqrt{3}$.`,
        D`Hypotenusen er dobbelt så lang som den korteste kateten i en 30°-60°-90°-trekant: $8\sqrt{3}$.`,
        D`Kontroll: $(4\sqrt{3})^2+12^2=48+144=192$, og $(8\sqrt{3})^2=64\cdot 3=192$.`] },
      { feil: D`$\frac{1}{2}+\frac{\sqrt{3}}{2}\approx 1,37$ er det eksakte svaret.`, rett: D`Tegnet $\approx$ avslører at det er en tilnærming. Det eksakte svaret er $\frac{1+\sqrt{3}}{2}$. Når en oppgave ber om eksakt verdi, skal røttene stå.` },
      { eks: D`Løs likningene for $0°\leq v\leq 180°$: **a)** $\;2\sin v-\sqrt{3}=0$ $\quad$ **b)** $\;2(\cos v)^2-\cos v-1=0$`, los: [
        D`**a)** $\sin v=\frac{\sqrt{3}}{2}$. Fra tabellen er $v=60°$, og speilbildet er $v=120°$.`,
        D`**b)** Dette er en andregradslikning i forkledning. Sett $u=\cos v$: $2u^2-u-1=0$ gir $u=\frac{1\pm\sqrt{1+8}}{4}$, altså $u=1$ eller $u=-\frac{1}{2}$.`,
        D`$\cos v=1$ gir $v=0°$. $\cos v=-\frac{1}{2}$ gir $v=180°-60°=120°$.`] },
      D`Hvorfor bry seg om eksakte verdier når vi har kalkulator? For det første viser de mønstre som desimaltall skjuler. Får vi 0,4330127 som svar, er det lite å lære av det. Skriver vi $\frac{\sqrt{3}}{4}$, ser vi at det er arealet av en likesidet trekant med side 1. For det andre samler avrundinger seg opp når vi regner videre. Den som regner eksakt helt til slutten, får det riktige svaret.`,
      { visste: D`Flere vinkler har eksakte verdier, men de er styggere. For eksempel er $\sin 15°=\frac{\sqrt{6}-\sqrt{2}}{4}$ og $\sin 18°=\frac{\sqrt{5}-1}{4}$. Astronomen Ptolemaios i Alexandria brukte slike verdier for nesten 1900 år siden til å lage en tabell for hver halve grad. Den viste lengden av korder i en sirkel, som er sinus i en litt annen drakt. Boka tabellen sto i, ble brukt i over tusen år. En kalkulator har ingen slik tabell. Den regner ut sinus på nytt hver gang, med noen få enkle regnestykker.` },
      D`En vanlig felle er å blande 30° og 60°. Da hjelper det å tenke på størrelsen. $\frac{1}{2}=0,5$ er mindre enn $\frac{\sqrt{3}}{2}\approx 0,87$. Sinus er høyden på enhetssirkelen, og 60° ligger høyere enn 30°. Da må $\sin 60°$ være den største av de to.`,
      { tenk: D`Vis at arealet av en likesidet trekant med side $s$ er $\frac{\sqrt{3}}{4}s^2$.`, svar: D`Høyden er $s\cdot\sin 60°=\frac{\sqrt{3}}{2}s$. Arealet er $\frac{1}{2}\cdot s\cdot\frac{\sqrt{3}}{2}s=\frac{\sqrt{3}}{4}s^2$.` }
    ], oppg: [
      { grad: 3, sp: D`Regn ut eksakt: $(\sin 45°)^2+\cos 60°\cdot\tan 45°$.`, svar: D`$\frac{1}{2}+\frac{1}{2}\cdot 1=1$` },
      { grad: 4, sp: D`En regulær sekskant har side 6 cm. Finn arealet eksakt. Tips: Den består av likesidede trekanter.`, svar: D`Seks trekanter med areal $\frac{\sqrt{3}}{4}\cdot 36=9\sqrt{3}$. Til sammen $54\sqrt{3}$ cm².` },
      { grad: 5, sp: D`Finn alle $v$ mellom 0° og 180° slik at $\sin v=\cos v$, og alle slik at $\sin v=-\cos v$. Begrunn med enhetssirkelen.`, svar: D`Koordinatene er like på linja $y=x$: $v=45°$. De er motsatte på linja $y=-x$: $v=135°$.` }
    ] },
  { navn: "Arealsetningen og sinussetningen", ferd: ["m11-sinussetningen"], antall: 1, inn: [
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
      D`Setningen passer med noe du kan se på en figur: Den lengste siden ligger alltid overfor den største vinkelen. For å bruke den trenger du et **par**: en side og vinkelen rett overfor. I tillegg må du vite én ting til. Husk at vinkelsummen er 180°. Kjenner du to vinkler, kjenner du alle tre.`,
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
      { tenk: D`Når får vi aldri to løsninger? Prøv samme oppgave med $a=9$ i stedet for 5,5.`, svar: D`$\sin B\approx 0,510$ gir $30,7°$ eller $149,3°$. Men $35°+149,3°>180°$, så bare den spisse passer. Er siden overfor den kjente vinkelen lengst av de to, finnes det alltid bare én trekant. Er den for kort, finnes det ingen: $a=4$ gir $\sin B\approx 1,15$, og sinus kan ikke bli større enn 1.` }
    ], oppg: [
      { grad: 1, sp: D`I trekant $ABC$ er $A=64°$, $b=7$ og $c=12$. Finn arealet.`, svar: D`$\frac{1}{2}\cdot 7\cdot 12\cdot\sin 64°\approx 37,7$` },
      { grad: 2, sp: D`I trekant $ABC$ er $c=10$, $A=40°$ og $B=75°$. Finn $a$ og arealet.`, svar: D`$C=65°$. $a=\frac{10\sin 40°}{\sin 65°}\approx 7,09$. $T=\frac{1}{2}\cdot 7,09\cdot 10\cdot\sin 75°\approx 34,3$.` },
      { grad: 3, sp: D`I trekant $ABC$ er $A=42°$, $b=10$ og $a=7$. Vis at det finnes to slike trekanter, og finn $c$ i begge.`, svar: D`$\sin B\approx 0,956$ gir $B\approx 72,9°$ eller $107,1°$. Da er $C\approx 65,1°$ eller $30,9°$, og $c=\frac{7\sin C}{\sin 42°}\approx 9,5$ eller $5,4$.` },
      { grad: 4, sp: D`Vinklene i en trekant er 45°, 60° og 75°, og den korteste siden er 6 cm. Finn den mellomste siden eksakt, og finn arealet med én desimal.`, svar: D`Den korteste siden ligger overfor 45°, og den mellomste overfor 60°: $\frac{6\sin 60°}{\sin 45°}=\frac{6\sqrt{3}}{\sqrt{2}}=3\sqrt{6}\approx 7,35$ cm. Vinkelen mellom dem er 75°: $T=\frac{1}{2}\cdot 6\cdot 3\sqrt{6}\cdot\sin 75°\approx 21,3$ cm².` },
      { grad: 4, sp: D`En trekant har arealet 27, og to av sidene er 6 og 15. Hvilke vinkler kan det være mellom dem? Hva er det største arealet en trekant med disse to sidene kan ha?`, svar: D`$\frac{1}{2}\cdot 6\cdot 15\cdot\sin v=27$ gir $\sin v=0,6$, altså $36,9°$ eller $143,1°$. Størst areal er 45, når vinkelen er 90°.` },
      { grad: 5, sp: D`Vis at arealet av en trekant også kan skrives $T=\frac{a^2\sin B\sin C}{2\sin A}$.`, linjer: 4, svar: D`$T=\frac{1}{2}ab\sin C$, og sinussetningen gir $b=\frac{a\sin B}{\sin A}$. Sett inn.` }
    ] },
  { navn: "Cosinussetningen", ferd: ["m11-cosinussetningen"], antall: 1, inn: [
      D`To veier går ut fra et kryss med 40° mellom seg. Den ene er 5 km, den andre 8 km. Hvor langt er det mellom endene? Vi kjenner to sider og vinkelen mellom dem, men vi har ikke noe *par* av side og motstående vinkel. Sinussetningen er til ingen hjelp. Pytagoras gjelder bare når vinkelen er 90°. Vi trenger noe mer.

      Igjen trekker vi høyden. Den deler grunnlinja $c$ i to stykker, $x$ og $c-x$.`,
      { f: geo({ p: { ...trek(50, 5.2, 7), N: [5.2 * C(50), 0] }, flate: [["ANC", "bla", .16], ["NBC", "gul", .25]], l: [["AN", "x"], ["NB", "c − x"], ["BC", "a"], ["AC", "b"], ["CN", "h", { stiplet: true, ved: 1, f: "rod" }]], v: [["BAC", "A", { R: 24 }], ["CNB", "90"]], n: { N: "" }, b: 360, hoy: 260 }), t: D`To rettvinklede trekanter med felles høyde` },
      D`Pytagoras på den gule trekanten gir $a^2=h^2+(c-x)^2$. Pytagoras på den blå gir $h^2=b^2-x^2$. Sett den andre inn i den første og bruk andre kvadratsetning:

      $$a^2=b^2-x^2+c^2-2cx+x^2=b^2+c^2-2cx$$

      Leddene med $x^2$ forsvant. Bare $x$ er igjen, og i den blå trekanten er $\cos A=\frac{x}{b}$, så $x=b\cdot\cos A$. Vi er i mål:`,
      { regel: D`$$a^2=b^2+c^2-2bc\cdot\cos A$$

        Den samme setningen gjelder for de andre sidene. Siden på venstre side ligger alltid rett overfor vinkelen på høyre side.`, navn: "Cosinussetningen" },
      D`Kjenner du igjen begynnelsen? $b^2+c^2$ er Pytagoras. Det siste leddet er en *korreksjon* for at vinkelen ikke er rett. Er $A$ spiss, er $\cos A$ positiv, og $a$ blir kortere enn Pytagoras ville gitt. Er $A$ stump, er $\cos A$ negativ. Da blir korreksjonen et pluss, og $a$ blir lengre. Er $A=90°$, er $\cos A=0$, og vi får Pytagoras tilbake.`,
      { f: F.svg(470, 150, [[55, 0], [90, 150], [125, 320]].map(([v, x0]) => { const X = x => x0 + 14 + x * 13 + (v > 90 ? 34 : 0), Y = y => 118 - y * 13, p = [7 * C(v), 7 * S(v)], a = Math.sqrt(49 + 64 - 112 * C(v)); return `<path d="M${n1(X(0))} ${Y(0)}L${n1(X(8))} ${Y(0)}L${n1(X(p[0]))} ${n1(Y(p[1]))}z" fill="${FARGE.bla}" fill-opacity=".13" stroke="${FARGE.ink}" stroke-width="2.4" stroke-linejoin="round"/>` + F.linje(X(8), Y(0), X(p[0]), Y(p[1]), { f: "rod", b: 3 }) + tx((X(8) + X(p[0])) / 2 + 8, Y(p[1] / 2) - 4, tall(n1(a)), { f: "rod", s: 15, a: "start" }) + tx(X(4), 136, "8", { s: 14 }) + tx(X(p[0] / 2) - (v > 90 ? 10 : 8), Y(p[1] / 2) + (v > 90 ? 14 : 0), "7", { s: 14, a: "end" }) + tx(X(0) + (v > 90 ? 16 : 20), Y(0) - (v > 90 ? 12 : 8), v + "°", { s: 13.5, f: "oransje", a: "start" }); }).join(""), { alt: "Tre trekanter med sider 7 og 8 og økende vinkel", maks: 560 }), t: D`Samme to sider, 7 og 8. Når vinkelen øker, blir den tredje siden lengre.` },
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
      { grad: 1, sp: D`I trekant $ABC$ er $b=7$, $c=10$ og $A=50°$. Finn $a$.`, svar: D`$a^2=149-140\cos 50°\approx 59,0$, så $a\approx 7,7$.` },
      { grad: 2, sp: D`Sidene i en trekant er 6, 8 og 11. Finn den største vinkelen.`, svar: D`$\cos v=\frac{36+64-121}{2\cdot 6\cdot 8}\approx -0,219$, så $v\approx 102,6°$.` },
      { grad: 2, sp: D`I trekant $ABC$ er $a=6$, $b=9$ og $C=60°$. Finn $c$ eksakt.`, svar: D`$c^2=36+81-108\cdot\frac{1}{2}=63$, så $c=\sqrt{63}=3\sqrt{7}$.` },
      { grad: 3, sp: D`Avgjør uten å regne ut vinkler om trekanten med sidene 5, 6 og 8 er spissvinklet, rettvinklet eller stumpvinklet.`, svar: D`$5^2+6^2=61$ og $8^2=64$. Den lengste siden er for lang for en rett vinkel, så $\cos$ er negativ og trekanten er stumpvinklet.` },
      { grad: 3, sp: D`Viserne på en klokke er 12 cm og 8 cm lange. Hvor langt er det mellom spissene når klokka er nøyaktig fire?`, svar: D`Vinkelen er $4\cdot 30°=120°$. $d^2=144+64-192\cos 120°=304$, så $d\approx 17,4$ cm.` },
      { grad: 4, sp: D`Et parallellogram har sidene 6 cm og 9 cm, og den ene vinkelen er 65°. Finn lengden av begge diagonalene.`, svar: D`Vinklene er 65° og 115°. $\sqrt{117-108\cos 65°}\approx 8,4$ cm og $\sqrt{117-108\cos 115°}\approx 12,8$ cm.` },
      { grad: 5, sp: D`I en trekant er $a^2=b^2+c^2+bc$. Finn $\angle A$. Hva er vinkelen hvis $a^2=b^2+c^2-bc$?`, svar: D`$-2bc\cos A=bc$ gir $\cos A=-\frac{1}{2}$ og $A=120°$. I det andre tilfellet er $\cos A=\frac{1}{2}$ og $A=60°$.` }
    ] },
  { navn: "Hvorfor setningene stemmer", ferd: ["m11-trigbevis"], antall: 1, inn: [
      D`Vi har bevist de tre setningene, men bare for trekanter der høyden faller *inne i* trekanten. Er en vinkel stump, havner høyden utenfor, og da ser figuren annerledes ut. Et bevis som ikke dekker alle tilfeller, er ikke ferdig. Nå tetter vi hullet.`,
      { f: geo({ p: { A: [0, 0], B: [5, 0], C: [5 * C(125), 5 * S(125)], N: [5 * C(125), 0] }, flate: [["ABC", "bla", .14]], l: [["NA", "x", { stiplet: true, f: "graa", tf: "rod" }], ["AB", "c"], ["BC", "a"], ["AC", "b", { ved: -1 }], ["CN", "h", { stiplet: true, f: "rod" }]], v: [["BAC", "A", { R: 22 }], ["CNA", "90"], ["CAN", "180° − A", { R: 34, f: "lilla", rt: 66 }]], n: { N: ["N", 0, 20] }, b: 420, hoy: 270 }), t: D`Når $A$ er stump, faller høyden utenfor trekanten.` },
      D`### Arealsetningen og sinussetningen
      I den rettvinklede trekanten $ANC$ er vinkelen ved $A$ lik $180°-A$. Derfor er $h=b\cdot\sin(180°-A)$. Men fra enhetssirkelen vet vi at $\sin(180°-A)=\sin A$. Altså er $h=b\cdot\sin A$, akkurat som før. Grunnlinja er fortsatt $c$, så arealet er

      $$T=\frac{1}{2}ch=\frac{1}{2}bc\cdot\sin A$$

      Den samme høyden er også katet i den store trekanten $NBC$, der $\sin B=\frac{h}{a}$. Vi får $a\cdot\sin B=b\cdot\sin A$ som før, og sinussetningen følger.

      Er $A=90°$, er $h=b$ og $\sin A=1$, og begge setningene stemmer også da.

      Hva om det er $B$ som er stump? Da havner $N$ på den andre siden, til høyre for $B$. Nå er det $B$ som får vinkelen $180°-B$ i den lille trekanten, og $\sin B=\sin(180°-B)=\frac{h}{a}$. Trekant $ANC$ er rettvinklet som før, så $h=b\cdot\sin A$. Igjen er $a\cdot\sin B=b\cdot\sin A$. Er det $C$ som er stump, faller høyden inne i trekanten, og det første beviset holder. Da er alle tilfellene dekket.`,
      { eks: D`Bevis cosinussetningen når $A$ er stump.`, navn: "Cosinussetningen for stumpe vinkler", los: [
        D`Kall avstanden fra $N$ til $A$ for $x$. Nå er $NB=c+x$, ikke $c-x$, for høyden står utenfor.`,
        D`Pytagoras på $NBC$: $a^2=h^2+(c+x)^2$. Pytagoras på $ANC$: $h^2=b^2-x^2$.`,
        D`Sett inn: $a^2=b^2-x^2+c^2+2cx+x^2=b^2+c^2+2cx$.`,
        D`I trekant $ANC$ er $x=b\cdot\cos(180°-A)$. Fra enhetssirkelen er $\cos(180°-A)=-\cos A$, så $x=-b\cdot\cos A$.`,
        D`Dermed er $a^2=b^2+c^2+2c\cdot(-b\cos A)=b^2+c^2-2bc\cdot\cos A$. To fortegn har byttet, og resultatet er det samme.`,
        D`Er det $B$ som er stump, er $NB=x-c$ i stedet for $c-x$. Men $(x-c)^2=(c-x)^2$, så det første beviset kan stå som det er. Er $A=90°$, er $\cos A=0$, og vi får Pytagoras.`] },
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
      { grad: 1, sp: D`I trekant $ABC$ er $A=150°$ og $b=10$. Høyden fra $C$ treffer forlengelsen av $AB$ i $N$. Hvor lang er høyden, og hvor langt er det fra $N$ til $A$?`, svar: D`$h=10\sin 150°=5$ og $NA=10\cos 30°\approx 8,66$.` },
      { grad: 2, sp: D`I trekant $ABC$ er $A=120°$, $b=6$ og $c=10$. Høyden fra $C$ treffer forlengelsen av $AB$ i $N$. Bruk Pytagoras på trekant $NBC$ til å finne $a$. Kontroller med cosinussetningen.`, linjer: 4, svar: D`$NA=6\cos 60°=3$ og $h=6\sin 60°=3\sqrt{3}$. $NB=10+3=13$, så $a^2=13^2+27=196$ og $a=14$. Kontroll: $36+100-2\cdot 6\cdot 10\cdot\left(-\frac{1}{2}\right)=196$.` },
      { grad: 3, sp: D`Bruk cosinussetningen til å vise at alle vinklene i en likesidet trekant er 60°.`, svar: D`$\cos A=\frac{s^2+s^2-s^2}{2s^2}=\frac{1}{2}$, så $A=60°$. Det samme gjelder de to andre.` },
      { grad: 4, sp: D`Bruk sinussetningen til å vise at hvis to vinkler i en trekant er like store, så er sidene overfor dem like lange.`, svar: D`Er $A=B$, er $\sin A=\sin B$. $\frac{a}{\sin A}=\frac{b}{\sin B}$ gir da $a=b$.` },
      { grad: 5, sp: D`I et parallellogram med sidene $a$ og $b$ er diagonalene $d$ og $e$. Vis at $d^2+e^2=2a^2+2b^2$.`, linjer: 6, svar: D`Vinklene er $v$ og $180°-v$. $d^2=a^2+b^2-2ab\cos v$ og $e^2=a^2+b^2$ $-2ab\cos(180°-v)$ $=a^2+b^2+2ab\cos v$. Legg sammen.` }
    ] },
  { navn: "Sammensatte problemer", ferd: ["m11-trigproblem"], inn: [
      D`I virkeligheten står det ikke hvilken setning du skal bruke. Du må selv finne trekantene. Den viktigste vanen er å tegne en figur og skrive på alt du vet. Så spør du: Finnes det en trekant der jeg kjenner **tre** ting, og minst én av dem er en side? Da kan den løses, og svaret gir ofte det som mangler i neste trekant.`,
      { regel: D`1. Tegn figur og skriv på alle mål.
        2. Finn en trekant der du kjenner nok. Løs den.
        3. Bruk det nye målet i neste trekant.
        4. Behold mange desimaler underveis. Rund av til slutt.
        5. Kontroller: Ligger den lengste siden overfor den største vinkelen?`, navn: "Strategi" },
      { eks: D`Du ser en fjelltopp $T$ under vinkelen 22°. Du går 250 m rett mot fjellet på flat mark og ser toppen under vinkelen 35°. Hvor høyt over deg er toppen?`, los: [
        { t: D`Tegn figur, og merk av alt du vet. Fjellet er 250 m nærmere i $B$ enn i $A$.`, f: geo({ p: { A: [0, 0], B: [250, 0], N: [591, 0], T: [591, 238.8] }, flate: [["ABT", "bla", .16], ["BNT", "gul", .2]], l: [["AB", "250 m"], ["BN"], ["NT", "h"], ["AT"], ["BT"]], v: [["BAT", "22°", { R: 46 }], ["NBT", "35°", { R: 34 }], ["BNT", "90"]], n: { N: "" }, b: 440, hoy: 230 }) },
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
        D`Kontroll: Sidene som ligger overfor hverandre, er omtrent like lange, i snitt 37,5 m og 29 m. Et rektangel med de målene er $37,5\cdot 29\approx 1090$ m². Tomta er litt skjev og derfor litt mindre, så svaret er rimelig.`] },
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
      { eks: D`Trekant $ABC$ har $AB=10$, $AC=8$ og $BC=7$. **a)** Finn den største vinkelen. **b)** Finn arealet. **c)** Finn høyden fra $C$. **d)** Halveringslinja til vinkel $C$ treffer $AB$ i $D$. Bruk sinussetningen til å vise at $\frac{AD}{DB}=\frac{8}{7}$.`, navn: "Mye ut av én trekant", los: [
        D`**a)** Den ligger overfor $AB$: $\cos C=\frac{8^2+7^2-10^2}{2\cdot 8\cdot 7}=\frac{13}{112}\approx 0,116$, så $C\approx 83,3°$. Trekanten er spissvinklet.`,
        D`**b)** $T=\frac{1}{2}\cdot 8\cdot 7\cdot\sin 83,3°\approx 27,8$.`,
        D`**c)** Arealet er også $\frac{1}{2}\cdot 10\cdot h$. Da er $h=\frac{2\cdot 27,8}{10}\approx 5,56$.`,
        D`**d)** La vinkelen $ADC$ være $u$. Vinkelen $BDC$ er da $180°-u$, og de har samme sinus. I trekant $ADC$ er $\frac{AD}{\sin\frac{C}{2}}=\frac{8}{\sin u}$, og i trekant $BDC$ er $\frac{DB}{\sin\frac{C}{2}}=\frac{7}{\sin u}$.`,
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
    D`Alle bevisene starter med å trekke en høyde og skrive den på to måter.`] },
{ navn: "Bevis og logikk", laer: [
    "Bruke tegnene for implikasjon og ekvivalens, og vite hva de lover",
    "Avkrefte en påstand med et moteksempel",
    "Bevise påstander om tall ved å regne med bokstaver",
    "Forstå og lage bevis i geometri",
    "Følge et bevis ved selvmotsigelse, og finne feil i et bevis"],
  inn: [D`I 1742 skrev Christian Goldbach et brev til Leonhard Euler med en påstand som er slik i dagens språk: Hvert partall fra 4 og oppover er summen av to primtall. Prøv selv: $8=3+5$, $20=7+13$, $100=47+53$. Datamaskiner har sjekket alle partall opp til $4\cdot 10^{18}$ (2013), og det har stemt hver eneste gang.

  Likevel vet ingen om påstanden er sann. Det finnes alltid et neste tall som ikke er prøvd. I matematikk holder det ikke at noe stemmer ofte. Vi vil vite at det *må* stemme, og hvorfor. Det er det et bevis gir oss, og når det først er laget, holder det for alltid.`],
  del: [
  { navn: "Implikasjon og ekvivalens", ferd: ["m11-logikk"], antall: 1, inn: [
      D`Et bevis er en kjede av slutninger. For å bygge en slik kjede må vi være nøye med hva som følger av hva. Vi starter med **utsagn**: setninger som er enten sanne eller usanne. «7 er et primtall» er et utsagn. «Er 7 et fint tall?» er det ikke.

      «Hvis et tall er delelig med 10, så er det delelig med 5.» Setningen binder sammen to utsagn. Vi skriver den kort med en pil:`,
      { regel: D`$P\Rightarrow Q$ betyr «hvis $P$ er sann, så er $Q$ sann». Det kalles en **implikasjon**.

        $P\Leftrightarrow Q$ betyr at pila går **begge veier**. Utsagnene er **ekvivalente**: Enten er begge sanne, eller så er begge usanne.`, navn: "Implikasjon og ekvivalens" },
      { f: F.svg(430, 190, `<rect x="6" y="6" width="418" height="178" rx="4" fill="none" stroke="${FARGE.graa}" stroke-width="1.6"/><ellipse cx="215" cy="98" rx="170" ry="80" fill="${FARGE.gul}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="2.4"/><ellipse cx="172" cy="112" rx="92" ry="48" fill="var(--kort)"/><ellipse cx="172" cy="112" rx="92" ry="48" fill="${FARGE.bla}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="2.4"/>` + tx(215, 44, "delelig med 5", { s: 15.5 }) + tx(172, 92, "delelig med 10", { s: 15 }) + tx(148, 118, "20", { s: 16, f: "bla" }) + tx(200, 122, "70", { s: 16, f: "bla" }) + tx(172, 142, "1000", { s: 16, f: "bla" }) + tx(318, 86, "15", { s: 16, f: "oransje" }) + tx(304, 128, "35", { s: 16, f: "oransje" }) + tx(340, 114, "5", { s: 16, f: "oransje" }) + tx(400, 160, "7", { s: 16, f: "graa" }) + tx(34, 36, "12", { s: 16, f: "graa" }), { alt: "Tallene som er delelige med 10, ligger inni dem som er delelige med 5", maks: 480 }), t: D`Alt som ligger i den blå mengden, ligger også i den gule. Det omvendte gjelder ikke: 15 er med i den gule, men ikke i den blå.` },
      D`Figuren viser hva en implikasjon lover, og hva den *ikke* lover. Er tallet delelig med 10, vet vi at det er delelig med 5. Vet vi bare at det er delelig med 5, kan vi ikke si noe om 10. Pila går én vei.

      Vil du vise at en implikasjon er *usann*, trenger du bare ett tilfelle der $P$ er sann og $Q$ er usann. Et slikt tilfelle kalles et **moteksempel**. Tallet 15 er et moteksempel til «hvis et tall er delelig med 5, så er det delelig med 10».`,
      { eks: D`Hvilket tegn skal stå mellom utsagnene, $\Rightarrow$, $\Leftarrow$ eller $\Leftrightarrow$? **a)** $x=3$ og $x^2=9$ $\quad$ **b)** $2x+1=7$ og $x=3$ $\quad$ **c)** $x>2$ og $x>5$`, los: [
        D`**a)** Er $x=3$, er $x^2=9$. Men $x^2=9$ gjelder også for $x=-3$. Pila går bare mot høyre: $x=3\Rightarrow x^2=9$.`,
        D`**b)** Trekk fra 1 og del på 2, så kommer vi fra venstre til høyre. Gang med 2 og legg til 1, så er vi tilbake. Begge veier: $2x+1=7\Leftrightarrow x=3$.`,
        D`**c)** $x=3$ er større enn 2, men ikke større enn 5. Fra venstre går det altså ikke. Er $x>5$, er $x$ i hvert fall større enn 2: $x>2\Leftarrow x>5$.`] },
      D`### Piler når vi løser likninger
      Å løse en likning er å bytte den ut med stadig enklere likninger. Så lenge hvert steg er en ekvivalens, har alle likningene nøyaktig de samme løsningene. Å legge til, trekke fra, og gange eller dele med et tall som ikke er null, kan gjøres om igjen. Derfor er det trygt.

      Å kvadrere begge sider er *ikke* trygt. $a=b$ gir $a^2=b^2$, men $a^2=b^2$ kan også bety at $a=-b$. Da får vi bare en pil mot høyre, og nye, **falske løsninger** kan snike seg inn.`,
      { eks: D`Løs likningen $\sqrt{2x+3}=x$, og vis med piler hva som skjer.`, los: [
        D`Kvadrer: $\sqrt{2x+3}=x\Rightarrow 2x+3=x^2$. Her går pila bare én vei.`,
        D`Resten er ekvivalenser: $2x+3=x^2\Leftrightarrow x^2-2x-3=0\Leftrightarrow (x-3)(x+1)=0\Leftrightarrow x=3\lor x=-1$. Tegnet $\lor$ betyr «eller».`,
        D`Kjeden sier: *Hvis* $x$ er en løsning, er $x$ enten 3 eller $-1$. Den sier ikke at begge er det. Vi må prøve dem.`,
        D`$x=3$: $\sqrt{9}=3$ stemmer. $x=-1$: $\sqrt{1}=1$, og det er ikke $-1$. Den eneste løsningen er $x=3$.`] },
      { feil: D`$x^2=5x$. Jeg deler på $x$ og får $x=5$.`, rett: D`$x=5\Rightarrow x^2=5x$, men ikke omvendt. Delingen forutsetter at $x\neq 0$, og løsningen $x=0$ forsvinner. Skriv heller $x^2-5x=0\Leftrightarrow x(x-5)=0\Leftrightarrow x=0\lor x=5$. Kvadrering kan gi for *mange* løsninger, og deling med $x$ kan gi for *få*.` },
      D`### Å snu en implikasjon
      Fra «hvis $P$, så $Q$» kan vi lage to nye setninger. Den **omvendte** er «hvis $Q$, så $P$». Den kan være sann eller usann, og må alltid undersøkes for seg.

      Den andre er «hvis *ikke* $Q$, så *ikke* $P$». Den kalles den **kontrapositive**, og den er alltid sann når den første er det. Se på mengdefiguren: Et tall som ligger utenfor den gule mengden, kan umulig ligge i den blå. Er et tall ikke delelig med 5, er det heller ikke delelig med 10.`,
      { tab: [["Setning", "Eksempel", "Sann?"], [D`$P\Rightarrow Q$`, "Er firkanten et kvadrat, så er den et rektangel.", "Ja"], [D`Den omvendte: $Q\Rightarrow P$`, "Er firkanten et rektangel, så er den et kvadrat.", "Nei"], [D`Den kontrapositive: ikke $Q\Rightarrow$ ikke $P$`, "Er firkanten ikke et rektangel, så er den ikke et kvadrat.", "Ja, alltid når den første er sann"]], t: "Tre setninger med de samme utsagnene" },
      { eks: D`Fire kort har en bokstav på den ene siden og et tall på den andre. Du ser A, K, 4 og 7. Hvilke kort må du snu for å sjekke regelen «hvis det står en vokal på den ene siden, står det et partall på den andre»?`, navn: "Fire kort", los: [
        D`Regelen er $P\Rightarrow Q$, der $P$ er «vokal» og $Q$ er «partall». Den brytes bare av et kort med vokal og oddetall.`,
        D`A må snus: Er det et oddetall bak, er regelen brutt.`,
        D`7 må snus: Er det en vokal bak, er regelen brutt. Det er den kontrapositive.`,
        D`K og 4 kan ligge. Regelen sier ingenting om konsonanter, og et partall med en konsonant bak er lov. Da psykologen Peter Wason laget denne oppgaven på 1960-tallet, svarte de fleste feil.`] },
      { tenk: D`«Hvis du får 5 eller 6 på prøven, har du bestått.» Per har bestått. Kari har ikke bestått. Hva vet du om karakterene deres?`, svar: D`Om Per vet vi ikke mer enn at han bestod. Om Kari vet vi at hun ikke fikk 5 eller 6. Det er den kontrapositive.` }
    ], oppg: [
      { grad: 1, sp: abc("Hva av dette er et utsagn? Er det i så fall sant eller usant?", D`$3^2+4^2=5^2$`, D`Regn ut $7\cdot 8$.`, "Alle partall er delelige med 4.", "Er 91 et primtall?"), svar: svar("Et utsagn, og det er sant.", "Ikke et utsagn, men en oppfordring.", "Et utsagn, og det er usant. 6 er et moteksempel.", "Ikke et utsagn, men et spørsmål.") },
      { grad: 2, sp: D`Skriv den omvendte og den kontrapositive av «Hvis $x>3$, så er $x^2>9$». Hvilke er sanne?`, svar: D`Omvendt: Hvis $x^2>9$, så er $x>3$. Usann, prøv $x=-4$. Kontrapositiv: Hvis $x^2\leq 9$, så er $x\leq 3$. Sann.` },
      { grad: 3, sp: D`Løs $x-1=\sqrt{x+5}$. Sett riktig pil mellom hver linje, og forklar hvilken linje som gjør at du må sette prøve.`, linjer: 5, svar: D`$\Rightarrow x^2-2x+1=x+5\Leftrightarrow x^2-3x-4=0\Leftrightarrow x=4\lor x=-1$. Kvadreringen går bare én vei. $x=4$ passer ($3=3$), men $x=-1$ gir $-2$ og $2$. Svar: $x=4$.` },
      { grad: 4, sp: D`Er dette en ekvivalens? $\;a\cdot b=0\Leftrightarrow a=0\lor b=0$. Og denne? $\;a\cdot b=a\cdot c\Leftrightarrow b=c$`, svar: D`Den første er sann og heter produktregelen. Den andre er usann fra venstre til høyre når $a=0$: $0\cdot 2=0\cdot 3$, men $2\neq 3$.` },
      { grad: 5, sp: D`For hvilke tall $k$ er implikasjonen $x>k\Rightarrow x^2>16$ sann for alle $x$? Finnes det en $k$ som gjør den til en ekvivalens?`, linjer: 4, svar: D`For $k\geq 4$. Er $x>k\geq 4$, er $x^2>16$. Er $k<4$, er $x=4$ et moteksempel: $4>k$, men $4^2=16$ er ikke større enn 16. Den blir aldri en ekvivalens, for $x=-5$ gir $x^2=25>16$, mens $-5$ ikke er større enn noen $k\geq 4$.` }
    ] },
  { navn: "Bevis med bokstaver", ferd: ["m11-bevis"], inn: [
      D`Legg sammen to oddetall: $3+7=10$, $15+21=36$, $101+5=106$. Det blir partall hver gang. Men det finnes uendelig mange par, og vi rekker aldri å prøve alle. Bokstaver løser problemet. Én bokstav kan stå for *alle* tallene på en gang.

      Først må vi oversette ordene til algebra. Et partall er 2 ganger et helt tall, og et oddetall er ett mer.`,
      { tab: [["Med ord", "Med bokstaver"], ["Et partall", D`$2n$, der $n$ er et helt tall`], ["Et oddetall", D`$2n+1$`], ["Et tall som er delelig med 7", D`$7n$`], ["Tre tall etter hverandre", D`$n$, $n+1$, $n+2$`], ["To vilkårlige partall", D`$2m$ og $2n$, med *to* bokstaver`], ["Et tosifret tall med sifrene $a$ og $b$", D`$10a+b$`]], t: D`Oversettelser du har bruk for. Bokstavene står for hele tall.` },
      { eks: D`Bevis at summen av to oddetall alltid er et partall.`, los: [
        D`La oddetallene være $2m+1$ og $2n+1$, der $m$ og $n$ er hele tall.`,
        D`Summen er $2m+1+2n+1=2m+2n+2=2(m+n+1)$.`,
        D`$m+n+1$ er et helt tall. Summen er altså 2 ganger et helt tall, og det er akkurat det et partall er. Vi er ferdige.`] },
      D`Legg merke til oppbygningen. Vi sier hva bokstavene betyr, regner, og ender med en **form** som viser det vi ville vise. Vil du vise at noe er delelig med 7, skal det stå 7 ganger en parentes til slutt. Tenk på det før du begynner å regne. Da vet du hva du leter etter.`,
      { regel: D`1. Skriv hva bokstavene står for.
        2. Skriv det du vet, som et uttrykk.
        3. Skriv om til den formen du trenger.
        4. Avslutt med en setning som sier hva du har vist.`, navn: "Et direkte bevis" },
      { eks: D`Ta et tosifret tall, bytt om sifrene, og trekk det minste fra det største. Vis at svaret alltid er delelig med 9.`, los: [
        D`Prøv først: $72-27=45$ og $91-19=72$. Det ser lovende ut.`,
        D`La sifrene være $a$ og $b$ med $a>b$. Tallene er $10a+b$ og $10b+a$.`,
        D`Differansen er $10a+b-(10b+a)=9a-9b=9(a-b)$. Det er 9 ganger et helt tall.`,
        D`Beviset gir mer enn vi ba om: Differansen er 9 ganger forskjellen på sifrene. For 72 er det $9\cdot 5=45$.`] },
      D`### Figurer som beviser
      Noen ganger er en figur nok, hvis den viser noe som gjelder uansett størrelse. Se på summen av de første oddetallene: $1=1$, $1+3=4$, $1+3+5=9$, $1+3+5+7=16$. Det er kvadrattallene! Figuren viser hvorfor.`,
      { f: F.svg(250, 214, [0, 1, 2, 3, 4].map(k => { let s = ""; const f = ["bla", "oransje", "gronn", "lilla", "rod"][k]; for (let i = 0; i <= k; i++) { const p = (x, y) => `<rect x="${12 + x * 36}" y="${166 - y * 36}" width="32" height="32" rx="4" fill="${FARGE[f]}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="1.6"/>`; s += p(k, i) + (i < k ? p(i, k) : ""); } return s + tx(204, 189 - k * 36, (k ? "+ " : "") + (2 * k + 1), { s: 16, f, a: "start" }); }).join(""), { alt: "Vinkler med 1, 3, 5, 7 og 9 ruter danner et kvadrat", maks: 270 }), t: D`Hver ny vinkel har to ruter mer enn den forrige, og kvadratet vokser med 1 i hver retning.` },
      D`Hver vinkel legger til en rad, en kolonne og et hjørne. Fra et kvadrat med side $n$ til et med side $n+1$ trengs $n+n+1=2n+1$ ruter, og det er alltid det neste oddetallet. Derfor er summen av de $n$ første oddetallene lik $n^2$.

      ### Når påstanden er gal
      Skal du **motbevise** en påstand, trenger du ikke noe langt bevis. Ett moteksempel er nok. Til gjengjeld må du kanskje lete lenge etter det.`,
      { eks: D`Et berømt uttrykk, som går tilbake til Leonhard Euler på 1700-tallet, er $n^2+n+41$. Det er et primtall for $n=0$, 1, 2, 3 og så videre. Er det alltid et primtall?`, los: [
        D`De første verdiene er 41, 43, 47, 53, 61, 71, 83. Alle er primtall. Slik fortsetter det helt til $n=39$. Førti treff på rad!`,
        D`Se på uttrykket. Setter vi inn $n=41$, er alle leddene delelige med 41: $41^2+41+41=41\cdot(41+1+1)=41\cdot 43$. Det er ikke et primtall.`,
        D`Også $n=40$ svikter: $40^2+40+41=40\cdot 41+41=41\cdot 41$. Påstanden er gal, enda den holdt førti ganger.`] },
      { eks: D`Her «bevises» det at $2=1$. Finn feilen.

        La $a=b$, der $a\neq 0$. Gang med $a$: $a^2=ab$. Trekk fra $b^2$: $a^2-b^2=ab-b^2$. Faktoriser: $(a+b)(a-b)=b(a-b)$. Del på $a-b$: $a+b=b$. Siden $a=b$, er $2b=b$, altså $2=1$.`, navn: "Finn feilen", los: [
        D`Sett inn tall i hver linje, for eksempel $a=b=3$. $9=9$, $0=0$, $6\cdot 0=3\cdot 0$, og så $6=3$. Feilen ligger mellom de to siste.`,
        D`Der deles det på $a-b$. Men $a=b$, så $a-b=0$. Å dele på null er ikke lov, for $6\cdot 0=3\cdot 0$ betyr ikke at $6=3$.`,
        D`Å sette inn tall er en god måte å finne feil i algebra på. Den første linja som ikke stemmer, avslører steget.`] },
      { feil: D`La tallene være $2n$ og $2n$. Summen er $4n$, så summen av to partall er alltid delelig med 4.`, rett: D`Med samme bokstav har du bare bevist det for to *like* partall. $2+4=6$ er et moteksempel. Bruk $2m$ og $2n$. Summen er $2(m+n)$, og mer kan vi ikke love.` },
      { tenk: D`Hvorfor kan vi ikke starte et bevis med det vi skal vise? Ta «beviset»: $-3=3$. Kvadrer: $9=9$. Det stemmer, altså er $-3=3$.`, svar: D`Pilene går feil vei. $-3=3\Rightarrow 9=9$ er en sann implikasjon, men vi kan ikke gå tilbake. En gal påstand kan gi noe sant. Start med det du vet, og slutt med det du skal vise.` }
    ], oppg: [
      { grad: 2, sp: D`Bevis at produktet av et partall og et hvilket som helst helt tall er et partall.`, svar: D`La tallene være $2m$ og $n$. Produktet er $2mn=2(mn)$, og $mn$ er et helt tall.` },
      { grad: 3, sp: D`Bevis at et tresifret tall er delelig med 3 når tverrsummen er det. Tips: $100a+10b+c=99a+9b+(a+b+c)$.`, svar: D`$99a+9b=3(33a+3b)$ er delelig med 3. Er $a+b+c=3k$, er tallet $3(33a+3b+k)$.` },
      { grad: 4, sp: D`Bevis at kvadratet av et oddetall alltid gir rest 1 når det deles på 8. Tips: Av to tall etter hverandre er det ene et partall.`, linjer: 4, svar: D`$(2n+1)^2=4n^2+4n+1=4n(n+1)+1$. $n(n+1)$ er et partall, $2k$. Kvadratet er $8k+1$.` },
      { grad: 5, sp: D`La $x$ og $y$ være positive. Start med at $(\sqrt{x}-\sqrt{y})^2\geq 0$, og vis at $\frac{x+y}{2}\geq\sqrt{xy}$. Når er de like?`, linjer: 4, svar: D`$x-2\sqrt{xy}+y\geq 0$ gir $x+y\geq 2\sqrt{xy}$. Del på 2. Likhet når $\sqrt{x}=\sqrt{y}$, altså $x=y$.` }
    ] },
  { navn: "Bevis i geometri, og bevis ved selvmotsigelse", km: "KM12764", inn: [
      D`Du har visst siden mellomtrinnet at vinklene i en trekant er 180° til sammen. Men *hvorfor*? Å måle hjelper ikke, for ingen måling er nøyaktig, og ingen kan måle alle trekanter. Trikset er å tegne én linje til.`,
      { f: geo({ p: { A: [0, 0], B: [6, 0], C: [2.2, 3], P: [-.6, 3], Q: [6.4, 3] }, flate: [["ABC", "bla", .1]], l: [["AB"], ["BC"], ["AC"], ["PQ", "", { stiplet: true, f: "graa" }]], v: [["BAC", "A", { R: 26, f: "rod" }], ["ABC", "B", { R: 30, f: "gronn" }], ["ACB", "C", { R: 26 }], ["PCA", "A", { R: 22, f: "rod" }], ["BCQ", "B", { R: 30, f: "gronn" }]], n: { P: "", Q: "", C: "", A: "", B: "" }, b: 400, hoy: 230 }), t: D`Linja gjennom toppen er parallell med grunnlinja.` },
      D`Når en linje krysser to parallelle linjer, danner den samme vinkel med begge. Derfor finner vi vinkel $A$ igjen til venstre på toppen, og vinkel $B$ til høyre. Langs den stiplede linja ligger nå alle de tre vinklene ved siden av hverandre. Til sammen er de en rett strek, altså 180°. Vi brukte ingenting spesielt ved trekanten, så det gjelder alle.

      ### Pytagoras' setning
      Det finnes flere hundre bevis for Pytagoras. Her er et av de vakreste. Ta fire like rettvinklede trekanter med katetene $a$ og $b$ og hypotenusen $c$. Legg dem i hjørnene av et kvadrat med side $a+b$.`,
      { f: geo({ p: { A: [0, 0], B: [7, 0], C: [7, 7], D: [0, 7], E: [3, 0], F: [7, 3], G: [4, 7], H: [0, 4] }, flate: [["EFGH", "gul", .3], ["AEH", "bla", .2], ["EBF", "bla", .2], ["FCG", "bla", .2], ["GDH", "bla", .2]], l: [["AE", "a"], ["EB", "b"], ["BF", "a"], ["FC", "b"], ["CG", "a"], ["GD", "b"], ["DH", "a"], ["HA", "b"], ["EF", "c", { ved: -1, tf: "lilla" }], ["FG", "c", { ved: -1, tf: "lilla" }], ["GH", "c", { ved: -1, tf: "lilla" }], ["HE", "c", { ved: -1, tf: "lilla" }]], v: [["HAE", "90"], ["EBF", "90"], ["FCG", "90"], ["GDH", "90"]], n: { A: "", B: "", C: "", D: "", E: "", F: "", G: "", H: "" }, b: 290, hoy: 290 }), t: D`Fire like trekanter og et skrått kvadrat med side $c$` },
      { eks: D`Bruk figuren til å bevise at $a^2+b^2=c^2$.`, navn: "Pytagoras' setning", los: [
        D`Vi må vite at den gule firkanten er et kvadrat. Alle sidene er $c$. De to spisse vinklene i en trekant er 90° til sammen, for den tredje er 90°. Langs en side av det store kvadratet møtes de to og en gul vinkel, og sammen er de 180°. Den gule vinkelen er altså $180°-90°=90°$.`,
        D`Arealet av det store kvadratet er $(a+b)^2=a^2+2ab+b^2$.`,
        D`Det er også fire trekanter pluss det gule kvadratet: $4\cdot\frac{1}{2}ab+c^2=2ab+c^2$.`,
        D`De to uttrykkene er samme areal: $a^2+2ab+b^2=2ab+c^2$. Trekk fra $2ab$, og $a^2+b^2=c^2$ står igjen.`] },
      { eks: D`$AB$ er diameter i en sirkel, og $C$ er et annet punkt på sirkelen. Bevis at vinkel $C$ er 90°.`, navn: "Vinkelen i en halvsirkel", los: [
        { t: D`Trekk en hjelpelinje fra sentrum $S$ til $C$. Nå er $SA=SB=SC$, for alle er radier.`, f: geo({ p: { A: [-1, 0], B: [1, 0], S: [0, 0], C: [C(62), S(62)] }, flate: [["ASC", "bla", .16], ["SBC", "gul", .25]], l: [["AS"], ["SB"], ["AC"], ["BC"], ["SC", "", { f: "lilla" }]], v: [["SAC", "u", { R: 34, f: "rod" }], ["ACS", "u", { R: 34, f: "rod" }], ["SBC", "v", { R: 26, f: "gronn" }], ["BCS", "v", { R: 26, f: "gronn" }]], n: { S: ["S", 0, 18] }, b: 340, hoy: 210, ekstra: (X, Y) => `<path d="M${X(-1)} ${Y(0)}A${X(1) - X(0)} ${X(1) - X(0)} 0 0 1 ${X(1)} ${Y(0)}" fill="none" stroke="${FARGE.graa}" stroke-width="2" stroke-dasharray="6 5"/>` }) },
        D`Trekantene $ASC$ og $SBC$ er likebeinte. Kall de like vinklene $u$ i den første og $v$ i den andre.`,
        D`Vinkelsummen i den store trekanten er $u+(u+v)+v=2u+2v=180°$.`,
        D`Altså er $u+v=90°$, og $u+v$ er nettopp vinkel $C$.`] },
      D`### Bevis ved selvmotsigelse
      Noen påstander handler om at noe *ikke* finnes. Da kan vi ikke lete, for vi kan aldri vite om vi har lett lenge nok. I stedet gjør vi noe frekt: Vi later som om det finnes, og regner videre. Kommer vi fram til noe som er umulig, må antakelsen ha vært gal. Metoden heter **bevis ved selvmotsigelse**.

      Vi trenger et lite hjelperesultat først: *Hvis $n^2$ er et partall, så er $n$ et partall.* Det er lettest å bevise den kontrapositive. Er $n$ et oddetall, er $n=2k+1$, og $n^2=4k^2+4k+1=2(2k^2+2k)+1$. Det er også et oddetall. Dermed kan ikke $n^2$ være et partall uten at $n$ er det.`,
      { eks: D`Bevis at $\sqrt{2}$ ikke kan skrives som en brøk av hele tall.`, navn: "Kvadratroten av 2 er irrasjonal", los: [
        D`Anta det motsatte: $\sqrt{2}=\frac{p}{q}$, der $p$ og $q$ er positive hele tall, og brøken er forkortet så mye som mulig.`,
        D`Kvadrer og gang med $q^2$: $p^2=2q^2$. Altså er $p^2$ et partall, og da er $p$ et partall. Skriv $p=2k$.`,
        D`Sett inn: $4k^2=2q^2$, så $q^2=2k^2$. Nå er $q^2$ et partall også, og da er $q$ et partall.`,
        D`Men hvis både $p$ og $q$ er partall, kan brøken forkortes med 2. Det strider mot at den var forkortet så mye som mulig. Antakelsen var gal, og $\sqrt{2}$ er **irrasjonal**.`] },
      { eks: D`Bevis at det finnes uendelig mange primtall.`, navn: "Euklids bevis", los: [
        D`Anta at det bare finnes et bestemt antall, og at listen over *alle* er $p_1, p_2, …, p_n$.`,
        D`Gang alle sammen og legg til 1. Kall tallet $N=p_1\cdot p_2\cdot\text{…}\cdot p_n+1$.`,
        D`Deler vi $N$ på et av primtallene i listen, får vi 1 i rest. Ingen av dem går opp i $N$.`,
        D`Men alle hele tall større enn 1 er delelige med minst ett primtall. Det må altså finnes et primtall som ikke står på listen. Det strider mot at listen var fullstendig.`] },
      { visste: D`Beviset for at det finnes uendelig mange primtall, står i Euklids *Elementer* fra omkring 300 f.Kr. Det er rundt 2300 år gammelt og like riktig i dag. Niels Henrik Abel viste i 1824 at den generelle femtegradslikningen ikke har noen løsningsformel med røtter. Også det er et bevis for at noe ikke finnes.` },
      { tenk: D`Prøv å bruke beviset for $\sqrt{2}$ på $\sqrt{4}$. Det må gå galt, for $\sqrt{4}=2$ er jo en brøk, $\frac{2}{1}$. I hvilket steg svikter det?`, svar: D`$p^2=4q^2$ gir at $p$ er et partall, $p=2k$. Men da er $4k^2=4q^2$, så $q^2=k^2$, og det sier ikke at $q$ er et partall. Det blir ingen selvmotsigelse.` }
    ], oppg: [
      { grad: 1, sp: D`Vinklene i en trekant er $x$, $2x$ og $3x$. Vis at trekanten er rettvinklet.`, svar: D`$6x=180°$ gir $x=30°$, og $3x=90°$.` },
      { grad: 2, sp: D`Bruk vinkelsummen i en trekant til å vise at vinkelsummen i en firkant er 360°. Hva er den i en femkant, og i en $n$-kant?`, svar: D`En diagonal deler firkanten i to trekanter: $2\cdot 180°$. En femkant blir tre trekanter, 540°. En $n$-kant gir $(n-2)\cdot 180°$.` },
      { grad: 2, sp: D`Bevis at det ikke finnes noe minste positivt tall.`, svar: D`Anta at $m$ er det minste. Da er $\frac{m}{2}$ positivt og mindre. Selvmotsigelse.` },
      { grad: 3, sp: D`Forlenger vi en side i en trekant, får vi en *utvendig* vinkel. Bevis at den er like stor som summen av de to indre vinklene som ikke ligger ved siden av.`, svar: D`La vinkelen ved siden av være $C$. Den utvendige er $180°-C$. Siden $A+B+C=180°$, er $A+B=180°-C$.` },
      { grad: 3, sp: D`Bruk at $\sqrt{2}$ er irrasjonal, til å bevise at $\sqrt{2}+1$ også er det.`, svar: D`Anta $\sqrt{2}+1=\frac{p}{q}$. Da er $\sqrt{2}=\frac{p}{q}-1=\frac{p-q}{q}$, en brøk. Selvmotsigelse.` },
      { grad: 4, sp: D`James Garfield, som ble USAs president i 1881, fikk i 1876 trykt et eget bevis for Pytagoras' setning. Han brukte et trapes med parallelle sider $a$ og $b$ og høyde $a+b$. Det deles i to rettvinklede trekanter med kateter $a$ og $b$, og en rettvinklet trekant der begge katetene er $c$. Tegn det, og gjennomfør beviset.`, linjer: 6, svar: D`Trapeset: $\frac{(a+b)(a+b)}{2}$. Trekantene: $2\cdot\frac{ab}{2}+\frac{c^2}{2}$. Gang med 2: $a^2+2ab+b^2=2ab+c^2$, så $a^2+b^2=c^2$. Vinkelen mellom de to $c$-ene er rett fordi de to andre vinklene i samme punkt er de spisse vinklene i den rettvinklede trekanten, og de er 90° til sammen.` },
      { grad: 4, sp: abc(D`Vi skal vise at $\sqrt{3}$ er irrasjonal.`, D`Vis at hvis $n$ ikke er delelig med 3, er $n^2$ det heller ikke. Skriv $n=3k+1$ eller $n=3k+2$.`, D`Fullfør beviset etter mønsteret for $\sqrt{2}$.`), linjer: 6, svar: svar(D`$(3k+1)^2=3(3k^2+2k)+1$ og $(3k+2)^2=3(3k^2+4k+1)+1$. Begge gir rest 1.`, D`$p^2=3q^2$ gir $p=3k$. Da er $q^2=3k^2$, så $q$ er også delelig med 3. Brøken kunne forkortes. Selvmotsigelse.`) },
      { grad: 5, sp: D`Bevis at $\lg 2$ er irrasjonal. Tips: Anta at $\lg 2=\frac{p}{q}$ og skriv det uten logaritme.`, linjer: 4, svar: D`$10^{\frac{p}{q}}=2$ gir $10^p=2^q$ med $p$ og $q$ positive. Venstre side er delelig med 5, men det er ikke $2^q$. Selvmotsigelse.` }
    ] },
  { navn: "Test deg selv", km: "KM12764", inn: [
      D`Et ferdig bevis ser ofte ut som om det falt ned fra himmelen. Det gjorde det ikke. Bak ligger kladd, blindveier og figurer. Slik kan du gå fram når du skal finne et selv.

      **Prøv små tall eller en enkel figur først.** Da forstår du hva påstanden sier, og du oppdager om den er gal. Finner du et moteksempel, er du ferdig med en gang.

      **Skriv ned det du vet, og det du vil fram til.** Regn litt fra begge ender i kladden. Når de møtes, skriver du det pent i riktig rekkefølge: fra det du vet, til det du skal vise.

      **Se etter et triks du kjenner.** Faktoriser. Skriv den samme størrelsen på to måter. Tegn en hjelpelinje. Bruk at et kvadrat aldri er negativt. Prøv den kontrapositive. Anta det motsatte.`,
      { tab: [["Påstanden handler om", "Prøv dette"], ["Partall, oddetall, delelighet", "Direkte bevis med $2n$, $2n+1$ og faktorisering"], ["At noe er større enn eller lik", D`Start med et kvadrat: $(a-b)^2\geq 0$`], ["En formel i geometri", "Skriv et areal på to måter, eller tegn en hjelpelinje"], ["At noe ikke finnes", "Selvmotsigelse"], ["Hvis …, så …, og det går i stå", "Den kontrapositive"], ["At noe er galt", "Ett moteksempel"]], t: "Hvilken metode passer?" },
      { eks: D`Bevis at $n^3-n$ er delelig med 6 for alle hele tall $n$.`, navn: "Faktorisering gjør jobben", los: [
        D`Prøv: $n=2$ gir 6, $n=3$ gir 24, $n=4$ gir 60, $n=5$ gir 120. Det ser riktig ut.`,
        D`Faktoriser: $n^3-n=n(n^2-1)=(n-1)\cdot n\cdot(n+1)$. Det er tre hele tall etter hverandre!`,
        D`Av tre tall etter hverandre er alltid minst ett et partall, og nøyaktig ett er delelig med 3.`,
        D`Produktet er delelig med både 2 og 3. Siden 2 og 3 ikke har noen felles faktor, er det delelig med $2\cdot 3=6$.`] },
      { eks: D`Sant eller usant? Bevis eller motbevis. **a)** Summen av fire hele tall etter hverandre er delelig med 4. **b)** Differansen mellom kvadratene av to oddetall er delelig med 8. **c)** Summen av to irrasjonale tall er irrasjonal.`, navn: "Bevis eller motbevis", los: [
        D`**a)** Usant: $1+2+3+4=10$. Det stemmer faktisk aldri, for $n+(n+1)+(n+2)+(n+3)=4n+6=4(n+1)+2$ gir alltid 2 i rest.`,
        D`**b)** Prøv: $5^2-3^2=16$ og $7^2-1^2=48$. La tallene være $2m+1$ og $2n+1$. Differansen er $4m^2+4m-4n^2-4n=4m(m+1)-4n(n+1)$.`,
        D`Av $m$ og $m+1$ er det ene et partall, så $m(m+1)$ er et partall. Det samme gjelder $n(n+1)$. Begge leddene er dermed 4 ganger et partall, altså delelige med 8. Påstanden er sann.`,
        D`**c)** Usant: $\sqrt{2}$ og $-\sqrt{2}$ er irrasjonale, men summen er 0.`] },
      { f: F.svg(330, 190, (() => { let s = ""; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += `<rect x="${60 + c * 34}" y="${14 + r * 30}" width="34" height="30" fill="${FARGE[c <= r ? "bla" : "gul"]}" fill-opacity="${c <= r ? .4 : .3}" stroke="${FARGE.ink}" stroke-width="1.5"/>`; return s + tx(48, 95, "n", { s: 17, f: "rod", a: "end" }) + tx(162, 184, "n + 1", { s: 17, f: "rod" }); })(), { alt: "To like trapper danner et rektangel med sidene n og n + 1", maks: 360 }), t: D`To like trapper med $1+2+3+4+5$ ruter fyller et rektangel på $5\cdot 6$.` },
      D`Figuren er et bevis for en berømt formel. Den blå trappa har $1+2+3+\text{…}+n$ ruter. Den gule er lik, bare snudd. Sammen fyller de et rektangel med $n(n+1)$ ruter, så summen må være $\frac{n(n+1)}{2}$. Tallene fra 1 til 100 blir $\frac{100\cdot 101}{2}=5050$. Merk at figuren er tegnet for $n=5$, men tanken virker for alle $n$. Det er det som skiller et figurbevis fra et eksempel.

      ### Når du leser et bevis
      Du kommer til å lese flere bevis enn du lager selv. Les sakte og med blyant. Still tre spørsmål til hver linje: Hva er det som påstås? Hvorfor følger det av det som står over? Hvor brukes forutsetningene? Står det at $q$ ikke er null, eller at vinkelen er spiss, skal det komme til nytte et sted. Hvis ikke er det unødvendig, eller så er det et hull i beviset.

      Prøv også å sette inn tall. Det beviser ingenting, men det viser deg hva linja sier. Til slutt lukker du boka og sier hovedideen i én setning, for eksempel «vi skrev samme areal på to måter». Når du skriver selv, bruker du ord mellom formlene: «siden», «derfor», «altså».`
    ], oppg: [
      { grad: 1, sp: UTEN + abc(D`Sett inn $\Rightarrow$, $\Leftarrow$ eller $\Leftrightarrow$:`, D`$x=4\;$ … $\;x^2=16$`, D`Tallet er delelig med 10 … tallet ender på 0`, D`Firkanten er et rektangel … firkanten er et kvadrat`), svar: svar(D`$\Rightarrow$`, D`$\Leftrightarrow$`, D`$\Leftarrow$`) },
      { grad: 1, sp: UTEN + abc(D`Finn et moteksempel:`, D`Alle primtall er oddetall.`, D`$x^2>x$ for alle positive $x$.`, D`Hvis $a>b$, så er $a^2>b^2$.`), svar: svar("2", D`For eksempel $x=0,5$`, D`For eksempel $a=1$ og $b=-2$`) },
      { grad: 2, sp: UTEN + D`Bevis at produktet av to partall er delelig med 4.`, svar: D`$2m\cdot 2n=4mn$` },
      { grad: 2, sp: UTEN + D`«Hvis det har regnet, er gata våt.» Skriv den kontrapositive og den omvendte setningen. Hvilken av dem kan du stole på?`, svar: D`Kontrapositiv: Er gata ikke våt, har det ikke regnet. Den er sann når den første er det. Omvendt: Er gata våt, har det regnet. Den kan være gal, for noen kan ha spylt gata.` },
      { grad: 3, sp: UTEN + D`Legg sammen et tosifret tall og tallet med sifrene byttet om. Bevis at summen er delelig med 11.`, svar: D`$(10a+b)+(10b+a)=11a+11b=11(a+b)$` },
      { grad: 3, sp: UTEN + D`Løs $\sqrt{x+6}=x$, og forklar med piler hvorfor du får en falsk løsning.`, svar: D`$\Rightarrow x+6=x^2\Leftrightarrow x=3\lor x=-2$. Kvadreringen er bare en implikasjon. $x=-2$ gir $2$ til venstre og $-2$ til høyre. Løsningen er $x=3$.` },
      { grad: 4, sp: UTEN + D`Vis at $a^2+b^2\geq 2ab$ for alle tall $a$ og $b$. Bruk det til å vise at $x+\frac{1}{x}\geq 2$ når $x>0$.`, svar: D`$(a-b)^2\geq 0$ gir $a^2+b^2\geq 2ab$. Sett $a=\sqrt{x}$ og $b=\frac{1}{\sqrt{x}}$. Da er $ab=1$.` },
      { grad: 4, sp: UTEN + D`Vis at differansen mellom kvadratene av to partall etter hverandre er delelig med 4, men aldri med 8.`, svar: D`$(2n+2)^2-(2n)^2=8n+4=4(2n+1)$. $2n+1$ er et oddetall, så det mangler en faktor 2.` },
      { grad: 5, sp: UTEN + D`$\sqrt{6}$ er irrasjonal. Bruk det til å bevise at $\sqrt{2}+\sqrt{3}$ er irrasjonal.`, linjer: 4, svar: D`Anta at summen er en brøk $r$. Da er $r^2=2+2\sqrt{6}+3$, så $\sqrt{6}=\frac{r^2-5}{2}$. Det er også en brøk. Selvmotsigelse.` },
      { grad: 5, sp: UTEN + D`Koeffisientene $a$, $b$ og $c$ er oddetall. Bevis at $ax^2+bx+c=0$ ikke har noen løsning som er et helt tall.`, linjer: 5, svar: D`Er $x$ et partall, er $ax^2+bx$ et partall, og med $c$ blir summen et oddetall. Er $x$ et oddetall, er alle de tre leddene oddetall, og summen er et oddetall. 0 er et partall, så likningen kan ikke stemme.` }
    ] }
  ],
  sam: [
    D`$P\Rightarrow Q$ betyr «hvis $P$, så $Q$». $P\Leftrightarrow Q$ gjelder begge veier. Den omvendte setningen må sjekkes for seg, men den kontrapositive er alltid sann når den første er det.`,
    D`Kvadrering gir bare en pil mot høyre. Sett prøve. Del aldri på noe som kan være null.`,
    D`Ett moteksempel feller en påstand. Mange eksempler beviser den ikke.`,
    D`I et direkte bevis oversetter du til bokstaver og skriver om til en form som viser påstanden: $2n$ er et partall, $2n+1$ et oddetall.`,
    D`I geometri hjelper det å tegne en linje til, eller å skrive det samme arealet på to måter.`,
    D`Bevis ved selvmotsigelse: Anta det motsatte, og vis at det fører til noe umulig. Slik ser vi at $\sqrt{2}$ er irrasjonal.`] },
{ navn: "Digitale verktøy og problemløsing", laer: [
    "Lese, forklare og skrive små programmer i Python",
    "Finne tilnærmede løsninger når det ikke finnes noen formel",
    "Velge mellom CAS, graftegner, regneark og program, og vurdere svaret",
    "Bruke strategier når du ikke ser løsningen med en gang"],
  inn: [D`Likningen $x^3-2x-5=0$ ser uskyldig ut. Isaac Newton brukte den i 1669 for å vise fram en ny metode, og den har vært et prøvestykke for likningsløsere siden. Den har ingen hel løsning, og formelen for tredjegradslikninger gir et uttrykk ingen har lyst til å se på. Newton gjettet på 2 og forbedret gjetningen steg for steg, med penn og papir.

  Du skal gjøre det samme på en brøkdel av et sekund. Men maskinen er bare rask, ikke klok. Den gjør nøyaktig det du ber om, også når du ber om noe dumt. Du må fortsatt vite hva du leter etter, og om svaret kan stemme.`],
  del: [
  { navn: "Programmering og tilnærmede løsninger", ferd: ["m11-program"], antall: 1, inn: [
      D`En **algoritme** er en oppskrift med så klare steg at en maskin kan følge den. Å dele et problem opp i slike steg kalles **algoritmisk tenkning**. Du har sett noen programmer tidligere i boka. Her er byggeklossene samlet.`,
      { tab: [["Kode", "Hva den gjør"], [D`**x = 5**`, D`Gir variabelen $x$ verdien 5. Tegnet betyr «settes lik», ikke «er lik».`], [D`**x = x + 1**`, D`Regner ut høyre side først, og legger svaret i $x$. Verdien øker med 1.`], [D`**for i in range(1, 10):**`, D`Gjentar det som er rykket inn, med $i=1, 2, …, 9$. Siste tall er *ikke* med.`], [D`**while x < 20:**`, "Gjentar så lenge påstanden er sann."], [D`**if … else …**`, "Velger mellom to veier."], [D`**a % b**`, D`Resten når $a$ deles på $b$.`], [D`**==**`, "Spør om to verdier er like."], [D`**def f(x):**`, "Lager en funksjon som kan brukes flere ganger."]], t: "Byggeklosser i Python" },
      { eks: D`Lag et program som finner summen av alle tall under 1000 som er delelige med 3 eller 5.`, los: [
        { t: D`Vi går gjennom tallene ett for ett og samler opp summen i en variabel.`, f: kode(["s = 0", "for i in range(1, 1000):", "    if i % 3 == 0 or i % 5 == 0:", "        s = s + i", "print(s)"], { ut: ["233168"] }) },
        D`**Linje 1:** Summen er 0 før vi har begynt. **Linje 2:** $i$ går fra 1 til 999. **Linje 3:** Er resten null når $i$ deles på 3 eller på 5? **Linje 4:** I så fall legges $i$ til. **Linje 5:** Står helt til venstre, så den kjøres bare én gang, etter løkka.`,
        D`Kontroll for hånd med formelen for $1+2+\text{…}+n$: Tallene i tregangen gir $3\cdot\frac{333\cdot 334}{2}=166\,833$ og femgangen $5\cdot\frac{199\cdot 200}{2}=99\,500$. Tall som er delelige med 15, er telt to ganger: $15\cdot\frac{66\cdot 67}{2}=33\,165$. Til sammen $166\,833+99\,500-33\,165=233\,168$.`] },
      D`### Å løse en likning med små steg
      Mange likninger har ingen enkel formel. Da kan maskinen lete. La $f(x)=x^3-2x-5$. Vi har $f(2)=-1$ og $f(3)=16$. Grafen er sammenhengende, så den må krysse $x$-aksen et sted mellom 2 og 3. Den enkleste metoden er å starte i 2 og ta små steg så lenge $f(x)$ er negativ.`,
      { f: kode(["def f(x):", "    return x**3 - 2*x - 5", "", "x = 2", "while f(x) < 0:", "    x = x + 0.001", "print(round(x, 3))"], { ut: ["2.095"] }), t: "Små steg til fortegnet skifter. Løsningen ligger i det siste steget, mellom 2,094 og 2,095." },
      D`Programmet tok 95 steg. Vil vi ha seks desimaler, må steget være en milliondel, og da trengs over 94 000 steg. Det finnes en mye smartere måte.

      ### Halveringsmetoden
      Tenk deg at noen har valgt et tall mellom 1 og 1000, og du får svarene «for høyt» eller «for lavt». Du gjetter ikke 1, 2, 3 og så videre. Du gjetter på midten, og kaster bort halvparten hver gang. Her gjør vi det samme: Regn ut midten $m$ av intervallet. Se på fortegnet til $f(m)$. Behold den halvdelen der fortegnet skifter.`,
      { f: F.svg(430, 186, (() => { const X = v => 24 + (v - 2) * 372, iv = [[2, 3], [2, 2.5], [2, 2.25], [2, 2.125], [2.0625, 2.125]]; return iv.map(([a, c], i) => `<rect x="${n1(X(a))}" y="${12 + i * 27}" width="${n1((c - a) * 372)}" height="17" rx="2" fill="${FARGE.bla}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="1.6"/>` + tx(X(c) + 8, 26 + i * 27, i ? [, "[2 ; 2,5]", "[2 ; 2,25]", "[2 ; 2,125]", "[2,0625 ; 2,125]"][i] : "", { s: 14, a: "start" })).join("") + F.linje(X(2.0946), 6, X(2.0946), 152, { f: "rod", b: 2.2, stiplet: true }) + F.linje(14, 152, 416, 152, { b: 2 }) + [2, 2.5, 3].map(v => F.linje(X(v), 147, X(v), 157, { b: 2 }) + F.tx(X(v), 175, tall(v), { s: 14.5 })).join("") + tx(X(2.0946) + 5, 171, "løsningen", { s: 14, f: "rod", a: "start" }); })(), { alt: "Intervallet halveres fire ganger rundt løsningen", maks: 500 }), t: D`Fire halveringer. Intervallet er 16 ganger smalere enn da vi startet.` },
      { eks: D`Skriv et program som bruker halveringsmetoden på $x^3-2x-5=0$.`, navn: "Halveringsmetoden", los: [
        { t: D`Start med et intervall der fortegnet skifter, og halver til det er smalere enn en milliondel.`, f: kode(["def f(x):", "    return x**3 - 2*x - 5", "", "a = 2", "b = 3", "while b - a > 0.000001:", "    m = (a + b)/2", "    if f(a)*f(m) <= 0:", "        b = m", "    else:", "        a = m", "print(round(a, 5))"], { ut: ["2.09455"] }) },
        D`**Linje 8** er trikset. Produktet $f(a)\cdot f(m)$ er negativt når de to har *ulikt* fortegn. Da ligger løsningen mellom $a$ og $m$, og vi flytter $b$ inn til midten (linje 9). Ellers flytter vi $a$ (linje 11).`,
        D`Hver runde halverer bredden. Etter 10 runder er den $\frac{1}{1024}$ av det den var, for $2^{10}=1024$. Etter 20 runder er den under en milliondel.`,
        D`Skal du løse en annen likning, bytter du ut linje 2, 4 og 5. Resten kan stå. Det er fordelen med å dele programmet opp.`] },
      { feil: D`$f(x)=\frac{1}{x}$ er $-1$ for $x=-1$ og 1 for $x=1$. Halveringsmetoden finner nullpunktet mellom dem.`, rett: D`Grafen hopper fra minus til pluss i bruddpunktet $x=0$ uten å krysse aksen. Metoden krever at grafen er **sammenhengende** i intervallet, og at $f(a)$ og $f(b)$ har ulikt fortegn.` },
      D`### Når noe skal gjentas til et mål er nådd
      En løkke av typen while passer også når du ikke vet hvor mange ganger noe skal skje. Det er vanlig i økonomi.`,
      { eks: D`Du låner 100 000 kr til 0,5 % rente per måned og betaler 3000 kr hver måned. Hvor lenge varer lånet?`, los: [
        { t: D`Hver måned vokser gjelden med vekstfaktoren 1,005, og så trekkes 3000 fra.`, f: kode(["gjeld = 100000", "måned = 0", "while gjeld > 0:", "    gjeld = gjeld*1.005 - 3000", "    måned = måned + 1", "print(måned, round(gjeld))"], { ut: ["37 -1332"] }) },
        D`Det tar 37 måneder. Tallet $-1332$ betyr at den siste innbetalingen er 1332 kr for stor. Den blir på $3000-1332=1668$ kr.`,
        D`Til sammen betaler du $36\cdot 3000+1668=109\,668$ kr, altså 9668 kr i renter.`] },
      { tenk: D`Hva skjer hvis du bytter 3000 med 500 i programmet? Tenk gjennom det før du prøver.`, svar: D`Renta er $100\,000\cdot 0,005=500$ kr. Regner vi nøyaktig, står gjelden stille på 100 000 kr, og løkka stopper aldri. Med mindre enn 500 kr vokser gjelden. (Kjører du programmet med 500, stopper det likevel etter 6318 måneder, over 500 år. Python runder av langt ute i desimalene, og den bitte lille feilen vokser med renta hver måned.)` }
    ], oppg: [
      { grad: 2, sp: D`Hva skriver programmet ut? Svar uten å kjøre det.`, f: kode(["a = 5", "for i in range(3):", "    a = 2*a - 1", "print(a)"]), svar: D`$5\to 9\to 17\to 33$. Det skriver 33.` },
      { grad: 3, sp: D`Lag et program som skriver ut alle positive hele tall $n$ under 100 der $n^2+n+41$ *ikke* er et primtall. Tips: Lag først en funksjon som tester om et tall er et primtall. Hvilket tall kommer først?`, svar: D`40. Det er 14 slike tall under 100, og de neste er 41 og 44. Testen kan dele på 2, 3, 4 og så videre, og se om resten blir null.` },
      { grad: 3, sp: D`Bruk halveringsmetoden for hånd på $x^3-10=0$. Start med intervallet fra 2 til 3, og gjør tre halveringer.`, svar: D`$f(2,5)>0$, $f(2,25)>0$, $f(2,125)<0$. Løsningen ligger mellom 2,125 og 2,25. ($\sqrt[3]{10}\approx 2,154$)` },
      { grad: 4, sp: D`Programmet skal finne $\sqrt{3}$ med halveringsmetoden, men det er to feil i løkka. Finn dem og rett dem.`, f: kode(["def f(x):", "    return x**2 - 3", "", "a = 1", "b = 2", "while b - a > 0.001:", "    m = a + b/2", "    if f(a)*f(m) < 0:", "        a = m", "    else:", "        b = m", "print(a)"]), svar: D`Linje 7 mangler parentes: **m = (a + b)/2**. Linje 9 og 11 er byttet om: Er fortegnene ulike, er det $b$ som skal flyttes.` },
      { grad: 5, sp: abc(D`Newtons metode bruker tangenten. Start med en gjetning $x_0$. Neste gjetning $x_1$ er stedet der tangenten i $x_0$ krysser $x$-aksen.`, D`Vis at $x_1=x_0-\frac{f(x_0)}{f'(x_0)}$.`, D`Bruk metoden to ganger på $x^3-2x-5=0$ med $x_0=2$.`), svar: svar(D`Tangenten er $y=f(x_0)+f'(x_0)(x-x_0)$. Sett $y=0$ og løs for $x$.`, D`$f'(x)=3x^2-2$. $x_1=2-\frac{-1}{10}=2,1$ og $x_2=2,1-\frac{0,061}{11,23}\approx 2,0946$.`) }
    ] },
  { navn: "CAS, graftegner og regneark", ferd: ["m11-cas"], antall: 1, inn: [
      D`Et **CAS** er et program som regner med bokstaver. Bokstavene står for *computer algebra system*. Det kan løse likninger, faktorisere, derivere og regne eksakt med røtter og brøker. Det gjør nesten all algebraen i denne boka på et øyeblikk. Hvorfor har du da lært den for hånd? Fordi du må vite *hva* du skal be om, og kunne se om svaret er rimelig. Og fordi du trenger algebraen for å forstå det neste kapitlet, og det neste faget.`,
      { tab: [["Verktøy", "Best når", "Pass på"], ["CAS", "du vil ha eksakte svar eller regne med bokstaver", "Det kjenner ikke situasjonen. Du må selv forkaste svar som er umulige."], ["Graftegner", "du vil se form, skjæringspunkter og toppunkter", "Du ser bare det som er i vinduet."], ["Regneark", "samme regning skal gjentas for mange tall", "Feil i én formel kopieres til alle."], ["Program", "noe skal prøves eller gjentas svært mange ganger", "Test med tall der du vet svaret."]], t: "Hvilket verktøy passer?" },
      D`### Skriv det du mener
      På papir viser brøkstreken og rottegnet hva som hører sammen. På et tastatur står alt på én linje, og du må bruke parenteser i stedet. Programmet følger regnerekkefølgen helt bokstavelig.`,
      { tab: [["På papir", "Riktig", "Galt, og hva det blir"], [D`$\frac{x+1}{x-2}$`, "(x + 1)/(x - 2)", D`x + 1/x - 2 blir $x+\frac{1}{x}-2$`], [D`$\sqrt{x^2+9}$`, "sqrt(x^2 + 9)", D`sqrt(x^2) + 9 blir $|x|+9$`], [D`$2^{x+1}$`, "2^(x + 1)", D`2^x + 1 blir $2^x+1$`], [D`$\frac{6}{2x}$`, "6/(2x)", D`6/2*x blir $3x$`]], t: "Parentesene er ditt ansvar" },
      { eks: D`Et rektangel er 3 m lengre enn det er bredt, og diagonalen er 15 m. Finn sidene med CAS.`, los: [
        { t: D`Kall bredden $x$. Pytagoras gir $x^2+(x+3)^2=15^2$. Først må likningen lages, og det gjør ikke programmet for deg.`, f: cas([["Løs(x^2 + (x + 3)^2 = 15^2)", D`$x=-12$, $x=9$`]]) },
        D`En bredde kan ikke være negativ, så $x=9$. Rektanglet er 9 m × 12 m.`,
        D`Kontroll: $81+144=225=15^2$.`] },
      { eks: D`Parabelen $f(x)=ax^2+bx+c$ går gjennom $(1, 2)$ og $(3, 8)$, og tangenten i $x=1$ har stigningstallet $-1$. Finn $a$, $b$ og $c$.`, los: [
        D`Oversett hver opplysning til en likning. $f(1)=2$ gir $a+b+c=2$. $f(3)=8$ gir $9a+3b+c=8$.`,
        D`$f'(x)=2ax+b$, og $f'(1)=-1$ gir $2a+b=-1$.`,
        { t: D`Tre likninger med tre ukjente er kjedelig for hånd, men lett for et CAS:`, f: cas([["Løs({a + b + c = 2, 9a + 3b + c = 8, 2a + b = -1}, {a, b, c})", D`$a=2$, $b=-5$, $c=5$`]]) },
        D`$f(x)=2x^2-5x+5$. Kontroll: $f(1)=2-5+5=2$ og $f(3)=18-15+5=8$.`] },
      D`### Grafen viser ikke alt
      Tegn grafen til $f(x)=0,1(x+1)(x-2)(x-15)$. I et vanlig vindu ligner den på en parabel med to nullpunkter. Men dette er en tredjegradsfunksjon. Zoomer du ut, svinger den opp igjen langt til høyre.`,
      { rad: [
        { f: graf({ x: [-4, 6], y: [-6, 6], steg: 2, stegY: 2, h: 220, b: 260, f: [{ f: x => .1 * (x + 1) * (x - 2) * (x - 15) }] }), t: "To nullpunkter?" },
        { f: graf({ x: [-4, 18], y: [-60, 60], steg: 5, stegY: 20, h: 220, b: 260, f: [{ f: x => .1 * (x + 1) * (x - 2) * (x - 15) }] }), t: D`Nei, tre. Det siste er $x=15$.` }] },
      D`Bruk det du vet om funksjonstypen til å bestemme hvor du skal lete. En tredjegradsfunksjon kan ha tre nullpunkter. En eksponentialfunksjon har en vannrett asymptote. En rasjonal funksjon kan ha et bruddpunkt som graftegneren tegner rett over. Kontroller med CAS når du er i tvil.

      ### Regneark
      I et regneark står det tall og formler i ruter. Skriver du **=B2\*1,05** i B3 og kopierer nedover, blir det **=B3\*1,05** i B4, og så videre. Rutenavnet følger med. Skal en rute stå fast, setter du dollartegn foran: **\$E\$1**. Da kan du endre renta i én rute, og hele arket regnes ut på nytt.`,
      { tab: [["", "A", "B", "Formel i B"], ["1", "Måned", "Gjeld", ""], ["2", "0", D`$100\,000,00$`, ""], ["3", "1", D`$97\,500,00$`, D`=B2\*(1+\$E\$1)-\$E\$2`], ["4", "2", D`$94\,987,50$`, D`=B3\*(1+\$E\$1)-\$E\$2`], ["5", "3", D`$92\,462,44$`, D`=B4\*(1+\$E\$1)-\$E\$2`]], t: D`Lånet fra forrige delkapittel i et regneark. I E1 står renta 0,5 %, og i E2 står 3000.` },
      { eks: D`En tredjegradsfunksjon har nullpunktene $a$, $b$ og $c$. Tegn tangenten midt mellom $a$ og $b$. Hvor treffer den $x$-aksen?`, navn: "CAS som bevisverktøy", los: [
        { t: D`Utforsk med tall først. $f(x)=\frac{1}{4}(x+2)(x-2)(x-3)$ har nullpunktene $-2$, 2 og 3. Midt mellom $-2$ og 2 er $x=0$. Tangenten der ser ut til å gå gjennom det tredje nullpunktet, $(3, 0)$.`, f: graf({ x: [-3, 5], y: [-3, 5], steg: 1, h: 270, b: 300, f: [{ f: x => .25 * (x * x - 4) * (x - 3), navn: "f", navnX: -1.7, ved: 1 }, { f: x => 3 - x, farge: "oransje", stiplet: true, navn: "tangenten", navnX: 1.2, ved: 1, dx: 8 }], punkt: [{ x: 0, y: 3, farge: "rod" }, { x: 3, y: 0, farge: "rod" }] }) },
        D`Er det tilfeldig? Bruk bokstaver, så gjelder det alle. $f(x)=k(x-a)(x-b)(x-c)$, midtpunktet er $m=\frac{a+b}{2}$, og tangenten er $y=f(m)+f'(m)(x-m)$.`,
        { t: D`Vi ber CAS finne hvor $y=0$:`, f: cas([["f(x) := k*(x - a)*(x - b)*(x - c)", D`$f(x)=k(x-a)(x-b)(x-c)$`], ["m := (a + b)/2", D`$m=\frac{a+b}{2}$`], ["Løs(f(m) + f'(m)*(x - m) = 0, x)", D`$x=c$`]]) },
        D`Svaret er $x=c$ uansett hva $a$, $b$, $c$ og $k$ er (når $k\neq 0$ og $a\neq b$). Tangenten går *alltid* gjennom det tredje nullpunktet. CAS gjorde regningen, men ideen og oversettelsen var våre.`] },
      { feil: D`CAS sier $x=1,41421356$. Det er den eksakte løsningen.`, rett: D`Mange CAS har to knapper eller kommandoer, én for eksakte svar og én for tilnærmede. Den eksakte løsningen er $\sqrt{2}$. Får du mange desimaler, er tallet avrundet.` },
      { tenk: D`Et CAS svarer med en tom liste, { }, når du ber om å løse $x^2-4x+5=0$. Er det en feil?`, svar: D`Nei. Den tomme listen betyr at likningen ikke har noen reell løsning. Diskriminanten er $16-20=-4$.` }
    ], oppg: [
      { grad: 2, sp: D`Et teater solgte 340 billetter for 68 100 kr. Barnebilletter koster 120 kr og voksenbilletter 250 kr. Sett opp likningene og løs dem med CAS.`, svar: D`$b+v=340$ og $120b+250v=68\,100$ gir $b=130$ og $v=210$.` },
      { grad: 3, sp: D`Lag et regneark som viser hvordan 20 000 kr vokser med 4 % rente per år. Når passerer beløpet 30 000 kr? Kontroller med en eksponentiallikning.`, svar: D`Etter 11 år er det 30 789 kr (29 605 kr etter 10). $\frac{\lg 1,5}{\lg 1,04}\approx 10,3$.` },
      { grad: 4, sp: D`$f(x)=x^3+ax^2+bx$ har et bunnpunkt i $(2, -4)$. Finn $a$ og $b$, gjerne med CAS. Hva er koordinatene til toppunktet?`, svar: D`$f(2)=-4$ og $f'(2)=0$ gir $8+4a+2b=-4$ og $12+4a+b=0$. $a=-3$ og $b=0$. Toppunkt $(0, 0)$.` },
      { grad: 5, sp: D`La $f(x)=x^3-3p^2x+q$ med $p>0$. Vis at midtpunktet mellom toppunktet og bunnpunktet alltid ligger på grafen. Prøv uten CAS først.`, svar: D`$f'(x)=3x^2-3p^2=0$ gir $x=\pm p$. $f(-p)=2p^3+q$ og $f(p)=-2p^3+q$. Midtpunktet er $(0, q)$, og $f(0)=q$.` }
    ] },
  { navn: "Problemløsing", ferd: ["m11-problemlosing"], antall: 1, inn: [
      D`En oppgave du vet hvordan du skal løse, er en øvelse. Et **problem** er noe annet: Du ser ikke veien med en gang. Det er ikke et tegn på at du er dårlig i matematikk. Det er da matematikken begynner. Matematikeren George Pólya skrev i 1945 en berømt bok om hvordan man løser problemer. Rådene hans kan samles i fire punkter.`,
      { regel: D`1. **Forstå.** Hva er gitt, og hva skal finnes? Tegn, og sett navn på det ukjente.
        2. **Lag en plan.** Har du løst noe som ligner? Hvilken strategi passer?
        3. **Gjennomfør.** Ett steg om gangen, og begrunn hvert av dem.
        4. **Se tilbake.** Er svaret rimelig? Kunne det vært gjort enklere? Hva om tallene var andre?`, navn: "Pólyas fire trinn" },
      D`Når du står fast i punkt 2, hjelper det å ha noen strategier i verktøykassa.

      - **Gjør problemet mindre.** Prøv med 1, 2 og 3 i stedet for 100.
      - **Se etter et mønster**, og finn ut hvorfor det er der.
      - **Gå baklengs** fra svaret.
      - **Tegn**, eller lag en tabell.
      - **Prøv systematisk**, gjerne med et program.
      - **Gjett og forbedre.** En dårlig gjetning forteller hvilken vei du skal gå.`,
      { eks: D`Hvor mange diagonaler har en 20-kant?`, navn: "Gjør problemet mindre", los: [
        D`Tegn små utgaver: En firkant har 2, en femkant 5, en sekskant 9. Økningen er 3, så 4.`,
        D`*Hvorfor?* Fra hvert hjørne går det diagonaler til alle hjørner unntatt hjørnet selv og de to naboene. Det blir $n-3$ fra hvert, altså $n(n-3)$ til sammen.`,
        D`Men da er hver diagonal telt to ganger, én fra hver ende. Antallet er $\frac{n(n-3)}{2}$. Kontroll: $n=6$ gir $\frac{6\cdot 3}{2}=9$.`,
        D`En 20-kant har $\frac{20\cdot 17}{2}=170$ diagonaler.`] },
      D`Legg merke til at vi ikke stoppet ved mønsteret 2, 5, 9. Vi spurte *hvorfor*. Det er viktig, for mønstre kan lure deg.`,
      { f: F.svg(520, 150, [2, 3, 4, 5].map((k, i) => { const cx = 66 + i * 129, r = 48, P = [...Array(k)].map((_, j) => { const a = (90 + 360 * j / k + (k === 4 ? 45 : 0) + (j === 1 ? 9 : 0)) * Math.PI / 180; return [cx + r * Math.cos(a), 60 - r * Math.sin(a)]; }); return `<circle cx="${cx}" cy="60" r="${r}" fill="${FARGE.gul}" fill-opacity=".25" stroke="${FARGE.ink}" stroke-width="2.2"/>` + P.flatMap((p, a) => P.slice(a + 1).map(q => F.linje(p[0], p[1], q[0], q[1], { f: "bla", b: 1.8 }))).join("") + P.map(p => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="4.5" fill="${FARGE.rod}"/>`).join("") + tx(cx, 138, k + " punkter: " + [, , 2, 4, 8, 16][k], { s: 14.5 }); }).join(""), { alt: "Sirkler med 2, 3, 4 og 5 punkter der alle er forbundet", maks: 600 }), t: "Punkter på en sirkel er forbundet med rette linjer. Hvor mange områder deles sirkelen i?" },
      { eks: D`Figuren viser 2, 4, 8 og 16 områder. Hvor mange blir det med 6 punkter?`, navn: "Mønsteret som lurer", los: [
        D`Alle vil svare 32. Tegn det og tell nøye. Det blir høyst **31**.`,
        D`Doblingen var tilfeldig. Fire tall som passer, beviser ingenting, akkurat som Eulers primtallsformel i kapittel 13.`,
        D`Lærdommen: Et mønster er en *idé*. Finn en grunn til at det må fortsette, eller prøv ett tilfelle til.`] },
      { eks: D`I den kinesiske regneboka *Sunzi Suanjing*, som trolig er rundt 1600 år gammel, står denne oppgaven: Et ukjent antall ting gir rest 2 når de telles tre og tre, rest 3 når de telles fem og fem, og rest 2 når de telles sju og sju. Hvor mange er det?`, navn: "Prøv systematisk", los: [
        { t: D`Oversett hvert krav til en betingelse, og la en løkke prøve alle tallene.`, f: kode(["for n in range(1, 400):", "    if n % 3 == 2 and n % 5 == 3 and n % 7 == 2:", "        print(n)"], { ut: ["23", "128", "233", "338"] }) },
        D`Det minste svaret er 23, som også er svaret i boka. Kontroll: $23=7\cdot 3+2=4\cdot 5+3=3\cdot 7+2$.`,
        D`Se tilbake: Avstanden mellom svarene er alltid 105. Hvorfor? Fordi $105=3\cdot 5\cdot 7$. Legger vi til 105, endres ingen av restene. Det finnes altså uendelig mange svar.`] },
      { eks: D`To motsatte hjørner er klippet av et sjakkbrett, så 62 ruter er igjen. Kan de dekkes nøyaktig med 31 dominobrikker, der hver brikke dekker to naboruter?`, navn: "Finn det som ikke endrer seg", los: [
        { t: D`Du kan prøve lenge. Se heller på fargene.`, f: F.svg(190, 190, (() => { let s = ""; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { if (r === 0 && c === 7 || r === 7 && c === 0) continue; s += `<rect x="${7 + c * 22}" y="${7 + r * 22}" width="22" height="22" fill="${(r + c) % 2 ? FARGE.ink : "var(--kort)"}" fill-opacity="${(r + c) % 2 ? .55 : 1}" stroke="${FARGE.ink}" stroke-width="1"/>`; } return s + `<rect x="75" y="75" width="40" height="18" rx="4" fill="${FARGE.oransje}" fill-opacity=".85" stroke="${FARGE.ink}" stroke-width="1.6"/>`; })(), { alt: "Sjakkbrett uten to motsatte hjørner, med én dominobrikke", maks: 210 }) },
        D`En dominobrikke dekker alltid én lys og én mørk rute, uansett hvordan den ligger. 31 brikker dekker altså 31 lyse og 31 mørke.`,
        D`To motsatte hjørner har *samme* farge. På figuren mangler to mørke, så det er 32 lyse og 30 mørke igjen.`,
        D`Det er umulig. Vi trengte ikke å prøve en eneste plassering. Det var nok å finne noe som alltid er likt.`] },
      { feil: D`En skriver bruker 6 minutter på en jobb, og en annen bruker 3 minutter. Sammen bruker de $\frac{6+3}{2}=4,5$ minutter.`, rett: D`To skrivere kan ikke være tregere enn den raskeste alene. Regn på hvor mye de gjør *per minutt*: $\frac{1}{6}+\frac{1}{3}=\frac{1}{2}$ jobb. Da tar det 2 minutter. En rask rimelighetstest hadde avslørt feilen.` },
      { tenk: D`Du går inn i en park med noen epler. Ved hver av tre porter gir du bort halvparten av det du har, og ett eple til. Til slutt har du ett igjen. Hvor mange hadde du?`, svar: D`Gå baklengs: Før hver port hadde du $2\cdot(\text{resten}+1)$. $1\to 4\to 10\to 22$. Du hadde 22.` }
    ], oppg: [
      { grad: 2, sp: D`Hvor mange kvadrater, store og små, finnes det på et sjakkbrett med 8 × 8 ruter? Start med 1 × 1, 2 × 2 og 3 × 3.`, svar: D`$1+4+9+16+25+36+49+64=204$` },
      { grad: 3, sp: D`Hva er det siste sifferet i $7^{100}$? Finn et mønster, og forklar hvorfor det fortsetter.`, svar: D`7, 9, 3, 1, 7, … gjentar seg hver fjerde gang, for det siste sifferet bestemmes bare av det forrige. 100 er delelig med 4, så svaret er 1.` },
      { grad: 4, sp: D`Gang sammen alle hele tall fra 1 til 100: $1\cdot 2\cdot 3\cdot\text{…}\cdot 100$. Hvor mange nuller slutter svaret på? Tips: En null på slutten betyr at tallet er delelig med 10.`, linjer: 4, svar: D`24. Hver null trenger en faktor 2 og en faktor 5, og det er femmerne det er færrest av. 20 av tallene er delelige med 5. Fire av dem, 25, 50, 75 og 100, har en femmer ekstra.` },
      { grad: 5, sp: D`100 skap står lukket på rad. Person 1 endrer alle skapene, person 2 endrer hvert andre, person 3 hvert tredje, og så videre til person 100. «Endre» betyr å åpne et lukket skap og lukke et åpent. Hvilke skap er åpne til slutt, og hvorfor?`, linjer: 5, svar: D`Skap $n$ endres én gang for hver faktor i $n$. Faktorene kommer i par, unntatt når $n$ er et kvadrattall. Skapene 1, 4, 9, 16, 25, 36, 49, 64, 81 og 100 er åpne.` }
    ] },
  { navn: "Test deg selv", km: "KM12756 KM12762", inn: [
      D`Dette er siste kapittel, og nå har du hele verktøykassa. En oppgave sier sjelden hvilket verktøy du skal ta fram. Det første du gjør, er derfor å tenke gjennom hva slags svar du trenger. Skal det være eksakt? Bruk hånd eller CAS. Skal det være et tall i en praktisk situasjon? Da holder det med en graf eller et program.

      **Skriv det du gjør**, også når maskinen regner. Den som leser, skal se hvilken likning du løste, hvilken kommando eller hvilket program du brukte, og hvordan du tolket svaret. Et naket tall er ikke en løsning. Tegner du en graf, skal aksene ha navn, og punktene du bruker, skal være merket.

      **Kontroller med noe annet.** Fant du nullpunktene med CAS, kan du se på grafen. Skrev du et program, kan du prøve det på et tilfelle du kan regne ut for hånd. To ulike veier til samme svar er den beste sikkerheten du kan få.`,
      { eks: D`En trekule med radius 10 cm flyter i vann. Tettheten er 60 % av vannets, så 60 % av volumet ligger under vannflaten. Når $h$ cm av kula er under vann, er volumet av den delen $\frac{\pi h^2(30-h)}{3}$. Hvor dypt ligger kula?`, navn: "Når likningen har for mange svar", los: [
        D`Volumet av hele kula er $\frac{4}{3}\pi\cdot 10^3=\frac{4000\pi}{3}$. Likningen blir $\frac{\pi h^2(30-h)}{3}=0,6\cdot\frac{4000\pi}{3}$.`,
        D`Gang med 3 og del på $\pi$: $h^2(30-h)=2400$, altså $h^3-30h^2+2400=0$.`,
        { t: D`Heltallene som går opp i 2400, gir ingen løsning. Vi bruker CAS med tilnærmede svar:`, f: cas([["NLøs(h^3 - 30h^2 + 2400 = 0)", D`$h=-7,95$, $h=11,34$, $h=26,61$`]]) },
        D`Kula er 20 cm høy, så $0<h<20$. Den eneste mulige er $h\approx 11,3$.`,
        D`Rimelig? Er 50 % under vann, er $h=10$. Med 60 % må $h$ være litt større. Det stemmer. Kula ligger 11,3 cm nede i vannet.`] },
      { f: graf({ x: [-10, 30], y: [-1800, 3000], steg: 5, stegY: 1000, h: 230, b: 400, xnavn: "h", ynavn: "", f: [{ f: x => x ** 3 - 30 * x * x + 2400 }], punkt: [{ x: 11.341, y: 0, farge: "rod" }] }, M => `<rect x="${n1(M.X(0))}" y="${n1(M.Y(3000))}" width="${n1(M.X(20) - M.X(0))}" height="${n1(M.Y(-1800) - M.Y(3000))}" fill="${FARGE.gul}" opacity=".22"/>`), t: D`$y=h^3-30h^2+2400$. Bare det gule området, der $0<h<20$, har mening for kula.` },
      { eks: D`Et program skal finne to positive hele tall med sum 100 og størst mulig produkt av det første og kvadratet av det andre. Skriv programmet, og kontroller med derivasjon.`, navn: "To veier til samme svar", los: [
        { t: D`Prøv alle muligheter, og husk den beste så langt:`, f: kode(["best = 0", "for x in range(1, 100):", "    y = 100 - x", "    if x*y**2 > best:", "        best = x*y**2", "        svar = x", "print(svar, 100 - svar, best)"], { ut: ["33 67 148137"] }) },
        D`Med derivasjon: $f(x)=x(100-x)^2=x^3-200x^2+10\,000x$ og $f'(x)=3x^2-400x+10\,000$.`,
        D`$f'(x)=0$ gir $x=\frac{400\pm\sqrt{160\,000-120\,000}}{6}=\frac{400\pm 200}{6}$, altså $x=100$ eller $x=\frac{100}{3}\approx 33,3$. Den siste gir toppunktet.`,
        D`Programmet prøvde bare hele tall og fant 33. Det passer. Nå vet vi også at svaret ville vært $33\frac{1}{3}$ hvis alle tall var lov.`] },
      D`De to metodene forteller ulike ting. Programmet gir et sikkert svar for hele tall, fordi det har prøvd *alle*. Derivasjonen gir det nøyaktige toppunktet og viser hvorfor det ligger der. Velg etter hva du blir spurt om.

      ### Før du leverer
      Gå tilbake til spørsmålet og les det en gang til. Har du svart på akkurat det? Har svaret riktig enhet? Er antall desimaler fornuftig? En kule flyter ikke 11,34137846 cm nede i vannet, for ingen har målt radien så nøyaktig. Har du et svar du ikke tror på, så skriv det. «Svaret virker for stort, men jeg finner ikke feilen» er mye bedre enn å late som ingenting.

      Du har nå vært gjennom hele 1T. Se tilbake på de første kapitlene. Der regnet du med potenser og løste likninger. Nå kan du bygge en modell, derivere den, løse likningen med et program du har laget selv, og forklare hvorfor svaret stemmer. Resten av matematikken bygger på akkurat disse ideene.`
    ], oppg: [
      { grad: 1, sp: UTEN + abc(D`Skriv på én linje, slik du ville skrevet det i et CAS:`, D`$\frac{x+2}{3x}$`, D`$\sqrt{x^2+9}$`, D`$2^{x-1}$`), svar: svar("(x + 2)/(3x)", "sqrt(x^2 + 9)", "2^(x - 1)") },
      { grad: 1, sp: UTEN + D`I A1 i et regneark står 200. I A2 står **=A1\*1,1**, og formelen er kopiert til A3. Hvilken formel står i A3, og hva er verdien?`, svar: D`**=A2\*1,1**, og verdien er 242.` },
      { grad: 2, sp: UTEN + D`Hva skriver programmet ut, og hva har det regnet ut?`, f: kode(["n = 1", "while 2**n < 1000:", "    n = n + 1", "print(n)"]), svar: D`10. Det finner det minste hele tallet $n$ der $2^n\geq 1000$.` },
      { grad: 2, sp: MED + D`Løs $x^3-4x^2+2=0$ med et digitalt verktøy. Oppgi svarene med to desimaler.`, svar: D`$x\approx -0,66$, $x\approx 0,79$ og $x\approx 3,87$` },
      { grad: 3, sp: UTEN + D`Figurtallene i et mønster er 1, 5, 13, 25, 41. Finn et mønster og en formel for figur $n$. Tips: $13=9+4$ og $25=16+9$.`, svar: D`$n^2+(n-1)^2=2n^2-2n+1$` },
      { grad: 3, sp: MED + D`Lag et program som finner hvor mange år det tar før 50 000 kr er blitt til 100 000 kr med 3,5 % rente per år. Kontroller med logaritmer.`, svar: D`21 år. $\frac{\lg 2}{\lg 1,035}\approx 20,1$, så grensen passeres i det 21. året.` },
      { grad: 4, sp: MED + D`Finn alle rettvinklede trekanter med hele tall som sider og hypotenus høyst 30. Bruk et program med to løkker inni hverandre. Hvor mange er det?`, svar: D`11: (3, 4, 5), (5, 12, 13), (6, 8, 10), (7, 24, 25), (8, 15, 17), (9, 12, 15), (10, 24, 26), (12, 16, 20), (15, 20, 25), (18, 24, 30) og (20, 21, 29).` },
      { grad: 4, sp: UTEN + D`En maler bruker $a$ timer på et gjerde, og en annen bruker $b$ timer. Vis at de sammen bruker $\frac{ab}{a+b}$ timer. Hva blir det hvis $a=b$, og er det rimelig?`, svar: D`Per time gjør de $\frac{1}{a}+\frac{1}{b}=\frac{a+b}{ab}$ av jobben, så tiden er det omvendte. $a=b$ gir $\frac{a}{2}$, halve tiden, som er rimelig.` },
      { grad: 5, sp: MED + D`En kjegle har sidekant 12 cm. Vis at volumet er $V(h)=\frac{\pi}{3}(144h-h^3)$ når høyden er $h$. Finn høyden som gir størst volum, og hvor stort det er.`, linjer: 4, svar: D`$r^2=144-h^2$ i $V=\frac{\pi r^2h}{3}$. $V'(h)=0$ gir $h^2=48$ og $h=4\sqrt{3}\approx 6,9$ cm. Volumet er ca. 696 cm³.` },
      { grad: 5, sp: MED + D`Halveringsmetoden trenger omtrent like mange runder for hver ny desimal. Hvor mange runder må til for å gjøre et intervall med bredde 1 smalere enn $10^{-12}$? Løs med logaritmer.`, svar: D`$2^n>10^{12}$ gir $n>\frac{12}{\lg 2}\approx 39,9$. Det trengs 40 runder.` }
    ] }
  ],
  sam: [
    D`En algoritme er en oppskrift av klare steg. Variabler, løkker, if og funksjoner er byggeklossene.`,
    D`Halveringsmetoden: Start med et intervall der $f$ skifter fortegn og er sammenhengende. Behold den halvdelen der fortegnet skifter.`,
    D`CAS regner eksakt og med bokstaver, graftegneren viser formen, regnearket gjentar, og et program kan prøve alt.`,
    D`Skriv parenteser rundt teller, nevner, rot og eksponent når alt står på én linje.`,
    D`Verktøyet kjenner ikke situasjonen. Du må selv forkaste svar som ikke har mening.`,
    D`Står du fast: Forstå, lag en plan, gjennomfør og se tilbake. Gjør problemet mindre, finn et mønster, og spør hvorfor.`] }
]];
}
