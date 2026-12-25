/* Lærebok: Matematikk S1, kapittel 10 Kombinatorikk. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, graf, felt, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
// Plasser som skal fylles: tallet står i ruta og forklaringen under. plasser([[8, "gull"], [7, "sølv"]])
const plasser = (l, { b = 400, tegn = "·", etter = "" } = {}) => { const w = Math.min(92, (b - 40 - (etter ? 90 : 0)) / l.length), x0 = (b - w * l.length - (etter ? 84 : 0)) / 2; return F.svg(b, 92, l.map(([v, t], i) => `<rect x="${n1(x0 + i * w + 9)}" y="8" width="${n1(w - 18)}" height="46" rx="5" fill="${FARGE.bla}" fill-opacity=".16" stroke="${FARGE.bla}" stroke-width="2.4"/>` + F.tx(x0 + i * w + w / 2, 39, String(v), { s: 21 }) + F.tx(x0 + i * w + w / 2, 77, t, { s: 13.5, v: 600 }) + (i ? F.tx(x0 + i * w, 38, tegn, { s: 22 }) : "")).join("") + (etter ? F.tx(x0 + w * l.length + 8, 39, etter, { s: 19, a: "start" }) : ""), { alt: "Plasser som skal fylles", maks: b * 1.15 }); };
// De fire måtene å velge 2 av A, B, C på
const fireRuter = () => { const R = [["Ordnet, med", ["AA", "AB", "AC", "BA", "BB", "BC", "CA", "CB", "CC"], "3² = 9", "bla"], ["Ordnet, uten", ["AB", "AC", "BA", "BC", "CA", "CB"], "3 · 2 = 6", "turkis"], ["Uordnet, med", ["AA", "AB", "AC", "BB", "BC", "CC"], "6", "oransje"], ["Uordnet, uten", ["AB", "AC", "BC"], "3", "gronn"]]; return F.svg(460, 226, R.map(([n, l, s, f], i) => { const x = 6 + i % 2 * 228, y = 6 + (i > 1) * 110; return `<rect x="${x}" y="${y}" width="220" height="102" rx="6" fill="${FARGE[f]}" fill-opacity=".12" stroke="${FARGE[f]}" stroke-width="2.2"/>` + F.tx(x + 12, y + 24, n, { s: 15.5, a: "start" }) + F.tx(x + 208, y + 24, s, { s: 16, f, a: "end" }) + l.map((q, j) => F.tx(x + 26 + j % 6 * 33.5, y + 56 + (j > 5) * 27, q, { s: 15.5, v: 600 })).join(""); }).join(""), { alt: "To bokstaver av tre, valgt på fire måter", maks: 540 }); };
const BK = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const pascal = (N, merk = {}, { b = 440, dx = 52, dy = 31 } = {}) => F.svg(b, (N + 1) * dy + 14, Array.from({ length: N + 1 }, (_, n) => F.tx(6, n * dy + 26, "n = " + n, { s: 12.5, v: 600, a: "start" }) + Array.from({ length: n + 1 }, (_, k) => { const x = b / 2 + 22 + (k - n / 2) * dx, y = n * dy + 20, m = merk[n + "," + k]; return (m ? `<circle cx="${n1(x)}" cy="${y}" r="15" fill="${FARGE[m]}" fill-opacity=".45"/>` : "") + F.tx(x, y + 6, String(BK(n, k)), { s: 17 }); }).join("")).join(""), { alt: "Pascals trekant", maks: b * 1.15 });
const bursdag = n => { let p = 1; for (let i = 0; i < n; i++) p *= (365 - i) / 365; return 1 - p; };
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 10 */
{ navn: "Kombinatorikk", laer: [
    "Telle muligheter når du gjør flere valg etter hverandre",
    "Skille mellom ordnede og uordnede utvalg, med og uten tilbakelegging",
    "Regne med fakultet og binomialkoeffisienter, og bruke Pascals trekant",
    "Finne sannsynligheter ved å telle gunstige og mulige utvalg"],
  inn: [
    D`I april henger Kasim opp en ny tavle. Hver kveld skriver han opp *Kveldens tre*, tre spill han har valgt ut blant de 300 i hyllene. Nederst på tavla står et løfte: «Aldri de samme tre to ganger.»

    «Det kommer du til å angre på», sier Ylva. «Hvor lenge holder det?»

    Kasim tenker på det i et par minutter. Et år? Fem? Han vet at det er mange, men ikke hvor mange, og det plager ham.

    Å telle er noe av det første vi lærer. **Kombinatorikk** er å telle uten å telle, altså å finne ut *hvor mange* uten å skrive dem opp. Det er et eget fag fordi vi mennesker er forbausende dårlige til å gjette slike tall. Og det er grunnlaget for sannsynlighet: Du kan ikke si hvor sjelden noe er, før du vet hvor mye annet som kunne ha skjedd.`
  ],
  del: [
/* ---------------------------------------------------------------- 10A */
  { navn: "Valg etter valg", ferd: ["m12-kombinatorikk"], antall: [1, 2, 2, 0, 0], inn: [
      D`En frokostkafé har tre slags brød, fire slags pålegg og to slags drikke. Hvor mange frokoster kan du sette sammen med ett av hvert? For hvert brød er det fire pålegg, og for hver av de tolv kombinasjonene er det to drikker.`,
      { f: plasser([[3, "brød"], [4, "pålegg"], [2, "drikke"]], { etter: "= 24" }), t: "Antall muligheter for hvert valg, ganget sammen" },
      { regel: D`Gjør du flere valg etter hverandre, og har det første $n_1$ muligheter, det neste $n_2$, og så videre, finnes det i alt

        $$n_1\cdot n_2\cdot n_3\cdot\ldots$$

        kombinasjoner. *Hvilke* muligheter du har i et valg, kan avhenge av hva du har valgt før, så lenge *antallet* er det samme uansett.

        Skal du ha *enten* det ene *eller* det andre, og de ikke kan skje samtidig, legger du sammen i stedet.`, navn: "Multiplikasjonsprinsippet" },
      { eks: "Kasim skal lage spørsmål til quizen. Hver quiz skal ha enten 3 musikkspørsmål fra ulike tiår (fire å velge mellom i hvert), eller 2 filmspørsmål (det første blant 10, det andre blant 6). Hvor mange ulike quizer kan han lage?", navn: "Og eller eller", los: [
        D`Musikk: tre valg etter hverandre, $4\cdot 4\cdot 4=64$.`,
        D`Film: to valg etter hverandre, $10\cdot 6=60$.`,
        D`Han lager *enten* musikk *eller* film. Da legger vi sammen: $64+60=124$.`] },
      D`### De to spørsmålene
      Svært mange telleoppgaver handler om å velge $k$ ting blant $n$. Hvor mange måter det kan gjøres på, avhenger av svaret på to spørsmål:

      - **Betyr rekkefølgen noe?** Er AB noe annet enn BA? I så fall er utvalget **ordnet**.
      - **Kan det samme velges flere ganger?** Da er det **med tilbakelegging**, som om du la kula tilbake i bollen før neste trekning.

      To spørsmål med to svar gir fire tilfeller. Her er alle, når vi velger 2 blant bokstavene A, B og C:`,
      { f: fireRuter(), t: "To av tre bokstaver. Samme spørsmål, fire ulike svar." },
      { tab: [["", "Med tilbakelegging", "Uten tilbakelegging"], ["**Ordnet**", D`$n^k$`, D`$n\cdot(n-1)\cdot\ldots$, i alt $k$ faktorer`], ["", "en kode på fire sifre", "gull, sølv og bronse"], ["**Uordnet**", D`$\binom{n+k-1}{k}$`, D`$\binom{n}{k}$`], ["", "tre kuler is, gjerne like", "tre spill til kveldens tavle"]], t: "Å velge k av n. Tegnene i nederste rad forklares i 10C." },
      D`Den nederste rekka kommer i 10C. Det tilfellet som er minst vanlig, er uordnet *med* tilbakelegging. Det dukker nesten bare opp når du velger antall av hver sort, som kuler i en iskrem.`,
      { eks: D`En kodelås har fire sifre fra 0 til 9. Hvor mange koder finnes det? Hvor mange har fire ulike sifre? Hvor mange har minst to like?`, navn: "Koden til bakdøra", los: [
        D`Alle koder: ordnet, med tilbakelegging. $10^4=10\,000$.`,
        D`Fire ulike: ordnet, uten tilbakelegging. $10\cdot 9\cdot 8\cdot 7=5\,040$.`,
        D`Minst to like: alle bortsett fra de med fire ulike. $10\,000-5\,040=4\,960$.`,
        D`Nesten halvparten av alle koder har altså et siffer som går igjen. En kode uten gjentakelser er ikke tryggere enn andre. Krever noen at sifrene *må* være ulike, har de halvert arbeidet for en tyv.`] },
      { feil: "En meny har 5 forretter og 8 hovedretter. Det gir 5 + 8 = 13 måltider.", rett: D`Tretten er antall *retter*. Skal du ha en forrett *og* en hovedrett, blir det $5\cdot 8=40$ måltider. Bare når du skal ha *enten* en forrett *eller* en hovedrett, er 13 riktig. Prøv alltid med små tall: 2 og 2 gir fire måltider, og det kan du skrive opp.` },
      { tenk: "Du har glemt den firesifrede koden din, men husker at den består av sifrene 2, 5, 5 og 8. Hvor mange koder må du prøve i verste fall?", svar: D`Velg plass til 2 (fire muligheter), så til 8 (tre muligheter). Femmerne tar de to siste. $4\cdot 3=12$ koder. Hadde du ikke husket noe, var det 10 000.` }
    ], oppg: [
      { grad: 1, sp: UTEN + "Et bilskilt består av to bokstaver og fem sifre. Hvor mange skilt er mulige hvis alle 26 bokstaver og alle 10 sifre kan brukes fritt? Skriv svaret som et produkt av potenser.", svar: D`$26^2\cdot 10^5$ (som er 67 600 000)` },
      { grad: 2, sp: UTEN + "En prøve har 6 oppgaver med fire svaralternativer hver. Hvor mange måter kan den fylles ut på? Hvor mange av dem har galt svar på alle?", svar: D`$4^6=4\,096$ og $3^6=729$` },
      { grad: 2, sp: "Ordnet eller uordnet, med eller uten tilbakelegging? a) Fem personer velges til en komité. b) En leder og en nestleder velges. c) Du kaster en terning tre ganger og skriver ned tallene i rekkefølge. d) Du kjøper seks bakverk blant fire sorter.", svar: svar("Uordnet, uten", "Ordnet, uten", "Ordnet, med", "Uordnet, med") },
      { grad: 3, sp: UTEN + "Hvor mange tresifrede tall er partall og har tre ulike sifre? Tips: Skill mellom tall som slutter på 0, og de andre.", svar: D`Slutter på 0: $9\cdot 8=72$. Slutter på 2, 4, 6 eller 8: siste 4, første 8 (ikke 0, ikke det siste), midten 8, altså $4\cdot 8\cdot 8=256$. I alt 328.` },
      { grad: 5, sp: MED + D`Et passord skal ha åtte tegn, enten bare små bokstaver (26) eller små bokstaver og sifre (36). Hvor mange ganger flere er det i det andre tilfellet? Hvor mange tegn med bare små bokstaver trengs for å slå åtte tegn med begge deler? Hva lønner seg mest: flere sorter tegn eller lengre passord?`, svar: D`$\left(\frac{36}{26}\right)^8\approx 13,5$ ganger flere. $26^n>36^8$ gir $n>\frac{8\ln(36)}{\ln(26)}\approx 8,8$, altså ni tegn. Ett tegn til er mer verdt enn alle sifrene. Lengden står i eksponenten.` }
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "I hvilken rekkefølge?", ferd: ["m12-ordnede"], antall: [0, 2, 2, 1, 1], inn: [
      D`Fem venner skal sitte på rad på en benk. Den første plassen kan fylles på fem måter, den neste på fire, og så videre til det bare er én igjen: $5\cdot 4\cdot 3\cdot 2\cdot 1=120$. Slike produkter dukker opp så ofte at de har fått sitt eget tegn, et utropstegn.`,
      { regel: D`**$n$ fakultet** er $n!=n\cdot(n-1)\cdot(n-2)\cdot\ldots\cdot 2\cdot 1$, og $0!=1$.

        - $n$ ulike ting kan settes i rekkefølge på $n!$ måter.
        - Et **ordnet utvalg uten tilbakelegging** av $k$ blant $n$ kan gjøres på

        $$n\cdot(n-1)\cdot\ldots\cdot(n-k+1)=\frac{n!}{(n-k)!}$$

        måter. På mange kalkulatorer heter det nPr.`, navn: "Fakultet og ordnede utvalg" },
      { f: F.svg(460, 84, [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((o, i) => o.map((q, j) => `<rect x="${14 + i * 76 + j * 17}" y="${[8, 20, 14][q]}" width="16" height="${[54, 42, 48][q]}" fill="${FARGE[["bla", "oransje", "gronn"][q]]}" fill-opacity=".6" stroke="${FARGE.ink}" stroke-width="1.6"/>`).join("") + `<path d="M${8 + i * 76} 62h64" stroke="${FARGE.ink}" stroke-width="2.4"/>` + F.tx(40 + i * 76, 80, o.map(q => "ABC"[q]).join(""), { s: 14, v: 600 })).join(""), { alt: "Seks rekkefølger av tre bøker", maks: 520 }), t: "Tre bøker kan stå i hylla på $3!=3\\cdot 2\\cdot 1=6$ måter" },
      D`Hvorfor er $0!=1$ og ikke 0? Fordi det finnes nøyaktig én måte å stille opp ingenting på: Du gjør ingenting. Formlene passer også bare hvis det er slik. Skal *alle* $n$ velges, sier formelen $\frac{n!}{0!}$, og det skal bli $n!$.

      Fakultet vokser fortere enn noe annet i denne boka. $5!=120$. $10!=3\,628\,800$. Kasims 300 spill kan settes i hylla på $300!$ måter, et tall med 615 sifre. Rekkefølgen de står i akkurat nå, har ingen satt dem i før, og ingen kommer til å gjøre det igjen ved en tilfeldighet.`,
      { eks: "Åtte lag spiller en turnering. På hvor mange måter kan første-, andre- og tredjeplassen fordeles?", navn: "Pallen", los: [
        { t: "Rekkefølgen betyr noe, og et lag kan ikke få to plasser. Fyll plassene:", f: plasser([[8, "første"], [7, "andre"], [6, "tredje"]], { etter: "= 336" }) },
        D`Med formelen: $\frac{8!}{5!}=8\cdot 7\cdot 6=336$. De fem siste faktorene i $8!$ forkortes mot $5!$.`] },
      D`### Når noen har krav
      Mange oppgaver har en betingelse: Noen må sitte ved siden av hverandre, eller et tall må være partall. Da finnes det to gode knep. *Fyll plassene med krav først.* Eller *tell alt og trekk fra det som ikke er lov.*`,
      { eks: "Seks personer skal sitte på rad på kino. To av dem er kjærester. Hvor mange plasseringer finnes det der kjærestene sitter sammen? Hvor mange der de ikke gjør det?", navn: "Sammen eller hver for seg", los: [
        D`Uten krav: $6!=720$.`,
        D`Sammen: Se på paret som *én* person. Da er det fem «personer», som kan plasseres på $5!=120$ måter. Paret kan sitte på to måter innbyrdes. $120\cdot 2=240$.`,
        D`Ikke sammen: $720-240=480$.`,
        D`Velges plassene tilfeldig, er sannsynligheten for å havne ved siden av hverandre $\frac{240}{720}=\frac{1}{3}$.`] },
      { eks: "Hvor mange «ord» kan lages av bokstavene i SISTE? Et ord trenger ikke bety noe.", navn: "Når noen er like", los: [
        D`Fem bokstaver kan stokkes på $5!=120$ måter hvis alle er ulike.`,
        D`Men de to S-ene ser like ut. Bytter de plass, får vi samme ord. Hvert ord er derfor telt $2!=2$ ganger.`,
        D`$\frac{5!}{2!}=60$ ord. Tenk: tell som om alle var ulike, og del på det antallet ganger du har telt det samme. Det knepet er hele forskjellen på ordnet og uordnet, og neste delkapittel handler om det.`] },
      { feil: D`$\frac{8!}{4!}=2!$`, rett: D`Fakultet kan ikke forkortes som vanlige tall. $\frac{8!}{4!}=8\cdot 7\cdot 6\cdot 5=1\,680$. Skriv ut faktorene, så ser du hva som blir igjen.` },
      { tenk: "Fem venner skal sitte rundt et rundt bord, og det er bare viktig hvem som sitter ved siden av hvem til høyre og venstre. Hvor mange plasseringer er det da?", svar: D`Dreier alle seg én plass, er det samme plassering. Hver plassering er altså telt fem ganger: $\frac{5!}{5}=4!=24$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $4!$, $\frac{7!}{5!}$ og $\frac{100!}{99!}$.`, svar: D`24, 42 og 100` },
      { grad: 2, sp: UTEN + "I en stafett skal fire av seks løpere velges ut og settes i rekkefølge. Hvor mange stafettlag er mulige?", svar: D`$6\cdot 5\cdot 4\cdot 3=360$` },
      { grad: 3, sp: UTEN + "Fire romaner og tre ordbøker skal stå på en hylle, med alle romanene samlet og alle ordbøkene samlet. På hvor mange måter går det?", svar: D`To måter å ordne gruppene på, $4!$ for romanene og $3!$ for ordbøkene: $2\cdot 24\cdot 6=288$` },
      { grad: 3, sp: UTEN + D`Løs likningen $\frac{n!}{(n-2)!}=90$.`, svar: D`$n(n-1)=90$ gir $n=10$ ($n=-9$ er ikke mulig).` },
      { grad: 4, sp: UTEN + "Ti personer skal holde foredrag etter hverandre. Hvor stor del av rekkefølgene har person A før person B? Svar uten å regne ut 10!.", svar: D`Halvparten. For hver rekkefølge med A før B finnes det nøyaktig én med B før A, der de to har byttet plass.` },
      { grad: 5, sp: UTEN + D`Vis at $1\cdot 1!+2\cdot 2!+3\cdot 3!+\ldots+n\cdot n!=(n+1)!-1$. Tips: $k\cdot k!=(k+1)!-k!$.`, svar: D`$k\cdot k!=(k+1-1)k!=(k+1)!-k!$. Summen blir $(2!-1!)+(3!-2!)+\ldots+((n+1)!-n!)$. Alt i midten opphever hverandre, og det står igjen $(n+1)!-1!$.` }
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Når rekkefølgen er likegyldig", ferd: ["m12-uordnede"], antall: [1, 2, 2, 1, 1], inn: [
      D`Kveldens tre: Kasim velger tre av 300 spill. Først teller vi som om rekkefølgen betydde noe: $300\cdot 299\cdot 298=26\,730\,600$. Men om han skriver sjakk, ludo og yatzy eller yatzy, sjakk og ludo på tavla, er det de samme tre spillene. Hver gruppe på tre er telt $3!=6$ ganger. Altså er antallet

      $$\frac{300\cdot 299\cdot 298}{3\cdot 2\cdot 1}=4\,455\,100$$

      Med én tavle hver kveld varer det i $\frac{4\,455\,100}{365}\approx 12\,200$ år. Løftet er trygt.`,
      { regel: D`Antall måter å velge $k$ av $n$ på når rekkefølgen er likegyldig og ingenting velges to ganger, er **binomialkoeffisienten** «$n$ over $k$»:

        $$\binom{n}{k}=\frac{n\cdot(n-1)\cdot\ldots\cdot(n-k+1)}{k!}=\frac{n!}{k!\,(n-k)!}$$

        Kalkulatorene kaller den ofte nCr.`, navn: "Uordnet utvalg uten tilbakelegging" },
      { eks: D`Regn ut $\binom{8}{3}$ og $\binom{8}{5}$ for hånd.`, navn: "Samme tall to ganger", los: [
        D`$\binom{8}{3}=\frac{8\cdot 7\cdot 6}{3\cdot 2\cdot 1}=\frac{336}{6}=56$`,
        D`$\binom{8}{5}=\frac{8\cdot 7\cdot 6\cdot 5\cdot 4}{5\cdot 4\cdot 3\cdot 2\cdot 1}=\frac{8\cdot 7\cdot 6}{3\cdot 2\cdot 1}=56$`,
        D`Det er ikke tilfeldig. Velger du tre som skal være med, har du samtidig valgt de fem som *ikke* skal det. Alltid er $\binom{n}{k}=\binom{n}{n-k}$. Regn ut den som har færrest faktorer.`] },
      D`### Pascals trekant
      Setter vi binomialkoeffisientene under hverandre, får vi en trekant der hver rad begynner og slutter med 1, og der **hvert tall er summen av de to over**. Tellingen starter på null: Øverst står $\binom{0}{0}=1$.`,
      { f: pascal(7, { "5,1": "oransje", "5,2": "oransje", "6,2": "gronn" }), t: D`Pascals trekant til og med $n=7$. De merkede tallene viser at $\binom{5}{1}+\binom{5}{2}=\binom{6}{2}$: $5+10=15$.` },
      { regel: D`- **Symmetri:** $\binom{n}{k}=\binom{n}{n-k}$
        - **Addisjon:** $\binom{n}{k}+\binom{n}{k+1}=\binom{n+1}{k+1}$
        - **Radsum:** $\binom{n}{0}+\binom{n}{1}+\ldots+\binom{n}{n}=2^n$`, navn: "Tre mønstre" },
      D`Hvorfor er det slik? Vi kunne regnet det ut med fakulteter, men det er finere å *telle*.

      *Addisjon:* Du skal velge $k+1$ av $n+1$ personer, og en av dem er Ylva. Enten er Ylva med, og da mangler du $k$ av de $n$ andre: $\binom{n}{k}$ måter. Eller hun er ikke med, og da må alle $k+1$ velges blant de $n$ andre: $\binom{n}{k+1}$ måter. Til sammen er det alle.

      *Radsum:* Summen teller alle grupper av alle størrelser du kan lage av $n$ personer. Men hver person kan også bare være med eller ikke, to valg for hver. Det gir $2^n$ grupper. Vi har telt det samme på to måter, og da må svarene være like.`,
      { eks: "Av seks voksne og fem ungdommer skal det velges et arrangementsutvalg på fire. På hvor mange måter går det hvis det skal være to av hver? Hva om det skal være minst én ungdom?", navn: "Velg fra to grupper", los: [
        D`To voksne: $\binom{6}{2}=15$. To ungdommer: $\binom{5}{2}=10$. Vi velger voksne *og* ungdommer, så vi ganger: $15\cdot 10=150$.`,
        D`Minst én ungdom er det motsatte av ingen. Alle utvalg: $\binom{11}{4}=330$. Bare voksne: $\binom{6}{4}=15$. Altså $330-15=315$.`] },
      { feil: D`Minst én ungdom: Velg én av de fem, og så tre blant de ti som er igjen: $5\cdot\binom{10}{3}=600$.`, rett: D`Det er flere enn de 330 som finnes i alt, så noe er telt dobbelt. Et utvalg med ungdommene A og B er telt både når A ble valgt «først» og når B ble det. Bruk «alle minus ingen».` },
      D`### Hvor navnet kommer fra
      Ganger du ut $(a+b)^3=(a+b)(a+b)(a+b)$, velger du enten $a$ eller $b$ fra hver parentes. Leddet $a^2b$ oppstår når du velger $b$ fra *én* av de tre, og det går på $\binom{3}{1}=3$ måter. Derfor er $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, med tallene 1, 3, 3, 1 fra trekanten. Det forklarer også derivasjonsregelen i kapittel 5: I $(x+h)^n$ er leddet med én $h$ lik $\binom{n}{1}x^{n-1}h=nx^{n-1}h$.

      Og sirkelen fra kapittel 9? Med $n$ punkter blir antall områder $1+\binom{n}{2}+\binom{n}{4}$: ett område fra starten, ett til for hver linje, og ett til for hvert skjæringspunkt, som bestemmes av fire punkter. For $n=6$ er det $1+15+15=31$.`,
      { tenk: "En iskiosk har åtte smaker. Du skal ha tre kuler, gjerne av samme smak, og rekkefølgen er likegyldig. Hvorfor er svaret 120 når formelen i tabellen brukes, og hvorfor er det flere enn 56?", svar: D`$\binom{8+3-1}{3}=\binom{10}{3}=120$. 56 er antallet når alle tre er ulike. I tillegg kommer 8 med tre like, og $8\cdot 7=56$ med to like og én annen: $56+8+56=120$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $\binom{7}{2}$, $\binom{10}{9}$ og $\binom{6}{6}$.`, svar: "21, 10 og 1" },
      { grad: 2, sp: UTEN + "Ti venner klinker med glassene, alle med alle, én gang. Hvor mange klink blir det?", svar: D`$\binom{10}{2}=45$` },
      { grad: 2, sp: UTEN + D`Skriv rad nummer 8 i Pascals trekant ut fra rad 7, og kontroller med radsummen.`, svar: D`1, 8, 28, 56, 70, 56, 28, 8, 1. Summen er $256=2^8$.` },
      { grad: 3, sp: UTEN + "Du skal gå fra et gatehjørne til et annet som ligger fire kvartaler østover og fire nordover. Hvor mange korteste veier finnes det?", svar: D`Åtte kvartaler, der du velger hvilke fire som går østover: $\binom{8}{4}=70$` },
      { grad: 4, sp: MED + "Tolv personer skal deles i tre lag på fire. På hvor mange måter går det hvis lagene heter Rød, Blå og Grønn? Hva om lagene ikke har navn?", svar: D`Med navn: $\binom{12}{4}\cdot\binom{8}{4}\cdot\binom{4}{4}=495\cdot 70\cdot 1=34\,650$. Uten navn er hver deling telt $3!=6$ ganger: $5\,775$.` },
      { grad: 5, sp: UTEN + D`Vis at $k\cdot\binom{n}{k}=n\cdot\binom{n-1}{k-1}$ på to måter: med fakulteter, og ved å telle på hvor mange måter man kan velge et utvalg på $k$ personer med en leder.`, svar: D`$k\cdot\frac{n!}{k!(n-k)!}=\frac{n!}{(k-1)!(n-k)!}=n\cdot\frac{(n-1)!}{(k-1)!(n-k)!}$. Telling: Velg utvalget først ($\binom{n}{k}$) og så lederen blant de $k$. Eller velg lederen først ($n$) og så de $k-1$ andre blant de $n-1$ som er igjen.` }
    ] },
/* ---------------------------------------------------------------- 10D */
  { navn: "Gunstige av mulige", ferd: ["m12-komb-sannsynlighet"], km: "KM3133", antall: [1, 2, 0, 1, 1], inn: [
      D`Når alle utfall er like sannsynlige, er sannsynligheten for en hendelse

      $$P=\frac{\text{antall gunstige}}{\text{antall mulige}}$$

      Kombinatorikken teller både oppe og nede. Du må bare passe på én ting: *Tell på samme måte begge steder.* Teller du ordnet nede, må du telle ordnet oppe.`,
      { eks: "Et utvalg på fire skal trekkes ved loddtrekning blant seks voksne og fem ungdommer. Hva er sannsynligheten for at det blir to av hver? For minst én ungdom?", navn: "Loddtrekning", los: [
        D`Mulige utvalg: $\binom{11}{4}=330$. Alle er like sannsynlige.`,
        D`To av hver: $P=\frac{\binom{6}{2}\cdot\binom{5}{2}}{\binom{11}{4}}=\frac{150}{330}\approx 0,455$`,
        D`Minst én ungdom: $P=1-P(\text{ingen})=1-\frac{15}{330}\approx 0,955$`] },
      { regel: D`1. Hva er ett *utfall*? Er alle like sannsynlige?
        2. Er det enklest å telle ordnet eller uordnet? Gjør det samme oppe og nede.
        3. Står det «minst én»? Bruk $P=1-P(\text{ingen})$.
        4. Velger du fra flere grupper, gang antallene for hver gruppe.
        5. Ligger svaret mellom 0 og 1, og er det rimelig?`, navn: "Sannsynlighet ved å telle" },
      D`### Bursdagene på quizen
      Det kom 43 personer til quizkvelden i november. Hva er sannsynligheten for at minst to av dem har bursdag samme dag? De fleste tenker på 43 av 365 og gjetter noe rundt 12 prosent. Vi regner. For enkelhets skyld ser vi bort fra skuddårsdagen og antar at alle datoer er like vanlige.`,
      { eks: "Finn sannsynligheten for at minst to av 43 personer har samme bursdag.", navn: "Bursdagsproblemet", los: [
        D`«Minst to like» er det motsatte av «alle ulike».`,
        D`Mulige: Hver person kan ha 365 datoer, så $365^{43}$ (ordnet, med tilbakelegging).`,
        D`Alle ulike: $365\cdot 364\cdot 363\cdot\ldots\cdot 323$, 43 faktorer (ordnet, uten).`,
        D`$P(\text{alle ulike})=\frac{365}{365}\cdot\frac{364}{365}\cdot\ldots\cdot\frac{323}{365}\approx 0,076$`,
        D`$P(\text{minst to like})\approx 1-0,076=0,924$. Det er over 92 prosent.`] },
      { f: graf({ x: [0, 63], y: [0, 1.1], steg: 10, stegY: .25, h: 250, xnavn: "personer", ynavn: "P", f: [], punkt: [] }, M => Array.from({ length: 60 }, (_, i) => `<circle cx="${n1(M.X(i + 1))}" cy="${n1(M.Y(bursdag(i + 1)))}" r="3.2" fill="${FARGE[i === 22 || i === 42 ? "rod" : "bla"]}"/>`).join("") + tx(M.X(25), M.Y(.5) + 5, "23 personer: 0,507", { s: 14.5, f: "rod", a: "start" }) + tx(M.X(45), M.Y(.86), "43: 0,924", { s: 14.5, f: "rod", a: "start" })), t: "Sannsynligheten for at minst to har samme bursdag. Allerede ved 23 er den over en halv." },
      D`Hvorfor bommer vi så mye? Fordi vi tenker på *vår egen* bursdag. Det relevante er antall *par*, og 43 personer danner $\binom{43}{2}=903$ par. Hvert av dem har en liten sjanse, men de er mange. Den samme feilen gjør at folk ser en mening i tilfeldigheter: Med mange nok muligheter ville det vært rart om *ingenting* rart skjedde.

      ### Lotto, slik det er
      I Lotto trekkes 7 av 34 tall. Antallet mulige rekker er $\binom{34}{7}=5\,379\,616$. Én rekke har altså sannsynligheten $\frac{1}{5\,379\,616}$ for sju rette. Tenk deg at noen velger et tilfeldig *sekund* i løpet av de neste 62 døgnene, og at du skal gjette hvilket. Det er omtrent like lett. Spiller du ti rekker hver uke, går det i snitt over 10 000 år mellom hver gang.

      Rekka 1, 2, 3, 4, 5, 6, 7 er nøyaktig like sannsynlig som alle andre. Den *ser* mindre tilfeldig ut, men trommelen vet ikke hvordan tall ser ut. Hva spillet koster deg i snitt, regner vi på i neste kapittel.`,
      { feil: D`Sannsynligheten for to jenter blant tre barn: Det kan bli 0, 1, 2 eller 3 jenter, altså fire muligheter, og $P=\frac{1}{4}$.`, rett: D`De fire mulighetene er ikke like sannsynlige. Tell de åtte rekkefølgene JJJ, JJG, JGJ … Tre av dem har nøyaktig to jenter, så $P=\frac{3}{8}$ når vi regner jente og gutt som like sannsynlige. «Gunstige delt på mulige» krever at alle de mulige er *like* sannsynlige.` },
      { tenk: "Tolv av de 300 spillene på Siste brikke mangler noe. Kasim velger kveldens tre helt tilfeldig. Hvordan ville du satt opp sannsynligheten for at alle tre er hele?", svar: D`$\frac{\binom{288}{3}}{\binom{300}{3}}=\frac{288\cdot 287\cdot 286}{300\cdot 299\cdot 298}\approx 0,884$. I omtrent hver niende trekning er minst ett av spillene ufullstendig.` }
    ], oppg: [
      { grad: 1, sp: UTEN + "I en pose er det 3 røde og 2 blå kuler. Du trekker to samtidig. Hva er sannsynligheten for at begge er røde?", svar: D`$\frac{\binom{3}{2}}{\binom{5}{2}}=\frac{3}{10}$` },
      { grad: 2, sp: UTEN + "Fire terninger kastes. Finn sannsynligheten for at alle viser ulike tall.", svar: D`$\frac{6\cdot 5\cdot 4\cdot 3}{6^4}=\frac{360}{1296}=\frac{5}{18}\approx 0,28$` },
      { grad: 3, sp: MED + "Fem kort trekkes fra en kortstokk på 52. Finn sannsynligheten for at alle er hjerter, og for at det er minst ett ess.", svar: D`$\frac{\binom{13}{5}}{\binom{52}{5}}\approx 0,0005$. Minst ett ess: $1-\frac{\binom{48}{5}}{\binom{52}{5}}\approx 0,341$` },
      { grad: 3, sp: MED + "I Lotto trekkes 7 av 34 tall. Hvor mange rekker har nøyaktig 6 rette? Hvor stor er sannsynligheten for å få ingen rette?", svar: D`$\binom{7}{6}\cdot\binom{27}{1}=189$ rekker. Ingen rette: $\frac{\binom{27}{7}}{\binom{34}{7}}\approx 0,165$` },
      { grad: 4, sp: UTEN + "Seks personer, blant dem A og B, stiller seg tilfeldig i kø. Finn sannsynligheten for at det står nøyaktig én person mellom A og B.", svar: D`Plassene til A og B kan velges på $\binom{6}{2}=15$ måter. Med én mellom: (1,3), (2,4), (3,5), (4,6), altså 4. $P=\frac{4}{15}$` },
      { grad: 5, sp: UTEN + D`Du skal ha minst 50 prosent sjanse for å få minst én sekser. Hvor mange terningkast trengs? Hvor mange *personer* trengs for at det skal være over 50 prosent sjanse for at minst én har bursdag på *din* dato? Forklar hvorfor svaret er så mye større enn 23.`, svar: D`Sekser: $\left(\frac{5}{6}\right)^n\leq 0,5$ gir $n\geq 3,8$, altså 4 kast. Bursdag: $\left(\frac{364}{365}\right)^n<0,5$ gir $n\geq 253$. Her er det bare par der *du* er med som teller. Med 23 personer finnes det 253 par i alt.` }
    ] },
/* ---------------------------------------------------------------- 10E */
  { navn: "Test deg selv", km: "KM3138 KM3133", inn: [
      D`Det vanskelige med kombinatorikk er ikke å regne, men å se hvilken av de fire typene du har foran deg. Ord som «rekkefølge», «kode» og «plassering» tyder på ordnet. Ord som «gruppe», «utvalg» og «kombinasjon» tyder på uordnet. Men ordene kan lure deg: En «kodekombinasjon» er ordnet, og en «rekke» i Lotto er uordnet. Det sikreste er å skrive opp to eksempler, bytte om på dem og spørre: Er dette det samme, eller noe nytt?`,
      { tab: [["Situasjon", "Rekkefølge?", "Gjentakelse?", "Antall"], ["PIN med 4 sifre", "ja", "ja", D`$10^4=10\,000$`], ["Leder og kasserer blant 12", "ja", "nei", D`$12\cdot 11=132$`], ["Styre på 2 blant 12", "nei", "nei", D`$\binom{12}{2}=66$`], ["4 kuler is, 5 smaker", "nei", "ja", D`$\binom{8}{4}=70$`], ["Stokke 6 kort", "ja", "nei", D`$6!=720$`], ["Trekke 5 av 52 kort", "nei", "nei", D`$\binom{52}{5}=2\,598\,960$`]], t: "Seks situasjoner" },
      { eks: "Et skolelag på sju skal ha tre angripere og fire forsvarere. Det er 5 som kan spille angrep, og 7 andre som kan spille forsvar. Kapteinen velges blant de sju som er med. Hvor mange lag med kaptein finnes det? Hva er sannsynligheten for at en bestemt angriper er med hvis laget trekkes tilfeldig?", navn: "Flere steg", los: [
        D`Angripere: $\binom{5}{3}=10$. Forsvarere: $\binom{7}{4}=35$. Lag: $10\cdot 35=350$.`,
        D`Kaptein: 7 muligheter for hvert lag. $350\cdot 7=2\,450$.`,
        D`Er en bestemt angriper med, skal de to andre velges blant 4: $\binom{4}{2}=6$ av 10 muligheter. Forsvaret spiller ingen rolle, for det er likt oppe og nede. $P=\frac{6}{10}=0,6$.`,
        D`Enklere: Tre av fem angripere blir med, og alle har samme sjanse. $P=\frac{3}{5}$. Når du får et enkelt svar etter mye regning, er det verdt å lete etter den korte veien.`] },
      { f: kode(["from math import comb, perm, factorial", "print(comb(300, 3))       # uordnet, uten tilbakelegging", "print(perm(8, 3))         # ordnet, uten tilbakelegging", "print(10**4)              # ordnet, med tilbakelegging", "print(len(str(factorial(300))))"], { ut: ["4455100", "336", "10000", "615"] }), t: "De samme tallene i Python. Den siste linja teller sifrene i 300!." },
      D`### Uten kalkulator
      På en del uten hjelpemidler må du kunne regne ut små binomialkoeffisienter for hånd. Skriv dem alltid som en brøk med like mange faktorer oppe som nede, og forkort *før* du ganger: $\binom{12}{3}=\frac{12\cdot 11\cdot 10}{3\cdot 2\cdot 1}=2\cdot 11\cdot 10=220$. Svaret er alltid et helt tall. Blir det ikke det, har du regnet feil. Er $k$ større enn halvparten av $n$, bruker du symmetrien først.

      ### Å telle på to måter
      Flere ganger i kapitlet har vi funnet samme svar på to ulike måter. Det er den beste kontrollen som finnes i kombinatorikk, der det er lett å overbevise seg selv om noe galt. Tell med «alle minus de som ikke skal være med», og så direkte ved å dele i tilfeller. Er svarene like, kan du være ganske trygg. Er de forskjellige, har du lært noe.

      Får du et svar du ikke stoler på, kan du også krympe oppgaven. Bytt ut 300 spill med fire, kall dem A, B, C og D, og skriv opp alle utvalgene på tre. Du finner ABC, ABD, ACD og BCD, altså fire, og $\binom{4}{3}=4$. Hadde metoden din gitt 24, hadde du sett med en gang at den teller rekkefølger.

      Kasim holdt løftet sitt på tavla. Det var ingen kunst. Det var verre at han etter tre uker hadde skrevet opp det samme *ene* spillet fjorten ganger. «Aldri de samme tre», sa Ylva. «Du lovte aldri noe om ett.»`
    ], oppg: [
      { grad: 1, sp: UTEN + "På hvor mange måter kan du velge to av fem bøker å ta med på ferie? Hvor mange måter er det hvis du også bestemmer hvilken du leser først?", svar: "10 og 20" },
      { grad: 2, sp: UTEN + "En pizza kan ha hvilke som helst av seks slags fyll, også ingen. Hvor mange pizzaer er mulige? Hvor mange har nøyaktig tre slags?", svar: D`$2^6=64$ og $\binom{6}{3}=20$` },
      { grad: 3, sp: UTEN + "Av fem gutter og fire jenter skal tre trekkes ut tilfeldig. Finn sannsynligheten for at alle er av samme kjønn.", svar: D`$\frac{\binom{5}{3}+\binom{4}{3}}{\binom{9}{3}}=\frac{10+4}{84}=\frac{1}{6}$` },
      { grad: 3, sp: MED + "Fem venner bestiller hver sin av åtte retter uten å snakke sammen. Anta at alle rettene er like populære. Hva er sannsynligheten for at minst to bestiller det samme?", svar: D`$1-\frac{8\cdot 7\cdot 6\cdot 5\cdot 4}{8^5}=1-\frac{6720}{32\,768}\approx 0,795$` },
      { grad: 4, sp: MED + D`For hvilken $n\geq 5$ er $\binom{n}{2}=\binom{n}{5}$? Finn også $n$ når $\binom{n}{2}=190$.`, svar: D`Symmetrien gir $n=2+5=7$: begge er 21. $\frac{n(n-1)}{2}=190$ gir $n^2-n-380=0$ og $n=20$.` },
      { grad: 5, sp: UTEN + D`Vis at $\binom{2n}{2}=2\binom{n}{2}+n^2$ både ved regning og ved å tenke på $n$ kvinner og $n$ menn som skal velge ut to personer.`, svar: D`Regning: $\frac{2n(2n-1)}{2}=2n^2-n$, og $2\cdot\frac{n(n-1)}{2}+n^2=n^2-n+n^2$. Telling: To av samme kjønn kan velges på $\binom{n}{2}$ måter for kvinnene og like mange for mennene. Én av hver: $n\cdot n$.` }
    ] }
  ],
  sam: [
    "Gang når du gjør det ene valget og så det andre. Legg sammen når det er enten eller.",
    D`Ordnet med tilbakelegging: $n^k$. Ordnet uten: $\frac{n!}{(n-k)!}$. Uordnet uten: $\binom{n}{k}$. Uordnet med: $\binom{n+k-1}{k}$.`,
    D`$n!$ er antall rekkefølger av $n$ ulike ting, og $0!=1$.`,
    D`$\binom{n}{k}=\frac{n!}{k!(n-k)!}=\binom{n}{n-k}$. I Pascals trekant er hvert tall summen av de to over, og rad $n$ har summen $2^n$.`,
    D`Er alle utfall like sannsynlige, er $P=\frac{\text{gunstige}}{\text{mulige}}$. Tell på samme måte oppe og nede. «Minst én»: $1-P(\text{ingen})$.`
  ],
  samf: F.svg(460, 196, F.tx(230, 22, "Betyr rekkefølgen noe?", { s: 17 }) + F.linje(180, 30, 120, 58, { b: 2.2, pil: true }) + F.linje(280, 30, 340, 58, { b: 2.2, pil: true }) + tx(128, 42, "ja", { s: 15 }) + tx(332, 42, "nei", { s: 15 }) + F.tx(115, 78, "Kan noe velges igjen?", { s: 14.5 }) + F.tx(345, 78, "Kan noe velges igjen?", { s: 14.5 }) + [["n · n · n …", "ja", "bla"], ["n · (n − 1) · …", "nei", "turkis"], ["is og bakverk", "ja", "oransje"], ["n over k", "nei", "gronn"]].map(([t, s, f], i) => { const x = 4 + i * 114; return F.linje(i < 2 ? 115 + (i ? 20 : -20) : 345 + (i > 2 ? 20 : -20), 86, x + 55, 128, { b: 2.2, pil: true }) + tx(x + 55 + (i % 2 ? 18 : -18), 106, s, { s: 14 }) + `<rect x="${x}" y="132" width="110" height="52" rx="6" fill="${FARGE[f]}" fill-opacity=".17" stroke="${FARGE[f]}" stroke-width="2.2"/>` + F.tx(x + 55, 163, t, { s: 14.5 }); }).join(""), { alt: "Valg av formel i kombinatorikk", maks: 530 })
}
])];
}
