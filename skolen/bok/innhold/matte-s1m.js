/* Lærebok: Matematikk S1, kapittel 13 Simulering. Hodet og hjelperne står i matte-s1.js.
   Alle programmene er kjørt i Python 3 med frøet som står i dem, og utskriftene er de som kom. */
{
const { D, kap, graf, fordeling, felt, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
// Relativ frekvens av fulle quizkvelder etter i kvelder (random.seed(1))
const FREK = [[1, 0], [2, 0], [3, .333], [4, .5], [5, .4], [6, .5], [8, .375], [10, .4], [13, .385], [16, .438], [20, .45], [25, .44], [30, .433], [40, .425], [50, .42], [65, .385], [80, .362], [100, .38], [150, .353], [200, .34], [250, .336], [300, .36], [350, .357], [400, .35], [450, .344], [500, .34], [550, .349], [600, .345], [650, .349], [700, .346], [750, .337], [800, .334], [850, .334], [900, .334], [950, .332], [1000, .336], [1050, .337], [1100, .337], [1150, .337], [1200, .333], [1250, .333], [1300, .332], [1350, .333], [1400, .331], [1450, .332], [1500, .332], [1550, .33], [1600, .333], [1650, .33], [1700, .332], [1750, .331], [1800, .333], [1850, .33], [1900, .329], [1950, .329], [2000, .331]];
// Ti simulerte år, konto i tusen kroner etter hvert kvartal (random.seed(30))
const AAR = [[100, 108, 151, 194, 202], [100, 143, 186, 229, 237], [100, 43, 51, -6], [100, 43, 86, 129, 172], [100, 43, 51, -6], [100, 43, 51, 59, 102], [100, 143, 86, 94, 37], [100, 108, 116, 124, 67], [100, 143, 151, 194, 137], [100, 43, 86, 129, 172]];
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 13 */
{ navn: "Simulering", laer: [
    "Lese og skrive programmer som simulerer tilfeldige forsøk",
    "Bruke den relative frekvensen som anslag, og vurdere hvor nøyaktig den er",
    "Simulere hele fordelinger, med og uten tilbakelegging",
    "Velge simulering når formlene ikke strekker til"],
  inn: [
    D`I juli ligger Kasim på gulvet bak disken med en bærbar datamaskin på magen. Det er 28 grader ute og tre gjester inne. Siste dag i mai sto det 108 300 kr på kontoen. Siden midten av juni har det gått nedover hver uke, slik det gjør om sommeren.

    «Det er seks uker igjen av avtalen», sier Ylva. «Hva gjør du?»

    «Jeg driver kafeen et år til.» Han snur skjermen. «Ti tusen ganger.»

    Når noe er tilfeldig, kan du prøve det mange ganger og se hva som skjer. Med en terning tar det en ettermiddag. Med et år av livet går det ikke. Men en datamaskin kan late som, og den blir ikke lei. Det kalles **simulering**. Det er ikke like nøyaktig som en formel, men det virker også der ingen har funnet noen formel, og det er de fleste steder.`
  ],
  del: [
/* ---------------------------------------------------------------- 13A */
  { navn: "La maskinen kaste", ferd: ["m12-simulering"], antall: [1, 2, 1, 1, 1], inn: [
      D`I kapittel 12 regnet vi ut at det blir for få stoler på quizen med sannsynligheten 0,347 når 44 er påmeldt. La oss kontrollere det ved å holde 10 000 quizkvelder. Verktøyet er kommandoen random(), som gir et tilfeldig desimaltall fra og med 0 opp til 1. Tallet er mindre enn 0,9 i ni av ti tilfeller. Altså kan vi la «random() < 0.9» bety at en gjest kommer.`,
      { f: kode(["from random import seed, random", "", "seed(1)                      # startpunkt, se teksten", "N = 10000                    # antall kvelder", "fullt = 0                    # kvelder med for få stoler", "for i in range(N):", "    kom = 0                  # nullstilles hver kveld", "    for gjest in range(44):", "        if random() < 0.9:", "            kom = kom + 1", "    if kom > 40:", "        fullt = fullt + 1", "print(fullt / N)"], { ut: ["0.3427"] }), t: "Ti tusen quizkvelder" },
      D`Den innerste løkka holder *én* kveld: 44 gjester kommer eller blir hjemme. Den ytterste gjentar kvelden 10 000 ganger og teller hvor mange som ble for fulle. Svaret er en **relativ frekvens**, antall treff delt på antall forsøk. Den ble 0,3427, mens formelen ga 0,3466.`,
      { regel: D`En **simulering** etterligner et tilfeldig forsøk mange ganger. Er $N$ antall forsøk, bruker vi

        $$P(A)\approx\frac{\text{antall ganger } A \text{ skjedde}}{N}$$

        Etter **store talls lov** nærmer den relative frekvensen seg sannsynligheten når $N$ vokser. Den blir nesten aldri nøyaktig lik.`, navn: "Sannsynlighet fra simulering" },
      { f: graf({ x: [0, 2150], y: [0, .56], steg: 500, stegY: .1, h: 250, xnavn: "kvelder", ynavn: "relativ frekvens", f: [], linje: [{ x1: 0, y1: .3466, x2: 2030, y2: .3466, farge: "rod", stiplet: true }] }, M => `<path d="${FREK.map(([i, v], j) => (j ? "L" : "M") + n1(M.X(i)) + " " + n1(M.Y(v))).join("")}" fill="none" stroke="${FARGE.bla}" stroke-width="2.4"/>` + tx(M.X(1950), M.Y(.3466) - 12, "0,3466", { s: 14.5, f: "rod" })), t: "De 2000 første kveldene. I starten hopper kurven, og så roer den seg." },
      D`### Hvor nøyaktig er det?
      Kjører du et program flere ganger uten å bestemme startpunktet, får du ulike svar. Her er seks kjøringer for hver $N$:`,
      { tab: [[D`$N$`, "Seks anslag på 0,3466"], ["100", "0,38; 0,30; 0,40; 0,32; 0,30; 0,37"], ["1000", "0,336; 0,325; 0,323; 0,333; 0,351; 0,372"], [D`$10\,000$`, "0,343; 0,342; 0,349; 0,352; 0,345; 0,349"]], t: "Flere forsøk gir mindre sprik" },
      D`Med 100 forsøk kan anslaget lett bomme med 0,05. Med 10 000 er bommen gjerne under 0,01. Sammenhengen er at **100 ganger så mange forsøk gir omtrent 10 ganger så godt svar**, fordi feilen avtar med kvadratroten av $N$. Hvorfor det er slik, lærer du i S2. Det betyr at du skal skrive 0,34 eller 0,35, og ikke 0,3427, når du oppgir et svar fra denne simuleringen.

      Hva gjør seed(1)? Datamaskinen kaster ikke terninger. Den følger en regel som lager tall som *oppfører seg* tilfeldig. Med samme **frø** (seed) får du nøyaktig samme tall hver gang. Det er nyttig når andre skal kunne kontrollere det du har gjort, og derfor har alle programmene i dette kapitlet et frø. Dropper du linja, får du nye tall ved hver kjøring.`,
      { eks: "Skriv et program som anslår sannsynligheten for minst én sekser på fire kast. Hva burde svaret bli?", navn: "Fra spørsmål til program", los: [
        { t: "Vi trenger en løkke for de fire kastene og en for alle gjentakelsene:", f: kode(["from random import randint", "", "N = 10000", "treff = 0", "for i in range(N):", "    seksere = 0", "    for k in range(4):", "        if randint(1, 6) == 6:", "            seksere = seksere + 1", "    if seksere >= 1:", "        treff = treff + 1", "print(treff / N)"]) },
        D`randint(1, 6) gir et tilfeldig heltall fra og med 1 til og med 6. Legg merke til de to likhetstegnene: Ett gir en verdi, to spør om noe er likt.`,
        D`Eksakt: $1-\left(\frac{5}{6}\right)^4\approx 0,518$. Med 10 000 forsøk bør programmet gi noe mellom 0,50 og 0,53. Får du 0,67, er det en feil i programmet, ikke uflaks.`] },
      { feil: "Setter «seksere = 0» øverst i programmet, utenfor løkka.", rett: "Da fortsetter tellingen fra den ene runden til den neste, og etter noen få runder er det alltid minst én sekser. Alt som hører til ett forsøk, må nullstilles inne i den ytterste løkka. Alt som samles opp, må nullstilles utenfor." },
      { tenk: "Noen simulerer summen av to terninger med randint(2, 12). Hva blir galt?", svar: D`Da blir alle elleve summer like sannsynlige. I virkeligheten er 7 seks ganger så vanlig som 2. Riktig er randint(1, 6) + randint(1, 6), altså to kast. Simuler det som *skjer*, ikke bare det som kommer ut.` }
    ], oppg: [
      { grad: 1, sp: D`Et program har «if random() < 0.35:». Hvilken sannsynlighet etterlignes? Hvordan ville du skrevet testen for noe som skjer med sannsynligheten $\frac{1}{8}$?`, svar: D`0,35. random() < 1/8, eller random() < 0.125, eller randint(1, 8) == 1.` },
      { grad: 2, sp: "Hva slags forsøk etterligner dette, og omtrent hva skriver det ut?", f: kode(["from random import random", "treff = 0", "for i in range(1000):", "    if random() < 0.25:", "        treff = treff + 1", "print(treff / 1000)"]), svar: "Tusen forsøk der hvert lykkes med sannsynligheten 0,25. Det skriver ut noe nær 0,25, typisk mellom 0,22 og 0,28. (Med frøet 8 ble det 0,231.)" },
      { grad: 3, sp: D`En simulering med $N=400$ gir 0,31, og en med $N=40\,000$ gir 0,334. Hvilket svar stoler du mest på, og omtrent hvor mange ganger mer nøyaktig er det? Kan det rette svaret være $\frac{1}{3}$?`, svar: D`Det siste. 100 ganger så mange forsøk gir omtrent 10 ganger mindre feil. Ja, 0,334 er svært nær $\frac{1}{3}$, og 0,31 er innenfor det man kan vente med 400 forsøk.` },
      { grad: 4, sp: "Skriv et program som anslår sannsynligheten for at minst to av 23 personer har samme bursdag. Tips: len(set(liste)) teller hvor mange ulike tall en liste har.", svar: D`Lag 23 tilfeldige datoer med randint(1, 365) i en liste. Er len(set(liste)) mindre enn 23, er det et treff. Gjenta 10 000 ganger og del. Svaret bør ligge nær 0,507.` },
      { grad: 5, sp: D`En student vil finne sannsynligheten for sju rette i Lotto ved å simulere 10 000 rekker. Hva blir svaret, nesten helt sikkert? Omtrent hvor mange rekker må til for at det skal komme i alt ti treff i snitt? Hva lærer du om simulering av sjeldne hendelser?`, svar: D`0, for sannsynligheten er $\frac{1}{5\,379\,616}$. Ti treff krever omtrent 54 millioner rekker. Simulering passer dårlig for svært sjeldne ting. Der er formelen langt bedre, og at noe ikke skjedde i simuleringen, betyr ikke at det er umulig.` }
    ] },
/* ---------------------------------------------------------------- 13B */
  { navn: "En hel fordeling", ferd: ["m12-simuler-fordeling"], antall: [1, 2, 2, 1, 1], inn: [
      D`Ofte vil vi vite mer enn ett tall. Vi vil se *hele fordelingen*: hvor ofte det blir 0, 1, 2 … Da trenger programmet en liste som holder regnskap, med én plass for hver verdi.`,
      { f: kode(["from random import seed, randint", "", "seed(6)", "antall = [0] * 13            # plass 0 til 12", "for i in range(3600):", "    s = randint(1, 6) + randint(1, 6)", "    antall[s] = antall[s] + 1", "print(antall[2:])            # fra plass 2 og ut"], { ut: ["[105, 205, 314, 402, 467, 615, 494, 419, 285, 194, 100]"] }), t: "Summen av to terninger, 3600 ganger" },
      D`Linja «antall[s] = antall[s] + 1» er hele trikset. Blir summen 7, økes tallet på plass 7 med én. Når løkka er ferdig, står det i lista hvor mange ganger hver sum kom. Vi kastet 3600 ganger fordi det er lett å regne ut hva vi *venter*: $\frac{1}{36}$ av 3600 er 100. For toere venter vi 100, for treere 200, og opp til 600 sjuere.`,
      { f: fordeling([105, 205, 314, 402, 467, 615, 494, 419, 285, 194, 100].map((v, i) => [i + 2, [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1][i] / 36, v / 3600]), { b: 470, tallOver: false, xnavn: "" }), t: "Eksakte sannsynligheter (blå) og relative frekvenser fra simuleringen (oransje)" },
      D`De to passer godt sammen, men ikke helt. Det kom 467 seksere der vi ventet 500, og 494 åttere der vi ventet like mange. Det er ikke noe galt med terningene. Slik ser tilfeldighet ut. Hadde alle elleve tallene stemt nøyaktig med det vi ventet, burde vi heller mistenkt at noen hadde skrevet dem inn for hånd. Folk som dikter opp data, lager dem ofte for pene.`,
      { eks: "I januar manglet 12 av de 300 spillene noe. Fem spill tas ned fra hylla. Simuler fordelingen til antall ufullstendige spill, og sammenlign med den eksakte.", navn: "Uten tilbakelegging", los: [
        { t: "Vi lager hylla som en liste med tolv enere og 288 nuller. Kommandoen sample trekker fem *uten* å legge tilbake, og summen er antall ufullstendige:", f: kode(["from random import seed, sample", "", "seed(12)", "hylla = [1] * 12 + [0] * 288", "antall = [0] * 6", "for i in range(10000):", "    x = sum(sample(hylla, 5))", "    antall[x] = antall[x] + 1", "print(antall)"], { ut: ["[8158, 1697, 144, 1, 0, 0]"] }) },
        { t: "Den hypergeometriske formelen gir sannsynlighetene, og ganget med 10 000 får vi hvor mange vi ventet:", f: tabell([["Ufullstendige", "0", "1", "2", "3"], ["Simulert", "8158", "1697", "144", "1"], ["Ventet", "8142", "1720", "133", "5"]]) },
        D`Anslagene for 0 og 1 er gode. For 3 er det bare ett treff, og da kan vi nesten ikke si noe. Fire og fem ufullstendige kom aldri, men de er mulige.`] },
      { regel: D`- **Samme sannsynlighet hver gang (binomisk):** bruk random() < p, eller randint, i en løkke.
        - **Uten tilbakelegging (hypergeometrisk):** lag en liste med alle elementene, og bruk sample.
        - **Hele fordelingen:** en liste med én plass for hver verdi, der du legger til én på riktig plass.
        - **Kontroll:** Summen av alle antallene skal være $N$. Sammenlign med formelen når den finnes.`, navn: "Slik simulerer du en fordeling" },
      { feil: "Bruker randint(1, 300) fem ganger for å trekke fem spill.", rett: D`Da kan samme spill bli trukket to ganger, og modellen er blitt binomisk. Her betyr det lite, fordi 300 er mye mer enn fem. Men trekker du fem elever fra en klasse på tjue på den måten, blir fordelingen merkbart feil, som i 12D.` },
      D`### Forventningsverdien følger med
      Når du har fordelingen, har du også et anslag på forventningsverdien. Fra listen over: $\frac{0\cdot 8158+1\cdot 1697+2\cdot 144+3\cdot 1}{10\,000}=0,1988$. Den eksakte er $5\cdot\frac{12}{300}=0,2$. Du kan også la programmet legge sammen alle verdiene underveis og dele på $N$ til slutt. Det er nyttig når variabelen kan få svært mange verdier.`,
      { tenk: D`I programmet med terningene står det «[0] * 13», selv om det bare er elleve mulige summer. Hvorfor?`, svar: "Listen må ha en plass nummer 12, og plassene telles fra 0. Da trengs det 13 plasser. Plass 0 og 1 blir aldri brukt, men det er enklere enn å regne om." }
    ], oppg: [
      { grad: 1, sp: "En liste heter antall og inneholder [12, 38, 41, 9]. Den viser hvor ofte det ble 0, 1, 2 og 3 treff. Hvor mange forsøk er gjort? Hva er anslaget på sannsynligheten for minst to treff?", svar: D`100 forsøk. $\frac{41+9}{100}=0,50$` },
      { grad: 2, sp: D`Regn ut et anslag på forventningsverdien fra listen [12, 38, 41, 9], der tallene viser hvor ofte det ble 0, 1, 2 og 3 treff. Kan dette være et binomisk forsøk med $n=3$ og $p=0,5$?`, svar: D`$\frac{0+38+82+27}{100}=1,47$. Ja, forventet er 1,5, og de ventede antallene er 12,5, 37,5, 37,5 og 12,5.` },
      { grad: 3, sp: "Skriv et program som simulerer hvor mange menn det blir når 8 personer trekkes fra 24 kvinner og 16 menn. Hvordan finner du et anslag på sannsynligheten for høyst én mann?", svar: "liste = [1] * 16 + [0] * 24, og x = sum(sample(liste, 8)) i en løkke. La antall ha 9 plasser. Anslaget er (antall[0] + antall[1]) / N, og det bør ligge nær 0,082." },
      { grad: 4, sp: "Et spill går slik: Du kaster en terning helt til summen av kastene er minst 10. La X være antall kast. Skriv et program som finner fordelingen til X. Hvilke verdier kan X ha?", svar: "X kan være fra 2 (5 + 5, 4 + 6 …) til 10 (bare enere, der siste kast kan være hva som helst). Bruk en while-løkke: s = 0, x = 0, og så lenge s < 10 legger du til randint(1, 6) og øker x med 1. Tell i en liste med 11 plasser." },
      { grad: 5, sp: D`Forklar hvordan du kan bruke en simulering til å *finne* binomialkoeffisienten $\binom{10}{4}$ omtrent, uten å bruke formelen. Hvorfor er det en dårlig idé i praksis?`, svar: D`Simuler ti myntkast mange ganger og finn den relative frekvensen av nøyaktig fire kron. Den er omtrent $\frac{1}{1024}\binom{10}{4}$, så koeffisienten er omtrent $1024$ ganger frekvensen. Med $N=10\,000$ er usikkerheten rundt 0,004, som blir $\pm 4$ på svaret 210. Formelen gir det nøyaktig på noen sekunder.` }
    ] },
/* ---------------------------------------------------------------- 13C */
  { navn: "Når formelen ikke finnes", km: "KM3137 KM3133", inn: [
      D`Hittil har vi simulert ting vi alt kunne regne ut. Det er lurt, for da ser vi om programmet virker. Men nytten er størst når modellen er for innfløkt for formlene.

      ### Når gjestene kommer i lag
      Den binomiske modellen for quizen forutsatte at gjestene bestemte seg hver for seg. Det gjør de ikke. Sett at de 44 er 11 lag på fire. Et helt lag blir hjemme med sannsynligheten 0,05. Kommer laget, møter hver av de fire med sannsynligheten 0,9474. For én enkelt gjest blir det $0,95\cdot 0,9474\approx 0,9$, akkurat som før.`,
      { f: kode(["from random import seed, random", "", "seed(14)", "N = 10000", "fullt = 0", "for i in range(N):", "    kom = 0", "    for lag in range(11):", "        if random() < 0.95:              # laget kommer", "            for person in range(4):", "                if random() < 0.9474:", "                    kom = kom + 1", "    if kom > 40:", "        fullt = fullt + 1", "print(fullt / N)"], { ut: ["0.4618"] }), t: "Samme gjennomsnitt, men gjestene henger sammen" },
      D`Sannsynligheten for fullt hus steg fra 0,35 til omtrent 0,46. Gjennomsnittet er det samme, 39,6. Det som er endret, er *spredningen*: Kveldene blir oftere enten svært fulle eller nokså tomme. Sannsynligheten for at det kommer høyst 35, øker også, fra 3 prosent til omtrent 11.

      Dette er en av de viktigste lærdommene i hele emnet. **Når ting henger sammen, blir det ekstreme vanligere.** Før finanskrisen i 2008 ble store pakker med amerikanske boliglån solgt som trygge, fordi hver pakke hadde så mange lån. Men lånene hang sammen. Da boligprisene falt i nesten hele landet på en gang, var det mange som sluttet å betale samtidig.`,
      { eks: "Kasim simulerer et år til med kafeen. Fra kassaboka har han tre slags kvartaler, etter at avdrag og renter på lånet er betalt: godt (+43 000 kr, sannsynlighet 0,4), vanlig (+8 000 kr, 0,3) og dårlig (−57 000 kr, 0,3). Han starter med 100 000 kr. Hvor ofte går kontoen tom i løpet av året?", navn: "Et år til, ti tusen ganger", los: [
        D`Først forventningsverdien for ett kvartal: $43\,000\cdot 0,4+8\,000\cdot 0,3-57\,000\cdot 0,3=2\,500$ kr. I snitt går det altså litt framover.`,
        { t: "Kommandoen choices trekker fra en liste med gitte vekter, og break avslutter løkka når kontoen er tom:", f: kode(["from random import seed, choices", "", "seed(30)", "utfall = [43000, 8000, -57000]", "tomt = 0", "for i in range(10000):", "    konto = 100000", "    for kvartal in range(4):", "        konto = konto + choices(utfall, [4, 3, 3])[0]", "        if konto < 0:", "            tomt = tomt + 1", "            break", "print(tomt / 10000)"], { ut: ["0.1643"] }) },
        D`I omtrent 16 av 100 år går kontoen tom, selv om forventningen er *positiv*.`,
        D`Forventningsverdien svarer på hva som skjer i snitt. Den sier ingenting om hva som skjer på veien. En kafé som er tom for penger i mars, får ikke være med på det gode kvartalet i april.`] },
      { f: graf({ x: [0, 4.6], y: [-22, 262], steg: 1, stegY: 50, h: 280, xnavn: "kvartal", ynavn: "tusen kr", f: [] }, M => AAR.map((l, i) => { const d = l.length < 5; return `<path d="${l.map((v, j) => (j ? "L" : "M") + n1(M.X(j) + (i - 4.5) * .7) + " " + n1(M.Y(v) + (i % 3 - 1) * 1.5)).join("")}" fill="none" stroke="${FARGE[d ? "rod" : ["bla", "gronn", "turkis", "lilla", "graa"][i % 5]]}" stroke-width="${d ? 2.8 : 2}" stroke-opacity="${d ? 1 : .75}"/>`; }).join("") + tx(M.X(3.1), M.Y(12), "tomt", { s: 14.5, f: "rod", a: "start" })), t: "De ti første av Kasims ti tusen år. To av dem (røde) endte med tom konto i tredje kvartal." },
      D`### Hva er usikkert her?
      Kasims svar har to slags feil. Den ene er at 10 000 forsøk ikke er uendelig mange. Den er liten, under ett prosentpoeng. Han kan regne den bort ved å la maskinen stå på over natta.

      Den andre er at *tallene han puttet inn*, kan være gale. Er sannsynligheten for et dårlig kvartal virkelig 0,3? Den bygger på ett eneste år, i én by, med én varm sommer. Den feilen blir ikke mindre av å simulere mer. En simulering forteller hva som følger av antakelsene, verken mer eller mindre.`,
      { regel: D`1. Beskriv *ett* forsøk med ord. Hva er tilfeldig, og hva er fast?
        2. Skriv opp hver antakelse, og si hvor tallet kommer fra.
        3. Programmer ett forsøk, og kontroller det med en utskrift.
        4. Gjenta mange ganger, og tell opp.
        5. Prøv et tilfelle der du kjenner svaret.
        6. Endre antakelsene litt. Endrer svaret seg mye, må du si det.`, navn: "En simulering du kan stå for" },
      { tenk: "Kasim endrer sannsynligheten for et dårlig kvartal fra 0,3 til 0,4 og for et godt fra 0,4 til 0,3. Hva skjer med forventningsverdien, og hva venter du skjer med risikoen?", svar: D`$43\,000\cdot 0,3+8\,000\cdot 0,3-57\,000\cdot 0,4=-7\,500$ kr per kvartal. Kontoen vil i snitt synke, og sannsynligheten for å gå tom øker kraftig (til omtrent 30 prosent). En liten endring i en antakelse ingen kjenner sikkert, kan snu hele konklusjonen.` }
    ], oppg: [
      { grad: 1, sp: "I et program for et kølokale er det satt at 7 av 10 kunder betaler med kort. Hva ville du skrevet i en if-test for at en tilfeldig kunde betaler med kort?", svar: "if random() < 0.7:" },
      { grad: 2, sp: "En simulering av en ny bussrute gir at bussen blir overfylt på 4 prosent av turene. Den forutsetter at passasjerene kommer uavhengig av hverandre. Gi to grunner til at tallet i virkeligheten kan være høyere.", svar: "Skoleklasser og vennegjenger kommer samlet. Dårlig vær, konserter og forsinkelser gjør at mange kommer samtidig. Når passasjerene henger sammen, blir svært fulle busser vanligere." },
      { grad: 3, sp: MED + D`En konto starter på 50 000 kr. Hver måned går den opp med 20 000 kr (sannsynlighet 0,6) eller ned med 30 000 kr (0,4). Finn sannsynligheten for at kontoen er under null innen to måneder, *uten* å simulere. Hvor stor er forventningsverdien etter to måneder?`, svar: D`Bare ned og ned gir under null: $50-30-30=-10$. $0,4^2=0,16$. Forventet per måned: $0,6\cdot 20\,000-0,4\cdot 30\,000=0$, så forventningen er fortsatt 50 000 kr.` },
      { grad: 4, sp: "Skriv et program som simulerer en kø: Hvert minutt kommer det én kunde med sannsynligheten 0,4, og hvert minutt blir én ferdig med sannsynligheten 0,5 hvis det står noen der. Programmet skal skrive ut hvor lang køen er etter 60 minutter. Hva ville du endret for å finne den *lengste* køen i løpet av timen?", svar: "ko = 0. For hvert av 60 minutter: if random() < 0.4: ko = ko + 1, og if ko > 0 and random() < 0.5: ko = ko - 1. For lengste kø: sett lengst = 0 før løkka, og if ko > lengst: lengst = ko inne i den. Gjenta mange ganger for å få en fordeling." },
      { grad: 5, sp: "Du skal råde en venn som vil bruke 80 000 kr av sparepengene på en foodtruck. Vennen har en simulering som viser at det i snitt gir 12 000 kr i overskudd etter et år. Skriv fire spørsmål du ville stilt om simuleringen, og ett du ville stilt om vennen.", svar: "For eksempel: Hvor kommer sannsynlighetene fra? Hvor stor del av årene ender med tap, og hvor stort? Er dagene regnet som uavhengige (vær, sesong)? Hva skjer med svaret hvis salget er 10 prosent lavere? Om vennen: Hvordan går det med deg hvis de 80 000 er borte?" }
    ] },
/* ---------------------------------------------------------------- 13D */
  { navn: "Test deg selv", km: "KM3137", inn: [
      D`På den skriftlige eksamenen har du ikke datamaskin. Likevel kan du møte programmer på papir: Du skal lese et program og si hva det gjør, finne en feil, fylle inn en linje som mangler, eller tolke en utskrift. Da hjelper det å være langsom. Følg *én* runde av løkka med fingeren, og skriv opp hva hver variabel er.

      ### Å lese et program på papir
      Lag en tabell med én kolonne for hver variabel. Gå gjennom linje for linje, og skriv ny verdi hver gang noe endres. Når du har fulgt to runder, ser du som regel hva programmet gjør. Spør så: Hva telles? Hva deles det på? Hva er ett forsøk?

      Tre ting går igjen i oppgaver av denne typen: en teller som nullstilles på feil sted, en grense som er feil med én («>» i stedet for «>=»), og en deling på feil tall til slutt. Let etter dem først. Får du spørsmål om hva som skrives ut, skal du ikke finne det eksakte tallet, for det er tilfeldig. Du skal si omtrent hva det blir, og begrunne det med en utregning.`,
      { eks: "Hva finner dette programmet? Hva venter du at det skriver ut?", navn: "Alle seks", los: [
        { t: "Her er programmet og det som kom ut. Dekk til utskriften mens du leser:", f: kode(["from random import seed, randint", "", "seed(5)", "N = 10000", "sum_kast = 0", "for i in range(N):", "    sett = set()", "    kast = 0", "    while len(sett) < 6:", "        sett.add(randint(1, 6))", "        kast = kast + 1", "    sum_kast = sum_kast + kast", "print(sum_kast / N)"], { ut: ["14.6881"] }) },
        D`En mengde (set) har hvert tall bare én gang. Løkka fortsetter til mengden har seks ulike tall. *Ett forsøk* er altså å kaste til alle seks sidene har vært oppe, og kast teller hvor mange kast det tok.`,
        D`Til slutt deles summen på antall forsøk. Programmet anslår *forventet antall kast* før du har sett alle sidene. Det er omtrent 14,7.`,
        D`Kan vi forstå tallet? Den første siden er ny med en gang. Så er fem av seks sider nye, og du må i snitt vente $\frac{6}{5}$ kast, så $\frac{6}{4}$, og så videre. $\frac{6}{6}+\frac{6}{5}+\frac{6}{4}+\frac{6}{3}+\frac{6}{2}+\frac{6}{1}=14,7$. Den siste siden krever i snitt seks kast alene. Alle som har samlet på kort eller figurer, kjenner det igjen.`] },
      { tab: [["", "Formel", "Simulering"], ["Nøyaktighet", "eksakt", "omtrentlig"], ["Krever", "at modellen er enkel nok", "at du kan beskrive ett forsøk"], ["Viser", "hvorfor", "hvor ofte"], ["Sjeldne hendelser", "ikke noe problem", "svært mange forsøk"], ["Avhengige hendelser", "fort vanskelig", "like lett"], ["Farlig fordi", "vilkårene glemmes", "tallene ser så sikre ut"]], t: "To verktøy med ulike svakheter" },
      D`### Kan vi stole på det?
      Værmeldingen, renteprognosene til Norges Bank og beregninger av hvor fort en smitte sprer seg, er i praksis store simuleringer. De er ofte nyttige og av og til feil. Den som lager dem, vet som regel godt hva som er antatt. Den som leser om dem i en overskrift, får sjelden vite det. Du vet nå hva du skal spørre om.

      Kasim lukket maskinen. «Seksten prosent», sa han. «Det er som en sekser på terningen.»

      Ylva tenkte på det mens hun tørket av et bord. En sekser på terningen er ikke mye. Det er heller ikke så lite. Det kommer an på hva som skjer når den kommer.`
    ], oppg: [
      { grad: 1, sp: "En simulering av 500 forsøk ga 135 treff. Hva er anslaget på sannsynligheten? Er det grunn til å oppgi tre desimaler?", svar: D`$\frac{135}{500}=0,27$. Nei, med 500 forsøk er selv den andre desimalen usikker.` },
      { grad: 2, sp: "Finn feilen. Programmet skal anslå sannsynligheten for nøyaktig to kron på tre myntkast.", f: kode(["treff = 0", "kron = 0", "for i in range(10000):", "    for k in range(3):", "        if random() < 0.5:", "            kron = kron + 1", "    if kron == 2:", "        treff = treff + 1", "print(treff / 10000)"]), svar: D`kron = 0 må stå inne i den ytterste løkka. Slik det står, fortsetter tellingen hele tiden, og svaret blir nesten 0. Riktig svar er $\frac{3}{8}=0,375$.` },
      { grad: 3, sp: "Skriv av programmet, og fyll inn det som mangler (merket med ???), slik at det anslår sannsynligheten for at den høyeste av to terninger er 6. Hva er det eksakte svaret?", f: kode(["treff = 0", "for i in range(10000):", "    a = randint(1, 6)", "    b = ???", "    if ???:", "        treff = treff + 1", "print(???)"]), svar: D`randint(1, 6), max(a, b) == 6 (eller a == 6 or b == 6), og treff / 10000. Eksakt: $\frac{11}{36}\approx 0,306$.` },
      { grad: 4, sp: "En serie med seks samlekort ligger i frokostblandinger, ett tilfeldig kort i hver pakke. En familie har fem av de seks. Hvor mange pakker må de kjøpe i snitt for å få det siste? Hva er sannsynligheten for at de fortsatt mangler det etter ti pakker?", svar: D`6 pakker i snitt. $\left(\frac{5}{6}\right)^{10}\approx 0,16$` },
      { grad: 5, sp: D`En simulering med $N$ forsøk har en typisk feil på omtrent $\sqrt{\frac{p(1-p)}{N}}$. Hvor stor er den for $p=0,16$ og $N=10\,000$? Hvor stor må $N$ være for at feilen skal bli 0,001? For hvilken $p$ er feilen størst?`, svar: D`$\sqrt{\frac{0,16\cdot 0,84}{10\,000}}\approx 0,0037$. $N=\frac{0,1344}{0,001^2}\approx 134\,400$. $p(1-p)$ er størst for $p=0,5$.` }
    ] }
  ],
  sam: [
    "En simulering etterligner et tilfeldig forsøk mange ganger. Relativ frekvens er et anslag på sannsynligheten.",
    "random() < p etterligner noe som skjer med sannsynligheten p. randint(1, 6) er en terning, og sample trekker uten tilbakelegging.",
    "Det som hører til ett forsøk, nullstilles inne i den ytterste løkka.",
    "Hundre ganger så mange forsøk gir omtrent ti ganger så nøyaktig svar.",
    "En simulering forteller hva som følger av antakelsene. Er de gale, hjelper det ikke å simulere mer.",
    "Når hendelser henger sammen, blir det ekstreme vanligere."
  ],
  samf: F.svg(460, 188, `<rect x="6" y="6" width="448" height="136" rx="6" fill="${FARGE.bla}" fill-opacity=".1" stroke="${FARGE.bla}" stroke-width="2.2"/>` + F.tx(20, 30, "Gjenta N ganger", { s: 16.5, a: "start" }) + `<rect x="24" y="42" width="412" height="88" rx="6" fill="${FARGE.gronn}" fill-opacity=".16" stroke="${FARGE.gronn}" stroke-width="2.2"/>` + F.tx(38, 64, "Ett forsøk", { s: 15.5, a: "start" }) + F.tx(38, 88, "1. Nullstill det som hører til forsøket", { s: 14.5, v: 600, a: "start" }) + F.tx(38, 106, "2. La tilfeldigheten velge", { s: 14.5, v: 600, a: "start" }) + F.tx(38, 124, "3. Ble det treff? Legg til én", { s: 14.5, v: 600, a: "start" }) + F.linje(230, 142, 230, 160, { b: 2.4, pil: true }) + F.tx(230, 181, "Del antall treff på N", { s: 16.5 }), { alt: "Oppbygningen av en simulering", maks: 530 })
}
])];
}
