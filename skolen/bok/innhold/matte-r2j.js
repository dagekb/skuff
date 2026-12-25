/* Matte R2, kapittel 10: Modeller av virkelige data. Hode og hjelpere står i matte-r2.js.
   Data: NOAA (CO₂), Ember og Our World in Data (solkraft), OFV (elbiler) og Statnett (strømforbruk). Tilpasningene er regnet ut med scipy. */
{
const { D, tx, n1, abc, svar, kode, cas, graf, areal, UTEN, MED } = BOKER["matte-r2"].hj;
const PI = Math.PI;
const CO2 = [408.72, 411.65, 414.21, 416.41, 418.53, 421.08, 424.61, 427.35];
const SOL = [256.01, 327.47, 444.65, 575.16, 697.94, 853.39, 1053.99, 1333.12, 1664.14, 2142.65, 2778.64];
const ELBIL = [3, 6, 13, 17, 16, 21, 31, 42, 54, 65, 79, 82, 89];
const P25 = [19.876, 19.413, 17.358, 15.091, 13.555, 12.773, 12.031, 12.886, 13.470, 15.377, 17.025, 18.314], P26 = [21.623, 21.451, 17.563, 15.701, 14.159, 13.170, 12.534, 13.055, 13.557, 15.432, 18.692];
const strom = t => 3.66 * Math.cos(PI / 6 * (t - 1.05)) + 15.6, logi = t => 100 / (1 + 29.6 * Math.exp(-.447 * t));
const pk = (a, f = "bla", x0 = 0) => a.map((y, i) => ({ x: i + x0, y, farge: f }));
const MND = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"], t1 = v => (Math.abs(v) < .05 ? "0,0" : (v < 0 ? "−" : "") + Math.abs(v).toFixed(1).replace(".", ","));
const aks = (o, ekstra) => graf({ ...o }, ekstra);
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 10 */
{ navn: "Modeller av virkelige data", laer: [
    "Velge funksjonstype ut fra hvordan tallene endrer seg, og finne modellen med regresjon",
    "Forklare hva regresjon gjør, og bruke residualer til å vurdere en modell",
    "Bruke eksponentielle og logistiske modeller, og forklare hvor den logistiske kommer fra",
    "Derivere og integrere en modell, og tolke svarene med riktig enhet",
    "Gjøre et helt modelleringsarbeid, fra spørsmål til vurdering"],
  inn: [
    D`Mellom klokka 8 og 9 den 7. januar 2026 ble det brukt mer strøm i Norge enn i noen time før. Det var kaldt i store deler av landet, og ovnene sto på. (Kilde: Statnett.) Noen må ha visst på forhånd at det kunne komme. Kraftverk og ledninger blir ikke bygd på en uke.

    Å vite på forhånd er det modeller er til. I kapittel 7 lagde vi modeller av tidevannet og daglengden, der naturen følger en klokke. Her er det folk som står bak tallene, og folk er mindre punktlige. Datasettene i dette kapitlet er ekte. De er valgt fordi de viser fire ulike former, og fordi hver av dem lurer den som bare ser på hvor godt kurven passer.`,
    { tab: [["Slik endrer tallene seg", "Funksjon", "Eksempel her"], ["like *mye* hver gang", "lineær", D`CO₂ i lufta over noen få år`], ["like mange *prosent* hver gang", "eksponentiell", "strøm fra sola"], ["prosentvis først, så mot en grense", "logistisk", "andel elbiler"], ["opp og ned i fast rytme", "sinus eller cosinus", "strømforbruk gjennom året"]], t: "Velg formen ut fra hvordan tallene endrer seg, og hvorfor, ikke ut fra hvilken kurve som ser penest ut." }
  ],
  del: [
/* ---------------------------------------------------------------- 10A */
  { navn: "Hva regresjon gjør", ferd: ["m13-modeller"], antall: [1, 1, 1, 1, 1], inn: [
      D`På Mauna Loa på Hawaii har forskere målt karbondioksid i lufta siden 1950-årene. Gjennomsnittet for hvert av årene fra 2018 til 2025 var 408,72, 411,65, 414,21, 416,41, 418,53, 421,08, 424,61 og 427,35 milliontedeler. (Kilde: NOAA.) Økningen er mellom 2,1 og 3,5 hvert år. Det ligner på en lineær vekst, men punktene ligger ikke nøyaktig på ei linje. Hvilken linje er *best*?`,
      { f: graf({ x: [-.6, 8.4], y: [404, 432], steg: 1, stegY: 5, b: 400, h: 260, xnavn: "t", ynavn: "", f: [{ f: t => 2.5945 * t + 408.739, farge: "rod", fra: 0, til: 8 }], punkt: pk(CO2) }), t: D`CO₂ på Mauna Loa, $t$ år etter 2018, i milliontedeler. Linja er funnet med regresjon.` },
      D`For hver måling kan vi finne et **residual**: den målte verdien minus verdien modellen gir. Er residualet positivt, ligger punktet over grafen. En god modell har små residualer, men vi kan ikke bare legge dem sammen, for positive og negative opphever hverandre. Derfor kvadrerer vi dem først.`,
      { regel: D`**Regresjon** med minste kvadraters metode finner den funksjonen av en *valgt type* som gjør summen

        $$S=\sum_{i=1}^{n}(y_i-f(x_i))^2$$

        så liten som mulig. Hver parentes er et residual.`, navn: "Regresjon" },
      D`Å gjøre noe så lite som mulig er en oppgave du kjenner. Vi deriverer. La oss se på det for ei rett linje. Det kan vises at den beste linja alltid går gjennom punktet $(\bar{x}, \bar{y})$, der strekene betyr gjennomsnitt. Da mangler vi bare stigningstallet.`,
      { eks: D`Linja $y=\bar{y}+a(x-\bar{x})$ skal passe best mulig med $n$ punkter. Finn $a$.`, navn: "Bevis", los: [
        D`La $u_i=x_i-\bar{x}$ og $v_i=y_i-\bar{y}$. Residualene er $v_i-au_i$, og summen er $S(a)=\sum(v_i-au_i)^2$.`,
        D`Gang ut: $S(a)=\sum v_i^2-2a\sum u_iv_i+a^2\sum u_i^2$. Alle summene er faste tall, så $S$ er en andregradsfunksjon av $a$.`,
        D`$S'(a)=-2\sum u_iv_i+2a\sum u_i^2=0$ gir $a=\frac{\sum u_iv_i}{\sum u_i^2}$.`,
        D`Tallet foran $a^2$ er positivt (når ikke alle $x$-verdiene er like), så det er et bunnpunkt.`] },
      { f: kode(["y = [408.72, 411.65, 414.21, 416.41,", "     418.53, 421.08, 424.61, 427.35]", "n = 8", "ts = sum(range(n))/n", "ys = sum(y)/n", "", "over = 0", "under = 0", "for i in range(n):", "    over = over + (i - ts)*(y[i] - ys)", "    under = under + (i - ts)**2", "a = over/under", "print(round(a, 3), round(ys - a*ts, 2))"], { ut: ["2.595 408.74"] }), t: D`Hele den lineære regresjonen på noen få linjer: $f(t)=2,595t+408,74$. Regnearket og GeoGebra gjør det samme.` },
      D`### Når er modellen god?
      Se på residualene: $-0,02$, 0,32, 0,28, $-0,11$, $-0,59$, $-0,63$, 0,30 og 0,45. De er små, under en milliontedel. Men de er ikke helt tilfeldige. Mange av samme fortegn ligger ved siden av hverandre. Et slikt mønster sier at modellen mangler noe.

      Enda viktigere er spørsmålet om hvor den gjelder. Setter vi inn $t=8$, får vi 429,5 for 2026, og det er et rimelig anslag. Setter vi inn $t=-58$, får vi 258 for 1960. Den virkelige verdien da var 316,91. Kurven er ikke rett, den krummer oppover, og over åtte år ser vi det bare ikke. **Gyldighetsområdet** til modellen er noen få år omkring målingene.

      Det gir en arbeidsmåte som gjelder for alle modeller: Velg type ut fra hva du vet om *situasjonen*. Finn tallene med regresjon. Se på residualene, og let etter mønster. Prøv modellen på et tall den ikke er laget av. Si hvor den gjelder.`,
      { feil: D`Et polynom av sjuende grad går gjennom alle de åtte punktene. Summen av kvadratene er null, så det er den beste modellen.`, rett: D`Den beskriver målingene perfekt og situasjonen elendig. Mellom punktene kan den svinge vilt, og rett utenfor stikker den av. Jo flere tall du kan stille på, jo bedre passer kurven med gamle data, og jo mindre sier den om nye.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En modell gir $f(3)=12,4$, og målingen er 11,9. Finn residualet. Ligger punktet over eller under grafen?`, svar: D`$11,9-12,4=-0,5$. Punktet ligger under.` },
      { grad: 2, sp: UTEN + D`Finn den beste rette linja *gjennom punktenes gjennomsnitt* for $(1, 2)$, $(2, 3)$ og $(3, 7)$ med formelen for $a$.`, svar: D`$\bar{x}=2$, $\bar{y}=4$. $\sum u_iv_i=(-1)(-2)+0+1\cdot 3=5$ og $\sum u_i^2=2$. $a=2,5$, og linja er $y=2,5x-1$.` },
      { grad: 3, sp: UTEN + D`Vis at det tallet $c$ som gjør $\sum_{i=1}^{n}(y_i-c)^2$ minst, er gjennomsnittet av $y_1, y_2, \ldots, y_n$.`, svar: D`$S'(c)=-2\sum(y_i-c)=-2\left(\sum y_i-nc\right)=0$ gir $c=\frac{1}{n}\sum y_i$. $S''(c)=2n>0$, så det er et minimum.` },
      { grad: 4, sp: D`Hvorfor kvadrerer vi residualene i stedet for å bruke absoluttverdien? Nevn én fordel og én ulempe. Hva gjør ett punkt som er skrevet feil, med kurven?`, svar: D`Fordel: Kvadratet er deriverbart overalt, så vi får en likning vi kan løse. Ulempe: Store avvik teller svært mye. Et residual på 10 veier like tungt som hundre på 1, så ett feilskrevet tall kan dra hele kurven til seg. Tegn derfor alltid punktene før du stoler på regresjonen.` },
      { grad: 5, sp: D`CO₂-nivået på Mauna Loa var 316,91 i 1960, 338,76 i 1980, 369,71 i 2000 og 414,21 i 2020. Undersøk om veksten er lineær, eksponentiell eller noe annet. Hva kan du si om verdien *minus* 280, som omtrent var nivået før industrialiseringen?`, svar: D`Økningen på 20 år er 21,9, 31,0 og 44,5, så den er ikke lineær. Forholdet mellom verdiene er 1,069, 1,091 og 1,120, så den er ikke eksponentiell heller. Minus 280 får vi 36,9, 58,8, 89,7 og 134,2 med forhold 1,59, 1,53 og 1,50. Det er nesten fast, så *tillegget* har vokst nær eksponentielt, med litt over 2 % i året.` }
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "Vekst med fast prosent", ferd: ["m13-eksponentiell"], antall: [1, 1, 1, 1, 1], inn: [
      D`Solceller sto for 256 terawattimer av verdens strøm i 2015. I 2025 var det 2779. (Kilder: Ember og Our World in Data. En terawattime er en milliard kilowattimer.) Deler vi hvert år på det forrige, får vi 1,28, 1,36, 1,29, 1,21, 1,22, 1,24, 1,26, 1,25, 1,29 og 1,30. Tallene hopper litt, men de holder seg rundt 1,27. Omtrent like mange *prosent* hvert år betyr eksponentiell vekst.`,
      { f: graf({ x: [-1, 11], y: [0, 3000], steg: 1, stegY: 500, b: 420, h: 280, xnavn: "t", ynavn: "TWh", f: [{ f: t => 256 * Math.exp(.2385 * t), farge: "rod", fra: 0, til: 10.2 }], punkt: pk(SOL) }), t: D`Strøm fra sola i verden, $t$ år etter 2015, og modellen $N(t)=256e^{0,2385t}$.` },
      { regel: D`En eksponentiell modell kan skrives $N(t)=N_0\cdot b^t$ eller $N(t)=N_0\cdot e^{kt}$, der $k=\ln(b)$.

        - $N'(t)=k\cdot N(t)$: Vekstfarten er hele tida proporsjonal med verdien.
        - Doblingstida er $\frac{\ln(2)}{k}$ når $k>0$. Den er den samme uansett når du begynner å telle.`, navn: "Eksponentiell modell" },
      { eks: D`Lag modellen av bare to tall: 256 i 2015 og 2779 i 2025. Finn doblingstida.`, navn: "To punkter er nok", los: [
        D`Med $t$ år etter 2015 er $N_0=256$, og $256\cdot b^{10}=2779$.`,
        D`$b=\left(\frac{2779}{256}\right)^{\frac{1}{10}}\approx 1,269$, og $k=\ln(b)\approx 0,2385$ når vi regner videre med alle desimalene i $b$.`,
        D`Doblingstida er $\frac{\ln(2)}{0,2385}\approx 2,9$ år.`,
        D`Prøve på et tall vi ikke brukte: $N(5)\approx 843$. Det virkelige tallet for 2020 var 853. Feilen er litt over en prosent.`] },
      D`### Se etter ei rett linje
      Øyet er dårlig til å avgjøre om en kurve er eksponentiell. Mange kurver krummer oppover. Men øyet er godt på rette linjer, og logaritmen gjør den ene om til den andre: $\ln(N)=\ln(N_0)+kt$. Plotter vi $\ln(N)$ mot $t$, skal punktene ligge på ei linje med stigningstall $k$.`,
      { f: graf({ x: [-1, 11], y: [5, 8.5], steg: 1, stegY: 1, b: 420, h: 220, xnavn: "t", ynavn: "ln N", f: [{ f: t => Math.log(256) + .2385 * t, farge: "rod", fra: 0, til: 10.2 }], punkt: pk(SOL.map(Math.log), "bla") }), t: D`De samme tallene, men med $\ln(N)$ på andreaksen. Punktene ligger nesten på ei linje. En svak bølge er likevel synlig.` },
      D`### Hvorfor ikke 23,85 prosent?
      I $e$-formen står det 0,2385, men produksjonen øker med 26,9 % i året. Begge tallene er riktige. $k$ er den prosentvise vekstfarten *akkurat nå*: $\frac{N'(t)}{N(t)}=0,2385$. I løpet av året vokser også det som er kommet til, og etter tolv måneder har det blitt $e^{0,2385}-1\approx 0,269$. Det er samme sak som rentesrente. For små tall er forskjellen liten, for $e^k\approx 1+k$. En vekst med $k=0,02$ gir 2,02 % i året.

      ### Hva sier den deriverte og integralet?
      $N'(10)=0,2385\cdot 2779\approx 663$. Enheten er terawattimer per år, *per år*: Produksjonen i 2025 økte så fort at den ett år senere ville vært omtrent 663 høyere om farten holdt seg. Økningen fra 2024 til 2025 var 636, så det stemmer godt.

      Integralet $\int_0^{10}256e^{0,2385t}\,dt=\frac{256}{0,2385}\left(e^{2,385}-1\right)\approx 10\,600$ er et anslag på all strøm solceller laget i løpet av de ti årene. Trapesmetoden på tallene i tabellen gir 10 610.

      ### Og så går det galt
      Sola sto for omtrent 9 % av verdens strøm i 2025. Modellen sier at produksjonen blir elleve ganger så stor på $\frac{\ln(1/0,09)}{0,2385}\approx 10$ år. Da skulle all strøm i verden, slik bruken er nå, komme fra sola i 2035, og fem år etter ville det vært mer enn tre ganger så mye som trengs. Det kan ikke fortsette. Fabrikker, ledninger, tak og netter setter en grense, og lenge før den er nådd, må veksten avta.

      Ingenting i tallene fra 2015 til 2025 varsler om det. Residualene er små, og den rette linja er rett. Advarselen kommer fra kunnskap om virkeligheten, ikke fra matematikken.`,
      { feil: D`Produksjonen økte med 985 % på ti år, altså 98,5 % per år.`, rett: D`Prosenter som bygger på hverandre, kan ikke deles likt. Vekstfaktoren for ti år er $\frac{2779}{256}\approx 10,86$, og vekstfaktoren for ett år er *tiende rot* av den: 1,269. Det er 26,9 % per år.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Et antall følger $N(t)=80\cdot 2^{\frac{t}{3}}$, der $t$ er timer. Hva er doblingstida, og hvor mange er det etter 12 timer?`, svar: D`3 timer. $80\cdot 2^4=1280$.` },
      { grad: 2, sp: MED + D`En verdi er 500 når $t=0$ og 740 når $t=4$. Lag en eksponentiell modell på formen $a\cdot e^{kt}$.`, svar: D`$e^{4k}=1,48$ gir $k=\frac{\ln(1,48)}{4}\approx 0,098$. $N(t)=500e^{0,098t}$.` },
      { grad: 3, sp: UTEN + D`Vis at en funksjon $N(t)=N_0e^{kt}$ har $N(t+T)=2N(t)$ for alle $t$ når $T=\frac{\ln(2)}{k}$. Hva er halveringstida når $k<0$?`, svar: D`$N_0e^{k(t+T)}=N_0e^{kt}\cdot e^{kT}=N(t)\cdot e^{\ln(2)}=2N(t)$. For $k<0$ er halveringstida $\frac{\ln(2)}{|k|}$.` },
      { grad: 4, sp: D`I 2010 kom 32 terawattimer fra sola. Hva gir modellen $N(t)=256e^{0,2385t}$ for 2010? Hva forteller forskjellen om vekstfarten før 2015?`, svar: D`$N(-5)=256e^{-1,19}\approx 78$. Det virkelige tallet var mindre enn halvparten av det. Altså vokste solkraften raskere før 2015 enn etter: Fra 2010 til 2015 ble den åttedoblet, en vekstfaktor på 1,52 per år.` },
      { grad: 5, sp: D`Regresjon med $a\cdot b^t$ på alle årene fra 2010 til 2025 gir $78,3\cdot 1,268^t$ med $t$ år etter 2010. For 2010 er det mer enn dobbelt så høyt som målt, men regresjonen er likevel den beste i kvadratsummens forstand. Forklar hvordan det er mulig, og foreslå en annen måte å tilpasse på.`, svar: D`Et avvik på 46 terawattimer i 2010 er enormt i prosent, men lite sammenlignet med avvik i 2025, da verdiene er nesten hundre ganger så store. Kvadratsummen bryr seg om avviket i terawattimer, så de siste årene bestemmer alt. Lineær regresjon på $\ln(N)$ teller avvik i *prosent* likt for alle år.` }
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Vekst med tak", ferd: ["m13-logistisk"], antall: [1, 1, 1, 1, 1], inn: [
      D`Hvor mange av de nye personbilene i Norge er elbiler? I 2012 var det 3 %. I årene etter gikk det til 6, 13, 17, 16, 21, 31, 42, 54, 65, 79 og 82, og i 2024 var det 89 %. (Kilde: Opplysningsrådet for veitrafikken, OFV.) Først lignet det på eksponentiell vekst. Men en andel kan ikke bli større enn 100 %, så det måtte flate ut.`,
      { f: graf({ x: [-1, 15], y: [0, 110], steg: 2, stegY: 20, b: 420, h: 270, xnavn: "t", ynavn: "%", f: [{ f: logi, farge: "rod", fra: 0, til: 14.6 }, { f: () => 100, farge: "graa", stiplet: true, fra: 0, til: 14.6 }], punkt: [...pk(ELBIL), { x: Math.log(29.6) / .447, y: 50, farge: "gul" }] }), t: D`Andelen elbiler blant nye personbiler, $t$ år etter 2012, og en logistisk modell. Det gule punktet er vendepunktet.` },
      { regel: D`En **logistisk** modell er

        $$N(t)=\frac{B}{1+ae^{-kt}}$$

        der $B$, $a$ og $k$ er positive. Tallet $B$ kalles **bæreevnen**, og $N(t)\to B$ når $t\to\infty$. Veksten er raskest når $N=\frac{B}{2}$. Det skjer når $t=\frac{\ln(a)}{k}$, og da er vekstfarten $\frac{kB}{4}$.`, navn: "Logistisk modell" },
      D`### Hvor kommer formelen fra?
      Eksponentiell vekst betyr at vekstfarten er proporsjonal med det som *er* der. En elbil blir solgt fordi naboen har en. Med et tak må den også være proporsjonal med det som er *igjen*, for det kan bare bli flere elbilkjøpere blant dem som ennå ikke er det. Den enkleste modellen med begge deler er

      $$N'(t)=c\cdot N(t)\cdot(B-N(t))$$

      Er $N$ liten, er $B-N\approx B$, og veksten er nesten eksponentiell. Nærmer $N$ seg $B$, går veksten mot null.`,
      { eks: D`Vis at når $0<N<B$ og $N'=cN(B-N)$, er $N$ en logistisk funksjon.`, navn: "Bevis", los: [
        D`Del på $N(B-N)$, som er positivt, og integrer begge sidene: $\int\frac{N'(t)}{N(t)(B-N(t))}\,dt=\int c\,dt$.`,
        D`Substitusjonen $y=N(t)$ gjør venstresiden til $\int\frac{1}{y(B-y)}\,dy$, og den tok vi i kapittel 4: $\frac{1}{B}(\ln(y)-\ln(B-y))$.`,
        D`$\frac{1}{B}\ln\left(\frac{N}{B-N}\right)=ct+C_1$. Sett $k=cB$, og opphøy: $\frac{N}{B-N}=e^{kt+BC_1}=\frac{1}{a}e^{kt}$, der $a=e^{-BC_1}$.`,
        D`Snu brøkene: $\frac{B-N}{N}=ae^{-kt}$, altså $\frac{B}{N}=1+ae^{-kt}$. Dermed er $N=\frac{B}{1+ae^{-kt}}$.`] },
      D`Beviset gir vekstfarten gratis. $N(B-N)$ er en andregradsfunksjon av $N$ med nullpunkter i 0 og $B$, så den er størst midt imellom, når $N=\frac{B}{2}$. Da er $N'=c\cdot\frac{B}{2}\cdot\frac{B}{2}=\frac{kB}{4}$. Vi slapp å derivere brøken to ganger.`,
      { eks: D`Regresjon med bæreevne 100 gir $N(t)=\frac{100}{1+29,6e^{-0,447t}}$ for elbilene. Når var veksten størst, og hvor stor var den? Hva gir modellen for 2025?`, navn: "Elbilene", los: [
        D`$t=\frac{\ln(29,6)}{0,447}\approx 7,6$, altså mellom 2019 og 2020.`,
        D`Vekstfarten var da $\frac{0,447\cdot 100}{4}\approx 11,2$ prosentpoeng i året.`,
        D`2025: $N(13)=\frac{100}{1+29,6e^{-5,811}}\approx 91,9$ %.`,
        D`Det virkelige tallet ble 95,9 % (Norsk elbilforening). Modellen var fire prosentpoeng for forsiktig.`] },
      D`Beviset gir oss også en ny rett linje å se etter. Steg 3 sier at $\ln\left(\frac{N}{B-N}\right)=kt-\ln(a)$. Vet vi hva $B$ er, kan vi regne ut venstresiden for hver måling og se om punktene ligger på linje. For elbilene gjør de omtrent det. Avvikene er størst i 2014 og 2015, da salget gikk raskere enn kurven.

      ### Hvem bestemmer taket?
      Vi satte $B=100$ fordi vi vet hva en prosentandel er. Lar vi programmet velge $B$ fritt, får vi omtrent 109. Kurven passer da litt bedre med punktene, men den lover en framtid der 109 av 100 nye biler er elbiler. Regresjonen vet ikke hva tallene betyr. Det gjør du.

      Legg også merke til hva modellen *ikke* sier. Den forklarer ikke avgiftsfritak, bedre batterier eller flere ladestasjoner. De som bestemte reglene, visste om dem. Kurven beskriver resultatet, og hadde Stortinget endret avgiftene brått i 2018, ville den ikke visst noe om det.

      Akkurat som med solkraften kunne ingen i 2016 sett av tallene alene hvor det bar. Da sto andelen stille på 17 og 16 % i to år. Det er lett å finne en logistisk kurve når halve S-en er tegnet. Det er vanskelig før vendepunktet, fordi begynnelsen passer nesten like godt med mange ulike tak.`,
      { feil: D`I $N(t)=\frac{100}{1+29,6e^{-0,447t}}$ er startverdien 29,6.`, rett: D`Sett inn $t=0$: $N(0)=\frac{100}{1+29,6}\approx 3,3$. Tallet $a$ sier hvor mange ganger så mye som *mangler* i forhold til det som er der: $a=\frac{B-N(0)}{N(0)}$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$N(t)=\frac{600}{1+5e^{-0,2t}}$. Finn bæreevnen og startverdien.`, svar: D`600 og $\frac{600}{6}=100$.` },
      { grad: 2, sp: UTEN + D`Når vokser $N(t)=\frac{600}{1+5e^{-0,2t}}$ raskest, og hvor stor er vekstfarten da?`, svar: D`$t=\frac{\ln(5)}{0,2}=5\ln(5)$ og $\frac{0,2\cdot 600}{4}=30$ per tidsenhet.` },
      { grad: 3, sp: MED + D`I ei bygd med 800 innbyggere kjenner 20 til et rykte når $t=0$ og 100 når $t=2$ dager. Lag en logistisk modell, og finn når halve bygda kjenner ryktet.`, svar: D`$B=800$ og $a=\frac{780}{20}=39$. $1+39e^{-2k}=8$ gir $k=\frac{1}{2}\ln\left(\frac{39}{7}\right)\approx 0,859$. Halvparten når $t=\frac{\ln(39)}{0,859}\approx 4,3$ dager.` },
      { grad: 4, sp: UTEN + D`Vis at grafen til en logistisk funksjon er symmetrisk om vendepunktet. Hint: La $t_0=\frac{\ln(a)}{k}$, og regn ut $N(t_0+s)+N(t_0-s)$.`, svar: D`$ae^{-k(t_0+s)}=e^{-ks}$, så $N(t_0+s)=\frac{B}{1+e^{-ks}}$ og $N(t_0-s)=\frac{B}{1+e^{ks}}=\frac{Be^{-ks}}{e^{-ks}+1}$. Summen er $B$. Verdiene ligger altså like langt over og under $\frac{B}{2}$.` },
      { grad: 5, sp: D`Kan strøm fra sola beskrives med en logistisk modell? Hvilket tak ville du valgt, og hvorfor er valget vanskelig? Hva slags opplysninger ville du lett etter?`, svar: D`Formen er rimelig, for veksten må avta. Taket er vanskelig fordi vi ennå er langt under det: Tallene passer nesten like godt med 10 000 som med 50 000 terawattimer. Dessuten kan verdens samlede strømbruk vokse, så taket flytter seg. Nyttige opplysninger: total strømbruk nå og framover, hvor mye som kan lagres til natta, og areal og pris.` }
    ] },
/* ---------------------------------------------------------------- 10D */
  { navn: "Et helt arbeid: strømmen i Norge", ferd: ["m13-datasett", "m13-analyse"], antall: [1, 1, 2, 2, 1], inn: [
      D`Nå følger vi ett datasett hele veien, slik du skal gjøre når læreren gir deg en modelleringsoppgave. Spørsmålet er: *Hvordan varierer strømforbruket i Norge gjennom året, og kan en modell laget av 2025 si noe om 2026?*

      ### 1. Skaff tall, og vær kritisk til dem
      Statnett publiserer forbruket i Norge for hvert døgn. Vi har regnet ut gjennomsnittlig effekt for hver måned, målt i gigawatt. (En gigawatt er en million kilowatt.) For november 2025 manglet en del døgn i datasettet, så det gjennomsnittet bygger på 22 dager. Det skriver vi ned, for den som leser arbeidet, må få vite det.

      Et månedsgjennomsnitt er et valg. Døgntallene hopper opp og ned med ukedagene, for kontorer og fabrikker bruker mindre i helgene. Når vi tar gjennomsnittet over en måned, forsvinner det hoppet, og rytmen gjennom året kommer fram. Prisen er at alt som er kortere enn en måned, også forsvinner. Husk det til steg 7.`,
      { tab: [["Måned", "2025", "Modell", "2026", "Avvik 2026"], ...MND.map((m, i) => [m, t1(P25[i]), t1(strom(i + 1)), i < 11 ? t1(P26[i]) : "–", i < 11 ? t1(P26[i] - strom(i + 13)) : "–"])], t: "Gjennomsnittlig strømforbruk i gigawatt. Kilde for målingene: Statnett. Modellen er laget bare av tallene for 2025. Avvikene er regnet ut før avrunding." },
      D`### 2. Velg type
      Tallene er høye om vinteren og lave om sommeren. Forklaringen er oppvarming og lys, og begge følger sola. Det gjentar seg hvert år. Vi velger cosinus, fordi kurven er på topp nær starten av året, og vi *låser* perioden til 12 måneder. La $t=1$ være januar 2025, $t=2$ februar og så videre.

      ### 3. Finn tallene
      For hånd: Største verdi er 19,9 og minste er 12,0. Det gir $d\approx 15,95$ og $A\approx 3,9$. Slik gjorde vi det i kapittel 7, og det bruker bare to av de tolv målingene. Er en av dem uvanlig, blir hele modellen skjev. Regresjon bruker alle tolv og gir

      $$E(t)=3,66\cos\left(\frac{\pi}{6}(t-1,05)\right)+15,60$$`,
      { f: graf({ x: [-1.5, 25], y: [8, 24], steg: 3, stegY: 4, b: 470, h: 280, xnavn: "t", ynavn: "GW", f: [{ f: strom, farge: "rod", fra: 1, til: 24 }], punkt: [...pk(P25, "bla", 1), ...pk(P26, "oransje", 13)], linje: [{ x1: 12.5, y1: 8, x2: 12.5, y2: 23.4, farge: "graa", stiplet: true }] }, M => tx(M.X(6.8), M.Y(22.6), "2025", { s: 16, f: "bla" }) + tx(M.X(19), M.Y(22.6), "2026", { s: 16, f: "oransje" })), t: D`Modellen er laget av de blå punktene og prøvd på de oransje.` },
      D`### 4. Se på avvikene
      For 2025 er største avvik 0,6 gigawatt. Det er 4 % av gjennomsnittet. Ser du nøye etter, er det et mønster: Forbruket faller litt raskere om våren og ligger litt høyere midt på sommeren enn cosinus. Den virkelige kurven er altså flatere i bunnen og spissere på toppen enn modellen. Industri, varmtvann og kjøleskap bruker strøm hele året, så forbruket går aldri like langt ned som det går opp.

      ### 5. Bruk derivasjon og integrasjon
      Modellen er en funksjon, og nå kan den svare på spørsmål som tabellen ikke gjør.`,
      { eks: D`Når øker forbruket raskest, og hvor fort? Hvor mye energi brukes på ett år? Hvor mye mer brukes i vinterhalvåret enn om forbruket hadde vært jevnt?`, navn: "Analyse av modellen", los: [
        D`$E'(t)=-3,66\cdot\frac{\pi}{6}\sin\left(\frac{\pi}{6}(t-1,05)\right)$ er størst når sinus er $-1$: $t-1,05=9$, altså $t\approx 10,05$. Det er i oktober.`,
        D`Farten er da $3,66\cdot\frac{\pi}{6}\approx 1,9$ gigawatt per måned. Tabellen: Fra september til oktober økte det med 1,9.`,
        D`Over et helt år er integralet av cosinusleddet null, så gjennomsnittet er 15,60 gigawatt. Et år har 8760 timer: $15,60\cdot 8760\approx 136\,700$ gigawattimer, altså 137 terawattimer. Regner vi måned for måned med målingene, får vi 136.`,
        D`Fra $t=10,05$ til $t=16,05$ ligger grafen over likevektslinja. Arealet mellom dem er $\int 3,66\cos(\ldots)\,dt=2\cdot 3,66\cdot\frac{6}{\pi}\approx 14,0$ gigawattmåneder.`,
        D`En måned er omtrent 730 timer, så det blir omtrent 10 terawattimer. Så mye må produseres ekstra om vinteren, og like mye mindre trengs om sommeren.`] },
      D`Enhetene er halve tolkningen. Den *deriverte* har enheten til $E$ delt på enheten til $t$: gigawatt per måned. *Integralet* har enheten til $E$ ganget med enheten til $t$: gigawatt ganger måneder, som er en energi. Gjennomsnittet av en funksjon er $\frac{1}{b-a}\int_a^bf(t)\,dt$, og der blir enheten den samme som før.

      Er du uten modell, kan du svare på de samme spørsmålene rett fra tabellen. Bruk differanser i stedet for den deriverte, og trapeser eller rektangler i stedet for integralet. Slik kontrollerte vi begge svarene over.

      ### 6. Prøv den på noe nytt
      Så kommer prøven. Fra mars til oktober 2026 treffer modellen innenfor 0,7 gigawatt. Den har aldri sett de tallene, så det er bra. Men i januar og februar bommer den med 2,4 og 2,6. Hva skjedde? Statnett meldte om rekordforbruk 7. januar og forklarte det med kulden, og ifølge NVE var det 6 til 9 grader kaldere enn normalt i hele landet i den andre uka av året. Modellen kjenner datoen og ikke været.

      Et avvik på 2,5 gigawatt høres kanskje lite ut. Over en måned er det omtrent 1,8 terawattimer. I november 2026 er avviket 1,3. Tre av de elleve månedene har altså store positive avvik, og ingen har store negative. Da bør vi også spørre om forbruket er i ferd med å øke, slik at likevektslinja burde stige litt fra år til år. Ett år med data kan ikke svare på det heller.

      ### 7. Vurder, og si hva du ville gjort videre
      Modellen er god til å beskrive et *vanlig* år. Den kan brukes til å anslå energien gjennom et år og hvor mye som må spares til vinteren. Den må ikke brukes til å avgjøre hvor kraftige ledninger som trengs, for det er de kalde dagene som bestemmer det, og dem glatter månedsgjennomsnittet ut. Neste skritt ville vært å ta med temperaturen som en egen variabel, og flere år, så vi kan skille mellom et kaldt år og en varig endring.`,
      { eks: D`Hvorfor låste vi perioden til 12 måneder? Her er hva som skjer hvis regresjonen får velge den selv.`, navn: "Når modellen passer for godt", los: [
        D`Med tolv måneder og fire frie tall gir regresjonen perioden 14,2 måneder. Største avvik i 2025 er da 0,5 gigawatt, altså *mindre* enn før.`,
        D`Men i november 2026 gir den omtrent 13,3 gigawatt, og målingen var 18,7. Modellen har kommet i utakt med årstidene og tror at det er sommer.`,
        D`Ett år med tall kan ikke fortelle hvor langt et år er. Det visste vi fra før, og derfor la vi det inn.`] },
      { feil: D`Modellen er laget av virkelige tall og passer med 4 % feil. Altså viser den at sola styrer strømforbruket.`, rett: D`Modellen viser et *sammenfall* i tid. At oppvarming er forklaringen, vet vi av andre grunner. En god tilpasning er aldri et bevis for en årsak.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Vannføringen i ei elv er $f(t)$ kubikkmeter per time, der $t$ er timer. Hvilke enheter har $f'(t)$ og $\int_0^{24}f(t)\,dt$, og hva betyr de?`, svar: D`$f'(t)$: kubikkmeter per time, per time, altså hvor fort vannføringen endrer seg. Integralet: kubikkmeter, alt vannet som rant forbi på et døgn.` },
      { grad: 2, sp: UTEN + D`Finn gjennomsnittsverdien av $f(x)=x^2$ på $[0, 3]$. For hvilken $x$ har funksjonen den verdien?`, svar: D`$\frac{1}{3}\int_0^3x^2\,dx=3$. $x=\sqrt{3}$.` },
      { grad: 3, sp: D`Bruk tabellen til å anslå energien som ble brukt i juni, juli og august 2025, i terawattimer. Sammenlign med det modellen gir.`, svar: D`Gang hvert gjennomsnitt med antall timer i måneden (720, 744 og 744), og legg sammen. Målingene gir omtrent $27\,700$ gigawattimer, altså 27,7 terawattimer. Modellen gir $27\,100$. Den er omtrent 2 % for lav.` },
      { grad: 4, sp: D`Strømnettet må tåle det høyeste forbruket. I rekordtimen 7. januar 2026 ble det brukt 25,3 gigawattimer. Bruk tabellen til å forklare hvorfor gjennomsnittet for januar er et dårlig tall å bygge etter. Hva slags data ville du bedt om i stedet?`, svar: D`I den timen var effekten 25,3 gigawatt, mens snittet for januar var 21,6. Det er 17 % mer. Gjennomsnittet jevner ut forskjellen mellom natt og morgen, hverdag og helg, og kalde og milde dager. Man trenger timesverdier for mange år, gjerne sammen med temperaturen, og et anslag på hvor kaldt det kan bli.` },
      { grad: 4, sp: abc(D`En elev bruker regresjon med andregradsfunksjon på tallene for 2025 og får $p(t)=0,231t^2-3,22t+24,0$. Det største avviket er 1,2.`, D`Hva gir parabelen for januar 2026 ($t=13$) og for november 2026 ($t=23$)? Sammenlign med tabellen.`, D`Hvorfor er en parabel likevel nyttig hvis spørsmålet bare gjelder juli 2025?`), svar: svar(D`$p(13)\approx 21,2$, tilfeldigvis nær 21,6. $p(23)\approx 72,1$, og målingen var 18,7. Parabelen kommer aldri ned igjen.`, D`Nær bunnen er en cosinuskurve svært lik en parabel. Innenfor målingene er begge brukbare. Det er når vi går utenfor, at grunnen til å velge en form teller.`) },
      { grad: 5, sp: D`Finn et datasett om noe du bryr deg om, med minst åtte målinger. Gå gjennom de sju stegene i dette delkapitlet, og hold de to siste målingene utenfor regresjonen, så du har noe å prøve modellen på. Skriv en vurdering på en halv side.`, svar: D`Et godt svar har kilde og dato for tallene, begrunner formen ut fra situasjonen, viser residualene, bruker både den deriverte og integralet *der de betyr noe*, sammenligner med de to målingene som ble holdt utenfor, og sier hvor modellen ikke bør brukes.` }
    ] },
/* ---------------------------------------------------------------- 10E */
  { navn: "Test deg selv", ferd: [], km: "KM3121 KM3103 KM3120", inn: [
      D`På eksamen får du sjelden rådata. Du får en ferdig modell, og du skal bruke den og vurdere den uten datamaskin. Da er det derivasjonen, integralet og tolkningen som teller.`,
      { eks: D`Etter at et anlegg ble slått på, er produksjonen $f(t)=12te^{-\frac{t}{4}}$ enheter per time, der $t\geq 0$ er timer. Når er produksjonen størst? Hvor mye er produsert etter lang tid?`, navn: "Alt på en gang", los: [
        D`Produktregelen: $f'(t)=12e^{-\frac{t}{4}}-3te^{-\frac{t}{4}}=3e^{-\frac{t}{4}}(4-t)$. Null når $t=4$, positiv før og negativ etter.`,
        D`Størst er den etter 4 timer: $f(4)=\frac{48}{e}\approx 17,7$ enheter per time.`,
        D`Samlet mengde fram til $T$: Delvis integrasjon gir $\int_0^T12te^{-\frac{t}{4}}\,dt=\left[-48(t+4)e^{-\frac{t}{4}}\right]_0^T=192-48(T+4)e^{-\frac{T}{4}}$.`,
        D`Når $T\to\infty$, går det siste leddet mot null, for eksponentialfunksjonen vinner over $T$. Samlet produksjon nærmer seg 192 enheter.`,
        D`Vendepunkt: $f''(t)=\frac{3}{4}e^{-\frac{t}{4}}(t-8)$, så etter 8 timer *synker* produksjonen raskest. Etterpå avtar den, men saktere og saktere.`] },
      { f: areal({ x: [0, 26], y: [0, 20], steg: 4, stegY: 5, b: 420, h: 230, xnavn: "t", ynavn: "f", f: [{ f: t => 12 * t * Math.exp(-t / 4), farge: "bla" }], flate: { f: t => 12 * t * Math.exp(-t / 4), a: 0, b: 25, farge: "bla", o: .25 }, punkt: [{ x: 4, y: 48 / Math.E, farge: "rod" }, { x: 8, y: 96 / Math.E ** 2, farge: "gronn" }] }), t: D`Toppunktet (rødt) sier når produksjonen er størst. Vendepunktet (grønt) sier når den synker raskest. Hele arealet er 192.` },
      D`### Fire ord som må sitte
      - *Verdien* $f(t)$: hvor mye det er nå
      - *Vekstfarten* $f'(t)$: hvor fort det endrer seg nå
      - *Vendepunktet*, der $f''$ skifter fortegn: når endringen er raskest
      - *Integralet*: hvor mye det blir til sammen, når $f$ er en fart

      Det tredje ordet forveksles ofte med det første. I avisene heter det at noe «når toppen» når de mener at det øker saktere enn før. En epidemi er ikke på det verste når antall nye smittede er størst per dag. Da er den *raskest*. Flest syke på én gang er det noen dager senere, og antall som har vært smittet, øker helt til slutten.

      Er $f$ selv en mengde, for eksempel et antall mennesker, har integralet sjelden noen mening. Da er det gjennomsnittet, $\frac{1}{b-a}\int_a^bf(t)\,dt$, som er interessant.

      ### Hva må gjøres for hånd?
      Du skal kunne lage en lineær, en eksponentiell og en trigonometrisk modell av noen få tall, og en logistisk når bæreevnen er oppgitt. Du skal kunne derivere og integrere dem, løse likninger med $\ln$ og sinus, og tolke svarene. Selve regresjonen krever et digitalt verktøy. På eksamen kan du likevel få *resultatet* av en regresjon og bli bedt om å forklare hva det betyr.

      ### Slik skriver du en vurdering
      «Modellen er ganske bra» er ikke en vurdering. En god vurdering har tre deler: et *tall* (hvor store er avvikene?), et *område* (hvor gjelder den?) og en *grunn* (hvorfor passer formen, eller hvorfor slutter den å passe?). For eksempel: «Avvikene er under 5 % mellom 2015 og 2025. Modellen kan ikke brukes langt fram, fordi den gir mer solstrøm enn hele verden bruker før 2040.»

      ### Fire vanlige feller
      **Årstallet som variabel.** Sett $t=0$ i det første året. $1,269^{2025}$ er ikke et tall noen har bruk for.

      **Prosent og prosentpoeng.** Går en andel fra 16 til 21 %, har den økt med 5 prosentpoeng og med 31 %.

      **Størst verdi og størst vekst.** På toppen er veksten null.

      **Tilpasning og sannhet.** Små avvik sier at kurven passer med det som *har* skjedd. Om den passer med det som *skal* skje, avhenger av om årsakene er de samme. Skriv derfor alltid én setning om hva som må holde seg uendret for at modellen skal gjelde videre. Finner du ikke på noe, har du ikke tenkt lenge nok.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`En bestand følger $N(t)=\frac{900}{1+8e^{-0,5t}}$, der $t$ er år. Finn startverdien, og finn når bestanden er 600. Gi eksakt svar.`, svar: D`$N(0)=100$. $1+8e^{-0,5t}=1,5$ gir $e^{-0,5t}=\frac{1}{16}$ og $t=2\ln(16)=8\ln(2)$ år.` },
      { grad: 3, sp: UTEN + D`Temperaturen i et rom er $T(t)=20+4\sin\left(\frac{\pi}{12}t\right)$ grader, der $t$ er timer etter klokka 9. Finn gjennomsnittet fra klokka 9 til 21.`, svar: D`$20+\frac{1}{12}\int_0^{12}4\sin\left(\frac{\pi}{12}t\right)dt$. Integralet er $4\cdot\frac{12}{\pi}\cdot 2=\frac{96}{\pi}$. Gjennomsnittet er $20+\frac{8}{\pi}\approx 22,5$ grader.` },
      { grad: 3, sp: MED + D`Et stoff brytes ned med halveringstid 6 timer. Lag en modell $m(t)=m_0e^{-kt}$, og finn hvor lang tid det tar før 5 % er igjen.`, svar: D`$k=\frac{\ln(2)}{6}\approx 0,1155$. $e^{-kt}=0,05$ gir $t=\frac{\ln(20)}{0,1155}\approx 25,9$ timer.` },
      { grad: 4, sp: D`En avis skriver: «Andelen elbiler økte fra 82 til 89 %. Fortsetter det slik, er alle nye biler elbiler om under to år.» Vurder påstanden, både om regnestykket og om modellen bak.`, svar: D`Avisen regner lineært: 11 prosentpoeng med 7 i året er litt under 1,6 år. Men nær et tak avtar veksten, så en lineær modell passer ikke her. Den logistiske modellen gir 91,9 % for 2025 og nærmer seg aldri helt 100. (I 2025 ble det 95,9 %, så virkeligheten lå mellom de to.)` },
      { grad: 4, sp: UTEN + D`Funksjonen $f$ er positiv, og $F(t)=\int_0^tf(x)\,dx$. Grafen til $f$ har et toppunkt i $t=5$. Hva har grafen til $F$ der? Begrunn, og gi et eksempel fra virkeligheten.`, svar: D`Et vendepunkt. $F'=f$ og $F''=f'$, som skifter fortegn i $t=5$. $F$ vokser hele tida, og fortest akkurat da. Eksempel: Er $f$ nedbør per time, er $F$ alt som har falt, og det øker raskest når det regner mest.` },
      { grad: 5, sp: D`Vis at den logistiske funksjonen $N(t)=\frac{B}{1+ae^{-kt}}$ kan skrives $\frac{Be^{kt}}{e^{kt}+a}$, og bruk det til å finne $\int_0^TN(t)\,dt$. Hva blir gjennomsnittet av $N$ over $[0, T]$ når $T$ er svært stor?`, svar: D`Gang teller og nevner med $e^{kt}$. Med $u=e^{kt}+a$ er $du=ke^{kt}\,dt$, så integralet er $\frac{B}{k}\ln\left(\frac{e^{kT}+a}{1+a}\right)$. For stor $T$ er $\ln(e^{kT}+a)\approx kT$, så gjennomsnittet nærmer seg $\frac{B}{kT}\cdot kT=B$. Det er rimelig, for funksjonen er nesten lik $B$ nesten hele tida.` }
    ] }
  ],
  sam: [
    "Velg funksjonstype ut fra hvordan og hvorfor tallene endrer seg. La regresjon finne tallene.",
    D`**Regresjon** gjør summen av kvadratene av residualene minst mulig. Mønster i residualene betyr at noe mangler.`,
    D`**Eksponentiell:** $N'=kN$. Doblingstida er $\frac{\ln(2)}{k}$, og $\ln(N)$ mot $t$ blir ei rett linje.`,
    D`**Logistisk:** $N'=cN(B-N)$ gir $N(t)=\frac{B}{1+ae^{-kt}}$. Veksten er størst når $N=\frac{B}{2}$.`,
    D`**Enheter:** Den deriverte har enheten til $f$ per enhet av $t$. Integralet har enheten til $f$ ganget med enheten til $t$.`,
    "Prøv alltid modellen på tall den ikke er laget av, og si hvor den gjelder."],
  samf: F.svg(640, 176, (() => { const b = (x, f, t, g) => { let q = ""; for (let i = 0; i <= 40; i++) q += (i ? "L" : "M") + n1(x + 14 + i / 40 * 118) + " " + n1(146 - 92 * g(i / 40)); return `<rect x="${x}" y="4" width="148" height="166" rx="8" fill="${FARGE[f]}" fill-opacity=".14" stroke="${FARGE[f]}" stroke-width="2"/>` + F.linje(x + 14, 146, x + 136, 146, { b: 1.8, pil: true }) + F.linje(x + 14, 146, x + 14, 44, { b: 1.8, pil: true }) + `<path d="${q}" fill="none" stroke="${FARGE[f]}" stroke-width="4"/>` + tx(x + 74, 28, t, { s: 16 }); }; return b(4, "bla", "lineær", x => .12 + .7 * x) + b(166, "rod", "eksponentiell", x => .06 * Math.exp(2.7 * x)) + b(328, "oransje", "logistisk", x => .9 / (1 + 20 * Math.exp(-7 * x))) + b(490, "gronn", "periodisk", x => .5 + .38 * Math.cos(9.4 * x)); })(), { alt: "Fire typer modeller", maks: 640 })
}
]];
}
