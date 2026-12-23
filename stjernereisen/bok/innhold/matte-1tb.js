/* Lærebok: Matte 1T, kapittel 5–8. Se matte-1t.js for figurhjelperne. */
{
const { D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-1t"].hj;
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
        { f: F.svg(210, 208, `<rect x="40" y="28" width="164" height="164" fill="${FARGE.gul}" fill-opacity=".25" stroke="${FARGE.ink}" stroke-width="2.2"/><rect x="40" y="28" width="112" height="112" fill="${FARGE.bla}" fill-opacity=".4" stroke="${FARGE.ink}" stroke-width="2.2"/><rect x="152" y="140" width="52" height="52" fill="${FARGE.turkis}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="2.2"/>` + F.tx(96, 90, "(a − b)²", { s: 18 }) + F.tx(178, 90, "b", { s: 16 }) + F.tx(178, 171, "b²", { s: 16 }) + F.tx(96, 171, "b", { s: 16 }) + F.tx(122, 20, "a", { s: 17, f: "rod" }) + F.tx(28, 116, "a", { s: 17, f: "gronn" }), { alt: "Kvadrat med side a der to striper med bredde b er tatt bort", maks: 250 }), t: D`$(a-b)^2=a^2-2ab+b^2$` }], t: D`Til høyre er hele kvadratet $a^2$. Vi tar bort to striper med arealet $ab$. Da har vi trukket fra hjørnet $b^2$ to ganger, og må legge det til igjen én gang.` },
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
      Et kvadrat er aldri negativt. Derfor er $(x-4)^2$ minst når det er null, og det skjer når $x=4$. Uttrykket $(x-4)^2-13$ kan altså aldri bli mindre enn $-13$. Uten å tegne vet vi at grafen til $f(x)=x^2-8x+3$ har **bunnpunktet** $(4,\,-13)$.`,
      { f: graf({ x: [-1, 9], y: [-15, 6], stegY: 5, h: 270, f: [{ f: x => (x - 4) ** 2 - 13, navn: "f(x) = (x − 4)² − 13", navnX: 7.6, ved: -1, dx: -62, dy: 74 }], punkt: [{ x: 4, y: -13, farge: "rod" }, { x: 4 + Math.sqrt(13), y: 0, farge: "gronn" }, { x: 4 - Math.sqrt(13), y: 0, farge: "gronn" }], linje: [{ x1: 4, y1: -15, x2: 4, y2: 6, farge: "graa", stiplet: true }] }, M => tx(M.X(4) - 8, M.Y(-13) + 5, "(4, −13)", { f: "rod", s: 15.5, a: "end" })), t: D`Bunnpunktet er i $x=4$, midt mellom de to nullpunktene. Avstanden ut til hvert av dem er $\sqrt{13}$.` },
      { eks: D`Skriv $f(x)=2x^2-12x+13$ med et fullstendig kvadrat, og finn bunnpunktet.`, los: [
        D`Regelen krever at tallet foran $x^2$ er 1. Sett 2 utenfor i de to første leddene: $f(x)=2(x^2-6x)+13$.`,
        D`Inni parentesen: $x^2-6x=(x-3)^2-9$. Da er $f(x)=2\left((x-3)^2-9\right)+13$.`,
        D`Gang 2 inn i **begge** leddene: $f(x)=2(x-3)^2-18+13=2(x-3)^2-5$.`,
        D`Den minste verdien er $-5$, og den får vi når $x=3$. Bunnpunktet er $(3,\,-5)$.`] },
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
      { grad: 4, sp: D`Skriv $f(x)=-3x^2+12x-5$ med et fullstendig kvadrat. Hva er den største verdien?`, svar: D`$-3(x^2-4x)-5=-3\left((x-2)^2-4\right)-5=-3(x-2)^2+7$. Største verdi er 7, når $x=2$.` },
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
      D`### Å finne ukjente tall i en identitet
      Når to andregradsuttrykk er like for *alle* $x$, må tallene foran $x^2$, foran $x$ og konstantleddene være like hver for seg. Ellers ville grafene ikke ligget oppå hverandre. Det gir en nyttig metode.`,
      { eks: D`Finn $a$ og $b$ slik at $x^2+ax+12=(x+3)(x+b)$ er en identitet.`, los: [
        D`Gang ut høyresiden: $(x+3)(x+b)=x^2+(b+3)x+3b$.`,
        D`Konstantleddene må være like: $3b=12$, så $b=4$.`,
        D`Tallene foran $x$ må være like: $a=b+3=7$. Altså er $x^2+7x+12=(x+3)(x+4)$.`] },
      { feil: D`Uttrykket $\frac{x}{2}+\frac{x}{3}$ ganges med 6 og blir $3x+2x=5x$.`, rett: D`I et **uttrykk** er det ingen andre side som kan ganges med det samme. Ganger du med 6, får du noe som er seks ganger så stort. Du må bruke fellesnevner: $\frac{3x}{6}+\frac{2x}{6}=\frac{5x}{6}$. Å gange bort nevnere er bare lov i likninger.` },
      { tenk: D`Er $\frac{x^2-x}{x}=x-1$ en identitet? Hva skjer når $x=0$?`, svar: D`Venstresiden har ikke mening når $x=0$. For alle andre $x$ er de to sidene like. Vi kaller den en identitet, men skriver gjerne $x\neq 0$ ved siden av.` }
    ], oppg: [
      { grad: 2, sp: D`Lag et uttrykk, en likning, en identitet og en funksjon som alle inneholder $2x+6$.`, linjer: 4, svar: D`For eksempel: uttrykk $2x+6$, likning $2x+6=0$, identitet $2x+6=2(x+3)$ og funksjon $f(x)=2x+6$.` },
      { grad: 4, sp: D`Vis at $\left(\frac{a+b}{2}\right)^2-\left(\frac{a-b}{2}\right)^2=ab$ er en identitet.`, svar: D`Venstresiden er $\frac{(a^2+2ab+b^2)-(a^2-2ab+b^2)}{4}=\frac{4ab}{4}=ab$.` },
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

      Skriv også mellomregningen slik at en annen kan følge den. Ett steg per linje er nok. Den som hopper over tre steg på en gang, sparer ti sekunder og bruker ti minutter på å lete etter fortegnsfeilen. På eksamen får du dessuten uttelling for riktig metode selv om det siste tallet er galt, men bare når metoden synes på arket.`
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
]];
}
