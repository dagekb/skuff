/* Engelsk 10, kapittel 6: Whose English? */
BOKER["engelsk-10"].mer = [...(BOKER["engelsk-10"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, GULL, GRAN, HAV, BLAA, RUST, LILLA, HVIT, BLEKK, BUNN, r, tx, s, c, el, p, g, pil, fig, lys, mork, brekk, bredde, linjer, SERIF, scene, utkast, hefte, kjede, felt, spalter, soyler, tidslinje, setning, skala, Les, Del, Spm, ark, merket, epost, samtale, sluttside, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-10"].verktoy();
  // Skipene som tok språket med seg
  const skip = () => { const L = [51.5, 0], til = (la, lo, f) => ({ p: [L, [la, lo]], farge: f, pil: true }); return F.kart("verden", { d: -1, navn: false, elver: false, punkt: [["1607", 37.2, -76.8, "bla", "v"], ["1600", 22.6, 88.4, "rod", "h"], ["", -33.9, 151.2, "gronn", "v"], ["", -35.3, 174.1, "lilla", "v"], ["1806", -33.9, 18.4, "gul", "v"], ["1861", 6.5, 3.4, "oransje", "v"], ["London", 51.5, 0, "", "h"]], tekst: [["1788", -23, 134, null, 10], ["1840", -47, 160, null, 10]], linje: [til(37.2, -76.8, "bla"), til(22.6, 88.4, "rod"), til(-33.9, 151.2, "gronn"), til(-33.9, 18.4, "gul"), til(6.5, 3.4, "oransje")], alt: "Verdenskart med piler fra London: Virginia i Nord-Amerika 1607, India fra 1600, Kapp det gode håp 1806, Lagos 1861, Sydney 1788 og New Zealand 1840." }); };
  // De som lærte engelsk først, og de som lærte det etterpå: 20 personer
  const tjue = () => fig(900, 200, r(0, 0, 900, 200, BUNN) + [...Array(20)].map((_, i) => { const x = 60 + i * 41, f = i < 5 ? FAG : BLAA; return c(x, 56, 13, f) + p(`M${x - 17} 112Q${x - 17} 76 ${x} 76Q${x + 17} 76 ${x + 17} 112Z`, f); }).join("") + tx(142, 156, "first language", { s: 23, f: FAG }) + tx(142, 184, "372 million", { s: 21, v: 600 }) + tx(552, 156, "learned it later", { s: 23, f: BLAA }) + tx(552, 184, "about 1,120 million", { s: 21, v: 600 }), "Tjue personer. Fem av dem har engelsk som førstespråk, 372 millioner i alt. Femten har lært det etterpå, omtrent 1120 millioner.");
  // Lagene i en identitet: ringer
  const lag = () => fig(900, 380, r(0, 0, 900, 380, BUNN) + [[176, lys(BLAA, .7)], [138, lys(GRAN, .62)], [100, lys(GULL, .55)], [62, lys(FAG, .5)], [26, FAG]].map(([R, f]) => c(220, 190, R, f, `stroke="${HVIT}" stroke-width="3"`)).join("") + tx(220, 197, "me", { s: 20, f: HVIT }) + [[92, 252, 160, "what only I know", FAG], [160, 298, 164, "family and friends", "#7a5200"], [228, 332, 226, "language, food, faith, team", GRAN], [296, 344, 284, "city, school, work, country", BLAA]].map(([y, x2, y2, t, f]) => s(`M462 ${y - 7}H440L${x2} ${y2}`, GRAA, 2) + tx(476, y, t, { s: 24, a: "start", f })).join(""), "Identitet som ringer utenpå hverandre: innerst jeg, så det bare jeg vet, familie og venner, språk, mat, tro og lag, og ytterst by, skole, jobb og land.");
  // Den ferdige plata
  const plate = () => { const l = brekk("The others were Ahmed Yusuf, Ali Farah, Said Nasser, Abdi Jama, Mohamed Saleh, Nur Osman, Omar Ismail, Salim Juma, Musa Hersi, Hassan Elmi, Qasim Ali.", 640, 34), H = 130 + l.length * 50; return fig(900, H, r(0, 0, 900, H, "#dbe4e3") + r(60, 24, 780, H - 48, "#8f7a4a", 6) + r(70, 34, 760, H - 68, "#b9a067", 4) + [[90, 54], [810, 54], [90, H - 54], [810, H - 54]].map(([x, y]) => c(x, y, 8, "#8f7a4a") + s(`M${x - 5} ${y - 5}L${x + 5} ${y + 5}`, "#5f5130", 2)).join("") + linjer(450, 98, l, { s: 34, v: 500, font: SERIF, f: "#2c2413", mellom: 50 }), "Minneplata: The others were Ahmed Yusuf, Ali Farah, Said Nasser, Abdi Jama, Mohamed Saleh, Nur Osman, Omar Ismail, Salim Juma, Musa Hersi, Hassan Elmi, Qasim Ali."); };
  // Sju ledd fra 1916 til 2027
  return ut([{
    navn: "Whose English?", f: scene(6),
    laer: ["Explain how English became a world language, and what it cost", "Discuss what so much English does to Norwegian", "Talk about Indigenous peoples' rights with precise words and in the present tense", "Describe identity and diversity without putting people in boxes", "Read a source with your ears"],
    inn: [
      Del("The last page", "Saturday 14 August 2027, the yellow house", "Six in the morning", `
        They had read all night, one page at a time. Live read it aloud in Norwegian, slowly, exactly as it stood. When she came to a word she wasn't sure of, she said so, and then they both bent over it, she with her eyes and Anton with his memory.

        Now it was morning. The cat was asleep in the letter tray. There was one page left.

        “That one we didn't understand either,” said Anton. “Mother used to take it out in November. I thought that it was a prayer.”

        Live looked at it. On Monday she had needed one second to decide that it was nothing.

        “*They left with the mail boat this morning*,” she read, further up. “*I have written down what Ali asked me to write. It is on the last page. He said that it was not much to carry.*” She turned the page back. “So it's something *he* said. And she wrote it down.”

        “She was fourteen,” said Anton. “She didn't know any of his words. She must have written what she heard.”

        There wasn't a single space in it. It started at the margin and went on to the end of the line, down to the next and on again, in small, round, careful letters. It was the handwriting of somebody who is terribly afraid of making a mistake.

        On Monday, Live would have said something. She could feel it lying ready on her tongue, something about sounds, something quick.

        “I don't know what this is,” she said.

        It was a wonderful thing to say. It was like putting down two heavy bags.

        “No,” said Anton, and poured her the last of the coffee. “We'll have to ask somebody.”
      `, "prayer = bønn; tray = brett; bend (bent) over = bøye seg over; margin = marg; tongue = tunge; terribly = fryktelig; ready = klar; space = mellomrom"),
      { f: hefte(["akmæjusofalifarasaidnasær", "abdidjamamohamesalænorosman", "omarismailsalimdjomamosehærsi", "hasanælmikasimali"], { topp: "the last page", st: 32 }), t: "Berit was fourteen. She wrote with the only letters she had, the Norwegian ones." },
      Spm("**Now it's your turn.** Read Berit's last page aloud, slowly, three times, with Norwegian sounds. Get somebody to listen with their eyes closed.", ["What do you hear? Write down where you think there should be a space.", "Keep your answer until you get to the end of the chapter. You can check it in *In the hall: The others*."], ["Which other source in this book could help you?", "The crew list in chapter 5."], ["“I don't know what this is.” Compare the sentence with what Live said on Monday. What has she learned?", "On Monday she said that it was just a list of sounds, because she felt that she ought to have an answer. Now she knows that it's honest, and useful, to say that she doesn't know. It leaves the question open so that somebody else can answer it."])
    ],
    del: [
      { navn: "A very large language", ferd: ["e10-verdensspraak"], km: "KM13384 KM13376", antall: [1, 1, 0, 0, 0], inn: [
        "Five people had come to Ternvær from four countries. They had grown up with Somali, Arabic, Welsh, Norwegian and English around them, and they were quarrelling in English. How did that happen?",
        Les("A short history of a very large language", "Non-fiction", `
          In the year 1600, English was a medium-sized language on a rainy island. Between five and seven million people spoke it, and hardly any of them lived anywhere else.

          Then it went to sea. On the last day of that year, a group of merchants in London got permission to trade with the East. Seven years later, English people settled in Virginia. In the next three hundred years, the language went ashore wherever the ships did, together with soldiers, priests, clerks and price lists. By about 1920, the British Empire covered nearly a quarter of all the land on earth.

          People often say that English *spread*, as if it were butter. But a language doesn't spread by itself. In many colonies, English was the language of the court, the good school and the well-paid job, and if you didn't have it, you stood outside. Millions of enslaved people were separated from everybody who spoke their language. And it had begun close to home: In some Welsh schools in the 1800s, a child who was heard speaking Welsh had to wear a piece of wood around the neck. It was called the *Welsh Not*. The one who was wearing it at the end of the day could be punished.

          After 1945, the empire fell apart, and English could have packed its bags. Instead, it moved in with the richest country in the world. Films, pop songs, passenger planes, computers and finally the internet arrived in American English.

          Today, about one and a half billion people speak it. Only one in four grew up with it. So a typical conversation in English isn't between two people from London. It's between a nurse in Manila and an engineer in Lagos, and neither of them has ever seen Big Ben.

          They haven't just learned the language. They've moved the furniture. In Indian English, a meeting that is moved to an earlier time is *preponed*. In South Africa, a *robot* is a traffic light. In Nigeria, *next tomorrow* is the day after tomorrow, which is a word that English had been missing.

          So who owns English? Those who had it first? Those who use it most? Or is that, perhaps, the wrong question to ask about something you can only have by sharing it?
        `, "merchant = kjøpmann; permission = tillatelse; settle = slå seg ned; ashore = i land; clerk = kontorist, skriver; colony = koloni; court = domstol; separate = skille; empire = imperium, kolonirike; fall apart = gå i oppløsning; furniture = møbler; share = dele; quarrel = krangle"),
        { f: skip(), t: "Some of the places where English went ashore. India: first trade in the 1600s, then British rule until 1947." },
        { f: tjue(), t: "All the English speakers in the world, as twenty people (Ethnologue, 2026)." },
        Spm("Think about the text.", ["Why does the writer object to the word *spread*?", "Because it hides that somebody did something. It sounds natural and peaceful, but in many places people had to learn English in order to get justice, education and work, and children were punished for using their own language."], ["What does “They've moved the furniture” mean?", "People who have learned English as an extra language have also changed it. They've made new words and meanings, as you change a house when you move in."], ["What do Wales in the 1800s and northern Norway at the same time have in common?", "For example: The school was used to replace a language. In Norway, Sámi and Kven children were told to speak Norwegian (*fornorsking*)."]),
        "### Good and bad at the same time\n\nIt's possible to be glad that you know English and angry about how it got here. Two people from two sides of the earth can fall in love, mend an engine or write a report together. But those who grew up with it start twenty metres ahead of the others in every meeting, every exam and every job interview. And when one language takes more and more of the room, others get less.",
        "### And in Norway?\n\nIn 2025, 94 per cent of all doctoral theses in Norway were written in English. In 1986, about 9 per cent of master's theses were. Thirty years later, it was 43. When a language is no longer used in a whole field, such as science, computer games or business, it stops making the words for it. This is called **domain loss**.",
        { f: soyler([["Master's, 1986", 9, "9 %", LYSGRAA], ["Master's, 2016", 43, "43 %", BLAA], ["Doctoral, 2025", 94, "94 %", FAG]], { v0: 240 }), t: "Theses in English at Norwegian universities. (NIFU and Statistics Norway)" },
        { tab: [["People say …", "Others answer …"], ["Researchers must be read by the whole world.", "Then who will explain it to people here?"], ["Young people can switch between languages. It's a skill.", "You can only switch if you *have* two complete ones."], ["Languages have always borrowed words. *Window* is Norse.", "Borrowing a word is one thing. Moving out is another."]], t: "Three rounds. Where do you stand?" },
        "### Speak so that the whole table understands\n\nWhen six people from six countries meet, it's often the one from London who is hardest to follow. He speaks fast, swallows half the words, and says *let's play it by ear*. International English is a craft:",
        { f: ark("At an international table", [["1", "**Short sentences.** One thought in each."], ["2", "**Plain words.** *Start*, not *kick off*. No idioms."], ["3", "**Pause** before and after the most important thing."], ["4", "**Write down** numbers, dates and names."], ["5", "**Check:** *So we meet at half past two, at 14.30. Is that right?*"], ["6", "**Wait** for people. Don't finish their sentences for them."]], { min: 1.4 }) },
        Feil("In Africa they speak bad English. The real English is from England.", "**In many African countries**, English is an official language with **its own words and its own pronunciation**.\n\n*Different* isn't *wrong*. Africa has 54 countries and about two thousand languages. And within England, people can't even agree on how to say *bath*."),
        Regel("Trade, colonies and power took English out. American money, films and technology kept it there.\n\nThree out of four speakers learned it as an extra language.\n\n**Domain loss**: a language is no longer used in a whole field."),
        Note("***Half two*** means *half past two* in Britain. In Norwegian, «halv to» is half past *one*. A great many Norwegians have been an hour early because of that, and a great many Britons an hour late.")
      ], oppg: [
        O(1, "Find the right word: *colony, first language, domain loss, empire, official language*.\n\na) the language you grew up with b) a country that is ruled by another country c) many countries under one ruler d) the language used by the state e) when a language disappears from a whole field", "a) first language b) colony c) empire d) official language e) domain loss"),
        O(2, "Make the sentences easier for somebody who has just begun to learn English.\n\na) Let's touch base after lunch. b) It's not rocket science. c) Could you possibly shed some light on the reason for the delay? d) We'll have to play it by ear.", "For example: a) Let's talk after lunch. b) It isn't difficult. c) Why is it late? d) We can't plan it now. We'll decide when we are there."),
        O(3, "Which *cause* does the text give for the growth of English\n\na) in the 1600s? b) in the 1800s? c) after 1945?", "a) trade and people who settled overseas b) the British Empire: courts, schools and jobs in English c) the wealth and technology of the USA: films, music, aeroplanes, computers"),
        O(4, "“English gives me the world.” “English takes my words.” Write a short dialogue (8 lines) between two Norwegian pupils who each believe one of these. Both of them must say something that makes the other one stop and think.", "For example: “All the best games are in English. If I'd waited for Norwegian, I'd still be waiting.” · “That's exactly my point. Nobody makes them, because nobody waits.” · “I talk to people in Brazil every day.” · “What do you talk to your gran about?” · “… The same things. But I don't know what half of it is called in Norwegian.” · “I tried to write my science report in Norwegian. There were four words I had to look up. In *my* language.” · “Did you find them?” · “Three. The fourth I made up. It's quite good, actually.”"),
        W(5, "Write an article (200–250 words) with the title “Should Norwegian universities write in Norwegian?” Use at least one number from this section with its source, present both sides, and end with a thesis of your own.", "**Two languages, please** · When I asked my uncle what his doctoral thesis was about, he answered in Norwegian until he came to the important part. Then he changed to English. He wasn't showing off. He simply didn't have the words. · He isn't alone. In 2025, 94 per cent of all doctoral theses in Norway were written in English (Statistics Norway). There are good reasons for that. Research is a conversation with the whole world, and nobody in Seoul reads Norwegian. If you have found out something that can save lives, you should say it in the language most doctors understand. · On the other hand, somebody pays for that research, and most of them live here. They will meet it in a hospital, in a classroom or in a new law. If the words don't exist in Norwegian, nurses, teachers and patients have to make do with half an explanation. Besides, a language that can't talk about new things becomes a language for old ones. · I don't believe that we have to choose. Every thesis could end with ten pages in Norwegian that my neighbour can read. It would cost a week's work, and it would force the writers to find out whether they had really understood it themselves. A small language doesn't die because people learn a big one. It dies when they stop using it for anything that matters.")
      ] },

      { navn: "Rights with a history", ferd: ["e10-urfolk"], km: "KM13385 KM13387", antall: [1, 1, 1, 0, 1], inn: [
        "**Indigenous peoples** are peoples who lived in an area before the state that now rules it was made, and who still have their own culture, language or way of life. There are Indigenous peoples in every part of the world where English has gone ashore. In Engelsk 7, 8 and 9 you read about schools, languages and treaties. This time it's about the **law**.",
        Les("The river that became a person", "Factual text", `
          The Whanganui is one of the longest rivers in New Zealand. The people who live along it, the Whanganui iwi, have a saying that is so well known that Parliament has written it into a law: *Ko au te Awa, ko te Awa ko au*. “I am the River, and the River is me.”

          In 1840, British representatives and many Māori chiefs signed the Treaty of Waitangi. In the years that followed, the state took control of the river without asking those who lived there. Steamers were let in, gravel was taken out, and later much of the water was led away to make electricity. The people along the river protested. They wrote letters, took their case to court and to Parliament, and when somebody died, their children went on with it. It is one of the longest legal fights in the country's history.

          In March 2017 it ended with a law that surprised the world. The river, from the mountains to the sea, is now a **legal person**. That means that it has rights, just as a company has. Two people have been chosen to speak on its behalf, one by the state and one by the iwi. If somebody harms it, it can go to court.

          Many foreign newspapers thought it was a funny story. In Whanganui they were tired rather than amused. For them, the strange thing had never been that a river could be somebody. The strange thing was that it had taken the law so long to notice.
        `, "iwi = stamme, folk (māori); treaty = traktat, avtale; representative = representant; chief = høvding; gravel = grus; case = sak; legal = juridisk; on its behalf = på vegne av den; harm = skade; parliament = nasjonalforsamling, parlament; amused = moret"),
        Spm(["Why does the writer compare the river with a company?", "Because we're used to a company having rights and being able to go to court, although it isn't a human being. Then it's easier to understand that a river can too."], ["What is the point of the last paragraph?", "Two groups see the same law in two ways. The journalists found it odd. For the people along the river, it only confirmed what they had always known."]),
        "### One treaty, two texts\n\nThe Treaty of Waitangi exists in English and in Māori, and the two don't say the same. In the English text, the chiefs give up **sovereignty**, all power over the land. The Māori text uses the word *kāwanatanga*, which is closer to *governorship*, and it promises that the chiefs will keep *tino rangatiratanga*: full authority over their lands and everything they treasure. More than five hundred chiefs signed the Māori text. Thirty-nine signed the English one.",
        { f: setning([[["English text:", LYSGRAA], ["gives up", RUST], ["all power", RUST]], [["Māori text:", LYSGRAA], ["lets the British", GRAN], ["govern", GRAN]]], { alt: "Den engelske teksten: gir fra seg all makt. Den maoriske teksten: lar britene styre." }), t: "The missionary who translated it had one night to do it." },
        "People have disagreed about those words for nearly two hundred years, in court, in Parliament and around kitchen tables. Live would have understood why.",
        "### Five turning points",
        { f: tidslinje([["1990", "Norway is the first country to approve ILO Convention 169", BLAA], ["1992", "Mabo: Australia's highest court rejects the idea of “empty land”", RUST], ["1999", "Nunavut becomes a territory in northern Canada", GRAN], ["2017", "The Whanganui River becomes a legal person", LILLA], ["2021", "Fosen: Norway's Supreme Court rules for Sámi herders", FAG]], { h: 350 }), t: "Rights don't come by themselves either." },
        { tab: [["What happened", "What it means"], ["**ILO 169**. An international agreement about the rights of Indigenous peoples.", "They must be asked about things that affect them. The UK, the USA, Canada, Australia and New Zealand hadn't approved it by 2026."], ["**Mabo**, 3 June 1992. Eddie Mabo and others from Mer in the Torres Strait went to court. He had died in January.", "British law had treated the land as if it had belonged to nobody. The court said that this was wrong."], ["**Nunavut**, 1 April 1999. The name means *our land* in Inuktitut.", "A territory where most people are Inuit, with Inuit languages, English and French as official languages."], ["**Fosen**, 11 October 2021. Two wind farms had been built on winter pasture for reindeer.", "The court found that the human rights of the reindeer herders had been violated. In 2023 and 2024 the parties made agreements, with more pasture among other things."]], t: "*Violate a right* = krenke en rettighet. *Pasture* = beite." },
        "The Fosen case shows that this isn't only about countries far away. It also shows something about courts: They can say that something is wrong, but afterwards somebody still has to put it right.",
        "### Three Tuesdays\n\nIndigenous people aren't a chapter in a history book. They're also people who can't find their charger. The three below are invented, but their towns are real.",
        Les("Three Tuesdays", "Three pupils were asked to write down an ordinary day", `
          **Tama, 16, Whanganui, New Zealand.** Up at 5.20 for rowing. Same river as in the news. People from abroad always ask me if it *feels* different to row on a legal person. It feels cold. Maths test. Afterwards I helped my nan with her phone. She speaks Māori to me and I answer in English, and then she pretends that the phone doesn't work until I try again.

          **Naomi, 17, Iqaluit, Canada.** Dark when I got up, dark when I got home. I work at the airport shop on Tuesdays. There's no road from here to anywhere else, so everything comes by plane or by ship, and that includes the lettuce. A tourist asked where the “real” Inuit live. I said that I finish at eight. We've got four hours of homework in Inuktitut this week, and I'm behind with everything.

          **Elle, 16, Kautokeino, Norway.** Slept too long. Had physics in Sámi, English in English and an argument in Norwegian. My cousin is with the reindeer, and he sends me pictures of the sunrise, mostly to show me that he's already up. I'm not going to work with reindeer. I'm going to design bridges. People ask me what “the Sámi” think about this or that. I can tell you what *I* think. For what the others think, you'll have to ask the others.
        `, "rowing = roing; nan = bestemor (uformelt); pretend = late som; lettuce = salat; be behind with = ligge etter med; reindeer = rein; argument = krangel; charger = lader"),
        "### Words that show respect\n\n- Use the **name** of the people if you know it: *the Whanganui iwi, Inuit, the Sámi*. *Indigenous peoples* is for when you mean many of them.\n- Use the **present tense**. *The Sámi **have** a parliament.* Not *the Sámi were a people who …*\n- Ask who is **doing** what. *Cook discovered Australia* sounds quite different from *Cook arrived in Australia, where people had lived for more than fifty thousand years*.\n- One person never speaks for all.",
        Feil("The Aborigines lived in Australia before it was discovered in 1770.", "**Aboriginal and Torres Strait Islander peoples have lived** in Australia **for more than 50,000 years**. James Cook **arrived** on the east coast in 1770.\n\n*Discovered* takes for granted that nobody was there. Many people also find *Aborigines* old-fashioned and hurtful."),
        Regel("Indigenous peoples: there before the state, and still here.\n\nKey words: *treaty, land rights, consent, Supreme Court, violate, self-government.*\n\nName the people, use the present tense, and ask who is telling the story.")
      ], oppg: [
        Par(1, "Match the word with its meaning.", [["<treaty>", "<an agreement between two states or peoples>"], ["<consent>", "<saying yes to something of your own free will>"], ["<land rights>", "<the right to use and decide over an area>"], ["<self-government>", "<making your own decisions as a people>"]]),
        O(2, "True or false? Correct the false ones.\n\na) The USA has approved ILO 169. b) Nunavut means “our land”. c) Eddie Mabo was in court when the judges gave their decision. d) The Whanganui River has the same rights as a citizen, and can vote.", "a) False. The USA hasn't approved it. b) True. c) False. He had died some months earlier. d) False. It's a legal person, like a company. It can go to court, but it can't vote."),
        O(3, "Rewrite the sentences so that they are more precise and respectful.\n\na) Columbus discovered America in 1492. b) The Inuit used to live in the far north and had their own language. c) What do the Māori think about football?", "For example: a) Columbus arrived in the Caribbean in 1492. Millions of people were already living in the Americas. b) Inuit live in the far north, for instance in Canada and Greenland, and speak several Inuit languages. c) What do *you* think about football? (Nobody can answer for a whole people.)"),
        O(4, "Compare the Whanganui case with the Fosen case. Find one similarity and one difference, and use the words *court, state* and *rights*.", "For example: In both cases, people whose families have used an area for generations had to fight the state for many years to have their rights recognised. In New Zealand, it ended with a law that Parliament passed, where the river itself was given rights. In Norway, it was the Supreme Court that decided that the rights of the reindeer herders had been violated, and the parties had to agree afterwards on what should be done."),
        W(5, "Choose *one* Indigenous people in an English-speaking country. Find two reliable sources, and make sure that at least one of them was written by somebody who belongs to that people. Write a factual text (200–250 words) in the present tense about a *right* they have won or are working for. List your sources.", "There's no single right answer. A good text says **who** (the name of the people and where they live), **what** (which right it is about), **how** (court, law, demonstration, agreement) and **what now**. It has numbers with a year and at least one quote from somebody who belongs to the people. Check it afterwards: Is the present tense used about people who are alive? Does it say *some* or *many* instead of *they all*? Could one of them have read it without shaking their head?")
      ] },

      { navn: "More than one box", ferd: ["e10-mangfold"], km: "KM13387 KM13384", antall: [1, 1, 0, 0, 0], inn: [
        "The badge that the council had made for Idris said *Idris Hassan, Cardiff*. On Thursday he had written an essay on the back of it. It didn't fit, so he had continued on the ferry timetable.",
        Les("Which is it?", "by Idris Hassan", `
          There's a mountain in Wales called Cadair Idris. It means *the chair of Idris*, and Idris was a giant. There is also a prophet called Idris in the Qur'an. So people ask me about my name: “Is it Welsh or Arabic? Which is it?”

          “Yes,” I say.

          I come from Butetown in Cardiff. It used to be called Tiger Bay. When coal went out from there to the whole world, sailors came in, from Somaliland, Yemen, the Caribbean, India, West Africa, Malta and Norway. (You had your own church by the docks. It's still there. It does very good cake.) People from more than fifty countries lived in a few streets. They married each other and argued about football. In June 1919, it nearly ended. Soldiers had come home from the war and couldn't find work, and crowds attacked the houses of black and Arab sailors, many of whom had sailed for Britain throughout that war. Three men were killed. My great-great-grandad sat behind a locked door for three days. Then he went back to sea with the same people.

          When Betty Campbell was a girl in Butetown, she told a teacher that she wanted to become a head teacher. She was told that the problems would be too great for a black working-class girl. She became the first black head teacher in Wales. Now there's a statue of her in the middle of the city, and I walk past it when I go to the cinema.

          People think that somebody like me must be divided into pieces, like a cake: one part Welsh, one part Somali, one part whatever Gwen was. I've tried. It doesn't work. I'm all Welsh when Wales are playing. I'm all Somali when my aunt has cooked. When I'm editing a film, I'm not anything, I'm just late. And I'm somebody's little brother all the time, whether I like it or not.

          I'm not a fraction. I'm a list.
        `, "giant = kjempe; prophet = profet; dock = havn, kai; attack = angripe; divide = dele; fraction = brøk, brøkdel; head teacher = rektor; working class = arbeiderklassen; edit = redigere, klippe; crowd = folkemengde; throughout = gjennom hele", {}),
        Spm(["“I'm not a fraction. I'm a list.” Explain what he means.", "You don't have to be less of one thing because you're also another. He isn't half Welsh and half Somali. He is Welsh *and* Somali *and* a brother *and* a film-maker, and the list can get longer."], ["Which event in the text shows that it isn't always possible to choose for yourself who you are?", "June 1919. The sailors had worked for Britain during the war, but the crowds saw only the colour of their skin."], ["He answers “Yes” to a question with “or”. Why is that funny, and why is it serious?", "It's funny because the question asks for one of two things. It's serious because he's saying that the question is wrong: He doesn't have to choose."]),
        "### Identity has many rings",
        { f: lag(), t: "You decide which ring you want to talk about. Others often begin with the outer one." },
        "**Identity** is your answer to the question *Who are you?* Some of it you were given, such as your family, your first language and the place where you were born. Some of it you have chosen. And some of it depends on who's asking. In Norway you may be *the one from Tromsø*. Abroad, you're suddenly *the Norwegian*.",
        "### People on the move, in both directions\n\nIt's easy to think that some countries have always been a mixture, and that others haven't. But look at the traffic.",
        { tab: [["When", "Who", "Where"], ["1825 to about 1930", "More than 800,000 people from Norway. The first group left Stavanger in July 1825 on the *Restauration*.", "North America. From 1892, many of them came through Ellis Island in New York."], ["From the late 1800s", "Sailors from Somaliland, Yemen and other places", "British ports: Cardiff, South Shields, Liverpool"], ["22 June 1948", "The *Empire Windrush* with 1,027 passengers, most of them from the Caribbean", "Tilbury, near London. Britain needed workers for hospitals, buses and building sites."], ["Today", "Nurses, students, refugees, families, engineers", "Everywhere"]], t: "In 2018 it came out that many from the *Windrush* generation had been treated as if they had no right to be in Britain. The government had to apologise." },
        "People have used different pictures for a country with many cultures. A **melting pot** makes everything into one soup. A **salad bowl** keeps the pieces, but in the same bowl. Neither of them is perfect. In a pot, somebody has to melt more than others, and in a salad, nothing ever changes. Perhaps a **conversation** is a better picture: You bring your own voice, and after a while you notice that you've started to say *cwtch*.",
        "### Ways of talking\n\nHabits of conversation are also culture. They are the easiest thing to misunderstand, because nobody tells you that they're there.",
        { tab: [["Habit", "Can be meant as", "Can be heard as"], ["“How are you?” in a British or American shop", "Hello.", "Do you really want to know?"], ["Looking a grown-up straight in the eye", "I'm listening. (many places in Norway)", "I'm being cheeky. (some places elsewhere)"], ["A long pause", "I'm thinking about what you said.", "I'm angry. Or: It's your turn."], ["“We must have coffee some time.”", "I like you.", "Which day?"], ["No *please* or *thank you*", "My language does it in another way.", "Rude."]], t: "“Can be”, not “is”. There's always somebody who does it differently." },
        "### Careful with the big words\n\nA **stereotype** is a finished answer to a question you haven't asked. *The British love tea.* Many do. Saleh drinks coffee. The way out is simple: Say *some* or *many*, give your source, and be more curious about the person in front of you than about the group.",
        Feil("People from Somalia always … They are all … That's just how they are.", "**Some** families I know … **According to** … **I've noticed that** …\n\n*Always, all* and *they* are the three words that turn an observation into a prejudice. Try to put the word *Norwegians* into the sentence instead. Do you still agree?"),
        Regel("Identity is a list, not a fraction.\n\n*melting pot, salad bowl, belong, heritage, prejudice, stereotype*\n\n*Some* and *many*, never *all* and *always*. Ask the person, not the group."),
        To("**Five things on a badge.** Write five words that say who you are, without your name, age, country or looks. Swap with somebody. Ask each other about the word that surprised you most. Then cross out one of your own. Which one was the hardest to lose?")
      ], oppg: [
        O(1, "Choose the right word: *heritage, belong, prejudice, diversity, refugee*.\n\na) an opinion about people you don't know, without any good reason b) customs and stories you've got from those who came before you c) somebody who has had to flee d) many different kinds of people in one place e) feel at home somewhere", "a) prejudice b) heritage c) refugee d) diversity e) belong"),
        O(2, "Make the sentences fair. Use *some, many, often* or a source.\n\na) Americans are loud. b) Teenagers never listen. c) Norwegians don't talk to strangers. d) Everybody in London is in a hurry.", "For example: a) Some Americans I've met talked louder than I'm used to. b) Many teenagers listen, but not always while you're talking. c) Many Norwegians leave strangers in peace on the bus. On a mountain, they say hello to everybody. d) Many people in London walk fast, at least on a Monday morning."),
        O(3, "Idris says that some things about him depend on where he is. Give one example from his text. Then write three sentences about yourself that begin *I'm all … when …*", "For example: He's “all Welsh when Wales are playing” and “all Somali when my aunt has cooked”. · I'm all Sunnmøre when somebody criticises the weather there. I'm all goalkeeper when somebody throws me an apple. I'm all big sister when the phone rings late."),
        O(4, "Melting pot, salad bowl or conversation? Which picture do you think describes your own town or school best? Write 80–100 words, and mention something that your picture *doesn't* manage to show.", "For example: Our school is more like a salad bowl. There are eleven languages in my class, and you can hear most of them in the break, but in the canteen people mostly sit with those they already know. In lessons it's more like a conversation, because we have to use each other's words. The salad bowl doesn't show that people move. My best friend sat at another table for a year. Then she forgot her lunch, and that was that. No salad does that."),
        W(5, "Write a personal essay (250–300 words) with the title “Which is it?” It can be about a name, a dialect, two homes, two languages, a team or a place. Take your ending from something you mentioned at the beginning.", "**Which is it?** · I have two front doors. One is green and one is a kind of tired white. My toothbrush lives behind both of them. · When I was little, people used to bend down and ask me where I *really* lived. I think they meant it kindly. I used to answer with whichever door I'd come out of that morning. Then they'd smile and say, “But which one is home?” as if it was a test and I'd forgotten to revise. · Behind the green door we speak loudly and eat late. Nobody can find the scissors. Behind the white one there's a list on the fridge, and it's always right. I'm not a different person there, but I do walk differently. I put my shoes straight. I've noticed that I put them straight behind the green door too now, and that my dad has started to look at them. · Last winter we had to draw our house at school. I asked if I could use both sides of the paper. The teacher said yes at once, without bending down. I drew the green one first. Then I held it up to the window to draw the other, and I saw that the light came through. The two doors were in exactly the same place. · I used to think that I had half of two homes. It's not that. I've got two keys on one ring, and they make a noise when I run. My little brother can hear it from the stairs. He opens the door before I've found the right one. · “It's me,” I say. · He never asks which.")
      ] },

      { navn: "In the hall: The others", ferd: [], km: "KM13384 KM13387 KM13377", inn: [
        Del("The others", "Saturday 14 August 2027, the village hall", "Morning", `
          “I don't know what it is,” said Live. “I'll just read it. Exactly as it stands.”

          Everybody was there. Ørjan had come in from the workshop with metal dust in his eyebrows. The plate was ready, he said, and it was as empty as his stomach. The ceremony was at two.

          She read it as you read Norwegian, with all the letters. “*Ak-mæ-ju-sof-a-li-fa-ra …*”

          “Slower,” said Hodan.

          “*Said-na-sær*.”

          Saleh put his cup down. It hit the edge of the saucer.

          “*Ab-di-dja-ma*,” read Live.

          Nobody breathed. Sahra had got to her feet. “Say that again.”

          “*Abdi. Djama.*”

          “That's how my gran says it,” said Sahra. “That's *exactly* how my gran says it.” Her voice had gone very small. “That isn't a clerk. That's somebody who *listened*.”

          Then everything happened quickly. Hodan had her pencil out. Idris ran for the crew list. Live read, a few letters at a time, and Hodan and Sahra and Saleh heard the names arrive, one after the other, as if there were people on the stairs. *Akmæjusof*. Ahmed Yusuf. The clerk had called him Ahmed Joseph. *Norosman*. “Nur Osman,” said Hodan. “And they made him *Norman Osmond*!” *Omarismail* was Omar Smile. *Mosehærsi* was Moses Hearsay. *Salimdjoma. Hasanælmi. Kasimali.* It was very quiet when she had finished. The page was the same as before. But now it had spaces in it.

          “Eleven,” said Geir.

          “He'd just been pulled out of the sea,” said Idris slowly. “He was twenty-three. He couldn't write their names in Norwegian, and she couldn't write them in Somali. So he said them. And he told her that it wasn't much to carry.”

          Anton had been listening with his head on one side while Hodan spoke behind his shoulder. “It wasn't a prayer, then,” he said.

          “I'm not so sure,” said Hodan, and she didn't interpret that.

          Geir was counting on his fingers again. “Eleven names, two words in each. That's twenty-two. Then we have …” He sighed. “Three left. I said it on Thursday. Nobody can say anything in three words.”

          “I know somebody who can,” said Idris, and Saleh coughed.

          Philippa was standing in front of the photo of the old stone. “*And 11 others*,” she read, half to herself.

          “*Other than who?*” said Live.

          She hadn't meant to say it aloud. It was what Idris had asked on Monday. It was the first thing anybody had said that whole week that mattered, and they had spent five days answering everything else.

          Idris stared at her. Then he went over to the line, turned Draft 5 round to the clean side, and wrote three words at the top of it.

          They all looked at it for a while.

          “It isn't an apology,” said Philippa.

          “No,” said Saleh. “They don't need a sorry. They need a name.”

          “I want both,” said Sahra.

          Philippa nodded. She sat down at the end of the table, took a sheet of paper with the company's name at the top, and wrote without stopping. It was a letter to a priest who had been dead for eighty years, and it began: *Reverend Sir, Thank you for your letter of 20 November 1916. Here are the names you asked for.* Further down it said: *We left out eleven men. We are sorry.* There were no lawyers in it. She read it aloud at two o'clock from the churchyard wall, in a clear voice, and she signed it in front of everybody.

          But that was later. First Ørjan had to count. He did it with a black thumb, name by name, and moved his lips.

          “There ought to be an *and*,” said Geir. “Before Qasim Ali. Grammatically.”

          “Then it's twenty-six,” said Ørjan.

          Everybody looked at Live.

          “Leave it out,” she said. “An *and* tells people that you've finished.”

          Ørjan put his pencil behind his ear. “Twenty-five,” he said. “And the commas are free.”
        `, "workshop = verksted; eyebrow = øyenbryn; edge = kant; saucer = skål (til kopp); gran = bestemor; sigh = sukke; cough = hoste; stare at = stirre på; dust = støv; thumb = tommel; stomach = mage; ceremony = seremoni"),
        { f: utkast(6, "Saturday 14 August", "The others were Ahmed Yusuf, Ali Farah, Said Nasser, Abdi Jama, Mohamed Saleh, Nur Osman, Omar Ismail, Salim Juma, Musa Hersi, Hassan Elmi, Qasim Ali.", { av: "Written by Ali, Berit and everybody else" }), t: "Draft 6. All the squares are full." },
        { tab: [["What Berit wrote", "What the clerk wrote", "The name"], ["akmæjusof", "Ahmed Joseph", "Ahmed Yusuf"], ["alifara", "Ally Farrer", "Ali Farah"], ["saidnasær", "Side Nazzer", "Said Nasser"], ["abdidjama", "Abdy Jammer", "Abdi Jama"], ["mohamesalæ", "Mahomet Sally", "Mohamed Saleh"], ["norosman", "Norman Osmond", "Nur Osman"], ["omarismail", "Omar Smile", "Omar Ismail"], ["salimdjoma", "Slim Jumer", "Salim Juma"], ["mosehærsi", "Moses Hearsay", "Musa Hersi"], ["hasanælmi", "Hassan Elmy", "Hassan Elmi"], ["kasimali", "Cassim Alley", "Qasim Ali"]], t: "He wrote what he expected to hear. She wrote what she heard." },
        Del("Ah, hardy", "Saturday 14 August 2027, the churchyard", "Afternoon", `
          When it was over, people stood about in the sun with cake on paper plates. Philippa's letter had been read, first in English and then in Norwegian. The eleven roses lay in the grass, nine white ones and two yellow. The metal was still warm from Ørjan's drill.

          Anton wanted to go over and feel the letters with his fingers. He wouldn't take anybody's arm. He got as far as the gap in the wall, where there is a step that everybody on Ternvær knows about, and there his foot stopped and the rest of him went on.

          Idris got to him first. He caught him under both arms, held him, and set him on his feet as if he weighed nothing.

          “Ah, hardy,” said Idris.

          He said it without thinking, as you do.

          Anton didn't let go of his sleeve. He stood quite still. All the colour had gone from his face, and Live thought that he was ill. She came running, and Hodan came behind her, more slowly.

          “*Ka du sa?*” said Anton.

          “What did you say?” said Live.

          “Nothing,” said Idris. “Sorry. It's just a thing we say at home. When people fall over. *Ah, hardy.* It means *be tough*. My great-great-grandad always said it.”

          Hodan could have interpreted that. She looked at Live and said nothing at all.

          Live said it in Norwegian. When she came to the two words in the middle, she left them as they were. Anton listened to the end. Then he shook his head slowly, and he took hold of the boy with his other hand too, by both arms, just as he had been held himself. He said it back to him. It was the same sound. It was long and open, and it ended with the mouth not quite closed. But it had come the other way.

          “*Æ har dæ*,” said Anton Berntsen. And then, quietly, to Idris, more than he had said all week: “*Ho mor sa det. Kvar gang æ datt. Heile livet.*”

          Live opened her mouth.

          She knew every word. She'd had an uncle in the north all her life. It was the easiest sentence anyone had given her since Monday, and it took her a long time, because she waited until she knew what he meant.

          *When they say* I*, you say* I.

          “I've got you,” said Live. “My mother used to say that. Every time I fell. All my life.”

          And then nobody said anything. There had been a girl of fourteen on a beach in the snow. She had held a stranger's hand until it got light, and she'd had no words that he could understand, so she had said the same ones over and over again. He'd taken them home with him. He hadn't known what they meant. He had only known when to use them.

          “*I've got you*,” said Idris. He tried it once more, in the old way, and now he could hear it. He was still holding on to Anton, or Anton to him.

          After a while he got out his phone. It was three o'clock in Cardiff, and somebody would be sitting by the phone.
        `, "drill = bor; gap = åpning; sleeve = erme; stranger = fremmed; over and over again = om og om igjen; set on his feet = sette på beina; ka du sa = nordnorsk: hva sa du; Ho mor sa det. Kvar gang æ datt. Heile livet. = nordnorsk: Mor sa det. Hver gang jeg falt. Hele livet."),
        { f: melodiFig(), t: "The same sounds. One of them is written by ear." },
        { f: plate(), t: "The plaque on Ternvær. Twenty-five words." },
        Spm(["Why was Berit's list better than the company's, although she didn't understand a word of it?", "She wrote down the sounds as they were, letter by letter. The clerk replaced them with English words and names that he already knew."], ["“An *and* tells people that you've finished.” Why is that a good reason for leaving it out?", "For example: Without the *and*, the list feels open, as if there could be more to say about each of them. And the work of remembering isn't over because there's a plate on the wall."], ["Look back at chapter 1. Which clues to *Ah, hardy* did you get there?", "Idris says it when he picks up a boy who has fallen. We're told that it doesn't quite sound like *hardy*, that it is longer, and that his mouth stays open at the end. And Anton had already gone home, so he didn't hear it."], ["Why does Live say “I've got you” and not “He says that his mother …”?", "It's Hodan's first rule: When they say *I*, you say *I*. The interpreter is the speaker's voice. That way Idris hears it as Anton says it, straight to him."], ["Philippa's letter has the sentence “We left out eleven men. We are sorry.” Compare it with Draft 3.", "Draft 3 was passive and had nobody in it: “It is regretted that …” Now it says *we*, it says what they did, and it's eight words long."]),
        "### Test yourself\n\nThe last test before the exam chapter."
      ], oppg: [
        O(1, "Say it in English.\n\na) engelsk som verdensspråk b) urfolks rettigheter c) fordommer d) tilhørighet e) Hun har lært det som andrespråk.", "a) English as a world language b) the rights of Indigenous peoples / Indigenous rights c) prejudice d) belonging e) She has learned it as a second language."),
        O(2, "Fill in the right year: *1607, 1825, 1840, 1948, 2017*.\n\na) The Treaty of Waitangi is signed. b) English people settle in Virginia. c) The *Empire Windrush* arrives at Tilbury. d) The Whanganui River becomes a legal person. e) The *Restauration* leaves Stavanger.", "a) 1840 b) 1607 c) 1948 d) 2017 e) 1825"),
        Par(2, "An English clerk has written down five Norwegians. Read the names aloud. Who were they?", [["<Shell Burger>", "Kjell Berger"], ["<Goodroom Doll>", "Gudrun Dahl"], ["<Tore Burn Johnson>", "Torbjørn Johnsen"], ["<Sea Moon Lee>", "Simon Lie"], ["<Hair Man How Gun>", "Herman Haugen"]]),
        O(3, "Do what Berit did. Write these English sentences as they *sound*, with Norwegian letters and without spaces. Then let somebody read them aloud. Do they come out right?\n\na) I love you. b) What's your name? c) See you on Saturday.", "For example: a) ailavvjø b) wåtsjoneim c) sijåånsættedei. (There are many ways of doing it. The test is whether an English speaker would understand it when it's read aloud.)"),
        O(4, "Put all six drafts next to each other. Who is the subject in each of them (who *does* something), and what does the reader get to know? Which one would you have chosen, and why?", "For example: 1: the brave villagers. We learn about their courage. 2: this village. We hear about its guilt, for something it hadn't done. 3: nobody. We only learn that something is “regretted”. 4: eleven men, and *we*. We learn that something is missing. 5: empty. 6: the others. We get the names, which was the question all along. · I would have chosen the last one, because it's the only one that is about *them* and not about us. But number 4 is the one that made it possible."),
        W(4, "Write the whole of Philippa's letter to the priest (80–120 words). It begins: “Reverend Sir, Thank you for your letter of 20 November 1916. Here are the names you asked for.” Use plain English. No passive, and no lawyers.", "Reverend Sir, · Thank you for your letter of 20 November 1916. Here are the names you asked for. · You wrote to us three times. We answered once, and we told you that it was not necessary to trouble you with the others. It would have been no trouble. We had a list of their names, their ages and their work. We simply didn't send it. · We left out eleven men. We are sorry. · You asked them what they wanted, and you gave it to them. Then you asked us, and we gave you a stone. · Yours faithfully, · Philippa Grant"),
        W(5, "Write the last scene from Anton's or Idris's point of view (200–250 words), or write the phone call between Idris and his grandfather. Use the words *Ah, hardy* at least twice, with two different meanings.", "“Grandad? It's me.” · “I know it's you. It says so on the phone. Well?” · “We've got the names.” · It was quiet. I could hear his kitchen clock, all the way from Cardiff. · “All of them?” · “All eleven. He *said* them to her. The girl. She wrote them down the way he said them.” · “Read them to me.” · I read them to him. I did it slowly. After each one he said *yes*, very quietly, as if he was ticking them off, although he had never heard them before. · “There's something else,” I said. “You know *Ah, hardy*.” · “Of course I know *Ah, hardy*. I fell off that garage roof in 1959.” · “It isn't English.” · “It isn't Welsh, I can tell you that.” · “It's Norwegian. From up here. It's what she said to him all night, when he'd come out of the water. It means *I've got you*.” · The clock went on. Then I heard a chair being pulled out. · “He said it to me when my mum died,” said Grandad. “I was nine. I thought that he was telling me to be tough.” He blew his nose for a long time. “I've been cross with him about that for sixty-seven years.” · “Ah, hardy, Grandad,” I said. · “Yes,” he said. “I can hear it now.”")
      ] }
    ],
    sam: [
      "**World English:** ships, empire and then American films and technology. Three out of four speakers learned it as an extra language.",
      "**Domain loss:** when English takes over a whole field, the other language stops making words for it.",
      "**Clear English** for an international table: short sentences, plain words, pauses, and check.",
      "**Indigenous rights:** treaty, land rights, court decision, consent. Name the people and use the present tense.",
      "**Identity** is a list, not a fraction. *Some* and *many*, never *all* and *always*.",
      "**The interpreter's rules:** say *I*, don't make it prettier, leave the silence in, and when you're wrong, say it aloud."
    ], samf: sluttside(["Give two reasons why English became a world language.", "What is domain loss? Give an example from your own life.", "What did the Whanganui law decide?", "Why should you be careful with the word “discovered”?", "Finish the sentence: I'm all … when …", "Read the eleven names on the plaque aloud, slowly."], ["Say it so that the whole table understands", spalter([["Hard to follow", ["Let's wrap this up.", "It's not my cup of tea.", "at your earliest convenience", "The meeting has been put back."], RUST], ["Clear", ["Let's finish.", "I don't like it very much.", "as soon as you can", "The meeting will be later."], GRAN]], { strek: true })], ["Four words from the law", felt([["treaty", "a formal agreement", BLAA], ["consent", "a yes that you give freely", FAG], ["land rights", "the right to use an area", GRAN], ["self-government", "a people decides for itself", LILLA]], { kol: 2, h: 84 })])
  }]);

  function melodiFig() {
    return fig(900, 220, r(0, 0, 900, 220, BUNN) + r(20, 20, 410, 180, HVIT, 6, `stroke="${BLAA}" stroke-width="3"`) + r(470, 20, 410, 180, HVIT, 6, `stroke="${FAG}" stroke-width="3"`) + tx(225, 60, "Cardiff, 2027", { s: 21, f: BLAA }) + tx(675, 60, "Ternvær, 1916", { s: 21, f: FAG }) + tx(225, 118, "Ah, hardy", { s: 42, v: 600, font: SERIF }) + tx(675, 118, "Æ har dæ", { s: 42, v: 600, font: SERIF }) + tx(225, 168, "“be tough, I suppose”", { s: 22, v: 550 }) + tx(675, 168, "“I've got you”", { s: 22, v: 550 }), "To ruter: Cardiff 2027, Ah, hardy, be tough, I suppose. Ternvær 1916, Æ har dæ, I've got you.");
  }
}];
