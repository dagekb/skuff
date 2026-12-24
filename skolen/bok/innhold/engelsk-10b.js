/* Engelsk 10, kapittel 1: Draft One */
BOKER["engelsk-10"].mer = [...(BOKER["engelsk-10"].mer || []), () => {
  const { FAG, NATT, GRAA, GULL, GRAN, BLAA, RUST, LILLA, HVIT, r, tx, s, c, fig, brekk, linjer, BUNN, scene, utkast, stein, skilt, kjede, felt, spalter, soyler, setning, skala, hefte, Les, Del, Spm, ark, merket, hoyt, sluttside, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-10"].verktoy();
  // En kurve som går opp og ned, med navn på hver del
  const kurve = () => fig(900, 300, r(0, 0, 900, 300, BUNN) + s("M60 30V240H860", GRAA, 3) + s("M70 210L190 196L310 180", BLAA, 6) + s("M310 180L400 60", FAG, 6) + s("M400 60H560", GRAN, 6) + s("M560 60L640 184", RUST, 6) + s("M640 184L850 214", LILLA, 6) + [[190, 232, "rise gradually", BLAA], [292, 104, "rise sharply", FAG], [480, 42, "remain stable", GRAN], [696, 104, "fall sharply", RUST], [762, 168, "decline gradually", LILLA]].map(([x, y, t, f]) => tx(x, y, t, { s: 23, f, v: 750 })).join("") + tx(460, 278, "time", { s: 20, f: GRAA, v: 600 }), "En kurve som først stiger litt, så bratt, er stabil, faller bratt og til slutt synker litt: rise gradually, rise sharply, remain stable, fall sharply, decline gradually.");
  const familie = l => fig(900, l.length * 62 + 60, r(0, 0, 900, l.length * 62 + 60, BUNN) + ["verb", "noun", "adjective", "adverb"].map((t, i) => r(12 + i * 220, 10, 212, 38, [BLAA, FAG, GRAN, LILLA][i], 4) + tx(118 + i * 220, 37, t, { s: 22, f: HVIT })).join("") + l.map((o, j) => o.map((w, i) => r(12 + i * 220, 56 + j * 62, 212, 54, HVIT, 4) + tx(118 + i * 220, 91 + j * 62, w, { s: 24, v: 550 })).join("")).join(""), "Ordfamilier: " + l.map(o => o.join(", ")).join(". "));
  return ut([{
    navn: "Draft One", f: scene(1),
    laer: ["Talk about war, migration, trade and inequality with precise words", "Understand exactly what a task is asking you to do", "Turn one word into a whole word family", "Use idioms and proverbs, and know when to leave them at home", "Notice what a choice of words gives away"],
    inn: [
      "This book follows one text. It can't be longer than twenty-five words, and it takes six people six days to write it.\n\nAll of them are good at languages. That is part of the problem.",
      Del("Live Interpreter", "Monday 9 August 2027, Ternvær", "Morning", `
        The badge said LIVE INTERPRETER.

        “Is that your name,” said the old man from South Shields, “or a warning?”

        “It's my name,” said Live. “You say it *Lee-veh*.”

        “Lee-veh.” He tried it on like a hat. “I'm Saleh. Say it any way you like, pet. Everybody does.”

        The morning ferry had brought four guests, one coffee machine and no interpreter. The interpreter was real and had thirty years of experience, but she was also in Tromsø, where she had missed the boat. So Geir Moen, who was head of culture for the council and had planned every single thing except that, had looked round the quay and found Live.

        “You have English at school?”

        “Yes.”

        “You are fluent?”

        “Yes,” said Live. She was fifteen. She had top marks, and nobody had ever asked her anything in English without already knowing the answer.

        There are a hundred and forty people on Ternvær, one shop and one road. Live wasn't one of them. She was from Lillestrøm, and she was only here for the summer, helping her uncle Ørjan, who cut gravestones and engraved football cups. “Same job,” he used to say. “Names and dates.”

        In the village hall, Geir stood up and spread his arms. He had learned his speech by heart, and it was in English from beginning to end, more or less. Nearly a hundred and eleven years ago, he said, a steamer from Cardiff had hit the rocks outside the harbour in a snowstorm. Thirteen men had died. In 1921 the shipping company had sent a stone. He had a picture of it.

        “*And 11 others*,” read the boy from Cardiff. His name was Idris Hassan, he was sixteen, and he hadn't said a word on the whole ferry. “Other than who?”

        It was a good question. It was, in fact, what the meeting was for.

        Under the old stone there was going to be a new plaque, and this group had until Saturday to agree on the words. Geir had invited “all the parts”, as he put it. There was Idris, whose great-great-grandfather had been on the ship, and survived. There was Sahra Jama from Berbera, whose great-grandfather's brother had not. There was Saleh Nasser. And there was Philippa Grant from London, who worked for the company that used to be the shipping company. She smiled at everybody as if they were about to be disappointed.

        “How long can the text be?” asked Sahra.

        Everybody turned to the man who was leaning against the back wall with his arms crossed. He was the one who would have to cut it.

        “Twenty-five words,” said Ørjan. “Names are words. Numbers are words. A comma is free.”

        “And if we need more?”

        “Then you haven't finished thinking.”

        Geir already had a draft. He had even printed it.
      `, "interpreter = tolk; fluent = flytende; council = kommune; quay = kai; engrave = gravere; steamer = dampskip; plaque = minneplate; survive = overleve; lean = lene seg; draft = utkast; head of culture = kultursjef; shipping company = rederi"),
      { f: utkast(1, "Monday 9 August", "In memory of the tragic accident, where 11 sailors lost their lives, and the brave villagers who helped them.", { av: "Written by Geir" }), t: "Draft 1. Every square is a word. There are twenty-five of them." },
      { f: stein({ maks: 400 }), t: "The stone from 1921." },
      { f: skilt([["LIVE", "INTERPRETER", FAG], ["IDRIS HASSAN", "Cardiff", BLAA], ["SAHRA JAMA", "Berbera", LILLA], ["SALEH NASSER", "South Shields", RUST], ["PHILIPPA GRANT", "London", GRAA], ["GEIR MOEN", "Ternvær", GRAN]], { kol: 3 }), t: "The badges. The council made them." },
      Spm(["Why does Saleh ask whether Live's name is a warning?", "“Live” is also an English word. It is pronounced like “five” and means that something is happening right now, as in live music. The badge can be read as “live interpreter” or even as something electric: a live wire can kill you."], ["What is strange about Live's experience of English?", "She has only been asked questions by people who already knew the answer, such as teachers. That isn't how questions normally work."], ["“Other than who?” What is Idris criticising?", "The stone names two men and counts the rest. “Others” only makes sense if you think of the two officers as the important ones."], ["Draft 1 has nineteen words. Which facts are missing?", "For example: which year it was, what the ship was called, where the sailors came from, and what their names were."])
    ],
    del: [
      { navn: "The state of the world", ferd: ["e10-globalt"], km: "KM13372 KM13373", antall: [1, 1, 1, 0, 0], inn: [
        "Idris writes for his school magazine. This is the piece that made Geir invite him.",
        Les("The people who bring your shoes", "By Idris Hassan, for a school magazine in Cardiff", `
          Look at your feet. Unless you made your shoes yourself, they have probably been to sea. More than 80 per cent of the goods that are traded between countries travel by ship, measured by volume (UNCTAD, 2025). Your phone, your bananas and the chair you're sitting on have seen more of the world than you have.

          They didn't travel alone. About 2.6 million people work on the world's merchant ships, and more than half of them come from only five countries: the Philippines, India, China, Russia and Indonesia (BIMCO/ICS, 2026). You will hardly ever meet one. The big ports have moved out of the city centres, and a ship that once stayed for a week now leaves after a day.

          “People think there's nobody on board,” says Arnel, who is an engineer on a container ship and works seven months at a time. “They think the ship just comes.” He pays for his sister's education. He has been away for four of his daughter's seven birthdays.

          Shipping shows us what global inequality looks like. A ship can be owned in one country, registered in another and crewed from four more. If the wages stop coming, or if a crew is left behind in a foreign port, who takes responsibility? Everybody points at somebody else.

          The sea also carries people who haven't got a ticket. At the end of 2025, 117.8 million people were displaced by war, violence and persecution, according to UNHCR. Most of them never leave their own country. Some of them cross the sea in boats that weren't built for it, and when a boat like that is in trouble, a merchant crew is often the first to see it. They have a duty to help, whoever it is.

          Then there is the climate. It is far cleaner to send a box by ship than by plane, but there are a great many boxes. Together, the ships cause around three per cent of the world's greenhouse gas emissions.

          My great-great-grandfather shovelled coal on a steamer from Cardiff in 1916. That's why I started reading about this. What surprised me wasn't how much has changed. It was that people were asking the same question then: Who are they all, and why don't we know their names?
        `, "goods = varer; trade = handel, handle; merchant ship = handelsskip; hardly ever = nesten aldri; inequality = ulikhet; wages = lønn; displaced = drevet på flukt; persecution = forfølgelse; duty = plikt; greenhouse gas = klimagass; emissions = utslipp; shovel = måke, skuffe"),
        Spm(["What does Arnel mean by “the ship just comes”?", "People think about the goods, not about the people who bring them. They imagine that the ship arrives by itself."], ["Find an example of inequality in the text.", "For example: Arnel has to be away from his family for seven months at a time to pay for his sister's education. · The owners, the flag and the crew belong to different countries, so nobody has to take responsibility for the workers."], ["Why does Idris begin with shoes?", "Shoes are close to the reader. He goes from something small that everybody knows to something big that few people have thought about."]),
        "### Six words that are not the same\n\nIn the news, these words are often thrown around as if they meant the same thing. They don't, and the difference can decide what happens to somebody.",
        { tab: [["Word", "Who is it?"], ["a refugee", "has fled from war or persecution, and has a right to protection"], ["an asylum seeker", "has asked for protection and is waiting for an answer"], ["a displaced person", "has had to leave home, but may still be in the same country"], ["a migrant", "moves from one place to another, often to work or study"], ["an immigrant", "has moved *into* a country in order to live there"], ["an emigrant", "has moved *out of* a country in order to live somewhere else"]], t: "An *immigrant* comes in. An *emigrant* exits. The same person is usually both." },
        "Arnel is a **migrant worker**. The Norwegians who left for America were **emigrants** when they stood on the quay in Bergen and **immigrants** when they stepped ashore in New York. Nobody asked them to choose.\n\n### Words come in teams\n\nThe word you know is only half of it. You also need the words it travels with. Learn the whole phrase, with the little word at the end, because that little word is where Norwegian and English part company.",
        { tab: [["Phrase", "In a sentence"], ["take responsibility **for**", "Somebody must take responsibility **for** the crew."], ["raise awareness **of**", "The film raised awareness **of** child labour."], ["have access **to**", "Millions lack access **to** clean water."], ["be affected **by**", "Small islands are badly affected **by** rising seas."], ["put pressure **on**", "Customers can put pressure **on** big companies."], ["a solution **to**", "There is no quick solution **to** this problem."]] },
        "### Up, down and not at all\n\nWhen you describe how something develops, you need a verb for the direction and an adverb for the speed.",
        { f: kurve(), t: "Up: rise, increase, grow. Down: fall, decrease, decline." },
        "Compare two sentences. *There are more refugees now.* That's true, but how many more, and since when? *The number of displaced people rose sharply from 2018 to 2024, and fell slightly in 2025.* Now we know something.",
        Feil("The nature is in danger, and the society must change.", "**Nature** is in danger, and **society** must change.\n\nWhen you mean nature or society in general, there is no “the”. The same goes for *history*, *life* and *technology*. If you mean one particular society, “the” comes back: *the society the Vikings lived in*."),
        Regel("A refugee has fled. An immigrant has moved in. An emigrant has moved out.\n\ntake responsibility **for** · have access **to** · a solution **to**\n\nrise sharply, fall gradually. Nature and society in general: no “the”."),
        To("**Whose job is it?** A crew is stuck on a rusty ship in a foreign port. They haven't been paid for five months. In groups of four, play the owner, the port, the country where the ship is registered and a member of the crew. Everybody explains why it's somebody else's responsibility. Then stop, and agree on who should do what by Friday.")
      ], oppg: [
        Par(1, "Match each word with its meaning.", [["<a refugee>", "<a person who has fled from war>"], ["<trade>", "<buying and selling goods>"], ["<wages>", "<what you are paid for your work>"], ["<inequality>", "<when some have far more than others>"], ["<a duty>", "<something you must do>"]]),
        O(2, "Put in the missing word: *for, to, of, by, on.*\n\na) Everybody should have access ___ a doctor. b) Who takes responsibility ___ the mistake? c) The village was badly affected ___ the storm. d) We need a solution ___ this problem. e) The campaign raised awareness ___ homelessness.", "a) to b) for c) by d) to e) of"),
        O(3, "Look at the numbers. Write three sentences about how they developed. Use *rise* or *increase*, *fall* or *decline*, and at least one adverb.", "For example: The number of displaced people rose gradually from 2015 to 2018. Then it increased sharply, and by 2024 it had almost doubled. In 2025 it fell slightly, for the first time in ten years.", { f: soyler([["2015", 65.3, "65.3 million"], ["2018", 70.8, "70.8 million"], ["2021", 89.3, "89.3 million"], ["2024", 123.2, "123.2 million"], ["2025", 117.8, "117.8 million"]], { v0: 110, fot: "Displaced people worldwide at the end of the year (UNHCR)" }), bred: true }),
        O(4, "Who is it? Use the exact word from the table, and explain your choice.\n\na) A Syrian family lives in a camp in another part of Syria. b) A dentist from Poland has bought a house in Drammen. c) A boy has told the police at the airport that he can't go home, and he has been given a date for an interview. d) A Dane is packing her last box. Tomorrow she moves to Chile for good.", "a) displaced people: they have had to leave home, but they are still in their own country b) an immigrant: she has moved into Norway to live there. *Migrant* isn't wrong either. c) an asylum seeker: he has asked for protection and is waiting for an answer d) an emigrant, seen from Denmark. When she arrives, she'll be an immigrant in Chile."),
        W(5, "“Everybody points at somebody else.” Choose another global problem where this is true. Explain it in 100–130 words. Who points at whom, and why does it go on?", "Every year, rich countries send ships full of used electronics to countries where it is cheap to take them apart. The people who burn the cables to get at the copper breathe in the smoke. The shop says that the customer threw the phone away. The customer says that the shop stopped repairing it. The recycling company says that it only sold the waste, and the government says that it was legal. Everybody is telling the truth, and that is why it goes on. As long as the responsibility is divided into small enough pieces, nobody feels the weight of it. I believe the producers should carry most of it, since they are the only ones who decide how long a phone lasts.")
      ] },

      { navn: "What exactly are you asking?", ferd: ["e10-eksamen"], km: "KM13372 KM13374", antall: [1, 1, 1, 0, 0], inn: [
        "On Monday afternoon, a man of eighty-four came into the hall with something wrapped in a tea towel. His name was Anton Berntsen, and it was his mother's notebook. Berit had been fourteen when the ship went down. Live translated it out loud, straight from the page, and Idris typed.",
        Les("Berit's notebook", "Translated at sight by Live Nygård", `
          **14 November 1916.** Snow. In the night we heard the ship's whistle, and then we did not hear it. We went out with lanterns.

          We found fourteen. They could not feel their hands. They were black with coal, and when Mother had washed them, most of them were still brown. “So that's who you are,” she said to one of them, and gave him Father's jumper.

          I was sent for, because I have Uncle's English. One of them is called Ali. He has most of the words. I say it to Ali, and Ali says it to the others, and when they answer, it comes back the same way. It is like passing buckets at a fire.

          **16 November.** The sea has given back the captain, the mate and eleven others. We took up the dance floor to make coffins.

          **17 November.** Today they were buried. They did not want them inside the wall. We dug where they showed us. The ground was like iron. Afterwards they stood close together and said something very quietly. It was not singing, and it was not talking.

          **20 November.** They left with the mail boat this morning. I have written down what Ali asked me to write. It is on the last page. He said that it was not much to carry.
        `, "tea towel = kjøkkenhåndkle; at sight = rett fra papiret, uten forberedelse; lantern = lykt; jumper = genser; bucket = bøtte; mate = styrmann; coffin = kiste; bury = begrave; dig (dug) = grave; whistle = fløyte"),
        "You could be asked a hundred different things about this page. Half the job is finding out *which* thing. Look for the verb in the task. It tells you what kind of answer the reader is waiting for.",
        { f: felt([["Describe", "what the village does on 14 November. (What happens?)", BLAA], ["Explain", "why Berit is sent for. (Because …)", GRAN], ["Compare", "Berit's page and the stone from 1921. (Both …, but …)", LILLA], ["Discuss", "whether a private diary can be trusted. (On the one hand …)", FAG]], { kol: 2, h: 126 }), t: "One text, four tasks. The words in brackets show how an answer might begin." },
        { tab: [["Verb in the task", "What you must do"], ["describe", "say what something is like or what happens"], ["explain", "say how or why. The word *because* should turn up"], ["compare", "show what is alike *and* what is different"], ["discuss", "look at more than one side, and then conclude"], ["give reasons for", "back up your opinion"], ["comment on", "say what you notice, and what you think it means"]], t: "If the task has two verbs, it wants two things from you." },
        Eks("“Describe the rescue in Berit's notebook, and explain what it tells us about the village.” What does a good answer look like?", ["Find the verbs: *describe* and *explain*. Two verbs, so there should be two parts.", "Describe first, and be brief: The villagers go out with lanterns in a snowstorm, wash the survivors and give them dry clothes.", "Then explain: This suggests that helping was the natural thing to do. Berit's mother gives away her husband's jumper without a word about it, and nobody asks who is going to pay.", "Check: Did I answer both? Did I use the text? Then stop."]),
        "### How sure is the text?\n\nWhen you write about a text, the verb you choose tells the reader how sure the text is, or how sure *you* are. *The notebook **shows** that the men were cold* is safe, for it says so. *The notebook **suggests** that Berit liked Ali* is safe too, but in a different way: She never says so, and you have read between the lines.",
        { f: kjede([["hints, suggests", "it doesn't say so directly", LILLA], ["claims", "it says so, but is it true?", RUST], ["argues", "it gives reasons", BLAA], ["shows, proves", "there is evidence", GRAN]], { h: 160, alt: "Fra usikkert til sikkert: hints og suggests, claims, argues, shows og proves" }), t: "From a whisper to a fact." },
        "### Affect and effect\n\n**Affect** is the verb, and **effect** is the noun. *The storm **affected** the whole village. The storm had **an effect on** the whole village.* If you can put *an* or *the* in front of it, you need the one with an e.",
        Feil("The text handles about a girl, and it discusses about languages.", "The text **is about** a girl, and it **discusses languages**.\n\n*Discuss* already means “talk about”, so it takes no *about*. The Norwegian «handler om» is simply *is about*."),
        Regel("Underline the verbs in the task before you write a word.\n\nshows = it's there. suggests = I read between the lines. claims = I'm not so sure.\n\nto affect something, but to have **an effect on** something."),
        Spm("One more look at the notebook.", ["What does Berit compare the translating to, and why is it a good picture?", "Passing buckets at a fire. The words go from hand to hand down a line, everybody has to do their part, it's urgent, and you may spill some on the way."], ["Who is “we” in Berit's notebook?", "The people of the village: the ones who went out with lanterns, took up the dance floor and dug."])
      ], oppg: [
        O(1, "Which verb fits: *describe, explain, compare* or *discuss*?\n\na) You are asked to show what is alike and what is different in two photos. b) You are asked to say why the ship sank. c) You are asked to look at both sides of a question. d) You are asked to say what a place looks like.", "a) compare b) explain c) discuss d) describe"),
        O(2, "*Affect* or *effect*?\n\na) The cold ___ed their hands. b) The letter had no ___ at all. c) How does music ___ your mood? d) What ___ did the speech have on the audience?", "a) affected b) effect c) affect d) effect"),
        O(3, "Rewrite the sentences so that they are correct.\n\na) The article discusses about climate change. b) The novel handles about two brothers. c) The author means that schools should change. d) In the text it stands that the ship sank.", "a) The article discusses climate change. b) The novel is about two brothers. c) The author thinks (believes, argues) that schools should change. *Mean* doesn't express an opinion in English. d) The text says (states) that the ship sank. / According to the text, the ship sank."),
        O(4, "“Compare the stone from 1921 with Berit's notebook.” Three pupils have started like this. Who has understood the task, and what is wrong with the other two?\n\na) The stone is old and grey and stands outside a church. It has six lines of text. b) Both of them tell us about the same night, but the stone counts the men, while Berit looks at them one by one. c) I think it's really sad that so many people died, and we should remember them.", "Pupil b has understood it: *both … but … while* shows a similarity and a difference. Pupil a only *describes* one of the texts. Pupil c gives an opinion and doesn't mention either of the texts."),
        W(5, "Write three tasks about Berit's notebook for a classmate: one with *explain*, one with *compare* and one with *discuss*. Then answer your own *discuss* task in about 120 words.", "Discuss whether a private notebook is a good source. · On the one hand, Berit was there. She saw the men and held the lantern, and she had no reason to make herself look good, since nobody was meant to read it. On the other hand, she was only fourteen, and she can only tell us what she understood. She doesn't explain everything, either. Somebody shows them where to dig, but we aren't told why there. We are also reading a translation, which means that one more person stands between us and the page. My conclusion is that the notebook is an excellent source for what the night felt like, but that we need other sources before we use it to judge anybody.")
      ] },

      { navn: "Nouns are heavy", ferd: ["e10-ordfamilier"], km: "KM13389 KM13374", antall: [1, 1, 1, 1, 0], inn: [
        "Ørjan has a sheet of paper on the door of his workshop. It used to be only in Norwegian. Live has translated it for the guests.",
        Les("Before you order a stone", "By Ørjan, who has to cut every letter", `
          People come to me with long words. I understand why. Somebody has died, and a long word feels like a good suit. But I have been doing this for twenty-six years, and I have noticed something. The longer the words get, the further away the person is.

          Last winter a committee wanted this on a stone: *In recognition of his dedication and his contribution to the preservation of local traditions.* That's fourteen words. I counted them, because I always do. There are five nouns in there, and not a single person doing anything.

          So I asked what he had actually done.

          They looked at each other. “Well,” said one of them, “he looked after the boats.”

          That's five words. We used those.

          My advice is simple. If a word ends in *-tion*, *-ment* or *-ness*, there is usually a verb or an adjective hiding inside it. Let it out. *His dedication* means that he was dedicated. *The preservation of the boats* means that somebody preserved them, and if you say it like that, you have to say who. That's the whole trick. Nouns let you off the hook. Verbs want a name.

          I don't say this to be difficult. I charge by the letter, so I'm giving away money here.
        `, "suit = dress; committee = komité; recognition = anerkjennelse; dedication = innsats, det å gi alt; contribution = bidrag; preservation = bevaring; let somebody off the hook = la noen slippe unna; charge = ta betalt", { bred: true }),
        "He is right about English too. A word is rarely alone. It has a family, and the members do different jobs in the sentence.",
        { f: familie([["succeed", "success", "successful", "successfully"], ["decide", "decision", "decisive", "decisively"], ["recognise", "recognition", "recognisable", "recognisably"], ["produce", "production", "productive", "productively"], ["—", "pride", "proud", "proudly"]].map(o => o.map(w => w === "—" ? "(be proud)" : w))), t: "Five families. The ending tells you which job the word does." },
        "### Look at the gap, not at the word\n\nWhen you have to choose the right form, look at what stands around the gap.\n\n- After *a, the, my, her, this*: often a **noun**. *Her decision was final.*\n- In front of a noun: an **adjective**. *a decisive moment*\n- After *be, seem, look, feel*: an **adjective**. *He seems proud.*\n- Telling us *how* something is done: an **adverb**. *She answered proudly.*",
        { tab: [["Ending", "What it makes", "Examples"], ["-tion, -ment, -ness, -ity", "nouns", "recognition, movement, kindness, ability"], ["-ful, -less, -ous, -able, -ive", "adjectives", "hopeful, homeless, famous, readable, active"], ["-ise, -ify, -en", "verbs", "modernise, simplify, widen"], ["-ly", "adverbs", "silently"]] },
        "### Saying no in front\n\nThe prefix that means “not” adapts to the sound that comes next. Your mouth is lazy, and the spelling has followed.",
        { f: felt([["il-", "before l: illegal, illogical", BLAA], ["ir-", "before r: irregular, irresponsible", FAG], ["im-", "before m and p: immoral, impolite", GRAN], ["un-, in-, dis-", "the rest: unfair, invisible, dishonest", RUST]], { kol: 2, h: 104 }) },
        "The last group has no rule. *Unhappy*, but *inhuman*. *Unable*, but *inability*. When you meet a new one, learn it with its prefix on.",
        Feil("I need to work on my pronounciation, and here is my explaination.", "I need to work on my **pronunciation**, and here is my **explanation**.\n\nThe verb is *pronounce*, but the noun loses its o. *Explain* loses its i. Two more that surprise people: *high – height* /hait/ and *prove – proof*."),
        Note("**Live** wrote *the engravation* on her first try. It doesn't exist. English speakers do the same thing all the time: They need a noun, grab the nearest ending and hope. The word is *engraving*. If a dictionary isn't around, *-ing* is a safer bet than *-tion*."),
        Regel("Noun after *a/the/my*. Adjective in front of a noun or after *be*. Adverb for *how*.\n\n**il**legal, **ir**regular, **im**polite, **un**fair.\n\nToo many nouns? Find the verb inside, and say who did it."),
        Gjor("Take a paragraph from something you wrote this year, and circle every word that ends in *-tion*, *-ment*, *-ness* or *-ity*. Choose three of them and rewrite the sentences with a verb and a person. Read both versions aloud. Which one would you rather listen to?")
      ], oppg: [
        O(1, "Make a noun.\n\na) decide b) succeed c) kind d) explain e) high f) prove", "a) decision b) success c) kindness d) explanation e) height f) proof"),
        O(2, "Put a prefix in front so that the word means the opposite.\n\na) legal b) polite c) honest d) regular e) visible f) fair", "a) illegal b) impolite c) dishonest d) irregular e) invisible f) unfair"),
        O(3, "Use the word in brackets in the right form.\n\na) It was a very ___ meeting. (produce) b) She spoke ___ about her grandfather. (proud) c) We need your ___ before Friday. (decide) d) The plan was a complete ___. (succeed) e) His ___ of the names was careful. (pronounce) f) They have ___ed the road. (wide)", "a) productive b) proudly c) decision d) success e) pronunciation f) widened"),
        O(4, "Let the verbs out. Rewrite the sentences so that somebody does something. You may have to invent who.\n\na) There was a discussion of the plan. b) The destruction of the old hall caused great sadness. c) No explanation was given for the closure of the school.", "For example: a) The group discussed the plan. b) When the council destroyed (pulled down) the old hall, people were very sad. c) The council never explained why it closed the school."),
        W(5, "Write a thank-you speech (90–120 words) for a person who has done something ordinary for many years: a bus driver, a cleaner, a coach. Write it as Ørjan would like it: with verbs, not with long nouns.", "Kari drove the school bus for thirty-one years. She knew who got carsick, and she knew who had nobody to sit with. When it snowed, she phoned the parents before the school did. One morning a boy got on without a jacket. The next day there was a jacket on the front seat, and she said that somebody must have forgotten it. She never forgot anybody. She waited for us when we were late, and she told us off when we were late again. Today she is driving home without us, and I suspect that she'll look in the mirror. Thank you, Kari. We got there every time.")
      ] },

      { navn: "No cow on the ice", ferd: ["e10-idiomer"], km: "KM13372 KM13376", antall: [1, 1, 1, 0, 0], inn: [
        "Dinner on Monday was fish soup. Live was supposed to have the evening off. Nobody had told the idioms.",
        Les("Old ladies and sticks", "", `
          “We have time until Saturday,” said Geir, and passed the bread. “There is no cow on the ice.”

          Philippa Grant stopped with her spoon in the air. “I'm sorry?”

          “There's no rush,” said Live. “It's an idiom. You don't have to hurry as long as the cow isn't on the ice. Or its back end. It's a long story.”

          “I see,” said Philippa, and wrote it down.

          “Whereas in Wales,” said Idris, “when it rains hard, it's raining old ladies and sticks.”

          “Why sticks?”

          “Why *old ladies*?” said Sahra.

          Nobody knew. Saleh said that where he came from, there was only one saying that mattered, and he held out his bowl while he said it: “Shy bairns get nowt.”

          Everybody turned to the interpreter. Live had top marks in English. She had no idea what language it was.

          “Shy children get nothing,” said Saleh kindly. “If you want more soup, you've got to ask.”

          Geir laughed so much that he had to take off his glasses, and then he really got going. If you were lucky, you had shot the parrot. If something was suspicious, there were owls in the moss. And if you said the same thing twice, it was butter on bacon.

          “Do you have *any* expressions,” asked Philippa, “without animals?”

          Then it was Sahra's turn. She said it in Somali first, slowly, because she thought it deserved it: *Aqoon la'aani waa iftiin la'aan.* “To be without knowledge is to be without light.”

          It was quiet for a moment.

          “Well, *that* one works in any language,” said Saleh. “What's the difference?”

          Live thought about it for a long time that night. The cow only meant something if somebody had told you. The light explained itself.
        `, "supposed to = skulle egentlig; whereas = mens, derimot; saying = ordtak, uttrykk; suspicious = mistenkelig; moss = mose; deserve = fortjene; expression = uttrykk; kindly = vennlig"),
        "Live had found the difference between two kinds of expression.\n\nAn **idiom** is a phrase where the whole means something else than its parts. You can't work it out, you just have to know it. *It cost an arm and a leg* has nothing to do with arms. A **proverb** is a whole sentence with a piece of advice in it, and the picture usually helps you. *Too many cooks spoil the broth.*",
        { tab: [["Norwegian", "Word for word", "What English says"], ["Det er ingen ku på isen.", "no cow on the ice", "There's no rush."], ["Nå er du på bærtur.", "on a berry trip", "You've got it all wrong."], ["å svelge kameler", "swallow camels", "to give in on something important"], ["å få blod på tann", "blood on your tooth", "to get a taste for something"], ["Det er ugler i mosen.", "owls in the moss", "Something fishy is going on."], ["å ta beina på nakken", "legs on your neck", "to run for it"]], t: "The middle column is great fun at dinner. Don't use it in an exam." },
        "Some proverbs are almost the same in many languages. Others have changed their picture on the way, and a few say something slightly different when you look closely.",
        { f: spalter([["English", ["Practice makes perfect.", "The early bird catches the worm.", "Too many cooks spoil the broth.", "Don't count your chickens …", "When in Rome …"], BLAA], ["Norwegian", ["Øvelse gjør mester.", "Morgenstund har gull i munn.", "Jo flere kokker, jo mer søl.", "… selge skinnet før bjørnen er skutt.", "Skikk følge eller land fly."], FAG]], { st: 22, strek: true }), t: "The same advice in different clothes. The last two in English go on: “… before they hatch” and “… do as the Romans do”." },
        "### When should you leave them at home?\n\nAn idiom is a private joke that a whole country shares. That makes it warm, and it makes it unfair to everybody who wasn't there. So use them with friends and in stories. Avoid them in formal letters, and avoid them when you speak English to people from many countries. There, *we have plenty of time* beats every cow in Norway.\n\nIn your own texts, one good idiom can lift a paragraph. Five in a row make the reader tired.",
        Feil("Now you're out cycling! You shot the parrot with that exam.", "You've **got it all wrong**. You were **really lucky** with that exam.\n\nDon't translate the picture. Translate what it means. If you don't know the English idiom, use plain words. Nobody will miss the parrot."),
        Regel("Idiom: you have to know it. Proverb: the picture gives advice.\n\nTranslate the meaning, not the words.\n\nFriends and stories: yes. Formal texts and international groups: hardly ever."),
        To("**Interpreter, please!** One of you says a Norwegian idiom. The interpreter has five seconds to say what it *means* in plain English, without using the picture. Swap after three. Then try the hard way: Explain why it is a cow, an owl or a parrot. If you don't know, make up a story and let the others guess whether it's true.")
      ], oppg: [
        Par(1, "Match the idiom with its meaning.", [["<a piece of cake>", "<very easy>"], ["<once in a blue moon>", "<almost never>"], ["<under the weather>", "<a little ill>"], ["<cost an arm and a leg>", "<be very expensive>"], ["<spill the beans>", "<tell a secret>"]]),
        O(2, "Say it in natural English. Don't translate the picture.\n\na) Det er ugler i mosen. b) Han tok beina på nakken. c) Nå er du på bærtur. d) Det er ingen ku på isen.", "a) Something fishy is going on. b) He ran for it. / He ran as fast as he could. c) You've got it all wrong. d) There's no rush."),
        O(3, "Explain the difference between an idiom and a proverb. Use one example of each from this chapter.", "For example: An idiom is part of a sentence, and you can't work out what it means from the words. “Butter on bacon” is about saying the same thing twice. A proverb is a whole sentence that gives advice, and the picture helps you: “To be without knowledge is to be without light”."),
        O(4, "Here is part of a formal e-mail. It is full of idioms. Rewrite it so that a reader in Japan or Brazil won't misunderstand it.\n\n*Let's not beat about the bush: The meeting went pear-shaped, and we're back to square one. The ball is in your court now, but there's no need to burn the midnight oil.*", "For example: I would like to be direct. The meeting did not go well, and we have to start again. It is now your turn to make a suggestion, but there is no need to work late."),
        O(4, "Which proverb would you use? Choose one of these: *Better late than never. · Don't judge a book by its cover. · Many hands make light work. · Actions speak louder than words.*\n\na) Your brother promises to tidy his room for the ninth time. b) Thirty people turn up to paint the hall. c) The quietest girl in the class turns out to be a drummer. d) Berit's page is finally read aloud, after nearly a hundred and eleven years.", "a) Actions speak louder than words. b) Many hands make light work. c) Don't judge a book by its cover. d) Better late than never."),
        W(5, "Choose a Norwegian idiom, and write a short text (80–120 words) where somebody uses it word for word in English and is misunderstood. Let the misunderstanding have a consequence.", "“Just jump in it,” my father told the plumber, who was from Leeds. He meant that he should begin. The plumber looked at the hole in our kitchen floor. It was about a metre deep, and there was water in it. “Are you sure?” he said. “Yes, yes,” said my father. “We Norwegians always jump in it.” The plumber took off his watch. He was a polite man, and he was in a foreign country. When the ambulance had left, my father explained it all once more, this time without jumping. The plumber sent us a card from the hospital. It said *Break a leg!* My father thought that was a strange thing to write.")
      ] },

      { navn: "The same meeting, twice", ferd: ["e10-nyanser"], km: "KM13382 KM13377", antall: [0, 0, 1, 1, 1], inn: [
        "Two people went home on Monday evening and wrote about the meeting. They had sat in the same room. Read both before you decide what happened there.",
        Les("Report A", "From a local blog on Ternvær", `
          At last, a historic meeting in our little hall! Determined young people from Wales and Somaliland asked the questions nobody has dared to ask for a century. Idris Hassan, 16, spoke up bravely about the eleven sailors the company forgot. A representative of the company admitted that it had never written down their names on the stone. Our own Anton Berntsen generously shared his mother's private notebook, and a gifted young interpreter brought it to life. You could have heard a pin drop.
        `, "at last = endelig; dare = våge; century = århundre; representative = representant; admit = innrømme; generously = raust; gifted = svært flink"),
        Les("Report B", "From MPG Logistics' internal newsletter", `
          MPG was represented at a small local gathering this week. A few outspoken teenagers used the occasion to raise complaints about events that took place in 1916. One of them claimed that the company had “forgotten” a number of crew members. Our representative explained that record keeping was different at the time. An elderly resident produced some old papers, which were translated by a schoolgirl. Further conversations will take place in the coming days.
        `, "gathering = sammenkomst; outspoken = frittalende; occasion = anledning; complaint = klage; claim = påstå; record keeping = arkivering; resident = innbygger; further = videre"),
        "Nobody is lying. Compare them line by line, and you'll see how it's done.",
        { f: spalter([["Report A", ["determined young people", "asked the questions", "spoke up bravely", "admitted", "generously shared", "a gifted young interpreter"], GRAN], ["Report B", ["outspoken teenagers", "raised complaints", "claimed", "explained", "produced", "a schoolgirl"], RUST]], { strek: true }), t: "The same people and the same afternoon." },
        "### Connotation\n\nWhat a word points at is its meaning. What it makes you *feel* is its **connotation**. In Engelsk 9 you met *confident* and *arrogant*. Now look for the trick in other people's texts. When a text uses a word that pulls in one direction, swap it for a more neutral one and see what's left. *A few outspoken teenagers raised complaints* becomes *two young people asked questions*.\n\n### Three ways to say “said”\n\nThe verb in front of the quote is where most readers are fooled, because nobody looks at it.",
        { tab: [["The verb", "What it whispers"], ["She **said** that it was late.", "nothing. It's neutral"], ["She **claimed** that it was late.", "I don't quite believe her"], ["She **admitted** that it was late.", "She'd rather not have told us"], ["She **pointed out** that it was late.", "It's true, and somebody had missed it"], ["She **insisted** that it was late.", "Others didn't agree, and she wouldn't give in"]] },
        "### Wrapping it up\n\nA **euphemism** is a soft word for something hard. *She passed away.* That's kindness. We say it to people who are sad. But soft words can also hide who did what. *Eighty positions were made redundant* sounds like the weather. *We fired eighty people* has a *we* in it.\n\nAsk two questions: Who is being protected by the soft word? And who has disappeared from the sentence?",
        { f: felt([["kind", "“She passed away in June.” It protects the listener.", GRAN], ["cowardly", "“Mistakes were made.” It protects the speaker.", RUST]], { kol: 2, h: 122 }) },
        "### Irony\n\nIrony is saying the opposite of what you mean and trusting the listener to notice. The bus is forty minutes late, and somebody says: *Oh, wonderful. I do love this bus.* The words are pleased and the situation isn't. That gap is the signal.\n\nIn writing you can't hear the tone, so look for praise that is a little too big, or facts that don't match. If you use irony in a text message, remember that the reader is alone with it.",
        Feil("In the text she claims that she was born in Hull.", "In the text she **says** (or **tells us**) that she was born in Hull.\n\nUse *claims* only when you want to show doubt. Otherwise you've just called her a liar without noticing."),
        Regel("Connotation = the feeling a word brings with it.\n\n*said* is neutral, *claimed* doubts, *admitted* reveals.\n\nEuphemism: Who is being protected? Irony: What doesn't fit together?"),
        Spm("Two questions about the reports.", ["Both reports mention Live. What is she called, and what is the effect?", "“A gifted young interpreter” makes the translation sound reliable and impressive. “A schoolgirl” makes the reader doubt it. They can't both be the whole truth."], ["Which of the reports is more dangerous for a careless reader? Give a reason.", "For example: Report B, because it sounds neutral. In Report A it's easy to see that the writer is enthusiastic. · Report A, because we agree with it, and then we stop checking."])
      ], oppg: [
        Sorter(1, "Sort the words by connotation.", { "<positive>": ["<determined>", "<curious>", "<thrifty>", "<confident>"], "<negative>": ["<stubborn>", "<nosy>", "<mean>", "<arrogant>"] }),
        O(2, "Say it straight. What do these euphemisms mean?\n\na) He's between jobs. b) The item is pre-owned. c) She's no longer with us. d) We had to let him go. e) There was some collateral damage.", "a) He's unemployed. b) It's used. c) She has died. (At a workplace it can also mean that she has left.) d) We fired him. e) People who had nothing to do with the war were killed or lost their homes."),
        O(3, "Choose *said, claimed, admitted* or *pointed out*. Explain your choice.\n\na) He ___ that he had eaten the last bun, and he went red. b) The advert ___ that the cream makes you look ten years younger. c) “But two of the names are spelt differently,” she ___.", "a) admitted: he would rather not have said it b) claimed: there is no reason to believe it c) pointed out: it's true, and the others had missed it. *Said* is also possible, but it's more neutral."),
        O(4, "Ironic or sincere? What tells you?\n\na) “Great, homework in the holidays. My favourite.” b) “Great, there's one left. My favourite!” c) After three hours in a queue: “Well, that flew by.” d) “You must be so proud,” said Aunt Ragna, and looked at the burnt cake.", "a) ironic: hardly anybody likes homework in the holidays b) sincere: the words and the situation match c) ironic: three hours in a queue don't fly d) most likely ironic, because of the burnt cake. But it depends on Aunt Ragna. She might be kind, and the cake might have been burnt by a three-year-old."),
        W(5, "Write two reports (60–80 words each) about the same school event, one by somebody who loved it and one by somebody who didn't. Every fact must be the same in both. Only the words may change.", "**A** The brave little school orchestra gave its audience an unforgettable evening. Eleven devoted musicians filled the gym with energy, and when the lights suddenly went out, they simply played on in the dark. The applause went on and on. · **B** Eleven pupils made their way through six pieces in the gym on Thursday. Halfway through, the lights failed. Unfortunately, this did not stop the orchestra. When it was finally over, a relieved audience clapped for quite some time.")
      ] },

      { navn: "In the hall: Of course", ferd: [], km: "KM13378 KM13376", inn: [
        Del("Of course", "Monday 9 August 2027, the village hall", "Afternoon", `
          Reading aloud had always been easy for her. She just opened her mouth, and it came out in English.

          Anton Berntsen sat next to her with his hands on his knees. He could no longer read the notebook himself. His eyes had given up, he said, about the same time as his dentist. He understood “November”, he understood “Mother”, and when people turned to him and smiled, he smiled back.

          By the time Live got to the washing of the faces, nobody was moving. She felt like a radio. The words went in as Norwegian and came out as English, and she hardly needed to be there.

          Then she turned the page.

          It must have got wet once. A whole line had run, and all that was left was a brown cloud with a few tails sticking out of it. She held it up to the light. It didn't help. Five people were waiting, and the clock on the wall was one of those that you can hear.

          She skipped it. It was only one line.

          The next one was perfectly clear. *De vilde ikke indenfor muren.* It took her less than a second.

          “They did not want them inside the wall,” said Live.

          Idris put down his pen. “Say that again?”

          She said it again. It was easier the second time.

          “They didn't want them,” said Sahra slowly. “In the churchyard. With the others.” She looked out of the window, up at the white church with the stone wall around it, and at the grey stone that stood outside.

          “Are you sure?” asked Philippa Grant.

          And that was the moment. Live went back to it many times later. There had been a small door, it had been open, and somebody had even held it for her.

          “Of course,” said Live.

          Anton nodded and smiled. He could see that they were listening to his mother.

          “What about the last page?” asked Sahra. “Where she wrote down what Ali asked for?”

          Live turned to it. There was no date and no full stop. It was one long line of small letters without any spaces, like somebody falling down the stairs.

          “It isn't anything,” she said. “It's just a list of sounds. I think she was practising.”
        `, "give up = gi opp; run (ink) = renne utover; tail = hale; skip = hoppe over; churchyard = kirkegård; full stop = punktum; practise = øve; hardly = knapt"),
        { f: hefte(["17 november. I dag blev de begravet.", { flekk: "Presten" }, "De vilde ikke indenfor muren.", "Vi grov der de viste os."], { topp: "from Berit's notebook" }), t: "The page Live turned to. The spelling is from before the reforms: *vilde* is *ville*, *indenfor* is *innenfor*, and *os* is *oss*." },
        Del("Ah, hardy", "Monday 9 August 2027, outside", "Evening", `
          Afterwards, everybody stood on the steps of the hall and didn't know how to say goodnight. Anton had gone home. Somebody's little boy, two or three years old, was running up and down with a flag. On the fourth trip he missed a step.

          He lay quite still on the gravel, thinking about whether to cry.

          Idris got there first. He picked him up under the arms, set him on his feet and brushed the dust off his knees. “Ah, hardy,” he said.

          The boy looked at him with interest and forgot about it.

          “What did you say to him?” asked Live.

          “Ah, hardy.” Idris went a bit red. “It's just something we say in my family. When you fall over and that. It means *be tough*, I suppose. *Hardy*. My great-great-grandad started it, and he said it to my grandad, and he says it to everybody.”

          It didn't really sound like *hardy* when he said it. It was longer, and his mouth stayed open at the end. But Live had had enough words for one day, and she didn't think about it.

          She thought about the brown cloud. She was still thinking about it when she fell asleep. In the morning, there was a new sheet of paper on the line.
        `, "gravel = grus; dust = støv; tough = tøff; hardy = hardfør; suppose = anta, tro; great-great-grandad = tippoldefar", { bred: false }),
        Spm(["What does Live do wrong in the hall? Find two things.", "She skips a line without saying so. She says “Of course” when she's asked whether she's sure. (She also decides on her own that the last page isn't worth mentioning.)"], ["Why does Anton go on smiling?", "He doesn't understand English. He believes that people are moved by his mother's words, and he has no idea what has just been said about his village."], ["“There had been a small door, it had been open, and somebody had even held it for her.” What is the door a picture of?", "The chance to say “I'm not sure”. Philippa's question made it easy, and Live didn't take it."], ["What does the sentence “It was easier the second time” tell us about mistakes?", "For example: Once you've said something wrong, it's tempting to repeat it. Every time you do, it feels a little more true."]),
        "### Test yourself\n\nHere everything is mixed. Nobody tells you which part of the chapter you need."
      ], oppg: [
        O(1, "Say it in English.\n\na) ulikhet b) innrømme c) flyktning d) utslipp e) avgjørelse f) klage", "a) inequality b) admit c) refugee d) emissions e) decision f) complaint"),
        O(1, "Odd one out. Which word doesn't belong, and why?\n\na) rise, decline, increase, grow b) success, decision, proud, height c) said, nosy, stubborn, arrogant", "a) decline: the others mean “go up” b) proud: it's an adjective, and the others are nouns c) said: it's neutral, and the others are negative"),
        O(2, "One word is wrong in each sentence. Correct it.\n\na) The storm had a terrible affect on the village. b) We must take care of the nature. c) The article discusses about trade. d) She was a succesfull captain. e) They have no access for clean water.", "a) effect b) nature (without *the*) c) discusses trade (without *about*) d) successful e) access **to**"),
        O(3, "Read *Of course* again. Find three places where the writer shows us how Live feels without naming the feeling.", "For example: “She felt like a radio” (it's going well, almost by itself). · “The clock on the wall was one of those that you can hear” (she's under pressure). · “It took her less than a second” (she's too quick). · “She was still thinking about it when she fell asleep” (she has a bad conscience)."),
        O(4, "Look at Draft 1 again. What is the effect of the words *tragic accident* and *brave villagers*? Rewrite it so that the sailors, not the village, become the main thing. Use at most twenty-five words.", "*Tragic accident* sounds as if nobody could have done anything, and *brave villagers* praises the people who wrote the text. For example: On 14 November 1916, the steamer Good Intent of Cardiff was wrecked here in a snowstorm. Eleven of the thirteen dead are still without names. (25 words)"),
        W(5, "Continue the scene on the steps for ten lines. Let Live *nearly* tell Idris about the line she skipped. Show the reader that she wants to, without writing that she wants to.", "“That page,” said Live. · “Which one?” · “The one from the seventeenth.” · Idris waited. The little boy had found his flag again. · “It must be hard,” he said, “making it up as you go along.” · “I don't make it up.” · “No, I know. I meant …” · “It was a bit wet,” said Live. “The paper. That's all.” · “It's a hundred years old,” said Idris. “I'd be a bit wet.” · She laughed much too long. Then she said that she had to go and help her uncle, who had been in bed since nine.")
      ] }
    ],
    sam: [
      "**Global issues:** refugee, asylum seeker, displaced person, immigrant, emigrant. *Take responsibility for, have access to, a solution to.* Nature and society without *the*.",
      "**Task words:** describe (what), explain (why), compare (alike and different), discuss (several sides).",
      "**Texts about texts:** *shows* is certain, *suggests* reads between the lines, *claims* doubts. *Affect* is a verb, *effect* is a noun.",
      "**Word families:** decide, decision, decisive, decisively. *il-, ir-, im-, un-, in-, dis-* mean “not”.",
      "**Idioms** must be learned, **proverbs** explain themselves. Translate the meaning, not the picture.",
      "**Loaded words:** connotation, euphemism, irony. Swap the word for a neutral one, and see what's left."
    ], samf: sluttside(["What is the difference between a refugee and an immigrant?", "What do you have to do if a task says “discuss”?", "Give the noun, the adjective and the adverb for “succeed”.", "Explain a Norwegian idiom to somebody who has never been to Norway.", "What does “admitted” tell you that “said” doesn't?", "Tell the story so far in one minute."], ["Three words for the same thing", spalter([["Kind", ["slim", "a chat", "childlike", "inexpensive"], GRAN], ["Neutral", ["thin", "a conversation", "like a child", "cheap"], BLAA], ["Unkind", ["skinny", "gossip", "childish", "cheap and nasty"], RUST]])], ["Three more families", familie([["create", "creation", "creative", "creatively"], ["compete", "competition", "competitive", "competitively"], ["destroy", "destruction", "destructive", "destructively"]])])
  }]);
}];
