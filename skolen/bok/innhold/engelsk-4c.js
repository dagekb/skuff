/* Engelsk 4, kapittel 3: A house in London (tirsdag kveld og onsdag). Leo blir hes, og eieren sier at høna er assistenten sin. */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, FF, sky, sol, tre, gran, hvem, gerald, hone, koffert, sau, katt, rekkehus, foto, scene, si, nr, prat, boks, lin, kort, samtale, lang, epost, melding, notat, plakat, skilt, ep, saken, skjema, rutenett, fyll, setninger, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, ringer, vits } = V;
  const rev4 = () => P("M34 -14C66 -8 86 -26 84 -46C70 -40 52 -36 36 -30Z", "#e8832e") + P("M84 -46C86 -36 80 -26 70 -20L66 -34Z", HV, 2) + P("M-22 -8V10M-10 -6V10M18 -6V10M30 -8V10", "none", 7) + P("M-34 -20C-34 -40 -6 -42 14 -40C36 -38 42 -20 34 -10C14 -2 -20 -2 -34 -20Z", "#e8832e") + G(-42, -40, .62, V.revhode());
  // Huset til Layla i snitt. tall: nummer på rommene
  const hus = ({ tall = false } = {}) => { const rom = [[300, 150, 400, 104, "bedroom", "#e8e1f8"], [300, 258, 200, 104, "bathroom", "#d5edf6"], [504, 258, 196, 104, "bedroom", "#fbe3e8"], [300, 366, 200, 112, "living room", "#fdf1d3"], [504, 366, 196, 112, "kitchen", "#e5f5e6"]]; return fig(1000, 540, klipp('<rect width="1000" height="540" rx="22"/>', '<rect width="1000" height="540" fill="#cfeaf7"/>' + G(120, 70, .9, sky()) + G(880, 60, 1, sky()) + '<rect y="478" width="1000" height="62" fill="#8fb06a"/>' + P("M278 150L500 42L722 150Z", "#5b5166") + R(596, 56, 34, 60, "#9a6a52", 2) + rom.map(([x, y, b, h, , f]) => R(x, y, b, h, f, 0, 4)).join("")
    + EM(380, 238, "🛏️", 66) + EM(470, 238, "🥁", 50) + EM(590, 222, "⚽", 30) + EM(640, 238, "🧸", 44) + EM(360, 350, "🛁", 62) + EM(450, 350, "🚽", 48) + EM(570, 350, "🛏️", 62) + EM(652, 350, "🪞", 48) + EM(360, 466, "🛋️", 62) + EM(452, 466, "📺", 50) + EM(560, 466, "🍳", 40) + EM(630, 466, "🪑", 52) + EM(676, 410, "🕙", 28)
    + G(150, 500, 1.05, tre()) + G(226, 512, .8, rev4()) + G(846, 512, 1.05, tre("#6fae4e")) + G(484, 66, .6, katt({ farge: "#8d8792" })) + EM(770, 508, "🚲", 60) + (tall ? rom.map(([x, y], i) => nr(x + 24, y + 26, i + 1)).join("") + nr(80, 506, 6) : "") + R(300, 150, 400, 328, "none", 0, 6)) + R(1.8, 1.8, 996.4, 536.4, "none", 22, 3.6), "Et høyt hus sett innvendig. Øverst et soverom med trommer. I midten et bad og et soverom. Nederst en stue og et kjøkken. En katt sitter på taket, og en rev står i hagen.", 1000); };
  const kropp = () => { const l = [["head", 500, 92, 770, 60], ["ear", 454, 104, 230, 60], ["nose", 500, 118, 770, 118], ["mouth", 500, 134, 230, 118], ["neck", 500, 160, 770, 176], ["shoulder", 460, 186, 230, 176], ["arm", 566, 226, 770, 234], ["elbow", 442, 238, 230, 234], ["stomach", 508, 262, 770, 292], ["hand", 432, 290, 230, 292], ["leg", 522, 340, 770, 350], ["knee", 478, 352, 230, 350], ["foot", 528, 408, 770, 408], ["toe", 464, 412, 230, 408]]; return fig(1000, 450, '<rect width="1000" height="450" rx="22" fill="#eef6fb"/>' + G(500, 414, 2.02, hvem("leo", { munn: "smil" })) + l.map(([t, x, y, tx, ty]) => `<path d="M${tx > 500 ? tx - 14 : tx + 14} ${ty}L${x} ${y}" stroke="${FF}" stroke-width="3"/>` + C(x, y, 5, FF, 0) + TX(tx > 500 ? tx + 52 : tx - 56, ty + 11, t, { s: 32 })).join(""), "Leo med navn på kroppsdelene", 950); };
  const ofte = () => fig(1000, 230, '<rect width="1000" height="230" rx="18" fill="#eef4ea"/>' + [["always", "alltid", 7], ["often", "ofte", 5], ["sometimes", "noen ganger", 2], ["never", "aldri", 0]].map(([a, b, n], i) => { const y = 16 + i * 52; return TX(118, y + 32, a, { s: 32, f: FF }) + [...Array(7)].map((_, k) => R(246 + k * 66, y + 4, 56, 38, k < n ? "#6fae4e" : HV, 8, 2.4)).join("") + TX(860, y + 32, b, { s: 28 }); }).join(""), "Hvor ofte: always er alle dagene, often er de fleste, sometimes er noen få, never er ingen", 950);
  const fjell = l => fig(1000, 400, klipp('<rect width="1000" height="400" rx="22"/>', '<rect width="1000" height="400" fill="#dff0f8"/>' + l.map(([navn, m, land, f], i) => { const x = 170 + i * 330, h = m / 2469 * 250; return P(`M${x - 150} 346L${x - 60} ${346 - h * .6}L${x - 30} ${346 - h * .56}L${x} ${346 - h}L${x + 46} ${346 - h * .5}L${x + 80} ${346 - h * .52}L${x + 150} 346Z`, f) + (m > 1200 ? P(`M${x - 24} ${346 - h * .8}L${x} ${346 - h}L${x + 20} ${346 - h * .78}L${x + 6} ${346 - h * .84}L${x - 6} ${346 - h * .77}Z`, HV, 2) : "") + TX(x, 334 - h, m.toLocaleString("en-GB") + " m", { s: 28, f: FF }); }).join("") + '<rect y="346" width="1000" height="54" fill="#8fb06a"/>' + l.map(([navn, , land], i) => TX(170 + i * 330, 382, `${navn} (${land})`, { s: 25 })).join("")), l.map(q => `${q[0]} i ${q[2]}: ${q[1]} meter`).join(". "), 1000);
  const uke = (navn, l) => rutenett(["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(x => x ? en(x) : navn), l.map(([t, d]) => [en(t), ...[..."1234567"].map(k => d.includes(k) ? "✔" : "")]), { h: 1.7 });

  return fet([
  { navn: "A house in London",
    f: scene(1000, 440, '<rect width="1000" height="440" fill="#33406f"/>' + V.stjerner(1000, 170, 40, 5) + C(880, 80, 38, "#fff3c4", 0) + '<rect y="386" width="1000" height="54" fill="#5b5f77"/>' + G(20, 388, 1.16, rekkehus(9)) + `<rect width="1000" height="388" fill="#33406f" opacity=".28"/>` + G(200, 432, 1.1, hvem("una", { munn: "smil" })) + G(300, 432, 1.1, hvem("mira", { munn: "ler" })) + G(405, 432, 1.05, hvem("omar", { munn: "ler" })) + G(510, 432, 1.1, hvem("leo", { munn: "lukket" })) + G(680, 432, 1.1, hvem("layla", { munn: "ler", v: [-48, -120] })) + G(800, 434, .9, hvem("karim", { munn: "smil" })) + G(910, 434, .9, hvem("salma", { munn: "smil" })), "Kveld i en gate i London. Layla, Uncle Karim og Aunt Salma tar imot vennene."),
    laer: ["Fortelle om huset ditt med {en:there is} og {en:there are}", "Si hva du liker å gjøre, og hvor ofte", "Si hvor det gjør vondt, og gi gode råd", "Snakke om yrker og drømmer", "Fortelle om natur og dyr, og sammenligne dem"],
    inn: ["Omar har en kusine i London. Hun heter Layla, er ti år og spiller trommer. Hun snakker så fort at Tone må holde seg i en stol.\n\nHjemme hos Layla skal du lære ordene for det helt vanlige livet: rom, hobbyer, kropp, jobber og dyr. Det er de ordene du får mest bruk for når du besøker noen."],
    del: [
    /* ---------- 3A ---------- */
    { navn: "Hjemme hos Layla", ferd: ["e4-hjem"], antall: [0, 0, 1, 0, 1], inn: [
      ep("The tall, thin house", "London, Tuesday evening", `Layla opens the door before they ring the bell.

“You're here! You're late! Come in! Shoes off! Is that the wrong suitcase? Can I see the sock?”

The house is tall and thin. There are two rooms on the ground floor, two rooms on the first floor and one room at the top.

“That's my bedroom,” says Layla. “There are a lot of stairs, but there is a drum kit, so it's OK.”

“Is there a bed for everybody?” asks Una.
“There are four beds and one sofa. The sofa is the best. It's in the living room, next to the kitchen.”
“I'll take the sofa,” says Omar. “No stairs. And I can hear the fridge.”

Tone walks into the living room and looks out of the window. “Oh!” she says. “It is a cat on the ceiling!”

Everybody looks up. The ceiling is white. There is a lamp, and there is a small spider. There is no cat.

“She means the roof,” says Mira. “The cat is on the *roof*, Mum. Outside. On next door's house.”
“Roof, ceiling,” says Tone. “It's up. That's what I mean.”`, "ring the bell;ringe på|thin;smal, tynn|at the top;øverst|stairs;trapp|drum kit;trommesett|everybody;alle|fridge;kjøleskap|spider;edderkopp|outside;utenfor|next door;naboen", ""),
      { f: hus(), t: "Huset sett fra siden, som om noen hadde skåret det i to." },
      "Mange rom slutter på {en:-room}: {en:bedroom} er sengerom, {en:bathroom} er baderom, og {en:living room} er stue. Når Layla forteller hva som *finnes* i huset, bruker hun to små uttrykk:",
      { regel: "{en:**There is**} … når det er **én** ting: {en:There is a sofa in the living room.}\n\n{en:**There are**} … når det er **flere**: {en:There are two rooms on the first floor.}", navn: "Det finnes …" },
      { tab: [["Fortell", "Spør", "Si nei"], ["{en:There is a cat.}", "{en:Is there a cat?}", "{en:There isn't a cat.}"], ["{en:There are four beds.}", "{en:Are there four beds?}", "{en:There aren't any beds.}"]], t: "I spørsmål bytter ordene plass, akkurat som på norsk: «Er det en katt?»" },
      { feil: "{en:It is a cat on the roof.}", rett: "{en:There is a cat on the roof.} Vi sier «Det er en katt på taket». Derfor sier nesten alle nordmenn {en:it is} i begynnelsen. Kan du bytte ut «det er» med «det finnes»? Da skal det være {en:there is}." },
      { f: kort("roof;tak (ute);🏠|ceiling;tak (inne);💡|wall;vegg;🧱|floor;gulv;🧹|stairs;trapp;@trapp|mirror;speil;🪞|oven;stekeovn;🍪|fridge;kjøleskap;🧊", { kol: 4 }) },
      { snakk: "Sitt med ryggen mot hverandre. Den ene beskriver et rom hjemme eller et fantasirom: {en:There is a big window. There are three fish under the bed.} Den andre tegner. Sammenlign tegningen med det dere tenkte på. Alle rom er lov, også slott og romskip.", navn: "Tegn rommet mitt" }
    ], oppg: [
      O(1, "Se på huset til Layla. Hvilket rom er det?", fyll(["There is a bath here: ______________", "There is a sofa here: ______________", "There are drums here: ______________", "There is a fox here: ______________"]), "a) {en:the bathroom} b) {en:the living room} c) {en:the bedroom} (øverst) d) {en:the garden}"),
      O(1, "Skriv {en:is} eller {en:are}.", fyll(["There ______ a mirror on the wall.", "There ______ three chairs in the kitchen.", "There ______ a bike outside.", "There ______ two bedrooms."]), "a) {en:is} b) {en:are} c) {en:is} d) {en:are}"),
      O(2, "Riktig ({en:true}) eller galt ({en:false})? Se på tegningen av huset.", fyll(["There is a cat on the roof. ________", "There are two beds in the living room. ________", "There isn't a fridge in the bathroom. ________", "There is a television in the kitchen. ________"]), "a) {en:true} b) {en:false} c) {en:true} d) {en:false}"),
      Lytt(3, "Den som leser, beskriver et rom. Tegn det du hører. Hør én gang til og sjekk.", "{en:There is a bed next to the window. There are two pictures on the wall over the bed. There is a small table on the floor, and there is a lamp on the table. There are three books under the bed. There isn't a chair in the room.}", fig(1000, 330, R(3, 3, 994, 324, HV, 14, 3), "En tom ramme å tegne i", 800), "Tegningen skal ha seng ved vinduet, to bilder på veggen over senga, et lite bord med lampe og tre bøker under senga. Ingen stol."),
      Skriv(4, "Tone har skrevet i dagboka. Rett alle feilene med {en:it is} og {en:there is/are}. Pass på: Én av setningene er riktig.\n\n{en:It is a drum kit in Layla's room. It is very loud! It is five people at the breakfast table. It is a spider on the wall.}", 4, "{en:There is a drum kit in Layla's room. It is very loud! There are five people at the breakfast table. There is a spider on the wall.} Setningen {en:It is very loud!} er riktig, for der er {en:it} trommesettet."),
      Skriv(5, "Finn på et hus som ingen har sett før, for eksempel under vann eller i et tre. Skriv minst fem setninger. Bruk {en:there is}, {en:there are} og {en:there isn't}.", 6, "{en:My house is in a big tree. There are three floors, but there aren't any stairs. There is a slide from the bedroom to the kitchen. There is a bird in the bathroom. There isn't a door, so you must knock on the window.}")
    ] },
    /* ---------- 3B ---------- */
    { navn: "Hva liker du å gjøre?", ferd: ["e4-fritid"], antall: [1, 0, 0, 1, 0], inn: [
      "«{en:What do you like doing?}» Det er kanskje det beste spørsmålet i verden når du møter noen nye. Alle har et svar.",
      ...lang([["layla", "What do you like doing, Mira?"], ["mira", "I like climbing trees. What about you?"], ["layla", "I love playing the drums. I always play before breakfast."], ["omar", "Every day?"], ["layla", "Yes. Dad always sleeps with a pillow on his head."]], 5),
      { regel: "Etter {en:like} og {en:love} kan verbet få {en:**-ing**}: {en:I like swimm**ing**. I love read**ing**.}\n\nDet svarer til *å* på norsk: «Jeg liker *å* lese.»", navn: "like + -ing" },
      { tab: [["{en:play} + ball og spill", "{en:play the} + instrument"], ["{en:play football}", "{en:play the drums}"], ["{en:play chess}", "{en:play the guitar}"], ["{en:play cards}", "{en:play the piano}"]], t: "Instrumentene får {en:the}. Fotball og sjakk får det ikke." },
      { f: kort("climbing;å klatre;🧗|swimming;å svømme;🏊|drawing;å tegne;✏️|baking;å bake;🧁|reading;å lese;📚|dancing;å danse;💃|skating;å stå på skøyter;⛸️|cycling;å sykle;🚴", { kol: 4 }) },
      "### Hvor ofte?\n\nLayla spiller trommer hver dag. Leo spiser grøt av og til. Mira rydder aldri frivillig. Til det trenger du disse fire ordene:",
      { f: ofte() },
      { regel: "Ordet for hvor ofte står rett **foran verbet**:\n\n{en:I **always** play before breakfast. Dad **never** plays.}\n\nMen etter {en:am, is} og {en:are} er det omvendt. Da kommer ordet **bak**:\n\n{en:I'm **always** busy. He is **never** late.}", navn: "Plassen til always" },
      { feil: "{en:I play often football.}", rett: "{en:I often play football.} På norsk sier vi «Jeg spiller ofte». På engelsk kommer {en:often} først og verbet etterpå." },
      { les: "My week", av: "Layla har skrevet dette til skoleavisa", tekst: "{en:I'm Layla, and I'm always busy. On Mondays and Thursdays I play football in the park. I'm in goal, because I like shouting.}\n\n{en:On Wednesdays I go to a chess club. I often lose, but I never give up. My grandad says that losing is good for you. I think he says that because he always wins.}\n\n{en:At the weekend I sometimes bake with my dad. We like making samosas and very ugly cakes.}\n\n{en:And every day, before breakfast, I play the drums. The neighbours never say anything. They sometimes send us earplugs.}", f: V.ordhjelp("busy;opptatt|in goal;i mål|shouting;å rope|lose;tape|give up;gi opp|win;vinne|ugly;stygg|neighbours;naboer|earplugs;ørepropper") },
      { snakk: "Gå rundt og intervju minst fire personer: {en:What do you like doing? How often do you do it?} Skriv svarene i en tabell. Fortell gruppa det rareste du fant ut: {en:Emil likes …, and he often …}", navn: "Reporter på jobb" }
    ], oppg: [
      O(1, "Skriv {en:play} eller {en:play the}.", fyll(["I ____________ football.", "I ____________ guitar.", "I ____________ chess.", "I ____________ drums."]), "a) {en:play} b) {en:play the} c) {en:play} d) {en:play the}"),
      Bygg(2, "Lag setningen: «Jeg går aldri på skøyter om sommeren.»", "I / never / go / skating / in / the / summer.|am"),
      O(2, "Les teksten {en:My week}. Svar på engelsk.\n\na) {en:Why does Layla like being in goal?}\n\nb) {en:Who always wins at chess?}\n\nc) {en:What do the neighbours sometimes send?}", "", "a) {en:Because she likes shouting.} b) {en:Her grandad.} c) {en:Earplugs.}", { linjer: 3 }),
      O(3, "Dette er uka til Omar. Skriv {en:always}, {en:often}, {en:sometimes} eller {en:never}.", uke("Omar", [["read", "1234567"], ["swim", "26"], ["cook", ""], ["play cards", "13457"]]) + fyll(["Omar ____________ reads.", "Omar ____________ swims.", "Omar ____________ cooks.", "Omar ____________ plays cards."]), "a) {en:always} b) {en:sometimes} c) {en:never} d) {en:often}"),
      Lytt(3, "Fire barn forteller. Hva liker de å gjøre? Skriv det på norsk eller engelsk.", "{en:Ben: I don't like football, but I love playing the piano.} … {en:Amina: I like being outside. I always climb trees after school.} … {en:Tom: I like books, but I like baking them more. No, sorry! I like baking *bread*!} … {en:Grace: I never swim in the sea. It's too cold! But I love cycling.}", fyll(["Ben: __________________", "Amina: __________________", "Tom: __________________", "Grace: __________________"]), "Ben: {en:playing the piano} · Amina: {en:climbing trees} · Tom: {en:baking bread} · Grace: {en:cycling}"),
      Skriv(4, "Lag fire sanne setninger om deg selv. Bruk {en:always}, {en:often}, {en:sometimes} og {en:never} én gang hver.", 4, "{en:I always brush my teeth in the evening. I often play cards with my sister. I sometimes bake bread. I never eat olives.}"),
      Skriv(5, "Skriv din egen {en:My week}, slik Layla gjorde. Teksten skal ha minst seks setninger, ett {en:because} og én ting som får noen til å le.", 7, "{en:I'm Noah, and I'm always hungry. On Tuesdays I play handball. I often fall, because my shoes are too big. On Fridays I sometimes play the guitar for our cat. The cat never stays. I love drawing dragons, and I draw them on everything.}")
    ] },
    /* ---------- 3C ---------- */
    { navn: "Au! Kropp og helse", ferd: ["e4-helse"], antall: [0, 1, 0, 0, 0], inn: [
      ep("Open wide", "London, Wednesday morning, 7 October", `On Wednesday morning Leo doesn't sing in the shower. That's strange, because Leo always sings in the shower.

“What's the matter?” asks Aunt Salma.
“My throat hurts,” says Leo. His voice is like an old door.

Aunt Salma gets her bag. “Sit down. Open wide. Say *aah*. Good boy! And now give me your paw.”

“My … what?” says Leo.
“Oh, I'm sorry!” says Aunt Salma. “Your hand. I'm a vet. My patients are cats and dogs.”
“Is he going to be OK?” asks Una. “He is the troll on Saturday! We can't do the show without a troll.”

“He has a sore throat and a little cold,” says Aunt Salma. “You should drink something warm, Leo. You should stay inside today. And you shouldn't talk too much.”

“But I like talking,” whispers Leo.
“I know,” says Aunt Salma. “You talk more than my parrots.”

Una gives him her scarf. Mira makes tea with honey. Tone brings him a banana, because she thinks a banana helps with everything.

“Thank you,” Leo writes on a piece of paper. “I'm a very good patient.”`, "What's the matter?;Hva er i veien?|throat;hals (inni)|voice;stemme|wide;vidt|paw;pote|vet;dyrlege|sore throat;sår hals|a cold;en forkjølelse|shouldn't;bør ikke|whisper;hviske|parrot;papegøye|scarf;skjerf|honey;honning"),
      { f: kropp(), t: "Navn på kroppen. {en:Foot} er én fot, og {en:feet} er to føtter." },
      "Legg merke til at {en:arm}, {en:hand}, {en:foot} og {en:knee} ligner på norsk. Det er ikke tilfeldig. Engelsk og norsk er i slekt.\n\n### Hvor gjør det vondt?\n\nDet er to måter å si det på:",
      { tab: [["{en:My … hurts.}", "{en:I have a …}"], ["{en:My head hurts.}", "{en:I have a headache.}"], ["{en:My stomach hurts.}", "{en:I have a stomach ache.}"], ["{en:My tooth hurts.}", "{en:I have a toothache.}"], ["{en:My throat hurts.}", "{en:I have a sore throat.}"]], t: "{en:Ache} betyr «verk» og uttales omtrent som «eik». Er det to ting som gjør vondt, sier du {en:My feet hurt}, uten s." },
      { feil: "{en:I have pain in the head.}", rett: "{en:I have a headache.} eller {en:My head hurts.} «Jeg har vondt i hodet» kan ikke oversettes ord for ord." },
      { regel: "Gi råd med {en:**should**} (bør) og {en:**shouldn't**} (bør ikke):\n\n{en:You **should** drink something warm. You **shouldn't** talk too much.}", navn: "Et godt råd" },
      { eks: "Mira sier: {en:My eyes hurt.} Gi henne et godt råd.", los: ["**Vis at du bryr deg:** {en:Oh no, I'm sorry to hear that.}", "**Tenk:** Hva hjelper mot slitne øyne? Å hvile dem.", "**Gi rådet:** {en:You should close your eyes for ten minutes.}"] },
      { visste: "Trenger noen hjelp med en gang i Storbritannia, ringer man **999**. Det nummeret gjelder både politi, brann og ambulanse. I Norge har vi tre: 110 for brann, 112 for politi og 113 for ambulanse.", navn: "Nødnummer" },
      { ...vits("Doctor, doctor! I feel like a pair of curtains!", "Well, pull yourself together!", "{en:Curtains} er gardiner, og dem kan du trekke for. {en:Pull yourself together} betyr egentlig «Ta deg sammen!»", { munn: "ler" }) },
      { snakk: "Én er lege, og én er pasient. Pasienten har den rareste sykdommen dere kan finne på: {en:My ears are green! My feet want to dance!} Legen spør {en:What's the matter?} og gir minst tre råd med {en:should} og {en:shouldn't}.", navn: "Hos legen" }
    ], oppg: [
      Par(1, "Trekk strek fra det engelske ordet til det norske.", "head;hode|stomach;mage|shoulder;skulder|throat;hals (inni)|elbow;albue|tooth;tann"),
      Ring(2, "Hvilket råd er best?", [["I have a toothache.", "You should see a dentist.", "You should eat some sweets."], ["I'm very tired.", "You should go to bed early.", "You should stay up all night."], ["My feet are cold.", "You should put on some socks.", "You should walk in the snow."]]),
      O(2, "Skriv det på en annen måte.", fyll(["My head hurts. = I have a ____________.", "I have a stomach ache. = My ____________ hurts.", "My tooth hurts. = I have a ____________."]), "a) {en:headache} b) {en:stomach} c) {en:toothache}"),
      O(3, "Riktig ({en:true}) eller galt ({en:false})? Rett setningene som er gale.\n\na) {en:Aunt Salma is a doctor for people.}\n\nb) {en:Leo should talk a lot today.}\n\nc) {en:Leo plays the troll in the show.}", "", "a) {en:False. She is a vet.} b) {en:False. He shouldn't talk too much.} c) {en:True.}", { linjer: 3 }),
      Skriv(4, "Skriv rådene til tre dyr som kommer til dyrlegen. Bruk {en:should} eller {en:shouldn't}.\n\na) {en:Giraffe: I have a sore throat. It's two metres long!}\n\nb) {en:Snail: I'm always late.}\n\nc) {en:Penguin: My feet are cold.}", 4, "a) {en:You should wear a very long scarf.} b) {en:You should start yesterday.} c) {en:You should stand on a friend's feet.}"),
      Skriv(5, "Leo får ikke snakke. Skriv fem lapper han kan holde opp til de andre i løpet av dagen. Minst to skal handle om kroppen, og minst én skal være en liten vits.", 5, "{en:1. My throat hurts, but I'm OK. 2. Can I have some more tea, please? 3. You should eat Tone's bananas for me. 4. I have a headache. Layla's drums! 5. Why can't I tell you a joke? Because it's stuck in my throat!}")
    ] },
    /* ---------- 3D ---------- */
    { navn: "Hva vil du bli?", ferd: ["e4-yrker"], antall: [0, 1, 0, 0, 1], inn: [
      "Onsdag ettermiddag. Leo drikker te, og de andre har lagt alle tingene fra den gule kofferten på kjøkkenbordet. Da kommer det en ny beskjed.",
      { f: melding("The hen in the photo is my assistant.\nHer name is Professor Peck.\nShe is very good at her job.\nThe Owner", "Videresendt av Mrs Pocket") },
      "«Assistent!» sier Omar. «Da har eieren en *jobb*. En jobb der man trenger en assistent med fjær.»",
      { f: prat([["una", "A farmer has hens."], ["mira", "A teacher has a notebook."], ["layla", "A postman has cards.", { munn: "ler" }], ["omar", "A clockmaker has clocks."]], { s: 28, bakke: "#c99a6b", himmel: "#f4e3c8" }), t: "Alle har rett. Og likevel er det ingen som har rett." },
      "Mange yrker slutter på {en:**-er**}. Det er den som *gjør* noe. Slik er det på norsk også: En som baker, er en bak*er*.",
      { tab: [["Det man gjør", "Den som gjør det", "På norsk"], ["{en:bake}", "{en:bak**er**}", "baker"], ["{en:teach}", "{en:teach**er**}", "lærer"], ["{en:paint}", "{en:paint**er**}", "maler"], ["{en:drive}", "{en:driv**er**}", "sjåfør"], ["{en:farm}", "{en:farm**er**}", "bonde"]] },
      { f: kort("vet;dyrlege;🐶|nurse;sykepleier;🩺|firefighter;brannkonstabel;🚒|police officer;politibetjent;🚓|pilot;flyger;✈️|scientist;forsker;🔬|builder;bygningsarbeider;🧱|hairdresser;frisør;💇", { kol: 4 }) },
      { feil: "{en:My aunt is vet.}", rett: "{en:My aunt is **a** vet.} På norsk sier vi «Tanta mi er dyrlege». På engelsk må du ha med {en:a} eller {en:an} foran yrket." },
      { regel: "Spør: {en:What do you want to be when you grow up?} (Hva vil du bli når du blir stor?)\n\nSvar: {en:I want to be **a** pilot, because I like flying.}", navn: "Drømmen din" },
      { les: "Under the city", av: "Layla har intervjuet pappaen sin", tekst: `**Layla:** {en:What's your job?}

**Dad:** {en:I'm a train driver on the London Underground.}

**Layla:** {en:Is it dark down there?}

**Dad:** {en:Yes, but I have good lights. And there are mice! They live between the rails, and they are very quick.}

**Layla:** {en:What do you do all day?}

**Dad:** {en:I stop, I open the doors, I say “Mind the gap”, I close the doors, and I drive on. I do it hundreds of times.}

**Layla:** {en:Isn't that boring?}

**Dad:** {en:No. People wave at me. Children always wave. I wave back. That's the best part of the job.}`, f: V.ordhjelp("the Underground;T-banen i London|rails;skinner|quick;rask|mind the gap;pass på åpningen mellom toget og perrongen|boring;kjedelig|wave;vinke") },
      { gjor: "Lag tre gåter om yrker. Den ene setningen skal være vanskelig, den neste lettere, og den siste veldig lett: {en:I wear a white hat. I work with hot things. I make your bread. Who am I?}\n\nLes én setning om gangen. Den som gjetter først, får lage neste gåte.", navn: "Who am I?" }
    ], oppg: [
      O(1, "Hva heter den som gjør det?", fyll(["A person who sings is a ____________.", "A person who paints is a ____________.", "A person who drives is a ____________.", "A person who dances is a ____________."]), "a) {en:singer} b) {en:painter} c) {en:driver} d) {en:dancer} (Slutter verbet på e, setter du bare til r.)"),
      Par(2, "Hvem trenger hva? Trekk strek.", "A hairdresser;scissors|A builder;bricks|A pilot;a plane|A farmer;a tractor|A teacher;a whiteboard", { h: "en" }),
      O(2, "Les intervjuet {en:Under the city}. Svar på engelsk.\n\na) {en:Where does Layla's dad work?}\n\nb) {en:Which animals live there?}\n\nc) {en:What is the best part of the job?}", "", "a) {en:He works on the London Underground.} b) {en:Mice.} c) {en:People wave at him, and he waves back.}", { linjer: 3 }),
      Lytt(3, "Gåter! Hvem snakker? Skriv yrket på engelsk eller norsk.", "a) {en:I work outside. I get up early. I have cows, and they get up early too.} … b) {en:I wear a big helmet. I drive a red car, and it's very loud. I'm not afraid of smoke.} … c) {en:My patients never say thank you. They say “woof”.}", fyll(["______________", "______________", "______________"]), "a) {en:a farmer} b) {en:a firefighter} c) {en:a vet}"),
      O(3, "Sett inn {en:a} der det mangler. To av setningene er riktige.\n\na) {en:My mum is nurse.}\n\nb) {en:He wants to be a pilot.}\n\nc) {en:Are you teacher?}\n\nd) {en:They are builders.}", "", "a) {en:My mum is **a** nurse.} b) Riktig. c) {en:Are you **a** teacher?} d) Riktig. Når det er flere, trenger vi ikke {en:a}.", { linjer: 2 }),
      Skriv(4, "Hva vil du bli, eller hva vil du *ikke* bli? Skriv tre setninger med {en:because}. Det er helt greit å ombestemme seg i morgen.", 4, "{en:I want to be a scientist, because I like asking questions. I don't want to be a dentist, because I'm afraid of teeth. I think a vet has a good job, because animals never complain.}"),
      Skriv(5, "Finn opp et yrke som ikke finnes. Hva heter det på engelsk, hva gjør man, og hva trenger man? Husk at mange yrker slutter på {en:-er}.", 6, "{en:I am a sock finder. When you lose one sock, you phone me. I look under beds and behind sofas. I need a torch, a long stick and a dog. I find a hundred socks every day.}")
    ] },
    /* ---------- 3E ---------- */
    { navn: "Rever, fjell og hav", ferd: ["e4-natur"], antall: [0, 0, 1, 0, 1], inn: [
      { f: foto((b, h) => bg(b, h, "#cfeaf7", "#7d9a5a", h - 60) + P(`M-10 ${h - 50}L120 190L200 240L330 50L460 210L540 170L660 ${h - 50}Z`, "#8c8f9a") + P("M296 100L330 50L364 92L346 88L330 104L314 90Z", HV, 2) + G(120, 60, .8, sky()) + G(110, h - 26, 1, sau()) + G(520, h - 14, 1, sau()) + G(b * .5, h + 6, 1.6, gerald({ munn: "ler", v: [-62, -112], h: [62, -112] })), "Gerald is higher than\na sheep. Snowdon, Wales.", { h: 380, maks: 430 }) },
      "Dette bildet kom onsdag kveld. Una ser på det lenge. «Der er det fjell», sier hun. «Her er det bare hus.»\n\nMen Layla rister på hodet og slukker lyset på kjøkkenet. «Vent», hvisker hun, og peker ut i hagen.",
      { les: "The fox in the garden", av: "En faktatekst om dyrene i London", tekst: `{en:There are thousands of foxes in London. They live in parks, in gardens and under sheds. City foxes sleep in the day and look for food at night. They eat mice, worms, berries and old pizza.}

{en:A fox is smaller than most people think. It is a bit bigger than a cat, but it isn't as big as a sheepdog. It can hear a mouse under the snow.}

{en:Some people don't like the foxes, because they open the rubbish bags. Other people love them and stand at the window every evening. What do you think?}`, f: fig(1000, 250, klipp('<rect width="1000" height="250" rx="18"/>', '<rect width="1000" height="250" fill="#2b3560"/>' + V.stjerner(1000, 90, 22, 3) + C(860, 60, 30, "#fff3c4", 0) + '<rect y="196" width="1000" height="54" fill="#3f6b4a"/>' + R(60, 90, 190, 116, "#8a5a2c", 3) + P("M46 94L155 46L264 94Z", "#5b3b24") + R(130, 130, 50, 76, "#5b3b24", 2) + G(500, 220, 1.35, rev4()) + EM(690, 224, "🗑️", 70) + EM(770, 226, "🍕", 36) + G(930, 210, .9, tre("#3f7a4c"))), "En rev i en hage om natta, ved et skur og en søppelbøtte", 900) + V.ordhjelp("thousands of;tusenvis av|shed;skur, bod|mice;mus (flere)|worm;mark, orm|berry;bær|most people;de fleste|not as big as;ikke så stor som|rubbish;søppel") },
      { f: kort("forest;skog;🌲|mountain;fjell;⛰️|river;elv;🏞️|lake;innsjø;🦆|hedgehog;pinnsvin;🦔|squirrel;ekorn;🐿️|badger;grevling;🦡|butterfly;sommerfugl;🦋", { kol: 4 }) },
      "Noen dyrenavn er satt sammen av to ord. {en:Hedgehog} er {en:hedge} (hekk) og {en:hog} (gris). Et pinnsvin er altså en hekkegris!\n\n### Større enn, størst\n\nReven er *større enn* katten. Når du sammenligner **to**, får ordet {en:-er}, og så kommer {en:than}. Er det **flere enn to**, får vinneren {en:the} foran og {en:-est} bak.",
      { tab: [["", "Mer enn en annen", "Mest av alle"], ["{en:small}", "{en:small**er** than}", "{en:the small**est**}"], ["{en:big}", "{en:bigg**er** than}", "{en:the bigg**est**}"], ["{en:happy}", "{en:happi**er** than}", "{en:the happi**est**}"], ["{en:good}", "{en:better than}", "{en:the best}"], ["{en:bad}", "{en:worse than}", "{en:the worst}"]], t: "{en:Big} får to g-er, fordi vokalen er kort. I {en:happy} blir y til i. {en:Good} og {en:bad} gjør som de vil, akkurat som *god, bedre, best*." },
      { f: fjell([["Snowdon", 1085, "Wales", "#8fa07a"], ["Ben Nevis", 1345, "Scotland", "#8c8f9a"], ["Galdhøpiggen", 2469, "Norway", "#7d8aa8"]]), t: "{en:Ben Nevis is higher than Snowdon. Galdhøpiggen is the highest.} Snowdon heter {en:Yr Wyddfa} på walisisk." },
      { feil: "{en:A bear is more big then a fox.}", rett: "{en:A bear is bigger **than** a fox.} Korte ord får {en:-er}, ikke {en:more} foran. Og det heter {en:than} med a. {en:Then} betyr «så»." },
      { visste: "Vandrefalken ({en:the peregrine falcon}) er verdens raskeste dyr. Når den stuper ned mot byttet, kan den komme over 300 kilometer i timen. Den er raskere enn alle togene i denne boka! Vandrefalker hekker både i Norge og høyt oppe på bygninger i London.", navn: "Raskere enn toget" },
      { f: saken(3, "Wednesday 7 October", "London", ["The hen is the owner's assistant.", "Her name is Professor Peck.", "The owner is in the mountains in Wales.", "Leo has a sore throat."], [["Mira", "A scientist! Scientists are often called Professor."], ["Omar", "But the *hen* is the professor. Who has a professor for an assistant?"], ["Layla", "Somebody very important. Or somebody very silly."], ["Una", "Somebody who climbs mountains with my troll."]], "Hvilken jobb tror du eieren har nå?") }
    ], oppg: [
      Par(1, "Trekk strek.", "forest;skog|river;elv|mountain;fjell|hedgehog;pinnsvin|squirrel;ekorn|sea;hav"),
      O(1, "Skriv formen med {en:-er}.", fyll(["small → ____________", "fast → ____________", "big → ____________", "funny → ____________"]), "a) {en:smaller} b) {en:faster} c) {en:bigger} d) {en:funnier}"),
      O(2, "Se på de tre fjellene. Skriv det som mangler.", fyll(["Ben Nevis is ____________ than Snowdon.", "Snowdon is ____________ than Galdhøpiggen.", "Galdhøpiggen is the ____________."]), "a) {en:higher} b) {en:lower} (eller {en:smaller}) c) {en:highest}"),
      O(3, "Les om revene. Svar med hele setninger.\n\na) {en:When do city foxes sleep?}\n\nb) {en:Is a fox bigger than a sheepdog?}\n\nc) {en:Why don't some people like foxes?}", "", "a) {en:They sleep in the day.} b) {en:No, it isn't. It is smaller.} c) {en:Because they open the rubbish bags.}", { linjer: 4 }),
      Skriv(3, "Sammenlign tre dyr du velger selv. Skriv tre setninger med {en:than} og én med {en:the …est}.", 4, "{en:A cat is smaller than a horse. A horse is faster than a snail. A snail is quieter than a cat. The horse is the strongest.}"),
      Skriv(4, "Hva synes du om revene i byen? Skriv hva du mener, og gi to grunner. Begynn med {en:I think}. Ta også med hva en som er uenig, kan si: {en:Some people think …}", 5, "{en:I think the foxes are great, because they are beautiful and because they eat mice. Some people think they make a mess. But we can close the bags better!}"),
      Skriv(5, "Skriv en faktatekst på engelsk om et vilt dyr i Norge. Fortell hvor det bor, hva det spiser, hvor stort det er sammenlignet med et annet dyr, og én ting som er overraskende. Sjekk fakta i en bok eller på en side du stoler på.", 7, "{en:The wolverine lives in the mountains in Norway. It is bigger than a fox, but much smaller than a bear. It eats reindeer, birds and berries. It has very big feet, so it can walk on deep snow. It is one of the strongest animals for its size.}")
    ] }
    ],
    sam: ["{en:There is} er for én ting, og {en:there are} er for flere. Ikke {en:it is} når noe *finnes*.", "{en:Roof} er taket ute, og {en:ceiling} er taket inne.", "{en:I like swimming.} Etter {en:like} og {en:love} kan verbet få {en:-ing}.", "{en:Always, often, sometimes} og {en:never} står foran verbet: {en:I often read.}", "{en:My head hurts} eller {en:I have a headache}. Gi råd med {en:You should …}", "Husk {en:a} foran yrker: {en:She is a vet.}", "Sammenlign med {en:-er than} og {en:the -est}: {en:big, bigger, the biggest}."] }
  ]);
}];
