/* Matte 8, kapittel 11: Vinkler og areal. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
const tg = g => Math.tan(g * Math.PI / 180);
// To linjer som krysser hverandre med vinkelen g
const KRYSS = (g, t = {}) => geo({ p: { O: [0, 0], A: [-4, 0], B: [4, 0], C: [2.6 / tg(g), 2.6], D: [-2.6 / tg(g), -2.6] }, l: [["AB", ""], ["DC", ""]], v: [["BOC", t.a || "", { f: "bla" }], ["COA", t.b || "", { f: "oransje", R: 20 }], ["AOD", t.c || "", { f: "bla" }], ["DOB", t.d || "", { f: "oransje", R: 20 }]], n: { O: "", A: "", B: "", C: "", D: "" }, b: 320, hoy: 220, kant: 14, alt: "To linjer som krysser hverandre" });
// Snitt av hallen: 24 m bred og 4,2 m høy, med seks trekanter over. Alt i meter
const SNITT = ({ full } = {}) => { const m = 16, x0 = 56, X = v => x0 + v * m, Y = v => 128 - v * m; let s = R(X(0), Y(4.2), 24 * m, 4.2 * m, "var(--kort)", { w: 2.4 }); for (let i = 0; i < 6; i++) { s += P(`M${X(4 * i)} ${Y(4.2)}V${Y(6.5)}L${X(4 * i + 4)} ${Y(4.2)}z`, full ? "gul" : "graa", { o: .35, w: 2.2 }) + L(X(4 * i), Y(4.2), X(4 * i), Y(6.5), { b: 6 }) + L(X(4 * i), Y(4.2), X(4 * i), Y(6.5), { b: 2.6, f: "bla" }); }
  s += maal(X(0), Y(0) + 16, X(24), Y(0) + 16, "24 m", { dy: 16 }) + maal(X(0), Y(4.2) + 12, X(4), Y(4.2) + 12, "4 m", { dy: 16 }) + tx(X(0) - 8, Y(5.35) + 5, "2,3 m", { s: 15.5, f: "rod", a: "end" }) + tx(X(22.9), Y(2) + 5, "4,2 m", { s: 15.5, f: "rod", a: "end" }) + L(X(23.5), Y(0), X(23.5), Y(4.2), { b: 1.6, pil: true }); return svg(458, 172, s, "Snitt gjennom hallen: et rektangel med seks rettvinklede trekanter på rekke over", 520); };
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Vinkler og areal", laer: [
    "Regne ut ukjente vinkler, og begrunne hvert steg",
    "Forklare hvorfor vinkelsummen i en trekant er 180°",
    "Finne arealet av parallellogrammer, trekanter, trapeser og sammensatte figurer",
    "Bruke mål fra en tegning til å oppdage noe du ikke kan se"],
  inn: [D`Uke 33. Budsjettet nærmer seg, og kommunen vil ha en tegning av hallen vedlagt. Runa går rundt med målebånd og blyant. Lengden er 24 meter, bredden 18, og det er 4,2 meter opp til de grå platene. «Kjedelig kasse», sier hun.

    Hun tar feil. Men for å oppdage det trenger hun litt geometri.`],
  del: [
/* ---------------------------------------------------------------- 11A */
  { navn: "Vinkler og trekanter", ferd: ["m8-vinkler"], antall: [1, 1, 0, 1, 0], inn: [
      D`En hel runde er 360°, en halv runde 180° og en rett vinkel 90°. Med de tre tallene og noen få regler kan du regne ut mange vinkler du ikke har målt.

      ### Når linjer krysser hverandre
      Når to rette linjer krysser hverandre, dannes fire vinkler.`,
      { f: KRYSS(48, { a: "a", b: "b", c: "a", d: "b" }), t: "Toppvinkler (samme farge) er like store. Nabovinkler er til sammen 180°." },
      D`**Nabovinkler** ligger ved siden av hverandre på en rett linje. Da er summen en halv runde: $a+b=180°$. **Toppvinkler** ligger rett overfor hverandre, og de er like store. Hvorfor? Begge de blå vinklene er nabo til den samme oransje. Begge er altså $180°-b$, og da må de være like.

      Krysser en linje to **parallelle** linjer, gjør den det på nøyaktig samme måte begge steder. Vinklene som sitter på samme plass i hvert kryss, kalles **samsvarende vinkler**, og de er like store.`,
      { f: geo({ p: { A: [-4, 0], B: [4, 0], C: [-4, 2.6], D: [4, 2.6], O: [-.6, 0], Q: [-.6 + 2.6 / tg(65), 2.6], S: [-.6 - 1.3 / tg(65), -1.3], T: [-.6 + 3.9 / tg(65), 3.9] }, l: [["AB", ""], ["CD", ""], ["ST", ""]], v: [["BOT", "65°", { f: "bla" }], ["DQT", "65°", { f: "bla" }]], n: { A: "", B: "", C: "", D: "", O: "", Q: "", S: "", T: "" }, b: 320, hoy: 220, kant: 14, alt: "To parallelle linjer som krysses av en skrå linje" }), t: "Samsvarende vinkler ved parallelle linjer." },
      D`### Hvorfor er vinkelsummen i en trekant alltid 180°?
      Du kan rive av hjørnene på en papirtrekant og legge dem inntil hverandre. Da ser det ut som en rett linje. Men det viser bare én trekant, og papir er unøyaktig. Her er et bevis som gjelder for alle.`,
      { f: geo({ p: { A: [0, 0], B: [7, 0], C: [2.6, 3.6], D: [-.6, 3.6], E: [7.2, 3.6] }, l: [["AB", ""], ["AC", ""], ["BC", ""], ["DE", "", { stiplet: true, f: "graa" }]], v: [["CAB", "a", { f: "bla" }], ["ABC", "b", { f: "oransje" }], ["ACB", "c", { f: "gronn", R: 22 }], ["DCA", "a", { f: "bla", R: 22 }], ["BCE", "b", { f: "oransje", R: 22 }]], n: { A: "", B: "", C: "", D: "", E: "" }, flate: [["ABC", "bla", .1]], b: 380, hoy: 230, alt: "Trekant med en linje gjennom toppunktet, parallell med grunnlinja" }), t: "Den stiplede linja er parallell med grunnlinja." },
      D`Trekk en linje gjennom toppen, parallell med grunnlinja. Vinkel $a$ nede til venstre kommer igjen oppe til venstre: Tenk deg at venstre side fortsetter forbi toppen. Da er $a$ nede samsvarende med vinkelen rett over den stiplede linja, og den er toppvinkel til vinkelen under. Det samme gjelder $b$ på den andre siden. Nå ligger $a$, $c$ og $b$ side om side langs en rett linje. Altså er $a+b+c=180°$. Vi brukte ingen mål, så det gjelder uansett hvordan trekanten ser ut.

      En trekant med to like lange sider kalles **likebeint**. Den kan brettes på midten, slik at de to like sidene faller oppå hverandre. Da faller også vinklene ved grunnlinja oppå hverandre, og derfor er de like store.`,
      { regel: D`- **Nabovinkler** er til sammen 180°. **Toppvinkler** er like store.
        - **Samsvarende vinkler** ved parallelle linjer er like store.
        - **Vinkelsummen i en trekant** er 180°.
        - I en **likebeint** trekant er vinklene ved grunnlinja like store.`, navn: "Vinkler" },
      { eks: D`I en likebeint trekant er toppvinkelen 40°. Hvor store er de to andre? Og hvis det i stedet er en av vinklene ved *grunnlinja* som er 40°?`, los: [
        D`**Toppvinkelen er 40°:** Det er igjen $180°-40°=140°$ til to like vinkler, altså 70° hver.`,
        D`**En grunnvinkel er 40°:** Da er den andre også 40°, og toppvinkelen er $180°-2\cdot 40°=100°$.`,
        D`Tegn alltid en skisse først. Opplysningen er den samme, men svarene er helt ulike.`] },
      { eks: D`Vinklene i en trekant er $x$, $2x+10°$ og $50°$. Finn dem.`, los: [
        D`Summen er 180: $x+2x+10+50=180$.`,
        D`$3x+60=180$ gir $3x=120$ og $x=40$.`,
        D`Vinklene er 40°, 90° og 50°. Kontroll: $40+90+50=180$. Trekanten er rettvinklet.`] },
      D`### Flere hjørner
      En femkant kan deles i tre trekanter fra ett hjørne. Hver har vinkelsum 180°, så femkanten har $3\cdot 180°=540°$. En figur med $n$ hjørner deles i $n-2$ trekanter, og vinkelsummen er $(n-2)\cdot 180°$. Er alle vinklene like store, slik de er i en **regulær** mangekant, deler du på $n$.`,
      { f: geo({ p: Object.fromEntries("ABCDE".split("").map((c, i) => [c, [Math.sin(i * 1.2566) * 3, Math.cos(i * 1.2566) * 3]])), l: [["AB", ""], ["BC", ""], ["CD", ""], ["DE", ""], ["EA", ""], ["AC", "", { f: "rod", stiplet: true }], ["AD", "", { f: "rod", stiplet: true }]], n: { A: "", B: "", C: "", D: "", E: "" }, flate: [["ABC", "bla", .2], ["ACD", "oransje", .2], ["ADE", "gronn", .2]], b: 260, hoy: 200, kant: 10, alt: "Femkant delt i tre trekanter" }), t: "Fem hjørner gir tre trekanter." },
      { feil: D`Trekanten *ser* rettvinklet ut på skissen, så vinkelen er 90°.`, rett: D`En skisse er ikke et bevis. Bruk bare det som er oppgitt, eller det du har regnet ut. Rette vinkler er merket med et lite kvadrat.` }
    ], oppg: [
      O(1, D`To av vinklene i en trekant er 48° og 77°. Finn den tredje.`, D`$180°-48°-77°=55°$`),
      O(1, D`To linjer krysser hverandre, og den ene vinkelen er 112°. Hvor store er de tre andre?`, D`68°, 112° og 68°`),
      O(2, D`I en likebeint trekant er toppvinkelen 36°. Finn de to andre. Hva blir vinklene hvis det er grunnvinklene som er 36°?`, D`72° og 72°. I det andre tilfellet er toppvinkelen 108°.`),
      O(3, D`Den ene vinkelen i en trekant er dobbelt så stor som den minste, og den siste er tre ganger så stor som den minste. Finn vinklene. Hva slags trekant er det?`, D`$x+2x+3x=180$ gir $x=30$. 30°, 60° og 90°: rettvinklet.`),
      O(3, D`De to vannrette linjene er parallelle. Finn vinklene $x$, $y$ og $z$, og skriv hvilken regel du brukte for hver.`, D`$x=62°$ (samsvarende), $y=118°$ (nabovinkel til 62°) og $z=62°$ (toppvinkel til den oppgitte).`, { bred: true, f: geo({ p: { A: [-4, 0], B: [4, 0], C: [-4, 2.8], D: [4, 2.8], O: [-.7, 0], Q: [-.7 + 2.8 / tg(62), 2.8], S: [-.7 - 1.5 / tg(62), -1.5], T: [-.7 + 4.2 / tg(62), 4.2] }, l: [["AB", ""], ["CD", ""], ["ST", ""]], v: [["BOT", "62°", { f: "bla" }], ["DQT", "x", { f: "oransje" }], ["CQT", "y", { f: "gronn", R: 19 }], ["AOS", "z", { f: "lilla" }]], n: { A: "", B: "", C: "", D: "", O: "", Q: "", S: "", T: "" }, b: 340, hoy: 230, kant: 14, alt: "To parallelle linjer og en skrå linje med vinklene 62 grader, x, y og z" }) }),
      O(4, D`En likebeint trekant har en vinkel på 50°. Hva kan de andre vinklene være? Finn alle muligheter. Hvor mange muligheter er det hvis vinkelen er 100°?`, D`50° og 80°, eller 65° og 65°. Med 100° er det bare én mulighet: 40° og 40°, for to vinkler på 100° er mer enn 180°.`),
      O(4, D`Forklar hvorfor en trekant ikke kan ha to rette vinkler. Kan en firkant ha nøyaktig tre?`, D`To rette vinkler er alt 180°, og da er det ingenting igjen til den tredje. En firkant har vinkelsum 360°. Er tre av dem 90°, må den siste også være 90°, så den har fire.`),
      O(5, D`Forleng den ene siden i en trekant, så det dannes en vinkel på utsiden. Vis at denne vinkelen alltid er lik summen av de to vinklene i trekanten som ligger *lengst unna*.`, D`Kall vinklene $a$, $b$ og $c$, og la den ytre ligge ved $c$. Den er nabovinkel til $c$, altså $180°-c$. Vinkelsummen gir $a+b=180°-c$. De er like.`),
      O(5, D`Et gulv skal dekkes av like, regulære fliser uten mellomrom. Undersøk hvilke mangekanter som går an, fra trekant til åttekant. Forklar hvorfor femkanten ikke virker.`, D`Rundt hvert hjørne må vinklene bli til sammen 360°, så vinkelen må gå opp i 360. Trekant (60°), kvadrat (90°) og sekskant (120°) virker. Femkanten har 108°, og $360:108$ går ikke opp. Sjukanten og åttekanten har vinkler over 120° og under 180°, og da er det for lite plass til tre og for mye til to.`)
    ] },
/* ---------------------------------------------------------------- 11B */
  { navn: "Areal av figurer", ferd: ["m8-areal"], antall: [1, 0, 1, 1, 1], inn: [
      D`Arealet av et rektangel er lengde ganger bredde. Alle de andre formlene i dette delkapitlet kommer fra den ene. Trikset er å klippe, flytte og doble.`,
      { f: geo({ p: { A: [0, 0], B: [6, 0], C: [7.6, 3.2], D: [1.6, 3.2], H: [1.6, 0], K: [7.6, 0] }, l: [["AB", "g"], ["BC", ""], ["CD", ""], ["DA", ""], ["DH", "h", { stiplet: true, f: "gronn" }], ["CK", "", { stiplet: true, f: "graa" }], ["BK", "", { stiplet: true, f: "graa" }]], flate: [["AHD", "oransje", .45], ["BKC", "oransje", .18], ["HBCD", "bla", .16]], v: [["DHB", "90", { f: "gronn" }]], n: { A: "", B: "", C: "", D: "", H: "", K: "" }, b: 400, hoy: 210, alt: "Parallellogram der en trekant flyttes fra venstre til høyre side" }), t: "Klipp av trekanten til venstre, og flytt den til høyre. Parallellogrammet blir et rektangel." },
      D`Et **parallellogram** har to par parallelle sider. Flytter du trekanten, ser du at arealet er like stort som i rektangelet: $A=g\cdot h$. Det er **høyden** som teller, ikke den skrå siden. Høyden står alltid vinkelrett på grunnlinja.

      En **trekant** er halvparten av et parallellogram. Legg to like trekanter inntil hverandre, den ene snudd, så ser du det. Altså $A=\frac{g\cdot h}{2}$.

      Et **trapes** har to parallelle sider, $a$ og $b$. To like trapeser, det ene opp ned, blir et parallellogram med grunnlinje $a+b$. Trapeset er halvparten av det:`,
      { f: geo({ p: { A: [0, 0], B: [5, 0], C: [4, 2.6], D: [1.4, 2.6], E: [7.6, 0], F: [9, 2.6] }, l: [["AB", "a"], ["BC", ""], ["CD", "b"], ["DA", ""], ["BE", "b", { stiplet: true, f: "graa", tf: "rod" }], ["CF", "a", { stiplet: true, f: "graa", tf: "rod" }], ["EF", "", { stiplet: true, f: "graa" }]], flate: [["ABCD", "bla", .25], ["BEFC", "oransje", .15]], n: { A: "", B: "", C: "", D: "", E: "", F: "" }, b: 420, hoy: 170, alt: "To like trapeser satt sammen til et parallellogram" }), t: "To trapeser blir ett parallellogram med grunnlinje a + b." },
      { regel: D`- Parallellogram: $A=g\cdot h$
        - Trekant: $A=\frac{g\cdot h}{2}$
        - Trapes: $A=\frac{(a+b)\cdot h}{2}$

        Høyden $h$ står alltid vinkelrett på grunnlinja.`, navn: "Arealformler" },
      { eks: D`Finn arealet av trapeset der $a=9$ cm, $b=5$ cm og $h=4$ cm.`, los: [
        D`$A=\frac{(9+5)\cdot 4}{2}=\frac{56}{2}=28$ cm².`,
        D`**Rimelig?** Et rektangel på 5 ganger 4 er 20, og et på 9 ganger 4 er 36. Trapeset må ligge midt imellom, og det gjør 28.`] },
      { eks: D`Gavlveggen på et uthus skal males. Hva er arealet?`, f: geo({ p: { A: [0, 0], B: [6, 0], C: [6, 2.5], D: [3, 4.3], E: [0, 2.5] }, l: [["AB", "6 m"], ["BC", "2,5 m"], ["CD", ""], ["DE", ""], ["EA", ""], ["EC", "", { stiplet: true, f: "graa" }]], flate: [["ABCE", "bla", .16], ["ECD", "oransje", .2]], n: { A: "", B: "", C: "", D: "", E: "" }, b: 320, hoy: 240, kant: 46, ekstra: (X, Y) => L(X(3), Y(2.5), X(3), Y(4.3), { f: "gronn", stiplet: true }) + tx(X(3) + 8, Y(3.2), "1,8 m", { s: 15.5, f: "gronn", a: "start" }), alt: "Vegg med rektangel nederst og trekant øverst" }), los: [
        D`Del figuren i et rektangel og en trekant.`,
        D`Rektangelet: $6\cdot 2,5=15$ m². Trekanten: $\frac{6\cdot 1,8}{2}=5,4$ m².`,
        D`Til sammen $15+5,4=20,4$ m².`] },
      { feil: D`Parallellogrammet har sider på 10 og 6 cm. Arealet er 60 cm².`, rett: D`Bare hvis det er et rektangel. Skyver du det skjevt, blir det lavere, mens sidene er like lange. Du må vite høyden. Er den 5 cm, er arealet $10\cdot 5=50$ cm².` },
      D`### Sammensatte figurer og sirkler
      Du kan alltid velge om du vil dele opp eller trekke fra. En vegg med vindu er enklest som hele veggen minus vinduet. En figur med mange hakk er enklest delt i rektangler. Regn gjerne på begge måtene, for da har du kontrollert svaret.

      Sirkelen lar seg ikke klippe til et rektangel med noen få rette kutt. Arealet er $A=\pi r^2$, der $r$ er radien og $\pi\approx 3,14$. Den formelen får du bruk for senere.

      ### Kvadratenheter
      1 meter er 100 centimeter. Men én *kvadrat*meter er et kvadrat med 100 ganger 100 ruter på én kvadratcentimeter: $1\text{ m}^2=10\,000\text{ cm}^2$. Regner du om lengder med 100, regner du om arealer med $100^2$. På samme måte er $1\text{ cm}^2=100\text{ mm}^2$.`,
      { tenk: D`Tre trekanter har samme grunnlinje på 6 cm. Toppen flyttes langs en linje som er parallell med grunnlinja, 4 cm over. Hva skjer med arealet når toppen flyttes langt ut til siden? Hva skjer med omkretsen?`, svar: D`Arealet er 12 cm² hele tiden, for grunnlinje og høyde er de samme. Høyden faller bare utenfor trekanten når toppen er langt ute. Omkretsen blir større og større.` }
    ], oppg: [
      O(1, abc(D`Finn arealet.`, "Et parallellogram med $g=9$ cm og $h=4$ cm", "En trekant med $g=10$ cm og $h=7$ cm", "Et trapes med $a=12$ m, $b=8$ m og $h=5$ m"), svar("36 cm²", "35 cm²", "50 m²")),
      O(1, abc(D`Gjør om.`, "3 m² til cm²", "2500 cm² til m²", "7 cm² til mm²"), svar("30 000 cm²", "0,25 m²", "700 mm²")),
      O(2, D`En trekant har areal 24 cm² og grunnlinje 8 cm. Hvor høy er den?`, D`$h=\frac{2\cdot 24}{8}=6$ cm`),
      O(2, D`Finn arealet av figuren på to måter: ved å dele den opp, og ved å trekke fra et hjørne. Alle vinklene er rette, og målene er i meter.`, D`Dele opp: $10\cdot 3+4\cdot 4=46$ m². Trekke fra: $10\cdot 7-6\cdot 4=46$ m².`, { bred: true, f: geo({ p: { A: [0, 0], B: [10, 0], C: [10, 3], D: [4, 3], E: [4, 7], F: [0, 7] }, l: [["AB", "10"], ["BC", "3"], ["CD", "6"], ["DE", "4", { ved: -1 }], ["EF", "4"], ["FA", "7"]], flate: [["ABCDEF", "bla", .16]], n: { A: "", B: "", C: "", D: "", E: "", F: "" }, b: 340, hoy: 250, alt: "L-formet figur" }) }),
      O(3, D`En vegg er 8 m bred. Den er 3 m høy ved sidene og 5 m på midten, der taket møtes. Finn arealet. En liter maling dekker 8 m². Hvor mange liter trengs til to strøk?`, D`$8\cdot 3+\frac{8\cdot 2}{2}=32$ m². To strøk er 64 m², altså 8 liter.`),
      O(3, D`En trekant har sider på 13, 14 og 15 cm. Høyden ned på siden som er 14 cm, er 12 cm. Finn arealet. Bruk det til å finne høyden ned på siden som er 15 cm.`, D`$\frac{14\cdot 12}{2}=84$ cm². Arealet er det samme fra alle sider: $\frac{15\cdot h}{2}=84$ gir $h=11,2$ cm.`),
      O(4, abc(D`Hva skjer med arealet av en trekant i hvert av disse tilfellene?`, "Grunnlinja dobles.", "Både grunnlinja og høyden dobles.", "Grunnlinja dobles, og høyden halveres."), svar("Det dobles.", "Det blir fire ganger så stort.", "Det er uendret.")),
      O(4, D`Scenen i hallen er 12 m ganger 9 m. Bak skal det være en trekantet krok i hvert hjørne til lys og kabler, med sider på 2 m langs veggene. Hvor stor del av scenen er igjen? Svar i prosent.`, D`To trekanter på $\frac{2\cdot 2}{2}=2$ m² er 4 m². $\frac{104}{108}\approx 96,3\,\%$.`),
      O(5, D`Trapesformelen er den eneste du trenger. Vis at den gir formelen for parallellogram når $b=a$, og for trekant når $b=0$. Forklar med en tegning hva som skjer med trapeset.`, D`$\frac{(a+a)\cdot h}{2}=a\cdot h$, og $\frac{(a+0)\cdot h}{2}=\frac{a\cdot h}{2}$. Når $b$ vokser til $a$, blir sidene parallelle. Når $b$ krymper til 0, møtes sidene i et punkt.`),
      O(5, D`Tegn fire ulike figurer med areal 18 cm²: en trekant, et parallellogram som ikke er et rektangel, et trapes og en sammensatt figur. Mål omkretsene. Hvilken har kortest omkrets, og kan du lage en enda kortere?`, D`For eksempel trekant med $g=9$ og $h=4$, parallellogram med $g=6$ og $h=3$, trapes med $a=7$, $b=5$ og $h=3$. Jo mer figuren ligner et kvadrat eller en sirkel, desto kortere blir omkretsen. Et kvadrat på 18 cm² har omkrets omtrent 17 cm.`)
    ] },
/* ---------------------------------------------------------------- 11C */
  { navn: "Test deg selv", inn: [
      D`### Tegningen i skapet
      «Kommunen må da ha en tegning fra før», sier Torunn, og leter fram en papprull fra et skap ved fyrrommet. Papiret er brunt og skjørt. Nede i hjørnet står det «Kverndal Veveri. Snitt. 1923». Et **snitt** er det du ville sett hvis du skar bygningen i to, rett ned, med en stor kniv.`,
      { f: SNITT(), t: "Slik så tegningen ut. Rektangelet kjenner de igjen. Trekantene gjør de ikke." },
      D`Nederst er hallen: 24 meter lang og 4,2 meter høy. Men over den er det seks rettvinklede trekanter på rekke. «Pynt?» sier Marte. «Ingen tegner pynt med mål på», sier Runa. Ved siden av den første trekanten står det *4 m* langs grunnlinja og *2,3 m* langs den loddrette siden.`,
      { eks: D`Finn arealet av hver trekant og av alle seks. Den ene spisse vinkelen er målt til 30°. Hvor stor er den andre?`, los: [
        D`Trekantene er rettvinklede, så den loddrette siden er høyden: $\frac{4\cdot 2,3}{2}=4,6$ m². Seks av dem er $6\cdot 4,6=27,6$ m².`,
        D`$180°-90°-30°=60°$.`,
        D`Seks grunnlinjer på 4 meter er $6\cdot 4=24$ meter. De dekker hele lengden av hallen, uten mellomrom.`] },
      D`Runa går ut og teller murstein. Langveggen er rett og jevn hele veien opp, og over den ser hun bare himmel. Det er 84 rader i den, og hver rad er 7,7 cm høy, med fuge. $84\cdot 7,7=646,8$ cm. Utvendig er veggen altså omtrent 6,5 meter høy. Inne er det 4,2 meter til de grå platene.

      $6,5-4,2=2,3$.

      Hun regner det ut to ganger. Så går hun inn og ser lenge opp i taket. De loddrette sidene på tegningen er ikke tegnet som resten, legger hun merke til. De har to tynne streker i stedet for én tykk.

      Jonatan kikker over skulderen hennes. «Hva er det egentlig du har regnet ut?» sier han. Det er et godt spørsmål. Hun har ikke regnet ut hva som er der oppe. Hun har regnet ut hvor *mye plass* det er til noe der oppe, og det er ikke det samme. Tallene kan ikke fortelle hva det er. Men de kan fortelle at tegningen fra 1923 og murveggen fra i dag er enige, og at det bare er rommet de står i, som er for lavt. Jonatan skriver det på lista si, helt nederst.

      ### Når du løser geometrioppgaver
      - Tegn en skisse, også når det er en figur fra før. Skriv på alt du vet.
      - Skriv hvilken regel du bruker i hvert steg.
      - Finn høyden. Den står vinkelrett på grunnlinja, og er ofte ikke en av sidene.
      - Bruk samme enhet hele veien, og kvadratenhet i svaret.`
    ], oppg: [
      O(1, D`Finn den siste vinkelen i en trekant med vinklene 25° og 65°. Hva slags trekant er det?`, D`90°. Den er rettvinklet.`),
      O(1, D`En trekant har grunnlinje 12 cm og høyde 5 cm. Hva er arealet?`, D`30 cm²`),
      O(2, D`Finn vinkelsummen i en sekskant, og hver vinkel i en regulær sekskant.`, D`$4\cdot 180°=720°$, og $720°:6=120°$.`),
      O(2, D`Et parallellogram har areal 54 cm² og høyde 6 cm. Finn grunnlinja.`, D`9 cm`),
      O(3, D`En takflate er et trapes. Den er 12 m langs takrenna, 8 m langs mønet, og 5 m mellom dem. Takstein koster 180 kr per kvadratmeter. Hva koster steinen? Legg til 10 % til kapp og brekkasje.`, D`$\frac{(12+8)\cdot 5}{2}=50$ m². $50\cdot 180=9000$ kr, og med 10 % ekstra 9900 kr.`),
      O(3, D`I en firkant er vinklene $x$, $\;x+20°$, $\;2x$ og $\;x+40°$. Finn dem.`, D`$5x+60=360$ gir $x=60$. Vinklene er 60°, 80°, 120° og 100°.`),
      O(4, D`De loddrette sidene i trekantene på den gamle tegningen er 2,3 m høye, og hallen er 18 m bred. Hvor stort er arealet til *én* slik loddrett flate i hele hallens bredde? Hva blir de seks til sammen? Sammenlign med gulvet.`, D`$2,3\cdot 18=41,4$ m². Seks av dem er 248,4 m². Gulvet er 432 m², så det er omtrent 57,5 % av gulvflaten.`),
      O(4, D`Aksel finner arealet av en trekant med sider 6, 8 og 10 cm. Han regner $\frac{8\cdot 10}{2}=40$ cm². Vinkelen mellom sidene på 6 og 8 cm er rett. Hva er feil?`, D`Sidene han bruker, må stå vinkelrett på hverandre. Det gjør 6 og 8: $\frac{6\cdot 8}{2}=24$ cm².`),
      O(5, D`Runa så ingen trekanter da hun sto utenfor og kikket opp. Forklar hvordan det kan være mulig hvis veggen er 6,5 m høy. Tegn en skisse med øyet hennes, veggen og det som eventuelt er bak.`, D`Hun står lavt og ser skrått opp. Veggen dekker alt som ikke stikker høyere opp enn toppen av den. Er det noe bak som er like høyt eller lavere, er det umulig å se fra bakken. Siktelinja går fra øyet, over kanten av veggen, og videre oppover.`),
      O(5, D`Et kvadrat med side 10 cm deles i fire trekanter av de to diagonalene. Del så hver trekant i to like store deler. Hvor mange ulike måter klarer du det på? Hva må alle måtene ha til felles?`, D`Hver trekant er 25 cm², og delene må være 12,5 cm². En linje fra et hjørne til midten av motsatt side virker alltid, for grunnlinja halveres og høyden er den samme. Det gir tre måter for hver trekant, og det finnes uendelig mange andre.`)
    ] }
  ],
  sam: [
    D`Nabovinkler er til sammen 180°. Toppvinkler er like store. Samsvarende vinkler ved parallelle linjer er like store.`,
    D`Vinkelsummen i en trekant er 180°, og i en mangekant med $n$ hjørner $(n-2)\cdot 180°$.`,
    D`I en likebeint trekant er vinklene ved grunnlinja like store.`,
    D`Parallellogram: $g\cdot h$. Trekant: $\frac{g\cdot h}{2}$. Trapes: $\frac{(a+b)\cdot h}{2}$. Høyden står vinkelrett på grunnlinja.`,
    D`Sammensatte figurer deles opp i deler du kjenner, eller du trekker fra det som mangler.`,
    D`$1\text{ m}^2=10\,000\text{ cm}^2$. Regner du om lengder med 100, regner du om arealer med $100^2$.`] }
]];
}
