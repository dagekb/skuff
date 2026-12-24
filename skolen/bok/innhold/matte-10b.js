/* Matte 10, kapittel 2: Likningssett. Tegnesakene og tallene i rammen står i matte-10.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
// To linjer i et lite koordinatsystem uten tall på aksene
const LITEN = (f, p, alt) => graf({ x: [-1, 6], y: [-1, 6], b: 190, h: 180, steg: 1, f, punkt: p ? [{ x: p[0], y: p[1] }] : [], maks: 200, alt });
// Kvitteringen fra 11. oktober: en lapp med en flekk
const LAPP = () => svg(300, 176, `<path d="M30 8H262L270 150L256 160L40 166L24 156z" fill="var(--kort)" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>` + F.tx(146, 38, "Lørdag 11. oktober", { s: 18 }) + F.tx(48, 72, "Sykler solgt:", { s: 17, a: "start", v: 600 }) + F.tx(246, 72, "9", { s: 18, a: "end" }) + F.tx(48, 99, "Barn, 400 kr:", { s: 17, a: "start", v: 600 }) + F.tx(48, 124, "Voksen, 900 kr:", { s: 17, a: "start", v: 600 }) + F.tx(48, 151, "I kassa:", { s: 17, a: "start" }) + F.tx(246, 151, "6600 kr", { s: 18, a: "end" }) + `<path d="M196 90q14 -10 34 -4t24 14t-6 22t-34 8t-26 -14t8 -26z" fill="${FARGE.oransje}" fill-opacity=".55"/><path d="M206 98q12 -6 24 0t10 14t-16 8t-20 -8t2 -14z" fill="${FARGE.oransje}" fill-opacity=".4"/>`, "En lapp der antall barnesykler og voksensykler er dekket av en kaffeflekk", 330);
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Likningssett", laer: [
    "Finne løsningen på et likningssett der to linjer krysser hverandre",
    "Løse likningssett med innsetting og med addisjon, og velge metode",
    "Kjenne igjen likningssett uten løsning og med uendelig mange",
    "Lage likningssett fra en praktisk situasjon og forklare hva svaret betyr"],
  inn: [D`September ble dyr. De førti syklene kostet 50 kroner stykket, verktøyet 3600 kroner, og i tillegg kom deler, strøm og plakater. For å ha noe å begynne med solgte de 32 andeler til 100 kroner og lånte 4000 kroner av FAU på skolen, uten renter. Den 30. september var det 790 kroner igjen på kontoen.

    Lørdag 11. oktober 2025 var første salgsdag. Barnesyklene kostet 400 kroner og voksensyklene 900. Om kvelden lå lappen fra kassa på benken, under en kopp:`,
    { f: LAPP() },
    D`Hvor mange var det av hvert slag? Det er to ukjente tall, og én opplysning er ikke nok til å finne dem. Men lappen gir to. Når to likninger skal stemme samtidig, har du et **likningssett**.`],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Løsningen i en graf", ferd: ["m10-sett-graf"], antall: [1, 1, 1, 0, 1], inn: [
      D`Jesper bestiller slanger til dekkene. Nettbutikken tar 45 kroner per slange og 150 kroner i frakt. Butikken i Hauksund tar 70 kroner per slange og ingen frakt. Hvor lønner det seg å handle?

      Kall antall slanger $x$ og prisen $y$. Da er $y=45x+150$ i nettbutikken og $y=70x$ i byen. Hver av dem er en rett linje. Alle punktene på den første linja er priser i nettbutikken, og alle punktene på den andre er priser i byen.`,
      { f: graf({ x: [0, 10], y: [0, 700], b: 440, h: 290, steg: 1, stegY: 100, xnavn: "slanger", ynavn: "kr", f: [{ f: x => 45 * x + 150, navn: "nettbutikken", navnX: 2.2, ved: 1 }, { f: x => 70 * x, navn: "byen", navnX: 3.2, ved: -1 }], punkt: [{ x: 6, y: 420, farge: "rod" }] }, M => tx(M.X(6) + 12, M.Y(420) + 22, "(6, 420)", { f: "rod", a: "start" })), t: "Linjene krysser hverandre ved 6 slanger. Før det er byen billigst, etterpå er nettbutikken det." },
      D`Punktet $(6,420)$ ligger på *begge* linjene. Da stemmer begge likningene for $x=6$ og $y=420$, og det gjør de ikke noe annet sted. Skjæringspunktet er altså løsningen på likningssettet

      $$\cases{y=45x+150\\y=70x}$$

      Kontroller alltid i begge likningene: $45\cdot 6+150=420$ og $70\cdot 6=420$.

      Grafen forteller mer enn løsningen. Skal Jesper ha 4 slanger, ser du at linja for byen ligger underst: 280 kroner mot 330. Skal han ha 20, er det motsatt: 1050 kroner på nettet mot 1400 i byen. Der linjene er langt fra hverandre, betyr valget mye. Nær krysset betyr det nesten ingenting, og da kan andre ting avgjøre, for eksempel hvor lenge han må vente.

      ### Når $y$ ikke står alene
      På lappen fra 11. oktober kan vi kalle antall barnesykler $x$ og antall voksensykler $y$. De ni syklene gir $x+y=9$, og pengene gir $400x+900y=6600$. For å tegne linjene, eller skrive dem inn i et graftegneprogram, kan du få $y$ alene:`,
      { eks: D`Løs likningssettet fra lappen grafisk.`, f: graf({ x: [0, 10], y: [0, 10], b: 330, h: 300, steg: 1, vis: 2, xnavn: "barn", ynavn: "voksen", f: [{ f: x => 9 - x, navn: "9 sykler", navnX: 7.2, ved: 1 }, { f: x => (6600 - 400 * x) / 900, navn: "6600 kr", navnX: 8.2, ved: 1, dy: 0 }], punkt: [{ x: 3, y: 6, farge: "rod" }] }, M => tx(M.X(3) + 8, M.Y(6) - 10, "(3, 6)", { f: "rod", a: "start" })), los: [
        D`Første likning: $y=9-x$.`,
        D`Andre likning: $900y=6600-400x$. Deler vi på 900 og forkorter, blir det $y=\frac{66-4x}{9}$.`,
        D`Linjene møtes i $(3,6)$. Kontroll: $3+6=9$ og $400\cdot 3+900\cdot 6=1200+5400=6600$.`,
        D`Det ble solgt 3 barnesykler og 6 voksensykler.`] },
      D`### Ett punkt, ingen eller alle
      To rette linjer kan ligge på tre måter i forhold til hverandre, og hver av dem sier noe om likningssettet.`,
      { rad: [{ f: LITEN([{ f: x => x }, { f: x => 5 - .6 * x }], [3.125, 3.125], "To linjer som krysser hverandre"), t: "Ulik stigning: én løsning." }, { f: LITEN([{ f: x => .7 * x + 2 }, { f: x => .7 * x }], null, "To parallelle linjer"), t: "Samme stigning, ulik start: ingen løsning." }, { f: LITEN([{ f: x => .7 * x + 1 }, { f: x => .7 * x + 1, stiplet: true, navn: "" }], null, "To linjer oppå hverandre"), t: "Samme linje to ganger: uendelig mange." }] },
      D`### Med et graftegneprogram
      Skriv inn likningene slik de står. De fleste programmene godtar også $x+y=9$. Deretter må du tilpasse aksene, slik at du ser krysset. Her hjelper det å tenke først: Med 9 sykler trenger ingen av aksene å gå lenger enn til 10. Finn så verktøyet eller kommandoen for *skjæring mellom to objekter*. Da får du punktet med mange desimaler, og du slipper å lese av på øyemål.`,
      { regel: D`- Et punkt der linjene krysser hverandre, er en løsning på likningssettet.
        - Få $y$ alene i begge likningene. Er stigningstallene ulike, finnes det nøyaktig én løsning.
        - Avlesing i en graf er ofte unøyaktig. Kontroller ved å sette inn i *begge* likningene.`, navn: "Grafisk løsning" },
      { tenk: D`To strømavtaler koster $1,10x+39$ og $1,10x+59$ kroner for $x$ kWh. Når blir den andre billigst? Svar uten å regne.`, svar: D`Aldri. Prisen per kWh er lik, så linjene er parallelle. Den andre er alltid 20 kroner dyrere.` }
    ], oppg: [
      O(1, D`Hvilket av punktene er løsningen på $y=2x-1$ og $y=x+3$? a) $(2,5)$ b) $(4,7)$ c) $(3,5)$`, D`b: $2\cdot 4-1=7$ og $4+3=7$. De to andre ligger bare på én av linjene.`),
      O(1, D`Tegn linjene $y=x+1$ og $y=-x+5$, og les av løsningen.`, D`$(2,3)$`, { bred: 1 }),
      O(2, D`Få $y$ alene: a) $2x+y=7$ b) $x-y=4$ c) $3x+2y=12$`, D`a) $y=7-2x$ b) $y=x-4$ c) $y=6-1,5x$`),
      O(2, D`Et mobilabonnement koster 199 kr i måneden med fri bruk. Et annet koster 99 kr og 5 kr per GB. Tegn begge, og finn ut når de koster det samme.`, D`$99+5x=199$ gir 20 GB. Bruker du mindre, er det andre billigst.`),
      O(3, D`Avgjør om likningssettet har én, ingen eller uendelig mange løsninger, uten å tegne: a) $y=3x+2$ og $y=3x-5$ b) $y=3x+2$ og $6x-2y=-4$ c) $y=3x+2$ og $y=2-3x$`, D`a) Ingen, samme stigning. b) Uendelig mange: Den andre blir $y=3x+2$. c) Én, $(0,2)$.`),
      O(3, D`Linjene $y=x+4$, $\;y=10-x$ og $x$-aksen danner en trekant. Finn hjørnene og arealet.`, D`$(3,7)$, $\;(-4,0)$ og $(10,0)$. Arealet er $\frac{14\cdot 7}{2}=49$.`),
      O(4, D`Grafene til $y=0,48x+1$ og $y=0,52x$ ser nesten parallelle ut på en skjerm der $x$ går fra 0 til 10. Finnes det en løsning? Hvor? Hva forteller det om å løse oppgaver grafisk?`, D`Ja. $0,04x=1$ gir $x=25$ og $y=13$. Løsningen ligger utenfor bildet. Bruk stigningstallene til å avgjøre om den finnes, og tilpass aksene etterpå.`),
      O(5, D`Lag to likninger der grafene krysser hverandre i $(4,-1)$. Den ene linja skal stige og den andre synke. Finnes det flere enn ett svar?`, D`For eksempel $y=x-5$ og $y=-2x+7$. Ja, uendelig mange: Alle linjer gjennom punktet kan brukes.`)
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Innsetting og addisjon", ferd: ["m10-sett-regn"], antall: [1, 1, 1, 1, 1], inn: [
      D`En graf viser hva som skjer, men den gir ikke alltid et nøyaktig svar. Er løsningen $\left(\frac{7}{3},\frac{11}{6}\right)$, får du ikke lest den av. Da må du regne. Vanskeligheten er at det er to ukjente i hver likning. Begge metodene her går ut på det samme: å bli kvitt den ene.

      ### Innsetting
      Når to ting er like, kan du bytte den ene mot den andre. På lappen vet vi at $x+y=9$, altså at $y=9-x$. Overalt der det står $y$, kan vi derfor skrive $9-x$ i stedet.`,
      { eks: D`Løs $\cases{x+y=9\\400x+900y=6600}$ med innsetting.`, los: [
        D`Få én ukjent alene: $y=9-x$.`,
        D`Sett inn i *den andre* likningen, med parentes: $400x+900(9-x)=6600$.`,
        D`Løs den: $400x+8100-900x=6600$, så $-500x=-1500$ og $x=3$.`,
        D`Finn den andre: $y=9-3=6$.`] },
      { feil: D`$400x+900\cdot 9-x=6600$`, rett: D`Hele $9-x$ skal ganges med 900, så det må stå i parentes: $900(9-x)=8100-900x$.` },
      D`### Addisjon
      Tenk på en likning som en vekt i balanse. Legger du noe på den ene skåla, må du legge like mye på den andre. I en annen likning er venstre side lik høyre side, så du kan legge venstre side til venstre og høyre side til høyre. Balansen holder. Kunsten er å gjøre det slik at en av de ukjente forsvinner.`,
      { eks: D`Løs $\cases{3x+2y=18\\5x-2y=14}$ med addisjon.`, los: [
        D`Det står $+2y$ i den ene og $-2y$ i den andre. Legg likningene sammen: $3x+5x+2y-2y=18+14$.`,
        D`$8x=32$, så $x=4$.`,
        D`Sett inn i den første: $12+2y=18$, så $y=3$. Kontroll i den andre: $20-6=14$.`] },
      D`Som regel må du lage til det paret som forsvinner. En likning er fortsatt sann når du ganger *hele* likningen med det samme tallet.`,
      { eks: D`Løs $\cases{2x+3y=13\\5x+4y=22}$`, los: [
        D`Vi vil bli kvitt $y$. 3 og 4 går begge opp i 12. Gang den første med 4 og den andre med $-3$:`,
        D`$8x+12y=52$ og $-15x-12y=-66$.`,
        D`Legg sammen: $-7x=-14$, så $x=2$.`,
        D`Sett inn: $4+3y=13$, så $y=3$. Kontroll: $10+12=22$.`] },
      { tab: [["Bruk", "når"], ["innsetting", D`en ukjent står alene, eller nesten alene: $y=2x-1$ eller $x+3y=8$`], ["addisjon", "de ukjente står under hverandre med tall foran"], ["graf", "du vil se sammenhengen, eller bare trenger et omtrentlig svar"], ["digitalt verktøy", "tallene er stygge, og du alt har forstått oppgaven"]], t: "Når lønner det seg?" },
      D`### Når begge forsvinner
      Noen ganger blir du kvitt begge de ukjente. Fra $y=2x+1$ og $4x-2y=6$ får du $4x-2(2x+1)=6$, altså $-2=6$. Det er aldri sant, så settet har *ingen løsning*. Linjene er parallelle. Hadde det stått $4x-2y=-2$, ville du fått $-2=-2$. Det er alltid sant, og da er det to utgaver av den samme linja og *uendelig mange løsninger*.`,
      { regel: D`1. Lag én likning med én ukjent, ved innsetting eller addisjon.
        2. Løs den.
        3. Sett svaret inn i en av likningene og finn den andre ukjente.
        4. Kontroller i den likningen du *ikke* brukte i steg 3.`, navn: "Å løse et likningssett ved regning" }
    ], oppg: [
      O(1, abc(D`Løs med innsetting.`, D`$y=2x$ og $x+y=12$`, D`$x=y+3$ og $2x+y=18$`), svar(D`$x=4$, $y=8$`, D`$x=7$, $y=4$`)),
      O(1, abc(D`Løs med addisjon.`, D`$x+y=11$ og $x-y=5$`, D`$2x+y=13$ og $x-y=2$`), svar(D`$x=8$, $y=3$`, D`$x=5$, $y=3$`)),
      O(2, D`Løs med den metoden du synes passer best, og si hvorfor du valgte den: a) $y=3x-4$ og $5x-2y=5$ b) $4x+3y=25$ og $4x-y=13$`, D`a) $x=3$, $\;y=5$. Innsetting passer, for $y$ står alene. b) $x=4$, $\;y=3$. Trekk likningene fra hverandre: $4y=12$.`),
      O(2, D`Løs $3x+2y=12$ og $x+4y=14$.`, D`$x=2$ og $y=3$`),
      O(3, D`Løs $5x+3y=1$ og $2x-7y=25$.`, D`$x=2$ og $y=-3$`),
      O(3, D`Tre elever løser $x+y=6$ og $2x+2y=15$. En får «$0=3$». En sier at da er svaret $x=0$ og $y=3$. Den tredje sier at oppgaven må være feil. Hva vil du si til dem?`, D`$0=3$ er ikke en løsning, men et tegn på at det ikke finnes noen. Oppgaven er ikke feil. $x+y$ kan ikke være både 6 og 7,5.`),
      O(4, D`For hvilken verdi av $k$ har $y=kx+1$ og $6x-3y=2$ ingen løsning?`, D`Den andre er $y=2x-\frac{2}{3}$. Linjene er parallelle når $k=2$, og de har ulike konstantledd. Altså $k=2$.`),
      O(4, D`Løs $\frac{x}{2}+\frac{y}{3}=5$ og $x-y=0$. Bli kvitt brøkene først.`, D`Gang med 6: $3x+2y=30$. Med $x=y$ blir $5x=30$, så $x=y=6$.`),
      O(5, D`Tre ukjente: $x+y=10$, $\;y+z=13$ og $x+z=11$. Legg sammen alle tre likningene. Hva får du vite?`, D`$2(x+y+z)=34$, så $x+y+z=17$. Da er $z=7$, $\;x=4$ og $y=6$.`),
      O(5, D`Løs $x+y=7$ og $x\cdot y=12$ på to måter: med innsetting og faktorisering, og med «sum og produkt». Hvorfor er det to løsninger her?`, D`$x(7-x)=12$ gir $x^2-7x+12=0$, altså $(x-3)(x-4)=0$. $(3,4)$ og $(4,3)$. $xy=12$ er ikke en rett linje, men en kurve, og en linje kan krysse den to ganger.`)
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Fra tekst til likningssett", ferd: ["m10-sett-tekst"], antall: [1, 1, 1, 1, 1], inn: [
      D`Det vanskeligste med et likningssett er sjelden regningen. Det er å lage det. Spørsmålet i teksten viser hva som er ukjent. Skriv det ned først, med ord: *La $x$ være antall barnesykler og $y$ antall voksensykler.* Skriver du bare «$x$ = barn», blir du fort usikker på om det er antall barn eller prisen.

      Let så etter to setninger som sier at noe er *lik* noe annet. Hver av dem blir en likning. Sjekk at leddene i samme likning har samme enhet. I $x+y=9$ er alt sykler, og i $400x+900y=6600$ er alt kroner.`,
      { eks: D`En kunde betalte 400 kroner for en reparasjon på 2 timer. En annen betalte 850 kroner for 5 timer. Prisen er satt sammen av en fast sum og en timepris. Finn begge.`, los: [
        D`La $a$ være timeprisen og $b$ den faste summen, begge i kroner.`,
        D`$2a+b=400$ og $5a+b=850$.`,
        D`Trekk den første fra den andre: $3a=450$, så $a=150$. Da er $b=400-300=100$.`,
        D`Det koster 100 kroner uansett, og så 150 kroner per time. Kontroll: $5\cdot 150+100=850$.`] },
      { f: stang([{ navn: "5 timer", d: [[100, "fast", "gul"], [150, "150", "bla"], [150, "150", "bla"], [150, "150", "bla"], [150, "150", "bla"], [150, "150", "bla"]] }, { navn: "2 timer", d: [[100, "fast", "gul"], [150, "150", "bla"], [150, "150", "bla"]] }], { klamme: [400, 850, "3 timer = 450 kr"], alt: "To stenger. Forskjellen mellom 5 timer og 2 timer er tre timepriser, til sammen 450 kroner" }), t: "Den faste summen er lik i begge. Forskjellen er bare tre timepriser." },
      D`### Uten bokstaver
      Mange likningssett kan løses med et resonnement. Tenk deg at *alle* de ni syklene 11. oktober var voksensykler. Da ville det vært $9\cdot 900=8100$ kroner i kassa. Det er 1500 for mye. Hver gang du bytter en voksensykkel mot en barnesykkel, synker summen med 500. Du må altså bytte $1500:500=3$ ganger. Tre barnesykler, seks voksensykler.

      Se på innsettingen i 2B en gang til: $8100-500x=6600$. Det er nøyaktig det samme regnestykket. Algebraen gjør tankegangen til en metode som virker også når du ikke kommer på noe lurt.`,
      { eks: D`Khalid sykler til Vika og tilbake på den samme rette veien. Med vind i ryggen holder han 30 km/t, og mot vinden 18 km/t. Hvor fort sykler han når det er stille, og hvor mye betyr vinden?`, los: [
        D`La $v$ være farten uten vind og $w$ det vinden legger til eller trekker fra, begge i km/t. Vi *antar* at vinden betyr like mye begge veier.`,
        D`$v+w=30$ og $v-w=18$. Legg sammen: $2v=48$, så $v=24$ og $w=6$.`,
        D`24 km/t uten vind, og vinden betyr 6 km/t. Antakelsen er grov. I virkeligheten bremser motvind mer enn medvind hjelper.`] },
      D`### Kan svaret stemme?
      Etter en salgsdag skriver Malene: *10 sykler, 6600 kr*. Likningene $x+y=10$ og $400x+900y=6600$ gir $x=4,8$ og $y=5,2$. Regningen er riktig, men ingen selger 0,8 sykkel. Da er det opplysningene som er gale. Hun hadde talt med sykkelen til en kunde.`,
      { regel: D`1. Bestem hva $x$ og $y$ står for, med enhet.
        2. Finn to opplysninger, og lag én likning av hver.
        3. Løs, og kontroller i *teksten*, ikke bare i likningene.
        4. Spør om svaret er mulig: Er det et helt antall? Kan det være negativt?
        5. Svar med en setning.`, navn: "Tekstoppgaver med to ukjente" },
      { feil: D`«Det er fire ganger så mange elever som lærere.» $\;4e=l$`, rett: D`Prøv med tall. Er det 5 lærere, er det 20 elever. $4\cdot 20$ er ikke 5. Riktig er $e=4l$: Det er *lærertallet* som må ganges med 4.` }
    ], oppg: [
      O(1, D`To tall har sum 41 og differanse 9. Finn dem.`, D`$x+y=41$ og $x-y=9$ gir 25 og 16.`),
      O(1, D`Tre boller og to juicer koster 131 kr. En bolle og en juice koster 52 kr. Lag to likninger, og finn prisene.`, D`$3b+2j=131$ og $b+j=52$. Bollen koster 27 kr og juicen 25 kr.`),
      O(2, D`Lørdag 25. april solgte Runde to 7 sykler for 5300 kr. Hvor mange av hvert slag? Løs med likninger, og kontroller med «hva om alle var voksensykler».`, D`2 barnesykler og 5 voksensykler. Alle voksne: 6300, som er 1000 for mye, og $1000:500=2$.`),
      O(2, D`En familie på 5 betaler 520 kr på kino. Voksne betaler 140 kr og barn 100 kr. Hvor mange voksne er med?`, D`$v+b=5$ og $140v+100b=520$ gir $40v=20$, så $v=0,5$. Det går ikke. Enten er summen, prisene eller antallet feil.`),
      O(3, D`En sykkelutleie tar en fast sum og en pris per time. 3 timer koster 230 kr og 7 timer 390 kr. Hva koster 5 timer? Finn en vei der du slipper å regne ut den faste summen.`, D`4 timer koster 160 kr, så timen koster 40 kr, og 5 timer er $230+80=310$ kr. Eller: 5 er midt mellom 3 og 7, så prisen er midt mellom 230 og 390.`),
      O(3, D`Jesper blander nøtter til 120 kr/kg og rosiner til 60 kr/kg. Han vil ha 3 kg til 100 kr/kg. Hvor mye av hver?`, D`$n+r=3$ og $120n+60r=300$. 2 kg nøtter og 1 kg rosiner.`),
      O(4, D`En tosifret kode har siffersum 11. Bytter du om sifrene, blir tallet 27 større. Hva er koden?`, D`$a+b=11$ og $10b+a-(10a+b)=27$, altså $b-a=3$. $a=4$ og $b=7$: 47.`),
      O(4, D`Lag en historie som passer til $x+y=30$ og $15x+20y=520$. Løs den, og kontroller at svaret er mulig i historien.`, D`For eksempel: På en konsert ble det solgt 30 billetter for 520 kr. Barn betalte 15 kr og voksne 20 kr. $x=16$ barn og $y=14$ voksne: $240+280=520$.`),
      O(5, D`En klasse selger $x$ kaker og $y$ kopper kaffe. Kakene gir 20 kr i overskudd og kaffen 12 kr. De trenger 1200 kr og har plass til å lage høyst 50 kaker. Skriv ned én likning og én ulikhet. Finn tre ulike løsninger, og si hvilken du ville planlagt for.`, D`$20x+12y=1200$ og $x\le 50$. For eksempel $(30,50)$, $\;(45,25)$ og $(15,75)$. Hva som er best, avhenger av hvor mye kaffe og kaker de tror de får solgt.`)
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Test deg selv", inn: [
      D`Da kaffeflekken var regnet bort, førte Malene den første ordentlige inntekten i kassaboka: 6600 kroner. Sammen med reparasjonene i oktober ble det 8650. Utgiftene var på 1260. Etter to måneder var de så vidt på pluss: 980 kroner.

      «Da lønner det seg», sa Jesper. Oddveig så på tallene. «Hittil», sa hun. «Men dere har solgt de fineste syklene først.»

      ### Tre metoder, samme svar
      Likningssett er et godt sted å øve på å velge. Ta $\cases{y=2x-3\\3x+2y=22}$. Du kan tegne, sette inn eller addere. Her står $y$ alene, så innsetting er raskest: $3x+2(2x-3)=22$ gir $7x=28$, altså $x=4$ og $y=5$. Hadde det stått $2x-y=3$ i stedet, ville addisjon vært like greit: Gang med 2, og $-2y$ og $+2y$ forsvinner.

      Hvilken metode du velger, betyr mindre enn at du kan forklare hvorfor. På muntlig-praktisk eksamen er det nettopp det du kan bli spurt om. En god forklaring er kort: *Jeg brukte addisjon fordi det alt sto $+2y$ og $-2y$.*`,
      { eks: D`I et parkeringshus står det 34 kjøretøyer, bare biler og motorsykler. Til sammen har de 116 hjul. Hvor mange er det av hver? Løs på to måter.`, los: [
        D`*Med likninger:* $b+m=34$ og $4b+2m=116$. Gang den første med $-2$ og legg sammen: $2b=48$, så $b=24$ og $m=10$.`,
        D`*Uten likninger:* Er alle motorsykler, er det 68 hjul. Det mangler 48, og hver bil gir 2 ekstra: $48:2=24$ biler.`,
        D`Kontroll: $24\cdot 4+10\cdot 2=96+20=116$.`] },
      { f: graf({ x: [0, 40], y: [0, 60], b: 380, h: 250, steg: 10, stegY: 10, xnavn: "biler", ynavn: "motorsykler", f: [{ f: x => 34 - x, navn: "34 kjøretøyer", navnX: 10, ved: -1 }, { f: x => 58 - 2 * x, navn: "116 hjul", navnX: 11, ved: 1 }], punkt: [{ x: 24, y: 10, farge: "rod" }] }, M => tx(M.X(24) + 10, M.Y(10) - 8, "(24, 10)", { f: "rod", a: "start" })), t: "Den samme oppgaven som to linjer." },
      D`### Feil som går igjen
      Tre feil dukker opp oftere enn andre. Den første er å glemme parentesen ved innsetting. Den andre er å gange bare den ene siden av likningen når du skal lage motsatte ledd. Tallet til høyre for likhetstegnet skal også ganges. Den tredje er å stoppe når $x$ er funnet. Løsningen er et *par*, og svaret er ikke ferdig før du har begge tallene og har sagt hva de betyr. Alle tre blir oppdaget hvis du setter paret inn i begge likningene til slutt. Det tar et halvt minutt, og det er den billigste forsikringen du får på en prøve. På den delen av eksamen der du ikke har hjelpemidler, er det også den eneste.

      Dette bør du kunne før du går videre:
      - lese av og kontrollere en løsning i en graf
      - løse et likningssett med innsetting og med addisjon
      - forklare hva $0=5$ og $0=0$ betyr
      - si med ord hva $x$ og $y$ står for, og svare med en setning`
    ], oppg: [
      O(1, D`Løs: a) $y=x+2$ og $3x+y=14$ b) $2x+5y=16$ og $-2x+y=-4$`, D`a) $x=3$, $\;y=5$ b) $x=3$, $\;y=2$`),
      O(1, D`Er $(2,-1)$ en løsning på $3x+2y=4$ og $x-y=1$?`, D`Nei. $6-2=4$ stemmer, men $2-(-1)=3$.`),
      O(2, D`En penn og to viskelær koster 34 kr. To penner og ett viskelær koster 47 kr. Finn prisene.`, D`Pennen koster 20 kr og viskelæret 7 kr.`),
      O(3, D`På den siste salgsdagen var alt satt ned: 300 kr for barnesykler og 750 kr for voksensykler. Tre sykler ble solgt for 1800 kr. Hvilke?`, D`1 barnesykkel og 2 voksensykler.`),
      O(3, D`Løs $4x-3y=10$ og $6x+5y=-4$.`, D`$x=1$ og $y=-2$`),
      O(4, D`Et rektangel har omkrets 46 cm. Gjør du det 3 cm kortere og 2 cm bredere, blir det et kvadrat. Finn arealet.`, D`$l+b=23$ og $l-3=b+2$ gir $l=14$ og $b=9$. Arealet er 126 cm².`),
      O(4, D`Amira og Khalid starter samtidig fra hver sin ende av en 21 km lang vei. Hun sykler i 20 km/t og han i 15 km/t. Når og hvor møtes de? Løs som to linjer: avstanden fra Amiras start etter $t$ timer.`, D`$s=20t$ og $s=21-15t$ gir $t=0,6$ time (36 minutter) og $s=12$ km fra der Amira startet.`),
      O(5, D`Lag et likningssett med løsningen $x=5$ og $y=-2$ som er lettest å løse med addisjon, og ett med samme løsning som er lettest med innsetting. Forklar hva du gjorde.`, D`For eksempel $3x+2y=11$ og $x-2y=9$ (tallene foran $y$ er motsatte), og $y=x-7$ og $4x+3y=14$ ($y$ står alene).`)
    ] }
  ],
  sam: [
    D`Et likningssett er to likninger som skal stemme samtidig.`,
    D`Grafisk er løsningen punktet der linjene krysser hverandre. Parallelle linjer gir ingen løsning.`,
    D`Innsetting: Bytt ut den ene ukjente med et uttrykk. Husk parentes.`,
    D`Addisjon: Gang likningene slik at en av de ukjente forsvinner når du legger dem sammen.`,
    D`Skriv hva $x$ og $y$ står for, lag én likning av hver opplysning, og spør til slutt om svaret er mulig.`],
  samf: graf({ x: [0, 10], y: [0, 10], b: 360, h: 300, steg: 1, vis: 2, f: [{ f: x => 9 - x, navn: "x + y = 9", navnX: 7, ved: 1 }, { f: x => (6600 - 400 * x) / 900, navn: "400x + 900y = 6600", navnX: 6.9, ved: -1, dy: 26, dx: -34 }], punkt: [{ x: 3, y: 6, farge: "rod" }], maks: 400 }, M => tx(M.X(3) + 8, M.Y(6) - 10, "(3, 6) passer i begge", { f: "rod", a: "start" })) }
]];
}
