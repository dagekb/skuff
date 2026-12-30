/* Kunst og håndverk 10, kapittel 6: Eget arbeid. Rammen, tabellene og hjelperne er forklart i kunst-10.js
   PROTOKOLLEN (funnet på, som resten av rammen): ført av husstellkonsulent Edle Ness. Første forsøk mandag 18. mars 1957, siste fredag 14. juni 1957. 84 forsøk.
   Ni navn: Gunvor Aune, Margit Strand, Inga Nilsen, Karen Lie, Astrid Holm, Solveig Tveit, Else Bakken, Randi Olsen, Hjørdis Vik. Bare initialer: T.F., B.K. og L.M. (T.F. = Tora Fjeld kommer på siste side i 6D.) */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, FINER, STAL, MORK, MUR, KJOK, KJOKM, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, kjokken, kjokkenfig, kjplan, TAVLE, NUM, spor, arbeid, sjekk, tegn, kv, steg, papir } = BOKER["kunst-10"].v;

/* ---------- 6A ---------- */
const bakfra = () => fig(640, 250, strek("M20 120H620", S, 4) + [[600, "23.4", "åpning", 0], [548, "21.4", "heng opp", 1], [476, "16.4", "ferdig", 0], [396, "5.4", "luft", 1], [300, "22.–29.3", "påskeferie", 0], [196, "15.3", "andre utgave", 1], [80, "1.3", "tre prøver", 0]].map(([x, d, t, n]) => C(x, 120, 10, x === 300 ? "#fff" : ROD, 2.4) + strek(`M${x} ${n ? 132 : 108}V${n ? 158 : 82}`, S, 2) + TX(Math.min(x, 584), n ? 180 : 48, d, { s: 19, v: 700, f: BLA }) + TX(Math.min(x, 584), n ? 202 : 70, t, { s: 18, v: 500 })).join("") + pil(560, 232, 90, 232, ROD, 4) + TX(320, 224, "planlegg denne veien", { s: 18, f: ROD }), "En tidslinje fra 1. mars til 23. april med tre prøver, andre utgave, påskeferie, luft, ferdig, oppheng og åpning. En rød pil peker bakover, fra åpningen mot starten.");
const gunvor = () => fig(620, 380, klipp('<rect width="620" height="380"/>', G(20, 0, 1, kjokken()) + G(330, 118, 1.65, P("M-34 160V72Q-34 38 0 38T34 72V160Z", "#6f86a8") + P("M-24 62Q-40 92 -58 84", "none", 13, "#6f86a8") + C(-62, 83, 7, "#f0d0ba", 1.8) + P("M24 62Q44 90 60 82", "none", 13, "#6f86a8") + C(64, 81, 7, "#f0d0ba", 1.8) + E(0, 16, 15, 18, "#f0d0ba", 2) + P("M-18 20Q-24 -10 0 -10T18 20Q16 4 4 2Q-12 0 -18 20Z", "#e9e7e2", 2) + C(-6, 17, 4.6, "none", 1.4) + C(6, 17, 4.6, "none", 1.4) + strek("M-6 27Q0 31 6 27", S, 1.6))) + R(0, 0, 620, 380, "none", 0, 3), "En gammel kvinne med hvitt hår og briller står med begge hendene på benken i det grønne kjøkkenet.");

/* ---------- 6B ---------- */
const protokoll = () => { const L = [["18.3.", "G. Aune", "I", "146", "–"], ["18.3.", "G. Aune", "II", "92", "|||"], ["19.3.", "G. Aune", "III", "97", "–"], ["19.3.", "M. Strand", "I", "152", "|"], ["20.3.", "M. Strand", "II", "96", "||||"], ["20.3.", "M. Strand", "III", "101", "|"]]; return fig(640, 380, R(4, 4, 632, 372, "#f6f0dd", 2, 2.6, "#8a7447") + TX(320, 48, "PROTOKOLL. Prøvekjøkken, Storgata 17", { s: 24, v: 700, f: "#3d2c18" }) + ["dato", "navn", "still.", "skritt", "dunk"].map((t, i) => TX([30, 130, 330, 430, 540][i], 92, t, { s: 18, a: "start", f: "#8a5a2c" })).join("") + seri(7, i => strek(`M24 ${104 + i * 32}H616`, "#c9b68c", 1.4)) + L.map((r, j) => r.map((t, i) => TX([30, 130, 330, 430, 540][i], 128 + j * 32, t, { s: 20, a: "start", v: 500, f: "#2b3b63" })).join("")).join("") + TX(30, 336, "«Fru Aune ber om at døra henges om til venstre. Rett.»", { s: 18, a: "start", v: 500, f: "#2b3b63", k: 'font-style="italic"' }) + TX(610, 362, "Edle Ness", { s: 20, a: "end", v: 500, f: "#2b3b63", k: 'font-style="italic"' }), "En side i en gammel protokoll med kolonner for dato, navn, stilling, skritt og dunk. Nederst en merknad om at døra skal henges om, og en underskrift."); };
const stikk = () => { const h = [36, 118, 200, 282, 364], y = 60; const bok = (t) => R(0, 0, 400, 250, "#4f7a67", 2) + strek(`M0 ${y}H400`, "#2f5a48", 1.4, 'stroke-dasharray="4 6"') + h.map(x => C(x, y, 5, "#fff", 1.8)).join("") + t; return fig(640, 356, G(20, 40, 1, bok(h.map(x => strek(`M${x} ${y}V0`, "#f3d27a", 4)).join("") + strek(`M0 ${y}H400`, "#f3d27a", 4) + h.map(x => C(x, y, 4, "#f3d27a", 1.4)).join("")) + h.map((x, i) => TX(x, y + 30, i + 1, { s: 20, f: "#fff" })).join("")) + TX(220, 28, "ryggen", { s: 18, v: 500 }) + mm(20, 314, 56, 314, "", {}) + TX(28, 340, "15", { s: 18, a: "start", f: BLA, v: 700 }) + mm(138, 314, 220, 314, "45", { under: true }) + mm(436, 40, 436, 100, "10", { hoyre: true }) + TX(476, 130, "Hullene:\n15, 60, 105,\n150 og 195 mm\nfra kanten", { s: 18, a: "start", v: 500 }), "Permen på et hefte i A5, med fem hull langs ryggen. Tråden går langs hullene, rundt ryggen ved hvert hull og rundt begge endene. Hullene er 15 mm fra enden og 45 mm fra hverandre."); };
const oppslag = () => fig(640, 300, R(4, 4, 316, 292, "#fffdf6", 2, 2.4) + R(320, 4, 316, 292, "#fffdf6", 2, 2.4) + strek("M320 4V296", "#b9b3a5", 3) + G(56, 40, 1, R(0, 0, 210, 150, "#dfe7ea", 0) + G(64, 40, 1, P("M0 0H80V80H0Z", FINER) + P("M0 0L16 -14H96L80 0Z", "#f2dfb8") + P("M80 0L96 -14V66L80 80Z", "#cfae74"))) + TX(161, 222, "helheten", { s: 18 }) + strek("M56 244H266M56 260H240", GRA, 2.4) + [[344, 30, "skissen"], [494, 30, "prøve 2"], [344, 160, "det som røk"]].map(([x, y, t], i) => R(x, y, 126, 92, ["#fffdf6", "#efe3c6", "#e9d8d2"][i], 0, 2) + [strek(`M${x + 24} ${y + 66}L${x + 60} ${y + 20}L${x + 100} ${y + 60}Z`, S, 2), R(x + 34, y + 24, 56, 46, FINER, 0, 2), strek(`M${x + 20} ${y + 70}L${x + 56} ${y + 40}L${x + 64} ${y + 52}L${x + 106} ${y + 18}`, ROD, 3.4)][i] + TX(x + 63, y + 114, t, { s: 18, v: 500 })).join("") + TX(500, 186, "to valg", { s: 18, a: "start", v: 700 }) + strek("M500 202H616M500 218H606M500 234H612M500 250H580", GRA, 2.4), "Et oppslag i en portefølje. Til venstre ett stort bilde av en ferdig kasse. Til høyre en skisse, en prøve, noe som røk, og en kort tekst om to valg.");

/* ---------- 6C ---------- */
const heng = () => fig(640, 330, R(0, 0, 640, 270, "#f6f3ec", 0, 0) + R(0, 270, 640, 60, "#b99b6e", 0, 0) + strek("M0 270H640", S, 3) + strek("M0 120H470", ROD, 2.4, 'stroke-dasharray="9 7"') + [[40, 84, 72], [170, 60, 120], [300, 100, 40]].map(([x, b, h], i) => R(x, 120 - h / 2, b + 10, h, ["#dfe7ea", "#f0dfb4", "#e4d3cd"][i], 0, 3) + strek(`M${x + (b + 10) / 2} ${120 - h / 2}V${120 - h / 2 - 14}`, S, 2)).join("") + mm(452, 120, 452, 268, "150 cm", { hoyre: false }) + G(540, 92, 1, P("M-24 176V74Q-24 40 0 40T24 74V176Z", "#6f86a8") + E(0, 18, 15, 19, "#d9ad8a") + P("M-17 18Q-20 -6 0 -6T17 18Q12 4 0 4T-17 18Z", MORK)) + R(136, 146, 24, 16, "#fff", 0, 1.6) + R(246, 146, 24, 16, "#fff", 0, 1.6) + R(418, 128, 24, 16, "#fff", 0, 1.6) + TX(200, 304, "midten av alle bildene på samme linje", { s: 18, v: 500 }), "Tre bilder i ulik størrelse på en vegg. Midten av alle tre ligger på en stiplet linje 150 cm over gulvet. En person står og ser på dem.");
const krok = () => fig(440, 250, R(110, 40, 180, 160, "#dfe7ea", 0, 3) + P("M140 104L200 64L260 104", "none", 2.6, S, 'stroke-dasharray="6 5"') + C(200, 64, 7, ROD, 2) + strek("M60 120H350", ROD, 2.2, 'stroke-dasharray="8 6"') + TX(54, 126, "150", { s: 19, a: "end", f: ROD }) + mm(312, 40, 312, 120, "20", { hoyre: true }) + mm(92, 40, 92, 64, "", {}) + TX(82, 58, "6", { s: 19, a: "end", f: BLA }) + strek("M92 64H190M92 40H108", BLA, 1.4) + TX(200, 236, "krok: 150 + 20 − 6 = 164 cm", { s: 20 }), "Baksiden av et bilde som er 40 cm høyt. Midten er 150 cm over gulvet, det er 20 cm fra midten til toppen, og kroken sitter 6 cm under toppen der snora er stram.");
const lapp = () => fig(560, 220, R(10, 10, 540, 200, "#fff", 0, 2.4) + TX(36, 52, "Jakub Wrona, f. 2011", { s: 22, a: "start", v: 700 }) + TX(36, 84, "Dugnadskaffe, 2027", { s: 22, a: "start", v: 500, k: 'font-style="italic"' }) + TX(36, 114, "Tolv kopper, emaljefarge, eik, messingkroker", { s: 18, a: "start", v: 500 }) + TX(36, 154, "Ta en kopp når du går inn. Heng den tilbake\nder du vil når du går ut.", { s: 20, a: "start", v: 500 }), "En merkelapp med navn, tittel, år, materialer og to korte setninger.");
const planen = () => fig(640, 400, R(20, 20, 260, 360, "#fffdf6", 0, 5) + R(300, 20, 0, 0, "none", 0, 0) + strek("M20 210H32M90 210H280", S, 5) + G(76, 28, .66, kjplan(2)) + TX(160, 256, "sal", { s: 20 }) + [[60, 300, 1], [240, 300, 2], [150, 330, 3], [50, 163, 4], [166, 100, 5]].map(([x, y, n]) => NUM(x, y, n, ROD)).join("") + strek("M200 380V352Q200 330 176 330", GUL, 4) + pil(136, 316, 60, 184, GUL, 4) + pil(68, 154, 146, 108, GUL, 4) + [["1", "arbeider i tre og tekstil"], ["2", "bilder, plakater og film"], ["3", "tolv kopper ved kaffen"], ["4", "terskelen: hva tror du dette er?"], ["5", "Prøverommet: gå, tell, velg høyde"]].map(([n, t], i) => NUM(330, 70 + i * 60, n, ROD) + TX(356, 76 + i * 60, t, { s: 18, a: "start", v: 500 })).join(""), "Plan av galleriet med fem stopp. Veien går fra inngangen, forbi arbeidene i salen, gjennom gangen og inn i det gamle kjøkkenet innerst.");

/* ---------- 6D ---------- */
const vektet = () => ({ tab: [["Kriterium", "Vekt", "Forslag A", "Forslag B"], ["forstår folk rommet?", "3", "4 · 3 = 12", "3 · 3 = 9"], ["plass til rullestol", "3", "2 · 3 = 6", "5 · 3 = 15"], ["ligner på 1957", "2", "5 · 2 = 10", "3 · 2 = 6"], ["tid å bygge", "1", "3 · 1 = 3", "4 · 1 = 4"], ["**Sum**", "", "**31**", "**34**"]], t: "To forslag til innredning av bakrommet. Poeng fra 1 til 5, ganget med vekt." });

BOKER["kunst-10"].mer = [...(BOKER["kunst-10"].mer || []), () => [
{ navn: "Eget arbeid", laer: ["å fordype deg i én teknikk eller uttrykksform med et tydelig spørsmål", "å ta vare på prosessen og velge ut det som viser hvordan du tenker", "å vise fram, begrunne og vurdere det du har laget"],
  inn: [
    `Resten av tida er din. Du skal lage ett større arbeid, samle veien dit i en bok, vise det fram og vurdere det. Alt du har gjort til nå, er øvelser til dette.

    10D har én frist til: **fredag 23. april** åpner galleriet. Og før det, mandag 12. april, kommer Gunvor Aune.`,
    { f: bakfra(), t: "Planen klassen lagde bakfra", stor: true }
  ],
  del: [
    { navn: "Fordyp deg", ferd: ["kh10-fordypning"], km: "KM13551", antall: [2, 2, 1, 2, 1], inn: [
      `Fordypning er å gjøre det samme mange ganger, men aldri helt likt. Først lærer du hvordan det gjøres. Så finner du ut hva *du* kan gjøre med det.

      ### Velg med tre spørsmål
      1. Hva glemmer du tida av å holde på med?
      2. Hva har du verktøy, plass og hjelp til?
      3. Hva kan du ikke ennå, men nesten?

      Sitter du fast, velger du teknikken først og motivet etterpå. Så gjør du interessen om til et **spørsmål**. «Jeg vil jobbe med keramikk» er et tema. «Hvor tynn kan en kopp av denne leira bli før den sprekker?» er et spørsmål. Det forteller deg hva du skal gjøre på mandag.`,
      kv("bjorn", 380),
      `Leonardo da Vinci tegnet bjørnen med sølvstift på et papir på størrelse med et postkort. Sølvstift kan ikke viskes ut. **Se etter:** Finn labben han har tegnet en gang til ved siden av. Hvor er strekene tettest, og hvorfor akkurat der? Dette var ikke ment for en vegg. Det var øving, og den er over fem hundre år gammel.

      ### Øv på det vanskeligste
      Del teknikken i små biter, og øv på den **vanskeligste** for seg: bare kanten på bollen, bare hendene i tegningen, bare hjørnet i sømmen. Se på det du laget, bestem *én* ting å endre, og gjør det om igjen med en gang. Du kjenner metoden fra kapittel 5.

      Midtveis kommer ofte en dag da alt ser dårlig ut. Det er vanlig: Øyet ditt er kommet lenger enn hånda. Ta et bilde, legg arbeidet bort til neste økt, og be en annen si hva de ser.`,
      { tab: [["Tema", "Spørsmål du kan svare på", "Første prøve"], ["tre", "Kan en skjøt uten lim bære meg?", "tre skjøter i restetre"], ["broderi", "Hvor få sting trengs før det ligner en person?", "20, 40 og 80 sting"], ["film", "Kan lyden alene fortelle hvor vi er?", "tre lydspor til samme klipp"], ["leire", "Hvor stort hull tåler en vegg på 5 mm?", "tre plater med hull"], ["tegning", "Hvordan tegner jeg noen som er på vei?", "ti figurer på ti sekunder"]], t: "Fra tema til spørsmål" },
      { eks: "Sverre vil lage en krakk uten lim og skruer til åpningen 23. april. Han regner bakfra.", los: ["Fredag 23.4: Krakken skal stå i salen. Onsdag 21.4 bæres alt på plass.", "Fredag 16.4: Den skal være oljet. Olja må tørke, så siste strøk er onsdag 14.4.", "Påskeferien 22.–29. mars: Verkstedet er stengt i åtte dager.", "Fra 15.3 til 19.3: andre utgave av skjøtene. Fra 1.3 til 12.3: tre prøver.", "Reserve: uka fra 5.4. Det han kutter hvis det trengs, er den runde kanten. Skjøten kuttes ikke, for den er spørsmålet hans."] },
      arbeid(20, "fordypningsarbeidet", { tid: "tolv til tjue økter", trenger: "det spørsmålet ditt krever. Skriv listen selv, med mål og mengder, før du begynner.", bytt: "Mangler du maskin eller materiale, gjør du arbeidet mindre. En skjøt i full størrelse er bedre enn en hel stol i papp.", trygt: "Gå gjennom planen med læreren. Dere avtaler hvilke maskiner du har fått opplæring i, og når det må være en voksen ved siden av." }),
      `Uansett teknikk er stegene de samme.

      1. Skriv spørsmålet i én setning. La en medelev si det tilbake med egne ord.
      2. Lag tre små prøver. Skriv hva de svarte.
      3. Lag planen bakfra, med datoer, tørketid og reserve.
      4. Øv på det vanskeligste til det sitter tre ganger på rad.
      5. Lag første utgave. Den er lov å være feil.
      6. Halvveis: Vis den til to personer, og endre én ting.
      7. Lag den ferdige utgaven. Kontroller etter hvert steg.
      8. Skriv svaret på spørsmålet. «Nei» er også et svar.

      ### Tre veier å låne fra`,
      { rad: [{ f: F.treskjot("tapp", { b: 280, vis: "begge" }), t: "**Tre:** en krakk som står uten lim" }, { f: F.teknikk("lapp", 2, { nr: false }), t: "**Tekstil:** en vegg av biter fra kjente plagg" }] },
      `**Krakken (tre).** Spørsmål: Kan den bære meg uten lim? Sete 300 × 300 × 28 mm, fire bein på 440 mm, tapper på 20 mm med kile. Prøv kilen i avkapp først. Vekten som skal bæres, er din egen, så legg sekker på til samme tyngde før noen setter seg.

      **Bitene (tekstil).** Spørsmål: Kan et bilde bestå av plagg fra tolv personer, og likevel henge sammen? 12 ruter på 25 × 25 cm, 4 bortover og 3 nedover, blir 100 × 75 cm. Med 1 cm sømrom klipper du 27 × 27. Alle som gir et plagg, har sagt ja, og skriver én setning om det.

      **Ansiktene (tegning og trykk).** Spørsmål: Hvor lite må være med før vi kjenner noen igjen? Tegn samme person tjue ganger, med færre streker for hver gang. Skjær den siste i linoleum, og trykk den i tolv eksemplarer.`,
      sjekk("Fordypningen", "en medelev kan lese spørsmålet og planen din og si hva du skal gjøre neste gang, uten å spørre.", "Har du holdt på i fire økter uten en ferdig prøve, er arbeidet for stort. Kutt det i to, og gjør den ene halvdelen ordentlig.", "Bytt materiale og behold spørsmålet. Hva skjer med svaret?"),
      `### Mandag 12. april
      Gunvor Aune kommer med rullator og taxi. Hun tar rampa på to minutter og sier at den er slak nok. Så går hun gjennom gangen, og Dagrun åpner døra til bakrommet.

      Hun står helt stille. Så går hun bort til benken og legger begge hendene på den.`,
      { f: gunvor(), t: "Gunvor Aune, 92 år, ved benken på 85", stor: true },
      `«Ja», sier hun. «Åttifem.»

      Så forteller hun. Hun var tjueto år og nygift. En husstellkonsulent fra kommunen kom på døra og spurte om hun ville låne bort beina sine. De var tolv. De kokte kaffe uten vann og stekte fisk uten fisk, og hver kveld telte de skritt. «Vi lo så vi måtte holde oss i benken. Og så var det alvor igjen, for dette skulle folk bo i.»

      Nour spør om det klassen har lurt på lengst: Hvorfor valgte de 240, når 210 ga færre skritt?

      «Har du prøvd å snu deg med en kjele på 210?» sier Gunvor. Sverre tar seg til albuen.`,
      { tenk: "Gunvor forteller om noe som skjedde for sytti år siden. Hvordan kan klassen bruke det hun sier, uten å gjøre det til mer enn det er?", svar: "De kan skrive det som hennes fortelling, med navn og dato, og sammenligne det med det andre de har: tabellen, slitasjen, datoen på benken og brosjyren. Det som stemmer med flere kilder, er sikkert. Det bare hun husker, kan stå med hennes stemme. Minner kan ta feil, men de sier også noe tallene ikke kan, som at de lo." }
    ], oppg: [
      { grad: 1, sp: "Tema eller spørsmål? a) Gatekunst. b) Kan et bilde av tape leses på tjue meter? c) Animasjon og musikk.", svar: "a) tema b) spørsmål c) tema" },
      { grad: 2, sp: "En leirkrukke må tørke i ti dager, brennes og kjøles i tre og glaseres og brennes igjen i fire. Når må den være formet for å være klar 21. april?", svar: "10 + 3 + 4 = 17 dager. 21. april minus 17 dager er 4. april. Uten reserve. Med en uke i reserve må den være formet til 28. mars, og det er i påskeferien. Den må altså formes før skolen stenger." },
      { grad: 3, sp: "Gjør om temaet «sko» til tre ulike spørsmål: ett om materiale, ett om uttrykk og ett om funksjon.", svar: "For eksempel: Hvor mange lag papp trengs i en såle som tåler en dag? Kan en sko vise at eieren har det travelt? Hvor kan en rem sitte så skoen kan tas på med én hånd?" },
      { grad: 4, sp: "Oliwia er halvveis og liker ikke arbeidet lenger. Hun vurderer å begynne på noe helt nytt med fire økter igjen. Gi henne et råd som ikke bare er «stå på».", svar: "Et godt råd skiller mellom «ser dårlig ut nå» og «svarer ikke på spørsmålet». Hun kan ta et bilde, la det ligge én økt og be noen si hva de ser. Med fire økter igjen er det tryggere å gjøre arbeidet mindre: beholde den delen som virker, lage den ferdig, og vise resten som prøver. Bytter hun helt, må det nye bygge på noe hun alt kan." },
      { grad: 5, sp: "Skriv spørsmålet ditt for fordypningen, tre prøver som kan gi et første svar, og en plan bakfra med minst seks datoer. Pek på det svakeste punktet i planen, og si hva du gjør med det.", svar: "Et godt svar har et spørsmål som kan besvares ved å lage noe, prøver som er små og ulike på én ting, og en plan der tørking, lån av utstyr og ferier er med. Det svakeste punktet er ofte noe du venter på: en levering, en maskin eller en person. Tiltaket bør være konkret, for eksempel å bestille nå eller ha en utgave som ikke trenger det." }
    ] },

    { navn: "Prosessbok og portefølje", ferd: ["kh10-prosessbok"], km: "KM13551 KM13548", antall: [2, 2, 1, 1, 1], inn: [
      `En **prosessbok** er et arbeidsverktøy. Her er skisser, prøver, mål, spørsmål, utklipp og feil, i den rekkefølgen de skjedde. Når noen spør hvorfor det ble slik, finner du svaret der.

      Tre setninger etter hver økt er nok:
      - Dette skjedde: …
      - Jeg tror det skyldes: …
      - Neste gang: …

      Sett dato på alt, og skriv mengder og tider. Prøvene skal inn i boka, ikke i søpla.`,
      kv("merian", 420),
      `Maria Sibylla Merian fôret larvene selv og tegnet det hun så. **Se etter:** Larven, puppen og den ferdige svermeren er i samme bilde, på planten larven lever på. Det er en hel prosess på ett ark. Hva måtte hun ha skrevet ned underveis for å få det til?

      ### Grunner som holder
      En grunn er sterkest når den viser til noe **du har prøvd eller sett**. «Fordi det er fint» sier lite. «Fordi formen ble tydeligere i prøve 3» kan andre følge.

      Vis de **svingene** arbeidet tok: da du byttet materiale, da en test gikk galt, da et uhell ble en idé. Et arbeid uten en eneste feil i boka virker lite troverdig.

      ### Porteføljen er et utvalg
      En **portefølje** er laget for andre. Velg arbeider som viser ulike sider av deg, og sett det sterkeste først og sist. Vis helhet, detalj og prosess. Fotografer i dagslys fra siden, med rolig bakgrunn, kameraet i vater og noe som viser størrelsen. Oppgi hva andre har bidratt med, hvilke kilder du har brukt, og om KI er med noe sted.`,
      { f: oppslag(), t: "Ett oppslag: helheten, tre bilder fra veien og to valg", stor: true },
      { eks: "Nour skriver om sokkelen sin: «Jeg malte den hvit fordi det ble best.» Hvordan blir det en begrunnelse?", los: ["Hva ble den sammenlignet med? Hun hadde prøvd hvit, grå og ubehandlet.", "Hva så hun? På den grå forsvant kanten på leirskåla. På den ubehandlede konkurrerte årene i finéren.", "Hvem prøvde hun det på? Fire av fem pekte på skåla først når sokkelen var hvit.", "Ferdig: «Jeg malte sokkelen hvit, fordi fire av fem så skåla før de så sokkelen. På grå forsvant kanten (prøve 2, side 14).»"] },
      arbeid(21, "en bok med japansk stikkbinding", { tid: "to økter", trenger: "12 blader i A5 (6 ark A4 delt i to) gir 24 sider, to omslag i kraftig papir, 90 cm lin- eller bomullstråd, voks, stump nål, syl eller tynt bor, to klemmer, linjal og noen tunge bøker til å presse med.", bytt: "Uten syl: en tykk nål med korkhåndtak. Uten lintråd: tynn hyssing.", trygt: "Lag hullene mot en korkplate eller en bit avkapp, med klemmer på, aldri mot hånda." }),
      { f: stikk(), t: "Sett fra permen: slik ligger tråden når boka er ferdig", stor: true },
      `1. Skjær eller riv arkene til 148 × 210 mm. Legg omslagene på begge sider, og bank bunken mot bordet til ryggen er jevn.
      2. Sett på klemmer. Tegn en linje 10 mm fra ryggen, og merk hullene 15, 60, 105, 150 og 195 mm fra enden. Kontroller: 15 + 4 · 45 + 15 = 210.
      3. Lag fem hull rett ned gjennom hele bunken. Dra tråden over voksen et par ganger, så floker den seg mindre.
      4. Begynn på *baksiden* av hull 3, og stikk opp. La 10 cm tråd henge igjen. Gå rundt ryggen, og opp gjennom hull 3 én gang til.
      5. Gå til hull 2, ned. Rundt ryggen, ned igjen.
      6. Gå til hull 1, opp. Rundt ryggen, opp. Rundt *enden*, opp.
      7. Tilbake på oversiden til hull 2, ned. På undersiden til hull 3, opp. Nå er den ene halvdelen ferdig.
      8. Gjør det samme den andre veien: hull 4 ned, rundt ryggen, ned. Hull 5 opp, rundt ryggen, opp, rundt enden, opp. Tilbake til 4, ned. Knyt sammen med tråden som venter ved hull 3. Legg boka i press til neste dag.`,
      sjekk("Boka", "tråden ligger stramt og sammenhengende på begge sider, og boka tåler å bli åpnet hundre ganger.", "Er det et hull i mønsteret, har du hoppet over veien tilbake. Løser det seg opp, var tråden for slapp: Stram etter hvert hull. Boka kan ikke ligge helt flat, så hold 25 mm fri ved ryggen når du skriver.", "Finn et mønster til med ekstra hull mellom de fem. Eller lag omslaget av den første prøven din fra monotypiene."),
      tegn(10, "tegn det samme igjen", "Bla tilbake til skissebok 1, der du tegnet uten å se på arket. Finn fram den samme tingen, og legg den slik den lå da. Tegn den på samme måte i tre minutter. Gjør så én til, der du ser på både tingen og arket. Legg tegningene ved siden av hverandre, og skriv dato på dem. Du skal ikke gi karakter. Skriv to ting du *ser* nå som du ikke så i september."),
      `### Protokollen
      Gunvor husket navnet på konsulenten: **Edle Ness**. Med det navnet finner arkivaren i kommunen en eske på ti minutter. Den har stått der siden 1958, under «Boligsaker, diverse».`,
      { f: protokoll(), t: "Første side av protokollen, mars 1957", stor: true },
      `Åttifire forsøk. Hvert eneste skritt er skrevet opp. Bakerst ligger en regning på finér, en liste med tolv navn der tre er blitt borte i en vannskade, og et brev til arkitekten: *Vedlagt følger målene De ba om.*

      Hun hadde laget en prosessbok. Arkitekten fikk svaret, men ingen spurte etter veien.`,
      spor([["Protokoll med datoer, navn og skritt.", "Dette var et prøvekjøkken, ledet av Edle Ness.", "alle de andre teoriene"], ["Brevet: «målene De ba om».", "Arkitekten brukte resultatene deres.", "ett geni alene"], ["Ni navn kan leses, tre er borte.", "Vi vet hvem de fleste var.", "ingenting, men vi mangler noe"]], "Tavla i april. Nå er bare én teori igjen.")
    ], oppg: [
      { grad: 1, sp: "Prosessbok eller portefølje? a) en lapp med limprøver fra i dag b) tre arbeider valgt ut til en søknad c) «neste gang: vått papir»", svar: "a) prosessbok b) portefølje c) prosessbok" },
      { grad: 2, sp: "Du vil lage en stikkbundet bok som er 240 mm høy, med fem hull og 20 mm fra hver ende til det første. Hvor langt er det mellom hullene?", svar: "240 − 2 · 20 = 200 mm. Mellom fem hull er det fire mellomrom: 200 : 4 = 50 mm." },
      { grad: 3, sp: "Skriv disse om til grunner som holder: a) «Jeg valgte rødt fordi jeg liker rødt.» b) «Jeg byttet til tykkere papir fordi det var bedre.»", svar: "For eksempel: a) «Jeg valgte rødt på det ene vinduet, fordi blikket gikk dit først i prøve 2.» b) «Jeg byttet fra 80 til 200 grams papir, fordi det tynne bulte da jeg malte vått.»" },
      { grad: 4, sp: "Du har åtte arbeider og plass til fem i porteføljen. Hvilke ville du latt ligge, og hvorfor? Lag en regel du kan forsvare.", svar: "En regel kan være at hvert arbeid må vise noe de andre ikke viser: et materiale, en metode, et tema eller en sving. Da går to like portretter ut, selv om begge er gode, og en mislykket kopp med god prosess kan bli med. Det sterkeste settes først og sist." },
      { grad: 5, sp: "Protokollen til Edle Ness lå urørt i nesten sytti år. Hvilken forskjell gjør det for historien om Lia at noen skrev ned hvert skritt? Hva fra ditt eget skoleår bør noen kunne finne igjen?", svar: "Uten protokollen hadde klassen hatt en gjetning og ett vitne. Med den kan de vise hvem som gjorde hva, og når, og arbeidet kan ikke lenger tilskrives arkitekten alene. Den viser også at resultatet bygde på mange prøver. Den andre delen har ingen fasit, men et godt svar velger noe som ikke blir tatt vare på av seg selv." }
    ] },

    { navn: "Vis fram arbeidet", ferd: ["kh10-presentere"], km: "KM13551", antall: [2, 2, 2, 1, 1], inn: [
      `**Hvordan** noe vises, forandrer hva det er. En kopp på kjøkkenbenken er til å drikke av. Den samme koppen alene på en hvit sokkel er noe å se på.

      Midten av et bilde henger ofte 145–155 cm over gulvet. Vi bruker **150 cm**. Da ser mange voksne nesten rett fram, og den som sitter eller er liten, slipper å bøye hodet så mye. La det være luft rundt hvert arbeid. Lyset skal treffe verket og ikke blende.`,
      { f: heng(), t: "Ulike størrelser, samme midtlinje", stor: true },
      { f: krok(), t: "Hvor høyt skal kroken sitte? Bildet er 40 cm høyt, og den stramme snora når opp til 6 cm under overkanten." },
      `### Naboer snakker sammen
      Legg alt på gulvet først, og flytt til det stemmer. Det går mye fortere enn å flytte kroker. Spør hva folk ser fra døra, og hvilke to arbeider som bør stå ved siden av hverandre.`,
      { f: F.sammenlign("jernbanen", "stieglitz", { tittel: true }), stor: true },
      `**Se etter:** Hva skjer når disse to blir naboer? Hver for seg handler det ene om to personer ved et gjerde og det andre om et skip. Sammen begynner de å handle om stenger, landganger og hvem som får reise videre. Ingen av kunstnerne har bestemt det. Det gjorde den som hengte dem opp.

      ### Merkelappen
      Navn, tittel, år og teknikk. Vil du si mer, skriver du to eller tre setninger om hva du ville undersøke. Forklar aldri så mye at den som ser, ikke får noe å oppdage.`,
      { f: lapp(), t: "Lappen til Jakub", stor: true },
      `### To minutter foran andre
      1. Vis arbeidet, og vær stille i fem sekunder.
      2. Hva ville du finne ut?
      3. Ett viktig valg, med prøven som avgjorde.
      4. Noe som ikke gikk, og hva du gjorde.
      5. Hva du ville gjort nå.

      Vis ting i stedet for å fortelle om dem. Send prøven rundt. Får du et spørsmål du ikke kan svare på, sier du det, og hvordan du kunne funnet det ut. «Det har jeg ikke tenkt på. Hva ser du?» er et sterkt svar.`,
      { eks: "Tre bilder skal henge på en vegg som er 360 cm bred. De er 60, 90 og 50 cm brede. Hvor stort blir mellomrommet når det skal være like stort mellom bildene og ut til kantene?", los: ["Bildene er til sammen 60 + 90 + 50 = 200 cm.", "Igjen er 360 − 200 = 160 cm.", "Det er fire mellomrom: to ytterst og to mellom bildene. 160 : 4 = 40 cm.", "Første bilde begynner 40 cm fra kanten, det andre ved 40 + 60 + 40 = 140, det tredje ved 140 + 90 + 40 = 270.", "Kontroll: 270 + 50 + 40 = 360."] },
      arbeid(22, "veggen", { tid: "to økter og en åpning", trenger: "et arbeid per person, meterstokk, vater, malerteip, kroker, papp til merkelapper og lamper som kan rettes.", bytt: "Uten vegg: en klessnor mellom to stolper, vinduskarmer, trappetrinn, en rekke pulter på høykant.", trygt: "Tunge ting henges av en voksen. Bruk stødig gardintrapp, ikke stol. Sokler skal tåle et dult." }),
      `1. Bestem én setning som sier hva utstillingen handler om. Alt som ikke passer, må ut, eller setningen må endres.
      2. Legg arbeidene på gulvet i den rekkefølgen folk møter dem.
      3. Flytt minst tre ting. Ta bilde av hver utgave.
      4. Merk en linje 150 cm over gulvet med malerteip. Regn ut krokene.
      5. Heng det første og det siste, så det i midten. Bruk vater.
      6. Rett lyset. Stå der folk vil stå. Blender det?
      7. Skriv merkelapper på høyst 40 ord. La en annen lese dem høyt.
      8. Gå runden i rullestol, eller på huk. Hva ser du ikke? Rett det før døra åpner.`,
      sjekk("Utstillingen", "en fremmed kan si hva den handler om etter én runde, og husker ett arbeid dagen etter.", "Går folk feil vei, er det noe lysere der. Leser de mer enn de ser, er lappene for lange eller for høyt oppe.", "Bytt plass på to arbeider midt i perioden. Merker noen det?"),
      `### Teksten på veggen
      Galleriet har fått navn. På glasset mot Storgata står det **Prøverommet**, i bokstaver Oliwia har skåret av folie.

      Den vanskeligste teksten er den ved døra til kjøkkenet. Klassen skriver den elleve ganger. Til slutt deler de den i tre.`,
      { tab: [["Det vi vet", "Det vi tror", "Det vi ikke vet"], ["Tolv kvinner prøvde tre bredder og fire høyder, 84 forsøk, fra 18. mars til 14. juni 1957.", "De tolv bak på bildet fra 1958 er de samme.", "Hvem T.F., B.K. og L.M. var."], ["Edle Ness (1912–1998) ledet arbeidet.", "Rommet ble stengt fordi plater var billigere enn å rive.", "Hva de fikk betalt, om noe."], ["Alle 96 leilighetene fikk 240 × 300 og benk på 85.", "R.O. på 174 cm syntes benken ble for lav.", "Om noen spurte menn."]], t: "Veggteksten ved Prøverommet" },
      { f: planen(), t: "Veien gjennom galleriet", stor: true },
      { snakk: "Hvorfor er den tredje spalten viktig? Hva hadde skjedd med de to andre om den ble tatt bort?" }
    ], oppg: [
      { grad: 1, sp: "Hva mangler på denne merkelappen? «Uten tittel. Tre, maling.»", svar: "Navnet på den som har laget det, og året. Tittelen er i orden: «Uten tittel» er også en tittel." },
      { grad: 2, sp: "Et bilde er 70 cm høyt, og den stramme snora når opp til 8 cm under overkanten. Midten skal være på 150 cm. Hvor høyt sitter kroken?", svar: "Midten til toppen er 35 cm. Kroken er 8 cm under toppen: 150 + 35 − 8 = 177 cm." },
      { grad: 3, sp: "Skriv en merkelapp på høyst 40 ord til noe du har laget. Den skal gjøre at folk ser en gang til.", svar: "En god lapp har navn, tittel, år og teknikk, og en eller to setninger som peker uten å forklare alt. For eksempel: «Tell knappene. Alle satt på noe som ble kastet i vår gate i mars.»" },
      { grad: 4, sp: "I en utstilling henger et bilde av en gruvearbeider ved siden av et portrett av gruveeieren. Hva sier naboskapet? Foreslå en annen plassering, og si hva som da forandrer seg.", svar: "Side om side leser vi dem mot hverandre: arbeid og eierskap, hender og klær. Henger de i hver sin ende av rommet, blir avstanden selv en del av fortellingen, og den som går imellom, må huske det første bildet. Henger arbeideren alene, blir han en person og ikke bare motsetningen til noen." },
      { grad: 5, sp: "Klassen kunne satt 1950-tallsting i kjøkkenet for å gjøre det mer «ekte»: en kaffekjele, en radio, gardiner. Drøft hva besøkende ville forstått bedre, og hva de ville misforstått.", svar: "Tingene kan gi stemning og hjelpe folk til å se tida. Men rommet har aldri hatt gardiner eller en virkelig kaffekjele i bruk, så det ville sett ut som et hjem. Da forsvinner det viktigste, at det var et forsøk. En løsning er å vise tingene et annet sted, eller merke tydelig hva som er lagt til i 2027." }
    ] },

    { navn: "Vurder med grunner", ferd: ["kh10-vurdere"], km: "KM13548 KM13551", antall: [2, 2, 2, 1, 1], inn: [
      `«Fint!» er hyggelig, men hjelper lite. Å vurdere er å sammenligne arbeidet med *noe*: et mål, et krav eller en virkning du ville ha. Det kalles **kriterier**. Bestem dem før du begynner, så flytter du ikke målet etterpå.

      Tre spørsmål dekker det meste av design og håndverk:
      - **Holdbarhet:** Hvor lenge varer det, og kan det repareres?
      - **Funksjon:** Løser det oppgaven for dem som skal bruke det?
      - **Estetisk uttrykk:** Hva gjør form, farge og overflate med den som ser?

      De kan dra i hver sin retning. Da må du velge og si hvorfor. Noen krav kan *måles*: vekt, tid, antall som klarte det. Andre må *beskrives*: rolig, trangt, lekent. Begge deler er gyldige.`,
      { f: F.sammenlign("skrik", "gogh_selv", { tittel: true }), stor: true },
      `**Se etter:** I begge bildene følger strøkene motivet og blir til noe mer. Pek på ett sted i hvert der *retningen* på strøkene gjør noe med stemningen. Du trenger ikke like bildene for å svare. Du trenger heller ikke vite hvem som er mest berømt.

      ### Når flere skal bli enige
      Skal dere velge mellom forslag, kan dere gi poeng fra 1 til 5 og gange med en **vekt**. Tallene bestemmer ikke for dere, men de viser hva dere er uenige om.`,
      vektet(),
      { eks: "B vinner med 34 mot 31. Hvor sikkert er valget? Jakub mener at det viktigste er at det ligner på 1957.", los: ["Han endrer vekten på «ligner på 1957» fra 2 til 4.", "A: 12 + 6 + 5 · 4 + 3 = 41. B: 9 + 15 + 3 · 4 + 4 = 40.", "Nå vinner A med ett poeng. Valget er altså usikkert.", "Da må de snakke om det egentlige spørsmålet: Er rommet til for å ligne eller for å brukes?", "De velger B, fordi rommet ble bygd for å prøves av folk. Det er en grunn, ikke et tall."] },
      `### Å gi og få tilbakemelding
      1. **Si hva du ser.** «Blikket går rett til hånda.»
      2. **Spør.** «Er det meningen at bakgrunnen er så mørk?»
      3. **Foreslå én ting** som kan prøves på fem minutter.

      Snakk om arbeidet, ikke om personen. Den som har laget det, bestemmer. Får *du* en tilbakemelding, skriver du den ned før du svarer. Etterpå velger du: gjøre, prøve eller la være.

      Oftest er det du selv som skal vurdere. Snu bildet opp ned, se det i et speil eller gå fem meter bort. La en ukjent prøve tingen mens du er stille.

      ### En anmeldelse
      En **anmeldelse** er en vurdering skrevet for folk som ikke har sett det. Oliwia skriver om kjøkkenet i elevavisa. Les den med blyant: Hvor beskriver hun, hvor bruker hun et kriterium, og hvor er hun uenig med rommet?`,
      { regel: `**Prøverommet, Storgata 17**

      Du går inn i et kjøkken der ingenting virker, og likevel er det det mest gjennomprøvde rommet i byen. Skapene er malt i en grønnfarge som gjør at man senker skuldrene. Komfyren er en kasse av tre.

      Som *funksjon* er det imponerende. På 240 cm går to personer forbi hverandre uten å si unnskyld. Som *holdbarhet* var det aldri ment å vare, og det har stått i sytti år.

      Men rommet stiller også et spørsmål det ikke svarer på. Tolv kvinner prøvde, og ingen menn. Alle var mellom 155 og 174 cm. Den høyeste ville ha benken ti centimeter høyere og fikk nei. Gjennomsnittet vant, og et gjennomsnitt har aldri kokt en eneste middag.

      Gå dit. Ta på alt. Prøv benken på 95, og tenk på hvem som blir spurt når det bygges i dag.`, navn: "Anmeldelsen i elevavisa" },
      `### Etter åpningen
      Fredag 23. april er det kø helt til bakeriet. Gunvor Aune klipper snora med kjøkkensaks. På veggen henger tolv rammer. Ni har navn, og tre har bare initialer og et tomt felt under.

      I fire uker går folk mellom vasken og komfyren og teller høyt. Ved kaffen henger det alltid en kopp på feil krok.

      Fredag 21. mai er siste dag. Et kvarter før stengetid står en mann lenge foran den tiende ramma. Han har aldri vært på en kunstutstilling, sier han til Nour. Han kom for å få låne toalettet. Men det der, T.F., det må være moren hans. Tora Fjeld. Hun gikk alltid og telte når hun laget middag, og ingen i familien visste hvorfor.

      Nour finner fram tusjen.

      Nå mangler det to.`
    ], oppg: [
      { grad: 1, sp: "Holdbarhet, funksjon eller uttrykk? a) Hanken er for liten til fire fingre. b) De skarpe hjørnene gjør at den virker streng. c) Setet kan byttes.", svar: "a) funksjon b) uttrykk c) holdbarhet" },
      { grad: 2, sp: "Forslag A har 4, 3 og 5 poeng. Vektene er 3, 2 og 1. Forslag B har 3, 5 og 2. Hvem vinner?", svar: "A: 4 · 3 + 3 · 2 + 5 · 1 = 12 + 6 + 5 = 23. B: 9 + 10 + 2 = 21. A vinner med to poeng." },
      { grad: 3, sp: "Gjør om denne tilbakemeldingen etter de tre stegene: «Plakaten er litt kjedelig.»", svar: "For eksempel: «Jeg ser først den grå flaten, og finner overskriften etterpå. Er det meningen at datoen er like stor som tittelen? Prøv å doble tittelen og la resten være.»" },
      { grad: 4, sp: "Prøvekjøkkenet ga et godt svar på feil spørsmål, mener noen. Hva kan de mene, og hva ville du svart?", svar: "De kan mene at spørsmålet var «Hvordan gjør vi det lettere for husmoren?» og ikke «Hvorfor er det bare hun som står her?». Et svar kan være at forsøket likevel gjorde hverdagen bedre for mange, og at kvinnene selv fikk bestemme noe de ellers ikke ble spurt om. Begge deler kan være sant samtidig." },
      { grad: 5, sp: "Skriv en anmeldelse på 120–150 ord av noe du bruker hver dag. Bruk minst ett krav som kan måles, ett som må beskrives, og én innvending du mener er rimelig.", svar: "Et godt svar beskriver tingen så en annen ser den for seg, bruker for eksempel vekt, tid eller mål som ett kriterium og en virkning som et annet, og sier hvem tingen passer dårlig for. Den slutter med en dom og en grunn, ikke med en oppsummering av alt." }
    ] },
    { navn: "Test deg selv: kapittel 6 og hele faget", km: "KM13551 KM13548", inn: [
      `### Karakteren i kunst og håndverk
      Du får **én standpunktkarakter** i kunst og håndverk når du er ferdig med 10. trinn. Det er **ingen eksamen** i faget. Karakteren skal vise den *samlede* kompetansen din når opplæringen er slutt, og du skal ha fått vise den på flere og ulike måter: ved å lage, tegne, forklare, vurdere og reflektere. (Læreplanen KHV01-03, slik den gjaldt i desember 2026.)

      Det betyr tre ting i praksis. For det første: Ett mislykket arbeid i oktober er ikke en dom. Det teller hva du kan til slutt, og det er bra om boka di viser hvordan du kom dit. For det andre: Det er ikke nok å lage noe uten å kunne si hvorfor det ble slik. For det tredje: Det er heller ikke nok å snakke godt om noe du ikke har laget. Læreren ser etter begge deler.

      Læreplanen sier også at elevene skal få prøve seg fram. Bruk det mens du kan. Den siste måneden er et godt tidspunkt å spørre læreren: *Hva har jeg vist, og hva har jeg ikke fått vist ennå?*`,
      { tab: [["Du skal vise", "Slik kan det se ut", "Finn det i boka"], ["håndverk i ulike materialer", "nøyaktig, trygt, med egne valg", "kapittel 2 og 3"], ["å se og tegne ideer", "skisser, plan, modell", "kapittel 1 og 3"], ["undersøkelse og kreative grep", "prøver der én ting er endret", "kapittel 1 og 5"], ["refleksjon over kunst og kultur", "analyse, eget verk om en sak", "kapittel 4 og 5"], ["å begrunne og vurdere", "prosessbok, presentasjon, kriterier", "kapittel 6"]], t: "Fem ting å samle bevis på" },
      `### Siste sjekk før du leverer
      - Er alt datert, og står navnet ditt på det?
      - Finnes det minst én feil du har lært av, med bilde?
      - Kan en fremmed se hva du endret, og hvorfor?
      - Er kildene med, også for bilder og KI?
      - Hvilket arbeid ville du valgt hvis du bare fikk vise ett? Sett det først.

      ### Slik snakker du om eget arbeid i en vurderingssamtale
      Ta med tingen, prøven og boka. Begynn med spørsmålet ditt, ikke med unnskyldningene. Si «jeg valgte» i stedet for «det ble». Pek mens du snakker. Når læreren spør hva du ville gjort annerledes, er det ikke en felle. Det er den beste sjansen du får til å vise at du kan vurdere.

      Forbered tre ting på forhånd: ett valg du er stolt av, med prøven som avgjorde det, ett sted der du er usikker, og ett spørsmål *du* vil stille læreren. Da blir det en samtale og ikke en utspørring. Er du nervøs, lar du tingen begynne: Sett den på bordet, vri den så lyset treffer riktig, og si hva du ser. Resten kommer av seg selv.

      ### Saken
      En ungdomsskole skal rive den gamle gymsalen fra 1961. Klassen din får én måned og 4000 kroner til å lage noe som tar vare på den, men ikke bygningen. Dere finner: en stabel ribbevegger i furu, 14 meter linoleum med fargede streker, en eske med tretti hoppetau, en bildebok der bare guttelagene har navn, og en vaktmester som har arbeidet der i 31 år og sier at han «ikke har noe å fortelle».`,
      { f: F.designsteg({ navn: true }), t: "Designprosessen er en runde, og slutten på ett arbeid er begynnelsen på det neste" }
    ], oppg: [
      { grad: 1, sp: "Hvilken karakterordning gjelder i kunst og håndverk etter 10. trinn: eksamen, standpunkt eller begge?", svar: "Én standpunktkarakter. Det er ikke eksamen i faget." },
      { grad: 2, sp: "Dere vil lage 24 små bokomslag på 16 × 22 cm av linoleumen, som ligger i en bane på 14 m × 2 m. Hvor mange får dere plass til på én meter av banen når den lange siden går på tvers?", svar: "På tvers: 200 : 22 = 9 hele. Langs: 100 : 16 = 6 hele. 9 · 6 = 54 omslag på én meter. Dere trenger altså under en halv meter til 24: 24 : 9 ≈ 3 rader, og 3 · 16 = 48 cm." },
      { grad: 3, sp: "Skriv fire spørsmål til vaktmesteren som ikke kan besvares med ja eller nei, og som begynner med ting i rommet.", svar: "For eksempel: Hvilken av disse ribbeveggene har du reparert, og hva hadde skjedd? Hvor er gulvet mest slitt, og hvem slet det? Hva gjorde du her før de andre kom om morgenen? Hvilken lyd kommer du til å savne?" },
      { grad: 4, sp: "Velg ett arbeid dere kunne laget, med materiale, teknikk, plassering og en merkelapp på høyst 40 ord. Begrunn med noe fra saken.", svar: "For eksempel en benk av ribbene, satt sammen med de gamle hullene synlige, plassert der døra til gymsalen sto. Merkelappen kan si: «Sett deg der folk hang. Ribber fra gymsalen, 1961–2027. Laget av 10B og vaktmesteren.» Grunnen er at treet har spor av hender, at benken kan brukes, og at vaktmesteren får navnet sitt på den hvis han vil." },
      { grad: 5, sp: "I bildeboka har bare guttelagene navn. Lag en plan for hva dere gjør med det: hvordan dere undersøker, hva dere spør om lov til, hva dere viser, og hva dere skriver når dere ikke finner svar. Knytt planen til minst tre kapitler i boka.", svar: "Et godt svar undersøker flere kilder (skolens arkiv, lokalavisa, folk som gikk der), henger opp en lapp i stedet for å legge bilder ut på nettet, og spør før navn brukes (kapittel 5). Det forklarer hvorfor noen mangler: hvem som skrev boka, og hva de regnet som viktig (kapittel 4). Det viser funnet slik at de tomme plassene synes, med det vi vet, tror og ikke vet (kapittel 6). Det kan også knytte til behovet: Hvem er dette for? (kapittel 1)." }
    ] }
  ],
  sam: ["Gjør temaet til et spørsmål, og planen bakfra.", "Tre setninger etter hver økt: skjedde, skyldes, neste gang.", "Midten på 150 cm, luft rundt, og en lapp som peker uten å forklare alt.", "Bestem kriteriene før du begynner. Snakk om arbeidet, ikke om personen.", "Skriv hva du vet, hva du tror og hva du ikke vet. Den tredje listen gjør de to andre til å stole på."] }
]];
}
