/* Engelsk 8, kapittel 6: Write Back. Avsnitt, e-post og skriveverksted. */
BOKER["engelsk-8"].mer = [...(BOKER["engelsk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, LYSGRAA, KREM, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, p, s, c, el, r, g, tx, linjer, fig, pil, lys, rute, epost, samtale, logg, hoyt, Les, Spor, Spm, O, W, Par, Sorter, Rekke, Bygg, Valg, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-8"].verktoy();
  /* ---------- Figurer ---------- */
  // Ekvator: vei, skilt, matatu og fjellet med is
  const ekvator = () => fig(900, 420, r(0, 0, 900, 420, "#f3dcb8") + c(690, 96, 40, "#f9efcf") + p("M150 250L330 120L372 96L398 112L418 84L452 118L486 108L740 250Z", "#8691a8") + p("M330 120L372 96L398 112L418 84L452 118L486 108L508 122L470 134L440 126L414 140L386 124L352 134Z", "#f7fafc") + r(0, 246, 900, 174, "#b9a765") + p("M0 246Q240 226 460 248T900 240V276H0Z", "#9c9a5c")
    + p("M360 420L470 262H520L700 420Z", "#a5673f") + s("M300 356H820", "#f7f0dc", 7, 'stroke-dasharray="26 18"')
    + g(212, 400, 1, r(-8, -170, 16, 170, "#5b4a3a") + r(-112, -262, 224, 104, "#e9c33b", 10, `stroke="${MORK}" stroke-width="6"`) + tx(0, -214, "EQUATOR", { s: 40, v: 800 }) + tx(0, -178, "0° 00'", { s: 26, v: 700 }))
    + g(640, 330, 1, r(-104, -92, 208, 84, "#f2f0ea", 14) + r(-104, -44, 208, 20, TEAL) + r(-86, -80, 40, 30, "#7fa3b5", 4) + r(-38, -80, 40, 30, "#7fa3b5", 4) + r(10, -80, 40, 30, "#7fa3b5", 4) + p("M60 -80H84L100 -50H60Z", "#7fa3b5") + tx(-8, -27, "NO HURRY", { s: 20, f: HVIT, v: 800 }) + c(-60, -4, 20, MORK) + c(-60, -4, 8, LYSGRAA) + c(62, -4, 20, MORK) + c(62, -4, 8, LYSGRAA) + r(-70, -112, 60, 20, "#8a6748", 3) + r(-4, -108, 40, 16, RUST, 3))
    + [[70, 306], [120, 330], [830, 300]].map(([x, y], i) => g(x, y, .8, el(0, -14, 26, 13, i === 1 ? "#6d5644" : HVIT) + c(28, -28, 9, i === 1 ? "#6d5644" : HVIT) + s("M-16 -6V12M-6 -4V12M10 -4V12M18 -6V12", i === 1 ? "#6d5644" : HVIT, 5) + s("M30 -36Q24 -48 18 -46M33 -36Q32 -48 26 -52", MORK, 3))).join(""), "En jordvei ved ekvator, med et gult skilt der det står EQUATOR. En minibuss som heter No Hurry, geiter, og et fjell med is på toppen bak.", 760);
  // Avsnittet som bygg: topic sentence, støtte, avslutning
  const avsnitt = () => { const rad = (y, h, f, t, u, l) => r(20, y, 250, h, f, 6) + tx(145, y + h / 2 - 2, t, { s: 23, f: HVIT, v: 800 }) + tx(145, y + h / 2 + 26, u, { s: 19, f: HVIT, v: 550 }) + r(282, y, 598, h, HVIT, 6, f, 3) + linjer(300, y + (h - (l.length - 1) * 30) / 2 + 7, l, { s: 22, a: "start", v: 500, mellom: 30 }); return fig(900, 372, r(0, 0, 900, 372, "#f6f7f9") + rad(18, 76, FAG, "Topic sentence", "hva avsnittet handler om", ["In addition, paper is patient."]) + rad(106, 160, BLAA, "Support", "forklaring og eksempel", ["A message disappears under forty new ones,", "while a letter lies on the kitchen table and waits.", "For example, my friend's gran still has", "the letters that her sister sent in 1971."]) + rad(278, 76, TEAL, "Closing sentence", "runder av", ["She can't open the e-mails from 2009."]), "Et avsnitt i tre deler. Topic sentence: In addition, paper is patient. Support: en forklaring og et eksempel. Closing sentence: She can't open the e-mails from 2009."); };
  // Fra tøfler til dress
  const klaer = () => { const plagg = [
    () => p("M-54 22Q-52 -4 -22 -6Q6 -6 14 10Q34 12 52 22Q54 34 44 34H-48Q-56 34 -54 22Z", SENNEP) + p("M-22 -6Q6 -6 14 10Q-6 16 -26 12Z", "#f3e2bf") + c(0, -8, 9, "#f3e2bf"),
    () => p("M-56 30V0Q-40 6 -30 -10L-2 6Q14 18 44 20Q56 22 56 34H-56Z", HVIT, `stroke="${MORK}" stroke-width="4"`) + s("M-22 -4L-12 -14M-10 3L0 -8", MORK, 4) + r(-56, 30, 112, 9, RUST, 4),
    () => p("M-44 -34L-16 -46H16L44 -34L58 0L38 10L32 -4V46H-32V-4L-38 10L-58 0Z", "#cfe0ee", `stroke="${MORK}" stroke-width="4"`) + s("M-16 -46L0 -28L16 -46M0 -28V44", MORK, 4) + [-10, 8, 26].map(y => c(7, y, 2.6, MORK)).join(""),
    () => p("M-44 -34L-16 -46H16L44 -34L58 10L40 16L34 0V48H-34V0L-40 16L-58 10Z", "#333b4e") + p("M-16 -46H16L0 4Z", HVIT) + p("M-6 -40H6L10 -4L0 8L-10 -4Z", FAG) + s("M0 8V48", "#1d2433", 3)
  ], l = [["friend", "Hiya!", "See ya xx"], ["workmate", "Hi Ailsa,", "Cheers,"], ["someone you", "Dear Ms McPhee,", "Yours sincerely,"], ["nobody you", "Dear Sir or Madam,", "Yours faithfully,"]], u = ["", "", "don't know well", "know the name of"]; return fig(900, 330, r(0, 0, 900, 330, "#f6f7f9") + l.map(([a, b, d], i) => { const x = 114 + i * 224; return g(x, 74, 1, plagg[i]()) + tx(x, 160, a, { s: 21, f: GRAA, v: 600 }) + tx(x, 186, u[i], { s: 21, f: GRAA, v: 600 }) + r(x - 104, 206, 208, 44, lys([SENNEP, RUST, BLAA, FAG][i], .8), 6) + tx(x, 236, b, { s: 21 }) + r(x - 104, 258, 208, 44, lys([SENNEP, RUST, BLAA, FAG][i], .8), 6) + tx(x, 288, d, { s: 21 }); }).join(""), "Fire plagg fra uformelt til formelt. Tøffel, til en venn: Hiya! See ya. Joggesko, til en kollega: Hi Ailsa, Cheers. Skjorte, til en du ikke kjenner godt: Dear Ms McPhee, Yours sincerely. Dress, til en du ikke vet navnet på: Dear Sir or Madam, Yours faithfully."); };
  // Fire runder: grovt til fint
  const runder = () => { const l = [["1", "Content", "Er alt med? Er noe til overs?", FAG], ["2", "Order", "Ett avsnitt, én ting?", BLAA], ["3", "Sentences", "Begynner de ulikt? Presise ord?", TEAL], ["4", "Language", "Én type feil om gangen", RUST]]; return fig(900, 250, r(0, 0, 900, 250, "#f6f7f9") + l.map(([n, a, b, f], i) => { const x = 16 + i * 220, ord = b.split(" "), h = Math.ceil(ord.length / 2); return r(x, 24, 196, 200, HVIT, 8, f, 3) + c(x + 98, 62, 24, f) + tx(x + 98, 71, n, { s: 26, f: HVIT, v: 800 }) + tx(x + 98, 122, a, { s: 25, v: 800 }) + tx(x + 98, 160, ord.slice(0, h).join(" "), { s: 19, f: GRAA, v: 550 }) + tx(x + 98, 188, ord.slice(h).join(" "), { s: 19, f: GRAA, v: 550 }) + (i < 3 ? s(`M${x + 200} 124h12l-6 -6m6 6l-6 6`, MORK, 3) : ""); }).join(""), "Fire runder når du retter: 1 innhold, 2 rekkefølge, 3 setninger, 4 språk med én type feil om gangen."); };
  // Utkastet med rettinger
  const utkast = () => { const lapp = (x, y, b, l, f, snu) => g(x, y, 1, r(0, 0, b, 26 + l.length * 28, f, 3) + linjer(14, 34, l, { s: 20, a: "start", v: 600, mellom: 28 }), { snu }); return fig(900, 420, r(0, 0, 900, 420, "#e7e2d6") + r(30, 24, 560, 372, HVIT, 3) + tx(54, 66, "Draft 1", { s: 24, a: "start", v: 800, f: FAG }) + linjer(54, 106, ["Our shop is very nice. It is very old.", "There is many things there.", "The bell rings when people come in.", "My boss is very funny. She is deaf, so she", "can't hear the tape. We haven't told her", "much about it. It is hard to explain.", "The floor makes a sound.", "I like it very much there."], { s: 23, a: "start", v: 500, mellom: 36 }).replace(/very|There is/g, q => `<tspan fill="${FAG}" font-weight="800" text-decoration="underline">${q}</tspan>`)
    + lapp(616, 30, 254, ["Four times *very*!".replaceAll("*", ""), "Pick better words.", "Ailsa"], "#fbe7a8", 1.5) + lapp(610, 158, 262, ["there ARE many things", "And what sound does", "the floor make?  Zain"], "#cfe6df", -1.5) + lapp(618, 288, 250, ["Why is it hard", "to explain?", "Zain"], "#f6d3df", 1), "Første utkast til teksten om butikken, med tre lapper. Ailsa: Four times very, pick better words. Zain: there are many things, and what sound does the floor make? Zain igjen: Why is it hard to explain?"); };
  return ut([{ navn: "Write Back", f: ekvator(),
    laer: ["Bygge et avsnitt som handler om én ting", "Bruke bindeord som viser hva som kommer", "Skille formelt fra uformelt, og skrive en høflig e-post", "Gi og bruke tilbakemeldinger", "Rette egne tekster i flere runder"],
    inn: [
      "Den sjette stemmen har skrevet ned alt før opptaket. Det merkes, særlig på slutten.",
      Spor(6, `Hello, Voice 5. Hello to everybody before her. I've written this down first, because my teacher says that speaking is easy, but being understood is work.

      What can I hear? Goats' bells. A matatu, which is a small bus with loud music and a name. This one is called *No Hurry*. And the wind from the mountain. You'll think I'm making this up, but there's ice on it. The equator goes past our school gate, with a sign and everything, and this morning I was wearing two jumpers.

      People stop at the sign and stand with one foot on each side. A man shows them how water turns one way here and the other way there. He takes money for it. I've watched his hands. It isn't the earth that turns the water. It's his hands.

      School has finished for the year. We get milk there, in small packets, and I miss it more than mathematics. At half past six the sun goes down as if somebody had dropped it. It does that every day, all year. I've never seen a long summer evening. I read about them in books.

      Voice 5, I heard about your roof. My word is for you: *pole*. You say it in two parts, PO-le. We say it when somebody falls, or is ill, or carries something heavy up a hill. It doesn't mean “I did it”. It means “I can see that it's hard”.

      Our science teacher is going home for good after Christmas. She says that where she comes from, they get the new day before almost everybody else. You're going with her.

      I want to finish this properly, the way we do in letters. Yours sincerely –

      No. I nearly said it.`, "goat = geit; bell = bjelle; make up = finne på; ice = is; jumper = genser; earth = jorda; packet = pakke, kartong; drop = slippe, miste; fall = falle; heavy = tung; for good = for godt; properly = skikkelig"),
      Spm("Clues and closings.", ["What does Voice 6 nearly say, and why does he stop?", "<His name. After “Yours sincerely” you write your name, and the first rule of the tape is not to say it.>"], ["The sun goes down at half past six every day, all year. What does that tell you about the place?", "<It must be close to the equator. There, day and night are about twelve hours long all year.> Han sier også rett ut at ekvator går forbi skoleporten, men ikke i hvilket land."], ["“I can see that it's hard.” Who in Synne's story could need that word?", "Åpent. For eksempel: <Mr Rennie, who can't stop doing his round. Synne in her first weeks at school. Synne's dad, who has run out of English. And maybe Moira.>"])
    ],
    del: [
      { navn: "One thing at a time", ferd: ["e8-avsnitt"], antall: [2, 1, 2, 1, 1], inn: [
        "En tekst uten avsnitt er som en butikk der alt ligger i én haug. Varene er der, men ingen orker å lete. Ailsa har skrevet et innlegg til skoleavisa. Legg merke til hvor hun bytter hylle.",
        Les("Buy one stamp", "By Ailsa, for the school newspaper", `Now and then, you should write a letter. First of all, a letter takes time, and the person who gets it knows that. You have found a pen, an envelope and a stamp, and you have thought about one person all the way to the postbox. Nobody has ever done that with a thumb.

        In addition, paper is patient. A message disappears under forty new ones, while a letter lies on the kitchen table and waits. For example, my friend's gran still has the letters that her sister sent in 1971. She can't open the e-mails from 2009, because she has forgotten the password.

        On the other hand, letters are slow, and stamps are expensive. If your house is on fire, please don't write. Letters are for things that can wait. That is why they often say the most important ones.

        In short, keep your phone, but buy one stamp. You'll find out who it's for.`, "stamp = frimerke; envelope = konvolutt; postbox = postkasse (til å sende); thumb = tommel; patient = tålmodig; disappear = forsvinne; password = passord; expensive = dyr; in short = kort sagt"),
        "### Slik er et avsnitt bygd\n\nEtt avsnitt handler om **én ting**. Den første setningen sier hva: Den heter <**topic sentence**>. Så kommer forklaring og eksempler, og til slutt gjerne en setning som runder av. Du kan tenke på det som en hamburger: brød, fyll, brød. Uten fyll er det bare to skiver med påstander.",
        { f: avsnitt(), t: "Det andre avsnittet til Ailsa, litt forkortet." },
        "Prøv dette på en tekst du har skrevet: Les bare den første setningen i hvert avsnitt. Gir de mening sammen? Da henger teksten i hop. I Ailsas tekst får du <Now and then, you should write a letter. In addition, paper is patient. On the other hand, letters are slow. In short, buy one stamp.> Det er hele innlegget på fire linjer.",
        "### Bindeord er skilt langs veien\n\n**Bindeord** (<linking words>) forteller leseren hva som kommer rundt svingen.",
        { tab: [["Skiltet sier", "Bindeord"], ["mer av det samme", "<also, in addition, furthermore, what is more>"], ["motsatt vei", "<but, however, on the other hand, although>"], ["grunn", "<because, since, because of>"], ["følge", "<so, therefore, as a result, that is why>"], ["rekkefølge", "<first, then, after that, finally>"], ["eksempel", "<for example, for instance, such as>"], ["slutt", "<in short, to sum up, in conclusion>"]] },
        Eks("Make a paragraph from these notes: <dogs in the city · walks every day · you meet people · need space>", [{ t: "Finn den ene tingen: <Having a dog in the city is good for you.>" }, { t: "Støtt den: <To begin with, you have to go for a walk every day, even in the rain. In addition, you meet people, because everybody talks to a dog.>" }, { t: "Hva med plassen? Den peker andre veien, så den trenger et skilt: <A big dog needs more space, however.>" }, { t: "Rund av: <So choose a small one, and buy a good coat.>" }]),
        Feil("<It was late, however we stayed.>", "<It was late. **However,** we stayed.> Eller: <It was late, **but** we stayed.>\n\n<However> kan ikke lime sammen to setninger slik <but> kan. Det trenger punktum (eller semikolon) foran seg og komma etter. Det samme gjelder <therefore>.\n\nOg: <because> + setning (<because it rained>), men <because of> + substantiv (<because of the rain>)."),
        "**Vanlig fallgruve:** Alle setningene begynner likt: <I went … I saw … I bought …> Bytt på. Begynn av og til med tid eller sted: <**On Saturday** I went … **Near the door** there was …> Men et bindeord i hver eneste setning blir fort for mye. Skiltene skal stå i svingene, ikke på rett strekning.",
        Regel("Ett avsnitt = én ting. Topic sentence først, så støtte, så avslutning.\n\nTest: Les bare de første setningene.\n\nPunktum foran og komma etter: <However> og <Therefore>.")
      ], oppg: [
        O(1, "Find the topic sentence. Which one should come first?\n\na) You meet people from all over the world. b) Second-hand shops are more interesting than new ones. c) You never know what you will find.", "<b) It says what the whole paragraph is about. The other two are reasons.>"),
        O(2, "Because or because of?\n\na) The match was cancelled … the snow. b) We were late … we missed the bus. c) I love this shop … the smell. d) She laughed … he had two different socks on.", "a) <because of> b) <because> c) <because of> d) <because>"),
        O(3, "One sentence doesn't belong in this paragraph. Which one, and why?\n\n<Old radios are worth repairing. First of all, most of them can be opened with an ordinary screwdriver. In addition, the parts are big enough to see. My cousin plays the drums. As a result, even a beginner can often find the problem.>", "<“My cousin plays the drums.” The paragraph is about why old radios can be repaired, and the cousin has nothing to do with that.>"),
        O(4, "Correct this text. Find four mistakes with linking words, and explain two of them.\n\n<I like the school uniform, however it is itchy. Because of it is the same for everybody, nobody talks about clothes. In the other hand, it is expensive. That is because many buy it second-hand.>", "<I like the school uniform. **However,** it is itchy. **Because** it is the same for everybody, nobody talks about clothes. **On** the other hand, it is expensive. **That is why** many buy it second-hand.> <However> kan ikke binde sammen to setninger med komma. <Because of> kan ikke stå foran en hel setning. <That is because> gir en grunn, men her trengs en følge."),
        W(5, "Should every school teach pupils to repair things? Write three paragraphs (150–180 words): one for, one against, and one with your own opinion. Underline your topic sentences.", "<**Every school should have a repair workshop.** First of all, it saves money. A new zip costs less than a new jacket. In addition, you understand a thing in a different way when you have seen the inside of it. For example, I was afraid of our toaster until I had taken it apart. **On the other hand, the timetable is already full.** If we want something new, we have to take something else away, and nobody can agree on what. Furthermore, tools and teachers cost money, and some things are dangerous to open. **However, I still think that it is a good idea.** It doesn't have to be a subject with grades. One afternoon a month would be enough, with a few old people who know how to do things and a few young ones who want to. In short, we would throw away less, and we would have somebody to talk to while we were doing it.>")
      ] },
      { navn: "Dear Ms McPhee", ferd: ["e8-melding"], antall: [1, 1, 2, 2, 1], inn: [
        "Du går ikke i tøfler på jobbintervju, og du går ikke i dress på stranda. Slik er det med ord også. Hvilke du velger, kommer an på **hvem** som skal lese, og **hvorfor** du skriver. På engelsk heter det <register>.",
        { f: klaer(), t: "Jo lenger til høyre, desto finere klær. De to linjene under må høre sammen." },
        "### Tre ganger samme sak\n\nSynne trenger hjelp til å bære esker. Først skriver hun til en venn, så til sjefen:",
        { f: samtale([["Synne", "<hey! u free sat? got LOADS of boxes to move, need ur arms>"], ["Iben", "<cant im in florø remember??>"], ["Synne", "<omg yes sorry. wrong chat>"]]) },
        { f: epost({ fra: "Synne", til: "Moira McPhee", emne: "Help on Saturday", tekst: `Hi Moira,

        There are eleven boxes left to move on Saturday. Would it be OK if I asked two friends from school to help? We could start at ten.

        Best wishes,
        Synne` }) },
        "Meldingen har små bokstaver, forkortelser og ingen hilsen. Det er ikke feil. Det er *uformelt*, og mellom venner er det helt riktig. E-posten til Moira ligger midt på skalaen: vennlig, men med hele setninger, spørsmål i stedet for ordrer, og en slutt.\n\nSå kommer den ordentlig formelle. En kunde har skrevet til butikken:",
        { f: epost({ fra: "Ian Baird", til: "Second Wind", dato: "19 April", emne: "A lamp", tekst: `Dear Ms McPhee,

        I am writing to you about a lamp that I bought in your shop on Saturday.

        When I got home, I discovered that a spider was living in it. I do not wish to complain about the spider, since my daughter has become very fond of it. Unfortunately, however, the lamp does not work. Could you please tell me whether it can be repaired?

        I look forward to hearing from you.

        Yours sincerely,
        Ian Baird` }) },
        "### Delene i en formell e-post",
        { tab: [["Del", "Slik", "Pass på"], ["Emne", "<A lamp>", "kort og tydelig"], ["Åpning", "<Dear Ms McPhee,>", "etternavn, ikke fornavn"], ["Grunn", "<I am writing to you about …>", "i første setning"], ["Saken", "<Could you please …?>", "spør, ikke gi ordre"], ["Siste linje", "<I look forward to hearing from you.>", "<to> + <-ing>"], ["Slutt", "<Yours sincerely,>", "stor Y, liten s"]] },
        "Dagen etter svarte Moira.",
        { f: epost({ fra: "Second Wind", til: "Ian Baird", dato: "20 April", emne: "Re: A lamp", tekst: `Dear Mr Baird,

        Thank you for your e-mail. I apologise for the lamp, but not for the spider.

        We have a young man here who can repair almost anything, and he will be in the shop on Saturday from ten o'clock. Please bring the lamp, the receipt and, if possible, your daughter. I am afraid that the spider will have to stay at home. We have several of our own.

        If you would prefer to have your money back, please let me know.

        Yours sincerely,
        Moira McPhee
        Shop Manager` }) },
        "Merk at formelt ikke er det samme som kjedelig. Moira er morsom hele veien, men hun gjør det med hele setninger, uten sammentrekninger og uten utropstegn.",
        "**Ms** (/miz/) kan brukes om alle kvinner, gift eller ugift. <Mrs> og <Miss> bruker du bare når du vet at hun vil ha det. Vet du ikke om mottakeren er <Mr> eller <Ms>, skriver du hele navnet, for eksempel <Dear Sam Reid>.\n\nBritene har en gammel regel for avslutningen: Kan du navnet, skriver du <Yours **sincerely**>. Begynte du med <Dear Sir or Madam>, skriver du <Yours **faithfully**>. I USA er <Sincerely,> vanlig, og <Kind regards,> passer nesten overalt.",
        Feil("<Dear Ian! I want my money back. Answer fast. Hugs, Mia>", "<Dear Mr Baird, I would like to have my money back. I would be grateful for a quick answer. Yours sincerely, Mia Holt>\n\n- Engelsk bruker **komma** etter hilsenen, ikke utropstegn.\n- <I want> virker barnslig eller krevende. <I would like> er det samme på en pen måte.\n- Hold samme tone hele veien. Dress og tøfler på en gang blir rart."),
        "**Midt på skalaen** ligger de fleste du kommer til å skrive til: læreren, treneren, moren til en venn. Da holder det med <Hello Ms Reid,> i åpningen og <Best wishes,> til slutt. Skriv hele setninger, og la smilefjesene bli hjemme til du ser hva den andre bruker. Er du i tvil, velger du ett hakk for formelt. Ingen blir fornærmet av en skjorte.",
        "**Skriver du til en fremmed,** ta med hvem du er og hvorfor du spør, men ikke hjemmeadressen din. Synne, Ailsa og Zain bruker adressen til skoleavisa og lar en lærer lese gjennom først.",
        Regel("Hvem skal lese? Hvorfor skriver jeg?\n\n<Dear Ms …, I am writing to … Could you please …? I look forward to hearing from you. Yours sincerely,>\n\nSamme tone fra start til slutt.")
      ], oppg: [
        O(1, "Friend, or someone you don't know?\n\na) What's up? b) I apologise for the delay. c) Wanna come? d) I would be grateful for your help. e) See ya!", "Venn: a, c, e. En du ikke kjenner: b, d."),
        O(2, "Which closing goes with which opening: <Yours sincerely, / Yours faithfully, / Love,>?\n\na) Dear Sir or Madam, b) Dear Granny, c) Dear Mr Baird,", "a) <Yours faithfully,> b) <Love,> c) <Yours sincerely,>"),
        O(3, "Make these polite.\n\na) Send me the photo. b) I want to know when you open. c) You made a mistake with my ticket. d) Answer me before Friday.", "For eksempel: a) <Could you please send me the photo?> b) <I would like to know when you open. / Could you please tell me when you open?> c) <Unfortunately, there seems to be a mistake with my ticket.> d) <I would be grateful for an answer before Friday.>"),
        O(4, "Moira's e-mail is both formal and funny. Find two things that make it formal and two that make it funny. How does she manage to say sorry without sounding weak?", "For eksempel: Formelt: <“Dear Mr Baird”, “I apologise”, full sentences, no contractions, “if you would prefer to”.> Morsomt: <she doesn't apologise for the spider, the daughter is on the list of things to bring, the shop has several spiders of its own.> <She apologises once, clearly, and then goes straight on to what she can do about it.>"),
        W(4, "Write the same piece of news twice: you have found a stranger's phone on the bus. a) A message to a friend. b) An e-mail to the bus company (60–80 words).", "a) <found a phone on the 38!! cat stickers all over it. what do i do> b) <Dear Sir or Madam, This morning, 4 May, I found a mobile phone on bus number 38 towards the city centre. It was on a seat near the back door. The phone is black, and there are several stickers of cats on the cover. Could you please tell me where I can hand it in? I am at school until three o'clock, but I can come to your office after that. I look forward to hearing from you. Yours faithfully, Emre Dahl>"),
        W(5, "Write a formal e-mail (100–130 words) to someone who can help you find something out: a museum, a football club, an author, a radio station. Say who you are, why you are writing, and ask two clear questions.", "<Dear Ms Reid, My name is Emre, and I am a pupil at a school in Norway. In English class we are writing about sounds that have disappeared, and I have read that your museum has a collection of old telephones. I am writing to ask for your help with two questions. Firstly, when did most homes in Scotland get their first telephone? Secondly, do you have a recording of the sound that the old telephones made when you dialled a number? If so, would it be possible for us to play it in class? We would of course say where we got it from. I would be grateful for any information, even if the answer is no. Thank you for your time. I look forward to hearing from you. Yours sincerely, Emre Dahl>")
      ] },
      { navn: "Draft two", ferd: ["e8-skrive"], antall: [1, 2, 2, 1, 1], inn: [
        "Ingen skriver godt på første forsøk. De som skriver godt, har bare flere forsøk bak seg enn det du får se. Her er Synnes første utkast til en tekst om butikken, med lapper fra vennene:",
        { f: utkast(), t: "<Draft one, with comments.>" },
        Les("What you can hear in our shop", "Draft two, by Synne", `You notice the bell first. It has rung so many times that it has lost its voice, and now it only clicks.

        Then the floor answers. Every board has its own note, and Zain says that he knows who's coming before he looks up. Mr Rennie is three slow notes and a cough. Children are a drum solo.

        Under the floor, the Subway goes past every few minutes, and all the cups on the third shelf say *ting*. Nobody has ever bought those cups. I think they like it here.

        If you stand still between two trains, there's a small sound that you can't find. It might be the pipes. It might be all the things that people gave away, waiting to be useful again.`, "notice = legge merke til; click = klikke; board = planke; note = tone; cough = hoste /kåff/; drum solo = trommesolo; shelf = hylle; pipe = rør; give away (gave) = gi bort; useful = nyttig"),
        Spm("Compare the drafts.", ["What did Synne do with Ailsa's comment? Give an example.", "<She took out every “very” and wrote what you can hear instead: the bell has “lost its voice”, and children are “a drum solo”.>"], ["Zain asked two questions about sounds and reasons. Which one did she answer, and which one did she *not* answer? What happened to that part of the text?", "<She answered the one about the floor. She didn't answer “Why is it hard to explain?”. The whole part about Moira and the tape is gone.>"], ["Is draft two better? Is anything lost?", "Åpent. For eksempel: <The language is much better, and you can hear the shop. But the most important question has disappeared, and nobody in the text can't hear the sounds any more.>"]),
        "### Rett i fire runder\n\nPrøver du å se etter alt på en gang, ser du ingenting. Begynn med det store:",
        { f: runder() },
        "I runde fire leter du etter **én type feil om gangen**. Hvilke typer? Dem du pleier å gjøre. Dette er de vanligste når vi er norske:",
        { tab: [["Let etter", "Feil", "Riktig"], ["<-s> med <he/she/it>", "<she live>", "<she lives>"], ["<there is/are>", "<there is many>", "<there are many>"], ["riktig fortid", "<I have seen it yesterday>", "<I saw it yesterday>"], ["store bokstaver", "<norwegian, monday, i>", "<Norwegian, Monday, I>"], ["<their/there/they're>", "<there dog>", "<their dog>"], ["ordstilling", "<Then went we>", "<Then we went>"]] },
        "### Presise ord slår *very*\n\n<Very> er en krykke. Ofte finnes det ett ord som gjør jobben alene:",
        { tab: [["I stedet for", "Prøv", "I stedet for", "Prøv"], ["<very tired>", "<exhausted>", "<very small>", "<tiny>"], ["<very cold>", "<freezing>", "<very big>", "<enormous>"], ["<very angry>", "<furious>", "<very hungry>", "<starving>"], ["<very good>", "<excellent>", "<very scared>", "<terrified>"]] },
        "<Exhausted> betyr alt «helt utslitt». Derfor sier vi ikke <very exhausted>, men gjerne <**completely** exhausted>.",
        "### Å gi og få tilbakemelding\n\nEn god lapp har tre deler: **noe som virker**, **et spørsmål** og **et forslag**. <I love the drum solo. Who is Mr Rennie? Maybe you could tell us that he used to be a postman?> «Bra!» hjelper ingen, og «dårlig» hjelper enda mindre.\n\nFår du en tilbakemelding, bestemmer du selv hva du gjør med den. Men kjenn etter når et spørsmål gjør deg litt irritert. Det er ofte det viktigste av dem.",
        Regel("Innhold, rekkefølge, setninger, språk: én runde til hver.\n\nI språkrunden: én type feil om gangen.\n\nTilbakemelding = noe som virker + et spørsmål + et forslag.")
      ], oppg: [
        O(1, "Replace <very> + adjective with one word.\n\na) I was very tired after the match. b) The soup was very good. c) The room was very small. d) Dad was very angry about the bike.", "For eksempel: a) <exhausted> b) <delicious> eller <excellent> c) <tiny> d) <furious>"),
        O(2, "Look for one kind of mistake only: verbs with <he, she, it>. Find five and correct them.\n\n<My sister work in a bakery. She get up at four and go to bed at eight. Her boyfriend don't see her much, but he always eat well.>", "<My sister **works** in a bakery. She **gets** up at four and **goes** to bed at eight. Her boyfriend **doesn't** see her much, but he always **eats** well.>"),
        O(3, "The sentences all begin in the same way. Rewrite them as three or four sentences that begin differently.\n\n<I woke up late. I ran to the bus. I had forgotten my shoes. I had my slippers on. I met my teacher.>", "For eksempel: <On Tuesday I woke up late and ran to the bus. Halfway there, I noticed that I still had my slippers on. That was when I met my teacher.>"),
        O(4, "Write a useful comment on this text: one thing that works, one question and one suggestion.\n\n<My grandfather's boat is called Else. It is very old. We go out every summer. It is nice. One time the engine stopped and we had to row for three hours and nobody said anything.>", "For eksempel: <I like the ending, with three hours of rowing and nobody saying anything. Who was Else? Maybe you could start with the engine that stops, and take out “It is nice”, because the last sentence shows it better.>"),
        W(5, "Write about a place you know well through its sounds (100 words). Give it to someone and ask for a comment with three parts. Then write draft two, and add two sentences about what you changed and why.", "<**Draft two.** My grandmother's kitchen has a clock that is always late. You hear it before you come in, tock, tock, like someone walking upstairs in slippers. The tap adds a drop when it feels like it. The fridge hums the same note all day, and when it stops, everybody looks up. On Sundays the radio talks to itself while the potatoes knock on the lid and ask to come out. My grandmother hums too, but only when she thinks that she is alone. I stand in the hall with my shoes in my hand and wait for the end of the song. **What I changed:** I took out “It is very cosy”, because a friend asked me what cosy sounds like. I also moved my grandmother to the end, since she is the most important sound.>")
      ] },
      { navn: "Rewind: One foot on each side", inn: [
        Les("Fourteen e-mails", "Synne's story, part 10. Saturday 15 May", `Track 6 took us one afternoon. There aren't many places with both goats and ice on the equator. The mountain is Mount Kenya, and near a town called Nanyuki the road crosses the equator beside a big sign. There really are men there who turn the water with their hands.

        We've also written fourteen e-mails, two letters and one very long text message, and the answers have begun to come.

        Carol was first. She had played Track 4 at a town meeting. “That's Dale,” said eleven people at once. Dale drives the snowplough. He didn't know that anybody was looking for him.

        Dale remembered the motel. The motel remembered a nephew. And on Thursday there was an e-mail from a man in Mumbai who builds recording studios.

        “So everybody on the tape knows the next one,” said Zain. “It's a chain. We just have to pull.”

        “Then there are only two links missing,” said Ailsa. “Voice 2, because nobody can find that nurse. And Voice 1. I've asked the library, two radio stations and a man with a podcast about trains. Nobody knows her.”

        Moira had come in with a parcel. She had seen the end of that. “Nobody knows who?” she said.

        “Just a girl,” I said. “It's a long story.”

        “I like long stories,” said Moira. She waited for a moment. Then she put down the parcel, turned the sign on the door and went out in the rain.

        I had to fill in the log. The word from Track 6 is *pole*. I wrote it down very neatly: *I can see that it's hard.* I just didn't see who it was for.`, "cross = krysse; at once = på en gang; snowplough = snøplog, brøytebil; nephew = nevø; chain = kjede; pull = dra; missing = savnet, som mangler; neatly = pent, ryddig"),
        { f: epost({ fra: "Rohan Desai, Mumbai", til: "Synne, Ailsa and Zain", dato: "13 May", emne: "Preponed", tekst: `Dear Synne, Ailsa and Zain,

        Your e-mail arrived at 6.40 this morning, and I have decided to prepone my answer. I should be at work.

        Yes, that is me on the roof. My mother has listened to it four times. She is not interested in what I say. She wants to hear the radio.

        My father retired long ago, but he would like you to know that his lunch was lost only once in thirty-one years.

        You may use my name. In return, please tell me one thing. I have wondered about it since 1988. The girl with the rain, the one who never stopped talking: did she ever get her answers?

        Yours sincerely,
        Rohan Desai` }) },
        { f: samtale([["Dale", "<Hi kids. Dale here, Carol gave me the number. Yep thats my voice. Wow I sound about 6>"], ["Dale", "<Mom still says uff da. Shes 81>"], ["Dale", "<The sign's fixed now. Kinda miss the D>"]]) },
        "### Ord og bilde deler jobben\n\nTil skoleavisa lager de tre en hel side om spor 6, med kart, bilde og tekst. Det er en **sammensatt tekst**, og da skal hver del gjøre sin egen jobb.\n\n- **Bildet** viser det som er tungt å forklare: hvor det er, hvor stort det er, hvordan det ser ut.\n- **Bildeteksten** (<caption>) sier hvem, når og hvorfor: <Dad's boat, drawn on a price tag in March>, ikke bare <A boat>.\n- **Overskriften** (<heading>) sier hva alt sammen handler om.\n\nDekk til bildet, og les resten. Savner du ingenting, var bildet bare pynt.",
        { f: rute(6), t: "Jamaica (5) til Kenya (6). På kartet er det bare en kort vei igjen til kysten i øst, og så et helt hav." },
        { f: logg("15 May", [["We know", "Voice 3 is Rohan Desai in Mumbai. Voice 4 is Dale Lund in Cooke City."], ["We know", "Voice 6 lived near Nanyuki in Kenya in December 1988."], ["We think", "Track 7 was recorded where the new day begins."], ["We wonder", "Where is Voice 1? Did she ever get her answers?"], ["The word", "pole: I can see that it's hard"]]) },
        "### Tre slags *sorry*\n\nPå swahili finnes det ett ord for å be om unnskyldning (<samahani>) og et annet for å vise medfølelse (<pole>, uttalt omtrent /PÅ-leh/). Vil du si det sterkere, sier du <pole sana>, der <sana> betyr «veldig». Engelsk bruker <sorry> til begge deler, og til noe tredje i tillegg:",
        { tab: [["Engelsk", "Betyr", "Norsk"], ["<I'm sorry I broke your cup.>", "det var min feil", "unnskyld, beklager"], ["<I'm sorry about your grandad.>", "jeg føler med deg", "kondolerer, så leit"], ["<Sorry?>", "jeg hørte ikke", "hva sa du?"]] },
        "Når noen har det vondt, trenger du ikke mange ord på engelsk heller: <I'm so sorry to hear that.> Så kan du tilby noe bestemt: <Shall I bring your homework?> Det hjelper mer enn <Let me know if you need anything>, for da må den andre be om det selv.",
        Note("Vannet snur ikke ved skiltet. Jordrotasjonen påvirker vinder og havstrømmer, men i ei lita bøtte er virkningen altfor svak til å merkes, og rett ved ekvator er den omtrent null. Det som bestemmer retningen, er hvordan vannet blir helt oppi. En <matatu> er en minibuss i Kenya. Mange av dem har egne navn og er malt med bilder.")
      ], oppg: [
        O(1, "Test deg selv. Formal or informal?\n\na) Rohan's e-mail b) Dale's messages c) Ailsa's article d) “I should be at work.”", "a) <formal, but friendly> b) <informal> c) <quite formal: full sentences and linking words> d) Setningen er nøytral. Den kan stå i begge deler."),
        O(2, "Rewrite Dale's three messages in full sentences with correct punctuation and capital letters.", "<Hi, kids. This is Dale. Carol gave me the number. Yes, that's my voice. I sound as if I'm six. / Mom still says “uff da”. She's 81. / The sign has been repaired now. I miss the D a little.>"),
        O(3, "Which <sorry> is it: apology, sympathy or “say it again”? Write what you would say in Norwegian.\n\na) Sorry I'm late. b) Sorry, was that fifteen or fifty? c) I'm sorry about your cat. d) We're sorry, the lift is out of order.", "a) <apology>: Beklager at jeg er sein. b) <say it again>: Hva sa du? c) <sympathy>: Så leit med katten din. d) <apology>: Beklager, heisen er ute av drift."),
        W(4, "Plan a page about the place where you live: a heading, a map or a drawing, a picture with a caption, and a text of 80–100 words. Each part must say something that the others don't.", "<Heading: The bus that turns round. Map: the last stop, the shop, the fjord. Picture: an empty bus with its lights on. Caption: Bus 14, one evening in November. Arne, the driver, is having his coffee. Text: The road ends here, so the bus has to turn round. It does that eleven times a day. Between four and ten past four it is our café, because it's warm and it isn't going anywhere yet. Arne knows who has got a new dog and who has failed a maths test. Nobody planned it. The council says that the stop will move to the main road next year. Then the bus will save three minutes, and we will lose six.>"),
        O(4, "Rohan asks: “Did she ever get her answers?” The three friends can't answer yet. Write their short, honest and polite reply (60–80 words).", "For eksempel: <Dear Mr Desai, Thank you very much for your kind e-mail. Please tell your mother that we have found the song she can hear, and tell your father that we are impressed. We do not know if the girl ever got her answers. The other side of the tape seems to be empty, and nobody we have asked knows who she is. We have not given up, however. We will write again as soon as we know more. Yours sincerely, Synne, Ailsa and Zain>"),
        W(5, "Write a real letter or e-mail (100–150 words) to someone who has done something for you that you never thanked them for. You decide whether to send it. Write one draft, go through the four rounds, and hand in both.", "<Dear Mr Aas, You probably don't remember me. I was the boy who was sick on the ski trip in Year 4. You drove me home in your own car, and you didn't say anything about the smell. Instead you told me about the time you fell asleep at your own wedding. I laughed so much that I forgot to be ashamed. The next day nobody at school knew. I understood much later that you must have asked the others not to mention it. I never thanked you, because I thought that you hadn't noticed how embarrassed I was. Now I think that you noticed everything. So: thank you. I hope that the car smells better now. Best wishes, Kasper>")
      ] }
    ],
    sam: [
      "**Avsnitt:** Én ting om gangen: <topic sentence>, støtte, avslutning.",
      "**Bindeord** viser hva som kommer: <in addition, however, therefore, for example, in short>.",
      "Punktum foran <However,> og komma etter. <Because> + setning, <because of> + substantiv.",
      "**Formelt:** <Dear Ms …, I am writing to … Could you please …? Yours sincerely,>",
      "**Uformelt** er riktig mellom venner. Hold samme tone hele veien.",
      "**Skriv, og rett etterpå:** innhold, rekkefølge, setninger, språk.",
      "**Presise ord** slår <very>: <exhausted, tiny, furious, freezing>.",
      "**Sammensatt tekst:** Overskrift, bilde og bildetekst sier hver sin del.",
      "**Tilbakemelding:** noe som virker, et spørsmål og et forslag."
    ], samf: hoyt(["What should the first sentence of a paragraph do?", "Name five linking words and say what each of them signals.", "How do you begin and end an e-mail to someone you don't know?", "Say it politely: “Give me the key.”", "What are the four rounds when you improve a text?", "Explain the word pole to someone who hasn't read this chapter."]) }
  ]);
}];
