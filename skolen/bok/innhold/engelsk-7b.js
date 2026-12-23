/* Engelsk 7, kapittel 2: Bugs and Builders. Gåten og verktøyene står i engelsk-7.js */
BOKER["engelsk-7"].mer = [...(BOKER["engelsk-7"].mer || []), () => {
  const { NATT, DYP, LYS, CYAN, FAG, MORK, GRAA, KREM, ROD, GRONN, BLAA, LILLA, GUL, RUST, p, s, c, el, r, g, tx, MONO, klipp, fig, moth, vindu, gang, dor, klasserom, mote, hode, Les, Spm, chat, epost, lapp, ark, lagre, setning, pil, O, W, Par, Bygg, Sorter, Rekke, Valg, Bug, Regel, Egg, Quest, To, ut } = BOKER["engelsk-7"].verktoy();
  const moetet = () => mote([["vetle", "Harstad"], ["carys", "Caernarfon"], ["tobi", "Lagos"], ["sadie", "Tahlequah"], ["lachie", "near Alice Springs"], ["rao", "Cardiff"]], { maks: 860, alt: "Videomøte med Vetle i Harstad, Carys i Caernarfon, Tobi i Lagos, Sadie i Tahlequah, Lachie nær Alice Springs og Ms Rao i Cardiff." });
  // Fortid og nåtid: nøkkelen er borte
  const nokkel = (x, y, k = 1, f = LYS) => g(x, y, k, `<circle cx="0" cy="0" r="16" fill="none" stroke="${f}" stroke-width="8"/>` + s("M16 0H62M48 0V16M60 0V14", f, 8));
  const borte = () => fig(900, 270, r(0, 0, 444, 270, "#dfe4f2", 10) + r(456, 0, 444, 270, "#2b3160", 10) + r(0, 190, 444, 80, "#b9a58a") + r(456, 190, 444, 80, "#5a4030") + moth(150, 192, 8) + nokkel(286, 206, .8, GUL) + s("M232 120q24 20 30 62", MORK, 4, 'stroke-dasharray="3 12"') + g(800, 190, .8, dor(5, 0, 0)) + moth(600, 192, 8) + tx(706, 130, "?", { s: 60, f: LYS, v: 800 }) + tx(222, 40, "before", { s: 26 }) + tx(600, 40, "now", { s: 26, f: "#fff" }) + tx(222, 250, "She lost her key.", { s: 24 }) + tx(678, 250, "She has lost her key.", { s: 24, f: "#fff" }), "Til venstre before: Moth mister en nøkkel. She lost her key. Til høyre now: Moth står foran en låst dør. She has lost her key.", 820);
  const tidslinje = () => fig(900, 330, r(0, 0, 900, 330, "#f3f5fb") + [[95, ROD, "I painted the door yesterday.", "The time is over: use the simple past.", 0], [245, GRONN, "I have worked here since Monday.", "It reaches now: use have or has.", 1]].map(([y, f, a, b, n]) => s(`M60 ${y}H820`, MORK, 4) + s(`M740 ${y - 22}V${y + 22}`, MORK, 4) + tx(740, y + 50, "now", { s: 21 }) + (n ? r(330, y - 13, 410, 26, f, 6) + tx(330, y + 50, "Monday", { s: 21 }) : r(330, y - 13, 150, 26, f, 6) + tx(405, y + 50, "yesterday", { s: 21 })) + tx(60, y - 52, a, { s: 26, f, a: "start", v: 800 }) + tx(60, y - 25, b, { s: 20, a: "start", v: 550 })).join(""), "To tidslinjer. Øverst: I painted the door yesterday. En boks i fortiden som ikke når fram til nå. Nederst: I have worked here since Monday. En boks som går fra mandag og helt fram til nå.", 820);
  const loggen = () => ark("Change log: Room 6", [["Mon 11 Jan", "a green door", "04.16"], ["Sat 16 Jan", "sign: COME AGAIN", "04.21"], ["Sun 17 Jan", "sign: TRY AGAIN TOMORROW", "04.15"], ["Wed 20 Jan", "sign: I HAVE PAINTED THE DOOR YESTERDAY", "04.15"], ["Thu 21 Jan", "sign: I PAINTED THE DOOR YESTERDAY", "04.17"], ["Fri 22 Jan", "new floor, not finished", "04.15"]], { f: GRONN, min: 6.5, under: "All times are UTC. That is the same as British time in winter." });
  const varIgang = () => fig(900, 220, r(0, 0, 900, 220, "#f3f5fb") + s("M50 130H850", MORK, 4) + r(140, 112, 600, 36, BLAA, 8) + tx(440, 138, "I was reading", { s: 24, f: "#fff" }) + p("M470 26L452 66H474L460 104L502 56H480L494 26Z", GUL) + tx(514, 60, "the lights went out", { s: 24, a: "start", f: RUST }) + tx(440, 190, "was / were + -ing: noe varer        fortid: noe skjer plutselig", { s: 21, v: 550 }), "En lang blå boks: I was reading. Et lyn treffer den: the lights went out.", 820);
  const nokkelhull = () => fig(1000, 480, r(0, 0, 1000, 480, "#1d4431") + klipp(`<circle cx="500" cy="176" r="150"/><path d="M440 290L370 470H630L560 290Z"/>`, g(26, 26, 1.02, klasserom({ tavle: ["TODAY:", "I AM A PUPIL.", "I AM LATE."], brod: false }))) + `<circle cx="500" cy="176" r="150" fill="none" stroke="${LYS}" stroke-width="10"/>`, "Gjennom et nøkkelhull ser vi ei tavle. På den står det TODAY: I AM A PUPIL. I AM LATE.", 720);
  const rommet = () => vindu(1000, 480, klasserom({ tavle: ["TODAY:", "I AM A PUPIL.", "I AM LATE."] }), { hoyre: "Room 6", alt: "Rommet bak den sjette døra. Til venstre en svart ovn med to hvite votter på en snor over. På dem er den samme stjerna som på døra. Ei klokke viser halv ni. På tavla står det TODAY: I AM A PUPIL. I AM LATE. Vinduet viser sjø og fjell. Det er fem knagger og fem pulter. På den ene pulten ligger et brødstykke med noe brunt på." });
  const hekte = () => setning([[["I have a friend.", BLAA], ["She can juggle.", ROD]], [["I have a friend", BLAA], ["who", GUL], ["can juggle.", ROD]], [["This is the lamp.", BLAA], ["It shows the way.", ROD]], [["This is the lamp", BLAA], ["which", GUL], ["shows the way.", ROD]]].map(l => l.map(x => [...x])), { b: 960, s: 30, alt: "I have a friend. She can juggle. blir I have a friend who can juggle. This is the lamp. It shows the way. blir This is the lamp which shows the way." });
  return ut([
{ navn: "Bugs and Builders", f: moetet(), laer: ["Si at noe har skjedd, og høre forskjell på /t/, /d/ og /id/", "Velge mellom <I did> og <I have done>", "Holde styr på nåtid, fortid og det som var i gang", "Fortelle hvordan noe blir gjort", "Hekte setninger sammen med <who, which, that> og <whose>"], inn: [
  "Alle som lager spill, skriver logg. Hva er nytt? Når ble det gjort? Hvem gjorde det? Uten loggen er det umulig å finne ut hvorfor noe plutselig ikke virker.\n\nNår noen bygger videre på spillet ditt om natta, blir loggen enda viktigere. Men da må du også ha språket i orden. Det er stor forskjell på <She paints the door, She painted the door> og <She has painted the door>. I dette kapitlet handler det om verb, og om å være så nøyaktig at ingen misforstår."
], del: [
  { navn: "Have you ever …?", ferd: ["e7-perfektum"], km: "KM13360 KM13370 KM13355", antall: [1, 1, 1, 1, 1], inn: [
    "Mandag 18. januar bestemte Sadie seg for å forhøre alle sammen, også seg selv. Hun hadde lest at detektiver alltid begynner der.",
    Les("The questions", "<The Sixth Door>, del 3. Mandag 18. januar.", `**Sadie:** Vetle, have you ever built anything outside your own level?

      **Vetle:** Of course I have. I've built the whole hallway. I've made the floor, the lamps and the five doors. I haven't made a sixth.

      **Sadie:** Have you ever told anybody your password?

      **Vetle:** Never.

      **Sadie:** Where have you logged in?

      **Vetle:** On my phone, on Mum's laptop, on Dad's old laptop, at school, in the library and on my grandmother's tablet. I've tested the game on everything that has a screen. That's my *job*.

      **Sadie:** Tobi, have you ever drawn a star like that?

      **Tobi:** I have never drawn a star with eight arms in my life. Have you seen how many corners it has? I've counted them. Twice.

      **Sadie:** Lachie, have you heard anything strange?

      **Lachie:** I've lived with silence for twelve years, mate, and I can tell you one thing. Somebody has turned the sound on in that room. It's very quiet, but it isn't empty.

      **Sadie:** Carys, have you corrected the new note yet?

      **Carys:** No, I haven't. There's nothing wrong with it. That's what worries me. It takes most people years to learn from their mistakes, and this person has done it in one night.

      **Vetle:** And what about you, Sadie? Have you built it?

      **Sadie:** Me? I've written forty pages, and I haven't even tested my own cellar yet!

      Everybody had an answer. Nobody had a confession.`, "of course = selvfølgelig; whole = hel; tablet = nettbrett; corner = hjørne; mate = kompis (australsk og britisk); worry = bekymre; confession = tilståelse"),
    Spm(["Where has Vetle logged in? Write the complete list in your clue notebook.", "<On his phone, on his mum's laptop, on his dad's old laptop, at school, in the library and on his grandmother's tablet.>"], ["What has Lachie discovered?", "<Somebody has turned the sound on in the sixth room.>"], ["Hvorfor er Carys bekymret for at lappen *ikke* har noen feil?", "Fordi det betyr at den som skriver, leser rettelsene hennes og lærer fort."]),
    "### Have + tredje form\n\n«Jeg **har bygd** gangen» heter <I **have built** the hallway>. Slike setninger lages nesten likt på norsk og engelsk: <have> eller <has>, og så den tredje formen av verbet. Tiden heter **presens perfektum**, <the present perfect>.\n\n- <I, you, we, they> **<have>**: <They've finished.>\n- <he, she, it> **<has>**: <She's finished.> Her er <'s> kort for <has>, ikke <is>.\n- **Nei:** <I haven't slept.> <He hasn't slept.>\n- **Spørsmål:** <Have you slept?> <Yes, I have. No, I haven't.>",
    { f: borte(), t: "Vi bruker perfektum om noe som har skjedd og betyr noe **nå**. Når nøkkelen ble borte, er ikke viktig. Poenget er at hun ikke kommer inn." },
    "Vanlige verb får <-ed>. De uregelmessige må du lære utenat, og det lønner seg å lese alle tre formene høyt, som et rim.",
    { f: `<div style="text-align:center">${[[["be", "was/were", "been"], ["break", "broke", "broken"], ["build", "built", "built"], ["choose", "chose", "chosen"], ["draw", "drew", "drawn"], ["eat", "ate", "eaten"], ["fall", "fell", "fallen"], ["forget", "forgot", "forgotten"], ["go", "went", "gone"], ["hear", "heard", "heard"]], [["know", "knew", "known"], ["lose", "lost", "lost"], ["make", "made", "made"], ["see", "saw", "seen"], ["speak", "spoke", "spoken"], ["steal", "stole", "stolen"], ["take", "took", "taken"], ["think", "thought", "thought"], ["wear", "wore", "worn"], ["write", "wrote", "written"]]].map(l => `<table class="b-tab" style="display:inline-table;width:auto;margin:.2em 1em .6em;vertical-align:top;text-align:left"><thead><tr><th>Nå</th><th>I går</th><th>Har …</th></tr></thead><tbody>${l.map(q => `<tr>${q.map(o => `<td lang="en">${o}</td>`).join("")}</tr>`).join("")}</tbody></table>`).join("")}</div>`, t: "I USA sier de fleste <gotten> der briter sier <got>: <It's gotten cold> og <It's got cold>." },
    "### Fem små ord\n\n- <ever> = noen gang: <Have you **ever** slept in a tent?>\n- <never> = aldri: <I've **never** seen a kangaroo.>\n- <just> = nettopp: <The door has **just** opened.>\n- <already> = allerede: <I've **already** told Ms Rao.>\n- <yet> = ennå, og det står sist: <I haven't finished **yet**.>\n\n<Been> og <gone> betyr ikke det samme. <She's been to Wales> = hun har vært der og er tilbake. <She's gone to Wales> = hun har reist, og er der nå.",
    "### Uttale: tre måter å si -ed på\n\nEndelsen <-ed> skrives likt, men sies på tre måter. Det er bare etter t og d du hører en ekstra stavelse.",
    { tab: [["/t/ etter ustemte lyder", "/d/ etter stemte lyder", "/id/ etter t og d"], ["<worked> /wørkt/", "<opened> /OU-pend/", "<painted> /PEIN-tid/"], ["<helped> /helpt/", "<played> /pleid/", "<started> /STAR-tid/"], ["<looked> /lukt/", "<called> /kåld/", "<needed> /NII-did/"]], t: "Feilen mange gjør, er å si /WØR-kid/ og /LU-kid/. Det skal bare være én stavelse." },
    Bug("<I have saw a star on the door. She has went home. Have you wrote the note? He have never been there.>", "<I have **seen** a star on the door. She has **gone** home. Have you **written** the note? He **has** never been there.>"),
    To("**Find somebody who …** Ask <“Have you ever …?”> until somebody says yes. Then ask a follow-up question in the past: <When did you do that? What was it like?>\n\n- <Have you ever broken a bone?>\n- <Have you ever eaten something really strange?>\n- <Have you ever been on a boat at night?>\n- <Have you ever forgotten your own phone number?>"),
    Regel("<have/has> + tredje form: <I **have seen**, she **has gone**>.\n\nDet har skjedd, og det betyr noe nå.\n\n<Yet> står sist. <Ever, never, just> og <already> står foran hovedverbet.")
  ], oppg: [
    O(1, "Write <have> or <has>.\n\na) I ____ lost my mitten. b) She ____ built a tower. c) We ____ never been to Australia. d) ____ Tobi finished the drawing? e) The door ____ opened!", "a) <have> b) <has> c) <have> d) <Has> e) <has>"),
    Sorter(1, "Si ordene høyt. Hvordan uttales <-ed>?", { "/t/": ["<helped>", "<looked>", "<laughed>"], "/d/": ["<opened>", "<played>"], "/id/": ["<painted>", "<needed>"] }),
    O(2, "Write the third form.\n\na) see, saw, ____ b) go, went, ____ c) write, wrote, ____ d) take, took, ____ e) draw, drew, ____ f) forget, forgot, ____", "a) <seen> b) <gone> c) <written> d) <taken> e) <drawn> f) <forgotten>"),
    O(3, "Skriv på engelsk.\n\na) Har du noen gang sett en møll? b) Jeg har aldri vært i Lagos. c) Hun har nettopp dratt hjem. d) Vi har ikke spist ennå.", "a) <Have you ever seen a moth?> b) <I have never been to Lagos.> c) <She has just gone home.> d) <We haven't eaten yet.>", { linjer: 4 }),
    O(4, "What's the difference?\n\na) <He's been to the shop.> / <He's gone to the shop.> b) <She's tired.> / <She's finished.> What does <'s> mean here?", "a) <He's been to the shop>: Han har vært der og er tilbake. <He's gone to the shop>: Han er på butikken nå. b) I <She's tired> er <'s = is>. I <She's finished> er det som regel <has>: Hun har gjort det ferdig.", { linjer: 4 }),
    W(5, "Continue Sadie's interview. She questions Moth! Write at least four questions with <Have you ever …?> and four answers. Use <never, already> and <yet>.", 0, "<**Sadie:** Have you ever opened the sixth door? **Moth:** No, I've never opened a door in my life. I've got no hands. **Sadie:** Have you seen anybody at night? **Moth:** I've already told you. I've seen a light. **Sadie:** Have you followed it? **Moth:** Of course I have. I'm a moth! **Sadie:** Have you caught it yet? **Moth:** No, I haven't caught it yet. That's the story of my life.>")
  ] },

  { navn: "What happened yesterday?", ferd: ["e7-perf-pret"], km: "KM13360 KM13370", antall: [1, 1, 1, 1, 1], inn: [
    Les("A different green", "<The Sixth Door>, del 4. Onsdag 20. til fredag 22. januar.", `On Wednesday the door was a different green. It was only a little darker, but Tobi saw it at once. There was a new note, too.

      I HAVE PAINTED THE DOOR YESTERDAY, it said.

      “Ouch,” said Carys, and she took out the red pen. *If you tell us when, you have to use the past: “I painted the door yesterday.” (It looks lovely, by the way.)*

      “Why are you being so nice to it?” asked Vetle.

      “Because it's trying,” said Carys. “Have you ever learnt a language that nobody around you spoke? I've got an aunt in Cardiff who started to learn Welsh when she was fifty. She's made mistakes for six years, and she's never given up. I'd never laugh at her.”

      On Thursday the note had changed. I PAINTED THE DOOR YESTERDAY. THANK YOU FOR THE HELP.

      “It has never made the same mistake twice,” said Carys. She sounded almost proud.

      On Friday Vetle had dinner at his grandmother's, as he did every Friday when he was at his mum's. She'd made fish cakes. The kitchen table was covered with graph paper, and she had filled in lots of little squares with a green pencil.

      “Are you knitting something new?” he asked.

      “In a way,” she said, and moved the papers so that he had room for his plate. “I've learnt so much this month. Have some more. You've grown since Christmas.”

      Vetle ate six fish cakes and thought about something else. He thought about a door. Who paints a door that is already green?`, "at once = med en gang; ouch = au; lovely = nydelig; by the way = forresten; aunt = tante /ant/; proud = stolt; fish cake = fiskekake; graph paper = rutepapir; square = rute, firkant; pencil = blyant; in a way = på en måte; room = (her) plass; grow, grew, grown = vokse", { bred: true }),
    { f: lapp("I HAVE PAINTED THE DOOR YESTERDAY.", { dato: "Wednesday 20 January", rettet: "If you tell us when, use the past: “I painted the door yesterday.”" }) },
    Spm(["Why does Carys want to be kind to the builder?", "<Because the builder is trying to learn a language, like her aunt in Cardiff.>"], ["How does the builder react to the correction?", "<The builder corrects the note and says thank you.>"], ["Finn to verb i perfektum og to i fortid i de tre siste avsnittene.", "For eksempel perfektum: <I've learnt, You've grown>. Fortid: <had, asked, said, ate, thought>."]),
    "### Når du sier når\n\nPå norsk kan du høre både «Jeg malte døra i går» og «Jeg har malt døra i går». På engelsk er bare den første mulig. Regelen er kort: **Sier setningen når det skjedde, og den tiden er over, bruker du vanlig fortid.**",
    { f: tidslinje(), t: "Den røde boksen er lukket. Den grønne er åpen helt fram til nå." },
    { tab: [["Fortid (over)", "Perfektum (fram til nå)"], ["<yesterday, last week>", "<ever, never>"], ["<two days ago>", "<just, already, yet>"], ["<in 1964, on Monday>", "<so far, this week>"], ["<when I was six>", "<since Monday, for two years>"], ["<What time …? When …?>", "<How long …?>"]], t: "Signalord. Finn dem først, så gir verbet seg nesten selv." },
    "### For og since\n\nBegge svarer på <How long …?>, men de passer til ulike ting.\n\n- <**for**> + hvor lenge: <for ten minutes, for six years, for ages>\n- <**since**> + når det startet: <since Monday, since 2020, since I was born>\n\nPå norsk sier vi «Jeg *bor* her og har bodd her *i* tre år». På engelsk går det ikke an å si <I live here in three years>. Det må være <I**'ve lived** here **for** three years>.",
    { eks: "Hva er forskjellen? <She has lived in Cardiff for ten years.> <She lived in Cardiff for ten years.>", los: ["<**has lived**>: Boksen er åpen. Hun bor der ennå.", "<**lived**>: Boksen er lukket. Hun bor et annet sted nå, eller hun lever ikke lenger.", "Ett lite ord forteller altså hele historien. Derfor spør en engelsk lærer så nøye etter tiden."] },
    Bug("<I have seen him last Friday. When have you built it? I know her in four years. He is dead since 1990.>", "<I **saw** him last Friday. When **did** you **build** it? I**'ve known** her **for** four years. He **died in** 1990.> eller <He **has been** dead **since** 1990.>"),
    Egg("I USA bruker mange vanlig fortid der briter bruker perfektum: <Did you eat yet? I just ate.> Carys ville sagt <Have you eaten yet? I've just eaten.> Sadie og Carys har kranglet om det siden 9. januar. Begge har rett."),
    To("**Two truths and one lie.** Tell your partner three things you've done: <I've met a famous person. I've slept on a beach. I've eaten a flower.> Your partner asks for details, and the details must be in the past: <When did you meet him? Where was it? What did you say?> Then your partner guesses which one is the lie."),
    Regel("<yesterday, last, ago, in 2020, when> → vanlig fortid: <I **saw** her yesterday.>\n\n<ever, never, just, yet, since, for> → <have/has>: <I**'ve known** her **since** 2020.>\n\nSier du når, dropper du <have>.")
  ], oppg: [
    Sorter(1, "Which words go with which tense?", { "<I saw …>": ["<yesterday>", "<last night>", "<in 2019>", "<two hours ago>"], "<I've seen …>": ["<never>", "<already>", "<since Sunday>"] }),
    O(2, "Write <for> or <since>.\n\na) ____ three weeks b) ____ Christmas c) ____ 1964 d) ____ a long time e) ____ I was little f) ____ five minutes", "a) <for> b) <since> c) <since> d) <for> e) <since> f) <for>"),
    O(3, "Choose the right form of the verb.\n\na) I ____ (lose) my keys last night. b) We ____ (never see) a real tornado. c) When ____ you ____ (arrive)? d) She ____ (live) here since August. e) They ____ (finish) the level two hours ago.", "a) <lost> b) <have never seen> c) <did … arrive> d) <has lived> e) <finished>"),
    O(3, "Skriv på engelsk.\n\na) Jeg så henne i går. b) Jeg har kjent Carys i to uker. c) Når malte du døra? d) Han har bodd der siden jul.", "a) <I saw her yesterday.> b) <I've known Carys for two weeks.> c) <When did you paint the door?> d) <He has lived there since Christmas.>", { linjer: 4 }),
    O(4, "Correct Lachie's message. There are three mistakes.\n\n<I have fed the horses at five this morning. Then I listened to Room 6. There's a new sound in there. It is there since Friday. I know that sound in many years, but I can't remember what it is.>", "<I **fed** the horses at five this morning. Then I listened to Room 6. There's a new sound in there. It **has been** there since Friday. I**'ve known** that sound **for** many years, but I can't remember what it is.>", { linjer: 5 }),
    W(5, "Interview somebody older than you in Norwegian. Ask what they have done in their life and when. Then write eight sentences about them in English. Use both tenses.", 0, "<My neighbour is called Bjørg. She has lived in our street for forty years. She moved here in 1986. Before that she worked on a ship. She has been to eleven countries, but she has never been to Sweden. In 1979 she met a man in Hull who sold her a parrot. She has had parrots ever since. Last week she told me the first one's name. It was Captain.>")
  ] },

  { navn: "What were you doing at 04.15?", ferd: ["e7-tider"], km: "KM13370 KM13360", antall: [1, 1, 1, 1, 1], inn: [
    "På møtet lørdag 23. januar delte Ms Rao noe laget ikke hadde sett før: loggen som spillet skriver av seg selv.",
    { f: loggen(), t: "Loggen viser hva og når, men ikke hvem. Navnene må Ms Rao be firmaet bak programmet om, og det kan ta noen uker." },
    Les("Five alibis", "<The Sixth Door>, del 5. Lørdag 23. januar.", `“04.15,” said Sadie. “Nobody is awake at 04.15.”

      “It isn't 04.15 everywhere,” said Lachie.

      “Right,” said Sadie, and she found her list. “Let's take Wednesday the 20th. What were you all doing?”

      “It was a quarter past five here,” said Vetle. “I was sleeping. I always sleep until Mum turns the radio on.”

      “I was sleeping, too,” said Tobi. “My father was snoring, and our neighbour's generator was humming. I didn't hear either of them, because I was *sleeping*.”

      “I was dreaming about commas,” said Carys. “They were chasing me.”

      Then nobody said anything for a moment, because everybody was doing the maths.

      “All right,” said Sadie. “It was 10.15 on Tuesday night here, and I was reading in bed. When Mom came in to turn off the light, I was still reading. That's all I did. I swear.”

      “It was a quarter to two in the afternoon,” said Lachie. “Dad and I were fixing a fence. While we were working, a kangaroo jumped over it. So much for the fence.”

      “So two of us were awake,” said Carys, and she wrote it down.

      Sadie didn't like that at all. “You're writing my name!”

      “I'm writing *everybody's* name,” said Carys. “Tomorrow I'll write to the builder. If you want to know something, you can ask.”`, "awake = våken; alibi = alibi; snore = snorke; neighbour = nabo; generator = strømaggregat; hum = dure, summe; chase = jage; maths = matte (USA: math); I swear = jeg sverger; fence = gjerde; so much for … = det var det med …", { bred: true }),
    Spm(["Who was awake at 04.15 UTC, and what were they doing?", "<Sadie was reading in bed, and Lachie was fixing a fence with his dad.>"], ["What do you know about the builder's habits from the log?", "<He or she nearly always starts at a quarter past four, British time.>"], ["Hvilken by ville du sett nøyere på hvis du var Carys? Se på klokkeslettene, og begrunn.", "Her finnes det flere gode svar. 04.15 er midt på natta i Wales, men tidlig morgen i Harstad og Lagos, sen kveld i Oklahoma og ettermiddag hos Lachie."]),
    "### Seks måter å bruke ett verb på\n\nHer er tidene du kan nå, med verbet <build>. Den nederste er ny i år.",
    { tab: [["Når?", "Eksempel", "Hint"], ["slik pleier det å være", "<Vetle builds levels.>", "<always, usually, every day>"], ["akkurat nå", "<Vetle is building a level.>", "<now, right now, Look!>"], ["over", "<Vetle built a level.>", "<yesterday, last week>"], ["har skjedd, betyr noe nå", "<Vetle has built a level.>", "<just, already, ever>"], ["fram i tid", "<Vetle will build a level.>", "<tomorrow, soon>"], ["var i gang", "<Vetle was building a level.>", "<while, at 04.15, when …>"]] },
    "### Noe var i gang\n\n<Was/were> + <-ing> bruker du om noe som **var i gang** på et bestemt tidspunkt, ofte da noe annet skjedde. På norsk sier vi gjerne «holdt på å» eller «satt og», «lå og»: *Jeg lå og leste da lyset gikk.*",
    { f: varIgang(), t: "<I was reading when the lights went out.> Det lange er <was/were + -ing>. Det korte er vanlig fortid." },
    "- <**While** we were working, a kangaroo jumped over it.> Etter <while> kommer det lange.\n- <I was reading **when** Mom came in.> Etter <when> kommer det korte.\n- <**What were you doing** at a quarter past four?> Slik spør du etter et alibi.\n\nSe forskjellen: <When she came in, I **was turning off** the light> (jeg holdt på med det). <When she came in, I **turned off** the light> (hun kom først, så gjorde jeg det).",
    Bug("<He opened the door and sees a dog. Look, it rains! I was seeing her yesterday. When I came home, Dad cooked.>", "<He opened the door and **saw** a dog. Look, it**'s raining**! I **saw** her yesterday. When I came home, Dad **was cooking**.>\n\nVelg nåtid eller fortid når du forteller, og hold deg til den. Ikke hopp fram og tilbake."),
    { eks: "Sett verbene i riktig form: <Last night I (walk) home when I (see) a light in the empty house.>", los: ["Finn tiden: <Last night>. Da må det være fortid.", "Hva var i gang? Turen hjem. Det er det lange: <I **was walking** home>.", "Hva skjedde plutselig? <I **saw** a light.>", "<Last night I was walking home when I saw a light in the empty house.>"] },
    To("**Alibi.** Somebody ate the last cinnamon bun at 7.35 yesterday evening. One of you is the detective. Ask: <What were you doing? Who were you with? What were they doing? What did you see when you left the room?> The suspect must answer in full sentences. Then swap roles. Did the suspect change the story?"),
    Regel("Var i gang: <I **was reading**, they **were sleeping**.>\n\n<**while** + was/were -ing> · <**when** + vanlig fortid>\n\nVelg én tid når du forteller, og bli i den.")
  ], oppg: [
    Par(1, "Match the sentence and the time.", [["<She's painting the door.>", "akkurat nå"], ["<She paints doors.>", "det er jobben hennes"], ["<She painted the door.>", "ferdig, i går"], ["<She'll paint the door.>", "i morgen"], ["<She was painting the door.>", "holdt på da noe skjedde"]]),
    O(2, "Write <was> or <were>.\n\na) I ____ sleeping. b) We ____ waiting for the bus. c) What ____ you doing? d) It ____ snowing. e) My parents ____ watching the news.", "a) <was> b) <were> c) <were> d) <was> e) <were>"),
    O(3, "Fyll inn riktig form av verbet.\n\na) While I ____ (cycle) to school, it started to rain. b) They were dancing when the music ____ (stop). c) Be quiet! The baby ____ (sleep). d) Tobi usually ____ (draw) on paper first. e) What ____ you ____ (do) when the bell rang?", "a) <was cycling> b) <stopped> c) <is sleeping> d) <draws> e) <were … doing>"),
    O(4, "Look at the log. The builder's clock isn't necessarily British. What time was it in these places when the sign COME AGAIN appeared?\n\na) Harstad (UTC + 1) b) Tahlequah (UTC − 6) c) Lachie's station (UTC + 9.30)", "Skiltet kom 04.21 UTC. a) <05.21, or 5.21 am> b) <22.21, or 10.21 pm, on Friday> c) <13.51, or 1.51 pm>", { linjer: 3 }),
    O(4, "The text jumps between past and present. Rewrite it in the past.\n\n<I was walking down the hallway when I hear a sound. I stop. Somebody was knocking from the inside! I put my ear to the door and it goes quiet.>", "<I was walking down the hallway when I **heard** a sound. I **stopped**. Somebody was knocking from the inside! I put my ear to the door, and it **went** quiet.> (<Put> er likt i nåtid og fortid.)", { linjer: 4 }),
    W(5, "Write the opening of a story (8 to 10 sentences). Start with what was happening: the weather, the place, the people. Then let something happen suddenly. Use <was/were + -ing> at least four times.", 0, "<It was snowing, and the last bus was waiting at the stop. The driver was drinking coffee. Two girls were laughing about something on a phone. I was looking out of the window when all the street lamps went out at once. The girls stopped laughing. “It's just the electricity,” said the driver. But the bus was still shining, and nobody had turned the engine on. Then I saw that somebody was walking towards us, and that the snow around her wasn't falling.>")
  ] },

  { navn: "Slowly and carefully", ferd: ["e7-adverb"], km: "KM13370 KM13360", antall: [1, 1, 1, 1, 1], inn: [
    "Søndag 24. januar hengte Carys opp et skilt på den grønne døra. Hun hadde fått lov av Ms Rao, som hadde lest det først.",
    { f: epost({ emne: "A message to the builder", tekst: "Dear builder,\n\nYou draw beautifully, and you learn incredibly quickly. The new door looks fantastic. But it's still locked, and we'd really like to see what's behind it. Could you please open it? You can do it slowly. We'll wait patiently.\n\nMoth flies differently now, by the way. She used to bump angrily into the wall. Now she lands softly in front of your door and waits. Did you do that?\n\nYours,\nTeam Lag" }), t: "Ordhjelp: <incredibly> utrolig · <still> fortsatt · <patiently> tålmodig · <land> lande" },
    Les("The keyhole", "<The Sixth Door>, del 6. Onsdag 27. januar.", `For two days nothing happened. Then, early on Wednesday morning, a keyhole appeared in the door. The answer was hanging next to it.

      I OPEN IT SLOWLY. I AM NOT QUICK, BUT I AM CAREFUL.

      “That sounds friendly,” said Tobi.

      “It sounds *old*,” said Sadie thoughtfully. “My grandpa talks like that.”

      Vetle moved Moth carefully up to the keyhole. It was completely dark at first. Then, very slowly, the picture became clear. They could see a small, square piece of a room: a blackboard, and white letters that somebody had written neatly by hand.

      TODAY, said the board. I AM A PUPIL. I AM LATE.

      “Late for what?” asked Lachie.

      Nobody answered immediately. It was hardly a normal thing to find in a computer game. It didn't look dangerous, and it didn't look funny. It looked lonely, Tobi thought, and he felt strangely sad.

      “We must have a school in there,” said Carys finally. “Somebody has worked hard on that.”`, "appear = dukke opp; thoughtfully = ettertenksomt; completely = helt; square = firkantet; blackboard = tavle; neatly = pent, ordentlig; pupil = elev; immediately = med en gang; hardly = nesten ikke; lonely = ensom; finally = til slutt", { bred: true }),
    { f: nokkelhull(), t: "What Moth saw through the keyhole on 27 January." },
    Spm(["How has the builder reacted to Carys's message?", "<The builder has made a keyhole and written an answer.>"], ["What does Sadie notice about the language?", "<It sounds old, like her grandpa.>"], ["<I AM LATE.> Late for what? Gjett, og begrunn.", "Her finnes det ikke noe fasitsvar ennå. Ta vare på gjetningen din."]),
    "### Er han slik, eller gjør han det slik?\n\nEt **adjektiv** beskriver en ting eller en person: <a **slow** door>. Et **adverb** forteller hvordan noe blir **gjort**: <The door opens **slowly**.> De fleste adverb lages med <-ly>. På norsk gjør vi noe som likner: «en stille gutt», men «han lukket døra stil**t**».",
    { tab: [["Adjektiv", "Adverb", "Skriveregel"], ["<quick, careful, soft>", "<quickly, carefully, softly>", "+ ly"], ["<happy, angry, easy>", "<happily, angrily, easily>", "y blir til i"], ["<terrible, gentle>", "<terribly, gently>", "e faller bort"], ["<fantastic, automatic>", "<fantastically, automatically>", "<-ic> får <-ally>"], ["<good>", "**<well>**", "helt uregelmessig"], ["<fast, hard, late, early>", "<fast, hard, late, early>", "ingen endring"]] },
    "Pass på <hard> og <late>. Legger du til <-ly>, får du helt andre ord:\n\n- <She works **hard**.> = Hun jobber hardt. <She **hardly** works.> = Hun jobber nesten ikke.\n- <He came **late**.> = Han kom seint. <Have you seen him **lately**?> = Har du sett ham i det siste?",
    "### Etter look, sound, smell, taste og feel\n\nEtter disse verbene beskriver du **tingen**, ikke hvordan noe blir gjort. Da skal det være adjektiv: <The room looks **lonely**. It sounds **friendly**. The soup smells **good**.> En enkel prøve: Kan du bytte verbet med <is>? <The soup **is** good.> Ja? Da trenger du adjektivet.\n\nPå norsk sier vi at noe «lukter godt» og «ser bra ut», og derfor er det lett å skrive <It smells well>. Det betyr egentlig at suppa er flink til å lukte.",
    { eks: "Adjektiv eller adverb? <Moth landed (soft). The floor felt (soft).>", los: ["Første setning: <landed> er noe hun gjør. Hvordan? <Moth landed **softly**.>", "Andre setning: Prøv <The floor **is** soft>. Det går fint. Da er det adjektiv: <The floor felt **soft**.>"] },
    "### Hvor står adverbet?\n\n- Måte står som regel **etter** verbet og objektet: <She closed the door **quietly**.> Ikke <She closed quietly the door>.\n- Hvor ofte står **foran** hovedverbet: <She **always** starts at 04.15>, men etter <be>: <She is **never** late.>\n- <Really, very, quite, completely> står foran ordet de forsterker: <**really** slow, **completely** dark>.",
    Bug("<You speak English very good. I worked hardly all day. The cake tastes well. He ate quickly his dinner. She sings beautiful.>", "<You speak English very **well**. I worked **hard** all day. The cake tastes **good**. He ate his dinner **quickly**. She sings **beautifully**.>"),
    To("**Say it that way.** One of you writes six adverbs on pieces of paper: <angrily, sleepily, proudly, nervously, secretly, politely>. The other draws one and says the sentence <“I think there is somebody behind the door”> in that way. Can your partner guess the adverb? Then do it with your body only: open an invisible door <carefully, impatiently, sadly>."),
    Regel("Hvordan **er** det? Adjektiv: <She is **careful**.>\n\nHvordan **gjøres** det? Adverb: <She writes **carefully**.>\n\n<good → **well**> · Etter <look, sound, smell, taste, feel>: adjektiv.")
  ], oppg: [
    O(1, "Make adverbs.\n\na) slow b) happy c) careful d) good e) easy f) fast", "a) <slowly> b) <happily> c) <carefully> d) <well> e) <easily> f) <fast>"),
    O(2, "Choose the right word.\n\na) He's a (<quiet / quietly>) boy. b) Please close the door (<quiet / quietly>). c) Your cake smells (<wonderful / wonderfully>). d) Tobi draws (<good / well>). e) We were (<late / lately>).", "a) <quiet> b) <quietly> c) <wonderful> d) <well> e) <late>"),
    O(3, "Hva er forskjellen på setningene? Forklar på norsk.\n\na) <He studied hard.> / <He hardly studied.> b) <She looked angry.> / <She looked angrily at the door.>", "a) Han jobbet hardt med skolearbeidet. / Han gjorde nesten ikke skolearbeid. b) Hun så sint ut (slik var hun). / Hun så sint på døra (slik gjorde hun det).", { linjer: 4 }),
    O(3, "Skriv på engelsk.\n\na) Hun snakker engelsk godt. b) Suppa lukter godt. c) Han lukket døra forsiktig. d) Vi har jobbet hardt.", "a) <She speaks English well.> b) <The soup smells good.> c) <He closed the door carefully.> d) <We have worked hard.>", { linjer: 4 }),
    Bygg(4, "Make a sentence. One word doesn't fit.", "Moth / landed / softly / in front of / the door|soft"),
    W(5, "Rewrite this boring text. Add at least six adverbs and three adjectives, and change two of the verbs.\n\n<The girl went to the house. She opened the door. It was dark. She said hello. Somebody answered.>", 5, "<The girl walked slowly to the old house. She opened the heavy door carefully. It was completely dark inside. “Hello?” she whispered nervously. For a moment it was absolutely quiet. Then somebody answered cheerfully, “You're late!”>")
  ] },

  { navn: "The room behind the door", ferd: ["e7-who"], km: "KM13360 KM13370 KM13358", antall: [1, 1, 1, 0, 0], inn: [
    Les("Five of everything", "<The Sixth Door>, del 7. Lørdag 30. januar.", `The door opened on Saturday morning, all by itself. When the meeting started, five people were already standing in the room. Or rather, one moth was, and five people were looking over her shoulder.

      “It's a classroom,” said Sadie. “But it isn't one that I've ever been in.”

      “What's the black thing which stands in the corner?” asked Lachie. “It looks like a robot whose arms have fallen off.”

      “It's a stove,” said Vetle. “It's a thing that keeps the room warm. You put wood in it.”

      “In a *school*?” Lachie's school was a laptop in a room with a fan.

      Above the stove, two white mittens were hanging on a string to dry. They had the same star as the door. “I've got a pair which look exactly like that,” said Vetle. “But so has everybody who lives in Norway.”

      “And what's that brown stuff that somebody has put on the bread?” asked Tobi.

      “Marmite,” said Carys at once.

      “Vegemite,” said Lachie.

      “Peanut butter, of course,” said Sadie.

      “It's chocolate spread,” said Tobi, whose favourite meal was breakfast.

      “Brown cheese,” said Vetle, and all the others laughed. “It exists!” he said. “It's a cheese that is brown!”

      “You always see your own breakfast,” said Ms Rao. “That's worth remembering. What do you see that you *don't* recognise?”

      They looked again. There were five hooks on the wall. There were five desks, each with a small hole where the ink used to be. The clock had stopped at half past eight.

      “Five hooks and five desks,” said Tobi quietly. “There are five of us. Has somebody made this for us?”`, "or rather = eller rettere sagt; stove = ovn; fan = vifte; string = snor; dry = tørke; stuff = greier; peanut butter = peanøttsmør; chocolate spread = sjokoladepålegg; favourite = favoritt (USA: favorite); exist = finnes; worth = verdt; recognise = kjenne igjen; hook = knagg, krok; desk = pult; ink = blekk", { bred: true }),
    Spm(["What do the five of them think is on the bread, and why does everybody say something different?", "<Marmite, Vegemite, peanut butter, chocolate spread and brown cheese. They see what they know from home.>"], ["Vetle notices the mittens. How does he explain them?", "<He says that everybody who lives in Norway has a pair like that.>"], ["Hva kan gjenstandene i rommet fortelle om når dette skal være?", "Vedovnen og blekkhullene i pultene tyder på at det er en gammel skole, for lenge siden."]),
    { f: rommet(), t: "Room 6 on 30 January. Look carefully. What do you see that the others didn't mention?" },
    "### Fire ord for *som*\n\nPå norsk hekter vi sammen setninger med «som» nesten uansett. På engelsk må du velge.\n\n- <**who**> om folk: <a girl **who** lives in Wales>\n- <**which**> om ting og dyr: <a door **which** is locked>\n- <**that**> om begge, og mye brukt når du snakker: <the girl **that** won, the book **that** I read>\n- <**whose**> om det noen eier (*hvis*): <a robot **whose** arms have fallen off>\n\nOg så <**where**> om steder: <the café **where** we met>.",
    { f: hekte(), t: "To setninger blir én. <Who> og <which> tar plassen til <she> og <it>." },
    "### Når kan du sløyfe det?\n\nSe på ordet rett etter. Kommer det **en ny person** (et subjekt), kan <who, which> og <that> sløyfes, akkurat som «som» på norsk: <the book **(that) I** read> = boka (som) jeg leste. Kommer **verbet** rett etter, må ordet være med: <the girl **who won**>.\n\nOg husk: <what> betyr «hva» eller «det som», aldri «som». <**What** I saw> = det jeg så. Men <the film **that** I saw> = filmen som jeg så.",
    Bug("<The film what I saw was good. I have a friend which can juggle. The boy who his dog ran away was crying. This is the room who we saw.>", "<The film **that** I saw was good. I have a friend **who** can juggle. The boy **whose** dog ran away was crying. This is the room **which** we saw.>\n\nHusk forskjellen på <whose> (hvis) og <who's>, som er kort for <who is> eller <who has>."),
    "### Supertrikset: Forklar det du ikke vet hva heter\n\nVoksne som snakker mange språk, gjør dette hele tida. De mangler et ord, og så forklarer de det med <who, which> eller <that> i stedet for å stoppe.",
    { tab: [["Start med", "Eksempel", "Svaret"], ["<It's a person who …>", "<It's a person who fixes pipes.>", "<a plumber>"], ["<It's a thing that you …>", "<It's a thing that you hang your coat on.>", "<a hook>"], ["<It's a place where …>", "<It's a place where you can borrow books.>", "<a library>"], ["<It's something you use for + -ing>", "<It's something you use for opening tins.>", "<a tin opener>"], ["<It's the stuff that …>", "<It's the stuff that you put on bread.>", "<butter? jam?>"]], t: "Vet du ikke om det er en ting eller et stoff, er <stuff> redningen." },
    To("**Taboo.** Write five words each on small pieces of paper: things, jobs and places. Take turns to explain a word with <It's a person who …, It's a thing that …> or <It's a place where …>. You can't say the word itself, and you can't use Norwegian. One minute each. How many did your partner get?"),
    Egg("Brunost lages ikke som annen ost. Myse, ofte med melk og fløte i, kokes til den blir brun og søt. Britene har et pålegg som er enda vanskeligere å forklare: Marmite er laget av gjær som er til overs når noen brygger øl. Reklamen sier at du enten elsker det eller hater det. <You either love it or hate it.>"),
    Regel("Folk: <**who**>. Ting: <**which**>. Begge: <**that**>. Hvis: <**whose**>. Sted: <**where**>.\n\nAldri <what> når du mener «som».\n\nMangler du et ord? <**It's a thing that …**>")
  ], oppg: [
    O(1, "Write <who> or <which>.\n\na) a teacher ____ laughs a lot b) a game ____ is too hard c) the boy ____ sat next to me d) the bus ____ goes to the harbour e) people ____ live on islands", "a) <who> b) <which> c) <who> d) <which> e) <who>"),
    Par(2, "Match the explanation and the word.", [["<a place where trains stop>", "<a station>"], ["<a person who looks after sick animals>", "<a vet>"], ["<a thing that keeps the rain off>", "<an umbrella>"], ["<the stuff that makes bread rise>", "<yeast>"], ["<something you use for cutting paper>", "<scissors>"]]),
    O(3, "Join the sentences with <who, which> or <whose>.\n\na) I know a girl. She speaks four languages. b) That's the dog. It ate my homework. c) There's the man. His hat blew away.", "a) <I know a girl who speaks four languages.> b) <That's the dog which ate my homework.> (også <that ate>) c) <There's the man whose hat blew away.>", { linjer: 3 }),
    O(4, "Explain these words in English without translating them: a) <a lighthouse> b) <a librarian> c) <mittens> d) <homework>", "For eksempel: a) <It's a tall building with a light that helps ships.> b) <It's a person who works in a library.> c) <They're things that you wear on your hands when it's cold.> d) <It's work that you get at school, but have to do at home.>", { linjer: 5 }),
    O(4, "Put brackets around <that> or <who> where you can leave it out.\n\na) <The note that Carys corrected was gone.> b) <The person that wrote it is patient.> c) <Is this the bus that we took?> d) <I like people who listen.>", "a) <The note (that) Carys corrected was gone.> b) kan ikke sløyfes c) <Is this the bus (that) we took?> d) kan ikke sløyfes. Kommer verbet rett etter, må ordet være med."),
    W(5, "Describe a room that you know well, but don't say which room it is. Use <who, which, that, whose> and <where> at least six times. Let somebody guess.", 0, "<It's a room which smells of old oranges. There's a man there who knows everybody's name, but whose own name nobody knows. It's a place where you can find things that you lost last winter. There are forty jackets which nobody wants. There's a machine that hums. The man who sits next to it always asks, “What colour was it?”> (Svar: rommet for hittegods på skolen, <the lost property room>.)")
  ] }
], sam: [
  "**Perfektum:** <have/has> + tredje form: <I **have built** the hallway.> Det har skjedd og betyr noe nå.",
  "**Når?** Sier du når det skjedde, må du bruke vanlig fortid: <I painted it **yesterday**.>",
  "<**for** two years> (hvor lenge), <**since** 2020> (fra når).",
  "**Var i gang:** <I **was reading when** Mom came in.>",
  "**Adverb:** <She writes **carefully**.> <Good> blir <**well**>. Etter <look, sound, smell, taste, feel> står det adjektiv.",
  "**Som:** <**who**> om folk, <**which**> om ting, <**that**> om begge, <**whose**> om eier.",
  "**Uttale av <-ed>:** /t/ i <worked>, /d/ i <opened>, /id/ bare etter t og d."
], samf: lagre(2, ["Say three things you have done today and one thing you haven't done yet.", "When did you last see the sea?", "What were you doing at seven o'clock yesterday evening?", "How do you speak English? How does your best friend run?", "Explain what a stove is. Start with “It's a thing that …”.", "What do you know about the builder now? Mention two facts and one guess."]) }
  ]);
}];
