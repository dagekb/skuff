/* Kunst og håndverk 9: de siste delkapitlene i kapittel 1, 2 og 3 (1E Tau, 2D Skilt, 3E Fargeplan). De settes inn fra kunst-9.js, kunst-9b.js og kunst-9c.js */
{
const rd = n => Math.round(n * 10) / 10;
const V = BOKER["kunst-9"].v, { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, KROPP, P, C, E, R, G, TX, strek, pil, mm, fig, seri, klipp, ting, verk, steg } = V;

/* ---------- Tau ---------- */
const tau = (l, h, f, v = 1, d = h * .62) => klipp(R(0, -h / 2, l, h, "#000", h * .3, 0), R(0, -h / 2, l, h, f[0], h * .3, 0) + seri(Math.ceil(l / d) + 3, i => { const x = (i - 1.5) * d; return `<g transform="translate(${x} 0) scale(${v} 1)">` + P(`M${-d * .9} ${h / 2}Q${-d * .5} ${h * .1} 0 0T${d * .9} ${-h / 2}H${d * 1.9 - (v < 0 ? 0 : 0)}Q${d * 1.5} ${-h * .1} ${d} 0T${d * .1} ${h / 2}Z`, f[i % f.length], 1.6) + "</g>"; })) + R(0, -h / 2, l, h, "none", h * .3, 2);
const slaatt = () => fig(620, 150, [["garn", tau(130, 13, ["#efe3c6"], 1, 9) + strek("M124 -5l18 -7M126 0l20 1M124 5l17 8", "#a88a5a", 1.6), "fibrene én vei"], ["kordel", tau(130, 24, ["#efe3c6", "#dcc592"], -1, 14), "garnet andre veien"], ["tau", tau(130, 42, ["#d9c08c", "#c7a86c", "#e6d3a6"], 1, 25), "første vei igjen"]].map(([a, s, b], i) => G(34 + i * 206, 36, 1, s + TX(65, 74, a, { s: 21, v: 700 }) + TX(65, 100, b, { s: 17, v: 500 }))).join(""), "Fra garn til kordel til tau. Stripene viser at tvinneretningen skifter for hvert steg.");
const TAUF = ["#d9c08c", "#cbb078", "#e6d3a6"], takling = () => fig(620, 120, [["1 Legg en løkke", tau(150, 26, TAUF, 1, 16) + strek("M150 -5H42q-12 5 0 10H150", BLA, 3.4)], ["2 Vikle mot enden", tau(150, 26, TAUF, 1, 16) + strek("M70 -4H42q-12 4 0 8H70", BLA, 3.4) + seri(9, i => strek(`M${72 + i * 5.6} -15q4 15 0 30`, BLA, 4.6))], ["3 Gjennom, dra, klipp", tau(150, 26, TAUF, 1, 16) + seri(13, i => strek(`M${62 + i * 5.6} -15q4 15 0 30`, BLA, 4.6))]].map(([t, s], i) => G(24 + i * 208, 36, 1, s + TX(75, 58, t, { s: 17 }))).join(""), "Tre steg for å takle en tauende: legg en løkke av tynn tråd langs tauet, vikle tråden stramt rundt mot enden, og trekk den gjennom løkka.");

/* ---------- Skilt ---------- */
const rute = (l, o = {}) => { const n = l.length, m = l[0].length, k = 144 / m; return l.map((r, y) => [...r].map((c, x) => c === "#" ? R(x * k, y * k, k + .4, k + .4, o.f || "#1d5fa8", 0, 0) : "").join("")).join("") + (o.nett ? seri(m + 1, i => strek(`M${i * k} 0V${n * k}M0 ${i * k}H${m * k}`, "#c9cdd2", .8)) : ""); };
const KOPP = ["................", "................", "...#..#..#......", "...#..#..#......", "................", ".##########.....", ".#############..", ".##########..#..", ".##########..#..", ".##########..#..", ".#############..", ".##########.....", "..########......", "................", ".############...", "................"];
const pikto = () => fig(620, 196, G(10, 6, 1, R(0, 0, 144, 144, "#fff", 0, 1.4) + strek("M24 60q-4 44 10 62h54q14 -18 10 -62Z", S, 2) + E(62, 60, 38, 8, "none", 2) + strek("M98 72q22 -2 20 18t-26 16M44 46q-8 -10 0 -18t0 -18M64 46q-8 -10 0 -18t0 -18", S, 2) + E(62, 126, 50, 8, "none", 1.8) + strek("M36 80l10 26M50 78l4 30M78 78l-6 30", GRA, 1.2) + TX(72, 172, "1 alt du ser", { s: 18 })) + G(238, 6, 1, rute(KOPP, { nett: 1 }) + TX(72, 172, "2 i rutenett 16 × 16", { s: 18 })) + G(466, 6, 1, R(0, 0, 144, 144, "#1d5fa8", 8, 0) + `<g transform="translate(20 20) scale(.72)">${rute(KOPP, { f: "#fff" })}</g>` + TX(72, 172, "3 på skilt", { s: 18 })), "Fra tegning til piktogram: først en kopp med detaljer og damp, så den samme koppen forenklet i et rutenett på 16 ganger 16 ruter, og til slutt hvit på blått skilt.");
const avstand = () => fig(620, 170, [[140, "4 m", "16 mm"], [330, "10 m", "4 cm"], [560, "25 m", "10 cm"]].map(([x, a, b], i) => G(x, 104, 1, KROPP([92, 74, 56][i], ["#58758a", "#a8674a", "#5f7d5b"][i])) + mm(38, 118 + i * 0, x, 118, "", { s: 1 }) + TX(x, 140, a, { s: 19, v: 700 }) + TX(x, 162, b, { s: 17, f: BLA })).join("") + R(12, 10, 10, 94, "#6d747a", 0, 1.6) + R(2, 6, 34, 34, "#1d5fa8", 3, 1.6) + TX(19, 32, "i", { s: 24, f: "#fff", v: 800 }), "Tre personer på 4, 10 og 25 meters avstand fra et skilt. Bokstavene bør være 16 millimeter, 4 centimeter og 10 centimeter høye.");

/* ---------- Farge ---------- */
const HUS = [[0, 104, 118], [106, 84, 92], [192, 122, 138], [316, 92, 104], [410, 110, 126]];
const gate = (f, y, t) => G(8, y, 1, R(0, 0, 600, 158, "#dfe7ea", 3, 0) + HUS.map(([x, b, h], i) => G(40 + x, 158, 1, R(0, -h, b, h, f[i], 0, 1.8) + P(`M-5 ${-h}L${b / 2} ${-h - 26}L${b + 5} ${-h}Z`, "#6b6f73", 1.8) + seri(i % 2 ? 2 : 3, k => R(12 + k * ((b - 24) / (i % 2 ? 2 : 3)) + 2, -h + 18, 17, 24, "#f7f5ee", 0, 1.4)) + R(b / 2 - 11, -38, 22, 38, f[5], 0, 1.4))).join("") + strek("M0 158H600", S, 2) + TX(0, 182, t, { s: 18, a: "start" }));
const plan3 = () => fig(620, 590, gate(["#c04a36", "#e8b32c", "#3e86b5", "#7cae5a", "#d6679a", "#333"], 0, "A Fem sterke: hvert hus roper sitt eget navn") + gate(["#c9b48e", "#b9a37c", "#d6c6a5", "#c2ae88", "#cdbb98", "#6d5e45"], 196, "B Fem like: rolig, men hvor bor du?") + gate(["#b5674e", "#d3b27a", "#c98f62", "#9c5440", "#dfc79a", "#2f5e6b"], 392, "C Én familie, med én fremmed farge på dørene"), "Den samme gata med fem hus i tre fargeplaner. I den første har husene fem sterke, ulike farger. I den andre er alle beige. I den tredje går de i rødt, brunt og gult, og alle dørene er blågrønne.");

/* ---------- Maling ---------- */
const ruf = (f, d, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, tynn = 'fill-opacity=".62" style="mix-blend-mode:multiply"';
const lasur = () => fig(620, 176, G(20, 6, 1, R(0, 0, 250, 124, "#fffdf6", 4, 1.4) + ruf("#f2c230", "M18 20q60 -8 118 0v84q-60 6 -118 0Z", tynn) + ruf("#3e86b5", "M96 34q70 -8 136 0v62q-70 8 -136 0Z", tynn) + TX(125, 158, "tynt: lagene blander seg", { s: 18 })) + G(350, 6, 1, R(0, 0, 250, 124, "#fffdf6", 4, 1.4) + ruf("#f2c230", "M18 20q60 -8 118 0v84q-60 6 -118 0Z") + ruf("#3e86b5", "M96 34q70 -8 136 0v62q-70 8 -136 0Z") + TX(125, 158, "tykt: det øverste vinner", { s: 18 })), "Gult og blått malt over hverandre. Med tynn maling blir det grønt der de møtes. Med tykk, dekkende maling dekker den blå fargen den gule.");
const vaatt = () => fig(620, 160, [["vått i vått", `<radialGradient id="ku9vv"><stop offset="0" stop-color="#2f6f9f"/><stop offset=".45" stop-color="#6fa3c4"/><stop offset="1" stop-color="#6fa3c4" stop-opacity="0"/></radialGradient>` + seri(3, i => E(48 + i * 40, 46 + (i % 2) * 14, 44, 34, "url(#ku9vv)", 0))], ["vått på tørt", seri(3, i => R(18 + i * 38, 22 + (i % 2) * 14, 56, 42, "#3f7fae", 4, 0).replace("<rect", '<rect fill-opacity=".62"'))], ["tørr pensel", seri(17, i => strek(`M${14 + (i * 7) % 11} ${18 + i * 4.4}h${rd(98 + (i * 37) % 32)}`, "#2f6f9f", [2.6, 1, 3, 1.4][i % 4], `stroke-dasharray="${[34, 20, 48, 14][i % 4]} ${[3, 7, 2, 9][i % 4]}"`))]].map(([n, s], i) => G(12 + i * 204, 4, 1, R(0, 0, 176, 106, "#fffdf6", 4, 1.4) + G(12, 0, 1, s) + TX(88, 140, n, { s: 19 }))).join(""), "Tre måter å legge på maling på: vått i vått gir myke kanter, vått på tørt gir skarpe kanter, og nesten tørr pensel gir striper der papiret skinner gjennom.");
const eple = n => { const f = "M56 34c-22 -12 -46 4 -46 32s24 44 42 40q4 -2 8 0c18 4 42 -12 42 -40s-24 -44 -46 -32Z"; return (n > 0 ? R(-8, -6, 128, 78, n > 1 ? "#cfdcdb" : "#fffdf6", 0, 0) + R(-8, 72, 128, 50, n > 1 ? "#b98f63" : "#fffdf6", 0, 0) : "") + (n > 1 ? E(78, 104, 48, 9, "#7a5a3c", 0) : "") + (n < 2 ? P(f, n ? "none" : "none", 1.6) + strek("M-8 72H12M102 72H120", GRA, 1.2) : klipp(`<path d="${f}"/>`, R(0, 0, 120, 120, "#c4452f", 0, 0) + (n > 2 ? ruf("#8b2b2a", "M80 20q30 40 -10 84l60 10V20Z") + ruf("#6a2230", "M92 40q16 34 -14 66l40 6V30Z") : "") + (n > 2 ? ruf("#e58a4a", "M16 44q10 -16 30 -10q-22 16 -20 44q-14 -12 -10 -34Z") : "") + (n > 3 ? E(34, 54, 6, 9, "#fff3df", 0) + ruf("#b76a4a", "M40 98q22 12 46 -2v14H40Z") : ""))) + (n > 2 ? strek("M56 36q0 -14 8 -20", "#4a3424", 4) : ""); };
const lagene = () => fig(620, 176, [["1 Tegning", 1], ["2 Store flater", 2], ["3 Skygge og lys", 3], ["4 Det siste", 4]].map(([t, n], i) => G(20 + i * 152, 12, 1, klipp(R(-8, -6, 128, 128, "#000", 0, 0), eple(n)) + R(-8, -6, 128, 128, "none", 3, 1.4) + TX(56, 152, t, { s: 17 }))).join(""), "Et eple malt i fire omganger: tynn tegning, store flater uten detaljer, skygge og lys, og til slutt glans og gjenskinn fra bordet.");
const maletrapp = () => fig(620, 150, [["#8c2f22", "1880"], ["#d9a441", "1905"], ["#e9e4d2", "1938"], ["#7d95a0", "1962"], ["#f7f5ee", "1998"]].map(([f, a], i) => R(20 + i * 116, 10, 580 - i * 116, 90, f, 0, 1.6) + (i ? "" : seri(4, k => strek(`M20 ${30 + k * 20}h96`, "#6b2219", 1)))).join("") + [["#8c2f22", "eldst"], ["", ""], ["", ""], ["", ""], ["", "ytterst i dag"]].map(([, a], i) => TX(78 + i * 116, 130, a, { s: 18 })).join(""), "Malingslagene på en husvegg, skrapt fram som en trapp: innerst rødt, så gult, kremhvitt, gråblått og ytterst hvitt.");
const dorer = () => { const gr = { "#7c9a74": "#8e8e8e", "#b5524a": "#737373", "#24323a": "#303030" }, hus = (v, d, g) => R(0, 0, 130, 118, g ? gr[v] : v, 0, 1.6) + R(44, 38, 42, 80, g ? gr[d] : d, 0, 1.6) + C(78, 80, 2.6, "#e7d9a8", 1); return fig(620, 164, [["#7c9a74", "#b5524a", 0, "rød på grønn"], ["#7c9a74", "#b5524a", 1, "i skumringen"], ["#7c9a74", "#24323a", 0, "mørk på grønn"], ["#7c9a74", "#24323a", 1, "i skumringen"]].map(([v, d, g, t], i) => G(16 + i * 152, 6, 1, hus(v, d, g) + TX(65, 146, t, { s: 17 }))).join(""), "To dører i den samme grønne veggen, først i farger og så i gråtoner. Den røde døra blir nesten like grå som veggen. Den mørke synes fortsatt godt."); };

V.ekstra = {
  tau: () => [
    { navn: "Tau, fletting og knuter", km: "KM13546 KM13547", inn: [
      `Knuten på kaia er den eneste av tingene som er av noe mykt. Klassen har brukt mest tid på metall og minst tid på den. «Det er jo bare tau», sier Tarek.

      Margot legger en stump på bordet. «Riv den av», sier hun. Han klarer det ikke. Så gir hun ham ett eneste av hårene den er laget av. Det ryker av seg selv.`,
      `### Tynt og svakt blir tykt og sterkt
      Tau blir til ved at **fibre** tvinnes til garn, garn til **kordeler** og tre kordeler til tau. Hver gang tvinnes det *motsatt vei*. Da låser de hverandre: Når den ene vil løsne, strammer den den andre. Drar du i tauet, klemmes fibrene hardere sammen, og friksjonen holder det hele.`,
      { f: slaatt(), t: "Tvinneretningen snur for hvert steg.", stor: true },
      `### Flette
      I en flette går trådene over og under hverandre på skrå. Den er flatere og mykere enn tau og ruller ikke. Tre tråder er nok. Med fire får du et bånd der du kan se vevingen.`,
      steg("flette4"),
      { eks: "Du skal flette et bånd på 60 cm. Trådene bør være omtrent halvannen gang så lange som båndet, og du vil ha 10 cm frynser i hver ende. Hvor lange tråder klipper du, og hvor mye trenger du til fire?", los: ["Flettet del: 60 · 1,5 = 90 cm.", "Frynser: 10 + 10 = 20 cm.", "Hver tråd: 90 + 20 = 110 cm.", "Fire tråder: 4 · 110 = 440 cm. Klipp litt mer. Du kan korte inn, men ikke lappe på."] },
      `### Knytte
      I **makramé** knytes hele stoffet uten nål og vev. To knuter holder langt: *flatknuten* og *halvstikket*. Snorene som knyter, blir brukt mye fortere enn de som står i midten. Regn fire til fem ganger ferdig lengde på dem.`,
      steg("makrame"),
      `### Hold på enden
      Tau går alltid opp i endene. Fiskere og seilere **takler** dem: De vikler tynn tråd stramt rundt og trekker den gjennom under. Tau av plast kan smeltes i enden, men det gjør en voksen, for smeltet plast henger fast i huden.`,
      { f: takling(), stor: true },
      { gjor: `Fem minutter, to sammen, 2 meter hyssing.

      1. Hold i hver deres ende, og tvinn samme vei til hyssingen vil krølle seg.
      2. Hold den stram. En tredje legger en finger på midten.
      3. Gå mot hverandre med endene samlet, og slipp midten.

      Hyssingen snor seg rundt seg selv, *andre veien*. Nå er det en kordel, og den går ikke opp. Takle endene.`, navn: "Prøv det: lag tau av luft" },
      `En knute gjør tauet svakere, for det bøyes skarpt og fibrene ytterst må ta hele lasten. Derfor ryker tau nesten alltid *ved* knuten. Ser du slitasje der, bytt det ut før det skjer noe.`,
      { regel: "Tau og snor skal aldri rundt halsen, heller ikke på liksom. Et tau du har laget, er til pynt og feste, aldri til klatring, husker eller løft.", navn: "Det tauet ikke skal holde" },
      `### Den som flettet, tenkte på hver tråd
      Pomofolket i California er kjent for svært fin kurvfletting. Mønsteret i denne kurven er ikke malt på.`,
      verk("pomokurv", "Følg en mørk fiber. Hvor kommer den fram, og hvor blir den borte?", 420),
      { gjor: `90 minutter. 6 meter bomullsgarn eller smale strimler av en gammel T-skjorte, en trebit eller ring på omtrent 10 cm, saks.

      1. Bestem hvilken **overflate** du vil ha: jevn, riflet, knudrete eller luftig.
      2. Dekk halvparten av trebiten med viklinger, tett i tett. Fest enden under de siste rundene.
      3. Dekk den andre halvparten med flatknuter eller en flette du vikler rundt.
      4. Lag tre knuter et sted, i en avstand du bestemmer.
      5. Gi den til en annen bak ryggen. Spør: Hvor skifter den? Hvor mange knuter?`, navn: "Prøv det: to overflater på ett skaft" }
    ], oppg: [
      { grad: 1, sp: "Sett i rekkefølge fra tynnest til tykkest: kordel, fiber, tau, garn.", svar: "Fiber, garn, kordel, tau." },
      { grad: 2, sp: "Et flettet bånd skal bli 80 cm. Hvor lange må trådene være når de skal være halvannen gang så lange, uten frynser?", svar: "80 · 1,5 = 120 cm." },
      { grad: 3, sp: "Knuten på kaia er reparert med tau i en annen farge. Hva kan det fortelle om den som gjorde det? Skriv to forklaringer som begge er mulige.", svar: "For eksempel: Vedkommende hadde ikke mer av det gamle tauet og tok det som fantes. Eller fargen var ikke viktig: Det måtte bare være like tykt. Et godt svar finner noe tauet *viser*, og sier hva som ikke er sikkert." },
      { grad: 4, sp: "Hvorfor ryker tau ofte ved knuten? Tegn en skisse som forklarer det.", svar: "I knuten bøyes tauet skarpt. Fibrene på utsiden av buen strekkes mye, mens de på innsiden nesten ikke bærer noe. Få fibre må ta hele lasten. Skissen bør vise en bue med lang ytterside og kort innerside." },
      { grad: 5, sp: "Finn fire ting rundt deg som er vevd, strikket, flettet eller tvinnet. Hvorfor er akkurat den teknikken valgt for hver av dem?", svar: "For eksempel: bukse, vevd (tett og sterk), genser, strikket (tøyelig og varm), skolisse, flettet (myk, holder knuten), hyssing, tvinnet (sterk og billig). Et godt svar kobler teknikken til det tingen må tåle." }
    ] },
    { navn: "Maling, lag for lag", km: "KM13546 KM13550 KM13551", inn: [
      `Registeret har en rubrikk som heter *Overflate*. Selina går gjennom alle arkene og skriver: filt, pusset, hamret, slitt. Så stopper hun.

      «Ingen av dem er malt», sier hun.

      Det stemmer. Fargene er bare der fordi materialet er sånn. «Kanskje den som lager dem, ikke liker farger», sier Jostein.

      Det er en forklaring. Skriv den opp under *Vi tror*.`,
      `### Hva er maling?
      All maling er **pigment** (fargepulver) og et **bindemiddel** som limer det fast. Pigmentet kan være det samme. Det er bindemidlet som avgjør hvordan du må arbeide.`,
      { tab: [["Slag", "Binder", "Tørker på", "Husk"], ["akvarell", "gummi fra tre", "minutter", "kan løses opp igjen"], ["akryl", "plast i vann", "10–30 min", "blir aldri våt igjen"], ["olje", "linolje", "dager og uker", "kan blandes på lerretet"]] },
      `Akvarell får lyset fra **papiret**. Det finnes ingen hvit maling i esken, så det hvite må du la være å male. Akryl er omvendt: Der kan du legge lyst oppå mørkt når som helst.`,
      `### Tynt eller tykt
      Legger du et tynt, gjennomsiktig lag over et tørt, ser øyet begge fargene samtidig. Det heter **lasur**. Maler du tykt, dekker det øverste laget resten.`,
      { f: lasur(), t: "Samme gule, samme blå. Bare mengden vann er forskjellig.", stor: true },
      `### Kanten forteller hvor vått det var`,
      { f: vaatt(), t: "Myk kant, skarp kant og ingen ordentlig kant.", stor: true },
      `- **Vått i vått** passer til himmel, tåke og det som er langt unna.
      - **Vått på tørt** passer til hus, greiner og skygger med kant.
      - **Tørr pensel** passer til tre, rust, gress og bølger i motlys.

      En vanlig grunn til at akvarell blir grå og sliten, er at noen gnir i et lag som er *nesten* tørt. Vent til papiret ikke er kaldt mot håndbaken.`,
      `### Stort før smått
      Begynn med den største penselen du har. Dekk hele arket med riktig **tone**, uten en eneste detalj. Først når de store flatene stemmer, er det noe å feste detaljene i.`,
      { f: lagene(), t: "Mysetest etter trinn 2: Ser du allerede at det er et eple?", stor: true },
      `Paul Cézanne malte fjellet utenfor hjembyen sin mange titalls ganger. Han bygde det av små flater med tydelig retning, nesten som murstein. Det nære er varmt og sterkt, det fjerne er kaldt og blekt.`,
      verk("sainte_victoire", "Følg penselstrøkene i åkrene og i trekronene. Når skifter de retning?", 460),
      { eks: "Du blander en skyggefarge til en vegg på 0,5 m² i en kulisse. En prøve på 10 × 10 cm brukte 3 ml maling. Hvor mye blander du?", los: ["Prøven: 10 · 10 = 100 cm².", "Veggen: 0,5 m² = 5000 cm².", "5000 : 100 = 50 ganger så stort.", "50 · 3 = 150 ml. Bland 200 ml. Du treffer aldri nøyaktig den samme fargen to ganger."] },
      { feil: "Å male en skygge ved å blande svart i fargen.", rett: "Bland i litt av motsatt farge, eller blått. Skyggen på et rødt eple er mørkerød mot fiolett, ikke grå." },
      { regel: "Akryl herder i pensler, vasker og klær. Ha penselen i vann til du er ferdig, tørk den av i papir, og vask med såpe. Rester skal i avfallet, ikke i vasken: Det er plast.", navn: "Etterpå" },
      { gjor: `To skoletimer. En ting du har for hånden, helst rund og ensfarget. En lampe fra siden. Tre farger, hvit, to pensler, tykt papir.

      1. Tegn omrisset så svakt at du nesten ikke ser det. Tegn også bordkanten.
      2. Bland **fire toner** av tingen før du begynner: lys, middels, skygge og mørkest. Prøv dem på et hjørne.
      3. Mal bakgrunn, bord og ting i middels tone. Ingen hvitt papir igjen.
      4. Legg skyggen på tingen og skyggen *fra* tingen. Er den siste varm eller kald?
      5. Legg lyset. Bruk tykk maling, og gjør det i ett strøk.
      6. Finn stedet der bordet kaster farge tilbake på undersiden. Det er lite, men det er det som får tingen til å stå på bordet.
      7. Stopp mens du fortsatt har lyst til å fortsette. Ta et bilde i svart-hvitt.`, navn: "Prøv det: én ting, fire toner" },
      `Jostein maler Kinnet. Når han er ferdig, ser det ut som en appelsin. «Det er jo helt likt», sier han. «Men jeg får ikke med det rare.» Han stryker over det han har malt. Det er helt glatt.`,
      { gjor: `1. Hvorfor holder du loddebolten mot delene og ikke mot tinnet?
      2. Hvilket plasttall skal aldri varmes?
      3. Hvorfor tegnes et spor smalere enn plata når det skal laserkuttes?
      4. Hva skjer med vekta når en massiv form blir dobbelt så høy?
      5. Hvorfor går ikke et tau opp av seg selv?
      6. Hva er forskjellen på vått i vått og vått på tørt?

      Svarene står i 1A (1 og 2), 1B (3), 1C (4), 1E (5) og 1F (6).`, navn: "Test deg selv uten å bla" }
    ], oppg: [
      { grad: 1, sp: "Hva er pigment, og hva er bindemiddel?", svar: "Pigmentet er fargepulveret. Bindemidlet limer det sammen og fast til underlaget." },
      { grad: 2, sp: "Velg vått i vått, vått på tørt eller tørr pensel: a) tåke over havna b) barken på en furu c) vinduene på en låve", svar: "a) vått i vått b) tørr pensel c) vått på tørt" },
      { grad: 3, sp: "Hvor kommer det hvite fra i et akvarellbilde? Hva betyr det for rekkefølgen du arbeider i?", svar: "Fra papiret. Du må bestemme hvor det skal være hvitt før du begynner, male rundt det og gå fra lyst til mørkt." },
      { grad: 4, sp: "Et malt eple ser ut som det svever. Finn to grunner det kan ha, og si hva du ville gjort.", svar: "For eksempel: Skyggen fra eplet mangler eller rører ikke undersiden, og da må den males inntil. Eller undersiden er like lys som oversiden, og da trengs en mørkere tone og litt farge fra bordet." },
      { grad: 5, sp: "Josteins maleri er «helt likt», men det rare mangler. Hva kan et maleri vise om Kinnet, og hva kan det ikke vise? Hvordan kunne han ha malt annerledes?", svar: "Et maleri kan vise form, farge, lys og skygge fra ett sted. Det viser ikke vekt, temperatur, baksiden eller hvordan overflaten kjennes. Han kunne malt den ru siden med tykk maling i små prikker og den glatte med tynn, jevn maling, så den som ser, nesten kjenner forskjellen. Et godt svar foreslår noe konkret." }
    ] }
  ],
  skilt: () => [
    { navn: "Skilt uten ord", km: "KM13549 KM13554 KM13548", inn: [
      `Da plakaten *HVEM LAGDE DEN?* har hengt i tre uker uten svar, går klassen ut for å se på alt det andre som henger i gata og vil noe. Mellom bakeriet og kaia teller de 61 skilt, lapper, piler og merker.

      Femten av dem har ingen ord. De er de eneste alle fire husker etterpå.`,
      `### Et bilde som ikke er et bilde
      Et **piktogram** er en tegning som er forenklet til den betyr *én ting*. Koppen på skiltet er ikke en bestemt kopp. Den er alle kopper, og den sier «her får du kaffe», ikke «her er en kopp».

      Østerrikeren Otto Neurath og tegneren Gerd Arntz laget fra 1920-årene et helt system av slike figurer, som skulle forklare samfunnet for alle uansett språk. I dag finner du etterkommerne deres på flyplasser over hele verden.`,
      { f: F.piktogram(["person", "rullestol", "buss", "mat", "bad", "stille"], { slag: "skilt" }), t: "Hva betyr hvert av dem? Er det noen du måtte lære?", stor: true },
      `Mennesker har satt tegn foran ord lenge. I denne papyrusrullen fra Egypt står bilder og skrift side om side og forklarer hverandre. Skrifttegnene er selv små bilder.`,
      verk("nauny", "Finn vekta. Hva ligger på den? Hvem følger med?", 440),
      `### Tre slags tegn
      - Det **ligner**: en buss betyr buss.
      - Det **peker på noe som hører til**: kniv og gaffel betyr mat, selv om du ikke får kjøpt kniv og gaffel.
      - Det er **avtalt**: et rødt kryss, en trekant, bokstaven *i*. Det må læres.

      Jo mer et tegn er avtalt, jo flere er det som ikke forstår det første gang. Et godt skilt står på noe alle kjenner fra før.`,
      `### Fra tegning til tegn
      Et rutenett tvinger deg til å velge. På 16 ganger 16 ruter er det ikke plass til mønsteret på koppen, og ofte ikke til skåla heller.`,
      { f: pikto(), stor: true },
      `1. Tegn tingen slik den er.
      2. Tegn **siden** eller vinkelen der den er lettest å kjenne igjen. En kopp ovenfra er en ring.
      3. Stryk alt som ikke gjør det til *den* tingen.
      4. Gjør strekene like tykke. Smalere enn én rute blir borte.
      5. Fyll. En silhuett virker på lenger avstand enn en strek.`,
      `### Hvor stort?
      En tommelfingerregel er at en bokstav må være minst **1 cm høy for hver 2,5 meter** du skal lese den på. Det holder for den som ser godt, i godt lys, og ikke for mange andre. Skilt som skal virke for flest mulig, har omtrent dobbelt så store bokstaver:`,
      { tab: [["Avstand", "Minst", "Bedre for alle"], ["3 m", "1,2 cm", "3 cm"], ["5 m", "2 cm", "5 cm"], ["10 m", "4 cm", "7,5 cm"], ["18 m", "7,2 cm", "12 cm"]], t: "Høyden på bokstavene. Tallene til høyre er hentet fra råd om skilt for svaksynte." },
      { f: avstand(), t: "Det minste som går. Det er ikke det samme som det beste.", stor: true },
      { eks: "Et skilt over døra til Åpent verksted skal kunne leses fra andre siden av gata, 15 meter unna. Hvor høye må bokstavene være? Skiltet er 90 cm bredt, og ordet er VERKSTED med åtte bokstaver.", los: ["15 : 2,5 = 6. Bokstavene må være minst 6 cm høye. Det dobbelte er 12 cm.", "En bokstav er omtrent to tredeler så bred som den er høy: 12 · 2/3 = 8 cm.", "8 bokstaver · 8 cm = 64 cm. Det er 26 cm igjen til luft. Det går fint."] },
      `### Farge og form før ord
      På veien er forbud rundt og rødt, fare trekantet, og opplysning blå. Du ser *formen* før du ser hva som står i den. Slik bør dine skilt også virke: Skal noen stoppe, må skiltet se annerledes ut enn det som bare forteller.`,
      { rad: [{ f: F.piktogram(["hund", "sykkel"], { slag: "forbud", maks: 170 }), t: "Forbud: sirkel og strek" }, { f: F.piktogram(["ut", "heis"], { slag: "skilt", maks: 170 }), t: "Opplysning: rolig firkant" }] },
      { feil: "Et piktogram for «kreativt fellesskap»: tre hender, en lyspære, et hjerte og en pensel.", rett: "Kan det ikke tegnes med én ting, trenger du et ord. Skriv *Verksted*, og tegn en hammer." },
      { gjor: `90 minutter, to sammen. Ruteark, tusj, saks, farget papir.

      1. Velg et sted på skolen der folk **går feil** eller spør.
      2. Skriv beskjeden med tre ord. Er den fortsatt uklar, er det ikke skiltet det er noe galt med.
      3. Tegn hver deres piktogram i 16 × 16 ruter, uten å vise hverandre.
      4. Prøv begge på fem personer. Spør bare: «Hva betyr dette?» Skriv ned *akkurat* det de sier.
      5. Slå sammen det beste. Klipp ut i to farger med stor forskjell i lyshet.
      6. Prøv på avstand, med mysing, og i svart-hvitt.
      7. Spør vaktmesteren før dere henger det opp. Tell om færre går feil.`, navn: "Prøv det: et skilt som svarer" },
      `Klassen sorterer de 61 på tavla: forbud, reklame, vei, hus, åpningstider. De ni tingene passer ikke i noen av bunkene.

      «Hva har alle de andre til felles?» spør Rønnaug.

      «At du skjønner dem?» sier Jostein.

      «Noen av dem. Hva *krever* de av deg?»

      Det blir stille litt for lenge. Så ringer det.`,
      { gjor: `1. Nevn tre ting du kan si om en gjenstand uten å bruke ordet fin.
      2. Hvorfor er ikke «skandinavisk» det samme som «lyst tre»?
      3. Hva er hierarki på en plakat, og hvordan prøver du det på to minutter?
      4. Hvor brede blir tre spalter på et A4-ark med 2 cm marg og 0,5 cm mellom?
      5. Hva er forskjellen på antikva og grotesk?
      6. Hvor høye må bokstavene minst være for å leses på 10 meter?

      Svarene står i 2A (1 og 2), 2B (3 og 4), 2C (5) og 2D (6).`, navn: "Test deg selv uten å bla" }
    ], oppg: [
      { grad: 1, sp: "Ligner, hører til eller avtalt? a) en telefon for telefon b) en stoppeklokke for venterom c) et grønt kors for apotek", svar: "a) ligner b) hører til c) avtalt" },
      { grad: 2, sp: "Hvor høye bokstaver må du minst ha for å bli lest på 20 meters avstand?", svar: "20 : 2,5 = 8 cm." },
      { grad: 3, sp: "Tegn et piktogram for «bibliotek» i 16 × 16 ruter. Skriv hva du strøk.", svar: "Et godt svar har én tydelig ting, for eksempel en åpen bok fra siden, og sier hva som ble borte: tekst på sidene, lesebrikker, hyller. Strekene er minst én rute tykke." },
      { grad: 4, sp: "Mange toalettskilt viser en figur i kjole og en i bukse. Hva slags tegn er det, og hvilke problemer kan det gi?", svar: "Det er avtalt: Mange kvinner går i bukse, og skiltet ligner ikke på noen bestemt. Det bygger på en stereotypi og passer ikke for alle. En enkel løsning er å vise det som er *inne i* rommet, for eksempel et toalett eller et stellebord." },
      { grad: 5, sp: "Svar på spørsmålet til Rønnaug: Hva krever alle skiltene av deg? Skriv minst tre ting. Hvem faller utenfor hver av dem?", svar: "For eksempel: at du ser (blinde og svaksynte), at du ser i den retningen (barn, folk i rullestol, den som ser ned i telefonen), at det er lyst nok (alle om natta), at du kan språket eller tegnet (nyankomne, små barn), at du har tid (den som løper). Et godt svar har både kravet og hvem det stenger ute." }
    ] }
  ],
  farge: () => [
    { navn: "Fargeplan for en gate", km: "KM13555 KM13552 KM13550", inn: [
      `Rundt de ni tingene står det hus. Klassen har sett på dem hver uke uten å se dem. I mai skal flere av dem males, og kommunen har spurt eierne om de kan tenke seg en felles plan. Kåre har fått fire svar: «rødt», «ikke rødt», «det samme som før» og «hvem bestemmer det?».

      Det siste er et godt spørsmål.`,
      `### Fargen hører til noen, men synes for alle
      Den som eier huset, bestemmer det meste. Men bare noen få ser gata fra innsiden av huset. Alle andre ser det utenfra, hver dag. En **fargeplan** er et forslag til hvordan farger kan virke *sammen* uten at noen må velge akkurat den samme.`,
      { f: plan3(), t: "Hvilken gate finner du lettest hjem i? Hvilken ville du bodd i?", stor: true },
      `### Hvor kommer fargene fra?
      Mange norske byer har fått fargene sine av pris og kjemi. Rød maling med jernoksid var billig og holdt lenge. Gul oker kostet mer. Hvitt var lenge dyrest og ble derfor gjerne brukt der det syntes best. Slik kunne et hus ha hvit forside og rød bakside. Fargen fortalte hvem du var, eller hvem du gjerne ville være.

      Denne historien finnes ofte ennå under den øverste malingen. En fagperson kan skrape fram lagene ett for ett. De kaller det en **fargetrapp**, og den viser at mange «gamle» farger slett ikke er de eldste.`,
      { f: maletrapp(), t: "Hvilken av dem er husets «egentlige» farge?", stor: true },
      `### Farge gjør noe med rommet
      Vincent van Gogh malte soverommet sitt i Arles i tre utgaver. Veggene er like flate i virkeligheten som i et hvilket som helst rom. Det er fargene som gjør det varmt, trangt og urolig på samme tid.`,
      verk("soverommet", "Hvilke par av komplementære farger finner du? Hvor er skyggene?", 520),
      { tab: [["Fargen er", "Huset virker", "Bruk den når"], ["lys", "større og nærmere", "gata er smal og mørk"], ["mørk", "mindre og tyngre", "huset skal gli inn i bakgrunnen"], ["mettet", "nærmere, sterkere", "noe skal finnes, som en dør"], ["dempet", "roligere, eldre", "mange hus skal stå sammen"]] },
      `### Ute er ikke inne
      Den samme fargen virker **lysere og sterkere** på en stor vegg i dagslys enn på en liten prøve inne. Velg derfor litt mørkere og litt gråere enn du tror. Mal en prøve på minst en halv ganger en halv meter, heng den på veggen, og se på den om morgenen, om kvelden og i regn.

      Malere bruker ofte systemet **NCS** for å være sikre på at de snakker om det samme. Koden *S 2050-Y90R* betyr 20 prosent sorthet, 50 prosent kulørthet, og en gul som har 90 prosent rødt i seg. Det er altså en litt dempet rødfarge. «Rød som hytta til onkel» er også en kode, men bare to stykker kan lese den.`,
      { eks: "En vegg er 9 m lang og 5 m høy, med seks vinduer på 1,2 m². En liter maling dekker 8 m², og veggen skal ha to strøk. Hvor mange liter trengs?", los: ["Hele veggen: 9 · 5 = 45 m².", "Vinduene: 6 · 1,2 = 7,2 m².", "Å male: 45 – 7,2 = 37,8 m².", "To strøk: 2 · 37,8 = 75,6 m².", "75,6 : 8 = 9,45. Kjøp 10 liter i samme blanding, så fargen blir lik."] },
      `### Hvem skal finne fram?
      En gate skal ikke bare være hyggelig. Dører som skiller seg fra veggen, er lettere å finne for den som er ny, for den som er gammel, og for budet med tretti pakker. Det er forskjellen i **lyshet** som hjelper, ikke at fargene er ulike. En rød dør i en grønn vegg kan bli helt borte i skumringen.`,
      { f: dorer(), t: "I svakt lys ser øyet nesten ikke farger, bare lyst og mørkt.", stor: true },
      `Belegg, kanter og rekkverk er også en del av planen. En trapp der det ytterste trinnet er lyst, er tryggere for alle.`,
      { snakk: "To naboer vil male huset sitt sterkt rosa. Tre andre mener det ødelegger gata. Finn de beste argumentene på begge sider. Hvilket av dem handler om *smak*, og hvilke handler om noe som kan undersøkes?" },
      { gjor: `To skoletimer. Foto av fem hus på rad, matpapir, blyant, fargeblyanter eller vannfarge, A3-ark.

      1. Fotografer fem hus på rad rett forfra, eller bruk en gate i nærheten på nett. Ta ikke med folk.
      2. Tegn av omrissene på matpapir. Bare vegger, tak, vinduer og dører.
      3. Overfør til tre rader på A3. Bruk vinduet som lysbord.
      4. Noter fargene som er der i dag. Hvilken kommer igjen flest ganger?
      5. Rad 1: slik det er. Rad 2: én **familie** av farger som ligger nær hverandre i sirkelen. Rad 3: samme familie, med én motsatt farge på alle dørene.
      6. Ta et svart-hvitt-bilde. Finner du dørene fortsatt?
      7. Vis det til en som bor der, og skriv ned det første de sier.`, navn: "Prøv det: fem hus, tre planer" },
      `«Vi kunne ha foreslått farger på stolpene også», sier Åsne. «Så folk ser tingene bedre.»

      Selina blar i loggen. «Det er jo ikke det det står at de mangler», sier hun langsomt. «Folk ser dem jo. De gjør bare ikke noe mer.»`,
      { gjor: `1. Hvor ligger horisonten, og hva skjer med den når du setter deg?
      2. Hvor går linjene som peker innover, når du har ett forsvinningspunkt?
      3. Hvor stor blir en dør på 2 m i 1 : 50?
      4. Hvor lang må en rampe være for å komme 30 cm opp med 1 : 15?
      5. Hva er en målkonflikt?
      6. Hvorfor velger du en litt gråere farge til en stor yttervegg enn på prøven?

      Svarene står i 3A (1 og 2), 3B (3), 3D (4 og 5) og 3E (6).`, navn: "Test deg selv uten å bla" }
    ], oppg: [
      { grad: 1, sp: "Hva er en fargetrapp på et gammelt hus?", svar: "Et sted der malingslagene er skrapt fram ett for ett, så du ser hvilke farger huset har hatt." },
      { grad: 2, sp: "Et gjerde er 20 m langt og 1,2 m høyt og skal males på begge sider, ett strøk. En liter dekker 8 m². Hvor mange liter?", svar: "20 · 1,2 = 24 m². Begge sider: 48 m². 48 : 8 = 6 liter." },
      { grad: 3, sp: "Hva betyr NCS-koden S 1080-Y? Bruk forklaringen i teksten.", svar: "10 prosent sorthet, 80 prosent kulørthet og ren gul. Altså en sterk, klar gulfarge." },
      { grad: 4, sp: "Velg gate A, B eller C, og skriv et forslag til kommunen på fem setninger. Du skal nevne både noen som bor der, og noen som er på besøk.", svar: "Et godt svar velger én, begrunner med noe som synes i figuren, og tar med en ulempe. For eksempel C: Husene er ulike nok til at beboerne kjenner sitt, dørene er lette å finne for gjester, og den som ikke vil ha blågrønn dør, må få slippe." },
      { grad: 5, sp: "Selina sier: «Folk ser dem jo. De gjør bare ikke noe mer.» Hva kunne folk ha gjort mer? Lag en liste, og velg den du ville prøvd først.", svar: "For eksempel: spørre noen, følge fra den ene til den neste, komme tilbake på et annet tidspunkt, lytte, ta på dem. Hva du velger, er opp til deg. Skriv det i skisseboka, og se om du mener det samme etter kapittel 4." }
    ] }
  ]
};
}
