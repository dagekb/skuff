/* Matte 10, kapittel 9: Geometri og sjanse. Tegnesakene og tallene i rammen står i matte-10.js.
   Varebilen: 2,4 m x 1,2 m x 0,8 m har romdiagonal nøyaktig 2,8 m. Vannposten: skolen (0, 0), hallen (8, 0) og kaia (1, 7) har samme avstand, 5, til (4, 3). 1 rute = 100 m.
   Syklene: av 40 var 24 punktert og 18 hadde feil på bremsene, 10 hadde begge feil og 8 ingen. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
// Kasse med gulvdiagonal g og romdiagonal d
const KASSED = (l, b, h, k, t, g, d) => { const [w, H0, s] = ROM.kasse(l, b, h, { k, t }), x = t[2] ? String(t[2]).length * 8.6 + 12 : 4, dx = b * k * .42, dy = b * k * .3, y = dy + 4, a = [x, y + h * k], c = [x + l * k + dx, y + h * k - dy], e = [c[0], y - dy]; return svg(w + 6, H0 + 4, s + L(...a, ...c, { f: "oransje", b: 2.6, stiplet: true }) + L(...a, ...e, { f: "rod", b: 3.2 }) + (g ? tx(a[0] + (c[0] - a[0]) * .66, a[1] - dy * .66 + 20, g, { f: "oransje", s: 16 }) : "") + (d ? tx((a[0] + e[0]) / 2 - 12, (a[1] + e[1]) / 2 - 8, d, { f: "rod", s: 17 }) : ""), "Kasse med diagonal på gulvet og diagonal gjennom rommet", Math.min(480, w * 1.2)); };
const bue = (x, y, r, v1, v2, f = "oransje") => { const p = v => n1(x + r * Math.cos(v * Math.PI / 180)) + " " + n1(y - r * Math.sin(v * Math.PI / 180)); return `<path d="M${p(v1)}A${r} ${r} 0 0 0 ${p(v2)}" fill="none" stroke="${FARGE[f]}" stroke-width="2.2"/>`; };
const KART = (o = {}, e) => graf({ x: [-1, 9], y: [-3, 8], b: 300, h: 330, steg: 1, vis: 2, maks: 330, punkt: [{ x: 0, y: 0, farge: "rod" }, { x: 8, y: 0, farge: "rod" }, { x: 1, y: 7, farge: "rod" }], ...o }, M => tx(M.X(0) + 9, M.Y(0) - 9, "A", { s: 17, a: "start" }) + tx(M.X(8) + 2, M.Y(0) - 10, "B", { s: 17 }) + tx(M.X(1) + 9, M.Y(7) - 6, "C", { s: 17, a: "start" }) + (e ? e(M) : ""));
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Geometri og sjanse", laer: [
    "Finne lengder inne i en kasse, en kjegle og en pyramide",
    "Bruke forholdet mellom sidene til å finne lengder du ikke kan måle",
    "Regne avstand og midtpunkt i et koordinatsystem",
    "Finne alle punktene som oppfyller et krav",
    "Regne ut sannsynlighet i flere trekk"],
  inn: [D`Lørdag 9. mai kom faren til Khalid med varebilen. Det første som skulle ut av bygget, var en stang på 2,75 meter. Den hadde holdt skiltet over døra siden 1984. Lasterommet var 2,4 meter langt.

    «Den går ikke inn», sa Jesper.

    «Ikke hvis den skal ligge rett fram», sa Malene. Hun la den på skrå over gulvet. Det manglet noen centimeter. Så løftet hun den ene enden opp mot taket i hjørnet, og døra gikk igjen.

    Dette kapitlet handler om lengder du ikke ser med en gang, om punkter som må oppfylle et krav, og til slutt om sjanser. Mye av det er kjent fra 8. og 9. trinn. Nå skal du sette det sammen.`],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Pytagoras i rommet", ferd: ["m10-pytagoras-rom"], antall: [1, 1, 1, 1, 0], inn: [
      D`Hvorfor gikk stanga inn? Lasterommet er 2,4 m langt, 1,2 m bredt og 0,8 m høyt. Den lengste rette linja i en kasse går fra et hjørne nede til det motsatte hjørnet oppe. Den heter **romdiagonalen**.`,
      { f: KASSED(2.4, 1.2, .8, 100, ["2,4 m", "1,2 m", "0,8 m"], "g", "d"), t: "Den stiplede linja g ligger på gulvet. Romdiagonalen d går opp til taket." },
      D`Pytagoras gjelder bare i rettvinklede trekanter, så vi må finne en. Her er det to.

      **På gulvet:** Lengden og bredden er kateter, og gulvdiagonalen $g$ er hypotenusen:

      $$g^2=2,4^2+1,2^2=5,76+1,44=7,2$$

      **Opp til hjørnet:** Kanten i hjørnet står loddrett på gulvet, altså vinkelrett på $g$. Da er $g$ og høyden kateter i en *ny* rettvinklet trekant, og $d$ er hypotenusen:

      $$d^2=g^2+0,8^2=7,2+0,64=7,84$$

      Det gir $d=\sqrt{7,84}=2,8$ meter. Stanga var 2,75. Gulvdiagonalen er bare $\sqrt{7,2}\approx 2,68$ meter, og derfor holdt det ikke å legge den på skrå.

      Den lille forskjellen på tolv centimeter var nok til at døra gikk igjen. Legg merke til at vi aldri trengte $g$, bare $g^2$. Setter vi inn $l^2+b^2$ for $g^2$, får vi en regel for alle kasser:`,
      { regel: D`Romdiagonalen $d$ i en kasse med lengde $l$, bredde $b$ og høyde $h$:

        $$d^2=l^2+b^2+h^2$$

        Du tar roten *én* gang, helt til slutt.`, navn: "Romdiagonalen" },
      { eks: D`En kjegle har radius 5 cm og høyde 12 cm. En pyramide har en kvadratisk grunnflate med side 10 cm, og høyden er også 12 cm. Hvor lang er sidekanten i kjeglen? Hvor langt er det fra toppen av pyramiden til midten av en side, og til et hjørne?`, f: rom([ROM.kjegle(5, 12, { k: 11, t: ["5", "12", "s"] }), ROM.pyramide(10, 12, { k: 11, t: ["10", "12"] })], { alt: "Kjegle og pyramide med mål" }), los: [
        D`*Kjeglen:* Høyden står vinkelrett på radien. $s^2=5^2+12^2=169$, så $s=13$ cm.`,
        D`*Pyramiden, til midten av en side:* Fra midten av grunnflata er det $10:2=5$ cm ut til siden. Trekanten er den samme som i kjeglen: 13 cm.`,
        D`*Til et hjørne:* Avstanden fra midten til hjørnet er en halv diagonal. Kaller vi den $q$, er $q^2=5^2+5^2=50$. Kanten $k$ får $k^2=50+12^2=194$, og $k\approx 13,9$ cm.`] },
      { feil: D`Kjeglen er 10 cm bred, så $s^2=10^2+12^2$.`, rett: D`Den rettvinklede trekanten går fra midten av bunnen, opp til toppen og ned til kanten. Kateten er *radien*, 5 cm, ikke diameteren. Tegn trekanten for seg selv ved siden av figuren før du regner.` },
      { tenk: D`Er romdiagonalen i en terning med side 1 lik 2, større enn 2 eller mindre enn 2?`, svar: D`Mindre: $d^2=1+1+1=3$, så $d=\sqrt{3}\approx 1,73$. Generelt er den $s\sqrt{3}$ i en terning med side $s$.` },
      D`Går du *baklengs*, trekker du fra. Kjenner du romdiagonalen og to av kantene, er den tredje $h^2=d^2-l^2-b^2$. Kontroller alltid at $d$ blir den lengste av alle lengdene. Blir den ikke det, har du byttet om på hypotenus og katet.`
    ], oppg: [
      O(1, D`Finn romdiagonalen i en kasse på 6 cm x 6 cm x 7 cm.`, D`$36+36+49=121$, så 11 cm`),
      O(2, D`En skistav er 125 cm. Går den i en eske på 100 cm x 60 cm x 45 cm?`, D`$100^2+60^2+45^2=125^2$. Akkurat, hvis staven er uendelig tynn. I praksis går den ikke.`),
      O(3, D`Et telt er en pyramide med kvadratisk bunn på 3,0 m og høyde 2,0 m. Hvor lang er stanga i hvert hjørne, fra bakken til toppen?`, D`$1,5^2+1,5^2+2^2=8,5$, så ca. 2,92 m`),
      O(3, D`Høyden i en kjegle er 24 cm og sidekanten 26 cm. Finn volumet. Bruk $\pi\approx 3,14$.`, D`$r^2=676-576=100$, så $r=10$. $V=\frac{3,14\cdot 100\cdot 24}{3}=2512$ cm³`),
      O(4, D`Finn tre hele tall $l$, $b$ og $h$ slik at romdiagonalen også blir et helt tall. Finn minst to løsninger som ikke er i samme forhold.`, D`For eksempel 1, 2, 2 (gir 3), 2, 3, 6 (gir 7), 1, 4, 8 (gir 9) og 4, 4, 7 (gir 9).`),
      O(4, D`Alle kantene i en kasse blir dobbelt så lange. Hva skjer med romdiagonalen, overflaten og volumet? Vis det med $l$, $b$ og $h$.`, D`$\sqrt{(2l)^2+(2b)^2+(2h)^2}=2d$: dobbelt. Overflaten blir 4 ganger og volumet 8 ganger så stort.`),
      O(5, D`En maur går *utenpå* en eske på 60 cm x 40 cm x 30 cm, fra et hjørne nede til det motsatte hjørnet oppe. Hvor lang er den korteste veien? Tips: Brett ut esken, så veien blir en rett linje. Det finnes tre måter å brette på.`, D`$\sqrt{(40+30)^2+60^2}\approx 92,2$ cm er kortest. De to andre gir ca. 98,5 og 104,4 cm. (Romdiagonalen er 78,1 cm, men den går gjennom esken.)`, { bred: 1 })
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Forhold i rettvinklede trekanter", ferd: ["m10-forhold"], antall: [1, 1, 1, 1, 0], inn: [
      D`Ute ved veien sto en mast med et skilt på toppen. Kommunen skulle felle den og spurte hvor høy den var. Ingen hadde stige. Khalid la en mobil med vater-app mot øyet og siktet mot toppen: 40° opp fra vannrett. Han sto 10 meter unna. Er det nok til å finne høyden?

      Ja. Tegn en liten trekant på papir med rett vinkel og en vinkel på 40°. Den har *samme form* som den store. Alle rettvinklede trekanter med en vinkel på 40° er **formlike**, for den siste vinkelen må være 50° i alle sammen.`,
      { f: geo({ p: { A: [0, 0], B: [4, 0], C: [4, 3.36], D: [7, 0], E: [7, 5.87], F: [10, 0], G: [10, 8.39] }, l: [["AF", ""], ["AG", ""], ["BC", "3,4", { ved: 1, tf: "gronn", dx: -34 }], ["DE", "5,9", { ved: 1, tf: "gronn", dx: -34 }], ["FG", "8,4", { tf: "gronn" }]], v: [["FAG", "40°", { R: 30, rt: 52 }], ["ABC", "90"], ["ADE", "90"], ["AFG", "90"]], flate: [["AFG", "bla", .1], ["ADE", "bla", .1], ["ABC", "bla", .14]], n: { A: "", B: ["4", 0, 20], C: "", D: ["7", 0, 20], E: "", F: ["10", 0, 20], G: "" }, b: 400, hoy: 330, alt: "Tre formlike trekanter med vinkel 40 grader" }), t: "Tre trekanter med samme vinkel. Del høyden på bredden i hver av dem." },
      D`$\frac{3,4}{4}$, $\frac{5,9}{7}$ og $\frac{8,4}{10}$ er alle omtrent 0,84. Forholdet avhenger bare av vinkelen, ikke av størrelsen. Vi trenger navn på sidene. Se fra vinkelen du bruker:

      - **Motstående katet** ligger rett overfor vinkelen.
      - **Hosliggende katet** ligger inntil vinkelen.
      - **Hypotenusen** er alltid overfor den rette vinkelen.`,
      { tab: [["Vinkel", "motstående : hosliggende", "motstående : hypotenus"], ["30°", "0,577", "0,500"], ["35°", "0,700", "0,574"], ["40°", "0,839", "0,643"], ["45°", "1", "0,707"], ["50°", "1,192", "0,766"], ["60°", "1,732", "0,866"]], t: "Forhold for noen vinkler, avrundet. Du kan lage din egen tabell ved å tegne og måle." },
      { eks: D`Khalid sto 10 m fra masta, og øyet hans var 1,6 m over bakken. Hvor høy er masta?`, los: [
        D`*Hvilke sider?* 10 m er hosliggende katet til 40°. Høyden $x$ over øyet er motstående. Bruk den første av de to kolonnene.`,
        D`$\frac{x}{10}=0,839$, så $x=8,39$ m.`,
        D`*Husk øyet:* $8,39+1,6\approx 10,0$ meter. Glemmer du øyehøyden, blir masta over halvannen meter for lav.`] },
      D`### To trekanter du bør kunne
      I noen trekanter trenger du ikke tabell, for du kan *bevise* forholdet. Del en **likesidet** trekant på midten. Da får du vinklene 30°, 60° og 90°. Den korteste kateten er en halv side, altså *halvparten av hypotenusen*. Del et **kvadrat** langs diagonalen, og du får 45°, 45° og 90°. Katetene er like lange, og hypotenusen er $\sqrt{1^2+1^2}=\sqrt{2}$ ganger så lang.`,
      { rad: [{ f: geo({ p: { A: [0, 0], M: [1, 0], B: [2, 0], C: [1, 1.732] }, l: [["AB", ""], ["AC", "2a", { ved: 1 }], ["BC", ""], ["CM", "", { stiplet: true }]], v: [["MAC", "60°"], ["ACM", "30°", { R: 30, rt: 48 }], ["CMA", "90"]], flate: [["AMC", "gronn", .2]], n: { A: "", B: "", C: "", M: ["a", -46, 18] }, b: 210, hoy: 210 }), t: "Halv likesidet trekant" }, { f: geo({ p: { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, l: [["AB", "a"], ["BC", "a"], ["CD", ""], ["DA", ""], ["AC", "a√2", { ved: 1, dx: -4 }]], v: [["BAC", "45°"], ["CBA", "90"]], flate: [["ABC", "gul", .22]], n: { A: "", B: "", C: "", D: "" }, b: 210, hoy: 210 }), t: "Halvt kvadrat" }], t: "I den grønne er den lange kateten a·√3, for (2a)² − a² = 3a²." },
      D`### Stigning
      Står det 8 % på et veiskilt, stiger veien 8 meter for hver 100 meter *bortover*, målt vannrett. Det er motstående delt på hosliggende katet, altså stigningstallet til en linje. 100 % stigning er ikke loddrett. Det er 45°.`,
      { feil: D`Stigningen er 8 %, og veien er 500 m, så jeg kommer $0,08\cdot 500=40$ m opp.`, rett: D`500 meter er lengden *langs* veien, hypotenusen. Regnestykket krever den vannrette lengden. Ved slake stigninger er forskjellen liten: Her blir høyden 39,9 m. Ved 100 % ville svaret blitt 354 m og ikke 500.` },
      { regel: D`1. Finn den rette vinkelen og vinkelen du kjenner.
        2. Sett navn på sidene: motstående, hosliggende, hypotenus.
        3. Velg forholdet med siden du *har* og siden du *vil ha*.
        4. Løs likningen, og sjekk at hypotenusen er lengst.`, navn: "Når du kjenner en vinkel og en side" }
    ], oppg: [
      O(1, D`I en trekant med vinklene 45°, 45° og 90° er en katet 6 cm. Hvor lange er de to andre sidene?`, D`6 cm og $6\sqrt{2}\approx 8,5$ cm`),
      O(2, D`En pinne på 1 m kaster en skygge på 0,8 m. Samtidig er skyggen til et tre 9,6 m. Hvor høyt er treet?`, D`$\frac{9,6}{0,8}=12$ m`),
      O(2, D`En stige på 5 m står med vinkelen 60° mot bakken. Hvor høyt når den, og hvor langt fra veggen står den?`, D`$5\cdot 0,866=4,33$ m. Avstanden er halve hypotenusen: 2,5 m.`),
      O(3, D`Tegn en rettvinklet trekant med en vinkel på 25°. Mål, og finn begge forholdene. Sammenlikn med en annen som har tegnet en større trekant.`, D`Motstående : hosliggende $\approx 0,47$ og motstående : hypotenus $\approx 0,42$. Alle skal få omtrent det samme.`),
      O(3, D`Høyden i en likesidet trekant er 9 cm. Finn siden og arealet.`, D`$9:0,866\approx 10,4$ cm. Arealet er ca. $\frac{10,4\cdot 9}{2}\approx 46,8$ cm².`),
      O(4, D`Hvorfor kan motstående : hypotenus aldri bli større enn 1, mens motstående : hosliggende kan bli så stort du vil?`, D`Hypotenusen er alltid den lengste siden. Den hosliggende kateten kan derimot bli så kort du vil når vinkelen nærmer seg 90°.`),
      O(4, D`Gjør om til prosent og sammenlikn: en rampe som stiger 1 : 15, en vei med 8 % stigning og en trapp med trinn på 17 cm opp og 28 cm inn.`, D`Ca. 6,7 %, 8 % og ca. 60,7 %. Trappa har omtrent 31° stigning.`),
      O(5, D`Du ser toppen av et fjell i 30° over vannrett. Går du 1000 m rett mot fjellet på flat mark, er vinkelen 45°. Hvor høyt er fjellet over deg?`, D`Er høyden $h$, er avstanden til slutt $h$ og i starten $h+1000$. $\frac{h}{h+1000}=0,577$ gir $0,423h=577$, så $h\approx 1360$ m.`)
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Avstand og midtpunkt", ferd: ["m10-koordinat"], antall: [1, 1, 0, 1, 1], inn: [
      D`Et koordinatsystem gjør geometri om til regning. Du kan finne lengder, midtpunkter og rette vinkler uten å måle, bare med tallene. På kartet under er skolen i Hauksund lagt i A(0, 0), idrettshallen i B(8, 0) og kaia i C(1, 7). Én rute er 100 meter.`,
      { f: KART({ y: [-1, 8], h: 270 }, M => L(M.X(0), M.Y(0), M.X(1), M.Y(0), { f: "gronn", b: 3 }) + L(M.X(1), M.Y(0), M.X(1), M.Y(7), { f: "gronn", b: 3, stiplet: true }) + L(M.X(0), M.Y(0), M.X(1), M.Y(7), { f: "bla", b: 3 }) + tx(M.X(1) + 8, M.Y(3.4), "7", { s: 16, f: "gronn", a: "start" })), t: "Fra A til C: 1 bort og 7 opp. Linja er hypotenusen." },
      D`Hvor langt er det i luftlinje fra skolen til kaia? Gå først bortover, så oppover. Det gir en rettvinklet trekant, og resten er Pytagoras: $d^2=1^2+7^2=50$, så $d\approx 7,07$ ruter, altså omtrent 710 meter.

      For to punkter $(x_1,y_1)$ og $(x_2,y_2)$ er katetene $x_2-x_1$ og $y_2-y_1$. Det spiller ingen rolle hvilket punkt du begynner med. Bytter du om, får differansen motsatt fortegn, men kvadratet er det samme. Luftlinja er den korteste veien som finnes. Til fots må du følge gatene, og da blir det nærmere én kilometer. Slik er det nesten alltid: Avstanden i koordinatsystemet er en *nedre grense* for hvor langt det er å gå.

      ### Midt imellom
      Fra $x_1$ til $x_2$ er det $x_2-x_1$. Midtpunktet ligger halvveis:

      $$x_1+\frac{x_2-x_1}{2}=\frac{2x_1+x_2-x_1}{2}=\frac{x_1+x_2}{2}$$

      Det er rett og slett gjennomsnittet. Slik er det i begge retninger.`,
      { regel: D`*Avstand:* $d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$

        *Midtpunkt:* $(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2})$`, navn: "To punkter" },
      { eks: D`En trekant har hjørnene P(1, 1), Q(5, 3) og R(3, 7). Er den rettvinklet?`, f: graf({ x: [0, 7], y: [0, 8], b: 250, h: 270, steg: 1, vis: 2, linje: [{ x1: 1, y1: 1, x2: 5, y2: 3 }, { x1: 5, y1: 3, x2: 3, y2: 7 }, { x1: 3, y1: 7, x2: 1, y2: 1 }], punkt: [{ x: 1, y: 1, farge: "rod" }, { x: 5, y: 3, farge: "rod" }, { x: 3, y: 7, farge: "rod" }], maks: 280 }, M => tx(M.X(1) - 8, M.Y(1) + 16, "P", { s: 16 }) + tx(M.X(5) + 14, M.Y(3) + 6, "Q", { s: 16 }) + tx(M.X(3) + 4, M.Y(7) - 9, "R", { s: 16 })), los: [
        D`$PQ^2=4^2+2^2=20$. $QR^2=(-2)^2+4^2=20$. $PR^2=2^2+6^2=40$.`,
        D`$20+20=40$, så $PQ^2+QR^2=PR^2$. Etter den omvendte Pytagoras-setningen er vinkelen i Q rett. To sider er også like lange.`,
        D`*En annen måte:* Stigningstallet til PQ er $\frac{2}{4}=\frac{1}{2}$, og til QR er det $\frac{4}{-2}=-2$. Produktet er $-1$. Slik er det alltid når to skrå linjer står vinkelrett på hverandre: Dreier du «4 bort og 2 opp» en kvart omgang, blir det «2 tilbake og 4 opp».`] },
      D`De to måtene passer til hver sin oppgave. Pytagoras gir deg lengdene på kjøpet. Stigningstallene er raskest når du bare vil vite om vinkelen er rett, eller når du skal finne *likningen* til en linje som står vinkelrett på en annen.`,
      D`Legg merke til at vi aldri tok roten. Skal du bare *sammenlikne* avstander, holder det å sammenlikne kvadratene. Da slipper du avrunding.

      ### Areal av en skjev trekant
      Tegn et rektangel rundt trekanten, med sider langs rutene. Trekk så fra de rettvinklede trekantene i hjørnene. For hjørnene (1, 1), (6, 3) og (3, 7) er rektangelet $5\cdot 6=30$ ruter. Hjørnene er 5, 6 og 6 ruter. Arealet er $30-17=13$ ruter.`,
      { feil: D`Avstanden fra (2, 5) til ($-1$, 1) er $\sqrt{(2-1)^2+(5-1)^2}$.`, rett: D`$2-(-1)=3$, ikke 1. Fra $-1$ til 2 er det tre skritt. Riktig er $\sqrt{3^2+4^2}=5$. Sett alltid parentes rundt negative koordinater.` },
      { tenk: D`Hvilke punkter ligger nøyaktig 5 fra (0, 0)? Skriv kravet som en likning.`, svar: D`$x^2+y^2=25$. Det er en sirkel. Punktene (3, 4), ($-4$, 3) og (5, 0) passer, og uendelig mange andre.` }
    ], oppg: [
      O(1, D`Finn avstanden og midtpunktet. a) (0, 0) og (6, 8) b) (2, 1) og (2, 9) c) ($-3$, 4) og (5, $-2$)`, D`a) 10 og (3, 4) b) 8 og (2, 5) c) 10 og (1, 1)`),
      O(2, D`M(3, 2) er midtpunktet mellom A(1, 5) og B. Finn B.`, D`Fra A til M: 2 bort og 3 ned. Det samme en gang til: B(5, $-1$)`),
      O(3, D`Vis at firkanten (0, 0), (5, 1), (6, 4), (1, 3) er et parallellogram. Tips: Se på midtpunktene til diagonalene.`, D`Begge midtpunktene er (3, 2). Diagonalene deler hverandre på midten, og da er det et parallellogram.`),
      O(3, D`Linja l går gjennom (2, 3) og har stigningstall $\frac{1}{3}$. Finn likningen til linja som står vinkelrett på l i det samme punktet.`, D`Stigningstallet er $-3$: $y=-3x+9$`),
      O(4, D`Finn arealet av trekanten med hjørnene (0, 2), (7, 0) og (4, 6). Hvor lang er høyden ned på den lengste siden?`, D`Rektangel 42, hjørner 7, 9 og 8. Areal 18. Den lengste siden er $\sqrt{53}\approx 7,28$, så høyden er $\frac{36}{7,28}\approx 4,9$.`),
      O(4, D`Et punkt på $x$-aksen er like langt fra (1, 4) som fra (6, 1). Finn punktet.`, D`$(x-1)^2+16=(x-6)^2+1$ gir $10x=20$, så punktet er (2, 0).`),
      O(5, D`Midtpunktene på sidene i en trekant danner en ny, liten trekant. Undersøk arealet i et eksempel du velger selv. Lag en hypotese, og forklar den.`, D`Arealet er alltid en firedel. Hver side i den lille er halvparten av en side i den store (formlikhet), og $(\frac{1}{2})^2=\frac{1}{4}$.`)
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Geometriske steder", ferd: ["m10-steder"], inn: [
      D`Bak i bygget sto det en sykkelpumpe på fot, av den typen som tåler regn. Runde to ville gi den til kommunen. Kommunen hadde ett krav: Den skulle stå *like langt fra skolen, idrettshallen og kaia*. Finnes det et slikt punkt? Finnes det flere?

      Et **geometrisk sted** er *alle* punktene som oppfyller et krav. Det er en merkelig bruk av ordet *sted*, for det er som regel en hel linje. Du kjenner ett fra før: Alle punkter som er 3 cm fra et punkt P, er en **sirkel** med sentrum P og radius 3 cm.`,
      { rad: [{ f: svg(170, 150, C(85, 78, 52, "bla", { o: .14 }) + C(85, 78, 4, "ink") + L(85, 78, 137, 78, { f: "rod" }) + tx(110, 70, "r", { s: 16, f: "rod" }) + tx(74, 74, "P", { s: 16 }), "Sirkel om P"), t: "Avstanden r fra et punkt: en sirkel" }, { f: svg(190, 150, L(10, 78, 180, 78) + L(10, 38, 180, 38, { f: "bla", b: 3 }) + L(10, 118, 180, 118, { f: "bla", b: 3 }) + L(60, 78, 60, 38, { f: "rod", stiplet: true }) + tx(70, 64, "r", { s: 16, f: "rod", a: "start" }) + tx(174, 70, "l", { s: 16 }), "To linjer parallelle med l"), t: "Avstanden r fra en linje: to parallelle linjer" }], t: "To enkle geometriske steder." },
      D`### Like langt fra to punkter
      Hvor er alle punktene som er like langt fra A som fra B? Midtpunktet M er ett. Går du rett ut fra M, vinkelrett på AB, er du fortsatt like langt fra begge: Trekantene PMA og PMB har samme høyde PM og like store kateter, så hypotenusene PA og PB må være like. Linja heter **midtnormalen** til AB.

      Du *konstruerer* den med passer og linjal: Slå en bue om A og en like stor bue om B. Buene krysser hverandre to steder. Begge er like langt fra A som fra B, så linja gjennom dem er midtnormalen.`,
      { rad: [{ f: svg(230, 220, L(40, 110, 190, 110) + bue(40, 110, 100, -56, 56) + bue(190, 110, 100, 124, 236) + L(115, 18, 115, 204, { f: "bla", b: 3 }) + C(40, 110, 4, "ink") + C(190, 110, 4, "ink") + C(115, 43.9, 4, "rod") + C(115, 176.1, 4, "rod") + tx(28, 130, "A", { s: 17 }) + tx(202, 130, "B", { s: 17 }) + tx(127, 128, "M", { s: 16, a: "start" }) + tx(127, 38, "P", { s: 16, a: "start" }), "Konstruksjon av midtnormalen til AB"), t: "Midtnormalen til AB" }, { f: svg(230, 220, L(20, 190, 215, 190) + L(20, 190, 150, 24) + bue(20, 190, 90, -6, 60) + bue(110, 190, 80, 30, 95) + bue(75.5, 119.1, 80, -35, 28) + L(20, 190, 200, 102.3, { f: "bla", b: 3 }) + C(20, 190, 4, "ink") + C(110, 190, 4, "rod") + C(75.5, 119.1, 4, "rod"), "Konstruksjon av halveringslinja til en vinkel"), t: "Halveringslinja til en vinkel" }], t: "Buene er like store der de hører sammen." },
      D`### Like langt fra to linjer
      Alle punkter som er like langt fra begge beina i en vinkel, ligger på **halveringslinja**. Slå først en bue fra toppunktet, så den krysser begge beina. Slå så to like store buer fra kryssene. Trekk linja fra toppunktet til der de møtes. Med *avstand til en linje* mener vi alltid den korteste veien, vinkelrett inn.`,
      { eks: D`Finn punktet som er like langt fra skolen A(0, 0), hallen B(8, 0) og kaia C(1, 7).`, f: KART({ x: [-1, 9], y: [-3, 8], linje: [] }, M => L(M.X(4), M.Y(-2.8), M.X(4), M.Y(7.8), { f: "bla", b: 2.6 }) + L(M.X(-1), M.Y(26 / 7), M.X(9), M.Y(16 / 7), { f: "gronn", b: 2.6 }) + `<circle cx="${M.X(4)}" cy="${M.Y(3)}" r="${n1((M.X(5) - M.X(0)))}" fill="none" stroke="${FARGE.oransje}" stroke-width="2.4" stroke-dasharray="6 5"/>` + C(M.X(4), M.Y(3), 6, "rod") + tx(M.X(4) + 10, M.Y(3) - 12, "S", { s: 17, f: "rod", a: "start" })), los: [
        D`*Like langt fra A og B:* midtnormalen til AB, altså $x=4$.`,
        D`*Like langt fra A og C:* $x^2+y^2=(x-1)^2+(y-7)^2$. Gang ut: $0=-2x+1-14y+49$, altså $x+7y=25$.`,
        D`*Begge kravene:* $x=4$ gir $7y=21$, så $y=3$. Punktet er S(4, 3).`,
        D`*Kontroll:* Til A: $16+9=25$. Til B: $16+9=25$. Til C: $9+16=25$. Avstanden er 5 ruter, altså 500 meter, til alle tre.`] },
      D`Punktet er sentrum i sirkelen gjennom A, B og C. Det finnes alltid nøyaktig ett slikt punkt, så sant de tre ikke ligger på en rett linje. På kartet lå S midt i en parkeringsplass. Kommunen flyttet pumpa 40 meter og kalte det nesten like langt.`,
      { regel: D`- Fast avstand fra et punkt: *sirkel*
        - Fast avstand fra en linje: *to parallelle linjer*
        - Like langt fra to punkter: *midtnormalen*
        - Like langt fra to linjer som krysser: *halveringslinjene*

        Er det flere krav, leter du der stedene krysser hverandre.`, navn: "Fire geometriske steder" }
    ], oppg: [
      O(1, D`Hvilket geometrisk sted? a) alle steder nøyaktig 5 km fra kirka b) enden av minuttviseren på en klokke c) alle punkter like langt fra to parallelle linjer`, D`a) sirkel b) sirkel c) én parallell linje midt imellom`),
      O(2, D`Konstruer en vinkel på 60° og halver den. Hvilke andre vinkler kan du lage ved å bruke 60° og 90° og halvere?`, D`For eksempel 30°, 15°, 45°, 22,5°, 75° ($60°+15°$), 105° og 120°.`),
      O(3, D`En skatt ligger 4 cm fra A og 5 cm fra B på et kart der AB er 7 cm. Hvor mange steder kan den ligge? Hva om AB var 9 cm, eller 10 cm?`, D`7 cm: to steder. 9 cm: ett sted, for $4+5=9$. 10 cm: ingen.`),
      O(3, D`Tegn et rom på 6 m x 4 m i målestokk 1 : 100. Marker alt som er mindre enn 2 m fra ruteren i det ene hjørnet, og samtidig nærmere den korte veggen ved ruteren enn den lange.`, D`En åttedels sirkel: radius 2 cm fra hjørnet, avgrenset av halveringslinja til hjørnevinkelen (45°) og den korte veggen.`),
      O(4, D`En geit er bundet i et 6 m langt tau til hjørnet av et skur på 4 m x 3 m, på utsiden. Tegn området den når, og regn ut arealet. Bruk $\pi\approx 3,14$.`, D`Trekvart sirkel med $r=6$: 84,8 m². Rundt hjørnene er det 2 m og 3 m tau igjen: en kvart sirkel på 3,1 m² og en på 7,1 m². Til sammen ca. 95 m².`),
      O(4, D`Finn punktet som er like langt fra (0, 0), (6, 0) og (0, 8). Hva er spesielt med hvor det ligger? Forklar hvorfor.`, D`(3, 4). Det er midtpunktet på hypotenusen. Trekanten er halve rektangelet, og diagonalene i et rektangel er like lange og deler hverandre på midten.`),
      O(5, D`Tegn en linje l og et punkt F som ligger 2 cm over den. Finn minst sju punkter som er like langt fra F som fra l. Hvilken kurve får du? Vis det med $F(0, 1)$ og linja $y=-1$.`, D`En parabel. $x^2+(y-1)^2=(y+1)^2$ gir $x^2=4y$, altså $y=\frac{x^2}{4}$.`, { bred: 1 })
    ] },
/* ---------------------------------------------------------------- 9E */
  { navn: "Sannsynlighet i flere trekk", ferd: ["m10-sannsynlighet"], antall: [1, 1, 0, 0, 1], inn: [
      D`Da de 40 syklene kom i september, skrev Amira ned hva som var galt med hver av dem. 24 var punktert, og 18 hadde feil på bremsene. 10 av dem hadde begge deler.`,
      { f: venn(14, 10, 8, 8, "punktert", "bremsefeil"), t: "14 bare punktert, 8 bare bremsefeil, 10 begge deler og 8 uten disse feilene. Til sammen 40." },
      D`**Sannsynligheten** for at en tilfeldig sykkel er punktert, er $\frac{24}{40}=0,6$. Nå tar du to sykler tilfeldig. Hva er sjansen for at begge er punktert? Det kommer an på om du setter den første tilbake.`,
      { rad: [{ f: tregren([["ja", "24/40", [["ja", "24/40"], ["nei", "16/40"]]], ["nei", "16/40", [["ja", "24/40"], ["nei", "16/40"]]]], { b: 250, h: 40 }), t: "Med tilbakelegging" }, { f: tregren([["ja", "24/40", [["ja", "23/39"], ["nei", "16/39"]]], ["nei", "16/40", [["ja", "24/39"], ["nei", "15/39"]]]], { b: 250, h: 40 }), t: "Uten tilbakelegging" }], t: "Ja betyr at sykkelen er punktert. I det andre treet forandrer brøkene seg etter det første trekket." },
      D`Uten tilbakelegging blir det $\frac{24}{40}\cdot \frac{23}{39}\approx 0,354$, og med tilbakelegging $0,6^2=0,36$. Forskjellen er liten her, for det er mange sykler. Med bare fem sykler ville den vært stor.

      **Gang langs grenen, legg sammen grener.** Hvorfor? I seks av ti forsøk er den første punktert. I seks av ti av *disse* er den andre det også. Seks tideler *av* seks tideler er et gangestykke. Ulike grener er derimot ulike måter å lykkes på, og de legges sammen.`,
      { eks: D`Finn sannsynligheten for a) at nøyaktig én av to sykler er punktert b) at minst én er det. Uten tilbakelegging.`, los: [
        D`a) To grener passer: $\frac{24}{40}\cdot \frac{16}{39}+\frac{16}{40}\cdot \frac{24}{39}=2\cdot \frac{384}{1560}\approx 0,492$.`,
        D`b) *Den lange veien:* begge eller nøyaktig én: $0,354+0,492=0,846$.`,
        D`*Den korte veien:* «Minst én» er det motsatte av «ingen». $1-\frac{16}{40}\cdot \frac{15}{39}=1-\frac{240}{1560}\approx 0,846$.`] },
      { regel: D`$P(\text{minst én})=1-P(\text{ingen})$. Lønner seg nesten alltid når det er tre trekk eller flere, for da er det mange grener som gir minst én og bare *én* gren som gir ingen.`, navn: "Minst én" },
      { visste: D`Hvor mange må være sammen for at det er mer enn 50 % sjanse for at to har bursdag samme dag? Bare 23. Finn sjansen for *ingen* like: $\frac{365}{365}\cdot \frac{364}{365}\cdot \frac{363}{365}\cdot \ldots$ med 23 faktorer er omtrent 0,493. Med 25 elever er sjansen for et sammentreff 57 %. Prøv i klassen.` },
      D`### Når du vet noe fra før
      Du ser at en sykkel har feil på bremsene. Hva er sjansen for at den også er punktert? Nå er det bare 18 sykler å velge mellom, og 10 av dem er punktert: $\frac{10}{18}\approx 0,56$. Det kalles **betinget sannsynlighet**. Nevneren blir mindre fordi du vet mer.`,
      { tab: [["", "Punktert", "Ikke punktert", "Sum"], ["Bremsefeil", "10", "8", "18"], ["Ikke bremsefeil", "14", "8", "22"], ["**Sum**", "24", "16", "40"]], t: "I en krysstabell velger du rad eller kolonne før du deler." },
      { feil: D`Sjansen for at en punktert sykkel har bremsefeil, er også $\frac{10}{18}$.`, rett: D`Nå er det de 24 punkterte du velger blant: $\frac{10}{24}\approx 0,42$. Rekkefølgen betyr noe. «De fleste landslagsspillere i fotball er under 35 år» er sant. «De fleste under 35 år er landslagsspillere i fotball» er det ikke.` }
    ], oppg: [
      O(1, D`Bruk krysstabellen. Hva er sannsynligheten for at en tilfeldig sykkel a) har bremsefeil b) har minst én av feilene c) ikke er punktert, når du vet at bremsene er i orden?`, D`a) $\frac{18}{40}=0,45$ b) $\frac{32}{40}=0,8$ c) $\frac{8}{22}\approx 0,36$`),
      O(2, D`En pose har 3 røde og 5 blå kuler. Du trekker to uten tilbakelegging. Tegn et valgtre, og finn sannsynligheten for to ulike farger.`, D`$\frac{3}{8}\cdot \frac{5}{7}+\frac{5}{8}\cdot \frac{3}{7}=\frac{30}{56}=\frac{15}{28}\approx 0,54$`),
      O(3, D`En basketspiller treffer på 70 % av straffekastene. Hva er sannsynligheten for a) tre treff på rad b) minst én bom på tre kast? Hva må du anta?`, D`a) $0,7^3=0,343$ b) $1-0,343=0,657$. Du antar at sjansen er den samme hver gang.`),
      O(3, D`Et lotteri har 500 lodd à 20 kr. Premiene er verdt 3000 kr til sammen. Hvor mye får du igjen per lodd i gjennomsnitt? Hvor mye tjener arrangøren?`, D`6 kr per lodd. Arrangøren får $10\,000-3000=7000$ kr. Kjøp heller loddet for å støtte noe enn for å tjene penger.`),
      O(4, D`Hvor mange ganger må du kaste en terning for at sjansen for minst én sekser skal være over 90 %?`, D`$(\frac{5}{6})^n<0,1$. $n=12$ gir 0,112 og $n=13$ gir 0,093, så 13 kast.`),
      O(4, D`Et varsel for feil på en maskin virker i 95 % av tilfellene når det er feil, og gir falsk alarm i 5 % av tilfellene ellers. 2 % av maskinene har feil. Tenk deg 1000 maskiner, og lag en krysstabell. Alarmen går. Hva er sannsynligheten for at det er feil?`, D`20 med feil, 19 alarmer. 980 uten, 49 alarmer. $\frac{19}{68}\approx 0,28$. De fleste alarmene er falske, fordi feil er sjeldent.`, { bred: 1 }),
      O(5, D`To spiller stein, saks, papir, og den som først vinner to runder, vinner. Uavgjorte runder telles ikke. Hva er sjansen for at det holder med to tellende runder? Lag en egen oppgave om det samme spillet.`, D`Den samme må vinne begge: $\frac{1}{2}$. Ellers trengs en tredje runde.`)
    ] },
/* ---------------------------------------------------------------- 9F */
  { navn: "Test deg selv", inn: [
      D`Den siste lørdagen i mai var hyllene ute, og gulvet kom til syne for første gang på mange år. Det var malt striper der det en gang hadde stått biler. «Gå et skritt tilbake, så ser du at det er en trekant», sa Khalid. Han hadde rett. Stripene møttes to og to, og alle de tre hjørnene var fortsatt skarpe. Tomt var rommet mye større enn noen av dem husket fra september.

      Å se figuren er ofte det vanskeligste i en geometrioppgave. Regningen tar et halvt minutt. Bruk derfor tid på en god hjelpetegning, og skriv på alt du vet. Still så spørsmålet: *Hvor er den rette vinkelen?* Finner du ingen, kan du kanskje lage en ved å tegne en høyde eller gå bortover og oppover langs rutene.

      Tegn hver trekant *for seg selv* når figuren har tre dimensjoner. På papiret ser en rett vinkel i en kasse sjelden rett ut. To små skisser ved siden av tar mindre tid enn å lete etter en feil etterpå.`,
      { tab: [["Du har", "Du vil finne", "Prøv dette"], ["to sider, rett vinkel", "den tredje", "Pytagoras"], ["en side og en vinkel", "en annen side", "forhold fra tabell"], ["to formlike figurer", "en side", "målestokk"], ["to punkter", "lengde", "Pytagoras med koordinater"], ["krav om avstand", "et punkt", "geometriske steder"], ["«minst én»", "en sjanse", D`$1-P(\text{ingen})$`]], t: "Et kart over kapitlet." },
      { eks: D`Et tak har form som en pyramide. Grunnflata er 8 m x 8 m, og høyden er 3 m. Hvor mange kvadratmeter takpapp trengs hvis det går bort 10 %?`, los: [
        D`*Se figuren:* Taket er fire like trekanter. Grunnlinja er 8 m, men høyden i trekanten er *ikke* 3 m. Den går på skrå.`,
        D`*Finn den rette vinkelen:* Fra midten er det 4 m ut til siden. $h^2=3^2+4^2=25$, så $h=5$ m.`,
        D`*Regn:* $4\cdot \frac{8\cdot 5}{2}=80$ m². Med tillegg: $80\cdot 1,10=88$ m².`,
        D`*Sjekk:* Taket må være større enn grunnflata på 64 m², og det er det.`] },
      { f: rom([ROM.pyramide(8, 3, { k: 20, t: ["8 m", "", "5 m"] })], { alt: "Pyramideformet tak" }), t: "Den blå linja er høyden i trekanten, målt langs taket." },
      D`Dette bør du kunne før du går videre:
      - finne to rettvinklede trekanter i en kasse
      - si hvilken katet som er motstående og hosliggende
      - regne avstand, midtpunkt og areal med koordinater
      - kjenne igjen de fire geometriske stedene
      - tegne et valgtre med og uten tilbakelegging
      - bruke en krysstabell når du vet noe fra før`
    ], oppg: [
      O(1, D`Er en kasse på 3 m x 4 m x 12 m lang nok til en stang på 13,5 m?`, D`Nei. $9+16+144=169$, så romdiagonalen er 13 m.`),
      O(1, D`Finn midtpunktet mellom ($-4$, 6) og (2, $-2$), og avstanden mellom dem.`, D`($-1$, 2) og 10`),
      O(2, D`En rampe er 6,0 m lang og danner 30° med bakken. Hvor høyt når den? Hvor langt går den bortover?`, D`3,0 m opp og $\sqrt{27}\approx 5,2$ m bort`),
      O(3, D`Du trekker to lodd av ti. To av loddene er vinnerlodd. Finn sannsynligheten for minst én gevinst.`, D`$1-\frac{8}{10}\cdot \frac{7}{9}=1-\frac{56}{90}=\frac{34}{90}\approx 0,38$`),
      O(3, D`En sirkel har diameter fra (1, 2) til (7, 10). Finn sentrum, radius og arealet. Ligger (8, 9) på sirkelen?`, D`Sentrum (4, 6) og radius 5. Arealet er ca. 78,5. $(8-4)^2+(9-6)^2=25$, så ja.`),
      O(4, D`Tre mobilmaster står i A(0, 0), B(10, 0) og C(2, 6). Beskriv området der A er den nærmeste. Ligger (4, 3) der?`, D`På A-siden av midtnormalene til AB ($x<5$) og AC ($x+3y<10$). (4, 3) gir $4+9=13$, så nei. Den er nærmere C: $\sqrt{13}$ mot 5.`),
      O(4, D`Tre av fire tog er i rute. Du tar to tog etter hverandre og kommer fram i tide bare hvis begge er i rute. Hvor mange ganger på en måned med 20 reiser kan du vente å komme for sent?`, D`$1-\frac{9}{16}=\frac{7}{16}$, og $20\cdot \frac{7}{16}\approx 9$ ganger`),
      O(5, D`Lag en oppgave der svaret er romdiagonalen 15 cm. Alle kantene skal være hele tall. Lag så en der de *ikke* er det, men svaret fortsatt er 15.`, D`For eksempel 2, 10, 11 eller 5, 10, 10 eller 2, 5, 14. Med andre tall: velg $l=9$ og $b=8$, så er $h=\sqrt{225-145}=\sqrt{80}\approx 8,9$.`)
    ] }
  ],
  sam: [
    D`Let etter den rette vinkelen. Romdiagonalen i en kasse er $d^2=l^2+b^2+h^2$.`,
    D`Rettvinklede trekanter med samme spisse vinkel er formlike. Derfor er forholdet mellom to sider fast.`,
    D`Avstanden mellom to punkter er Pytagoras. Midtpunktet er gjennomsnittet av koordinatene.`,
    D`Et geometrisk sted er alle punktene som oppfyller et krav. Flere krav møtes der stedene krysser hverandre.`,
    D`Gang langs grenen, og legg sammen grener. Minst én er $1-P(\text{ingen})$.`,
    D`Vet du noe fra før, blir nevneren mindre. Velg riktig rad i krysstabellen.`],
  samf: `<div style="display:flex;flex-wrap:wrap;gap:.4em .5em;justify-content:center;width:100%">${[["kateter", "a² + b² = c²", P("M20 92h80v-60z", "bla", { o: .3 })], ["kasse", "l² + b² + h² = d²", P("M14 92v-40h66v40zM14 52l24-18h66l-24 18M80 92l24-18v-40", "gul", { o: .3 }) + L(14, 92, 104, 34, { f: "rod", b: 3 })], ["midtnormal", "PA = PB", L(12, 66, 108, 66) + L(60, 14, 60, 100, { f: "bla", b: 3 }) + L(12, 66, 60, 26, { f: "oransje", stiplet: true }) + L(108, 66, 60, 26, { f: "oransje", stiplet: true })], ["valgtre", "gang, legg sammen", L(14, 62, 58, 36) + L(14, 62, 58, 88) + L(58, 36, 104, 22) + L(58, 36, 104, 48) + L(58, 88, 104, 76) + L(58, 88, 104, 102)]].map(([a, b, f]) => `<div style="width:9.8em;max-width:46%">${svg(150, 152, `<g transform="translate(15 0)">${f}</g>` + tx(75, 124, a, { s: 16 }) + tx(75, 145, b, { s: 15, v: 500 }), a + ": " + b, 190)}</div>`).join("")}</div>` }
]];
}
