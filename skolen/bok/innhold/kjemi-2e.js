/* Kjemi 2, kapittel 5: Den sure delen. Svake syrer, buffere og titrerkurver. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande } = BOKER["kjemi-2"].v;
const lg = Math.log10;
const tarn = () => { const r = terning(3); return fig(640, 330, R(0, 0, 640, 330, "#eef1f3", 6, 0) + seri(3, t => { const x = 60 + t * 118; return `<g>` + R(x, 26, 88, 236, "#c9c6c2", 2, 2.4) + seri(6, i => strek(`M${x + 2} ${60 + i * 33}h84` + (i % 2 ? `M${x + 30} ${60 + i * 33}v33` : `M${x + 60} ${60 + i * 33}v33`), "#a29e99", 1.3)) + R(x + 14, 40, 60, 210, ["#e0a35e", "#ecc797", "#f6e6cd"][t], 0, 1.6) + seri(44, () => { const a = x + 20 + r() * 48, b = 62 + r() * 180; return P(`M${a} ${b}l${4 + r() * 6} ${-3 - r() * 4}l${3 + r() * 4} ${5 + r() * 4}l${-6 - r() * 4} ${3 + r() * 3}Z`, "#f4f2ef", 1, "#8f8b86"); }) + seri(5, i => strek(`M${x + 22 + i * 11} 44v11`, BLA, 2.4)) + `</g>`; })
  + strek("M20 236H60M148 60H178M266 236H296M384 60H410", "#b5712e", 9) + pil(14, 236, 58, 236, "#7a3d10", 3.4) + TX(8, 196, "brun\ngass", { s: 18, a: "start", f: "#7a3d10", halo: "" }) + strek("M104 262V292H470", "#6f93ab", 8) + strek("M222 262V292M340 262V292", "#6f93ab", 8) + pil(420, 292, 484, 292, BLA, 3.4)
  + P("M488 210H626V312H488Z", "#c9c6c2", 2.4) + R(500, 222, 114, 80, "#d6e6ee", 0, 1.8) + P("M502 300Q506 268 530 274T568 262T612 300Z", "#d9cfb8", 2) + seri(16, i => C(516 + (i * 29) % 90, 230 + (i * 17) % 40, 3 + i % 3, "#fff", 1.3)) + TX(557, 196, "kalkstein i syre", { s: 18 }) + TX(222, 18, "vann drypper ned, gassen går motsatt vei", { s: 18 }) + TX(424, 326, "salpetersyre", { s: 18, f: BLA }), "Tre tårn av granitt fylt med kvartsbiter. Brun gass går gjennom dem etter tur og blir lysere, mens vann drypper ned. Syren renner ut nederst til et kar med kalkstein, der det bruser", 640); };
const prot = () => { const b = (x, sterk, t) => R(x, 30, 290, 178, "#eaf3f8", 8, 2.4) + TX(x + 145, 20, t, { s: 19 }) + seri(12, i => { const X = x + 46 + (i % 3) * 97, Y = 56 + Math.floor(i / 3) * 42; return sterk || i === 7 ? C(X - 17, Y, 13, "#a9cfe0", 2) + TX(X - 17, Y + 6, "A⁻", { s: 15, f: MORK }) + R(X - 1, Y - 13, 41, 27, "#f0a59a", 12, 2) + TX(X + 19.5, Y + 5.5, "H₃O⁺", { s: 14.5, f: MORK }) : C(X - 6, Y, 14, "#a9cfe0", 2) + C(X + 11, Y - 8, 8.5, "#fff", 2) + TX(X - 6, Y + 6, "A", { s: 15, f: MORK }) + TX(X + 11, Y - 3.4, "H", { s: 12, f: MORK }); }); return fig(640, 214, b(4, 1, "sterk syre") + b(342, 0, "svak syre"), "To bokser med tolv syremolekyler. I den sterke syren er alle delt i A minus og oksonium. I den svake er bare ett av tolv delt", 640); };
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 5 DEN SURE DELEN ==================== */
{ navn: "Den sure delen", f: tarn(),
  laer: ["regne ut pH i svake syrer og baser, og vite når forenklingen holder", "forutsi om et salt gir sur, basisk eller nøytral løsning", "forklare hvordan en buffer virker, og regne ut pH i den", "lage en buffer med en bestemt pH", "tegne og lese titrerkurver, og velge riktig indikator"],
  inn: [
    `Den brune gassen fra ovnene ble ledet gjennom en rekke tårn av granitt, fylt med knust kvarts. Bare stein tålte det som skulle skje der. Vann rislet nedover, gassen gikk oppover, og nederst rant det ut salpetersyre. Så ble syren pumpet til kar med kalkstein. Det bruste kraftig, og igjen sto en løsning av kalsiumnitrat.

Salpetersyre er en sterk syre. Alt i den er enkelt: Hvert molekyl gir fra seg protonet sitt. Nesten alle andre syrer du møter, er svake. De holder igjen, og det er de som styrer pH i blod, jord, melk og hav.`,
    { eks: "Hvor mye salpetersyre, kalkstein og karbondioksid hører til én tønne? Den inneholder 1000 mol nitrogen.", navn: "Syreregnskapet for tønna", los: ["**Likningen:** CaCO₃ + 2 HNO₃ → Ca(NO₃)₂ + CO₂ + H₂O", "**Syre:** 1000 mol · 63,0 g/mol = 63 kg HNO₃.", "**Kalkstein:** Halvparten så mange mol: 500 mol · 100,1 g/mol = 50 kg.", "**Gass:** 500 mol · 44,0 g/mol = 22 kg CO₂.", "**Legg merke til det siste.** Også den gamle metoden slapp ut karbondioksid, men det kom fra steinen og ikke fra strømmen."] }
  ],
  del: [
  { navn: "Syrer som holder igjen", ferd: ["kj2-svaksyre"], km: "KM6213 KM6239", antall: [1, 1, 1, 1, 1], inn: [
    `Lag to løsninger med 0,10 mol syre per liter, én av saltsyre og én av etansyre. Den første har pH 1,0. Den andre har 2,9. Det er like mange syremolekyler i begge, men i etansyren har bare ett av åtti gitt fra seg protonet sitt.`,
    { f: prot(), t: "Like mye syre i begge. Forskjellen er hvor mange som er delt. (Tegningen viser ett av tolv. I virkeligheten er det ett av åtti.)" },
    `Protolysen av en svak syre er en likevekt, og da har du allerede verktøyet. Sett opp massevirkningsloven, og la vannet være ute, for det er løsemiddelet:

$$\\text{HA} + \\text{H}_2\\text{O} \\,\\text{⇌}\\, \\text{A}^- + \\text{H}_3\\text{O}^+$$ $$K_a = \\dfrac{[\\text{A}^-] \\cdot [\\text{H}_3\\text{O}^+]}{[\\text{HA}]}$$

Konstanten heter **syrekonstanten**. Den er en likevektskonstant som alle andre og endrer seg bare med temperaturen. Om du har mye eller lite syre, i eddik eller i sylteagurk, er tallet likt. Tallene er små og tungvinte, så vi bruker ofte pKₐ = −lg Kₐ. Den virker som pH: **Lav pKₐ betyr sterk syre.**`,
    { tab: [["Syre", "Formel", "Kₐ", "pKₐ"], ["flussyre", "HF", "6,8 · 10⁻⁴", "3,17"], ["metansyre", "HCOOH", "1,8 · 10⁻⁴", "3,75"], ["etansyre", "CH₃COOH", "1,7 · 10⁻⁵", "4,76"], ["ammonium", "NH₄⁺", "5,6 · 10⁻¹⁰", "9,25"]], t: "Verdier ved 25 °C. Maursyre er et gammelt navn på metansyre." },
    `### pH i en svak syre

Vi bruker de tre radene fra kapittel 3. Kall konsentrasjonen av H₃O⁺ for *x*. Da er det også *x* av A⁻ og c − *x* av HA. Når *x* er liten sammenlignet med c, kan vi skrive c i stedet for c − *x*:

$$K_a = \\dfrac{x^2}{c} \\Rightarrow x = \\sqrt{K_a \\cdot c}$$`,
    { regel: `1. Regn ut $x = \\sqrt{K_a \\cdot c}$.
2. **Kontroller:** Er *x* mindre enn 5 % av c, holder forenklingen.
3. Hvis ikke, løs $x^2 + K_a x - K_a c = 0$ med abc-formelen.
4. pH = −lg *x*. For en base finner du pOH først: pH = 14,00 − pOH.`, navn: "pH i svak syre eller base" },
    { eks: "Finn pH i metansyre med konsentrasjon:\n\na) 0,10 mol/L\n\nb) 0,0010 mol/L", navn: "Når forenklingen ryker", los: ["**a)** $x = \\sqrt{1{,}8 \\cdot 10^{-4} \\cdot 0{,}10} = 4{,}2 \\cdot 10^{-3}$. Kontroll: 4,2 % av 0,10. Det holder. pH = 2,37.", "**b)** $x = \\sqrt{1{,}8 \\cdot 10^{-4} \\cdot 0{,}0010} = 4{,}2 \\cdot 10^{-4}$. Kontroll: 42 % av 0,0010. Det holder *ikke*.", "**abc-formelen:** $x^2 + 1{,}8 \\cdot 10^{-4}x - 1{,}8 \\cdot 10^{-7} = 0$ gir\n\n$$x = \\dfrac{-1{,}8 \\cdot 10^{-4} + 8{,}67 \\cdot 10^{-4}}{2}$$ $$= 3{,}4 \\cdot 10^{-4}$$", "**b)** pH = 3,46. Forenklingen ville gitt 3,37.", "**Vurdering:** Jo tynnere løsning, desto større *andel* av syren er protolysert. I a er det 4 %, i b 34 %. Den er like svak, men får mer plass."] },
    `Andelen som er protolysert, heter **protolysegraden**. At den øker når løsningen blir tynnere, er Le Chatelier i arbeid: Mer vann gir plass til flere partikler, og likevekten går mot siden med flest av dem. Det betyr ikke at løsningen blir surere. Det er færre molekyler per liter, og pH stiger likevel.

### Hvorfor er noen syrer sterkere enn andre?

En syre er sterk når den har det *godt uten protonet*. Ta etansyre og bytt ett H-atom i CH₃ med klor. Klor er elektronegativt og trekker elektroner til seg gjennom molekylet. Da fordeles den negative ladningen på A⁻ over et større område, ionet blir mer stabilt, og pKₐ faller fra 4,76 til 2,9. $K_a$ er altså rundt 80 ganger så stor for kloretansyre. Samme tankegang forklarer hvorfor etansyre er en syre, mens etanol nesten ikke er det: I etanation deler to oksygenatomer på ladningen. I etanol måtte ett bære den alene.

### Den andre halvdelen av paret

Når syren har gitt fra seg protonet, er resten en base. De to er et **korresponderende par**, slik du lærte i Kjemi 1. Er syren svak, er basen litt villig til å ta det tilbake. De to konstantene henger sammen gjennom vannets ioneprodukt:

$$K_a \\cdot K_b = K_w = 1{,}0 \\cdot 10^{-14}$$

Det forklarer hvorfor **salter** kan være sure eller basiske. Del saltet i ioner, og spør hvert av dem: Er du en syre eller en base? Ioner fra sterke syrer og baser (Na⁺, K⁺, Ca²⁺, Cl⁻, NO₃⁻) gjør ingenting. CO₃²⁻ og CH₃COO⁻ er baser. NH₄⁺ er en syre.`,
    { eks: "Hva er pH i 0,10 mol/L ammoniumnitrat? Og i 0,10 mol/L kalsiumnitrat, det som lå i tønna?", navn: "To slags gjødsel", los: ["**Ammoniumnitrat:** NO₃⁻ gjør ingenting. NH₄⁺ er en syre med Kₐ = 5,6 · 10⁻¹⁰.", "$x = \\sqrt{5{,}6 \\cdot 10^{-10} \\cdot 0{,}10} = 7{,}5 \\cdot 10^{-6}$. pH = 5,13.", "**Kalsiumnitrat:** Verken Ca²⁺ eller NO₃⁻ reagerer merkbart med vann. pH er omtrent 7.", "**Vurdering:** Kalksalpeter ble reklamert for som gjødsel som ikke gjorde jorda sur, og det stemmer. Gjødsel med ammonium gjør jorda surere, mest fordi bakterier oksiderer NH₄⁺ til NO₃⁻ og H⁺."] },
    { feil: "En svak syre har høyere pH enn en sterk, så eddik er ikke surt.", rett: "Bare når konsentrasjonen er den samme. 1,0 mol/L etansyre har pH 2,4. Saltsyre på 0,0010 mol/L har pH 3,0, og er altså *mindre* sur, selv om syren er sterk. Styrke og konsentrasjon er to ting." }
  ], oppg: [
    { grad: 1, sp: "Skriv likningen for protolysen, og uttrykket for Kₐ.\na) HNO₂\nb) HCO₃⁻", svar: "a) HNO₂ + H₂O ⇌ NO₂⁻ + H₃O⁺. Kₐ = [NO₂⁻][H₃O⁺] : [HNO₂]. b) HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺. Kₐ = [CO₃²⁻][H₃O⁺] : [HCO₃⁻]." },
    { grad: 2, sp: "Sur, basisk eller nøytral løsning? Skriv hvilket ion som avgjør det.\na) KNO₃\nb) Na₂CO₃\nc) NH₄Cl\nd) CH₃COOK", svar: "a) Nøytral, ingen av ionene reagerer. b) Basisk, CO₃²⁻ er base. c) Sur, NH₄⁺ er syre. d) Basisk, CH₃COO⁻ er base." },
    { grad: 3, sp: "Regn ut pH i 0,10 mol/L ammoniakk. $K_b$ = 1,8 · 10⁻⁵. Kontroller forenklingen.", svar: "[OH⁻] = √(1,8 · 10⁻⁵ · 0,10) = 1,3 · 10⁻³ mol/L, som er 1,3 % av 0,10. pOH = 2,87 og pH = 11,13." },
    { grad: 3, sp: "En syre på 0,050 mol/L har pH 3,02. Finn Kₐ og pKₐ. Hvilken syre i tabellen kan det være?", svar: "[H₃O⁺] = 10 opphøyd i −3,02 = 9,5 · 10⁻⁴. Kₐ = (9,5 · 10⁻⁴)² : (0,050 − 0,00095) = 1,9 · 10⁻⁵. pKₐ = 4,73. Det passer best med etansyre (4,76)." },
    { grad: 4, sp: "HF er en svak syre, men etser glass og er mye farligere på huden enn saltsyre med samme konsentrasjon.\na) Hva betyr *svak* her?\nb) Hvorfor forteller ikke ordet noe om faren?\nc) Foreslå en grunn til at hele molekyler kan være verre enn ioner for huden.", svar: "a) At bare en liten del av molekylene er protolysert i vann. b) Fare handler om hva stoffet gjør med levende vev, ikke om K. Fluorid binder kalsium i kroppen. c) Et nøytralt molekyl kommer lettere gjennom cellemembraner, som består av fettstoffer, enn et ion gjør. Syren trekker derfor dypt inn før den gjør skade." },
    { grad: 5, sp: "Bønder advares mot å spre kalk og husdyrgjødsel samtidig, for da «forsvinner nitrogenet». Kalk øker pH. pKₐ for NH₄⁺ er 9,25.\na) Hvor stor del av NH₄⁺/NH₃ er NH₃ ved pH 7, og ved pH 9,25?\nb) Bruk svaret til å forklare rådet.\nc) Når på døgnet, og i hvilket vær, ville du spredd gjødselen? Begrunn med kjemi.", svar: "a) Ved pH 7 er [NH₃] : [NH₄⁺] = $10^{7-9{,}25}$ = 0,0056, altså 0,6 %. Ved 9,25 er det halvparten. b) NH₃ er en gass og kan fordampe fra jorda. NH₄⁺ er et ion og blir værende. Høyere pH gir mye mer NH₃. c) Når det er kjølig, stille og fuktig, gjerne rett før litt regn. Gasser løser seg bedre i kaldt vann, vind fører NH₃ bort, og regnet vasker gjødselen ned i jorda." }
  ] },
  { navn: "Løsninger som ikke lar seg rokke", ferd: ["kj2-buffer"], km: "KM6213", antall: [1, 1, 1, 1, 1], inn: [
    `Drypp en dråpe saltsyre i et glass rent vann, og pH faller med flere enheter. Drypp den i melk, og nesten ingenting skjer. Melk, jord, sjøvann og blod har noe vann ikke har: et lager av både syre og base som venter på arbeid. Slike løsninger heter **buffere**.`,
    { f: F.bilde("buffer", { navn: true, anim: false }), t: "En buffer inneholder mye av en svak syre og mye av den korresponderende basen." },
    `Kommer det H₃O⁺ utenfra, tar basen imot. Kommer det OH⁻, gir syren fra seg protoner. Begge deler ender med litt mer av den ene og litt mindre av den andre, og ikke med fri H₃O⁺ eller OH⁻.

Er den svake syren og basen *hver for seg* nok? Nei. Bare etansyre tåler OH⁻, men nesten ikke mer syre. Det må være brukbare mengder av begge.

### Bufferlikningen

Ta uttrykket for Kₐ, løs det for [H₃O⁺], og ta −lg på begge sider. Da står det:`,
    { regel: `$$\\text{pH} = \\text{p}K_a + \\lg \\dfrac{[\\text{base}]}{[\\text{syre}]}$$

- Like mye av begge gir pH = pKₐ.
- Ti ganger så mye base gir pH = pKₐ + 1.
- Bufferen virker i området pKₐ ± 1.
- I brøken kan du bruke stoffmengder, for volumet er det samme.`, navn: "Bufferlikningen" },
    { f: diagram({ x: [0, 100, 20], y: [0, 8, 2], xn: "mmol HCl tilsatt til 1 L", yn: "pH", b: 600, h: 310, serier: [{ p: [[0, 7], [.1, 4], [.3, 3.52], [1, 3], [2, 2.7], ...pk(4, 100, 4, v => -lg(v / 1000))], glatt: false, f: BLA, navn: "rent vann", sted: [99, 1.55], a: "end" }, { p: pk(0, 100, 2, v => { const Ka = 10 ** -4.76; let a = 0, b = 7; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, h = 10 ** -m; if (.1 + h - v / 1000 - .2 * Ka / (Ka + h) > 0) a = m; else b = m; } return a; }), glatt: false, f: ROD, navn: "0,10 mol/L etanat og 0,10 mol/L etansyre", sted: [18, 5.25], a: "start" }], alt: "pH i rent vann faller straks til under 3 og videre til 1. pH i bufferen synker sakte fra 4,76 til 3,8 ved 80 millimol, og så stadig brattere til 2,7 ved 100 millimol" }), t: "Bufferen holder til nesten all basen er brukt opp. Så gir den etter på en gang." },
    { eks: "En buffer inneholder 0,30 mol NH₄⁺ og 0,20 mol NH₃. pKₐ = 9,25.\n\na) Finn pH.\n\nb) Det tilsettes 0,050 mol NaOH. Finn ny pH.", navn: "Først reaksjonen, så likningen", los: ["**a)** Basen er NH₃. $\\text{pH} = 9{,}25 + \\lg \\dfrac{0{,}20}{0{,}30} = 9{,}25 - 0{,}18 = 9{,}07$.", "**b) Først** reagerer alt OH⁻ med syren: NH₄⁺ + OH⁻ → NH₃ + H₂O. Da er det 0,30 − 0,050 = 0,25 mol NH₄⁺ og 0,20 + 0,050 = 0,25 mol NH₃.", "**Så** likningen: $\\text{pH} = 9{,}25 + \\lg 1 = 9{,}25$.", "**Vurdering:** pH steg med 0,18. I en liter rent vann ville den samme mengden gitt pH 12,7."] },
    `Hvor mye syre eller base en buffer tåler, heter **bufferkapasiteten**. Den avhenger av hvor *mye* det er av paret, ikke av pH. Fortynner du en buffer med like mye vann, blir forholdet mellom base og syre det samme, og pH også. Men kapasiteten er halvert per liter, for det er halvparten så mange molekyler til å ta støyten.

### Å lage en buffer

1. **Velg paret** med pKₐ nærmest den pH-en du vil ha.
2. **Finn forholdet** av bufferlikningen.
3. **Bland** syren med saltet, eller ta bare syren og gjør om en del av den med NaOH.
4. **Kontroller** med pH-meter, og juster til slutt.`,
    { eks: "Du skal lage 1,00 L buffer med pH 5,00 av 0,100 mol etansyre og fast NaOH. Hvor mye NaOH trengs?", navn: "Buffer på bestilling", los: ["**Forholdet:** $5{,}00 = 4{,}76 + \\lg \\dfrac{b}{s}$, så $\\dfrac{b}{s} = 10^{0{,}24} = 1{,}74$.", "**Til sammen** er det 0,100 mol: $1{,}74s + s = 0{,}100$, så $s = 0{,}0365$ og $b = 0{,}0635$ mol.", "**NaOH:** All basen er laget av NaOH, altså 0,0635 mol · 40,00 g/mol = 2,54 g.", "**Vurdering:** 5,00 er innenfor 4,76 ± 1. Det skal være mer base enn syre, for pH er høyere enn pKₐ. Det stemmer."] },
    `### Blodet

I blodet er CO₂ syren og HCO₃⁻ basen. For dette paret er pKₐ omtrent 6,1 ved 37 °C. Vanlig pH er 7,4, altså *utenfor* pKₐ ± 1. Det burde vært en dårlig buffer. Forholdet er 20 til 1:

$$\\text{pH} = 6{,}1 + \\lg \\dfrac{24}{1{,}2} = 7{,}4$$

Tallene er i mmol/L. Kroppen klarer det likevel, fordi beholderen er åpen. Kommer det syre i blodet, blir HCO₃⁻ til CO₂, og den puster du ut. Lungene styrer syren, og nyrene styrer basen. Hyperventilerer du, forsvinner for mye CO₂, og pH stiger. Det er derfor det prikker i fingrene.

Når du spurter, går det omvendt. Musklene lager CO₂ og syre raskere enn blodet kan frakte det bort, pH synker litt, og hjernen svarer med å la deg puste fortere. Du trenger ikke å tenke på det. At du blir andpusten, *er* reguleringen: Lungene lufter ut syren.

### Havet

Sjøvann holder pH med blant annet HCO₃⁻ og CO₃²⁻. Når havet tar opp mer CO₂, synker pH. Fra omtrent 8,2 før industrien til 8,1 i dag høres lite ut, men skalaen er logaritmisk: $10^{-8{,}1} : 10^{-8{,}2} = 1{,}26$. Det er 26 % mer H₃O⁺. Det går også ut over CO₃²⁻, som skjell og koraller bygger av.`,
    { feil: "En buffer holder pH på 7.", rett: "En buffer holder pH nær pKₐ til sitt eget par. Etansyre/etanat holder den på 4,8, og ammonium/ammoniakk på 9,3. Ingen av dem har noe med 7 å gjøre." }
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse blandingene er en buffer?\na) HCl og NaCl\nb) HCOOH og HCOONa\nc) NH₃ og NH₄NO₃\nd) NaOH og H₂O", svar: "b og c. I a er syren sterk, og Cl⁻ er ingen base. d har ikke noe syre-base-par som er svakt." },
    { grad: 2, sp: "Hvilket par velger du til en buffer med pH 7,4, 3,9 og 10,0? Bruk pKₐ: melkesyre 3,86, etansyre 4,76, H₂PO₄⁻ 7,21, NH₄⁺ 9,25, HCO₃⁻ 10,33.", svar: "7,4: H₂PO₄⁻/HPO₄²⁻. 3,9: melkesyre/laktat. 10,0: HCO₃⁻/CO₃²⁻ (0,33 unna) er bedre enn NH₄⁺/NH₃ (0,75 unna)." },
    { grad: 3, sp: "50,0 mL 0,20 mol/L etansyre blandes med 10,0 mL 0,20 mol/L NaOH. Finn pH.", svar: "10,0 mmol syre og 2,0 mmol OH⁻. Etter reaksjonen: 8,0 mmol syre og 2,0 mmol etanat. pH = 4,76 + lg(2,0 : 8,0) = 4,16." },
    { grad: 3, sp: "I en blodprøve er [HCO₃⁻] = 18 mmol/L og [CO₂] = 1,2 mmol/L. Regn ut pH. Er blodet surere eller mer basisk enn normalt?", svar: "pH = 6,1 + lg(18 : 1,2) = 6,1 + 1,18 = 7,28. Surere enn normalt (7,4)." },
    { grad: 4, sp: "To buffere har begge pH 4,76. A har 0,010 mol/L av hver komponent, B har 1,0 mol/L.\na) Hva skjer med pH når 5,0 mmol HCl tilsettes 1,0 L av hver?\nb) Hvilken er best i et akvarium, og hvilken på et laboratorium?", svar: "a) A: base 5,0 og syre 15 mmol: pH = 4,76 + lg(5 : 15) = 4,28. B: 995 og 1005 mmol: pH = 4,756, altså uendret. b) På laboratoriet B, for den tåler mest. I et akvarium ville så mye salt og syre drept fiskene. Der må bufferen være svak og ha riktig pH, og den er laget av HCO₃⁻." },
    { grad: 5, sp: "En syklist sier: «Jeg drikker basisk vann med pH 9 for å gjøre blodet mindre surt.»\na) Hva møter vannet først? Magesaft har pH rundt 2.\nb) En halv liter vann med pH 9,0 inneholder hvor mye OH⁻?\nc) Hva skjer med pH i blodet om alt likevel kom dit (5 L blod, 24 mmol/L HCO₃⁻)?\nd) Skriv et svar til syklisten.", svar: "a) Saltsyre i magen, som nøytraliserer det. b) [OH⁻] = 10⁻⁵ mol/L, så 5 · 10⁻⁶ mol = 0,005 mmol. c) Blodet har 120 mmol HCO₃⁻ og kan ta imot tusenvis av ganger mer. pH ville ikke endret seg målbart. d) For eksempel: Vannet nøytraliseres i magen, mengden er uansett svært liten, og lungene og nyrene holder pH i blodet innenfor 7,35–7,45. Drikk vann fordi du er tørst." }
  ] },
  { navn: "Kurven som røper syren", ferd: ["kj2-titrerkurver"], km: "KM6213 KM6221", antall: [1, 1, 1, 1, 1], inn: [
    `En titrering med indikator gir ett tall: volumet da fargen skiftet. Måler du pH hele veien, får du en kurve, og den forteller tre ting til. Du ser om syren er sterk eller svak, hva pKₐ er, og om det er mer enn ett proton å hente.

Vi følger 25,0 mL 0,100 mol/L etansyre mens vi tilsetter 0,100 mol/L NaOH. Kurven har fire områder, og hvert område har sin egen regnemåte.`,
    { f: F.titrerkurve({ stoff: "etansyre", c: .1, V: 25, ct: .1, til: 50, merk: ["halv", "ekvivalens"], indikator: "fenolftalein", sammen: ["saltsyre"] }), t: "Hel linje: etansyre. Stiplet: saltsyre med samme konsentrasjon. De trenger like mye base." },
    { tab: [["Hvor", "Hva er i kolben", "Regn med"], ["start, 0 mL", "bare svak syre", "$x = \\sqrt{K_a \\cdot c}$"], ["før ekvivalens", "syre og base: buffer", "bufferlikningen"], ["ekvivalens, 25,0 mL", "bare etanat, en svak base", "$x = \\sqrt{K_b \\cdot c}$"], ["etter", "overskudd av OH⁻", "[OH⁻] = n : V"]] },
    { eks: "Regn ut pH etter 0, 10,0, 12,5, 25,0 og 30,0 mL NaOH.", navn: "Fem punkter på kurven", los: ["**0 mL:** $x = \\sqrt{1{,}7 \\cdot 10^{-5} \\cdot 0{,}100} = 1{,}3 \\cdot 10^{-3}$. pH = 2,88.", "**10,0 mL:** 2,50 mmol syre var der fra start. 1,00 mmol OH⁻ gir 1,00 mmol etanat, og 1,50 mmol syre er igjen. $\\text{pH} = 4{,}76 + \\lg \\dfrac{1{,}00}{1{,}50} = 4{,}58$.", "**12,5 mL:** Halvveis. Like mye av begge. **pH = pKₐ = 4,76.**", "**25,0 mL:** Alt er etanat: 2,50 mmol i 50,0 mL, altså 0,0500 mol/L. $K_b = 5{,}9 \\cdot 10^{-10}$.\n\n$$[\\text{OH}^-] = \\sqrt{5{,}9 \\cdot 10^{-10} \\cdot 0{,}0500}$$ $$= 5{,}4 \\cdot 10^{-6}\\,\\text{mol/L}$$\n\npOH = 5,27 og pH = 8,73.", "**30,0 mL:** 0,50 mmol OH⁻ til overs i 55,0 mL: 9,1 · 10⁻³ mol/L. pOH = 2,04 og pH = 11,96.", "**Vurdering:** Punktene ligger på kurven i figuren. Den vanligste feilen er å glemme at volumet har økt."] },
    `### Hvorfor pH ikke er 7

I ekvivalenspunktet er stoffmengden base lik stoffmengden syre. Det betyr ikke at løsningen er nøytral. All etansyren er blitt til etanat, og etanat er en svak base. Derfor havner pH over 7. Titrerer du en svak base med en sterk syre, er det omvendt.`,
    { f: F.titrerkurve({ stoff: "ammoniakk", c: .1, V: 25, ct: .1, til: 50, merk: ["halv", "ekvivalens"], indikator: "metylrodt" }), t: "Ammoniakk og en sterk syre. I ekvivalenspunktet er det bare NH₄⁺ igjen, og pH er 5,3. Fabrikken laget ammoniumnitrat på denne måten, bare i tonn i stedet for milliliter." },
    `### Sprang som blir borte

Jo svakere syren er, desto høyere starter kurven, og desto kortere blir det bratte stykket. Titrerer du 0,1 mol/L ammonium (pKₐ 9,25) med NaOH, er det nesten ikke noe sprang i det hele tatt, og ingen indikator kan hjelpe deg. Da må du finne på noe annet, for eksempel å drive ut ammoniakken og titrere den for seg. Det er en vanlig metode for gjødsel, og du får prøve den i siste oppgave.

### Velge indikator

En indikator er selv en svak syre med ulik farge på de to formene. Den skifter farge i området rundt sin egen pKₐ. Den skal skifte der kurven er **bratt**, for da utgjør en dråpe for mye nesten ingenting.`,
    { tab: [["Indikator", "Skifter ved pH", "Passer til"], ["metyloransje", "3,1–4,4", "sterk mot sterk"], ["metylrødt", "4,4–6,2", "svak base"], ["bromtymolblått", "6,0–7,6", "sterk mot sterk"], ["fenolftalein", "8,2–10", "svak syre"]] },
    { eks: "Julie og Ravn fortynner 10,0 mL husholdningseddik til 100 mL. De titrerer 10,0 mL av dette med 0,100 mol/L NaOH og fenolftalein, og bruker 11,60, 11,70 og 11,65 mL. Hvor mange prosent etansyre er det i eddiken? På flaska står det 7 %.", navn: "Er det 7 %?", los: ["**Gjennomsnitt:** 11,65 mL, med standardavvik 0,05 mL.", "**Base:** 0,100 · 11,65 = 1,165 mmol. Like mye syre i prøven på 10,0 mL.", "**Fortynnet:** 1,165 mmol : 10,0 mL = 0,1165 mol/L. **Før fortynning:** ti ganger så mye, 1,165 mol/L.", "**Masse:** 1,165 mol/L · 60,05 g/mol = 70,0 g/L. En liter eddik veier omtrent 1 kg, så det er 7,0 %.", "**Hvor sikkert er det?** Byretten: 0,05 : 11,65 = 0,4 %. To pipetteringer og en målekolbe: til sammen omtrent 0,5 %. NaOH tar opp CO₂ fra lufta og kan være svakere enn det står. Da brukes det *mer* av den, og svaret blir for høyt."] },
    { gjor: `**På skolen med lærer.** Titrer eddik som i eksemplet, men med pH-meter i stedet for indikator.

1. Risikovurder: 0,1 mol/L NaOH er så tynn at den ikke er merket som etsende, men den irriterer øynene. Briller på, også når du fyller byretten. Søl skylles bort med mye vann.
2. Kalibrer pH-meteret i to buffere, pH 4 og pH 7 eller 10.
3. Les av pH for hver 1 mL, og for hver 0,1 mL når den begynner å stige fort.
4. Tegn kurven. Finn ekvivalenspunktet der den er brattest, og pKₐ halvveis dit.
5. Sammenlign pKₐ med 4,76. Er avviket innenfor det pH-meteret klarer?
6. Hvilke andre syrer kan være i eddiken? Ville du sett det på kurven?`, navn: "Tegn din egen kurve" },
    { feil: "Etansyre er svakere enn saltsyre, så den trenger mindre base.", rett: "Begge trenger like mye. Basen tar protonene ett for ett, og når de frie er borte, gir de hele molekylene fra seg flere. Styrken bestemmer *formen* på kurven. Mengden bestemmer hvor den er bratt." }
  ], oppg: [
    { grad: 1, sp: "Er pH i ekvivalenspunktet over, under eller lik 7?\na) metansyre og NaOH\nb) ammoniakk og HNO₃\nc) HNO₃ og KOH", svar: "a) Over. b) Under. c) Lik 7." },
    { grad: 2, sp: "En ukjent syre titreres med NaOH. Ekvivalenspunktet er ved 18,0 mL. Ved 9,0 mL er pH 3,86. Hvilken syre er det, og hvordan vet du det?", svar: "Halvveis er pH = pKₐ = 3,86. Det passer med melkesyre." },
    { grad: 3, sp: "20,0 mL 0,150 mol/L ammoniakk titreres med 0,100 mol/L HNO₃. Finn volumet og pH i ekvivalenspunktet. Kₐ(NH₄⁺) = 5,6 · 10⁻¹⁰.", svar: "n = 3,00 mmol, så V = 30,0 mL. Totalt 50,0 mL med 0,0600 mol/L NH₄⁺. x = √(5,6 · 10⁻¹⁰ · 0,0600) = 5,8 · 10⁻⁶. pH = 5,24." },
    { grad: 3, sp: "Kurven under er fosforsyre, 25 mL 0,10 mol/L, titrert med 0,10 mol/L NaOH.\na) Hvorfor har den to sprang?\nb) Hva er i kolben ved 37,5 mL, og hva er pH der?\nc) Hvor er det tredje protonet?", f: F.titrerkurve({ stoff: "fosforsyre", c: .1, V: 25, ct: .1, til: 80 }), svar: "a) Den avgir protonene ett om gangen, med pKₐ 2,16 og 7,21. b) Midt mellom de to ekvivalenspunktene: like mye H₂PO₄⁻ og HPO₄²⁻. pH = 7,21. c) pKₐ er 12,32, så syren er så svak at den bare avgir protonet i sterkt basisk løsning. Spranget drukner i overskuddet av NaOH." },
    { grad: 4, sp: "Ravn titrerer eddik med metyloransje i stedet for fenolftalein. Han får 5 mL der Julie får 11,65 mL.\na) Forklar med titrerkurven.\nb) Hvor mange prosent ville han skrevet?\nc) Er dette en tilfeldig eller systematisk feil? Blir den bedre av å gjøre det tre ganger?", svar: "a) Metyloransje skifter mellom 3,1 og 4,4, midt i det slake bufferområdet, lenge før ekvivalenspunktet. b) 5 : 11,65 · 7,0 = 3,0 %. c) Systematisk. Tre målinger gir omtrent samme gale svar (og et uklart fargeskifte hver gang)." },
    { grad: 5, sp: "Innholdet av nitrogen i en ammoniumgjødsel kan bestemmes med **tilbaketitrering**: 0,250 g gjødsel kokes med 50,0 mL 0,100 mol/L NaOH til all ammoniakken er drevet ut. Resten av NaOH titreres med 0,100 mol/L HCl, og det går med 15,2 mL.\na) Hvor mye NH₄⁺ var det?\nb) Hvor mange prosent nitrogen gir det?\nc) Hvilken gjødsel kan det være: NH₄NO₃, (NH₄)₂SO₄ eller NH₄Cl?\nd) Finn en feilkilde som gir for *lite* nitrogen.", svar: "a) 5,00 − 1,52 = 3,48 mmol. b) 3,48 mmol · 14,01 g/mol = 48,8 mg, som er 19,5 % av 250 mg. c) (NH₄)₂SO₄ har 28,02 : 132,1 = 21,2 %. NH₄Cl har 26,2 %. NH₄NO₃ har 17,5 % som ammonium. Ingen passer helt. Nærmest er ammoniumsulfat som er litt urent eller fuktig. d) At ikke all ammoniakken er kokt ut: Den som er igjen, tar også HCl, så det ser ut som mer NaOH er til overs." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6213", antall: 0, inn: [
    `Syre-base-oppgaver blir enkle når du vet *hva som er i kolben*. Skriv det opp først, i mol. Så velger regnemåten seg selv.`,
    { tab: [["I kolben er det …", "da er …"], ["bare sterk syre", "[H₃O⁺] = c"], ["bare svak syre", "$x = \\sqrt{K_a \\cdot c}$"], ["svak syre og basen dens", "bufferlikningen"], ["bare svak base", "$[\\text{OH}^-] = \\sqrt{K_b \\cdot c}$"], ["sterk base til overs", "[OH⁻] = n : V"]], t: "Bland først, la alt som kan reagere, reagere, og se så hva som er igjen." },
    { eks: "Finn pH i disse blandingene. Alle løsningene er 0,100 mol/L.\n\na) 20 mL NH₃ og 10 mL HCl\n\nb) 20 mL NH₃ og 20 mL HCl\n\nc) 20 mL NH₃ og 30 mL HCl", navn: "Tre blandinger, tre metoder", los: ["**a) Etter reaksjonen:** 1,0 mmol NH₃ og 1,0 mmol NH₄⁺. Buffer med like mye av begge: pH = 9,25.", "**b) Etter reaksjonen:** bare 2,0 mmol NH₄⁺ i 40 mL, altså 0,050 mol/L. Svak syre: $x = \\sqrt{5{,}6 \\cdot 10^{-10} \\cdot 0{,}050} = 5{,}3 \\cdot 10^{-6}$ og pH = 5,28.", "**c) Etter reaksjonen:** 1,0 mmol H₃O⁺ til overs i 50 mL: 0,020 mol/L. pH = 1,70. NH₄⁺ er en så svak syre at den ikke synes ved siden av.", "**Vurdering:** Samme flasker, tre helt ulike svar. Det er forholdet som avgjør."] },
    `### To svar på samme spørsmål

*«Forklar hvorfor pH nesten ikke endrer seg når litt saltsyre tilsettes en blanding av etansyre og natriumetanat.»*`,
    { les: "Middels svar", tekst: `Det er en buffer, og en buffer motvirker endringer i pH. Den svake syren og den svake basen gjør at pH holder seg stabil.` },
    { les: "Godt svar", tekst: `Når saltsyre tilsettes, kommer det H₃O⁺ i løsningen. Etanationene er en base og finnes i stor mengde, så de tar opp nesten alle protonene: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O. Da blir det litt mindre etanat og litt mer etansyre. pH avhenger av forholdet mellom dem, pH = pKₐ + lg([etanat] : [etansyre]). Går forholdet for eksempel fra 1,0 til 0,8, endrer pH seg bare med lg 0,8 = −0,1. Når etanaten er brukt opp, virker det ikke lenger, og da faller pH brått.` },
    `Det første svaret sier at en buffer er en buffer fordi den er en buffer. Det andre sier hvem som reagerer med hvem, viser det med en likning, setter tall på hvorfor det merkes så lite, og vet når det tar slutt.

### Fire feller

- **Å bruke bufferlikningen før reaksjonen er ferdig.** Tilsett, la det reagere, regn så.
- **Å snu brøken.** Basen står øverst. Mer base skal gi høyere pH. Sjekk det hver gang.
- **Å glemme å kontrollere x.** I tynne løsninger holder ikke forenklingen.
- **Å tro at ekvivalenspunkt betyr pH 7.** Det gjelder bare sterk mot sterk.

### En oppgave, tatt sakte

*«Du har 100 mL 0,10 mol/L NH₃. Hvor mye 1,0 mol/L HNO₃ må til for å få pH 9,00?»*

**Hva er i kolben til slutt?** Noe NH₃ og noe NH₄⁺, altså en buffer. pKₐ er 9,25, og 9,00 er innenfor. **Forholdet:** 9,00 = 9,25 + lg(b : s), så b : s = 10 opphøyd i −0,25 = 0,56. **Til sammen** er det 10 mmol: 0,56s + s = 10, så s = 6,4 mmol. **All syren** NH₄⁺ er laget av HNO₃, så det trengs 6,4 mmol, altså 6,4 mL. **Rimelig?** Halvveis ville vært 5,0 mL og pH 9,25. Vi skal litt surere, så det må være litt mer enn 5. Det stemmer.

Merk at vi ikke brukte volumet 100 mL til annet enn å finne stoffmengden. I en buffer strykes volumet, og det er en av grunnene til at buffere er lettere å regne på enn de ser ut til.

### Når tallene er rare

Regner du ut pH i 1,0 · 10⁻⁸ mol/L saltsyre som −lg c, får du 8,0. En syre som er basisk? Nei. Vannet har sin egen protolyse og bidrar med 1 · 10⁻⁷ mol/L. Når syren er så tynn, er det vannet som bestemmer, og pH blir så vidt under 7. Hver modell har et område der den gjelder, og kalkulatoren sier ikke fra når du er utenfor det. Det må du gjøre selv. En god vane er å spørre om svaret er mulig før du setter strek under det: En syre har pH under 7, en base over, og ingen løsning i en skoleflaske havner langt utenfor 0 til 14.

### Fraktbrevet

Femte linje: 63 kg salpetersyre møtte 50 kg kalk. Nitrogenet vårt er nå nitrationer i en løsning av kalsiumnitrat. Vannet dampes av, massen stivner, knuses og helles i tønna. Lokket slås på. Neste gang den åpnes, står den på et jorde, og da begynner det å regne.`
  ], oppg: [
    { grad: 1, sp: "Hva er pH i 0,010 mol/L salpetersyre?", svar: "Sterk syre: pH = −lg 0,010 = 2,00." },
    { grad: 2, sp: "$K_b$ for metylamin er 4,6 · 10⁻⁴. Finn Kₐ for CH₃NH₃⁺. Er metylamin en sterkere base enn ammoniakk?", svar: "Kₐ = 1,0 · 10⁻¹⁴ : 4,6 · 10⁻⁴ = 2,2 · 10⁻¹¹. Ja, for $K_b$ er større enn 1,8 · 10⁻⁵." },
    { grad: 3, sp: "Hvor stor andel av etansyremolekylene er protolysert i 1,0, 0,10 og 0,010 mol/L? Hva er mønsteret, og hvordan stemmer det med Le Chatelier?", svar: "0,41 %, 1,3 % og 4,0–4,1 %. Andelen øker når løsningen fortynnes. Fortynning forskyver likevekten mot siden med flest oppløste partikler, altså mot ionene." },
    { grad: 3, sp: "Ren nedbør har pH omtrent 5,6. Rundt 1980 ble det målt pH ned mot 4,3 på Sørlandet. Hvor mange ganger så mye H₃O⁺ er det? Hvorfor tålte noen vann det, mens andre mistet fisken?", svar: "$10^{5{,}6-4{,}3} = 10^{1{,}3}$ = 20 ganger. Vann på kalkrik grunn har HCO₃⁻ og er bufret. På granitt og gneis er det nesten ingen buffer." },
    { grad: 4, sp: "Et fosforsyrebrus har pH 2,5, en appelsinjuice 3,7. Når de titreres med NaOH, trenger juicen mye mer base.\na) Hvordan henger det sammen?\nb) Hvilken er verst for tennene? Drøft hva du må vite.", svar: "a) pH viser fri H₃O⁺. Titreringen viser all syren, også den som ikke er protolysert. Juicen har mer syre i alt, men svakere (mest sitronsyre). b) pH avgjør hvor fort emaljen løses. Den totale mengden avgjør hvor lenge spyttet bruker på å nøytralisere den. Det betyr også mye hvor ofte og hvor lenge man drikker, om sitronsyren binder kalsium, og hvor mye kalsium som er i drikken fra før." },
    { grad: 5, sp: "Planlegg et forsøk der du sammenligner bufferkapasiteten i jord fra to steder, for eksempel en myr og en hage.\na) Skriv framgangsmåten, med mengder.\nb) Hvordan vil du definere «bufferkapasitet» så den kan måles?\nc) Hvilke to feilkilder er viktigst, og hvilken vei drar de?\nd) Skisser hvordan du venter at de to kurvene ser ut.", svar: "a) For eksempel: 20,0 g tørr, siktet jord i 100 mL destillert vann, rør i 10 minutter, mål pH. Tilsett 1,0 mL 0,10 mol/L HCl om gangen, vent til pH er stabil, og mål. Gjør det samme med vann alene. b) Antall mmol H₃O⁺ per gram jord som senker pH med én enhet. c) For kort ventetid: Jorda rekker ikke å reagere, og kapasiteten blir for lav. Fuktig jord: Mindre tørr jord enn vi tror, og kapasiteten blir for lav. d) Vannet faller brått. Hagejord med kalk faller sakte fra rundt 6–7. Myrjord starter lavt (rundt 4) og faller sakte derfra." }
  ] }
  ],
  sam: [
    "Svak syre: $[\\text{H}_3\\text{O}^+] = \\sqrt{K_a \\cdot c}$ når svaret er under 5 % av c. Ellers andregradslikning.",
    "Lav pKₐ betyr sterk syre. $K_a \\cdot K_b = 1{,}0 \\cdot 10^{-14}$.",
    "NH₄⁺ gjør løsningen sur, CO₃²⁻ og CH₃COO⁻ gjør den basisk. Na⁺, Ca²⁺, Cl⁻ og NO₃⁻ gjør ingenting.",
    "**Buffer:** mye av en svak syre og den korresponderende basen. $\\text{pH} = \\text{p}K_a + \\lg \\dfrac{[\\text{base}]}{[\\text{syre}]}$, virker i pKₐ ± 1.",
    "La alt reagere først. Bruk likningen etterpå.",
    "Titrerkurve: Halvveis er pH = pKₐ. Brattest er ekvivalenspunktet, over 7 for svak syre og under 7 for svak base.",
    "Indikatoren skal skifte farge der kurven er bratt."
  ], samf: fraktbrev(5) }
]];
}
