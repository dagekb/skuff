/* Engelsk 4, kapittel 5: Lost property (York, fredag 9. oktober). Mrs Pocket svarer bare ja og nei. Eieren er et barn. */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, BR, FF, hvem, gerald, hone, koffert, hylle, rekkehus, scene, foto, si, nr, prat, boks, lin, kort, samtale, lang, epost, melding, notat, plakat, skilt, ep, saken, rutenett, fyll, setninger, sjekk, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, vits } = V;
  const kasse = (x, y, t, f, b = 180) => R(x - b / 2, y - 74, b, 74, f, 6, 3) + R(x - b / 2 + 10, y - 56, b - 20, 38, "#fffdf2", 4, 2.2) + TX(x, y - 27, t, { s: Math.min(27, (b - 30) / (t.length * .62)) });
  const kontor = () => scene(1000, 520, '<rect width="1000" height="520" fill="#e8dfc8"/><rect y="430" width="1000" height="90" fill="#a9784a"/>' + hylle(30, 128, 440, ["🌂", "🎩", "🧤", "🎻", "👓"]) + hylle(530, 128, 440, ["🧸", "🎸", "👒", "🛹", "📱"]) + hylle(30, 356, 440, ["🧦", "⚽", "🌂", "🥾", "🪁"]) + hylle(530, 356, 440, ["🧢", "🦷", "🎒", "🌂", "🔑"])
    + [["NOUNS", "#bfd9f0"], ["VERBS", "#f3c4bd"], ["ADJECTIVES", "#c4e3c9"], ["PRONOUNS", "#f4dfa4"]].map(([t, f], i) => kasse(140 + i * 240, 236, t, f, 214)).join("") + '<rect x="20" y="236" width="960" height="11" fill="#8a5a2c" stroke="#1d1a2f" stroke-width="2.4"/>'
    + G(500, 452, .96, hvem("pocket", { munn: "ler" })) + R(330, 392, 340, 100, "#8a5a2c", 6, 3) + R(318, 380, 364, 18, "#b0713f", 5) + EM(390, 380, "🔔", 36) + EM(610, 380, "🫖".length ? "☕" : "", 38)
    + G(110, 506, 1.12, hvem("leo", { munn: "lukket" })) + G(220, 506, 1.12, hvem("mira", { munn: "ler" })) + G(765, 508, 1.08, hvem("omar", { munn: "smil" })) + G(880, 506, 1.12, hvem("una", { munn: "smil" })) + G(956, 512, .6, koffert({ lapp: false })), "Hittegodskontoret i York. Hyllene er fulle av paraplyer, hatter og andre ting. Fire kasser har merkelappene nouns, verbs, adjectives og pronouns. Mrs Pocket står bak disken.");
  const york = () => { const mur = (x, b, h) => { let d = `M${x} 380V${380 - h}`; for (let i = 0; i < b / 24; i++) d += `h12v-14h12v14`; return P(`${d}V380Z`, "#d9cdb2", 2.4); }; return scene(1000, 440, '<rect width="1000" height="440" fill="#cfeaf7"/>' + G(140, 80, 1, V.sky()) + G(860, 70, .9, V.sky()) + P("M330 380V170H400V110L412 92L424 110V170H576V110L588 92L600 110V170H670V380Z", "#efe4cb") + [412, 588].map(x => P(`M${x - 10} 240V190Q${x} 172 ${x + 10} 190V240Z`, "#7d8597", 2)).join("") + P("M470 300V230Q500 190 530 230V300Z", "#7d8597", 2.4) + P("M340 170V150M660 170V150", "none", 4) + G(30, 384, .9, rekkehus(3)) + G(720, 384, .9, rekkehus(3, { f: ["#e9d9bd", "#8fb0b8", "#c9785a"] })) + mur(0, 340, 60) + mur(660, 340, 60) + '<rect y="378" width="1000" height="62" fill="#8fb06a"/>'); };

  return fet([
  { navn: "Lost property",
    f: scene(1000, 440, york().replace(/^[\s\S]*?<rect width="1000" height="440" fill="#cfeaf7"\/>/, '<rect width="1000" height="440" fill="#cfeaf7"/>').replace(/<\/g>\s*<rect[^>]*rx="22"[^>]*\/><\/svg>\s*$/, "") + G(230, 432, 1.05, hvem("leo", { munn: "lukket" })) + G(330, 432, 1.05, hvem("mira", { munn: "ler" })) + G(440, 434, 1, hvem("omar", { munn: "smil" })) + G(600, 432, .88, hvem("mamma", { munn: "ler", h: [48, -178] })) + G(720, 432, 1.05, hvem("una", { munn: "smil" })) + G(822, 434, .86, koffert({ lapp: false })), "Vennene i York, foran en stor kirke og en gammel bymur"),
    laer: ["Sortere ord i ordklasser: substantiv, verb, adjektiv og pronomen", "Finne ordklassene i en hel tekst", "Si hvem som eier noe: {en:my, your, his, her, our, their} og {en:'s}", "Lage spørsmål og si nei med {en:do} og {en:does}"],
    inn: ["Fredag morgen våkner de i York. Det er en gammel by med mur rundt. For mer enn tusen år siden bodde det vikinger her. Mange av gatene slutter på {en:-gate}, og det kommer av det gamle nordiske ordet for *gate*. En av dem heter {en:Whip-Ma-Whop-Ma-Gate}. Den er kanskje den korteste gata i byen, men den har et av de lengste navnene.\n\nTone er helt sikker på at eieren er her. Hun har jo lest det i en e-post."],
    del: [
    /* ---------- 5A ---------- */
    { navn: "Fire kasser med ord", ferd: ["e4-ordklasser"], antall: [0, 1, 0, 1, 0], inn: [
      ep("Eleven pockets", "York, Friday morning, 9 October", `The Lost Property Office is behind the station. There is a green door and a bell. *Ding!*

“Come in, come in!” says a voice. “Mind the umbrellas!”

There are umbrellas everywhere. There are hats, gloves, violins and one very big tooth. Behind the desk stands a small woman with grey hair and a green cardigan. The cardigan has a lot of pockets.

“You are Una,” says Mrs Pocket. “And that is *the* suitcase.”
“Where is the owner?” asks Una. “They stay with you!”
“Oh no, dear,” says Mrs Pocket. “They're not here. Did you read my message? Read it again later, and look at every letter. But first: biscuits!” She takes a packet of biscuits out of pocket number four.

Omar looks at four big boxes on the shelf. “Nouns, verbs, adjectives, pronouns,” he reads. “What's in them?”

“Words,” says Mrs Pocket. “I was a teacher for forty years, and I can't stop sorting. Every lost thing has a label, and every label has words. Look!”

She gives Omar a label from an umbrella: *It leaks. It is an old umbrella.*

“*Umbrella* goes in the first box. *Leaks* goes in the second. *Old* goes in the third. And *it* …”
“… goes in the fourth,” says Omar. He is very happy. This is his kind of office.`, "bell;bjelle|mind;pass på|everywhere;overalt|gloves;hansker|desk;skranke|pocket;lomme|biscuit;kjeks|shelf;hylle|sort;sortere|label;merkelapp|leak;lekke"),
      { f: kontor(), t: "Hittegodskontoret. Kassene til Mrs Pocket er forklaringen på hele dette kapitlet." },
      "Ordene i en setning har ulike jobber, akkurat som folk på et fotballag. Mrs Pocket sorterer dem etter jobben de gjør.",
      { tab: [["Kasse", "På norsk", "Jobben", "Eksempler"], ["{en:NOUNS}", "substantiv", "navn på ting, dyr, folk og steder", "{en:umbrella, hen, teacher, York}"], ["{en:VERBS}", "verb", "det noen gjør eller er", "{en:run, eat, sleep, is, have}"], ["{en:ADJECTIVES}", "adjektiv", "forteller hvordan noe er", "{en:old, green, funny, tiny}"], ["{en:PRONOUNS}", "pronomen", "står i stedet for et navn", "{en:I, you, he, she, it, we, they}"]] },
      "Pronomen er de små vikarene. Uten dem hadde det blitt slitsomt: *Una åpner Unas koffert, og Una ser at Unas troll er borte.* Med pronomen heter det {en:Una opens the suitcase. **She** is sad.}",
      { feil: "{en:two greens umbrellas}", rett: "{en:two green umbrellas} På norsk sier vi «to grøn**ne** paraplyer». Et engelsk adjektiv forandrer seg aldri når det blir flere. Det er bare substantivet som får s." },
      { eks: "Sorter ordene i setningen: {en:They have a noisy parrot.}", los: ["**Verbet:** Hva gjør eller har de? De *har* noe: {en:have}.", "**Substantivet:** Hva har de? {en:parrot}.", "**Adjektivet:** Hvordan er den? {en:noisy} (bråkete).", "**Pronomenet:** Hvem? {en:They}. ({en:A} er ikke i noen av de fire kassene.)"] },
      "### Ord som bytter jobb\n\nNoen ord kan ligge i to kasser. Da må du se på hele setningen.",
      { tab: [["Substantiv", "Verb"], ["{en:I drink **water**.}", "{en:I **water** the flowers.}"], ["{en:We go for a **walk**.}", "{en:We **walk** to school.}"], ["{en:The **light** is on.}", "{en:They **light** a candle.}"]], t: "Som substantiv har ordet ofte {en:a}, {en:an} eller {en:the} foran seg." },
      { gjor: "Skriv ti engelske ord på lapper. Lag fire kasser av skoesker eller konvolutter, og skriv {en:NOUNS, VERBS, ADJECTIVES} og {en:PRONOUNS} på dem. Trekk ett ord fra tre av kassene, og lag en setning. Jo rarere, jo bedre: {en:The angry potato dances.}", navn: "Mrs Pockets kasser" }
    ], oppg: [
      Sorter(1, "Legg ordene i riktig kasse.", "NOUNS: hat;bridge;teacher | VERBS: sing;write;is | ADJECTIVES: cold;brave;yellow", { k: "en", bred: true }),
      O(1, "Bytt ut navnet med {en:he, she, it} eller {en:they}.", fyll(["**Mrs Pocket** likes tea. → ________ likes tea.", "**Leo** has a scarf. → ________ has a scarf.", "**The umbrella** is wet. → ________ is wet.", "**Una and Mira** are here. → ________ are here."]), "a) {en:She} b) {en:He} c) {en:It} d) {en:They}"),
      O(2, "Hvilken ordklasse er ordet med fet skrift? Skriv S (substantiv), V (verb), A (adjektiv) eller P (pronomen).", fyll(["The **violin** is broken. ____", "We **find** a lost shoe. ____", "What a **tiny** glove! ____", "Can **you** help me? ____"]), "a) S b) V c) A d) P"),
      O(3, "Rett feilene.\n\na) {en:three bigs boxes}\n\nb) {en:Leo has two new hat.}\n\nc) {en:They are funnys.}", "", "a) {en:three big boxes} b) {en:Leo has two new hats.} c) {en:They are funny.}", { linjer: 3 }),
      O(4, "Er ordet med fet skrift et substantiv eller et verb? Forklar hvordan du ser det.\n\na) {en:Can you **answer** the phone?}\n\nb) {en:That's a good **answer**.}\n\nc) {en:I **dream** about trolls.}\n\nd) {en:It was a strange **dream**.}", "", "a) verb b) substantiv c) verb d) substantiv. Substantivene har {en:a} foran, og verbene er noe noen gjør.", { linjer: 3 }),
      Skriv(5, "Skriv tre merkelapper til mistede ting. Hver lapp skal ha minst ett substantiv, ett verb, ett adjektiv og ett pronomen. Sett strek under dem med fire ulike farger.", 5, "{en:It is a small, blue robot. It says hello at night. · She has one red shoe and wants the other one. · They are very old teeth. They bite!}")
    ] },
    /* ---------- 5B ---------- */
    { navn: "Ordjakt", ferd: ["e4-ordjakt"], antall: [0, 1, 0, 1, 0], inn: [
      "«Nå vil dere jakte», sier Mrs Pocket. «Det ser jeg på dere.» Hun peker på den svarte notatboka. «Slå opp på side sju. Den siden er full av ord.»",
      { les: "Professor Peck", av: "Side sju i den svarte notatboka", f: fig(300, 230, '<rect width="300" height="230" rx="16" fill="#e5f0dc"/>' + G(150, 188, 1.7, hone()), "Høna Professor Peck med hatt", 220), tekst: `{en:My hen is small and brown. She has a black hat. My grandmother made it for her.}

{en:Professor Peck is a clever hen. She hides things. She takes a coin, a button or a key, and then she sits on it. She looks at me with one eye. She says nothing.}

{en:Everybody looks in the big box. Everybody looks under the red cloth. Nobody looks under a hen.}` },
      { tenk: "Hva kan {en:Professor Peck} være flink til? Hvorfor trenger noen en sånn assistent?", svar: "Hun er flink til å gjemme små ting. Assistenten trengs altså når noe skal bli borte uten at noen skjønner hvor det er. Hvem driver med sånt?" },
      "### Slik jakter du\n\nEn god ordjeger leter ikke etter alt på en gang. Ta én ordklasse om gangen, i denne rekkefølgen:",
      { tab: [["Runde", "Let etter", "Lurt spor"], ["1", "verb", "Spør: Hva *gjør* hun? Glem ikke {en:is, are, has}."], ["2", "substantiv", "De står ofte etter {en:a, an, the} eller {en:my}."], ["3", "adjektiv", "De står gjerne *mellom* {en:a/the} og substantivet, eller etter {en:is}."], ["4", "pronomen", "Hvem peker de tilbake på?"]] },
      { eks: "Finn ordklassene i {en:She has a black hat.}", los: ["**Verb:** {en:She} {rod:has} {en:a black hat.}", "**Substantiv:** {en:She has a black} {bla:hat}{en:.} Det står {en:a} et lite stykke foran.", "**Adjektiv:** {en:She has a} {gronn:black} {en:hat.} Det står mellom {en:a} og {en:hat}.", "**Pronomen:** {oransje:She} {en:has a black hat.} Hun er høna."] },
      { f: boks(lin("{oransje:She} {rod:takes} {en:a} {bla:coin}{en:, a} {bla:button} {en:or a} {bla:key}{en:, and then} {oransje:she} {rod:sits} {en:on} {oransje:it}{en:.}", "font-size:1.15em") + lin("{en:Everybody} {rod:looks} {en:in the} {gronn:big} {bla:box}{en:.}", "font-size:1.15em")), t: "Verb er røde, substantiv blå, adjektiv grønne og pronomen oransje. {en:It} betyr her tingen hun sitter på." },
      { feil: "I setningen {en:My hen is small} finnes det ikke noe verb, for ingen gjør noe.", rett: "{en:Is} er verbet. {en:Am, is, are, was, have} og {en:has} er verb, selv om de ikke bråker så mye. Nesten alle engelske setninger må ha et verb." },
      { snakk: "Én leser en setning fra en av fortellingene i boka. De andre gjør én bevegelse for hver ordklasse når de hører den: hopp for verb, klapp for substantiv, vink for adjektiv og pek for pronomen. Begynn sakte!", navn: "Ordklassegym" }
    ], oppg: [
      O(1, "Finn verbet i hver setning, og sett ring rundt det.\n\na) {en:The cat sleeps on a hat.}\n\nb) {en:I like your green boots.}\n\nc) {en:They are very old.}", "", "a) {en:sleeps} b) {en:like} c) {en:are}"),
      O(2, "Finn alle substantivene i de tre første setningene om {en:Professor Peck}. Hvor mange er det?", "", "Tre: {en:hen, hat, grandmother}. ({en:Small, brown} og {en:black} er adjektiv.)", { linjer: 2 }),
      O(3, "Skriv de tre adjektivene i siste avsnitt og avsnittet før. Hva beskriver de?", "", "{en:clever} (høna), {en:big} (boksen) og {en:red} (kledet, {en:cloth})", { linjer: 3 }),
      O(3, "Hvem eller hva peker pronomenet på?\n\na) {en:Omar finds a key. **He** gives it to Mrs Pocket.}\n\nb) {en:The gloves are wet. **They** are on the shelf.}\n\nc) {en:Mira and I are cold. **We** want hot chocolate.}", "", "a) {en:Omar} b) {en:the gloves} c) {en:Mira and I}", { linjer: 3 }),
      O(4, "Les teksten, og fyll ut tabellen med minst to ord i hver kolonne.\n\n> {en:A young man runs into the office. He looks tired. “I need my yellow boat,” he says. Mrs Pocket opens a long drawer.}", rutenett(["Substantiv", "Verb", "Adjektiv", "Pronomen"], 3), "Substantiv: {en:man, office, boat, Mrs Pocket, drawer}. Verb: {en:runs, looks, need, says, opens}. Adjektiv: {en:young, tired, yellow, long}. Pronomen: {en:He, I, he}."),
      Skriv(5, "Skriv fire eller fem setninger om et dyr med en hemmelig jobb. Etterpå setter du strek under alle verbene med rødt og alle adjektivene med grønt. Har du minst fire av hver?", 6, "{en:My cat is fat and lazy. But at night she wears a dark coat and works in a tiny bakery. She makes warm bread. In the morning she is tired, and nobody knows why.}")
    ] },
    /* ---------- 5C ---------- */
    { navn: "Hvem sin er den?", ferd: ["e4-eie"], antall: [0, 1, 0, 0, 1], inn: [
      ep("Grandad's teeth", "York, Friday morning", `*Ding!* The door opens. A man in a long coat comes in.

“Good morning,” he says. “I'm looking for some teeth.”
“Aren't we all?” says Mrs Pocket. She puts a small box on the desk. “Are these yours?”
“No, no. They're not mine. They're my grandad's.” The man looks in the box. “Hm. These aren't his. His teeth are bigger.”
“And these?” Mrs Pocket takes another box out of pocket number nine.
“Yes! Those are his! Thank you!”

*Ding!* Two girls come in. “We've lost our kite,” they say.
“What colour is it?”
“It's red, and its tail is blue.”
“Aha!” says Mrs Pocket. “Is this your kite?”
“Yes, it's ours!” say the girls.

*Ding!* A woman comes in with a very wet dog.
“My dog has lost her ball,” says the woman.
Mrs Pocket looks at the dog. The dog looks at Mrs Pocket. Mrs Pocket finds a yellow ball in pocket number two.
“Woof!” says the dog.
“That means *it's mine*,” says Mrs Pocket. “I speak a little dog.”`, "coat;frakk|teeth;tenner|grandad;bestefar|another;en til, en annen|those;de der|tail;hale|wet;våt|means;betyr"),
      "Fire ganger ble det klart hvem som eier hva. Eierordet står **foran** tingen på engelsk: {en:our kite}. På norsk kan vi si både «draken vår» og «vår drake».",
      { tab: [["Hvem", "Foran tingen", "Uten tingen"], ["{en:I}", "{en:**my** ball}", "{en:It's **mine**.}"], ["{en:you}", "{en:**your** ball}", "{en:It's **yours**.}"], ["{en:he}", "{en:**his** ball}", "{en:It's **his**.}"], ["{en:she}", "{en:**her** ball}", "{en:It's **hers**.}"], ["{en:it}", "{en:**its** tail}", ""], ["{en:we}", "{en:**our** kite}", "{en:It's **ours**.}"], ["{en:they}", "{en:**their** kite}", "{en:It's **theirs**.}"]] },
      { regel: "Etter et navn setter du apostrof og s: {en:Una**'s** suitcase, my grandad**'s** teeth}.\n\nPå norsk skriver vi *Unas* uten apostrof. På engelsk må den være med.", navn: "Apostrofen eier" },
      "### Sin finnes ikke\n\n«Leo finner sekken *sin*, og Mira finner sekken *sin*.» På engelsk må du tenke på *hvem* som eier: {en:Leo finds **his** bag, and Mira finds **her** bag.}",
      { f: prat([["leo", "his scarf"], ["mira", "her glasses"], ["una", "her suitcase", { ekstra: 1 }], ["rev", "its tail"]], { s: 32, foran: h => G(740, h - 14, .62, koffert({ lapp: false })) }) },
      { feil: "{en:The dog wags it's tail. Its a happy dog.}", rett: "{en:The dog wags **its** tail. **It's** a happy dog.} {en:Its} er noe den *eier*. {en:It's} er kort for {en:it is}. Kan du bytte ut med {en:it is}? Da skal apostrofen være med." },
      { visste: "London har også et stort hittegodskontor, for alt som blir glemt på bussene og T-banen. Mest er det telefoner, vesker og nøkler. Men der har de også fått inn en dommerparykk, en gressklipper, en utstoppet kulefisk og et helt trommesett! I 2025 ble under én av fem ting hentet igjen.", navn: "Hva folk mister" },
      { snakk: "Alle legger én ting på et bord. Én holder opp tingene og spør: {en:Whose pencil is this?} (Hvem sin blyant er dette?) Svar uten å bruke navnet på tingen: {en:It's mine! It's hers! It's Jakob's!} Gjør det skikkelig fort til slutt.", navn: "Whose is this?" }
    ], oppg: [
      O(1, "Skriv {en:my, your, his, her, our} eller {en:their}.", fyll(["(jeg) ________ hat", "(de) ________ train", "(han) ________ ticket", "(vi) ________ show", "(hun) ________ camera"]), "a) {en:my} b) {en:their} c) {en:his} d) {en:our} e) {en:her}"),
      O(2, "Hvem eier det? Skriv med {en:'s}.", fyll(["Omar / pencil → ____________________", "Mrs Pocket / cardigan → ____________________", "my sister / bike → ____________________"]), "a) {en:Omar's pencil} b) {en:Mrs Pocket's cardigan} c) {en:my sister's bike}"),
      Ring(2, "Hva passer?", [["This isn't my phone. It's ________.", "yours", "your"], ["Look at the cat! ________ eating a sock!", "It's", "Its"], ["That is ________ ball.", "her", "hers"], ["The kite has lost ________ tail.", "its", "it's"]]),
      O(3, "Les om dem som kommer til Mrs Pocket. Svar med hele setninger.\n\na) {en:Whose teeth are in the second box?}\n\nb) {en:What colour is the kite's tail?}\n\nc) {en:Who has lost her ball?}", "", "a) {en:They are the man's grandad's teeth.} eller {en:They are his grandad's.} b) {en:Its tail is blue.} c) {en:The dog.}", { linjer: 4 }),
      O(4, "Oversett til engelsk. Pass på ordet *sin*.\n\na) Omar leser boka si.\n\nb) Una og Mira leter etter billettene sine.\n\nc) Tone drikker teen sin.", "", "a) {en:Omar is reading his book.} (eller {en:Omar reads his book.}) b) {en:Una and Mira are looking for their tickets.} (eller {en:look for}) c) {en:Tone is drinking her tea.} (eller {en:drinks})", { linjer: 3 }),
      Skriv(5, "*Ding!* Døra åpner seg igjen. Skriv samtalen mellom Mrs Pocket og en ny kunde som har mistet noe helt uvanlig. Bruk {en:mine}, {en:yours} og et navn med {en:'s}.", 7, "{en:Boy: Good morning! I've lost a wheel. Mrs Pocket: Is this yours? Boy: No, that's not mine. Mine is bigger. It's from my mum's tractor. Mrs Pocket: Aha! Then this must be yours. It is under my tea. Boy: Yes! That's hers! Thank you!}")
    ] },
    /* ---------- 5D ---------- */
    { navn: "Spør, spør, spør!", ferd: ["e4-sporsmal"], antall: [0, 0, 1, 1, 0], inn: [
      ep("Yes or no", "York, Friday, after the biscuits", `“Please, Mrs Pocket,” says Una. “Who is the owner?”
“I can't tell you,” says Mrs Pocket. “A rule is a rule.”

Omar thinks for a while. “Can we ask you some questions? You don't say anything. You only do like this.” He nods. Then he shakes his head.

Mrs Pocket thinks about it too. “Hm. That isn't telling. That's *playing*. Ten questions!”

“Does the owner live in Britain?” asks Mira. Mrs Pocket shakes her head.
“Does the owner like cheese?” whispers Leo.
“Leo!” says Una. “We only have ten!” Mrs Pocket nods.
“Does the owner mend clocks?” No.
“Does the owner write letters for a job?” No.
“Is the owner a teacher?” No.
“A scientist?” No, no.
“Does the owner drive a car?” asks Tone. Mrs Pocket laughs and shakes her head for a long time.

“Two questions left,” says Omar. He is quiet. He looks at the long sock. He looks at the hen in the hat.

“Does the owner go to *school*?” he asks.

Mrs Pocket nods.

Nobody says a word. Then Una asks the last question.

“Is the owner … a *child*?”

Mrs Pocket smiles. She takes four toffees out of pocket number seven. “I didn't say anything,” she says.`, "rule;regel|nod;nikke|shake;riste|tell;fortelle|mend;reparere|left;igjen (og venstre, og dro)|child;barn|toffee;karamell"),
      "Et barn! Ikke rart de gjettet feil. De spurte aldri om det mest vanlige.\n\nOmar vet at det gjelder å spørre riktig. På norsk bytter vi bare plass på ordene: «Liker du ost?» På engelsk holder ikke det. Der må du ha et **hjelpeord** først: {en:do} eller {en:does}.",
      { tab: [["Fortell", "Spør", "Si nei"], ["{en:You like cheese.}", "{en:**Do** you like cheese?}", "{en:You **don't** like cheese.}"], ["{en:They live here.}", "{en:**Do** they live here?}", "{en:They **don't** live here.}"], ["{en:She like**s** cheese.}", "{en:**Does** she like cheese?}", "{en:She **doesn't** like cheese.}"], ["{en:It bite**s**.}", "{en:**Does** it bite?}", "{en:It **doesn't** bite.}"]] },
      { regel: "Bruk {en:**does**} med {en:he, she} og {en:it}. Ellers {en:**do**}.\n\nDet er bare plass til én s. Når {en:doe**s**} har tatt den, står verbet uten: {en:Does she like …?}", navn: "Hjelpeordet stjeler s-en" },
      { feil: "{en:Like you cheese? Does she likes cheese? She likes not cheese.}", rett: "{en:Do you like cheese? Does she like cheese? She doesn't like cheese.} Alle de tre feilene kommer av at vi tenker norsk." },
      "### Noen klarer seg selv\n\nMed {en:am, is, are} og {en:can} er det som på norsk. Bare bytt plass:",
      { tab: [["Fortell", "Spør", "Si nei"], ["{en:He is a teacher.}", "{en:Is he a teacher?}", "{en:He isn't a teacher.}"], ["{en:You can swim.}", "{en:Can you swim?}", "{en:You can't swim.}"]] },
      { eks: "Lag et spørsmål av {en:The hen likes corn.}", los: ["Er {en:am, is, are} eller {en:can} med? Nei. Da trenger vi hjelpeord.", "{en:The hen} er det samme som {en:it} eller {en:she}: {en:Does}.", "Hjelpeordet tar s-en: {en:Does the hen like corn?}"] },
      { ...vits("Knock, knock! Who's there? Cows go. Cows go who?", "No, silly! Cows go MOO!", "{en:Who} høres ut som «hu», og da har du sagt at kua sier *hu*. {en:Knock, knock} er bank-bank-vitser, og de er veldig populære i Storbritannia.") },
      { snakk: "Én tenker på en kjent person, et dyr eller en i klassen. De andre får ti spørsmål, og svaret kan bare være nikk eller risting på hodet. Alle spørsmål må begynne med {en:Does, Is} eller {en:Can}. Blir et spørsmål laget feil, mister dere det.", navn: "Ti spørsmål" },
      { f: saken(5, "Friday 9 October", "York", ["The owner is a child!", "The owner doesn't live in Britain.", "The owner has a hen that hides things.", "The owner likes cheese. (Thank you, Leo.)"], [["Mira", "A child with a professor. I want to be that child."], ["Omar", "A child who doesn't live here … and is on a train trip …"], ["Leo", "(draws a very small spy)"], ["Una", "Then somebody is missing a suitcase as much as I am."]], "Lag to spørsmål du ville ha stilt Mrs Pocket:") }
    ], oppg: [
      O(1, "Skriv {en:Do} eller {en:Does}.", fyll(["________ you like toffee?", "________ he play the violin?", "________ they live in York?", "________ the train stop here?"]), "a) {en:Do} b) {en:Does} c) {en:Do} d) {en:Does}"),
      O(2, "Si nei. Skriv {en:don't} eller {en:doesn't}.", fyll(["I ____________ like fog.", "She ____________ eat fish.", "We ____________ have a car.", "The dog ____________ bite."]), "a) {en:don't} b) {en:doesn't} c) {en:don't} d) {en:doesn't}"),
      Bygg(2, "Lag spørsmålet: «Liker Una karameller?»", "Does / Una / like / toffees?|likes"),
      O(3, "Lag spørsmål som passer til svarene.", fyll(["______________________________ Yes, I do. I love trains.", "______________________________ No, he doesn't. He has a cat.", "______________________________ Yes, she can. She swims every day."]), "For eksempel: a) {en:Do you like trains?} b) {en:Does he have a dog?} c) {en:Can she swim?}"),
      O(4, "Fire av de fem setningene har én feil hver. Finn dem, og skriv setningene riktig.\n\na) {en:Does he goes to school?}\n\nb) {en:She don't like cheese.}\n\nc) {en:Can you help me?}\n\nd) {en:Speak you English?}\n\ne) {en:I not have a bike.}", "", "a) {en:Does he go to school?} b) {en:She doesn't like cheese.} c) Riktig. d) {en:Do you speak English?} e) {en:I don't have a bike.}", { linjer: 4 }),
      Lytt(4, "Hør på åtte setninger om et hemmelig dyr. Skriv hva det er så fort du vet det. Hvor mange setninger trengte du?", "{en:It doesn't live in Norway. It doesn't eat meat. It has four legs. It can run fast. It doesn't sleep much. It isn't small. It has a long tongue. It has a very, very long neck!}", fyll(["Dyret er ______________", "Jeg trengte ______ setninger"]), "Det er en sjiraff ({en:a giraffe})."),
      Skriv(5, "Nå er det du som er journalist. Skriv et intervju med Professor Peck, eller med en annen høne. Still minst fem spørsmål med {en:do}, {en:can} og {en:are}. Høna må svare med mer enn «gokk».", 8, "{en:Me: Are you really a professor? Hen: Yes, I am. I have a hat. Me: Do you like your job? Hen: Yes, I do. I sit on things. Me: Can you fly? Hen: No, I can't, but I can jump. Me: Do you have a secret? Hen: Yes, I do. You are looking at it. Me: Do you want to say anything else? Hen: Cluck!}")
    ] }
    ],
    sam: ["Substantiv er navn på noe, verb er det noen gjør eller er, adjektiv sier hvordan noe er, og pronomen står i stedet for et navn.", "Engelske adjektiv får aldri s: {en:two green umbrellas}.", "Jakt på verbene først, så substantiv, adjektiv og pronomen.", "Eierordet står foran tingen: {en:my, your, his, her, its, our, their}. Uten tingen: {en:mine, yours, his, hers, ours, theirs}.", "{en:Una's suitcase} har apostrof. {en:It's} betyr {en:it is}, og {en:its} viser hvem som eier.", "Spør med {en:do} eller {en:does}: {en:Does she like …?} Si nei med {en:don't} og {en:doesn't}."] }
  ]);
}];
