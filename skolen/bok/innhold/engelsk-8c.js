/* Engelsk 8, kapittel 2: When Was That? Presens, fortid, perfektum, framtid og samsvar mellom subjekt og verb. */
BOKER["engelsk-8"].mer = [...(BOKER["engelsk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, LYSGRAA, KREM, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, p, s, c, el, r, g, tx, fig, pil, melkeflaske, DOODLE, rute, logg, samtale, hoyt, setning, boks, en, HODE, Les, Spor, Spm, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-8"].verktoy();
  /* ---------- Figurer ---------- */
  // Tidslinje. rader: { t: setningen, d: tegning på linja }. x: 60 er langt tilbake, NAA er nå, 860 er framtida
  const NAA = 560;
  const tl = (rader, alt, { maks } = {}) => { const H = 104, h = 60 + rader.length * H; return fig(900, h, r(0, 0, 900, h, "#f6f7f9") + tx(70, 30, "before", { s: 19, f: GRAA, a: "start", v: 600 }) + tx(NAA, 30, "now", { s: 19, f: FAG, v: 800 }) + tx(840, 30, "later", { s: 19, f: GRAA, a: "end", v: 600 }) + s(`M${NAA} 40V${h - 14}`, FAG, 3, 'stroke-dasharray="3 9"') + rader.map((q, i) => { const y = 46 + i * H; return tx(60, y + 34, q.t, { s: 25, a: "start", v: 700, u: 'paint-order="stroke" stroke="#f6f7f9" stroke-width="7"' }) + s(`M60 ${y + 68}H850`, "#b9c1cc", 3) + q.d(y + 68); }).join(""), alt, maks || 820); };
  const prikk = (x, f = BLAA, R = 11) => y => c(x, y, R, f), bar = (a, b, f = TEAL, h = 20) => y => r(a, y - h / 2, b - a, h, f, 4), flere = (...l) => y => l.map(q => q(y)).join("");
  const naaAlltid = () => tl([{ t: "Zain mends radios.", d: flere(...[100, 190, 280, 370, 460, 560, 650, 740, 830].map(x => prikk(x))) }, { t: "Zain is mending a radio.", d: bar(490, 640) }], "To tidslinjer. Zain mends radios: mange prikker, før, nå og senere. Zain is mending a radio: en kort strek rundt nå.");
  const bakgrunn = () => tl([{ t: "We were listening when it snapped.", d: flere(bar(80, 330), y => s(`M270 ${y - 24}L258 ${y - 2}H282L270 ${y + 22}`, RUST, 6) + tx(292, y + 32, "the tape snapped", { s: 19, f: RUST, a: "start" })) }], "Tidslinje. En lang strek viser det som var i gang: we were listening. Et lyn viser det korte som avbrøt: the tape snapped.");
  const doraBroa = () => tl([{ t: "She moved to Glasgow in 1968.", d: flere(prikk(150, RUST, 13), y => r(196, y - 26, 26, 52, "#8a6748", 2) + c(216, y + 2, 3, SENNEP) + tx(236, y + 32, "closed door", { s: 18, f: RUST, a: "start" })) }, { t: "She has lived here since 1968.", d: flere(prikk(150, TEAL, 13), y => s(`M150 ${y}Q355 ${y - 34} ${NAA} ${y}`, TEAL, 8), prikk(NAA, TEAL, 13), y => tx(600, y + 34, "a bridge to now", { s: 18, f: TEAL, a: "start" })) }], "To tidslinjer. She moved to Glasgow in 1968: en prikk og en lukket dør. She has lived here since 1968: en bro fra 1968 fram til nå.");
  const trapp = () => { const l = [["It leaves at 9.40.", "timetable", BLAA], ["I'm meeting Zain at ten.", "arranged", TEAL], ["We're going to fix it.", "plan", SENNEP], ["I'll carry that.", "decided now", RUST]]; return fig(900, 330, r(0, 0, 900, 330, "#f6f7f9") + l.map(([t, n, f], i) => { const h = 210 - i * 50, x = 20 + i * 217; return r(x, 262 - h, 207, h, f, 5) + tx(x + 103, 262 - h - 14, n, { s: 23, f, v: 800 }) + tx(x + 103, 292, t.split(" ").slice(0, Math.ceil(t.split(" ").length / 2)).join(" "), { s: 20, v: 650 }) + tx(x + 103, 317, t.split(" ").slice(Math.ceil(t.split(" ").length / 2)).join(" "), { s: 20, v: 650 }); }).join("") + tx(446, 34, "how fixed is it?", { s: 20, f: GRAA, v: 600 }), "Fire søyler, fra det sikreste til det løseste: timetable, It leaves at 9.40. Arranged, I'm meeting Zain at ten. Plan, We're going to fix it. Decided now, I'll carry that."); };
  const kjerne = () => setning([[["One", FAG, "kjernen"], ["of the voices", LYSGRAA, "pynt"], ["is", FAG, "verbet"], ["funny.", HVIT, ""]], [["The people", TEAL, "kjernen"], ["on the tape", LYSGRAA, "pynt"], ["are", TEAL, "verbet"], ["fourteen.", HVIT, ""]]], { alt: "One of the voices is funny: kjernen er one. The people on the tape are fourteen: kjernen er people." });
  // Melkeflaska med bursdagen til byen
  const flaska = () => fig(640, 400, r(0, 0, 640, 400, "#dfe7ec") + r(0, 330, 640, 70, "#b9a182") + p("M270 60H330V96Q372 122 372 176V326Q372 348 350 348H250Q228 348 228 326V176Q228 122 270 96Z", "#fdfdfa") + r(262, 44, 76, 22, GRONN, 5) + tx(300, 190, "988", { s: 40, f: GRONN, v: 800 }) + s("M258 208H342", GRONN, 4) + tx(300, 250, "1988", { s: 40, f: GRONN, v: 800 }) + tx(300, 292, "HAPPY", { s: 20, f: GRONN }) + tx(300, 316, "BIRTHDAY", { s: 20, f: GRONN }) + c(478, 292, 56, "#b8bec8") + c(478, 292, 47, "#cdd3db") + tx(478, 306, "50p", { s: 38, v: 800 }), "En melkeflaske med årstallene 988 og 1988 og Happy birthday, og en 50-pence-mynt.", 480);
  const lapp = l => boks(l.map(q => `<p style="margin:.18em 0">${T(en(q))}</p>`).join(""), { bunn: "#fffdf6", kant: SENNEP });
  return ut([{ navn: "When Was That?", f: flaska(),
    laer: ["Velge mellom «hun spiller» på to måter: <she plays> og <she's playing>", "Fortelle hva som skjedde, og hva som var i gang", "Bruke <have seen> når fortiden henger sammen med nå", "Snakke om planer, løfter og spådommer", "Få verbet til å passe til subjektet"],
    inn: [
      "Den andre stemmen svarer den første. Se etter når ting skjer: Hva er alltid sant, hva pågår mens båndet går, og hva er allerede over? Verbene avslører det. Og se på flaska over her. Den er et spor.",
      Spor(2, `Hello, Scotland. I know it's Scotland, because you said “wee” and “dreich” in the same minute. I'm going to be more careful.

      I'm sitting on the stairs, because it's the only place in this house where nobody is talking. There are seven of us. What can I hear? A foghorn, out in the bay. Gulls. My brother is practising the tin whistle in the bathroom. He says it sounds better in there. It doesn't sound better anywhere.

      Our city is having a birthday this year. It's a thousand years old, or that's what they say. They're putting it on the milk bottles, and they're even making a new fifty-pence coin. My history teacher goes red in the face when you mention it. He says that the Vikings were living here more than a hundred years before that. But nobody has ever cancelled a party because of a history teacher.

      My word is *banjaxed*. It means broken, and not just a little. A bike with a flat tyre isn't banjaxed. My uncle's car is banjaxed. It was going up a hill when it –

      Oh. The lights have gone out. I'm in the dark now, and the tape is running on batteries. Can you hear how quiet it is? Even the whistle has stopped.

      I'm sending you to my aunt. She's a nurse, and she has worked in a very hot country since 1979. She knows a boy in her street who takes radios apart. I'll wait for the answers. Goodbye, tape. You're going to see more of the world than I have.`, "careful = forsiktig; stairs = trapp; foghorn = tåkelur; bay = bukt; gull = måke; tin whistle = blikkfløyte; coin = mynt; mention = nevne; cancel = avlyse; flat tyre = punktert dekk (USA: tire); banjaxed = helt ødelagt (irsk); nurse = sykepleier; take apart = skru fra hverandre"),
      Spm("Let etter spor.", ["Where is the speaker sitting, and why there?", "<On the stairs, because it's the only quiet place in the house.>"], ["Which clues tell you about the city? Find at least three.", "<It's by the sea (a foghorn, a bay, gulls). It is celebrating a thousand years in 1988. The Vikings lived there. They use pence, and people play the tin whistle.>"], ["Why does the history teacher go red in the face?", "<Because he thinks that the city is older than a thousand years.>"])
    ],
    del: [
      { navn: "Now or always?", ferd: ["e8-presens"], antall: [1, 1, 1, 1, 0], inn: [
        "«Broren min øver på fløyte.» Er det en vane, eller holder han på akkurat nå? På norsk må du spørre. På engelsk hører du det på verbet.",
        Les("Wednesday, live", "A voice message from Synne to her dad", `Hi Dad! You asked what the Repair Club *is*, so I'm going to show you.

        We meet every Wednesday in the art room. People bring things that don't work, and we try to help. We don't always win. Last week a toaster won.

        Right now, two girls from S1 are taking a clock apart. They look very happy, and the clock doesn't. Ailsa is drinking tea and writing a label that says NOT DEAD YET. Zain usually talks all the time, but today he isn't saying a word. He's sitting with headphones on, and he's writing down every sound on Track 2.

        I love this place. Nobody asks how good you are. They ask what you need.

        I have to go. Something is smoking, and I don't think it belongs to us.`, "repair = reparasjon, reparere; art room = tegnesal; toaster = brødrister; label = merkelapp; headphones = hodetelefoner; smoke = ryke; belong to = tilhøre"),
        { f: naaAlltid(), t: "<Zain mends radios.> = en vane. <Zain is mending a radio.> = det pågår." },
        "### To former for nåtid\n\n**Enkel presens** (<he mends>) er for vaner, fakta og det som alltid gjelder. Ord som <usually, always, every day, never> peker hit.\n\n**Samtidsform** (<he is mending>) er for det som er i gang, akkurat nå eller for tiden. Den har alltid to deler: <am/is/are> + verbet med <-ing>. Ord som <now, at the moment, today, look!> peker hit.",
        { tab: [["", "Vane og fakta", "I gang nå"], ["Påstand", "<She **plays** chess.>", "<She **is playing** chess.>"], ["Nekting", "<She **doesn't play** chess.>", "<She **isn't playing** chess.>"], ["Spørsmål", "<**Does** she **play** chess?>", "<**Is** she **playing** chess?>"]], t: "Er <does> med, har <does> tatt med seg s-en. Verbet står uten." },
        "### Verb som liker å stå stille\n\nNoen verb forteller ikke om en handling, men om en **tilstand**: noe du mener, eier, vet eller føler. De tar som regel ikke <-ing>, selv om det gjelder akkurat nå:\n\n<know, understand, believe, need, want, like, love, hate, belong, own, mean, seem>\n\nDerfor sier Synne <I love this place> og ikke <I'm loving this place>. I reklame og på nettet ser du regelen brutt med vilje, fordi det høres mer i gang ut. I en skoletekst skriver du <I love>.",
        Feil("<He play the drums. She don't like it. I am not understanding. What you are doing?>", "<He **plays** the drums. She **doesn't** like it. I **don't understand**. What **are you** doing?>\n\nHusk s-en etter <he, she> og <it>. I spørsmål bytter <are> og <you> plass."),
        Eks("Skal det være <reads> eller <is reading>? <Shh! Ailsa ____.> og <Ailsa ____ two books a week.>", [{ t: "Første setning: <Shh!> sier du når noe pågår akkurat nå. Altså <**is reading**>." }, { t: "Andre setning: <two books a week> er en vane. Altså enkel presens." }, { t: "Hvem? <Ailsa> = <she>. Da må s-en på: <**reads**>." }]),
        Regel("Vane eller fakta: <she **plays**>. I gang nå: <she **is playing**>.\n\nTilstand (<know, like, want, belong>): bruk enkel presens.\n\n<He, she, it> tar s. I spørsmål og nekting ligger s-en i <does>.")
      ], oppg: [
        O(1, "Fill in the right form of the verb.\n\na) My sister ____ in a hospital. (work) b) Look! It ____. (snow) c) We ____ PE on Tuesdays. (have) d) Be quiet, the baby ____. (sleep)", "a) <works> b) <is snowing> c) <have> d) <is sleeping>"),
        O(2, "Make questions.\n\na) They play football every day. b) She's waiting for the bus. c) He knows the answer. d) You're listening to me.", "a) <Do they play football every day?> b) <Is she waiting for the bus?> c) <Does he know the answer?> d) <Are you listening to me?>"),
        O(3, "Rett feilene. Det er én i hver setning.\n\na) <I'm not believing you.> b) <Does he likes rap?> c) <The bus don't stop here.> d) <She studys Spanish.> e) <Why you are laughing?>", "a) <I **don't believe** you.> b) <Does he **like** rap?> c) <The bus **doesn't** stop here.> d) <She **studies** Spanish.> e) <Why **are you** laughing?>"),
        O(3, "What's the difference?\n\na) <Zain lives with his gran.> / <Zain is living with his gran.> b) <What do you do?> / <What are you doing?>", "a) Den første er fast. Den andre er midlertidig, for eksempel mens foreldrene pusser opp. b) <What do you do?> betyr «Hva jobber du med?». <What are you doing?> betyr «Hva holder du på med akkurat nå?»"),
        W(4, "Look out of a window or around the room you're in. Write six sentences: three about what is happening now, and three about what usually happens here.", "<A man is walking a dog. It's pulling him towards a tree. Two boys are carrying a sofa. People usually hurry past here on their way to work. The bus stops at ten past every hour. Nobody normally carries furniture.>"),
        O(5, "Read “Wednesday, live” again. Find two sentences with a state verb (tilstandsverb). Then explain, in Norwegian or English, why Synne writes “They look very happy” and not “They're looking very happy”.", "<I love this place. They ask what you need. I don't think it belongs to us.> (også <look>). <Look> betyr her «se ut som» og beskriver en tilstand. Betyr det «se på», er det en handling: <They're looking at the clock.>")
      ] },
      { navn: "We were listening when …", ferd: ["e8-fortid"], antall: [1, 1, 1, 1, 0], inn: [
        "Den verste lyden på et opptak er ingen lyd. Synne skrev ned hva som skjedde den onsdagen, mens hun fortsatt var skjelven.",
        Les("The day the tape snapped", "Synne's story, part 3", `We were listening to Track 2 for the third time when the player made a noise like a cat. Then it went quiet.

        Zain didn't shout. He put up one hand, as if somebody was sleeping, and pressed STOP. He opened the lid. The tape was hanging out in two long brown threads. It had snapped in the middle of the word “banjaxed”.

        Nobody laughed. Then everybody did.

        He laid the cassette on a clean towel, took out five tiny screws and lifted off one side. I held the lamp. Ailsa held her breath. He cut both ends with a razor blade, at the same angle. While he was cutting, the bell rang for the end of school, and none of us moved. He pushed the ends together until they touched, put a small piece of splicing tape on the back, and pressed it down with his thumbnail.

        “It's thirty-nine years old,” he said, “and I've just cut it with a knife.”

        He wound it back with a pencil. He closed the case. We pressed PLAY.

        “– banj*axed*,” said the voice on the stairs, with a tiny click in the middle, and went on.

        On Saturday I told Moira about it. She was sorting a box of old records. She had picked out all the hip-hop and put it under the counter. “These aren't for sale,” she said. “What was on it, then, this tape of yours?”

        But then a customer came in, and I never answered.`, "snap = ryke; lid = lokk; thread = tråd; screw = skrue; lift = løfte; hold your breath = holde pusten; razor blade = barberblad; angle = vinkel; splicing tape = skjøteteip; thumbnail = tommelnegl; wind (wound) = spole /waind, waund/; click = klikk; sort = sortere; record = plate; for sale = til salgs"),
        Spm(["Hva skjer, og hva er i gang, i den første setningen?", "I gang: <we were listening>. Skjer: <the player made a noise>."], ["Why did everybody laugh?", "<Because the tape broke in the middle of a word that means “broken”.>"], ["What does Moira do with the hip-hop records? What could that tell you about her?", "<She keeps them for herself. Maybe she loved that music when she was young.>"]),
        { f: bakgrunn(), t: "Den lange streken er bakgrunnen. Lynet er det korte som bryter inn." },
        "### To slags fortid\n\n**Enkel fortid** (<snapped, held, laughed>) er for det som skjedde, det ene etter det andre. Den driver fortellingen framover.\n\n**Was/were + -ing** (<was cutting>) er for det som var i gang da noe annet skjedde. Den maler bakgrunnen.\n\nBindeordene hjelper deg: Etter <**while**> kommer gjerne det som var i gang. Etter <**when**> kommer gjerne det korte som avbryter.",
        "### Uregelmessige verb i grupper\n\nDe vanligste verbene er uregelmessige. Lær dem i grupper etter lyden, så er det færre å huske:",
        { tab: [["Mønster", "Eksempler (nå, fortid, tredje form)"], ["i, a, u", "<sing, sang, sung; begin, began, begun; ring, rang, rung>"], ["alle like", "<cut, cut, cut; put, put, put; shut, shut, shut>"], ["-ought, -aught", "<bring, brought, brought; think, thought, thought; teach, taught, taught>"], ["-ow, -ew, -own", "<know, knew, known; grow, grew, grown; throw, threw, thrown>"], ["to like", "<hold, held, held; feel, felt, felt; find, found, found>"], ["-en", "<break, broke, broken; choose, chose, chosen; steal, stole, stolen>"]] },
        Feil("<Did you saw it? We didn't knew. It breaked while we was listening.>", "<Did you **see** it? We didn't **know**. It **broke** while we **were** listening.>\n\nFortiden vises bare én gang. Er <did> med, har <did> tatt den, og verbet står i grunnform."),
        Note("Kompaktkassetten kom på markedet i 1963 og var opprinnelig tenkt til diktering, altså å snakke inn beskjeder. Folk skjønte snart at de kunne ta opp musikk fra radioen med den. En C90 har 90 minutter, 45 på hver side. Når båndet tok slutt på side A, måtte du snu den."),
        Regel("Det som skjedde: <the tape **snapped**>. Det som var i gang: <we **were listening**>.\n\n<While> + i gang. <When> + det korte.\n\nEtter <did> og <didn't> kommer grunnformen.")
      ], oppg: [
        O(1, "Write the past form.\n\na) bring b) hold c) choose d) begin e) throw f) put", "a) <brought> b) <held> c) <chose> d) <began> e) <threw> f) <put>"),
        O(2, "Fill in <when> or <while>.\n\na) ____ I was walking home, I found a glove. b) We were eating ____ the phone rang. c) ____ the lights went out, everybody screamed. d) Somebody took my bike ____ I was in the shop.", "a) <While> b) <when> c) <When> d) <while> (I a) og d) kan du også bruke <when>. Da viser <was walking> og <was in the shop> hva som var i gang.)"),
        O(3, "Put the verbs in the right past form.\n\nIt ____ (rain), and people ____ (run) for the bus. I ____ (wait) under a tree when a man ____ (stop) and ____ (give) me his umbrella. He ____ (not say) a word. When I ____ (look up), he ____ (cross) the street in the rain, and he ____ (smile).", "<was raining, were running, was waiting, stopped, gave, didn't say, looked up, was crossing, was smiling>"),
        O(4, "Zain cut the tape, but he didn't break it. Explain step by step how he repaired it. Write 6–8 sentences in the past, and use <first, then, while, after that> and <finally>.", "For eksempel: <First he laid the cassette on a towel and took out the screws. Then he lifted off one side. While Synne was holding the lamp, he cut both ends. After that he pushed them together and put splicing tape on the back. He pressed it down with his thumbnail. Finally he wound the tape back with a pencil and closed the case.>"),
        O(4, "Hva er galt? Forklar regelen for hver setning.\n\na) <He didn't went home.> b) <I was knowing the answer.> c) <While I cooked, the phone was ringing.>", "a) Etter <didn't> skal verbet stå i grunnform: <He didn't **go** home.> b) <Know> er et tilstandsverb: <I **knew** the answer.> c) Bakgrunnen og avbrytelsen har byttet plass: <While I **was cooking**, the phone **rang**.>"),
        W(5, "Tell the story of something that broke: a cup, a phone, a tent, a plan. Write 100–150 words. Start in the middle of the action with something that was going on. Use at least four irregular verbs.", "<I was singing when the tent fell. It wasn't my singing, my brother said, but I saw his face. We were camping by a lake, and the wind had other plans. Dad held one end of the roof. Mum threw herself on the sleeping bags. For ten minutes we fought the tent, and the tent won. Then we lay under it like four sausages in a pan, and somebody began to laugh. In the morning the lake was quite flat. A man from the next tent came over with coffee. “We heard you last night,” he said. “Great show.”>")
      ] },
      { navn: "Have you ever …?", ferd: ["e8-perfektum"], antall: [1, 1, 1, 1, 0], inn: [
        "Zain har ikke lært å reparere kassetter på nettet. Han har lært det av bestemoren sin. Ailsa intervjuet henne til skoleavisen.",
        Les("Ten thousand kilometres of brown tape", "An interview with Zain's grandmother, by Ailsa", `**How long have you lived in Glasgow?**

        I've lived here since 1968. I came in January. I thought that somebody had turned off the sky.

        **Zain says that you've got a suitcase full of cassettes. What's on them?**

        My family. Letters were difficult for us. Our language was the one we spoke at home, and nobody had ever taught us to write it. The telephone cost a week's money. So we talked onto a tape and posted it to my mother in Pakistan, and three weeks later a tape came back. You could hear her bangles. You could hear the goats.

        **Have you listened to them lately?**

        I haven't played them for many years. My brother has asked me to copy them. I've said yes, and I've put it off.

        **Why?**

        On paper you can be polite. On a tape you can hear when somebody is pretending to be happy. We've all grown old, but on the tape nobody has.

        **Have you ever sent a voice message on your phone?**

        Every day! My granddaughter in Leeds has sent me four since breakfast. She thinks that her generation invented it.`, "suitcase = koffert; bangle = armring; goat = geit; lately = i det siste; copy = kopiere; put off = utsette; polite = høflig; pretend = late som; generation = generasjon; invent = finne opp"),
        Note("Intervjuet er oppdiktet, men lydbrevene er virkelige. Mange familier i Storbritannia og Pakistan snakket sammen på kassett fra 1960-tallet til 1980-tallet. Prosjektet <Tape Letters> har samlet slike opptak siden 2018, også i Skottland, og arkivet derfra ligger i nasjonalbiblioteket i Edinburgh."),
        { f: doraBroa(), t: "Enkel fortid er en lukket dør. <Have> + tredje form er en bro fram til nå." },
        "### Dør eller bro?\n\n**Enkel fortid** er en lukket dør. Du sier når det skjedde, og tidspunktet er over: <I **came** in January. She **phoned** yesterday.>\n\n**Have/has + tredje form** er en bro. Noe skjedde før, men det betyr noe nå, eller varer ennå: <I**'ve lived** here since 1968.> (Hun bor her fortsatt.) <I**'ve put** it off.> (Kassettene er fortsatt ikke kopiert.)\n\nDa kan du ikke si når det skjedde. Ser du <yesterday, last week, in 2019> eller <ago>, er døra lukket.",
        "### Der norsk lurer deg\n\nPå norsk kan vi si «Dette bildet har hun malt i 2019». Det går ikke på engelsk, for <in 2019> lukker døra: <She **painted** this picture in 2019.> Når noe varer ennå, er språkene derimot enige: «Jeg har bodd her siden 2015», <I **have lived** here since 2015>. <I live here since 2015> er like galt som «jeg bor her siden 2015».",
        { tab: [["Ord", "Forklaring", "Eksempel"], ["<since>", "når det startet", "<since 1968, since Monday>"], ["<for>", "hvor lenge", "<for 59 years, for two days>"], ["<ever / never>", "noen gang / aldri", "<Have you ever seen snow?>"], ["<already>", "allerede", "<I've already eaten.>"], ["<yet>", "ennå, i spørsmål og nekting", "<I haven't finished yet.>"], ["<just>", "akkurat", "<They've just left.>"]] },
        Feil("<I have seen him yesterday. She is here for three weeks now. Have you ever went to Oslo?>", "<I **saw** him yesterday. She **has been** here for three weeks now. Have you ever **been** to Oslo?>\n\nEtter <have> kommer **tredje form**: <go, went, **gone**> og <be, was, **been**>. <Been to> betyr at du har vært der og kommet tilbake. <Gone to> betyr at du er der ennå."),
        Eks("«Jeg har mistet nøkkelen.» Er det en dør eller en bro?", [{ t: "Betyr det noe nå? Ja, du kommer ikke inn. Det er en bro: <I**'ve lost** my key.>" }, { t: "«Jeg mistet den på bussen i går.» Nå sier du når og hvor. Døra er lukket: <I **lost** it on the bus yesterday.>" }]),
        Regel("Sagt når? → <I **saw** her yesterday.>\n\nBetyr noe nå, eller varer ennå? → <I **have seen** her. I **have known** her since May.>\n\n<Since> = fra når. <For> = hvor lenge.")
      ], oppg: [
        O(1, "Fill in <since> or <for>.\n\na) ____ 2015 b) ____ ten minutes c) ____ my birthday d) ____ a long time e) ____ last summer", "a) <since> b) <for> c) <since> d) <for> e) <since>"),
        O(2, "Choose the right form.\n\na) I (have lost / lost) my phone last night. b) We (have known / knew) each other for six years, and we're still friends. c) She (has written / wrote) three books so far. d) When (have you got / did you get) that jacket?", "a) <lost> b) <have known> c) <has written> d) <did you get>"),
        O(3, "Translate.\n\na) Jeg har aldri sett en bever. b) Vi har bodd i Tromsø i fire år. c) Hun flyttet til Dublin i 2019. d) Har du spist ennå?", "a) <I've never seen a beaver.> b) <We've lived in Tromsø for four years.> c) <She moved to Dublin in 2019.> d) <Have you eaten yet?> (også <Have you already eaten?>)"),
        O(4, "Read the interview again. Find one sentence that is a closed door and one that is a bridge to now. Explain how you can tell.", "For eksempel: <I came in January> er en lukket dør, for hun sier når. <I've lived here since 1968> er en bro, for hun bor der fortsatt."),
        O(4, "Zain's grandmother says: “On a tape you can hear when somebody is pretending to be happy.” What does she mean? Do you think it's true of voice messages too?", "For eksempel: <She means that your voice shows feelings that you can hide in writing. I think it's true. When my friend sends a voice message, I can hear if something is wrong, even if she says that she's fine.>"),
        W(5, "Interview an adult about something they have done for a long time. Write at least five questions and answers in English. Use <Have you ever …?, How long have you …?> and <When did you …?>. Don't use the real name if the person doesn't want you to.", "<How long have you driven a bus? I've driven buses for nineteen years. When did you start? I started in 2008. Have you ever driven the wrong way? Once. Nobody said anything. They thought it was a new route. What have you learned? Most people say thank you, and it has kept me going.>")
      ] },
      { navn: "Plans, promises, predictions", ferd: ["e8-framtid"], antall: [1, 1, 1, 1, 0], inn: [
        "Norsk klarer seg ofte med «skal» og «vil». Engelsk har fire vanlige måter å snakke om framtida på. Hvilken du velger, røper hvor sikker du er, og når du bestemte deg.",
        { f: samtale([["", "The three of them are planning a trip to the big library on Saturday. They want to look at old newspapers."], ["Ailsa", "OK, Saturday. The bus **leaves** at 9.40."], ["Zain", "I can't do the morning. I**'m seeing** the dentist at ten."], ["Synne", "Then we**'ll go** later. I**'ll check** the times. … There's one at 11.40."], ["Ailsa", "Perfect. We**'re going to** look at newspapers from January 1988. I've already asked. They're on microfilm."], ["Zain", "What if we don't find anything?"], ["Ailsa", "Then we**'ll try** another year. Look at that sky, by the way. It**'s going to** pour."], ["Synne", "It's Glasgow. That isn't a prediction. It's a habit."]]), t: "Fire former i én samtale. Hvorfor bytter de?" },
        { f: trapp(), t: "Jo høyere søyle, jo sikrere er det. Rutetabellen er sikrest, for den bestemmer ikke du over." },
        "### Fire måter\n\n1. **Presens** (<it leaves>) for rutetabeller og faste programmer.\n2. **Samtidsform** (<I'm seeing the dentist>) for avtaler: Det er bestemt, og ofte er noen andre med på det.\n3. **Going to** (<we're going to look>) for planer du har hatt en stund, og for det du kan *se* at kommer: <It's going to pour.>\n4. **Will** (<I'll check>) for det du bestemmer i samme øyeblikk, for løfter og tilbud, og for det du tror om framtida: <I think it **will** be fun.>",
        "### Tilby hjelp på engelsk\n\nNoen strever med en tung kasse. På norsk sier du «Jeg tar den». <I take it> er feil på engelsk, for det høres ut som en vane. Si <**I'll take it.**> Det samme gjelder når telefonen ringer (<I'll get it>) og når du bestiller mat (<I'll have the soup, please>).",
        "### Etter <if> og <when>\n\nEtter <when, before, until, as soon as> og <if> bruker du presens, selv om det gjelder framtida: <I'll call you **when I get** home. If it **rains**, we'll take the bus.> <Will> hører til i den andre delen av setningen.",
        "### «Vil» er ikke alltid <will>\n\nNorsk «vil» kan bety to ting. «Det vil regne» er en spådom: <It **will** rain.> «Jeg vil hjem» er et ønske: <I **want to** go home.> Sier du <I will go home>, har du lovet noe eller bestemt deg, og det er ikke det samme.\n\n«Skal» har også flere betydninger. «Jeg skal møte henne i morgen» er en avtale: <I**'m meeting** her tomorrow.> «Du skal rydde først» er en ordre: <You **have to** tidy up first.> Spør deg selv før du oversetter: Er dette en plan, et ønske eller en ordre?",
        Feil("<I will to help you. When I will come home, I call you. Shall you go to the party?>", "<I**'ll help** you. When I **come** home, I**'ll call** you. **Are you going** to the party?>\n\nEtter <will> kommer grunnformen uten <to>. Norsk «skal du …?» blir nesten alltid <**Are you going to …?**>"),
        Les("The world in 2067", "Four answers from class S2, collected by Synne", `“People will live to be a hundred and twenty, and they'll complain about their knees for forty years.”

        “I think robots will do all the homework, and teachers will check if the robots have understood it.”

        “My grandchildren are going to ask me what a petrol station was.”

        “It will still rain here.”`, "complain about = klage over; knee = kne; grandchildren = barnebarn; petrol station = bensinstasjon (USA: gas station)"),
        Regel("Rutetabell: <it **leaves** at 9.40>. Avtale: <I**'m seeing** the dentist>. Plan: <we**'re going to** look>. Bestemt nå, løfte, tilbud, spådom: <I**'ll** check>.\n\nEtter <if> og <when>: presens, ikke <will>.")
      ], oppg: [
        O(1, "What do you say? Use <I'll>.\n\na) Your friend can't open a jar. b) The doorbell rings. c) Your mum has forgotten her phone upstairs. d) The waiter asks what you'd like to drink.", "For eksempel: a) <I'll open it for you.> b) <I'll get it.> c) <I'll get it for you.> (eller <I'll fetch it.>) d) <I'll have some water, please.>"),
        O(2, "Timetable, arrangement, plan or decision? \n\na) <The film starts at eight.> b) <I'm having lunch with Priya tomorrow.> c) <We're going to paint the kitchen this summer.> d) <OK, I'll have the blue one.>", "a) <timetable> b) <arrangement> c) <plan> d) <decision>"),
        O(3, "Rett feilene.\n\na) <If it will snow, school closes.> b) <I will to become a pilot.> c) <Shall you be at home tonight?> d) <Wait, I help you with that.>", "a) <If it **snows**, school **will close**.> b) <I**'m going to become** a pilot.> (eller <I **want to** become a pilot.>) c) <**Are you going to be** at home tonight?> (eller <**Will you be** at home tonight?>) d) <Wait, **I'll help** you with that.>"),
        O(4, "Fill in the best form. Forklar valget ditt på d) og e).\n\na) The museum ____ at ten on Sundays. (open) b) I promise I ____ anybody. (not tell) c) As soon as Zain ____, we'll start. (arrive) d) Look at those clouds! It ____. (rain) e) I ____ my cousin on Friday. We've booked a table. (meet)", "a) <opens> b) <won't tell> c) <arrives> d) <is going to rain>, fordi du kan se at det kommer e) <am meeting>, fordi det er en avtale (også <am going to meet>)"),
        O(5, "Write a dialogue (10–12 lines) where two people plan something and everything they plan becomes impossible, one thing after another. Use all four ways of talking about the future.", "For eksempel: <“The boat leaves at noon.” “I'm having lunch with Gran at noon.” “Then we'll take the two o'clock.” “It doesn't go on Sundays.” “We're going to be stuck here.” “I'll ask Dad to drive us.” “He's working.” “Then we'll cycle.” “It's going to rain.” “We'll be wet, then.” “My bike's banjaxed.” “… I'll put the kettle on.”>"),
        W(5, "Write four predictions about your own town in 2067, one of them serious, one funny, one sad and one hopeful. Which was hardest to write?", "<Serious: The sea will be closer to the harbour than it is now. Funny: People will still say “it's never been this cold” every winter. Sad: My school won't be there. Hopeful: There are going to be more trees, because we planted them last year. The sad one was hardest, because it's probably true.>")
      ] },
      { navn: "One of the voices is …", ferd: ["e8-samsvar"], antall: [1, 1, 1, 1, 0], inn: [
        "På norsk bryr verbet seg ikke om hvem som gjør noe: Jeg er, du er, alle er. På engelsk må verbet passe til **subjektet**, den eller det som gjør noe. Det er lett når setningen er kort. Vanskelig blir det når noe legger seg imellom.",
        Les("Old tape, new questions", "From the school newspaper, by Ailsa", `There are seven voices on it. There is no name.

        An old cassette from a flat in our street has turned the Repair Club upside down. Everybody in the club has heard it by now, and nobody knows who made it. One of the voices comes from Glasgow. The others are still a mystery.

        “The sounds in the background are just as important as the words,” says Zain (S3). He has listened to a tin whistle for eleven hours. “My family has asked me to use headphones.”

        Every voice on the tape is fourteen years old. Or rather, every voice *was* fourteen. The people behind them are over fifty now.

        So here's our question. The news in this paper is usually about lost jackets, but this is a lost person. She was fourteen in 1987, she lived near a Subway line, and her gran called her Wireless. Does anyone in your family remember her? Information is welcome in room 12. So are biscuits.`, "upside down = opp ned; mystery = gåte; background = bakgrunn; just as … as = akkurat like … som; or rather = eller rettere sagt; news = nyhet(er); lost = mistet, bortkommet; welcome = velkommen; biscuit = kjeks (USA: cookie)"),
        { f: kjerne(), t: "Finn kjernen i subjektet. Det grå i midten skal ikke få bestemme." },
        "### Finn kjernen\n\n<One of the voices **is** from Glasgow.> Rett foran verbet står <voices>, og det frister å skrive <are>. Men hvem er fra Glasgow? Bare *én*. Kjernen er <one>. Stryk alt fra <of> eller <on> og bortover, så ser du det: <**One** … **is** from Glasgow.>\n\n### Ett eller flere?\n\nEngelsk regner noen ord annerledes enn norsk gjør. Ordene til venstre i tabellen får verb i entall, de til høyre får verb i flertall.",
        { tab: [["Entall: is, has, -s", "Flertall: are, have"], ["<everybody, somebody, nobody>", "<people, children>"], ["<each, every>", "<the police>"], ["<news, maths, physics>", "<clothes, trousers, scissors>"], ["<money, information, advice>", "<both, several, many>"], ["<the United States>", "<the seven voices>"]], t: "<Everybody **has** heard it.> <The police **are** here.> <The news **is** bad.>" },
        "### There is, there are\n\nEtter <there> må du se *framover*. Det er ordet bak verbet som bestemmer: <There **is** a tape. There **are** seven voices.> På norsk sier vi «det er» til begge deler, og derfor er dette en av de vanligste feilene norske elever gjør.",
        "### Familien er … eller er?\n\n<My family **has** asked me> eller <my family **have** asked me>? I britisk engelsk er begge deler riktig. Med <has> tenker du på familien som én gruppe, med <have> på menneskene i den. I USA er <has> vanligst. Velg én, og hold deg til den i samme tekst.",
        Feil("<There is many people here. Everybody are happy. The news are good. She have a dog.>", "<There **are** many people here. Everybody **is** happy. The news **is** good. She **has** a dog.>"),
        Gjor("Take a text that you have written in English this year. Underline the first ten verbs. Draw an arrow from each verb to the core of its subject. Does it fit? This takes four minutes and finds more mistakes than any program."),
        Regel("Finn kjernen i subjektet, og stryk det som står imellom: <**One** of the voices **is** …>\n\n<There **is** a …, there **are** many …>\n\n<Everybody, news, money> = entall. <People, police, clothes> = flertall.")
      ], oppg: [
        O(1, "Fill in <is> or <are>.\n\na) There ____ two dogs outside. b) My trousers ____ wet. c) The money ____ on the table. d) There ____ a problem. e) People ____ strange.", "a) <are> b) <are> c) <is> d) <is> e) <are>"),
        O(2, "Underline the core of the subject. Then choose the verb.\n\na) The box of old records (is / are) heavy. b) The girls in the back row (is / are) laughing. c) Each of the players (has / have) a number. d) The cost of the tickets (has / have) gone up.", "a) <**box** … is> b) <**girls** … are> c) <**Each** … has> d) <**cost** … has>"),
        O(3, "Rett teksten. Det er seks feil.\n\n<There is four people in my family. My brother play the drums, and everybody in the street hate it. The police has been here twice. My parents says that the news from the neighbours are always bad.>", "<There **are** four people in my family. My brother **plays** the drums, and everybody in the street **hates** it. The police **have** been here twice. My parents **say** that the news from the neighbours **is** always bad.>"),
        O(4, "Make the subject longer without changing the verb. Example: <The tape is old. → The tape in the box under the towels is old.>\n\na) The shop is closed. b) The voices are fourteen years old. c) Everybody wants tea.", "For eksempel: a) <The shop with the two yellow windows is closed.> b) <The voices on the tape from Mr Kerr's flat are fourteen years old.> c) <Everybody who comes in out of the rain wants tea.>"),
        O(5, "<Ten pounds is a lot of money. Two weeks is a long time.> Hvorfor står verbet i entall her, selv om <pounds> og <weeks> er flertall? Lag en egen setning av samme slag.", "Fordi vi tenker på beløpet eller tiden som én mengde. For eksempel: <Forty kilometres is too far to walk.>"),
        W(5, "Write a short news item (80–100 words) for a school newspaper about something small that has been lost or found. Use <there is/are, one of, everybody> and <the news> correctly.", "<There are eleven gloves in the lost property box, and all of them are left hands. One of the caretakers has started to wonder. “Everybody loses gloves,” she says, “but nobody loses only the left ones.” There is a theory in S1 about a one-armed ghost. The news has spread quickly. If one of the gloves is yours, please come to the office before Friday. Bring your right hand.>")
      ] },
      { navn: "Rewind: The birthday city", inn: [
        Les("Microfilm", "Synne's story, part 4. Saturday 6 February", `The big library smells of dust and radiators. A man with a tie showed us how to wind the microfilm, and Zain's face lit up. It was a tape recorder for newspapers.

        “A thousand years old in 1988,” said Ailsa. “That means that something happened in 988. What was going on in 988?”

        “Vikings,” I said. “I'm from Norway. We learn about it every autumn.”

        We looked at three cities. London was too old. Oslo was too … Norwegian. Then Ailsa stopped turning. There was a photo of a milk bottle on the screen, with a coat of arms and two years on it: 988 and 1988. Under them it said: *Dublin celebrates*.

        “There were Vikings in Dublin?” said Zain.

        “In the sagas it's called Dyflin,” I said, and for the first time since August I knew something that nobody else in Glasgow knew.

        We found a second source, as Zain's rules say. The history teacher on the tape was right, by the way. The Vikings built a camp by the river in 841, and nobody is quite sure what happened in 988. But a city has to have its birthday some time.

        When we came back to the shop, I drew a line on the map from Glasgow to Dublin. Moira stopped and looked at it.

        “Somebody's going on a journey,” she said.

        “It's the tape,” I said, but I was putting the cap back on the pen, and I said it to the wall.`, "dust = støv; radiator = varmeovn; light up (lit) = lyse opp; screen = skjerm; coat of arms = våpenskjold; celebrate = feire; saga = saga; source = kilde; camp = leir; quite = helt; journey = reise; cap = kork, hette"),
        { f: rute(2), t: "Fra spor 1 til spor 2: omtrent 300 kilometer." },
        { f: logg("6 February", [["We know", "Voice 2 lived in Dublin in January 1988. The city was celebrating a thousand years."], ["We know", "The Vikings were there by 841. Their word for the place was Dyflin."], ["We think", "The next stop is a hot country. The aunt was a nurse there."], ["We wonder", "Why did nobody answer on Side A?"], ["The word", "banjaxed: broken, and not just a little"]]) },
        "### Verbene som ledetråder\n\nDet var ikke bare melkeflaska som avslørte året. Grammatikken gjorde det også, for den som hørte godt etter. Se på verbene i spor 2:\n\n- <Our city **is having** a birthday.> Feiringen er i gang mens båndet går. Da må opptaket være fra jubileumsåret.\n- <They**'re** even **making** a new coin.> Mynten er på vei, men den er ikke ferdig. Det passer med januar.\n- <She **has worked** in a very hot country since 1979.> En bro: Tanta er der fortsatt, og derfor kan hun sende båndet videre. Hadde det stått <she worked there>, måtte de ha lett et annet sted.\n\nDet samme kan du gjøre med enhver gammel tekst. Sett strek under verbene, og still det samme spørsmålet til hvert av dem: Er det en vane, noe som er i gang, en lukket dør eller en bro?",
        Note("Navnet <Dublin> kommer av irsk <Dubh Linn>, «svart kulp» eller «mørkt tjern». Det var vannet der vikingene la skipene sine. Feiringen i 1988 bygde på at den norrøne kongen i byen bøyde seg for en irsk overkonge. Historikerne setter det helst til 989, så hele jubileet kom kanskje et år for tidlig."),
        To("Interview each other: <How long have you …? When did you …? What are you doing at the moment? What are you going to do this summer?> Answer in full sentences. The one who asks, writes down one mistake and one thing that was really good. Er du alene, svarer du på spørsmålene høyt og tar opp svaret.")
      ], oppg: [
        O(1, "Test deg selv. Write the three forms of the verb: a) break b) know c) go d) bring e) be", "a) <break, broke, broken> b) <know, knew, known> c) <go, went, gone> d) <bring, brought, brought> e) <be, was/were, been>"),
        O(2, "Choose the right form.\n\na) She (works / is working) here every Saturday. b) We (have moved / moved) in 2020. c) I (know / am knowing) him well. d) There (is / are) three reasons. e) Wait! I (help / 'll help) you.", "a) <works> b) <moved> c) <know> d) <are> e) <'ll help>"),
        O(3, "Put the verb in the right form. Tenk på tidsordet først.\n\na) I ____ (not see) Leah since Monday. b) Yesterday we ____ (walk) home when it ____ (start) to hail. c) Water ____ (boil) at 100 degrees. d) Shh, they ____ (record). e) If she ____ (phone), I'll tell her.", "a) <haven't seen> b) <were walking, started> c) <boils> d) <are recording> e) <phones>"),
        O(3, "Each sentence has one mistake. Correct it, and write which rule it breaks.\n\na) <Everybody were there.> b) <I live here since 2019.> c) <Did she told you?> d) <When it will stop, we'll go out.>", "a) <Everybody **was** there.> (<everybody> er entall) b) <I **have lived** here since 2019.> (det varer ennå, bro) c) <Did she **tell** you?> (grunnform etter <did>) d) <When it **stops**, we'll go out.> (presens etter <when>)"),
        O(4, "Read the first five sentences of “Microfilm”. Which verbs are in the past, which are in the present, and why does Synne change?", "<Smells> er presens fordi biblioteket alltid lukter slik. <Showed, lit up, was> er fortid fordi det skjedde den lørdagen. <Means> er presens fordi Ailsa snakker der og da, <happened> er fortid."),
        W(5, "Voice 2 hasn't got a name yet. Write a short portrait (100–130 words) based only on what is on the tape. Use present, past and present perfect at least twice each. Mark what you *know* and what you *think*.", "<Voice 2 lives in a house with six other people. She or he likes quiet places, so I think it's hard to find one. The aunt has worked abroad since 1979, and they have clearly written to each other. Voice 2 was sitting on the stairs when the lights went out, and didn't stop talking. I think that says something: this is a person who has learned to be calm when everybody else is noisy. The brother plays the tin whistle, but he hasn't become very good. Voice 2 is funny and a little proud of the city, and tries to hide both.>")
      ] }
    ],
    sam: [
      "**Vane eller fakta:** <she plays>. **I gang nå:** <she is playing>. Tilstandsverb (<know, like, belong>) tar vanligvis ikke <-ing>.",
      "**Fortelling:** Det som skjedde: <the tape snapped>. Det som var i gang: <we were listening>.",
      "**Lukket dør:** <I saw her yesterday.> **Bro til nå:** <I have known her since May.>",
      "<**Since**> = fra når. <**For**> = hvor lenge. Etter <have> kommer tredje form: <gone, been, seen>.",
      "**Framtid:** <it leaves> (rute), <I'm meeting> (avtale), <I'm going to> (plan), <I'll> (bestemt nå, løfte, tilbud, spådom).",
      "Etter <if> og <when>: presens.",
      "**Samsvar:** Finn kjernen i subjektet. <**One** of them **is** …> <There **are** seven …> <Everybody **has** …>"
    ], samf: hoyt(["What do you usually do on Saturdays? What are you doing right now?", "What were you doing at eight o'clock last night?", "Have you ever broken something that wasn't yours? When was it?", "How long have you known your oldest friend?", "What are you going to do this weekend? What will the weather be like?", "Tell somebody what the tape is, in three sentences."]) }
  ]);
}];
