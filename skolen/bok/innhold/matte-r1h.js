/* Lærebok: Matematikk R1, kapittel 8 (argumentasjon og bevis). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
// Mengder inni hverandre: deriverbare funksjoner er en del av de kontinuerlige
const mengder = () => F.svg(560, 270, `<rect x="6" y="6" width="548" height="258" rx="14" fill="${FARGE.graa}" fill-opacity=".1" stroke="${FARGE.graa}" stroke-width="2"/><ellipse cx="230" cy="146" rx="208" ry="104" fill="${FARGE.bla}" fill-opacity=".14" stroke="${FARGE.bla}" stroke-width="2.6"/><ellipse cx="170" cy="158" rx="118" ry="64" fill="${FARGE.gronn}" fill-opacity=".2" stroke="${FARGE.gronn}" stroke-width="2.6"/>` + F.tx(170, 138, "deriverbare", { s: 18.5, f: "gronn" }) + F.tx(170, 170, "x², eˣ, ln(x)", { s: 17.5, v: 600 }) + F.tx(236, 74, "kontinuerlige", { s: 18.5, f: "bla" }) + F.tx(362, 156, "|x|", { s: 18, v: 600 }) + F.tx(496, 40, "alle", { s: 18.5 }) + F.tx(496, 150, "⌊x⌋", { s: 18, v: 600 }) + F.tx(496, 176, "sprang", { s: 16.5, v: 600 }), { alt: "Deriverbare funksjoner ligger inni de kontinuerlige, som ligger inni alle funksjoner", maks: 600 });
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 8 */
{ navn: "Argumentasjon og bevis", laer: [
    "Skille mellom en påstand, den omvendte påstanden og den kontrapositive",
    "Bevise direkte, kontrapositivt og ved selvmotsigelse",
    "Bruke derivasjon til å bevise ulikheter og til å telle løsninger",
    "Finne feilen i et resonnement som ser riktig ut"],
  inn: [
    D`I kapittel 7 sa vi at data aldri beviser noe. Åtti år med målinger var ikke nok til å vite hva breen ville gjøre det åttiførste. I matematikken er det annerledes. Beviset for produktregelen fra kapittel 5 gjelder i morgen også, og det gjelder for funksjoner som ingen har skrevet opp ennå.

    I 1T møtte du bevis om tall og trekanter. Nå har du langt sterkere verktøy: grenseverdier, kontinuitet og den deriverte. Med dem kan du bevise ting en kalkulator bare kan antyde. Du skal også lære å lese bevis med mistenksomhet, for det går an å skrive fem riktige linjer og én gal og ende med at $1=2$.`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Hva følger av hva?", ferd: ["m12-bevis"], antall: [1, 1, 1, 1, 1], inn: [
      D`Pierre de Fermat så på tallene $2^{2^n}+1$. For $n=0, 1, 2, 3, 4$ får vi 3, 5, 17, 257 og 65 537. Alle er primtall. Fermat trodde at det fortsatte slik. I 1732 regnet Leonhard Euler ut at det neste, 4 294 967 297, er $641\cdot 6\,700\,417$. Fem av fem treff var altså ikke nok. Etter det har ingen funnet et eneste primtall til i rekka.

      Skal du vise at en påstand om *alle* tall er gal, holder det med ett **moteksempel**. Skal du vise at den er sann, må du argumentere på en måte som dekker alle på én gang. Det gjør vi med bokstaver, definisjoner og setninger som alt er bevist.`,
      { regel: D`$A\Rightarrow B$ leses «hvis $A$, så $B$». Da kan vi lage to nye påstander:

        - Den **omvendte**: $B\Rightarrow A$. Den kan være sann eller gal, uavhengig av den første.
        - Den **kontrapositive**: ikke $B\Rightarrow$ ikke $A$. Den er sann akkurat når $A\Rightarrow B$ er sann.

        Er både $A\Rightarrow B$ og $B\Rightarrow A$ sanne, skriver vi $A\Leftrightarrow B$. Det kalles en **ekvivalens**.`, navn: "Implikasjon" },
      D`Prøv det på setningen fra kapittel 3: *Er $f$ deriverbar i $a$, så er $f$ kontinuerlig i $a$.* Den omvendte er gal, og $|x|$ i $x=0$ er moteksemplet. Den kontrapositive er sann: *Er $f$ ikke kontinuerlig i $a$, så er $f$ ikke deriverbar i $a$.* Det er den vi bruker når vi ser et sprang og straks vet at det ikke finnes noen tangent der.`,
      { f: mengder(), t: D`Alt som er innenfor den grønne ringen, er også innenfor den blå. Det omvendte gjelder ikke.` },
      { feil: D`$f'(a)=0\Leftrightarrow f$ har et topp- eller bunnpunkt i $a$.`, rett: D`Pila gjelder ingen av veiene uten videre. $x^3$ har $f'(0)=0$ uten topp eller bunn. $|x|$ har bunnpunkt i 0, men $f'(0)$ finnes ikke. En riktig setning er: *Er $f$ deriverbar i $a$ og har et lokalt topp- eller bunnpunkt der, inne i et intervall, så er $f'(a)=0$.*` },
      D`### Tre veier fram
      **Direkte bevis:** Start med det du vet, og regn deg fram. **Kontrapositivt bevis:** Bevis i stedet at når $B$ ikke gjelder, gjelder heller ikke $A$. Det er nyttig når $B$ sier at noe *ikke* er slik eller slik. **Bevis ved selvmotsigelse:** Anta at påstanden er gal, og vis at det fører til noe umulig.`,
      { eks: D`Grafen til den deriverbare funksjonen $f$ er symmetrisk om $y$-aksen, altså $f(-x)=f(x)$ for alle $x$. Bevis at $f'(-x)=-f'(x)$, og at $f'(0)=0$.`, navn: "Et direkte bevis", los: [
        D`Likheten $f(-x)=f(x)$ gjelder for alle $x$. Da må de to sidene ha samme deriverte.`,
        D`Venstre side har kjernen $-x$. Kjerneregelen gir $f'(-x)\cdot(-1)$. Høyre side gir $f'(x)$.`,
        D`Altså er $-f'(-x)=f'(x)$, det vil si $f'(-x)=-f'(x)$.`,
        D`Sett inn $x=0$: $f'(0)=-f'(0)$, så $2f'(0)=0$ og $f'(0)=0$. Tangenten på symmetrilinja er vannrett.`] },
      { eks: D`Bevis: Er produktet $a\cdot b$ irrasjonalt, er minst ett av tallene $a$ og $b$ irrasjonalt.`, navn: "Kontrapositivt", los: [
        D`Å regne med irrasjonale tall er vanskelig. Den kontrapositive påstanden er lettere: *Er både $a$ og $b$ rasjonale, så er $a\cdot b$ rasjonalt.*`,
        D`La $a=\frac{p}{q}$ og $b=\frac{r}{s}$ med hele tall og $q, s\neq 0$.`,
        D`Da er $a\cdot b=\frac{pr}{qs}$, som er en brøk av hele tall med nevner ulik null. Altså rasjonalt.`,
        D`Den kontrapositive påstanden er bevist, og dermed den opprinnelige.`] },
      { eks: D`Bevis at løsningen av $2^x=3$ er et irrasjonalt tall.`, navn: "Ved selvmotsigelse", los: [
        D`Anta det motsatte: $x=\frac{m}{n}$ der $m$ og $n$ er hele tall. Siden $2^0=1$ og $2^1=2$ er mindre enn 3, er $x$ positiv, så vi kan velge $m$ og $n$ positive.`,
        D`Da er $2^{\frac{m}{n}}=3$. Opphøy begge sider i $n$: $2^m=3^n$.`,
        D`Venstre side er et partall, for $m\geq 1$. Høyre side er et produkt av oddetall, altså et oddetall.`,
        D`Et tall kan ikke være både partall og oddetall. Antakelsen var gal, og $x=\frac{\ln(3)}{\ln(2)}$ er irrasjonalt.`] },
      D`Hvordan velger du metode? Prøv direkte først. Stopper det opp fordi du ikke har noe å regne med, spør hva det ville *betydd* om konklusjonen var gal. Får du da noe konkret i hendene, som en brøk $\frac{m}{n}$, er kontrapositivt bevis eller selvmotsigelse riktig vei. Irrasjonale tall er et godt eksempel: «Ikke en brøk» er ingenting å regne med, men «en brøk» er det.`
    ], oppg: [
      { grad: 1, sp: D`Skriv den omvendte og den kontrapositive påstanden til «Hvis $x>3$, så er $x^2>9$». Hvilke er sanne?`, svar: D`Omvendt: «Hvis $x^2>9$, så er $x>3$». Gal, for $x=-4$. Kontrapositiv: «Hvis $x^2\leq 9$, så er $x\leq 3$». Sann.` },
      { grad: 2, sp: D`Sett inn $\Rightarrow$, $\Leftarrow$ eller $\Leftrightarrow$ mellom utsagnene: a) $x=5\ \ldots\ x^2=25$ b) $\ln(x)=0\ \ldots\ x=1$ c) $x(x-2)=0\ \ldots\ x=0$ d) $f''(x)=0$ for alle $x\ \ldots\ f$ er en lineær funksjon`, svar: svar(D`$\Rightarrow$`, D`$\Leftrightarrow$`, D`$\Leftarrow$`, D`$\Leftrightarrow$`) },
      { grad: 4, sp: D`Bevis: Er $n^2$ delelig med 3, så er $n$ delelig med 3 ($n$ er et helt tall). Velg metode selv, og begrunn valget.`, svar: D`Kontrapositivt: Er $n$ ikke delelig med 3, er $n=3k+1$ eller $n=3k+2$. $n^2=3(3k^2+2k)+1$ eller $n^2=3(3k^2+4k+1)+1$. Begge gir rest 1. Direkte er vanskelig, for vi vet lite om roten av $n^2$, men mye om $n$.` },
      { grad: 5, sp: D`Funksjonene $f$ og $g$ er kontinuerlige på $[0, 1]$ med $f(0)<g(0)$ og $f(1)>g(1)$. Bevis at grafene skjærer hverandre. Vis med et eksempel at påstanden er gal uten ordet «kontinuerlige».`, svar: D`La $h(x)=f(x)-g(x)$. $h$ er kontinuerlig, $h(0)<0$ og $h(1)>0$. Etter skjæringssetningen finnes $c$ med $h(c)=0$, altså $f(c)=g(c)$. Moteksempel: $g(x)=0$, og $f(x)=-1$ for $x<\frac{1}{2}$ og $1$ for $x\geq\frac{1}{2}$.` }
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Bevis med den deriverte", km: "KM3111 KM3110", inn: [
      D`Hva er størst, $e^\pi$ eller $\pi^e$? En kalkulator sier 23,14 mot 22,46. Men kan du *bevise* det uten å regne ut noen av dem? Med derivasjon tar det fire linjer. Den deriverte er nemlig ikke bare et verktøy for å finne topper. Den kan bevise at noe gjelder for *alle* tall samtidig.`,
      { regel: D`**Ulikhet.** Skal du vise at $f(x)\geq g(x)$, se på differansen $d(x)=f(x)-g(x)$, og vis at den minste verdien til $d$ er minst 0.

        **Nøyaktig én løsning.** Vis at det finnes *minst* én (skjæringssetningen) og *høyst* én (funksjonen bare stiger eller bare synker).`, navn: "To oppskrifter" },
      { eks: D`Vis at $x-\frac{x^2}{2}\leq\ln(1+x)\leq x$ for alle $x\geq 0$.`, navn: "Klemt mellom to funksjoner", los: [
        D`Høyre ulikhet: La $d(x)=x-\ln(1+x)$. Da er $d(0)=0$.`,
        D`$d'(x)=1-\frac{1}{1+x}=\frac{x}{1+x}\geq 0$ når $x\geq 0$. $d$ starter i 0 og synker aldri, så $d(x)\geq 0$.`,
        D`Venstre ulikhet: La $h(x)=\ln(1+x)-x+\frac{x^2}{2}$. Da er $h(0)=0$.`,
        D`$h'(x)=\frac{1}{1+x}-1+x=\frac{1-(1-x)(1+x)}{1+x}=\frac{x^2}{1+x}\geq 0$.`,
        D`Altså er også $h(x)\geq 0$ for alle $x\geq 0$. Begge ulikhetene er bevist.`] },
      { f: graf({ x: [0, 2.5], y: [-.5, 2], steg: .5, stegY: .5, h: 270, f: [{ f: x => x, navn: "x", navnX: 1.45, ved: 1, farge: "oransje" }, { f: x => Math.log(1 + x), navn: "ln(1 + x)", navnX: 2.05, ved: -1, farge: "bla" }, { f: x => x - x * x / 2, farge: "gronn" }] }, M => tx(M.X(1), M.Y(.22), "x − x²/2", { s: 16.5, f: "gronn" })), t: D`Nær 0 ligger de tre grafene så tett at du ikke kan skille dem.` },
      D`Dette er mer nyttig enn det ser ut til. I kapittel 6 brukte vi at $\ln(1,05)\approx 0,05$. Nå vet vi hvor god tilnærmingen er: Tallet ligger et sted mellom $0,05-0,00125=0,04875$ og $0,05$. Slik jobber de som lager kalkulatorer. De trenger ikke bare et tall som er nesten riktig, men et *bevis* for hvor stor feilen kan være, uansett hvilket tall du taster inn.`,
      { eks: D`Vis at likningen $x^3+2x=5$ har nøyaktig én løsning.`, navn: "Minst én og høyst én", los: [
        D`La $f(x)=x^3+2x-5$. Den er et polynom og dermed kontinuerlig overalt.`,
        D`$f(1)=-2$ og $f(2)=7$. Etter skjæringssetningen finnes det *minst* én løsning, mellom 1 og 2.`,
        D`$f'(x)=3x^2+2>0$ for alle $x$. $f$ stiger hele veien, så den kan ikke ha samme verdi to ganger. Det finnes *høyst* én løsning.`,
        D`Minst én og høyst én gir nøyaktig én. Vi vet det sikkert, selv om vi ikke vet hva løsningen er.`] },
      { eks: D`Bevis at $e^\pi>\pi^e$.`, navn: "Fire linjer", los: [
        D`Ta logaritmen av begge: Vi skal vise at $\pi>e\cdot\ln(\pi)$, altså at $\frac{\ln(\pi)}{\pi}<\frac{1}{e}$.`,
        D`Se på $f(x)=\frac{\ln(x)}{x}$ for $x>0$. I kapittel 5 fant vi at $f'(x)=\frac{1-\ln(x)}{x^2}$.`,
        D`$f'$ er positiv for $x<e$ og negativ for $x>e$. $f$ er derfor *størst* for $x=e$, og verdien der er $\frac{1}{e}$. Alle andre $x$ gir mindre.`,
        D`Siden $\pi\neq e$, er $\frac{\ln(\pi)}{\pi}<\frac{1}{e}$. Alle stegene i første linje kan gjøres baklengs, for $e$ og $\pi$ er positive og $\ln$ er voksende. Dermed er $e^\pi>\pi^e$.`] },
      D`Legg merke til siste punkt. I første linje begynte vi med det vi skulle vise og regnet oss fram til noe enklere. Det er en god måte å *finne* et bevis på, men det er ikke i seg selv et bevis. Beviset går den andre veien, fra det vi vet til det vi vil vise. Derfor må hvert steg kunne snus, og det må du si.

      ### Hva vi har bygget på
      Alle bevisene her bruker at en funksjon med positiv derivert på et intervall er voksende. Den setningen godtok vi i kapittel 6. Slik er matematikken bygget: Hver setning hviler på noen andre, og helt nederst ligger definisjonene og noen få grunnregler. Et bevis er derfor alltid et bevis *ut fra noe*. Det er ikke en svakhet, så lenge vi sier hva vi bygger på.`
    ], oppg: [
      { grad: 1, sp: D`Vis at $f(x)=2x^3+x-1$ er voksende overalt. Hva forteller det om antall nullpunkter?`, svar: D`$f'(x)=6x^2+1>0$ for alle $x$. Høyst ett nullpunkt. ($f(0)=-1$ og $f(1)=2$, så det er nøyaktig ett.)` },
      { grad: 2, sp: D`Vis at $x+\frac{1}{x}\geq 2$ for alle $x>0$, først med derivasjon og så med kvadratsetningene. Når er det likhet?`, svar: D`$f'(x)=1-\frac{1}{x^2}$ er negativ for $x<1$ og positiv for $x>1$, så minste verdi er $f(1)=2$. Algebra: $x+\frac{1}{x}-2=\frac{(x-1)^2}{x}\geq 0$. Likhet for $x=1$.` },
      { grad: 3, sp: D`Vis at likningen $e^x=3-x$ har nøyaktig én løsning, og finn et intervall med lengde 0,5 som den ligger i.`, svar: D`$f(x)=e^x+x-3$ er kontinuerlig, $f(0,5)\approx -0,85$ og $f(1)\approx 0,72$. $f'(x)=e^x+1>0$. Løsningen ligger mellom 0,5 og 1.` },
      { grad: 4, sp: D`Hvilket tall er størst av $99^{100}$ og $100^{99}$? Bruk metoden fra eksemplet, og si hva som ville skjedd med $2^3$ og $3^2$.`, svar: D`$\frac{\ln(x)}{x}$ synker for $x>e$, så $\frac{\ln(99)}{99}>\frac{\ln(100)}{100}$. Da er $100\ln(99)>99\ln(100)$ og $99^{100}>100^{99}$. $2<e<3$, så argumentet gjelder ikke for 2 og 3. $2^3=8<9=3^2$.` },
      { grad: 5, sp: D`Vis at $e^x>1+x+\frac{x^2}{2}$ for alle $x>0$. Du kan bruke at $e^x>1+x$ når $x>0$. Hvordan ville du fortsatt til neste ledd?`, svar: D`$d(x)=e^x-1-x-\frac{x^2}{2}$ har $d(0)=0$ og $d'(x)=e^x-1-x>0$ for $x>0$. Altså er $d(x)>0$. Med $\frac{x^3}{6}$ i tillegg blir den deriverte akkurat den ulikheten vi nettopp beviste, så mønsteret kan fortsette.` }
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Finn feilen", km: "KM3110 KM3117", inn: [
      D`Her er et bevis for at $1=2$. Les det linje for linje, og prøv å finne ut hvor det går galt før du leser videre.

      1. $x^2$ er $x$ ganget med seg selv. Det er det samme som $x+x+x+\ldots+x$, med $x$ ledd.
      2. Deriver begge sider. Venstre side blir $2x$.
      3. Høyre side har $x$ ledd som hver har den deriverte 1. Summen er $1+1+\ldots+1=x$.
      4. Altså er $2x=x$. Sett $x=1$, og vi får $2=1$.

      Hver linje ser fornuftig ut. Feilen ligger i linje 3: Når $x$ vokser, blir hvert ledd større, *og det blir flere ledd*. Det siste har vi glemt. Dessuten gir «$x$ ledd» bare mening når $x$ er et helt tall, og da finnes det ingen derivert. Riktig regnskap er $x\cdot 1$ fra leddene som vokser og $1\cdot x$ fra leddene som kommer til, til sammen $2x$. Det er produktregelen for $x\cdot x$!`,
      D`### Steder der bevis pleier å sprekke
      Et resonnement er en kjede. Er ett ledd brutt, hjelper det ikke at resten holder. Med litt trening ser du raskt hvor du bør lete:`,
      { tab: [["Se etter", "Fordi"], ["Deling på noe som kan være null", "Da er brøken ikke definert"], ["Kvadrering", "Falske løsninger kan komme inn"], ["En pil som er snudd", D`$A\Rightarrow B$ gir ikke $B\Rightarrow A$`], ["En regel brukt uten forutsetning", "For eksempel deriverbar, positiv, kontinuerlig"], ["Konklusjonen brukt underveis", "Da beviser vi det vi alt har antatt"], ["Bare noen tilfeller", D`Hva med $x=0$ og negative tall?`]], t: "Kjente svake punkter" },
      { eks: D`Finn feilen: «$\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n$. Parentesen går mot 1, og 1 opphøyd i hva som helst er 1. Altså er grensen 1.»`, navn: "To grenser på én gang", los: [
        D`Sjekk med tall: $n=1000$ gir 2,717. Konklusjonen er altså gal, og vi kan lete etter hvorfor.`,
        D`Resonnementet tar grensen *inni* først og lar eksponenten stå. Men $n$ er den samme begge steder, og begge må bevege seg samtidig.`,
        D`Parentesen er aldri *lik* 1. Den er litt større, og den opphøyes i et tall som vokser. De to virkningene trekker hver sin vei.`,
        D`Grensen er $e$, slik vi så i kapittel 4. Et uttrykk av typen «$1^\infty$» sier like lite som «$\frac{0}{0}$».`] },
      { eks: D`I et forslag til bevis for kjerneregelen står det: $\frac{f(x+h)-f(x)}{h}=\frac{g(u+k)-g(u)}{k}\cdot\frac{k}{h}$, der $k=u(x+h)-u(x)$. «Når $h\to 0$, går også $k\to 0$, og vi får $g'(u)\cdot u'(x)$.» Hvilket hull har beviset?`, navn: "Et hull i et kjent bevis", los: [
        D`Vi deler på $k$. Er $k$ alltid ulik null når $h\neq 0$?`,
        D`Nei. Er for eksempel $u$ konstant i nærheten av $x$, er $k=0$ for alle små $h$. Da er brøken ikke definert.`,
        D`Er $u$ slik at $k\neq 0$ for alle små $h\neq 0$, holder beviset. For funksjonene vi møter i R1, er enten det oppfylt, eller så er tilfellet lett å behandle for seg.`,
        D`Et helt vanntett bevis finnes, men da må brøken skrives om slik at vi aldri deler på $k$. Et ærlig bevis sier fra om hva det forutsetter.`] },
      D`Husk hvordan vi ordla oss i kapittel 5. Der sa vi nettopp at beviset forutsatte at $\Delta u\neq 0$. Det er ikke pinlig å la et hull stå, så lenge du peker på det. Det som er galt, er å late som det ikke er der.

      ### Slik skriver du et bevis andre kan lese
      Begynn med å si hva du forutsetter, og hva du skal vise. Skriv hele setninger mellom formlene: «Siden $f$ er deriverbar, …», «Altså er …». Gi en grunn for hvert steg som ikke er ren regning. Avslutt med å si at du er i mål. Mange setter en liten firkant, □, til slutt.

      En god prøve er å lese beviset høyt for noen andre. Der du får lyst til å si «og så er det jo klart at», mangler det antakelig en linje.

      ### Hva har dette med breen å gjøre?
      En utregning med en modell er også en slutning. *Hvis* veksten alltid er 5,6 % i året, *så* er breen borte før år 2000. Slutningen er vanntett. Likevel tok den feil, for *hvis*-delen var gal. Når noen sier at «matematikken viser» hva som vil skje, kan du spørre: Hva er det matematikken går ut fra?`,
      { snakk: D`Finn en påstand i dagens nyheter som har formen «hvis …, så …», også om ordene ikke står der. Hva er antakelsen, og hvor sikker er den?` }
    ], oppg: [
      { grad: 2, sp: D`Finn feilen: $x^2=x$. Del på $x$. Da er $x=1$, og det er den eneste løsningen.`, svar: D`Delingen på $x$ forutsetter $x\neq 0$. Løsningen $x=0$ ble borte. Riktig: $x(x-1)=0$, så $x=0$ eller $x=1$.` },
      { grad: 3, sp: D`Finn feilen: «$\ln(x^2)=2\ln(x)$. Sett $x=-1$: Venstre side er $\ln(1)=0$. Høyre side er $2\ln(-1)$. Altså er $\ln(-1)=0$, og $e^0=-1$.»`, svar: D`Regelen $\ln(x^2)=2\ln(x)$ gjelder bare for $x>0$. $\ln(-1)$ finnes ikke blant de reelle tallene. For $x\neq 0$ gjelder $\ln(x^2)=2\ln(|x|)$.` },
      { grad: 4, sp: D`En elev skal vise at $f(x)=x^4-4x$ har minste verdi $-3$, og skriver: «$f'(x)=4x^3-4=0$ gir $x=1$, og $f(1)=-3$. Ferdig.» Hva mangler? Fullfør beviset.`, svar: D`Det er ikke vist at $x=1$ er et bunnpunkt, eller at det er det globale. $f'(x)=4(x^3-1)$ er negativ for $x<1$ og positiv for $x>1$. $f$ synker fram til 1 og stiger etterpå, så $f(1)=-3$ er den minste verdien.` },
      { grad: 5, sp: D`Lag et falskt bevis for at $0=1$ som deler på null uten at det synes med en gang. Bytt med en annen elev og finn feilen i hverandres.`, svar: D`Eksempel: La $a=b+1$. Gang med $a-b$: $a^2-ab=ab-b^2+a-b$. Trekk fra $a$: $a^2-ab-a=ab-b^2-b$, altså $a(a-b-1)=b(a-b-1)$. Del på $a-b-1$: $a=b$, så $b+1=b$ og $1=0$. Men $a-b-1=0$.` }
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Test deg selv", km: "KM3110 KM3111 KM3117", inn: [
      D`Mange synes bevisoppgaver er vanskelige fordi de ikke vet hvor de skal begynne. Her er et råd som nesten alltid virker: Skriv ned *definisjonene* av ordene i oppgaven. Står det «deriverbar», skriver du opp grenseverdien. Står det «rasjonalt», skriver du $\frac{m}{n}$. Står det «partall», skriver du $2k$. Plutselig har du noe å regne med.`,
      { tab: [["Oppgaven sier", "Prøv først"], ["«Er det sant at alle …?»", "Let etter et moteksempel i ti minutter"], [D`«Vis at $f(x)\geq g(x)$»`, "Minste verdi til differansen"], ["«Vis at det finnes en …»", "Skjæringssetningen"], ["«Vis at det bare er én …»", "Voksende eller avtakende"], ["«Vis at … er irrasjonalt»", "Selvmotsigelse"], ["«Vis at uttrykket er lik»", "Regn på den styggeste siden"]], t: "Hvor begynner jeg?" },
      { eks: D`Er det sant at når $f$ og $g$ begge er voksende for alle $x$, så er også $f\cdot g$ voksende?`, navn: "Sant eller usant?", los: [
        D`Prøv noe enkelt: $f(x)=x$ og $g(x)=x$. Begge er voksende. Produktet er $x^2$, som synker for $x<0$.`,
        D`Påstanden er gal, og $f(x)=g(x)=x$ er et moteksempel.`,
        D`Hvorfor går det galt? $(fg)'=f'g+fg'$. Er $f'$ og $g'$ positive, blir summen likevel negativ når $f$ og $g$ er negative.`,
        D`Da ser vi også hva som må til: *Er $f$ og $g$ deriverbare med positive deriverte, og begge er positive, så er $f\cdot g$ voksende.* Den påstanden er sann, og linja over er beviset.`] },
      D`Det siste steget er verdt å merke seg. Et moteksempel er ikke slutten på arbeidet. Det forteller hva som manglet, og med riktig forutsetning blir en gal påstand ofte til en sann. Slik blir mange setninger i matematikken til: Noen gjetter, noen finner et moteksempel, og noen reparerer.`,
      { f: F.svg(560, 150, (() => { const st = [["gjett", "bla"], ["prøv å felle den", "oransje"], ["reparer", "lilla"], ["bevis", "gronn"]], w = [96, 178, 112, 96]; let x = 10; return st.map(([t, f], i) => { const s = `<rect x="${x}" y="34" width="${w[i]}" height="50" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(x + w[i] / 2, 65, t, { s: 18 }) + (i ? F.linje(x - 20, 59, x - 2, 59, { b: 2.4, pil: true }) : ""); x += w[i] + 20; return s; }).join("") + `<path d="M372 86C372 128 218 128 218 92" fill="none" stroke="${FARGE.rod}" stroke-width="2.6" stroke-dasharray="6 5"/><path d="M212 99L218 88L224 99" fill="none" stroke="${FARGE.rod}" stroke-width="2.6"/>` + F.tx(296, 143, "ofte flere ganger", { s: 17, f: "rod" }); })(), { alt: "Gjett, prøv å felle påstanden, reparer og bevis", maks: 600 }), t: "Slik arbeider også profesjonelle matematikere." },
      D`### Hvor mye må være med?
      På en eksamen er det sensor som skal overbevises, og sensor kjenner reglene i boka. Du kan derfor bruke dem uten å bevise dem på nytt: derivasjonsreglene, skjæringssetningen, at positiv derivert betyr voksende. Men du må *si* at du bruker dem, og du må vise at forutsetningene er oppfylt. «$f$ er et polynom og derfor kontinuerlig» er én kort setning, og den er ofte forskjellen på et halvt og et helt svar.

      Får du ikke til hele beviset, så skriv det du får til. Har du vist at det finnes *minst* én løsning, men ikke at det bare er én, sier du det. Et ufullstendig bevis med riktig merking er verdt mer enn et tilsynelatende fullstendig bevis med et skjult hull. Det gjelder på eksamen, og det gjelder overalt der noen skal stole på det du har regnet ut.

      Og til slutt: Et eksempel er ikke bortkastet, selv om det ikke er et bevis. Prøv alltid påstanden på et par tall før du begynner. Ser du at $x=2$ gir en gal påstand, sparer du deg for å lete etter et bevis som ikke finnes. Ser du *hvorfor* den stemmer for $x=2$, har du ofte funnet ideen til beviset.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn et moteksempel: «For alle reelle tall $x$ er $x^2\geq x$.» For hvilke $x$ er påstanden gal?`, svar: D`$x=\frac{1}{2}$ gir $\frac{1}{4}<\frac{1}{2}$. Den er gal for $0<x<1$.` },
      { grad: 2, sp: UTEN + D`Vis at uttrykket $(n+1)^2-(n-1)^2$ alltid er delelig med 4 når $n$ er et helt tall.`, svar: D`$(n+1)^2=n^2+2n+1$ og $(n-1)^2=n^2-2n+1$. Differansen er $4n$, som er delelig med 4.` },
      { grad: 2, sp: UTEN + D`Grafen til en tredjegradsfunksjon har to ekstremalpunkter. Følger det at den har tre nullpunkter? Begrunn.`, svar: D`Nei. $f(x)=x^3-3x+5$ har toppunkt $(-1, 7)$ og bunnpunkt $(1, 3)$. Begge ligger over aksen, så den har bare ett nullpunkt.` },
      { grad: 3, sp: UTEN + D`Vis at likningen $\ln(x)=2-x$ har nøyaktig én løsning, og at den ligger mellom 1 og 2.`, svar: D`$f(x)=\ln(x)+x-2$ er kontinuerlig for $x>0$. $f(1)=-1<0$ og $f(2)=\ln(2)>0$. $f'(x)=\frac{1}{x}+1>0$, så det er bare én.` },
      { grad: 4, sp: UTEN + D`Bevis med definisjonen av den deriverte: Er $f(x)=x\cdot g(x)$, der $g$ er kontinuerlig i 0, så er $f'(0)=g(0)$. Hvorfor kan vi ikke bare bruke produktregelen?`, svar: D`$\frac{f(h)-f(0)}{h}=\frac{h\cdot g(h)-0}{h}=g(h)\to g(0)$, siden $g$ er kontinuerlig. Produktregelen krever at $g$ er *deriverbar*, og det har vi ikke fått vite. For eksempel kan $g(x)=|x|$.` },
      { grad: 4, sp: UTEN + D`Bevis at det ikke finnes noe største tall blant tallene som er mindre enn 1.`, svar: D`Anta at $a<1$ er det største. Da er $b=\frac{a+1}{2}$ også mindre enn 1, for $a+1<2$. Men $b>a$, for $a+1>2a$. Det er en selvmotsigelse.` },
      { grad: 5, sp: UTEN + D`Vis at $e^x\geq e\cdot x$ for alle $x$, og finn ut når det er likhet. Sett inn $x=\frac{\pi}{e}$, og bruk det til å lage et nytt og kortere bevis for at $e^\pi>\pi^e$.`, svar: D`$d(x)=e^x-ex$ har $d'(x)=e^x-e$, negativ for $x<1$ og positiv for $x>1$. Minste verdi er $d(1)=0$, med likhet bare for $x=1$. $x=\frac{\pi}{e}\neq 1$ gir $e^{\frac{\pi}{e}}>\pi$. Opphøy begge sider i $e$: $e^\pi>\pi^e$.` }
    ] }
  ],
  sam: [
    D`Ett moteksempel feller en påstand om alle. Mange eksempler beviser den ikke.`,
    D`$A\Rightarrow B$ er det samme som ikke $B\Rightarrow$ ikke $A$, men ikke det samme som $B\Rightarrow A$.`,
    D`Direkte bevis, kontrapositivt bevis og bevis ved selvmotsigelse.`,
    D`Ulikhet: Finn den minste verdien til differansen. Nøyaktig én løsning: minst én og høyst én.`,
    D`Se etter deling på null, snudde piler og regler brukt uten forutsetning.`,
    D`Si hva du forutsetter, hva du skal vise, og hvorfor hvert steg holder.`
  ],
  samf: F.svg(560, 190, (() => { const boks = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(x + w / 2, y + 29, t, { s: 18 }); return boks(40, 14, 150, "A ⇒ B", "gronn") + boks(330, 14, 200, "ikke B ⇒ ikke A", "gronn") + boks(40, 124, 150, "B ⇒ A", "oransje") + F.linje(196, 37, 324, 37, { f: "gronn", b: 2.6, pil: true }) + F.linje(324, 37, 196, 37, { f: "gronn", b: 2.6, pil: true }) + F.tx(260, 26, "samme", { s: 17, f: "gronn" }) + F.linje(115, 66, 115, 118, { f: "oransje", b: 2.4, stiplet: true }) + F.tx(130, 98, "kan være gal", { s: 17, f: "oransje", a: "start" }) + F.tx(430, 82, "kontrapositiv", { s: 16.5, v: 600 }) + F.tx(206, 153, "omvendt", { s: 16.5, v: 600, a: "start" }); })(), { alt: "En påstand, den kontrapositive og den omvendte", maks: 640 })
}
]];
}
