/* Matematikk S2, kapittel 2: Nåverdi, sparing og lån. Hjelperne ligger i matte-s2.js. Rentene er fra SSB (oktober 2026) og Norges Bank (desember 2026) */
{
const { D, kap, n1, tx, inni, graf, kode, abc, svar, UTEN, MED, tabell, tidslinje, stolper } = BOKER["matte-s2"].hj;
// Terminbeløp delt i renter (oransje, øverst) og avdrag (blått): l = [[renter, avdrag], …]
const terminer = (l, { topp, b = 420, h = 200, steg = 1, navn = "termin", sats = 1000, des = 0, tekst = "" } = {}) => {
  const M = topp || Math.max(...l.map(q => q[0] + q[1])) * 1.08, w = (b - 66) / l.length, Y = v => h - 34 - v / M * (h - 62); let s = "";
  for (let v = 0; v <= M; v += sats) s += F.linje(48, Y(v), b - 12, Y(v), { b: .8, f: "graa" }) + F.tx(42, Y(v) + 5, tall(v), { s: 13.5, a: "end", v: 600 });
  l.forEach(([r, a], i) => { const x = 52 + i * w; s += `<rect x="${n1(x)}" y="${n1(Y(a))}" width="${n1(w * .8)}" height="${n1(Y(0) - Y(a))}" fill="${FARGE.bla}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="1"/><rect x="${n1(x)}" y="${n1(Y(a + r))}" width="${n1(w * .8)}" height="${n1(Y(a) - Y(a + r))}" fill="${FARGE.oransje}" fill-opacity=".75" stroke="${FARGE.ink}" stroke-width="1"/>`; if ((i + 1) % steg === 0 || i === 0) s += F.tx(x + w * .4, h - 14, String(i + 1), { s: 14, v: 600 }); });
  return F.svg(b, h, s + F.linje(46, h - 34, b - 6, h - 34, { b: 2 }) + F.tx(b - 8, h - 14, navn, { s: 14, a: "end" }) + tx(50, 17, tekst, { s: 15.5, a: "start" }), { alt: "Terminbeløpene delt i renter og avdrag", maks: b * 1.15 });
};
const annu = (L, r, n) => { const T = L * r / (1 - (1 + r) ** -n); let g = L; return Array.from({ length: n }, () => { const i = g * r, a = T - i; g -= a; return [i, a]; }); }, serie = (L, r, n) => Array.from({ length: n }, (_, i) => [(L - i * L / n) * r, L / n]);
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 2 */
{ navn: "Nåverdi, sparing og lån", laer: [
    "Regne ut hva en framtidig betaling er verdt i dag, og sammenligne betalinger på ulike tidspunkter",
    "Finne hvor mye du har på konto når du sparer et fast beløp",
    "Utlede formelen for terminbeløpet i et annuitetslån, og sammenligne med serielån",
    "Regne ut et lån måned for måned, med de avrundingene en bank bruker",
    "Lese og lage et program som finner nedbetalingstiden"],
  inn: [
    D`Trykkeriet svarte på e-posten samme dag. De kunne trykke lokk, brett og brikker, stanse, pakke og lime. Det kostet 64 000 kroner å stille inn maskinene, og det måtte betales på forhånd, enten det ble én eske eller tusen.

    «Det har vi», sa Kasim. På kontoen sto det omtrent 96 000 kroner.

    «Vi har det i dag», sa Ylva. Sist vinter var den nede i 43 500. I sommer skrev de en ny avtale om det, og den henger bak disken: «Kommer kontoen under 57 000 kr, setter vi oss ned samme kveld.» 64 000 fra 96 000 er 32 000. De ville måttet sette seg ned før maskinene var stilt inn.

    Så hun ringte banken. Kunderådgiveren var hyggelig og ville vite tre ting: hvor mye, hvor lenge og hvorfor et brettspill. Ylva hadde svar på de to første.`,
  ],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Hva er penger verdt når de kommer senere?", ferd: ["m13-naverdi"], antall: [1, 1, 0, 1, 1], inn: [
      D`En samler vil kjøpe kafeens eneste førsteutgave av et gammelt handelsspill. Han byr 25 000 kroner i dag eller 26 000 om nøyaktig ett år. Kasim vil ha 26 000, for det er mer. Ylva spør hva de ville hatt om ett år hvis de tok 25 000 nå. Med pengene i banken til 3,19 prosent rente blir det $25\,000\cdot 1,0319\approx 25\,798$ kroner. Da er det omtrent 200 kroner bedre å vente. Men kafeen har også et gammelt lån med omtrent 6 prosent rente. Betaler de ned på det, sparer de $25\,000\cdot 0,06=1500$ kroner. Da er det best å få pengene nå.

      Beløp på ulike tidspunkter kan ikke sammenlignes direkte. De må flyttes til *samme tidspunkt* først. Framover i tid ganger vi med vekstfaktoren $1+r$ én gang per år. Bakover *deler* vi på den.`,
      { regel: D`**Nåverdien** av et beløp $B$ som betales om $t$ år, er

        $$N=\frac{B}{(1+r)^t}$$

        der $r$ er renten per år.`, navn: "Nåverdi" },
      D`Nåverdien er det du måtte ha satt inn i dag for å ha $B$ om $t$ år. Med 3,19 prosent er 26 000 kroner om ett år verdt $\frac{26\,000}{1,0319}\approx 25\,196$ i dag. Med 6 prosent er det verdt 24 528. Beløpet er det samme, men nåverdien er ulik, for renten sier hva *du* ellers kunne brukt pengene til. Den kalles derfor ofte **kalkulasjonsrenten**. Valget av den er en vurdering, ikke en utregning.

      Hvilke renter finnes det? Slik så noen av dem ut høsten 2026:`,
      { tab: [["Rente i oktober 2026", "Per år"], ["Innskudd uten binding, husholdninger", "2,90 %"], ["Alle innskudd fra husholdninger", "3,19 %"], ["Boligsparing for ungdom (BSU)", "5,61 %"], ["Nye boliglån med flytende rente", "5,39 %"], ["Nye nedbetalingslån til bedrifter", "6,50 %"]], t: "Gjennomsnittlige renter. Kilde: Statistisk sentralbyrå, tabell 11018, 10748 og 10729. Styringsrenten til Norges Bank var 4,5 prosent i desember 2026." },
      D`### Mange betalinger
      Skal du sammenligne en utgift i dag med flere innbetalinger senere, regner du ut nåverdien av hver betaling og legger dem sammen. Er betalingene like store, blir det en geometrisk rekke.`,
      { eks: "En ny oppvaskmaskin til kafeen koster 60 000 kroner. Den sparer 16 000 kroner i året i fem år, og vi regner som om sparingen kommer ved slutten av hvert år. Lønner den seg når kalkulasjonsrenten er 6 prosent?", navn: "Oppvaskmaskinen", los: [
        D`Nåverdien av det de sparer, er $\frac{16\,000}{1,06}+\frac{16\,000}{1,06^2}+\ldots+\frac{16\,000}{1,06^5}$.`,
        D`Rekken er geometrisk med $a_1=\frac{16\,000}{1,06}$, kvotient $\frac{1}{1,06}$ og fem ledd. Lest baklengs er første ledd $\frac{16\,000}{1,06^5}$ og kvotienten 1,06, og da slipper vi brøken i nevneren: $\frac{16\,000}{1,06^5}\cdot\frac{1,06^5-1}{0,06}\approx 67\,398$ kr.`,
        D`Trekker vi fra prisen, får vi $67\,398-60\,000=7398$ kroner. Investeringen har **positiv nåverdi**, så den lønner seg.`,
        D`Uten rente ser det bedre ut: $5\cdot 16\,000-60\,000=20\,000$. Forskjellen er det pengene ellers kunne gjort på fem år.`] },
      { f: tidslinje([[0, "−60 000", -60, "rod"], [1, "16 000", 16], [2, "16 000", 16], [3, "16 000", 16], [4, "16 000", 16], [5, "16 000", 16]], { til: 5, topp: 62, h: 210 }), t: D`Tegn alltid en tidslinje. Verdiene i dag av de fem grønne er 15 094, 14 240, 13 434, 12 673 og 11 956 kroner.` },
      { f: graf({ x: [0, 16], y: [-8, 22], steg: 5, stegY: 5, h: 220, b: 400, xnavn: "rente i %", ynavn: "", f: [{ f: x => (x < .01 ? 80 : 16 * (1 - (1 + x / 100) ** -5) / (x / 100)) - 60, farge: "bla" }], punkt: [{ x: 6, y: 7.4, farge: "oransje" }, { x: 10.42, y: 0, farge: "rod" }] }, M => tx(M.X(6.4), M.Y(9.3), "7,4", { s: 15.5, f: "oransje", a: "start" }) + tx(M.X(10.7), M.Y(2), "10,4 %", { s: 15.5, f: "rod", a: "start" })), t: "Nåverdien av oppvaskmaskinen i tusen kroner. Er renten over 10,4 prosent, lønner den seg ikke." },
      D`Nullpunktet, 10,4 prosent, kalles **internrenten** til investeringen. Den lar seg ikke finne med vanlig algebra. I kapittel 5 lærer du to metoder som klarer det.

      ### Sparing
      Når du sparer, ganger du framover i stedet for å dele bakover. Setter du inn det samme beløpet hvert år, har det siste innskuddet ikke rukket å få renter, det nest siste har fått renter én gang, og det første $n-1$ ganger.`,
      { regel: D`Setter du inn $K$ kroner per termin med rente $r$, har du rett etter innskudd nummer $n$

        $$S_n=K\cdot\frac{(1+r)^n-1}{r}$$

        Spør noen etter beløpet *én termin senere*, må du gange med $1+r$ en gang til.`, navn: "Sparing med faste beløp" },
      { eks: "Du setter inn 27 500 kroner i BSU, det meste som er tillatt på ett år, i starten av januar fem år på rad. Renten er 5,61 prosent hele tiden. Hvor mye står på kontoen rett etter det femte innskuddet, og hvor mye ett år senere?", navn: "Fem år med boligsparing", los: [
        D`Rett etter det femte: $27\,500\cdot\frac{1,0561^5-1}{0,0561}\approx 153\,818$ kr.`,
        D`Ett år senere har alt vokst med 5,61 prosent: $153\,818\cdot 1,0561\approx 162\,447$ kr.`,
        D`Selv satte du inn 137 500 kroner. Med den vanlige innskuddsrenten på 3,19 prosent ville det stått 146 557 etter det femte.`,
        D`Den som betaler nok skatt og ikke eier bolig, får i tillegg 10 prosent av innskuddet i lavere skatt, 2750 kroner i året. Det gir på en måte 10 prosent avkastning den første dagen. (Regler for 2026 fra Skatteetaten. Til sammen kan du sette inn 300 000 kroner.)`] },
      { feil: D`«Renten er 3 prosent i året, altså $\frac{3}{12}=0,25$ prosent i måneden.»`, rett: D`Det kommer an på hva banken mener. Er 3 prosent den *effektive* renten, er månedsfaktoren $1,03^{1/12}\approx 1,00247$. Er den *nominell*, legges $0,25$ prosent til hver måned, og etter ett år har du $1,0025^{12}\approx 1,0304$. Lån oppgis med nominell rente, men banken skal også opplyse om den effektive.` },
      D`### Betalinger for alltid
      Hva må du ha i dag for å dele ut et stipend på 10 000 kroner hvert år, for alltid? Med 4 prosent rente er svaret en uendelig rekke med første ledd $\frac{10\,000}{1,04}$ og kvotient $\frac{1}{1,04}$, og summen blir $\frac{10\,000}{0,04}=250\,000$ kroner. Det går an å se det uten rekker: 4 prosent av 250 000 er 10 000. Deler du bare ut rentene, varer fondet evig. De 20 første årene står for 135 903 av de 250 000. Resten av evigheten er verdt mindre enn det.

      Modellen gjør én stor forenkling: Renten er den samme hele tiden, og ingen bruker opp kapitalen. Bruk nåverdi til å *sammenligne* valg, ikke til å spå.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Du skal ha 1210 kroner om to år, og renten er 10 prosent. Hva er nåverdien?`, svar: D`$\frac{1210}{1,1^2}=\frac{1210}{1,21}=1000$ kr` },
      { grad: 2, sp: MED + D`Du skal betale 40 000 kroner om seks år. Hvor mye må du sette av i dag når renten er 4 prosent?`, svar: D`$\frac{40\,000}{1,04^6}\approx 31\,613$ kr` },
      { grad: 3, sp: "Et abonnement koster 900 kroner i året i tre år, betalt i begynnelsen av hvert år. Du kan også betale 2500 kroner på forhånd for alle tre. Hva lønner seg med 5 prosent kalkulasjonsrente?", svar: D`Nåverdien av å betale hvert år er $900+\frac{900}{1,05}+\frac{900}{1,05^2}\approx 2573$ kr. Forhåndsbetaling er 73 kr billigere.` },
      { grad: 4, sp: MED + abc("Et solcelleanlegg koster 90 000 kroner og sparer 11 000 kroner i året i tolv år.", "Er nåverdien positiv med 5 prosent kalkulasjonsrente?", "Er den positiv med 7 prosent?", "Selgeren skriver at anlegget «går i pluss med 42 000 kroner». Hva har selgeren regnet, og hva mangler?"), svar: svar(D`Ja: $97\,496-90\,000=7496$ kr.`, D`Nei: $87\,370-90\,000=-2630$ kr.`, D`$12\cdot 11\,000-90\,000=42\,000$. Selgeren har lagt sammen beløp fra tolv ulike år uten å ta hensyn til renten.`) },
      { grad: 5, sp: D`Et fond skal betale ut $B$ kroner om ett år, og utbetalingen skal øke med $p$ prosent hvert år for alltid. Renten er $r$, og $g=\frac{p}{100}$. Vis at fondet må være på $\frac{B}{r-g}$ kroner. Når finnes det ikke noe svar?`, svar: D`Nåverdien er $\frac{B}{1+r}+\frac{B(1+g)}{(1+r)^2}+\ldots$, en geometrisk rekke med kvotient $\frac{1+g}{1+r}$. Summen er $\frac{B}{1+r}:\left(1-\frac{1+g}{1+r}\right)=\frac{B}{r-g}$. Er $g\geq r$, er kvotienten minst 1, og rekken divergerer. Da kan ikke noe fond være stort nok.` }
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Annuitetslån og serielån", ferd: ["m13-laan"], antall: [1, 2, 2, 1, 1], inn: [
      D`Banken sa ja til 100 000 kroner over to år, med 0,6 prosent rente per måned. Ylva spurte hva det ble i måneden. «Det kommer an på hvordan dere vil ha det», sa rådgiveren.

      Hver betaling på et lån kalles et **terminbeløp** og består av to deler. **Rentene** er prisen for å låne og regnes av det du skylder akkurat da, **restgjelden** (også kalt restlånet). **Avdraget** er resten, og bare avdraget gjør lånet mindre. Etter den første måneden er rentene $0,006\cdot 100\,000=600$ kroner uansett lånetype. Forskjellen ligger i avdraget.

      - I et **serielån** er *avdraget* likt hver gang. Da faller rentene like mye hver gang, og terminbeløpet blir mindre og mindre.
      - I et **annuitetslån** er *terminbeløpet* likt hver gang. Da er avdraget lite i starten og stort til slutt.`,
      { rad: [{ f: terminer(serie(100000, .006, 24), { topp: 5200, b: 330, steg: 6, tekst: "Serielån", navn: "" }), t: "Avdragene (blått) er like store." }, { f: terminer(annu(100000, .006, 24), { topp: 5200, b: 330, steg: 6, tekst: "Annuitetslån", navn: "" }), t: "Terminbeløpene er like store." }] },
      D`### Serielånet er en aritmetisk rekke
      Avdraget er $\frac{100\,000}{24}\approx 4166,67$ kroner. Rentene starter på 600 og faller med $0,006\cdot 4166,67=25$ kroner hver måned. Den siste måneden er de bare 25. Summen av rentene er en aritmetisk rekke:

      $$\frac{24\cdot(600+25)}{2}=7500$$

      Det første terminbeløpet er 4766,67 kroner og det siste 4191,67.

      ### Annuitetslånet er en geometrisk rekke
      Her er den bærende ideen at banken gir fra seg 100 000 kroner i dag og får igjen 24 like store beløp senere. Handelen er rettferdig når de 24 beløpene *til sammen* har nåverdien 100 000. Kaller vi lånet $L$, terminbeløpet $T$, renten per termin $r$ og antallet $n$, er

      $$L=\frac{T}{1+r}+\frac{T}{(1+r)^2}+\ldots+\frac{T}{(1+r)^n}$$

      Første ledd er $\frac{T}{1+r}$ og kvotienten $\frac{1}{1+r}$. Vi setter inn i sumformelen og forkorter:

      $$L=\frac{T}{1+r}\cdot\frac{1-(1+r)^{-n}}{1-\frac{1}{1+r}}$$

      $$L=T\cdot\frac{1-(1+r)^{-n}}{r}$$

      Den siste overgangen virker fordi $(1+r)\left(1-\frac{1}{1+r}\right)=1+r-1=r$. Nå er det bare å løse for $T$.`,
      { regel: D`Et **annuitetslån** på $L$ kroner med rente $r$ per termin og $n$ terminer har terminbeløpet

        $$T=\frac{L\cdot r}{1-(1+r)^{-n}}$$

        Den første betalingen skjer én termin etter at lånet er utbetalt.`, navn: "Terminbeløp" },
      { eks: "Finn terminbeløpet når Siste brikke låner 100 000 kroner til 0,6 prosent per måned i 24 måneder. Hvor mye koster lånet?", navn: "Lånet til spillet", los: [
        D`$T=\frac{100\,000\cdot 0,006}{1-1,006^{-24}}\approx 4486,33$ kr per måned`,
        D`Til sammen betaler de $24\cdot 4486,33=107\,671,92$ kroner. Lånet koster altså omtrent 7672 kroner i renter.`,
        D`Serielånet koster 7500, altså 172 kroner mindre. Til gjengjeld må de betale 280 kroner mer den første måneden.`,
        D`Ylva velger annuitetslånet. 172 kroner er prisen for å vite nøyaktig hva som går ut hver måned.`] },
      D`Hvorfor er serielånet alltid billigst når alt annet er likt? Fordi gjelden blir mindre raskere i starten, og renter regnes av gjelden. Legg også merke til hva løpetiden gjør. Over 36 måneder synker terminbeløpet til 3096,86 kroner, men rentene øker til 11 487. Lavere månedsbeløp er ikke det samme som billigere lån.`,
      { eks: "Et par låner 2,4 millioner kroner til bolig over 30 år som annuitetslån med månedlige terminer. Renten er 5,39 prosent per år, gjennomsnittet for nye boliglån med flytende rente i oktober 2026. Hva er terminbeløpet, og hva skjer hvis renten øker med ett prosentpoeng?", navn: "Et boliglån", los: [
        D`Renten er nominell, så per måned er $r=\frac{0,0539}{12}\approx 0,0044917$. Antall terminer er $n=360$.`,
        D`$T=\frac{2\,400\,000\cdot r}{1-(1+r)^{-360}}\approx 13\,462$ kr`,
        D`Den første måneden er rentene 10 780 kroner og avdraget bare 2682. Til sammen betaler de omtrent 4,85 millioner, mer enn dobbelt så mye som de lånte.`,
        D`Med 6,39 prosent blir terminbeløpet 14 996 kroner. Ett prosentpoeng koster omtrent **1500 kroner** i måneden. Det er derfor nyheten om en rentebeslutning får egen sending.`] },
      D`Rentene på et boliglån gir lavere skatt, og kronene om 30 år er sannsynligvis mindre verdt enn i dag. Regnestykket over tar ikke med noe av det. Det svarer bare på hvor mange kroner som skifter eier.`,
      { eks: "Du klarer å betale 5000 kroner i måneden i 25 år. Hvor mye kan du låne når renten er 0,45 prosent per måned?", navn: "Baklengs: Hvor mye kan jeg låne?", los: [
        D`Lånet er nåverdien av terminbeløpene: $L=T\cdot\frac{1-(1+r)^{-n}}{r}$ med $n=25\cdot 12=300$.`,
        D`$L=5000\cdot\frac{1-1,0045^{-300}}{0,0045}\approx 822\,193$ kr`,
        D`Du betaler til sammen 1,5 millioner. Nesten halvparten er renter.`] },
      { feil: "«Lånet er på 100 000 med 0,6 prosent i 24 måneder, så rentene er 0,006 · 100 000 · 24 = 14 400 kroner.»", rett: "Da betaler du renter av penger du allerede har betalt tilbake. Renter regnes bare av restgjelden. Siden den i snitt er omtrent halvparten av lånet, er det riktige svaret nær halvparten av 14 400. Bruk det som en rask kontroll." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Et serielån er på 60 000 kroner over fem år med én termin i året og 8 prosent rente. Hvor stort er avdraget, og hvor mye skal betales det første året?`, svar: D`Avdraget er 12 000 kr og rentene 4800 kr, så første terminbeløp er 16 800 kr.` },
      { grad: 2, sp: UTEN + "Regn ut hvor mye serielånet i oppgaven over koster i renter til sammen.", svar: D`Rentene faller med $0,08\cdot 12\,000=960$ kr per år, fra 4800 til 960. Summen er $\frac{5\cdot(4800+960)}{2}=14\,400$ kr.` },
      { grad: 2, sp: MED + D`Finn terminbeløpet når de samme 60 000 kronene er et annuitetslån. Hvor mye dyrere er det?`, svar: D`$T=\frac{60\,000\cdot 0,08}{1-1,08^{-5}}\approx 15\,027$ kr. Rentene er $5T-60\,000\approx 15\,137$ kr, altså 737 kr mer.` },
      { grad: 4, sp: MED + abc("En bil finansieres med et annuitetslån på 180 000 kroner i 60 måneder med 0,55 prosent rente per måned.", "Finn terminbeløpet.", "Hva er restgjelden etter 36 måneder? Bruk at den er nåverdien av de terminene som gjenstår.", "Bilen er da verdt 95 000 kroner. Hvor mye har eieren igjen hvis hun selger bilen og betaler ut lånet?"), svar: svar(D`$T\approx 3530,34$ kr`, D`$3530,34\cdot\frac{1-1,0055^{-24}}{0,0055}\approx 79\,171$ kr`, D`Omtrent 15 829 kr`) },
      { grad: 5, sp: D`Vis at avdragene i et annuitetslån danner en geometrisk følge, og finn kvotienten.`, svar: D`La gjelden før termin $m$ være $G_m$ og avdraget $a_m=T-rG_m$. Da er $G_{m+1}=G_m-a_m$, og $a_{m+1}=T-r(G_m-a_m)=a_m+r\,a_m=(1+r)a_m$. Kvotienten er $1+r$.` }
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Måned for måned", ferd: ["m13-nedbetaling"], antall: [0, 2, 0, 0, 1], inn: [
      D`Formelen for terminbeløpet er elegant, men den krever at ingenting forandrer seg. I virkeligheten endrer banken renten, noen betaler ekstra i mars, og en fryser går i stykker. Da er det tryggere å regne slik banken selv gjør: én termin om gangen.

      Oppskriften har tre linjer. Rentene er renten ganger restgjelden. Avdraget er terminbeløpet minus rentene. Den nye restgjelden er den gamle minus avdraget. Kaller vi restgjelden etter $n$ terminer $G_n$, kan alt samles i én rekursiv formel:`,
      { regel: D`$$G_{n+1}=(1+r)\cdot G_n-T$$

        Først vokser gjelden med renten, så trekkes betalingen fra. Rekkefølgen er viktig.`, navn: "Restgjelden, én termin om gangen" },
      D`Dette er formelen fra 1E, «prosent og fast tillegg», med $k=1+r$ og et tillegg som er negativt. Likevekten er $\frac{T}{r}$. Skylder du nøyaktig så mye, går hele betalingen til renter, og gjelden står stille. Skylder du mindre, synker den, og stadig raskere. Skylder du mer, *vokser* den, enda du betaler hver måned.

      ### Avrunding til hele øre
      Banken kan ikke kreve inn tideler av øre. Rentene rundes av til hele øre for hver termin, og terminbeløpet er rundet av en gang for alle. De små feilene samler seg opp og må tas igjen et sted. Det skjer i den **siste terminen**, som derfor nesten alltid er litt annerledes enn de andre. Slik blir lånet til Siste brikke:`,
      { tab: [["Termin", "Renter", "Avdrag", "Restgjeld"], ["1", "600,00", "3886,33", "96 113,67"], ["2", "576,68", "3909,65", "92 204,02"], ["3", "553,22", "3933,11", "88 270,91"], ["…", "…", "…", "…"], ["12", "335,67", "4150,66", "51 793,86"], ["…", "…", "…", "…"], ["23", "53,36", "4432,97", "4459,58"], ["24", "26,76", "4459,58", "0,00"]], t: D`Nedbetalingsplan med terminbeløpet 4486,33 kroner. Den siste betalingen er $26,76+4459,58=4486,34$, ett øre mer enn de andre.` },
      D`Halvveis i tiden, etter 12 måneder, skylder de 51 794 kroner. Det er *mer* enn halvparten av lånet. Slik er det alltid i et annuitetslån, fordi avdragene vokser. Noen banker regner i tillegg rentene etter det faktiske antallet dager i måneden, så februar blir litt billigere enn mars. Da avviker planen med noen kroner, men ikke mer.`,
      { f: graf({ x: [0, 31], y: [0, 2.7], steg: 5, stegY: .5, h: 240, b: 400, xnavn: "år", ynavn: "mill. kr", f: [{ f: x => { const r = .0539 / 12, n = x * 12; return 2.4 * (1 + r) ** n - .01346176 * ((1 + r) ** n - 1) / r; }, fra: 0, til: 30, farge: "bla", navn: "annuitet", navnX: 19, ved: 1 }, { f: x => 2.4 - .08 * x, fra: 0, til: 30, farge: "oransje", stiplet: true, navn: "serie", navnX: 12, ved: -1 }], punkt: [{ x: 15, y: 1.659, farge: "rod" }] }), t: "Restgjelden på boliglånet fra 2B. Etter 15 av 30 år skylder paret fortsatt 1,66 av 2,4 millioner med annuitetslån." },
      D`### Hvor lang tid tar det?
      Kafeen har et gammelt lån også. Der skylder de 215 536,55 kroner, renten er 0,5 prosent per måned, og de betaler 4000 kroner i måneden. Når er de ferdige? Nå er terminbeløpet kjent og antallet ukjent. Det er en oppgave for en while-løkke:`,
      { f: kode(["gjeld = 215536.55", "termin = 4000", "n = 0", "renter = 0", "while gjeld > 0:", "    rente = round(gjeld * 0.005, 2)", "    betaling = min(termin, gjeld + rente)", "    gjeld = round(gjeld + rente - betaling, 2)", "    renter = renter + rente", "    n = n + 1", "print(n, round(betaling, 2), round(renter, 2))"], { ut: ["63 3761.88 36225.33"] }), t: "Linje 6 runder av til hele øre slik banken gjør. Linje 7 sørger for at den siste betalingen ikke blir større enn det de skylder." },
      { eks: "Finn nedbetalingstiden for det gamle lånet uten program.", navn: "Den samme tiden med logaritmer", los: [
        D`Lånet er nåverdien av terminene: $215\,536,55=4000\cdot\frac{1-1,005^{-n}}{0,005}$.`,
        D`Vi deler på 4000 og ganger med 0,005: $1-1,005^{-n}\approx 0,26942$, så $1,005^{-n}\approx 0,73058$.`,
        D`$n=-\frac{\ln 0,73058}{\ln 1,005}\approx 62,9$`,
        D`Det blir 62 hele terminer og én litt mindre, altså 63 måneder. Programmet sier det samme, og i tillegg at den siste betalingen er 3761,88 kroner.`] },
      D`### Når betalingen er for liten
      Rentene den første måneden er $0,005\cdot 215\,536,55\approx 1078$ kroner. Betaler de mindre enn det, blir de aldri ferdige, og løkka stopper aldri. Med 1500 kroner i måneden tar det over 21 år, med 2000 tar det 13 år, og med 4000 drøyt 5. Forholdet er ikke lineært. En dobling fra 2000 til 4000 gjør tiden kortere enn halvparten, fordi *hele* økningen går til avdrag.`,
      { eks: "Noen skylder 20 000 kroner på et kredittkort med 1,8 prosent rente per måned. Avtalen sier at de minst må betale 3 prosent av gjelden, og aldri under 250 kroner. Hva skjer hvis de bare betaler minstebeløpet? Hva om de betaler 1000 kroner hver måned?", navn: "Minstebeløpet", los: [
        D`Så lenge 3 prosent er mer enn 250 kroner, blir gjelden ganget med $1,018\cdot 0,97\approx 0,9875$ hver måned. Den synker med bare 1,25 prosent.`,
        D`Et program som regner måned for måned, gir **121 måneder**, altså ti år, og 41 246 kroner i samlet betaling.`,
        D`Med 1000 kroner i måneden er de ferdige etter **26 måneder** og har betalt 25 016 kroner.`,
        D`1,8 prosent i måneden høres lite ut. Det er $1,018^{12}-1\approx 23,9$ prosent i året. Regn alltid om til år før du sammenligner.`] },
      { feil: D`$G_{n+1}=1,006\cdot(G_n-T)$`, rett: D`Da trekkes betalingen fra *før* renten er lagt til, som om du betalte den dagen måneden begynte. Lån betales etterskuddsvis: renter først, så betaling. Med feil rekkefølge blir lånet for billig.` },
      D`### Ekstra betaling
      Paret med boliglånet betaler 13 462 kroner i måneden. Hva om de legger på 1500? Etter formelen må alt regnes på nytt. I programmet endrer du ett tall. Svaret er 285 terminer i stedet for 360, og de samlede rentene faller fra 2,45 til 1,86 millioner kroner. En ekstra tusenlapp tidlig er verdt mer enn en sent, for den slipper renter i alle årene som kommer etter.

      Husk hva formelen fortsatt er best til. Vil du *forstå* hvorfor halvparten av tiden ikke betaler ned halvparten av gjelden, hjelper det lite å se på 360 linjer utskrift. Da er det formen på kurven som forklarer det.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Du skylder 10 000 kroner, renten er 2 prosent per måned, og du betaler 1200 kroner ved slutten av måneden. Hvor mye går til renter og avdrag, og hva skylder du etterpå?`, svar: "Renter 200 kr, avdrag 1000 kr, restgjeld 9000 kr." },
      { grad: 2, sp: MED + D`En gjeld på 12 000 kroner har 1,5 prosent rente per måned, og det betales 1000 kroner hver måned. Sett opp den rekursive formelen, og finn restgjelden etter tre måneder.`, svar: D`$G_{n+1}=1,015\,G_n-1000$ gir 11 180,00, så 10 347,70 og så 9502,92 kr (avrundet til øre).` },
      { grad: 3, bred: true, sp: "Programmet skal skrive ut restgjelden etter hvert år, men det skriver ut hver måned. Hvor er feilen, og hvordan retter du den?", f: kode(["g = 12000", "for aar in range(1, 4):", "    for m in range(12):", "        g = round(g * 1.015 - 300, 2)", "        print(aar, g)"]), svar: "Linje 5 står inne i den innerste løkka. Rykk den ut fire mellomrom, så den bare kjøres når de tolv månedene er ferdige." },
      { grad: 4, sp: D`Hvor lang tid tar det å betale ned 12 000 kroner med 1,5 prosent rente per måned og 1000 kroner i måneden? Løs oppgaven med logaritmer, og forklar hva desimalene betyr.`, svar: D`$1-1,015^{-n}=\frac{12\,000\cdot 0,015}{1000}=0,18$ gir $n=-\frac{\ln 0,82}{\ln 1,015}\approx 13,3$. Det blir 13 hele betalinger og en siste på omtrent 331 kr. 0,3 er ikke nøyaktig hvor stor del den siste er, for den får renter også.` },
      { grad: 5, sp: abc("Et lån på $L$ kroner har restgjelden $G_n$ etter $n$ terminer, der $G_0=L$ og $G_{n+1}=(1+r)G_n-T$.", D`Vis at $G_n=\frac{T}{r}+\left(L-\frac{T}{r}\right)(1+r)^n$.`, D`Hva må $T$ være for at $G_n=0$? Sammenlign med formelen for terminbeløpet.`, D`Hva skjer når $T<rL$?`), svar: svar(D`Likevekten er $\frac{T}{r}$, og avstanden $G_n-\frac{T}{r}$ ganges med $1+r$ hver gang (1E).`, D`$\left(\frac{T}{r}-L\right)(1+r)^n=\frac{T}{r}$ gir $T=\frac{Lr}{1-(1+r)^{-n}}$, den samme formelen.`, D`Da er $L>\frac{T}{r}$, parentesen er positiv, og gjelden vokser eksponentielt.`) }
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Test deg selv", km: "KM3131 KM3130", inn: [
      D`Alle oppgavene i dette kapitlet er én og samme oppgave: Flytt pengene til samme tidspunkt, og legg dem sammen. Tegn tidslinjen først. Sett et kryss ved det tidspunktet du velger, og spør for hvert beløp hvor mange terminer det må flyttes, og hvilken vei.

      ### Fire spørsmål før du regner
      1. **Hvilket tidspunkt spør de om?** I dag betyr nåverdi. Rett etter siste innskudd betyr sluttverdi.
      2. **Hvor lang er en termin?** Rente, antall og beløp må gjelde den samme terminen. Er terminen en måned, må renten være per måned.
      3. **Når kommer den første betalingen?** På et lån er det én termin etter utbetalingen. Ved sparing er det ofte i dag.
      4. **Hvor mange ledd er det?** Skriv det første og det siste med eksponent, og tell.`,
      { eks: "Et firma leier ut en maskin. Du kan betale 2000 kroner i måneden i 12 måneder, første gang i dag, eller 23 000 kroner i dag. Bruk 0,5 prosent rente per måned. Hva er billigst?", navn: "Første betaling i dag", los: [
        D`Betalingene skjer etter $0, 1, 2, \ldots, 11$ måneder. Nåverdien er $2000+\frac{2000}{1,005}+\ldots+\frac{2000}{1,005^{11}}$.`,
        D`Det er en vanlig annuitet, bare flyttet én termin nærmere i dag. Derfor ganger vi med 1,005: $1,005\cdot 2000\cdot\frac{1-1,005^{-12}}{0,005}$.`,
        D`Det blir omtrent 23 354 kroner. Å betale 23 000 i dag er **354 kroner billigere**.`,
        D`Med formelen fra 2B uten justering får du 23 238. Konklusjonen er den samme her, men forskjellen er akkurat én måneds rente. Med andre tall kunne svaret snudd.`] },
      { tab: [["Spørsmålet", "Formelen"], ["Ett beløp tilbake til i dag", D`$\frac{B}{(1+r)^t}$`], ["Mange innskudd, rett etter det siste", D`$K\cdot\frac{(1+r)^n-1}{r}$`], ["Lånet, når terminbeløpet er kjent", D`$T\cdot\frac{1-(1+r)^{-n}}{r}$`], ["Terminbeløpet, når lånet er kjent", D`$\frac{L\cdot r}{1-(1+r)^{-n}}$`], ["Betaling for alltid", D`$\frac{B}{r}$`]], t: "De fire nederste kommer alle fra summen av en geometrisk rekke, og den er bygd av det øverste. Klarer du å utlede ett av dem, klarer du alle." },
      D`### Er svaret rimelig?
      Tre kontroller tar til sammen et halvt minutt. **Uten rente:** Hva hadde svaret vært med $r=0$? Lån på 100 000 over 24 måneder gir minst 4167 kroner i måneden, så 4486 er rimelig, mens 3900 er umulig. **Halvparten:** Rentene på et lån er omtrent renten per termin ganger antall terminer ganger *halve* lånet. **Retning:** En nåverdi er mindre enn summen av betalingene, og en sluttverdi er større.

      Lange lån er unntaket for den andre kontrollen. Over 30 år betales det så lite ned i starten at rentene blir klart større enn anslaget. For boliglånet i 2B gir anslaget $\frac{1}{2}\cdot 30\cdot 0,0539\cdot 2,4\approx 1,94$ millioner. Det er omtrent rentene på *serielånet* (1,95), mens annuitetslånet koster 2,45.

      På eksamen kan du få spørsmålet uten kalkulator også. Da er det *oppsettet* som gir poeng. Skriv opp rekken med første ledd, kvotient og antall ledd, og si hva summen betyr i situasjonen. Til slutt skriver du svaret som en hel setning med enhet og tidspunkt.

      Vær nøye med ordene også. *Renten* er en prosent, *rentene* er kroner, *avdraget* er det gjelden minker med, og *terminbeløpet* er summen av de to siste. Blander du dem i en tekstoppgave, blir regnestykket fort riktig for et helt annet spørsmål enn det som ble stilt.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Du setter inn 1000 kroner i dag og 1000 kroner om ett år. Renten er 10 prosent. Hvor mye har du om to år?`, svar: D`$1000\cdot 1,1^2+1000\cdot 1,1=2310$ kr` },
      { grad: 2, sp: UTEN + D`Skriv opp en rekke som viser nåverdien av fem årlige betalinger på 3000 kroner, første gang om ett år, når renten er 4 prosent. Hva er første ledd, kvotient og antall ledd?`, svar: D`$\frac{3000}{1,04}+\frac{3000}{1,04^2}+\ldots+\frac{3000}{1,04^5}$. Første ledd $\frac{3000}{1,04}$, kvotient $\frac{1}{1,04}$, fem ledd.` },
      { grad: 2, sp: MED + D`Du setter inn 12 000 kroner i begynnelsen av hvert år i åtte år. Renten er 3,19 prosent. Hvor mye har du rett etter det åttende innskuddet?`, svar: D`$12\,000\cdot\frac{1,0319^8-1}{0,0319}\approx 107\,430$ kr` },
      { grad: 3, sp: MED + "Du vil ha 100 000 kroner rett etter det siste av 48 månedlige innskudd. Renten er 0,25 prosent per måned. Hvor mye må du sette inn hver gang?", svar: D`$K=\frac{100\,000\cdot 0,0025}{1,0025^{48}-1}\approx 1963$ kr` },
      { grad: 3, sp: D`En by får en gave som skal gi 50 000 kroner til et musikkorps hvert år for alltid, første gang om ett år. Hvor stor må gaven være med 4 prosent rente? Hva om renten faller til 3 prosent rett etterpå?`, svar: D`$\frac{50\,000}{0,04}=1\,250\,000$ kr. Med 3 prosent gir det beløpet bare 37 500 kr i året. Skulle korpset fått 50 000, måtte gaven vært på 1 666 667 kr.` },
      { grad: 4, sp: "To banker tilbyr det samme lånet. Bank A sier at restgjelden er nøyaktig halvert når halve tiden er gått. Bank B sier at terminbeløpet er like stort hele tiden. Hvilken lånetype har hver av dem, og hva er restgjelden hos bank B halvveis: over, under eller lik halvparten?", svar: "A har serielån, for der er avdragene like store. B har annuitetslån. Der er avdragene minst i starten, så restgjelden er over halvparten halvveis." },
      { grad: 4, sp: D`Et program for et lån har linja «while g > 0:» og betaling 500 kroner i måneden. Lånet er på 60 000 kroner med 1 prosent rente per måned. Hva skjer når programmet kjøres? Hva er den minste hele betalingen som gjør at det stopper?`, svar: D`Rentene er 600 kr den første måneden, mer enn betalingen, så gjelden vokser, og løkka går for alltid. Betalingen må være mer enn 600 kr, altså minst 601. Da tar det til gjengjeld over 50 år.` },
      { grad: 5, sp: D`Et annuitetslån på $L$ kroner har rente $r$ per termin og $n$ terminer. Hva nærmer terminbeløpet seg når $n$ blir svært stor? Hva når $r$ går mot null? Forklar begge svarene uten formler.`, svar: D`Når $n\to\infty$, går $(1+r)^{-n}$ mot 0, og $T\to rL$: Du betaler bare rentene, og lånet varer evig. Når $r\to 0$, går $T\to\frac{L}{n}$: Uten renter deler du lånet i like store deler.` }
    ] }
  ],
  sam: [
    D`Beløp fra ulike tidspunkter må flyttes til samme tidspunkt før de kan sammenlignes. Nåverdien er $\frac{B}{(1+r)^t}$.`,
    D`Sparing: $S_n=K\cdot\frac{(1+r)^n-1}{r}$ rett etter siste innskudd.`,
    D`Et annuitetslån er summen av nåverdiene til terminbeløpene: $T=\frac{L\cdot r}{1-(1+r)^{-n}}$. Et serielån har like avdrag og litt lavere renter til sammen.`,
    D`Restgjelden følger $G_{n+1}=(1+r)G_n-T$. Renter først, så betaling. Den siste terminen tar opp avrundingene.`,
    "Rente, antall og beløp må gjelde den samme terminen."],
  samf: tidslinje([[1, "T", 1], [2, "T", 1], [3, "T", 1], [4, "T", 1], [5, "T", 1]], { til: 5, bue: true, topp: 1, navn: "", h: 108, tekst0: "L" }) }
])];
}
