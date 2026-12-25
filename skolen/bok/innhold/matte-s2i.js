/* Matematikk S2, kapittel 9: Normalfordelingen. Tabellen regnes ut av Phi i matte-s2.js og er kontrollert mot scipy (alle 350 verdiene). Vektene til de 500 eskene er simulert (random.seed(6), oppdiktet). */
{
const { D, kap, n1, tx, inni, graf, kode, abc, svar, UTEN, MED, phi, Phi, klokke, histo, ki, ztabell } = BOKER["matte-s2"].hj;
const VEKT = [1, 3, 6, 8, 24, 23, 40, 56, 64, 70, 59, 45, 45, 24, 17, 8, 3, 1, 3];
const E1 = [.1794, .1505, .122, .1012, .0814, .0643, .0532, .0445, .0393, .0282, .0247, .0207, .0174, .0126, .0109], E5 = [.0034, .0454, .1338, .1847, .1912, .1569, .1114, .0731, .0456, .0259, .0137, .0069, .0044, .0016, .0008], E30 = [0, 0, 0, 0, .0012, .0086, .0629, .1915, .351, .4318, .3996, .2873, .1518, .074, .025, .0098, .004, .0013, .0002, 0];
const SN = [1237.94, 1238.16, 1241.05, 1240.16, 1240.3, 1240.66, 1240.12, 1240.26, 1238.82, 1240.76, 1238.17, 1240.69, 1239.04, 1240.46, 1241.15, 1240.26, 1239.89, 1239.65, 1239.68, 1240.06];
const nf = (m, s) => x => phi((x - m) / s) / s;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 9 */
{ navn: "Normalfordelingen", laer: [
    "Regne ut sannsynligheter i normalfordelingen med tabell, også baklengs",
    "Avgjøre når normalfordelingen kan brukes, og når den ikke bør brukes",
    "Forklare sentralgrensesetningen og bruke den på summer og gjennomsnitt",
    "Lage et konfidensintervall og si nøyaktig hva de 95 prosentene betyr"],
  inn: [
    D`Mandag 1. mars 2027 kom det en lastebil med en pall. 500 esker, pakket i plast, med gult lokk. Kasim ville åpne en med det samme.

    «Ikke rør», sa Ylva. «En åpnet eske er en brukt eske.»

    Hun hentet kjøkkenvekten i stedet. Trykkeriet hadde skrevet at en ferdig pakket eske skal veie 1240 gram, med et standardavvik på 6. Ylva veide alle 500. Det tok hele kvelden. Snittet ble 1240,2 gram og standardavviket 6,1.

    Hun tegnet tallene opp på baksiden av fraktseddelen, og der sto den. Den samme formen som dukker opp når du måler høyden til rekrutter, blodtrykk, lengden på skruer og feilene i astronomiske målinger. En klokke.`,
    { f: histo(VEKT, { x0: 1221.5, w: 2, steg: 10, xnavn: "gram", ny: 54, f: x => 1000 * phi((x - 1240) / 6) / 6, h: 230, b: 420 }), t: "Vekten av 500 esker (oppdiktet), i klasser på to gram. Kurven er normalfordelingen med forventningsverdi 1240 og standardavvik 6." }],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Klokka og tabellen", ferd: ["m13-normalfordeling"], antall: [1, 0, 0, 1, 1], inn: [
      D`Kurven i figuren har en formel, og den er ikke pen:`,
      { regel: D`$X$ er **normalfordelt** med forventningsverdi $\mu$ og standardavvik $\sigma>0$ når tettheten er

        $$f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$

        Kurven er symmetrisk om $\mu$, har toppen der, og har vendepunkter i $\mu-\sigma$ og $\mu+\sigma$.`, navn: "Normalfordelingen" },
      D`To tall bestemmer alt. $\mu$ sier *hvor* klokka står, og $\sigma$ sier hvor *bred* den er. En bred klokke må være lav, for arealet er alltid 1.

      Faktoren foran, $\frac{1}{\sigma\sqrt{2\pi}}$, er der bare for at arealet skal bli nøyaktig 1. Du skal ikke integrere denne formelen. Den har ingen antiderivert vi kan skrive opp, som vi så i kapittel 3. Men for noen intervaller er arealene verdt å huske:`,
      { f: klokke({ del: [[-3, 3, "gul"], [-2, 2, "turkis"], [-1, 1, "bla"]], merk: [[-3, "μ−3σ"], [-2, "μ−2σ"], [-1, "μ−σ"], [0, "μ"], [1, "μ+σ"], [2, "μ+2σ"], [3, "μ+3σ"]], xnavn: "", b: 470, h: 210, fra: 3.5, til: 3.5, tekst: [[0, .42, "68 %"]] }), t: "68 prosent av arealet ligger innenfor ett standardavvik fra midten, 95 prosent innenfor to, og 99,7 prosent innenfor tre." },
      D`Eskene følger mønsteret ganske bra: 71 prosent av dem veier mellom 1234 og 1246 gram, og 96 prosent mellom 1228 og 1252.

      ### Én tabell for alle
      Det finnes uendelig mange normalfordelinger, men vi trenger bare én tabell. Trikset er å måle avstanden fra midten i *antall standardavvik*.`,
      { regel: D`Er $X$ normalfordelt med $\mu$ og $\sigma$, er

        $$Z=\frac{X-\mu}{\sigma}$$

        **standardnormalfordelt**, altså normalfordelt med forventningsverdi 0 og standardavvik 1. Derfor er

        $$P(X\leq x)=P\left(Z\leq\frac{x-\mu}{\sigma}\right)$$`, navn: "Standardisering" },
      D`At $Z$ har forventningsverdi 0 og standardavvik 1, følger av reglene for $aX+b$ i kapittel 7: Først trekker vi fra $\mu$, og så deler vi på $\sigma$. En eske på 1250 gram har $z=\frac{1250-1240}{6}\approx 1,67$. Tallet kalles **z-verdien**: Esken ligger 1,67 standardavvik over midten.

      Tabellen etter neste eksempel gir $P(Z\leq z)$, arealet til *venstre* for $z$. Den funksjonen kalles ofte $\Phi(z)$ (stor fi). Rad for heltallet og første desimal, kolonne for den andre desimalen: For $z=1,67$ går du til raden 1,6 og kolonnen 0,07 og finner 0,9525.`,
      { regel: D`- Til venstre: $P(X\leq x)$ leses rett av tabellen.
        - Til høyre: $P(X>x)=1-P(X\leq x)$.
        - Mellom: $P(a\leq X\leq b)=P(X\leq b)-P(X\leq a)$.
        - Negativ $z$: Bruk symmetrien.`, navn: "Fire slags arealer" },
      { eks: "Vekten av en eske er normalfordelt med forventningsverdi 1240 g og standardavvik 6 g. Hvor stor andel veier mer enn 1250 g? Mindre enn 1231 g? Mellom 1237 og 1249 g?", navn: "Tre arealer", los: [
        D`$P(X>1250)=1-P(Z\leq 1,67)=1-0,9525=0,0475$.`,
        D`$z=\frac{1231-1240}{6}=-1,5$. $P(Z\leq -1,5)=1-0,9332=0,0668$.`,
        D`Grensene er $z=-0,5$ og $z=1,5$. $P(Z\leq 1,5)=0,9332$ og $P(Z\leq -0,5)=1-0,6915=0,3085$. Forskjellen er $0,6247$.`,
        "Altså 4,8 prosent, 6,7 prosent og 62,5 prosent. Lag alltid en skisse: Da ser du om svaret skal være over eller under en halv."] },
      { f: ztabell(0, 3.4), t: D`Standardnormalfordelingen: arealet til venstre for $z$. For negative $z$ bruker du $P(Z\leq -z)=1-P(Z\leq z)$.` },
      { rad: [{ f: klokke({ mu: 1240, sigma: 6, del: [[1250, null, "oransje"]], merk: [[1240, "1240"], [1250, "1250"]], xnavn: "", b: 300, h: 170, fra: 3, til: 3 }), t: "Over 1250: 0,0475" }, { f: klokke({ mu: 1240, sigma: 6, del: [[1237, 1249, "gronn"]], merk: [[1237, "1237"], [1249, "1249"]], xnavn: "", b: 300, h: 170, fra: 3, til: 3 }), t: "Mellom 1237 og 1249: 0,6247" }] },
      D`### Baklengs
      Noen ganger er arealet kjent, og grensen er ukjent. Da leter du *inne* i tabellen etter tallet nærmest arealet, og leser av $z$ i kanten. Så regner du tilbake: $x=\mu+z\cdot\sigma$.`,
      { eks: "Hvor mye veier de tyngste 10 prosentene av eskene, minst?", navn: "De tyngste", los: [
        D`Arealet til venstre for grensen er 0,90. I tabellen står 0,8997 ved $z=1,28$ og 0,9015 ved 1,29. Vi bruker 1,28.`,
        D`$x=1240+1,28\cdot 6\approx 1247,7$ gram.`] },
      { feil: D`«$P(Z\leq -0,8)=0,7881$, for det står i tabellen.»`, rett: D`Det er $P(Z\leq 0,8)$. For negative $z$ skal arealet til venstre være *under* en halv: $1-0,7881=0,2119$. Skissen avslører feilen med en gang.` },
      { tenk: D`Hvorfor spiller det ingen rolle om det står $P(X\leq 1250)$ eller $P(X<1250)$? Ville det gjort det for antall seksere på ti kast?`, svar: D`For en kontinuerlig variabel er $P(X=1250)=0$. Arealet av en strek er null. Antall seksere er diskret, og der er $P(X\leq 2)$ og $P(X<2)$ to ulike tall.` }
    ], oppg: [
      { grad: 1, sp: abc("Bruk tabellen til å finne", D`$P(Z\leq 1,24)$`, D`$P(Z>0,75)$`, D`$P(Z\leq -2,05)$`, D`$P(-1\leq Z\leq 1)$`), svar: svar("0,8925", D`$1-0,7734=0,2266$`, D`$1-0,9798=0,0202$`, D`$0,8413-0,1587=0,6826$`) },
      { grad: 2, sp: D`Levetiden til et batteri er normalfordelt med $\mu=500$ timer og $\sigma=40$ timer. Finn sannsynligheten for under 430 timer, og for mellom 450 og 550 timer.`, svar: D`$P(Z\leq -1,75)=1-0,9599=0,0401$. $P(-1,25\leq Z\leq 1,25)=2\cdot 0,8944-1=0,7888$.` },
      { grad: 3, sp: D`Et mål er normalfordelt med $\mu=70$ og $\sigma=8$. Finn grensen som 95 prosent ligger under, og de to grensene symmetrisk om midten som 95 prosent ligger mellom. Hvorfor er svarene ulike?`, svar: D`Under: $70+1,645\cdot 8\approx 83,2$. Mellom: $70\pm 1,96\cdot 8$, fra 54,3 til 85,7. I det første tilfellet ligger alle de 5 prosentene på den ene siden. I det andre er de delt på to.` },
      { grad: 4, sp: UTEN + D`Vis at tettheten $f(x)=\frac{1}{\sqrt{2\pi}}e^{-\frac{x^2}{2}}$ har toppunkt for $x=0$ og vendepunkter for $x=\pm 1$.`, svar: D`$f'(x)=-x\cdot f(x)$, som bare er null for $x=0$ og skifter fra pluss til minus. $f''(x)=-f(x)+x^2f(x)=(x^2-1)f(x)$, som skifter fortegn i $x=\pm 1$ fordi $f(x)>0$.` },
      { grad: 5, sp: D`Et kjennetegn er normalfordelt. 2,5 prosent ligger under 40, og 2,5 prosent over 60. Finn $\mu$ og $\sigma$. Gjør det samme når 2,5 prosent ligger under 40 og 16 prosent over 60.`, svar: D`Først: $\mu=50$ av symmetri, og $1,96\sigma=10$ gir $\sigma\approx 5,1$. Så: $40=\mu-1,96\sigma$ og $60=\mu+0,99\sigma$ (tabellen gir 0,8389 for 0,99). Forskjellen er $2,95\sigma=20$, så $\sigma\approx 6,8$ og $\mu\approx 53,3$.` }
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Når noe skal være godt nok", ferd: ["m13-normal-praksis"], antall: [1, 1, 1, 1, 1], inn: [
      D`Ylva hadde veid eskene av en grunn. Trykkeriet hadde jo sagt at to prosent av dem kan mangle en brikke. En brikke veier 8 gram. Kan vekten avsløre det uten at hun åpner noe?`,
      { eks: "En komplett eske veier i snitt 1240 g, og en som mangler en brikke, veier i snitt 1232 g. Begge har standardavvik 6 g. Ylva vil åpne alle esker under 1230 g. Hvor stor andel av de komplette åpner hun? Hvor stor andel av de mangelfulle finner hun?", navn: "Kan vekten avsløre det?", los: [
        D`Komplette: $z=\frac{1230-1240}{6}\approx -1,67$ gir $1-0,9525=0,0475$. Nesten 5 prosent.`,
        D`Mangelfulle: $z=\frac{1230-1232}{6}\approx -0,33$ gir $1-0,6293=0,3707$. Hun finner 37 prosent av dem.`,
        D`Av 500 esker er det i snitt 10 mangelfulle og 490 komplette. Hun åpner omtrent $490\cdot 0,0475+10\cdot 0,3707\approx 23+4=27$ esker, og bare 4 av dem mangler noe.`,
        "Seks mangelfulle slipper fortsatt gjennom. Vekten er for grov til oppgaven."] },
      { f: klokke({ mu: 1240, sigma: 6, del: [[null, 1230, "bla"]], flere: [[1232, 6, "oransje"]], merk: [[1230, "1230"], [1240, "1240"], [1250, "1250"]], xnavn: "gram", b: 430, h: 200, fra: 4.4, til: 3 }), t: "Blå: komplette esker. Oransje, stiplet: esker som mangler en brikke. De to klokkene overlapper så mye at ingen grense kan skille dem godt." },
      D`Flytter hun grensen opp til 1236, finner hun flere, men da må hun åpne en firedel av de gode også. Flytter hun den ned, slipper hun falske alarmer, men finner nesten ingen. Hun kan velge *hvilken* feil hun vil gjøre minst av, men ikke bli kvitt begge. Det kommer du til å møte igjen i kapittel 10.

      Ylva satte vekten tilbake på kjøkkenet. 500 lukkede esker ble stablet i bakrommet, og på den øverste la hun en lapp: «Veid 1. mars. Alt som ventet.»

      ### Hvor kommer standardavviket fra?
      Innholdet er 36 brikker, og resten av esken (brett, lokk, terning og regler) for seg. En brikke veier 8 gram med standardavvik 0,8. Resten veier 952 gram med standardavvik 3,6. Er alt uavhengig, er forventningen $36\cdot 8+952=1240$ og variansen $36\cdot 0,8^2+3,6^2=23,04+12,96=36$. Standardavviket er 6 gram, slik trykkeriet sa.`,
      { regel: D`En **grenseverdi** $x$ som en andel $p$ skal ligge under, finner du ved å slå opp $z$ for arealet $p$ og sette $x=\mu+z\sigma$. Kjenner du $x$ og $z$, kan du i stedet løse likningen for $\mu$ eller $\sigma$.`, navn: "Å stille inn en maskin" },
      { eks: "En maskin fyller syltetøyglass. Det står 400 gram på etiketten. Fyllingen er normalfordelt med standardavvik 5 gram. Hva må maskinen stilles på for at bare 2 prosent av glassene skal inneholde under 400 gram? Hva sparer bedriften per glass på en maskin med standardavvik 2?", navn: "Syltetøyet", los: [
        D`2 prosent under betyr $z=-2,05$, for $P(Z\leq 2,05)=0,9798$.`,
        D`$\mu-2,05\cdot 5=400$ gir $\mu=410,25$ gram.`,
        D`Med $\sigma=2$ blir $\mu=404,1$ gram. Det er 6,15 gram mindre i hvert glass. For en million glass er det seks tonn syltetøy.`] },
      D`### Å sammenligne epler og pærer
      $z$-verdier kan sammenlignes selv om målene ikke kan det. Hoppet du 4,80 meter i lengde der klassen har snitt 4,20 og standardavvik 0,40, er $z=1,5$. Løp du 60 meter på 8,9 sekunder der snittet er 9,8 og standardavviket 0,5, er $z=-1,8$, og i løp er det bra. Løpet var den beste prestasjonen.

      ### Når det ikke er en klokke
      Normalfordelingen passer når mange små og uavhengige tilfeldigheter legges sammen, og ingen av dem dominerer. Den passer dårlig når tallene ikke kan bli negative og noen få er svært store: inntekt, formue, boligpriser, ventetid, antall følgere. Der ligger snittet langt over det vanlige, og kurven har en lang hale til høyre. Tegn alltid et histogram før du bruker tabellen.`,
      { feil: D`«Lønna i bedriften har snitt 650 000 og standardavvik 400 000. Altså tjener 5 prosent under $650\,000-1,645\cdot 400\,000=-8000$ kroner.»`, rett: "Ingen har negativ lønn. Når to standardavvik under snittet er umulig, kan ikke fordelingen være normal. Sannsynligvis er det noen få sjefer som drar opp både snittet og spredningen." },
      { tenk: "Et sykehus kaller en blodprøve «unormal» når verdien ligger utenfor de midterste 95 prosentene blant friske. En frisk person tar 20 uavhengige prøver. Hva er sannsynligheten for at minst én er «unormal»?", svar: D`$1-0,95^{20}\approx 0,64$. Leter du på mange steder, finner du nesten alltid noe, også når alt er i orden. Den tanken er viktig i kapittel 10.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Høyden til en plantesort er normalfordelt med $\mu=30$ cm og $\sigma=4$ cm. Bruk 68–95–99,7-regelen til å finne omtrent hvor mange prosent som er mellom 26 og 34 cm, og over 38 cm.`, svar: D`68 prosent, og $\frac{5}{2}=2,5$ prosent` },
      { grad: 2, sp: MED + "En pose skal inneholde 1000 skruer. Antallet i en pose er tilnærmet normalfordelt med forventning 1008 og standardavvik 5. Hvor mange av 20 000 poser har for få?", svar: D`$z=-1,6$ gir $1-0,9452=0,0548$. Omtrent 1100 poser.` },
      { grad: 3, sp: MED + "En lærer vil gi seks til de beste 5 prosentene. Poengene er normalfordelt med snitt 38 og standardavvik 9. Hvor går grensen? Hva er urimelig med å sette karakterer slik?", svar: D`$38+1,645\cdot 9\approx 52,8$, altså 53 poeng. Da avgjør resten av klassen hva du får, og ikke hva du kan. I Norge skal karakteren vise kompetansen i forhold til målene i faget.` },
      { grad: 4, sp: MED + D`Et rør skal være 20,0 mm tykt, og alt utenfor $20,0\pm 0,3$ blir vraket. Produksjonen er normalfordelt med $\mu=20,1$ og $\sigma=0,15$. Hvor stor andel blir vraket? Hva blir andelen hvis maskinen stilles riktig på 20,0?`, svar: D`Under 19,7: $z=-2,67$ gir 0,0038. Over 20,3: $z=1,33$ gir 0,0918. Til sammen 9,6 prosent. På 20,0: $z=\pm 2$ gir $2\cdot 0,0228=4,6$ prosent.` },
      { grad: 5, sp: D`Ylva vil at grensen skal finne minst 90 prosent av eskene som mangler en brikke ($\mu=1232$, $\sigma=6$). Hvor må den gå, og hvor stor andel av de komplette må hun da åpne? Hvor lite måtte standardavviket vært for at en grense på 1236 skulle finne 97,5 prosent og bare åpne 2,5 prosent av de komplette?`, svar: D`$1232+1,28\cdot 6\approx 1239,7$. Av de komplette ligger $P(Z\leq -0,05)\approx 0,48$ under, nesten halvparten. Med grensen på 1236 må 4 gram være 1,96 standardavvik, altså $\sigma\approx 2,0$ gram.` }
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Hvorfor klokka er overalt", ferd: ["m13-sentralgrense"], antall: [1, 1, 1, 0, 1], inn: [
      D`Dørklokka i kafeen ringer med tilfeldige mellomrom, i snitt hvert femte minutt. Ventetiden er ikke normalfordelt i det hele tatt: Korte pauser er vanligst, og kurven faller hele veien. Men ta *gjennomsnittet* av fem ventetider. Eller av tretti. Her er tjue tusen simulerte gjennomsnitt i hver figur.`,
      { rad: [{ f: histo(E1, { x0: 0, w: 1, steg: 5, xnavn: "min", ny: 54, h: 190, b: 300 }), t: "Én ventetid" }, { f: histo(E5, { x0: 0, w: 1, steg: 5, xnavn: "min", ny: 54, h: 190, b: 300 }), t: "Gjennomsnittet av 5" }] },
      { f: histo(E30, { x0: 0, w: .5, steg: 1, xnavn: "min", f: nf(5, 5 / Math.sqrt(30)), h: 210, b: 410 }), t: D`Gjennomsnittet av 30 ventetider. Kurven er normalfordelingen med $\mu=5$ og standardavvik $\frac{5}{\sqrt{30}}\approx 0,91$.` },
      { regel: D`La $X_1,X_2,\ldots,X_n$ være **uavhengige** med **samme fordeling**, med forventningsverdi $\mu$ og (endelig) standardavvik $\sigma$. Når $n$ er stor, er

        - summen tilnærmet normalfordelt med forventning $n\mu$ og standardavvik $\sqrt n\,\sigma$
        - gjennomsnittet $\overline{X}$ tilnærmet normalfordelt med forventning $\mu$ og standardavvik $\frac{\sigma}{\sqrt n}$

        Det gjelder uansett hvilken form fordelingen har.`, navn: "Sentralgrensesetningen" },
      D`Forventningen og standardavvikene kjenner du fra kapittel 7. Det nye er *formen*. Den er grunnen til at klokka er overalt: Vekten av en eske er summen av mange små bidrag, og høyden din er resultatet av mange gener og mange måltider.

      Hvor stor må $n$ være? En vanlig tommelfingerregel er minst 30. Er fordelingen symmetrisk, går det med færre. Er den svært skjev, trengs det flere. Er den normal fra før, stemmer det for alle $n$. En simulering viser hvor fort det går for ventetidene:`,
      { f: kode(["from random import seed, expovariate as ex", "", "seed(1)", "N = 20000", "for n in [1, 5, 30, 100]:", "    d = 1.96 * 5 / n**0.5", "    under, over = 0, 0", "    for i in range(N):", "        v = [ex(0.2) for j in range(n)]", "        m = sum(v) / n", "        if m < 5 - d:", "            under = under + 1", "        if m > 5 + d:", "            over = over + 1", "    print(n, under / N, over / N)"], { ut: ["1 0.0 0.0529", "5 0.00045 0.04505", "30 0.0144 0.0349", "100 0.0193 0.0285"] }), t: D`Andelen gjennomsnitt som ligger mer enn 1,96 standardavvik under og over $\mu$. Med normalfordelingen skal begge være 0,025.` },
      D`For $n=1$ kan ingen ventetid ligge så langt under snittet, for den ville vært negativ. For $n=30$ er de to halene fortsatt litt ulike, og for 100 er de nesten like. Tallet 30 er altså ingen magisk grense.`,
      { eks: "Et spill varer i snitt 36,3 kast med standardavvik 6,9. En klasse spiller 24 spill i løpet av dagen. Hva er sannsynligheten for at gjennomsnittet blir over 39 kast?", navn: "En lang skoledag", los: [
        D`Spillene er uavhengige. Fordelingen til ett spill er litt skjev, men ikke mye, så vi godtar $n=24$.`,
        D`$\overline{X}$ har standardavvik $\frac{6,9}{\sqrt{24}}\approx 1,41$.`,
        D`$z=\frac{39-36,3}{1,41}\approx 1,91$, og $P(\overline{X}>39)\approx 1-0,9719=0,028$. Knapt tre prosent.`,
        D`Sannsynligheten for at *ett* spill varer over 39 kast, er mye større. Det er snittet som er forutsigbart, ikke det enkelte spillet.`] },
      D`### Å bytte ut binomisk med normal
      Antall treff i $n$ uavhengige forsøk er en sum av enere og nuller. Derfor er også den binomiske fordelingen tilnærmet normal når $n$ er stor. Et vanlig krav er at $np$ og $n(1-p)$ begge er minst 5, og helst 10.

      Én detalj: Et antall er alltid helt, men normalfordelingen er kontinuerlig. Stolpen for 16 dekker området fra 15,5 til 16,5. Skal du ha med «16 eller flere», begynner arealet derfor i 15,5. Det kalles **kontinuitetskorreksjon**.`,
      { eks: "To prosent av eskene mangler en brikke. Hva er sannsynligheten for at 16 eller flere av 500 gjør det?", navn: "Sekstende eller femten og en halv", los: [
        D`$\mu=500\cdot 0,02=10$ og $\sigma=\sqrt{500\cdot 0,02\cdot 0,98}\approx 3,13$. $np=10$, så tilnærmingen er brukbar.`,
        D`Med korreksjon: $z=\frac{15,5-10}{3,13}\approx 1,76$, og $1-0,9608\approx 0,039$.`,
        D`Uten: $z=\frac{16-10}{3,13}\approx 1,92$, og $1-0,9726\approx 0,027$.`,
        "Den nøyaktige binomiske sannsynligheten er 0,047. Korreksjonen hjelper tydelig. Resten av feilen kommer av at fordelingen fortsatt er litt skjev. Er $n$ i tusener, spiller den halve ingen rolle."] },
      { feil: "«Vi har målt lønna til 5000 personer, så lønn er normalfordelt.»", rett: "Setningen handler om *summer og gjennomsnitt*, ikke om enkeltverdiene. Fem tusen lønninger er like skjevt fordelt som fem hundre. Det er *gjennomsnittet* av dem som er forutsigbart og omtrent normalfordelt." },
      { tenk: "Omsetningen i kafeen på en uke er summen av seks dager. Kan du bruke sentralgrensesetningen? Hva med omsetningen på et år?", svar: "En uke er for lite, og dagene er ikke like. På et år er det mange dager, men de henger sammen (ferier, vær, årstid), og fordelingen er ulik for mandager og lørdager. Klokka kan likevel passe omtrent, men standardavviket blir større enn formelen sier når dagene er avhengige." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En variabel har $\mu=8$ og $\sigma=3$. Hva er omtrent fordelingen til gjennomsnittet av 36 uavhengige målinger? Og til summen?`, svar: "Begge er tilnærmet normale. Gjennomsnittet: forventning 8 og standardavvik 0,5. Summen: 288 og 18." },
      { grad: 2, sp: MED + D`Femti uavhengige målinger har $\mu=20$ og $\sigma=4$. Finn sannsynligheten for at gjennomsnittet er under 19.`, svar: D`$\frac{4}{\sqrt{50}}\approx 0,566$ og $z\approx -1,77$. $1-0,9616\approx 0,038$.` },
      { grad: 3, sp: MED + "En heis tåler 1000 kg eller 12 personer. Vekten av en voksen med klær har forventning 78 kg og standardavvik 14 kg. Finn sannsynligheten for at 12 tilfeldige voksne veier over 1000 kg. Er de 12 i en heis alltid tilfeldige?", svar: D`Summen: 936 og $14\sqrt{12}\approx 48,5$. $z\approx 1,32$ og $1-0,9066\approx 0,093$. Nei: Et rugbylag eller en skoleklasse går samlet, og da er ikke vektene uavhengige.` },
      { grad: 4, sp: MED + D`40 prosent av kundene betaler med mobilen. Finn sannsynligheten for at mellom 70 og 90 (begge med) av 200 kunder gjør det. Bruk kontinuitetskorreksjon.`, svar: D`$\mu=80$ og $\sigma=\sqrt{48}\approx 6,93$. Fra 69,5 til 90,5: $z=\pm 1,52$, og $2\cdot 0,9357-1\approx 0,87$.` },
      { grad: 5, sp: D`Et kasino tar inn 100 kr per spill og betaler i snitt ut 97, med standardavvik 500 kr per spill. Finn sannsynligheten for at kasinoet går i minus etter 100 spill og etter 1 million spill. Hva sier det om hvem som bør drive kasino?`, svar: D`Gevinsten per spill har $\mu=3$. Etter 100: 300 og 5000, $z=-0,06$, sannsynlighet 0,476. Etter en million: 3 000 000 og 500 000, $z=-6$, sannsynlighet nær null. For spilleren er det tilfeldig, for huset er det en inntekt.` }
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Et svar med margin", ferd: ["m13-konfidens"], antall: [1, 1, 1, 0, 1], inn: [
      D`Statistisk sentralbyrå sier at 6 prosent røykte daglig i 2026. De har ikke spurt alle. De har spurt 4660 personer. Hadde de ringt til 4660 *andre*, ville tallet blitt litt annerledes. Et ærlig svar er derfor ikke bare 6 prosent, men 6 prosent *pluss-minus noe*.

      Vi vet nok til å regne ut dette «noe». Gjennomsnittet i et tilfeldig utvalg er tilnærmet normalfordelt rundt $\mu$ med standardavvik $\frac{\sigma}{\sqrt n}$. I 95 prosent av alle utvalg ligger det høyst 1,96 slike standardavvik unna. Er avstanden fra $\bar{x}$ til $\mu$ høyst så stor, er avstanden fra $\mu$ til $\bar{x}$ selvsagt også det. Der har du hele ideen.`,
      { regel: D`Har du $n$ uavhengige målinger av en størrelse med ukjent $\mu$ og kjent $\sigma$, er

        $$\left[\bar{x}-1,96\cdot\frac{\sigma}{\sqrt n},\ \bar{x}+1,96\cdot\frac{\sigma}{\sqrt n}\right]$$

        et **95 % konfidensintervall** for $\mu$. Leddet $1,96\cdot\frac{\sigma}{\sqrt n}$ er **feilmarginen**.

        Målingene må være normalfordelte, eller $n$ må være minst omtrent 30. Er $\sigma$ ukjent, bruker vi $s$ i stedet, og da må $n$ være stor.`, navn: "Konfidensintervall for et gjennomsnitt" },
      { regel: D`Er $p$ andelen i et tilfeldig utvalg på $n$, er et 95 % konfidensintervall for andelen i hele befolkningen

        $$p\pm 1,96\cdot\sqrt{\frac{p(1-p)}{n}}$$

        Det krever at det er minst 5 (helst 10) av hvert slag i utvalget.`, navn: "Konfidensintervall for en andel" },
      { eks: "I 2026 svarte 6 prosent av 4660 spurte at de røyker daglig (SSB, tabell 05307). Lag et 95 % konfidensintervall. I 2025 var tallet 7 prosent av 4604. Har andelen gått ned?", navn: "Tall fra virkeligheten", los: [
        D`Feilmarginen er $1,96\cdot\sqrt{\frac{0,06\cdot 0,94}{4660}}\approx 0,0068$. Intervallet går fra 5,3 til 6,7 prosent.`,
        D`For 2025: $1,96\cdot\sqrt{\frac{0,07\cdot 0,93}{4604}}\approx 0,0074$, fra 6,3 til 7,7 prosent.`,
        "Intervallene overlapper litt. Tallene er dessuten rundet av til hele prosent, så forskjellen kan være mindre enn den ser ut. To år alene er et tynt grunnlag. Hele rekken fra 2000, i kapittel 6, er et mye bedre bevis for at det går nedover.",
        "Vi har regnet som om utvalget er trukket helt tilfeldig og alle har svart. SSB justerer for at noen grupper svarer sjeldnere enn andre, og det gjør den virkelige usikkerheten litt større."] },
      D`### Hva 95 prosent betyr
      $\mu$ er ikke tilfeldig. Den er et bestemt tall vi ikke kjenner. Det er *intervallet* som er tilfeldig, for det avhenger av hvem som ble spurt. Tjue personer som hver veier 36 esker, får tjue ulike intervaller:`,
      { f: ki(SN.map(m => [m, 1.96]), { mu: 1240, fra: 1235, til: 1245, steg: 2, xnavn: "gram", navn: "μ = 1240", b: 420 }), t: "Tjue simulerte utvalg på 36 esker. Nitten av intervallene treffer 1240, og ett bommer (rødt). Med andre utvalg kunne det vært ingen eller tre." },
      { f: kode(["from random import seed, gauss", "", "seed(1)", "N, n = 10000, 36", "d = 1.96 * 6 / n**0.5", "treff = 0", "for i in range(N):", "    v = [gauss(1240, 6) for j in range(n)]", "    m = sum(v) / n", "    if m - d <= 1240 <= m + d:", "        treff = treff + 1", "print(treff / N)"], { ut: ["0.949"] }), t: "Av ti tusen intervaller treffer 94,9 prosent. «gauss» trekker fra en normalfordeling." },
      { feil: D`«Intervallet er fra 5,3 til 6,7, så det er 95 prosent sannsynlig at den ekte andelen ligger der.»`, rett: D`Når intervallet først er regnet ut, ligger $\mu$ enten i det eller ikke. De 95 prosentene hører til *metoden*: Den treffer i 95 prosent av utvalgene. Si heller «vi er 95 prosent sikre på metoden» eller «et 95 % konfidensintervall går fra 5,3 til 6,7».` },
      D`### Hvor mange må du spørre?
      Feilmarginen deles på $\sqrt n$, så det koster å bli nøyaktig. For en andel er $p(1-p)$ størst når $p=0,5$. Vil du ha en feilmargin på høyst 2 prosentpoeng uansett svar, må $1,96\cdot\sqrt{\frac{0,25}{n}}\leq 0,02$. Det gir $n\geq 2401$. For 1 prosentpoeng må du spørre 9604.

      Størrelsen på *befolkningen* er ikke med i formelen. Tusen tilfeldige er like bra i Norge som i India. Men de må være tilfeldige. Spør Kasim 200 gjester om de liker brettspill, får han en liten feilmargin og et helt galt svar, for de har alt betalt 45 kroner timen for å spille. Feilmarginen måler bare tilfeldig feil, aldri skjevhet.

      Vil du være sikrere, bytter du ut 1,96. For 90 prosent er tallet 1,645, og for 99 prosent er det 2,576. Høyere sikkerhet gir et bredere intervall, og dermed et mindre nyttig svar.`,
      { tenk: "To aviser gjør hver sin måling av et parti. Den ene får 21 prosent, den andre 24, og begge har spurt 1000. «Hvem tar feil?» spør en leser. Hva svarer du?", svar: D`Kanskje ingen. Feilmarginen er omtrent $1,96\cdot\sqrt{\frac{0,22\cdot 0,78}{1000}}\approx 2,6$ prosentpoeng for hver, så to riktig utførte målinger kan lett havne tre poeng fra hverandre.` }
    ], oppg: [
      { grad: 1, sp: MED + D`36 esker har gjennomsnittsvekt 1239,1 g. Standardavviket er kjent og er 6 g. Lag et 95 % konfidensintervall. Er 1240 g med?`, svar: D`$1239,1\pm 1,96\cdot\frac{6}{6}$ gir fra 1237,1 til 1241,1 g. 1240 er med.` },
      { grad: 2, sp: MED + "Av 200 tilfeldig valgte innbyggere sier 46 at de har kjøpt et brettspill det siste året. Lag et 95 % konfidensintervall for andelen.", svar: D`$p=0,23$ og feilmarginen er $1,96\cdot\sqrt{\frac{0,23\cdot 0,77}{200}}\approx 0,058$. Fra 17,2 til 28,8 prosent.` },
      { grad: 3, sp: MED + "De 120 testspillene fra høsten hadde et snitt på 36,3 kast og et standardavvik på 7,9. Lag et 95 % konfidensintervall for forventet antall kast. Hva sier intervallet om hvor lenge *ett* spill varer?", svar: D`$36,3\pm 1,96\cdot\frac{7,9}{\sqrt{120}}\approx 36,3\pm 1,4$, fra 34,9 til 37,7. Det sier ingenting om ett spill. Enkeltspillene spredte seg fra 21 til 59 kast.` },
      { grad: 4, sp: MED + "Et meningsmålingsbyrå vil ha en feilmargin på høyst 3 prosentpoeng for alle partier. Hvor mange må spørres? Et lite parti får 4 prosent. Hva blir feilmarginen for det?", svar: D`$n\geq\frac{1,96^2\cdot 0,25}{0,03^2}\approx 1067,1$, altså 1068. For partiet: $1,96\cdot\sqrt{\frac{0,04\cdot 0,96}{1068}}\approx 0,012$, altså 1,2 prosentpoeng. Det er nok til at det kan ligge på begge sider av sperregrensen på 4 prosent.` },
      { grad: 5, sp: D`Lag en ny versjon av programmet der $\sigma$ er ukjent, så $s$ regnes ut fra målingene, og $n$ er 5. Hva venter du skjer med andelen som treffer? Forklar.`, svar: D`Regn ut $s$ inne i løkka med $n-1$, og bruk $d=1,96\cdot\frac{s}{\sqrt n}$. Andelen blir lavere enn 0,95 (omtrent 0,88), for med fem målinger blir $s$ ofte for liten, og da blir intervallet for smalt. For store $n$ forsvinner problemet.` }
    ] },
/* ---------------------------------------------------------------- 9E */
  { navn: "Test deg selv", km: "KM3123 KM3124", inn: [
      D`Den vanligste feilen i dette kapitlet er å bruke galt standardavvik. Spør deg selv hver gang: Handler spørsmålet om *én* verdi, om et *gjennomsnitt* eller om en *sum*?`,
      { tab: [["Spørsmålet gjelder", "Standardavvik"], ["én måling", D`$\sigma$`], [D`gjennomsnittet av $n$`, D`$\frac{\sigma}{\sqrt n}$`], [D`summen av $n$`, D`$\sqrt n\,\sigma$`], [D`antall treff av $n$`, D`$\sqrt{np(1-p)}$`], [D`andelen treff av $n$`, D`$\sqrt{\frac{p(1-p)}{n}}$`]], t: "Fem standardavvik. Alle forutsetter uavhengighet." },
      { eks: "En ferge tar 40 biler. Lengden på en bil med avstand til den neste har forventning 5,3 m og standardavvik 0,6 m. Bilfeltene er til sammen 220 m. Hva er sannsynligheten for at 40 tilfeldige biler ikke får plass? Hvor lange må feltene være for at det skal skje på høyst én av hundre turer?", navn: "Fergen", los: [
        D`Det gjelder en *sum* av 40 uavhengige lengder. Forventningen er $40\cdot 5,3=212$ m og standardavviket $\sqrt{40}\cdot 0,6\approx 3,79$ m. $n=40$ er nok til å bruke sentralgrensesetningen.`,
        D`$z=\frac{220-212}{3,79}\approx 2,11$, og $1-0,9826=0,0174$. Nesten to prosent.`,
        D`Høyst én prosent: $P(Z\leq z)=0,99$ gir $z=2,33$. Feltene må være $212+2,33\cdot 3,79\approx 220,8$ m.`,
        "Forutsetningen er at bilene kommer uavhengig av hverandre. En fredag i juli, når halve køen er bobiler, holder den ikke."] },
      D`### Skriv slik
      Et fullstendig svar har fire deler. Si hva variabelen er og hvilken fordeling den har, med $\mu$ og standardavvik. Vis standardiseringen. Slå opp og regn. Svar med en setning. Mangler den første delen, kan ikke sensor se om du har valgt riktig, og mangler den siste, har du ikke svart.

      Skriv $z$-verdier med to desimaler, for det er det tabellen kan ta imot. Da kan den tredje eller fjerde desimalen i svaret bli litt annerledes enn hos en som bruker datamaskin. Det er helt i orden.

      ### Velg riktig vei gjennom tabellen
      Oppgavene kommer i to retninger. Enten får du en grense og skal finne en sannsynlighet, og da går veien fra $x$ til $z$ til arealet. Eller så får du sannsynligheten og skal finne en grense, og da går den motsatte veien: fra arealet til $z$ til $x$. Skriv opp hva du har og hva du mangler, før du åpner tabellen. Ord som «de beste ti prosentene», «høyst én av hundre» og «hva må maskinen stilles på» betyr at du skal gå baklengs.

      Pass på hvilken side arealet ligger på. «De tyngste 10 prosentene» er arealet til *høyre*, og tabellen vil ha det til venstre, altså 0,90. «De letteste 10 prosentene» gir 0,10, som ikke står i tabellen. Da slår du opp 0,90 og setter minus foran.

      ### Tre raske kontroller
      Er $x$ over $\mu$, må arealet til venstre være over 0,5. Er $z$ større enn 3, er sannsynligheten til høyre nesten null, og får du noe annet, er det regnet feil. Og et konfidensintervall har alltid gjennomsnittet fra utvalget *midt i*. Har du fått et intervall rundt $\mu$ fra oppgaveteksten, har du blandet sammen det du vet, og det du prøver å finne ut.

      Husk også at tabellen ikke vet hva du bruker den til. Den gir et tall med fire desimaler enten fordelingen er normal eller ikke. Om det tallet betyr noe, avgjøres før du slår opp.`
    ], oppg: [
      { grad: 1, sp: D`Finn $P(Z\leq 0,62)$, $P(Z>1,96)$ og den $z$ som gir $P(Z\leq z)=0,75$.`, svar: D`0,7324, 0,0250 og omtrent 0,67` },
      { grad: 2, sp: D`Høyden til en gruppe er normalfordelt med $\mu=168$ cm og $\sigma=7$ cm. Hvor stor andel er mellom 161 og 182 cm?`, svar: D`$z=-1$ og $z=2$: $0,9772-0,1587=0,8185$` },
      { grad: 2, sp: UTEN + D`Et konfidensintervall går fra 42 til 50. Hva var gjennomsnittet i utvalget, og hva er feilmarginen? Hva blir feilmarginen hvis utvalget blir ni ganger så stort og $\sigma$ er den samme?`, svar: D`46 og 4. Med ni ganger så mange: $\frac{4}{3}$.` },
      { grad: 3, sp: MED + D`En tekst på 400 tegn skrives med sannsynlighet 0,03 for feil på hvert tegn, uavhengig av hverandre. Finn sannsynligheten for høyst 7 feil, med normaltilnærming og kontinuitetskorreksjon.`, svar: D`$\mu=12$ og $\sigma=\sqrt{11,64}\approx 3,41$. $z=\frac{7,5-12}{3,41}\approx -1,32$, og $1-0,9066\approx 0,093$.` },
      { grad: 3, sp: D`En avis skriver: «Med 95 prosent sannsynlighet har partiet mellom 18 og 22 prosent av velgerne.» Rett setningen, og forklar hva som er galt.`, svar: "«Et 95 % konfidensintervall går fra 18 til 22 prosent.» Andelen i befolkningen er et bestemt tall, ikke noe tilfeldig. Det er metoden som treffer i 95 prosent av utvalgene. Skjevhet i utvalget er dessuten ikke med." },
      { grad: 4, sp: MED + D`Det står 175 meter på et garnnøste. Du måler 32 nøster og får snitt 173,1 m og $s=5$ m. Lag et 95 % konfidensintervall. Hva tyder det på? Hvorfor er det greit å bruke $s$ her?`, svar: D`$173,1\pm 1,96\cdot\frac{5}{\sqrt{32}}\approx 173,1\pm 1,7$, fra 171,4 til 174,8 m. 175 er ikke med, så det tyder på at nøstene i snitt er litt kortere enn oppgitt. Med 32 målinger er $s$ et brukbart anslag på $\sigma$, og gjennomsnittet er tilnærmet normalfordelt.` },
      { grad: 4, sp: MED + "To busser brukes etter hverandre. Den første tar i snitt 18 minutter med standardavvik 3, den andre 25 minutter med standardavvik 4. Tidene er normalfordelte og uavhengige. Finn sannsynligheten for at reisen tar over 50 minutter. Hvor lang tid må du sette av for å rekke det 99 av 100 ganger?", svar: D`Summen: 43 og $\sqrt{9+16}=5$. $z=1,4$ og $1-0,9192=0,081$. $43+2,33\cdot 5\approx 54,7$, altså 55 minutter.` },
      { grad: 5, sp: D`Et selskap vil vise at 60 prosent av kundene er fornøyde. De spør 25 kunder om gangen, helt til de får en gruppe der minst 60 prosent er det, og publiserer den. Den ekte andelen er 50 prosent. Hva er sannsynligheten for at en gruppe på 25 har minst 15 fornøyde? Omtrent hvor mange grupper må de spørre? Hva mangler i annonsen?`, svar: D`$\mu=12,5$ og $\sigma=2,5$. Med korreksjon er $z=\frac{14,5-12,5}{2,5}=0,8$ og sannsynligheten $1-0,7881\approx 0,21$. I snitt trengs det omtrent fem grupper. Annonsen sier ikke at de kastet de andre fire. Et tall er bare verdt noe når vi vet hvordan det ble valgt ut.` }
    ] }
  ],
  sam: [
    D`Er $X$ normalfordelt, er $Z=\frac{X-\mu}{\sigma}$ standardnormalfordelt. Tabellen gir arealet til venstre.`,
    D`68 prosent ligger innenfor $\mu\pm\sigma$, 95 prosent innenfor $\mu\pm 2\sigma$ og 99,7 prosent innenfor $\mu\pm 3\sigma$.`,
    D`**Sentralgrensesetningen:** Summer og gjennomsnitt av mange uavhengige variabler med samme fordeling er tilnærmet normalfordelte, uansett form.`,
    D`Et 95 % konfidensintervall er $\bar{x}\pm 1,96\cdot\frac{\sigma}{\sqrt n}$, eller $p\pm 1,96\cdot\sqrt{\frac{p(1-p)}{n}}$ for en andel.`,
    "De 95 prosentene hører til metoden, ikke til ett bestemt intervall. Feilmarginen sier ingenting om skjeve utvalg."],
  samf: klokke({ del: [[-1.96, 1.96, "bla"]], merk: [[-1.96, "−1,96"], [0, "0"], [1.96, "1,96"]], xnavn: "z", b: 420, h: 180, tekst: [[0, .4, "95 %"]] }) }
])];
}
