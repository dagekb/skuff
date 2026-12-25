/* Lærebok: Matematikk S1, kapittel 12 Binomiske og hypergeometriske modeller. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, graf, fordeling, felt, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
const bin = (n, p, k) => C(n, k) * p ** k * (1 - p) ** (n - k), hyp = (N, M, n, k) => C(M, k) * C(N - M, n - k) / C(N, n);
const rek = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// Rekkefølgene med to seksere på fire kast
const rekker = F.svg(460, 118, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map((m, i) => { const x = 8 + i % 3 * 152, y = 8 + (i > 2) * 56; return [0, 1, 2, 3].map(j => `<rect x="${x + j * 35}" y="${y}" width="31" height="31" rx="5" fill="${m.includes(j) ? FARGE.oransje : FARGE.bla}" fill-opacity="${m.includes(j) ? .5 : .12}" stroke="${FARGE.ink}" stroke-width="1.8"/>` + F.tx(x + j * 35 + 15.5, y + 21, m.includes(j) ? "6" : "–", { s: 16 })).join(""); }).join(""), { alt: "Seks rekkefølger med to seksere på fire kast", maks: 520 });
// To rekker med kuler: med og uten tilbakelegging
const kuler = (() => { const rad = (y, l, t, s) => F.tx(8, y - 12, t, { s: 15, a: "start" }) + l.map(([r, b], i) => { const x = 8 + i * 152; return Array.from({ length: r + b }, (_, j) => `<circle cx="${x + 11 + j % 5 * 21}" cy="${y + 12 + (j > 4) * 21}" r="8.5" fill="${j < r ? FARGE.rod : FARGE.bla}" fill-opacity="${j < r ? .75 : .3}" stroke="${FARGE.ink}" stroke-width="1.3"/>`).join("") + F.tx(x + 53, y + 62, `${r} av ${r + b}`, { s: 15.5 }) + (i < 2 ? F.linje(x + 112, y + 22, x + 146, y + 22, { b: 2, f: "graa", pil: true }) : ""); }).join(""); return F.svg(460, 214, rad(26, [[4, 6], [4, 6], [4, 6]], "Med tilbakelegging: rød hver gang, og sjansen er den samme") + rad(136, [[4, 6], [3, 6], [2, 6]], "Uten tilbakelegging: sjansen endrer seg for hver røde"), { alt: "Trekning med og uten tilbakelegging", maks: 520 }); })();
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 12 */
{ navn: "Binomiske og hypergeometriske modeller", laer: [
    "Regne ut binomiske sannsynligheter og forklare hvor formelen kommer fra",
    "Avgjøre om en virkelig situasjon er binomisk, og bruke modellen til å velge",
    "Regne ut hypergeometriske sannsynligheter",
    "Velge mellom de to modellene, og vite når forskjellen er uten betydning"],
  inn: [
    D`I juni er det stille. Byen sitter ute, og Ylva bruker en regntung formiddag på å rydde i papirene fra høsten. I en konvolutt ligger to ting: lista fra quizkvelden fredag 14. november, og en strimmel fra kassa der noen har skrevet «kast nr. 11» med rødt.

    Begge er minner om ting som gikk galt. På quizen tok de imot 44 påmeldte til 40 stoler, fordi noen alltid uteblir. Det kom 43. Tre av dem satt på ølkasser. Og før jul hang det en plakat som lovte gratis kveld til den som fikk fire seksere i ett kast. De regnet med at det knapt ville skje. Det skjedde på det ellevte.

    «Uflaks», sa Kasim den gangen, om begge deler.

    «Eller dårlig regnet», sier Ylva nå. Forskjellen på de to er ikke smak og behag. Den kan regnes ut. Dette kapitlet handler om de to vanligste modellene for å telle treff, og om å vite hvilken du skal bruke.`
  ],
  del: [
/* ---------------------------------------------------------------- 12A */
  { navn: "Samme sjanse hver gang", ferd: ["m12-binomisk"], antall: [1, 2, 1, 1, 1], inn: [
      D`Du kaster en terning fire ganger. Hva er sannsynligheten for *nøyaktig to* seksere? En bestemt rekkefølge, for eksempel først to seksere og så to andre, har sannsynligheten $\frac{1}{6}\cdot\frac{1}{6}\cdot\frac{5}{6}\cdot\frac{5}{6}$. Men sekserne kan komme andre steder også. Du skal velge to av fire plasser, og det kan du nå: $\binom{4}{2}=6$ måter.`,
      { f: rekker, t: "Seks rekkefølger med nøyaktig to seksere. Alle er like sannsynlige." },
      D`Hver av de seks har den samme sannsynligheten, for det er de samme fire faktorene i ulik rekkefølge. Altså er

      $$P(X=2)=\binom{4}{2}\cdot\left(\frac{1}{6}\right)^2\cdot\left(\frac{5}{6}\right)^2=6\cdot\frac{25}{1296}\approx 0,116$$

      Det samme resonnementet virker for alle tall.`,
      { regel: D`Et forsøk er **binomisk** når

        - det består av $n$ delforsøk, og $n$ er bestemt på forhånd
        - hvert delforsøk har to utfall, treff eller ikke
        - sannsynligheten $p$ for treff er den samme hver gang
        - delforsøkene er uavhengige

        Er $X$ antall treff, er

        $$P(X=k)=\binom{n}{k}\cdot p^k\cdot(1-p)^{n-k}$$

        og forventningsverdien er $E(X)=n\cdot p$.`, navn: "Binomisk fordeling" },
      D`Les formelen fra venstre: *antall rekkefølger* ganger *sannsynligheten for $k$ treff* ganger *sannsynligheten for at resten ikke er treff*. At $E(X)=np$, er rimelig: Kaster du 60 ganger, venter du $60\cdot\frac{1}{6}=10$ seksere. Beviset bruker at forventningen til en sum er summen av forventningene, og det kommer i S2.

      Vilkårene er like viktige som formelen. *Bestemt på forhånd* betyr at du ikke kan kaste til du er fornøyd og så telle etterpå. *Samme sannsynlighet* betyr at treningen ikke gjør deg bedre underveis. *Uavhengige* betyr at et treff ikke gjør det neste mer eller mindre sannsynlig. En terning oppfyller alt dette uten å anstrenge seg. Mennesker gjør det sjelden helt.`,
      { eks: "Hver femte pakke fra en nettbutikk kommer for sent. Du venter på seks pakker fra ulike dager. Finn sannsynligheten for at nøyaktig to er forsinket, og for at minst to er det.", navn: "Seks pakker", los: [
        D`La $X$ være antall forsinkede pakker. Vi regner $X$ som binomisk med $n=6$ og $p=0,2$.`,
        D`$P(X=2)=\binom{6}{2}\cdot 0,2^2\cdot 0,8^4=15\cdot 0,04\cdot 0,4096\approx 0,246$`,
        D`Minst to er det motsatte av null eller én: $P(X=0)=0,8^6\approx 0,262$ og $P(X=1)=6\cdot 0,2\cdot 0,8^5\approx 0,393$.`,
        D`$P(X\geq 2)\approx 1-0,262-0,393=0,345$`] },
      { f: fordeling(rek(0, 6).map(k => [k, bin(6, .2, k)]), { merk: k => k >= 2, des: 3, b: 420 }), t: D`Seks pakker, $p=0,2$. De oransje stolpene er $P(X\geq 2)$.` },
      { eks: "Fire terninger kastes i ett kast, og det blir 500 kast før jul. Hvor sannsynlig er det at noen får fire seksere minst én gang?", navn: "Plakaten", los: [
        D`Ett kast lykkes med $p=\left(\frac{1}{6}\right)^4=\frac{1}{1296}$. Det er en binomisk situasjon *inne i* en annen: Her er hvert av de 500 kastene et delforsøk.`,
        D`Minst én er det motsatte av ingen: $P(X\geq 1)=1-P(X=0)$ $=1-\left(\frac{1295}{1296}\right)^{500}$ $\approx 1-0,680=0,320$.`,
        D`Nesten en tredels sjanse. Det var altså ikke rart at det skjedde.`,
        D`At det skjedde så *tidlig*, var uflaks: Sannsynligheten for minst én blant de 11 første er $1-\left(\frac{1295}{1296}\right)^{11}\approx 0,0085$, under 1 prosent.`] },
      { feil: D`$P(X=2)=\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^2$`, rett: D`Det er sannsynligheten for *én* bestemt rekkefølge. Binomialkoeffisienten mangler. Kontroller med et enkelt tilfelle: To myntkast gir én kron med sannsynligheten $\frac{1}{2}$, ikke $\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}$.` },
      { tenk: D`Hvor finner du tallene 1, 4, 6, 4, 1 i Pascals trekant igjen når du kaster fire mynter?`, svar: D`Det er antall måter å få 0, 1, 2, 3 og 4 kron på. Når $p=\frac{1}{2}$, har alle 16 rekkefølger samme sannsynlighet, og fordelingen er $\frac{1}{16}, \frac{4}{16}, \frac{6}{16}, \frac{4}{16}, \frac{1}{16}$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Skriv opp (uten å regne ut) sannsynligheten for nøyaktig tre treff på åtte forsøk når $p=0,4$.`, svar: D`$\binom{8}{3}\cdot 0,4^3\cdot 0,6^5$` },
      { grad: 2, sp: UTEN + "Fire mynter kastes. Finn sannsynligheten for nøyaktig tre kron og for minst én kron.", svar: D`$\frac{4}{16}=\frac{1}{4}$ og $1-\frac{1}{16}=\frac{15}{16}$` },
      { grad: 2, sp: MED + "En håndballspiller scorer på 80 prosent av straffekastene. Hun tar fem. Finn sannsynligheten for nøyaktig fire mål og for at hun bommer på minst ett.", svar: D`$5\cdot 0,8^4\cdot 0,2\approx 0,410$ og $1-0,8^5\approx 0,672$` },
      { grad: 3, sp: MED + "På en flervalgsprøve er det 10 spørsmål med fire alternativer. En elev gjetter på alt. Hvor mange riktige venter du? Hva er sannsynligheten for ingen riktige?", svar: D`$10\cdot 0,25=2,5$ og $0,75^{10}\approx 0,056$` },
      { grad: 4, sp: UTEN + D`$X$ er binomisk med $n=4$ og ukjent $p$. Vis at $P(X=2)$ er størst når $p=\frac{1}{2}$.`, svar: D`$f(p)=6p^2(1-p)^2$ er størst når $g(p)=p(1-p)=p-p^2$ er størst, for $g(p)\geq 0$ på $[0, 1]$. $g'(p)=1-2p=0$ gir $p=\frac{1}{2}$, og $g''(p)=-2<0$.` },
      { grad: 5, sp: MED + D`Hvor mange kast med fire terninger må til for at sannsynligheten for minst én gang fire seksere skal bli over 50 prosent? Sammenlign med 1296, og forklar hvorfor det ikke er halvparten.`, svar: D`$\left(\frac{1295}{1296}\right)^n<0,5$ gir $n>\frac{\ln(0,5)}{\ln(1295/1296)}\approx 898$. I løpet av 648 kast *venter* vi 0,5 treff, men noen ganger blir det flere enn ett. Da må det oftere bli ingen, så sannsynligheten for minst én er lavere enn 0,5.` }
    ] },
/* ---------------------------------------------------------------- 12B */
  { navn: "Hvor mange skal vi slippe inn?", ferd: ["m12-binomisk-bruk"], antall: [1, 2, 2, 1, 0], inn: [
      D`Det var 40 stoler. Høsten hadde lært dem at omtrent én av ti som melder seg på, ikke kommer. Så de tok imot 44, for $44\cdot 0,9=39,6$, og det er under 40. Regnestykket er riktig. Likevel er det et dårlig grunnlag for å bestemme noe, for det sier bare hva som skjer *i snitt*. Hvor ofte blir det for fullt?`,
      { eks: D`Hver av 44 påmeldte møter med sannsynligheten 0,9, uavhengig av de andre. Finn sannsynligheten for at flere enn 40 møter.`, navn: "Quizkvelden", los: [
        D`La $X$ være antall som møter. $X$ er binomisk med $n=44$ og $p=0,9$, og vi skal ha $P(X\geq 41)$. Det er bare fire tall, så vi regner dem ut:`,
        { t: "Formelen gir:", f: tabell([[D`$k$`, D`$\binom{44}{k}$`, D`$P(X=k)$`], ["41", D`$13\,244$`, D`$0,1762$`], ["42", "946", D`$0,1133$`], ["43", "44", D`$0,0474$`], ["44", "1", D`$0,0097$`]]) },
        D`For eksempel er $P(X=43)=44\cdot 0,9^{43}\cdot 0,1\approx 0,0474$. Bruk symmetrien: $\binom{44}{41}=\binom{44}{3}$.`,
        D`Summen er $P(X>40)\approx 0,347$. Mer enn hver tredje gang blir det for få stoler.`,
        D`At det kom 43 eller flere, var derimot sjeldent: $0,0474+0,0097\approx 0,057$.`] },
      { f: fordeling(rek(33, 44).map(k => [k, bin(44, .9, k)]), { merk: k => k > 40, des: 2, b: 470, h: 220 }), t: "Antall som møter når 44 er påmeldt. De oransje stolpene er kveldene med for få stoler." },
      D`Så hadde begge litt rett. Tre gjester på ølkasser var uflaks. At det ble for få stoler, var dårlig regnet. Hva burde de ha gjort? Prøv med andre tall:`,
      { tab: [["Påmeldte", "Ventet antall", "P(flere enn 40)"], ["41", "36,9", "0,013"], ["42", "37,8", "0,068"], ["43", "38,7", "0,182"], ["44", "39,6", "0,347"], ["45", "40,5", "0,527"]], t: "Hvor ofte blir det for fullt?" },
      D`Tabellen gir ikke svaret, men den gjør spørsmålet tydelig: Hvor ille er en gjest uten stol, sammenlignet med en tom stol? Flyselskaper gjør det samme regnestykket. De overbooker med vilje, fordi et tomt sete ikke kan selges dagen etter. Ylva og Kasim ble enige om 42 neste gang. For hver tomme stol taper de noen titalls kroner. Den som måtte snu i døra, kommer kanskje aldri tilbake.

      ### Er det egentlig binomisk?
      Se på vilkårene igjen. To utfall: ja. Fast antall: ja. Samme sannsynlighet: neppe helt, for noen er mer pålitelige enn andre. *Uavhengige:* Nei, ikke egentlig. Folk kommer på quiz i lag. Blir én syk, dropper kanskje hele laget det, og kommer én, kommer gjerne alle. Da blir svært fulle og svært tomme kvelder vanligere enn modellen sier, selv om gjennomsnittet er det samme.

      Modellen er altså ikke sann. Den er nyttig, fordi den viser at 0,347 er langt fra null. Men det tredje sifferet er det ingen grunn til å tro på.`,
      { regel: D`1. Skriv «La $X$ være antall …» og si hva $n$ og $p$ er.
        2. Sjekk vilkårene, og si hvilke som bare er omtrent oppfylt.
        3. Oversett spørsmålet: $\geq$, $\leq$, $>$ eller $<$? Husk $P(X\geq k)=1-P(X\leq k-1)$.
        4. Regn ut, og sammenlign med $np$. Er svaret rimelig?
        5. Svar med en setning om situasjonen.`, navn: "Når du bruker modellen" },
      D`### Er det bare flaks?
      Binomiske sannsynligheter brukes ofte til å vurdere om noe er *overraskende*.`,
      { eks: "Kasim påstår at han kan smake forskjell på to slags sjokolade. I ti blindtester svarer han riktig åtte ganger. Hva er sannsynligheten for å få minst åtte riktige ved ren gjetting?", navn: "Ti blindtester", los: [
        D`Gjetter han, er antall riktige binomisk med $n=10$ og $p=0,5$.`,
        D`$P(X\geq 8)=\frac{\binom{10}{8}+\binom{10}{9}+\binom{10}{10}}{2^{10}}=\frac{45+10+1}{1024}\approx 0,055$`,
        D`Drøyt 5 prosent. Det er litt overraskende hvis han gjetter, men langt fra umulig. Tjue personer som gjetter, vil i snitt gi ett slikt resultat.`,
        D`Legg merke til at vi regnet *minst* åtte, ikke nøyaktig åtte. Ni riktige ville vært enda mer overraskende, og må telle med.`] },
      { feil: D`$P(X\geq 8)=1-P(X\leq 8)$`, rett: D`Da faller 8 ut på begge sider. Det motsatte av «minst 8» er «høyst 7»: $P(X\geq 8)=1-P(X\leq 7)$. Skriv opp tallene som skal være med, 8, 9 og 10, så ser du hva som er igjen.` },
      { tenk: "I en avis står det at en klasse med 28 elever hadde 9 syke på én dag, og at det med vanlig fravær på 5 prosent er «mindre enn én til hundre tusen». Hvorfor bør du ikke bruke binomisk modell her?", svar: "Fordi sykdom smitter. Elevene er ikke uavhengige av hverandre. Det lave tallet viser at modellen er gal, ikke at noe mystisk har skjedd." }
    ], oppg: [
      { grad: 1, sp: D`Hvilke av disse er omtrent binomiske? a) Antall seksere på 20 kast. b) Antall kast til du får en sekser. c) Antall gutter blant 5 som trekkes ut fra en klasse på 25. d) Antall defekte blant 50 varer fra en stor fabrikk.`, svar: "a og d. I b er antall delforsøk ikke bestemt på forhånd. I c endrer sannsynligheten seg når noen er trukket ut." },
      { grad: 2, sp: MED + "Et busselskap har solgt 52 billetter til en buss med 50 seter. Hver passasjer møter med sannsynligheten 0,93. Finn sannsynligheten for at noen må stå igjen.", svar: D`$P(X\geq 51)=52\cdot 0,93^{51}\cdot 0,07+0,93^{52}\approx 0,0899+0,0230=0,113$` },
      { grad: 3, sp: MED + "Ved en fabrikk er 2 prosent av varene defekte. En kunde tar imot en last hvis høyst to av 100 kontrollerte varer er defekte. Hvor stor er sannsynligheten for at lasten blir tatt imot?", svar: D`$0,98^{100}+100\cdot 0,02\cdot 0,98^{99}+4950\cdot 0,02^2\cdot 0,98^{98}\approx 0,133+0,271+0,273=0,677$` },
      { grad: 4, sp: MED + "Et alarmsystem har tre uavhengige følere. Hver av dem virker med sannsynligheten 0,95. Alarmen går bare hvis minst to føler noe. Finn sannsynligheten for at et innbrudd blir oppdaget, og sammenlign med én føler. Hva er vunnet i tillegg?", svar: D`$3\cdot 0,95^2\cdot 0,05+0,95^3\approx 0,993$ mot 0,95. I tillegg gir én føler som slår ut ved en feil, ikke lenger falsk alarm.` },
      { grad: 5, sp: MED + D`Et kinolokale har $N$ plasser. En tom plass koster 60 kr i tapt fortjeneste, og en gjest uten plass koster 200 kr i erstatning. Ta $N=3$ og $p=0,8$. Sammenlign forventet kostnad når det selges 3 og når det selges 4 billetter.`, svar: D`Med 3: forventet antall tomme er $3-2,4=0,6$, altså 36 kr. Med 4: $P(X=4)=0,4096$, $P(3)=0,4096$, $P(2)=0,1536$, $P(1)=0,0256$, $P(0)=0,0016$. Forventet antall tomme: $0,1536+2\cdot 0,0256$ $+3\cdot 0,0016\approx 0,21$. Kostnad: $200\cdot 0,4096\approx 81,92$ kr og $60\cdot 0,2096\approx 12,58$ kr, i alt 94,50 kr. Det lønner seg ikke å overbooke her.` }
    ] },
/* ---------------------------------------------------------------- 12C */
  { navn: "Når hvert trekk endrer det neste", ferd: ["m12-hypergeometrisk"], antall: [1, 1, 2, 1, 0], inn: [
      D`Trekk du navnelapper fra en eske, legger du vanligvis ikke lappen tilbake. Da er det færre igjen neste gang, og sannsynligheten er ikke lenger den samme.`,
      { f: kuler, t: "Fire av ti kuler er røde. Tenk deg at du trekker en rød hver gang." },
      D`Da passer ikke den binomiske modellen. Men du har allerede verktøyet. I kapittel 10 regnet du ut hvor sannsynlig det var å få to voksne og to ungdommer i et utvalg. Regnestykket har et eget navn.`,
      { regel: D`En mengde har $N$ elementer, og $M$ av dem er av en spesiell type. Vi trekker $n$ stykker tilfeldig **uten tilbakelegging**. La $X$ være antallet av den spesielle typen blant dem vi trekker. Da er $X$ **hypergeometrisk fordelt**:

        $$P(X=k)=\frac{\binom{M}{k}\cdot\binom{N-M}{n-k}}{\binom{N}{n}}$$

        Forventningsverdien er $E(X)=n\cdot\frac{M}{N}$.`, navn: "Hypergeometrisk fordeling" },
      D`I telleren velger du $k$ av de spesielle *og* resten av de vanlige. I nevneren velger du $n$ av alle. Kontroller at tallene stemmer på tvers: øverst i telleren er $M+(N-M)=N$, og nederst er $k+(n-k)=n$. Navnet er stygt og kommer fra en gammel type rekker. Du trenger bare å vite hva det betyr: *trekning uten tilbakelegging, to typer.*`,
      { eks: "I januar manglet 12 av de 300 spillene noe. En kveld tar gjestene ned fem tilfeldige spill. Finn sannsynligheten for at alle er hele, og for at nøyaktig ett mangler noe.", navn: "Fem spill fra hylla", los: [
        D`$X$ er antall ufullstendige. $N=300$, $M=12$, $n=5$.`,
        D`$P(X=0)=\frac{\binom{12}{0}\binom{288}{5}}{\binom{300}{5}}=\frac{288\cdot 287\cdot 286\cdot 285\cdot 284}{300\cdot 299\cdot 298\cdot 297\cdot 296}\approx 0,814$`,
        D`$P(X=1)=\frac{\binom{12}{1}\binom{288}{4}}{\binom{300}{5}}\approx 0,172$`,
        D`Minst ett: $1-0,814=0,186$. Nesten hver femte kveld var det altså noen som satt med et spill de ikke kunne fullføre. Tolv av 300 høres lite ut, helt til du er den som mangler tårnet.`] },
      D`### Hele fordelingen til Lotto
      Du har allerede regnet ut sannsynligheten for sju rette. Med formelen får vi hele bildet. Spilleren har valgt 7 av 34 tall, så $M=7$, og det trekkes $n=7$.`,
      { tab: [["Rette", "Sannsynlighet", "Omtrent én av"], ["0", "0,165", "6"], ["1", "0,385", "2,6"], ["2", "0,315", "3,2"], ["3", "0,114", "8,8"], ["4", "0,0190", "53"], ["5", "0,00137", "730"], ["6", "0,0000351", D`$28\,464$`], ["7", "0,000000186", D`$5\,379\,616$`]], t: "Antall rette på én rekke. Tilleggstall er ikke med." },
      D`Forventet antall rette er $7\cdot\frac{7}{34}\approx 1,44$. Den som får fire, har fått nesten tre ganger så mange som ventet, og kjenner kanskje at det «var nær». Men fra fire rette til sju er det hundre tusen ganger mer usannsynlig. Følelsen av å være nær er en av grunnene til at folk fortsetter å spille.`,
      { eks: "Til et innbyggerpanel skal 8 personer trekkes tilfeldig fra en liste med 24 kvinner og 16 menn. Finn sannsynligheten for at det blir høyst én mann. Ville du stusset hvis det skjedde?", navn: "Er trekningen tilfeldig?", los: [
        D`La $X$ være antall menn. $N=40$, $M=16$, $n=8$. Forventet: $8\cdot\frac{16}{40}=3,2$.`,
        D`$P(X=0)=\frac{\binom{24}{8}}{\binom{40}{8}}\approx 0,0096$ og $P(X=1)=\frac{16\cdot\binom{24}{7}}{\binom{40}{8}}\approx 0,0720$`,
        D`$P(X\leq 1)\approx 0,082$. Det skjer ved omtrent én av tolv slike trekninger.`,
        D`Én trekning er ikke nok til å si at noe er galt. Skjer det tre ganger på rad, er det $0,082^3\approx 0,0006$, og da bør noen se på hvordan det trekkes.`] },
      { visste: D`I 1935 beskrev statistikeren Ronald Fisher et forsøk der en kvinne påsto at hun kunne smake om melken eller teen var helt i koppen først. Hun fikk åtte kopper, fire av hvert slag, og skulle finne de fire der melken kom først. Ved gjetting er sannsynligheten for å klare alle $\frac{1}{\binom{8}{4}}=\frac{1}{70}$. Det er en hypergeometrisk modell, og beskrivelsen er blitt et av de mest kjente eksemplene i statistikken.` },
      { feil: D`$\frac{\binom{12}{1}\binom{300}{4}}{\binom{300}{5}}$`, rett: D`De fire andre skal velges blant de *hele* spillene, og de er 288. Går ikke tallene opp på tvers ($12+300\neq 300$), er noe galt.` },
      { tenk: "I en klasse på 25 er det 10 gutter. Fire trekkes ut. Hva er den største verdien antall gutter kan ha? Hva hvis klassen har bare 3 gutter?", svar: D`4 i det første tilfellet, 3 i det andre. $X$ kan aldri bli større enn det minste av $n$ og $M$. I en binomisk modell kan $X$ alltid bli $n$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + "I en skål er det 5 grønne og 4 røde epler. Du tar tre uten å se. Finn sannsynligheten for nøyaktig to grønne.", svar: D`$\frac{\binom{5}{2}\binom{4}{1}}{\binom{9}{3}}=\frac{40}{84}=\frac{10}{21}$` },
      { grad: 2, sp: UTEN + "I en eske med 12 egg er 3 dårlige. Du bruker fire. Finn sannsynligheten for at alle er gode.", svar: D`$\frac{\binom{9}{4}}{\binom{12}{4}}=\frac{126}{495}=\frac{14}{55}\approx 0,25$` },
      { grad: 3, sp: MED + "Av 15 kandidater er 7 kvinner. Fem trekkes ut ved loddtrekning. Finn sannsynligheten for at det blir minst to av hvert kjønn.", svar: D`$\frac{\binom{7}{2}\binom{8}{3}+\binom{7}{3}\binom{8}{2}}{\binom{15}{5}}=\frac{1176+980}{3003}\approx 0,718$` },
      { grad: 4, sp: MED + "Et varelager har 50 enheter, og 5 av dem er defekte. En kontrollør prøver 10. Hvor stor er sannsynligheten for at ingen av de defekte blir funnet? Hvor mange måtte vært prøvd for at sannsynligheten for å finne minst én skulle bli over 90 prosent?", svar: D`$\frac{\binom{45}{10}}{\binom{50}{10}}\approx 0,311$. Prøving: 17 gir $P(\text{ingen})\approx 0,112$, 18 gir $\approx 0,095$. Altså 18 enheter.` },
      { grad: 5, sp: UTEN + D`Vis at $\binom{M}{0}\binom{N-M}{n}+\binom{M}{1}\binom{N-M}{n-1}+\ldots+\binom{M}{n}\binom{N-M}{0}=\binom{N}{n}$ når $n\leq M$ og $n\leq N-M$. Hvorfor måtte det være slik?`, svar: D`Begge sider teller antall måter å velge $n$ av $N$ på. Venstre side deler dem etter hvor mange av de $M$ spesielle som er med. Det måtte være slik fordi sannsynlighetene i fordelingen skal ha summen 1.` }
    ] },
/* ---------------------------------------------------------------- 12D */
  { navn: "Hvilken modell?", ferd: ["m12-velg-fordeling"], km: "KM3136", antall: [1, 1, 1, 1, 1], inn: [
      D`De to modellene svarer på samme type spørsmål: Hvor mange treff blir det? Det som skiller dem, er ett ord. *Endrer* sannsynligheten seg underveis? Gjør den ikke det, er det binomisk. Gjør den det fordi du trekker uten å legge tilbake, er det hypergeometrisk.`,
      { tab: [["", "Binomisk", "Hypergeometrisk"], ["Trekning", "med tilbakelegging, eller gjentatte forsøk", "uten tilbakelegging"], ["Sannsynligheten", "lik hver gang", "endrer seg"], ["Du må vite", D`$n$ og $p$`, D`$N$, $M$ og $n$`], [D`$P(X=k)$`, D`$\binom{n}{k}p^k(1-p)^{n-k}$`, D`$\frac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}$`], [D`$E(X)$`, D`$n\cdot p$`, D`$n\cdot\frac{M}{N}$`]], t: "To modeller side om side" },
      { eks: "Åtte av tjue elever i en gruppe har søskenbarn i utlandet. Fem elever trekkes ut. Finn sannsynligheten for nøyaktig to med begge modellene.", navn: "Liten gruppe", los: [
        D`Hypergeometrisk (riktig): $\frac{\binom{8}{2}\binom{12}{3}}{\binom{20}{5}}=\frac{28\cdot 220}{15\,504}\approx 0,397$`,
        D`Binomisk med $p=\frac{8}{20}=0,4$: $\binom{5}{2}\cdot 0,4^2\cdot 0,6^3\approx 0,346$`,
        D`Forskjellen er merkbar. Her trekkes en firedel av gruppen, og hvert trekk forandrer det som er igjen.`] },
      { rad: [{ f: fordeling(rek(0, 5).map(k => [k, bin(5, .4, k), hyp(20, 8, 5, k)]), { b: 300, h: 210, tallOver: false, topp: .42 }), t: "5 av 20" }, { f: fordeling(rek(0, 5).map(k => [k, bin(5, .4, k), hyp(2000, 800, 5, k)]), { b: 300, h: 210, tallOver: false, topp: .42 }), t: "5 av 2000" }], t: "Binomisk (blå) og hypergeometrisk (oransje) når 40 prosent er av den spesielle typen. Til høyre er det ingen synlig forskjell." },
      D`Legg også merke til at den hypergeometriske fordelingen til venstre er smalere. Uten tilbakelegging retter trekningen seg litt opp selv: Har du trukket mange av den ene typen, er det færre igjen av den.

      Er mengden *stor* i forhold til utvalget, er forskjellen uten betydning. Å ta fem personer ut av 2000 endrer nesten ingenting. Som en tommelfingerregel kan du bruke binomisk modell når du trekker mindre enn omtrent en tjuedel av mengden.`,
      { regel: D`Trekker du uten tilbakelegging fra en mengde som er *stor i forhold til utvalget*, er

        $$P_{\text{hyp}}(X=k)\approx P_{\text{bin}}(X=k)\quad\text{med}\quad p=\frac{M}{N}$$`.replace("\\quad\\text{med}\\quad", "\\,\\,\\text{ med }\\,\\,"), navn: "Når forskjellen ikke betyr noe" },
      D`### Meningsmålinger
      Når et byrå spør 1000 personer om hva de vil stemme, spør de ingen to ganger. Strengt tatt er det hypergeometrisk. Men med millioner av velgere er binomisk godt nok, og da slipper man til og med å vite hvor mange velgere det er.

      Sett at 48 prosent av velgerne støtter et forslag, altså et mindretall. Sannsynligheten for at *flere enn halvparten* av de 1000 spurte likevel gjør det, er omtrent 10 prosent. Med bare 100 spurte er den 31 prosent. Selv om alt er gjort riktig, og alle svarer ærlig, vil altså noen målinger peke feil vei. Derfor oppgir byråene en feilmargin, og hvordan man regner ut den, lærer du i S2.`,
      { eks: "Biologer fanger 40 rever, merker dem og slipper dem fri. Senere fanger de 50, og åtte av dem er merket. Anslå hvor mange rever det er i området. Er modellen binomisk eller hypergeometrisk?", navn: "Å telle dem du ikke ser", los: [
        D`Åtte av 50 er 16 prosent. Er andelen merkede omtrent den samme i hele bestanden, er $\frac{40}{N}\approx\frac{8}{50}$, og $N\approx\frac{40\cdot 50}{8}=250$.`,
        D`Trekningen er uten tilbakelegging, så modellen er hypergeometrisk med $M=40$ og $n=50$. Nå er det $N$ som er ukjent.`,
        D`Vi kan spørre: For hvilken $N$ er det vi så, mest sannsynlig? $N=200$ gir $P(X=8)\approx 0,121$, $N=250$ gir $0,170$, og $N=300$ gir $0,142$.`,
        D`250 passer best, men 200 og 300 er også godt mulig. Metoden forutsetter at de merkede revene har blandet seg med de andre, og at de ikke er blitt mer på vakt.`] },
      { f: graf({ x: [0, 455], y: [0, .2], steg: 100, stegY: .05, h: 230, xnavn: "N", ynavn: "P(X = 8)", f: [{ f: x => { const N = Math.round(x); return N < 90 ? 0 : hyp(N, 40, 50, 8); }, fra: 90, til: 440, farge: "bla" }], punkt: [{ x: 250, y: hyp(250, 40, 50, 8), farge: "rod", navn: "250", dy: -10 }] }), t: "Hvor godt passer det vi så, med ulike bestander? Toppen ligger ved 250." },
      { feil: "Det står «trekkes tilfeldig», så det er hypergeometrisk.", rett: D`Spør heller: Fra *hvilken mengde*, og hvor stor er den? «Fem kunder trekkes tilfeldig, og 30 prosent av alle kunder er fornøyde» gir ingen mengde å telle i. Da er det binomisk. «Fem av de 20 kundene i butikken, der 6 er fornøyde» er hypergeometrisk.` },
      { tenk: D`Hvorfor kan man si at den binomiske modellen er den hypergeometriske med uendelig mange kuler?`, svar: D`Når $N$ og $M$ vokser og $\frac{M}{N}=p$ hele tiden, betyr det stadig mindre at noen få kuler er borte. Brøkene $\frac{M}{N}, \frac{M-1}{N-1}, \ldots$ nærmer seg alle $p$, og i grensen er sannsynligheten den samme hver gang. Det er en grenseverdi, som i kapittel 2.` }
    ], oppg: [
      { grad: 1, sp: "Binomisk, hypergeometrisk eller ingen av delene? a) 6 av 30 kort er jokere, og du trekker 4. b) 20 prosent av alle biler er røde, og du ser på de 12 neste. c) Du trekker kort til du får en joker.", svar: svar("Hypergeometrisk", "Binomisk (omtrent)", "Ingen av delene, for antall trekk er ikke bestemt") },
      { grad: 2, sp: MED + "I en gruppe på 10 liker 4 brettspill. Tre trekkes ut. Finn sannsynligheten for at nøyaktig to av dem gjør det. Hva blir svaret hvis gruppen er på 1000, og 400 liker brettspill?", svar: D`$\frac{\binom{4}{2}\binom{6}{1}}{\binom{10}{3}}=\frac{36}{120}=0,30$. I den store gruppen: omtrent $3\cdot 0,4^2\cdot 0,6=0,288$.` },
      { grad: 3, sp: MED + "Av 28 elever er 6 venstrehendte. Fire trekkes ut. Finn sannsynligheten for at ingen er venstrehendt, riktig og med binomisk tilnærming. Hvor mange prosentpoeng bommer tilnærmingen?", svar: D`Riktig: $\frac{\binom{22}{4}}{\binom{28}{4}}=\frac{7315}{20\,475}\approx 0,357$. Binomisk: $\left(\frac{22}{28}\right)^4\approx 0,381$. Feilen er 2,4 prosentpoeng.` },
      { grad: 4, sp: MED + "I en innsjø merkes 60 fisk. En uke senere fanges 80, og 12 er merket. Anslå bestanden. Hvordan påvirkes anslaget hvis merkene har falt av noen av fiskene?", svar: D`$N\approx\frac{60\cdot 80}{12}=400$. Har merker falt av, er det færre merkede enn 60 igjen, og 12 av 80 tyder på en mindre bestand. Anslaget 400 blir da for høyt.` },
      { grad: 5, sp: UTEN + D`Vis at $\frac{\binom{M}{1}\binom{N-M}{1}}{\binom{N}{2}}=2\cdot\frac{M}{N}\cdot\frac{N-M}{N-1}$. Hva nærmer uttrykket seg når $N$ blir stor og $\frac{M}{N}=p$?`, svar: D`$\frac{M(N-M)}{N(N-1)/2}=\frac{2M(N-M)}{N(N-1)}$. Når $N\to\infty$, går $\frac{N-M}{N-1}$ mot $1-p$, så uttrykket går mot $2p(1-p)=\binom{2}{1}p(1-p)$, den binomiske formelen.` }
    ] },
/* ---------------------------------------------------------------- 12E */
  { navn: "Test deg selv", km: "KM3136 KM3133", inn: [
      D`Du har nå tre måter å finne en sannsynlighet på: telle direkte, bruke den binomiske formelen eller bruke den hypergeometriske. Ingen av dem er vanskelig å regne med. Det som avgjør, er at du bruker et halvt minutt på å lese før du begynner. Tre spørsmål holder: Hva er $X$? Er antall forsøk bestemt? Endrer sannsynligheten seg underveis?`,
      { tab: [["Situasjon", "Modell", "Hvorfor"], ["8 av 60 lodd vinner, du kjøper 5", "hypergeometrisk", "loddene legges ikke tilbake"], ["En maskin svikter 1 av 50 dager, 30 dager", "binomisk", "samme sjanse hver dag"], ["Antall regnværsdager i en uke", "ingen av dem", "været i dag henger sammen med i går"], [D`Spørre 500 av $90\,000$ innbyggere`, "binomisk, omtrent", "utvalget er lite i forhold til byen"], ["Kaste til du får en ener", "ingen av dem", "antall kast er ikke bestemt"]], t: "Les først" },
      { eks: "En nyhetstjeneste vil snakke med minst én person som har opplevd id-tyveri. Anta at 10 prosent har det. Hvor mange tilfeldige personer må de spørre for å være minst 95 prosent sikre?", navn: "Hvor mange må vi spørre?", los: [
        D`La $X$ være antall av de $n$ spurte som har opplevd det. $X$ er omtrent binomisk med $p=0,1$.`,
        D`Kravet er $P(X\geq 1)=1-0,9^n\geq 0,95$, altså $0,9^n\leq 0,05$.`,
        D`Logaritmen fra kapittel 1: $n\cdot\ln(0,9)\leq\ln(0,05)$. Vi deler på $\ln(0,9)$, som er *negativ*, så ulikhetstegnet snur: $n\geq\frac{\ln(0,05)}{\ln(0,9)}\approx 28,4$.`,
        D`De må spørre minst 29. Kontroll: $1-0,9^{29}\approx 0,953$.`] },
      { f: graf({ x: [0, 53], y: [0, 1.1], steg: 10, stegY: .25, h: 230, xnavn: "n", ynavn: "P(minst én)", f: [], linje: [{ x1: 0, y1: .95, x2: 50, y2: .95, farge: "graa", stiplet: true }] }, M => rek(1, 50).map(i => `<circle cx="${n1(M.X(i))}" cy="${n1(M.Y(1 - .9 ** i))}" r="3.2" fill="${FARGE[i === 29 ? "rod" : "bla"]}"/>`).join("") + tx(M.X(30), M.Y(.84), "29 spurte: 0,953", { s: 14.5, f: "rod", a: "start" })), t: "Sannsynligheten for å finne minst én. Den stiplede linja er 0,95." },
      D`### Små og store tall
      Ta en mynt. Med ti kast er sannsynligheten for minst 80 prosent kron omtrent 5,5 prosent. Med hundre kast er den mindre enn én til en milliard. Andelen kron holder seg altså mye nærmere en halv når det er mange kast. Det er store talls lov en gang til.

      Det forklarer noe som ofte blir misforstått. De kommunene i landet som har høyest andel av en sjelden sykdom, er gjerne *små*. De som har lavest andel, er også små. Det betyr ikke at det både er farlig og sunt å bo på et lite sted. I små utvalg svinger andelene mer. Gjennomsnittskarakteren på en skole med tolv avgangselever sier av samme grunn mindre om skolen enn mange tror.

      ### Uflaks eller dårlig regnet?
      Spørsmålet «var det uflaks?» har alltid to deler. Først: Hvor sannsynlig var det som skjedde, hvis modellen er riktig? Så: Visste du det på forhånd, eller kunne du ha visst det? Er svaret på det siste ja, hjelper det lite å skylde på terningen. En risiko som er regnet ut og godtatt, er et valg. En risiko ingen har regnet på, er bare noe som skjer med deg.

      Ylva la lista tilbake i konvolutten. På utsiden skrev hun: «42 neste gang. Uflaks 5,7 %, dårlig regnet 34,7 %.» Kasim mente at tallene ikke kunne sammenlignes slik. Han hadde rett. Det ene er sannsynligheten for at det gikk *så* galt, det andre for at det gikk galt i det hele tatt, og det første er en del av det andre. Hun lot det stå likevel. Konvolutten var jo til henne selv.`
    ], oppg: [
      { grad: 1, sp: UTEN + "I en pose er det 6 sjokolader og 4 lakriser. Du tar to uten å se. Finn sannsynligheten for én av hvert slag.", svar: D`$\frac{6\cdot 4}{\binom{10}{2}}=\frac{24}{45}=\frac{8}{15}$` },
      { grad: 2, sp: UTEN + D`$X$ er binomisk med $n=3$ og $p=\frac{1}{3}$. Sett opp hele fordelingen, og kontroller at $E(X)=np$.`, svar: D`$\frac{8}{27}, \frac{12}{27}, \frac{6}{27}, \frac{1}{27}$ for $k=0, 1, 2, 3$. $E(X)=\frac{12+12+3}{27}=1$` },
      { grad: 3, sp: MED + "En butikk sender ut tilbud til tolv kunder. Erfaringen er at hver fjerde slår til. Finn sannsynligheten for at høyst én gjør det. Nevn én grunn til at modellen kan være gal.", svar: D`$0,75^{12}+12\cdot 0,25\cdot 0,75^{11}\approx 0,0317+0,1267=0,158$. Kundene kan snakke sammen, eller tilbudet kan være bedre enn før, så $p$ ikke er 0,25.` },
      { grad: 3, sp: MED + "En værtjeneste har sagt «70 prosent sjanse for opphold» ti ganger. Det ble opphold seks ganger. Er det grunn til mistro? Regn ut sannsynligheten for høyst seks.", svar: D`$P(X\leq 6)=1-P(X\geq 7)\approx 1-0,650=0,350$. Nei, det er helt vanlig. (Vi antar at dagene er uavhengige.)` },
      { grad: 4, sp: MED + "To lag er like gode, og i hver kamp vinner hvert lag med sannsynligheten 0,5. De spiller til ett lag har vunnet tre. Finn sannsynligheten for at det blir fem kamper.", svar: D`Det blir fem kamper når det står 2–2 etter fire: $\binom{4}{2}\cdot 0,5^4=\frac{6}{16}=0,375$` },
      { grad: 5, sp: UTEN + D`$X$ er binomisk med $n$ og $p$, der $0<p<1$. Vis at $\frac{P(X=k+1)}{P(X=k)}=\frac{n-k}{k+1}\cdot\frac{p}{1-p}$. Bruk dette til å vise at stolpene vokser så lenge $k+1<(n+1)p$. Hva sier det for quizen med $n=44$ og $p=0,9$?`, svar: D`$\frac{\binom{n}{k+1}}{\binom{n}{k}}=\frac{n-k}{k+1}$, og potensene gir $\frac{p}{1-p}$. Forholdet er over 1 når $(n-k)p>(k+1)(1-p)$, altså $np-kp>k+1-kp-p$, som gir $(n+1)p>k+1$. For quizen er $45\cdot 0,9=40,5$, så stolpene vokser til $k=40$, som er det mest sannsynlige.` }
    ] }
  ],
  sam: [
    D`Binomisk: $n$ uavhengige forsøk med samme $p$. $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ og $E(X)=np$.`,
    D`Hypergeometrisk: $n$ trekkes uten tilbakelegging fra $N$, der $M$ er spesielle. $P(X=k)=\frac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}$ og $E(X)=n\cdot\frac{M}{N}$.`,
    "Er mengden stor i forhold til utvalget, gir de to nesten samme svar.",
    D`$P(X\geq k)=1-P(X\leq k-1)$. «Minst én» er $1-P(X=0)$.`,
    "Si alltid hva som er antatt. Er delforsøkene avhengige, blir både svært høye og svært lave tall vanligere enn modellen sier."
  ],
  samf: F.svg(460, 214, `<rect x="120" y="4" width="220" height="40" rx="6" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(230, 30, "Er antall forsøk bestemt?", { s: 15.5 }) + F.linje(340, 24, 392, 60, { b: 2.2, pil: true }) + tx(384, 34, "nei", { s: 14.5 }) + `<rect x="350" y="64" width="106" height="44" rx="6" fill="${FARGE.graa}" fill-opacity=".16" stroke="${FARGE.graa}" stroke-width="2"/>` + F.tx(403, 91, "Ingen av dem", { s: 14 }) + F.linje(200, 44, 170, 68, { b: 2.2, pil: true }) + tx(202, 62, "ja", { s: 14.5 }) + `<rect x="30" y="72" width="270" height="40" rx="6" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(165, 98, "Endrer sjansen seg underveis?", { s: 15.5 }) + F.linje(110, 112, 100, 142, { b: 2.2, pil: true }) + tx(86, 132, "nei", { s: 14.5 }) + F.linje(240, 112, 300, 142, { b: 2.2, pil: true }) + F.tx(290, 127, "ja, uten tilbakelegging", { s: 13.5, v: 600, a: "start" }) + `<rect x="6" y="146" width="190" height="62" rx="6" fill="${FARGE.bla}" fill-opacity=".17" stroke="${FARGE.bla}" stroke-width="2.2"/><rect x="226" y="146" width="228" height="62" rx="6" fill="${FARGE.oransje}" fill-opacity=".17" stroke="${FARGE.oransje}" stroke-width="2.2"/>` + F.tx(101, 172, "Binomisk", { s: 17 }) + F.tx(101, 195, "n og p", { s: 15, v: 600 }) + F.tx(340, 172, "Hypergeometrisk", { s: 17 }) + F.tx(340, 195, "N, M og n", { s: 15, v: 600 }), { alt: "Valg mellom binomisk og hypergeometrisk", maks: 530 })
}
])];
}
