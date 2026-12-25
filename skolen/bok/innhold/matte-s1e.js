/* Lærebok: Matematikk S1, kapittel 5 Derivasjonsregler. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, graf, under, n1, tx, inni, kode, cas, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
// Prisen settes opp: rektangelet pris x antall får en stripe til og mister en
const prisrektangel = () => { const x = 56, y = 40, w = 230, h = 120, dw = 70, dh = 30; let s = "";
  s += `<rect x="${x}" y="${y + dh}" width="${w - dw}" height="${h}" fill="${FARGE.bla}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="2"/>` + `<rect x="${x}" y="${y}" width="${w - dw}" height="${dh}" fill="${FARGE.gronn}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="2"/>` + `<rect x="${x + w - dw}" y="${y + dh}" width="${dw}" height="${h}" fill="${FARGE.rod}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += F.tx(x + (w - dw) / 2, y + dh + h / 2 + 6, "inntekt før og etter", { s: 14.5 }) + F.tx(x + (w - dw) / 2, y + dh / 2 + 6, "vinner: E(p)", { s: 15 }) + F.tx(x + w - dw / 2, y + dh + h / 2 - 2, "taper:", { s: 13.5 }) + F.tx(x + w - dw / 2, y + dh + h / 2 + 15, "p·|E'(p)|", { s: 13.5 }) + F.tx(x + w / 2, y + dh + h + 24, "antall solgt, E(p)", { s: 15.5 }) + F.tx(x - 12, y + dh + h / 2 + 5, "p", { s: 18, a: "end" }) + F.tx(x - 10, y + dh / 2 + 5, "+1 kr", { s: 14, a: "end", f: "gronn" });
  return F.svg(300, 230, s, { alt: "Rektangel der bredden er antall solgt og høyden er prisen. En grønn stripe øverst er vunnet, en rød stripe til høyre er tapt.", maks: 400 }); };
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 5 */
{ navn: "Derivasjonsregler", laer: [
    "Derivere potenser, røtter, eksponentialfunksjoner og logaritmer uten å gå veien om definisjonen",
    "Bruke kjerneregelen, produktregelen og brøkregelen, alene og sammen",
    "Forklare hvor reglene kommer fra, og hva de betyr når det handler om pris, antall og prosent",
    "Velge riktig regel, og kontrollere svaret"],
  inn: [
    D`Kasim har funnet fram en ny serviett. På den står modellen for besøket, $N(t)=320-280\cdot 0,8^t$, og under har han skrevet: «Hvor fort vokser det nå?»

    «Bruk definisjonen», sier Ylva. Han prøver. Etter ti minutter har han $\frac{0,8^{t+h}-0,8^t}{h}$ og en kald kopp kaffe.

    Definisjonen virker alltid, men den er langsom. Derfor bruker vi den én siste gang på hver *type* funksjon, skriver ned hva som kom ut, og stoler på det siden. Sju regler dekker alt du møter i S1. Halvveis i kapitlet deriverer du servietten på én linje.`
  ],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Eksponenten ned foran", ferd: ["m12-potensregelen"], antall: [0, 1, 1, 1, 0], inn: [
      D`Du har allerede fire svar fra definisjonen. Sett dem under hverandre, og skriv funksjonene som potenser:`,
      { tab: [[D`$f(x)$`, "som potens", D`$f'(x)$ fra definisjonen`, "som potens"], [D`$x^2$`, D`$x^2$`, D`$2x$`, D`$2x^1$`], [D`$x^3$`, D`$x^3$`, D`$3x^2$`, D`$3x^2$`], [D`$\frac{1}{x}$`, D`$x^{-1}$`, D`$-\frac{1}{x^2}$`, D`$-1\cdot x^{-2}$`], [D`$\sqrt{x}$`, D`$x^{\frac{1}{2}}$`, D`$\frac{1}{2\sqrt{x}}$`, D`$\frac{1}{2}x^{-\frac{1}{2}}$`]], t: "Se på den siste spalten. Hva skjer med eksponenten?" },
      D`Mønsteret er det samme i alle fire: Eksponenten flyttes ned foran, og den nye eksponenten er én lavere. Fire eksempler er ikke noe bevis, men de er en god grunn til å lete etter et.`,
      { regel: D`$$(x^r)'=r\cdot x^{r-1}$$

        for alle reelle tall $r$. (Når $r$ ikke er et helt tall, må $x>0$. Når $r$ er negativ, må $x\neq 0$.)

        - En konstant faktor blir stående: $(k\cdot f(x))'=k\cdot f'(x)$
        - En sum deriveres ledd for ledd: $(f(x)+g(x))'=f'(x)+g'(x)$
        - Den deriverte av en konstant er 0.`, navn: "Potensregelen" },
      D`### Hvorfor blir det slik?
      Ta $x^5$ som eksempel. $(x+h)^5$ er fem like parenteser ganget sammen. Når du ganger ut, velger du én bokstav fra hver parentes. Velger du $x$ i alle fem, får du $x^5$. Velger du $h$ i nøyaktig *én* av dem, får du $x^4h$, og det kan gjøres på fem måter, for $h$-en kan komme fra hvilken som helst av de fem. Velger du $h$ i to eller flere, får leddet minst $h^2$. Altså er

      $$(x+h)^5=x^5+5x^4h+h^2\cdot(\ldots)$$

      Trekk fra $x^5$ og del på $h$. Da står det $5x^4+h\cdot(\ldots)$, og det går mot $5x^4$. Resonnementet er det samme for enhver positiv hel eksponent $n$, med $n$ parenteser i stedet for fem. Slik telling av valg kommer tilbake i kapittel 10. For andre eksponenter trenger vi regelen for $e^x$, og den kommer i 5C.`,
      { eks: D`Deriver $f(x)=4x^3-6x+7$ og $g(x)=6\sqrt{x}-\frac{8}{x^2}$.`, navn: "Rett fram, og med omskriving", los: [
        D`$f'(x)=4\cdot 3x^2-6=12x^2-6$. Tallet 7 forsvinner.`,
        D`$g$ må skrives om først: $g(x)=6x^{\frac{1}{2}}-8x^{-2}$`,
        D`$g'(x)=6\cdot\frac{1}{2}x^{-\frac{1}{2}}-8\cdot(-2)x^{-3}=\frac{3}{\sqrt{x}}+\frac{16}{x^3}$`] },
      { eks: D`På en festival er $B(t)=12t^2-t^3$ (i hundre personer) antallet på området $t$ timer etter åpning, for $0\leq t\leq 12$. Når øker antallet med 3 600 personer per time? Hvor mange er der da?`, navn: "Baklengs", los: [
        D`$B'(t)=24t-3t^2$. Vi vil ha $B'(t)=36$, for enheten er hundre personer.`,
        D`$24t-3t^2=36$ gir $t^2-8t+12=0$, altså $(t-2)(t-6)=0$. Etter 2 timer og etter 6 timer.`,
        D`$B(2)=48-8=40$ og $B(6)=432-216=216$. Det er 4 000 personer den første gangen og 21 600 den andre. Samme fart, men helt ulike situasjoner for den som selger pølser.`] },
      { feil: D`$\left(\frac{1}{x^2}\right)'=\frac{1}{2x}$`, rett: D`Skriv $\frac{1}{x^2}=x^{-2}$. Den deriverte er $-2x^{-3}=-\frac{2}{x^3}$. Eksponenten skal bli *lavere*, og $-2-1=-3$. Kontroll: Grafen synker for $x>0$, så svaret må være negativt der.` },
      D`Se alltid etter en enklere skrivemåte før du deriverer. $\frac{x^2+3}{2}$ er $\frac{1}{2}x^2+\frac{3}{2}$, og den deriverte er bare $x$. $x^2(x-5)$ er $x^3-5x^2$. Da slipper du reglene for produkt og brøk, som er tyngre. Omskrivingen er ofte halve jobben: Når alle leddene står som et tall ganger en potens av $x$, er resten ren rutine. Skriv gjerne om tilbake til røtter og brøker til slutt, for det er lettere å sette inn tall i $\frac{3}{\sqrt{x}}$ enn i $3x^{-\frac{1}{2}}$.

      ### Den deriverte av den deriverte
      $B'(t)$ er selv en funksjon og kan deriveres. Resultatet heter den **andrederiverte**: $B''(t)=24-6t$. Den sier hvor fort *farten* endrer seg. $B''(2)=12>0$: Etter to timer kommer folk stadig fortere. $B''(6)=-12<0$: Etter seks timer kommer det fortsatt flere, men strømmen er i ferd med å tørke ut. «Prisveksten avtar» betyr altså at $P'(t)>0$ og $P''(t)<0$.`,
      { tenk: D`Hva er den deriverte av $f(x)=\pi^2$?`, svar: D`0. $\pi^2$ er et tall, omtrent 9,87. Det står ingen variabel der, og en konstant endrer seg ikke.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Deriver.", D`$f(x)=5x^4-3x^2+x$`, D`$g(x)=8\sqrt{x}$`, D`$h(x)=\frac{3}{x}$`), svar: svar(D`$20x^3-6x+1$`, D`$\frac{4}{\sqrt{x}}$`, D`$-\frac{3}{x^2}$`) },
      { grad: 2, sp: UTEN + abc("Skriv om først, og deriver.", D`$f(x)=\frac{x^2+6x}{x}$`, D`$g(x)=x^2(x-5)$`, D`$h(x)=\frac{x^3+2}{x^2}$`), svar: svar(D`$x+6$ gir $1$.`, D`$x^3-5x^2$ gir $3x^2-10x$.`, D`$x+2x^{-2}$ gir $1-\frac{4}{x^3}$.`) },
      { grad: 3, sp: UTEN + D`Finn punktene på grafen til $f(x)=x^3-6x^2+9x$ der tangenten er vannrett.`, svar: D`$3x^2-12x+9=0$ gir $x=1$ og $x=3$. Punktene er $(1, 4)$ og $(3, 0)$.` },
      { grad: 3, sp: MED + D`Det koster $K(x)=0,01x^2+20x+3000$ kr å lage $x$ kopper. Finn $K'(100)$, og sammenlign med $K(101)-K(100)$.`, svar: D`$K'(x)=0,02x+20$, så $K'(100)=22$ kr. $K(101)-K(100)=22,01$ kr. Den deriverte er et svært godt anslag for hva kopp nummer 101 koster.` },
      { grad: 4, sp: UTEN + D`Bestem $a$ og $b$ slik at $f(x)=ax^3+bx$ har $f(1)=2$ og $f'(1)=8$.`, svar: D`$a+b=2$ og $3a+b=8$ gir $a=3$ og $b=-1$.` },
      { grad: 5, sp: UTEN + D`Bruk definisjonen til å vise potensregelen for $r=-2$.`, svar: D`$\frac{1}{(x+h)^2}-\frac{1}{x^2}=\frac{x^2-(x+h)^2}{x^2(x+h)^2}=\frac{-2xh-h^2}{x^2(x+h)^2}$. Delt på $h$: $\frac{-2x-h}{x^2(x+h)^2}\to\frac{-2x}{x^4}=-2x^{-3}$` }
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Endringer i kjede", ferd: ["m12-kjerneregelen"], antall: [0, 1, 1, 0, 0], inn: [
      D`Dieselprisen går opp med 1 krone. Da går fraktprisen for en kasse tomater opp med 30 øre. Og for hver krone frakten går opp, legger butikken på 20 øre per kurv. Hvor mye dyrere blir en kurv tomater når dieselen går opp 1 krone? $0,30\cdot 0,20=0,06$, altså 6 øre.

      Når en endring går gjennom flere ledd, *ganges* virkningene. Det er hele kjerneregelen. Resten er skrivemåte. Legg merke til at vi ikke trengte å vite hva tomatene koster, eller hva dieselen koster. Vi trengte bare å vite hvor mye hvert ledd *reagerer* på det forrige.

      Ta $f(x)=(3x+1)^4$. Skal du regne ut $f(2)$, gjør du det i to steg: Først $3\cdot 2+1=7$, så $7^4$. Det første steget kalles **kjernen**, og vi gir den navnet $u=3x+1$. Det andre er $f=u^4$. Øker $x$ med litt, øker $u$ med 3 ganger så mye. Og øker $u$ med litt, øker $u^4$ med $4u^3$ ganger så mye. Til sammen: $4u^3\cdot 3$.`,
      { f: (() => { const b = 470, boks = (x, w, t, u, f) => `<rect x="${x}" y="34" width="${w}" height="50" rx="4" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(x + w / 2, 57, t, { s: 17 }) + F.tx(x + w / 2, 76, u, { s: 13, v: 600 }); return F.svg(b, 112, boks(4, 112, "x", "øker med 1 del", "graa") + boks(200, 128, "u = 3x + 1", "øker med 3 deler", "oransje") + boks(418, 46, "u⁴", "", "bla").replace(/<text[^>]*><\/text>/, "") + F.linje(119, 59, 195, 59, { b: 2.4, pil: true }) + F.linje(331, 59, 413, 59, { b: 2.4, pil: true }) + F.tx(157, 49, "ganger 3", { s: 14.5, f: "oransje" }) + F.tx(372, 49, "ganger 4u³", { s: 14.5, f: "bla" }) + F.tx(b / 2, 105, "til sammen: ganger 4u³ · 3", { s: 16 }), { alt: "En endring i x ganges først med 3 og så med 4u i tredje", maks: 520 }); })(), t: "Endringen går gjennom kjernen og ut på den andre siden." },
      { regel: D`Er $f(x)=g(u)$ der $u$ er en funksjon av $x$, og begge er deriverbare, så er

        $$f'(x)=g'(u)\cdot u'$$

        Med Leibniz' skrivemåte: $\frac{df}{dx}=\frac{df}{du}\cdot\frac{du}{dx}$`, navn: "Kjerneregelen" },
      D`Begrunnelsen er kort. For små endringer er $\frac{\Delta f}{\Delta x}=\frac{\Delta f}{\Delta u}\cdot\frac{\Delta u}{\Delta x}$, for $\Delta u$ kan forkortes. Når $\Delta x\to 0$, går også $\Delta u\to 0$, siden $u$ er kontinuerlig, og de to brøkene går mot $g'(u)$ og $u'$. (Et fullstendig bevis må ta hånd om funksjoner der $\Delta u$ blir nøyaktig null underveis. Det går bra, men krever litt mer.)`,
      { eks: D`Deriver $f(x)=(x^2-5)^3$, $g(x)=\sqrt{4x+9}$ og $h(x)=\frac{12}{(2x+1)^2}$.`, navn: "Tre kjerner", los: [
        D`$u=x^2-5$, $u'=2x$. $f'(x)=3u^2\cdot 2x=6x(x^2-5)^2$`,
        D`$g=u^{\frac{1}{2}}$ med $u=4x+9$ og $u'=4$. $g'(x)=\frac{1}{2\sqrt{u}}\cdot 4=\frac{2}{\sqrt{4x+9}}$`,
        D`$h=12u^{-2}$ med $u=2x+1$ og $u'=2$. $h'(x)=12\cdot(-2)u^{-3}\cdot 2=-\frac{48}{(2x+1)^3}$`] },
      { feil: D`$\left((5x+2)^3\right)'=3(5x+2)^2$`, rett: D`Kjernen er glemt. Det mangler $u'=5$, og svaret er $15(5x+2)^2$. En rask kontroll av regelen: $(2x)^2=4x^2$ har den deriverte $8x$. Kjerneregelen gir $2\cdot 2x\cdot 2=8x$. Uten $u'$ ville det blitt $4x$.` },
      { eks: D`Du setter inn 10 000 kr og lar dem stå i ti år med $p$ prosent rente. Da får du $K(p)=10\,000\left(1+\frac{p}{100}\right)^{10}$. Finn $K'(4)$, og forklar hva tallet betyr.`, navn: "Hva er et prosentpoeng verdt?", los: [
        D`Her er *renta* variabelen. $u=1+\frac{p}{100}$, og $u'=\frac{1}{100}$.`,
        D`$K'(p)=10\,000\cdot 10\,u^9\cdot\frac{1}{100}$ $=1000\left(1+\frac{p}{100}\right)^9$`,
        D`$K'(4)=1000\cdot 1,04^9\approx 1\,423$ kr per prosentpoeng.`,
        D`Får du 4,1 prosent i stedet for 4, tjener du omtrent $0,1\cdot 1\,423\approx 142$ kr mer på de ti årene. Det er nyttig å vite før du bruker en hel ettermiddag på å bytte bank.`] },
      D`### Når skal du se etter en kjerne?
      Spør: Kunne jeg ha dekket til en bit av uttrykket med en finger, slik at resten ble en regel jeg kan fra før? I $\sqrt{4x+9}$ dekker du til $4x+9$ og ser $\sqrt{\cdot}$. Det du dekket til, er kjernen. Er det bare $x$ under fingeren, trenger du ikke regelen, for da er $u'=1$.

      Noen ganger er det kjerner inni kjerner. I $\sqrt{(2x+1)^3+5}$ er det tre lag: roten ytterst, så tredjepotensen og innerst $2x+1$. Da går du ett lag inn om gangen og ganger med den deriverte av hvert lag, som når du pakker ut en gave i en gave i en gave. Ingen lag kan hoppes over, for hvert av dem endrer farten.

      Med litt øving skriver du ikke $u$ i det hele tatt. Du sier for deg selv «derivert av det ytre, med det indre urørt, ganger derivert av det indre».`,
      { tenk: D`Hvorfor er den deriverte av $(1-x)^6$ negativ når $x$ er litt mindre enn 1, selv om $6(1-x)^5$ er positiv?`, svar: D`Kjernen $1-x$ har den deriverte $-1$. $f'(x)=-6(1-x)^5$. Når $x$ øker, blir kjernen mindre, og da blir potensen mindre.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Deriver.", D`$f(x)=(2x-5)^3$`, D`$g(x)=(x^2+1)^4$`, D`$h(x)=\sqrt{6x+1}$`), svar: svar(D`$6(2x-5)^2$`, D`$8x(x^2+1)^3$`, D`$\frac{3}{\sqrt{6x+1}}$`) },
      { grad: 2, sp: UTEN + D`Deriver $f(x)=\frac{1}{(3x-1)^2}$, og finn $f'(1)$.`, svar: D`$f'(x)=-\frac{6}{(3x-1)^3}$, $f'(1)=-\frac{6}{8}=-\frac{3}{4}$` },
      { grad: 3, sp: UTEN + D`For hvilke $x$ har $f(x)=(x^2-4x)^3$ vannrett tangent?`, svar: D`$f'(x)=3(x^2-4x)^2(2x-4)=0$ når $x=0$, $x=2$ eller $x=4$.` },
      { grad: 3, sp: MED + D`50 000 kr står i fem år med $p$ prosent rente. Finn et uttrykk for beløpet $K(p)$, og bruk $K'(3)$ til å anslå hvor mye mer du får med 3,2 prosent enn med 3 prosent.`, svar: D`$K(p)=50\,000\left(1+\frac{p}{100}\right)^5$. $K'(p)=2\,500\left(1+\frac{p}{100}\right)^4$, og $K'(3)\approx 2\,814$. Omtrent $0,2\cdot 2\,814\approx 563$ kr mer.` },
      { grad: 4, sp: UTEN + D`Deriver $f(x)=(\sqrt{x}+1)^4$, og finn $f'(1)$.`, svar: D`$f'(x)=4(\sqrt{x}+1)^3\cdot\frac{1}{2\sqrt{x}}=\frac{2(\sqrt{x}+1)^3}{\sqrt{x}}$. $f'(1)=16$` },
      { grad: 5, sp: UTEN + D`En funksjon er *jevn* når $f(-x)=f(x)$ for alle $x$, som $x^2$. Bruk kjerneregelen på begge sider til å vise at $f'(-x)=-f'(x)$. Forklar det med grafen.`, svar: D`Venstre side er $f(u)$ med $u=-x$, og den deriverte er $f'(-x)\cdot(-1)$. Høyre side gir $f'(x)$. Altså er $-f'(-x)=f'(x)$. Grafen er symmetrisk om $y$-aksen, så stigningen på den ene siden er motsatt av stigningen på den andre.` }
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Vekst som følger størrelsen", ferd: ["m12-derivere-e-ln"], antall: [0, 1, 1, 1, 0], inn: [
      D`Kapittel 2 begynte med et firma som vokser 50 prosent i året. Vi fant at $\frac{1,5^h-1}{h}$ går mot 0,4055 når $h\to 0$, og la merke til at $\ln(1,5)$ er det samme tallet. Nå finner vi ut hvorfor. Bruk definisjonen på $f(x)=a^x$:

      $$\frac{a^{x+h}-a^x}{h}=a^x\cdot\frac{a^h-1}{h}$$

      $x$ slapp ut av grenseverdien. Tilbake står en brøk som bare avhenger av grunntallet $a$. Kaller vi grenseverdien $k$ (at den finnes for alle $a>0$, tar vi for gitt), er altså $f'(x)=k\cdot a^x$: **En eksponentialfunksjon vokser med en fart som er proporsjonal med seg selv.** Dobbelt så stor, dobbelt så rask. Slik er det med renter, med et rykte i starten og med prisene i en økonomi der alle legger på en fast prosent: Det er det som finnes fra før, som lager det nye.`,
      { tab: [[D`Grunntall $a$`, D`$k$ (grensen til $\frac{a^h-1}{h}$)`], ["2", "0,6931"], ["2,5", "0,9163"], [D`$e\approx 2,7183$`, "1"], ["3", "1,0986"], ["10", "2,3026"]], t: "For ett bestemt grunntall er k nøyaktig 1." },
      D`Et sted mellom 2,5 og 3 er $k=1$. Tallet er $e$, det samme som dukket opp med rente hele tida i kapittel 1. Det er ikke rart: $k=1$ betyr nettopp «vokser med 100 prosent i året, regnet i hvert øyeblikk». Funksjonen $e^x$ er **sin egen deriverte**.`,
      { regel: D`- $(e^x)'=e^x$, og med kjerne: $(e^u)'=e^u\cdot u'$
        - $(a^x)'=a^x\cdot\ln(a)$, for $a>0$
        - $(\ln(x))'=\frac{1}{x}$, for $x>0$, og med kjerne: $(\ln(u))'=\frac{u'}{u}$`, navn: "Eksponentialfunksjoner og logaritmer" },
      D`De to siste følger av den første og kjerneregelen:

      - Siden $a=e^{\ln(a)}$, er $a^x=e^{x\cdot\ln(a)}$. Kjernen er $x\cdot\ln(a)$, og den har den deriverte $\ln(a)$.
      - $e^{\ln(x)}=x$. Deriver begge sider: $e^{\ln(x)}\cdot(\ln(x))'=1$. Den første faktoren er $x$, så $(\ln(x))'=\frac{1}{x}$. (Her tar vi for gitt at $\ln(x)$ er deriverbar. Grafen er speilbildet av grafen til $e^x$, som ikke har noen knekk og aldri er vannrett.)

      Nå er også potensregelen bevist for alle eksponenter når $x>0$: $x^r=e^{r\ln(x)}$ har den deriverte $x^r\cdot\frac{r}{x}=r\cdot x^{r-1}$.`,
      { eks: D`Finn $N'(t)$ når $N(t)=320-280\cdot 0,8^t$. Hvor fort vokste besøket etter 1 uke og etter 10 uker?`, navn: "Servietten", los: [
        D`$N'(t)=-280\cdot\ln(0,8)\cdot 0,8^t\approx 62,5\cdot 0,8^t$. (Tallet $\ln(0,8)\approx -0,2231$ er negativt, så minus ganger minus blir pluss.)`,
        D`$N'(1)\approx 50,0$ og $N'(10)\approx 6,7$ spilletimer per uke, for hver uke som går.`,
        D`Etter ti uker vokser besøket altså fortsatt, men mer enn sju ganger så sakte. Den deriverte er selv en eksponentialfunksjon og går mot 0. Det passer med at $N$ har en horisontal asymptote.`] },
      { eks: D`Deriver $f(x)=5e^{-0,2x}$ og $g(x)=\ln(x^2+5)$.`, navn: "Med kjerne", los: [
        D`$u=-0,2x$ gir $f'(x)=5e^{-0,2x}\cdot(-0,2)=-e^{-0,2x}$.`,
        D`$u=x^2+5$ gir $g'(x)=\frac{2x}{x^2+5}$. Nevneren er det som sto i logaritmen, telleren er den deriverte av det.`] },
      { feil: D`$(e^x)'=x\cdot e^{x-1}$`, rett: D`Potensregelen gjelder når *grunntallet* er variabelen og eksponenten er fast, som i $x^5$. I $e^x$ er det omvendt. Se hvor $x$ står før du velger regel.` },
      D`### Prosentvis vekst akkurat nå
      Sett $f(t)$ for $u$ i regelen for logaritmen: $(\ln(f(t)))'=\frac{f'(t)}{f(t)}$. Høyre side er *farten delt på størrelsen*, altså hvor mange prosent $f$ vokser med per tidsenhet i øyeblikket. Det kalles den **relative vekstfarten**. En by med 200 000 innbyggere som vokser med 3 000 i året, har relativ vekstfart $\frac{3000}{200\,000}=1,5$ prosent. Økonomer oppgir nesten alltid vekst slik, for da kan små og store land sammenlignes.

      For $f(t)=C\cdot a^t$ er $\ln(f(t))=\ln(C)+t\ln(a)$, og den relative vekstfarten er $\ln(a)$, hele tida. Det er derfor eksponentiell vekst blir en rett linje når andreaksen er logaritmisk, slik du så i kapittel 1: Linja har stigningstallet $\ln(a)$ når vi bruker $\ln$.`,
      { tenk: D`En verdi synker med 15 prosent i året. Hvorfor er den relative vekstfarten $\ln(0,85)\approx -16,3$ prosent, og ikke $-15$?`, svar: D`I øyeblikket faller den med 16,3 prosent per år. Men etter hvert er det mindre igjen å ta prosenter av, så det samlede fallet over et helt år blir bare 15 prosent.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Deriver.", D`$f(x)=4e^x+x$`, D`$g(x)=e^{-2x}$`, D`$h(x)=3\ln(x)$`), svar: svar(D`$4e^x+1$`, D`$-2e^{-2x}$`, D`$\frac{3}{x}$`) },
      { grad: 2, sp: UTEN + abc("Deriver.", D`$f(x)=5\cdot 1,2^x$`, D`$g(x)=\ln(3x+1)$`, D`$h(x)=e^{x^2}$`), svar: svar(D`$5\ln(1,2)\cdot 1,2^x$`, D`$\frac{3}{3x+1}$`, D`$2x\cdot e^{x^2}$`) },
      { grad: 3, sp: UTEN + D`Finn punktet på grafen til $f(x)=e^x-2x$ der tangenten er vannrett.`, svar: D`$e^x-2=0$ gir $x=\ln(2)$. $f(\ln(2))=2-2\ln(2)$. Punktet er $(\ln(2),\; 2-2\ln(2))$, omtrent $(0,69,\; 0,61)$.` },
      { grad: 3, sp: MED + D`En kommune har $I(t)=24\,000\cdot 1,018^t$ innbyggere $t$ år fra nå. Hvor fort vokser folketallet nå, og hvor fort om ti år?`, svar: D`$I'(t)=24\,000\ln(1,018)\cdot 1,018^t$. $I'(0)\approx 428$ og $I'(10)\approx 512$ personer per år.` },
      { grad: 4, sp: UTEN + D`Vis at $f(x)=\ln(x)$ og $g(x)=\ln(7x)$ har samme deriverte. Forklar det både med en logaritmeregel og med grafene.`, svar: D`$g'(x)=\frac{7}{7x}=\frac{1}{x}$. $\ln(7x)=\ln(7)+\ln(x)$, og $\ln(7)$ er en konstant. Grafen til $g$ er grafen til $f$ flyttet rett opp, så stigningen er den samme for hver $x$.` },
      { grad: 5, sp: D`La $k(a)$ være grenseverdien til $\frac{a^h-1}{h}$ når $h\to 0$. Vis at $k(ab)=k(a)+k(b)$ uten å bruke at $k(a)=\ln(a)$. Hva ligner regelen på? Tips: $(ab)^h-1=a^h(b^h-1)+(a^h-1)$.`, svar: D`Del tipset på $h$: $a^h\cdot\frac{b^h-1}{h}+\frac{a^h-1}{h}$. Når $h\to 0$, går $a^h\to 1$, og uttrykket går mot $k(b)+k(a)$. Det er logaritmeregelen for produkt. $k$ oppfører seg som en logaritme fordi den *er* en.` }
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Når to ting endrer seg samtidig", ferd: ["m12-produktregelen"], antall: [0, 1, 0, 1, 0], inn: [
      D`Et teater selger $E(p)=900-3p$ billetter når prisen er $p$ kr. Nå koster billetten 100 kr, og 600 kommer. Bør prisen opp?

      Inntekten er pris ganger antall. Setter teateret prisen opp 1 krone, skjer to ting på én gang. De rundt 600 som fortsatt kommer, betaler 1 krone mer: *pluss 600 kr*. Men tre personer blir borte, og de ville betalt 100 kr hver: *minus 300 kr*. Til sammen omtrent 300 kr mer. Ja, prisen bør opp.`,
      { f: prisrektangel(), t: "Inntekten er arealet. En høyere pris gir en ny stripe på toppen og tar bort en stripe på siden." },
      D`Den blå delen er inntekten som er den samme før og etter. Hjørnet der stripene møtes, altså den ekstra krona fra dem som *ikke* kom, finnes ikke. Med en liten prisendring er det hjørnet så lite at vi trygt kan se bort fra det. Regnestykket vi nettopp gjorde, er *produktregelen*. Inntekten er $I(p)=p\cdot E(p)$, og endringen har ett ledd for hver faktor:`,
      { regel: D`Er $u$ og $v$ deriverbare funksjoner av $x$, er

        $$(u\cdot v)'=u'\cdot v+u\cdot v'$$

        Deriver én faktor om gangen, og la den andre stå. Legg sammen.`, navn: "Produktregelen" },
      { eks: D`Bruk produktregelen på $I(p)=p(900-3p)$. Finn $I'(100)$ og $I'(200)$.`, navn: "Teateret", los: [
        D`$u=p$ og $v=900-3p$. $u'=1$ og $v'=-3$.`,
        D`$I'(p)=1\cdot(900-3p)+p\cdot(-3)=900-6p$`,
        D`$I'(100)=300$: Litt høyere pris gir mer inntekt. $I'(200)=-300$: Ved 200 kr er det omvendt. Da taper teateret mer på dem som blir borte enn det vinner på dem som kommer.`] },
      D`### Beviset
      Vi trenger et lite triks: legge til og trekke fra det samme, $u(x)\cdot v(x+h)$. Da blir telleren i definisjonen

      $$u(x+h)v(x+h)-u(x)v(x+h)+u(x)v(x+h)-u(x)v(x)$$

      Sett $v(x+h)$ utenfor i de to første leddene og $u(x)$ i de to siste, og del på $h$:

      $$\frac{u(x+h)-u(x)}{h}\cdot v(x+h)+u(x)\cdot\frac{v(x+h)-v(x)}{h}$$

      Når $h\to 0$, går den første brøken mot $u'(x)$ og den andre mot $v'(x)$. Og $v(x+h)\to v(x)$, fordi en deriverbar funksjon er kontinuerlig. Der brukte vi resultatet fra 4C.`,
      { eks: D`Deriver $f(x)=x^3\cdot e^x$ og $g(x)=x\cdot\ln(x)$.`, navn: "To vanlige produkter", los: [
        D`$f'(x)=3x^2\cdot e^x+x^3\cdot e^x=x^2(x+3)e^x$. Faktoriser alltid når $e^x$ står i begge ledd. Da ser du nullpunktene med en gang: $x=0$ og $x=-3$, for $e^x$ er aldri 0.`,
        D`$g'(x)=1\cdot\ln(x)+x\cdot\frac{1}{x}=\ln(x)+1$`] },
      { eks: D`En strømmetjeneste har $A(t)=(t+2)e^{-t}$ nye brukere (i tusen) per dag, $t$ dager etter lanseringen. Finn $A'(t)$, og forklar hva fortegnet sier.`, navn: "Med kjerne i den ene faktoren", los: [
        D`$u=t+2$, $u'=1$. $v=e^{-t}$, og kjerneregelen gir $v'=-e^{-t}$.`,
        D`$A'(t)=e^{-t}-(t+2)e^{-t}=-(t+1)e^{-t}$`,
        D`For $t\geq 0$ er $t+1>0$ og $e^{-t}>0$, så $A'(t)<0$. Antallet nye synker fra første dag, selv om faktoren $t+2$ vokser. $e^{-t}$ synker fortere.`] },
      { feil: D`$(u\cdot v)'=u'\cdot v'$`, rett: D`Prøv med $x\cdot x=x^2$. Den gale regelen gir $1\cdot 1=1$, men svaret er $2x$. Ett moteksempel er nok til å avlive en regel, uansett hvor pen den ser ut.` },
      D`Er den ene faktoren bare et tall, trenger du ikke produktregelen. $5e^x$ har den deriverte $5e^x$. Du *kan* bruke regelen ($0\cdot e^x+5\cdot e^x$), men det er å ta omveien rundt kvartalet.

      Regelen er nyttig langt utenfor teateret. Hver gang noe er *antall ganger størrelse*, har endringen to årsaker: En stat får mer skatt både fordi flere er i jobb, og fordi lønningene stiger. En by bruker mer vann både fordi det bor flere der, og fordi hver bruker mer. Når noen sier at «økningen skyldes» det ene, kan du bruke produktregelen til å skille de to leddene og se hvor mye hvert av dem bidrar med.`,
      { tenk: D`Teateret har $E(p)=900-3p$. Ved hvilken pris er de to stripene like store, og hva betyr det for inntekten?`, svar: D`$900-3p=3p$ gir $p=150$. Da er $I'(p)=0$. En liten prisendring gir verken mer eller mindre, og inntekten er på toppen: $150\cdot 450=67\,500$ kr.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Deriver.", D`$f(x)=x\cdot e^x$`, D`$g(x)=x^2\cdot\ln(x)$`), svar: svar(D`$(x+1)e^x$`, D`$2x\ln(x)+x=x(2\ln(x)+1)$`) },
      { grad: 2, sp: UTEN + D`Deriver $f(x)=(2x-1)(x^2+3)$ på to måter: med produktregelen, og ved å gange ut først.`, svar: D`$2(x^2+3)+(2x-1)\cdot 2x=6x^2-2x+6$. Ganget ut: $2x^3-x^2+6x-3$ gir det samme.` },
      { grad: 2, sp: UTEN + D`Deriver $f(x)=(2x+1)e^{-x}$. Hvor er $f'(x)=0$?`, svar: D`$2e^{-x}-(2x+1)e^{-x}=(1-2x)e^{-x}$, som er 0 når $x=\frac{1}{2}$.` },
      { grad: 3, sp: MED + D`Et svømmeanlegg har $E(p)=1200-4p$ besøkende om dagen når prisen er $p$ kr. Finn $I'(p)$, $I'(100)$ og $I'(200)$, og gi et råd til ledelsen i hvert tilfelle.`, svar: D`$I'(p)=1200-8p$. $I'(100)=400$: Sett opp prisen. $I'(200)=-400$: Sett den ned. (Inntekten er størst når prisen er 150 kr. Et råd bør også ta med hva anlegget er til for.)` },
      { grad: 4, sp: UTEN + D`Finn en regel for den deriverte av et produkt med tre faktorer, $u\cdot v\cdot w$. Bruk den på $f(x)=x\cdot e^x\cdot\ln(x)$.`, svar: D`$(uv)w$ gir $(uv)'w+uvw'=u'vw+uv'w+uvw'$. $f'(x)=e^x\ln(x)+xe^x\ln(x)+e^x=e^x(\ln(x)+x\ln(x)+1)$` },
      { grad: 5, sp: D`Anta at $f'(x)=f(x)$ for alle $x$. Deriver $g(x)=f(x)\cdot e^{-x}$. Hva kan du si om $f$?`, svar: D`$g'(x)=f'(x)e^{-x}-f(x)e^{-x}=0$. En funksjon som har den deriverte 0 overalt, er konstant, så $f(x)e^{-x}=C$ og $f(x)=C\cdot e^x$. Altså er $C\cdot e^x$ de *eneste* funksjonene som er sin egen deriverte.` }
    ] },
/* ---------------------------------------------------------------- 5E */
  { navn: "Per person", ferd: ["m12-brokregelen"], antall: [0, 1, 1, 0, 0], inn: [
      D`Et land lager varer og tjenester for 4 000 milliarder kroner i året, og verdien vokser med 120 milliarder i året. Det bor 5 millioner der, og det blir 100 000 flere hvert år. Blir folk rikere?

      Tallet økonomer ser på, er *per innbygger*: $\frac{4000}{5}=800$ tusen kroner. Både teller og nevner vokser. Telleren trekker brøken opp, nevneren trekker den ned, og vi trenger en regel som veier dem mot hverandre. Den kan vi lage selv av regler vi har. Skriv $\frac{u}{v}=u\cdot v^{-1}$, og bruk produktregelen og kjerneregelen, der $v$ er kjernen i $v^{-1}$:

      $$u'\cdot v^{-1}+u\cdot(-v^{-2}\cdot v')=\frac{u'}{v}-\frac{u\cdot v'}{v^2}$$

      Samle på felles nevner $v^2$, så står regelen der. Merk minuset: En større teller gjør brøken større, men en større nevner gjør den mindre.`,
      { regel: D`$$\left(\frac{u}{v}\right)'=\frac{u'\cdot v-u\cdot v'}{v^2}\qquad(v\neq 0)$$

        Telleren deriveres først. Minustegnet gjør at rekkefølgen betyr noe.`, navn: "Brøkregelen" },
      { eks: D`Hvor fort vokser verdiskapingen per innbygger i landet over?`, navn: "Blir folk rikere?", los: [
        D`$u=4000$ og $u'=120$ (milliarder). $v=5$ og $v'=0,1$ (millioner). Milliarder delt på millioner er tusen kroner.`,
        D`$\frac{120\cdot 5-4000\cdot 0,1}{5^2}=\frac{600-400}{25}=8$`,
        D`Den vokser med 8 000 kr per innbygger per år, altså 1 prosent av 800 000.`,
        D`Se på prosentene: Telleren vokser med $\frac{120}{4000}=3$ prosent og nevneren med $\frac{0,1}{5}=2$ prosent. Brøken vokser med *forskjellen*. Vokser folketallet fortest i prosent, blir folk fattigere i snitt, selv om landet blir rikere.`] },
      { eks: D`Deriver $f(x)=\frac{3x-1}{x+2}$.`, navn: "Steg for steg", los: [
        D`$u=3x-1$, $u'=3$, $v=x+2$, $v'=1$. Skriv opp de fire bitene hver gang.`,
        D`$f'(x)=\frac{3(x+2)-(3x-1)\cdot 1}{(x+2)^2}$. Parentesen rundt $3x-1$ er helt nødvendig.`,
        D`$f'(x)=\frac{3x+6-3x+1}{(x+2)^2}=\frac{7}{(x+2)^2}$. La nevneren stå. Den er alltid positiv, så $f$ vokser på begge sider av asymptoten $x=-2$.`] },
      { f: graf({ x: [-9, 7], y: [-6, 12], steg: 1, stegY: 2, h: 280, f: [{ f: x => (3 * x - 1) / (x + 2), fra: -9, til: -2.02, farge: "bla" }, { f: x => (3 * x - 1) / (x + 2), fra: -1.98, til: 7, farge: "bla", navn: "f", navnX: 5, ved: -1 }], asymptote: [{ x: -2, farge: "rod" }, { y: 3, farge: "gronn" }] }), t: D`$f(x)=\frac{3x-1}{x+2}$. Grafen stiger overalt der den er definert, akkurat som $f'(x)=\frac{7}{(x+2)^2}$ sier.` },
      { feil: D`$\left(\frac{x}{x+1}\right)'=\frac{1}{1}=1$. Teller og nevner deriveres hver for seg.`, rett: D`$\frac{1\cdot(x+1)-x\cdot 1}{(x+1)^2}=\frac{1}{(x+1)^2}$. Kontroll: Brøken er alltid mindre enn 1 for $x>0$ og kan umulig vokse med 1 hele tida.` },
      D`### Ikke bruk den når du kan slippe
      Brøkregelen er den regelen det er lettest å gjøre feil med. Spør først om den trengs:`,
      { tab: [["Uttrykk", "Skriv heller", "Derivert"], [D`$\frac{x^2+6}{2}$`, D`$\frac{1}{2}x^2+3$`, D`$x$`], [D`$\frac{5}{x^2}$`, D`$5x^{-2}$`, D`$-\frac{10}{x^3}$`], [D`$\frac{400\,000+10x}{x}$`, D`$400\,000x^{-1}+10$`, D`$-\frac{400\,000}{x^2}$`], [D`$\frac{\ln(x)}{x}$`, "(brøkregelen trengs)", D`$\frac{1-\ln(x)}{x^2}$`]], t: "Står x bare i telleren, eller bare som én faktor i nevneren, holder potensregelen." },
      D`Den tredje raden er kostnaden per spilletime fra kapittel 2. $E'(10\,000)=-0,004$: Etter 10 000 spilletimer synker snittet med bare 0,4 øre for hver nye. Den gode nyheten kom tidlig.

      Tall «per person», «per time» og «per kilo» er brøker, og de er overalt i nyhetene, fordi de gjør det mulig å sammenligne. Men en brøk kan endre seg av to grunner, og den som leser, får sjelden vite hvilken. Når «utgiftene per elev» øker på en skole, kan det være fordi skolen har fått mer penger, eller fordi det er blitt færre elever. Brøkregelen er en god sjekkliste: Hva skjer med $u$, hva skjer med $v$, og hvem av dem vinner? Spør også om begge tallene gjelder samme år og samme gruppe. Ellers er brøken en sammenligning av epler og bananer.`,
      { tenk: D`Når er $\left(\frac{u}{v}\right)'=0$? Må du regne ut nevneren for å finne det?`, svar: D`Nei. En brøk er null når telleren er null og nevneren ikke er det. Du løser $u'v-uv'=0$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Deriver.", D`$f(x)=\frac{x}{x+3}$`, D`$g(x)=\frac{2x+1}{x-1}$`), svar: svar(D`$\frac{3}{(x+3)^2}$`, D`$\frac{2(x-1)-(2x+1)}{(x-1)^2}=-\frac{3}{(x-1)^2}$`) },
      { grad: 2, sp: UTEN + D`Deriver $f(x)=\frac{x^2}{x+4}$. For hvilke $x$ er $f'(x)=0$?`, svar: D`$\frac{2x(x+4)-x^2}{(x+4)^2}=\frac{x^2+8x}{(x+4)^2}$. $x=0$ og $x=-8$.` },
      { grad: 2, sp: UTEN + abc("Deriver uten å bruke brøkregelen.", D`$f(x)=\frac{x^3-4x}{x}$`, D`$g(x)=\frac{7}{x^3}$`, D`$h(x)=\frac{e^x+x}{5}$`), svar: svar(D`$x^2-4$ gir $2x$.`, D`$7x^{-3}$ gir $-\frac{21}{x^4}$.`, D`$\frac{1}{5}(e^x+1)$`) },
      { grad: 3, sp: MED + D`Et rykte sprer seg i en by. Etter $t$ timer har $P(t)=\frac{90t}{t+6}$ prosent hørt det. Finn $P'(t)$, $P'(0)$ og $P'(12)$. Hvor mange prosent får aldri høre det?`, svar: D`$P'(t)=\frac{90(t+6)-90t}{(t+6)^2}=\frac{540}{(t+6)^2}$. $P'(0)=15$ og $P'(12)\approx 1,7$ prosentpoeng per time. $P(t)\to 90$, så 10 prosent får aldri høre det.` },
      { grad: 4, sp: MED + D`Et land har en verdiskaping på 600 milliarder kr som øker med 24 milliarder i året, og 2 millioner innbyggere som blir 100 000 flere i året. Finn verdiskapingen per innbygger og vekstfarten. Forklar svaret med prosenter.`, svar: D`300 000 kr per innbygger. $\frac{24\cdot 2-600\cdot 0,1}{4}=-3$: Den synker med 3 000 kr i året. Verdien vokser 4 %, men folketallet vokser 5 %, så snittet synker med 1 %.` },
      { grad: 5, sp: D`La $K(x)$ være kostnaden for $x$ enheter, og $G(x)=\frac{K(x)}{x}$ snittkostnaden. Vis at $G'(x)=0$ akkurat når $K'(x)=G(x)$. Forklar med ord hvorfor det er rimelig. (Tenk på karaktersnittet ditt når du får én karakter til.)`, svar: D`$G'(x)=\frac{K'(x)\cdot x-K(x)}{x^2}=0$ gir $K'(x)=\frac{K(x)}{x}$. Koster den neste mindre enn snittet, trekker den snittet ned. Koster den mer, trekker den det opp. Snittet står stille når den neste koster like mye som snittet.` }
    ] },
/* ---------------------------------------------------------------- 5F */
  { navn: "Test deg selv", ferd: ["m12-velg-regel"], antall: [0, 1, 1, 1, 0], inn: [
      D`Reglene er greie hver for seg. Det vanskelige er å se *hvilken* du trenger, og i hvilken rekkefølge. Det finnes et spørsmål som alltid svarer riktig: **Hvis jeg satte inn et tall for $x$ og regnet ut, hva ville være det aller siste jeg gjorde?**`,
      { tab: [["Det siste du gjør", "Regel", "Eksempel"], ["Legger sammen eller trekker fra", "Ledd for ledd", D`$x^2+e^{3x}$`], ["Ganger to uttrykk med x i", "Produktregelen", D`$x^2\cdot e^{3x}$`], ["Deler på et uttrykk med x i", "Brøkregelen", D`$\frac{e^{3x}}{x^2+1}$`], ["Opphøyer, tar rot, tar ln eller e opphøyd i", "Kjerneregelen", D`$(x^2+1)^5$, $\ln(x^2+1)$`]], t: "Spør om det siste. Det bestemmer den ytterste regelen." },
      D`Så arbeider du deg innover. Den ytterste regelen ber deg derivere mindre biter, og for hver av dem stiller du spørsmålet på nytt. Skriv gjerne regelen i margen før du begynner. Det tar tre sekunder og gjør at du ikke mister tråden når uttrykket blir langt.`,
      { eks: D`Deriver $f(x)=(x^2+1)\cdot e^{2x}$.`, navn: "To regler", los: [
        D`Setter jeg inn et tall, ganger jeg til slutt. Altså produktregelen, med $u=x^2+1$ og $v=e^{2x}$.`,
        D`$u'=2x$. For $v$ er det siste å opphøye $e$ i noe, altså kjerneregelen: $v'=2e^{2x}$.`,
        D`$f'(x)=2x\cdot e^{2x}+(x^2+1)\cdot 2e^{2x}=2(x^2+x+1)e^{2x}$`] },
      { eks: D`Deriver $f(x)=\ln\left(\frac{x^2}{x+1}\right)$ for $x>0$.`, navn: "Forenkle først", los: [
        D`Rett på sak: kjerneregelen utenpå og brøkregelen inni. Det går, men det er to steder å gjøre feil.`,
        D`Med logaritmereglene: $f(x)=2\ln(x)-\ln(x+1)$.`,
        D`$f'(x)=\frac{2}{x}-\frac{1}{x+1}=\frac{2(x+1)-x}{x(x+1)}=\frac{x+2}{x(x+1)}$`] },
      { eks: D`$f(x)=x(12-x)^2$. Finn $f'(x)$ ferdig faktorisert, og løs $f'(x)=0$.`, navn: "Faktoriser, ikke gang ut", los: [
        D`Produktregelen med $u=x$ og $v=(12-x)^2$. Kjerneregelen gir $v'=2(12-x)\cdot(-1)$.`,
        D`$f'(x)=(12-x)^2-2x(12-x)$`,
        D`Sett $(12-x)$ utenfor: $(12-x)(12-x-2x)=(12-x)(12-3x)$`,
        D`$f'(x)=0$ når $x=12$ eller $x=4$. Ganger du ut først, må du løse en andregradslikning for å komme til det samme.`] },
      D`### Kontroller svaret
      Alle gjør feil med fortegn og kjerner. De som er gode, *oppdager* dem. Fire raske kontroller:

      - **Fortegn.** Vet du om funksjonen vokser et sted, vet du hvilket fortegn den deriverte skal ha der.
      - **Et tall.** Velg $x=1$ og $h=0,001$, og regn ut $\frac{f(1,001)-f(1)}{0,001}$ på kalkulatoren. Sammenlign med $f'(1)$.
      - **To veier.** Kan uttrykket ganges ut eller forkortes, gjør det, og se om du får det samme.
      - **Med CAS.** Skriv funksjonen, og be om den deriverte. Ser svaret annerledes ut enn ditt, kan de likevel være like. Trekk dem fra hverandre, og se om det blir 0.`,
      { f: cas([["f(x) := x (12 - x)^2", D`$f(x):=x^3-24x^2+144x$`], ["f'(x) - (12 - x)(12 - 3x)", D`$0$`], ["Løs(f'(x) = 0)", D`$\{x=4,\; x=12\}$`]]), t: "CAS i GeoGebra. Når forskjellen er 0, er de to skrivemåtene samme funksjon." },
      D`På eksamen i S1 deriverer du for hånd. Da er det farten og sikkerheten som teller, og begge deler kommer av øving. Ti små oppgaver om dagen i en uke er bedre enn sytti på én kveld, for hjernen fester det som må hentes fram igjen etter en pause.

      ### Det du bør kunne utenat
      De deriverte av $x^r$, $e^x$, $a^x$ og $\ln(x)$, og de tre reglene for kjerne, produkt og brøk. Det er sju linjer. Resten kan du lage selv. Glemmer du brøkregelen, skriver du $\frac{u}{v}$ som $u\cdot v^{-1}$. Glemmer du $a^x$, skriver du den som $e^{x\ln(a)}$. Å vite hvordan man finner tilbake til en regel, er en bedre forsikring enn å håpe at man husker den når det gjelder. Og en regel du har sett beviset for, sitter bedre enn en du bare har pugget.`
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Deriver.", D`$x^5-3x^2$`, D`$e^{4x}$`, D`$\ln(x)+7$`), svar: svar(D`$5x^4-6x$`, D`$4e^{4x}$`, D`$\frac{1}{x}$`) },
      { grad: 2, sp: UTEN + abc("Si hvilken regel som er ytterst, og deriver.", D`$(x^2+3)^5$`, D`$x^2e^{-x}$`, D`$\frac{x}{x^2+1}$`), svar: svar(D`Kjerneregelen: $10x(x^2+3)^4$`, D`Produktregelen: $x(2-x)e^{-x}$`, D`Brøkregelen: $\frac{1-x^2}{(x^2+1)^2}$`) },
      { grad: 3, sp: UTEN + D`Deriver $f(x)=x\cdot\sqrt{x+1}$, og skriv svaret som én brøk.`, svar: D`$\sqrt{x+1}+\frac{x}{2\sqrt{x+1}}=\frac{2(x+1)+x}{2\sqrt{x+1}}=\frac{3x+2}{2\sqrt{x+1}}$` },
      { grad: 3, sp: UTEN + D`Finn feilen, og rett den: «$f(x)=x\cdot e^{-x}$. $f'(x)=1\cdot e^{-x}+x\cdot e^{-x}=(1+x)e^{-x}$.»`, svar: D`Kjernen i $e^{-x}$ er $-x$ med den deriverte $-1$. Riktig: $e^{-x}-xe^{-x}=(1-x)e^{-x}$.` },
      { grad: 4, sp: UTEN + D`Deriver $f(x)=\ln\left(\frac{(x+1)^2}{x}\right)$ for $x>0$. Hvor er tangenten vannrett?`, svar: D`$2\ln(x+1)-\ln(x)$ gir $\frac{2}{x+1}-\frac{1}{x}=\frac{x-1}{x(x+1)}$. Vannrett når $x=1$.` },
      { grad: 4, sp: UTEN + abc(D`Du vet at $f(2)=3$, $f'(2)=-1$, $g(2)=4$, $g'(2)=5$ og $f'(4)=7$. Finn den deriverte i $x=2$ av`, D`$f(x)\cdot g(x)$`, D`$\frac{f(x)}{g(x)}$`, D`$f(g(x))$`), svar: svar(D`$-1\cdot 4+3\cdot 5=11$`, D`$\frac{-1\cdot 4-3\cdot 5}{16}=-\frac{19}{16}$`, D`$f'(g(2))\cdot g'(2)=f'(4)\cdot 5=35$`) },
      { grad: 5, sp: D`Den relative vekstfarten til $f$ er $\frac{f'}{f}$. Vis at den relative vekstfarten til et produkt $u\cdot v$ er summen av de relative vekstfartene. En butikk setter opp prisene med 3 prosent i året, mens antall solgte varer synker med 2 prosent i året. Hva skjer med omsetningen?`, svar: D`$\frac{u'v+uv'}{uv}=\frac{u'}{u}+\frac{v'}{v}$. Omsetningen er pris ganger antall og vokser med omtrent $3-2=1$ prosent i året.` }
    ] }
  ],
  sam: [
    D`Potensregelen: $(x^r)'=r\cdot x^{r-1}$. Skriv røtter og brøker som potenser først.`,
    D`Kjerneregelen: $f'(x)=g'(u)\cdot u'$. Endringer i kjede ganges.`,
    D`$(e^x)'=e^x$, $(a^x)'=a^x\ln(a)$ og $(\ln(x))'=\frac{1}{x}$`,
    D`Produktregelen: $(uv)'=u'v+uv'$. Brøkregelen: $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$`,
    D`Relativ vekstfart: $\frac{f'(t)}{f(t)}$. For et produkt legges de sammen, for en brøk trekkes de fra hverandre.`,
    "Spør hva du ville gjort sist. Forenkle først. Faktoriser svaret. Kontroller."
  ],
  samf: (() => { const b = 470, R = [["sum", "ledd for ledd", "u' + v'", "graa"], ["produkt", "produktregelen", "u'v + uv'", "gronn"], ["brøk", "brøkregelen", "(u'v − uv') / v²", "oransje"], ["noe inni noe", "kjerneregelen", "g'(u) · u'", "bla"]]; let s = F.tx(b / 2, 22, "Hva er det siste jeg ville regnet ut?", { s: 18 }); R.forEach(([a, r, f, c], i) => { const y = 38 + i * 38; s += `<rect x="8" y="${y}" width="${b - 16}" height="32" rx="4" fill="${FARGE[c]}" fill-opacity=".14" stroke="${FARGE[c]}" stroke-width="1.8"/>` + F.tx(22, y + 21, a, { s: 16, a: "start" }) + F.linje(136, y + 16, 164, y + 16, { b: 2, pil: true }) + F.tx(174, y + 21, r, { s: 15.5, a: "start", v: 600 }) + tx(b - 22, y + 21, f, { s: 16.5, a: "end" }); }); return F.svg(b, 194, s, { alt: "Velg regel etter hva du ville regnet ut sist", maks: 520 }); })()
}
])];
}
