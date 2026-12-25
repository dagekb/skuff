/* Matte R2, kapittel 2: Bevis. Hode og hjelpere står i matte-r2.js. Kvadratsummen som bevises i 2B, brukes igjen i 3A og i svaret i 11G. */
{
const { D, tx, n1, abc, svar, kode, geo, vnavn, UTEN, MED } = BOKER["matte-r2"].hj;
const prikker = (l, { b = 300, h = 150, r = 7 } = {}) => F.svg(b, h, l.map(([x, y, f]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${FARGE[f || "bla"]}" fill-opacity=".8"/>`).join(""), { alt: "Prikkfigur", maks: b * 1.3 });
// Sirkel med n punkter og alle kordene mellom dem
const korder = (n, forskyv = 0) => { const c = 78, R = 62, p = Array.from({ length: n }, (_, i) => { const v = -Math.PI / 2 + 2 * Math.PI * i / n + forskyv * Math.sin(2.3 * i * i + i); return [c + R * Math.cos(v), c + R * Math.sin(v)]; }); let s = `<circle cx="${c}" cy="${c}" r="${R}" fill="${FARGE.bla}" fill-opacity=".1" stroke="${FARGE.ink}" stroke-width="2"/>`; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) s += F.linje(...p[i], ...p[j], { b: 1.5, f: "bla" }); return F.svg(156, 156, s + p.map(q => `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="4.5" fill="${FARGE.rod}"/>`).join(""), { alt: `Sirkel med ${n} punkter og alle kordene mellom dem`, maks: 170 }); };
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 2 */
{ navn: "Bevis", laer: [
    "Forklare hva som skiller et bevis fra mange eksempler",
    "Føre direkte bevis, kontrapositive bevis og motsigelsesbevis, og velge mellom dem",
    "Finne den bærende ideen i et bevis",
    "Bevise påstander om alle naturlige tall med induksjon",
    "Avsløre feil i «bevis» som ser riktige ut, og lage dine egne"],
  inn: [
    D`I forrige kapittel sto det en formel uten begrunnelse: $1^2+2^2+\ldots+n^2=\frac{n(n+1)(2n+1)}{6}$. Prøv den på $n=1$, $n=2$ og $n=3$. Den stemmer. Du kan la en datamaskin prøve en million verdier til. Den stemmer fortsatt. Er den dermed sann for *alle* $n$?

    Matematikere har brent seg på akkurat det. Sett $n$ punkter på en sirkel og trekk alle linjene mellom dem. Hvor mange områder deles sirkelen i, når ingen tre linjer går gjennom samme punkt inne i sirkelen?`,
    { rad: [{ f: korder(3), t: "3 punkter: 4 områder" }, { f: korder(4), t: "4 punkter: 8 områder" }, { f: korder(5), t: "5 punkter: 16 områder" }, { f: korder(6, .1), t: "6 punkter: ?" }] },
    D`Med ett punkt er det ett område, med to er det to, så 4, 8 og 16. Mønsteret virker opplagt, og nesten alle svarer 32 på det neste. Tell. Det er 31.

    Eksempler kan gi en *gjetning*. Visshet krever et **bevis**: en kjede av slutninger der hvert steg følger av det forrige, og som gjelder for alle tilfellene på en gang. Kapitlet handler om å lese slike kjeder kritisk og om å lage dem selv.`
  ],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Tre veger til visshet", ferd: ["m13-bevis"], antall: [1, 2, 1, 1, 2], inn: [
      D`Det enkleste beviset starter i det vi vet, og går rett fram til det vi vil vise. Det kalles et **direkte bevis**. For å si noe om *alle* oddetall skriver vi et vilkårlig oddetall som $2k+1$, der $k$ er et helt tall. Da gjelder regningen for alle på en gang.`,
      { eks: D`Vis at når $n$ er et oddetall, er $n^2-1$ delelig med 8.`, navn: "Direkte bevis", los: [
        D`$n$ er et oddetall, så $n=2k+1$ for et helt tall $k$.`,
        D`$n^2-1=(2k+1)^2-1=4k^2+4k=4\cdot k(k+1)$`,
        D`$k$ og $k+1$ er nabotall, så ett av dem er et partall. Derfor er $k(k+1)$ et partall, og vi kan skrive $k(k+1)=2m$.`,
        D`Da er $n^2-1=4\cdot 2m=8m$, som er delelig med 8. Det var det vi skulle vise.`] },
      D`Første og andre linje er vanlig algebra. Hele beviset hviler på den tredje: *Av to nabotall er alltid ett et partall.* Et slikt grep kaller vi **den bærende ideen**. Kan du si den bærende ideen med én setning, har du forstått beviset. Husker du den, kan du skrive ned resten på nytt når som helst.`,
      { f: prikker(Array.from({ length: 20 }, (_, i) => { const r = Math.floor(i / 5), k = i % 5; return [60 + k * 38, 24 + r * 34, k <= r ? "bla" : "oransje"]; }), { b: 272, h: 150, r: 9 }), t: D`Den bærende ideen som bilde: $4\cdot 5$ prikker kan alltid deles i to like trapper. Produktet av to nabotall er derfor et partall.` },
      D`### Kontrapositivt bevis
      Noen påstander er tunge å løfte fra den ene siden og lette fra den andre. Påstanden «hvis $P$, så $Q$» sier det samme som «hvis ikke $Q$, så ikke $P$». Regner det alltid når jeg glemmer paraplyen, vet jeg at jeg husket paraplyen hvis det ikke regner. Å bevise den andre formen er å bevise den første.`,
      { eks: D`Vis at hvis $n^2$ er et partall, er $n$ et partall.`, navn: "Kontrapositivt bevis", los: [
        D`Direkte blir det klønete: $n^2=2m$ gir $n=\sqrt{2m}$, og så stopper det.`,
        D`Den kontrapositive påstanden er: Hvis $n$ er et *oddetall*, er $n^2$ et oddetall.`,
        D`Det er lett: $n=2k+1$ gir $n^2=4k^2+4k+1=2(2k^2+2k)+1$, som er et oddetall.`,
        D`Dermed er også den opprinnelige påstanden bevist.`] },
      D`### Motsigelsesbevis
      Den tredje vegen er å anta at påstanden er *gal* og følge antakelsen til den kolliderer med noe vi vet. Da må antakelsen forkastes. Metoden passer når påstanden sier at noe *ikke* finnes, for da gir antakelsen oss plutselig noe konkret å regne på.`,
      { eks: D`Vis at $\sqrt{2}$ ikke kan skrives som en brøk.`, navn: "Motsigelsesbevis", los: [
        D`Anta det motsatte: $\sqrt{2}=\frac{a}{b}$, der $a$ og $b$ er hele tall og brøken er forkortet så langt det går.`,
        D`Da er $a^2=2b^2$, så $a^2$ er et partall. Etter forrige eksempel er $a$ et partall, $a=2c$.`,
        D`Vi setter inn: $4c^2=2b^2$, altså $b^2=2c^2$. Da er også $b$ et partall.`,
        D`Men da kan brøken forkortes med 2, og det sa vi at den ikke kunne. Antakelsen er umulig, så $\sqrt{2}$ er ikke en brøk.`] },
      D`Hva er den bærende ideen her? At *begge* tallene tvinges til å være partall. Legg også merke til hvor «forkortet så langt det går» kommer inn. Uten den opplysningen ville det ikke vært noen motsigelse. Slike små forutsetninger er ofte det første man glemmer og det siste man oppdager.`,
      { eks: D`Vis at det finnes uendelig mange primtall.`, navn: "Euklids bevis", los: [
        D`Anta at det bare finnes et endelig antall primtall: $p_1, p_2, \ldots, p_m$.`,
        D`Se på tallet $N=p_1\cdot p_2\cdot\ldots\cdot p_m+1$. Deler vi $N$ på et av primtallene på lista, får vi alltid 1 i rest.`,
        D`Men $N$ er større enn 1, og alle slike tall kan deles på minst ett primtall. Det primtallet står ikke på lista.`,
        D`Det strider mot at lista hadde *alle* primtallene. Altså er det uendelig mange.`] },
      D`Beviset står i Euklids *Elementer* fra omtrent 300 før vår tid. Det sier ikke at $N$ selv er et primtall, og det er en vanlig misforståelse: $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13+1=30\,031=59\cdot 509$.`,
      { tab: [["Metode", "Start", "Passer når"], ["Direkte", D`Anta $P$, regn deg til $Q$`, "du har noe konkret å regne på"], ["Kontrapositivt", D`Anta ikke $Q$, vis ikke $P$`, D`«ikke $Q$» er lettere å skrive opp enn $P$`], ["Motsigelse", D`Anta $P$ og ikke $Q$, finn noe umulig`, "noe ikke finnes, eller ikke kan skrives på en måte"], ["Moteksempel", D`Finn ett tilfelle der det svikter`, "du tror påstanden er gal"]], t: "Hvor skal jeg begynne?" },
      { feil: D`Jeg skal vise at $n^2+n$ alltid er et partall. $1+1=2$, $4+2=6$, $9+3=12$ og $16+4=20$. Altså stemmer det.`, rett: D`Fire eksempler sier ingenting om det femte. $n^2+n=n(n+1)$ er et produkt av to nabotall, og derfor alltid et partall. Det motsatte går an: *ett* moteksempel er nok til å felle en påstand.` }
    ], oppg: [
      { grad: 2, sp: D`Vis at summen av tre hele tall etter hverandre alltid er delelig med 3.`, svar: D`Kall det midterste $n$. Summen er $(n-1)+n+(n+1)=3n$, som er delelig med 3.` },
      { grad: 2, sp: D`Skriv den kontrapositive påstanden til «Hvis $x^2>9$ og $x>0$, så er $x>3$», når du regner $x>0$ som gitt.`, svar: D`Hvis $0<x\leq 3$, så er $x^2\leq 9$.` },
      { grad: 3, sp: D`Vis kontrapositivt: Hvis $x+y\geq 10$, er minst ett av tallene $x$ og $y$ minst 5.`, svar: D`Den kontrapositive påstanden: Hvis både $x<5$ og $y<5$, er $x+y<10$. Det følger rett av å legge sammen de to ulikhetene.` },
      { grad: 4, sp: D`Vis ved motsigelse at $\log_2(3)$, altså løsningen av $2^x=3$, ikke kan skrives som en brøk.`, svar: D`Løsningen er positiv, for $2^x>1$. Anta at $x=\frac{a}{b}$ med positive hele tall. Da er $2^{\frac{a}{b}}=3$, og vi opphøyer i $b$: $2^a=3^b$. Venstre side er et partall og høyre side et oddetall. Det er umulig.` },
      { grad: 4, sp: abc(D`Her er et bevis for at $a^2+b^2\geq 2ab$ for alle reelle tall: «$(a-b)^2\geq 0$. Altså er $a^2-2ab+b^2\geq 0$. Vi legger til $2ab$ på begge sider.»`, "Hva er den bærende ideen?", D`Når er det likhet?`, D`Bruk resultatet til å vise at $\frac{x+y}{2}\geq\sqrt{xy}$ når $x$ og $y$ er positive.`), svar: svar("At et kvadrat aldri er negativt.", D`Når $(a-b)^2=0$, altså når $a=b$.`, D`Sett $a=\sqrt{x}$ og $b=\sqrt{y}$. Da står det $x+y\geq 2\sqrt{xy}$, og vi deler på 2.`) },
      { grad: 5, sp: D`Finn feilen: «Påstand: Det finnes ikke noe største hele tall. Bevis: Anta at $N$ er det største. Da er $N^2\geq N$. Men $N$ er størst, så $N^2\leq N$. Altså er $N^2=N$, og $N=1$. Det største hele tallet er 1.»`, svar: D`Alle slutningene er riktige *gitt* antakelsen om at et største tall finnes. Det beviset viser, er: Hvis det finnes et største helt tall, er det 1. Men 2 er større enn 1, så vi har en motsigelse, og antakelsen må forkastes. Feilen er å stoppe med $N=1$ som svar i stedet for å oppdage at det er umulig.` }
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Induksjon", ferd: ["m13-induksjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`Mange påstander i dette faget har et $n$ i seg og skal gjelde for alle naturlige tall. Vi kan ikke prøve alle. Men tenk på en rekke dominobrikker. Vil du være sikker på at alle faller, trenger du ikke å se på hver enkelt. Du trenger å vite to ting: at den *første* faller, og at hver brikke som faller, *feller den neste*.`,
      { f: F.svg(430, 120, (() => { let s = F.linje(10, 104, 420, 104, { b: 2 }); [[26, 78], [62, 66], [98, 50], [134, 32], [170, 14], [206, 0], [242, 0], [278, 0], [314, 0]].forEach(([x, v], i) => { s += `<g transform="rotate(${v} ${x + 12} 104)"><rect x="${x}" y="34" width="12" height="70" rx="2" fill="${FARGE[i < 5 ? "oransje" : "bla"]}" fill-opacity=".6" stroke="${FARGE.ink}" stroke-width="1.6"/></g>`; }); return s + F.tx(350, 80, "…", { s: 30 }) + F.linje(380, 80, 412, 80, { b: 2.4, pil: true }); })(), { alt: "En rekke dominobrikker der de første faller", maks: 480 }), t: "Grunnlaget: Den første brikken faller. Trinnet: Hver brikke feller den neste." },
      { regel: D`Vi vil vise at påstanden $P(n)$ er sann for alle naturlige tall $n\geq 1$.

        1. **Induksjonsgrunnlaget:** Vis at $P(1)$ er sann.
        2. **Induksjonstrinnet:** Anta at $P(k)$ er sann for et vilkårlig naturlig tall $k$. Vis at da er $P(k+1)$ også sann.

        Da er $P(n)$ sann for alle $n\geq 1$.`, navn: "Induksjonsbevis" },
      D`Mange stusser over ordet «anta». Er det ikke nettopp det vi skal bevise? Nei. Vi antar ikke at påstanden er sann for alle tall. Vi sier: *Hvis* den er sann for $k$, *så* er den sann for $k+1$. Trinnet handler bare om overgangen fra én brikke til den neste. Sammen med grunnlaget gir det alt: $P(1)$ er sann, derfor $P(2)$, derfor $P(3)$ og så videre.`,
      { eks: D`Vis at $1^2+2^2+3^2+\ldots+n^2=\frac{n(n+1)(2n+1)}{6}$ for alle $n\geq 1$.`, navn: "Kvadratsummen", los: [
        D`**Grunnlaget.** For $n=1$ er venstre side $1$ og høyre side $\frac{1\cdot 2\cdot 3}{6}=1$. Formelen stemmer.`,
        D`**Trinnet.** Anta at $1^2+2^2+\ldots+k^2=\frac{k(k+1)(2k+1)}{6}$. *Målet* er formelen med $k+1$ satt inn for $n$: $\frac{(k+1)(k+2)(2k+3)}{6}$.`,
        D`Vi legger til neste ledd, $(k+1)^2$, på begge sider av antakelsen. Venstre side blir summen til og med $(k+1)^2$. Høyre side blir $\frac{k(k+1)(2k+1)}{6}+(k+1)^2$.`,
        D`Vi setter $\frac{k+1}{6}$ utenfor: $\frac{k+1}{6}\cdot\left(k(2k+1)+6(k+1)\right)=\frac{k+1}{6}\cdot(2k^2+7k+6)$.`,
        D`Faktorisering gir $2k^2+7k+6=(k+2)(2k+3)$. Altså står det $\frac{(k+1)(k+2)(2k+3)}{6}$, akkurat målet.`,
        D`**Konklusjon.** Formelen stemmer for $n=1$, og stemmer den for $k$, stemmer den for $k+1$. Da gjelder den for alle $n\geq 1$.`] },
      D`Skriv alltid målet opp *før* du begynner å regne i trinnet. Da vet du hvor du skal, og hvilken faktor det lønner seg å sette utenfor. Men bruk det bare som et kart. Settes målet inn som om det var kjent, har du bevist ingenting.

      ### Induksjon er mer enn summer
      Metoden virker på alt som kan nummereres. Det felles er at vi må finne *tilfelle $k$ inne i tilfelle $k+1$*.`,
      { eks: D`Vis at $4^n-1$ er delelig med 3 for alle $n\geq 1$.`, navn: "Delelighet", los: [
        D`**Grunnlaget.** $4^1-1=3$, som er delelig med 3.`,
        D`**Trinnet.** Anta at $4^k-1=3m$ for et helt tall $m$. Da er $4^k=3m+1$.`,
        D`$4^{k+1}-1=4\cdot 4^k-1=4(3m+1)-1=12m+3=3(4m+1)$, som er delelig med 3.`,
        D`Påstanden gjelder derfor for alle $n\geq 1$.`] },
      { eks: D`Vis at $(x^n)'=n\cdot x^{n-1}$ for alle naturlige tall $n$.`, navn: "En derivasjonsregel", los: [
        D`**Grunnlaget.** $(x^1)'=1=1\cdot x^0$.`,
        D`**Trinnet.** Anta at $(x^k)'=k\cdot x^{k-1}$. Vi skriver $x^{k+1}=x\cdot x^k$ og bruker produktregelen.`,
        D`$(x\cdot x^k)'=1\cdot x^k+x\cdot k\,x^{k-1}=x^k+k\,x^k=(k+1)\,x^k$`,
        D`Det er regelen for $n=k+1$. Den gjelder derfor for alle naturlige tall.`] },
      { eks: D`Vis at $2^n>n^2$ for alle $n\geq 5$.`, navn: "Et annet startpunkt", los: [
        D`Påstanden er gal for $n=2$, 3 og 4: $2^3=8<9$ og $2^4=16=4^2$. Vi starter derfor på 5.`,
        D`**Grunnlaget.** $2^5=32>25=5^2$.`,
        D`**Trinnet.** Anta $2^k>k^2$, der $k\geq 5$. Da er $2^{k+1}=2\cdot 2^k>2k^2=k^2+k^2$.`,
        D`Siden $k\geq 5$, er $k^2\geq 5k=2k+3k>2k+1$. Altså er $2^{k+1}>k^2+2k+1=(k+1)^2$.`] },
      D`### «Bevis» som ser riktige ut
      Den beste måten å forstå de to delene på er å se hva som skjer når én mangler.`,
      { eks: D`**Påstand:** $n=n+1$ for alle $n$. **«Bevis»:** Anta at $k=k+1$. Legg til 1 på begge sider: $k+1=k+2$. Det er påstanden for $k+1$. Altså gjelder den for alle $n$. Hva er galt?`, navn: "Når grunnlaget mangler", los: [
        D`Trinnet er faktisk helt korrekt! *Hvis* $k=k+1$ hadde vært sant, ville $k+1=k+2$ også vært sant.`,
        D`Men ingen har sjekket $n=1$. Der står det $1=2$, og det er galt.`,
        D`Hver brikke ville felt den neste. Men ingen dyttet den første.`] },
      { eks: D`**Påstand:** Alle biler har samme farge. **«Bevis»:** Med én bil er det opplagt. Anta at alle samlinger med $k$ biler har samme farge. Ta $k+1$ biler. Fjern den første: De $k$ som er igjen, har samme farge. Sett den tilbake og fjern den siste: Også disse $k$ har samme farge. De to gruppene overlapper, så alle $k+1$ har samme farge.`, navn: "Når trinnet svikter ett sted", los: [
        D`Grunnlaget er i orden, og trinnet virker for $k=2$, $k=3$ og alle større tall. Der er det alltid minst én bil som er med i begge gruppene.`,
        D`Men trinnet må virke for *alle* $k$ fra og med 1. For $k=1$ har vi to biler. Fjerner vi den første, står nummer to igjen. Fjerner vi den siste, står nummer én igjen. De to gruppene har ingen bil felles.`,
        D`Brikke 1 feller ikke brikke 2. Resten av rekka står støtt.`] },
      D`### Hva tunnelen lærer oss om induksjon
      Når et lag har sprengt en salve, setter de opp måleinstrumentet på nytt lenger inne. Den nye plassen måles ut fra den forrige, som ble målt ut fra den før der, helt tilbake til tunnelåpningen. Det ligner til forveksling på induksjon: Er første punkt riktig, og er hvert punkt riktig i forhold til det forrige, så er alle riktige.

      I matematikken holder det. En sannhet blir ikke litt mindre sann når den gis videre. En *måling* gjør det. Hvert steg har en liten feil, og feilen fra det første steget følger med til det siste. Etter femti steg er spørsmålet ikke lenger *om* det siste punktet er feil, men *hvor mye*. Regnestykket som svarer på det, inneholder merkelig nok kvadratsummen du nettopp beviste. Vi kommer tilbake til den i siste kapittel.`
    ], oppg: [
      { grad: 1, sp: D`Vi skal vise $2+4+6+\ldots+2n=n(n+1)$ med induksjon. Skriv ned grunnlaget, antakelsen og målet. Du skal ikke fullføre beviset.`, svar: D`Grunnlaget: $n=1$ gir $2=1\cdot 2$. Antakelsen: $2+4+\ldots+2k=k(k+1)$. Målet: $2+4+\ldots+2k+2(k+1)=(k+1)(k+2)$.` },
      { grad: 2, sp: D`Vis med induksjon at $1+3+5+\ldots+(2n-1)=n^2$.`, svar: D`$n=1$: $1=1^2$. Anta $1+3+\ldots+(2k-1)=k^2$. Neste ledd er $2(k+1)-1=2k+1$. Summen blir $k^2+2k+1=(k+1)^2$, som er formelen for $k+1$. Altså gjelder den for alle $n\geq 1$.` },
      { grad: 3, sp: D`Vis med induksjon at $n^3+2n$ er delelig med 3 for alle $n\geq 1$.`, svar: D`$n=1$: $1+2=3$. Anta $k^3+2k=3m$. Da er $(k+1)^3+2(k+1)=k^3+3k^2+3k+1+2k+2=(k^3+2k)+3(k^2+k+1)=3(m+k^2+k+1)$, som er delelig med 3.` },
      { grad: 3, sp: D`En følge er gitt ved $a_1=1$ og $a_{n+1}=2a_n+1$. Vis med induksjon at $a_n=2^n-1$.`, svar: D`$n=1$: $2^1-1=1=a_1$. Anta $a_k=2^k-1$. Da er $a_{k+1}=2(2^k-1)+1=2^{k+1}-1$, som er formelen for $k+1$.` },
      { grad: 4, sp: D`Vis med induksjon at $1^3+2^3+\ldots+n^3=\frac{n^2(n+1)^2}{4}$. Hvilken kjent sum er roten av høyre side?`, svar: D`$n=1$: $1=\frac{1\cdot 4}{4}$. Anta formelen for $k$. Vi legger til $(k+1)^3$ og får $\frac{(k+1)^2}{4}$ ganget med $k^2+4(k+1)=(k+2)^2$, som er formelen for $k+1$. Roten er $\frac{n(n+1)}{2}=1+2+\ldots+n$. Summen av kuber er altså kvadratet av trekanttallet.` },
      { grad: 4, sp: D`**Påstand:** $1+2+\ldots+n=\frac{n^2+n+2}{2}$. **«Bevis»:** Anta formelen for $k$. Da er $\frac{k^2+k+2}{2}+(k+1)=\frac{k^2+3k+4}{2}=\frac{(k+1)^2+(k+1)+2}{2}$. Altså gjelder den for alle $n$. Kontroller utregningen, og finn feilen.`, svar: D`Utregningen er riktig: $(k+1)^2+(k+1)+2=k^2+3k+4$. Men grunnlaget mangler, og det svikter: For $n=1$ gir formelen 2, ikke 1. Formelen er 1 for stor for alle $n$. Trinnet kan ikke oppdage det, fordi feilen følger med uendret.` },
      { grad: 5, sp: D`En følge er gitt ved $a_1=1$ og $a_{n+1}=\sqrt{2+a_n}$. Vis med induksjon at $a_n<2$ for alle $n$. Hva må likevekten være?`, svar: D`$a_1=1<2$. Anta $a_k<2$. Da er $a_{k+1}=\sqrt{2+a_k}$ mindre enn $\sqrt{2+2}=2$, fordi rotfunksjonen er voksende. Altså er $a_n<2$ for alle $n$. Likevekten oppfyller $x=\sqrt{2+x}$, altså $x^2-x-2=0$ med $x\geq 0$, som gir $x=2$. Følgen nærmer seg 2 uten å nå fram.` }
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Fra gjetning til bevis", ferd: ["m13-bevis-selv"], antall: [1, 1, 1, 1, 1], inn: [
      D`I lærebøker kommer påstanden først og beviset etterpå. I virkeligheten er det motsatt. Noen leker med tall, ser et mønster og lurer på hvorfor. Da er det tre ting å gjøre: samle tilfeller, formulere påstanden presist og finne *grunnen*.

      Regn ut $n^3-n$ for de første tallene: 0, 6, 24, 60, 120, 210. Alle er delelige med 6. Er det en tilfeldighet? Å stirre på tallene hjelper ikke. Vi må se på *uttrykket*.`,
      { eks: D`Vis at $n^3-n$ er delelig med 6 for alle hele tall $n$.`, navn: "Faktorisering viser grunnen", los: [
        D`$n^3-n=n(n^2-1)=(n-1)\cdot n\cdot(n+1)$. Det er tre hele tall etter hverandre!`,
        D`Blant tre slike tall er minst ett et partall, og nøyaktig ett er delelig med 3.`,
        D`Produktet er derfor delelig med både 2 og 3. Siden 2 og 3 ikke har noen felles faktor, er det delelig med $2\cdot 3=6$.`] },
      D`Siste linje er verdt å stoppe ved. Er et tall delelig med både 4 og 6, er det *ikke* nødvendigvis delelig med 24, for eksempel 12. Slutningen krever at tallene ikke har felles faktorer. Skriver du ned slike begrunnelser, oppdager du selv når de svikter.

      ### Å oversette ord til bokstaver
      Det viktigste verktøyet er å gi tingene navn. «To oddetall etter hverandre» blir $2k-1$ og $2k+1$. «Et tall som gir 2 i rest når det deles på 5» blir $5k+2$. Skal det være *to vilkårlige* oddetall, må de ha hver sin bokstav: $2k+1$ og $2m+1$. Bruker du $k$ i begge, har du bare snakket om to like tall.`,
      { eks: D`Vis at forskjellen mellom kvadratene av to oddetall etter hverandre er delelig med 8.`, navn: "Et helt bevis", los: [
        D`**Det vi vet:** To oddetall etter hverandre kan skrives $2k-1$ og $2k+1$, der $k$ er et helt tall.`,
        D`**Det vi vil vise:** $(2k+1)^2-(2k-1)^2$ er delelig med 8.`,
        D`**Regning:** $(4k^2+4k+1)-(4k^2-4k+1)=8k$.`,
        D`**Konklusjon:** $8k$ er delelig med 8 for alle hele tall $k$, så påstanden er bevist.`] },
      D`Oppskriften med fire overskrifter er ikke et krav, men den hindrer den vanligste feilen: å starte med det som skal vises, regne til man får noe som er sant, og tro at man er ferdig. $-1=1$ gir $1=1$ når vi kvadrerer begge sider. Det siste er sant. Det beviser ikke det første.

      ### Bevis med vektorer
      I geometrien er det ofte vektorer som gir de korteste bevisene. Ideen er å velge noen få vektorer og uttrykke alt annet med dem.`,
      { eks: D`$AB$ er diameteren i en sirkel, og $C$ er et annet punkt på sirkelen. Vis at $\angle ACB=90°$.`, navn: "Thales' setning", f: geo({ p: { S: [0, 0], A: [-5, 0], B: [5, 0], C: [2.2, 4.49] }, l: [["AB", ""], ["AC", "", { f: "bla" }], ["BC", "", { f: "bla" }], ["SC", "", { f: "rod", pil: true }], ["SB", "", { f: "gronn", pil: true }]], n: { S: ["S", 0, 18], C: ["C", 8, -10] }, v: [["ACB", "90"]], hoy: 220, b: 330, kant: 40, ekstra: (X, Y) => `<circle cx="${n1(X(0))}" cy="${n1(Y(0))}" r="${n1(X(5) - X(0))}" fill="none" stroke="${FARGE.ink}" stroke-width="2"/>` + vnavn(X(.55), Y(2.6), "a", "rod") + vnavn(X(2.5), Y(-.75), "b", "gronn"), alt: "Trekant ABC i en halvsirkel" }).replace(/viewBox="0 0 330 [\d.]+"/, 'viewBox="0 12 330 274"'), los: [
        D`La $\vec{a}=\vec{SC}$ og $\vec{b}=\vec{SB}$, der $S$ er sentrum. Begge er radier, så $|\vec{a}|=|\vec{b}|$. Vektoren fra $S$ til $A$ er $-\vec{b}$.`,
        D`$\vec{AC}=\vec{a}-(-\vec{b})=\vec{a}+\vec{b}$ og $\vec{BC}=\vec{a}-\vec{b}$.`,
        D`$\vec{AC}\cdot\vec{BC}=(\vec{a}+\vec{b})\cdot(\vec{a}-\vec{b})=|\vec{a}|^2-|\vec{b}|^2=0$`,
        D`Skalarproduktet er null, og ingen av vektorene er nullvektoren fordi $C$ ikke er $A$ eller $B$. Vinkelen er 90°.`] },
      D`Her er den bærende ideen at de to radiene er like lange. Alt annet er konjugatsetningen.

      ### Gjetninger som ingen har bevist
      Noen påstander er enkle å forstå og umulige å bevise, i hvert fall til nå. **Goldbachs formodning** fra 1742 sier at alle partall større enn 2 er summen av to primtall: $10=3+7$, $28=5+23$. Den er kontrollert for alle partall opp til $4\cdot 10^{18}$, og ingen har funnet et moteksempel. Men etter to trillioner eksempler er den fortsatt en gjetning.`,
      { f: kode(["def primtall(n):", "    if n < 2:", "        return False", "    d = 2", "    while d*d <= n:", "        if n % d == 0:", "            return False", "        d = d + 1", "    return True", "", "def goldbach(n):", "    for p in range(2, n//2 + 1):", "        if primtall(p) and primtall(n - p):", "            return p, n - p", "", "for n in [10, 28, 98, 1000]:", "    print(n, goldbach(n))"], { ut: ["10 (3, 7)", "28 (5, 23)", "98 (19, 79)", "1000 (3, 997)"] }), t: "Programmet kan finne et moteksempel, hvis det finnes et. Det kan aldri bevise at det ikke finnes." },
      { feil: D`To partall er $2k$ og $2k$. Summen er $4k$, så summen av to partall er alltid delelig med 4.`, rett: D`Med samme bokstav har du bare vist det for to *like* partall. To vilkårlige partall er $2k$ og $2m$, og summen er $2(k+m)$. Den er delelig med 2, men ikke alltid med 4. Moteksempel: $2+4=6$.` },
      { tenk: D`Hvor mange områder gir sju punkter på sirkelen, når rekka er $1, 2, 4, 8, 16, 31$? Formelen er $1+\frac{n(n-1)}{2}+\frac{n(n-1)(n-2)(n-3)}{24}$.`, svar: D`$1+21+35=57$. Grunnen til formelen: Hver korde legger til ett område, og hvert skjæringspunkt legger til ett til. Det finnes én korde for hvert *par* av punkter og ett skjæringspunkt for hver gruppe på *fire*.` }
    ], oppg: [
      { grad: 1, sp: abc("Oversett til bokstaver.", "et tall som gir 1 i rest når det deles på 4", "to partall etter hverandre", "to vilkårlige oddetall"), svar: svar(D`$4k+1$`, D`$2k$ og $2k+2$`, D`$2k+1$ og $2m+1$`) },
      { grad: 2, sp: D`Vis at produktet av to vilkårlige oddetall er et oddetall.`, svar: D`$(2k+1)(2m+1)=4km+2k+2m+1=2(2km+k+m)+1$, som er et oddetall.` },
      { grad: 3, sp: D`Regn ut $1\cdot 2\cdot 3\cdot 4+1$, $2\cdot 3\cdot 4\cdot 5+1$ og $3\cdot 4\cdot 5\cdot 6+1$. Lag en gjetning, og bevis den. (Tips: Gang sammen det første og det siste tallet, og de to i midten.)`, svar: D`$25=5^2$, $121=11^2$ og $361=19^2$. Gjetning: Produktet av fire tall etter hverandre pluss 1 er et kvadrattall. $n(n+3)=n^2+3n$ og $(n+1)(n+2)=n^2+3n+2$. Med $u=n^2+3n+1$ er produktet $(u-1)(u+1)=u^2-1$, og pluss 1 blir det $u^2$.` },
      { grad: 4, sp: D`Vis med vektorer at diagonalene i en rombe står vinkelrett på hverandre.`, svar: D`La sidene være $\vec{a}$ og $\vec{b}$ med $|\vec{a}|=|\vec{b}|$. Diagonalene er $\vec{a}+\vec{b}$ og $\vec{b}-\vec{a}$. Skalarproduktet er $|\vec{b}|^2-|\vec{a}|^2=0$, og ingen av diagonalene er nullvektoren.` },
      { grad: 4, sp: D`Gjelder dette? «Hvis $n$ er et naturlig tall, er $n^2+n+41$ et primtall.» Undersøk, og avgjør.`, svar: D`Det stemmer for $n=1, 2, 3, \ldots, 39$, og det er lett å bli lurt. For $n=40$ er $40^2+40+41=40\cdot 41+41=41^2$, som ikke er et primtall. Også $n=41$ gir et tall som er delelig med 41. Påstanden er gal.` },
      { grad: 5, sp: D`Lag en egen påstand om summen av fem hele tall etter hverandre. Bevis den, og undersøk for hvilke antall $m$ det samme gjelder.`, svar: D`Summen av fem tall etter hverandre er $5n$, der $n$ er det midterste, altså delelig med 5. For $m$ tall som starter på $a$, er summen $m\cdot a+\frac{m(m-1)}{2}$. Den er delelig med $m$ akkurat når $\frac{m-1}{2}$ er et helt tall, altså når $m$ er et oddetall. For fire tall er summen aldri delelig med 4: $4a+6$ gir alltid 2 i rest.` }
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Test deg selv", ferd: [], km: "KM3099 KM3106", inn: [
      D`En bevisoppgave gir sjelden poeng for et riktig svar, for svaret står i oppgaven. Det som vurderes, er *kjeden*. Kan en medelev lese den og være overbevist uten å spørre deg om noe? Les beviset ditt høyt, og stopp ved hvert «altså». Kan du ikke si hvorfor, mangler det et ledd.`,
      { tab: [["Ordet i oppgaven", "Det du må gjøre"], ["Vis at, bevis", "Gi en fullstendig begrunnelse som gjelder for alle tilfellene"], ["Undersøk, avgjør om", "Finn ut om det er sant. Bevis det, eller gi et moteksempel"], ["Forklar den bærende ideen", "Pek ut det ene grepet som får beviset til å virke"], ["Finn feilen", "Si nøyaktig hvilket steg som svikter, og for hvilke verdier"]], t: "Hva spør de om?" },
      { eks: D`Vis at $\sum_{i=1}^{n}\frac{1}{i(i+1)}=\frac{n}{n+1}$ for alle $n\geq 1$. Bruk induksjon, og sammenlign med beviset i kapittel 1.`, navn: "Samme sannhet, to bevis", los: [
        D`**Grunnlaget.** $n=1$: $\frac{1}{1\cdot 2}=\frac{1}{2}$ og $\frac{1}{1+1}=\frac{1}{2}$.`,
        D`**Trinnet.** Anta at summen til og med $k$ er $\frac{k}{k+1}$. Målet er $\frac{k+1}{k+2}$.`,
        D`Vi legger til neste ledd: $\frac{k}{k+1}+\frac{1}{(k+1)(k+2)}=\frac{k(k+2)+1}{(k+1)(k+2)}$.`,
        D`Telleren er $k^2+2k+1=(k+1)^2$, så brøken blir $\frac{k+1}{k+2}$. Formelen gjelder for alle $n\geq 1$.`,
        D`I kapittel 1 brukte vi at rekka er en teleskoprekke. Det beviset *fant* svaret. Induksjon kan bare *bekrefte* en formel vi alt har gjettet. Til gjengjeld virker induksjon også når vi ikke ser noe lurt triks.`] },
      { f: F.svg(420, 178, (() => { let s = ""; for (let n = 1; n <= 5; n++) { const x0 = 14 + [0, 34, 88, 162, 256][n - 1]; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const l = Math.max(i, j); s += `<rect x="${x0 + i * 20}" y="${140 - (j + 1) * 20}" width="18" height="18" rx="2" fill="${FARGE[["bla", "oransje", "gronn", "lilla", "turkis"][l]]}" fill-opacity=".6" stroke="${FARGE.ink}" stroke-width="1"/>`; } s += F.tx(x0 + n * 10 - 1, 162, n + "²", { s: 15.5 }); } return s; })(), { alt: "Kvadrater bygd av vinkler med 1, 3, 5, 7 og 9 ruter", maks: 460 }), t: D`Induksjonstrinnet for $1+3+5+\ldots+(2n-1)=n^2$ som bilde: Fra $k^2$ til $(k+1)^2$ trengs en vinkel med $2k+1$ ruter.` },
      D`### Før du leverer et induksjonsbevis
      Gå gjennom fem spørsmål. Har du kontrollert riktig startverdi? Den er ikke alltid 1. Står det tydelig hva du *antar*, og at det bare gjelder for $k$? Har du skrevet opp *målet* for $k+1$? Har du faktisk *brukt* antakelsen i trinnet? Et trinn som ikke bruker den, er enten feil, eller så trengte du ikke induksjon. Og har du avsluttet med en setning som sier hva som er bevist?

      Det fjerde spørsmålet er det viktigste. Marker stedet i utregningen der antakelsen settes inn, for eksempel med en strek under likhetstegnet. Det gjør beviset lettere å lese for andre, og det avslører for deg selv om trinnet henger sammen.

      ### Når du står fast
      Prøv små tall først, også når du tror på påstanden. Tallene viser ofte *hvorfor*. Skriv deretter opp hva ordene i oppgaven betyr, med bokstaver: delelig med 3 betyr $3m$, oddetall betyr $2k+1$, vinkelrett betyr skalarprodukt null. Overraskende mange bevis består av å oversette ordene, regne litt og oversette tilbake.

      Hjelper ikke det, spør du hva som ville vært galt *hvis* påstanden ikke stemte. Klarer du å skrive opp det, er du allerede i gang med et motsigelsesbevis eller et kontrapositivt bevis. Klarer du det heller ikke, leter du etter et moteksempel. Finner du ikke noe, forteller letingen deg som regel hva som hindrer det, og *det* er ofte den bærende ideen.

      ### Å lese et bevis
      På en muntlig prøve kan du bli bedt om å forklare et bevis du ikke har laget selv. Les det da i to omganger. Først raskt, for å finne den bærende ideen. Så sakte, der du for hver linje spør: Hvilken regel er brukt, og hvilken forutsetning krever den? Er det en deling, så spør om nevneren kan være null. Er det en rot, så spør om uttrykket kan være negativt.`
    ], oppg: [
      { grad: 2, sp: D`Avgjør om påstanden er sann: «Summen av to irrasjonale tall er alltid irrasjonal.»`, svar: D`Den er gal. Moteksempel: $\sqrt{2}+(-\sqrt{2})=0$, som er rasjonalt.` },
      { grad: 2, sp: D`Vis med induksjon at $5^n-1$ er delelig med 4 for alle $n\geq 1$.`, svar: D`$n=1$: $5-1=4$. Anta $5^k=4m+1$. Da er $5^{k+1}-1=5(4m+1)-1=20m+4=4(5m+1)$.` },
      { grad: 3, sp: D`Vis med induksjon at $\sum_{i=1}^{n}i\cdot 2^{i-1}=(n-1)\cdot 2^n+1$.`, svar: D`$n=1$: $1=0\cdot 2+1$. Anta formelen for $k$. Neste ledd er $(k+1)\cdot 2^k$. Summen blir $(k-1)\cdot 2^k+1+(k+1)\cdot 2^k=2k\cdot 2^k+1=k\cdot 2^{k+1}+1$, som er formelen for $k+1$.` },
      { grad: 3, sp: D`Vis at $\sqrt{3}$ er irrasjonal. Du kan bruke uten bevis at hvis $a^2$ er delelig med 3, er $a$ det.`, svar: D`Anta $\sqrt{3}=\frac{a}{b}$, forkortet så langt det går. $a^2=3b^2$ gir at $a=3c$. Da er $9c^2=3b^2$, altså $b^2=3c^2$, så også $b$ er delelig med 3. Det strider mot at brøken var forkortet.` },
      { grad: 4, sp: D`Et «bevis» for at $\sqrt{4}$ er irrasjonal: «Anta $\sqrt{4}=\frac{a}{b}$, forkortet. $a^2=4b^2$, så $a^2$ er delelig med 4, og dermed er $a$ delelig med 4 …» Hvor svikter det?`, svar: D`At $a^2$ er delelig med 4, betyr bare at $a$ er delelig med 2, ikke med 4. Eksempel: $a=2$ og $a^2=4$. Med $a=2c$ får vi $c^2=b^2$, og det er ingen motsigelse. $\sqrt{4}=\frac{2}{1}$ er rasjonal.` },
      { grad: 4, sp: D`Vis med induksjon at $n$ linjer i planet, der ingen er parallelle og ingen tre går gjennom samme punkt, deler planet i $\frac{n^2+n+2}{2}$ områder.`, svar: D`$n=1$: Én linje gir 2 områder, og $\frac{1+1+2}{2}=2$. Anta at $k$ linjer gir $\frac{k^2+k+2}{2}$. En ny linje skjærer de $k$ andre i $k$ ulike punkter og deles i $k+1$ stykker. Hvert stykke deler ett område i to, så det kommer $k+1$ nye. $\frac{k^2+k+2}{2}+k+1=\frac{k^2+3k+4}{2}=\frac{(k+1)^2+(k+1)+2}{2}$.` },
      { grad: 5, sp: D`Et sjakkbrett på $2^n\times 2^n$ ruter har én rute fjernet. Vis med induksjon at resten kan dekkes med L-formede brikker på tre ruter, uansett hvilken rute som mangler.`, svar: D`$n=1$: Et $2\times 2$-brett uten én rute *er* en L-brikke. Anta at det går for $2^k\times 2^k$. Del et $2^{k+1}\times 2^{k+1}$-brett i fire like store deler. Den manglende ruta ligger i én av dem. Legg én L-brikke midt på brettet, slik at den dekker én rute i hver av de tre *andre* delene. Nå mangler alle fire delene nøyaktig én rute, og hver av dem kan dekkes etter antakelsen.` }
    ] }
  ],
  sam: [
    "Eksempler gir en gjetning. Et **bevis** gjelder for alle tilfellene på en gang. Ett moteksempel er nok til å felle en påstand.",
    D`**Direkte bevis:** Anta $P$, og regn deg fram til $Q$. **Kontrapositivt:** Anta ikke $Q$, og vis ikke $P$. **Motsigelse:** Anta at påstanden er gal, og finn noe umulig.`,
    "**Den bærende ideen** er det ene grepet som får beviset til å virke.",
    D`**Induksjon:** Vis påstanden for den første verdien. Anta den for $k$, og vis den for $k+1$. Begge deler må være med, og trinnet må virke for alle $k$ fra startverdien av.`,
    "Skriv ordene med bokstaver, og gi vilkårlige tall hver sin bokstav.",
    D`$1^2+2^2+\ldots+n^2=\frac{n(n+1)(2n+1)}{6}$`],
  samf: F.svg(640, 250, (() => { const boks = (x, y, w, h, f, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + l.map((q, i) => F.tx(x + w / 2, y + 26 + i * 24, q, { s: i ? 16.5 : 17.5, v: i ? 600 : 700 })).join(""); return boks(200, 8, 240, 40, "ink", ["Er påstanden sann?"]) + F.linje(240, 50, 130, 84, { b: 2.4, pil: true }) + F.linje(400, 50, 470, 84, { b: 2.4, pil: true }) + F.tx(150, 62, "nei", { s: 16.5 }) + F.tx(462, 62, "ja, bevis den", { s: 16.5, a: "start" }) + boks(14, 90, 190, 64, "rod", ["Moteksempel", "ett er nok"]) + boks(230, 90, 396, 64, "bla", ["Gjelder den for alle naturlige tall?", "Prøv induksjon: grunnlag + trinn"]) + F.linje(428, 156, 428, 180, { b: 2.4, pil: true }) + F.tx(440, 173, "ellers", { s: 16, a: "start" }) + boks(14, 186, 196, 56, "gronn", ["Direkte", "fra P til Q"]) + boks(222, 186, 196, 56, "oransje", ["Kontrapositivt", "fra ikke Q til ikke P"]) + boks(430, 186, 196, 56, "lilla", ["Motsigelse", "anta det motsatte"]); })(), { alt: "Oversikt over bevismetoder", maks: 640 })
}
]];
}
