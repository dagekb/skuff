/* Matematikk S2, kapittel 10: Hypotesetesting. Ekte data: fødte 2024 og 2025 (SSB tabell 04231), nedbør Bergen – Florida 2006–2025 (Meteorologisk institutt, stasjon 50540, døgntall via NOAA GHCN-Daily), julitemperatur Oslo – Blindern (MET info 7/2021–7/2026, 2024 fra stasjonssiden på yr.no). NOAA fører nedbørdøgnet på dagen det begynner, MET på dagen det slutter (kontrollert mot 14.9.2005 og 26.9.2018), Wolfs terningkast (E.T. Jaynes etter Czuber 1908), ASA 2016 (doi 10.1080/00031305.2016.1154108). 300 kast med den nye terningen er simulert med random.Random(280), rettferdig terning (oppdiktet i fortellingen). */
{
const { D, kap, n1, tx, inni, graf, kode, abc, svar, UTEN, MED, phi, Phi, klokke, stolper, fordeling } = BOKER["matte-s2"].hj;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 10 */
{ navn: "Hypotesetesting", laer: [
    "Formulere en nullhypotese og en alternativ hypotese før du ser på dataene",
    "Regne ut og tolke en p-verdi, ensidig og tosidig",
    "Teste andeler og gjennomsnitt i virkelige datasett",
    "Forklare hva en test ikke kan si, og kjenne igjen tester som er misbrukt"],
  inn: [
    D`Tirsdag 13. april 2027 åpnet Kasim én av eskene. «Nå er det 499», sa Ylva. Han satte den på bordet til gjengen og ventet på applaus.

    De spilte i to timer. Så kom en av dem bort til disken og la terningen på en serviett.

    «Det er noe galt med den nye terningen.»

    «Den er helt ny», sa Kasim.

    «Det er for få blanke. Og for få seksere. Alle spillene blir like lange nå. Det skjer ikke noe.» Bak henne nikket ni andre.

    «Hvor sikre er dere?» spurte Ylva.

    «Helt.»

    «Det er ikke et tall», sa Ylva, og fant fram en blyant.`],
  del: [
/* ---------------------------------------------------------------- 10A */
  { navn: "Hvor overraskende er det?", ferd: ["m13-hypotesetest"], antall: [1, 1, 0, 0, 1], inn: [
      D`Gjengen påstår at terningen gir for få blanke og seksere. En rettferdig terning gir en av de to sidene i en tredel av kastene. Ti ungdommer kastet 30 ganger hver, og 96 av de 300 kastene ble blank eller sekser. Det er færre enn 100. Men er det *så* mye færre at noe må være galt?

      Tanken i en **hypotesetest** er litt bakvendt. Vi later som om alt er i orden, og spør hvor overraskende resultatet da er.`,
      { regel: D`1. **Hypotesene.** Nullhypotesen $H_0$ sier at det ikke er noe spesielt. Den alternative hypotesen $H_1$ er det du mistenker.
        2. **Signifikansnivået.** Bestem hvor liten p-verdien må være for at du skal forkaste $H_0$. Ofte 5 %.
        3. **Dataene.** Samle dem inn etter at 1 og 2 er skrevet ned.
        4. **p-verdien.** Regn ut hvor sannsynlig et resultat som er *minst så langt fra* $H_0$ er, hvis $H_0$ er sann.
        5. **Konklusjonen.** Er p-verdien høyst lik signifikansnivået, **forkaster** vi $H_0$. Ellers **beholder** vi den. Skriv svaret med ord.`, navn: "Hypotesetest i fem steg" },
      { regel: D`**p-verdien** er sannsynligheten for et resultat som er minst så langt fra nullhypotesen som det vi fikk, *gitt at nullhypotesen er sann*.`, navn: "Definisjonen du må kunne" },
      { eks: "Er det for få blanke og seksere? Test påstanden til gjengen med signifikansnivå 5 %.", navn: "Den nye terningen", los: [
        D`La $p$ være sannsynligheten for blank eller sekser. $H_0$: $p=\frac{1}{3}$. $H_1$: $p<\frac{1}{3}$. Testen er *ensidig*, for påstanden var «for få», og den kom før de 300 kastene.`,
        D`La $X$ være antall treff på 300 kast. Kastene er uavhengige, så er $H_0$ sann, er $X$ binomisk med $\mu=100$ og $\sigma=\sqrt{300\cdot\frac{1}{3}\cdot\frac{2}{3}}\approx 8,16$. Både 100 og 200 er langt over 10, så vi kan bruke normalfordelingen.`,
        D`96 eller færre, med kontinuitetskorreksjon: $z=\frac{96,5-100}{8,16}\approx -0,43$. p-verdien er $1-0,6664\approx 0,33$.`,
        D`$0,33>0,05$. Vi beholder $H_0$. Et resultat som dette, eller et med enda færre, kommer i ett av tre forsøk med en helt vanlig terning. Kastene gir ikke grunnlag for å si at den nye terningen er skjev.`] },
      { f: klokke({ mu: 100, sigma: 8.165, del: [[null, 96.5, "oransje"]], merk: [[84, "84"], [96.5, "96,5"], [116, "116"]], xnavn: "treff", b: 430, h: 200, tekst: [[91.5, .13, "0,33"]] }), t: D`Fordelingen til antall treff når $H_0$ er sann. Det fargede arealet er p-verdien.` },
      D`«Da er den ikke skjev», sa Kasim.

      «Det er ikke det som står der», sa Ylva. «Det står at vi ikke kan *si* at den er skjev.»

      Forskjellen er viktig. En test kan ikke bevise $H_0$. Å beholde den er som når en tiltalt blir frikjent: Bevisene holdt ikke. Men vi kan spørre hvor lett det er å bli frikjent.

      ### To måter å ta feil på`,
      { tab: [["", D`$H_0$ er sann`, D`$H_0$ er gal`], [D`Vi forkaster $H_0$`, "Feil av type I (falsk alarm)", "Riktig"], [D`Vi beholder $H_0$`, "Riktig", "Feil av type II (vi overså noe)"]], t: "Vi vet aldri hvilken kolonne vi står i. Bare hvilken rad." },
      D`Sannsynligheten for feil av type I, når $H_0$ er sann, er signifikansnivået (eller litt mindre, når variabelen er diskret). Den bestemmer du selv. Sannsynligheten for feil av type II avhenger av hvor gal $H_0$ er, og av hvor mange målinger du har.`,
      { eks: D`Hvor få treff måtte det vært for at vi skulle forkastet $H_0$? Hvis den nye terningen egentlig hadde $p=0,25$, hvor sannsynlig er det at testen ville avslørt det?`, navn: "Ville vi ha sett det?", los: [
        D`Vi forkaster når $z\leq -1,645$. $\frac{k+0,5-100}{8,16}\leq -1,645$ gir $k\leq 86,1$. Vi forkaster altså ved 86 treff eller færre.`,
        D`Er $p=0,25$, har $X$ forventning 75 og standardavvik $\sqrt{300\cdot 0,25\cdot 0,75}=7,5$.`,
        D`$P(X\leq 86)\approx P\left(Z\leq\frac{86,5-75}{7,5}\right)=P(Z\leq 1,53)=0,937$.`,
        "En så skjev terning ville blitt avslørt i 94 av 100 forsøk. At vi beholdt nullhypotesen, forteller derfor noe likevel: Er den nye terningen skjev, er den det mindre enn dette. Sannsynligheten for feil av type II er her 6 prosent."] },
      D`Sannsynligheten for å oppdage noe som virkelig er der, kalles **styrken** til testen. Lav styrke betyr at «vi fant ikke noe» er nesten verdiløst.

      ### Ensidig eller tosidig
      Mistenker du en bestemt retning *før* du ser tallene, er testen ensidig. Vil du vite om noe er *annerledes*, uten å si hvilken vei, er den tosidig. Da teller avvik til begge sider, og p-verdien blir dobbelt så stor.`,
      { eks: "Den sveitsiske astronomen Rudolf Wolf (1816–1893) kastet terninger i årevis. I 20 000 kast med en hvit terning fikk han 3932 seksere. Var sekseren rettferdig?", navn: "Astronomen og terningen", los: [
        D`Vi har ingen mistanke om retning. $H_0$: $p=\frac{1}{6}$. $H_1$: $p\neq\frac{1}{6}$. Tosidig, 5 %.`,
        D`Er $H_0$ sann, er $\mu=3333,3$ og $\sigma=\sqrt{20\,000\cdot\frac{1}{6}\cdot\frac{5}{6}}\approx 52,7$. Med så mange kast spiller kontinuitetskorreksjonen ingen rolle, og vi hopper over den.`,
        D`$z=\frac{3932-3333,3}{52,7}\approx 11,4$. Så langt går ingen tabell. p-verdien er mindre enn 0,000001.`,
        "Vi forkaster. Terningen til Wolf ga for mange seksere: 19,7 prosent i stedet for 16,7."] },
      { feil: D`«p-verdien er 0,33. Da er det 33 prosent sannsynlig at terningen er rettferdig.»`, rett: D`p-verdien er regnet ut *under forutsetning av* at terningen er rettferdig. Da kan den ikke samtidig fortelle hvor sannsynlig det er. Den sier hvor vanlig et slikt resultat er for en rettferdig terning.` },
      { tenk: D`Hvorfor regner vi ut $P(X\leq 96)$ og ikke bare $P(X=96)$?`, svar: D`Med 300 kast er *hvert enkelt* resultat lite sannsynlig. Selv 100 treff, det mest sannsynlige, har en sannsynlighet på bare 5 prosent. Spørsmålet er om vi er langt ute i fordelingen, og da må vi telle med alt som er minst like langt ute.` }
    ], oppg: [
      { grad: 1, sp: abc("Skriv opp nullhypotesen og den alternative hypotesen. Er testen ensidig eller tosidig?", "Du mistenker at en mynt gir kron for ofte.", "En kontrollør vil vite om en maskin som skal fylle 500 gram, er feil innstilt.", "En ny app skal hjelpe flere enn de 60 prosentene den gamle hjalp."), svar: svar(D`$p=0,5$ mot $p>0,5$, ensidig`, D`$\mu=500$ mot $\mu\neq 500$, tosidig`, D`$p=0,6$ mot $p>0,6$, ensidig`) },
      { grad: 2, sp: MED + "Du mistenker på forhånd at en mynt gir kron for ofte. På 40 kast får du 27 kron. Test med signifikansnivå 5 %.", svar: D`$H_0$: $p=0,5$, $H_1$: $p>0,5$. $\mu=20$, $\sigma\approx 3,16$, $z=\frac{26,5-20}{3,16}\approx 2,06$. p-verdien er 0,020, og vi forkaster $H_0$. Mynten ser ut til å gi kron for ofte.` },
      { grad: 3, sp: MED + "En nettbutikk lover at minst 90 prosent av pakkene kommer innen to dager. Av 200 tilfeldige pakker gjør 172 det. Test om løftet er for godt, med signifikansnivå 5 % og med 1 %.", svar: D`$H_0$: $p=0,9$, $H_1$: $p<0,9$. $\mu=180$, $\sigma\approx 4,24$, $z=\frac{172,5-180}{4,24}\approx -1,77$ og p-verdien 0,038. Forkastes på 5 %-nivå, men ikke på 1 %-nivå.` },
      { grad: 4, sp: MED + D`Du tester $H_0$: $p=0,2$ mot $H_1$: $p>0,2$ med 100 forsøk og nivå 5 %. Hvor mange treff må du ha for å forkaste? Finn sannsynligheten for feil av type II hvis $p$ egentlig er 0,3.`, svar: D`$\frac{k-0,5-20}{4}\geq 1,645$ gir $k\geq 27,08$, altså 28. Er $p=0,3$, er $\mu=30$ og $\sigma\approx 4,58$. $P(X\leq 27)\approx P(Z\leq -0,55)=0,29$.` },
      { grad: 5, sp: MED + D`Ylva vurderer å senke signifikansnivået til 1 % i testen av den nye terningen (300 kast, $H_1$: $p<\frac{1}{3}$). Hvor få treff må det da være for å forkaste? Hva blir styrken hvis $p=0,25$? Hva har hun vunnet, og hva har det kostet?`, svar: D`$k+0,5\leq 100-2,33\cdot 8,16$ gir $k\leq 80,5$, altså 80. Styrken: $P\left(Z\leq\frac{80,5-75}{7,5}\right)=P(Z\leq 0,73)=0,77$. Færre falske alarmer, men sannsynligheten for å overse en så skjev terning går opp fra 6 til 23 prosent. Flere kast ville hjulpet på begge.` }
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "Er snittet blitt et annet?", ferd: ["m13-snitt-test"], antall: [1, 0, 1, 1, 1], inn: [
      D`Mange påstander handler om et gjennomsnitt: Posene veier for lite, somrene er blitt varmere, bussen bruker lengre tid enn det står. Oppskriften er den samme, men testobservatoren er $\overline{X}$, og den har standardavviket $\frac{\sigma}{\sqrt n}$.`,
      { regel: D`Du har $n$ **uavhengige** målinger, og $H_0$ sier at $\mu=\mu_0$. Regn ut

        $$z=\frac{\bar{x}-\mu_0}{\frac{\sigma}{\sqrt n}}$$

        og finn p-verdien i tabellen over standardnormalfordelingen.

        Målingene må være normalfordelte, eller $n$ må være minst omtrent 30. Er $\sigma$ ukjent, bruker vi $s$, og da må $n$ være stor.`, navn: "Test av et gjennomsnitt" },
      { eks: "Kafeen kjøper kaffebønner i poser merket 1000 gram. Kasim syns de er blitt lettere. Han veier 36 poser, og snittet er 994,8 gram med standardavvik 15. Test mistanken med signifikansnivå 5 %.", navn: "Bønnene", los: [
        D`$H_0$: $\mu=1000$. $H_1$: $\mu<1000$, for mistanken hadde en retning før han begynte å veie.`,
        D`$n=36$ er nok til å bruke normalfordelingen med $s=15$ for $\sigma$. Standardavviket til snittet er $\frac{15}{\sqrt{36}}=2,5$ gram.`,
        D`$z=\frac{994,8-1000}{2,5}=-2,08$. p-verdien er $1-0,9812=0,019$.`,
        D`$0,019<0,05$, så vi forkaster $H_0$. Målingene tyder på at posene i snitt veier under 1000 gram. Anslaget er 5 gram for lite, en halv prosent.`] },
      D`Kasim ringte leverandøren og ble tilbudt en gratis pose. «Det er signifikant», sa han til Ylva. «Det er en pose», sa hun.

      ### Et virkelig datasett: juli på Blindern
      Er julidagene i Oslo blitt varmere enn normalen? Meteorologisk institutt bruker gjennomsnittet for 1991–2020 som normal. For Blindern er den 17,7 grader i juli. I de 30 årene svingte julisnittet med et standardavvik på omtrent 1,7 grader.`,
      { tab: [["År", "Juli (°C)", "Mot normalen"], ["2021", "19,9", "+2,2"], ["2022", "17,5", "−0,2"], ["2023", "16,3", "−1,4"], ["2024", "16,9", "−0,8"], ["2025", "20,7", "+3,0"], ["2026", "18,5", "+0,8"]], t: "Gjennomsnittstemperatur i juli, Oslo – Blindern. Kilde: Meteorologisk institutt (MET info og yr.no)." },
      { eks: "Test om forventet julitemperatur er høyere enn normalen, med signifikansnivå 5 %. Hva har testen forutsatt?", navn: "Seks julimåneder", los: [
        D`$H_0$: $\mu=17,7$. $H_1$: $\mu>17,7$. Retningen er gitt av det vi vet om klimaet fra før.`,
        D`$\bar{x}=\frac{109,8}{6}=18,3$. Med bare seks tall må vi regne med at julisnittene er omtrent normalfordelte og uavhengige fra år til år. Vi bruker $\sigma=1,7$ fra normalperioden.`,
        D`$z=\frac{18,3-17,7}{\frac{1,7}{\sqrt 6}}\approx\frac{0,6}{0,694}\approx 0,86$, og p-verdien er $1-0,8051\approx 0,19$.`,
        D`Vi beholder $H_0$. Seks julimåneder på ett sted er ikke nok til å vise en økning.`,
        "Det betyr *ikke* at det ikke er blitt varmere. Snittet er 0,6 grader over normalen, men én måned på ett sted svinger så mye at seks år ikke kan skille en slik økning fra tilfeldig vær. Testen har lav styrke. Bruker man hele landet, alle måneder og mer enn hundre år, er oppvarmingen helt tydelig."] },
      { f: klokke({ mu: 17.7, sigma: .694, del: [[18.3, null, "oransje"]], merk: [[16.3, "16,3"], [17.7, "17,7"], [18.3, "18,3"], [19.1, "19,1"]], xnavn: "°C", b: 420, h: 190, tekst: [[18.75, .13, "0,19"]] }), t: D`Fordelingen til gjennomsnittet av seks julimåneder når $H_0$ er sann.` },
      D`### Test og konfidensintervall er to sider av samme sak
      En *tosidig* test med nivå 5 % forkaster $H_0$: $\mu=\mu_0$ akkurat når $\mu_0$ ligger *utenfor* 95 % konfidensintervallet. Begge deler spør om avstanden mellom $\bar{x}$ og $\mu_0$ er over 1,96 standardavvik.

      For kaffebønnene er intervallet $994,8\pm 4,9$, altså fra 989,9 til 999,7 gram. 1000 er så vidt utenfor. Intervallet sier mer enn testen: Vi ser ikke bare *at* det er for lite, men også omtrent *hvor mye*. Har du mulighet, oppgi begge deler.`,
      { feil: D`«Snittet var 994,8, altså under 1000. Da velger jeg $H_1$: $\mu<1000$, så blir p-verdien halvparten så stor.»`, rett: "Retningen må komme fra spørsmålet, ikke fra dataene. Velger du den etterpå, er risikoen for falsk alarm ti prosent og ikke fem, for du ville jo valgt den andre retningen hvis tallet hadde havnet på den andre siden." },
      { tenk: D`To venner tester den samme påstanden. Den ene får $z=1,63$ og den andre $z=1,66$, begge ensidig med nivå 5 %. Den ene beholder og den andre forkaster. Er de uenige?`, svar: D`Nei. p-verdiene er 0,0516 og 0,0485, praktisk talt like. Grensen på 5 % er en avtale, ikke en naturlov. Derfor bør du alltid oppgi p-verdien, og ikke bare «signifikant» eller «ikke signifikant».` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$H_0$: $\mu=50$ og $H_1$: $\mu>50$. Du har $n=64$, $\sigma=8$ og $\bar{x}=52$. Finn $z$. Hva blir konklusjonen med signifikansnivå 5 %, når $P(Z\leq 1,645)=0,95$?`, svar: D`$z=\frac{2}{1}=2$, som er større enn 1,645. Vi forkaster $H_0$.` },
      { grad: 2, sp: MED + D`En maskin skal kutte rør på 250 mm. Standardavviket er 4 mm. Et utvalg på 25 rør har snitt 248,6 mm. Lengdene er normalfordelte. Test om maskinen er feil innstilt, med nivå 5 %.`, svar: D`Tosidig: $\mu=250$ mot $\mu\neq 250$. $z=\frac{-1,4}{0,8}=-1,75$. p-verdien er $2\cdot 0,0401=0,080$. Vi beholder $H_0$.` },
      { grad: 3, sp: D`Et 95 % konfidensintervall for $\mu$ går fra 14,2 til 15,6. Hvilke av disse nullhypotesene blir forkastet i en tosidig test med nivå 5 %: $\mu=14$, $\mu=15$ eller $\mu=15,5$? Kan du si noe om nivå 1 %?`, svar: D`Bare $\mu=14$. For nivå 1 % trengs et 99 % intervall: $14,9\pm 0,7\cdot\frac{2,576}{1,96}$, altså fra 13,98 til 15,82. Da er 14 så vidt innenfor, og ingen av dem blir forkastet.` },
      { grad: 4, sp: MED + D`Du mistenker at $\mu$ er 1 høyere enn påstanden, og $\sigma=5$. Hvor mange målinger trengs for at et snitt på nøyaktig $\mu_0+1$ skal gi p-verdi under 5 % i en ensidig test?`, svar: D`$\frac{1}{\frac{5}{\sqrt n}}\geq 1,645$ gir $\sqrt n\geq 8,225$ og $n\geq 67,7$, altså 68.` },
      { grad: 5, sp: MED + D`Andelen dagligrøykere var 7 prosent av 4604 spurte i 2025 og 6 prosent av 4660 i 2026 (SSB, tabell 05307). La $D$ være forskjellen mellom de to andelene. Bruk reglene fra kapittel 7 til å finne standardavviket til $D$, og test tosidig om andelen er endret. Hva gjør avrundingen til hele prosent med konklusjonen?`, svar: D`Variansene legges sammen: $\sqrt{\frac{0,07\cdot 0,93}{4604}+\frac{0,06\cdot 0,94}{4660}}\approx 0,00512$. $z=\frac{0,01}{0,00512}\approx 1,95$ og p-verdien er omtrent 0,051. Akkurat på grensen. Men med avrunding kan forskjellen være alt fra nesten 0 til nesten 2 prosentpoeng, så ut fra disse tallene kan vi ikke avgjøre det.` }
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Hvordan lyve med en ærlig test", ferd: ["m13-testkritikk"], antall: [1, 0, 0, 1, 1], inn: [
      D`Kasim ga seg ikke. Han hadde skrevet ned alle de 300 kastene, og nå så han på sidene én for én.`,
      { f: stolper([["blank", 47, "bla", "47"], ["2", 42, "bla", "42"], ["3", 58, "bla", "58"], ["4", 64, "oransje", "64"], ["5", 40, "bla", "40"], ["6", 49, "bla", "49"]]), t: "De 300 kastene med den nye terningen (oppdiktet). En rettferdig terning gir i snitt 50 av hver, med et standardavvik på 6,5." },
      D`«Firere!» sa han. «64 firere. Jeg har regnet: $z$ er 2,17, og p-verdien er 0,03. *Signifikant.* Jeg skriver til fabrikken.»

      «Hva ville du gjort hvis det var toerne som var feil?» spurte Ylva.

      «Skrevet om toerne.»

      «Så du har kjørt seks tester», sa Ylva, «og fortalt meg om én.»`,
      { eks: "Du gjør seks tester med signifikansnivå 5 % der nullhypotesen er sann i alle. Hvor sannsynlig er det at minst én slår ut, hvis testene er uavhengige? Hva om du gjør 20?", navn: "Seks sjanser", los: [
        D`Ingen slår ut: $0,95^6\approx 0,735$. Minst én: 0,265. Mer enn én av fire.`,
        D`Med 20 tester: $1-0,95^{20}\approx 0,64$.`,
        "De seks sidene er ikke helt uavhengige, for summen av dem er alltid 300. En simulering med en rettferdig terning viser hvor stor feilen er."] },
      { f: kode(["from random import seed, randint", "", "seed(1)", "N = 10000", "alarm = 0", "for i in range(N):", "    kast = [randint(1, 6) for j in range(300)]", "    funn = 0", "    for side in range(1, 7):", "        z = (kast.count(side) - 50) / 6.455", "        if abs(z) > 1.96:", "            funn = funn + 1", "    if funn >= 1:", "        alarm = alarm + 1", "print(alarm / N)"], { ut: ["0.2626"] }), t: "I 26 prosent av forsøkene med en helt rettferdig terning er det minst én side å skrive til fabrikken om." },
      D`Å lete til noe slår ut, og så bare fortelle om det, kalles **p-hacking**. Det kan gjøres uten å lyve om ett eneste tall. Du kan teste mange ting og nevne én. Du kan samle inn data til p-verdien tilfeldigvis er under 0,05, og stoppe da. Du kan ta bort «uteliggere» til det passer.

      Kuren er enkel og kjedelig: Bestem hypotesen *før* du ser dataene, fortell om *alle* testene du har gjort, og test overraskende funn på *nye* data. Kasim kastet 300 ganger til og fikk 47 firere. Fabrikken fikk ikke noe brev.`,
      { regel: D`- Den er ikke sannsynligheten for at $H_0$ er sann.
        - Den er ikke sannsynligheten for at resultatet skyldtes tilfeldigheter.
        - Den sier ikke hvor *stor* eller viktig forskjellen er.
        - En stor p-verdi beviser ikke at $H_0$ er sann.
        - Den hjelper ikke mot et skjevt utvalg eller målinger som er avhengige.`, navn: "Hva en p-verdi ikke er" },
      D`Misforståelsene er så vanlige at den amerikanske statistikerforeningen ASA i 2016 ga ut en egen uttalelse om dem, med seks prinsipper. Et av dem sier at vitenskapelige konklusjoner og politiske vedtak ikke bør bygge bare på om en p-verdi er under en bestemt grense.

      ### Med nok data er alt signifikant
      I 2025 ble det født 28 388 gutter og 27 013 jenter i Norge (SSB, tabell 04231). Er gutt og jente like sannsynlig? Vi ser på de 55 401 fødslene som uavhengige forsøk. $H_0$: $p=0,5$ gir $\mu=27\,700,5$ og $\sigma\approx 117,7$, så $z\approx 5,84$. p-verdien er omtrent 0,000000005. Vi forkaster uten å blunke.

      Men andelen gutter er 51,2 prosent. På en fødeavdeling med 100 fødsler ville den samme andelen gitt $z\approx 0,25$, og ingen ville reagert. Forskjellen er *ekte*, og den er kjent fra hele verden, men den er *liten*. Testen svarer på om den finnes. Om den betyr noe, må du avgjøre selv.`,
      { eks: "Et forskningsfelt tester 1000 ideer. 100 av dem er riktige. Testene har signifikansnivå 5 % og styrke 80 %. Hvor stor andel av de signifikante funnene er falske?", navn: "Tusen ideer", los: [
        D`Av de 100 riktige slår 80 ut. Av de 900 gale slår $900\cdot 0,05=45$ ut.`,
        D`Til sammen 125 signifikante funn, og 45 av dem er falske: $\frac{45}{125}=36$ prosent.`,
        "Signifikansnivået er 5 prosent, men over en tredel av funnene er gale. Tallet avhenger av hvor mange av ideene som var gode fra starten, og det vet ikke p-verdien noe om."] },
      { tab: [["", "Slår ut", "Slår ikke ut", "Sum"], ["Ideen er riktig", "80", "20", "100"], ["Ideen er gal", "45", "855", "900"], ["Sum", "125", "875", "1000"]], t: "Blir bare de 125 publisert, ser leseren aldri de andre 875." },
      { feil: "«Forsøket ga ikke signifikant forskjell mellom medisinen og kalktablettene. Altså virker ikke medisinen.»", rett: "Vi vet bare at forsøket ikke klarte å vise det. Var det 20 pasienter med, hadde det knapt oppdaget en god medisin. Se på konfidensintervallet: Går det fra «skader litt» til «hjelper mye», er det riktige svaret «vi vet ikke»." },
      { tenk: "En skole deler 200 elever i to grupper. Den ene får en leksehjelp-app. Etterpå sammenligner de karakterene i ti fag, og i naturfag er appgruppen «signifikant bedre» (p = 0,04). Hva spør du om før du kjøper appen?", svar: "Var naturfag valgt ut på forhånd? Med ti fag er sjansen for minst én falsk alarm rundt 40 prosent, om fagene var uavhengige. Hvor stor var forskjellen? Ble elevene fordelt tilfeldig? Hvem betalte for undersøkelsen? Og er noen villige til å gjøre den en gang til, bare med naturfag?" }
    ], oppg: [
      { grad: 1, sp: abc("En test ga p-verdi 0,02. Riktig eller galt?", D`Sannsynligheten for at $H_0$ er sann, er 2 prosent.`, D`Var $H_0$ sann, ville et minst så ekstremt resultat kommet i 2 prosent av forsøkene.`, "Forskjellen er stor.", "På 1 %-nivå beholder vi nullhypotesen."), svar: svar("galt", "riktig", "galt, det vet vi ikke", "riktig") },
      { grad: 2, sp: MED + "Et firma tester ti kremer som alle er uten virkning. Hvor sannsynlig er det at minst én gir et signifikant resultat på 5 %-nivå? Hva bør firmaet gjøre med den kremen?", svar: D`$1-0,95^{10}\approx 0,40$. De bør teste den én gang til på nye personer, og fortelle om alle ti testene.` },
      { grad: 3, sp: MED + D`En enkel løsning på problemet med mange tester er å dele signifikansnivået på antall tester. Vis at ti uavhengige tester med nivå 0,5 % gir omtrent 5 prosent sjanse for minst én falsk alarm. Hva er ulempen?`, svar: D`$1-0,995^{10}\approx 0,049$. Ulempen er lavere styrke: Det blir vanskeligere å oppdage noe som virkelig er der, så risikoen for feil av type II øker.` },
      { grad: 4, sp: MED + D`Andelen gutter blant nyfødte er 51,24 prosent. Omtrent hvor mange fødsler må til for at $z$ skal bli 1,96 når vi tester mot $p=0,5$ og utvalget har nøyaktig den andelen?`, svar: D`$\frac{0,0124}{\frac{0,5}{\sqrt n}}=1,96$ gir $\sqrt n=\frac{0,98}{0,0124}\approx 79,0$ og $n\approx 6250$.` },
      { grad: 5, sp: MED + "Gjør eksemplet med de tusen ideene en gang til, men nå er bare 20 av dem riktige, og styrken er 50 prosent. Hva sier svaret om forskning på overraskende påstander med små utvalg?", svar: D`Riktige som slår ut: 10. Falske: $980\cdot 0,05=49$. Andelen falske er $\frac{49}{59}\approx 83$ prosent. Jo mer usannsynlig en påstand er fra før, og jo svakere testen er, desto mindre er ett signifikant funn verdt. Det må gjentas.` }
    ] },
/* ---------------------------------------------------------------- 10D */
  { navn: "Et helt arbeid: Regner det mer på søndager?", km: "KM3144 KM3123", inn: [
      D`«Det regner alltid på søndager.» Alle som bor i Bergen, har hørt det, og noen har sagt det selv. Her er arbeidet med å finne ut av det, fra start til slutt.

      **1. Spørsmålet.** Regner det oftere på søndager enn på andre dager i Bergen? «Regner» må bety noe bestemt. Vi sier at en dag er en regndag hvis det kom minst 1 millimeter nedbør. Det ble bestemt før vi hentet tallene.

      **2. Hypotesene.** La $p$ være sannsynligheten for at en søndag er en regndag. Er søndager som andre dager, er $p$ lik andelen for mandag til lørdag. $H_1$ er at $p$ er større. Testen er ensidig, for påstanden har en retning. Nivået er 5 %.

      **3. Dataene.** Meteorologisk institutt måler nedbør hver dag på Florida i Bergen (stasjon 50540). Vi bruker 20 år, 2006 til 2025. Døgntallene er hentet fra NOAA sin åpne database.`,
      { tab: [["", "Dager", "Regndager", "Andel"], ["Mandag–lørdag", "6261", "3404", "54,37 %"], ["Søndag", "1044", "591", "56,61 %"]], t: "Dager med minst 1 mm nedbør på Florida i Bergen, 2006–2025." },
      { eks: "Gjennomfør testen, og skriv en konklusjon.", navn: "4. Utregningen", los: [
        D`$H_0$: $p=0,5437$. $H_1$: $p>0,5437$.`,
        D`La $X$ være antall regndager på 1044 søndager. Er $H_0$ sann og søndagene uavhengige, er $\mu=1044\cdot 0,5437\approx 567,6$ og $\sigma=\sqrt{1044\cdot 0,5437\cdot 0,4563}\approx 16,1$. Begge antallene er langt over 10, så normalfordelingen passer.`,
        D`$z=\frac{590,5-567,6}{16,1}\approx 1,42$, og p-verdien er $1-0,9222\approx 0,078$.`,
        D`$0,078>0,05$. Vi beholder $H_0$. Tallene gir ikke godt nok grunnlag for å si at det regner oftere på søndager.`] },
      { f: klokke({ mu: 567.6, sigma: 16.09, del: [[590.5, null, "oransje"]], merk: [[535, "535"], [567.6, "567,6"], [590.5, "590,5"]], xnavn: "", b: 430, h: 200, tekst: [[604, .16, "0,078"]] }), t: D`Var $H_0$ sann, ville så mange regnsøndager kommet i knapt åtte av hundre slike perioder. Ved 595 regnsøndager ville vi forkastet.` },
      D`**5. Vurderingen.** Hva kan være galt med dette?

      - *Uavhengighet.* Vær henger sammen fra dag til dag. Men det er sju dager mellom to søndager, og da er sammenhengen svak. Hadde vi brukt alle dagene i helgen, ville vi overdrevet hvor mye vi vet.
      - *Tallet 0,5437* er selv et anslag. Tar vi med usikkerheten i det, blir $z$ litt mindre (1,35), og konklusjonen er den samme.
      - *Hva er en søndag?* Nedbøren måles klokka 7 om morgenen (klokka 8 når det er sommertid). I databasen vi har brukt, er den ført på dagen før, så «søndag» varer fra søndag morgen til mandag morgen. Meteorologisk institutt fører det samme regnet på dagen det blir målt. Henter du tallene der og glemmer å flytte datoen, tester du i virkeligheten lørdager.
      - *Forskjellen* er 2,2 prosentpoeng, omtrent én ekstra regnsøndag i året. Selv om den skulle være ekte, er det ikke det folk mener med «alltid».

      **6. Svaret.** Det regner på 57 prosent av søndagene i Bergen og 54 prosent av de andre dagene. En så liten forskjell kan godt være tilfeldig. Det regner ikke alltid på søndager. Det regner nesten alltid, og noen av dagene er søndager.

      ### Hva skiller et middels svar fra et godt?
      Her er to konklusjoner fra en tenkt prøve. Begge har regnet riktig.`,
      { tab: [["Middels", "Godt"], [D`«p-verdien er 0,078, som er større enn 0,05. $H_0$ beholdes. Det regner like mye på søndager som på andre dager.»`, D`«p-verdien er 0,078. Med nivå 5 % beholder vi $H_0$: Dataene viser ikke at det regner oftere på søndager. De viser heller ikke at det er likt. Forskjellen vi målte, er 2,2 prosentpoeng, og testen forutsetter at søndagene er uavhengige.»`]], t: "Den siste setningen til venstre er gal. Testen har ikke vist at det er likt." },
      D`Det gode svaret er ikke lengre fordi det skal se flinkt ut. Det svarer på spørsmålet, sier hva som *ikke* er vist, oppgir størrelsen på forskjellen og nevner den viktigste forutsetningen. Fire setninger holder.

      Bruk den samme oppskriften på dine egne data. Statistisk sentralbyrå, Meteorologisk institutt og Folkehelseinstituttet har åpne tabeller. Skriv ned hypotesen og nivået på et ark *før* du laster ned tallene, og sett dato på arket.`
    ], oppg: [
      { grad: 2, sp: "Hvorfor måtte grensen på 1 millimeter bestemmes før tallene ble hentet? Hva kunne ellers skjedd?", svar: "Med grenser på 0,1, 0,5, 1, 2 og 5 millimeter er det fem tester å velge mellom. Den som vil ha et bestemt svar, kan velge den grensen som gir lavest p-verdi. Det er p-hacking." },
      { grad: 3, sp: MED + "I 2024 ble det født 27 884 gutter og 26 129 jenter i Norge, og i 2025 var det 28 388 og 27 013 (SSB, tabell 04231). Er andelen gutter endret? Gjør hele arbeidet: hypoteser, test, konklusjon og vurdering.", svar: D`$H_0$: Andelene er like. $H_1$: De er ulike (tosidig). Andelene er 0,5162 og 0,5124. Standardavviket til forskjellen er $\sqrt{\frac{0,25}{54\,013}+\frac{0,25}{55\,401}}\approx 0,0030$, så $z\approx 1,27$ og p-verdien er $2\cdot 0,1020\approx 0,20$. Vi beholder $H_0$. Forskjellen på 0,4 prosentpoeng kan være tilfeldig. Forutsetning: Fødslene er uavhengige (tvillinger er et lite unntak).` },
      { grad: 4, sp: MED + "Tenk at sannsynligheten for regn på en søndag egentlig er 0,58. Hvor sannsynlig er det at testen ville forkastet nullhypotesen? Bruk at vi forkaster ved 595 regnsøndager eller flere.", svar: D`$\mu=605,5$ og $\sigma\approx 15,95$. $P(X\geq 595)\approx P\left(Z\geq\frac{594,5-605,5}{15,95}\right)=P(Z\geq -0,69)=0,75$. Tre av fire ganger.` },
      { grad: 5, sp: D`Finn fire feil i dette svaret: «Vi så at det var flest regndager på søndag, så vi satte opp $H_1$: søndag har mer regn. p-verdien ble 0,078. Det betyr at det er 92 prosent sannsynlig at det regner mer på søndager. Siden 0,078 er nesten 0,05, er resultatet nesten signifikant, og med alle dagene i 20 år er det bevist.»`, svar: "Hypotesen er laget etter at tallene ble sett. p-verdien gir ikke sannsynligheten for at en hypotese er sann. Nivået er bestemt på forhånd, og «nesten» er å flytte grensen etterpå. En test beviser ikke, og her ble nullhypotesen beholdt." }
    ] },
/* ---------------------------------------------------------------- 10E */
  { navn: "Test deg selv", km: "KM3144 KM3123", inn: [
      D`Alle testene i kapitlet har samme skjelett. Bare fordelingen er ulik.`,
      { tab: [["Påstanden gjelder", D`Under $H_0$`, D`$z$`], ["antall treff", D`$\mu=np_0$, $\sigma=\sqrt{np_0(1-p_0)}$`, D`$\frac{x\pm 0,5-\mu}{\sigma}$`], ["gjennomsnitt", D`$\mu_0$ og $\frac{\sigma}{\sqrt n}$`, D`$\frac{\bar{x}-\mu_0}{\frac{\sigma}{\sqrt n}}$`]], t: D`Kontinuitetskorreksjonen (en halv) flytter grensen *mot* $\mu$, så hele stolpen kommer med.` },
      { eks: D`En busslinje skal ha en snittid på 32 minutter. Sjåførene mener at tiden er blitt lengre etter at en rundkjøring ble bygd om. De tar tiden på 49 tilfeldige turer og får snitt 33,1 minutter og $s=4,2$ minutter. Test påstanden. Lag også et 95 % konfidensintervall, og gi et råd til busselskapet.`, navn: "Fra påstand til råd", los: [
        D`$H_0$: $\mu=32$. $H_1$: $\mu>32$, med nivå 5 %.`,
        D`Turene regnes som uavhengige, og $n=49$ er stor nok til å bruke $s$ og normalfordelingen. Standardavviket til snittet er $\frac{4,2}{7}=0,6$.`,
        D`$z=\frac{33,1-32}{0,6}\approx 1,83$, og p-verdien er $1-0,9664=0,034$. Vi forkaster $H_0$.`,
        D`Intervallet er $33,1\pm 1,96\cdot 0,6$, fra 31,9 til 34,3 minutter.`,
        "Målingene tyder på at turen tar lengre tid, trolig rundt ett minutt. Råd: Legg til ett minutt i rutetabellen, og mål igjen om en måned. Testen sier ikke at rundkjøringen er *årsaken*. Det kan være årstiden, veiarbeid eller flere passasjerer."] },
      { f: klokke({ mu: 32, sigma: .6, del: [[33.1, null, "oransje"]], merk: [[30.8, "30,8"], [32, "32"], [33.1, "33,1"]], xnavn: "min", b: 410, h: 180, tekst: [[33.5, .3, "0,034"]] }), t: "p-verdien for busslinja." },
      D`Legg merke til at 32 så vidt er *inne* i konfidensintervallet, selv om vi forkastet $H_0$. Det er ingen selvmotsigelse. Intervallet hører sammen med den tosidige testen, der p-verdien ville vært 0,067.

      ### Setninger du kan låne
      Når du forkaster: «Med signifikansnivå 5 % forkaster vi nullhypotesen. Dataene tyder på at …»

      Når du beholder: «Vi har ikke grunnlag for å forkaste nullhypotesen. Forskjellen kan skyldes tilfeldigheter. Det betyr ikke at vi har vist at …»

      Bruk aldri ordet «bevist» om en test. Bruk heller ikke ordet «signifikant» alene i en konklusjon til folk som ikke har lest statistikk. De tror at det betyr «viktig», og da har du sagt noe annet enn du mente.

      ### Når du ikke trenger en test
      En hypotesetest handler om å slutte fra et utvalg til noe større. Har du tall for *alle*, er det ingenting å slutte til. Vil du vite om klassen din er høyere enn parallellklassen, måler du begge og sammenligner. Svaret er ja eller nei, uten p-verdi. Først når du bruker klassene til å si noe om alle på samme trinn i landet, trenger du en test, og da må du spørre om klassene er et tilfeldig utvalg.

      Du trenger heller ingen test når forskjellen er så stor at den er åpenbar, eller når utvalget er så skjevt at svaret blir galt uansett. En presis utregning på dårlige data gir et presist galt svar.

      ### Hva du velger bort
      Et lavt signifikansnivå beskytter mot falske alarmer og gjør det lettere å overse noe. Et høyt nivå gjør det motsatte. Hva som er best, er ikke matematikk, men et spørsmål om hva feilene koster. En røykvarsler skal heller pipe én gang for mye. En dommer skal heller frikjenne én for mye. Si hvilken feil som er verst, *før* du velger nivået.`
    ], oppg: [
      { grad: 1, sp: UTEN + "En test gir p-verdi 0,03. Hva er konklusjonen med signifikansnivå 5 %? Og med 1 %? Hva hvis p-verdien var ensidig, og testen burde vært tosidig?", svar: D`Forkaste på 5 %, beholde på 1 %. Tosidig er p-verdien 0,06, og da beholder vi $H_0$ på begge nivåene.` },
      { grad: 1, sp: UTEN + D`En røykvarsler «tester» $H_0$: Det brenner ikke. Hva er feil av type I og feil av type II? Hvilken er verst?`, svar: "Type I: Den piper uten at det brenner. Type II: Det brenner, og den er stille. Den siste er verst, så varsleren bør være følsom, selv om det gir noen falske alarmer." },
      { grad: 2, sp: MED + D`$H_0$: $\mu=12$, $H_1$: $\mu>12$, $\sigma=3$, $n=36$ og $\bar{x}=12,9$. Finn p-verdien, og skriv en konklusjon med nivå 5 %.`, svar: D`$z=\frac{0,9}{0,5}=1,8$ og p-verdien er 0,036. Vi forkaster $H_0$. Målingene tyder på at $\mu$ er større enn 12.` },
      { grad: 3, sp: MED + "100 personer smaker på to typer brus uten å vite hvilken som er hvilken. 60 foretrekker den nye. Produsenten hadde på forhånd påstått at den nye er best. Test påstanden med nivå 5 %.", svar: D`$H_0$: $p=0,5$, $H_1$: $p>0,5$. $z=\frac{59,5-50}{5}=1,9$ og p-verdien er 0,029. Vi forkaster $H_0$. Et flertall ser ut til å foretrekke den nye.` },
      { grad: 3, sp: "Rett opp: «Vi fikk p = 0,30. Da er det 30 prosent sannsynlig at nullhypotesen er sann, og 70 prosent at den er gal. Men siden 0,30 er større enn 0,05, har vi bevist at den er sann.»", svar: D`Var $H_0$ sann, ville et resultat som er minst så langt unna, kommet i 30 prosent av forsøkene. Det er ikke uvanlig, så vi har ikke grunnlag for å forkaste $H_0$. Vi har heller ikke vist at den er sann.` },
      { grad: 4, sp: MED + D`Du vil teste $H_0$: $p=0,5$ mot $H_1$: $p>0,5$ med 400 forsøk og nivå 5 %. Finn ut hvor mange treff som trengs for å forkaste. Hvor sannsynlig er det at du oppdager det hvis $p$ egentlig er 0,55?`, svar: D`$k\geq 200+16,45+0,5\approx 216,95$, altså 217. Er $p=0,55$, er $\mu=220$ og $\sigma\approx 9,95$. $P(X\geq 217)\approx P(Z\geq -0,35)=0,64$.` },
      { grad: 4, sp: MED + D`En produsent sier at en lyspære bruker 9,0 W. En forbrukerorganisasjon måler 50 pærer og får $\bar{x}=9,04$ W og $s=0,10$ W. Test tosidig med nivå 5 %. Bør organisasjonen skrive en sak om det?`, svar: D`$z=\frac{0,04}{\frac{0,10}{\sqrt{50}}}\approx 2,83$ og p-verdien er $2\cdot 0,0023\approx 0,005$. Vi forkaster $H_0$. Men avviket er 0,4 prosent. Det er statistisk sikkert og uten betydning for strømregningen.` },
      { grad: 5, sp: "Tjue forskergrupper tester uavhengig av hverandre om sjokolade gjør folk flinkere i matematikk. Det gjør den ikke. Bare grupper med signifikant resultat (nivå 5 %) får artikkelen sin trykt. Hvor mange artikler venter du? Hva er sannsynligheten for minst én? Hva tror leserne, og hvordan kan systemet endres?", svar: D`Forventet antall er 1, og sannsynligheten for minst én er $1-0,95^{20}\approx 0,64$. Leserne ser én artikkel som sier at det virker, og ingen som sier det motsatte. Løsningen er å melde fra om alle forsøk på forhånd, og trykke dem uansett resultat.` }
    ] }
  ],
  sam: [
    D`$H_0$ og $H_1$ og signifikansnivået bestemmes **før** du ser på dataene.`,
    D`**p-verdien** er sannsynligheten for et resultat som er minst så langt fra $H_0$ som det vi fikk, gitt at $H_0$ er sann.`,
    D`Høyst lik nivået: forkast $H_0$. Ellers: behold den. Å beholde er ikke å bevise.`,
    D`**Type I**: å forkaste en sann $H_0$. **Type II**: å beholde en gal $H_0$. Flere målinger gir høyere **styrke**.`,
    "Mange tester gir falske alarmer, og store utvalg gjør små forskjeller signifikante. Oppgi alltid hvor stor forskjellen er, og hvor mange tester du har gjort."],
  samf: klokke({ del: [[1.645, null, "oransje"]], merk: [[0, "0"], [1.645, "1,645"]], xnavn: "z", b: 420, h: 180, tekst: [[2.35, .2, "5 %"], [-.1, .4, "95 %"]] }) }
])];
}
