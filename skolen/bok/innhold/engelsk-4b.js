/* Engelsk 4, kapittel 2: Under the whale (London, mandag og tirsdag). Bommen: Wales høres ut som whales. */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, FF, sky, sol, tre, gran, hvem, gerald, geraldhode, koffert, hvalbein, klippe, vogn, lok, spor, bigben, dekker, rekkehus, foto, scene, si, nr, serie, rute, prat, boks, lin, kort, samtale, lang, epost, melding, notat, plakat, skilt, ep, saken, rutenett, fyll, setninger, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, ringer, vits, sau } = V;
  // Inne i toget: vinduet, bordet og de fire vennene
  const kupe = () => scene(1000, 420, '<rect width="1000" height="420" fill="#e6eaf2"/>' + [40, 540].map(x => klipp(`<rect x="${x}" y="40" width="420" height="200" rx="20"/>`, `<rect x="${x}" y="40" width="420" height="200" fill="#cfeaf7"/>` + P(`M${x - 10} 190Q${x + 120} 120 ${x + 240} 180Q${x + 340} 140 ${x + 440} 176V250H${x - 10}Z`, "#8fb06a", 0) + G(x + 90, 210, .5, tre()) + G(x + 320, 206, .5, gran()) + G(x + 210, 226, .7, sau()) + G(x + 260, 80, .8, sky())) + R(x, 40, 420, 200, "none", 20, 5)).join("")
    + [90, 300, 700, 910].map(x => R(x - 74, 190, 148, 200, "#3f6fa8", 26, 3)).join("") + G(90, 392, 1.25, hvem("leo", { munn: "ler" })) + G(300, 392, 1.25, hvem("una", { munn: "o" })) + G(700, 392, 1.25, hvem("mira", { munn: "ler", v: [-46, -118] })) + G(904, 398, 1.18, hvem("omar", { munn: "smil" })) + R(390, 300, 226, 16, "#d8dde6", 6) + P("M503 316V420", "none", 10) + G(455, 300, .62, V.notatbok()) + EM(560, 300, "🥪", 40) + '<rect y="396" width="1000" height="24" fill="#8d8792"/>', "Leo, Una, Mira og Omar sitter ved et bord på toget. Den svarte notatboka ligger på bordet.");
  const sal = () => scene(1000, 500, '<rect width="1000" height="500" fill="#d9c7a6"/>' + [0, 1, 2, 3, 4].map(i => P(`M${20 + i * 200} 400V200Q${100 + i * 200} 90 ${180 + i * 200} 200V400Z`, "#b9a27c", 2.4) + P(`M${44 + i * 200} 400V214Q${100 + i * 200} 130 ${156 + i * 200} 214V400Z`, "#8fa7b8", 2)).join("") + '<rect y="400" width="1000" height="100" fill="#bca98a"/>' + P("M340 0V98M600 0V88", "none", 2) + G(500, 126, 1.08, hvalbein())
    + G(140, 482, 1.1, hvem("leo", { munn: "o", h: [40, -124] })) + G(250, 482, 1.1, hvem("mira", { munn: "smil" })) + G(360, 484, 1.06, hvem("omar", { munn: "o" })) + G(480, 482, 1.1, hvem("una", { munn: "trist" })) + G(570, 486, .82, koffert({ lapp: false })) + G(700, 484, .9, hvem("mamma", { munn: "ler", v: [-52, -178] })) + G(850, 484, .9, hvem("dame", { munn: "smil" })), "Barna og Tone står under skjelettet av en blåhval i et stort museum. En dame som jobber der, kommer bort.");
  // Fire lydhus med ord i vinduene
  const lydhus = l => fig(1000, 400, '<rect width="1000" height="400" rx="22" fill="#dff0f8"/><rect y="372" width="1000" height="28" fill="#8fb06a"/>' + l.map(([navn, f, ord], i) => { const x = 14 + i * 247; return P(`M${x - 6} 122L${x + 116} 18L${x + 238} 122Z`, "#5b5166") + R(x, 120, 232, 254, f, 3) + R(x + 50, 70, 132, 44, HV, 8, 2.4) + TX(x + 116, 103, navn, { s: 32, f: FF }) + ord.map((w, j) => R(x + 10 + (j % 2) * 109, 134 + Math.floor(j / 2) * 58, 103, 48, "#fffdf2", 6, 2.2) + TX(x + 61.5 + (j % 2) * 109, 167 + Math.floor(j / 2) * 58, w, { s: w.length > 6 ? 24 : 28 })).join("") + R(x + 98, 316, 38, 58, "#8a5a2c", 3) + C(x + 128, 346, 3, GU, 0); }).join(""), l.map(q => q[0] + ": " + q[2].join(", ")).join(". "), 1000);
  const fem = () => fig(1000, 190, [["SE", "👀"], ["SI", "🗣️"], ["DEKK", "✋"], ["SKRIV", "✏️"], ["SJEKK", "✔️"]].map(([t, e], i) => R(8 + i * 200, 10, 164, 168, ["#fdf1d3", "#e6f3fb", "#fbe3e8", "#e5f5e6", "#ece8f8"][i], 20) + EM(90 + i * 200, 100, e, 66) + TX(90 + i * 200, 156, t, { s: 32 }) + (i < 4 ? P(`M${176 + i * 200} 94h20`, "none", 6) : "")).join(""), "Se på ordet, si det, dekk det til, skriv det og sjekk", 900);

  return fet([
  { navn: "Under the whale",
    f: scene(1000, 440, '<rect width="1000" height="440" fill="#f9d9b8"/>' + G(880, 90, 1, sol()) + '<rect y="380" width="1000" height="60" fill="#8d8792"/>' + G(30, 384, .9, rekkehus(3)) + G(380, 384, 1.02, bigben()) + G(620, 420, 1.1, dekker(`<g>${G(-54, -130, .3, gerald({ munn: "ler" }))}</g>`)) + G(850, 424, 1.1, hvem("leo", { munn: "ler", h: [48, -120] })) + G(945, 424, 1.1, hvem("una", { munn: "o" })), "London med et klokketårn og en rød dobbeltdekker. Leo og Una vinker."),
    laer: ["Lese og skrive ord med stum e: {en:cap} og {en:cape}", "Kjenne igjen lyder som kan staves på flere måter", "Bruke riktig ord når to ord høres helt like ut", "Stave vanlige ord som {en:because}, {en:friend} og {en:said}"],
    inn: [
      "Engelsk staving er litt som en trylleforestilling. Bokstaver er der uten at du hører dem. Ord som ser helt ulike ut, høres like ut. Og setter du én bokstav bakerst i ei lue, får du en kappe.\n\nI dette kapitlet reiser vennene til London. Der får de lære at staving kan være skikkelig viktig. Én bokstav du ikke hører, sender dem til feil land."
    ],
    del: [
    /* ---------- 2A ---------- */
    { navn: "Den stumme e-en", ferd: ["e4-stum-e"], antall: [0, 1, 0, 1, 0], inn: [
      ep("The black notebook", "On the train to London, Monday 5 October", `The train is very fast. There are green hills outside the window, and there are more sheep than people.

There is a new message from Mrs Pocket. *The owner says you can read the black notebook. It's full of fun things. But please don't open the little box. That's a secret!*

“Yes!” says Leo.

Una takes the notebook out of the yellow suitcase and opens it. Everybody leans over the table.

There are jokes in the notebook. There are stories, and there is a drawing of a hen. On the first page there is only one line, in big letters: *Put an E at the end, and see what happens!*

“An E?” says Omar.
“Look,” says Mira. “A cap is a cap. But put an E at the end …”
“… and it's a cape!” says Una.
“It's magic,” says Leo.
“No, it's spelling,” says Mira. “I know who the owner is. It's an English teacher! Nobody else loves the letter E so much.”
“A teacher with a hen in a hat?” asks Omar.
“You don't know my teacher,” says Mira.`, "hill;ås, bakke|sheep;sauer|secret;hemmelighet|leans over;lener seg over|joke;vits|page;side|letter;bokstav (og brev)|cap;caps, skyggelue|cape;kappe|spelling;staving"),
      { f: kupe() },
      "Prøv selv. Si {en:cap}. Si så {en:cape}. Du hører ikke e-en, men den gjør noe med a-en. Bokstaven **a** får lyden den har i alfabetet: «ei».",
      { tab: [["Uten e", "", "Med stum e", "", "Vokalen sier"], ["{en:cap}", "🧢 skyggelue", "{en:cape}", "🦸 kappe", "a: «ei»"], ["{en:kit}", "🧰 utstyr", "{en:kite}", "🪁 drake", "i: «ai»"], ["{en:hop}", "🐇 hoppe", "{en:hope}", "🤞 håpe", "o: «ou»"], ["{en:cub}", "🐻 dyreunge", "{en:cube}", "🧊 terning", "u: «ju»"]] },
      { regel: "En stum e bakerst får vokalen foran til å **si navnet sitt**. Du hører ikke e-en, men du må skrive den.", navn: "Den stumme e-en" },
      { feil: "{en:I lik my bik. It is nin years old.}", rett: "{en:I like my bike. It is nine years old.} Uten e ville {en:lik} fått kort i-lyd, som i {en:big}. Hører du at vokalen sier navnet sitt? Da skal det nesten alltid stå en e til slutt." },
      { les: "Magic E", av: "Fra den svarte notatboka", dikt: true, f: fig(260, 300, G(130, 150, 1, C(0, 0, 108, "#2b2f66") + TX(0, 52, "e", { s: 190, f: GU }) + [[-90, -80], [96, -64], [84, 84], [-84, 90]].map(([x, y]) => P(`M${x} ${y - 20}L${x + 6} ${y - 6}L${x + 20} ${y}L${x + 6} ${y + 6}L${x} ${y + 20}L${x - 6} ${y + 6}L${x - 20} ${y}L${x - 6} ${y - 6}Z`, GU, 2)).join("")), "En stor, gul e", 170), tekst: `{en:I had a cap. I gave it an E.}
{en:Now it's a cape, and it flies with me.}

{en:I had a kit. I gave it an E.}
{en:Now it's a kite at the top of a tree.}

{en:I had a tub. I gave it an E.}
{en:Now it's a tube that runs under the sea.}

{en:I had a plan. I gave it an E.}
{en:Now it's a plane. Are you coming with me?}` },
      "{en:A tub} er en balje, og {en:a tube} er et rør. I London heter T-banen {en:the Tube}, fordi togene kjører i lange rør under byen.",
      "### Noen gjør som de vil\n\nNoen få vanlige ord har en e bakerst, men følger ikke regelen: {en:have}, {en:give}, {en:come}, {en:some}, {en:love} og {en:done}. Dem må du bare huske. Heldigvis bruker du dem så ofte at de fort sitter.",
      "### To like konsonanter passer på\n\nEn stum e gjør vokalen lang. To like konsonanter gjør det motsatte. De holder vokalen kort, akkurat som på norsk.",
      { tab: [["Vokalen sier navnet sitt", "Kort vokal"], ["{en:hoping} (håper)", "{en:hopping} (hopper)"], ["{en:diner} (liten restaurant)", "{en:dinner} (middag)"], ["{en:tiny} (bitte liten)", "{en:tinny} (som høres ut som blikk)"]] },
      { les: "Betty Botta", av: "Carolyn Wells, 1899. Klarer du å lese det uten å snuble?", dikt: true, tekst: `{en:Betty Botta bought some butter;}
{en:“But,” said she, “this butter's bitter!}
{en:If I put it in my batter}
{en:It will make my batter bitter.}
{en:But a bit o' better butter}
{en:Will but make my batter better.”}` },
      "{en:Bitter} betyr bitter, og {en:batter} er røre til kake eller vafler. Bytter du ut én vokal, får du et helt nytt ord: {en:batter, better, bitter, butter}.",
      { gjor: "Klipp smale papirstrimler. Skriv {en:cap, kit, hop, cub, tub, plan, pin, not, hid} og {en:rob} på hver sin strimmel, og la det være plass til én bokstav til. Skriv en stor e på den tomme plassen, og brett den bakover.\n\nEn venn leser ordet. Så vipper du fram e-en, og vennen må lese det nye ordet før du har telt til tre.", navn: "Lag en e-maskin" }
    ], oppg: [
      Par(1, "Trekk strek fra ordet til det norske ordet.", "cape;kappe|kite;drake|hope;håpe|cube;terning|plane;fly|note;lapp"),
      O(1, "Sett en e bakerst, og skriv det nye ordet. Les begge ordene høyt.", fyll(["tub → ____________", "pin → ____________", "rob → ____________", "hid → ____________"]), "a) {en:tube} (rør) b) {en:pine} (furu) c) {en:robe} (kappe, slåbrok) d) {en:hide} (gjemme)"),
      Sorter(2, "Hører du vokalen si navnet sitt?", "Ja: cake;five;bone;tune | Nei: cat;fish;frog;sun"),
      O(3, "Her mangler det fem stumme e-er. Skriv setningene riktig.\n\n{en:I hav a new kit. Mak a wish and let it fly! I hop it stops in tim for lunch.}", "", "{en:I have a new kite. Make a wish and let it fly! I hope it stops in time for lunch.} Ordene er {en:have, kite, make, hope} og {en:time}.", { linjer: 3 }),
      Ring(3, "Hvilket ord passer?", [["The rabbits are ________ on the grass.", "hopping", "hoping"], ["We have ________ at six o'clock.", "dinner", "diner"], ["I'm ________ for snow at Christmas.", "hoping", "hopping"]]),
      O(4, "Tre av ordene følger regelen om stum e. Tre gjør som de vil. Hvilke? Forklar hvordan du hørte det.\n\n{en:come · cone · give · dive · love · stone}", "", "{en:Cone, dive} og {en:stone} følger regelen. {en:Come, give} og {en:love} gjør som de vil: Vokalen sier ikke navnet sitt.", { linjer: 3 }),
      Skriv(5, "Skriv to nye vers til {en:Magic E}. Begynn hvert vers med {en:I had a …. I gave it an E.} Det må rime på {en:E}. Ord du kan bruke: {en:cub/cube, pin/pine, man/mane, not/note, me, see, tree, key, tea}.", 5, "{en:I had a pin. I gave it an E. Now it's a pine, and a pine is a tree.}")
    ] },
    /* ---------- 2B ---------- */
    { navn: "Lydhusene", ferd: ["e4-lydhus"], antall: [0, 1, 1, 0, 0], inn: [
      "Hvor mange måter kan du skrive lyden «ei» på? På engelsk er det mange: {en:day}, {en:rain}, {en:cake}, {en:eight} og {en:they}. Alle har samme lyd, men ingen er stavet likt.\n\nTenk på lyden som et hus. Alle ordene med den lyden bor der, uansett hvordan de er kledd.",
      { f: lydhus([["day", "#f6d5a8", ["rain", "play", "cake", "eight", "they", "train"]], ["tree", "#bfe0c4", ["sea", "field", "key", "he", "green", "piece"]], ["night", "#c9cdf0", ["fly", "pie", "kite", "light", "eye", "high"]], ["boat", "#bfdff0", ["snow", "home", "toe", "road", "window", "no"]]]), t: "Fire lydhus. Les alle ordene i ett hus høyt. Hører du den samme lyden i hvert vindu?" },
      "Det ser helt vilt ut. Men husene har noen husregler:",
      { tab: [["Lyd", "Inni ordet", "Bakerst"], ["som i {en:day}", "**ai**: {en:rain, train, wait}", "**ay**: {en:play, say, today}"], ["som i {en:boat}", "**oa**: {en:road, coat, goat}", "**ow**: {en:snow, window, yellow}"], ["som i {en:night}", "**igh**: {en:light, right}", "**y**: {en:fly, my, why}"]] },
      { regel: "**ai** og **oa** står inni ordet. **ay** og **ow** står som regel bakerst.\n\nLurer du? Skriv ordet på to måter og se på dem. Øyet ditt husker ofte hvilken som er riktig.", navn: "Husregelen" },
      { feil: "{en:Good nait! It's rayning.}", rett: "{en:Good night! It's raining.} Du kan ikke skrive engelsk slik det høres ut på norsk. I {en:night} er **gh** helt stum, og lyden midt i {en:rain} skrives **ai**." },
      "### Et tog av lyder\n\nDette diktet er over hundre år gammelt. Det er skrevet av {en:Robert Louis Stevenson}, og han kom fra Edinburgh. Les det høyt i et jevnt tempo, akkurat som hjulene på et tog. Du trenger ikke å skjønne alle ordene.",
      { les: "From a Railway Carriage", av: "Robert Louis Stevenson, 1885. Første vers", dikt: true, tekst: `{en:Faster than fairies, faster than witches,}
{en:Bridges and houses, hedges and ditches;}
{en:And charging along like troops in a battle}
{en:All through the meadows the horses and cattle:}
{en:All of the sights of the hill and the plain}
{en:Fly as thick as driving rain;}
{en:And ever again, in the wink of an eye,}
{en:Painted stations whistle by.}`, f: fig(1000, 190, klipp('<rect width="1000" height="190" rx="18"/>', bg(1000, 190, "#cfeaf7", "#a9c98a", 120) + G(120, 126, .5, tre()) + G(300, 126, .5, gran()) + spor(1000, 160) + G(180, 164, .92, vogn(330)) + G(505, 164, .92, vogn(330)) + G(810, 164, .92, lok())), "Et tog kjører forbi trær og åser", 900) },
      "{en:A railway carriage} er en togvogn. Fra vinduet ser han {en:fairies} (feer) og {en:witches} (hekser), {en:hedges} (hekker) og {en:ditches} (grøfter), {en:meadows} (enger) og {en:cattle} (kyr). Alt suser forbi {en:in the wink of an eye}, altså på et øyeblikk.",
      { tenk: "{en:Plain} rimer på {en:rain}. Hvilket ord rimer {en:eye} på i diktet? Er de stavet likt?", svar: "{en:Eye} rimer på {en:by}. De er ikke stavet likt i det hele tatt, men de bor i samme lydhus." },
      "### Når to bokstaver blir én lyd\n\nFra før kan du {en:sh}, {en:ch} og {en:th}. De er også lyder med to bokstaver. Varm opp munnen med denne tungekrøllen:",
      { f: melding("Three thin thieves think about cheese\non a ship to Shanghai."), t: "{en:Thieves} er tyver. Si setningen tre ganger, fortere og fortere." },
      { gjor: "Tegn et stort hus med seks vinduer på et ark. Velg én lyd, for eksempel den i {en:moon}. Gå på jakt i denne boka og finn ord med samme lyd: {en:blue, two, shoe, new …} Heng huset på veggen, og fyll på når du finner flere.", navn: "Bygg ditt eget lydhus" }
    ], oppg: [
      Sorter(1, "Hvilket hus bor ordene i? Les dem høyt.", "tree: sea;green;key | night: fly;light;pie | boat: snow;coat;home", { k: "en" }),
      O(1, "Skriv {en:ai} eller {en:ay}.", fyll(["pl____", "r____n", "tod____", "w____t"]), "a) {en:play} b) {en:rain} c) {en:today} d) {en:wait}"),
      O(2, "Skriv {en:oa} eller {en:ow}.", fyll(["sn____", "g____t", "yell____", "r____d"]), "a) {en:snow} b) {en:goat} c) {en:yellow} d) {en:road}"),
      Ring(2, "Hvilket ord rimer?", [["rain", "train", "ran", "rice"], ["snow", "go", "now", "new"], ["night", "kite", "eight", "nice"]]),
      Lytt(3, "Sett ring rundt ordet du hører.", "{en:One: boat. Two: light. Three: sea. Four: tail. Five: bean.}", ringer([["boat", "but", "bat"], ["light", "late", "lit"], ["sea", "say", "sigh"], ["tail", "tell", "tall"], ["bean", "bin", "bone"]], 3), "1 {en:boat} · 2 {en:light} · 3 {en:sea} · 4 {en:tail} · 5 {en:bean}"),
      O(4, "Rett de fem stavefeilene. Alle handler om lydhusene.\n\n{en:Todai we took the trane to London. It was a grate trip. I saw a gote on the rowd.}", "", "{en:Today we took the train to London. It was a great trip. I saw a goat on the road.}", { linjer: 3 }),
      Skriv(5, "Skriv et dikt på fire linjer om det du ser fra vinduet på et tog, en bil eller en buss. Linje 1 og 2 skal rime, og linje 3 og 4 skal rime. Bruk minst to ord som rimer, men som er stavet ulikt, slik som {en:eye} og {en:by}.", 4, "{en:Faster than horses, faster than sheep, / The hills are so high, and the lake is so deep. / A cow in a field looks up with one eye, / And we wave from the window. Goodbye, cow, goodbye!}")
    ] },
    /* ---------- 2C ---------- */
    { navn: "Lumske ord", ferd: ["e4-lumske"], antall: [0, 1, 0, 0, 1], inn: [
      ep("Under the whale", "London, Tuesday 6 October", `The message comes when the train is in a tunnel. It is Mrs Pocket's voice, but there is a lot of noise.

“Hello, dears! … *krrrsh* … the owner … *krrrsh* … Tomorrow we're going to … *krrrsh* … Wales … by the big … *krrrsh* … ten o'clock … See you there!”

“What does she say?” asks Una.
“Whales!” says Tone. “Tomorrow, ten o'clock, by the big whales!”
“There's a big whale in London,” says Omar. “It's in the museum.”

So on Tuesday they stand under a blue whale. It is only bones, but it is as long as two buses. They wait with the yellow suitcase. Ten o'clock. Eleven o'clock. Twelve o'clock.

“There's only one whale here,” says Omar slowly. “The message says *whales*. With an S.”

A woman with a badge walks over to them. “Can I help you?”
“We wait on a yellow suitcase!” says Tone.

Omar plays the message for her. She listens. She listens again. Then she starts to laugh, but in a kind way.

“Oh dear,” she says. “It's not *whales*. It's *Wales*! It isn't an animal. It's a country!”

Everybody looks up at the whale. The whale says nothing.

“Whales,” says Leo. “Wales. Whales. Wales. They sound the same!”
“They do,” says the woman. “But you can't write them the same.”

Then there is a *ping*. It is a new photo.`, "voice;stemme|noise;bråk|whale;hval|bones;bein, knokler|as long as;så lang som|badge;navneskilt|kind;snill|country;land|nothing;ingenting"),
      { f: sal(), t: "Hvalen er ekte. Den heter {en:Hope} og henger i {en:the Natural History Museum}." },
      { side: true, f: foto((b, h) => bg(b, h, "#cfeaf7", "#8fb06a", h - 90) + P(`M-10 ${h - 80}L130 120L230 210L340 60L520 ${h - 100}L660 ${h - 60}Z`, "#9aa7b0") + G(130, 80, .8, sky()) + G(180, h - 40, 1, sau()) + G(80, h - 20, .9, sau()) + `<g transform="translate(330 ${h - 150})">${P("M-70 60V150M70 60V150", "none", 8)}${R(-120, -30, 240, 96, "#fffdf6", 8)}${TX(0, 6, "Croeso i Gymru", { s: 27, f: RO })}${TX(0, 44, "Welcome to Wales", { s: 25 })}</g>` + G(b * .82, h + 2, 1.35, gerald({ munn: "trist" })), "We waited all day in Wales.\nWhere were you?", { h: 380 }) },
      { visste: "Hope er skjelettet av en blåhval ({en:a blue whale}). Den strandet i Irland i 1891, er 25 meter lang og har 221 bein. Blåhvalen er det største dyret som noen gang har levd, større enn alle dinosaurene vi kjenner. Museet er gratis å besøke.", navn: "Hvalen i taket" },
      "### Tvillinger\n\nOrd som høres like ut, men som staves ulikt, kan vi kalle **tvillinger**. Når du *hører* dem, må du tenke på hva setningen handler om. Når du *skriver* dem, må du vite hvilken tvilling du vil ha.",
      { tab: [["Tvillingene", "Betyr"], ["{en:whales / Wales}", "hvaler / landet Wales"], ["{en:see / sea}", "se / sjø"], ["{en:right / write}", "riktig, høyre / skrive"], ["{en:hear / here}", "høre / her"], ["{en:son / sun}", "sønn / sol"], ["{en:one / won}", "en / vant"], ["{en:eight / ate}", "åtte / spiste"], ["{en:which / witch}", "hvilken / heks"]] },
      { eks: "{en:I can (hear / here) the train.} Hvilken tvilling passer?", los: ["Hva betyr setningen? «Jeg kan ___ toget.» Der må det stå *høre*.", "{en:Hear} betyr å høre. Husketrikset: Det står {en:ear} (øre) inni {en:h**ear**}!", "{en:I can hear the train.}"] },
      "Den verste gjengen har tre søsken. De forveksles av folk i England også, hver eneste dag:",
      { tab: [["Ordet", "Betyr", "Husketriks"], ["{en:there}", "der", "Du finner {en:here} (her) inni. Begge er *steder*."], ["{en:their}", "deres", "Noen *eier* noe: {en:their dog}"], ["{en:they're}", "de er", "Kort for {en:they are}"]] },
      { feil: "{en:There suitcase is over their.}", rett: "{en:Their suitcase is over there.} Kofferten *deres* står *der*. Bytt ut med norsk inni hodet, så ser du det med en gang." },
      "### Bokstaver som gjemmer seg\n\nNoen bokstaver står i ordet uten å si en lyd. De er stumme. Mange av dem var ikke stumme før i tida. For flere hundre år siden sa folk i England k-en i {en:knife}, akkurat som vi gjør i *kniv*.",
      { f: kort("knife;stum k;🔪|knee;stum k;🦵|write;stum w;✍️|wrong;stum w;❌|lamb;stum b;🐑|thumb;stum b;👍|castle;stum t;🏰|half;stum l;🌓", { kol: 4 }) },
      { ...vits("What letter is always wet?", "The C!", "Bokstaven {en:C} høres ut akkurat som {en:sea}, og sjøen er våt."), },
      { gjor: "Lag tvillingkort: Skriv {en:see, sea, son, sun, hear, here, one, won, eight, ate, right, write, whales, Wales} på hver sin lapp. Legg dem med teksten ned, og spill memory. For å ta et par må du lage én setning med hvert ord.", navn: "Tvilling-memory" }
    ], oppg: [
      Par(1, "Finn tvillingene som høres like ut.", "see;sea|hear;here|son;sun|eight;ate|right;write", { h: "en" }),
      O(1, "Finn den stumme bokstaven i hvert ord, og sett ring rundt den.\n\n{en:knee · lamb · write · castle · half · thumb}", "", "k i {en:knee}, b i {en:lamb}, w i {en:write}, t i {en:castle}, l i {en:half}, b i {en:thumb}. (I {en:write} og {en:castle} er e-en også stum.)"),
      Ring(2, "Velg riktig tvilling.", [["We can swim in the ________.", "sea", "see"], ["Our team ________ the match!", "won", "one"], ["Come over ________, please.", "here", "hear"], ["The ________ has a black hat and a cat.", "witch", "which"]]),
      O(3, "Skriv {en:there}, {en:their} eller {en:they're}.", fyll(["Look over ____________! A fox!", "Leo and Omar have lost ____________ tickets.", "____________ very tired after the trip."]), "a) {en:there} b) {en:their} c) {en:They're}"),
      Lytt(3, "Skriv ordet som mangler. Pass på: Alle ordene har en tvilling.", "{en:One. The sun is hot today.} … {en:Two. I ate three pancakes.} … {en:Three. We are going to Wales by train.} … {en:Four. Can you write your name here?} (Les hver setning to ganger.)", fyll(["The ________ is hot today.", "I ________ three pancakes.", "We are going to ________ by train.", "Can you ________ your name here?"]), "a) {en:sun} b) {en:ate} c) {en:Wales} d) {en:write}"),
      O(4, "Se på bildet av Gerald. Hva kunne barna ha tenkt på, så de ikke havnet under en hval? Finn to ledetråder i teksten.", "", "For eksempel: Det kom et ord foran, {en:going to}, og man drar vanligvis *til et sted*. Omar la også merke til at det var {en:whales} med s, men bare én hval i museet. Og de kunne ha spurt Mrs Pocket: {en:Can you say that again, please?}", { linjer: 3 }),
      Skriv(5, "Lag en misforståelse! Velg et tvillingpar, for eksempel {en:son/sun}, {en:one/won} eller {en:whales/Wales}. Skriv en kort samtale der den ene hører feil ord, og det blir helt tullete.", 5, "{en:A: My son is very hot today. B: Of course. It's 15 million degrees! A: No, no! My son. He's seven. B: Oh! Give him some water.}")
    ] },
    /* ---------- 2D ---------- */
    { navn: "Ord du bruker hele tida", ferd: ["e4-vanlige-ord"], antall: [1, 0, 1, 0, 0], inn: [
      "Noen engelske ord dukker opp overalt. Du kan nesten ikke skrive tre setninger uten dem. Dessverre er mange av dem ikke skrevet slik de høres ut. {en:Said} høres ut som «sed», og {en:people} har en o som ingen har sett noen nytte av på flere hundre år.\n\nDa er det bare én ting som hjelper: å lære dem utenat, men på en lur måte.",
      { f: fem(), t: "Fem steg. Er ordet feil når du sjekker, begynner du på nytt med det samme." },
      { f: kort("because;fordi|friend;venn|people;folk|said;sa|would;ville|could;kunne|which;hvilken|beautiful;vakker|believe;tro|question;spørsmål|answer;svar|again;igjen", { kol: 4 }) },
      { eks: "Lær deg å skrive {en:friend}.", los: ["**Se:** Det står {en:end} bakerst i {en:fri**end**}. Et vennskap skal vare til *slutten*.", "**Si:** Si det slik det *skrives*, helt feil: «fri-end». Det hjelper hånda å huske.", "**Dekk, skriv og sjekk:** Legg hånda over, skriv ordet, og se etter bokstav for bokstav."] },
      { tab: [["Ordet", "Et husketriks"], ["{en:because}", "{en:**B**ig **e**lephants **c**an **a**lways **u**nderstand **s**mall **e**lephants}"], ["{en:believe}", "Det gjemmer seg en {en:lie} (løgn) i {en:be**lie**ve}."], ["{en:said}", "Tenk på at **ai** har sneket seg inn: s-**ai**-d."], ["{en:would, could, should}", "Alle tre slutter likt: **ould**."], ["{en:people}", "Si «pe-ople» inni deg når du skriver."]], t: "Elefantsetningen betyr «Store elefanter kan alltid forstå små elefanter». Første bokstav i hvert ord blir {en:because}." },
      { feil: "{en:My frend sed it was beautyful, becaus he likes wales.}", rett: "{en:My friend said it was beautiful, because he likes whales.} Fem feil på én linje! Den siste er en gammel kjenning fra museet." },
      "### Britisk eller amerikansk?\n\nMange ord staves litt ulikt i Storbritannia og USA. Begge måtene er riktige. I denne boka bruker vi den britiske.",
      { tab: [["Britisk 🇬🇧", "Amerikansk 🇺🇸", "Norsk"], ["{en:colour}", "{en:color}", "farge"], ["{en:favourite}", "{en:favorite}", "yndlings-"], ["{en:centre}", "{en:center}", "sentrum"], ["{en:grey}", "{en:gray}", "grå"]] },
      { regel: "Velg én måte å stave på, og hold deg til den i hele teksten. Skriver du {en:colour}, skriver du også {en:favourite}.", navn: "Ikke bland" },
      "Leo skriver postkort til pappaen sin. Legg merke til hvor mange av ordene fra lista som er med.",
      { f: boks(`<div style="display:flex;gap:1.1em;flex-wrap:wrap"><div style="flex:3 1 15em">${["Dear Dad,", "London is beautiful, but there are a lot of people here! We stood under a whale because we wanted to go to Wales. It's a long story.", "I have a new friend. His name is Gerald, and he's a troll. That's a long story too.", "Which do you like best, buses or trains? Please write your answer on a cake.", "Love from Leo"].map(t => lin(en(t), "margin:.25em 0")).join("")}</div><div style="flex:1 1 7em;border-left:2px solid #1d1a2f;padding-left:1em;min-height:9em"><div style="border:2px solid #1d1a2f;width:3.4em;height:4em;margin:0 0 0 auto;background:#fbe3e8;text-align:center;font-size:.9em;line-height:4em">🚌</div><p style="margin:.8em 0 0;border-bottom:1.6px solid #8d8792;height:1em"></p><p style="margin:.3em 0 0;border-bottom:1.6px solid #8d8792;height:1em"></p></div></div>`), t: "Adressen er tom på bildet. Sånt viser vi ikke fram, det vet du nå." },
      { snakk: "Test hverandre på fem ord fra lista. Den ene sier ordet og bruker det i en setning: {en:Friend. Omar is my friend.} Den andre skriver. Bytt etterpå. Ordene som ble feil, går gjennom de fem stegene.", navn: "Diktat for to" },
      { f: saken(2, "Tuesday 6 October", "London", ["The owner was in Wales today.", "There are jokes and stories in the notebook.", "The little box is a secret.", "Wales is not an animal."], [["Mira", "It's an English teacher. Look at the magic E!"], ["Leo", "It's a clockmaker who is also a spy."], ["Omar", "We must ask better questions."], ["Una", "Gerald looks sad in the photo."]], "Hvorfor skal ingen åpne den lille boksen, tror du?") }
    ], oppg: [
      O(1, "Skriv bokstavene som mangler.", fyll(["fri____d", "bec____se", "pe____le", "s____d"]), "a) {en:friend} b) {en:because} c) {en:people} d) {en:said}"),
      Sorter(2, "Britisk eller amerikansk?", "Britisk: colour;centre;favourite;grey | Amerikansk: color;center;favorite;gray"),
      O(2, "Les postkortet fra Leo. Svar på engelsk.\n\na) {en:Why were they under a whale?}\n\nb) {en:Who is Leo's new friend?}\n\nc) {en:Where must Dad write his answer?}", "", "a) {en:Because they wanted to go to Wales.} b) {en:Gerald, the troll.} c) {en:On a cake.}", { linjer: 3 }),
      O(3, "Velg riktig ord: {en:which · again · believe · would · because}", fyll(["I'm tired ____________ I went to bed late.", "Can you say that ____________, please?", "____________ colour do you like best?", "I can't ____________ it! A hen in a hat!", "____________ you like some tea?"]), "a) {en:because} b) {en:again} c) {en:Which} d) {en:believe} e) {en:Would}"),
      Skriv(4, "Lag ditt eget husketriks for to av ordene: {en:question, answer, beautiful, people, again}. Det kan være en setning, en tegning eller et ord inni ordet.", 3, "{en:Answer}: Jeg tenker på at w-en er *stum*, for den kan ikke svaret. {en:Again}: Det er en {en:gain} inni, og jeg får mer hver gang jeg prøver igjen."),
      Skriv(5, "Skriv et postkort på engelsk til noen du kjenner. Bruk minst seks av ordene fra lista på kortene ovenfor. Gå gjennom teksten etterpå: Har du skrevet {en:I} med stor bokstav?", 6, "{en:Dear Grandma, I'm in the mountains with my friends. It's beautiful here, but I can't sleep, because Jonas said there is a bear. I don't believe him! I have one question: which boots are mine? Love from Ella}")
    ] }
    ],
    sam: ["En stum e bakerst får vokalen til å si navnet sitt: {en:cap} blir {en:cape}, {en:kit} blir {en:kite}.", "To like konsonanter holder vokalen kort: {en:hopping}, {en:dinner}.", "Samme lyd kan staves på mange måter. **ai** og **oa** står inni ordet, **ay** og **ow** står som regel bakerst.", "Tvillinger høres like ut, men betyr ulike ting: {en:whales / Wales}, {en:see / sea}, {en:hear / here}.", "{en:There} er et sted, {en:their} er noe noen eier, og {en:they're} er kort for {en:they are}.", "Lær vanlige ord med fem steg: se, si, dekk, skriv, sjekk.", "Britene skriver {en:colour}, og amerikanerne skriver {en:color}."] }
  ]);
}];
