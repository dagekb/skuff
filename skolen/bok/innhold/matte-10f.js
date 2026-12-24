/* Matte 10, kapittel 6: Personlig økonomi, første del (6A–6D). Resten av kapitlet (6E–6H, sammendrag) står i matte-10g.js, som legger delkapitlene til dette kapitlet.
   Kilder, hentet i desember 2026:
   - Merverdiavgift 2026 (25 % og 15 % på mat), registreringsgrensen på 50 000 kr og frikort: Skatteetaten.
   - Skatt 2027: alminnelig inntekt 22 %, personfradrag 121 155, minstefradrag 46 % (høyst 99 500), trygdeavgift 7,5 % (nedre grense 99 650), trinnskatt 1,7 % fra 235 150, 4,0 % fra 331 050, 13,7 % fra 754 050: Regjeringen og Skatteetaten.
   - Feriepenger 10,2 % og 12 %: ferieloven § 10.
   - Innskuddsrente (snitt for året) 2021 0,36 · 2022 0,93 · 2023 2,47 · 2024 3,34 · 2025 3,29, oktober 2026 3,19 %. Kredittkort med rentebærende gjeld 22,7 % (3. kvartal 2026). KPI: Statistisk sentralbyrå.
   - Bitcoin i dollar ved årsslutt (avrundet til nærmeste 100): 2020 28 900 · 2021 46 200 · 2022 16 500 · 2023 42 300 · 2024 93 600 · 2025 87 600: Binance.
   - Gebyrer ved inkasso fra 1. januar 2027 (purregebyr 38 kr, forsinkelsesrente 12,5 %): Virke.
   - Førpris: prisopplysningsforskriften § 9 a. Lotto: halvparten av innsatsen går til premier (Store norske leksikon, 2024). */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
// Lønnsslippen til Malene
const SLIPP = () => tabell([["Lønn for juli 2026", "Antall", "Sats", "Kroner"], ["Timelønn", "112", "175,00", "19 600,00"], ["Helgetillegg", "16", "40,00", "640,00"], ["*Brutto lønn*", "", "", "*20 240,00*"], ["Skattetrekk (frikort)", "", "", "0,00"], ["*Utbetalt*", "", "", "*20 240,00*"], ["Opptjente feriepenger, 10,2 %", "", "", "2 064,48"]]);
// Gjelden på kredittkortet måned for måned
const GJELD = b => { const u = [[0, 15000]]; let g = 15000; for (let i = 1; i <= 24 && g > 0; i++) { g = Math.max(0, g * 1.017 - b); u.push([i, g]); } return u; };
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Personlig økonomi", laer: [
    "Regne ut hva et kjøp egentlig koster, og kjenne rettighetene dine",
    "Lese en lønnsslipp og regne ut skatt",
    "Sammenlikne måter å spare på, med rente, prisstigning og risiko",
    "Regne ut hva kreditt, avbetaling og lån koster",
    "Lage et budsjett og sammenlikne det med et regnskap",
    "Planlegge, gjennomføre og presentere en undersøkelse om økonomi"],
  inn: [D`I mars kom våren, og med den kundene: åtte reparasjoner og fem solgte sykler på en måned. Mellom slagene satt de på kontoret, og praten gikk om deres egne penger. Malene hadde fått sommerjobb. Khalid sparte til moped. Broren til Jesper hadde en regning han ikke likte å snakke om. Amira skulle bo på hybel til høsten.

    Fire venner, fire ulike spørsmål, og alle handlet om det samme: Lønner det seg? I dette kapitlet får du verktøyene til å svare. Satser og priser endrer seg hvert år, og derfor står det årstall ved dem. Regnemåtene varer lenger. I hvert avsnitt står det hvor du finner de nye tallene.`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Kjøpe og selge", ferd: ["m10-handel"], antall: [1, 1, 1, 1, 1], inn: [
      D`Runde to selger en voksensykkel for 900 kroner. Hvor mye av det er fortjeneste? Sykkelen kostet 50 kroner å kjøpe inn, delene kostet 220, og Khalid brukte 3 timer på den. Da er det $900-50-220=630$ kroner igjen til tre timers arbeid, eller 210 kroner i timen. Men strøm, plakater og verktøy er ikke trukket fra. De kostnadene hører ikke til én bestemt sykkel. De må deles på alle.

      Kostnader som øker for hver vare, kaller vi **variable**. De som kommer uansett, kaller vi **faste**. Det du sitter igjen med når alle kostnadene er trukket fra, er **overskuddet**.

      ### Hva er avslaget egentlig verdt?
      Når du selv er kunden, begynner regningen med førprisen. I Norge er førprisen etter reglene den *laveste* prisen butikken har brukt de siste 30 dagene før salget. En butikk kan altså ikke sette opp prisen på mandag og gi stort avslag på fredag. Står det «før 1499, nå 899», er avslaget $\frac{1499-899}{1499}=\frac{600}{1499}\approx 0,40$, altså 40 %.

      Det viktigste tallet er likevel ikke prosenten. Du *sparer* ikke 600 kroner på å kjøpe noe du ellers ikke ville kjøpt. Du bruker 899.`,
      { eks: D`To pakker med kjedeolje: 100 mL koster 89 kroner og 400 mL koster 249 kroner. Hvilken lønner seg?`, los: [
        D`Regn om til samme mengde: $89\cdot 4=356$ kroner for 400 mL av den lille. Den store er billigst per milliliter.`,
        D`Trenger verkstedet bare 150 mL før det stenger, koster to små 178 kroner. Da er det dyrere å kjøpe den store.`,
        D`*Enhetsprisen* svarer på hva som er billigst per enhet. Du må selv svare på hvor mange enheter du får brukt.`] },
      D`### Merverdiavgift
      I nesten alle priser i butikken er det med en avgift til staten, **merverdiavgiften** eller momsen. I 2026 er den 25 % på de fleste varer og 15 % på mat. Butikken legger den til sin egen pris. En lampe til 1000 kroner uten avgift koster 1250 i butikken.

      Hvor stor del av butikkprisen er avgift? Ikke 25 %. Prisen i butikken er 125 % av prisen uten, så $\frac{25}{125}=\frac{1}{5}=20$ % av det du betaler, går til avgiften.`,
      { f: stang([{ navn: "uten", d: [[250, "250", "bla"], [250, "250", "bla"], [250, "250", "bla"], [250, "250", "bla"]] }, { navn: "i butikken", d: [[250, "250", "bla"], [250, "250", "bla"], [250, "250", "bla"], [250, "250", "bla"], [250, "avgift", "gul"]] }], { alt: "Prisen uten avgift er fire like deler på 250 kroner. I butikken er det fem deler, og den femte er avgiften" }), t: "Avgiften er en firedel av prisen uten avgift, men en femdel av prisen i butikken." },
      D`Den som selger for under 50 000 kroner på tolv måneder, skal som hovedregel ikke ta avgift. Derfor er prisene til Runde to uten merverdiavgift.`,
      { regel: D`- Pris med avgift = pris uten · vekstfaktoren (1,25 eller 1,15 i 2026)
        - Pris uten avgift = pris med *delt på* vekstfaktoren
        - Avslag i prosent = avslaget i kroner delt på *førprisen*
        - Sammenlikn alltid per enhet, og husk frakt og gebyrer.`, navn: "Når du handler" },
      { feil: D`En vare koster 575 kr med 15 % avgift. Uten avgift: $575\cdot 0,85=488,75$ kr.`, rett: D`De 15 prosentene ble regnet av prisen *uten* avgift. $575:1,15=500$ kr. Kontroll: $500\cdot 1,15=575$.` },
      D`### Rettigheter er også penger
      Når du kjøper på nettet av en butikk, har du vanligvis 14 dagers *angrerett*. Den gjelder ikke når du handler i en fysisk butikk, selv om mange butikker frivillig lar deg bytte. Er det feil på varen, kan du *reklamere* i to år, og i fem år for ting som er ment å vare vesentlig lenger, for eksempel en sykkel eller en telefon. Det gjelder også når garantien fra butikken er kortere. Ta vare på kvitteringen.

      Selger du noe selv, må du fortelle om feil du kjenner til. Runde to skrev en lapp til hver sykkel: hva som var skiftet, og hva som burde skiftes snart. Det tok ti minutter og sparte dem for krangler. Mer om dette finner du hos Forbrukerrådet.`
    ], oppg: [
      O(1, D`Finn prisen: a) 1200 kr med 15 % avslag b) 640 kr uten merverdiavgift, sats 25 % c) 230 kr med avgift, sats 15 %. Hva er den uten?`, D`a) 1020 kr b) 800 kr c) 200 kr`),
      O(1, D`Fast eller variabel kostnad for et sykkelverksted? a) leie av lokalet b) bremseklosser c) forsikring d) betalingsgebyr per salg`, D`a) og c) faste, b) og d) variable`),
      O(2, D`En sykkel er kjøpt for 50 kr og har fått deler for 310 kr. Den selges for 400 kr. Hva er igjen til arbeidet? Det tok 2 timer. Lønte det seg?`, D`40 kr, altså 20 kr timen. Lite for arbeidet. Men uten salg ville både sykkelen og de 50 kronene vært tapt.`),
      O(2, D`Kaffe: 250 g til 49,90 kr, 500 g til 92 kr, eller «3 for 2» på 250 g. Finn kiloprisen for alle tre.`, D`199,60 kr, 184 kr og $\frac{2\cdot 49,90}{0,75}\approx 133$ kr. Tilbudet er billigst hvis du får brukt opp 750 g.`),
      O(3, D`Finn feilen: «Varen har 25 % avgift, så hvis avgiften forsvinner, blir den 25 % billigere.»`, D`Den blir 20 % billigere: $\frac{1}{1,25}=0,80$.`),
      O(3, D`Et klesmerke selger en jakke for 1800 kr. Innkjøpet koster 700 kr. I tillegg kommer 25 % avgift, og de faste kostnadene er 300 kr per jakke. Hva er overskuddet per jakke?`, D`Uten avgift: 1440 kr. $1440-700-300=440$ kr.`),
      O(4, D`En sykkelhjelm står til «før 1000, nå 600». Uka før kostet den 700. Hva skulle førprisen ha vært etter 30-dagersregelen, og hva er riktig avslag?`, D`700 kr (eller lavere, hvis den har kostet mindre de siste 30 dagene). $\frac{100}{700}\approx 14$ %, ikke 40 %.`),
      O(4, D`Khalid kan bestille deler fra utlandet for 620 kr pluss 90 kr i frakt. Når varen kommer til Norge, må han betale 25 % avgift av varen og frakten. I Hauksund koster de samme delene 870 kr. Hva lønner seg? Hva annet teller?`, D`$710\cdot 1,25=887,50$ kr. Hauksund er 17,50 kr billigere. I tillegg er det raskere og lettere å reklamere. Kommer det et gebyr fra transportøren, blir utlandet enda dyrere.`),
      O(5, D`En butikk vil gi 20 % avslag på alt, men fortsatt ha minst 30 % av salgsprisen igjen etter innkjøp. Innkjøpet er 60 kr. Hva må førprisen være? (Se bort fra avgift.)`, D`Salgsprisen $s$ må oppfylle $s-60\ge 0,3s$, så $s\ge 85,71$. Førprisen: $85,71:0,8\approx 107$ kr eller mer.`)
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Lønn og skatt", ferd: ["m10-okonomi"], antall: [1, 0, 0, 1, 0], inn: [
      D`Malene er 16 år og skal jobbe på en campingplass i juli. Slik blir lønnsslippen:`,
      { f: SLIPP() },
      D`**Bruttolønn** er det du har tjent før skatt. **Nettolønn** er det som kommer inn på kontoen. Malene har *frikort*. Det får du når du regner med å tjene høyst 100 000 kroner på hele året (grensen i 2026 og 2027). Da blir det ikke trukket noe skatt. Du får frikortet av Skatteetaten på nettet, og arbeidsgiveren henter det automatisk. Tjener du mer enn grensen uten å bestille skattekort, skal arbeidsgiveren trekke 50 % av resten.

      **Feriepenger** er lønn du får når du tar ferie året etter. Etter ferieloven er de minst 10,2 % av lønnen, og mange har avtaler som gir 12 %. Malene får dem altså i 2027, eller når hun slutter.`,
      { eks: D`Kontroller lønnsslippen til Malene. Hva ville hun fått utbetalt med 25 % skattetrekk?`, los: [
        D`Timelønn: $112\cdot 175=19\,600$. Tillegg: $16\cdot 40=640$. Brutto: 20 240 kroner.`,
        D`Feriepenger: $20\,240\cdot 0,102=2064,48$ kroner.`,
        D`Med 25 % trekk: $20\,240\cdot 0,75=15\,180$ kroner.`] },
      D`### Skatt i trinn
      Tjener du mer enn frikortgrensen, betaler du skatt. Skatten i Norge er satt sammen av tre deler. Tabellen viser satsene for 2027 for en som er mellom 17 og 69 år.`,
      { tab: [["Del", "Regnes av", "Sats"], ["Trygdeavgift", "hele lønnen", "7,5 %"], ["Skatt på alminnelig inntekt", "lønnen minus fradrag", "22 %"], ["Trinnskatt, trinn 1", "det som er mellom 235 150 og 331 050", "1,7 %"], ["Trinnskatt, trinn 2", "det som er mellom 331 050 og 754 050", "4,0 %"]], t: "Satser for 2027 (Skatteetaten). For høyere lønn er det flere trinn." },
      D`**Fradrag** er beløp du ikke betaler den midterste skatten av. Alle har *personfradraget*, 121 155 kroner i 2027. Alle med lønn har *minstefradraget*, som er 46 % av lønnen, men høyst 99 500 kroner.`,
      { eks: D`Hvor mye skatt betaler en som tjener 480 000 kroner i 2027?`, los: [
        D`Trygdeavgift: $480\,000\cdot 0,075=36\,000$.`,
        D`46 % av 480 000 er mer enn 99 500, så minstefradraget er 99 500. Alminnelig inntekt etter fradrag: $480\,000-99\,500-121\,155=259\,345$. Skatt: $259\,345\cdot 0,22\approx 57\,056$.`,
        D`Trinnskatt: $95\,900\cdot 0,017\approx 1630$ og $148\,950\cdot 0,04=5958$.`,
        D`Til sammen ca. 100 644 kroner, som er 21 % av lønnen. Igjen: rundt 31 600 kroner i måneden.`] },
      { f: graf({ x: [0, 700], y: [0, 180], b: 440, h: 270, steg: 100, stegY: 20, visY: 2, xnavn: "lønn (tusen kr)", ynavn: "skatt (tusen kr)", f: [{ f: x => { x *= 1000; const mf = Math.min(.46 * x, 99500), ai = Math.max(0, x - mf - 121155), t = (Math.max(0, Math.min(x, 331050) - 235150) * .017 + Math.max(0, x - 331050) * .04), ta = Math.max(0, Math.min(.075 * x, .25 * (x - 99650))); return (.22 * ai + t + ta) / 1000; } }], punkt: [{ x: 480, y: 100.6, farge: "rod" }] }), t: "Skatten i 2027 for ulike lønninger. Kurven blir brattere, men den hopper aldri." },
      { feil: D`«Jeg tjener 330 000. Får jeg høyere lønn, havner jeg på et høyere trinn, og da taper jeg på det.»`, rett: D`Bare kronene *over* grensen får den høyere satsen. For en som tjener 480 000, er skatten på den neste tusenlappen $22+7,5+4=33,5$ %. Da er det 665 kroner igjen av den. Du taper aldri på å tjene mer på denne måten.` },
      D`Skatten er med på å betale for skole, sykehus, veier, politi, pensjoner og mye annet. Hvor høy den bør være, og hvem som bør betale mest, er et politisk spørsmål som folk er uenige om. Regnestykket er det samme uansett hva du mener.

      Satsene vedtas av Stortinget hvert år. Søk etter «skattekalkulator» hos Skatteetaten (skatteetaten.no), så får du regnet ut for året du trenger. Bruk eksempelet over til å kontrollere at du forstår svaret.`,
      { regel: D`Nettolønn = bruttolønn − skattetrekk. Er trekket $p$ %, får du utbetalt $\left(1-\frac{p}{100}\right)$ av bruttolønnen. Skal du fra netto til brutto, *deler* du på den samme faktoren.`, navn: "Brutto og netto" }
    ], oppg: [
      O(1, D`Khalid jobber 14 timer i en butikk for 168 kr timen. Fire av timene er på en søndag med 50 % tillegg. Hva blir bruttolønnen?`, D`$14\cdot 168=2352$ og tillegg $4\cdot 84=336$. 2688 kr`),
      O(1, D`Hva er feriepengene av 32 000 kr med disse satsene? a) 10,2 % b) 12 %`, D`a) 3264 kr b) 3840 kr`),
      O(2, D`En lærling tjener 210 000 kr i 2027. Finn trygdeavgiften, minstefradraget og skatten på alminnelig inntekt.`, D`15 750 kr. 46 % av 210 000 er 96 600. $210\,000-96\,600-121\,155$ er negativt, så skatten på alminnelig inntekt er null.`),
      O(2, D`Brutto er 34 000 kr og netto 25 500 kr. Hvor mange prosent er trukket?`, D`$\frac{8500}{34\,000}=25$ %`),
      O(3, D`Regn ut hele skatten for en lønn på 300 000 kr i 2027. Hvor mange prosent av lønnen er det?`, D`Trygdeavgift 22 500. Alminnelig: $(300\,000-99\,500-121\,155)\cdot 0,22\approx 17\,456$. Trinnskatt: $64\,850\cdot 0,017\approx 1102$. Til sammen ca. 41 058 kr, 13,7 %.`),
      O(3, D`Lønn A: 215 kr timen og 10,2 % feriepenger. Lønn B: 212 kr timen og 12 % feriepenger. Hva gir mest når feriepengene regnes med?`, D`A: $215\cdot 1,102\approx 236,93$. B: $212\cdot 1,12=237,44$. B gir litt mer.`),
      O(4, D`Søsteren til Amira tjener 480 000 kr og blir spurt om å jobbe ekstra for 6000 kr. Hvor mye får hun beholde? Bruk satsen for den neste kronen.`, D`$6000\cdot 0,665=3990$ kr`),
      O(4, D`Se på grafen over skatten. Hvorfor er kurven nesten flat i starten og bratt til høyre? Forklar med fradragene og trinnene.`, D`Under ca. 100 000 er det ingen skatt. Så kommer bare trygdeavgiften, til fradragene er brukt opp (litt over 224 000). Etterpå kommer 22 % i tillegg, og så trinnene. Hver del legger til mer per krone.`),
      O(5, D`Tenk deg to land. I det ene betaler alle 25 % av hele lønnen. I det andre betaler du ingenting av de første 200 000 kr og 40 % av resten. For hvilken lønn er skatten lik? Hvem tjener på hvilket system?`, D`$0,25x=0,4(x-200\,000)$ gir $x\approx 533\,000$ kr. De som tjener mindre, betaler mindre i det andre landet. De som tjener mer, betaler mindre i det første.`)
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Sparing og risiko", ferd: ["m10-sparing"], antall: [1, 1, 1, 0, 1], inn: [
      D`Khalid vil kjøpe en brukt moped til 14 000 kroner og kan legge av 900 kroner i måneden. Uten renter tar det $14\,000:900\approx 15,6$, altså 16 måneder. Hva betyr rentene?

      Renta på vanlige bankinnskudd var i gjennomsnitt 3,19 % per år i oktober 2026, ifølge SSB. Det er omtrent $\frac{3,19}{12}\approx 0,266$ % i måneden. Et regneark kan følge kontoen:`,
      { f: ark([["Måned", "Renter", "På konto"], ["1", "0", "900"], ["2", "=C2*0,0319/12", "=C2+B3+900"], ["3", "=C3*0,0319/12", "=C3+B4+900"]], ["B3", "C3"]), t: "Kopier de to siste formlene nedover til kolonne C passerer 14 000." },
      D`Etter 16 måneder står det omtrent 14 690 kroner der. Han har satt inn 14 400, så rentene er 290 kroner. På kort tid er det altså *beløpet du sparer* som betyr mest. Renta betyr mye først når pengene får stå lenge.`,
      { eks: D`En som er 25 år, sparer 6000 kroner hvert år i 40 år. Hvor mye blir det med 0 %, 3 % og 5 % vekst i året?`, los: [
        D`0 %: $40\cdot 6000=240\,000$ kroner.`,
        D`3 %: Regnearket gir omtrent 466 000. 5 %: omtrent 761 000.`,
        D`Fra 3 til 5 er det bare to prosentpoeng, men resultatet blir 295 000 kroner større. De første innskuddene får vokse i 40 år, og $1,05^{40}\approx 7$ mens $1,03^{40}\approx 3,3$.`] },
      D`### Vokser pengene fortere enn prisene?
      Tenk deg at du satte 10 000 kroner i banken ved starten av 2021 og lot dem stå i fem år. Du fikk renter hvert år, men prisene steg også:`,
      { tab: [["År", "Rente", "Prisvekst", "På konto", "Verdt i 2020-kroner"], ["2021", "0,36 %", "3,4 %", "10 036", "9703"], ["2022", "0,93 %", "5,8 %", "10 129", "9255"], ["2023", "2,47 %", "5,5 %", "10 380", "8990"], ["2024", "3,34 %", "3,2 %", "10 726", "9003"], ["2025", "3,29 %", "3,0 %", "11 079", "9029"]], t: "Snittrente på bankinnskudd og endring i KPI. Kilde: SSB. Tallene i siste kolonne er omtrentlige." },
      D`Kontoen *vokste* med 1079 kroner, men pengene kunne kjøpe omtrent 10 % mindre. Forholdet mellom vekstfaktorene, for eksempel $\frac{1,0247}{1,055}$ i 2023, gir **realrenta**. Den kan være negativ. Likevel er banken tryggere enn en skuff: Der ville pengene tapt seg enda mer. Innskudd i norske banker er dessuten sikret opp til en viss grense hvis banken går konkurs.

      ### Mer avkastning, mer risiko
      Kjøper du en andel i et **fond**, eier du en liten bit av mange selskaper. Over lang tid har det som regel gitt mer enn banken, men verdien kan falle mye, og ingen vet når. Derfor passer det dårlig for penger du skal bruke snart.

      Noen ting svinger mye mer. Her er prisen på én bitcoin i dollar ved slutten av hvert år:`,
      { tab: [["År", "Pris", "Endring"], ["2020", "28 900", ""], ["2021", "46 200", "+60 %"], ["2022", "16 500", "−64 %"], ["2023", "42 300", "+156 %"], ["2024", "93 600", "+121 %"], ["2025", "87 600", "−6 %"]], t: "Avrundede tall. Kilde: kryptobørsen Binance." },
      D`Etter fallet i 2022 måtte prisen stige med 180 % for å komme tilbake, for $\frac{46\,200}{16\,500}=2,8$. Tabellen sier ingenting om neste år. Den som kjøpte ved slutten av 2020, tjente mye. Den som kjøpte ved slutten av 2021 og måtte selge et år senere, hadde 36 kroner igjen av hver hundrelapp. Finanstilsynet advarer om at kryptovaluta har svært høy risiko, og at du kan tape alt.

      **Pengespill** er ikke sparing. I Lotto går omtrent halvparten av innsatsen til premier. Den som spiller for 100 kroner i uka i mange år, må derfor i gjennomsnitt regne med å tape rundt 50 av dem. Noen få vinner, og det er de du hører om. Pengespill har 18-årsgrense fordi det kan bli vanskelig å stoppe. *Hjelpelinjen* gir gratis hjelp, også til dem som står nær en som spiller.`,
      { regel: D`1. Penger du skal bruke snart eller kan få bruk for, bør stå på konto.
        2. Lang tid og regelmessige beløp betyr mer enn å treffe riktig dag.
        3. Høyere avkastning betyr høyere risiko. Lover noen det ene uten det andre, er det et faresignal.
        4. Sammenlikn alltid med prisveksten.`, navn: "Når lønner det seg å spare hvor?" }
    ], oppg: [
      O(1, D`Hva blir renta på ett år? a) 8000 kr til 3 % b) 25 000 kr til 2,4 % c) 1500 kr til 4,5 %`, D`a) 240 kr b) 600 kr c) 67,50 kr`),
      O(1, D`Du legger av 350 kr i måneden. Hvor lang tid tar det å spare 5000 kr uten renter?`, D`$5000:350\approx 14,3$, altså 15 måneder`),
      O(2, D`20 000 kr står til 3 % rente i 6 år. Hvor mye er det blitt? Hvor mye av det er renter?`, D`$20\,000\cdot 1,03^6\approx 23\,881$ kr. 3881 kr er renter.`),
      O(2, D`Skriv regnearkformlene for en konto med 2,5 % rente per år og et innskudd på 4000 kr ved *slutten* av hvert år. Fjorårets sum står i B2.`, D`=B2*1,025+4000`),
      O(3, D`Tabellen viser at kontoen vokste hvert år, men at kjøpekraften falt til 2023 og så steg litt. Hvorfor snudde det i 2024?`, D`Da ble renta (3,34 %) høyere enn prisveksten (3,2 %), så realrenta ble positiv.`),
      O(3, D`Noen tilbyr «garantert 10 % i måneden, helt uten risiko». Hvor mye ville 1000 kr blitt på to år? Hvorfor er det et faresignal?`, D`$1000\cdot 1,1^{24}\approx 9850$ kr. Ingen seriøse kan garantere så høy avkastning. Slike løfter er vanlige i svindel.`),
      O(4, D`En BSU-konto er for boligsparing. I 2026 kan du sette inn høyst 27 500 kr i året og få 10 % av det trukket fra skatten, hvis du betaler skatt. Anta 3 % rente. Hvor mye bedre er det enn en vanlig konto med samme rente det første året?`, D`2750 kr i spart skatt. Renta er lik på begge. Men pengene er låst til bolig, og du må ha skatt å trekke fra.`),
      O(4, D`En kryptovaluta stiger 60 %, faller 64 % og stiger så 156 %. Hva er samlet vekstfaktor? Hvor mye hadde du tapt om du solgte etter det andre året?`, D`$1,6\cdot 0,36\cdot 2,56\approx 1,47$. Etter to år er faktoren 0,576, altså et tap på 42 %.`),
      O(5, D`Søsken A sparer 6000 kr i året fra 20 til 30 år (ti innskudd) og lar pengene stå til 60. Søsken B sparer 6000 kr i året fra 30 til 60 år (tretti innskudd). Begge får 5 %. Hvem har mest ved 60? Bruk regneark, og skriv ned hva du antok om når på året innskuddene kommer.`, D`Med innskudd ved starten av året: A har ca. 79 200 kr ved 30 og $79\,200\cdot 1,05^{30}\approx 342\,000$ ved 60. B har ca. 419 000 kr. B har mest, men har satt inn tre ganger så mye.`)
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Kreditt og gjeld", ferd: ["m10-kreditt"], antall: [1, 1, 1, 1, 1], inn: [
      D`Broren til Jesper er 19 år. Etter flyttingen til egen leilighet skylder han 15 000 kroner på et kredittkort. Hver måned får han en regning med et **minstebeløp** på 300 kroner. Han betaler det, og gjelden er der fortsatt.

      Et kredittkort er et lån. Betaler du *hele* regningen ved forfall, koster det vanligvis ingenting. Lar du noe stå, løper det rente av hele beløpet. Snittrenta på kredittkortgjeld med renter var 22,7 % per år i 3. kvartal 2026, ifølge SSB. Vi regner med 1,7 % per måned, som er litt under det.`,
      { eks: D`Hvor mye går til renter og avdrag den første måneden hvis broren betaler 300, 500 eller 1500 kroner?`, los: [
        D`Renter: $15\,000\cdot 0,017=255$ kroner, uansett hvor mye han betaler.`,
        D`**Avdraget** er resten, altså det gjelden synker med: 45, 245 eller 1245 kroner.`,
        D`Betaler han 300 kroner, går 85 % av pengene til renter.`] },
      { f: kurve([["300 kr", GJELD(300), "rod"], ["500 kr", GJELD(500), "oransje"], ["1500 kr", GJELD(1500), "gronn"]], { x: [0, 24], y: [0, 16000], steg: 3, stegY: 4000, b: 440, h: 270 }), t: "Gjelden måned for måned når han betaler 300, 500 eller 1500 kroner." },
      { tab: [["Betaler per måned", "Tid", "Til sammen", "Lånet koster"], ["300 kr", "113 måneder", "33 763 kr", "18 763 kr"], ["500 kr", "43 måneder", "21 160 kr", "6160 kr"], ["1000 kr", "18 måneder", "17 465 kr", "2465 kr"], ["1500 kr", "12 måneder", "16 581 kr", "1581 kr"]], t: "15 000 kroner med 1,7 % rente per måned, når kortet ikke brukes til noe nytt." },
      D`Med 300 kroner i måneden tar det over ni år, og han betaler mer enn det dobbelte av det han lånte. Minstebeløpet er altså lavt av en grunn: Den som låner bort pengene, tjener mest når det går sakte. Broren satte opp en plan med 1500 kroner i måneden og klippet kortet i to.

      ### Hva koster det per år?
      1,7 % i måneden høres lite ut. På et år blir det $1,017^{12}\approx 1,224$, altså 22,4 %. **Effektiv rente** er den samlede kostnaden per år når rentes rente og alle gebyrer er regnet med. Det er det eneste tallet som gjør at to lån kan sammenliknes. Långivere har plikt til å oppgi den.`,
      { eks: D`En telefon koster 7990 kroner. På avbetaling er den «bare 389 kroner i måneden» i 24 måneder, pluss 295 kroner i etableringsgebyr. Hva koster det å vente med å betale?`, los: [
        D`Til sammen: $24\cdot 389+295=9631$ kroner.`,
        D`Kreditten koster $9631-7990=1641$ kroner, omtrent 21 % av prisen.`,
        D`Legger du av 389 kroner i måneden først, har du råd til telefonen etter 21 måneder og sparer hele kostnaden. Men da må du vente.`] },
      { feil: D`«Rentefritt i 12 måneder» betyr at det er gratis.`, rett: D`Se etter gebyrer og hva som skjer etterpå. Med 45 kroner i gebyr per måned har du betalt 540 kroner. Er ikke alt nedbetalt når tiden er ute, begynner ofte en høy rente å løpe.` },
      D`### Når regningen ikke blir betalt
      Betaler du for sent, kan det komme et purregebyr. Fra 1. januar 2027 er det 38 kroner, og forsinkelsesrenta er 12,5 % per år. Går det enda lenger, kan kravet sendes til **inkasso**. Da kommer det salær i tillegg, og en regning på 400 kroner kan bli dobbelt så stor. Til slutt kan pengene trekkes av lønnen, og en *betalingsanmerkning* gjør det vanskelig å få telefonabonnement, leie bolig eller låne penger.

      Kan du ikke betale, er det viktigste rådet å *ta kontakt med den du skylder penger, før forfall*. Mange får utsatt fristen eller delt opp regningen. NAV gir gratis råd om gjeld. Å låne nytt for å betale gammelt er sjelden en løsning.

      Du må være 18 år for å få kreditt. Er du yngre, kan du verken få kredittkort eller avbetaling på egen hånd. Alle over 18 kan se sin egen usikrede gjeld i gjeldsregistrene på nettet.`,
      { regel: D`- Renter = restgjelden · renta for perioden
        - Avdrag = det du betaler − rentene
        - Ny restgjeld = gammel restgjeld − avdraget
        - Kostnaden ved lånet = alt du betaler − det du lånte`, navn: "Regne på et lån" }
    ], oppg: [
      O(1, D`Du skylder 6000 kr med 1,5 % rente per måned og betaler 700 kr. Hvor mye er renter og avdrag, og hva er restgjelden?`, D`90 kr renter, 610 kr avdrag. 5390 kr`),
      O(1, D`En sofa koster 9900 kr kontant eller 36 terminer på 329 kr. Hva koster avbetalingen ekstra?`, D`$36\cdot 329=11\,844$ kr, altså 1944 kr ekstra`),
      O(2, D`Hvor mange prosent er det per år når månedsrenta er slik? a) 1 % b) 2 % c) 2,5 %, D`a) 12,7 % b) 26,8 % c) 34,5 %`),
      O(2, D`Hva skjer med gjelden til broren hvis han betaler 255 kr i måneden? Og 200 kr?`, D`Med 255 kr står den stille på 15 000 for alltid. Med 200 kr vokser den, for rentene er større enn det han betaler.`),
      O(3, D`Du låner 3000 kr i én måned. Gebyret er 95 kr, og renta er 1,5 %. Hvor mange prosent koster lånet den måneden? Hvorfor blir den effektive renta per år så høy?`, D`$95+45=140$ kr, som er 4,7 %. $1,0467^{12}\approx 1,73$: over 70 % i året. Gebyret er stort sammenliknet med beløpet og den korte tiden.`),
      O(3, D`Lag de tre første radene i et regneark for et lån på 20 000 kr med 1,2 % månedsrente og 1000 kr i måneden. Hvilke formler kan kopieres nedover?`, D`Renter 240, avdrag 760, rest 19 240. Så 230,88, 769,12 og 18 470,88. Så 221,65, 778,35 og 17 692,53. Alle fra og med rad 2.`),
      O(4, D`En regning på 400 kr blir glemt. Den øker med to purregebyrer på 38 kr og et inkassosalær på 375 kr. Hvor mange prosent har den økt? Hvor mange kroner er 12,5 % forsinkelsesrente i tre måneder?`, D`451 kr, altså 113 %. Renta er $400\cdot 0,125\cdot \frac{3}{12}=12,50$ kr. Gebyrene betyr mest.`),
      O(4, D`Skriv et råd på tre setninger til broren til Jesper. Bruk minst to tall fra tabellen.`, D`For eksempel: Betal så mye du klarer hver måned, for med 300 kr bruker du over 9 år og betaler 18 763 kr ekstra. Med 1500 kr er du ferdig på ett år og betaler bare 1581 kr ekstra. Slutt å bruke kortet til gjelden er borte.`),
      O(5, D`Finn et tilbud om lån eller avbetaling på nettet *uten* å søke eller oppgi noe om deg selv. Finn beløp, tid, terminbeløp, gebyrer og effektiv rente. Regn ut hva det koster til sammen, og sammenlikn med tallet i annonsen.`, D`Åpen oppgave. Regn alltid «terminer · beløp + gebyrer − lånet». Annonser skal ha et eksempel med samlet kostnad. Står det bare «fra 299 kr/md.» uten tid, mangler noe viktig.`)
    ] }
  ] }
]];
}
