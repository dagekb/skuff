/* Engelsk 10, kapittel 4: Reading the Wall */
BOKER["engelsk-10"].mer = [...(BOKER["engelsk-10"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, GULL, GRAN, BLAA, RUST, LILLA, HVIT, BLEKK, BUNN, r, tx, s, c, el, p, g, pil, fig, lys, brekk, linjer, folk, mur, gravst, SERIF, scene, utkast, kjede, felt, spalter, soyler, setning, skala, Les, Del, Spm, ark, merket, epost, samtale, hoyt, sluttside, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-10"].verktoy();
  // Merkelappen på hansken
  const lapp = () => fig(900, 250, r(0, 0, 900, 250, BUNN) + s("M60 40Q120 20 196 76", "#8a6238", 4) + p("M170 50H800V214H170L130 132Z", "#f3e6c2", `stroke="#c9a273" stroke-width="3"`) + c(172, 132, 11, BUNN, `stroke="#c9a273" stroke-width="3"`) + tx(214, 92, "LOST PROPERTY", { s: 27, a: "start", v: 800, f: RUST }) + s("M214 106H770", "#c9a273", 2) + linjer(214, 142, ["1 glove, leather, brown, LEFT", "Found on bus 46, 4 June"], { s: 27, a: "start", v: 500, font: SERIF, mellom: 42 }), "En merkelapp av papir: Lost property. 1 glove, leather, brown, left. Found on bus 46, 4 June.", 620);
  // Fire bilder fra en film, 2 x 2
  const film = () => {
    const ramme = (i, n, t, inni) => { const x = 10 + (i % 2) * 445, y = 10 + Math.floor(i / 2) * 292; return g(x, y, 1, inni) + r(x, y, 435, 226, "none", 2, `stroke="${NATT}" stroke-width="4"`) + tx(x + 4, y + 256, `${n}  ${t}`, { s: 22, a: "start", v: 750 }); };
    const fat = (x, y, a, b) => el(x, y, a, b, "#f6f1e4") + el(x, y, a * .62, b * .62, "#e3dac4");
    const en = r(0, 0, 435, 226, "#8a7a63") + r(0, 150, 435, 76, "#5f4c3a") + r(30, 24, 70, 84, "#c9d6d8") + s("M65 24V108M30 66H100", "#6f5c45", 5) + p("M34 150H401L425 196H10Z", "#a9773f") + r(24, 196, 10, 30, "#6d4a28") + r(401, 196, 10, 30, "#6d4a28") + [...Array(6)].map((_, i) => fat(66 + i * 60, 160, 19, 5) + fat(56 + i * 64, 182, 21, 6)).join("") + folk(396, 128, .9, { hud: "#5b3a28", haar: "#1c1512", kl: "#33454f" });
    const to = r(0, 0, 435, 226, "#a9773f") + s("M0 60H435M0 140H435M0 200H435", "#8f6230", 3) + el(180, 116, 122, 92, "#e9dfc9") + el(180, 116, 106, 79, "#f8f4e9") + el(180, 116, 70, 52, "#eee6d3") + r(330, 50, 9, 130, "#a4adb1", 4) + el(334, 44, 17, 25, "#b9c1c5") + p("M435 226V120Q392 104 352 128Q336 138 344 150Q354 158 374 150L356 170Q350 186 366 188L388 226Z", "#5b3a28");
    const tre = r(0, 0, 435, 226, "#5f4c3a") + r(60, 74, 316, 78, "#a9773f", 3) + [...Array(6)].map((_, i) => c(92 + i * 50, 92, 14, "#f6f1e4") + c(92 + i * 50, 134, 14, "#f6f1e4") + r(82 + i * 50, 40, 20, 20, "#3f3126", 3) + r(82 + i * 50, 166, 20, 20, "#3f3126", 3)).join("") + el(342, 176, 26, 15, "#33454f") + c(342, 174, 12, "#1c1512");
    const fire = r(0, 0, 435, 226, "#161b20") + c(300, 118, 76, "#3a2f22") + c(300, 118, 46, "#5c4526") + r(293, 116, 14, 50, "#d9cfb4", 2) + p("M300 84Q314 104 300 116Q286 104 300 84Z", "#ffcf5c") + r(270, 166, 60, 7, "#4b3a26", 2) + p("M30 226V40H110V226Z", "#0d1013") + s("M112 40V226", "#6b5a3c", 3);
    return fig(900, 584, r(0, 0, 900, 584, BUNN) + ramme(0, 1, "Wide shot", en) + ramme(1, 2, "Close-up", to) + ramme(2, 3, "High angle", tre) + ramme(3, 4, "Darkness", fire), "Fire filmbilder. 1: Et langt bord med tolv tallerkener og én mann ytterst. 2: Nærbilde av en hånd som retter på en skje ved en tom tallerken. 3: Bordet rett ovenfra med mannen som en liten prikk. 4: Mørke, med ett stearinlys og en dør på gløtt.");
  };
  // Gjennomsnitt og median: ti søyler
  const lonn = () => fig(900, 300, r(0, 0, 900, 300, BUNN) + [...Array(9)].map((_, i) => r(40 + i * 62, 238 - 12, 46, 12, BLAA, 2)).join("") + r(40 + 9 * 62, 26, 46, 212, FAG, 2) + s("M24 238H670", GRAA, 3) + s("M24 206H670", GULL, 4, `stroke-dasharray="10 9"`) + tx(312, 270, "nine employees: 30,000 each", { s: 21, v: 650 }) + tx(621, 270, "the boss", { s: 21, v: 650, f: FAG }) + tx(684, 44, "530,000", { s: 23, a: "start", f: FAG }) + tx(684, 206, "mean: 80,000", { s: 23, a: "start", f: "#7a5200" }) + tx(684, 244, "median: 30,000", { s: 23, a: "start", f: BLAA }), "Ti lønninger. Ni ansatte tjener 30 000 pund hver, og sjefen tjener 530 000. Gjennomsnittet er 80 000, men medianen er 30 000.");
  return ut([{
    navn: "Reading the Wall", f: scene(4),
    laer: ["Interpret a story and prove that your reading makes sense", "Notice when a narrator isn't telling you everything", "Read poems, speeches and film scenes slowly enough to see how they work", "Find out who wants something from you, and how they are trying to get it", "Pass on something you have read or seen to people who haven't"],
    inn: [
      Del("What a name is for", "Thursday 12 August 2027, the harbour café", "Morning", `
        Anton's chair was empty again, so nobody wanted to go into the hall. They sat outside the café instead, six people and a pot of tea, and looked at Saleh's phone.

        “My daughter found it,” he said. “In the biscuit tin.”

        It was a photo of a photo. A young man was standing in front of a door in South Shields with one hand in his pocket. He looked as if somebody had just told him to look serious. On the back, in pencil, it said *Said*.

        “That's all?” asked Idris.

        “That's all anybody wrote. My granddad's brother. My dad used to say that he'd gone to sea and forgotten to come back.” Saleh put the phone face down on the table. “As if he'd left his umbrella.”

        “You know his name, at least,” said Philippa carefully.

        “I know *half* of it. If you go looking for a man called Said in an English archive, pet, you'll need a chair.”

        “It's the same with ours,” said Sahra. “People keep writing to me as *Miss Jama*. But Jama isn't my family name. We don't have them. Jama is my father. I'm Sahra Jama Farah: me, my father, my grandfather. And my great-grandfather's brother was Abdi Jama, because *his* father was called that.” She drew three small boxes on the paper tablecloth and put arrows between them. “You don't get a name from us like a coat that everybody has worn. You carry the people who came before you. So if somebody writes you down wrong, they haven't just lost you. They've lost the way back.”

        Philippa wrote that down, too.

        “So that's two,” said Live. “Said and Abdi Jama. There were eleven.”

        “Eleven names would leave us three words,” said Geir, who had been counting on his fingers. “Nobody can say anything in three words.”

        Nobody laughed. Sahra took the pen again, and this time she didn't draw anything. She wrote on the tablecloth until there was no more white in front of her, crossed out most of it, and tore off what was left.

        “There,” she said. “Fifteen. I've saved you ten.”
      `, "pot of tea = kanne te; pencil = blyant; umbrella = paraply; face down = med forsiden ned; archive = arkiv; carry = bære; tablecloth = duk; cross out = stryke over; tear (tore) off = rive av; serious = alvorlig"),
      { f: kjede([["Sahra", "her own name", LILLA], ["Jama", "her father's name", GRAN], ["Farah", "her grandfather's name", BLAA]], { h: 130 }), t: "A Somali name is a short family tree. The father's name isn't a surname, so call her *Sahra*, not *Miss Jama*." },
      { f: utkast(4, "Thursday 12 August", "Eleven men died here. They had names. We don't know them all, and we should.", { av: "Written by Sahra, on a tablecloth" }), t: "Draft 4. Fifteen words, and not one of them is difficult." },
      Spm(["What does Sahra mean by “They've lost the way back”?", "A Somali name tells you who somebody's father and grandfather were. If it's written down wrong, the family can't be found again."], ["Saleh says that his father talked about Said “as if he'd left his umbrella”. What does the comparison tell us about Saleh's family?", "For example: They made it sound small and a little funny because it hurt. They didn't know how to talk about it."], ["Count the *we*s in Draft 4 and compare it with Draft 3. What has changed?", "There are two (“We don't know them all, and we should”). Draft 3 had none. Now somebody takes responsibility, and the men are called *men*, not *crew members*."])
    ],
    del: [
      { navn: "Between the lines", ferd: ["e10-skjonn"], km: "KM13378 KM13377", antall: [1, 1, 1, 0, 0], inn: [
        "This story is told by somebody who says that she's honest. Read it once for the pleasure of it. Then read it again, and look for the places where you believe the *things* in the story more than you believe *her*.",
        Les("Lost Property", "A short story", `
          The first thing you should know about me is that I'm honest. You have to be, in Lost Property. People come in here and tell you that they've lost a phone, and you could easily say no, sorry, and have a phone. I've never done that. I want that to be clear, because of the glove.

          It's a summer job. Dublin, the bus station, the room at the end, past the toilets. There's a counter, a bell and four hundred umbrellas. I could have worked at the beach café with Róisín and the others, but I didn't want to. They said there wasn't room for one more, which was lucky, because I'd already decided.

          Mr Devlin came in on the first Tuesday in June. He was about eighty, and he was wearing a coat, although it was twenty-three degrees. He rang the bell, although I was standing right behind it.

          “I've lost a glove,” he said. “Brown. Leather. The left.”

          I looked. I really did. It wasn't there, and I told him so.

          “Ah well,” he said. “I'll try again next week.”

          And then he didn't go. He asked what the strangest thing we had was, and I showed him the wedding dress, and he told me about the time his wife had left a live hen on the number 46. It took half an hour. Not that I was counting.

          The glove came in on the Thursday. One of the drivers had found it under a seat. Brown, leather, left. I wrote a label for it and put it on the shelf.

          On Tuesday he rang the bell.

          “Any sign of it?”

          Now, I'd like to explain. It was a busy morning. There was a woman with a suitcase. I can't keep four hundred umbrellas in my head *and* every single glove.

          “Not yet,” I said.

          So he told me what had happened to the hen.

          The week after that, I moved the glove to the counter, down with the watches and the glasses, because it's drier there. In July he brought biscuits. He talked about Nuala, his wife, who'd had small hands and a big voice, and I told him about Róisín, just a few things, nothing important. He said that when he was sixteen, he'd eaten his lunch in a church for a whole year, because nobody could ask him in there why he was on his own. I said that was very sad for him. I said that I eat mine in the storeroom, because of the light.

          There's no window in the storeroom. I only noticed that after I'd said it.

          In August I did think about it. I thought: I finish here on Friday week. I thought: If he'd got his glove in June, he'd have said thank you and gone home, and that would have been that. He'd have had a glove. So really, if you look at it from his side, it was better like this.

          The last Tuesday, he came in at ten. He didn't ring the bell.

          “Last week, is it?” he said.

          “Yes.”

          “No sign of it, I suppose.”

          I'd been going to say that it had turned up that very morning, what are the chances. I'd practised it on the bus. Instead I reached down, took it out and put it on the counter, and we both looked at it. It still had the label on, with the date.

          He read it. He took his time over it, like somebody reading a menu when they already know what they want.

          “Well,” said Mr Devlin. He put his hand in his coat pocket, took out the other one, the right, and laid it down next to it. “You'd better have the pair of them, so. It'd be a shame to split them up now.”

          I couldn't think of anything to say. That doesn't happen to me.

          “That counter's got a glass front, love,” he said. “I've been looking at that glove since the middle of June.”

          He did up his coat. There was a café across the road, he said. They did a very bad scone. He was usually there on Tuesdays, about four, once people were out of school.

          I told him that I'd have to check. I'm quite busy in the autumn.

          I was there at ten to.
        `, "lost property = hittegods; counter = disk; bell = bjelle; hen = høne; label = merkelapp; shelf = hylle; storeroom = lager; turn up = dukke opp; pair = par; shame = synd, skam; on his own = alene; do up = kneppe igjen; so = da, altså (irsk, til slutt i setningen); Róisín = /Rå-sjin/; Friday week = fredag om en uke"),
        { f: lapp(), t: "The label. Compare the date with what she tells Mr Devlin." },
        Spm(["What happens in the story? Tell it in three sentences.", "For example: An old man comes to a lost property office every week to ask for a glove. The girl who works there finds it, but doesn't tell him, because she wants him to keep coming. On her last Tuesday she gives it to him, and he turns out to have known all along."], ["Find three places where the narrator gives an excuse. What is really going on?", "For example: “They said there wasn't room for one more, which was lucky” (she wasn't invited). “It was a busy morning” (she didn't want to give the glove back). “Because of the light” (she eats alone, and there's no window)."], ["When did you understand that Mr Devlin knew? Read the text again and look for signs before he says it.", "For example: He goes on coming for a whole summer. He tells her about eating his lunch in a church, as if he has understood her. And on the last day, he doesn't ring the bell."]),
        "### Plot and theme\n\nThe **plot** is what happens. A girl hides a glove. The **theme** is what it's about underneath: loneliness, and how two people can look after each other without admitting it. You can tell the plot in a sentence. The theme you have to argue for.",
        "### Can you trust the narrator?\n\nThe girl is an **unreliable narrator**. She doesn't exactly lie to us, but she explains a little too much. Writers do this on purpose. They let you see past the person who is talking.",
        { tab: [["Look for …", "In the story"], ["somebody who tells you how honest they are", "“The first thing you should know about me is that I'm honest.”"], ["an explanation nobody asked for", "“Now, I'd like to explain.”"], ["facts that don't fit", "The storeroom has no window."], ["a very short sentence after a long excuse", "“I was there at ten to.”"]], t: "The last line is the only thing she tells us without an excuse." },
        "### What they aren't saying\n\nPeople in good stories hardly ever say what they mean. That is called **subtext**. When Mr Devlin says that the café has a very bad scone, he isn't reviewing the scone. He is saying: *Come and sit with me. You don't have to eat alone.*\n\n### How to prove it\n\nAn interpretation isn't a guess. You need three things, in this order.",
        { f: kjede([["Claim", "what you think", FAG], ["Evidence", "words from the text", BLAA], ["Explanation", "how they show it", GRAN]], { h: 130 }), t: "The last box is the one people forget." },
        { f: merket("Is the glove just a glove?", [["The glove can be read as a symbol of the two main characters.", "*Claim.* Somebody could disagree."], ["Mr Devlin gives her the right one too and says: “It'd be a shame to split them up now.”", "*Evidence.* A short quote, copied exactly."], ["One glove on its own is no use to anybody, and neither the girl nor Mr Devlin is doing well alone. When he gives away the pair, he isn't really talking about gloves. He is telling her that the two of them belong together on a Tuesday.", "*Explanation.* This is where the thinking is. It's longer than the quote."]]) },
        Feil("The story is about a glove. I think it's a nice story, because it's exciting and easy to read.", "The story is about a girl who hides a glove, but **its theme is loneliness**. We see that when she says that she eats in the storeroom “because of the light”, although it has no window.\n\nA review says whether you liked it. An interpretation says what it means and shows where."),
        Regel("Plot = what happens. Theme = what it's about.\n\nUnreliable narrator: too many explanations, facts that don't fit.\n\nClaim + evidence + explanation. The explanation should be the longest."),
        Note("**A whole novel** gives you time to live with a narrator. Three to try: *The Curious Incident of the Dog in the Night-Time* by Mark Haddon (2003), where the narrator tells the truth and understands less than you do. *We Were Liars* by E. Lockhart (2014), where the narrator has forgotten something. *The Hate U Give* by Angie Thomas (2017), where the narrator has seen something and has to decide who to tell.")
      ], oppg: [
        O(1, "Plot or theme?\n\na) A boy finds a wallet and runs after the owner. b) It is hard to do the right thing when nobody is watching. c) Two sisters stop speaking for a year. d) Pride can cost you the people you love.", "a) plot b) theme c) plot d) theme"),
        O(2, "What does the person really mean? Find the subtext.\n\na) “Is that what you're wearing?” b) “I suppose you'll be busy on my birthday.” c) “Your room's exactly as you left it.” (a father on the phone)", "For example: a) I don't think you should wear that. b) I hope you'll come, but I'm afraid to ask. c) I miss you. (Or: You could have tidied it.)"),
        O(3, "Write a paragraph with claim, evidence and explanation. Choose one of these claims.\n\na) Mr Devlin has understood the girl better than she has understood herself. b) The narrator changes in the course of the story.", "For example: a) Mr Devlin has understood the girl better than she has understood herself. He tells her that he once ate his lunch in a church, “because nobody could ask him in there why he was on his own”. He doesn't say that she is lonely, but he chooses exactly this story, and she answers by telling him where she eats. That shows that he has seen it long before she admits it. b) The narrator learns to act without an excuse. At first she explains everything, but the story ends with “I was there at ten to.” It's her first sentence without a reason, and it shows that she no longer pretends that she doesn't care."),
        O(4, "The hen comes back in the story twice, and we never find out what happened to it. Why do you think the writer has left it like that?", "For example: The hen isn't important in itself. It shows that Mr Devlin saves up his stories, so that he has a reason to come again. When she writes “So he told me what had happened to the hen”, we also see that she lets him, and the reader is outside, as you are when two people have become friends."),
        W(5, "Write a short scene (150–180 words) with an unreliable narrator. The narrator claims that something isn't important, and the reader understands that it is. Never say it directly.", "I only went past the shop because it was on the way. It isn't on the way to school, but it was that day. She was behind the till. I needed a pen. I've got eleven pens now, because they break so easily, or they might. “Another one?” she said. “It's for my brother,” I said. I'm an only child, but she doesn't know that. She does know my name, though. She read it on my jacket in September and has said it four times. I'm not keeping a list. Yesterday there was a boy behind the till instead. He was perfectly nice. I asked him, just out of politeness, whether they had a lot of people working there. He said that she'd moved to Bergen. “Oh,” I said. “I've never really noticed her.” He asked if I still wanted the pen. I said no. Then I said yes. It's a good pen. I haven't taken the plastic off."),
      ] },

      { navn: "Words with a pulse", ferd: ["e10-dikt"], km: "KM13386 KM13378", antall: [0, 0, 1, 0, 1], inn: [
        "Sahra writes poems and never tells anybody. Live found this one on the back of the tablecloth.",
        Les("How to say my name", "by Sahra Jama", `
          Not *Sara*. Nearly everybody says *Sara*.
          There is an *h* in the middle,
          and they step over it
          as if it were a puddle.

          An *h* is only breath.
          It weighs nothing.
          You do it on cold windows,
          you do it on your glasses,
          you have done it all your life
          to find out if your hands were still there.

          Say the first half.
          Now breathe.
          I'm standing just on the other side.
        `, "puddle = sølepytt; breath = pust; breathe = puste; weigh = veie", { dikt: true }),
        "Read a poem at least three times. **First for the sound:** aloud, without stopping. **Then for the meaning:** Who is talking to whom? **Then for the thing that sticks out:** the word that is odd, or the line that is shorter than the others. That's usually where the door is.\n\nIn Sahra's poem it's the last line. For twelve lines it has looked like instructions. Then somebody is standing there.",
        "### A mask\n\nPaul Laurence Dunbar was born in Ohio in 1872. His parents had been enslaved in Kentucky. He was a poet that newspapers praised, and for a while he earned his living by running a lift. This poem came out in 1895. He never says who “we” are. His readers knew.",
        Les("We Wear the Mask", "by Paul Laurence Dunbar, 1895", `
          We wear the mask that grins and lies,
          It hides our cheeks and shades our eyes,—
          This debt we pay to human guile;
          With torn and bleeding hearts we smile,
          And mouth with myriad subtleties.

          Why should the world be over-wise,
          In counting all our tears and sighs?
          Nay, let them only see us, while
          We wear the mask.

          We smile, but, O great Christ, our cries
          To thee from tortured souls arise.
          We sing, but oh the clay is vile
          Beneath our feet, and long the mile;
          But let the world dream otherwise,
          We wear the mask!
        `, "grin = glise; cheek = kinn; debt = gjeld; guile = svik, list; torn = revet i stykker; myriad = utallige; subtleties = fine, skjulte antydninger; sigh = sukk; nay = nei (gammeldags); thee = deg (gammeldags); vile = ekkel; clay = leire; otherwise = noe annet", { dikt: true }),
        "Look at what the poem *does*. The mask isn't something they enjoy. It is a **debt**, something they have to pay. The same line returns, like the refrain in a song, but it doesn't mean the same every time. The first *We wear the mask* explains. The last one, with an exclamation mark, is almost a threat: *Go on dreaming. You don't know what's behind it.*",
        { f: felt([["Rhyme and rhythm", "Say it aloud. Where does the beat break?", BLAA], ["Repetition", "What has changed when a line comes back?", FAG], ["Image", "One picture can carry the whole poem.", GRAN], ["Contrast", "smile / bleeding, sing / vile", RUST]], { kol: 2, h: 106 }), t: "Four things to look for. Songs use the same four." },
        "### Songs\n\nA song is a poem that has been given help. The refrain works because you're waiting for it. Sailors knew that. On the old sailing ships, one man sang a line and the others answered with the same few words every time, and they pulled the rope on the beat. The songs are called *shanties*. The refrain wasn't decoration. It was what got the sail up.\n\nWhen you write about a song, don't stop at the words. What do the instruments do when the voice says something sad? Does the music agree with the text, or is it lying?",
        "### Who wrote it down?\n\nA speech disappears when the speaker stops. Then we depend on somebody's notes. Here is a famous example.",
        Les("I can hear", "Two versions of one speech", `
          On 29 May 1851, a tall woman stood up at a women's rights meeting in Akron, Ohio. She was called Sojourner Truth. She had been born into slavery in the state of New York about 1797, and she had grown up speaking Dutch.

          Her friend Marius Robinson was the secretary of the meeting. Three weeks later, he printed her speech in his newspaper. It begins like this:

          “I want to say a few words about this matter. I am a woman's rights. I have as much muscle as any man, and can do as much work as any man. I have plowed and reaped and husked and chopped and mowed, and can any man do more than that?”

          Twelve years later, in 1863, another woman who had been there, Frances Gage, published her own version. It was much more dramatic. Now a question kept coming back that Robinson hadn't mentioned at all: *Ar'n't I a woman?* And in Gage's version, Truth spoke with the accent of an enslaved person from the southern states. She had never lived there.

          It's Gage's version, with its spelling changed, that most people know today. It has been read aloud at thousands of meetings and has given strength to a great many people. It just isn't certain that Sojourner Truth ever said it.

          In Robinson's version, she also says this: “I can't read, but I can hear.”
        `, "slavery = slaveri; matter = sak; muscle = muskel; plow = pløye (amerikansk); reap = høste korn; husk = skrelle maiskolber; mow = slå gress; accent = aksent, uttale; publish = publisere; spelling = skrivemåte; secretary = sekretær"),
        Spm("Think about the two versions.", ["How do the two versions differ, and which one is closer in time to the speech?", "Robinson's came after three weeks, Gage's after twelve years. Gage added the repeated question and gave Truth a southern accent, although she came from New York and had grown up speaking Dutch."], ["Why do you think Gage's version became the famous one?", "For example: It has a refrain that is easy to remember, and it's more dramatic. It also gave readers the kind of voice they expected to hear."], ["What has this got to do with Berit's notebook?", "For example: In both cases somebody else has written down what a person said, and we have to ask how well they understood it and what they changed."]),
        "### Three in a row\n\nSpeakers have always known that three is a good number, and that the last one should be the heaviest. *Plowed and reaped and husked and chopped and mowed* does more: It lets you hear the work. **Repetition, contrast, rhetorical questions** and **three in a row** are the speaker's tools. You'll need them in chapter 5.",
        "### Film tells without telling\n\nIdris is planning a short film about the boarding house in Bute Street, one evening in December 1916. There isn't a single word in it. Look at the four pictures before you read on.",
        { f: film(), t: "Twelve plates, one man. What happened to the others?" },
        { tab: [["What you see", "What it often does"], ["**Wide shot**", "shows where we are and how alone somebody is"], ["**Close-up**", "shows a feeling, or a detail we mustn't miss"], ["**High angle** (from above)", "makes a person small and helpless"], ["**Low angle** (from below)", "makes a person powerful or frightening"], ["**Light, colour, sound**", "tells us how to feel before anybody speaks"]] },
        Feil("The poem is about a mask. It has fifteen lines and it rhymes.", "In the poem the mask **is a metaphor for** the smile that Black Americans had to wear. When Dunbar calls it a “debt”, **he shows that** they paid for other people's comfort.\n\nDon't count the lines unless you can say what the number *does*."),
        Regel("Read three times: sound, meaning, what sticks out.\n\nWhen something is repeated: What has changed?\n\nIn a film: What do I *see*, and what does it make me feel? In a speech: Who wrote it down?"),
        Gjor("**Pass it on.** Choose a song, a film scene, a game, a podcast or a picture from an English-speaking country. You have two minutes to make somebody who has never heard of it want to know more. Tell them what it is, show *one* detail (a line, a sound, a picture), explain what that detail does, and say why it matters to you. Don't tell them everything.")
      ], oppg: [
        O(1, "Which tool is it: *contrast*, *repetition*, *metaphor* or *rhetorical question*?\n\na) We sing, but oh the clay is vile beneath our feet. b) Can any man do more than that? c) Homework is a mountain. d) We waited. We waited for a year. We waited until we'd forgotten why.", "a) contrast b) rhetorical question c) metaphor d) repetition"),
        O(2, "Close-up, wide shot, high angle or low angle? Choose for each scene, and give a reason.\n\na) A child stands alone in a huge playground. b) A thumb hovers over the word *Send*. c) A pupil looks up at an angry head teacher. d) A lost climber on a snowfield, seen from a helicopter.", "For example: a) wide shot: We see how empty it is around him. b) close-up: It's a small detail that will decide everything. c) low angle: We look up, as the pupil does, and she seems enormous. d) high angle: The climber looks small and helpless."),
        O(3, "Read *How to say my name* again.\n\na) What is an *h* compared to? b) Why are the first two lines of the last verse so short? c) What is the theme? Use a quote.", "a) Breath: something that weighs nothing and that everybody can do, such as breathing on cold windows. b) They make you do what they say: You have to stop and breathe before you get to the last line. c) For example: Respect. It takes very little to say somebody's name properly (“It weighs nothing”), and if you don't, you step over a person."),
        O(4, "Compare Dunbar's mask with a mask people wear today, for example online. What is similar? What is an important difference? Write about 100 words.", "For example: In both cases people show a smile that isn't real, and in both cases it can be exhausting. Many of us post the good day and hide the bad one, and the others “only see us, while / We wear the mask”. But there is an important difference. We can usually take our mask off without being punished, and we choose it ourselves. Dunbar's “we” couldn't. For Black Americans in the 1890s, showing anger could be dangerous, so the smile was a kind of protection and a price. That's why he calls it a “debt”. If I compared my holiday photos with that, I would be making his poem smaller."),
        W(5, "Write a poem of ten to sixteen lines, called “How to …” It should look like instructions and turn out to be about something else. Let the turn come in the last lines.", "**How to fold a map**\nFind the lines. They are older than you.\nSomebody folded it first,\nand the paper remembers.\n\nDon't push.\nIf it says no, turn it round.\nThere is always one corner\nthat wants to go the other way.\n\nMy grandfather could do it\nin the wind, with one hand,\nand hold the wheel with the other,\nand still say: Look, a heron.\n\nYou'll find that it never gets\nas small as it was."),
      ] },

      { navn: "Who wants what from me?", ferd: ["e10-artikler"], km: "KM13379 KM13381", antall: [1, 0, 0, 1, 0], inn: [
        "On the ferry there was a free magazine. Hodan had torn out a page and put it up in the booth, next to the moose.",
        Les("Never learn another language", "From “Horizons”, summer 2027", `
          Remember French homework? Remember the shame of asking for *poison* when you wanted *fish*? Those days are over.

          “I've travelled in forty countries, and I've never opened a phrasebook,” laughs Marcus, a business traveller. In his left ear sits something no bigger than a bean. It listens, it translates, and it whispers the answer to you before the other person has closed their mouth.

          Experts agree that learning a language can take up to 2,000 hours. That's 83 days of your life! And what do you get for it? An accent.

          **87 per cent of users say that they feel more confident abroad.**† The average buyer saves 340 pounds in the first year. And the people behind the little bean are happy, too: The average salary in the company is an impressive 80,000 pounds.

          Of course, there will always be those who want to keep things as they are. Interpreters, for example, are paid by the hour.

          So put away your grammar book. Look the world in the eye. Let the bean do the talking.

          *Offer ends at midnight. In cooperation with Beanly Ltd.*

          † *Based on 31 users who received the product free of charge.*
        `, "phrasebook = parlør; bean = bønne; whisper = hviske; impressive = imponerende; salary = lønn; offer = tilbud; in cooperation with = i samarbeid med; free of charge = gratis; Ltd = AS; confident = trygg", {}),
        "It looks like an article. It has a headline, a person and a quote. But the last two lines tell you what it is: an **advertisement in disguise**, or an *advertorial* (advert + editorial). They are legal as long as they are marked. That's why the marking is so often small, grey and at the bottom.\n\n### Three ways to your head",
        { f: felt([["Logos", "facts and logic: “87 per cent of users …”", BLAA], ["Pathos", "feelings: “the shame of asking for poison”", FAG], ["Ethos", "trust: “Experts agree …”", GRAN]], { h: 134 }), t: "The names are Greek and more than two thousand years old. The tricks still work." },
        "There is nothing wrong with any of the three. A good text uses feelings to make you care and facts to make you sure. Be careful when the feelings are there *instead of* the facts, and when the experts have no names.\n\n### Numbers that are true and still misleading\n\nTake the salary. Imagine that the company has ten people. Nine of them earn 30,000 pounds, and the boss earns 530,000. Then it's true that the **mean** (the ordinary average) is 80,000. But nobody there earns that. The **median**, the one in the middle, is 30,000.",
        { f: lonn(), t: "Both numbers are correct. Only one of them tells you what it's like to work there." },
        { tab: [["The text says", "Ask"], ["87 per cent", "Of how many? 27 of 31. And they got it for free."], ["up to 2,000 hours", "“Up to” can also be 20. For which language, and to reach what level?"], ["the average buyer saves 340 pounds", "Compared with what? Who worked it out?"], ["Experts agree", "Which ones? Where can I read it?"], ["Interpreters are paid by the hour", "Is that an argument, or an attack on the people who might disagree?"]], t: "Five questions that take one minute." },
        "### Meet the strongest argument, not the weakest\n\nHodan had written her answer under the page from the magazine. She had used a red pen.",
        Les("In defence of the difficult way", "A letter to “Horizons” by Hodan Warsame", `
          Dear Sir or Madam,

          Your bean is good. I have tried one. It ordered my coffee in Lisbon, and I would recommend it to anybody who is thirsty.

          For millions of people a tool like this is more than a toy. It can help a tourist find a hospital, and it can help a neighbour say good morning. It would be foolish, and a little selfish, for somebody who is “paid by the hour” to say anything else.

          But your headline doesn't say *Order coffee without French*. It says *Never learn another language*. That's a different thing.

          The bean gives you what people say. It doesn't give you what it cost them to say it. It can't hear that a pause has gone on for too long. When it's in doubt, it chooses the most likely word, and it doesn't tell you that it was in doubt. And when it's wrong, there is nobody to come back the next day and say sorry.

          I have also asked for poison in France. The waiter laughed so much that he had to sit down, and then he taught me the word. That was thirty years ago. We still write to each other.

          You promise to save us from being embarrassed. I'm not sure that I would have had many friends without it.
        `, "foolish = dumt; selfish = egoistisk; toy = leketøy; doubt = tvil; recommend = anbefale; save = redde, spare; waiter = kelner; in defence of = til forsvar for"),
        "Notice how she does it. She doesn't attack Marcus or the smallest mistake. She takes the *strongest* thing her opponent could say (it really helps people) and agrees with it. After that, even a reader who owns a bean will listen to the rest.",
        Feil("Experts say it's true. Everybody buys it, so it must be good. And the man who criticises it is an interpreter.", "**Which** experts? Many people have been wrong at the same time before. And what matters is **what he says**, not what he does for a living.\n\nDon't answer a bad argument with another one. Ask for the source, and look at the facts."),
        Regel("Who is behind the text, and what do they want me to do?\n\nLogos, pathos, ethos: Is the feeling there *with* the facts or *instead of* them?\n\nPer cent of how many? Mean or median? Meet the strongest argument."),
        To("**Two minutes each.** One of you sells something completely useless: a left-handed cup, a silent bell, a map of a place that doesn't exist. Use logos, pathos *and* ethos, but nothing that is directly untrue. The others are allowed three questions. Did they find the weak spot?")
      ], oppg: [
        Sorter(1, "Sort the sentences.", { "logos": ["<The number has doubled since 2015.>", "<The river is two degrees warmer.>"], "pathos": ["<Imagine your own grandmother out there in the cold.>", "<How would you feel?>"], "ethos": ["<As a nurse for thirty years, I know …>", "<I've lived on this island all my life.>"] }),
        O(2, "Five friends have saved 100, 100, 200, 300 and 4,300 kroner.\n\na) Find the mean. b) Find the median. c) Which number would you choose if you wanted to describe the group honestly? d) Which one would you choose if you wanted to sell them something expensive?", "a) (100 + 100 + 200 + 300 + 4,300) : 5 = 1,000 kroner b) 200 kroner c) the median, because four of the five have much less than 1,000 d) the mean"),
        O(3, "Read the advertorial again. Find one example each of\n\na) an expert without a name b) a feeling used to make you buy c) an attack on people who might disagree d) time pressure", "a) “Experts agree that learning a language can take up to 2,000 hours.” b) For example “the shame of asking for poison” c) “Interpreters, for example, are paid by the hour.” d) “Offer ends at midnight.”"),
        O(4, "Somebody says: *Schools should stop teaching handwriting. Everybody types.* First write the weakest argument they could have, then the strongest. Answer the strongest one, politely, in about 60 words.", "For example: Weakest: Handwriting is boring. Strongest: The time could be used on something pupils need more, and those who find it physically difficult would be treated more fairly. · Answer: You're right that lessons are short, and that some pupils should always be allowed to type. But notes by hand need no battery and no password, and many people find that they remember better when they write slowly. So instead of dropping it, we could teach it for a shorter time and stop giving marks for how pretty it looks."),
        W(5, "Choose *one*: a) Write an advertorial (120–150 words) for something harmless, for example rain. Hide at least four tricks in it. b) Write an answer to “Never learn another language” from a pupil's point of view.".replace("one*: a) ", "one*.\n\na) "), "a) **Why more and more people are choosing rain** · “I used to be dry,” says Kari, 34. “I didn't know what I was missing.” She isn't alone. Nine out of ten people in Bergen have tried rain, and most of them go back to it again and again. Experts agree that water is important. Did you know that sunshine can make your nose red, and that up to 100 per cent of all deserts lack rain? Don't let that happen to your garden. Of course, some people will always complain. They usually sell sunglasses. Imagine your child's face when she jumps into her first puddle. Can you really say no to that? Rain is falling right now, but nobody knows for how long. *In cooperation with the Umbrella Makers' Association.* · (Tricks: a big number that says nothing, experts without names, “up to”, an attack on critics, feelings, time pressure.)")
      ] },

      { navn: "In the hall: The crooked ones", ferd: [], km: "KM13378 KM13377", inn: [
        Del("The crooked ones", "Thursday 12 August 2027, the churchyard", "Afternoon", `
          “I thought that we should see the place,” said Geir. “Before we write any more about it.”

          They walked up in a line. There was a stone wall around the churchyard, no higher than your hip, with grass growing on top of it. Inside, the graves lay in neat rows, all pointing the same way, like people in a cinema. Captain Rowe had a cross of his own. So did the first mate.

          The eleven were on the other side.

          There was nothing there to read. There were eleven long, low shapes in the grass, and around each of them somebody had laid a ring of white stones.

          “The children paint them,” said Geir. “Every May. I did it, and my mother did it. We call them *De skjeve*. The …” He looked at Live.

          “The crooked ones,” said Live.

          Now that she had said it, you couldn't avoid seeing it. The graves inside the wall lay straight, from west to east. These didn't. They were turned, all eleven of them, like chairs that somebody has pushed back from a table.

          “When we were little, they told us that the gravedigger was drunk,” said Geir, and then he heard what he had said. “It's only something people say.”

          Idris had gone white around the mouth. “They couldn't even do *that* properly,” he said. “They couldn't even dig them *straight*.” He walked away along the wall with his hands in his pockets.

          Sahra crouched down and picked a dry leaf off one of the shapes. Philippa stood with her handbag held in front of her in both hands. Live tried to think of a sentence, and all that came was the one she knew by heart. *De vilde ikke indenfor muren.*

          Saleh hadn't moved. He was looking at the graves, and then he looked up at the sun, and then at his watch. He took out his phone, held it flat in his palm, turned round slowly and stood like that for a while. Live thought that he was trying to get a signal.

          “Who did you say dug these, son?” he asked.

          “Anton's grandfather,” said Geir. “And some of the others.”

          “All of them the same,” said Saleh. “To the inch.” He put the phone away. His voice was a little rough. “He wasn't drunk, that lad.”

          “What do you mean?”

          “I'll tell you when I'm certain. I want to ask somebody first.” He looked at Live. It was a friendly look, and she couldn't stand it. “There's been enough people being certain this week. Don't you think, pet?”

          On the way down, he stopped at the shop and bought eleven white roses. They only had nine, so he bought two yellow ones as well.
        `, "churchyard = kirkegård; hip = hofte; neat = ordentlig, pen; crooked = skjev; gravedigger = graver; crouch = sette seg på huk; palm = håndflate; signal = dekning; to the inch = på centimeteren; certain = sikker; lad = kar, gutt; rough = grov, hes; avoid = unngå"),
        { f: fig(900, 300, r(0, 0, 900, 300, "#9bb07c") + r(0, 146, 900, 18, "#a7aca7") + [...Array(26)].map((_, i) => r(i * 35 + 2, 148, 31, 14, ["#8f9490", "#b3b7b1", "#989d98"][i % 3], 4)).join("") + [0, 1].map(j => [...Array(7)].map((_, i) => r(210 + i * 82, 30 + j * 52, 58, 24, "#7f9560", 5) + r(204 + i * 82, 34 + j * 52, 6, 16, "#e9e6dc", 1)).join("")).join("") + [...Array(11)].map((_, i) => g(150 + (i % 6) * 116 + (i > 5 ? 58 : 0), 204 + (i > 5 ? 58 : 0), 1, r(-31, -13, 62, 26, "#7f9560", 12, `stroke="#ffffff" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round"`), { snu: -24 })).join("") + tx(20, 84, "inside", { s: 23, a: "start", f: HVIT }) + tx(20, 286, "outside", { s: 23, a: "start", f: HVIT }) + s("M850 104V44", BLEKK, 4) + s("M838 58L850 40L862 58", BLEKK, 4) + tx(850, 128, "N", { s: 22 }), "Kirkegården sett rett ovenfra, med nord øverst. Innenfor muren ligger gravene på rekke fra vest til øst. Utenfor ligger elleve graver som alle er dreid like mye."), t: "The churchyard from above. North is at the top." },
        Spm(["How does the narrator let us see that Idris is angry, without using the word?", "He has “gone white around the mouth”, he says three things very quickly after each other, and he walks away with his hands in his pockets."], ["Three people explain the crooked graves: the village, Idris and Saleh. What do the first two think, and what do we know about Saleh's explanation?", "The village: The gravedigger was drunk. Idris: Nobody cared enough to do it properly. Saleh won't say, but he has noticed that all eleven are turned in exactly the same way, and he says that the man wasn't drunk."], ["What did Saleh do before he spoke? What could he have been checking?", "He looked at the sun and at his watch, and he turned round with his phone flat in his hand, as you do with a compass. So he was probably checking a direction."], ["Why can't Live stand his friendly look?", "Because he says that people have been too certain this week. She knows that she's one of them, and he may know it too."]),
        "### Test yourself\n\nRead carefully. In this chapter, small things matter."
      ], oppg: [
        O(1, "Find the right word: *narrator, theme, refrain, median, evidence*.\n\na) the person who tells the story b) the words from the text that prove your point c) what a story is really about d) the lines that come back in a song e) the number in the middle", "a) narrator b) evidence c) theme d) refrain e) median"),
        O(2, "Say it in English.\n\na) De skjeve gravene ligger utenfor muren. b) Hun er en upålitelig forteller. c) Det er reklame. d) Diktet handler om respekt. e) Hvem har skrevet det ned?", "a) The crooked graves are outside the wall. b) She is an unreliable narrator. c) It's an advertisement. / It's an advert. d) The poem is about respect. e) Who has written it down? / Who wrote it down?"),
        Par(2, "The narrator says one thing. What do you suspect?", [["<I hardly ever think about her.>", "<He thinks about her every day.>"], ["<I only took one biscuit, and it was broken.>", "<There are none left.>"], ["<Everybody says I'm easy to live with.>", "<Somebody has complained.>"], ["<I'm not afraid of the dark. I just like lamps.>", "<She is afraid of the dark.>"], ["<The letter was open, so I moved it.>", "<He has read the letter.>"]]),
        O(3, "“Like people in a cinema”, “like chairs that somebody has pushed back from a table”. What are the two similes describing, and how do they make you see the two groups of graves differently?", "For example: The first describes the graves inside the wall. They're in neat rows and facing the same way, as if they were waiting for something together. The second describes the graves outside. The chairs have been pushed back, as if the people had just got up and left, or as if they had never been allowed to finish the meal."),
        O(3, "A village band has ten members. They are 10, 11, 12, 12, 13, 14, 15, 63, 75 and 75 years old. In its advert it says: “Come and play with us! Our members are 30 on average.”\n\na) Is that true? b) What is the median? c) Who may turn up after reading the advert, and why will they be surprised? d) Write a better sentence.", "a) Yes. The ages add up to 300, and 300 : 10 = 30. b) 13.5 years, halfway between 13 and 14 c) For example: people of about thirty. There isn't a single member of that age. d) For example: Seven of us are under sixteen, three of us are over sixty, and we need somebody in between."),
        O(4, "Is Berit's notebook, as Live has translated it, reliable? Write down what we know for certain, what somebody has added, and what we have only been told. Use the texts from all four chapters.", "For example: **For certain:** There's a sentence about the wall, there's a line that nobody could read, and the notebook also says “We dug where they showed us”. The eleven lie outside, turned the same way. · **Added:** Idris added the reason (“because they were foreigners”). · **Only told:** that the gravedigger was drunk. Anton says that his mother would never have written that they were refused. · **Can't know:** what was in the line that Live skipped. Only she and Anton can read the page, and nobody has asked them to compare. · So we should be careful. A source has to pass through several people before it gets to us."),
        W(5, "Write the same moment in the churchyard as a film scene (120–150 words). Say what the camera shows, what we hear and where it gets dark or light. No one is allowed to say what they feel.", "**EXT. CHURCHYARD – DAY** · Wide shot. Six people in a line on a hill, a white church, a lot of sky. Wind. · Close-up: a white stone in the grass. A thumb rubs it. The paint comes off. · Low angle, from the ground: six faces look down at us. Nobody speaks. A gull. · IDRIS: They couldn't even dig them straight. · He walks out of the picture. We don't follow him. We hear his steps on the gravel until we don't. · Close-up: a phone, flat in an old hand. A needle turns, trembles and stops. · SALEH's face. He breathes in. For a moment it looks as if he's going to laugh. · High angle, straight down. For the first time we see all the graves at once: the rows inside, and the eleven, turned. A cloud moves. The light goes over them, one by one.")
      ] }
    ],
    sam: [
      "**Stories:** plot is what happens, theme is what it's about. Unreliable narrators explain too much.",
      "**Interpretation:** claim + evidence + explanation. The explanation should be the longest part.",
      "**Poems and songs:** read three times. When something comes back, ask what has changed.",
      "**Film:** wide shot, close-up, high and low angle, light and sound. Say what you see and what it does.",
      "**Speeches:** repetition, contrast, rhetorical questions, three in a row. Ask who wrote them down.",
      "**Hidden agendas:** Who is behind it, and what do they want? Per cent of how many? Mean or median?"
    ], samf: sluttside(["Explain the difference between plot and theme, using a film you know.", "What makes a narrator unreliable?", "Why does Dunbar call the smile a “debt”?", "What does a high angle do to a person?", "Explain why an average can be true and still misleading.", "What do you think Saleh found out in the churchyard?"], ["Six questions for any text", felt([["Who?", "Who made it, and who pays?", BLAA], ["For whom?", "Who is supposed to read or watch it?", BLAA], ["Why now?", "What do they want you to do?", BLAA], ["What's missing?", "Whose voice can't you hear?", FAG], ["How?", "Which words, pictures and numbers have they chosen?", GRAN], ["And you?", "What did you feel, and where?", GRAN]], { h: 130 })], ["Claim, evidence and explanation, from a film", kjede([["The boy is an outsider.", "claim", FAG], ["Wide shot: he sits alone, the others in groups.", "evidence", BLAA], ["The empty space tells us so before anybody speaks.", "explanation", GRAN]], { h: 220, st: 22 })])
  }]);
}];
