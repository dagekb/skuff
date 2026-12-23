/* Engelsk 9, kapittel 5: Dear Sir or Madam. Skriving. Onsdag 30. juni 2027 ved Blue River, og natta i Kamloops. */
BOKER["engelsk-9"].mer = [...(BOKER["engelsk-9"].mer || []), () => {
  const { FAG, NATT, GRAA, LYSGRAA, KREM, GULL, KORN, GRAN, HIMMEL, BLAA, RUST, STAAL, LILLA, HVIT, BLEKK, p, s, c, el, r, g, tx, linjer, SERIF, fig, lys, mork, pil, tog, scene, tavle, serviett, en, boks, HODE, bredde, Les, Del, Spm, epost, ark, merket, samtale, hoyt, setning, skala, O, W, Par, Sorter, Rekke, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-9"].verktoy();
  // Et formelt brev, del for del
  const brevdeler = () => fig(900, 430, r(0, 0, 900, 430, "#e9edef") + r(40, 18, 430, 394, HVIT, 3, 'stroke="#c3ccd1" stroke-width="2"') + [["Dear Sir or Madam,", 36, 34, FAG], ["Why I am writing", 86, 58, BLAA], ["What happened:|when, where, what", 160, 84, GRAN], ["What I would like|you to do", 260, 58, RUST], ["Yours faithfully,|full name", 334, 60, LILLA]].map(([t, y, h, f], i) => r(62, y, 386, h, lys(f, .86), 4) + r(62, y, 8, h, f) + linjer(84, y + h / 2 + (t.includes("|") ? -6 : 7), t.split("|"), { s: 22, a: "start", v: 600, mellom: 27 })).join("") + [["No name? Then this.", 60], ["Say it in the first sentence.", 122], ["Only facts. Dates and numbers.", 208], ["One wish, one deadline.", 296], ["No name above = faithfully.", 371]].map(([t, y], i) => s(`M452 ${y - 7}H500`, [FAG, BLAA, GRAN, RUST, LILLA][i], 3) + tx(512, y, t, { s: 22, a: "start", v: 600, f: [FAG, BLAA, GRAN, RUST, LILLA][i] })).join(""), "Et formelt brev i fem deler: hilsen, hvorfor jeg skriver, hva som skjedde, hva jeg vil, og avslutning med fullt navn.", 760);
  // Teksten som et tog
  const essaytog = () => fig(900, 290, r(0, 0, 900, 290, "#eef2f4") + r(0, 206, 900, 84, "#dde3d6") + s("M0 206H900", "#7b8689", 5) + tog(16, 204, .98, ["lok", "sove", "sove", "dome", "park"]) + [["introduction", "what I think", GULL], ["reason 1", "+ example", BLAA], ["reason 2", "+ source", BLAA], ["the other side", "+ my answer", RUST], ["conclusion", "so what?", GRAN]].map(([a, b, f], i) => { const x = 16 + (i * 176 + 85) * .98; return tx(x, 58, a, { s: 22, f: f === GULL ? "#8a6100" : f }) + tx(x, 84, b, { s: 19, v: 550 }) + s(`M${x} 96V112`, f, 3); }).join("") + tx(450, 258, "firstly · furthermore · on the other hand · in conclusion", { s: 23, v: 600, font: SERIF, f: GRAA }), "Et tog der lokomotivet er innledningen, to vogner er grunner, kuppelvogna er motargumentet med svar og den siste vogna er konklusjonen.", 800);
  // Punktlighet
  const punktlig = () => fig(900, 340, r(0, 0, 900, 340, "#f3f6f7") + tx(40, 42, "VIA Rail trains that were on time", { s: 24, a: "start" }) + [0, 25, 50, 75, 100].map(v => s(`M100 ${290 - v * 2.1}H860`, v ? "#d3dade" : GRAA, v ? 2 : 4) + tx(88, 296 - v * 2.1, v + " %", { s: 18, a: "end", v: 600 })).join("") + [[2020, 71], [2021, 72], [2022, 57], [2023, 59], [2024, 51]].map(([a, v], i) => r(140 + i * 146, 290 - v * 2.1, 84, v * 2.1, BLAA, 2) + tx(182 + i * 146, 280 - v * 2.1, v + " %", { s: 22, f: BLAA }) + tx(182 + i * 146, 316, String(a), { s: 20, v: 600 })).join(""), "Søylediagram over andelen VIA Rail-tog som var i rute: 2020 71 prosent, 2021 72, 2022 57, 2023 59 og 2024 51 prosent.", 700);
  // Fra første utkast til ferdig
  const prosess = () => fig(900, 270, r(0, 0, 900, 270, "#f3f6f7") + [["Plan", "words and arrows", GULL], ["Draft", "write, don't stop", BLAA], ["Revise", "content first", RUST], ["Edit", "commas last", GRAN]].map(([a, b, f], i) => { const x = 28 + i * 216; return r(x, 74, 186, 104, f, 8) + tx(x + 93, 122, a, { s: 32, f: f === GULL ? BLEKK : HVIT }) + tx(x + 93, 154, b, { s: 19.5, f: f === GULL ? BLEKK : HVIT, v: 550 }) + (i < 3 ? pil(x + 190, 126, x + 212, 126, BLEKK, 5) : ""); }).join("") + s("M553 184C540 238 350 238 338 190", RUST, 4, 'stroke-dasharray="10 7"') + s("M330 202L338 188L350 199", RUST, 4) + tx(446, 256, "once more, please", { s: 20, f: RUST, v: 600 }) + s("M769 68C760 26 566 26 556 60", GRAN, 0) + tx(450, 44, "Ta én ting om gangen.", { s: 22, v: 600, f: GRAA }), "Fire trinn: plan, draft, revise, edit. En stiplet pil går fra revise tilbake til draft.", 760);
  // Strykninger
  const stryk = () => { const S = q => `<s style="color:#7d858b;text-decoration-color:#b5301f;text-decoration-thickness:.13em">${q}</s>`; return boks(["Because " + S("of the fact that") + " a rock has fallen, we are standing still.", S("There are") + " Many trains " + S("that") + " are waiting.", S("In my own personal opinion, I think that") + " It is important."].map(q => `<p style="margin:.35em 0">${q}</p>`).join("")); };
  return ut([{ navn: "Dear Sir or Madam", f: scene(5),
    laer: ["Velge riktig sjanger, oppbygning og tone", "Skrive en klage, en søknad og en anmeldelse", "Bygge en tekst som argumenterer, med motargument og kilder", "Bruke tilbakemeldinger og gjøre utkast to bedre enn utkast en"],
    inn: [
      "Noen ganger er det å skrive det eneste du kan gjøre. Du får ikke flyttet et fjell, men du kan flytte en person som bestemmer noe. Da må du vite hvem som leser, og hva du vil.",
      Del("A rock the size of a fridge", "Wednesday 30 June, 17:30. Near Blue River, British Columbia", 230, `The good thing about a rock the size of a fridge is that you can see it in time.

      The engineer had seen it. She had stopped the train with room to spare, and now she was standing on the line in an orange vest, looking at the rock, and the rock didn't look as if it had any plans. On one side there was a mountain. On the other side there was a river. Between them there was one track.

      “My loves,” said the loudspeaker, “there's a fridge on the line. Some people are on their way with a machine to move it. After that, somebody has to check the track, every metre of it. It'll take the time it takes.”

      That was at ten to four. Now it was half past five.

      Comfort sat with both hands round a cup of tea. “I can't be angry with a mountain,” she said, and she looked almost peaceful. It was the others who couldn't sit still. Tilly was biting her nails. Thandi had asked Loretta four times. Arvid had drawn his blue line up through the red one, and it went on climbing, and nobody wanted to look at the napkin any more.

      Ged put a pad of writing paper on the table. He never travelled without it.

      “When you can't do anything,” he said, “write.”

      “Has it ever helped?” asked Tilly. “Four hundred and twelve letters?”

      “Two apologies, eleven vouchers and a mug.” He took the top off his pen. “The trick is to write to the right person. Most people write to *the company*. A company can't read.”

      “So who's the right person?” said Thandi. “When we get going again tonight, who decides who waits?”

      Everybody looked at Arvid.

      “The controller,” he said. “He sits in a room with ten screens, and all the trains are small lights. He moves them the whole night, and nobody says thank you.” He thought about it. “Nobody writes to him, either. In forty-one years I never heard that anybody wrote to him.”

      Ged pushed the pad across the table. The pen came rolling after it.

      “My English is not for writing,” said Arvid.

      “No,” said Ged. “But I know somebody whose English is.”

      Sondre looked up from his book. Nobody had asked him to say anything. He moved his cup out of the way and picked up the pen.`, "with room to spare = med god margin; vest = vest; peaceful = fredelig; bite (bit) = bite; nail = negl; pad = blokk; apology = unnskyldning; voucher = gavekort, kupong; mug = krus; screen = skjerm; controller = togleder; pick up = ta opp"),
      Spm(["Why does Ged say that “a company can't read”?", "<He means that you have to write to a person. If you don't know who is going to read your letter, nobody feels responsible for answering it.>"], ["Why is writing easier than talking for Sondre?", "For eksempel: <When he writes, he has time. Nobody is waiting, nobody looks at him, and he can change the words until they are right.>"], ["The train was 130 minutes late when it stopped at ten to four. Check the number at the top of the text.", "<From 15:50 to 17:30 is 100 minutes, and 130 + 100 = 230.>"])
    ],
    del: [
      { navn: "The right text for the job", ferd: ["e9-tekst"], antall: [1, 1, 1, 1, 0], inn: [
        "Du skriver ikke likt til en venn, en butikk og en framtidig sjef. Alle vet det. Likevel begynner de fleste å skrive før de har tenkt over det. Still deg tre spørsmål først:",
        { tab: [["Hvem leser?", "Hva vil jeg?", "Sjanger"], ["en butikk", "ha pengene igjen", "<complaint>"], ["en sjef", "få jobben", "<application>"], ["folk som lurer på om noe er bra", "gi et råd", "<review>"], ["klassen", "få dem til å stemme ja", "<speech>"], ["bestemor", "fortelle at du har det bra", "<personal letter>"]] },
        "### En klage\n\nEn klage (<a complaint>) er ikke et sted å bli kvitt sinnet. Den skal få noen til å gjøre noe. Her er to forsøk på det samme:",
        { f: merket("Draft one", [["Hi guys, the headphones I got from you are total rubbish!!!", "Hvilke hodetelefoner? Butikken selger tusen par."], ["They stopped working after like two days. I want my money back NOW or I will tell everyone how bad you are.", "En trussel gjør leseren til en motstander. <Like> hører hjemme i tale."], ["Answer me quick.", "Et krav uten hilsen. (Og: <quick**ly**>.)"]], { kant: RUST }) },
        { f: merket("The letter that worked", [["Dear Sir or Madam,", "Du vet ikke hvem som leser."], ["On 4 May I bought a pair of headphones, model Halden 2, in your online shop (order 77-1302). They worked for two days. Since then there has been no sound on the left side.", "Hva, når og hvor. Bestillingsnummeret gjør at de finner deg."], ["I have tried them with two different phones, and the problem is the same. I enclose a copy of the receipt.", "Du har alt prøvd det de kommer til å foreslå. <Enclose> = legge ved i et brev. I en e-post heter det <attach>."], ["I would like a new pair, or a full refund, within fourteen days.", "Ett tydelig ønske og en frist."], ["I look forward to hearing from you.\nYours faithfully,\nJonas Myhre", "Høflig til siste linje."]], { kant: GRAN }), t: "Like sint, men nå på en måte som virker." },
        { f: brevdeler(), t: "Formal letter. Vet du navnet, skriver du <Dear Ms Pike> og avslutter med <Yours sincerely>." },
        "Mange bedrifter liker nå <Dear Customer Service> bedre enn <Dear Sir or Madam>, fordi ikke alle er <sir> eller <madam>. Begge deler går bra.",
        "### En søknad\n\nEn søknad (<an application>) er også et brev, men her er det deg selv du skal vise fram. Ikke påstå at du er flink. Fortell om noe du har *gjort*:",
        Les("Summer job", "An application", `Dear Ms Okafor,

        I am writing to apply for the summer job at Millbrook Animal Shelter, which I saw on your website on 2 April. I am fifteen and in year ten at Millbrook School.

        For the past two years I have walked my neighbour's dog every morning before school, also in the rain, when neither of us wanted to. The dog is old and nearly blind, so I have learnt to be patient and to notice small things. I have not worked with cats before, but I would like to learn.

        I am free from 28 June to 6 August and can start at seven. My neighbour, Mr Harding, has agreed to be my reference (01632 960 118).

        I look forward to hearing from you.

        Yours sincerely,

        Amy Farrell`, "shelter = hjem for dyr uten eier; neither of us = ingen av oss; blind = blind; patient = tålmodig; reference = referanse, en som kan gå god for deg"),
        "Legg merke til at Amy sier hva hun *ikke* kan. Det gjør resten lettere å tro på.",
        "### En anmeldelse\n\nI en anmeldelse (<a review>) skal leseren både vite hva det er, og hva du synes. Du må altså beskrive og vurdere om hverandre, og begrunne begge deler:",
        Les("Three stars and a half", "The dining car on The Canadian, reviewed by Thandi Mokoena", `You don't choose this restaurant. It chooses you, and it moves.

        The dining car has tables for four, white cloths and a view that changes with every bite. On Monday we had lunch beside a lake. When the coffee came, the lake had been replaced by a moose.

        The food is better than you'd expect from a kitchen the size of a cupboard. The soup is excellent: hot, simple and never spilt, which is an art at ninety kilometres an hour. The fish was a little dry, and the vegetables looked as if they'd had a long journey, too.

        The best thing isn't on the menu. You share a table with whoever comes, and by the second day you know them better than your own cousins. If you'd rather be left alone, bring a sandwich.

        I'd come again, but not when I'm in a hurry.`, "bite = matbit; replace = erstatte; moose = elg (nordamerikansk); cupboard = skap; spill (spilt) = søle; whoever = hvem som enn; be in a hurry = ha dårlig tid"),
        "### Hold tonen\n\nEtt ord kan ødelegge et formelt brev. Her er byttene du trenger oftest:",
        { tab: [["Uformelt", "Formelt"], ["<Thanks for …>", "<Thank you for …>"], ["<I want …>", "<I would like …>"], ["<Can you …?>", "<Could you please …?>"], ["<I got …>", "<I received …>"], ["<Sorry about …>", "<I apologise for …>"], ["<But …>", "<However, …>"], ["<can't, don't, I'm>", "<cannot, do not, I am>"]], t: "Sammentrekninger er helt i orden i en anmeldelse, men ikke i et formelt brev." },
        Feil("<Dear Mr. Principal, I want to complain on the food. It is a joke! Hugs, Sofie>", "<Dear Mr Bennett, I would like to complain **about** the food. … Yours sincerely, Sofie Aas>\n\n«Klage på» heter <complain **about**>. Bruk navnet, ikke yrket. Og <hugs> er for venner."),
        Regel("Først: Hvem leser, hva vil jeg, hvilken sjanger?\n\n<Dear Sir or Madam – Yours faithfully. Dear Ms Pike – Yours sincerely.>\n\nVis med eksempler. Ett ønske. Én tone hele veien.")
      ], oppg: [
        O(2, "Which ending? Choose <Yours faithfully, / Yours sincerely, / Love,>\n\na) <Dear Dr Singh,> b) <Dear Sir or Madam,> c) <Dear Grandpa,> d) <Dear Customer Service,>", "a) <Yours sincerely,> b) <Yours faithfully,> c) <Love,> d) <Yours faithfully,>"),
        O(3, "Make this text formal. Keep the content.\n\n<Hi! I got your letter. Sorry I didn't answer. I can't come on Monday, but I want to come on Tuesday. Can you call me?>", "For eksempel: <Dear Ms Lowe, Thank you for your letter. I apologise for not answering sooner. Unfortunately, I cannot come on Monday, but I would like to come on Tuesday instead. Could you please call me? Yours sincerely, …>"),
        O(4, "Read Thandi's review again. Find two sentences that describe and two that judge. Then explain why she needs both.", "For eksempel: Beskriver: <The dining car has tables for four, white cloths …>, <You share a table with whoever comes.> Vurderer: <The soup is excellent.>, <The fish was a little dry.> <If she only described, we wouldn't know whether it was good. If she only judged, we wouldn't know what she was judging, and we couldn't decide whether we would agree.>"),
        W(4, "Write a complaint (90–120 words) about something real: a late bus, a broken charger, a cold swimming pool. Use all five parts of the letter.", "<Dear Sir or Madam, I am writing to complain about bus number 14 from Skogen to the town centre. In the week from 9 to 13 March, the 07:42 bus was between ten and twenty-five minutes late on four mornings out of five. As a result, eleven pupils from my school missed the start of their first lesson. There is no shelter at the stop, and on Thursday it was raining heavily. I understand that there are roadworks by the bridge. However, a new timetable could solve the problem until they are finished. I would like you to tell us, by the end of the month, what you plan to do. I look forward to your reply. Yours faithfully, Ida Holm>"),
        O(5, "Find the four things that are wrong in this application, and explain why each of them hurts Sam's chances.\n\n<Dear Boss, I am the best worker you will ever get. I need money for a new phone. My last job was boring so I stopped. Call me. Sam>", "For eksempel: 1) <Dear Boss>: Han har ikke funnet ut hvem han skriver til. 2) Han påstår at han er best, men viser ikke noe han har gjort. 3) Grunnen handler bare om ham selv og pengene, ikke om jobben. 4) Han snakker stygt om forrige jobb, så sjefen tenker at hun blir den neste. (Også: <Call me> er en ordre, og det mangler telefonnummer og fullt navn.)")
      ] },
      { navn: "Paragraphs that argue", km: "KM13382 KM13380 KM13381", inn: [
        "Å mene noe er lett. Å få en som er uenig, til å lese hele teksten din, er vanskelig. Det krever en rekkefølge, eksempler og at du tar den andre siden på alvor.",
        { f: essaytog(), t: "Fem avsnitt er vanlig, men ikke en lov. Hver vogn har sin egen jobb, og alle henger sammen." },
        "### Avsnittet\n\nI hvert avsnitt sier du **én** ting. Den første setningen forteller hva (<topic sentence>). Så kommer grunnen, et eksempel, og en setning som sier hva eksempelet viser. Sammenlign:",
        { f: merket("Should homework be banned? A paragraph that lists", [["Homework is bad. First of all, it takes time. Many pupils have football. And also, it's unfair because some people get help.", "Tre grunner på fire setninger. Ingen av dem blir forklart."], ["My teacher says that we have to do it. So homework is bad.", "Avsnittet slutter der det begynte. Leseren har ikke fått noe nytt."]], { kant: RUST }) },
        { f: merket("The same pupil, one reason", [["The main problem with homework is that it isn't fair.", "<Topic sentence>. Nå vet vi hva avsnittet handler om."], ["A pupil who has a desk of her own and two parents with time will finish in twenty minutes. A pupil who shares a kitchen table with three small brothers may need two hours, and still get it wrong.", "Eksempelet er så tydelig at vi ser det."], ["The teacher only sees the result. In other words, the mark on Friday says more about the table than about the pupil.", "Forklaringen: Hva viser eksempelet? Siste setning er den man husker."]], { kant: GRAN }), t: "Tre grunner som ramses opp, er svakere enn én som blir forklart." },
        "### Et helt essay\n\nThandi hadde en skoleoppgave med seg på toget. Hun leverte den fra Jasper. Les først hele, og se så hva hvert avsnitt gjør:",
        Les("Should passenger trains go first?", "By Thandi Mokoena, year ten", `On Monday morning, three hundred people sat in a forest in Ontario for more than four hours because a freight train had broken down. In Canada, most of the tracks belong to the freight companies, and passenger trains have to wait. In this essay I will argue that passenger trains should go first, but that a new rule is not enough.

        The main reason is that passengers cannot plan their lives. In 2024, only 51 per cent of VIA Rail's trains were on time (Auditor General of Canada, 2026). In other words, taking the train was like tossing a coin. For a tourist that may be an adventure. For somebody with an appointment at a hospital, it is not.

        Furthermore, it is possible to do it differently. In the USA, the law says that passenger trains should normally go before freight trains. Trains are late there, too, so the law has not solved everything. However, it gives passengers something to point to.

        On the other hand, the freight companies have a good point. They own the tracks, and other people depend on them as well. A farmer I interviewed on the train told me: “If my grain doesn't get to the port in time, the ship leaves without it” (Friesen, 2027). Freight trains can be more than three kilometres long, and many sidings are too short for them. If we only changed the rule, some trains would have nowhere to go.

        In conclusion, passenger trains should go first, but the tracks must be ready for it. Longer sidings would help both the farmer and the patient. In the end, it is not a question of who is more important. It is a question of room.

        **Sources.** Friesen, P. (2027). Interview on board *The Canadian*, 29 June.

        Office of the Auditor General of Canada. (2026). *Special examination report: VIA Rail Canada Inc.*`, "break down = bryte sammen; belong to = tilhøre; toss a coin = slå mynt og krone; appointment = time, avtale; solve = løse; depend on = være avhengig av; grain = korn; port = havn; siding = sidespor; room = plass"),
        { f: ark("How Thandi did it", [["1", "**Innledning:** et øyeblikk vi kan se, så det vi må vite, så hva hun mener."], ["2", "**Grunn:** et tall med kilde, og hva tallet betyr for et menneske."], ["3", "**Grunn til:** Hun innrømmer at det ikke er perfekt. Da stoler vi mer på henne."], ["4", "**Motargument:** Hun gjør det så sterkt hun kan, med et sitat. Så svarer hun."], ["5", "**Konklusjon:** ingen nye grunner. Hun svarer på spørsmålet og løfter det litt."], ["Sources", "Alle som er nevnt i teksten, står her. Alle som står her, er nevnt i teksten."]], { min: 4.4 }) },
        { f: punktlig(), t: "Tallene Thandi brukte, fra den samme rapporten. Et diagram kan også være med i en tekst, men da må teksten si hva det viser." },
        "### Kilder midt i avsnittet\n\nEn kilde skal ikke stå alene. Pakk den inn: Si hvem det er, gi leseren tallet eller sitatet, og forklar hva det betyr. Kilden er vitnet. Det er *du* som fører saken.\n\n### Ord som holder vognene sammen",
        { tab: [["Når du vil …", "Bruk"], ["legge til", "<furthermore, in addition, what is more>"], ["snu", "<however, on the other hand, although>"], ["gi et eksempel", "<for instance, such as>"], ["vise en følge", "<therefore, as a result>"], ["si det på nytt", "<in other words>"], ["avslutte", "<in conclusion, all in all>"]], t: "Ett slikt ord per avsnitt er som regel nok." },
        "<**However**> kan ikke lime to setninger sammen. Det trenger punktum foran og komma etter: <I like trains. **However,** they are often late.> <**Although**> limer: <**Although** they are often late, I like trains.>",
        Feil("<On the one side trains are slow, on the other side they are cosy, however I like them.>", "<On the one **hand**, trains are slow. On the other **hand**, they are cosy. **All in all, I** like them.>\n\nPå norsk har en sak *sider*. På engelsk har den *hender*."),
        Regel("Ett avsnitt, ett poeng: påstand, grunn, eksempel, forklaring.\n\nTa med det beste motargumentet, og svar på det.\n\nTall og sitater trenger kilde, og en setning om hva de betyr.")
      ], oppg: [
        O(1, "Which part of an essay is it: <introduction, reason, counter-argument> or <conclusion>?\n\na) <Some people argue that phones help pupils to learn.> b) <All in all, the canteen should stay open.> c) <In this essay, I will argue that …> d) <The main reason is that sleep makes you learn faster.>", "a) <counter-argument> b) <conclusion> c) <introduction> d) <reason>"),
        O(2, "Choose the right word: <although, however, for instance, therefore>.\n\na) <The pool is old. …, it is the only one we have.> b) <… it was raining, the match was played.> c) <Some animals sleep a lot. Cats, …, can sleep for sixteen hours a day.> d) <The bridge was closed. …, we had to take the ferry.>", "a) <However> b) <Although> c) <for instance> d) <Therefore>"),
        O(3, "Put the sentences in the best order, so that they become one paragraph.\n\na) <In my class, for instance, four pupils have never held a hammer.> b) <Every school should have a workshop.> c) <When something breaks at home, they have to throw it away or pay somebody.> d) <In other words, a workshop would save them money for the rest of their lives.>", "b, a, c, d. Påstand, eksempel, hva det fører til, forklaring."),
        O(4, "Here is a claim: <Schools should start at ten.> Write the strongest counter-argument you can think of, and then answer it. 60–80 words.", "For eksempel: <Some people argue that a late start would only move the problem. Parents still have to be at work at eight, and younger children cannot get themselves out of the door. This is a serious point, especially for families with one adult. However, the school could open at eight, with breakfast and quiet rooms, although the lessons began at ten. Then nobody would stand outside a locked door, and teenagers could still get the sleep they need.>"),
        O(4, "Thandi writes that taking the train was “like tossing a coin”. What does she mean, and why is the comparison better than the number alone?", "For eksempel: <When you toss a coin, the chance is about fifty-fifty. 51 per cent is almost the same. The number is correct but hard to feel. Everybody knows how it feels to depend on a coin.>"),
        W(5, "Write an essay of 250–300 words: <Should young people be allowed to choose their own school subjects from year eight?> Use five paragraphs, one counter-argument and at least one source.", "Sjekk: 1) Kan leseren si hva du mener etter innledningen? 2) Har hvert avsnitt ett poeng og et eksempel? 3) Er motargumentet sterkt, og har du svart på det? 4) Står kilden både i teksten og i lista? 5) Er det noe i konklusjonen som ikke er sagt før? Stryk det. Mulig innledning: <In my school there are two boys who can repair any bicycle. Neither of them has ever got more than a three in a subject. In this essay I will argue that pupils should be able to choose some of their subjects from year eight, but not all of them.>")
      ] },
      { navn: "Writing workshop", ferd: ["e9-skrive"], antall: [1, 1, 1, 0, 1], inn: [
        "Ingen skriver godt på første forsøk. De som ser ut til å gjøre det, har kastet det første forsøket før du kom. Derfor er skriving delt i fire, og det lureste du kan gjøre, er å holde dem fra hverandre:",
        { f: prosess(), t: "Retter du kommaer mens du skriver første utkast, stopper du deg selv annenhver setning." },
        "Arvid snakket, og Sondre skrev ned akkurat det han sa. Det tok elleve minutter:",
        { f: merket("Draft one. Wednesday, 18:05", [
          ["Hello!\nI am Arvid and I have drive train in 41 years in Norway. I sit now in train number 1 and we stand still because of the fact that it has fallen down a stone.", "Ged: <The controller knows about the rock. Start with what he doesn't know.>"],
          ["I am not angry on you. I know how it is, it is many trains and only one line.", "Thandi: <This is the best bit. Nobody else could have written it. Move it up.>"],
          ["But here is a lady which must be in Vancouver ten a clock for to become Canadian. She have worked on hospital in six years.", "Comfort: <I have a name.>"],
          ["It is very important, and I think that it is important that you understand how important it is.", "Marcus: <Don't tell him it's important. Play it, so he hears it.>"],
          ["Can you please let us first? The other trains have only containers.", "Mr Friesen: <And some of us have wheat in them.>"]
        ], { kant: BLAA }), t: "Fem lesere, fem tilbakemeldinger. Legg merke til at ingen av dem handler om grammatikk ennå." },
        "### Først innholdet\n\nÅ **revidere** (<revise>) er å se på det store: Hva mangler? Hva kan strykes? Hva bør stå først? Det er bortkastet å pusse på en setning som likevel skal ut. Får du mange tilbakemeldinger, velg **to** du vil gjøre noe med. Arvid valgte disse: Skriv det bare jeg kan skrive. Fortell hvem hun er.",
        "### Så ordene\n\nKortere er ofte sterkere. Ta en strek gjennom alt som ikke gjør noen nytte:",
        { f: stryk(), t: "Les setningen uten de strøkne ordene. Mangler det noe?" },
        "### Til slutt språket\n\nNå, og først nå, retter dere feilene. De fleste av oss gjør de samme tre–fire feilene om igjen. Lag din egen liste, og let etter akkurat dem. Slik ble Arvids:",
        { tab: [["Arvid skrev", "Engelsk", "Hvorfor"], ["<I have drive in 41 years>", "<I **drove** … **for** 41 years>", "Ferdig = fortid. <For> + tidsrom."], ["<angry on you>", "<angry **with** you>", "Preposisjon. Lær den med ordet."], ["<it is many trains>", "<**there are** many trains>", "«Det er/finnes» = <there is/are>."], ["<a lady which>", "<a lady **who**>", "<Who> om mennesker."], ["<for to become>", "<**to** become>", "«For å» er bare <to>."]] },
        "Les også teksten høyt. Øyet hopper over feil, men munnen snubler i dem. Klokka halv ti på kvelden så brevet slik ut:",
        Les("Dear colleague", "Draft two", `Dear colleague,

        I drove ore trains in the north of Norway for 41 years, so I know what your screens look like tonight: too many trains and one track. I also know that we are not at the top of your list. I would probably have put us in the same place.

        On this train there is a nurse called Comfort. She has looked after other people in this country for six years. On Thursday morning, in Vancouver, she is going to become a Canadian. They close the door at ten.

        If we have to wait for one more freight train tonight, she will be late. If we don't, she has a chance.

        I am not asking you to do anything unsafe. I am only asking you to look at your list once more. A container does not notice if it waits for twenty minutes.

        My grandson has corrected my English. The mistakes that are left are mine.

        Yours sincerely,

        Arvid Lien

        Passenger on Train 1, and a retired engineer`, "ore = malm; look after = ta vare på; notice = merke; correct = rette; mistake = feil"),
        "Det finnes ingen utropstegn i brevet, og ordet <important> er borte. Likevel forstår vi hvor viktig det er. Den siste linjen er Arvids egen. Sondre ville stryke den. Ged sa at da kunne de like gjerne la være å sende brevet.",
        "### Hjelp er lov, men si hva slags\n\nRetteprogrammer og KI kan finne feil og foreslå bedre ord. Be om forklaringer, ikke bare om en ny tekst, ellers lærer du ingenting av det, og stemmen din blir borte. Og skriv hva du har brukt: <I used a spell checker and asked an AI tool to explain my mistakes with prepositions.>",
        Feil("<Draft one: “It was a good film.” Draft two: “It was a very good film.”>", "<Draft two: “When the lights came on, nobody got up.”>\n\nÅ gjøre en tekst bedre er ikke å skru opp ordene, men å vise noe."),
        Regel("<Plan – draft – revise – edit.> Innhold først, komma sist.\n\nVelg to tilbakemeldinger. Lag din egen feilliste.\n\nStryk. Les høyt. Stryk litt til.")
      ], oppg: [
        O(1, "Revise or edit?\n\na) move the last paragraph to the top b) put in a missing comma c) cut an example that doesn't fit d) check that all the verbs are in the past tense e) explain why the hero is afraid", "<Revise>: a, c, e. <Edit>: b, d."),
        O(2, "Cut the words that aren't needed.\n\na) <There are many people who think that school is boring.> b) <At this moment in time we are waiting.> c) <He nodded his head and shrugged his shoulders.> d) <The reason why I am late is because I overslept.>", "For eksempel: a) <Many people think that school is boring.> b) <We are waiting now.> c) <He nodded and shrugged.> d) <I am late because I overslept.>"),
        O(3, "Correct Arvid's postcard. There are six mistakes.\n\n<Dear Turid! We have been in this train in four days. The weather is nice and it is many mountains. Yesterday we have seen a bear which was eating. I am not angry on the delay. Greetings from Arvid, who looks forward to see you.>", "<Dear Turid! We have been **on** this train **for** four days. (1, 2) The weather is nice and **there are** many mountains. (3) Yesterday we **saw** a bear which was eating. (4) I am not angry **about** the delay. (5) Greetings from Arvid, who looks forward to **seeing** you. (6)> (<A bear which> går bra, for det er et dyr.)"),
        O(4, "Compare draft one and draft two of the letter. Choose the change that you think matters most, and explain why. 60–80 words.", "For eksempel: <The most important change is that Comfort gets a name. In draft one she is only “a lady”, and the controller has hundreds of ladies on his trains. In draft two we learn what she does, how long she has done it and what is going to happen on Thursday. Then comes the shortest sentence in the letter: “They close the door at ten.” It doesn't ask for anything, but now the reader sees a door.>"),
        O(5, "Marcus says: “Don't tell him it's important. Play it, so he hears it.” Rewrite these sentences so that the reader hears it.\n\na) <The house was very old.> b) <She was extremely nervous.> c) <It is really important to wear a helmet.>", "For eksempel: a) <Three generations had worn a hollow in the doorstep.> b) <She read the same line four times and still didn't know what it said.> c) <The helmet had split from front to back. My brother's head hadn't.>")
      ] },
      { navn: "On board: Dear colleague", inn: [
        Del("Canada Day", "Thursday 1 July, 00:48. Kamloops, British Columbia", 345, `It was twelve minutes to one in the morning on Canada Day, and Kamloops was asleep.

        Tilly had her rucksack on. She was going to pick cherries at six. She hugged everybody, even Ged, who stood like a lamp post at first and then put one arm round her. She gave Arvid the cards. “Practise,” she said. “You cheat too slowly.” When she came to Comfort, she held on for a long time. “Say it loud,” she said. “Make them hear it in the Okanagan.”

        At the front of the train, two engineers were changing places. The new one had a thermos and a headlamp, and the name on her jacket was SANDHU. Arvid had walked all the way along the platform, past nineteen coaches, with his cap on straight. Sondre came after him with the letter. It was one page long. It had taken them four hours.

        “Excuse me,” said Arvid. “I have driven trains in forty-one years.” He stopped. “*For* forty-one years. This is for the controller.”

        She read it in the light of her headlamp. First she read it quickly, and then she read it again.

        “I can't hand him a letter,” she said. “He's in Edmonton.”

        “I know,” said Arvid.

        “And I can't promise anything.”

        “I know that, too.”

        She folded the paper and put it in the pocket over her heart. “But I've got a radio,” she said, “and it gets pretty quiet after Ashcroft.” They shook hands. It was a short, dry handshake, the kind you see between people who don't need to explain their job to each other.

        In the dome car, Ged had done the sum so often that the pencil had gone through the paper. There was only one hole left in the timetable: four hours, more or less, between here and the sea.

        “Three hundred and forty-five minus two hundred and forty,” he said. “A hundred and five.”

        Nobody had to look at the red line. Fifteen minutes. After four days and four and a half thousand kilometres, they needed fifteen minutes that didn't exist.

        “And that's with a green light all the way to Vancouver,” said Ged. “I've never seen that. Nobody has.”

        On the platform, Tilly waved with both arms until she was as small as a match. Doreen had closed her eyes. Loretta wrote the number on the board, and for the first time she didn't say anything funny.`, "asleep = i søvn; rucksack = ryggsekk; lamp post = lyktestolpe; cheat = jukse; thermos = termos; headlamp = hodelykt; promise = love; fold = brette; handshake = håndtrykk; do a sum = regne ut; exist = finnes; match = fyrstikk"),
        { f: serviett(15), t: "A new napkin. Arvid had to start again to make room." },
        Spm(["Arvid corrects himself in the middle of a sentence. Which mistake does he correct, and what does it tell us?", "<He says “in forty-one years” and changes it to “for forty-one years”. It shows that he has learnt something from the work with the letter, and that he wants to do this properly.>"], ["Why does the engineer say “I can't promise anything”, and why is Arvid not disappointed?", "<She doesn't decide which train goes first. The controller does. Arvid has done the same job and knows that she can't promise. That's why he respects her for saying it.>"], ["Do the sum. What time will they arrive if they are 105 minutes late, and why is that not enough?", "<8:00 + 105 minutes = 9:45. It takes half an hour to Canada Place, so Comfort would be there at 10:15. Registration closes at 10:00.>"]),
        To("**The letter in the pocket.** Work in threes: the engineer, the controller and a colleague who listens in. It is two in the morning. Prepare for five minutes and act out the conversation on the radio. The controller may say yes or no, but he must give a reason that you can believe."),
        "### Test deg selv\n\nHer trenger du både tone, struktur og blikk for feil."
      ], oppg: [
        O(1, "Formal or informal?\n\na) <I would be grateful for a reply.> b) <Give us a shout!> c) <Unfortunately, I cannot attend.> d) <Cheers, Ben> e) <I enclose the receipt.>", "Formelt: a, c, e. Uformelt: b, d."),
        O(2, "Match the start with the text: <complaint, application, review, essay, personal letter>.\n\na) <I am writing to apply for …> b) <Unfortunately, the lamp was broken when it arrived.> c) <You won't believe what the cat did.> d) <In this essay I will argue that …> e) <If you only see one film this winter, it shouldn't be this one.>", "a) <application> b) <complaint> c) <personal letter> d) <essay> e) <review>"),
        O(3, "There are five mistakes in this paragraph. Find them and correct them.\n\n<On the one side, school uniforms saves time. However they are expensive. My cousin, which lives in Leeds, had to buy three ties. As a result he cannot afford new shoes and he complains on it every day.>", "<On the one **hand**, school uniforms **save** time. However**,** they are expensive. My cousin, **who** lives in Leeds, had to buy three ties. As a result, he cannot afford new shoes, and he complains **about** it every day.> (Komma etter <As a result> er vanlig, men ikke påbudt.)"),
        O(4, "Two pupils finish an essay about plastic bags. Which ending is stronger, and why?\n\na) <In conclusion, plastic bags are bad. Another reason is that they are ugly. That was all I had to say.> b) <All in all, a bag that is used for twelve minutes should not last for hundreds of years. The question isn't what the shops will do. It is what is hanging in our own kitchens.>", "For eksempel: b. <The first ending brings in a new reason too late and then simply stops. The second one repeats the main idea with a contrast that we remember (twelve minutes and hundreds of years) and points to something the reader can do.>"),
        W(5, "Write a letter (120–150 words) to somebody who does a job that nobody ever thanks them for. Say what you have noticed, what it means to you, and one thing you would like to ask. Write a draft, get feedback on two things, and write it again.", "<Dear driver of the snowplough on Bakkevegen, You don't know me, but I know the sound of you. It comes at about a quarter to five, and then I know that I can sleep for two more hours and still get to school. I used to think that the roads were simply like that in the morning. In January, when you were ill, I found out that they weren't. It took me forty minutes to walk to the bus, and I met a badger. I would like to thank you for all the other mornings. I'd also like to ask you something: is it lonely, or is it nice to be the first one to see everything? Yours sincerely, Tuva, the yellow house, the one with the light on>")
      ] }
    ],
    sam: [
      "**Før du skriver:** Hvem leser? Hva vil jeg? Hvilken sjanger?",
      "**Formelt brev:** <Dear Sir or Madam – Yours faithfully. Dear Ms Pike – Yours sincerely.> Ingen sammentrekninger.",
      "**Klage:** fakta, ett ønske, en frist. **Søknad:** vis hva du har gjort. **Anmeldelse:** beskriv og vurder.",
      "**Avsnitt:** ett poeng, en grunn, et eksempel, en forklaring.",
      "**Essay:** innledning, grunner, motargument med svar, konklusjon og kilder.",
      "**Bindeord:** <However,> begynner en ny setning. <Although> binder to sammen.",
      "**Prosess:** <plan, draft, revise, edit>. Velg to ting å forbedre, og lag din egen feilliste."
    ], samf: hoyt(["How do you start and end a letter to somebody whose name you don't know?", "Explain the difference between revising and editing.", "What does a good paragraph need?", "Give one reason for and one reason against school uniforms. Use “on the one hand” and “on the other hand”.", "What makes a complaint work?", "Which mistakes are on your own list?"]) }
  ]);
}];
