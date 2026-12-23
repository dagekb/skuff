/* Engelsk 7, kapittel 5: The Readers. Gåten og verktøyene står i engelsk-7.js */
BOKER["engelsk-7"].mer = [...(BOKER["engelsk-7"].mer || []), () => {
  const { NATT, DYP, LYS, CYAN, FAG, MORK, GRAA, KREM, ROD, GRONN, BLAA, LILLA, GUL, RUST, p, s, c, el, r, g, tx, FONT, MONO, klipp, fig, px, moth, rose, vindu, trapp, stjerner, hode, folk, Les, Spm, chat, lapp, ark, lagre, pil, O, W, Par, Bygg, Sorter, Rekke, Valg, Bug, Regel, Egg, Quest, To, ut } = BOKER["engelsk-7"].verktoy();
  const BOKFARGE = [ROD, "#e9e2cd", GRONN, BLAA, GUL, LILLA, RUST, CYAN, "#8a5a3c", "#d9d1bf"];
  const hylla = () => { let u = r(0, 0, 1000, 330, "#4a3427"); [10, 116, 222].forEach((y, q) => { u += r(10, y, 980, 96, "#33231a"); let x = 14, i = q * 7; while (x < 976) { const b = 16 + (i * 37) % 22, h = 62 + (i * 53) % 28; if (q === 1 && x > 360 && x < 640) { x = 640; continue; } if (x + b > 984) break; u += r(x, y + 96 - h, b, h, BOKFARGE[(i * 3 + q) % 10]) + r(x + 4, y + 96 - h + 10, b - 8, 5, "#00000033"); x += b + ((i * 11) % 5 ? 2 : 12); i++; } u += r(10, y + 96, 980, 10, "#6b4a35"); });
    return vindu(1000, 330, u + `<ellipse cx="510" cy="170" rx="190" ry="110" fill="${LYS}" opacity=".16"/>` + r(520, 186, 62, 24, "#fffdf6") + r(549, 186, 4, 24, "#c9bd9d") + [0, 1, 2].map(i => r(526, 191 + i * 6, 18, 2, GRAA) + r(557, 191 + i * 6, 18, 2, GRAA)).join("") + moth(470, 212, 7), { hoyre: "library.png", alt: "Moth sitter i ei stor bokhylle og leser i ei bok i lyset fra lykta si." }); };
  const lampe = (x, y, k = 1, f = LYS) => g(x, y, k, r(-6, -96, 12, 60, "#8c95bd") + r(-26, -36, 52, 36, "#5b6494") + r(-20, -130, 40, 36, f) + r(-26, -138, 52, 8, "#8c95bd"));
  const robot = (x, y, k = 1) => g(x, y, k, r(-26, -84, 52, 36, "#c3c9d8") + r(-16, -74, 10, 10, MORK) + r(6, -74, 10, 10, MORK) + r(-2, -98, 4, 14, "#8c95bd") + r(-5, -104, 10, 8, ROD) + r(-20, -46, 40, 34, "#8c95bd") + r(-34, -44, 10, 28, "#c3c9d8") + r(24, -44, 10, 28, "#c3c9d8") + r(-16, -12, 10, 12, "#5b6494") + r(6, -12, 10, 12, "#5b6494"));
  const manen = () => fig(900, 270, r(0, 0, 900, 270, NATT) + stjerner(900, 180, 34) + `<ellipse cx="450" cy="420" rx="620" ry="210" fill="#aeb4c9"/><ellipse cx="250" cy="238" rx="40" ry="10" fill="#8f96b3"/><ellipse cx="640" cy="250" rx="58" ry="12" fill="#8f96b3"/>` + `<circle cx="470" cy="104" r="82" fill="${LYS}" opacity=".18"/>` + lampe(470, 216, 1) + robot(390, 222, 1) + r(800, 44, 10, 10, LYS) + `<circle cx="805" cy="49" r="20" fill="${LYS}" opacity=".25"/>`, "En robot står ved siden av ei tent lykt på en liten måne. Langt ute blant stjernene er det et gult lys til.", 860);
  const fjellet = () => { const P = [[70, 262, "Start", "who, where, when"], [270, 190, "Problem", "something is wrong"], [470, 118, "It gets worse", "“Why do you do it?”"], [640, 50, "Turning point", "everything can change"], [820, 190, "Ending", "what is different now?"]]; return fig(1000, 330, r(0, 0, 1000, 330, "#e7ecf6") + p("M0 330V284L70 270L270 198L470 126L640 58L700 120L820 198L1000 250V330Z", "#7b8fb5") + p("M560 90L640 58L682 102L640 112L606 96Z", "#fff") + s("M70 268L270 196L470 124L640 56L700 118L820 196", FAG, 5, 'stroke-dasharray="4 12"') + P.map(([x, y, a, b], i) => c(x, y + 6, 13, FAG) + tx(x, y + 13, String(i + 1), { s: 18, f: "#fff" }) + tx(x + (i === 3 ? 26 : 0), y - (i === 3 ? -4 : 36), a, { s: 23, a: i === 3 ? "start" : i ? "middle" : "start", u: i ? "" : 'transform="translate(-50 0)"' }) + tx(x + (i === 3 ? 26 : 0), y - (i === 3 ? -28 : 14), b, { s: 18, v: 500, a: i === 3 ? "start" : i ? "middle" : "start", u: i ? "" : 'transform="translate(-50 0)"' })).join(""), "Fortellingen som et fjell: 1 Start: who, where, when. 2 Problem: something is wrong. 3 It gets worse. 4 Turning point: everything can change. 5 Ending: what is different now?"); };
  const fortellere = () => fig(900, 250, r(0, 0, 444, 250, "#dfe4f2", 10) + r(456, 0, 444, 250, "#f6e6c4", 10) + tx(24, 42, "I", { s: 34, a: "start", f: FAG, v: 800 }) + tx(60, 40, "the storyteller is in the story", { s: 20, a: "start", v: 600 }) + ["I lit the lamp again.", "Was anybody out there?", "I didn't know."].map((t, i) => tx(24, 90 + i * 34, t, { s: 23, a: "start", v: 500 })).join("") + g(360, 226, 1.1, robot(0, 0)) + s("M322 146Q300 120 318 100", FAG, 3) + tx(480, 42, "he, she, it", { s: 34, a: "start", f: FAG, v: 800 }) + tx(480, 74, "the storyteller stands outside", { s: 20, a: "start", v: 600 }) + ["The robot lit the lamp again.", "Far away, something blinked.", "Nobody saw it."].map((t, i) => tx(480, 116 + i * 34, t, { s: 23, a: "start", v: 500 })).join("") + g(850, 232, .7, lampe(0, 0)), "Til venstre I-fortelleren: I lit the lamp again. Was anybody out there? I didn't know. Til høyre en forteller utenfor: The robot lit the lamp again. Far away, something blinked. Nobody saw it.", 840);
  const frosk = () => fig(900, 240, r(0, 0, 900, 240, "#cfe0d2") + r(0, 150, 900, 90, "#5f8a7a") + [[70, 190], [300, 214], [560, 184], [800, 210]].map(([x, y]) => r(x, y, 90, 6, "#7fa796")).join("") + [30, 62, 820, 850, 872].map((x, i) => r(x, 60 + i * 9, 6, 110, "#4d6b3a") + r(x - 3, 50 + i * 9, 12, 34, "#7a4b2a")).join("") + el(250, 188, 110, 16, "#3f7a4c") + px(["..EE....EE..", ".EWKE..EWKE.", ".EEEEEEEEEE.", "EEEEEEEEEEEE", "ERRRRRRRRRRE", "EEYYYYYYYYEE", ".EYYYYYYYYE.", "EEEYYYYYYEEE", "EE.EE..EE.EE"], { E: "#5f9a3e", W: "#fff", K: MORK, R: "#a5423a", Y: "#d8e08a" }, 9, 196, 104) + r(330, 34, 300, 60, "#fff", 14) + p("M346 86l-26 28l54 -22z", "#fff") + tx(480, 73, "I'm somebody!", { s: 27 }) + [[660, 176, 1], [724, 190, .8], [600, 206, .8]].map(([x, y, k]) => g(x, y, k, r(-14, -22, 28, 18, "#4b5a3a") + r(-10, -28, 7, 7, "#fff") + r(4, -28, 7, 7, "#fff") + r(-8, -26, 3, 4, MORK) + r(6, -26, 3, 4, MORK))).join(""), "En frosk sitter på et blad i ei myr og roper: I'm somebody! Tre små dyr stikker hodet opp av vannet og ser på.", 820);
  const takt = () => { const L = [[["WHO", 1], ["has", 0], ["SEEN", 1], ["the", 0], ["WIND?", 1]], [["NEI", 1], ["-ther", 0], ["I", 1], ["nor", 0], ["YOU:", 1]]]; return fig(900, 210, r(0, 0, 900, 210, "#f1ecf8") + L.map((l, j) => l.map(([t, v], i) => { const x = 110 + i * 170, y = 26 + j * 96; return c(x, y + 10, v ? 17 : 7, v ? LILLA : "#bdb2d6") + tx(x, y + 58, t, { s: v ? 30 : 24, v: v ? 800 : 500 }); }).join("")).join(""), "To linjer med takten over ordene. Store prikker er trykk: WHO has SEEN the WIND? NEIther I nor YOU.", 760); };
  const rom = () => { const M = 16; let u = r(0, 0, 900, 260, "#20264d"); const vegg = (x, y, b, h) => r(x, y, b, h, "#c9a24a"); u += vegg(0, 0, 900, M) + vegg(0, 244, 900, M) + vegg(0, 0, M, 260) + vegg(884, 0, M, 260) + vegg(300, 0, M, 180) + vegg(150, 90, M, 170) + vegg(450, 80, M, 180) + vegg(590, 0, M, 110) + vegg(590, 160, M, 100); u += moth(80, 130, 5) + r(384, 214, 7, 7, "#9aa0b8") + c(387, 217, 26, "none", `stroke="${LYS}" stroke-width="3" stroke-dasharray="7 6"`) + s("M80 150Q90 214 122 214M190 200Q230 60 270 60M340 210H352", LYS, 3, 'stroke-dasharray="4 10"') + tx(745, 116, "A NAME", { s: 34, f: LYS, font: MONO }) + tx(745, 156, "IN THE DARK", { s: 27, f: LYS, font: MONO }); return fig(900, 260, u, "En labyrint sett ovenfra. Moth står til venstre. Et bitte lite grått punkt er ringet inn. Innerst er det et hemmelig rom der det står: A name in the dark.", 820); };
  const skala = () => fig(900, 190, r(0, 0, 900, 190, "#eef1fa") + `<defs><linearGradient id="e7sk"><stop offset="0" stop-color="#dfe4f2"/><stop offset="1" stop-color="${BLAA}"/></linearGradient></defs>` + r(40, 78, 820, 26, "url(#e7sk)", 13) + [[90, "might, may"], [300, "perhaps"], [510, "probably"], [710, "must be"], [830, "is"]].map(([x, t]) => s(`M${x} 66V116`, MORK, 4) + tx(x, 52, t, { s: 24 })).join("") + tx(40, 158, "ganske usikker", { s: 21, a: "start", v: 550 }) + tx(860, 158, "helt sikker", { s: 21, a: "end", v: 550 }), "En skala fra usikker til sikker: might og may, perhaps, probably, must be, is.", 800);
  return ut([
{ navn: "The Readers", f: hylla(), laer: ["Lese ei lengre fortelling og finne forteller, vendepunkt og tema", "Høre rim og rytme, og kjenne igjen bilder i dikt og sanger", "Finne hovedsak, årsak og forfatterens hensikt i en artikkel", "Lese lette og vanskelige tekster på ulike måter", "Gi et kort sammendrag med egne ord, og gjenfortelle hva noen har sagt"], inn: [
  "Etter at Ms Rao låste spillet, kom det ingen flere lapper. Det var stille i rom 6. Laget kunne fremdeles gå inn og se seg rundt, men de kunne verken spørre eller få svar.\n\n«Da må vi bli bedre til å lese», sa Sadie. «Alt vi trenger, står der kanskje allerede.»\n\nEt godt sted å begynne er hos andre som har skrevet om dører, om ensomhet og om folk som gjemmer seg. I dette kapitlet får du en over hundre år gammel hage, en robot, to dikt, en sang og to sanne artikler. Til slutt gjør du det Sadie gjorde: samler alt du vet, og koker det ned."
], del: [
  { navn: "The knob under the ivy", ferd: ["e7-fortelling"], km: "KM13362 KM13363 KM13359", antall: [1, 1, 1, 1, 1], inn: [
    "Mary Lennox er ti år og har mistet begge foreldrene sine. Hun er sendt til et stort, stille hus på heia i Yorkshire, der ingen har tid til henne. Et sted ved huset finnes det en hage som har vært låst i ti år. Dagen før dette skjer, har en liten rødstrupe, <a robin>, vist henne hvor nøkkelen ligger. Men døra finner hun ikke.",
    Les("The secret door", "Fra <The Secret Garden> av Frances Hodgson Burnett (1911). Tre prikker i klammer betyr at noe er kuttet.", `“You showed me where the key was yesterday,” she said. “You ought to show me the door today; but I don't believe you know!” […]

      One of the nice little gusts of wind rushed down the walk, and it was a stronger one than the rest. It was strong enough to wave the branches of the trees, and it was more than strong enough to sway the trailing sprays of untrimmed ivy hanging from the wall. Mary had stepped close to the robin, and suddenly the gust of wind swung aside some loose ivy trails, and more suddenly still she jumped toward it and caught it in her hand. This she did because she had seen something under it – a round knob which had been covered by the leaves hanging over it. It was the knob of a door. […]

      Mary's heart began to thump and her hands to shake a little in her delight and excitement. […] What was this under her hands which was square and made of iron and which her fingers found a hole in?

      It was the lock of the door which had been closed ten years and she put her hand in her pocket, drew out the key and found it fitted the keyhole. She put the key in and turned it. It took two hands to do it, but it did turn.

      And then she took a long breath and looked behind her up the long walk to see if anyone was coming. No one was coming. […] She held back the swinging curtain of ivy and pushed back the door which opened slowly – slowly.

      Then she slipped through it, and shut it behind her, and stood with her back against it, looking about her and breathing quite fast with excitement, and wonder, and delight.

      She was standing *inside* the secret garden.`, "ought to = burde /åt/; gust of wind = vindkast; walk = gangvei (her); sway = svaie; ivy = eføy /AI-vi/; knob = rundt håndtak /nåb/; cover = dekke; thump = dunke; delight = stor glede /di-LAIT/; iron = jern /AI-ørn/; lock = lås; draw out = trekke fram; fit = passe; slip through = smette gjennom", { bred: true }),
    Spm(["Who or what helps Mary to find the door?", "<The robin and the wind. The wind moves the ivy so that she sees the knob.>"], ["How do we know that she is excited? Find three details.", "<Her heart thumps, her hands shake, she takes a long breath and she breathes quite fast.>"], ["<No one was coming.> Hva forteller den setningen om livet til Mary?", "Hun er redd for å bli oppdaget, men den sier også noe trist: Det er aldri noen som kommer. Hun er mye alene."]),
    "### Slik leser du en vanskelig tekst\n\nDette er ekte engelsk fra 1911, og det er meningen at du skal møte ord du ikke kan. Gjør som gode lesere gjør:\n\n1. Les innledningen og overskriften, og gjett hva som skal skje.\n2. Les hele teksten uten å stoppe. Forstår du **hva som skjer**, forstår du nok.\n3. Les en gang til, og velg **tre** ord du vil slå opp. Resten gjetter du ut fra setningen.\n4. Les de fineste setningene høyt.\n\nPrøv på <untrimmed ivy>: <Un-> betyr «ikke», <trim> er å klippe. Eføyen er altså ikke klippet på lenge.",
    "Sadie leste stykket høyt for de andre. Samme kveld skrev hun sin egen fortelling. Hun skriver amerikansk, så hos henne heter det <did the math> og <percent>.",
    Les("The Lamp Keeper", "Av Sadie, 13", `Every evening, for two hundred and eleven years, the robot had lit the lamp.

      It wasn't easy. The lamp stood on a small moon, and the nearest repair shop was nine light years away. The robot had fixed the lamp with a spoon, with a shoelace and, once, with one of its own fingers.

      “Why do you do it?” asked the computer. “No ship has passed since the year we came.”

      “That's what the lamp is for,” said the robot.

      “For ships that don't come?”

      “For the one that does.”

      The computer did the math. “The chance is 0.0002 percent,” it said.

      “Then we've got a chance,” said the robot, and went to find the spoon.

      That night, something blinked far away. One long, two short. The computer was silent for almost a second, which is a very long time for a computer.

      “It's another lamp,” it said at last. “On another moon. It's asking …” It stopped.

      “What's it asking?”

      “If anybody is there.”

      The robot looked at its nine fingers. Then it turned the lamp off, and on again.`, "keeper = vokter; light (lit, lit) = tenne; light year = lysår; shoelace = skolisse; blink = blinke; silent = stille, taus"),
    { f: manen(), t: "Tobi's picture for “The Lamp Keeper”." },
    "### Fortellingen er et fjell",
    { f: fjellet(), t: "De fleste fortellinger går denne veien. Noen begynner midt i, og noen slutter på toppen." },
    "I <The Lamp Keeper> er **vendepunktet** det lille blinket langt borte. Etter det kan ingenting bli som før. Legg merke til at slutten er **åpen**: Vi får ikke vite hvem som er der ute. Det må du tenke deg selv.",
    "### Hvem forteller?",
    { f: fortellere(), t: "Samme hendelse, to fortellere." },
    "Med <I> er vi inni hodet på én person. Det kommer tett på, men fortelleren kan ta feil eller lyve. En forteller som står **utenfor**, kan vite mer enn personene gjør. Skriver du dagbok, er det <I>, og ofte i korte setninger: <Can't sleep. Something blinked.>",
    "### Se hva de gjør\n\nRoboten sier aldri at den er ensom eller sta. Den **gjør** noe: Den bruker sin egen finger for å reparere lampa. Forfattere liker å vise i stedet for å si. Da er det du som må trekke konklusjonen: <The robot has fixed the lamp with its own finger, so it must be very …>",
    "### Handling og tema\n\n**Handlingen**, <the plot>, er det som skjer. **Temaet**, <the theme>, er det fortellingen egentlig handler om.",
    { tab: [["", "Handling", "Tema"], ["<The Secret Garden>", "En jente finner døra til en låst hage.", "Ensomhet, nysgjerrighet og noe som kan våkne igjen"], ["<The Lamp Keeper>", "En robot tenner en lampe hver kveld.", "Å ikke gi opp, og å bli sett av noen"]] },
    Bug("<The book handles about a robot. It is a very spending story. In the end of the book comes a light. The author means that we shall not give up.>", "<The book **is about** a robot. It is a very **exciting** story. **At** the end of the book, **a light appears**. The author **wants to say** that we **shouldn't** give up.>\n\n«Handler om» er <is about>, og «spennende» er <exciting>. Skriv om bøker i **nåtid**: <Mary finds the door.>"),
    To("**Book talk.** Tell your partner about a book, a film or a game, but don't say the title. Use these beginnings:\n\n- <It's about somebody who …>\n- <The main character wants to …, but …>\n- <The turning point comes when …>\n- <I think it's really about …>\n\nYour partner guesses the title, or asks two questions."),
    Regel("<The story **is about** …> · <**At** the end of the story, …>\n\nHvem forteller: <I> eller <he, she>? Hvor er vendepunktet? Hva er handlingen, og hva er temaet?\n\nSe på hva personene **gjør**.")
  ], oppg: [
    Rekke(1, "Put <The Lamp Keeper> in the right order.", ["<The robot fixes the lamp with a spoon.>", "<The computer asks why.>", "<Something blinks far away.>", "<The robot answers with its lamp.>"]),
    Par(2, "Match the word and the explanation.", [["<narrator>", "<the person who tells the story>"], ["<turning point>", "<the moment when everything changes>"], ["<theme>", "<what the story is really about>"], ["<plot>", "<what happens in the story>"]]),
    O(3, "What does the action tell us about the person? Write one sentence with <must be>.\n\na) He read the letter four times and put it under his pillow. b) She smiled, but her hands were shaking. c) The old man set the table for two, though nobody was coming.", "For eksempel: a) <The letter must be very important to him.> b) <She must be nervous, even if she smiles.> c) <He must be missing somebody.>", { linjer: 4 }),
    O(4, "Answer in full sentences.\n\na) Is the narrator in <The Lamp Keeper> inside or outside the story? How can you tell? b) Why does the robot look at its nine fingers? c) The story ends before we know who is out there. Why do you think Sadie stopped there?", "a) <The narrator is outside the story. It says “the robot”, not “I”.> b) For eksempel: <It has given one finger to the lamp, and now it finally knows that it was worth it.> c) For eksempel: <Because the most important thing is that somebody is there, not who it is. And the reader wants to go on thinking.>", { linjer: 6 }),
    W(4, "Write the same evening as a page from the computer's diary. Use <I>, short sentences and at least one thing that the computer gets wrong.", 7, "<Day 77,015. The robot has used my best spoon again. I've told it that no ship will come. It never listens. 23.14: A light. It must be a mistake. I've checked it 4,000 times. It's not a mistake. I've decided not to say anything about the spoon.>"),
    W(5, "Write a story of 150 to 250 words about a door, a lamp or a key. Plan it as a mountain with five points first. Decide who tells the story, and show at least one feeling without naming it.", 0, "<Plan: 1 a girl works in a lighthouse in the summer, 2 one lamp is missing, 3 every night a new one disappears, 4 she follows a small light down to the beach, 5 her brother is building a runway for a tired bird. Narrator: I. Feeling to show: fear (I counted my steps out loud).>")
  ] },

  { navn: "Are you nobody, too?", ferd: ["e7-dikt"], km: "KM13355 KM13363 KM13362", antall: [1, 1, 1, 1, 1], inn: [
    "Sadie kunne ett dikt utenat. Det er skrevet av Emily Dickinson, som levde i en liten by i USA på 1800-tallet. Hun skrev nesten 1800 dikt, men bare rundt ti av dem ble trykt mens hun levde. Søsteren hennes fant resten etterpå.",
    Les("I'm nobody! Who are you?", "Av Emily Dickinson (1830–1886), trykt i 1891", `I'm nobody! Who are you?
Are you nobody, too?
Then there's a pair of us – don't tell!
They'd banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!`, "nobody = ingen; pair = par; banish = forvise, jage bort /BÆN-isj/; dreary = trist, kjedelig /DRI-ri/; public = offentlig; livelong = hele den lange; admiring = beundrende; bog = myr", { dikt: true }),
    { f: frosk(), t: "<I'm somebody! I'm somebody!> Myra beundrer. Eller later den bare som?" },
    { f: chat([["sadie", "Can we hang it up in Room 6? I think that the builder is a nobody, too."], ["rao", "I'll unlock the wall for two minutes. There. Now it's between the clock and the map."], ["tobi", "And if nobody reads it?"], ["sadie", "Then it's in the right place."]], { tittel: "The Board, Saturday 20 February, in the morning" }) },
    Spm(["Who does the speaker talk to?", "<To the reader, or to another person who also feels like a nobody.>"], ["What is bad about being somebody?", "<It's boring and public. You have to shout your name all day, like a frog.>"], ["Hvorfor vil Sadie at byggeren skal lese dette?", "Diktet sier at det går an å være to om å være ingen. Hun vil si: Du er ikke alene."]),
    "### Les et dikt tre ganger\n\nFørst for å høre det. Så for å forstå det. Og så for å si det til noen. Dikt er laget for munnen og øret, og de blir bedre når du bruker begge deler.",
    Les("Who has seen the wind?", "Av Christina Rossetti (1872)", `Who has seen the wind?
Neither I nor you:
But when the leaves hang trembling
The wind is passing thro'.

Who has seen the wind?
Neither you nor I:
But when the trees bow down their heads
The wind is passing by.`, "neither … nor = verken … eller /NAI-dher/; leaves = blader; tremble = skjelve; pass through = gå gjennom (thro' = through); bow = bøye /bau/", { dikt: true }),
    "### Rytmen er takten i språket\n\nI engelsk er noen stavelser tunge og andre lette. Legger du trykket riktig, går diktet nesten av seg selv. Klapp på de store prikkene:",
    { f: takt(), t: "Tre slag i hver linje. Prøv å lese den neste linja med samme takt." },
    "### Rim er lyd, ikke bokstaver\n\n<You> og <thro'> (<through>) rimer, men det kan du ikke se. <Though> og <through> ser like ut, men rimer ikke. Stol på øret.",
    { tab: [["Rimer", "Rimer ikke"], ["<blue – through – shoe>", "<though – through>"], ["<bear – chair – where>", "<bear – near>"], ["<said – red – bread>", "<said – paid>"], ["<love – glove – above>", "<love – move>"]] },
    "### Tre måter å male på",
    { tab: [["", "Slik virker det", "Eksempel"], ["**simile** /SIMM-i-li/", "sammenligner med <like> eller <as>", "<How public, **like a frog**>"], ["**metaphor** /METT-a-får/", "sier at noe **er** noe annet", "<The classroom **was a zoo**.>"], ["**personification**", "gir ting menneskelige egenskaper", "<The trees **bow down their heads**.>"]], t: "På norsk: sammenligning, metafor og besjeling." },
    "Mange diktere bruker også **gjentakelse**: samme ord eller lyd flere ganger. <Who has seen the wind?> står to ganger. Begynner flere ord på samme lyd, heter det **alliteration**: <**m**oth with **m**uddy **m**ittens>.",
    Les("Turn off the light", "Sangen i spillet. Tekst: Tobi og Sadie. Melodi: Lachie (den må du lage selv).", `**Verse 1**
There's a lamp in every window,
there's a road that nobody knows,
there's a moth with woolly mittens
and a snowflake on her nose.

**Chorus**
Turn off the light, turn off the light,
and you'll see where the stars have been.
Knock on a door in the middle of the night,
and somebody lets you in.

**Verse 2**
There's a bus without a driver,
there's a mine without a sound,
there's a cellar full of neighbors
and a map that can't be found.`, "woolly = av ull /WUL-li/; chorus = refreng /KÅR-ess/; mine = gruve; cellar = kjeller /SELL-er/", { dikt: true }),
    "En sang er bygd av **vers**, <verse>, der historien går videre, og et **refreng**, <chorus>, som kommer tilbake likt hver gang. Refrenget er det du går og nynner på etterpå. Derfor skal det viktigste stå der.",
    Bug("<Love – move, said – paid, home – come. This poem rimes. The wind is like the trees bows down.>", "<Love – **glove**, said – **red**, home – **foam**. This poem **rhymes**. **When the wind blows,** the trees bow down.>\n\n<Rhyme> /raim/ staves med h. En <rime> er rim på bakken om høsten."),
    To("**Clap and swap.** One of you reads a verse from this chapter out loud, and the other claps the beat. Swap for the next verse. Then make one new line together that fits the beat of <Who has seen the wind?>, for example <Who has heard the snow?>"),
    Quest("**Learn it by heart.** Velg ett av diktene. Lær to linjer om dagen, og si dem høyt mens du går. Etter fire dager kan du et dikt som er over hundre år gammelt, og det har du med deg resten av livet."),
    Regel("Les høyt. Klapp takten. Stol på øret når du leter etter rim.\n\n<like, as> = **simile** · «er noe annet» = **metaphor**\n\n<verse> går videre, <chorus> kommer tilbake.")
  ], oppg: [
    Par(1, "Match the words that rhyme.", [["<through>", "<shoe>"], ["<bear>", "<hair>"], ["<said>", "<bed>"], ["<light>", "<kite>"]]),
    O(2, "Simile, metaphor or personification?\n\na) <He's as quiet as a mouse.> b) <The old door complained when I opened it.> c) <My brother is a volcano.> d) <The snow lay like a blanket over the town.>", "a) <simile> b) <personification> c) <metaphor> d) <simile>"),
    O(3, "Look at the poem by Christina Rossetti.\n\na) Which words rhyme? b) Nobody can see the wind. How do we know that it is there? c) Which line sounds as if the trees were people?", "a) <you – thro' (through), I – by> b) <The leaves tremble, and the trees bend.> c) <But when the trees bow down their heads>", { linjer: 4 }),
    O(3, "Finish the similes in your own way. Don't use the first idea you get.\n\na) as cold as … b) The bus was like … c) She laughed like … d) The silence was as big as …", "For eksempel: a) <as cold as a key in January> b) <The bus was like a tin of tired fish.> c) <She laughed like a door that needs oil.> d) <The silence was as big as a football pitch at night.>", { linjer: 4 }),
    W(4, "Explain Dickinson's poem to somebody who is ten years old. Use five or six sentences in English. Give your own opinion at the end.", 6, "<The speaker says that she is nobody, and she is happy when she finds another nobody. They have to keep it a secret. She thinks that famous people are like frogs. They say their own name all day, and the bog just listens. I think that she is right, because it must be tiring to be looked at all the time.>"),
    W(5, "Write a third verse for <Turn off the light>. It must have four lines, start with <There's a …>, and lines two and four must rhyme. Clap it to check the beat.", 5, "<There's a storm behind the mountains, / there's a kettle on the stove, / there's a letter in the letterbox / and it's from somebody you know.> (<Stove> og <know> rimer nesten. Det heter <a half rhyme>, og det er lov i sanger.)")
  ] },

  { navn: "A name in the dark", ferd: ["e7-sakprosa"], km: "KM13362 KM13363 KM13359", antall: [1, 1, 1, 1, 1], inn: [
    "Tobi hadde funnet noe i en bok om gamle dataspill. Han skrev det om til en artikkel for nyhetsbrevet, for han mente at alle på laget burde lese det. Særlig den som bygde i rom 6.",
    Les("The programmer who hid his name", "Av Tobi. Fra <Level Up Weekly>, fredag 19. februar", `Today, big games end with a long list of names. Hundreds of people get credit for their work. In the 1970s it wasn't like that. The game company Atari didn't put any names on its games at all. If you had made one, nobody outside the company would ever know.

      **A dot the size of nothing**

      Warren Robinett didn't like that. He was making *Adventure*, a game with castles, keys and dragons, and he was doing nearly all the work himself. So he built a secret room. To get in, you had to find a grey dot that was so small that most players never noticed it. Inside, there were only four words: *Created by Warren Robinett*. He told nobody, not even his boss. Then he left the company.

      **A letter to Atari**

      The game came out around 1980. Not long after, a teenager wrote a letter to Atari and explained how he had found the room. Because it would have been expensive to change the game, the company left the room where it was. Somebody there even said that it was a good idea. Players would enjoy looking for hidden surprises, just like Easter eggs.

      **Was it the first?**

      Probably not. People have since found hidden messages in games that may be a few years older. But Robinett's room is certainly the most famous, and it's the reason why secrets in games are still called Easter eggs.

      I think everybody should get credit for what they make. If you have to hide your name in a dark room, something is wrong with the rules.`, "credit = anerkjennelse, navnet sitt på noe /KREDD-it/; company = firma; dot = prikk; castle = slott /KA-sel/; boss = sjef; expensive = dyr; hidden = skjult; since = siden; certainly = helt sikkert /SØR-ten-li/", { bred: true }),
    { f: rom(), t: "Slik kunne en hemmelig navnelapp sett ut i vårt spill. Tegningen er Tobis egen, ikke fra <Adventure>." },
    Spm(["Why did Warren Robinett build a secret room?", "<Because the company didn't put any names on its games, and he wanted people to know that he had made it.>"], ["Why didn't Atari remove the room?", "<Because it would have been expensive to change the game.>"], ["Which sentence is Tobi's own opinion?", "<“I think everybody should get credit for what they make.”> Også setningen etter er hans mening."], ["Hvorfor tror du Tobi tenkte på rom 6 da han leste dette?", "For eksempel: Kanskje den som bygger der, også vil bli sett, men ikke tør å si hvem hun eller han er."]),
    "### Hva vil den som skrev dette?\n\nSakprosa handler om virkeligheten. Den kan ha tre mål, og ofte flere på en gang:",
    { tab: [["Mål", "Kjennetegn", "Fra Tobis artikkel"], ["**opplyse**, <inform>", "navn, tall, årstall", "<The game came out around 1980.>"], ["**forklare**, <explain>", "<because, so, that's why>", "<Because it would have been expensive …>"], ["**overbevise**, <persuade>", "<should, must, I think>", "<Everybody should get credit.>"]] },
    "### Finn hovedsaken\n\nTenk deg at du bare får én setning. Hva må være med? For Tobis artikkel kan det bli: <A programmer hid his name in a game because his company didn't give him credit.> Prikken, slottene og brevet er detaljer. De gjør teksten morsom, men du kan fortelle nyheten uten dem.\n\n**Mellomtitlene** hjelper deg. Les dem først, så vet du hvor du skal lete når du trenger en opplysning.",
    "### Hvor sikker er forfatteren?\n\nGode sakprosaforfattere sier fra når de ikke er sikre. Tobi skriver <probably, may be> og <certainly>, og det er ikke tilfeldig.",
    { f: skala(), t: "Jo lenger til høyre, desto sikrere er den som skriver. Et sikkert ord uten kilde bør gjøre deg mistenksom." },
    { eks: "Hvem eller hva er <it> i setningen <To get in, you had to find a grey dot that was so small that most players never noticed **it**>?", los: ["Gå bakover i teksten. <It> peker nesten alltid på noe som er nevnt like før.", "Kandidater: <a grey dot> eller <a secret room>.", "Prøv: <most players never noticed **the dot**>. Det passer med at den var liten.", "Svar: <It> er <the grey dot>."] },
    Les("The biggest classroom in the world", "Av Lachie. Fra <Level Up Weekly>, fredag 19. februar", `My school is a desk, a laptop and a fan. There are nine of us in my class, and we hardly ever sit in the same room. I live on a cattle station, and my nearest classmate is a two-hour drive away.

      The Alice Springs School of the Air opened on 8 June 1951. It was the first school of its kind in the world. In the beginning, the teachers used the same radios as the Flying Doctor Service. The pupils had to press a button to speak, and only one person could talk at a time. It went on like that for about fifty years. Now we see our teachers on a screen.

      The school covers an area of about 1.3 million square kilometres. That's more than three times the size of Norway, so people call it the world's largest classroom. A few times a year, we all travel into town and meet. The first day, everybody is terribly shy. The last day, nobody wants to go home.

      Do I miss having a normal school? Sometimes. But when you can't see everybody's faces all the time, you get good at listening. I also believe that you get better at reading, because for a long time the letters were all you had.`, "cattle station = stor kvegfarm (australsk); fan = vifte; nearest = nærmeste; press = trykke på; cover = dekke; square kilometre = kvadratkilometer; shy = sjenert; miss = savne", { bred: true }),
    Spm(["What was difficult about the radio lessons?", "<Only one person could talk at a time, and they had to press a button to speak.>"], ["Find one effect that this way of going to school has had on Lachie.", "<He has become good at listening.>"], ["Is this text there to inform, to explain or to persuade?", "<Mostly to inform. But the last part is Lachie's own opinion.>"]),
    "### Årsak og virkning\n\nMange sakprosatekster er bygd som dominobrikker: Noe skjer, og **derfor** skjer noe annet. Let etter <because, because of, so, that's why, as a result>.",
    { tab: [["Årsak, <cause>", "", "Virkning, <effect>"], ["<There were no names on the games,>", "<**so**>", "<Robinett hid his in a room.>"], ["<The distances are huge.>", "<**That's why**>", "<the lessons are online.>"], ["<The game was expensive to change.>", "<**As a result,**>", "<the room was left there.>"]] },
    Bug("<Atari is a big firm who made games in the 1970-years. It was a boy which wrote a letter. Because of the game was expensive, they didn't change it.>", "<Atari **was** a big **company that** made games in the **1970s**. It was a boy **who** wrote a letter. **Because** the game was expensive **to change**, they left it as it was.>\n\n«1970-årene» heter <the 1970s>, sagt <the nineteen-seventies>."),
    To("**Expert minutes.** One reads Tobi's article again, and the other reads Lachie's. Close the book. You have one minute each to tell your partner the main point and two details. Your partner asks one question that starts with <Why …?>"),
    Regel("Spør: Hva er hovedsaken? Hva vil forfatteren: <inform, explain, persuade>?\n\n<because> + setning · <because of> + substantiv\n\n<**may, perhaps, probably**> er ærlige ord. De viser at noe ikke er helt sikkert.")
  ], oppg: [
    O(1, "Find the numbers in the two articles.\n\na) When did the first School of the Air open? b) How big is its area? c) Around which year did <Adventure> come out? d) How many pupils are there in Lachie's class?", "a) <On 8 June 1951.> b) <About 1.3 million square kilometres.> c) <Around 1980.> d) <Nine.> (<There are nine of us>, så Lachie er regnet med.)"),
    O(2, "Inform, explain or persuade?\n\na) <The lake is 90 metres deep.> b) <We must stop throwing plastic into the sea!> c) <The ice melts because the water is getting warmer.> d) <The museum opened in 1962.>", "a) <inform> b) <persuade> c) <explain> d) <inform>"),
    O(3, "Join the sentences with the word in brackets.\n\na) <The road was closed. A tree had fallen down.> (<because>) b) <The snow was heavy. The bus was late.> (<so>) c) <They cancelled the match. There was a storm.> (<because of>)", "a) <The road was closed because a tree had fallen down.> b) <The snow was heavy, so the bus was late.> c) <They cancelled the match because of a storm.> eller <… because of the storm.>", { linjer: 4 }),
    O(3, "How sure is the writer? Put the sentences in order from *least* sure to *most* sure.\n\na) <The ship is at the bottom of the bay.> b) <The ship might be at the bottom of the bay.> c) <The ship is probably at the bottom of the bay.>", "<b, c, a>"),
    O(4, "Read Tobi's article again.\n\na) Write the main point in one sentence. b) Which of the four parts could you take out if you had to make the text shorter? Give a reason. c) Tobi says that Robinett's room is probably *not* the first Easter egg. Why is it good that he tells us?", "a) For eksempel: <A programmer hid his name in a secret room in a game because the company didn't give him credit.> b) For eksempel: <“Was it the first?”, because the story about Robinett is complete without it.> c) For eksempel: <Because it shows that he has checked, and that he tells us the truth even when it makes the story a bit less exciting.>", { linjer: 6 }),
    W(5, "Write a non-fiction article (120 to 200 words) about something you know well: a sport, an animal, an instrument, a place. Use a title, two subheadings, one <because>, one honest <probably> or <may>, and finish with your own opinion.", 0, "<**The loneliest player on the pitch.** My sister is a goalkeeper, and she touches the ball less than anybody else. **Wrong foot, right moment.** A good keeper watches the player's hips, not the ball, because hips can't lie. A penalty takes less than half a second, so she has to guess before the kick. **Why do they shout so much?** Keepers can see the whole pitch. That's probably why many captains are keepers. I think that they should get a medal every time they do nothing, because it means that they've placed everybody else right.>")
  ] },

  { navn: "The case so far", ferd: ["e7-gjenfortell"], km: "KM13362 KM13366 KM13363", antall: [1, 1, 1, 1, 1], inn: [
    Les("The case so far", "<The Sixth Door>, del 13. Lørdag 20. februar.", `“Three weeks left,” said Ms Rao. “Let's sum up. What do we actually know? One fact each. No guessing.”

      “All the changes were made at about a quarter past four, British time,” said Carys. “That's a quarter past five in Norway.”

      “The room is an old school with five desks,” said Tobi. “And there's a star on nearly everything.”

      “The builder makes Norwegian mistakes,” said Sadie, “but never the same one twice. And the English is a bit old-fashioned.”

      “There's a kettle and something that clicks,” said Lachie. “And somebody who can't say *three*.”

      “It's my account,” said Vetle. “But a new password didn't change anything.”

      “Good,” said Ms Rao. “Now, is there anything that doesn't fit?”

      Nobody spoke for a while.

      “I AM LATE,” said Tobi. “It was on the blackboard. We never found out what she's late for.”

      “She?” said Carys.

      “Or he,” said Tobi. “I don't know why I said that.”

      “I've written it all down,” said Sadie. “It's four pages.”

      “Four pages!” said Lachie. “Mate, I'll be thirteen before I've finished that. Can't you make it shorter?”`, "case = sak; sum up = oppsummere; fact = faktum, opplysning; old-fashioned = gammeldags /FÆSJ-end/; fit = passe inn; for a while = en stund"),
    Spm(["Which five facts do they mention? Use keywords.", "<Time, old school, Norwegian mistakes, sounds, Vetle's account.>"], ["What doesn't fit?", "<The words “I AM LATE” on the blackboard. Nobody knows what the builder is late for.>"], ["Hvilket spor har de glemt? Se i sporboka di.", "For eksempel lista over steder der Vetle har logget inn (2A), eller at laget aldri har funnet ut hva det klikker i. Du har kanskje flere."]),
    "### Å koke ned en tekst\n\nEt sammendrag, <a summary>, er teksten uten vann. Du beholder smaken, men det tar mindre plass. Sadie gjorde det i tre steg:",
    { f: ark("Four pages → one page → one sentence", [["1 Keep", "Who? What happened? When and where? Why does it matter?"], ["2 Cut", "examples, dialogue, colours, jokes, exact numbers"], ["3 Rewrite", "Close the text. Tell it in your own words."], "-", ["40 words", "Somebody is using Vetle's account to build an extra room in our game. It's an old classroom. The builder works early every morning, writes English like a Norwegian and learns fast. A new password didn't stop it. We don't know who it is."], ["9 words", "An unknown Norwegian is building a school in Five Doors."]], { f: DYP, min: 5.5 }), t: "Sadies sammendrag, først på omtrent førti ord og så på ti." },
    "Test hver opplysning: Kan noen forstå historien **uten** den? At det var fem knagger på veggen, kan du kutte. At kontoen er Vetles, må være med.",
    "### Dine egne ord\n\nSkriver du av, viser du bare at du kan skrive av. Finn heller en ny måte å si det på:",
    { tab: [["I teksten", "Med andre ord"], ["<Nobody spoke for a while.>", "<It was quiet for some time.>"], ["<It took two hands to do it.>", "<The key was hard to turn.>"], ["<Hundreds of people get credit.>", "<Many people see their names in the game.>"], ["<We hardly ever sit in the same room.>", "<We almost never meet.>"]] },
    "### Å fortelle hva noen har sagt\n\nNår du gjenforteller en samtale, forsvinner anførselstegnene. Du skriver <said **that**> eller <asked **if**>, bytter person og flytter verbet ett hakk bakover i tid:",
    { tab: [["Direkte tale", "Gjenfortalt"], ["<“I **am** late,” she wrote.>", "<She wrote that she **was** late.>"], ["<“We **have** a problem,” said Carys.>", "<Carys said that they **had** a problem.>"], ["<“I **can** hear a kettle,” said Lachie.>", "<Lachie said that he **could** hear a kettle.>"], ["<“I**'ll** fix it,” said Vetle.>", "<Vetle said that he **would** fix it.>"], ["<“**Do** you **know** him?” she asked.>", "<She asked **if** I **knew** him.>"]], t: "I dagligtale lar mange verbet stå hvis det fortsatt er sant: <Tobi says that he likes it.>" },
    { eks: "Gjenfortell: <“I don't know who it is,” said Vetle, “but I'll find out.”>", los: ["Hvem snakker? Vetle. Da blir <I> til <he>.", "<don't know> → <**didn't** know>", "<I'll> → <he **would**>", "<Vetle said that he didn't know who it was, but that he would find out.>"] },
    Bug("<She said that I'm tired. He asked me if can I come. He told that he was sad. The text handles about that they looks for a person.>", "<She said that **she was** tired. He asked me if **I could** come. He told **me** that he was sad. The text **is about some people who are looking** for a person.>\n\n<Tell> må ha noen å fortelle til: <told **me**, told **them**>. <Say> klarer seg alene."),
    Les("The teacher who stopped answering", "<The Sixth Door>, del 14. Søndag 21. februar.", `On Sunday Vetle and his mum had waffles at his grandmother's. The snow was coming down sideways, and nobody wanted to go home.

      “How's your game?” asked his grandmother.

      “It's locked,” said Vetle. “It's a long story.”

      “Oh,” she said. “Mine has stopped, too. The teacher isn't answering any more.” She looked quite sad about it. “She was so good. Strict, but good.”

      “What teacher?” asked his mum.

      “The one who corrects my English,” said his grandmother. “I suppose she's on holiday.”

      “I didn't know you'd joined an evening class, Mum,” said Vetle's mother. “That's great!”

      “Evening?” said his grandmother, and laughed. “No, no. I'm much too tired in the evening.” Then the waffle iron began to smoke, and everybody jumped up.

      Vetle ate his waffle by the window. He was trying to sum up the case in his head for the tenth time, and he wasn't listening.`, "sideways = sidelengs; strict = streng; suppose = anta, gå ut fra; join = melde seg på; evening class = kveldskurs; waffle iron = vaffeljern"),
    Spm(["What does Vetle's mum believe?", "<She believes that Vetle's grandmother has joined an evening class.>"], ["Retell what the grandmother says about the teacher. Start with <She said that …>", "<She said that the teacher wasn't answering any more. She said that the teacher was strict but good, and that she was probably on holiday.>"], ["Hvem hører det viktigste i denne scenen, og hvem hører det ikke?", "Du som leser, har kanskje hørt det. Vetle hører det ikke, fordi han er så opptatt av å løse saken."]),
    To("**Telephone.** One of you reads a short text from this book and sums it up for the other in three sentences. The second person writes it down in *one* sentence. Compare it with the text. Is the main point still there?"),
    Regel("Et sammendrag svarer på <who, what, why it matters>. Kutt eksempler, farger og replikker. Bruk egne ord.\n\n<“I am …”> → <She said that she **was** …>\n<“Can you …?”> → <He asked if I **could** …>")
  ], oppg: [
    Sorter(1, "You're summing up <The Lamp Keeper>. What do you keep, and what do you cut?", { "<keep>": ["<A robot lights a lamp every night.>", "<No ships ever come.>", "<One night another lamp answers.>"], "<cut>": ["<It used a shoelace.>", "<The repair shop is nine light years away.>", "<The computer is silent for a second.>"] }),
    O(2, "Say it with other words. Choose from: <almost nobody – at last – took a long time – felt afraid>.\n\na) <It took ages.> b) <Hardly anyone came.> c) <She was scared.> d) <Finally the door opened.>", "a) <It took a long time.> b) <Almost nobody came.> c) <She felt afraid.> d) <At last the door opened.>", { linjer: 4 }),
    O(3, "Retell what they said.\n\na) “I am hungry,” said Tobi. b) “We have a new game,” said Bex. c) “I can't sleep,” said Carys. d) “Do you like cheese?” asked Vetle.", "a) <Tobi said that he was hungry.> b) <Bex said that they had a new game.> c) <Carys said that she couldn't sleep.> d) <Vetle asked if I liked cheese.> (eller <if she liked, if they liked>)", { linjer: 4 }),
    W(4, "Sum up the extract from <The Secret Garden> in no more than fifty words. Then sum it up in one sentence.", 5, "<Mary has found a key, but not the door it belongs to. While she is talking to a robin, the wind moves the ivy on a wall, and she sees a knob. The old key fits. She checks that nobody is coming, opens the door and goes in.> – <A lonely girl finds the door to a garden that has been locked for ten years.>"),
    O(5, "Read about the waffles again. Your task is to tell Ms Rao what happened, in a formal e-mail of about eighty words. Use reported speech at least three times. Decide what is important enough to tell, and what isn't.", "For eksempel: <Dear Ms Rao, I am writing to tell you about something that happened on Sunday. Vetle's grandmother said that her teacher had stopped answering. She told them that the teacher used to correct her English, and that she had been strict but good. Vetle's mother thought that it was an evening class, but his grandmother said that she was too tired in the evening. I think that we should ask her more about this teacher. Yours sincerely, a reader>", { linjer: 7 })
  ] }
], sam: [
  "**Fortellinger** går fra start og problem, gjennom et vendepunkt, til en slutt.",
  "**Forteller:** <I> er inni historien, <he, she, it> ser utenfra.",
  "**Handling** (<plot>) er det som skjer. **Tema** (<theme>) er det historien egentlig handler om.",
  "**Dikt:** <simile> (<like, as>), <metaphor> (er noe annet), rytme, rim på lyd, vers og refreng.",
  "**Sakprosa:** Vil den opplyse, forklare eller overbevise? Finn hovedsaken og årsakene.",
  "**Sammendrag:** Behold hvem, hva og hvorfor. Kutt detaljene. Bruk egne ord.",
  "**Gjenfortalt tale:** <She said that she **was** late. He asked if I **could** come.>"
], samf: lagre(5, ["Tell the plot of a film in three sentences.", "What is the difference between the plot and the theme?", "Find a word that rhymes with “through”.", "Say a simile about your day.", "“I'm tired,” said Moth. What did Moth say? Start with “Moth said that …”.", "Sum up the case in no more than thirty words. Who do you think it is?"]) }
  ]);
}];
