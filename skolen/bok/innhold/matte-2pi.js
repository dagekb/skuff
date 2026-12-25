/* Lærebok: Matematikk 2P, kapittel 9: eksamen og vurdering, øvingseksamen med løsninger, og slutten på den røde tråden (se toppen av matte-2p.js).
   Eksamensformen er slått opp hos Udir i desember 2026 og gjelder fra våren 2027. Endres den, må 9B og tabellen i 9C rettes.
   Øvingseksamen: del 1 i 9D (30 poeng), del 2 i 9E (25 poeng), løsninger i 9F og 9G. Alt er regnet ut med skript. KPI: SSB tabell 14711, 2025 = 100. */
{
const { D, K, tx, L, R, C, P, svg, maal, stang, graf, akse, hist, kode, tabell, O, punkter, paastand, dom, tavle } = BOKER["matte-2p"].hj;
const skygge = svg(480, 196, L(10, 160, 470, 160) + L(60, 160, 60, 24, { b: 5, f: "bla" }) + P("M60 24L268 160", "none", { b: 1.8 }) + L(360, 160, 360, 126, { b: 5, f: "oransje" }) + P("M360 126L412 160", "none", { b: 1.8 }) + maal(60, 174, 268, 174, "12 m", { dy: 18 }) + maal(360, 174, 412, 174, "2 m", { dy: 18 }) + tx(46, 100, "x", { s: 20, f: "bla", a: "end" }) + tx(348, 150, "1,5 m", { s: 16, f: "oransje", a: "end" }), "En mast med skygge på 12 m og en pinne på 1,5 m med skygge på 2 m", 520);
const bod = svg(440, 206, P("M80 130L220 25L360 130", "none", { b: 5 }) + L(100, 115, 100, 190, { b: 4 }) + L(340, 115, 340, 190, { b: 4 }) + L(100, 115, 340, 115, { b: 2 }) + L(220, 25, 220, 115, { stiplet: true, f: "rod", b: 2 }) + tx(212, 92, "0,9 m", { s: 16, f: "rod", a: "end" }) + maal(100, 200, 340, 200, "", {}) + tx(220, 180, "2,4 m", { s: 16, f: "rod" }) + tx(312, 66, "sperre", { s: 16, f: "oransje" }), "Boden sett forfra: 2,4 m bred, og mønet er 0,9 m over toppen av veggen. Taket stikker litt utenfor veggene", 480);
const avisfig = akse([["2020", 480, "480", "bla"], ["2025", 566.4, "566", "oransje"]], 460, 580, 20, { b: 260, h: 230 });
const bilfig = graf({ x: [0, 6], y: [0, 350], b: 400, h: 240, steg: 1, stegY: 50, visY: 100, xnavn: "år", ynavn: "tusen kr", f: [{ f: x => 317 - 26.5 * x, fra: 0, til: 6, farge: "bla" }], punkt: punkter([[1, 290], [2, 262], [3, 240], [4, 209], [5, 184]]) });
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 9 */
{ navn: "Eksamen og vurdering", laer: [
    "Hva læreren ser etter når du blir vurdert",
    "Hvordan den skriftlige eksamenen er lagt opp fra våren 2027",
    "Regne og tegne det du trenger uten datamaskin",
    "Bruke tida godt på en eksamen i to deler",
    "Vurdere dine egne svar"],
  inn: [D`Den siste episoden skulle tas opp uten klipp, for den hadde publikum. Jon Isak syntes det var det verste. «Vanligvis sier vi det om igjen til det blir riktig», sa han.

    En eksamen er litt slik. Du får ikke ringe noen, og du får ikke se hva de andre gjør. Men du kan øve på formen, og du får lov til å rette deg selv helt til du leverer.`,
    D`Her får du vite hvordan du blir vurdert i 2P, og hva som er nytt fra våren 2027. Så kommer et helt øvingssett i to deler med løsninger. Til slutt får koppen svar.`],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Slik blir du vurdert", km: "KM448 KM449", inn: [
      D`I 2P får du én **standpunktkarakter**. Den settes av læreren din mot slutten av året og bygger på det du har vist at du kan: på prøver, i samtaler, i arbeid med data og på innleveringer. Noen elever trekkes i tillegg ut til eksamen, enten en **skriftlig** eller en **muntlig-praktisk**. Eksamenskarakteren står ved siden av standpunktkarakteren på vitnemålet.

      Faget heter praktisk matematikk, og det preger hva det sees etter. Et riktig svar er bra. Enda bedre er et svar som andre kan bruke. Læreren ser etter om du

      - velger en **metode** som passer til problemet
      - viser **hvordan** du kom fram til svaret
      - forstår hva tallene **betyr**, med enhet og alt
      - kan lage en **modell** og si når den slutter å gjelde
      - klarer å **vurdere** om et svar, eller en påstand, er rimelig`,
      { eks: D`En hytte ble kjøpt for 1 200 000 kr i 2015 og solgt for 1 800 000 kr i 2025. KPI var 72,6 i 2015 og 100 i 2025 (kilde: SSB). Har verdien økt mer enn prisene ellers?`, navn: "To svar på samme oppgave", f: stang([{ navn: "kjøpt 2015", d: [[1200, "1 200 000", "graa"]] }, { navn: "i 2025-kr", d: [[1653, "1 653 000", "bla"]] }, { navn: "solgt 2025", d: [[1653, "", "bla"], [147, "", "oransje"]] }], { b: 460, hele: 1900 }), los: [
        D`**Svar A:** «$1\,800:1\,200=1,5$. $100:72,6\approx 1,38$. Ja.»`,
        D`**Svar B:** «1 200 000 kr i 2015 tilsvarer $1\,200\,000\cdot\frac{100}{72,6}\approx 1\,653\,000$ kr i 2025-kroner. Hytta ble solgt for 1 800 000 kr, altså 147 000 kr mer. $\frac{1\,800\,000}{1\,653\,000}\approx 1,09$, så verdien har økt omtrent 9 % mer enn prisene ellers. Jeg har ikke regnet med det eierne har brukt på vedlikehold. Tar vi med det, er det ikke sikkert de har tjent noe.»`] },
      D`Begge har regnet riktig. Svar A viser også at eleven vet hvilke tall som skal sammenlignes. Men leseren må gjette hva 1,5 og 1,38 er, og hvor mye mer hytta har steget. Svar B oversetter til kroner, sier hvor stor forskjellen er, og nevner hva som mangler. Det er tre setninger mer, og de viser det faget handler om.

      Skriv derfor alltid mellomregningen. Er svaret galt, kan den vise at du var på rett vei. Er svaret riktig, viser den at det ikke var flaks.`,
      { feil: D`$1\,200\,000\cdot 1,274=1\,528\,800$ kr, for KPI økte med 27,4.`, rett: D`27,4 er *poeng*, ikke prosent. I prosent er det $\frac{100}{72,6}\approx 1,377$, altså 37,7 %. Dette er blant de vanligste feilene i hele faget, og du har møtt den før.` },
      D`### Muntlig-praktisk eksamen
      Den lages lokalt, og den har en forberedelsesdel. Du får et tema eller en problemstilling, arbeider med den, legger fram noe og snakker om det med læreren din og en **sensor**, som ikke kjenner deg fra før.

      Velg et spørsmål som er lite nok til at du rekker å svare skikkelig. Ta med et tall du har kontrollert på to måter. Regn med å bli spurt om hva som skjer hvis noe endres: «Hva om renta hadde vært to prosentpoeng høyere?» Det er ikke en felle. Det er en sjanse til å vise at du forstår modellen, og ikke bare har lært den utenat. Vet du ikke svaret, er det helt greit å si hvordan du ville ha funnet det ut.`,
      { snakk: D`Ta fram en prøve du har fått tilbake. Del feilene i tre: det du ikke kunne, det du kunne, men ikke skrev, og ren slurv. Hvilken bunke er størst? Hva kan du gjøre med den?` }
    ], oppg: [
      O(1, D`Hva mangler i svaret «$38\cdot 215=8\,170$»? Oppgaven var: Hva tjener Amina på en uke med 38 timer når timelønna er 215 kr?`, D`Enhet og en setning: Amina tjener 8 170 kr i uka før skatt. Regnestykket er riktig.`),
      O(3, D`En elev finner at 14 000 kr på en konto med 3 % rente har vokst til 193 000 kr etter ti år. Hva har eleven trolig gjort? Finn riktig svar.`, D`Eleven har trolig brukt 1,3 i stedet for 1,03. Det er 30 % rente. Riktig: $14\,000\cdot 1,03^{10}\approx 18\,815$ kr.`),
      O(4, D`Skriv et godt svar på denne: «I en klasse på 25 har 15 jobb ved siden av skolen. I en annen klasse på 30 har 17 jobb. Hvor er det vanligst?»`, D`For eksempel: I den første klassen har $\frac{15}{25}=60\,\%$ jobb, og i den andre $\frac{17}{30}\approx 57\,\%$. Det er altså litt vanligere i den første, selv om det er flere med jobb i den andre. Forskjellen er liten: Hadde én til i den andre klassen hatt jobb, ville det vært likt.`)
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Eksamen fra våren 2027", km: "KM449 KM452", inn: [
      D`Den skriftlige eksamenen lages av Utdanningsdirektoratet (Udir), og alle som trekkes ut i 2P, får det samme settet. Den har to deler, og begge skrives på papir. Fra våren 2027 er det en stor endring: *Datamaskin er ikke lov på noen av delene.* Før det brukte elevene regneark og graftegner på del 2.`,
      { tab: [["", "Del 1", "Del 2"], ["Tid", "3 timer", "2 timer"], ["Klokka", "9–12", "12–14"], ["Lov å bruke", "skrivesaker og linjal", "egne notater på papir, trykte hjelpemidler, enkel vitenskapelig kalkulator"], ["Ikke lov", "alt annet", "datamaskin, og kalkulator som tegner grafer, løser likninger eller kan programmeres"]], t: "Våren 2027. Kilde: Udir, lest i desember 2026. Reglene kan bli endret, så sjekk udir.no og spør læreren din." },
      D`En enkel vitenskapelig kalkulator har taster for rot, potens, logaritmer, sinus, cosinus, tangens og standardavvik. Bruk den samme gjennom hele året. Lurer du på om din er lov, spør du læreren i god tid. I eksamensveiledningen fra Udir kan du se om det følger med formler i settet.

      Regneark, graftegner og programmering er fortsatt en del av faget og av standpunktkarakteren. På eksamen kan du også få se et regneark eller et program på papir og måtte forklare hva det gjør.

      ### Lag notater som virker
      Notater på del 2 hjelper bare hvis du finner fram i dem. Prøv å få plass på to ark:

      - vekstfaktor framover, bakover og med rot, ett eksempel av hver
      - lønn, kroneverdi og KPI, med ett eksempel på reallønn
      - effektiv rente per år når du kjenner renta per måned
      - framgangsmåten for snitt og median i grupperte data
      - framgangsmåten for standardavvik
      - $k$, $k^2$ og $k^3$, og en liste med enheter
      - en huskelapp: enhet, setning, rimelig?

      Det beste med notatene er arbeidet med å lage dem. Mange opplever at de knapt trenger å se på dem etterpå.

      ### Fordel tida
      Det står hvor mange poeng hver oppgave gir. La poengene bestemme tidsbruken.`,
      { eks: D`En del 1 har 30 poeng og varer i tre timer. Du vil ha en halv time til kontroll. Hvor lenge kan du bruke på en oppgave til 2 poeng?`, navn: "Minutter per poeng", los: [
        D`Tre timer er 180 minutter. $180-30=150$ minutter til å regne.`,
        D`$\frac{150}{30}=5$ minutter per poeng.`,
        D`2 poeng: 10 minutter. Er du ikke i nærheten av et svar da, setter du et merke og går videre.`] },
      D`Les gjennom hele settet først, og begynn med noe du kan. I oppgaver med a), b) og c) kan du ofte gjøre c) uten å ha fått til b). Skriv «jeg går ut fra at svaret i b) er 40», og regn videre. Da viser du at du kan resten.

      Del 1 kommer først og er lengst. Da er det tid til å tegne pent, skrive forklaringer og kontrollere. Uten kalkulator er tallene som regel laget slik at de går opp. Får du $\frac{317}{23}$ på del 1, er det lurt å se over regningen en gang til.`,
      { feil: D`Jeg fikk 412 % rente i året. Det ser rart ut, men jeg rekker ikke å regne om igjen.`, rett: D`Skriv at det ser rart ut, og hvorfor: «Dette er trolig for høyt, for 1,8 % i måneden skal gi litt over 20 % i året.» Da har du vist at du forstår størrelsen, og det er verdt mer enn å håpe at ingen ser det.` },
      { tenk: D`Hvorfor er det nyttig å øve på hele sett på tid, og ikke bare på én oppgave om gangen?`, svar: D`I et sett må du selv finne ut hva slags oppgave det er. Det gjør du ikke når alle oppgavene på siden handler om det samme. I tillegg merker du hvor lang tid det tar å tegne og skrive for hånd.` }
    ], oppg: [
      O(1, D`En del 2 har 25 poeng og varer i to timer. Du vil ha 20 minutter til kontroll. Hvor mange minutter er det per poeng?`, D`$\frac{100}{25}=4$ minutter`),
      O(2, D`Hva er lov på del 2 fra våren 2027? a) en mobil uten nett b) denne boka på papir c) et regneark på pc d) en kalkulator med rottast e) håndskrevne notater`, D`b), d) og e).`),
      O(4, D`Lag en liste over de ti formlene og framgangsmåtene du er minst sikker på. Skriv ett eksempel til hver. Sammenlign med en annen.`, D`Her er svarene ulike. Er listen din lengre enn ti, vet du i det minste hva du skal gjøre i helga.`)
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Det du må kunne for hånd", km: "KM447 KM449 KM452", inn: [
      D`Uten datamaskin må du gjøre selv det regnearket og graftegneren gjorde. Det er heldigvis ikke så mye, og du har møtt alt sammen tidligere i boka. Her er en oversikt.`,
      { tab: [["På datamaskin", "På papir"], ["Tegne en graf", "Tabell med 5 til 7 verdier, akser med navn, jevn kurve"], ["Lineær regresjon", "Linje på øyemål, og to punkter på linja"], ["Finne vekstfaktoren", "Del, og ta roten: $b=\\sqrt[n]{\\frac{\\text{ny}}{\\text{gammel}}}$"], ["Løse $a\\cdot b^x=c$", "Prøving med system"], ["Kopiere formler nedover", "Regn tre rader, og beskriv mønsteret"], ["Finne standardavvik", "Tabell med avvik og kvadrater"], ["Lage histogram", "Regn ut høydene: frekvens delt på bredde"]], t: "Hva du gjør i stedet." },
      D`### Linje på øyemål
      Tegn punktene nøyaktig. Legg linjalen slik at det ligger omtrent like mange punkter over som under, og trekk linja helt ut til $y$-aksen. Les av to punkter *på linja*, langt fra hverandre. De trenger ikke være noen av målepunktene.`,
      { eks: D`Prisen på en bilmodell på bruktmarkedet, i tusen kroner, er 290, 262, 240, 209 og 184 etter ett til fem år. Lag en lineær modell.`, navn: "Fra punkter til formel", f: bilfig, los: [
        D`Linja treffer $y$-aksen i 317 og går gjennom $(4, 211)$.`,
        D`Stigningstallet: $a=\frac{211-317}{4-0}=-26,5$.`,
        D`Modellen er $P(x)=-26,5x+317$. Prisen synker med omtrent 26 500 kr i året.`,
        D`Gyldighet: $P(12)=-1$. En bil på tolv år har ikke negativ pris, så modellen kan ikke brukes så langt. Trolig synker prisen med omtrent like mange *prosent* hvert år.`] },
      D`Din linje vil ikke bli helt lik denne, og det er i orden. Et stigningstall mellom $-25$ og $-28$ er like godt på øyemål.

      ### Standardavvik i en tabell
      Med kalkulator kan du bruke statistikktasten, men du må kunne vise hva den gjør. Framgangsmåten fra kapittel 5 går i fem steg: snitt, avvik, kvadrat, snitt av kvadratene, rot.`,
      { eks: D`Finn standardavviket for 12, 15, 15, 18 og 20.`, navn: "Fem steg", f: tabell([["Verdi", "Avvik", "Kvadrat"], ["12", "$-4$", "16"], ["15", "$-1$", "1"], ["15", "$-1$", "1"], ["18", "2", "4"], ["20", "4", "16"], ["80", "0", "38"]]), los: [
        D`Snittet: $\frac{80}{5}=16$.`,
        D`Avvikene skal alltid ha summen 0. Det er en fin kontroll.`,
        D`Snittet av kvadratene: $\frac{38}{5}=7,6$.`,
        D`Standardavviket: $\sqrt{7,6}\approx 2,8$.`] },
      D`### Prøving med system
      Står $x$ i eksponenten, prøver du deg fram. Skriv ned det du prøver, så er det en fullgod metode.`,
      { eks: D`18 000 kr står på en konto med 4 % rente. Når er det blitt 25 000 kr?`, navn: "Grovt først, så fint", los: [
        D`Vi skal løse $18\,000\cdot 1,04^x=25\,000$.`,
        D`$x=5$ gir 21 900 kr. $x=10$ gir 26 644 kr. Svaret ligger mellom.`,
        D`$x=8$ gir 24 634 kr, og $x=9$ gir 25 620 kr.`,
        D`Det skjer i løpet av det niende året.`] },
      { regel: D`1. Gjør et **overslag** før du taster.
        2. Sett **parentes** rundt telleren og rundt nevneren.
        3. **Ikke rund av underveis**, men skriv gjerne avrundede tall på arket.
        4. Bruk potenstasten til vekstfaktorer. Den er sikrere enn å gange tolv ganger.`, navn: "Med kalkulator" },
      { feil: D`$\frac{840-600}{600}$ tastet som $840-600:600$ gir 839.`, rett: D`Kalkulatoren deler først. Med parentes rundt telleren blir det $240:600=0,40$, altså 40 % økning. Overslaget ville ha avslørt feilen: Fra 600 til 840 er mindre enn en dobling.` },
      { visste: D`På noen kalkulatorer finnes det to standardavvik, ofte merket $\sigma$ og $s$. Det ene deler på antallet, det andre på antallet minus én. I denne boka deler vi på antallet, og det er $\sigma$. Prøv med tallene i eksempelet over, så ser du hvilken tast som gir 2,8.` }
    ], oppg: [
      O(1, D`Regn ut med kalkulator: a) $\frac{5,46-1,86}{1,86}$ b) $\sqrt{2,4^2+1,8^2}$ c) $1,015^{12}$`, D`a) 1,94 b) 3 c) 1,196`),
      O(2, D`Folketallet i en kommune gikk fra 7 200 til 8 100 på åtte år. Finn vekstfaktoren per år.`, D`$\sqrt[8]{1,125}\approx 1,0148$, altså 1,5 % i året.`),
      O(2, D`Finn gjennomsnitt og standardavvik for 4, 7, 7, 8 og 9 uten statistikktast.`, D`Snitt 7. Kvadratene er 9, 0, 0, 1 og 4. $\sqrt{\frac{14}{5}}\approx 1,67$.`),
      O(3, D`En linje på øyemål går gjennom $(0, 12)$ og $(20, 47)$. Finn formelen. Hva er $y$ når $x=32$? Er det interpolasjon eller ekstrapolasjon når målingene går fra 0 til 20?`, D`$y=1,75x+12$. $x=32$ gir 68. Det er ekstrapolasjon.`),
      O(4, D`Finn ved prøving når $9\,000\cdot 0,88^x$ blir mindre enn 4 000. Vis hva du prøvde.`, D`For eksempel: $x=5$ gir 4 750, $x=7$ gir 3 678 og $x=6$ gir 4 180. I løpet av den sjuende perioden.`)
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Øvingseksamen, del 1", km: "KM447 KM448 KM449 KM451 KM452 KM453", inn: [
      D`Settet er laget for denne boka. Oppgavene er nye, men typene er slike du kan møte. Et ekte sett kan ha flere eller færre oppgaver og en annen fordeling av emner.

      Bruk bare skrivesaker og linjal, og sett av tre timer. Del 1 har 30 poeng. Vis utregning eller begrunnelse på alt.

      ### Oppgave 1 (2 poeng)
      **a)** En vare til 800 kr settes ned 15 %. Hva koster den nå?

      **b)** En annen vare koster 540 kr etter at prisen er satt opp 8 %. Hva kostet den før?

      ### Oppgave 2 (2 poeng)
      Andelen elever som sykler til en skole, økte fra 20 % til 25 %. Hvor mange prosentpoeng er det, og hvor mange prosent?

      ### Oppgave 3 (2 poeng)
      En prisindeks gikk fra 125 til 150. En sykkel kostet 4 000 kr da indeksen var 125, og prisen har fulgt indeksen. Hva koster sykkelen nå, og hvor mange prosent har den steget?

      ### Oppgave 4 (3 poeng)
      Sara har 200 kr i timen. En uke jobber hun 37,5 timer vanlig og 4 timer overtid med 50 % tillegg. Hun blir trukket 30 % i skatt.

      **a)** Hva er bruttolønna for uka?

      **b)** Hva får hun utbetalt?

      ### Oppgave 5 (2 poeng)
      Per tjente 400 000 kr i et år da KPI var 100. Noen år senere tjener han 424 000 kr, og KPI er 108. Har han fått høyere eller lavere reallønn? Begrunn svaret.

      ### Oppgave 6 (2 poeng)
      Løs likningene.

      **a)** $5(x-2)=2x+8$

      **b)** $\frac{x}{4}+3=8$

      ### Oppgave 7 (2 poeng)
      Tre kaffe og to boller koster 170 kr. Én kaffe og to boller koster 90 kr. Hva koster en kaffe, og hva koster en bolle?

      ### Oppgave 8 (2 poeng)
      En elev løser ulikheten $12-3x<3$ og får $x<3$. Undersøk om svaret er riktig, og rett det hvis det er feil.

      ### Oppgave 9 (3 poeng)
      Åtte elever svarte på hvor mange ganger de handlet på nett sist høst: 2, 3, 3, 4, 6, 8, 9, 13.

      **a)** Finn gjennomsnitt, median og typetall.

      **b)** Det viser seg at eleven med 13 egentlig handlet 45 ganger. Hvilke av de tre målene endrer seg? Hvilket ville du brukt for å beskrive gruppa nå?`,
      D`### Oppgave 10 (2 poeng)
      Tre grupper fikk disse poengene:`,
      { tab: [["Gruppe A", "3", "3", "7", "7"], ["Gruppe B", "5", "5", "5", "5"], ["Gruppe C", "1", "1", "9", "9"]], t: "Alle gruppene har snittet 5." },
      D`**a)** Skriv gruppene i rekkefølge etter standardavvik uten å regne. Forklar hvordan du tenker.

      **b)** Regn ut standardavviket for gruppe A.

      ### Oppgave 11 (2 poeng)
      Tjue elever svarte på hvor mange søsken de har.`,
      { tab: [["Søsken", "0", "1", "2", "3"], ["Elever", "4", "10", "5", "1"]] },
      D`Hvor mange prosent har høyst ett søsken? Hva er medianen?

      ### Oppgave 12 (2 poeng)
      Et kart har målestokk 1 : 50 000.

      **a)** En løype er 6 cm på kartet. Hvor lang er den i virkeligheten?

      **b)** En skog dekker 8 cm² på kartet. Hvor mange kvadratkilometer er den?

      ### Oppgave 13 (2 poeng)
      En mast og en pinne kaster skygge på samme tidspunkt. Hvor høy er masten?`,
      { f: skygge, t: "Skissen er ikke i riktig målestokk." },
      D`### Oppgave 14 (2 poeng)
      Hva skriver programmet ut? Hva forteller tallet hvis v er mengden medisin i kroppen, og hver runde er seks timer?`,
      { f: kode(["v = 400", "t = 0", "while v > 60:", "    v = v * 0.5", "    t = t + 1", "print(t)"]) },
      D`### Før du begynner på del 2
      På en ekte eksamen leverer du del 1 før du får ta fram kalkulator og notater. Gjør det samme her. Legg arket til side, og ikke se på løsningene før du har gjort begge delene.`,
      { eks: D`I oppgave 8 skal du «undersøke» om svaret er riktig. Hva skal være med i svaret?`, navn: "Slik leser du ordet «undersøk»", los: [
        D`En prøve: Sett inn et tall som skulle ha passet, for eksempel $x=0$, og se om det stemmer.`,
        D`En konklusjon: riktig eller galt.`,
        D`En grunn: Hvilken linje gikk det galt på, og hvorfor?`] }
    ], oppg: [
      O(1, D`Uten kalkulator: a) 12 % av 300 b) 45 er 30 % av et tall. Hvilket? c) $1,1^2$`, D`a) 36 b) 150 c) 1,21`),
      O(3, D`Uten kalkulator: Verdien av en maskin synker med 10 % i året. Den er verdt 81 000 kr. Hva var den verdt for to år siden?`, D`$0,9^2=0,81$, og $\frac{81\,000}{0,81}=100\,000$ kr.`),
      O(4, D`Uten kalkulator: Fem tall har snittet 6 og medianen 5. Fire av tallene er 3, 4, 5 og 8. Finn det femte.`, D`Summen er 30, så det siste er $30-20=10$. Medianen blir 5, og det stemmer.`)
    ] },
/* ---------------------------------------------------------------- 9E */
  { navn: "Øvingseksamen, del 2", km: "KM447 KM448 KM450 KM451 KM452 KM453", inn: [
      D`Nå kan du bruke egne notater, trykte hjelpemidler og en enkel kalkulator. Sett av to timer. Del 2 har 25 poeng. Oppgavene er færre og lengre, og flere av dem slutter med et spørsmål der du skal vurdere noe.

      ### Oppgave 1 (6 poeng)
      Marte skylder 15 000 kr på et kredittkort. Renta er 1,8 % i måneden.

      **a)** Hvor mange prosent rente tilsvarer det i året?

      **b)** Hva skylder hun etter ett år hvis hun ikke betaler noe?

      **c)** Banken tilbyr et lån på 15 000 kr med 0,9 % rente i måneden. Marte skal betale 1 400 kr hver måned. Hva skylder hun etter én måned, og etter to?

      **d)** Med banklånet blir hun ferdig etter 12 måneder og har betalt 15 846 kr. Betaler hun like mye i måneden på kredittkortet, tar det 13 måneder og koster 16 814 kr til sammen. Hva tjener hun på å bytte? Nevn også én ting hun bør tenke på hvis hun gjør det.

      ### Oppgave 2 (5 poeng)
      Et bibliotek lånte ut 4 200 e-bøker i 2020 og 8 500 i 2025. Gå ut fra at utlånet økte med like mange prosent hvert år.

      **a)** Vis at utlånet økte med omtrent 15 % i året.

      **b)** Lag en modell $f(x)$ der $x$ er antall år etter 2020.

      **c)** Hva sier modellen om 2030?

      **d)** Når passerer utlånet 20 000 etter modellen?

      **e)** Nevn to grunner til at modellen kan slutte å gjelde.

      ### Oppgave 3 (5 poeng)
      En legevakt målte ventetida for 80 pasienter.`,
      { tab: [["Minutter", "Pasienter"], ["$[0,20\\rangle$", "24"], ["$[20,40\\rangle$", "28"], ["$[40,80\\rangle$", "20"], ["$[80,160\\rangle$", "8"]] },
      D`**a)** Regn ut gjennomsnittlig ventetid.

      **b)** Finn medianen.

      **c)** Regn ut høydene, og tegn et histogram.

      **d)** En nettavis skriver: «Halvparten venter over 40 minutter på legevakta.» Rett setningen med så få ord som mulig.

      ### Oppgave 4 (5 poeng)
      Emil skal bygge en bod. Gulvet er 3,0 m langt og 2,4 m bredt. Taket består av to like halvdeler, og mønet er 0,9 m høyere enn toppen av veggene.`,
      { f: bod, t: "Boden sett forfra." },
      D`**a)** Tegn gulvet i målestokk 1 : 50. Sett på mål i millimeter, slik de skal stå på en arbeidstegning.

      **b)** Hvor lange må sperrene være når de skal stikke 0,3 m utenfor veggen, målt langs taket?

      **c)** Taket skal også stikke 0,3 m ut i hver ende. Hvor stort blir hele taket?

      **d)** En rull takpapp dekker 5 m². Emil regner med 10 % ekstra. Hvor mange ruller må han kjøpe?

      **e)** Naboen vil ha en bod med samme form, der alle lengder er 1,5 ganger så store. Hvor mange ganger så stort blir gulvet, og hvor mange ganger så stor plass blir det inne?

      ### Oppgave 5 (4 poeng)
      Les saken. KPI var 81,5 i 2020 og 100 i 2025.`,
      { les: "Lønnsfest i Havnes", av: "Havnes Avis (oppdiktet)", f: avisfig, tekst: D`De ansatte i kommunen har fått 18 prosent mer i lønn på fem år. I 2020 var snittet 480 000 kr. I 2025 var det 566 400 kr. Diagrammet viser utviklingen i tusen kroner.` },
      D`**a)** Kontroller at 18 prosent er riktig.

      **b)** Regn lønna fra 2020 om til 2025-kroner.

      **c)** Hvor mange prosent har reallønna endret seg?

      **d)** Forklar hvordan diagrammet kan gi et galt inntrykk, og skriv en ny overskrift som er sann.

      ### De siste ti minuttene
      Les svarene som om en annen hadde skrevet dem. Tre ting blir ofte glemt på del 2: enheter, navn på aksene og det siste spørsmålet i oppgaven. Det siste spørsmålet begynner gjerne med «nevn», «forklar» eller «vurder», og da holder det ikke med et tall.`,
      { eks: D`En elev svarer på 2 e): «Modellen kan være feil.» Hvorfor er ikke det nok?`, navn: "Fra påstand til grunn", los: [
        D`Det gjelder alle modeller, så setningen sier ingenting om *denne*.`,
        D`Et bedre svar peker på noe bestemt: «Det finnes et begrenset antall lånere i kommunen, så veksten må bremse.»`,
        D`Spør deg selv: Kunne setningen stått i et svar om noe helt annet? Da er den for vag.`] }
    ], oppg: [
      O(2, D`Med kalkulator: Et kredittkort har 2,1 % rente i måneden. Finn renta i året når ingenting betales.`, D`$1,021^{12}\approx 1,283$, altså 28,3 %.`),
      O(3, D`Med kalkulator: 250 elever ble spurt om skoleveien. $[0,2\rangle$ km: 110. $[2,5\rangle$ km: 90. $[5,15\rangle$ km: 50. Finn gjennomsnittet og høydene i et histogram.`, D`Summen er $110+315+500=925$, og snittet $\frac{925}{250}=3,7$ km. Høydene er 55, 30 og 5.`),
      O(4, D`Med kalkulator: En kopi av en statue skal være 60 cm høy. Originalen er 2,4 m, veier 900 kg og er laget av samme materiale. Hva veier kopien?`, D`$k=0,25$ og $k^3=\frac{1}{64}$. Kopien veier $\frac{900}{64}\approx 14$ kg.`)
    ] },
/* ---------------------------------------------------------------- 9F */
  { navn: "Løsninger til del 1", km: "KM447 KM448 KM449 KM451 KM452 KM453", inn: [
      D`Rett ditt eget svar med en annen farge. Gi deg selv poeng for hvert steg som er riktig, ikke bare for sluttsvaret. Har du brukt en annen metode og fått det samme svaret, er den like god som den som står her. Skriv ved siden av hva slags feil det var: visste ikke, glemte å skrive, eller slurv. Det er den listen du skal øve på etterpå, og ikke poengsummen.`,
      { eks: D`Prosent og indeks`, navn: "Oppgave 1, 2 og 3", los: [
        D`**Oppgave 1 a):** $800\cdot 0,85=680$ kr. **Oppgave 1 b):** $\frac{540}{1,08}=500$ kr. Tar du 8 % av 540, får du feil, for prosenten er regnet av den gamle prisen.`,
        D`**Oppgave 2:** Økningen er 5 prosentpoeng. I prosent: $\frac{5}{20}=0,25=25\,\%$.`,
        D`**Oppgave 3:** $4\,000\cdot\frac{150}{125}=4\,000\cdot 1,2=4\,800$ kr. Vekstfaktoren er 1,2, så den har steget 20 %. (Ikke 25. Det er antall poeng.)`] },
      { eks: D`Lønn og reallønn`, navn: "Oppgave 4 og 5", los: [
        D`**Oppgave 4 a):** Vanlig: $37,5\cdot 200=7\,500$ kr. Overtid: $4\cdot 300=1\,200$ kr. Brutto: 8 700 kr.`,
        D`**Oppgave 4 b):** $8\,700\cdot 0,7=6\,090$ kr.`,
        D`**Oppgave 5:** For å ha samme reallønn måtte Per ha tjent $400\,000\cdot 1,08=432\,000$ kr. Han tjener 8 000 kr mindre. Reallønna er lavere, selv om lønna er høyere.`] },
      { eks: D`Likninger og ulikhet`, navn: "Oppgave 6, 7 og 8", los: [
        D`**Oppgave 6 a):** $5x-10=2x+8$ gir $3x=18$ og $x=6$. **Oppgave 6 b):** $\frac{x}{4}=5$ gir $x=20$.`,
        D`**Oppgave 7:** Trekk den andre bestillingen fra den første. Bollene forsvinner, og to kaffe koster $170-90=80$ kr. En kaffe er 40 kr. Da koster to boller $90-40=50$ kr, og én bolle 25 kr.`,
        D`**Oppgave 7, kontroll:** $3\cdot 40+2\cdot 25=170$.`,
        D`**Oppgave 8:** Prøv $x=0$: $12-0<3$ er galt. Men 0 skulle vært med i $x<3$. Svaret er altså feil. $-3x<-9$ gir $x>3$, for tegnet snur når vi deler på et negativt tall.`] },
      { eks: D`Statistikk`, navn: "Oppgave 9, 10 og 11", los: [
        D`**Oppgave 9 a):** Snitt: $\frac{48}{8}=6$. Median: midt mellom 4 og 6, altså 5. Typetall: 3.`,
        D`**Oppgave 9 b):** Bare snittet endrer seg. Summen øker med 32, og snittet med 4, til 10. Bare én elev ligger over det. Medianen på 5 beskriver gruppa bedre.`,
        D`**Oppgave 10 a):** B, A, C. I B er det ingen avstand til snittet. I A er alle 2 unna, og i C er alle 4 unna.`,
        D`**Oppgave 10 b):** Alle avvikene er 2 eller $-2$, så alle kvadratene er 4. Snittet av dem er 4, og $\sqrt{4}=2$.`,
        D`**Oppgave 11:** $\frac{4+10}{20}=70\,\%$. Medianen ligger mellom nummer 10 og 11. Begge har ett søsken, så medianen er 1.`] },
      { eks: D`Mål og program`, navn: "Oppgave 12, 13 og 14", los: [
        D`**Oppgave 12 a):** 1 cm er 500 m. $6\cdot 500=3\,000$ m $=3$ km.`,
        D`**Oppgave 12 b):** 1 cm er 0,5 km, så 1 cm² er $0,5\cdot 0,5=0,25$ km². $8\cdot 0,25=2$ km².`,
        D`**Oppgave 13:** Skyggen er 6 ganger så lang, så masten er 6 ganger så høy: $6\cdot 1,5=9$ m.`,
        D`**Oppgave 14:** v blir 200, 100 og 50. Etter tre runder er 50 ikke større enn 60, og programmet skriver 3. Etter tre runder, altså 18 timer, er det mindre enn 60 igjen.`] },
      { feil: D`Oppgave 12 b): $8\cdot 500=4\,000$ m² $=4$ km².`, rett: D`Det er to feil i én. 1 cm² er ikke 500 m², men $500\text{ m}\cdot 500\text{ m}$. Og en kvadratkilometer er ikke tusen kvadratmeter, men en million.` },
      { tenk: D`Hvilke av oppgavene på del 1 kunne du ha kontrollert på under ett minutt?`, svar: D`Nesten alle. 1 b): $500\cdot 1,08$. 6: Sett svaret inn i likningen. 7: Regn ut begge bestillingene. 8: Prøv et tall. 13: Forholdet mellom høyde og skygge skal være 0,75 begge steder.` },
      D`### Hva sier resultatet?
      Det finnes ingen fast grense her for hva du ville fått, for den blir satt for hvert sett. Bruk heller tabellen til å finne ut hvor i boka du bør øve mer.`,
      { tab: [["Oppgave", "Emne", "Les om igjen"], ["1, 2", "prosent og vekstfaktor", "1A"], ["3, 5", "indeks og reallønn", "2C og 2D"], ["4", "lønn og skatt", "2A og 2B"], ["6, 7, 8", "likninger og ulikheter", "kapittel 4"], ["9, 10, 11", "statistikk", "5A, 5B og 6A"], ["12, 13", "målestokk og formlikhet", "7A og 7B"], ["14", "program", "8B"]], t: "Fra feil til øving." }
    ], oppg: [
      O(3, D`Lag to nye oppgaver av samme type som dem du fikk minst til på. Løs dem, og bytt med en annen.`, D`Her er svarene ulike. Å lage en god oppgave krever at du vet hva som er vanskelig med den.`),
      O(4, D`En elev skrev dette på oppgave 5: «$\frac{424}{108}\approx 3,93$ og $\frac{400}{100}=4$. Lavere.» Er det riktig tenkt? Hva mangler for at det skal være et godt svar?`, D`Ja, det er riktig. Eleven har delt lønn på indeks begge årene, og 3,93 er mindre enn 4. Det mangler en forklaring på hva tallene er, for eksempel: «Reallønna gikk fra 400 000 til omtrent 393 000 kr.»`)
    ] },
/* ---------------------------------------------------------------- 9G */
  { navn: "Løsninger til del 2", km: "KM447 KM448 KM450 KM451 KM452 KM453", inn: [
      D`Oppgavene på del 2 har ofte flere gode svar, særlig der du skal vurdere noe. Her er ett av dem. Se etter om du har med de samme *opplysningene*, ikke de samme ordene.`,
      { eks: D`Marte og kredittkortet`, navn: "Oppgave 1", los: [
        D`**a)** $1,018^{12}\approx 1,239$, altså 23,9 % i året. ($12\cdot 1,8=21,6$ er for lite, for det går renter av rentene.)`,
        D`**b)** $15\,000\cdot 1,018^{12}\approx 18\,581$ kr.`,
        D`**c)** Etter én måned: $15\,000\cdot 1,009-1\,400=13\,735$ kr. Etter to: $13\,735\cdot 1,009-1\,400\approx 12\,459$ kr.`,
        D`**d)** Lånet koster $15\,846-15\,000=846$ kr. Kortet koster 1 814 kr. Hun sparer 968 kr og blir ferdig en måned før.`,
        D`Hun bør for eksempel si opp kredittkortet eller senke grensa på det. Bruker hun det på nytt, har hun *to* lån. Hun bør også sjekke om banken tar gebyr, for det kan spise opp gevinsten.`] },
      { eks: D`E-bøkene`, navn: "Oppgave 2", los: [
        D`**a)** Fra 2020 til 2025 er det fem år: $b=\sqrt[5]{\frac{8\,500}{4\,200}}\approx 1,151$. Det er omtrent 15 %.`,
        D`**b)** $f(x)=4\,200\cdot 1,15^x$`,
        D`**c)** 2030 er $x=10$: $f(10)\approx 17\,000$ utlån.`,
        D`**d)** Prøving: $f(11)\approx 19\,540$ og $f(12)\approx 22\,470$. Det første hele året over 20 000 er $x=12$, altså 2032.`,
        D`**e)** Det finnes et begrenset antall lånere i kommunen. Og biblioteket betaler trolig for hvert utlån eller hver tittel, så budsjettet kan sette en grense.`] },
      { eks: D`Ventetida`, navn: "Oppgave 3", f: hist([[0, 20, 1.2], [20, 40, 1.4], [40, 80, .5], [80, 160, .1]], { x: [0, 160, 20], y: [1.6, .4], b: 420, h: 210, xnavn: "minutter", ynavn: "pasienter per minutt" }), los: [
        D`**a)** Midtpunktene er 10, 30, 60 og 120. Summen: $240+840+1\,200+960=3\,240$. Snittet: $\frac{3\,240}{80}=40,5$ minutter.`,
        D`**b)** Medianen er mellom nummer 40 og 41. De 24 første er i den første klassen, så vi trenger 16 av de 28 i den neste: $20+\frac{16}{28}\cdot 20\approx 31,4$ minutter.`,
        D`**c)** Høydene er $\frac{24}{20}=1,2$, $\frac{28}{20}=1,4$, $\frac{20}{40}=0,5$ og $\frac{8}{80}=0,1$.`,
        D`**d)** «Halvparten venter over *31* minutter på legevakta.» Avisa har forvekslet snitt og median. Bare 28 av 80, altså 35 %, ventet i 40 minutter eller mer.`] },
      { eks: D`Boden`, navn: "Oppgave 4", los: [
        D`**a)** 3 000 mm blir $\frac{3\,000}{50}=60$ mm, og 2 400 mm blir 48 mm. På målelinjene skal det stå 3000 og 2400, og målestokken skal stå på arket.`,
        D`**b)** Halve bredden er 1,2 m. $\sqrt{1,2^2+0,9^2}=\sqrt{2,25}=1,5$ m. Med utstikk: 1,8 m.`,
        D`**c)** Lengden er $3,0+2\cdot 0,3=3,6$ m. Hele taket: $2\cdot 1,8\cdot 3,6=12,96$ m².`,
        D`**d)** $12,96\cdot 1,1\approx 14,26$ m². $\frac{14,26}{5}\approx 2,9$, så han må kjøpe 3 ruller.`,
        D`**e)** Gulvet blir $1,5^2=2,25$ ganger så stort, og plassen inne $1,5^3\approx 3,4$ ganger så stor.`] },
      { eks: D`Lønnsfesten`, navn: "Oppgave 5", los: [
        D`**a)** $\frac{566\,400}{480\,000}=1,18$. Det stemmer.`,
        D`**b)** $480\,000\cdot\frac{100}{81,5}\approx 588\,957$ kr i 2025-kroner.`,
        D`**c)** $\frac{566\,400}{588\,957}\approx 0,962$. Reallønna er gått *ned* med 3,8 %.`,
        D`**d)** Aksen starter på 460 000. Da ser den siste søylen ut til å være over fem ganger så høy, men den er bare 18 % høyere. Overskrift: «Kommuneansatte får mindre for lønna enn i 2020».`] },
      { feil: D`Oppgave 5 c): Lønna steg 18 % og prisene 22,7 %, så reallønna sank med 4,7 %.`, rett: D`Prosenter av ulike tall kan ikke trekkes fra hverandre. Del på hverandre i stedet: $\frac{1,18}{1,227}\approx 0,962$. Differansen er en grei tommelfingerregel når tallene er små, men den blir dårligere jo større de er.` },
      D`### Når du har rettet
      Se etter mønsteret i feilene dine. Mange oppdager at de mister flest poeng på det samme: å svare med et tall der det ble spurt om en forklaring, eller å bruke riktig metode med feil enhet. Slike feil retter du raskere enn hull i kunnskapen.

      Ta hele settet på nytt om noen uker. Du kommer til å huske noen av svarene, men det er framgangsmåten du øver på.`,
      { visste: D`I oppgave 1 sparer Marte 968 kr på å bytte lån. Hadde hun i stedet betalt 1 800 kr i måneden på kredittkortet, ville hun vært ferdig etter ti måneder og betalt 1 399 kr i renter, ikke 1 814 kr. Å betale fortere hjelper altså også, og det trenger hun ikke å søke om.` }
    ], oppg: [
      O(2, D`En annen elev svarte på 3 d): «Halvparten venter *under* 40 minutter.» Er setningen sann?`, D`Ja, for 52 av 80 venter under 40 minutter, og det er mer enn halvparten. Men den sier mindre enn den kunne ha gjort. «Omtrent to av tre venter under 40 minutter» er både sant og nyttig.`),
      O(3, D`Marte får i stedet tilbud om et lån med 1,1 % i måneden og ingen gebyrer. Hva skylder hun etter to måneder når hun betaler 1 400 kr?`, D`$15\,000\cdot 1,011-1\,400=13\,765$, og $13\,765\cdot 1,011-1\,400\approx 12\,516$ kr.`),
      O(5, D`Lag din egen oppgave 5: Finn en overskrift med et tall, skriv fire spørsmål til den, og lag en løsning. La minst ett av spørsmålene handle om noe saken *ikke* sier.`, D`Her er svarene ulike. Et godt siste spørsmål kan ikke besvares med bare et regnestykke.`)
    ] },
/* ---------------------------------------------------------------- 9H */
  { navn: "Siste episode", km: "KM447 KM451", inn: [
      D`Torsdag 7. mai satt det 61 mennesker ved femten bord i trykkeriet. Pressen var dekket med en duk. Tarjei gikk opp på scenen, som var i vater, og pekte på veggen bak seg.`,
      { f: tavle(8), t: "Åtte påstander og åtte rettelser." },
      D`«Da er det én igjen», sa han og løftet koppen.`,
      { f: paastand(9) },
      D`«Den kan vi si noe om», sa Jon Isak. «Jeg har hørt gjennom hele våren på nytt. Det er ikke én regnefeil igjen.»

      «*Igjen*?» sa Eldbjørg.

      Hun reiste seg, gikk opp på scenen og la den lille boka på bordet foran mikrofonen. «Jeg spurte dere om noe i januar», sa hun. «Dere svarte aldri. Så jeg satte meg ned og fulgte med. Hver gang en av dere sa noe galt om tall, skrev jeg det ned.» Så leste hun.`,
      { tab: [["Hvem", "Sa", "Riktig er"], ["Tarjei", "ti prosent sju ganger er sytti prosent", "94,9 prosent"], ["Jon Isak", "fra 61,1 til 100 er 38,9 prosent", "63,7 prosent"], ["Tarjei", "1,9 i måneden er 22,8 i året", "25,3 prosent"], ["Jon Isak", "minst ti episoder", "høyst ti"], ["Nasrin", "905 i snitt", "851"], ["Tarjei", "88 prosent av lytterne hører alt", "88 prosent av dem som svarte"], ["Tarjei", "1 090 mennesker", "1 090 nedlastinger"], ["Jon Isak", "dobbelt så høy, dobbelt så tung", "åtte ganger så tung"], ["Jon Isak", "løkka går 22 runder", "21 runder"]], t: "Fra den lille boka. Du har lest alle sammen før." },
      D`Det var helt stille, bortsett fra kaffetrakteren.

      «Men de feilene er jo rettet», sa Tarjei. «Alle sammen. Med en gang. Nasrin regnet det ut, og så sa vi det på nytt.»

      «Og jeg klippet dem bort», sa Jon Isak. «Samme kveld.»

      «Ja», sa Eldbjørg. «Det var derfor jeg kom tilbake hver gang.» Hun lukket boka. «Åtte feil på åtte episoder. Det er ikke dårlig.»

      Jon Isak hadde talt på fingrene og slapp opp for dem på den ene hånda. «Ni», sa han. «Det var ni.»

      Hun åpnet boka og talte linjene med pennen. Det var ni.

      «Da er det ti», sa Nasrin. «For det du sa nå, var også feil.»

      Den første som lo, var Eldbjørg. Hun tok hetta av pennen og skrev en linje til, med sitt eget navn først.`,
      { eks: D`Er påstanden på koppen sann? Hvor mange feil trengs for å avgjøre det?`, navn: "Påstand 9", los: [
        D`*Aldri* betyr null ganger. Én feil er nok til å vise at påstanden er gal. De hadde ti.`,
        D`Kunne den ha blitt bevist hvis boka var tom? Tenk deg at 5 % av alt de sier, er galt. Sjansen for at 20 påstander på rad likevel er riktige, er $0,95^{20}\approx 0,36$.`,
        D`Det skjer altså i mer enn én av tre slike serier. En tom bok hadde bare vist at ingen hadde funnet noe *ennå*.`,
        D`Påstander med *alltid* og *aldri* kan felles av ett eneste eksempel. De kan ikke bevises med mange.`] },
      D`«Vi har ikke rettet en eneste ting i hele høst.» Det var det Tarjei hadde sagt i januar, og han hadde ment det som et bevis. Jon Isak så bort på diagrammet fra Elvestrand Blad, der søylene nesten ble borte etter 2011. Det var den samme setningen.

      ### Så få ord som mulig
      Hva skulle stå på koppen? Tarjei foreslo «nesten aldri». «Nesten er en andel», sa Nasrin. «Ti feil av hvor mange? Det har vi ikke talt.» En på det bakerste bordet ropte «som retter seg selv», og det var pent, men da måtte hele setningen skrives om. Eldbjørg tok koppen sin, den røde pennen og ett ord.`,
      { f: dom(9), t: "Ett ord ut. Ingen inn." },
      D`Det tok en halvtime å rette alle 48. De ble stående på rekke langs pressen til de var tørre. Tarjei tok 150 kr for hver, og folk sto i kø, også de som hadde ledd av dem i vinduet hos bakeren.`,
      { eks: D`Eldbjørg fikk en kopp gratis, og de 47 andre ble solgt for 150 kr. Koppene kostet 4 154 kr, og materialene til scenen kostet 2 889,80 kr. Hvordan gikk regnskapet?`, navn: "Det siste regnestykket", los: [
        D`Inntekt: $47\cdot 150=7\,050$ kr.`,
        D`Utgifter: $4\,154+2\,889,80=7\,043,80$ kr.`,
        D`Overskudd: $7\,050-7\,043,80=6,20$ kr.`,
        D`Tarjei ville si det var gratis. Nasrin sa at det var 6,20.`] },
      { les: "Fra podkastens nettside, 8. mai", tekst: D`**Rettelser.** I episode 9 sa vi at det var åtte feil i de åtte første episodene. Det var ni, og det var den tiende. Vi beklager.

        Fra høsten får alle episoder et eget punkt med rettelser. Finner du en feil, skriver du til oss. Vi har fått postkasse.` },
      D`Podkasten ble ikke dårligere av at noen fant ti feil i den. Feilene var der hele tida. Det som var nytt, var at noen talte dem.

      Det er kanskje det nyttigste du kan ta med deg fra et år med praktisk matematikk. Du kommer til å regne feil på en lønnsslipp, stole på et diagram du ikke burde ha stolt på, og snu et ulikhetstegn feil vei. Det gjør alle. Da hjelper det å skrive ned hvordan du tenkte, spørre om svaret kan stemme, og ha noen ved siden av seg med rød penn.

      Da alle hadde gått, og det bare var lys over det ene bordet, satt Eldbjørg igjen. Hun helte kaffe i koppen sin og satte den fra seg med skriften ut.`,
      { snakk: D`Fant du alle ni før Eldbjørg leste dem opp? Bla tilbake til én av dem og les stedet på nytt. Hva er det som gjør at feilen høres riktig ut når noen sier den med trygg stemme?` }
    ], oppg: [
      O(1, D`De ti feilene fordelte seg slik: Tarjei 4, Jon Isak 4, Nasrin 1 og Eldbjørg 1. Hvor mange prosent sto Tarjei for?`, D`40 %`),
      O(2, D`Er påstandene sanne? Hvis ikke, finn ett moteksempel. a) Alle tall som kan deles på 6, kan deles på 3. b) Alle tall som kan deles på 3, kan deles på 6. c) Går en pris først opp og så ned med like mange prosent, er den aldri tilbake til start.`, D`a) Sann. b) Gal, for eksempel 9. c) Sann når prosenten er over 0: $(1+k)(1-k)=1-k^2$, og det er mindre enn 1. (Med 0 % er den gal!)`),
      O(3, D`Den siste episoden ble lastet ned 1 312 ganger. Modellen fra høsten, $f(x)=520\cdot 1,1^x$ med $x$ som antall episoder etter den første, gir et annet tall. Det var episode nummer 17 i alt. Hvor mange prosent bommet modellen?`, D`$f(16)\approx 2\,389$. $\frac{2\,389-1\,312}{1\,312}\approx 0,82$. Modellen traff 82 % for høyt. Den gjaldt i høst.`),
      O(4, D`Gå ut fra at 5 % av alt som blir sagt, er galt. Hvor mange påstander må du sjekke for at sjansen for å finne minst én feil skal være over 95 %? Prøv deg fram.`, D`Vi må ha $0,95^n<0,05$. $n=50$ gir 0,077 og $n=60$ gir 0,046. $n=58$ gir 0,051 og $n=59$ gir 0,048. Altså 59.`),
      O(5, D`Lag din egen episode. Finn en påstand med et tall i, der du bor eller i noe du leser. Finn kilden, regn etter, og rett påstanden med så få ord som mulig. Skriv til slutt hva du selv har gått ut fra, og be en annen lete etter feil i det du har gjort.`, D`Her er svarene ulike. Et godt svar har en kilde med årstall, en utregning som andre kan følge, en rettelse på få ord og minst én ting du er usikker på. Finner den andre en feil, er opplegget vellykket.`)
    ] }
  ],
  sam: [
    D`**Vurdering:** metode, framgangsmåte, enhet, modell og rimelighet teller, ikke bare svaret.`,
    D`**Eksamen fra våren 2027:** to deler på papir uten datamaskin. Del 1 uten hjelpemidler, del 2 med notater og enkel kalkulator. Sjekk udir.no.`,
    D`**For hånd:** graf fra tabell, linje på øyemål, vekstfaktor med rot, prøving, standardavvik og histogram.`,
    D`**Kalkulator:** overslag først, parentes rundt teller og nevner, og avrunding til slutt.`,
    D`**Alltid og aldri** felles av ett moteksempel, men kan ikke bevises med mange.`,
    D`**Rett så få ord som mulig,** til setningen er sann.`],
  samf: svg(480, 132, [["Regn", "og vis hvordan", "bla"], ["Spør", "kan det stemme?", "oransje"], ["Rett", "så lite som mulig", "rod"]].map(([t, u, f], i) => R(10 + i * 158, 30, 144, 74, f, { o: .18, r: 6 }) + F.tx(82 + i * 158, 62, t, { s: 18 }) + F.tx(82 + i * 158, 88, u, { s: 15, v: 500 })).join(""), "Tre bokser: Regn og vis hvordan. Spør om det kan stemme. Rett så lite som mulig", 520) }
]];
}
