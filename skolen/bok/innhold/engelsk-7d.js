/* Engelsk 7, kapittel 4: Can You Hear Me? Gåten og verktøyene står i engelsk-7.js */
BOKER["engelsk-7"].mer = [...(BOKER["engelsk-7"].mer || []), () => {
  const { NATT, DYP, LYS, CYAN, FAG, MORK, GRAA, KREM, ROD, GRONN, BLAA, LILLA, GUL, RUST, p, s, c, el, r, g, tx, MONO, klipp, fig, moth, vindu, mote, hode, folk, TONE, Les, Spm, chat, epost, lapp, ark, lagre, pil, O, W, Par, Bygg, Sorter, Rekke, Valg, Bug, Regel, Egg, Quest, To, ut } = BOKER["engelsk-7"].verktoy();
  const utenVetle = () => mote([[null, ""], ["carys", ""], ["tobi", ""], ["sadie", ""], ["lachie", ""], ["rao", ""]], { maks: 860, alt: "Videomøte. Den første ruta er mørk og tom. I de andre er Carys, Tobi, Sadie, Lachie og Ms Rao." });
  const pingpong = () => { const boble = (x, y, b, t, f, h) => r(x, y, b, 46, f, 14) + p(h ? `M${x + b - 40} ${y + 44}l22 20l-4 -22z` : `M${x + 40} ${y + 44}l-22 20l4 -22z`, f) + tx(x + b / 2, y + 31, t, { s: 21, v: 600 }); return fig(900, 330, r(0, 0, 900, 330, "#eef1fa") + r(120, 250, 660, 14, GRONN) + r(446, 214, 8, 36, "#fff", 0, `stroke="${GRAA}" stroke-width="2"`) + r(180, 264, 12, 50, GRAA) + r(708, 264, 12, 50, GRAA) + g(70, 322, 1, folk("tobi", 0, 0, 7)) + g(834, 322, 1, folk("sadie", 0, 0, 7)) + c(330, 232, 9, "#fff", `stroke="${MORK}" stroke-width="3"`) + s("M350 226q50 -26 96 -22", GRAA, 3, 'stroke-dasharray="3 9"') + boble(128, 20, 300, "I play the drums.", TONE.tobi) + boble(470, 60, 300, "Cool! How long have you played?", TONE.sadie, 1).replace('font-size="21"', 'font-size="18"') + boble(128, 122, 330, "Since I was seven. Do you play?", TONE.tobi) + boble(500, 162, 272, "No, but I sing. Badly!", TONE.sadie, 1), "Tobi og Sadie spiller bordtennis med ord. I play the drums. Cool! How long have you played? Since I was seven. Do you play? No, but I sing. Badly!", 820); };
  const trykk = () => ark("One sentence, five meanings", [["I", "didn't say he built it.", "(Somebody else said it.)"], ["", "I DIDN'T say he built it.", "(You're wrong!)"], ["", "I didn't SAY he built it.", "(But maybe I thought it.)"], ["", "I didn't say HE built it.", "(It was another person.)"], ["", "I didn't say he BUILT it.", "(Maybe he only painted it.)"]], { f: LILLA, min: .1 });
  const brevdeler = () => { const L = [["Dear Ms Rao,", 46, "greeting", 1], ["I am writing about my account.", 96, "why you're writing", 1], ["Yesterday I changed my password. However, …", 146, "the details", 1], ["Could you please help me?", 196, "what you want", 1], ["I look forward to hearing from you.", 246, "polite ending", 1], ["Yours sincerely, Vetle", 296, "goodbye and name", 1]]; return fig(900, 330, r(0, 0, 900, 330, "#eef1fa") + r(20, 10, 540, 310, "#fff", 6, `stroke="${BLAA}" stroke-width="3"`) + L.map(([a, y, b]) => tx(44, y, a, { s: 22, a: "start", v: 550 }) + s(`M566 ${y - 7}H610`, FAG, 3) + tx(622, y, b, { s: 23, a: "start", f: FAG })).join(""), "Et formelt brev med seks deler: greeting, why you're writing, the details, what you want, polite ending, goodbye and name.", 820); };
  const lydbolge = () => { const V = [6, 10, 22, 14, 8, 30, 46, 22, 12, 8, 34, 52, 40, 16, 8, 6, 8, 40, 8, 40, 8, 6, 44, 8, 44, 8, 44, 8, 6, 6, 10, 18, 26, 18, 10, 6, 8, 42, 8, 42, 8, 6, 12, 20, 12, 8]; return vindu(900, 210, r(0, 0, 900, 210, NATT) + V.map((h, i) => r(30 + i * 18.3, 104 - h, 11, h * 2, i > 15 && i < 28 || i > 36 && i < 41 ? LYS : "#6f7fc0")).join("") + tx(150, 196, "a kettle", { s: 22, f: "#cfd6ee" }) + tx(428, 196, "click, click. click, click, click", { s: 22, f: LYS }) + tx(660, 28, "“One, two, tree …”", { s: 20, f: "#cfd6ee" }), { tittel: "SOUND EDITOR", hoyre: "room6_kitchen", alt: "Lydbølger i et lydprogram. Først a kettle, så click, click, click, click, click, og helt svakt: One, two, tree.", maks: 820 }); };
  const munn = () => fig(900, 250, [["th", "tunga mellom tennene", "three · think · both", "#e6def0"], ["w", "runde lepper, ingen tenner", "west · wine · why", "#d2ebe7"], ["z", "som s, men med stemme", "prize · zoo · eyes", "#fbeac2"]].map(([a, b, d, f], i) => { const x = i * 302, m = x + 146; return r(x, 0, 296, 250, f, 10) + tx(x + 40, 48, a, { s: 40, f: FAG, v: 800, a: "start" }) + (i === 0 ? el(m, 112, 72, 42, "#c25a5a") + el(m, 112, 54, 25, "#4b1a22") + r(m - 42, 90, 84, 14, "#fff", 4) + r(m - 38, 124, 76, 12, "#fff", 4) + el(m, 118, 26, 12, "#e98a90") : i === 1 ? el(m, 112, 38, 40, "#c25a5a") + el(m, 112, 15, 17, "#4b1a22") : el(m, 112, 76, 32, "#c25a5a") + r(m - 54, 99, 108, 26, "#fff", 8) + s(`M${m - 54} 112H${m + 54}M${m - 27} 99v26M${m} 99v26M${m + 27} 99v26`, "#c9ced8", 2.5)) + tx(m, 190, b, { s: 20, v: 600 }) + tx(m, 226, d, { s: 23, v: 800 }); }).join(""), "Tre munner. th: tunga mellom tennene, three, think, both. w: runde lepper, west, wine, why. z: som s med stemme, prize, zoo, eyes.", 820);
  return ut([
{ navn: "Can You Hear Me?", f: utenVetle(), laer: ["Starte en samtale, holde den i gang og avslutte den", "Være uenig uten å bli uvenner, og be om unnskyldning", "Skrive ulikt til en venn og til en voksen du ikke kjenner", "Lytte etter hovedsak, detaljer og ironi", "Bruke trykk og tonefall, og si <th, w> og stemt <s>"], inn: [
  "Du kan kunne tusen engelske ord og alle verbene, og likevel få til en elendig samtale. Det handler ikke bare om hva du sier, men om hvem du sier det til, hvordan du sier det, og om du hører på svaret.\n\nTeam Lag fikk lære det på den harde måten. Lørdag 13. februar gikk møtet deres i grøfta på under to minutter. Her får du hele samtalen, slik at du kan finne ut hva som gikk galt, og gjøre det bedre selv."
], del: [
  { navn: "The meeting that went wrong", ferd: ["e7-samtale"], km: "KM13358 KM13357 KM13355", antall: [1, 1, 1, 1, 1], inn: [
    "Fordel rollene, og les møtet høyt: Ms Rao, Vetle, Sadie, Carys, Tobi og Lachie. Den som er Lachie, har få replikker, men en viktig jobb. Legg merke til når han prøver å si noe, og hva som skjer da. Les én gang til, og stopp der du mener at samtalen kunne ha snudd.",
    Les("Ninety seconds", "<The Sixth Door>, del 11. Lørdag 13. februar.", `**Ms Rao:** I've had an answer from the company. They've checked which account has made the changes in Room 6. I'm sorry, but it's Vetle's.

      **Vetle:** That's impossible.

      **Sadie:** Is it? You're the programmer. You've got a pair of those mittens. And all the mistakes in the notes are Norwegian mistakes!

      **Vetle:** I don't make mistakes like that.

      **Carys:** You couldn't even see what was wrong with “Yesterday came the boat”.

      **Vetle:** So now it's a crime to be Norwegian?

      **Tobi:** Nobody said that.

      **Lachie:** Can I say something?

      **Sadie:** Not now, Lachie. Vetle, why didn't you just tell us?

      **Vetle:** Because there's nothing to tell! You've already decided. You're not asking me, you're just waiting for me to stop talking.

      **Ms Rao:** Let's all take a break. Vetle, would you like to …

      *(One of the pictures goes black.)*

      **Tobi:** He's gone.`, "company = firma; account = konto; crime = forbrytelse; decide = bestemme seg; take a break = ta en pause"),
    Spm(["Which three clues point to Vetle?", "<The changes come from his account, he has the same mittens, and the mistakes are Norwegian.>"], ["Who tries to say something, and what happens?", "<Lachie. Sadie doesn't let him speak.>"], ["<You're just waiting for me to stop talking.> Hva mener Vetle at de andre gjør galt?", "De spør, men lytter ikke til svaret. De har bestemt seg på forhånd."]),
    "### Hva gikk galt?\n\n- De spurte for å **anklage**, ikke for å få vite noe: <Why didn't you just tell us?>\n- Setningene begynte med <**you**>: <You've got … You couldn't even …> Da må den andre forsvare seg.\n- Ingen viste at de hadde **hørt** det Vetle sa.\n- Lachie, som visste noe viktig, slapp ikke til.\n\nMs Rao ringte til faren til Vetle samme kveld. Dagen etter prøvde de en gang til, og nå hadde alle hatt tid til å tenke.",
    Les("The second try", "<The Sixth Door>, del 12. Søndag 14. februar.", `**Ms Rao:** Thank you for coming back, Vetle. We'll start again. This time, one person speaks at a time.

      **Carys:** Can I go first? I'm sorry, Vetle. I was so busy being right that I forgot to be fair.

      **Vetle:** That's OK. I see why you thought so. I'd probably have thought the same.

      **Sadie:** I'm sorry, too. I asked questions, but I didn't listen to the answers. What do *you* think has happened?

      **Vetle:** I honestly don't know. I haven't built that room. But if it's my account, somebody else must be using it.

      **Tobi:** That's a good point. Who could that be?

      **Vetle:** Nobody else knows my password. Not even my mum.

      **Lachie:** Can I say something *now*?

      **Sadie:** Of course. Sorry about yesterday. Go ahead.

      **Lachie:** I don't think it's a hacker. I've never heard of a hacker who boils water every morning. I'm not completely sure, but I think it's somebody who's at home, and who isn't in a hurry.

      **Ms Rao:** That's interesting, Lachie. Vetle, could you change your password tonight, and tell your parents what's going on? Then we'll see if anything changes.

      **Vetle:** I'll do it right away. And … thanks for asking me.`, "fair = rettferdig; probably = sannsynligvis; honestly = ærlig talt; boil = koke; go ahead = bare si det, vær så god; be in a hurry = ha dårlig tid; right away = med en gang"),
    "### En samtale er som bordtennis\n\nSvarer du bare <Yes> eller <I don't know>, faller ballen i gulvet. Svar, legg til litt, og slå ballen tilbake med et spørsmål. Spørsmål som begynner med <how, why> eller <what>, gir lengre svar enn spørsmål som kan besvares med ja eller nei.",
    { f: pingpong() },
    { tab: [["Når du vil …", "kan du si …"], ["starte", "<Hi! Is this seat free? · Have you been here before? · I love your jacket.>"], ["vise at du lytter", "<Really? · No way! · I see. · That must have been hard.>"], ["få vite mer", "<What happened then? · How come? · What do you mean by …?>"], ["få tid til å tenke", "<Well, … · Let me think. · That's a good question.>"], ["slippe til", "<Sorry to interrupt, but … · Can I just add something?>"], ["ta med en som er stille", "<What about you, Tobi? · What do you think?>"], ["skifte tema", "<By the way, … · That reminds me of …>"], ["avslutte", "<I'd better go now. · It was nice talking to you. · Speak soon!>"]] },
    "### Å være uenig på en god måte\n\nPå norsk kan vi si «nei, det er jeg helt uenig i» uten at noen blir sure. På engelsk høres det ofte hardt ut. Vis først at du har hørt etter. Så kommer meningen din, med en grunn.",
    { tab: [["For hardt", "Bedre"], ["<No, you're wrong.>", "<I see what you mean, but I think …>"], ["<That's stupid.>", "<I'm not sure about that. What if …?>"], ["<I don't agree.>", "<That's a good point. On the other hand, …>"], ["<Whatever.>", "<Let's agree to disagree.>"]] },
    "### Trykket flytter meningen\n\nEngelsk har mye melodi. Ordet du legger trykk på, bestemmer hva du egentlig sier. Les linjene høyt, og overdriv.",
    { f: trykk(), t: "Rare setninger er gode å øve på. Prøv også <“She never said that he took my bike.”>" },
    Bug("<A: I went to London last week. B: OK. A: Do you like music? B: Yes. A: … B: What do you mean with that? It is not my fault that you are angry.>", "<A: I went to London last week. B: **Lucky you! What did you do there?** A: Do you like music? B: **Yes, I do. I play the guitar. What about you?** B: What do you mean **by** that? **I'm sorry that I didn't listen. What can I do?**>\n\n«Hva mener du **med** det?» heter <What do you mean **by** that?>"),
    To("**Three role plays.** Choose one, plan for two minutes, and act it out. Use at least five phrases from the tables.\n\n- <Two strangers wait for a bus that never comes.>\n- <You borrowed a friend's game and lost it. Say sorry, and find a solution.>\n- <Two judges have to choose one winner, and they disagree completely.>"),
    Regel("Svar + litt til + spørsmål tilbake.\n\nUenig? <**I see what you mean, but** …>\n\nUnnskyldning: Si hva du gjorde, ikke hva den andre følte. <I'm sorry that **I didn't listen**.>")
  ], oppg: [
    O(1, "What do you use these phrases for: to start, to keep going or to end a conversation?\n\na) <It was nice meeting you.> b) <What happened then?> c) <Hi! Is this seat free?> d) <I'd better go now.> e) <Really? How come?>", "a) <end> b) <keep going> c) <start> d) <end> e) <keep going>"),
    Par(2, "Match the hard sentence and the polite sentence.", [["<You're wrong.>", "<I'm not sure I agree with that.>"], ["<Be quiet!>", "<Could you speak a bit more quietly, please?>"], ["<That's a bad idea.>", "<It's an interesting idea, but what if it rains?>"], ["<I don't care.>", "<You can decide. I'm happy with both.>"]]),
    O(3, "Hit the ball back! Write an answer with a little extra and a question.\n\na) <I've got a new dog.> b) <I hate Mondays.> c) <Where are you from?> d) <I've never eaten brown cheese.>", "For eksempel: a) <Lucky you! What's its name?> b) <Me too, especially before nine o'clock. What's your favourite day?> c) <I'm from Harstad. It's in the north of Norway. Have you ever been there?> d) <You should try it on a waffle. What do you usually have on bread?>", { linjer: 5 }),
    O(4, "Read the first meeting again. Choose three lines and rewrite them so that they sound kinder, but still say what the person thinks.", "For eksempel: Sadie: <The changes come from your account, and the mistakes look Norwegian. Can you help us to understand that?> Carys: <You didn't notice the mistake in “Yesterday came the boat”. I was a bit surprised.> Sadie: <Just a second, Vetle. I think Lachie wants to say something.>", { linjer: 5 }),
    W(5, "Write a conversation (at least twelve lines) between two people who disagree about something small, for example who should sit by the window. It must start badly and end well. Mark the turning point with a star.", 0, "<A: That's my seat. B: I don't see your name on it. A: I always sit there! B: Always? The bus is new. A: … B: … \* A: You're right. I'm sorry. I get sick when I can't see out. B: Oh, I didn't know that. I just like the view. A: We could swap halfway. B: Good idea. Do you want to go first? A: Thanks. I'm Jonas, by the way. B: Mina. Tell me if you see a moose.>")
  ] },

  { navn: "Dear Ms Rao", ferd: ["e7-mottaker"], km: "KM13357 KM13358 KM13366 KM13368", antall: [1, 1, 1, 1, 1], inn: [
    "Onsdag 10. februar, tre dager før det store møtet, hadde Carys sendt en melding til Vetle. Hun har gitt lov til at den står her. «Kanskje noen andre slipper å gjøre det samme», sa hun.",
    { f: chat([["carys", "ok vetle its not funny any more. just TELL us. u r the only one who thinks those sentences r fine lol. everybody knows"]], { tittel: "Wednesday 10 February, 22.47" }) },
    "Meldingen var sendt sent på kvelden, på tjue sekunder. Verken <lol> eller små bokstaver gjorde den snill. En skjerm viser ikke ansiktet ditt, så leseren må gjette på tonen, og vi gjetter ofte på det verste.\n\nSeks dager senere skrev Vetle en e-post til Ms Rao. Han brukte en halvtime på den.",
    { f: epost({ fra: "Vetle", til: "Ms Rao", dato: "Tuesday 16 February, 16.05", emne: "New changes in Room 6", tekst: "Dear Ms Rao,\n\nI am writing about my account. I changed my password on Sunday evening, as you asked me to, and I have not told anybody the new one. This morning, however, there was a new sign in Room 6. It says THANK YOU FOR ALL YOU HAVE TAUGHT ME, and according to the log it was made at 04.15.\n\nI do not understand how this is possible. Could you please help me to find out what has happened?\n\nI would also like to thank you for calling my father on Saturday. It helped.\n\nI look forward to hearing from you.\n\nYours sincerely,\nVetle" }) },
    { f: epost({ fra: "Ms Rao", til: "Vetle", dato: "Tuesday 16 February, 17.30", emne: "Re: New changes in Room 6", tekst: "Dear Vetle,\n\nThank you for a clear and polite e-mail. You are not in trouble. You have done exactly the right thing.\n\nI have locked the game for now. Nobody can change anything until we know more, not even you.\n\nThere is one thing you should know. A new password is not always enough. If you have forgotten to log out somewhere, that phone or computer can stay logged in for months. Please think carefully: where have you used your account?\n\nKind regards,\nMs Rao" }) },
    { f: chat([["vetle", "Hi! I've logged out at school, in the library, on Mum's laptop and on Dad's. And I've checked my phone. That's everything, I think."], ["rao", "Well done. Thanks, Vetle."]], { tittel: "Wednesday 17 February" }), t: "Har han husket alt? Bla tilbake til sporene dine fra kapittel 2." },
    Spm(["Find three differences between Carys's message and Vetle's e-mail.", "For eksempel: <Vetle uses capital letters and full stops, he doesn't use short forms like “u” and “r”, he is polite, and he says exactly what he wants.>"], ["Why has Ms Rao locked the game?", "<So that nobody can change anything until they know who is using Vetle's account.>"], ["Which place has Vetle forgotten? Look at your clue notebook.", "Sammenlign med lista i 2A. Han har ikke nevnt ett av stedene der han har logget inn. Skriv det i sporboka di, men ikke rop det høyt."]),
    "### Hvem skal lese det?\n\nDu kler deg ikke likt på stranda og i en begravelse. Slik er det med språk også. Til en venn kan du skrive kort og slurvete. Til noen du ikke kjenner, eller når saken er alvorlig, trenger du **formelt språk**.",
    { tab: [["", "Til en venn", "Til en du ikke kjenner"], ["hilsen", "<Hi Tobi! Hey!>", "<Dear Ms Rao, Dear Mr Hill,>"], ["kortformer", "<I'm, don't, can't>", "<I am, do not, cannot>"], ["be om noe", "<Can you help me?>", "<Could you please help me?>"], ["ønske", "<I want to know …>", "<I would like to know …>"], ["dårlig nytt", "<Sorry, I can't come.>", "<Unfortunately, I am unable to come.>"], ["takk", "<Thanks a lot!>", "<Thank you very much for your help.>"], ["slutt", "<See ya! Love, Cheers,>", "<Yours sincerely, Kind regards,>"]], t: "<Ms> /miz/ brukes om alle kvinner, <Mr> /MISS-ter/ om alle menn. Vet du ikke navnet, begynner du med <Dear Sir or Madam> og slutter med <Yours faithfully>." },
    "Engelsk har bare ett ord for «du», «dere» og «De»: <you>. Derfor må høfligheten sitte i resten av setningen, og briter pakker inn en god del mer enn vi gjør. <Give me the form> høres ut som en ordre. <**Could I have** the form, **please**?> er helt vanlig.",
    { f: brevdeler(), t: "Seks deler i et formelt brev eller en formell e-post. I USA er <Sincerely,> vanligst til slutt." },
    { eks: "Gjør meldingen formell: <hey can u tell me when the pool opens?? thx>", los: ["Hvem får den? Svømmehallen, altså noen du ikke kjenner.", "Hilsen: <Dear Sir or Madam,>", "Hva vil du vite? <Could you please tell me when the pool opens on Saturdays?> Husk at spørsmålet ikke skal snus inni setningen.", "Slutt: <Thank you for your help. Kind regards, Nora>"] },
    "### Forkortelser og emojier\n\n<LOL, BTW> (<by the way>), <IDK> (<I don't know>), <ASAP> (<as soon as possible>) og <FYI> (<for your information>) er greie mellom venner. Alt i STORE BOKSTAVER leses som roping. Og et smilefjes til slutt gjør ikke en slem setning snill.",
    Bug("<Dear Ms Rao, I wanna know when we start lol. Give me an answer fast. Hugs, Vetle>", "<Dear Ms Rao, **I would like to know** when we start. **I look forward to your answer.** **Yours sincerely,** Vetle>\n\nDen vanligste feilen er å blande stilene. Bestem deg først, og hold tonen hele veien."),
    Regel("- <Never share your password. A real company will never ask for it.>\n- <Log out when you've used somebody else's phone, tablet or computer.>\n- <Change your password if something is wrong, and choose “log out of all devices”.>\n- <Don't answer messages that make you feel bad. Take a screenshot, and show it to an adult.>\n\nTrenger du noen å snakke med, er **Alarmtelefonen for barn og unge, 116 111**, åpen hele døgnet og gratis.", { navn: "Safe mode" }),
    To("**Same message, three readers.** You can't come to a birthday party on Saturday. Tell it to <1 your best friend, 2 your grandfather's neighbour, who has invited the whole street, 3 the mayor>. Your partner guesses who you're talking to."),
    Regel("Formelt: hele ord, <could, would like, unfortunately, Yours sincerely>.\n\nUformelt: <I'm, wanna, thanks, see ya>.\n\nVelg én stil. Les meldingen én gang til før du sender den.")
  ], oppg: [
    Sorter(1, "Formal or informal?", { "<formal>": ["<Dear Mr Hill,>", "<I would like to know …>", "<Kind regards,>"], "<informal>": ["<Hey!>", "<I wanna know …>", "<See ya!>"] }),
    O(2, "Write the whole words.\n\na) I'm b) can't c) BTW d) they've e) IDK f) ASAP", "a) <I am> b) <cannot> c) <by the way> d) <they have> e) <I don't know> f) <as soon as possible>"),
    O(3, "Make these sentences polite.\n\na) Give me a glass of water. b) I want to talk to the teacher. c) Tell me the price. d) I can't come.", "For eksempel: a) <Could I have a glass of water, please?> b) <I would like to talk to the teacher, please.> c) <Could you please tell me the price?> d) <Unfortunately, I can't come.> eller <I'm afraid I can't come.>", { linjer: 4 }),
    O(3, "Put Tobi's message to a museum in the right order.\n\na) Yours faithfully, Tobi b) Could you please tell me if groups get a lower price? c) Dear Sir or Madam, d) I am writing to ask about tickets for our class. e) I look forward to hearing from you.", "<c, d, b, e, a>"),
    O(4, "Rewrite Carys's message from 10 February. She may still ask Vetle about the sentences, but it must be a message that a friend would like to get.", "For eksempel: <Hi Vetle, I've got a question, and I hope it's OK to ask. You thought the sentences in Room 6 looked fine, but to me they look Norwegian. Do you know anything about it? I'm not angry, I'm just curious. Call me if you'd rather talk. Carys>", { linjer: 6 }),
    W(5, "Write a formal e-mail to a company, a museum or a sports club in an English-speaking country. Ask three questions about something that you really want to know. Use all six parts of the letter.", 0, "<Dear Sir or Madam, I am a pupil at a school in Norway, and I am writing a project about slate. I have three questions about your museum. Could you please tell me how deep the mine is? I would also like to know if children worked there in the past. Finally, I wonder if the lake in the mine is real. Thank you very much for your help. I look forward to hearing from you. Yours faithfully, Nora>")
  ] },

  { navn: "Level Up Radio", ferd: ["e7-lytt"], km: "KM13356 KM13355 KM13363", antall: [1, 1, 1, 1, 1], inn: [
    "Torsdag 18. februar var Lachie gjest i podkasten til Level Up. Sett dere sammen tre og tre, og les manuset høyt. Den som ikke har rolle, lukker boka og bare lytter. Etterpå bytter dere.",
    Les("One, two, tree", "Fra podkasten <Level Up Radio>, torsdag 18. februar. Med Bex, Danny og Lachie.", `**Bex:** Hello, and welcome back to *Level Up Radio*. I'm Bex.

      **Danny:** And I'm Danny. It's raining, the heating's broken, and I've never been happier.

      **Bex:** He's wearing two hats. So, today we're going to talk about, well, what everybody's talking about: Room 6. Our guest makes the sound for *Five Doors*. Lachie, thanks for getting up so early.

      **Lachie:** No worries.

      **Danny:** So you've been listening to an empty room for, what, four weeks? That sounds *really* exciting.

      **Lachie:** It is, actually! At first I thought it was just noise. But then I put on my good headphones, and I heard a kettle. And after the kettle, there's this other thing. It goes click, click. Click. Click, click, click.

      **Bex:** You mean, like a clock?

      **Lachie:** That's what I thought. However, a clock is regular, and this isn't. It stops, you know, as if it has to think, and then it goes on.

      **Danny:** A thinking clock. Lovely.

      **Lachie:** And on one of the recordings there's a voice. It's very quiet. It says, “One, two, tree.”

      **Bex:** Tree? As in … a forest?

      **Lachie:** Well, that's the question. Who counts trees at five in the morning?

      **Danny:** Right. So we're looking for somebody with a kettle who likes trees. That's, like, hardly anybody.

      **Bex:** Thank you, Danny. You've been a great help, as always.`, "heating = varmeanlegg; guest = gjest; noise = støy; headphones = hodetelefoner; kettle = vannkoker, kjele; regular = jevn, regelmessig; recording = opptak; hardly anybody = nesten ingen", { bred: true }),
    { f: lydbolge(), t: "Lydfila til Lachie. Klikkene kommer i små grupper, ikke jevnt og trutt." },
    Spm(["What is the main news in the podcast? Use one sentence.", "<Lachie has heard a kettle, a clicking sound and a voice in Room 6.>"], ["Why can't it be a clock?", "<Because a clock is regular, and this sound stops and starts.>"], ["Find three lines where Danny or Bex means the opposite of what they say.", "<“I've never been happier.” “That sounds really exciting.” “You've been a great help, as always.”> Også <“That's, like, hardly anybody”> er ironisk: Danny mener at det kan være nesten hvem som helst."], ["What do you think the voice is really saying?", "Tenk på hvordan <three> høres ut hvis du ikke får til den første lyden."]),
    "### Lytt i tre omganger\n\n1. **Før:** Hva handler det om? Gjett fem ord du tror du får høre.\n2. **Første gang:** Hør bare etter hovedsaken. Ikke stopp ved ord du ikke kan, for da mister du de ti neste.\n3. **Andre gang:** Les spørsmålene først, og jakt på detaljene.\n\nTrenger du en tredje gang, tar du den. Det gjør voksne også.",
    "### Ord du kan la gå forbi, og ord du må gripe\n\nNår folk snakker, trenger de tid til å tenke. Da fyller de på med <well, so, you know, like, right, actually>. De betyr nesten ingenting. Andre små ord er veiskilt. Hører du dem, kommer det noe viktig rett etterpå.",
    { tab: [["Du hører", "Da kommer det"], ["<but, however, although>", "en motsetning, og ofte selve poenget"], ["<because, that's why, so>", "en grunn eller en følge"], ["<for example, like when>", "et eksempel"], ["<first of all, then, finally>", "neste punkt i rekka"], ["<the thing is, what I mean is>", "det personen egentlig vil si"]] },
    "### Når noen mener det motsatte\n\nDet heter **ironi**, <irony>. Ordene sier én ting, og situasjonen sier en annen. Briter er glade i det, og de ler sjelden mens de gjør det. Spør deg: Stemmer ordene med det som skjer? Er stemmen flatere enn ordene skulle tilsi?",
    { tab: [["Situasjonen", "Det som blir sagt", "Det som menes"], ["Bussen kjørte rett forbi.", "<Oh, brilliant.>", "<Oh no!>"], ["Bror din har spist opp kaka.", "<Thanks for saving me some.>", "<You should have saved me some.>"], ["Det regner sidelengs.", "<Lovely weather for a picnic!>", "<The weather is terrible.>"]], t: "I en tekstmelding hører ingen stemmen din. Derfor går ironi ofte galt på skjerm." },
    "### Ordene gror sammen\n\nI rask tale står ikke ordene hver for seg. Kjenner du disse, blir det mye lettere å følge med:",
    { tab: [["Det som sies", "Det som menes"], ["/WODD-ja WÅNT/", "<What do you want?>"], ["/GON-na/", "<going to>, ofte skrevet <gonna>"], ["/WÅN-na/", "<want to>, ofte skrevet <wanna>"], ["/DIDD-ja/", "<did you>"], ["/a KØPP-a TII/", "<a cup of tea>"]], t: "Skriv <gonna> og <wanna> bare til venner, eller når noen snakker i en fortelling." },
    "### Tre lyder den norske munnen må lære",
    { f: munn(), t: "Kjenn etter med fingeren foran munnen. På <th> skal du kjenne luft og nesten bite deg i tunga." },
    { tab: [["Lyd", "Sier du feil …", "… blir ordet et annet"], ["<th>, uten stemme", "<**th**ree, **th**in, **th**ought>", "<tree, tin, taught>"], ["<w>", "<**w**et, **w**est, **w**ine>", "<vet, vest, vine>"], ["<z>, stemt s", "<eye**s**, pri**z**e, pea**s**>", "<ice, price, peace>"]], t: "I <the, this, mother> er <th> stemt, /dh/. Da surrer det i tunga." },
    Bug("<Tree vomen vent to a wery vet willage in Vales.>", "<**Th**ree **w**omen **w**ent to a **v**ery **w**et **v**illage in **W**ales.>\n\nMange nordmenn har lært at <w> er viktig, og setter den inn overalt. Men <very, village, visit> og <video> har helt vanlig v."),
    To("**The ear test.** Read one word from each pair: <three/tree, thin/tin, wet/vet, west/vest, eyes/ice, prize/price>. Your partner points at the word they hear. How many out of six? Swap roles.\n\n**Tongue-twister:** <Thirty-three thieves thought that they'd thrilled the throne on Thursday.>"),
    Egg("<Podcast> er satt sammen av <iPod> og <broadcast> (sending). Ordet dukket opp i en britisk avis i 2004. Spilleren er borte fra butikkene, men ordet lever videre."),
    Regel("Hovedsaken først, detaljene etterpå.\n\nGrip tak i <**but, however, because, the thing is**>.\n\nPasser ikke ordene til situasjonen? Da er det kanskje **ironi**.\n\n<**th**ree> med tunga · <**w**et> med runde lepper · <eye**z**> med stemme")
  ], oppg: [
    Sorter(1, "Which words can you let go, and which must you catch?", { "<let it go>": ["<well>", "<you know>", "<like>"], "<catch it>": ["<however>", "<because>", "<but>"] }),
    O(2, "Write the full words.\n\na) <I'm gonna call her.> b) <Do you wanna come?> c) /WODD-ja think?/ d) <A lotta people like it.>", "a) <I'm going to call her.> b) <Do you want to come?> c) <What do you think?> d) <A lot of people like it.>", { linjer: 4 }),
    O(3, "Ironic or honest?\n\na) The bus is forty minutes late. <“I just love this bus.”> b) Your friend has got a new haircut. <“It really suits you!” she says and smiles.> c) Dad has dropped the whole cake on the floor. <“Well done,” says Mum.> d) Your team has won 5–0. <“That went well,” says the coach.>", "a) <ironic> b) <honest> c) <ironic> d) <honest> (men en trener som liker underdrivelser, kan gjøre det til en spøk)"),
    O(3, "Ask somebody to read this aloud twice while you listen. Cover it with your hand first. Then answer.\n\n<“Good morning. The ferry to the island will leave at ten fifteen. However, because of the wind, it won't stop at the old harbour today. If you want to see the seals, you'll have to walk from the village. It takes about forty minutes. Bring good shoes. And no, the café isn't open.”>\n\na) When does the ferry leave? b) What is different today, and why? c) How can people see the seals? d) What shouldn't you expect to find?", "a) <At ten fifteen (10.15).> b) <It won't stop at the old harbour, because of the wind.> c) <They can walk from the village. It takes about forty minutes.> d) <An open café.>", { linjer: 4 }),
    O(4, "Read what the coach says, and listen between the lines. Then discuss the questions with a partner.\n\n<“Well, you know, we had a good first half. We were fast, and we were brave. The thing is, though, a match has two halves. And, well, some of us seem to have gone home at half-time.”>\n\na) What is he happy with? b) What is he unhappy with? c) Which words warn you that criticism is coming? d) Did somebody really go home?", "a) <The first half: the team was fast and brave.> b) <The second half. They stopped working hard.> c) <The thing is, though.> d) <No. He means that they stopped trying.>"),
    W(5, "Write a podcast script for two hosts and one guest (at least fourteen lines). The guest has found something strange. Use three words that you can let go, two words that you must catch, and one ironic comment. Then record it, or act it out.", 0, "<Bex: Welcome back! Today's guest, Nora, has found, well, a sock. Danny: Finally, some real news. Nora: It isn't just a sock. It's three metres long. Bex: You mean, like, for a giraffe? Nora: That's what I thought. However, giraffes don't wear size 38. Danny: Who told you that? Nora: The thing is, there was a note in it. Bex: What did it say? Nora: “Not finished yet.” Danny: Well, I can't sleep tonight.>")
  ] }
], sam: [
  "**Samtale:** Svar, legg til litt, og spør tilbake. <What about you?>",
  "**Uenig:** <I see what you mean, but I think …>",
  "**Trykket** flytter meningen: <I didn't say **he** built it.>",
  "**Formelt:** <Dear Ms Rao, … I would like to … Could you please …? Yours sincerely,>",
  "**Uformelt:** <Hi! … I'm, can't, wanna … See you!>",
  "**Trygg på nett:** Del aldri passord, logg ut når du har lånt en skjerm, og si fra til en voksen.",
  "**Lytt** etter hovedsaken først. Grip tak i <but, however, because>.",
  "**Lyder:** <**th**ree> er ikke <tree>, <**w**et> er ikke <vet>, <eye**s**> er ikke <ice>."
], samf: lagre(4, ["How do you start talking to somebody that you don't know?", "Somebody says, “Football is boring.” Disagree in a friendly way.", "Say “I didn't say he built it” in three different ways.", "Say the first and the last line of a formal e-mail.", "Say these words: three, the, wet, vet, eyes, ice.", "What can Lachie hear in Room 6? What do you think it is?"]) }
  ]);
}];
