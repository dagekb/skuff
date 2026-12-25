/* Lærebok: Matematikk R1, kapittel 11 (vektorer i planet). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
// rett vinkel i P mellom retningene u og w (rutenettkoordinater)
const rett = (X, Y, P, u, w, d = .42) => { const e = q => { const l = Math.hypot(...q); return [q[0] / l * d, q[1] / l * d]; }, a = e(u), b = e(w), z = (x, y) => n1(X(P[0] + x)) + " " + n1(Y(P[1] + y)); return `<path d="M${z(...a)}L${z(a[0] + b[0], a[1] + b[1])}L${z(...b)}" fill="none" stroke="${FARGE.ink}" stroke-width="1.8"/>`; };
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 11 */
{ navn: "Vektorer i planet", laer: [
    "Regne med vektorer på koordinatform, og forklare hva regnestykkene betyr",
    "Bevise regnereglene for vektorer og for skalarproduktet",
    "Finne lengder, vinkler og arealer med vektorer",
    "Bevise setninger i geometrien ved regning"],
  inn: [
    D`«Fronten flyttet seg 40 meter.» Setningen er sann, men den sier ikke hvor. Femten meter i minuttet mot nord er noe helt annet enn femten meter i minuttet mot øst, særlig hvis du står på kanten av en brygge.

    Til nå har vi beskrevet breen med ett tall om gangen. Men en bre flyter i et landskap, en båt driver i en strøm, og en drone kan fly i alle retninger. Da trenger vi en størrelse som har både lengde og retning. Den heter **vektor**, og det fine er at du kan regne med den omtrent som med tall. «Omtrent» er et viktig ord her, og derfor beviser vi reglene.`],
  del: [
/* ---------------------------------------------------------------- 11A */
  { navn: "Lengde og retning", ferd: ["m12-vektorer"], antall: [1, 1, 1, 1, 1], inn: [
      D`En vektor tegnes som en pil. Den har lengde og retning, men *ingen fast plass*. To piler som er like lange og peker samme vei, er samme vektor, uansett hvor de står. Vi skriver $\vec{v}=[4, 3]$ og mener «4 bortover og 3 oppover». Et punkt skriver vi med runde parenteser, $(4, 3)$, og det *har* en fast plass.`,
      { f: rute({ x: [-1, 9], y: [-1, 6], k: 34, v: [[[1, 1], [5, 4], "AB", { f: "bla", ved: 1 }], [[4, 0], [8, 3], "v", { f: "bla", ved: -1 }], [[1, 1], [5, 1], "4", { f: "graa", pil: false, stiplet: true, tekst: true, ved: 1 }], [[5, 1], [5, 4], "3", { f: "graa", pil: false, stiplet: true, tekst: true, ved: -1, midt: .72 }]], p: { A: [1, 1, -9, -6], B: [5, 4, 9, -6] }, alt: "To like vektorer på ulike steder i et rutenett" }), t: D`De to blå pilene er samme vektor, $[4, 3]$.` },
      { regel: D`Fra $A=(x_1, y_1)$ til $B=(x_2, y_2)$ går vektoren $\vec{AB}=[x_2-x_1,\ y_2-y_1]$: *slutt minus start*.

        Lengden av $\vec{v}=[x, y]$ er $|\vec{v}|=\sqrt{x^2+y^2}$.

        $[x_1, y_1]+[x_2, y_2]=[x_1+x_2,\ y_1+y_2]$ og $t\cdot[x, y]=[tx, ty]$.`, navn: "Koordinatform" },
      D`Lengden er bare Pytagoras: Koordinatene er katetene, og vektoren er hypotenusen. Å legge sammen to vektorer betyr å gå den ene og så den andre. Den samlede forflytningen er pilen fra start til mål, og det spiller ingen rolle at du gikk en omvei.`,
      { rad: [
        { f: rute({ x: [0, 6], y: [0, 5], k: 40, akser: false, v: [[[0, 1], [4, 0], "a", { f: "bla", ved: 1 }], [[4, 0], [6, 4], "b", { f: "gronn", ved: 1 }], [[0, 1], [6, 4], "a + b", { f: "rod", tekst: true, ved: 1 }]], alt: "Sum av to vektorer" }), t: D`Den ene etter den andre` },
        { f: rute({ x: [0, 6], y: [0, 5], k: 40, akser: false, v: [[[0, 1], [5, 1], "a", { f: "bla", ved: -1 }], [[0, 1], [2, 5], "b", { f: "gronn", ved: 1 }], [[2, 5], [5, 1], "a − b", { f: "rod", tekst: true, ved: 1, midt: .4 }]], alt: "Differansen mellom to vektorer" }), t: "Fra spissen av b til spissen av a" }], t: "Sum og differanse" },
      D`Differansen er verdt et ekstra blikk. $\vec{a}-\vec{b}$ er det du må legge til $\vec{b}$ for å få $\vec{a}$. Derfor går den fra spissen av $\vec{b}$ til spissen av $\vec{a}$, akkurat som $9-5$ er veien fra 5 til 9 på tallinja. Og regelen «slutt minus start» er den samme tanken: $\vec{AB}=\vec{OB}-\vec{OA}$. Vektoren $\vec{OA}$ fra origo til et punkt kalles **posisjonsvektoren** til punktet.`,
      { eks: D`En kajakkpadler holder 5 km/t og styrer rett nord, altså $[0, 5]$. Strømmen er $[2, -1]$ km/t. Hvor fort og i hvilken retning beveger kajakken seg? Hvordan må padleren styre for å komme rett nord?`, navn: "Strømmen tar deg", los: [
        D`Farten over bunnen er summen: $[0, 5]+[2, -1]=[2, 4]$.`,
        D`$|[2, 4]|=\sqrt{4+16}=\sqrt{20}\approx 4,5$ km/t.`,
        D`Vinkelen med østretningen er gitt ved $\tan(v)=\frac{4}{2}$, så $v\approx 63,4°$. Kajakken driver altså 26,6° til høyre for målet.`,
        D`For å gå rett nord må førstekoordinaten i summen bli 0. Padleren må styre med $[-2, y]$ der $\sqrt{4+y^2}=5$. Det gir $y=\sqrt{21}\approx 4,58$.`,
        D`Summen blir $[0;\ 3,58]$. Kajakken går rett nord, men bare i 3,6 km/t. Strømmen koster fart.`] },
      { feil: D`$|[0, 5]+[2, -1]|=5+\sqrt{5}\approx 7,2$ km/t.`, rett: D`Lengder kan bare legges sammen når vektorene peker *samme vei*. Legg sammen vektorene først, og ta lengden til slutt: $\sqrt{20}\approx 4,5$.` },
      D`### Fra lengde og vinkel til koordinater
      Ofte kjenner du ikke koordinatene, men lengden og retningen. En vaier trekker i en mast med 200 newton, 40° over vannrett. En drone flyr 12 meter i sekundet mot nordøst. Da bruker du trekanten den andre veien: Vektoren er hypotenusen, og koordinatene er katetene. Er lengden $r$ og vinkelen med $x$-aksen $v$, blir vektoren $[r\cos(v),\ r\sin(v)]$. For vaieren gir det $[200\cos(40°),\ 200\sin(40°)]\approx[153, 129]$. Den drar altså kraftigere bortover enn oppover, og det er nyttig å vite når masten skal festes.

      Den andre veien er mer lumsk. Tangens gir det samme tallet for $[2, 4]$ og $[-2, -4]$, som peker hver sin vei. Se derfor alltid på fortegnene, eller tegn pilen, før du stoler på vinkelen kalkulatoren viser.

      ### Samme retning, annen lengde
      Ganger du en vektor med et tall, endrer lengden seg, men linja den ligger langs, er den samme. Er tallet negativt, snur pilen. Deler vi en vektor på sin egen lengde, får vi en vektor med lengde 1 i samme retning. Den kalles en **enhetsvektor**, og den er nyttig når du vet retningen, men vil bestemme lengden selv. For $\vec{v}=[4, 3]$ er enhetsvektoren $\frac{1}{5}[4, 3]=[0,8;\ 0,6]$. Skal en drone fly 12 m/s i den retningen, er farten $12\cdot[0,8;\ 0,6]=[9,6;\ 7,2]$.

      Vektoren $[0, 0]$ kalles **nullvektoren** og skrives $\vec{0}$. Den har lengde 0 og ingen bestemt retning. Det er den du får når du går en rundtur: $\vec{AB}+\vec{BC}+\vec{CA}=\vec{0}$.`,
      { f: cas([["A := (2, 1)", D`$(2, 1)$`], ["B := (6, 4)", D`$(6, 4)$`], ["v := Vektor(A, B)", D`$\vek{4\\3}$`], ["Lengde(v)", D`$5$`], ["Vinkel((1, 0), v)", D`$36,87°$`]]), t: D`GeoGebra skriver vektorer med koordinatene over hverandre. Det betyr det samme som $[4, 3]$.` }
    ], oppg: [
      { grad: 1, sp: D`$A=(3, -2)$ og $B=(-1, 1)$. Finn $\vec{AB}$, $\vec{BA}$ og avstanden mellom punktene.`, svar: D`$\vec{AB}=[-4, 3]$, $\vec{BA}=[4, -3]$, avstand 5.` },
      { grad: 3, sp: D`Finn en vektor med lengde 26 som peker motsatt vei av $[5, -12]$.`, svar: D`$|[5, -12]|=13$, så svaret er $-2\cdot[5, -12]=[-10, 24]$.` },
      { grad: 4, sp: D`En drone kan fly 15 m/s i stille luft. Det blåser 9 m/s fra vest, altså $[9, 0]$. Den skal 1200 m rett nord og tilbake. Hvor lang tid tar turen, og hvor lang tid ville den tatt uten vind? Forklar hvorfor sidevind alltid koster tid.`, svar: D`Den må styre med $[-9, y]$, $y=\sqrt{225-81}=12$. Farten nordover er 12 m/s begge veier: $\frac{2400}{12}=200$ s mot $\frac{2400}{15}=160$ s. En del av farten går med til å holde stand mot vinden, så mindre er igjen til å komme framover.` },
      { grad: 5, sp: D`Vis at midtpunktene på sidene i en *hvilken som helst* firkant er hjørner i et parallellogram. La posisjonsvektorene til hjørnene være $\vec{a}$, $\vec{b}$, $\vec{c}$ og $\vec{d}$.`, svar: D`Midtpunktene har posisjonsvektorene $\frac{1}{2}(\vec{a}+\vec{b})$, $\frac{1}{2}(\vec{b}+\vec{c})$, $\frac{1}{2}(\vec{c}+\vec{d})$ og $\frac{1}{2}(\vec{d}+\vec{a})$. Fra første til andre: $\frac{1}{2}(\vec{c}-\vec{a})$. Fra fjerde til tredje: $\frac{1}{2}(\vec{c}-\vec{a})$. To motstående sider er like vektorer, altså et parallellogram.` }
    ] },
/* ---------------------------------------------------------------- 11B */
  { navn: "Regler vi kan stole på", km: "KM3112", inn: [
      D`Kan man regne med piler som om de var tall? Noe går bra, annet gir ikke mening. Du kan ikke dele på en vektor, og det finnes ikke noe som er «større enn» for vektorer. Men addisjon og multiplikasjon med tall følger reglene du kjenner. Det er ikke noe vi kan ta for gitt. Det må bevises.`,
      { regel: D`For alle vektorer $\vec{a}$, $\vec{b}$, $\vec{c}$ og alle tall $s$, $t$:

        - $\vec{a}+\vec{b}=\vec{b}+\vec{a}$
        - $(\vec{a}+\vec{b})+\vec{c}=\vec{a}+(\vec{b}+\vec{c})$
        - $t(\vec{a}+\vec{b})=t\vec{a}+t\vec{b}$
        - $(s+t)\vec{a}=s\vec{a}+t\vec{a}$
        - $|t\vec{a}|=|t|\cdot|\vec{a}|$`, navn: "Regneregler for vektorer" },
      { eks: D`Bevis den tredje og den femte regelen.`, navn: "Bevis med koordinater", los: [
        D`La $\vec{a}=[x_1, y_1]$ og $\vec{b}=[x_2, y_2]$.`,
        D`$t(\vec{a}+\vec{b})=t[x_1+x_2,\ y_1+y_2]=[t(x_1+x_2),\ t(y_1+y_2)]$`,
        D`Koordinatene er *tall*, og for tall kan vi gange ut parenteser: $[tx_1+tx_2,\ ty_1+ty_2]=t\vec{a}+t\vec{b}$.`,
        D`Den femte: $|t\vec{a}|=\sqrt{(tx_1)^2+(ty_1)^2}=\sqrt{t^2(x_1^2+y_1^2)}=\sqrt{t^2}\cdot|\vec{a}|$. Og $\sqrt{t^2}=|t|$, ikke $t$, for $t$ kan være negativ.`] },
      D`Ser du mønsteret? Vektorreglene er de vanlige tallreglene brukt to ganger, en gang for hver koordinat. De tre andre bevises på samme måte, og det bør du gjøre selv én gang. Hver gang skal du kunne peke på det stedet i utregningen der en regel for *tall* blir brukt.

      Reglene kan også ses. $\vec{a}+\vec{b}$ og $\vec{b}+\vec{a}$ er to veier langs kantene i det samme parallellogrammet, og de ender i samme hjørne. En figur overbeviser oss om *hvorfor*, mens regningen gjør oss sikre på at det gjelder for *alle* vektorer, også de som ligger på samme linje og ikke danner noe parallellogram.

      Reglene har praktisk betydning. At rekkefølgen er likegyldig, betyr at du ender på samme sted om du går 300 meter mot nord og så 200 meter mot øst, eller tar etappene i motsatt rekkefølge. At $t$ kan ganges inn i parentesen, betyr at et kart i annen målestokk fortsatt viser riktige retninger: Alle vektorer blir ganget med det samme tallet.`,
      { regel: D`$\vec{a}\neq\vec{0}$ og $\vec{b}\neq\vec{0}$ er **parallelle** når $\vec{b}=t\vec{a}$ for et tall $t$. Med koordinater:

        $$\vec{a}\parallel\vec{b}\quad\Leftrightarrow\quad x_1y_2-x_2y_1=0$$`, navn: "Parallelle vektorer" },
      { eks: D`Bevis koordinatregelen for parallelle vektorer.`, navn: "Begge veier", los: [
        D`$\Rightarrow$: Er $\vec{b}=t\vec{a}$, er $x_2=tx_1$ og $y_2=ty_1$. Da er $x_1y_2-x_2y_1=tx_1y_1-tx_1y_1=0$.`,
        D`$\Leftarrow$: Anta at $x_1y_2=x_2y_1$. Minst en koordinat i $\vec{a}$ er ikke null. Si at $x_1\neq 0$, og la $t=\frac{x_2}{x_1}$.`,
        D`Da er $x_2=tx_1$, og $y_2=\frac{x_2y_1}{x_1}=ty_1$. Altså er $\vec{b}=t\vec{a}$.`,
        D`Er $x_1=0$, er $y_1\neq 0$, og vi gjør det samme med $t=\frac{y_2}{y_1}$.`] },
      D`Hvorfor ikke bare sammenligne brøkene $\frac{y_1}{x_1}$ og $\frac{y_2}{x_2}$? Fordi det kan bety å dele på null. Vektorene $[0, 3]$ og $[0, 5]$ er parallelle, men har ingen brøk å sammenligne. Regelen med produkter virker alltid.

      ### To retninger er nok
      I et bynett der gatene ligger skrått, kan du komme til alle hjørner ved å gå et antall kvartaler langs den ene gata og et antall langs den andre. Slik er det for vektorer også. Er $\vec{a}$ og $\vec{b}$ ikke parallelle, kan enhver vektor skrives som $s\vec{a}+t\vec{b}$, og det på bare én måte. Tallene $s$ og $t$ finner du ved å løse to likninger, en for hver koordinat.`,
      { eks: D`Skriv $\vec{v}=[8, 7]$ som $s\vec{a}+t\vec{b}$ når $\vec{a}=[2, 1]$ og $\vec{b}=[1, 2]$.`, navn: "Dekomponering", los: [
        D`$s[2, 1]+t[1, 2]=[2s+t,\ s+2t]$.`,
        D`To vektorer er like når begge koordinatene er like: $2s+t=8$ og $s+2t=7$.`,
        D`Den første gir $t=8-2s$. Innsatt: $s+16-4s=7$, så $s=3$ og $t=2$.`,
        D`$\vec{v}=3\vec{a}+2\vec{b}$. Kontroll: $[6, 3]+[2, 4]=[8, 7]$.`] },
      { f: rute({ x: [0, 9], y: [0, 8], k: 32, v: [[[0, 0], [2, 1], "", { f: "bla" }], [[2, 1], [4, 2], "", { f: "bla" }], [[4, 2], [6, 3], "3a", { f: "bla", tekst: true, midt: .1, ved: 1 }], [[6, 3], [7, 5], "", { f: "gronn" }], [[7, 5], [8, 7], "2b", { f: "gronn", tekst: true, midt: 0, ved: 1 }], [[0, 0], [8, 7], "v", { f: "rod", ved: 1 }]], alt: "Vektoren v som sum av tre a og to b" }), t: D`Tre steg langs $\vec{a}$ og to langs $\vec{b}$` },
      D`At det bare finnes *én* måte, er grunnlaget for mange vektorbevis: Har du skrevet samme vektor på to måter med $\vec{a}$ og $\vec{b}$, må tallene foran $\vec{a}$ være like, og tallene foran $\vec{b}$ også. Vi bruker det om to delkapitler.

      Ordet dekomponere betyr «dele opp». Fysikere gjør det hele tiden, og velger da nesten alltid to retninger som står vinkelrett på hverandre. En skiløper i en bakke deler tyngdekraften i én del langs bakken og én del rett inn i den. Bare den første gir fart. Koordinatene du har brukt hele tiden, er også en dekomponering, nemlig langs $[1, 0]$ og $[0, 1]$: $[4, 3]=4\cdot[1, 0]+3\cdot[0, 1]$.`
    ], oppg: [
      { grad: 1, sp: D`Skriv enklest mulig: $3(2\vec{a}-\vec{b})-2(\vec{a}-4\vec{b})$`, svar: D`$4\vec{a}+5\vec{b}$` },
      { grad: 2, sp: D`For hvilke $t$ er $[t, 6]$ og $[2,\ t+1]$ parallelle?`, svar: D`$t(t+1)-12=0$ gir $t=3$ eller $t=-4$.` },
      { grad: 3, sp: D`Bevis at $\vec{a}+\vec{b}=\vec{b}+\vec{a}$ og at $(s+t)\vec{a}=s\vec{a}+t\vec{a}$ ved å regne med koordinater. Skriv hvilken regel for tall du bruker.`, svar: D`$[x_1+x_2, y_1+y_2]=[x_2+x_1, y_2+y_1]$: rekkefølgen er likegyldig når vi legger sammen tall. $[(s+t)x, (s+t)y]=[sx+tx, sy+ty]$: vi ganger ut parenteser.` },
      { grad: 4, sp: D`Bevis at hvis $\vec{a}$ og $\vec{b}$ ikke er parallelle og $s\vec{a}+t\vec{b}=\vec{0}$, så er $s=t=0$.`, svar: D`Anta $s\neq 0$. Da er $\vec{a}=-\frac{t}{s}\vec{b}$, og vektorene er parallelle (eller $\vec{a}=\vec{0}$). Selvmotsigelse. Altså er $s=0$, og da er $t\vec{b}=\vec{0}$, så $t=0$.` },
      { grad: 5, sp: D`Når er $|\vec{a}+\vec{b}|=|\vec{a}|+|\vec{b}|$? Gjett først, og bevis så at venstre side aldri er størst. Du kan bruke at ingen omvei er kortere enn den rette linja.`, svar: D`Når de peker samme vei (eller en av dem er $\vec{0}$). $\vec{a}$, $\vec{b}$ og $\vec{a}+\vec{b}$ er sidene i en trekant (kanskje flatklemt). En side i en trekant er aldri lengre enn summen av de to andre, og likhet krever at trekanten er flat med pilene samme vei.` }
    ] },
/* ---------------------------------------------------------------- 11C */
  { navn: "Skalarproduktet", ferd: ["m12-skalarprodukt"], antall: [1, 1, 1, 1, 1], inn: [
      D`Trekker du en slede med tauet på skrå oppover, går bare en del av kraften med til å dra den framover. Trekker du rett opp, flytter den seg ikke. Vi trenger et tall som måler *hvor mye to vektorer drar i samme retning*. Det er skalarproduktet. «Skalar» er et annet ord for tall.

      I fysikken er dette tallet selve definisjonen på *arbeid*: Kraften $[120, 50]$ newton på en slede som flytter seg $[10, 0]$ meter, gjør arbeidet $120\cdot 10+50\cdot 0=1200$ joule. Den delen av kraften som peker rett opp, bidrar ikke, selv om den også gjør deg sliten.`,
      { regel: D`Når $\alpha$ er vinkelen mellom $\vec{a}$ og $\vec{b}$, fra 0° til 180°, er **skalarproduktet**

        $$\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cdot\cos(\alpha)$$

        Med koordinater er det

        $$\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2$$`, navn: "Skalarproduktet" },
      { rad: [
        { f: rute({ x: [0, 5], y: [0, 4], k: 34, akser: false, v: [[[0, 1], [4, 1], "a", { f: "bla", ved: -1 }], [[0, 1], [3, 3], "b", { f: "gronn", ved: 1 }]], alt: "Spiss vinkel" }), t: "Spiss vinkel: positivt" },
        { f: rute({ x: [0, 5], y: [0, 4], k: 34, akser: false, v: [[[1, 1], [5, 1], "a", { f: "bla", ved: -1 }], [[1, 1], [1, 4], "b", { f: "gronn", ved: 1 }]], ekstra: (X, Y) => rett(X, Y, [1, 1], [1, 0], [0, 1]), alt: "Rett vinkel" }), t: "Rett vinkel: null" },
        { f: rute({ x: [0, 5], y: [0, 4], k: 34, akser: false, v: [[[2, 1], [5, 1], "a", { f: "bla", ved: -1 }], [[2, 1], [0, 3], "b", { f: "gronn", ved: -1 }]], alt: "Stump vinkel" }), t: "Stump vinkel: negativt" }], t: D`Fortegnet til $\vec{a}\cdot\vec{b}$ er fortegnet til $\cos(\alpha)$.` },
      D`At to så ulike regnestykker gir samme tall, er slett ikke opplagt. Det ene bruker lengder og en vinkel, det andre bare koordinater. Nettopp derfor er skalarproduktet så nyttig: Vi regner ut det enkle og får vite det vanskelige.`,
      { eks: D`Bevis at de to formlene gir samme tall.`, navn: "Bevis med cosinussetningen", los: [
        D`Sett $\vec{a}$ og $\vec{b}$ i samme startpunkt. Den tredje siden i trekanten er $\vec{b}-\vec{a}$. Cosinussetningen fra 1T sier

          $|\vec{b}-\vec{a}|^2=|\vec{a}|^2+|\vec{b}|^2-2|\vec{a}|\cdot|\vec{b}|\cdot\cos(\alpha)$.`,
        D`Regn ut venstre side med koordinater:

          $(x_2-x_1)^2+(y_2-y_1)^2=x_2^2-2x_1x_2+x_1^2+y_2^2-2y_1y_2+y_1^2$.`,
        D`Kvadratene er $|\vec{a}|^2+|\vec{b}|^2$. Venstre side er altså $|\vec{a}|^2+|\vec{b}|^2-2(x_1x_2+y_1y_2)$.`,
        D`Sammenlign med linje 1. Alt er likt bortsett fra siste ledd, så $|\vec{a}|\cdot|\vec{b}|\cdot\cos(\alpha)=x_1x_2+y_1y_2$.`,
        D`Er vektorene parallelle, finnes det ingen trekant. Da er $\alpha$ lik 0° eller 180°, og tredje side er $|\vec{a}|-|\vec{b}|$ eller $|\vec{a}|+|\vec{b}|$ i lengde. Kvadrerer du, ser du at linje 1 stemmer også da.`] },
      { regel: D`- $\vec{a}\cdot\vec{b}=\vec{b}\cdot\vec{a}$
        - $\vec{a}\cdot(\vec{b}+\vec{c})=\vec{a}\cdot\vec{b}+\vec{a}\cdot\vec{c}$
        - $(t\vec{a})\cdot\vec{b}=t(\vec{a}\cdot\vec{b})$
        - $\vec{a}\cdot\vec{a}=|\vec{a}|^2$
        - $\vec{a}\perp\vec{b}\ \Leftrightarrow\ \vec{a}\cdot\vec{b}=0$ når ingen av dem er $\vec{0}$`, navn: "Regler for skalarproduktet" },
      D`Den andre regelen er den viktigste, for den lar oss gange ut parenteser. Med koordinater er beviset én linje: $x_1(x_2+x_3)+y_1(y_2+y_3)=(x_1x_2+y_1y_2)+(x_1x_3+y_1y_3)$. Den siste regelen følger av at $\cos(\alpha)=0$ bare når $\alpha=90°$. Vinkelrette vektorer kalles **ortogonale**.

      Én regel fra tallregningen mangler: Du kan *ikke* forkorte. Fra $\vec{a}\cdot\vec{b}=\vec{a}\cdot\vec{c}$ følger det ikke at $\vec{b}=\vec{c}$, bare at $\vec{a}\cdot(\vec{b}-\vec{c})=0$, altså at $\vec{a}$ står vinkelrett på differansen.

      ### Lengden av en sum
      Fordi vi kan gange ut parenteser og $\vec{a}\cdot\vec{a}=|\vec{a}|^2$, får vi en slags kvadratsetning for vektorer:

      $$|\vec{a}+\vec{b}|^2=|\vec{a}|^2+2\vec{a}\cdot\vec{b}+|\vec{b}|^2$$

      Står vektorene vinkelrett på hverandre, faller det midterste leddet bort, og det som blir igjen, er Pytagoras. Skal du finne lengden av en sum når du bare kjenner lengdene og vinkelen, begynner du altså med å regne ut *kvadratet* av lengden og tar roten til slutt. Er vinkelen stump, er det midterste leddet negativt, og summen blir kortere enn Pytagoras tilsier. To hunder som drar i hver sin retning, hjelper hverandre dårlig.`,
      { eks: D`Finn vinkel $A$ i trekanten med $A=(1, 1)$, $B=(5, 2)$ og $C=(2, 5)$.`, navn: "En vinkel", los: [
        D`$\vec{AB}=[4, 1]$ og $\vec{AC}=[1, 4]$. Begge må starte i $A$.`,
        D`$\vec{AB}\cdot\vec{AC}=4\cdot 1+1\cdot 4=8$, og begge lengdene er $\sqrt{17}$.`,
        D`$\cos(A)=\frac{8}{\sqrt{17}\cdot\sqrt{17}}=\frac{8}{17}$, så $A\approx 61,9°$.`] },
      { eks: D`I kapittel 6 påsto vi at to linjer med stigningstall $k_1$ og $k_2$ står vinkelrett på hverandre når $k_1\cdot k_2=-1$. Bevis det.`, navn: "Det korte beviset", los: [
        D`En linje med stigningstall $k$ går 1 bort og $k$ opp. Den har altså retningen $[1, k]$.`,
        D`Linjene er vinkelrette når $[1, k_1]\cdot[1, k_2]=0$, altså $1+k_1k_2=0$.`,
        D`Det er det samme som $k_1k_2=-1$, og vi har brukt $\Leftrightarrow$ hele veien. Derfor gjelder det begge veier.`] },
      { feil: D`$[3, 1]\cdot[2, 4]=[6, 4]$.`, rett: D`Skalarproduktet er et *tall*: $3\cdot 2+1\cdot 4=10$. Får du en vektor, har du glemt å legge sammen.` }
    ], oppg: [
      { grad: 2, sp: D`$|\vec{a}|=3$, $|\vec{b}|=2$, og vinkelen mellom dem er 60°. Finn $\vec{a}\cdot\vec{b}$ og $|\vec{a}-2\vec{b}|$.`, svar: D`$\vec{a}\cdot\vec{b}=3$. $|\vec{a}-2\vec{b}|^2=9-4\cdot 3+4\cdot 4=13$, så lengden er $\sqrt{13}$.` },
      { grad: 3, sp: D`Nigardsbreen er ca. 9 km lang og går fra omtrent 1955 til 389 meter over havet. Tenk deg at den heller jevnt. En isblokk har tyngden $\vec{G}=[0, -90]$ (kN). Finn en enhetsvektor nedover langs breen, og bruk skalarproduktet til å finne hvor stor del av tyngden som drar isen nedover.`, svar: D`$\sin(\alpha)=\frac{1566}{9000}\approx 0,174$, $\cos(\alpha)\approx 0,985$. Enhetsvektoren er $[0,985;\ -0,174]$. $\vec{G}\cdot\vec{e}\approx 15,7$ kN, altså omtrent 17 % av tyngden.` },
      { grad: 4, sp: D`Bevis at diagonalene i en rombe står vinkelrett på hverandre. Kall to nabosider $\vec{a}$ og $\vec{b}$. Hvor bruker du at sidene er like lange?`, svar: D`Diagonalene er $\vec{a}+\vec{b}$ og $\vec{a}-\vec{b}$. $(\vec{a}+\vec{b})\cdot(\vec{a}-\vec{b})=|\vec{a}|^2-|\vec{b}|^2=0$ fordi $|\vec{a}|=|\vec{b}|$. Det er i siste likhetstegn.` },
      { grad: 5, sp: D`Bevis at $|\vec{a}\cdot\vec{b}|\leq|\vec{a}|\cdot|\vec{b}|$. Bruk det til å vise at $(3x+4y)^2\leq 25(x^2+y^2)$, og finn største verdi av $3x+4y$ på sirkelen $x^2+y^2=1$.`, svar: D`$|\cos(\alpha)|\leq 1$. Med $\vec{a}=[3, 4]$ og $\vec{b}=[x, y]$ gir kvadrering ulikheten. På sirkelen er $3x+4y\leq 5$, med likhet når $[x, y]$ peker samme vei som $[3, 4]$: $x=0,6$ og $y=0,8$.` }
    ] },
/* ---------------------------------------------------------------- 11D */
  { navn: "Geometri ved regning", ferd: ["m12-vektorgeometri"], antall: [1, 1, 1, 1, 1], inn: [
      D`I over to tusen år ble geometri bevist med passer, linjal og gode ideer. Vektorer gir en annen vei. Du velger to sider i figuren, kaller dem $\vec{a}$ og $\vec{b}$, og skriver alt annet med dem. Så regner du. Ideen du måtte finne før, kommer ofte ut av regningen av seg selv.`,
      { regel: D`**Midtpunktet** $M$ på $AB$: $\vec{OM}=\frac{1}{2}(\vec{OA}+\vec{OB})$. Koordinatene er gjennomsnittet.

        **Delingspunkt:** Er $AD:DB=m:n$, så er $\vec{AD}=\frac{m}{m+n}\vec{AB}$.

        **Arealet** av trekanten som $\vec{a}=[x_1, y_1]$ og $\vec{b}=[x_2, y_2]$ spenner ut, er

        $$T=\frac{1}{2}|x_1y_2-x_2y_1|$$`, navn: "Tre verktøy" },
      D`Midtpunktet er lett å begrunne: Gå til $A$, og så halve veien mot $B$. Det er $\vec{OA}+\frac{1}{2}(\vec{OB}-\vec{OA})$, og det forkortes til gjennomsnittet. I delingspunktet er det nevneren folk tar feil av. Er forholdet $2:3$, er det *fem* deler i alt, og du skal gå $\frac{2}{5}$ av veien.

      Arealformelen ser rar ut. Uttrykket $x_1y_2-x_2y_1$ kjenner du fra 11B, der det var null for parallelle vektorer. Det passer, for da er trekanten klemt flat.`,
      { eks: D`Bevis arealformelen.`, navn: "Bevis", los: [
        D`Arealsetningen fra 1T: $T=\frac{1}{2}|\vec{a}|\cdot|\vec{b}|\cdot\sin(\alpha)$. Kvadrer, og bruk $\sin^2(\alpha)=1-\cos^2(\alpha)$:

          $4T^2=|\vec{a}|^2|\vec{b}|^2-|\vec{a}|^2|\vec{b}|^2\cos^2(\alpha)=|\vec{a}|^2|\vec{b}|^2-(\vec{a}\cdot\vec{b})^2$.`,
        D`Sett inn koordinater: $4T^2=(x_1^2+y_1^2)(x_2^2+y_2^2)-(x_1x_2+y_1y_2)^2$.`,
        D`Gang ut. $x_1^2x_2^2$ og $y_1^2y_2^2$ faller bort, og det står igjen

          $x_1^2y_2^2+x_2^2y_1^2-2x_1x_2y_1y_2=(x_1y_2-x_2y_1)^2$.`,
        D`Altså er $4T^2=(x_1y_2-x_2y_1)^2$. Siden $T\geq 0$, er $2T=|x_1y_2-x_2y_1|$.`] },
      { eks: D`En **median** går fra et hjørne til midten av motsatt side. Bevis at de tre medianene i en trekant møtes i ett punkt.`, navn: "Medianene", los: [
        D`Kall $\vec{AB}=\vec{a}$ og $\vec{AC}=\vec{b}$. Midtpunktet $M$ på $BC$ har $\vec{AM}=\frac{1}{2}\vec{a}+\frac{1}{2}\vec{b}$.`,
        D`Gå $\frac{2}{3}$ av medianen fra $A$. Da er du i punktet $G$ med $\vec{AG}=\frac{2}{3}\vec{AM}=\frac{1}{3}\vec{a}+\frac{1}{3}\vec{b}$.`,
        D`Medianen fra $B$ går til midten $N$ av $AC$: $\vec{BN}=\frac{1}{2}\vec{b}-\vec{a}$. Gå $\frac{2}{3}$ av den:

          $\vec{AB}+\frac{2}{3}\vec{BN}=\vec{a}+\frac{1}{3}\vec{b}-\frac{2}{3}\vec{a}=\frac{1}{3}\vec{a}+\frac{1}{3}\vec{b}$.`,
        D`Det er samme punkt. Bytter vi om $\vec{a}$ og $\vec{b}$, får vi det samme for medianen fra $C$. Alle tre går altså gjennom $G$.`] },
      { f: rute({ x: [0, 9], y: [0, 7], k: 34, akser: false, flate: [[[[1, 1], [8, 1], [3, 6]], "gul", .22]], v: [[[1, 1], [8, 1], "a", { f: "bla", ved: -1 }], [[1, 1], [3, 6], "b", { f: "gronn", ved: 1, midt: .32 }], [[8, 1], [3, 6], "", { f: "graa", pil: false }], [[1, 1], [5.5, 3.5], "", { f: "rod", pil: false, b: 2.2 }], [[8, 1], [2, 3.5], "", { f: "rod", pil: false, b: 2.2 }], [[3, 6], [4.5, 1], "", { f: "rod", pil: false, b: 2.2 }]], p: { A: [1, 1, -9, 6], B: [8, 1, 9, 6], C: [3, 6, 0, -9], M: [5.5, 3.5, 9, -5], N: [2, 3.5, -9, -3], G: [4, 2.667, 12, 20] }, alt: "En trekant med tre medianer som møtes i G" }), t: D`Medianene møtes i $G$, to tredeler ut fra hvert hjørne. $G$ er **tyngdepunktet**: Klipper du trekanten ut av papp, balanserer den der.` },
      D`Legg merke til hva beviset *ikke* inneholder: Ingen koordinater, ingen spesiell trekant og ingen måling. $\vec{a}$ og $\vec{b}$ kan være hva som helst, så lenge de ikke er parallelle.

      ### Oppskrift på et vektorbevis
      Tegn figuren, og velg to vektorer som ikke er parallelle, gjerne to sider fra samme hjørne. Skriv så det du *vet*, med dem. Skriv til slutt det du vil *vise*, som en påstand om vektorer: At to linjestykker er parallelle og like lange, betyr at vektorene er like. At tre punkter ligger på linje, betyr at to vektorer er parallelle. At noe er vinkelrett, betyr at skalarproduktet er null. Da er resten regning. Velger du startvektorene klønete, blir regningen lang, men svaret blir det samme.

      ### Areal av hva som helst
      Når NVE oppgir at Nigardsbreen er 44,9 km², har ingen målt med ruteark. Kartet bygger på laserskanning fra fly i august 2020. På et digitalt kart kan et omriss lagres som en lang rekke punkter med koordinater, og da kan et program regne ut arealet: Del området i trekanter fra ett punkt, og legg arealene sammen, *med fortegn*. Trekanter som gås mot klokka, teller positivt, de andre negativt. Dermed trekkes det som ligger utenfor, automatisk fra. Her er hele programmet, prøvd på en liten femkant:`,
      { f: kode(["P = [(0, 0), (4, 1), (5, 4), (2, 6), (-1, 3)]", "", "S = 0", "for i in range(len(P)):", "    x1, y1 = P[i]", "    x2, y2 = P[i - 1]", "    S = S + x2*y1 - x1*y2", "", "print(abs(S)/2)"], { ut: ["22.5"] }), t: D`P[i - 1] er punktet før. For $i=0$ gir P[-1] det siste punktet, så omrisset blir lukket.` },
      D`Er alle punktene i kilometer, blir svaret i kvadratkilometer. Usikkerheten ligger ikke i matematikken, men i omrisset. Hvor går grensen når breen er dekket av stein eller snø? Det må et menneske avgjøre.`
    ], oppg: [
      { grad: 1, sp: D`$A=(-2, 5)$ og $B=(6, 1)$. Finn midtpunktet på $AB$, og punktet som ligger en firedel av veien fra $A$ til $B$.`, svar: D`$(2, 3)$ og $(0, 4)$` },
      { grad: 3, sp: D`Bevis at linjestykket mellom midtpunktene på to av sidene i en trekant er parallelt med den tredje siden og halvparten så langt.`, svar: D`Med $\vec{AB}=\vec{a}$ og $\vec{AC}=\vec{b}$ går linjestykket fra $\frac{1}{2}\vec{a}$ til $\frac{1}{2}\vec{b}$. Vektoren er $\frac{1}{2}(\vec{b}-\vec{a})=\frac{1}{2}\vec{BC}$.` },
      { grad: 4, sp: D`$A=(1, 2)$, $B=(6, 3)$ og $C=(3, 7)$. a) Finn arealet av trekanten. b) Finn alle punkter $D$ på $x$-aksen slik at trekanten $ABD$ har samme areal. c) Hva har de to punktene med linja $AB$ å gjøre?`, svar: svar(D`$\frac{1}{2}|5\cdot 5-2\cdot 1|=11,5$`, D`$D=(x, 0)$: $|5\cdot(-2)-(x-1)\cdot 1|=23$ gir $|x+9|=23$, så $x=14$ eller $x=-32$.`, D`De ligger på hver sin side av $AB$, like langt fra linja. Midtpunktet, $(-9, 0)$, er der $AB$ krysser $x$-aksen.`) },
      { grad: 5, sp: D`I trekanten $ABC$ ligger $D$ på $BC$ med $BD:DC=2:1$, og $E$ er midten av $AC$. $AD$ og $BE$ møtes i $F$. Finn hvor stor del av $AD$ som er $AF$. Bruk at en vektor bare kan skrives med $\vec{a}$ og $\vec{b}$ på én måte.`, svar: D`$\vec{AD}=\frac{1}{3}\vec{a}+\frac{2}{3}\vec{b}$. $\vec{AF}=s\vec{AD}$, og $\vec{AF}=\vec{a}+t\left(\frac{1}{2}\vec{b}-\vec{a}\right)$. Like tall foran: $\frac{s}{3}=1-t$ og $\frac{2s}{3}=\frac{t}{2}$. Det gir $t=\frac{4s}{3}$ og $s=\frac{3}{5}$. $AF$ er $\frac{3}{5}$ av $AD$.` }
    ] },
/* ---------------------------------------------------------------- 11E */
  { navn: "Test deg selv", km: "KM3112", inn: [
      D`En vektoroppgave er sjelden vanskelig å *regne*. Det vanskelige er å oversette spørsmålet. Derfor lønner det seg å kjenne igjen ordene.`,
      { tab: [["I teksten", "Med vektorer"], ["avstand, fart, hvor stor", D`$|\vec{v}|$`], ["på linje, parallell, samme retning", D`$\vec{b}=t\vec{a}$`], ["rett vinkel, normalt på, kortest vei", D`$\vec{a}\cdot\vec{b}=0$`], ["vinkelen mellom", D`$\cos(\alpha)=\frac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}$`], ["areal", D`$\frac{1}{2}|x_1y_2-x_2y_1|$`], ["finn punktet", D`posisjonsvektoren $\vec{OP}$`]], t: "Fra ord til vektor" },
      D`Skal du finne et *punkt*, er rådet alltid det samme: Start i origo, gå til et punkt du kjenner, og fortsett langs en vektor du kjenner. $\vec{OP}=\vec{OA}+\vec{AP}$. Koordinatene til punktet er de samme som koordinatene til posisjonsvektoren.

      Skal du finne en *ukjent koordinat*, er rådet også fast: Gi den et navn, skriv ned vektorene med navnet i, og bruk opplysningen i teksten til å lage en likning. «Rett vinkel» gir én likning. «Parallelle» gir én likning. «Like vektorer» gir to, en for hver koordinat. Tell ukjente og likninger før du begynner å regne. Er det flere ukjente enn likninger, har du oversett noe i teksten.`,
      { eks: D`En strand følger en rett linje gjennom $A=(0, 0)$ med retningen $\vec{r}=[3, 1]$. En båt ligger i $P=(4, 8)$. Alle mål er i hundre meter. Hvor på stranda er det kortest å ro, og hvor langt er det?`, navn: "Korteste vei til land", los: [
        D`Kall landingspunktet $F$. Det ligger på linja, så $\vec{OF}=t[3, 1]=[3t, t]$.`,
        D`$\vec{PF}=[3t-4,\ t-8]$. Veien er kortest når $\vec{PF}\perp\vec{r}$.`,
        D`$3(3t-4)+1(t-8)=0$ gir $10t=20$, så $t=2$ og $F=(6, 2)$.`,
        D`$|\vec{PF}|=|[2, -6]|=\sqrt{40}\approx 6,3$, altså omtrent 630 meter.`,
        D`Kontroll med derivasjon: Kvadratet av avstanden er $(3t-4)^2+(t-8)^2=10t^2-40t+80$. Den deriverte, $20t-40$, er null for $t=2$. Samme svar.`] },
      { f: rute({ x: [-1, 9], y: [-1, 9], k: 29, v: [[[0, 0], [3, 1], "r", { f: "bla", ved: 1 }], [[4, 8], [6, 2], "PF", { f: "rod", ved: -1 }]], kurve: [{ r: t => [3 * t, t], fra: -.3, til: 2.95, farge: "graa" }], p: { P: [4, 8, -9, -4], F: [6, 2, 8, 20], A: [0, 0, -8, -8] }, ekstra: (X, Y) => rett(X, Y, [6, 2], [-3, -1], [-1, 3], .5), alt: "Korteste vei fra en båt til en rett strandlinje" }), t: "Den korteste veien står vinkelrett på stranda." },
      D`Her møttes to deler av boka. Det korteste punktet kan finnes med en rett vinkel eller med en derivert som er null, og begge veier fører til likningen $10t=20$. Det er ikke tilfeldig. Den deriverte av kvadratet av avstanden *er* to ganger skalarproduktet, og det kan du kontrollere i utregningen over. Når to så ulike metoder gir samme svar, har du dessuten fått en gratis kontroll. På en eksamen er det en god bruk av de siste minuttene: Regn oppgaven en gang til, men på en *annen* måte. Gjør du det på samme måte, gjør du lett den samme feilen.

      ### Vanlige snubletråder
      Tegn alltid en skisse, også når oppgaven kan regnes uten. Skissen avslører de fire vanligste feilene. For det første fortegnet: $\vec{PF}$ og $\vec{FP}$ peker hver sin vei. For det andre startpunktet: Skal du finne en vinkel i et hjørne, må *begge* vektorene starte i hjørnet. Tar du $\vec{AB}$ og $\vec{BC}$, får du 180° minus vinkelen. For det tredje enheten: Er rutene hundre meter, må svaret ganges med hundre, og er det et areal, med ti tusen. For det fjerde nullvektoren: Alle formler med vinkel krever at begge vektorene har en lengde.

      Husk til slutt at $\vec{a}\cdot\vec{b}$ er et tall, mens $\vec{a}+\vec{b}$ og $t\vec{a}$ er vektorer. Et uttrykk som $\vec{a}\cdot\vec{b}+\vec{c}$ gir ingen mening. Spør for hvert ledd: Er dette et tall eller en vektor? Da oppdager du de fleste skrivefeilene før de blir regnefeil.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$\vec{a}=[2, -5]$ og $\vec{b}=[10, 4]$. Finn $\vec{a}\cdot\vec{b}$. Hva forteller svaret?`, svar: D`$20-20=0$. Vektorene står vinkelrett på hverandre.` },
      { grad: 2, sp: UTEN + D`Tre hjørner i et parallellogram $ABCD$ er $A=(1, 1)$, $B=(5, 2)$ og $C=(7, 5)$. Finn $D$ og arealet.`, svar: D`$\vec{AD}=\vec{BC}=[2, 3]$, så $D=(3, 4)$. $\vec{AB}=[4, 1]$, arealet er $|4\cdot 3-2\cdot 1|=10$.` },
      { grad: 3, sp: UTEN + D`Punktene $A=(-1, 0)$, $B=(5, 2)$ og $C=(3, 8)$ er hjørner i en trekant. Vis at den er rettvinklet og likebeint, og finn arealet.`, svar: D`$\vec{BA}=[-6, -2]$ og $\vec{BC}=[-2, 6]$. Skalarproduktet er $12-12=0$, og begge lengdene er $\sqrt{40}$. Arealet er $\frac{1}{2}\cdot 40=20$.` },
      { grad: 4, sp: UTEN + D`Bevis Thales' setning: Er $AB$ diameter i en sirkel og $C$ et annet punkt på sirkelen, er vinkel $C$ rett. Legg sentrum i origo, og bruk $\vec{OA}=\vec{a}$ og $\vec{OC}=\vec{c}$.`, svar: D`$\vec{OB}=-\vec{a}$. $\vec{CA}=\vec{a}-\vec{c}$ og $\vec{CB}=-\vec{a}-\vec{c}$. Skalarproduktet blir $-|\vec{a}|^2+|\vec{c}|^2=0$, for begge er radius.` },
      { grad: 4, sp: MED + D`En drone skal fra $(0, 0)$ til $(3, 4)$ (i km). Farten i luft er 50 km/t, og vinden er $[-10, 0]$ km/t. Finn vektoren den må styre med, og hvor lang tid turen tar.`, svar: D`Farten over bakken må være $k[3, 4]$. Styrevektor: $[3k+10, 4k]$ med lengde 50: $25k^2+60k-2400=0$, $k\approx 8,67$. Styrevektor $\approx[36,0;\ 34,7]$. Tid $\frac{1}{k}\approx 0,115$ t, omtrent 7 minutter.` },
      { grad: 5, sp: UTEN + D`Finn alle vektorer $[x, y]$ med lengde 5 som har skalarprodukt 10 med $[1, 3]$. Tolk svaret geometrisk.`, svar: D`$x=10-3y$ innsatt i $x^2+y^2=25$: $10y^2-60y+75=0$, så $y=3\pm\frac{\sqrt{6}}{2}$ og $x=1\mp\frac{3\sqrt{6}}{2}$. Punktene er skjæringen mellom en sirkel og en linje vinkelrett på $[1, 3]$. Vinkelen mellom vektorene er den samme i begge tilfellene.` }
    ] }
  ],
  sam: [
    D`$\vec{AB}$ er slutt minus start. $|[x, y]|=\sqrt{x^2+y^2}$.`,
    D`Legg sammen vektorer koordinat for koordinat. Lengder kan ikke legges sammen på samme måte.`,
    D`Parallelle: $\vec{b}=t\vec{a}$, eller $x_1y_2-x_2y_1=0$.`,
    D`$\vec{a}\cdot\vec{b}=|\vec{a}||\vec{b}|\cos(\alpha)=x_1x_2+y_1y_2$. Det er et tall, og det er null når vektorene er vinkelrette.`,
    D`Trekantareal: $\frac{1}{2}|x_1y_2-x_2y_1|$. Midtpunkt: gjennomsnittet av koordinatene.`,
    D`I bevis: Kall to sider $\vec{a}$ og $\vec{b}$, og skriv alt med dem.`
  ],
  samf: rute({ x: [0, 14], y: [0, 5], k: 38, akser: false, v: [[[0, 1], [4, 0], "a", { f: "bla", ved: 1 }], [[4, 0], [6, 3], "b", { f: "gronn", ved: 1 }], [[0, 1], [6, 3], "a + b", { f: "rod", tekst: true, ved: 1 }], [[8, 1], [13, 1], "a", { f: "bla", ved: -1 }], [[8, 1], [11, 5], "b", { f: "gronn", ved: 1 }], [[11, 5], [11, 1], "", { f: "graa", pil: false, stiplet: true }]], ekstra: (X, Y) => tx(X(8.95), Y(1) - 10, "α", { s: 17 }) + tx(X(11) + 10, Y(3), "a · b er et tall", { s: 17, a: "start" }), alt: "Sum av to vektorer, og vinkelen mellom to vektorer", maks: 640 })
}
]];
}
