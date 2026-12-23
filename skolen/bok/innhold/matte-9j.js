/* Matte 9, kapittel 10: Algebra på vei mot 10. trinn. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Konjugatsetningen: et kvadrat uten hjørnet, klippet og lagt om til et rektangel
const KONJ = () => { const a = 112, b = 42, x = 34, y = 24, x2 = 236; let u = R(x, y, a, a - b, "bla", { o: .3 }) + R(x, y + a - b, a - b, b, "gul", { o: .5 }) + R(x + a - b, y + a - b, b, b, "none", { w: 1.4, stiplet: true }); u += tx(x + a / 2, 17, "a", { s: 18 }) + tx(17, y + a / 2 + 6, "a", { s: 18 }) + tx(x + a - b / 2, y + a - b / 2 + 6, "b²", { s: 16, f: "graa" }); u += L(x + a + 14, y + a / 2, x2 - 16, y + a / 2, { pil: true, b: 2.4 }); u += R(x2, y, a, a - b, "bla", { o: .3 }) + R(x2 + a, y, b, a - b, "gul", { o: .5 }) + tx(x2 + a / 2, 17, "a", { s: 18 }) + tx(x2 + a + b / 2, 17, "b", { s: 18 }) + tx(x2 + a + b + 9, y + (a - b) / 2 + 6, "a − b", { s: 16, a: "start" }); return svg(452, 146, u, "Et kvadrat med side a der et hjørne med side b er borte. Bitene legges om til et rektangel med sidene a pluss b og a minus b", 480); };
// To striper trekkes fra, og hjørnet er trukket fra to ganger
const STRIPER = () => { const k = 15, x = 34, y = 24; let u = R(x, y, 8 * k, 7 * k, "bla", { o: .3 }) + R(x + 8 * k, y, 2 * k, 7 * k, "gul", { o: .5 }) + R(x, y + 7 * k, 8 * k, 3 * k, "gul", { o: .5 }) + R(x + 8 * k, y + 7 * k, 2 * k, 3 * k, "rod", { o: .5 }); u += tx(x + 4 * k, y + 4 * k, "56", { s: 20 }) + tx(x + 9 * k, y + 4 * k, "14", { s: 16 }) + tx(x + 4 * k, y + 8.9 * k, "24", { s: 16 }) + tx(x + 9 * k, y + 8.9 * k, "6", { s: 16 }) + tx(x + 4 * k, 17, "8", { s: 16 }) + tx(x + 9 * k, 17, "2", { s: 16 }) + tx(20, y + 4 * k, "7", { s: 16 }) + tx(20, y + 8.9 * k, "3", { s: 16 }); return svg(196, 184, u, "Et kvadrat med side 10 delt i 8 og 2 bortover og 7 og 3 nedover", 230); };
// Gange med -1: tallinja speiles om null
const SPEIL = () => { const X = v => 210 + v * 30, y = 74; let s = L(14, y, 406, y, { pil: true }); for (let v = -6; v <= 6; v++) s += L(X(v), y - 5, X(v), y + 5) + (v % 2 === 0 || [2, 5, -2, -5].includes(v) ? tx(X(v), y + 24, tall(v), { s: 15, f: v === 2 || v === -2 ? "bla" : v === 5 || v === -5 ? "rod" : "ink" }) : ""); const bue = (a, h, f) => P(`M${X(a)} ${y - 9}Q${X(0)} ${y - h} ${X(-a)} ${y - 9}`, "none", { k: f, w: 2.4 }) + C(X(a), y, 6, f, { k: f }) + C(X(-a), y, 6, f, { k: f }); return svg(420, 106, s + bue(5, 118, "rod") + bue(2, 56, "bla"), "Tallinje der 2 speiles til minus 2 og 5 til minus 5", 470); };
// Fire trekanter i hjørnene av et kvadrat med side a + b
const BEV = (a = 44, b = 84) => { const s = a + b, o = 22, T3 = p => P(`M${p.map(q => (o + q[0]) + " " + (o + q[1])).join("L")}z`, "gul", { o: .5 }); const u = R(o, o, s, s, "var(--kort)", { o: 1, w: 2.4 }) + T3([[0, 0], [a, 0], [0, b]]) + T3([[a, 0], [s, 0], [s, a]]) + T3([[s, a], [s, s], [b, s]]) + T3([[b, s], [0, s], [0, b]]) + tx(o + s / 2, o + s / 2 + 7, "c²", { s: 22, f: "rod" }) + tx(o + a / 2, 15, "a", { s: 17 }) + tx(o + a + b / 2, 15, "b", { s: 17 }) + tx(10, o + b / 2 + 5, "b", { s: 17 }) + tx(10, o + b + a / 2 + 5, "a", { s: 17 }); return svg(s + 32, s + 30, u, "Kvadrat med side a pluss b. Fire like trekanter ligger i hjørnene, og midt i er det et skrått kvadrat, c i andre", 200); };
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Algebra på vei mot 10. trinn", laer: [
    "Gange ut to parenteser og forklare hvorfor det blir fire ledd",
    "Bruke og bevise kvadratsetningene og konjugatsetningen",
    "Faktorisere enkle uttrykk, og bruke det til hoderegning og likninger",
    "Løse likningssett med to ukjente på tre måter",
    "Løse ulikheter, også når du må dele på et negativt tall"],
  inn: [
    { les: "Bilag 10: Øvelsesturen", av: "«Terna», torsdag 18. juni 1959. Astri Vollans håndskrift", tekst: D`- *09.00* Fra Tangnes langs land til Utholmen, 14,4 nautiske mil. Vind SV, tvers inn. Full seilføring.
      - *11.15* Framme. Spiste.
      - *12.00* Samme vei hjem. Samme vind, tvers inn fra andre siden. Samme seil.
      - *16.00* I havn.

      *Notat med blyant i margen:* «Slurv! Samme vei, samme vind, samme båt. Da er tiden den samme. K. S.»` },
    D`2 timer og 15 minutter ut, 4 timer hjem. Regattasjefen mener at noe må være feil skrevet. Før du svarer, trenger du et verktøy som finner *to* ukjente tall på en gang. Det kommer i 10D.

    Kapittel 10, 11 og 12 er en forsmak på 10. trinn. Du trenger ikke kunne alt utenat nå.`],
  del: [
/* ---------------------------------------------------------------- 10A */
  { navn: "Parentes ganger parentes", ferd: ["m9-parenteser"], antall: [1, 1, 0, 1, 0], inn: [
      D`Du har ganget tall ved å dele et rektangel i fire felter: $23\cdot 14$ blir $20\cdot 10$, $\;20\cdot 4$, $\;3\cdot 10$ og $3\cdot 4$. Nå gjør vi det samme med bokstaver. Det er ikke en ny regel, bare den samme sett litt mer på avstand. Et rektangel har sidene $x+3$ og $x+2$.`,
      { f: felt([4, 3], [4, 2], ["x²", "3x", "2x", "6"], { navnB: ["x", "3"], navnH: ["x", "2"], k: 30, alt: "Rektangel med sidene x pluss 3 og x pluss 2, delt i fire felter" }), t: D`$(x+3)(x+2)=x^2+3x+2x+6=x^2+5x+6$` },
      D`De fire feltene er alle parene du kan lage med ett ledd fra hver parentes. $x^2$ er arealet av et kvadrat, $3x$ og $2x$ er striper, og 6 er det lille hjørnet. Derfor kan du klare deg uten tegning:`,
      { regel: D`Gang **hvert** ledd i den første parentesen med **hvert** ledd i den andre:

        $$(a+b)(c+d)=ac+ad+bc+bd$$

        Legg sammen like ledd til slutt.`, navn: "Å gange ut to parenteser" },
      D`Rektangelet virker bare for positive lengder, men regelen gjelder alle tall. Grunnen er at $(c+d)$ er ett tall. Da kan du bruke det du alt vet om å gange inn i en parentes, to ganger på rad:

      $$(a+b)(c+d)=a(c+d)+b(c+d)$$

      Først fordeler du den ene parentesen, så den andre. Er det tre ledd i den ene parentesen, blir det seks produkter, og med tre i begge blir det ni. Skriv dem alltid i samme rekkefølge, så glemmer du ingen av dem.

      ### Når det står minus
      Hvordan kan minus ganger minus bli et tall som skal legges *til*? Se på $8\cdot 7$ som $(10-2)(10-3)$. Vi starter med hele kvadratet, 100, og fjerner to striper.`,
      { f: STRIPER(), t: "Hele kvadratet er 10 ganger 10. Det blå er 8 ganger 7." },
      D`Stripa til høyre er $2\cdot 10=20$, og stripa nederst er $3\cdot 10=30$. Tar vi bort begge, har vi fjernet det røde hjørnet *to ganger*. Det må legges til igjen én gang: $100-20-30+6=56$. Det er dette 6-tallet som er $(-2)\cdot (-3)$. Regelen gjelder altså også med minus, så lenge hvert tall tar med seg fortegnet sitt.`,
      { eks: D`Gang ut a) $(x-4)(x+3)$ og b) $(2x-3)(x-5)$.`, los: [
        D`a) $x^2+3x-4x-12=x^2-x-12$`,
        D`b) $2x^2-10x-3x+15=2x^2-13x+15$`,
        D`Prøv med et tall. For $x=1$ i b: $(2-3)(1-5)=4$ og $2-13+15=4$. Det stemmer. En slik prøve beviser ikke at svaret er riktig, men den avslører nesten alle feil.`] },
      { eks: D`En plen er 4 meter lengre enn den er bred. Rundt den er det en sti som er 1 meter bred. Hvor stort er arealet av stien?`, los: [
        D`Kall bredden $x$. Plenen er $x(x+4)=x^2+4x$.`,
        D`Med sti blir begge sidene 2 meter lengre: $(x+2)(x+6)=x^2+8x+12$.`,
        D`Stien er forskjellen: $x^2+8x+12-(x^2+4x)=4x+12$. Er plenen 6 meter bred, blir stien 36 m².`] },
      { feil: D`$(x+3)(x+2)=x^2+6$`, rett: D`Her er to av fire felter glemt. Prøv med $x=1$: $4\cdot 3=12$, men $1+6=7$. En slik prøve tar fem sekunder.` }
    ], oppg: [
      O(1, abc(D`Gang ut.`, "$x(x+7)$", "$3(2x-5)$", "$(x+4)(x+5)$"), svar("$x^2+7x$", "$6x-15$", "$x^2+9x+20$")),
      O(2, D`Tegn et rektangel med fire felter, og regn ut $17\cdot 12$ som $(10+7)(10+2)$.`, D`$100+20+70+14=204$`),
      O(3, abc(D`Gang ut og trekk sammen.`, "$(x-6)(x-2)$", "$(3x+1)(x-4)$", "$(x+2)(x+3)-x^2$"), svar("$x^2-8x+12$", "$3x^2-11x-4$", "$5x+6$")),
      O(3, D`Løs likningen $(x+2)(x+3)=x(x+8)$. Hva skjer med $x^2$?`, D`$x^2+5x+6=x^2+8x$. $x^2$ er på begge sider og forsvinner: $6=3x$, så $x=2$. Prøve: $4\cdot 5=20$ og $2\cdot 10=20$.`),
      O(4, D`En elev skriver $(x-3)(x-5)=x^2-8x-15$. Vis med et tall at det er feil, og forklar hen hvorfor det siste leddet skal være positivt.`, D`For $x=3$ er venstre side 0, men høyre side er $9-24-15=-30$. $(-3)\cdot (-5)=15$: De to stripene som fjernes, overlapper, og overlappen må legges til igjen.`),
      O(4, D`Ta fire hele tall etter hverandre, for eksempel 5, 6, 7 og 8. Gang de to ytterste og de to midterste. Hva er forskjellen? Prøv med flere, og bevis det du finner.`, D`Forskjellen er alltid 2. Kall tallene $n$, $\;n+1$, $\;n+2$ og $n+3$. $(n+1)(n+2)=n^2+3n+2$ og $n(n+3)=n^2+3n$.`),
      O(5, D`Fingergange: For å regne $7\cdot 8$ holder du opp 2 fingre på den ene hånda (7 er 2 mer enn 5) og 3 på den andre. De fingrene som er oppe, er tiere: 5 tiere. De som er nede, ganger du: $3\cdot 2=6$. Svaret er 56. Prøv med $6\cdot 9$. Bevis at det alltid virker for tall fra 5 til 10.`, D`$6\cdot 9$: 1 og 4 oppe gir 50, $4\cdot 1=4$, altså 54. Bevis: Med $x$ og $y$ fingre oppe er tallene $5+x$ og $5+y$. Metoden gir $10(x+y)+(5-x)(5-y)$. Ganget ut blir det $25+5x+5y+xy$, som er $(5+x)(5+y)$.`)
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "Kvadratsetningene", ferd: ["m9-kvadratsetninger"], antall: [1, 1, 1, 0, 1], inn: [
      D`Tre tilfeller av parentes ganger parentes dukker opp så ofte at de har fått egne navn. Du kan alltid gange ut på vanlig måte, men det går fortere når du kjenner dem igjen. Det blir særlig nyttig når du skal gå *baklengs*, fra svaret til parentesene.`,
      { f: felt([4, 2], [4, 2], ["a²", "ab", "ab", "b²"], { navnB: ["a", "b"], navnH: ["a", "b"], k: 27, alt: "Kvadrat med side a pluss b, delt i a i andre, b i andre og to rektangler a ganger b" }), t: D`$(a+b)^2$ er to kvadrater og *to* like rektangler.` },
      D`Bytter vi $b$ med $-b$, blir de to rektanglene negative, men $(-b)^2=b^2$ er fortsatt positivt. Det er de samme stripene som i 10A.

      Den tredje setningen gjelder når parentesene er like bortsett fra fortegnet i midten. Ganger du ut, får du $a^2-ab+ab-b^2$, og de to midterste går mot hverandre. Du kan også se det. Klipp hjørnet $b^2$ ut av et kvadrat, og flytt den gule biten:`,
      { f: KONJ(), t: D`$a^2-b^2$ er det samme arealet som $(a+b)(a-b)$.` },
      { regel: D`$$(a+b)^2=a^2+2ab+b^2$$
        $$(a-b)^2=a^2-2ab+b^2$$
        $$(a+b)(a-b)=a^2-b^2$$

        De to første heter første og andre kvadratsetning. Den siste heter konjugatsetningen. Leddet $2ab$ kalles det dobbelte produktet.`, navn: "Kvadratsetningene" },
      { eks: D`Regn ut i hodet: a) $31^2$ b) $39^2$ c) $28\cdot 32$`, los: [
        D`a) $(30+1)^2=900+60+1=961$`,
        D`b) $(40-1)^2=1600-80+1=1521$`,
        D`c) $(30-2)(30+2)=900-4=896$`] },
      { eks: D`Gang ut $(3x-2)^2$ og $(2x+7)(2x-7)$.`, los: [
        D`Her er $a=3x$ og $b=2$: $(3x)^2-2\cdot 3x\cdot 2+2^2=9x^2-12x+4$. Husk at hele $3x$ skal opphøyes.`,
        D`$(2x)^2-7^2=4x^2-49$`] },
      D`### Tall som slutter på 5
      $35^2=1225$, $\;45^2=2025$ og $65^2=4225$. Alle slutter på 25. Tallet foran får du ved å gange tieren med tallet etter: $3\cdot 4=12$, $\;4\cdot 5=20$ og $6\cdot 7=42$. Første kvadratsetning forklarer hvorfor det alltid virker. Et tall med tiersiffer $n$ som slutter på 5, er $10n+5$:

      $$(10n+5)^2=100n^2+100n+25=100\cdot n(n+1)+25$$

      For $n=9$ får du $9\cdot 10=90$, altså $95^2=9025$. Slik er det med mange knep i hoderegning. De ser ut som magi helt til noen skriver dem med bokstaver. Da ser du ikke bare *at* knepet virker, men også når det slutter å virke.

      ### Kjenn dem igjen baklengs
      Er $x^2+10x+25$ et kvadrat? Se på endene: $x^2$ er $x$ i andre, og 25 er 5 i andre. Kontroller så midten: $2\cdot x\cdot 5=10x$. Den stemmer med leddet i midten, så uttrykket kan skrives som $(x+5)^2$. Med $x^2+12x+25$ stemmer ikke midten, og da er det ikke et kvadrat, selv om endene ser riktige ut. Kontroller derfor alltid midten. Det er den folk glemmer begge veier, både når de ganger ut, og når de skal tilbake igjen.`,
      { eks: D`Bevis Pytagoras uten å flytte på noe. Fire like rettvinklede trekanter med katetene $a$ og $b$ ligger i hjørnene av et kvadrat med side $a+b$. Midt i ligger $c^2$.`, f: BEV(), los: [
        D`Hele kvadratet regnet på én måte: $(a+b)^2=a^2+2ab+b^2$.`,
        D`På en annen måte: $c^2+4\cdot \frac{ab}{2}=c^2+2ab$.`,
        D`Det er samme areal, så $a^2+2ab+b^2=c^2+2ab$. Trekk fra $2ab$, og du har $a^2+b^2=c^2$.`] },
      { feil: D`$(x+3)^2=x^2+9$`, rett: D`Det dobbelte produktet mangler: $x^2+6x+9$. Prøv med $x=1$: $4^2=16$, men $1+9=10$.` }
    ], oppg: [
      O(1, abc(D`Gang ut.`, "$(x+6)^2$", "$(x-1)^2$", "$(x+8)(x-8)$"), svar("$x^2+12x+36$", "$x^2-2x+1$", "$x^2-64$")),
      O(2, D`Regn ut uten kalkulator: a) $42^2$ b) $58^2$ c) $47\cdot 53$`, D`a) $1600+160+4=1764$ b) $3600-240+4=3364$ c) $2500-9=2491$`),
      O(3, D`Hva mangler? a) $x^2+\ldots+81=(x+9)^2$ b) $4x^2-12x+\ldots =(2x-3)^2$`, D`a) $18x$ b) 9`),
      O(3, D`Trekk sammen $(2x+5)^2-(2x-5)^2$. Bruk svaret til å regne ut $205^2-195^2$ i hodet.`, D`$40x$. Med $x=100$: 4000.`),
      O(4, D`Et kvadratisk bilde med side $x$ cm får en ramme som er 3 cm bred. Vis at arealet av ramma er $12x+36$. Forklar formelen med en tegning uten å bruke kvadratsetningen.`, D`$(x+6)^2-x^2=12x+36$. Tegning: fire striper på $3\cdot x$ langs sidene og fire hjørner på $3\cdot 3$.`),
      O(4, D`Er $(a-b)^2=a^2-b^2$ alltid feil? Finn alle tilfellene der det stemmer.`, D`$a^2-2ab+b^2=a^2-b^2$ gir $2b^2=2ab$. Det stemmer når $b=0$, og når $a=b$ (da er begge sidene 0). Ellers aldri.`),
      O(5, D`Ta et oddetall, opphøy det i andre og trekk fra 1. Svaret er alltid delelig med 8. Undersøk noen, og bevis det. Skriv oddetallet som $2n+1$.`, D`$(2n+1)^2-1=4n^2+4n=4n(n+1)$. Av to tall etter hverandre er ett et partall, så $n(n+1)$ er delelig med 2. Da er hele tallet delelig med 8.`),
      O(5, D`I kapittel 3 undersøkte du trekanter med sidene $m^2-n^2$, $\;2mn$ og $m^2+n^2$. Bevis at de alltid er rettvinklede. Finn så en med hypotenusen 29.`, D`Kateter: $(m^2-n^2)^2+(2mn)^2=m^4+2m^2n^2+n^4$. Hypotenus: $(m^2+n^2)^2$ er det samme. $m=5$ og $n=2$ gir 21, 20 og 29.`)
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Faktorisering", ferd: ["m9-faktorisering"], antall: [0, 1, 1, 0, 0], inn: [
      D`Å **faktorisere** er å gjøre et uttrykk om til et gangestykke. Nå er arealet kjent, og du skal finne sidene. Det er vanskeligere enn å gange ut, på samme måte som det er lettere å blande maling enn å skille den. Til gjengjeld kan du alltid kontrollere: Gang ut igjen. Får du ikke det du startet med, er det noe galt.

      Prøv disse tre, i denne rekkefølgen:

      1. **Felles faktor.** Er det et tall eller en bokstav i alle leddene? $6x^2+9x=3x(2x+3)$
      2. **To kvadrater med minus mellom.** $x^2-49=(x+7)(x-7)$
      3. **Sum og produkt.** $x^2+7x+12$ er litt mer arbeid.`,
      { f: felt([4, 3], [4, 4], ["x²", "?", "?", "12"], { navnB: ["x", "?"], navnH: ["x", "?"], k: 25, ky: 23, alt: "Rektangel med feltene x i andre, 12 og to ukjente" }), t: D`De to ukjente feltene skal være $7x$ til sammen, og tallene på sidene skal gi 12 når de ganges.` },
      D`Kall de to ukjente tallene $m$ og $n$, og gang ut: $(x+m)(x+n)=x^2+nx+mx+mn=x^2+(m+n)x+mn$. Tallet foran $x$ er altså *summen* av dem, og tallet til slutt er *produktet*. Leter du etter faktorene, må du finne to tall som passer til begge.`,
      { regel: D`$x^2+px+q=(x+m)(x+n)$ når

        $$m+n=p \quad \text{og} \quad m\cdot n=q$$

        Skriv opp alle par av hele tall som har produktet $q$, og let etter summen $p$ blant dem.`, navn: "Sum og produkt" },
      { eks: D`Faktoriser a) $x^2+7x+12$ og b) $x^2-3x-28$.`, los: [
        D`a) Par med produkt 12: 1 og 12, 2 og 6, 3 og 4. Summen 7 har bare 3 og 4: $(x+3)(x+4)$.`,
        D`b) Produktet er negativt, så tallene har ulikt fortegn: 1 og −28, 2 og −14, 4 og −7. $4+(-7)=-3$. Svaret er $(x+4)(x-7)$.`,
        D`Kontroll av b: $x^2-7x+4x-28=x^2-3x-28$.`] },
      D`Fortegnene forteller deg mye før du begynner å lete:

      - Er produktet *positivt*, har de to tallene samme fortegn som summen.
      - Er produktet *negativt*, har de ulikt fortegn, og det største (uten fortegn) har samme fortegn som summen.

      Det er ikke alltid det finnes noen hele tall som passer. $x^2+5x+3$ kan ikke faktoriseres med hele tall, for eneste par med produkt 3 er 1 og 3 (og −1 og −3), og ingen av dem har summen 5. På videregående lærer du en formel for slike tilfeller. Her holder det å kunne si at det ikke går med hele tall, og vise hvorfor.

      ### Hva er det godt for?
      Er et produkt null, må minst én av faktorene være null. Ingen andre tall enn 0 har den egenskapen. Derfor kan faktorisering løse likninger som du ikke kan løse ved å flytte ledd:`,
      { eks: D`Et rektangel er 3 meter lengre enn det er bredt, og arealet er 40 m². Finn sidene.`, los: [
        D`Kall bredden $x$: $x(x+3)=40$, altså $x^2+3x-40=0$.`,
        D`Sum 3 og produkt −40: 8 og −5. $(x+8)(x-5)=0$.`,
        D`Enten er $x+8=0$ eller så er $x-5=0$. $x=-8$ eller $x=5$.`,
        D`En bredde kan ikke være negativ. Sidene er 5 m og 8 m.`] },
      { feil: D`$x^2+9=(x+3)(x+3)$`, rett: D`Det blir $x^2+6x+9$. En sum av to kvadrater kan ikke faktoriseres med vanlige tall. Det er bare *forskjellen* mellom to kvadrater som kan det.` }
    ], oppg: [
      O(1, D`Faktoriser: a) $5x+35$ b) $8a-12$ c) $x^2+6x$`, D`a) $5(x+7)$ b) $4(2a-3)$ c) $x(x+6)$`),
      O(2, D`Faktoriser: a) $x^2-81$ b) $3x^2-12x$ c) $36-y^2$`, D`a) $(x+9)(x-9)$ b) $3x(x-4)$ c) $(6+y)(6-y)$`),
      O(3, D`Faktoriser: a) $x^2+9x+20$ b) $x^2-10x+21$ c) $x^2+2x-24$`, D`a) $(x+4)(x+5)$ b) $(x-3)(x-7)$ c) $(x+6)(x-4)$`),
      O(3, D`Regn ut i hodet ved å faktorisere: a) $65^2-35^2$ b) $7\cdot 18+7\cdot 82$`, D`a) $100\cdot 30=3000$ b) $7\cdot 100=700$`),
      O(4, D`En elev faktoriserer $12x+18$ til $2(6x+9)$. Er det galt? Hva ville du sagt?`, D`Det er riktig, men ikke ferdig: $6x+9$ har 3 som felles faktor. $6(2x+3)$.`),
      O(4, D`Finn alle hele tall $k$ som gjør at $x^2+kx+12$ kan faktoriseres med hele tall.`, D`$k$ er summen av to hele tall med produkt 12: 13, 8, 7, −13, −8 og −7.`),
      O(4, D`Ta et tosifret tall. Bytt om sifrene, og trekk det minste fra det største. Hvorfor er svaret alltid delelig med 9?`, D`Med sifrene $a$ og $b$: $(10a+b)-(10b+a)=9a-9b=9(a-b)$.`),
      O(5, D`Er 9991 et primtall? Det kan ta lang tid å prøve seg fram. Se heller på hvor nær tallet er 10 000.`, D`Nei. $9991=100^2-3^2=103\cdot 97$.`),
      O(5, D`Lag en andregradslikning som har løsningene 2 og −6. Lag så en som bare har løsningen 4.`, D`$(x-2)(x+6)=0$, altså $x^2+4x-12=0$. $(x-4)^2=0$, altså $x^2-8x+16=0$.`)
    ] },
/* ---------------------------------------------------------------- 10D */
  { navn: "Likningssett", ferd: ["m9-likningssett"], antall: [0, 0, 1, 0, 0], inn: [
      D`I en kiosk betaler én gjest 110 kr for to toast og en juice. Den neste betaler 70 kr for en toast og en juice. Hva koster hver av dem? Se hva som skiller de to bestillingene:`,
      { f: stang([{ d: [[4, "toast", "oransje"], [4, "toast", "oransje"], [3, "juice", "bla"]], navn: "110 kr" }, { d: [[4, "toast", "oransje"], [3, "juice", "bla"]], navn: "70 kr" }]), t: "Forskjellen er én toast. Den må koste 40 kr, og da koster juicen 30 kr." },
      D`Du har løst et **likningssett**: to likninger som skal stemme på samme tid. Med $t$ og $j$ ser det slik ut:

      $$\cases{2t+j=110 \\ t+j=70}$$

      Én likning med to ukjente har uendelig mange løsninger. For $t+j=70$ kan toasten koste 10, 20 eller 65,50. Det er den *andre* likningen som avgjør. Løsningen er derfor alltid et *par* med tall.

      ### Tre metoder
      Vi løser det samme settet på tre måter: $x+y=7$ og $y=2x-2$.

      **Grafisk.** Hver likning er en rett linje. Alle punktene på den ene passer i den første likningen, og alle på den andre passer i den andre. Bare skjæringspunktet passer i begge.`,
      { f: graf({ x: [-1, 8], y: [-3, 8], b: 330, steg: 1, f: [{ f: x => 7 - x, navn: "x + y = 7", navnX: 5.7 }, { f: x => 2 * x - 2, navn: "y = 2x − 2", navnX: 4.3, ved: -1 }], punkt: [{ x: 3, y: 4, navn: "(3, 4)" }] }), t: D`Løsningen er $x=3$ og $y=4$.` },
      D`**Innsetting.** $y$ er det samme tallet i begge likningene. Når vi vet at $y=2x-2$, kan vi bytte ut $y$ i den første: $x+(2x-2)=7$. Da er $3x=9$, så $x=3$ og $y=2\cdot 3-2=4$.

      **Addisjon.** To likninger kan legges sammen, venstre side for seg og høyre side for seg, for vi legger til like mye på begge sider. Målet er at en ukjent forsvinner.`,
      { eks: D`Løs likningssettet med addisjon:

        $$\cases{3x+2y=16 \\ 5x-y=18}$$`, los: [
        D`Legger vi sammen nå, forsvinner ingenting. Vi ganger den nederste med 2: $10x-2y=36$. *Alle* leddene må ganges.`,
        D`Nå er det $2y$ og $-2y$. Legg sammen: $13x=52$, så $x=4$.`,
        D`Sett inn i $5x-y=18$: $20-y=18$, så $y=2$.`,
        D`Prøve i den *andre* likningen: $3\cdot 4+2\cdot 2=16$. Det stemmer.`] },
      { tab: [["Metode", "Passer best når"], ["Grafisk", "du vil se hva som skjer, eller tilnærmet svar holder"], ["Innsetting", "en ukjent står alene, eller nesten alene"], ["Addisjon", "de ukjente står på samme side i begge"]] },
      { eks: D`Et fly bruker 2 timer på 1800 km i medvind og 2,5 timer på samme vei tilbake i motvind. Vinden er like sterk hele tiden. Hvor fort flyr det i stille luft, og hvor sterk er vinden?`, los: [
        D`Farten over bakken er $1800:2=900$ km/t den ene veien og $1800:2,5=720$ km/t den andre.`,
        D`Kall flyets egen fart $x$ og vinden $y$. I medvind legges de sammen, i motvind trekkes de fra: $x+y=900$ og $x-y=720$.`,
        D`Legg sammen: $2x=1620$, så $x=810$ og $y=90$.`,
        D`Vinden kan ikke ses på noen av tallene hver for seg. Den kommer fram når du sammenlikner to turer.`] },
      { feil: D`$x=4$. Ferdig.`, rett: D`Du er halvveis. Svaret er et par, og prøven må gjøres i begge likningene. Er linjene parallelle, finnes det ingen løsning. Er de samme linje, finnes det uendelig mange.` }
    ], oppg: [
      O(1, D`Hvilket par løser begge likningene $x+y=9$ og $x-y=3$: $(5,4)$, $\;(6,3)$ eller $(7,2)$?`, D`$(6,3)$`),
      O(2, abc(D`Løs med innsetting.`, "$y=3x$ og $x+y=20$", "$x=y+4$ og $2x+y=17$"), svar("$x=5$, $\\;y=15$", "$x=7$, $\\;y=3$")),
      O(2, D`To tall har summen 50 og differansen 14. Hvilke tall er det?`, D`32 og 18.`),
      O(3, abc(D`Løs med den metoden du mener passer best.`, "$2x+3y=19$ og $4x-3y=11$", "$3x+y=10$ og $2x-5y=1$"), svar("$x=5$, $\\;y=3$ (addisjon)", "$x=3$, $\\;y=1$ (innsetting med $y=10-3x$)")),
      O(3, D`To voksne og tre barn betaler 515 kr på et museum. Én voksen og fire barn betaler 470 kr. Finn prisene.`, D`Voksen 130 kr, barn 85 kr.`),
      O(4, D`En gammel kinesisk oppgave: I et bur er det fasaner og kaniner. Det er 35 hoder og 94 føtter. Hvor mange er det av hvert slag? Løs den med likningssett. Prøv så å løse den i hodet ved å tenke at alle kaninene reiser seg på to bein.`, D`23 fasaner og 12 kaniner. I hodet: Med to føtter hver blir det 70. De 24 som mangler, er to per kanin.`),
      O(4, D`Lag et likningssett der løsningen er $x=3$ og $y=-2$, og der begge likningene har både $x$ og $y$. Bytt med en annen.`, D`Velg venstre sider, og regn ut høyre side: $2x+y=4$ og $x-3y=9$, for eksempel.`),
      O(4, D`En elev løser $2x+y=8$ og $4x+2y=10$, og ender med $0=6$. Hva har skjedd? Hva ser du hvis du tegner linjene?`, D`Det finnes ingen løsning. Linjene $y=-2x+8$ og $y=-2x+5$ er parallelle.`),
      O(5, D`Tre venner veier koffertene sine to og to. Ada og Bo har 10 kg, Bo og Celine 13 kg, og Ada og Celine 11 kg. Hvor mye veier hver? Finn en metode som er raskere enn innsetting.`, D`Legg sammen alle tre: Hver koffert er med to ganger, så alle veier $34:2=17$ kg. Celine $17-10=7$, Ada $17-13=4$, Bo $17-11=6$.`)
    ] },
/* ---------------------------------------------------------------- 10E */
  { navn: "Ulikheter", ferd: ["m9-ulikheter"], antall: [1, 0, 1, 0, 0], inn: [
      D`En ulikhet løses som en likning, med ett unntak. Du kan legge til, trekke fra, gange og dele på begge sider, men ganger eller deler du med et *negativt* tall, må tegnet snus. Hvorfor?

      Å gange med $-1$ er å speile tallinja om null. Da bytter høyre og venstre plass. 2 er mindre enn 5, men $-2$ er *større* enn $-5$. To kuldegrader er varmere enn fem.`,
      { f: SPEIL(), t: "Rekkefølgen snus når alt speiles om null." },
      { regel: D`Når du ganger eller deler begge sider av en ulikhet med et **negativt** tall, må du **snu tegnet**.`, navn: "Når tegnet snus" },
      { eks: D`Løs $7-2x\geq 15$.`, f: intervall(-8, 2, [[null, -4, false, true]]), los: [
        D`Trekk fra 7: $-2x\geq 8$.`,
        D`Del på $-2$ og snu tegnet: $x\leq -4$.`,
        D`Prøv med et tall som er med: $x=-5$ gir $7+10=17$, og $17\geq 15$. Et som ikke er med: $x=0$ gir 7, som er for lite.`,
        D`Du kan også unngå det negative tallet: Legg til $2x$ og trekk fra 15, så står det $-8\geq 2x$. Da må $x\leq -4$.`] },
      D`### To krav på en gang
      Ofte skal et tall ligge *mellom* to grenser. Da gjør du det samme på alle tre stedene. $5<2x+1\leq 13$ gir $4<2x\leq 12$ og så $2<x\leq 6$.`,
      { f: intervall(0, 8, [[2, 6, false, true]]), t: D`$2<x\leq 6$. Åpen ring: ikke med. Fylt ring: med.` },
      { eks: D`En klatrehall tar 145 kr per besøk. Et årskort koster 2900 kr, og da er hvert besøk 25 kr for leie av utstyr. Uten kort er leien med i prisen. Når lønner kortet seg?`, los: [
        D`La $x$ være antall besøk. Kortet lønner seg når $2900+25x<145x$.`,
        D`$2900<120x$ gir $x>24,17$ (rundet av).`,
        D`Antall besøk er et helt tall, så kortet lønner seg fra og med 25 besøk. Med 24 besøk er det dyrere: 3500 mot 3480 kr.`] },
      D`Legg merke til den siste linja. Matematikken svarer $x>24,17$, men spørsmålet handler om besøk. Når du regner med personer, dager eller busser, må du alltid oversette svaret tilbake. Prøv alltid de to hele tallene på hver side av grensa.

      Tegnet snus bare når du *ganger eller deler hele ulikheten* med noe negativt. Det snus ikke fordi det står et minustegn et sted, og ikke når du trekker fra. $x-8<-3$ blir $x<5$ uten noe mer. Er du usikker, prøver du med to tall: ett fra løsningen din og ett utenfor. Det første skal passe i ulikheten du begynte med, det andre skal ikke.`,
      { feil: D`$-3x<12$ gir $x<-4$.`, rett: D`Tegnet skal snus: $x>-4$. Prøv med $x=0$: $0<12$ stemmer, så 0 må være med i løsningen, og det er den ikke når du skriver $x<-4$.` }
    ], oppg: [
      O(1, D`Løs, og tegn løsningen på en tallinje: a) $x+4>9$ b) $3x\leq 12$ c) $2x-1\geq 5$`, D`a) $x>5$ (åpen ring) b) $x\leq 4$ (fylt) c) $x\geq 3$ (fylt)`),
      O(2, D`Løs: a) $-x<3$ b) $10-4x>2$ c) $5-x\leq 2x-7$`, D`a) $x>-3$ b) $x<2$ c) $x\geq 4$`),
      O(3, D`Løs $-3\leq 2x+1<7$. Hvilke hele tall er løsninger?`, D`$-2\leq x<3$. Hele tall: −2, −1, 0, 1 og 2.`),
      O(3, D`En klasse har 8000 kr til en hyttetur. Hytta koster 2600 kr, og maten 180 kr per person. Hvor mange kan være med?`, D`$2600+180x\leq 8000$ gir $x\leq 30$. Høyst 30.`),
      O(4, D`En elev har fått karakterene 4, 5, 3 og 5. Hen vil ha et snitt på minst 4,5 etter den femte prøven. Hva må hen få? Hva hvis målet er 4,7?`, D`$17+x\geq 22,5$ gir $x\geq 5,5$, altså en sekser. For 4,7 må $x\geq 6,5$. Det går ikke.`),
      O(4, D`En elev løser $\frac{1}{x}<\frac{1}{2}$ slik: «Gang med $2x$ på begge sider: $2<x$.» Finn en løsning som er blitt borte, og forklar feilen.`, D`$x=-1$ gir $-1<\frac{1}{2}$, som stemmer. $2x$ kan være negativt, og da skulle tegnet vært snudd. Løsningen er $x>2$ eller $x<0$.`),
      O(5, D`Bevis at $a^2+b^2\geq 2ab$ for alle tall $a$ og $b$. Når er de like? Tips: Hva vet du om et kvadrat?`, D`$(a-b)^2\geq 0$ for alle tall. Gang ut: $a^2-2ab+b^2\geq 0$. Legg til $2ab$. De er like når $a=b$.`),
      O(5, D`Løs $x^2-5x<0$ ved å faktorisere.`, D`$x(x-5)<0$. Produktet er negativt når faktorene har ulikt fortegn. $x$ er alltid større enn $x-5$, så $x>0$ og $x-5<0$: $0<x<5$.`)
    ] },
/* ---------------------------------------------------------------- 10F */
  { navn: "Test deg selv", inn: [
      D`Algebra er et språk med få regler. Det som gjør oppgavene vanskelige, er å oversette. Bestem hva $x$ skal være, skriv det ned, og se etter hvor to ting er *like*. Der står likhetstegnet. I eksemplet under kommer algebraen og geometrien til hjelp for hverandre.`,
      { eks: D`En rettvinklet trekant har en hypotenus som er 2 cm lengre enn den lengste kateten. Den korteste kateten er 8 cm. Finn sidene.`, los: [
        D`Kall den lengste kateten $x$. Hypotenusen er $x+2$. Pytagoras: $x^2+8^2=(x+2)^2$.`,
        D`Første kvadratsetning: $x^2+64=x^2+4x+4$. $x^2$ forsvinner: $60=4x$, så $x=15$.`,
        D`Sidene er 8, 15 og 17 cm. Kontroll: $64+225=289=17^2$.`] },
      D`### Protokollen, linje 10
      Sand skriver i margen: *Samme vei, samme vind, samme båt. Da er tiden den samme.*

      Regn først ut farten over grunnen. Ut: $14,4:2,25=6,4$ knop. Hjem: $14,4:4=3,6$ knop. Forskjellen er så stor at den ikke kan komme av at noen har skrevet feil med et par minutter.

      Se på det Sand har glemt i lista si: samme vei, samme vind, samme båt. Vannet står ikke der, og det har han ikke tenkt på. Kall båtens fart gjennom vannet $x$, og vannets egen fart $y$. Så er det samme oppgave som flyet i 10D:

      $$\cases{x+y=6,4 \\ x-y=3,6}$$

      Legg sammen: $2x=10$, så $x=5,0$. Da er $y=1,4$. Båten seilte like fort begge veier. Det var *vannet* som flyttet seg, langs land og mot nordvest, med 1,4 knop. Kyststrømmen langs Norge går som regel nordover og er ofte svakere enn dette, men så sterk kan den være. Skriv *holder ikke*, og skriv 1,4 knop i margen. Loggboka er riktig ned til minuttet. Den som skrev «slurv», tenkte bare på det som synes.

      Tenk så på dette: En logg som slepes etter båten, teller mil gjennom vannet. Hva viser den når vannet selv er på vei et annet sted? Det Astri fant ut på torsdag, visste hun da hun la fra brygga på lørdag. Ta fram bilag 2 og 3, og se på dem en gang til før du leser kapittel 12.

      ### Før du begynner
      - Alle ledd med alle ledd. Tallet tar med seg fortegnet.
      - Faktorisering: felles faktor først, så kvadrater, så sum og produkt.
      - Løsningen på et likningssett er et par. Prøv i begge.
      - Snu tegnet når du deler på noe negativt.
      - Er du i tvil om to uttrykk er like, sett inn et tall.`
    ], oppg: [
      O(1, D`Gang ut: a) $(x+1)(x+8)$ b) $(x-5)^2$ c) $(x+10)(x-10)$`, D`a) $x^2+9x+8$ b) $x^2-10x+25$ c) $x^2-100$`),
      O(1, D`Faktoriser: a) $4x+20$ b) $x^2-16$`, D`a) $4(x+5)$ b) $(x+4)(x-4)$`),
      O(2, D`Løs likningssettet $x+y=12$ og $x-y=5$.`, D`$x=8,5$ og $y=3,5$`),
      O(2, D`Løs ulikheten $4-3x<19$.`, D`$x>-5$`),
      O(3, D`Regn ut $99\cdot 101$ og $99^2$ i hodet, og forklar hvordan du gjorde det.`, D`$100^2-1=9999$ og $10\,000-200+1=9801$.`),
      O(3, D`To pærer og fem epler veier 1150 g. Fire pærer og to epler veier 1100 g. Hvor mye veier hver frukt hvis alle av samme slag er like?`, D`Pære 200 g, eple 150 g.`),
      O(4, D`Fordi $x^2-9=(x+3)(x-3)$, sier en elev at $\frac{x^2-9}{x-3}=x+3$ for alle $x$. Prøv med $x=5$ og med $x=3$. Hva mener du?`, D`For $x=5$: $\frac{16}{2}=8$. Det stemmer. For $x=3$ blir nevneren null, og det kan man ikke dele på. Regelen gjelder for alle $x$ unntatt 3.`),
      O(4, D`En kajakkpadler bruker 1 time på 6 km med elva og 3 timer på samme vei mot. Hvor fort ville hen padlet i stille vann, og hvor lang tid ville turen fram og tilbake tatt da? Er det raskere eller tregere enn i elva?`, D`$x+y=6$ og $x-y=2$ gir 4 km/t og en strøm på 2 km/t. I stille vann: $12:4=3$ timer. I elva: 4 timer. Strømmen hjelper mindre enn den koster, for du er lenger i motstrømmen.`),
      O(5, D`Bevis at når du ganger to oddetall, blir svaret et oddetall. Skriv dem som $2m+1$ og $2n+1$.`, D`$(2m+1)(2n+1)=4mn+2m+2n+1=2(2mn+m+n)+1$. Det er et partall pluss 1.`)
    ] }
  ],
  sam: [
    D`$(a+b)(c+d)=ac+ad+bc+bd$. Fire felter, fire ledd.`,
    D`$(a+b)^2=a^2+2ab+b^2$, $\;(a-b)^2=a^2-2ab+b^2$ og $(a+b)(a-b)=a^2-b^2$.`,
    D`Å faktorisere er å gå baklengs. $x^2+px+q=(x+m)(x+n)$ når $m+n=p$ og $mn=q$.`,
    D`Et likningssett kan løses grafisk, med innsetting eller med addisjon. Svaret er et par.`,
    D`Tegnet i en ulikhet snus når du ganger eller deler med et negativt tall.`] }
]];
}
