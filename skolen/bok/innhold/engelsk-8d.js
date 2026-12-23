/* Engelsk 8, kapittel 3: Getting It Right. Artikler, adjektiv og adverb, ordstilling, ord som blandes, og tegnsetting. */
BOKER["engelsk-8"].mer = [...(BOKER["engelsk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, LYSGRAA, KREM, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, p, s, c, el, r, g, tx, linjer, fig, pil, rute, logg, hoyt, setning, HODE, Les, Spor, Spm, O, W, Par, Bygg, Sorter, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-8"].verktoy();
  /* ---------- Figurer ---------- */
  const kraake = (x, y, k, f = "#1b2030") => g(x, y, k, p("M-26 4Q-16 -20 6 -18Q12 -30 24 -26L38 -20L25 -16Q22 6 -2 10L-34 20Z", f) + s("M-2 10V24M8 8V23", f, 3) + c(24, -21, 2, HVIT));
  // Taket: kveld, skyer langt ute, tog, vanntanker og en gutt sett bakfra
  const taket = () => fig(900, 430, r(0, 0, 900, 430, "#e9b27c") + r(0, 0, 900, 120, "#d99a78") + el(720, 96, 150, 34, "#8d7a86") + el(820, 70, 170, 44, "#7a6b7c") + el(610, 120, 120, 18, "#a88987") + c(150, 178, 42, "#f7dfa6")
    + [[0, 250, 130], [120, 220, 90], [205, 262, 120], [320, 232, 84], [400, 270, 130], [525, 240, 100], [620, 262, 90], [705, 226, 110], [810, 256, 100]].map(([x, y, b], i) => r(x, y, b, 200, i % 2 ? "#8a5a50" : "#9c6a58") + Array.from({ length: 6 }, (_, j) => r(x + 14 + (j % 3) * (b - 28) / 3, y + 20 + Math.floor(j / 3) * 34, 14, 18, (i * 3 + j) % 4 ? "#6d463f" : "#f3cf86")).join("")).join("")
    + g(560, 330, 1, r(-60, 0, 420, 34, "#7b3b31", 6) + Array.from({ length: 12 }, (_, i) => r(-48 + i * 34, 7, 22, 13, "#f3dfb4", 2)).join("")) + s("M480 368H900", "#4a3a3c", 4)
    + r(0, 366, 900, 64, "#4a3a3c") + g(180, 366, 1, r(-44, -66, 88, 58, "#2c3040", 6) + s("M-34 -8V6M34 -8V6", "#2c3040", 6)) + s("M306 366V270M280 286H332M288 302H324", "#2c2a33", 4)
    + g(420, 366, 1, p("M-30 0V-52Q-30 -76 0 -76Q30 -76 30 -52V0Z", "#e8e1d2") + c(0, -96, 21, "#8a5a3c") + p("M-22 -98Q-22 -122 0 -121Q22 -122 22 -98Q12 -108 0 -106Q-12 -108 -22 -98Z", "#1b1a22")) + g(500, 366, 1, r(-34, -40, 68, 40, "#3c4a63", 5) + c(-14, -18, 11, LYSGRAA) + c(16, -18, 11, LYSGRAA) + s("M20 -40L44 -78", "#cdd3db", 3))
    + kraake(250, 344, .9) + kraake(700, 344, .8) + kraake(110, 80, .6) + kraake(330, 60, .5), "Hustak i kveldssol. En gutt sitter ved en kassettspiller. Kråker, antenner, en vanntank og et tog. Langt ute samler mørke skyer seg.", 760);
  // Velg artikkel: tre spørsmål
  const artikkel = () => { const b = (x, y, w, t, f, u) => r(x, y, w, 62, f, 8) + tx(x + w / 2, y + 39, t, { s: 24, f: u || HVIT }); return fig(900, 350, r(0, 0, 900, 350, "#f6f7f9")
    + b(20, 20, 380, "Can you count it?", MORK) + pil(400, 51, 520, 51, GRAA) + tx(460, 40, "no", { s: 20, f: GRAA }) + b(530, 20, 350, "– (nothing): music, love", LYSGRAA, MORK) + pil(210, 82, 210, 124, GRAA) + tx(240, 110, "yes", { s: 20, f: GRAA })
    + b(20, 130, 380, "Do we know which one?", MORK) + pil(400, 161, 520, 161, GRAA) + tx(460, 150, "yes", { s: 20, f: GRAA }) + b(530, 130, 350, "the: the tape on the table", FAG) + pil(210, 192, 210, 234, GRAA) + tx(240, 220, "no", { s: 20, f: GRAA })
    + b(20, 240, 380, "One, or many in general?", MORK) + pil(400, 262, 520, 246, GRAA) + pil(400, 282, 520, 306, GRAA) + tx(460, 240, "one", { s: 20, f: GRAA }) + tx(456, 322, "many", { s: 20, f: GRAA }) + r(530, 214, 350, 58, TEAL, 8) + tx(705, 251, "a / an: a tape, an hour", { s: 24, f: HVIT }) + r(530, 282, 350, 58, LYSGRAA, 8) + tx(705, 319, "– (nothing): tapes, dogs", { s: 24 }), "Flytskjema. Can you count it? No: ingen artikkel, music, love. Yes: Do we know which one? Yes: the. No: One gir a eller an, many in general gir ingen artikkel."); };
  const orebilde = () => { const kol = [["brown", "£4", 5, 2, "#7a5136"], ["orange", "£1", 1, 4, "#d97b2b"], ["white", "£2", 3, 4, "#e9e6de"]]; return fig(900, 300, r(0, 0, 900, 300, "#f6f7f9") + kol.map(([n, pr, lyd, god, f], i) => { const x = 150 + i * 300; return g(x, 90, 1, s("M-46 10Q-46 -56 0 -56Q46 -56 46 10", i === 2 ? "#b9b4a8" : f, 9) + r(-62, 0, 30, 50, f, 9, "#1d2433", 2) + r(32, 0, 30, 50, f, 9, "#1d2433", 2)) + tx(x, 176, `${n}, ${pr}`, { s: 24, v: 800 }) + [["sound", lyd], ["comfort", god]].map(([t, v], j) => tx(x - 30, 216 + j * 40, t, { s: 20, a: "end" }) + [0, 1, 2, 3, 4].map(k => c(x - 4 + k * 26, 209 + j * 40, 10, k < v ? FAG : LYSGRAA)).join("")).join(""); }).join(""), "Tre hodetelefoner. Brown, 4 pund: sound 5, comfort 2. Orange, 1 pund: sound 1, comfort 4. White, 2 pund: sound 3, comfort 4."); };
  const v2 = () => setning([[["I Norge", LYSGRAA, "tid/sted"], ["går", RUST, "verb"], ["vi", BLAA, "subjekt"], ["ut i regnet.", HVIT, ""]], [["In Norway", LYSGRAA, "tid/sted"], ["we", BLAA, "subjekt"], ["go", RUST, "verb"], ["out in the rain.", HVIT, ""]]], { alt: "I Norge går vi ut i regnet: verbet på plass to. In Norway we go out in the rain: subjektet foran verbet." });
  const treTheir = () => fig(900, 270, r(0, 0, 900, 270, "#f6f7f9") + [["there", "der", BLAA], ["their", "deres", GRONN], ["they're", "de er", RUST]].map(([t, n, f], i) => { const x = 150 + i * 300; return r(x - 135, 16, 270, 238, HVIT, 8, f, 3) + tx(x, 206, t, { s: 34, f, v: 800 }) + tx(x, 236, n, { s: 21, f: GRAA }); }).join("")
    + pil(70, 100, 180, 100, BLAA, 10) + p("M196 150V108L226 84L256 108V150Z", BLAA)
    + g(450, 100, 1, r(-52, -30, 104, 76, GRONN, 6) + s("M-22 -30V-48H22V-30", GRONN, 8) + r(-10, 2, 20, 14, HVIT, 3)) + g(350, 104, .6, c(0, -20, 18, MORK) + p("M-26 40Q-24 4 0 4Q24 4 26 40Z", MORK)) + g(550, 104, .6, c(0, -20, 18, MORK) + p("M-26 40Q-24 4 0 4Q24 4 26 40Z", MORK))
    + [690, 750, 810].map((x, i) => g(x, 100, 1, c(0, -20, 22, [RUST, SENNEP, TEAL][i]) + s("M-9 -16Q0 -6 9 -16", HVIT, 4) + c(-7, -26, 2.6, HVIT) + c(7, -26, 2.6, HVIT) + p("M-26 46Q-24 6 0 6Q24 6 26 46Z", [RUST, SENNEP, TEAL][i]))).join(""), "There: en pil mot et hus. Their: en koffert mellom to personer. They're: tre glade personer.");
  const gran = () => { const dame = (x, y) => g(x, y, 1, c(0, -40, 26, "#e7bfa2") + p("M-30 -44Q-32 -74 0 -74Q32 -74 30 -44Q16 -58 0 -58Q-16 -58 -30 -44Z", "#d8d8dc") + c(-9, -40, 6, "none", MORK, 2) + c(9, -40, 6, "none", MORK, 2) + p("M-40 40Q-38 -12 0 -12Q38 -12 40 40Z", LILLA)); return fig(900, 330, r(0, 0, 444, 330, "#eef4f2") + r(456, 0, 444, 330, "#fbeeea") + tx(222, 44, "Let's eat, Gran!", { s: 30, f: GRONN, v: 800 }) + tx(678, 44, "Let's eat Gran!", { s: 30, f: RUST, v: 800 })
    + dame(222, 190) + r(60, 230, 324, 14, "#8a6748", 3) + el(222, 222, 60, 10, HVIT, GRAA, 2) + p("M182 220Q222 186 262 220Z", SENNEP) + s("M150 206V226M294 206V226", GRAA, 5) + tx(222, 296, "Dinner is ready.", { s: 22 })
    + dame(678, 172) + r(516, 230, 324, 14, "#8a6748", 3) + el(678, 222, 100, 12, HVIT, GRAA, 2) + s("M548 160V226M540 160V182M556 160V182", GRAA, 5) + p("M800 160Q814 170 806 200L800 226Z", GRAA) + tx(678, 296, "Gran is dinner.", { s: 22 }), "To bilder. Let's eat, Gran: bestemor sitter ved bordet med mat. Let's eat Gran: bestemor sitter på tallerkenen mellom kniv og gaffel."); };
  const skilt = () => { const l = [["DOG'S WELCOME", TEAL], ["TEA'S AND CAKE'S", LILLA], ["SLOW CHILDREN", RUST], ["WE BUY OLD LADIES CLOTHES", BLAA]]; return fig(900, 300, r(0, 0, 900, 300, "#e3dccd") + l.map(([t, f], i) => { const x = 20 + (i % 2) * 440, y = 22 + Math.floor(i / 2) * 134; return r(x, y, 420, 114, HVIT, 6, f, 5) + c(x + 18, y + 18, 5, GRAA) + c(x + 402, y + 18, 5, GRAA) + tx(x + 210, y + 68, t, { s: t.length > 20 ? 25 : 32, f, v: 800 }); }).join(""), "Fire skilt: DOG'S WELCOME, TEA'S AND CAKE'S, SLOW CHILDREN, WE BUY OLD LADIES CLOTHES."); };
  // Lokket på en matboks med malt kode
  const lokk = () => fig(640, 300, r(0, 0, 640, 300, "#efe6d6") + g(200, 60, 1, [0, 1, 2].map(i => r(-92, 40 + i * 52, 184, 48, ["#cfd4da", "#bfc5cc", "#cfd4da"][i], 8, "#8b93a0", 2.4)).join("") + el(0, 40, 92, 22, "#dfe3e8", "#8b93a0", 2.4) + s("M-92 60Q-112 60 -112 -8Q-112 -30 0 -30Q112 -30 112 -8Q112 60 92 60", "#8b93a0", 6)) + g(476, 150, 1, c(0, 0, 118, "#dfe3e8", "#8b93a0", 3) + tx(0, -52, "K", { s: 50, f: "#c0392b", v: 800 }) + tx(0, 24, "10", { s: 74, f: "#c0392b", v: 800 }) + tx(-44, 74, "7", { s: 40, f: GRONN, v: 800 }) + tx(40, 74, "12", { s: 40, f: BLAA, v: 800 })), "En matboks i tre etasjer, og lokket sett ovenfra med malte bokstaver og tall i rødt, grønt og blått.", 520);
  return ut([{ navn: "Getting It Right", f: taket(),
    laer: ["Velge mellom <a, an, the> og ingenting", "Beskrive og sammenligne: <quick, quickly, quicker>", "Få ordene i riktig rekkefølge, også i spørsmål", "Skille ord som høres like ut, som <their> og <there>", "Bruke komma, apostrof og anførselstegn riktig"],
    inn: [
      "Den tredje stemmen snakker fire språk før frokost, og det merkes: Hver setning sitter. Dette kapitlet handler om å få det riktig. Ikke fordi feil er flaut, men fordi små ord og små tegn kan snu meningen på hodet.",
      Spor(3, `Good evening, tape. You have come by air, in the bag of a nurse, between two pairs of shoes. You smell of hospital.

      I'm sitting on the roof, because it's cooler up here. What can I hear? Crows. A pressure cooker. A radio, and under the radio another radio. And every few minutes a train, with people hanging out of the doors like washing.

      It hasn't rained since October. The whole city is waiting. The shops have put umbrellas in the windows, and my father looks at the sky as if it owes him money. In about two weeks the rain will come in from the sea, and everybody will run out and stand in it with all their clothes on. I'm not joking.

      Before breakfast I speak four languages: one with my mother, one with the neighbours, one with the radio and one with my school books. This is the school-book one. It gets the homework. The others get the jokes.

      My father works on the other side of the city, and so does his lunch. My mother cooks it at home. At ten a man in a white cap comes to fetch it, and at one o'clock it's on my father's desk, still warm. There's a code in paint on the lid. His lunch has only got lost once. That was in 1979, and he still talks about it.

      My word is *prepone*. If you can postpone a meeting until Friday, you can prepone it to Tuesday. My teacher says that it isn't in the dictionary. I say that the dictionary should hurry up.

      I'm giving you to my uncle. He has a motel in America, miles from anything. He says that the neighbours are bears.`, "roof = tak; cool = kjølig; crow = kråke; pressure cooker = trykkoker; washing = klesvask; owe = skylde; neighbour = nabo; fetch = hente; lid = lokk; postpone = utsette; prepone = framskynde (indisk engelsk); bear = bjørn"),
      Spm("Let etter spor.", ["What is the whole city waiting for? How do you know what time of year it is there?", "<It's waiting for the big rain, the monsoon. It hasn't rained since October, and the rain will come in about two weeks. Further on in this chapter you can find out when that is.>"], ["“This is the school-book one.” Which language does he mean? What does he use the others for?", "<English. He uses the others at home, with the neighbours and with the radio, and for jokes.>"], ["<Post-> betyr «etter», og <pre-> betyr «før». Hvorfor er <prepone> et godt laget ord?", "Fordi det følger samme mønster som <postpone>. Man bytter bare forstavelsen, og alle som kan <postpone>, forstår det."])
    ],
    del: [
      { navn: "A, an, the or nothing", ferd: ["e8-artikler"], antall: [1, 1, 1, 1, 0], inn: [
        "Norsk henger «den bestemte» bak på ordet: tape*n*, bord*et*. Engelsk setter et eget ord foran, eller lar være. Det er de tre minste ordene i språket, og de er i nesten hver setning.",
        Les("In the pockets", "By Ailsa. From the wall in the back room", `Before we sell a coat, we check the pockets. Here is what we have found since New Year.

        A bus ticket from 1994. An unopened letter. An hourglass as small as a thumb. A shopping list with three things on it: eggs, candles, courage. The eggs are crossed out. The courage isn't.

        We posted the letter. We put the hourglass in the window. I kept the list.

        Moira has a rule: A thing belongs to the person who lost it, even if the person doesn't know it yet. So there's a drawer under the counter, and in the drawer there's a box, and on the box it says WAITING.

        People are forgetful. Coats are patient.`, "pocket = lomme; coat = frakk, kåpe; hourglass = timeglass; candle = stearinlys; courage = mot; cross out = stryke ut; rule = regel; drawer = skuff; forgetful = glemsk"),
        "### Først a, så the\n\nSe på brevet i teksten. Første gang heter det <**an** unopened letter>, for leseren har ikke hørt om det før. Neste gang heter det <**the** letter>, for nå vet vi hvilket. Slik er det på norsk også: *et* brev, brev*et*.\n\n<**The**> bruker du når det bare finnes én, eller når alle skjønner hvilken: <the sun, the kitchen, the best day of my life>.",
        "### A eller an? Hør etter\n\nDu velger <an> når neste ord **begynner med vokallyd**. Lyden bestemmer, ikke bokstaven:\n\n- <**an** hour> /AU-ør/: h-en er stum.\n- <**a** university> /ju-ni-VØ-siti/: Ordet begynner med j-lyd.\n- <**an** MP3 file> /em/: M uttales med e først.\n- <**a** one-way street> /wann/: O-en uttales med w.",
        { f: artikkel(), t: "Tre spørsmål, og du har svaret nesten hver gang." },
        "### Når det ikke skal stå noe\n\nSnakker du om noe **generelt**, bruker engelsk ingen artikkel. Her går norsk og engelsk hver sin vei.",
        { tab: [["Norsk", "Engelsk"], ["Livet er kort.", "<Life is short.>"], ["Naturen er vakker.", "<Nature is beautiful.>"], ["Hun går på skolen.", "<She goes to school.>"], ["Han ligger på sykehus.", "<He's in hospital.> (USA: <in the hospital>)"], ["Hun er sykepleier.", "<She's **a** nurse.>"], ["to ganger i uka", "<twice **a** week>"], ["Han har feber.", "<He has **a** temperature.>"]], t: "De tre siste er omvendt: Der har engelsk <a>, og norsk har noe annet eller ingenting." },
        "<Go to school> uten <the> betyr å gå dit for å lære. <I went to **the** school to pick up my jacket> handler bare om bygningen. Det samme gjelder <bed, prison> og <church>.",
        Feil("<The life is hard. My sister is teacher. I waited a hour in a old car. The dogs are loyal animals.>", "<**Life** is hard. My sister is **a** teacher. I waited **an** hour in **an** old car. **Dogs** are loyal animals.>\n\n<The dogs> ville betydd noen bestemte hunder, for eksempel naboens."),
        Regel("Ny for leseren: <**a** letter>. Kjent: <**the** letter>. Generelt: <**letters**, **life**, **music**>.\n\nVokal*lyd* gir <an>: <an hour, a uniform>.\n\nYrker har <a>: <She's **a** nurse.>")
      ], oppg: [
        O(1, "<A> or <an>?\n\na) ____ apple b) ____ uniform c) ____ honest man d) ____ European city e) ____ old coat f) ____ hospital", "a) <an> b) <a> c) <an> d) <a> e) <an> f) <a>"),
        O(2, "Fill in <a, an, the> or – (nothing).\n\nI found ____ key and ____ umbrella on the bus. ____ umbrella was broken, but ____ key looked new. I gave them to ____ driver. ____ people lose strange things.", "<a, an, The, the, the, – (People)>"),
        O(3, "Oversett til engelsk.\n\na) Tiden går fort. b) Moren hans er lege. c) Jeg liker musikk, men ikke musikken din. d) Vi trener tre ganger i uka. e) Hun er i senga.", "a) <Time flies.> (eller <Time goes fast.>) b) <His mother is a doctor.> c) <I like music, but not your music.> d) <We train three times a week.> (eller <work out, practise>) e) <She's in bed.>"),
        O(4, "Explain the difference.\n\na) <He's in prison.> / <He's in the prison.> b) <I love dogs.> / <I love the dogs.>", "a) Den første er fange. Den andre er bare inne i bygningen, for eksempel på jobb. b) Den første liker hunder generelt. Den andre liker noen bestemte hunder som vi vet om."),
        O(4, "At the start of “In the pockets”, Ailsa writes <an unopened letter, an hourglass> and <a shopping list>. Later she writes <the letter, the hourglass> and <the list>. Why does she change? Write four sentences of your own that do the same.", "Fordi tingene er nye første gang og kjente etterpå. For eksempel: <There was a glove and a map on the floor. The glove was wet. Somebody had drawn a cross on the map. I put the map in my pocket.>"),
        W(5, "Choose a coat. Write what is in its pockets (60–90 words) so that the reader understands who owns it, without telling them. Use <a> the first time and <the> the second time you mention a thing.", "<In the left pocket there's a dog biscuit and a lead without a dog. In the right pocket there's a photo and half a sandwich. The photo is of a very old dog on a beach. The sandwich is fresh. Somebody still goes for the same walk every morning, with the lead in one hand and food for two.>")
      ] },
      { navn: "Good, better, well", ferd: ["e8-adjektiv"], antall: [1, 1, 1, 1, 0], inn: [
        "En anmeldelse skal beskrive og sammenligne, og den skal hjelpe noen å velge. Da må du ha ordene som gjør det. Zain har testet hodetelefonene i butikken.",
        Les("Three pairs of ears", "A review by Zain", `I tested three pairs of old headphones for a week. Same song, same bus, same noisy brother.

        **The big brown ones (£4).** The heaviest. They look good and feel terrible: My ears went red after ten minutes. But the sound! It's deep and warm, and you can hear the singer breathing. ★★★★

        **The orange ones (£1).** They're much lighter than the brown ones, and much worse. The music sounds as if it's coming from a bath. On the other hand, everybody on the bus can hear it just as clearly as you can. At first they hated me quietly. Then less quietly. ★

        **The white ones (£2).** Not as heavy as the brown ones and not as bad as the orange ones. They work perfectly, but only on the left. If your friends usually stand on your left, they're excellent. ★★★

        **My advice:** The cheapest pair isn't the best, and the best pair isn't the most comfortable. Buy the brown ones and take breaks.`, "test = teste; noisy = bråkete; heavy = tung; breathe = puste; light = lett; worse = verre; bath = badekar; on the other hand = på den andre siden; clearly = tydelig; excellent = utmerket; comfortable = behagelig /KAMF-tøbøl/; take a break = ta en pause"),
        { f: orebilde(), t: "Tallene bak teksten. Ser du hva Zain la mest vekt på?" },
        "### Hvordan er det, eller hvordan gjøres det?\n\n**Adjektivet** beskriver en ting eller en person: <a **quiet** bus>. **Adverbet** forteller hvordan noe gjøres, og får ofte <-ly>: <They hated me **quietly**.> På norsk ser det ofte likt ut: «Bussen er *stille*», «De satt *stille*». Derfor er <-ly> lett å glemme.\n\nEtter verb som <look, feel, sound, smell> og <taste> kommer likevel adjektivet, for du beskriver tingen og ikke handlingen: <They **look good**. It **smells terrible**.>\n\nNoen går sine egne veier: <good> blir <**well**>, <fast> og <hard> forandrer seg ikke. <**Hardly**> finnes, men betyr «knapt»: <I hardly slept> betyr at du nesten ikke sov.",
        "### Sammenlign\n\nKorte ord får endelse: <light, light**er**, the light**est**>. Lange ord får hjelp: <comfortable, **more** comfortable, the **most** comfortable>. To stavelser med <-y> regnes som korte: <heavy, heav**ier**, heav**iest**>.",
        { tab: [["Grunnform", "Mer", "Mest"], ["<good / well>", "<better>", "<the best>"], ["<bad / badly>", "<worse>", "<the worst>"], ["<far>", "<further>", "<the furthest>"], ["<much / many>", "<more>", "<the most>"], ["<little>", "<less>", "<the least>"]], t: "Disse må du kunne utenat." },
        "Det finnes flere måter å sammenligne på:\n\n- <lighter **than** the brown ones>: med <than>, ikke <then>\n- <**as** clear **as** you can>, <**not as** heavy **as**>: like, ikke like\n- <**less** comfortable **than**>: mindre\n- <**much** worse, **a bit** better>: hvor stor forskjellen er\n- <**The** longer you wear them, **the** redder you get.>: jo mer, desto mer",
        Feil("<She sings beautiful. He plays good. This is more better then that. It feels badly.>", "<She sings **beautifully**. He plays **well**. This is **better than** that. It feels **bad**.>\n\nBruk <more> eller <-er>, aldri begge."),
        Eks("Fill in the right form of <easy>: <This test was ____ than the last one. I finished it ____.>", [{ t: "Første setning: <than> betyr at to ting sammenlignes. <Easy> slutter på <-y>, så y blir i: <**easier**>." }, { t: "Andre setning: Hvordan ble den gjort? Det er et adverb: <**easily**>." }]),
        Regel("Ting: <a **quick** run>. Måte: <run **quickly**>. Sanser: <it **smells good**>.\n\nKort: <**-er, -est**>. Langt: <**more, most**>. Husk <**than**>.\n\n<Good, better, best. Bad, worse, worst.> <Well> er adverbet til <good>.")
      ], oppg: [
        O(1, "Adjective or adverb? Choose.\n\na) He drives (careful / carefully). b) What a (beautiful / beautifully) voice! c) The soup tastes (good / well). d) They won (easy / easily).", "a) <carefully> b) <beautiful> c) <good> d) <easily>"),
        O(2, "Write all three forms.\n\na) cold b) happy c) interesting d) bad e) big", "a) <cold, colder, coldest> b) <happy, happier, happiest> c) <interesting, more interesting, most interesting> d) <bad, worse, worst> e) <big, bigger, biggest>"),
        O(3, "Say the same thing in another way. Start with the words in brackets.\n\na) The white pair is lighter than the brown pair. (The brown pair) b) No bus is slower than the 38. (The 38) c) Ailsa is older than Synne. (Synne isn't)", "a) <The brown pair is heavier than the white pair.> (eller <isn't as light as>) b) <The 38 is the slowest bus.> c) <Synne isn't as old as Ailsa.>"),
        O(3, "Correct the mistakes.\n\na) My brother speaks English very good. b) Tokyo is more bigger than London. c) I worked hardly all day and was tired. d) It's the most cheap shop in town. e) You look sadly today.", "a) <very **well**> b) <**bigger** than> c) <worked **hard** all day> d) <the **cheapest** shop> e) <look **sad** today>"),
        O(4, "Look at the figure and at Zain's review. He gave the white ones three stars and the brown ones four. Do you agree? Write four sentences with four different ways of comparing.", "For eksempel: <I don't agree. The white pair is much more comfortable than the brown pair. The sound isn't as good as in the brown ones, but it's better than in the orange ones. For a long trip, comfort is the most important thing.>"),
        W(5, "Write a review (120–150 words) where you test three things of the same kind: three pencils, three brands of juice, three ways home from school. Give stars, be fair, and end with some advice. Use at least three adverbs.", "<I have carefully tested three ways home from school. The main road is the shortest and the worst. Cars go by fast, and nobody looks happy. ★★ The path by the river is twice as long and ten times better. You can hear the water, and there's hardly anybody there. In November it's also the muddiest place in the country. ★★★★ The third way goes past the bakery. It isn't as beautiful as the river, but it smells better than both, and that is dangerous. I have never walked past it quickly. ★★★ My advice: Take the river in September, the bakery when you've had a bad day, and the main road only if you're late for something nice.>")
      ] },
      { navn: "Yesterday we went", ferd: ["e8-ordstilling"], antall: [1, 1, 1, 1, 0], inn: [
        "Synne har gode ord, men norske skinner. Når hun er trøtt, kommer verbet på feil plass. I butikken er det ingen som retter. De svarer bare litt saktere.",
        Les("Morning, Mozart", "Synne's story, part 5", `On Saturdays Mr Rennie comes in at ten past ten. He never buys anything. He was a postman for forty years, and he can't stop doing his round.

        “Morning, Your Majesty,” he said to Ailsa. “Morning, Mozart.” That was Zain, with a cable round his neck. “Morning, Wireless,” to Moira, who was up a ladder with her back to us. Then he looked at me. “And morning, Abba.”

        “I'm from Norway,” I said. “Abba were Swedish.”

        “Were they? Well, well. What do you do in Norway on a day like this?”

        “In Norway go we out in the rain anyway,” I said. I was fighting with the card machine and only half listening to either of us.

        “So do we, hen,” said Mr Rennie. “We just complain more. Where do you live? What does your mother do? How long does it take to get there by boat?”

        He asked eleven questions, and he never waited for an answer. At twenty past he looked at his watch, although nobody was expecting him anywhere.

        “He's lonely,” I said, when the bell had rung behind him.

        “He's *working*,” said Ailsa. “He has carried every letter in this street. He knows us all by our post.”`, "postman = postbud; round = runde, rute; ladder = stige; Swedish = svensk; hen = vennen, jenta mi (skotsk); although = selv om; expect = vente; lonely = ensom; carry = bære"),
        Spm(["What kind of man is Mr Rennie? Give two reasons for your answer.", "For eksempel: <He's friendly and curious, and maybe lonely. He has a name for everybody and asks a lot of questions, but he doesn't wait for the answers.>"], ["Synne sier én setning med norsk ordstilling. Hvilken?", "<In Norway go we out in the rain anyway.> Det skal være <In Norway we go out in the rain anyway.>"]),
        "### Subjektet først, så verbet\n\nPå norsk står verbet på plass nummer to, samme hva setningen begynner med: «I går *kjøpte* jeg». På engelsk står **subjektet foran verbet**, også når noe annet kommer først: <Yesterday **I bought** …>",
        { f: v2(), t: "På norsk bytter subjekt og verb plass. På engelsk står de der de står." },
        "### De små ordene\n\n<Always, usually, often, sometimes, never> forteller hvor ofte. De står **foran hovedverbet**, men **etter** <am, is, are, was, were>:\n\n- <He **never buys** anything.> Norsk: Han kjøper aldri noe.\n- <He **is always** on time.>\n- <I **have never been** to Shetland.> Er det to verb, står ordet mellom dem.\n\nSted kommer som regel før tid: <She goes **to Glasgow every August**.> Norsk godtar begge rekkefølgene. Engelsk er strengere.",
        "### Spørsmål\n\nEt spørsmål trenger et **hjelpeverb** foran subjektet. Er det ett der fra før (<be, have, can, will>), flytter du det. Er det ikke det, henter du <do, does> eller <did>:",
        { tab: [["Spørreord", "Hjelpeverb", "Subjekt", "Resten"], ["", "<Are>", "<you>", "<Swedish?>"], ["<Where>", "<do>", "<you>", "<live?>"], ["<What>", "<does>", "<your mum>", "<do?>"], ["<When>", "<did>", "<he>", "<leave?>"], ["<How long>", "<have>", "<you>", "<lived here?>"]] },
        "Ett unntak: Spør du etter **subjektet**, trenger du ikke <do>. <**Who called?** What happened?> Der er det spørreordet selv som gjør noe.",
        Feil("<Yesterday went we to the beach. I eat always breakfast. Where you live? What means this word?>", "<Yesterday **we went** to the beach. I **always eat** breakfast. Where **do** you live? What **does** this word **mean**?>"),
        Regel("<Yesterday **I bought** …>: subjekt foran verb, alltid.\n\n<He **never buys** …>, men <he **is never** late>.\n\nSpørsmål: (spørreord) + hjelpeverb + subjekt + verb: <**Where do you live?**>")
      ], oppg: [
        Bygg(1, "Put the words in the right order: «På fredager spiser vi taco.»", "On / Fridays / we / eat / tacos"),
        O(2, "Put the word in brackets in the right place.\n\na) I walk to school. (usually) b) They are late. (never) c) She has eaten octopus. (never) d) We go to the cinema. (sometimes)", "a) <I usually walk to school.> (også <Usually I walk …>) b) <They are never late.> c) <She has never eaten octopus.> d) <We sometimes go to the cinema.> (også <Sometimes we go …>)"),
        O(3, "Write the question. The answer is in bold.\n\na) She lives **in Leeds**. b) They came **by boat**. c) He's laughing **because of the hat**. d) **Zain** repaired it. e) It costs **four pounds**.", "a) <Where does she live?> b) <How did they come?> c) <Why is he laughing?> d) <Who repaired it?> e) <How much does it cost?>"),
        O(3, "Oversett til engelsk.\n\na) I helgen besøkte vi tante. b) Når det regner, går jeg aldri ut. c) Hva heter det på engelsk? d) Der kommer bussen!", "a) <At the weekend we visited our aunt.> (USA: <On the weekend>) b) <When it rains, I never go out.> c) <What is it called in English?> (eller <What do you call it in English?>) d) <Here comes the bus!> (eller <There's the bus!>)"),
        O(4, "«Here comes the bus!» har verbet foran subjektet, akkurat som på norsk. Prøv med <Here it comes!> og <Here he is!> Hva skjer når subjektet er et kort ord som <it> eller <he>? Skriv regelen med egne ord, og lag to eksempler til.", "Etter <here> og <there> kan et vanlig substantiv stå bak verbet: <Here comes the bus>. Er subjektet <it, he, she, they>, må det stå foran: <Here it comes>. For eksempel: <There goes my hat! There it goes!>"),
        W(5, "Mr Rennie asks questions and never waits. Write the answers that Synne would have given if he had waited, as a dialogue with at least six questions. Let him surprise her with the last one.", "<“Where do you live, hen?” “In a flat near the hospital.” “What does your mum do?” “She's a nurse.” “Do you miss the sea?” “Every day.” “Can you swim?” “Yes, but not in January.” “How many letters do you write?” “None. I send messages.” “And who writes to you?” Synne thought about it. “Nobody,” she said. “Well,” said Mr Rennie, “that's easy to fix. What's your address?”>")
      ] },
      { navn: "Their coat is over there", ferd: ["e8-rettskriving"], antall: [1, 1, 1, 1, 0], inn: [
        "Stavekontrollen er snill, men den kan ikke lese. Den ser bare om ordet finnes. I diktet under finnes alle ordene. Tretten av dem er likevel feil.",
        Les("Every Word Is a Word", "By class S2, on purpose", `I rote this poem on my phone.
        It tolled me it was write.
        Their was no read line underneath,
        so eye went out that knight.

        My teacher didn't sea the point.
        She red it threw, and then
        she said, “It's quiet a peace of work.
        Now right it once again.”`, "", { dikt: 1 }),
        { tenk: "Find the thirteen words that are wrong, and write the poem correctly. Read it aloud first.", svar: "<wrote, told, right, There, red, I, night, see, read, through, quite, piece, write>" },
        "### Høres likt ut, skrives ulikt\n\nOrd som uttales likt, men skrives ulikt, heter **homofoner**. Engelsk har svært mange, blant annet fordi skrivemåten ble stående mens uttalen forandret seg.",
        { f: treTheir(), t: "<There> har <here> inni seg. <Their> har <heir>, en arving. <They're> = <they are>." },
        { tab: [["Ord", "Betyr", "Huskeregel"], ["<your / you're>", "din / du er", "Kan du si <you are>? Da skal apostrofen med."], ["<its / it's>", "dens / det er", "<It's> = <it is> eller <it has>. Alltid."], ["<to / too / two>", "til / også, for / to", "<**Too** many o's> er *for* mange."], ["<then / than>", "da / enn", "<Th**a**n> når du sammenligner, som <**a**s>."], ["<where / were>", "hvor / var", "<**W**here> har <here> i seg, et sted."], ["<weather / whether>", "vær / om", "Sola skinner på <s**ea**> og <w**ea**ther>."], ["<quiet / quite / quit>", "stille / ganske / slutte", "<Qui-et> har to stavelser."], ["<lose / loose>", "miste, tape / løs", "<Loose> har en o som er løs og til overs."]] },
        "### Verb med s, substantiv med c\n\nI britisk engelsk skiller noen ordpar mellom verb og substantiv:\n\n- <to advi**s**e> /ød-VAIZ/ (å gi råd), men <advi**c**e> /ød-VAIS/ (råd)\n- <to practi**s**e> (å øve), men <practi**c**e> (øving)\n\nI USA skriver de <practice> om begge. Et par som ofte lurer folk, er <**affect**> (påvirke) og <**effect**> (virkning): <The noise **affects** me. It has a bad **effect**.> Tenk alfabetisk: Først påvirker noe (<a>), så kommer virkningen (<e>).",
        "### Colour eller color?\n\nBritisk og amerikansk staves litt ulikt. Begge er riktige, men bland dem ikke i samme tekst:",
        { tab: [["Britisk", "Amerikansk", "Mønster"], ["<colour, neighbour>", "<color, neighbor>", "-our / -or"], ["<centre, theatre>", "<center, theater>", "-re / -er"], ["<organise, realise>", "<organize, realize>", "-ise / -ize"], ["<travelling>", "<traveling>", "ll / l"], ["<defence, licence>", "<defense, license>", "-ce / -se"]] },
        Feil("<Your welcome. The dog hurt it's leg. I have to much homework. She is taller then me.>", "<**You're** welcome. The dog hurt **its** leg. I have **too** much homework. She is taller **than** me.>"),
        Gjor("Read your last English text aloud, backwards: last sentence first. You stop hearing the story and start seeing the words. Check only these: <there, their, they're, your, you're, its, it's, to, too, then, than>."),
        Regel("Kan du si det langt? <They are → **they're**, you are → **you're**, it is → **it's**.> Hvis ikke: <**their, your, its**>.\n\n<Than> = enn. <Too> = for, også. <Advice> = råd (substantiv).\n\nVelg britisk eller amerikansk, og hold deg til det.")
      ], oppg: [
        O(1, "Choose the right word.\n\na) (Their / There / They're) coming home tonight. b) Is this (your / you're) bag? c) The cat washed (its / it's) face. d) That's (to / too / two) loud!", "a) <They're> b) <your> c) <its> d) <too>"),
        O(2, "Write the other word that sounds the same.\n\na) sea b) meet c) here d) week e) buy (two answers) f) flower", "a) <see> b) <meat> c) <hear> d) <weak> e) <by, bye> f) <flour>"),
        O(3, "Skriv om til britisk skrivemåte.\n\nMy neighbor painted the theater in a nice color and organized a party. We practice there every day.", "<My **neighbour** painted the **theatre** in a nice **colour** and **organised** a party. We **practise** there every day.>"),
        O(3, "Fill in: <affect, effect, advice, advise, lose, loose>.\n\na) What do you ____ me to do? b) The rain didn't ____ the match. c) If you ____ your ticket, you can't get in. d) Thanks for the ____. e) The medicine had no ____. f) One of my teeth is ____.", "a) <advise> b) <affect> c) <lose> d) <advice> e) <effect> f) <loose>"),
        O(4, "Why can't a spell checker find the mistake in <Your going to be late>? Make a list of three pairs of words that *you* mix up, in English or Norwegian, and invent a rule to remember each one.", "Fordi <your> er et ekte ord. Programmet må forstå setningen for å se at det skulle vært <you're>. Mange programmer prøver på det nå, men de bommer iblant. For eksempel: <hear> har <ear> i seg, og det er det du hører med."),
        W(5, "Write your own poem of four to eight lines where every word exists, but at least eight are wrong. Then swap with somebody, or put it away for a day and correct it yourself.", "<The son was hot, the see was blew, / I eight my lunch for free. / A whale went passed. It waved its tale. / I waived. It didn't sea me.> (Riktig: <sun, sea, blue, ate, past, tail, waved, see>)")
      ] },
      { navn: "Let's eat, Gran", ferd: ["e8-tegnsetting"], antall: [1, 1, 1, 1, 0], inn: [
        { f: gran(), t: "Ett komma skiller en middag fra en forbrytelse." },
        "Et komma kan redde en bestemor. Det kan også koste fem millioner dollar. Dette har virkelig skjedd.",
        Les("The five million dollar comma", "A true story", `In 2014, some drivers in Maine, USA, took the dairy they worked for to court. They wanted extra pay for overtime.

        There was a law about overtime in Maine. It also said who did *not* get extra pay: people who worked with “the canning, processing, preserving, freezing, drying, marketing, storing, packing for shipment or distribution of” food.

        Look at the end of the list. How many jobs are there after “storing”? Is it one job, *packing* food so that somebody can ship it or distribute it? Or is it two jobs, *packing* it and *distributing* it?

        The drivers never packed anything. They distributed. They drove the milk to the shops.

        The company said: “Distribution is on the list. No extra pay.” The drivers said: “If distribution is a separate job, there should be a comma before *or*. There isn't one.”

        In 2017 three judges agreed that the law was unclear, and that the drivers should win when a law is unclear. “For want of a comma, we have this case,” one of them wrote. The next year the dairy agreed to pay five million dollars.`, "dairy = meieri; court = domstol; pay = lønn; overtime = overtid; law = lov; canning = hermetisering; processing = bearbeiding; preserve = konservere; store = lagre; shipment = forsendelse; distribute = distribuere, levere ut; separate = egen, atskilt; judge = dommer; for want of = i mangel på"),
        "### Kommaet\n\n1. **I lister:** <I bought milk, bread, eggs and a hat.> Komma foran <and> er valgfritt i britisk engelsk og vanlig i USA. Sett det hvis setningen ellers blir uklar.\n2. **Etter det som kommer først:** <When we got home, the dog was asleep. However, the cat wasn't.>\n3. **Når du snakker til noen:** <Let's eat, Gran! Thank you, Moira.>\n4. **Foran <and, but, so>** mellom to hele setninger: <I called her, but she didn't answer.>",
        "### Apostrofen har to jobber\n\n**Noe er borte:** <do not → don't, I have → I've, she would → she'd>.\n\n**Noen eier noe:** Én eier får <**'s**>: <the boy's jacket>. Slutter flertallet på s, kommer apostrofen etter: <the boys**'** jackets>. Slutter det ikke på s, får det <'s>: <the children**'s** jackets>.\n\nVanlig flertall har **aldri** apostrof: <two dogs>, ikke <two dog's>. På norsk skriver vi eieformen uten: «Moiras butikk», men <Moira**'s** shop>.",
        { f: skilt(), t: "Fire skilt fra virkeligheten, eller nesten. Hva er galt med hvert av dem?" },
        "### Stor bokstav og anførselstegn\n\nEngelsk har stor forbokstav i <**I**>, ukedager, måneder, språk og nasjonaliteter: <**I** have **N**orwegian and **E**nglish on **M**onday.> Titler på bøker og filmer får stor bokstav i alle viktige ord: <*The Day the Tape Snapped*>.\n\nI replikker bruker engelsk “ ” eller ‘ ’, og tegnet står *inni*: <“Come in,” she said. “Are you wet?”> Merk kommaet foran <she said>. På norsk står det utenfor: «Kom inn», sa hun.",
        Feil("<i cant come on friday, said tom. The dog's are barking at the childrens' bike's.>", "<“**I can't** come on **F**riday,” said **T**om. The **dogs** are barking at the **children's bikes**.>"),
        Regel("Komma: i lister, etter innledningen, når du snakker til noen, og foran <but, so, and> mellom hele setninger.\n\n<The **boy's** jacket> = én gutt. <The **boys'** jackets> = flere gutter. <Two **boys**> = ingen apostrof.\n\nStor bokstav: <I, Monday, May, English>.")
      ], oppg: [
        O(1, "Write the short form.\n\na) I am b) do not c) she is d) we have e) they will f) cannot", "a) <I'm> b) <don't> c) <she's> d) <we've> e) <they'll> f) <can't>"),
        O(2, "One owner or more? How many dogs, girls and teachers are there?\n\na) the dog's food b) the dogs' food c) the girls' team d) my teacher's advice", "a) én hund b) flere hunder c) flere jenter d) én lærer"),
        O(3, "Correct the four signs in the figure. What does each of them really say?", "<DOGS WELCOME>: Apostrofen gjør «hunder» til «hundens» eller <dog is>. <TEAS AND CAKES>: vanlig flertall. <SLOW, CHILDREN> eller <SLOW: CHILDREN>: Uten tegn sier skiltet at barna er trege. <WE BUY OLD LADIES' CLOTHES> (klærne til eldre damer) eller <WE BUY LADIES' OLD CLOTHES> (gamle dameklær): Uten apostrof kan det se ut som om butikken kjøper gamle damer."),
        O(3, "Put in capital letters, commas, apostrophes and quotation marks.\n\non monday moiras shop was closed. however the light was on. hello i said is anybody there", "<On Monday Moira's shop was closed. However, the light was on. “Hello,” I said. “Is anybody there?”> (Også riktig: <“Hello?” I said.>)"),
        O(4, "One sentence, two meanings. Explain both, and say what the comma does.\n\na) <I love cooking, my family and my cat.> / <I love cooking my family and my cat.> b) <No, wait.> / <No wait.>", "a) Med komma: tre ting personen er glad i. Uten: Personen liker å tilberede familien og katten. b) Med komma: «Nei, vent.» Uten: «Ingen ventetid.»"),
        O(5, "Read “The five million dollar comma” again. Rewrite the end of the law twice: once so that the company wins, and once so that the drivers win. Explain what you changed.", "Selskapet vinner: <storing, packing for shipment, or distribution of> (komma foran <or> gjør <distribution> til en egen jobb). Sjåførene vinner: <storing, or packing for shipment or distribution of> (<or> foran <packing> viser at pakkingen er siste ledd i lista).")
      ] },
      { navn: "Rewind: The city of lunches", inn: [
        Les("The radio under the radio", "Synne's story, part 6. Saturday 27 February", `Zain's gran came to pick him up, and we played her Track 3. She closed her eyes. Then she began to sing.

        “It's the second radio,” she said. “The one under the other one. That's a film song. My mother sang it when she was cooking.”

        “In Pakistan?” said Ailsa.

        “The film was Indian. Songs don't need a passport.”

        So it was probably India. But India is big. Zain typed: *man, white cap, lunch, code, train*. He got four million answers, and almost all of them were about the same city.

        “They're called dabbawalas,” he read. “They've carried lunches across Mumbai since about 1890. Before the pandemic there were five thousand of them, and they moved nearly two hundred thousand lunches a day. The codes are a kind of alphabet of their own.”

        “In 1988 it wasn't called Mumbai,” said Zain's gran. “It was Bombay. They changed the name in 1995.”

        The rain usually gets there around the eleventh of June. “In about two weeks,” the voice had said. We counted backwards and wrote *late May 1988* on the map.

        Ailsa has made a list of the words and put it on the wall by the kettle: *dreich, banjaxed, prepone*. Moira came in, dried her hands and read it from the top.

        “That one's mine,” she said, and pointed at the first.

        “Yes,” I said. “You taught me it.”

        She gave me a long look, as if she was waiting for more, and filled the kettle.`, "pick up = hente; passport = pass; type = skrive på tastatur; probably = sannsynligvis; carry = bære, frakte; pandemic = pandemi; alphabet = alfabet; backwards = baklengs; kettle = vannkoker; point at = peke på"),
        { f: rute(3), t: "Fra Glasgow (1) og Dublin (2) til Bombay (3), som i dag heter Mumbai." },
        { f: logg("27 February", [["We know", "Voice 3 lived in Bombay, now Mumbai, in late May 1988."], ["We know", "His father's lunch travelled by dabbawala."], ["We think", "He speaks English at school and three other languages at home and in the street."], ["We wonder", "Which motel? There are a lot of miles in America."], ["The word", "prepone: move something to an earlier time"]]) },
        { f: lokk(), t: "En <dabba> er en matboks i flere etasjer. De malte tegnene forteller hvor boksen hører hjemme, og hvor den skal. Koden her er oppdiktet." },
        Note("Pandemien fra 2020 traff dabbawalaene hardt, for kontorene ble tomme. Etterpå har mange fortsatt å jobbe hjemmefra noen dager i uka, og andre bestiller mat på nettet. Ulike kilder oppgir ulike tall, men alle er enige om at det er langt færre av dem nå. Byen har skiftet navn: <Mumbai> er etter gudinnen Mumbadevi."),
        "### Spor eller bevis?\n\nEt **spor** peker et sted. Et **bevis** holder alene. En filmsang på radio er et spor: Den kunne vært spilt i mange land. Hvite luer og tog er også spor. Men lunsjbokser med malt kode, tog i en storby ved havet og regn midt i juni passer sammen på ett sted. Når flere spor peker samme vei uten å vite om hverandre, blir de sterke til sammen.\n\nLegg merke til hva Synne skriver: <probably, usually, about>. Slike ord kalles **forbehold**, og de er ærlige. De viser leseren hva som er helt sikkert, og hva som bare er nesten sikkert.",
        To("What would you hear from the roof (or the balcony, or the steps) of your own house at eight in the evening? Tell a partner. Use at least three comparisons: <louder than, as quiet as, the strangest>. Er du alene, skriver du det.")
      ], oppg: [
        O(1, "Test deg selv. Fill in <a, an, the> or –.\n\na) She's ____ engineer. b) ____ music makes me happy. c) Close ____ door, please. d) I'll be back in ____ hour.", "a) <an> b) <–> c) <the> d) <an>"),
        O(2, "Choose the right word.\n\na) This is (better / more better) (than / then) the last one. b) (Its / It's) raining. c) He ran (quick / quickly). d) The (children's / childrens') shoes are wet.", "a) <better, than> b) <It's> c) <quickly> d) <children's>"),
        O(3, "Rett teksten. Det er åtte feil.\n\n<Yesterday went I to a old shop. The womans name was moira. She has always odd sock's, and she knows more jokes then my uncle. When I left she said “your welcome any time”.>", "<Yesterday **I went** to **an** old shop. The **woman's** name was **Moira**. She **always has** odd **socks**, and she knows more jokes **than** my uncle. When I left**,** she said**,** “**You're** welcome any time**.**”> (Kommaene og punktumet er tegn du også kan ta med. De åtte: ordstilling, <an>, <woman's>, <Moira>, <always has>, <socks>, <than>, <you're>.)"),
        O(4, "Which of these are clues, and which are proof that Voice 3 lived in Bombay? Explain.\n\na) It is very hot. b) A man in a white cap fetches the lunch, and there's a code on the lid. c) He says “prepone”. d) The rain will come from the sea in two weeks.", "For eksempel: a) er et svakt spor, for det er varmt mange steder. c) peker mot India, men ikke mot én by. d) er et bedre spor sammen med datoen. b) er nesten et bevis alene, for den ordningen er kjent fra denne byen. Sammen er de sterke."),
        W(5, "Voice 3 says that the dictionary should hurry up. Write a letter to a dictionary (100–130 words) and argue that a word you use should be included. Say what it means, who uses it, and why no other word will do. Be polite and correct.", "<Dear Dictionary, I am writing about the word “screenager”. It means a teenager who is always looking at a screen, and it is older than I am. My grandfather uses it about me, and I use it about my sister, so it already belongs to more than one generation. There is no better word. “Young person with a phone” is longer and much less funny. You may say that it will soon be out of date. However, so will I, and I am still allowed to have a passport. If you have already included it, please accept my apologies and prepone your next edition, because ours is from 1998. Yours faithfully, Jonas Moen>")
      ] }
    ],
    sam: [
      "<**A, an**> første gang, <**the**> når vi vet hvilken, **ingenting** når det gjelder generelt: <Life is short.>",
      "Lyden avgjør: <an hour, a uniform>. Yrker har <a>: <She's a nurse.>",
      "**Adjektiv** beskriver ting, **adverb** beskriver måten: <a quick run, run quickly>. <Good> blir <well>.",
      "<**-er / -est**> på korte ord, <**more / most**> på lange. Husk <than>.",
      "**Ordstilling:** <Yesterday **we went** …> Spørsmål: hjelpeverb foran subjektet, <**Do** you …?>",
      "<**They're, you're, it's**> kan leses langt. <Their, your, its> kan ikke.",
      "**Apostrof:** <the boy's, the boys', the children's>. Aldri i vanlig flertall."
    ], samf: hoyt(["What is in your bag or pocket right now? Use a, an and the.", "Compare two teachers, two sports or two pizzas. Be fair.", "Ask five questions to someone you have never met.", "Say “They're there with their dog” three times. Spell each word.", "Explain why the dairy had to pay five million dollars.", "Which clue told you that Voice 3 lived in Bombay?"]) }
  ]);
}];
