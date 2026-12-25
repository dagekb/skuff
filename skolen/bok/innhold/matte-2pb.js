/* Lærebok: Matematikk 2P, kapittel 2: lønn, skatt, prisindeks og kroneverdi. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Skattesatser for 2026: Skatteetaten. KPI med 2025 = 100: SSB tabell 14711. Månedslønn: SSB tabell 11418. */
{
const { D, K, n1, tx, L, R, C, P, svg, graf, stang, kurve, akse, ark, tabell, stolper, O, punkter, paastand, dom } = BOKER["matte-2p"].hj;
const KPI = { 1980: 20.8, 1985: 32.1, 1990: 43.5, 1995: 48.9, 2000: 54.8, 2005: 59.7, 2010: 66.9, 2015: 72.6, 2020: 81.5, 2025: 100 };
const lonn = [[2015, 100, 100, 100], [2016, 102.5, 103.6, 98.9], [2017, 104.9, 105.5, 99.4], [2018, 108.1, 108.4, 99.7], [2019, 112.1, 110.7, 101.2], [2020, 114.5, 112.3, 102], [2021, 119.3, 116.1, 102.7], [2022, 124.8, 122.9, 101.6], [2023, 132.4, 129.6, 102.1], [2024, 139.4, 133.7, 104.3], [2025, 145.8, 137.7, 105.8]];
// Skatten i 2026 for en lønnsmottaker uten andre fradrag
const skatt = b => Math.max(0, Math.min(b * .076, (b - 99650) * .25)) + Math.max(0, b - Math.min(.46 * b, 95700) - 114540) * .22 + [[226100, 318300, .017], [318300, 725050, .04], [725050, 980100, .137], [980100, 1467200, .168]].reduce((s, [l, h, p]) => s + Math.max(0, Math.min(b, h) - l) * p, 0);
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 2 */
{ navn: "Lønn, priser og kroneverdi", laer: [
    "Lese en lønnsslipp og regne ut brutto, trekkgrunnlag og netto, med overtid og feriepenger",
    "Forklare hva et fradrag er verdt, og hvorfor det alltid lønner seg å tjene mer",
    "Bruke konsumprisindeksen til å regne beløp om fra ett år til et annet",
    "Forklare forskjellen på nominell lønn og reallønn, og regne ut begge",
    "Avgjøre om noen virkelig har fått det bedre når lønna har økt"],
  inn: [D`Påstanden til den andre episoden kom fra en lytter som heter Anne-Lise. Hun er helsefagarbeider og hadde lagt ved to lønns- og trekkoppgaver. På den ene, fra 2006, sto det 301 000 kr. På den andre, fra 2025, sto det 602 000 kr.`,
    { f: paastand(2) },
    D`«Det er jo bare å dele», sa Tarjei. Det var det. $\frac{602\,000}{301\,000}=2$. Den første halvdelen av setningen var ferdig regnet på fire sekunder.

    Så ble det stille, for ingen visste hva de skulle gjøre med resten. Brødet koster mer enn i 2006. Det gjør husleia, strømmen og bussen også. Og de 602 000 kronene er ikke det Anne-Lise får på konto. I dette kapittelet følger vi pengene hele veien: fra det du tjener, via skatten, til det du faktisk kan kjøpe.`],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Lønnsslippen", ferd: ["m12p-lonn"], antall: [1, 1, 1, 0, 1], inn: [
      D`Hver gang du får lønn, skal du få en **lønnsslipp**. Den viser hvordan arbeidsgiveren kom fram til beløpet, og den er verdt å lese, for det er du som må oppdage feilene. Øverst står **bruttolønna**, alt du har tjent. Nederst står **nettolønna**, det som kommer inn på kontoen. Mellom dem ligger trekkene.`,
      { f: tabell([["Post", "Antall", "Sats", "Beløp"], ["Timelønn", "144", "250 kr", "36 000 kr"], ["Overtid 50 %", "4", "375 kr", "1 500 kr"], ["**Brutto**", "", "", "**37 500 kr**"], ["Pensjon", "", "2 %", "−750 kr"], ["Fagforening", "", "", "−450 kr"], ["**Trekkgrunnlag**", "", "", "**36 300 kr**"], ["Skatt", "", "25 %", "−9 075 kr"], ["**Netto**", "", "", "**27 225 kr**"]]), t: "Lønnsslippen til Oskar for mars. Han har timelønn og prosentkort på 25 %." },
      D`Gå gjennom den linje for linje:

      - **Overtid** gir et tillegg i prosent av timelønna. Loven sier minst 40 %, og mange avtaler gir 50 % eller 100 %. Her er satsen $250\cdot 1,50=375$ kr.
      - **Pensjon og fagforening** trekkes *før* skatten regnes ut. Det som er igjen, heter **trekkgrunnlaget**.
      - **Skatten** regnes av trekkgrunnlaget, ikke av bruttolønna.

      Slik blir det med tall: $37\,500-750-450=36\,300$ kr i trekkgrunnlag. Skatten er $36\,300\cdot 0,25=9\,075$ kr. Netto blir $36\,300-9\,075=27\,225$ kr.`,
      { regel: D`$$\text{trekkgrunnlag}=\text{brutto}-\text{pensjon}-\text{fagforening}$$

        $$\text{netto}=\text{trekkgrunnlag}-\text{skattetrekk}$$

        Med **prosentkort** trekkes en fast prosent av trekkgrunnlaget. Med **tabellkort** leser arbeidsgiveren trekket av i en tabell fra Skatteetaten.`, navn: "Fra brutto til netto" },
      { eks: D`I april jobbet Oskar 150 vanlige timer og 6 timer overtid med 50 % tillegg. Trekkene er de samme: 2 % til pensjon, 450 kr til fagforeningen og 25 % skatt. Hva får han utbetalt?`, los: [
        D`Vanlige timer: $150\cdot 250=37\,500$ kr. Overtid: $6\cdot 375=2\,250$ kr. Brutto: 39 750 kr.`,
        D`Pensjon: $39\,750\cdot 0,02=795$ kr.`,
        D`Trekkgrunnlag: $39\,750-795-450=38\,505$ kr.`,
        D`Netto: $38\,505\cdot 0,75=28\,878,75$ kr. Når 25 % går til skatt, er det 75 % igjen.`] },
      { feil: D`Overtida er 50 %, så Oskar får $250\cdot 0,50=125$ kr for hver overtidstime.`, rett: D`125 kr er bare *tillegget*. Han får vanlig timelønn også: $250+125=375$ kr. Vekstfaktoren er 1,50, ikke 0,50.` },
      D`### Baklengs
      Noen ganger vet du hva du får utbetalt, og vil finne bruttolønna. Da må du snu regnestykket. Er trekkgrunnlaget $x$ og skatten 25 %, er netto $0,75x$. For å komme tilbake deler du på 0,75.`,
      { eks: D`Leila vil ha 24 000 kr utbetalt i måneden. Hun har prosentkort på 28 % og ingen andre trekk. Hva må bruttolønna være?`, los: [
        D`Det er $100\,\%-28\,\%=72\,\%$ igjen etter skatt.`,
        D`$x\cdot 0,72=24\,000$ gir $x=\frac{24\,000}{0,72}\approx 33\,333$ kr.`,
        D`Kontroll: $33\,333\cdot 0,28\approx 9\,333$, og $33\,333-9\,333=24\,000$ kr.`] },
      D`### Feriepenger
      Når du har ferie, får du ikke vanlig lønn. Du får **feriepenger**, som du tjente opp året *før*. Loven sier minst 10,2 % av fjorårets lønn, og mange avtaler gir 12 %. Derfor er den første sommeren i en ny jobb ofte mager: Du har rett på fri, men har ikke tjent opp pengene hos noen.

      Mange blir glade for at det ikke er trukket skatt av feriepengene i juni. Skattefrie er de likevel ikke. Trekket er delt på de andre månedene, som derfor er litt høyere enn de ellers ville vært.`,
      { eks: D`Oskar tjente 412 000 kr i fjor og har avtale om 12 % feriepenger. Hvor mye får han? Hvor mye mindre hadde det vært med lovens minste sats?`, los: [
        D`$412\,000\cdot 0,12=49\,440$ kr.`,
        D`$412\,000\cdot 0,102=42\,024$ kr.`,
        D`Forskjellen er 7 416 kr. 1,8 prosentpoeng høres lite ut, men det er av et stort tall.`] },
      { tenk: D`Skatten på lønnsslippen til Oskar er 25 % av trekkgrunnlaget. Hvor mange prosent er den av bruttolønna?`, svar: D`$\frac{9\,075}{37\,500}=0,242=24,2\,\%$. Prosenten blir lavere når den regnes av et større tall.` }
    ], oppg: [
      O(1, D`Amina har 210 kr i timen og jobber 60 timer i juni. Hun får 40 % tillegg på 5 av dem. a) Hva er satsen for overtid? b) Hva er bruttolønna?`, D`a) $210\cdot 1,40=294$ kr. b) $55\cdot 210+5\cdot 294=11\,550+1\,470=13\,020$ kr.`),
      O(1, D`Trekkgrunnlaget er 31 000 kr, og prosentkortet er på 30 %. Finn skattetrekket og nettolønna.`, D`9 300 kr og 21 700 kr.`),
      O(2, D`Finn nettolønna: brutto 42 000 kr, 2 % til pensjon, 500 kr til fagforening og 27 % skatt.`, D`Trekkgrunnlag: $42\,000-840-500=40\,660$ kr. Netto: $40\,660\cdot 0,73=29\,681,80$ kr.`),
      O(2, D`En lærer tjente 565 000 kr i fjor. Hvor mye får hun i feriepenger med 12 %? Hva er det i forhold til én månedslønn i fjor?`, D`67 800 kr. Månedslønna var $\frac{565\,000}{12}\approx 47\,083$ kr, så feriepengene er omtrent 1,44 månedslønner.`),
      O(3, D`Jonas får utbetalt 26 280 kr. Han har prosentkort på 27 %, og før skatten ble det trukket 400 kr til fagforening. Hva var bruttolønna?`, D`Trekkgrunnlag: $\frac{26\,280}{0,73}=36\,000$ kr. Brutto: $36\,000+400=36\,400$ kr.`),
      O(3, D`Finn feilen på denne lønnsslippen, og regn ut riktig beløp: 120 timer à 220 kr = 26 400 kr. Overtid 40 %, 5 timer à 88 kr = 440 kr. Brutto 26 840 kr.`, D`Satsen for overtid skal være $220\cdot 1,40=308$ kr, ikke 88. Da er overtida $5\cdot 308=1\,540$ kr og brutto 27 940 kr. Det mangler 1 100 kr.`),
      O(4, D`Thea kan velge mellom 235 kr i timen uten tillegg og 220 kr i timen med 50 % tillegg på lørdager. Hun jobber 12 timer i uka. a) Hva tjener hun i hver jobb hvis 4 av timene er på en lørdag? b) Hvor mange lørdagstimer må hun ha for at den andre jobben skal lønne seg?`, D`a) $12\cdot 235=2\,820$ kr og $8\cdot 220+4\cdot 330=3\,080$ kr. b) Hver lørdagstime gir 110 kr ekstra. $12\cdot 15=180$ kr skiller, og $\frac{180}{110}\approx 1,6$. Hun må ha minst 2 hele lørdagstimer.`),
      O(5, D`Lag en formel for nettolønna $N$ når bruttolønna er $B$, pensjonen er 2 %, kontingenten er 450 kr og skatten er 25 %. Bruk den til å finne $B$ når $N=30\,000$.`, D`$N=(0,98B-450)\cdot 0,75=0,735B-337,50$. $0,735B=30\,337,50$ gir $B\approx 41\,276$ kr.`)
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Skatt og fradrag", ferd: ["m12p-skatt"], antall: [1, 1, 1, 1, 0], inn: [
      D`Skattetrekket på lønnsslippen er et forskudd. Den virkelige skatten regnes ut når året er over. Er det trukket for mye, får du penger tilbake. Er det trukket for lite, får du en regning. Skatten til en lønnsmottaker har tre deler:`,
      { tab: [["Del", "Sats i 2026", "Regnes av"], ["Trygdeavgift", "7,6 %", "hele lønna"], ["Skatt på alminnelig inntekt", "22 %", "lønna minus fradragene"], ["Trinnskatt", "fra 1,7 %", "det som er over 226 100 kr"]], t: "Kilde: Skatteetaten. Satsene endres hvert år. Tjener du under 99 650 kr, betaler du ikke trygdeavgift." },
      D`Et **fradrag** er et beløp som trekkes fra lønna *før* skatten regnes ut. Alle lønnsmottakere får to: **minstefradraget**, som er 46 % av lønna og høyst 95 700 kr, og **personfradraget** på 114 540 kr. I tillegg får du fradrag for blant annet renter du har betalt på lån. Det som er igjen når fradragene er trukket fra, kaller vi **alminnelig inntekt**. På skattemeldingen er tallet høyere, for der blir personfradraget trukket fra helt til slutt. Skatten blir den samme.`,
      { f: stang([{ navn: "Lønn", d: [[480, "480 000 kr", "bla"]] }, { navn: "Fordelt", d: [[95.7, "95 700", "gul"], [114.54, "114 540", "gul"], [269.76, "269 760 kr", "oransje"]] }], { b: 480, alt: "Lønn på 480 000 kr delt i minstefradrag 95 700, personfradrag 114 540 og alminnelig inntekt 269 760" }), t: "De to fradragene er gule. Bare den siste biten er det 22 % skatt på." },
      { eks: D`Thea tjener 480 000 kr i 2026 og har ingen andre fradrag. Hva betaler hun i skatt?`, los: [
        D`Trygdeavgift: $480\,000\cdot 0,076=36\,480$ kr.`,
        D`Alminnelig inntekt: $480\,000-95\,700-114\,540=269\,760$ kr. Skatten av det er $269\,760\cdot 0,22\approx 59\,347$ kr.`,
        D`Trinnskatt, første trinn: $(318\,300-226\,100)\cdot 0,017\approx 1\,567$ kr.`,
        D`Trinnskatt, andre trinn: $(480\,000-318\,300)\cdot 0,04=6\,468$ kr.`,
        D`I alt: $36\,480+59\,347+1\,567+6\,468=103\,862$ kr. Det er $\frac{103\,862}{480\,000}\approx 21,6\,\%$ av lønna.`] },
      D`### Hva er et fradrag verdt?
      Si at Thea har betalt 40 000 kr i renter på boliglånet. Da synker alminnelig inntekt fra 269 760 kr til 229 760 kr. Skatten på den biten blir $229\,760\cdot 0,22\approx 50\,547$ kr i stedet for 59 347 kr. Hun sparer 8 800 kr, som er nøyaktig 22 % av 40 000 kr.`,
      { regel: D`Et fradrag gjør *grunnlaget* lavere, ikke skatten. Med en skattesats på 22 % er et fradrag verdt 22 % av beløpet.

        Et fradrag på 10 000 kr gir 2 200 kr mindre i skatt.`, navn: "Verdien av et fradrag" },
      { feil: D`Jeg får fradrag for renter, så det er gratis å ha lån.`, rett: D`Du betaler 40 000 kr til banken og sparer 8 800 kr i skatt. Det har kostet deg 31 200 kr. Fradraget gjør lånet billigere, ikke gratis.` },
      D`### Trinnene
      **Trinnskatten** er bygget som en trapp. Hver prosent gjelder bare den delen av lønna som ligger på det trinnet. Skal du regne den ut for hånd, tar du ett trinn om gangen og legger sammen.`,
      { tab: [["Den delen av lønna som ligger", "Sats"], ["under 226 100 kr", "0 %"], ["fra 226 100 til 318 300 kr", "1,7 %"], ["fra 318 300 til 725 050 kr", "4,0 %"], ["fra 725 050 til 980 100 kr", "13,7 %"], ["fra 980 100 til 1 467 200 kr", "16,8 %"], ["over 1 467 200 kr", "17,8 %"]], t: "Trinnskatten i 2026. Kilde: Skatteetaten." },
      D`Hva skjer med Thea hvis hun får 1 000 kr mer i lønn? Av den ekstra tusenlappen går 7,6 % til trygdeavgift, 22 % til skatt på alminnelig inntekt og 4,0 % til trinnskatt. Det er 33,6 %, eller 336 kr. Hun sitter igjen med 664 kr. Prosenten av den *siste* krona kalles **marginalskatt**. Den er 33,6 %, mens hun i snitt betaler 21,6 % av hele lønna. Når folk krangler om hvor mye skatt noen betaler, snakker den ene ofte om det ene tallet og den andre om det andre.`,
      { f: graf({ x: [0, 1000], y: [0, 1000], b: 440, h: 300, steg: 100, stegY: 100, xnavn: "brutto (1000 kr)", ynavn: "netto (1000 kr)", f: [{ f: x => x, navn: "uten skatt", navnX: 690, ved: 1, farge: "graa", stiplet: true }, { f: x => x - skatt(x * 1000) / 1000, navn: "med skatt", navnX: 760, ved: -1, farge: "bla" }], punkt: punkter([[480, 376.1]]) }, M => tx(M.X(480) + 10, M.Y(376) + 22, "Thea", { s: 15.5, f: "oransje", a: "start" })), t: "Grafen for nettolønna stiger hele veien. Den blir slakere for hvert trinn, men den går aldri nedover." },
      D`Grafen svarer på et spørsmål mange lurer på: Kan man tape på å tjene mer? Når det gjelder skatten, er svaret nei. Grafen måtte da ha gått nedover et sted. En annen sak er at noen støtteordninger blir mindre når du tjener mer. Det er en grunn til å regne på hele økonomien, ikke bare på skatten.`,
      { visste: D`Våren etter får du en **skattemelding** fra Skatteetaten der det meste er fylt ut på forhånd. Du skal se over den selv. Fradrag banken eller arbeidsgiveren ikke har meldt inn, for eksempel for lang reisevei til jobben, må du føre inn.` }
    ], oppg: [
      O(1, D`Lønna er 420 000 kr, og fradragene er til sammen 210 240 kr. a) Hva er alminnelig inntekt? b) Hva er skatten på 22 % av den?`, D`a) 209 760 kr b) 46 147 kr`),
      O(1, D`Hvor mye sparer du i skatt når satsen er 22 %, og fradraget er: a) 5 000 kr b) 18 000 kr c) 65 000 kr`, D`a) 1 100 kr b) 3 960 kr c) 14 300 kr`),
      O(2, D`Regn ut trinnskatten for 2026 for en lønn på 400 000 kr.`, D`Første trinn: $92\,200\cdot 0,017=1\,567,40$ kr. Andre trinn: $81\,700\cdot 0,04=3\,268$ kr. I alt 4 835,40 kr.`),
      O(3, D`Regn ut hele skatten for 2026 for en lønn på 540 000 kr uten andre fradrag. Hvor mange prosent av lønna er det?`, D`Trygdeavgift 41 040 kr. Alminnelig inntekt $540\,000-210\,240=329\,760$ kr gir 72 547 kr. Trinnskatt $1\,567+8\,868=10\,435$ kr. I alt 124 022 kr, omtrent 23,0 %.`),
      O(3, D`Emil skal betale 124 022 kr i skatt for 2026. På lønnsslippene er det til sammen trukket 131 000 kr. Får han penger tilbake eller en regning? Hvor mye?`, D`Tilbake: $131\,000-124\,022=6\,978$ kr.`),
      O(4, D`Henrik tjener 700 000 kr og får tilbud om overtid som gir 40 000 kr brutto. Han sier nei, for da kommer han over grensa på 725 050 kr. Vis med tall hva han går glipp av.`, D`De første 25 050 kr beskattes med 33,6 %, altså 8 417 kr. De neste 14 950 kr med $7,6+22+13,7=43,3\,\%$, altså 6 473 kr. Han sitter igjen med $40\,000-14\,890=25\,110$ kr. Bare den delen som er over grensa, får høyere sats.`),
      O(4, D`To søsken har samme lån og betaler 60 000 kr hver i renter. Den ene tjener 480 000 kr og den andre 200 000 kr. Regn ut hvor mye rentefradraget er verdt for hver av dem i 2026.`, D`480 000 kr: 22 % av 60 000 er 13 200 kr. 200 000 kr: Minstefradraget er $0,46\cdot 200\,000=92\,000$ kr, og alminnelig inntekt før rentene er $200\,000-92\,000-114\,540<0$. Det er ingen skatt på alminnelig inntekt å trekke fra, så fradraget er ikke verdt noe det året. Et fradrag er bare verdt noe når det er skatt å spare.`),
      O(5, D`Skriv et kort svar (3–5 setninger) til en som sier: «Høyere trinnskatt betyr at det ikke lønner seg å jobbe mer.» Bruk marginalskatt og et regneeksempel.`, D`For eksempel: «Hver sats gjelder bare kronene på sitt trinn. Tjener du 730 000 kr, er det 4 950 kr av lønna som får satsen 13,7 % i stedet for 4,0 %. Marginalskatten er 43,3 %, så av en ekstra tusenlapp sitter du igjen med 567 kr. Du får alltid mer utbetalt. Om det er *verdt* timene, er et annet spørsmål, og det kan ikke skatten svare på.»`)
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Prisindeksen", ferd: ["m11-indeks"], antall: [1, 1, 1, 0, 1], inn: [
      D`Prisene endrer seg ulikt. Fra ett år til et annet kan maten bli 5 % dyrere og klærne 2 % billigere. Hva er da «prisene»? Statistisk sentralbyrå (SSB) løser det ved å følge prisen på en hel handlekurv av varer og tjenester, alt fra husleie og strøm til kinobilletter og kaffe. Det folk bruker mye penger på, teller mest. Resultatet er **konsumprisindeksen**, forkortet **KPI**.

      En **indeks** er en måleskala der ett år, **basisåret**, får verdien 100. Siden januar 2026 bruker SSB 2025 som basisår. KPI for 2006 er 61,1. Det betyr at en kurv som kostet 100 kr i 2025, kostet 61,10 kr i 2006.`,
      { f: kurve([["", Object.entries(KPI).map(([a, v]) => [+a, v]), "bla"]], { x: [1980, 2025], y: [0, 100], steg: 5, stegY: 20, b: 480, h: 260, enhet: "KPI (2025 = 100)" }), t: "Konsumprisindeksen fra 1980 til 2025, hvert femte år. Kilde: SSB, tabell 14711." },
      D`Pris og indeks følger hverandre. Er indeksen dobbelt så høy, er prisen det også. Forholdet mellom dem er altså det samme hele tida, og det er alt vi trenger for å regne.`,
      { regel: D`$$\frac{\text{pris i år A}}{\text{KPI i år A}}=\frac{\text{pris i år B}}{\text{KPI i år B}}$$

        Skal du flytte et beløp fra år A til år B, ganger du med $\frac{\text{KPI i år B}}{\text{KPI i år A}}$.`, navn: "Pris og indeks" },
      { eks: D`En familie brukte 3 200 kr i måneden på mat i 2000. Hva måtte de ha brukt i 2025 for å kjøpe like mye, hvis matprisene fulgte KPI? KPI var 54,8 i 2000 og 100 i 2025.`, los: [
        D`Beløpet skal framover i tid, fra 2000 til 2025: Gang med $\frac{100}{54,8}$.`,
        D`$3\,200\cdot\frac{100}{54,8}\approx 5\,839$ kr.`,
        D`Rimelig? Prisene har nesten doblet seg, og beløpet har også nesten det. Matprisene har ikke fulgt KPI helt, så svaret er et anslag.`] },
      { eks: D`En kinobillett koster 170 kr i 2025. Hva ville den kostet i 1990 hvis prisen hadde fulgt KPI? KPI var 43,5 i 1990.`, los: [
        D`Nå skal vi bakover: Gang med $\frac{43,5}{100}$.`,
        D`$170\cdot 0,435\approx 74$ kr.`,
        D`Er du usikker på hvilket tall som skal stå øverst, spør du: Skal svaret bli større eller mindre? Bakover i tid skal det bli mindre.`] },
      D`### Poeng er ikke prosent
      Tilbake i mørkerommet. «KPI var 61,1 i 2006, og nå er den 100», leste Jon Isak. «Da har prisene gått opp 38,9 prosent.»

      Eldbjørg fant fram den lille boka og skrev.

      Forskjellen mellom to indekstall måles i **poeng**. Fra 61,1 til 100 er det 38,9 poeng. Vil vi ha prosent, må vi dele på det vi begynte med:

      $$\frac{100}{61,1}\approx 1,637$$

      Prisene har altså økt med 63,7 % siden 2006. Poeng og prosent er bare det samme når du begynner i basisåret, der indeksen er 100.`,
      { feil: D`KPI gikk fra 84,3 i 2021 til 89,2 i 2022. Prisene steg 4,9 %.`, rett: D`Indeksen steg 4,9 *poeng*. I prosent er det $\frac{89,2}{84,3}\approx 1,058$, altså 5,8 %. Da avisene skrev at «prisveksten var 5,8 prosent», hadde de delt, ikke trukket fra.` },
      D`### Slik lages en indeks
      Du kan lage din egen. Si at Jon Isak bruker penger på tre ting. For hver av dem deler vi den nye prisen på den gamle og ganger med det han brukte i basisåret.`,
      { tab: [["Vare", "Brukt i 2025", "Prisendring", "Koster i 2026"], ["Buss", "600 kr", "+5 %", "630 kr"], ["Mat ute", "900 kr", "+4 %", "936 kr"], ["Spill", "500 kr", "−10 %", "450 kr"], ["**Sum**", "**2 000 kr**", "", "**2 016 kr**"]], t: "Handlekurven til Jon Isak for én måned." },
      D`Indeksen hans er $\frac{2\,016}{2\,000}\cdot 100=100,8$. Livet hans er blitt 0,8 % dyrere, selv om to av tre priser steg med rundt 5 %. Snittet av de tre prosentene ville vært $-0,3$ %, og det er heller ikke riktig, for det tar ikke hensyn til hvor mye han bruker på hver ting. SSB gjør det samme med hundrevis av varer.

      Det betyr også at KPI ikke er *din* prisvekst. Den er prisveksten for en gjennomsnittlig norsk kurv. Bruker du mye av pengene på strøm og leie, merker du de prisene mer enn andre gjør.`,
      D`Vil du ha ferske tall, finner du KPI på ssb.no. Der ligger det også en priskalkulator, som gjør den samme utregningen som du har lært her. Se alltid etter hvilket år som er basisår. Eldre bøker og avisartikler bruker serien der 2015 er 100, og du kan ikke blande tall fra to serier i samme regnestykke.`,
      { tenk: D`KPI var 72,6 i 2015 og 81,5 i 2020. Hvor mange poeng og hvor mange prosent steg prisene?`, svar: D`8,9 poeng. $\frac{81,5}{72,6}\approx 1,123$, altså 12,3 %.` }
    ], oppg: [
      O(1, D`KPI med 2025 som basisår er 65,3 for 2009. Hva kostet en kurv i 2009 som koster 100 kr i 2025?`, D`65,30 kr.`),
      O(1, D`Indeksen går fra 100 til 108,4. Hvor mange prosent har prisene steget?`, D`8,4 %. Her er poeng og prosent det samme, for vi begynte på 100.`),
      O(2, D`KPI var 89,2 i 2022 og 94,1 i 2023 (kilde: SSB). Hvor mange prosent steg prisene?`, D`$\frac{94,1}{89,2}\approx 1,055$, altså 5,5 %.`),
      O(2, D`En hytteleie kostet 4 500 kr i 2015, da KPI var 72,6. Hva tilsvarer det i 2025-kroner?`, D`$4\,500\cdot\frac{100}{72,6}\approx 6\,198$ kr.`),
      O(3, D`Et månedskort på bussen kostet 540 kr i 2010 (KPI 66,9) og 860 kr i 2025 (KPI 100). Har prisen steget mer eller mindre enn prisene ellers?`, D`Hadde den fulgt KPI, ville den vært $540\cdot\frac{100}{66,9}\approx 807$ kr. Kortet har steget mer. Prisen økte med 59 %, og KPI med 49 %.`),
      O(3, D`En dings koster 1 500 kr både i 2015 og i 2025. Har den blitt billigere? Regn ut i 2025-kroner. (KPI 72,6 og 100.)`, D`Ja. $1\,500\cdot\frac{100}{72,6}\approx 2\,066$ kr i 2025-kroner. Realprisen har sunket med omtrent 27 %.`),
      O(4, D`Lag din egen indeks: Skriv ned tre ting du bruker penger på i en måned, og hva du bruker på hver. Anta at den største posten blir 8 % dyrere og de andre 2 % dyrere. Hva blir indeksen? Forklar hvorfor den ikke blir 104.`, D`Svarene er ulike. For eksempel 1 000, 300 og 200 kr. De blir $1\,080+306+204=1\,590$ kr, og $\frac{1\,590}{1\,500}\cdot 100=106$. Snittet av 8, 2 og 2 er 4, men den største posten teller mest, så indeksen blir høyere enn 104.`),
      O(5, D`I den gamle serien fra SSB var 2015 basisår. Da var KPI 100 i 2015 og 137,7 i 2025. I den nye er tallene 72,6 og 100. Vis at de to seriene sier det samme om prisveksten. Finn KPI for 2020 i den gamle serien når den er 81,5 i den nye.`, D`$\frac{137,7}{100}=1,377$ og $\frac{100}{72,6}\approx 1,377$. Forholdet er det samme. For 2020: $\frac{81,5}{72,6}\cdot 100\approx 112,3$. (Hos SSB sto det 112,2. Forskjellen kommer av at tallene i den nye serien er rundet av.)`)
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Kroneverdi og reallønn", ferd: ["m12p-kroneverdi"], antall: 1, inn: [
      D`KPI måler prisene. Snur vi på det, får vi vite hva krona er verdt. Er KPI 125, koster en kurv 1,25 kr som kostet 1 kr i basisåret. For én krone får du da $\frac{1}{1,25}=0,80$ av kurven. Krona er verdt 80 øre i basisårets penger. Dette tallet heter **kroneverdien**.`,
      { regel: D`$$\text{kroneverdi}=\frac{100}{\text{KPI}}$$

        Når prisene stiger, synker kroneverdien. I basisåret er den 1.`, navn: "Kroneverdi" },
      { rad: [
        { f: akse([["1980", 20.8, "20,8"], ["2000", 54.8, "54,8"], ["2025", 100, "100"]], 0, 120, 20, { b: 240, h: 220 }), t: "KPI: prisene stiger." },
        { f: akse([["1980", 4.81, "4,81", "oransje"], ["2000", 1.82, "1,82", "oransje"], ["2025", 1, "1", "oransje"]], 0, 6, 1, { b: 240, h: 220 }), t: "Kroneverdien synker." }
      ], t: "For én krone i 1980 fikk du like mye som du får for 4,81 kr i 2025. Regnet ut fra KPI hos SSB." },
      D`De to tallene er samme sak sett fra hver sin side. Dobles KPI, halveres kroneverdien. Ganger du dem med hverandre, får du alltid 100.

      ### Nominell lønn og reallønn
      **Nominell lønn** er det tallet som står på lønnsslippen. **Reallønn** er det du kan kjøpe for den, målt i basisårets kroner. For å gå fra den ene til den andre ganger du med kroneverdien.`,
      { regel: D`$$\text{reallønn}=\text{nominell lønn}\cdot\frac{100}{\text{KPI}}$$

        Øker reallønna, kan du kjøpe mer. Synker den, kan du kjøpe mindre, også når den nominelle lønna har økt.`, navn: "Reallønn" },
      { eks: D`I 2015 var månedslønna i Norge 42 580 kr i snitt. I 2016 var den 43 640 kr. KPI var 72,6 i 2015 og 75,2 i 2016 (kilde: SSB). Fikk folk bedre råd?`, los: [
        D`Reallønn i 2015: $42\,580\cdot\frac{100}{72,6}\approx 58\,650$ kr i 2025-kroner.`,
        D`Reallønn i 2016: $43\,640\cdot\frac{100}{75,2}\approx 58\,032$ kr i 2025-kroner.`,
        D`Den nominelle lønna økte med 1 060 kr, men reallønna sank med 618 kr i måneden.`,
        D`I prosent steg lønna 2,5 % og prisene 3,6 %.`] },
      D`Du kan også regne direkte med vekstfaktorene. Lønna ble ganget med 1,0249 og prisene med 1,0358. Da er kjøpekraften ganget med $\frac{1,0249}{1,0358}\approx 0,9895$. Det er en nedgang på omtrent 1,1 %.`,
      { feil: D`Lønna steg 2,5 % og prisene 3,6 %, så reallønna sank 1,1 %. Trekk bare fra.`, rett: D`Det stemmer nesten når prosentene er små, og derfor lever feilen lenge. Men steg lønna 40 % og prisene 25 %, er svaret ikke 15 %. Det er $\frac{1,40}{1,25}=1,12$, altså 12 %. Del vekstfaktorene, så er du alltid trygg.` },
      { f: kurve([["lønn", lonn.map(r => [r[0], r[1]]), "bla"], ["priser", lonn.map(r => [r[0], r[2]]), "oransje"], ["reallønn", lonn.map(r => [r[0], r[3]]), "gronn"]], { x: [2015, 2025], y: [90, 150], steg: 2, stegY: 10, b: 480, h: 280, enhet: "2015 = 100" }), t: "Månedslønn, priser og reallønn i Norge, der alt er satt til 100 i 2015. Aksen begynner på 90. Regnet ut fra tall hos SSB." },
      D`Se på de tre linjene samlet. Lønna økte med 45,8 % på ti år. Det høres ut som mye. Prisene økte med 37,7 %. Det som er igjen, er den grønne linja: Folk flest kunne kjøpe 5,8 % mer i 2025 enn i 2015. Og i to av årene, 2016 og 2022, gikk den nedover, selv om alle fikk høyere lønn.

      ### Hvilken lønn er mest verdt?
      Den samme metoden brukes til å sammenligne to personer i to ulike år, eller et tilbud om lønn neste år med det du har nå.`,
      { eks: D`Sara tjener 540 000 kr og blir tilbudt 2,8 % lønnsøkning. Prisene ventes å stige 3,3 %. Hva er den nye lønna verdt i dagens kroner, og hva måtte økningen ha vært for at hun skulle beholde kjøpekraften?`, los: [
        D`Ny lønn: $540\,000\cdot 1,028=555\,120$ kr.`,
        D`I dagens kroner: $\frac{555\,120}{1,033}\approx 537\,386$ kr. Hun taper omtrent 2 600 kr i kjøpekraft.`,
        D`For å beholde den må lønna følge prisene: $540\,000\cdot 1,033=557\,820$ kr, altså 3,3 % økning.`] },
      { tenk: D`Prisene i et land dobles på ett år. Hva skjer med kroneverdien, og hva skjer med 50 000 kr i madrassen?`, svar: D`Kroneverdien halveres. De 50 000 kronene er like mange, men kjøper det samme som 25 000 gjorde året før.` }
    ], oppg: [
      O(1, D`Regn ut kroneverdien når KPI er: a) 100 b) 200 c) 80 d) 125`, D`a) 1 b) 0,50 c) 1,25 d) 0,80`),
      O(1, D`Lønna er 500 000 kr, og kroneverdien er 0,90. Hva er reallønna?`, D`450 000 kr i basisårets kroner.`),
      O(2, D`KPI er 104,2 i november 2026 (2025 = 100, kilde: SSB). a) Hva er kroneverdien? b) Hva er 1 000 kr verdt i 2025-kroner?`, D`a) $\frac{100}{104,2}\approx 0,960$ b) Omtrent 960 kr.`),
      O(2, D`Lønna øker 6 % og prisene 4 %. Hvor mye øker reallønna?`, D`$\frac{1,06}{1,04}\approx 1,0192$, altså 1,9 %.`),
      O(3, D`Månedslønna i Norge var 50 790 kr i snitt i 2021 og 56 360 kr i 2023. KPI var 84,3 og 94,1 (kilde: SSB). a) Hvor mange prosent økte den nominelle lønna? b) Hva skjedde med reallønna?`, D`a) $\frac{56\,360}{50\,790}\approx 1,110$, altså 11,0 %. b) $50\,790\cdot\frac{100}{84,3}\approx 60\,249$ og $56\,360\cdot\frac{100}{94,1}\approx 59\,894$ kr. Den sank med 0,6 %.`),
      O(3, D`Farmor fikk 14 kr i timen i sin første sommerjobb i 1980. KPI var 20,8 i 1980. Hva tilsvarer det i 2025-kroner?`, D`$14\cdot\frac{100}{20,8}\approx 67$ kr.`),
      O(4, D`Mikkel får 25 000 kr i lønnstillegg og er på 505 000 kr. Prisene steg 5,5 % det samme året. a) Hvor mange prosent økte lønna? b) Har han fått bedre råd? c) Hvor stort måtte tillegget vært for at han skulle stå på stedet hvil?`, D`a) Før tjente han 480 000 kr: $\frac{505\,000}{480\,000}\approx 1,052$, altså 5,2 %. b) Nei. $\frac{1,052}{1,055}\approx 0,997$, litt dårligere. c) $480\,000\cdot 0,055=26\,400$ kr.`),
      O(5, D`Lønna øker med $a$ % og prisene med $b$ %. Forklar hvorfor $\frac{100+a}{100+b}$ er det samme som vekstfaktoren til reallønna. Når kan reallønna synke selv om $a$ er positiv?`, D`Ny reallønn delt på gammel er $\frac{L\cdot(1+\frac{a}{100})}{1+\frac{b}{100}}:L$. Gang teller og nevner med 100, så står det $\frac{100+a}{100+b}$. Den er mindre enn 1 når $b>a$, altså når prisene stiger mer enn lønna.`)
    ] },
/* ---------------------------------------------------------------- 2E */
  { navn: "Dommen, og test deg selv", km: "KM448 KM450", inn: [
      D`Nå har vi det vi trenger for å svare Anne-Lise. Vi kan regne på to måter, og de skal gi samme svar.`,
      { eks: D`Anne-Lise tjente 301 000 kr i 2006 (KPI 61,1) og 602 000 kr i 2025 (KPI 100). Hvor mye mer kan hun kjøpe?`, navn: "Påstand 2", los: [
        D`**Måte 1, regn om til samme kroner:** $301\,000\cdot\frac{100}{61,1}\approx 492\,600$ kr. Så mye måtte hun tjent i 2025 for å ha det som i 2006.`,
        D`$\frac{602\,000}{492\,600}\approx 1,222$. Hun kan kjøpe 22 % mer.`,
        D`**Måte 2, bruk kroneverdien:** Kroneverdien i 2006 var $\frac{100}{61,1}\approx 1,637$, og i 2025 er den 1.`,
        D`Lønna er ganget med 2, og krona er blitt $\frac{1}{1,637}\approx 0,611$ ganger så mye verdt. $2\cdot 0,611=1,222$.`] },
      { f: stolper([["2006, nominelt", 301, "graa", "301 000"], ["2006, i 2025-kroner", 492.6, "bla", "492 600"], ["2025", 602, "oransje", "602 000"]], { b: 460, h: 220 }), t: "Den grå søyla og den oransje gir inntrykk av en dobling. Den blå og den oransje viser hva som har skjedd." },
      D`«Så er det altså *stemmer ikke*», sa Tarjei. «Nei», sa Nasrin. «Lønna *er* doblet. Det står på papiret.» De så på Eldbjørg, som alt hadde tatt hetta av pennen.`,
      { f: dom(2), t: "Den første halvdelen fikk stå." },
      D`Legg merke til at rettelsen ikke bare bytter ut et tall. Den bytter ut *hva* det handler om. Å kunne kjøpe 22 % mer er ikke det samme som å ha det 22 % bedre. Anne-Lise skrev tilbake en uke senere: Hun jobbet nå hver tredje helg i stedet for annenhver, og det ville hun ikke byttet bort. Det finnes ikke i noen indeks.

      Regnestykket har også forutsetninger. Vi har brukt lønna *før* skatt, og skattereglene er endret siden 2006. Vi har brukt KPI, som er en gjennomsnittlig kurv, og ikke hennes. Det gjør ikke svaret verdiløst, men det hører med når noen spør hvor sikkert det er.

      Den samme metoden virker på alle påstander av denne typen. Her er en til, fra innboksen samme uke.`,
      { eks: D`«Jeg tjente 400 000 kr i 2010 og 560 000 kr i 2025, så jeg har fått det 40 prosent bedre.» KPI var 66,9 i 2010 og 100 i 2025. Rett påstanden.`, navn: "Samme type påstand", los: [
        D`Den nominelle lønna er ganget med $\frac{560\,000}{400\,000}=1,40$. Den delen stemmer.`,
        D`Prisene er ganget med $\frac{100}{66,9}\approx 1,495$. De har altså steget mer enn lønna.`,
        D`Kjøpekraften er ganget med $\frac{1,40}{1,495}\approx 0,936$. Den har sunket med 6,4 %.`,
        D`Rettet: «Jeg tjente 400 000 kr i 2010 og 560 000 kr i 2025, så jeg kan kjøpe 6 prosent mindre.» Her endte regnestykket på motsatt side av null.`] },
      D`### Test deg selv
      Oppgavene er blandet. Spør deg selv hver gang: Er dette kroner fra samme år? Er det før eller etter skatt? Er tallet et poeng, en prosent eller et beløp? Klarer du å svare på de tre, er selve regningen den enkle delen av oppgaven. Skriv alltid årstallet ved siden av beløpet, så ser du fort hvilke tall som hører sammen.`,
      { tab: [["Du vet", "Du vil ha", "Gjør dette"], ["brutto", "netto", "trekk fra det som går før skatt, så skatten"], ["beløp i år A", "samme beløp i år B", "gang med KPI i B delt på KPI i A"], ["nominell lønn", "reallønn", "gang med 100 delt på KPI"], ["fradrag", "spart skatt", "gang med 0,22"], ["lønnsvekst og prisvekst", "endring i kjøpekraft", "del vekstfaktorene"]], t: "Fem regnestykker som dekker det meste av kapittelet." }
    ], oppg: [
      O(1, D`Hva er 40 % overtidstillegg på en timelønn på 265 kr, og hva er lønna for en overtidstime?`, D`106 kr i tillegg, altså 371 kr per time.`),
      O(1, D`KPI går fra 80 til 84. Hvor mange poeng og prosent er det?`, D`4 poeng, og $\frac{4}{80}=5\,\%$.`),
      O(2, D`En lønn på 38 000 kr trekkes 2 % til pensjon og så 26 % i skatt. Hva blir netto?`, D`$38\,000\cdot 0,98=37\,240$ og $37\,240\cdot 0,74=27\,557,60$ kr.`),
      O(2, D`Hva tilsvarer 250 kr fra 2015 (KPI 72,6) i 2025-kroner?`, D`$250\cdot\frac{100}{72,6}\approx 344$ kr.`),
      O(3, D`En leilighet ble kjøpt for 1 200 000 kr i 2005 (KPI 59,7) og er verdt 2 900 000 kr i 2025. a) Hvor mange prosent har prisen steget? b) Hvor mange prosent har den steget utover den vanlige prisveksten?`, D`a) $\frac{29}{12}\approx 2,417$, altså 142 %. b) $1\,200\,000\cdot\frac{100}{59,7}\approx 2\,010\,000$ kr, og $\frac{2\,900\,000}{2\,010\,050}\approx 1,443$, altså 44 %.`),
      O(3, D`Filip betaler 35 000 kr i renter og har skattesats 22 % på alminnelig inntekt. Hva koster rentene ham når skatten er regnet med?`, D`$35\,000\cdot 0,78=27\,300$ kr.`),
      O(4, D`En overskrift sier: «Lønningene opp 5,4 prosent, høyeste vekst på mange år». Samme år steg prisene 5,5 %. Skriv en ny overskrift som er sann og forteller det viktigste.`, D`For eksempel: «Lønningene steg 5,4 prosent, men prisene steg enda litt mer» eller «Høy lønnsvekst ga ikke bedre råd».`),
      O(4, D`To tilbud: Jobb A gir 520 000 kr fast. Jobb B gir 480 000 kr og 100 timer overtid i året til 390 kr timen. a) Hvilken gir mest brutto? b) Marginalskatten er 33,6 %. Hvor mye mer sitter du igjen med i den beste? c) Hva annet ville du ha tatt med i vurderingen?`, D`a) B: $480\,000+39\,000=519\,000$ kr. A gir 1 000 kr mer. b) 664 kr. c) For eksempel at B krever 100 timer mer arbeid for nesten samme lønn, reisevei, arbeidstid og hvor sikker overtida er.`),
      O(5, D`Tenk deg at Anne-Lise hadde begynt i 2015 med 602 000 kr delt på 2. Ville hun da ha kunnet kjøpe mer eller mindre enn 22 % mer i 2025? Svar først uten å regne, og kontroller så. (KPI 72,6 i 2015.)`, D`Mer. Prisene steg mindre fra 2015 enn fra 2006, så en dobling er mer verdt. $301\,000\cdot\frac{100}{72,6}\approx 414\,600$ kr, og $\frac{602\,000}{414\,600}\approx 1,452$, altså 45 % mer.`)
    ] }
  ],
  sam: [
    D`**Brutto** er det du tjener. **Trekkgrunnlaget** er brutto minus pensjon og fagforening. **Netto** er det du får utbetalt.`,
    D`**Et fradrag** på 10 000 kr gir 2 200 kr mindre i skatt når satsen er 22 %.`,
    D`**Trinnskatten** gjelder bare den delen av lønna som ligger på hvert trinn. Du får alltid mer utbetalt når du tjener mer.`,
    D`**KPI:** Gang med $\frac{\text{KPI dit du skal}}{\text{KPI der du er}}$. Forskjellen mellom to indekstall er poeng, ikke prosent.`,
    D`**Kroneverdi** er $\frac{100}{\text{KPI}}$. **Reallønn** er nominell lønn ganger kroneverdi.`,
    D`**Kjøpekraft:** Del vekstfaktoren til lønna på vekstfaktoren til prisene.`],
  samf: svg(500, 150, [["Brutto", "minus skatt", "bla"], ["Netto", "delt på prisene", "oransje"], ["Kjøpekraft", "", "gronn"]].map(([a, b, f], i) => R(6 + i * 172, 34, 128, 56, f, { o: .22, r: 4 }) + F.tx(70 + i * 172, 68, a, { s: 18 }) + (b ? L(138 + i * 172, 62, 174 + i * 172, 62, { pil: true, b: 2.6 }) + F.tx(156 + i * 172, 118, b, { s: 15.5, v: 500 }) + L(156 + i * 172, 102, 156 + i * 172, 72, { b: 1.4, stiplet: true }) : "")).join(""), "Fra brutto til netto når skatten er trukket, og fra netto til kjøpekraft når vi tar hensyn til prisene", 560) }
]];
}
