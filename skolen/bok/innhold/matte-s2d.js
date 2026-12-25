/* Matematikk S2, kapittel 4: Kostnad, inntekt og overskudd. Hjelperne ligger i matte-s2.js. Tallene om spillet: K(x) = 0,1x² + 90x + 64 000 og p(x) = 590 − 0,4x */
{
const { D, kap, n1, tx, inni, graf, areal, fortegn, kode, abc, svar, UTEN, MED, tabell, stolper } = BOKER["matte-s2"].hj;
const K = x => .1 * x * x + 90 * x + 64000, p = x => 590 - .4 * x;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 4 */
{ navn: "Kostnad, inntekt og overskudd", laer: [
    "Finne og tolke grensekostnad, grenseinntekt og enhetskostnad",
    "Forklare hvorfor enhetskostnaden er lavest når den er lik grensekostnaden",
    "Finne det antallet som gir størst overskudd, og prisen som hører til",
    "Regne ut samlet kostnad og endring i overskudd som integraler",
    "Si hva en økonomisk modell ikke tar med"],
  inn: [
    D`Torsdag 14. januar 2027 skrev Ylva og Kasim under på lånet. Pengene kom på konto samme dag, og nå gjenstår det ene spørsmålet ingen hadde stilt høyt: *hvor mange* esker?

    «Tusen», sa Kasim. «Da blir de billigere.»

    «Per stykk», sa Ylva.

    Trykkeriet hadde gitt dem to opplysninger. Oppstarten koster 64 000 kroner. Deretter koster eske nummer $x$ omtrent $0,2x+90$ kroner. Selv hadde de spurt gjestene i to uker: «Hva ville du betalt?» Svarene lå på en graf som falt nokså jevnt, og ved 590 kroner sluttet folk å svare og begynte å le. Det holder til å finne et svar. Om det holder til å finne det *riktige*, er et annet spørsmål, og vi kommer til det også.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Hva koster én til?", ferd: ["m13-grensekostnad"], antall: [0, 2, 1, 1, 1], inn: [
      D`Den samlede kostnaden for $x$ esker fant vi i kapittel 3 ved å integrere: $K(x)=0,1x^2+90x+64\,000$. For 500 esker blir det 134 000 kroner. Men det kan bety tre ulike ting å spørre hva en eske koster.

      - Hva kostet *alle*? $K(500)=134\,000$ kroner.
      - Hva kostet hver *i snitt*? $\frac{134\,000}{500}=268$ kroner.
      - Hva koster *én til*? $K(501)-K(500)=190,10$ kroner.

      Spør noen om du skal ta imot en bestilling på én ekstra eske til 230 kroner, er det bare det siste tallet som betyr noe. Snittet sier nei, for 230 er mindre enn 268. Men de 64 000 er betalt uansett. Eske nummer 501 gir 230 og koster 190.`,
      { regel: D`**Grensekostnaden** er den deriverte av kostnaden, $K'(x)$. Den er omtrent det én enhet til koster:

        $$K'(x)\approx K(x+1)-K(x)$$

        **Enhetskostnaden** er $E(x)=\frac{K(x)}{x}$, det hver enhet koster i snitt.`, navn: "Grensekostnad og enhetskostnad" },
      D`Hvorfor kan vi bruke den deriverte? $K'(x)$ er grenseverdien av $\frac{K(x+h)-K(x)}{h}$. Setter vi $h=1$ i stedet for å la $h$ gå mot null, får vi akkurat $K(x+1)-K(x)$. Når det lages mange enheter, er én enhet et lite steg, og feilen er liten. Her er $K'(500)=0,2\cdot 500+90=190$, mens den nøyaktige forskjellen er 190,10. Ti øre er ikke verdt å krangle om.`,
      { f: graf({ x: [0, 1080], y: [0, 290], steg: 200, stegY: 50, h: 250, b: 410, xnavn: "x", ynavn: "1000 kr", f: [{ f: x => K(x) / 1000, farge: "bla", navn: "K(x)", navnX: 960, ved: 1 }, { f: x => (134000 + 190 * (x - 500)) / 1000, fra: 150, til: 950, farge: "rod", stiplet: true }, { f: x => .268 * x, fra: 0, til: 900, farge: "graa", stiplet: true }], punkt: [{ x: 500, y: 134, farge: "rod" }] }, M => tx(M.X(735), M.Y(140), "stigning 190", { s: 15.5, f: "rod", a: "start" }) + tx(M.X(225), M.Y(23), "stigning 268", { s: 15.5, f: "graa", a: "start" })), t: "Tangenten viser grensekostnaden. Linja fra origo viser enhetskostnaden. Begge går gjennom det samme punktet, men de har ulik stigning." },
      { eks: "En bedrift lager såper. Kostnaden for $x$ såper per dag er $K(x)=0,01x^3-0,6x^2+20x+200$ kroner. Finn grensekostnaden når det lages 30 såper. Når er den lavest, og hva forteller det?", navn: "Først billigere, så dyrere", los: [
        D`$K'(x)=0,03x^2-1,2x+20$, og $K'(30)=27-36+20=11$. Såpe nummer 31 koster omtrent 11 kroner.`,
        D`$K''(x)=0,06x-1,2=0$ gir $x=20$. Den andrederiverte går fra negativ til positiv, så grensekostnaden har et minimum der: $K'(20)=12-24+20=8$ kroner.`,
        D`Fram til 20 såper blir hver ny billigere enn den forrige, for da utnytter de utstyret bedre. Etterpå blir det trangt på benken, og hver ny blir dyrere. Punktet der det snur, er vendepunktet på grafen til $K$.`] },
      D`### Når er enhetskostnaden lavest?
      Kasim vil ha den billigste esken. For spillet er

      $$E(x)=\frac{0,1x^2+90x+64\,000}{x}$$

      $$E(x)=0,1x+90+\frac{64\,000}{x}$$

      Lager de få, må hver eske bære en stor del av de 64 000. Lager de svært mange, blir hver ny eske dyr. Et sted mellom er snittet lavest. $E'(x)=0,1-\frac{64\,000}{x^2}=0$ gir $x^2=640\,000$ og $x=800$. Da er $E(800)=80+90+80=250$ kroner. Og $K'(800)=0,2\cdot 800+90=250$. At de to er like, er ikke tilfeldig.`,
      { regel: D`La $K$ være deriverbar for $x>0$. Har enhetskostnaden en laveste verdi inne i intervallet vi ser på, er den lik grensekostnaden der: $E(x)=K'(x)$.`, navn: "Bunnpunktet" },
      D`**Bevis.** Kvotientregelen gir

      $$E'(x)=\frac{K'(x)\cdot x-K(x)}{x^2}=\frac{K'(x)-E(x)}{x}$$

      Den siste overgangen er bare å dele hvert ledd på $x$. Altså synker $E$ når $K'(x)<E(x)$ og stiger når $K'(x)>E(x)$, og er det et bunnpunkt, må de være like der.

      Beviset sier det samme som karakterkortet ditt. Er den neste karakteren dårligere enn snittet, trekker den snittet ned. Er den bedre, trekker den det opp. Snittet står bare stille når den nye er lik snittet.`,
      { f: graf({ x: [0, 1250], y: [0, 520], steg: 200, stegY: 100, h: 240, b: 410, xnavn: "x", ynavn: "kr", f: [{ f: x => .1 * x + 90 + 64000 / x, fra: 150, til: 1200, farge: "bla", navn: "E(x)", navnX: 330, ved: 1 }, { f: x => .2 * x + 90, fra: 0, til: 1200, farge: "oransje", navn: "K′(x)", navnX: 1120, ved: 1, dx: -8 }], punkt: [{ x: 800, y: 250, farge: "rod" }] }), t: "Grensekostnaden skjærer enhetskostnaden i bunnpunktet, 800 esker og 250 kroner." },
      { feil: "«Vi bør lage 800, for da er esken billigst.»", rett: "Billigst per eske er ikke det samme som størst overskudd. Uten å vite hva eskene kan selges for, vet du ingenting om hvor mange som bør lages. Til det trenger du inntekten også." },
      { tenk: D`Hvorfor er de faste kostnadene med i enhetskostnaden, men ikke i grensekostnaden? Hva skjer med de to grafene hvis oppstarten blir 20 000 kroner dyrere?`, svar: D`Faste kostnader forsvinner når vi deriverer: De endrer seg ikke av at det lages én til. Grafen til $K'$ blir liggende. Grafen til $E$ løftes, mest til venstre, og bunnpunktet flytter seg mot høyre langs grafen til $K'$, til $x=\sqrt{840\,000}\approx 917$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Kostnaden for $x$ enheter er $K(x)=0,5x^2+20x+800$. Finn $K'(40)$, og forklar hva tallet betyr.`, svar: D`$K'(x)=x+20$, så $K'(40)=60$. Enhet nummer 41 koster omtrent 60 kr.` },
      { grad: 2, sp: UTEN + D`Finn det antallet som gir lavest enhetskostnad for funksjonen i oppgaven over. Hva er enhetskostnaden da?`, svar: D`$E(x)=0,5x+20+\frac{800}{x}$. $E'(x)=0,5-\frac{800}{x^2}=0$ gir $x=40$, og $E(40)=20+20+20=60$ kr. Den er lik $K'(40)$.` },
      { grad: 3, sp: D`En bedrift har $K(100)=52\,000$ og $K'(100)=340$. Omtrent hva koster det å lage 103 enheter? Er enhetskostnaden på vei opp eller ned?`, svar: D`Omtrent $52\,000+3\cdot 340=53\,020$ kr. Enhetskostnaden er 520, som er mer enn grensekostnaden, så den er på vei ned.` },
      { grad: 4, sp: D`Vis at når $K(x)=ax^2+bx+c$ med positive $a$ og $c$, er enhetskostnaden lavest for $x=\sqrt{\frac{c}{a}}$, og at den da er $b+2\sqrt{ac}$.`, svar: D`$E(x)=ax+b+\frac{c}{x}$ og $E'(x)=a-\frac{c}{x^2}=0$ gir $x=\sqrt{\frac{c}{a}}$. Da er $ax=\frac{c}{x}=\sqrt{ac}$, så $E=b+2\sqrt{ac}$. $E''(x)=\frac{2c}{x^3}>0$, så det er et minimum.` },
      { grad: 5, sp: D`En leder sier: «Snittkostnaden vår er 80 kroner, så vi taper på alle bestillinger under 80.» Når har lederen rett, og når ikke? Lag et regneeksempel, og ta med hva som skjer på lang sikt.`, svar: D`På kort sikt er det grensekostnaden som avgjør. Er den 50, tjener de 20 på en ekstra bestilling til 70. Men selges *alt* under snittkostnaden, dekkes aldri de faste kostnadene, og på lang sikt må prisen i snitt minst være lik enhetskostnaden. Billige ekstrasalg kan dessuten ødelegge prisen for resten.` }
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Hvor mange, og til hvilken pris?", ferd: ["m13-overskudd"], antall: [1, 0, 2, 1, 1], inn: [
      D`Skal du selge flere, må du som regel ta mindre betalt. Svarene fra gjestene passer med at det kan selges $x$ esker når prisen er $p(x)=590-0,4x$ kroner uten merverdiavgift. **Inntekten** er pris ganger antall:

      $$I(x)=x\cdot(590-0,4x)=590x-0,4x^2$$

      **Overskuddet** er inntekt minus kostnad, $O(x)=I(x)-K(x)$.

      Tenk deg at du står ved 300 esker og vurderer én til. **Grenseinntekten** er $I'(300)=590-0,8\cdot 300=350$ kroner, og grensekostnaden er $K'(300)=150$. Da er det 200 kroner å tjene, så du lager den. Ved 600 esker er $I'(600)=110$ og $K'(600)=210$. Den 601. esken *koster* deg 100 kroner. Du har altså laget for mange. Et sted mellom er de to like.`,
      { regel: D`La $I$ og $K$ være deriverbare. Er overskuddet størst for en verdi $x$ inne i intervallet, må

        $$I'(x)=K'(x)$$

        Det følger av $O'(x)=I'(x)-K'(x)=0$. Kontroller at det er et toppunkt: $O'$ må skifte fra pluss til minus, for eksempel fordi $O''(x)<0$.`, navn: "Størst overskudd" },
      { eks: "Hvor mange esker bør Ylva og Kasim bestille, hva bør prisen være, og hva blir overskuddet?", navn: "Bestillingen", los: [
        D`$O(x)=I(x)-K(x)$ $=590x-0,4x^2-0,1x^2-90x-64\,000$ $=-0,5x^2+500x-64\,000$`,
        D`$O'(x)=-x+500=0$ gir $x=500$. Siden $O''(x)=-1<0$, er det et toppunkt.`,
        D`Prisen er $p(500)=590-200=390$ kroner. Overskuddet er $O(500)=-125\,000+250\,000-64\,000=61\,000$ kroner.`,
        D`Butikkprisen må ha med 25 prosent merverdiavgift, og blir $390\cdot 1,25=487,50$ kroner.`] },
      { f: graf({ x: [0, 1080], y: [-90, 240], steg: 200, stegY: 50, h: 270, b: 410, xnavn: "x", ynavn: "1000 kr", f: [{ f: x => x * p(x) / 1000, farge: "gronn", navn: "I", navnX: 640, ved: 1 }, { f: x => K(x) / 1000, farge: "oransje", navn: "K", navnX: 935, ved: -1 }, { f: x => (x * p(x) - K(x)) / 1000, farge: "bla", navn: "O", navnX: 690, ved: 1 }], punkt: [{ x: 500, y: 61, farge: "bla" }, { x: 150.7, y: 0, farge: "graa", hul: true }, { x: 849.3, y: 0, farge: "graa", hul: true }, { x: 500, y: 195, farge: "gronn" }, { x: 500, y: 134, farge: "oransje" }] }), t: D`Overskuddet er avstanden fra $K$ opp til $I$. Den er størst der grafene er like bratte. Mellom 151 og 849 esker går de i pluss.` },
      D`Legg merke til tre forskjellige «beste» på samme graf. *Inntekten* er størst når $590-0,8x=0$, altså ved 737,5 esker. *Enhetskostnaden* er lavest ved 800. *Overskuddet* er størst ved 500. Kasims tusen ville gitt $O(1000)=-64\,000$. De ville tapt nøyaktig det de betalte for å stille inn maskinene.

      Kasim så lenge på grafen. «Femhundre er det samme tallet jeg kom fram til i høst», sa han. Det stemmer, i kapittel 1, men av en helt annen grunn. Ylva vil ikke kalle det en bekreftelse. To gjetninger som er enige, er fortsatt gjetninger.`,
      { eks: D`Såpebedriften fra 4A selger til en butikkjede som betaler fast pris, 35 kroner per såpe, uansett antall. Hvor mange bør de lage om dagen?`, navn: "Når prisen er gitt", los: [
        D`Da er $I(x)=35x$ og grenseinntekten $I'(x)=35$, den samme for alle såpene.`,
        D`$K'(x)=35$ gir $0,03x^2-1,2x-15=0$, altså $x^2-40x-500=0$ og $x=50$ (eller $x=-10$, som ikke passer).`,
        D`$K(50)=1250-1500+1000+200=950$ og $O(50)=1750-950=800$ kroner per dag.`,
        D`$O''(50)=-K''(50)=-(3-1,2)=-1,8<0$, så det er et maksimum. For en bedrift med fast pris er regelen enkel: Lag flere så lenge neste enhet koster mindre enn prisen.`] },
      D`### Hva modellen ikke sier
      Overskuddet på 61 000 kroner forutsetter at *alle* eskene blir solgt til 390 kroner. Med prognosen fra kapittel 1 er 400 solgt etter tretten uker, og de siste kan bli stående. Selger de bare 400, er inntekten 156 000 og overskuddet 22 000. De går i null ved $\frac{134\,000}{390}\approx 344$ solgte.

      Rentene på lånet, 7672 kroner, er ikke med. Det er heller ikke lønn til Kasim, som har brukt hver eneste kveld siden september. Og prisfunksjonen kommer fra folk som sa hva de *ville* betalt mens de satt i en kafé de liker, uten å ta fram lommeboka. Slike svar er gjerne for høye.

      Er modellen da ubrukelig? Nei. Den viser at 1000 er for mange nesten uansett hvordan du justerer den, og at de tåler å bomme litt: Mellom 400 og 600 esker er overskuddet aldri under 56 000. Et toppunkt er flatt på toppen. Det er en trøst når tallene er usikre.`,
      { feil: D`«$I'(x)=0$ gir størst overskudd.»`, rett: D`Det gir størst *inntekt*. Da har du glemt at det koster noe å lage varene. Bare når grensekostnaden er null, som for en nedlasting, er svaret det samme.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$I(x)=80x-x^2$ og $K(x)=20x+500$. Finn det antallet som gir størst overskudd, og regn ut overskuddet.`, svar: D`$80-2x=20$ gir $x=30$. $I(30)=1500$ og $K(30)=1100$, så $O(30)=400$` },
      { grad: 2, sp: UTEN + D`Prisen på en vare er $p(x)=120-0,2x$ når det selges $x$ enheter. Finn grenseinntekten når $x=200$, og forklar hvorfor den er lavere enn prisen.`, svar: D`$I(x)=120x-0,2x^2$, så $I'(200)=40$, mens prisen er 80. For å selge én til må prisen ned for *alle* enhetene.` },
      { grad: 3, sp: D`Trykkeriet setter opp oppstartskostnaden med 10 000 kroner. Hvordan påvirker det antallet som gir størst overskudd, prisen og overskuddet? Når bør Ylva og Kasim la være å trykke spillet?`, svar: D`$O'(x)$ er uendret, så antallet (500) og prisen (390) er de samme. Overskuddet blir 10 000 lavere. Blir oppstarten mer enn $64\,000+61\,000=125\,000$, er største overskudd negativt.` },
      { grad: 4, sp: MED + abc(D`En nettbutikk selger $x$ plakater per uke til prisen $p(x)=300e^{-0,01x}$ kroner. Hver plakat koster 50 kroner å lage.`, D`Vis at $I'(x)=300(1-0,01x)e^{-0,01x}$.`, D`Hvor mange plakater gir størst inntekt, og hva er prisen da?`, D`Prøv deg fram til det hele antallet som gir størst overskudd.`), svar: svar(D`Produktregelen med $u=300x$ og $v=e^{-0,01x}$, der $v'=-0,01v$: $u'v+uv'=300v-3xv$. Sett $300v$ utenfor.`, D`$x=100$ og $p(100)=300e^{-1}\approx 110$ kr`, D`$I'(x)=50$ gir $x\approx 67$. $O(67)\approx 6935$ kr per uke, og nabotallene gir litt mindre.`) },
      { grad: 5, sp: D`Etterspørselen er $p(x)=a-bx$ og kostnaden $K(x)=cx+d$, med positive tall og $a>c$. Vis at den beste prisen er midt mellom $a$ og $c$. Hva sier det om hvor mye av en avgift på $t$ kroner per enhet som havner på kunden?`, svar: D`$a-2bx=c$ gir $x=\frac{a-c}{2b}$ og $p=a-\frac{a-c}{2}=\frac{a+c}{2}$. Med avgift blir $c$ til $c+t$, og prisen øker med $\frac{t}{2}$. I denne modellen deler kunden og bedriften avgiften likt per enhet.` }
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Fra neste eske til alle eskene", ferd: ["m13-samlet-kostnad"], antall: [1, 2, 1, 1, 1], inn: [
      D`Trykkeriet ringte: Tilbudet gjaldt også 550 esker, hvis de ville. Hva koster de femti ekstra? Grensekostnaden ved 500 er 190 kroner, så et raskt svar er $50\cdot 190=9500$. Men grensekostnaden vokser underveis. Eske nummer 550 koster nesten 200. Vi må legge sammen femti ulike tall, eller la integralet gjøre det:

      $$\int_{500}^{550}(0,2x+90)\,dx$$

      $$=\left[0,1x^2+90x\right]_{500}^{550}$$

      Svaret blir $79\,750-70\,000=9750$ kroner.`,
      { regel: D`Er $K'$ og $I'$ kontinuerlige, og antallet øker fra $a$ til $b$, er

        $$\int_a^b K'(x)\,dx=K(b)-K(a)$$

        økningen i kostnad, og $\int_a^b\left(I'(x)-K'(x)\right)dx$ er endringen i overskudd. Faste kostnader er ikke med i noen av dem.`, navn: "Samlet kostnad som integral" },
      D`Regelen er fundamentalteoremet, og enhetene viser hvorfor det stemmer: Kroner *per eske* ganger *esker* er kroner. Egentlig er kostnaden en sum over hele esker, og integralet er tilnærmingen. Her er den til og med nøyaktig, for $K$ er definert også mellom de hele tallene, og $K(550)-K(500)$ bryr seg ikke om veien dit. Ylva takket nei. De femti ekstra ville kostet 9750 kroner og presset prisen ned for alle de andre.`,
      { f: areal({ x: [0, 840], y: [0, 640], steg: 200, stegY: 100, h: 270, b: 410, xnavn: "x", ynavn: "kr", f: [{ f: x => 590 - .8 * x, fra: 0, til: 720, farge: "gronn", navn: "I′", navnX: 120, ved: 1 }, { f: x => .2 * x + 90, fra: 0, til: 800, farge: "oransje", navn: "K′", navnX: 740, ved: 1 }], flate: [{ f: x => 590 - .8 * x, g: x => .2 * x + 90, a: 0, b: 500, farge: "bla", o: .25 }, { f: x => .2 * x + 90, g: x => 590 - .8 * x, a: 500, b: 700, farge: "rod", o: .3 }], punkt: [{ x: 500, y: 190, farge: "rod" }] }, M => tx(M.X(150), M.Y(290), "125 000", { s: 17, f: "bla" })), t: "Det blå arealet er alt de tjener på eskene før oppstarten er betalt. Lager de flere enn 500, spiser det røde arealet av det blå." },
      { eks: "Finn overskuddet for spillet ved hjelp av arealet i figuren.", navn: "Overskuddet som areal", los: [
        D`$\int_0^{500}\left(I'(x)-K'(x)\right)dx=\int_0^{500}(500-x)\,dx=\left[500x-\frac{x^2}{2}\right]_0^{500}=125\,000$`,
        D`Det er endringen i overskudd fra 0 til 500 esker. Ved 0 esker er overskuddet $O(0)=-64\,000$.`,
        D`$O(500)=-64\,000+125\,000=61\,000$ kroner, som i 4B. Figuren forklarer også *hvorfor* 500 er best: Går du forbi, legger du til negative striper.`] },
      D`### Det kundene slipper å betale
      Prisen er 390 kroner. Men etter prisfunksjonen ville den første kunden betalt 590, den hundrede 550, og bare den siste nøyaktig 390. Alle de andre får spillet billigere enn det er verdt for dem. Legger vi sammen alle disse differansene, får vi **konsumentoverskuddet**.`,
      { eks: "Finn konsumentoverskuddet når prisen på spillet er 390 kroner.", navn: "Konsumentoverskuddet", los: [
        D`Kunde nummer $x$ slipper unna med $p(x)-390=200-0,4x$ kroner.`,
        D`$\int_0^{500}(200-0,4x)\,dx=\left[200x-0,2x^2\right]_0^{500}=100\,000-50\,000=50\,000$ kr`,
        D`I snitt ville kundene altså vært villige til å betale 100 kroner mer. Selgere som gir ulik pris til ulike kunder, med studentrabatt, førstegangstilbud og priser som endrer seg fra dag til dag, prøver å få tak i en del av dette arealet.`] },
      { f: areal({ x: [0, 700], y: [0, 680], steg: 100, stegY: 100, h: 240, b: 400, xnavn: "x", ynavn: "kr", f: [{ f: p, fra: 0, til: 660, farge: "bla", navn: "p(x)", navnX: 610, ved: 1 }, { f: () => 390, fra: 0, til: 500, farge: "rod" }], flate: [{ f: p, g: () => 390, a: 0, b: 500, farge: "gronn", o: .4 }, { f: () => 390, a: 0, b: 500, farge: "graa", o: .15 }], punkt: [{ x: 500, y: 390, farge: "rod" }] }, M => tx(M.X(135), M.Y(432), "50 000", { s: 16, f: "gronn" }) + tx(M.X(250), M.Y(190), "inntekt 195 000", { s: 16, f: "ink" })), t: "Det grønne arealet er det kundene ville betalt mer enn de gjorde. Det grå rektangelet er det de faktisk betalte." },
      { eks: D`Å rense avløpsvann blir dyrere jo renere det skal bli. Å gå fra $x$ til $x+1$ prosent renset koster omtrent $R'(x)=\frac{2000}{100-x}$ tusen kroner per år. Hva koster det å gå fra 50 til 90 prosent, og fra 90 til 99?`, navn: "De siste prosentene", los: [
        D`$R(x)=-2000\ln(100-x)$ er en antiderivert. Kontroll med kjerneregelen: $-2000\cdot\frac{1}{100-x}\cdot(-1)=\frac{2000}{100-x}$.`,
        D`Fra 50 til 90: $-2000\ln 10+2000\ln 50=2000\ln 5\approx 3219$ tusen kroner per år.`,
        D`Fra 90 til 99: $-2000\ln 1+2000\ln 10=2000\ln 10\approx 4605$ tusen kroner per år.`,
        D`De siste ni prosentene koster mer enn de førti før. Slike kurver er grunnen til at diskusjoner om utslipp ofte handler om *hvor* det er billigst å kutte, og ikke bare om hvor mye. Tallene i eksemplet er oppdiktet, men formen er vanlig.`] },
      { feil: "«Integralet av grensekostnaden fra 0 til 500 er 70 000, så 500 esker koster 70 000 kroner.»", rett: "Det er bare det som kommer *i tillegg* til de faste kostnadene. 64 000 kroner mangler. Integralet gir alltid en endring, aldri selve nivået." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$K'(x)=4x+10$. Hvor mye øker kostnaden når produksjonen går fra 10 til 20 enheter?`, svar: D`$\left[2x^2+10x\right]_{10}^{20}=1000-300=700$ kr` },
      { grad: 2, sp: UTEN + D`$K'(x)=0,6x+15$ og de faste kostnadene er 2500 kroner. Finn $K(x)$ og $K(100)$.`, svar: D`$K(x)=0,3x^2+15x+2500$, og $K(100)=3000+1500+2500=7000$ kr.` },
      { grad: 3, sp: MED + D`Arbeiderne i en fabrikk blir raskere med øvelse. Enhet nummer $x$ koster omtrent $50+30e^{-0,02x}$ kroner. Hva koster de 100 første enhetene? Hva ville de kostet uten læring?`, svar: D`$\int_0^{100}(50+30e^{-0,02x})\,dx=5000+1500(1-e^{-2})\approx 6297$ kr. Uten læring: $100\cdot 80=8000$ kr.` },
      { grad: 4, sp: UTEN + D`I et marked er etterspørselen $p(x)=100-0,5x$, og prisen settes til 60 kroner. Finn antall solgte og konsumentoverskuddet. Hva skjer med konsumentoverskuddet hvis prisen halveres?`, svar: D`$x=80$, og $\int_0^{80}(40-0,5x)\,dx=1600$ kr. Med pris 30 selges det 140, og overskuddet blir $\frac{140\cdot 70}{2}=4900$ kr, omtrent tre ganger så mye.` },
      { grad: 5, sp: D`Vis at når $I'$ er avtakende og $K'$ er voksende, finnes det høyst én verdi der overskuddet er størst. Hvorfor kan det likevel være riktig å produsere null?`, svar: D`$O'=I'-K'$ er da avtakende og kan skifte fortegn høyst én gang, fra pluss til minus. Er de faste kostnadene større enn arealet mellom kurvene, er overskuddet negativt også i toppunktet. Kan de faste kostnadene unngås, er null best.` }
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Test deg selv", km: "KM3128 KM3129", inn: [
      D`Oppgaver om økonomi er sjelden vanskelige å regne. Det vanskelige er å oversette. Lag en liten ordliste for hånd før du begynner, og skriv ved siden av hvert tall i oppgaven om det er en *mengde* (kroner), en *endring* (kroner per enhet) eller et *snitt*.`,
      { tab: [["Oppgaven sier", "Du skriver"], ["hva koster én til", D`$K'(x)$`], ["hva koster hver i snitt", D`$\frac{K(x)}{x}$`], ["hva koster det å øke fra $a$ til $b$", D`$\int_a^b K'(x)\,dx$`], ["størst overskudd", D`$I'(x)=K'(x)$`], ["når går de i null", D`$I(x)=K(x)$`], ["lavest kostnad per enhet", D`$K'(x)=\frac{K(x)}{x}$`]], t: "Seks spørsmål som ligner på hverandre, og som har seks ulike svar." },
      { eks: "En keramiker lager $x$ kopper i måneden. Kostnaden er $K(x)=0,25x^2+40x+3600$ kroner, og hun kan selge $x$ kopper når prisen er $p(x)=250-0,5x$ kroner. Hun lager 100 i dag. Bør hun lage flere eller færre? Hva er det beste antallet?", navn: "Flere eller færre?", los: [
        D`$I(x)=250x-0,5x^2$, så $I'(100)=150$. $K'(x)=0,5x+40$, så $K'(100)=90$. Neste kopp gir 60 kroner mer enn den koster: Hun bør lage **flere**.`,
        D`$250-x=0,5x+40$ gir $x=140$.`,
        D`Prisen blir $p(140)=180$ kroner, og $O(140)=25\,200-14\,100=11\,100$ kroner. I dag har hun $O(100)=20\,000-10\,100=9900$.`,
        D`Enhetskostnaden er lavest ved $x=\sqrt{\frac{3600}{0,25}}=120$. Det beste antallet ligger altså *over* det billigste. For spillet i 4B var det omvendt. Det finnes ingen regel om hvilken av de to som kommer først.`] },
      { f: graf({ x: [0, 290], y: [-5, 34], steg: 50, stegY: 10, h: 230, b: 400, xnavn: "x", ynavn: "1000 kr", f: [{ f: x => (250 * x - .5 * x * x) / 1000, farge: "gronn", navn: "I", navnX: 215, ved: 1 }, { f: x => (.25 * x * x + 40 * x + 3600) / 1000, farge: "oransje", navn: "K", navnX: 262, ved: -1 }, { f: x => (-.75 * x * x + 210 * x - 3600) / 1000, farge: "bla", navn: "O", navnX: 60, ved: 1 }], punkt: [{ x: 140, y: 11.1, farge: "bla" }] }), t: "Inntekt, kostnad og overskudd for keramikeren." },
      D`### Å vurdere en modell
      Får du spørsmål om gyldighet, holder det ikke å skrive at «modellen er forenklet». Det er alle modeller. Pek på *ett* bestemt sted der den svikter, og si *hvilken vei* svaret da blir feil. For keramikeren kan du skrive: «Modellen antar at hun kan lage 140 kopper til samme type kostnad som 100. Må hun kjøpe en ny ovn, hopper kostnaden, og da kan 100 være best likevel.» Det er et svar som viser at du forstår både matematikken og kopper.

      Se også etter grensene for $x$. Prisfunksjonen $250-0,5x$ gir negative priser for $x>500$, og lenge før det er den neppe til å stole på. Tallene den bygger på, ligger sannsynligvis nær det hun selger i dag. Nær 100 er modellen god, ved 400 er den fantasi.

      ### Kontroll på et halvt minutt
      Sett inn et tall litt under og litt over svaret ditt i $O(x)$. Er begge lavere, har du et toppunkt. Sjekk så at prisen du får, er en pris noen kunne satt. Og se på enheten: $K'$ er kroner per enhet og $K$ er kroner, så de to kan aldri legges sammen.

      Er $x$ antall varer, må svaret til slutt være et helt tall. Gir utregningen 68,8 plakater, prøver du både 68 og 69 i $O(x)$ og velger det beste. Avrunding til nærmeste hele tall er vanligvis godt nok, men bare fordi et toppunkt er flatt. Vil du være sikker, tar det ikke lang tid å regne ut begge.

      Til slutt: Svar på spørsmålet. «$x=140$» er ikke en anbefaling. «Hun bør lage 140 kopper i måneden og ta 180 kroner for hver, og da tjener hun 1200 kroner mer enn i dag» er det.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$K(x)=x^2+30x+400$. Finn grensekostnaden og enhetskostnaden når $x=10$.`, svar: D`$K'(10)=50$ og $E(10)=\frac{100+300+400}{10}=80$` },
      { grad: 2, sp: UTEN + D`Finn det antallet som gir lavest enhetskostnad i oppgaven over.`, svar: D`$x+30+\frac{400}{x}$ har derivert $1-\frac{400}{x^2}=0$ for $x=20$. Enhetskostnaden er da 70.` },
      { grad: 2, sp: UTEN + D`$I'(x)=90-0,3x$ og $K'(x)=30+0,1x$. For hvilken $x$ er overskuddet størst, og hvor mye større er det der enn ved $x=0$?`, svar: D`$90-0,3x=30+0,1x$ gir $x=150$. $\int_0^{150}(60-0,4x)\,dx=9000-4500=4500$` },
      { grad: 3, sp: UTEN + D`Fortegnslinja viser $O'(x)$. Beskriv hva som skjer med overskuddet, og hva bedriften bør gjøre hvis den i dag produserer 90 enheter.`, f: fortegn([40, 120], [["O′(x)", [-1, 1, -1], ["0", "0"]]], { b: 360 }), svar: D`Overskuddet synker til $x=40$, stiger til $x=120$ og synker igjen. Ved 90 bør de øke mot 120. (Skal det være best av alt, må $O(120)$ også være større enn $O(0)$.)` },
      { grad: 3, sp: MED + D`Kostnaden ved å produsere $x$ tonn er $K(x)=5000+200x+0,002x^3$ kroner. Hvor mye koster tonn nummer 101 omtrent? Finn enhetskostnaden ved 100 tonn, og avgjør om den er på vei opp eller ned.`, svar: D`$K'(100)=200+0,006\cdot 10\,000=260$ kr. $E(100)=\frac{27\,000}{100}=270$ kr. Grensekostnaden er lavere enn snittet, så enhetskostnaden er på vei ned.` },
      { grad: 4, sp: UTEN + D`En teatergruppe selger 200 billetter når prisen er 150 kroner, og 20 færre for hver tier de setter opp prisen. Finn $p(x)$, og finn prisen som gir størst inntekt. Salen koster det samme uansett. Hvorfor trenger de ikke tenke på kostnaden?`, svar: D`$p(x)=150-0,5(x-200)=250-0,5x$. $I'(x)=250-x=0$ gir $x=250$ og $p=125$ kr. Når grensekostnaden er null, er størst inntekt og størst overskudd det samme.` },
      { grad: 4, sp: UTEN + D`En kostnadsfunksjon er $K(x)=ax^2+bx+900$. Enhetskostnaden er lavest for $x=30$, og er da 80 kroner. Finn $a$ og $b$.`, svar: D`$\sqrt{\frac{900}{a}}=30$ gir $a=1$. $E(30)=30+b+30=80$ gir $b=20$.` },
      { grad: 5, sp: D`En bedrift finner ut at overskuddet er størst når den produserer 400 enheter til 50 kroner. Staten gir så 6 kroner i støtte per enhet. Bedriften har $p(x)=70-0,05x$ og $K(x)=30x+c$. Vis at 400 stemmer uten støtte, finn det nye antallet og den nye prisen, og vurder hvem som får mest av støtten.`, svar: D`Uten støtte: $70-0,1x=30$ gir $x=400$ og $p=50$. Med støtte er grensekostnaden 24: $x=460$ og $p=47$. Kunden får 3 kroner lavere pris og bedriften 3 kroner mer per enhet. De deler likt, men bedriften selger i tillegg 60 flere.` }
    ] }
  ],
  sam: [
    D`**Grensekostnaden** $K'(x)$ er omtrent det én enhet til koster. **Enhetskostnaden** $\frac{K(x)}{x}$ er snittet, og er lavest der de to er like.`,
    D`Overskuddet $O(x)=I(x)-K(x)$ er størst der $I'(x)=K'(x)$ og $O'$ skifter fra pluss til minus.`,
    D`Billigst per enhet, størst inntekt og størst overskudd er tre ulike spørsmål.`,
    D`$\int_a^b K'(x)\,dx=K(b)-K(a)$ er *økningen* i kostnad. Faste kostnader må legges til.`,
    "Si hva modellen ikke tar med, og hvilken vei det trekker svaret."],
  samf: graf({ x: [0, 840], y: [0, 640], steg: 200, stegY: 100, h: 230, b: 410, xnavn: "x", ynavn: "kr", f: [{ f: x => 590 - .8 * x, fra: 0, til: 720, farge: "gronn", navn: "I′", navnX: 120, ved: 1 }, { f: x => .2 * x + 90, fra: 0, til: 800, farge: "oransje", navn: "K′", navnX: 740, ved: 1 }], punkt: [{ x: 500, y: 190, farge: "rod" }] }, M => `<path d="M${n1(M.X(500))} ${n1(M.Y(205))}V${n1(M.Y(420))}" fill="none" stroke="${FARGE.graa}" stroke-width="1.5" stroke-dasharray="4 4"/>` + tx(M.X(488), M.Y(370), "lag flere", { s: 15.5, a: "end" }) + tx(M.X(512), M.Y(370), "lag færre", { s: 15.5, a: "start" })) }
])];
}
