/* Lærebok: Matematikk S1, kapittel 6 Funksjonsdrøfting. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, konto, under, graf, fortegn, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const S = t => 21.6 + 2.4 * t + 78.4 * .8 ** t, dS = t => 2.4 + 78.4 * Math.log(.8) * .8 ** t, ddS = t => 78.4 * Math.log(.8) ** 2 * .8 ** t, NY = x => 20 * x * Math.exp(-x / 5);
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 6 */
{ navn: "Funksjonsdrøfting", laer: [
    "Bruke den deriverte til å finne ut hvor en funksjon vokser og avtar, og hvor den har topp- og bunnpunkter",
    "Bruke den andrederiverte til å finne krumning og vendepunkter, og si hva et vendepunkt betyr",
    "Se sammenhengen mellom grafene til en funksjon og de deriverte",
    "Finne tangenter, og bruke dem til anslag",
    "Løse optimeringsproblemer, og forklare hvorfor svaret er det beste"],
  inn: [
    D`Midt i november legger Kasim et ark på disken. Han har tegnet inn kontoen uke for uke. «Nå har det snudd», sier han og peker på det laveste punktet, etter uke 9. Ylva finner linjalen. «Det har snudd *litt*», sier hun.`,
    { f: konto({ til: 11, h: 260, f: [{ f: S, fra: 0, til: 12, farge: "bla" }] }), t: "Kontoen etter hver av de elleve første ukene, sammen med modellen S(t)" },
    D`Er dette bunnen, eller bare en pause i fallet? Når kunne de ha oppdaget det? Og hva er forskjellen på at det *går bedre* og at det *går bra*? I dette kapitlet lærer du å stille slike spørsmål til en funksjon og få svar du kan begrunne. Så snur vi på det: I stedet for å spørre hvor toppen ligger, bestemmer vi oss for å stå på den.`
  ],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Bunnen av kurven", ferd: ["m12-monotoni"], antall: [0, 1, 1, 1, 0], inn: [
      D`Stigningstallet til tangenten forteller hvilken vei grafen går. Er $f'(x)>0$, vokser $f$. Er $f'(x)<0$, avtar den. Der grafen snur, må fortegnet skifte, og er $f'$ kontinuerlig, må den være innom null på veien. Slike $x$-verdier, der $f'(x)=0$, kalles **stasjonære**.`,
      { regel: D`La $f$ være kontinuerlig i $a$.

        - Skifter $f'$ fortegn fra $+$ til $-$ i $a$, har grafen et **toppunkt** der.
        - Skifter $f'$ fortegn fra $-$ til $+$ i $a$, har grafen et **bunnpunkt** der.
        - Er $f'(a)=0$ *uten* fortegnsskifte, er det et **terrassepunkt**.

        Topp- og bunnpunkter kalles med ett ord **ekstremalpunkter**. Å finne ut hvor $f$ vokser og avtar, kalles å drøfte **monotonien**.`, navn: "Fortegnet til den deriverte" },
      { eks: D`Kontoen følger modellen $S(t)=21,6+2,4t+78,4\cdot 0,8^t$ (tusen kr, $t$ uker). Finn bunnpunktet.`, navn: "Når snudde det?", los: [
        D`$S'(t)=2,4+78,4\cdot\ln(0,8)\cdot 0,8^t\approx 2,4-17,49\cdot 0,8^t$`,
        D`$S'(t)=0$ gir $0,8^t=\frac{2,4}{17,49}\approx 0,1372$, og $t=\frac{\lg(0,1372)}{\lg(0,8)}\approx 8,9$.`,
        D`Fortegnet: $S'(0)\approx -15,1<0$ og $S'(12)\approx 1,2>0$. Det skifter fra minus til pluss, så det er et bunnpunkt.`,
        D`$S(8,9)\approx 53,7$. Modellen sier at kontoen var lavest etter knapt ni uker, med rundt 53 700 kr. Kassaboka sier 53 770 kr etter uke 9.`] },
      D`Legg merke til rekkefølgen: derivere, løse, *sjekke fortegnet*, og så sette inn i $S$, ikke i $S'$. Det siste er den vanligste slurvefeilen i hele kapitlet.

      ### Fortegnslinja
      Når $f'(x)$ kan faktoriseres, er en **fortegnslinje** den tryggeste måten å holde orden på. Hel strek betyr positiv, stiplet strek betyr negativ, og 0 markerer nullpunktene. Fortegnet til produktet finner du ved å telle de stiplede strekene: Et odde antall gir minus.`,
      { eks: D`Finn ekstremalpunkter og terrassepunkter på grafen til $f(x)=x^4-4x^3$.`, navn: "Ikke alt som er null, er en topp", los: [
        D`$f'(x)=4x^3-12x^2=4x^2(x-3)$. Nullpunkter: $x=0$ og $x=3$.`,
        { t: D`Fortegnslinja. $4x^2$ er aldri negativ:`, f: fortegn([0, 3], [["4x²", [1, 1, 1], ["0", ""]], ["x − 3", [-1, -1, 1], ["", "0"]], ["f'(x)", [-1, -1, 1], ["0", "0"]]]) },
        D`$f$ avtar fram til $x=3$ og vokser etterpå. Bunnpunkt i $(3, f(3))=(3, -27)$.`,
        D`I $x=0$ skifter $f'$ ikke fortegn. $(0, 0)$ er et terrassepunkt: Grafen flater ut et øyeblikk og fortsetter så nedover.`] },
      { feil: D`$f'(x)=0$ gir alltid et topp- eller bunnpunkt.`, rett: D`Det må være et *fortegnsskifte*. Omvendt kan det også være en topp der $f'$ ikke finnes, som spissen på $-|x|$ i $x=0$. Fortegnsskiftet er det som teller, ikke nullen.` },
      D`### Størst av alle
      Et toppunkt er høyere enn naboene sine, men ikke nødvendigvis høyest av alt. Skal du finne den **største verdien** i et lukket intervall, må du også se på endepunktene. En fjellgård kan ligge på en topp uten å være det høyeste stedet i kommunen.`,
      { eks: D`En keramiker lager $x$ hundre krus til jul, $0\leq x\leq 8$, og tjener $P(x)=-x^3+9x^2-15x$ tusen kr på dem. Hvor mange krus gir størst og minst overskudd?`, navn: "Se på endene", los: [
        D`$P'(x)=-3x^2+18x-15=-3(x-1)(x-5)$, som er null for $x=1$ og $x=5$.`,
        D`Største og minste verdi må ligge i et av disse eller i et endepunkt. Sammenlign alle fire: $P(0)=0$, $P(1)=-7$, $P(5)=25$, $P(8)=-56$.`,
        D`500 krus er best, med 25 000 kr. 800 krus er verst, med et tap på 56 000 kr. Der er det ikke noe bunnpunkt med vannrett tangent. Det er bare enden på intervallet, og det går rett ned mot den.`] },
      { f: graf({ x: [0, 10.8], y: [-60, 40], steg: 1, stegY: 20, h: 280, xnavn: "hundre krus", ynavn: "tusen kr", f: [{ f: x => -(x ** 3) + 9 * x * x - 15 * x, fra: 0, til: 8, farge: "bla", navn: "P", navnX: 3.4, ved: 1 }], punkt: [{ x: 0, y: 0, farge: "graa" }, { x: 1, y: -7, farge: "rod" }, { x: 5, y: 25, farge: "gronn" }, { x: 8, y: -56, farge: "rod" }] }), t: "Fire kandidater. Den største verdien er i toppunktet, den minste i et endepunkt." },
      { tenk: "Hvorfor var kontoen lavest rundt uke 9 når besøket hadde økt hver eneste uke siden åpningen?", svar: D`Kontoen synker så lenge ukene går med underskudd, og det gjorde de til besøket passerte omtrent 286 spilletimer i uka ($70\cdot 286\approx 20\,000$). Bunnen på kontoen kommer når ukesresultatet skifter fortegn. Resultatet er den deriverte av kontoen.` }
    ], oppg: [
      { grad: 1, sp: "Les av topp- og bunnpunktet, og si hvor funksjonen vokser.", f: graf({ x: [-4, 4], y: [-6, 6], steg: 1, stegY: 2, b: 320, h: 230, f: [{ f: x => (x ** 3 - 12 * x) / 4, farge: "bla" }] }), svar: D`Toppunkt $(-2, 4)$, bunnpunkt $(2, -4)$. Den vokser når $x<-2$ og når $x>2$.` },
      { grad: 2, sp: UTEN + D`Finn ekstremalpunktene på grafen til $f(x)=x^3-6x^2+20$.`, svar: D`$f'(x)=3x(x-4)$. Fortegn $+$, $-$, $+$. Toppunkt $(0, 20)$, bunnpunkt $(4, -12)$.` },
      { grad: 2, sp: UTEN + D`Finn bunnpunktet på grafen til $f(x)=x-\ln(x)$, $x>0$.`, svar: D`$f'(x)=1-\frac{1}{x}=\frac{x-1}{x}$. Negativ for $x<1$ og positiv for $x>1$. Bunnpunkt $(1, 1)$.` },
      { grad: 3, sp: UTEN + D`Finn største og minste verdi av $f(x)=2x^3-15x^2+24x$ når $x\in[0, 5]$.`, svar: D`$f'(x)=6(x-1)(x-4)$. $f(0)=0$, $f(1)=11$, $f(4)=-16$, $f(5)=-5$. Størst 11, minst $-16$.` },
      { grad: 3, sp: MED + D`Kursen på en oppdiktet aksje følger $K(t)=0,01t^3-0,3t^2+1,92t+60$ (kr) i 24 uker. Når var kursen høyest, og når var den lavest? Når ville du helst ha kjøpt og solgt?`, svar: D`$K'(t)=0,03(t-4)(t-16)$. $K(0)=60$, $K(4)=63,52$, $K(16)=54,88$, $K(24)=71,52$. Lavest etter 16 uker, høyest til slutt. Kjøpt etter 16 uker og solgt etter 24. Det vet man bare etterpå.` },
      { grad: 4, sp: UTEN + D`For hvilke verdier av $k$ har $f(x)=x^3+kx^2+12x$ ingen ekstremalpunkter?`, svar: D`$f'(x)=3x^2+2kx+12$ må ikke skifte fortegn: $4k^2-144\leq 0$, altså $-6\leq k\leq 6$.` },
      { grad: 5, sp: UTEN + D`Vis at $e^x\geq x+1$ for alle $x$ ved å drøfte $g(x)=e^x-x-1$. Når er det likhet? Tolk ulikheten med en tangent.`, svar: D`$g'(x)=e^x-1$ er negativ for $x<0$ og positiv for $x>0$. $g$ har altså sin minste verdi i $x=0$, og $g(0)=0$. Derfor er $g(x)\geq 0$, med likhet bare for $x=0$. $y=x+1$ er tangenten til $e^x$ i $(0, 1)$, og grafen ligger over den overalt.` }
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Når det verste er over", ferd: ["m12-krumning"], antall: [0, 1, 1, 1, 0], inn: [
      D`I en epidemi følger alle med på ett tall: hvor mange som er syke. Men de som planlegger, ser etter noe annet. De vil vite når økningen *begynner å avta*. Da vet de at toppen kommer, lenge før den er der.

      I kapittel 4 så vi på en influensasesong med $I(t)=60t^2-4t^3$ syke etter $t$ uker. Økningen per uke er $I'(t)=120t-12t^2$. Når er *den* størst? Vi deriverer en gang til: $I''(t)=120-24t$, som er null når $t=5$. Fram til uke 5 går det stadig fortere. Etter uke 5 blir det fortsatt flere syke, men økningen er mindre for hver uke. Toppen kommer først i uke 10.`,
      { f: under({ x: [0, 17.6], steg: 5, b: 420, merk: [5, 10], xnavn: "uker", fs: [{ f: t => 60 * t * t - 4 * t ** 3, fra: 0, til: 15, navn: "I(t)", y: [-350, 2200], stegY: 1000, h: 150, farge: "bla", punkt: [{ x: 5, navn: "vendepunkt", dx: 10, dy: 14 }, { x: 10, navn: "topp", dx: 10, dy: -4 }] }, { f: t => 120 * t - 12 * t * t, fra: 0, til: 15, navn: "I'(t)", y: [-900, 400], stegY: 300, h: 130, farge: "oransje", nx: .4, punkt: [{ x: 5 }, { x: 10 }] }] }), t: "Antall syke og økningen per uke. Økningen er størst i uke 5. I uke 10 er den null, og da er flest syke." },
      { regel: D`- $f''(x)>0$: Stigningen øker. Grafen **krummer oppover**, som en skål.
        - $f''(x)<0$: Stigningen minker. Grafen **krummer nedover**, som en hatt.
        - Skifter $f''$ fortegn i $a$, og er $f$ kontinuerlig der, har grafen et **vendepunkt** i $(a, f(a))$. Tangenten i vendepunktet heter **vendetangenten**.`, navn: "Krumning" },
      D`Et vendepunkt er altså stedet der veksten er sterkest eller svakest. Når du leser at «smitten har passert vendepunktet», betyr det ikke at det blir færre syke. Det betyr at det verste av *økningen* er over.`,
      { eks: D`Finn vendepunktet til $I(t)=60t^2-4t^3$, og finn vendetangenten.`, navn: "Den bratteste uka", los: [
        D`$I''(t)=120-24t$ er positiv for $t<5$ og negativ for $t>5$. Fortegnet skifter, og $I(5)=1000$. Vendepunktet er $(5, 1000)$.`,
        D`Stigningstallet er $I'(5)=600-300=300$.`,
        D`Vendetangenten: $y-1000=300(t-5)$, altså $y=300t-500$. Ingen annen tangent til denne grafen stiger brattere. Den viser hvor mange syke det *kunne* blitt hvis farten hadde holdt seg på det høyeste i stedet for å avta.`] },
      { feil: D`$f''(a)=0$ gir alltid et vendepunkt.`, rett: D`For $f(x)=x^4$ er $f''(x)=12x^2$, og $f''(0)=0$. Men $f''$ er positiv på begge sider, og grafen er en skål hele veien. Det må være et fortegnsskifte, akkurat som for toppunkter.` },
      D`### En snarvei til topp og bunn
      Har du alt funnet en $a$ med $f'(a)=0$, kan den andrederiverte avgjøre hva slags punkt det er. Krummer grafen nedover der, må det vannrette stedet være en topp. Krummer den oppover, er det en bunn.`,
      { regel: D`Er $f'(a)=0$ og

        - $f''(a)<0$, er det et toppunkt.
        - $f''(a)>0$, er det et bunnpunkt.
        - $f''(a)=0$, sier testen ingenting. Bruk fortegnslinja for $f'$.`, navn: "Andrederiverttesten" },
      { eks: D`Interessen for en nyhetssak følger $f(x)=20xe^{-\frac{x}{5}}$ (tusen lesere per dag) $x$ dager etter at den kom ut. Finn topp- og vendepunktet, og tolk dem.`, navn: "En nyhet som dør ut", los: [
        D`Produkt og kjerne: $f'(x)=20e^{-\frac{x}{5}}-4xe^{-\frac{x}{5}}=4(5-x)e^{-\frac{x}{5}}$. Null for $x=5$.`,
        D`$f''(x)=-4e^{-\frac{x}{5}}-\frac{4}{5}(5-x)e^{-\frac{x}{5}}=\frac{4}{5}(x-10)e^{-\frac{x}{5}}$. Den er null for $x=10$ og skifter fortegn fra minus til pluss.`,
        D`$f''(5)<0$, så $x=5$ gir et toppunkt: $f(5)=\frac{100}{e}\approx 36,8$. Vendepunkt: $f(10)=\frac{200}{e^2}\approx 27,1$.`,
        D`Flest lesere etter fem dager. Interessen faller raskest etter ti dager, og derfra flater fallet ut. Saken blir aldri helt glemt.`] },
      { f: graf({ x: [0, 27], y: [0, 45], steg: 5, stegY: 10, h: 250, xnavn: "dager", ynavn: "tusen", f: [{ f: NY, fra: 0, til: 25, farge: "bla", navn: "f", navnX: 17, ved: 1 }, { f: x => NY(10) - 40 * Math.exp(-2) / 2 * (x - 10), fra: 4.5, til: 17, stiplet: true, farge: "oransje" }], punkt: [{ x: 5, y: NY(5), farge: "gronn" }, { x: 10, y: NY(10), farge: "oransje" }] }, M => tx(M.X(5), M.Y(NY(5)) - 12, "toppunkt", { s: 15, f: "gronn" }) + tx(M.X(10.7), M.Y(NY(10)) - 6, "vendepunkt", { s: 15, f: "oransje", a: "start" })), t: "Grafen krummer nedover fram til dag 10 og oppover etterpå. Den stiplede vendetangenten er den bratteste nedover." },
      { tenk: D`«Prisene stiger, men stigningen avtar.» Hva er fortegnet til $P'(t)$ og $P''(t)$? Hva om det i stedet står «Prisene faller stadig raskere»?`, svar: D`Først $P'>0$ og $P''<0$. Så $P'<0$ og $P''<0$. Begge grafene krummer nedover, og den ene kan være fortsettelsen av den andre.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn $f''(x)$ og vendepunktet når $f(x)=x^3-3x^2+4$.`, svar: D`$f''(x)=6x-6$, som skifter fortegn i $x=1$. Vendepunkt $(1, 2)$.` },
      { grad: 2, sp: UTEN + D`Finn de stasjonære punktene til $f(x)=x^3-12x+5$, og bruk andrederiverttesten til å avgjøre hva slags punkter det er.`, svar: D`$3x^2-12=0$ gir $x=\pm 2$. $f''(-2)=-12<0$: toppunkt $(-2, 21)$. $f''(2)=12>0$: bunnpunkt $(2, -11)$.` },
      { grad: 2, sp: abc(D`La $L(t)$ være antall arbeidsledige. Hva er fortegnet til $L'$ og $L''$ når`, "ledigheten øker stadig raskere?", "ledigheten synker, men saktere enn før?", "ledigheten er på topp og på vei ned?"), svar: svar(D`$L'>0$ og $L''>0$`, D`$L'<0$ og $L''>0$`, D`$L'=0$ og $L''<0$`) },
      { grad: 3, sp: UTEN + D`Finn vendepunktene til $f(x)=x^4-6x^2+5$, og likningen for vendetangentene.`, svar: D`$f''(x)=12(x^2-1)$ skifter fortegn i $x=\pm 1$. Vendepunkter $(1, 0)$ og $(-1, 0)$. $f'(1)=-8$ gir $y=-8x+8$, og $f'(-1)=8$ gir $y=8x+8$.` },
      { grad: 4, sp: UTEN + D`Finn topp- og vendepunktet til $f(x)=\frac{\ln(x)}{x}$, $x>0$.`, svar: D`$f'(x)=\frac{1-\ln(x)}{x^2}$ gir toppunkt $\left(e, \frac{1}{e}\right)$. $f''(x)=\frac{2\ln(x)-3}{x^3}$ gir $\ln(x)=\frac{3}{2}$ og vendepunkt $\left(e^{\frac{3}{2}}, \frac{3}{2}e^{-\frac{3}{2}}\right)$, omtrent $(4,48,\; 0,33)$.` },
      { grad: 5, sp: UTEN + D`Vis at $f(x)=xe^{-\frac{x}{a}}$, der $a>0$, alltid har toppunkt i $x=a$ og vendepunkt i $x=2a$. Hva sier det om nyhetssaker som er slik?`, svar: D`$f'(x)=\left(1-\frac{x}{a}\right)e^{-\frac{x}{a}}$ skifter fra $+$ til $-$ i $a$. $f''(x)=\frac{1}{a}\left(\frac{x}{a}-2\right)e^{-\frac{x}{a}}$ skifter fortegn i $2a$. Interessen faller raskest etter dobbelt så lang tid som den brukte på å nå toppen, uansett om saken er rask eller treg.` }
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Tre grafer om samme sak", ferd: ["m12-graf-derivert"], antall: [0, 1, 1, 1, 0], inn: [
      D`Ylva fører ikke bare kontoen. Hun fører også resultatet hver uke, og i margen skriver hun om det gikk bedre eller dårligere enn uka før. Uten å vite det har hun laget en funksjon, den deriverte og den andrederiverte. Under er de tegnet med modellen fra 6A.`,
      { f: under({ x: [0, 13], steg: 2, b: 420, merk: [8.9], xnavn: "uker", fs: [{ f: S, navn: "S(t): det som står på kontoen", y: [-15, 110], stegY: 20, h: 150, farge: "bla", nx: 2.2, ny: 100, punkt: [{ x: 8.9 }] }, { f: dS, navn: "S'(t): resultatet per uke", y: [-17, 6], stegY: 5, h: 130, farge: "oransje", nx: 3.6, ny: -12, punkt: [{ x: 8.9 }] }, { f: ddS, navn: "S''(t): hvor fort resultatet bedrer seg", y: [-1, 4.4], stegY: 1, h: 110, farge: "gronn", nx: 2.4, ny: 3.6 }] }), t: "Kontoen, resultatet og bedringen. Den stiplede linja er bunnen: Der er resultatet null." },
      D`Se på den loddrette linja. I bunnpunktet på den øverste grafen krysser den midterste aksen. Den nederste er positiv hele veien, så det gikk *bedre* helt fra første uke, selv om kontoen sank. Kasim hadde altså rett da han sa at det gikk oppover. Ylva hadde rett da hun sa at det gikk nedover. De så på hver sin graf.`,
      { tab: [[D`Når $f$`, D`er $f'$`, D`og $f''$`], ["vokser", "over x-aksen", ""], ["avtar", "under x-aksen", ""], ["har topp eller bunn", "0 og skifter fortegn", ""], ["krummer oppover", "voksende", "over x-aksen"], ["krummer nedover", "avtagende", "under x-aksen"], ["har vendepunkt", "på en topp eller bunn", "0 og skifter fortegn"]], t: "Oversettelse mellom de tre grafene" },
      { eks: D`Figuren viser grafen til den *deriverte*, $f'(x)=\frac{1}{2}x(x-4)$. Hva kan du si om $f$? Tegn en mulig graf når $f(0)=3$.`, navn: "Fra den deriverte og tilbake", los: [
        D`$f'$ er positiv for $x<0$, negativ for $0<x<4$ og positiv for $x>4$. Altså vokser $f$, avtar og vokser igjen.`,
        D`Toppunkt i $x=0$ (fra $+$ til $-$) og bunnpunkt i $x=4$ (fra $-$ til $+$).`,
        D`$f'$ er lavest i $x=2$. Der er $f$ brattest nedover, med stigning $-2$. Det er vendepunktet.`,
        D`Start i $(0, 3)$, og følg stigningstallene. Hvor dypt bunnen ligger, kan du anslå av hvor stort område som ligger under aksen. (Hvordan man regner det nøyaktig, lærer du i S2.)`] },
      { rad: [{ f: graf({ x: [-3, 7], y: [-4, 6], steg: 1, stegY: 1, b: 270, h: 240, ynavn: "f'", f: [{ f: x => .5 * x * (x - 4), farge: "oransje" }], punkt: [{ x: 0, y: 0, farge: "rod" }, { x: 4, y: 0, farge: "rod" }, { x: 2, y: -2, farge: "gronn" }] }), t: "Grafen til den deriverte" }, { f: graf({ x: [-3, 7], y: [-4, 6], steg: 1, stegY: 1, b: 270, h: 240, ynavn: "f", f: [{ f: x => x ** 3 / 6 - x * x + 3, farge: "bla" }], punkt: [{ x: 0, y: 3, farge: "rod" }, { x: 4, y: 64 / 6 - 13, farge: "rod" }, { x: 2, y: 8 / 6 - 1, farge: "gronn" }] }), t: "En mulig graf til f" }] },
      { feil: D`Grafen til $f'$ har sitt laveste punkt i $x=2$, så $f$ har et bunnpunkt der.`, rett: D`Sjekk alltid *hvilken* graf du ser på. Bunnen til $f$ finner du ved nullpunktene til $f'$, ikke ved bunnen til $f'$. Der $f'$ har en bunn eller en topp, har $f$ et vendepunkt.` },
      D`Hvorfor sto det «en *mulig* graf»? Fordi grafen til $f'$ bare viser stigningene. Flytter du hele grafen til $f$ rett opp eller ned, endrer ikke en eneste stigning seg. Kassaboka viser det samme: Kjenner du bare resultatene uke for uke, vet du hvordan kontoen har *endret* seg. For å vite hva som *står* der, må du i tillegg vite hva den startet på.

      ### Å lese en graf høyt
      En god øvelse er å fortelle hva en graf viser, uten å bruke tall. «Den synker, men bremser. Så står den stille et øyeblikk. Så stiger den, først forsiktig og så jevnt.» Hver setning svarer til et fortegn: Synker betyr $f'<0$. Bremser et fall betyr $f''>0$. Kan du gå fra ord til fortegn og tilbake, kan du lese nesten enhver graf i en avis eller en årsrapport.`,
      { tenk: D`Besøket $N(t)$ på kafeen, resultatet per uke og kontoen $S(t)$ henger sammen. Hvilken av dem er den deriverte av hvilken?`, svar: D`Resultatet er den deriverte av kontoen. Besøket bestemmer resultatet ($70N-20\,000$ kr), så $N$ er ikke selv en derivert av $S$, men grafen til $N$ har samme form som grafen til $S'$. Der $N$ er omtrent 286, er $S'=0$.` }
    ], oppg: [
      { grad: 1, sp: abc(D`Hva må være sant om $f'$ når`, D`$f$ avtar?`, D`$f$ har et bunnpunkt i $x=5$?`, D`$f$ er en rett linje?`), svar: svar(D`$f'(x)<0$`, D`$f'$ skifter fortegn fra minus til pluss i $x=5$.`, D`$f'$ er konstant, så grafen er en vannrett linje.`) },
      { grad: 2, sp: D`Figuren viser grafen til $f'$. Hvor vokser $f$, og hva slags punkt har $f$ i $x=2$? Finn et mulig uttrykk for $f(x)$.`, f: graf({ x: [-1, 5], y: [-3, 3], steg: 1, b: 300, h: 210, ynavn: "f'", f: [{ f: x => 2 - x, farge: "oransje" }] }), svar: D`$f$ vokser for $x<2$ og har toppunkt i $x=2$. $f'(x)=2-x$, så for eksempel $f(x)=2x-\frac{1}{2}x^2$. (Et konstantledd kan legges til.)` },
      { grad: 3, sp: D`Figuren viser grafen til $f'$. Finn $x$-verdiene til topp-, bunn- og vendepunkter på grafen til $f$.`, f: graf({ x: [-1, 7], y: [-4, 3], steg: 1, b: 320, h: 220, ynavn: "f'", f: [{ f: x => -.5 * (x - 1) * (x - 5), farge: "oransje" }] }), svar: D`$f'$ går fra $-$ til $+$ i $x=1$: bunnpunkt. Fra $+$ til $-$ i $x=5$: toppunkt. $f'$ er størst i $x=3$: vendepunkt.` },
      { grad: 3, sp: D`Beskriv med ord og med fortegn for $f'$ og $f''$: «Antall abonnenter falt kraftig i januar, saktere i februar, sto stille i mars og har økt mer og mer siden.»`, svar: D`Januar–februar: $f'<0$ og $f''>0$ (fallet bremser). Mars: $f'=0$, bunnpunkt. Deretter $f'>0$ og $f''>0$.` },
      { grad: 4, sp: UTEN + D`Tegn en mulig graf til $f$ når $f(0)=2$, $f'(x)>0$ for $x<3$, $f'(3)=0$, $f'(x)>0$ for $x>3$, $f''(x)<0$ for $x<3$ og $f''(x)>0$ for $x>3$. Hva kalles punktet i $x=3$?`, svar: D`Grafen stiger hele veien, flater ut mot $x=3$ og blir brattere etterpå. Punktet er et terrassepunkt, og det er også et vendepunkt. Et eksempel er $f(x)=\frac{1}{9}(x-3)^3+5$.` },
      { grad: 5, sp: D`To venner har fått samme graf til $f'$. Den ene påstår at $f(x)=x^2+1$, den andre at $f(x)=x^2-4$. Kan begge ha rett? Vis at hvis $f'(x)=g'(x)$ for alle $x$, er $f(x)-g(x)$ en konstant.`, svar: D`Ja, begge har den deriverte $2x$. Sett $h(x)=f(x)-g(x)$. Da er $h'(x)=0$ for alle $x$. En funksjon som verken vokser eller avtar noe sted, er konstant, så $f(x)=g(x)+C$.` }
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Linja som følger med", ferd: ["m12-tangent"], antall: [0, 1, 1, 1, 0], inn: [
      D`Zoomer du langt nok inn på en glatt graf, ser den ut som en rett linje. Den linja er tangenten. Rette linjer er enkle å regne med, og derfor er tangenten det vi griper til når selve funksjonen er for vanskelig, eller når vi bare trenger et raskt anslag.

      En linje er bestemt av et punkt og et stigningstall. Punktet er $(a, f(a))$, og stigningstallet er $f'(a)$. Ettpunktsformelen gjør resten.`,
      { regel: D`**Tangenten** til grafen til $f$ i $x=a$ har likningen

        $$y=f'(a)\cdot(x-a)+f(a)$$

        **Normalen** går gjennom samme punkt og står vinkelrett på tangenten. Når $f'(a)\neq 0$, har den stigningstallet $-\frac{1}{f'(a)}$.`, navn: "Tangent og normal" },
      { eks: D`Finn tangenten og normalen til $f(x)=x+\frac{4}{x}$ i punktet der $x=1$.`, navn: "Tre tall, så er du i gang", los: [
        D`$f(1)=5$. $f'(x)=1-\frac{4}{x^2}$, så $f'(1)=-3$. Nå har vi $a=1$, $f(a)=5$ og $f'(a)=-3$.`,
        D`Tangent: $y=-3(x-1)+5=-3x+8$`,
        D`Normal: Stigningstallet er $\frac{1}{3}$, for $-3\cdot\frac{1}{3}=-1$. $y=\frac{1}{3}(x-1)+5=\frac{1}{3}x+\frac{14}{3}$`] },
      { feil: D`Tangenten til $f(x)=x^2$ i $x=3$ er $y=2x(x-3)+9$.`, rett: D`Stigningstallet må være et *tall*. Sett inn $x=3$ i den deriverte først: $f'(3)=6$. Tangenten er $y=6(x-3)+9=6x-9$. Får du en «linje» med $x^2$ i, har du glemt innsettingen.` },
      D`### Tangenten som spådom
      Etter 12 uker står det omtrent $S(12)=55,8$ tusen på kontoen, og $S'(12)=1,2$. Tangenten er $y=1,2(t-12)+55,8$. Den sier 57,0 etter én uke til, og 65,4 etter åtte uker. Den første spådommen er god, for kassaboka fikk akkurat 57 000 kr i uke 13. Den andre er et sjansespill, for den forutsetter at farten er uendret i to måneder. Tommelfingerregelen er at en tangent er å stole på så lenge du holder deg nær punktet, og at den rekker kortere jo krappere grafen krummer. Er $f''$ stor, bør du altså være forsiktig.`,
      { eks: D`Bruk en tangent til å anslå $\sqrt{101}$ uten kalkulator.`, navn: "Hoderegning med derivasjon", los: [
        D`$f(x)=\sqrt{x}$ er lett å regne ut i $a=100$: $f(100)=10$ og $f'(100)=\frac{1}{2\cdot 10}=0,05$.`,
        D`Tangenten: $y=0,05(x-100)+10$. For $x=101$ gir den $10,05$.`,
        D`Kalkulatoren sier 10,04988. Feilen er omtrent én tusendel av en prosent.`] },
      D`### Når tangenten må treffe et punkt
      Noen ganger vet vi ikke hvor på grafen tangenten ligger, bare hva den skal gå gjennom. Da kaller vi $x$-verdien til tangeringspunktet $a$, setter opp tangenten med bokstaven $a$ i, og krever at punktet ligger på den. Her er et eksempel med en økonomisk tolkning. Kostnaden for å lage $x$ jakker er $K(x)=0,1x^2+10x+1000$ kr. Kostnaden *per jakke*, $\frac{K(x)}{x}$, er stigningstallet til linja fra origo til punktet $(x, K(x))$ på grafen. Den linja er slakest akkurat når den *så vidt berører* grafen.`,
      { eks: D`Finn tangenten til $K(x)=0,1x^2+10x+1000$ som går gjennom origo. Hva er lavest mulig kostnad per jakke?`, navn: "Den slakeste linja", los: [
        D`Tangenten i $a$: $y=(0,2a+10)(x-a)+0,1a^2+10a+1000$`,
        D`Den går gjennom $(0, 0)$ når $0=-0,2a^2-10a+0,1a^2+10a+1000$, altså $0,1a^2=1000$ og $a=100$. (Negativ $a$ har ingen mening her.)`,
        D`Stigningstallet er $K'(100)=30$. Tangenten er $y=30x$.`,
        D`Lavest kostnad per jakke er 30 kr, når det lages 100. Kontroll: $\frac{K(100)}{100}=\frac{3000}{100}=30$. Snittkostnaden er lavest når den er lik $K'(x)$, akkurat som du viste i den siste oppgaven i 5E.`] },
      { f: graf({ x: [0, 210], y: [0, 7000], steg: 50, stegY: 1000, h: 270, xnavn: "jakker", ynavn: "kr", f: [{ f: x => .1 * x * x + 10 * x + 1000, farge: "bla", navn: "K", navnX: 178, ved: 1, til: 205 }, { f: x => 30 * x, farge: "rod" }, { f: x => 45 * x, farge: "graa", stiplet: true, fra: 0, til: 150 }], punkt: [{ x: 100, y: 3000, farge: "rod" }] }, M => tx(M.X(152), M.Y(3900), "y = 30x", { s: 15.5, f: "rod", a: "start" })), t: "Alle linjer fra origo til grafen er minst like bratte som tangenten. Den stiplede linja svarer til 45 kr per jakke." },
      { tenk: D`Kan en tangent krysse grafen sin?`, svar: D`Ja. En vendetangent krysser grafen i selve tangeringspunktet, for grafen går over fra den ene siden til den andre. Og andre tangenter kan godt krysse grafen langt unna. Tangenten til $y=x^3$ i $x=1$ er $y=3x-2$, og den krysser grafen i $x=-2$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn tangenten til $f(x)=x^2+2x$ i punktet der $x=1$.`, svar: D`$f(1)=3$ og $f'(1)=4$. $y=4(x-1)+3=4x-1$` },
      { grad: 2, sp: UTEN + D`Finn normalen til $f(x)=x^2+2x$ i punktet der $x=1$.`, svar: D`Stigningstall $-\frac{1}{4}$: $y=-\frac{1}{4}(x-1)+3=-\frac{1}{4}x+\frac{13}{4}$` },
      { grad: 2, sp: UTEN + D`Finn tangenten til $f(x)=\sqrt{x}$ i $x=9$, og bruk den til å anslå $\sqrt{9,3}$.`, svar: D`$y=\frac{1}{6}(x-9)+3=\frac{1}{6}x+\frac{3}{2}$. $\sqrt{9,3}\approx 3+\frac{0,3}{6}=3,05$` },
      { grad: 3, sp: UTEN + D`Finn tangenten til $f(x)=\ln(x)$ som er parallell med linja $y=\frac{1}{2}x$.`, svar: D`$\frac{1}{x}=\frac{1}{2}$ gir $x=2$. $y=\frac{1}{2}(x-2)+\ln(2)=\frac{1}{2}x-1+\ln(2)$` },
      { grad: 3, sp: MED + D`Kostnaden for $x$ sykkelhjelmer er $K(x)=0,05x^2+8x+500$ kr. Finn antallet som gir lavest kostnad per hjelm, ved å finne tangenten gjennom origo.`, svar: D`$(0,1a+8)\cdot a=0,05a^2+8a+500$ gir $0,05a^2=500$ og $a=100$. Kostnaden per hjelm er $K'(100)=18$ kr.` },
      { grad: 4, sp: UTEN + D`Finn tangenten til $f(x)=e^x$ som går gjennom origo.`, svar: D`Tangenten i $a$: $y=e^a(x-a)+e^a$. Origo: $0=e^a(1-a)$ gir $a=1$. $y=ex$` },
      { grad: 5, sp: UTEN + D`Tegn tangentene til $y=x^2$ i $x=a$ og i $x=b$, der $a\neq b$. Vis at de alltid skjærer hverandre midt mellom, i $x=\frac{a+b}{2}$.`, svar: D`Tangentene er $y=2ax-a^2$ og $y=2bx-b^2$. Lik: $2(a-b)x=a^2-b^2=(a-b)(a+b)$. Siden $a\neq b$, kan vi dele: $x=\frac{a+b}{2}$.` }
    ] },
/* ---------------------------------------------------------------- 6E */
  { navn: "Hvor mange bord?", ferd: ["m12-optimering"], km: "KM3139", antall: [0, 1, 1, 1, 0], inn: [
      D`Siste brikke har ti bord. På fredagskveldene står folk og venter, og Kasim vil sette inn flere. Ylva er skeptisk: Jo tettere det står, desto kortere blir folk sittende. De har talt over noen fredager med ulikt antall bord framme, og funnet ut at hvert bord gir omtrent $600-30n$ kr i løpet av kvelden når det står $n$ bord der. Med ett bord får det bordet 570 kr. Med 20 bord sitter ingen lenge, og hvert bord gir null.

      Samlet inntekt for kvelden er antall bord ganger inntekten per bord:

      $$F(n)=n(600-30n)=600n-30n^2$$

      $F'(n)=600-60n$ er null når $n=10$, og fortegnet skifter fra pluss til minus. $F(10)=3\,000$ kr. De har altså truffet på det beste antallet uten å vite det. Elleve bord gir 2 970 kr: Det ellevte bordet tjener penger, men det tar litt mer fra de ti andre.`,
      { f: graf({ x: [0, 23.6], y: [0, 3600], steg: 2, stegY: 600, h: 250, xnavn: "bord", ynavn: "kr", f: [{ f: n => n * (600 - 30 * n), fra: 0, til: 20, farge: "bla", stiplet: true }], punkt: Array.from({ length: 21 }, (_, n) => ({ x: n, y: n * (600 - 30 * n), farge: n === 10 ? "gronn" : "bla" })) }), t: "Kveldsinntekten for hvert mulig antall bord. Bare hele tall har mening, men den stiplede kurven hjelper oss å finne toppen." },
      { regel: D`1. **Velg variabel.** Hva kan du bestemme selv? Kall det $x$. Tegn figur hvis det går an.
        2. **Skriv det du vil gjøre størst eller minst, som en funksjon.** Er det to ukjente, bruk en opplysning til å bli kvitt den ene.
        3. **Hvilke verdier er mulige?** Noter definisjonsmengden.
        4. **Deriver, løs $f'(x)=0$, og sjekk** at det er det du leter etter. Se på endepunktene også.
        5. **Svar på spørsmålet**, med enhet, og vurder om svaret er rimelig.`, navn: "Optimering i fem steg" },
      { eks: D`En bokhandel selger 1 800 kalendere i året, jevnt fordelt. Hver bestilling koster 400 kr i frakt og papirarbeid. Å ha en kalender på lager koster 16 kr i året. Hvor mange bør de bestille om gangen?`, navn: "Hvor ofte skal vi bestille?", los: [
        D`*Variabel:* $x$ kalendere per bestilling. Det gir $\frac{1800}{x}$ bestillinger i året.`,
        D`*Funksjon:* Frakten koster $400\cdot\frac{1800}{x}=\frac{720\,000}{x}$. Lageret går fra $x$ til 0 mellom hver levering, så det ligger i snitt $\frac{x}{2}$ der, og det koster $16\cdot\frac{x}{2}=8x$. Til sammen: $K(x)=\frac{720\,000}{x}+8x$.`,
        D`*Mulige verdier:* $0<x\leq 1800$.`,
        D`$K'(x)=-\frac{720\,000}{x^2}+8=0$ gir $x^2=90\,000$ og $x=300$. $K''(x)=\frac{1\,440\,000}{x^3}>0$, så grafen krummer oppover overalt, og 300 gir den minste verdien.`,
        D`De bør bestille 300 om gangen, altså seks ganger i året. Det koster $2400+2400=4\,800$ kr. De to kostnadene er like store, og det er ikke tilfeldig. Du får vise det i den siste oppgaven.`] },
      D`Små bestillinger gir mye frakt. Store gir fullt lager. Nesten alle optimeringsproblemer har denne formen: To hensyn trekker hver sin vei, og svaret ligger der de er i balanse. Finner du bare *ett* hensyn, har du trolig glemt noe.`,
      { eks: D`Et skilt skal ha 600 cm² til tekst, med 2 cm marg på sidene og 3 cm marg oppe og nede. Hvilke mål gir minst mulig skilt?`, navn: "To ukjente", los: [
        D`La tekstfeltet være $x$ cm bredt og $y$ cm høyt. Da er $xy=600$, så $y=\frac{600}{x}$.`,
        D`Hele skiltet er $A=(x+4)(y+6)$ $=(x+4)\left(\frac{600}{x}+6\right)$ $=600+6x+\frac{2400}{x}+24$.`,
        D`$A'(x)=6-\frac{2400}{x^2}=0$ gir $x^2=400$ og $x=20$. Da er $y=30$. $A''(x)>0$, så det er et minimum.`,
        D`Skiltet blir $24\times 36$ cm, med areal 864 cm². Oppgaven spurte etter *skiltet*, ikke tekstfeltet.`] },
      { feil: D`Løs $f'(x)=0$, og svar med det tallet.`, rett: D`Les spørsmålet en gang til. Spør oppgaven etter $x$, etter $f(x)$ eller etter noe tredje? Kan $x$ være et desimaltall? Er det du fant, et maksimum eller et minimum? Hver av disse har kostet noen et poeng.` },
      { tenk: "Modellen sier at ti bord er best. Hva er det den ikke tar med?", svar: "For eksempel at gjester som får plass, forteller det videre, at køen utenfor er en slags reklame, at alle fredager ikke er like, og at det kan være hyggeligere med færre. Modellen svarer på «mest penger denne kvelden». Er det det rette spørsmålet, er ti det rette svaret." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Hvilket tall er mest større enn kvadratet sitt? Finn altså den største verdien av $f(x)=x-x^2$.`, svar: D`$f'(x)=1-2x=0$ gir $x=\frac{1}{2}$. Forskjellen er $\frac{1}{4}$.` },
      { grad: 2, sp: MED + D`Et hotell har 80 rom og er fullt når et rom koster 900 kr. For hver gang prisen settes opp 50 kr, blir to rom stående tomme. Hvilken pris gir størst inntekt?`, svar: D`Med $x$ økninger: $I(x)=(900+50x)(80-2x)=72\,000+2200x-100x^2$. $I'(x)=2200-200x=0$ gir $x=11$. Prisen er 1 450 kr, 58 rom leies ut, og inntekten er 84 100 kr.` },
      { grad: 3, sp: UTEN + D`Av en kvadratisk papplate med side 30 cm klippes et kvadrat med side $x$ bort i hvert hjørne, og sidene brettes opp til en eske uten lokk. Finn det største volumet.`, svar: D`$V(x)=x(30-2x)^2$, $0<x<15$. $V'(x)=(30-2x)(30-6x)=0$ gir $x=5$ ($x=15$ gir volum 0). $V(5)=2000$ cm³.` },
      { grad: 3, sp: MED + D`En hundefrisør bruker 2 000 poser i året. Hver bestilling koster 160 kr, og det koster 4 kr i året å ha en pose på lager. Hvor mange bør bestilles om gangen, og hva koster det i året?`, svar: D`$K(x)=\frac{320\,000}{x}+2x$. $K'(x)=0$ gir $x^2=160\,000$ og $x=400$. Fem bestillinger i året, $800+800=1\,600$ kr.` },
      { grad: 4, sp: UTEN + D`Finn tallet $x$ som gjør $f(x)=(x-3)^2+(x-5)^2+(x-10)^2$ minst mulig. Kjenner du igjen svaret?`, svar: D`$f'(x)=2(x-3)+2(x-5)+2(x-10)=6x-36=0$ gir $x=6$, og $f''(x)=6>0$. 6 er gjennomsnittet av 3, 5 og 10. Gjennomsnittet er tallet med minst samlet kvadratisk avstand til dataene.` },
      { grad: 5, sp: UTEN + D`En butikk selger $D$ varer i året. Hver bestilling koster $B$ kr, og det koster $L$ kr i året å ha en vare på lager. Finn den beste bestillingsmengden $x$. Vis at de to kostnadene da er like store. Hva skjer med $x$ når salget firedobles?`, svar: D`$K(x)=\frac{BD}{x}+\frac{L}{2}x$. $K'(x)=0$ gir $x=\sqrt{\frac{2BD}{L}}$. Likningen $\frac{BD}{x^2}=\frac{L}{2}$ ganget med $x$ sier at $\frac{BD}{x}=\frac{L}{2}x$, altså like store. Firedobles $D$, *dobles* bare $x$. Store butikker trenger derfor mindre lager per solgte vare enn små.` }
    ] },
/* ---------------------------------------------------------------- 6F */
  { navn: "Test deg selv", km: "KM3139 KM3141", inn: [
      D`Å *drøfte* en funksjon betyr å finne alt som er viktig ved den, i en rekkefølge som gjør at du ikke glemmer noe. Bruk lista når oppgaven sier «drøft». Når den bare spør om én ting, gjør du bare den. Rekkefølgen er ikke hellig, men den er praktisk: Hvert steg gir opplysninger som det neste bruker, og til slutt skal alle passe sammen i én graf. Passer de ikke, har du regnet feil et sted, og da er det godt å vite det før du leverer.`,
      { tab: [["Steg", "Hva du finner", "Hvordan"], ["1", "Definisjonsmengde", "Se etter nevnere, røtter og logaritmer."], ["2", "Nullpunkter og skjæring med y-aksen", D`$f(x)=0$ og $f(0)$`], ["3", "Asymptoter", D`$\lim$ der nevneren er 0, og når $x\to\pm\infty$`], ["4", "Monotoni, topp og bunn", D`fortegnslinja til $f'$`], ["5", "Krumning og vendepunkter", D`fortegnet til $f''$`], ["6", "Graf", "Merk av punktene, og tegn."]], t: "En fullstendig drøfting" },
      { eks: D`Drøft funksjonen $f(x)=\frac{x^2+9}{x}$.`, navn: "Hele lista", los: [
        D`*Definert* for $x\neq 0$. Ingen nullpunkter, for $x^2+9$ er alltid minst 9.`,
        D`*Asymptoter:* $x=0$ er en vertikal asymptote. $f(x)=x+\frac{9}{x}$, så når $x\to\pm\infty$, nærmer grafen seg linja $y=x$. Slike linjer kalles *skrå asymptoter*.`,
        D`*Monotoni:* $f'(x)=1-\frac{9}{x^2}=\frac{(x-3)(x+3)}{x^2}$, null for $x=\pm 3$.`,
        { t: D`Fortegnslinja har også et kryss i 0, der $f$ ikke er definert:`, f: fortegn([-3, 0, 3], [["f'(x)", [1, -1, -1, 1], ["0", "×", "0"]]]) },
        D`Toppunkt $(-3, -6)$ og bunnpunkt $(3, 6)$. At toppen ligger *lavere* enn bunnen, er mulig fordi grafen er delt i to.`,
        D`*Krumning:* $f''(x)=\frac{18}{x^3}$ er positiv for $x>0$ og negativ for $x<0$. Fortegnet skifter i 0, men der er det ikke noe punkt. Altså ingen vendepunkter.`] },
      { f: graf({ x: [-12, 12], y: [-16, 16], steg: 2, stegY: 4, h: 300, f: [{ f: x => x + 9 / x, fra: -12, til: -.55, farge: "bla" }, { f: x => x + 9 / x, fra: .55, til: 12, farge: "bla", navn: "f", navnX: 6, ved: 1 }, { f: x => x, stiplet: true, farge: "gronn" }], punkt: [{ x: -3, y: -6, farge: "rod" }, { x: 3, y: 6, farge: "rod" }] }, M => tx(M.X(9.4), M.Y(7.2), "y = x", { s: 15.5, f: "gronn", a: "start" }) + tx(M.X(3) - 3, M.Y(6) - 12, "(3, 6)", { s: 14.5, f: "rod", a: "middle" }) + tx(M.X(-3) - 12, M.Y(-6) - 2, "(−3, −6)", { s: 14.5, f: "rod", a: "end" })), t: D`$f(x)=x+\frac{9}{x}$` },
      D`### Hva sensor ser etter
      - **Fortegnslinje eller argument.** «$f'(x)=0$ gir $x=3$, så det er et bunnpunkt» er halve jobben. Vis hvorfor det er et bunnpunkt.
      - **Punkter med to koordinater.** Et *toppunkt* er $(3, 6)$. Den *største verdien* er 6. Den skjer *for* $x=3$. Tre ulike svar på tre ulike spørsmål.
      - **Definisjonsmengden.** Særlig i praktiske oppgaver, der $x$ ofte må være positiv eller et helt tall.
      - **En setning til slutt.** Har oppgaven handlet om jakker, skal svaret handle om jakker.

      ### Med og uten digitalt verktøy
      I GeoGebra gir kommandoene Ekstremalpunkt(f) og Vendepunkt(f) svarene på et sekund når $f$ er et polynom. For andre funksjoner må du oppgi et intervall, som Ekstremalpunkt(f, 1, 5), og verktøyet finner bare punkter det leter etter. Det sier heller ikke fra om at $x$ må være et helt tall, eller at endepunktet er høyere enn toppunktet. Bruk det til å kontrollere det du har regnet ut, og til funksjoner som er for stygge å derivere for hånd. På skriftlig eksamen i S1 har du verken GeoGebra eller annet på skjerm. Der er det fortegnslinja og hodet ditt som gjelder.

      ### Husk hva spørsmålet var
      På kafeen tegnet de én kurve og var uenige om den, fordi de så på hver sin deriverte. Det er verdt å ta med seg. Neste gang noen sier at «det går oppover» eller at «det går nedover» med norsk skole, klimaet eller laget du heier på, kan du spørre: Er det selve størrelsen du snakker om, farten, eller hvordan farten endrer seg? Ofte er det hele uenigheten.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn toppunktet på grafen til $f(x)=-x^2+6x-5$ ved hjelp av derivasjon.`, svar: D`$f'(x)=-2x+6=0$ gir $x=3$. $f'$ går fra $+$ til $-$. Toppunkt $(3, 4)$.` },
      { grad: 2, sp: UTEN + D`Finn topp-, bunn- og vendepunkt på grafen til $f(x)=x^3-27x$.`, svar: D`$f'(x)=3(x-3)(x+3)$: toppunkt $(-3, 54)$ og bunnpunkt $(3, -54)$. $f''(x)=6x$: vendepunkt $(0, 0)$.` },
      { grad: 3, sp: UTEN + D`Drøft monotonien til $f(x)=x^2e^{-x}$, og finn ekstremalpunktene.`, svar: D`$f'(x)=x(2-x)e^{-x}$. Fortegn $-$, $+$, $-$. Bunnpunkt $(0, 0)$ og toppunkt $(2, 4e^{-2})$.` },
      { grad: 3, sp: UTEN + D`Finn asymptoten $x=a$ og ekstremalpunktene til $f(x)=\frac{x^2}{x-1}$.`, svar: D`Asymptote $x=1$. $f'(x)=\frac{x(x-2)}{(x-1)^2}$, fortegn $+$, $-$, (1), $-$, $+$. Toppunkt $(0, 0)$ og bunnpunkt $(2, 4)$.` },
      { grad: 4, sp: UTEN + D`Bestem $a$ og $b$ slik at $f(x)=x^3+ax^2+bx$ har toppunkt i $x=-2$ og bunnpunkt i $x=4$.`, svar: D`$f'(x)=3x^2+2ax+b$ skal være $3(x+2)(x-4)=3x^2-6x-24$. $a=-3$ og $b=-24$.` },
      { grad: 4, sp: UTEN + D`Hvilket punkt på grafen til $y=\sqrt{x}$ ligger nærmest punktet $(3, 0)$? Tips: Avstanden er minst når *kvadratet* av avstanden er minst.`, svar: D`$d(x)=(x-3)^2+(\sqrt{x})^2=x^2-5x+9$. $d'(x)=2x-5=0$ gir $x=2,5$. Punktet er $\left(2,5,\; \sqrt{2,5}\right)$, og avstanden er $\sqrt{2,75}\approx 1,66$.` },
      { grad: 5, sp: UTEN + D`Er påstandene riktige? Begrunn, eller finn et moteksempel.` + "\n\n" + D`a) Har både $f$ og $g$ et toppunkt i $x=a$, har $f+g$ også det.` + "\n\n" + D`b) Har både $f$ og $g$ et toppunkt i $x=a$, har $f\cdot g$ også det.`, svar: svar(D`Riktig. Nær $a$ er $f(x)\leq f(a)$ og $g(x)\leq g(a)$, så $f(x)+g(x)\leq f(a)+g(a)$.`, D`Galt. $f(x)=g(x)=-1-x^2$ har toppunkt i 0, men $f(x)\cdot g(x)=(1+x^2)^2$ har bunnpunkt der.`) }
    ] }
  ],
  sam: [
    D`$f'>0$: vokser. $f'<0$: avtar. Skifter $f'$ fortegn der $f$ er kontinuerlig, er det en topp eller en bunn. $f'(a)=0$ er ikke nok.`,
    "Største og minste verdi i et lukket intervall: Sammenlign de stasjonære punktene med endepunktene.",
    D`$f''>0$: krummer oppover. $f''<0$: krummer nedover. Vendepunkt der $f''$ skifter fortegn. Der er veksten sterkest eller svakest.`,
    D`Tangent: $y=f'(a)(x-a)+f(a)$. Normalen har stigningstall $-\frac{1}{f'(a)}$. Tangenten er et godt anslag nær punktet.`,
    "Optimering: Velg variabel, lag funksjon, finn mulige verdier, deriver og sjekk, svar på spørsmålet."
  ],
  samf: under({ x: [0, 10.2], steg: 1, b: 460, merk: [2, 5, 8], fs: [{ f: x => (x - 2) * (x - 2) * (x - 11) / 13.5 + 6, navn: "f", y: [-3, 7.4], stegY: 100, h: 150, farge: "bla", nx: .4, ny: -1.6, punkt: [{ x: 2, navn: "topp", dx: 10, dy: -6 }, { x: 5, navn: "vendepunkt", dx: 10, dy: -4 }, { x: 8, navn: "bunn", dx: 0, dy: 20 }] }, { f: x => (x - 2) * (x - 8) / 4.5, navn: "f'", y: [-2.6, 3.8], stegY: 100, h: 110, farge: "oransje", nx: 1.1, ny: 2.4, punkt: [{ x: 2 }, { x: 5, navn: "lavest", dx: 0, dy: 19 }, { x: 8 }] }] }).replace(/<text[^>]*>[1-9]<\/text>/g, "")
}
])];
}
