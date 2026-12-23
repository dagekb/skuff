/* Matte 8, kapittel 9: Simulering. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Summen av to terninger, 10 000 kast i Python med seed(1), i prosent. Ved siden av det som kan regnes ut
const SUM2 = [2.5, 5.7, 8.7, 10.9, 14.3, 16.8, 13.6, 11.1, 8.1, 5.6, 2.8];
const SUMFIG = () => { const X = i => 46 + i * 35, Y = p => 176 - p * 8.6; let u = ""; [0, 5, 10, 15].forEach(p => { u += L(38, Y(p), 432, Y(p), { b: 1, f: "graa" }) + F.tx(33, Y(p) + 5, p + " %", { s: 14, a: "end" }); }); SUM2.forEach((p, i) => { const e = (6 - Math.abs(5 - i)) / .36; u += R(X(i), Y(p), 24, 176 - Y(p), "bla", { o: .5 }) + L(X(i) - 4, Y(e), X(i) + 28, Y(e), { f: "rod", b: 3 }) + F.tx(X(i) + 12, 196, i + 2, { s: 15 }); }); return svg(440, 206, u + L(38, 176, 432, 176), "Søylediagram over summen av to terninger i 10 000 simulerte kast: " + SUM2.map((p, i) => (i + 2) + ": " + n1(p) + " prosent").join(", "), 520); };
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Simulering", laer: [
    "Forklare hva en simulering er, og når den er nyttig",
    "Oversette en tilfeldig situasjon til kode",
    "Finne en sannsynlighet ved å simulere mange forsøk, og sammenlikne med det du kan regne ut",
    "Finne og rette feil i simuleringer, også når programmet kjører uten feilmelding",
    "Vurdere om modellen passer med virkeligheten"],
  inn: [
    { les: "Bilag 9: Fra møteboka", av: "Tangnes Seilforening, styremøte torsdag 2. juli 1959", tekst: D`Sand opplyste at det var kommet spørsmål om vedtaket. Han mente at saken var enkel. Om «Terna» mot formodning hadde vært ved fyret, var det ren flaks. Med den kursen kunne hun havnet hvor som helst, og klubben deler ikke ut premie for flaks.

      Styret tok opplysningen til etterretning.` },
    D`Nå har påstanden endret seg. Først var hun ikke der. Så var hun kanskje der, men uten fortjeneste. «Flaks» er heldigvis et ord vi kan regne på. Er noe flaks, kan vi la en datamaskin prøve det samme på måfå hundre tusen ganger og telle hvor ofte det går bra.`],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Simuler med kode", ferd: ["m9-simulering"], antall: [1, 1, 1, 1, 0], inn: [
      D`Å **simulere** er å etterligne noe med en modell. En flysimulator etterligner et fly. Vi skal etterligne tilfeldigheter. I Python heter terningen **randint(1, 6)**. Den gir et tilfeldig helt tall fra 1 *til og med* 6.`,
      { f: kode(["from random import randint, seed", "seed(1)", "for i in range(10):", "    print(randint(1, 6), end=\" \")"], { ut: ["2 5 1 3 1 4 4 4 6 4"] }), t: "end=\" \" gjør at tallene kommer på samme linje." },
      D`Linje 2 er spesiell. En datamaskin kan ikke være tilfeldig på ordentlig. Den regner ut tall som *ser* tilfeldige ut, og **seed(1)** sier hvor den skal begynne. Derfor får du akkurat de samme tallene som boka. Stryker du linja, får du nye tall hver gang. Slik pleier vi å ha det.

      ### Å finne en sannsynlighet
      Alle simuleringene i kapitlet har samme skjelett: en teller som starter på 0, en løkke med mange forsøk, et vilkår som bestemmer om forsøket teller, og en divisjon til slutt.`,
      { f: kode(["from random import randint, seed", "seed(1)", "n = 10000", "antall = 0                  # telleren", "for i in range(n):          # mange forsøk", "    kast = randint(1, 6)    # ett forsøk", "    if kast == 6:           # teller det?", "        antall = antall + 1", "print(antall / n)           # relativ frekvens"], { ut: ["0.1627"] }) },
      D`Det kan du regne ut selv: $\frac{1}{6}\approx 0,1667$. Simuleringen bommet med 0,004. Hvorfor bruke en datamaskin på noe vi vet? Fordi vi da vet at *programmet* er riktig, og kan bruke det samme skjelettet på noe vi ikke klarer å regne ut.`,
      { regel: D`1. Bestem hva ett forsøk er, og hva som teller som treff.
        2. Skriv koden for *ett* forsøk, og prøv den.
        3. Legg den i en løkke med mange forsøk, og tell treffene.
        4. Del på antall forsøk.
        5. Sammenlikn med noe du kan regne ut.`, navn: "Slik lager du en simulering" },
      D`### Fra situasjon til kode
      Det vanskeligste er å velge tallene slik at sannsynligheten blir riktig. Her er noen oversettelser:`,
      { tab: [["Situasjon", "Kode for ett forsøk"], ["Kron på en mynt", "randint(0, 1) == 1"], ["Noe som skjer i 30 % av tilfellene", "randint(1, 10) <= 3"], ["Summen av to terninger er 7", "randint(1, 6) + randint(1, 6) == 7"], ["Et tilfeldig felt på et hjul, i grader", "randint(1, 360)"]] },
      { eks: D`Simuler summen av to terninger 10 000 ganger, og sammenlikn med det du kan regne ut.`, f: SUMFIG(), los: [
        D`Ett forsøk er to kast lagt sammen. Vi teller hvor mange ganger hver sum kommer.`,
        D`Søylene viser simuleringen. De røde strekene er det vi kan regne ut, for eksempel $\frac{6}{36}\approx 16,7$ % for summen 7.`,
        D`Alle søylene ligger nær strekene. Modellen ser ut til å være riktig.`] },
      { eks: D`En pose har 4 røde og 2 blå kuler. Du trekker to uten å legge tilbake. Finn sannsynligheten for to like ved å simulere.`, f: kode(["from random import shuffle, seed", "seed(1)", "n = 10000", "like = 0", "for i in range(n):", "    pose = [\"rød\"] * 4 + [\"blå\"] * 2", "    shuffle(pose)", "    if pose[0] == pose[1]:", "        like = like + 1", "print(like / n)"], { ut: ["0.469"] }), los: [
        D`**shuffle** stokker lista. Å trekke to kuler er det samme som å stokke og se på de to første.`,
        D`Posen må fylles på nytt *inne* i løkka. I kapittel 8 regnet vi ut $\frac{14}{30}\approx 0,467$. Det stemmer godt.`] },
      D`Et regneark kan også simulere. **=RANDBETWEEN(1,6)** er ett kast. Kopier den nedover tusen rader, og tell seksere med **=COUNTIF(A1:A1000,6)**. I noen regneark heter funksjonene TILFELDIGMELLOM og ANTALL.HVIS, med semikolon i stedet for komma.`
    ], oppg: [
      O(1, D`Skriv et vilkår med **randint** som er sant med sannsynlighet a) 0,5 b) 0,2 c) 0,75.`, D`For eksempel a) **randint(1, 2) == 1** b) **randint(1, 5) == 1** c) **randint(1, 4) <= 3**`),
      O(2, D`Hvilken sannsynlighet er tallet et anslag på? Regn den ut.`, D`Minst én sekser på to terninger: $1-(\frac{5}{6})^2=\frac{11}{36}\approx 0,306$.`, { f: kode(["from random import randint", "treff = 0", "for i in range(5000):", "    a = randint(1, 6)", "    b = randint(1, 6)", "    if a == 6 or b == 6:", "        treff = treff + 1", "print(treff / 5000)"]) }),
      O(3, D`Endre programmet for en sekser så det finner sannsynligheten for å få seks på *alle tre* av tre terninger. Hvorfor trenger du mange flere forsøk enn før?`, D`Kast tre ganger og bruk **if a == 6 and b == 6 and c == 6:**. Sannsynligheten er $\frac{1}{216}\approx 0,005$. På 1000 forsøk venter du bare fem treff, og da betyr ett fra eller til mye.`),
      O(3, D`Bussen er for sein 20 % av dagene. Skriv et program som finner sannsynligheten for at den er for sein minst én gang på en skoleuke. Hva bør svaret bli?`, D`For hver uke: en løkke med fem dager og **if randint(1, 5) == 1: sein = True**. Tell ukene der **sein** ble sann. Svaret bør bli nær $1-0,8^5\approx 0,67$.`),
      O(4, D`I en frokostblanding ligger én av seks ulike figurer i hver pakke. Hvor mange pakker må du i snitt kjøpe for å få alle seks? Forklar hvordan du ville simulert det med terninger for hånd, og med kode.`, D`Kast en terning til alle tallene har vært oppe, og tell kastene. I kode: en while-løkke som går så lenge mengden av figurer har færre enn seks. Gjenta mange ganger og ta gjennomsnittet. Svaret er omtrent 14,7 pakker.`),
      O(4, D`Et TV-spill har tre dører. Bak én er det en premie. Du velger en dør, og programlederen, som vet hvor premien er, åpner en av de andre som er tom. Du får lov til å bytte. Lønner det seg? Simuler med tre kort og en venn, minst 30 ganger, eller skriv et program.`, D`Ja, å bytte gir $\frac{2}{3}$. Du vinner på å bytte hver gang førstevalget var galt, og det er det i to av tre tilfeller. Programmet blir derfor kort: Velg premie og dør med **randint(1, 3)**, og tell hvor ofte de er *ulike*.`),
      O(5, D`Hvor ofte får man minst fire kron på rad når man kaster en mynt ti ganger? Gjett først. Skriv så et program eller en plan for det.`, D`Nesten hver fjerde gang ($\frac{251}{1024}\approx 0,245$). Hold rede på hvor mange kron du har på rad: Øk med 1 ved kron, sett til 0 ved mynt, og husk om tallet har vært 4. De fleste gjetter altfor lavt.`)
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Finn feilen i simuleringen", ferd: ["m9-simulering-feil"], antall: [1, 1, 0, 1, 1], inn: [
      D`Glemmer du et kolon, sier Python fra. Tenker du feil, sier den ingenting. Programmet kjører, skriver ut et tall med fire desimaler, og tallet er galt. Slike feil er de farligste, for desimalene ser så sikre ut. Derfor er det å lete etter feil en egen ferdighet, og den kan øves.

      De tre programmene under kjører uten feilmelding, og alle svarer feil. De to første skal finne sannsynligheten for en sekser, altså omtrent 0,167.`,
      { eks: D`Feil 1. Hva er galt?`, f: kode(["from random import randint", "for i in range(1000):", "    antall = 0", "    if randint(1, 6) == 6:", "        antall = antall + 1", "print(antall / 1000)"]), los: [
        D`Telleren settes til 0 i *hver runde*. Bare det siste kastet blir igjen.`,
        D`Programmet kan bare skrive ut 0.0 eller 0.001. Flytt linje 3 opp over løkka.`] },
      { eks: D`Feil 2. Programmet gir omtrent 0,14. Hva er galt?`, f: kode(["from random import randint", "antall = 0", "for i in range(1000):", "    if randint(0, 6) == 6:", "        antall = antall + 1", "print(antall / 1000)"]), los: [
        D`**randint(0, 6)** har *sju* mulige tall: 0, 1, 2, 3, 4, 5 og 6.`,
        D`Da blir sannsynligheten $\frac{1}{7}\approx 0,143$. Feilen er liten, og derfor er den lett å overse. Uten å vite hva svaret burde blitt, hadde du trodd på det.`] },
      { eks: D`Feil 3. Programmet skal finne sannsynligheten for at summen av to terninger er 7, men gir omtrent 0,09. Hva er galt?`, f: kode(["from random import randint", "antall = 0", "for i in range(1000):", "    if randint(2, 12) == 7:", "        antall = antall + 1", "print(antall / 1000)"]), los: [
        D`Koden er riktig skrevet, men *modellen* er feil. **randint(2, 12)** gjør alle de elleve summene like sannsynlige: $\frac{1}{11}\approx 0,09$.`,
        D`To terninger må kastes hver for seg: **randint(1, 6) + randint(1, 6)**. Da blir det $\frac{1}{6}$.`] },
      { regel: D`- Prøv programmet på noe du *vet* svaret på.
        - Skriv ut de ti første forsøkene, og se om de ser fornuftige ut.
        - En sannsynlighet må være mellom 0 og 1.
        - Kontroller hvor mange ulike tall randint kan gi.
        - Spør til slutt: Er det dette som skjer i virkeligheten?`, navn: "Slik finner du feil" },
      D`### Hvor nøyaktig er svaret?
      Et riktig program gir heller ikke nøyaktig svar. Her er andelen seksere i fem kjøringer med 100, 1000 og 10 000 kast:`,
      { f: kode(["from random import randint, seed", "seed(1)", "def andel(n):", "    antall = 0", "    for i in range(n):", "        if randint(1, 6) == 6:", "            antall = antall + 1", "    return antall / n", "", "for n in [100, 1000, 10000]:", "    print(n, [round(andel(n), 3) for i in range(5)])"], { ut: ["100 [0.2, 0.12, 0.15, 0.07, 0.11]", "1000 [0.184, 0.171, 0.144, 0.156, 0.164]", "10000 [0.165, 0.164, 0.163, 0.165, 0.16]"] }) },
      D`Med 100 kast er forskjellen mellom høyest og lavest 0,13, med 1000 er den 0,04 og med 10 000 bare 0,005. En tommelregel er at avviket sjelden er større enn $\frac{1}{\sqrt{n}}$. Med 100 forsøk er det 0,1. Vil du ha ti ganger så nøyaktig svar, trenger du altså *hundre* ganger så mange forsøk.

      Den samme regelen gjelder når noen spør 1000 personer hva de vil stemme: $\frac{1}{\sqrt{1000}}\approx 0,03$, altså omtrent 3 prosentpoeng opp eller ned. En endring på ett prosentpoeng fra forrige måling trenger ikke bety noe som helst.`,
      { feil: D`Jeg kjørte programmet med en million forsøk, så da må svaret være riktig.`, rett: D`Mange forsøk fjerner bare den tilfeldige feilen. Er modellen gal, får du det gale svaret med flere riktige desimaler.` }
    ], oppg: [
      O(1, D`Et program skriver ut 1,34 som en sannsynlighet. Hva vet du? Nevn to ting som kan være galt.`, D`Det er feil, for en sannsynlighet er høyst 1. Det kan være delt på for lite, eller telt flere treff i samme forsøk.`),
      O(2, D`Programmet skal finne hvor ofte en mynt gir kron. Det gir omtrent 0,33. Finn feilen.`, D`**randint(0, 2)** gir tre mulige tall. Det skal være **randint(0, 1)**.`, { f: kode(["from random import randint", "kron = 0", "for i in range(1000):", "    if randint(0, 2) == 1:", "        kron = kron + 1", "print(kron / 1000)"]) }),
      O(3, D`Programmet skal finne sannsynligheten for at to terninger viser det samme. Det skriver alltid ut 1.0. Hvorfor? Rett det.`, D`**b = a** kopierer det første kastet, så de er alltid like. Riktig: **b = randint(1, 6)**. Svaret skal bli nær $\frac{1}{6}$.`, { f: kode(["from random import randint", "like = 0", "for i in range(1000):", "    a = randint(1, 6)", "    b = a", "    if a == b:", "        like = like + 1", "print(like / 1000)"]) }),
      O(3, D`Du vil at en simulering ikke skal bomme med mer enn omtrent 0,02. Hvor mange forsøk bør du minst ta, etter tommelregelen?`, D`$\frac{1}{\sqrt{n}}=0,02$ gir $\sqrt{n}=50$ og $n=2500$.`),
      O(4, D`En elev simulerer en familie med tre barn slik: **jenter = randint(0, 3)**. Hen finner at det er like vanlig med tre jenter som med to. Hva er galt med modellen? Skriv en riktig linje, og finn de fire sannsynlighetene.`, D`Den gjør 0, 1, 2 og 3 jenter like sannsynlige. Riktig: **randint(0, 1) + randint(0, 1) + randint(0, 1)**. Sannsynlighetene er $\frac{1}{8}$, $\;\frac{3}{8}$, $\;\frac{3}{8}$ og $\frac{1}{8}$.`),
      O(4, D`I en meningsmåling med 900 spurte får et parti 21,0 %. Forrige måned fikk det 19,5 %. Avisa skriver «Stormer fram». Hva mener du?`, D`$\frac{1}{\sqrt{900}}\approx 0,033$, altså opptil 3 prosentpoeng usikkerhet på hver måling. En endring på 1,5 kan godt være tilfeldig. Ser man det samme flere måneder på rad, er det mer å stole på.`),
      O(5, D`Lag et program (eller en beskrivelse) med *én* feil som ikke gir feilmelding, og et svar som ser rimelig ut. Bytt med en annen. Hvor lang tid bruker dere på å finne feilen, og hvordan fant dere den?`, D`Åpen oppgave. De vanskeligste å finne er feil i modellen, for eksempel å legge kula tilbake når den ikke skal det. Den beste framgangsmåten er å regne ut et enkelt tilfelle for hånd.`)
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Test deg selv", inn: [
      D`Har du ikke en datamaskin i nærheten, kan de fleste oppgavene løses med terning, mynt eller nummererte lapper. Tenkningen er den samme. Det er bare antall forsøk som blir mindre, og dermed svaret litt mer usikkert.`,
      { eks: D`I et rom er det 23 personer. Hvor sannsynlig er det at minst to har bursdag samme dag? Løs det ved å simulere.`, f: kode(["from random import randint, seed", "seed(1)", "n = 10000", "treff = 0", "for i in range(n):", "    dager = []", "    for person in range(23):", "        dager.append(randint(1, 365))", "    if len(set(dager)) < 23:", "        treff = treff + 1", "print(treff / n)"], { ut: ["0.5039"] }), los: [
        D`Ett forsøk er ett rom: 23 tilfeldige dager i en liste.`,
        D`**set** fjerner dem som er like. Er det færre enn 23 igjen, var det minst to like.`,
        D`Litt over halvparten. Regnet ut er svaret 0,507. Modellen antar at alle dager er like vanlige og hopper over 29. februar. Det betyr nesten ikke noe her.`] },
      D`### Protokollen, linje 9
      Sand sier: *Var hun ved fyret, så var det flaks.*

      La oss gi flaksen en ærlig sjanse. En båt som bare seiler av sted, må i det minste komme seg ut på havet. Vi trekker en tilfeldig retning fra rett sør til nesten rett vest, 180° til 269°. Fyret ligger i retning 230°. Vi sier at hun finner det om hun treffer innenfor 2 grader, altså fra 228° til 232°. Så må hun hjem igjen, og det må også gå bra: fra 48° til 52° av de 90 gradene mellom nord og øst.`,
      { f: kode(["from random import randint, seed", "seed(1)", "n = 100000", "ut = 0", "begge = 0", "for i in range(n):", "    kurs = randint(180, 269)", "    hjem = randint(0, 89)", "    if 228 <= kurs <= 232:", "        ut = ut + 1", "        if 48 <= hjem <= 52:", "            begge = begge + 1", "print(ut / n)", "print(begge / n)"], { ut: ["0.0557", "0.00315"] }) },
      D`Omtrent én av 18 finner fyret, og tre av tusen finner både fyret og veien hjem. Kontroll: $\frac{5}{90}\approx 0,056$ og $\frac{5}{90}\cdot \frac{5}{90}\approx 0,0031$. Skriv *holder ikke*. Flaks er mulig, men det er en dårlig forklaring.

      Tenk også på hva hun faktisk gjorde. Hun byttet ikke kurs på måfå. I loggen står 214 hele veien ut og 66 hele veien hjem. Den som er heldig, vet det ikke på forhånd. Hun skrev kursen *før* hun kom fram.

      Modellen har svakheter, og de bør stå i protokollen. Hvorfor 2 grader og ikke 5? Hva om hun kunne se fyret og rette opp? Med 5 grader blir det $\frac{11}{90}$ hver vei og 1,5 % for begge. Tallet endrer seg, men ikke konklusjonen. Det er en god prøve på et resultat: Tåler det at du endrer det du var usikker på?

      ### Før du begynner
      - Hva er ett forsøk? Hva er et treff?
      - Telleren skal stå før løkka, divisjonen etter.
      - Kan du regne ut svaret for et enkelt tilfelle?
      - Er modellen riktig, ikke bare koden?`
    ], oppg: [
      O(1, D`Hvor mange ulike tall kan **randint(5, 12)** gi?`, D`8`),
      O(1, D`Hva er ett forsøk, og hva er et treff, når du simulerer «minst to kron på tre kast»?`, D`Ett forsøk er tre myntkast. Treff er når antall kron er 2 eller 3.`),
      O(2, D`Et lykkehjul har 40 % rødt, 35 % blått og 25 % gult. Hvordan kan du bruke **x = randint(1, 100)** til å simulere det?`, D`For eksempel rødt når **x <= 40**, blått når **x <= 75** og ellers gult.`),
      O(2, D`Hva skal svaret bli omtrent? Regn det ut.`, D`Summen 9 eller mer: $\frac{4+3+2+1}{36}=\frac{10}{36}\approx 0,28$.`, { f: kode(["from random import randint", "t = 0", "for i in range(20000):", "    a = randint(1, 6)", "    b = randint(1, 6)", "    if a + b >= 9:", "        t = t + 1", "print(t / 20000)"]) }),
      O(3, D`Skriv om programmet for flaks så det passer til denne modellen: Hun finner fyret innenfor 5 grader, og trenger bare å finne ut, ikke hjem. Hva venter du at svaret blir?`, D`Vilkåret blir **if 225 <= kurs <= 235:**. Det er 11 kurser av 90, så svaret blir omtrent 0,122.`),
      O(3, D`To simuleringer av det samme gir 0,412 og 0,391 med 1000 forsøk hver. Er det noe galt?`, D`Nei. Forskjellen er 0,021, og med 1000 forsøk er avvik på opptil 0,03 vanlig.`),
      O(4, D`En forsker sier: «Simuleringen min viser at det er 73,418 % sjanse for at laget vinner.» Hva ville du spurt om?`, D`Hvor mange forsøk som er gjort, for tre desimaler krever svært mange. Og viktigst: Hvilken modell er brukt? Hvordan vet du hvor god hver spiller er, og hva med skader og dagsform?`),
      O(5, D`Finn et spill du liker. Velg ett spørsmål du ikke klarer å regne ut, for eksempel hvor mange kast man i snitt trenger for å komme i mål. Lag en simulering, for hånd eller med kode, og skriv hva modellen utelater.`, D`Åpen oppgave. En god besvarelse sier hva ett forsøk er, viser at koden er prøvd på noe kjent, oppgir antall forsøk og nevner minst én forenkling.`)
    ] }
  ],
  sam: [
    D`En simulering etterligner noe tilfeldig mange ganger. Andelen treff er et anslag på sannsynligheten.`,
    D`**randint(a, b)** gir et tilfeldig helt tall fra og med $a$ til og med $b$.`,
    D`Telleren settes til 0 før løkka. Del på antall forsøk etter løkka.`,
    D`Prøv alltid programmet på noe du kan regne ut. En feil modell gir ingen feilmelding.`,
    D`Avviket er sjelden større enn $\frac{1}{\sqrt{n}}$. Ti ganger så nøyaktig krever hundre ganger så mange forsøk.`,
    D`Et resultat er mer verdt når det tåler at du endrer det du var usikker på.`] }
]];
}
