/* Lærebok: Matematikk 2P, kapittel 5: sentralmål, spredningsmål, gruppert materiale og valg av mål. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Månedslønn 2025 (SSB tabell 11418): snitt 62 070, median 55 800, nedre kvartil 45 650, øvre kvartil 69 940. SSB: over 63 % av jobbene har lavere lønn enn snittet.
   Kvartiler regnes som medianen av hver halvdel (medianen er ikke med i halvdelene ved oddetall), og standardavviket deler på n, som i øvingsdelen. */
{
const { D, K, n1, tx, L, R, C, P, svg, prikker, boks, hist, stang, kurve, tabell, stolper, O, paastand, dom } = BOKER["matte-2p"].hj;
const LYTT = [1, 2, 2, 3, 5, 8, 14, 22, 31, 36, 38, 40, 41, 41, 42, 42, 42, 42, 42, 42];
// Skjev fordeling: en glatt kurve med to streker for median og snitt
const skjev = (snu, a, b) => { const X = t => 16 + t * 208, g = t => { const u = snu ? 1 - t : t; return 118 * (u / .14) * Math.exp(1 - u / .14); }; let d = "M" + X(0) + " 150"; for (let i = 0; i <= 60; i++) d += `L${n1(X(i / 60))} ${n1(150 - g(i / 60))}`; const m = snu ? 1 - .235 : .235, s = snu ? 1 - .28 : .28; return svg(240, 190, P(d + `L${X(1)} 150Z`, "bla", { o: .22 }) + L(8, 150, 232, 150) + L(X(m), 150, X(m), 24, { f: "gronn", b: 2.6 }) + L(X(s), 150, X(s), 24, { f: "rod", b: 2.6 }) + tx(X(m) + (snu ? 5 : -5), 16, a, { s: 15, f: "gronn", a: snu ? "start" : "end" }) + tx(X(s) + (snu ? -5 : 5), 16, b, { s: 15, f: "rod", a: snu ? "end" : "start" }), "Skjev fordeling der " + (snu ? "snittet er lavere enn medianen" : "snittet er høyere enn medianen"), 280); };
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 5 */
{ navn: "Midten og spredningen", laer: [
    "Finne gjennomsnitt, median og typetall, også fra en frekvenstabell",
    "Slå sammen gjennomsnitt fra to grupper på riktig måte",
    "Finne variasjonsbredde, kvartilbredde og standardavvik, og lese et boksplott",
    "Anslå gjennomsnitt og median i et gruppert materiale, og tegne histogram",
    "Velge det målet som passer til spørsmålet, og forklare hvorfor"],
  inn: [D`Etter episoden om lønn hadde det kommet en melding fra en lytter som ville følge opp:`,
    { f: paastand(5) },
    D`«Den kan vi ta på ti minutter», sa Tarjei. «Snittet er jo midten, er det ikke? Halvparten over og halvparten under?»

    Jon Isak hadde slått opp hos SSB mens de snakket. «Snittlønna i 2025 var 62 070 kr i måneden», leste han. «Og 63 prosent tjener *mindre* enn det.» Det ble en lengre episode enn planlagt.

    Et datasett kan ha tusenvis av tall. Ingen kan holde dem i hodet, så vi bytter dem ut med noen få som beskriver resten. Hvilke vi velger, avgjør hva folk tror etterpå.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Midten på tre måter", ferd: ["m12p-sentralmaal"], antall: 1, inn: [
      D`Et **sentralmål** er ett tall som skal si hvor midten av et datasett ligger. Det finnes tre vanlige, og de svarer på hvert sitt spørsmål.

      - **Gjennomsnittet** (eller snittet): Hvor mye ville hver fått hvis alt ble delt likt? Legg sammen, og del på antallet.
      - **Medianen**: Hvem står i midten når alle er stilt opp etter størrelse?
      - **Typetallet**: Hvilken verdi er det flest av?

      Jon Isak kunne se hvor lenge folk hørte på episode 3 før de slo av. Episoden var 42 minutter. Her er 20 lyttere, i minutter, sortert:

      $$1,\;2,\;2,\;3,\;5,\;8,\;14,\;22,\;31,\;36,\;38,\;40,\;41,\;41,\;42,\;42,\;42,\;42,\;42,\;42$$`,
      { eks: D`Finn gjennomsnitt, median og typetall for lyttetidene.`, los: [
        D`Summen er 536 minutter. Gjennomsnittet er $\frac{536}{20}=26,8$ minutter.`,
        D`Det er 20 tall, så det er to i midten: nummer 10 og 11. Medianen er $\frac{36+38}{2}=37$ minutter.`,
        D`Typetallet er 42 minutter. Seks lyttere hørte helt til slutten.`] },
      { f: prikker(LYTT, 0, 45, 5, { merk: [[26.8, "snitt 26,8", "rod", -22], [37, "median 37", "gronn", 20]] }), t: "En prikk per lytter. Snittet ligger på et sted der det nesten ikke er noen." },
      D`Se på figuren. Lytterne er i to klumper: De som slår av med en gang, og de som blir til slutten. Snittet på 26,8 minutter havner i tomrommet mellom dem. Det er riktig regnet, men det beskriver nesten ingen. Et sentralmål kan altså være korrekt og ubrukelig samtidig.`,
      { regel: D`$$\text{gjennomsnitt}=\frac{\text{summen av alle verdiene}}{\text{antall verdier}}$$

        **Medianen:** Sorter. Er antallet $n$ et oddetall, er medianen nummer $\frac{n+1}{2}$. Er det et partall, tar du snittet av de to midterste.`, navn: "Gjennomsnitt og median" },
      D`### Fra en frekvenstabell
      Når den samme verdien kommer mange ganger, skriver vi **frekvensen**, altså hvor mange det er av hver. Da ganger vi i stedet for å legge sammen den samme verdien om og om igjen.`,
      { eks: D`I 30 husstander ble det spurt hvor mange sykler de har. Finn gjennomsnitt og median.`, f: tabell([["Sykler", "Frekvens", "Sykler · frekvens"], ["0", "6", "0"], ["1", "11", "11"], ["2", "8", "16"], ["3", "4", "12"], ["7", "1", "7"], ["**Sum**", "**30**", "**46**"]]), los: [
        D`Til sammen er det 46 sykler i 30 husstander: $\frac{46}{30}\approx 1,53$ sykler.`,
        D`Median: Vi vil til husstand nummer 15 og 16. De 6 første har 0, og de 11 neste har 1. Nummer 15 og 16 er blant dem, så medianen er 1.`,
        D`Del på 30, som er antall husstander, og ikke på 5, som er antall rader i tabellen.`] },
      D`### Snittet av to snitt
      Nasrin skulle finne hvor mange nedlastinger podkasten har hatt i snitt per episode. «De åtte i høst hadde 744 i snitt. De fire så langt i vår har 1 066. Da er snittet $\frac{744+1\,066}{2}=905$.» Eldbjørg fant fram boka og pennen.

      Problemet er at høsten har åtte episoder og våren fire. Når Nasrin deler på 2, får de fire episodene like mye å si som de åtte. Gjennomsnittet deler *summen* likt, og derfor må vi finne den først:`,
      { eks: D`Finn det riktige snittet for alle tolv episodene.`, los: [
        D`Høsten: $8\cdot 744=5\,952$ nedlastinger. Våren: $4\cdot 1\,066,25=4\,265$ nedlastinger.`,
        D`Til sammen $5\,952+4\,265=10\,217$ nedlastinger på 12 episoder.`,
        D`$\frac{10\,217}{12}\approx 851$. Snittet er 851 og ikke 905.`,
        D`Rimelig? Ja, det skal ligge nærmest 744, for det er flest episoder fra høsten.`] },
      { feil: D`Klasse A har 4,0 i snitt og klasse B har 5,0, så trinnet har 4,5.`, rett: D`Bare hvis klassene er like store. Med 30 elever i A og 10 i B er summen $30\cdot 4,0+10\cdot 5,0=170$, og snittet $\frac{170}{40}=4,25$.` },
      D`### Baklengs
      Siden summen er *snitt ganger antall*, kan du også finne en verdi som mangler. Har fem prøver gitt et snitt på 4,2, er summen 21. Skal snittet bli 4,5 etter seks prøver, må summen være 27, og den siste prøven må gi en sekser.`,
      { tenk: D`Et datasett har fem tall. Medianen er 10, og gjennomsnittet er 20. Finn et eksempel på hvordan tallene kan være.`, svar: D`For eksempel 8, 9, 10, 11 og 62. Summen må være 100, og tallet i midten må være 10.` }
    ], oppg: [
      O(1, D`Finn gjennomsnitt, median og typetall: 4, 13, 7, 9, 7.`, D`Snittet er 8. Sortert: 4, 7, 7, 9, 13. Medianen er 7, og typetallet er 7.`),
      O(1, D`Finn medianen: a) 3, 9, 1, 12, 5, 8 b) 21, 14, 30, 18, 25, 11, 19`, D`a) Sortert 1, 3, 5, 8, 9, 12 gir $\frac{5+8}{2}=6,5$. b) Sortert 11, 14, 18, 19, 21, 25, 30 gir 19.`),
      O(2, D`En ishockeyspiller har i snitt 1,4 poeng per kamp etter 15 kamper. Hvor mange poeng er det til sammen?`, D`$1,4\cdot 15=21$ poeng.`),
      O(2, D`En kafé noterte antall gjester på bordene: 1 gjest ved 7 bord, 2 gjester ved 12 bord, 3 ved 4 bord og 4 ved 2 bord. Finn gjennomsnitt og median.`, D`$7+24+12+8=51$ gjester ved 25 bord: 2,04. Medianen er bord nummer 13, som har 2 gjester.`),
      O(3, D`I en bedrift har 24 ansatte på lageret 41 000 kr i snitt i måneden, og 6 på kontoret har 52 000 kr. Hva er snittet for alle?`, D`Summen er $24\cdot 41\,000=984\,000$ pluss $6\cdot 52\,000=312\,000$, altså 1 296 000 kr. Delt på 30 er det 43 200 kr.`),
      O(3, D`Gjennomsnittet av fem tall er 12. Fire av dem er 8, 11, 14 og 9. Finn det femte.`, D`Summen er 60, og $8+11+14+9=42$. Det femte er 18.`),
      O(4, D`Etter åtte episoder har en annen podkast 300 nedlastinger i snitt. Hvor mange må den niende ha for at snittet skal bli 320? Er det realistisk at snittet øker så mye?`, D`Summen må gå fra 2 400 til 2 880. Den niende må ha 480, altså 60 % over snittet. Det er vanskelig å flytte et snitt når det er mange verdier bak det.`),
      O(5, D`Lag et datasett med sju hele tall der typetallet er 2, medianen er 5 og gjennomsnittet er 6. Forklar hvordan du tenkte.`, D`For eksempel 2, 2, 4, 5, 8, 10, 11. Summen må være $7\cdot 6=42$, det fjerde tallet må være 5, og 2 må komme oftest.`)
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Hvor mye spriker det?", ferd: ["m12p-spredning"], antall: [1, 1, 1, 0, 1], inn: [
      D`To busser går fra det samme stoppet. Her er hvor mange minutter forsinket de var på åtte tilfeldige dager:`,
      { tab: [["Buss", "Minutter forsinket, sortert"], ["12", "2, 3, 3, 4, 4, 5, 5, 6"], ["40", "0, 0, 1, 2, 4, 6, 8, 11"]], t: "Begge har 8 målinger og 32 minutter til sammen." },
      D`Begge er 4 minutter forsinket i snitt. Likevel er de ikke like gode. Med buss 12 vet du hva du får. Med buss 40 vet du det aldri. Forskjellen heter **spredning**, og et **spredningsmål** setter tall på den.

      ### Variasjonsbredde
      Den enkleste er **variasjonsbredden**: største verdi minus minste. For buss 12 er den $6-2=4$ minutter, og for buss 40 er den $11-0=11$. Den er lett å regne ut, men den bruker bare to av tallene. Én uvanlig dag er nok til å ødelegge den.

      ### Kvartiler
      Medianen deler datasettet i to like store halvdeler. **Kvartilene** deler hver halvdel i to igjen. **Nedre kvartil** er medianen i den nedre halvdelen, og **øvre kvartil** er medianen i den øvre. Avstanden mellom dem heter **kvartilbredden**. Den forteller hvor bredt den *midterste halvparten* ligger, og bryr seg ikke om de ytterste.`,
      { eks: D`Finn kvartilene og kvartilbredden for buss 40.`, los: [
        D`Nedre halvdel: 0, 0, 1, 2. Medianen der er $\frac{0+1}{2}=0,5$. Det er nedre kvartil.`,
        D`Øvre halvdel: 4, 6, 8, 11. Medianen der er $\frac{6+8}{2}=7$. Det er øvre kvartil.`,
        D`Kvartilbredden er $7-0,5=6,5$ minutter.`,
        D`For buss 12 er kvartilene 3 og 5, og kvartilbredden er 2 minutter.`] },
      D`Er antallet et oddetall, holder vi medianen utenfor begge halvdelene. Regneark og noen dataprogrammer regner kvartiler på en litt annen måte og kan gi et litt annet svar. Skriv hvilken metode du brukte, så er begge deler i orden. Noen kaller halve kvartilbredden for **kvartilavvik**.

      ### Boksplott
      Et **boksplott** tegner de fem viktigste tallene: minste verdi, nedre kvartil, median, øvre kvartil og største verdi.`,
      { f: boks([["Buss 12", [2, 3, 4, 5, 6]], ["Buss 40", [0, .5, 3, 7, 11]]], 0, 12, 2, { enhet: "minutter forsinket" }), t: "Boksen er den midterste halvparten av dagene. Den tykke streken er medianen." },
      D`Slik leser du det: En fjerdedel av verdiene ligger i hver av de fire delene. En lang del betyr ikke at det er *mange* verdier der. Den betyr at de som er der, ligger spredt.`,
      { feil: D`Boksen til buss 40 er størst, så den har flest målinger.`, rett: D`Begge har åtte målinger. Boksen viser hvor *langt* den midterste halvparten strekker seg, ikke hvor mange den er.` },
      D`### Standardavvik
      Det spredningsmålet som brukes mest i forskning, er **standardavviket**. Det bruker alle verdiene, og svarer på: Hvor langt fra gjennomsnittet ligger tallene, sånn omtrent?

      Hvorfor ikke bare ta snittet av avstandene med fortegn? Fordi det alltid blir null. De som ligger over, opphever de som ligger under. Derfor kvadrerer vi avstandene først. Da blir alle positive. Til slutt tar vi roten, så enheten blir minutter igjen og ikke «kvadratminutter».`,
      { regel: D`1. Finn gjennomsnittet.
        2. Finn avviket fra gjennomsnittet for hver verdi, og kvadrer det.
        3. Finn gjennomsnittet av kvadratene. Det kalles **variansen**.
        4. Ta kvadratroten.`, navn: "Standardavvik" },
      { eks: D`Regn ut standardavviket for buss 12: 2, 3, 3, 4, 4, 5, 5, 6. Snittet er 4.`, f: tabell([["Verdi", "2", "3", "3", "4", "4", "5", "5", "6"], ["Avvik", "−2", "−1", "−1", "0", "0", "1", "1", "2"], ["Kvadrat", "4", "1", "1", "0", "0", "1", "1", "4"]]), los: [
        D`Summen av kvadratene er 12. Variansen er $\frac{12}{8}=1,5$.`,
        D`Standardavviket er $\sqrt{1,5}\approx 1,22$ minutter.`,
        D`For buss 40 er summen av kvadratene 114, og standardavviket $\sqrt{\frac{114}{8}}\approx 3,77$ minutter. Den spriker tre ganger så mye.`] },
      D`En kalkulator med statistikk regner ut dette for deg. Den viser ofte to nesten like tall. Det ene, gjerne merket $\sigma$, deler på $n$, slik vi gjør her. Det andre, gjerne merket $s$, deler på $n-1$ og brukes når tallene er et utvalg fra en større gruppe. I regneark heter det første STDAV.P. Øv på din egen kalkulator, så du vet hvilken tast som gir hva.`,
      { tenk: D`Hva er standardavviket til 7, 7, 7, 7 og 7? Kan et standardavvik være negativt?`, svar: D`Det er 0, for ingen av tallene avviker fra snittet. Det kan aldri være negativt, for det er roten av et snitt av kvadrater.` }
    ], oppg: [
      O(1, D`Finn variasjonsbredden: a) 14, 9, 22, 17, 11 b) −3, 5, 0, −8, 2`, D`a) 13 b) $5-(-8)=13$`),
      O(1, D`Et boksplott har tallene 12, 18, 25, 30 og 44. a) Hva er medianen? b) Hva er kvartilbredden? c) Hvor stor del av verdiene er større enn 30?`, D`a) 25 b) 12 c) En fjerdedel.`),
      O(2, D`Finn median og kvartiler: 14, 9, 22, 17, 11, 14, 18.`, D`Sortert: 9, 11, 14, 14, 17, 18, 22. Median 14. Nedre halvdel 9, 11, 14 gir 11. Øvre halvdel 17, 18, 22 gir 18.`),
      O(3, D`Finn standardavviket for hånd: 3, 5, 5, 6, 8, 9.`, D`Snittet er 6. Avvikene er −3, −1, −1, 0, 2, 3, kvadratene 9, 1, 1, 0, 4, 9 med sum 24. $\sqrt{\frac{24}{6}}=2$.`),
      O(3, D`To kaffemaskiner skal fylle 200 ml. A har snitt 200 og standardavvik 2. B har snitt 204 og standardavvik 12. Hvilken ville du kjøpt til en kafé? Bruk begge tallene i svaret.`, D`A. Den treffer riktig i snitt, og nesten alle koppene blir like. B gir litt mer i snitt, men noen kopper blir merkbart for små og noen renner over.`),
      O(3, D`Finn standardavviket for 12, 15, 9, 20, 14 og 8. Kontroller med kalkulator.`, D`Snittet er 13. Kvadratene er 1, 4, 16, 49, 1 og 25, med sum 96. $\sqrt{\frac{96}{6}}=4$.`),
      O(4, D`Lag to datasett med fem tall hver som har samme gjennomsnitt og samme variasjonsbredde, men ulikt standardavvik.`, D`For eksempel 0, 5, 5, 5, 10 og 0, 0, 5, 10, 10. Begge har snitt 5 og variasjonsbredde 10. Standardavvikene er 3,16 og 4,47.`),
      O(5, D`Alle i en bedrift får 2 000 kr mer i måneden. a) Hva skjer med snittet, medianen, kvartilbredden og standardavviket? b) Hva skjer med de samme fire hvis alle får 5 % mer i stedet?`, D`a) Snittet og medianen øker med 2 000 kr. Spredningsmålene er uendret, for avstandene mellom folk er de samme. b) Alle fire ganges med 1,05. Avstandene øker også med 5 %, så forskjellene blir større i kroner.`)
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Når tallene er samlet i klasser", ferd: ["m12p-gruppert"], antall: [1, 1, 1, 1, 0], inn: [
      D`Har du 80 målinger der nesten alle er forskjellige, blir en frekvenstabell like lang som listen. Da samler vi verdiene i **klasser**. Resultatet kalles et **gruppert materiale**. Vi får oversikt og betaler med nøyaktighet: Etterpå vet vi hvilken klasse en verdi er i, men ikke hvor i klassen.

      Et sykehjem spurte de 80 ansatte hvor lang tid de bruker til jobben:`,
      { tab: [["Minutter", "Ansatte"], ["$[0;\\,10⟩$", "12"], ["$[10;\\,20⟩$", "22"], ["$[20;\\,30⟩$", "18"], ["$[30;\\,60⟩$", "24"], ["$[60;\\,90⟩$", "4"]], t: "Reisetid for 80 ansatte." },
      D`Skrivemåten $[10;\,20⟩$ betyr *fra og med 10, men ikke 20*. Den rette klammen tar tallet med, og den spisse gjør det ikke. Slik havner den som bruker nøyaktig 20 minutter, i én klasse og ikke i to.

      ### Gjennomsnittet
      Vi vet ikke hva hver enkelt svarte. Men i den andre klassen ligger de et sted mellom 10 og 20, og noen er over 15 og noen under. Regner vi som om alle 22 ligger på 15, jevner feilene seg som regel ut. Tallet midt i klassen heter **klassemidtpunktet**.`,
      { regel: D`$$\text{klassemidtpunkt}=\frac{\text{nedre grense}+\text{øvre grense}}{2}$$

        Gjennomsnittet i et gruppert materiale er summen av *midtpunkt ganger frekvens*, delt på antallet. Svaret er et anslag.`, navn: "Gjennomsnitt i gruppert materiale" },
      { eks: D`Anslå den gjennomsnittlige reisetiden.`, f: tabell([["Klasse", "Midtpunkt", "Frekvens", "Produkt"], ["$[0;\\,10⟩$", "5", "12", "60"], ["$[10;\\,20⟩$", "15", "22", "330"], ["$[20;\\,30⟩$", "25", "18", "450"], ["$[30;\\,60⟩$", "45", "24", "1 080"], ["$[60;\\,90⟩$", "75", "4", "300"], ["**Sum**", "", "**80**", "**2 220**"]]), los: [
        D`Gang midtpunktet med frekvensen i hver klasse, og legg sammen: 2 220 minutter.`,
        D`$\frac{2\,220}{80}=27,75$. De bruker omtrent 28 minutter i snitt.`] },
      D`### Medianen
      Medianen er den midterste av de 80, altså omtrent nummer 40. Vi teller oss fram: 12 i den første klassen, 34 når vi tar med den andre, og 52 med den tredje. Nummer 40 er i klassen $[20;\,30⟩$. Der trenger vi 6 av de 18 for å komme fram. Vi antar at de er jevnt fordelt, og går derfor $\frac{6}{18}$ inn i klassen.`,
      { f: stang([{ navn: "", d: [[12, "12", "bla"], [22, "22", "bla"], [6, "6", "rod"], [12, "12", "gul"], [24, "24", "bla"], [4, "", "bla"]] }], { b: 460, h: 38, klamme: [0, 40, "halvparten: 40 personer"], alt: "Stang med 80 ansatte delt i klasser. Halvparten er 12 + 22 + 6, så medianen ligger 6 av 18 inn i den tredje klassen" }), t: "De 18 i klassen fra 20 til 30 minutter er delt i 6 (rødt) og 12 (gult)." },
      { eks: D`Regn ut medianen.`, los: [
        D`Klassen begynner på 20 og er 10 minutter bred.`,
        D`$20+\frac{6}{18}\cdot 10\approx 23,3$ minutter.`,
        D`Medianen er lavere enn snittet, for de få som reiser langt, drar snittet opp.`] },
      D`### Histogrammet
      Et **histogram** er et diagram for gruppert materiale. Søylene står tett sammen, for verdiene går over i hverandre. Er klassene like brede, kan høyden være frekvensen. Her er de ikke det. Tegner vi 24 personer med en høy og *bred* søyle, ser det ut som om nesten alle reiser mellom en halv og en hel time.

      Løsningen er å la **arealet** vise frekvensen. Da må høyden være frekvensen delt på bredden.`,
      { regel: D`$$\text{høyden i et histogram}=\frac{\text{frekvens}}{\text{klassebredde}}$$`, navn: "Histogram med ulike klasser" },
      { rad: [
        { f: hist([[0, 10, 12, "rod"], [10, 20, 22, "rod"], [20, 30, 18, "rod"], [30, 60, 24, "rod"], [60, 90, 4, "rod"]], { x: [0, 90, 30], y: [25, 5], b: 250, h: 230, xnavn: "minutter", ynavn: "ansatte" }), t: "Misvisende: høyden er frekvensen." },
        { f: hist([[0, 10, 1.2], [10, 20, 2.2], [20, 30, 1.8], [30, 60, .8], [60, 90, 4 / 30]], { x: [0, 90, 30], y: [2.5, .5], b: 250, h: 230, xnavn: "minutter", ynavn: "ansatte per minutt" }), t: "Riktig: arealet er frekvensen." }
      ], t: "De samme tallene. Se på klassen fra 30 til 60 minutter." },
      D`Kontroller med klassen $[30;\,60⟩$: Høyden er $\frac{24}{30}=0,8$ ansatte per minutt, og arealet er $0,8\cdot 30=24$ ansatte.`,
      { feil: D`Klassen $[30;\,60⟩$ har flest ansatte, så det vanligste er å bruke mellom 30 og 60 minutter.`, rett: D`Klassen er tre ganger så bred som hver av de tre første. Per minutt er det flest i klassen $[10;\,20⟩$. Lager du en klasse bredere, får du aldri færre i den, og som regel flere.` },
      { tenk: D`Snittet ble 27,75 minutter. Hva måtte vi ha visst for å finne det nøyaktige svaret?`, svar: D`Hva hver av de 80 svarte. Når materialet er gruppert, er den opplysningen borte. Derfor bør du ta vare på rådataene hvis du kan.` }
    ], oppg: [
      O(1, D`Finn klassemidtpunktet og klassebredden: a) $[20;\,40⟩$ b) $[150;\,155⟩$ c) $[0;\,2,5⟩$`, D`a) 30 og 20 b) 152,5 og 5 c) 1,25 og 2,5`),
      O(1, D`I hvilken av klassene $[0;\,18⟩$, $[18;\,30⟩$ og $[30;\,50⟩$ havner disse alderne: a) 18 b) 29 c) 50`, D`a) $[18;\,30⟩$ b) $[18;\,30⟩$ c) Ingen av dem. 50 er ikke med i den siste.`),
      O(2, D`Et verksted noterte prisen på 50 reparasjoner. $[0;\,1\,000⟩$: 14. $[1\,000;\,2\,000⟩$: 20. $[2\,000;\,4\,000⟩$: 12. $[4\,000;\,8\,000⟩$: 4. Anslå gjennomsnittsprisen.`, D`$500\cdot 14+1\,500\cdot 20+3\,000\cdot 12+6\,000\cdot 4=97\,000$. $\frac{97\,000}{50}=1\,940$ kr.`),
      O(3, D`Anslå medianen for de 50 reparasjonene: $[0;\,1\,000⟩$: 14. $[1\,000;\,2\,000⟩$: 20. $[2\,000;\,4\,000⟩$: 12. $[4\,000;\,8\,000⟩$: 4.`, D`Vi vil til nummer 25. Etter den første klassen er vi på 14, så vi trenger 11 av 20: $1\,000+\frac{11}{20}\cdot 1\,000=1\,550$ kr.`),
      O(3, D`Finn høydene i histogrammet for reparasjonene (14, 20, 12 og 4 reparasjoner i klasser med bredde 1 000, 1 000, 2 000 og 4 000 kr). Bruk «reparasjoner per tusen kroner» som enhet.`, D`14, 20, 6 og 1.`),
      O(3, D`I et histogram har søylen for $[40;\,60⟩$ år høyden 1,5 personer per år, og søylen for $[60;\,70⟩$ har høyden 2,4. Hvor mange personer er det i hver klasse?`, D`$1,5\cdot 20=30$ og $2,4\cdot 10=24$.`),
      O(4, D`Se på reisetidene. Hvor mange prosent bruker mer enn en halv time? Omtrent hvor mange bruker mer enn 45 minutter? Forklar hvilken antakelse du gjør.`, D`$\frac{28}{80}=35\,\%$. Over 45 minutter: halvparten av 24 pluss 4, altså omtrent 16 personer. Vi antar at de 24 er jevnt fordelt fra 30 til 60 minutter.`),
      O(5, D`Sykehjemmet vil lage færre klasser og slår sammen de tre første til $[0;\,30⟩$. Regn ut det nye anslaget for gjennomsnittet. Hvorfor ble det annerledes, og hvilket av de to anslagene stoler du mest på?`, D`$15\cdot 52+45\cdot 24+75\cdot 4=2\,160$ og $\frac{2\,160}{80}=27$ minutter. I den store klassen antar vi at alle ligger på 15, men de er i snitt på $\frac{840}{52}\approx 16,2$. Det første er best, for smalere klasser gir mindre feil.`)
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Velg riktig mål", ferd: ["m12p-velgmaal"], antall: [1, 1, 1, 1, 1], inn: [
      D`Ti personer jobber i et lite firma. Månedslønnene, i tusen kroner, er 36, 38, 39, 41, 42, 44, 46, 48, 52 og 114. I stillingsannonsen står det: *Vi har en gjennomsnittslønn på 50 000 kr.* Det er sant. Åtte av ti tjener likevel mindre.`,
      { f: prikker([36, 38, 39, 41, 42, 44, 46, 48, 52, 114], 30, 120, 10, { merk: [[43, "median 43", "gronn", -14], [50, "snitt 50", "rod", 34]] }), t: "Lønna til de ti ansatte i tusen kroner." },
      { eks: D`Hva skjer med sentralmålene hvis lederen med 114 000 kr ikke regnes med?`, los: [
        D`Med alle ti er summen 500. Snittet er 50 og medianen $\frac{42+44}{2}=43$.`,
        D`Uten lederen er summen 386 på ni personer. Snittet er $\frac{386}{9}\approx 42,9$, og medianen er 42.`,
        D`Snittet falt med 7,1, medianen med 1. Det ene tallet dro snittet, men flyttet knapt medianen.`] },
      D`Hvorfor er det slik? Gjennomsnittet deler *summen*, og alt som er i summen, teller. Medianen spør bare hvem som står i midten. Den bryr seg ikke om den siste i rekka tjener 60 000 eller 6 millioner.

      En verdi som ligger langt unna resten, kalles en **uteligger**. Den kan være en feil, som når noen har skrevet 420 i stedet for 42. Da skal den rettes eller fjernes, og du skal si at du har gjort det. Men den kan også være helt riktig, som lønna til lederen. Da skal den bli stående, og du velger et mål som tåler den.

      ### Skjeve fordelinger
      Lønn, formue, boligpriser og ventetid har noe til felles: Det finnes en nedre grense, men nesten ingen øvre. Da får fordelingen en lang hale til høyre, og snittet blir høyere enn medianen. Lyttetidene i 5A var motsatt. Der var det umulig å høre mer enn 42 minutter, så halen gikk mot null.`,
      { rad: [{ f: skjev(false, "median", "snitt"), t: "Lønn: noen få svært høye. Snittet er høyest." }, { f: skjev(true, "median", "snitt"), t: "Lyttetid: noen få svært lave. Snittet er lavest." }], t: "Halen drar snittet til seg." },
      D`### Hvilket mål til hvilket spørsmål?`,
      { tab: [["Du vil vite", "Bruk", "Fordi"], ["hva en vanlig person tjener", "medianen", "noen få høye drar ikke"], ["hvor mye mat dere trenger til alle", "snittet", "snitt ganger antall gir summen"], ["hvilken skostørrelse butikken bør ha mest av", "typetallet", "snittet 41,3 finnes ikke"], ["om bussen er til å stole på", "et spredningsmål", "midten sier ingenting om det"]], t: "Spørsmålet kommer først, så målet." },
      { regel: D`Bruk **gjennomsnitt og standardavvik** når verdiene er jevnt fordelt på begge sider av midten, eller når du trenger summen.

        Bruk **median og kvartilbredde** når fordelingen er skjev eller har uteliggere.

        Er snitt og median svært ulike, oppgir du begge og sier hvorfor.`, navn: "To par som hører sammen" },
      { eks: D`En festival venter 600 gjester. Året før drakk hver gjest 1,8 liter vann i snitt, og medianen var 1,5 liter. Hvor mye vann bør de bestille?`, los: [
        D`Vi trenger en *sum*, og da er det snittet som gjelder: $600\cdot 1,8=1\,080$ liter.`,
        D`Bruker de medianen, bestiller de 900 liter. Da går de tomme, for noen drikker mye mer enn medianen.`] },
      D`### Å velge med vilje
      Alle tallene kan være sanne og likevel villede. Et firma som vil ansette folk, oppgir snittet på 50 000 kr. Et firma som vil vise at lønna er moderat, oppgir medianen på 43 000 kr. Når du leser et «gjennomsnitt», er det derfor to spørsmål som er verdt å stille: *Hva er medianen? Hvem valgte tallet, og hva ville de ha oss til å tro?*`,
      { feil: D`Medianen er bedre enn gjennomsnittet.`, rett: D`Den er bedre til *noen* spørsmål. Skal du finne ut hvor mye lønn firmaet betaler i alt, hjelper medianen deg ikke i det hele tatt. Snittet gir svaret med en gang: $10\cdot 50\,000=500\,000$ kr i måneden.` },
      { snakk: D`- Kommunen skriver at «gjennomsnittlig ventetid er 12 dager». Hva vil du vite før du vet om det er bra?
        - Når er typetallet det eneste sentralmålet som gir mening? Tenk på farger og favorittfag.
        - En lærer sier at klassen har 3,8 i snitt. Finn to helt ulike klasser som kan skjule seg bak det tallet.` }
    ], oppg: [
      O(1, D`Velg gjennomsnitt, median eller typetall: a) Hvor mange stoler per bord er mest vanlig? b) Hva koster en typisk bolig i byen? c) Hvor mye brukte klassen i alt på turen, når det var 28 elever?`, D`a) Typetall b) Median c) Gjennomsnitt, ganget med 28`),
      O(1, D`Snittet er 34, og medianen er 21. Har datasettet noen svært høye eller noen svært lave verdier?`, D`Noen svært høye. De drar snittet opp.`),
      O(2, D`Ventetiden på en legevakt en kveld, i minutter: 12, 15, 18, 20, 22, 25, 28, 31, 35, 184. a) Finn snitt og median. b) Hvilket av dem ville du skrevet på en tavle i venterommet?`, D`a) Snitt 39, median 23,5. b) Medianen, men gjerne med «noen må vente mye lenger».`),
      O(3, D`Hvilket spredningsmål passer best til ventetidene 12, 15, 18, 20, 22, 25, 28, 31, 35 og 184 minutter? Regn det ut.`, D`Kvartilbredden: $31-18=13$ minutter. Variasjonsbredden på 172 og standardavviket er nesten bare bestemt av den ene på 184.`),
      O(3, D`En nettbutikk skriver: «Kundene gir oss 4,1 av 5 i snitt.» Fordelingen er 70 femmere, 5 firere, 2 treere, 3 toere og 20 enere. a) Kontroller snittet. b) Hva skjuler det?`, D`a) $\frac{350+20+6+6+20}{100}=4,02$. De har rundet av litt vennlig. b) At hver femte kunde har gitt laveste karakter. Folk er enten svært fornøyde eller svært misfornøyde.`),
      O(4, D`En fagforening og en arbeidsgiver er uenige om lønnsveksten. De ti ansatte tjente i fjor 36, 38, 39, 41, 42, 44, 46, 48, 52 og 114 tusen kr. I år har alle fått 1 tusen mer, unntatt lederen, som har fått 21 tusen mer. Regn ut veksten i snitt og i median, og forklar hvem som vil bruke hvilket tall.`, D`Snittet går fra 50 til 53, altså 6,0 %. Medianen går fra 43 til 44, altså 2,3 %. Arbeidsgiveren kan vise til 6 %, og fagforeningen til 2,3 %. Begge er riktige.`),
      O(5, D`Kan medianen synke når alle verdiene unntatt én blir høyere? Kan gjennomsnittet det? Bruk et eksempel med fem tall.`, D`Gjennomsnittet kan: 1, 2, 3, 4, 90 har snitt 20. Blir det 2, 3, 4, 5, 6, er snittet 4. Medianen gikk fra 3 til 4. Den kan også synke: 1, 2, 3, 4, 5 der treeren blir til 0, og de andre øker med 0,1, gir 0, 1,1, 2,1, 4,1, 5,1 med median 2,1.`)
    ] },
/* ---------------------------------------------------------------- 5E */
  { navn: "Dommen, og test deg selv", km: "KM452 KM451", inn: [
      D`Statistisk sentralbyrå regner hvert år ut hva folk i Norge tjener. For 2025 ser det slik ut:`,
      { tab: [["Månedslønn i 2025", "Kroner"], ["Nedre kvartil", "45 650"], ["Median", "55 800"], ["Gjennomsnitt", "62 070"], ["Øvre kvartil", "69 940"]], t: "Alle ansatte, regnet om til heltid. Kilde: SSB, tabell 11418." },
      { eks: D`Bruk tallene til å avgjøre påstanden: «Halvparten av oss tjener under snittet.»`, navn: "Påstand 5", los: [
        D`Halvparten tjener under *medianen*, 55 800 kr. Det er det medianen er.`,
        D`Snittet er 6 270 kr høyere. Alle som ligger mellom 55 800 og 62 070 kr, tjener mer enn medianen, men mindre enn snittet. De kommer i tillegg til halvparten.`,
        D`Altså er det flere enn 50 % som ligger under snittet. SSB har regnet ut at det er 63 %.`,
        D`Vi kunne også ha sett grensene uten hjelp: Snittet ligger mellom medianen og øvre kvartil, så andelen må være mellom 50 % og 75 %.`] },
      { f: (() => { const X = v => 20 + (v - 40000) / 40000 * 440; let s = L(8, 92, 474, 92); [[45650, "nedre kvartil", "45 650", "bla", -22, "middle"], [55800, "median", "55 800", "gronn", -6, "end"], [62070, "snitt", "62 070", "rod", 6, "start"], [69940, "øvre kvartil", "69 940", "bla", 6, "start"]].forEach(([v, n, t, f, dx, a], i) => { s += L(X(v), 92, X(v), i === 2 ? 30 : 58, { f, b: 3 }) + tx(X(v) + dx, i === 2 ? 22 : 34, n, { s: 15.5, f, a }) + tx(X(v) + dx, i === 2 ? 40 : 52, i === 2 ? "" : t, { s: 15.5, f, a }); }); s += [["25 %", 40000, 45650], ["25 %", 45650, 55800], ["25 %", 55800, 69940], ["25 %", 69940, 80000]].map(([t, p, q], i) => R(X(p), 92, X(q) - X(p), 26, "bla", { o: i % 2 ? .3 : .14, k: "none" }) + F.tx((X(p) + X(q)) / 2, 110, t, { s: 15 })).join(""); return svg(480, 126, s, "Linje over månedslønn med nedre kvartil 45 650, median 55 800, snitt 62 070 og øvre kvartil 69 940. En fjerdedel av folk er i hver del", 560); })(), t: "Snittet ligger et godt stykke til høyre for medianen. Mellom dem er det mange." },
      { f: dom(5), t: "Nå er påstanden sann. Den er også nesten uten innhold, for den gjelder alle datasett." },
      D`«Så var det ikke noe poeng i den, da», sa Tarjei. Nasrin mente det motsatte. Poenget lå i det de strøk. Når noen hører at de tjener mindre enn snittet, tror mange at de ligger i den dårligste halvdelen. Den som tjener 58 000 kr, gjør ikke det. Lønna er lavere enn snittet og høyere enn det de fleste har.

      Det finnes også datasett der det er omvendt. Av de 20 lytterne i 5A hørte 12 på i mer enn 26,8 minutter. Der var altså 60 % *over* snittet. Hvilken vei det går, avhenger av hvor halen er.

      ### Hva du kan bruke tallene til
      Kvartilene gjør det lett å plassere en lønn. Noen som tjener 47 000 kr i måneden, ligger mellom nedre kvartil og medianen. Minst en fjerdedel tjener mindre, og minst halvparten tjener mer. En på 72 000 kr er blant den fjerdedelen som tjener mest.

      Men les også den lille teksten under tabellen: *Alle ansatte, regnet om til heltid.* Den som jobber halv stilling, får altså ikke det tallet på konto. Unge, gamle, nyutdannede og direktører er blandet sammen. Vil du vite hva du kan regne med i ditt eget yrke, finner du tall for enkeltyrker hos SSB. Sammenligner du deg med hele landet, sammenligner du deg med noen som ikke finnes.

      ### Test deg selv
      Oppgavene er blandet. Spør først hva slags spørsmål det er: midten, spredningen eller summen? Se så på om fordelingen er skjev. Da har du som regel valgt mål før du har begynt å regne på noe.`,
      { tab: [["Mål", "Slik finner du det", "Tåler uteliggere?"], ["Gjennomsnitt", "sum delt på antall", "nei"], ["Median", "den midterste når de er sortert", "ja"], ["Variasjonsbredde", "største minus minste", "nei"], ["Kvartilbredde", "øvre minus nedre kvartil", "ja"], ["Standardavvik", "roten av snittet av kvadrerte avvik", "nei"]], t: "De fem målene du trenger." }
    ], oppg: [
      O(1, D`Finn snitt, median og variasjonsbredde: 6, 2, 9, 4, 4.`, D`5, 4 og 7`),
      O(1, D`Et boksplott for A går fra 10 til 50 med boks fra 25 til 35. For B går det fra 20 til 40 med boks fra 22 til 38. Hvilken har størst variasjonsbredde, og hvilken har størst kvartilbredde?`, D`A har størst variasjonsbredde (40 mot 20). B har størst kvartilbredde (16 mot 10).`),
      O(2, D`Finn median, kvartiler og kvartilbredde: 1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 20.`, D`Median 4 (nummer 6). Nedre halvdel 1, 2, 2, 3, 4 gir 2. Øvre halvdel 5, 6, 6, 7, 20 gir 6. Kvartilbredden er 4.`),
      O(3, D`Et trinn har 18 elever i A med snittkarakter 4,3 og 27 elever i B med snitt 3,8. Finn snittet for alle 45.`, D`$\frac{18\cdot 4,3+27\cdot 3,8}{45}=\frac{180}{45}=4,0$.`),
      O(3, D`Anslå gjennomsnitt og median: $[0;\,20⟩$: 10 personer. $[20;\,40⟩$: 25 personer. $[40;\,80⟩$: 15 personer.`, D`Snitt: $100+750+900=1\,750$, og $\frac{1\,750}{50}=35$. Median: nummer 25 gir $20+\frac{15}{25}\cdot 20=32$.`),
      O(4, D`To snekkere kapper lister på 60 cm. A: 59,9, 60,0, 60,1, 60,0, 60,0. B: 59,5, 60,6, 60,0, 59,6, 60,3. a) Vis at begge har snitt 60,0. b) Finn standardavvikene. c) Hvem ville du latt kappe listene i stua di?`, D`a) Summen er 300,0 for begge. b) A: $\sqrt{\frac{0,02}{5}}\approx 0,06$ cm. B: $\sqrt{\frac{0,86}{5}}\approx 0,41$ cm. c) A. Snittet er likt, men listene til B passer ikke sammen.`),
      O(4, D`Rett påstanden, og begrunn: «En vanlig husholdning i Norge har en nettoformue på 3,9 millioner kroner.» I 2024 var snittet 3 890 400 kr. Halvparten av husholdningene hadde mindre enn 1 955 700 kr (kilde: SSB). Nettoformue er det du eier, minus det du skylder.`, D`For eksempel: «En vanlig husholdning i Norge har en nettoformue på omtrent *2* millioner kroner.» Medianen er 1 955 700 kr. Snittet er nesten dobbelt så høyt fordi noen få eier svært mye. Å bytte ut «En vanlig husholdning» med «Husholdningene» og legge til «i snitt» er også riktig.`),
      O(5, D`Et datasett med 20 verdier har snitt 50 og standardavvik 0. Du legger til én verdi, 71. a) Hva blir det nye snittet? b) Finn det nye standardavviket. c) Hva blir medianen og kvartilbredden?`, D`a) $\frac{1\,000+71}{21}=51$. b) 20 verdier avviker med 1 og én med 20: $\sqrt{\frac{20+400}{21}}=\sqrt{20}\approx 4,47$. c) Medianen er 50 og kvartilbredden 0. De merker ikke den nye verdien.`)
    ] }
  ],
  sam: [
    D`**Gjennomsnitt:** sum delt på antall. **Median:** den midterste når tallene er sortert. **Typetall:** det det er flest av.`,
    D`**To grupper:** Finn summen i hver gruppe først. Snittet av to snitt er bare riktig når gruppene er like store.`,
    D`**Spredning:** variasjonsbredde, kvartilbredde og standardavvik.`,
    D`**Gruppert materiale:** Bruk klassemidtpunktet. I et histogram er arealet frekvensen, så høyden er frekvens delt på klassebredde.`,
    D`**Skjev fordeling:** Halen drar snittet til seg. Median og kvartilbredde tåler uteliggere.`,
    D`**Trenger du summen,** er det snittet du skal bruke.`],
  samf: boks([["", [1, 6.5, 37, 42, 42]]], 0, 45, 5, { b: 480, enhet: "Lyttetid i minutter: nedre kvartil 6,5, median 37 og øvre kvartil 42" }) }
]];
}
