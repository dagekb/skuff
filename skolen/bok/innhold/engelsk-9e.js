/* Engelsk 9, kapittel 4: Between Stations. Lesing og kilder. Onsdag 30. juni 2027: et bilde sprer seg mens toget kjører mot Jasper. */
BOKER["engelsk-9"].mer = [...(BOKER["engelsk-9"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, KREM, GULL, KORN, GRAN, HIMMEL, BLAA, RUST, STAAL, LILLA, HVIT, BLEKK, p, s, c, el, r, g, tx, linjer, SERIF, fig, lys, mork, pil, tog, scene, tavle, serviett, en, boks, HODE, Les, Del, Spm, epost, ark, merket, samtale, hoyt, setning, skala, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-9"].verktoy();
  // Resultattavla av tre
  const resultat = (h, v) => fig(900, 350, r(0, 0, 900, 350, "#d9e6ea") + r(0, 270, 900, 80, "#d8b75f") + s("M0 270H900", "#c49e45", 4) + r(130, 30, 640, 226, "#3f6b52", 4) + [70, 110, 150, 190].map(y => s(`M130 ${y + 8}H770`, "#375f49", 3)).join("") + r(200, 256, 18, 60, "#7a5a3c") + r(682, 256, 18, 60, "#7a5a3c") + [["HOME", h, 290], ["VISITORS", v, 610]].map(([t, n, x]) => tx(x, 88, t, { s: 44, f: "#f4f1e4", v: 750 }) + r(x - 55, 112, 110, 122, "#f4f1e4", 3) + c(x, 122, 4, "#6f6a58") + tx(x, 208, String(n), { s: 96, f: "#2c4c3b", v: 800 })).join("") + s("M806 316V70M842 316V70" + [...Array(8)].map((_, i) => `M806 ${92 + i * 28}H842`).join(""), "#7a5a3c", 6), `En resultattavle av tre ved siden av en hveteåker. HOME ${h}, VISITORS ${v}. En stige står inntil.`, 700);
  // Rimmønster i en strofe
  const rim = () => fig(900, 330, r(0, 0, 900, 330, "#f3f6f7") + [["I swing to the sunset land", "a", FAG], ["The world of prairie, the world of plain,", "b", BLAA], ["The world of promise and hope and gain,", "b", BLAA], ["The world of gold, and the world of grain,", "b", BLAA], ["And the world of the willing hand.", "a", FAG]].map(([t, b, f], i) => tx(60, 56 + i * 58, t, { s: 27, a: "start", v: 500, font: SERIF }) + r(706, 26 + i * 58, 44, 44, f, 6) + tx(728, 58 + i * 58, b, { s: 27, f: HVIT })).join("") + s("M764 48H812V280H764", FAG, 5) + s("M764 106H788V222H764M764 164H788", BLAA, 5), "Første strofe med rimmønsteret a b b b a. Land rimer på hand. Plain, gain og grain rimer på hverandre.", 740);
  // Artikkel som omvendt pyramide
  const pyramide = () => fig(900, 330, r(0, 0, 900, 330, "#f3f6f7") + [["headline", "What is it about?", 800, FAG], ["lead", "Who, what, where, when?", 650, BLAA], ["body", "How and why? Examples, numbers", 500, GRAN], ["quotes and details", "Voices, colour", 350, RUST], ["ending", "", 190, LILLA]].map(([a, b, w, f], i) => { const y = 14 + i * 61, w2 = w - 120; return p(`M${450 - w / 2} ${y}H${450 + w / 2}L${450 + w2 / 2} ${y + 54}H${450 - w2 / 2}Z`, f) + tx(450, b ? y + 25 : y + 34, a, { s: 22, f: HVIT }) + (b ? tx(450, y + 46, b, { s: 17.5, f: HVIT, v: 550 }) : ""); }).join(""), "Omvendt pyramide: headline, lead, body, quotes and details, ending. Det viktigste står øverst.", 700);
  // Bildet, helt og beskåret
  const M = (x, y, { hud, hode = "", kropp, bein, arm, ben = "" }) => g(x, y, 1, ben + s(bein, "#2b3640", 15) + kropp + s(arm[0], arm[1], 14) + hode);
  const foto = () => r(0, 0, 560, 290, "#5c6f78") + r(0, 236, 560, 54, "#6e5a48") + [30, 190, 350, 510].map(x => r(x, 34, 104, 92, "#1b2733", 6)).join("") + r(0, 150, 560, 8, "#4b5c64") + c(280, 14, 40, "#ffe9ae33")
    + s("M118 160L106 262M134 160L150 262", "#2b3640", 17) + p("M98 92Q126 80 154 92L150 172H102Z", "#3e6150") + s("M148 104L196 118L236 112", "#3e6150", 15) + s("M148 118L198 138L240 130", "#3e6150", 15) + c(243, 111, 8, "#eac7a6") + c(247, 131, 8, "#eac7a6") + c(130, 62, 24, "#eac7a6") + p("M104 54Q106 32 132 34Q156 36 156 54Z", "#26343d") + r(150, 48, 20, 7, "#26343d", 3) + s("M112 72Q120 86 138 82", "#e8e8e4", 6)
    + p("M300 104Q328 92 350 110L366 236H292Z", "#8f1d4d") + s("M304 112L276 124L250 113", "#8f1d4d", 14) + s("M306 126L280 146L254 133", "#8f1d4d", 14) + c(252, 112, 7, "#6b4430") + c(256, 133, 7, "#6b4430") + s("M330 98L338 84", "#6b4430", 14) + el(350, 66, 23, 25, "#6b4430") + p("M334 52Q346 32 370 46Q382 62 372 84Q366 60 334 52Z", "#211712") + el(339, 62, 5, 8, "#3a1f17") + s("M372 118Q400 108 410 130Q418 150 440 142", "#e0b13a", 11)
    + s("M468 176L460 264M486 176L494 264", "#22303a", 17) + p("M448 104Q476 92 504 104L500 188H452Z", "#24476b") + s("M454 112L430 78L424 40", "#24476b", 15) + s("M498 112L522 78L528 40", "#24476b", 15) + c(423, 33, 9, "#eac7a6") + c(529, 33, 9, "#eac7a6") + c(476, 70, 23, "#eac7a6") + p("M452 68Q454 42 478 44Q502 46 500 70Q490 56 452 68Z", "#a5653a");
  const bilde = () => fig(900, 420, r(0, 0, 900, 420, "#e9edef") + [[24, 498, "0 0 560 290", "Dale_on_rails · 01:12", ["“66! What a night!”"], NATT], [546, 330, "230 6 318 250", "RealNorthNews · 02:05", ["“She STOPPED the train", "for HOURS. SHARE!!!”"], RUST]].map(([x, b, v, n, l, f]) => r(x, 22, b, 376, HVIT, 8, 'stroke="#c3ccd1" stroke-width="2"') + tx(x + 16, 54, n, { s: 21, a: "start", v: 700, f }) + `<svg x="${x + 8}" y="68" width="${b - 16}" height="${i2(b, v)}" viewBox="${v}" preserveAspectRatio="xMidYMid slice">${foto()}</svg>` + linjer(x + 16, 372 - (l.length - 1) * 27, l, { s: 21, a: "start", v: 600, mellom: 27, font: SERIF })).join(""), "To utgaver av samme bilde. I det første danser Arvid med Comfort, og Loretta løfter armene. I det andre er Arvid klippet bort, så det ser ut som en krangel. Ved kanten ses to gamle hender.", 690);
  const i2 = () => 246;
  // Samme tall, to grafer
  const grafer = () => fig(900, 340, r(0, 0, 900, 340, "#f3f6f7") + [["Happy passengers EXPLODE!", 70, 75, 60, RUST], ["Happy passengers, 2023–2026", 0, 100, 500, GRAN]].map(([t, a, b, x, f]) => tx(x + 170, 40, t, { s: 23, f }) + s(`M${x} 66V286H${x + 340}`, GRAA, 4) + [a, b].map(v => tx(x - 10, 292 - (v - a) / (b - a) * 210, v + " %", { s: 18, a: "end", v: 600 })).join("") + [71, 72, 73, 74].map((v, i) => { const h = (v - a) / (b - a) * 210; return r(x + 22 + i * 80, 286 - h, 56, h, f, 2) + tx(x + 50 + i * 80, 312, String(2023 + i), { s: 18, v: 550 }); }).join("")).join(""), "To søylediagrammer med de samme tallene, 71, 72, 73 og 74 prosent. Det første har en akse fra 70 til 75, så økningen ser enorm ut. Det andre har en akse fra 0 til 100.", 760);
  // 4000 mot 11
  const spredning = () => fig(900, 330, `<defs><pattern id="e9pr" width="7.6" height="7.6" patternUnits="userSpaceOnUse"><circle cx="3.8" cy="3.8" r="2.5" fill="${RUST}"/></pattern></defs>` + r(0, 0, 900, 330, "#f3f6f7") + g(34, 58, 1, r(0, 0, 608, 228, "#f3f6f7") + r(0, 0, 608, 228 - 30.4 + 30.4, "url(#e9pr)")).replace("228\" fill=\"url", "228\" fill=\"url") + tx(34, 40, "the false story", { s: 24, a: "start", f: RUST }) + tx(34, 314, "shared 4,000 times (here: 2,400 dots, we ran out of paper)", { s: 19, a: "start", v: 550 }) + tx(690, 40, "the correction", { s: 24, a: "start", f: GRAN }) + [...Array(11)].map((_, i) => c(694 + i * 7.6, 62, 2.6, GRAN)).join("") + tx(690, 314, "shared 11 times", { s: 19, a: "start", v: 550 }), "Den falske historien ble delt 4000 ganger, vist som et stort felt av prikker. Rettelsen ble delt 11 ganger, vist som elleve prikker.", 760);
  return ut([{ navn: "Between Stations", f: scene(4),
    laer: ["Lese mellom linjene i noveller og dikt", "Finne hovedpoenget i en artikkel og se hva den vil med deg", "Avsløre en falsk historie, også når bildet er ekte", "Sitere og skrive med egne ord, og fortelle hvor du har det fra"],
    inn: [
      "Mellom to stasjoner er det ikke stort å gjøre. Folk sover, spiller kort eller leser. Dette kapitlet handler om lesing, og om at det samme ordet brukes om å lese en novelle, en avis og et menneske.",
      Del("Night reading", "Wednesday 30 June, 04:20. Near Edson, Alberta", 90, `Sondre couldn't sleep, so he read. The signal had come back somewhere in the dark, two thin bars, and he lay on his back in the upper berth with the light of the phone on the ceiling.

      He wasn't looking for anything. That's usually when you find it.

      It was a picture of a corridor in a train. A woman had thrown her head back, with her mouth wide open. Another woman, in a dark blue jacket, held up both her arms as if to stop her. Under the picture it said, mostly in capital letters, that a passenger on *The Canadian* had REFUSED to calm down, that she had STOPPED the train for hours, and that three hundred people were stuck because of her. *They let anybody in these days. Share if you've had enough.*

      One thousand two hundred people had had enough.

      It took him a moment, because you don't expect to know the people in the pictures. Then he saw the yellow scarf.

      There were four hundred comments. He read nine of them. After that he put the phone face down on the blanket.

      In the dome car sat one person, with a walking stick between her knees, looking out at nothing.

      “You don't sleep either,” said Doreen. She moved her bag from the chair beside her.

      He held out the phone. It was the easiest way. She put on her glasses, read it all the way to the end and gave it back.

      “I know this one,” she said. “It's the same story every time. They only change the picture.”

      The train leaned into a curve. Far away there was one light, and then there wasn't.

      “She'll hear about it at breakfast,” said Doreen. “The only question is who she hears it from.”

      Sondre looked at her. *I can't*, he thought, and she seemed to hear that, too.

      “You don't need many words,” she said. “My mother managed with four.”`, "bar = strek; ceiling = tak (inne); refuse = nekte; calm down = roe seg ned; be stuck = sitte fast; had enough = fått nok; face down = med skjermen ned; either = heller; lean = lene seg; curve = sving; manage with = klare seg med"),
      Spm(["The picture is real. What is false?", "<The text. Comfort hadn't refused anything, and she hadn't stopped the train. She was dancing.>"], ["Doreen says: “They only change the picture.” What do you think she means?", "For eksempel: <She has seen many stories where somebody who looks different, or comes from another country, gets the blame for something. The story is always the same, only the person is new.>"], ["“He read nine of them. After that he put the phone face down.” Why does the writer not tell us what the comments said?", "For eksempel: <We understand from what he does that they were awful. If the writer had quoted them, the text would have spread them further.>"])
    ],
    del: [
      { navn: "Stories that hint", ferd: ["e9-fiksjon"], antall: [1, 1, 1, 1, 0], inn: [
        "I vogna finnes det en hylle med bøker som passasjerer har lagt igjen. Denne novellen sto i et hefte uten omslag. Les den en gang bare for å få med deg hva som hender. Les den så en gang til, langsomt.",
        { f: resultat(4, 6) },
        Les("Home and Visitors", "A short story", `The scoreboard in our town was made of wood, and it was older than my mother. You climbed a ladder behind the left field and stood on a plank, and there you hung the numbers. They were painted on pieces of tin, green on white. When somebody scored, you took one number down and put another one up. That was the whole job. I'd had it since April.

        Before that, it was Dad's.

        “Keep the zeros at the front,” he told me. “You'll need them the most.” He showed me how to hold the tin by the edges so that it didn't sing in the wind. He showed me which nail was loose. Then he drove to Saskatoon to look at an apartment, and the week after that he went to live in it.

        Mom said that it was for work. She said it while she was doing the dishes, and she washed the same glass three times.

        The last game of the season was on a Sunday in August, against a team in red. You could smell the wheat. I saw his truck before I saw him. He parked where he always parks, under the only tree, and then he stood there for a moment with his cap in his hand. I could see what the problem was. Our side of the field has a bench, and everybody's name is cut into it. His is between Uncle Ray's and a heart that nobody will explain. The other side has folding chairs.

        He sat down on a folding chair.

        From the ladder you see everything, and nobody sees you. I saw Mom look across the field and then look at her knitting. I saw Uncle Ray stand up, sit down and stand up again. I saw a boy in a red shirt offer my father a piece of watermelon. He took it with both hands, and he said thank you, like a guest.

        In the third inning they scored two. I hung up a two and leaned back, and then I heard a whistle. Two short ones. He used to whistle like that from the bench when I was small and he let me help. It meant: *Wrong number, kid. Look again.*

        I looked. I had given their runs to us.

        I changed it. When I turned round, he had lifted one hand a little way from his knee. It wasn't quite a wave. I lifted a zero.

        We lost, nine to eight, and it was the best game all summer. Afterwards the cars drove off one by one with their lights on. I stayed behind to wash the tin. You have to do that before the winter. After a while the ladder moved.

        “Is there room for two?” said Dad.

        There wasn't. There never had been. He stood on the top step with his elbows on the plank and handed me the numbers, and I dried them on my shirt. Nine. Eight. Seven. There was paint on his hands, a kind of blue that I didn't know.

        “What are you painting?” I asked.

        “Your room,” he said.

        I dried the four for a long time.

        “I've got a room.”

        “I know,” he said. “Now you've got two.”

        The sun was lying on the ground by then, and the whole field was the colour of toast. Above our heads were the big letters that somebody had nailed up in 1961, HOME on the left and VISITORS on the right. But we were behind them, and from behind you can't really tell which is which.

        Dad held up the last two numbers, one in each hand. “Which zero goes where?”

        “It doesn't matter,” I said. “They're the same.”

        I hung them up, one on each side, and we climbed down.`, "scoreboard = resultattavle; plank = planke; tin = blikk; score = få poeng; edge = kant; nail = spiker; loose = løs; apartment = leilighet; wheat = hvete; bench = benk; folding chair = klappstol; knitting = strikketøy; watermelon = vannmelon; guest = gjest; inning = omgang i baseball; run = poeng i baseball; whistle = plystre; wave = vink; elbow = albue; toast = ristet brød; tell which is which = se forskjell"),
        "### Det som ikke står der\n\nHva handler novellen om? Ikke om baseball. Foreldrene har gått fra hverandre, men ordet står ikke noe sted. Forfatteren **viser** det i stedet: Moren vasker det samme glasset tre ganger. Faren setter seg på en klappstol på feil side. Han tar imot vannmelonen <like a guest>. Leserens jobb er å legge sammen. Engelsk har et eget uttrykk for det: <**read between the lines**>.",
        "### Symboler\n\nEt **symbol** er en ting som også står for noe større. Tavla er en tavle. Men ordene HOME og VISITORS handler om mer enn to lag: Hvem hører til her nå? Er faren hjemme eller på besøk? På slutten står de to på baksiden, der bokstavene er vanskelige å lese, og gutten henger opp to like nuller. Det kan være slutten på en kamp. Det kan også være en ny start, der ingen av sidene leder.\n\nDu trenger ikke vite hva forfatteren *mente*. Du trenger å finne noe i teksten som støtter det du sier.",
        "### Tre bilder\n\nForfattere låner ofte fra noe annet for å få deg til å se:",
        { tab: [["Term", "Hva det er", "Eksempel"], ["<simile>", "likner på, med <like> eller <as>", "<He took it like a guest.>"], ["<metaphor>", "er noe annet, uten <like>", "<Time is a thief.>"], ["<personification>", "en ting oppfører seg som et menneske", "<The tin sang in the wind.>"]], t: "<Simile> /SIMM-ili/, <metaphor> /METT-ø-få/." },
        "### Påstand, bevis, forklaring\n\nNår du skriver om en tekst, holder det ikke å si hva du synes. Bygg svaret i tre trinn:",
        { f: ark("Point – Evidence – Explanation", [["Point", "The father no longer feels that he belongs there."], ["Evidence", "He sits down on a folding chair on the visitors' side, although his name is cut into the bench."], ["Explanation", "Nobody has told him to sit there. He chooses it himself, and that shows that he thinks he has lost his place."]], { min: 7 }), t: "Forklaringen er det de fleste glemmer. Uten den må leseren gjøre jobben din." },
        Feil("<The boy is sad. You can see it in the text. It is a very good story and I liked it.>", "<The boy finds it hard to talk about the new apartment. When his father says that he is painting “your room”, he “dried the four for a long time” and says nothing.>\n\nVis stedet i teksten. Si så hva det forteller."),
        Regel("Fortellinger viser. Du legger sammen.\n\n<Simile> har <like/as>. <Metaphor> har det ikke. <Personification> gjør ting levende.\n\n<Point – evidence – explanation.>")
      ], oppg: [
        O(1, "Put the events in the order they happen.\n\na) The father whistles twice. b) The father moves to Saskatoon. c) They wash the numbers. d) The boy gets the job at the scoreboard. e) They lose the game.", "d, b, a, e, c. (Gutten har hatt jobben siden april. Faren lærte ham den først og flyttet etterpå.)"),
        O(2, "Simile, metaphor or personification?\n\na) <The wheat whispered.> b) <Her voice was like warm milk.> c) <My brother is a volcano.> d) <The old truck coughed and refused to start.> e) <as quiet as snow>", "a) <personification> b) <simile> c) <metaphor> d) <personification> e) <simile>"),
        O(3, "What do these details hint at? Answer in English.\n\na) <she washed the same glass three times> b) <He took it with both hands, and he said thank you, like a guest.> c) <a kind of blue that I didn't know>", "For eksempel: a) <She is upset and isn't thinking about what she is doing. Perhaps she isn't telling the whole truth.> b) <The father behaves like a stranger in a place where he used to belong.> c) <The father has a life now that the boy doesn't know anything about.>"),
        O(4, "Write a PEE paragraph (point – evidence – explanation) about the boy: Is he angry with his father? Use at least one quotation.", "For eksempel: <I don't think the boy is angry, but he isn't ready to pretend that everything is all right. When his father says that he has painted a room for him, he answers, “I've got a room.” The sentence is short and a little hard. It tells his father that the old home still counts. At the same time he makes room for him on the ladder and lets him help, so the door isn't closed.>"),
        O(4, "Explain the last lines: <“It doesn't matter,” I said. “They're the same.”> Suggest two different meanings.", "For eksempel: <He may simply mean the numbers: a zero is a zero. But he may also mean that the two sides, home and visitors, or his two homes, are now worth the same to him. A third possibility is that nobody has won or lost any more, and they can start again.>"),
        W(5, "Write the story again from the father's point of view, but only the moment when he parks and chooses where to sit. 100–130 words. Don't use the words <sad, lonely, divorce> or <miss>.", "<There was a space under the tree. There always was. He switched off the engine and sat for a while with his hands on the wheel, although there was nowhere left to drive. The bench was full, or it wasn't. There was a gap beside Ray, about as wide as a man. He took off his cap. He put it on again. It was forty steps to the bench and thirty-five to the folding chairs, and he told himself that it was the sun: you see the board better from that side. A chair complained when he sat down. High up behind the left field, a small figure turned a number round and hung it on the nail, the loose one, exactly as he had shown him.>")
      ] },
      { navn: "Prairie Greyhounds", km: "KM13378 KM13377", inn: [
        "For litt over hundre år siden reiste en kvinne på kryss og tvers av Canada og leste dikt fra scenen, i fine teatre i byene og på små steder langt unna. Hun het **Emily Pauline Johnson**, var født i 1861 i Six Nations-området i Ontario og var datter av en høvding hos mohawkene og en engelsk mor. Hun skrev også under navnet **Tekahionwake**. Fra 1892 til 1909 dro hun på den ene turneen etter den andre. Ofte sto hun på scenen i klær fra morens og farens folk, ett sett før pausen og ett etter.\n\nEn <greyhound> er en mynde, en av de raskeste hundene som finnes. Diktet har to deler, for to tog går i hver sin retning. <C.P.R.> er <Canadian Pacific Railway>, selskapet som bygde den første banen tvers over landet.",
        Les("Prairie Greyhounds", "E. Pauline Johnson (Tekahionwake)", `**C.P.R. “No. 1,” Westbound**

        I swing to the sunset land—
        The world of prairie, the world of plain,
        The world of promise and hope and gain,
        The world of gold, and the world of grain,
        And the world of the willing hand.

        I carry the brave and bold—
        The one who works for the nation's bread,
        The one whose past is a thing that's dead,
        The one who battles and beats ahead,
        And the one who goes for gold.

        I swing to the “Land to Be,”
        I am the power that laid its floors,
        I am the guide to its western stores,
        I am the key to its golden doors,
        That open alone to me.

        **C.P.R. “No. 2,” Eastbound**

        I swing to the land of morn;
        The grey old east with its grey old seas,
        The land of leisure, the land of ease,
        The land of flowers and fruits and trees,
        And the place where we were born.

        Freighted with wealth I come;
        For he who many a moon has spent
        Far out west on adventure bent,
        With well-worn pick and a folded tent,
        Is bringing his bullion home.

        I never will be renowned,
        As my twin that swings to the western marts,
        For I am she of the humbler parts,
        But I am the joy of the waiting hearts;
        For I am the Homeward-bound.`, "westbound = på vei vestover; plain = slette; gain = vinning; grain = korn; willing = villig; bold = dristig; battle = kjempe; store = lager, rikdom; morn = morgen (dikterisk); leisure = fritid, ro; ease = behagelig liv; freighted = lastet; on adventure bent = ute etter eventyr; pick = hakke; bullion = gull i barrer; renowned = berømt; mart = marked; humble = beskjeden; homeward-bound = på vei hjem", { dikt: 1 }),
        "### Hør toget\n\nLes første strofe høyt. Tre linjer på rad begynner med <The world of …> og slutter med samme rim. Det dunker jevnt, som hjul over skinner. Så kommer den siste linjen, som er litt annerledes, og rimer på den aller første. Slik kan du skrive opp **rimmønsteret** (<rhyme scheme>):",
        { f: rim(), t: "a b b b a. Alle strofene i diktet er bygd slik." },
        "### Hvem snakker?\n\nToget selv. <**I** am the power, **I** am the guide, **I** am the key.> Det er personifikasjon fra første til siste linje. Og de to togene er ulike mennesker. Det ene er selvsikkert og går mot framtida: gull, korn og åpne dører. Det andre vet at det aldri blir berømt, <**she** of the humbler parts>, men det er det folk venter på.\n\nToget på vei vestover tar med dem som drømmer. Toget på vei østover tar med dem som kommer hjem.",
        "### Hva sier diktet ikke?\n\nVesten i den første delen er et land <to be>, som om det var tomt og ventet på toget. Det var det ikke. Det bodde folk der, og hadde gjort det i tusenvis av år. Johnson visste det bedre enn de fleste. I andre dikt lar hun urfolk fortelle selv, og da er tonen en annen. Kanskje lar hun toget skryte slik fordi det var slik togene ble snakket om? Diktet svarer ikke. Det er lov å spørre likevel.",
        Eks("Du skal skrive om stemningen i den siste strofen. Hvordan kommer du i gang?", ["Finn ett ord som skiller seg ut. For eksempel <never>: <I never will be renowned.>", "Finn vendepunktet. Det er <But>: <But I am the joy of the waiting hearts.>", "Si hva det gjør: <The train admits that it isn't important to history. Then it says who it is important to.>", "Avslutt med det du kan vise til: <The last word, “Homeward-bound”, has a capital letter, as if it were the train's real name.>"]),
        Regel("Les høyt først. Hør rytmen, og finn rimet.\n\nSpør: Hvem er jeg-et? Hva endrer seg underveis? Hva blir ikke sagt?\n\nAlltid et sitat, og alltid en forklaring.")
      ], oppg: [
        O(1, "Westbound (W) or eastbound (E)?\n\na) gold that somebody hopes to find b) gold that somebody has found c) fruit trees d) the future e) people who are waiting", "W: a, d. E: b, c, e."),
        O(2, "Find the rhyme scheme of the second stanza (<I carry the brave and bold …>). Which words rhyme?", "a b b b a: <bold – gold>, <bread – dead – ahead>."),
        O(3, "Explain in your own words, in English: <The one whose past is a thing that's dead>.", "For eksempel: <Somebody who has left their old life behind and wants to start again. Perhaps nobody out west knows what they did before.>"),
        O(4, "Compare the two trains. Use three quotations, and say which train you would rather take.", "For eksempel: <The westbound train is proud: it calls itself “the power” and “the key”, and it carries “the brave and bold”. The eastbound train is modest and knows it “never will be renowned”. But I would take the second one, because it is “the joy of the waiting hearts”. The first train takes people away from somebody. The second one brings them back.>"),
        W(5, "Give your own school bus, ferry or bicycle a voice. Write two stanzas with the pattern a b b b a: one on the way out and one on the way home.", "<I rattle along to school, / with yawning kids on every seat, / with muddy bags and frozen feet, / and someone always wants to eat, / and somebody breaks a rule. // I rattle back home at three. / They leave behind a glove, a hat, / a drawing of a purple cat, / but no one ever thinks of that, / and nobody waves to me.>")
      ] },
      { navn: "Articles and opinions", ferd: ["e9-sakprosa"], antall: [1, 1, 1, 1, 1], inn: [
        "En artikkel vil at du skal vite noe. Et debattinnlegg vil at du skal mene noe. Begge ligger i seteryggen, i det samme bladet, og noen ganger i den samme setningen.",
        Les("The school that came by train", "From the magazine in the dome car", `If you lived in the forests of Northern Ontario in the 1920s, you couldn't go to school. The school had to come to you.

        In 1926, two railway cars were turned into classrooms. A freight train pulled them out into the bush and left them on a siding. The car stood there for about a week, and children came from all directions: on foot, by dog team, on snowshoes and, in summer, by canoe. Their parents were trappers, railway workers and people whose families had always lived there. Some of the pupils spoke no English when they started. When the week was up, the teacher handed out homework, a train came by, and the school rolled on to the next place.

        In the evenings, the adults came. They learnt English, listened to the radio and watched films. For many families, the car was school, cinema and meeting place at the same time.

        The best-known teacher was Fred Sloman. He taught on the line between Capreol and Foleyet for almost forty years. The front half of the car was the classroom. In the back half lived Fred, his wife Cela and their five children. According to the museum that looks after the car today, he taught more than a thousand children to read.

        In the 1940s there were seven of these cars, with more than two hundred pupils. Then came the roads. The last school car closed in 1967. One of them has survived and is now a museum in the small town of Clinton, Ontario. It no longer goes anywhere, but the desks are still there.`, "turn into = gjøre om til; bush = skog, villmark; siding = sidespor; dog team = hundespann; snowshoe = truge; trapper = pelsjeger; pupil = elev; hand out = dele ut; adult = voksen; survive = overleve; desk = pult"),
        "### Hvordan en artikkel er bygd\n\nØverst står det viktigste. Lenger ned kommer detaljene. Slik kan leseren slutte når som helst og likevel ha fått med seg hovedsaken:",
        { f: pyramide(), t: "The inverted pyramid. En fortelling er bygd motsatt vei: Der kommer det beste til slutt." },
        "For å finne **hovedpoenget** (<the main point>) spør du: Hvilken ene setning ville forfatteren beholdt om resten ble borte? Her er det trolig den i det første avsnittet: <The school had to come to you.> Alt annet er svar på *hvordan*.",
        Les("Keep the wifi off this train", "Opinion, by Ged Whittaker", `Four days without the internet. When I tell people that, they look at me as if I'd said four days without air.

        But look around you. In the dining car, strangers are talking. A boy is reading a book. A woman from Australia is learning to play an old card game from a man who hasn't had anybody to play with since his wife died. None of this happens on trains with wifi. I know, because I take them, and all you see is the tops of people's heads.

        “It's 2027,” people say. “Everybody needs to be online.” Do they? For work, perhaps. In an emergency, certainly, and the crew have a radio for that. But for four days? What we really need is to remember what we did before.

        There is almost nowhere left where nobody can reach you. Let's keep one.`, "stranger = fremmed; emergency = nødsituasjon; certainly = helt sikkert; reach = nå"),
        Les("A reply", "By Tilly Nguyen", `Ged is a lovely man, and he's right about the card game. But he can only enjoy the silence because nobody is waiting to hear from him. A nurse on this train hasn't been able to call her daughter. I've got a job that starts on Friday, and I can't tell them that we're late. For some of us, quiet isn't a holiday. It's a worry.

        So here's my suggestion. Put wifi in one car. Then the people who need it can walk there, and Ged can stay where he is.`, "silence = stillhet; suggestion = forslag"),
        "### Fakta og meninger\n\n**Fakta** kan sjekkes: <The last school car closed in 1967.> En **mening** kan du være uenig i: <Let's keep one.> Mange setninger blander dem: <The film is 95 minutes long and far too slow.> Se etter ord som dømmer (<lovely, terrible, far too>), og ord som overdriver (<everybody, nowhere, always>). <None of this happens on trains with wifi> likner et faktum, men er en påstand Ged ikke kan bevise.",
        "### Gode og dårlige argumenter\n\n- **Et eksempel** gjør saken levende, men beviser ikke mye alene: <A boy is reading a book.>\n- **Et motargument** som du tar på alvor, gjør deg sterkere: <“Everybody needs to be online.” Do they?>\n- **Et angrep på personen** hører ikke hjemme noe sted: <He's old, so he doesn't understand.>\n\nTilly kunne ha skrevet det siste. I stedet begynner hun med å gi Ged rett i noe, og så finner hun det han har oversett. Til slutt foreslår hun en løsning.",
        Feil("<The article says that wifi is bad. It is a fact because it stands in the magazine.>", "<**In his opinion piece, Ged argues** that wifi stops people from talking to each other.>\n\nAt noe *står* et sted, gjør det ikke til et faktum. (Og på engelsk står ikke tekst: <It **says** in the magazine that …>)"),
        Regel("Spør: Vil teksten <inform, persuade, instruct> eller <entertain>?\n\nFakta kan sjekkes. Meninger kan du være uenig i.\n\nGode argumenter handler om saken, ikke personen.")
      ], oppg: [
        O(1, "Fact or opinion?\n\na) <Fred Sloman taught in Northern Ontario.> b) <The school cars were a brilliant idea.> c) <The last one closed in 1967.> d) <Trains without wifi are better.> e) <Seven cars had more than two hundred pupils.>", "Fakta: a, c, e. Meninger: b, d."),
        O(2, "Answer in whole sentences, in your own words.\n\na) How did the pupils get to the school car? b) What did they do when the car had gone? c) Why did the school cars disappear?", "For eksempel: a) <They walked, or they came by dog team, on snowshoes or by canoe.> b) <They did homework until the car came back.> c) <When roads were built, the children could get to ordinary schools.>"),
        O(3, "Find one example of each in Ged's text.\n\na) an exaggeration b) a counterargument c) a fact you could check d) an example", "For eksempel: a) <all you see is the tops of people's heads> b) <“It's 2027,” people say. “Everybody needs to be online.”> c) <the crew have a radio> d) <A woman from Australia is learning to play an old card game …>"),
        O(4, "Who has the better arguments, Ged or Tilly? Write 70–90 words. Quote both.", "For eksempel: <Ged's text is better written, but I think Tilly's arguments are stronger. Ged says that “strangers are talking”, and he may be right that it's because there is no internet. But he forgets that people are different. Tilly points out that “he can only enjoy the silence because nobody is waiting to hear from him”. That is an important difference. She doesn't only criticise him either. She suggests one car with wifi, which gives both of them what they want.>"),
        W(5, "Write your own opinion piece (120–150 words) about something your school should keep, or get rid of. Include a fact, an example, a counterargument and a last sentence that people will remember.", "<**Keep the bell.** Our school wants to get rid of the bell. Phones tell the time, they say, and the noise is stressful. I understand that. It sounds like a goose in a bucket. But think about what happens without it. Last week the bell was broken for three days. On Monday my class started four minutes late. On Wednesday it was nine. Nobody had decided to be lazy. We were just waiting for the others to go first. A phone tells *me* the time. A bell tells *us*. It is the only thing in the building that says exactly the same thing to the head teacher and to the smallest pupil in year eight, at the same moment, without asking who they are. If the noise is the problem, change the noise. But don't take away the only voice that everybody listens to.>")
      ] },
      { navn: "Sources you can trust", ferd: ["e9-kilder"], antall: [0, 1, 1, 1, 1], inn: [
        "Hvordan finner du ut om en historie er sann, når bildet er ekte? Onsdag morgen satt Table Four med fire kopper kaffe, et sugerør og en serviett som Ged hadde delt i fire.",
        { f: ark("Four questions", [["Who?", "An account called *RealNorthNews*. No name, no address. It was made three weeks ago."], ["Why?", "“SHARE!!!” Four times. And a shop that sells caps."], ["When?", "Posted at 02:05. The train had already left by then, only 66 minutes late."], ["Where else?", "Nowhere. No newspaper has it. But the picture is older than the story."]], { min: 6.4 }), t: "Geds serviett. Den siste linjen avgjorde saken." },
        "Falske nettsteder kan se svært proffe ut. Derfor nytter det lite å stirre på siden og kjenne etter om den *virker* ekte. De som sjekker fakta for å leve, gjør noe annet: De **forlater** siden. De åpner nye faner og ser hva *andre* sier om den. Det heter <**lateral reading**>, å lese sidelengs.",
        "Med bilder kan du gjøre det samme. Et <**reverse image search**> finner andre steder der bildet er brukt. Thandi fant det på fire minutter, med to streker på telefonen:",
        { f: bilde(), t: "Same picture, fifty-three minutes apart. Se på kanten av bildet til høyre. Hvem eier hendene?" },
        "Mannen med nettbrettet het Dale. Han hadde ikke løyet om noe. Noen andre hadde tatt bildet hans, klippet bort Arvid og skrevet en ny historie under. Det er dette som gjør slike bilder så virkningsfulle: Ingenting i dem er falskt. Det er bare noe som mangler.",
        "### Hvorfor sprer løgner seg?\n\nI 2018 kom en stor undersøkelse i tidsskriftet <Science>. Tre forskere ved universitetet MIT hadde sett på rundt 126 000 historier som ble delt på Twitter mellom 2006 og 2017. De falske hadde 70 prosent større sjanse for å bli delt videre enn de sanne. Roboter var ikke forklaringen. Det var mennesker som trykket. Falske nyheter er ofte nyere og mer overraskende enn virkeligheten, som stort sett likner på i går.",
        { f: grafer(), t: "Same numbers, two graphs: 71, 72, 73 and 74 per cent. Se alltid på aksen." },
        "### Vis hvor du har det fra\n\nNår du skriver, er du kilden for noen andre. Da må de kunne sjekke deg. Du kan nevne kilden **i setningen**: <**According to** the magazine *Science*, … The authors **claim** that …> Eller i **parentes** etterpå: <(Vosoughi et al., 2018)>. <Et al.> betyr «og andre». Til slutt lager du en liste:",
        { f: ark("Sources", ["Municipality of Central Huron. (n.d.). *CNR School on Wheels Museum.* centralhuron.ca. Read 23 December 2026.", "Vosoughi, S., Roy, D. & Aral, S. (2018). The spread of true and false news online. *Science*, 359, 1146–1151."], { min: 5 }), t: "Hvem, når, hva og hvor. <N.d.> betyr <no date>: Nettsiden oppgir ikke noe år, og da skriver du når du leste den." },
        "### Sitat eller egne ord?\n\nI et **sitat** (<quotation>) er hvert ord det samme som i kilden, og det står i anførselstegn. Skriver du med **egne ord** (<paraphrase> /PÆRR-ø-freiz/), må du gjøre mer enn å bytte ut et par ord. Les, legg vekk teksten, og fortell det til noen:",
        { f: merket("Original: “When the week was up, the teacher handed out homework, a train came by, and the school rolled on to the next place.”", [["When the week was over, the teacher gave out homework, a train came past, and the school rolled on to the next stop.", "Avskrift. Fire ord er byttet, men setningen er den samme. Dette er **plagiat**, også om du nevner kilden."], ["The pupils got enough homework to last until the next visit, because the classroom itself was pulled away by train after about a week.", "Egne ord. Samme innhold, ny setning, ny rekkefølge. Kilden må fortsatt nevnes."], ["According to the article, the school simply “rolled on to the next place” when the week was up.", "Et kort sitat, bare det som er sagt spesielt godt. Resten er egne ord."]]) },
        "### Hva med KI?\n\nEn samtalerobot kan forklare et vanskelig avsnitt eller foreslå søkeord. Men den er ingen kilde. Den setter sammen ord som pleier å stå ved siden av hverandre, og kan finne på både årstall og boktitler som høres helt riktige ut. Spør du etter tre bøker om skolevognene, får du kanskje to som finnes. Sjekk alltid et annet sted, og si fra om du har brukt den.",
        Feil("<Source: Google. Source: the internet. As it says on Wikipedia, so is it true.>", "<Source: *CNR School on Wheels Museum*, Municipality of Central Huron, centralhuron.ca.>\n\nGoogle er et sted å lete, ikke en kilde. Wikipedia er et godt sted å *begynne*: Se nederst i artikkelen, og bruk kildene der."),
        Regel("<Who? Why? When? Where else?>\n\nForlat siden og se hva andre sier.\n\nSamme ord = anførselstegn. Egne ord = ny setning. Kilde begge steder.")
      ], oppg: [
        O(1, "Trust it or check it? Which are warning signs?\n\na) There is no name. b) The text is full of capital letters. c) It says when it was written. d) It gives its sources. e) “They don't want you to know this.”", "Varseltegn: a, b, e. Gode tegn: c, d."),
        O(1, "Which is a quotation and which is a paraphrase?\n\na) <Ged thinks that people talk more when they aren't online.> b) <“In the dining car, strangers are talking,” Ged writes.>", "a) <paraphrase> b) <quotation>"),
        O(2, "Look at the two pictures. Answer in English.\n\na) What has been cut away? b) What do you believe is happening in the picture on the right? c) Which small detail gives it away?", "a) <Arvid, who is dancing with Comfort.> b) <It looks as if two women are having an argument.> c) <The two old hands at the edge of the picture. Somebody is holding her hands.>"),
        O(3, "Write with your own words: <The last school car closed in 1967. One of them has survived and is now a museum in the small town of Clinton, Ontario.>", "For eksempel: <You can still visit one of the school cars in Clinton, Ontario, although the last of them stopped teaching in 1967.>"),
        O(4, "Two texts say different things about the same teacher. One says that Fred Sloman taught until 1962, the other until 1965. Both are from museums. What do you do, and how can you write about it honestly?", "For eksempel: <I would look for a third source, and check whether the two museums mean the same thing: he may have left the car in one year and retired in another. If I can't find out, I say so: “Sloman taught for almost forty years. Sources disagree about whether he stopped in 1962 or 1965.”> Slik er det faktisk med Sloman."),
        W(5, "Find a claim that you have seen shared online. Check it by leaving the page. Write 100–120 words: what the claim was, how you checked it, what you found, and how sure you are. Name at least two sources.", "<The claim was that goldfish only remember things for three seconds. I found it on a page with fun facts, but there was no source. I left the page and searched for “goldfish memory study”. First I found an article from a university, which described an experiment where fish learnt to come to a sound and still remembered it months later. Then I found the same thing in an encyclopedia. Both gave names and dates. None of the pages with the three seconds said where the number came from. I am quite sure that the claim is false. What I still don't know is who started it. A goldfish, perhaps, who had something to hide.>")
      ] },
      { navn: "On board: Eleven", inn: [
        Del("Nine words", "Wednesday 30 June, 07:10. West of Hinton, Alberta", 170, `“Comfort,” said Sondre.

        She was putting jam on her bread. She turned her good ear towards him.

        “It's about you,” he said. “It isn't true. I'm sorry.”

        His grandfather counted them afterwards. Nine. They were small, but they were his own, and he had said them in the right order. He gave her the phone.

        Comfort read slowly. She put down the knife. Nobody at Table Four chewed. When she had finished, she looked for a long time at the woman in the picture, as if she were a patient.

        “My mouth is very big,” she said at last.

        “You were laughing,” said Thandi. She was so angry that she was whispering. “Right. *Who* wrote this? *Why*? Ged, give me your napkin.”

        It took them four minutes to find the first picture and one minute to find the man who had taken it. Tilly fetched him from Car 11. When Dale saw what had happened to his photo, his face turned the same colour as the tablecloth. He hadn't written a word of it. He had written *66! What a night!* and gone to bed.

        “You can still see his hands,” said Comfort. She pointed at the edge of the picture. There they were, Arvid's, two old hands holding hers.

        Arvid looked at them. “They have cut me out,” he said. “After such a good dance.”

        Dale posted the whole picture, and Thandi wrote the text. *This is what really happened: we were happy.* They reported the other one, and a machine thanked them for their help.

        Then the mountains came. Nobody had thought about them all morning. They simply stood there on both sides, with snow on, as if they had been waiting to be noticed. The train crept into Jasper two hundred minutes late, and all the way down the platform people were looking at their phones, and some of them looked up at the windows, and then down again, and then up.

        Comfort put on her yellow scarf. She tied it slowly, in front of the mirror, and then she went out and walked up and down the platform with her back straight. Sondre went with her. He didn't say anything, and it wasn't because he couldn't.

        When they left, an hour and a quarter later, Thandi had the numbers. The false story had been shared four thousand times. The correction had been shared eleven times.

        “And nine of those are on this train,” said Tilly.

        “Four thousand people,” said Comfort. “They think they know me, and they don't even know my name.” She sat down and folded her hands. “Tomorrow at half past ten, a judge is going to say it out loud. That will do.”

        Loretta wiped the board. They had won back more than a hundred minutes in Jasper. It wasn't quite enough.

        95.`, "jam = syltetøy; chew = tygge; patient = pasient; whisper = hviske; tablecloth = duk; report = melde fra om; creep (crept) = krype, snegle seg; mirror = speil; correction = rettelse; judge = dommer; that will do = det holder"),
        { f: spredning(), t: "How far a lie gets before breakfast." },
        { f: serviett(12), t: "Arvid's napkin when they left Jasper. Five minutes above the line." },
        Spm(["Why are Sondre's nine words more important for him than the voice message was on Tuesday?", "<On Tuesday he only repeated what Efua had said. This time the words were his own, and what he had to say was difficult.>"], ["What does Comfort do on the platform in Jasper, and what does it show?", "<She puts on the yellow scarf that everybody has seen in the picture and walks with a straight back. She doesn't hide. She shows that she has nothing to be ashamed of.>"], ["“He didn't say anything, and it wasn't because he couldn't.” What is the difference?", "<Before, he was silent because the words got stuck. Now he is silent because he chooses to be. He understands that she needs company, not words.>"]),
        To("**Before you share.** Work in pairs. Agree on three questions that everybody should ask before they share a picture of a person they don't know. Then discuss: Who is responsible for what happened to Comfort: the person who wrote the text, the people who shared it, the website, or all of them?"),
        "Er det du selv som er blitt hengt ut på nettet, eller en du kjenner, så ta skjermbilder, meld fra til nettstedet og si det til en voksen. Du har ikke gjort noe galt. På <slettmeg.no> får du gratis hjelp til å få bort bilder og tekst.",
        "### Test deg selv\n\nFire korte tekster og en lang tanke. Spør hver gang: Hva er dette for en tekst, og hva vil den?"
      ], oppg: [
        O(1, "What kind of text is it: <news story, poem, opinion piece, instructions> or <short story>?\n\na) <Turn left at the bridge. Do not cross the line.> b) <It's time to close the city centre to cars.> c) <Two people were rescued from a lift on Friday.> d) <The key was still warm. Nora put it in her pocket and said nothing.>", "a) <instructions> b) <opinion piece> c) <news story> d) <short story>"),
        O(2, "Match the term with the example: <metaphor, simile, personification, quotation, paraphrase>.\n\na) <The mountains had been waiting to be noticed.> b) <“My mouth is very big,” she said.> c) <The news was a wildfire.> d) <His face was as white as the tablecloth.> e) <Comfort said that her mouth looked big.>", "a) <personification> b) <quotation> c) <metaphor> d) <simile> e) <paraphrase>"),
        O(3, "A classmate writes this in an essay. Find three things that must be improved.\n\n<According to the internet, 70 % of all news are false. This is a fact because MIT has written it.>", "1) <The internet> er ingen kilde. Det må stå hvem som har skrevet det, og når. 2) Tallet er feil gjengitt: Undersøkelsen sa at falske historier hadde 70 prosent større sjanse for å bli delt, ikke at 70 prosent var falske. 3) <News **is**>. (Også: At MIT har skrevet noe, er ikke det samme som at det er et faktum, men det er en god grunn til å tro på det.)"),
        O(4, "Read this very short story. What has happened? Write a PEE paragraph.\n\n<She laid two plates on the table, as she always did. Then she put one of them back.>", "For eksempel: <I think that somebody she lived with has died or left her. The words “as she always did” show that she is used to eating with another person, and that her hands remember it. Then she puts one plate back, so she has to be reminded that she is alone. The writer never says that she is sad, but we see it in what she does with the plate.>"),
        W(5, "Write two short texts about the same event from your own life: a neutral news item (50 words) and an opinion piece or a poem (60–80 words). Then write one sentence in English about what each of them left out.", "<**News:** A bicycle was found in the river near Mill Bridge on Tuesday afternoon. It was pulled out by two boys aged fourteen. The owner has not been found. According to a neighbour, the bicycle may have been in the water since last autumn. **Poem:** We thought it was a branch, a hand, / and then it was a wheel, / and someone must have lost it here / and wondered how to feel. / We pulled it up, all green and brown. / It dripped upon the stones. / We cleaned the bell. It still could sing. / We left it there, alone. **What they left out:** The news item doesn't say how we felt, and the poem doesn't say when or where it happened.>")
      ] }
    ],
    sam: [
      "**Fiksjon:** Forfatteren viser, du legger sammen. Se etter symboler og detaljer som går igjen.",
      "**Språklige bilder:** <simile> (med <like/as>), <metaphor>, <personification>.",
      "**Dikt:** Les høyt. Finn rimmønsteret, jeg-et og vendepunktet.",
      "**Svar om tekster:** <point – evidence – explanation>.",
      "**Sakprosa:** Fakta kan sjekkes, meninger kan diskuteres. Hovedpoenget står ofte øverst.",
      "**Kilder:** <Who? Why? When? Where else?> Forlat siden. Et ekte bilde kan stå til en falsk historie.",
      "**Sitat** i anførselstegn. **Egne ord** er en ny setning. Kilde begge steder."
    ], samf: hoyt(["Tell somebody what “Home and Visitors” is about in three sentences.", "What is the difference between a simile and a metaphor?", "Say one fact and one opinion about your school.", "Which four questions do you ask about a source?", "Explain why a real picture can tell a lie.", "Quote something a friend said today. Then paraphrase it."]) }
  ]);
}];
