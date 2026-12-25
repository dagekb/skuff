/* Lærebok: Matte 1T, kapittel 5–8. Se matte-1t.js for figurhjelperne. */
{
const { tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-1t"].hj;
BOKER["matte-1t"].mer = [...(BOKER["matte-1t"].mer || []), () => [
{ navn: "Algebra", laer: [
    "Begrunne kvadratsetningene med figur og utregning, og bruke dem begge veier",
    "Faktorisere andregradsuttrykk på en systematisk måte",
    "Lage fullstendige kvadrater, og bruke dem til å finne største og minste verdi",
    "Forklare forskjellen på uttrykk, likning, identitet og funksjon",
    "Forkorte, trekke sammen og løse likninger med rasjonale uttrykk"],
  inn: [D`Velg et tall. Gang det med tallet som er to større, og legg til 1. Med 4 blir det $4\cdot 6+1=25$. Med 9 blir det $9\cdot 11+1=100$. Med 19 blir det $19\cdot 21+1=400$. Svaret er et kvadrattall hver gang. Er det tilfeldig?

  Med algebra kan vi avgjøre det på én linje: $n(n+2)+1=n^2+2n+1=(n+1)^2$. Det gjelder *alle* tall, også de vi aldri får tid til å prøve. Det er det algebra er til: å si noe om uendelig mange tilfeller på en gang. Verktøyene i dette kapitlet brukes i nesten alt som kommer etterpå, så det lønner seg å bli god i dem.`],
  del: [
  { navn: "Kvadratsetningene og faktorisering", ferd: ["m11-kvadratsetninger"], inn: [
      D`Når vi ganger to parenteser, skal hvert ledd i den ene ganges med hvert ledd i den andre. Det kan vi se som et areal. Et rektangel med sidene $a+b$ og $c+d$ består av fire mindre rektangler:`,
      { f: felt([3.6, 2.2], [2, 1.4], ["ac", "bc", "ad", "bd"], { navnB: ["a", "b"], navnH: ["c", "d"], farger: ["bla", "gul", "oransje", "turkis"], k: 38 }), t: D`$(a+b)(c+d)=ac+ad+bc+bd$. Fire ledd, fire rektangler.` },
      D`Noen produkter dukker opp så ofte at det er verdt å kjenne dem utenat. Det gjelder særlig når de to parentesene er nesten like. Er sidene $a+b$ begge to, blir figuren et kvadrat, og de to rektanglene i midten blir like store:`,
      { rad: [
        { f: felt([2.7, 1.2], [2.7, 1.2], ["a²", "ab", "ab", "b²"], { navnB: ["a", "b"], navnH: ["a", "b"], k: 42 }), t: D`$(a+b)^2=a^2+2ab+b^2$` },
        { f: F.svg(210, 214, `<rect x="40" y="28" width="164" height="164" fill="${FARGE.gul}" fill-opacity=".25" stroke="${FARGE.ink}" stroke-width="2.2"/><rect x="40" y="28" width="112" height="112" fill="${FARGE.bla}" fill-opacity=".4" stroke="${FARGE.ink}" stroke-width="2.2"/><rect x="152" y="140" width="52" height="52" fill="${FARGE.turkis}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="2.2"/>` + F.tx(96, 90, "(a − b)²", { s: 18 }) + F.tx(178, 89, "b(a − b)", { s: 11.5 }) + F.tx(178, 171, "b²", { s: 16 }) + F.tx(96, 171, "b(a − b)", { s: 16 }) + F.tx(122, 20, "a", { s: 17, f: "rod" }) + F.tx(28, 116, "a", { s: 17, f: "gronn" }) + F.tx(96, 209, "a − b", { s: 16, f: "rod" }) + F.tx(178, 209, "b", { s: 16, f: "rod" }), { alt: "Kvadrat med side a der to striper med bredde b er tatt bort", maks: 250 }), t: D`$(a-b)^2=a^2-2ab+b^2$` }], t: D`Til høyre er hele kvadratet $a^2$. Vi tar bort to striper med arealet $ab$, én til høyre og én nederst. Da har vi trukket fra hjørnet $b^2$ to ganger, og må legge det til igjen én gang.` },
      D`Den tredje setningen handler om $(a+b)(a-b)$. Ganger vi ut, får vi $a^2-ab+ab-b^2$. De to midterste leddene opphever hverandre, og det blir bare to ledd igjen. Også den kan vi se:`,
      { f: F.svg(460, 200, `<path d="M20 30H170V130H120V180H20Z" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2.2"/><rect x="120" y="130" width="50" height="50" fill="none" stroke="${FARGE.graa}" stroke-width="1.8" stroke-dasharray="5 5"/>` + F.linje(20, 130, 120, 130, { stiplet: true, f: "rod", b: 2.4 }) + F.tx(95, 22, "a", { s: 17, f: "rod" }) + F.tx(12, 106, "a", { s: 17, f: "gronn", a: "end" }) + F.tx(145, 161, "b²", { s: 16, f: "graa" }) + F.tx(184, 161, "b", { s: 16 }) + F.tx(95, 86, "1", { s: 18 }) + F.tx(70, 161, "2", { s: 18 }) + F.linje(204, 100, 236, 100, { pil: true, b: 3, f: "rod" }) + `<rect x="256" y="50" width="150" height="100" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2.2"/><rect x="406" y="50" width="50" height="100" fill="${FARGE.bla}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="2.2"/>` + F.tx(331, 106, "1", { s: 18 }) + F.tx(431, 106, "2", { s: 18 }) + F.tx(331, 42, "a", { s: 17, f: "rod" }) + F.tx(431, 42, "b", { s: 17, f: "rod" }) + F.tx(248, 106, "", { s: 16 }) + F.tx(356, 176, "a + b bortover, a − b oppover", { s: 15 }), { alt: "Et kvadrat uten et hjørne klippes i to og legges sammen til et rektangel", maks: 520 }), t: D`Fra kvadratet $a^2$ er hjørnet $b^2$ klippet bort. Bit 2 dreies en kvart omgang og legges inntil bit 1. Resultatet er et rektangel med sidene $a+b$ og $a-b$, så $a^2-b^2=(a+b)(a-b)$.`, stor: true },
      { regel: D`$$(a+b)^2=a^2+2ab+b^2$$

        $$(a-b)^2=a^2-2ab+b^2$$

        $$(a+b)(a-b)=a^2-b^2$$

        De kalles første og andre kvadratsetning og **konjugatsetningen**.`, navn: "Kvadratsetningene" },
      { feil: D`$(x+5)^2=x^2+25$`, rett: D`De to rektanglene mangler. Riktig svar er $x^2+10x+25$. Prøv med $x=1$: $(1+5)^2=36$, ikke 26.` },
      { eks: D`Gang ut $(3x-4)^2$ og regn ut $103\cdot 97$ i hodet.`, los: [
        D`Her er $a=3x$ og $b=4$. $a^2=(3x)^2=9x^2$, $2ab=2\cdot 3x\cdot 4=24x$ og $b^2=16$. Altså $(3x-4)^2=9x^2-24x+16$.`,
        D`$103\cdot 97=(100+3)(100-3)=100^2-3^2=10\,000-9=9991$.`] },
      D`### Å faktorisere er å gå baklengs
      Å **faktorisere** et uttrykk er å skrive det som et produkt. Hvorfor vil vi det? Fordi et produkt avslører mer. Av $x^2-x-6$ kan vi ikke se stort. Av $(x-3)(x+2)$ ser vi med en gang at uttrykket er null når $x=3$ og $x=-2$. Vi trenger det til å løse likninger, forkorte brøker og avgjøre fortegn.`,
      { regel: D`1. **Felles faktor:** Er det noe som går opp i alle leddene? Sett det utenfor.
        2. **Kvadratsetning:** Er det to ledd, se etter $a^2-b^2$. Er det tre, se etter $a^2\pm 2ab+b^2$.
        3. **Sum og produkt:** For $x^2+bx+c$ leter du etter to tall med sum $b$ og produkt $c$.`, navn: "Rekkefølgen når du faktoriserer" },
      D`Hvorfor virker det tredje punktet? Gang ut $(x+m)(x+n)=x^2+(m+n)x+mn$. Tallet foran $x$ er summen av $m$ og $n$, og konstantleddet er produktet.`,
      { eks: D`Faktoriser $x^2-2x-15$.`, los: [
        D`Ingen felles faktor, og 15 er ikke et kvadrattall. Vi leter etter to tall med **produkt $-15$** og **sum $-2$**.`,
        D`Start med produktet, for der er det få muligheter. Negativt produkt betyr ett positivt og ett negativt tall: $1$ og $-15$, $-1$ og $15$, $3$ og $-5$, $-3$ og $5$.`,
        D`Summen er $-2$ for $3$ og $-5$. Altså $x^2-2x-15=(x+3)(x-5)$.`,
        D`Kontroller ved å gange ut: $x^2-5x+3x-15=x^2-2x-15$.`] },
      { eks: D`Faktoriser $2x^3-18x$ og $5x^2+20x+20$ så mye som mulig.`, los: [
        D`Felles faktor først: $2x^3-18x=2x(x^2-9)$. I parentesen står det $x^2-3^2$, så konjugatsetningen gir $2x(x+3)(x-3)$.`,
        D`I det andre er 5 felles: $5(x^2+4x+4)$. Parentesen er en første kvadratsetning, for $4=2^2$ og $4x=2\cdot x\cdot 2$. Svaret er $5(x+2)^2$.`,
        D`Stopper vi for tidlig, er svaret riktig, men ikke ferdig faktorisert.`] },
      D`Ikke alle uttrykk lar seg faktorisere med hele tall. $x^2+x+1$ kan ikke faktoriseres med reelle tall i det hele tatt. I kapittel 6 får du en metode som avgjør det hver gang, også når tallene ikke er pene.`,
      { tenk: D`Forklar trikset for å kvadrere tall som slutter på 5: $35^2$ er $3\cdot 4=12$ med 25 bak, altså 1225. Skriv tallet som $10n+5$ og gang ut.`, svar: D`$(10n+5)^2=100n^2+100n+25=100\cdot n(n+1)+25$. Det er $n(n+1)$ hundrere, med 25 bak.` }
    ], oppg: [
      { grad: 2, sp: D`Regn ut i hodet ved å bruke kvadratsetningene: $29\cdot 31$ og $102^2$.`, svar: D`$30^2-1=899$ og $10\,000+400+4=10\,404$` },
      { grad: 4, sp: D`Vis at differansen mellom kvadratene av to hele tall som følger etter hverandre, alltid er summen av de to tallene.`, svar: D`$(n+1)^2-n^2=2n+1=n+(n+1)$` },
      { grad: 5, sp: D`Faktoriser $x^4-16$ så mye som mulig med reelle tall.`, svar: D`$(x^2+4)(x^2-4)=(x^2+4)(x+2)(x-2)$. $x^2+4$ er aldri null og kan ikke deles videre.` }
    ] },
  { navn: "Fullstendige kvadrater", ferd: ["m11-fullstendig"], inn: [
      D`Likningen $(x+3)^2=16$ er lett å løse. Et tall som i andre er 16, må være 4 eller $-4$, så $x+3=\pm 4$. Det gir $x=1$ eller $x=-7$. Likningen $x^2+6x-7=0$ ser verre ut, men det er nøyaktig den samme likningen, bare ganget ut. Kunne vi gjort om alle andregradsuttrykk til et kvadrat, ville alle andregradslikninger vært lette. Det kan vi.`,
      { rad: [
        { f: felt([2.6, 1.5], [2.6], ["x²", "6x"], { navnB: ["x", "6"], navnH: ["x"], k: 38, farger: ["bla", "gul"] }), t: D`$x^2+6x$` },
        { f: felt([2.6, .75], [2.6, .75], ["x²", "3x", "3x", ""], { navnB: ["x", "3"], navnH: ["x", "3"], k: 38, stiplet: [3] }), t: "Rektanglet er delt i to, og den ene halvdelen er flyttet ned" }], t: D`Det mangler et hjørne på $3\cdot 3=9$ for at figuren skal bli et helt kvadrat med side $x+3$.` },
      D`Figuren sier at $x^2+6x$ er et kvadrat med side $x+3$ som mangler et hjørne på 9. Med symboler:

      $$x^2+6x=(x+3)^2-9$$

      Tallet 3 er **halvparten av 6**, fordi rektanglet ble delt i to. Tallet 9 er kvadratet av det. Det samme virker for alle tall foran $x$:`,
      { regel: D`$$x^2+px=\left(x+\frac{p}{2}\right)^2-\left(\frac{p}{2}\right)^2$$

        Halver tallet foran $x$, kvadrer det, og trekk det fra igjen.`, navn: "Fullstendig kvadrat" },
      { eks: D`Skriv $x^2-8x+3$ som et fullstendig kvadrat pluss et tall.`, los: [
        D`Halvparten av $-8$ er $-4$, og $(-4)^2=16$. Derfor er $x^2-8x=(x-4)^2-16$.`,
        D`Ta med konstantleddet: $x^2-8x+3=(x-4)^2-16+3=(x-4)^2-13$.`,
        D`Kontroll: $(x-4)^2-13=x^2-8x+16-13=x^2-8x+3$.`] },
      { eks: D`Løs likningen $x^2-8x+3=0$ eksakt.`, los: [
        D`Bruk det vi nettopp fant: $(x-4)^2-13=0$, altså $(x-4)^2=13$.`,
        D`Ta roten på begge sider og husk begge fortegnene: $x-4=\pm\sqrt{13}$.`,
        D`Løsningene er $x=4+\sqrt{13}\approx 7,61$ og $x=4-\sqrt{13}\approx 0,39$. Med metoden «sum og produkt» hadde vi aldri funnet dem, for de er ikke hele tall.`] },
      { feil: D`$(x-4)^2=13$ gir $x=4+\sqrt{13}$.`, rett: D`Den ene løsningen mangler. Både $\sqrt{13}$ og $-\sqrt{13}$ blir 13 når de kvadreres, så det må stå $\pm$.` },
      D`### Største og minste verdi
      Et kvadrat er aldri negativt. Derfor er $(x-4)^2$ minst når det er null, og det skjer når $x=4$. Uttrykket $(x-4)^2-13$ kan altså aldri bli mindre enn $-13$. Uten å tegne vet vi at grafen til $f(x)=x^2-8x+3$ har **bunnpunktet** $(4, -13)$.`,
      { f: graf({ x: [-1, 9], y: [-15, 6], stegY: 5, h: 270, f: [{ f: x => (x - 4) ** 2 - 13, navn: "f", navnX: 7.2, ved: -1 }], punkt: [{ x: 4, y: -13, farge: "rod" }, { x: 4 + Math.sqrt(13), y: 0, farge: "gronn" }, { x: 4 - Math.sqrt(13), y: 0, farge: "gronn" }], linje: [{ x1: 4, y1: -15, x2: 4, y2: 6, farge: "graa", stiplet: true }] }, M => tx(M.X(4) - 8, M.Y(-13) + 5, "(4, −13)", { f: "rod", s: 15.5, a: "end" })), t: D`Bunnpunktet er i $x=4$, midt mellom de to nullpunktene. Avstanden ut til hvert av dem er $\sqrt{13}$.` },
      { eks: D`Skriv $f(x)=2x^2-12x+13$ med et fullstendig kvadrat, og finn bunnpunktet.`, los: [
        D`Regelen krever at tallet foran $x^2$ er 1. Sett 2 utenfor i de to første leddene: $f(x)=2(x^2-6x)+13$.`,
        D`Inni parentesen: $x^2-6x=(x-3)^2-9$. Da er $f(x)=2\left((x-3)^2-9\right)+13$.`,
        D`Gang 2 inn i **begge** leddene: $f(x)=2(x-3)^2-18+13=2(x-3)^2-5$.`,
        D`Den minste verdien er $-5$, og den får vi når $x=3$. Bunnpunktet er $(3, -5)$.`] },
      { eks: D`Du har 40 meter gjerde og skal gjerde inn et rektangel. Hvor stort kan arealet bli?`, los: [
        D`La den ene siden være $x$ meter. To slike sider bruker $2x$ meter, så den andre siden er $\frac{40-2x}{2}=20-x$.`,
        D`Arealet er $A(x)=x(20-x)=-x^2+20x$. Sett $-1$ utenfor: $A(x)=-(x^2-20x)$.`,
        D`Fullstendig kvadrat: $x^2-20x=(x-10)^2-100$. Da er $A(x)=-(x-10)^2+100$.`,
        D`Nå er kvadratet trukket *fra* 100. Det største arealet er 100 m², og det får vi når $x=10$. Rektanglet er da et kvadrat.`,
        D`Vi har samtidig bevist noe mer: Av alle rektangler med samme omkrets er det kvadratet som har størst areal. Tallet 40 kan byttes med et hvilket som helst annet.`] },
      D`Metoden er altså nyttig på to måter. Den **løser likninger**, fordi vi kan ta kvadratroten på begge sider når $x$ bare står ett sted. Og den **finner største og minste verdi**, fordi vi vet at et kvadrat aldri er negativt. I neste kapittel bruker vi den en siste gang, på $ax^2+bx+c$ med bokstaver i stedet for tall. Da får vi en ferdig formel for alle andregradslikninger.`,
      { tenk: D`Vis at $x^2+4x+7$ aldri kan bli null, uansett hvilket tall $x$ er.`, svar: D`$x^2+4x+7=(x+2)^2+3$. Et kvadrat er minst 0, så uttrykket er alltid minst 3.` }
    ], oppg: [
      { grad: 2, sp: D`Tegn en figur som viser at $x^2+10x$ mangler 25 for å bli et fullstendig kvadrat.`, linjer: 5, svar: D`Et kvadrat med side $x$ og to rektangler på $5\cdot x$, ett til høyre og ett under. Hjørnet som mangler, er $5\cdot 5=25$.` },
      { grad: 4, sp: D`Skriv $f(x)=-3x^2+12x-5$ med et fullstendig kvadrat. Hva er den største verdien?`, svar: D`$-3(x^2-4x)-5$ $=-3\left((x-2)^2-4\right)-5$ $=-3(x-2)^2+7$. Største verdi er 7, når $x=2$.` },
      { grad: 5, sp: D`Vis at $a^2+b^2\geq 2ab$ for alle tall $a$ og $b$. Når er de to sidene like?`, svar: D`$a^2+b^2-2ab=(a-b)^2\geq 0$. De er like bare når $a=b$.` }
    ] },
  { navn: "Uttrykk, likning, identitet og funksjon", ferd: ["m11-identitet"], inn: [
      D`Likhetstegnet brukes til flere ting. Sammenlign disse tre linjene:

      $$x^2-9=0\qquad x^2-9=(x+3)(x-3)\qquad f(x)=x^2-9$$

      I den første spør vi *når* noe er likt. I den andre påstår vi at noe *alltid* er likt. I den tredje *bestemmer* vi hva $f$ skal bety. Den som ikke ser forskjellen, vet heller ikke hva som er lov å gjøre. Derfor skal vi gi hver av dem et navn.`,
      { tab: [["Navn", "Eksempel", "Hva er det?", "Hva kan du gjøre?"], ["Uttrykk", D`$x^2-9$`, "Tall og bokstaver satt sammen, uten likhetstegn", "Skrive om, faktorisere, regne ut verdien"], ["Likning", D`$x^2-9=0$`, D`En påstand som er sann for noen $x$`, "Løse den"], ["Identitet", D`$x^2-9=(x+3)(x-3)$`, D`En påstand som er sann for alle $x$`, "Bevise den, og bruke den til å skrive om"], ["Funksjon", D`$f(x)=x^2-9$`, D`En regel som gir én verdi for hver $x$`, "Regne ut verdier, tegne grafen, stille spørsmål"]] },
      D`Et **uttrykk** kan ikke løses, for det påstår ingenting. Det er som ordet «rød bil»: Du kan ikke si at det er sant eller usant. En **likning** er en hel setning: «Bilen er rød.» Den kan være sann i noen tilfeller og usann i andre.

      ### Se forskjellen på en graf
      Tegn venstre og høyre side som hver sin graf. I en likning krysser grafene hverandre i enkelte punkter, og $x$-verdiene der er løsningene. I en identitet er det bare én graf å se, for den ene ligger oppå den andre hele veien.`,
      { rad: [
        { f: graf({ x: [-4, 4], y: [-3, 7], stegY: 2, b: 230, h: 230, f: [{ f: x => x * x - 2 }, { f: x => x }], punkt: [{ x: -1, y: -1, farge: "rod" }, { x: 2, y: 2, farge: "rod" }] }), t: D`Likningen $x^2-2=x$ er sann for $x=-1$ og $x=2$.` },
        { f: graf({ x: [-4, 4], y: [-3, 7], stegY: 2, b: 230, h: 230, f: [{ f: x => (x + 1) ** 2 - 2, farge: "bla" }, { f: x => x * x + 2 * x - 1, farge: "oransje", stiplet: true }] }), t: D`Identiteten $(x+1)^2-2=x^2+2x-1$ er sann overalt.` }] },
      { regel: D`En **identitet** er en likhet som er sann for alle verdier av variablene der begge sidene har mening.

        Du **beviser** en identitet ved å skrive om den ene siden til den blir lik den andre. Du **motbeviser** den med ett eneste tall som ikke passer.`, navn: "Identitet" },
      { eks: D`Undersøk om $(x+2)^2-(x-2)^2=8x$ er en identitet.`, los: [
        D`Prøv et tall først. $x=1$ gir $9-1=8$ til venstre og 8 til høyre. Det stemmer, men ett tall beviser ingenting.`,
        D`Skriv om venstresiden: $x^2+4x+4-(x^2-4x+4)$.`,
        D`Løs opp parentesen: $x^2+4x+4-x^2+4x-4=8x$.`,
        D`Venstresiden ble lik høyresiden uten at vi brukte noen bestemt $x$. Likheten er en identitet.`] },
      { eks: D`Undersøk om $\sqrt{x^2+9}=x+3$ er en identitet.`, los: [
        D`$x=0$ gir $\sqrt{9}=3$ på begge sider. Det ser lovende ut.`,
        D`$x=4$ gir $\sqrt{16+9}=5$ til venstre og 7 til høyre. De er ulike.`,
        D`Ett moteksempel er nok. Dette er en likning, ikke en identitet. ($x=0$ er den eneste løsningen, for $x^2+9=(x+3)^2$ gir $6x=0$.)`] },
      D`### Ukjente tall i en identitet
      Når to andregradsuttrykk er like for *alle* $x$, må tallene foran $x^2$, foran $x$ og konstantleddene være like hver for seg. Ellers ville grafene ikke ligget oppå hverandre. Det gir en nyttig metode.`,
      { eks: D`Finn $a$ og $b$ slik at $x^2+ax+12=(x+3)(x+b)$ er en identitet.`, los: [
        D`Gang ut høyresiden: $(x+3)(x+b)=x^2+(b+3)x+3b$.`,
        D`Konstantleddene må være like: $3b=12$, så $b=4$.`,
        D`Tallene foran $x$ må være like: $a=b+3=7$. Altså er $x^2+7x+12=(x+3)(x+4)$.`] },
      { feil: D`Uttrykket $\frac{x}{2}+\frac{x}{3}$ ganges med 6 og blir $3x+2x=5x$.`, rett: D`I et **uttrykk** er det ingen andre side som kan ganges med det samme. Ganger du med 6, får du noe som er seks ganger så stort. Du må bruke fellesnevner: $\frac{3x}{6}+\frac{2x}{6}=\frac{5x}{6}$. Å gange bort nevnere er bare lov i likninger.` },
      { tenk: D`Er $\frac{x^2-x}{x}=x-1$ en identitet? Hva skjer når $x=0$?`, svar: D`Venstresiden har ikke mening når $x=0$. For alle andre $x$ er de to sidene like. Vi kaller den en identitet, men skriver gjerne $x\neq 0$ ved siden av.` }
    ], oppg: [
      { grad: 2, sp: D`Lag et uttrykk, en likning, en identitet og en funksjon som alle inneholder $2x+6$.`, linjer: 4, svar: D`For eksempel: uttrykk $2x+6$, likning $2x+6=0$, identitet $2x+6=2(x+3)$ og funksjon $f(x)=2x+6$.` },
      { grad: 4, sp: D`Vis at $\left(\frac{a+b}{2}\right)^2-\left(\frac{a-b}{2}\right)^2=ab$ er en identitet.`, svar: D`Venstresiden er $\frac{1}{4}\left(a^2+2ab+b^2\right)$ $-\frac{1}{4}\left(a^2-2ab+b^2\right)$ $=\frac{4ab}{4}=ab$.` },
      { grad: 5, sp: D`Finn $a$, $b$ og $c$ slik at $2x^2-4x+9=a(x-b)^2+c$ for alle $x$.`, svar: D`$a(x-b)^2+c=ax^2-2abx+ab^2+c$. Da er $a=2$, $2ab=4$ gir $b=1$, og $ab^2+c=9$ gir $c=7$.` }
    ] },
  { navn: "Rasjonale uttrykk og likninger", ferd: ["m11-rasjonale"], inn: [
      D`En skoleklasse leier en hytte for 6000 kr, og maten koster 150 kr per person. Prisen per person når $x$ personer er med, er $\frac{6000+150x}{x}$ kroner. Dette er et **rasjonalt uttrykk**: en brøk der teller og nevner er polynomer, altså uttrykk som $6000+150x$ eller $x^2-4$. Regnereglene er de samme som for vanlige brøker. Forskjellen er at nevneren kan bli null uten at det synes.`,
      { regel: D`En brøk kan forkortes med en **faktor** som er felles for *hele* telleren og *hele* nevneren:

        $$\frac{a\cdot c}{b\cdot c}=\frac{a}{b}\qquad(b\neq 0,\ c\neq 0)$$

        Verdier som gjør nevneren null, er **ikke tillatt**. Det gjelder det opprinnelige uttrykket, også etter at det er forkortet.`, navn: "Forkorting" },
      { feil: D`$\frac{x+3}{3}=x$`, rett: D`Her er 3 et **ledd** i telleren, ikke en faktor. Sett inn $x=3$: $\frac{6}{3}=2$, ikke 3. Bare det som er *ganget* med alt det andre, kan strykes.` },
      D`Derfor er rekkefølgen alltid den samme: **Faktoriser først, forkort etterpå.**`,
      { eks: D`Forkort $\frac{x^2-9}{x^2+x-6}$.`, los: [
        D`Faktoriser telleren med konjugatsetningen: $x^2-9=(x+3)(x-3)$.`,
        D`Nevneren: to tall med produkt $-6$ og sum 1 er 3 og $-2$, så $x^2+x-6=(x+3)(x-2)$.`,
        D`$x+3$ er en felles faktor: $\frac{(x+3)(x-3)}{(x+3)(x-2)}=\frac{x-3}{x-2}$.`,
        D`Ikke tillatte verdier er de som gjør den opprinnelige nevneren null: $x\neq -3$ og $x\neq 2$. At $x=-3$ er forbudt, synes ikke i svaret, så vi må si det.`] },
      { f: graf({ x: [-6, 6], y: [-4, 6], stegY: 2, steg: 2, h: 260, f: [{ f: x => x < 1.86 ? (x - 3) / (x - 2) : NaN }, { f: x => x > 2.14 ? (x - 3) / (x - 2) : NaN, farge: "bla" }], linje: [{ x1: 2, y1: -4, x2: 2, y2: 6, farge: "rod", stiplet: true }], punkt: [{ x: -3, y: 1.2, hul: true, farge: "bla" }] }, M => tx(M.X(-3), M.Y(1.2) - 14, "hull i x = −3", { f: "bla", s: 15.5 }) + tx(M.X(2) + 8, M.Y(4.8), "x = 2", { f: "rod", s: 15.5, a: "start" })), t: D`Grafen til $\frac{x^2-9}{x^2+x-6}$. Der en faktor er forkortet bort, er det bare et hull i grafen. Der nevneren blir null uten at det kan forkortes, stikker grafen av mot det uendelige.` },
      D`### Pluss og minus krever fellesnevner
      Vi utvider hver brøk med det den mangler, akkurat som når vi regner ut $\frac{1}{6}+\frac{1}{4}$. For å finne en liten fellesnevner faktoriserer vi nevnerne først.`,
      { eks: D`Trekk sammen $\frac{3}{x}-\frac{6}{x^2+2x}$.`, los: [
        D`Faktoriser den andre nevneren: $x^2+2x=x(x+2)$. Fellesnevneren er $x(x+2)$.`,
        D`Den første brøken mangler $x+2$: $\frac{3(x+2)}{x(x+2)}-\frac{6}{x(x+2)}=\frac{3x+6-6}{x(x+2)}$.`,
        D`Telleren blir $3x$, og da kan vi forkorte: $\frac{3x}{x(x+2)}=\frac{3}{x+2}$, for $x\neq 0$ og $x\neq -2$.`] },
      D`### Rasjonale likninger
      I en likning kan vi gange begge sidene med fellesnevneren, så brøkene forsvinner. Men vi vet at det bare er lov å gange med noe som *ikke er null*. Er $x$ akkurat det tallet som gjør nevneren null, har vi ganget med null uten å vite det. Da kan det dukke opp en falsk løsning. Derfor er kontrollen en del av metoden.`,
      { eks: D`Løs likningen $\frac{x}{x-2}-\frac{8}{x^2-4}=\frac{3}{x+2}$.`, los: [
        D`Nevnerne er $x-2$, $(x+2)(x-2)$ og $x+2$. Fellesnevneren er $(x+2)(x-2)$, og $x$ kan ikke være 2 eller $-2$.`,
        D`Gang hvert ledd med fellesnevneren: $x(x+2)-8=3(x-2)$.`,
        D`Rydd opp: $x^2+2x-8-3x+6=0$, altså $x^2-x-2=0$.`,
        D`Faktoriser: $(x-2)(x+1)=0$, så $x=2$ eller $x=-1$.`,
        D`Kontroll: $x=2$ er ikke tillatt og må strykes. $x=-1$ gir $\frac{-1}{-3}-\frac{8}{-3}=\frac{9}{3}=3$ til venstre og $\frac{3}{1}=3$ til høyre. Den eneste løsningen er $x=-1$.`] },
      { eks: D`En båt går 12 km opp en elv og tilbake. Strømmen er 2 km/h, og hele turen tar 2,5 timer. Hvor fort går båten i stille vann?`, los: [
        D`La farten i stille vann være $x$ km/h. Motstrøms er farten $x-2$, medstrøms $x+2$. Tid er strekning delt på fart: $\frac{12}{x-2}+\frac{12}{x+2}=2,5$.`,
        D`Gang med $(x-2)(x+2)=x^2-4$: $12(x+2)+12(x-2)=2,5(x^2-4)$.`,
        D`Venstresiden blir $24x$, så $2,5x^2-24x-10=0$. Gang med 2: $5x^2-48x-20=0$.`,
        D`Den kan faktoriseres: $(5x+2)(x-10)=0$. Løsningene er $x=10$ og $x=-0,4$. En negativ fart passer ikke.`,
        D`Båten går 10 km/h. Kontroll: $\frac{12}{8}+\frac{12}{12}=1,5+1=2,5$ timer.`] },
      { tenk: D`I hytte-eksemplet er prisen per person $\frac{6000+150x}{x}$. Del opp brøken i to. Hva nærmer prisen seg når det blir svært mange med?`, svar: D`$\frac{6000}{x}+150$. Når $x$ blir stor, blir $\frac{6000}{x}$ nesten null, så prisen nærmer seg 150 kr. Det er maten, som alle må betale.` }
    ], oppg: [
      { grad: 3, sp: D`Forkort $\frac{x^2-4x+4}{2x-4}$ og oppgi verdien som ikke er tillatt.`, svar: D`$\frac{(x-2)^2}{2(x-2)}=\frac{x-2}{2}$, $x\neq 2$` },
      { grad: 4, sp: D`Skriv som én brøk: $\frac{1}{x}-\frac{1}{x+h}$. Hva blir svaret når du deler det på $h$?`, svar: D`$\frac{x+h-x}{x(x+h)}=\frac{h}{x(x+h)}$. Delt på $h$ blir det $\frac{1}{x(x+h)}$.` },
      { grad: 5, sp: D`Løs likningen $\frac{2}{x-1}-\frac{1}{x+1}=\frac{4}{x^2-1}$.`, svar: D`Gang med $(x-1)(x+1)$: $2(x+1)-(x-1)=4$, så $x+3=4$ og $x=1$. Men $x=1$ gjør nevneren null. Likningen har ingen løsning.` }
    ] },
  { navn: "Test deg selv", km: "KM12759 KM12763", inn: [
      D`Algebra er som et instrument. Reglene er få, men det tar tid før de sitter i fingrene. Et godt mål er å se på et uttrykk og kjenne igjen formen før du begynner å regne. Bruk denne lista når du står fast:

      - Står det **pluss eller minus mellom brøker**? Faktoriser nevnerne og finn fellesnevneren.
      - Skal en **brøk forkortes**? Faktoriser teller og nevner hver for seg.
      - Er det to ledd med **minus** mellom, og er begge kvadrater? Konjugatsetningen.
      - Spørres det om **minste eller største verdi**? Fullstendig kvadrat.
      - Skal du **vise** at noe er likt? Begynn med den siden som ser mest innviklet ut, og forenkle den.
      - Er det en **likning med $x$ i nevneren**? Skriv opp de forbudte verdiene med en gang, så du ikke glemmer dem til slutt.`,
      { eks: D`Skriv så enkelt som mulig: $\left(\frac{x}{x-3}-\frac{6x}{x^2-9}\right)\cdot\frac{x^2+6x+9}{x}$`, navn: "Alt på en gang", los: [
        D`Ta parentesen først. $x^2-9=(x+3)(x-3)$ er fellesnevner: $\frac{x(x+3)-6x}{(x+3)(x-3)}=\frac{x^2-3x}{(x+3)(x-3)}$.`,
        D`Telleren kan faktoriseres: $x^2-3x=x(x-3)$. Forkort med $x-3$: $\frac{x}{x+3}$.`,
        D`Den siste telleren er et fullstendig kvadrat: $x^2+6x+9=(x+3)^2$.`,
        D`Gang sammen og forkort: $\frac{x}{x+3}\cdot\frac{(x+3)^2}{x}=x+3$. Uttrykket er definert når $x\neq 0$ og $x\neq\pm 3$.`,
        D`Kontroll med $x=1$: Parentesen er $-\frac{1}{2}-\frac{6}{-8}=\frac{1}{4}$, og $\frac{1}{4}\cdot 16=4$. Svaret $x+3$ gir også 4.`] },
      { eks: D`Vis at produktet av fire hele tall som følger etter hverandre, pluss 1, alltid er et kvadrattall.`, navn: "Et bevis med smart bokstavbruk", los: [
        D`Prøv først: $1\cdot 2\cdot 3\cdot 4+1=25=5^2$ og $2\cdot 3\cdot 4\cdot 5+1=121=11^2$. Påstanden virker rimelig.`,
        D`Kall tallene $n$, $n+1$, $n+2$ og $n+3$. Gang det ytterste paret og det innerste paret hver for seg: $n(n+3)=n^2+3n$ og $(n+1)(n+2)=n^2+3n+2$.`,
        D`De to er nesten like. Kall $n^2+3n$ for $u$. Da er hele uttrykket $u(u+2)+1=u^2+2u+1=(u+1)^2$.`,
        D`Det er kvadratet av det hele tallet $n^2+3n+1$, og påstanden er bevist. Med $n=1$ får vi $1+3+1=5$, som stemmer med det første forsøket.`] },
      { f: felt([2.6, 1], [2.6, 1], ["u²", "u", "u", "1"], { navnB: ["u", "1"], navnH: ["u", "1"], k: 38 }), t: D`$u^2+2u+1$ er et kvadrat med side $u+1$. Det er første kvadratsetning en gang til, nå med $b=1$.` },
      D`Legg merke til hva som gjorde beviset kort: Vi ga et uttrykk som gikk igjen, et nytt navn. Den teknikken heter **substitusjon**, og den er nyttig når et uttrykk virker overveldende. Den dukker opp igjen i kapittel 8, når vi løser likninger som $x^4-5x^2+4=0$.

      Sett alltid inn et tall som kontroll når du har skrevet om et uttrykk. Velg et lite tall som er tillatt, men helst ikke 0 eller 1, for der gir mange feil samme svar som det riktige. Stemmer det for $x=2$, kan du være ganske trygg. Stemmer det ikke, vet du at det er en feil, og ofte finner du den ved å sette det samme tallet inn i hver linje til det slutter å passe.

      Skriv også mellomregningen slik at en annen kan følge den. Ett steg per linje er nok. Den som hopper over tre steg på en gang, sparer ti sekunder og bruker ti minutter på å lete etter fortegnsfeilen. På eksamen får du dessuten uttelling for riktig metode selv om det siste tallet er galt, men bare når metoden synes på arket. Bruk heller litt mer plass enn du tror du trenger.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Gang ut og trekk sammen: $(x-6)^2-(x+2)(x-2)$`, svar: D`$x^2-12x+36-x^2+4=-12x+40$` },
      { grad: 1, sp: UTEN + D`Faktoriser: $x^2+9x+20$`, svar: D`$(x+4)(x+5)$` },
      { grad: 2, sp: UTEN + D`Faktoriser så mye som mulig: $3x^2-12$ og $x^3-10x^2+25x$`, svar: D`$3(x+2)(x-2)$ og $x(x-5)^2$` },
      { grad: 2, sp: UTEN + D`Skriv $x^2+14x+40$ som et fullstendig kvadrat pluss et tall. Hva er den minste verdien?`, svar: D`$(x+7)^2-9$. Minste verdi er $-9$, når $x=-7$.` },
      { grad: 3, sp: UTEN + D`Forkort: $\frac{2x^2-18}{x^2-6x+9}$`, svar: D`$\frac{2(x+3)(x-3)}{(x-3)^2}=\frac{2(x+3)}{x-3}$, $x\neq 3$` },
      { grad: 3, sp: UTEN + D`Trekk sammen: $\frac{x+1}{x-1}-\frac{x-1}{x+1}$`, svar: D`$\frac{(x+1)^2-(x-1)^2}{(x-1)(x+1)}=\frac{4x}{x^2-1}$` },
      { grad: 4, sp: UTEN + D`Løs likningen $\frac{x+4}{x}-\frac{3}{x-1}=1$.`, svar: D`Gang med $x(x-1)$: $(x+4)(x-1)-3x=x^2-x$. Venstresiden er $x^2-4$, så $x=4$. Kontroll: $2-1=1$.` },
      { grad: 4, sp: UTEN + D`$x+\frac{1}{x}=5$. Finn verdien av $x^2+\frac{1}{x^2}$ uten å finne $x$.`, svar: D`Kvadrer begge sider: $x^2+2+\frac{1}{x^2}=25$. Svaret er 23.` },
      { grad: 5, sp: UTEN + D`Et gårdsrom på 200 m² skal ha form som et rektangel. Den ene siden er 10 m lengre enn den andre. Finn sidene ved å lage et fullstendig kvadrat.`, svar: D`$x(x+10)=200$ gir $(x+5)^2=225$ og $x+5=\pm 15$. Bare $x=10$ passer. Sidene er 10 m og 20 m.` },
      { grad: 5, sp: UTEN + abc(D`La $m$ og $n$ være hele tall med $m>n>0$.`, D`Vis at $(m^2-n^2)^2+(2mn)^2=(m^2+n^2)^2$.`, D`Hva har det med rettvinklede trekanter å gjøre? Bruk $m=3$ og $n=2$ som eksempel.`), bred: true, svar: svar(D`Venstresiden: $m^4-2m^2n^2+n^4+4m^2n^2=m^4+2m^2n^2+n^4$, og det er $(m^2+n^2)^2$.`, D`Tallene $m^2-n^2$, $2mn$ og $m^2+n^2$ er sider i en rettvinklet trekant, etter den omvendte Pytagoras' setning. $m=3$, $n=2$ gir 5, 12 og 13.`) }
    ] }
  ],
  sam: [
    D`$(a\pm b)^2=a^2\pm 2ab+b^2$ og $(a+b)(a-b)=a^2-b^2$.`,
    D`Faktorisering: 1) felles faktor, 2) kvadratsetning, 3) to tall med riktig sum og produkt.`,
    D`Fullstendig kvadrat: $x^2+px=\left(x+\frac{p}{2}\right)^2-\left(\frac{p}{2}\right)^2$. Det gir løsninger av andregradslikninger og største eller minste verdi.`,
    D`Et uttrykk skrives om, en likning løses, en identitet bevises, og en funksjon regnes ut.`,
    D`Ett tall som ikke passer, motbeviser en identitet. Mange tall som passer, beviser den ikke.`,
    D`Forkort bare **faktorer**. Skriv opp verdiene som gjør nevneren null, og stryk falske løsninger.`] },
{ navn: "Andregradslikninger og andregradsfunksjoner", laer: [
    "Velge en passende metode for å løse en andregradslikning",
    "Bevise abc-formelen, og bruke tallet under rottegnet til å si hvor mange løsninger det er",
    "Se sammenhengen mellom nullpunkter, symmetrilinje, bunnpunkt og fortegn",
    "Bruke andregradsfunksjoner som modeller"],
  inn: [D`Vannstrålen fra en hageslange, en fotball i lufta og kablene på en hengebro har nesten samme form. Kurven heter **parabel**, og den er grafen til en funksjon der den høyeste potensen er $x^2$. Spør du hvor ballen lander, får du en andregradslikning. Spør du hvor høyt den kom, leter du etter et toppunkt.

  Babylonerne løste slike problemer for nesten 4000 år siden, med oppskrifter skrevet på leirtavler. Metoden deres var å gjøre om et rektangel til et kvadrat. Det er det samme grepet som du brukte i forrige kapittel, og nå skal vi bruke det til å lage én formel som løser alle.`],
  del: [
  { navn: "Andregradslikninger", ferd: ["m11-andregrad"], inn: [
      D`En **andregradslikning** kan skrives $ax^2+bx+c=0$, der $a\neq 0$. Alt skal stå på venstre side, med null til høyre. Da betyr løsningene noe vi kan se: Det er nullpunktene til $f(x)=ax^2+bx+c$, altså stedene der parabelen treffer $x$-aksen.`,
      { rad: [
        { f: graf({ x: [-1, 5], y: [-3, 5], b: 200, h: 200, f: [{ f: x => (x - 2) ** 2 - 2 }], punkt: [{ x: 2 - Math.SQRT2, y: 0, farge: "rod" }, { x: 2 + Math.SQRT2, y: 0, farge: "rod" }] }), t: "To løsninger" },
        { f: graf({ x: [-1, 5], y: [-3, 5], b: 200, h: 200, f: [{ f: x => (x - 2) ** 2 }], punkt: [{ x: 2, y: 0, farge: "rod" }] }), t: "Én løsning" },
        { f: graf({ x: [-1, 5], y: [-3, 5], b: 200, h: 200, f: [{ f: x => (x - 2) ** 2 + 1.5 }] }), t: "Ingen løsning" }], t: D`Parabelen kan krysse $x$-aksen to ganger, så vidt røre den eller bomme helt.` },
      D`### Når et ledd mangler
      Se alltid etter snarveier først. Mangler $x$-leddet, får du $x^2$ alene og tar roten. Mangler konstantleddet, setter du $x$ utenfor en parentes. Da bruker vi en egenskap ved tallet null som er grunnlaget for alt i dette kapitlet:`,
      { regel: D`Et produkt er null **bare når** en av faktorene er null:

        $$A\cdot B=0\quad\Leftrightarrow\quad A=0\ \lor\ B=0$$

        Tegnet $\lor$ betyr «eller».`, navn: "Produktregelen" },
      { eks: D`Løs likningene $3x^2-48=0$ og $2x^2=7x$.`, los: [
        D`Den første mangler $x$-ledd: $3x^2=48$, så $x^2=16$ og $x=\pm 4$.`,
        D`I den andre samler vi på venstre side: $2x^2-7x=0$. Begge leddene har $x$ som faktor: $x(2x-7)=0$.`,
        D`Produktregelen gir $x=0$ eller $2x-7=0$. Løsningene er $x=0\lor x=\frac{7}{2}$.`] },
      { feil: D`$2x^2=7x$ deles med $x$ og gir $2x=7$, altså $x=\frac{7}{2}$.`, rett: D`Løsningen $x=0$ forsvant. Vi kan ikke dele med $x$ uten å vite at $x$ ikke er null, og her kan den være det.` },
      D`Produktregelen er også grunnen til at faktorisering løser likninger. $x^2-2x-15=0$ er det samme som $(x+3)(x-5)=0$, og da er $x=-3$ eller $x=5$. Ser du faktoriseringen med en gang, er dette raskest.

      ### abc-formelen
      Men hva om tallene ikke er pene? Da lager vi et fullstendig kvadrat. I stedet for å gjøre det på nytt hver gang, gjør vi det én gang med bokstaver. Følg med på hvert steg, det er bare algebra fra kapittel 5:`,
      { eks: D`Løs $ax^2+bx+c=0$ når $a\neq 0$.`, navn: "Bevis for abc-formelen", los: [
        D`Flytt $c$ over og del alt på $a$: $x^2+\frac{b}{a}x=-\frac{c}{a}$.`,
        D`Lag et fullstendig kvadrat. Halvparten av $\frac{b}{a}$ er $\frac{b}{2a}$, så vi legger til $\frac{b^2}{4a^2}$ på begge sider: $\left(x+\frac{b}{2a}\right)^2=\frac{b^2}{4a^2}-\frac{c}{a}$.`,
        D`Sett høyresiden på felles brøkstrek: $\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}$.`,
        D`Er $b^2-4ac\geq 0$, kan vi ta roten på begge sider: $x+\frac{b}{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}$. ($\sqrt{4a^2}$ er $2a$ når $a$ er positiv, og $-2a$ når $a$ er negativ. Tegnet $\pm$ dekker begge.)`,
        D`Trekk fra $\frac{b}{2a}$ og sett på felles brøkstrek. Da står formelen der.`] },
      { regel: D`$$ax^2+bx+c=0\quad\Leftrightarrow\quad x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$

        Tallet $b^2-4ac$ under rottegnet kalles **diskriminanten**. Er det **positivt**, finnes det to løsninger. Er det **null**, er det én. Er det **negativt**, finnes det ingen.`, navn: "abc-formelen" },
      { eks: D`Løs likningen $2x^2-3x=5$.`, los: [
        D`Få null på høyre side først: $2x^2-3x-5=0$. Da er $a=2$, $b=-3$ og $c=-5$.`,
        D`Regn ut tallet under roten for seg: $b^2-4ac=(-3)^2-4\cdot 2\cdot(-5)=9+40=49$. Det er positivt, så det blir to løsninger.`,
        D`Sett inn: $x=\frac{-(-3)\pm\sqrt{49}}{2\cdot 2}=\frac{3\pm 7}{4}$.`,
        D`$x=\frac{10}{4}=\frac{5}{2}$ eller $x=\frac{-4}{4}=-1$. Kontroll: $2\cdot(-1)^2-3\cdot(-1)=2+3=5$.`] },
      { eks: D`Løs likningen $x^2-6x+7=0$ eksakt.`, los: [
        D`Ingen hele tall har sum $-6$ og produkt 7, så vi bruker formelen: $x=\frac{6\pm\sqrt{36-28}}{2}=\frac{6\pm\sqrt{8}}{2}$.`,
        D`$\sqrt{8}=2\sqrt{2}$, og da kan vi forkorte: $\frac{6\pm 2\sqrt{2}}{2}=3\pm\sqrt{2}$.`,
        D`$x=3+\sqrt{2}\approx 4,41$ eller $x=3-\sqrt{2}\approx 1,59$. Summen av dem er 6 og produktet er $9-2=7$, som ventet.`] },
      { eks: D`For hvilke verdier av $k$ har likningen $x^2+kx+9=0$ nøyaktig én løsning?`, los: [
        D`Det skjer når diskriminanten er null: $k^2-4\cdot 1\cdot 9=0$.`,
        D`$k^2=36$ gir $k=6$ eller $k=-6$.`,
        D`Kontroll: $x^2+6x+9=(x+3)^2$ og $x^2-6x+9=(x-3)^2$. Én løsning betyr altså at venstresiden er et fullstendig kvadrat.`] },
      D`### Med digitale verktøy
      I et CAS-program (kort for det engelske {en:Computer Algebra System}) løser du likningen med én kommando. Du kan også skrive et program som bruker formelen. Da må du selv ta hånd om de tre tilfellene, og det er god trening.`,
      { f: kode(["from math import sqrt", "", "a, b, c = 2, -3, -5", "d = b**2 - 4*a*c", "", "if d > 0:", "    print((-b - sqrt(d))/(2*a), (-b + sqrt(d))/(2*a))", "elif d == 0:", "    print(-b/(2*a))", "else:", "    print(\"Ingen løsning\")"], { ut: ["-1.0 2.5"] }), t: "Et program som løser andregradslikninger" },
      D`Linje 1 henter kvadratroten, som ligger i en samling som heter **math**. Linje 3 gir tre variabler verdi på en gang. **if**, **elif** og **else** betyr «hvis», «ellers hvis» og «ellers», og bare én av de tre grenene kjøres. Legg merke til dobbelt likhetstegn i linje 8: Ett likhetstegn *gir* en verdi, to likhetstegn *spør* om noe er likt. Parentesene i linje 7 må være med, ellers deler programmet bare på 2 og ganger med $a$ etterpå.`,
      { tenk: D`Hvorfor kan du se uten å regne at $5x^2+3x-8=0$ har to løsninger?`, svar: D`$a$ og $c$ har motsatt fortegn. Da er $-4ac$ positivt, og $b^2-4ac$ blir positivt uansett hva $b$ er. (Løsningene er $1$ og $-\frac{8}{5}$.)` }
    ], oppg: [
      { grad: 3, sp: D`La $x_1$ og $x_2$ være løsningene av $x^2+bx+c=0$. Bruk $(x-x_1)(x-x_2)$ til å vise at $x_1+x_2=-b$ og $x_1\cdot x_2=c$.`, svar: D`$(x-x_1)(x-x_2)=x^2-(x_1+x_2)x+x_1x_2$. Sammenlikner vi med $x^2+bx+c$, må $b=-(x_1+x_2)$ og $c=x_1x_2$.` },
      { grad: 4, sp: D`Et rektangel med sidene 1 og $x$ ($x>1$) har denne egenskapen: Klipper du bort et kvadrat med side 1, har resten samme form som hele rektanglet. Finn $x$ eksakt.`, svar: D`$\frac{x}{1}=\frac{1}{x-1}$ gir $x^2-x-1=0$. $x=\frac{1+\sqrt{5}}{2}\approx 1,618$. Tallet kalles det gylne snitt.` },
      { grad: 5, sp: D`Vis at likningen $x^2+(m+1)x+m=0$ har løsninger for alle verdier av $m$.`, svar: D`Diskriminanten er $(m+1)^2-4m=m^2-2m+1=(m-1)^2$, og den er aldri negativ. Løsningene er $-1$ og $-m$.` }
    ] },
  { navn: "Likning, ulikhet og parabel", ferd: ["m11-andregrad-graf"], inn: [
      D`En parabel er en av de mest «lesbare» kurvene som finnes. Kjenner du tre ting ved den, kjenner du alt. Og de tre tingene kan du lese rett ut av funksjonsuttrykket, bare du skriver det på riktig form.`,
      { tab: [["Form", "Eksempel", "Det du ser med en gang"], ["Utgangspunktet", D`$f(x)=x^2-2x-3$`, D`Skjæringen med $y$-aksen: $-3$`], ["Faktorisert", D`$f(x)=(x+1)(x-3)$`, D`Nullpunktene: $-1$ og $3$`], ["Fullstendig kvadrat", D`$f(x)=(x-1)^2-4$`, D`Bunnpunktet: $(1, -4)$`]], t: "Den samme funksjonen på tre måter. Kvadratsetningene er veien mellom dem." },
      { f: graf({ x: [-3, 5], y: [-5, 6], h: 290, f: [{ f: x => x * x - 2 * x - 3, navn: "f", navnX: 3.9, ved: -1 }], linje: [{ x1: 1, y1: -5, x2: 1, y2: 6, farge: "graa", stiplet: true }], punkt: [{ x: -1, y: 0, farge: "gronn" }, { x: 3, y: 0, farge: "gronn" }, { x: 1, y: -4, farge: "rod" }, { x: 0, y: -3, farge: "oransje" }] }, M => tx(M.X(1) + 8, M.Y(5.2), "x = 1", { f: "graa", s: 15, a: "start" }) + tx(M.X(1) + 10, M.Y(-4) + 22, "(1, −4)", { f: "rod", s: 15.5, a: "start" })), t: D`$f(x)=x^2-2x-3$. Symmetrilinja ligger midt mellom nullpunktene, og bunnpunktet ligger på den.` },
      D`### Hva abc-formelen egentlig sier
      Del formelen i to, så får den en geometrisk betydning:

      $$x=-\frac{b}{2a}\pm\frac{\sqrt{b^2-4ac}}{2a}$$

      Begge nullpunktene ligger like langt fra tallet $-\frac{b}{2a}$, ett på hver side. Altså er $x=-\frac{b}{2a}$ **symmetrilinja**. Der finner vi også topp- eller bunnpunktet, og det gjelder selv om det ikke er noen nullpunkter.`,
      { regel: D`Grafen til $f(x)=ax^2+bx+c$ er en parabel med symmetrilinje

        $$x=-\frac{b}{2a}$$

        Er $a>0$, vender den hule siden opp, og det er et **bunnpunkt**. Er $a<0$, er det et **toppunkt**. Jo større tallverdi $a$ har, desto smalere er parabelen.

        Er $x_1$ og $x_2$ nullpunktene, er $f(x)=a(x-x_1)(x-x_2)$.`, navn: "Parabelen" },
      { f: graf({ x: [-4, 4], y: [-4, 6], h: 250, stegY: 2, f: [{ f: x => 2 * x * x, navn: "2x²", navnX: 1.55, ved: -1 }, { f: x => x * x, navn: "x²", navnX: -2.1, ved: 1 }, { f: x => .25 * x * x, navn: "¼x²", navnX: 3.2, ved: -1 }, { f: x => -.5 * x * x, navn: "−½x²", navnX: 2.4, ved: 1, farge: "rod" }] }), t: D`Tallet foran $x^2$ bestemmer om parabelen er smal eller vid, og hvilken vei den snur.` },
      { eks: D`Finn toppunktet, nullpunktene og verdimengden til $f(x)=-2x^2+4x+6$.`, los: [
        D`$a=-2$ er negativ, så grafen har et toppunkt. Symmetrilinja er $x=-\frac{4}{2\cdot(-2)}=1$.`,
        D`$f(1)=-2+4+6=8$. Toppunktet er $(1, 8)$.`,
        D`Nullpunkter: $-2x^2+4x+6=0$. Del på $-2$: $x^2-2x-3=0$, altså $(x+1)(x-3)=0$ og $x=-1\lor x=3$. De ligger like langt fra 1, som de skal.`,
        D`Ingen verdi er større enn 8, så $V_f=\langle\leftarrow, 8]$.`] },
      { eks: D`En parabel har nullpunktene $-2$ og $4$, og den går gjennom $(1, 18)$. Finn funksjonsuttrykket.`, los: [
        D`Kjente nullpunkter gir formen $f(x)=a(x+2)(x-4)$. Bare $a$ er ukjent.`,
        D`Sett inn punktet: $f(1)=a\cdot 3\cdot(-3)=-9a$. Dette skal være 18, så $a=-2$.`,
        D`$f(x)=-2(x+2)(x-4)=-2x^2+4x+16$. Siden $x=1$ er midt mellom nullpunktene, er $(1, 18)$ toppunktet.`] },
      D`### Fra likning til ulikhet
      Likningen $x^2-2x-3=0$ spør hvor grafen *treffer* $x$-aksen. Ulikheten $x^2-2x-3<0$ spør hvor grafen ligger *under* den. Har du løst likningen, gjenstår bare å se på formen: En parabel med $a>0$ ligger under aksen mellom nullpunktene og over aksen utenfor. En skisse med nullpunktene og riktig form er nok. Du trenger verken bunnpunkt eller nøyaktig målestokk for å svare.

      Er $a<0$, er det omvendt. Mange foretrekker da å gange ulikheten med $-1$ først, så parabelen vender opp som de er vant til. Husk at tegnet må snus når du gjør det.`,
      { f: graf({ x: [-3, 5], y: [-5, 6], h: 250, f: [{ f: x => x * x - 2 * x - 3, fra: -3, til: -1, farge: "gronn" }, { f: x => x * x - 2 * x - 3, fra: -1, til: 3, farge: "rod" }, { f: x => x * x - 2 * x - 3, fra: 3, til: 5, farge: "gronn" }], punkt: [{ x: -1, y: 0, hul: true, farge: "ink" }, { x: 3, y: 0, hul: true, farge: "ink" }] }, M => tx(M.X(1), M.Y(-1.6), "f(x) < 0", { f: "rod", s: 16 }) + tx(M.X(4) + 22, M.Y(2.6), "f(x) > 0", { f: "gronn", s: 16 }) + tx(M.X(-2.2) - 20, M.Y(2.6), "f(x) > 0", { f: "gronn", s: 16 })), t: D`$x^2-2x-3<0$ når $-1<x<3$, og $x^2-2x-3>0$ når $x<-1$ eller $x>3$.` },
      { feil: D`$x^2<9$ gir $x<3$.`, rett: D`Prøv $x=-5$: $25<9$ er usant. Tenk på grafen til $x^2-9$. Den ligger under aksen bare mellom nullpunktene, så svaret er $-3<x<3$.` },
      { eks: D`En ball kastes, og høyden etter $t$ sekunder er $h(t)=-5t^2+20t+1$ meter. Når er ballen høyere enn 16 meter?`, los: [
        D`Vi skal løse $-5t^2+20t+1>16$. Samle alt på venstre side: $-5t^2+20t-15>0$.`,
        D`Del på $-5$. Da må tegnet snus: $t^2-4t+3<0$.`,
        D`Nullpunktene er $t=1$ og $t=3$. Parabelen $t^2-4t+3$ vender opp og er negativ mellom dem.`,
        D`Ballen er høyere enn 16 meter fra 1 til 3 sekunder, altså i 2 sekunder. Toppunktet er i $t=2$, der $h(2)=21$ meter.`] },
      { tenk: D`Hva kan du si om fortegnet til $f(x)=x^2+4x+5$ uten å tegne?`, svar: D`Diskriminanten er $16-20=-4$, så det er ingen nullpunkter. $a>0$, så hele grafen ligger over $x$-aksen. $f(x)$ er alltid positiv.` }
    ], oppg: [
      { grad: 3, sp: D`Løs ulikheten $x^2+2x\geq 8$.`, svar: D`$(x+4)(x-2)\geq 0$ gir $x\leq -4$ eller $x\geq 2$.` },
      { grad: 4, sp: D`En bro har form som en parabel. Den er 40 m lang mellom festene, og midten henger 8 m lavere enn dem. Sett bunnpunktet i origo og finn funksjonen. Hvor høyt over bunnpunktet er kabelen 10 m fra midten?`, svar: D`$f(x)=ax^2$ og $f(20)=8$ gir $a=\frac{8}{400}=0,02$. $f(10)=0,02\cdot 100=2$ m.` },
      { grad: 5, sp: D`For hvilke verdier av $k$ ligger hele grafen til $f(x)=x^2+kx+k$ over $x$-aksen?`, svar: D`Vi må ha $k^2-4k<0$, altså $k(k-4)<0$. Det gir $0<k<4$.` }
    ] },
  { navn: "Test deg selv", km: "KM12759 KM12755", inn: [
      D`Alt i dette kapitlet handler om den samme figuren, sett fra ulike kanter. Når du får en oppgave, bør du derfor alltid lage en rask skisse: Vender parabelen opp eller ned? Hvor omtrent er nullpunktene? Skissen trenger ikke være nøyaktig. Den skal bare hindre deg i å svare noe som er umulig.

      ### Hvilken metode?`,
      { tab: [["Likningen", "Metode", "Fordi"], [D`$5x^2-20=0$`, "Ta roten", D`Det er ikke noe $x$-ledd`], [D`$5x^2-20x=0$`, D`Sett $x$ utenfor`, "Det er ikke noe konstantledd"], [D`$x^2-9x+20=0$`, "Sum og produkt", "Små hele tall"], [D`$(x-3)^2=5$`, "Ta roten", "Kvadratet er alt fullstendig"], [D`$3x^2-7x+1=0$`, "abc-formelen", "Den virker alltid"]], t: D`abc-formelen virker for alle fem, men den er sjelden raskest.` },
      { eks: D`Stopplengden til en bil består av to deler: strekningen bilen kjører før sjåføren reagerer, og bremselengden. Med ett sekunds reaksjonstid på tørr asfalt er stopplengden omtrent $s(v)=v+\frac{v^2}{15,7}$ meter når farten er $v$ m/s. Hvor fort kan du kjøre når du skal kunne stoppe på 45 meter?`, navn: "En modell fra trafikken", los: [
        D`Sett $s(v)=45$: $v+\frac{v^2}{15,7}=45$. Gang med 15,7 og samle: $v^2+15,7v-706,5=0$.`,
        D`abc-formelen: $v=\frac{-15,7\pm\sqrt{15,7^2+4\cdot 706,5}}{2}\approx\frac{-15,7\pm 55,4}{2}$.`,
        D`Den positive løsningen er $v\approx 19,86$ m/s. Den negative har ingen mening her.`,
        D`$19,86\cdot 3,6\approx 71,5$ km/h. I 80 km/h trenger du omtrent 54 meter.`,
        D`Modellen bygger på en friksjon på 0,8, som er vanlig for gode dekk på tørr vei. På våt vei er bremselengden mye lengre, og på is mangedobles den. Da er ikke modellen gyldig.`] },
      { f: graf({ x: [0, 35], y: [0, 110], steg: 5, stegY: 20, h: 250, xnavn: "m/s", ynavn: "m", f: [{ f: v => v + v * v / 15.7, navn: "stopplengde", navnX: 25, ved: 1 }, { f: v => v, navn: "reaksjon", navnX: 29, ved: -1, stiplet: true }], punkt: [{ x: 19.86, y: 45, farge: "rod" }] }, M => tx(M.X(19.86) + 12, M.Y(45) + 16, "(19,9; 45)", { f: "rod", s: 15, a: "start" })), t: D`Stopplengden øker raskere og raskere. Dobler du farten, blir reaksjonsdelen dobbelt så lang, men bremselengden fire ganger så lang.` },
      { eks: D`Funksjonen $f(x)=x^2-2px+4$ er gitt. For hvilke $p$ har $f$ to nullpunkter? Hvor er bunnpunktet, uttrykt ved $p$?`, navn: "Når det er en bokstav til", los: [
        D`To nullpunkter krever positiv diskriminant: $(-2p)^2-4\cdot 1\cdot 4>0$, altså $4p^2>16$ og $p^2>4$.`,
        D`Det er en andregradsulikhet i $p$. $p^2-4>0$ utenfor nullpunktene, så $p<-2$ eller $p>2$.`,
        D`Symmetrilinja er $x=-\frac{-2p}{2}=p$, og $f(p)=p^2-2p^2+4=4-p^2$. Bunnpunktet er $(p, 4-p^2)$.`,
        D`Kontroll: Når $p=\pm 2$, er bunnpunktet på $x$-aksen. Det er grensen mellom to og ingen nullpunkter, akkurat som vi fant.`] },
      D`Det siste eksemplet viser en type oppgave som er vanlig på eksamen: En av bokstavene er en **parameter**. Den er et fast tall vi ikke har bestemt ennå. Behandle parameteren som et tall når du løser med hensyn på $x$, og spør til slutt hvilke verdier som gir det du vil ha.

      Tenk også over hva svaret betyr. En lengde kan ikke være negativ, og en ball kan ikke være under bakken. Likningen vet ikke det. Den gir deg begge løsningene, og det er du som må velge. Skriv alltid en kort begrunnelse når du forkaster en løsning, for eksempel «$x=-3$ passer ikke, fordi $x$ er en lengde».

      Det motsatte skjer også: Noen forkaster en løsning bare fordi den er negativ. Er $x$ en temperatur, en posisjon på en tallinje eller bare et tall, kan den godt være mindre enn null. Spør hva bokstaven står for før du stryker noe. Har oppgaven ingen sammenheng med virkeligheten, skal begge løsningene alltid med.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Løs likningene $x^2-7x+12=0$ og $4x^2=9$.`, svar: D`$(x-3)(x-4)=0$ gir $x=3\lor x=4$. $x^2=\frac{9}{4}$ gir $x=\pm\frac{3}{2}$.` },
      { grad: 1, sp: UTEN + D`Finn symmetrilinja og bunnpunktet til $f(x)=x^2+6x+4$.`, svar: D`$x=-3$, og $f(-3)=9-18+4=-5$. Bunnpunktet er $(-3, -5)$.` },
      { grad: 2, sp: UTEN + D`Løs likningen $3x^2+2x-8=0$.`, svar: D`$x=\frac{-2\pm\sqrt{4+96}}{6}=\frac{-2\pm 10}{6}$, så $x=\frac{4}{3}\lor x=-2$.` },
      { grad: 2, sp: UTEN + D`Løs ulikheten $x^2-5x<0$.`, svar: D`$x(x-5)<0$ mellom nullpunktene: $0<x<5$.` },
      { grad: 3, sp: UTEN + D`Løs likningen $\frac{x+3}{x}=\frac{x}{x-2}$, og kontroller svaret.`, svar: D`$(x+3)(x-2)=x^2$ gir $x^2+x-6=x^2$, så $x=6$. Kontroll: $\frac{9}{6}=\frac{6}{4}$.` },
      { grad: 3, sp: UTEN + D`En parabel har bunnpunktet $(2, -3)$ og går gjennom $(0, 5)$. Finn funksjonsuttrykket.`, svar: D`$f(x)=a(x-2)^2-3$ og $f(0)=4a-3=5$ gir $a=2$. $f(x)=2(x-2)^2-3=2x^2-8x+5$.` },
      { grad: 4, sp: MED + D`Billettprisen til en revy er 120 kr, og da kommer 300 personer. For hver krone prisen økes, kommer det 2 færre. Hvilken pris gir størst inntekt, og hvor stor er den?`, svar: D`Øker prisen $x$ kr, er inntekten $I(x)=(120+x)(300-2x)$. Nullpunktene er $-120$ og $150$, og symmetrilinja er $x=15$. Prisen bør være 135 kr. Inntekten er $135\cdot 270=36\,450$ kr.` },
      { grad: 4, sp: UTEN + D`Hypotenusen i en rettvinklet trekant er 2 cm lengre enn den lengste kateten, som igjen er 2 cm lengre enn den korteste. Finn sidene.`, svar: D`La den lengste kateten være $x$: $(x-2)^2+x^2=(x+2)^2$ gir $x^2-8x=0$. $x=0$ passer ikke, så $x=8$. Sidene er 6, 8 og 10 cm.` },
      { grad: 5, sp: UTEN + D`Linja $y=2x+k$ er tangent til parabelen $y=x^2$, det vil si at de har nøyaktig ett felles punkt. Finn $k$ og punktet.`, svar: D`$x^2-2x-k=0$ skal ha én løsning: $4+4k=0$ gir $k=-1$. Da er $(x-1)^2=0$, og punktet er $(1, 1)$.` },
      { grad: 5, sp: UTEN + abc(D`La $f(x)=ax^2+bx+c$ med $a>0$.`, D`Vis at den minste verdien er $c-\frac{b^2}{4a}$.`, D`Bruk dette til å forklare at $f$ har to nullpunkter bare når $b^2-4ac>0$.`), svar: svar(D`$f\left(-\frac{b}{2a}\right)=\frac{b^2}{4a}-\frac{b^2}{2a}+c$ $=c-\frac{b^2}{4a}$`, D`Grafen vender opp. Den krysser $x$-aksen to ganger bare når bunnpunktet er under aksen: $c-\frac{b^2}{4a}<0$. Gang med $4a>0$: $4ac-b^2<0$, altså $b^2-4ac>0$.`) }
    ] }
  ],
  sam: [
    D`Et produkt er null bare når en av faktorene er null. Del aldri på $x$, for da kan du miste løsningen $x=0$.`,
    D`abc-formelen: $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. Den kommer av å lage et fullstendig kvadrat.`,
    D`$b^2-4ac$ positivt gir to løsninger, null gir én, negativt gir ingen.`,
    D`Symmetrilinja er $x=-\frac{b}{2a}$. Der ligger topp- eller bunnpunktet, midt mellom nullpunktene.`,
    D`Faktorisert form viser nullpunktene, fullstendig kvadrat viser bunnpunktet eller toppunktet.`,
    D`En andregradsulikhet løses ved å finne nullpunktene og se på formen til parabelen.`] },
{ navn: "Likningssett og ulikheter", laer: [
    "Løse likningssett grafisk, ved innsetting og ved addisjon",
    "Løse likningssett der den ene likningen er av andre grad",
    "Forklare hvorfor ulikhetstegnet snus når vi ganger med et negativt tall",
    "Bruke fortegnslinje på produkter og brøker"],
  inn: [D`Til nå har vi stort sett hatt én ukjent og ett likhetstegn. Virkeligheten er ofte rikere. Et kafébesøk har to priser vi ikke kjenner. En bedrift vil ikke vite når overskuddet er *nøyaktig* null, men når det er *større* enn null. Da trenger vi likningssett og ulikheter.

  Begge deler handler om å oversette til noe vi kan fra før. Et likningssett med to ukjente gjøres om til én likning med én ukjent. En ulikhet gjøres om til et spørsmål om fortegn.`],
  del: [
  { navn: "Likningssett", ferd: ["m11-likningssett"], inn: [
      D`To kaffe og én bolle koster 125 kr. Én kaffe og to boller koster 115 kr. Hva koster en kaffe? Den første opplysningen er ikke nok: Kaffen kan koste 50 og bollen 25, eller 45 og 35. Det finnes uendelig mange par som passer. Men bare *ett* par passer med begge opplysningene.

      La kaffen koste $x$ kr og bollen $y$ kr. Vi har et **likningssett**:

      $$\cases{2x+y=125 \\ x+2y=115}$$

      Løsningen er et tallpar $(x, y)$ som gjør **begge** likningene sanne samtidig.`,
      { f: graf({ x: [0, 80], y: [0, 130], steg: 10, stegY: 25, h: 270, xnavn: "x", ynavn: "y", f: [{ f: x => 125 - 2 * x, fra: 0, til: 62.5, navn: "2x + y = 125", navnX: 19, ved: 1 }, { f: x => (115 - x) / 2, navn: "x + 2y = 115", navnX: 66, ved: 1 }], punkt: [{ x: 45, y: 35, farge: "rod" }] }, M => tx(M.X(45) - 12, M.Y(35) + 20, "(45, 35)", { f: "rod", s: 16, a: "end" })), t: D`Hver likning er en linje: alle parene som passer med den. Bare skjæringspunktet ligger på begge. Kaffen koster 45 kr og bollen 35 kr.` },
      D`Grafen viser hva som foregår, men den er sjelden nøyaktig nok. Derfor har vi to regnemetoder. Begge har samme mål: å bli kvitt den ene ukjente.`,
      { regel: D`**Innsettingsmetoden:** Finn et uttrykk for den ene ukjente i den ene likningen, og sett det inn i den andre.

        **Addisjonsmetoden:** Gang likningene med tall slik at den ene ukjente får motsatte tall foran seg. Legg likningene sammen, så faller den bort.`, navn: "To metoder" },
      { eks: D`Løs likningssettet over med innsettingsmetoden.`, los: [
        D`Den første likningen er enklest å løse for $y$: $y=125-2x$.`,
        D`Sett hele uttrykket inn for $y$ i den **andre** likningen, med parentes: $x+2(125-2x)=115$.`,
        D`Nå er det én ukjent: $x+250-4x=115$, så $-3x=-135$ og $x=45$.`,
        D`Finn $y$ fra uttrykket i det første steget: $y=125-2\cdot 45=35$.`,
        D`Kontroller i begge: $2\cdot 45+35=125$ og $45+2\cdot 35=115$.`] },
      { eks: D`Løs likningssettet $3x+2y=4$ og $5x-3y=13$ med addisjonsmetoden.`, los: [
        D`Vi vil ha motsatte tall foran $y$. Gang den første med 3 og den andre med 2: $9x+6y=12$ og $10x-6y=26$.`,
        D`Legg sammen, venstre side for seg og høyre for seg: $19x=38$, så $x=2$. Det er lov, fordi vi legger til like mye på begge sider.`,
        D`Sett inn i en av de opprinnelige: $3\cdot 2+2y=4$ gir $y=-1$.`,
        D`Løsningen er $x=2\land y=-1$. Tegnet $\land$ betyr «og». Kontroll i den andre: $5\cdot 2-3\cdot(-1)=13$.`] },
      { feil: D`$x=2$, altså er oppgaven løst.`, rett: D`Løsningen på et likningssett er et **par**. Uten $y$ er svaret halvt.` },
      D`Som for vanlige likninger er det tre muligheter når begge likningene er rette linjer. Krysser linjene, er det én løsning. Er de parallelle, er det ingen, og regningen ender med noe umulig, som $0=5$. Er de samme linje, er det uendelig mange, og regningen ender med $0=0$.

      ### Når den ene grafen er en parabel
      Er den ene likningen av andre grad, bruker vi **innsetting**. Da får vi en andregradslikning, og den kan ha to, én eller ingen løsninger. Det er akkurat like mange ganger som en linje kan treffe en parabel.`,
      { eks: D`Finn skjæringspunktene mellom $y=x^2-4x+1$ og $y=x-3$ ved regning.`, los: [
        D`I et skjæringspunkt har de to grafene samme $y$. Sett uttrykkene lik hverandre: $x^2-4x+1=x-3$.`,
        D`Samle på én side: $x^2-5x+4=0$, altså $(x-1)(x-4)=0$.`,
        D`$x=1$ gir $y=1-3=-2$. $x=4$ gir $y=4-3=1$.`,
        D`Skjæringspunktene er $(1, -2)$ og $(4, 1)$. Bruk alltid den enkleste likningen, her linja, når du finner $y$. Kontroller gjerne med den andre: $4^2-4\cdot 4+1=1$.`] },
      { f: graf({ x: [-1, 6], y: [-5, 5], h: 260, f: [{ f: x => x * x - 4 * x + 1, navn: "y = x² − 4x + 1", navnX: 3.2, ved: -1 }, { f: x => x - 3, navn: "y = x − 3", navnX: 2.2, ved: 1 }], punkt: [{ x: 1, y: -2, farge: "rod" }, { x: 4, y: 1, farge: "rod" }] }), t: "En linje og en parabel med to skjæringspunkter" },
      { eks: D`Et rektangel har omkretsen 34 cm og diagonalen 13 cm. Finn sidene.`, los: [
        D`La sidene være $x$ og $y$. Omkretsen gir $2x+2y=34$, altså $y=17-x$. Pytagoras gir $x^2+y^2=169$.`,
        D`Sett inn med parentes: $x^2+(17-x)^2=169$.`,
        D`Gang ut: $2x^2-34x+289=169$, så $2x^2-34x+120=0$ og $x^2-17x+60=0$.`,
        D`To tall med sum 17 og produkt 60 er 5 og 12. $x=5$ gir $y=12$, og $x=12$ gir $y=5$. Det er det samme rektanglet: Sidene er 5 cm og 12 cm.`] },
      { tenk: D`Et likningssett har likningene $y=2x+1$ og $y=2x+k$. For hvilke verdier av $k$ har det ingen løsning? Finnes det en verdi som gir uendelig mange?`, svar: D`Linjene er parallelle. For $k\neq 1$ er det ingen løsning. For $k=1$ er det samme linje, og alle punktene på den er løsninger.` }
    ], oppg: [
      { grad: 2, sp: D`Løs likningssettet $x+y=10$ og $x-y=3$ i hodet. Forklar hvorfor addisjonsmetoden er så rask her.`, svar: D`Legg sammen: $2x=13$, så $x=6,5$ og $y=3,5$. $y$ faller bort med en gang fordi tallene foran er $1$ og $-1$.` },
      { grad: 4, sp: D`En båt bruker 3 timer på 36 km medstrøms og 4 timer på samme strekning motstrøms. Finn farten i stille vann og farten til strømmen.`, svar: D`$x+y=12$ og $x-y=9$. Båten går 10,5 km/h og strømmen 1,5 km/h.` },
      { grad: 5, sp: D`Parabelen $y=ax^2+bx+1$ går gjennom $(1, 6)$ og $(-2, 3)$. Finn $a$ og $b$.`, svar: D`$a+b=5$ og $4a-2b=2$, altså $2a-b=1$. Legg sammen: $3a=6$, så $a=2$ og $b=3$.` }
    ] },
  { navn: "Ulikheter og fortegnslinje", ferd: ["m11-ulikheter"], inn: [
      D`En **ulikhet** har ofte uendelig mange løsninger. $3x+2<14$ er sann for alle tall mindre enn 4, og svaret skrives $x<4$ eller $\langle\leftarrow, 4\rangle$. Vi løser den som en likning, med ett unntak som du må forstå for å huske:`,
      { regel: D`Når vi ganger eller deler begge sider med et **negativt** tall, må ulikhetstegnet **snus**.`, navn: "Snu tegnet" },
      { f: F.svg(440, 134, [36, 100].map((y, i) => { const X = v => 220 + v * 34; let s = F.linje(10, y, 432, y, { b: 2, pil: true }); for (let v = -6; v <= 5; v++) s += F.linje(X(v), y - 4, X(v), y + 4, { b: 1.8 }) + F.tx(X(v), y + 22, tall(v), { s: 13.5 }); (i ? [[-2, "bla"], [-5, "rod"]] : [[2, "bla"], [5, "rod"]]).forEach(([v, f]) => { s += `<circle cx="${X(v)}" cy="${y}" r="6.5" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="1.8"/>`; }); return s + F.tx(X(i ? -3.5 : 3.5), y - 12, i ? "−2 > −5" : "2 < 5", { s: 15.5 }); }).join(""), { alt: "Tallene 2 og 5, og speilbildene −2 og −5", maks: 480 }), t: D`Å gange med $-1$ speiler tallinja om null. Det tallet som lå lengst til høyre, havner lengst til venstre.` },
      { eks: D`Løs ulikheten $4-3x\leq 2(x+7)$.`, los: [
        D`Løs opp og samle: $4-3x\leq 2x+14$, altså $-5x\leq 10$.`,
        D`Del på $-5$ og snu tegnet: $x\geq -2$.`,
        D`Kontroller med et tall i løsningen, for eksempel $x=0$: $4\leq 14$ er sant. Og med et tall utenfor, $x=-3$: $13\leq 8$ er usant.`,
        D`Du kan slippe å snu ved å samle $x$-ene på den siden der det blir flest: $-10\leq 5x$ gir $-2\leq x$. Det er det samme.`] },
      D`### Fortegnslinja
      Er uttrykket mer innviklet, som $(x+2)(x-3)<0$, spør vi: Når er produktet negativt? Et produkt av to tall er negativt når de har *ulikt* fortegn. Altså må vi holde orden på fortegnet til hver faktor. Det gjør vi med en **fortegnslinje**. Hel strek betyr positiv, stiplet betyr negativ.

      Nøkkelen er at et slikt uttrykk bare kan skifte fortegn der det er null eller ikke er definert. Mellom to slike punkter er fortegnet det samme hele veien.`,
      { f: fortegn([-2, 3], [["x + 2", [-1, 1, 1], ["0"]], ["x − 3", [-1, -1, 1], ["", "0"]], ["(x + 2)(x − 3)", [1, -1, 1], ["0", "0"]]], { los: [[0, 1]] }), t: D`Fortegnslinje for $(x+2)(x-3)$. Den nederste linja finner vi ved å telle stiplede streker i hver kolonne: et odde antall gir minus. Løsningen av $(x+2)(x-3)<0$ er det gule området, $-2<x<3$.` },
      { regel: D`1. Samle alt på venstre side, så det står null til høyre.
        2. Faktoriser. Er det brøker, sett på felles brøkstrek.
        3. Tegn fortegnslinje for hver faktor.
        4. Finn fortegnet til hele uttrykket, og les av svaret. Skal endepunktene være med?`, navn: "Slik løser du en ulikhet med fortegnslinje" },
      { eks: D`Løs ulikheten $x^2\geq 2x+8$.`, los: [
        D`Samle: $x^2-2x-8\geq 0$. Faktoriser: $(x+2)(x-4)\geq 0$.`,
        { t: D`Tegn fortegnslinja:`, f: fortegn([-2, 4], [["x + 2", [-1, 1, 1], ["0"]], ["x − 4", [-1, -1, 1], ["", "0"]], ["(x + 2)(x − 4)", [1, -1, 1], ["0", "0"]]], { los: [[-1, 0], [1, 2]] }) },
        D`Uttrykket skal være positivt eller null. Endepunktene er altså med: $x\leq -2$ eller $x\geq 4$.`,
        D`Svaret består av to deler. Det kan **ikke** skrives $4\leq x\leq -2$, for ingen tall er både over 4 og under $-2$.`] },
      D`### Brøker
      I en brøk er reglene de samme, for en brøk er negativ akkurat når teller og nevner har ulikt fortegn. Men nevneren kan ikke være null. Der setter vi × på linja, og det punktet er aldri med i løsningen.`,
      { eks: D`Løs ulikheten $\frac{x+5}{x-1}\leq 3$.`, los: [
        D`Det er fristende å gange med $x-1$. Men vi vet ikke om $x-1$ er positiv eller negativ, og da vet vi ikke om tegnet skal snus. Vi samler i stedet: $\frac{x+5}{x-1}-3\leq 0$.`,
        D`Felles brøkstrek: $\frac{x+5-3(x-1)}{x-1}=\frac{-2x+8}{x-1}\leq 0$. Sett $-2$ utenfor i telleren: $\frac{-2(x-4)}{x-1}\leq 0$.`,
        { t: D`Fortegnslinje, der også faktoren $-2$ får sin egen linje:`, f: fortegn([1, 4], [["−2", [-1, -1, -1]], ["x − 4", [-1, -1, 1], ["", "0"]], ["x − 1", [-1, 1, 1], ["0"]], ["−2(x − 4) : (x − 1)", [-1, 1, -1], ["×", "0"]]], { los: [[-1, 0], [1, 2]], b: 440 }) },
        D`Uttrykket er negativt eller null når $x<1$ eller $x\geq 4$. Tallet 1 er ikke med, for der er brøken ikke definert.`,
        D`Kontroll: $x=0$ gir $-5\leq 3$, sant. $x=2$ gir $7\leq 3$, usant. $x=5$ gir $2,5\leq 3$, sant.`] },
      { feil: D`$\frac{4}{x}>2$ ganges med $x$ og gir $4>2x$, altså $x<2$.`, rett: D`Prøv $x=-1$: $-4>2$ er usant, enda $-1<2$. Å gange med $x$ er bare lov når vi vet at $x$ er positiv. Riktig svar er $0<x<2$.` },
      { tenk: D`Løs $(x-3)^2>0$ og $(x-3)^2\leq 0$ uten å regne.`, svar: D`Et kvadrat er aldri negativt. Den første er sann for alle $x$ unntatt 3. Den andre er bare sann for $x=3$.` }
    ], oppg: [
      { grad: 3, sp: D`En bedrift har overskuddet $O(x)=-2x^2+80x-600$ kroner når den selger $x$ varer. Når går den med overskudd?`, svar: D`$-2(x^2-40x+300)>0$ gir $(x-10)(x-30)<0$, så $10<x<30$. Den må selge fra 11 til 29 varer.` },
      { grad: 4, sp: D`Løs ulikheten $\frac{x}{x+2}<\frac{1}{x}$.`, svar: D`$\frac{x^2-x-2}{x(x+2)}=\frac{(x-2)(x+1)}{x(x+2)}<0$. Fortegnslinje gir $-2<x<-1$ eller $0<x<2$.` },
      { grad: 5, sp: D`Lag en ulikhet som har løsningen $x<-1$ eller $x\geq 5$. Forklar hvordan du tenkte.`, linjer: 3, svar: D`For eksempel $\frac{x-5}{x+1}\geq 0$. Fortegnet skifter i $-1$ og 5. Faktoren $x+1$ må stå i nevneren, for da er $-1$ ikke med.` }
    ] },
  { navn: "Test deg selv", km: "KM12755 KM12759", inn: [
      D`I dette kapitlet møtes algebra og grafer. Nesten hver oppgave kan løses på to måter: ved regning og ved å lese av en graf. Bruk den ene til å kontrollere den andre. En graftegner er perfekt til det, og en skisse for hånd holder ofte.

      Likninger og ulikheter henger også sammen: Løsningene av likningen er grensene i ulikheten. Står $x$ i en nevner, er tallene som gjør nevneren null, også grenser. Har du løst den første deloppgaven, er mesteparten av den neste ofte gjort. Les derfor hele oppgaven før du begynner.`,
      { tab: [["Spørsmål", "På grafen", "Ved regning"], [D`$f(x)=0$`, D`Der grafen treffer $x$-aksen`, "Faktoriser eller bruk abc-formelen"], [D`$f(x)>0$`, D`Der grafen er over $x$-aksen`, "Fortegnslinje"], [D`$f(x)=g(x)$`, "Der grafene krysser hverandre", "Samle på én side og løs likningen"], [D`$f(x)<g(x)$`, D`Der $f$ ligger under $g$`, D`Fortegnslinje for $f(x)-g(x)$`]], t: "To måter å svare på det samme spørsmålet" },
      { eks: D`Funksjonene $f(x)=x^2-3x$ og $g(x)=2x+6$ er gitt. Løs $f(x)=g(x)$ og $f(x)<g(x)$, og vis svarene på en graf.`, navn: "Likning og ulikhet i samme figur", los: [
        D`$x^2-3x=2x+6$ gir $x^2-5x-6=0$, altså $(x+1)(x-6)=0$. Grafene krysser hverandre når $x=-1$ og $x=6$.`,
        D`$f(x)<g(x)$ betyr $(x+1)(x-6)<0$. Produktet er negativt mellom nullpunktene: $-1<x<6$.`,
        { t: D`På grafen ser vi at parabelen ligger under linja akkurat der:`, f: graf({ x: [-3, 8], y: [-4, 20], stegY: 4, h: 250, f: [{ f: x => x * x - 3 * x, navn: "f", navnX: 5.2, ved: -1 }, { f: x => 2 * x + 6, navn: "g", navnX: 2.5, ved: 1 }], punkt: [{ x: -1, y: 4, farge: "rod" }, { x: 6, y: 18, farge: "rod" }], linje: [{ x1: -1, y1: 0, x2: -1, y2: 4, farge: "graa", stiplet: true }, { x1: 6, y1: 0, x2: 6, y2: 18, farge: "graa", stiplet: true }] }, M => F.linje(M.X(-1), M.Y(0), M.X(6), M.Y(0), { f: "gul", b: 6 })) }] },
      { eks: D`En kinosal har 120 plasser. Voksne betaler 160 kr og barn 110 kr. En forestilling er utsolgt, og billettene ga 16 700 kr. Hvor mange barn var der? En annen dag er salen også full. Hvor mange voksne må det minst være for at inntekten skal passere 18 000 kr?`, navn: "Likningssett og ulikhet i samme situasjon", los: [
        D`La $x$ være antall voksne og $y$ antall barn. Da er $x+y=120$ og $160x+110y=16\,700$.`,
        D`Innsetting med $y=120-x$: $160x+13\,200-110x=16\,700$, så $50x=3500$ og $x=70$. Det var 50 barn.`,
        D`Inntekten med full sal er $160x+110(120-x)=50x+13\,200$. Den skal være over 18 000: $50x>4800$, altså $x>96$.`,
        D`Antall voksne er et helt tall, så det må være minst 97.`] },
      D`Merk forskjellen på de to svarene i eksemplet. Likningssettet ga ett tall. Ulikheten ga et område, og så måtte vi tenke over at bare hele tall er mulige. Med $x>96$ er 97 det minste. Hadde det stått $x\geq 96$, ville 96 vært nok. Les derfor nøye om teksten sier «over», «minst», «høyst» eller «under».

      ### Vanlige snubletråder
      - Å glemme parentes når et uttrykk settes inn i et annet, særlig når det står et minustegn foran.
      - Å glemme å snu tegnet når du deler på et negativt tall.
      - Å gange en ulikhet med noe som inneholder $x$.
      - Å ta med tall som gjør nevneren null.
      - Å svare med bare $x$ når det også er en $y$.

      Finn ut hvilken av dem som er *din* feil. De fleste har én eller to som går igjen. Når du vet hvilke, kan du sjekke akkurat dem på en prøve.

      En ulikhet er lett å kontrollere: Velg ett tall fra hvert område på fortegnslinja, og sett det inn i den opprinnelige ulikheten. Med tre områder trenger du tre tall. Det tar under ett minutt, og det fanger opp de fleste fortegnsfeil. Prøv også grensene selv: Skal de være med, eller gjør de nevneren null?`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Løs likningssettet $y=3x-5$ og $x+y=7$.`, svar: D`$x+3x-5=7$ gir $x=3$ og $y=4$.` },
      { grad: 1, sp: UTEN + D`Løs ulikheten $5-2x>11$.`, svar: D`$-2x>6$, så $x<-3$.` },
      { grad: 2, sp: UTEN + D`Løs likningssettet $4x+3y=1$ og $2x-y=8$.`, svar: D`Gang den andre med 3 og legg sammen: $10x=25$, så $x=2,5$ og $y=-3$.` },
      { grad: 2, sp: UTEN + D`Løs ulikheten $x^2+x-12\leq 0$.`, svar: D`$(x+4)(x-3)\leq 0$ gir $-4\leq x\leq 3$.` },
      { grad: 3, sp: UTEN + D`Finn skjæringspunktene mellom $y=x^2-2$ og $y=-x+4$.`, svar: D`$x^2+x-6=0$ gir $x=-3$ og $x=2$. Punktene er $(-3, 7)$ og $(2, 2)$.` },
      { grad: 3, sp: UTEN + D`Løs ulikheten $\frac{2x-6}{x+1}\geq 0$.`, svar: D`Fortegnet skifter i $-1$ (×) og 3. Svaret er $x<-1$ eller $x\geq 3$.` },
      { grad: 4, sp: UTEN + D`For hvilke verdier av $k$ har $y=x^2$ og $y=4x+k$ to felles punkter?`, svar: D`$x^2-4x-k=0$ må ha positiv diskriminant: $16+4k>0$, så $k>-4$.` },
      { grad: 4, sp: MED + D`To mobilabonnementer koster $A(x)=149+1,2x$ og $B(x)=329+0,3x$ kr når du bruker $x$ GB ekstra data. Når er B billigst? Hva koster de da de er like dyre?`, svar: D`$329+0,3x<149+1,2x$ gir $0,9x>180$ og $x>200$. Ved 200 GB koster begge 389 kr.` },
      { grad: 5, sp: UTEN + D`Løs ulikheten $\frac{x^2-4}{x-1}\leq x+2$. Tips: Sett $x+2$ utenfor.`, svar: D`$(x+2)\left(\frac{x-2}{x-1}-1\right)\leq 0$. Parentesen er $\frac{-1}{x-1}$. Altså $\frac{-(x+2)}{x-1}\leq 0$, som er $\frac{x+2}{x-1}\geq 0$. Svaret er $x\leq -2$ eller $x>1$.` },
      { grad: 5, sp: UTEN + D`Summen av to positive tall er 12. Vis at produktet av dem aldri kan bli større enn 36.`, svar: D`Tallene er $x$ og $12-x$. $36-x(12-x)=x^2-12x+36=(x-6)^2\geq 0$. Altså er $x(12-x)\leq 36$.` }
    ] }
  ],
  sam: [
    D`Løsningen på et likningssett er et tallpar som passer i begge likningene. På grafen er det et skjæringspunkt.`,
    D`Innsetting: finn et uttrykk for den ene ukjente og sett det inn med parentes. Addisjon: få motsatte tall foran den ene ukjente, og legg sammen.`,
    D`En linje og en parabel kan ha to, ett eller ingen felles punkter.`,
    D`Snu ulikhetstegnet når du ganger eller deler med et negativt tall.`,
    D`Fortegnslinje: samle på én side, faktoriser, tegn en linje for hver faktor og tell de negative.`,
    D`Gang aldri en ulikhet med noe som inneholder $x$. Tall som gjør nevneren null, er aldri med.`] },
{ navn: "Polynomer", laer: [
    "Kjenne igjen polynomfunksjoner og beskrive formen på grafen ut fra uttrykket",
    "Utføre polynomdivisjon, og forklare hva resten forteller",
    "Løse likninger av tredje grad når én løsning er et helt tall",
    "Løse ulikheter av høyere grad og med brøk"],
  inn: [D`I 1545 ga italieneren Girolamo Cardano ut en bok med en formel for likninger av tredje grad. En av elevene hans fant en for fjerde grad. I nesten tre hundre år lette matematikere etter en for femte grad. Så viste nordmannen Niels Henrik Abel i 1824, bare 21 år gammel, at en slik formel ikke finnes. Beviset er en av de største bragdene i norsk vitenskap.

  Formlene til Cardano er så kronglete at nesten ingen bruker dem. I dette kapitlet lærer du i stedet å redusere: Finner vi én løsning, kan vi dele bort en faktor, og da er graden blitt én lavere. En tredjegradslikning blir til en andregradslikning, og den kan vi.`],
  del: [
  { navn: "Polynomfunksjoner", ferd: ["m11-polynom"], inn: [
      D`Et **polynom** er en sum av ledd på formen $ax^n$, der $n$ er 0, 1, 2, 3 og så videre. $x^3-4x+1$ er et polynom. $\frac{1}{x}$, $\sqrt{x}$ og $2^x$ er ikke det. Den høyeste eksponenten kalles **graden**. En lineær funksjon har grad 1, og en andregradsfunksjon har grad 2.

      Graden sier mye om hvor svingete grafen kan være. En linje snur aldri. En parabel snur én gang. En tredjegradsgraf kan snu to ganger, og en av grad $n$ kan snu høyst $n-1$ ganger.`,
      { rad: [
        { f: graf({ x: [-4, 4], y: [-5, 5], b: 215, h: 200, steg: 2, stegY: 2, f: [{ f: x => .5 * x * x * x - 2.5 * x, farge: "bla" }] }), t: "Grad 3: to vendinger" },
        { f: graf({ x: [-4, 4], y: [-5, 5], b: 215, h: 200, steg: 2, stegY: 2, f: [{ f: x => .2 * x * x * x + .5 * x, farge: "gronn" }] }), t: "Grad 3: ingen vendinger" },
        { f: graf({ x: [-4, 4], y: [-5, 5], b: 215, h: 200, steg: 2, stegY: 2, f: [{ f: x => .3 * x ** 4 - 2.4 * x * x + 1.5, farge: "oransje" }] }), t: "Grad 4: tre vendinger" }] },
      { regel: D`Et **nullpunkt** er en $x$-verdi der $f(x)=0$.

        Et **toppunkt** er et punkt på grafen som ligger høyere enn punktene like ved. Et **bunnpunkt** ligger lavere enn punktene like ved. Med ett ord heter de **ekstremalpunkter**.`, navn: "Viktige punkter på grafen" },
      D`Legg merke til ordene «like ved». Et toppunkt trenger ikke være det høyeste stedet på hele grafen, akkurat som en fjelltopp ikke trenger å være den høyeste i landet.

      ### Fra faktorer til graf
      Er polynomet faktorisert, kan vi tegne en god skisse uten verktøy. Nullpunktene leser vi rett av, for et produkt er null når en av faktorene er null. Resten handler om hva som skjer langt ute.

      Ta $f(x)=x^3-100x^2$. For $x=10$ er $-100x^2=-10\,000$ mye viktigere enn $x^3=1000$. Men for $x=1000$ er $x^3$ en milliard, mens $100x^2$ bare er 100 millioner. **Leddet av høyest grad vinner alltid til slutt.** Derfor er det nok å se på det når vi lurer på hva som skjer ytterst til venstre og ytterst til høyre.`,
      { tab: [["Leddet av høyest grad", "Langt til venstre", "Langt til høyre"], [D`$2x^2$ (jevn grad, positivt tall)`, "opp", "opp"], [D`$-2x^2$ (jevn grad, negativt tall)`, "ned", "ned"], [D`$x^3$ (odde grad, positivt tall)`, "ned", "opp"], [D`$-x^3$ (odde grad, negativt tall)`, "opp", "ned"]], t: "Et negativt tall opphøyd i en odde eksponent er negativt. I en jevn eksponent er det positivt." },
      { eks: D`Skisser grafen til $f(x)=\frac{1}{2}(x+3)(x-1)(x-4)$.`, los: [
        D`Nullpunktene er $-3$, $1$ og $4$.`,
        D`Skjæringen med $y$-aksen: $f(0)=\frac{1}{2}\cdot 3\cdot(-1)\cdot(-4)=6$.`,
        D`Ganger vi ut, blir det høyeste leddet $\frac{1}{2}x^3$. Grafen kommer altså nedenfra til venstre og går opp til høyre.`,
        { t: D`Tegn en jevn kurve gjennom punktene. Den må være over aksen mellom $-3$ og $1$, og under mellom $1$ og $4$:`, f: graf({ x: [-5, 6], y: [-10, 12], stegY: 2, h: 270, f: [{ f: x => .5 * (x + 3) * (x - 1) * (x - 4), navn: "f", navnX: 4.6, ved: 1 }], punkt: [{ x: -3, y: 0, farge: "gronn" }, { x: 1, y: 0, farge: "gronn" }, { x: 4, y: 0, farge: "gronn" }, { x: 0, y: 6, farge: "oransje" }] }) }] },
      { eks: D`En tredjegradsfunksjon har nullpunktene $-1$, $2$ og $5$, og skjærer $y$-aksen i $-20$. Finn uttrykket.`, los: [
        D`Nullpunktene gir faktorene: $f(x)=a(x+1)(x-2)(x-5)$. Faktoren $a$ må med, for den endrer ikke nullpunktene, bare hvor bratt grafen er.`,
        D`$f(0)=a\cdot 1\cdot(-2)\cdot(-5)=10a$. Dette skal være $-20$, så $a=-2$.`,
        D`$f(x)=-2(x+1)(x-2)(x-5)$. Tallet foran $x^3$ er negativt, så grafen går ned mot høyre.`] },
      D`### Når to nullpunkter faller sammen
      Funksjonen $g(x)=(x-2)^2(x+1)$ har bare to nullpunkter, $2$ og $-1$, selv om graden er 3. Faktoren $x-2$ er der to ganger. Vi sier at $x=2$ er et **dobbelt nullpunkt**. Kvadratet $(x-2)^2$ er aldri negativt, så $g$ skifter ikke fortegn der. Grafen så vidt rører aksen og snur, akkurat som en parabel med ett nullpunkt.`,
      { f: graf({ x: [-3, 4], y: [-5, 7], stegY: 2, h: 230, f: [{ f: x => (x - 2) ** 2 * (x + 1), navn: "g", navnX: 3, ved: -1 }], punkt: [{ x: 2, y: 0, farge: "rod" }, { x: -1, y: 0, farge: "gronn" }] }), t: D`I $x=-1$ krysser grafen aksen. I $x=2$ berører den den bare.` },
      D`Toppunkter og bunnpunkter for grad 3 og høyere finner vi foreløpig med graftegner. I kapittel 10 lærer du å regne dem ut.`,
      { eks: D`Av en papplate på 30 cm × 20 cm klippes like store kvadrater bort i hjørnene, og sidene brettes opp til en eske uten lokk. Hvor store kvadrater gir størst volum?`, los: [
        D`La siden i kvadratene være $x$ cm. Høyden blir $x$, lengden $30-2x$ og bredden $20-2x$.`,
        D`Volumet er $V(x)=x(30-2x)(20-2x)$, et polynom av tredje grad. Vi kan ikke klippe mer enn halve bredden, så $D_V=\langle 0, 10\rangle$.`,
        { t: D`Graftegneren gir toppunktet, omtrent $(3,92; 1056)$:`, f: graf({ x: [0, 18], y: [-400, 1200], steg: 2, stegY: 200, h: 250, xnavn: "cm", ynavn: "cm³", f: [{ f: x => x * (30 - 2 * x) * (20 - 2 * x), fra: 0, til: 10, navn: "V", navnX: 7, ved: 1 }, { f: x => x * (30 - 2 * x) * (20 - 2 * x), fra: 10, til: 18, stiplet: true, farge: "graa" }], punkt: [{ x: 3.92, y: 1056.3, farge: "rod" }] }) },
        D`Kvadratene bør ha side på omtrent 3,9 cm, og esken rommer da litt over 1 liter. Den stiplede delen av grafen hører til formelen, men ikke til virkeligheten: Der er bredden negativ.`] },
      { feil: D`Nullpunktet er $(4, 0)$.`, rett: D`Nullpunktet er **tallet** $x=4$. Punktet $(4, 0)$ er skjæringspunktet med $x$-aksen. Lærere og sensorer skiller mellom de to.` },
      { tenk: D`Hvorfor har alle tredjegradsfunksjoner minst ett nullpunkt, mens andregradsfunksjoner kan være uten?`, svar: D`En tredjegradsgraf går ned i den ene enden og opp i den andre. Den er sammenhengende og må derfor krysse $x$-aksen et sted. En parabel peker samme vei i begge ender og kan holde seg på én side.` }
    ], oppg: [
      { grad: 2, sp: D`Hvor går grafen til $f(x)=-3x^4+50x^3+7$ langt til venstre og langt til høyre?`, svar: D`Leddet $-3x^4$ bestemmer. Jevn grad og negativt tall: ned i begge ender.` },
      { grad: 4, sp: D`Løs likningen $x^4-5x^2+4=0$ ved å sette $u=x^2$. Skisser grafen til $f(x)=x^4-5x^2+4$.`, linjer: 5, svar: D`$u^2-5u+4=0$ gir $u=1$ eller $u=4$. Da er $x=\pm 1$ eller $x=\pm 2$. Grafen går opp i begge ender, skjærer $y$-aksen i 4 og er symmetrisk om den.` },
      { grad: 5, sp: D`Finn et polynom av grad 3 som har et dobbelt nullpunkt i $x=1$, et nullpunkt i $x=-4$, og der $f(2)=12$.`, svar: D`$f(x)=a(x-1)^2(x+4)$ og $f(2)=6a=12$ gir $a=2$. $f(x)=2(x-1)^2(x+4)$.` }
    ] },
  { navn: "Polynomdivisjon", ferd: ["m11-polynomdivisjon"], inn: [
      D`Du kan å dele tall på papiret: Hvor mange ganger går divisoren opp i de første sifrene? Gang tilbake, trekk fra, flytt ned neste siffer, og gjenta. Polynomer deles på akkurat samme måte. Den eneste forskjellen er at vi har potenser av $x$ der vi før hadde potenser av 10.`,
      { f: divisjon([1, -2, -5, 6], [1, -1]), t: D`$(x^3-2x^2-5x+6):(x-1)=x^2-x-6$` },
      { eks: D`Utfør divisjonen $(x^3-2x^2-5x+6):(x-1)$ steg for steg.`, los: [
        D`**Del:** Se bare på leddene av høyest grad. $x^3:x=x^2$. Det er første ledd i svaret.`,
        D`**Gang tilbake:** $x^2\cdot(x-1)=x^3-x^2$. Skriv det under, i parentes med minus foran.`,
        D`**Trekk fra:** $x^3-2x^2-(x^3-x^2)=-x^2$. Flytt ned neste ledd, $-5x$.`,
        D`**Gjenta:** $-x^2:x=-x$. Gang tilbake: $-x^2+x$. Trekk fra: $-5x-x=-6x$. Flytt ned 6.`,
        D`Siste runde: $-6x:x=-6$. Gang tilbake: $-6x+6$. Trekk fra: 0. Divisjonen går opp.`,
        D`Kontroll: $(x-1)(x^2-x-6)=x^3-x^2-6x-x^2+x+6=x^3-2x^2-5x+6$.`] },
      { feil: D`$x^3-2x^2-x^3-x^2=-3x^2$ når vi trekker fra $x^3-x^2$.`, rett: D`Minustegnet gjelder begge leddene i parentesen: $x^3-2x^2-(x^3-x^2)=-2x^2+x^2=-x^2$. Skriv alltid parentesen. Det er den vanligste feilen i hele kapitlet.` },
      { eks: D`Utfør divisjonen $(2x^3+3x^2-5):(x+2)$.`, los: [
        D`Det mangler et ledd med $x$. Skriv $0x$, så kolonnene stemmer.`,
        { t: D`Still opp og regn:`, f: divisjon([2, 3, 0, -5], [1, 2]) },
        D`Vi står igjen med $-9$, og $-9$ kan ikke deles på $x$. Det er **resten**: $\frac{2x^3+3x^2-5}{x+2}=2x^2-x+2-\frac{9}{x+2}$.`] },
      D`### Hva resten forteller
      Når vi deler 17 på 5, får vi 3 og rest 2. Det betyr at $17=5\cdot 3+2$. For polynomer er det likedan. Deler vi $P(x)$ på $x-a$, får vi et svar $Q(x)$ og en rest $r$ som er et tall:

      $$P(x)=(x-a)\cdot Q(x)+r$$

      Dette er en identitet, så den gjelder for alle $x$. Sett inn $x=a$. Da blir parentesen null, og alt som blir igjen, er $P(a)=r$. Uten å dele kan vi altså finne resten!`,
      { regel: D`Når $P(x)$ deles på $x-a$, er resten $P(a)$.

        Derfor går divisjonen opp **hvis og bare hvis** $P(a)=0$:

        $$(x-a)\text{ er en faktor i }P(x)\quad\Leftrightarrow\quad P(a)=0$$`, navn: "Rest og faktor" },
      D`Setningen binder sammen to ting vi har sett hver for seg. Et nullpunkt gir en faktor, og en faktor gir et nullpunkt. Det er nøkkelen til likninger av tredje grad.

      ### Å løse en tredjegradslikning
      Vi må finne den første løsningen selv. Heldigvis er det få kandidater. Er alle tallene i $x^3+bx^2+cx+d=0$ hele, og er $n$ en heltallig løsning, så er $n^3+bn^2+cn=-d$. Venstresiden har $n$ som faktor. Altså må $n$ **gå opp i konstantleddet** $d$. Det samme gjelder om det står et helt tall foran $x^3$, for også da har alle leddene til venstre $n$ som faktor.

      Oppskriften blir: Prøv tallene som går opp i konstantleddet, de minste først. Når ett av dem gir null, deler du bort faktoren og løser andregradslikningen som er igjen. Gir ingen av dem null, har likningen ingen heltallige løsninger. Da må du bruke digitale verktøy, for løsninger finnes det likevel.`,
      { eks: D`Løs likningen $x^3-7x+6=0$.`, los: [
        D`Tallene som går opp i 6, er $\pm 1$, $\pm 2$, $\pm 3$ og $\pm 6$. Prøv $x=1$: $1-7+6=0$. Vi har truffet på første forsøk.`,
        { t: D`Da er $x-1$ en faktor. Del, og husk $0x^2$:`, f: divisjon([1, 0, -7, 6], [1, -1]) },
        D`Likningen er blitt $(x-1)(x^2+x-6)=0$. Den andre faktoren kan vi: $x^2+x-6=(x+3)(x-2)$.`,
        D`Løsningene er $x=1$, $x=2$ og $x=-3$. Kontroller den siste: $-27+21+6=0$.`] },
      { eks: D`For hvilken verdi av $k$ er $x+3$ en faktor i $P(x)=x^3+kx^2-4x+6$?`, los: [
        D`$x+3=x-(-3)$, så vi krever at $P(-3)=0$.`,
        D`$P(-3)=-27+9k+12+6=9k-9$.`,
        D`$9k-9=0$ gir $k=1$. Vi slapp å dele.`] },
      { tenk: D`Et rom har volumet $V(x)=x^3+9x^2+26x+24$ og høyden $x+2$. Hvordan vet du at divisjonen må gå opp? Finn lengde og bredde når alle målene er på formen $x$ pluss et helt tall.`, svar: D`Volumet er høyde ganger grunnflate, så høyden er en faktor. ($V(-2)=$ $-8+36-52+24=0$.) Grunnflaten er $x^2+7x+12$ $=(x+3)(x+4)$.` }
    ], oppg: [
      { grad: 2, sp: D`Finn resten når $x^{10}-3x+5$ deles på $x-1$, uten å dele.`, svar: D`$P(1)=1-3+5=3$` },
      { grad: 4, sp: D`Løs likningen $2x^3-3x^2-11x+6=0$.`, svar: D`$x=3$ passer: $54-27-33+6=0$. Divisjon gir $(x-3)(2x^2+3x-2)$. abc-formelen gir $x=\frac{1}{2}$ og $x=-2$.` },
      { grad: 5, sp: D`Når $P(x)=x^3+ax^2+bx-4$ deles på $x-1$, blir resten $-6$. Når det deles på $x+2$, blir resten 0. Finn $a$ og $b$.`, svar: D`$P(1)=a+b-3=-6$ gir $a+b=-3$. $P(-2)=4a-2b-12=0$ gir $2a-b=6$. Legg sammen: $3a=3$, $a=1$ og $b=-4$.` }
    ] },
  { navn: "Ulikheter med polynomer og brøker", ferd: ["m11-ulikhet-hoyere"], inn: [
      D`En bedrift finner ut at overskuddet er $O(x)=-x^3+6x^2+15x-56$ tusen kroner når den produserer $x$ hundre enheter i uka. Når går den med overskudd? Det er en ulikhet av tredje grad, og nå har vi alt vi trenger. Metoden fra kapittel 7 er uendret. Det nye er at faktoriseringen krever polynomdivisjon.

      La oss begynne med et enklere eksempel og se hvorfor metoden virker. Et polynom har en graf uten hopp og hull. Skal den komme fra undersiden av $x$-aksen til oversiden, må den krysse aksen, og det skjer i et nullpunkt. Kjenner vi alle nullpunktene, har vi derfor delt tallinja i områder der fortegnet er fast. Ett testtall fra hvert område ville vært nok. Fortegnslinja gjør det samme, men mer oversiktlig.`,
      { f: graf({ x: [-4, 5], y: [-8, 10], stegY: 2, h: 260, f: [{ f: x => x ** 3 - 2 * x * x - 5 * x + 6, fra: -4, til: -2, farge: "rod" }, { f: x => x ** 3 - 2 * x * x - 5 * x + 6, fra: -2, til: 1, farge: "gronn" }, { f: x => x ** 3 - 2 * x * x - 5 * x + 6, fra: 1, til: 3, farge: "rod" }, { f: x => x ** 3 - 2 * x * x - 5 * x + 6, fra: 3, til: 5, farge: "gronn" }], punkt: [{ x: -2, y: 0, farge: "ink" }, { x: 1, y: 0, farge: "ink" }, { x: 3, y: 0, farge: "ink" }] }), t: D`$P(x)=x^3-2x^2-5x+6$. Grafen er sammenhengende, så den kan bare bytte side av $x$-aksen i et nullpunkt. Mellom to nullpunkter er fortegnet det samme hele veien.` },
      { eks: D`Løs ulikheten $x^3-2x^2-5x+6<0$.`, los: [
        D`Finn et nullpunkt: $x=1$ gir $1-2-5+6=0$. Divisjonen gjorde vi i forrige delkapittel: $(x-1)(x^2-x-6)$.`,
        D`Faktoriser ferdig: $(x-1)(x+2)(x-3)<0$.`,
        { t: D`Fortegnslinje med én rad for hver faktor:`, f: fortegn([-2, 1, 3], [["x + 2", [-1, 1, 1, 1], ["0"]], ["x − 1", [-1, -1, 1, 1], ["", "0"]], ["x − 3", [-1, -1, -1, 1], ["", "", "0"]], ["P(x)", [-1, 1, -1, 1], ["0", "0", "0"]]], { los: [[-1, 0], [1, 2]] }) },
        D`Tre minustegn gir minus, to gir pluss, ett gir minus, og ingen gir pluss. Løsningen er $x<-2$ eller $1<x<3$.`,
        D`Kontroll med $x=0$: $6<0$ er usant, og 0 er heller ikke i løsningen vår.`] },
      D`### Når en faktor er kvadrert
      Mange tror at fortegnet *alltid* skifter i et nullpunkt. Det gjør det ikke når faktoren er der to ganger. De to like faktorene skifter fortegn samtidig, og minus ganger minus er pluss.`,
      { eks: D`Løs ulikheten $x^3-3x+2\geq 0$.`, los: [
        D`$x=1$ gir $1-3+2=0$. Divisjon med $x-1$ gir $x^2+x-2=(x+2)(x-1)$.`,
        D`Altså $(x-1)^2(x+2)\geq 0$. Kvadratet er null når $x=1$ og positivt ellers.`,
        { t: D`Bare $x+2$ avgjør fortegnet:`, f: fortegn([-2, 1], [["(x − 1)²", [1, 1, 1], ["", "0"]], ["x + 2", [-1, 1, 1], ["0"]], ["(x − 1)²(x + 2)", [-1, 1, 1], ["0", "0"]]], { los: [[0, 2]] }) },
        D`Løsningen er $x\geq -2$. I $x=1$ er uttrykket null, og det er tillatt når tegnet er $\geq$. Hadde det stått $>$, måtte vi skrevet $x>-2$ og $x\neq 1$.`] },
      D`### Brøker med polynomer
      For brøker er oppskriften den samme som før: Samle alt på én side, sett på felles brøkstrek og faktoriser både teller og nevner.`,
      { eks: D`Løs ulikheten $\frac{x^2+3}{x-1}>x+3$.`, los: [
        D`Samle: $\frac{x^2+3}{x-1}-(x+3)>0$. Parentesen er viktig.`,
        D`Felles brøkstrek: $\frac{x^2+3-(x+3)(x-1)}{x-1}$ $=\frac{x^2+3-(x^2+2x-3)}{x-1}=\frac{-2x+6}{x-1}$.`,
        D`Altså $\frac{-2(x-3)}{x-1}>0$. Teller og nevner må ha samme fortegn. Telleren er positiv når $x<3$, nevneren når $x>1$.`,
        D`Begge er positive når $1<x<3$. Begge er negative når $x>3$ og $x<1$ samtidig, og det er umulig. Svaret er $1<x<3$.`] },
      { feil: D`$\frac{x+1}{x-5}>2$ gir $x+1>2(x-5)$.`, rett: D`Det er bare riktig når $x>5$. Er $x<5$, er nevneren negativ, og tegnet må snus. Bruk fortegnslinje, så slipper du å dele opp i tilfeller.` },
      { eks: D`Når går bedriften fra innledningen med overskudd? $O(x)=-x^3+6x^2+15x-56$, der $x\geq 0$.`, los: [
        D`Prøv tall som går opp i 56. $x=7$ gir $-343+294+105-56=0$.`,
        D`Sett $-1$ utenfor og del: $x^3-6x^2-15x+56=(x-7)(x^2+x-8)$.`,
        D`abc-formelen på den siste: $x=\frac{-1\pm\sqrt{33}}{2}$, altså $x\approx 2,37$ og $x\approx -3,37$. Bare den positive er aktuell.`,
        D`$O(x)=-(x-7)(x^2+x-8)$. Test et tall mellom: $O(5)=-125+150+75-56=44>0$. Utenfor: $O(0)=-56<0$ og $O(8)=-512+384+120-56=-64<0$.`,
        D`Bedriften går med overskudd når den produserer mellom omtrent 237 og 700 enheter i uka.`] },
      { tenk: D`Hvor mange minustegn må det være i en kolonne på fortegnslinja for at produktet skal bli negativt? Gjelder det samme når noen av faktorene står i nevneren?`, svar: D`Et odde antall. Det gjelder også for brøker, for å dele på et negativt tall skifter fortegn på samme måte som å gange med det.` }
    ], oppg: [
      { grad: 3, sp: D`Løs ulikheten $x^3>4x$.`, svar: D`$x(x+2)(x-2)>0$ gir $-2<x<0$ eller $x>2$. (Vi kan ikke dele på $x$, for fortegnet er ukjent.)` },
      { grad: 4, sp: D`Løs ulikheten $\frac{x^2-x-6}{x^2-1}\leq 0$.`, svar: D`$\frac{(x+2)(x-3)}{(x+1)(x-1)}\leq 0$. Fortegnet skifter i $-2$, $-1$, $1$ og $3$: $-2\leq x<-1$ eller $1<x\leq 3$.` },
      { grad: 5, sp: D`Vis at $x^3+1\geq x^2+x$ for alle $x\geq -1$.`, svar: D`$x^3-x^2-x+1=x^2(x-1)-(x-1)=(x-1)(x^2-1)=(x-1)^2(x+1)$. Kvadratet er aldri negativt, og $x+1\geq 0$ når $x\geq -1$.` }
    ] },
  { navn: "Test deg selv", km: "KM12761 KM12768", inn: [
      D`Fra kapittel 5 til 8 har du bygd opp en verktøykasse: kvadratsetninger, abc-formelen, polynomdivisjon og fortegnslinje. I oppgavene her trenger du ofte flere av dem etter hverandre. Rekkefølgen er nesten alltid slik:

      1. Få alt på én side.
      2. Se etter felles faktor og kvadratsetninger.
      3. Er det grad 3 igjen, finn et nullpunkt blant tallene som går opp i konstantleddet.
      4. Del, og faktoriser andregradsuttrykket som blir igjen.
      5. Likning: les av nullpunktene. Ulikhet: tegn fortegnslinje.`,
      { eks: D`Gitt $f(x)=x^3-4x^2+x+6$. Faktoriser $f(x)$, løs $f(x)\leq 0$, og forkort $\frac{f(x)}{x^2-9}$.`, navn: "Tre spørsmål om samme polynom", los: [
        D`Prøv $\pm 1$: $f(1)=4$, men $f(-1)=-1-4-1+6=0$. Altså er $x+1$ en faktor.`,
        { t: D`Divisjon:`, f: divisjon([1, -4, 1, 6], [1, 1]) },
        D`$x^2-5x+6=(x-2)(x-3)$, så $f(x)=(x+1)(x-2)(x-3)$.`,
        D`Leddet av høyest grad er $x^3$, så grafen kommer nedenfra. Fortegnet er minus, pluss, minus, pluss. Derfor er $f(x)\leq 0$ når $x\leq -1$ eller $2\leq x\leq 3$.`,
        D`$\frac{(x+1)(x-2)(x-3)}{(x+3)(x-3)}=\frac{(x+1)(x-2)}{x+3}$, for $x\neq\pm 3$.`] },
      { eks: D`Grafene til $f(x)=x^3-2x$ og $g(x)=x^2$ er gitt. Finn skjæringspunktene ved regning, og avgjør når $f(x)>g(x)$.`, navn: "Med og uten digitale verktøy", los: [
        D`$x^3-2x=x^2$ gir $x^3-x^2-2x=0$. Her er $x$ en felles faktor, så vi slipper å dele: $x(x^2-x-2)=x(x-2)(x+1)=0$.`,
        D`$x=-1$, $x=0$ og $x=2$. Bruk $g$ til å finne $y$: punktene er $(-1, 1)$, $(0, 0)$ og $(2, 4)$.`,
        D`$f(x)>g(x)$ når $x(x-2)(x+1)>0$: $-1<x<0$ eller $x>2$.`,
        { t: D`I CAS kan alt kontrolleres med to kommandoer:`, f: cas([["Løs(x^3 - 2x = x^2)", D`$x=-1$, $x=0$, $x=2$`], ["Løs(x^3 - 2x > x^2)", D`$-1<x<0$, $x>2$`]]) }] },
      { f: graf({ x: [-3, 4], y: [-4, 8], stegY: 2, h: 250, f: [{ f: x => x ** 3 - 2 * x, navn: "f", navnX: 2.2, ved: 1 }, { f: x => x * x, navn: "g", navnX: 2.6, ved: -1 }], punkt: [{ x: -1, y: 1, farge: "rod" }, { x: 0, y: 0, farge: "rod" }, { x: 2, y: 4, farge: "rod" }] }), t: D`Mellom $-1$ og $0$, og til høyre for 2, ligger $f$ over $g$.` },
      D`Se hvordan de to første eksemplene startet likt: Alt ble samlet på én side, og så faktorisert. Det første krevde polynomdivisjon, det andre bare en felles faktor. Gå aldri rett på polynomdivisjon uten å ha sett etter en felles faktor først. Den som deler $x^3-x^2-2x$ på $x-2$, får riktig svar, men bruker fem ganger så lang tid.

      Kontroller også faktoriseringen på en rask måte: Gang sammen de siste leddene i hver parentes. Produktet skal bli konstantleddet i polynomet. I $(x+1)(x-2)(x-3)$ er det $1\cdot(-2)\cdot(-3)=6$, som stemmer. Gang så sammen de første leddene, og se at du får leddet av høyest grad. Stemmer begge deler, er det liten sjanse for at noe er galt. Vil du være helt sikker, setter du inn et tall, for eksempel $x=1$, i både det faktoriserte og det opprinnelige uttrykket og ser at svarene blir like.

      ### Når tallene ikke er hele`,
      D`CAS står for et program som regner med bokstaver. Det er nyttig, men det svarer bare på det du spør om. Får du beskjed om å løse «ved regning», skal mellomregningen stå på papiret, og da bruker du verktøyet som kontroll. Er CAS tillatt, er det lov å la det gjøre arbeidet. På skriftlig eksamen er det ikke det fra og med våren 2027, så du må kunne metoden for hånd. Skriv likevel alltid hvilken kommando du brukte og hva svaret betyr.

      Finner du ikke noe heltallig nullpunkt, er det to muligheter. Enten har du regnet feil, eller så har polynomet bare nullpunkter som ikke er hele tall. Da trenger du en graftegner, CAS eller en numerisk metode. I kapittel 14 skriver vi et program som finner slike nullpunkter med så mange desimaler vi vil. Abel viste som nevnt at det ikke finnes noen generell formel fra grad 5 og oppover, så numeriske metoder er på ingen måte juks. Ofte er de den eneste veien.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn nullpunktene til $f(x)=2x(x-3)(x+7)$.`, svar: D`$x=0$, $x=3$ og $x=-7$` },
      { grad: 1, sp: UTEN + D`Utfør divisjonen $(x^2+2x-15):(x-3)$.`, svar: D`$x+5$` },
      { grad: 2, sp: UTEN + D`Utfør divisjonen $(x^3-3x^2+4):(x-2)$, og faktoriser polynomet så mye som mulig.`, svar: D`$x^2-x-2$. $x^3-3x^2+4=(x-2)^2(x+1)$` },
      { grad: 2, sp: UTEN + D`Løs likningen $x^3-x^2-12x=0$.`, svar: D`$x(x-4)(x+3)=0$ gir $x=0$, $x=4$ og $x=-3$.` },
      { grad: 3, sp: UTEN + D`Løs likningen $x^3+2x^2-5x-6=0$.`, svar: D`$x=2$ passer. Divisjon gir $x^2+4x+3=(x+1)(x+3)$. Løsningene er $2$, $-1$ og $-3$.` },
      { grad: 3, sp: UTEN + D`Løs ulikheten $(x-1)(x+2)^2<0$.`, svar: D`Kvadratet er positivt når $x\neq -2$. Da må $x<1$. Svaret er $x<1$ og $x\neq -2$.` },
      { grad: 4, sp: UTEN + D`Vis at $x-2$ er en faktor i $x^3+x^2-4x-4$, og forkort $\frac{x^3+x^2-4x-4}{x^2-x-2}$.`, svar: D`$P(2)=8+4-8-4=0$. $P(x)=(x-2)(x+1)(x+2)$, og nevneren er $(x-2)(x+1)$. Svaret er $x+2$, for $x\neq 2$ og $x\neq -1$.` },
      { grad: 4, sp: MED + D`En sylinder uten lokk skal lages av 600 cm² blikk. Volumet kan skrives $V(r)=300r-\frac{\pi r^3}{2}$, der $r$ er radien i cm. Finn med graftegner hvilken radius som gir størst volum.`, svar: D`Toppunktet er omtrent $(7,98; 1596)$. Radien bør være ca. 8,0 cm, og volumet er ca. 1,6 liter.` },
      { grad: 5, sp: UTEN + D`For hvilke verdier av $k$ har $f(x)=(x-1)(x^2+kx+4)$ tre ulike nullpunkter?`, svar: D`Andregradsfaktoren må ha to nullpunkter: $k^2-16>0$, altså $k<-4$ eller $k>4$. Ingen av dem kan være 1: $1+k+4\neq 0$, så $k\neq -5$. Svaret er $k<-4$ (men $k\neq -5$) eller $k>4$.` },
      { grad: 5, sp: UTEN + abc(D`Se på divisjonen $(x^n-1):(x-1)$ for $n=2$, $3$ og $4$.`, D`Utfør divisjonene.`, D`Hva tror du svaret blir for et vilkårlig $n$? Begrunn ved å gange ut.`, D`Bruk det til å regne ut $1+2+4+8+\text{…}+2^9$.`), bred: true, svar: svar(D`$x+1$, $x^2+x+1$ og $x^3+x^2+x+1$`, D`$x^{n-1}+\text{…}+x+1$. Ganger vi med $x-1$, opphever alle leddene hverandre unntatt $x^n$ og $-1$.`, D`Sett $x=2$ og $n=10$: $\frac{2^{10}-1}{2-1}=1023$.`) }
    ] }
  ],
  sam: [
    D`Et polynom er en sum av ledd $ax^n$. Leddet av høyest grad bestemmer hvordan grafen går langt ute.`,
    D`Et faktorisert polynom viser nullpunktene. En dobbel faktor gir et nullpunkt uten fortegnsskifte.`,
    D`Polynomdivisjon: del, gang tilbake, trekk fra med parentes, flytt ned. Skriv $0x$ der et ledd mangler.`,
    D`Resten når $P(x)$ deles på $x-a$, er $P(a)$. Er $P(a)=0$, er $x-a$ en faktor.`,
    D`Tredjegradslikning: prøv tall som går opp i konstantleddet, del, og løs andregradslikningen som blir igjen.`,
    D`Ulikhet: samle på én side, faktoriser og bruk fortegnslinje.`] }
]];
}
