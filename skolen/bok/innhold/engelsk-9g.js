/* Engelsk 9, kapittel 6: Whose Land? Levemåter, urfolk og kultur. Torsdag 1. juli 2027, fra Fraser-dalen til Canada Place. */
BOKER["engelsk-9"].mer = [...(BOKER["engelsk-9"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, KREM, GULL, KORN, GRAN, MOSE, HIMMEL, BLAA, RUST, STAAL, LILLA, HVIT, BLEKK, p, s, c, el, r, g, tx, linjer, SERIF, fig, lys, mork, pil, tog, grantre, skog, scene, tavle, serviett, en, boks, HODE, Les, Del, Spm, epost, ark, merket, samtale, hoyt, setning, skala, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-9"].verktoy();
  // Navn etter ukedag
  const dagnavn = () => fig(900, 270, r(0, 0, 900, 270, "#f6f1e6") + tx(22, 128, "boy", { s: 20, a: "start", v: 600, f: GRAA }) + tx(22, 200, "girl", { s: 20, a: "start", v: 600, f: GRAA }) + [["Mon", "Kojo", "Adwoa"], ["Tue", "Kwabena", "Abena"], ["Wed", "Kwaku", "Ekua"], ["Thu", "Yaw", "Yaa"], ["Fri", "Kofi", "Efua"], ["Sat", "Kwame", "Ama"], ["Sun", "Kwasi", "Esi"]].map(([d, a, b], i) => { const x = 72 + i * 116, f = [FAG, RUST, GULL, GRAN, BLAA, LILLA, NATT][i], t = f === GULL ? BLEKK : HVIT; return r(x, 18, 108, 48, f, 4) + tx(x + 54, 51, d, { s: 25, f: t }) + r(x, 92, 108, 56, lys(f, .82), 4) + tx(x + 54, 128, a, { s: 23, v: 650 }) + r(x, 164, 108, 56, lys(f, .82), 4) + tx(x + 54, 200, b, { s: 23, v: 650 }); }).join("") + tx(450, 252, "Which one are you?", { s: 21, v: 600, f: GRAA, font: SERIF }), "Sju dager med ett gutte- og ett jentenavn hver: mandag Kojo og Adwoa, tirsdag Kwabena og Abena, onsdag Kwaku og Ekua, torsdag Yaw og Yaa, fredag Kofi og Efua, lørdag Kwame og Ama, søndag Kwasi og Esi.", 760);
  // Kulturen over og under vannet
  const vann = () => { const fisk = (x, y, b, f, t, v = 1) => el(x, y, b / 2, 27, f) + p(v > 0 ? `M${x - b / 2 + 8} ${y}L${x - b / 2 - 24} ${y - 20}V${y + 20}Z` : `M${x + b / 2 - 8} ${y}L${x + b / 2 + 24} ${y - 20}V${y + 20}Z`, f) + c(x + v * (b / 2 - 16), y - 6, 3.4, NATT) + tx(x, y + 7, t, { s: 21, f: BLEKK, v: 650 });
    return fig(900, 420, r(0, 0, 900, 420, "#d8e8ee") + p("M0 118L120 70L240 112L380 56L520 110L660 66L790 108L900 78V150H0Z", "#9fb8a5") + skog(0, 900, 140, 6, "#5d8268", .5) + r(0, 138, 900, 282, "#5f97a8") + r(0, 220, 900, 200, "#4a8294") + r(0, 310, 900, 110, "#386c7e") + s("M40 152H120M690 158H800M250 162H310", "#8fbfcb", 4) + p("M306 112Q318 146 360 146H540Q582 146 594 112Q560 126 450 126Q340 126 306 112Z", "#a8322b") + ["food", "clothes", "music", "holidays"].map((t, i) => tx([112, 278, 622, 788][i], 42, t, { s: 25, v: 700, f: NATT })).join("") + c(420, 92, 12, "#c98f6a") + p("M404 128Q404 104 420 104Q436 104 436 128Z", GULL) + c(484, 92, 12, "#eac7a6") + p("M468 128Q468 104 484 104Q500 104 500 128Z", GRAN) + s("M432 112L396 158", "#7a5a3c", 5) + s("M496 112L532 158", "#7a5a3c", 5)
      + fisk(210, 204, 250, "#f0c98a", "what is polite") + fisk(676, 218, 270, "#e9a48c", "how you say no", -1) + fisk(330, 290, 260, "#cfe0b8", "what “late” means", -1) + fisk(690, 304, 250, "#d9c4e6", "what is funny") + fisk(240, 372, 270, "#e8d9b0", "who you help") + fisk(640, 380, 330, "#f1b7c2", "when you should be quiet", -1), "En kano på en innsjø. Over vannet står food, clothes, music og holidays. Under vannet svømmer seks fisker: what is polite, how you say no, what late means, what is funny, who you help og when you should be quiet.", 760); };
  // Urfolk på kartet
  const folk = () => F.kart("verden", { maks: 760, punkt: [[69.5, 25], [66, -86], [54, -122], [36.2, -110], [20, -156.5], [-38.5, 176], [-24, 133], [-10.2, 142.2]].map(([a, b]) => ["", a, b, "rod"]), tekst: [["the Sámi", 64, 64, null, 10], ["Inuit", 66, -52, null, 10], ["First Nations, Métis", 50, -51, null, 10], ["Navajo (Diné)", 24, -128, null, 10], ["Native Hawaiians", 9, -140, null, 10], ["the Māori", -50, 156, null, 10], ["Aboriginal peoples", -36, 78, null, 10], ["Torres Strait Islanders", 2, 138, null, 10]], alt: "Verdenskart med åtte punkter: samene i nord i Europa, inuittene i Arktis, First Nations og métis i Canada, navajo i USA, urfolket på Hawaii, maoriene på New Zealand, aboriginske folk i Australia og folkene på Torres Strait-øyene." });
  // Språk i folketellingen
  const sprak = () => fig(900, 268, r(0, 0, 900, 268, "#f3f6f7") + tx(30, 40, "People who can hold a conversation in it", { s: 23, a: "start" }) + [["Cree languages", 87875, FAG], ["Inuktitut", 41675, BLAA], ["Ojibway", 26165, GRAN]].map(([n, v, f], i) => tx(200, 96 + i * 56, n, { s: 22, a: "end", v: 650 }) + r(214, 70 + i * 56, v / 87875 * 540, 38, f, 3) + tx(226 + v / 87875 * 540, 97 + i * 56, v.toLocaleString("en-GB"), { s: 22, a: "start", f })).join("") + tx(214, 252, "Census of Canada, 2021", { s: 18, a: "start", v: 500, f: GRAA }), "Liggende søyler: Cree-språkene 87 875, inuktitut 41 675 og ojibway 26 165 personer i folketellingen i 2021.", 740);
  // Ild + slede = tog
  const ildslede = () => fig(900, 260, r(0, 0, 900, 260, "#e9eff2") + r(0, 176, 900, 84, "#f8fafb") + g(130, 168, 1.3, p("M0 0C-34 -6 -40 -38 -20 -58C-20 -44 -10 -42 -8 -50C-10 -74 6 -86 12 -98C14 -76 36 -62 34 -32C33 -12 20 -2 0 0Z", "#d9622b") + p("M2 -2C-16 -6 -18 -24 -6 -38C0 -28 10 -30 10 -44C22 -30 22 -8 2 -2Z", GULL)) + g(386, 168, 1.15, s("M-78 -4H64Q92 -4 92 -34", "#7a5a3c", 7) + s("M-60 -4V-24M-16 -4V-24M30 -4V-24", "#7a5a3c", 6) + r(-76, -32, 126, 9, "#a87c50", 3) + r(-58, -58, 46, 27, "#6d8ba0", 4) + r(-6, -52, 40, 21, "#b0673f", 4)) + tog(560, 172, .92, ["lok", "sove"]) + [["+", 254], ["=", 520]].map(([t, x]) => tx(x, 140, t, { s: 46, f: GRAA })).join("") + [["ishkode", "fire", 134], ["odaabaan", "sled, wagon, car", 386], ["ishkodewidaabaan", "train", 722]].map(([a, b, x]) => tx(x, 212, a, { s: 26, f: FAG }) + tx(x, 242, b, { s: 21, v: 550 })).join(""), "En ild pluss en slede blir et tog. Under står ishkode, odaabaan og ishkodewidaabaan.", 760);
  // Seksten slag på skarptromma
  const takt = () => fig(900, 220, r(0, 0, 900, 220, "#f3f6f7") + s("M40 160H860", GRAA, 3) + [...Array(16)].map((_, i) => { const x = 62 + i * 52, st = i % 8 === 4; return s(`M${x} 160V${st ? 50 : 116}`, st ? FAG : BLAA, st ? 14 : 8) + c(x, 160, st ? 14 : 9, st ? FAG : BLAA) + tx(x, 200, i % 2 ? "a" : st ? "CHUG" : "chug", { s: st ? 21 : 18, v: st ? 800 : 550, f: st ? FAG : BLEKK }); }).join(""), "Seksten slag på rad. Slag nummer fem og tretten er høye og betyr at de skal slås hardere.", 740);
  // To historier på samme tidslinje
  const tider = () => { const X = a => 60 + (a - 1840) * 4.15; return fig(900, 372, r(0, 0, 900, 372, "#f3f6f7") + s("M60 170H860", GRAA, 4) + [1850, 1900, 1950, 2000].map(a => s(`M${X(a)} 160V180`, GRAA, 3) + tx(X(a), 204, String(a), { s: 20, v: 700 })).join("") + r(X(1883), 92, X(1997) - X(1883), 38, RUST, 3) + tx((X(1883) + X(1997)) / 2, 118, "residential schools", { s: 21, f: HVIT }) + tx(60, 118, "Canada", { s: 24, a: "start", f: RUST }) + r(X(1850), 226, X(1960) - X(1850), 38, BLAA, 3) + tx((X(1850) + X(1960)) / 2, 252, "Norwegianisation", { s: 21, f: HVIT }) + tx(60, 298, "Norway", { s: 24, a: "start", f: BLAA })
      + [[2008, "2008 apology", 60, RUST, "end", -10, 92], [2015, "2015 report", 34, RUST, "end", 34, 92]].map(([a, t, y, f, an, dx]) => c(X(a), 111, 8, f) + s(`M${X(a)} 103V${y + 6}`, f, 3) + tx(X(a) + (a === 2015 ? 66 : -8), y, t, { s: 19, a: "end", f, v: 650 })).join("")
      + [[1989, "1989 Sámi parliament", 300, "end", 10], [2023, "2023 report, 2024 apology", 352, "end", 34], [2024, "", 352, "end", 34]].map(([a, t, y, an, dx]) => c(X(a), 245, 8, BLAA) + s(`M${X(a)} 253V${y - 18}`, BLAA, 3) + tx(X(a) + dx, y, t, { s: 19, a: an, f: BLAA, v: 650 })).join(""), "Tidslinje fra 1840 til 2030. Canada: residential schools fra 1880-årene til slutten av 1990-årene, unnskyldning 2008 og rapport 2015. Norge: fornorsking fra omkring 1850 til omkring 1960, Sametinget 1989, rapport 2023 og unnskyldning 2024.", 800); };
  return ut([{ navn: "Whose Land?", f: scene(6),
    laer: ["Beskrive levemåter uten å gjøre dem til stereotypier", "Bruke riktige og respektfulle ord om urfolk", "Sammenligne historien til urfolk i Canada og i Norge", "Presentere en bok, en film, en sang eller et spill du er glad i"],
    inn: [
      "Et kart viser hvor ting ligger. Det viser sjelden hvem som ga dem navn, eller hvem som bodde der først. I dette kapitlet leser du om hverdager, språk og en historie som både Canada og Norge fortsatt arbeider med.",
      Del("Everybody else is waiting", "Thursday 1 July, 04:45. The Fraser Canyon, British Columbia", 279, `This time Sondre woke up because the train *didn't* stop.

      He had got used to it by now: the long sigh of the brakes, the silence, the voices. All night he had been waiting for it in his sleep. It hadn't come.

      In the dome car the light was grey. Far below them a brown river was throwing itself between the rocks, and on the other side there was another railway, thin as a pencil line. Arvid sat at the front beside Doreen. He had his cap on.

      “Look,” he said in Norwegian. “They are standing still.”

      “Who?”

      “Everybody else.”

      A freight train was standing on a siding in front of them. It had been going the same way as they were, and now it wasn't going anywhere. They slid past it slowly: red, blue, orange, green, two on top of each other, as far as you could see. It took four minutes. In the first locomotive there was a small yellow light, and behind the window a man lifted his hand.

      Arvid took off his cap.

      “That's the third one since Ashcroft,” said Ged. He was sitting behind them with a cup of tea and a face that he was trying to keep under control. “Three. In one night. I've written it down, because nobody will believe me.”

      “Was it the letter?” asked Sondre.

      “Maybe,” said his grandfather. “And maybe they had to stop there anyway. We will never know.” He looked back at the long row of containers that were waiting for them in the dark. “In forty-one years I have waited for the passenger trains,” he said. “It's the first time I have seen it from this side.”

      Nobody said anything for a while. The river did the talking.

      “On your map it's called the Fraser,” said Doreen. “After a man who came down it in 1808. A bit further on, the people call it Stó:lō. It just means *river*. It's the name of the people, too.”

      “So whose is it?” asked Thandi. She was standing on the stairs, wrapped in her blanket. “The land, I mean.”

      “That's a short question with a long answer,” said Doreen. “You can have it before Vancouver. We've got time.”

      “Have we?” said Comfort.

      Loretta came through the car with a cloth in her hand. She had wiped the board twice since midnight. It still wasn't good. But it was better.`, "sigh = sukk; brake = bremse; canyon = trang elvedal, gjel; pencil line = blyantstrek; siding = sidespor; under control = under kontroll; further on = lenger fram; cloth = klut; wipe = tørke"),
      Spm(["“We will never know.” What will they never know, and does it matter to Arvid?", "<They will never know whether it was the letter that made the controller let them pass. For Arvid it seems to be enough that it happened, and that somebody waited for him for once.>"], ["Kamloops: 345. Boston Bar: 279. How many minutes have they won since Kamloops?", "<66 minutes.>"], ["Why do you think Doreen mentions the name of the river before Thandi asks her question?", "For eksempel: <The name shows that somebody lived there long before the railway and before the man on the map. She answers the question before it is asked.>"])
    ],
    del: [
      { navn: "Ways of life", ferd: ["e9-levesett"], antall: [1, 1, 1, 1, 1], inn: [
        "Comfort kalte Sondre for Kojo fordi han var født på en mandag. Hos akanfolket i Ghana får mange barn et navn etter ukedagen de ble født, i tillegg til de andre navnene sine. Kofi Annan, som ledet FN, var født på en fredag. Ghanas første president het Kwame Nkrumah, og Kwame er en lørdag. Finn din egen dag:",
        { f: dagnavn(), t: "Day names. Formene skifter litt fra sted til sted: Sunday kan være Esi eller Akosua, og Friday Efua eller Afua." },
        "Et navn er en liten ting. Men det sier noe om hva folk synes er verdt å huske. Slik er det med det meste i hverdagen. Her er en tekst Thandi skrev det første året i Canada:",
        Les("Good, you?", "By Thandi Mokoena", `The first thing I learnt in Canada was that “How are you?” isn't a question.

        In Durban, where I come from, you greet people properly. *Sawubona*, you say in Zulu, and it means something like *I see you*. Then you ask how they are, and then you wait for the answer. That's the whole point. My grandmother needs twenty minutes to walk past one neighbour.

        So when the woman in the shop in Sudbury smiled and said, “Hi, how are you?”, I stopped and told her. I said that I'd slept badly, that I missed my dog and that there was snow in my left shoe. She looked at me as if I had climbed onto the counter.

        “Good, you?” is the right answer. It took me a month to learn it.

        There were other things. At home, December is the middle of summer, and we eat Christmas lunch in the garden with our feet in a bucket. In Sudbury it was minus twenty-six, and people walked around indoors in T-shirts. They took off their shoes at the door without being asked. They held doors open for people who were so far away that they had to run.

        Then our car got stuck. It was our first real snowstorm, and the wheels just sang. Four people came out of four houses with four shovels. They dug, they pushed, somebody shouted “Now!”, and we were out. They waved and went in again. Nobody had introduced themselves. Nobody had asked how we were.

        I've thought about that a lot. At home, people would have stopped and asked about my family, and told us about theirs, and *then* they would have pushed. Here they just pushed. I don't think that one is warmer than the other. They keep the warmth in different places.

        Now I do both. In the shop I say, “Good, you?” And then, if there isn't a queue, I wait.`, "greet = hilse; neighbour = nabo; counter = disk; bucket = bøtte; indoors = innendørs; get stuck = sette seg fast; shovel = spade; dig (dug) = grave; push = dytte; introduce yourself = presentere seg; queue = kø"),
        "### Det du ser, og det du ikke ser\n\nNår vi skal fortelle om et land, begynner vi gjerne med mat, klær og flagg. Det er det som er lettest å få øye på. Det meste ligger under overflaten, og ingen forteller deg det, for de vet det ikke selv. De tror bare at det er slik man gjør.",
        { f: vann(), t: "Paddle on top, and you only see half of it." },
        "### Tre morgener\n\nEngelsk er hverdagsspråk på svært ulike steder. Her er tre stemmer som er diktet opp, men som kunne ha vært ekte:",
        Les("Lagos, Nigeria", "Tobi, 14", `I get up at half past four, because of the *go-slow*. That's our word for a traffic jam. If we leave after five, the drive to school takes two hours. The yellow buses are already shouting for passengers. At home we speak Yoruba, at school English, and with my friends Pidgin. “How far?” I ask when I meet them. It doesn't mean how far. It means how are you.`, "traffic jam = trafikkork; Pidgin = språk som bygger på engelsk og vestafrikanske språk"),
        Les("Gwynedd, Wales", "Cerys, 13", `On the road outside our house it says ARAF, and under it, SLOW. That's my life, really: everything twice. My lessons are in Welsh. The jokes on the bus are in both, sometimes in the same sentence. When my gran was at school, Welsh was something you spoke at home. Now my little brother corrects *her* spelling.`, "Welsh = walisisk; gran = bestemor; spelling = rettskriving"),
        Les("Northern Territory, Australia", "Mia, 12", `My school is four hundred kilometres away, and I've been there twice this year. We live on a cattle station. At eight I sit down in the schoolroom, which is next to the kitchen, and there's my teacher on the screen, and Josh from the roadhouse, and the twins who always have a goat with them. If the internet goes down, we feed the calves instead. That counts as maths. You've got to measure the milk.`, "cattle station = stor kvegfarm (australsk); roadhouse = veikro; twin = tvilling; feed = mate; calf (calves) = kalv; measure = måle"),
        "### Unngå stereotypier\n\nEn **stereotypi** er en påstand som gjør mange mennesker til én: <Canadians are polite.> Kanskje kjenner du noen høflige kanadiere. Men det bor over førti millioner mennesker i Canada, og ved folketellingen i 2021 var nesten én av fire født i et annet land. Trikset er små ord som gir plass til resten:",
        { tab: [["I stedet for", "Skriv"], ["<Nigerians speak Yoruba.>", "<**Many** people in Lagos speak Yoruba.>"], ["<Norwegians are cold.>", "<Norwegians **may seem** quiet at first.>"], ["<In Australia, school is online.>", "<**Some** children in the Outback **have** lessons online.>"], ["<The British love tea.>", "<Tea is **often** the first thing you are offered.>"]] },
        "Snu det også rundt. Hva ville Thandi, Tobi eller Mia ha lagt merke til hjemme hos deg? Den beste måten å oppdage sin egen kultur på er å måtte forklare den.",
        Feil("<In Africa they speak African, and in Wales they are English.>", "<Nigeria is a country in West Africa with hundreds of languages. Wales is a country in the UK, and **the people there are Welsh**.>\n\nVær presis: sted, folk, språk. De tre har ofte ulike navn."),
        Regel("Se etter det under overflaten: høflighet, tid, humor, hvem man hjelper.\n\n<many, some, often, tend to, may seem> gjør påstanden sann.\n\nSammenlign begge veier.")
      ], oppg: [
        O(1, "Right or wrong, according to the texts?\n\na) Thandi grew up in Durban. b) In Lagos, “How far?” is a question about distance. c) Cerys has her lessons in Welsh. d) Mia lives next door to her school.", "a) riktig b) galt (<it means “How are you?”>) c) riktig d) galt (<it is four hundred kilometres away>)"),
        O(2, "Take away the stereotype. Use <many, some, often, may> or <tend to>.\n\na) <Teenagers hate vegetables.> b) <Norwegians ski to school.> c) <Old people don't understand computers.> d) <Americans are loud.>", "For eksempel: a) <Some teenagers don't like vegetables.> b) <Many Norwegians learn to ski when they are small, and some do ski to school.> c) <Some old people find computers difficult.> d) <Some Americans may seem loud to Norwegians.>"),
        O(3, "“They keep the warmth in different places.” What does Thandi mean? Use two examples from her text.", "For eksempel: <She means that people in both countries are kind, but show it differently. In Durban people show it with words: they stop, greet and ask about your family. In Sudbury they show it with their hands: they come out with shovels, help and go in again without a word.>"),
        O(4, "Read the three mornings again. Choose one of them. What is on the surface, and what is under it? Write 60–80 words.", "For eksempel: <In the text from Wales we first see a road sign in two languages. That is on the surface. Under it there is a story about a language that used to have less value than English. Cerys's gran spoke Welsh only at home. Now the children learn to read and write it at school, and the little brother can correct his grandmother. So the sign isn't only about driving slowly. It shows who has the right to be heard.>"),
        W(5, "Write <A morning in …> about your own place for a reader in Lagos, Wales or the Northern Territory (100–130 words). Explain at least two things that you usually don't think about, and avoid stereotypes.", "<**A morning in Lofoten.** In January it's dark when I get up and still dark when I get to school, so I wear a small piece of plastic on my jacket that shines when a car comes. Everybody has one. Nobody thinks that it looks silly. On the bus we sit one on each seat, as long as there are seats. If you sit down next to somebody when the bus is half empty, they'll wonder what you want. It isn't because we are angry. We are giving each other room. At school we take off our shoes in the corridor and walk around in socks. The head teacher does, too. You can hear a lot about a person's morning from their socks.>")
      ] },
      { navn: "Indigenous peoples", ferd: ["e9-urfolk"], antall: [2, 1, 1, 2, 0], inn: [
        "Thandi hadde fått løfte om et svar før Vancouver. Klokka sju satt hun klar med notatboka. Dette er intervjuet, slik det sto i skoleavisa i Sudbury den høsten:",
        Les("A short question with a long answer", "Thandi Mokoena talks to Doreen McKay", `**Whose land is this?**

        “When I was small, I asked my grandfather that. I was sure he was going to say *ours*. He laughed. He said that we belong to the land, not the other way round. That's the long answer.

        “The short answer is different in different places. We've been travelling through many nations. In Sioux Lookout we were on Treaty 3 land, and in Winnipeg on Treaty 1. The treaties were promises about how to share the land. We remember our half. In most of British Columbia no treaty was ever signed. The land that Vancouver stands on was never sold or given away by the Musqueam, the Squamish and the Tsleil-Waututh. The word for that is *unceded*.”

        **What should I call you?**

        “Doreen.” *She laughs.* “I'm Anishinaabe, but I can only speak for myself. If you don't know which nation a person comes from, ask. If you mean all of us in Canada, you can say Indigenous peoples: First Nations, Inuit and Métis. *Indian* is what we were called by a man who was lost. You'll still find it in laws and in old books, and some people use it about themselves. You don't need it.”

        **Do you speak your language?**

        “I taught it for thirty-one years. People think that an old language is only good for old things. But we had a word for *train* before the first one had come to a stop. *Ishkodewidaabaan*. There's fire in it, and there's a sled in it.”

        **What do people get wrong about you?**

        “The verbs. They put us in the past tense. *They lived, they hunted, they believed.* I once took my class to a museum, and the guide talked like that for half an hour. In the end one of my boys put up his hand. He said, ‘Excuse me. I live in an apartment, and I believe in the Winnipeg Jets.’”

        **Is your language dying?**

        “Ask me again in twenty years. I've got a great-granddaughter who argues with me in it. She's four. She usually wins.”`, "treaty = traktat, avtale mellom folk; unceded = aldri gitt fra seg ved avtale; the other way round = omvendt; sled = slede; get wrong = misforstå; hunt = jakte; apartment = leilighet; Winnipeg Jets = ishockeylag; argue = krangle; great-granddaughter = oldebarn (jente)"),
        { f: ildslede(), t: "Anishinaabemowin, også kalt ojibwe. Språket lager gjerne nye ord av gamle." },
        "### Hva er et urfolk?\n\n**Urfolk** (<Indigenous peoples>) er folk som bodde i et område før andre kom og tok makten, eller før landegrensene ble trukket. De har sine egne språk, tradisjoner og måter å styre på. I Norge er samene urfolk. I tillegg har Norge fem nasjonale minoriteter: kvener og norskfinner, skogfinner, rom, romani/tatere og jøder.",
        { f: folk(), t: "Noen av urfolkene i den engelskspråklige verden, og samene. Hvert punkt står for mange folk: Bare i USA er 575 stammer godkjent av staten (2026)." },
        "Tre ord sitter sammen, og lages på samme måte hver gang: **folket** (<the Sámi, the Māori, the Inuit>), **språket** (<Sámi, te reo Māori, Inuktitut>) og **stedet**. Slå dem opp. Det tar ti sekunder og viser at du bryr deg.",
        "### Riktige ord\n\nRegelen er enkel: Bruk navnet folket bruker om seg selv, og vær så presis som du kan.",
        { tab: [["Unngå", "Bruk", "Hvorfor"], ["<Indians> (Amerika)", "<the Cree, the Navajo; First Nations; Native Americans>", "Columbus trodde han var i Asia."], ["<Eskimos>", "<Inuit>", "Navnet de bruker selv, i Canada og på Grønland."], ["<Aborigines>", "<Aboriginal peoples>", "Det gamle ordet er knyttet til en tid uten rettigheter."], ["<they were>", "<they **are**>", "Folkene lever nå."]], t: "I Canada er <First Nations>, <Inuit> og <Métis> tre ulike grupper. Skriv stor forbokstav i <Indigenous>." },
        "### Språk som våkner\n\nVed folketellingen i 2021 kunne rundt 243 000 mennesker i Canada føre en samtale på et urfolksspråk. Bak tallet er det mer enn sytti språk. Noen er store, andre har bare noen få eldre talere igjen.",
        { f: sprak(), t: "Tre av de største. Ojibway er det folketellingen kaller språket til Doreen." },
        "Et språk som er på vei bort, kan komme tilbake. På New Zealand begynte besteforeldre i 1980-årene med *språkreir*, <kōhanga reo>, der de minste bare hørte maori hele dagen. Ideen har siden spredt seg, blant annet til enaresamisk i Finland.",
        "### Et ord som vokser\n\nPå konserter, møter og skoler i Canada og Australia begynner man ofte med noen setninger om hvem landet tilhører. Det heter <a land acknowledgement>: <I would like to acknowledge that we are on the unceded territory of the Musqueam, Squamish and Tsleil-Waututh Nations.> Noen synes det er viktig at det blir sagt høyt. Andre, også blant urfolk, spør hva som skjer etterpå. Begge deler går det an å mene samtidig.",
        Feil("<In Canada there are a tribe called Indigenous, they lived in tipis and speaked Canadian.>", "<There are **many Indigenous peoples** in Canada. They **have** different languages and ways of life.>\n\nTelt av typen <tipi> hørte til på prærien. Å gjøre ett folk til alle er også en stereotypi."),
        Regel("Navnet folket bruker selv. Så presist du kan. I nåtid.\n\n<First Nations, Inuit> og <Métis> i Canada, <Native Americans> i USA, <Aboriginal peoples> og <Torres Strait Islanders> i Australia, <the Māori> på New Zealand.\n\nEr du usikker, spør.")
      ], oppg: [
        O(2, "Answer in your own words.\n\na) What does <unceded> mean? b) What were the treaties? c) Which mistake with verbs does Doreen talk about?", "For eksempel: a) <The people who lived there never sold the land or gave it away.> b) <Agreements between the government and the First Nations about sharing the land.> c) <People use the past tense about Indigenous peoples, as if they didn't exist today.>"),
        O(3, "Make this text more precise and more respectful.\n\n<The Eskimos lived in the north and hunted seals. They spoke Eskimo.>", "For eksempel: <The Inuit live in the Arctic parts of Canada, Greenland and Alaska. Many of them still hunt seals, and others work in offices, schools and shops. In Canada, about 42,000 people speak Inuktitut.>"),
        O(5, "Some schools begin every day with a land acknowledgement. Is that a good idea? Discuss it in 90–110 words. Show that you understand both sides.", "For eksempel: <A land acknowledgement can remind us of something that the map doesn't show. If you hear the names of the nations every morning, you will at least know that they exist, and that is more than many adults know. On the other hand, words that are repeated every day can become empty. Some Indigenous people have said that they would rather have clean water, teachers and land than another sentence. I think that schools should do it, but not only that. If the class also learns some words of the language, or invites somebody to talk about today, the sentence will mean something.>"),
        O(5, "Doreen tells the story of the boy in the museum. Why is his answer both funny and serious?", "For eksempel: <It is funny because he uses the guide's own verbs, “live” and “believe”, about a flat and an ice hockey team. It is serious because the guide talked about his people as if they were gone, although he was standing there. With one sentence he moves them from the past tense to the present.>")
      ] },
      { navn: "Four words", km: "KM13385 KM13387 KM13377", inn: [
        "Natta før Jasper sa Doreen at moren klarte seg med fire ord. Sondre hadde tenkt på det siden. Mens toget kjørte ut av fjellene, spurte han hvilke. Han skrev spørsmålet på en lapp.",
        Les("Four words", "Thursday 1 July, 07:20", `“I'm going to tell you some of it,” said Doreen, “and not the rest. The rest is written down, and you can read it when you're older, with somebody beside you.”

        She folded her hands over her stick.

        “My mother was six, and tall for six. It was the autumn of 1932. A man came with a list. There was a law that said that the children had to go to school, and there was no school where she lived, so they sent her away to one. First she went by boat and then by train. She thought it was an adventure. Nobody had told her that it was for ten years.

        “They cut her hair and gave her a uniform with a number on it. They told her that from now on she was only allowed to speak English. She didn't know any English. So for the first few months she said nothing at all.

        “At night, when it was dark, she took out the words that she had brought with her. She said them under the blanket, one by one, very quietly, so that they wouldn't get lost. But it's hard for a child to look after a whole language alone. Every year there were fewer. In the end she had four. She had chosen them herself.”

        Doreen counted them on her fingers.

        “*Nibi*. That's water. *Miigwech*, thank you. *Gaawiin*, no.” She stopped at the fourth finger. “When she was sixteen, they let her go home. The train came in, and on the platform stood a very small old woman. My mother had practised a whole sentence, but it was in English, and my great-grandmother didn't speak English. So she opened her mouth, and out came the last one. *Nookomis*.”

        “What does it mean?” said Sondre. He hadn't planned to say it aloud.

        “*My grandmother*,” said Doreen.

        The river had become wide and calm. There were fields along it now, and cows.

        “She took my mother's hand, and she didn't let go of it until they were home. And then she started from the beginning. *This is a spoon. This is a door. This is snow.*”

        “Did she learn it all again?”

        “Most of it. She spoke it with an accent, and she was ashamed of that all her life.” Doreen looked out at the cows. “I became a language teacher because of that accent.”

        Sondre took out his notebook. “How do you spell them?” he asked.`, "law = lov; allowed = tillatt; blanket = teppe; look after = passe på; fewer = færre; practise = øve; calm = rolig; field = jorde; accent = aksent; be ashamed of = skamme seg over"),
        "Doreen og moren er diktet, men historien er bygd på det mange har fortalt.",
        "### Dette skjedde i Canada\n\nI mer enn hundre år, helt til slutten av 1990-årene, sendte Canada barn fra First Nations, inuitter og métis til internatskoler, <**residential schools**>. Staten betalte, og kirker drev de fleste av dem. Over 150 000 barn gikk der. Målet var at barna skulle slutte å være det de var, og bli som andre kanadiere. Mange fikk ikke snakke sitt eget språk. Mange ble behandlet dårlig, og flere tusen kom aldri hjem.\n\nI 2008 ba statsministeren om unnskyldning i parlamentet. En sannhetskommisjon hørte på mer enn 6000 vitner. I 2015 kom rapporten, med 94 punkter for hva landet må gjøre. De heter <Calls to Action>. Et av dem handler om det løftet nye borgere avlegger.",
        "### Dette skjedde i Norge\n\nFra omkring 1850 førte Norge en politikk som skulle gjøre samer, kvener og skogfinner norske. Det kalles **fornorsking** (<Norwegianisation>). I 1898 kom en instruks som sa at undervisningen skulle være på norsk, og at andre språk bare skulle brukes når det var helt nødvendig. Fra 1905 bygde staten internatskoler i nord. I 1940 var det nesten femti av dem i Finnmark og Nord-Troms. Mange foreldre sluttet å snakke samisk eller kvensk med barna, for at barna skulle få det lettere enn de selv hadde hatt det.\n\nPolitikken ble avsluttet litt etter litt fra omkring 1960. Sametinget åpnet i 1989. I 2023 la en sannhets- og forsoningskommisjon fram sin rapport, og 12. november 2024 ba Stortinget om unnskyldning.",
        { f: tider(), t: "To land, to historier, og samme spørsmål etterpå." },
        "### Likt og ulikt\n\nHistoriene er ikke like. I Canada var skolene flere, og mange barn var borte fra familien i årevis. I Norge fantes det også vanlige skoler i bygda, og noen lærere brukte samisk selv om de ikke skulle. Men tanken var den samme: at ett språk var framtida, og at de andre var i veien.\n\nResultatet likner også. Når et språk hopper over en generasjon, må barnebarna lære det på kurs. Mange gjør nettopp det nå, både i Kautokeino og i Sioux Lookout.",
        "### Forsoning\n\n<**Reconciliation**> betyr forsoning. Det er ikke å glemme, og det er ikke å bli ferdig. I Canada er 30. september <National Day for Truth and Reconciliation>. Mange går da i oransje skjorte. Den minner om Phyllis Webstad. Hun var seks år da hun kom til skolen i 1973, i en ny, oransje skjorte som bestemoren hadde kjøpt. Skolen tok den fra henne, og hun fikk den aldri igjen. På skjortene står det <**Every child matters**>.",
        { visste: "Løftet nye kanadiske borgere sier høyt, ble endret i 2021. Nå nevner det rettighetene til <First Nations, Inuit and Métis peoples>. Forslaget var nummer 94, det siste på lista fra 2015." },
        "Slike historier kan komme nær, særlig om noe likner på noe du kjenner. Det er aldri barnas skyld. Vil du snakke med noen, kan du ringe Alarmtelefonen for barn og unge på 116 111, hele døgnet.",
        Regel("Canada: <residential schools>, mer enn hundre år, over 150 000 barn, unnskyldning i 2008, rapport i 2015.\n\nNorge: fornorsking fra omkring 1850 til omkring 1960, Sametinget 1989, rapport i 2023, unnskyldning i 2024.\n\nSkriv nøkternt: hvem gjorde hva, når, og hva skjedde etterpå?")
      ], oppg: [
        O(1, "Put the events in the right order.\n\na) Canada's prime minister apologised. b) Norway's parliament apologised. c) The first state boarding schools were built in the north of Norway. d) The Sámi parliament opened. e) The report with 94 Calls to Action was published.", "c (1905), d (1989), a (2008), e (2015), b (2024)."),
        O(2, "Answer in English.\n\na) Why did Doreen's mother say nothing for the first months? b) Which four words did she keep, and what do they mean? c) Why did her sentence not work on the platform?", "a) <She was only allowed to speak English, and she didn't know any.> b) <Nibi (water), miigwech (thank you), gaawiin (no) and nookomis (my grandmother).> c) <It was in English, and her grandmother didn't speak English.>"),
        O(3, "Why do you think she chose to keep exactly these four words? Write 40–60 words.", "For eksempel: <Water is something you need to stay alive. “Thank you” and “no” are the words you need with other people: one opens a door, and the other closes it. “My grandmother” isn't something you need every day at a school. She kept it because of who it belonged to. It was the word that could take her home.>"),
        O(4, "Compare what happened in Canada and in Norway. Write 90–110 words. Include two similarities and one difference, and use facts from the text.", "For eksempel: <In both countries the government wanted Indigenous children to give up their language. In Canada, over 150,000 children were sent to residential schools, and in Norway the state built almost fifty boarding schools in the north. In both countries it took a long time before anybody apologised: Canada did it in 2008 and Norway in 2024. There are differences, too. In Canada, churches ran most of the schools, and many children were away from their families for years. In Norway there were also ordinary schools in the villages, although the teaching was supposed to be in Norwegian. Today, people in both countries are learning the languages again.>"),
        O(5, "“I became a language teacher because of that accent.” Explain what Doreen means. Then discuss: is an apology enough? 100–120 words.", "For eksempel: <Doreen's mother was ashamed of the way she spoke her own language, although it wasn't her fault that she had lost it. Doreen wanted other children to learn it without shame, so she made it her job. An apology is important because it says clearly who was wrong. For a long time, many people blamed themselves. But an apology is only words, and it was words that were taken. It should be followed by teachers, books and money, so that the languages can be used in schools and hospitals and not only at ceremonies. In that way an apology is like the first word on the platform. It isn't the whole conversation, but without it nothing begins.>")
      ] },
      { navn: "Read it, watch it, play it", km: "KM13386 KM13387 KM13377", inn: [
        "Du lærer engelsk hver gang du er så opptatt av noe at du glemmer at det er på engelsk. En serie, et spill, et band. Her skal du lære å gi det videre til andre, slik at de får lyst til å prøve.",
        Les("How to play a train", "By Marcus Bell", `Give a drummer two brushes and a snare drum, and sooner or later you'll hear a train. We even call it that: the *train beat*. It's a steady run of small, quick strokes, and you lean on some of them so that it starts to roll. I play it on my knees. It drives my students crazy.

        Trains have been in American music for as long as there have been trains. The reason is simple. A train has a rhythm, and it's going somewhere, and somebody is always left on the platform. That's a song already.

        The man I'd like you to meet is called DeFord Bailey. He was born in Tennessee in 1899. When he was about three, he got polio and had to stay in bed for a year, and that was when he learnt to play the harmonica. He lay there and copied what he could hear: birds, dogs and the trains. In 1927 he played one of them on the radio in Nashville. He'd named the tune after an express train, the *Pan-American*. You can hear it start, pick up speed, whistle and disappear, and it's all one man with a piece of metal the size of a bar of chocolate.

        That was the night the show got its famous name, the Grand Ole Opry, and DeFord Bailey became one of its first stars. He was also Black, and in the South the law kept Black and white people apart. On tour he played for full houses, and then he had trouble finding a hotel that would give him a bed. In 1941 the radio station let him go. He opened a shoeshine stand. It took until 2005 before he got a place in the Country Music Hall of Fame, more than twenty years after he died.

        I tell my students that whole story, and then I play them the tune. In that order. You don't just hear a train after that. You hear who's driving.`, "brush = visp (til trommer); snare drum = skarptromme; steady = jevn; stroke = slag; lean on = legge vekt på; harmonica = munnspill; polio = poliomyelitt, en smittsom sykdom; tune = melodi; express train = hurtigtog; star = stjerne; keep apart = holde atskilt; let go = si opp; shoeshine stand = skopusserbod"),
        { f: takt(), t: "The train beat, sixteen strokes. Say it: <chug-a-chug-a CHUG-a-chug-a.> Clap on the tall ones." },
        "### Hva gjør Marcus?\n\nHan sier ikke «jeg liker country» og stopper der. Han begynner med noe vi kan se for oss, forteller om ett menneske og ett stykke musikk, og sier til slutt hva det betyr for ham. Musikken er også en vei inn i historien: Vi får vite noe om raseskillet i USA uten at det blir en forelesning.\n\nHvert uttrykk kan noe de andre ikke kan. En bok kan si hva noen tenker. En film kan vise et ansikt som ikke sier noe. Et spill lar deg velge, og en sang kan få deg til å kjenne noe før du har forstått ordene.",
        "### Fire å begynne med",
        { tab: [["Tittel", "Hva", "Verdt å vite"], ["<Never Alone> (2014)", "spill", "Laget sammen med iñupiat i Alaska. Fortelleren snakker iñupiaq."], ["<Whale Rider> (2002)", "film og bok", "Witi Ihimaera skrev boka. En maorijente vil lede folket sitt."], ["<Wolastoqiyik Lintuwakonawa> (2018)", "album", "Jeremy Dutcher synger sammen med opptak som er over hundre år gamle."], ["<Jikŋon 2> (2019)", "film", "<Frozen 2> på nordsamisk, laget i samarbeid med samiske organisasjoner."]], t: "Alle fire er laget av urfolk eller sammen med dem. Sjekk aldersgrensen før du ser eller spiller noe med yngre søsken." },
        "### To minutter om noe du er glad i\n\nDu får to minutter foran klassen. Slik bruker du dem:",
        { f: ark("Two minutes", [["Begin", "with a scene, a sound or a question. Not with “My name is …”"], ["Explain", "what it is, who made it and when."], ["Show", "one moment. Describe it so well that we can see it."], ["Say why", "it matters: to you, or for what it tells us about a place."], ["Invite", "us in. Where should we start?"]], { min: 5 }) },
        { f: merket("My favourite game: two openings", [["I will talk about a game. It is called *Never Alone*. It is a very good game with good graphics. You play as a girl and a fox. I give it ten out of ten.", "Middels. Alt er riktig, men vi får ikke se noe. «Good» to ganger."], ["There's a snowstorm, and you can't see your own feet. The only thing that is with you is a small white fox. That's how *Never Alone* begins.", "God. Vi er inne i spillet før vi vet hva det heter."], ["You play Nuna, a girl who wants to find out why the storm never stops. The story belongs to the Iñupiat in Alaska, and the storyteller speaks their language. I've played a lot of games about the Arctic. This is the first one I've found that was made together with people who live there.", "Hva, hvem og hvorfor det betyr noe. Siste setning er grunnen til at hun valgte det."]]) },
        "Snakk fra stikkord, ikke fra et manus. Og ikke avslør slutten. Den som gjør det, har tatt noe fra dem som lytter.",
        Feil("<I am very interested of music. The film handles about a boy, and the end makes me to cry.>", "<I am very interested **in** music. The film **is about** a boy, and the **ending** makes me **cry**.>\n\n«Handle om» = <be about>. Etter <make somebody> kommer verbet uten <to>."),
        Regel("Begynn med noe vi kan se eller høre. Ett øyeblikk er bedre enn hele handlingen.\n\n<It's about … · It was made by … · What I love about it is … · If you only try one …>\n\nSi hvorfor det betyr noe.")
      ], oppg: [
        O(1, "Fill in: <about, by, in, for>.\n\na) The song is … a train. b) It was written … a woman from Winnipeg. c) I'm really interested … old films. d) The band is famous … its drummer.", "a) <about> b) <by> c) <in> d) <for>"),
        O(2, "Answer in whole sentences.\n\na) How did DeFord Bailey learn to play the sound of trains? b) What happened to him in 1941? c) Why does Marcus tell the story before he plays the tune?", "For eksempel: a) <He was ill and had to stay in bed for a year, and he copied the sounds he heard.> b) <The radio station stopped using him, and he opened a shoeshine stand.> c) <He wants his students to know who is playing, so that they hear more than a train.>"),
        O(3, "Improve this opening. You may invent the details.\n\n<I am going to talk about a series. It is very exciting and I like it. It has six episodes.>", "For eksempel: <The first thing you see is a kitchen table with four plates. The last thing you see, six episodes later, is the same table with three. In between there is a very small town, a very bad lie and the best dog on television.>"),
        O(4, "Choose a story that exists in two forms: a book and a film, a film and a game, a song in two versions. What can one do that the other can't? 70–90 words.", "For eksempel: <I have both read and seen a story about a boy who stops talking. In the book we know everything he thinks, so we understand him long before his family does. In the film we only see his face. That made me impatient at first, because nobody explained anything. But then I realised that I was in the same place as his mother. The book made me feel like the boy. The film made me feel like everybody around him.>"),
        W(5, "Prepare two minutes about something you love that is in English: a book, a series, a game, a sport, an artist. Write notes, not a script. Then write down the first three sentences exactly as you are going to say them.", "<There are twenty-two people on a field, and the most important one is doing nothing. She's standing still. She has seen something that nobody else has seen yet. Notes: women's football, position: holding midfielder. One moment: the pass in the 88th minute. Why: it's about reading, not running. Invite: watch ten minutes and look only at number six.>")
      ] },
      { navn: "On board: The chair", inn: [
        Del("One bar", "Thursday 1 July, 08:10. The Fraser Valley", 215, `“We'll be in at twenty-five to ten,” said Ged. He'd stopped saying *if*. “Half an hour to Canada Place. That's five past.”

        Five minutes. After four days, it was five minutes.

        “Then somebody must tell them that we come,” said Arvid.

        Comfort had already taken out her phone. There was one bar on it, and it came and went like something breathing. Renée would be at the door from eight. The number was on a napkin, in Thandi's handwriting. But Thandi was four cars away, helping Loretta with the suitcases.

        Comfort didn't say *please* this time. She laid the phone on the table, exactly in the middle, and folded her hands.

        He could run. Four cars there, and four cars back. By then the bar might be gone.

        Sondre pressed the numbers. Six, oh, four. Five, five, five. Oh, one, four, eight.

        “Citizenship ceremonies, Renée speaking.”

        And there it was, the door. He knew it well by now. Everything came at once, as usual, in the right order, with commas. This time he only let the first one through.

        “Hello,” said Sondre.

        Then the next one. “My name is Sondre Lien. I'm calling for Comfort Mensah. She's sitting next to me, but she can't hear well on the phone.”

        “Is she here?” There was a lot of noise at the other end. Somebody was testing a trumpet. “Registration closes at ten.”

        “She's on the train. It's late. We'll be there at five past.”

        It went quiet. He knew that kind of quiet from the inside. He counted, one, two, three, and let it be.

        “I can't keep registration open,” said Renée. “I'm sorry. I've got sixty people today, and the judge starts at half past ten.”

        “I understand,” said Sondre. “Can I ask you one thing? Is there a chair with her name on?”

        “There is.”

        “Could it stay there until quarter past?”

        Paper. Wind. The trumpet, twice.

        “Wait a minute,” said Renée slowly. “On Tuesday I called that number, and somebody picked up and breathed at me for eleven seconds. Was that you?”

        Everybody at Table Four was looking at him. They looked kind.

        “Yes,” said Sondre.

        “Hm,” said Renée. And then: “Quarter past. Not sixteen minutes past.”

        “So that's quarter past ten, at the door, and I ask for Renée. Is that right?”

        “That's right.”

        “Thank you for your help. Bye.”

        He put the phone down. His hands were shaking, so he put them under the table. For a while there was only the sound of the wheels.

        “Good answer,” said Ged. “I wish I'd thought of it.”`, "breathe = puste; handwriting = håndskrift; as usual = som vanlig; trumpet = trompet; from the inside = innenfra; judge = dommer; shake (shook) = skjelve; wheel = hjul"),
        Del("The chair", "Thursday 1 July, 09:34. Vancouver", 94, `“Four minutes,” said Ged. “Four blooming minutes over the line.”

        “Then don't stand there and count them,” said Loretta. She had put Comfort by the first door, with her papers in the plastic folder and her suitcase between her feet. When the train stopped, she had the door open before the wheels were quite finished. “Go, my love. *Go*.”

        They went. Behind them somebody had begun to clap, slowly and all alone. Doreen was sitting on her suitcase in the middle of the platform with her stick beside her. She had said that she would.

        The city train ran high above the streets and then dived under them. Four stops. There were flags on the pushchairs and flags on the dogs. Arvid carried the suitcase and wouldn't let anybody help him. Ged held his watch, and Thandi held the door. Then they ran, all six of them, past an ice cream van and a brass band and a man on stilts. Comfort was first. She had once run through a hospital in the middle of the night, she said afterwards, and that had been further.

        It was six minutes past ten. In front of the glass doors stood a woman with a list in her hand and a maple leaf painted on her cheek. She looked at Comfort. Then she looked at the boy.

        “You must be the eleven seconds,” she said.

        There were sixty chairs in there, in six straight rows, and on the back of each chair there was a name. Fifty-nine people were sitting down. On the sixtieth chair, in the third row, sat a girl in a blue dress. She had a flag in one hand. With the other she was holding on to the seat, as hard as she could, and she had stretched out both legs so that nobody could get past.

        COMFORT ESI MENSAH, it said on the back.

        “I wasn't worried,” said Efua.

        Then she let go.

        At half past ten they all stood up. The judge read the words, a few at a time, and sixty people from twenty-three countries said them after her, in sixty different kinds of English. Comfort had turned her good ear towards the judge, but she didn't need it. She had known it by heart since Toronto. When they came to the line about the rights of First Nations, Inuit and Métis peoples, somebody at the back said “Hm” in a satisfied way. Doreen had taken a taxi.

        They said the names aloud, one by one. It was very quiet when hers came. Then it wasn't, because Marcus had brought his drumsticks, and there was a chair in front of him.

        Afterwards there were cake and small paper flags. Kwame Mensah shook hands with everybody twice. Arvid explained to the judge how you stop eight thousand tonnes on a hill. And Renée came over with a cup of juice, and she sat down beside Sondre.

        “And what do you do?” she asked. “When you're not on a train?”

        It was an easy question. They'd all turned round, Comfort and Efua, Thandi, Ged, Marcus and Doreen and his grandfather, and they waited. *I'm starting year nine in August. I live by a fjord. I read a lot.* It was all there, everything at once. He looked at it. There was no hurry. He could take the one he liked best.

        “I make phone calls,” said Sondre.

        Late in the afternoon they went back to the station to fetch the rest of the luggage. *The Canadian* was standing there, washed and empty, with its nose towards Toronto. The door of the last car was open, and on the wall inside hung the board. Somebody had already wiped it and written a new number for the next ones.

        Arvid took off his cap and looked at it for a long time. He'd worked on the railway all his life, and he knew what happens to zeros.

        Then he took a picture of it. It's on the fridge in Narvik now, where the wish used to be.`, "blooming = fordømt (mildt, britisk); quite = helt; clap = klappe; ice cream van = isbil; brass band = korps; stilts = stylter; maple leaf = lønneblad; cheek = kinn; row = rad; seat = sete; stretch out = strekke ut; let go = slippe; know by heart = kunne utenat; satisfied = fornøyd; luggage = bagasje"),
        { f: tavle(0, "Vancouver to Toronto", 2), t: "The board on Thursday afternoon." },
        { f: serviett(18), t: "Arvid's last napkin. Four minutes above the line, and it didn't matter." },
        Spm(["Compare the two phone calls, Tuesday and Thursday. What does Sondre do differently?", "For eksempel: <On Tuesday he tried to say everything at once and said nothing. On Thursday he starts with one word, “Hello”, and then takes one sentence at a time. He also accepts that it goes quiet, and he repeats the time at the end.>"], ["Efua says: “I wasn't worried.” Is that true? How do you know?", "<No. She holds on to the chair as hard as she can and stretches out her legs so that nobody can take it. She has also said it too many times.>"], ["On Sunday, Sondre's answer to the same question was “Yes”. What is the difference between his two answers?", "For eksempel: <“Yes” came out because everything got stuck. “I make phone calls” is short, too, but he has chosen it. It is true, it is a little funny, and it says more about the journey than the sentence about the fjord.>"], ["Why does Arvid put that picture on the fridge?", "For eksempel: <The wish on the fridge was about sitting down in a train in Canada. The zero is a new beginning: every journey starts with it, and nobody knows what is going to happen to it. For him it is probably a picture of the whole trip.>"]),
        To("**The oath.** New citizens promise, among other things, to “faithfully observe the laws of Canada, including the Constitution, which recognizes and affirms the Aboriginal and treaty rights of First Nations, Inuit and Métis peoples”. Discuss in groups: Why was the last part added in 2021? What would you put into a promise for new citizens of Norway? Agree on one sentence, in English."),
        "### Test deg selv\n\nDen siste prøven går gjennom hele boka."
      ], oppg: [
        O(1, "Choose the right word.\n\na) <If I (would have / had) more time, I'd learn Welsh.> b) <The letter (was read / was reading) on the radio.> c) <She must (be / to be) tired.> d) <The woman (which / whose) daughter kept the chair is a nurse.> e) <When we arrived, the ceremony (hadn't / didn't) started.>", "a) <had> b) <was read> c) <be> d) <whose> e) <hadn't>"),
        O(2, "Report what they said.\n\na) “I can't promise anything,” said the engineer. b) “Is she here?” asked Renée. c) “I wasn't worried,” said Efua. d) “What do you do?” Renée asked Sondre.", "a) <The engineer said that she couldn't promise anything.> b) <Renée asked if she was there.> c) <Efua said that she hadn't been worried.> d) <Renée asked Sondre what he did.>"),
        O(3, "Match each person with a word, and give a reason: <patient, stubborn, generous, precise, brave>. Several answers are possible.\n\na) Comfort b) Ged c) Arvid d) Loretta e) Doreen", "For eksempel: a) <patient, because she waits for Sondre's answers without filling the silence> b) <precise, because he counts every minute> c) <stubborn, because he won't let anybody carry the suitcase> d) <generous, because she looks after everybody on the train> e) <brave, because she tells a story that is hard to tell>"),
        O(3, "Correct the text. There are seven mistakes.\n\n<The Canadian is a train who goes between Toronto and Vancouver. It drives a lot of tourists with it, but also people which live along the line. I have been on it in four days last summer. The view are fantastic, but it have no wifi.>", "<The Canadian is a train **that** (or **which**) goes between Toronto and Vancouver. It **carries** a lot of tourists, but also people **who** live along the line. I **was** on it **for** four days last summer. The view **is** fantastic, but it **has** no wifi.>"),
        O(4, "Which text in this book did you like best? Write a review of it (90–110 words). Describe it, judge it and quote it once.", "For eksempel: <“Home and Visitors” is a short story about a boy who changes the numbers on a scoreboard. Nothing dramatic happens. Two teams play, one of them loses, and afterwards somebody washes the numbers. Still, I read it twice. The writer never says that the parents have separated, but we see it when the father sits down on a folding chair and takes a piece of watermelon “like a guest”. My only objection is that I would have liked to know more about the mother. She sees everything, too, but all we hear about is her knitting. I recommend it to people who think that they don't like sport.>"),
        O(5, "“You don't need many words,” says Doreen before sunrise on Wednesday. Discuss this sentence. Use at least three examples from the story on the train and one from your own life. 150–180 words.", "For eksempel: <Doreen's sentence sounds strange in a book that is full of words. But when I look at what actually changes something on this train, it is almost always something short. Sondre's note has seven words, and it stops Comfort from getting off in Sioux Lookout. On Wednesday he uses nine to tell her about the false story, and they are harder than any essay he has written. Doreen's mother kept four words for ten years, and one of them was enough on the platform. The words weren't enough because they were few, though. They were enough because they were the right ones, and because somebody was listening. When my grandfather was ill, I wrote a long message to my cousin and deleted it five times. In the end I wrote: “Are you awake?” She was. So I think Doreen is right, but I would add something. You don't need many words, but you have to say them, and that is the difficult part.>"),
        W(5, "Three years later, one of the passengers writes to another. Choose who writes to whom. Decide whether it is an e-mail, a letter or a postcard, and find the right tone. 120–150 words.", "<Dear Ged, I hope this finds you well, and that the railway in Yorkshire is behaving. I am writing to complain. You told me that a green light all the way to Vancouver was impossible, and that nobody had ever seen one. Last week I travelled from Winnipeg with my new students, twenty-two of them with drumsticks, and we were six minutes EARLY. Loretta didn't know what to write on the board. She put a minus in front of it and took a picture. I look forward to hearing how you intend to explain this. My students would also like to know whether there is a word for the opposite of a complaint. I told them that you'd know, since you must have received at least one. This is it. Yours sincerely, Marcus Bell>")
      ] }
    ],
    sam: [
      "**Levemåter:** Det meste ligger under overflaten. Bruk <many, some, often, may seem>.",
      "**Urfolk:** Bruk navnet folket bruker selv, vær presis, og skriv i nåtid.",
      "**Canada:** <First Nations, Inuit> og <Métis>. <Residential schools> i mer enn hundre år, unnskyldning i 2008.",
      "**Norge:** fornorsking fra omkring 1850 til omkring 1960, rapport i 2023, unnskyldning i 2024.",
      "**Språk** kan komme tilbake når barn får høre dem hver dag.",
      "**Presentasjon:** Begynn med noe vi kan se eller høre, vis ett øyeblikk, og si hvorfor det betyr noe."
    ], samf: hoyt(["On which day were you born, and what would your name be in Ghana?", "Name two things about daily life in Norway that a visitor wouldn't understand at once.", "What does “unceded” mean?", "Name an Indigenous people and say where they live.", "What was fornorsking? Explain it to somebody from Canada in three sentences.", "Tell somebody about a song, a film or a game you love. You have one minute.", "And what do you do?"]) }
  ]);
}];
