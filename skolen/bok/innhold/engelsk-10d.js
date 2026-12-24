/* Engelsk 10, kapittel 3: The Booth */
BOKER["engelsk-10"].mer = [...(BOKER["engelsk-10"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, GULL, GRAN, BLAA, RUST, LILLA, HVIT, BLEKK, BUNN, r, tx, s, c, p, pil, fig, lys, brekk, linjer, folk, scene, utkast, kjede, felt, spalter, melodi, setning, trykk, skala, Les, Del, Spm, ark, merket, samtale, hoyt, sluttside, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-10"].verktoy();
  // Rytmen: store og små prikker over ordene
  const rytme = rader => fig(900, rader.length * 104 + 12, r(0, 0, 900, rader.length * 104 + 12, BUNN) + rader.map((l, i) => { const B = 860 / l.length; return l.map(([t, v], j) => c(20 + (j + .5) * B, 34 + i * 104, v ? 16 : 6, v ? FAG : GRAA) + tx(20 + (j + .5) * B, 84 + i * 104, t, { s: 27, v: v ? 800 : 500, f: v ? FAG : BLEKK })).join(""); }).join(""), "Rytmen i setningen: " + rader.map(l => l.map(([t, v]) => v ? t.toUpperCase() : t).join(" ")).join(". "));
  // Kabinen sett ovenfra: hvem snakker til hvem
  const kabin = () => fig(900, 300, r(0, 0, 900, 300, BUNN) + r(330, 30, 240, 240, "#c9a273", 8) + r(346, 46, 208, 208, "#f1e4c4", 4) + tx(450, 80, "THE BOOTH", { s: 21, v: 800 }) + folk(405, 160, 1.15, { hud: "#7a4d33", kl: "#33454f", skaut: GRAN, hs: true }) + folk(500, 160, 1.15, { hud: "#edc9ad", haar: "#c8a15c", kl: FAG, hs: true }) + tx(405, 238, "Hodan", { s: 20 }) + tx(500, 238, "Live", { s: 20 }) + r(24, 84, 200, 132, HVIT, 6, `stroke="${BLAA}" stroke-width="3"`) + linjer(124, 128, ["The speaker", "says it", "in English"], { s: 23, v: 650, mellom: 31 }) + r(676, 84, 200, 132, HVIT, 6, `stroke="${FAG}" stroke-width="3"`) + linjer(776, 128, ["The village", "hears it", "in Norwegian"], { s: 23, v: 650, mellom: 31 }) + pil(230, 150, 322, 150, BLAA, 5) + pil(578, 150, 668, 150, FAG, 5) + tx(276, 130, "ears", { s: 20, f: BLAA }) + tx(623, 130, "voice", { s: 20, f: FAG }) + tx(450, 290, "", { s: 10 }), "Taleren snakker engelsk. Tolkene i kabinen hører det i ørene og sier det samme på norsk til dem som hører på.");
  return ut([{
    navn: "The Booth", f: scene(3),
    laer: ["Listen for the main idea, for details and for what isn't said", "Use stress, rhythm and tone to show what you mean", "Disagree with somebody and still be invited back", "Move meaning from one language to another, and see what gets lost", "Use digital translation without letting it think for you"],
    inn: [
      Del("Plywood", "Wednesday 11 August 2027, the village hall", "Morning", `
        In the night, Ørjan had built a booth.

        He had used the scenery from the 1994 village show, so if you sat inside it, you were in a painted forest with a moose. On the outside it said INTERPRETERS. It had a window, a lamp, two chairs and two microphones that the bingo club would like back by Friday.

        “We'll need those now,” said Hodan. She meant the chairs.

        On Monday there had been a handful of people in the hall. Now there were nearly forty. Nobody on Ternvær had been told what had happened to Anton Berntsen, and everybody knew. They came in with wet jackets, took a headset each and sat down with their arms crossed. Half of the headsets worked.

        “You'll take the first fifteen minutes,” said Hodan.

        “Me?”

        “We change all the time. After twenty or thirty minutes, the brain begins to drop things, and it doesn't tell you.” She moved the microphone a little closer to Live. “Don't chase the words. Wait until you know what he *means*, and then say that. And breathe. They can hear if you don't.”

        “What if it's Geir? He'll be speaking English. Should I interpret that?”

        “Somebody should,” said Hodan.

        On the stage, Philippa Grant was fastening a sheet of paper to the line. The lamp in the booth went red. It took Live a moment to understand that red meant that they could hear her.

        Philippa read out Draft 3. It was perfectly clear English. Live opened her mouth to say it in Norwegian, and found that there was nobody in the sentence to begin with.
      `, "plywood = kryssfiner; scenery = kulisser; moose = elg; fasten = feste; chase = jage; booth = tolkekabin, bås; headset = hodetelefoner; cross your arms = legge armene i kors"),
      { f: utkast(3, "Wednesday 11 August", "It is regretted that, in 1916, eleven crew members were not commemorated in a manner that would be considered appropriate today.", { av: "Written by Philippa and two lawyers" }), t: "Draft 3. *Commemorate* means to remember somebody officially." },
      { f: kabin(), t: "Simultaneous interpreting. The interpreter listens and speaks at the same time, a few words behind." },
      Spm(["“There was nobody in the sentence to begin with.” What is missing in Draft 3?", "A person who does something. “It is regretted” doesn't say who is sorry, and “were not commemorated” doesn't say who forgot them."], ["“Don't chase the words.” What should an interpreter chase instead?", "The meaning. She should wait until she knows what the speaker means, and then say that."], ["Rewrite Draft 3 in plain English, with a person in it. Use as few words as you can.", "For example: We forgot eleven men in 1916, and we are sorry. (10 words)"])
    ],
    del: [
      { navn: "Listening for meaning", ferd: ["e10-lytt"], km: "KM13371 KM13374", antall: [0, 0, 1, 0, 0], inn: [
        "A book can't make a sound. But you can learn what to listen *for*, and then use it on films, podcasts and people. On skuff.no you can practise with real voices.\n\nHere is a message that Saleh left for his daughter on Tuesday evening. The notes on the right are what a good listener thinks.",
        { f: merket("Voicemail, Tuesday, 21:40", [
          ["Aisha, it's your dad. Nothing's wrong.", "Why does he have to say so? People say “nothing's wrong” when somebody might worry."],
          ["Well. The food's canny, and there's a lot of sea. I was supposed to have a day off tomorrow, but it turns out they need me. I'm not saying I'm important, but.", "*canny* = nice (north-east England). *supposed to* = it's not going to happen. *I'm not saying …, but* = that's exactly what he's saying."],
          ["Listen, did you ever find that photo? The one in the biscuit tin. Not the one with Muhammad Ali, everybody's seen that one. The other one.", "*Listen* = here comes the real reason. He says which photo he doesn't mean, so the other one must be special."],
          ["Anyway, it's not urgent. Ring me when you get this. Or now, if you like.", "It is urgent."]
        ]), t: "He has said it all, and almost none of it is in the words." },
        "### Three ways of listening\n\nRead the question first. Then you know which kind of listening you need.",
        { f: felt([["Main idea", "What is it about? Listen for words that come back.", BLAA], ["Detail", "One name, time or number. Let the rest go by.", GRAN], ["Attitude", "What does she think of it? Listen to the tone.", FAG]], { h: 150 }) },
        "Most people do it the wrong way round. They fight for every word, lose the third one, get stuck there and miss the next two sentences. Let it go. What matters will usually come back, because speakers repeat what is important.\n\n### Small words with big ears\n\nSome little phrases tell you that the speaker feels something about the facts.",
        { tab: [["You hear", "It often means"], ["He was **supposed to** be here.", "He isn't."], ["It **turns out** that she was right.", "I'm surprised."], ["**At least** it's not raining.", "Everything else is bad."], ["**Actually**, I'm from Leeds.", "You were wrong, but politely."], ["**With respect**, …", "I don't agree at all."], ["That's … **interesting**.", "It probably isn't. Listen to the pause."]] },
        "### When the words melt together\n\nIn natural speech there are no spaces. *Should have* sounds like “shoulda”, *going to* like “gonna”, *don't know* like “dunno” and *what do you* like “whaddaya”. A listener has to know them. A writer has to write the whole form: *should have*, never *should of*.\n\n### An accent you've never heard before\n\nWhen somebody speaks in a way you aren't used to, your ear needs a minute or two. Don't panic in the first ten seconds. Listen for the tune, find one or two sounds that are different, and swap them in your head. In the north of England, *bus* and *cup* have an *oo*, and *bath* rhymes with *maths*.",
        { tab: [["Where", "You may hear", "It means"], ["Tyneside (Geordie)", "aye · canny · bairn", "yes · nice · child"], ["Scotland", "wee · I dinnae ken", "small · I don't know"], ["Ireland", "It's grand.", "It's fine."], ["South Wales", "tidy · cwtch /kutsj/", "good · a hug, a safe place"]], t: "The words of one place. Most people there also speak standard English when they need to." },
        Feil("Can you repeat? What? I didn't understand anything.", "Sorry, **could you say that again**? I got the bit about the photo, but **not where it is**.\n\nSay what you *did* get, and ask for the one thing you're missing. Then the other person knows what to repeat. It's not embarrassing. Hodan does it every day."),
        Regel("Main idea, detail or attitude? Decide before you listen.\n\n*supposed to* = didn't happen. *turns out* = surprise. *I'm not saying …, but* = I am.\n\nLost a word? Let it go. The important ones come back.")
      ], oppg: [
        O(1, "What does the speaker really mean?\n\na) “The film was supposed to start at eight.” b) “Well, at least the chairs were comfortable.” c) “I'm not saying it's a bad idea, but …” d) “Listen, are you doing anything on Saturday?”", "a) It started later, or not at all. b) The rest (the film, the concert) wasn't very good. c) I think it's a bad idea. d) I'm going to ask you to do something with me, or to help me."),
        O(2, "**Listening for details.** Give this book to somebody else. The text is in the answers to this exercise. Listen twice without looking, and answer: a) Which ferry is cancelled? b) When does the next one leave, and from which quay? c) What should passengers with bicycles do?".replace(": a) ", ":\n\na) "), "Read this aloud, at normal speed: “Good morning. This is an announcement for passengers to Skjervøy. The 9.40 ferry is cancelled because of a technical problem. The next departure is at 11.15, and it will leave from quay 3, not from quay 1. If you are travelling with a bicycle, please speak to the crew before you go on board. We apologise for the delay, and the coffee in the waiting room is free until eleven.” · Answers: a) the 9.40 to Skjervøy b) at 11.15, from quay 3 c) speak to the crew before they go on board"),
        O(3, "**Listening for attitude.** Again, the text is in the answers. Listen once for the main idea and once for the feeling. a) What has Mina's brother done? b) How does Mina feel about it? c) Which words or which tone told you?".replace("feeling. a) ", "feeling.\n\na) "), "Read this aloud, tired and a little ironic: “So my brother has decided to be a chef. Great. He made us dinner yesterday. It was supposed to be lasagne. It turns out you have to take the plastic off first. But he was so proud, you know? He stood there with the oven gloves on, waiting for us to say something. So I had two helpings.” · Answers: a) He has made dinner for the family, and it went wrong. b) She's annoyed or amused, but most of all she's fond of him. c) “Great” is ironic, and “supposed to” and “turns out” show that it failed. The last sentence shows her love: She ate it twice."),
        O(4, "Read Saleh's voicemail aloud in two ways: first so that you really believe it isn't urgent, and then so that everybody can hear that it is. What did you change?", "For example: The first time, the voice is relaxed, the tempo is even and *now, if you like* is said lightly. The second time there is a pause after *Listen*, *that photo* gets more stress, and *Or now* comes a little too quickly."),
        W(5, "Write a voicemail (80–110 words) from somebody who says that everything is fine, although it isn't. Hide the truth in at least three small signals. Then read it to a partner, and see how many of them they find.", "Hi Mum, it's only me. The camp's really nice. I was supposed to share a cabin with Ida, but it turns out that she wanted to be with the others, so I've got a whole room to myself. It's great, actually. You can hear the sea. The food's fine. I'm not that hungry, but it's fine. Tomorrow we're doing canoes in pairs. I don't mind watching. Anyway, I just wanted to ask if you know when the bus home leaves. Not that I'm counting. It's Friday, isn't it? Three days. That's nothing. Say hello to the dog. Is he sleeping on my bed? He can, if he wants to."),
      ] },

      { navn: "Stress, rhythm and tone", ferd: ["e10-uttale"], km: "KM13388", antall: [0, 1, 0, 0, 0], inn: [
        "During the coffee break, Hodan closed the window of the booth and gave Live a sentence. It had six words.",
        Les("One sentence, six meanings", "", `
          “Say this,” said Hodan. “*I didn't say she took it.*”

          “I didn't say she took it,” said Live.

          “Flat. Now say it so that somebody else said it.”

          Live thought. “*I* didn't say she took it.”

          “Good. Now you only hinted.”

          “I didn't *say* she took it.”

          “It was her brother.”

          “I didn't say *she* took it.”

          “She borrowed it.”

          “I didn't say she *took* it.”

          “She took something else.”

          “I didn't say she took *it*. This is like playing the piano with one finger.”

          “And you haven't changed a single word,” said Hodan. “If somebody types that sentence, they get six words. If you *hear* it, you get an accusation, an excuse or a whole family. That's why they still need us.”

          Live said it a few more times, quietly. There was one left.

          “I *didn't* say she took it.”

          “And who says that?” asked Hodan.

          “Somebody who's been asked twice,” said Live, and then she looked out at the moose.
        `, "hint = antyde; borrow = låne; accusation = anklage; excuse = unnskyldning; flat = uten trykk, flatt"),
        { f: melodi([[[["I", .5], ["didn’t", .45], ["say", .45], ["SHE", 1, 1], ["took", .3], ["it.", .05]], "somebody else took it"], [[["I", .5], ["didn’t", .45], ["SAY", 1, 1], ["she", .3], ["took", .2], ["it.", .05]], "I only hinted"], [["I", 1, 1], ["didn’t", .45], ["say", .4], ["she", .3], ["took", .2], ["it.", .05]].map(x => x)].map(x => x.length === 2 ? x : [x, "it was someone else who said it"])), t: "The voice climbs to the word that carries the meaning, and falls after it." },
        "Try them aloud. The stressed word is **longer, louder and higher** than the others. In Norwegian we can move words around to show what is important. English often leaves the words where they are and moves the stress instead.\n\n### The rhythm\n\nNorwegian gives every syllable a little time. English squeezes. The words with meaning (nouns, main verbs, adjectives) are strong and come almost like a beat, and the small words between them are pressed together: *to* becomes /tø/, *of* becomes /øv/, *and* becomes /øn/.",
        { f: rytme([[["the", 0], ["CAPtain", 1], ["of the", 0], ["SHIP", 1], ["was", 0], ["LATE", 1]], [["the", 0], ["CAPtain", 1], ["of", 0], ["all of the", 0], ["SHIPS", 1], ["LATE", 1]]]), t: "Clap on the big dots. The second line has more words, but it takes about the same time." },
        "### Up or down?\n\nThe voice goes **up** in questions you can answer with yes or no, and in the middle of a list. It goes **down** in statements and in questions with *who, what, where, when, why, how*. If a statement goes up at the end, it can sound as if you're asking for permission. (Many young speakers, and many Australians, do it all the time without meaning that.)",
        { f: melodi([[[["Are", .2], ["you", .2], ["READY?", 1, 1]], "up: yes or no?"], [[["Where", .8], ["do", .5], ["you", .45], ["LIVE?", .1, 1]], "down: wh- question"], [[["Yes.", .1, 1]], "down: I mean it"], [[["Yes?", 1, 1]], "up: go on, I'm listening"]]) },
        "### Long words\n\nThe ending tells you where to press. In front of **-tion, -sion, -ic, -ical, -ity** and **-ial**, the stress nearly always falls on the syllable just before.",
        { f: trykk([[["ap", 0], ["o", 0], ["LOG", 1], ["ic", 0]], [["in", 0], ["for", 0], ["MA", 1], ["tion", 0]], [["pos", 0], ["si", 0], ["BIL", 1], ["i", 0], ["ty", 0]], [["e", 0], ["CON", 1], ["o", 0], ["my", 0]], [["ec", 0], ["o", 0], ["NOM", 1], ["ic", 0]], [["re", 0], ["spon", 0], ["si", 0], ["BIL", 1], ["i", 0], ["ty", 0]]]), t: "Same family, different beat: e-CON-o-my, but ec-o-NOM-ic." },
        "### The a in Cardiff\n\nIn London, the long *a* in *park* is made far back in the mouth: /paak/. In Cardiff it comes out through the front, close to the Norwegian *æ* in *lære*. People there tease each other with one phrase: *Cardiff Arms Park*, the name of an old rugby ground. Say it first as in London and then with æ in all three words. That was Idris.",
        Feil("the /vind/ in the /villows/ … and I sink so too", "the **w**ind in the **w**illows … and I **th**ink so too\n\n*W*: round lips, as if you were going to whistle, and no teeth. *V*: teeth on the lip. *Th*: the tip of the tongue between the teeth. *I sink so* means that you're going under water."),
        Regel("Stress = longer, louder, higher. Move it, and you move the meaning.\n\nBig words strong, small words squeezed.\n\nUp: yes/no questions. Down: statements and wh- questions. Stress right before **-tion, -ic, -ity**."),
        Gjor("Choose five lines from a text in this chapter. Underline the strongest word in every sentence, draw an arrow up or down at the end, and put a line where you want to breathe. Read it aloud, record it, and listen to it once. Change *one* thing. Record it again.")
      ], oppg: [
        O(1, "Which syllable is strong? Write it in capital letters.\n\na) information b) economic c) ability d) photographic e) decision", "a) in-for-MA-tion b) ec-o-NOM-ic c) a-BIL-i-ty d) pho-to-GRAPH-ic e) de-CI-sion"),
        O(2, "Up or down at the end? Read the sentences aloud and draw an arrow.\n\na) Is this seat free? b) What time is it? c) I'm from Ternvær. d) Have you ever been to Wales? e) Why didn't you ask?", "a) up b) down c) down d) up e) down"),
        O(3, "*We never said he was the captain.* Which word must be stressed if you want to say …\n\na) … that somebody else said it? b) … that he was the mate? c) … that it was his brother? d) … that we only thought it?", "a) *We* never said … b) … he was the *captain* c) … *he* was the captain d) We never *said* …"),
        O(3, "Say these two aloud the Cardiff way, with a long, bright a at the front of your mouth: *Park the car in Cardiff Arms Park. · Ah, hardy.* Compare with the London way. What happens to the sound?", "The *a* moves forward and gets brighter. It comes close to the Norwegian *æ*. If you think you can hear something else in it too, write it down and keep it to yourself for now."),
        O(4, "The word *yes* can mean many things. Say it so that it means: a) I agree b) I don't quite believe you c) at last! d) what do you want? Describe what your voice does each time.".replace("means: a) ", "means the following.\n\na) ").replace(" d) what do you want? Describe", " d) what do you want?\n\nDescribe"), "For example: a) short, falling b) long, first down and then up c) loud and high, falling a long way d) short and rising"),
        W(5, "Write a dialogue of eight to ten lines where the misunderstanding is caused by *stress*, not by the words. Mark the stressed words in capital letters, and act it out.", "“Did YOU eat the last bun?” · “No.” · “So who did?” · “I didn't say anybody ate it.” · “You said YOU didn't.” · “You asked if I did.” · “So it's gone.” · “I didn't say it was GONE.” · “Where is it, then?” · “In the dog. But I didn't EAT it. I SAT on it, and after that he was the only one who wanted it.”")
      ] },

      { navn: "Debate and discuss", ferd: ["e10-diskusjon"], km: "KM13373 KM13372", antall: [0, 1, 0, 1, 0], inn: [
        "After the break, Geir wrote one question on the board. The booth was full of moose and silence. Then it all began at once.",
        Les("Should the plaque say sorry?", "From the recording, Wednesday 11 August", `
          **Geir:** One minute each. I have a football whistle, and I'm not afraid to use it.

          **Sahra:** Yes, it should. If you step on somebody's foot, you say sorry. You don't say “it is regretted that a foot was present”.

          **Philippa:** That's a fair point, and it made me laugh. But a foot is something you did yourself. I wasn't born in 1916. My mother wasn't born in 1916. What would my “sorry” be worth?

          **Sahra:** I agree up to a point. You didn't do it. But your company did, and the company is still here. It still uses the date it was founded in its adverts. If you can be proud of 1884, you can be sorry for 1921.

          **Saleh:** May I come in here? I see it differently. I've been sorried at all my life. When people say sorry, they look at me and wait, and then *I* have to make *them* feel better. I haven't come all this way to hear that somebody feels bad.

          **Idris:** So what *have* you come for?

          **Saleh:** I'll tell you when I see it.

          **Woman in the third row** *(interpreted)*: I live here. If the stone says that we refused, my grandchildren will walk past it every day on their way to school. If it's true, let it stand. But is it? How do we know?

          **Geir:** That's a good question. Idris, could you …

          **Idris:** It's in the notebook.

          **Woman:** One line. I have written worse things about my own sister.

          **Geir:** *(whistle)* Let me see if I can sum up. We agree that something is missing on the old stone. We disagree about whether we need an apology, and about whether we know enough to make one. And we've used all the coffee. Is that fair?

          **Sahra:** Almost. We don't disagree about the coffee.
        `, "fair point = godt poeng; found = grunnlegge, stifte; advert = reklame; proud = stolt; apology = unnskyldning; whistle = fløyte; sum up = oppsummere; up to a point = til en viss grad; be sorried at = Salehs eget ord: bli møtt med «sorry»"),
        Spm(["Sahra and Philippa both use a comparison. What are they, and which one do you find stronger?", "Sahra: You say sorry if you step on somebody's foot. Philippa: A foot is something you have done yourself. For example: Sahra's is stronger in the end, because she answers the objection: A company that is proud of its history must own all of it."], ["What question does the woman in the third row ask, and why does it matter to Live?", "How do we know that it's true? All they have is one line in the notebook, and Live is the only one who has read it."], ["What makes Geir a good chair? Find two things.", "For example: He gives everybody the same time, he picks up a question and passes it on, and he sums up what they agree and disagree about."]),
        "A discussion isn't a fight. The aim is that everybody knows a little more afterwards than they did before. In the text, the best lines don't begin with *No*. They pick up what the other person has just said, and *then* they turn.",
        { f: kjede([["1 Take it", "“That's a fair point.”", GRAN], ["2 Turn", "“But …”", GULL], ["3 Give", "a reason or an example", BLAA], ["4 Pass it on", "“What do you think?”", FAG]], { h: 160 }), t: "Four steps. If you leave out the first, people stop listening. If you leave out the last, they never get in." },
        { tab: [["You want to …", "You can say"], ["agree", "I couldn't agree more. · That's exactly my point."], ["agree a little", "I agree up to a point. · That may be true, but …"], ["disagree politely", "I see it differently. · I'm not sure I agree."], ["get into the conversation", "May I come in here? · Could I just add something?"], ["ask for more", "Could you give an example? · What do you mean by “fair”?"], ["win some time", "That's a good question. Let me think."], ["bring somebody in", "You've been quiet. What do you think?"]] },
        "### Don't knock over your own claim\n\nIf you say *always, never, everybody* or *nobody*, a single exception is enough to knock your argument over. Compare *Teenagers never read* with *Many teenagers read less than they used to*. The second one is harder to attack, and it is also closer to the truth.\n\n### If you lead the discussion\n\nThe chair doesn't have to know the most. A good chair keeps an eye on the clock, asks short questions, lets everybody in and sums up. *To sum up, we agree that …, but we still disagree about …* That sentence is worth more than another opinion.",
        Feil("I am agree with you. You are wrong! Everybody knows that.", "I **agree** with you. **I see it differently.** **Many people believe** that.\n\n*Agree* is a verb in English: I agree, she agrees, do you agree? And *Everybody knows that* isn't an argument. It's a way of telling somebody to be quiet."),
        Note("In Britain, people often soften a disagreement so much that foreigners don't notice it. *With respect*, *I hear what you say* and *That's certainly one way of looking at it* usually mean *no*. Norwegians tend to go straight to the point, and may sound harder than they feel. A small *I'm afraid* or *perhaps* helps: ***I'm afraid** I don't agree.*"),
        Regel("Take it, turn it, give a reason, pass it on.\n\n*I agree* (never *I am agree*). *I see it differently.*\n\n*Some, many, often* are safer than *all, everybody, always*."),
        To("**A fishbowl.** Four people sit in the middle and discuss: *Should schools teach every pupil a third language?* One of them is the chair. The others stand around and listen. Each of them looks for one thing: somebody who builds on another person's point, somebody who brings a quiet person in, or a claim that is too big. After seven minutes, the listeners report. Then you swap.")
      ], oppg: [
        Sorter(1, "Sort the phrases.", { "<agree>": ["<I couldn't agree more.>", "<Exactly!>"], "<disagree>": ["<I see it differently.>", "<I'm afraid I can't agree.>"], "<ask>": ["<Could you give an example?>", "<What do you mean by that?>"] }),
        O(2, "Make these claims more careful, so that one exception can't knock them over.\n\na) Nobody reads newspapers any more. b) Norwegians are always on skis. c) Computer games make you violent. d) Everybody loves summer.", "For example: a) Fewer people read newspapers than before. b) Many Norwegians like skiing. c) Some people worry that computer games can make players more aggressive, but the research is divided. d) Most people seem to like summer."),
        O(3, "Answer politely. Use *take it, turn it, give a reason*.\n\na) “School should start at ten. Teenagers need sleep.” b) “We should stop learning about old wars. They're over.” c) “Football is just a waste of money.”", "For example: a) That's a fair point, and many of us are tired. But if school starts later, it also ends later, and then there's less time for sport and jobs. b) I see what you mean. They are over, but the borders and the families they changed are still here. c) I agree that the top clubs spend far too much. On the other hand, my little brother's team costs almost nothing, and it keeps forty children busy."),
        O(4, "Write what the chair could say.\n\na) Two people are talking at the same time. b) Somebody has been talking for five minutes. c) One person hasn't said a word. d) The group has moved far away from the topic. e) Time is up.", "For example: a) One at a time, please. Sahra, you were first. b) Thank you, that's very clear. Let's hear what the others think. c) Idris, you've been quiet. What do you think? d) That's interesting, but let's go back to the question. e) We have to stop there. To sum up, we agree that …"),
        W(5, "Continue the debate in the hall. Write ten to twelve lines for at least three speakers, one of whom changes their mind on the way. Show *why* they do it.", "**Idris:** I still think we have to say sorry. Otherwise it's just a list of facts. · **Philippa:** May I ask you something? If the plaque said sorry and nothing else, would your grandad be pleased? · **Idris:** Yes. No. I don't know. · **Woman:** What does he ask about, when he talks about it? · **Idris:** He never talks about the wall. He asks what the others were called. · **Saleh:** There you are, then. · **Idris:** But it isn't one *or* the other. · **Saleh:** No. But it's only twenty-five words, son. · **Idris:** So if we had to choose, I'd … Hang on. I'd choose what he asks about. · **Geir:** Can I write that down? · **Idris:** Yes. But put a question mark after it.")
      ] },

      { navn: "What gets lost", ferd: [], km: "KM13376 KM13380 KM13371", inn: [
        "Idris wanted an article for his magazine. He got twenty minutes with Hodan and a cup of something from her thermos.",
        Les("The woman in the box", "Interview by Idris Hassan", `
          **What's the difference between a translator and an interpreter?**
          A translator works with writing and has time to regret things. An interpreter works with speech and hasn't.

          **How did you begin?**
          I came to Norway from Mogadishu when I was fifteen. I learned the language faster than my parents, so I went with them everywhere: to the doctor, to the bank, to meetings with my own teachers. One day I had to tell my mother what was wrong with my father. A child should never have to do that. That's why I became a professional: so that somebody else's daughter could stay at school.

          **Is it true that you say “I” when it isn't you?**
          Yes. If a man says “I killed him,” I say “I killed him.” The first time is strange.

          **When was this way of working invented?**
          People have always interpreted. But the way we do it here, speaking and listening at the same time with headphones, became famous at the trials in Nuremberg in 1945 and 1946. There were four languages, and there were lamps on the speakers' desk. Yellow meant *slow down*. Red meant *stop and say it again*. I would like to have a red one at home.

          **What's the hardest thing to interpret?**
          Politeness. There's a story from the Korean War, in 1951. A British officer was asked how things were going, and he said that it was “a bit sticky”. He meant that they were almost surrounded. The American general is said to have thought that it was uncomfortable, but under control. They spoke the same language, and that was the problem. Nobody asked for an interpreter.

          **Have you ever made a mistake?**
          *(She poured some more from the thermos.)* Next question.
        `, "regret = angre på; trial = rettssak; surrounded = omringet; uncomfortable = ubehagelig; professional = yrkesutøver, profesjonell; politeness = høflighet; pour = helle; speech = tale"),
        "No two languages divide the world in the same way. That's why translation isn't about replacing words. It's about finding out what a sentence *does*, and then doing the same thing with other tools.",
        { f: felt([["No twin", "*døgn* · *fortnight* · *cwtch*. Use several words.".replace(/\*/g, ""), BLAA], ["Half a twin", "“ansvarlig”: responsible for, or in charge of?", GRAN], ["False friend", "“eventuelt” isn't eventually", RUST], ["Different manners", "“Kan jeg få …” sounds rude without please", FAG]], { kol: 2, h: 122 }), t: "Four kinds of trouble with a single word." },
        "### Four traps between Norwegian and English\n\nThe next four are harder to spot, because every single word is easy.",
        { tab: [["Trap", "Norwegian", "English"], ["The verb that isn't there", "Hun vil **hjem**. Jeg må **på do**.", "She wants **to go** home. I need **to go** to the toilet."], ["Who is «de»?", "«De sa nei.»", "**They** said no. But who are *they*?"], ["Little words with a lot of feeling", "Du er **jo** her. Kom **da**!", "But you're here, **aren't you**? **Come on!**"], ["The polite question", "Kan du flytte deg?", "**Would you mind** moving a little?"]], t: "Norwegian can drop the verb after *vil, må, skal* and *kan*. English can't." },
        "A good translator is suspicious of easy sentences. If it takes less than a second, look again. And when something isn't clear in the original, you have two honest choices: Ask, or say that it isn't clear.\n\n### What about the machine?\n\nDigital translation is quick, and for a menu, a timetable or a message from a hotel it's often excellent. But a machine builds the *most likely* sentence. It doesn't know who's speaking, who's listening or what's at stake, and it very rarely tells you that it was guessing. So use it like a clever classmate who never admits a doubt.",
        { f: ark("How to check a translation", [["1", "**Translate it back.** Has anything changed on the way?"], ["2", "**Give it the whole paragraph**, not a single word. Context decides."], ["3", "**Look up the key words** in an English–English dictionary. Read the example sentences."], ["4", "**Search for the phrase** in quotation marks. Do English speakers use it?"], ["5", "**Never paste in** private messages, names or other people's secrets."]], { min: 1.4 }), t: "Good for homework and good for your own texts. On a test, use only what your teacher allows." },
        Eks("A machine has translated «Hun er flink, da.» as *She is good, then.* What went wrong, and what should it be?", ["Find out what the sentence does. It's said in defence of somebody: *You may complain about her, but she's good at it.*", "«Flink» is wider than *good*. Good at what? Kind? Clever? In English we usually have to choose: *good at it*.", "The little «da» isn't about time. It means *you have to give her that*.", "A better translation: ***She is good at it, though.*** The stress on *is* does half the job of «da»."]),
        Regel("Translate what the sentence *does*, not its words.\n\nAsk: Who is speaking? Who are *they*? Is there a verb missing?\n\nA machine gives you the most likely sentence. You have to check whether it's the right one.", {})
      ], oppg: [
        O(1, "Say it in English. Remember the verb that isn't there.\n\na) Jeg vil ut. b) Hun må til legen. c) Vi skal på kino. d) Han kan godt fransk.", "a) I want to go out. b) She has to go to the doctor. c) We're going to the cinema. d) He speaks French well. / He knows French well."),
        O(2, "False friends and half twins. Choose the right word.\n\na) Eventuelt kan vi ta toget. = (Eventually / Alternatively,) we can take the train. b) Han er ansvarlig for ulykken. = He is (in charge of / responsible for) the accident. c) Den aktuelle siden = the (actual / relevant) page d) Hun er sympatisk. = She is (sympathetic / likeable).", "a) Alternatively b) responsible for c) relevant d) likeable. (*Sympathetic* means that she shows that she understands how you feel.)"),
        O(3, "Translate into natural English. Think about what the sentences *do*.\n\na) «Kan du ikke bare sette deg?» (to a friend at a party) b) «Takk for sist!» c) «Uff da.» (somebody has dropped an ice cream) d) «Du har vel ikke en penn?»", "For example: a) Come and sit down, won't you? b) It was nice to see you the other day. (There is no fixed phrase, so many people would simply say *Good to see you again!*) c) Oh dear. / Oh no! d) You haven't got a pen, have you?"),
        O(4, "Here is a machine translation of a note from a holiday cottage. The Norwegian text said: *Husk å skru av varmtvannet. Nøkkelen kan legges under matta. Dere må gjerne låne båten, men da må dere bruke vest. Ha det fint!*\n\n“Remember to screw off the hot water. The key can be laid under the mat. You must gladly borrow the boat, but then you must use a vest. Have it nice!”\n\nCorrect it, and explain the most dangerous mistake.", "Please remember to **turn off** the hot water. **You can leave the key** under the mat. **You're welcome to** borrow the boat, but then you must **wear a life jacket**. **Enjoy your stay!** · The most dangerous mistake is *vest*: In British English that's something you wear under your shirt. The guests might go out in the boat without a life jacket."),
        O(4, "Hodan doesn't answer Idris's last question. What do you think she's telling him, and why has he written down that she poured something from the thermos?", "The silence and the thermos are an answer: She has made a mistake, and it still matters to her. By writing down what she *does*, Idris lets the reader see it. He follows rule three: Silence is also something they said."),
        W(5, "Choose a word or an expression that only works in Norwegian, or in another language you know: *kos, dugnad, harry, påskekrim, utepils …* Explain it to an English-speaking reader in 100–130 words. Don't just translate it. Show what it does.", "There is a Norwegian word that can empty a sofa. The word is *dugnad*. It means that a group of people meet to do something useful together without being paid, such as painting a hall or raking leaves. That's what the dictionary says. It doesn't say that somebody will write down who came. *Volunteering* isn't quite right, because a volunteer can stay at home without feeling anything. *Duty* isn't right either, because there are waffles. A dugnad is somewhere between a party and a punishment. You complain about it for a week, you turn up in your oldest trousers, and three hours later you know the name of the woman on the second floor. I've never heard anybody look forward to one, or regret one afterwards.")
      ] },

      { navn: "In the hall: The gate", ferd: [], km: "KM13373 KM13378", inn: [
        Del("The gate", "Wednesday 11 August 2027, the booth", "Evening", `
          At six, the last headset had been put back in its box. Forty people had disagreed politely all afternoon, and they had all done it twice, once in each language. Live's throat felt like sandpaper.

          “You were good,” said Hodan. “Once you even waited.”

          They were alone in the booth. The lamp was green. Somebody had opened the door to the harbour, and you could hear the sea working on the stones.

          “Idris asked you if you'd ever made a mistake,” said Live.

          Hodan screwed the lid off the thermos and found that it was empty. She screwed it on again.

          “It was in 1999,” she said. “I was twenty-three, and I was quick. I was so quick that they asked for me. It was an interview with a boy who had come alone. They asked him about his brother. He used a word that can mean *left*, and I said *left*. *My brother left.* They wrote it down.” She turned the thermos round in her hands. “It can also mean that he was gone. That he wasn't anywhere any more. I heard it. I heard it while I was saying the other thing.”

          “What did you do?”

          “I went on. There was another sentence coming. There always is.”

          “But nobody noticed?”

          “No. That's the terrible thing about our job, Live. If you do it well, nobody notices. If you do it badly, nobody notices either. Only you.” She stood up. “It took me two weeks to go back and say it. It cost me one very bad afternoon. It would have cost *him* a brother.”

          Outside it was still light, as it is up there in August, a kind of light that doesn't quite know whether to stay. Live didn't go straight home. She went up past the church and past the stone, down the road on the other side, and stopped at a yellow house with a blue gate. *Berntsen*, it said on the letter box.

          There was a lamp on in the kitchen. She could see a shoulder, a coffee cup and a tea towel.

          She could knock. She could say it was about a word. She practised it in both languages. She stood there so long that the cat, which had come down to look at her, lost interest and went back up the steps.

          Then the lamp in the kitchen went out, and she walked home.
        `, "throat = hals; sandpaper = sandpapir; lid = lokk; screw off = skru av; gate = port, grind; knock = banke på; letter box = postkasse; lose interest = miste interessen"),
        { f: samtale([["Asked", "“My brother?”"], ["Said", "a word that can mean two things"], ["Interpreted", "“He left.”"], ["Not said", "“There is another meaning. May I ask him?”"]], { b: 6.6 }), t: "The line that is missing takes four seconds to say." },
        Spm(["“It would have cost *him* a brother.” Explain what Hodan means.", "If she hadn't corrected it, the people in charge would have believed that the brother was alive somewhere. The boy's story, and what had happened to his brother, would have been lost."], ["Why does Hodan tell Live this story?", "She suspects that Live isn't sure about her line. She doesn't accuse her. She shows that she has been in the same place herself, and that it's possible to go back."], ["Find a sentence that shows how much time passes at the gate, without a clock.", "“She stood there so long that the cat … lost interest and went back up the steps.”"], ["Live doesn't knock. Is that cowardly or human? Give a reason from the text.", "For example: Both. She has practised what to say, so she really wants to do it. But she waits for the right moment until it's gone, and that is also a way of choosing."]),
        "### Test yourself\n\nThis time you'll need your voice as well as your pen."
      ], oppg: [
        O(1, "Say it in English.\n\na) Jeg er enig. b) Jeg ser det annerledes. c) Hun skulle egentlig være her. d) Kan du gjenta det? e) Vil du ha mer suppe?", "a) I agree. b) I see it differently. c) She was supposed to be here. d) Could you say that again, please? e) Would you like some more soup?"),
        O(2, "Where is the stress? Say the words aloud, then write the strong syllable in capital letters.\n\na) apology b) apologetic c) responsibility d) politely e) discussion", "a) a-POL-o-gy b) a-pol-o-GET-ic c) re-spon-si-BIL-i-ty d) po-LITE-ly e) dis-CUS-sion"),
        O(3, "“Oh, that's a *brave* idea.” Say it so that it means a) I admire you b) this is going to end badly. Then write one more sentence for each that makes the meaning clear.".replace("means a) ", "means the following.\n\na) ").replace("badly. Then", "badly.\n\nThen"), "For example: a) Warm voice, high and falling. “I wish I had thought of it myself.” b) *Brave* is long and slow, and the voice goes down and up. “Have you told your mother?”"),
        O(4, "Compare Draft 3 with the first two. Which words protect the company? Rewrite it so that it is still polite, but has a *we* in it. At most twenty-five words.", "*It is regretted* hides who is sorry. *Crew members* makes them anonymous. *Not commemorated in a manner* is a soft way of saying *forgotten*, and *appropriate today* suggests that it was all right at the time. For example: In 1921 we put up a stone and counted eleven men instead of naming them. We are sorry. (18 words)"),
        W(5, "Prepare a talk of two minutes about a time when somebody misunderstood you. Write only keywords. Mark where you'll pause, which word is the strongest, and where your voice should go up. Give the talk without a script, and be ready for two follow-up questions.", "**Keywords:** new school · “I'm Danish” (pause) · they heard “I'm dying” · very kind for a week · cake · **strongest word:** *a WEEK* · voice up: “And do you know what the worst thing was?” · ending: I never told them. · **Possible follow-up questions:** Why didn't you say anything? What did they say when they found out?")
      ] }
    ],
    sam: [
      "**Listening:** main idea, detail or attitude? *Supposed to* didn't happen, *turns out* surprised me.",
      "**Stress:** longer, louder, higher. Move it, and the meaning moves.",
      "**Tone:** up in yes/no questions, down in statements and wh- questions. Stress just before *-tion, -ic, -ity*.",
      "**Discussion:** take it, turn it, give a reason, pass it on. *I agree*, never *I am agree*. Avoid *always* and *everybody*.",
      "**Translation:** translate what the sentence does. Watch out for the missing verb after *vil, må, skal*, and ask who *they* are.",
      "**Digital tools** give you the most likely sentence. Check it by translating back and by looking up the key words."
    ], samf: sluttside(["Say “I didn't say he was old” so that it means that you only hinted.", "What can “I'm not saying it's expensive, but …” mean?", "Disagree politely with this: “Nobody needs to learn French.”", "Explain the difference between a translator and an interpreter.", "Why is “Hun vil hjem” harder to translate than it looks?", "What did Hodan do two weeks after her mistake?"], ["From one language to another", kjede([["1 Listen", "to the whole sentence", BLAA], ["2 Let go", "of the words", GRAA], ["3 Say", "what it does", FAG], ["4 Check", "Ask if you aren't sure.", GRAN]], { h: 150 })], ["Where is the beat? Say them aloud.", trykk([[["PHO", 1], ["to", 0], ["graph", 0]], [["pho", 0], ["TOG", 1], ["ra", 0], ["pher", 0]], [["pho", 0], ["to", 0], ["GRAPH", 1], ["ic", 0]], [["DEM", 1], ["o", 0], ["crat", 0]], [["de", 0], ["MOC", 1], ["ra", 0], ["cy", 0]], [["dem", 0], ["o", 0], ["CRAT", 1], ["ic", 0]]])])
  }]);
}];
