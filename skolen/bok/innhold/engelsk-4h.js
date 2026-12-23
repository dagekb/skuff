/* Engelsk 4, kapittel 8: The Little Theatre (lørdag kveld og etterpå). Alle sporene blir forklart i 8B. */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, BR, FF, sky, hvem, gerald, rev, sel, hone, koffert, aapenKoffert, sokk, egg, kortbunke, notatbok, vekkeur, flosshatt, boksen, scenerom, teppe, dukketeater, stjerner, hylle, tre, gran, kart, scene, foto, si, nr, prat, boks, lin, kort, samtale, lang, epost, melding, notat, plakat, skilt, oppslag, ep, saken, rutenett, fyll, setninger, sjekk, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, vits } = V;
  const bak = () => scene(1000, 460, '<rect width="1000" height="460" fill="#4a3f6e"/><rect y="372" width="1000" height="88" fill="#a9784a"/>' + [0, 1, 2].map(i => `<path d="M0 ${394 + i * 24}H1000" stroke="#8a5a2c" stroke-width="2"/>`).join("") + P("M0 0H1000V34Q900 60 800 34T600 34T400 34T200 34T0 34Z", "#c8323c") + R(30, 120, 170, 170, "#e9edf5", 8, 4) + [...Array(5)].map((_, i) => C(46 + i * 35, 110, 9, "#ffe08a", 2.4)).join("") + EM(80, 250, "🎭", 60) + EM(150, 250, "🎩", 50) + `<path d="M820 70H980" stroke="${S}" stroke-width="6"/>` + ["#7a5bd0", "#2f8f5a", "#e07b1f"].map((f, i) => P(`M${838 + i * 48} 74L${822 + i * 48} 180H${860 + i * 48}L${850 + i * 48} 74Z`, f)).join("")
    + G(260, 446, 1.12, hvem("niamh", { munn: "ler", h: [48, -138] })) + G(375, 446, 1.12, hvem("eli", { munn: "smil" })) + G(495, 446, 1.12, hvem("zara", { munn: "ler" })) + G(615, 446, 1.12, hvem("mei", { munn: "smil" })) + G(735, 446, 1.12, hvem("gwen", { munn: "ler", v: [-48, -138] })) + G(110, 450, 1.1, hvem("una", { munn: "smil" })) + G(880, 450, 1.05, hvem("omar", { munn: "ler" })), "Bak scenen i teateret. Fem barn fra ulike land står sammen med Una og Omar.");
  const verden = () => kart("verden", { utsnitt: [-46, -128, 74, 160], farg: { IE: "gronn", CA: "rod", US: "bla", AU: "gul", GB: "lilla", GH: "oransje", NO: "rod" }, navn: false, elver: false, punkt: [["Niamh", 53.3, -9, "gronn", "v"], ["Eli", 45.5, -73.6, "rod", "h"], ["Zara", 41.9, -87.6, "bla", "v"], ["Mei", -37.8, 145, "gul", "v"], ["Gwen", 53.3, -3.8, "lilla", "h"]], alt: "Verdenskart der Irland, Canada, USA, Australia, Storbritannia, Ghana og Norge er fargelagt" });
  const reise = () => kart("europa", { utsnitt: [50.2, -8.5, 57.4, 3.5], farg: { GB: "gul" }, navn: false, elver: false, punkt: [["Edinburgh", 55.95, -3.19, "rod", "v"], ["London", 51.51, -.13, "rod", "h"], ["Crewe", 53.09, -2.44, "rod", "v"], ["York", 53.96, -1.08, "rod", "h"], ["Llandudno", 53.32, -3.83, "rod", "v"]], linje: [{ p: [[55.95, -3.19], [51.51, -.13], [53.09, -2.44], [53.96, -1.08], [53.32, -3.83]], farge: "bla" }], alt: "Kart over reisen: Edinburgh, London, Crewe, York og Llandudno" });
  // Kofi og alt som lå i den gule kofferten
  const alt = () => scene(1000, 520, scenerom(1000, 520, "", { lys: true }) + G(500, 486, 1.25, aapenKoffert(G(-60, -66, .9, notatbok()) + G(-10, -66, .8, egg()) + G(50, -70, .72, kortbunke()))) + G(270, 500, 1.24, hvem("kofi", { munn: "ler", h: [50, -138], hatt: true })) + `<g transform="translate(332 330) rotate(-7)">${sokk(17)}</g>` + G(740, 500, 1.2, hvem("una", { munn: "ler" })) + G(840, 500, 1.2, hvem("leo", { munn: "o" })) + G(110, 502, .98, hvem("abena", { munn: "smil" })) + G(930, 494, .7, vekkeur()), "En gutt i rød genser og flosshatt drar en endeløs stripete sokk ut av den gule kofferten. Una og Leo ser på.");
  const show = () => scene(1000, 520, scenerom(1000, 520, G(210, 60, 1, dukketeater(580, 360, (b, h) => `<rect width="${b}" height="${h}" fill="#22305e"/>` + stjerner(b, h, 20, 4) + G(60, h + 14, .8, gran()) + G(b - 50, h + 14, .9, gran()) + G(b * .5, h + 22, 1, gerald({ munn: "o", v: [-60, -100], h: [60, -100] })) + G(b * .27, h + 22, .84, rev()) + G(b * .75, h + 22, .84, sel()))) + teppe(1000, 520, { aapning: .74, topp: 56 })) + [...Array(9)].map((_, i) => C(60 + i * 110, 506, 34, ["#2b2440", "#3a2f56", "#231d38"][i % 3], 0) + E(60 + i * 110, 548, 54, 34, ["#2b2440", "#3a2f56", "#231d38"][i % 3], 0)).join("") + si(500, 14, "One sheep, two sheep …", { s: 28, til: [0, 26] }), "Dukketeateret på scenen. Trollet står i midten med reven og selen ved siden av. Publikum sitter foran.");
  const dag = l => l.map(([a, b, c, d]) => [en(a), en(b), en(c), d]);

  return fet([
  { navn: "The Little Theatre",
    f: scene(1000, 440, '<rect width="1000" height="440" fill="#2b3560"/>' + stjerner(1000, 160, 36, 8) + C(110, 74, 34, "#fff3c4", 0) + '<rect y="380" width="1000" height="60" fill="#5b5f77"/>' + R(270, 110, 460, 272, "#efe4cb", 6) + P("M250 112L500 24L750 112Z", "#c8323c") + TX(500, 92, "THEATR FACH", { s: 38, f: HV }) + [330, 420, 580, 670].map(x => R(x - 13, 130, 26, 250, "#fffaf0", 4, 3)).join("") + R(450, 196, 100, 186, "#7a4a22", 4) + `<path d="M500 196V382" stroke="${S}" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => C(290 + i * 52, 122, 7, "#ffe08a", 2)).join("") + G(130, 432, 1.05, hvem("mira", { munn: "ler" })) + G(230, 434, 1, hvem("omar", { munn: "ler" })) + G(780, 432, 1.05, hvem("una", { munn: "smil" })) + G(870, 436, .8, koffert({ lapp: false })) + G(945, 432, 1.05, hvem("leo", { munn: "lukket" })), "Det lille teateret i Llandudno om kvelden, med lys rundt taket. Vennene står utenfor."),
    laer: ["Fortelle om livet i land der folk snakker engelsk, og om Norge", "Kjenne igjen ord som har reist mellom språkene", "Skrive dine egne tekster fra idé til ferdig", "Spille et lite teaterstykke på engelsk"],
    inn: ["Klokka er fem på lørdag. Teateret er ikke større enn en gymsal, og det lukter støv, appelsiner og varmt lys. Bak scenen krangler noen om hva en heis heter.\n\nI kveld skal alt på plass: dukkene, stemmen, kofferten og eieren. Du har alle sporene. Vet du allerede hvordan det henger sammen?"],
    del: [
    /* ---------- 8A ---------- */
    { navn: "Bak sceneteppet", ferd: ["e4-land"], antall: [0, 1, 0, 1, 0], inn: [
      ep("Behind the curtain", "Theatr Fach, Saturday, five o'clock", `“Where's the elevator?” asks a girl with a big drum.
“The *what*?” says another girl.
“The elevator! You go in, you push a button, and you go up.”
“Oh! The *lift*!” says the girl. “We don't have one, but there's a ramp. *Croeso!* That means welcome. I'm Gwen. I live here.”
“I'm Zara, from Chicago,” says the girl with the drum. “Hey, are you from Norway? Do you ski to school?”
“No,” says Una. “I take the bus.”
“Oh,” says Zara. “I take the bus too!”

There are children everywhere. A girl with red hair is tuning a violin. “I'm Niamh. You say it *Neev*,” she says. “Don't ask me about the letters.”
“Eli, from Canada,” says a boy.
“Aha!” says Tone. “Then you like ice hockey!”
“I like chess,” says Eli. “Do *you* like chess?”
“Mei, from Melbourne in Australia,” says the last girl. “And no, I don't have a kangaroo.”

Omar starts to laugh. “We ask the wrong questions,” he says. “We should ask: *What's it like where you live?*”

So they do. And they talk and talk, until Una sees somebody at the back. On the stairs sits a boy in a red jumper. He isn't talking to anybody. Next to him there is a yellow suitcase.`, "curtain;sceneteppe|push a button;trykke på en knapp|ramp;rampe|tune;stemme (et instrument)|kangaroo;kenguru|wrong;feil|until;helt til|at the back;bakerst", bak()),
      { f: verden(), t: "Her kommer de fra. Ghana i Vest-Afrika er også farget. Det får du vite mer om snart." },
      "Engelsk er morsmål i noen land. I mange andre land, som Ghana og India, bruker folk engelsk på skolen eller på jobben og snakker andre språk hjemme.\n\n### What's it like where you live?",
      { les: "Five answers", av: "Dette fortalte barna bak scenen", tekst: `**Niamh, Ireland:** {en:The road signs here are in two languages, Irish and English. On 17 March it's St Patrick's Day. We have a big parade, and I play in it.}

**Zara, the USA:** {en:For St Patrick's Day they make the river in Chicago green! On 4 July we have fireworks, because it's the birthday of our country.}

**Eli, Canada:** {en:I live in Montreal. I speak French at home and English with my cousins. We have Thanksgiving in October. We eat a lot and say thank you for good things.}

**Mei, Australia:** {en:Our seasons are upside down. Christmas is in the middle of the summer! Some families have lunch on the beach. We eat noodles and mango at Grandma's house.}

**Gwen, Wales:** {en:At my school we speak Welsh. On 1 March it's St David's Day, and we wear a yellow flower. And I have a school uniform, but I always lose the tie.}`, f: V.ordhjelp("road sign;veiskilt|parade;opptog|fireworks;fyrverkeri|Thanksgiving;høsttakkefest|season;årstid|upside down;opp ned|school uniform;skoleuniform|tie;slips") },
      { feil: "{en:You are from Canada, so you like ice hockey.}", rett: "{en:You are from Canada. What do you like doing?} Folk i samme land er like forskjellige som folk i klassen din. Ikke alle nordmenn går på ski, og ikke alle briter drikker te. *Spør*, så får du vite noe sant." },
      "### To slags engelsk\n\nBritisk og amerikansk engelsk er samme språk, men noen ting har to navn. Ingen av dem er feil. Det er bare lurt å holde seg til én av dem i samme tekst. I denne boka skriver vi britisk.",
      { tab: [["Norsk", "Britisk", "Amerikansk"], ["heis", "{en:lift}", "{en:elevator}"], ["godteri", "{en:sweets}", "{en:candy}"], ["kjeks", "{en:biscuit}", "{en:cookie}"], ["bukser", "{en:trousers}", "{en:pants}"], ["høst", "{en:autumn}", "{en:fall}"], ["fortau", "{en:pavement}", "{en:sidewalk}"], ["ferie", "{en:holiday}", "{en:vacation}"], ["farge", "{en:colour}", "{en:color}"]], t: "Si {en:pants} i London, og noen begynner å le. Der betyr det underbukser." },
      { regel: "I Storbritannia, Irland og Australia kjører bilene på **venstre** side. Skal du over veien der, ser du til **høyre** først.", navn: "Look right!" },
      { snakk: "Snakk om likheter og forskjeller: bursdag, frokost, skolevei, klær på skolen, høytider. Hva gjør dere hjemme? Hva vet dere om andre land? Lag så tre gode spørsmål til et barn i et annet land: {en:What do you …? Is it … where you live? Do you …?}", navn: "Et godt spørsmål" }
    ], oppg: [
      Par(1, "Britisk og amerikansk. Trekk strek mellom ord som betyr det samme.", "lift;elevator|sweets;candy|biscuit;cookie|autumn;fall|holiday;vacation", { h: "en" }),
      O(2, "Hvem sier det? Skriv navnet.", fyll(["“I speak French at home.” ____________", "“We have Christmas in the summer.” ____________", "“I always lose my tie.” ____________", "“There are two languages on our road signs.” ____________"]), "a) {en:Eli} b) {en:Mei} c) {en:Gwen} d) {en:Niamh}"),
      O(3, "Svar på engelsk med hele setninger.\n\na) {en:How does Una go to school?}\n\nb) {en:What do people in Chicago do with the river for St Patrick's Day?}\n\nc) {en:What do they have in Canada in October?}", "", "a) {en:She takes the bus.} b) {en:They make it green.} c) {en:They have Thanksgiving.}", { linjer: 4 }),
      O(4, "Gjør om til et godt spørsmål i stedet for å gjette.\n\na) {en:You're from Norway, so you eat fish every day.}\n\nb) {en:You're from Australia, so you can surf.}\n\nc) {en:You live in London, so you know the king.}", "", "For eksempel: a) {en:Do you like fish? What do you eat?} b) {en:Can you surf?} c) {en:What's it like in London?}", { linjer: 4 }),
      Skriv(5, "Zara spør: {en:What's it like where you live?} Svar henne på engelsk. Fortell om stedet ditt, en dag dere feirer, og én ting som overrasker folk. Avslutt med et spørsmål til henne.", 7, "{en:Hi Zara! I live in a small town by a fjord. In the winter it is dark in the afternoon, and we use reflectors. On 17 May we celebrate our constitution. We don't have soldiers in the parade, we have children! And we eat a lot of ice cream. Some people think we have polar bears in the street, but we don't! Do you have a favourite day?}")
    ] },
    /* ---------- 8B ---------- */
    { navn: "Ord på reise", ferd: ["e4-ordreise"], antall: [0, 1, 1, 0, 0], inn: [
      ep("The boy on the stairs", "Theatr Fach, Saturday, half past five", `Una walks slowly over to the boy. She puts her yellow suitcase next to his yellow suitcase.

“Excuse me,” she says. “I think this one is yours.”

The boy looks at the suitcase. He looks at Una. Then he jumps up.
“My sock!” he shouts. “My clock! My EGG!” He hugs the suitcase. “I'm Kofi. I'm from Kumasi in Ghana. You're Una! I read your script. It's the best troll story in the world.”
“You were in the café in Edinburgh,” says Una. “At the next table. With a coin.”
“And then the cannon went BOOM,” says Kofi, “and I took the wrong suitcase. I'm so sorry.”
“*I* took the wrong suitcase,” says Una. “I'm sorry too.”

They look at each other. Then they start to laugh, and they can't stop.

“Can I ask you something?” says Omar. He has his pencil ready. “Can I ask you *everything*?”`, "slowly;sakte|yours;din|hug;klemme|script;manus|cannon;kanon|each other;hverandre|everything;alt", alt()),
      "Omar spurte om alt, og Kofi svarte:",
      { tab: [["Tingen", "Forklaringen"], ["{en:the sock}", "{en:My grandmother made it. I pull it out of a hat, and it never ends!}"], ["{en:the clock with no hands}", "{en:I show it to the audience and say: “Can you give me a hand?”}"], ["{en:the wooden egg}", "{en:It vanishes. Last year I left it at home. That's why I wrote the note.}"], ["{en:the seven blank cards}", "{en:They aren't blank. When they get warm, you can read them!}"], ["{en:number 544}", "{en:There are 544 steps from my door to my school.}"], ["{en:Professor Peck}", "{en:She's at home with Grandma. She doesn't like trains.}"], ["{en:the hen in the café}", "{en:She isn't mine! I don't know that hen.}"], ["{en:the train trip}", "{en:Auntie Abena is making a book about old stations. She takes the photos, and I practise.}"]], t: "{en:Give me a hand} betyr «hjelp meg», men {en:hands} er også viserne på ei klokke." },
      { gjor: "Lag Kofis usynlige skrift! Dypp en bomullspinne i sitronsaft, skriv et ord på hvitt papir, og la det tørke. Da er kortet blankt. Legg det på et kjøkkenhåndkle, og be en voksen stryke over det med et varmt strykejern uten damp. Saften blir brun før papiret, og ordet kommer fram. Bruk aldri stearinlys eller annen ild, for papiret kan ta fyr.", navn: "The seven blank cards" },
      { les: "Seven days, seven names", av: "Dette stod på kortene til Kofi", tekst: `{en:In Ghana many children get a name for the day they were born. I was born on a Friday, so I'm Kofi. My auntie was born on a Tuesday. Her name is Abena. What's your name in Ghana?}`, f: `<div style="font-size:.95em">${rutenett([en("Day"), en("Boy"), en("Girl")], [["Monday", "Kwadwo", "Adwoa"], ["Tuesday", "Kwabena", "Abena"], ["Wednesday", "Kwaku", "Akua"], ["Thursday", "Yaw", "Yaa"], ["Friday", "Kofi", "Afua"], ["Saturday", "Kwame", "Ama"], ["Sunday", "Kwasi", "Akosua"]].map(r => r.map(x => en(x))), { h: 1.5 })}</div>` },
      "Navnene er fra akanspråkene, og ett av dem heter twi. Det snakker Kofi hjemme. Han sier {en:akwaaba} når noen kommer, og {en:medaase} når han takker. På skolen snakker han engelsk.\n\n### Ord pakker også koffert\n\nNår folk reiser, handler og flytter, blir ordene med. Engelsk er fullt av ord fra hele verden, og mange av dem har reist videre til norsk.",
      { tab: [["Ordet", "Kommer fra", "Betydde først"], ["{en:karate}", "japansk", "tom hånd"], ["{en:shampoo}", "hindi", "massere, kna"], ["{en:robot}", "tsjekkisk", "tvangsarbeid"], ["{en:ski}", "norsk", "kløyvd tre"], ["{en:kangaroo}", "et språk i Australia", "en slags kenguru"], ["{en:window}", "norrønt", "vindauga, altså vindøye"]], t: "Engelsk har fått {en:egg, knife, sky, skin} og {en:they} fra vikingene også." },
      { f: rutenett([en("English"), "Norsk", "Svensk", "Tysk", "Nederlandsk"], [[en("water"), "vann", "vatten", "Wasser", "water"], [en("house"), "hus", "hus", "Haus", "huis"], [en("book"), "bok", "bok", "Buch", "boek"], [en("green"), "grønn", "grön", "grün", "groen"]], { h: 1.7 }), t: "Disse språkene er i slekt. Derfor ligner ordene, nesten som søskenbarn." },
      { regel: "Ser et engelsk ord kjent ut? Si det høyt, og tenk på norsk, dialekter og andre språk du kan. Ofte er det **i slekt** eller **lånt**.\n\nMen sjekk at det passer. {en:Gift} og {en:chef} lurte jo Tone!", navn: "Bruk alt du kan" },
      { snakk: "Hvor mange språk kan dere til sammen i klassen? Velg fem ord, for eksempel *te, sukker, mamma, sjokolade* og *katt*. Si dem på alle språkene dere kan. Hvilke ligner? Hvilke er helt ulike?", navn: "Ordjakt i verden" }
    ], oppg: [
      Par(1, "Hva hører sammen?", "the sock;never ends|the clock;has no hands|the cards;have secret words|the egg;vanishes|the hen;stays at home", { h: "en" }),
      O(2, "Skriv det norske ordet. Alle er i slekt med det engelske.", fyll(["knife → ____________", "skin → ____________", "winter → ____________", "bread → ____________", "finger → ____________"]), "a) kniv b) skinn (eller hud) c) vinter d) brød e) finger"),
      O(3, "Hvilket språk kommer ordet fra? Bruk tabellen.\n\na) {en:Clean your hair with this!}\n\nb) {en:It jumps, and it has a pocket.}\n\nc) {en:You need two of them, and snow.}", "", "a) {en:shampoo}: hindi b) {en:kangaroo}: et språk i Australia c) {en:ski}: norsk", { linjer: 3 }),
      O(4, "Norsk låner mange ord fra engelsk. Finn minst seks engelske ord som du og vennene dine bruker når dere snakker norsk. Skriv et norsk ord som kan brukes i stedet for tre av dem.", "", "For eksempel: {en:chips, team, game, skateboard, pc, stress, cool, sorry}. Rullebrett for {en:skateboard}, lag for {en:team} og unnskyld for {en:sorry}.", { linjer: 4 }),
      O(4, "Hva var egentlig L.T., og hvorfor stod det S på lappen? Forklar hele lappen fra boksen med dine egne ord.\n\n{en:S 10/10 · 7.30 · L.T. Don't forget the egg!}", "", "S er {en:Saturday}, 10/10 er den tiende oktober, 7.30 er halv åtte om kvelden, og L.T. er {en:Little Theatre} (Theatr Fach). Kofi måtte huske treegget, som han skulle trylle bort.", { linjer: 4 }),
      Skriv(5, "Finn opp et nytt ord som både norsk og engelsk mangler. Hva betyr det, og hvordan ble det til? Skriv på engelsk, og lag to eksempelsetninger.", 6, "{en:The word is *snoozle*. It's a verb. It means “sleep on a train with your mouth open”. It comes from *snooze* and *noodle*. Tone snoozles every afternoon. Please don't snoozle on my shoulder!}")
    ] },
    /* ---------- 8C ---------- */
    { navn: "Din tur til å skrive", ferd: ["e4-skriv"], antall: 0, inn: [
      ep("The show", "Theatr Fach, Saturday, half past seven", `“We have a problem,” says Mira. “Leo is the troll, and he can't speak.”
Leo nods. He tries to say something. It sounds like a very small mouse.
“I know the script,” says Kofi. “I read it to Gerald every night on the train. I can say all the words. But I can't move a puppet.”
Leo holds up two fingers and smiles. *He* can move a puppet.

So that's how they did it. The curtain went up. Leo moved the troll, and Kofi was his voice. When Grums said, “I can't close my eyes, they're BUTTONS,” a man in the front row laughed so much that he fell off his chair.

After that it was Kofi's turn. He pulled the sock out of a hat, and it went all the way to the back row. He took a coin out of Gwen's ear. Then he needed an assistant.
“A good assistant never tells,” said Kofi, and he looked at Leo.
Leo pointed at his throat. He couldn't tell anybody *anything*. It was perfect.

Kofi put the wooden egg under his hat. “One, two, three!” The hat was empty. Everybody gasped.
“Where is it?” shouted the audience.
Tone opened her handbag to find a tissue. She screamed.
“I didn't put it there!” she said.`, "nod;nikke|sound like;høres ut som|move;bevege|that's how;det var slik|front row;første rad|turn;tur|all the way;helt|throat;hals|empty;tom|tissue;papirlommetørkle|scream;hyle", show()),
      { f: saken(8, "Saturday 10 October", "Llandudno", ["The owner is Kofi from Ghana. Case closed!", "The boy with the coin sat at the next table the whole time.", "Every clue was in the suitcase."], [["Mira", "We listened to the words, but we didn't listen to all the letters."], ["Omar", "Next time we ask more questions."], ["Una", "His name is Gerald Grums now. He likes it."], ["Leo", "(very quietly) I said spy."]], "Når skjønte du hvem eieren var? Hvilket spor hjalp deg mest?") },
      "Fortellingen er slutt, men ikke skrivingen. Tre dager senere kom denne e-posten:",
      { f: epost({ fra: "Kofi", til: "Una, Leo, Mira and Omar", emne: "Home again!", dato: "Tuesday 13 October", tekst: `Dear friends,\n\nHow are you? I'm home in Kumasi again, and it's hot and sunny.\n\nFirst we flew to Accra, and then we took a bus. I was very tired, but I was happy. Professor Peck was happy too. She sat on my suitcase all day, and in the evening there was an egg in it. A real one!\n\nI think it was good that I lost my suitcase, because then I found you.\n\nWhat are you doing now? Is Leo talking again? Please write back!\n\nLove from Kofi\n\nPS: Grandma is knitting a sock for Gerald. It's only one metre long.` }) },
      { tab: [["Se hva Kofi gjør", "Eksempel fra e-posten"], ["Han hilser og spør.", "{en:Dear friends, How are you?}"], ["Han forteller i rekkefølge.", "{en:**First** we flew … **and then** we took …}"], ["Han binder setninger sammen.", "{en:I was very tired, **but** I was happy.}"], ["Han sier hva han synes, og hvorfor.", "{en:**I think** …, **because** then I found you.}"], ["Han spør om noe til slutt.", "{en:Is Leo talking again?}"]] },
      "### Fra idé til ferdig tekst\n\nIngen skriver en god tekst på én gang. Una skriver slik:",
      { eks: "Una skal svare Kofi.", los: ["**Ideer på norsk eller engelsk:** Leo snakker igjen · Grums i vinduet · mormor lo · ny forestilling?", "**Én setning av hver idé:** {en:Leo talks again. Grums sits in the window. Grandma laughed at the name.}", "**Bind sammen og fyll på:** {en:Leo is talking again, and now he never stops! Grums is sitting in the window, because he likes the view.}", "**Les høyt og rett:** Har alle verbene riktig form? Er {en:I} stor?"] },
      { regel: "- {en:and} (og), {en:but} (men), {en:so} (så), {en:because} (fordi)\n- {en:First … Then … After that … In the end …}\n- {en:I think … My favourite part was …}", navn: "Lim til setningene" },
      { feil: "{en:In saturday i was on a theatre and it was fun and i saw a troll and he was fun.}", rett: "{en:On Saturday I was at a theatre. It was fun! I saw a troll, and he was very funny.} Del opp lange setninger. {en:Fun} er *gøy*, og {en:funny} er *morsom*, altså noe du ler av." },
      { f: boks(`<p style="margin:0 0 .3em;font-weight:800">Sjekkliste for alle tekster</p>` + sjekk(["Hver setning begynner med stor bokstav og slutter med punktum, spørsmålstegn eller utropstegn.", "{en:I}, navn, dager og måneder har stor bokstav.", "{en:He, she} og {en:it} har s på verbet når det er nå.", "Fortellinger om i går har verb i fortid.", "Jeg har brukt {en:because} eller {en:but} minst én gang.", "Jeg har lest teksten høyt for noen."])) }
    ], oppg: [
      O(1, "Fyll ut, så har du en ferdig tekst om deg selv.", fyll(["My name is ____________________.", "I live in ____________________.", "I like ____________________, because ____________________.", "I don't like ____________________.", "My favourite animal is ____________________."]), "For eksempel: {en:My name is Ida. I live in Bodø. I like climbing, because it's a bit scary. I don't like raisins. My favourite animal is the octopus.}"),
      O(2, "Lim sammen setningene med {en:and, but, so} eller {en:because}.\n\na) {en:I was hungry. I ate a banana.}\n\nb) {en:The troll was tired. He couldn't sleep.}\n\nc) {en:Tone screamed. There was an egg in her bag.}", "", "a) {en:I was hungry, so I ate a banana.} b) {en:The troll was tired, but he couldn't sleep.} c) {en:Tone screamed, because there was an egg in her bag.}", { linjer: 4 }),
      Skriv(3, "Skriv et svar til Kofi, som om du var med på reisen. Bruk skriverammen: hils · svar på spørsmålet hans · fortell én ting som har skjedd · si hva du synes · still et nytt spørsmål · avslutt.", 9, "{en:Dear Kofi, Thank you for your email! Yes, Leo is talking again. Yesterday he talked for two hours about spies. I went to school on Monday, and I told my class about the never-ending sock. I think you are the best magician in the world. Can you teach me one trick? Love from …}"),
      Skriv(4, "Hva er best: å reise eller å være hjemme? Skriv hva du mener, på engelsk. Gi to grunner, og fortell hva en som er uenig, ville sagt.", 5, "{en:I think it's best to be at home, because I have my own bed and my cat is there. I also like knowing where things are. Some people think it's boring at home, but I'm never bored. I have a lot of books!}"),
      Skriv(5, "Skriv en egen fortelling om noe som blir borte. Planlegg først: Hvem? Hva blir borte? Hvilket spor finner de? Hva går galt? Hvordan slutter det? Skriv i fortid, og ta med litt samtale i anførselstegn. Bruk et ark til hvis du trenger mer plass.", 7, "{en:One morning Amir couldn't find his left shoe. He looked under the bed and behind the door. Then he saw a small, wet footprint. “Aha!” he said. He followed the footprints into the garden. There sat a badger. It had the shoe on its head. “That's mine,” said Amir. The badger looked at him, and then it looked at his other shoe. So Amir gave it that one too. Now they both have a hat.}")
    ] },
    /* ---------- 8D ---------- */
    { navn: "The Troll Who Couldn't Sleep", ferd: [], km: "KM13350 KM13342 KM13340 KM13354", antall: 0, inn: [
      "Her er stykket som ble spilt på {en:Theatr Fach}. Nå kan dere spille det selv, med hånddukker, sokker med knappeøyne eller bare dere selv. Det trengs fire personer og et publikum som kan lage lyder.",
      { les: "The Troll Who Couldn't Sleep", av: "Et lite skuespill for fire. Teksten i parentes er det dere gjør.", tekst: `**Narrator:** {en:It is night in the forest. Everybody is sleeping. Everybody … but one.}

**Grums:** {en:One sheep, two sheep, three sheep … Hey! Number three! Stop jumping on my bed!}

**Miss Fox:** {en:Grums! It's half past one! Why are you shouting?}

**Grums:** {en:I can't sleep. My eyes are open.}

**Miss Fox:** {en:You should close them.}

**Grums:** {en:I can't close them. They're BUTTONS!}

**Miss Fox:** {en:Hm. Then you should drink some warm milk.} *(Hun gir ham en kopp. Han drikker og raper.)*

**Grums:** {en:Thank you. Now I'm awake, and I'm full.}

**Miss Fox:** {en:Then you should read a boring book.}

**Grums:** *(leser)* {en:“Page one: a potato. Page two: a potato.” Oh! What happens on page three? I can't stop!}

**Narrator:** {en:At half past two a seal comes up from the sea.} *(Publikum lager bølgelyder.)*

**Selma:** {en:What's all this noise? I'm trying to sleep down there!}

**Miss Fox:** {en:It's Grums. He can't sleep.}

**Selma:** {en:Oh, that's easy. You should go for a swim. I always sleep after a swim.}

**Grums:** {en:I can't swim. I'm made of wool!}

**Selma:** {en:Then you should sing a song. A quiet one.}

**Grums:** *(synger forferdelig høyt)* {en:LA LA LAAA!}

**Miss Fox** og **Selma:** {en:STOP!}

**Narrator:** {en:Now the whole forest is awake.} *(Publikum er ugler, ulver og sure ekorn.)*

**Grums:** *(setter seg)* {en:It's so dark. And the forest is so big.}

**Miss Fox:** {en:Are you afraid, Grums?}

**Grums:** {en:No! … Yes. A bit. What if nobody is here when I wake up?} *(Det blir helt stille.)*

**Selma:** {en:I'm here.}

**Miss Fox:** {en:I'm here too.}

**Grums:** {en:Both of you? All night?}

**Miss Fox:** {en:All night. Good night, Grums.}

**Selma:** {en:Good night, Grums.}

**Grums:** {en:Oh. Nobody says that to trolls.} *(Han gjesper.)*

**Narrator:** {en:And the troll closes his eyes.}

**Miss Fox:** *(hvisker)* {en:But they're buttons! How does he do that?}

**Selma:** {en:Shh.}

**Narrator:** {en:Good night, everybody.} *(Publikum hvisker: Good night, Grums!)*`, f: V.ordhjelp("narrator;forteller|awake;våken|full;mett|noise;bråk|made of wool;laget av ull|afraid;redd|what if;hva om|nobody;ingen") },
      { f: fig(1000, 230, '<rect width="1000" height="230" rx="18" fill="#2b3560"/>' + stjerner(1000, 120, 26, 6) + G(180, 226, 1.08, rev()) + G(500, 228, 1.24, gerald({ munn: "sov", oye: "lukket" })) + G(820, 226, 1.08, sel()) + TX(610, 96, "Zzz …", { s: 34, f: "#fff3c4" }), "Trollet sover mellom reven og selen", 760) },
      { regel: "- **Snakk til bakerste rad.** Langsomt og tydelig.\n- **Vent på latteren.** Ikke si neste replikk før det er stille.\n- **Lytt til de andre**, også når du ikke har replikk.\n- **Glemmer du ordene?** Si det samme på en annen måte. Publikum vet ikke hva som står i manuset.", navn: "Fire råd fra Theatr Fach" },
      "### Fortell noe for en gruppe\n\nEr du ikke glad i teater, kan du holde en liten presentasjon. Det går like fint å vise fram en ting. Velg noe du bryr deg om, og lag tre stikkord. Ikke les opp hele teksten.",
      { tab: [["Del", "Du kan si"], ["Begynn", "{en:Hi, everybody! I'm going to show you my …}"], ["Fortell", "{en:I got it from … It's from … I like it because …}"], ["Overrask", "{en:Can you guess what it's for? You can also use it for …}"], ["Avslutt", "{en:Thank you for listening. Do you have any questions?}"]] }
    ], oppg: [
      O(1, "Hvem sier det i stykket? Skriv navnet.", fyll(["“I'm made of wool!” ____________", "“You should drink some warm milk.” ____________", "“You should go for a swim.” ____________"]), "a) {en:Grums} b) {en:Miss Fox} c) {en:Selma}"),
      O(2, "Grums får fem råd før han setter seg. Skriv fire av dem med {en:should}.", "", "Fire av disse: {en:You should close your eyes. You should drink warm milk. You should read a boring book. You should go for a swim. You should sing a song.}", { linjer: 4 }),
      O(3, "Hvorfor får ikke Grums sove, egentlig? Finn stedet i stykket der du får vite det, og forklar med dine egne ord. Skriv på norsk eller engelsk.", "", "Han er redd for å være alene i den store, mørke skogen. Vi får vite det når han sier {en:What if nobody is here when I wake up?} Da de andre lover å bli, sovner han.", { linjer: 4 }),
      Skriv(4, "Det kommer en ny gjest på besøk om natta. Hvem er det, og hvilket råd har den til Grums? Skriv 5 til 8 nye replikker.", 8, "{en:Owl: Good evening! Grums: Who are you? Owl: Who? Yes, who! Grums: No, *who* are *you*? Owl: That's what I said. You should turn your head all the way round. Grums: Ow! My neck! Miss Fox: Thank you, Owl. Good night, Owl.}"),
      Skriv(5, "Lag en presentasjon på ett minutt om noe du kan godt: et dyr, en person, en hobby eller et sted. Skriv stikkordene her. Øv høyt minst tre ganger, og ta tiden.", 6, "{en:Octopus · eight arms, three hearts · can change colour · very clever · My favourite fact: they have blue blood. Any questions?}")
    ] }
    ],
    sam: ["Mange land bruker engelsk, og folk lever ulikt i alle sammen. Spør i stedet for å gjette.", "Britisk og amerikansk har noen ulike ord: {en:lift} og {en:elevator}, {en:sweets} og {en:candy}.", "Ord reiser: {en:window} kommer fra vindauga, og {en:robot} fra tsjekkisk.", "Norsk og engelsk er i slekt. Bruk det, men se opp for falske venner.", "Skriv i steg: ideer, setninger, lim, les høyt og rett.", "Lim setninger sammen med {en:and, but, so} og {en:because}."],
    samf: reise() }
  ]);
}];
