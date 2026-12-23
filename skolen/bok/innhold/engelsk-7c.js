/* Engelsk 7, kapittel 3: The Sentence Machine. Gåten og verktøyene står i engelsk-7.js */
BOKER["engelsk-7"].mer = [...(BOKER["engelsk-7"].mer || []), () => {
  const { NATT, DYP, LYS, CYAN, FAG, MORK, GRAA, KREM, ROD, GRONN, BLAA, LILLA, GUL, RUST, p, s, c, el, r, g, tx, FONT, MONO, klipp, fig, moth, rose, vindu, hode, folk, trapp, klosser, Les, Spm, chat, lapp, ark, lagre, setning, pil, O, W, Par, Bygg, Sorter, Rekke, Valg, Bug, Regel, Egg, Quest, To, ut } = BOKER["engelsk-7"].verktoy();
  // Fargene på leddene: subjekt blå, verbal rød, objekt grønn, indirekte objekt lilla, predikativ gull, adverbial grå
  const SU = BLAA, VE = ROD, OB = GRONN, IO = LILLA, PR = GUL, AD = GRAA;
  const kloss = (l, y, b = 1000) => { const k = klosser(l.map(t => [t, "#a9764a"]), { s: 34, hoyde: 74, under: false }); return g((b - k.b) / 2, y, 1, k.inni); };
  const maskinen = () => vindu(1000, 300, r(0, 0, 1000, 300, "#e8e0cb") + [...Array(32)].map((_, i) => r(i * 32, 0, 3, 300, "#d9cfb5")).join("") + r(40, 126, 920, 12, "#7a5230") + r(40, 252, 920, 12, "#7a5230") + kloss(["GAVE", "A BOOK", "US", "THE TEACHER"], 50) + [...Array(4)].map((_, i) => `<rect x="${130 + i * 190}" y="176" width="170" height="74" rx="8" fill="none" stroke="#a9764a" stroke-width="4" stroke-dasharray="12 9"/>`).join("") + moth(930, 126, 6), { hoyre: "Room 6", alt: "Fire treklosser på ei hylle: GAVE, A BOOK, US, THE TEACHER. Under er det fire tomme plasser. Moth sitter på hylla." });
  const leddene = () => setning([[["The teacher", SU, "subjekt"], ["gave", VE, "verbal"], ["us", IO, "indirekte objekt"], ["a book", OB, "direkte objekt"]], [["The room", SU, "subjekt"], ["is", VE, "verbal"], ["cold", PR, "predikativ"], ["in the morning", AD, "adverbial"]], [["We", SU, "subjekt"], ["found", VE, "verbal"], ["a map", OB, "direkte objekt"], ["behind the door", AD, "adverbial"], ["today", AD, "adverbial"]]], { b: 940, s: 27 });
  const byttes = () => fig(900, 330, r(0, 0, 900, 330, "#f3f5fb") + tx(30, 42, "Norsk: verbet står alltid som nummer to", { s: 22, a: "start", v: 800 }) + g(30, 58, 1, klosser([["I går", AD], ["kom", VE], ["båten", SU]], { s: 28, under: false }).inni) + tx(30, 192, "English: the subject comes before the verb", { s: 22, a: "start", v: 800 }) + g(30, 208, 1, klosser([["Yesterday", AD], ["the boat", SU], ["came", VE]], { s: 28, under: false }).inni) + tx(500, 98, "adverbial · verbal · subjekt", { s: 21, a: "start", v: 550 }) + tx(560, 248, "adverbial · subjekt · verbal", { s: 21, a: "start", v: 550 }), "Norsk: I går kom båten, med verbet som nummer to. English: Yesterday the boat came, med subjektet foran verbet.", 820);
  const klokke = (x, y, R, t, m) => { const a = (t % 12 + m / 60) * Math.PI / 6, b = m * Math.PI / 30; return c(x, y, R, MORK) + c(x, y, R - 8, "#fffaf0") + [...Array(12)].map((_, i) => c(x + (R - 20) * Math.sin(i * Math.PI / 6), y - (R - 20) * Math.cos(i * Math.PI / 6), i % 3 ? 3 : 5, MORK)).join("") + s(`M${x} ${y}L${rd(x + R * .46 * Math.sin(a))} ${rd(y - R * .46 * Math.cos(a))}`, MORK, 8) + s(`M${x} ${y}L${rd(x + R * .68 * Math.sin(b))} ${rd(y - R * .68 * Math.cos(b))}`, FAG, 6); };
  const halvni = () => fig(900, 270, r(0, 0, 444, 270, "#e4ecf5", 10) + r(456, 0, 444, 270, "#f9e3ea", 10) + klokke(110, 134, 88, 8, 30) + klokke(566, 134, 88, 9, 30) + tx(216, 92, "Norsk: halv ni", { s: 28, a: "start", v: 800 }) + tx(216, 134, "half past eight", { s: 25, a: "start", f: BLAA }) + tx(216, 170, "eight thirty", { s: 25, a: "start", f: BLAA }) + tx(672, 92, "British: half nine", { s: 25, a: "start", v: 800 }) + tx(672, 134, "half past nine", { s: 25, a: "start", f: FAG }) + tx(672, 170, "nine thirty", { s: 25, a: "start", f: FAG }), "To klokker. Den første viser 8.30: Norsk halv ni, half past eight. Den andre viser 9.30: British half nine, half past nine.", 820);
  const kjedelig = () => fig(900, 250, r(0, 0, 444, 250, "#dfe4f2", 10) + r(456, 0, 444, 250, "#f6e6c4", 10) + moth(130, 208, 9) + r(214, 120, 90, 90, "#fff", 4, `stroke="${MORK}" stroke-width="4"`) + tx(259, 176, "TV", { s: 34 }) + tx(330, 110, "z z z", { s: 28, f: GRAA }) + tx(222, 40, "Moth is bored.", { s: 28 }) + tx(222, 238, "følelsen: -ed", { s: 21, v: 600 }) + moth(560, 208, 9) + tx(772, 100, "Then I flew left,", { s: 21 }) + tx(772, 128, "then I flew right,", { s: 21 }) + tx(772, 156, "then I flew left …", { s: 21 }) + tx(678, 40, "Moth is boring.", { s: 28 }) + tx(678, 238, "grunnen: -ing", { s: 21, v: 600 }), "Til venstre: Moth is bored. Moth ser på TV og kjeder seg. Til høyre: Moth is boring. Moth forteller: Then I flew left, then I flew right.", 820);
  const replikk = () => fig(900, 280, r(0, 0, 900, 280, "#fffdf6") + tx(450, 128, "“Who built this?” asked Sadie.", { s: 46, v: 600, font: `font-family="'Kildeserif',Georgia,serif"` }) + [[132, "opens the speech", 60, 40, -1], [450, "inside the quotation marks", 484, 240, 1], [748, "small letter, even after ?", 566, 40, -1]].map(([x, t, X, y, n]) => tx(x + (n < 0 ? 20 : 34), y, t, { s: 21, f: FAG, v: 700 })).join("") + s("M140 52L142 84", FAG, 3) + s("M484 216L496 142", FAG, 3) + s("M680 52L556 92", FAG, 3) + tx(778, 240, "full stop at the end", { s: 21, f: FAG }) + s("M800 216L778 142", FAG, 3), "Setningen “Who built this?” asked Sadie. med forklaringer: anførselstegn åpner replikken, spørsmålstegnet står inni, asked har liten bokstav også etter spørsmålstegn, og punktum står til slutt.", 860);
  const spis = () => fig(900, 250, r(0, 0, 444, 250, "#dcebdf", 10) + r(456, 0, 444, 250, "#f7dcd6", 10) + moth(140, 196, 9) + r(214, 150, 170, 14, "#8a5e38") + r(230, 164, 12, 40, "#8a5e38") + r(356, 164, 12, 40, "#8a5e38") + el(300, 144, 52, 9, "#fff") + c(284, 134, 14, ROD) + c(312, 134, 14, "#7d9a3c") + tx(222, 42, "Let's eat, Moth!", { s: 28 }) + tx(222, 238, "Moth is invited.", { s: 21, v: 600 }) + el(670, 176, 130, 22, "#fff") + moth(670, 178, 9) + s("M800 90V180M790 90v24q10 14 20 0v-24M530 90V180M524 90q18 30 6 46", GRAA, 7) + tx(678, 42, "Let's eat Moth!", { s: 28 }) + tx(678, 238, "Moth is dinner.", { s: 21, v: 600 }), "Til venstre: Let's eat, Moth! Moth er invitert til bords. Til høyre: Let's eat Moth! uten komma. Moth ligger på tallerkenen.", 820);
  return ut([
{ navn: "The Sentence Machine", f: maskinen(), laer: ["Finne subjekt, verbal, objekt, indirekte objekt, predikativ og adverbial", "Bygge utsagn, spørsmål og oppfordringer med riktig ordstilling", "Kjenne igjen feilene nordmenn ofte gjør, og rette dem", "Skrive replikker med riktig tegnsetting", "Bruke komma, apostrof og stor bokstav på engelsk"], inn: [
  "Tirsdag 2. februar sto det fire treklosser på ei hylle i rom 6. På hver kloss sto det ord, og under var det fire tomme plasser. «Det er ei gåte», skrev Tobi på tavla deres. «Noen vil at vi skal bygge en setning.»\n\nHan hadde både rett og feil, men det skulle det gå fire uker før noen forsto.\n\nI dette kapitlet skrur vi setningen fra hverandre og ser på delene. Da blir det mye lettere å se hva som er galt når noe høres rart ut, og hvorfor akkurat **nordmenn** gjør akkurat de feilene."
], del: [
  { navn: "Four blocks on a shelf", ferd: ["e7-ledd"], km: "KM13370 KM13360", antall: [1, 1, 1, 1, 1], inn: [
    Les("The cupboard", "<The Sixth Door>, del 8. Tirsdag 2. februar.", `“Gave a book us the teacher,” read Lachie. “That's not a sentence. That's an accident.”

      “Who gave something?” said Carys. “Start there.”

      Vetle made Moth carry the blocks, one at a time. THE TEACHER. Then the verb, GAVE. Then he stopped. “Is it *gave us a book* or *gave a book us*?”

      “The person first and then the thing,” said Carys. “Or you need *to*. The teacher gave a book *to* us.”

      US. A BOOK. There was a click, and a cupboard opened in the corner. Nobody had even noticed that there was a cupboard.

      Inside lay five exercise books, a box of chalk and a map. It was a map of the sea, with lots of tiny numbers in the blue. Somebody had drawn a red ring around an island that was no bigger than a grain of rice. There was no name on it.

      “Do you know where it is?” Tobi asked.

      “It could be anywhere,” said Vetle. “Scotland? Canada?”

      On the inside of the cupboard door there was a note. YESTERDAY CAME THE BOAT, it said. IT HAD LETTERS WITH.

      “Look at that word order,” said Carys, and reached for the red pen. “It's lovely, but it's completely upside down.”

      “What's wrong with it?” asked Vetle.

      There was a short pause.

      “Well,” said Carys, “everything.”`, "cupboard = skap /KABB-erd/; block = kloss; corner = hjørne; exercise book = skrivebok; chalk = kritt; tiny = bitte liten; grain of rice = riskorn; word order = ordstilling; reach for = strekke seg etter; pause = pause /påz/"),
    { f: lapp("YESTERDAY CAME THE BOAT.\nIT HAD LETTERS WITH.", { dato: "Inside the cupboard, 2 February", rettet: "Yesterday the boat came. It brought letters." }) },
    Spm(["What is the difference between <gave us a book> and <gave a book to us>?", "<They mean the same. With the person first, you don't need “to”. With the thing first, you do.>"], ["What is inside the cupboard?", "<Five exercise books, a box of chalk, a map with a red ring on it and a note.>"], ["Hvorfor blir det en pause når Vetle spør hva som er galt?", "Alle de andre hører at setningen er feil med en gang. Vetle hører det ikke, for ordstillingen er den samme som på norsk. De andre legger merke til det."]),
    "### Leddene: hvem gjør hva i en setning?\n\nEn setning er et lite lag der alle har sin jobb. Begynn alltid med å finne **verbalet**, for det er rundt det alt annet henger.",
    { f: leddene(), t: "Tre setninger der leddene har fått hver sin farge." },
    { tab: [["Ledd", "Spør slik", "I eksemplet"], ["**verbal**", "Hva gjør noen, eller hva skjer?", "<gave>"], ["**subjekt**", "Hvem eller hva + verbalet?", "<Who gave? The teacher.>"], ["**direkte objekt**", "Verbalet + hvem eller hva?", "<Gave what? A book.>"], ["**indirekte objekt**", "Til hvem?", "<Gave a book to whom? Us.>"], ["**predikativ**", "Hvordan **er** eller **blir** subjektet?", "<The room is cold.>"], ["**adverbial**", "Hvor, når, hvordan, hvorfor?", "<behind the door, today>"]], t: "Predikativet kommer etter verb som <be, become, look, feel, seem>. Det forteller noe om subjektet, det er ikke en ny person eller ting." },
    { eks: "Finn leddene: <My grandpa told us a story last night.>", los: ["Verbal: <told>.", "Hvem fortalte? <My grandpa>: subjekt.", "Fortalte hva? <a story>: direkte objekt.", "Til hvem? <us>: indirekte objekt.", "Når? <last night>: adverbial."] },
    "### Norsk bytter plass, engelsk gjør det ikke\n\nPå norsk skal verbet stå på plass nummer to. Begynner vi med tiden, må subjektet derfor hoppe bak verbet: *I går **kom båten***. På engelsk blir subjektet stående foran verbet uansett hva du begynner med: <Yesterday **the boat came**.>",
    { f: byttes() },
    "Resten av rekkefølgen er lett å huske: **hvem, gjør, hva, hvor, når**. <We found a map in the cupboard today.> Stedet kommer altså før tiden.",
    "### Tre typer setninger\n\n- **Utsagn** har subjektet foran verbet: <She can swim. Yesterday she swam.>\n- **Spørsmål** starter med hjelpeverbet: <Can she swim? Where is he going?>\n- **Oppfordring** starter med verbet: <Swim faster! Don't open it!>\n\nHar setningen ikke noe hjelpeverb, låner du <**do, does**> eller <**did**>. Da tar det lille ordet på seg tiden, og hovedverbet går tilbake til grunnform: <She went home. **Did** she **go** home?>",
    "### Spørsmål inni en setning\n\nNår spørsmålet blir pakket inn i en annen setning, slutter det å være et ordentlig spørsmål. Da skal ordene stå som i et utsagn:",
    { tab: [["Spørsmål", "Inni en setning"], ["<Where **is it**?>", "<Do you know where **it is**?>"], ["<What **does she want**?>", "<I don't know what **she wants**.>"], ["<When **did they leave**?>", "<Can you tell me when **they left**?>"], ["<Is it true?>", "<I wonder **if** it is true.>"]], t: "Ingen hjelp av <do, does> eller <did>, og ingen snuing." },
    Bug("<Yesterday came the boat. Now have we five books. Where lives she? Do you know what is this? He gave a map us.>", "<Yesterday **the boat came**. Now **we have** five books. Where **does she live**? Do you know what **this is**? He gave **us a map**.>"),
    To("**Human sentences.** Write a long sentence on strips of paper, one part on each: <We / found / a map / in the cupboard / yesterday>. Mix them up. Your partner puts them in the right order, turns the sentence into a question, and then says <“I don't know if …”> or <“Do you know where …?”> with the same words."),
    Regel("Finn verbalet først. Spør så: Hvem? Hva? Til hvem? Hvor? Når?\n\nEngelsk: **subjektet foran verbet**, også når setningen starter med tid eller sted.\n\nInni en setning blir ikke spørsmålet snudd: <I don't know what **it is**.>")
  ], oppg: [
    O(1, "Underline the subject in each sentence.\n\na) <Lachie found a sound.> b) <Yesterday the boat came.> c) <My brother and I built it.> d) <Can Moth fly?>", "a) <Lachie> b) <the boat> c) <My brother and I> d) <Moth>"),
    O(2, "Rewrite. Start with the words in brackets.\n\na) We have a meeting. (<On Saturday>) b) I saw a fox. (<Last night>) c) She is tired. (<Today>) d) They live in tents. (<In summer>)", "a) <On Saturday we have a meeting.> b) <Last night I saw a fox.> c) <Today she is tired.> d) <In summer they live in tents.>", { linjer: 4 }),
    O(3, "Find these parts: subject (S), verb (V), indirect object (IO), direct object (O), predicative (P), adverbial (A).\n\na) <Tobi sent Sadie a drawing.> b) <The soup smells wonderful.> c) <The bell rang at half past eight.> d) <Carys gave the builder a new word every day.>", "a) S <Tobi>, V <sent>, IO <Sadie>, O <a drawing> b) S <The soup>, V <smells>, P <wonderful> c) S <The bell>, V <rang>, A <at half past eight> d) S <Carys>, V <gave>, IO <the builder>, O <a new word>, A <every day>", { linjer: 4 }),
    O(3, "Make questions.\n\na) She works in Cardiff. (<Where>) b) They found a map. (<What>) c) He can speak Yoruba. d) The boat came yesterday. (<When>)", "a) <Where does she work?> b) <What did they find?> c) <Can he speak Yoruba?> d) <When did the boat come?>", { linjer: 4 }),
    O(4, "Pack the questions into a sentence.\n\na) Where is the island? <Do you know …> b) What does she want? <I wonder …> c) When did it start? <Can you tell me …> d) Is he Norwegian? <We don't know …>", "a) <Do you know where the island is?> b) <I wonder what she wants.> c) <Can you tell me when it started?> d) <We don't know if he is Norwegian.>", { linjer: 4 }),
    W(5, "Write six sentences for a sentence machine. Two must have an indirect object, two must have a predicative, and two must start with a time or a place. Then cut them into parts and let somebody else build them.", 6, "<My aunt gave me a drum. Can you show us the way? The night was quiet. Moth looks tired. In the middle of the sea there is an island. Every Friday we eat fish cakes.>")
  ] },

  { navn: "Strange but friendly", ferd: ["e7-feil"], km: "KM13360 KM13361", antall: [1, 1, 1, 1, 1], inn: [
    "Carys samlet på alle lappene, og hun rettet dem hver kveld. Om morgenen hadde byggeren alltid gjort det riktig. Men så dukket det opp nye feil, og de hadde noe til felles.",
    { f: lapp("THE TEACHER LEARNED US TO SING.\nWE WAS FIVE PIECES IN THE CLASS.\nTHE BIGGEST BOY BORROWED ME HIS PENCIL.\nSCHOOL STARTS HALF NINE.", { dato: "Notes from Room 6, 1 to 4 February", rettet: "taught us · there were five of us · lent me · at half past eight?" }), t: "Fire lapper fra den første uka i februar, og det Carys skrev under." },
    Les("Half nine", "<The Sixth Door>, del 9. Fredag 5. og lørdag 6. februar.", `On Friday the pupils in Vetle's class tested the game. It was the day before Sámi National Day, and Ráijá had come to school in her gákti. She steered Moth into Room 6, read the notes on the wall and began to laugh.

      “What's so funny?” asked Vetle.

      “It sounds like my dad in the summer,” said Ráijá, “when tourists ask him the way. ‘You must drive over the bridge, and so is it on the left hand.’ They always find it. They just look a bit confused.”

      Vetle laughed, too. He didn't stop to think about it until he was in bed, and then he couldn't sleep.

      At the meeting on Saturday, nobody talked about work.

      “I've got a question,” said Lachie. “The clock in that room says half past eight. But the note says that school starts half nine. Where I come from, half nine would be nine thirty, if it was anything at all.”

      “It would be nine thirty here, too,” said Carys. “So I wrote ‘half past eight?’ with a question mark.”

      “I looked it up,” said Sadie. Her voice was different. “There are a few languages where *half nine* means eight thirty. German. Dutch. Danish.” She looked straight into the camera. “Vetle, how do you say eight thirty in Norwegian?”

      Vetle opened his mouth and closed it again. *Halv ni*, he thought. He could feel that his ears were getting warm.

      “I'm not the builder,” he said. “I promise.”

      Nobody said that they didn't believe him. It would have been better if they had.`, "Sámi National Day = samefolkets dag; gákti = samisk drakt, kofte; steer = styre; ask the way = spørre om veien; confused = forvirret; question mark = spørsmålstegn; straight into = rett inn i; promise = love; believe = tro på", { bred: true }),
    Spm(["What does Ráijá notice about the notes?", "<They sound like a Norwegian person who speaks English.>"], ["Explain the mistake <school starts half nine>. What did the builder mean?", "<The builder meant half past eight. In Norwegian, “halv ni” is half an hour before nine.>"], ["<It would have been better if they had.> Hva mener fortelleren?", "Det ville vært lettere for Vetle om de sa rett ut at de ikke trodde ham. Stillheten er verre."]),
    { f: halvni(), t: "Det samme klokkeslettet, to måter å tenke på. Si <half **past** eight>, så er du trygg i hele verden." },
    "### Hva er norwenglish?\n\nNår vi oversetter norsk ord for ord, blir det **norwenglish**. Det er ikke dumt. Det viser at du bruker det du kan. Folk skjønner deg nesten alltid, slik turistene skjønner faren til Ráijá. Men noen feil går igjen hos nesten alle som har norsk som morsmål, og dem kan du bli kvitt én gang for alle.",
    "### Ett norsk ord, to engelske",
    { tab: [["Norsk", "Den ene", "Den andre"], ["lære", "<**learn**: I learn English.> (selv)", "<**teach**: She teaches me.> (bort)"], ["låne", "<**borrow**: Can I borrow it?> (få)", "<**lend**: Can you lend me one?> (gi)"], ["huske", "<**remember**: I remember him.> (selv)", "<**remind**: Remind me tomorrow!> (minne på)"], ["gjøre", "<**do** your homework, **do** your best>", "<**make** a mistake, **make** a noise>"], ["se", "<**see** a bird, **watch** a film>", "<**look at** the picture>"], ["si", "<**say** something>", "<**tell** me something>"], ["på", "<**on** the wall, **on** Monday>", "<**at** school, **in** the picture>"]] },
    "### Det er: there is eller it is?\n\nForteller du at noe **finnes**, starter du med <there>: <**There is** a cat on the roof.> Er tingen alt kjent, bruker du <it>: <**It is** very old.> Er det flere, blir det <there **are**>: <There are five of us.> På norsk sier vi «det er» om alt.",
    "### Bored eller boring?",
    { f: kjedelig(), t: "Det samme gjelder <interested – interesting, excited – exciting, tired – tiring> og <surprised – surprising>." },
    Bug("<It is a new door in the hallway. I'm boring. Can I lend your pencil? I look forward to see you. I did a mistake. We were four pieces. She said me the truth.>", "<**There is** a new door in the hallway. I'm **bored**. Can I **borrow** your pencil? I look forward to **seeing** you. I **made** a mistake. **There were four of us**. She **told** me the truth.>"),
    "### Se også etter disse\n\n- <**He don't** like it> → <He **doesn't** like it>\n- <**We was** late> → <We **were** late>\n- <**more better**> → <**better**>\n- <one of my **friend**> → <one of my friend**s**>\n- <informations, furnitures, homeworks> → <**information, furniture, homework**>: disse har ikke flertall\n- <I am **agree**> → <I **agree**>",
    { eks: "Du har skrevet: <I learned my brother to swim.> Noe er galt. Hvordan finner du det ut selv?", los: ["Er det et ord som er **ett** på norsk, men **to** på engelsk? Ja: *lære*.", "Lærte du selv, eller lærte du bort? Du lærte bort: <teach>.", "Hva er fortiden? <teach, **taught**, taught>.", "<I **taught** my brother to swim.>"] },
    To("**Bug hunt.** Write eight English sentences each: four that are correct and four with a typical Norwegian mistake. Swap. Who finds all the bugs first? Explain each bug in one sentence: <You say … because …>"),
    Egg("Norwenglish går begge veier. En engelsktalende som lærer norsk, sier gjerne «Jeg er tolv år gammel, og jeg er kaldt» eller «Jeg gikk til Oslo med toget». Hvert språk har sine egne feller, og fella er nesten alltid morsmålet ditt."),
    Regel("<learn> selv, <teach> bort · <borrow> få, <lend> gi\n\nFinnes noe? <**There is/are** …>\n\nFølelsen: <-ed> (<bored>). Grunnen: <-ing> (<boring>).\n\nKlokka: <half **past** eight>.")
  ], oppg: [
    O(1, "Fill in <There is, There are> or <It is>.\n\na) ____ five desks in the room. b) ____ a map in the cupboard. ____ very old. c) ____ cold today. d) ____ no name on the island.", "a) <There are> b) <There is>, <It is> c) <It is> d) <There is>"),
    O(2, "Choose the right word.\n\na) Can you (<learn / teach>) me to knit? b) May I (<borrow / lend>) your rubber? c) Please (<remember / remind>) me to call Dad. d) I (<did / made>) a lot of mistakes. e) (<Say / Tell>) me what happened.", "a) <teach> b) <borrow> c) <remind> d) <made> e) <Tell>"),
    O(2, "Skriv <-ed> eller <-ing>.\n\na) The film was so bor____ that I fell asleep. b) Are you interest____ in history? c) What a surpris____ answer! d) We were very excit____ about the trip.", "a) <boring> b) <interested> c) <surprising> d) <excited>"),
    O(3, "What time is it? Write the time in a way that everybody understands.\n\na) halv fire b) halv tolv c) kvart på åtte d) ti over halv ni", "a) <half past three> b) <half past eleven> c) <a quarter to eight> d) <twenty to nine>", { linjer: 4 }),
    O(4, "Ráijá's dad explains the way. Find five mistakes and correct them.\n\n<You must drive over the bridge, and so is it on the left hand. It is two kilometres to there. It is many houses, but ours is red. If you get lost, can you ring me. My daughter learned me the number in English.>", "For eksempel: <You must drive over the bridge, and then **it's on the left**. It's two kilometres **from here**. **There are** many houses, but ours is red. If you get lost, **you can** ring me. My daughter **taught** me the number in English.>", { linjer: 5 }),
    W(5, "Du er språkdetektiv. Du får fire setninger fra ukjente folk. Alle er skrevet av nordmenn. Finn minst seks spor som viser det, og forklar på norsk hva de tenkte.\n\na) <I have not good time today.> b) <It was much people on the beach.> c) <She is flink in football, but she don't like to train.> d) <When are you born?>", 6, "a) «Ikke god tid»: <I don't have much time today.> b) «Det var mye folk»: <There were a lot of people on the beach.> c) «Flink i»: <She's good at football.> Verbet mangler <-es>: <she doesn't like>. «Trene»: <practise>. d) «Når er du født?»: <When were you born?>")
  ] },

  { navn: "Let's eat, Moth!", ferd: ["e7-tegn"], km: "KM13360", antall: [1, 1, 1, 1, 1], inn: [
    "Rett etter møtet skrev Lachie en melding til Vetle. Hos ham var det søndag morgen, og i Harstad var det fortsatt lørdag kveld. Han skrev fort, for hestene ventet, og han brydde seg ikke om tegnsetting. Det burde han ha gjort.",
    { f: chat([["lachie", "i think i know who did it vetle"]], { tittel: "Sunday 7 February, 07.12 in Australia" }), t: "Eight words, no comma, one big misunderstanding." },
    Les("One small comma", "<The Sixth Door>, del 10. Natt til søndag 7. februar.", `Vetle read the message three times. *I think I know who did it: Vetle.* So Lachie thought so, too.

      He put the phone face down on the table and didn't answer.

      In Australia, Lachie was waiting. After two hours he sent a new message. “Are you there?” he wrote. Nothing. He sat down on the steps outside the house and called Sadie.

      “I wrote to Vetle,” he said, “and now he won't talk to me.”

      “What did you write?” asked Sadie.

      Lachie read it to her. There was a long silence.

      “Lachie,” she said, “where's the comma?”

      “What comma?”

      “Say it to me again, but slowly.”

      “I think I know who did it,” said Lachie, and then he took a small breath, “Vetle.” He put his hand over his eyes. “Oh no. I was writing *to* him, not *about* him.”

      “A comma is a breath,” said Sadie. “My grandpa taught me that. If you leave it out, people think that you're somebody else.”

      “So who did it?” she asked, when he didn't say anything.

      “I don't know his name,” said Lachie, “or hers. But I've listened to that room for hours. Whoever is building it is sitting in a kitchen.”`, "face down = med skjermen ned; steps = trapp; he won't = han vil ikke; silence = stillhet; breath = pust, åndedrag /breth/; leave out = utelate; whoever = den som"),
    Spm(["What did Vetle think that the message meant?", "<He thought that Lachie said Vetle was the builder.>"], ["What did Lachie want to say, and what does he know?", "<He wanted to tell Vetle that he knew something. He thinks the builder is sitting in a kitchen.>"], ["<If you leave it out, people think that you're somebody else.> Hva mener bestefaren til Sadie?", "Uten komma kan ordene få en helt annen mening, og da tror folk at du er en annen slags person enn du er."]),
    "### Slik setter du replikker\n\nPå norsk kan du velge mellom «sånne» tegn og strek. På engelsk er det bare **anførselstegn**, <quotation marks>. Alle tegn som hører til replikken, står inni.",
    { f: replikk(), t: "I håndskrift og på tastaturet er \" helt i orden. Mange britiske bøker bruker enkle tegn i stedet: <‘Who built this?’ asked Sadie.>" },
    "- Vanlig utsagn: Bytt punktum med **komma** før <said>. <“I'm hungry,” said Tobi.>\n- Står <said> først, kommer kommaet foran replikken: <Tobi said, “I'm hungry.”>\n- Er replikken delt i to, trengs to par: <“I know,” said Lachie, “but I can't prove it.”>\n- **Ny person, ny linje.** Alltid. Da kan du ofte sløyfe <said>, for leseren ser hvem som snakker.",
    "### Komma er et pust",
    { f: spis(), t: "Når du snakker **til** noen, skal det komma foran navnet." },
    { tab: [["Bruk komma …", "Eksempel"], ["når du snakker til noen", "<Thank you, Sadie. Hi, everybody!>"], ["i lister", "<a map, a book and a box of chalk>"], ["foran <but> og <so> med ny setning", "<I called him, but he didn't answer.>"], ["etter en innledning med <if, when, because>", "<If it rains, we'll stay at home.>"], ["etter <However, First, In the end>", "<However, nobody believed him.>"], ["etter <yes, no, well, oh>", "<Yes, I do. Well, not really.>"]], t: "Ikke komma foran <that>: <I think that you're right.>" },
    "### Store bokstaver\n\nEngelsk bruker flere enn norsk. Disse skal alltid ha stor bokstav: **ukedager og måneder** (<Monday, July>), **språk og folk** (<English, Norwegian food, a Welsh song>), **høytider** (<Christmas, Easter>) og **<I>**. Og i titler på bøker og spill får de viktigste ordene stor bokstav: <The Secret Garden, Five Doors>.",
    "### Den lille streken i lufta\n\nApostrofen har to jobber:\n\n- Noe er **utelatt**: <it's = it is, don't = do not, they're = they are>\n- Noen **eier** noe: <the builder's room> (én bygger), <the pupils' desks> (flere elever)\n\n<**It's**> betyr alltid <it is> eller <it has>. Eieformen er <**its**>, uten apostrof: <The door has lost **its** handle.> Flertall får aldri apostrof: <two door**s**>, ikke <two door's>.",
    { eks: "Sett inn det som mangler: <whats your name asked the girl tobi he answered but my friends call me tobs>", los: ["Hvem snakker? To personer. Da må det bli to linjer.", "Sett replikkene i anførselstegn, og tegnene inni: <“What's your name?” asked the girl.>", "Den andre replikken er delt i to: <“Tobi,” he answered, “but my friends call me Tobs.”>"] },
    Bug("<“I dont know” said he. “Its my brothers coat”. On monday we have english. I think, that its true. She has two cat's.>", "<“I **don't** know**,**” he said. “**It's** my **brother's** coat**.**” On **M**onday we have **E**nglish. I think that **it's** true. She has two **cats**.>\n\n<Said Tobi> og <Tobi said> er begge greit. Men med <he, she> og <I> sier vi i dag <he said>."),
    To("**Dictation.** One of you reads, and the other writes. Say nothing about the punctuation, but breathe where the commas are. Then check together.\n\n<“Well,” said the old man, “if you want to cross the bridge, you'll have to wait until Monday.”>\n\n<“But it's only Tuesday!” cried the girl.>\n\n<“Then you're early, my friend,” he said.>"),
    Egg("Hvilket tegn skal du bruke på <You did what>? Spørsmål eller utrop? I 1962 foreslo amerikaneren Martin Speckter et nytt tegn, <the interrobang>: et spørsmålstegn og et utropstegn oppå hverandre. Det kom med på noen skrivemaskiner, men slo aldri helt an. Skriver du <You did WHAT?!> til en venn, gjør du nesten det samme. I en skoletekst holder det med ett tegn."),
    Regel("<“I'm here**,**” said Lachie. “Where are you**?**” asked Sadie.> Tegnet står inni.\n\nNy person = ny linje.\n\nKomma når du snakker til noen: <Thanks**,** Carys!>\n\n<it's> = it is · <its> = dens, dets")
  ], oppg: [
    O(1, "Skriv med stor bokstav der det trengs.\n\na) on friday we eat fish. b) my friend speaks welsh. c) i was born in october. d) she loves norwegian music.", "a) <**O**n **F**riday we eat fish.> b) <**M**y friend speaks **W**elsh.> c) <**I** was born in **O**ctober.> d) <**S**he loves **N**orwegian music.>", { linjer: 4 }),
    O(2, "Write <its> or <it's>.\n\na) ____ raining again. b) The dog wagged ____ tail. c) I think ____ too late. d) The game has lost ____ sound. e) ____ been a long day.", "a) <It's> b) <its> c) <it's> d) <its> e) <It's>"),
    O(2, "Put in the commas.\n\na) <If you see Moth say hello.> b) <We bought apples pears and milk.> c) <I like it but it's too expensive.> d) <Good morning Ms Rao.>", "a) <If you see Moth**,** say hello.> b) <We bought apples**,** pears and milk.> (I USA setter mange komma også foran <and>.) c) <I like it**,** but it's too expensive.> d) <Good morning**,** Ms Rao.>", { linjer: 4 }),
    O(3, "Put in all the punctuation marks and capital letters.\n\n<where are you going asked the driver to the last stop said moth theres nothing there he said i know said moth thats why im going>", "<“Where are you going?” asked the driver.> / <“To the last stop,” said Moth.> / <“There's nothing there,” he said.> / <“I know,” said Moth. “That's why I'm going.”> Skråstrekene viser ny linje.", { linjer: 5 }),
    O(4, "Two meanings! Explain what the sentences mean with and without the comma.\n\na) <Call me, Lachie.> / <Call me Lachie.> b) <No, dogs are allowed.> / <No dogs are allowed.> c) <I'm sorry, I love you.> / <I'm sorry I love you.>", "a) Ring meg, Lachie! / Du kan kalle meg Lachie. b) Nei da, hunder er tillatt. / Hunder er ikke tillatt. c) Unnskyld. Jeg er glad i deg. / Jeg er lei meg for at jeg er glad i deg.", { linjer: 5 }),
    W(5, "Write the telephone conversation between Lachie and Vetle later that day, as a scene in a story. At least ten lines of dialogue with correct punctuation. Use <said, asked> and one more verb, and let one of the lines be split in two.", 0, "<“Hello?” said Vetle.> / <“I left out a comma,” said Lachie.> / <“What?”> / <“I think I know who did it, *comma*, Vetle.”> / <Vetle was quiet for a moment. “That's a very expensive comma,” he said.> / <“I know,” said Lachie, “and I'm sorry. Do you want to know what I've found out?”> / <“Yes.”> / <“It's somebody in a kitchen,” said Lachie. “I can hear a kettle.”> / <“Everybody has a kitchen,” said Vetle.> / <“I know,” said Lachie. “That's the problem.”>")
  ] }
], sam: [
  "**Leddene:** verbal, subjekt, direkte og indirekte objekt, predikativ og adverbial. Finn verbalet først.",
  "**Ordstilling:** Subjektet står foran verbet, også etter tid og sted: <Yesterday **the boat came**.>",
  "**Spørsmål:** Hjelpeverbet først, eller <do, does, did>. Inni en setning snus det ikke: <I know where **she lives**.>",
  "**Par du må skille:** <learn/teach, borrow/lend, remember/remind, do/make, say/tell>.",
  "<**There is**> når noe finnes. <**Bored**> er følelsen, <**boring**> er grunnen.",
  "**Replikker:** <“I'm here,” said Moth.> Tegnet står inni, og ny person får ny linje.",
  "**Komma** når du snakker til noen, i lister, foran <but> og etter en <if>-setning."
], samf: lagre(3, ["Say a sentence with an indirect object.", "Start a sentence with “Every Saturday”.", "What is the difference between “learn” and “teach”?", "What time is “halv sju” in English?", "Say “Let's eat, Grandma” with and without the comma. What changes?", "Which clues tell you where the builder may come from?"]) }
  ]);
}];
