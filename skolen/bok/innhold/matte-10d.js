/* Matte 10, kapittel 4: Prosent og vekst. Tegnesakene og tallene i rammen står i matte-10.js.
   Prisindeksen (KPI, 2025 = 100) er fra Statistisk sentralbyrå, hentet i desember 2026: 1984 30,4 · 1995 48,9 · 2005 59,7 · 2015 72,6 · 2021 84,3 · 2022 89,2 · 2023 94,1 · 2025 100. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
const SYKKELVERDI = (o = {}) => graf({ x: [0, 10], y: [0, 6500], b: 440, h: 300, steg: 1, stegY: 1000, xnavn: "år", ynavn: "kr", f: [{ f: x => 6000 * .8 ** x, navn: "6000 · 0,8ˣ", navnX: 5, ved: 1 }], ...o });
// Prislista fra 1984: et ark på en vegg
const PRISLISTE = () => svg(300, 190, `<rect x="24" y="12" width="252" height="166" rx="3" fill="${FARGE.gul}" fill-opacity=".28" stroke="${K}" stroke-width="2"/>` + C(150, 22, 4, "rod", { o: 1 }) + F.tx(150, 52, "PRISER 1984", { s: 21 }) + [["Lapping av slange", "20,–"], ["Tilhenger, 1 dag", "60,–"], ["Kaffe", "3,–"]].map(([a, b], i) => F.tx(44, 88 + i * 32, a, { s: 17, a: "start", v: 600 }) + F.tx(258, 88 + i * 32, b, { s: 18, a: "end" })).join(""), "En gammel prisliste fra 1984: lapping av slange 20 kroner, leie av tilhenger 60 kroner og kaffe 3 kroner", 330);
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Prosent og vekst", laer: [
    "Gå fram og tilbake mellom prosent og vekstfaktor",
    "Regne ut samlet endring etter flere like eller ulike endringer",
    "Kjenne igjen og bruke eksponentialfunksjoner",
    "Forklare forskjellen på lineær og eksponentiell vekst",
    "Sammenlikne kroner fra ulike år med en prisindeks"],
  inn: [D`Lørdag 6. desember 2025 snødde det. Tre barnesykler ble solgt som julegaver, og ingen voksensykler. Malene ville gjøre noe. «Vi setter ned prisen med 20 prosent nå», sa hun, «og så setter vi den opp igjen med 20 prosent i mars. Da er vi tilbake der vi var.»

    Khalid regnet på baksiden av en plakat. Det viste seg at de *ikke* ville være tilbake der de var. Prosenter er lumske på den måten. De ser ut som tall du kan legge sammen, men de er noe annet: De er tall du *ganger* med.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Vekstfaktoren", ferd: ["m10-prosentvekst"], antall: [1, 1, 1, 1, 0], inn: [
      D`En voksensykkel koster 900 kroner. Settes prisen ned med 20 %, er det 80 % igjen, og $900\cdot 0,80=720$. Så skal prisen opp med 20 %. Men nå er det 20 % av *720*, ikke av 900. Prisen blir 120 % av 720, og $720\cdot 1,20=864$. Det mangler 36 kroner.`,
      { f: stolper([["før", 900, "bla", "900"], ["ned 20 %", 720, "oransje", "720"], ["opp 20 %", 864, "gronn", "864"]], { b: 360, h: 200, topp: 1000 }), t: "Nedgangen er 180 kroner, økningen bare 144. Det er 20 % av to ulike tall." },
      D`Tallet du ganger med, heter **vekstfaktoren**. Hvorfor kan en økning på 20 % gjøres med én multiplikasjon? Du har det du hadde, og legger til 20 % av det. Kall det du hadde, for $G$:

      $$G+0,20\cdot G=G\cdot (1+0,20)=G\cdot 1,20$$

      Vi satte $G$ utenfor som felles faktor. Det samme gjelder for alle prosenter. Går noe *ned* med 20 %, blir det $G-0,20G=G\cdot 0,80$.`,
      { regel: D`Når noe endrer seg med $p$ %, er vekstfaktoren $1+\frac{p}{100}$ ved økning og $1-\frac{p}{100}$ ved nedgang.

        $$\text{ny verdi}=\text{gammel verdi}\cdot \text{vekstfaktor}$$

        Flere endringer etter hverandre: *gang vekstfaktorene*.`, navn: "Vekstfaktor" },
      { tab: [["Endring", "Vekstfaktor", "Endring", "Vekstfaktor"], ["+3 %", "1,03", "−3 %", "0,97"], ["+25 %", "1,25", "−25 %", "0,75"], ["+100 %", "2", "−50 %", "0,5"], ["+2,5 %", "1,025", "−0,4 %", "0,996"]] },
      D`### Flere endringer på rad
      Ned 20 % og opp 20 % gir $0,80\cdot 1,20=0,96$. Prisen har altså gått ned med 4 %, uansett hva den var fra starten. Rekkefølgen er likegyldig, for $1,20\cdot 0,80$ er det samme. Du får det også rett fra konjugatsetningen: $(1-0,2)(1+0,2)=1-0,2^2$.

      Er endringen *lik* hver gang, blir det en potens. En pris som øker med 10 % tre år på rad, ganges med $1,10^3=1,331$. Det er 33,1 %, ikke 30 %. De siste 3,1 prosentene er økning av økningen.`,
      { eks: D`En ny sykkel koster 6000 kroner. Vi regner med at den taper 20 % av verdien hvert år. a) Hva er den verdt etter 3 år? b) Hvor mange prosent har den tapt?`, los: [
        D`a) Vekstfaktoren er 0,80. $6000\cdot 0,80^3=6000\cdot 0,512=3072$ kroner.`,
        D`b) 0,512 betyr at 51,2 % er igjen. Da er $100-51,2=48,8$ % tapt. Tre ganger 20 % er 60 %, men det er feil, for tapet blir mindre for hvert år.`] },
      D`### Baklengs
      Kjenner du verdien *etter* endringen, må du dele. «Prisen er 864 kroner etter en økning på 20 %» betyr $G\cdot 1,20=864$, så $G=864:1,20=720$.`,
      { feil: D`En hjelm koster 480 kr etter 25 % avslag. Førprisen var $480\cdot 1,25=600$ kr.`, rett: D`Avslaget ble regnet av førprisen, ikke av 480. $G\cdot 0,75=480$ gir $G=640$ kr. Kontroll: 25 % av 640 er 160, og $640-160=480$.` },
      { eks: D`Et abonnement gikk fra 500 til 605 kroner i måneden på to år, med samme prosent hvert år. Hvor mange prosent?`, los: [
        D`Kall vekstfaktoren $v$. $500\cdot v^2=605$, så $v^2=\frac{605}{500}=1,21$.`,
        D`$v=\sqrt{1,21}=1,10$. Prisen økte med 10 % hvert år.`,
        D`Den vanlige feilen er å dele 21 % på 2 og få 10,5 %.`] },
      D`### Prosent eller prosentpoeng
      Renta på nye boliglån var i gjennomsnitt 5,07 % i januar 2026 og 5,39 % i oktober samme år, ifølge SSB. Hvor mye steg den? Forskjellen er $5,39-5,07=0,32$ **prosentpoeng**. Regnet i *prosent* er det $\frac{0,32}{5,07}\approx 0,063$, altså 6,3 %. Begge tallene er riktige, men de svarer på hvert sitt spørsmål. Når noen sier at noe «økte med 6 prosent», kan du spørre: prosent *av hva*?`
    ], oppg: [
      O(1, D`Finn vekstfaktoren: a) opp 7 % b) ned 12 % c) opp 150 % d) ned 0,5 %`, D`a) 1,07 b) 0,88 c) 2,5 d) 0,995`),
      O(1, D`Hvilken endring i prosent er det? a) 1,45 b) 0,6 c) 3 d) 1,002`, D`a) opp 45 % b) ned 40 % c) opp 200 % d) opp 0,2 %`),
      O(2, D`En hjelm til 640 kr settes ned 25 %. Uka etter settes den opp 25 %. Hva koster den nå, og hvor mange prosent er det av den første prisen?`, D`$640\cdot 0,75\cdot 1,25=600$ kr. Det er 93,75 %.`),
      O(3, D`Hva er best for deg: først 30 % avslag og så 10 % til, eller 40 % med en gang?`, D`$0,7\cdot 0,9=0,63$, altså 37 % avslag. 40 % med en gang er best.`),
      O(3, D`Et parti gikk fra 8 % til 10 % av stemmene. En avis skriver «opp 2 prosent» og en annen «opp 25 prosent». Hvem har rett? Skriv setningen slik at den ikke kan misforstås.`, D`Den andre: $\frac{2}{8}=25$ %. Det er 2 *prosentpoeng*. For eksempel: «Partiet gikk opp 2 prosentpoeng, fra 8 til 10 prosent.»`),
      O(4, D`Folketallet i en kommune gikk ned med 2 % i året i 3 år og er nå 4200. Hva var det for tre år siden?`, D`$4200:0,98^3\approx 4462$`),
      O(4, D`En pris settes først opp med $p$ % og så ned med $p$ %. Vis at resultatet alltid er lavere enn prisen du begynte med, og finn $p$ når den er blitt 9 % lavere.`, D`Med $q=\frac{p}{100}$ er samlet vekstfaktor $(1+q)(1-q)=1-q^2$, som er mindre enn 1. $q^2=0,09$ gir $q=0,3$: 30 %.`),
      O(5, D`En vare er satt ned 20 %. Hvor mange prosent må den settes opp for å komme tilbake? Lag en tabell for 10, 20, 25, 50 og 80 % ned. Finn en formel.`, D`Opp 25 %. Tabellen blir 11,1, 25, 33,3, 100 og 400 %. Med $q$ som desimaltall: $\frac{1}{1-q}-1=\frac{q}{1-q}$.`),
      O(5, D`Finn et eksempel i reklame, i en nettavis eller på en pakke der prosent er brukt. Hva er 100 % i eksempelet? Står det der, eller må du gjette?`, D`Åpen oppgave. «50 % mer i pakken» regnes av den vanlige pakken. «Opptil 70 %» sier ingenting om hvor mange varer det gjelder.`)
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Eksponentialfunksjoner", ferd: ["m10-eksponentiell"], antall: [1, 1, 1, 1, 0], inn: [
      D`Sykkelen til 6000 kroner mister 20 % av verdien hvert år. Verdien etter $x$ år er

      $$V(x)=6000\cdot 0,8^x$$

      Her står $x$ i *eksponenten*. En funksjon på formen $f(x)=a\cdot b^x$ heter en **eksponentialfunksjon**. Tallet $a$ er startverdien, for $b^0=1$. Tallet $b$ er vekstfaktoren. Den må være positiv.`,
      { f: SYKKELVERDI(), t: "Verdien av sykkelen. Den synker hele tiden, men saktere og saktere." },
      D`Se på hvor mye verdien faller hvert år: 1200 kroner det første, 960 det andre og 768 det tredje. *Kronene* blir færre, men *prosenten* er den samme. Det er kjennetegnet på eksponentiell endring. Du kan prøve en tabell på denne måten: Del hver verdi på den forrige. Får du det samme tallet hver gang, er det vekstfaktoren.

      Grafen kommer nærmere og nærmere $x$-aksen, men når den aldri. 80 % av noe som ikke er null, er heller ikke null. Slik er det for alle vekstfaktorer mellom 0 og 1.`,
      { tenk: D`Hvor mye taper du på sykkelen det første året hvis du kjøper den ny? Og hvis du kjøper den når den er 4 år gammel? Når lønner det seg å kjøpe?`, svar: D`1200 kr mot $2457,60-1966,08=491,52$ kr. Etter modellen mister den nye mest verdi i kroner. Men en eldre sykkel kan trenge flere reparasjoner, og det sier modellen ingenting om.` },
      D`### Lineær eller eksponentiell?
      1000 kroner kan vokse på to måter. Enten får du 50 kroner hvert år, eller så får du 5 % hvert år. Det første året er det helt likt. Etter 20 år er det ikke det.`,
      { f: graf({ x: [0, 30], y: [0, 4500], b: 440, h: 290, steg: 5, stegY: 1000, xnavn: "år", ynavn: "kr", f: [{ f: x => 1000 * 1.05 ** x, navn: "5 % per år", navnX: 22, ved: 1 }, { f: x => 1000 + 50 * x, navn: "50 kr per år", navnX: 23, ved: -1 }] }), t: "Lineær vekst legger til det samme. Eksponentiell vekst ganger med det samme." },
      { tab: [["År", "50 kr per år", "5 % per år"], ["0", "1000", "1000"], ["1", "1050", "1050"], ["5", "1250", "1276"], ["10", "1500", "1629"], ["20", "2000", "2653"], ["30", "2500", "4322"]] },
      D`I starten er de to nesten like. Derfor er det vanskelig å se på noen få målinger om noe vokser eksponentielt. Har du bare tallene for de tre første årene, kan begge modellene passe. Hvilken du velger, må du begrunne med *hvorfor* noe vokser. Vokser det fordi det alt er mye av det, som penger med renter, bakterier eller et rykte, er eksponentiell vekst rimelig.

      ### Fra to verdier til funksjonen
      Kjenner du verdien for $x=0$, har du $a$. Så finner du vekstfaktoren ved å dele og ta roten.`,
      { eks: D`En bakteriekultur har 400 bakterier ved start og 3200 etter 3 timer. Finn funksjonen, og regn ut antallet etter 5 timer.`, los: [
        D`$a=400$. $400\cdot b^3=3200$, så $b^3=8$ og $b=2$.`,
        D`$f(x)=400\cdot 2^x$. Antallet dobles hver time.`,
        D`$f(5)=400\cdot 32=12\,800$.`] },
      D`### Når blir det dobbelt så mye?
      Hvor lang tid tar det før 1000 kroner er blitt 2000 med 5 % vekst? Likningen er $1,05^x=2$, og $x$ står i eksponenten. Å løse den ved regning lærer du på videregående. Nå kan du prøve deg fram, eller finne skjæringen mellom $y=1000\cdot 1,05^x$ og $y=2000$ digitalt. $1,05^{14}\approx 1,98$ og $1,05^{15}\approx 2,08$, så det tar litt over 14 år. Begynner du med 500 eller 8000 kroner, er **doblingstiden** den samme. Startverdien faller bort når du deler på den.`,
      { regel: D`$$f(x)=a\cdot b^x$$

        - $a$ er verdien når $x=0$.
        - Er $b>1$, vokser funksjonen. Er $0<b<1$, synker den mot null.
        - Når $x$ øker med 1, *ganges* verdien med $b$.
        - Doblingstiden er den samme uansett hvor du begynner.`, navn: "Eksponentialfunksjonen" },
      { feil: D`$6000\cdot 0,8^2=4800^2$`, rett: D`Potensen gjelder bare 0,8. Regn ut den først: $6000\cdot 0,64=3840$.` }
    ], oppg: [
      O(1, D`Hva er startverdien, og hva er endringen i prosent? a) $f(x)=250\cdot 1,04^x$ b) $g(x)=80\cdot 0,65^x$ c) $h(x)=3\cdot 2^x$`, D`a) 250, opp 4 % b) 80, ned 35 % c) 3, opp 100 %`),
      O(1, D`Skriv funksjonen: a) 12 000 kr på konto med 3 % rente i året b) 500 mg av et stoff som avtar med 15 % i timen`, D`a) $f(x)=12\,000\cdot 1,03^x$ b) $f(x)=500\cdot 0,85^x$`),
      O(2, D`Lineær, eksponentiell eller ingen av delene? a) 3, 6, 12, 24 b) 3, 6, 9, 12 c) 3, 6, 10, 15 d) 80, 40, 20, 10`, D`a) eksponentiell, ganger 2 b) lineær, pluss 3 c) ingen av delene d) eksponentiell, ganger 0,5`),
      O(2, D`Brett et ark på midten så mange ganger du klarer. Skriv en funksjon for antall lag. Et ark er 0,1 mm tykt. Hvor tykt er det etter 7 brett, og hvor tykt ville det vært etter 20?`, D`$L(x)=2^x$. 7 brett: 12,8 mm. 20 brett: ca. 105 000 mm, altså 105 meter.`),
      O(3, D`En eksponentialfunksjon går gjennom $(0,5)$ og $(2,45)$. Finn den, og regn ut $f(3)$.`, D`$b^2=9$, så $b=3$: $f(x)=5\cdot 3^x$ og $f(3)=135$.`),
      O(3, D`En elsykkel koster 24 000 kr og taper 12 % i verdi hvert år. Finn grafisk eller ved å prøve når den er verdt halvparten.`, D`$0,88^5\approx 0,53$ og $0,88^6\approx 0,46$. Litt over 5 år.`),
      O(4, D`Vis at doblingstiden ikke avhenger av startverdien: Sett $a\cdot b^x=2a$ og forenkle.`, D`Del på $a$: $b^x=2$. Der finnes ikke $a$ lenger.`),
      O(4, D`Lønn A er 200 kr i timen og øker med 8 kr hvert år. Lønn B er 190 kr og øker med 4,5 % hvert år. Når går B forbi A? Hvilken ville du valgt til en sommerjobb i to år, og hvilken til en fast jobb?`, D`Etter 9 år er A 272 kr og B ca. 282 kr. B går forbi etter 7 år: 256 mot 258,6. A er best for en kort jobb.`),
      O(5, D`Jesper prøver modellen $6000\cdot 0,8^x$ på Oddveigs gamle sykkel, som er 40 år. Hva blir verdien? Er det rimelig? Skriv to setninger om hvor modellen slutter å gjelde.`, D`$6000\cdot 0,8^{40}\approx 0,80$ kr, altså 80 øre. Det er ikke rimelig. Delene er verdt mer enn det, og noen gamle sykler blir samleobjekter og stiger i verdi. Modellen passer best de første årene.`),
      O(5, D`$f(x)=100\cdot 1,5^x$. Regn ut $f(-1)$ og $f(-2)$, og forklar hva de kan bety hvis $x$ er antall timer etter kl. 12.`, D`$100:1,5\approx 66,7$ og $100:2,25\approx 44,4$. Verdien kl. 11 og kl. 10, hvis veksten var den samme også før kl. 12.`)
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Kroner fra ulike år", inn: [
      D`Bak en plakat på kontoret hang det en gammel prisliste.`,
      { f: PRISLISTE() },
      D`«Tjue kroner for å lappe en slange», sa Amira. «Det var jo gratis.» Oddveig ristet på hodet. «Ikke for den som skulle betale.»

      Prisene i en butikk stiger som regel litt hvert år. Samtidig stiger lønningene. En krone i 1984 og en krone i dag har samme navn, men du får ikke kjøpt det samme for dem. Skal du sammenlikne beløp fra ulike år, må du regne dem om, omtrent slik du regner om mellom euro og kroner.

      Til det bruker vi **konsumprisindeksen**, som forkortes KPI. Statistisk sentralbyrå følger prisene på det en vanlig husholdning kjøper: mat, strøm, klær, husleie, billetter og mye annet. Et år får verdien 100. I tabellen er det 2025. At indeksen var 30,4 i 1984, betyr at det som kostet 100 kroner i 2025, kostet 30,40 i 1984, *i gjennomsnitt*.`,
      { tab: [["År", "KPI", "År", "KPI"], ["1984", "30,4", "2015", "72,6"], ["1995", "48,9", "2021", "84,3"], ["2005", "59,7", "2023", "94,1"], ["2010", "66,9", "2025", "100,0"]], t: "Konsumprisindeksen, 2025 = 100. Kilde: SSB, hentet i desember 2026." },
      { f: kurve([["KPI", [[1984, 30.4], [1990, 43.5], [1995, 48.9], [2000, 54.8], [2005, 59.7], [2010, 66.9], [2015, 72.6], [2020, 81.5], [2021, 84.3], [2022, 89.2], [2023, 94.1], [2024, 97.1], [2025, 100]], "bla"]], { x: [1980, 2025], y: [0, 100], steg: 5, stegY: 20, b: 440, h: 250 }), t: "Prisene har steget hele tiden, men ikke like fort." },
      { eks: D`Hva tilsvarer 20 kroner fra 1984 i 2025?`, los: [
        D`Prisene har steget fra 30,4 til 100. Vekstfaktoren er $\frac{100}{30,4}\approx 3,29$.`,
        D`$20\cdot \frac{100}{30,4}\approx 65,80$ kroner.`,
        D`Lappingen kostet altså omtrent det samme som 66 kroner i 2025. Det var billig, men ikke gratis.`] },
      { regel: D`$$\text{beløp i år B}=\text{beløp i år A}\cdot \frac{\text{KPI i år B}}{\text{KPI i år A}}$$

        Brøken er vekstfaktoren for prisene. Er år B *senere* enn A, blir svaret vanligvis større.`, navn: "Fra ett år til et annet" },
      D`### Fikk hun råd til mer?
      Lønn i kroner kaller vi **nominell** lønn. Det du får kjøpt for den, er **reallønnen**. Steg lønnen med 3 % og prisene med 5 % på samme år, har du fått flere kroner og mindre å kjøpe for: $\frac{1,03}{1,05}\approx 0,981$. Reallønnen gikk ned med 1,9 %.`,
      { eks: D`Moren til Khalid tjente 410 000 kroner i 2015 og 560 000 i 2025. Har reallønnen økt?`, los: [
        D`Regn om lønnen fra 2015: $410\,000\cdot \frac{100}{72,6}\approx 565\,000$ kroner.`,
        D`Hun trengte omtrent 565 000 kroner i 2025 for å kunne kjøpe det samme som før. Hun tjente 560 000. Reallønnen har gått litt ned, selv om lønnen økte med 150 000.`] },
      D`### Hvor fort har prisene steget?
      Fra 1984 til 2025 er det 41 år. Finner vi et tall $v$ slik at $v^{41}=\frac{100}{30,4}$, vet vi hva veksten *ville* vært hvis den var lik hvert år. Et digitalt verktøy gir $v\approx 1,029$, altså 2,9 % i året. Grafen viser at det er et gjennomsnitt. I 2022 steg prisene med 5,8 %, og i 2023 med 5,5 %. Norges Bank skal prøve å holde prisveksten nær 2 % over tid.

      Tallene endrer seg hver måned. Søk etter «KPI» hos Statistisk sentralbyrå (ssb.no). Der finnes det også en kalkulator som regner om for deg. Kontroller at du bruker årstall mot årstall, eller samme måned mot samme måned.`,
      { feil: D`KPI gikk fra 84,3 til 94,1. Prisene steg med 9,8 %.`, rett: D`9,8 er forskjellen i *poeng*. I prosent er det $\frac{94,1}{84,3}\approx 1,116$, altså 11,6 %. Bare når du begynner på 100, er poeng og prosent det samme.` }
    ], oppg: [
      O(1, D`Bruk tabellen. Hvor mange prosent steg prisene? a) Fra 2015 til 2025 b) Fra 1984 til 1995`, D`a) $\frac{100}{72,6}\approx 1,377$, altså 37,7 % b) $\frac{48,9}{30,4}\approx 1,609$, altså 60,9 %`),
      O(1, D`Leie av tilhenger kostet 60 kr i 1984. Hva tilsvarer det i 2025?`, D`Ca. 197 kr`),
      O(2, D`En genser koster 900 kr i 2025. Hva tilsvarer det i kroner fra 2005?`, D`$900\cdot 0,597\approx 537$ kr`),
      O(2, D`En ukelønn på 100 kr i 2015 er blitt 130 kr i 2025. Kan mottakeren kjøpe mer eller mindre enn før?`, D`Mindre. 100 kr fra 2015 tilsvarer ca. 138 kr i 2025.`),
      O(3, D`Lønnen steg med 5,2 % og prisene med 3,1 % på et år. Hvor mye steg reallønnen? Hvorfor er ikke svaret 2,1 %?`, D`$\frac{1,052}{1,031}\approx 1,0204$, altså 2,0 %. Vi må dele vekstfaktorene, for de 5,2 prosentene skal måles mot varer som er blitt dyrere.`),
      O(3, D`Setningen «Bestefar betalte bare 180 000 for huset i 1984» får mange til å tenke at han var heldig. Regn om til 2025-kroner. Hva mer måtte du vite for å si om det var billig?`, D`Ca. 592 000 kr. Du måtte for eksempel vite hva folk tjente, hva renta var, og hva liknende hus kostet.`),
      O(4, D`Du får 2,47 % rente på et år der prisene stiger 5,5 %. Hva er *realrenta*, altså hvor mye mer eller mindre du får kjøpt for pengene?`, D`$\frac{1,0247}{1,055}\approx 0,971$. Du får kjøpt 2,9 % mindre. (Tallene er omtrent slik de var i Norge i 2023.)`),
      O(4, D`En indeks har 2010 = 100. Der er 2025 lik 149,5. Hvordan kan det stemme med tabellen, der 2010 er 66,9 og 2025 er 100?`, D`$\frac{100}{66,9}\approx 1,495$. Bare startåret er flyttet. Forholdet mellom to år er det samme.`),
      O(5, D`Spør en voksen om noe de kjøpte da de var på din alder, og hva det kostet. Regn om til dagens kroner med KPI-tallene fra SSB. Hva er blitt dyrere enn indeksen, og hva er blitt billigere? Hva kan være grunnen?`, D`Åpen oppgave. Elektronikk og klær er ofte blitt billigere, regnet i dagens kroner. Boliger er mange steder blitt mye dyrere. Husk at voksne kan huske feil.`)
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Test deg selv", inn: [
      D`Den 31. desember gjorde de opp status. Lånet fra FAU var betalt tilbake, og det var 7940 kroner igjen på kontoen. Inntektene hittil var 14 900 og utgiftene 10 160. Det ga et overskudd på 4740 kroner.

      Noen uker før hadde Jesper satt overskuddet hittil inn i en tabell og blitt ivrig: 980 kroner i oktober, 3440 i november. «Det er tre og en halv ganger så mye! Fortsetter det slik, har vi over tolv tusen til jul og millioner til sommeren.» Så kom tallene for desember og januar.`,
      { tab: [["Ved slutten av", "Hittil", "Delt på forrige"], ["oktober", "980 kr", ""], ["november", "3440 kr", "3,51"], ["desember", "4740 kr", "1,38"], ["januar", "4580 kr", "0,97"]], t: "Vekstfaktoren er ikke den samme. Da er veksten ikke eksponentiell." },
      D`Han hadde gjort to vanlige feil. Den ene var å lage en regel av *ett* forhold. Den andre var å regne prosent av et lite tall. 980 kroner var nesten ingenting, og da blir nesten alt en enorm økning. Når du leser at noe har økt med flere hundre prosent, bør du derfor spørre hva det begynte på.

      ### Fire spørsmål til en prosentoppgave
      1. Hva er 100 %? Er det verdien *før* eller *etter*?
      2. Skal jeg gange eller dele med vekstfaktoren?
      3. Er det flere endringer? Da ganger jeg faktorene.
      4. Spørres det om en ny verdi, en endring i kroner, i prosent eller i prosentpoeng?`,
      { eks: D`En melding sier: «Send 100 kroner til den øverste på lista, og få fem andre til å gjøre det samme. Snart strømmer pengene inn!» Hvor mange må være med i runde 1, 2, 3 og så videre? Når tar Hauksund, med 4200 innbyggere, slutt?`, los: [
        D`Hver person skaffer fem nye. I runde $n$ trengs det $5^n$ nye personer: 5, 25, 125, 625, 3125.`,
        D`Etter fem runder er det $5+25+125+625+3125=3905$ personer, og runde 6 krever 15 625 nye. Det finnes de ikke.`,
        D`Den siste runden er alltid større enn alle de andre til sammen. Derfor taper de fleste pengene, uansett når det stopper. Slike opplegg kalles pyramidespill og er forbudt i Norge.`] },
      { f: stolper([["1", 5, "bla", "5"], ["2", 25, "bla", "25"], ["3", 125, "bla", "125"], ["4", 625, "bla", "625"], ["5", 3125, "rod", "3125"]], { b: 380, h: 200, topp: 3500 }), t: "Nye personer i hver runde. Nesten alle er med i den siste." },
      D`Dette bør du kunne før du går videre:
      - finne vekstfaktoren til en endring, og gå baklengs
      - regne ut samlet endring når det skjer flere ting på rad
      - skrive en eksponentialfunksjon og forklare hva $a$ og $b$ betyr
      - se på en tabell om veksten er lineær eller eksponentiell
      - regne om kroner fra ett år til et annet`
    ], oppg: [
      O(1, D`Regn ut den nye verdien: a) 850 kr opp 6 % b) 1400 kr ned 35 % c) 20 000 kr opp 2 % i året i 5 år`, D`a) 901 kr b) 910 kr c) $20\,000\cdot 1,02^5\approx 22\,082$ kr`),
      O(1, D`Skriv vekstfaktoren for hele forløpet: opp 10 %, ned 10 % og opp 10 %.`, D`$1,1\cdot 0,9\cdot 1,1=1,089$, altså opp 8,9 %`),
      O(2, D`Et par sko koster 1249 kr etter 25 % avslag. Hva var førprisen?`, D`$1249:0,75\approx 1665$ kr`),
      O(2, D`Hvilken funksjon hører til? a) 300 følgere, 40 nye hver uke b) 300 følgere, 40 % flere hver uke c) 300 følgere, 4 % færre hver uke`, D`a) $300+40x$ b) $300\cdot 1,4^x$ c) $300\cdot 0,96^x$`),
      O(3, D`Finn feilen: «Aksjen falt 50 % i fjor og steg 50 % i år. Da er vi tilbake.»`, D`$0,5\cdot 1,5=0,75$. Den er fortsatt 25 % under. Den måtte ha steget 100 %.`),
      O(3, D`En innsjø har 2000 fisk. Bestanden øker 30 % i året, men før hver sesong fanges det 500. Regn ut antallet etter 1, 2 og 3 år når fangsten kommer etter økningen. Er dette eksponentiell vekst?`, D`2100, 2230 og 2399. Nei. Vi ganger, men trekker også fra, så forholdet er ikke det samme hver gang.`),
      O(4, D`En kopp kakao er 80 °C i et rom på 20 °C. Forskjellen til romtemperaturen synker med 10 % per minutt. Sett opp en funksjon for temperaturen, og finn den etter 5 minutter. Hva nærmer den seg?`, D`$T(x)=20+60\cdot 0,9^x$. $T(5)\approx 55,4$ °C. Den nærmer seg 20 °C.`),
      O(4, D`En vare blir 21 % dyrere på to år. Khalid sier at det kan være 10 % hvert år. Jesper sier at det også kan være 0 % og så 21 %. Finn enda en mulighet, og forklar hvorfor to like økninger *ikke* er det samme som halvparten.`, D`For eksempel 5 % og $\frac{1,21}{1,05}\approx 1,152$, altså 15,2 %. To økninger på 10,5 % gir $1,105^2\approx 1,221$, som er for mye.`),
      O(5, D`Lag en oppgave der svaret er «prisen er tilbake der den var», med tre endringer i prosent. Hvor mange løsninger finnes det?`, D`For eksempel opp 25 %, ned 50 % og opp 60 %: $1,25\cdot 0,5\cdot 1,6=1$. Uendelig mange: Velg to fritt, og del 1 på produktet for å finne den siste.`)
    ] }
  ],
  sam: [
    D`Vekstfaktoren er tallet du ganger med: $1+\frac{p}{100}$ når noe øker, og $1-\frac{p}{100}$ når noe minker.`,
    D`Flere endringer: Gang vekstfaktorene. Skal du tilbake: Del.`,
    D`$f(x)=a\cdot b^x$ endrer seg med like mange *prosent* hver gang. En lineær funksjon endrer seg like *mye* hver gang.`,
    D`Forskjellen mellom to prosenttall måles i prosentpoeng.`,
    D`Beløp fra ulike år sammenliknes ved å gange med forholdet mellom prisindeksene.`],
  samf: graf({ x: [0, 10], y: [0, 4], b: 400, h: 260, steg: 1, stegY: 1, xnavn: "tid", ynavn: "", f: [{ f: x => 1.15 ** x, navn: "ganger med 1,15", navnX: 7, ved: 1 }, { f: x => 1 + .15 * x, navn: "legger til 0,15", navnX: 8, ved: -1 }, { f: x => .75 ** x, navn: "ganger med 0,75", navnX: 5.2, ved: 1 }], maks: 440 }) }
]];
}
