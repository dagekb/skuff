/* Engelsk 8, kapittel 4: Say That Again. Uttale, lytting og samtale. */
BOKER["engelsk-8"].mer = [...(BOKER["engelsk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, LYSGRAA, KREM, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, p, s, c, el, r, g, tx, linjer, SERIF, fig, pil, DOODLE, rute, logg, hoyt, trykk, ark, boks, HODE, Les, Spor, Spm, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-8"].verktoy();
  /* ---------- Figurer ---------- */
  // Fjellbyen etter brannen: grå himmel, snø, svarte trestammer og et skilt med plass til én bokstav til
  const byen = () => { const gran = (x, y, k, svart) => g(x, y, k, svart ? s("M0 0V-120M0 -84L-16 -98M0 -62L18 -76M0 -40L-14 -50", "#2f2c2e", 7) : p("M0 -130L34 -70H20L46 -20H-46L-20 -70H-34Z", "#3f5f50") + p("M0 -130L18 -98Q0 -104 -18 -98Z", HVIT) + r(-6, -20, 12, 20, "#5a4436")); return fig(900, 420, r(0, 0, 900, 420, "#b8b2ab") + p("M0 230L120 90L220 190L340 60L480 210L610 100L760 220L900 130V420H0Z", "#8f8c8d") + p("M340 60L300 104L330 96L346 118L366 92L384 106Z", HVIT) + p("M120 90L88 128L116 118L136 136L154 126Z", HVIT) + p("M610 100L580 128L606 122L624 140L646 126Z", HVIT) + p("M0 310Q220 270 460 300T900 290V420H0Z", "#f1f2f3")
    + [40, 86, 134, 700, 748, 800, 856].map((x, i) => gran(x, 304 + (i % 3) * 8, .74 + (i % 2) * .12, true)).join("") + gran(190, 316, .8) + gran(650, 310, .7)
    + g(430, 330, 1, r(-120, -96, 240, 100, "#7b5a45") + Array.from({ length: 5 }, (_, i) => s(`M-120 ${-78 + i * 20}H120`, "#5f4434", 2)).join("") + p("M-146 -92L0 -168L146 -92Z", "#5a4436") + p("M-146 -92L0 -168L146 -92L128 -94L0 -152L-128 -94Z", HVIT) + r(-20, -60, 40, 64, "#3a2c25") + r(-92, -66, 44, 36, "#f3cf86") + r(48, -66, 44, 36, "#f3cf86") + r(-140, 0, 280, 14, "#8a6748") + s("M-128 0V-60M128 0V-60", "#8a6748", 7))
    + g(700, 356, 1, s("M-90 0V-96M90 0V-96", "#5a4436", 10) + r(-122, -128, 244, 74, "#e9dcc0", 5, "#5a4436", 5) + tx(0, -98, "WELCOME TO", { s: 20, f: "#5a4436" }) + tx(0, -70, "C█████ CITY".replace(/█/g, "?"), { s: 25, f: "#b0402c", v: 800 }))
    + Array.from({ length: 34 }, (_, i) => c((i * 137) % 900, (i * 71) % 330, 3, "#ffffffcc")).join(""), "En liten fjellby med snø på takene. Svarte, brente trestammer står på begge sider. På skiltet står Welcome to C, spørsmålstegn, City.", 760); };
  const munner = () => { const lep = (x, inni, t, u) => g(x, 118, 1, el(0, 0, 92, 62, "#f0d2bd") + inni) + tx(x, 226, t, { s: 32, f: FAG, v: 800 }) + tx(x, 256, u, { s: 20, f: GRAA, v: 600 }); return fig(900, 276, r(0, 0, 900, 276, "#f6f7f9")
    + lep(150, p("M-60 0Q-30 -30 0 -20Q30 -30 60 0Q0 46 -60 0Z", "#b9484e") + p("M-44 -2Q0 -20 44 -2Q0 26 -44 -2Z", "#4a1f24") + r(-34, -10, 68, 9, HVIT, 3) + el(0, 8, 26, 11, "#e58a8f"), "th", "tunga mellom tennene")
    + lep(450, p("M-60 -4Q-30 -30 0 -20Q30 -30 60 -4Q0 6 -60 -4Z", "#b9484e") + r(-32, -6, 64, 13, HVIT, 3) + p("M-50 8Q0 2 50 8Q0 40 -50 8Z", "#b9484e"), "v", "tenner mot underleppa")
    + lep(750, el(0, 2, 34, 30, "#b9484e") + el(0, 2, 13, 11, "#4a1f24"), "w", "runde lepper, ingen tenner"), "Tre munner. Th: tungespissen mellom tennene. V: overtennene mot underleppa. W: runde lepper uten kontakt."); };
  // Det Moira ser: noen lyder synes på leppene, andre ikke
  const leppene = () => { const rad = (y, l, f) => { let x = 40; return l.map(([t, v]) => { const w = t.length * 17.5 + 22, h = r(x, y, w, 54, v ? f : "#d5dae2", 6) + (v ? tx(x + w / 2, y + 37, t, { s: 28, f: HVIT }) : ""); x += w + 9; return h; }).join(""); }; const l = [["I'll", 0], ["meet", 1], ["you", 1], ["at", 0], ["the", 1], ["station", 0], ["before", 1], ["nine", 0]]; return fig(900, 246, r(0, 0, 900, 246, "#f6f7f9") + tx(40, 40, "What was said", { s: 21, f: GRAA, a: "start" }) + rad(52, l.map(q => [q[0], 1]), MORK) + tx(40, 152, "What you can see", { s: 21, f: GRAA, a: "start" }) + rad(164, l, TEAL), "Setningen I'll meet you at the station before nine. Under er bare meet, you, the og before synlige, resten er grå ruter."); };
  const ball = () => { const b = (x, y, w, h, l, f, v) => r(x, y, w, h, f, 14) + p(v ? `M${x + 34} ${y + h - 2}l-10 24l34 -24Z` : `M${x + w - 34} ${y + h - 2}l10 24l-34 -24Z`, f) + linjer(x + 20, y + 36, l, { s: 24, f: HVIT, a: "start", mellom: 31 }); return fig(900, 330, r(0, 0, 900, 330, "#f6f7f9") + b(24, 20, 430, 60, ["Do you play any sports?"], GRAA, 1) + b(330, 116, 546, 122, ["Yes, I do.", "I've just started climbing.", "Have you ever tried it?"], FAG, 0) + tx(318, 152, "1 answer", { s: 21, f: FAG, a: "end" }) + tx(318, 183, "2 one more thing", { s: 21, f: FAG, a: "end" }) + tx(318, 214, "3 ask back", { s: 21, f: FAG, a: "end" }) + b(24, 254, 540, 56, ["Once. I got stuck. How did you learn?"], GRAA, 1), "Samtale. Do you play any sports? Svaret har tre deler: 1 answer, Yes, I do. 2 one more thing, I've just started climbing. 3 ask back, Have you ever tried it? Neste: Once. I got stuck. How did you learn?"); };
  // Kortet i lokket på kassetten, med sju små tegninger
  const kortet = () => { const farge = [BLAA, GRONN, "#b0402c", MORK, "#9a5b1c", LILLA, TEAL]; return fig(900, 340, r(0, 0, 900, 340, "#cfc4b0") + g(450, 170, 1, r(-400, -140, 800, 280, "#fdfaf0", 6, "#d9cfb4", 2) + s("M-400 70H400", "#e3dac2", 2) + s("M-400 -96H400", "#e9b9b4", 2) + tx(-380, -110, "SIDE B", { s: 22, f: MORK, a: "start", v: 800 }) + tx(380, -110, "C90", { s: 22, f: GRAA, a: "end" }) + tx(0, 112, "one voice each. post it on.", { s: 24, f: BLAA, font: SERIF, u: 'font-style="italic"' })) + DOODLE.slice(1).map((d, i) => d(140 + i * 104, 168 + (i % 2) * 12, .62, farge[i])).join(""), "Papirkortet fra kassetten. Side B, C90, og sju små tegninger med hver sin penn: paraply, melkeflaske, matboks, grantre, hustak, fjell og bølge. Nederst står: one voice each, post it on."); };
  return ut([{ navn: "Say That Again", f: byen(),
    laer: ["Uttale <th, v, w> og de vanskelige vokalene", "Legge trykket på riktig stavelse", "Lese lydskriften i ordboka", "Få tak i det viktigste når noen snakker fort", "Holde en samtale i gang, og være uenig uten å krangle"],
    inn: [
      "Den fjerde stemmen er den første som snakker amerikansk. Han sier <gonna> og <kinda>, svelger noen lyder og drar på andre. Les sporet høyt, helst i et rolig tempo med hendene i lommene.",
      Spor(4, `Hey. So, uh, is this thing on? OK. Hi, roof kid. Your uncle's real nice. He gave me this tape and a root beer.

      I'm on the porch steps. I can hear a generator, a helicopter way off, and my mom sweeping. She's been sweeping for three days. It's ash. It gets in your cereal.

      We had to leave last week. The whole town did. There aren't even a hundred of us, so it doesn't take long. The fire's been burning since July, and it came right down to the edge of town. We took the dog, the photo albums and Dad's chainsaw. I forgot my shoes.

      Then on Sunday it snowed. In September! I've never heard grown-ups cheer like that for snow.

      Somebody climbed up and painted one extra letter on the town sign. I'm not gonna tell you what it says now, 'cause that'd be cheating. But it's one letter, and it's pretty funny, and we kinda needed it.

      My word is *uff da*. My great-grandma came over from the old country on a boat, and it's the only word of hers we've kept. You say it when you drop something on your foot. You say it when you see the bill. Mom's said it about four hundred times since Sunday.

      My other uncle fixes power lines. He's flying down to an island next week, 'cause there was a hurricane on Monday and they've got no lights at all. You're going with him in his toolbox.

      Bye, roof kid. Keep looking up.`, "way off = langt borte; porch = veranda; sweep = feie; ash = aske; cereal = frokostblanding; edge = kant; chainsaw = motorsag; grown-up = voksen; cheer = juble; sign = skilt; great-grandma = oldemor; bill = regning; power line = kraftledning; hurricane = orkan /HARR-i-køn/; toolbox = verktøykasse"),
      Spm("Let etter spor.", ["What has happened in the town? Put the events in order.", "<A fire started in July. It came close to the town. Everybody had to leave for a while. On Sunday it snowed. Now they are back, and his mum is sweeping up ash.>"], ["Hvor kommer oldemoren til gutten trolig fra? Hvordan vet du det?", "Fra Norge (eller Danmark): <Uff da> er norsk. På norsk sier vi det når noe er leit. I USA brukes det også når noen er overrasket eller sliten."], ["Look at the picture. The town is called C-something City, and somebody has added one letter. Can you guess the joke?", "Navnet får du til slutt i kapitlet. Hint: <What does a fire do to food?>"])
    ],
    del: [
      { navn: "Tough, though, through", ferd: ["e8-uttale"], antall: [1, 1, 1, 1, 1], inn: [
        "Engelsk skrives ikke slik det uttales. En nederlandsk lærer ble så oppgitt over dette at han skrev et dikt på nesten tre hundre linjer. Her er begynnelsen og slutten:",
        Les("The Chaos", "Gerard Nolst Trenité, first printed in 1920", `Dearest creature in creation,
        Studying English pronunciation,
        I will teach you in my verse
        Sounds like corpse, corps, horse and worse.

        Finally: which rhymes with “enough”,
        Though, through, plough, cough, hough, or tough?
        Hiccough has the sound of “cup” …
        My advice is – give it up!`, "", { dikt: 1 }),
        "Det riktige svaret på spørsmålet i diktet er <tough> /taff/. De andre går slik: <though> /dhåu/, <through> /thruu/, <plough> /plau/, <cough> /kåff/. Fem ord med de samme fire bokstavene, og fem ulike lyder. (<Hough> uttales /håkk/ og er så sjeldent at du kan glemme det.)",
        { rad: [{ f: munner(), t: "Tre lyder nordmenn ofte blander. Se deg selv i et speil mens du sier dem.", stor: true }] },
        "### Lydene som mangler på norsk\n\n- **Th uten stemme**, som i <think>: tungespissen mellom tennene, og bare luft. Ikke <tink>, ikke <sink>.\n- **Th med stemme**, som i <this>: samme tunge, men la stemmen summe.\n- **W**, som i <wet>: runde lepper, ingen tenner. **V**, som i <vet>, har tenner mot leppa. En <vet> er en dyrlege. En <wet> finnes ikke.\n- **Stemt s**, som i <eyes>: Den summer som en bie. <Ice> gjør det ikke.",
        "### Lydskriften i ordboka\n\nOrdbøker bruker det internasjonale lydalfabetet, IPA. Du trenger ikke lære alle tegnene, men disse er verdt å kjenne:",
        { tab: [["Tegn", "Som i", "Hjelp"], ["/θ/, /ð/", "<**th**ink>, <**th**is>", "uten og med stemme"], ["/ʃ/, /tʃ/", "<**sh**oe>, <**ch**air>", "/tʃ/ har en t foran"], ["/z/, /dʒ/", "<bu**zz**>, <**j**am>", "begge med stemme"], ["/iː/, /ɪ/", "<sh**ee**p>, <sh**i**p>", "lang og kort. /ɪ/ er nesten som norsk e"], ["/æ/, /ʌ/", "<c**a**t>, <c**u**p>", "åpen æ, og kort a"], ["/ɜː/, /ə/", "<b**ir**d>, <**a**bout>", "lang ø, og en slapp, kort ø"]], t: "Kolon betyr lang lyd. Streken ˈ står foran stavelsen med trykk." },
        "### Trykket flytter seg\n\nHvert ord har én stavelse som er sterkere enn de andre. Bommer du på den, hjelper det lite at lydene er riktige. I noen ordfamilier flytter trykket seg fra ord til ord:",
        { f: trykk([[["PHO", 1], ["to", 0], ["graph", 0]], [["pho", 0], ["TO", 1], ["gra", 0], ["pher", 0]], [["pho", 0], ["to", 0], ["GRAPH", 1], ["ic", 0]], [["RE", 1], ["cord", 0]], [["re", 0], ["CORD", 1]], [["ho", 0], ["TEL", 1]]]), t: "Stor prikk = trykk. <A REcord> er en ting, <to reCORD> er noe du gjør. <Hotel> har trykket sist, ikke først." },
        "### Bokstaver som tier\n\nÉn bokstav i hvert av disse ordene høres ikke: <**k**nee, **w**rite, lam**b**, ha**l**f, cas**t**le, si**g**n, **h**our, recei**p**t>. Mange av dem ble uttalt før i tiden og står igjen som fossiler. Noen sier vi fortsatt på norsk: *kne, halv*. P-en i <receipt> er noe annet. Den ble satt inn for å vise at ordet kommer fra latin.\n\nEndelsen <-ed> har tre uttaler: /t/ i <stopped>, /d/ i <played> og /id/ i <wanted>. Du sier bare /id/ når verbet slutter på t eller d.",
        Les("Words that have made people smile at me", "By Synne", `**Sheep.** I told my class that my uncle had bought a new ship. They were very impressed. It was a sheep.

        **Vet.** I said that our dog had been to the wet. Somebody asked if she could swim.

        **Vegetable.** I gave it four syllables and put a table at the end. It has three, and there's no table: VEDGE-tuh-bul.

        **Third.** I live on the third floor. When I'm tired I live on the turd floor. Please don't look it up.`, "impressed = imponert; syllable = stavelse; tired = sliten"),
        Feil("<I sink so. Wery good. Do you vant some vater? He is sick>, med alle s-ene like", "<I **th**ink so. **V**ery good. Do you **w**ant some **w**ater?> Og i <he i**s** sick> er den første s-en stemt.\n\nNår du konsentrerer deg om w, er det lett å overdrive og si <wery>. Tenk på leppene: runde for w, tenner for v."),
        Regel("<Th>: tungespissen mellom tennene. <W>: runde lepper. <V>: tenner mot leppa.\n\nÉn stavelse har trykk. Sjekk streken ˈ i ordboka.\n\nStol aldri på skrivemåten. Hør ordet, eller se på lydskriften.")
      ], oppg: [
        O(1, "Which letter is silent?\n\na) knife b) wrist c) climb d) listen e) calm f) ghost", "a) k b) w c) b d) t e) l f) h"),
        O(2, "How is <-ed> pronounced: /t/, /d/ or /id/?\n\na) opened b) needed c) laughed d) started e) lived f) kissed", "a) /d/ b) /id/ c) /t/ d) /id/ e) /d/ f) /t/"),
        O(3, "Read the sentences aloud. Then explain what changes if you say the wrong sound.\n\na) I think. / I sink. b) She has a new vest. / She has a new west. c) Look at his eyes. / Look at his ice.", "a) Med s synker du: <sink> betyr å synke. b) <Vest> er en ulltrøye eller vest, <west> er en himmelretning. c) <Eyes> med stemt s er øyne, <ice> er is."),
        O(4, "The same word can have the stress in two places. Read these aloud and explain the difference.\n\na) a present / to present b) an object / to object c) a record / to record", "a) <PREsent> er en gave, <preSENT> er å presentere. b) <OBject> er en gjenstand, <obJECT> er å protestere. c) <REcord> er en plate eller rekord, <reCORD> er å ta opp. Substantivet har trykk først, verbet sist."),
        W(5, "Continue “The Chaos”. Write four new lines (two pairs) about words that look alike but don't sound alike. Read them aloud to check that they rhyme.", "<I read a book that I have read, / and rest my head upon the bed. / You move to love, but not above, / and glove, not stove, will rhyme with dove.>")
      ] },
      { navn: "Wait, what?", ferd: ["e8-lytt"], inn: [
        "Hvordan forstår du noen som snakker fort, med dialekt, midt i en travel butikk? Den som vet mest om det på Second Wind, er den eneste som ikke hører.",
        Les("A third of it", "Synne's story, part 7", `“I'm just away for ma messages,” said the woman, and put a lamp on the counter. “Can ye hold this till I'm back?”

        I held it. I held it for twenty minutes. I thought she had gone out to look at her phone.

        “You can put it down, you know,” said Moira. “*Messages* is shopping. She's gone for milk.”

        “How did you hear that?” I said, and then I went red.

        Moira laughed. “I didn't hear it. I saw it. Well, I see about a third of it. The rest is guessing.”

        “A *third*?”

        “*Pat*, *bat* and *mat* look exactly the same from here. So I look at the rest of the sentence. Nobody wipes their feet on a bat.”

        I thought of Mr Rennie and the first day at school. “It's the same for me,” I said. “With Glasgow.”

        “Then you know the rules. Find out what it's about before you try to understand the words. Look at the face. And never say yes when you mean *I've no idea*.”

        “And if I still don't get it?”

        “Then you ask for it again, in other words. Not louder. Louder is just the same thing with more spit.”

        I asked if she had always been deaf. No, she said, she had been ill when she was nineteen.

        “Do you miss it?”

        “I miss one or two voices,” said Moira. “And rain on a window.” She picked up the lamp. “What does it sound like in Norway?”`, "messages = innkjøp, ærend (skotsk); shopping = innkjøp; guess = gjette; wipe = tørke av; idea = anelse, idé; loud = høy (om lyd); spit = spytt; deaf = døv; miss = savne"),
        Note("Moira er oppdiktet, men tallet er ikke tatt ut av luften. Fagfolk regner gjerne med at bare 30 til 40 prosent av lydene i engelsk kan ses på leppene. Å lese på munnen er derfor hardt arbeid. Det hjelper at du ser på den du snakker med, snakker tydelig i vanlig tempo og ikke holder hånda foran munnen."),
        { f: leppene(), t: "Slik kan det være å lese på leppene, og slik kan det være å høre et nytt språk. Hva gjetter du i de grå rutene?" },
        "### Før, mens og etter\n\n**Før:** Finn ut hva det handler om. Er du på en stasjon, kommer det tall, steder og tider. Les spørsmålet først, så vet du hva du lytter etter.\n\n**Mens:** Du trenger ikke hvert ord. Fang **de sterke ordene**, de som får trykk. De bærer meningen: <I'll **MEET** you at the **STA**tion before **NINE**.> Mister du et ord, så la det gå.\n\n**Etter:** Gjenta det viktigste høyt: <So that's platform four, at nine?> Da får du vite om du har forstått.",
        "### Småord som snur alt\n\nHør ekstra godt etter <**but, not, unless, instead, except**> og <**actually**>. Det som kommer etterpå, gjelder. <The train to Ayr usually leaves from platform nine, **but** …> Hører du bare begynnelsen, står du på feil perrong.",
        "### Når ordene smelter\n\nFolk uttaler ikke ett ord om gangen. De glir sammen, slik tabellen viser.",
        { tab: [["Du hører", "Det er", "Norsk"], ["<gonna>", "<going to>", "skal, kommer til å"], ["<wanna>", "<want to>", "vil"], ["<gotta>", "<have got to>", "må"], ["<kinda>", "<kind of>", "liksom, litt"], ["<whatcha>", "<what are you / what do you>", "hva … du"], ["<dunno>", "<don't know>", "vet ikke"], ["<could've>", "<could have>", "kunne ha"]], t: "Dette er slik folk snakker. I en skoletekst skriver du den lange formen." },
        "### Mange slags engelsk\n\nDet finnes ikke én riktig uttale. De fire stemmene så langt er fra hver sin kant av den engelskspråklige verden:\n\n- **Skottland:** Alle r-er høres, også i <car> og <bird>. <Wee> er liten, <aye> er ja.\n- **Irland:** <Th> kan ligne på t eller d: <three> høres ut som <tree>. Også her høres r-ene.\n- **India:** T og d lages ofte med tunga lenger bak, omtrent som *rt* og *rd* på østnorsk. Ordene får jevnere trykk.\n- **USA:** Tydelige r-er, og t mellom vokaler blir nesten d: <water> høres ut som <wadder>.\n- **Sør-England:** R-en forsvinner etter vokal: <car> blir /kaa/.",
        Feil("<Yes, yes>, sier du, og håper det går over.", "<Sorry, I didn't catch that. Could you say it again?>\n\n<What do you mean by “messages”?>\n\n<So you want me to hold it until you're back?>\n\nÅ spørre er ikke dårlig engelsk. Det er det flinke lyttere gjør."),
        Regel("Finn emnet først. Fang de sterke ordene. Pass på <but, not, unless>.\n\nSi det tilbake: <So …?> Skjønte du det ikke? <Could you put it another way?>\n\nAldri <yes> når du mener <I've no idea>.")
      ], oppg: [
        O(1, "Write the long form.\n\na) I'm gonna call her. b) D'you wanna come? c) I dunno. d) We've gotta go.", "a) <I'm going to call her.> b) <Do you want to come?> c) <I don't know.> d) <We have got to go.> (eller <We have to go.>)"),
        O(1, "You are at a station. Which words should you listen for if your train is the 9.40 to Ayr? Choose four: <Ayr, please, platform, delayed, passengers, weather, 9.40, welcome>.", "<Ayr, platform, delayed, 9.40>"),
        O(2, "Let someone read this aloud twice, at normal speed. Don't look at it. Er du alene, leser du det inn selv og hører på det i morgen.\n\n<Good morning. This is a message for passengers to Ayr. The 9.40 train will not leave from platform four today. Please go to platform eleven instead. The train is about ten minutes late. The café on platform four is closed, but you can buy tea on the train.>\n\na) Which platform? b) When will the train leave? c) Where can you get tea?", "a) <Platform eleven.> b) <At about 9.50.> c) <On the train.>"),
        O(3, "Someone reads this to you once, without stopping. Write down only the strong words. Then tell the story back in your own words.\n\n<My brother was supposed to buy a cake for Mum's birthday, but the shop was closed, so he came home with a frozen pizza instead. He put seven candles in it. The candles melted, and the cheese didn't. Mum said it was the best cake she'd ever had, but I noticed that she only ate the candles' side with a spoon.>", "For eksempel, sterke ord: <brother, cake, birthday, closed, pizza, candles, melted, best, spoon>. Gjenfortelling: <Her brother should have bought a birthday cake, but the shop was closed. He bought a pizza and put candles in it. They melted. Their mum was kind and said she liked it.>"),
        O(3, "Hva kan være sagt? Bare noen ord nådde fram. Skriv hele setningen, og forklar hvordan du tenkte.\n\na) ____ you ____ ____ window? ____ freezing. b) Sorry I'm ____. ____ bus ____ come.", "For eksempel: a) <Could you close the window? It's freezing.> <Freezing> forteller at noen fryser, og da vil de lukke vinduet. b) <Sorry I'm late. The bus didn't come.>"),
        O(4, "Read “A third of it” again. Moira gives Synne several pieces of advice. Which do you think is the most important for someone who is learning a language? Give two reasons.", "For eksempel: <“Never say yes when you mean I've no idea.” If you say yes, nobody knows that you need help, and the misunderstanding gets bigger. And people usually like to explain.>"),
        W(5, "Write a message (60–80 words) where the most important information is changed near the end by <but, unless> or <instead>. Read it to a partner. Did they catch the change? Forklar hva som gjorde det lett eller vanskelig.", "<Hi, it's Dad. I'm picking you up after practice at six, so wait by the main door, and remember your boots. Gran's coming for dinner, and we're having fish. Actually, forget that, the car won't start. Take the bus instead, the one at ten past six, and buy some bread on the way.> Mange husker hoveddøra, fordi den kom først.")
      ] },
      { navn: "Can I ask you something?", ferd: ["e8-samtale"], antall: [1, 1, 1, 1, 0], inn: [
        "En god samtale er som å kaste ball. Svarer du bare <Yes>, faller ballen i bakken, og den andre må gå og hente den.",
        { f: ball(), t: "Svar, legg til én ting, og spør tilbake." },
        "Ailsa ringte til et besøkssenter i Montana. Der var klokka ni om morgenen, og i Glasgow var den fire. Hun hadde skrevet ned det første hun skulle si, og ingenting mer.",
        Les("Nine o'clock in Montana", "A telephone call. Ailsa's notes, word for word", `**Woman:** Visitor center, this is Carol. How can I help you?

        **Ailsa:** Hello, my name's Ailsa, and I'm calling from Scotland. Have you got a minute?

        **Woman:** From Scotland? I've got two.

        **Ailsa:** Thank you. We're trying to find a town. We know that there was a big fire near it in 1988, and that someone painted a letter on the sign.

        **Woman:** Oh, I know exactly what you're talking about. I was *there*, honey.

        **Ailsa:** Really? What was it like?

        **Woman:** Dark. At noon the streetlights came on by themselves.

        **Ailsa:** That sounds frightening. Were you … what's the word … when everybody has to leave?

        **Woman:** Evacuated.

        **Ailsa:** Evacuated, thank you. Were you evacuated?

        **Woman:** Twice, if you count the time we went back for the cat.

        **Ailsa:** Sorry, could you say the name of the town again? The line's not very good.

        **Woman:** Sure. Have you got a pen?`, "visitor center = besøkssenter (britisk: centre); exactly = nøyaktig; honey = vennen (USA); noon = klokka tolv; by themselves = av seg selv; frightening = skremmende; evacuate = evakuere; line = linje, forbindelse"),
        Spm(["Find three places where Ailsa follows up what the woman says.", "<“Really? What was it like?” “That sounds frightening.” “Were you evacuated?”>"], ["What does Ailsa do when she doesn't know a word?", "<She doesn't stop. She explains it: “when everybody has to leave”.>"]),
        "### Åpne spørsmål og lukkede\n\n<Did you like it?> kan besvares med ett ord. <**What was it like?**> kan ikke det. Åpne spørsmål begynner ofte med <what, how> eller <why>. Legg merke til fella: <What was it like?> betyr «Hvordan var det?» <How was it like?> finnes ikke.",
        "### Verktøy for samtaler",
        { tab: [["Du vil …", "Si"], ["vinne tid", "<Let me think. Well, …>"], ["komme inn", "<Can I just say something?>"], ["slippe til andre", "<What do you think, Aaron?>"], ["beskrive et ord", "<It's the thing you use to …>"], ["rette deg selv", "<What I meant was …>"], ["skifte tema", "<That reminds me, …>"], ["avslutte", "<Anyway, I'd better get going.>"]] },
        "### Uenig på en god måte\n\nPå norsk går det fint å si «Nei, det er feil». Sier du <No, that's wrong> på engelsk, høres det hardere ut enn du mente. Vis først at du har hørt etter:\n\n1. <**I see what you mean, but** …>\n2. <**I'm not sure about that.** I think …>\n3. <**That's a good point. On the other hand,** …>\n\nHøflighet på engelsk ligger ofte i omveien. <Close the door!> blir <**Could you** close the door, **please**?> Og <please> har ikke noe godt norsk ord, så nordmenn glemmer det og virker brå uten å vite det.",
        Eks("Someone says: <“Football is boring.”> You love football. What do you say?", [{ t: "Vis at du har hørt: <I see what you mean. Some matches are really slow.>" }, { t: "Si ditt, med en grunn: <But I love it, because anything can happen in the last minute.>" }, { t: "Kast ballen: <Have you ever been to a match?>" }]),
        Feil("<“How was the trip?” “Good.” … “Do you like it here?” “Yes.” …>", "<“How was the trip?” “**Good, but we got lost twice. Have you ever been there?**”>\n\nDet er ikke engelsken det er noe galt med. Det er ballen."),
        To("Talk for three minutes about one of these: the best smell in the world, a job you would hate, something you have changed your mind about. Rule: You can't answer without adding something, and you can't stop without asking back. Er du alene, skriver du begge rollene."),
        Regel("Svar + én ting til + spør tilbake.\n\nMangler du et ord, forklarer du det: <It's a thing you use to …>\n\nUenig: <I see what you mean, but …> Be om noe: <Could you …, please?>")
      ], oppg: [
        O(1, "Make the closed questions open.\n\na) Did you have a nice weekend? b) Do you like your school? c) Was the film good?", "For eksempel: a) <What did you do at the weekend?> b) <What do you like best about your school?> c) <What was the film like?>"),
        O(2, "Explain these things without using their names. Begin with <It's a thing you use to …> or <It's a place where …>\n\na) an umbrella b) a library c) a tin opener d) a pillow", "For eksempel: a) <It's a thing you use to stay dry when it rains.> b) <It's a place where you can borrow books.> c) <It's a thing you use to open tins.> d) <It's a soft thing you put your head on when you sleep.>"),
        O(3, "Make these more polite.\n\na) Give me the salt. b) I want a cup of tea. c) You're wrong. d) What? (You didn't hear.)", "For eksempel: a) <Could you pass me the salt, please?> b) <I'd like a cup of tea, please.> c) <I'm not sure I agree.> d) <Sorry, could you say that again?>"),
        O(4, "The conversation dies three times. Find out where, and write it again so that it lives.\n\n<“Hi! Are you new here?” “Yes.” “Where are you from?” “Bergen.” “Oh, I've been there! It rained.” “Yes.”>", "For eksempel: <“Hi! Are you new here?” “Yes, I started on Monday. I still can't find the canteen. How long have you been here?” “Two years. Where are you from?” “Bergen, on the west coast of Norway. Have you ever been to Norway?” “I've been there! It rained.” “It always does. We're quite proud of it. What did you do in the rain?”>"),
        O(5, "Write a dialogue of at least twelve lines between two people who disagree about whether phones should be banned at school. Both must show that they have listened, and both must change a little before the end.", "For eksempel: <“I think phones should be banned, even at lunch.” “I see why you'd say that. But what if somebody needs to call home?” “Good point. They could borrow the one in the office.” “Maybe. I just think that we should learn to put them away ourselves.” “I agree with that. Do you, though? Put it away?” “… Not really.” “Me neither.” “So what about lunch, then? No phones at the tables?” “At the tables, yes. In the yard, no.” “I can live with that.” “Shall we ask the head teacher?” “You do the talking. You're better at listening.”>")
      ] },
      { navn: "Rewind: One letter on a sign", inn: [
        Les("Seven little drawings", "Synne's story, part 8. Saturday 13 March", `“Cooke City, Montana,” said Ailsa, and spelled it. “C, O, O, K, E.”

        “And with one more letter?” said Zain.

        It took me a moment. *Cooked City.* Then I laughed so much that I had to sit down on the box of towels.

        The summer of 1988 was the worst fire season that Yellowstone National Park has ever known. More than a third of the park was touched by fire. Thousands of firefighters worked there for months, but in the end it was snow that stopped it, on the eleventh of September.

        “Poor Carol,” said Ailsa. “She said that she could still smell it.”

        I sent my dad a message about *uff da*. He answered with eleven of them.

        Then Zain, who was cleaning the cassette box, said: “Has anybody ever *looked* at this?” He had pulled the paper card out of the lid and unfolded it. On the inside there were seven tiny drawings, side by side, each in a different pen.

        “A milk bottle,” I said. “That's Dublin.”

        “A lunch box. A fir tree.” Ailsa put her finger on the first one. “And an umbrella. So they all drew something. It's a kind of signature, only without a name.”

        “So the last three are places we haven't been to yet,” said Zain. “A roof, a mountain and a wave.”

        We hung up a copy beside the list of words. It looked nice there, right between the kettle and the sign for the door.`, "spell = stave; moment = øyeblikk; season = sesong; touch = berøre; firefighter = brannkonstabel; pull out = dra ut; unfold = brette ut; tiny = bitte liten; signature = signatur, underskrift; hang up (hung) = henge opp"),
        { f: kortet(), t: "Sju tegninger på innsiden av kortet. Har du sett noen av dem før?" },
        { f: rute(4), t: "Bombay (3) til Montana (4): omtrent 13 000 kilometer i kofferten til en onkel." },
        { f: logg("13 March", [["We know", "Voice 4 lived in Cooke City, Montana, in September 1988, close to Yellowstone."], ["We know", "Everyone on the tape left a drawing. Voice 1 drew an umbrella."], ["We think", "Track 5 comes from an island where a hurricane hit on Monday 12 September 1988."], ["We wonder", "What are the roof, the mountain and the wave?"], ["The word", "uff da: when there's nothing else to say"]]) },
        Note("Skiltet er ikke oppdiktet. Bilder fra 1988 viser at noen hadde satt en d på skiltet, så det sto <Cooked City>. Stemmen på båndet og Carol er derimot diktet opp til denne boka. Omtrent 36 prosent av Yellowstone ble berørt av brannene det året. Skogen har vokst opp igjen siden, for noen av kongletypene der åpner seg først når det brenner."),
        "### Å ringe en fremmed\n\nCarol svarte fordi Ailsa hadde forberedt seg. På telefon ser du ikke ansiktet til den andre, og derfor er de første ti sekundene de viktigste. Slik gjør du det:\n\n1. **Hvem og hvorfor, i to setninger:** <My name's Ailsa, and I'm calling from Scotland. We're trying to find a town.>\n2. **Spør om det passer:** <Have you got a minute?>\n3. **Begynn med det du vet**, så den andre har noe å bygge på.\n4. **Følg opp svarene.** Det beste Ailsa fikk vite, sto ikke på lappen hennes.\n5. **Si navn og tall tilbake:** <C, O, O, K, E. Is that right?>\n6. **Takk, og si hva det betydde:** <Thank you. That was a great help.>\n\nSkriv ned den første setningen, men ikke resten. Leser du opp hele samtalen fra et ark, slutter du å lytte.",
        Gjor("Draw your own signature for the tape: one small, simple thing that says where you are from, without letters. A stranger should be able to draw it again after seeing it for three seconds.")
      ], oppg: [
        O(1, "Test deg selv. Which word doesn't rhyme with the others?\n\na) said, head, paid, bed b) though, go, now, show c) enough, stuff, cough, tough", "a) <paid> b) <now> c) <cough>"),
        O(2, "What do you say?\n\na) You didn't catch the last word. b) You want to know what <reliable> means. c) You need time to think. d) You have to go.", "For eksempel: a) <Sorry, could you repeat the last word?> b) <What does “reliable” mean?> c) <Let me think for a second.> d) <Anyway, I'd better get going.>"),
        O(3, "Say these aloud, slowly and then fast. Which sounds are difficult for you?\n\na) Thirty-three thin thieves thought about it. b) Wet vets visit west Wales. c) She sells six thick thistle sticks.", "Bruk munnene i figuren: tunga mellom tennene på <th>, runde lepper på <w>, tenner mot leppa på <v>. Mange synes <six thick thistle sticks> er verst, fordi s og th ligger så nær hverandre."),
        O(4, "Track 4 is written the way he speaks. Find four words or forms that you wouldn't use in a formal text, and write what you would put instead.", "For eksempel: <real nice → very nice, gonna → going to, 'cause → because, kinda → rather, Mom → my mother, that'd → that would>"),
        W(5, "Carol was in the town in 1988. Write the next ten lines of the telephone call, where Ailsa finds out if she remembers a boy who had a tape recorder. Let Ailsa ask at least three good follow-up questions.", "<“Do you remember a boy of about fourteen? His mum swept the porch for days.” “Honey, everybody's mom swept the porch.” “He had a dog.” “Everybody had a dog, too.” “He'd forgotten his shoes when you left.” It was quiet for a moment. “In the *truck*,” said Carol slowly. “There was a boy in his socks in the back of our truck.” “What was he like?” “He kept talking to a little machine. I thought he was singing to the dog.” “Do you know where he is now?” “No. But I know who to ask.”>")
      ] }
    ],
    sam: [
      "<**Th**>: tunga mellom tennene. <**W**>: runde lepper. <**V**>: tenner mot leppa. <**Eyes**> summer, <ice> gjør det ikke.",
      "**Stumme bokstaver:** <knee, write, lamb, castle, receipt, sign>.",
      "**Trykk:** <PHOtograph, phoTOgrapher>. <A REcord, to reCORD.>",
      "**Lytting:** Finn emnet, fang de sterke ordene, pass på <but, not, instead>, og gjenta det viktigste.",
      "<**Gonna, wanna, gotta**> sier du. <Going to, want to, have to> skriver du.",
      "**Samtale:** svar + én ting til + spør tilbake.",
      "**Høflig:** <Could you …, please? I see what you mean, but …>"
    ], samf: hoyt(["Say “though, through, tough, cough” without stopping.", "What is the difference between a vet and something wet?", "Someone speaks too fast. What are three things you can say?", "What was the last film you saw like? Say three things about it.", "Explain what a cassette is to someone who has never seen one.", "Disagree politely: “School should start at seven.”"]) }
  ]);
}];
