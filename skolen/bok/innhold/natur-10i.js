/* Naturfag 10, kapittel 9: eksamen. Formen er slått opp hos Utdanningsdirektoratet i desember 2026: muntlig-praktisk eksamen med forberedelsesdel, laget lokalt. Målingene i eksemplene, elevsvarene og søknadene er laget for boka. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, LILLA, BRUN, LAVA, TUFF, HAV, P, C, E, R, G, TX, strek, pil, fig, seri, flytkort, diagram } = BOKER["natur-10"].v;
const komite = () => { const hode = (x, y, f, h) => C(x, y, 17, f, 2.4) + P(`M${x - 18} ${y - 3}C${x - 20} ${y - 26} ${x + 20} ${y - 26} ${x + 18} ${y - 3}C${x + 10} ${y - 13} ${x - 8} ${y - 14} ${x - 18} ${y - 3}Z`, h, 1.8); return fig(640, 250, `<rect width="640" height="250" rx="6" fill="#eef1f3"/>` + R(24, 20, 214, 118, "#fff", 3, 2.4) + strek("M46 116H216M46 116V40", S, 2) + strek("M52 108C90 104 100 90 122 72C150 52 180 48 210 46", GRONN, 3.4) + seri(4, i => C(70 + i * 42, [105, 82, 56, 47][i], 4.6, GRONN, 1.4))
  + P("M262 250V196C262 168 282 156 302 156C322 156 342 168 342 196V250Z", "#5b8fc4", 2.4) + hode(302, 134, "#e2b08a", "#4a3527") + strek("M272 190L241 129", S, 15) + strek("M272 190L241 129", "#5b8fc4", 10.5) + P("M400 206H628V220H400Z", "#b98f63", 2.4) + strek("M416 220V250M612 220V250", S, 3) + [[440, "#8aa77a", "#f0cfae", "#8a8d92"], [514, "#c98b7d", "#a87450", "#23262b"], [588, "#8c86b5", "#edc5a0", "#b5703c"]].map(([x, f, h, k]) => P(`M${x - 34} 206V190C${x - 34} 168 ${x - 18} 160 ${x} 160C${x + 18} 160 ${x + 34} 168 ${x + 34} 190V206Z`, f, 2.4) + hode(x, 138, h, k)).join("") + G(514, 200, 1, P("M-24 4L-18 -8H22L26 4Z", "#fff", 1.8)), "En elev står ved en plansje med en graf og snakker til tre personer bak et bord", 580); };
const bygd = () => fig(640, 172, [[8, "forberedelse", "tema, notater,\nplan", "#fdf0c8"], [222, "praktisk del", "gjøre, vise,\nmåle", "#e3eed3"], [436, "samtale", "forklare, drøfte,\nsvare", "#dbe8f5"]].map(([x, a, b, f], i) => R(x, 8, 190, 112, f, 8, 2.2) + TX(x + 95, 42, a, { s: 19 }) + TX(x + 95, 74, b, { s: 17, v: 500 }) + (i ? pil(x - 22, 64, x - 4, 64, S, 2.8) : "")).join("") + strek("M222 140H626M222 132v16M626 132v16", S, 2) + TX(424, 164, "den karakteren bygger på", { s: 17 }), "Tre bokser: forberedelse, praktisk del og samtale. De to siste er det karakteren bygger på", 600);
const kopper = () => { const k = a => [0, 5, 10, 15, 20].map(t => [t, 20 + 50 * Math.exp(-a * t)]); return diagram({ x: [0, 20, 5], y: [30, 80, 10], xn: "tid (min)", yn: "temperatur (°C)", b: 460, h: 280, L: 40, serier: [{ p: k(.02), f: BLA, feil: 1, navn: "med lokk", sted: [16.4, 63] }, { p: k(.035), f: ROD, feil: 1, navn: "uten lokk", sted: [12, 46] }], alt: "To kopper vann som starter på 70 grader. Etter 20 minutter er den med lokk 53,5 grader og den uten 44,8. Usikkerheten er pluss minus 1 grad" }); };
const nettverk = () => { const X = 320, Y = 176, l = [["kunnskap", 320, 26, "#e4e0f2"], ["stoffer", 510, 66, "#f3d3c8"], ["energi", 574, 176, "#fdf0c8"], ["klima", 510, 286, "#cfe6f2"], ["livet", 320, 326, "#e3eed3"], ["jorda", 130, 286, "#e8d9c0"], ["kroppen", 66, 176, "#f6cfd8"], ["teknologi", 130, 66, "#dbe8f5"]]; return fig(640, 352, strek("M510 66L574 176L510 286L320 326M130 286L510 286M130 66L510 286M66 176L320 326M130 66L320 26", GRA, 1.6, 'stroke-dasharray="6 6"') + l.map(([, x, y]) => strek(`M${X} ${Y}L${x} ${y}`, S, 2)).join("") + l.map(([t, x, y, f]) => R(x - 58, y - 21, 116, 42, f, 8, 2.2) + TX(x, y + 6, t, { s: 18 })).join("") + E(X, Y, 74, 40, "#5a5661", 2.6) + TX(X, Y + 7, "Surtsey", { s: 21, f: "#fff" }), "Et nett med Surtsey i midten og åtte temaer rundt: kunnskap, stoffer, energi, klima, livet, jorda, kroppen og teknologi. Stiplede linjer binder noen av temaene sammen", 580); };
const OY = "M298 54L302 58L306 122L319 158L337 186L348 205L363 233L367 260L367 274L365 287L337 336L289 387L274 393L248 395L242 392L234 395L215 389L194 375L164 337L148 309L124 284L105 253L105 241L98 234L89 208L90 194L95 177L101 169L115 154L126 148L153 143L208 126L222 127L235 133L244 130L281 93Z", TUFFEN = "M95 177L101 169L115 154L126 148L153 143L208 126L222 127L235 133L262 137L285 150L312 168L332 196L336 216C332 240 318 262 300 270C286 274 272 262 268 250C262 236 246 232 236 238C222 246 214 262 205 282C196 290 184 290 182 276C184 250 196 214 186 194C170 176 130 176 108 186Z";
const elleve = () => { const fast = [[60, 60], [110, 96], [70, 132], [150, 58], [182, 118], [130, 158], [218, 70], [232, 150]], nye = [[96, 58], [148, 96], [98, 128], [58, 98], [170, 154], [200, 92], [252, 104], [184, 40], [226, 118], [120, 40], [88, 168]]; return fig(600, 214, R(8, 8, 296, 196, "#6b6470", 5, 2.2) + P("M34 40C90 14 220 12 272 56C300 98 282 168 226 188C150 202 70 194 40 160C20 122 14 70 34 40Z", "#86a864", 2) + fast.map(([x, y]) => R(x - 9, y - 9, 18, 18, "#fff", 1, 2.2)).join("") + nye.map(([x, y]) => C(x, y, 7, "#eeb43a", 2)).join("") + R(332, 62, 18, 18, "#fff", 1, 2.2) + TX(362, 77, "ruter forskerne måler", { s: 18, a: "start" }) + C(341, 122, 8, "#eeb43a", 2) + TX(362, 128, "elleve steder til", { s: 18, a: "start" }), "Et felt med planter sett ovenfra. Åtte hvite ruter måles alt. Elleve gule punkter er lagt mellom dem", 540); };
const siste = () => { const k = .72; return fig(640, 300, R(0, 0, 640, 300, "#c3dce8", 6, 0) + `<g transform="translate(20 4) scale(${k})">` + P(OY, "#d4e4ea", 2.6, "#4d6470", 'stroke-dasharray="9 7"') + P(TUFFEN, TUFF, 2.8, "#6d5632") + "</g>" + strek("M246 128L352 96", S, 1.8) + TX(358, 102, "det som er igjen av tuff", { s: 18.5, a: "start" }) + strek("M268 236L352 214", S, 1.8) + TX(358, 220, "kysten i 2019", { s: 18.5, a: "start" }), "Kart over Surtsey om lang tid. Bare den harde tuffen er igjen. Kystlinjen fra 2019 er stiplet utenfor", 560); };
BOKER["natur-10"].mer = [...(BOKER["natur-10"].mer || []), () => [
{ navn: "Å vise hva du kan", f: komite(), laer: [
    "bruke forberedelsestiden på det som hjelper mest",
    "gjennomføre et forsøk mens du forklarer hva du gjør, og hvorfor",
    "bygge et muntlig svar, og bruke spørsmål til å vise mer",
    "legge fram en faglig sak for noen som skal ta en beslutning"
  ], inn: [
    `En komité på Island leser søknadene om å få gå i land på Surtsey. Mange får et spørsmål tilbake før de får svar. *Hvorfor akkurat der? Hva gjør dere hvis det ikke går? Hva vet dere alt?* De som svarer godt, er sjelden dem som har de lengste søknadene. Det er dem som har tenkt på spørsmålet før det kom.

En eksamen i naturfag på 10. trinn ligner mer på det enn du kanskje tror. Den er **muntlig-praktisk med forberedelsesdel**. Du får et tema, du gjør noe med hendene, og du snakker med to voksne som kan faget og er nysgjerrige på hva du kan.`
  ], del: [
  { navn: "Slik er den bygd", inn: [
    `Bare noen trekkes ut i naturfag. Eksamenen er *lokal*. Det betyr at skolen eller kommunen lager den, og at detaljene er ulike fra sted til sted. Dette er felles (per desember 2026):

- Du får vite hvilket fag du er trukket ut i, minst 48 timer før.
- Eksamenen varer inntil 45 minutter for hver elev. Noen steder arbeider dere i par eller gruppe, men hver får sin egen karakter.
- Det er to sensorer. Minst én kommer utenfra, og den andre er ofte læreren din.`,
    { f: bygd(), t: "De tre delene. Forberedelsen teller ikke i seg selv, men du merker den i de to andre." },
    `Hvor lang forberedelsestiden er, hvilke hjelpemidler som er lov, og om du kan bruke nett eller kunstig intelligens, sier **læreren din**. Spør tidlig. På nettsidene til Utdanningsdirektoratet (udir.no) ligger reglene som gjelder for alle.

Eksamenen prøver deg i *målene etter 10. trinn*. De dekker alt du har lært på ungdomsskolen, også det fra åttende og niende.

### Hva er det de ser etter?

Ikke hvor mange ord du kan. Sensorene spør seg omtrent dette:

- **Forstår** du, eller gjengir du? Kan du bruke det på et eksempel du ikke har sett?
- **Begrunner** du? Kommer det et «fordi» av seg selv?
- **Gjør** du det praktiske trygt og nøyaktig, og vet du hvorfor?
- **Vurderer** du? Sier du hvor sikkert noe er?
- **Kobler** du? Ser du at det samme prinsippet dukker opp flere steder?

### Forberedelsen

Det vanligste er å bruke hele tiden på å lese og skrive en tale. En tale er skjør. Glemmer du én setning, stopper alt. Bygg heller et stillas.`,
    { tab: [["Del av tiden", "Gjør"], ["1/6", "Les oppgaven to ganger. Understrek verbene: *undersøk, forklar, drøft*."], ["1/3", "Finn tre hovedpunkter, og ett eksempel til hvert."], ["1/4", "Planlegg det praktiske: utstyr, risiko, hva du venter å se."], ["1/6", "Skriv fem spørsmål du *ikke* vil ha. Finn svarene."], ["1/12", "Si det høyt én gang. Ta tiden."]] },
    { regel: "**Ett kort, ikke fem ark.** Skriv stikkord, ett tall med år, én tegning du kan lage på tavla, og første setning. Første setning er den eneste du skal kunne utenat.", navn: "Notatene" },
    { eks: "Temaet er «Klima i endring». Lag et kort.", navn: "Eksempel: et kort som virker", los: ["**Første setning:** «Jeg skal vise hvordan vi vet at det er vi som varmer opp jorda, og hva vi *ikke* vet.»", "**Punkt 1, mekanisme:** Varmestråling ut, CO₂ tar opp og sender noe tilbake. Tegn: sol, jord, piler.", "**Punkt 2, bevis:** 317 ppm i 1960, 427 i 2025. Isotoper viser at karbonet kommer fra gammelt plantemateriale.", "**Punkt 3, usikkert:** hvor mye skyene forsterker. Hva vi velger, er det største spørsmålet.", "**Kobling:** Måkene på Surtsey. Nitrogen og karbon i ring.", "**Spørsmål jeg ikke vil ha:** «Er ikke klimaet alltid i endring?» *Ja, men årsaken kan spores hver gang, og nå er farten høyere.*", "**Hva er bra med kortet?** Det har en retning. Tallene har år. Den vanskelige innvendingen er alt tenkt gjennom."] },
    `Får du et tema du synes er vanskelig, så begynn med det du er tryggest på, og bygg derfra. Et tema er stort nok til at du kan velge vei. Det er lov å si: «Jeg har lagt mest vekt på …».`,
    { gjor: "Velg ett kapittel i boka du liker, og ett du ikke liker.\n\n1. Lag et kort til hvert av dem. Bruk ti minutter på hvert.\n2. Gi det første til en medelev. Hen stiller tre spørsmål.\n3. Skriv ned det spørsmålet du ikke klarte. Det er det mest verdifulle på hele arket.\n4. Gjenta med det andre om en uke.", navn: "Øv: To kort" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre deler består eksamenen av?", svar: "Forberedelse, praktisk del og samtale." },
    { grad: 2, sp: "En oppgave lyder: «Undersøk hvordan overflaten påvirker farten på en reaksjon, og forklar resultatet med partikler.» Hvilke verb er det, og hva krever de av deg?", svar: "«Undersøk» krever et forsøk der du endrer én ting og måler en annen. «Forklar» krever en mekanisme: Flere partikler er på overflaten, så det blir flere kollisjoner i sekundet." },
    { grad: 3, sp: "Temaet er «Kroppens forsvar». Skriv første setning, tre punkter og ett eksempel til hvert.", svar: "For eksempel: «Jeg skal vise hvordan kroppen husker en sykdom, og hvordan vi kan gi den minnet uten sykdommen.»\n1. Tre linjer. Eksempel: en flis i fingeren.\n2. Hukommelse. Eksempel: de gamle på Færøyene i 1846.\n3. Vaksine og flokkimmunitet. Eksempel: meslinger, 1 − 1/15 ≈ 93 prosent." },
    { grad: 4, sp: "Skriv fem spørsmål du ikke vil ha om temaet «Energi». Svar kort på det vanskeligste.", svar: "For eksempel: Hva er forskjellen på energi og effekt? Hvorfor kan ikke virkningsgraden være over 100 prosent? Hva betyr energikvalitet? Er vindkraft bra for naturen? Kan energi bli borte?\nDet siste: «Nei, men den blir spredt ut som varme ved lav temperatur, og da får vi ikke gjort noe nyttig med den. Når vi sier at vi bruker opp energi, mener vi egentlig at vi bruker opp kvaliteten.»" }
  ] },
  { navn: "Gjøre og si på en gang", inn: [
    `I den praktiske delen er det lett å bli stille. Hendene arbeider, og munnen venter. Men sensor kan ikke se hva du tenker. En god regel er å si tre ting for hvert steg: **hva** du gjør, **hvorfor**, og **hva du venter**.

Her er et forsøk nesten alle skoler kan sette opp: *Undersøk hva som påvirker hvor fort vann kjølner.* To elever har gjort nøyaktig det samme, og fikk de samme tallene.`,
    { f: kopper(), t: "To like kopper med 2 dl vann. Den ene har lokk. (Målingene er laget for boka. Strekene viser ±1 °C.)" },
    { les: "Middels besvarelse", tekst: "«Jeg har to kopper med varmt vann, og så måler jeg temperaturen. Den ene har lokk. Så ser vi at den med lokk holder seg varmest. Etter tjue minutter er den 53 grader og den andre er 45. Så lokk er bra, for da slipper ikke varmen ut. Feilkilder kan være at jeg leste feil på termometeret.»" },
    { les: "God besvarelse", tekst: "«Jeg vil finne ut hvor mye fordampingen har å si. Derfor er alt likt: koppen, mengden, starttemperaturen og plassen på bordet. Bare lokket er ulikt. Hypotesen min er at den uten lokk kjølner fortest i starten, for da fordamper det mest.\n\nEtter tjue minutter er det 53,5 mot 44,8 grader. Forskjellen er nesten ni grader, og usikkerheten er én, så den er ekte her. Men jeg har bare én kopp av hvert slag. Jeg ville gjentatt det tre ganger.\n\nForklaringen er at de raskeste vannmolekylene forlater overflaten og tar med seg energi. Med lokk blir vanndampen fanget og slår seg ned igjen. Det er det samme som når du svetter. Og det er grunnen til at brannfolkene på Heimaey brukte vann på lavaen: Hver kilo som fordampet, tok med seg mye mer varme enn den som bare ble varm.»" },
    { regel: "- **Spørsmålet** er presist: Ikke «hva skjer», men «hvor mye har fordampingen å si».\n- **Variablene** er nevnt, med grunnen til at de holdes like.\n- **Tallet** er sammenlignet med usikkerheten.\n- **Begrensningen** er ekte, ikke en plikt. «Jeg kan ha lest feil» sier ingenting om *dette* forsøket.\n- **Mekanismen** er på partikkelnivå.\n- **Koblingen** går til noe helt annet, og den stemmer.", navn: "Hva skiller dem?" },
    `Den gode besvarelsen er ikke perfekt. Den er bare *tenkt gjennom*. Og den middels er ikke dårlig: Målingen er riktig, og konklusjonen er rimelig. Alt som mangler, er noe eleven sannsynligvis kan, men ikke sa.

### Når det går galt

Forsøk svikter. Lampen lyser ikke, fargen blir feil, tallet er umulig. Det er ikke slutten på eksamenen. Det er kanskje den beste sjansen du får.`,
    { eks: "Du skal måle strømmen i en krets, og amperemeteret viser 0. Hva sier og gjør du?", navn: "Eksempel: feilsøking høyt", los: ["**Si det:** «Den viser null. Det betyr at det ikke går strøm, eller at jeg måler feil.»", "**Del i to:** «Først sjekker jeg om kretsen er sluttet. Lampen er mørk, så feilen er trolig i kretsen og ikke i måleren.»", "**Prøv én ting om gangen:** «Jeg bytter batteriet. Fortsatt mørk. Jeg bytter ledningen her. Der.»", "**Forklar:** «Det var brudd i ledningen. Da er det ingen vei for elektronene, og strømmen er null overalt, ikke bare der bruddet er.»", "**Går det ikke?** «Jeg får det ikke til å virke, men hadde det virket, ville jeg ventet omtrent 0,2 ampere, fordi …» Det er et godt svar."] },
    `### Sikkerhet er en del av faget

Ta på brillene *før* du blir bedt om det, og si hvorfor. Vet du ikke om noe er farlig, så spør. Det trekker ikke ned. Å ikke spørre kan gjøre det.`,
    { tab: [["Risiko", "Hva du gjør", "Hvis det skjer"], ["varmt vann", "stå, ha tørre hender, bruk hank", "kjøl i 20 minutter"], ["syre eller base", "briller, fortynn: syre i vann", "skyll i 30 minutter"], ["glass", "ikke press, rydd bort", "ikke bruk hendene på skår"], ["strøm", "bare batteri", "koble fra først"]] }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre ting sier du for hvert steg i et forsøk?", svar: "Hva du gjør, hvorfor du gjør det, og hva du venter å se." },
    { grad: 2, sp: "Gjør setningen bedre: «En feilkilde kan være at jeg gjorde noe feil.» Bruk forsøket med koppene.", svar: "For eksempel: «Koppene sto ikke like langt fra vinduet. Trekk ville kjølt den nærmeste raskere, og det kan ha gjort forskjellen større enn den egentlig er.»\nEn god feilkilde er konkret, og du sier hvilken vei den drar resultatet." },
    { grad: 3, sp: "Regn ut hvor mye varme koppen med lokk mistet på tjue minutter (2 dl vann, fra 70 til 53,5 °C, 4,2 kJ per kilo og grad). Hvor mye mistet den andre? Hva forteller forskjellen?", svar: "Med lokk: 0,2 kg · 4,2 · 16,5 ≈ 13,9 kJ.\nUten: 0,2 · 4,2 · 25,2 ≈ 21,2 kJ.\nForskjellen, omtrent 7 kJ, er for det meste varmen som fulgte med vanndampen." },
    { grad: 4, sp: "Forsøket ditt gir det motsatte av hypotesen: Koppen *med* lokk ble kaldest. Skriv det du sier til sensor.", svar: "For eksempel: «Dette er det motsatte av det jeg ventet. Enten er hypotesen feil, eller så er noe annet ulikt. Jeg kjenner at lokket er av metall og var kaldt. Det kan ha tatt opp varme i starten. Koppen kan også ha vært fylt med litt mindre vann. Jeg ville varmet lokket først og veid vannet, og gjort det om igjen. Får jeg det samme tre ganger, må jeg forkaste hypotesen.»\nDet viktige er å ikke skjule resultatet og ikke gi opp." },
    { grad: 5, sp: "Lag en praktisk oppgave til temaet «Sirkulær økonomi» eller «Naturlig utvalg» som kan gjøres på 15 minutter med ting fra et klasserom. Skriv hva eleven skal gjøre, hva som er lett å gjøre feil, og to spørsmål som skiller et middels fra et godt svar.", svar: "Eksempel, naturlig utvalg: 40 papirbiter i to farger på et farget underlag. En «fugl» plukker så mange som mulig på ti sekunder. De som er igjen, får avkom av samme farge. Fire runder.\nLett å gjøre feil: å velge farge med vilje, og å glemme å telle mellom rundene.\nSpørsmål: «Hvem bestemte at den fargen skulle bli vanlig?» (Et godt svar sier at ingen gjorde det, utvalget skjedde fordi de andre ble tatt.) «Hva mangler i modellen?» (Mutasjoner, og at arven ikke er så enkel.)" }
  ] }
,
  { navn: "Samtalen", inn: [
    `Når det praktiske er gjort, begynner samtalen. Noen tror den er et forhør der hvert spørsmål er en felle. Det er omvendt. Sensor prøver å finne ut hvor langt du når, og da må spørsmålene bli vanskeligere til du ikke kan svare. Å ikke klare det siste spørsmålet er altså et tegn på at det gikk bra.

### Tre trinn i et svar

Et godt muntlig svar er som en trapp. Du kan stoppe på hvert trinn, og du kan bli spurt om å gå ett opp.

1. **Svar** på spørsmålet, kort, i første setning.
2. **Forklar** hvorfor.
3. **Bruk** det på et eksempel, eller si hva som er usikkert.`,
    { eks: "Sensor: «Hvorfor hjelper ikke antibiotika mot influensa?» Bygg svaret i tre trinn.", navn: "Eksempel: trappa", los: ["**Svar:** «Fordi influensa er et virus, og antibiotika virker på bakterier.»", "**Forklar:** «Antibiotika angriper deler som bakterier har, for eksempel celleveggen. Et virus er ikke en celle. Det bruker våre egne celler til å lage kopier.»", "**Bruk:** «Tar jeg det likevel, dreper jeg de nyttige bakteriene som tåler minst, og de som tåler mest, får plassen. Det er naturlig utvalg.»", "Stopp der. Tre setninger er nok til at sensor kan velge vei: til resistens, til virus eller til evolusjon."] },
    `### Når du ikke vet

«Det vet jeg ikke» er et ærlig svar, men det lukker døra. Prøv heller en av disse:

- «Det husker jeg ikke, men jeg kan resonnere meg fram. Jeg vet at …»
- «Kan du spørre på en annen måte?»
- «Jeg er sikker på denne delen, og usikker på den andre.»
- «Jeg gjetter at det er …, fordi …. Hvordan kunne jeg sjekket det?»

Den siste er det en forsker ville sagt.

Her svarer to elever på det samme spørsmålet, som ingen av dem har øvd på.`,
    { les: "Middels svar", tekst: "Sensor: «Surtsey synker noen millimeter i året. Hvorfor?»\n\n«Det er vel fordi havet stiger. Eller kanskje platene. Jeg har ikke lest om det.»\n\nSensor: «Hva med det øya er laget av?»\n\n«Den er laget av lava og aske.»\n\nSensor: «Kan det ha noe å si?»\n\n«Ja, kanskje. Aske er jo ganske løst.»" },
    { les: "Godt svar", tekst: "Sensor: «Surtsey synker noen millimeter i året. Hvorfor?»\n\n«Det har jeg ikke lest om, så jeg må resonnere. Den kan synke, eller havet kan stige, og jeg ville skilt dem med GPS, for den måler ikke mot havet. Hvis den virkelig synker, tenker jeg på hva den er laget av. Aske har mye luft mellom kornene, og når den blir presset av vekten over, pakker den seg. Den er dessuten varm, og stein trekker seg litt sammen når den kjølner. Da ville jeg ventet at den sank fortest i starten.»\n\nSensor: «Det gjorde den. Femten til tjue centimeter i året de første årene.»\n\n«Da passer det bedre med pakking og avkjøling enn med platene, for de går jevnt.»" },
    `Se på det første svaret en gang til. Eleven sa faktisk det riktige: *aske er ganske løst*. Men det kom som et svar på det tredje spørsmålet, og ble ikke brukt til noe. Den andre visste ikke mer. Hen tenkte høyt, foreslo en måling, sa hva hen ventet å se, og brukte svaret fra sensor til å velge mellom to forklaringer.

Det er dette som skiller. Ikke hvor mye du husker, men hva du *gjør* med det du husker.

### Koblinger

Naturfag er ikke åtte kapitler. Det er noen få ideer som dukker opp overalt.`,
    { f: nettverk(), t: "Boka som nett. De stiplede linjene er bare noen av koblingene. Tegn dine egne." },
    { tab: [["Ideen", "Dukker opp i"], ["**halvering**", "kalium-40, koffein, medisin"], ["**utvalg**", "finker, resistens, B-celler"], ["**noe inn, noe ut**", "karbon, arter på en øy, badekar, fisk"], ["**tilbakekobling**", "is og varme, insulin, doping"], ["**allmenning**", "silda, atmosfæren, antibiotika"], ["**mottakeren bestemmer**", "hormoner, radio, celler og virus"]], t: "Seks ideer som binder faget sammen." },
    `Klarer du å si «dette er det samme som …» én gang i løpet av samtalen, og det stemmer, har du vist noe ingen kan pugge.`
  ], oppg: [
    { grad: 1, sp: "Hva er de tre trinnene i et godt muntlig svar?", svar: "Svar, forklar og bruk." },
    { grad: 2, sp: "Svar i tre trinn: «Hvorfor er det kaldere om vinteren?»", svar: "Svar: Fordi jordaksen står på skrå, så vår halvkule er vendt bort fra sola om vinteren.\nForklar: Da står sola lavt, så den samme energien spres over et større areal, og dagen er kortere.\nBruk: Når vi har vinter, er det sommer i Australia. Hadde det vært avstanden til sola som bestemte, ville det vært vinter overalt samtidig." },
    { grad: 3, sp: "Finn en kobling mellom hvert par, og si hva som er likt:\na) en B-celle og en bakterie som tåler antibiotika\nb) atmosfæren og et badekar\nc) en røykvarsler og en værstasjon", svar: "a) Begge blir vanligere fordi de passet til situasjonen. De fantes før, ble valgt ut og kopiert.\nb) Mengden kommer an på hva som renner inn og ut. Den øker så lenge det går mer inn enn ut, også hvis kranen skrus litt ned.\nc) Begge er kjeder med sensor og beskjed, og begge må si fra når de selv svikter." },
    { grad: 4, sp: "Sensor spør: «Hva er den største svakheten i naturvitenskapen?» Du har aldri tenkt på det. Skriv et svar på fem–seks setninger der du tenker høyt.", svar: "For eksempel: «Det må jeg tenke på. En svakhet er at den bare kan svare på spørsmål som kan undersøkes. Hva som er rett å gjøre, må vi finne ut på andre måter. En annen er at den drives av mennesker, som kan ta feil eller være for sikre, slik eksperten var da Cecilia Payne fant ut hva stjernene er laget av. Men den har en måte å rette seg selv på, og det er kanskje både svakheten og styrken: Den er aldri helt ferdig.»" },
    { grad: 5, sp: "Du er sensor. Temaet er «Genteknologi». Lag en rekke på fire spørsmål som blir stadig vanskeligere, der hvert bygger på det forrige. Skriv hva du ser etter i svaret på det siste.", svar: "For eksempel:\n1. Hva er et gen?\n2. Hvordan kan en bakterie lage insulin fra et menneske?\n3. Hva er forskjellen på å endre blodceller og å endre et befruktet egg?\n4. Bør det være lov å rette en sykdom i et befruktet egg hvis metoden en dag er helt trygg?\nI det siste ser jeg etter at eleven skiller fakta fra verdier, nevner at endringen arves, har minst ett argument på hver side og selv sier hva som er det sterkeste mot eget syn. Hva eleven mener, teller ikke." }
  ] },
  { navn: "Søknaden", inn: [
    `Du har skrevet åtte punkter gjennom boka: spørsmålet, stoffene, energien, karbonregnskapet, det levende, tiden, kroppen og teknikken. Nå skal de legges fram. Klassen er komiteen.

Det finnes et spørsmål som alltid blir stilt, og det sto nederst i punkt 8: *Hvorfor må du gå i land?* Her er tre svar.`,
    { les: "Søknad A", tekst: "«Vi er veldig interessert i Surtsey og vil gjerne oppleve den. Vi skal være forsiktige og ikke kaste søppel. Vi har lært mye om øya og tror det ville vært et minne for livet. Vi vil ta bilder og skrive om turen.»" },
    { les: "Søknad B", tekst: "«Vi vil finne ut om jorda er dypere under gamle reir enn under nye. Vi måler i femti punkter, og bruker reir med kjent alder. Vi trenger to dager i juli. Utstyret veier 6 kilo og blir renset etter reglene. Vi venter en forskjell på minst to centimeter, og måler med en usikkerhet på en halv. Resultatet legges ut med alle rådata. Det beste argumentet mot oss er at femti hull med en pinne forstyrrer jorda. Derfor bruker vi en på fire millimeter, og bare utenfor hekketiden.»" },
    { les: "Søknad C", tekst: "«Vi vil finne ut om jorda er dypere under gamle reir enn under nye.\n\nVi begynte med å planlegge en tur. Så gikk vi gjennom hvert punkt og spurte om det kunne gjøres uten oss. Plasseringen av reirene finnes på dronebilder fra tidligere ekspedisjoner. Forskerne som er der hvert år, stikker alt ned en pinne i faste ruter. De mangler bare tall fra elleve punkter for at vi skal kunne svare.\n\nVi søker derfor ikke om å gå i land. Vi søker om at noen som likevel skal dit i juli, måler elleve steder til. Det tar omtrent førti minutter. Vi har laget skjemaet, kartet og pinnen, og vi regner ut resultatet og deler det.\n\nHadde vi fått lov, ville vi ha elsket å dra. Men det er ikke en god nok grunn.»" },
    `Søknad A er ærlig, og den får nei. Den handler om søkerne, ikke om øya.

Søknad B er god. Den har et spørsmål, et mål på usikkerhet, en plan og et motargument. Den kunne fått ja.

Søknad C stiller det *samme* spørsmålet som B og får det samme svaret, uten et eneste nytt fotspor. Den som skrev den, har tatt vernet på alvor: Det sterkeste argumentet for å bli sluppet inn, er å ha undersøkt grundig om man kan la være.

Ikke alle spørsmål kan løses slik. Noen må ha støvlene i asken, og uten dem hadde vi ikke visst noe av det som står i denne boka. Men nå vet du hva de må ha tenkt gjennom først. Var det slik du svarte på punkt 8?`,
    { f: elleve(), t: "Kartet i søknad C. De hvite rutene blir målt uansett. Søkerne ber om elleve punkter til. (Laget for boka.)" },
    { regel: "1. **Saken i én setning:** Hva vil du vite?\n2. **Hvorfor det betyr noe,** også for dem som ikke er interessert i øyer.\n3. **Hvordan,** så nøyaktig at en annen kunne gjort det.\n4. **Hva det koster:** i penger, energi, forstyrrelse og risiko.\n5. **Hvor sikkert** svaret blir.\n6. **Det beste motargumentet,** og hva du svarer.\n7. **Hva du ber om.** Ikke mer enn du trenger.", navn: "En søknad på sju setninger" },
    { eks: "Komiteen spør: «Hva hvis dere ikke finner noen forskjell?» Lag et middels og et godt svar.", los: ["**Middels:** «Da har vi kanskje gjort noe feil, og så prøver vi igjen.»", "**Godt:** «Da vet vi også noe. Det betyr at forskjellen er mindre enn det vi kan måle, altså under omtrent én centimeter. Da stemmer ikke ideen om at reirene bygger jord år for år, og vi må se etter en annen forklaring, for eksempel at vinden flytter den. Vi publiserer det uansett. Ellers kommer noen andre til å gjøre det samme om igjen.»", "**Hva skiller dem?** Det første ser et resultat uten forskjell som en fiasko. Det andre vet at det er et svar, og sier hvor stort det måtte ha vært for å bli sett."] },
    { gjor: "**Forberedelse:** Samle de åtte punktene. Stryk alt som ikke hjelper komiteen med å bestemme seg. Skriv om til sju setninger og ett kort.\n\n**Praktisk del:** Vis én ting: et forsøk, en modell, et program eller en prøve av utstyret. Si hva, hvorfor og hva du venter.\n\n**Samtale:** Komiteen er tre medelever. De *må* stille disse spørsmålene, og ett eget:\n1. Hvorfor må du gå i land?\n2. Hva er du mest usikker på?\n3. Hva om du tar feil?\n\n**Vedtak:** Komiteen skriver ja, nei eller «ja, hvis …» med en begrunnelse på tre setninger. Begrunnelsen skal handle om søknaden, aldri om den som søker.\n\n**Bytt:** Alle skal sitte i komiteen minst én gang. Du lærer mest der.", navn: "Legg fram søknaden" }
  ], oppg: [
    { grad: 2, sp: "Hva er det viktigste som mangler i søknad A?", svar: "Et spørsmål som kan undersøkes. Den sier heller ikke hva andre får igjen for besøket." },
    { grad: 3, sp: "Søknad B sier at de venter en forskjell på minst to centimeter og måler med en usikkerhet på en halv. Hvorfor er det viktig å oppgi begge tallene?", svar: "Sammen viser de at undersøkelsen kan gi et svar. Var usikkerheten tre centimeter, ville en forskjell på to blitt borte, og turen ville vært bortkastet. Komiteen kan se det før noen reiser." },
    { grad: 4, sp: "Noen i komiteen sier: «Søknad C er for beskjeden. Forskning trenger folk som vil ut og se.» Svar for søkerne, og innrøm det som er riktig i innvendingen.", svar: "Riktig: Mange funn er gjort av noen som var der og la merke til noe ingen hadde spurt om, slik som da tuffen ble oppdaget i 1969. Et skjema med elleve punkter finner aldri det uventede.\nSvar: Men vi har et bestemt spørsmål, og de som drar, er trent til å se. Hvert nytt menneske er en risiko som ikke kan angres. Vi ber dem gjerne notere alt rart de ser ved de elleve punktene." },
    { grad: 5, sp: "Skriv et vedtak på fem setninger for *din egen* søknad, sett fra komiteens side. Vær streng og rettferdig.", svar: "Et godt vedtak nevner hva som er sterkt (spørsmålet, metoden), peker på én konkret svakhet, sier hva som må endres for å få ja, og bruker reglene for vernet som grunn. For eksempel: «Spørsmålet er klart og kan besvares. Metoden er gjennomførbar. Søkeren har ikke vist hvorfor det trengs tre personer. Vi gir ja til én, sammen med ekspedisjonen i juli, hvis utstyret er renset og godkjent. Rådata skal være åpne innen ett år.»" }
  ] },
  { navn: "Test deg selv", km: "KM13854 KM13855 KM13856 KM13861 KM13862 KM13864 KM13866 KM13868 KM13870 KM13871 KM13873 KM13874", inn: [
    `Her er det ingen nye forklaringer. Oppgavene er blandet fra hele boka, og flere av dem går på tvers av kapitlene, slik en samtale på eksamen gjør. Under finner du tre øvingseksamener. De er laget for boka, men bygd som den ekte.`,
    { tab: [["", "Tema", "Praktisk del"], ["**1**", "Varme på avveie", "Mål hvor fort vann kjølner i to ulike kopper. Regn ut varmetapet."], ["**2**", "Usynlige inntrengere", "Vis med terninger eller perler hvordan smitte sprer seg med og uten vaksine."], ["**3**", "Et signal fra en øde øy", "Send en melding med lys eller radio, og vis hvordan mottakeren merker en feil."]] },
    { regel: "**Øvingseksamen 1:** Hva er forskjellen på varme og temperatur? Hvorfor ble pumpene på Heimaey brukt på lavaen og ikke på byen? Hvorfor er varme ved 25 grader lite verdt? Hvor blir 90 prosent av varmen fra klimaendringene av?\n\n**Øvingseksamen 2:** Hvorfor var gamle folk på Færøyene trygge? Hva betyr R = 15? Hva er forskjellen på relativ og absolutt risiko? Bør en vaksine kunne påbys?\n\n**Øvingseksamen 3:** Hva er forskjellen på analogt og digitalt? Hvorfor kryptere? Hva har en synapse og en radio til felles? Hva bør et system gjøre når det blir stille?", navn: "Spørsmål til samtalen" },
    `**Slik bruker dere dem:** Tre personer: én er elev, to er sensorer. Tretti minutter forberedelse, ti minutter praktisk, ti minutter samtale. Sensorene lytter mer enn de snakker, og noterer i to kolonner: *Dette viste hen* og *Dette spurte vi ikke om*. Den andre kolonnen er til sensorene selv. Etterpå bytter dere.

Til slutt sier sensorene to ting: det sterkeste eleven gjorde, og det ene spørsmålet hen burde lese mer om. Ikke mer. En liste med ti feil hjelper ingen.

**Kvelden før:** Det finnes forsking på dette, og den er grei: Søvn fester det du har lært. Én time til med lesing er et dårligere valg enn én time til med søvn. Pakk sekken, legg kortet øverst, og gå til sengs. Er du så urolig at det ikke går, si det til noen. Lærere har sett det før.

**Om karakteren:** Den sier noe om hva du viste på tre kvarter en dag i juni. Den sier ikke hva du kan bli, og ikke hva du er verdt.

### Det som blir igjen

En dag er det bare den harde kjernen igjen av Surtsey. Strandarven, måkene, hytta og helikopterplassen er borte.`,
    { f: siste(), t: "Omtrent slik kan øya se ut når bølgene har tatt lavaen. Ingen vet nøyaktig når." },
    `Da finnes den likevel, som tall i en tabell, borekjerner i et lager, frø i en konvolutt og spor av støvler i en stein. Den ble født, den ble målt, og folk ble enige om å la den være i fred. Det siste var kanskje det vanskeligste.

Det finnes mye ingen vet om den ennå. Hvilke bakterier som lever på hundre meters dyp. Hva som skjer når måkene en gang flytter. Hvilken art som kommer til neste sommer. Noen må finne det ut, og noen må la det være. Nå vet du nok til å være med på begge deler, og til å spørre når noen andre bestemmer det for deg.`
  ], oppg: [
    { grad: 1, sp: "Hvilken idé er felles for disse: koffein i kroppen, kalium-40 i en stein og en medisin i blodet?", svar: "Halvering: En fast andel forsvinner i hvert tidsrom." },
    { grad: 2, sp: "En rapport sier: «Temperaturen var 21,3 °C.» Skriv tre ting du må vite for å bruke tallet.", svar: "For eksempel: hvor og når det ble målt, hvor stor usikkerheten er, og om sensoren sto i skyggen. Også hvor mange målinger det er snitt av." },
    { grad: 3, sp: "Hvor mye energi trengs for å varme 2 liter vann fra 8 til 98 °C? Bruk 4,2 kJ per kilo og grad. Hvor lang tid tar det med en kjele på 2000 W der 85 prosent går til vannet?", svar: "2 · 4,2 · 90 = 756 kJ.\nNyttig effekt: 0,85 · 2000 = 1700 W = 1,7 kJ/s.\nTid: 756 : 1,7 ≈ 445 s ≈ 7 minutter og 25 sekunder." },
    { grad: 3, sp: "Magnesium brenner i luft og blir magnesiumoksid. Balanser: Mg + O₂ → MgO. Aska veier mer enn metallet gjorde. Hvor kommer massen fra?", svar: "2 Mg + O₂ → 2 MgO.\nOksygen fra lufta er blitt en del av stoffet. Veier du også oksygenet, er massen den samme før og etter." },
    { grad: 4, sp: "En fjellrevbestand går fra 40 til 400 dyr på 20 år. En politiker sier at problemet er løst. Bruk genetikk, økologi og klima til å gi et mer nøyaktig svar.", svar: "Tallet er ti ganger så høyt, og det er bra.\nGenetikk: De 400 stammer fra få dyr. Variasjonen som gikk tapt, er ikke kommet tilbake, så bestanden tåler sykdom og endringer dårligere.\nØkologi: Den er avhengig av smågnagere, og av at rødreven ikke tar over.\nKlima: Med varmere vintre krymper snaufjellet, og rødreven kommer høyere opp.\n«Bedre» er riktig. «Løst» er det ikke, så lenge årsakene består og folk må hjelpe til." },
    { grad: 4, sp: "En influenser sier: «Vulkaner slipper ut mer CO₂ enn mennesker.» Vulkaner slipper ut noen hundre millioner tonn i året, mennesker omtrent 43 milliarder tonn. Regn ut forholdet med 400 millioner tonn, og nevn ett bevis til for at økningen kommer fra oss.", svar: "43 000 : 400 ≈ 108. Mennesker slipper ut omtrent hundre ganger så mye.\nBevis: Karbonet som er kommet til, har samme isotoper som gammelt plantemateriale, altså kull, olje og gass. Vulkansk karbon ser annerledes ut. Dessuten faller oksygenet i lufta i takt, slik det gjør når noe brenner." },
    { grad: 5, sp: "Velg tre av de seks ideene i tabellen «Seks ideer som binder faget sammen». Bruk hver av dem på noe som ikke står i boka.", svar: "For eksempel:\nHalvering: Skummet i et glass brus blir omtrent halvert i et fast tidsrom.\nNoe inn, noe ut: Antall elever på en skole: Det er stabilt når like mange begynner som slutter.\nAllmenning: Et felles kjøkken. Hver enkelt sparer tid på å la oppvasken stå, og alle taper.\nSjekk ideen: Er det virkelig samme mekanisme, eller ligner det bare? For skummet: Forsvinner en fast andel, eller et fast antall bobler?" },
    { grad: 5, sp: "Hva er det viktigste du har lært i naturfag på ungdomsskolen? Svar på ett minutt, høyt, som om sensor spurte. Skriv etterpå ned hvilken *begrunnelse* du brukte.", svar: "Her finnes det ingen fasit. Et godt svar velger én ting, begrunner den med et eksempel, og sier hva den brukes til. Et svar som ramser opp fem temaer, har ikke valgt." }
  ] }
  ],
  sam: [
    "Eksamenen er muntlig-praktisk og lages lokalt. Læreren din vet hva som gjelder hos dere, og udir.no har reglene som gjelder for alle.",
    "Forbered et stillas, ikke en tale: ett kort, tre punkter, og de fem spørsmålene du ikke vil ha.",
    "Si hva du gjør, hvorfor, og hva du venter. Et mislykket forsøk som blir forklart, er et godt forsøk.",
    "Et svar har tre trinn: svar, forklar, bruk. Vet du ikke, så tenk høyt.",
    "Den sterkeste saken er den der du selv har stilt de vanskeligste spørsmålene først."
  ],
  samf: flytkort([["spørsmål", "#fdf0c8"], ["metode", "#dbe8f5"], ["svar", "#e3eed3"], ["usikkerhet", "#e4e0f2"], ["mot-\nargument", "#f3d3c8"]], { alt: "Fem kort med piler: spørsmål, metode, svar, usikkerhet, motargument", h: 60, s: 17 })
}
]];
}
