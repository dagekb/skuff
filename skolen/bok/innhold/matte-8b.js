/* Matte 8, kapittel 2: Potenser og kvadratrøtter. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
const trad = k => vev([...Array(2 ** k)].map((_, i) => i.toString(2).padStart(k, "0").replace(/1/g, "X").replace(/0/g, ".")).reverse(), { kol: k, s: 20, maks: (k * 20 + 6) * 1.3 });
// Kvadrat med side s, tegnet i målestokk, med arealet inni og siden under
const kv = (l, k = 24) => { let x = 6, u = ""; const H = Math.max(...l.map(q => q[0])) * k; l.forEach(([s, a, t, f]) => { const w = s * k; u += R(x, 8 + H - w, w, w, f || "bla") + F.tx(x + w / 2, 8 + H - w / 2 + 6, a, { s: 17 }) + F.tx(x + w / 2, H + 32, t, { s: 16, f: "rod" }); x += w + 26; }); return svg(x - 14, H + 44, u, "Kvadrater tegnet i samme målestokk", Math.min(560, (x - 14) * 1.15)); };
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Potenser og kvadratrøtter", laer: [
    "Regne med potenser, og forklare hvorfor de vokser så fort",
    "Finne potensreglene selv ved å telle faktorer",
    "Skrive svært store og svært små tall på standardform",
    "Finne kvadratrøtter nøyaktig eller omtrent, og vite når du skal gjøre hva"],
  inn: [D`I uke 5 spør Marte det alle har lurt på: Hva betyr «14 tråder»?

    Torunn vet litt. Den siste vevstolen vevde smale bånd, 14 tråder brede. «Før hvert slag ble noen av trådene løftet, og resten ble liggende. Så gikk skyttelen tvers igjennom. Løftet eller ikke løftet, noe annet fantes ikke.»

    Marte tegner én tråd på et ark, så to, så tre. For hver tråd er det to muligheter. Hvor mange forskjellige rader kan man da lage med fjorten? Det spørsmålet er grunnen til at dette kapitlet kommer allerede nå.`,
    { rad: [{ f: trad(1), t: "1 tråd: 2 rader" }, { f: trad(2), t: "2 tråder: 4 rader" }, { f: trad(3), t: "3 tråder: 8 rader" }], t: "Rød rute er løftet, tom rute er ikke løftet. Hver ny tråd dobler antallet, for alle radene fra før kan få den nye tråden løftet eller ikke." }],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Hva er en potens?", ferd: ["m8-potensbegrep"], antall: [1, 1, 1, 1, 0], inn: [
      D`Tre tråder gir $2\cdot 2\cdot 2=8$ rader. Fjorten tråder gir et gangestykke med fjorten toere. Det orker ingen å skrive, så vi skriver $2^{14}$. En slik gjentatt ganging heter en **potens**. Tallet som ganges, er **grunntallet**. Det lille tallet er **eksponenten**, og det teller hvor mange ganger grunntallet er med som faktor.

      $$2^{14}=16\,384$$

      Så mange forskjellige rader finnes det altså. Marte skriver tallet på tavla, ser bort på stolpen og sier: «Alle tallene der er mindre enn dette.» Jonatan ser på lista. Det stemmer. Om det betyr noe, vet de ikke.`,
      { tab: [["Potens", "Tall", "Potens", "Tall"], ["$2^1$", "2", "$2^8$", "256"], ["$2^2$", "4", "$2^9$", "512"], ["$2^3$", "8", "$2^{10}$", "1024"], ["$2^4$", "16", "$2^{11}$", "2048"], ["$2^5$", "32", "$2^{12}$", "4096"], ["$2^6$", "64", "$2^{13}$", "8192"], ["$2^7$", "128", "$2^{14}$", D`16 384`]], t: "Potensene av 2. Du får bruk for tabellen flere ganger i boka." },
      D`### Å gange er ikke å legge sammen
      $2\cdot 14=28$ og $2^{14}=16\,384$. Forskjellen er at gangestykket *legger til* 2 hver gang, mens potensen *dobler*. I starten merkes det nesten ikke: $2\cdot 2=4$ og $2^2=4$. Etterpå løper potensen fra. En grei huskeregel er at $2^{10}=1024$ er omtrent tusen. Ti doblinger er altså omtrent det samme som å gange med tusen.`,
      { f: graf({ x: [0, 8], y: [0, 260], stegY: 50, h: 230, b: 340, xnavn: "n", f: [{ f: x => 2 ** x, navn: "2ⁿ", navnX: 7.2, farge: "rod" }, { f: x => 2 * x, navn: "2 · n", navnX: 6.6, farge: "bla" }], punkt: [1, 2, 3, 4, 5, 6, 7, 8].map(v => ({ x: v, y: 2 ** v, farge: "rod" })) }), t: D`$2\cdot n$ og $2^n$ er like for $n=1$ og $n=2$. For $n=8$ er de 16 og 256.`, side: true },
      { eks: D`Et ark er 0,1 mm tykt. Hvor tykk ville bunken blitt hvis du kunne brettet det 14 ganger?`, los: [
        D`Hver bretting dobler antall lag. Etter 14 ganger er det $2^{14}=16\,384$ lag.`,
        D`Tykkelsen er $16\,384\cdot 0,1=1638,4$ mm.`,
        D`Det er omtrent 1,64 meter, altså høyden til et voksent menneske. Å legge 14 ark oppå hverandre hadde gitt 1,4 mm.`] },
      { visste: D`Lenge ble det sagt at ingen kan brette et papir mer enn sju eller åtte ganger. I 2002 brettet den amerikanske eleven Britney Gallivan en over tusen meter lang rull med toalettpapir tolv ganger. Hun hadde først regnet ut hvor langt papiret måtte være.` },
      D`### Kvadrat og kube
      $5^2$ leses «fem i andre» eller «fem opphøyd i andre». Det er arealet av et kvadrat med side 5. $5^3$, «fem i tredje», er volumet av en terning med side 5. Derfor heter enhetene m² og m³: det er meter ganget med meter, og så med meter en gang til.`,
      { f: (() => { const t = 22, x0 = 200, d = 9; let u = ""; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) u += R(8 + i * t, 52 + j * t, t, t, "bla", { w: 1.4 }) + R(x0 + i * t, 52 + j * t, t, t, "bla", { w: 1.4 }); for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) { u += P(`M${x0 + i * t + k * d} ${52 - k * d}h${t}l${d} ${-d}h${-t}z`, "gronn", { w: 1.2 }) + P(`M${x0 + 5 * t + k * d} ${52 + i * t - k * d}v${t}l${d} ${-d}v${-t}z`, "oransje", { w: 1.2 }); } return svg(372, 196, u + F.tx(63, 186, "5² = 25", { s: 17 }) + F.tx(x0 + 60, 186, "5³ = 125", { s: 17 }), "Et kvadrat med 5 ganger 5 ruter og en terning med 5 ganger 5 ganger 5 små terninger", 440); })(), t: "Fem i andre er 25 ruter. Fem i tredje er 125 små terninger." },
      D`### Hva regnes først?
      Potensen er en pakke som må åpnes før du ganger og legger sammen. Den gjelder bare det som står rett under eksponenten. Vil du ha med mer, må du bruke parentes.`,
      { eks: D`Regn ut $3\cdot 2^4$ og $(3\cdot 2)^4$. Hvorfor blir de så forskjellige?`, los: [
        D`$3\cdot 2^4=3\cdot 16=48$. Bare toeren er opphøyd i fjerde.`,
        D`$(3\cdot 2)^4=6^4=1296$. Her er treeren også med fire ganger.`,
        D`Skriver vi ut det siste, får vi $3\cdot 2\cdot 3\cdot 2\cdot 3\cdot 2\cdot 3\cdot 2=3^4\cdot 2^4=81\cdot 16=1296$. Det er tre treere mer enn i det første, og $48\cdot 27=1296$.`] },
      { regel: D`$a^n$ betyr at $a$ er faktor $n$ ganger: $a^n=a\cdot a\cdot\ldots\cdot a$.

        - Regn ut potenser før du ganger, deler, legger sammen og trekker fra.
        - Eksponenten gjelder bare det den står rett ved.
        - $a^1=a$, og $1^n=1$ uansett hvor stor $n$ er.`, navn: "Potens" },
      { eks: D`Jonatan vil ha flere medlemmer. Forslaget: Han ber tre personer dagen i dag. I morgen ber hver av dem tre nye, og slik fortsetter det. Hvor mange nye blir spurt på dag 5? Holder planen?`, los: [
        D`Dag 1: 3. Dag 2: $3\cdot 3=9$. Dag 3: $3^3=27$. Dag 4: $3^4=81$. Dag 5: $3^5=243$.`,
        D`Til sammen er det $3+9+27+81+243=363$ personer på fem dager.`,
        D`Det går bare 240 elever på ungdomsskolen i Kverndal. Etter dag 4 er $3+9+27+81=120$ spurt, altså halve skolen. På dag 5 finnes det ikke nok folk igjen.`,
        D`Slik sprekker alle kjedebrev og pyramidespill også: De trenger flere nye mennesker enn det finnes.`] },
      { feil: D`$2^5=2\cdot 5=10$`, rett: D`Eksponenten sier hvor mange *toere* som ganges, ikke hva toeren skal ganges med: $2^5=2\cdot 2\cdot 2\cdot 2\cdot 2=32$. Og rekkefølgen har noe å si: $5^2=25$.` },
      { tenk: D`$2^4=16$ og $4^2=16$. Finnes det to andre, ulike hele tall over 1 der $a^b=b^a$? Prøv noen.`, svar: D`Nei. 2 og 4 er det eneste paret. Prøver du $2^3=8$ og $3^2=9$, eller $3^4=81$ og $4^3=64$, ser du at den største eksponenten vinner så snart tallene blir litt større. At det aldri slår til igjen, er vanskeligere å vise, og det hører hjemme på videregående.` }
    ], oppg: [
      O(1, abc(D`Skriv som potens, og regn ut.`, D`$4\cdot 4\cdot 4$`, D`$10\cdot 10\cdot 10\cdot 10\cdot 10$`, D`$1\cdot 1\cdot 1\cdot 1\cdot 1\cdot 1$`), svar(D`$4^3=64$`, D`$10^5=100\,000$`, D`$1^6=1$`)),
      O(1, abc(D`Regn ut.`, D`$7^2$`, D`$2^6$`, D`$3^3$`, D`$0,5^2$`), svar("49", "64", "27", "0,25")),
      O(2, abc(D`Regn ut. Pass på rekkefølgen.`, D`$2\cdot 5^2$`, D`$(2\cdot 5)^2$`, D`$20-3^2$`, D`$2^3+3^2$`), svar("50", "100", "11", "17")),
      O(2, D`Hvor mange forskjellige rader kan man lage med 6 tråder når hver tråd enten er løftet eller ikke? Og med 7?`, D`$2^6=64$ og $2^7=128$.`),
      O(3, D`Sett potensene i rekkefølge fra den minste, uten kalkulator: $\;2^7$, $\;\;10^2$, $\;\;3^4$, $\;\;5^3$, $\;\;11^2$.`, D`$3^4=81$, $\;10^2=100$, $\;11^2=121$, $\;5^3=125$, $\;2^7=128$.`),
      O(3, D`En hengelås har fire hjul med ti sifre på hvert. Hvor mange koder finnes det? Tenk deg at du prøver én kode i sekundet. Hvor lang tid tar det å prøve alle? Hvor lang tid tar det hvis låsen får ett hjul til?`, D`$10^4=10\,000$ koder. 10 000 sekunder er omtrent 2 timer og 47 minutter. Med fem hjul er det $10^5$ koder, altså ti ganger så lang tid: nesten 28 timer.`),
      O(4, D`Du får velge lønn for å vaske hallen i 14 dager. **A:** 100 kr per dag. **B:** 1 krone den første dagen, 2 kroner den andre, 4 kroner den tredje, og så videre, dobbelt så mye hver dag. Hva tjener du mest på? Fra hvilken dag har B gitt mest til sammen?`, D`A gir 1400 kr. B gir $1+2+4+\ldots+2^{13}=2^{14}-1=16\,383$ kr. Etter 10 dager har B gitt 1023 kr og A 1000 kr, så B leder fra og med dag 10. (Etter 9 dager er det 511 mot 900.)`),
      O(4, D`Forklar for en som er borte fra skolen i dag, hvorfor $2^{11}$ er dobbelt så stort som $2^{10}$, uten å regne ut tallene. Hvor mye større er $2^{14}$ enn $2^{10}$?`, D`$2^{11}$ har én toer til i gangestykket, og å gange med 2 er å doble. $2^{14}$ har fire toere til, altså er det $2^4=16$ ganger så stort.`),
      O(4, D`Er påstanden sann alltid, noen ganger eller aldri? «Når du opphøyer et tall i andre, blir svaret større enn tallet du startet med.» Begrunn.`, D`Noen ganger. $3^2=9$ er større enn 3. Men $1^2=1$ og $0^2=0$ er like store som tallet, og $0,5^2=0,25$ er mindre. Regelen gjelder for tall over 1, og for negative tall.`),
      O(5, D`Skriv 100 som en sum av potenser av 2, der du bruker hver potens høyst én gang. Husk at $1$ også er en potens av 2, som du får vite mer om i neste avsnitt. Gjør det samme med 956. Hvor mange potenser trenger du?`, D`$100=64+32+4$. $956=512+256+128+32+16+8+4$, altså sju potenser. En trygg metode: Ta den største potensen som får plass, trekk den fra, og gjenta med det som er igjen.`),
      O(5, D`Hva er siste siffer i $2^{50}$? Skriv ned siste siffer i de første potensene av 2, og let etter et mønster.`, D`Siste siffer går i ring: 2, 4, 8, 6, 2, 4, 8, 6 … Mønsteret gjentar seg for hver fjerde potens. 50 delt på 4 gir 12 hele runder og 2 til overs, så siste siffer er det samme som i $2^2$, altså 4.`)
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Potensreglene", ferd: ["m8-potenser"], antall: [1, 1, 1, 0, 1], inn: [
      D`Hva er $5^2\cdot 5^3$? Du kan regne ut $25\cdot 125$. Eller du kan telle femmere. Alle reglene i dette avsnittet kommer av å telle faktorer, og glemmer du en regel, kan du lage den på nytt på ti sekunder.`,
      { f: F.steg([[D`5^2\cdot 5^3`, "to femmere ganger tre femmere"], [D`=(5\cdot 5)\cdot(5\cdot 5\cdot 5)`, "skriv dem ut og tell: det er fem"], [D`=5^{2+3}=5^5`, "eksponentene legges sammen"]]) },
      D`Når vi deler, forsvinner faktorer. En femmer i telleren og en i nevneren blir til 1, og kan strykes:`,
      { f: F.steg([[D`\frac{7^5}{7^3}`, "fem sjuere over, tre under"], [D`=\frac{7\cdot 7\cdot 7\cdot 7\cdot 7}{7\cdot 7\cdot 7}`, "stryk tre av hver"], [D`=7^{5-3}=7^2`, "to er igjen, for 5 − 3 = 2"]]) },
      D`Og hvis en potens står inne i en parentes med en ny eksponent? $(3^2)^4$ betyr at $3^2$ er med fire ganger. Det blir fire grupper med to treere i hver, altså $2\cdot 4=8$ treere: $(3^2)^4=3^8$.

      Står det et gangestykke eller en brøk i parentesen, teller du på samme måte. $(2\cdot 5)^3=2\cdot 5\cdot 2\cdot 5\cdot 2\cdot 5$ har tre toere og tre femmere, altså $2^3\cdot 5^3$. Og $\left(\frac{2}{3}\right)^3=\frac{2}{3}\cdot\frac{2}{3}\cdot\frac{2}{3}$ har tre toere over brøkstreken og tre treere under, altså $\frac{2^3}{3^3}$.`,
      { regel: D`Når grunntallet er det **samme**:

        $$a^m\cdot a^n=a^{m+n}\qquad \frac{a^m}{a^n}=a^{m-n}\qquad (a^m)^n=a^{m\cdot n}$$

        Når eksponenten gjelder et gangestykke eller en brøk: $\;(a\cdot b)^n=a^n\cdot b^n\;$ og $\;\left(\frac{a}{b}\right)^n=\frac{a^n}{b^n}$.`, navn: "Potensreglene" },
      { eks: D`Skriv $\frac{2^6\cdot 2^5}{(2^2)^3}$ som én potens, og regn ut.`, los: [
        D`Telleren: $2^6\cdot 2^5=2^{11}$. Nevneren: $(2^2)^3=2^6$.`,
        D`$\frac{2^{11}}{2^6}=2^{5}=32$.`,
        D`Kontroll med tall: $64\cdot 32=2048$ og $2048:64=32$. Det stemmer, men veien om reglene ga mindre tall.`] },
      D`### Hva er $2^0$?
      Å gange 2 med seg selv null ganger høres meningsløst ut. Men se på rekka når vi går nedover. For hvert steg blir eksponenten én mindre, og tallet halveres:`,
      { tab: [["Potens", "$2^3$", "$2^2$", "$2^1$", "$2^0$", "$2^{-1}$", "$2^{-2}$"], ["Tall", "8", "4", "2", "1", D`$\frac{1}{2}$`, D`$\frac{1}{4}$`]], t: "Del på 2 for hvert steg mot høyre. Mønsteret trenger ikke stoppe ved null." },
      D`Skal mønsteret holde, må $2^0=1$, og $2^{-1}$ må være en halv. Regelen for deling sier det samme. $\frac{5^3}{5^3}$ er 1, for et tall delt på seg selv er alltid 1. Etter regelen er det også $5^{3-3}=5^0$. Da må $5^0=1$.

      Med negativ eksponent er det flere faktorer i nevneren enn i telleren. $\frac{5^2}{5^5}$ har to femmere over og fem under. Etter strykingen står det tre igjen *under*:

      $$\frac{5^2}{5^5}=\frac{1}{5^3}\qquad\text{og etter regelen}\qquad\frac{5^2}{5^5}=5^{2-5}=5^{-3}$$`,
      { regel: D`$$a^0=1\qquad\qquad a^{-n}=\frac{1}{a^n}\qquad\qquad (a\neq 0)$$`, navn: "Null og negative eksponenter" },
      { feil: D`$2^{-3}=-8$`, rett: D`Minus i eksponenten betyr ikke at tallet er negativt. Det betyr at faktorene står i nevneren: $2^{-3}=\frac{1}{2^3}=\frac{1}{8}=0,125$. Et positivt grunntall gir aldri et negativt svar.` },
      D`### Når reglene ikke gjelder
      Reglene handler om å **gange og dele** potenser med **samme grunntall**. $2^3+2^4$ er $8+16=24$, og det er ikke en potens av 2 i det hele tatt. $2^3\cdot 5^2$ er $8\cdot 25=200$, og det kan ikke skrives med ett grunntall ved hjelp av reglene.

      Noen ganger kan du likevel lage samme grunntall først. 4, 8 og 16 er alle potenser av 2.`,
      { eks: D`Skriv $8^2\cdot 4$ som en potens av 2.`, los: [
        D`$8=2^3$ og $4=2^2$. Sett inn: $8^2\cdot 4=(2^3)^2\cdot 2^2$.`,
        D`$(2^3)^2=2^6$, så vi får $2^6\cdot 2^2=2^8$.`,
        D`Kontroll: $8^2\cdot 4=64\cdot 4=256$, og $2^8=256$.`] },
      { tenk: D`Kan $2^3+2^3$ skrives som én potens av 2? Hva med $3^4+3^4+3^4$?`, svar: D`Ja. $2^3+2^3=2\cdot 2^3=2^4=16$. Og $3^4+3^4+3^4=3\cdot 3^4=3^5=243$. Det er ikke en ny regel for pluss: To like ledd er det samme som å gange med 2, og da kan vi bruke regelen for gange.` }
    ], oppg: [
      O(1, abc(D`Skriv som én potens.`, D`$3^4\cdot 3^2$`, D`$\frac{10^7}{10^4}$`, D`$(5^3)^2$`, D`$x^2\cdot x^5$`), svar(D`$3^6$`, D`$10^3$`, D`$5^6$`, D`$x^7$`)),
      O(1, abc(D`Regn ut.`, D`$9^0$`, D`$10^{-1}$`, D`$2^{-2}$`, D`$(-4)^0$`), svar("1", D`$\frac{1}{10}=0,1$`, D`$\frac{1}{4}=0,25$`, "1")),
      O(2, abc(D`Skriv som én potens, og regn ut svaret.`, D`$2^3\cdot 2^4$`, D`$\frac{3^6}{3^4}$`, D`$\frac{5^4\cdot 5}{5^3}$`), svar(D`$2^7=128$`, D`$3^2=9$`, D`$5^{4+1-3}=5^2=25$`)),
      O(2, abc(D`Regelen passer ikke for alle disse. Bruk den der den gjelder, og regn vanlig ellers.`, D`$2^2\cdot 2^3$`, D`$2^2+2^3$`, D`$2^2\cdot 3^2$`, D`$3^3-3^2$`), svar(D`$2^5=32$`, D`$4+8=12$`, D`$4\cdot 9=36$, eller $(2\cdot 3)^2=6^2=36$`, D`$27-9=18$`)),
      O(3, abc(D`Finn tallet som mangler.`, D`$7^3\cdot 7^{□}=7^{10}$`, D`$(2^{□})^4=2^{12}$`, D`$\frac{6^{□}}{6^5}=6^2$`, D`$4^{□}=1$`), svar("7", "3", "7", "0")),
      O(3, D`Runa skriver $4^3\cdot 4^2=16^5$. Hva har hun tenkt, og hva er riktig? Vis det ved å skrive ut faktorene.`, D`Hun la sammen eksponentene, som er riktig, men ganget grunntallene også. Skriver du det ut, står det $(4\cdot 4\cdot 4)\cdot(4\cdot 4)$, og det er fem firere: $4^5=1024$. Ingen av firerne har blitt til 16.`),
      O(4, abc(D`Skriv som en potens av 2.`, D`$4\cdot 16$`, D`$8^3$`, D`$\frac{32}{4^2}$`, D`$\frac{1}{64}$`), svar(D`$2^2\cdot 2^4=2^6$`, D`$(2^3)^3=2^9$`, D`$\frac{2^5}{2^4}=2^1$`, D`$2^{-6}$`)),
      O(4, D`Hva er størst, $2^{30}$ eller $10^9$? Bruk at $2^{10}=1024$, og svar uten kalkulator.`, D`$2^{30}=(2^{10})^3=1024^3$, og $10^9=(10^3)^3=1000^3$. Siden 1024 er større enn 1000, er $2^{30}$ størst.`),
      O(5, D`En venn sier: «$0^0$ må være 1, for alt opphøyd i null er 1.» En annen sier: «Nei, det må være 0, for null ganger noe er null.» Hva sier rekka $3^0$, $2^0$, $1^0$ om saken? Hva sier rekka $0^3$, $0^2$, $0^1$? Hvorfor står det $a\neq 0$ i regelen?`, D`Den første rekka er 1, 1, 1 og peker mot 1. Den andre er 0, 0, 0 og peker mot 0. Begge har altså et poeng, og mønstrene krangler. I begrunnelsen for $a^0=1$ delte vi på $a$, og det går ikke når $a=0$. Derfor holder regelen seg unna det tallet.`),
      O(5, D`Lag et regnestykke med minst tre potenser, der både regelen for gange og regelen for deling må brukes, og der svaret er $3^2$. Lag ett til som ser likt ut, men der reglene *ikke* kan brukes.`, D`For eksempel: $\frac{3^5\cdot 3}{3^4}=3^{5+1-4}=3^2$. Bytter du gangetegnet med pluss, $\frac{3^5+3}{3^4}$, kan ikke telleren slås sammen med reglene.`)
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Tall på standardform", ferd: ["m8-standardform"], antall: 1, inn: [
      D`Sola er omtrent 150 000 000 km unna. En rød blodcelle er omtrent 0,0000075 m bred. Slike tall er tunge å lese og lette å skrive feil. Mister du én null, har du flyttet sola til en tidel av avstanden.

      Løsningen er å la en tierpotens holde styr på nullene. $150\,000\,000$ er $1,5$ ganget med 10 åtte ganger, altså $1,5\cdot 10^8$. Eksponenten forteller hvor mange plasser kommaet har flyttet seg.`,
      { f: F.steg([[D`47\,000`, "kommaet står usynlig bakerst: 47 000,0"], [D`4,7000`, "flytt det til det står ett siffer foran"], [D`=4,7\cdot 10^4`, "det gikk fire plasser, så vi ganger med 10 fire ganger"]]) },
      D`Små tall går den andre veien. $0,0032$ er $3,2$ delt på 10 tre ganger, og å dele på $10^3$ er det samme som å gange med $10^{-3}$. Derfor er $0,0032=3,2\cdot 10^{-3}$. Her får du bruk for de negative eksponentene fra forrige avsnitt.`,
      { regel: D`Et tall er skrevet på **standardform** når det står som

        $$a\cdot 10^n$$

        der $a$ er fra og med 1, men mindre enn 10, og $n$ er et helt tall.

        - Store tall (10 og oppover) får positiv eksponent.
        - Små tall (mellom 0 og 1) får negativ eksponent.`, navn: "Standardform" },
      { tab: [["Tall", "Navn", "Eksempel"], ["$10^9$", "milliard", D`Det bor omtrent $8,3\cdot 10^9$ mennesker på jorda (2026)`], ["$10^6$", "million", D`$5,6\cdot 10^6$ i Norge (2026)`], ["$10^3$", "tusen", D`$1\text{ km}=10^3\text{ m}$`], ["$10^{-3}$", "tusendel", D`$1\text{ mm}=10^{-3}\text{ m}$`], ["$10^{-6}$", "milliondel", D`En bakterie er noen få ganger $10^{-6}\text{ m}$`]], t: "Tierpotenser du møter ofte. Innbyggertallene er avrundet." },
      D`### Hvem er størst?
      Når to tall står på standardform, ser du på eksponenten først. $2\cdot 10^7$ er større enn $9\cdot 10^6$, selv om 9 er større enn 2. Bare når eksponentene er like, trenger du å se på tallet foran. Med negative eksponenter er $10^{-3}$ større enn $10^{-5}$, for en tusendel er mer enn en hundretusendel.`,
      { eks: D`Er $32\cdot 10^4$ skrevet på standardform? Hvis ikke, skriv det om.`, los: [
        D`Nei. Verdien er riktig, men 32 er ikke mindre enn 10.`,
        D`Skriv $32=3,2\cdot 10^1$. Da er $32\cdot 10^4=3,2\cdot 10^1\cdot 10^4=3,2\cdot 10^5$.`,
        D`Kontroll: Begge er 320 000. Når tallet foran ble ti ganger mindre, måtte tierpotensen bli ti ganger større.`] },
      D`### Regne med standardform
      Gangestykker kan stokkes, så vi tar tallene for seg og tierpotensene for seg. Det er bare regnelovene fra kapittel 1 og potensreglene fra 2B, brukt samtidig.`,
      { eks: D`Lyset går $3\cdot 10^8$ meter i sekundet. Sola er $1,5\cdot 10^{11}$ meter unna. Hvor lang tid bruker sollyset hit?`, los: [
        D`Tid er strekning delt på fart: $\frac{1,5\cdot 10^{11}}{3\cdot 10^8}$.`,
        D`Tallene for seg: $1,5:3=0,5$. Tierpotensene for seg: $\frac{10^{11}}{10^8}=10^3$.`,
        D`$0,5\cdot 10^3=500$ sekunder. På standardform er det $5\cdot 10^2$.`,
        D`500 sekunder er 8 minutter og 20 sekunder. Lyset som treffer hallen nå, forlot sola for drøyt åtte minutter siden.`] },
      { eks: D`Regn ut $4\cdot 10^5+3\cdot 10^4$.`, los: [
        D`Her er det pluss, så potensreglene hjelper ikke. Vi må ha **samme tierpotens** før vi kan legge sammen.`,
        D`$4\cdot 10^5=40\cdot 10^4$. Da er summen $40\cdot 10^4+3\cdot 10^4=43\cdot 10^4$.`,
        D`På standardform: $4,3\cdot 10^5$. Med vanlige tall: $400\,000+30\,000=430\,000$.`] },
      { feil: D`$4\cdot 10^5+3\cdot 10^4=7\cdot 10^9$`, rett: D`Å legge sammen eksponentene gjelder bare når du ganger. Sju milliarder er helt urimelig når du legger sammen 400 000 og 30 000. Et raskt overslag tar slike feil hver gang.` },
      D`### Kalkulatoren
      Når svaret blir for langt, skriver kalkulatoren det på standardform. Mange viser det med en E: 1.5E8 betyr $1,5\cdot 10^8$, og 3.2E-3 betyr $3,2\cdot 10^{-3}$. Bokstaven E står for eksponent, ikke for «error».`,
      { tenk: D`Hvorfor må tallet foran være mindre enn 10? Alle ville jo skjønt $15\cdot 10^7$ også.`, svar: D`Fordi hvert tall da får nøyaktig én skrivemåte. $150\,000\,000$ kan skrives $15\cdot 10^7$, $1,5\cdot 10^8$ og $0,15\cdot 10^9$. Uten en avtale kunne du ikke sammenlignet to tall bare ved å se på eksponenten.` }
    ], oppg: [
      O(1, abc(D`Skriv som vanlig tall.`, D`$6\cdot 10^4$`, D`$2,5\cdot 10^6$`, D`$7\cdot 10^{-2}$`, D`$1,08\cdot 10^3$`), svar("60 000", "2 500 000", "0,07", "1080")),
      O(1, abc(D`Skriv på standardform.`, "80 000", "3 400 000", "0,005", "129"), svar(D`$8\cdot 10^4$`, D`$3,4\cdot 10^6$`, D`$5\cdot 10^{-3}$`, D`$1,29\cdot 10^2$`)),
      O(2, abc(D`Skriv tallet i setningen på standardform.`, D`Månen er omtrent 384 000 km unna.`, D`Et hårstrå er omtrent 0,00007 m tykt.`, D`Et år er omtrent 31 500 000 sekunder.`), svar(D`$3,84\cdot 10^5$ km`, D`$7\cdot 10^{-5}$ m`, D`$3,15\cdot 10^7$ s`)),
      O(2, abc(D`Regn ut, og skriv svaret på standardform.`, D`$(2\cdot 10^3)\cdot(4\cdot 10^5)$`, D`$\frac{9\cdot 10^8}{3\cdot 10^2}$`, D`$(5\cdot 10^4)\cdot(6\cdot 10^3)$`), svar(D`$8\cdot 10^8$`, D`$3\cdot 10^6$`, D`$30\cdot 10^7=3\cdot 10^8$`)),
      O(3, D`Sett tallene i rekkefølge fra det minste: $\;4\cdot 10^{-3}$, $\;\;3,9\cdot 10^2$, $\;\;0,04$, $\;\;4\cdot 10^{-4}$, $\;\;39$.`, D`$4\cdot 10^{-4}$, $\;4\cdot 10^{-3}$, $\;0,04$, $\;39$, $\;3,9\cdot 10^2$.`),
      O(3, D`Marte leser 2.4E7 på kalkulatoren og sier «to komma fire opphøyd i sju». Hva skulle hun sagt? Hvor stort er tallet, og hvor stort er $2,4^7$ omtrent?`, D`Hun skulle sagt «to komma fire ganger ti i sjuende», altså 24 millioner. $2,4^7\approx 459$, og det er noe helt annet.`),
      O(4, D`En sytråd er $2\cdot 10^{-4}$ m tykk. Hvor mange ganger må den legges ved siden av seg selv for å dekke hallens bredde på 18 m? Skriv svaret på standardform.`, D`$\frac{18}{2\cdot 10^{-4}}=9\cdot 10^4$, altså 90 000 ganger. Kontroll: $90\,000\cdot 0,0002=18$.`),
      O(4, D`Lysåret er strekningen lyset går på ett år. Bruk $3\cdot 10^8$ meter i sekundet og $3,15\cdot 10^7$ sekunder i året, og regn ut lysåret i meter og i kilometer.`, D`$3\cdot 10^8\cdot 3,15\cdot 10^7=9,45\cdot 10^{15}$ m, altså $9,45\cdot 10^{12}$ km. Det er omtrent 9,5 billioner kilometer.`),
      O(5, D`Hvor mange hjerteslag har du bak deg? Anslå hvor fort hjertet slår i hvile og hvor gammel du er, regn ut, og skriv svaret på standardform med ett siffer foran kommaet. Hva i svaret er du sikker på, og hva er du usikker på?`, D`For eksempel: 80 slag i minuttet i 13 år er $80\cdot 60\cdot 24\cdot 365\cdot 13\approx 5,5\cdot 10^8$, altså omtrent en halv milliard. Eksponenten er ganske sikker. Tallet foran er mye mer usikkert, for pulsen varierer, og den er høyere hos små barn.`),
      O(5, D`Er det alltid slik at produktet av to tall på standardform får en eksponent som er summen av eksponentene? Finn et eksempel der det stemmer, og et der det ikke gjør det.`, D`Nei. $(2\cdot 10^3)\cdot(4\cdot 10^2)=8\cdot 10^5$ stemmer. $(5\cdot 10^3)\cdot(4\cdot 10^2)=20\cdot 10^5=2\cdot 10^6$ får én mer, fordi $5\cdot 4$ er over 10. Den kan aldri bli mer enn én større, for tallene foran gir et produkt under 100.`)
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Kvadratrot", ferd: ["m8-kvadratrot"], antall: [1, 1, 1, 1, 0], inn: [
      D`Kjenner du siden i et kvadrat, finner du arealet ved å gange siden med seg selv. Men hva om du kjenner arealet og vil ha siden?

      Runa vil male et kvadratisk dansegulv foran scenen på 49 m². Da må siden være 7 meter, for $7\cdot 7=49$. Hun har tatt **kvadratroten** av 49. Den skrives $\sqrt{49}=7$. Å ta kvadratroten er det motsatte av å opphøye i andre.`,
      { f: kv([[3, "9", "√9 = 3"], [5, "25", "√25 = 5"], [7, "49", "√49 = 7"]], 20), t: "Tallet inne i kvadratet er arealet. Kvadratroten er siden." },
      { tab: [["Tall", "Kvadrat", "Tall", "Kvadrat"], ["1", "1", "7", "49"], ["2", "4", "8", "64"], ["3", "9", "9", "81"], ["4", "16", "10", "100"], ["5", "25", "11", "121"], ["6", "36", "12", "144"]], t: "Tallene 1, 4, 9, 16 … kalles kvadrattall. Lær dem til og med 144 utenat, så ser du dem når de dukker opp." },
      D`### Når det ikke går opp
      Runa ombestemmer seg. Gulvet skal være 30 m². Nå finnes det ikke noe helt tall som passer. 30 ligger mellom kvadrattallene 25 og 36, så siden må ligge mellom 5 og 6:`,
      { f: kv([[5, "25", "5"], [Math.sqrt(30), "30", "√30"], [6, "36", "6"]], 22), t: D`$\sqrt{25}<\sqrt{30}<\sqrt{36}$` },
      { eks: D`Finn $\sqrt{30}$ med én desimal uten rottegnet på kalkulatoren.`, los: [
        D`Den ligger mellom 5 og 6, omtrent midt imellom. Prøv 5,5: $5,5^2=30,25$. Litt for mye.`,
        D`Prøv 5,4: $5,4^2=29,16$. For lite.`,
        D`Svaret ligger mellom 5,4 og 5,5. 30,25 er mye nærmere 30 enn 29,16 er, så $\sqrt{30}\approx 5,5$.`,
        D`Kalkulatoren sier 5,477. Vil du ha flere desimaler, fortsetter du på samme måte med 5,47 og 5,48. I kapittel 9 lar vi et program gjøre jobben.`] },
      D`$\sqrt{30}$ kan aldri skrives nøyaktig som desimaltall, for desimalene fortsetter uten mønster. Er det viktig at svaret er helt riktig, lar du $\sqrt{30}$ stå. Skal du kjøpe maling, er 5,5 m mer enn nøyaktig nok.

      Noen røtter kan deles opp i mindre røtter. I $\sqrt{4\cdot 9}$ står det $2\cdot 2\cdot 3\cdot 3$ under rottegnet. Det kan stokkes til $(2\cdot 3)\cdot(2\cdot 3)$, altså er roten $2\cdot 3=6$, det samme som $\sqrt{4}\cdot\sqrt{9}$. Hvert par av like faktorer sender ett medlem ut av rottegnet. Stokkingen virker for alle positive tall: $(\sqrt{a}\cdot\sqrt{b})\cdot(\sqrt{a}\cdot\sqrt{b})=a\cdot b$.`,
      { regel: D`$\sqrt{a}$ er det tallet som *ikke er negativt*, og som ganget med seg selv gir $a$.

        For positive tall kan du dele opp under rottegnet når det er **gange eller deling**:

        $$\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}\qquad\qquad\sqrt{\frac{a}{b}}=\frac{\sqrt{a}}{\sqrt{b}}$$`, navn: "Kvadratrot" },
      { eks: D`Scenen er 108 m². Hvor lang er siden i et kvadrat med samme areal? Gi svaret både nøyaktig og avrundet.`, los: [
        D`Siden er $\sqrt{108}$. Let etter et kvadrattall som går opp i 108: $108=36\cdot 3$.`,
        D`$\sqrt{108}=\sqrt{36\cdot 3}=\sqrt{36}\cdot\sqrt{3}=6\sqrt{3}$. Dette er det nøyaktige svaret.`,
        D`$\sqrt{3}\approx 1,732$, så siden er omtrent $6\cdot 1,732\approx 10,4$ m.`,
        D`Kontroll: $10,4^2=108,16$. Bra nok for en scene.`] },
      { feil: D`$\sqrt{9+16}=\sqrt{9}+\sqrt{16}=3+4=7$`, rett: D`Rottegnet virker som en parentes: Regn ut det som står under, først. $\sqrt{9+16}=\sqrt{25}=5$. Pluss og minus kan ikke deles opp slik, og ett moteksempel er nok til å vise det.` },
      D`### To tall kan gi samme kvadrat
      Både $7\cdot 7$ og $(-7)\cdot(-7)$ er 49. Likningen $x^2=49$ har derfor to løsninger, $x=7$ og $x=-7$. Men $\sqrt{49}$ er bare ett tall, nemlig 7. Vi har blitt enige om at rottegnet alltid betyr den av dem som ikke er negativ. Er $x$ en lengde, er det uansett bare den positive som gir mening.

      $\sqrt{-49}$ finnes ikke blant tallene vi bruker, for ingen tall ganget med seg selv blir negative.`,
      { tenk: D`Er $\sqrt{a}$ alltid mindre enn $a$?`, svar: D`Nei. $\sqrt{25}=5$ er mindre enn 25, men $\sqrt{0,25}=0,5$ er større enn 0,25. For tall mellom 0 og 1 er roten størst. For 0 og 1 er de like.` }
    ], oppg: [
      O(1, abc(D`Regn ut.`, D`$\sqrt{64}$`, D`$\sqrt{121}$`, D`$\sqrt{1}$`, D`$\sqrt{0,09}$`), svar("8", "11", "1", "0,3")),
      O(1, abc(D`Mellom hvilke to hele tall ligger roten?`, D`$\sqrt{20}$`, D`$\sqrt{75}$`, D`$\sqrt{130}$`), svar("4 og 5", "8 og 9", "11 og 12")),
      O(2, abc(D`Regn ut.`, D`$\sqrt{16}+\sqrt{9}$`, D`$\sqrt{16+9}$`, D`$2\cdot\sqrt{36}$`, D`$\sqrt{6^2+8^2}$`), svar("7", "5", "12", "10")),
      O(2, D`Et kvadratisk teppe er 6,25 m². Hvor lang er siden, og hvor lang er kanten rundt hele teppet?`, D`$\sqrt{6,25}=2,5$ m. Omkretsen er $4\cdot 2,5=10$ m.`),
      O(3, abc(D`Skriv så enkelt som mulig, uten å runde av.`, D`$\sqrt{50}$`, D`$\sqrt{12}$`, D`$\sqrt{3}\cdot\sqrt{27}$`, D`$\sqrt{\frac{25}{81}}$`), svar(D`$5\sqrt{2}$`, D`$2\sqrt{3}$`, D`$\sqrt{81}=9$`, D`$\frac{5}{9}$`)),
      O(3, D`Finn $\sqrt{55}$ med én desimal ved å prøve deg fram. Vis hvilke tall du prøvde.`, D`$7^2=49$ og $8^2=64$. $7,4^2=54,76$ og $7,5^2=56,25$. 54,76 er nærmest 55, så $\sqrt{55}\approx 7,4$.`),
      O(4, D`Et rektangel er 4 m langt og 9 m bredt. Et kvadrat har samme areal. Hvilken av figurene trenger lengst list rundt kanten? Prøv med et annet rektangel også. Er det alltid slik?`, D`Begge er 36 m². Kvadratet har side 6 m og omkrets 24 m. Rektangelet har omkrets $2\cdot(4+9)=26$ m. Rektangelet trenger alltid mest list når arealet er det samme. For eksempel er omkretsen til $2\cdot 18$ hele 40 m.`),
      O(4, D`Idris sier: «Å ta kvadratroten er det samme som å dele på 2, for $\sqrt{4}=2$.» Hvordan vil du overbevise ham om at han tar feil? Finnes det flere tall der han tilfeldigvis har rett?`, D`Vis et moteksempel: $\sqrt{100}=10$, ikke 50. Han har også rett for 0, siden $\sqrt{0}=0$. Ellers finnes ingen: Skal $\sqrt{a}=\frac{a}{2}$, må $a=\frac{a^2}{4}$, og det stemmer bare for 0 og 4.`),
      O(5, D`Hvor mye må siden i et kvadrat ganges med for at arealet skal bli dobbelt så stort? Prøv med et kvadrat med side 5, og forklar hvorfor svaret er det samme for alle kvadrater.`, D`Arealet skal gå fra 25 til 50, så siden må bli $\sqrt{50}=5\sqrt{2}$. Den er altså ganget med $\sqrt{2}\approx 1,41$. Med side $s$ er det nye arealet $2s^2$, og $\sqrt{2s^2}=\sqrt{2}\cdot s$. Tallet $s$ spiller ingen rolle.`),
      O(5, D`Her er en gammel metode for å finne $\sqrt{a}$: Gjett et tall $g$. Regn ut $a:g$. Ta gjennomsnittet av $g$ og svaret, og bruk det som nytt gjett. Prøv med $\sqrt{30}$ og første gjett 5. Gjør det to ganger. Hvorfor blir gjettet bedre hver gang?`, D`$30:5=6$, og gjennomsnittet er 5,5. Så er $30:5,5\approx 5,4545$, og gjennomsnittet er omtrent 5,477. Det er riktig med tre desimaler etter bare to runder. Er gjettet for lite, blir $a:g$ for stort, og omvendt. Roten ligger alltid mellom de to, så midten er nærmere.`)
    ] },
/* ---------------------------------------------------------------- 2E */
  { navn: "Test deg selv", km: "KM13297 KM13303", inn: [
      D`### Lyset
      I uke 6 sitter gjengen under 48 lamper som durer. Idris har lest på målerne. Hver lampe bruker 125 watt, og de står på 30 timer i uka.

      «Dere skulle sett denne hallen da jeg var liten», sier Torunn. «Jeg fikk lov til å sitte her og vente på mor. Det var så lyst at jeg måtte knipe øynene sammen.» Hun ser opp på de grå platene i taket. «Men kanskje man bare husker det slik. Jeg var ikke gammel.»

      Jonatan skriver det ned. Han skriver ned alt folk sier når de ikke er sikre.`,
      { eks: D`Hvor mye energi bruker lyset i løpet av 40 uker? Skriv svaret i wattimer på standardform, og regn ut hva det koster når strømmen koster 1,50 kr per kilowattime.`, los: [
        D`Alle lampene til sammen: $48\cdot 125=6000=6\cdot 10^3$ watt.`,
        D`Antall timer: $40\cdot 30=1200=1,2\cdot 10^3$.`,
        D`Energien er effekten ganger tiden: $6\cdot 10^3\cdot 1,2\cdot 10^3=7,2\cdot 10^6$ wattimer.`,
        D`Kilo betyr $10^3$, så det er $7,2\cdot 10^3=7200$ kilowattimer. Prisen er $7200\cdot 1,50=10\,800$ kr.`,
        D`Kontroll: I kapittel 1 fant vi 270 kr per uke. $40\cdot 270=10\,800$. To veier, samme svar.`] },
      D`### Å velge riktig verktøy
      Potenser, standardform og røtter ser ut som tre forskjellige temaer, men de henger sammen. Er du usikker på hva en oppgave vil ha, kan du stille disse spørsmålene:

      - Står det **gange eller deling** mellom potensene, og er grunntallet det samme? Da kan reglene brukes. Står det pluss eller minus, må du regne ut hver potens for seg.
      - Er tallet så langt at du må telle nuller? Skriv det på standardform før du regner.
      - Kjenner du et areal og leter etter en side? Da er det kvadratroten du trenger.
      - Er svaret rimelig? $1,6$ meter for et brettet papir høres rart ut, men stemmer. $7\cdot 10^9$ kroner for lys i en hall gjør ikke det.

      Hos Torunn var svaret «kanskje man bare husker det slik». Hos oss er det bedre å regne en gang til på en annen måte.

      Jonatan regner forresten på noe annet også. Er 48 lamper mye? En vanlig stue har kanskje fem lamper på 8 watt, altså 40 watt. Hallen bruker 6000 watt, og $6000:40=150$. Lyset over hodet på gjengen tilsvarer 150 stuer. Slike sammenligninger gjør store tall lettere å forstå enn standardform alene. Standardform er god å *regne* med. Et bilde er godt å *tenke* med. Når du har funnet et svar med mange nuller, bør du gjøre begge deler.`,
      { tab: [["Du ser", "Du tenker"], [D`$6^3\cdot 6^4$`, "Samme grunntall og gange: legg sammen"], [D`$6^3+6^4$`, "Pluss: regn ut hver for seg"], [D`$0,00081$`, D`Skriv $8,1\cdot 10^{-4}$`], [D`$\sqrt{70}$`, "Mellom 8 og 9, nærmest 8"]], t: "Fire uttrykk, fire ulike reaksjoner." }
    ], oppg: [
      O(1, D`Regn ut $5\cdot 2^3-4^2$.`, D`$5\cdot 8-16=24$`),
      O(1, D`Skriv 0,00062 på standardform.`, D`$6,2\cdot 10^{-4}$`),
      O(2, D`Regn ut $\frac{4^7}{4^5}+\sqrt{49}-3^0$.`, D`$16+7-1=22$`),
      O(2, D`Hva er størst, $\sqrt{90}$ eller $3^2$? Forklar uten kalkulator.`, D`$\sqrt{90}$, for $3^2=9=\sqrt{81}$, og 90 er større enn 81.`),
      O(3, abc(D`Skriv som én potens hvis det går. Ellers skriver du svaret som tall.`, D`$6^2\cdot 6^2$`, D`$6^2+6^2$`, D`$(6^2)^2$`, D`$\frac{6^2}{6^2}$`), svar(D`$6^4$`, D`$72$`, D`$6^4$`, D`$6^0=1$`)),
      O(3, D`En minnebrikke har plass til $1,28\cdot 10^{11}$ tegn. En lang bok har omtrent $8\cdot 10^5$ tegn. Hvor mange slike bøker er det plass til?`, D`$\frac{1,28\cdot 10^{11}}{8\cdot 10^5}=0,16\cdot 10^6=160\,000$ bøker.`),
      O(4, D`Et kvadratisk rom på 40 m² skal ha en kabel langs alle fire veggene. Du kan kjøpe kabel på 25 m. Rekker den? Finn ut av det uten kalkulator.`, D`Siden er $\sqrt{40}$. $25:4=6,25$, og $6,25^2$ er litt over 39. Siden må altså være litt lengre enn 6,25 m, og kabelen er for kort. (Omkretsen er omtrent 25,3 m.)`),
      O(4, D`Finn feilen: $\;(2\cdot 10^4)^3=2\cdot 10^{12}$. Hva skal svaret være?`, D`Toeren skal også opphøyes i tredje: $2^3\cdot(10^4)^3=8\cdot 10^{12}$.`),
      O(5, D`Et rektangulært ark har den egenskapen at når du bretter det i to på tvers, får det halve arket nøyaktig samme form som det hele. Kall kortsiden 1 og langsiden $x$. Da må $\frac{x}{1}=\frac{1}{x:2}$. Prøv deg fram til $x$ med to desimaler. Mål så et A4-ark, og del langsiden på kortsiden.`, D`Likningen gir $x\cdot x=2$, altså $x=\sqrt{2}\approx 1,41$. Et A4-ark er 29,7 cm langt og 21,0 cm bredt, og $29,7:21,0\approx 1,41$. Derfor blir to A5-ark til sammen nøyaktig et A4-ark, og alle A-formatene har samme form.`),
      O(5, D`Skriv ned alle regnestykker du kan finne med svaret 64, der det er minst én potens eller én rot i hvert. Prøv å få med minst seks, og bruk alle reglene i kapitlet.`, D`For eksempel: $2^6$, $\;4^3$, $\;8^2$, $\;2^4\cdot 2^2$, $\;\frac{2^9}{2^3}$, $\;(2^3)^2$, $\;\sqrt{4096}$, $\;10^2-6^2$, $\;65-7^0$, $\;6,4\cdot 10^1$.`)
    ] }
  ],
  sam: [
    D`$a^n$ betyr at $a$ er faktor $n$ ganger. Potensen regnes ut før gange og pluss, og eksponenten gjelder bare det den står rett ved.`,
    D`Samme grunntall: $a^m\cdot a^n=a^{m+n}$, $\;\frac{a^m}{a^n}=a^{m-n}$ og $(a^m)^n=a^{m\cdot n}$. Reglene gjelder aldri for pluss og minus.`,
    D`$a^0=1$ og $a^{-n}=\frac{1}{a^n}$ når $a$ ikke er null.`,
    D`Standardform er $a\cdot 10^n$, der $a$ er fra og med 1 og mindre enn 10. Sammenlign eksponentene først.`,
    D`$\sqrt{a}$ er siden i et kvadrat med areal $a$. Den er aldri negativ. $\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}$, men $\sqrt{a+b}$ kan ikke deles opp.`,
    D`Et overslag avslører de fleste feil med eksponenter, for der blir feilene store.`] }
]];
}
