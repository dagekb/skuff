/* Engelsk 4, kapittel 6: Every day, right now, yesterday (York, fredag). Bommen fra York blir forklart: stay og stayed. */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, FF, sky, hvem, gerald, hone, koffert, hund, lok, vogn, spor, urskive, scene, foto, si, nr, prat, boks, lin, kort, samtale, lang, epost, melding, notat, ep, saken, rutenett, fyll, setninger, sjekk, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, vits } = V;
  // Et strømlinjet damplokomotiv, slik Mallard ser ut. (0, 0) er midt på skinnene
  const mallard = () => { const hjul = (x, r) => C(x, -r, r, "#8e2331", 3.4) + C(x, -r, r * .26, "#c9ced6", 2) + [0, 60, 120].map(v => `<path d="M${x - r * .8} ${-r}h${r * 1.6}" stroke="${S}" stroke-width="2" transform="rotate(${v} ${x} ${-r})"/>`).join(""); return P("M-300 -26L-250 -120Q-240 -142 -210 -142H120V-26Z", "#2f6db3") + P("M-300 -26L-256 -110Q-214 -96 -206 -26Z", "#26233a", 2.6) + R(-196, -158, 40, 20, "#26233a", 6, 2.6) + R(120, -150, 80, 124, "#2f6db3", 6) + R(136, -134, 46, 38, "#ffe9a8", 5, 2.6) + R(212, -132, 170, 106, "#2f6db3", 6) + P("M222 -132Q250 -154 290 -144T372 -132Z", "#26233a", 2.4) + `<path d="M-200 -70H120M212 -70H382" stroke="${HV}" stroke-width="4"/>` + TX(300, -88, "MALLARD", { s: 24, f: HV }) + [-226, -190, 176].map(x => hjul(x, 17)).join("") + [-122, -46, 30].map(x => hjul(x, 34)).join("") + `<path d="M-122 -34H30" stroke="#c9ced6" stroke-width="8"/>` + [240, 296, 352].map(x => hjul(x, 19)).join("") + [[-176, -184, 18], [-140, -206, 24], [-94, -222, 30]].map(q => C(...q, HV, 0)).join(""); };
  // Mannen med skjegget (limericken). Åtte fugler: to ugler, ei høne, fire lerker og en gjerdesmett
  const skjeggmann = () => { const reir = (x, y, e, s) => EM(x, y, e, s) + P(`M${x - s * .72} ${y - 6}H${x + s * .72}Q${x + s * .6} ${y + 30} ${x} ${y + 32}Q${x - s * .6} ${y + 30} ${x - s * .72} ${y - 6}Z`, "#a9793f", 2.6) + `<path d="M${x - s * .5} ${y + 8}l${s * .4} 8M${x} ${y + 6}l${s * .4} 9" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>`;
    return fig(1000, 470, '<rect width="1000" height="470" rx="18" fill="#dceff7"/>' + P("M300 470Q310 330 420 300H580Q690 330 700 470Z", "#3d5a80") + C(424, 130, 17, "#f0c39a") + C(576, 130, 17, "#f0c39a") + C(500, 118, 78, "#f0c39a") + P("M424 112Q414 60 440 58Q446 84 436 112Z", "#eceff1") + P("M576 112Q586 60 560 58Q554 84 564 112Z", "#eceff1")
      + P("M426 140Q300 150 190 220Q96 290 150 380Q210 452 340 436Q420 470 500 440Q590 472 670 434Q800 450 854 374Q900 280 806 216Q700 150 574 140Q540 176 500 160Q460 176 426 140Z", "#eceff1") + `<path d="M330 214Q300 250 306 290M420 220Q400 300 420 370M590 220Q610 290 584 372M690 220Q716 250 700 300M500 330V420" stroke="#b9c1c8" stroke-width="4" fill="none" stroke-linecap="round"/>`
      + C(472, 104, 17, HV, 2.6) + C(528, 104, 17, HV, 2.6) + C(472, 112, 7, S, 0) + C(528, 112, 7, S, 0) + P("M452 78Q470 64 488 76M512 76Q530 64 548 78", "none", 5) + E(500, 134, 11, 14, "#e5a97c", 2.4) + E(500, 172, 13, 11, "#7a2b2b", 2.4)
      + reir(220, 290, "🦉", 62) + reir(780, 290, "🦉", 62) + reir(500, 262, "🐔", 62) + reir(330, 330, "🐦", 46) + reir(670, 330, "🐦", 46) + reir(250, 392, "🐦", 46) + reir(750, 392, "🐦", 46) + reir(500, 388, "🐤", 38), "En skallet mann med et kjempestort skjegg. I skjegget sitter det fugler i reir: to ugler, ei høne, fire like fugler og en liten.", 860); };
  // Museet: mange gjør noe akkurat nå. tall: nummer på folkene
  const museum = () => scene(1000, 560, '<rect width="1000" height="560" fill="#d9dfe8"/>' + [0, 1, 2, 3, 4].map(i => R(20 + i * 200, 24, 160, 90, "#cfeaf7", 8, 3)).join("") + '<rect y="250" width="1000" height="310" fill="#c4b59c"/>' + spor(1000, 262)
    + G(400, 256, 1.16, mallard())
    + G(90, 470, 1.02, hvem("mamma", { munn: "ler", h: [48, -178] })) + EM(148, 296, "🍌", 40) + nr(48, 300, 1)
    + G(230, 475, 1.1, hvem("mira", { munn: "o", v: [-20, -112], h: [22, -112] })) + EM(230, 366, "📷", 44) + nr(176, 330, 2)
    + G(370, 475, 1.05, hvem("omar", { munn: "ler" })) + EM(372, 448, "📖", 44) + nr(318, 330, 3)
    + G(505, 475, 1.1, hvem("leo", { munn: "lukket", h: [22, -110] })) + EM(532, 372, "☕", 36) + nr(452, 330, 4)
    + R(600, 446, 200, 14, "#8a5a2c", 4) + R(616, 460, 12, 32, "#8a5a2c", 2) + R(772, 460, 12, 32, "#8a5a2c", 2) + EM(646, 446, "😴", 48) + R(668, 418, 122, 28, "#5b7fa6", 12) + TX(690, 396, "Zzz", { s: 28, f: FF }) + nr(610, 388, 5)
    + G(890, 474, 1, hvem("vakt", { munn: "o", h: [54, -150] })) + nr(836, 316, 6)
    + G(680, 548, .82, hund()) + EM(748, 548, "🌭", 34) + nr(612, 520, 7), "En stor hall på togmuseet med et blått lokomotiv. Sju personer og dyr gjør hver sin ting.");
  const tid = () => fig(1000, 250, '<rect width="1000" height="250" rx="18" fill="#eef4ea"/>' + P("M40 176H950M930 160L956 176L930 192", "none", 6) + [[190, "yesterday", "i går", "She play**ed**.", "#e8b26a"], [500, "every day", "hver dag", "She play**s**.", "#8fb7d9"], [810, "right now", "akkurat nå", "She is play**ing**.", "#8cc49a"]].map(([x, t, n, s, f]) => R(x - 138, 22, 276, 66, f, 14, 3) + TX(x, 66, t, { s: 34 }) + TX(x, 130, s.replace(/\*\*/g, ""), { s: 31, f: FF }) + (t === "every day" ? [-90, -45, 0, 45, 90].map(d => C(x + d, 176, 11, f, 3)).join("") : C(x, 176, t === "right now" ? 17 : 14, f, 3)) + TX(x, 228, n, { s: 26 })).join(""), "Tre tidsbilder: i går, hver dag og akkurat nå", 950);

  return fet([
  { navn: "Every day, right now, yesterday",
    f: scene(1000, 440, '<rect width="1000" height="440" fill="#aebfd2"/><rect y="370" width="1000" height="70" fill="#7d8597"/>' + G(20, 374, 1.1, V.rekkehus(9, { f: ["#d9a68a", "#e9d9bd", "#c9785a"] })) + `<rect width="1000" height="374" fill="#aebfd2" opacity=".35"/>` + [...Array(60)].map((_, i) => `<path d="M${(i * 173) % 1000} ${(i * 97) % 420}l-6 20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join("") + G(190, 432, 1.1, hvem("leo", { munn: "lukket" })) + G(300, 432, 1.1, hvem("una", { munn: "smil" })) + G(640, 432, 1.1, hvem("mira", { munn: "ler", v: [-48, -140], h: [48, -140] })) + G(760, 434, 1.05, hvem("omar", { munn: "ler" })) + G(450, 432, .96, hvem("pocket", { munn: "smil", h: [40, -160] })) + P("M488 280V210", "none", 6) + P("M388 214Q400 134 488 130Q576 134 588 214Q566 198 548 214Q528 198 508 214Q488 198 468 214Q448 198 428 214Q408 198 388 214Z", "#c93a2b"), "Vennene går i regnet i York sammen med Mrs Pocket, som har paraply"),
    laer: ["Fortelle hva noen gjør hver dag: {en:she plays}", "Fortelle hva som skjer akkurat nå: {en:she is playing}", "Fortelle hva som skjedde i går: {en:she played, she went}", "Si at noe *ikke* skjedde: {en:she didn't go}"],
    inn: ["Det regner i York. Det regner på muren, på togene og på Leos te.\n\n«Det regner» kan bety to ting på norsk. Det regner akkurat nå, eller det regner ofte. Engelsk vil vite hvilken. I dette kapitlet får verbene klokke på armen.", { f: tid() }],
    del: [
    /* ---------- 6A ---------- */
    { navn: "S-en du ikke må glemme", ferd: ["e4-har-s"], antall: [0, 1, 0, 0, 1], inn: [
      ep("Mrs Pocket's day", "York, Friday, lunchtime", `“I want to work here when I grow up,” says Omar. “What do you do all day?”

“I'll tell you,” says Mrs Pocket, “and you can write it down.” So Omar writes:

*Mrs Pocket gets up at six. She puts on her cardigan and checks all her pockets. She has toast in pocket number five.*
*At eight she opens the office. She answers the phone and washes lost teddy bears. Then she tries on the hats. She never forgets a hat, and she never forgets a face.*
*At one o'clock she eats a biscuit and does a crossword. She watches the trains and carries heavy boxes.*
*She goes home at five, but she often misses the bus.*

“And the owner of our suitcase?” asks Mira. “What do they do all day?”
“I can't tell you their name,” says Mrs Pocket. “But I *can* tell you this. The owner of that suitcase practises every single day. Before breakfast. After dinner. On the train.”
“Practises *what*?” ask Mira and Una together.

Mrs Pocket quickly puts a big toffee in her mouth.

“Mmmf,” she says.`, "write down;skrive ned|check;sjekke|answer;svare på|teddy bear;teddybjørn|try on;prøve på seg|face;ansikt|crossword;kryssord|carry;bære|heavy;tung|miss;ikke rekke (også savne)|practise;øve"),
      "På norsk er verbet helt likt: *jeg øver, hun øver, de øver*. Engelsk er nesten like enkelt. Det er bare **én** som skiller seg ut:",
      { tab: [["Uten s", "Med s"], ["{en:I play}", "{en:he play**s**}"], ["{en:you play}", "{en:she play**s**}"], ["{en:we play}", "{en:it play**s**}"], ["{en:they play}", "{en:Omar play**s**, my dog play**s**}"]] },
      { regel: "Kan du bytte ut den som gjør det, med {en:**he**, **she**} eller {en:**it**}? Da skal verbet ha {en:**-s**}.\n\n{en:Mrs Pocket} → {en:she} → {en:Mrs Pocket open**s** the door.}\n{en:Omar and Mira} → {en:they} → {en:Omar and Mira open the door.}", navn: "He, she, it: s sitter tett ved" },
      { tab: [["Når verbet slutter på …", "gjør du slik", "Eksempel"], ["sh, ch, ss, x eller o", "legg til {en:-es}", "{en:wash**es**, watch**es**, miss**es**, do**es**, go**es**}"], ["konsonant + y", "y blir til {en:-ies}", "{en:try → tr**ies**, carry → carr**ies**}"], ["vokal + y", "bare {en:-s}", "{en:play → play**s**}"], ["{en:have}", "helt eget", "{en:she **has**}"]], t: "Finn alle disse verbene i dagboka til Omar!" },
      { feil: "{en:Mrs Pocket work every day. She have eleven pockets.}", rett: "{en:Mrs Pocket work**s** every day. She **has** eleven pockets.} Dette er en av de vanligste feilene nordmenn gjør på engelsk, også voksne på jobb. Vi hører den ikke, fordi norsk ikke har noen s." },
      { eks: "Skriv om til {en:she}: {en:I get up, brush my teeth and fly to school.}", los: ["Bytt {en:I} med {en:she}, og {en:my} med {en:her}.", "Gi *alle* verbene s: {en:gets, brushes, flies}.", "{en:She gets up, brushes her teeth and flies to school.} (Hun er kanskje en ugle.)"] },
      { ...vits("What has four wheels and flies?", "A rubbish lorry!", "{en:Flies} er verbet «flyr», men også «fluer». En søppelbil har fire hjul *og fluer*.") },
      { snakk: "Fortell hverandre om en vanlig dag. Lytt godt! Etterpå forteller du gruppa om partneren din: {en:Sofia gets up at seven. She has a hamster. It runs all night.} De andre klapper hver gang de hører en s på verbet.", navn: "Partnerens dag" }
    ], oppg: [
      O(1, "Skriv verbet riktig.", fyll(["He ____________ (sing).", "She ____________ (read).", "It ____________ (jump).", "They ____________ (dance)."]), "a) {en:sings} b) {en:reads} c) {en:jumps} d) {en:dance}, for det er flere"),
      O(2, "Skriv {en:have} eller {en:has}.", fyll(["Omar ________ a pencil.", "I ________ a cold.", "The hen ________ a hat.", "We ________ two tickets."]), "a) {en:has} b) {en:have} c) {en:has} d) {en:have}"),
      Sorter(2, "Hvordan får verbet s? Skriv formen med s i riktig rute.", "bare -s: eat;play;open | -es: watch;go;wash | -ies: cry;fly;try", { k: "en", bred: true }),
      O(3, "Les om dagen til Mrs Pocket. Svar med hele setninger, og pass på s-en.\n\na) {en:What does she have in pocket number five?}\n\nb) {en:What does she wash?}\n\nc) {en:When does she go home?}", "", "a) {en:She has toast in pocket number five.} b) {en:She washes lost teddy bears.} c) {en:She goes home at five.}", { linjer: 4 }),
      O(4, "Tone skriver om Leo. Rett de fire feilene.\n\n{en:Leo play the troll in our show. He have a big voice. He practise every day, and he always try to be scary.}", "", "{en:Leo **plays** the troll in our show. He **has** a big voice. He **practises** every day, and he always **tries** to be scary.}", { linjer: 4 }),
      Skriv(5, "Skriv om dagen til en ugle, et spøkelse eller en månebuss-sjåfør. Skriv minst seks setninger med {en:he}, {en:she} eller {en:it}. Bruk {en:has}, ett verb med {en:-es} og ett med {en:-ies}.", 7, "{en:Mr Moon drives the moon bus. He gets up at midnight and washes the windows. He has nine passengers, and one of them is a goat. He flies past the stars. He watches the Earth and eats a cheese sandwich. In the morning he goes to bed and sleeps under the sofa.}")
    ] },
    /* ---------- 6B ---------- */
    { navn: "Akkurat nå!", ferd: ["e4-ing"], antall: [0, 0, 1, 0, 1], inn: [
      ep("What are you doing?", "The railway museum, York, Friday afternoon", `The phone rings. It's Layla.

“Hello! What are you doing?” Her picture is shaking, because she is drumming on the table.
“We're standing next to Mallard,” says Omar. “It's the fastest steam train in the world!”
“Cool! What's Leo doing? Is he talking?”
“No, he isn't,” says Mira. “He's drinking tea. It's very strange.”
Leo holds up a piece of paper: I AM LISTENING.
“And where is Una?”
“She's sitting on a bench. She's telling the suitcase about her grandmother.”
“And Tone?”

Mira looks to the left. Mira looks to the right.

“Mum is … oh no.”
“What? What is she doing?”
“She's climbing the train.”
“Isn't there a sign?”
“Yes. *Please do not climb on the trains.*”
“Can't she read it?”
“She's reading it now,” says Mira. “And now a guard is coming. He's waving his arms. And now she's waving back.”`, "ring;ringe|fastest;raskeste|steam train;damptog|strange;rar|bench;benk|sign;skilt|do not climb;ikke klatre|guard;vakt"),
      "Alt dette skjer **akkurat nå**, mens Layla ser på. Da bruker engelsk to deler: en form av {en:be}, og verbet med {en:-ing}.",
      { tab: [["Hvem", "be", "verb + -ing"], ["{en:I}", "{en:**am**}", "{en:listen**ing**}"], ["{en:he, she, it}", "{en:**is**}", "{en:climb**ing**}"], ["{en:you, we, they}", "{en:**are**}", "{en:stand**ing**}"]], t: "Kort: {en:I'm listening. She's climbing. We're standing.}" },
      { f: museum(), t: "{en:What is happening in the museum?} Skiltet på veggen sier {en:Please do not climb on the trains}. Tone har bare to føtter på gulvet akkurat nå." },
      { regel: "{en:She **reads** every day.} (Det gjør hun ofte.)\n{en:She **is reading** now.} (Det skjer akkurat nå.)\n\nPå norsk sier vi «Hun leser» begge ganger.", navn: "To slags nå" },
      { feil: "{en:Look! It snows! He drinking tea.}", rett: "{en:Look! It **is snowing**! He **is** drinking tea.} Sier du {en:Look!}, skjer det nå, og da må begge delene være med: {en:is} og {en:-ing}." },
      "### Slik staver du",
      { tab: [["Stum e forsvinner", "Kort vokal: dobbel konsonant", "Alle de andre"], ["{en:make → mak**ing**}", "{en:run → ru**nning**}", "{en:climb → climb**ing**}"], ["{en:dance → danc**ing**}", "{en:swim → swi**mming**}", "{en:read → read**ing**}"], ["{en:wave → wav**ing**}", "{en:sit → si**tting**}", "{en:play → play**ing**}"]] },
      { f: kort("It's raining;det regner;🌧️|It's snowing;det snør;🌨️|The sun is shining;sola skinner;☀️|It's windy;det blåser;🌬️|It's foggy;det er tåke;🌫️|It's cloudy;det er skyet;☁️|It's hot;det er varmt;🥵|It's freezing;det er iskaldt;🥶", { kol: 4 }), t: "{en:What's the weather like?} Legg merke til at noen har {en:-ing} og noen ikke. {en:Windy, foggy} og {en:cloudy} er adjektiv." },
      { snakk: "Dere er reportere på direktesendt TV. Se ut av vinduet eller rundt i rommet, og fortell hva som skjer akkurat nå, som om det er verdens viktigste nyhet: {en:Good evening! A man is walking … He is stopping! He is tying his shoe! Back to you in the studio.}", navn: "Live from the window" }
    ], oppg: [
      O(1, "Se på bildet fra museet. Skriv tallet til den som passer.", fyll(["____ is drinking tea.", "____ is sleeping.", "____ is reading.", "____ is taking a photo.", "____ is looking at a hot dog."]), "a) 4 b) 5 c) 3 d) 2 e) 7"),
      O(1, "Skriv {en:am, is} eller {en:are}.", fyll(["I ______ writing.", "They ______ singing.", "The baby ______ crying.", "You ______ standing on my foot!"]), "a) {en:am} b) {en:are} c) {en:is} d) {en:are}"),
      O(2, "Skriv verbet med {en:-ing}.", fyll(["swim → ______________", "bake → ______________", "eat → ______________", "write → ______________", "stop → ______________"]), "a) {en:swimming} b) {en:baking} c) {en:eating} d) {en:writing} e) {en:stopping}"),
      O(3, "Hver dag eller akkurat nå? Velg riktig form.", fyll(["Look! The dog ____________ (swims / is swimming)!", "Leo always ____________ (sings / is singing) in the shower.", "Be quiet! The guard ____________ (sleeps / is sleeping).", "We ____________ (play / are playing) football on Mondays."]), "a) {en:is swimming} b) {en:sings} c) {en:is sleeping} d) {en:play}"),
      Lytt(3, "Fire personer snakker i telefonen. Hva gjør de akkurat nå?", "{en:One. I can't talk now. I'm holding a very angry cat. Ow!} … {en:Two. Where are you? We are standing in the rain, and the bus isn't coming!} … {en:Three. Sorry, my mouth is full. I'm eating your birthday cake.} … {en:Four. Shh! I'm hiding under the bed. Don't tell him!}", fyll(["1: ____________________", "2: ____________________", "3: ____________________", "4: ____________________"]), "1: {en:holding a cat} (holder en sint katt) · 2: {en:standing in the rain} (står i regnet og venter på bussen) · 3: {en:eating cake} (spiser bursdagskaka) · 4: {en:hiding} (gjemmer seg under senga)"),
      Skriv(4, "Se på bildet fra museet en gang til. Velg fire av tallene, og skriv hva de gjør akkurat nå. Skriv så én setning om noe som *ikke* skjer.", 5, "{en:Number 1 is waving a banana. Number 2 is taking a photo. Number 6 is shouting. Number 7 is looking at a hot dog. Nobody is driving the train.}"),
      Skriv(5, "Du står et helt annet sted enn hjemme: på månen, i en jungel eller på et fotballstadion. Skriv telefonsamtalen med en venn. Bruk minst fem verb med {en:-ing}, og fortell om været.", 6, "{en:Me: Hi! Guess where I am! Friend: Are you eating? Me: No, I'm standing on the moon! Friend: What's the weather like? Me: It isn't raining. It never rains here. The sun is shining, and I'm wearing a big helmet. Friend: What are you doing now? Me: I'm jumping. I'm still in the air. I'm … still … coming … down.}")
    ] },
    /* ---------- 6C ---------- */
    { navn: "I går", ferd: ["e4-fortid"], antall: [0, 1, 0, 1, 0], inn: [
      ep("Two small letters", "York, Friday, five o'clock", `“Well?” says Mrs Pocket. “Did you read my message again?”
Omar has the phone in his hand. “*They stayed with me in York*,” he reads. He reads it one more time. “Stay-*ed*. Oh!”
“What is *stay-ed*?” asks Tone.
“It means it's finished, Mum,” says Mira. “They were here. They aren't here now.”
“Two small letters,” says Mrs Pocket. “But they are very important letters. It was on Monday. Sit down, and I'll tell you about it.”

*They came at half past six on Monday evening. It rained, and they were cold and wet. I made cheese on toast. They ate four slices! After supper we played cards. I didn't win. Not once!*
*Then they looked at me and said, “Excuse me, Mrs Pocket. There's something in your ear.” And they took a coin out of it.*

“Out of your *ear*?” says Una.

*Yes! It was big and gold. I looked at it. Then it was gone. I found it in my teapot on Tuesday.*
*They slept in the room over the office. The next morning they ran for the train and forgot a toothbrush. It's on shelf five.*

“You had money in your *ear*?” says Tone. “You should see a doctor.”
Leo writes something on a piece of paper and holds it up: SPY.
But Omar doesn't say a word. He is thinking so hard that his nose moves.`, "finished;ferdig|wet;våt|slice;skive|supper;kveldsmat|win;vinne|once;én gang|gold;av gull|gone;borte|teapot;tekanne|forget – forgot;glemme – glemte|think so hard;tenke så hardt"),
      "{en:Stay} er «blir, bor hos». {en:Stay**ed**} er «ble, bodde hos». To små bokstaver sendte dem til feil by. Når noe er **ferdig**, bruker vi fortid.",
      { tab: [["{en:yesterday}", "{en:last week}", "{en:two days ago}", "{en:on Monday}"], ["i går", "forrige uke", "for to dager siden", "på mandag"]], t: "Ser du slike tidsord, er det gjerne fortid." },
      { regel: "De fleste verb får {en:**-ed**} i fortid, og formen er lik for alle:\n\n{en:I play**ed**, she play**ed**, they play**ed**}\n\n{en:Bake} har e fra før og får bare d: {en:bak**ed**}. {en:Stop} får dobbel p: {en:stopp**ed**}. {en:Cry} blir {en:cr**ied**}.", navn: "Pluss -ed" },
      "### De uregelrette\n\nDe verbene vi bruker mest, er så slitt at de har fått sine egne former. Det er likt på norsk: Vi sier *gikk*, ikke «gådde». Dem må du lære, noen få om gangen.",
      { tab: [["Nå", "I går", "Norsk", "Nå", "I går", "Norsk"], ["{en:am, is}", "{en:**was**}", "var", "{en:come}", "{en:**came**}", "kom"], ["{en:are}", "{en:**were**}", "var", "{en:run}", "{en:**ran**}", "løp"], ["{en:have}", "{en:**had**}", "hadde", "{en:make}", "{en:**made**}", "lagde"], ["{en:go}", "{en:**went**}", "dro, gikk", "{en:say}", "{en:**said**}", "sa"], ["{en:see}", "{en:**saw**}", "så", "{en:find}", "{en:**found**}", "fant"], ["{en:eat}", "{en:**ate**}", "spiste", "{en:buy}", "{en:**bought**}", "kjøpte"], ["{en:take}", "{en:**took**}", "tok", "{en:sleep}", "{en:**slept**}", "sov"]], t: "{en:Said} uttales «sed», og {en:bought} uttales omtrent «båt»." },
      { feil: "{en:I goed to York. I didn't went to London.}", rett: "{en:I **went** to York. I didn't **go** to London.} {en:Went} er uregelrett. Og etter {en:didn't} står verbet helt vanlig, for {en:didn't} har allerede tatt fortida." },
      { eks: "Fortell om mandagen: {en:Mrs Pocket / not win / but / make cheese on toast}", los: ["**Nei i fortid:** {en:didn't} + vanlig verb: {en:Mrs Pocket didn't win}", "**Uregelrett verb:** {en:make} blir {en:made}", "{en:Mrs Pocket didn't win, but she made cheese on toast.}"] },
      { les: "There was an Old Man", av: "Edward Lear, 1846. Et slikt tullevers på fem linjer heter limerick.", dikt: true, tekst: `{en:There was an Old Man with a beard,}
{en:Who said, “It is just as I feared!}
{en:Two Owls and a Hen,}
{en:Four Larks and a Wren,}
{en:Have all built their nests in my beard!”}`, f: V.ordhjelp("beard;skjegg|as I feared;som jeg fryktet|owl;ugle|lark;lerke|wren;gjerdesmett|have built;har bygd|nest;rede") },
      { f: skjeggmann(), t: "Tell fuglene. Er alle fra verset med?" },
      { snakk: "Fortell tre ting du gjorde i går eller i helga. To skal være sanne, og én skal være løgn: {en:I ate pancakes. I saw a moose. I flew to Paris.} De andre spør, og så stemmer de over hva som er løgnen.", navn: "To sanne og en løgn" },
      { f: saken(6, "Friday 9 October", "York", ["Stayed is not stay. (Sorry, says Tone.)", "The owner practises every day.", "The owner plays cards very well.", "The owner found a coin in an ear."], [["Mira", "A coin can't live in an ear."], ["Una", "Then how did it get there?"], ["Leo", "SPY. SPY. SPY."], ["Omar", "I think I know. But I need one more clue."]], "Hva tror du Omar tenker på?") }
    ], oppg: [
      Par(1, "Trekk strek fra nå til i går.", "go;went|see;saw|have;had|eat;ate|come;came|say;said"),
      O(2, "Skriv verbet i fortid. Alle får {en:-ed} på en eller annen måte.", fyll(["walk → ______________", "dance → ______________", "stop → ______________", "cry → ______________"]), "a) {en:walked} b) {en:danced} c) {en:stopped} d) {en:cried}"),
      O(2, "Skriv {en:was} eller {en:were}.", fyll(["It ________ cold on Monday.", "They ________ very tired.", "I ________ at home.", "We ________ in York."]), "a) {en:was} b) {en:were} c) {en:was} d) {en:were}"),
      O(3, "Les om mandagen til Mrs Pocket. Svar i fortid.\n\na) {en:What did they eat?}\n\nb) {en:Where did Mrs Pocket find the coin on Tuesday?}\n\nc) {en:Did Mrs Pocket win?}", "", "a) {en:They ate cheese on toast.} b) {en:She found it in her teapot.} c) {en:No, she didn't.}", { linjer: 3 }),
      O(4, "Flytt teksten til i går. Skriv hele teksten på nytt.\n\n{en:Una wakes up early. She goes to the station and buys a map. She is hungry, but she doesn't eat. She sees a big, red bus.} (Fortid av {en:wake} er {en:woke}.)", "", "{en:Una woke up early. She went to the station and bought a map. She was hungry, but she didn't eat. She saw a big, red bus.}", { linjer: 5 }),
      Skriv(4, "Prøv deg på en limerick. Linje 1, 2 og 5 rimer, og linje 3 og 4 rimer. Du kan begynne slik: {en:There was a young troll with a hat, / Who …}", 5, "{en:There was a young troll with a hat, / Who sat on a very big cat. / The cat said, “Oh no! / You're standing on my toe!” / And that was the end of the chat.}"),
      Skriv(5, "Skriv dagboka til Gerald fra mandag til fredag. Hvor var han, hva så han, og hva syntes han? Bruk minst fem uregelrette verb.", 8, "{en:On Monday I went to a small town and slept in a room over a lot of umbrellas. On Tuesday I saw a very long sign. I didn't read it. On Wednesday we went up a mountain, and a sheep ate my ticket. On Thursday I had a window seat. I saw my friends, and I waved, but the train didn't stop. I was sad, but then I had toast.}")
    ] }
    ],
    sam: ["{en:He, she} og {en:it} får s på verbet: {en:she works, he goes, it flies}. {en:Have} blir {en:has}.", "Akkurat nå: {en:am, is} eller {en:are} og verbet med {en:-ing}: {en:He is drinking tea.}", "Stum e forsvinner ({en:making}), og kort vokal gir dobbel konsonant ({en:running}).", "I går: {en:-ed} på de fleste verbene ({en:played, stopped, cried}).", "De vanligste må du huske: {en:was, were, had, went, saw, came, ate, took, made, said, found, bought}.", "Nei i fortid: {en:didn't} og helt vanlig verb: {en:I didn't go.}"] }
  ]);
}];
