/* Engelsk 8, kapittel 5: Between the Lines. Novelle, dikt og sakprosa. */
BOKER["engelsk-8"].mer = [...(BOKER["engelsk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, LYSGRAA, KREM, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, p, s, c, el, r, g, tx, linjer, fig, pil, bolge, rute, logg, hoyt, Les, Spor, Spm, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-8"].verktoy();
  /* ---------- Figurer ---------- */
  // Taket som er blåst av, sett ved kveld med lampe i vinduet
  const huset = () => { const palme = (x, y, k, v) => g(x, y, k, s(`M0 0Q${v * 10} -70 ${v * 46} -150`, "#5b4632", 10) + [-60, -30, 0, 26, 52].map(a => `<g transform="translate(${v * 46} -150) rotate(${a + v * 30})">${p("M0 0Q34 -26 74 2Q36 -10 0 6Z", "#2f5a49")}</g>`).join("")); return fig(900, 420, r(0, 0, 900, 420, "#27324a") + r(0, 230, 900, 60, "#33466a") + c(740, 74, 30, "#f3e6b8") + Array.from({ length: 40 }, (_, i) => c((i * 173) % 900, (i * 67) % 220, 1.8, "#e9ecf4")).join("") + p("M0 290Q240 262 470 286T900 280V420H0Z", "#3b4a3d")
    + g(400, 340, 1, r(-150, -110, 300, 110, "#d8c08e") + r(-110, -84, 60, 50, "#f6cf6b") + s("M-80 -84V-34M-110 -59H-50", "#8a6748", 4) + r(20, -86, 50, 86, "#8a6748") + s("M-150 -112L-150 -130M-90 -112V-128M-30 -112V-134M30 -112V-126M90 -112V-132M150 -112V-128", "#8a6748", 7) + r(-158, -118, 316, 10, "#8a6748"))
    + `<g transform="translate(700 322) rotate(-6)">${p("M-120 0L-84 -46H84L120 0Z", "#a9b2bd") + [-90, -60, -30, 0, 30, 60, 90].map(x => s(`M${x} -2L${x * .72} -44`, "#8b95a3", 3)).join("")}</g>`
    + g(640, 352, .9, el(0, -22, 40, 20, "#efe8dc") + el(-14, -26, 12, 9, "#5a4436") + s("M-26 -8V10M-10 -6V10M14 -6V10M28 -8V10", "#efe8dc", 7) + p("M34 -34L58 -42L60 -22L40 -16Z", "#efe8dc") + c(52, -32, 2.6, MORK))
    + palme(120, 350, 1, 1) + palme(840, 372, .8, -1), "Et hus uten tak i måneskinn, med lys i vinduet. Taket ligger på et jorde ved siden av, og en ku står foran det. Palmene heller.", 760); };
  // Bakgården: skål, hull i gjerdet og to øyne
  const skaala = () => fig(900, 330, r(0, 0, 900, 330, "#39415a") + r(0, 236, 900, 94, "#4d5a4b") + Array.from({ length: 13 }, (_, i) => i === 8 ? "" : r(230 + i * 52, 84, 46, 160, i % 2 ? "#6d5644" : "#77604d", 3)).join("") + r(230, 116, 670, 12, "#5a4636") + r(230, 200, 416, 12, "#5a4636") + p("M646 244V150Q668 120 692 150V244Z", "#141a28") + c(660, 196, 5.5, "#f3cf6b") + c(680, 196, 5.5, "#f3cf6b")
    + r(0, 30, 190, 230, "#8a7f73") + r(40, 74, 104, 186, "#c9793f") + r(56, 92, 72, 60, "#f6d98a") + r(0, 258, 220, 22, "#a39a8d") + p("M40 258H144L230 330H0V286Z", "#f6d98a33") + g(330, 276, 1, el(0, 0, 46, 13, "#e9e6de") + el(0, -3, 34, 7, "#b98a5e")), "En bakgård i skumringen. En skål står ved trappa. I gjerdet er det et hull, og i mørket lyser to øyne.", 700);
  // Spenningskurven i fortellingen
  const kurve = () => { const pkt = [[110, 250, "start", "A cat to feed"], [320, 196, "it gets odd", "The bowl is empty,"], [560, 74, "turning point", "It was not white."], [790, 206, "ending", "“a lovely red coat”"]]; return fig(900, 330, r(0, 0, 900, 330, "#f6f7f9") + s("M60 262Q260 240 380 170T560 70Q640 66 670 150T850 214", FAG, 7) + pkt.map(([x, y, n, t], i) => c(x, [255, 199, 70, 217][i], 11, MORK) + tx(x + (i === 2 ? 190 : 0), i === 2 ? 60 : [228, 164, 0, 176][i], n, { s: 23, v: 800 }) + (i === 1 ? tx(x + 12, 258, t, { s: 20, f: GRAA, v: 500 }) + tx(x + 12, 284, "but where is the cat?", { s: 20, f: GRAA, v: 500 }) : tx(x + (i === 2 ? 190 : 0), i === 2 ? 88 : i === 3 ? 262 : 300, t, { s: 20, f: GRAA, v: 500 }))).join(""), "Kurve over fortellingen. Start: a cat to feed. It gets odd: the bowl is empty, but where is the cat? Turning point: It was not white. Ending: a lovely red coat."); };
  // Treet som bøyer seg
  const treet = () => fig(640, 330, r(0, 0, 640, 330, "#e4ebe8") + r(0, 270, 640, 60, "#c4cbb2") + s("M250 280Q262 200 330 130", "#5a4436", 16) + s("M284 196Q320 190 366 196M306 160Q350 140 404 150", "#5a4436", 8) + [[360, 104, 58, 30], [414, 142, 54, 26], [392, 186, 50, 22], [322, 116, 40, 26]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#6f8f6b" transform="rotate(18 ${x} ${y})"/>`).join("") + [[470, 90, 20], [510, 150, 40], [540, 104, 10], [566, 190, 60], [478, 220, 30]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="4.5" fill="#6f8f6b" transform="rotate(${a} ${x} ${y})"/>`).join("") + s("M30 90Q130 66 200 92M54 140Q130 122 216 144M20 190Q100 172 178 194", "#9fb0ad", 4), "Et tre som bøyer seg, og løv som flyr. Selve vinden er bare noen tynne streker.", 460);
  // Tre kilder om samme orkan
  const kilder = () => { const l = [["80 %", "of the homes lost", "their roofs", "seen from planes", "September 1988", RUST], ["100,000", "homes destroyed", "", "first guess", "September 1988", SENNEP], ["10,300", "homes destroyed", "(poor families)", "UN report", "after counting", TEAL]]; return fig(900, 286, r(0, 0, 900, 286, "#f6f7f9") + l.map(([a, b, c1, d, e1, f], i) => { const x = 20 + i * 293; return r(x, 18, 274, 250, HVIT, 8, f, 3) + tx(x + 137, 82, a, { s: 48, f, v: 800 }) + tx(x + 137, 122, b, { s: 22 }) + tx(x + 137, 150, c1, { s: 22 }) + s(`M${x + 24} 172H${x + 250}`, LYSGRAA, 3) + tx(x + 137, 208, d, { s: 22, f: GRAA }) + tx(x + 137, 238, e1, { s: 20, f: GRAA, v: 500 }); }).join(""), "Tre tall om orkanen. 80 prosent av hjemmene mistet taket, sett fra fly, september 1988. 100 000 hjem ødelagt, første anslag. 10 300 hjem ødelagt blant fattige familier, rapport fra FN etter telling."); };
  // Lydbølgen av de to sidene. Side A har en liten kul helt til høyre
  const sider = () => { const rad = (y, t, h) => tx(24, y - 58, t, { s: 23, a: "start", v: 800 }) + r(24, y - 46, 852, 92, "#1d2433", 6) + Array.from({ length: 168 }, (_, i) => { const q = h(i); return r(32 + i * 5, y - q, 3, q * 2, "#7fd3c7", 1); }).join("") + [0, 15, 30, 45].map(m => tx(32 + m * 18.66, y + 72, String(m), { s: 18, f: GRAA, a: m ? "middle" : "start", v: 600 })).join(""); const ran = i => Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453 % 1); return fig(900, 400, r(0, 0, 900, 400, "#f6f7f9") + rad(98, "Side B", i => i > 157 ? 1.5 : i % 22.4 < 1.2 ? 2 : 6 + 34 * ran(i)) + rad(286, "Side A", i => i >= 142 && i <= 149 ? 5 + 11 * ran(i) : 1.5 + 1.2 * ran(i)) + tx(876, 388, "minutes", { s: 18, f: GRAA, a: "end", v: 600 }), "Lydbølgen til begge sidene av kassetten, 45 minutter hver. Side B har kraftige utslag i sju deler og er stille de siste tre minuttene. Side A er nesten helt flat."); };
  return ut([{ navn: "Between the Lines", f: huset(),
    laer: ["Lese en novelle og finne det som ikke blir sagt", "Bruke ordene du trenger når du snakker om en tekst", "Lese et dikt og se hvordan form og innhold henger sammen", "Lese sakprosa raskt og nøyaktig", "Vurdere hvem du kan stole på når tallene spriker"],
    inn: [
      "Noen tekster sier alt rett ut. Andre lar deg gjøre halve jobben. Den femte stemmen er en forteller, og hun vet godt hva hun holder tilbake.",
      Spor(5, `Good night, snow boy. Yes, many of us say that for *hello* after dark. When we leave, we say something else. I'll teach you that at the end.

      I'm in my grandmother's kitchen, with a lamp. What can I hear? Tree frogs. The sea, far down. And a hammer. These days there's always a hammer.

      Let me tell you about the night our house took off its hat.

      My grandmother knows her wind. She looked at the sky that Sunday and said: “*Gilbert*. What a small name.” We filled every pot with water. We put the goat in the bathroom. On Monday the light went, and then came the noise. It sounded as if somebody was pulling a nail out of the sky.

      The roof lifted very politely, just one corner, the way you lift a lid to see if the rice is ready. And then it went. We sat under the table, four of us and the goat, and watched the clouds run. My grandmother sang. She said afterwards that it was to keep *us* calm.

      We found the roof next morning in a field. It had landed the right way up, and a cow was standing under it.

      That was more than five weeks ago. The school has a blue plastic roof now, so we're all a bit blue.

      My word is two words: *likkle more*. It means “a little more”, but you say it when you go. We don't like goodbye. It means that there will be a little more of me later.

      My pen friend lives where the middle of the world goes past the school gate. You're off to him. Likkle more, snow boy.`, "tree frog = løvfrosk; far down = langt der nede; hammer = hammer; pot = gryte; goat = geit; nail = spiker; polite = høflig; corner = hjørne; calm = rolig; field = jorde; the right way up = rett vei; pen friend = brevvenn; gate = port"),
      Spm("Read between the lines.", ["“She said afterwards that it was to keep *us* calm.” What does the speaker want you to understand?", "<That her grandmother was afraid too, and sang to keep herself calm.>"], ["She calls Voice 4 “snow boy”. What does she call the hurricane, and what does she compare the roof to? Why do you think she makes it funny?", "<She uses its real name, Gilbert, and says it's a small name. She compares the roof to a hat and to the lid of a pot. Maybe it's easier to talk about something frightening if you can laugh at it.>"], ["Which island is it? What do you need to check?", "<A hurricane called Gilbert hit in September 1988, on a Monday. You can look up where Gilbert was on Monday 12 September. The answer comes at the end of the chapter.>"])
    ],
    del: [
      { navn: "Feeding Biscuit", ferd: ["e8-fortelling"], antall: [1, 1, 1, 0, 0], inn: [
        "En **novelle** (<a short story>) er kort, og den lar noe være usagt. Les denne én gang uten å stoppe. Gjett deg fram til ordene du ikke kan.",
        Les("Feeding Biscuit", "A short story", `The day before she went into hospital, Mrs Okafor knocked on our door.

        “Could you feed Biscuit?” she asked. “One tin every evening, by the back step. He's shy. You won't see him.”

        She gave me a key, eleven tins and a photo. Biscuit was fat and white and looked like a cushion that somebody had sat on.

        The first evening I put out the food and waited. No cat. In the morning the bowl was empty. It was the same the next day, and the next. I told Mum that Biscuit was a ghost. Mum said that ghosts don't eat tuna.

        On the fourth day I went in to water the plants. There was a cat basket in the kitchen, with the blanket folded. There wasn't a single hair on it. On the windowsill a collar with a little bell was lying on a saucer, the way you keep something that you have finished using.

        That evening I sat on the back step for a long time. When it was almost dark, something came through the hole in the fence. It was thin and careful, and it was not white. It ate the tuna, looked at me once, and went back the way it had come.

        I bought the last three tins with my own money.

        After two weeks Mrs Okafor came home with a stick and a smaller face. I gave her the key.

        “And how was Biscuit?” she said. She didn't look at me. She was looking at the fence.

        “Fine,” I said. “He ate everything.”

        “He's good company,” said Mrs Okafor. “But some people in this street don't like him. They would say that I shouldn't feed him.”

        “Some people are allergic to cats,” I said.

        She nodded slowly. Then she smiled, and it was as if somebody had turned on a lamp in an empty room.

        “And hasn't he got a lovely red coat?” she said.`, "feed = mate, gi mat; tin = boks; shy = sky; cushion = pute; ghost = spøkelse; tuna = tunfisk; basket = kurv; fold = brette; windowsill = vinduskarm; collar = halsbånd; saucer = skål (til kopp); fence = gjerde; careful = forsiktig; stick = stokk; company = selskap; nod = nikke"),
        { f: skaala() },
        Spm("What isn't said?", ["What has happened to the real Biscuit? Which sentence shows it?", "<He is dead (or gone). The basket has no hair on it, and the collar is lying on a saucer, “the way you keep something that you have finished using”.>"], ["What is it that comes through the fence? How do we know?", "<A fox. It's thin, careful and not white, it comes when it's dark, and at the end she says that he has “a lovely red coat”. The word “fox” is never used.>"], ["When does Mrs Okafor understand that the narrator knows? When does the narrator promise to keep the secret?", "<It happens in the line about people who are allergic to cats. The narrator doesn't say “I know”, but gives her a reason to keep the secret. That's when she nods and smiles, and then she dares to say the last line.>"]),
        "### Ordene du trenger\n\nNår du snakker om en fortelling, sparer disse ordene deg for mange omveier:",
        { tab: [["Fagord", "Betyr", "I «Feeding Biscuit»"], ["<setting>", "tid og sted", "<a street, two weeks, evenings>"], ["<narrator>", "den som forteller", "<a boy or a girl, “I”>"], ["<characters>", "personene", "<the narrator, Mrs Okafor, Mum>"], ["<turning point>", "vendepunkt", "<“… and it was not white”>"], ["<simile>", "sammenligning med <like> eller <as>", "<“like a cushion that somebody had sat on”>"], ["<theme>", "det den egentlig handler om", "<loneliness, kindness, keeping a secret>"]] },
        { f: kurve(), t: "Noveller har ofte ett tydelig vendepunkt. Etterpå leser du begynnelsen med nye øyne." },
        "### Vis det, ikke si det\n\nForfatteren kunne skrevet: <Mrs Okafor was lonely, and her cat was dead.> Da hadde du fått vite det, men ikke følt det. I stedet får du et halsbånd på en skål. Dette kalles <**show, don't tell**>, og det er grunnen til at du må lese *mellom linjene*.\n\nMen å tolke er ikke å gjette fritt. Du må alltid kunne peke på et sted i teksten: <I think … because it says “…”>. Hvis du ikke finner stedet, er det din egen fortelling du snakker om.",
        Eks("Is Mrs Okafor lonely? Show it from the text.", [{ t: "Finn steder: <“He's good company.”> Smilet er som en lampe <“in an empty room”>." }, { t: "Tolk: <Someone who calls a fox “good company” probably hasn't got much company. And the narrator chooses the word “empty”.>" }, { t: "Skriv svaret: <I think she's lonely. She calls the fox “good company”, and her smile is like a lamp in “an empty room”.>" }]),
        Feil("<The story is about a boy who feeds a cat.>", "<The story **seems to be** about someone who feeds a cat. **It's really about** a lonely woman and a secret, and about being kind without saying it.>\n\nHandling (<plot>) er det som skjer. Tema (<theme>) er det den egentlig handler om. Merk også at vi aldri får vite om fortelleren er gutt eller jente."),
        Regel("Les én gang uten å stoppe. Les så sakte, og se etter det som ikke stemmer.\n\nSi det slik: <I think … because it says “…”.>\n\n<Plot> = hva som skjer. <Theme> = hva det handler om.")
      ], oppg: [
        O(1, "Put the events in order.\n\na) The narrator sits on the back step until it's dark. b) Mrs Okafor asks for help. c) The narrator buys three tins. d) The bowl is empty in the morning. e) Mrs Okafor comes home.", "<b, d, a, c, e>"),
        O(2, "Find a simile in the text. Then finish these similes in your own way.\n\na) His voice was like … b) The classroom was as quiet as … c) She ran as if …", "<“looked like a cushion that somebody had sat on”> eller <“it was as if somebody had turned on a lamp in an empty room”>. For eksempel: a) <a door that needs oil> b) <a library on Christmas Eve> c) <the floor was hot>"),
        O(3, "Why does the narrator buy the last three tins “with my own money”? What does it tell you about them? Count the tins and the days first.", "<Eleven tins last eleven days, and Mrs Okafor was away for two weeks, fourteen days. By then the narrator knows that there is no cat, and still buys food for the fox. It shows kindness, and that the narrator wants to keep the secret.>"),
        O(4, "Show, don't tell. Rewrite each sentence so that the reader understands it without being told.\n\na) He was nervous. b) The house was old. c) They used to be friends.", "For eksempel: a) <He read the same line four times and dried his hands on his knees.> b) <The stairs complained one by one.> c) <They both looked at the floor until the lift stopped.>"),
        O(4, "Some readers think that Mrs Okafor asked for help with the cat because she couldn't ask for help with the fox. Others think that she wanted someone to discover it. What do you think? Use the text.", "For eksempel: <I think she was testing him. She says “You won't see him”, as if she wants him not to look. But she also gives him a photo of a white cat, and that makes it easy to discover the truth. Maybe she wanted one person to know.>"),
        W(5, "Write a short story (150–200 words) where one character knows something that another doesn't, and where nobody says it aloud. Let one object show it. End one line before the reader expects it.", "<Every Friday Dad sets the table for three. Every Friday he sees it, says “Oh”, and puts one plate back. I have stopped looking up. This Friday I got home first. I set the table myself, two plates, two glasses, and the good napkins. I put her cup, the one with the blue bird, at the back of the cupboard behind the big bowls. When Dad came in with his coat still on, he looked at the table for a long time. He didn't say “Oh”. He went to the cupboard and moved the big bowls, one by one, very carefully, so that they didn't make a sound. Then he put the cup on the windowsill, in the sun, and poured some water into it. The next day there was a flower.>")
      ] },
      { navn: "Who has seen the wind?", km: "KM13377 KM13378", inn: [
        "Et dikt er kort nok til å bæres i lomma. Dette er fra 1872. Forfatteren skrev det for barn, men det er ikke barnslig. Les det høyt to ganger, sakte.",
        Les("Who has seen the wind?", "Christina Rossetti (1830–1894), from *Sing-Song*, 1872", `Who has seen the wind?
        Neither I nor you:
        But when the leaves hang trembling
        The wind is passing thro'.

        Who has seen the wind?
        Neither you nor I:
        But when the trees bow down their heads
        The wind is passing by.`, "neither … nor = verken … eller; tremble = skjelve; pass = gå forbi; thro' = through, gjennom; bow = bøye /bau/", { dikt: 1, bred: true }),
        { f: treet(), t: "Hvordan tegner man noe ingen har sett? Man tegner det som beveger seg." },
        "### Form: hvordan det er laget\n\n- **Rim:** Linje 2 og 4 rimer i hver strofe: <you / thro'>, <I / by>. Linje 1 og 3 rimer ikke.\n- **Gjentakelse:** Strofene er nesten like. Se på linje 2: <Neither I nor you> blir <Neither you nor I>. Ordene bytter plass, og da passer de til det nye rimet.\n- **Besjeling:** Trærne <**bow down their heads**>, som mennesker som hilser på noen viktige. Når en ting får menneskelige egenskaper, heter det <personification>.\n- **Strofe:** På engelsk heter det <a stanza> eller <a verse>. <Verse> er altså en falsk venn: en verselinje heter <a line>.",
        "### Innhold: hva det kan bety\n\nIngen har sett vinden, men alle vet at den er der. Vi ser det den *gjør*. Diktet sier ikke mer enn det, men du kan spørre videre: Hva annet er det vi aldri ser, men likevel kjenner igjen på virkningen? Kanskje musikk, sorg, eller at noen er glad i deg.\n\nEt dikt har ikke ett riktig svar. Men noen svar er bedre enn andre, fordi de bygger på flere av ordene i diktet. «Diktet handler om vær» er ikke galt, men det forklarer ikke hvorfor trærne bukker eller bladene skjelver.",
        "### Snakk om det\n\nNår dere diskuterer en tekst på engelsk, trenger dere faste setninger å holde i. Disse fem holder langt.",
        { tab: [["Du vil …", "Si"], ["komme med en tolkning", "<I think the poem is about …>"], ["vise hvor", "<In line three it says …>"], ["bygge på en annen", "<I agree with Iben, and I'd add that …>"], ["være uenig", "<I read it differently. To me, …>"], ["innrømme tvil", "<I'm not sure what this line means.>"]] },
        "### Velg din egen tekst\n\nLes minst én engelsk bok, novelle eller diktsamling som du har valgt selv, dette halvåret. Åpne den midt i og les en side. Er det mer enn fem ord du må vite for å henge med, er den for vanskelig akkurat nå. Er det ingen, er den kanskje for lett. Etterpå skal du **gi den videre**: Fortell noen om den på et halvt minutt, uten å røpe slutten.\n\nSlik kan det gjøres: Hvem handler det om, hva står på spill, og én setning du vil at de skal høre. <“It's about a girl who can't sleep and a town that won't wake up. Listen to this …”>",
        Regel("Spør om begge deler: Hvordan er diktet laget? Hva kan det bety?\n\n<Rhyme, repetition, simile, personification, stanza, line.>\n\nBygg tolkningen på ord som faktisk står der.")
      ], oppg: [
        O(1, "Find the rhymes. Which line rhymes with which in the second stanza?", "Linje 2 og linje 4: <I> og <by>."),
        O(2, "Personification or simile?\n\na) The wind knocked on the window. b) The clouds were like sheep. c) My alarm clock hates me. d) He was as quick as a thought. e) The sun looked away.", "a) <personification> b) <simile> c) <personification> d) <simile> e) <personification>"),
        O(3, "Why are the leaves “trembling”, and not “moving”? Find two other words in the poem that are more than just “movement”, and explain what they make you think of.", "For eksempel: <“Trembling” makes the leaves sound afraid or cold. “Bow down” makes the trees sound polite, as if the wind were a king. “Passing” sounds like a person who walks by without stopping.>"),
        O(4, "Compare the poem with the first tape message, or with any of the tracks. What do they have in common when it comes to things you can't see? Write five sentences.", "For eksempel: <Nobody has seen the voices on the tape. We only hear what they do: they sit on stairs, sweep porches and listen to frogs. In the poem we see the leaves, not the wind. On the tape we hear the train, not the city. In both, we have to work out the rest ourselves.>"),
        W(5, "Write your own poem in the same form: two stanzas of four lines, lines two and four rhyme, and the second stanza almost repeats the first. Begin with “Who has heard …?” or “Who has seen …?”", "<Who has heard the snow? / Neither you nor me: / But when the road is suddenly gone, / The snow has come from the sea. // Who has heard the snow? / Neither me nor you: / But when your steps are the only ones, / The snow is listening too.>")
      ] },
      { navn: "How many roofs?", ferd: ["e8-sakprosa"], km: "KM13381", antall: [1, 1, 1, 1, 0], inn: [
        "**Sakprosa** (<non-fiction>) handler om det som er sant, eller som i det minste sier at det er sant. Synne ville bare vite hvor mange tak som blåste av den natta. Det viste seg å være et vanskelig spørsmål.",
        Les("How many roofs?", "An article by Synne, for the school newspaper", `**A small name**

        On Monday 12 September 1988, a hurricane called Gilbert crossed Jamaica from one end to the other. Houses, schools and hospitals were damaged, and almost the whole island lost its electricity. At least 45 people died. It was the strongest hurricane ever measured there, until Melissa in October 2025.

        **Three numbers**

        How many homes were destroyed? The first answer came from planes. People who flew over parts of the island said that eighty per cent of the homes had lost their roofs. Then the government made a guess: about 100,000 homes were gone. Later the United Nations published a report. It counted the homes of poor families and found that about 229,000 were damaged and 10,300 were destroyed.

        **Who is lying?**

        Probably nobody. From a plane you see roofs, not houses. In the first days nobody has time to count, and people need help fast. And “damaged” is not the same as “destroyed”.

        **What I learned**

        A number without a “who” and a “when” is just a noise. That's why there are three numbers in this article instead of one.`, "cross = krysse; damage = skade; electricity = strøm; measure = måle; destroy = ødelegge; per cent = prosent; government = regjering; publish = utgi; report = rapport; lie = lyve; noise = støy, lyd"),
        { f: kilder(), t: "Tre tall om samme dag. Se hvem som sier det, og når." },
        "### Les raskt først\n\nEn artikkel leser du ikke som en roman. **Skum** den først (<skim>): tittel, mellomtitler, bilder og den første setningen i hvert avsnitt. Da vet du hva den handler om. Trenger du ett tall eller et navn, **søker** du etter det (<scan>) og hopper over resten.\n\n### Hvem skriver, og hvorfor?\n\nAlle tekster har en avsender og et formål. Vil den **informere**, **overbevise**, **underholde** eller **selge**? Se etter ordene:\n\n- **Fakta** kan sjekkes: <The hurricane hit on 12 September.>\n- **Meninger** kan ikke det: <It was the most terrible night in history.>\n- **Forbehold** viser hvor sikkert noe er: <probably, about, at least, some scientists think>. En tekst uten forbehold er ikke sikrere. Den er bare freidigere.",
        "### Fire spørsmål til en kilde\n\n1. **Who?** Hvem sier dette? Kan de vite det?\n2. **When?** Er det ferskt, eller skrevet midt i kaoset?\n3. **Why?** Hva tjener de på at jeg tror det?\n4. **Who else?** Sier noen andre det samme, uten å ha skrevet av?\n\nSpriker kildene, skal du ikke velge det tallet du liker best. Fortell om uenigheten, og si hvem som sier hva. Det er å bruke kilder **etterrettelig**.",
        { tab: [["Svakt", "Sterkere"], ["<They say that …>", "<According to a UN report from 1988, …>"], ["<Everybody knows …>", "<Most of the sources I found say …>"], ["<I read on the internet …>", "<The website of the national museum says …>"], ["<It is proved that …>", "<Two studies suggest that …>"]], t: "Leseren skal kunne finne tilbake til kilden din." },
        "### Teksten sier det ikke\n\n<Did Synne's article say how many schools were damaged?> Nei. Den sier at skoler ble skadet, men ikke hvor mange. Da er svaret <**The text doesn't say.**> Det føles som å gi opp, men det er ofte det riktigste svaret av alle.",
        Feil("<80 % of all houses in Jamaica were destroyed. Source: Google.>", "<**According to people who flew over parts of Jamaica in 1988**, 80 per cent of the homes **lost their roofs**.>\n\nGoogle er ikke en kilde. Det er en dør til kilder. Det samme gjelder en KI: Den kan ha rett, men den må kunne vise hvor den har det fra, og du må sjekke at det stemmer."),
        Regel("Skum, så les. Formål: informere, overbevise, underholde eller selge?\n\n<Who? When? Why? Who else?>\n\nSpriker det? Skriv hvem som sier hva: <According to …>\n\nIkke nevnt? <The text doesn't say.>")
      ], oppg: [
        O(1, "Fact or opinion?\n\na) Gilbert crossed Jamaica in September 1988. b) Hurricanes should have scarier names. c) A cassette can hold 90 minutes of sound. d) Cassettes sound better than files.", "a) <fact> b) <opinion> c) <fact> d) <opinion>"),
        O(2, "Read “How many roofs?” Answer in full sentences, or write <The text doesn't say>.\n\na) When did Gilbert hit Jamaica? b) How many people live in Jamaica? c) Who counted 10,300 destroyed homes? d) Which hurricane was stronger?", "a) <It hit Jamaica on 12 September 1988.> b) <The text doesn't say.> c) <The United Nations did.> (<in a report about poor families' homes>) d) <Melissa, in October 2025, was stronger.>"),
        O(3, "What is the purpose: to inform, persuade, entertain or sell? Which words tell you?\n\na) Last chance! The lamp that will change your life. b) The library is closed on Friday 2 April. c) We must stop buying clothes we never wear. d) My uncle once lost a race against a duck.", "a) <sell: “last chance”, “change your life”> b) <inform: a date and a fact> c) <persuade: “must”> d) <entertain: a strange story>"),
        O(4, "Explain how both of these can be true at the same time: “Eighty per cent of the homes lost their roofs”, and “10,300 homes were destroyed”.", "For eksempel: <They measure different things. A house can lose its roof without being destroyed. The UN report also counted only the homes of poor families, and it was written after people had had time to count.>"),
        O(4, "You want to know if beavers are good for rivers. Which source would you trust most, and which least? Give reasons.\n\na) a farmer whose field is under water b) a university study from 2023 c) a shop that sells toy beavers d) a film from 1962", "For eksempel: <The university study (b) is the best, because researchers have measured it and others can check it. The farmer (a) knows a lot about one place, but has a strong interest. The film (d) is old, and the shop (c) only wants to sell. I would use both the study and the farmer, because the farmer can tell me about a problem that the study may not mention.>"),
        W(5, "Find a number that people disagree about: how many people were at a concert, how much sleep teenagers need, how old your school is. Find at least two sources and write an article (120–150 words) with headings. Say who says what.", "<**How old is our school?** The sign above the door says 1911. The website says that the school was founded in 1908. Who is right? **Two dates.** According to the local history book, lessons began in 1908, in a room above the bakery. The building was finished three years later. **So who is wrong?** Nobody. The website counts from the first lesson, and the sign counts from the first brick. **A third answer.** My great-aunt says that the school is from 1952, because that was when it got heating. She was a pupil here, so she should know. However, she may mean something other than the date. **Conclusion.** The school is probably from 1908, the building is from 1911, and it has been possible to take your coat off since 1952.>")
      ] },
      { navn: "Rewind: The house that took off its hat", inn: [
        Les("A conversation with a pencil", "Synne's story, part 9. Saturday 10 April", `Track 5 was the easiest so far. A hurricane has a name, a date and a map. We put the fifth pin in Jamaica before the tea was ready.

        “Which side of the island?” said Ailsa. The text doesn't say, so we wrote *we don't know*. I'm getting quite good at not knowing.

        Dad was here at Easter. The boat was repaired in time. He walked into Second Wind, shook hands with Moira and said, in his best English, that he was very *sensible*. Then he ran out of words.

        So he took a pencil and drew a boat on a price tag. Moira looked at it. She took the pencil and drew the same boat with a hole in it. He laughed and drew a fish going through the hole. They sat at the counter for two hours. By the end they had used forty price tags, and he knew that she had once had a dog called Radio, and she knew what he thought about farmed salmon.

        “He writes everything down,” Moira said to me when he had left. “It's very restful.”

        “It's because his English is bad,” I said.

        “Aye, maybe,” said Moira. “You could do it too, you know. When something's hard to explain.”

        “Nothing's hard to explain,” I said. It was true just then. I had my back to the tape player.

        In the evening Zain copied the rest of the cassette, both sides, because he likes things to be complete. I'm going to use the picture in my next article.`, "pin = nål; shake hands (shook) = håndhilse; run out of = gå tom for; price tag = prislapp; farmed salmon = oppdrettslaks; restful = avslappende; aye = ja (skotsk); complete = komplett, fullstendig"),
        { f: logg("10 April", [["We know", "Voice 5 lived in Jamaica. She recorded this in October 1988, more than five weeks after Gilbert."], ["We don't know", "Which side of the island?"], ["We think", "The next stop is on the equator, near a school."], ["We wonder", "Why did they all stop? Voice 7 is the last one."], ["The word", "likkle more: goodbye, but only for now"]]) },
        { f: rute(5), t: "Montana (4) til Jamaica (5), i en verktøykasse." },
        Les("How to keep a voice", "By Synne and Zain. Draft, not finished", `A cassette tape is a long strip of plastic with a very thin layer of rust. That isn't a joke. The brown stuff is iron oxide, which is close to rust, and it can be magnetic.

        When you speak, the air shakes. The microphone turns the shaking into electricity, and the electricity turns into a pattern of magnetism on the tape. When you play it back, everything happens the other way round.

        In a C90 there are nearly 130 metres of tape, and it moves at less than five centimetres a second. If you ran along it, you would be finished in half a minute. The tape needs forty-five.

        The picture shows both sides of our tape. Where the wave is tall, somebody is talking. Where it is flat, there is only hiss.`, "strip = stripe, remse; layer = lag; rust = rust; iron oxide = jernoksid; magnetic = magnetisk; shake = riste; pattern = mønster; the other way round = motsatt vei; wave = bølge; hiss = sus"),
        { f: sider(), t: "<Our tape, 9 January and 10 April. Side A: empty.> (Text by Zain.)" },
        Note("Fortellere på Jamaica har en gammel måte å avslutte en historie på: <Jack Mandora, me no choose none.> Det betyr omtrent: «Klag ikke på meg, det er ikke jeg som har funnet på dette.» En samler skrev ned flere titalls slike fortellinger i 1907, og nesten alle sluttet slik. Mange av dem handler om edderkoppen Anansi, som kom fra Vest-Afrika med mennesker som ble gjort til slaver og ført over havet.")
      ], oppg: [
        O(1, "Test deg selv. Match the words: <setting, theme, simile, narrator>.\n\na) the person who tells the story b) where and when it happens c) a comparison with <like> or <as> d) what the story is really about", "a) <narrator> b) <setting> c) <simile> d) <theme>"),
        O(2, "Read “How to keep a voice”. True, false or <the text doesn't say>?\n\na) The tape is made of plastic and iron oxide. b) A cassette moves faster than you can run. c) Old tapes are expensive. d) A tall wave means that somebody is speaking.", "a) <True.> b) <False. It moves at less than five centimetres a second.> c) <The text doesn't say.> d) <True.>"),
        O(3, "“It was true just then. I had my back to the tape player.” What does Synne mean? What *is* hard to explain, and to whom?", "For eksempel: <She means the tape. Nobody has explained to Moira what is on it. They always say that it's just sound. Synne forgets it, or doesn't want to think about it.>"),
        O(4, "Look closely at the picture of the two sides. Zain's caption is only two words about Side A. Is it a fact, an opinion or a guess? Write a more careful caption, in English.", "Det er en slutning som ingen har kontrollert. De har hørt på ti minutter. For eksempel: <Side A: almost flat. We have listened to the first ten minutes and heard only hiss.> Den som ser nøye etter på hele linja, kan ha mer å legge til."),
        W(5, "Voice 5 is a storyteller. Tell a true story about bad weather, or about something that broke, in 120–150 words. Use one simile, one thing you *show* instead of telling, and an ending that lets the reader do some of the work.", "<The storm came the night Grandpa was going to teach me chess. He had just explained the horse when the light went out. “Good,” he said. “Now you must remember where they are.” We played by touch. The wind was throwing the garden about like somebody looking for their keys. Twice something big hit the wall, and twice Grandpa said “your move”. I noticed that his hand stayed on the queen for a long time. When the light came back, my horse was in the fruit bowl, and Grandpa was holding my other hand. I don't know when he had taken it. “Check,” he said. In the morning the big tree was lying across the road with its roots in the air. We went out and looked at it. “Well,” said Grandpa. “She played well, too.”>")
      ] }
    ],
    sam: [
      "**Novelle:** Les mellom linjene, men pek alltid på stedet: <I think … because it says “…”.>",
      "<**Setting, narrator, character, turning point, simile, theme.**>",
      "<**Show, don't tell:**> Et halsbånd på en skål sier mer enn «katten var død».",
      "**Dikt:** Hvordan er det laget? Hva kan det bety?",
      "**Sakprosa:** Skum først. Hvem er avsenderen, og hva er formålet?",
      "**Fakta** kan sjekkes, **meninger** kan ikke. **Forbehold** er ærlige.",
      "**Kilder:** <Who? When? Why? Who else? According to …>"
    ], samf: hoyt(["What is “Feeding Biscuit” about? What is it really about?", "Say the first four lines of the wind poem without looking.", "What is the difference between a fact and an opinion? Give one of each.", "Name four questions you should ask about a source.", "How does a cassette keep a voice?", "Tell someone about a book, film or game in thirty seconds, without the ending."]) }
  ]);
}];
