/* Engelsk 10, kapittel 2: If We Had Known */
BOKER["engelsk-10"].mer = [...(BOKER["engelsk-10"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, GULL, GRAN, BLAA, RUST, LILLA, HVIT, BLEKK, r, tx, s, c, p, pil, fig, lys, brekk, linjer, BUNN, scene, utkast, kjede, felt, spalter, soyler, tidslinje, setning, skala, Les, Del, Spm, ark, merket, hoyt, sluttside, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-10"].verktoy();
  // Verbtidene: tre spalter (tid) og to rader (hendelse / holder på)
  const tider = () => fig(900, 330, r(0, 0, 900, 330, BUNN) + ["PAST", "NOW", "FUTURE"].map((t, i) => r(196 + i * 234, 12, 224, 40, [RUST, FAG, BLAA][i], 4) + tx(308 + i * 234, 40, t, { s: 22, f: HVIT })).join("") + [["an event", "or a habit", ["I dug", "I dig", "I will dig"]], ["in progress", "be + -ing", ["I was digging", "I am digging", "I will be digging"]], ["looking back", "have + -ed", ["I had dug", "I have dug", "I will have dug"]]].map(([a, b, l], j) => tx(20, 90 + j * 88, a, { s: 24, a: "start", v: 800 }) + tx(20, 118 + j * 88, b, { s: 20, a: "start", v: 550, f: GRAA }) + l.map((t, i) => r(196 + i * 234, 62 + j * 88, 224, 78, HVIT, 4) + tx(308 + i * 234, 109 + j * 88, t, { s: 25, v: 600 })).join("")).join(""), "Verbtidene i et rutenett. Fortid: I dug, I was digging, I had dug. Nå: I dig, I am digging, I have dug. Framtid: I will dig, I will be digging, I will have dug.");
  // Ett steg tilbake: tre trinn i en trapp
  const trapp = () => fig(900, 300, r(0, 0, 900, 300, BUNN) + r(560, 60, 320, 190, lys(BLAA, .7), 4) + r(290, 130, 270, 120, lys(FAG, .7), 4) + r(20, 200, 270, 50, lys(RUST, .7), 4) + linjer(720, 104, ["NOW, and real", "I have a car.", "I don't have a car."], { s: 24, v: 700, mellom: 34 }) + linjer(425, 170, ["NOW, but not real", "I wish I had a car."], { s: 24, v: 700, mellom: 34 }) + linjer(155, 224, ["THEN, and not real"], { s: 24, v: 700 }) + tx(155, 282, "I wish I had had a car.", { s: 23, v: 700 }) + s("M600 48Q500 20 452 112", FAG, 4, `stroke-dasharray="3 9"`) + pil(456, 104, 450, 122, FAG, 4) + s("M330 118Q220 110 186 178", FAG, 4, `stroke-dasharray="3 9"`) + pil(190, 170, 183, 190, FAG, 4) + tx(486, 40, "one step back", { s: 21, f: FAG, a: "end", v: 750 }) + tx(196, 118, "two steps back", { s: 21, f: FAG, a: "end", v: 750 }), "En trapp med tre trinn. Nå og virkelig: I don't have a car. Ett steg tilbake, nå, men ikke virkelig: I wish I had a car. To steg tilbake, da, og ikke virkelig: I wish I had had a car.");
  // Tegnene som trafikkskilt
  const skiltene = () => fig(900, 250, r(0, 0, 900, 250, BUNN) + [["full stop", ".", "Stop. New sentence.", RUST], ["comma", ",", "Slow down.", GULL], ["semicolon", ";", "Nearly stop. The road goes on.", LILLA], ["colon", ":", "Look ahead: here it comes.", BLAA]].map(([n, t, m, f], i) => { const x = 118 + i * 221; return r(x - 4, 116, 8, 40, GRAA) + (i === 0 ? p(`M${x - 26} 20H${x + 26}L${x + 50} 44V92L${x + 26} 116H${x - 26}L${x - 50} 92V44Z`, f) : i === 1 ? p(`M${x} 12L${x + 60} 116H${x - 60}Z`, f) : i === 2 ? c(x, 68, 50, f) : r(x - 50, 18, 100, 100, f, 8)) + tx(x, i === 1 ? 104 : 88, t, { s: 78, f: i === 1 ? BLEKK : HVIT, v: 800 }) + tx(x, 184, n, { s: 24, v: 800 }) + linjer(x, 210, brekk(m, 200, 20), { s: 20, v: 550, mellom: 25 }); }).join(""), "Fire tegn som trafikkskilt. Punktum: stopp. Komma: sakte. Semikolon: nesten stopp. Kolon: se framover.");
  return ut([{
    navn: "If We Had Known", f: scene(2),
    laer: ["Move safely between all the tenses in a longer text", "Talk about wishes, regrets and things that never happened", "Know when to say *to do* and when to say *doing*", "Give your sentences variety, weight and a good ending", "Use commas, colons and semicolons on purpose"],
    inn: [
      Del("Who are they?", "Tuesday 10 August 2027, the quay", "Morning", `
        The real interpreter came on the morning ferry. She was called Hodan Warsame, she was fifty-one, and she had a small suitcase and a large thermos. She had interpreted for ministers, for murderers and once for a man who had swallowed his own wedding ring.

        “Which was the worst?” asked Live.

        “The ministers,” said Hodan. “They never finish their sentences.”

        In the hall, there were two sheets on the line now. Hodan read them both, standing up, with her coat on. Then she sat down with the pages that Idris had typed on Monday and read them twice.

        “It's good,” she said. “You have a good ear.”

        Live could feel her face getting warm.

        “Who are *they*?”

        “Sorry?”

        “*They did not want them inside the wall.*” Hodan put a finger on the line. “Who are *they*?”

        “The village,” said Live. “The people who decided things.”

        “It says so?”

        “Not in so many words.”

        Hodan looked at her for a while. It wasn't an unkind look. It was the look of somebody who has heard a small noise in a car engine.

        “In my job there are four rules,” she said, and held up a finger for each. “One. When they say *I*, you say *I*. You are not telling a story about them. You are their voice. Two. Don't make it prettier. If they are rude, you are rude. Three. Silence is also something they said. Leave it in.”

        “And the fourth?”

        “The fourth is the only difficult one. I'll tell you when you need it.” She unscrewed the thermos. “Are you sure about this line, Live?”

        “Yes,” said Live.

        “Good,” said Hodan. She wrote something very small in her notebook, with a pencil.
      `, "murderer = morder; swallow = svelge; wedding ring = giftering; a good ear = godt øre; engine = motor; rude = uhøflig, frekk; unscrew = skru opp"),
      { f: utkast(2, "Tuesday 10 August", "In 1916 this village refused to bury eleven men inside the wall, because they were foreigners. We apologise.", { av: "Written by Idris, at half past two in the morning" }), t: "Draft 2. It had seven words left, and it had used none of them to be polite." },
      Spm(["Why is a noise in a car engine a good picture of what Hodan has noticed?", "It's small, and everything still seems to be working. But somebody with experience knows that it may mean something is wrong inside."], ["Draft 2 says “because they were foreigners”. Does Berit's notebook say that?", "No. The notebook doesn't give any reason. Idris has added it himself, because it seemed the obvious explanation to him."], ["Why won't Hodan say what the fourth rule is?", "We don't know yet. For example: She may want Live to discover it herself. What do *you* think it could be?"])
    ],
    del: [
      { navn: "All the tenses together", ferd: ["e10-tider"], km: "KM13375 KM13389", antall: [1, 1, 1, 1, 1], inn: [
        "Geir had asked everybody to say something about their family. Idris went first. He stood up, sat down again and told it to the table.",
        Les("What my family says", "Idris Hassan, typed up from a recording", `
          I should say first that I never met him. He died in 1961. But I've been hearing about him all my life, so sometimes it feels as if I did.

          His name was Ali Hassan, and he had already been at sea for five years when he came to Cardiff. He lived in a boarding house in Bute Street with other Somalis. My great-grandad used to say that you could walk down that street and hear thirty languages before lunch. In November 1916, Ali was working as a fireman on the *Good Intent*. That doesn't mean what you think. A fireman on a steamer didn't put fires out. He kept them going.

          They were taking coal to Russia. The ship hit the rocks at two in the morning, and he was off duty, so he was sleeping. That's why he's alive. Well, *was* alive. The men who were working down there never had a chance.

          He told his children very little. While he was hanging on to a rope, he'd lost his boots. When they pulled him out, a girl held his hand until it was light, and she kept saying something to him. That's all we've got. If you asked him about the others, he would go out and water the tomatoes.

          Afterwards he went back to Cardiff, and in 1920 he married a girl from Merthyr called Gwen. He worked on the ships until 1948. By then his grandchildren were on the way, and one of them is my grandad. He's seventy-six now, and he still lives three streets away from Bute Street. He's been trying to find out about the shipwreck since he retired.

          He can't fly because of his heart. So I'm going to ring him tonight, as soon as we've finished, and he'll be sitting by the phone. He will have been sitting there since about four.
        `, "boarding house = pensjonat, losjihus; fireman = fyrbøter (på skip), ellers brannmann; off duty = fri, ikke på vakt; hang on to = klamre seg til; rope = tau; retire = pensjonere seg; shipwreck = forlis; recording = opptak"),
        "Idris uses more than ten different verb forms in there without thinking about it. You can too, if you ask yourself two questions. **When is it?** And **is it an event, something in progress, or something I'm looking back on?**",
        { f: tider(), t: "Three times, three ways of looking. *Dig* is irregular: dig, dug, dug." },
        "### Three pairs that decide most cases\n\n**Past simple or past continuous?** The long action is the background, and the short one cuts into it. *He **was sleeping** when the ship **hit** the rocks.*\n\n**Past simple or past perfect?** If you go back from a point in the past, you need *had*. *When they pulled him out, he **had lost** his boots.* The boots were lost first.\n\n**Past simple or present perfect?** A finished time takes the past simple: *He **died** in 1961.* If the time isn't finished, or if only the result matters, use *have*: *I**'ve heard** about him all my life.* Norwegian says «Jeg har sett ham i går». English never does.",
        { f: tidslinje([["earlier", "had already been at sea", LILLA], ["1916", "was sleeping", BLAA], ["2 a.m.", "hit the rocks", FAG], ["until now", "has been trying since he retired", GRAN], ["tonight", "is going to ring", RUST]], { h: 280 }), t: "Idris's story on a line. Find the sentences in the text." },
        "### Have been + -ing\n\nThis one tells us that something has gone on for a while, and that it matters now. It is perfect when you can see the traces: *It **has been raining**. The steps are wet.* It's also the natural choice with *for* and *since*: *He **has been trying** to find out since he retired.*\n\nBut some verbs don't like *-ing*. **Know, like, believe, want, need, understand** and **belong** describe a state, not something you're busy doing. So it is *I **have known** him for years*, never *I have been knowing*.\n\n### The future has four faces\n\n- a plan you've already made: *I**'m going to** ring him tonight.*\n- a decision you make this second: *Wait, **I'll** help you.*\n- an appointment: *We**'re meeting** at nine.*\n- a timetable: *The ferry **leaves** at 14.10.*\n\nAnd after **when, until, before, as soon as**, English uses the present, even when it is all about the future: *I'll ring as soon as we **finish**.*",
        Feil("I am here since Monday, and I will call you when I will get home.", "I **have been** here since Monday, and I'll call you when I **get** home.\n\nWith *since* and *for* you need *have* if it's still going on. There is no *will* after *when*, *until* or *as soon as*."),
        Regel("When is it? Event, in progress, or looking back?\n\n*was sleeping* (background) – *hit* (event) – *had lost* (before that)\n\nyesterday, in 1961, last week: past simple. *since, for, so far, never*: have."),
        Note("A **fireman** on a steamship shovelled coal into the fires. A **trimmer** brought him the coal. Below deck it could be more than 40 degrees. On many British ships around 1900, the men who did this work came from Yemen, Somaliland, India or West Africa, and they were often paid less than the others.")
      ], oppg: [
        O(1, "Put the verb in the right form.\n\na) Look! It ___ (snow). b) He ___ (die) in 1961. c) They ___ (sleep) when the ship hit the rocks. d) I ___ (know) her since year one. e) The ferry ___ (leave) at ten every day.", "a) is snowing b) died c) were sleeping d) have known e) leaves"),
        O(2, "Choose the right form.\n\na) I (saw / have seen) him yesterday. b) She (works / has worked) here since 2019. c) When we arrived, the film (already started / had already started). d) I'll wait until you (are / will be) ready. e) We (have waited / have been waiting) for an hour, and I'm frozen.", "a) saw b) has worked c) had already started d) are e) have been waiting"),
        O(3, "Explain the difference in meaning.\n\na) When I came home, Dad cooked dinner. / When I came home, Dad was cooking dinner. b) She has lived in Hull for ten years. / She lived in Hull for ten years. c) I've read your book. / I've been reading your book.", "a) *cooked*: he started when I came. *was cooking*: he had already started and was in the middle of it. b) *has lived*: she still lives there. *lived*: she doesn't any more. c) *'ve read*: I've finished it. *'ve been reading*: I've started, but I'm probably not finished."),
        O(4, "“He will have been sitting there since about four.” Idris's last sentence uses a rare form. What does it tell us about his grandad, and why is it a better ending than “He'll be there”?", "It looks back from a point in the future: When Idris rings, his grandad has already been waiting for hours. The form shows how long and how patiently he waits, and how much it means to him. “He'll be there” only says that he'll be at home."),
        W(5, "Tell a story from your own family, or an invented one, in 120–150 words. Use at least seven different verb forms. Underline them afterwards and check why each one is there.", "My grandmother **has** never **learned** to swim, although she **lives** ten metres from the sea. In 1974 she **was walking** on the quay with a cake when she **slipped**. The cake **had taken** her all morning. She **went** under, she **came** up again, and a man in a boat **shouted**: “Let go!” She **didn't let** go. When he finally **pulled** her out, she **was** still **holding** the plate over her head. They **have been** married for fifty-two years. He **has been telling** that story for just as long, and every time, the cake **gets** bigger. Next summer they**'re going to have** a party on the same quay. She**'ll be wearing** a life jacket. He **says** that he**'ll bring** the boat."),
      ] },

      { navn: "If only", ferd: ["e10-wish"], km: "KM13375 KM13389", antall: [1, 1, 1, 1, 1], inn: [
        "Geir likes exercises where people write on cards. This one was called “If only”. Everybody had to finish the sentence and pin the card to the board. Hodan translated the ones from the village.",
        Les("If only", "Cards from a pinboard, Tuesday 10 August", `
          “I wish I had asked my mother more questions while she could still answer.” *Anton*

          “If the captain had waited one more day, nobody would ever have heard of Ternvær.” *Geir*

          “I wish people would stop introducing me as *the girl from Africa*. I'm from Berbera. You don't say *the man from Europe*.” *Sahra*

          “If the church books hadn't burned in 1944, we would know more today.” *Local history group*

          “If I had known that there was going to be so much talking, I would have charged for the commas.” *Ørjan*

          “I wish our company had kept better records. I also wish my boss would stop ringing me.” *Philippa*

          “If Ali Hassan had let go of that rope, I wouldn't be standing here. It's a strange thing to think about at breakfast.” *Idris*

          “If I had a pound for every time someone's asked where I'm *really* from, I'd buy the ferry.” *Saleh*

          One of the cards was blank. It had been folded twice, and nobody asked whose it was.
        `, "pin = feste med stift; pinboard = oppslagstavle; introduce = presentere; church book = kirkebok; record = arkiv, opptegnelse; let go of = slippe; blank = tom; fold = brette"),
        "All these sentences are about something that isn't true. English has a neat way of showing that: The verb **takes one step back in time**.",
        { f: trapp(), t: "The further back the verb goes, the further away it is from the real world." },
        "### Wishes\n\n- about **now**: *I wish I **had** more time.* (I haven't.)\n- about **then**: *I wish I **had asked** her.* (I didn't.)\n- about something **others** do that annoys you: *I wish he **would** stop ringing.*\n\n*If only* means the same, but with more feeling: *If only I had asked!*\n\n### The past that never happened\n\nThe **third conditional** describes something that didn't happen, and a result that didn't come. It is the grammar of regret, and also of relief.",
        { f: setning([[["If the captain", LYSGRAA], ["had waited", FAG, "had + participle"], ["one more day,", LYSGRAA]], [["the ship", LYSGRAA], ["would have survived", BLAA, "would have + participle"], ["the storm.", LYSGRAA]]]), t: "He didn't wait. It didn't survive." },
        "You can replace *would* with *might* or *could* when you are less sure. *If they had rung the bell, somebody **might have heard** it.*\n\n### When the past explains the present\n\nSometimes the cause lies in the past, but the result is here **now**. Then you mix: *had* in the first half, plain *would* in the second. Idris does it: *If Ali **had let** go, I **wouldn't be** standing here.*",
        { tab: [["", "If …", "…, then"], ["Real", "If you **ask** her,", "she **will tell** you."], ["Not real now", "If I **knew** the answer,", "I **would tell** you."], ["Not real then", "If I **had known**,", "I **would have told** you."], ["Then → now", "If I **had listened**,", "I **wouldn't be** here."]], t: "You met the first two in Engelsk 9. The last two are new." },
        Feil("If I would have known it, I would have said something.", "If I **had known** it, I **would have said** something.\n\n*Would* stands in the result, never right after *if*. The same goes for wishes about yourself: not *I wish I would have a dog*, but *I wish I **had** a dog*."),
        Note("In formal English you may meet a version without *if*: ***Had I known**, I would have written sooner.* It looks grand and belongs in letters and speeches. *If I **were** you* is also old and still correct. *If I was you* is what most people say in the kitchen."),
        Regel("One step back = not real. *I wish I had.* Two steps back = too late. *I wish I had had.*\n\nIf + **had** done …, **would have** done …\n\nNever *would* right after *if*."),
        To("**It could have gone the other way.** Tell each other about a small thing that turned out to be important: a bus you missed, a seat you chose, a message you nearly didn't send. Finish with a sentence that begins *If I hadn't …*")
      ], oppg: [
        O(1, "What's the truth? Write what is or was really the case.\n\na) I wish I had a brother. b) I wish I had learned to swim. c) If only it weren't raining! d) If she had seen us, she would have waved.", "a) I don't have a brother. b) I didn't learn to swim. c) It's raining. d) She didn't see us, and she didn't wave."),
        O(2, "Complete the sentences with the right form of the verb.\n\na) If I ___ (know), I would have told you. b) I wish I ___ (not eat) that fish. c) If he had left earlier, he ___ (catch) the ferry. d) I wish you ___ (stop) humming. e) If we had bought the house, we ___ (live) there now.", "a) had known b) hadn't eaten c) would have caught d) would stop e) would be living (would live)"),
        O(3, "Turn the facts into one sentence with *if*.\n\na) The fog was thick. They didn't see the lighthouse. b) Berit's uncle had been to America. That's why she knew some English. c) I didn't take a map. Now I'm lost.", "a) If the fog hadn't been so thick, they would have seen the lighthouse. b) If Berit's uncle hadn't been to America, she wouldn't have known any English. c) If I had taken a map, I wouldn't be lost now."),
        O(4, "Look at the blank card. Write what you think it would have said if the person had dared. Write two versions: one about the past and one about now.", "For example: I wish I hadn't skipped that line. · I wish I was brave enough to say it. (Or: I wish I *were* brave enough.)"),
        W(5, "Write a short text called “The other version” (120–150 words). Choose a turning point in history or in your own life, and tell what might have happened if one small thing had been different. Use the third conditional and at least one mixed sentence.", "If my mother hadn't been late for the bus in 1998, she would have sat down next to somebody else. She would have read her book, got off at the station and gone to her exam. She might have passed it. She could have become a vet, as she had planned, and she would probably be standing in a barn right now with her arm inside a cow. Instead, she ran. She got on by the back door, out of breath, and fell over a tuba. If the tuba player hadn't laughed, she wouldn't have been so angry. If she hadn't been so angry, she wouldn't have remembered his face. I play the tuba now. It isn't an instrument anybody chooses. But if the bus had been on time, there would be nobody here to complain about it.")
      ] },

      { navn: "Remember to switch off", ferd: ["e10-gerund"], km: "KM13375 KM13376", antall: [1, 1, 1, 1, 1], inn: [
        "Nobody has ever taken down a notice in the village hall. They just put up new ones next to them. While the others were having lunch, Live translated the wall.",
        Les("Notices on the wall", "The village hall on Ternvær, 1958–2024", `
          **1958** Dancing with skis on is not allowed.

          **1963** Please avoid smoking during the waltz.

          **1971** Please remember to switch off the coffee machine.

          **1971, the day after** Does anybody remember switching off the coffee machine?

          **1979** The wrestling club has stopped meeting on Thursdays. The choir would like to thank them for this.

          **1986** We regret to tell you that the piano has arrived.

          **1987** We regret buying the piano.

          **2003** If the door is stuck, try pushing.

          **2003** I tried to push. *Olaf*

          **2003** If pushing doesn't help, try kicking it.

          **2003** Olaf's foot is much better. He would like to thank everybody for asking.

          **2011** Before leaving the hall, stop to look around. Is there anybody left?

          **2024** We look forward to seeing you at the annual meeting. We are used to waiting.
        `, "avoid = unngå; waltz = vals; wrestling = bryting; choir = kor; regret = beklage, angre; stuck = fast, låst; annual meeting = årsmøte; be used to = være vant til; notice = oppslag"),
        "Norwegian uses «å» for nearly everything: «slutte å røyke, prøve å dytte, huske å skru av». English has to choose between **to do** and **doing**. It isn't you who decides. It's the word in front.",
        { f: spalter([["then: to do", ["decide", "want", "hope", "promise", "offer", "refuse", "learn"], BLAA], ["then: doing", ["enjoy", "avoid", "finish", "keep", "suggest", "mind", "risk"], FAG], ["then: do", ["can, must, should …", "make somebody", "let somebody", "had better", "would rather"], GRAN]]), t: "Say them as pairs: *decide to go, enjoy going, make him go*." },
        "There is a pattern in it, though not a perfect one. **To** often points forward, at something that hasn't happened yet: *I hope to see you.* **-ing** often points at something that is already going on or is an experience: *I enjoy seeing you.*\n\n### The one rule that always works\n\nAfter a **preposition** comes *-ing*. Always.\n\n*before leav**ing** · without say**ing** goodbye · good at draw**ing** · instead of wait**ing** · thank you for ask**ing***\n\nThat's also the reason why it is *look forward to see**ing***. The *to* there isn't part of the verb. It's a preposition. The same thing happens in *be used to wait**ing*** and *object to pay**ing***. Test it: If you can say *I look forward to **it***, then *to* is a preposition.",
        "### Four verbs that change their mind\n\nHere both are correct, but they don't mean the same. That's what the whole joke on the wall is about.",
        { tab: [["Verb", "+ to do", "+ doing"], ["remember", "**remember to switch** it off: don't forget it!", "**remember switching** it off: I have a picture of it in my head"], ["stop", "**stop to look**: stop in order to look", "**stop looking**: don't look any more"], ["try", "**try to push**: it's hard, but make an effort", "**try pushing**: do it and see if it helps"], ["regret", "**regret to tell** you: I'm sorry, but here is bad news", "**regret buying** it: I wish I hadn't"]] },
        Feil("I look forward to hear from you. She made me to laugh. I enjoy to sing.", "I look forward to **hearing** from you. She made me **laugh**. I enjoy **singing**.\n\nThe first one is easy to make, because Norwegian has *å høre* there. And it's in the very last line of the letter, where the reader remembers it."),
        Regel("The word in front decides: *decide **to go***, *enjoy **going***, *make him **go***.\n\nAfter a preposition: always **-ing**, also after *look forward to*.\n\n*stop to* = in order to. *stop doing* = quit."),
        Gjor("Write three notices for your own classroom or kitchen. Use *remember to*, *stop …ing* and *before …ing*. They should be so good that nobody takes them down for sixty years.")
      ], oppg: [
        O(1, "*To do* or *doing*? Use the verb in brackets.\n\na) I want ___ (learn) Welsh. b) She enjoys ___ (swim). c) We decided ___ (stay). d) He's good at ___ (listen). e) Avoid ___ (use) long words.", "a) to learn b) swimming c) to stay d) listening e) using"),
        O(2, "What does it mean? Explain in English or in Norwegian.\n\na) He stopped to drink. b) He stopped drinking. c) I remember locking the door. d) I remembered to lock the door.", "a) He paused in order to have a drink. (Han stoppet for å drikke.) b) He doesn't drink any more. (Han sluttet å drikke.) c) I can see it in my mind: I did it. (Jeg husker at jeg låste.) d) I didn't forget it. (Jeg husket å låse.)"),
        O(3, "Find and correct the mistakes. One sentence is right.\n\na) Thank you for help me. b) They let us to stay. c) I'm not used to getting up early. d) He suggested to take the bus. e) I look forward to meet your family. f) Without to say a word, she left.", "a) for **helping** me b) let us **stay** c) right d) suggested **taking** the bus (or: suggested that we take the bus) e) look forward to **meeting** f) Without **saying** a word"),
        O(4, "Explain what is funny about the notices from 1986 and 1987, and about the two notices from 1971.", "1986: “We regret to tell you” is a formal way of giving bad news, so the piano is presented as a disaster before anybody has played it. 1987: “We regret buying” means that they wish they hadn't. · 1971: “Remember to switch off” is a request. “Remember switching off” asks whether somebody has a memory of doing it. The answer was obviously no, and something must have happened to the coffee machine."),
        W(5, "Write the notices from a place you know: a changing room, a lift, a shared kitchen. The notices should tell a story, although nobody tells it directly. Use at least five verbs from this section, and get *to* and *-ing* right.", "**Monday** Please remember to wash your cup. · **Tuesday** Please stop leaving your cup in the sink. · **Wednesday** I don't remember leaving any cup in the sink. *K.* · **Thursday** Has anybody tried asking K. what his cup looks like? · **Friday** It's blue. I regret telling you this. *K.* · **Monday** We regret to inform you that there has been an accident with a blue cup. · **Tuesday** I look forward to finding out who did it. *K.* · **Wednesday** Thank you for buying a new cup, whoever you are. I promise to wash it. *K.*")
      ] },

      { navn: "Sentences with style", ferd: ["e10-setninger"], km: "KM13389 KM13375", antall: [1, 1, 1, 1, 1], inn: [
        "Idris showed Live something he had written for his school magazine. He had two versions, and he wanted to know which was better. She didn't have to think about it.",
        Les("The night of the thirteenth, twice", "By Idris Hassan", `
          **First version.** It was November. It was night. It was snowing. The ship was going north. It was carrying coal. The men in the engine room were working. The other men were sleeping. The captain couldn't see anything. The ship hit the rocks. There was a loud noise. The water came in. The lights went out. Many men died. It was very sad.

          **Second version.** It was the snow that killed them, not the sea. All evening it had come in from the north-west, thick and soundless, until the man on the bridge could no longer see the front of his own ship. Below deck nobody knew. The fires had to be fed, the coal had to be moved, and in the narrow bunks forward, half a crew slept with their boots on. At two o'clock the *Good Intent* struck. Not once, but three times. Then the lights went out.

          Although there were six lifeboats, only one of them got away. Hanging from a rope in the dark, Ali Hassan heard a dog. He had never been so glad to hear a dog in his life. Where there was a dog, there would be people.

          There were.
        `, "engine room = maskinrom; bridge = kommandobro; soundless = lydløs; bunk = køye; strike (struck) = slå, gå på grunn; lifeboat = livbåt; feed (fed) = mate; narrow = trang, smal"),
        "The first version isn't wrong. There isn't a single mistake in it. But the fourteen sentences all have the same length and the same shape, and after a while the reader stops hearing them. In Engelsk 9 you learned to join short sentences. Now you'll learn to *use* them.",
        { f: soyler([["First version", 4, "4 words on average", GRAA], ["Second: longest", 28, "28 words", BLAA], ["Second: shortest", 2, "2 words", FAG]], { v0: 220 }), t: "The good version isn't longer all the way through. It *varies*." },
        "### Put the weight where you want it\n\nAn English sentence is normally in a fixed order, so when you move something, people notice.\n\n- **It was … that:** *It was the snow that killed them.* (Not the sea.)\n- **What … is:** *What we need is names.*\n- **The place or time first:** *Below deck, nobody knew.*\n- **The short one after the long one:** *There were.*",
        { f: setning([[["The snow", FAG], ["killed them.", LYSGRAA]], [["It was", LYSGRAA], ["the snow", FAG], ["that killed them.", LYSGRAA]], [["What killed them", LYSGRAA], ["was", LYSGRAA], ["the snow.", FAG]]]), t: "The same fact, with the light on it from three sides." },
        "### When the sentence turns round\n\nIf you begin with **never, only then, not only, hardly** or **nowhere**, the helping verb has to come before the subject, as in a question. It sounds dramatic, so save it for the right moment.",
        { tab: [["Normal", "Turned round"], ["I have never been so glad.", "**Never have I** been so glad."], ["He only understood it then.", "**Only then did he** understand it."], ["She was not only tired, but also cold.", "**Not only was she** tired, she was also cold."]], t: "If there's no helping verb, you need *do, does* or *did*." },
        "### Although and despite\n\nThey mean the same, but they need different company. After **although** you need a whole sentence with a verb. After **despite** you need a noun or *-ing*. And there is no *of* after *despite*.\n\n***Although** there were six lifeboats, only one got away. **Despite** the six lifeboats, only one got away. **Despite having** six lifeboats, they lost thirteen men.*\n\n### Who is hanging from the rope?\n\nWhen you start with *-ing*, the person who does it must come right after the comma. *Hanging from a rope, **Ali** heard a dog.* That works. *Hanging from a rope, a dog barked* is a sentence about a very unlucky dog.",
        Feil("Despite it snowed, they went out. Walking home, the rain started.", "**Although** it snowed, they went out. (Or: **Despite the snow**, they went out.) Walking home, **I felt the first drops** of rain.\n\nThe rain wasn't walking home. You were."),
        Regel("Vary length and beginning. Short after long = weight.\n\n*It was X that …* and *What we need is X* put the light on X.\n\nNever, only then, not only → **verb before subject**. Although + sentence, despite + noun or *-ing*."),
        Spm("One question about the text.", ["Why does the second version end with only two words?", "“There were” answers the thought in the sentence before: where there's a dog, there will be people. It's so short that the reader feels the relief. It also shows that the writer trusts the reader."])
      ], oppg: [
        O(1, "Join the sentences with *although*.\n\na) It was dark. They found the way. b) He was tired. He couldn't sleep. c) She is only fifteen. She speaks three languages.", "a) Although it was dark, they found the way. b) Although he was tired, he couldn't sleep. c) Although she is only fifteen, she speaks three languages."),
        O(2, "*Although* or *despite*?\n\na) ___ the rain, we had a good time. b) ___ it was late, nobody went home. c) ___ being ill, he came to work. d) ___ she had a map, she got lost.", "a) Despite b) Although c) Despite d) Although"),
        O(3, "Put the light on the words in italics. Use *It was … that/who* or *What … is/was*.\n\na) *Berit* held his hand. b) We need *more time*. c) They found the ship *in 1916*. d) *The silence* surprised me.", "a) It was Berit who held his hand. b) What we need is more time. c) It was in 1916 that they found the ship. d) It was the silence that surprised me. / What surprised me was the silence."),
        O(3, "Turn the sentences round. Start with the words in italics.\n\na) I have *never* seen so much snow. b) She smiled *only then*. c) He *not only* sang, he also danced.", "a) Never have I seen so much snow. b) Only then did she smile. c) Not only did he sing, he also danced."),
        O(4, "What's wrong, and why is it funny? Correct the sentences.\n\na) Running for the bus, my hat fell off. b) After eating the fish, the waiter brought the bill. c) Covered in chocolate, my little sister gave me a cake.", "a) It sounds as if the hat was running. *Running for the bus, I lost my hat.* b) It sounds as if the waiter ate the fish. *After we had eaten the fish, the waiter brought the bill.* c) It sounds as if the sister was covered in chocolate. Perhaps she was. *My little sister gave me a cake covered in chocolate.*"),
        W(5, "Write the first version of a dramatic moment in ten short sentences of the same kind. Then write a second version (100–130 words) with one very long sentence, one sentence of three words or fewer, one *It was … that* and one sentence that turns round.", "All the way up the hill I had been telling myself that the noise behind me was only the wind, that the wind sometimes sounded like steps, and that steps, if they really were steps, probably belonged to somebody's father. Then I stopped. It didn't. It was the breathing that made me run. Never have I moved so fast in rubber boots. Past the shop, past the church and through somebody's washing I ran, and when I got home, I slammed the door and leaned against it with my whole weight. Something scratched. I looked out through the letter box, and there, with my left mitten in its mouth and an expression of great patience, sat the neighbour's dog. I had dropped it by the bus stop.")
      ] },

      { navn: "A comma is free", ferd: ["e10-tegn"], km: "KM13375 KM13376", antall: [1, 1, 1, 1, 1], inn: [
        "On the workbench, Ørjan has a book where he writes down things customers have asked him to engrave. Some of them he has talked them out of.",
        Les("Punctuation in stone", "From Ørjan's black book", `
          *World's Best Dad's.* A cup, 2014. I said there was one apostrophe too many. The customer said that they were free. I said that wasn't the point.

          *She leaves behind a husband who drank coffee and four cats.* A stone, 2017. I asked them how he had managed the cats. We put in a comma.

          *The brothers who drowned lie here.* A stone, 2019. This one I didn't laugh at. I asked: “How many brothers were there?” Three, they said, and all three drowned. Then there have to be two commas: *The brothers, who drowned, lie here.* Without them, the stone says that some of the brothers drowned and some didn't, and somebody will stand there in a hundred years and wonder where the others are.

          *Thank you for 40 years Good luck.* A pewter plate, 2020. A full stop costs nothing either.

          *He said: Enough.* A stone, 2022. That was all he wanted. I have never cut a better colon.

          In twenty-six years, nobody has ever ordered a semicolon. I have one ready; I'd do it for nothing.
        `, "workbench = arbeidsbenk; customer = kunde; talk somebody out of = snakke noen fra; manage = klare; wonder = undre seg, lure på; pewter = tinn; punctuation = tegnsetting"),
        "A dot and a tail decide whether three brothers died or two. Punctuation isn't decoration. It tells the reader when to stop, when to wait and who we're talking about.",
        { f: skiltene(), t: "Four signs on the road." },
        "### Two whole sentences\n\nA comma isn't strong enough to hold two whole sentences together. *It was snowing, we stayed inside* is a mistake in English, although you'll see it in many Norwegian texts. You have three ways out:",
        { f: setning([[["It was snowing", LYSGRAA], [".", RUST], ["We stayed inside.", LYSGRAA]], [["It was snowing", LYSGRAA], [", so", BLAA], ["we stayed inside.", LYSGRAA]], [["It was snowing", LYSGRAA], [";", LILLA], ["we stayed inside.", LYSGRAA]]], { alt: "It was snowing. We stayed inside. Eller: It was snowing, so we stayed inside. Eller: It was snowing; we stayed inside." }), t: "Full stop, joining word or semicolon." },
        "Use a **semicolon** when both halves could stand alone, but belong so closely together that a full stop would feel rude. *Some people write to be admired; others write to be understood.* Once or twice in a text is enough.\n\n### The colon points\n\nA **colon** says: *Here it comes.* What follows explains, lists or delivers what the first half promised. *She had one rule: never add a word. You need three things: patience, time and a pencil.*\n\n### Commas that change the facts\n\nThis is Ørjan's brothers. If the information is only *extra*, put commas around it, like handles you can lift it out by. If you need it to know *which one* we mean, there are no commas.\n\n*My sister, **who lives in Hull**, is a vet.* I have one sister. *My sister **who lives in Hull** is a vet.* I have more than one, and I mean that one.",
        { tab: [["Write a comma", "No comma"], ["after an opening: *Before the meeting, she …*", "before *that*: *She said that she …*"], ["before *but, so, and* + a new subject and verb", "between two whole sentences alone"], ["around extra information", "in *the man who came yesterday*"], ["between things in a list", "between subject and verb"]], t: "Norwegian habits don't always travel." },
        "### Apostrophes and quotation marks, quickly\n\n*Lisa's* boat (one owner), the *sailors'* boat (many owners), *it's* = it is, *its* = belonging to it. And in English, the comma goes *inside* when you quote speech: *“I'm sure,” said Live.*",
        Feil("She said, that the dog hurt it's leg, it was very sad.", "She said that the dog **had** hurt **its** leg**.** It was very sad.\n\nNo comma before *that*. *Its* has no apostrophe when it shows who owns something. And two whole sentences need more than a comma."),
        Regel("Two whole sentences: full stop, joining word or semicolon. Never just a comma.\n\nColon = here it comes.\n\nExtra information: commas around it. Needed information: no commas."),
        Gjor("Take the sentence *Woman without her man is nothing* and punctuate it in two ways, so that it means two opposite things. Then try to make a sentence of your own that changes its meaning when you move one comma."),
      ], oppg: [
        O(1, "Put in the missing full stops, commas and capital letters.\n\n*it was late so we went home the boat which was old made a strange noise but nobody said anything*", "It was late, so we went home. The boat, which was old, made a strange noise, but nobody said anything."),
        O(2, "Colon or semicolon?\n\na) There was only one problem ___ nobody could read the last page. b) He loves the sea ___ she can't stand it. c) Bring the following ___ a torch, a jumper and something to eat. d) It wasn't a lie ___ it wasn't quite the truth either.", "a) colon b) semicolon c) colon d) semicolon"),
        O(3, "What is the difference in meaning?\n\na) The pupils, who were tired, went home. / The pupils who were tired went home. b) Let's eat, Grandpa. / Let's eat Grandpa. c) My brother, who plays the drums, has moved out. / My brother who plays the drums has moved out.", "a) With commas: all the pupils were tired, and all of them went home. Without: only the tired ones went home. b) With a comma, we ask Grandpa to come and eat. Without it, he's the food. c) With commas: I have one brother. Without: I have several, and it's the drummer who has moved out."),
        O(3, "Correct the punctuation. There is one mistake in each sentence.\n\na) The company said, that the names were missing. b) The ship lost it's lights. c) We waited for hours, nobody came. d) The mens' names were unknown. e) “I don't know” said Live.", "a) said that (no comma) b) its lights c) We waited for hours. Nobody came. (or: for hours, but nobody came; or a semicolon) d) The men's names e) “I don't know,” said Live."),
        O(4, "*Woman without her man is nothing.* Punctuate the sentence from *Try it* so that it says two opposite things. Then explain what the colon or the commas do.", "Woman, without her man, is nothing. (She is nothing if he's not there. The commas lift out an extra piece of information.) · Woman: without her, man is nothing. (He is nothing without her. The colon says “here it comes”, and *her* now belongs to *without*.)"),
        W(5, "Write a page from the black book of somebody else who works with other people's words: a tattoo artist, a sign painter, somebody who writes on cakes. Use a colon, a semicolon and a pair of commas around extra information. 100–130 words.", "*Congratulations Mum Dad and the Twins.* A birthday cake, 2021. I asked when the babies had arrived. The twins were nineteen; the commas had simply been forgotten, and so had the word *from*. · *Happy 50th Bjørn's.* I put the apostrophe in a small box and sent it with the cake. · *Sorry.* That's my favourite order: one word, white icing, three layers of chocolate. The man, who was wearing two different shoes, paid in cash and wouldn't give his name. I wanted to add something nice. He shook his head. “It has to say what it says,” he said. A week later, he came back; she had eaten the whole cake, and she had kept the word. I've never had a better review.")
      ] },

      { navn: "In the hall: My mother", ferd: [], km: "KM13378 KM13375", inn: [
        Del("My mother", "Tuesday 10 August 2027, the village hall", "Afternoon", `
          When the meeting began again at one, Anton Berntsen was sitting in his usual chair with the notebook in front of him, wrapped in its tea towel. He nodded to everybody. He had put on a tie.

          Hodan pulled up a chair and sat down just behind his shoulder.

          “What are you doing?” asked Live.

          “My job,” said Hodan. “Has nobody interpreted for him?”

          Nobody had. They had interpreted *him*. It had not occurred to anyone, not even to Live, that a man of eighty-four had sat there for a whole day and smiled at people because they were smiling at him.

          Idris stood up and read his draft aloud. His voice shook a little. *In 1916 this village refused to bury eleven men inside the wall, because they were foreigners. We apologise.* Behind Anton's shoulder, Hodan spoke quietly in Norwegian, only a few words after him, like an echo that knew the way.

          Anton stopped nodding.

          He asked a question. He asked it in Norwegian, and he asked it of Idris. And Hodan turned to Idris and said, in English: “Who has said this?”

          Live noticed that she didn't say *he asks who has said this*. She just said it.

          “It's in your mum's notebook,” said Idris.

          Anton listened. Then he talked for a long time without raising his voice, and Hodan looked at the floor and said all of it.

          “My mother never wrote that. She carried soup to those men. My grandfather built the coffins, and he couldn't dance on that floor afterwards, and he had been the best dancer on the island. I've been going to that church for eighty-four years. I've been sitting here since yesterday, smiling at you. I thought that you liked her.”

          Then nobody said anything, and Hodan left that in too.

          Anton folded the tea towel around the notebook, first one side and then the other. He put it under his arm. He stopped in front of Live, and she thought that he was going to shout. She would have preferred it.

          “You read so nicely,” he said. She understood that without any help.

          The door was stuck. He pushed it until it opened.

          “Well,” said Philippa Grant after a while. “Perhaps we could all agree on something a little more neutral.”

          Live sat quite still. The notebook was gone, so nobody could check. That was the first thing she thought. The second thing was that she wished she hadn't thought it.
        `, "occur to somebody = falle noen inn; shake (shook) = skjelve; echo = ekko; raise your voice = heve stemmen; prefer = foretrekke; neutral = nøytral; fold = brette"),
        { f: kjede([["Berit, 1916", "writes it", RUST], ["Live, 2027", "translates it", FAG], ["Idris", "types it and adds a reason", BLAA], ["Draft 2", "is ready to be cut in metal", NATT]], { h: 170 }), t: "Three pairs of hands. How far is it from the first box to the last?" },
        Spm(["“They had interpreted *him*.” Explain the difference between interpreting *for* somebody and interpreting somebody.", "Interpreting *for* Anton means that he can follow what's being said and answer. They had only taken *his* words and passed them on to the others. He had been a source, not a person in the conversation."], ["Hodan says “my mother” and “my grandfather”. Whose mother, and which rule is she following?", "Anton's mother. It's rule one: When they say *I*, you say *I*."], ["Anton says “You read so nicely.” Why would Live rather have been shouted at?", "He isn't angry with her. He trusts her, and he has no idea that the mistake may be hers. A kind word hurts more when you don't deserve it."], ["What is the first thing Live thinks at the end, and what does it tell us?", "That nobody can check her translation now. It tells us that she isn't sure, although she said she was."]),
        "### Test yourself\n\nMixed again. Nobody tells you which rule to use."
      ], oppg: [
        O(1, "Choose the right form.\n\na) I (have seen / saw) him in 2019. b) She enjoys (to read / reading). c) I wish I (had / have) a boat. d) (Although / Despite) the storm, they left. e) The ship lost (its / it's) lights.", "a) saw b) reading c) had d) Despite e) its"),
        O(2, "Finish the sentences in your own way.\n\na) If I had known that you were coming, … b) I'll ring you as soon as … c) I have been … since … d) Never have I … e) What this town needs is …", "For example: a) I would have baked a cake. b) I get there. c) I have been learning English since I was six. d) Never have I eaten so many pancakes. e) What this town needs is a cinema."),
        Par(2, "Match the halves.", [["<If I'd known you were coming,>", "<I would have tidied up.>"], ["<As soon as she rings,>", "<I'll let you know.>"], ["<By the time we got there,>", "<the shop had closed.>"], ["<I wish the bus>", "<would hurry up.>"], ["<It was the silence>", "<that frightened me most.>"]]),
        O(3, "Each sentence has one mistake. Correct it.\n\na) I'm looking forward to hear from you. b) If she would have asked, I would have helped. c) It was dark, we couldn't see anything. d) He is living here since 2020. e) Despite of the noise, she slept. f) He said, that he was sorry.", "a) to **hearing** b) If she **had** asked c) It was dark, **so** we … (or a full stop, or a semicolon) d) He **has been living** (has lived) here since 2020. e) **Despite the** noise f) He said **that** (no comma)"),
        O(4, "Compare Draft 1 and Draft 2. Who does something in each of them? Whose feelings do they protect? Write 60–80 words, and use *whereas* or *while*.", "For example: In Draft 1, the only people who do anything are the brave villagers who helped, whereas the sailors just “lost their lives”. Nobody is to blame, and the village can feel proud. Draft 2 turns it round: The village “refused”, and the sailors are the victims. It says clearly who did what, but it also gives a reason that isn't in the source. The first draft protects the village, while the second protects nobody, not even the writer."),
        O(4, "Turn this into a text that somebody would like to read. Use *although* or *despite*, a colon or a semicolon, and one sentence of no more than three words.\n\n“Sam was tired. Sam had driven all day. Sam saw a café. The café was closed. The chairs were on the tables. There was a light in the kitchen. Sam knocked. A woman opened the door. She was holding a cake.”", "For example: After a whole day on the road, Sam finally saw what everybody in the car had been dreaming of: a café. It was closed. Although the chairs were on the tables, there was a light in the kitchen, so Sam knocked. The woman who opened the door was holding a cake."),
        W(5, "Tell the scene in the hall from Anton's point of view (120–150 words). Let him understand only what Hodan gives him. Use the past perfect at least twice, and end with a short sentence.", "They had been so kind to me. All Monday they had nodded and written, and the girl had read as if she had known my mother. So on Tuesday I put on a tie. The new lady sat down behind me, and for the first time there were words in my ear. The boy from Wales stood up. He was pale. I thought, he's going to thank us. Then the voice behind me said that my village had refused, and I looked around to see who they were talking about. It took me a moment to understand that it was us. I have never been good at being angry. I folded the towel, because it needed folding. The girl looked at me as if I had hit her. I told her that she read nicely. She did.")
      ] }
    ],
    sam: [
      "**Tenses:** When is it? Is it an event, in progress, or am I looking back? No *will* after *when, until, as soon as*.",
      "**Wishes:** one step back is not real (*I wish I had*), two steps back is too late (*I wish I had asked*).",
      "**Regrets:** *If* + had done, would have done. Past cause and present result: *If he had let go, I wouldn't be here.*",
      "**To or -ing:** the word in front decides. After a preposition: always *-ing*, also after *look forward to*.",
      "**Style:** vary the length. *It was … that, What … is, Never have I …* Although + sentence, despite + noun.",
      "**Punctuation:** two whole sentences need more than a comma. Colon points forward. Commas around extra information."
    ], samf: sluttside(["What had you already done by eight o'clock this morning?", "Name something you wish you had done differently last year.", "What do you look forward to doing?", "What's the difference between “stop to eat” and “stop eating”?", "Say “I have never been so tired” with extra weight on “never”.", "Which rule do you think is Hodan's fourth?"], ["Small change, new meaning", felt([["I've worked here for a year.", "I still do.", BLAA], ["I worked here for a year.", "Not any more.", RUST], ["When we came, he left.", "First us, then him. We saw him go.", BLAA], ["When we came, he had left.", "We never saw him.", RUST], ["I wish you lived here.", "You don't live here.", BLAA], ["I wish you had lived here.", "You didn't live here then.", RUST]], { kol: 2, h: 78 })], ["Two ways of joining the same ideas", setning([[["Although", FAG], ["it was snowing,", LYSGRAA], ["they went out.", LYSGRAA]], [["Despite", BLAA], ["the snow,", LYSGRAA], ["they went out.", LYSGRAA]]])])
  }]);
}];
