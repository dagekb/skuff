/* Lærebok: Matematikk 2P, kapittel 3: lån, sparing og kredittkort. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Boliglånsrente 5,39 % (oktober 2026): SSB tabell 10748. Purregebyr høyst 38 kr og inkassofrister: Finanstilsynet 2026. BSU: Skatteetaten 2026.
   Lydmikseren (18 000 kr): butikken 24 · 990 kr + 490 kr = 24 250 kr (effektiv rente 36,1 %), banken 12 % nominelt med 900 kr og 45 kr i gebyr = 22 316 kr (25,1 %), kredittkort 1,9 % i måneden på 24 måneder = 22 582 kr (25,3 %). */
{
const { D, K, n1, tx, L, R, C, P, svg, graf, stang, kurve, akse, ark, tabell, stolper, O, punkter, paastand, dom } = BOKER["matte-2p"].hj;
// Terminene i et lån som søyler: [[avdrag, renter], …]
const terminer = (l, topp, { b = 250, h = 210 } = {}) => { const w = (b - 16) / l.length, k = (h - 52) / topp; return svg(b, h, l.map(([a, r], i) => { const x = 8 + i * w + w * .14; return R(x, h - 28 - a * k, w * .72, a * k, "bla", { o: .45 }) + R(x, h - 28 - (a + r) * k, w * .72, r * k, "oransje", { o: .55 }) + F.tx(x + w * .36, h - 34 - (a + r) * k, tall(Math.round((a + r) / 100) / 10), { s: 14.5 }) + F.tx(x + w * .36, h - 9, i + 1, { s: 14.5 }); }).join("") + L(4, h - 28, b - 4, h - 28), "Søyler for " + l.length + " terminer, delt i avdrag nederst og renter øverst: " + l.map(([a, r]) => `${Math.round(a)} og ${Math.round(r)}`).join(", "), b * 1.15); };
const ANN = [[17740, 6000], [18804, 4936], [19932, 3807], [21128, 2611], [22396, 1344]];
const SER = [[20000, 6000], [20000, 4800], [20000, 3600], [20000, 2400], [20000, 1200]];
// Restgjeld måned for måned på et kredittkort med 1,9 % rente
const rest = betal => { const l = [[0, 20000]]; let g = 20000; for (let m = 1; m <= 60 && g > 0; m++) { g = g * 1.019; g -= Math.min(g, betal(g)); if (m % 3 === 0 || g <= 0) l.push([m, g]); } return l; };
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 3 */
{ navn: "Lån, sparing og kredittkort", laer: [
    "Regne ut avdrag, renter og restlån termin for termin, og kjenne forskjellen på serielån og annuitetslån",
    "Forklare hvorfor kredittkortgjeld vokser, og hva minstebeløpet gjør",
    "Finne den effektive renta når det er gebyrer og månedlig rente",
    "Sette opp et budsjett og se avviket mot regnskapet",
    "Sammenligne lån på en måte som ikke lar seg lure av månedsbeløpet",
    "Vite hva som skjer når en regning ikke blir betalt, og hvor du får hjelp"],
  inn: [D`Lydmikseren døde tirsdag 3. februar, midt i en prøveinnspilling. Det luktet svidd. Jon Isak fant en ny på nettet til 18 000 kr. Under prisen sto det: *Eller kun 990 kr i måneden!*

    «Der har du det», sa Tarjei. «990 har vi. 18 000 har vi ikke.» Samme uke hadde en lytter sendt inn dette:`,
    { f: paastand(3) },
    D`Nasrin så på Eldbjørg, og Eldbjørg så på taket.

    Lån er ikke galt. Nesten ingen har råd til en bolig uten, og studielån har gitt mange en utdanning. Men et lån er en vare, og varen har en pris. Den prisen er det ingen som setter med store bokstaver under bildet. I dette kapittelet lærer du å finne den.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Lån og sparing", ferd: ["m11-laan"], antall: [1, 1, 1, 1, 0], inn: [
      D`Når du låner penger, betaler du dem tilbake litt om gangen. Hver betaling kalles en **termin**, og **terminbeløpet** har to deler. **Avdraget** gjør lånet mindre. **Rentene** er det banken tar for at du får låne. Rentene regnes av **restlånet**, altså det du skylder akkurat nå.`,
      { regel: D`$$\text{terminbeløp}=\text{avdrag}+\text{renter}$$

        $$\text{renter}=\text{restlån}\cdot\text{rente per termin}$$

        Er renta oppgitt per år og du betaler hver måned, deler du årsrenta på 12.`, navn: "Hva en termin består av" },
      D`Det finnes to vanlige måter å betale på. Vi tar det samme lånet begge veier: 100 000 kr til 6 % rente, med én betaling i året i fem år.

      ### Serielån
      I et **serielån** er *avdraget* likt hver gang: $\frac{100\,000}{5}=20\,000$ kr. Det første året er rentene $100\,000\cdot 0,06=6\,000$ kr. Året etter skylder du 80 000 kr, og rentene er 4 800 kr. De synker med 1 200 kr for hvert år. Terminbeløpet er høyest i begynnelsen.

      ### Annuitetslån
      I et **annuitetslån** er *terminbeløpet* likt hver gang. Her er det 23 740 kr. Rentene er store i begynnelsen, og da blir det lite igjen til avdrag. Etter hvert snur det. De fleste boliglån er slik, fordi det er enklest å planlegge for.`,
      { rad: [
        { f: terminer(SER, 27000), t: "Serielån: avdraget er likt." },
        { f: terminer(ANN, 27000), t: "Annuitetslån: summen er lik." }
      ], t: "Blått er avdrag og oransje er renter. Tallene over søylene er i tusen kroner." },
      { eks: D`Vis hvordan annuitetslånet på 100 000 kr blir betalt ned når terminbeløpet er 23 740 kr og renta er 6 %.`, f: tabell([["År", "Restlån før", "Renter", "Avdrag"], ["1", "100 000", "6 000", "17 740"], ["2", "82 260", "4 936", "18 804"], ["3", "63 456", "3 807", "19 933"], ["4", "43 523", "2 611", "21 129"], ["5", "22 394", "1 344", "22 396"]]), los: [
        D`Første år: Rentene er $100\,000\cdot 0,06=6\,000$ kr. Avdraget er resten: $23\,740-6\,000=17\,740$ kr.`,
        D`Nytt restlån: $100\,000-17\,740=82\,260$ kr.`,
        D`Andre år: Rentene er $82\,260\cdot 0,06\approx 4\,936$ kr, og avdraget $23\,740-4\,936=18\,804$ kr. Slik fortsetter vi.`,
        D`Det siste avdraget er 2 kr høyere enn restlånet. Det kommer av at vi har rundet av til hele kroner. Banken justerer den siste betalingen.`] },
      D`Hvor kommer 23 740 kr fra? Det finnes en formel, og den møter du hvis du tar matematikk på VG3. Her klarer vi oss med prøving. Regnestykket er en stegvis modell, slik du lærte i kapittel 1: *nytt restlån = gammelt restlån · 1,06 − terminbeløp*. Prøver vi 23 000 kr, står det igjen 4 169 kr etter fem år. Det er for lite. Med 24 000 kr har vi betalt 1 468 kr for mye. Med 23 740 kr treffer vi så godt som på null. Et regneark gjør slike forsøk på et øyeblikk.`,
      { eks: D`Hvor mye koster hvert av de to lånene i renter?`, los: [
        D`Serielånet: $6\,000+4\,800+3\,600+2\,400+1\,200=18\,000$ kr.`,
        D`Annuitetslånet: $5\cdot 23\,740-100\,000=18\,700$ kr.`,
        D`Annuitetslånet er dyrere, for du skylder mer underveis. Rentene er jo en prosent av det du skylder.`] },
      { feil: D`Renta er 6 % av 100 000 kr hvert år i fem år, altså 30 000 kr.`, rett: D`Du skylder ikke 100 000 kr i fem år. Restlånet synker for hver betaling, og rentene regnes av det som er igjen.` },
      D`### Et boliglån
      På store lån blir forskjellen stor. Tabellen viser et lån på 2 500 000 kr over 25 år med 5,39 % rente. Det var snittet for nye boliglån i oktober 2026 (kilde: SSB).`,
      { tab: [["", "Serielån", "Annuitetslån"], ["Første måned", "19 563 kr", "15 188 kr"], ["Siste måned", "8 371 kr", "15 188 kr"], ["Renter i alt", "1 690 000 kr", "2 057 000 kr"]], t: "Samme lån, to måter å betale på. Gebyrer er ikke med." },
      { eks: D`Vis hvordan vi finner 19 563 kr i tabellen.`, los: [
        D`Det er $25\cdot 12=300$ terminer. Avdraget er $\frac{2\,500\,000}{300}\approx 8\,333$ kr.`,
        D`Renta per måned er $\frac{5,39}{12}\,\%\approx 0,449\,\%$. Rentene den første måneden er $2\,500\,000\cdot\frac{0,0539}{12}\approx 11\,229$ kr.`,
        D`Terminbeløpet er $8\,333,33+11\,229,17\approx 19\,563$ kr. Mer enn halvparten er renter.`] },
      D`### Sparing
      Når du sparer, er det du som låner ut penger, og banken som betaler renter. Da er det også en stegvis modell, bare med pluss: *ny saldo = gammel saldo · vekstfaktor + det du setter inn*. Setter du inn 12 000 kr i begynnelsen av hvert år og renta er 3,19 %, har du 24 383 kr rett etter det andre innskuddet og 63 952 kr rett etter det femte. Av dem er 60 000 kr dine egne, og 3 952 kr er renter.`,
      { visste: D`Er du under 34 år, kan du spare i BSU (boligsparing for ungdom). I 2026 kan du sette inn inntil 27 500 kr i året og 300 000 kr i alt. Eier du ikke bolig, får du 10 % av årets innskudd i fradrag direkte *i skatten*. Et fullt år gir altså 2 750 kr mindre i skatt, hvis du har skatt å betale. Pengene må brukes til egen bolig. Kilde: Skatteetaten.` }
    ], oppg: [
      O(1, D`Et serielån på 60 000 kr betales ned over 4 år med én termin i året. Renta er 5 %. a) Hva er avdraget? b) Hva er rentene og terminbeløpet det første året?`, D`a) 15 000 kr b) 3 000 kr og 18 000 kr`),
      O(1, D`Du skylder 48 000 kr. Årsrenta er 9 %, og du betaler hver måned. Hva er rentene den neste måneden?`, D`$48\,000\cdot\frac{0,09}{12}=360$ kr.`),
      O(2, D`Fortsett serielånet på 60 000 kr med 5 % rente over 4 år. Sett opp en tabell med restlån, renter og terminbeløp for alle fire år. Hvor mye betaler du i renter til sammen?`, D`Restlån: 60 000, 45 000, 30 000, 15 000. Renter: 3 000, 2 250, 1 500, 750. Terminbeløp: 18 000, 17 250, 16 500, 15 750. I alt 7 500 kr i renter.`),
      O(3, D`Et annuitetslån er på 200 000 kr med 7 % årsrente og ett terminbeløp på 48 778 kr i året. Regn ut restlånet etter to år.`, D`År 1: renter 14 000, avdrag 34 778, rest 165 222. År 2: renter 11 566, avdrag 37 212, rest 128 010 kr.`),
      O(3, D`Du setter inn 5 000 kr på en konto hvert år i begynnelsen av året. Renta er 4 %. Hvor mye har du rett etter det fjerde innskuddet?`, D`5 000, 10 200, 15 608, $15\,608\cdot 1,04+5\,000\approx 21\,232$ kr.`),
      O(4, D`Prøv deg fram: Hvilket årlig terminbeløp gjør at et lån på 50 000 kr med 8 % rente er nedbetalt på tre år? Finn svaret til nærmeste hundrelapp.`, D`Omtrent 19 400 kr. Kontroll: $50\,000\cdot 1,08-19\,400=34\,600$, $34\,600\cdot 1,08-19\,400=17\,968$, $17\,968\cdot 1,08-19\,400\approx 5$ kr igjen.`),
      O(4, D`Forklar for en som ikke har hatt 2P, hvorfor et annuitetslån koster mer i renter enn et serielån når alt annet er likt.`, D`For eksempel: Med annuitetslån betaler du mindre avdrag i begynnelsen. Da skylder du mer resten av tida, og renta regnes av det du skylder. Til gjengjeld er de første betalingene lavere.`),
      O(5, D`En familie har et serielån på 2 400 000 kr over 20 år med månedlige terminer og 5,4 % rente. a) Finn det første og det siste terminbeløpet. b) Terminbeløpet synker like mye hver måned. Hvor mye? c) Hvor mye betaler de i renter til sammen? Tips: Rentene er en jevn trapp ned mot null.`, D`Det er 240 terminer. a) Avdrag 10 000 kr. Første rente $2\,400\,000\cdot 0,0045=10\,800$ kr, altså 20 800 kr. Siste rente $10\,000\cdot 0,0045=45$ kr, altså 10 045 kr. b) 45 kr. c) Gjennomsnittet av første og siste rente er $\frac{10\,800+45}{2}=5\,422,50$ kr. $5\,422,50\cdot 240=1\,301\,400$ kr.`)
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Kredittkort og budsjett", ferd: ["m11-kreditt"], antall: [1, 1, 1, 1, 0], inn: [
      D`Et **kredittkort** er et lån du kan ta når som helst. Banken betaler butikken, og du får regningen omtrent en måned senere. Betaler du hele beløpet innen **forfallsdatoen**, koster det som regel ingenting. Betaler du mindre, løper det renter av resten.

      Tarjei hadde betalt de 48 koppene med kort: 4 154 kr. «Rentene er bare 1,9 prosent», sa han. «I måneden, altså. 22,8 i året.» Eldbjørg skrev i den lille boka si.

      Tarjei hadde ganget 1,9 med 12. Det ville vært riktig hvis han betalte rentene for seg hver måned. Men når de ikke blir betalt, blir de lagt til gjelda, og neste måned går det renter av dem også. Dette kjenner du fra kapittel 1. Det er prosent på prosent:

      $$1,019^{12}\approx 1,253$$

      Etter ett år har gjelda vokst med 25,3 %. Det er den **effektive** renta. De 22,8 prosentene er den **nominelle**.`,
      { regel: D`Er renta $p$ % per måned og ingenting blir betalt, er den effektive årsrenta

        $$\left(1+\frac{p}{100}\right)^{12}-1$$

        Den er alltid høyere enn $12\cdot p$ %.`, navn: "Effektiv rente uten gebyrer" },
      { eks: D`Tarjei lar kopperegningen på 4 154 kr ligge i ett år. Renta er 1,9 % i måneden. Hva skylder han?`, los: [
        D`$4\,154\cdot 1,019^{12}\approx 4\,154\cdot 1,2534\approx 5\,207$ kr.`,
        D`Han skylder 1 053 kr mer enn koppene kostet. Det er omtrent 22 kr per kopp.`] },
      D`### Minstebeløpet
      På regningen fra kortselskapet står det to beløp: alt du skylder, og et **minstebeløp** du må betale. Minstebeløpet er ofte noen få prosent av gjelda. Det ser vennlig ut. La oss se hva det gjør.

      Si at du skylder 20 000 kr, at renta er 1,9 % i måneden, og at minstebeløpet er 3 % av det du skylder, men minst 250 kr.`,
      { eks: D`Hvor mye av den første betalingen går til å gjøre gjelda mindre?`, los: [
        D`Rentene er $20\,000\cdot 0,019=380$ kr. Nå skylder du 20 380 kr.`,
        D`Minstebeløpet er $20\,380\cdot 0,03\approx 611$ kr.`,
        D`Avdraget er $611-380=231$ kr. Nesten to av tre kroner går til renter.`,
        D`Neste måned er gjelda litt mindre, og da er minstebeløpet også litt mindre. Derfor tar det så lang tid.`] },
      { f: kurve([["minst", rest(g => Math.max(.03 * g, 250)), "rod"], ["600 kr", rest(() => 600), "oransje", 0, [41, 9000]], ["1 000 kr", rest(() => 1000), "gronn", 0, [2, 6000]]], { x: [0, 60], y: [0, 20000], steg: 12, stegY: 5000, b: 480, h: 260, prikk: false, enhet: "restgjeld (kr)", visX: t => t / 12 + " år" }), t: "Det samme lånet på 20 000 kr med tre ulike betalinger hver måned." },
      { tab: [["Du betaler hver måned", "Ferdig etter", "Renter i alt"], ["minstebeløpet", "129 måneder", "24 100 kr"], ["600 kr", "54 måneder", "12 000 kr"], ["1 000 kr", "26 måneder", "5 400 kr"], ["2 000 kr", "12 måneder", "2 400 kr"]], t: "20 000 kr i kredittkortgjeld med 1,9 % rente i måneden." },
      D`Med minstebeløpet tar det 129 måneder, altså nesten 11 år, og rentene blir større enn det du lånte. Og betaler du *akkurat* 380 kr i måneden, blir du aldri ferdig. Da dekker betalingen bare rentene.

      Det er dette minstebeløpet er: ikke et forslag, men det laveste kortselskapet godtar.

      ### Budsjettet
      Et **budsjett** er en plan for inntekter og utgifter. Et **regnskap** viser hva som skjedde. Forskjellen kalles **avvik**, og det er den som lærer deg noe.`,
      { tab: [["Oskar, mars", "Budsjett", "Regnskap", "Avvik"], ["Netto lønn", "27 225", "27 225", "0"], ["Husleie", "11 200", "11 200", "0"], ["Strøm og nett", "1 450", "1 790", "+340"], ["Forsikring", "300", "300", "0"], ["Buss", "860", "860", "0"], ["Studielån", "1 900", "1 900", "0"], ["Mat", "5 200", "6 080", "+880"], ["Klær og fritid", "3 500", "4 150", "+650"], ["Uforutsett", "1 000", "0", "−1 000"], ["**Igjen**", "**1 815**", "**945**", "**−870**"]], t: "Tall i kroner. Avviket er regnskap minus budsjett." },
      { eks: D`Forsikringen til Oskar koster 3 600 kr og betales én gang i året. Hvorfor står det 300 kr i mars?`, los: [
        D`Han deler utgiften på 12: $\frac{3\,600}{12}=300$ kr, og setter dem av hver måned.`,
        D`Gjør han ikke det, ser elleve måneder bedre ut enn de er, og den tolvte blir et problem.`,
        D`En regning som kommer hvert år, er ikke uforutsett. Den er bare sjelden.`] },
      D`### Når regningen ikke blir betalt
      Det kan skje alle at en regning blir liggende. Da er det en fast rekkefølge på det som skjer, og den er regulert i lov.`,
      { f: svg(520, 330, [["Forfall", "Fristen på regningen går ut. Forsinkelsesrenta begynner.", "bla"], ["Purring", "Gebyr på høyst 38 kr (2026), tidligst 14 dager etter forfall.", "bla"], ["Inkassovarsel", "Ny frist på minst 14 dager. Fortsatt billig å betale.", "gul"], ["Inkasso", "Et inkassobyrå overtar og legger til et salær.", "oransje"], ["Rettslig inndriving", "Kan gi trekk i lønna og betalingsanmerkning.", "rod"]].map(([a, b, f], i) => { const y = 10 + i * 64; return R(6, y, 508, 50, f, { o: .16, r: 4 }) + F.tx(20, y + 21, a, { s: 17, a: "start" }) + F.tx(20, y + 41, b, { s: 15.5, a: "start", v: 500 }) + (i < 4 ? L(260, y + 51, 260, y + 63, { pil: true, b: 2 }) : ""); }).join(""), "Fem trinn: forfall, purring, inkassovarsel, inkasso og rettslig inndriving, med hva som skjer på hvert trinn", 560), t: "Slik er det etter inkassoloven fra 1988, som gjelder i desember 2026. Kilde: Finanstilsynet og Lovdata." },
      D`Purringen kan hoppes over. Mange sender et inkassovarsel med en gang, og da er fristen i det brevet den siste før saken går til inkasso. Stortinget vedtok en ny inkassolov i mai 2026. I desember 2026 var den ikke satt i kraft ennå, så gebyrer og framgangsmåte kan være endret når du leser dette. De gjeldende reglene finner du på finanstilsynet.no.

      **Salær** er betalingen til inkassobyrået, og den legges på toppen av det du skylder. En **betalingsanmerkning** er en opplysning om at du ikke har betalt en gjeld. Så lenge den står der, er det vanskelig å få lån, og ofte også mobilabonnement eller leiekontrakt. Den slettes når gjelda er betalt.

      Er regningen feil, sier du fra skriftlig til den som har sendt den, så fort som mulig. Det kalles å bestride kravet. Er den riktig, men du ikke kan betale nå, er det også best å si fra før fristen. Mange avtaler en ny betalingsplan.`,
      { regel: D`Får du ikke pengene til å strekke til, kan du ringe **økonomi- og gjeldsrådgivningen i NAV på 55 55 33 39**. Det er gratis, og de har taushetsplikt. De hjelper med å få oversikt, sette opp budsjett og snakke med dem du skylder penger. Det er lettest å hjelpe tidlig.`, navn: "Hvor du får hjelp" },
      { tenk: D`Hvorfor er det dyrere å skylde 20 000 kr på kredittkort enn å skylde 20 000 kr på et boliglån?`, svar: D`Renta er mye høyere, omtrent fire ganger så høy. Boliglånet er sikret: Betaler du ikke, kan banken selge boligen. Kredittkortgjeld har ingen sikkerhet, så banken tar seg betalt for risikoen.` }
    ], oppg: [
      O(1, D`Du skylder 6 000 kr på et kredittkort med 1,8 % rente i måneden. a) Hva er rentene den første måneden? b) Du betaler 500 kr. Hva skylder du da?`, D`a) 108 kr b) $6\,108-500=5\,608$ kr`),
      O(1, D`Finn resultatet: Inntekter 24 600 kr. Utgifter: 9 800, 4 900, 1 350, 2 700 og 3 200 kr.`, D`Utgiftene er 21 950 kr. Overskuddet er 2 650 kr.`),
      O(2, D`Hva er den effektive årsrenta når månedsrenta er: a) 1 % b) 1,5 % c) 2,2 %?`, D`a) 12,7 % b) 19,6 % c) 29,8 %`),
      O(2, D`Et abonnement koster 149 kr i måneden og treningssenteret 389 kr. a) Hva er det i året? b) Hvor mange prosent av en årslønn på 320 000 kr netto er det?`, D`a) $538\cdot 12=6\,456$ kr b) $\frac{6\,456}{320\,000}\approx 2,0\,\%$`),
      O(3, D`En regning på 890 kr blir ikke betalt. Du får purring med 38 kr i gebyr og så et inkassovarsel med 38 kr til. Hvor mange prosent har regningen økt med?`, D`76 kr. $\frac{76}{890}\approx 8,5\,\%$, før forsinkelsesrente og før noe salær.`),
      O(3, D`Gjelda er 12 000 kr, og renta er 1,9 % i måneden. a) Hvor mye må du betale i måneden for at gjelda ikke skal vokse? b) Hvor mye skylder du etter tre måneder hvis du betaler 1 500 kr hver måned?`, D`a) 228 kr. b) 10 728, så 9 431,83, så 8 111,04 kr.`),
      O(4, D`Se på tabellen med de fire betalingene. Hanna øker betalingen fra 600 kr til 1 000 kr i måneden. a) Hvor mye sparer hun i renter? b) Betalingen øker med 67 %. Forklar hvorfor tida likevel blir mer enn halvert.`, D`a) Omtrent 6 600 kr. b) Av 600 kr går 380 kr til renter i starten, så avdraget er 220 kr. Av 1 000 kr er avdraget 620 kr, nesten tre ganger så mye. Alt det ekstra går til avdrag.`),
      O(4, D`Se på regnskapet til Oskar. Han vil sette av 1 800 kr i måneden, slik han hadde planlagt. Foreslå to endringer i budsjettet, og begrunn hvorfor du valgte akkurat dem.`, D`Her er svarene ulike. Et godt svar ser at mat, strøm og fritid sprakk, og at «uforutsett» reddet måneden. For eksempel å sette mat til 6 000 kr, som er nærmere det han bruker, og kutte 800 kr andre steder. Et budsjett som alltid sprekker, er et ønske og ikke en plan.`),
      O(5, D`Minstebeløpet er 3 % av gjelda etter at renta på 1,9 % er lagt til. a) Vis at gjelda ganges med $1,019\cdot 0,97$ hver måned. b) Hvor mange måneder tar det å halvere gjelda? Prøv deg fram. c) Hvorfor blir du aldri helt ferdig uten et minste kronebeløp?`, D`a) Etter renta er gjelda $1,019G$. Du betaler 3 % og har 97 % igjen. b) Faktoren er 0,98843. $0,98843^{60}\approx 0,497$, så det tar omtrent 60 måneder, altså fem år. c) En eksponentiell modell med positiv faktor kommer nærmere og nærmere null, men når det aldri.`)
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Hva koster lånet egentlig?", ferd: ["m12p-laanevalg"], antall: [1, 1, 1, 1, 1], inn: [
      D`Annonsen med lydmikseren sa 990 kr i måneden. Den lille skriften sa resten: 24 måneder, og 490 kr i **etableringsgebyr**. Da er det bare å legge sammen.

      $$24\cdot 990+490=23\,760+490=24\,250$$

      Mikseren til 18 000 kr koster 24 250 kr. Prisen for å låne er 6 250 kr. Det er det første tallet du skal finne, hver gang.`,
      { regel: D`Du betaler til sammen = antall terminer · terminbeløp + gebyrer

        Lånet koster = det du betaler til sammen − det du lånte`, navn: "Hva lånet koster i kroner" },
      D`### Effektiv rente
      Kroner er ikke nok når lånene har ulik størrelse eller ulik lengde. Da trenger vi en pris *per krone per år*. Det er den **effektive renta**. Den tar med rentene, gebyrene og at rentene legges til flere ganger i året.`,
      { eks: D`Du låner 10 000 kr i ett år og betaler alt tilbake på slutten. Renta er 12 %, etableringsgebyret er 300 kr, og det er 45 kr i gebyr hver måned. Finn den effektive renta.`, los: [
        D`Renter: $10\,000\cdot 0,12=1\,200$ kr. Gebyrer: $300+45\cdot 12=840$ kr.`,
        D`Lånet koster $1\,200+840=2\,040$ kr.`,
        D`$\frac{2\,040}{10\,000}=0,204$. Den effektive renta er 20,4 %.`,
        D`Lånte du 100 000 kr med de samme gebyrene, ble den bare 12,84 %. Gebyrer rammer små lån hardest.`] },
      D`Når du betaler ned underveis, er det vanskeligere, for du skylder ikke hele beløpet hele tida. Et godt overslag får du slik: I snitt skylder du omtrent halvparten av det du lånte.`,
      { eks: D`Lag et overslag over den effektive renta på lydmikseren: 18 000 kr, to år, kostnad 6 250 kr.`, los: [
        D`Per år koster lånet $\frac{6\,250}{2}=3\,125$ kr.`,
        D`I snitt skylder de omtrent $\frac{18\,000}{2}=9\,000$ kr.`,
        D`$\frac{3\,125}{9\,000}\approx 0,35$. Den effektive renta er rundt 35 %.`,
        D`Et regneark som regner måned for måned, gir 36,1 %. Overslaget bommet med ett prosentpoeng, og det tok et halvt minutt.`] },
      D`Regnearket gjør det samme som i 3A, bare baklengs. Der kjente vi renta og prøvde oss fram til terminbeløpet. Her kjenner vi terminbeløpet og prøver oss fram til den renta som får restlånet til å bli null etter 24 måneder. Det er 2,6 % i måneden, og $1,026^{12}\approx 1,361$.

      ### Løpetida
      Lang **løpetid** gir lavere beløp hver måned, og derfor ser det billigere ut. Her er det samme annuitetslånet på 2 500 000 kr med 5,39 % rente:`,
      { tab: [["Løpetid", "Per måned", "Renter i alt"], ["20 år", "17 042 kr", "1 590 000 kr"], ["25 år", "15 188 kr", "2 057 000 kr"], ["30 år", "14 023 kr", "2 548 000 kr"]], t: "Fra 20 til 30 år sparer du 3 000 kr i måneden og betaler nesten en million mer." },
      D`Det betyr ikke at 30 år er feil. For mange er det forskjellen på å kunne kjøpe bolig og ikke. Men det er et valg med en pris, og den skal være regnet ut før du velger.

      ### Når renta endrer seg
      De fleste boliglån har **flytende rente**. Banken kan sette den opp. Et overslag er lett: Skylder du 2 500 000 kr og renta øker med 1 prosentpoeng, betaler du $2\,500\,000\cdot 0,01=25\,000$ kr mer i året, eller rundt 2 000 kr i måneden. Med **fast rente** er den låst noen år. Da er du trygg for økninger og går glipp av nedganger.`,
      { eks: D`Banken skal etter reglene ikke låne deg mer enn fem ganger årslønna di før skatt, og du må selv ha minst 10 % av prisen på boligen (regler fra 2025, kilde: Finanstilsynet). Thea tjener 480 000 kr, har ingen annen gjeld og har spart 300 000 kr. Hvor dyr bolig kan hun kjøpe?`, los: [
        D`Høyeste lån: $5\cdot 480\,000=2\,400\,000$ kr.`,
        D`Med egne penger: $2\,400\,000+300\,000=2\,700\,000$ kr.`,
        D`Er 300 000 kr nok egenkapital? $\frac{300\,000}{2\,700\,000}\approx 11\,\%$. Ja.`,
        D`Banken må også regne på om hun klarer lånet hvis renta stiger med 3 prosentpoeng. Taket er altså ikke det samme som det hun bør låne.`] },
      { feil: D`Lån A er best, for det har lavest månedsbeløp.`, rett: D`Månedsbeløpet sier bare om du har råd *denne* måneden. Spør: Hvor mange måneder? Hva blir summen? Hva er den effektive renta? Svarer annonsen bare på det første spørsmålet, er det en grunn til det.` },
      { gjor: D`Finn tre annonser for lån eller avbetaling, uten å søke eller oppgi noe om deg selv. Skriv ned beløp, løpetid, månedsbeløp, gebyrer og effektiv rente. En annonse som oppgir hva et lån koster, skal også oppgi den effektive renta. Regn ut hva hvert lån koster, og sjekk om overslaget med halve lånet treffer den oppgitte renta.`, navn: "Den lille skriften" }
    ], oppg: [
      O(1, D`«Lån 40 000 kr for 1 050 kr i måneden i fem år.» a) Hva betaler du til sammen? b) Hva koster lånet?`, D`a) $60\cdot 1\,050=63\,000$ kr b) 23 000 kr`),
      O(1, D`Du skylder 3 200 000 kr, og renta øker med 0,5 prosentpoeng. Hvor mye mer må du betale i året og i måneden?`, D`16 000 kr i året, omtrent 1 333 kr i måneden.`),
      O(2, D`Et lån på 5 000 kr i ett år har 15 % rente og 550 kr i gebyrer. Alt betales på slutten. Finn den effektive renta.`, D`$\frac{750+550}{5\,000}=0,26=26\,\%$.`),
      O(3, D`Lag et overslag over effektiv rente: Du låner 30 000 kr og betaler 1 150 kr i måneden i tre år.`, D`Du betaler $36\cdot 1\,150=41\,400$ kr, så lånet koster 11 400 kr, altså 3 800 kr i året. $\frac{3\,800}{15\,000}\approx 25\,\%$. (Et regneark gir 24,7 %.)`),
      O(3, D`Jonas får velge: A: 60 000 kr over 3 år, 2 060 kr i måneden. B: 60 000 kr over 6 år, 1 230 kr i måneden. Hva koster hvert av dem? Når kan B likevel være et fornuftig valg?`, D`A: 14 160 kr. B: 28 560 kr. B kan være fornuftig hvis han ikke klarer 2 060 kr i måneden uten å måtte bruke dyrere lån, eller hvis han får betale ekstra uten gebyr når han kan.`),
      O(4, D`En annonse for smålån sier: «Lån 3 000 kr i 30 dager. Bare 195 kr!» a) Hvor mange prosent er det for én måned? b) Hva blir den effektive årsrenta? c) Skriv annonsen om så den er ærlig.`, D`a) 6,5 % b) $1,065^{12}\approx 2,13$, altså 113 %. c) For eksempel: «Lån 3 000 kr i 30 dager. Du betaler 3 195 kr. Effektiv rente: 113 %.»`),
      O(4, D`Thea har et lån på 2 400 000 kr. Hun lurer på fast rente på 5,6 % i fem år i stedet for flytende på 5,4 %. Lag et regnestykke som viser hva hun betaler for tryggheten det første året, og hvor mye den flytende må stige for at fast skal ha vært best. Regn med at lånet er like stort hele tiden.`, D`$2\,400\,000\cdot 0,002=4\,800$ kr det første året. Stiger den flytende til mer enn 5,6 % i snitt over de fem årene, altså med mer enn 0,2 prosentpoeng, har fast rente vært billigst. Ingen vet det på forhånd, og det er det hun betaler for å slippe å gjette.`),
      O(5, D`Vis at for et lån på $L$ kr i ett år med rente $r$ % og faste gebyrer på $G$ kr, der alt betales på slutten, er den effektive renta $r+\frac{100G}{L}$ prosent. Hva sier formelen om små lån?`, D`Kostnaden er $\frac{r}{100}L+G$. Delt på $L$ og ganget med 100 gir det $r+\frac{100G}{L}$. Når $L$ er liten, blir det siste leddet stort. Når $L$ blir stor, nærmer den effektive renta seg den nominelle.`)
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Dommen, og test deg selv", km: "KM450 KM447", inn: [
      D`Torsdag 12. februar satt laget med fire måter å skaffe en lydmikser til 18 000 kr på. Nasrin hadde satt dem opp i en tabell.`,
      { tab: [["Måte", "Per måned", "Til sammen", "Effektiv rente"], ["Butikken, 24 mnd", "990 kr", "24 250 kr", "36 %"], ["Banken, 24 mnd", "892 kr", "22 316 kr", "25 %"], ["Kredittkort, 24 mnd", "941 kr", "22 582 kr", "25 %"], ["Spare i 12 mnd", "1 500 kr", "18 000 kr", "0 %"]], t: "Banken: 12 % nominell rente, 900 kr i etableringsgebyr og 45 kr per måned. Kredittkortet: 1,9 % rente i måneden." },
      { eks: D`Kontroller tallet for banken. Lånet er på 18 000 kr, terminbeløpet er 847,32 kr, og det kommer 45 kr i gebyr på hver av de 24 terminene.`, navn: "Påstand 3", los: [
        D`Per måned: $847,32+45=892,32$ kr.`,
        D`24 terminer: $24\cdot 892,32\approx 21\,416$ kr. Med etableringsgebyret: $21\,416+900=22\,316$ kr.`,
        D`Lånet koster $22\,316-18\,000=4\,316$ kr. Uten gebyrene ville det kostet 2 336 kr. Nesten halvparten av prisen er gebyrer.`,
        D`Overslag: $\frac{4\,316}{2}=2\,158$ kr i året av 9 000 kr gir 24 %. Det stemmer godt med 25 %.`] },
      D`«Så det dyreste er å betale litt om gangen», sa Jon Isak. «Men er det *alltid* dyrest, da?»

      Nasrin ristet på hodet. En av konkurrentene solgte den samme mikseren rentefritt: 12 betalinger på 1 500 kr, uten gebyr. Det blir 18 000 kr. Og siden prisene i samfunnet stiger litt, er de siste betalingene verdt mindre enn de første. Regnet i kroneverdi er det faktisk en anelse billigere enn å betale alt med en gang. Slike tilbud finnes, men de er sjeldne, og glipper én betaling, er det ofte ikke rentefritt lenger.`,
      { f: dom(3), t: "To ord ut, tre ord inn. «Alltid dyrest» ville også vært galt." },
      D`Ordet *alltid* er farlig i en påstand. For å vise at den er gal, er det nok å finne ett eneste unntak. For å vise at den er riktig, må du ha sjekket alt. Eldbjørg nikket sakte da Nasrin sa det, og så på koppen sin.

      De kjøpte en brukt mikser for 6 000 kr. Den ble betalt med støttemedlemmene: 60 stykker i januar og 65 i februar, à 49 kr, er 6 125 kr. Den bråkte litt på kanal 3. Ingen brukte kanal 3.`,
      { eks: D`Hvor mye sparte de på å kjøpe brukt med én gang i stedet for nytt på avbetaling, og hvor mange prosent er det?`, navn: "Den femte måten", los: [
        D`Nytt på avbetaling: 24 250 kr. Brukt: 6 000 kr.`,
        D`$24\,250-6\,000=18\,250$ kr.`,
        D`$\frac{18\,250}{24\,250}\approx 0,753$. De sparte 75 %.`,
        D`Den største besparelsen lå ikke i renta. Den lå i spørsmålet «må den være ny?». Det spørsmålet sto ikke i tabellen til Nasrin, og det er verdt å huske når du sammenligner tilbud: Tabellen viser bare det noen har skrevet inn i den.`] },
      D`Da episoden var klippet, skrev Jon Isak alle de fem måtene på tavla, med den effektive renta bak. Tarjei tok bilde av den. Han hadde fått en ny telefon i tankene.

      ### Test deg selv
      Oppgavene er blandet. Begynn med å spørre: Hva skylder jeg akkurat nå? Hva er renta *per termin*? Hva blir summen til slutt? De tre spørsmålene er nok til å begynne på alle oppgavene under. Husk også at svaret nesten alltid skal være i kroner eller prosent *per år*, og at et svar uten tidsenhet ikke er ferdig.`,
      { tab: [["Ord", "Betyr"], ["nominell rente", "renta uten gebyrer, slik den står i avtalen"], ["effektiv rente", "det lånet virkelig koster per år, med alt"], ["avdrag", "det som gjør lånet mindre"], ["løpetid", "hvor lenge du betaler"], ["egenkapital", "dine egne penger i et kjøp"]], t: "Ordene som skiller en god annonse fra et godt lån." }
    ], oppg: [
      O(1, D`Et lån på 90 000 kr har 8 % rente og én termin i året. Du betaler 25 000 kr. Hvor mye er renter, hvor mye er avdrag, og hva er restlånet?`, D`7 200 kr i renter, 17 800 kr i avdrag og 72 200 kr i restlån.`),
      O(1, D`Hva er månedsrenta når årsrenta er 5,4 %, og hva er rentene for én måned på 1 000 000 kr?`, D`0,45 % og 4 500 kr.`),
      O(2, D`En sofa koster 14 000 kr. Du kan betale 690 kr i måneden i 24 måneder pluss 395 kr i gebyr. Hvor mye dyrere blir den, i kroner og prosent?`, D`$24\cdot 690+395=16\,955$ kr. Den blir 2 955 kr dyrere, altså 21 %.`),
      O(2, D`Du har 15 000 kr på en konto med 3 % rente og skylder 15 000 kr på et kredittkort med 1,9 % rente i måneden. Hva lønner seg: å la det være slik i ett år, eller å bruke sparepengene til å betale gjelda?`, D`Å betale gjelda. Du går glipp av 450 kr i renter på kontoen, men slipper $15\,000\cdot 0,253\approx 3\,800$ kr i renter på kortet.`),
      O(3, D`Et serielån på 480 000 kr har 48 månedlige terminer og 7,2 % årsrente. Finn det første, det andre og det siste terminbeløpet.`, D`Avdrag 10 000 kr, månedsrente 0,6 %. Første: $10\,000+2\,880=12\,880$ kr. Andre: $10\,000+2\,820=12\,820$ kr. Siste: $10\,000+60=10\,060$ kr.`),
      O(3, D`Gjelda på et kredittkort er 9 000 kr med 2 % rente i måneden. Du betaler 150 kr hver måned. Hva skylder du etter ett år? Hva sier det om beløpet?`, D`Rentene er 180 kr den første måneden, mer enn du betaler. Etter 12 måneder: omtrent 9 402 kr. Beløpet er for lavt, så gjelda vokser.`),
      O(4, D`Rett påstanden med så få ord som mulig, og vis med tall: «Det lønner seg å forlenge lånet fra 20 til 30 år, for da sparer du 3 000 kr i måneden.» Bruk tabellen i 3C.`, D`For eksempel: «Det koster 958 000 kr å forlenge lånet fra 20 til 30 år, men da betaler du 3 000 kr mindre i måneden.» Tallet er forskjellen på 2 548 000 og 1 590 000 kr.`),
      O(4, D`En venn har 30 000 kr i kredittkortgjeld og betaler minstebeløpet. Skriv en kort, vennlig melding med ett regnestykke og ett råd om hvor det er hjelp å få.`, D`For eksempel: «Med 1,9 % i måneden er 570 kr av det du betaler først bare renter. Klarer du 1 500 kr i måneden, er du ferdig på litt over to år. NAV har gratis gjeldsrådgivning på 55 55 33 39, og de har taushetsplikt.»`),
      O(5, D`Du låner 24 000 kr og betaler 2 160 kr i måneden i ett år. a) Hva koster lånet? b) Lag et overslag over den effektive renta. c) Prøv deg fram med kalkulator eller regneark til månedsrenta. Begynn med 1,2 %. d) Hvor godt var overslaget?`, D`a) $12\cdot 2\,160-24\,000=1\,920$ kr. b) $\frac{1\,920}{12\,000}=16\,\%$. c) Omtrent 1,2 % i måneden: Restlånet etter 12 terminer er da omtrent null. $1,012^{12}\approx 1,154$, altså 15,4 %. d) Det bommet med under ett prosentpoeng.`)
    ] }
  ],
  sam: [
    D`**Termin** = avdrag + renter. Rentene regnes av restlånet.`,
    D`**Serielån:** likt avdrag, synkende terminbeløp. **Annuitetslån:** likt terminbeløp, litt mer i renter.`,
    D`**Kredittkort:** Månedsrenta gjentar seg. $1,019^{12}\approx 1,253$, altså 25,3 % i året.`,
    D`**Minstebeløpet** går mest til renter. Betaler du bare det, tar det mange år.`,
    D`**Sammenlign lån** med effektiv rente og summen du betaler, ikke med månedsbeløpet.`,
    D`**Overslag:** Kostnad per år delt på halve lånet.`,
    D`**Hjelp:** Økonomi- og gjeldsrådgivning i NAV, 55 55 33 39.`],
  samf: svg(500, 172, [["Hvor mye i måneden?", "Det står i annonsen.", "graa"], ["Hvor mange måneder?", "Gang, og legg til gebyrene.", "bla"], ["Hva koster det per år?", "Se på den effektive renta.", "gronn"]].map(([a, b, f], i) => R(8, 6 + i * 56, 484, 48, f, { o: .18, r: 4 }) + F.tx(24, 36 + i * 56, `${i + 1}. ${a}`, { s: 17.5, a: "start" }) + F.tx(480, 36 + i * 56, b, { s: 15.5, a: "end", v: 500 })).join(""), "Tre spørsmål til et lån: Hvor mye i måneden? Hvor mange måneder? Hva koster det per år?", 560) }
]];
}
