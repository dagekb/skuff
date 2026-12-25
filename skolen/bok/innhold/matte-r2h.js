/* Matte R2, kapittel 8: Vektorer i rommet. Hode og hjelpere står i matte-r2.js. */
{
const { D, tx, n1, abc, svar, kode, graf, rom, kryss, pluss, UTEN, MED } = BOKER["matte-r2"].hj;
const plate = (p, u, v, a = 1, b = 1) => [[-a, -b], [a, -b], [a, b], [-a, b]].map(([s, t]) => pluss(pluss(p, u, s), v, t));
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 8 */
{ navn: "Vektorer i rommet", laer: [
    "Regne med punkter og vektorer i tre dimensjoner",
    "Bruke vektorproduktet til å finne normaler, arealer og volumer, og bevise formlene",
    "Beskrive linjer, plan og kuler med likninger",
    "Avgjøre om to linjer møtes, er parallelle eller vindskeive",
    "Finne avstander og vinkler mellom punkter, linjer og plan"],
  inn: [
    D`I planet er det lett å treffe. To linjer som ikke er parallelle, møtes alltid. I rommet er det nesten umulig. Ta to blyanter, hold dem hver sin vei og prøv å få dem til å berøre hverandre med lukkede øyne. De går over eller under hverandre nesten hver gang.

    Det er situasjonen under Boknafjorden. To arbeidslag driver hvert sitt tunnelløp mot hverandre, og hvert løp er en retning i rommet, ikke på et kart. Bommer de sideveis, er det galt. Bommer de i høyden, er det like galt.`,
    { f: graf({ x: [-3, 13], y: [-9, 14], steg: 2, stegY: 4, b: 330, h: 380, tallvis: true, xnavn: "øst", ynavn: "nord", punkt: [{ x: 0, y: 0, farge: "rod" }, { x: 10.524, y: -6.672, farge: "rod" }, { x: 1.398, y: 11.833, farge: "rod" }], linje: [{ x1: 0, y1: 0, x2: 10.524, y2: -6.672, farge: "bla" }, { x1: 0, y1: 0, x2: 1.398, y2: 11.833, farge: "bla" }] }, M => tx(M.X(.4), M.Y(1), "Krågøy", { s: 16, a: "start" }) + tx(M.X(10.5), M.Y(-6.67) + 24, "Harestad", { s: 16 }) + tx(M.X(1.9), M.Y(11.8) + 5, "Arsvågen", { s: 16, a: "start" })), t: D`Tre steder nær tunnelen, i kilometer øst og nord for Krågøy på Kvitsøy. Koordinater fra Kartverkets stedsnavn. Linjene er rette streker på kartet, ikke tunnelen, som svinger.` },
    D`Alt du kan om vektorer fra R1, gjelder fortsatt. Vi legger til én koordinat, og med den kommer det ett nytt regnestykke som ikke finnes i planet: vektorproduktet.`
  ],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Tre koordinater og et nytt produkt", ferd: ["m13-romvektorer", "m13-vektorprodukt"], antall: [2, 1, 1, 2, 1], inn: [
      D`Vi setter en tredje akse vinkelrett på de to andre. Aksene skal danne et *høyrehåndssystem*: Pek med tommelen på høyre hånd langs $x$, pekefingeren langs $y$, og bøy langfingeren. Den peker langs $z$. Et punkt har tre koordinater, og en vektor $\vec{a}=[a_1, a_2, a_3]$ forteller hvor langt vi skal gå i hver retning.`,
      { f: rom({ x: [0, 3], y: [0, 4], z: [0, 3], k: 44, p: { P: [2, 3, 2, { hj: true, navn: "P(2, 3, 2)" }] }, v: [[[0, 0, 0], [2, 3, 2], "p", { midt: .6 }]] }), t: D`Punktet $P=(2, 3, 2)$ og vektoren $\vec{p}=\vec{OP}$. De stiplede linjene viser veien langs aksene. I alle figurene peker $x$-aksen skrått ut mot deg.` },
      D`Å legge sammen, trekke fra og gange med et tall gjøres koordinat for koordinat, som før. Lengden følger av Pytagoras brukt to ganger: Diagonalen i bunnen er $\sqrt{a_1^2+a_2^2}$, og sammen med høyden $a_3$ danner den en ny rettvinklet trekant. Hypotenusen i den er **romdiagonalen** i den boksen de tre koordinatene bestemmer.`,
      { regel: D`For $\vec{a}=[a_1, a_2, a_3]$ og $\vec{b}=[b_1, b_2, b_3]$ er

        $$|\vec{a}|=\sqrt{a_1^2+a_2^2+a_3^2}$$

        $$\vec{a}\cdot\vec{b}=a_1b_1+a_2b_2+a_3b_3=|\vec{a}||\vec{b}|\cos(\alpha)$$

        der $\alpha$ er vinkelen mellom dem. Er ingen av dem nullvektoren, gjelder $\vec{a}\perp\vec{b}\Leftrightarrow\vec{a}\cdot\vec{b}=0$.`, navn: "Lengde og skalarprodukt" },
      D`Hvorfor er de to uttrykkene for skalarproduktet like, også i rommet? Fordi to vektorer fra samme punkt alltid ligger i et felles plan. I det planet gjelder cosinussetningen for trekanten med sidene $\vec{a}$, $\vec{b}$ og $\vec{b}-\vec{a}$, akkurat som i beviset fra R1.`,
      D`Vektoren mellom to punkter finner du ved å trekke startpunktet fra endepunktet: $\vec{AB}=[x_2-x_1, y_2-y_1, z_2-z_1]$. Lengden av den er avstanden mellom punktene. To vektorer er **parallelle** når den ene er et tall ganger den andre, og da må det samme tallet passe i *alle tre* koordinatene. $[2, -1, 2]$ og $[6, -3, 6]$ er parallelle. $[2, -1, 2]$ og $[6, -3, 5]$ er det ikke, selv om de to første koordinatene lurer deg.

      Slik undersøker vi også om tre punkter ligger på samme linje: $A$, $B$ og $C$ gjør det akkurat når $\vec{AB}$ og $\vec{AC}$ er parallelle.`,
      { eks: D`Bruk kartet først i kapitlet. Hvor langt er det i luftlinje fra Krågøy til Harestad og til Arsvågen, og hvor stor er vinkelen mellom retningene?`, navn: "Med ekte koordinater", los: [
        D`Fra kartet: $\vec{a}=[10,524; -6,672; 0]$ og $\vec{b}=[1,398; 11,833; 0]$, i kilometer. Høyden setter vi til null.`,
        D`$|\vec{a}|\approx 12,46$ og $|\vec{b}|\approx 11,92$. Til sammen er det 24,4 kilometer. Tunnelen er 26,7, for den svinger, og den begynner og slutter ikke akkurat i disse punktene.`,
        D`$\vec{a}\cdot\vec{b}\approx 14,71-78,95=-64,24$, og $\cos(\alpha)\approx\frac{-64,24}{12,46\cdot 11,92}\approx -0,433$.`,
        D`$\alpha\approx 116°$. En rett tunnel fra Harestad til Arsvågen ville vært 20,6 kilometer, men den måtte gått utenom Kvitsøy.`] },
      D`### Vektorproduktet
      Gitt to vektorer i rommet som ikke er parallelle. Finnes det en vektor som står vinkelrett på begge? Ja, rett ut av planet de ligger i. I planet finnes det ingen slik, for der er det ikke plass til en tredje retning.

      Vi kunne funnet den ved å løse likninger. Kall den $\vec{n}=[x, y, z]$. Da må $\vec{a}\cdot\vec{n}=0$ og $\vec{b}\cdot\vec{n}=0$. Det er to likninger med tre ukjente, så det finnes uendelig mange løsninger: Alle er parallelle, og vi kan velge lengden selv. Løser vi med bokstaver og velger lengden slik at alle brøkene forsvinner, får vi svaret under.`,
      { regel: D`**Vektorproduktet** av $\vec{a}=[a_1, a_2, a_3]$ og $\vec{b}=[b_1, b_2, b_3]$ er

        $$\vec{a}\times\vec{b}=[a_2b_3-a_3b_2; a_3b_1-a_1b_3; a_1b_2-a_2b_1]$$

        - Det står vinkelrett på både $\vec{a}$ og $\vec{b}$.
        - Retningen følger høyrehåndsregelen: Krum fingrene fra $\vec{a}$ mot $\vec{b}$, så peker tommelen langs $\vec{a}\times\vec{b}$.
        - Lengden er $|\vec{a}||\vec{b}|\sin(\alpha)$, og det er arealet av parallellogrammet de spenner ut.`, navn: "Vektorprodukt" },
      { f: rom({ x: [0, 4], y: [0, 5], z: [0, 3], k: 40, v: [[[0, 0, 0], [3, 1, 0], "a", { ved: -1 }], [[0, 0, 0], [.6, 3.6, .4], "b", { f: "oransje", ved: -1 }], [[0, 0, 0], kryss([3, 1, 0], [.6, 3.6, .4]).map(c => c / 3.9), "a × b", { f: "rod", tekst: true, midt: .92 }]], flate: [[[[0, 0, 0], [3, 1, 0], [3.6, 4.6, .4], [.6, 3.6, .4]], "gul", .5]], tallvis: false }), t: D`$\vec{a}\times\vec{b}$ står vinkelrett på det gule parallellogrammet. På figuren er den tegnet kortere enn den er.` },
      D`Slik husker du regnestykket: Dekk til den koordinaten du skal finne, og gang de fire andre i kryss. For den midterste må du gå i motsatt rekkefølge, eller tenke at koordinatene går i ring: 2–3, 3–1, 1–2.`,
      { eks: D`Vis at $\vec{a}\times\vec{b}$ står vinkelrett på $\vec{a}$, og at lengden er $|\vec{a}||\vec{b}|\sin(\alpha)$.`, navn: "Bevis", los: [
        D`Regn ut $\vec{a}\cdot(\vec{a}\times\vec{b})=a_1(a_2b_3-a_3b_2)+a_2(a_3b_1-a_1b_3)+a_3(a_1b_2-a_2b_1)$.`,
        D`Gang ut. Hvert av produktene $a_1a_2b_3$, $a_1a_3b_2$ og $a_2a_3b_1$ kommer én gang med pluss og én gang med minus. Summen er 0. For $\vec{b}$ går det på samme måte.`,
        D`Lengden: Ganger vi ut, viser det seg at $|\vec{a}\times\vec{b}|^2+(\vec{a}\cdot\vec{b})^2=|\vec{a}|^2|\vec{b}|^2$. På begge sider står alle de ni produktene $a_i^2b_j^2$, og på venstre side opphever de andre leddene hverandre.`,
        D`Altså er $|\vec{a}\times\vec{b}|^2=|\vec{a}|^2|\vec{b}|^2-|\vec{a}|^2|\vec{b}|^2\cos^2(\alpha)=|\vec{a}|^2|\vec{b}|^2\sin^2(\alpha)$.`,
        D`Vinkelen er mellom 0 og $\pi$, så $\sin(\alpha)\geq 0$, og vi kan trekke ut roten. Parallellogrammet har grunnlinje $|\vec{a}|$ og høyde $|\vec{b}|\sin(\alpha)$, så det er arealet.`] },
      D`### Regneregler, og en som mangler
      Prøver vi med tall, ser vi fort at $\vec{b}\times\vec{a}=-(\vec{a}\times\vec{b})$. Rekkefølgen betyr noe. Videre er $\vec{a}\times\vec{a}=\vec{0}$, for vinkelen er null, og generelt er $\vec{a}\times\vec{b}=\vec{0}$ akkurat når vektorene er parallelle (eller en av dem er nullvektoren). Vi kan gange ut parenteser: $\vec{a}\times(\vec{b}+\vec{c})=\vec{a}\times\vec{b}+\vec{a}\times\vec{c}$.

      Men kan vi flytte parentesene, slik at $(\vec{a}\times\vec{b})\times\vec{c}$ er det samme som $\vec{a}\times(\vec{b}\times\vec{c})$? Vi lar et program prøve alle vektorer der koordinatene er $-1$, 0 eller 1.`,
      { f: kode(["def kryss(a, b):", "    return [a[1]*b[2] - a[2]*b[1],", "            a[2]*b[0] - a[0]*b[2],", "            a[0]*b[1] - a[1]*b[0]]", "", "tall = [-1, 0, 1]", "alle = [[x, y, z] for x in tall for y in tall for z in tall]", "like = 0", "ulike = 0", "for a in alle:", "    for b in alle:", "        for c in alle:", "            if kryss(kryss(a, b), c) == kryss(a, kryss(b, c)):", "                like = like + 1", "            else:", "                ulike = ulike + 1", "print(like, ulike)"], { ut: ["4515 15168"] }), t: "Et program som leter etter moteksempler." },
      D`Regelen gjelder ikke. Mer enn tre av fire forsøk er moteksempler, og ett hadde vært nok. Hadde alle 19 683 vært like, ville vi *ikke* hatt et bevis, bare en god grunn til å lete etter et. Det er forskjellen fra kapittel 2 i praksis.

      Skalarproduktet har ikke dette problemet, av en enkel grunn. $\vec{a}\cdot\vec{b}$ er et *tall*, så $(\vec{a}\cdot\vec{b})\cdot\vec{c}$ er ikke noe skalarprodukt i det hele tatt. Hold styr på hva slags størrelse du har. Et vektorprodukt gir en vektor, og kan bare komme etter to vektorer. Uttrykket $(\vec{a}\times\vec{b})\cdot\vec{c}$ har mening og er et tall. Uttrykket $(\vec{a}\cdot\vec{b})\times\vec{c}$ har ingen mening, og ser du det i en utregning, er noe galt.

      ### Areal og volum
      En trekant er halvparten av et parallellogram. Et **parallellepiped** er en skjev boks der alle sidene er parallellogrammer. Er den spent ut av $\vec{a}$, $\vec{b}$ og $\vec{c}$, er grunnflaten $|\vec{a}\times\vec{b}|$. Høyden er det $\vec{c}$ stikker opp langs normalen, altså $|\vec{c}||\cos(\theta)|$, der $\theta$ er vinkelen mellom $\vec{c}$ og $\vec{a}\times\vec{b}$. Ganger vi dem, står skalarproduktet der. Et **tetraeder** har halve grunnflaten, og en pyramide har en tredel av volumet til et prisme med samme grunnflate og høyde. Det blir en sjettedel til sammen.`,
      { regel: D`- Trekant: $T=\frac{1}{2}|\vec{a}\times\vec{b}|$
        - Parallellepiped: $V=|(\vec{a}\times\vec{b})\cdot\vec{c}|$
        - Tetraeder: $V=\frac{1}{6}|(\vec{a}\times\vec{b})\cdot\vec{c}|$`, navn: "Areal og volum" },
      { eks: D`Punktene $A=(1, 0, 1)$, $B=(3, 1, 0)$, $C=(2, 3, 1)$ og $D=(2, 1, 4)$ er gitt. Finn arealet av trekant $ABC$ og volumet av tetraederet $ABCD$.`, navn: "Fire punkter", los: [
        D`$\vec{AB}=[2, 1, -1]$, $\vec{AC}=[1, 3, 0]$ og $\vec{AD}=[1, 1, 3]$`,
        D`Koordinatene i $\vec{AB}\times\vec{AC}$ er $1\cdot 0-(-1)\cdot 3=3$, $\ -1\cdot 1-2\cdot 0=-1$ og $2\cdot 3-1\cdot 1=5$. Vektorproduktet er $[3, -1, 5]$.`,
        D`Kontroll: $[3, -1, 5]\cdot[2, 1, -1]=6-1-5=0$ og $[3, -1, 5]\cdot[1, 3, 0]=3-3=0$. Bra.`,
        D`Arealet er $\frac{1}{2}\sqrt{9+1+25}=\frac{\sqrt{35}}{2}\approx 2,96$.`,
        D`$[3, -1, 5]\cdot[1, 1, 3]=17$, så volumet er $\frac{17}{6}\approx 2,83$.`] },
      { feil: D`$[2, 1, -1]\times[1, 3, 0]=[3, 1, 5]$`, rett: D`Den midterste er regnet i feil rekkefølge. Kontrollen med skalarproduktet avslører det på fem sekunder: $[3, 1, 5]\cdot[2, 1, -1]=2$, ikke 0. Ta den kontrollen hver eneste gang.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Ligger $A=(1, 2, 0)$, $B=(3, 1, 2)$ og $C=(7, -1, 6)$ på samme linje?`, svar: D`$\vec{AB}=[2, -1, 2]$ og $\vec{AC}=[6, -3, 6]=3\vec{AB}$. Ja.` },
      { grad: 2, sp: UTEN + D`Regn ut $[1, 2, 0]\times[0, 1, 3]$, og kontroller svaret.`, svar: D`Koordinatene er $2\cdot 3-0\cdot 1$, $0\cdot 0-1\cdot 3$ og $1\cdot 1-2\cdot 0$, så svaret er $[6, -3, 1]$. Kontroll: $6-6+0=0$ og $0-3+3=0$.` },
      { grad: 2, sp: UTEN + D`Finn arealet av trekanten med hjørner i $(2, 0, 0)$, $(0, 2, 0)$ og $(0, 0, 1)$.`, svar: D`To sider er $[-2, 2, 0]$ og $[-2, 0, 1]$, og vektorproduktet er $[2, 2, 4]$. Arealet er $\frac{1}{2}\sqrt{4+4+16}=\sqrt{6}$.` },
      { grad: 3, sp: UTEN + D`For hvilke $t$ står $[t, 2, -1]$ og $[t, t, 3]$ vinkelrett på hverandre?`, svar: D`$t^2+2t-3=0$ gir $t=1$ eller $t=-3$.` },
      { grad: 4, sp: D`I et metanmolekyl sitter karbonatomet i sentrum av en terning og fire hydrogenatomer i annethvert hjørne. Legg karbon i origo, og velg hydrogen i $(1, 1, 1)$, $(-1, -1, 1)$, $(-1, 1, -1)$ og $(1, -1, -1)$. Finn vinkelen mellom to bindinger.`, svar: D`$\cos(\alpha)=\frac{-1-1+1}{\sqrt{3}\cdot\sqrt{3}}=-\frac{1}{3}$, så $\alpha\approx 109,5°$. Alle parene gir det samme, og det er vinkelen som står i kjemibøkene.` },
      { grad: 4, sp: UTEN + D`Vis at $|\vec{a}\times\vec{b}|=|\vec{a}\cdot\vec{b}|$ bare når vinkelen mellom vektorene er 45° eller 135° (ingen av dem er nullvektoren).`, svar: D`$|\vec{a}||\vec{b}|\sin(\alpha)=|\vec{a}||\vec{b}||\cos(\alpha)|$ gir $\sin(\alpha)=|\cos(\alpha)|$. $\cos(\alpha)=0$ er ikke mulig, for da er sinus 1. Del: $|\tan(\alpha)|=1$, og $\alpha\in[0°, 180°]$ gir 45° eller 135°.` },
      { grad: 5, sp: D`Et program regner ut $(\vec{a}\times\vec{b})\cdot\vec{c}$ og får $-12$. Hva sier fortegnet? Hva betyr det om svaret er 0? Lag en regel for når fire punkter ligger i samme plan.`, svar: D`Volumet er 12. Minus betyr at $\vec{c}$ peker til motsatt side av $\vec{a}\times\vec{b}$, altså at de tre danner et venstrehåndssystem. Er svaret 0, ligger de tre vektorene i samme plan (eller to er parallelle). Regel: $A$, $B$, $C$ og $D$ ligger i samme plan akkurat når $(\vec{AB}\times\vec{AC})\cdot\vec{AD}=0$.` }
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Linjer og plan", ferd: ["m13-linjer", "m13-plan"], antall: [1, 2, 2, 1, 1], inn: [
      D`Ei linje i planet kan skrives med ett stigningstall. I rommet finnes det ikke noe slikt, for linja kan stige, svinge av og gå innover på en gang. Vi beskriver den i stedet som en bevegelse: Start i et punkt, og gå i en fast retning.`,
      { regel: D`Linja gjennom $P_0=(x_0, y_0, z_0)$ med retningsvektor $\vec{r}=[a, b, c]\neq\vec{0}$ har **parameterframstillingen**

        $$\cases{x=x_0+at\\y=y_0+bt\\z=z_0+ct}$$

        Hver verdi av $t$ gir ett punkt på linja, og alle punktene kommer med.`, navn: "Linje i rommet" },
      D`Samme linje har mange framstillinger. Du kan starte i et annet punkt eller bruke en annen parallell vektor. Derfor kan du ikke avgjøre om to linjer er like ved bare å sammenligne tallene. Sjekk først om retningsvektorene er parallelle, og så om et punkt på den ene ligger på den andre.

      Parameteren kan gjerne være tid. Da er $\vec{r}$ farten, og punktet flytter seg $|\vec{r}|$ lengdeenheter for hver tidsenhet. Men linja som *mengde av punkter* er den samme enten noen går den fort, sakte eller baklengs. Det skillet blir viktig når to linjer møtes.

      ### Møtes de?
      To linjer i rommet kan være parallelle, de kan skjære hverandre, eller de kan passere uten å møtes. Det siste kalles **vindskeive** linjer. To linjer som møtes eller er parallelle, ligger alltid i et felles plan. To vindskeive gjør det aldri, og det er en presis måte å si det på. For å finne ut av det må hver linje ha *sin egen* parameter. Da får vi tre likninger med to ukjente, og det er en for mye. Vi løser to av dem, og den tredje avgjør.`,
      { eks: D`Undersøk om linjene møtes.

        $$l:\cases{x=1+2s\\y=2-s\\z=s}\qquad m:\cases{x=4+t\\y=3-3t\\z=2t}$$`, navn: "To ukjente, tre likninger", los: [
        D`Retningsvektorene er $[2, -1, 1]$ og $[1, -3, 2]$. Ingen av dem er et tall ganger den andre, så linjene er ikke parallelle.`,
        D`$z$: $s=2t$. Satt inn i $x$: $1+4t=4+t$, så $t=1$ og $s=2$.`,
        D`Nå prøven i den tredje likningen, $y$: $2-2=0$ og $3-3=0$. Det stemmer.`,
        D`De møtes i $(5, 0, 2)$. Hadde $m$ startet i $z=1$ i stedet for $z=0$, ville $x$ og $z$ gitt $t=\frac{1}{3}$ og $s=\frac{5}{3}$, og $y$ hadde ikke stemt. Da er linjene vindskeive.`] },
      { eks: D`To arbeidslag driver mot hverandre. (Tallene er funnet på.) Koordinatene er i meter: $x$ framover, $y$ til siden og $z$ opp. Lag A står i origo og driver langs $[1000; 0; -50]$. Lag B står i $(1000; 0,3; -49,95)$ og driver langs $[-1000; -0,1; 50]$. Hvor langt fra hverandre er de når de skal møtes i $x=600$?`, navn: "Et møte i fjellet", los: [
        D`Lag A er i $x=600$ når $s=0,6$: punktet $(600; 0; -30)$.`,
        D`Lag B: $1000-1000t=600$ gir $t=0,4$ og punktet $(600; 0,26; -29,95)$.`,
        D`Forskjellen er $[0; 0,26; 0,05]$, og avstanden er $\sqrt{0,26^2+0,05^2}\approx 0,26$ meter.`,
        D`Legg merke til hvor feilen kommer fra: 0,30 meter var galt ved start, og feil retning rettet *tilfeldigvis* opp 0,04.`] },
      D`I et slikt regnestykke kjenner vi begge linjene nøyaktig. I fjellet gjør ingen det. Hvert lag vet bare det de har målt fra sin egen side.

      ### Plan
      Ei linje er bestemt av en retning den *har*. Et plan er enklere å bestemme med en retning det *ikke* har. Velg et punkt $P_0$ i planet og en **normalvektor** $\vec{n}$ som står vinkelrett på det. Et punkt $P$ ligger i planet akkurat når $\vec{P_0P}$ står vinkelrett på $\vec{n}$, altså når $\vec{n}\cdot\vec{P_0P}=0$.`,
      { regel: D`Planet gjennom $P_0=(x_0, y_0, z_0)$ med normalvektor $\vec{n}=[a, b, c]\neq\vec{0}$ har likningen

        $$a(x-x_0)+b(y-y_0)+c(z-z_0)=0$$

        Ganger vi ut, får vi $ax+by+cz+d=0$. Tallene foran $x$, $y$ og $z$ er alltid en normalvektor.`, navn: "Plan" },
      { f: rom({ x: [0, 4], y: [0, 5], z: [0, 4], k: 38, tallvis: false, flate: [[plate([2, 2.5, 1.6], [1.5, 0, -.5], [0, 1.8, -.45]), "bla", .3]], v: [[[2, 2.5, 1.6], pluss([2, 2.5, 1.6], [.333, .25, 1].map(c => c * 1.9)), "n", { f: "rod", midt: .8 }], [[2, 2.5, 1.6], pluss(pluss([2, 2.5, 1.6], [1.5, 0, -.5], .35), [0, 1.8, -.45], .75), "", { f: "gronn" }]], p: { P0: [2, 2.5, 1.6, { navn: "P₀", dx: -10, dy: 16 }], P: [...pluss(pluss([2, 2.5, 1.6], [1.5, 0, -.5], .35), [0, 1.8, -.45], .75), { dx: 10, dy: 6 }] } }), t: D`Vektoren fra $P_0$ til et punkt $P$ i planet står vinkelrett på $\vec{n}$, uansett hvor i planet $P$ er.` },
      D`Er planet gitt med tre punkter som ikke ligger på linje, er $\vec{AB}\times\vec{AC}$ en normalvektor. For trekanten $ABC$ i forrige delkapittel var den $[3, -1, 5]$, og $A=(1, 0, 1)$ gir $3(x-1)-y+5(z-1)=0$, altså $3x-y+5z-8=0$. Sett inn $B$ og $C$ og kontroller: $9-1+0-8=0$ og $6-3+5-8=0$.

      Hvorfor holder det med *én* likning for et plan når ei linje trenger tre? De tre likningene for linja har en ekstra ukjent, parameteren $t$. Bruker vi den ene til å bli kvitt $t$, er det to igjen. Et punkt i rommet kan flyttes i tre retninger, og hver likning uten parameter tar bort én. Med én likning igjen er det to retninger å bevege seg i, og det er et plan. Med to plan på en gang, altså to likninger, er det bare én retning igjen: skjæringslinja mellom planene. Med tre plan sitter vi som regel fast i ett punkt.

      Skjæringslinja mellom to plan ligger i begge. Da står den vinkelrett på *begge* normalvektorene, og $\vec{n}_1\times\vec{n}_2$ er en retningsvektor for den. Et punkt på linja finner du ved å velge én koordinat selv, for eksempel $z=0$, og løse resten.

      ### Vinkler
      To plan heller mot hverandre like mye som normalvektorene gjør. For ei linje og et plan må vi tenke oss om. Skalarproduktet gir vinkelen mellom linja og *normalen*. Vinkelen til planet er det som mangler på 90°. Siden $\cos(90°-v)=\sin(v)$, kan vi ta snarveien

      $$\sin(v)=\frac{|\vec{r}\cdot\vec{n}|}{|\vec{r}||\vec{n}|}$$

      Absoluttverdien sørger for at vi får den minste av de to vinklene.

      For å finne *hvor* linja treffer planet, setter vi uttrykkene for $x$, $y$ og $z$ inn i likningen for planet. Da står det igjen én likning med $t$ som ukjent. Får du ingen løsning, er linja parallell med planet, og $\vec{r}\cdot\vec{n}=0$.

      De to vinkelreglene er lette å blande. Skriv derfor først hvilke to vektorer du regner med. Er begge normalvektorer, eller er begge retningsvektorer, er det cosinus. Er det én av hvert slag, er det sinus.`,
      { eks: D`Sonderboring har truffet en svak sone i fjellet i $A=(200, 0, -300)$, $B=(220, 100, -300)$ og $C=(210, 0, -340)$. (Meter, og funnet på.) Vi regner sonen som et plan. Et tunnelløp starter i $(0, 0, -320)$ og går langs $[1; 0; -0,05]$. Hvor og i hvilken vinkel treffer det sonen?`, navn: "Når kommer det dårlige fjellet?", los: [
        D`$\vec{AB}\times\vec{AC}=[20, 100, 0]\times[10, 0, -40]=[-4000, 800, -1000]$. Vi bruker den parallelle $\vec{n}=[20, -4, 5]$.`,
        D`Planet: $20(x-200)-4y+5(z+300)=0$, altså $20x-4y+5z=2500$.`,
        D`Linja er $x=t$, $y=0$ og $z=-320-0,05t$. Satt inn: $20t-1600-0,25t=2500$, så $t=\frac{4100}{19,75}\approx 207,6$.`,
        D`Løpet treffer etter omtrent 208 meter, i $(208; 0; -330)$.`,
        D`$|\vec{n}|=\sqrt{400+16+25}=21$, og $\sin(v)=\frac{19,75}{1,00125\cdot 21}\approx 0,939$. Vinkelen er omtrent 70°. Jo nærmere 90°, jo kortere vei gjennom det dårlige fjellet.`] },
      { feil: D`$l:\ x=1+2t,\ y=2-t,\ z=t$ og $m:\ x=4+t,\ y=3-3t,\ z=2t$. Likningen $t=2t$ gir $t=0$, og det passer ikke i $x$. Linjene møtes ikke.`, rett: D`Med samme $t$ i begge spør du om to *punkter i bevegelse* er på samme sted *samtidig*. Linjene krysser likevel hverandre i $(5, 0, 2)$, men punktene passerer det til forskjellig tid. Bruk $s$ og $t$.` },
      { feil: D`Vinkelen mellom retningsvektoren og normalvektoren er 20°, så linja danner 20° med planet.`, rett: D`Den danner 70° med planet. Tenk på en flaggstang: Den er parallell med normalen til bakken, og vinkelen med bakken er 90°, ikke 0°.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Lag en parameterframstilling for linja gjennom $(1, 4, 2)$ og $(3, 3, 5)$. Ligger $(7, 1, 11)$ på linja?`, svar: D`$x=1+2t$, $y=4-t$, $z=2+3t$. $t=3$ gir $(7, 1, 11)$, så ja.` },
      { grad: 2, sp: UTEN + D`Finn likningen for planet gjennom $(2, 1, -1)$ med normalvektor $[1, -3, 2]$. Hvor skjærer planet $z$-aksen?`, svar: D`$1(x-2)-3(y-1)$ $+2(z+1)=0$, altså $x-3y+2z+3=0$. Med $x=y=0$ er $z=-\frac{3}{2}$.` },
      { grad: 3, sp: UTEN + D`Vis at linjene er vindskeive.

        $$l:\cases{x=1+s\\y=2\\z=s}\qquad m:\cases{x=3\\y=t\\z=1+t}$$`, svar: D`$[1, 0, 1]$ og $[0, 1, 1]$ er ikke parallelle. $x$ gir $s=2$, $y$ gir $t=2$. Da er $z=2$ på den ene og $z=3$ på den andre. De møtes ikke.` },
      { grad: 3, sp: MED + D`Finn vinkelen mellom planene $x+2y+2z=5$ og $2x-y+2z=1$.`, svar: D`$\cos(v)=\frac{|2-2+4|}{3\cdot 3}=\frac{4}{9}$, så $v\approx 63,6°$.` },
      { grad: 4, sp: D`Linja $l$ har retningsvektor $\vec{r}$, og planet $\alpha$ har normalvektor $\vec{n}$ med $\vec{r}\cdot\vec{n}=0$. Hvilke muligheter finnes for hvordan $l$ ligger i forhold til $\alpha$, og hvordan avgjør du hvilken det er? Hva skjer i likningen for $t$?`, svar: D`Linja er parallell med planet, eller den ligger i det. Sett inn ett punkt på linja i planlikningen for å avgjøre det. I likningen faller $t$ bort. Står det igjen noe usant, som $3=0$, er det ingen skjæring. Står det $0=0$, er alle punktene med.` },
      { grad: 4, sp: UTEN + D`Finn en parameterframstilling for skjæringslinja mellom planene $x+y+z=6$ og $x-y+2z=3$.`, svar: D`Retningen står vinkelrett på begge normalene, så vi bruker vektorproduktet av dem: $[3, -1, -2]$. Et felles punkt med $z=0$: $x+y=6$ og $x-y=3$ gir $x=4,5$ og $y=1,5$. $x=4,5+3t$, $y=1,5-t$, $z=-2t$.` },
      { grad: 5, sp: D`Kasper påstår: «Tre plan har alltid nøyaktig ett felles punkt.» Finn alle typene unntak, og beskriv hver med normalvektorene.`, svar: D`Ett punkt får vi når de tre normalvektorene ikke ligger i et felles plan. Unntakene er når de gjør det. **To eller tre av normalvektorene er parallelle:** Da er planene parallelle og har ingen felles punkter, eller så faller noen av dem sammen, og da kan alle tre ha ei linje eller et helt plan felles. **Ingen er parallelle:** Planene skjærer hverandre to og to. Enten er det ei felles linje, som ryggen i en åpen bok, eller tre parallelle linjer, som kantene i et prisme, og da er det ingen felles punkter.` }
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Korteste vei", ferd: ["m13-avstander"], antall: [1, 1, 1, 1, 1], inn: [
      D`Med *avstanden* fra et punkt til et plan mener vi alltid den korteste. Den går vinkelrett på planet. Går du skrått, er veien hypotenusen i en rettvinklet trekant, og en hypotenus er lengre enn katetene.`,
      { f: rom({ x: [0, 4], y: [0, 5], z: [0, 4], k: 36, tallvis: false, akser: false, flate: [[plate([2, 2.5, .5], [2, 0, 0], [0, 2.6, 0]), "bla", .28]], v: [[[2, 3.2, 3.4], [2, 3.2, .5], "", { f: "rod", pil: false }], [[2.8, 1, .5], [2, 3.2, 3.4], "", { f: "gronn" }], [[2.8, 1, .5], [2.8, 1, 2.3], "n", { f: "oransje" }]], p: { P: [2, 3.2, 3.4, { dx: 10, dy: -4 }], A: [2.8, 1, .5, { dx: -10, dy: 14 }], Q: [2, 3.2, .5, { dx: 12, dy: 10 }] }, ekstra: P => tx(P([2, 3.2, 1.9])[0] + 14, P([2, 3.2, 1.9])[1] + 5, "D", { s: 18, f: "rod" }) }), t: D`Avstanden $D$ er det $\vec{AP}$ (grønn) strekker seg langs normalvektoren.` },
      { eks: D`Vis at avstanden fra $P=(x_1, y_1, z_1)$ til planet $ax+by+cz+d=0$ er $D=\frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$.`, navn: "Bevis", los: [
        D`Velg et punkt $A=(x_0, y_0, z_0)$ i planet. I den rettvinklede trekanten er $D=|\vec{AP}||\cos(\theta)|$, der $\theta$ er vinkelen mellom $\vec{AP}$ og $\vec{n}$.`,
        D`Skalarproduktet gir $|\vec{n}\cdot\vec{AP}|=|\vec{n}||\vec{AP}||\cos(\theta)|=|\vec{n}|\cdot D$, så $D=\frac{|\vec{n}\cdot\vec{AP}|}{|\vec{n}|}$.`,
        D`Telleren: $\vec{n}\cdot\vec{AP}=a(x_1-x_0)+b(y_1-y_0)+c(z_1-z_0)=ax_1+by_1+cz_1-(ax_0+by_0+cz_0)$.`,
        D`$A$ ligger i planet, så $ax_0+by_0+cz_0=-d$. Dermed står formelen der.`] },
      { regel: D`- Punkt og plan: $D=\frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$
        - Punkt $P$ og linje gjennom $A$ langs $\vec{r}$: $D=\frac{|\vec{AP}\times\vec{r}|}{|\vec{r}|}$
        - To vindskeive linjer gjennom $A$ langs $\vec{r}_1$ og gjennom $B$ langs $\vec{r}_2$: $D=\frac{|(\vec{r}_1\times\vec{r}_2)\cdot\vec{AB}|}{|\vec{r}_1\times\vec{r}_2|}$`, navn: "Avstander" },
      D`Den andre formelen leser du rett ut av et areal. Parallellogrammet mellom $\vec{AP}$ og $\vec{r}$ har arealet $|\vec{AP}\times\vec{r}|$. Det er også grunnlinje ganger høyde, $|\vec{r}|\cdot D$.

      Den tredje er den første i forkledning. $\vec{n}=\vec{r}_1\times\vec{r}_2$ står vinkelrett på *begge* linjene. Legg et plan gjennom den ene linja med denne normalen. Den andre linja er da parallell med planet, og alle punktene på den har samme avstand til det. Formelen gjelder ikke når linjene er parallelle, for da er vektorproduktet null.`,
      { eks: D`Finn avstanden fra $P=(5, 3, 1)$ til linja $x=1+2t$, $y=2-t$, $z=2t$ på to måter.`, navn: "Vektorer eller derivasjon", los: [
        D`Med $A=(1, 2, 0)$ er $\vec{AP}=[4, 1, 1]$ og $\vec{AP}\times\vec{r}=[4, 1, 1]\times[2, -1, 2]=[3, -6, -6]$.`,
        D`$D=\frac{\sqrt{9+36+36}}{\sqrt{4+1+4}}=\frac{9}{3}=3$`,
        D`Den andre måten: Kvadratet av avstanden til punktet med parameter $t$ er $(2t-4)^2+(-t-1)^2+(2t-1)^2=9t^2-18t+18$.`,
        D`Den deriverte er $18t-18$, som er null når $t=1$. Minste verdi er 9, altså $D=3$. I tillegg får vi vite *hvor*: i $(3, 1, 2)$.`] },
      { eks: D`To tunnelløp krysser hverandre i ulik høyde. Regnet i en passende enhet følger det ene $x=1+2s$, $y=2-s$, $z=s$ og det andre $x=4+t$, $y=3+t$, $z=3-t$. Hvor nær hverandre er linjene?`, navn: "Vindskeive løp", los: [
        D`$\vec{r}_1\times\vec{r}_2=[2, -1, 1]\times[1, 1, -1]=[0, 3, 3]$`,
        D`$\vec{AB}=[3, 1, 3]$, og $[0, 3, 3]\cdot[3, 1, 3]=12$.`,
        D`$D=\frac{12}{\sqrt{18}}=2\sqrt{2}\approx 2,83$. Siden avstanden ikke er null, og linjene ikke er parallelle, er de vindskeive.`] },
      { f: rom({ x: [0, 5], y: [0, 5], z: [0, 4], k: 34, tallvis: false, akser: false, v: [[[2, 0, .4], [2, 5, .4], "", { f: "bla", pil: false, b: 4 }], [[0, 2.5, 3.2], [4.2, 2.5, 3.2], "", { f: "oransje", pil: false, b: 4 }], [[2, 2.5, .4], [2, 2.5, 3.2], "", { f: "rod" }]], flate: [[plate([2, 2.5, .4], [2, 0, 0], [0, 2.5, 0]), "bla", .16]], ekstra: P => { const m = P([2, 2.5, 1.7]); return tx(m[0] + 16, m[1] + 4, "D", { s: 18, f: "rod" }); } }), t: D`To vindskeive linjer. Den korteste forbindelsen står vinkelrett på begge.` },
      D`### Hvilken formel passer?
      Spør deg selv hva de to tingene er. Et punkt og et plan: normalvektor og skalarprodukt. Et punkt og ei linje: vektorprodukt. To parallelle plan, eller ei linje og et plan som er parallelle: Velg et punkt i det ene, og bruk formelen for punkt og plan. To parallelle linjer: Velg et punkt på den ene, og bruk formelen for punkt og linje.

      Trenger du også *punktet* som er nærmest, holder ikke formlene. Da følger du normalen: Lag linja gjennom $P$ med $\vec{n}$ som retningsvektor, og finn hvor den treffer planet. Eller du deriverer, som over. Avstanden er en funksjon av $t$, og du kan finne minste verdi på samme måte som i R1. Derivér *kvadratet* av avstanden, så slipper du roten. Kvadratet er minst der avstanden er minst, for en avstand er aldri negativ, og kvadratfunksjonen vokser for positive tall.

      Den siste måten har en fordel til. Den virker også når banen ikke er ei rett linje. Er punktet et fly og banen en kurve, finnes det ingen ferdig formel, men funksjonen $|\vec{PQ}(t)|^2$ kan du alltid sette opp.`,
      { feil: D`Avstanden mellom planene $x+2y+2z=3$ og $2x+4y+4z=18$ er $\frac{|18-3|}{3}=5$.`, rett: D`Du kan bare trekke konstantene fra hverandre når normalvektorene er *like*, ikke bare parallelle. Del den andre likningen på 2: $x+2y+2z=9$. Avstanden er $\frac{9-3}{3}=2$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn avstanden fra $(5, 1, 7)$ til planet $2x-y+2z-5=0$.`, svar: D`$\frac{|10-1+14-5|}{3}=\frac{18}{3}=6$` },
      { grad: 2, sp: UTEN + D`Hvilket punkt i planet $2x-y+2z-5=0$ ligger nærmest $(5, 1, 7)$?`, svar: D`Følg normalen: $(5+2t, 1-t, 7+2t)$. Innsatt: $18+9t=0$ gir $t=-2$ og punktet $(1, 3, 3)$. Avstanden dit er $|{-2}|\cdot 3=6$, som den skal være.` },
      { grad: 3, sp: UTEN + D`Finn avstanden mellom de parallelle linjene gjennom $(0, 0, 0)$ og $(1, 2, 2)$, begge langs $[2, -1, 2]$.`, svar: D`Vektorproduktet av $[1, 2, 2]$ og $[2, -1, 2]$ er $[6, 2, -5]$. $D=\frac{\sqrt{36+4+25}}{3}=\frac{\sqrt{65}}{3}\approx 2,69$.` },
      { grad: 4, sp: D`Ei fjelltopp er i $(0, 0, 1)$, og et fly følger $\vec{r}(t)=[3t-4; 2t+1; 2]$ (kilometer, og $t$ i minutter). Finn når flyet er nærmest toppen, og hvor nær det er da. Forklar hvorfor vi kan derivere kvadratet av avstanden.`, svar: D`$(3t-4)^2+(2t+1)^2+1=13t^2-20t+18$. Den deriverte $26t-20=0$ gir $t=\frac{10}{13}\approx 0,77$ minutter. Minste verdi er $18-\frac{100}{13}\approx 10,31$, så avstanden er omtrent 3,21 kilometer. Avstanden er positiv, og for positive tall er kvadratet minst når tallet er minst.` },
      { grad: 5, sp: D`Vis at avstandsformelen for vindskeive linjer kan leses som volum delt på grunnflate. Hvilket legeme er det snakk om? Tegn en skisse.`, svar: D`Parallellepipedet spent ut av $\vec{r}_1$, $\vec{r}_2$ og $\vec{AB}$ har volumet $|(\vec{r}_1\times\vec{r}_2)\cdot\vec{AB}|$ og grunnflaten $|\vec{r}_1\times\vec{r}_2|$. Høyden er volum delt på grunnflate. Den ene linja ligger langs en kant i bunnen og den andre langs en kant i toppen, så høyden er avstanden mellom de to parallelle planene, og det er avstanden mellom linjene.` }
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Kuler", ferd: ["m13-kuler"], antall: [1, 1, 1, 1, 1], inn: [
      D`En telefon med GPS måler hvor lang tid signalet bruker fra en satellitt. Da vet den avstanden, og dermed at den er *et eller annet sted* på en kuleflate med satellitten i sentrum. To satellitter gir to kuler, og de skjærer hverandre i en sirkel. En tredje kule treffer sirkelen i to punkter, og bare det ene av dem er i nærheten av bakken. (Klokka i telefonen er ikke nøyaktig nok, så i praksis trengs minst én satellitt til.)

      I en tunnel finnes det ingen signaler fra satellitter. Der må de som måler, klare seg uten kuler.`,
      { regel: D`**Kuleflaten** med sentrum $S=(a, b, c)$ og radius $r$ er alle punkter med avstand $r$ til $S$:

        $$(x-a)^2+(y-b)^2+(z-c)^2=r^2$$`, navn: "Kuleflate" },
      D`Likningen er avstandsformelen kvadrert. Er parentesene ganget ut, må vi lage fullstendige kvadrater for å se sentrum og radius igjen, akkurat som med sirkler i R1. Ikke alle slike likninger er kuler. Blir høyresiden null, er bare ett punkt med. Blir den negativ, er ingen punkter med.`,
      { eks: D`Vis at $x^2+y^2+z^2-4x+2y-6z-11=0$ er en kuleflate, og undersøk om planet $2x-y+2z=2$ skjærer den.`, navn: "Kule og plan", los: [
        D`Samle leddene og lag kvadrater: $(x^2-4x+4)+(y^2+2y+1)+(z^2-6z+9)=11+4+1+9$.`,
        D`$(x-2)^2+(y+1)^2+(z-3)^2=25$. Sentrum er $S=(2, -1, 3)$ og radius 5.`,
        D`Avstanden fra $S$ til planet: $D=\frac{|4+1+6-2|}{3}=3$. Den er mindre enn 5, så planet skjærer kula i en sirkel.`,
        D`Radien i sirkelen: $\sqrt{r^2-D^2}=\sqrt{25-9}=4$.`,
        D`Sentrum i sirkelen er punktet i planet nærmest $S$. Vi følger normalen: $S-1\cdot[2, -1, 2]=(0, 0, 1)$. Kontroll: $0-0+2=2$.`] },
      { f: rom({ x: [-5, 5], y: [-5, 5], z: [-5, 5], k: 21, tallvis: false, akser: false, kule: [[[0, 0, 0], 5, "bla"]], sirkel: [{ s: [0, 0, 3], r: 4, kule: [0, 0, 0], farge: "rod", fyll: true }], v: [[[0, 0, 0], [0, 0, 3], "", { f: "gronn", pil: false }], [[0, 0, 3], [0, 4, 3], "", { f: "rod", pil: false }], [[0, 0, 0], [0, 4, 3], "", { f: "oransje", pil: false }]], p: { S: [0, 0, 0, { dx: -10, dy: 14 }] }, ekstra: P => { const q = (a, dx, dy, t, f) => tx(P(a)[0] + dx, P(a)[1] + dy, t, { s: 18, f }); return q([0, 0, 1.5], -14, 6, "D", "gronn") + q([0, 2, 3], 0, -8, "√(r² − D²)", "rod") + q([0, 2.4, 1.6], 10, 16, "r", "oransje"); } }), t: D`Snittet mellom et plan og ei kule. $D$, $r$ og radien i sirkelen danner en rettvinklet trekant.` },
      D`Er $D>r$, treffer planet ikke kula. Er $D=r$, berører det kula i ett punkt $T$ og kalles et **tangentplan**. Da er $D$ og radien det samme linjestykket, så tangentplanet står vinkelrett på radien $\vec{ST}$. Det gir normalvektoren gratis.`,
      { eks: D`Finn tangentplanet til kula over i punktet $T=(5, -1, 7)$.`, navn: "Tangentplan", los: [
        D`Først må vi vite at $T$ ligger på kula: $3^2+0^2+4^2=25$. Det gjør det.`,
        D`Normalvektor: $\vec{ST}=[3, 0, 4]$.`,
        D`$3(x-5)+0(y+1)+4(z-7)=0$, altså $3x+4z-43=0$.`,
        D`Kontroll: Avstanden fra $S$ til planet er $\frac{|6+12-43|}{5}=5$, lik radien.`] },
      { f: rom({ x: [-3, 3], y: [-3, 3], z: [-3, 3], k: 34, tallvis: false, akser: false, kule: [[[0, 0, 0], 2.4, "bla"]], flate: [[plate([.6, 2.04, 1.113], [.959, -.282, 0], [-.131, -.445, .886], 1.7, 1.5), "oransje", .35]], v: [[[0, 0, 0], [.6, 2.04, 1.113], "", { f: "rod", pil: false }], [[.6, 2.04, 1.113], [1.08, 3.67, 2], "n", { f: "rod", midt: .8 }]], p: { S: [0, 0, 0, { dx: -10, dy: 6 }], T: [.6, 2.04, 1.113, { dx: -4, dy: -12 }] } }), t: D`Tangentplanet i $T$. Radien $\vec{ST}$ er en normalvektor.` },
      D`### To kuler
      Hvor skjærer to kuler hverandre? Begge likningene har leddene $x^2+y^2+z^2$. Trekker vi den ene fra den andre, blir de borte, og igjen står likningen for et *plan*. Alle felles punkter ligger i det planet, og derfor er skjæringen en sirkel. For $x^2+y^2+z^2=25$ og $(x-8)^2+y^2+z^2=41$ gir differansen $16x-64=-16$, altså $x=3$. Planet ligger 3 fra sentrum i den første kula, og sirkelen har radius $\sqrt{25-9}=4$.

      Det er samme triks som GPS-mottakeren bruker: Trekk to kulelikninger fra hverandre, og du har noe lineært. Lineære likninger er enkle å løse, også når det er mange av dem og målingene ikke stemmer helt overens.

      Metoden kan også gi et plan når kulene *ikke* møtes. Da ligger planet lenger unna sentrum enn radien. Regn derfor alltid ut avstanden før du sier at det finnes en skjæringssirkel, og kontroller at uttrykket under rottegnet er positivt. Er det null, berører kulene hverandre i ett punkt.`,
      { feil: D`$(x-1)^2+(y+2)^2+z^2=16$ har sentrum $(-1, 2, 0)$ og radius 16.`, rett: D`Sentrum er punktet der alle parentesene blir null: $(1, -2, 0)$. Høyresiden er $r^2$, så radien er 4.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn sentrum og radius: $x^2+y^2+z^2+6x-2z+1=0$.`, svar: D`$(x+3)^2+y^2+(z-1)^2=9$. Sentrum $(-3, 0, 1)$ og radius 3.` },
      { grad: 2, sp: UTEN + D`Punktene $A=(1, 2, 3)$ og $B=(5, 4, 7)$ er endepunktene på en diameter i ei kule. Finn likningen for kuleflaten.`, svar: D`Sentrum er midtpunktet $(3, 3, 5)$. Radien er $\frac{1}{2}\sqrt{16+4+16}=3$. $(x-3)^2+(y-3)^2+(z-5)^2=9$.` },
      { grad: 3, sp: UTEN + D`Finn skjæringspunktene mellom linja $x=t$, $y=1+t$, $z=2t$ og kuleflaten $x^2+(y-1)^2+z^2=24$.`, svar: D`$t^2+t^2+4t^2=24$ gir $t=\pm 2$. Punktene er $(2, 3, 4)$ og $(-2, -1, -4)$.` },
      { grad: 4, sp: D`Preikestolen ligger 604 meter over fjorden. Regn jorda som ei kule med radius 6371 kilometer, og finn hvor langt unna horisonten er. Lag også en enkel tilnærmet formel for lave høyder $h$ kilometer.`, svar: D`Siktlinja er en tangent, så $d^2=(6371+0,604)^2-6371^2$ og $d\approx 87,7$ kilometer. Generelt er $d^2=2Rh+h^2$, og $h^2$ er forsvinnende lite: $d\approx\sqrt{2Rh}\approx 113\sqrt{h}$. (Lyset bøyer litt av i lufta, så i virkeligheten ser man noe lenger.)` },
      { grad: 5, sp: D`Et punkt $P$ beveger seg slik at $\vec{PA}\cdot\vec{PB}=0$, der $A$ og $B$ er to faste punkter. Vis at $P$ ligger på en kuleflate, og beskriv den. Hvilken kjent setning er dette i planet?`, svar: D`La $M$ være midtpunktet på $AB$. Da er $\vec{PA}=\vec{PM}+\vec{MA}$ og $\vec{PB}=\vec{PM}-\vec{MA}$. Produktet er $|\vec{PM}|^2-|\vec{MA}|^2=0$, så $|\vec{PM}|=|\vec{MA}|$. Kula har $AB$ som diameter. I planet er det Thales' setning: En periferivinkel over diameteren er 90°.` }
    ] },
/* ---------------------------------------------------------------- 8E */
  { navn: "Test deg selv", ferd: [], km: "KM3108", inn: [
      D`En romoppgave på eksamen har gjerne mange små deler som bygger på hverandre. En fortegnsfeil i den første følger med til den siste. Derfor er kontrollene like viktige som regningen.`,
      { eks: D`Punktene $A=(6, 0, 0)$, $B=(0, 3, 0)$, $C=(0, 0, 6)$ og $S=(3, 6, 3)$ er gitt.`, navn: "Alt på en gang", los: [
        D`**Planet gjennom A, B og C.** $\vec{AB}\times\vec{AC}=[-6, 3, 0]\times[-6, 0, 6]=[18, 36, 18]$, som er parallell med $[1, 2, 1]$. Planet er $x+2y+z-6=0$. Alle tre punktene passer.`,
        D`**Arealet av trekanten.** $\frac{1}{2}\cdot 18\cdot\sqrt{1+4+1}=9\sqrt{6}\approx 22,0$`,
        D`**Avstanden fra S til planet.** $\frac{|3+12+3-6|}{\sqrt{6}}=\frac{12}{\sqrt{6}}=2\sqrt{6}\approx 4,90$`,
        D`**Volumet av pyramiden ABCS.** $\frac{1}{3}\cdot 9\sqrt{6}\cdot 2\sqrt{6}=36$`,
        D`**Kontroll med skalarproduktet.** $\vec{AS}=[-3, 6, 3]$, og $\frac{1}{6}|[18, 36, 18]\cdot[-3, 6, 3]|=\frac{1}{6}\cdot 216=36$. To veier, samme svar.`,
        D`**Kula med sentrum i S som berører planet.** Radien er avstanden, så $(x-3)^2+(y-6)^2+(z-3)^2=24$.`] },
      { f: rom({ x: [0, 6], y: [0, 5], z: [0, 6], k: 30, tallvis: false, flate: [[[[6, 0, 0], [0, 3, 0], [0, 0, 6]], "bla", .3]], v: [[[6, 0, 0], [3, 6, 3], "", { f: "bla", pil: false, b: 1.8 }], [[0, 3, 0], [3, 6, 3], "", { f: "bla", pil: false, b: 1.6, stiplet: true }], [[0, 0, 6], [3, 6, 3], "", { f: "bla", pil: false, b: 1.8 }], [[3, 6, 3], [1, 2, 1], "", { f: "rod", pil: false }]], p: { A: [6, 0, 0, { dx: -4, dy: -14 }], B: [0, 3, 0, { dx: -2, dy: 22 }], C: [0, 0, 6, { dx: -14, dy: 0 }], S: [3, 6, 3, { dx: 10, dy: -4 }] } }), t: D`Pyramiden $ABCS$. Den røde streken er høyden, som står vinkelrett på planet gjennom $A$, $B$ og $C$.` },
      D`### Tegn, selv om det er vanskelig
      En skisse i tre dimensjoner blir aldri nøyaktig, og det skal den ikke være. Den skal vise hva som er punkt, linje og plan, og hva som står vinkelrett på hva. Tegn planet som et parallellogram, la normalvektoren stikke rett ut av det, og sett på navn. Du skal aldri lese av tall fra skissen, bare se hvilken formel som passer.

      Er oppgaven lang, så skriv en liten oversikt først: Hva er gitt, hva er spurt etter, og hvilke vektorer trenger du mer enn én gang? $\vec{AB}\times\vec{AC}$ gir både planet, arealet og volumet. Regn den ut én gang, og regn den riktig.

      Velg også normalvektoren med omhu. Alle parallelle vektorer er like gode som normal, så $[18, 36, 18]$ kan byttes ut med $[1, 2, 1]$ i planlikningen. Men i arealet er det *lengden* som teller, og der må du bruke den opprinnelige vektoren.

      ### Fire kontroller som tar ti sekunder
      - Etter et vektorprodukt: Er skalarproduktet med begge vektorene null?
      - Etter en planlikning: Passer *alle* punktene du laget den av?
      - Etter et skjæringspunkt: Ligger det både på linja og i planet?
      - Etter en avstand: Er den kortere enn avstanden til et tilfeldig punkt i planet?

      ### Kan du bevisene?
      - Vektorproduktet står vinkelrett på begge vektorene, og lengden er arealet av parallellogrammet
      - Volumet av et parallellepiped er $|(\vec{a}\times\vec{b})\cdot\vec{c}|$
      - Avstanden fra et punkt til et plan, fra skalarproduktet
      - Tangentplanet til ei kule står vinkelrett på radien

      ### Fire vanlige feller
      **Samme parameter i to linjer.** Bruk $s$ og $t$, og husk den tredje likningen.

      **Punkt og vektor blandet sammen.** Koordinatene i et punkt sier *hvor*. Tallene i en retningsvektor sier *hvilken vei*. I parameterframstillingen står punktet uten $t$.

      **Sinus eller cosinus?** Skalarproduktet med normalvektoren gir vinkelen til *normalen*. For vinkelen til planet bruker du sinus.

      **Glemt absoluttverdi.** Arealer, volumer og avstander er aldri negative. Blir svaret det, har du glemt strekene, ikke nødvendigvis regnet feil.

      Et digitalt verktøy tegner legemet og lar deg snu på det. Det er nyttig når du skal utforske og kontrollere. Men alt i dette kapitlet er pluss, minus og gange med små tall, og på skriftlig eksamen må du kunne gjøre det uten.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Vis at trekanten med hjørner i $(1, 0, 2)$, $(3, 1, 0)$ og $(2, 2, 4)$ er rettvinklet, og finn arealet.`, svar: D`Vektorene fra det første hjørnet er $[2, 1, -2]$ og $[1, 2, 2]$, med skalarprodukt $2+2-4=0$. Arealet er $\frac{1}{2}\cdot 3\cdot 3=\frac{9}{2}$.` },
      { grad: 3, sp: UTEN + D`Finn skjæringspunktet mellom linja $x=1+t$, $y=2t$, $z=3-t$ og planet $x+y-z=6$. Finn også $\sin(v)$, der $v$ er vinkelen mellom dem.`, svar: D`$1+t+2t-3+t=6$ gir $t=2$ og punktet $(3, 4, 1)$. $\sin(v)=\frac{|1+2+1|}{\sqrt{6}\cdot\sqrt{3}}=\frac{4}{3\sqrt{2}}=\frac{2\sqrt{2}}{3}$.` },
      { grad: 3, sp: UTEN + D`For hvilke verdier av $k$ er planet $x+2y+2z=k$ et tangentplan til kula $x^2+y^2+z^2=36$?`, svar: D`$\frac{|k|}{3}=6$ gir $k=\pm 18$.` },
      { grad: 4, sp: UTEN + D`Punktet $P=(t, 2t, 4-t)$ ligger på ei linje. Finn $t$ slik at volumet av tetraederet med hjørner i $(0, 0, 0)$, $(3, 0, 0)$, $(0, 2, 0)$ og $P$ blir 5.`, svar: D`Grunnflaten i $xy$-planet er 3, og høyden er $|4-t|$. $\frac{1}{3}\cdot 3\cdot|4-t|=5$ gir $t=-1$ eller $t=9$.` },
      { grad: 4, sp: D`Finn feilen: «Linjene $l$ og $m$ har retningsvektorene $[1, 2, 3]$ og $[2, 4, 6]$. De er parallelle, så avstanden er $\frac{|(\vec{r}_1\times\vec{r}_2)\cdot\vec{AB}|}{|\vec{r}_1\times\vec{r}_2|}=0$.»`, svar: D`Vektorproduktet er $\vec{0}$, så brøken er $\frac{0}{0}$ og har ingen mening. Formelen gjelder bare når retningene er ulike. For parallelle linjer brukes $\frac{|\vec{AB}\times\vec{r}|}{|\vec{r}|}$.` },
      { grad: 5, sp: D`Ei kule ligger i et hjørne og berører gulvet og begge veggene. Et punkt på kula er 1, 2 og 2 desimeter fra de tre flatene. Hvor stor er kula? Er det mer enn ett svar?`, svar: D`Legg hjørnet i origo. Sentrum er $(r, r, r)$, og $(1, 2, 2)$ ligger på kula: $(1-r)^2+2(2-r)^2=r^2$, som gir $2r^2-10r+9=0$ og $r=\frac{5\pm\sqrt{7}}{2}$. Radien er omtrent 1,18 eller 3,82 desimeter. Begge er mulige: På den lille er punktet på den siden som vender ut, og på den store på den siden som vender mot hjørnet.` }
    ] }
  ],
  sam: [
    D`**Vektorproduktet** $\vec{a}\times\vec{b}$ står vinkelrett på begge vektorene. Lengden er arealet av parallellogrammet.`,
    D`**Volum:** Parallellepiped $|(\vec{a}\times\vec{b})\cdot\vec{c}|$, og tetraeder en sjettedel av det.`,
    D`**Linje:** et punkt og en retningsvektor. To linjer trenger hver sin parameter. Linjer som verken møtes eller er parallelle, er vindskeive.`,
    D`**Plan:** et punkt og en normalvektor. $ax+by+cz+d=0$ har normalvektoren $[a, b, c]$.`,
    D`**Avstand** er korteste vei og går langs en normal. Punkt til plan: sett inn, og del på $|\vec{n}|$.`,
    D`**Kule:** $(x-a)^2+(y-b)^2+(z-c)^2=r^2$. Et plan i avstanden $D<r$ skjærer i en sirkel med radius $\sqrt{r^2-D^2}$.`],
  samf: F.svg(640, 210, (() => { const boks = (x, f, t) => `<rect x="${x}" y="6" width="200" height="196" rx="8" fill="${FARGE[f]}" fill-opacity=".13" stroke="${FARGE[f]}" stroke-width="2"/>` + tx(x + 100, 32, t, { s: 17 }); const para = (x, y) => `<path d="M${x} ${y}l34 -40h108l-34 40z" fill="${FARGE.bla}" fill-opacity=".35" stroke="${FARGE.bla}" stroke-width="2"/>`; return boks(8, "gul", "a × b") + para(38, 168) + F.linje(38, 168, 146, 168, { b: 4, f: "bla", pil: true }) + F.linje(38, 168, 72, 128, { b: 4, f: "oransje", pil: true }) + F.linje(38, 168, 38, 62, { b: 4, f: "rod", pil: true }) + tx(150, 188, "a", { s: 17, f: "bla", a: "end" }) + tx(84, 122, "b", { s: 17, f: "oransje" }) + tx(66, 74, "vinkelrett", { s: 15, f: "rod", a: "start" }) + boks(220, "gronn", "plan og avstand") + para(244, 178) + F.linje(320, 158, 320, 74, { b: 4, f: "rod" }) + `<circle cx="320" cy="70" r="6" fill="${FARGE.ink}"/>` + F.linje(268, 164, 268, 104, { b: 3.4, f: "oransje", pil: true }) + tx(336, 72, "P", { s: 18 }) + tx(336, 120, "D", { s: 18, f: "rod" }) + tx(254, 116, "n", { s: 18, f: "oransje" }) + boks(432, "bla", "kule og plan") + `<circle cx="532" cy="124" r="66" fill="${FARGE.bla}" fill-opacity=".25" stroke="${FARGE.bla}" stroke-width="2.6"/><ellipse cx="532" cy="90" rx="56" ry="15" fill="${FARGE.rod}" fill-opacity=".35" stroke="${FARGE.rod}" stroke-width="2.6"/>` + F.linje(532, 124, 532, 90, { b: 3.4, f: "gronn" }) + F.linje(532, 124, 588, 90, { b: 3.4, f: "oransje" }) + F.linje(532, 90, 588, 90, { b: 3.4, f: "rod" }) + tx(520, 114, "D", { s: 17, f: "gronn" }) + tx(568, 124, "r", { s: 18, f: "oransje" }); })(), { alt: "Vektorprodukt, avstand fra punkt til plan, og kule skåret av et plan", maks: 640 })
}
]];
}
