/* Lærebok: Matematikk 2P, kapittel 8: figurtall, algoritmer og programmer for modeller. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Alle programmene er kjørt, og utskriftene er kopiert fra kjøringene. Ryktemodellen: nye = (N − vet) · (1 − (1 − 1/N)^(2 · nye)). Den ender på 79,7 % for alle store N. */
{
const { D, K, tx, L, R, C, P, svg, graf, kode, tabell, kurve, O, paastand, dom, tavle } = BOKER["matte-2p"].hj;
// Kopper stablet i en trekant med n rader. x og y er nederste venstre hjørne
const kopp = (x, y, s, f = "bla") => P(`M${x + s * .1} ${y - s * .86}L${x + s * .9} ${y - s * .86}L${x + s * .78} ${y}L${x + s * .22} ${y}Z`, f, { o: .32, b: 1.8 });
const stabel = (n, x, y, s, f) => { let r = ""; for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) r += kopp(x + (j + i / 2) * s, y - i * s * .86, s, f); return r; };
const stabler = svg(520, 184, [[1, 14], [2, 76], [3, 180], [4, 326]].map(([n, x]) => { const s = 42; return stabel(n, x, 150, s) + F.tx(x + n * s / 2, 176, "n = " + n, { s: 16 }); }).join(""), "Kopper stablet i trekanter med 1, 2, 3 og 4 rader: 1, 3, 6 og 10 kopper", 580);
// To like trekanter blir et rektangel
const dobbel = (() => { const s = 32; let r = ""; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) r += C(40 + j * s, 30 + i * s, 11.5, j <= i ? "bla" : "oransje", { o: .5, b: 1.8 }); r += L(8, 14, 8, 142, { pil: false, b: 1.6 }); return svg(470, 178, `<g transform="translate(50 0)">` + r + tx(2, 83, "n = 4", { s: 16, a: "end", f: "ink" }) + L(24, 160, 184, 160, { b: 1.6 }) + F.tx(104, 177, "n + 1 = 5", { s: 16 }) + tx(222, 62, "4 rader med 5 i hver: 20", { s: 16, a: "start", f: "ink" }) + tx(222, 90, "Halvparten er blå: 10", { s: 16, a: "start", f: "bla" }) + "</g>", "Fire rader med fem prikker i hver. Halvparten er blå, og de blå er det fjerde trekanttallet, 10", 560); })();
// Bord på rad: n bord, stoler rundt
const bord = svg(560, 150, [[1, 14], [2, 142], [3, 330]].map(([n, x]) => { const b = 60, h = 40, y = 48; let s = ""; for (let i = 0; i < n; i++) { s += R(x + 14 + i * b, y, b, h, "gul", { o: .35 }); [17, 43].forEach(q => { s += C(x + 14 + i * b + q, y - 12, 8, "bla") + C(x + 14 + i * b + q, y + h + 12, 8, "bla"); }); } s += C(x + 2, y + h / 2, 8, "bla") + C(x + 26 + n * b, y + h / 2, 8, "bla"); return s + F.tx(x + 14 + n * b / 2, 136, n + (n > 1 ? " bord, " : " bord, ") + (4 * n + 2) + " stoler", { s: 15.5 }); }).join(""), "Ett bord har 6 stoler, to bord 10 stoler og tre bord 14 stoler", 580);
// Hvem forteller til hvem: 1, 2, 4, 8
const tre = (() => { const lag = [[260], [140, 380], [80, 200, 320, 440], [50, 110, 170, 230, 290, 350, 410, 470]], Y = [24, 74, 124, 174]; let s = ""; lag.forEach((l, i) => { if (i) l.forEach((x, j) => { s += L(lag[i - 1][j >> 1], Y[i - 1], x, Y[i], { b: 1.8 }); }); }); lag.forEach((l, i) => { l.forEach(x => { s += C(x, Y[i], 11, ["rod", "oransje", "gul", "bla"][i], { o: 1 }); }); s += tx(570, Y[i] + 6, `dag ${i}: ${2 ** i} nye`, { s: 15.5, f: "ink" }); }); return svg(640, 196, s, "Én person forteller til to, som forteller til to hver: 1, 2, 4 og 8 nye", 640); })();
// Det samme, men noen har hørt det før
const treekte = (() => { const X = [[260], [140, 380], [80, 200, 320, 440]], Y = [24, 82, 140]; let s = L(260, 24, 140, 82, { b: 1.8 }) + L(260, 24, 380, 82, { b: 1.8 }) + L(140, 82, 80, 140, { b: 1.8 }) + L(380, 82, 320, 140, { b: 1.8 }) + L(380, 82, 440, 140, { b: 1.8 }) + `<path d="M150 78Q220 100 250 36" fill="none" stroke="var(--t-rod,#c0281b)" stroke-width="2.4" stroke-dasharray="6 5"/>` + `<path d="M80 152Q120 200 320 154" fill="none" stroke="var(--t-rod,#c0281b)" stroke-width="2.4" stroke-dasharray="6 5"/>`; [[260, 24, "rod"], [140, 82, "oransje"], [380, 82, "oransje"], [80, 140, "gul"], [320, 140, "gul"], [440, 140, "gul"]].forEach(([x, y, f]) => { s += C(x, y, 11, f, { o: 1 }); }); return svg(560, 196, s + tx(150, 116, "", {}) + tx(498, 178, "«Det vet jeg alt.»", { s: 15.5, f: "rod" }), "Noen av dem som blir fortalt hemmeligheten, har hørt den før. Stiplede streker går tilbake til folk som alt vet det", 580); })();
const RYKTE = N => { let v = 1, y = 1; const p = [[0, 1 / N * 100]]; for (let d = 1; d <= 30; d++) { y = (N - v) * (1 - (1 - 1 / N) ** (2 * y)); v += y; p.push([d, v / N * 100]); } return p; };
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 8 */
{ navn: "Mønstre og programmering", laer: [
    "Finne formelen bak et tallmønster",
    "Lese et program linje for linje og si hva det skriver ut",
    "Finne og rette feil i et program",
    "Bruke løkker til å regne ut modeller steg for steg",
    "Forklare hvorfor en modell stemmer til å begynne med og ikke til slutt"],
  inn: [D`Spørsmålstegnet på plakaten ble lagt merke til. En onsdag i april sto det i vinduet. Torsdag visste de det på butikken, og fredag ble Nasrin spurt på jobb om det var noe galt med koppene. «Hvem har du snakket med?» sa hun. Det hadde vært en i kantina, som hadde det fra en annen.

    Da var emnet til episode 8 gitt. Jon Isak kom med påstanden:`,
    { f: paastand(8) },
    D`Slike påstander er morsomme å si høyt og kjedelige å regne ut for hånd. Derfor handler dette kapittelet om å få noe annet til å gjøre regningen. Først ser vi etter mønstre, for den som finner mønsteret, slipper å telle. Så lærer du å lese og rette enkle programmer. Til slutt setter vi et program på hemmeligheten.`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Mønstre og figurtall", ferd: ["m12p-figurtall"], antall: [1, 1, 1, 1, 1], inn: [
      D`Dette delkapittelet er repetisjon fra ungdomsskolen. Det er med fordi det trener den evnen du bruker mest når du lager modeller: å se *hvordan noe er bygd opp*.

      Trykkeriet skulle ha publikum, og Tarjei hadde lånt bord. Rundt ett bord er det plass til 6. Settes bordene på rad, blir det slik:`,
      { f: bord, t: "Hvor mange får plass ved n bord?" },
      { eks: D`Finn en formel for antall stoler $S_n$ ved $n$ bord på rad. Hvor mange bord trengs til 60 personer?`, los: [
        D`**Se på figuren.** Hvert bord har 4 stoler på langsidene. I tillegg er det alltid 2 stoler, én i hver ende.`,
        D`Formelen er $S_n=4n+2$.`,
        D`Kontroll: $n=3$ gir $4\cdot 3+2=14$. Det stemmer med figuren.`,
        D`60 personer: $4n+2=60$ gir $n=14,5$. De trenger 15 bord. I trykkeriet valgte de tre rader med fem bord, og $3\cdot(4\cdot 5+2)=66$.`] },
      { regel: D`**Lineært mønster:** Øker tallene like mye hver gang, er formelen $a_n=d\cdot n+c$.

        - $d$ er økningen.
        - $c$ finner du ved å sette inn det første tallet.`, navn: "Når økningen er lik hver gang" },
      D`Det finnes to måter å beskrive et mønster på. «Legg til 4» forteller hvordan du går fra ett tall til det neste. Det kalles **rekursivt**. Formelen $4n+2$ gir deg tall nummer 100 direkte. Det kalles **eksplisitt**. Begge er riktige, men de er nyttige til ulike ting. Et regneark regner som regel rekursivt, celle for celle. Skal du vite hvor mange stoler det blir ved to hundre bord, vil du ha den eksplisitte. Skal du sette ut bordene ett for ett, holder det å huske «fire til».

      ### Trekanttallene
      Koppen hos bakeren var hentet hjem til publikumskvelden, så nå var alle samlet. Jon Isak stablet dem mens de andre diskuterte, med én mindre i hver rad oppover.`,
      { f: stabler, t: "1, 3, 6 og 10 kopper." },
      D`Her øker ikke tallene like mye. Økningene er 2, 3 og 4, så formelen er ikke lineær. Trikset er å legge to like trekanter sammen, den ene opp ned. Da blir det et rektangel, og prikker i et rektangel teller du ved å gange:`,
      { f: dobbel, t: "To trekanter med fire rader blir et rektangel på 4 · 5." },
      { regel: D`Trekanttall nummer $n$ er summen $1+2+3+\ldots+n$:

        $$T_n=\frac{n(n+1)}{2}$$`, navn: "Trekanttall" },
      { eks: D`De har 48 kopper. Hvor mange rader kan stabelen få, og hvor mange kopper er til overs?`, los: [
        D`Prøv: $T_9=\frac{9\cdot 10}{2}=45$ og $T_{10}=\frac{10\cdot 11}{2}=55$.`,
        D`Ni rader går, ti rader går ikke. $48-45=3$ kopper til overs.`,
        D`Tarjei tok den ene, Nasrin den andre. Den tredje ble stående foran Eldbjørg. Hun snudde den så teksten vendte bort.`] },
      { tab: [["Figur nummer", "1", "2", "3", "4", "5"], ["Antall", "1", "3", "6", "10", "15"], ["Økning", "", "2", "3", "4", "5"], ["Økning av økningen", "", "", "1", "1", "1"]], t: "Er økningen av økningen konstant, er formelen av andre grad. Tallet foran $n^2$ er halvparten av den." },
      { feil: D`Mønsteret er 5, 9, 13, 17. Formelen er $n+4$.`, rett: D`$n+4$ er det du gjør for å komme til neste tall, men $n$ er *nummeret* på figuren. Økningen skal stå foran $n$: $4n+c$. Det første tallet gir $4+c=5$, så formelen er $4n+1$. Sett alltid inn $n=1$ og $n=2$ som kontroll.` },
      { tenk: D`Fem personer skal hilse på hverandre med håndtrykk. Hvor mange håndtrykk blir det? Hvor finner du trekanttallene?`, svar: D`Den første hilser på 4, den neste på 3 nye, så 2 og så 1. $4+3+2+1=10$, altså $T_4$. Med $n$ personer blir det $\frac{n(n-1)}{2}$.` }
    ], oppg: [
      O(1, D`Finn de to neste tallene. a) 7, 10, 13, 16, … b) 2, 6, 18, 54, … c) 1, 4, 9, 16, …`, D`a) 19 og 22 b) 162 og 486 c) 25 og 36`),
      O(1, D`Et mønster har formelen $a_n=5n-2$. Skriv de fire første tallene.`, D`3, 8, 13, 18`),
      O(2, D`Finn formelen for 8, 15, 22, 29, …, og regn ut tall nummer 50.`, D`$7n+1$. Tall nummer 50 er 351.`),
      O(3, D`Rundt et kvadratisk bed på $n\times n$ fliser legges én rad med fliser. Når $n=1$, trengs 8 fliser. a) Hvor mange trengs når $n=2$ og $n=3$? b) Finn en formel.`, D`a) 12 og 16 b) $4n+4$: $n$ langs hver av de fire sidene og 4 i hjørnene.`),
      O(3, D`Hvor mange kopper trengs til en stabel med 12 rader? Hvor mange rader er det i en stabel med 120 kopper?`, D`$T_{12}=78$. $T_{15}=\frac{15\cdot 16}{2}=120$, altså 15 rader.`),
      O(4, D`I en serie spiller hvert av 14 lag to kamper mot hvert av de andre. Hvor mange kamper blir det?`, D`$14\cdot 13=182$ kamper. Hvert par møtes to ganger, så det er dobbelt av $\frac{14\cdot 13}{2}=91$.`),
      O(5, D`Butikken stabler hermetikkbokser i en pyramide med kvadratisk grunnflate: 1 på toppen, 4 under, 9 under det igjen. a) Hvor mange bokser er det i de fem øverste lagene? b) Butikken har 100 bokser. Hvor mange hele lag blir det?`, D`a) $1+4+9+16+25=55$ b) Seks lag er 91 og sju lag er 140. Seks lag, og 9 bokser til overs.`)
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Les, følg og rett et program", ferd: ["m12p-kode"], antall: [1, 1, 1, 1, 1], inn: [
      D`En **algoritme** er en oppskrift som er så nøyaktig at den kan følges uten å tenke. En kakeoppskrift er nesten det, helt til det står «stek til den er ferdig». Et **program** er en algoritme skrevet i et språk en datamaskin forstår. I denne boka bruker vi Python.

      Du trenger ikke være flink til å skrive kode for å klare 2P. Du skal kunne *lese* et kort program, følge det linje for linje på papir og finne ut hvorfor det gjør noe annet enn det skulle.`,
      { tab: [["Kode", "Betyr"], ["x = 5", "legg 5 i variabelen x"], ["x = x + 3", "ta det som er i x, legg til 3, og legg svaret tilbake i x"], ["2 * x", "to ganger x"], ["x ** 2", "x i andre"], ["1.9", "desimaltall skrives med punktum"], ["print(x)", "skriv ut det som er i x"]], t: "En **variabel** er et navn på en verdi. Tegnet = betyr «blir», ikke «er lik»." },
      D`### Løkker
      En løkke gjentar noe. **for** brukes når du vet hvor mange ganger. Alt som er rykket inn under *for*, hører til løkka.`,
      { f: kode(["s = 0", "for rad in range(1, 5):", "    s = s + rad", "print(s)"], { ut: ["10"] }), t: "Hvor mange kopper er det i en stabel med fire rader?" },
      { eks: D`Følg programmet over for hånd. Hvorfor skriver det 10?`, f: tabell([["Runde", "rad", "s"], ["før løkka", "", "0"], ["1", "1", "0 + 1 = 1"], ["2", "2", "1 + 2 = 3"], ["3", "3", "3 + 3 = 6"], ["4", "4", "6 + 4 = 10"]]), los: [
        D`Lag en tabell med én kolonne for hver variabel, og én rad for hver runde.`,
        D`**range(1, 5)** gir tallene 1, 2, 3 og 4. Den stopper *før* 5.`,
        D`print står ikke rykket inn. Derfor skrives s bare ut én gang, etter at løkka er ferdig.`] },
      D`**while** brukes når du ikke vet hvor mange ganger det trengs. Den fortsetter *så lenge* noe er sant. **if** og **else** velger mellom to veier.`,
      { eks: D`Episode 1 ble lastet ned 520 ganger, og modellen fra kapittel 1 sier 10 % mer for hver episode. Når passerer den 5 000? Forklar programmet.`, f: kode(["f = 520", "episode = 1", "while f < 5000:", "    f = f * 1.1", "    episode = episode + 1", "print(episode)"], { ut: ["25"] }), los: [
        D`Linje 1 og 2 er startverdiene.`,
        D`Linje 3 spør før hver runde: Er f fortsatt under 5 000? Er svaret ja, kjøres linje 4 og 5.`,
        D`Etter 24 runder er f omtrent 5 122. Da er vilkåret usant, og programmet går videre til linje 6.`,
        D`Kontroll: $520\cdot 1,1^{24}\approx 5\,122$ og $520\cdot 1,1^{23}\approx 4\,656$.`] },
      { regel: D`1. Finn **startverdiene**.
        2. Finn **løkka**: Hvor mange ganger går den, eller hva stopper den?
        3. Følg de første rundene i en **tabell**.
        4. Se hva som **skrives ut**, og om det skjer inne i løkka eller etter den.`, navn: "Å lese et program" },
      D`### En løkke for lite
      Jon Isak ville vise at hele Norge vet hemmeligheten etter 22 dager. Den første dagen forteller du den til to. Neste dag forteller de to den til to hver, og slik fortsetter det. Han skrev dette:`,
      { f: kode(["nye = 1", "vet = 1", "for dag in range(1, 22):", "    nye = 2 * nye", "    vet = vet + nye", "print(vet)"], { ut: ["4194303"] }), t: "Hvor mange vet det?" },
      D`4 194 303. Det bor over fem og en halv million mennesker i Norge. «Rart», sa Jon Isak. «Løkka går jo 22 runder.» Eldbjørg bladde om til en ny side i boka.`,
      { eks: D`Hvor mange runder går løkka? Rett programmet.`, los: [
        D`range(1, 22) gir 1, 2, 3, …, 21. Det er 21 runder, ikke 22.`,
        D`Skal dag 22 være med, må det stå **range(1, 23)**. Da skriver programmet 8388607.`,
        D`Kontroll med mønsteret: Etter 1, 2 og 3 dager vet 3, 7 og 15 det. Det er alltid én mindre enn en potens av 2, så formelen er $2^{n+1}-1$. $2^{23}-1=8\,388\,607$.`] },
      { feil: D`Løkka er **for i in range(1, 10)**. Den går 10 runder.`, rett: D`Den går 9 runder. range(1, 10) stopper på 9. Skal du ha 10 runder, skriver du range(1, 11) eller range(10). Den siste gir 0, 1, …, 9.` },
      { tenk: D`Hva skjer hvis linjen «episode = episode + 1» blir borte i programmet om nedlastinger? Hva om «f = f * 1.1» blir borte?`, svar: D`Uten den første skriver programmet 1, for telleren økes aldri. Uten den andre blir f aldri større, vilkåret er alltid sant, og programmet stopper aldri.` }
    ], oppg: [
      O(1, "Hva skriver programmet?", D`17`, { f: kode(["x = 5", "x = 3 * x", "x = x + 2", "print(x)"]) }),
      O(1, "Hvor mange runder går løkka? a) for i in range(1, 8): b) for i in range(6): c) for i in range(3, 10):", D`a) 7 b) 6 c) 7`),
      O(2, "Lag en tabell over variablene, og finn det som skrives ut.", D`p blir 200, 400 og 800 etter de tre rundene. Programmet skriver 800.`, { f: kode(["p = 100", "for i in range(3):", "    p = 2 * p", "print(p)"]) }),
      O(3, "Programmet skal regne ut hvor mange år det tar før 20 000 kr er blitt til 25 000 kr med 4 % rente. Det stopper aldri. Finn feilen, og rett den.", D`Linje 4 legger ikke svaret tilbake i b. Det skal stå b = b * 1.04. Da skriver programmet 6, for $20\,000\cdot 1,04^6\approx 25\,306$.`, { f: kode(["b = 20000", "aar = 0", "while b < 25000:", "    b * 1.04", "    aar = aar + 1", "print(aar)"]) }),
      O(3, "En parkering koster 30 kr per time, men høyst 180 kr. a) Hva skriver programmet? b) Hva skriver det når t = 8?", D`a) 120 b) 180`, { f: kode(["t = 4", "pris = 30 * t", "if pris > 180:", "    pris = 180", "print(pris)"]) }),
      O(4, "Programmet skal skrive summen 2 + 4 + 6 + … + 100. Hva skriver det egentlig? Rett det på to ulike måter.", D`Det går til 98 og skriver 2450. Riktig svar er 2550. Skriv range(1, 51), eller legg til 100 etter løkka.`, { f: kode(["s = 0", "for i in range(1, 50):", "    s = s + 2 * i", "print(s)"]) }),
      O(4, D`Skriv et program som finner det første trekanttallet som er større enn 1 000.`, D`Ett forslag: n = 1 og T = 1, så while T <= 1000: n = n + 1 og T = T + n, og til slutt print(n, T). Det skriver 45 og 1035.`),
      O(5, "Hva finner programmet? Forklar hvorfor det virker, og hva variabelen best gjør.", D`Det prøver alle hele $x$ fra 0 til 12 i $x(24-2x)$ og husker den største verdien. Det skriver 6 og 72. best er det største arealet hittil.`, { f: kode(["best = 0", "for x in range(0, 13):", "    A = x * (24 - 2 * x)", "    if A > best:", "        best = A", "        svar = x", "print(svar, best)"]) })
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Programmer som regner ut modeller", km: "KM447", inn: [
      D`I kapittel 1 regnet du modeller steg for steg i et regneark. Et program gjør det samme med en løkke. Den store fordelen er at du kan legge inn regler som ikke passer i en enkel formel: et gebyr hver måned, et tak, eller at noe bremser.

      ### Et lån med alt på plass
      Tarjei skylder 12 000 kr på et kredittkort. Renta er 1,9 % i måneden, og han betaler 600 kr hver gang. Hvor lenge varer det?`,
      { f: kode(["gjeld = 12000", "mnd = 0", "renter = 0", "while gjeld > 0:", "    rente = gjeld * 0.019", "    renter = renter + rente", "    gjeld = gjeld + rente - 600", "    mnd = mnd + 1", "print(mnd, round(renter))"], { ut: ["26 3240"] }), t: "Kredittkortet fra kapittel 3, nå med renter som telles opp." },
      { eks: D`Følg de to første rundene for hånd. Hvordan henger svaret 3240 sammen med de 26 månedene?`, f: tabell([["Måned", "Rente", "Ny gjeld"], ["1", "228", "11 628"], ["2", "220,93", "11 248,93"]]), los: [
        D`Måned 1: $12\,000\cdot 0,019=228$. Ny gjeld: $12\,000+228-600=11\,628$.`,
        D`Måned 2: $11\,628\cdot 0,019\approx 220,93$. Ny gjeld: $11\,628+220,93-600=11\,248,93$.`,
        D`Etter 26 måneder er det betalt $25\cdot 600$ kr og en siste, mindre rate. $12\,000+3\,240=15\,240$, så den siste er 240 kr.`,
        D`Hva hvis han betalte 228 kr i måneden? Da dekker han bare rentene, gjelda blir stående på 12 000, og programmet stopper aldri. Det gjør ikke lånet heller.`] },
      { visste: D`round(renter) runder av til helt tall. Python runder .5 til nærmeste *partall*, så round(2.5) gir 2. Det er sjelden viktig, men greit å vite når svaret ditt er én krone feil.` },
      D`### En hemmelighet med folk i
      Påstanden om hemmeligheten bygger på at alle som blir fortalt den, er *nye*. Det stemmer den første dagen. Men i en bygd på 6 480 treffer du snart noen som alt har hørt det.`,
      { f: treekte, t: "De stiplede strekene er bortkastet. Hemmeligheten når ingen nye." },
      D`Vi lager en modell der hver person som får vite noe, forteller det til to *tilfeldige* andre neste dag, og så er ferdig med det. Er halvparten av bygda alt innvidd, er omtrent halvparten av samtalene bortkastet.`,
      { regel: D`En modell der veksten bremser, bygger vi slik:

        1. Regn ut hvor mange som blir fortalt det i dag.
        2. Finn hvor stor *andel* som ikke har hørt det.
        3. Bare den andelen er nye.
        4. Legg de nye til dem som vet det. Gjenta.`, navn: "Steg for steg når noe bremser" },
      { eks: D`Dag 10 er det 664 nye i Elvestrand, og 1 547 av 6 480 vet det. Omtrent hvor mange nye blir det dag 11?`, los: [
        D`De 664 forteller det til $2\cdot 664=1\,328$ personer.`,
        D`Andelen som ikke har hørt det, er $\frac{6\,480-1\,547}{6\,480}\approx 0,761$.`,
        D`$1\,328\cdot 0,761\approx 1\,011$ nye.`,
        D`Programmet til Jon Isak sier 914. Det tar også hensyn til at to kan fortelle det til *samme* person på samme dag. For hånd er det greit å se bort fra det så lenge de nye er få.`] },
      { f: kode(["N = 6480", "nye = 1", "vet = 1", "dag = 0", "while nye >= 0.5:", "    sjanse = 1 - (1 - 1/N) ** (2 * nye)", "    nye = (N - vet) * sjanse", "    vet = vet + nye", "    dag = dag + 1", "print(dag, round(vet))"], { ut: ["23 5164"] }), t: "Linje 6 er sjansen for at en bestemt person blir fortalt det minst én gang i dag." },
      D`Linje 6 trenger du ikke å kunne lage selv, men den kan leses. $\frac{1}{N}$ er sjansen for at en bestemt samtale går til akkurat deg. $1-\frac{1}{N}$ er sjansen for at den ikke gjør det. Den opphøyd i antall samtaler er sjansen for at *ingen* går til deg.

      Se på linje 5 også. Programmet stopper når det blir færre enn en halv ny person om dagen. Et program trenger et sånt punkt, og det er *du* som må velge det.`,
      { feil: D`Programmet skrev 5164, så det er nøyaktig 5 164 som får vite det.`, rett: D`Tallet er nøyaktig regnet ut, men modellen er omtrentlig. Folk forteller ikke ting til to tilfeldige. De forteller det til søstera si. Skriv heller «rundt 5 000».` }
    ], oppg: [
      O(1, D`Du har 8 000 kr og tar ut 450 kr i måneden. Følg programmet i tre runder. Hva er igjen da?`, D`$8\,000-3\cdot 450=6\,650$ kr`, { f: kode(["igjen = 8000", "mnd = 0", "while igjen >= 450:", "    igjen = igjen - 450", "    mnd = mnd + 1", "print(mnd, igjen)"]) }),
      O(1, D`Et program starter med b = 5000. I løkka står b = b * 1.03. Hva betyr 1.03, og hva er b etter to runder?`, D`3 % vekst. $5\,000\cdot 1,03^2=5\,304,50$.`),
      O(2, D`En kopp kaffe er 80 °C. Rommet er 20 °C. For hvert minutt minker forskjellen med 5 %. Skriv den linja i løkka som regner ut ny forskjell, og finn temperaturen etter to minutter.`, D`d = d * 0.95. Forskjellen er $60\cdot 0,95^2=54,15$, så kaffen er omtrent 74 °C.`),
      O(3, D`Vi sparer 1 000 kr i starten av hvert år til 5 % rente. Hva skriver programmet? Regn for hånd.`, D`Første runde: 1 050. Andre: 2 152,50. Tredje: 3 310,125. Programmet skriver 3310.`, { f: kode(["s = 0", "for aar in range(3):", "    s = (s + 1000) * 1.05", "print(round(s))"]) }),
      O(3, D`Se på lånet til Tarjei. Hva må endres i programmet hvis kortet også har et gebyr på 45 kr i måneden? Vil det da ta flere eller færre måneder?`, D`Linje 7 blir gjeld = gjeld + rente + 45 - 600. Det tar flere måneder, for han betaler i praksis bare 555 kr.`),
      O(4, D`I en skole med 400 elever har 120 hørt et rykte, og 50 av dem hørte det i går. Hver av dem forteller det til to tilfeldige i dag. Omtrent hvor mange nye får høre det?`, D`$2\cdot 50\cdot\frac{280}{400}=70$ nye.`),
      O(5, D`Lag et program som finner ut hvor mange år det tar før prisene er doblet når prisveksten er 2,5 % i året. Hva må svaret bli? Kontroller med formelen for vekstfaktor.`, D`p = 1, aar = 0, while p < 2: p = p * 1.025 og aar = aar + 1, og print(aar). Svaret er 29, for $1,025^{28}\approx 1,996$ og $1,025^{29}\approx 2,046$.`)
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Dommen, og test deg selv", km: "KM447", inn: [
      D`Første del av påstanden er ren doblingsvekst, og den er regnet riktig. Doblinger blir store lenge før du venter det. Etter ti dager er det 2 047 som vet det, etter tjue er det over to millioner.`,
      { f: tre, t: "1, 3, 7 og 15 vet det etter 0, 1, 2 og 3 dager." },
      { eks: D`Hvor mange vet hemmeligheten etter 21 og 22 dager, hvis alle som får høre den, er nye? Det bor 5 627 400 mennesker i Norge.`, navn: "Påstand 8", los: [
        D`Etter $n$ dager vet $2^{n+1}-1$ det.`,
        D`Etter 21 dager: $2^{22}-1=4\,194\,303$. Ikke nok.`,
        D`Etter 22 dager: $2^{23}-1=8\,388\,607$. Det er nesten tre millioner *flere* enn det bor i landet.`,
        D`Der er feilen. De siste kan ikke være nye, for det finnes ikke så mange å fortelle det til.`] },
      D`Så kjørte de det andre programmet, det der noen alt har hørt det.`,
      { f: kurve([["Elvestrand", RYKTE(6480), "oransje", false, [12.4, 47]], ["Norge", RYKTE(5627400), "bla", false, [22.4, 47]]], { x: [0, 30], y: [0, 100], steg: 5, stegY: 20, b: 460, h: 250, prikk: false, enhet: "prosent som vet det" }), t: "Dag 0 til dag 30. Begge kurvene stopper på omtrent 80 prosent." },
      { tab: [["", "Elvestrand", "Norge"], ["Innbyggere", "6 480", "5 627 400"], ["Vet det etter 10 dager", "24 %", "0,04 %"], ["Vet det etter 22 dager", "80 %", "56 %"], ["Vet det til slutt", "80 %", "80 %"]], t: "To helt ulike steder, og det samme svaret til slutt." },
      D`Det overrasket dem alle. Hver femte får aldri vite det, uansett hvor stort landet er. Forklaringen er at samtalene mot slutten nesten alltid går til noen som alt vet det. Da dør ryktet ut før det har nådd fram til alle.`,
      { eks: D`Kan 80 % virkelig stemme? Kontroller med en bygd på 1 000 innbyggere.`, navn: "Regnestykket som må gå opp", los: [
        D`Si at 80 % får vite det. Da er det 800 personer som forteller det til to hver. Det er 1 600 samtaler.`,
        D`Sjansen for at en bestemt samtale *ikke* går til deg, er $\frac{999}{1\,000}=0,999$.`,
        D`Sjansen for at ingen av dem gjør det: $0,999^{1\,600}\approx 0,20$. Altså er det 20 % som aldri hører det, og 80 % som gjør det. Det går opp.`,
        D`Prøv 60 %: Det gir 1 200 samtaler, og $0,999^{1\,200}\approx 0,30$. Da skulle 70 % ha hørt det, ikke 60. Det går *ikke* opp.`] },
      { f: dom(8), t: "Eldbjørg brukte lang tid på denne." },
      D`«Det forklarer hvorfor jeg aldri får vite noe», sa Tarjei.

      Etter modellen skulle nesten hver fjerde i Elvestrand ha hørt om spørsmålstegnet i løpet av ti dager. Hva det *betydde*, var det derimot ingen som kunne fortelle videre, for det var det bare én som visste. «Dere har én episode igjen», sa Eldbjørg og la den lille boka i veska.

      Det er enda en ting å lære her. En modell med dobling er *riktig i starten*. Se på de to kurvene de første dagene. Forskjellen kommer når noe begynner å ta slutt. Det gjelder for rykter, nedlastinger, smitte og salg av kopper. Derfor hører det med til enhver modell å si *hvor lenge* den gjelder, slik du lærte i kapittel 1.

      ### Test deg selv
      Oppgavene er blandet. Får du et program, lager du en tabell over variablene før du gjør noe annet.`,
      { tab: [["Ser du dette", "Så tenk på"], ["økningen er lik hver gang", "lineær formel, $d\\cdot n+c$"], ["økningen øker jevnt", "andregradsformel, trekanttall"], ["ganges med det samme", "vekstfaktor og potens"], ["for … in range(a, b)", "går fra a til b − 1"], ["while", "hva er det som stopper den?"]], t: "Fem kjennetegn." }
    ], oppg: [
      O(1, D`Et mønster starter 11, 14, 17, 20. Finn formelen, og regn ut tall nummer 30.`, D`$3n+8$. Tall nummer 30 er 98.`),
      O(1, D`Hva skriver programmet?`, D`24, for $1\cdot 2\cdot 3\cdot 4=24$.`, { f: kode(["p = 1", "for i in range(1, 5):", "    p = p * i", "print(p)"]) }),
      O(2, D`En melding sendes til tre, som sender den til tre hver neste dag. Hvor mange er *nye* på dag 5? Hvor mange har fått den til sammen da, med avsenderen?`, D`$3^5=243$ nye. Til sammen er det 364.`),
      O(3, D`En bil kostet 340 000 kr og taper 14 % i verdi hvert år. Programmet skal finne når den er verdt under 100 000 kr. Fyll inn linje 3 og 4.`, D`while v >= 100000: og v = v * 0.86. Svaret blir 9 år, for $340\,000\cdot 0,86^9\approx 87\,500$.`, { f: kode(["v = 340000", "aar = 0", "while …………:", "    v = …………", "    aar = aar + 1", "print(aar)"]) }),
      O(3, D`Du stabler 48 kopper i to trekanter ved siden av hverandre. Går det opp uten rest? Prøv ulike størrelser.`, D`Trekanttallene opp til 48 er 1, 3, 6, 10, 15, 21, 28, 36 og 45. $45+3=48$, så ni rader og to rader går opp.`),
      O(4, D`Et rykte har nådd 2 700 av 9 000 innbyggere. I går var det 600 nye, og hver av dem forteller det til to tilfeldige i dag. a) Omtrent hvor mange nye blir det i dag? b) Hva ville ren dobling gitt?`, D`a) $1\,200\cdot 0,7=840$ b) 1 200`),
      O(4, D`Rett påstanden: «Bretter du et ark på midten 50 ganger, rekker det til månen.» Arket er 0,1 mm tykt, og det er omtrent 384 000 km til månen.`, D`$0,1\cdot 2^{50}$ mm $\approx 1,13\cdot 10^{14}$ mm $=113$ millioner km. Regnestykket holder med god margin, men ingen kan brette et ark så mange ganger. For eksempel: «Kunne du brettet et ark 42 ganger, ville det rukket til månen.»`),
      O(5, D`Endre modellen slik at hver person bare forteller det til *én* tilfeldig person, i stedet for to. Forklar uten å regne hva som skjer med ryktet.`, D`Da er det bare én ny om dagen. Første gang noen treffer en som alt vet det, stopper ryktet. Bare en liten del av bygda får høre det. Skal et rykte vokse, må hver fortelle det til mer enn én i snitt.`)
    ] }
  ],
  sam: [
    D`**Lineært mønster:** lik økning $d$ gir formelen $a_n=d\cdot n+c$. Finn $c$ med det første tallet.`,
    D`**Trekanttall:** $T_n=\frac{n(n+1)}{2}$. Her øker økningen.`,
    D`**Rekursivt** betyr fra ett tall til det neste. **Eksplisitt** betyr rett til tall nummer $n$.`,
    D`**for** gjentar et bestemt antall ganger. range(1, 5) gir 1, 2, 3 og 4.`,
    D`**while** gjentar så lenge vilkåret er sant. Noe i løkka må endre vilkåret, ellers stopper den aldri.`,
    D`**Følg et program** med en tabell: én kolonne per variabel og én rad per runde.`,
    D`**Modeller med dobling** er gode i starten. De slutter å gjelde når det ikke er flere igjen.`],
  samf: stabel(4, 0, 0, 1) ? svg(520, 176, stabel(4, 14, 152, 40) + [1, 2, 3, 4].map(i => F.tx(196, 146 - (4 - i) * 34.4, "+ " + i, { s: 16, a: "start" })).join("") + tx(262, 92, "=", { s: 26, f: "ink" }) + tx(296, 92, "4 · 5 : 2 = 10", { s: 20, a: "start", f: "bla" }), "En stabel med fire rader: 1 + 2 + 3 + 4 er 10", 560) : "" }
]];
}
