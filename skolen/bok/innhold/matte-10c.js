/* Matte 10, kapittel 3: Rette linjer og parabler. Tegnesakene og tallene i rammen står i matte-10.js.
   Prismodellen for voksensykler: x er prisen i hundre kroner, og det selges 15 - x sykler per salgsdag. Inntekten er x(15 - x) hundre kroner: 900 kr gir 5400, 750 kr gir 5625 (størst), 700 og 800 gir 5600. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
const PRIS = (ekstra, o = {}) => graf({ x: [0, 16], y: [0, 65], b: 440, h: 300, steg: 1, vis: 2, stegY: 10, xnavn: "pris (hundre kr)", ynavn: "hundre kr", f: [{ f: x => x * (15 - x) }], maks: 480, ...o }, ekstra);
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Rette linjer og parabler", laer: [
    "Finne endringen per enhet fra graf, tabell, to punkter og tekst",
    "Sette opp en lineær funksjon og forklare hva tallene i den betyr",
    "Finne symmetrilinja og topp- eller bunnpunktet til en parabel",
    "Finne nullpunkter ved å faktorisere",
    "Forklare og bruke andregradsformelen"],
  inn: [D`I november kom kulda. Den andre salgsdagen, lørdag 22. november, solgte de tre sykler. Malene mente at voksensyklene var for dyre. Jesper mente at de var for billige, for i oktober hadde de gått på en time. Ingen av dem hadde noe annet å vise til enn det de følte.

    Amira foreslo å spørre. På en skolekveld spurte de alle som kom innom, om hva de ville gitt for en brukt voksensykkel, og regnet svarene om til en enkel sammenheng: *For hver hundrelapp prisen øker, mister vi én kunde på en salgsdag.* Er prisen 900 kroner, kan de regne med 6 kunder. Er den 1000, blir det 5.

    Da kan spørsmålet regnes ut. Hvilken pris gir mest i kassa? Svaret ligger på en kurve som du snart kan finne toppen på.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Endring per enhet", ferd: ["m10-stigning"], antall: [0, 1, 1, 1, 0], inn: [
      D`En reparasjon på 2 timer kostet 400 kroner, og en på 5 timer kostet 850. Tre timer til kostet 450 kroner mer. Da kostet *hver* av de tre timene 150 kroner. Dette tallet, hvor mye $y$ endrer seg når $x$ øker med 1, heter **endring per enhet**.

      I 9. klasse fant du stigningstallet ved å gå én rute bort og telle hvor langt linja gikk opp. Nå skal du klare det uten figur, med to vilkårlige punkter. Tegner du punktene $(2,400)$ og $(5,850)$ og trekker linja gjennom dem, ser du det samme tallet som hvor bratt linja er. Derfor heter det også **stigningstallet** til linja.`,
      { f: graf({ x: [0, 7], y: [0, 1100], b: 420, h: 280, steg: 1, stegY: 200, xnavn: "timer", ynavn: "kr", f: [{ f: x => 150 * x + 100 }], punkt: [{ x: 2, y: 400, farge: "rod" }, { x: 5, y: 850, farge: "rod" }], linje: [{ x1: 2, y1: 400, x2: 5, y2: 400, farge: "oransje" }, { x1: 5, y1: 400, x2: 5, y2: 850, farge: "gronn" }] }, M => tx(M.X(3.5), M.Y(400) + 20, "3 timer", { f: "oransje" }) + tx(M.X(5) + 9, M.Y(620) + 5, "450 kr", { f: "gronn", a: "start" })), t: "450 kroner fordelt på 3 timer er 150 kroner per time." },
      { regel: D`Går en rett linje gjennom $(x_1,y_1)$ og $(x_2,y_2)$, er stigningstallet

        $$a=\frac{\text{endring i }y}{\text{endring i }x}=\frac{y_2-y_1}{x_2-x_1}$$

        Enheten til svaret er enheten på $y$-aksen *per* enheten på $x$-aksen.`, navn: "Stigningstall" },
      D`Hvorfor deler vi på endringen i $x$? Fordi vi vil vite hva som skjer på *én* enhet, og ikke på alle tre. Det er det samme som å regne ut en kilopris.

      Rekkefølgen på punktene betyr ingenting, så lenge du bruker den samme over og under streken: $\frac{400-850}{2-5}=\frac{-450}{-3}=150$.`,
      { eks: D`Strømmåleren på verkstedet viste 1240 kWh den 1. november og 1690 kWh den 1. desember. Vanntanken sto på 180 liter kl. 10 og 60 liter kl. 14 mens den ble tømt. Finn endringen per enhet.`, los: [
        D`Strøm: $\frac{1690-1240}{30}=\frac{450}{30}=15$ kWh per dag.`,
        D`Vann: $\frac{60-180}{14-10}=\frac{-120}{4}=-30$ liter per time. Minustegnet betyr at det blir mindre.`,
        D`Begge er *gjennomsnitt*. Måleren vet ikke om de brukte like mye strøm hver dag.`] },
      D`### Stige, synke eller stå stille
      Er stigningstallet *positivt*, går linja oppover når du leser fra venstre mot høyre. Er det *negativt*, går den nedover. Er det *null*, er linja vannrett, og $y$ er den samme hele tiden. En loddrett linje har ikke noe stigningstall. Der er endringen i $x$ null, og null kan du ikke dele på.

      ### Les aksene, ikke rutene
      En linje kan se slak ut og likevel ha et stort stigningstall. Det er vanlig å velge aksene slik at en endring ser stor eller liten ut, både i reklame og i nyheter. Les derfor av to punkter med tall, og regn. Her er den samme sammenhengen tegnet to ganger:`,
      { rad: [{ f: graf({ x: [0, 5], y: [0, 100], b: 210, h: 190, steg: 1, stegY: 20, f: [{ f: x => 10 * x + 20 }], maks: 230 }), t: D`$y$-aksen til 100` }, { f: graf({ x: [0, 5], y: [0, 500], b: 210, h: 190, steg: 1, stegY: 100, f: [{ f: x => 10 * x + 20 }], maks: 230 }), t: D`$y$-aksen til 500` }], t: "Stigningstallet er 10 i begge. Bare aksene er forskjellige." },
      { feil: D`Linja går gjennom $(1,30)$ og $(4,90)$. $a=\frac{4-1}{90-30}=0,05$.`, rett: D`Brøken er snudd. Endringen i $y$ skal stå øverst: $\frac{90-30}{4-1}=20$. Er $y$ kroner og $x$ timer, sier enheten det: kroner *per* time er kroner delt på timer.` },
      { tenk: D`I en tabell er $x$: 0, 2, 5, 9 og $y$: 4, 10, 19, 31. Er sammenhengen lineær? Forskjellene i $y$ er 6, 9 og 12.`, svar: D`Ja. $x$ øker ikke like mye hver gang, så du må dele: $\frac{6}{2}=\frac{9}{3}=\frac{12}{4}=3$. Endringen per enhet er 3 hele veien.` }
    ], oppg: [
      O(1, D`Finn stigningstallet til linja gjennom de to punktene: a) $(1,2)$ og $(4,11)$ b) $(0,8)$ og $(2,2)$ c) $(-2,5)$ og $(6,5)$`, D`a) 3 b) $-3$ c) 0, linja er vannrett`),
      O(1, D`Hva er endringen per enhet, med riktig enhet? a) 12 L maling dekker 96 m². b) En plante vokser fra 14 cm til 26 cm på 8 uker.`, D`a) 8 m² per liter b) 1,5 cm per uke`),
      O(2, D`Kassa til Runde to hadde 8180 kr ved slutten av oktober og 10 640 kr ved slutten av november. I januar og februar gikk den fra 7940 kr til 7700 kr. Finn endringen per måned i hver periode.`, D`2460 kr per måned i november. $\frac{7700-7940}{2}=-120$ kr per måned i januar og februar.`),
      O(2, D`Et skilt langs veien sier 8 % stigning. Hvor mange meter opp kommer du på 250 meter bortover? Hva er stigningstallet?`, D`20 m. Stigningstallet er 0,08.`),
      O(3, D`Finn feilen: «Tanken hadde 50 L etter 2 minutter og 20 L etter 8 minutter. $\frac{50-20}{8-2}=5$, så den øker med 5 L per minutt.»`, D`Punktene er tatt i ulik rekkefølge over og under. $\frac{20-50}{8-2}=-5$: Den *minker* med 5 L per minutt.`),
      O(3, D`Punktene $(1,3)$, $\;(4,9)$ og $(k,21)$ ligger på samme linje. Finn $k$.`, D`Stigningstallet er 2. Fra 9 til 21 er 12 opp, altså 6 bort: $k=10$.`),
      O(4, D`Tabellen viser hvor langt en syklist har kommet: 0 min: 0 km, 10 min: 4 km, 25 min: 8,5 km, 40 min: 14,5 km. Finn farten i hver del i km per minutt. I hvilken del gikk det fortest, og hva var gjennomsnittet for hele turen i km/t?`, D`0,4, $\;0,3$ og 0,4 km per minutt. Like fort i første og siste del. $\frac{14,5}{40}\cdot 60=21,75$ km/t.`),
      O(5, D`Bruk stigningstall til å vise at $A(0,0)$, $\;B(6,2)$ og $C(9,3)$ ligger på linje. Flytt så $C$ rett opp til høyden 3,1. Hvordan kan du se at punktene *nesten* ligger på linje?`, D`$\frac{2}{6}=\frac{1}{3}$ og $\frac{3}{9}=\frac{1}{3}$. Med 3,1 i stedet for 3 blir det $\frac{3,1}{9}\approx 0,344$ mot $0,333$. Tallene er nesten, men ikke helt, like.`)
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Lineære funksjoner", ferd: ["m10-lineare"], antall: [1, 1, 1, 1, 1], inn: [
      D`Prisen på en reparasjon er 100 kroner pluss 150 kroner for hver time. Skriver vi $x$ for antall timer, er prisen $150x+100$. Til hver verdi av $x$ hører det *nøyaktig én* pris. En slik sammenheng kalles en **funksjon**. Vi kan gi den et navn, for eksempel $f$, og skrive

      $$f(x)=150x+100$$

      $f(3)$ leses «f av 3» og betyr verdien når $x$ er 3: $f(3)=150\cdot 3+100=550$. Det er *ikke* $f$ ganger 3.

      En **lineær funksjon** har formen $f(x)=ax+b$. Grafen er en rett linje, fordi endringen per enhet er den samme overalt. Tallet $a$ er stigningstallet. Tallet $b$ heter **konstantleddet** og er verdien når $x=0$. Der krysser linja $y$-aksen.`,
      { tab: [["Du har", "Finn a", "Finn b"], ["en graf", "to tydelige punkter", D`der linja krysser $y$-aksen`], ["en tabell", D`endring i $y$ delt på endring i $x$`, D`verdien for $x=0$, eller regn deg bakover`], ["en tekst", "det som gjentas per enhet", "det som kommer én gang"], ["to punkter", "formelen", "sett inn et av punktene"]], t: "Fire veier til samme funksjon." },
      { eks: D`Finn funksjonen til linja gjennom $(2,7)$ og $(6,-5)$.`, los: [
        D`$a=\frac{-5-7}{6-2}=\frac{-12}{4}=-3$, så $f(x)=-3x+b$.`,
        D`Punktet $(2,7)$ ligger på linja: $7=-3\cdot 2+b$, altså $b=13$.`,
        D`$f(x)=-3x+13$. Kontroller med det andre punktet: $-3\cdot 6+13=-5$.`] },
      D`### Hvor passer funksjonen?
      Formelen $150x+100$ kan regnes ut for $x=-2$ og for $x=1000$, men ingen reparasjon varer i minus to timer. I praksis gjelder funksjonen bare for noen verdier av $x$, for eksempel fra 0 til 8 timer. Disse verdiene kalles **definisjonsmengden**. Verdiene funksjonen da får, her fra 100 til 1300 kroner, er **verdimengden**.

      Er $b=0$, er størrelsene **proporsjonale**. Da går linja gjennom origo, og dobbelt så mye av $x$ gir dobbelt så mye av $y$. Prisen på reparasjonene er *ikke* proporsjonal med tiden: 2 timer koster 400 kroner, men 4 timer koster 700, ikke 800.`,
      { eks: D`Et verksted i nabobyen tar 400 kroner fast og 90 kroner per time. Når lønner det seg å bruke Runde to?`, f: graf({ x: [0, 9], y: [0, 1400], b: 400, h: 260, steg: 1, stegY: 200, xnavn: "timer", ynavn: "kr", f: [{ f: x => 150 * x + 100, navn: "Runde to", navnX: 7, ved: 1 }, { f: x => 90 * x + 400, navn: "nabobyen", navnX: 7.4, ved: -1 }], punkt: [{ x: 5, y: 850, farge: "rod" }] }), los: [
        D`$150x+100=90x+400$ gir $60x=300$, så $x=5$. Da koster begge 850 kroner.`,
        D`For korte jobber teller den faste summen mest, og Runde to er billigst. For jobber over 5 timer teller timeprisen mest, og nabobyen er billigst.`] },
      D`Slike spørsmål har nesten alltid samme form: Det ene koster mye å begynne med og lite underveis, det andre omvendt. Da er ikke spørsmålet «Hva er billigst?», men «Hva er billigst *for meg*, som skal bruke det så mye?».`,
      { feil: D`En taxi koster 95 kr i start og 16 kr per km. $f(x)=95x+16$.`, rett: D`Det som gjentas for hver kilometer, skal stå foran $x$: $f(x)=16x+95$. Prøv med 0 km. Da skal du betale 95 kroner.` }
    ], oppg: [
      O(1, D`$f(x)=4x-3$. Finn: a) $f(0)$ b) $f(5)$ c) $f(-2)$ d) den $x$ som gir $f(x)=21$`, D`a) $-3$ b) 17 c) $-11$ d) 6`),
      O(1, D`Skriv funksjonen: a) Et kort har 500 kr, og hver tur trekker 38 kr. b) Et tre er 1,2 m høyt og vokser 0,4 m i året.`, D`a) $f(x)=500-38x$ b) $h(x)=0,4x+1,2$`),
      O(2, D`Finn funksjonen til linja gjennom punktene: a) $(0,4)$ og $(3,19)$ b) $(1,8)$ og $(5,0)$`, D`a) $5x+4$ b) $-2x+10$`),
      O(2, D`I en tabell er $x$: 2, 4, 6, 8 og $y$: 11, 17, 23, 29. Finn funksjonen, og regn ut $y$ når $x=50$.`, D`$a=3$ og $b=5$: $f(x)=3x+5$, og $f(50)=155$.`),
      O(3, D`Verktøyet til 3600 kr skal tjenes inn med reparasjoner. Regn med at hver jobb varer 1,5 time i snitt. Hvor mange jobber trengs?`, D`Hver jobb gir $100+150\cdot 1,5=325$ kr. $3600:325\approx 11,1$, så 12 jobber.`),
      O(3, D`Et stearinlys er 22 cm. Etter 3 timer er det 16,6 cm. Finn funksjonen for høyden, og si hvilke $x$ den gjelder for.`, D`$a=-1,8$: $h(x)=22-1,8x$. Fra 0 til $22:1,8\approx 12,2$ timer.`),
      O(4, D`En venn sier: «Dobler jeg antall timer, dobles prisen.» For hvilke lineære funksjoner er det sant? Vis det med $f(2x)$ og $2f(x)$.`, D`$f(2x)=2ax+b$ og $2f(x)=2ax+2b$. De er like bare når $b=0$, altså når størrelsene er proporsjonale.`),
      O(4, D`Finn den lineære funksjonen der $f(3)=5$ og $f(x+2)$ alltid er 7 mer enn $f(x)$.`, D`$a=\frac{7}{2}=3,5$ og $b=5-10,5=-5,5$: $f(x)=3,5x-5,5$.`),
      O(5, D`Lag en situasjon fra ditt eget liv som passer til en lineær funksjon med *negativt* stigningstall. Skriv funksjonen, finn nullpunktet, og forklar hva det betyr. Når slutter modellen å gjelde?`, D`For eksempel: Telefonen har 80 % strøm og bruker 9 % i timen: $f(x)=80-9x$. Nullpunktet er $80:9\approx 8,9$ timer. Da er den tom. Modellen slutter å gjelde da, eller når du bruker den på en annen måte.`)
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Andregradsfunksjoner", ferd: ["m10-andregradsfunksjoner"], antall: [1, 1, 1, 1, 1], inn: [
      D`Tilbake til prisen på voksensyklene. La $x$ være prisen i *hundre kroner*. Med 9 hundrelapper var det 6 kunder, og hver hundrelapp til tar bort én. Antall kunder er altså $15-x$. Inntekten på en salgsdag, også den i hundre kroner, er pris ganger antall:

      $$I(x)=x(15-x)=15x-x^2$$

      Her er $x$ ganget med seg selv. En funksjon på formen $f(x)=ax^2+bx+c$, der $a$ ikke er null, heter en **andregradsfunksjon**. Stigningen er ikke lenger den samme overalt:`,
      { tab: [[D`Pris $x$`, "3", "5", "7", "8", "10", "12"], ["Kunder", "12", "10", "8", "7", "5", "3"], [D`Inntekt $I$`, "36", "50", "56", "56", "50", "36"]], t: "Pris og inntekt i hundre kroner. Inntekten går opp, snur og går ned igjen." },
      { f: PRIS(M => L(M.X(7.5), M.Y(0), M.X(7.5), M.Y(56.25), { f: "rod", stiplet: true }) + C(M.X(7.5), M.Y(56.25), 5, "rod", { k: "rod" }) + tx(M.X(7.5), M.Y(56.25) - 12, "(7,5, 56,25)", { f: "rod" })), t: "Grafen kalles en parabel. Den er like bratt på begge sider av den stiplede linja." },
      D`### Symmetri
      Grafen til en andregradsfunksjon heter en **parabel**. Den har en **symmetrilinje**. I tabellen gir 7 og 8 samme svar, og det gjør 5 og 10 også. Midt mellom dem ligger 7,5.

      Hvor symmetrilinja er, kan vi finne for alle parabler. Se først på $f(x)=ax^2+bx=x(ax+b)$. Den er null når $x=0$ og når $ax+b=0$, altså $x=-\frac{b}{a}$. Midt mellom de to er $x=-\frac{b}{2a}$. Legger vi til et tall $c$, flyttes hele parabelen opp eller ned, men ikke til siden. Symmetrilinja blir liggende.`,
      { regel: D`Parabelen $f(x)=ax^2+bx+c$ har symmetrilinja

        $$x=-\frac{b}{2a}$$

        - Er $a>0$, åpner den seg oppover og har et **bunnpunkt**.
        - Er $a<0$, åpner den seg nedover og har et **toppunkt**.
        - $c$ er der grafen krysser $y$-aksen.`, navn: "Parabelen" },
      { rad: [{ f: graf({ x: [-4, 4], y: [-1, 8], b: 210, h: 200, steg: 1, vis: 2, stegY: 1, visY: 2, f: [{ f: x => x * x, navn: "x²", navnX: 2.5, ved: -1 }, { f: x => .4 * x * x, navn: "0,4x²", navnX: -2.6, ved: 1 }], maks: 230 }), t: D`Jo større $a$ er, desto smalere blir den.` }, { f: graf({ x: [-4, 4], y: [-5, 5], b: 210, h: 200, steg: 1, vis: 2, stegY: 1, visY: 2, f: [{ f: x => 4 - x * x, navn: "4 − x²", navnX: 1.6, ved: 1 }, { f: x => x * x - 4, navn: "x² − 4", navnX: 1.2, ved: -1 }], maks: 230 }), t: D`Negativ $a$ snur den på hodet.` }] },
      { eks: D`Finn topp- eller bunnpunktet: a) $I(x)=15x-x^2$ b) $f(x)=x^2-6x+5$`, los: [
        D`a) $a=-1$ og $b=15$: $x=-\frac{15}{2\cdot (-1)}=7,5$. $I(7,5)=7,5\cdot 7,5=56,25$. $a$ er negativ, så det er et toppunkt.`,
        D`Den prisen som gir mest inntekt i modellen, er 750 kroner. Da blir inntekten 5625 kroner.`,
        D`b) $x=-\frac{-6}{2}=3$. $f(3)=9-18+5=-4$. $a$ er positiv, så $(3,-4)$ er et bunnpunkt.`] },
      D`Inntekten øker altså bare med 225 kroner når prisen settes ned fra 900 til 750, fra 5400 til 5625. Og det er 7 eller 8 kunder som skal betjenes i stedet for 6. Nær toppen er en parabel nesten flat. Der betyr det lite om du treffer nøyaktig.

      ### Tegne en parabel for hånd
      Du trenger ikke mange punkter, men de rette. Finn først symmetrilinja og topp- eller bunnpunktet. Regn så ut to eller tre verdier på den ene siden. De samme verdiene finnes like langt unna på den andre siden, så du får dem gratis. Trekk til slutt en myk kurve gjennom punktene. Den skal være rund på toppen og aldri ha en spiss.

      Modellen har også en grense. Er prisen over 1500 kroner, blir $15-x$ negativt, og et negativt antall kunder finnes ikke. Er prisen svært lav, er det heller ikke sikkert at det kommer én ny kunde for hver hundrelapp. De spurte bare folk som var innom på én skolekveld.`,
      { feil: D`For $f(x)=x^2-6x+5$ er symmetrilinja $x=-\frac{6}{2}=-3$.`, rett: D`$b$ er $-6$, med fortegn. $-\frac{-6}{2}=+3$. Kontroller med to punkter som ligger like langt fra: $f(2)=-3$ og $f(4)=-3$.` }
    ], oppg: [
      O(1, D`Har grafen topp- eller bunnpunkt? Hvor krysser den $y$-aksen? a) $x^2+4x-1$ b) $-2x^2+8$ c) $5-x+3x^2$`, D`a) Bunnpunkt, $-1$ b) Toppunkt, 8 c) Bunnpunkt, 5`),
      O(1, D`Finn symmetrilinja: a) $x^2-8x+3$ b) $x^2+10x$ c) $-x^2+4x+1$`, D`a) $x=4$ b) $x=-5$ c) $x=2$`),
      O(2, D`Finn bunnpunktet til $f(x)=x^2+2x-8$. Lag en tabell for $x$ fra $-5$ til 3, og tegn grafen.`, D`$(-1,-9)$. Verdiene er 7, 0, $-5$, $-8$, $-9$, $-8$, $-5$, 0 og 7.`, { bred: 1 }),
      O(2, D`En parabel går gjennom $(1,4)$ og $(7,4)$. Hvor er symmetrilinja? Kan du vite om det er topp- eller bunnpunkt?`, D`$x=4$. Nei, du trenger ett punkt til.`),
      O(3, D`Et gjerde på 40 meter skal stå på tre sider av et rektangel. Den fjerde siden er en vegg. Kall sidene ut fra veggen $x$. Finn en funksjon for arealet, og de målene som gir størst areal.`, D`$A(x)=x(40-2x)=40x-2x^2$. $x=10$ gir 10 m x 20 m og 200 m².`),
      O(3, D`En ball kastes opp. Høyden etter $t$ sekunder er omtrent $h(t)=-5t^2+12t+2$ meter. Når er den høyest, og hvor høyt når den? Hva betyr 2-tallet?`, D`$t=\frac{12}{10}=1,2$ s. $h(1,2)=-7,2+14,4+2=9,2$ m. Den ble sluppet 2 m over bakken.`),
      O(4, D`Amira vil heller vite hva som gir mest *overskudd*. Hver voksensykkel har kostet 300 kr i innkjøp og deler. Da er overskuddet på en salgsdag $(x-3)(15-x)$ hundre kroner. Finn prisen som gir mest, og sammenlikn med 750 kr. Hvorfor blir svaret høyere?`, D`Nullpunktene er 3 og 15, så toppen er ved 9: 900 kr, og overskuddet er $6\cdot 6=36$, altså 3600 kr. Når hver sykkel koster noe, lønner det seg å selge litt færre for litt mer.`),
      O(4, D`Finn $b$ slik at $f(x)=x^2+bx+7$ har bunnpunkt for $x=5$. Hva er den minste verdien?`, D`$-\frac{b}{2}=5$ gir $b=-10$. $f(5)=25-50+7=-18$.`),
      O(5, D`Vis at $x^2+bx+c=\left(x+\frac{b}{2}\right)^2+c-\frac{b^2}{4}$. Hvordan viser den høyre siden hvor bunnpunktet er?`, D`Gang ut: $x^2+bx+\frac{b^2}{4}+c-\frac{b^2}{4}$. Kvadratet er minst når det er null, altså for $x=-\frac{b}{2}$. Da er verdien $c-\frac{b^2}{4}$.`)
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Nullpunkter", ferd: ["m10-nullpunkter"], antall: [1, 1, 1, 1, 1], inn: [
      D`Hvor krysser en graf $x$-aksen? Der er $y=0$. En $x$-verdi som gjør funksjonen lik null, heter et **nullpunkt**. For inntekten $I(x)=x(15-x)$ er de lette å se. Er prisen null, kommer det ingen penger inn. Er prisen 15 hundrelapper, kommer det ingen kunder.

      Vi leste dem rett av fordi uttrykket var *faktorisert*. Det bygger på noe som er spesielt for tallet null: Er et produkt null, må minst én av faktorene være null. For andre tall er det ikke slik. Er et produkt 12, kan faktorene være 3 og 4, 2 og 6 eller mye annet, og du er like langt.`,
      { regel: D`Skal du løse en andregradslikning uten formel:
        1. Få null på den ene siden.
        2. Faktoriser den andre siden.
        3. Sett hver faktor lik null.

        $$(x-p)(x-q)=0\quad \Leftrightarrow \quad x=p\text{ eller }x=q$$`, navn: "Produktet er null" },
      D`Hvordan du faktoriserer, avhenger av hva som mangler i uttrykket. Mangler $x$-leddet, holder det å ta kvadratroten. Mangler tallet til slutt, er $x$ en felles faktor. Er alle tre leddene der, leter du etter to tall med riktig sum og riktig produkt, slik du gjorde i kapittel 1.`,
      { eks: D`Løs likningene: a) $x^2-49=0$ b) $x^2-6x=0$ c) $x^2-2x-15=0$ d) $x^2+3x=10$`, los: [
        D`a) Mangler $x$-leddet: $x^2=49$ gir $x=7$ eller $x=-7$. Begge tallene har kvadrat 49. (Konjugatsetningen sier det samme: $(x-7)(x+7)=0$.)`,
        D`b) Mangler tallet: $x(x-6)=0$ gir $x=0$ eller $x=6$.`,
        D`c) Sum $-2$ og produkt $-15$: $(x+3)(x-5)=0$ gir $x=-3$ eller $x=5$.`,
        D`d) Få null først: $x^2+3x-10=0$. $(x+5)(x-2)=0$ gir $x=-5$ eller $x=2$.`] },
      { feil: D`$x^2=6x$. Vi deler på $x$ og får $x=6$.`, rett: D`Da forsvinner løsningen $x=0$. Du kan ikke dele på $x$ uten å vite at den ikke er null. Flytt over og faktoriser: $x^2-6x=x(x-6)=0$.` },
      D`Legg merke til rekkefølgen i d). Den vanligste feilen med andregradslikninger er å begynne å faktorisere før det står null på den ene siden. Når alt er samlet, kan du også kontrollere raskt: Sett løsningene inn i den *opprinnelige* likningen, ikke i den du har skrevet om. $2^2+3\cdot 2=10$ og $(-5)^2+3\cdot (-5)=10$.

      ### Nullpunktene og grafen
      På grafen ser du hvor mange løsninger likningen $f(x)=0$ har. Krysser parabelen $x$-aksen, er det to. Berører den så vidt aksen, er det én, og da er uttrykket et fullstendig kvadrat. Ligger den over eller under aksen hele veien, er det ingen.

      Symmetrilinja ligger midt mellom nullpunktene. Kjenner du dem, trenger du derfor bare ett punkt til for å tegne en god skisse. For $f(x)=x^2-2x-15$ er nullpunktene $-3$ og 5, midten er 1, og $f(1)=-16$.`,
      { f: graf({ x: [-5, 7], y: [-18, 12], b: 380, h: 290, steg: 1, vis: 2, stegY: 4, visY: 4, f: [{ f: x => x * x - 2 * x - 15, navn: "f", navnX: 6.2, ved: 1 }], punkt: [{ x: -3, y: 0, farge: "rod" }, { x: 5, y: 0, farge: "rod" }, { x: 1, y: -16, farge: "rod" }] }, M => L(M.X(1), M.Y(12), M.X(1), M.Y(-18), { f: "rod", stiplet: true }) + tx(M.X(-3) - 9, M.Y(0) - 10, "−3", { f: "rod", a: "end" }) + tx(M.X(5) - 9, M.Y(0) - 10, "5", { f: "rod", a: "end" }) + tx(M.X(1) + 10, M.Y(-16) + 17, "(1, −16)", { f: "rod", a: "start" })), t: "Nullpunktene ligger like langt fra symmetrilinja." },
      { eks: D`Hvilke priser gir en inntekt på 5600 kroner på en salgsdag?`, los: [
        D`$I(x)=56$: $15x-x^2=56$. Få null på den ene siden, og gjør $x^2$ positiv: $x^2-15x+56=0$.`,
        D`Sum $-15$ og produkt 56: $(x-7)(x-8)=0$. $x=7$ eller $x=8$.`,
        D`700 kroner med 8 kunder og 800 kroner med 7 kunder gir det samme.`] }
    ], oppg: [
      O(1, D`Løs: a) $(x-4)(x+9)=0$ b) $x(x+2)=0$ c) $x^2=36$`, D`a) 4 eller $-9$ b) 0 eller $-2$ c) 6 eller $-6$`),
      O(1, D`Finn nullpunktene: a) $f(x)=2x-14$ b) $f(x)=x^2-10x$ c) $f(x)=x^2-1$`, D`a) 7 b) 0 og 10 c) 1 og $-1$`),
      O(2, D`Løs: a) $x^2+7x+12=0$ b) $x^2-9x+14=0$ c) $x^2+x-30=0$`, D`a) $-3$ eller $-4$ b) 2 eller 7 c) 5 eller $-6$`),
      O(2, D`Løs: a) $3x^2=75$ b) $2x^2=18x$ c) $x^2-8x+16=0$. Hvor mange løsninger har hver av dem?`, D`a) 5 eller $-5$: to b) 0 eller 9: to c) bare 4: én, for $(x-4)^2=0$`),
      O(3, D`En elev løser $(x-3)(x+2)=6$ slik: $x-3=6$ eller $x+2=6$, altså $x=9$ eller $x=4$. Prøv svarene. Hva gikk galt, og hva er riktig?`, D`$x=4$ gir $1\cdot 6=6$ ved en tilfeldighet, men $x=9$ gir 66. Regelen gjelder bare når produktet er *null*. $x^2-x-6=6$ gir $x^2-x-12=0$: $x=4$ eller $x=-3$.`),
      O(3, D`Et tall ganget med tallet som er 3 større, blir 88. Finn begge mulighetene.`, D`$x^2+3x-88=0$ gir $(x+11)(x-8)=0$: 8 og 11, eller $-11$ og $-8$.`),
      O(4, D`Skriv en andregradsfunksjon med nullpunkter $-2$ og 6 som går gjennom $(0,24)$. Finn topp- eller bunnpunktet.`, D`$f(x)=k(x+2)(x-6)$ og $-12k=24$ gir $k=-2$. Toppunkt for $x=2$: $f(2)=-2\cdot 4\cdot (-4)=32$.`),
      O(4, D`En rektangulær teltduk er 5 m lengre enn den er bred. Arealet er 84 m². Hvor stor er den? Hvorfor forkaster du den ene løsningen?`, D`$x(x+5)=84$, $\;x^2+5x-84=(x+12)(x-7)=0$. 7 m x 12 m. $x=-12$ er en riktig løsning av likningen, men en bredde kan ikke være negativ.`),
      O(5, D`Hvor mange diagonaler har en mangekant med $n$ hjørner? Vis at det er $\frac{n(n-3)}{2}$. Hvilken mangekant har 54 diagonaler?`, D`Fra hvert hjørne går det diagonaler til alle utenom seg selv og de to naboene, altså $n-3$. Hver blir talt to ganger. $n(n-3)=108$ gir $(n-12)(n+9)=0$: en tolvkant.`)
    ] },
/* ---------------------------------------------------------------- 3E */
  { navn: "Andregradsformelen", ferd: ["m10-andregradsformelen"], antall: [1, 1, 1, 1, 1], inn: [
      D`Prøv å løse $x^2+6x+2=0$. Du trenger to tall med sum 6 og produkt 2. Ingen hele tall passer. Grafen krysser likevel $x$-aksen to steder, så løsningene finnes. Hvordan finner du dem?

      Kunsten er å lage et kvadrat. $x^2+6x$ er nesten $(x+3)^2=x^2+6x+9$. Det mangler 9. Legg til 7 på begge sider av likningen, så blir det riktig:

      $$x^2+6x+9=7\quad\Rightarrow\quad (x+3)^2=7$$

      Nå er det lett. Tallet i parentesen må være $\sqrt{7}$ eller $-\sqrt{7}$, så $x=-3+\sqrt{7}\approx -0,35$ eller $x=-3-\sqrt{7}\approx -5,65$. Tegnet $\pm$ samler begge: $x=-3\pm \sqrt{7}$.`,
      { f: felt([3, 1.3], [3, 1.3], ["x²", "3x", "3x", "9"], { navnB: ["x", "3"], navnH: ["x", "3"], k: 34, stiplet: [3], maks: 240, alt: "Kvadrat med x i andre og to striper på 3x. Hjørnet på 9 mangler" }), t: D`$x^2+6x$ er kvadratet uten hjørnet. Hjørnet er halvparten av 6, i andre.` },
      D`Metoden heter å *fullføre kvadratet*, og den virker hver gang. Derfor kan vi gjøre det *én* gang med bokstaver og få en formel som gjelder for alle andregradslikninger. Vi starter med $ax^2+bx+c=0$ og ganger med $4a$, for da slipper vi brøker:`,
      { tab: [["Steg", "Hvorfor"], [D`$4a^2x^2+4abx+4ac=0$`, D`Ganget med $4a$`], [D`$4a^2x^2+4abx+b^2=b^2-4ac$`, D`Flyttet $4ac$ og la til $b^2$ på begge sider`], [D`$(2ax+b)^2=b^2-4ac$`, "Første kvadratsetning baklengs"], [D`$2ax+b=\pm \sqrt{b^2-4ac}$`, "Tatt kvadratroten"], [D`$x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}$`, D`Trukket fra $b$ og delt på $2a$`]], t: "Beviset for andregradsformelen." },
      { regel: D`Når $ax^2+bx+c=0$ og $a\ne 0$, er

        $$x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}$$

        Er $b^2-4ac$ *positivt*, er det to løsninger. Er det *null*, er det én. Er det *negativt*, er det ingen, for ingen tall har et negativt kvadrat.`, navn: "Andregradsformelen" },
      { eks: D`Løs: a) $2x^2-3x-5=0$ b) $x^2+4x+7=0$`, los: [
        D`a) Les av med fortegn: $a=2$, $\;b=-3$ og $c=-5$. Regn ut det under rottegnet først: $(-3)^2-4\cdot 2\cdot (-5)=9+40=49$.`,
        D`$x=\frac{3\pm 7}{4}$, altså $x=\frac{10}{4}=2,5$ eller $x=\frac{-4}{4}=-1$.`,
        D`b) $16-28=-12$. Ingen løsning. Grafen ligger over $x$-aksen hele veien.`] },
      D`Når det under rottegnet er et kvadrattall, blir svaret et pent tall, og da kunne du også ha faktorisert. Er det ikke et kvadrattall, lar du kvadratroten stå hvis oppgaven ber om et nøyaktig svar. Skal du bruke tallet til noe, runder du av. $\frac{3\pm \sqrt{5}}{2}$ er nøyaktig, mens 2,62 og 0,38 er tilnærminger.

      ### Hvor fort kan du sykle?
      Stopper du en sykkel, går det først en strekning før du reagerer, og så en strekning mens du bremser. Med ett sekunds reaksjonstid og gode bremser på tørr asfalt er hele stopplengden omtrent

      $$s(v)=0,008v^2+0,28v$$

      meter når farten $v$ er i km/t. Reaksjonslengden vokser jevnt med farten, bremselengden med *kvadratet* av den. Formelen er en modell. På våt asfalt, grus eller is blir bremselengden mye lengre, og er du trøtt eller ser på telefonen, blir reaksjonslengden det også.`,
      { eks: D`Du ser et hinder 20 meter foran deg. Hva er den høyeste farten du kan ha og likevel stoppe?`, los: [
        D`$0,008v^2+0,28v=20$, altså $0,008v^2+0,28v-20=0$.`,
        D`$0,28^2-4\cdot 0,008\cdot (-20)=0,0784+0,64=0,7184$, og $\sqrt{0,7184}\approx 0,8476$.`,
        D`$v=\frac{-0,28+0,8476}{0,016}\approx 35$ km/t. Den andre løsningen er negativ og betyr ingenting her.`] },
      { tab: [["Likningen", "Lettest"], [D`$x^2=81$ eller $3x^2-12=0$`, "ta kvadratroten"], [D`$x^2+8x=0$`, D`sett $x$ utenfor`], [D`$x^2+5x+6=0$`, "sum og produkt"], [D`$3x^2-7x+1=0$`, "formelen"]], t: "Når lønner det seg med formelen? Når de andre veiene er stengt." }
    ], oppg: [
      O(1, D`Skriv opp $a$, $b$ og $c$: a) $3x^2+x-4=0$ b) $x^2-7=0$ c) $5x-2x^2=1$`, D`a) 3, 1 og $-4$ b) 1, 0 og $-7$ c) $-2$, 5 og $-1$ (eller 2, $-5$ og 1)`),
      O(1, D`Løs med formelen: a) $x^2-5x+4=0$ b) $2x^2+5x-3=0$`, D`a) $\frac{5\pm 3}{2}$: 4 eller 1 b) $\frac{-5\pm 7}{4}$: 0,5 eller $-3$`),
      O(2, D`Hvor mange løsninger er det? Regn bare ut det under rottegnet: a) $x^2+2x+1=0$ b) $x^2+x+1=0$ c) $3x^2-x-1=0$`, D`a) 0: én b) $-3$: ingen c) 13: to`),
      O(2, D`Velg den letteste veien, og løs: a) $x^2-64=0$ b) $4x^2+12x=0$ c) $x^2-3x-1=0$`, D`a) 8 eller $-8$ b) 0 eller $-3$ c) $\frac{3\pm \sqrt{13}}{2}$, altså omtrent 3,30 eller $-0,30$`),
      O(3, D`Finn feilen: For $x^2-4x-5=0$ er $x=\frac{-4\pm \sqrt{16+20}}{2}$, altså $x=1$ eller $x=-5$.`, D`$b=-4$, så $-b=4$. Riktig er $\frac{4\pm 6}{2}$: 5 eller $-1$. Eleven har fått riktige tall med galt fortegn.`),
      O(3, D`Løs $x^2+8x+5=0$ ved å lage et kvadrat, og kontroller med formelen.`, D`$(x+4)^2=11$, så $x=-4\pm \sqrt{11}$, omtrent $-0,68$ eller $-7,32$.`),
      O(4, D`En trapp skal være slik at rekkverket er 5 m. Den vannrette delen er 1 m lengre enn høyden. Hvor høy er trappa?`, D`$x^2+(x+1)^2=25$ gir $2x^2+2x-24=0$, altså $x^2+x-12=0$ og $x=3$. 3 m høy og 4 m bortover.`),
      O(4, D`For hvilke verdier av $k$ har $x^2+kx+9=0$ akkurat én løsning? Hva er løsningen?`, D`$k^2-36=0$ gir $k=6$ eller $k=-6$. Løsningene er $x=-3$ og $x=3$.`),
      O(5, D`Kall løsningene av $x^2+bx+c=0$ for $x_1$ og $x_2$. Bruk formelen til å vise at summen er $-b$. Hvorfor passer det med «sum og produkt»?`, D`$\frac{-b+r}{2}+\frac{-b-r}{2}=\frac{-2b}{2}=-b$, der $r$ er kvadratroten. I $(x+p)(x+q)$ er $p+q=b$, og løsningene er $-p$ og $-q$. Summen er altså $-b$.`),
      O(5, D`Bruk formelen for stopplengde. Vis at bremselengden blir fire ganger så lang når farten dobles, men at hele stopplengden ikke blir det. Regn ut for 15 og 30 km/t.`, D`Bremselengden: $0,008\cdot (2v)^2=4\cdot 0,008v^2$. 15 km/t: $1,8+4,2=6$ m. 30 km/t: $7,2+8,4=15,6$ m, altså 2,6 ganger så langt. Reaksjonslengden blir bare doblet.`)
    ] },
/* ---------------------------------------------------------------- 3F */
  { navn: "Test deg selv", inn: [
      D`Amira viste kurven til de andre. «750 kroner gir mest», sa hun. «Vi setter ned prisen.»

      Jesper så på den lenge. «Mest på *én* dag», sa han til slutt. «Men vi har bare femten voksensykler igjen, ikke uendelig mange. Selger vi alle for 900, får vi 13 500. Selger vi dem for 750, får vi 11 250. Spørsmålet er om vi rekker det før juni.»

      Begge hadde rett. Funksjonen til Amira svarte riktig på spørsmålet hun stilte: *Hvilken pris gir mest per salgsdag?* Det var bare ikke det spørsmålet de trengte svar på. De bestemte seg for å holde prisen på 900 kroner til våren, og heller sette den ned den siste dagen.`,
      { f: PRIS(M => L(M.X(7.5), M.Y(0), M.X(7.5), M.Y(56.25), { f: "rod", stiplet: true }) + L(M.X(9), M.Y(0), M.X(9), M.Y(54), { f: "gronn", stiplet: true }) + C(M.X(9), M.Y(54), 5, "gronn", { k: "gronn" }) + C(M.X(7.5), M.Y(56.25), 5, "rod", { k: "rod" }) + tx(M.X(7.2), M.Y(60), "750 kr", { f: "rod" }) + tx(M.X(9.5), M.Y(56), "900 kr", { f: "gronn", a: "start" }), { h: 260 }), t: "Forskjellen på en salgsdag er 225 kroner." },
      D`Det er nyttig å legge merke til hva som skjedde her. Regningen var riktig, og grafen var riktig. Likevel ville de tapt penger på å følge den, fordi modellen gikk ut fra at det alltid fantes nok sykler. Spør derfor alltid hva en modell *tar for gitt*, før du gjør det den sier. I kapittel 7 skal du gjøre dette til en vane.

      ### Hva spørres det om?
      Mange oppgaver med funksjoner spør om det samme på ulike måter. Lær deg oversettelsen:
      - *Når er noe størst eller minst?* Finn topp- eller bunnpunktet.
      - *Når blir det null, når treffer det bakken, når er det tomt?* Finn nullpunktet.
      - *Når blir det 50?* Løs $f(x)=50$.
      - *Når er to ting like?* Løs $f(x)=g(x)$.
      - *Hvor fort endrer det seg?* Finn endringen per enhet.
      - *Hva er det til å begynne med?* Finn $f(0)$.

      Når du vet hvilket punkt på grafen du er ute etter, er resten kjent regning. Tegn gjerne en liten skisse først, også når oppgaven ikke ber om det. Den trenger ikke riktige tall. Den skal bare vise om kurven åpner seg oppover eller nedover, og omtrent hvor svaret må ligge.`,
      { eks: D`En vannstråle følger kurven $h(x)=-0,2x^2+1,6x+1$, der $x$ er meter bortover og $h$ er høyden i meter. Hvor høyt når strålen, og hvor treffer den bakken?`, los: [
        D`Høyest: $x=-\frac{1,6}{2\cdot (-0,2)}=4$, og $h(4)=-3,2+6,4+1=4,2$ meter.`,
        D`Bakken: $h(x)=0$. $1,6^2-4\cdot (-0,2)\cdot 1=2,56+0,8=3,36$, og $\sqrt{3,36}\approx 1,833$.`,
        D`$x=\frac{-1,6\pm 1,833}{-0,4}$ gir $x\approx -0,58$ eller $x\approx 8,58$. Strålen går framover, så den treffer etter omtrent 8,6 m.`] },
      D`Dette bør du kunne før du går videre:
      - finne stigningstallet og si hva det betyr, med enhet
      - sette opp en lineær funksjon fra to punkter og fra tekst
      - finne symmetrilinja, toppunktet og nullpunktene til en parabel
      - velge mellom å faktorisere og å bruke formelen`
    ], oppg: [
      O(1, D`Finn stigningstall og konstantledd: a) $f(x)=7-2x$ b) linja gjennom $(0,3)$ og $(4,5)$`, D`a) $-2$ og 7 b) 0,5 og 3`),
      O(1, D`Løs: a) $x^2=100$ b) $x^2-4x=0$ c) $x^2-4x-12=0$`, D`a) 10 eller $-10$ b) 0 eller 4 c) 6 eller $-2$`),
      O(2, D`Hva må du finne? Velg ord fra lista i teksten, og regn ut: Temperaturen $x$ timer etter kl. 6 er $T(x)=-0,5x^2+6x+4$ grader. a) Hvor varmt var det kl. 6? b) Når var det varmest, og hvor varmt?`, D`a) $T(0)=4$ grader b) Toppunktet: $x=6$, altså kl. 12, og $T(6)=22$ grader.`),
      O(3, D`En parabel har nullpunkter 2 og 10 og toppunkt med $y$-verdi 8. Finn funksjonen.`, D`Symmetrilinja er $x=6$. $k\cdot 4\cdot (-4)=8$ gir $k=-0,5$: $f(x)=-0,5(x-2)(x-10)$.`),
      O(3, D`Der grafene til $f(x)=x^2$ og $g(x)=2x+3$ møtes, er $x^2=2x+3$. Finn punktene.`, D`$x^2-2x-3=0$ gir $x=3$ og $x=-1$: $(3,9)$ og $(-1,1)$.`),
      O(4, D`Tabellen er fra en funksjon på formen $x^2+bx+c$: $f(0)=6$ og $f(2)=0$. Finn $b$, $c$ og det andre nullpunktet.`, D`$c=6$. $4+2b+6=0$ gir $b=-5$. $x^2-5x+6=(x-2)(x-3)$, så det andre er 3.`),
      O(4, D`Barnesyklene koster 400 kr, og da er det 3 kunder på en dag. Vi antar at hver femtilapp prisen senkes, gir én kunde til. La $x$ være antall femtilapper. Hvilken pris gir størst inntekt etter modellen? Hva med antall sykler?`, D`$(400-50x)(3+x)$ har nullpunkter 8 og $-3$, og toppen ved $x=2,5$. $x=2$ og $x=3$ gir begge 1500 kr (300 kr · 5 og 250 kr · 6). Men har de bare noen få barnesykler, kan det lønne seg å vente.`),
      O(5, D`Lag en oppgave om noe som er størst midt mellom to ytterpunkter, for eksempel pris, areal eller høyde. Løs den både med toppunkt og ved å se på nullpunktene.`, D`Åpen oppgave. Et eksempel: Hvor stort areal kan et rektangel med omkrets 60 cm få? $A(x)=x(30-x)$ har nullpunktene 0 og 30, så toppen er i $x=15$, og arealet er 225 cm².`)
    ] }
  ],
  sam: [
    D`Stigningstallet er endringen i $y$ delt på endringen i $x$. Det sier hvor mye $y$ endrer seg per enhet.`,
    D`En lineær funksjon er $f(x)=ax+b$. $a$ er det som gjentas, og $b$ er det som er der fra starten.`,
    D`Grafen til $ax^2+bx+c$ er en parabel med symmetrilinje $x=-\frac{b}{2a}$. Der ligger topp- eller bunnpunktet.`,
    D`Er et produkt null, er en av faktorene null. Slik finner du nullpunktene når uttrykket er faktorisert.`,
    D`Andregradsformelen $x=\frac{-b\pm \sqrt{b^2-4ac}}{2a}$ virker alltid. Er det under rottegnet negativt, finnes det ingen løsning.`],
  samf: `<div style="display:flex;flex-wrap:wrap;gap:.6em 1.4em;align-items:center;justify-content:center;width:100%"><div style="width:16em;max-width:100%">${graf({ x: [0, 6], y: [0, 6], b: 260, h: 230, steg: 1, f: [{ f: x => .5 * x + 2 }], linje: [{ x1: 2, y1: 3, x2: 4, y2: 3, farge: "oransje" }, { x1: 4, y1: 3, x2: 4, y2: 4, farge: "gronn" }], maks: 300 }, M => tx(M.X(3), M.Y(3) + 19, "bort", { s: 15, f: "oransje" }) + tx(M.X(4) + 7, M.Y(3.4) + 5, "opp", { s: 15, f: "gronn", a: "start" }) + tx(M.X(0) + 7, M.Y(2) + 20, "b", { s: 17, f: "rod", a: "start" }))}</div><div style="width:18em;max-width:100%">${graf({ x: [-1, 7], y: [-5, 6], b: 290, h: 250, steg: 1, vis: 2, stegY: 1, visY: 2, f: [{ f: x => (x - 1) * (x - 5) }], punkt: [{ x: 1, y: 0, farge: "rod" }, { x: 5, y: 0, farge: "rod" }, { x: 3, y: -4, farge: "gronn" }], maks: 320 }, M => L(M.X(3), M.Y(6), M.X(3), M.Y(-5), { f: "gronn", stiplet: true }) + tx(M.X(3), M.Y(3.2), "nullpunkter", { s: 15, f: "rod" }) + tx(M.X(3) + 9, M.Y(-4) + 14, "bunnpunkt", { s: 15, f: "gronn", a: "start" }))}</div></div>` }
]];
}
