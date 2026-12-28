/* Musikk 8, kapittel 5: tradisjon og historie (5A til 5C her, 5D til 5F i musikk-8e.js). Hjelperne ligger i musikk-8.js. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, GRA, P, C, E, R, G, TX, strek, fig, seri, inn, instr, rommet, kasse, lampe, akkL, sang, O, to, stabel, tomme, skjema, ark, SKRIFT } = BOKER["musikk-8"].v();
// Årstall på en linje: [år, tekst, over (1) eller under (0)]
const linje = (fra, til, l, { b = 640, alt } = {}) => { const X = a => 24 + (a - fra) / (til - fra) * (b - 48), y = 116; return fig(b, 226, strek(`M10 ${y}H${b - 10}`, "var(--ink)", 3) + l.map(([a, t, o, h = 0, f = BLA], i) => { const x = X(a), yy = o ? 26 + h * 34 : 186 + h * 0, n = t.split("\n").length; return strek(`M${rd(x)} ${y}V${o ? yy + n * 20 - 6 : yy - 34}`, f, 1.8) + C(x, y, 7, f, 1.6) + TX(x, o ? yy - 4 : yy - 18, a + "", { s: 18, f: "var(--ink)", a: x < 60 ? "start" : x > b - 60 ? "end" : "middle" }) + TX(x, o ? yy + 14 : yy + 2, t, { s: 16, v: 500, f: "var(--ink)", a: x < 60 ? "start" : x > b - 60 ? "end" : "middle" }); }).join(""), alt || "Tidslinje", 640); };
// Tre slag som felt med ulik lengde
const slag3 = (l, navn) => { let x = 0; return fig(300, 74, l.map((w, i) => { const u = R(x + 2, 8, w * 300 - 4, 34, ["#d9805f", "#8fb0d8", "#b9c3d6"][i], 5, 1.6) + TX(x + w * 150, 32, i + 1, { s: 19 }); x += w * 300; return u; }).join("") + TX(150, 66, navn, { s: 17, f: "var(--ink)", v: 600 }), "Tre slag tegnet som felt. " + navn); };
const BET = { n: "r:.5 G4:.5 G4:.5 Bb4 G4:.5 F4:.5 Eb4:.5 | C4 r:.5 C4:.5 Eb4:.5 F4:.5 G4:.5 F4:.5 | C4:3 r | r:4 | r:.5 G4:.5 G4:.5 Bb4 G4:.5 F4:.5 Eb4:.5 | C4 r:.5 C4:.5 Eb4:.5 F4:.5 G4:.5 F4:.5 | C4:3 r | r:4 | r:.5 B4:.5 B4:.5 D5 B4:.5 G4:.5 F4:.5 | F4 r:.5 C4:.5 Eb4:.5 F4:.5 Eb4:.5 C4:.5 | C4:3 r | r:4", tx: "Jeg har blues i be-ton-gen, og veg-gen sva-rer: nei. Jeg har blues i be-ton-gen, og veg-gen sva-rer: nei. Men den hus-ker hver to-ne og syn-ger den for meg.", akk: ["C7", "C7", "C7", "C7", "F7", "F7", "C7", "C7", "G7", "F7", "C7", "G7"] };
const betong = () => { const AK = { C7: "C4+E4+Bb4:4", F7: "C4+Eb4+A4:4", G7: "B3+D4+F4:4" }, BA = { C7: "C3 E3 G3 A3", F7: "F2 A2 C3 D3", G7: "G2 B2 D3 E3" }; return F.hor({ bpm: 96, sving: .64, tr: { ride: "x...x.x.x...x.x.", hihat: "....x.......x..." }, spor: [{ n: BET.n, i: "kor", s: .9 }, { n: BET.akk.map(a => AK[a]).join(" "), i: "piano", s: .35 }, { n: BET.akk.map(a => BA[a]).join(" "), i: "kontrabass", s: .6 }] }, { t: "Hør", takt: "4/4", akk: akkL(BET.n, BET.akk), tekst: BET.tx, b: 620, maks: 640 }); };
const tolv = () => { const l = ["C7", "C7", "C7", "C7", "F7", "F7", "C7", "C7", "G7", "F7", "C7", "G7"], f = { C7: "#c9d8ea", F7: "#f0dca0", G7: "#e8b8a8" }; return fig(640, 232, l.map((a, i) => { const x = 86 + i % 4 * 138, y = Math.floor(i / 4) * 76; return R(x, y + 4, 132, 66, f[a], 5, 1.8) + TX(x + 66, y + 46, a, { s: 26 }) + TX(x + 10, y + 22, i + 1, { s: 15, a: "start", v: 500 }); }).join("") + ["A", "A", "B"].map((t, i) => TX(40, 48 + i * 76, t, { s: 30, f: "var(--ink)" })).join(""), "Tolv takter i tre rader. Rad 1: C7 fire ganger. Rad 2: F7, F7, C7, C7. Rad 3: G7, F7, C7, G7"); };

BOKER["musikk-8"].mer = [...(BOKER["musikk-8"].mer || []), () => [
/* ============================== Kapittel 5 ============================== */
{ navn: "Tradisjon og historie", f: rommet({ lamper: [[330, 60]], bak: R(196, 96, 264, 12, "#8a6544", 2) + R(196, 158, 264, 12, "#8a6544", 2) + strek("M206 96V236M450 96V236", "#6b4f3d", 6), foran: kasse(212, 124, 62, 34) + kasse(300, 60, 74, 36, "#a87a4d") + kasse(388, 128, 52, 30) + kasse(488, 206, 118, 78), i: [["trekkspill", 288, 176, 92, 78]], alt: "Rommet med en gammel trehylle full av pappesker og et trekkspill" }),
  laer: ["forklare hvordan folkemusikk blir tatt vare på og fornyet", "vise respekt for joik som levende tradisjon", "følge veien fra blues til rock, og si hvem som ble glemt", "se sammenheng mellom musikk, dans og samfunn mellom 1950 og 1980"],
  inn: [
    `Tirsdag 27. april ringer kommunen. Det er ingen krise. Det er en øvelse. Rommet skal kunne tømmes og gjøres klart på 72 timer, og nå skal klassen vise at de klarer det.

De klarer det på fire. Trommene bæres opp i salen, forsterkerne inn i et hageskur og sofaen hjem til Juni. Så skal hylla ned, den lange av tre langs bakveggen. Den har stått der lenger enn noen kan huske.

Bak hylla er veggen en annen farge. Og der, klemt mellom planke og betong, sitter det et ark.

Du får se det mot slutten av kapitlet. Først trenger du historien, for arket har ingen dato.`,
    { tenk: "Tenk på en sang du har lært av noen som er eldre enn deg. Hvem lærte den av hvem? Hvor langt bak klarer du å følge den?", svar: "Mange stopper ved besteforeldrene. Lenger tilbake må man ha noter, opptak eller noen som har spurt og skrevet ned. Det er akkurat det samlerne av folkemusikk gjorde." }
  ],
  del: [
  { navn: "Folkemusikk: det vi tar med oss", ferd: ["mu8-folkemusikk"], km: "KM13735", antall: [0, 0, 1, 1, 1], inn: [
    `I kassen med noter fra danselaget ligger det en masurka. Øverst har noen skrevet: *slik Anders spilte den*. Under, med en annen penn: *nei, slik!*

Det er folkemusikk i ett bilde. Den går fra person til person, på **gehør**, og alle legger til noe. Derfor finnes den samme **slåtten** i mange utgaver, og ingen av dem er feil. En slått er et stykke som er laget for dans.`,
    ...sang("masurka", { deler: [[1, 8]], t: "De åtte første taktene av en norsk masurka. ♪ Hør på nettsiden. Trykket ligger på slag 2, ikke på 1.", gjor: "1. Klapp én – **TO** – tre til det sitter.\n2. Spill melodien slik den står.\n3. Endre **to** toner eller én rytme. Skriv din utgave under, med navnet ditt.\n4. Hør to utgaver etter hverandre. Er det samme slått?" }),
    { eks: "Her er to utgaver av begynnelsen på masurkaen. Den øverste er notene over. Den nederste er slik en annen kunne ha husket den. Er det samme slått?", los: ["**Finn det som er likt:** Begge begynner på G, klatrer til D i takt 1 og lander på E i takt 2. Akkordene G og C passer til begge.", "**Finn det som er ulikt:** Den nederste har færre toner i takt 1 og en liten sving innom Fiss i takt 2.", "**Hva betyr mest?** De tunge tonene og retningen er de samme. Forskjellen er pynt og rytme.", "**Svar:** Samme slått, to utgaver. Hadde den nederste gått et annet sted i takt 2, ville vi begynt å tvile.", "Slik arbeider også de som gransker folkemusikk: først de tunge tonene, så pynten."], f: stabel(F.noter("G4:.5 B4:.5 D5:.5 B4:.5 G4:.5 B4:.5 | E5:.5 E5:.5 E5 E5", { takt: "3/4", toneart: 1, b: 440, akk: ["G", "", "", "", "", "", "C"] }), F.noter("G4 B4:.5 D5:.5 B4 | E5:.5 F#5:.5 E5 D5", { takt: "3/4", toneart: 1, b: 440, akk: ["G", "", "", "", "C"] })) },
    `### Å synge på gammelt vis

**Kveding** er å synge uten instrumenter, ofte på dialekt og med små snirkler på tonene. Man kveder mest i Telemark og Setesdal. Et **stev** er én strofe på fire linjer, og stev kan også brukes som en slags samtale: Den ene kveder, den andre svarer med et nytt. En **ballade** er en lang vise som forteller en historie, som «Draumkvedet».`,
    ...sang("haavard_hedde", { akk: false, t: "♪ Hør på nettsiden først. Syng så uten komp, slik en kveder ville gjort. Den er laget for én stemme og en stille stue.", gjor: "1. Les teksten høyt på din egen dialekt. Hva må endres?\n2. Syng ett vers uten komp. Tempoet bestemmer teksten, ikke omvendt.\n3. Legg til én liten snirkel på en lang tone.\n4. Snakk om det: Hva slags kar er Håvard, og hva har skjedd i siste vers?" }),
    `### Dansene og takten

**Springar**, **pols**, **halling** og **gangar** er de eldste dansene. De kalles bygdedanser. **Vals**, **polka**, **masurka** og **reinlender** kom fra Europa på 1800-tallet. Da var de ny, moderne ungdomsmusikk. I dag kaller vi dem gammeldans.

I springar og pols er det tre slag i takten. Noen steder er de like lange. Andre steder, som i Telemark, er de **ulikt lange**.`,
    { f: to([slag3([1 / 3, 1 / 3, 1 / 3], "Jevne slag"), 300], [slag3([.39, .35, .26], "Ujevne slag"), 300]), t: "Hvert felt er ett slag. Til høyre er det første slaget langt og det siste kort. Lengdene er omtrentlige og skifter fra bygd til bygd." },
    `Dette kan ikke skrives nøyaktig med vanlige noter. Du må lære det av noen som kan det, og helst danse det. Det er en god grunn til å ta vare på folk, ikke bare på ark.

### Slik ble den tatt vare på

- **Læremestre:** Den unge satt ved siden av den gamle og hermet.
- **Samlere** gikk fra bygd til bygd på 1800-tallet og skrev ned.
- **Scenen:** I januar 1849 spilte **Myllarguten**, en fattig spelemann fra Telemark, på konsert med verdensstjernen **Ole Bull** i Christiania. Byfolket satt stille og hørte på slåtter.
- **Kappleiken:** en konkurranse i spill, kveding og dans. Den første for fele var i Bø i 1888. Landskappleiken har vært arrangert siden 1923.
- **Opptak** i arkiver, der vi kan høre folk som døde for hundre år siden.`,
    { f: F.bilde("hardingfele_deler", { navn: true, anim: false, maks: 520 }), t: "Hardingfela har fire strenger som spilles, og fire eller fem under som bare klinger med. Det gir den sirklende, skimrende lyden." },
    `### Slik blir den ny

I 2024 sto bandet **Gåte** på scenen i Eurovision med «Ulveham». Låta bygger på en ballade fra middelalderen og har med en gammel kulokk, og den ble spilt med elgitarer og trommer. Noen jublet, og noen ristet på hodet. Slik har det vært hver gang. Da trekkspillet kom til bygdene på slutten av 1800-tallet, mente mange at det ville ta livet av fela.`,
    { regel: "- Hva må være likt for at det fortsatt skal være den samme låta: melodien, rytmen, språket, måten å spille på?\n- Hvem har lært den bort, og hva ville de sagt?\n- Får nye folk lyst til å høre originalen etterpå?", navn: "Spør når noe gammelt blir nytt" },
    ...sang("rolandskvadet", { akk: true, vers: false, b: 680, t: "♪ Hør på nettsiden. Visa er norsk, men handler om et slag i Pyreneene i år 778. Slik reiste nyheter: sakte, og på rim.", gjor: "1. Syng verset slik det står, med tramp på 1 og 3.\n2. Lag en ny utgave der **én** ting er endret: instrument, tempo, taktart eller språk.\n3. Forklar hva dere tok vare på." }),
    { feil: "Å tro at tradisjon er det motsatte av nytt. Tradisjon er det hver generasjon *velger* å ta med seg. Det som aldri endrer seg, står på museum. Det kan også være fint, men ingen danser til det." }
  ], oppg: [
    O(1, "Hva er kveding, og hva er en slått?", "Kveding er tradisjonell sang uten instrumenter. En slått er et stykke folkemusikk, oftest til dans."),
    O(2, "Nevn tre måter folkemusikk er blitt tatt vare på.", "For eksempel læremestre, samlere med noter, opptak i arkiv og kappleik."),
    O(3, "Hvorfor finnes den samme slåtten i flere utgaver? Bruk ordet *gehør*.", "Fordi den er lært på gehør. Hver spelemann husker og endrer litt, og utgavene går videre til nye."),
    O(4, "Sammenlign trekkspillet på slutten av 1800-tallet med elgitaren i folkemusikk i dag. Hva er likt i måten folk reagerte på?", "Begge var nye og sterke lyder som noen mente ødela tradisjonen. Trekkspillet er i dag en selvsagt del av den. Et godt svar nevner også forskjeller, som at elgitaren kommer fra en annen musikktype."),
    O(5, "Lag en plan for å ta vare på én sang fra din egen familie eller ditt eget nærmiljø. Hvem må du spørre, hva må du skrive ned, og hva kan ikke skrives?", "Spør den som kan den, og be om lov til opptak. Skriv tekst, melodi, hvem som lærte den bort, og når den ble brukt. Klangen, dialekten og stemningen er det bare opptak og læring som tar med seg.")
  ] },
  { navn: "Joik og samisk musikk", ferd: ["mu8-samisk"], km: "KM13735", antall: [0, 0, 1, 1, 1], inn: [
    `**Joik** er en av de eldste musikkformene i Europa som fortsatt er i bruk. Sápmi strekker seg over deler av Norge, Sverige, Finland og Russland, og joiken har ulike navn og ulik stil på de samiske språkene.`,
    { tab: [["Språk", "Joik heter"], ["Nordsamisk", "luohti"], ["Lulesamisk", "vuolle"], ["Sørsamisk", "vuelie"]], t: "Tre av de samiske språkene. *Vuelie* er også navnet på musikken til Frode Fjellheim som åpner filmen «Frost» (2013)." },
    `### Man joiker ikke om noen. Man joiker noen

Dette er det viktigste å forstå. En vise handler *om* en person. En joik **er** personen, dyret eller stedet, i lyd. Når noen joiker et menneske som ikke er til stede, er hen på en måte der likevel.

En joik er ofte kort og har få ord, eller bare stavelser. Den går i ring og trenger verken begynnelse eller slutt. Derfor passer det dårlig å spørre om vers og refreng.

En **personjoik** hører til den som blir joiket, ikke til den som laget den. Tradisjonelt får du joiken din av en annen, og ingen bruker en personjoik uten å ha lov.`,
    { f: F.bilde("samisk_konsert", { navn: false, anim: false, maks: 560 }), t: "Konsert med joik, trommer og elektriske instrumenter. Joik er musikk som lages nå." },
    `### Kalt synd, og mange steder forbudt

På 1600- og 1700-tallet drev misjonærer kampanje mot samisk tro. Joiken ble kalt synd. **Samiske trommer**, som ble brukt i religionen, ble tatt fra eierne. Mange ble brent, og andre ble sendt til museer i Europa. Bare 80–90 finnes i dag.

Så kom **fornorskingen**, som varte til godt ut på 1900-tallet. Staten ville at samer og kvener skulle bli norske. Barn ble nektet å bruke språket sitt på skolen, og joik ble mange steder forbudt i kirke og skole. I 2023 la en kommisjon fram en stor rapport for Stortinget om hva dette har gjort med folk.

Joiken forsvant likevel ikke. Den levde videre på vidda, i hjemmene og hos dem som ikke lot seg skremme, særlig i det indre av Finnmark.

### Tilbake på scenen`,
    { f: linje(1964, 2028, [[1968, "«Joikuja»\nN.-A. Valkeapää", 1, 0, GRONN], [1980, "«Sámiid\nædnan»", 0, 0, ROD], [1989, "«Gula Gula»\nMari Boine", 1, 0, GRONN], [1994, "OL på\nLillehammer", 0, 0, BLA], [2019, "KEiiNO", 1, 0, ROD]], { alt: "Tidslinje fra 1968 til 2019: Joikuja 1968, Sámiid ædnan 1980, Gula Gula 1989, OL på Lillehammer 1994 og KEiiNO 2019" }), t: "Noen tidspunkter da joik nådde nye lyttere." },
    `**Nils-Aslak Valkeapää** (1943–2001) ga ut plata «Joikuja» i 1968 og var tidlig ute med å joike sammen med nye instrumenter. I 1994 joiket han for hele verden da OL åpnet på Lillehammer.

I 1980 deltok Norge i Eurovision med **«Sámiid ædnan»**, sunget av Sverre Kjelsberg og joiket av Mattis Hætta. Det var midt i Alta-saken, der samer og miljøvernere kjempet mot utbyggingen av en elv. Tittelen betyr omtrent «samenes land». Å synge det på fjernsyn var et valg.

**Mari Boine** blandet joik, rock og jazz på «Gula Gula» (1989), med tekster om å bli gjort liten og å reise seg. Siden er det kommet mange flere: **Marja Mortensson**, som finner fram sørsamisk joik fra gamle opptak, **ISÁK** med Ella Marie Hætta Isaksen, og **KEiiNO**, som fikk flest telefonstemmer av alle i Eurovision i 2019. På festivalen **Riddu Riđđu** i Kåfjord har urfolk fra hele verden møttes siden 1991.

### Arkiv og eierskap

De eldste opptakene av joik er fra 1905. For noen familier er de en gave: En oldemor som ble tvunget til å tie, kan høres igjen. Men arkivet eier ikke personen i joiken. Loven om opphavsrett tenker på *den som laget* noe. Joiketradisjonen tenker på *den det er*. De to passer ikke helt sammen, og derfor er regelen enkel:`,
    { regel: "- **Spør** før du bruker en joik til noe som helst.\n- Si hvem som joiker, og hvilket språkområde det er.\n- Lytt til hva samiske utøvere selv sier om musikken sin.\n- Herm ikke for moro, og snakk ikke om joik som noe som *var*.", navn: "Når du møter joik" },
    { eks: "En klasse vil bruke en joik fra et opptak i et teaterstykke. Hva bør de gjøre?", los: ["**Finn ut hva det er.** Hvem joiker, hvilket språkområde er det, og er det en personjoik? Står det ikke noe sted, er det et tegn på at de bør la den være.", "**Spør.** De må spørre utøveren og den som eier opptaket. Er det en personjoik, må de også spørre den det gjelder, eller familien.", "**Si hva den skal brukes til.** Et ja til en konsert er ikke et ja til en scene der noen ler.", "**Finnes det en bedre løsning?** De kan invitere en samisk utøver eller velge en utgitt låt der artisten selv har sagt ja.", "Blir svaret nei, er saken avgjort. Stykket kan skrives om."] },
    { gjor: "1. Finn en samisk artist du ikke kjente fra før. Hør én låt to ganger.\n2. Første gang: Bare lytt.\n3. Andre gang: Hvilke instrumenter er med? Er det sang, joik eller begge deler? Hvilket språk?\n4. Finn et intervju der artisten selv forteller. Skriv én setning om hva hen sier musikken betyr.\n5. Presenter artisten for en annen på ett minutt. Si hvor du har opplysningene fra.", navn: "Lytt og lær" },
    `Hvorfor er det ingen joik med noter i denne boka? Fordi noter tar med tonene, men mister det meste av det som gjør joiken til joik: klangen, ordene som ikke er ord, og hvem den er. Og fordi det ikke er vårt å trykke.`
  ], oppg: [
    O(1, "Hva heter joik på nordsamisk og på sørsamisk?", "Luohti og vuelie."),
    O(2, "Forklar forskjellen på å synge *om* noen og å joike noen.", "En vise beskriver personen utenfra. Joiken er personen i lyd, og personjoiken hører til den som blir joiket."),
    O(3, "Hvorfor var det mer enn en sang da «Sámiid ædnan» ble framført i 1980? Bruk det som skjedde i Alta.", "Samer kjempet mot utbyggingen av Altaelva og for rettighetene sine. Å synge om samenes land og joike på fjernsyn gjorde kampen og kulturen synlig for hele Europa."),
    O(4, "Et arkiv legger ut hundre år gamle opptak av personjoiker på nettet, fritt for alle. Drøft hva som er bra med det, og hva som kan være galt.", "Bra: Etterkommere og unge utøvere finner igjen joiker, og kunnskapen tapes ikke. Galt: Joikene hører til bestemte personer og familier, og de er ikke spurt. En løsning kan være at familien og samiske institusjoner bestemmer hva som legges ut."),
    O(5, "Lag en plakat med tre råd til en klasse som skal høre joik for første gang. Begrunn hvert råd med noe fra historien.", "For eksempel: Lytt uten å herme, for joik er blitt gjort narr av og forbudt. Si navnet på utøveren, for joik er ofte omtalt uten navn. Snakk om den i nåtid, for den lages i dag.")
  ] },
  { navn: "Fra blues til rock", ferd: ["mu8-blues"], km: "KM13733", antall: [1, 2, 2, 2, 1], inn: [
    `Farid har med to plater. Han spiller ett minutt av hver. Den første er langsom og har en stemme som klager. Den andre er rask og får Juni til å tromme på en flyttekasse.

«Hva er forskjellen?» sier Farid.

«Alt», sier Juni.

«Tell taktene», sier Farid.

Det er tolv i begge. Akkordene er de samme.

### Tolv takter

**Bluesen** vokste fram blant svarte i sørstatene i USA rundt 1900. Foreldrene eller besteforeldrene deres hadde vært slaver. Musikken bygger på arbeidssanger og rop fra åkrene, og på religiøse sanger. Formen er blitt en av de mest brukte i verden:`,
    { f: tolv(), t: "Tolv takter med tre akkorder. De to første linjene i teksten er like (A A). Den tredje er svaret (B)." },
    { eks: "Bandet vil spille bluesen i A, som er enkel på gitar. Hvilke akkorder trenger de?", los: ["I C er akkordene C7, F7 og G7. De står på første, fjerde og femte trinn i C-dur.", "Tell trinn fra A: **A**, H, Ciss, **D**, **E**. Første, fjerde og femte er A, D og E.", "Bytt ut C7 med **A7**, F7 med **D7** og G7 med **E7**.", "Linje 1: A7 A7 A7 A7. Linje 2: D7 D7 A7 A7. Linje 3: E7 D7 A7 E7.", "Sjekk: Fra C til A er det tre halvtoner ned. F ned tre er D, og G ned tre er E. Det stemmer."] },
    `Tre ting gjør det til blues:

- **AAB:** Du sier noe. Du sier det igjen, så du får tid til å finne på slutten. Så kommer poenget.
- **Blåtoner:** Tersen, kvinten og septimen synges litt for lavt. De ligger *mellom* dur og moll.
- **Sving:** Åttedelene er lang–kort.

Ravi lager tekst mens de rydder. Melodien blir til underveis.`,
    { les: "Betongblues", tekst: "Jeg har blues i betongen, og veggen svarer: nei.\nJeg har blues i betongen, og veggen svarer: nei.\nMen den husker hver tone og synger den for meg.\n\nJeg la øret mot muren og hørte noen der.\nJeg la øret mot muren og hørte noen der.\nDet var bassen fra i går som fremdeles var her.", dikt: true, av: "Tekst og musikk er laget til boka.", f: betong(), t: "♪ Hør på nettsiden. Tonene Ess og B er blåtonene. I pausene er det plass til et svar fra gitar eller munnspill." },
    { gjor: "1. Syng første linje sammen. Den som ikke vil synge, spiller grunntonen C.\n2. I pausen etter hver linje svarer én med tre toner: C, Ess eller F.\n3. Skriv et tredje vers om noe som irriterer deg litt, for eksempel bussen, dusjen eller et passord. Linje 1 og 2 er like. Linje 3 er poenget.\n4. Spill det raskt, med rette åttedeler og hard skarptromme på 2 og 4. Hva har du nå?", navn: "Slik gjør dere" },
    `### Boogie: bluesen begynner å gå

Mens gitaren klager, kan bassen vandre. **Boogiefiguren** går opp og ned på tonene i akkorden:`,
    ...sang("bass_boogie", { vers: false, t: "♪ Hør på nettsiden. Hver takt er grunntone, ters, kvint og sekst, og så tilbake. Flytt samme mønster til F og G, og du har hele bluesen." }),
    `Omtrent samtidig laget pianister i USA **ragtime**: jevn venstrehånd og en høyrehånd full av synkoper. Den mest kjente var **Scott Joplin**. Sammen med blues ble det noe av grunnlaget for jazzen.`,
    ...sang("maple_leaf_rag", { akk: false, t: "Fra «Maple Leaf Rag». ♪ Hør på nettsiden. Tell sekstendedelene, og finn tonene som begynner rett før slaget." }),
    `### Nordover med strøm

Fra 1910-tallet til 1970-tallet flyttet rundt **seks millioner** svarte fra sørstatene til byene i nord og vest. De flyktet fra raselover, vold og fattigdom, og de ville ha arbeid. Det kalles **den store migrasjonen**.

Mange kom til Chicago. I bråkete klubber druknet kassegitaren. **Muddy Waters** og andre koblet til forsterker, og bluesen fikk en ny kropp: elgitar, bass, trommer og munnspill rett i mikrofonen.

**Sister Rosetta Tharpe** hadde alt rundt 1940 stått med elgitar og spilt gospel så publikum reiste seg. Mange av rockens første gitarister hørte på henne. I lang tid stod hun knapt i historiebøkene.

På 1940-tallet ble bluesen raskere og laget for dansegulvet. Den fikk navnet **rhythm and blues (R&B)**. På 1950-tallet ble den blandet med country og kalt **rock 'n' roll**. **Chuck Berry** skrev om skole, biler og gitarer, som i «Johnny B. Goode» (1958). **Little Richard** hamret på pianoet. I 1977 sendte NASA «Johnny B. Goode» ut i rommet på en gullplate med romsonden Voyager. Den er på vei bort fra solsystemet med under tre minutter rock og en hilsen fra jorda.

### Hvem laget den, og hvem tjente på den?

USA hadde raseskille. Radiostasjoner og platebutikker delte musikk i «svart» og «hvit». I 1953 ga **Big Mama Thornton** ut «Hound Dog». Tre år senere ga **Elvis Presley** ut sin utgave. Den ble en av de største slagerne i tiåret, og mange tror fortsatt at den var den første.

Elvis elsket musikken han vokste opp med, og sa åpent hvor den kom fra. Men radioen spilte ham der den ikke spilte dem. Begge deler er sant.`,
    { regel: "Hvem **laget** musikken? Hvem ble **hørt**? Hvem fikk **betalt**?\nEr svaret tre ulike navn, har du funnet noe viktig.", navn: "Tre spørsmål til musikkhistorien" },
    `På 1960-tallet lærte britisk ungdom bluesen fra importerte plater. Et band i London tok navnet sitt fra en låt av Muddy Waters: **The Rolling Stones**. Så reiste de til USA og spilte den for hvite tenåringer som aldri hadde hørt om mannen som bodde i nabobydelen.`,
    { feil: "Å si at én person «fant opp» rocken. Den ble til da blues, gospel, R&B og country møttes i byer fulle av folk som hadde flyttet. Spør heller hva som måtte være på plass." }
  ], oppg: [
    O(1, "Hvor mange takter har en vanlig blues, og hvor mange ulike akkorder?", "Tolv takter og tre akkorder."),
    O(2, "Skriv bluesen i G. Akkordene er G7, C7 og D7. Sett dem inn i de tolv taktene.", "G7 G7 G7 G7 | C7 C7 G7 G7 | D7 C7 G7 D7"),
    O(3, "Hva gjorde forsterkeren mulig, både for musikken og for musikerne?", "Gitaren kunne høres i store, bråkete rom og spille melodi og solo. Små band kunne fylle steder som før krevde storband, og lyden fikk vreng og lengde."),
    O(4, "Forklar hvordan både flytting, teknologi og raseskille formet rocken. Bruk ett eksempel på hver.", "Flytting: Den store migrasjonen brakte bluesen til Chicago. Teknologi: Muddy Waters brukte forsterker. Raseskille: «Hound Dog» ble kjent med Elvis, ikke med Big Mama Thornton."),
    O(5, "Skriv et bluesvers (AAB) om noe helt hverdagslig. Forklar etterpå hva som skjer med teksten når linje 1 gjentas, og hva du gjorde for at linje 3 skulle lande.", "Gjentakelsen gir trykk og forventning. Linje 3 bør gi en vri eller en forklaring, og rime på de to første.")
  ] },
  ...BOKER["musikk-8"].k5()
  ],
  sam: ["Folkemusikk går fra person til person på gehør. Derfor finnes slåttene i mange utgaver.", "Man joiker ikke om noen, man joiker noen. Spør alltid før du bruker en joik.", "Bluesen har tolv takter, teksten går AAB, og blåtonene ligger mellom dur og moll.", "Flytting, strøm og raseskille formet rocken. Spør hvem som laget musikken, og hvem som fikk betalt.", "Ungdomskulturen vokste fram da tenåringer fikk fritid og egne penger.", "Dans forteller hvem som får være sammen, og hvordan."]
}
]];
}
