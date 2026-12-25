/* Naturfag VG1 yrkesfag, kapittel 5: varme og energi i bygg. Tråden: lufta i låven.
   Kilder: TEK17 § 14-3 (yttervegg ≤ 0,22, tak ≤ 0,18, vindu ≤ 1,2) og § 13-3 (26 m³ friskluft per time per person), SSB 2025 (strømpris til husholdninger 141,7 øre per kWh med nettleie og avgifter, før støtte),
   Folkehelseinstituttets anbefaling for inneluft (CO₂ under 1000 ppm), portalens tall for strøm i boliger (60/20/20). Metningsinnhold av vanndamp: 17,3 g/m³ ved 20 °C og 6,8 g/m³ ved 5 °C.
   Låven: loftet 300 m², U 2,0 før og 0,35 etter 10 cm steinull. Ute 1 °C, inne 18 °C. Vifte 6240 m³/h : 26 = 240. Luft: 0,33 Wh per m³ per grad. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, TRE, TREM, BETONG, STAAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer, folk } = BOKER["natur-yf"].v;
/* ---------- Snøen på takene ---------- */
const taksno = () => { const r = terning(77), hus = (x, sno, t) => R(x, 128, 170, 96, ["#c9a46a", "#a94438", "#d8d2c0"][Math.round(x / 220)], 2, 2.6) + P(`M${x - 14} 132L${x + 85} 54L${x + 184} 132Z`, "#4b4f58", 2.6) + sno + R(x + 22, 154, 36, 36, "#f7dc8a", 2, 2.2) + R(x + 112, 154, 36, 36, "#f7dc8a", 2, 2.2) + strek(`M${x + 40} 154v36M${x + 130} 154v36`, S, 1.8) + TX(x + 85, 256, t, { s: 22 });
  const lag = (x, h) => P(`M${x - 20} 132L${x + 85} ${50 - h}L${x + 190} 132L${x + 184} 134L${x + 85} 56L${x - 14} 134Z`, "#fff", 2.2);
  return fig(640, 266, R(0, 0, 640, 236, "#dbe7f0", 8, 0) + R(0, 218, 640, 18, "#fff", 0, 0) + hus(20, lag(20, 18), "A") + hus(235, P("M221 134L262 100l14 6l-10 14l-16 14Z", "#fff", 2) + P("M412 134L380 108l-12 8l6 18Z", "#fff", 2) + seri(5, i => P(`M${236 + i * 38} 134l5 ${14 + r() * 16}l5 -${14}Z`, "#cfe6f5", 1.4)), "B") + hus(450, lag(450, 12), "C"), "Tre hus på rad en vinterdag. Hus A og C har et jevnt lag snø på taket. På hus B er det meste av snøen smeltet, og det henger istapper fra takrenna", 600); };
/* ---------- Veggen i lag ---------- */
const vegg = () => { const l = [["kledning", 34, "#b5523f"], ["luftespalte", 30, "#dcebf5"], ["vindsperre", 12, "#5d6b7a"], ["isolasjon", 190, "#f1d98d"], ["dampsperre", 8, "#3f78b5"], ["gipsplate", 26, "#ece8e0"]]; let x = 168, u = ""; const m = []; l.forEach(([n, b, f]) => { u += R(x, 60, b, 170, f, 0, 2); m.push(x + b / 2); x += b; });
  u += seri(11, i => strek(`M202 ${66 + i * 15}`, S, 1)) + seri(6, i => strek(`M${254 + i * 32} 64q14 40 0 80t0 80`, "#d2b45c", 2));
  const t = (i, tx, ty, a) => strek(`M${m[i]} ${ty < 60 ? 60 : 230}L${tx} ${ty < 60 ? ty + 8 : ty - 20}`, S, 1.8) + TX(tx, ty, l[i][0], { s: 18, a });
  return fig(640, 284, TX(70, 130, "ute", { s: 24, f: BLA }) + TX(70, 158, "1 °C", { s: 20, f: BLA }) + TX(560, 130, "inne", { s: 24, f: ROD }) + TX(560, 158, "21 °C", { s: 20, f: ROD }) + u + t(0, 120, 34, "middle") + t(1, 214, 272, "middle") + t(2, 250, 34, "middle") + t(3, 339, 272, "middle") + t(4, 420, 34, "middle") + t(5, 520, 272, "middle"), "Snitt gjennom en yttervegg, fra ute til inne: kledning, luftespalte, vindsperre, isolasjon, dampsperre og gipsplate", 600); };
const uverdi = () => { const l = [["gammelt vindu", 2.8, "#c4602f"], ["bare bord", 2, "#d98a4e"], ["bord + 10 cm ull", .35, "#e6c75c"], ["ny vegg, krav", .22, "#a9cc7a"], ["nytt tak, krav", .18, "#8fb46a"]]; return fig(640, l.length * 42 + 4, l.map(([n, v, f], i) => TX(170, 28 + i * 42, n, { s: 19, a: "end" }) + R(180, 6 + i * 42, v * 142, 31, f, 3, 1.8) + TX(188 + v * 142, 28 + i * 42, tall(v), { s: 19, a: "start", v: 500 })).join(""), "Søyler for U-verdi: gammelt vindu 2,8, bare bord 2, bord med 10 centimeter ull 0,35, krav til ny vegg 0,22, krav til nytt tak 0,18", 580); };
/* ---------- To pærer, samme lys ---------- */
const paerer = () => { const rad = (y, n, inn_, lys, varme) => { const k = 7.2, a = lys * k, b = varme * k; return TX(0, y + 34, n, { s: 21, a: "start" }) + TX(0, y + 60, inn_, { s: 18, a: "start", v: 500 }) + R(150, y + 8, a, 56, GUL, 0, 2) + R(150 + a, y + 8, b, 56, "#e08a63", 0, 2) + (varme > 20 ? TX(150 + a + b / 2, y + 43, `varme ${varme} W`, { s: 20 }) + TX(150 + a / 2, y - 4, `lys ${lys} W`, { s: 18 }) : TX(150 + a / 2, y - 4, `lys ${lys} W`, { s: 18 }) + TX(158 + a + b, y + 43, `varme ${varme} W`, { s: 18, a: "start" })); }; return fig(640, 200, rad(22, "glødepære", "60 W inn", 3, 57) + rad(124, "LED-pære", "8 W inn", 3, 5), "To striper. Glødepæra får 60 watt og gir 3 watt lys og 57 watt varme. LED-pæra får 8 watt og gir 3 watt lys og 5 watt varme", 600); };
const boligstrom = () => soylediagram([["varme i rommene", 60, "#e08a63"], ["varmt vann", 20, "#a8c8e8"], ["lys og utstyr", 20, "#f2d27a"]], { b: 520, h: 250, xn: "", yn: "prosent av strømmen i en bolig", alt: "Søylediagram: 60 prosent til varme i rommene, 20 prosent til varmt vann og 20 prosent til lys og utstyr" });
/* ---------- Lufta: inn og ut ---------- */
const luft = () => fig(640, 236, R(130, 26, 380, 176, "#f8f1e3", 4, 4) + pil(10, 70, 122, 70, BLA, 7) + TX(62, 50, "frisk", { s: 20, f: BLA }) + TX(62, 104, "1 °C", { s: 19, f: BLA }) + pil(518, 70, 630, 70, ROD, 7) + TX(574, 50, "brukt", { s: 20, f: ROD }) + TX(574, 104, "18 °C", { s: 19, f: ROD }) + seri(13, i => folk(156 + i * 27, 198, .82, ["#54657e", "#3e4d63", "#6b7c94"][i % 3])) + TX(320, 60, "ut av hver person:", { s: 19 }) + TX(320, 86, "100 W varme · CO₂ · vanndamp", { s: 19, v: 500 }) + TX(320, 230, "26 m³ frisk luft per person hver time", { s: 20 }), "Et rom med mange personer. Frisk luft på 1 grad kommer inn, brukt luft på 18 grader går ut. Hver person gir fra seg 100 watt varme, karbondioksid og vanndamp, og trenger 26 kubikkmeter frisk luft i timen", 600);
const kortvarme = () => { const l = [["varme ut", "leder · strømmer\nstråler", "#fbe3d6"], ["vegg", "P = U · A · ΔT", "#fdf0c8"], ["energi", "nyttig : tilført", "#e2ecd5"], ["tiltak", "minsk · gjenvinn\nbytt · styr", "#dbe8f5"]]; return fig(640, 112, l.map(([a, b, f], i) => R(i * 162, 0, 154, 110, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, 64, b, { s: 17.5, v: 500 })).join(""), "Fire kort. Varme ut: leder, strømmer, stråler. Vegg: P er U ganger A ganger delta T. Energi: nyttig delt på tilført. Tiltak: minsk, gjenvinn, bytt, styr", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 5 VARME OG ENERGI I BYGG ==================== */
{ navn: "Varme og energi i bygg", f: taksno(),
  laer: ["forklare tre måter varme flytter seg på, og hvordan en vegg stopper dem", "regne ut varmetap med U-verdi", "bruke energiovergang, energibevaring og virkningsgrad", "vurdere hvilke energitiltak i et bygg som bør komme først"],
  inn: [
    `Tre hus i samme gate, samme snøfall, samme natt. På ett av takene er snøen borte.

Du trenger ikke kunne noe om hus for å se at noe er annerledes. Men hva? Er huset godt oppvarmet? Har noen måket? Eller er det slik at eieren betaler for å smelte snø?

Dette er et varmekamera som ikke koster noe, og alle som går hjem fra skolen i januar, kan bruke det.`,
    `Varme koster penger, og det meste av den vi kjøper, forsvinner ut igjen. Kapitlet handler om hvor den blir av, og hva du kan gjøre med det. Først ute er Tiril, som har fått en låve med vegger av bare bord.`
  ],
  del: [
  { navn: "Varme på vei ut", ferd: ["nfy-varme"], antall: [1, 2, 1, 1, 0], inn: [
    `«Lukk døra, du slipper kulda inn!» Det har alle hørt. Fysikken er omvendt. **Temperatur** sier hvor fort partiklene beveger seg. **Varme** er energi som går fra noe varmt til noe kaldt, aldri andre veien av seg selv. Det er altså varmen som slipper ut. Å isolere er å gjøre veien langsom.

Varmen har tre veier.

### 1. Varmeledning`,
    { f: F.bilde("varmeledning", { navn: ["flamme", "varm", "kald", "dytt", "tre"], anim: false }), t: "Partiklene i den varme enden vibrerer kraftig og dytter på naboene, som dytter på sine naboer." },
    `I metaller hjelper de frie elektronene til, så det går fort. I tre går det sakte. Stillestående **luft** er enda dårligere, for partiklene er så langt fra hverandre at de sjelden treffer noen. Det er hele hemmeligheten bak isolasjon: Steinull, dunjakker og isopor er mest luft, holdt i ro av noe tynt.

### 2. Strømning

Varm luft er lettere enn kald. Den stiger, kjøles ved et kaldt vindu og synker. Slik går den rundt.`,
    { f: F.bilde("konveksjonrom", { navn: true, anim: false }).replace("max-width:540px", "max-width:400px"), t: "Derfor står ovnen ofte under vinduet: Den varme lufta møter den kalde før den når føttene dine." },
    `Strømning gjennom sprekker heter **trekk**. I et utett hus kan den ta mer varme enn veggene gjør. Den gode nyheten er at tettelist koster lite.

### 3. Stråling

Foran et bål er du varm foran og kald bak. Lufta mellom deg og bålet er iskald. **Varmestråling** trenger ingen partikler. Den går rett gjennom luft og tomrom. Alt som er varmt, stråler, du også. Et kaldt vindu kjennes kaldt på avstand fordi du stråler mer til det enn det stråler tilbake. Moderne vinduer har et metallbelegg så tynt at du ikke ser det, som sender strålingen inn i rommet igjen.`,
    { tenk: "En kokk pakker fem middager i folie, legger dem i en kasse av isopor og lukker lokket. Hvilken av de tre veiene stopper folien, isoporen og lokket mest?", svar: "Folien sender varmestrålingen tilbake. Isoporen er full av små luftbobler og stopper ledning. Lokket hindrer strømning, altså at varm luft stiger ut. Skal det virke, må alle tre være der." },
    `### Veggen er et lag

En moderne yttervegg har mange lag, og hvert av dem har én jobb. Bytter du om på to av dem, råtner huset.`,
    { f: vegg(), t: "En yttervegg i snitt, fra ute til inne." },
    { tab: [["Lag", "Jobben"], ["kledning", "tar imot regn og sol"], ["luftespalte", "lar vann som kommer inn, tørke ut"], ["vindsperre", "stopper vinden, men slipper damp ut"], ["isolasjon", "holder lufta i ro"], ["dampsperre", "stopper fuktig romluft, på den *varme* siden"], ["gipsplate", "flaten du ser, og litt brannvern"]] },
    `### Vannet i lufta

Hvorfor må dampsperra ligge på den varme siden? Varm luft kan holde mer vanndamp enn kald. Når den kjøles, må noe av dampen bli til vann. Det heter **kondens**, og du ser det på baderomsspeilet.`,
    { eks: "Ved 20 °C kan lufta holde 17,3 gram vanndamp per m³, og ved 5 °C bare 6,8 gram. Lufta i et rom er 20 °C og inneholder 8,6 gram per m³. Hva skjer når den siver ut i veggen og blir 5 °C?", los: ["8,6 av 17,3 er omtrent halvparten. Det er helt vanlig romluft (50 % fuktighet).", "Ved 5 °C er det bare plass til 6,8 gram.", "$8{,}6-6{,}8=1{,}8$ gram per kubikkmeter blir til vann, inne i isolasjonen.", "Det høres lite ut. Men det skjer hver dag hele vinteren. Våt isolasjon isolerer dårlig, og treverket rundt får mugg. Derfor stopper vi dampen *før* den blir kald."] },
    `En **kuldebro** er et sted der varmen har fått en snarvei: en stålbjelke eller en betongplate som går tvers gjennom veggen. Der blir overflaten kald innvendig, og der kommer den svarte muggen først. Som helsearbeider, renholder eller maler ser du den ofte før eieren gjør.

### Regn på veggen

**U-verdien** sier hvor mange watt som går gjennom én kvadratmeter når det er én grads forskjell. Lav er bra.`,
    { regel: "**Varmetap gjennom en flate:** $P=U\\cdot A\\cdot\\Delta T$\n\n$P$ er effekten i watt (W), $U$ er U-verdien i W/(m²·K), $A$ er arealet i m², og $\\Delta T$ er forskjellen i temperatur i grader." },
    { f: uverdi(), t: "U-verdi i W/(m²·K). Kravene er minstekrav i byggteknisk forskrift (TEK17)." },
    { eks: "Loftet over salen i låven er 300 m² bare bord med U-verdi 2,0. Ute er det 1 °C, og inne skal det være 18 °C. Hva taper det? Hva skjer når Tiril legger ut 10 cm steinull, så U-verdien blir 0,35?", los: ["Forskjell: $\\Delta T=18-1=17$ grader.", "Før: $P=2{,}0\\cdot300\\cdot17=10\\,200$ W. Det er som ti panelovner på full styrke, bare for å varme et tomt loft.", "Etter: $P=0{,}35\\cdot300\\cdot17=1785$ W.", "Spart: $10\\,200-1785=8415$ W, altså mer enn 80 prosent.", "Steinull brenner ikke. Det var grunnen til at de ikke valgte halm, som isolerer nesten like godt."] },
    `### Finn lekkasjen

Fagfolk bruker et varmekamera. Du kommer langt med mindre. Hold en tynn papirstrimmel foran vinduskarmen, stikkontakten på ytterveggen og terskelen en kald og vindfull dag. Beveger den seg, trekker det. Kjenn med håndbaken i hjørnene ved gulvet. Se etter støv som har samlet seg i en stripe langs en list: Der har lufta gått gjennom i årevis og lagt igjen det den hadde med seg.

### Samme fysikk, andre yrker

- **Helse:** En eldre som har falt og blitt liggende på et flisgulv, blir kald fort. Flisene *leder* varmen bort. Et teppe *under* personen hjelper derfor mer enn ett til oppå.
- **Kjøkken:** En varmluftsovn steker ved lavere temperatur enn over- og undervarme, fordi viften blåser bort det kalde luftlaget rundt maten.
- **Salong:** Folien rundt striper av bleket hår holder på varmen fra hodebunnen. Da går reaksjonen fortere, og klokka må følges.
- **Fjøs:** Kyr trives godt i kulde, men ikke i trekk. En tørr, vindtett krok betyr mer enn varme.`,
    { feil: "«Dobbelt så tykk isolasjon gir dobbelt så varmt hus.»", rett: "Dobbel tykkelse gir omtrent *halvt så stort tap* gjennom den flaten. De første ti centimeterne sparer derfor mye, de neste ti mindre, og de neste enda mindre. Temperaturen inne bestemmer du med termostaten." },
    { gjor: "Fyll tre like glass med like mye varmt vann fra springen. Sett en ullsokk rundt det ene, folie rundt det andre, og la det tredje stå bart. Legg en tallerken over alle tre. Mål temperaturen hvert femte minutt i en halvtime, og tegn tre kurver i samme diagram. Hvilken taper minst varme? Hva tror du skjer om du bruker sokken *og* folien? Prøv.", navn: "Tre glass" }
  ], oppg: [
    { grad: 1, sp: "Er det ledning, strømning eller stråling?\na) Skaftet på en stålskje i kaffen blir varmt.\nb) Du kjenner varmen fra en steinovn på to meters avstand.\nc) Det trekker under døra.", svar: "a) ledning\nb) stråling\nc) strømning" },
    { grad: 2, sp: "Et vindu på 2 m² har U-verdi 2,8. Det er 21 °C inne og −9 °C ute. Hvor stort er varmetapet?", svar: "ΔT = 21 − (−9) = 30 grader.\nP = 2,8 · 2 · 30 = 168 W." },
    { grad: 3, sp: "Forklar hvorfor våt steinull isolerer dårlig.", svar: "Steinull virker fordi den holder luft i ro. Når den blir våt, fylles hulrommene med vann. Vann leder varme mye bedre enn stillestående luft, så varmen får en lettere vei ut." },
    { grad: 4, sp: "Gå tilbake til de tre husene først i kapitlet. Skriv to ulike forklaringer på at snøen er borte på hus B, og beskriv hvordan du ville funnet ut hvilken som stemmer uten å gå opp på taket.", svar: "Forklaring 1: Dårlig isolert loft. Varmen går gjennom taket og smelter snøen nedenfra. Istappene tyder på det, for smeltevannet fryser igjen ute ved den kalde takrenna.\nForklaring 2: Taket er måket, eller det ligger slik til at vinden tar snøen eller sola treffer det.\nUndersøkelse: Se etter spor av måking og hauger på bakken. Se om det skjer etter hvert snøfall, også når det er overskyet og stille. Spør eieren om strømregningen, og mål temperaturen på loftet. Er loftet nær 20 °C når det er kaldt ute, er forklaring 1 trolig riktig.\nMåking av tak skal gjøres med sikring." },
    { grad: 5, sp: "En familie har skiftet til tette vinduer. Etterpå har de fått mugg i hjørnene på soverommet, og de sier at de nye vinduene er dårlige. Forklar hva som trolig har skjedd, og gi tre råd i riktig rekkefølge.", svar: "De gamle vinduene var utette. Trekken tok med seg fuktig luft ut. Nå er huset tettere, og fukten fra pust, dusj og klestørk blir inne. I hjørnene er veggen kaldest (kuldebro), så der blir dampen til vann, og muggen får det den trenger.\nVinduene er altså ikke dårlige. Det er luftingen som mangler.\n1. Få ut fukten: åpne ventilene, bruk vifte på badet, ikke tørk klær på soverommet.\n2. Vask bort muggen, og flytt møbler litt ut fra ytterveggen så lufta kommer til.\n3. Få noen til å se på kuldebroen eller etterisolere, hvis det fortsetter.\nBare å male over løser ingenting." }
  ] },

  { navn: "Energien blir aldri borte", ferd: ["nfy-energibygg"], antall: [2, 0, 3, 2, 0], inn: [
    `Vi sier at vi «bruker» energi, som om den tok slutt. Det gjør den ikke. **Energibevaring** er en naturlov uten kjente unntak: Energi kan ikke lages og ikke bli borte. Den kan bare gå over fra én form til en annen. Hver slik overgang heter en **energiovergang**.`,
    { f: flytkort([["elektrisk\nenergi", "#fdf0c8"], ["bevegelse\ni drillen", "#dbe8f5"], ["varme i\nborehullet", "#fbe3d6"], ["varme i\nlufta", "#e8e4dc"]], { h: 80, alt: "Fire kort med piler: elektrisk energi, bevegelse i drillen, varme i borehullet, varme i lufta" }), t: "Nesten alt ender som lunken luft." },
    `Hvis energien aldri forsvinner, hvorfor må vi da kjøpe ny? Fordi den blir *mindre brukbar*. Elektrisk energi kan bli til nesten hva som helst. Lunken luft kan ikke bli til stort annet enn trivsel. Regnskapet går opp, men verdien synker.

### Virkningsgrad

Når energien skifter form, blir bare en del av den til det vi ville ha. Resten blir som regel varme.`,
    { regel: "**Virkningsgrad:** $\\eta=\\dfrac{E_{\\text{nyttig}}}{E_{\\text{tilført}}}$\n\nSvaret er alltid mellom 0 og 1, altså 0 og 100 prosent. Bokstaven $\\eta$ er gresk og heter eta." },
    { f: paerer(), t: "Begge gir like mye lys. Glødepæra er egentlig en liten panelovn som lyser litt." },
    { eks: "Regn ut virkningsgraden til de to pærene.", los: ["Glødepæra: $\\eta=\\dfrac{3}{60}=0{,}05=5\\,\\%$.", "LED: $\\eta=\\dfrac{3}{8}=0{,}375\\approx38\\,\\%$.", "Er varmen fra glødepæra bortkastet? I et kjølerom, ja, dobbelt, for den må pumpes ut igjen. I en stue i januar varmer den faktisk rommet. Men en varmepumpe gjør det med en tredel av strømmen."] },
    { gjor: "Mål virkningsgraden til en vannkoker. Fyll nøyaktig 1 liter kaldt vann, og mål temperaturen. Les av effekten i watt under kokeren (når den er tom og frakoblet). Ta tida fra du slår på til den slår seg av. Regn ut nyttig energi: 4,2 kJ for hver grad. Regn ut tilført energi: watt ganger sekunder. Gjør det samme på komfyren, med og uten lokk på kjelen. Pass på den varme dampen.", navn: "Hvor god er vannkokeren?" },
    { eks: "En vannkoker på 2000 W varmer 1 liter fra 10 til 100 °C på 3 minutter og 30 sekunder. Hvor god er den?", los: ["Nyttig: $4{,}2\\cdot90=378$ kJ.", "Tilført: 2000 W er 2 kJ i sekundet. 3 min 30 s er 210 s. $2\\cdot210=420$ kJ.", "$\\eta=\\dfrac{378}{420}=0{,}90=90\\,\\%$.", "De siste ti prosentene varmet plasten, lufta og dampen. En kjele uten lokk på en vanlig plate ligger ofte nærmere det halve. På et storkjøkken som koker hundre liter om dagen, er lokket en av de billigste maskinene i rommet."] },
    `### Pumpa som ser ut til å jukse

En varmepumpe bruker 1 kWh strøm og gir gjerne 3 kWh varme. Det ser ut som 300 prosent. Brytes loven?`,
    { f: F.bilde("varmepumpe", { navn: true, anim: false }), t: "Kuldemediet fordamper ute og tar opp varme. Kompressoren presser det sammen, og da blir det varmt nok til å gi varmen fra seg inne." },
    `Nei. Den *lager* ikke varmen, den *flytter* den. Strømmen er betaling for flyttingen. To av de tre kilowattimene kommer fra lufta ute, som er kald, men langt fra tom for energi. Derfor sier vi **varmefaktor** og ikke virkningsgrad. Et kjøleskap gjør det samme: Det flytter varme fra melka til kjøkkenet. Kjenn på baksiden.

Å koble opp en varmepumpe krever sertifikat for kuldemediet og en registrert elektroinstallatør for det faste anlegget. Det er ikke byråkrati. Mange kuldemedier er sterke klimagasser.

### Hvor går strømmen?`,
    { f: boligstrom(), t: "Omtrent slik fordeler strømmen seg i norske boliger." },
    `Diagrammet forteller hvor det er noe å hente. Å slukke lyset er fint, men panelovnen på gjesterommet betyr mer. Det samme gjelder varmt vann.`,
    { eks: "Et dusjhode slipper gjennom 12 liter i minuttet, et sparedusjhode 8 liter. Vannet varmes fra 5 til 38 °C. Det trengs 4,2 kJ for å varme én liter én grad. Hva sparer man på en dusj på 10 minutter?", los: ["Spart vann: $(12-8)\\cdot10=40$ liter.", "Energi: $40\\cdot4{,}2\\cdot33=5544$ kJ.", "Én kWh er 3600 kJ, så $5544:3600=1{,}54$ kWh.", "Strømmen kostet i 2025 omtrent 1,42 kr per kWh med nettleie og avgifter, før støtte (SSB). $1{,}54\\cdot1{,}42\\approx2{,}19$ kr per dusj.", "Fire personer som dusjer hver dag, sparer $2{,}19\\cdot4\\cdot365\\approx3200$ kr i året. Dusjhodet koster 300."] },
    `### Rekkefølgen

Det er fristende å begynne med det som er gøyest å kjøpe. Men en stor varmepumpe i et utett hus er som en større pumpe i en lekk båt.`,
    { f: flytkort([["1. minsk\nbehovet", "#fbe3d6"], ["2. ta vare\npå varmen", "#fdf0c8"], ["3. effektivt\nutstyr", "#e2ecd5"], ["4. styr\ndet", "#dbe8f5"]], { h: 80, alt: "Fire kort med piler: 1 minsk behovet, 2 ta vare på varmen, 3 effektivt utstyr, 4 styr det" }), t: "Riktig rekkefølge for energitiltak i et bygg." },
    { tab: [["Trinn", "Eksempler"], ["1. Minsk behovet", "isoler, tett, senk varmen i tomme rom"], ["2. Ta vare på varmen", "varmegjenvinner i ventilasjonen"], ["3. Effektivt utstyr", "varmepumpe, LED, sparedusj"], ["4. Styr", "termostat, tidsur, bevegelsessensor"]] },
    `En **varmegjenvinner** lar den varme lufta på vei ut varme opp den kalde på vei inn, uten at de blandes. I nye bygg tar den vare på rundt 80 prosent.`,
    { eks: "Ventilasjonen på en skole bytter ut 6000 m³ luft i timen. Det er 1 °C ute og 21 °C inne. Å varme én m³ luft én grad krever 0,33 Wh. Hva koster det i effekt, med og uten gjenvinner på 80 prosent?", los: ["Uten: $6000\\cdot0{,}33\\cdot20=39\\,600$ W $\\approx40$ kW.", "Med: 20 prosent må varmes på vanlig måte, altså $39\\,600\\cdot0{,}20=7920$ W $\\approx8$ kW.", "Tiltak 4 kommer i tillegg: Slå viftene ned når skolen er tom. Ute av drift fra 17 til 07 og hele helga er det 118 av 168 timer i uka."] },
    `### Lønner det seg?

Tilbakebetalingstid kjenner du fra kapittel 3. Her er det samme skjemaet for et gammelt hus.`,
    { tab: [["Tiltak", "Pris", "Spart per år", "Tid"], ["tette sprekker", "2 000 kr", "1 000 kr", "2 år"], ["varmepumpe", "28 000 kr", "7 000 kr", "4 år"], ["isolere loftet", "30 000 kr", "5 000 kr", "6 år"], ["nye vinduer", "150 000 kr", "6 000 kr", "25 år"]], t: "Eksempeltall." },
    `Betyr det at nye vinduer er en dårlig idé? Ikke hvis de gamle er råtne og må byttes uansett. Da er spørsmålet hva det koster *ekstra* å velge de beste. Isolasjon varer dessuten i femti år, mens varmepumpa trolig er byttet tre ganger. Og er huset verneverdig, kan det hende at varevinduer på innsiden er løsningen. Tabellen er et godt sted å begynne.

En siste ting står aldri i tabellen: Den som betaler tiltaket, er ikke alltid den som sparer. Leier du leiligheten, betaler du strømmen, men det er huseieren som må kjøpe isolasjonen. Slike knuter løses med avtaler, støtteordninger eller krav, og de er en viktig grunn til at lønnsomme tiltak ikke blir gjort.`,
    { snakk: "Skolen din skal spare energi. Rektor kan velge ett tiltak: 17 grader i gangene, LED-lys overalt, eller styring som skrur ned ventilasjonen når bygget er tomt. Hvilket velger dere, og hva må dere vite for å være sikre? Hvem merker tiltaket mest?" }
  ], oppg: [
    { grad: 1, sp: "Hva sier loven om energibevaring?\na) Vi må spare energi.\nb) Energi kan ikke lages eller bli borte, bare skifte form.\nc) Energi blir til masse.\nd) Alle maskiner har 100 prosent virkningsgrad.", svar: "b) Energi kan ikke lages eller bli borte, bare skifte form." },
    { grad: 2, sp: "En motor får 500 J elektrisk energi og gjør 400 J nyttig arbeid. Hva er virkningsgraden, og hvor ble det av resten?", svar: "400 : 500 = 0,80 = 80 %. De siste 100 J ble til varme i motoren og litt lyd." },
    { grad: 3, sp: "Et hus trenger 12 000 kWh varme i året. Hva sparer eieren på å gå fra panelovner til en varmepumpe med varmefaktor 3, når strømmen koster 1,42 kr per kWh?", svar: "Panelovner: 12 000 kWh strøm. Varmepumpe: 12 000 : 3 = 4000 kWh.\nSpart: 8000 kWh. 8000 · 1,42 = 11 360 kr i året." },
    { grad: 4, sp: "En selger sier: «Denne ovnen gir 100 prosent av strømmen tilbake som varme. Mer effektiv blir den ikke!» Er det sant? Hva ville du svart?", svar: "Det er sant, men det gjelder alle panelovner, også den billigste. All strømmen ender som varme uansett. En varmepumpe gir tre ganger så mye varme for samme strøm fordi den flytter varme utenfra. Så «mer effektiv blir den ikke» er galt når målet er et varmt rom.\nSpørsmål til selgeren: Har den god termostat og tidsstyring? Det er der ovner er forskjellige." },
    { grad: 5, sp: "Lag en energiplan for et bygg du kjenner (hjemmet, idrettshallen, en butikk). Foreslå ett tiltak på hvert av de fire trinnene, begrunn rekkefølgen, og pek på ett tiltak som er dårlig bærekraft selv om det sparer strøm.", svar: "Eksempel (idrettshall):\n1. Tette portene, som står og gliper. Senke til 16 °C utenom kamper.\n2. Varmegjenvinner på ventilasjonen og på dusjvannet, som går rett i sluket ved 35 °C.\n3. LED i taket og sparedusjer.\n4. Bevegelsessensor i garderobene, tidsstyring knyttet til bookingen.\nRekkefølgen gir mindre behov før vi kjøper utstyr, så utstyret kan være mindre.\nDårlig bærekraft: å bytte ut panelovner som er to år gamle og virker, bare fordi nye har app. Det sparer lite og gir avfall og produksjon.\nEt godt svar bruker *behov* før *utstyr* og tenker på folk også, for eksempel at 16 °C er kaldt for dem som sitter på tribunen." }
  ] },

  { navn: "Test deg selv", km: "KM13898 KM13904", inn: [
    `### Stauren til Sanna

Låven er tettet og isolert. Da dukker neste problem opp, og det kommer *av* at de gjorde jobben godt. Et tett rom med mange mennesker blir fort dårlig å være i.

Hver person puster ut karbondioksid og vanndamp og avgir omtrent 100 watt varme i ro. Folkehelseinstituttet anbefaler at inneluft har under 1000 ppm CO₂ (milliontedeler). Ute er det omtrent 430. Høyere tall er ikke giftig, men et tegn på at lufta er brukt: Folk blir trøtte, får vondt i hodet, og smitte sprer seg lettere.

Byggteknisk forskrift krever minst **26 m³ frisk luft i timen per person**.`,
    { f: luft(), t: "Regnskapet for lufta i låven." },
    { eks: "Skolen har en vifte som flytter 6240 m³ i timen. Hvor mange får nok luft?", los: ["$6240:26=240$ personer.", "Det er lavere enn dørene, suppa og bussene. Nå er det lufta som bestemmer."], navn: "Tallet på døra: lufta" },
    { f: staurer(5), t: "Sanna skriver «240 gjester». Emil ser på bussene sine og regner på nytt." },
    `Finnes det en større vifte? Ja, en på 7000 m³ i timen kan leies. Den gir $7000:26=269$ personer. Men den bruker mer strøm, og all luft som blåses inn, må varmes. Sanna skriver 269 i parentes og en beskjed til Yusuf: «Holder strømmen?»

### Folk er ovner

240 gjester avgir til sammen 24 kilowatt. Blir det for varmt?`,
    { eks: "Hvor mye varme trengs for å varme opp friskluften til én person fra 1 til 18 °C, og hvor mye av det gir personen selv?", los: ["Luft: $26\\cdot0{,}33\\cdot17\\approx146$ W.", "Personen gir 100 W. Da mangler $146-100=46$ W per gjest.", "Regnestykket er litt snilt: En del av de 100 wattene går med til å fordampe fuktighet fra hud og pust, og den varmen går rett ut med lufta.", "Med vinterluft utenfra er det altså ikke for varmt. Det er for kaldt, og ovnene må stå på hele kvelden."], navn: "Varmen fra en gjest" },
    `Hver person puster og svetter også ut omtrent 50 gram vann i timen. For 240 personer blir det 12 liter i timen, over en full bøtte. Uten ventilasjon ville det ha rent nedover veggene, og Tirils nye isolasjon hadde vært våt før midnatt. Ventilasjonen fjerner altså tre ting på én gang: CO₂, fukt og lukten av 240 ullgensere.

### Er 26 nok?

Hun nøyer seg ikke med regelen. Hun kontrollerer den, slik hun har lært å måle to ganger før hun kapper.`,
    { eks: "En person puster ut omtrent 18 liter CO₂ i timen. Hvor høyt blir nivået når hver får 26 m³ frisk luft med 430 ppm?", los: ["18 liter fordelt på 26 m³ (26 000 liter): $\\dfrac{18}{26\\,000}\\approx0{,}00069$, altså 690 milliontedeler.", "Lufta ute har 430 fra før: $430+690=1120$ ppm.", "Det er litt over anbefalingen på 1000. Danser folk, puster de mer, og tallet blir høyere.", "Konklusjon: 26 er et minimum, ikke et mål. Sanna foreslår å åpne låveporten på gløtt i pausen, og Ivar setter opp en CO₂-måler ved scenen."], navn: "Å kontrollere en regel" },
    `En vifte kan stoppe uten at noen hører det når et band spiller. Stiger tallet mot 1500, skal vakta ved scenen vite hva hen gjør: Åpne portene, ta pause, finn Yusuf. Et tall uten en plan er bare pynt. Det gjelder alle målere på alle arbeidsplasser: temperaturen i kjølerommet og trykket på kjelen.

### Hvilket tiltak først?

Slik kan et helt svar på en vurderingsoppgave se ut.`,
    { eks: "Et sykehjem fra 1985 bruker for mye strøm. Vaktmesteren foreslår solceller på taket. Vurder forslaget.", navn: "Mønstersvar: rekkefølge", los: ["**Hva vet vi?** Omtrent 60 prosent av strømmen i norske boliger går til romvarme. Et sykehjem har i tillegg mye varmtvann og ventilasjon døgnet rundt.", "**Hva gjør solceller?** De gir mest strøm om sommeren, når behovet for varme er minst.", "**Hva bør komme først?** Etterisolere loftet og tette rundt vinduene (trinn 1). Varmegjenvinner i ventilasjonen (trinn 2). Den er særlig lønnsom her, for viftene kan aldri slås av.", "**Folk:** Beboerne sitter mye stille og fryser lett. Å senke temperaturen er ikke et alternativ. Tiltak som fjerner trekk, gir både lavere regning og bedre hverdag.", "**Konklusjon:** Solceller er et godt tiltak, men som nummer tre eller fire. Skal taket likevel tekkes om, kan det lønne seg å gjøre begge deler samtidig."] },
    `Legg merke til at svaret ikke sier «nei». Det sier *når*.

### Blandede oppgaver`,
    { regel: "- Er det en flate? Bruk $P=U\\cdot A\\cdot\\Delta T$.\n- Er det luft som byttes? Kubikkmeter ganger 0,33 ganger grader.\n- Er det en maskin? Finn nyttig og tilført.\n- Er det flere tiltak? Minsk, gjenvinn, bytt, styr.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "På hvilken side av isolasjonen skal dampsperra ligge?", svar: "På den varme siden, altså mot rommet." },
    { grad: 2, sp: "Et klasserom får 780 m³ frisk luft i timen. Hvor mange personer kan være der etter regelen om 26 m³ per person?", svar: "780 : 26 = 30 personer." },
    { grad: 3, sp: "En vegg på 80 m² har U-verdi 0,9. Etter isolering er den 0,2. Hvor mye mindre er varmetapet når det er 25 graders forskjell?", svar: "Før: 0,9 · 80 · 25 = 1800 W. Etter: 0,2 · 80 · 25 = 400 W. Forskjell: 1400 W." },
    { grad: 3, sp: "Hvor mye varme gir 240 personer fra seg til sammen? Sammenlign med panelovner på 1000 W.", svar: "240 · 100 = 24 000 W = 24 kW. Det er som 24 panelovner på full styrke." },
    { grad: 4, sp: "En bakerovn, et kjølerom og en gulvvask er i samme bakeri. Finn en måte å bruke varme på som i dag går til spille, og forklar hvilke energioverganger som skjer.", svar: "Kjølerommet flytter varme fra maten til lufta på baksiden av anlegget. Ovnen gir mye varme gjennom avtrekket. Begge kan varme opp vann til gulvvasken i en varmeveksler.\nOverganger: elektrisk energi → varme i ovnen → varme i avtrekkslufta → varme i vannet. For kjølerommet: elektrisk energi driver kompressoren, som flytter varme fra kaldt til varmt.\nTiltaket er gjenvinning, trinn 2. Det gir ingenting å spare på varmtvann hvis kranen står og renner, så trinn 1 kommer først." },
    { grad: 5, sp: "«Nye bygg er så godt isolert at vi bør rive de gamle og bygge nytt.» Drøft påstanden. Bruk både energi i drift og livsløpet fra kapittel 3.", svar: "For: Nye bygg bruker mye mindre energi til varme hvert år. Mange gamle bygg har også fukt, dårlig luft og kan være vanskelige for rullestolbrukere.\nMot: Betong, stål og glass i et nytt bygg gir store utslipp *før* noen har flyttet inn. Riving gir avfall. Det kan ta flere tiår før besparelsen i drift har tatt igjen det, særlig når strømmen kommer fra vannkraft.\nMellomting: Behold bæringen, isoler loft og vegger, bytt tekniske anlegg.\nAndre verdier: historie, arbeidsplasser for håndverkere, kostnad.\nStandpunkt: som hovedregel rehabilitere, og rive når bygget er farlig eller ikke kan brukes til noe. Begrunnelsen teller mer enn standpunktet." }
  ] }
  ],
  sam: [
    "Varme går fra varmt til kaldt: ved ledning, strømning og stråling. Isolasjon er luft som holdes i ro.",
    "Varmetap gjennom en flate er U-verdi ganger areal ganger forskjell i temperatur.",
    "Dampsperra ligger på den varme siden. Fuktig luft som blir kald, gir vann.",
    "Energi blir aldri borte, men blir mindre brukbar. Virkningsgrad er nyttig energi delt på tilført.",
    "En varmepumpe flytter varme og gir gjerne tre ganger så mye varme som strømmen den bruker.",
    "Rekkefølgen er: minsk behovet, ta vare på varmen, effektivt utstyr, styring."
  ],
  samf: kortvarme()
}
]];
}
