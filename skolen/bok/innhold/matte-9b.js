/* Matte 9, kapittel 2: Figurer, formlikhet og målestokk. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Firkanter til oversikten. d: tegn diagonalene
const FK = (p, { d = false, hoy = 120, alt = "Firkant", ekstra = [] } = {}) => geo({ p, l: [["AB", ""], ["BC", ""], ["CD", ""], ["DA", ""], ...(d ? [["AC", "", { f: "rod", b: 2, stiplet: true }], ["BD", "", { f: "bla", b: 2, stiplet: true }]] : []), ...ekstra], flate: [["ABCD", "lilla", .14]], n: { A: "", B: "", C: "", D: "" }, b: 170, hoy, kant: 10, alt });
// Trekant delt i n · n små, like trekanter
const DELT = (n, f = 2) => { const p = { A: [0, 0], B: [6, 0], C: [2, 4] }, l = [["AB", ""], ["BC", ""], ["CA", ""]], q = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; for (let i = 1; i < n; i++) { const t = i / n, S = { ["a" + i]: q(p.A, p.B, t), ["b" + i]: q(p.B, p.C, t), ["c" + i]: q(p.C, p.A, t) }; Object.assign(p, S); }
  for (let i = 1; i < n; i++) l.push([["a" + i, "c" + (n - i)], "", { b: 1.6, f: "bla" }], [["a" + i, "b" + (n - i)], "", { b: 1.6, f: "bla" }], [["b" + i, "c" + (n - i)], "", { b: 1.6, f: "bla" }]); const nn = {}; Object.keys(p).forEach(k => { nn[k] = ""; }); return geo({ p, l, flate: [[["A", "a1", "c" + (n - 1)], "oransje", .45]], n: nn, b: 250, hoy: 180, kant: 12, alt: `En trekant delt i ${n * n} like store trekanter` }); };
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Figurer, formlikhet og målestokk", laer: [
    "Beskrive og sortere firkanter og andre mangekanter etter egenskapene deres",
    "Vite når to trekanter må være kongruente, og bruke det til å bevise noe",
    "Forklare hvorfor like vinkler gir samme forhold mellom sidene",
    "Finne ukjente lengder i formlike figurer på mer enn én måte",
    "Regne fram og tilbake mellom kart og virkelighet, og finne en målestokk"],
  inn: [
    { les: "Bilag 2: Kartet i avisa", av: "Tangnes Avis, mandag 22. juni 1959", f: kart({ vis: ["rett", "logg"], k: 13 }), t: "1 cm på avisas eget kart var 2 nautiske mil.", tekst: D`Den stiplede linja er veien til Gråskallen. Den heltrukne er tegnet etter frøken Vollans egen logg: styrt kurs 214 grader, 25 nautiske mil. Leseren kan selv dømme om hun var i nærheten av fyret. *O. B.*` },
    D`Et kart er en tegning med samme form som virkeligheten, bare mindre. Hvis formen virkelig er den samme, kan du måle på papiret og vite noe om havet. Det er den ideen kapitlet handler om. For å stole på den må vi først vite hva «samme form» betyr, og hvorfor det virker.`],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Egenskaper ved figurer", ferd: ["m9-figurer"], antall: [1, 1, 1, 0, 1], inn: [
      D`En **mangekant** er en figur med bare rette sider. Firkantene har egne navn etter egenskapene sine, og navnene overlapper. Et kvadrat er også et rektangel, slik en labrador også er en hund.`,
      { rad: [{ f: FK({ A: [0, 0], B: [5, 0], C: [6.6, 3], D: [1.6, 3] }, { d: true, alt: "Parallellogram" }), t: "Parallellogram" }, { f: FK({ A: [0, 0], B: [3.6, 0], C: [5.7, 2.92], D: [2.1, 2.92] }, { d: true, alt: "Rombe" }), t: "Rombe" }, { f: FK({ A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3] }, { d: true, alt: "Rektangel" }), t: "Rektangel" }, { f: FK({ A: [0, 0], B: [3, 0], C: [3, 3], D: [0, 3] }, { d: true, alt: "Kvadrat" }), t: "Kvadrat" }] },
      { tab: [["Figur", "Kjennetegn", "Diagonalene"], ["Trapes", "minst to sider er parallelle", ""], ["Parallellogram", "to par parallelle sider", "deler hverandre på midten"], ["Rombe", "parallellogram med fire like sider", "står dessuten vinkelrett på hverandre"], ["Rektangel", "parallellogram med fire rette vinkler", "er dessuten like lange"], ["Kvadrat", "både rektangel og rombe", "har alle tre egenskapene"]] },
      D`Egenskapene *arves*. Alt som gjelder for parallellogrammer, gjelder også for romber, rektangler og kvadrater, for de er parallellogrammer med noe ekstra. Den andre veien går det ikke: Alle kvadrater er rektangler, men ikke alle rektangler er kvadrater.

      ### Vinkelsummen i en mangekant
      I en trekant er vinklene til sammen 180°. Trekk alle diagonalene fra *ett* hjørne i en mangekant, og du får bare trekanter. To av hjørnene er naboer som ikke gir noen ny trekant, så med $n$ hjørner blir det $n-2$ trekanter.`,
      { f: geo({ p: { A: [0, 0], B: [4, -.4], C: [6, 2], D: [5, 4.6], E: [1.6, 5], F: [-1, 2.8] }, l: [["AB", ""], ["BC", ""], ["CD", ""], ["DE", ""], ["EF", ""], ["FA", ""], ["AC", "", { f: "bla", b: 2, stiplet: true }], ["AD", "", { f: "bla", b: 2, stiplet: true }], ["AE", "", { f: "bla", b: 2, stiplet: true }]], flate: [["ABC", "rod", .16], ["ACD", "gul", .3], ["ADE", "gronn", .16], ["AEF", "lilla", .16]], n: { B: "", C: "", D: "", E: "", F: "" }, b: 300, hoy: 220, kant: 20, alt: "Sekskant delt i fire trekanter fra ett hjørne" }), t: "En sekskant blir fire trekanter: 4 · 180° = 720°." },
      { regel: D`Vinkelsummen i en mangekant med $n$ hjørner er $(n-2)\cdot 180°$.

        I en **regulær** mangekant er alle sidene like lange og alle vinklene like store. Hver vinkel er da $\frac{(n-2)\cdot 180°}{n}$.`, navn: "Vinkelsum" },
      { eks: D`Badegulv legges ofte med sekskantede fliser. Hvorfor virker det, og hvorfor finnes det ikke gulv med bare regulære femkanter?`, los: [
        D`Vinkelen i en regulær sekskant: $\frac{4\cdot 180°}{6}=120°$. Tre fliser rundt et punkt blir $3\cdot 120°=360°$. Det går akkurat opp.`,
        D`Femkant: $\frac{3\cdot 180°}{5}=108°$. Tre fliser blir 324°, og det mangler 36°. Fire blir 432°, og det er for mye.`,
        D`Rundt hvert punkt må det bli nøyaktig 360°. Derfor er det bare tre regulære mangekanter som dekker et gulv alene: trekanten ($6\cdot 60°$), kvadratet ($4\cdot 90°$) og sekskanten ($3\cdot 120°$).`] },
      { feil: D`En figur med fire like lange sider er et kvadrat.`, rett: D`Det er en rombe. Skyv et kvadrat på skrå, og sidene er like lange, men vinklene er ikke rette lenger. Kvadratet må ha begge deler.` },
      { tenk: D`Du vil kontrollere om en døråpning er et rektangel, men har bare et målebånd. Hva måler du?`, svar: D`Mål først at de motstående sidene er parvis like lange. Da er det et parallellogram. Mål så diagonalene: Er de like lange, er det et rektangel. Snekkere gjør akkurat dette.` }
    ], oppg: [
      O(1, D`Hvilke navn passer på en firkant med fire rette vinkler og to par like lange sider, der nabosidene er ulike?`, D`Rektangel, og dermed også parallellogram og trapes.`),
      O(2, D`Finn vinkelsummen i en åttekant. Hvor stor er hver vinkel når den er regulær?`, D`$6\cdot 180°=1080°$, og $1080°:8=135°$.`),
      O(2, D`Rett eller galt? Begrunn.`.concat("\n\na) Alle romber er parallellogrammer.\n\nb) Alle parallellogrammer er romber.\n\nc) Noen rektangler er romber.\n\nd) Et trapes kan ha to rette vinkler."), svar(D`Rett. De har to par parallelle sider.`, D`Galt. Sidene kan ha ulik lengde.`, D`Rett. Kvadratene er det.`, D`Rett. Tenk på en vegg under et skråtak.`)),
      O(3, D`Fire av vinklene i en femkant er 95°, 120°, 88° og 130°. Finn den siste.`, D`$540°-433°=107°$.`),
      O(3, D`I et parallellogram er den ene vinkelen 40° større enn naboen. Finn alle vinklene.`, D`Nabovinklene i et parallellogram er til sammen 180°: $x+x+40=180$ gir $x=70$. Vinklene er 70°, 110°, 70° og 110°.`),
      O(4, D`Hver vinkel i en regulær mangekant er 156°. Hvor mange hjørner har den? Finn svaret på to måter: med vinkelsummen, og ved å se på hvor mye du svinger i hvert hjørne når du går rundt figuren.`, D`$(n-2)\cdot 180=156n$ gir $24n=360$ og $n=15$. Eller: I hvert hjørne svinger du $180°-156°=24°$. Rundt hele figuren svinger du 360°, så $360:24=15$.`),
      O(4, D`Et gulv legges med regulære åttekanter og kvadrater med like lange sider. Vis at det går opp rundt hvert punkt. Tegn en skisse.`, D`To åttekanter og ett kvadrat: $135°+135°+90°=360°$.`),
      O(5, D`«Jo flere hjørner en mangekant har, desto større er vinkelsummen, så til slutt må vinklene i en regulær mangekant bli så store vi bare vil.» Undersøk påstanden for 10, 100 og 1000 hjørner. Hva er riktig, og hva er galt?`, D`Vinkelsummen vokser uten grense, men hver vinkel er 144°, 176,4° og 179,64°. Hver vinkel er $180°-\frac{360°}{n}$, så den nærmer seg 180° uten å nå fram.`)
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Kongruens", ferd: ["m9-kongruens"], antall: [1, 1, 0, 1, 0], inn: [
      D`To figurer er **kongruente** når de har samme form *og* samme størrelse. Klipper du ut den ene, kan du flytte, dreie eller snu den så den dekker den andre helt.

      I kongruente trekanter er alle tre sidene og alle tre vinklene parvis like. Det er seks mål. Må du kontrollere alle? Prøv å tegne en trekant der sidene skal være 4 cm, 5 cm og 6 cm. Sett av den lengste siden, og slå én sirkelbue fra hver ende. Buene møtes på bare ett sted på hver side av linja, og de to trekantene er speilbilder. Tre sider er altså nok: Alle som følger oppskriften, får den samme trekanten.`,
      { f: geo({ p: { A: [0, 0], B: [6, 0], C: [2.25, 3.307] }, l: [["AB", "6 cm"], ["AC", "4 cm"], ["BC", "5 cm"]], n: {}, flate: [["ABC", "bla", .16]], b: 330, hoy: 230, kant: 34, ekstra: (X, Y) => { const r1 = X(4) - X(0), r2 = X(5) - X(0), pt = (cx, r, g) => `${n1(X(cx) + r * Math.cos(g * Math.PI / 180))} ${n1(Y(0) - r * Math.sin(g * Math.PI / 180))}`; return P(`M${pt(0, r1, 66)}A${n1(r1)} ${n1(r1)} 0 0 1 ${pt(0, r1, 42)}`, "none", { k: "oransje", st: "5 5" }) + P(`M${pt(6, r2, 131)}A${n1(r2)} ${n1(r2)} 0 0 0 ${pt(6, r2, 149)}`, "none", { k: "gronn", st: "5 5" }); }, alt: "Trekant med sidene 4, 5 og 6 cm, laget med to sirkelbuer" }), t: "Buen fra A har radius 4 cm, og buen fra B har radius 5 cm. De bestemmer hvor C må ligge." },
      D`To andre utvalg gjør samme nytten. Kjenner du to sider og vinkelen *mellom* dem, tegner du vinkelen og setter av de to lengdene på hvert sitt bein. Da ligger alle tre hjørnene fast. Kjenner du én side og vinkelen i hver ende av den, tegner du siden og en stråle fra hver ende. To stråler krysser hverandre i bare ett punkt, og der må det siste hjørnet være.`,
      { regel: D`To trekanter er kongruente når de har parvis like
        - **SSS:** tre sider,
        - **SVS:** to sider og vinkelen *mellom* dem,
        - **VSV:** to vinkler og siden *mellom* dem.

        Vet du at to trekanter er kongruente, vet du at også resten av målene er like.`, navn: "Når kan du være sikker?" },
      D`Den siste setningen er grunnen til at kongruens er nyttig. Du kontrollerer tre mål og får tre til gratis. Det gjør det mulig å *bevise* ting om figurer, ikke bare måle.`,
      { eks: D`Bevis at diagonalene i et parallellogram deler hverandre på midten.`, f: geo({ p: { A: [0, 0], B: [6, 0], C: [8, 3.4], D: [2, 3.4], S: [4, 1.7] }, l: [["AB", ""], ["BC", ""], ["CD", ""], ["DA", ""], ["AC", "", { f: "bla", b: 2 }], ["BD", "", { f: "bla", b: 2 }]], v: [["BAS", "", { R: 34, f: "rod" }], ["DCS", "", { R: 34, f: "rod" }], ["ABS", "", { R: 26, f: "gronn" }], ["CDS", "", { R: 26, f: "gronn" }]], flate: [["ABS", "gul", .4], ["CDS", "gul", .4]], n: { S: ["S", 0, -17] }, b: 330, hoy: 180, kant: 28, alt: "Parallellogram ABCD med diagonaler som krysser i S" }), los: [
        D`Se på trekantene $ABS$ og $CDS$. $AB$ og $CD$ er like lange, for de er motstående sider i et parallellogram. (Hvorfor de alltid er like, beviser du selv i en av oppgavene.)`,
        D`$AB$ og $CD$ er parallelle. Da er de røde vinklene like store, og de grønne vinklene er like store.`,
        D`To vinkler og siden mellom dem er like. Etter VSV er trekantene kongruente.`,
        D`Da er $AS=CS$ og $BS=DS$. Diagonalene deler hverandre på midten. Vi har ikke målt noe, så det gjelder *alle* parallellogrammer.`] },
      { eks: D`Vis at vinklene ved grunnlinja i en likebeint trekant er like store.`, f: geo({ p: { A: [0, 0], B: [4, 0], C: [2, 4], M: [2, 0] }, l: [["AM", ""], ["MB", ""], ["AC", "", {}], ["BC", ""], ["CM", "", { f: "bla", b: 2, stiplet: true }]], v: [["MAC", "", { f: "oransje" }], ["MBC", "", { f: "oransje" }]], n: { M: ["M", 0, 18] }, b: 230, hoy: 220, kant: 28, alt: "Likebeint trekant ABC med linje fra C til midten av AB" }), los: [
        D`Kall trekanten $ABC$ med $AC=BC$, og la $M$ være midten av $AB$. Trekk linja $CM$.`,
        D`$AC=BC$, $\;AM=BM$, og $CM$ er felles for begge trekantene. Etter SSS er $AMC$ og $BMC$ kongruente.`,
        D`Vinklene ved $A$ og $B$ hører sammen, så de er like store. Vi får også vite at de to vinklene ved $M$ er like. De er 180° til sammen, så begge er 90°.`] },
      { feil: D`Trekantene har to like sider og én lik vinkel, så de er kongruente.`, rett: D`Ikke hvis vinkelen ligger utenfor de to sidene. Da kan det finnes to forskjellige trekanter. I figuren under er vinkelen ved $A$ og sidene $AB$ og $BC$ like i begge.` },
      { f: geo({ p: { A: [0, 0], B: [4.6, 3.2], C: [2.7, 0], D: [6.5, 0] }, l: [["AD", ""], ["AB", "5,6"], ["BC", "3,7", { f: "rod", ved: 1, dx: -4 }], ["BD", "3,7", { f: "bla" }]], v: [["DAB", "35°"]], flate: [["ABC", "rod", .1], ["ABD", "bla", .1]], n: { C: ["C", 0, 18], D: ["D", 0, 18] }, b: 330, hoy: 190, kant: 30, alt: "To ulike trekanter med samme vinkel ved A og samme lengder AB og BC" }), t: "Trekantene ABC og ABD har to like sider og en lik vinkel, men er ikke kongruente." }
    ], oppg: [
      O(1, D`Trekant $ABC$ er kongruent med trekant $DEF$. $AB=7$ cm, $\;BC=5$ cm, og vinkelen ved $C$ er 80°. Hva vet du om trekant $DEF$?`, D`$DE=7$ cm, $\;EF=5$ cm, og vinkelen ved $F$ er 80°.`),
      O(2, D`Kan du være sikker på at trekantene er kongruente når de har parvis like …`.concat("\n\na) tre vinkler?\n\nb) to sider på 6 cm og 8 cm, og 50° mellom dem?\n\nc) sidene 3 cm, 7 cm og 8 cm?"), svar("Nei, størrelsen kan være ulik.", "Ja, SVS.", "Ja, SSS.")),
      O(3, D`En hageport av fire planker blir skjev når den slites, helt til noen skrur på en skrå planke. En krakk med tre bein vipper ikke, selv om gulvet er ujevnt. Den ene av disse kan forklares med SSS. Hvilken, og hvordan?`, D`Porten. Fire sider bestemmer ikke en firkant, for den kan skyves på skrå. Den skrå planken deler porten i to trekanter, og tre sider bestemmer en trekant helt. Da kan ikke formen endre seg uten at noe brekker. (Krakken handler om noe annet: Tre punkter ligger alltid i samme plan.)`),
      O(3, D`I trekantene $ABC$ og $PQR$ er vinkel $A=40°$, vinkel $B=60°$ og $AB=9$ cm, mens vinkel $P=40°$, vinkel $R=80°$ og $PQ=9$ cm. Er de kongruente?`, D`Ja. Vinkel $Q$ er $180°-40°-80°=60°$, så VSV passer med $AB=PQ$.`),
      O(4, D`I et parallellogram er motstående sider parallelle. Bruk bare det til å bevise at en diagonal deler det i to kongruente trekanter. Hva vet du da om de motstående sidene? Hva forteller det om arealformelen for trekanter?`, D`Diagonalen $AC$ gir trekantene $ABC$ og $CDA$. $AB$ og $DC$ er parallelle, så vinklene $BAC$ og $DCA$ er like. $BC$ og $AD$ er parallelle, så vinklene $BCA$ og $DAC$ er like. $AC$ er felles: VSV. Da er $AB=CD$ og $BC=DA$, så motstående sider er alltid like lange. Hver trekant er halvparten av parallellogrammet, og $A=\frac{g\cdot h}{2}$.`),
      O(4, D`Du skal finne bredden av en elv uten å krysse den. Fra $A$ rett overfor et tre på den andre siden går du 20 m langs bredden til en påle $P$ og 20 m til, til $B$. Så går du rett bort fra elva til du ser pålen og treet på samme linje. Da har du gått 35 m. Hvor bred er elva, og hvorfor virker det?`, D`35 m. Trekantene ved $P$ har en rett vinkel, en side på 20 m og like store toppvinkler ved $P$. Etter VSV er de kongruente, så avstanden til treet er den samme som du gikk.`),
      O(5, D`Diagonalene i en firkant deler hverandre på midten *og* står vinkelrett på hverandre. Bevis at alle fire sidene må være like lange.`, D`Diagonalene lager fire rettvinklede trekanter. I alle er de korte sidene halve diagonaler, parvis like, og vinkelen mellom dem er 90°. Etter SVS er alle fire kongruente. De har da like lange lengste sider, og det er sidene i firkanten. Den er en rombe.`)
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Formlikhet", ferd: ["m9-formlikhet"], antall: [1, 1, 1, 0, 0], inn: [
      D`Figurer med samme form, men gjerne ulik størrelse, er **formlike**. Et bilde og en forstørrelse av det er formlike. Da er alle vinklene de samme, og alle lengdene er ganget med det samme tallet, **forholdstallet**.

      For trekanter er det nok å vite at *vinklene* er like. Da følger resten av seg selv. Det er ikke opplagt, så la oss se hvorfor.`,
      { rad: [{ f: DELT(2), t: "Alle sidene er 2 ganger så lange." }, { f: DELT(3), t: "Alle sidene er 3 ganger så lange." }] },
      D`Den store trekanten til venstre er delt med linjer som er parallelle med sidene. Parallelle linjer lager like vinkler overalt, og de små trekantene har også en side felles med naboen. Etter VSV er de fire små kongruente. Den oransje og den store har de samme vinklene, og hver side i den store består av nøyaktig to små sider. Til høyre er det tre små på hver side, og slik kan vi fortsette. Med like vinkler har altså alle sidene vokst like mye.`,
      { regel: D`To trekanter er formlike når vinklene er parvis like store. Det holder med **to** vinkler, for den tredje følger av vinkelsummen.

        I formlike figurer er forholdet mellom sider som hører sammen, det samme hele veien. Sidene som hører sammen, ligger overfor like store vinkler.`, navn: "Formlike trekanter" },
      { eks: D`Trekantene er formlike. Finn $x$ og $y$.`, f: `<div style="display:flex;gap:18px;justify-content:center;align-items:flex-end">${geo({ p: { A: [0, 0], B: [6, 0], C: [1.2, 3.4] }, l: [["AB", "6"], ["BC", "5,9"], ["AC", "x"]], v: [["BAC", "", { f: "rod" }], ["ABC", "", { f: "bla" }]], n: { A: "", B: "", C: "" }, b: 190, hoy: 150, kant: 26 })}${geo({ p: { A: [0, 0], B: [6, 0], C: [1.2, 3.4] }, l: [["AB", "15"], ["BC", "y"], ["AC", "9"]], v: [["BAC", "", { f: "rod" }], ["ABC", "", { f: "bla" }]], n: { A: "", B: "", C: "" }, b: 330, hoy: 260, kant: 28 })}</div>`, los: [
        D`Sidene på 6 og 15 hører sammen. Forholdstallet er $\frac{15}{6}=2,5$.`,
        D`Den store siden $y$ er $5,9\cdot 2,5=14,75$.`,
        D`Den lille siden $x$ er $9:2,5=3,6$.`,
        D`Du kan også løse $x$ som en likning, med sidene som hører sammen, på samme plass: $\frac{x}{9}=\frac{6}{15}$ gir $x=\frac{6\cdot 9}{15}=3,6$.`] },
      D`Hvilken måte er best? Forholdstallet lønner seg når det er et pent tall, eller når du skal finne flere sider. Likningen lønner seg når forholdstallet er stygt, for eksempel $\frac{15}{7}$, eller når $x$ er med på flere steder.

      ### Mål det du ikke når
      To ting som kaster skygge samtidig, gir formlike trekanter: Begge har en rett vinkel, og sola står like høyt for begge.`,
      { eks: D`Flaggstanga på Tangnes kaster en skygge på 13,5 m. Samtidig har en årestump på 2 m en skygge på 3 m. Hvor høy er stanga?`, f: geo({ p: { A: [0, 0], B: [13.5, 0], C: [13.5, 9], P: [16, 0], Q: [19, 0], S: [19, 2] }, l: [["AB", "13,5 m"], ["BC", "h", { f: "bla" }], ["AC", "", { stiplet: true, f: "oransje", b: 2 }], ["PQ", "3 m"], ["QS", "2 m", { f: "bla" }], ["PS", "", { stiplet: true, f: "oransje", b: 2 }]], v: [["ABC", "90"]], n: { A: "", B: "", C: "", P: "", Q: "", S: "" }, b: 440, hoy: 240, kant: 40, alt: "Stolpe med skygge og en liten målestokk med skygge" }), los: [
        D`Forholdet mellom høyde og skygge er det samme: $\frac{h}{13,5}=\frac{2}{3}$.`,
        D`$h=\frac{2\cdot 13,5}{3}=9$ m.`] },
      { gjor: D`Strekk ut armen og hold en linjal loddrett foran deg. Mål avstanden fra øyet til linjalen, og se hvor mange centimeter et hus eller en person dekker. Vet du hvor høy personen er, kan du regne ut avstanden. Skritt den opp etterpå og sammenlikn.`, navn: "Avstand med linjal" },
      { feil: D`Den ene trekanten har sidene 4 og 6, den andre 7 og 9. Begge er vokst med 3, så de er formlike.`, rett: D`Formlikhet handler om å *gange*, ikke om å legge til. $7:4=1,75$, men $9:6=1,5$. Forholdet er ikke det samme, så de er ikke formlike.` }
    ], oppg: [
      O(1, D`To formlike trekanter har korteste side 3 cm og 12 cm. Den lengste siden i den lille er 5 cm. Hvor lang er den lengste i den store?`, D`Forholdstallet er 4, så 20 cm.`),
      O(2, D`En trekant har vinklene 35° og 85°. En annen har 60° og 85°. Er de formlike?`, D`Ja. Den siste vinkelen er 60° i den første og 35° i den andre, så begge har 35°, 60° og 85°.`),
      O(2, D`Et foto er 10 cm x 15 cm. Du vil ha det 40 cm bredt på den lange siden. Hvor høyt blir det? Fyller det en ramme på 30 cm x 40 cm?`, D`$10\cdot \frac{40}{15}\approx 26,7$ cm. Nei, det blir igjen omtrent 3,3 cm tom ramme.`),
      O(3, D`Du er 1,60 m høy og står 4 m fra en lyktestolpe. Skyggen din er 2 m lang. Hvor høyt henger lampa? Tegn først.`, D`Den store trekanten har grunnlinje $4+2=6$ m. $\frac{h}{6}=\frac{1,6}{2}$ gir $h=4,8$ m.`),
      O(3, D`Astri holder en linjal 60 cm fra øyet. En seilbåt med 9 m høy mast dekker 1,8 cm. Hvor langt unna er båten? Hvor mye dekker den når avstanden er halvert?`, D`$\frac{a}{9}=\frac{60}{1,8}$ gir $a=300$ m. På 150 m dekker den 3,6 cm.`),
      O(4, D`I en trekant $ABC$ ligger $D$ på $AC$ og $E$ på $BC$ slik at $DE$ er parallell med $AB$. $AB=12$, $\;DE=8$ og $CD=10$. Finn $AC$ og $AD$. Hvorfor kan du ikke bruke $AD$ direkte i forholdet?`, D`$\frac{AC}{10}=\frac{12}{8}$ gir $AC=15$, så $AD=5$. $AD$ er ikke en side i noen av de to formlike trekantene ($CDE$ og $CAB$), bare en del av en side.`),
      O(4, D`To trekanter har sidene 6, 8, 11 og 9, 12, 16. Er de formlike? Endre ett tall så de blir det. Finnes det flere måter?`, D`$9:6=1,5$, $\;12:8=1,5$, men $16:11\approx 1,45$. Nei. Bytt 16 med 16,5, eller 11 med $16:1,5\approx 10,7$.`),
      O(5, D`Vis at to rettvinklede trekanter er formlike hvis de har *én* spiss vinkel til felles. Bruk det til å forklare hvorfor en vei med «8 % stigning» er like bratt om den er 100 m eller 3 km lang.`, D`Den rette vinkelen er den andre felles vinkelen, så to vinkler er like, og trekantene er formlike. Forholdet mellom høyde og lengde er da det samme uansett størrelse. 8 % betyr at det er 0,08, og det bestemmer vinkelen.`)
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Målestokk og kart", ferd: ["m9-malestokk"], antall: [1, 1, 1, 0, 0], inn: [
      D`Et kart er formlikt med landskapet sett ovenfra. Forholdstallet kalles **målestokken**. 1 : 50 000 betyr at 1 cm på kartet er 50 000 cm i virkeligheten, altså 500 meter. Et *lite* tall bak kolon betyr at kartet viser mange detaljer.`,
      { regel: D`- Fra kart til virkelighet: **gang** med målestokken.
        - Fra virkelighet til kart: **del** på målestokken.
        - Skal du finne målestokken, må begge lengdene ha samme enhet før du deler.`, navn: "Målestokk" },
      { eks: D`På et turkart i 1 : 50 000 er det 7,4 cm mellom to hytter i luftlinje. Hvor langt er det? Hvor mange centimeter blir 12 km på det samme kartet?`, los: [
        D`$7,4\cdot 50\,000=370\,000$ cm $=3700$ m $=3,7$ km.`,
        D`Den andre veien: 12 km = $1\,200\,000$ cm, og $1\,200\,000:50\,000=24$ cm.`,
        D`Raskere i hodet: 1 cm er 0,5 km. Da er 7,4 cm halvparten av 7,4 km.`] },
      D`Hvor nøyaktig er svaret? Med linjal bommer du lett med en millimeter, og på dette kartet er 1 mm det samme som 50 meter. Vi bør si «omtrent 3,7 km», ikke «3700 meter». Jo mindre tegningen er, desto mer betyr en liten målefeil.
`,
      D`### Kurser
      På sjøen oppgis en retning som et tall fra 0° til 360°. Du begynner mot nord og dreier samme vei som klokka. Øst er 90°, sør 180° og vest 270°. I denne boka er alle kurser målt fra den geografiske nordpolen, ikke dit magnetnålen peker. Det kalles rettvisende kurs.`,
      { f: kompass([[230, "230°", "bla"], [50, "50°", "gronn"]]), t: "Fra Tangnes ligger Gråskallen i retning 230°. Den motsatte retningen er 230° − 180° = 50°." },
      { eks: D`Kontroller kartet i avisa. Tegn linja til fyret og linja etter loggen, og mål avstanden mellom endepunktene. Bruk 1 cm for 2 nautiske mil. Hva er målestokken som et forhold?`, f: kart({ vis: ["rett", "logg", "gap"], tekst: { rett: "12 cm", logg: "12,5 cm", gap: "?" }, k: 12, ekstra: (X, Y) => { const r = 62, p = g => `${n1(X(0) + r * Math.sin(g * Math.PI / 180))} ${n1(Y(0) - r * Math.cos(g * Math.PI / 180))}`; return P(`M${p(214)}A${r} ${r} 0 0 1 ${p(230)}`, "none", { k: "oransje" }) + tx(X(0) - 58, Y(0) + 70, "16°", { s: 15, f: "oransje" }); }, alt: "Kartet med to linjer fra Tangnes, 12 cm og 12,5 cm, og 16 grader mellom dem" }), los: [
        D`Fyret: 24 nm blir $24:2=12$ cm i retning 230°. Loggen: 25 nm blir 12,5 cm i retning 214°. Vinkelen mellom linjene er $230°-214°=16°$.`,
        D`Mål mellom endene med linjal. Du får omtrent 3,5 cm, og det er $3,5\cdot 2=7$ nautiske mil. Det stemmer med juryen, som skrev «nesten 7».`,
        D`Målestokken: 2 nm er $2\cdot 1852=3704$ m $=370\,400$ cm. Altså 1 : 370 400.`] },
      { feil: D`2 cm på kartet i 1 : 50 000 er 100 000 cm, altså 100 km.`, rett: D`100 000 cm er 1000 m, og det er 1 km. Fra centimeter til kilometer deler du på 100 *og* på 1000. En sjekk: Turkart i 1 : 50 000 har 2 cm mellom rutelinjene, og en rute er 1 km.` },
      { visste: D`Et flatt kart kan aldri være helt formlikt med jorda, for jorda er rund. På små områder merkes det ikke. På et verdenskart i den vanlige Mercator-tegningen ser Grønland omtrent like stort ut som Afrika. I virkeligheten er Afrika omtrent fjorten ganger så stort.` }
    ], oppg: [
      O(1, D`Målestokken er 1 : 20 000. Hvor langt er 6 cm på kartet i virkeligheten? Hvor langt er 3 km på kartet?`, D`$120\,000$ cm $=1,2$ km. 3 km er $300\,000$ cm, og $300\,000:20\,000=15$ cm.`),
      O(1, D`Hva er den motsatte retningen av 90°, av 214° og av 310°?`, D`270°, 34° og 130°.`),
      O(2, D`En stue på 6,2 m x 4,5 m tegnes i 1 : 50. Hvor stor blir tegningen? Hvor stor er en sofa som er 4,4 cm lang på tegningen?`, D`12,4 cm x 9 cm. Sofaen er 220 cm.`),
      O(2, D`En maur er tegnet 12 cm lang i målestokk 15 : 1. Hvor lang er den?`, D`$12:15=0,8$ cm $=8$ mm.`),
      O(3, D`På et kart uten målestokk er det 9 cm mellom to byer. Et skilt sier at det er 27 km i luftlinje. Finn målestokken. Hva hadde du fått hvis skiltet gjaldt bilveien, og hvorfor er det et problem?`, D`$2\,700\,000:9=300\,000$, altså 1 : 300 000. Bilveien svinger og er lengre enn linja på kartet. Da ville målestokken blitt feil: Alle avstander ville sett for lange ut.`),
      O(4, D`En båt seiler 8 nm i retning 90° og så 6 nm i retning 180°. Tegn turen i målestokk 1 cm for 1 nm. Hvor langt fra start er den, og omtrent hvilken kurs må den styre for å komme rett tilbake?`, D`10 nm. Båten ligger sørøst for start. Retningen tilbake måles til omtrent 307° (nordvest).`),
      O(4, D`En hytte på 80 m² er tegnet i 1 : 100. Hvor mange kvadratcentimeter er den på tegningen? Forklar hvorfor svaret ikke er 80 m² delt på 100.`, D`80 cm². 1 m er 1 cm på tegningen, så 1 m² blir 1 cm². *Lengdene* er delt på 100, men arealet på $100\cdot 100=10\,000$: $800\,000\text{ cm}^2:10\,000=80$ cm².`),
      O(5, D`Juryen regnet avstanden mellom fyret og punktet i loggen til nesten 7 nautiske mil. Tegn i målestokk og undersøk hvor følsomt svaret er: Hvor stor blir avstanden hvis kursen egentlig var 220°? Og 230°? Hvor nøyaktig må en kurs være for at en båt skal treffe innen 1 nm etter 24 nm?`, D`Ved 220° blir den omtrent 4,4 nm, og ved 230° er den 1 nm (hun har logget 25, ikke 24). Hver grad gir omtrent 0,4 nm til siden etter 24 nm. For å treffe innen 1 nm må kursen stemme på litt over 2 grader.`)
    ] },
/* ---------------------------------------------------------------- 2E */
  { navn: "Test deg selv", inn: [
      D`Kongruens, formlikhet og målestokk er tre utgaver av samme idé: Noe er likt, og derfor vet du mer enn du har målt. Her er et eksempel der to av dem er med.`,
      { eks: D`En trekantet tomt er tegnet i 1 : 500. Sidene på tegningen er 6 cm, 8 cm og 10 cm. Det skal settes opp gjerde rundt, og naboen har en tomt med samme form der den lengste siden er 75 m. Hvor mange meter gjerde trenger hver av dem?`, los: [
        D`1 cm er 500 cm = 5 m. Sidene er 30 m, 40 m og 50 m, og omkretsen er 120 m.`,
        D`Naboens tomt er formlik. Forholdstallet er $75:50=1,5$.`,
        D`Omkretsen er også en lengde, så den blir $120\cdot 1,5=180$ m. Du trenger ikke finne de andre sidene.`] },
      D`### Protokollen, linje 2
      Juryen sier: *Kursen i loggen fører båten nesten 7 nautiske mil fra fyret.*

      Du har tegnet det selv, og avstanden stemmer. Tegningen er riktig. Skriv *holder* bak den.

      Men spør hva tegningen viser. Den er ikke laget av noen som så båten. Den er laget av to tall i en loggbok: kurs 214 og 25 nautiske mil. Den som tegner, går ut fra at de to tallene er alt som trengs for å vite hvor en båt er etter fem timer på havet. Er de det? Skriv spørsmålet i margen, og la det stå.

      Det er en ting til. 214 er et merkelig tall. Hadde noen villet dikte opp en tur til fyret, ville de slått opp retningen i kartet og skrevet 230. Det tar ett minutt. Den som skrev 214, har enten tatt grundig feil, eller hatt en grunn.

      Et regnestykke kan altså være riktig og en tegning nøyaktig, og svaret kan likevel handle om noe annet enn spørsmålet. Det kommer til å skje flere ganger i denne mappa. Derfor har protokollen tre svar og ikke to.

      ### Før du begynner
      - Tegn figuren, og skriv på alt du vet.
      - Finn først ut *hvilke* sider som hører sammen. De ligger overfor like store vinkler.
      - Forholdstallet er stor delt på liten når du skal opp, og liten delt på stor når du skal ned.
      - I målestokk er enhetene det som oftest går galt. Gjør om til centimeter først.
      - Et bevis bruker egenskaper du vet, ikke mål du har lest av.`
    ], oppg: [
      O(1, D`Hva er vinkelsummen i en sjukant?`, D`$5\cdot 180°=900°$`),
      O(1, D`Et kart har målestokk 1 : 25 000. Hvor mange meter er 1 cm? Hvor mange kilometer er 14 cm?`, D`250 m og 3,5 km.`),
      O(2, D`Nevn to egenskaper som romben og rektangelet har felles, og en som skiller dem.`, D`For eksempel: To par parallelle sider, og diagonalene deler hverandre på midten. Romben har like lange sider, rektangelet har rette vinkler.`),
      O(2, D`En trekant har sidene 5, 7 og 8. En formlik trekant har omkretsen 50. Finn sidene.`, D`Omkretsen er 20, så forholdstallet er 2,5. Sidene er 12,5, 17,5 og 20.`),
      O(3, D`Et tre speiler seg i en dam. Du står 2 m fra punktet i vannet der du ser toppen, og øynene dine er 1,5 m over bakken. Treet står 12 m på den andre siden av punktet. Hvor høyt er det? (Lyset treffer og forlater vannet med samme vinkel.)`, D`$\frac{h}{12}=\frac{1,5}{2}$ gir $h=9$ m.`),
      O(3, D`Vinklene i en firkant er $x$, $\;2x$, $\;3x$ og $4x$. Finn dem. Kan firkanten være et trapes?`, D`$10x=360°$ gir 36°, 72°, 108° og 144°. Ja, for eksempel hvis de ligger i rekkefølgen $x,\;2x,\;3x,\;4x$ rundt figuren: $36°+144°=180°$ og $72°+108°=180°$, så to sider er parallelle.`),
      O(4, D`En elev skal bevise at diagonalene i et rektangel er like lange, og skriver: «Jeg målte tre rektangler, og det stemte hver gang.» Hva mangler? Skriv et bevis med kongruens.`, D`Tre eksempler viser ikke at det alltid gjelder. Bevis: I rektangelet $ABCD$ har trekantene $ABC$ og $BAD$ siden $AB$ felles, $\;BC=AD$, og rett vinkel mellom dem. Etter SVS er de kongruente, og da er $AC=BD$.`),
      O(4, D`A4-ark er 210 mm x 297 mm. Bretter du det i to på langsiden, får du A5. Vis at A4 og A5 er formlike (nesten nøyaktig). Hva må forholdet mellom sidene være for at det skal gå helt opp?`, D`A5 er 148,5 mm x 210 mm. $297:210\approx 1,414$ og $210:148,5\approx 1,414$. Kall sidene $1$ og $k$. Da må $\frac{k}{1}=\frac{1}{k:2}$, så $k^2=2$ og $k=\sqrt{2}\approx 1,414$.`),
      O(5, D`To kart viser samme øy. På det ene er øya 8 cm lang, på det andre 20 cm. Det første har målestokk 1 : 100 000. Finn den andre målestokken. Hvor mange ganger så stort *areal* har øya på det andre kartet?`, D`Øya er 8 km $=800\,000$ cm, og $800\,000:20=40\,000$, altså 1 : 40 000. Lengdene er 2,5 ganger så store, og arealet er $2,5^2=6,25$ ganger så stort.`),
      O(5, D`Lag en oppgave der man skal finne høyden på noe med formlike trekanter, og der svaret blir nøyaktig 14 m. Skriv også hva som kan gjøre målingen usikker i virkeligheten.`, D`For eksempel: En stang på 2 m har en skygge på 3 m, og bygningen har en skygge på 21 m. Usikkerhet: ujevn bakke, uklar kant på skyggen, sola flytter seg mellom målingene.`)
    ] }
  ],
  sam: [
    D`Firkanter arver egenskaper. Et kvadrat er både rektangel, rombe og parallellogram.`,
    D`Vinkelsummen i en mangekant med $n$ hjørner er $(n-2)\cdot 180°$, for den kan deles i $n-2$ trekanter.`,
    D`Kongruente figurer har samme form og størrelse. For trekanter holder det med SSS, SVS eller VSV.`,
    D`Formlike figurer har samme form. For trekanter holder det med to like vinkler, og da er alle sidene ganget med samme forholdstall.`,
    D`Målestokk 1 : 50 000 betyr at virkeligheten er 50 000 ganger så stor. Gang for å komme ut i virkeligheten, og del for å komme til kartet.`,
    D`Kurser måles fra nord, samme vei som klokka, fra 0° til 360°.`] }
]];
}
