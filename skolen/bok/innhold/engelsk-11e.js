/* Engelsk VG1, kapittel 4: Reading closely */
BOKER["engelsk-11"].mer = [...(BOKER["engelsk-11"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, GULL, GRAN, BLAA, RUST, LILLA, HVIT, BLEKK, BUNN, SERIF, r, s, c, p, g, tx, fig, pil, lys, mork, bredde, folk, baat, bolger, klipp, linjer, brekk, scene, sak, slipper, tre, trapp, kjede, felt, spalter, setning, bue, Les, Del, Spm, epost, ark, merket, samtale, sluttside, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-11"].verktoy();
  // Fire bilderuter: nærbilde, halvnært, totalbilde og blikket til en person, med navn under
  const ruter = l => fig(900, Math.ceil(l.length / 3) * 236 + 10, r(0, 0, 900, Math.ceil(l.length / 3) * 236 + 10, BUNN) + l.map(([navn, t, inni], i) => { const x = 10 + (i % 3) * 297, y = 10 + Math.floor(i / 3) * 236; return g(x, y, 1, klipp(`<rect width="286" height="160" rx="4"/>`, r(0, 0, 286, 160, "#26343e") + inni) + tx(0, 188, navn, { s: 23, a: "start", v: 800, f: FAG }) + tx(0, 213, t, { s: Math.min(20, 282 / bredde(t, 1)), a: "start", v: 500 })); }).join(""), "Bilderuter fra en film: " + l.map(q => `${q[0]}: ${q[1]}`).join(". "));
  const stol = (x, y, k, f = "#b98a5a") => g(x, y, k, r(-20, -64, 6, 64, f) + r(14, -64, 6, 64, f) + r(-20, -64, 40, 10, f) + r(-20, -46, 40, 6, f) + r(-24, -22, 48, 8, mork(f, .15)) + r(-24, -16, 6, 34, f) + r(18, -16, 6, 34, f));
  const mann = (x, y, k, o) => folk(x, y, k, o), HUDM = "#6b4430";
  const RUTER = [
    ["Long shot", "The place, and how small people are in it", r(0, 0, 286, 160, "#1d2a33") + r(96, 44, 96, 74, "#e9c77a") + s("M144 44V118M96 80H192", "#3b2f22", 4) + mann(122, 96, .5, { hud: HUDM, haar: "#d8d4cc", kl: RUST }) + mann(166, 96, .5, { kl: BLAA }) + [...Array(26)].map((_, i) => s(`M${(i * 47) % 286} ${(i * 31) % 150}l-5 14`, "#6f8795", 2)).join("")],
    ["Medium shot", "Bodies, and the distance between them", r(0, 0, 286, 160, "#5a4a3a") + r(0, 118, 286, 42, "#7a5636") + mann(84, 88, 1.3, { hud: HUDM, haar: "#d8d4cc", kl: RUST }) + mann(206, 92, 1.1, { kl: BLAA }) + r(20, 118, 246, 12, "#94704a")],
    ["Close-up", "A face or a detail: this matters now", r(0, 0, 286, 160, "#7a5636") + c(150, 84, 50, HVIT) + c(150, 84, 34, "#e8ebec") + s("M228 34V130M220 34V62M236 34V62", "#cfd6da", 6)],
    ["Low angle", "We look up: power, or a threat", r(0, 0, 286, 160, "#8ba0a6") + p("M70 170L116 30H174L220 170Z", NATT) + c(145, 24, 22, "#e3b999") + p("M118 22Q120 0 145 0Q170 0 172 22Q160 10 145 10Q130 10 118 22Z", "#3b2f28")],
    ["High angle", "We look down: small, weak or alone", r(0, 0, 286, 160, "#8d7a5f") + [...Array(7)].map((_, i) => s(`M0 ${i * 26}H286M${i * 46} 0V160`, "#7d6b52", 2)).join("") + `<ellipse cx="150" cy="92" rx="24" ry="14" fill="${BLAA}"/>` + c(150, 88, 11, "#5a3f2c") + `<ellipse cx="176" cy="106" rx="34" ry="8" fill="#000" opacity=".18"/>`],
    ["Point of view", "We see exactly what somebody sees", r(0, 0, 286, 160, "#6a5a48") + stol(143, 116, 1.25) + r(0, 134, 286, 26, "#4d4032") + `<path d="M0 0H286V160H0ZM143 18C70 18 26 60 26 82C26 108 80 146 143 146C206 146 260 108 260 82C260 60 216 18 143 18Z" fill="#0d1114" fill-rule="evenodd" opacity=".78"/>`]
  ];
  return ut([{
    navn: "Reading closely", f: scene(4),
    laer: ["Analyse a short story: narrator, setting, symbols and endings", "Tell the difference between retelling, analysing and interpreting", "Read a poem three times, and compare two", "Explain what the camera, the sound and the rules of a game do to us", "Discuss an interpretation, and test it against the text"],
    inn: [
      "“I've found it on film,” writes Deepa. “Well, I've found it in subtitles.”",
      { f: sak(4, "Monday 27 September 2027", "a strip of land, and something by a door, on a tape from 1974"), t: "The file after three weeks. The tape has helped, and it has made everything worse." },
      { f: samtale([["Deepa", "Four million lines of subtitles, one hit. A British film from 2019 called *Quay Lane*. The line is: “Sit. Not there. That's the lefrum.”"], ["Ikenna", "Can we watch it??"], ["Deepa", "Thursday. The distributor has to send us a link."], ["Bronagh", "And the game? Has anybody actually played the game?"], ["Deepa", "I'll do it. For science."], ["Winnie", "Then the trainee has three days to learn to read."]]), t: "The team chat, Monday 27 September." },
      epost({ fra: "Winnie Sorensen", til: "You", emne: "Homework (sorry)", dato: "Monday 27 September 2027, 15.10", tekst: `
Don't be offended. I know you can read. But a dictionary is only as good as the reading behind it, and most people read as if there were a fire.

I'm sending you two very short stories and two very short poems. They're all more than a hundred years old, and there's a window in or behind every one of them. In one of the stories, somebody is lying. I'm not telling you which.

Read them slowly. Then read them again. The second time is when the good stuff comes out.

Winnie` }),
      "Winnie is right about the second time. A detective film can only surprise you once. A good short story gets better, because on the second reading you can see how it was done."
    ],
    del: [
      { navn: "A story in an hour", ferd: ["e11-novelle"], km: "KM13414 KM13413 KM13422", antall: [1, 1, 1, 0, 1], inn: [
        "Kate Chopin lived in Louisiana and Missouri, and this story was printed in the magazine *Vogue* on 6 December 1894. In 1894, women in most American states had no right to vote, and by law and custom the husband was the head of the family. Some editors found Chopin's stories shocking. This one takes about eight minutes to read and covers one hour. The spelling is American.",
        Les("The Story of an Hour", "Kate Chopin, 1894 · part 1", `
          Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband's death.

          It was her sister Josephine who told her, in broken sentences; veiled hints that revealed in half concealing. Her husband's friend Richards was there, too, near her. It was he who had been in the newspaper office when intelligence of the railroad disaster was received, with Brently Mallard's name leading the list of “killed.” He had only taken the time to assure himself of its truth by a second telegram, and had hastened to forestall any less careful, less tender friend in bearing the sad message.

          She did not hear the story as many women have heard the same, with a paralyzed inability to accept its significance. She wept at once, with sudden, wild abandonment, in her sister's arms. When the storm of grief had spent itself she went away to her room alone. She would have no one follow her.

          There stood, facing the open window, a comfortable, roomy armchair. Into this she sank, pressed down by a physical exhaustion that haunted her body and seemed to reach into her soul.

          She could see in the open square before her house the tops of trees that were all aquiver with the new spring life. The delicious breath of rain was in the air. In the street below a peddler was crying his wares. The notes of a distant song which some one was singing reached her faintly, and countless sparrows were twittering in the eaves. There were patches of blue sky showing here and there through the clouds that had met and piled one above the other in the west facing her window.

          She sat with her head thrown back upon the cushion of the chair, quite motionless, except when a sob came up into her throat and shook her, as a child who has cried itself to sleep continues to sob in its dreams.

          She was young, with a fair, calm face, whose lines bespoke repression and even a certain strength. But now there was a dull stare in her eyes, whose gaze was fixed away off yonder on one of those patches of blue sky. It was not a glance of reflection, but rather indicated a suspension of intelligent thought.
        `, "afflicted with = suffering from; veiled = covered, not said openly; intelligence = here: news; hasten = hurry; forestall = do something before somebody else can; abandonment = here: loss of control; aquiver = shaking slightly; peddler = somebody who sells things in the street; wares = things for sale; eaves = the edges of a roof; bespeak (bespoke) = show; repression = holding feelings back; yonder = over there"),
        Spm(["How do the people around Mrs. Mallard treat her? Find two examples.", "They treat her as fragile. *Great care* is taken to tell her gently, her sister speaks in *veiled hints*, and Richards hurries to make sure that nobody less careful brings the news."], ["What does she see and hear through the window? What does it have in common, and why is that surprising?", "Trees with new spring leaves, rain in the air, a street seller, a song, birds, blue sky. All of it is alive and hopeful. It doesn't fit a woman who has just lost her husband."], ["Stop here before you read on. What do you think will happen in the room?", "Your own guess. What matters is that you can point to something in the text that supports it, such as *a dull stare* or *patches of blue sky*."]),
        Les("The Story of an Hour", "Part 2", `
          There was something coming to her and she was waiting for it, fearfully. What was it? She did not know; it was too subtle and elusive to name. But she felt it, creeping out of the sky, reaching toward her through the sounds, the scents, the color that filled the air.

          Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will – as powerless as her two white slender hands would have been. When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “free, free, free!” The vacant stare and the look of terror that had followed it went from her eyes. They stayed keen and bright. Her pulses beat fast, and the coursing blood warmed and relaxed every inch of her body.

          She did not stop to ask if it were or were not a monstrous joy that held her. A clear and exalted perception enabled her to dismiss the suggestion as trivial.

          She knew that she would weep again when she saw the kind, tender hands folded in death; the face that had never looked save with love upon her, fixed and gray and dead. But she saw beyond that bitter moment a long procession of years to come that would belong to her absolutely. And she opened and spread her arms out to them in welcome.

          There would be no one to live for her during those coming years; she would live for herself. There would be no powerful will bending hers in that blind persistence with which men and women believe they have a right to impose a private will upon a fellow-creature. A kind intention or a cruel intention made the act seem no less a crime as she looked upon it in that brief moment of illumination.

          And yet she had loved him – sometimes. Often she had not. What did it matter! What could love, the unsolved mystery, count for in face of this possession of self-assertion which she suddenly recognized as the strongest impulse of her being!
        `, "subtle = hard to notice; elusive = hard to catch; tumultuously = wildly; strive = try hard; vacant = empty; keen = sharp, awake; coursing = running fast; exalted = lifted up, very happy; trivial = not important; save = here: except; persistence = going on without giving up; impose = force something on somebody; illumination = here: sudden understanding; self-assertion = standing up for yourself"),
        Les("The Story of an Hour", "Part 3", `
          “Free! Body and soul free!” she kept whispering.

          Josephine was kneeling before the closed door with her lips to the keyhole, imploring for admission. “Louise, open the door! I beg, open the door – you will make yourself ill. What are you doing, Louise? For heaven's sake open the door.”

          “Go away. I am not making myself ill.” No; she was drinking in a very elixir of life through that open window.

          Her fancy was running riot along those days ahead of her. Spring days, and summer days, and all sorts of days that would be her own. She breathed a quick prayer that life might be long. It was only yesterday she had thought with a shudder that life might be long.

          She arose at length and opened the door to her sister's importunities. There was a feverish triumph in her eyes, and she carried herself unwittingly like a goddess of Victory. She clasped her sister's waist, and together they descended the stairs. Richards stood waiting for them at the bottom.

          Someone was opening the front door with a latchkey. It was Brently Mallard who entered, a little travel-stained, composedly carrying his grip-sack and umbrella. He had been far from the scene of the accident, and did not even know there had been one. He stood amazed at Josephine's piercing cry; at Richards' quick motion to screen him from the view of his wife.

          But Richards was too late.

          When the doctors came they said she had died of heart disease – of the joy that kills.
        `, "implore = beg; elixir = a magic drink; fancy = imagination; run riot = go wild; importunities = requests that won't stop; unwittingly = without knowing it; clasp = hold tightly; latchkey = the key to a front door; composedly = calmly; grip-sack = a small travelling bag; screen = hide"),
        Spm(["What do the doctors believe that she died of? What does the reader believe?", "The doctors think that she was so happy to see him that her heart stopped. The reader knows what she had been whispering, and may think that she died because her freedom was taken away again."], ["Find the two sentences about life being *long*. What has happened between them?", "“She breathed a quick prayer that life might be long. It was only yesterday she had thought with a shudder that life might be long.” Yesterday a long life meant a long marriage. Now it means years of her own."]),
        "### Four things to look for\n\n**1. The narrator.** Who tells the story, and how much do they know? Here it's somebody outside the story who sees into *one* person. We get Louise's thoughts, and nobody else's. Richards, Josephine and the doctors only see the outside. That's why we know something at the end that they never will.\n\n**2. The setting.** The story takes place in a house, on the stairs and in one room. But the window is open. Everything outside is moving, and everything inside is closed: the door, the armchair, the marriage.\n\n**3. Symbols.** A **symbol** is a concrete thing that also stands for an idea. The open window is a window. It's also a way out. A good sign of a symbol is that the writer comes back to it: the window is mentioned at the start of the scene, in the middle, and again just before the end.\n\n**4. The ending.** The last line says one thing and means another. This is called **irony**. When the reader knows more than the characters, it's **dramatic irony**.",
        { f: bue([["The news", 0, .3, ""], ["The window", .27, .42, "spring outside"], ["“Free!”", .56, .86, "a life of her own"], ["The stairs", .8, .95, ""], ["", 1, .2, "a key in the door"]]), t: "The curve of the hour. Most of the time Louise is on her way up. Then one sentence takes everything back." },
        "### Analyse, don't retell\n\nYour reader knows the story. What they don't know is what you've seen in it.",
        { f: tre([["Retelling", "Louise sits in a chair and looks out of the window.", GRAA], ["Analysing: how is it done?", "While everything in the house is closed and quiet, the view from the window is full of sounds, scents and movement.", BLAA], ["Interpreting: what does it mean?", "The window shows Louise a life outside the marriage. When she drinks “a very elixir of life” through it, she is already on her way out.", FAG]]), t: "Three levels. An essay needs all of them, but the first should be the shortest." },
        "An interpretation isn't a guess. It's a claim, and it needs evidence, just like a word in a dictionary. That's also why there can be more than one good interpretation of the same story. What there can't be is one without support in the text.",
        Regel("Ask four questions: Who tells it? Where are we? What comes back? How does it end? Then write *what* you see, *how* it's done and *what* it does to the reader, with a short quotation as proof.")
      ], oppg: [
        O(2, "Whose thoughts do we know, and whose don't we know? Write one sentence about each of them: Louise, Josephine, Richards, Brently.", "We know Louise's thoughts from the inside. Josephine is afraid that her sister will make herself ill, but we only know that because she says so. Richards is careful and quick, and we never learn what he thinks. Brently knows nothing: he is surprised by a cry he doesn't understand."),
        O(3, "Is Brently Mallard a bad husband? Find evidence for both answers.", "*No:* he has “kind, tender hands” and a face that “had never looked save with love upon her”. *Yes, in a way:* she thinks about “a powerful will bending hers”, and says that a kind intention makes it “no less a crime”. The story seems to be less about him than about what marriage was like for women at the time."),
        O(4, "Two pupils disagree. *A:* “Louise is cold. She's happy that her husband is dead.” *B:* “Louise isn't happy that he's dead. She's happy that she's alive.” Which of them has the better support in the text? Discuss.", "Both can find support. A can point to “monstrous joy” and “free, free, free!”. B can point out that she weeps at once, that she knows she'll weep again, and that her joy is about “years to come that would belong to her absolutely”. The narrator says that she dismisses the question of whether her joy is monstrous. B's reading probably covers more of the text."),
        W(5, "Rewrite the last scene from Josephine's point of view, in eight to ten lines. She doesn't know what Louise was whispering. Let the reader understand more than Josephine does.", "She came out at last, and I could have cried with relief. She had colour in her cheeks. She put her arm around my waist, as she used to do when we were girls, and I thought: *She is being brave for my sake.* We were almost at the bottom when I heard the key. Then he was there, with his umbrella, looking tired and a little surprised, and I screamed. I turned to see her face. I shall always be glad that I did. I had never seen her look at him like that. The doctors have explained it to me. They say that it was joy.")
      ] },
      { navn: "Another open window", ferd: [], km: "KM13414 KM13413 KM13419", inn: [
        "H. H. Munro called himself **Saki**. He was born in Burma, grew up in England with two strict aunts, and wrote some of the shortest and sharpest stories in English. This one comes from the collection *Beasts and Super-Beasts* (1914). Two years later he was killed in the First World War.",
        Les("The Open Window", "Saki, 1914 · part 1", `
          “My aunt will be down presently, Mr. Nuttel,” said a very self-possessed young lady of fifteen; “in the meantime you must try and put up with me.”

          Framton Nuttel endeavoured to say the correct something which should duly flatter the niece of the moment without unduly discounting the aunt that was to come. Privately he doubted more than ever whether these formal visits on a succession of total strangers would do much towards helping the nerve cure which he was supposed to be undergoing.

          “I know how it will be,” his sister had said when he was preparing to migrate to this rural retreat; “you will bury yourself down there and not speak to a living soul, and your nerves will be worse than ever from moping. I shall just give you letters of introduction to all the people I know there. Some of them, as far as I can remember, were quite nice.”

          Framton wondered whether Mrs. Sappleton, the lady to whom he was presenting one of the letters of introduction, came into the nice division.

          “Do you know many of the people round here?” asked the niece, when she judged that they had had sufficient silent communion.

          “Hardly a soul,” said Framton. “My sister was staying here, at the rectory, you know, some four years ago, and she gave me letters of introduction to some of the people here.”

          He made the last statement in a tone of distinct regret.

          “Then you know practically nothing about my aunt?” pursued the self-possessed young lady.

          “Only her name and address,” admitted the caller. He was wondering whether Mrs. Sappleton was in the married or widowed state. An undefinable something about the room seemed to suggest masculine habitation.
        `, "presently = soon; self-possessed = calm and sure of herself; put up with = accept somebody who may be annoying; endeavour = try; duly = as you should; flatter = say something nice about; undergo = go through; rural retreat = a quiet place in the country; mope = be sad and do nothing; communion = here: being together; rectory = the priest's house; caller = visitor; habitation = the fact that somebody lives there"),
        Les("The Open Window", "Part 2", `
          “Her great tragedy happened just three years ago,” said the child; “that would be since your sister's time.”

          “Her tragedy?” asked Framton; somehow in this restful country spot tragedies seemed out of place.

          “You may wonder why we keep that window wide open on an October afternoon,” said the niece, indicating a large French window that opened on to a lawn.

          “It is quite warm for the time of the year,” said Framton; “but has that window got anything to do with the tragedy?”

          “Out through that window, three years ago to a day, her husband and her two young brothers went off for their day's shooting. They never came back. In crossing the moor to their favourite snipe-shooting ground they were all three engulfed in a treacherous piece of bog. It had been that dreadful wet summer, you know, and places that were safe in other years gave way suddenly without warning. Their bodies were never recovered. That was the dreadful part of it.” Here the child's voice lost its self-possessed note and became falteringly human. “Poor aunt always thinks that they will come back some day, they and the little brown spaniel that was lost with them, and walk in at that window just as they used to do. That is why the window is kept open every evening till it is quite dusk. Poor dear aunt, she has often told me how they went out, her husband with his white waterproof coat over his arm, and Ronnie, her youngest brother, singing ‘Bertie, why do you bound?’ as he always did to tease her, because she said it got on her nerves. Do you know, sometimes on still, quiet evenings like this, I almost get a creepy feeling that they will all walk in through that window – ”

          She broke off with a little shudder. It was a relief to Framton when the aunt bustled into the room with a whirl of apologies for being late in making her appearance.

          “I hope Vera has been amusing you?” she said.

          “She has been very interesting,” said Framton.

          “I hope you don't mind the open window,” said Mrs. Sappleton briskly; “my husband and brothers will be home directly from shooting, and they always come in this way. They've been out for snipe in the marshes to-day, so they'll make a fine mess over my poor carpets. So like you men-folk, isn't it?”

          She rattled on cheerfully about the shooting and the scarcity of birds, and the prospects for duck in the winter. To Framton it was all purely horrible. He made a desperate but only partially successful effort to turn the talk on to a less ghastly topic; he was conscious that his hostess was giving him only a fragment of her attention, and her eyes were constantly straying past him to the open window and the lawn beyond. It was certainly an unfortunate coincidence that he should have paid his visit on this tragic anniversary.

          “The doctors agree in ordering me complete rest, an absence of mental excitement, and avoidance of anything in the nature of violent physical exercise,” announced Framton, who laboured under the tolerably widespread delusion that total strangers and chance acquaintances are hungry for the least detail of one's ailments and infirmities, their cause and cure. “On the matter of diet they are not so much in agreement,” he continued.

          “No?” said Mrs. Sappleton, in a voice which only replaced a yawn at the last moment. Then she suddenly brightened into alert attention – but not to what Framton was saying.
        `, "French window = a glass door to the garden; moor = open, wild land; snipe = a small bird that lives in wet places; engulf = swallow up; treacherous = dangerous without looking it; bog, marsh = soft, wet ground; falteringly = with a voice that shakes; dusk = the time when it gets dark; bustle = move in a busy way; briskly = quickly and cheerfully; ghastly = horrible; stray = wander; labour under a delusion = believe something that's wrong; ailment, infirmity = small illness, weakness", { bred: true }),
        Spm(["What is Framton doing in this part of the country? How do you think he feels?", "He is there to rest his nerves, and his sister has given him letters to strangers. He is polite, nervous and uncomfortable from the first line."], ["Why does the niece ask whether he knows people there, and whether he knows anything about her aunt? Look back at part 1.", "On a first reading, it sounds like polite conversation. On a second reading, one sees that she's checking whether he can find out that her story isn't true."], ["What is horrible for Framton when Mrs. Sappleton talks about the shooting?", "He thinks that she has lost her mind from grief, and that she's waiting for three dead men."]),
        Les("The Open Window", "Part 3", `
          “Here they are at last!” she cried. “Just in time for tea, and don't they look as if they were muddy up to the eyes!”

          Framton shivered slightly and turned towards the niece with a look intended to convey sympathetic comprehension. The child was staring out through the open window with dazed horror in her eyes. In a chill shock of nameless fear Framton swung round in his seat and looked in the same direction.

          In the deepening twilight three figures were walking across the lawn towards the window; they all carried guns under their arms, and one of them was additionally burdened with a white coat hung over his shoulders. A tired brown spaniel kept close at their heels. Noiselessly they neared the house, and then a hoarse young voice chanted out of the dusk: “I said, Bertie, why do you bound?”

          Framton grabbed wildly at his stick and hat; the hall-door, the gravel-drive, and the front gate were dimly-noted stages in his headlong retreat. A cyclist coming along the road had to run into the hedge to avoid an imminent collision.

          “Here we are, my dear,” said the bearer of the white mackintosh, coming in through the window; “fairly muddy, but most of it's dry. Who was that who bolted out as we came up?”

          “A most extraordinary man, a Mr. Nuttel,” said Mrs. Sappleton; “could only talk about his illnesses, and dashed off without a word of good-bye or apology when you arrived. One would think he had seen a ghost.”

          “I expect it was the spaniel,” said the niece calmly; “he told me he had a horror of dogs. He was once hunted into a cemetery somewhere on the banks of the Ganges by a pack of pariah dogs, and had to spend the night in a newly dug grave with the creatures snarling and grinning and foaming just above him. Enough to make anyone lose their nerve.”

          Romance at short notice was her speciality.
        `, "convey = show, pass on; dazed = confused; twilight = the light between day and night; hoarse = rough (about a voice); headlong = very fast, without thinking; imminent = about to happen; mackintosh = raincoat; bolt = run away suddenly; cemetery = place where the dead are buried; romance = here: an exciting, invented story; at short notice = without time to prepare", { bred: true }),
        Note("In India, *pariah dogs* was a British expression for stray dogs. “My grandmother won't have that word in the house,” says Deepa. It comes from the Tamil name of a community that was treated as untouchable for centuries. An old text can be well written and still carry words that hurt people today. It's possible to notice both."),
        "### Who can you trust?\n\nThe trick works because we make the same mistake as Framton. We believe Vera because she's a child, because her voice “became falteringly human”, and because she gives us details: a white coat, a song, a brown spaniel. When the details turn out to be right, we think that the story must be right as well. That's how a good lie is built. It's nine parts true.\n\nEven her name is a joke. *Vera* looks like the Latin word for *true*.\n\nThe clues are there from the start. The very first adjective, **self-possessed**, comes back twice. The two questions in part 1 aren't small talk. And only the narrator, in the final sentence, tells us what we've been listening to. The word *romance* meant an invented story, not a love affair.",
        "### From notes to paragraph\n\nHere are two answers to the question *How does Saki make us believe the niece?* Both writers have understood the story.",
        { f: merket("Answer 1: on the way", [["Vera tells Framton that the three men are dead. She says that they went out three years ago and never came back.", "Retelling. The reader knows this."], ["She is very good at lying and that's why he believes her.", "A claim, but no evidence. *How* is she good at it?"], ["In the end they come back and he runs away. I think it's funny.", "An opinion without a reason."]], { hode: "Middle grade" }) },
        { f: merket("Answer 2: good", [["Saki makes the lie convincing by filling it with small, exact details.", "Answers the question in the first sentence."], ["Vera doesn't only say that the men are dead. She mentions a “white waterproof coat” and a “little brown spaniel”, details that nobody would think of inventing.", "Quotations woven into the sentence, with an explanation."], ["When the same coat and the same dog appear on the lawn, they work as proof, and we are as frightened as Framton.", "Shows the *effect* on the reader."], ["In this way, the story demonstrates how easily exact details are mistaken for truth.", "Lifts the paragraph from the story to an idea."]], { hode: "High grade" }) },
        "What separates them isn't the English. It is the word *how*.",
        Regel("Ask of every speaker in a story: How do they know this? What do they gain by saying it? And when you write, start with the answer, prove it with a few words from the text, and end with what it does to the reader.")
      ], oppg: [
        O(1, "Put the events in the order in which they *really* happen.\n\na) Framton runs away. b) The men go out to shoot. c) Vera tells the story about the tragedy. d) Framton's sister gives him letters. e) Vera invents the story about the dogs.", "d, b, c, a, e. (The men went out the same morning, not three years ago.)"),
        O(2, "Replace the old-fashioned words with modern ones.\n\na) He *endeavoured* to say something. b) My aunt will be down *presently*. c) The *caller* was nervous. d) He *bolted* out.", "For example: a) tried b) soon, in a minute c) visitor d) ran, rushed"),
        O(3, "The last sentence could have been: *She had been lying the whole time.* What would have been lost?", "The original doesn't say it directly. The reader has to work out what *romance* means and then look back at everything that has been said, and that makes the surprise bigger. The dry tone, as if inventing horror stories were an ordinary skill, is also what makes it funny."),
        O(4, "Compare the open windows in the two stories. What does each of them mean, and to whom?", "For Louise, the window is a way into a life of her own. She's alone with it, and what comes in is real, even if it lasts only an hour. In Saki's story, the window means nothing at all until Vera gives it a meaning. For Mrs. Sappleton it's a practical matter, and for Framton it's a door for the dead. In both stories, the open window makes us believe that something is on its way in."),
        W(5, "Write a paragraph of about 120 words that answers this question: *What makes the ending of “The Story of an Hour” so strong?* Use the pattern from Answer 2.", "The ending is strong because the last line can be read in two opposite ways. According to the doctors, Louise dies “of the joy that kills”, and everybody in the house will remember her as a loving wife. The reader has been in the room upstairs, however, and has heard her whisper “free, free, free!”. The word *joy* is therefore true, but not in the way that the doctors think: she has lost it, not found it. Chopin doesn't explain this. She lets the men have the last word and trusts us to protest. As a result, the reader feels what Louise must have felt, namely that nobody asked her.")
      ] },
      { navn: "Two poems about somewhere else", ferd: ["e11-dikt"], km: "KM13414 KM13413 KM13421", antall: [1, 0, 1, 0, 1], inn: [
        "Two poets have moved to a big city. Both of them come from an island. Both of their poems begin with something in a shop window.\n\nIn 1888, the Irishman W. B. Yeats was homesick in London when he saw a small fountain in a shop window and heard the sound of the water. About thirty years later, Claude McKay from Jamaica wrote a poem in which somebody stops in front of a fruit shop in New York.",
        "### Read three times\n\n**First for the sound.** Read aloud. Don't stop at words you don't know. **Then for the pictures.** What do you see, hear, smell? **Then for the meaning.** Now you may use a dictionary. Most people do it the other way round, and then the poem feels like an exam.",
        Les("The Lake Isle of Innisfree", "W. B. Yeats, 1890", `
          I will arise and go now, and go to Innisfree,
          And a small cabin build there, of clay and wattles made:
          Nine bean rows will I have there, a hive for the honey bee,
          And live alone in the bee-loud glade.

          And I shall have some peace there, for peace comes dropping slow,
          Dropping from the veils of the morning to where the cricket sings;
          There midnight's all a glimmer, and noon a purple glow,
          And evening full of the linnet's wings.

          I will arise and go now, for always night and day
          I hear lake water lapping with low sounds by the shore;
          While I stand on the roadway, or on the pavements gray,
          I hear it in the deep heart's core.
        `, "isle = island; arise = get up; wattles = thin branches woven together to make a wall; hive = a house for bees; glade = an open place in a wood; cricket = an insect that sings; glimmer = weak, shaking light; noon = twelve o'clock in the day; linnet = a small bird; lap = (of water) touch the shore softly; core = the middle, the innermost part", { dikt: true }),
        Les("The Tropics in New York", "Claude McKay, 1920", `
          Bananas ripe and green, and ginger-root,
          Cocoa in pods and alligator pears,
          And tangerines and mangoes and grape fruit,
          Fit for the highest prize at parish fairs,

          Set in the window, bringing memories
          Of fruit-trees laden by low-singing rills,
          And dewy dawns, and mystical blue skies
          In benediction over nun-like hills.

          My eyes grew dim, and I could no more gaze;
          A wave of longing through my body swept,
          And, hungry for the old, familiar ways,
          I turned aside and bowed my head and wept.
        `, "pod = the case that seeds grow in; alligator pear = an old name for avocado; parish = here: one of the districts of Jamaica; fair = a market or festival with prizes; laden = heavy with fruit; rill = a small stream; dewy = wet with drops in the morning; benediction = blessing; nun = a woman who lives in a convent; gaze = look for a long time; bow = bend down", { dikt: true }),
        Spm(["Where is the speaker in each poem? Which line tells you?", "In Yeats's poem he is in a city: “While I stand on the roadway, or on the pavements gray”. In McKay's poem he's outside a shop window in New York. The title says so, and line 5: “Set in the window”."], ["What do the two speakers do at the end?", "Yeats's speaker says for the second time that he'll go, and he still hears the water inside him. McKay's speaker turns away, bows his head and cries."]),
        "### The speaker isn't the poet\n\nThe voice in a poem is called **the speaker**. It may be close to the poet, as it probably is here, or it may be an old woman, a soldier or a dog. So write *the speaker says*, unless you have a good reason not to.",
        "### How sound makes meaning\n\nYeats's lines are long and slow, and then every fourth line is suddenly shorter: *And live alone in the bee-loud glade.* It's as if the poem comes to rest. In the last stanza, listen to the *l*-sounds in *lake water lapping with low sounds*. You can hear the water. The last line ends in three heavy beats, **deep heart's core**, and you can't say them quickly.\n\nMcKay does something else. His whole first stanza is a list. There's no verb that tells us what happens, only fruit, and fruit, and more fruit. The sentence doesn't stop at the end of the stanza. It runs on into *Set in the window*, and only then do we understand that there's glass between him and all this. When a sentence runs over the end of a line, it's called **enjambment**.",
        { tab: [["", "Yeats", "McKay"], ["Starts with", "a plan: *I will arise and go now*", "a sight: *Bananas ripe and green*"], ["Senses", "mostly sound: bees, cricket, water", "first sight, then the whole body: *hungry*"], ["Home is", "a place to be alone", "a place with fairs, prizes and *familiar ways*"], ["Images", "*peace comes dropping slow*", "hills like nuns, a sky that blesses them"], ["The turn", "stanza 3: he's on a pavement", "stanza 3: he can't look any more"], ["Ends", "with a sound he carries inside", "with tears"]], t: "Comparing isn't two descriptions side by side. Choose the same points for both." },
        "A good comparison finds a likeness first and then the difference that matters. *Both speakers are in a city and long for an island. But Yeats's speaker still says “I will”. McKay's doesn't say that he will go anywhere.* Yeats could take a train and a boat. McKay had left for the United States in 1912, and he never lived in Jamaica again. We mustn't use a biography as an answer key, but it can help us to ask better questions.",
        Feil("“The poem is about a man who misses home. It has three stanzas and it rhymes.”", "“The poem has three stanzas, **and each of them moves closer to the speaker**: from the fruit, to the memory, to his own body.” (Count things only when you can say what they do.)"),
        "### Songs are poems with a partner\n\nLyrics work together with rhythm, voice and instruments. The part that comes back is called the **chorus** or the **refrain**, and it carries the message. Watch what happens to it the last time.",
        Les("Seat 14", "Song lyrics, written for this book", `
          You had the window, I had the aisle,
          You said, “It's quicker by about a mile.”
          I've done this road since I was three.
          There's always been a space by me.
          *Keep it, keep it, keep it warm,*
          *There's one more stop before the storm.*

          They sold the bus, they closed the line,
          They put a car park where there was a sign.
          I drive alone, the radio's on,
          I've got a seat for what is gone.
          *Keep it, keep it, keep it warm,*
          *There's no more stops before the storm.*
        `, "aisle = the open way between rows of seats; mile = 1.6 kilometres", { dikt: true }),
        "One word is new in the last line, and the whole song tips over. *One* has become *no*. (A teacher would prefer *there are no more stops*. A singer wouldn't.)",
        Note("In 1937, the teacher Abel Meeropol published a poem about lynching, the murder of Black Americans by mobs. Billie Holiday recorded it in 1939 as *Strange Fruit*. The words describe a beautiful southern landscape with trees, and the fruit on them is dead bodies. She sang it slowly, almost without moving. If you choose to listen to it, notice how little the music does. The gap between the calm sound and the terrible picture is the point."),
        Gjor("Choose lyrics in English that you know well. Write down what they say without the music. Then listen, and find one place where the music agrees with the words and one place where it says something else."),
        Regel("Read for sound, then for pictures, then for meaning. Look at the line breaks, the rhythm, what is repeated and where it changes. In a comparison, use the same points for both texts, and end with the difference that matters most.")
      ], oppg: [
        O(1, "Yeats (Y), McKay (M) or both (B)?\n\na) The poem begins with a plan. b) The first stanza is full of fruit. c) Lines 1 and 3 rhyme, and so do lines 2 and 4. d) The speaker cries at the end. e) The speaker hears water all day and all night. f) The speaker stands in a city.", "Y: a, e. M: b, d. B: c, f."),
        O(2, "Who is it that is speaking here, the poet or the speaker? Rewrite the sentences so that they're safe.\n\na) “McKay cries in front of a shop.” b) “Yeats has nine rows of beans.”", "a) The speaker cries in front of a shop. b) The speaker dreams of nine rows of beans. (He doesn't have them. He says *will I have*.)"),
        O(3, "Find an example of each of these in one of the poems.\n\na) enjambment b) a list c) repetition d) a picture that you can hear", "For example: a) “bringing memories / Of fruit-trees laden” b) the fruit in McKay's first stanza c) “I will arise and go now” or “peace … peace”, “dropping … Dropping” d) “lake water lapping with low sounds by the shore”, “bee-loud glade”, “low-singing rills”"),
        O(4, "Which of the two speakers is the lonelier? Write a short comparison (80–120 words) with at least one quotation from each poem.", "For example: Yeats's speaker wants to be lonely. On his island he plans to “live alone in the bee-loud glade”, and it sounds like a reward. McKay's speaker, on the other hand, longs for “the old, familiar ways”, and a way is something you share with others. When he looks at the fruit, he remembers fairs and hills like nuns, a whole community. Around him in New York there must be thousands of people, but nobody in the poem notices that he weeps. He is therefore the lonelier of the two, although only Yeats uses the word *alone*."),
        W(5, "Write a poem of eight to twelve lines with the title “___ in ___”, for example “Snow in Lagos” or “The North Sea in Berlin”. Somebody sees, hears or smells something that belongs to another place. Then write three sentences about one choice you made.", "**Pine in Singapore** · The cleaner wipes the lift with something green. / Fourth floor. Fifth. / My father has just come in from the shed / with snow on his jacket and his arms full of wood, / and he says, shut the door, you're heating the garden. / Sixth. / A woman gets in with a small dog. / Somebody has to say something about the weather. · I wanted the memory to happen between two floors, so I let the numbers of the floors break into it. The father speaks without quotation marks because he is in the speaker's head. I don't say that the speaker is homesick. I hope that the last line does it.")
      ] },
      { navn: "Camera, sound and rules", ferd: ["e11-film"], km: "KM13421 KM13413", antall: [1, 1, 1, 1, 1], inn: [
        "On Thursday the link arrives. Before you watch anything, Ikenna gets hold of the script. *Quay Lane* is set in a small English harbour town. This is where the word turns up, eleven minutes into the film.",
        Les("Quay Lane", "Extract from the screenplay by Dionne Clarke. The film is invented for this book", `
          **INT. IVY'S KITCHEN – NIGHT**

          *Rain on the window. A table set for four. IVY (70s) stirs a pot. A radio murmurs. There are three people in the room: Ivy, her daughter RUTH (40s) and MR HALE (30s), the new teacher, holding his wet hat as if it might go off.*

          **RUTH:** Mum, this is Mr Hale. His car's in the ditch.

          **IVY** (*without turning*): Then he's hungry.

          *Mr Hale looks for somewhere to be. He reaches for the chair by the door.*

          **IVY:** Sit. Not there. That's the lefrum.

          *He lets go as if it were hot. CLOSE ON: the chair. No dust. In front of it a plate, upside down.*

          **MR HALE:** I'm so sorry. Is it … was it somebody's?

          *Ruth looks at her mother. Ivy turns down the radio. We hear the rain, a clock, a spoon.*

          **IVY:** Do you take pepper, Mr Hale?
        `, "INT. = interior, indoors; stir = move round with a spoon; murmur = speak very quietly; go off = here: explode; ditch = a long hole beside a road"),
        "### What the camera says\n\nA film is made of **shots**. A shot is what we see between two cuts. How near the camera is, and where it stands, decides what we feel.",
        "In the script, the whole question of the film is in four words: *No dust* and *upside down*. The camera goes in close on a chair and a plate, and we understand that somebody takes care of this place every day. Nobody has to say so.",
        { f: ruter(RUTER), t: "Six frames that could come from *Quay Lane*. The camera never just shows. It chooses." },
        "### What the sound says\n\nSound that the characters can hear is **diegetic**: the rain, the radio, the clock. Sound that is only for us, such as violins on a beach, is **non-diegetic**. A **voice-over** is usually non-diegetic as well. Directors love to play with the border between them. A song fills the cinema, somebody turns a knob, and we discover that it was coming from a car radio.\n\nWhen Ivy turns down the radio, three small sounds are left. Silence in a film is never empty. It says: *listen now*.",
        "### What the cut says\n\nPut two shots next to each other, and the viewer makes a connection. A face, then a plate of soup: he's hungry. The same face, then a coffin: he's grieving. The Russian film-maker Lev Kuleshov tried this out around 1920, and it still works. **Cross-cutting** jumps between two places at the same time. *The bomb is ticking. The hero is stuck in traffic. The bomb is ticking.* Short shots make our hearts beat faster. A long shot without a cut, a **long take**, makes us wait together with the people in it.",
        { f: kjede([["Medium shot", "Ivy: “Not there.”", BLAA], ["Close-up", "the chair, no dust", FAG], ["Close-up", "Ruth's face", LILLA], ["Medium shot", "“Do you take pepper?”", GRAN]], { h: 144 }), t: "Cut out the third picture, and the scene is about a rude old woman. With it, it's about a secret." },
        "### What the rules say\n\nIn a game, you don't just watch. You do things, and the rules decide what you *can* do. So the rules tell a story too. If you always have too little food, the game is about scarcity, even if nobody says so. We say that **the mechanics carry the meaning**.\n\nIn *Papers, Please* (Lucas Pope, 2013), you play a border guard who checks passports in an invented country. You're paid for each correct decision, and your family gets cold if you're slow. After an hour you may notice that you've stopped looking at people's faces. No speech about bureaucracy could have done that to you. In *Never Alone* (2014), made together with Iñupiat storytellers in Alaska, a girl and a fox can't get far without each other. The idea that we depend on one another isn't written on the wall. It's in your hands.",
        { tab: [["Look at", "Ask", "Useful words"], ["Picture", "How near? From where? What's left out?", "close-up, long shot, low angle, point of view"], ["Light and colour", "What's bright, and what's in the dark?", "contrast, shadow, warm, cold"], ["Sound", "Who can hear it? When does it stop?", "diegetic, non-diegetic, voice-over"], ["Cutting", "What comes just before and after?", "cut, cross-cutting, long take"], ["Rules (games)", "What do you have to do? What can't you do?", "mechanics, choice, goal, reward"]], t: "Five questions for a screen. You never need all of them at once." },
        "### One scene is enough\n\nThe most common mistake is to write about the whole film. Two hours don't fit on one page. Choose **one** scene, and use the same steps as with a short story: what, how, effect.",
        Feil("“The film was really good, and the scene in the kitchen was creepy because of the music and stuff.”", "“When Ivy turns down the radio, the only sounds left are rain, a clock and a spoon. **The sudden quiet makes us feel, like Mr Hale, that we have touched something we shouldn't have.**”"),
        Regel("Choose one scene. Say what we see or hear, use the technical term, and explain what it does to us. In a game, start with what the player has to *do*.")
      ], oppg: [
        O(2, "What would you call the sound in each example, diegetic or non-diegetic?\n\na) Ruth's phone rings in her pocket. b) A low cello while Mr Hale walks home alone. c) The narrator says: “That was the last winter.” d) A band is playing at a wedding, and the guests dance.", "a) diegetic b) non-diegetic c) non-diegetic (none of the characters can hear it) d) diegetic"),
        O(3, "Read the screenplay again. Find three things the writer *shows* us without saying them. Explain how she does it.", "For example: Mr Hale is nervous (he holds the hat “as if it might go off”). · Somebody looks after the chair every day (no dust, a clean plate). · Ruth knows something (she looks at her mother instead of answering). · Ivy is kind in her own way (“Then he's hungry”)."),
        O(4, "Think of a game, on a screen or on a table. What do the rules say about the world? Write six to eight sentences, and use the word *mechanics*.", "For example: In *Monopoly*, everybody starts with the same amount of money. After an hour, one player owns nearly everything, and the others are only waiting to lose. The mechanics reward the player who's already rich: with more streets, you earn more, and then you can buy more. There's no rule for helping somebody. We often say that the winner was clever, but the dice decided a lot of it. So the game can be read as criticism of a market without limits. That's close to what its earliest version was meant to be: Elizabeth Magie, who patented *The Landlord's Game* in 1904, wanted to show what happens when a few people own the land."),
        W(5, "Rewrite ten lines from part 3 of “The Open Window” as a screenplay. Choose the shots and the sound. Then explain in four sentences how you let the audience believe in ghosts.", "**INT. DRAWING ROOM – DUSK** · *CLOSE ON: VERA. She has stopped smiling. Her eyes are fixed on something behind us. The clock stops ticking.* · **MRS SAPPLETON** (*off, brightly*): Here they are at last! · *POINT OF VIEW, FRAMTON: the open window. A grey lawn. Three figures, far away, without a sound. A white coat.* · *CLOSE ON: Framton's hand, feeling for his stick.* · **A VOICE** (*hoarse, singing*): I said, Bertie, why do you bound? · Vera's face comes before the men, so that the audience is afraid before it has seen anything. The point-of-view shot puts us in Framton's chair. I've taken away the sound of footsteps, because ghosts don't make any, and Saki writes that the men come “noiselessly”. We never see Mrs Sappleton and the men in the same picture until Framton has gone.")
      ] },
      { navn: "On the desk: A chair by a door", ferd: [], km: "KM13414 KM13421 KM13407", inn: [
        "The whole team watches *Quay Lane* on Thursday evening, in three time zones. It's a slow, quiet film with a lot of rain. This is what a newspaper wrote about it when it came out.",
        Les("A seat for the sea", "Film review from *The Harbour Post*, October 2019 (invented)", `
          ★★★★☆

          Not much happens in *Quay Lane*. A teacher drives his car into a ditch, is given soup, and comes back the next week for more. By the end he knows that the family lost a husband and father, Desmond, at sea twenty-two years ago. So do we, although nobody has actually told us.

          Dionne Clarke's script trusts its audience, and Ivy, who rules her kitchen like a ship's captain, is a wonderful creation. The best thing in the film, though, is a piece of furniture. By the kitchen door stands an empty chair, with a plate in front of it that is washed every day and never used. When the poor teacher tries to sit down, he is told that it is “the lefrum”. The word is never explained, and I had to look it up when I got home. My dictionary claims that it is something in a field, which can hardly be right. It is probably a family word for an old chair.

          The meaning is clear all the same. This is a memorial. Desmond's chair is Desmond's grave, and Ivy sits beside it every evening because the sea never gave her another one. In the film's finest moment, she lays her hand on the back of it in passing, as if it were a shoulder.

          I have one complaint. After ninety-four minutes of near-perfect calm, the film ends with a scene that does not belong. There is a knock at the door. Outside stands a boy whom we have never seen before, soaking wet and holding a bicycle wheel. Ivy looks at him, and she smiles for the first time in the film. Cut to black. Who is he? What has he got to do with Desmond? A film that knows so much about loss should have ended with the chair.
        `, "memorial = something that helps us to remember the dead; soaking wet = very wet; loss = losing somebody or something; in passing = while walking by", { bred: true }),
        Spm(["What does the reviewer think that the chair means? What evidence does the review give?", "That it's a memorial to Desmond, who was lost at sea. The evidence: the plate is washed every day and never used, and Ivy touches the back of the chair as if it were a shoulder."], ["What doesn't fit the reviewer's interpretation? What does the reviewer do about it?", "The last scene with the wet boy, and Ivy's first smile. The reviewer doesn't change the interpretation, but says that the *film* has made a mistake."]),
        "A good interpretation has to cover the details that are easy, and also those that are awkward. If one scene doesn't fit, there are two possibilities. Either the artist has made a mistake, or the interpretation has. It's wise to try the second one first.",
        { f: samtale([["Winnie", "I cried. I'm not ashamed."], ["Ikenna", "So it's a chair for dead people. That's … sad, but it's a definition."], ["Ngaire", "Is it? P. J. laughed. For a long time. You don't laugh like that about a grave."], ["Bronagh", "Trainee, what did you make of the boy?"]]), t: "The team chat, Thursday 30 September, 22.40 in Leeds." },
        "Meanwhile, Deepa has been playing.",
        epost({ fra: "Deepa Menon", til: "The Word Desk", emne: "Nine Benches: a report from a wet person", dato: "Friday 1 October 2027, 08.15", tekst: `
I have now drowned four times.

You've got a rowing boat with nine benches. It's night. You row along a coast, and people stand on the rocks and call. You can take them on board, or leave them. Everybody weighs something and everybody has a story. There's no music, only oars, wind and voices.

At the start, an old woman's voice says one thing: “Eight and the lefrum.” That's all. The game never says it again. It doesn't stop you from filling all nine benches either. You just get a feeling that somebody is disappointed in you.

I asked on the forum why you should keep one empty. I got fifty-two answers. Forty-nine said DON'T FILL THE LEFRUM. Three said “no spoilers”. One very helpful person has written a wiki page where it says that *lefrum* means “an empty inventory slot”.

I haven't seen the ending yet. I'll row on.

Deepa

PS It's really good. I hate it.` }),
        { tab: [["", "The film", "The game"], ["What is empty?", "a chair by the kitchen door", "one of nine benches in a boat"], ["Who says the word?", "Ivy, in her seventies", "an old woman's voice"], ["Is it explained?", "no", "no"], ["What do people outside say?", "“an old chair”", "“an empty inventory slot”"], ["What do we *feel*?", "that it matters", "that it matters"]], t: "Both explanations describe what the thing *is*, and not what it's *for*." },
        "“An old chair” and “an empty slot” are both reasonable guesses. Each of them fits one text. But try the substitution test: *Every family needs an old chair. Every family needs an empty inventory slot.* A definition that works in only one place isn't a definition yet. It's a description of a place.",
        "On Friday, Bronagh writes a new line on the board, in pencil: *Something kept empty on purpose. By whom? For whom?*",
        "### Test yourself\n\nHere everything is mixed. Decide for yourself what kind of question it is."
      ], oppg: [
        O(1, "Match the term with the example: *symbol, irony, enjambment, close-up, diegetic sound.*\n\na) “memories / Of fruit-trees” b) a plate that fills the whole screen c) “the joy that kills” d) an open window that means freedom e) the radio in Ivy's kitchen", "a) enjambment b) close-up c) irony d) symbol e) diegetic sound"),
        O(2, "Retelling (R), analysis (A) or interpretation (I)?\n\na) Mr Hale's car ends up in a ditch. b) The camera is placed low, so that Ivy fills the picture. c) The chair shows that Ivy hasn't stopped hoping. d) The poem's last line has three stressed syllables in a row. e) Framton runs out through the gate.", "R: a, e. A: b, d. I: c."),
        O(3, "Rewrite the last sentence of the review so that it's politer and more careful. Use hedging.", "For example: For a film that seems to know so much about loss, it might perhaps have been stronger to end with the chair."),
        O(4, "Write an answer to the reviewer (100–150 words). Suggest an interpretation in which the last scene *does* belong. Use evidence from the script and the review.", "For example: Your review of *Quay Lane* is generous, but I would suggest that the last scene is the key to the film. If the chair were only a memorial, Ivy would have no reason to be happy when a stranger knocks. Yet she smiles for the first time. Look at the opening as well. When Ivy hears that Mr Hale's car is in the ditch, she doesn't ask who he is. She says: “Then he's hungry.” The kitchen seems to be a place for people who come in from the rain. The boy may have nothing to do with Desmond, and perhaps that is exactly why he is there. (There are other possible answers. What matters is that the interpretation covers both the chair and the boy.)"),
        O(5, "The reviewer says that the film explains the loss of Desmond “although nobody has actually told us”. The game doesn't explain its rule either. Discuss: when does it make a story stronger to leave something out, and when does it only make it unclear? Use at least two texts from this chapter.", "For example, points for a good answer: Leaving something out makes the reader do a part of the work, and what we work out ourselves feels truer. Chopin never says that the doctors are wrong, and Saki never says directly that Vera lied. In both cases, there's enough in the text to find the answer. It becomes unclear when there isn't enough evidence, or when the reader doesn't see that something is missing. In *Nine Benches* the voice is heard only once, and many players would probably miss it. On the other hand, fifty-two people cared enough to answer Deepa.")
      ] }
    ],
    sam: [
      "**Short stories:** Ask who tells the story, where we are, what comes back and how it ends.",
      "**Three levels:** *Retelling* says what happens, *analysis* says how it's done, and *interpretation* says what it means. Keep the first one short.",
      "**Irony:** The text says one thing and means another. With dramatic irony, we know more than the characters.",
      "**Poems:** Sound, pictures, meaning, in that order. The voice is called *the speaker*.",
      "**Comparing:** Use the same points for both texts. Find the likeness first, and then the difference that matters.",
      "**Film and games:** What do we see, hear and do, and what does it do to us? One scene is enough.",
      "**A good interpretation** also covers what doesn't seem to fit."
    ], samf: sluttside(["What is the difference between analysing and interpreting?", "Why does Vera ask Framton whether he knows people in the village?", "Which of the two poems would you rather have written? Why?", "What is the difference between diegetic and non-diegetic sound?", "What does it mean that “the mechanics carry the meaning”?", "What do we know about the word *lefrum* now that we didn't know a week ago?"], ["Three levels", trapp([["What happens?", "retelling: short", GRAA], ["How is it done?", "analysis: with technical terms and quotations", BLAA], ["What does it mean?", "interpretation: a claim that needs evidence", FAG]])], ["Questions for any story", felt([["Who?", "narrator, speaker, camera", BLAA], ["Where?", "setting, light, sound", GRAN], ["Again?", "symbols, refrain, rules", LILLA], ["And then?", "the turn and the ending", FAG]], { kol: 2, h: 96 })])
  }]);
}];
