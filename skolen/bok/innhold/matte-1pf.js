/* Matematikk 1P, kapittel 6: Variabler, formler og regneark. Alle regnearkene og programmene er regnet ut og kjørt. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Variabler, formler og regneark", laer: [
    "Løse likninger med brøk og parenteser",
    "Bruke formler, snu dem og holde orden på enhetene",
    "Finne det som varierer, og lage en formel som gjelder alltid",
    "Lage regneark med formler som kan kopieres",
    "Lage regneark som andre kan kontrollere",
    "Lese et kort program og forklare hva det gjør"],
  inn: [D`I april ringte journalisten i Ytreposten. Hun hadde skrevet tre saker om ferja, og nå ville hun legge ut hele regnearket til Behold ferja på nettsida. «Så kan leserne kontrollere tallene selv», sa hun.

    Ylva sa ja før hun hadde tenkt seg om. Regnearket hadde fjorten ark. Ett av dem het «nyeste», og et annet het «nyeste nyeste». I noen av cellene sto det bare tall. Hun husket ikke hvor alle kom fra.`,
    D`En formel er en oppskrift som virker for alle tall, ikke bare for det du har foran deg. I dette kapittelet lærer du å løse likninger, snu på formler, lage dine egne og legge dem inn i et regneark. Og du lærer å lage regnearket slik at du tåler at noen spør.`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Likninger", ferd: ["m11-likninger"], antall: 1, inn: [
      D`Leif leier ut kajakker for 300 kr pluss 90 kr timen. Hos Marit koster det 540 kr pluss 50 kr timen. Leif er billigst for korte turer, og Marit for lange. Når koster de det samme? Kaller vi antall timer for $x$, er spørsmålet når disse to er like:

      $$300+90x=540+50x$$

      Dette er en **likning**: en påstand om at to uttrykk er like. Å løse den er å finne tallet som gjør påstanden sann. Du kunne ha prøvd deg fram: For én time er det 390 mot 590 kr, og for ti timer 1 200 mot 1 040. Et sted mellom må de møtes. Prøving er lov, men det går fortere å regne.

      ### Vekta
      Tenk på likningen som ei vekt i balanse. Tar du bort like mye på begge sider, er den fortsatt i balanse. Tar du bare fra den ene, vipper den, og da er påstanden ikke lenger sann.`,
      { rad: [{ f: F.vekt(["x", "x", "x", "2"], ["x", "8"], { helling: 0 }), t: D`$3x+2=x+8$` }, { f: F.vekt(["x", "x"], ["6"], { helling: 0 }), t: D`Ta bort $x$ og 2 på begge sider: $2x=6$` }], t: D`To like $x$ veier 6 til sammen. Da er $x=3$.` },
      { eks: D`Når koster Leif og Marit det samme?`, los: [
        D`Trekk fra $50x$ på begge sider: $300+40x=540$.`,
        D`Trekk fra 300 på begge sider: $40x=240$.`,
        D`Del på 40: $x=6$. De koster det samme for seks timer.`,
        D`**Kontroll:** $300+90\cdot 6=840$ og $540+50\cdot 6=840$. Det stemmer.`] },
      { regel: D`Du kan legge til, trekke fra, gange og dele, så lenge du gjør **det samme på begge sider**. (Du kan ikke gange eller dele med null.)

        Samle leddene med $x$ på den ene sida og tallene på den andre. Sett svaret inn i den *opprinnelige* likningen for å kontrollere det.`, navn: "Å løse en likning" },
      D`Når et ledd «flyttes over», skifter det fortegn. Det er ikke magi. $+300$ forsvinner fra venstre side fordi du trekker fra 300, og da må du trekke fra 300 på høyre side også. Skriv gjerne hele steget til du er trygg. Det er ingen som har fått trekk for å vise for mye.

      ### Brøker og parenteser
      Er det brøker i likningen, ganger du alle leddene med **fellesnevneren**. Da forsvinner nevnerne, og resten er en vanlig likning. Det viktige ordet er *alle*. Tallet som står alene, skal også ganges, selv om det ikke er noen brøk der.`,
      { eks: D`Løs likningen $\frac{x}{4}+2=\frac{x}{6}+3$.`, los: [
        D`Fellesnevneren til 4 og 6 er 12. Gang *alle* leddene med 12: $3x+24=2x+36$.`,
        D`Trekk fra $2x$ og 24: $x=12$.`,
        D`Kontroll: $\frac{12}{4}+2=5$ og $\frac{12}{6}+3=5$.`] },
      { feil: D`$10-(x-3)=2x+1$ blir $10-x-3=2x+1$.`, rett: D`Minus foran parentesen gjelder begge leddene inni. $-(x-3)=-x+3$, så det blir $10-x+3=2x+1$. Da er $13-x=2x+1$, altså $3x=12$ og $x=4$.` },
      D`Dette er den vanligste fortegnsfeilen som finnes. Hvorfor blir minus tre til pluss tre? Tenk at du har 10 kr og skal betale $x$ kroner, men får 3 kr i rabatt. Da betaler du $x-3$. Du sitter igjen med *tre kroner mer* enn om du hadde betalt hele $x$.`,
      { tenk: D`Hva er løsningen på likningen $2x+5=2x+7$? Og hva med $2(x+3)=2x+6$?`, svar: D`Den første har ingen løsning. Trekker du fra $2x$, står det $5=7$, og det er aldri sant. Den andre er sann for alle tall, for de to sidene er det samme uttrykket.` }
    ], oppg: [
      O(1, abc("Løs likningene.", D`$4x-3=17$`, D`$9x=5x+28$`, D`$\frac{x}{5}=7$`), svar(D`$x=5$`, D`$x=7$`, D`$x=35$`)),
      O(2, D`Et treningssenter tar 199 kr i måneden og ingenting for timene. Et annet tar 79 kr i måneden og 30 kr per time. Hvor mange timer i måneden må du trene for at de skal koste det samme?`, D`$199=79+30x$ gir $30x=120$ og $x=4$. De koster det samme for fire timer.`),
      O(3, D`Løs likningen $5-2(x-4)=x-2$, og sett prøve på svaret.`, D`$5-2x+8=x-2$ gir $15=3x$ og $x=5$. Prøve: $5-2\cdot 1=3$ og $5-2=3$.`),
      O(4, D`Tre søsken deler en arv på 90 000 kr. Den eldste får dobbelt så mye som den yngste, og den mellomste får 10 000 kr mer enn den yngste. Hvor mye får hver?`, D`Den yngste får $x$ kr. $4x+10\,000=90\,000$ gir $4x=80\,000$ og $x=20\,000$. De får 20 000, 30 000 og 40 000 kr.`),
      O(5, D`Lag en likning med brøk der svaret er $x=20$. Vis at den stemmer.`, D`For eksempel $\frac{x}{4}-1=\frac{x}{5}$. For $x=20$ er begge sidene 4.`)
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Formler i arbeid og hverdag", ferd: ["m11-formler"], antall: [1, 1, 1, 1, 1], inn: [
      D`En elektriker, en sykepleier og en båtfører bruker formler hver dag. De må vite hva hver bokstav står for, hvilken enhet den skal ha, og når formelen gjelder. Det skal du også spørre om.

      På skolen lærer du mange formler, men i arbeidslivet møter du flest du aldri har sett før. Da hjelper det ikke å ha pugget. Det som hjelper, er å kunne sette inn tall med riktig enhet, og å kunne snu formelen når det er noe annet du leter etter.`,
      { eks: D`Effekten i en stikkontakt er $P=U\cdot I$, der $P$ er effekten i watt, $U$ er spenningen i volt og $I$ er strømmen i ampere. På kjøkkenet er spenningen 230 V, og sikringen tåler 16 A. Kan du bruke vannkokeren (2 200 W) og vaffeljernet (1 200 W) samtidig?`, navn: "Tåler sikringen det?", los: [
        D`Det meste sikringen tåler: $P=230\cdot 16=3\,680$ W.`,
        D`Vannkoker og vaffeljern: $2\,200+1\,200=3\,400$ W. Det går.`,
        D`Slår du på en ovn på 800 W på den samme kursen, blir det 4 200 W. Da går sikringen.`] },
      D`### Å snu en formel
      Hva om du kjenner effekten og vil vite strømmen? Da gjør du som med en likning. Bokstavene er bare tall du ikke har fått vite ennå.`,
      { eks: D`Snu formelen $P=U\cdot I$ slik at $I$ står alene. Hvor stor strøm går det i en ovn på 920 W?`, los: [
        D`Del på $U$ på begge sider: $\frac{P}{U}=I$.`,
        D`$I=\frac{920}{230}=4$ ampere.`] },
      { eks: D`Arealet av et trapes er $A=\frac{(a+b)\cdot h}{2}$. Finn en formel for $a$.`, navn: "Flere steg", los: [
        D`Gang med 2 på begge sider: $2A=(a+b)\cdot h$.`,
        D`Del på $h$: $\frac{2A}{h}=a+b$.`,
        D`Trekk fra $b$: $a=\frac{2A}{h}-b$.`] },
      D`Begynn med det som er gjort *sist* i formelen, og gjør det motsatte. Når du regner ut arealet, legger du sammen $a$ og $b$, ganger med $h$ og deler på 2. Når du snur den, ganger du med 2, deler på $h$ og trekker fra $b$. Det er som å kle av seg: Skoene kom på sist, og de skal av først. Er du usikker på om du har snudd den riktig, setter du inn enkle tall i den opprinnelige formelen og ser om den nye gir deg tallet tilbake.`,
      { regel: D`Før du bruker en formel:

        1. Hva står hver bokstav for?
        2. Hvilken **enhet** skal den ha?
        3. Når gjelder formelen, og når gjelder den ikke?`, navn: "Tre spørsmål til en formel" },
      { eks: D`Å varme opp vann krever energien $E=0,00116\cdot m\cdot T$, der $E$ er i kWh, $m$ er antall kilo vann, og $T$ er hvor mange grader det skal varmes. Hvor mye energi trengs for å varme en tank på 200 liter fra 7 til 70 grader?`, navn: "Varmtvannstanken", los: [
        D`200 liter vann veier 200 kg. Temperaturen skal opp $70-7=63$ grader.`,
        D`$E=0,00116\cdot 200\cdot 63\approx 14,6$ kWh.`,
        D`Bruker du 70 i stedet for 63, blir svaret for stort. $T$ er *endringen*, ikke temperaturen.`] },
      { feil: D`Ei kasserolle har radius 10 cm. En med radius 20 cm rommer dobbelt så mye når høyden er den samme.`, rett: D`Volumet er $V=\pi r^2h$, og radien er kvadrert. Dobbel radius gir $2^2=4$ ganger så stort volum.` },
      { f: svg(470, 170, [[80, 34, "r = 10 cm", "bla"], [310, 68, "r = 20 cm", "oransje"]].map(([x, r, t, f]) => `<path d="M${x - r} 44v66a${r} ${n1(r * .26)} 0 0 0 ${2 * r} 0v-66" fill="${FARGE[f]}" fill-opacity=".25" stroke="var(--ink)" stroke-width="2.4"/><ellipse cx="${x}" cy="44" rx="${r}" ry="${n1(r * .26)}" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.4"/>` + F.tx(x, 158, t, { s: 16 })).join("") + F.tx(148, 82, "1 del", { s: 16, f: "bla" }) + F.tx(424, 82, "4 deler", { s: 16, f: "oransje" }), "To kasseroller med samme høyde. Den ene har dobbelt så stor radius og rommer fire ganger så mye", 500), t: "Samme høyde, dobbel radius, fire ganger så mye suppe." },
      { tenk: D`Dieseltanken på ei ferje er en liggende sylinder med radius 0,8 m og lengde 2,5 m. Hvor mange overfarter på 25 liter rekker en full tank til?`, svar: D`$V=\pi\cdot 0,8^2\cdot 2,5\approx 5,03$ m³, altså 5 030 liter. $\frac{5\,030}{25}\approx 201$ overfarter. Det er litt over 11 dager med «Alkekongen».` }
    ], oppg: [
      O(1, D`Reaksjonslengden til en bil er omtrent $s=0,3v$ meter, med $v$ i km/h. Hvor langt kjører bilen i 60 km/h før sjåføren begynner å bremse?`, D`$0,3\cdot 60=18$ m.`),
      O(2, D`Omkretsen av et rektangel er $O=2a+2b$. Finn en formel for $a$.`, D`$2a=O-2b$, så $a=\frac{O-2b}{2}$.`),
      O(3, D`Stopplengden på tørr asfalt er omtrent $s=0,3v+\frac{v^2}{200}$. Regn ut stopplengden i 60 og 80 km/h. Hvor mange prosent lengre blir den?`, D`60: $18+18=36$ m. 80: $24+32=56$ m. $\frac{20}{36}\approx 56\,\%$ lengre, enda farten bare er 33 % høyere.`),
      O(4, D`Volumet av en kjegle er $V=\frac{\pi r^2h}{3}$. En iskrem har volumet 170 cm³ og radius 3,5 cm. Hvor høy er kjeksen?`, D`$h=\frac{3V}{\pi r^2}=\frac{510}{\pi\cdot 12,25}\approx 13,3$ cm.`),
      O(5, D`Formelen $F=1,8C+32$ gjør om fra celsius til fahrenheit. Finn en formel for $C$. Ved hvilken temperatur viser de to skalaene det samme tallet?`, D`$C=\frac{F-32}{1,8}$. Samme tall: $x=1,8x+32$ gir $-0,8x=32$ og $x=-40$. Det er $-40$ grader på begge.`)
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Fra situasjon til formel", ferd: ["m11p-variabler"], antall: [1, 1, 1, 1, 1], inn: [
      D`Torjus legger fyrstikker på bordet i venterommet. Ett kvadrat er fire fyrstikker. To kvadrater ved siden av hverandre er sju, for de deler en. Hvor mange trengs til hundre kvadrater på rad?`,
      { f: svg(480, 122, [1, 2, 3].map((n, k) => { const ox = [16, 122, 284][k], s = 54; let t = ""; const st = (x1, y1, x2, y2, f) => t += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${FARGE[f]}" stroke-width="5" stroke-linecap="round"/>`; st(ox, 20, ox, 20 + s - 8, "rod"); for (let i = 0; i < n; i++) { st(ox + i * s + 6, 14, ox + (i + 1) * s - 4, 14, "bla"); st(ox + i * s + 6, 14 + s, ox + (i + 1) * s - 4, 14 + s, "bla"); st(ox + (i + 1) * s, 20, ox + (i + 1) * s, 20 + s - 8, "bla"); } return t + F.tx(ox + n * s / 2, 104, ["4", "7", "10"][k] + " fyrstikker", { s: 16 }); }).join(""), "Ett, to og tre kvadrater på rad, lagt med 4, 7 og 10 fyrstikker. Den første fyrstikken er rød og resten er blå", 500), t: D`Én rød som alltid er der, og tre blå for hvert kvadrat.` },
      D`Du kunne ha tegnet hundre kvadrater. Men se heller på hva som er **fast**, og hva som **varierer**. Den røde fyrstikken er alltid én. Hvert nye kvadrat legger til tre. Med $n$ kvadrater blir det

      $$F=3n+1$$

      Hundre kvadrater trenger altså 301 fyrstikker. Bokstaven $n$ er en **variabel**. Den står for et antall vi ikke har bestemt, og formelen gjelder for alle.

      Du kan også gå baklengs. Har du 61 fyrstikker, er spørsmålet hvilken $n$ som gir $3n+1=61$. Da er formelen blitt til en likning, og svaret er 20. Det er forskjellen: En formel gjelder alltid, og en likning spør om når.`,
      { regel: D`1. Regn ut noen små tilfeller, og skriv dem i en tabell.
        2. Finn det som er fast, og det som varierer.
        3. Gi variabelen en bokstav, og skriv hva den står for.
        4. Prøv formelen på minst **to** tilfeller du kjenner.`, navn: "Å lage en formel" },
      { feil: D`Fire fyrstikker til ett kvadrat, så formelen er $4n$.`, rett: D`Den stemmer for $n=1$, men gir 8 for $n=2$, og der er det 7. Ett tilfelle er for lite til å avgjøre noe. Prøv alltid to.` },
      { eks: D`En langs kai skal ha en pullert (en stolpe til å feste båter i) for hver 8 meter, og en i hver ende. Lag en formel for antall pullerter $p$ når kaia er $x$ meter lang. Hvor mange trengs til 120 meter?`, navn: "Stolper og mellomrom", los: [
        D`Antall mellomrom er $\frac{x}{8}$. Det er alltid én pullert mer enn det er mellomrom.`,
        D`$p=\frac{x}{8}+1$. Prøv: 8 m gir 2, og 16 m gir 3. Det stemmer.`,
        D`$\frac{120}{8}+1=16$ pullerter.`] },
      D`### Hele øya ble spurt
      I kapittel 3 fant vi en formel for hva øyboerne taper hvis $x$ husholdninger kjøper en bil til: $T=0,062x+3,2$ millioner kroner. Der visste ingen hvor stor $x$ var. I vinterferien gikk Torjus og Samira fra dør til dør og spurte.`,
      { tab: [["Hva gjør dere uten bilferje?", "Husholdninger"], ["Kjøper en bil til", "51"], ["Flytter den ene bilen vi har", "47"], ["Har ikke bil", "28"], ["Tenker på å flytte", "14"], ["**Til sammen**", "**140**"]], t: "Alle husholdningene på Lomvær svarte." },
      { eks: D`Hva blir tapet for øyboerne når $x$ er 51?`, los: [
        D`$T=0,062\cdot 51+3,2=3,162+3,2\approx 6,4$ millioner kroner i året.`,
        D`I brosjyren sto det 11,9 millioner. Det var regnet med $x=140$.`] },
      D`6,4 millioner er mindre enn de 11,2 fylket sparer. Regnestykket i brosjyren holdt altså ikke. Men tabellen viste noe annet også: 14 husholdninger, én av ti, tenkte på å flytte. Det hadde ingen satt en pris på. «Det er ikke alt som passer i en formel», sa Samira. Hun skrev det opp likevel.`,
      { tenk: D`Alle på et møte håndhilser på hverandre én gang. Er de tre, blir det tre håndtrykk. Er de fire, blir det seks. Finn en formel for $n$ personer.`, svar: D`Hver av de $n$ hilser på $n-1$ andre. Da har vi telt hvert håndtrykk to ganger. Antallet er $\frac{n(n-1)}{2}$. Prøve: $\frac{4\cdot 3}{2}=6$.` }
    ], oppg: [
      O(1, D`Hvor mange fyrstikker trengs til 12 kvadrater på rad? Hvor mange kvadrater får du av 46 fyrstikker?`, D`$3\cdot 12+1=37$. $3n+1=46$ gir $n=15$.`),
      O(2, D`Fyrstikktrekanter legges på rad: 1 trekant er 3 fyrstikker, 2 er 5 og 3 er 7. Lag en formel, og prøv den på to tilfeller.`, D`$F=2n+1$. $n=1$ gir 3 og $n=3$ gir 7.`),
      O(3, D`En lastebil veier 7 200 kg. Hver pall med varer veier 650 kg. Lag en formel for totalvekta med $n$ paller. Hvor mange paller kan den ta når totalvekta høyst kan være 12 000 kg?`, D`$V=7\,200+650n$. $650n=4\,800$ gir $n\approx 7,4$. Den kan ta 7 paller.`),
      O(4, D`Et område skal fliselegges med et kvadratisk mønster: innerst $n\cdot n$ grå fliser, og rundt dem en ramme av hvite fliser som er én flis bred. Lag en formel for antall hvite fliser. Prøv den på $n=1$ og $n=2$.`, D`$4n+4$: $n$ fliser på hver av de fire sidene, og fire hjørner. $n=1$ gir 8 og $n=2$ gir 12.`),
      O(5, D`Bruk formelen $T=0,062x+3,2$. Hva hvis den ekstra bilen koster 40 000 kr i året i stedet? Lag en ny formel, og finn tapet for 51 husholdninger. Finnes det noe antall opp til 140 som gir et tap på minst 11,2 millioner?`, D`$T=0,04x+3,2$. $0,04\cdot 51+3,2=5,24$ millioner. For $x=140$ blir det 8,8, så svaret er nei.`)
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Regneark", ferd: ["m11p-regneark"], antall: [1, 1, 1, 1, 1], inn: [
      D`Et regneark er et rutenett der hver celle har et navn: bokstaven for kolonnen og tallet for raden. I hver celle kan det stå en tekst, et tall eller en **formel**. En formel begynner med likhetstegn og bruker navnene på andre celler. Endrer du et tall, regnes alt på nytt.

      Behold ferja solgte vafler på kaia. Øverst ser du det Brage skrev. Under ser du det arket viste.`,
      { f: ark([["Vare", "Stk", "Pris", "Sum"], ["Vaffel", "62", "25", "=B2\\*C2"], ["Kaffe", "85", "20", "=B3\\*C3"], ["Saft", "30", "10", "=B4\\*C4"], ["I alt", "", "", "=SUMMER(D2:D4)"]], ["D2", "D3", "D4", "D5"]), t: "Det som er skrevet inn" },
      { f: ark([["Vare", "Stk", "Pris", "Sum"], ["Vaffel", "62", "25", "1550"], ["Kaffe", "85", "20", "1700"], ["Saft", "30", "10", "300"], ["I alt", "", "", "3550"]], ["D2", "D3", "D4", "D5"]), t: "Det som vises" },
      D`Stjerne betyr gange, skråstrek betyr dele, og ^ betyr opphøyd i. Kolon betyr «til og med», så D2:D4 er cellene D2, D3 og D4.

      Brage skrev bare formelen i D2. Så **kopierte** han den nedover. Da følger radnumrene med: B2 blir B3, og C2 blir C3. Med fire tusen varer hadde det tatt like kort tid. Det er dette som er poenget med et regneark: Du tenker én gang, og arket gjentar. Oppdager du at prisen på kaffe var feil, retter du én celle, og både raden og summen nederst blir riktig med en gang. På et papir måtte du ha regnet alt på nytt.`,
      { tab: [["Skriv", "Betyr"], ["=SUMMER(B2:B9)", "legg sammen B2 til og med B9"], ["=GJENNOMSNITT(B2:B9)", "gjennomsnittet"], ["=STØRST(B2:B9)", "det største tallet"], ["=MIN(B2:B9)", "det minste tallet"], ["=(C2−B2)/B2", "endringen fra B2 til C2, som kan vises i prosent"], ["=HVIS(B2>100;\"dyr\";\"billig\")", "«dyr» hvis B2 er over 100, ellers «billig»"]], t: "Funksjoner du ofte trenger. Navnene er litt ulike i ulike programmer." },
      D`### Når en celle skal stå fast
      Noen ganger skal alle radene bruke den *samme* cella, for eksempel en rente. Da må den ikke flytte seg når du kopierer. Du låser raden med et dollartegn: B\$1. Dollartegnet har ingenting med penger å gjøre. Det betyr bare «her skal du ikke telle videre». Vil du kopiere sidelengs også, låser du kolonnen på samme måte: \$B\$1. En slik låst adresse kalles en **absolutt cellereferanse**.

      I kapittel 3 så vi hva det koster å betale ned 5 000 kr med 500 kr i måneden når renta er 1,9 % i måneden. Slik er arket laget:`,
      { f: ark([["Rente per måned", "1,9 %", "", ""], ["Betaler hver måned", "500", "", ""], ["Måned", "Skylder", "Rente", "Igjen"], ["1", "5000", "=B4\\*B\\$1", "=B4+C4−B\\$2"], ["2", "=D4", "=B5\\*B\\$1", "=B5+C5−B\\$2"], ["3", "=D5", "=B6\\*B\\$1", "=B6+C6−B\\$2"]], ["B1", "B2"]), t: "Fra rad 5 er alt kopiert nedover. B1 og B2 er de eneste cellene du endrer." },
      { eks: D`Regn ut de tre første månedene slik arket gjør.`, los: [
        { t: "Gang gjelda med 0,019, legg til renta og trekk fra 500:", f: tabell([["Måned", "Skylder", "Rente", "Igjen"], ["1", "5 000,00", "95,00", "4 595,00"], ["2", "4 595,00", "87,31", "4 182,31"], ["3", "4 182,31", "79,46", "3 761,77"]]) },
        D`I måned 12 viser arket at det er −401,45 kr igjen. Et negativt tall betyr at du har betalt for mye. Den siste innbetalingen er bare 98,55 kr.`,
        D`Skriver du 200 i B2 i stedet for 500, regnes alt på nytt, og det tar 35 måneder.`] },
      { feil: D`Formelen =B4\*B1 virker i første rad, så den virker overalt.`, rett: D`Når den kopieres ned, blir den til =B5\*B2. Da ganges gjelda med 500 i stedet for 1,9 %. Uten dollartegnet flytter renta seg også. Kontroller alltid formelen i den *andre* raden.` },
      { tenk: D`Du vil finne ut hvor mye du må betale hver måned for å bli kvitt gjelda på akkurat seks måneder. Hvordan kan du bruke arket?`, svar: D`Prøv deg fram i B2 til tallet i kolonnen «Igjen» for måned 6 er så nær null som mulig. 890 kr gir omtrent −2 kr. Slik prøving er en helt grei metode så lenge du sier hvor nøyaktig svaret er.` }
    ], oppg: [
      O(1, abc("I A1 står det 12, og i A2 står det 8. Hva viser cella når formelen er", "=A1+A2", "=A1/A2", "=A1\\*2−A2"), D`a) 20 b) 1,5 c) 16`),
      O(2, D`Du har timer i B2 til B6 og timelønna i B1. Hva skriver du i C2 for å finne lønna for den første dagen, slik at formelen kan kopieres nedover?`, D`=B2\*B\$1`),
      O(3, D`Folketallet på et sted sto i B2 (2015) og C2 (2025). Skriv en formel for den prosentvise endringen. Hva viser den hvis B2 er 400 og C2 er 350?`, D`=(C2−B2)/B2 viser −0,125, som er −12,5 %.`),
      O(4, D`Lag et regneark på papir for sparing: Du setter inn 1 000 kr i starten av hvert år, og renta er 4 % i året. Skriv overskrifter og formler for de to første årene, og regn ut hva som står på kontoen etter tre år.`, D`Rente i B1 og innskudd i B2. År 1: =B\$2\*(1+B\$1). År 2: =(B4+B\$2)\*(1+B\$1), der B4 er beløpet året før. Beløpene er 1 040,00, 2 121,60 og 3 246,46 kr.`),
      O(5, D`Hva gjør formelen =HVIS(B4+B4\*B\$1<B\$2; 0; B4+B4\*B\$1−B\$2) i låneregnearket? Hvilket problem løser den?`, D`Skylder du mindre enn det du skal betale, viser den 0. Ellers viser den det som er igjen. Da slipper du negative tall i den siste måneden.`)
    ] },
/* ---------------------------------------------------------------- 6E */
  { navn: "Et regneark som tåler at noen spør", km: "KM372 KM329 KM325", inn: [
      D`Mandag 13. april satt Ylva med regnearket som skulle på nett. Først så hun på et ark hun hadde laget seint en kveld i november.`,
      { f: ark([["Mennesker", "67000"], ["Diesel", "1838850"], ["Kostnad", "31"], ["Per stk", "=31000000/67000"]], ["B1", "B4"]), t: "Arket «nyeste nyeste»" },
      D`Tallene var ikke gale. Likevel kunne ingen ha kontrollert arket. Diesel *hva*? Liter eller kroner? 31 hva? I B4 sto tallene skrevet rett inn i formelen. Endret hun B1, skjedde det ingenting i B4. Hun lagde det på nytt:`,
      { regel: D`- Én opplysning i hver celle, med **enhet** og **kilde** i kolonnene ved siden av.
        - Tallene som er skrevet inn, står for seg. Alt annet er formler.
        - Aldri et tall inne i en formel hvis det kan endre seg.
        - Ta med en kontroll: noe du kan regne ut på to måter.`, navn: "Et regneark som kan kontrolleres" },
      { f: ark([["Hva", "Tall", "Enhet", "Kilde"], ["Overfarter", "6396", "per år", "rutetabellen"], ["Diesel", "25", "L per overfart", "rederiet"], ["Dieselpris", "11,50", "kr per L", "side 22"], ["Mennesker", "67000", "", "vedlegg 2"], ["Innbyggere", "318", "personer", "SSB, 1.1.2025"], ["Diesel i året", "=B2\\*B3\\*B4", "kr per år", "utregnet"], ["Per innbygger", "=B5/B6", "", "utregnet"]], ["B7", "B8"]), t: "Det nye arket. To enheter mangler." },
      { eks: D`Regn ut B7, og kontroller svaret mot det rapporten sier: 1,8 millioner kroner til drivstoff.`, los: [
        D`$6\,396\cdot 25\cdot 11,50=1\,838\,850$ kr.`,
        D`Det er 1,84 millioner, og det stemmer med rapporten. To veier fram til det samme tallet er en god kontroll.`] },
      D`### To hundre og elleve
      Så kom hun til den siste raden. Hun hadde lagt inn B8 bare for å ha en kontroll til. Der sto det 210,69. Hver innbygger var altså 211 mennesker. Hun slettet formelen og skrev den på nytt. 210,69.`,
      D`Hun åpnet vedlegg 2 og leste overskriften på tabellen for første gang siden november. Det sto ikke «mennesker». Det sto «passasjerer (ombordstigninger)». Hver gang noen gikk om bord, var det én. Hun selv var 380 av dem, bare på vei til og fra skolen.`,
      D`Hun ringte de tre andre. Brage sa at det ikke betydde noe, for alle skjønte hva de mente.`,
      { les: "Stille på linja", tekst: D`«Nei», sa Torjus. «Jeg trodde det var folk. Sekstisju tusen, det er nesten hele Finnmark.»

        «Det står på plakaten», sa Ylva. «Og på brosjyren. Og på forsida av avisa, som henger i ramme hos Oddvar.»

        Det ble stille lenge.

        «Vi spurte alle andre hva de hadde gått ut fra», sa Samira. «Ingen spurte oss.»` },
      D`Se hva som gjorde at feilen ble funnet. Enheten i C5 sto tom, og Ylva klarte ikke å fylle den ut. Regnestykket i B8 er helt riktig utført: 67 000 delt på 318 er 211. Men riktig enhet er *reiser* per innbygger i året, og det er slett ikke umulig. Det er fire reiser i uka.`,
      { feil: D`Regnearket er riktig, for datamaskinen regner aldri feil.`, rett: D`Den regner ut det som står i cellene. Den vet ikke hva tallene betyr. Står det feil ord, feil enhet eller feil tall i en celle, får du et nøyaktig svar på et annet spørsmål enn det du stilte.` },
      { tenk: D`Hva ville du ha gjort i Ylvas sted: rettet arket og sagt fra med en gang, rettet det i stillhet, eller ventet? Hva kan skje i hvert tilfelle?`, svar: D`Her er det ikke ett svar. Å si fra koster noe nå, for motparten kan bruke det. Å rette i stillhet kan bli oppdaget, og da vil folk lure på hva annet som er gjemt. Venter man, blir tallet brukt av flere. Et godt svar tenker gjennom hvem som har trodd på tallet.` }
    ], oppg: [
      O(1, D`Hva mangler i dette regnearket? «Strøm: 1 240. Pris: 1,30. Sum: 1 612.»`, D`Enhetene (kWh, kr per kWh og kr), perioden (måned eller år?) og hvor tallene kommer fra.`),
      O(2, D`Hva er galt med formelen =B2\*0,25 når momsen skal regnes ut av prisen i B2? Hvordan bør det gjøres?`, D`Satsen står inne i formelen. Skriv 25 % i en egen celle med navn, for eksempel B1, og bruk =B2\*B\$1. Da ser alle satsen, og den er lett å endre.`),
      O(3, D`Finn en kontroll til hvert av tallene i det nye arket ditt: a) 6 396 overfarter i året b) 25 liter per overfart`, D`For eksempel: a) $\frac{6396}{365}\approx 17,5$ om dagen, altså rundt 9 rundturer. Det passer med 10 på hverdager og 6 ellers. b) 160 000 liter i året delt på 6 396 er 25.`),
      O(4, D`En kommune skriver: «Biblioteket hadde 41 000 brukere i fjor.» Kommunen har 9 800 innbyggere. Hva tror du er talt? Skriv setningen på nytt slik at den blir sann og tydelig.`, D`Trolig besøk, ikke personer: $\frac{41\,000}{9\,800}\approx 4,2$ besøk per innbygger. For eksempel: «Biblioteket hadde 41 000 besøk i fjor, omtrent fire per innbygger. Vi vet ikke hvor mange ulike personer det var.»`),
      O(5, D`Lag et regneark på papir for noe du bruker penger på, med kolonnene Hva, Tall, Enhet og Kilde. Ta med minst fire tall, to formler og én kontroll.`, D`Her blir svarene ulike. Et godt ark har enhet på alle tallene, ingen tall inne i formlene, og en kontroll som gir samme svar på en annen måte, for eksempel summen fra kontoutskriften.`)
    ] },
/* ---------------------------------------------------------------- 6F */
  { navn: "Å lese et program", km: "KM372", inn: [
      D`I noen oppgaver får du se et kort program og skal forklare hva det gjør. Du trenger ikke kunne skrive det selv. Du må kunne følge det, linje for linje, og holde orden på hva som står i hver variabel. Programmene her er skrevet i språket Python.`,
      { rad: [{ f: kode(["pris = 40", "antall = 3", "sum = pris * antall", "sum = sum + 25", "print(sum)"], { ut: ["145"] }), t: "Fem linjer som utføres ovenfra og ned" }] },
      D`Likhetstegnet betyr ikke det samme her som i matematikken. **sum = sum + 25** er ingen likning, for den ville vært umulig. Det betyr: Regn ut det som står til høyre, og legg svaret i boksen som heter «sum». Den gamle verdien forsvinner. Først var den 120, og etterpå er den 145. **print** skriver ut det som står i parentesen. Desimaltall skrives med punktum: 0.25.`,
      D`### Løkker
      En **løkke** gjentar noen linjer. De linjene som skal gjentas, er rykket inn. **range(1, 5)** betyr tallene fra og med 1 *til* 5, men ikke 5 selv. Det er uvant, og det er den vanligste grunnen til at et program regner én gang for lite. Tell alltid hvor mange ganger løkka går, før du stoler på svaret.`,
      { f: kode(["for n in range(1, 5):", "    print(n, 3 * n + 1)"], { ut: ["1 4", "2 7", "3 10", "4 13"] }), t: "Antall fyrstikker til 1, 2, 3 og 4 kvadrater" },
      D`En **while**-løkke gjentas *så lenge* noe er sant. Den brukes når du ikke vet på forhånd hvor mange ganger det blir. Her er lånet fra regnearket:`,
      { f: kode(["gjeld = 5000", "måned = 0", "while gjeld > 0:", "    rente = gjeld * 0.019", "    gjeld = gjeld + rente - 500", "    måned = måned + 1", "print(måned)"], { ut: ["12"] }), t: "Hvor mange måneder tar det å betale ned gjelda?" },
      { eks: D`Følg programmet gjennom de tre første rundene.`, navn: "Å føre tabell", los: [
        { t: "Regn ut linje 4, 5 og 6 for hver runde:", f: tabell([["Runde", "rente", "gjeld", "måned"], ["før", "", "5000", "0"], ["1", "95", "4595", "1"], ["2", "87,31", "4182,31", "2"], ["3", "79,46", "3761,77", "3"]]) },
        D`Slik fortsetter det til gjelda ikke lenger er større enn null. Det skjer i runde 12, og da skrives 12 ut.`] },
      D`Når du skal forklare et program, holder det ikke å oversette hver linje. Si hva hele programmet *finner ut*: «Programmet finner hvor mange måneder det tar å betale ned 5 000 kr når renta er 1,9 % i måneden og du betaler 500 kr hver måned.» Da har du vist at du skjønner det. En som ikke kan programmere i det hele tatt, skal kunne lese forklaringen din og vite hva svaret 12 betyr.`,
      { regel: D`1. Hva er verdiene til å begynne med?
        2. Hva gjentas, og når stopper det?
        3. Før en tabell for de første rundene.
        4. Hva skrives ut, og hva betyr det i virkeligheten?`, navn: "Å lese et program" },
      { feil: D`Hvis du betaler 90 kr i måneden, tar det bare lengre tid.`, rett: D`Den første måneden er renta 95 kr. Betaler du 90, vokser gjelda, og løkka stopper aldri. I virkeligheten hadde noen ringt deg først.` },
      D`Før var de fleste programmer i skolebøker laget for å vise fram språket. Her er poenget et annet: Et program er en oppskrift som er så nøyaktig at en maskin kan følge den. Kan du lese det, ser du også hva som er antatt. I låneprogrammet står det at renta er den samme hele tida, og at du betaler like mye hver måned. Det er premisser.`,
      { tenk: D`Hva må du endre i programmet for at det skal skrive ut hvor mye du betaler i renter til sammen?`, svar: D`Lag en variabel til: **renter = 0** før løkka. Inne i løkka skriver du **renter = renter + rente**. Til slutt skriver du **print(renter)**. Svaret er omtrent 599 kr.` }
    ], oppg: [
      O(1, "Hva skrives ut?", D`17. Først er x lik 5, så 12 og så 17.`, { f: kode(["x = 5", "x = x + 7", "x = x + 5", "print(x)"]) }),
      O(2, "Hva skrives ut? Hva heter tallene?", D`1, 4, 9, 16 og 25, ett på hver linje. Det er kvadrattallene.`, { f: kode(["for n in range(1, 6):", "    print(n**2)"]) }),
      O(3, D`I Python betyr \*\* «opphøyd i». Forklar hva programmet finner ut, og hva du tror det skriver.`, D`Det finner hvor mange år det tar før 10 000 kr har blitt til minst 12 000 kr med 4 % rente i året. $10\,000\cdot 1,04^4\approx 11\,699$ og $10\,000\cdot 1,04^5\approx 12\,167$, så det skriver 5.`, { f: kode(["beløp = 10000", "år = 0", "while beløp < 12000:", "    beløp = beløp * 1.04", "    år = år + 1", "print(år)"]) }),
      O(4, "Programmet skulle legge sammen tallene fra 1 til 10. Hva skriver det ut, og hvordan retter du det?", D`Det skriver 45, for range(1, 10) stopper på 9. Skriv range(1, 11), så blir det 55.`, { f: kode(["s = 0", "for n in range(1, 10):", "    s = s + n", "print(s)"]) }),
      O(5, D`Programmet lager en tabell for prisen på en fest: 4 000 kr i leie og 120 kr per gjest. Hva skrives ut for $n=20$? Hva betyr det andre tallet på linja, og hvorfor blir det mindre når $n$ øker?`, D`20 320.0. Det andre tallet er prisen per gjest: $\frac{4\,000+120\cdot 20}{20}=320$ kr. Leia fordeles på flere når det kommer flere gjester.`, { f: kode(["for n in range(10, 60, 10):", "    kostnad = 4000 + 120 * n", "    print(n, kostnad / n)"]) })
    ] },
/* ---------------------------------------------------------------- 6G */
  { navn: "Test deg selv", km: "KM329 KM335 KM372", inn: [
      D`De siste oppgavene blander likninger, formler, regneark og programmer. Det er fire måter å skrive det samme på: hvordan størrelser henger sammen. Velg den som passer. Skal du finne ett tall, er en likning raskest. Skal du regne det samme mange ganger, er et regneark best. Der kan du også endre et tall og se hva som skjer med resten. Skal du gjenta noe til et mål er nådd, passer en while-løkke. Og skal du forklare for andre hvordan noe henger sammen, er formelen kortest. De er ikke konkurrenter, og ofte begynner du med den ene og slutter med den andre.

      ### Hvor mange er de egentlig?
      Hvis 67 000 er antall reiser, hvor mange *mennesker* er det? Det har ingen telt. Samira foreslo at de skulle anslå det, og skrive ned hva de gikk ut fra. De 14 elevene hadde de sikre tall på. Resten var gjetninger, men ikke ville gjetninger: En pendler med 225 arbeidsdager reiser 450 ganger. De andre på øya drar kanskje over fjorden og hjem igjen førti ganger i året, altså nesten hver uke. De besøkende visste de minst om. Mange er på hytta eller hos familien et par ganger i året, og noen kommer bare én gang. Slik er det ofte: Den gruppa du vet minst om, er den som betyr mest for svaret. Da hjelper det lite å regne nøyaktig på resten.`,
      { f: ark([["Hvem", "Antall", "Reiser per år", "I alt"], ["Elever", "14", "380", "=B2\\*C2"], ["Pendlere", "40", "450", "=B3\\*C3"], ["Andre på øya", "264", "80", "=B4\\*C4"], ["Innbyggere", "=SUMMER(B2:B4)", "", "=SUMMER(D2:D4)"], ["Alle reiser", "", "", "67000"], ["Besøkende", "=D7/C7", "3", "=D6−D5"]], ["B7"]), t: "Tallene for pendlere, andre på øya og reiser per besøkende er gjetninger." },
      { eks: D`Regn ut cellene med formler. Omtrent hvor mange mennesker bruker ferja i løpet av et år?`, navn: "Et anslag i et regneark", los: [
        D`D2: $14\cdot 380=5\,320$. D3: $40\cdot 450=18\,000$. D4: $264\cdot 80=21\,120$.`,
        D`B5 er 318, og det stemmer med folketallet. D5 er 44 440 reiser.`,
        D`Besøkende: $67\,000-44\,440=22\,560$ reiser. Med tre reiser hver er det $\frac{22\,560}{3}=7\,520$ mennesker.`,
        D`Til sammen $318+7\,520\approx 7\,800$ mennesker.`] },
      D`Tallet i C7 avgjør nesten alt. Reiser hver besøkende seks ganger i året, blir det bare 4 100 mennesker. Reiser de fram og tilbake én gang, blir det 11 600. Et ærlig svar er derfor «et sted mellom 4 000 og 12 000». Det er et vidt område, men det ligger langt fra 67 000. Å skrive «omtrent 7 800» hadde sett sikrere ut enn det var.

      Brage spurte om de ikke bare kunne skrive «mange». Ylva sa at hun hadde prøvd det i norsk.

      De ble enige om å tenke på saken til etter helga. Det er en måte å bestemme seg på uten å gjøre det. Regnearket ble liggende på Ylvas maskin, og journalisten fikk beskjed om at det «snart var klart». Men Samira skrev det sjette spørsmålet på lista, og denne gangen var det til dem selv.`,
      { f: premisser(6) },
      { tenk: D`Hvorfor er det nyttig at B5 er en formel, når de alt visste at det bor 318 på øya?`, svar: D`Det er en kontroll. Hvis gruppene ikke blir 318 til sammen, har de glemt noen eller talt noen to ganger. Tallet 264 er nettopp det som blir igjen når elevene og pendlerne er trukket fra.` }
    ], oppg: [
      O(1, abc("Løs likningene.", D`$6x-5=2x+19$`, D`$3(x-2)=x+4$`), svar(D`$x=6$`, D`$x=5$`)),
      O(2, D`Farten til et skip i knop er $k=\frac{v}{1,852}$, der $v$ er farten i km/h. Snu formelen, og finn farten i km/h til en båt på 25 knop.`, D`$v=1,852k$. $1,852\cdot 25=46,3$ km/h.`),
      O(2, D`I et regneark står det 8 i A1 og 3 i B1. I C1 står formelen

=(A1−B1)^2+A1/2

Hva viser cella?`, D`$5^2+4=29$.`),
      O(3, D`Et bord med plass til seks settes inntil et likt bord med kortsida mot kortsida. Da forsvinner to plasser. Lag en formel for antall plasser med $n$ bord på rekke.`, D`Ett bord har to på hver langside og én på hver kortside. $4n+2$. Prøve: $n=1$ gir 6 og $n=2$ gir 10.`),
      O(3, D`Løs likningen $\frac{x+1}{3}=\frac{x}{4}+1$.`, D`Gang med 12: $4x+4=3x+12$, så $x=8$. Prøve: $\frac{9}{3}=3$ og $\frac{8}{4}+1=3$.`),
      O(4, D`Kroppen bryter ned koffein slik at omtrent halvparten er igjen etter fem timer. Lag et regneark på papir som viser hvor mye som er igjen av 200 mg hver femte time i ett døgn. Skriv formelen du kopierer. (Tida varierer mye fra person til person.)`, D`B1: 0,5. B3: 200. B4: =B3\*B\$1, kopiert nedover. 0 t: 200, 5 t: 100, 10 t: 50, 15 t: 25, 20 t: 12,5 mg. (25 timer: 6,25 mg.)`),
      O(4, D`Snu formelen $A=\pi r^2$ slik at $r$ står alene. Hvor stor radius har en rund duk på 2 m²?`, D`$r=\sqrt{\frac{A}{\pi}}$ gir radius $\sqrt{\frac{2}{\pi}}\approx 0,80$ m når arealet er 2 m².`),
      O(5, D`Skriv et program eller et regneark (på papir) som finner ut hvor mange uker det tar å spare til en sykkel til 6 000 kr når du begynner med 800 kr og sparer 250 kr i uka. Løs også oppgaven med en likning.`, D`Likning: $800+250x=6\,000$ gir $x=20,8$, altså 21 uker. Program: spart = 800, uke = 0, og så en løkke: while spart < 6000: spart = spart + 250 og uke = uke + 1. Det skriver ut 21.`)
    ] }
  ],
  sam: [
    D`**Likninger:** Gjør det samme på begge sider. Gang alle leddene med fellesnevneren hvis det er brøker. Sett prøve på svaret.`,
    D`**Formler:** Finn ut hva bokstavene står for, hvilken enhet de har, og når formelen gjelder. Snu dem som en likning.`,
    D`**Lage en formel:** Finn det som er fast, og det som varierer. Prøv på minst to tilfeller.`,
    D`**Regneark:** En formel begynner med =. Radnumrene følger med når du kopierer, og B\$1 låser raden.`,
    D`**Et godt regneark** har enheter og kilder, ingen tall gjemt i formlene, og en kontroll.`,
    D`**Programmer:** Følg variablene i en tabell, og si hva programmet finner ut.`],
  samf: svg(500, 126, [["Likning", "3n + 1 = 61", "ett svar", "bla"], ["Formel", "F = 3n + 1", "gjelder alltid", "oransje"], ["Regneark", "=3*A2+1", "mange tall", "gronn"], ["Program", "3 * n + 1", "gjentar", "lilla"]].map(([a, b, c, f], i) => R(6 + i * 123, 12, 117, 104, f, { r: 10, o: .16 }) + F.tx(64.5 + i * 123, 38, a, { s: 17, f }) + F.tx(64.5 + i * 123, 69, b, { s: 16 }) + F.tx(64.5 + i * 123, 98, c, { s: 15.5, v: 500 })).join(""), "Den samme sammenhengen skrevet som likning, formel, regneark og program", 540) }
]];
}
