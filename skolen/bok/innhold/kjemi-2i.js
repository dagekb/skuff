/* Kjemi 2, kapittel 9: Å kjenne igjen et stoff. Kromatografi, MS, IR, NMR og nitrogenet med merke på. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, VANN, RUST, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande, struk } = BOKER["kjemi-2"].v;
const kval = [[0, 0], [20, 25.3], [40, 49.6], [60, 75.4], [80, 99.8], [100, 125.1]];
/* jordsøyla fra forsøket i Champagne, 2 x 2 x 2 meter */
const jordkasse = (tall = 0) => { const x = 210, y = 128, b = 200; const plante = (px, h) => strek(`M${px} ${y}V${y - h}`, "#5d8a4c", 4) + strek(`M${px} ${y - h * .4}q-14 -4 -18 -18M${px} ${y - h * .6}q14 -4 18 -18`, "#5d8a4c", 3.4) + strek(`M${px} ${y - h}v-14M${px - 5} ${y - h + 2}v-12M${px + 5} ${y - h + 2}v-12`, "#c39a35", 3.4); return fig(640, 420, R(4, y, 632, 288, "#efe6d6", 4, 0) + R(x, y, b, 60, "#7a5a3c", 2, 0) + R(x, y + 60, b, 160, "#cdb891", 2, 0) + R(x, y, b, 220, "none", 2, 4) + seri(14, i => C(x + 16 + (i * 53) % 174, y + 74 + (i * 37) % 136, 4 + i % 4, "#e9dcc0", 1.4)) + seri(7, i => plante(x + 16 + i * 28, 62 + (i % 3) * 8)) + seri(9, i => C(x + 18 + i * 21, y + 12 + (i % 3) * 14, 5.5, ROD, 1.6)) + seri(4, i => C(x + 40 + i * 40, y + 100 + (i % 2) * 40, 5.5, ROD, 1.6)) + P(`M${x + 80} ${y + 220}h40v24h-40Z`, "#a7b4bb", 2.4) + strek(`M${x + 100} ${y + 244}v12`, "#3f86b8", 5) + C(x + 100, y + 268, 5.5, ROD, 1.6) + pil(x - 14, y - 40, x - 60, y - 62, GRONN, 3.6) + pil(x - 8, y + 30, x - 50, y + 30, "#7a5a3c", 3.6) + pil(x + 124, y + 262, x + 190, y + 262, BLA, 3.6) + pil(x + b + 10, y - 26, x + b + 56, y - 66, GRA, 3.6)
  + TX(140, y - 58, tall ? "planter\n61–65 %" : "planter", { s: 21, a: "end", f: "#3f6d31" }) + TX(150, y + 36, tall ? "jorda\n12–15 %" : "jorda", { s: 21, a: "end", f: "#6b4a2b" }) + TX(408, y + 258, tall ? "vannet\n8–12 %" : "vannet", { s: 21, a: "start", f: BLA }) + TX(474, y - 62, tall ? "ikke funnet,\ntrolig luft" : "lufta", { s: 21, a: "start", f: "#55616a" }) + TX(x + b + 14, y + 110, "to meter", { s: 18, a: "start", v: 500 }), tall ? "Jordsøyla med det som ble av nitrogenet: planter 61 til 65 prosent, jorda 12 til 15, vannet 8 til 12, og resten ikke funnet, trolig luft" : "Et snitt gjennom en jordsøyle på to meter med hvete på toppen. Røde prikker er merket nitrogen. Piler viser fire veier ut: planter, jord, vann og luft", 640); };
const elueskje = () => { const k = (x, y0, t, rad) => R(x, 46, 88, 190, "#fbfbf6", 4, 2.2) + strek(`M${x} ${212}h88`, GRA, 1.4, 'stroke-dasharray="5 4"') + strek(`M${x} ${y0}H${x + 88}`, "#7fb2d6", 2) + rad.map(([d, f, r]) => E(x + 44, d, r, r * .72, f, 1.4)).join("") + TX(x + 44, 264, t, { s: 18.5 }); return fig(640, 290, k(40, 212, "start", [[212, "#5a4a3a", 11]]) + k(200, 160, "litt senere", [[188, "#d8a02f", 11], [196, "#4d8b46", 11]].map(a => a)) + k(360, 106, "senere", [[134, "#d8a02f", 11], [174, "#4d8b46", 11], [194, "#7a9c33", 10]]) + k(520, 62, "ferdig", [[78, "#d8a02f", 11], [142, "#4d8b46", 11], [176, "#7a9c33", 10]]) + pil(140, 140, 188, 140, S, 3) + pil(300, 140, 348, 140, S, 3) + pil(460, 140, 508, 140, S, 3) + TX(320, 28, "blå linje: så langt er væsken kommet", { s: 18, f: BLA }), "Fire bilder av den samme platen. Én flekk deler seg i tre etter hvert som væsken trekker oppover", 640); };
const etyl = () => fig(640, 250, struk([[92, 90, "CH₃", { a: "middle", f: BLA }], [182, 90, "C"], [182, 36, "O"], [262, 90, "O"], [350, 90, "CH₂", { f: ROD }], [446, 90, "CH₃", { f: GRONN }]], [[0, 1], [1, 2, 2], [1, 3], [3, 4], [4, 5]], { s: 27 }) + TX(92, 140, "ingen H på\nnabokarbonet:\nén topp", { s: 18, f: BLA }) + TX(350, 140, "tre H hos\nnaboen:\nfire topper", { s: 18, f: ROD }) + TX(476, 140, "to H hos\nnaboen:\ntre topper", { s: 18, f: GRONN }) + TX(320, 234, "etyletanoat: tre slags H, tre signaler", { s: 19 }), "Etyletanoat med tre slags hydrogenatomer i hver sin farge", 640);
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 9 Å KJENNE IGJEN ET STOFF ==================== */
{ navn: "Å kjenne igjen et stoff", f: jordkasse(),
  laer: ["forklare hvordan kromatografi skiller stoffer, og bruke $R_f$, retensjonstid og areal", "lese et massespektrum og et IR-spektrum", "tolke signalene i et enkelt ¹H-NMR-spektrum", "finne strukturen til et ukjent stoff ved å kombinere metoder", "forklare hvordan isotoper kan spore et stoff gjennom naturen"],
  inn: [
    `Våren 1982 dusjet en gruppe franske forskere nitratløsning på to firkanter jord i Champagne. Hver firkant var toppen av en jordblokk i en kasse, to meter bred, to meter lang og to meter dyp. Alt vannet som rant gjennom, ble samlet i bunnen.

Det var bare én ting som var uvanlig med nitratet. Nitrogenatomene var litt tyngre enn vanlige. Plantene merket ingenting. Men et instrument kunne kjenne dem igjen, år etter år, uansett hva de var blitt en del av.

Et atom har ikke navnelapp. Et stoff har det heller ikke. Likevel kan kjemikere si hva som er i en dråpe blod, i en flis av et maleri og i lufta rundt en annen planet. Nå skal du se hvordan. Og så skal vi finne ut hvor det ble av nitrogenet i den siste tønna.`
  ],
  del: [
  { navn: "Et kappløp mellom stoffer", ferd: ["kj2-kromatografi"], km: "KM6218 KM6219", antall: [1, 1, 1, 1, 1], inn: [
    `Botanikeren Mikhail Tsvet ville vite hvorfor blader er grønne. I begynnelsen av 1900-tallet fylte han et glassrør med krittpulver, helte et utdrag av blader på toppen og skylte med løsemiddel. Nedover i røret delte det grønne seg i bånd: to grønne og flere gule. Han kalte metoden kromatografi, «fargeskrift», på trykk i 1906. Andre kjemikere hadde lite tro på den, og den ble nesten glemt til 1930-årene.

### To faser

All kromatografi har en **stasjonær fase** som står stille og en **mobil fase** som beveger seg forbi. Hvert molekyl hopper mellom de to. Et molekyl som fester seg ofte og lenge, kommer sent fram. Et som helst vil være i den mobile fasen, kommer raskt fram.

Tenk på to venner som går ned den samme gågata. Den ene stopper ved hvert vindu, den andre ved hvert tiende. De starter sammen og kommer fram med en halvtimes mellomrom.`,
    { f: elueskje(), t: "Samme plate på fire tidspunkter. Ingen nye stoffer er laget. De har bare fått ulik fart." },
    `### Tynnsjikt

I **tynnsjiktskromatografi** (TLC) er den stasjonære fasen et tynt lag silika på en plate. Silika har OH-grupper og er polart. Polare stoffer fester seg, og upolare følger væsken. Avstandene måles fra startlinjen:

$$R_f = \\dfrac{\\text{avstand til flekken}}{\\text{avstand til væskefronten}}$$

Tallet er mellom 0 og 1, og det gjelder bare for samme plate og samme væske. Derfor setter vi alltid et *kjent* stoff ved siden av det ukjente.`,
    { f: F.tynnsjikt({ prover: [["S", [.65]], ["A", [.45]], ["P", [.45, .65]]], front: 8, linjal: true }), t: "S: salisylsyre. A: acetylsalisylsyre. P: råproduktet til Julie og Ravn. (Eksempeltall.)" },
    { eks: "Les av platen over. Finn $R_f$ for S og A. Hva inneholder råproduktet? Hvordan kan rekkefølgen forklares?", navn: "Tablett på plate", los: ["**Fronten** er 8,0 cm over startlinjen. S har gått 5,2 cm og A 3,6 cm.", "**$R_f$:** S: 5,2 : 8,0 = 0,65. A: 3,6 : 8,0 = 0,45.", "**P** har to flekker, i høyde med S og A. Produktet inneholder både acetylsalisylsyre og salisylsyre. Det er ikke rent.", "**Rekkefølgen:** Begge har en syregruppe. I salisylsyre danner OH-gruppen en hydrogenbinding til syregruppen i samme molekyl. Den er dermed opptatt og fester seg mindre til silikaen.", "**Obs:** Like høye flekker beviser ikke at det er samme stoff. De *kan* være det."] },
    { gjor: `**På skolen med lærer.** Følg din egen syntese på en plate.

1. Tegn en startlinje med **blyant**, 1 cm fra kanten. Blekk ville løst seg og løpt med.
2. Løs et par krystaller av hvert stoff i litt etanol. Sett små flekker med kapillarrør: kjent salisylsyre, kjent acetylsalisylsyre og ditt eget produkt.
3. Læreren blander løsemiddel, for eksempel etyletanoat med noen dråper etansyre, i et lite begerglass med lokk. Nivået må være *under* startlinjen. Arbeid i avtrekk: Dampen er brannfarlig og irriterer.
4. Ta platen opp når fronten er 1 cm fra toppen. Merk fronten straks.
5. Se på platen under UV-lampe (se aldri inn i lampen), og sett ring rundt flekkene med blyant.

**Avfall:** Løsemidler samles i flasken for brennbart, organisk avfall.`, navn: "Kontroll av tabletten" },
    `### I kolonne og i gass

Vil du *ha* stoffene og ikke bare se dem, bruker du en **kolonne**: et rør med silika der hvert stoff renner ut for seg.

I **gasskromatografi** (GC) fordampes prøven og blåses gjennom en lang, tynn kolonne, ofte 30 meter. Stoffene må tåle varmen. Gjør de ikke det, brukes væske under høyt trykk, **HPLC**. Begge gir et **kromatogram**, der tiden hvert stoff bruker, heter **retensjonstid**.`,
    { f: F.kromatogram([["etanol", 2.1, 60], ["indre standard", 3.6, 80]], { til: 6, tall: true, navn: true }), t: "GC av en blodprøve. Tiden sier hva, arealet sier hvor mye." },
    `### Fra areal til mengde

Et areal er ikke en konsentrasjon. Du må lage en **kalibreringskurve**: Mål prøver med *kjent* konsentrasjon, tegn linjen, og les av den ukjente. Den ukjente må ligge *innenfor* området du har målt.`,
    { f: diagram({ x: [0, 100, 20], y: [0, 140, 20], xn: "koffein (mg/L)", yn: "areal", b: 600, h: 330, serier: [{ p: [[0, 0], [100, 125]], f: BLA, glatt: false }], ekstra: (X, Y) => kval.map(([a, b]) => C(X(a), Y(b), 5, ROD, 1.6)).join("") + strek(`M${X(0)} ${Y(54)}H${X(43.2)}V${Y(0)}`, GRONN, 2.6, 'stroke-dasharray="7 5"') + TX(X(45), Y(14), "43 mg/L", { s: 18, a: "start", f: GRONN, halo: "#fff" }), alt: "Kalibreringskurve for koffein. Punktene ligger nesten på en rett linje. Arealet 54 svarer til 43 milligram per liter" }), t: "Seks standarder og en ukjent prøve (eksempeltall)." },
    { eks: "Kaffe fortynnes ti ganger og gir arealet 54. Linjen over er areal = 1,25 · konsentrasjon. Hvor mye koffein er det i en kopp på 2,0 dL?", navn: "Koffein i koppen", los: ["**Avlest:** 54 : 1,25 = 43 mg/L i den fortynnede prøven.", "**Fortynningen:** 43,2 · 10 = 432 mg/L i kaffen.", "**Koppen:** 432 mg/L · 0,20 L = 86 mg.", "**Hvorfor fortynne?** Ufortynnet kaffe ville gitt et areal rundt 540. Der har vi ingen punkter, og vi vet ikke om linjen fortsatt er rett."] },
    { feil: "To stoffer med samme retensjonstid er det samme stoffet.", rett: "De er *muligens* det samme. Mange stoffer kan bruke like lang tid. Bytt kolonne eller væske og se om de fortsatt følges ad, eller koble på en metode som sier hva stoffet *er*. Det er neste delkapittel." }
  ], oppg: [
    { grad: 1, sp: "En væskefront har gått 7,5 cm. Tre flekker har gått 1,5, 3,0 og 6,0 cm. Regn ut $R_f$ for hver. Hvilket stoff er mest polart når platen er silika?", svar: "0,20, 0,40 og 0,80. Det som har gått kortest (0,20) er mest polart." },
    { grad: 2, sp: "Hva er den stasjonære og den mobile fasen i\na) TLC\nb) GC\nc) vannbasert tusj på et kaffefilter?", svar: "a) Silikalaget, og løsemiddelet. b) Belegget inne i kolonnen, og bæregassen. c) Papiret (med vannet som er bundet i det), og vannet som trekker opp." },
    { grad: 3, sp: "Et kromatogram har toppene A (areal 36), B (areal 90) og C (areal 24). Detektoren er like følsom for alle.\na) Finn prosentandelen av hver.\nb) Hva må du gjøre hvis detektoren er dobbelt så følsom for C?", svar: "a) Sum 150: A 24 %, B 60 %, C 16 %. b) Del arealet til C på 2: 12. Ny sum 138: A 26 %, B 65 %, C 9 %." },
    { grad: 3, sp: "En elev får alle flekkene helt øverst på platen med etanol som løsemiddel.\na) Hva har skjedd?\nb) Foreslå et bedre løsemiddel, og begrunn.", svar: "a) Etanol er så polar at den vinner over silikaen, og alt følger med. b) Noe mindre polart, for eksempel en blanding av heksan og etyletanoat. Da rekker stoffene å feste seg ulikt." },
    { grad: 4, sp: "I en prøve blir det satt til like mye av et kjent stoff (**indre standard**) før hver måling. Forklar hvordan forholdet mellom arealene kan rette opp for at det ble sprøytet inn litt ulik mengde prøve hver gang. Hvilke to krav må den indre standarden oppfylle?", svar: "Sprøytes det inn 5 % for lite, blir begge arealene 5 % mindre, og forholdet er det samme. Krav: Den må ikke finnes i prøven fra før, og den må få en egen topp som ikke overlapper. (Den bør også ligne stoffet kjemisk og ikke reagere.)" },
    { grad: 5, sp: "Et firma selger «ren vaniljeekstrakt». Lag en plan for å undersøke om smaken kommer fra vaniljestang eller fra vanillin laget i fabrikk. Hva kan kromatografi vise, og hvor stopper metoden?", svar: "HPLC eller GC skiller vanillin fra de andre stoffene. Ekte ekstrakt har mange følgestoffer i bestemte forhold, og en prøve med bare én topp er mistenkelig. Sammenlign med ekte ekstrakt og med ren vanillin, og mål mengden mot en kalibreringskurve. Metoden kan ikke skille vanillinmolekyler fra ulike kilder, for de er helt like. Da trengs isotopmåling: Forholdet mellom ¹³C og ¹²C er ulikt i vanilje og i olje." }
  ] },
  { navn: "Vei det og lys på det", ferd: ["kj2-spektroskopi"], km: "KM6218", antall: [2, 2, 1, 1, 1], inn: [
    `Kromatografien skiller. Den sier lite om hva stoffene er. Til det trenger vi metoder som ser inn i molekylet. **Massespektrometri** (MS) knuser det og veier bitene. **Infrarød spektroskopi** (IR) får bindingene til å svinge.

### Å veie et molekyl

I et massespektrometer mister molekylet et elektron og blir et positivt ion, $\\text{M}^+$. Et magnetfelt bøyer banen: Lette ioner bøyes mest, tunge minst. Resultatet er et diagram med masse delt på ladning, *m/z*, bortover.`,
    { f: F.bilde("massespektrometer", { navn: true, anim: false }), t: "Et massespektrometer sorterer ioner slik en sving sorterer en sykkel og en trailer i samme fart." },
    `Mange molekyler knekker av støtet. Bitene kan fortelle like mye som helheten. Se på avstanden fra molekylionet: Mangler det 15, har en CH₃ falt av. Mangler det 29, er det C₂H₅ eller CHO. Mangler det 45, er det ofte COOH.`,
    { f: F.massespektrum("etyletanoat", { tall: true, biter: true }), t: "Etyletanoat. Molekylionet ved 88 er lite, for de fleste molekylene knekker. Den høyeste toppen er CH₃CO⁺." },
    `Tre småting er verdt å kunne:

- **Isotoper gir dobbelttopper.** Klor finnes som ³⁵Cl og ³⁷Cl i forholdet 3 : 1. Et stoff med ett kloratom har to molekylioner med to i avstand og høyder 3 : 1. For brom er de like høye.
- **Den lille toppen ved M + 1** kommer av ¹³C, som er litt over 1 % av alt karbon.
- **Nitrogen gir oddetall.** Et vanlig organisk stoff med *ett* nitrogenatom har odde molar masse: NH₃ 17, metylamin 31, glysin 75. Er M et oddetall, er det nitrogen med i spillet.

### Å lyse på et molekyl

En kovalent binding er ikke stiv. Den svinger som en fjær, og hver type har sin egen frekvens. Sender vi infrarødt lys gjennom prøven, blir det tatt opp akkurat ved de frekvensene som passer. Vi oppgir dem som **bølgetall**, i cm⁻¹. Der kurven går *ned*, er lyset tatt opp.`,
    { tab: [["Binding", "Bølgetall (cm⁻¹)", "Utseende"], ["O–H i alkohol", "3200–3600", "bred, rund"], ["N–H", "3300–3500", "smalere, ofte to"], ["O–H i syre", "2500–3300", "svært bred"], ["C–H", "2850–3100", "finnes nesten alltid"], ["C≡N", "ca. 2250", "smal"], ["C=O", "1700–1750", "sterk og smal"], ["C=C", "ca. 1640", "middels"]], t: "Tabellen du trenger. Området under 1500 er fingeravtrykket: unikt for hvert stoff, men vanskelig å tolke bit for bit." },
    `Hvorfor ligger båndene der de ligger? Tenk på to lodd i en fjær. Lette lodd svinger fortere enn tunge, og derfor ligger alle bindinger til hydrogen høyt, rundt 3000. En stiv fjær svinger fortere enn en slapp. C≡C og C≡N ligger derfor over C=C og C=O, som ligger over C–C og C–O. O–H-båndet blir bredt fordi molekylene i en alkohol er bundet til hverandre med hydrogenbindinger av litt ulik styrke, så hver O–H svinger litt forskjellig.

Du trenger bare to blikk. Er det noe **bredt over 2500**? Er det noe **sterkt ved 1700**? De fire mulige svarene skiller alkohol, syre, ester eller keton, og hydrokarbon.`,
    { f: F.ir("etansyre", { merk: true, felt: true }), t: "Etansyre. Bredt *og* sterkt: karboksylsyre." },
    { eks: "Et stoff har molekylion ved 60 og topper ved 43 og 45. IR viser et svært bredt bånd fra 2500 til 3300 og et sterkt ved 1715. Er det propan-1-ol, propan-2-ol, etansyre eller metylmetanoat? Alle fire veier 60 g/mol.", navn: "Fire stoffer som veier 60", los: ["**MS alene** utelukker ingen. Alle fire har M = 60.", "**C=O ved 1715:** De to alkoholene er ute.", "**Bredt bånd fra 2500:** O–H i en syre. En ester har ingen O–H, så metylmetanoat er ute.", "**Kontroll med bitene:** 60 − 45 = 15, altså CH₃. 60 − 17 = 43, altså OH. 45 er COOH⁺. Det stemmer med CH₃–COOH.", "**Svar:** Etansyre."] },
    `### Hvor er metodene i bruk?

GC og MS kobles gjerne sammen. Gassen skiller stoffene, og hvert av dem veies i det øyeblikket det kommer ut. Slik kontrolleres dop i idretten, giftstoffer i mat og løsemidler i lufta på en arbeidsplass. Sammenligningen gjøres mot databaser med hundretusener av spektre.

IR er raskere og billigere. En håndholdt måler på et sorteringsanlegg kan avgjøre hva slags plast en flaske er av på et blunk. Og det er IR-opptaket til CO₂, metan og lystgass som gjør dem til klimagasser: De tar opp varmestråling fra bakken, fordi bindingene deres svinger i takt med den. N₂ og O₂ gjør det ikke.`,
    { feil: "Den høyeste toppen i et massespektrum er molekylet.", rett: "Den høyeste toppen er det ionet det er *mest* av, ofte en bit. Molekylionet er toppen lengst til høyre (bortsett fra små isotoptopper), og den kan være liten eller mangle helt. I spekteret til etyletanoat er 43 høyest, men molekylet veier 88." }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode svarer på spørsmålet, MS eller IR?\na) Er det en C=O-gruppe i stoffet?\nb) Hva er den molare massen?\nc) Inneholder stoffet klor?\nd) Er alkoholen oksidert ferdig til syre?", svar: "a) IR. b) MS. c) MS, på dobbelttoppen 3 : 1. d) IR: Den runde O–H-toppen byttes ut med en svært bred, og det kommer C=O." },
    { grad: 2, sp: "Hvilke biter er falt av når molekylionet er 86, og det er topper ved 71, 57 og 43? Foreslå et stoff.", svar: "15 (CH₃), 29 (C₂H₅) og 43 (C₃H₇). Heksan, C₆H₁₄, passer." },
    { grad: 3, sp: "Et stoff C₃H₆O gir IR-spekteret under. Er det propanal, propanon eller prop-2-en-1-ol?", f: F.ir("propanon", { merk: false, felt: true }), svar: "Sterkt bånd ved ca. 1715 (C=O) og ikke noe bredt over 3200. Alkoholen er ute. Aldehydet ville hatt to svake bånd ved 2720 og 2820 og C=O nærmere 1730. De mangler, så det er propanon." },
    { grad: 3, sp: "En ester blir laget av etanol og etansyre. Hvordan kan IR vise om produktet fortsatt inneholder etanol? Hva med rest av etansyre?", svar: "Esteren har C=O ved ca. 1740 og ingen O–H. Et bredt, rundt bånd rundt 3300 betyr etanol (eller vann). Et svært bredt bånd fra 2500 til 3300 og en skulder ved 1715 betyr etansyre." },
    { grad: 4, sp: "Et stoff har molekylioner ved 78 og 80 med høyder 3 : 1 og en topp ved 43.\na) Hvilket grunnstoff er med?\nb) Hvilken bit er falt av, og hva er igjen?\nc) Foreslå to strukturer. Hvorfor kan MS alene vanskelig skille dem?", svar: "a) Klor. b) 78 − 43 = 35: kloratomet. Igjen er C₃H₇⁺. c) 1-klorpropan og 2-klorpropan. De har samme masse og mange like biter. (¹H-NMR skiller dem lett.)" },
    { grad: 5, sp: "Et vitne finner en umerket flaske. M = 73 (oddetall). IR: to smale topper rundt 3300–3400, ingen C=O. MS: høyeste topp ved 30.\na) Hva sier oddetallet?\nb) Hvilken gruppe viser IR?\nc) CH₂NH₂⁺ veier 30. Foreslå en struktur, og si hvor sikker du er.\nd) Hvilken ny opplysning ville hjulpet mest?", svar: "a) Et odde antall N, trolig ett. b) –NH₂ (to N–H). c) C₄H₁₁N har M = 73. En topp ved 30 tyder på at NH₂ sitter ytterst: butan-1-amin eller 2-metylpropan-1-amin. Vi er sikre på amin, ikke på kjeden. d) NMR: antall signaler og naboer avgjør forgreningen." }
  ] },
  { navn: "Hydrogen som svarer", ferd: [], km: "KM6218 KM6219", antall: 0, inn: [
    `MS og IR sier hva et molekyl består av. De sier sjelden hvordan karbonskjelettet er satt sammen. Det gjør **NMR**, kjernemagnetisk resonans. Metoden ble vist av to grupper i USA hver for seg i 1945 og 1946, ledet av Felix Bloch og Edward Purcell. De delte nobelprisen i fysikk i 1952. De var ute etter å måle magnetismen i atomkjerner. At kjemikerne skulle bruke det til å lese molekyler, kom som en bonus, og for dem var det først et irritasjonsmoment at samme kjerne ga litt ulike svar i ulike stoffer.

### Prinsippet

Kjernen i et vanlig hydrogenatom oppfører seg som en ørliten magnet. I et sterkt magnetfelt kan den peke med feltet eller mot det. Radiobølger med akkurat riktig frekvens får den til å snu, og når den faller tilbake, sender den ut et signal. Det er det samme som brukes i MR på sykehuset. Der er det hydrogenet i vannet i kroppen som svarer.

Elektronene rundt kjernen skjermer den litt mot magnetfeltet. Sitter et oksygenatom i nærheten, trekker det elektroner til seg, og skjermingen blir dårligere. Derfor svarer H-atomer med ulike naboer ved litt ulik frekvens. Forskjellen, **skiftet**, oppgis i ppm fra et referansestoff, TMS, som er satt til 0.

### Fire ting å lese av`,
    { regel: `1. **Antall signaler** = antall *slags* H-atomer.
2. **Arealet** (integralet) = hvor mange H det er av hver slag.
3. **Skiftet** = hva som er i nærheten. Mot venstre: nær O, C=O eller en benzenring.
4. **Oppdelingen** = naboene. Har nabokarbonene til sammen *n* H-atomer, deles signalet i **n + 1** topper.`, navn: "Å lese ¹H-NMR" },
    { tab: [["H-atomet sitter i", "Skift (ppm)"], ["CH₃ og CH₂ i en karbonkjede", "0,9–1,6"], ["CH₃ ved C=O", "2,0–2,5"], ["CH₂ eller CH₃ ved O", "3,3–4,3"], ["benzenring", "6,5–8"], ["aldehyd, CHO", "9–10"], ["karboksylsyre, COOH", "10–13"], ["alkohol, OH", "1–5, varierer"]] },
    `H i en OH-gruppe bytter hele tiden plass med H i vann og andre molekyler. Derfor er signalet ofte bredt, og det deler seg vanligvis ikke og deler heller ikke naboene.`,
    { f: etyl(), t: "Tell slagene først. Tell naboene etterpå." },
    { f: F.nmr("etyletanoat", { merk: true, integral: true, tms: true }), t: "¹H-NMR av etyletanoat. Tallene over toppene er antall H. En kvartett og en triplett sammen er signaturen til en etylgruppe." },
    { eks: "Tre estere har formelen C₃H₆O₂ eller C₄H₈O₂. Et ukjent stoff har M = 74, C=O ved 1740 og to signaler i NMR: 2,1 ppm (3 H, singlett) og 3,7 ppm (3 H, singlett). Hva er det?", navn: "To singletter", los: ["**M = 74:** C₃H₆O₂. **IR:** ester, ingen O–H.", "**Mulighetene:** etylmetanoat, HCOOCH₂CH₃, og metyletanoat, CH₃COOCH₃.", "**Etylmetanoat** ville gitt tre signaler, deriblant en triplett og en kvartett. Det stemmer ikke.", "**Metyletanoat:** CH₃ ved C=O (2,1 ppm) og CH₃ ved O (3,7 ppm). Ingen av dem har naboer med H, så begge er singletter.", "**Svar:** Metyletanoat."] },
    `### Isomerene som ikke kan gjemme seg

Propan-1-ol og propan-2-ol har samme masse og samme O–H-bånd. I NMR er de lette å skille. Propan-2-ol er symmetrisk: De to CH₃-gruppene er like. Den har tre signaler, med en stor dublett fra seks H-atomer. Propan-1-ol har fire signaler og ingen dublett.

Symmetri betyr færre signaler. Benzen har seks hydrogenatomer og ett eneste signal. Tell derfor aldri H-atomene i formelen. Tell hvor mange *ulike steder* de kan sitte.

### Slik jobber metodene sammen

En kjemiker som har laget noe nytt, bruker alltid flere metoder, og rekkefølgen er nesten alltid den samme:

1. **MS** gir massen og dermed et forslag til molekylformel.
2. **IR** sier hvilke grupper som er der.
3. **NMR** setter delene sammen.
4. **Kromatografi** viser om prøven i det hele tatt var ett stoff.

Hvert funn begrenser hva som er mulig. Når alle fire peker på den samme strukturen og ingen peker en annen vei, er saken god. Det er samme måte å tenke på som i kapittel 1: En påstand blir sterkere når metoder som kan svikte på ulike måter, gir samme svar.`,
    { feil: "Triplett betyr at karbonet har tre H-atomer.", rett: "Triplett betyr at *naboen* har to H-atomer. De to små magnetene hos naboen kan peke likt vei opp, likt vei ned eller hver sin vei, og det siste kan skje på to måter. Det gir tre topper med høydene 1 : 2 : 1. Oppdelingen forteller altså om naboene, og arealet forteller om karbonet selv. I etanol er CH₃-gruppen en triplett fordi CH₂ er nabo, ikke fordi den har tre H." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange signaler i ¹H-NMR?\na) metan\nb) propan\nc) propanon\nd) etanol", svar: "a) 1. b) 2 (CH₃ og CH₂). c) 1. d) 3 (CH₃, CH₂ og OH)." },
    { grad: 2, sp: "Hvor mange topper deles signalet fra den *uthevede* gruppen i?\na) **CH₃**–CH₂–Br\nb) CH₃–**CH₂**–Br\nc) **CH₃**–CO–CH₃\nd) (**CH₃**)₂CH–OH", svar: "a) 3 (to H hos naboen). b) 4. c) 1. d) 2 (én H hos naboen)." },
    { grad: 3, sp: "Et stoff C₂H₄O gir spekteret under. Hvilket stoff er det, og hvordan ser du det?", f: F.nmr("etanal", { merk: false, integral: true, tms: true }), svar: "Etanal, CH₃CHO. Signalet ved 9,8 ppm kommer fra H i en aldehydgruppe. Det er en kvartett (tre H hos naboen), og CH₃ ved 2,2 ppm er en dublett (én H hos naboen)." },
    { grad: 3, sp: "Hvilke signaler venter du for propan-1-ol og for propan-2-ol? Lag en tabell med areal og oppdeling, og pek ut det tydeligste skillet.", svar: "Propan-1-ol: CH₃ (3 H, triplett), CH₂ (2 H, seks topper), OH (1 H), OCH₂ (2 H, triplett). Propan-2-ol: to CH₃ (6 H, dublett), OH (1 H), CH (1 H, sju topper). Skillet: den store dubletten på 6 H." },
    { grad: 4, sp: "Et stoff med M = 88 har C=O ved 1740 og disse signalene: 1,1 ppm (3 H, triplett), 2,3 ppm (2 H, kvartett) og 3,7 ppm (3 H, singlett).\na) Sett opp to estere med formelen C₄H₈O₂ som begge har en etylgruppe.\nb) Avgjør hvilken det er, og si hvilket signal som avgjør.", svar: "a) Etyletanoat, CH₃COOCH₂CH₃, og metylpropanoat, CH₃CH₂COOCH₃. b) Metylpropanoat. Kvartetten ved 2,3 ppm viser at CH₂ sitter ved C=O, og singletten ved 3,7 at en CH₃ sitter ved O. I etyletanoat er det omvendt: kvartett ved 4,1 og singlett ved 2,0." },
    { grad: 5, sp: "Finn strukturen, og skriv resonnementet som en kjemiker ville gjort. M = 74. IR: svært bredt bånd 2500–3300 og sterkt ved 1710. NMR: 1,2 ppm (3 H, triplett), 2,4 ppm (2 H, kvartett), 11,7 ppm (1 H, bred). Avslutt med å lage en liste over tre andre stoffer med M = 74 som du har utelukket, og hvorfor.", svar: "Propansyre, CH₃CH₂COOH: syre fra IR og 11,7 ppm, etylgruppe fra triplett og kvartett, og CH₂ ved C=O fra 2,4 ppm. Utelukket for eksempel: metyletanoat (ester, ingen O–H, to singletter), etylmetanoat (ester, ingen O–H), butan-1-ol (74, men ingen C=O), dietyleter (74, verken O–H eller C=O)." }
  ] },
  { navn: "Tusen mol på avveie", ferd: [], km: "KM6218 KM6219", antall: 0, inn: [
    `I kapittel 1 stilte vi to spørsmål om tønna. Det første var: Hvor ble det av nitrogenet? Det er tid for å svare, så langt det går.

### Et merke som ikke syns

Nitrogen har to stabile isotoper. ¹⁴N har sju nøytroner, ¹⁵N har åtte. I lufta er 99,63 % av den lette sorten og 0,37 % av den tunge. Kjemien deres er nesten helt lik, for elektronene er de samme. Men et massespektrometer merker forskjellen med en gang: N₂ av to lette atomer har *m/z* 28, og med ett tungt har den 29.

Nitratet i tønna var laget av luft. Det hadde derfor det samme forholdet som all annen luft, og ingen kan i dag peke på et nitrogenatom og si at det kom fra Rjukan. Skal du følge et gjødselkorn, må du merke det på forhånd. Det var det franskmennene gjorde i 1982. De brukte kaliumnitrat med mye mer ¹⁵N enn naturen har.

Forholdet oppgis i promille avvik fra lufta og skrives δ¹⁵N:

$$\\delta^{15}\\text{N} = \\left(\\dfrac{R_{\\text{prøve}}}{R_{\\text{luft}}} - 1\\right) \\cdot 1000$$

*R* er antall ¹⁵N delt på antall ¹⁴N. For luft er $R = 0{,}003676$.`,
    { eks: "Nitratet som rant ut under den ene jordkassen, hadde på det meste δ¹⁵N = 535 ‰. Hvor mange av tusen nitrogenatomer var ¹⁵N? Sammenlign med lufta.", navn: "Fire av tusen, seks av tusen", los: ["**Forholdet:** $R = 0{,}003676 \\cdot (1 + 0{,}535) = 0{,}00564$.", "**Andelen:** $\\dfrac{0{,}00564}{1 + 0{,}00564} = 0{,}0056$, altså 5,6 av tusen.", "**Lufta:** $\\dfrac{0{,}003676}{1{,}003676} = 0{,}0037$, altså 3,7 av tusen.", "**Vurdering:** Forskjellen er to atomer av tusen. For et øye er det ingenting. For instrumentet er det enormt: Det måler vanligvis med en usikkerhet på noen tidels promille."] },
    `### Tretti år med prøver

De to kassene ble dyrket som vanlig, med sukkerbeter og hvete og vanlig gjødsel, år etter år. Hvert år ble avlingen, jorda og vannet i bunnen målt. Resultatet kom i 2013, trettien år etter at merket ble satt på, med fem forfattere: Mathieu Sebilo, Bernhard Mayer, Bernard Nicolardot, Gilles Pinay og André Mariotti. De var spesialister på hver sin bit: jord, vann, isotoper.`,
    { f: jordkasse(1), t: "Hvor det merkede nitrogenet var etter omtrent 27 år. Tall fra to jordkasser i Champagne (Sebilo m.fl., 2013)." },
    `Det var ikke andelen i plantene som overrasket. Det var jorda. Etter mer enn et kvart århundre satt fortsatt 12–15 % av nitrogenet igjen, bygd inn i organisk stoff, og hvert år slapp litt løs og rant ut som nitrat. Forskerne regnet med at det ville fortsette i minst femti år til. En bonde som slutter å gjødsle i dag, får altså ikke rent grunnvann i morgen.

### Så hvor er tønna?

Vi bruker tallene fra Champagne på 14 kg nitrogen:`,
    { tab: [["Sted", "Andel", "Nitrogen"], ["planter", "ca. 65 %", "9,1 kg, 650 mol"], ["jorda, lenge", "ca. 13 %", "1,8 kg, 130 mol"], ["vannet", "ca. 10 %", "1,4 kg, 100 mol"], ["resten, trolig luft", "ca. 12 %", "1,7 kg, 120 mol"]], t: "Et anslag for den siste tønna. Se forbeholdene under." },
    `«Resten» er det som ikke ble gjenfunnet. Bakterier i våt jord gjør nitrat om til N₂, og da er ringen sluttet: Nitrogenet er tilbake i lufta det kom fra. Men noen av bakteriene stopper et hakk for tidlig og slipper ut **lystgass**, N₂O, i stedet. Den sparer vi til siste kapittel.

**Forbeholdene.** Dette er to kasser i Frankrike, ikke en åker i Norge. Jorda var kalkrik, og det regner mer på Vestlandet enn i Champagne. Regnes det mer, vaskes mer ut. Bonden i 1928 gjødslet mindre, og plantene var andre. Et ærlig svar er derfor: *Det meste gikk i plantene, men mer enn en tredel gjorde det ikke. Tallene kan være ganske annerledes for vår tønne.*

### Hva forsøket forteller om forskning

Ingen kunne ha funnet ut dette alene eller på kort tid. Noen måtte grave ned kassene. Noen måtte ta prøver hvert år i nesten tre tiår, lenge etter at de som startet, kunne vite om det ble noe av. Og metoden hvilte på fysikere som i begynnelsen av 1900-tallet bøyde ioner i magnetfelt uten å tenke på gjødsel. Modellen de landet på, med en langsom og en rask del av nitrogenet i jorda, erstattet en enklere tanke: at det plantene ikke tok første året, var borte.`,
    { feil: "¹⁵N er radioaktivt, og derfor kan det spores.", rett: "¹⁵N er helt stabilt og finnes i kroppen din nå. Det spores fordi det *veier* mer. Radioaktive isotoper kan også brukes som merker, men da er det strålingen som måles. Nitrogen har ingen radioaktiv isotop som lever lenge nok: ¹³N er halvert på ti minutter." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange protoner, nøytroner og elektroner har et atom av ¹⁴N og ¹⁵N? Hvorfor reagerer de likt?", svar: "Begge har 7 protoner og 7 elektroner. ¹⁴N har 7 nøytroner, ¹⁵N har 8. Kjemien bestemmes av elektronene, og de er like." },
    { grad: 2, sp: "Regn ut *m/z* for N₂⁺ av ¹⁴N¹⁴N, ¹⁴N¹⁵N og ¹⁵N¹⁵N. Hvilken topp er størst for vanlig luft?", svar: "28, 29 og 30. 28 er klart størst (over 99 %)." },
    { grad: 3, sp: "En jordprøve har δ¹⁵N = 100 ‰. Regn ut hvor mange av 10 000 nitrogenatomer som er ¹⁵N.", svar: "R = 0,003676 · 1,100 = 0,004044. Andel: 0,004044 : 1,004044 = 0,00403. Omtrent 40 av 10 000 (mot 37 i lufta)." },
    { grad: 3, sp: "Nitrogenet som gikk til vannet fra tønna, var omtrent 1,4 kg.\na) Hvor mye nitrat er det? (N 14,0 g/mol, NO₃⁻ 62,0 g/mol.)\nb) Hvor mange kubikkmeter vann kan det løfte fra null til grensen for drikkevann, 50 mg/L?", svar: "a) 1,4 kg · 62,0 : 14,0 = 6,2 kg. b) 6 200 000 mg : 50 mg/L = 124 000 L = 124 m³." },
    { grad: 4, sp: "En avis skriver: «Forskere har bevist at 65 % av all kunstgjødsel tas opp av plantene.»\na) Finn tre ting i setningen som er sterkere enn det forsøket viser.\nb) Skriv en bedre setning på høyst 30 ord.", svar: "a) «Bevist» (målt i ett forsøk), «all kunstgjødsel» (bare merket nitrat, to kasser, ett sted, to vekster), «65 %» uten spredning og uten tid (61–65 % i løpet av 27 år, ikke første året). b) For eksempel: «I et fransk forsøk som varte i nesten tretti år, tok plantene opp 61–65 % av merket nitrat. Andre steder kan tallet være et annet.»" },
    { grad: 5, sp: "Du skal undersøke om nitratet i en bekk kommer fra kunstgjødsel, husdyrgjødsel eller kloakk. Kunstgjødsel har δ¹⁵N nær 0 ‰, husdyrgjødsel og kloakk ofte 8–20 ‰.\na) Lag en plan med prøvesteder og tider.\nb) Målingen gir 9 ‰. Hva kan du slutte, og hva kan du ikke?\nc) Hvilken annen kilde til informasjon ville du brukt for å skille husdyr fra kloakk?", svar: "a) Prøver over og under jordene, ved gårder og ved utløp fra hus, i ulike årstider og både i regn og tørt vær, med flere prøver per sted. b) Det kan være mest husdyrgjødsel eller kloakk, men også en blanding, for eksempel av 0 og 18 ‰. Bakterier som bruker nitrat, øker også δ¹⁵N i det som er igjen. Tallet alene avgjør ikke. c) Stoffer som bare finnes i kloakk, for eksempel koffein, legemidler eller kunstige søtstoffer (målt med HPLC-MS), eller kart over ledninger og gjødsling." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6218", antall: 0, inn: [
    `Analyseoppgaver ligner kryssord. Du begynner ikke øverst til venstre, men der du er sikrest. Skriv ned hva hver opplysning *utelukker*. Det er lettere å stryke enn å gjette.`,
    { tab: [["Du får vite …", "Skriv straks ned"], ["M er et partall", "ingen eller to N"], ["M og M + 2 som 3 : 1", "ett kloratom"], ["IR: sterk ved 1700–1750", "C=O"], ["IR: bred ved 3300", "alkohol"], ["IR: 2500–3300 *og* 1710", "karboksylsyre"], ["NMR: triplett og kvartett", "etylgruppe"], ["NMR: én singlett", "alle H er like"], ["TLC: to flekker", "minst to stoffer"]] },
    { eks: "Et ukjent stoff har én flekk på TLC. MS: molekylion ved 58, sterk topp ved 43. IR: sterkt bånd ved 1715, ikke noe bredt over 3000. NMR: én singlett ved 2,2 ppm. Finn stoffet, og si hva hver metode bidro med.", navn: "Fire metoder, ett svar", los: ["**TLC:** Én flekk. Trolig ett stoff, så spektrene gjelder det samme.", "**MS:** M = 58. 58 − 43 = 15, en CH₃ har falt av. Butan, propanal og propanon passer alle med 58.", "**IR:** C=O. Butan er ute.", "**NMR:** Bare ett slags H, ved C=O. Propanal ville gitt tre signaler, ett av dem nær 10 ppm.", "**Svar:** Propanon. Legg merke til at ingen av metodene kunne ha gitt svaret alene."] },
    `### To svar på samme spørsmål

*«Hvorfor går stoff A lenger enn stoff B på en silikaplate?»*`,
    { les: "Middels svar", tekst: `Stoff A er mer upolart og blir derfor ikke tiltrukket så mye av silikaen. Derfor går det lenger.` },
    { les: "Godt svar", tekst: `Silikaen er den stasjonære fasen og har polare OH-grupper på overflaten. Molekylene veksler hele tiden mellom å være festet til den og å være løst i væsken som beveger seg. B har en OH-gruppe og kan danne hydrogenbindinger til silikaen, så B er festet en større del av tiden. A har bare en etergruppe, som kan ta imot, men ikke gi, hydrogenbindinger. A er løst en større del av tiden og blir med lenger. $R_f$ er altså et mål på hvor stor del av tiden stoffet er i bevegelse. Med en mer polar væske ville begge gått lenger.` },
    `Det første svaret er riktig, men stopper ved ordet «upolart». Det andre sier hvilke krefter det er, og hvorfor det påvirker *farten*. Det bruker også ordene stasjonær og mobil, som er det spørsmålet egentlig prøver.

### Fire feller

- **Å lese IR som MS.** I IR er *dalene* signalet. I MS er det toppene.
- **Å måle $R_f$ fra kanten av platen.** Mål fra startlinjen, og til midten av flekken.
- **Å telle H-atomer i stedet for slag.** Symmetri gir færre signaler.
- **Å lese av utenfor kalibreringskurven.** Fortynn, og gang tilbake.

### En oppgave, tatt sakte

*«En prøve på 5,00 mL blod blandes med indre standard. Arealet for etanol er 48, og for standarden 80. En kjent prøve med 1,00 ‰ ga 75 og 75. Finn promillen.»*

**Hvorfor ikke bare bruke 48?** Fordi mengden som ble sprøytet inn, kan være ulik. **Forholdene:** Kjent prøve: 75 : 75 = 1,00 for 1,00 ‰. Ukjent: 48 : 80 = 0,60. **Svar:** 0,60 ‰. **Kontroll:** Hadde vi brukt 48 : 75 direkte, ville svaret blitt 0,64 ‰. Forskjellen er liten, men i en rettssak kan den bety noe. **Grensen** for å kjøre bil i Norge er 0,2 ‰.

Legg merke til at oppgaven oppga 5,00 mL. Det tallet trenger du ikke. Eksamensoppgaver har av og til slike tall, og det er ikke en felle, men et spørsmål om du vet hva du gjør.

### Hvor sikkert er sikkert nok?

Et laboratorium som måler alkohol i blod for politiet, gir aldri fra seg ett tall fra én måling. Det kjører prøven to ganger, gjerne på to ulike kolonner, sammen med blanke prøver og kjente prøver, og trekker fra en sikkerhetsmargin før svaret sendes. Slik skal den som er uskyldig, ikke dømmes av en måleusikkerhet. Når du får en analyseoppgave, kan du bruke den samme sjekklisten: Er det en blindprøve? En kjent prøve? To metoder? Er usikkerheten oppgitt? Mangler noe, har du funnet noe å skrive om.

### Fraktbrevet

Niende linje er fylt ut med blyant, så å si: Mottakerne er planter, jord, vann og luft, i omtrent de forholdene vi har funnet. Det var svaret på det første spørsmålet fra kapittel 1.

Omtrent 650 mol nitrogen havnet altså i planter. Der ble de ikke liggende. Noen dyr spiste plantene, og noen mennesker spiste dyrene. Det nitrogenet du består av nå, omtrent halvannet til to kilo, har vært gjennom noe lignende. I neste kapittel følger vi det siste stykket, inn i proteiner og DNA.`
  ], oppg: [
    { grad: 1, sp: "Regn ut $R_f$ for en flekk som er gått 4,5 cm når fronten er gått 6,0 cm.", svar: "0,75." },
    { grad: 2, sp: "Et stoff har M = 45, et oddetall. IR viser to topper rundt 3300. Høyeste topp i MS er 30. Hva kan det være?", svar: "Etanamin (etylamin), CH₃CH₂NH₂: oddetall gir nitrogen, to N–H gir NH₂, og 30 er CH₂NH₂⁺." },
    { grad: 3, sp: "Hvilket stoff med formelen C₂H₆O har bare ett signal i ¹H-NMR? Hvordan ser IR-spekteret ut over 3000?", svar: "Metoksymetan, CH₃OCH₃. Det er ikke noe bredt O–H-bånd rundt 3300, bare C–H rett under 3000." },
    { grad: 3, sp: "En kalibreringskurve er areal = 2,40 · c, med c i mg/L, målt for 0–50 mg/L. En prøve er fortynnet 20 ganger og gir arealet 84. Finn konsentrasjonen i den opprinnelige prøven.", svar: "84 : 2,40 = 35 mg/L, som er innenfor området. 35 · 20 = 700 mg/L." },
    { grad: 4, sp: "Julie og Ravn vil vite om omkrystalliseringen hjalp. De har TLC, IR og smeltepunkt til rådighet. Lag en tabell over hva hver metode kan og ikke kan oppdage av salisylsyre, vann og filterpapir i produktet.", svar: "TLC: ser salisylsyre (egen flekk), ikke vann, ikke papir (blir på startlinjen eller løses ikke). IR: ser vann og mye salisylsyre som bredt O–H, men små mengder drukner. Smeltepunkt: senkes og blir bredere av salisylsyre og fukt, men uløselig papir påvirker lite. Ingen av metodene ser alt, og sammen dekker de det meste. (Papir oppdages best ved å løse prøven og se etter rester.)" },
    { grad: 5, sp: "Finn strukturen til X. TLC: én flekk. MS: M = 102. IR: 1735 (sterk), ingen O–H. NMR: 0,95 ppm (3 H, triplett), 1,65 ppm (2 H, seks topper), 2,05 ppm (3 H, singlett), 4,0 ppm (2 H, triplett). Når X kokes med lut og blandingen surgjøres, lukter det eddik.\na) Finn strukturen.\nb) Skriv likningen for hydrolysen med lut.\nc) Lag et forslag til hvordan X kan syntetiseres, og hvilken metode du ville brukt for å kontrollere produktet først.", svar: "a) Propyletanoat, CH₃COOCH₂CH₂CH₃ (102). Ester fra IR, CH₃CO fra singletten ved 2,05, OCH₂ som triplett ved 4,0 og propylkjede fra resten. Eddiklukten bekrefter etansyre. b) CH₃COOC₃H₇ + OH⁻ → CH₃COO⁻ + C₃H₇OH. c) Etansyre og propan-1-ol med litt svovelsyre og tilbakeløp, vask med natron, tørk og destiller. Kontroller først med TLC eller GC (ett stoff?), så IR (er O–H borte?)." }
  ] }
  ],
  sam: [
    "I **kromatografi** fordeler stoffene seg mellom en stasjonær og en mobil fase. $R_f$ og retensjonstid sier hva det *kan* være, og arealet sier hvor mye.",
    "En **kalibreringskurve** av kjente prøver gjør areal om til konsentrasjon.",
    "**MS**: molekylionet gir massen, avstandene gir bitene. **IR**: bredt over 2500 og sterkt ved 1700.",
    "**NMR**: antall signaler, areal, skift og n + 1.",
    "Ingen metode er sikker alene. Kombiner metoder som svikter på ulike måter.",
    "Merket nitrogen, ¹⁵N, viste at det meste av nitratet gikk til planter, men at en del ble i jorda i flere tiår."
  ], samf: fraktbrev(9) }
]];
}
