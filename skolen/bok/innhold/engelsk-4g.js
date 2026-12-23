/* Engelsk 4, kapittel 7: The chef has it (lørdag 10. oktober, toget til Llandudno). Ordbok, ukjente ord, fortelling, fakta og lytting.
   Avsløres: eieren er tryllekunstner (7B), L.T. = Little Theatre = Theatr Fach (7D), the chef er kokken (7E). */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, BR, FF, sky, sol, geit, sau, tre, hvem, gerald, geraldhode, flosshatt, rev, sel, koffert, vogn, spor, klippe, pir, hoteller, scene, foto, si, nr, prat, boks, lin, kort, samtale, lang, epost, melding, notat, plakat, skilt, oppslag, ep, saken, rutenett, fyll, setninger, sjekk, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, vits } = V;
  const bukt = (b, h) => bg(b, h, "#cfeaf7", "#ecd9a8", h - 96) + G(b * .1, 60, .9, sky()) + G(b * .72, 54, .8, sky()) + G(220, h - 96, 1.05, klippe()) + G(520, h - 96, .92, hoteller(5)) + `<rect y="${h - 96}" width="${b}" height="34" fill="#7fb7d4"/>` + G(60, h - 58, .9, pir(400));
  // En side i ordboka
  const ordbokside = () => `<div style="border:2.4px solid #1d1a2f;border-radius:.5em;background:#fffdf6;color:#1d1a2f;padding:.5em 1.1em .8em;break-inside:avoid"><p style="display:flex;justify-content:space-between;border-bottom:2px solid #1d1a2f;margin:0 0 .4em;font-weight:800">${T(en("card"))}<span style="font-weight:400">${T("side 41")}</span>${T(en("castle"))}</p><div style="columns:2;column-gap:1.6em">${[["card", "s.", ["kort (til å spille med)", "kort (til bursdag)"]], ["carrot", "s.", ["gulrot"]], ["carry", "v.", ["bære"]], ["case", "s.", ["koffert, skrin", "sak (for politi eller detektiv)", "tilfelle · {en:in case it rains}: i tilfelle det regner"]], ["cash", "s.", ["kontanter"]], ["castle", "s.", ["slott, borg"]]].map(q => oppslag(...q)).join("")}</div></div>`;
  const ananse = () => scene(1000, 470, bg(1000, 470, "#fdebc8", "#a3bf6c", 400) + G(850, 90, 1.1, sol(40)) + P("M560 470C580 330 560 180 540 -10H640C626 160 640 330 668 470Z", "#8a5a2c") + [[470, 40, 90], [560, 10, 100], [680, 20, 110], [760, 60, 76], [400, 70, 60]].map(q => C(q[0], q[1], q[2], "#6fae4e")).join("") + P("M190 400V330H330V400Z", "#d9a066") + P("M170 334L260 262L350 334Z", "#b98350") + R(238, 352, 40, 48, "#6b4423", 2, 2.4)
    + [[-1, -30, -70, -20], [-1, -8, -84, 8], [-1, 14, -84, 42], [1, -30, 62, -66], [1, -8, 70, -30], [1, 14, 60, 34]].map(([, y, dx, dy]) => `<path d="M560 ${230 + y}q${dx * .5} ${-34 + dy * .4} ${dx} ${dy}" stroke="#1d1a2f" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("") + E(560, 236, 40, 46, "#4d3a5c") + C(560, 172, 32, "#6b5180") + C(549, 168, 7, HV, 2) + C(572, 168, 7, HV, 2) + C(550, 169, 3, S, 0) + C(573, 169, 3, S, 0) + P("M548 186Q560 180 572 186", "none", 3.4)
    + P("M478 212C452 226 446 284 480 300H524C556 284 552 226 526 212Z", "#c96f3a") + R(480, 200, 44, 14, "#a9562a", 4) + `<path d="M524 236L560 214M526 276L566 262" stroke="#f3e3c0" stroke-width="5"/>`
    + E(790, 420, 26, 30, "#7c6399") + C(790, 376, 24, "#8f77ab") + C(781, 373, 5.5, HV, 2) + C(799, 373, 5.5, HV, 2) + C(780, 371, 2.4, S, 0) + C(798, 371, 2.4, S, 0) + P("M782 387Q790 394 798 387", "none", 3) + [[-1, 0], [-1, 14], [1, 0], [1, 14]].map(([d, y]) => `<path d="M${790 + d * 22} ${412 + y}q${d * 24} -26 ${d * 38} ${20 - y * .3}" stroke="#1d1a2f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join(""), "Edderkoppen Ananse prøver å klatre opp i et høyt tre med ei stor leirkrukke på magen. Sønnen ser på fra bakken.");
  // To like trær der barnet tegner krukka selv
  const totre = () => fig(1000, 560, '<rect width="1000" height="560" rx="18" fill="#f7f4ea"/>' + [["1. The first try", 250], ["2. The second try", 750]].map(([t, x]) => R(x - 236, 14, 472, 532, HV, 14, 3) + P(`M${x + 60} 532C${x + 74} 370 ${x + 64} 180 ${x + 54} 70H${x + 116}C${x + 108} 180 ${x + 114} 370 ${x + 134} 532Z`, "#b98a5a", 2.6) + C(x + 84, 78, 40, "#a9cf8e", 2.6) + C(x + 40, 90, 32, "#a9cf8e", 2.6) + C(x + 130, 90, 32, "#a9cf8e", 2.6) + `<path d="M${x - 220} 532H${x + 220}" stroke="${S}" stroke-width="3"/>` + TX(x - 216, 56, t, { s: 28, a: "start", f: FF })).join(""), "To ruter med et tre i hver. Over den ene står The first try, over den andre The second try.", 900);
  const fire = () => fig(1000, 270, '<rect width="1000" height="270" rx="18" fill="#eef4ea"/>' + [[0, "trist", 1], [1, "ler", 1], [0, "ler", 0], [1, "trist", 0]].map(([h, m, b], i) => { const x = 130 + i * 247; return R(x - 108, 14, 216, 242, HV, 14, 3) + G(x, 160, 1.15, geraldhode({ munn: m })) + (h ? G(x, 126, 1.5, flosshatt()) : "") + (b ? C(x - 23, 144, 22, "none", 5) + C(x + 24, 144, 22, "none", 5) + `<path d="M${x - 2} 144h4" stroke="${S}" stroke-width="5"/>` : "") + nr(x - 84, 38, i + 1); }).join(""), "Fire troll. 1: briller, uten hatt, trist. 2: briller, hatt, glad. 3: uten briller, uten hatt, glad. 4: uten briller, hatt, trist.", 900);

  return fet([
  { navn: "The chef has it",
    f: scene(1000, 440, bukt(1000, 440) + G(560, 434, 1.05, hvem("leo", { munn: "lukket" })) + G(655, 434, 1.05, hvem("mira", { munn: "ler" })) + G(755, 436, 1, hvem("omar", { munn: "smil" })) + G(850, 434, 1.05, hvem("una", { munn: "ler", h: [48, -138] })) + G(940, 436, .8, koffert({ lapp: false })) + G(470, 434, .86, hvem("mamma", { munn: "ler" })), "Vennene på stranda i Llandudno, med hotellene, piren og en stor klippe bak"),
    laer: ["Finne fram i ordboka og velge riktig betydning", "Gjette hva ukjente ord betyr", "Lese en fortelling og forstå det som ikke står der", "Finne det du trenger i programmer, værmeldinger og faktatekster", "Lytte godt, også når det går fort"],
    inn: ["Lørdag 10. oktober. I kveld klokka halv åtte går teppet opp i Theatr Fach. Status klokka åtte om morgenen: De har ingen dukker, og trollet har mistet stemmen. Dessuten sitter de på et tog i feil ende av landet.\n\nMen de har en gul koffert full av spor. Og nå skal de lære å lese dem ordentlig."],
    del: [
    /* ---------- 7A ---------- */
    { navn: "Skatten i lomme nummer elleve", ferd: ["e4-ordbok"], antall: [1, 0, 0, 1, 0], inn: [
      ep("A gift for Omar", "York station, Saturday morning, 10 October", `Mrs Pocket comes to the station to say goodbye. She opens pocket number eleven. She never opens pocket number eleven.

“This is a gift for Omar,” she says.
“*Gift?*” says Tone and pulls Omar back. “No, no! No poison, please!”
“It isn't poison, Mum,” says Mira. “In English a gift is a present.”

It's a small, brown book: *English–Norwegian*. The pages are soft and yellow.

“A dictionary,” whispers Omar.
“What do you want to look up first?” asks Mrs Pocket.

Omar thinks. Then he finds a page between *carrot* and *castle*.

“*Case*,” he reads. “One: a box or a suitcase. Two: a job for a detective.” He looks at Una's yellow suitcase, and his eyes shine. “So this is a case about a case!”

“There's a number three,” says Mrs Pocket. She gives them a very old umbrella. “Take this, *in case* it rains.”

The guard blows his whistle. The train starts. Mrs Pocket waves with all her pockets.`, "say goodbye;ta farvel|poison;gift|present;gave|dictionary;ordbok|look up;slå opp|whisper;hviske|shine;skinne|blow a whistle;blåse i fløyte"),
      { f: ordbokside(), t: "Side 41 i ordboka til Omar. *s.* betyr substantiv, og *v.* betyr verb." },
      "En ordbok kan føles stor. Men den har et hemmelig system: **alfabetet**. Øverst på siden står det første og det siste ordet. {en:Case} må ligge mellom {en:card} og {en:castle}.",
      { eks: "Du skal finne {en:carrot}. Kommer det før eller etter {en:carry}?", los: ["De fire første bokstavene er like: **carr**ot og **carr**y.", "Se på den femte: **o** og **y**.", "O kommer før y i alfabetet, så {en:carrot} kommer først."] },
      { regel: "I ordboka står bare den **enkleste formen** av ordet:\n\n- {en:went} finner du under {en:go}\n- {en:teeth} finner du under {en:tooth}\n- {en:bigger} finner du under {en:big}\n- {en:running} finner du under {en:run}", navn: "Finn grunnformen" },
      { feil: "Å ta den første betydningen uansett: «{en:The detective has a new case} betyr at detektiven har en ny koffert.»", rett: "Prøv betydningene én etter én i *din* setning. En detektiv har en ny **sak**. Det er betydning nummer to." },
      "### Falske venner\n\nNoen engelske ord later som om de er norske. De kalles falske venner, og de er grunnen til at ordboka er lur å ha også når du *tror* du kan ordet.",
      { tab: [["Ordet", "Betyr", "Betyr ikke"], ["{en:gift}", "gave", "gift ({en:poison})"], ["{en:rare}", "sjelden", "rar ({en:strange})"], ["{en:eventually}", "til slutt", "eventuelt ({en:perhaps})"], ["{en:sky}", "himmel", "sky ({en:cloud})"], ["{en:map}", "kart", "mappe ({en:folder})"], ["{en:novel}", "roman", "novelle ({en:short story})"]] },
      { visste: "På nettet finnes det ordbøker der du kan høre hvordan ordet uttales. Det finnes også oversettere som gjør om hele setninger. De er nyttige, men de vet ikke alltid hva du *mener*. Skriver du bare «gift», kan de ikke vite om du snakker om noe farlig eller om et bryllup. Bruk en oversetter til å få hjelp, og en ordbok til å sjekke.", navn: "Papir eller nett?" },
      { gjor: "Finn ei engelsk ordbok, på papir eller på nettet. Alle får det samme ordet, for eksempel {en:bank, light, watch, match} eller {en:spring}. Hvem finner flest betydninger? Lag en setning til hver av dem.", navn: "Ordbokløpet" }
    ], oppg: [
      Rekke(1, "Sett ordene i alfabetisk rekkefølge. Skriv tallene 1 til 6.", ["bell", "coat", "lamp", "pocket", "train", "whistle"]),
      O(2, "Hvilket ord må du slå opp?", fyll(["children → ____________", "saw (så) → ____________", "biggest → ____________", "swimming → ____________", "mice → ____________"]), "a) {en:child} b) {en:see} c) {en:big} d) {en:swim} e) {en:mouse}"),
      O(3, "Bruk side 41 i ordboka. Hvilken betydning av {en:case} er det? Skriv 1, 2 eller 3.", fyll(["The police have a difficult case. ____", "My violin is in its case. ____", "Take a sandwich in case you get hungry. ____"]), "a) 2 b) 1 c) 3"),
      O(3, "Hvilke av disse ordene ville stått på side 41, mellom {en:card} og {en:castle}? Skriv dem.\n\n{en:car · cartoon · cat · carpet · cake · cast}", "", "{en:cartoon, carpet, cast}. ({en:Car} kommer før {en:card}, for det er kortere. {en:Cat} kommer etter {en:castle}, og {en:cake} kommer før.)", { linjer: 2 }),
      O(4, "Tone har stolt på falske venner. Hva sier hun egentlig, og hva mente hun?\n\na) {en:I saw a rare man at the station.}\n\nb) {en:I read a short novel about a hen.}\n\nc) {en:There is a big sky in front of the sun.}", "", "a) Hun sier at hun så en sjelden mann. Hun mente rar: {en:strange}. b) Hun sier at hun leste en kort roman. Hun mente novelle: {en:short story}. c) Hun sier at det er en stor himmel foran sola. Hun mente sky: {en:cloud}.", { linjer: 4 }),
      Skriv(5, "Lag din egen ordbokside med fire ord du synes er morsomme på engelsk. Skriv ordklasse, betydning og en eksempelsetning, og sett dem i alfabetisk rekkefølge. Minst ett av ordene må ha to betydninger.", 7, "{en:bark}, v.: bjeffe. {en:The dog barks at the moon.} · {en:bark}, s.: bark på et tre. {en:The bark is brown.} · {en:puddle}, s.: sølepytt. {en:I jump in the puddle.} · {en:wobble}, v.: vakle. {en:The jelly wobbles.} · {en:yawn}, v.: gjespe. {en:Don't yawn!}")
    ] },
    /* ---------- 7B ---------- */
    { navn: "Ordetektiven", ferd: ["e4-sammenheng"], antall: [1, 0, 1, 0, 0], inn: [
      "Toget suser forbi jorder og fabrikker. Omar blar i den svarte notatboka og stopper på side tjue. Siden er full av ord han aldri har sett. Han strekker seg etter ordboka.\n\n«Vent!» sier Mira. «Vi prøver uten først.»",
      { les: "The vanishing coin", av: "Side tjue i den svarte notatboka", tekst: `{en:Put a coin in your **palm**, the flat inside of your hand. Show it to the **audience**. Everybody must see it, also the people at the back!}

{en:Say something funny, so that they look at your face. Now **pretend** to put the coin in your other hand. But don't really do it! Let it fall down into your **sleeve**, between your arm and your jumper.}

{en:Close your empty hand. Blow on it. Open it slowly. Look! The coin has **vanished**! It isn't there!}

{en:Everybody **gasps**: “Oh!” They ask how you did it. Smile and say nothing.}` },
      { tenk: "Hva betyr de seks ordene med fet skrift? Skriv det du tror, før du leser videre.", svar: "{en:palm}: håndflate · {en:audience}: publikum · {en:pretend}: late som · {en:sleeve}: erme · {en:vanished}: forsvunnet · {en:gasp}: gispe", linjer: 3 },
      "Du klarte sikkert flere enn du trodde. Hjernen din er en detektiv. Den leter etter fire slags spor:",
      { tab: [["Spor", "Hva du ser etter", "Eksempel fra teksten"], ["Forklaringen", "Ordet blir forklart rett etterpå.", "{en:your palm, the flat inside of your hand}"], ["Naboene", "Ordene rundt gir bare én mulig mening.", "{en:vanished! It isn't there!}"], ["Delene", "Ordet er satt sammen av ord du kan.", "{en:any + body}, {en:tooth + ache}"], ["Slektningen", "Ordet ligner på norsk.", "{en:arm, hand, open, blow (blåse)}"]] },
      "### Små biter som snur alt\n\nNoen ord har en liten bit foran eller bak. Kan du biten, kan du hundrevis av nye ord.",
      { tab: [["Bit", "Betyr", "Eksempler"], ["{en:un-}", "ikke, u-", "{en:**un**kind, **un**friendly, **un**well}"], ["{en:-less}", "uten, -løs", "{en:home**less**, sleep**less**, end**less**}"], ["{en:-ful}", "full av", "{en:colour**ful**, help**ful**, wonder**ful**}"]], t: "Er sokken i kofferten {en:endless}? Den er i hvert fall lang!" },
      { feil: "{en:Trip} ligner på *tripp*, så {en:Don't trip!} betyr «Ikke dra på tur!»", rett: "{en:Don't trip!} betyr «Ikke snuble!» Et ord som ligner, er et godt *spor*, men ikke et bevis. Setningen bestemmer." },
      ep("The word that explains everything", "On the train to Wales, Saturday morning", `“Audience,” says Mira. “Those are the people who watch a show.”
“*Vanish* is when something goes away,” says Una. “Like my suitcase.”
“*Pretend* is when you do it, but you don't really do it,” says Omar. He stops. He looks at the coin on the page. He looks at the long sock, the hen in the hat and the cards.

“A coin in an ear,” he says slowly. “An assistant who hides things. A sock that never ends. Practises every day. Audience!”

Una jumps up from her seat.

“A magician!” she shouts. “The owner is a MAGICIAN!”

An old man wakes up. A baby starts to cry. There is a sign on the wall: *Quiet carriage*.

“Sorry,” whispers Una.

Leo takes his pen. *I said spy,* he writes. *Spies know tricks too.*`, "those are;det er|go away;bli borte|seat;sete|magician;tryllekunstner|cry;gråte|quiet carriage;stillevogn|spies;spioner"),
      { snakk: "Velg et vanlig engelsk ord, og bytt det ut med *blimby* i tre setninger: {en:I eat my soup with a blimby. The blimby is in the drawer. You need a knife, a fork and a blimby.} De andre skal finne ordet. Får de det på første setning, var den for lett!", navn: "Hva er en blimby?" }
    ], oppg: [
      O(1, "Del ordene i to. Hva betyr de?", fyll(["toothbrush = ________ + ________: ____________", "snowman = ________ + ________: ____________", "bookshelf = ________ + ________: ____________"]), "a) {en:tooth + brush}: tannbørste b) {en:snow + man}: snømann c) {en:book + shelf}: bokhylle"),
      O(2, "Skriv det motsatte med {en:un-}, og skriv hva det betyr på norsk.", fyll(["happy → ____________: ____________", "fair → ____________: ____________", "lucky → ____________: ____________"]), "a) {en:unhappy}: ulykkelig, trist b) {en:unfair}: urettferdig c) {en:unlucky}: uheldig"),
      Lytt(3, "Hør på tre små tekster. Hva betyr ordet i hver av dem?", "{en:One. The word is *thirsty*. It was a hot day, and we had no water. We were very thirsty.} … {en:Two. The word is *huge*. The dog was huge. It was bigger than the sofa, and it filled the whole kitchen.} … {en:Three. The word is *whisper*. Don't talk so loudly in here. The baby is asleep. Please whisper.}", fyll(["thirsty = ____________", "huge = ____________", "whisper = ____________"]), "{en:thirsty}: tørst · {en:huge}: kjempestor · {en:whisper}: hviske"),
      O(4, "Hva betyr ordene med fet skrift? Skriv også hvilket spor du brukte.\n\na) {en:The road was icy, and Tone **slipped** and fell.}\n\nb) {en:We had a **delicious** lunch. I ate three plates!}\n\nc) {en:The **lighthouse** shows the ships where the rocks are.}", "", "a) skled, glapp (ordene rundt: is og falt) b) kjempegod (hun spiste tre tallerkener) c) fyrtårn (delene {en:light + house}, og ordene rundt)", { linjer: 4 }),
      Skriv(5, "Finn opp et engelsk tulleord, og skriv fire eller fem setninger der det er med minst tre ganger. En som leser hele teksten, skal kunne finne ut hva ordet betyr.", 6, "{en:It was a cold morning, so I put on my *snorfs*. I have one for my left foot and one for my right foot. My grandmother made them, and they are red and warm. Oh no! There's a hole in one of my snorfs, and I can see my toe!} ({en:Snorfs} er sokker.)")
    ] },
    /* ---------- 7C ---------- */
    { navn: "Krukka med all visdom", ferd: ["e4-les"], antall: [0, 1, 0, 0, 0], inn: [
      "Bakerst i notatboka står det en fortelling skrevet med en annen håndskrift. Øverst står det {en:Grandma's story}. Leo peker på den og så på Mira. Han vil at hun skal lese høyt.\n\nNår du leser en fortelling på et annet språk, trenger du ikke å forstå hvert ord. Let etter tre ting: **Hvem? Hvor? Hva skjer?**",
      { les: "Ananse and the pot of wisdom", av: "Ananse er en edderkopp i mange gamle fortellinger fra Ghana. Denne er fortalt på nytt her.", f: ananse() + V.ordhjelp("wisdom;visdom, klokskap|clay pot;leirkrukke|full;full|hide;gjemme|tie – tied;binde – bandt|slide – slid;skli – skled|on your back;på ryggen|drop – dropped;miste, slippe – slapp|break – broke;knuse – knuste|piece;bit|that is why;det er derfor"), tekst: `{en:Long, long ago, Ananse the spider had an idea. “Wisdom is the best thing in the world,” he said. “I want all of it!”}

{en:He took a big clay pot and walked from house to house. He asked clever questions, and he put every good answer in the pot. When the pot was full, he smiled. “Now I must hide it,” he said, “at the top of the tallest tree.”}

{en:He tied the pot to his stomach and started to climb. But the pot was in the way. He climbed up a little, and he slid down again. Up and down. Up and down.}

{en:His son, Ntikuma, stood under the tree. “Father,” he said, “why don't you put the pot on your back? Then your arms and legs are free.”}

{en:Ananse tried it. It was easy! One minute later he was at the top. But he wasn't happy. “All the wisdom in the world is in this pot,” he thought. “And my little boy still had a good idea that I didn't have!”}

{en:He was so angry that he dropped the pot. CRASH! It broke. Then came the rain, and it washed the wisdom down the river and out into the sea. People all over the world found small pieces of it.}

{en:That is why nobody has all the wisdom, and why everybody has a little.}` },
      { eks: "Les mellom linjene: Hvorfor ble Ananse sint?", los: ["**Hva står der?** {en:My little boy still had a good idea that I didn't have!}", "**Hva vet du fra før?** Ananse trodde at *all* visdom var i krukka.", "**Sett det sammen:** Var all visdom i krukka, kunne ikke gutten hatt en god idé. Da skjønner Ananse at planen hans ikke kan virke."] },
      { regel: "- Les hele fortellingen én gang uten å stoppe.\n- Spør: {en:Who? Where? What happens?}\n- Noen svar *står* i teksten. Andre må du *tenke deg til*.", navn: "Slik leser du en fortelling" },
      { feil: "Å velge svaret der du kjenner igjen et ord. «{en:Tree} står i svaret, og {en:tree} står i teksten. Da er det riktig!»", rett: "Finn stedet i teksten, og les hele setningen en gang til. Det er *hele* svaret som må stemme, ikke bare ett ord." },
      { visste: "Fortellingene om Ananse er fra akanfolkene i Ghana. De har reist langt. Da millioner av mennesker fra Vest-Afrika ble tatt til fange og fraktet over havet som slaver, tok de med seg fortellingene sine. Derfor forteller folk på Jamaica og andre øyer i Karibia også om edderkoppen. Der heter han ofte {en:Anansi}.", navn: "Edderkoppen som krysset havet" },
      { snakk: "Snakk sammen: Hva er visdom? Er det det samme som å kunne mange ting? Hvem har lært deg noe klokt? Spill så fortellingen med tre roller: en forteller, Ananse og Ntikuma. Bruk en bolle eller en ball som krukke.", navn: "Hvem er klok?" }
    ], oppg: [
      Rekke(1, "I hvilken rekkefølge skjer det? Skriv tallene 1 til 5.", ["He fills the pot with wisdom.", "He slides down the tree.", "His son has a good idea.", "He gets to the top.", "The pot breaks."], { v: "en" }),
      O(2, "Riktig ({en:true}) eller galt ({en:false})? Rett setningene som er gale.\n\na) {en:Ananse is a monkey.}\n\nb) {en:He wants all the wisdom for himself.}\n\nc) {en:He puts the pot on his head.}\n\nd) {en:The rain takes the wisdom to the sea.}", "", "a) {en:False. He is a spider.} b) {en:True.} c) {en:False. He puts it on his back.} d) {en:True.}", { linjer: 3 }),
      O(2, "Tegn Ananse og krukka i begge rutene. Skriv {en:on his stomach} og {en:on his back} på riktig sted.", totre(), "Rute 1: {en:on his stomach}. Rute 2: {en:on his back}. Da kommer krukka ikke i veien for treet."),
      O(3, "Svar på engelsk.\n\na) {en:Why is it difficult to climb at first?}\n\nb) {en:Who helps Ananse?}\n\nc) {en:Why does he drop the pot?}", "", "a) {en:Because the pot is on his stomach.} (eller {en:Because the pot is in the way.}) b) {en:His son, Ntikuma.} c) {en:Because he is angry.}", { linjer: 4 }),
      O(3, "Finn fem verb i fortid i de tre første avsnittene. Skriv dem sammen med grunnformen.", "", "For eksempel: {en:had (have), said (say), took (take), walked (walk), asked (ask), put (put), smiled (smile), tied (tie), started (start), climbed (climb), slid (slide)}", { linjer: 3 }),
      Skriv(4, "Hva vil fortellingen lære oss, tror du? Er du enig? Skriv to eller tre setninger på engelsk. Begynn med {en:I think the story tells us that …}", 4, "{en:I think the story tells us that nobody knows everything. You must share good ideas. I agree, because my little sister sometimes knows things that I don't know.}"),
      Skriv(5, "Skriv en ny slutt. Hva om krukka ikke gikk i stykker? Eller hva om du fant en av bitene? Skriv minst fem setninger i fortid.", 7, "{en:One day I went to the beach. I found a small, brown piece of a pot. I put it in my pocket. The next day we had a maths test, and I knew all the answers! But then my friend was sad, and I didn't know what to say. So I gave her the piece. She looked at it and said, “Let's play.” That was very wise.}")
    ] },
    /* ---------- 7D ---------- */
    { navn: "Les det du trenger", ferd: ["e4-fakta"], antall: 0, inn: [
      "Klokka ett er de endelig framme i Llandudno. I vinduet på stasjonen henger det programmer, værmeldinger, åpningstider og advarsler om geiter. Ingen leser alt det der fra ende til annen. Du ser på *formen* først, og så leter du etter akkurat det du trenger.",
      { tab: [["Ser du …", "er det nok …", "Les slik"], ["en liste med priser", "en meny ({en:menu})", "Let etter det du har lyst på."], ["klokkeslett i rekke", "et program eller en rutetabell", "Finn tida først."], ["tallene 1, 2, 3 og ord som {en:mix, cut, put}", "en oppskrift ({en:recipe})", "Les alt én gang før du begynner."], ["få ord og stor skrift", "et skilt ({en:sign})", "Gjør som det står!"], ["hele avsnitt om ett emne", "en faktatekst", "Les sakte, og se etter {en:because} og {en:so}."]], t: "Formen forteller deg hvordan du skal lese." },
      { f: rutenett([en("Today"), en("Morning"), en("Afternoon"), en("Evening")], [["🌦️ " + en("Weather"), en("rain"), en("cloudy and windy"), en("dry, clear sky")], ["🌡️ " + en("Temperature"), "9 °C", "12 °C", "8 °C"], ["💨 " + en("Wind"), en("strong"), en("strong"), en("light")]], { h: 1.8 }), t: "Værmelding ({en:weather forecast}) for lørdag 10. oktober" },
      { eks: "{en:When can we walk on the beach without a raincoat?}", los: ["**Form:** Det er en tabell. Da leser du først overskriftene.", "**Let:** Hvilken rute sier noe om regn? {en:Rain} står under {en:Morning}.", "**Svar:** {en:In the afternoon or in the evening.} Du trengte bare én linje av hele tabellen."] },
      ep("L.T.", "Llandudno, Saturday, one o'clock", `Mira reads the programme on the wall. She is only looking for one thing: their own show. She finds it. Then she reads it again.
She takes the black notebook and the note from the little box, and she points: *S 10/10 · 7.30 · L.T.*
“Saturday,” she says slowly. “The tenth of October. Half past seven. And *L.T.* …”
“… is the Little Theatre!” says Omar.
“But that isn't the *same time* as our show,” says Una. “It *is* our show! The magician is the mystery guest!”
Leo opens his mouth. No sound comes out, but everybody can see what he wants to say.`, "programme;program|look for;lete etter|own;egen, eget|slowly;sakte|mystery guest;hemmelig gjest|sound;lyd", V.plakat(["Stories from everywhere", "Theatr Fach (The Little Theatre), Llandudno", "Saturday 10 October", "-", "7.30 pm · *The Troll Who Couldn't Sleep* (puppets from Norway)", "8.00 pm · A mystery guest with a yellow suitcase", "8.30 pm · Hot chocolate for everybody", "-", "Doors open at 7 pm. Children: £3. Trolls: free."], { f: "#1f6b4a" })),
      "Alle vil løpe med en gang. Men utenfor stasjonen står det en geit og spiser av en hekk, og da må Omar bare lese én ting til.",
      { les: "The goats who went to town", av: "Faktatekst", f: fig(1000, 260, klipp('<rect width="1000" height="260" rx="18"/>', bg(1000, 260, "#cfeaf7", "#b9bfca", 200) + G(20, 204, .9, hoteller(8)) + `<rect y="176" width="1000" height="30" fill="#6fae4e" stroke="${S}" stroke-width="3"/>` + G(230, 250, 1.2, geit({})) + G(480, 252, 1.3, geit({})) + G(740, 250, 1.15, geit({}))), "Tre geiter med store horn går i en bygate foran hotellene", 900) + V.ordhjelp("wild;vill|horn;horn|headland;odde, stort nes|quiet;stille|hedge;hekk|flower bed;blomsterbed|walk back;gå tilbake"), tekst: `{en:The Great Orme is a big headland next to Llandudno. More than a hundred wild goats live there. They are Kashmiri goats, with long, white hair and very big horns.}

{en:In March 2020 the streets of Llandudno were quiet, because people had to stay at home. The goats saw that nobody was there, so they walked into town. They ate hedges and flowers in the gardens, and some of them took a walk past the church. Pictures of them went all over the world.}

{en:Today the goats still come to town when the weather is bad. If you meet one, you should look at it, but you should not feed it.}` },
      { regel: "Spør alltid når du leser fakta:\n\n- **Hvem** har skrevet det? Vet de noe om dette?\n- **Når** ble det skrevet? Kan det ha forandret seg?\n- **Stemmer det** med det du finner et annet sted?", navn: "Er det sant?" },
      { f: prat([["una", "The goats of Llandudno can FLY! It's on a T-shirt!", { munn: "ler" }], ["omar", "Who made the T-shirt?"], ["una", "A T-shirt shop."], ["omar", "Do they sell more T-shirts if the goats can fly?", { munn: "ler" }]], { s: 26, bakke: "#ecd9a8", himmel: "#cfeaf7" }), t: "Den som vil selge deg noe, er ikke alltid den beste kilden." },
      { les: "Welsh cakes", av: "Oppskrift fra {en:The Seagull Café}. Lag dem sammen med en voksen.", tekst: `{en:**You need:** 225 g flour · 1 teaspoon baking powder · 100 g butter · 75 g sugar · 50 g raisins · 1 egg · a little milk}

1. {en:Mix the flour and the baking powder.}
2. {en:Rub the cold butter into the flour with your fingers.}
3. {en:Add the sugar, the raisins and the egg. Add a little milk if it is dry.}
4. {en:Roll it out. It should be about 1 cm thick. Cut out small circles.}
5. {en:Fry them in a dry pan for about three minutes on each side. Not too hot!}
6. {en:Put a little sugar on top and eat them warm.}`, f: V.ordhjelp("flour;mel|raisins;rosiner|mix;bland|rub;smuldre, gni|add;ha i|roll out;kjevle ut|thick;tykk|circle;sirkel|fry;stek|pan;panne") }
    ], oppg: [
      O(1, "Hva slags tekst er det? Skriv oppskrift, værmelding, program eller faktatekst.", fyll(["“Mix the flour and the sugar.” ______________", "“Doors open at 7 pm.” ______________", "“Rain in the morning, dry in the evening.” ______________", "“Goats eat grass, leaves and hedges.” ______________"]), "a) oppskrift b) program c) værmelding d) faktatekst"),
      O(2, "Finn svarene i programmet fra {en:Theatr Fach}.\n\na) {en:What time do the doors open?}\n\nb) {en:What does it cost for two children and one troll?}\n\nc) {en:What happens at half past eight?}", "", "a) {en:At 7 pm (seven o'clock).} b) {en:£6. Trolls are free.} c) {en:There is hot chocolate for everybody.}", { linjer: 3 }),
      Rekke(2, "Hva gjør du først når du lager {en:Welsh cakes}? Skriv tallene 1 til 5.", ["Mix flour and baking powder.", "Add the egg.", "Cut out circles.", "Fry them.", "Eat them warm."], { v: "en" }),
      O(3, "Les om geitene. Svar med hele setninger.\n\na) {en:What do the goats look like?}\n\nb) {en:Why were the streets quiet in March 2020?}\n\nc) {en:What did the goats eat?}", "", "a) {en:They have long, white hair and very big horns.} b) {en:Because people had to stay at home.} (Det var på grunn av koronapandemien.) c) {en:They ate hedges and flowers.}", { linjer: 5 }),
      O(4, "Du finner disse tre setningene på nettet. Hvilken stoler du mest på, og hvorfor? Hva ville du ha sjekket?\n\na) {en:“Hedgehogs love milk!” Written by Tim, 7, in 2011.}\n\nb) {en:“Never give milk to a hedgehog. Give it water.” Written by a hedgehog hospital, 2025.}\n\nc) {en:“Buy our hedgehog milk! Only £9!” Written by a shop.}", "", "b er den beste kilden, for de som skriver, jobber med pinnsvin, og teksten er ny. a er gammel og skrevet av et barn som kanskje gjetter. c vil selge deg noe. Du kan sjekke om andre som vet mye om dyr, sier det samme. (Det gjør de: Pinnsvin blir syke av kumelk.)", { linjer: 4 }),
      Skriv(5, "Skriv en brosjyre på engelsk for stedet der du bor. Ta med: hva man kan se, når det er åpent, hva slags vær man bør vente seg, og ett godt råd med {en:should}. Alt må være sant.", 7, "{en:Welcome to our village! You can see the old bridge and the football pitch. The library is open from ten to four. It often rains, so you should bring a raincoat. In the winter you can ski in the forest. There is a very friendly cat outside the shop.}")
    ] },
    /* ---------- 7E ---------- */
    { navn: "Spiss ørene", ferd: ["e4-lytt"], antall: 0, inn: [
      ep("The Seagull Café", "Llandudno Pier, Saturday afternoon", `*Ping!* It's a message from the owner.

*I can't meet you now. I must practise all day! But your puppets are safe. They are at the Seagull Café on the pier. The chef has them. See you soon, I hope! I need my suitcase TONIGHT.*

They run. The wind takes Mira's hat, and a seagull takes Tone's sandwich.

“Hello!” says Tone to the woman in the café. “We want to speak to the chef, please.”
“To the chef? Now? He's very busy.”
“No, not the cook,” says Tone. “The *chef*. The big boss!”
“Oh, the *boss*,” says the woman. “She's on holiday. She's in Norway!”

Una sits down on the floor. “Now we'll never get them back,” she says.

But Omar has a small, brown book in his bag. *Cheese … cheetah … chef.* He looks at the page. Then he starts to laugh.

“Tone,” he says. “*Chef* is another false friend! It doesn't mean *sjef*. It means …”

The kitchen door opens. Out comes a tall man with a white hat. On his left hand there is a fox. On his right hand there is a troll with purple hair.

“… *kokk*,” says Omar.

“Are you looking for these two?” asks the chef. “There's a seal in the kitchen as well. She likes the fish soup.”`, "safe;trygg|pier;pir, brygge|soon;snart|seagull;måke|cook;kokk|boss;sjef|on holiday;på ferie|another;enda en|as well;også",
        scene(1000, 420, '<rect width="1000" height="420" fill="#f1e4c3"/><rect y="352" width="1000" height="68" fill="#c49a6c"/>' + R(60, 40, 250, 150, "#cfeaf7", 8, 4) + P("M60 150H310V190H60Z", "#7fb7d4", 2.4) + EM(150, 110, "🕊️", 40) + R(640, 30, 210, 322, "#6b4423", 6, 4) + R(660, 50, 170, 302, "#f8efd9", 4, 2.4) + G(745, 412, 1.16, hvem("chef", { munn: "ler", v: [-62, -122], h: [62, -122] })) + G(672, 306, .74, rev()) + G(822, 306, .74, gerald({ munn: "ler" })) + G(130, 412, 1, hvem("mamma", { munn: "o" })) + G(250, 412, 1.1, hvem("mira", { munn: "ler" })) + G(360, 414, 1.05, hvem("omar", { munn: "ler" })) + G(480, 412, 1.1, hvem("una", { munn: "ler", v: [-44, -138], h: [44, -138] })), "På kafeen kommer en høy kokk med hvit lue ut av kjøkkenet. Han har reven på den ene hånda og trollet på den andre.")),
      "Tone hørte et ord hun trodde hun kunne, og så sluttet hun å lytte. Den lyttefeilen gjør nesten alle. Her er lytteplanen til Omar:",
      { regel: "**Før:** Les spørsmålet først. Skal du finne et tall, et sted, en person eller en grunn?\n\n**Mens:** Lytt etter ordene som *snur* meningen: {en:but, not, instead, except, no, sorry}.\n\n**Etter:** Passer svaret med alt du hørte? Hvis ikke, spør: {en:Sorry, can you say that again, please?}", navn: "Før, mens og etter" },
      { eks: "{en:“Do you want the red umbrella?” “It's nice, but it's too small. I'll take the green one instead.”} Hvilken paraply blir det?", los: ["Hører du bare *red* og *nice*, svarer du feil.", "{en:**But**} snur: Den røde er for liten.", "{en:**Instead**} (i stedet) gir svaret: den grønne."] },
      { tab: [["Når du ikke forstår", "Hva du kan si"], ["Du hørte ikke.", "{en:Pardon?} eller {en:Sorry?}"], ["Det gikk for fort.", "{en:Can you speak more slowly, please?}"], ["Du kan ikke ordet.", "{en:What does … mean?}"], ["Du vil være sikker.", "{en:Do you mean the cook or the boss?}"]] },
      { feil: "Å nikke og si {en:yes, yes} når du ikke har forstått.", rett: "Spør! Ingen blir sure for det. Hadde Tone spurt {en:What does chef mean?}, hadde hun spart ti minutter og en tåre fra Una." },
      { gjor: "Én leser denne beskjeden høyt, to ganger. De andre tegner det de hører, og sammenligner etterpå:\n\n{en:Draw a beach. There is a big ship on the sea. No, sorry, not a ship. Draw a small boat instead. There are three birds in the sky. One of them has a sandwich. On the beach there is a goat. It isn't happy, because it's raining.}", navn: "Tegnediktat med feller" },
      { f: saken(7, "Saturday 10 October", "Llandudno", ["Gerald, Miss Fox and Selma are here!", "The owner is a magician.", "The magician is at our theatre tonight.", "The magician doesn't have the right suitcase. We do!"], [["Mira", "A magician without tricks. Oh no."], ["Omar", "It's four o'clock. We have three hours."], ["Una", "Run!"], ["Leo", "(opens his mouth, but nothing comes out)"]], "Trollet har ingen stemme. Hva ville du ha gjort?") }
    ], oppg: [
      Lytt(1, "Hvor er de? Hør på tre personer, og skriv stedet på norsk eller engelsk.", "{en:One. A ticket to York, please. What time does the train leave?} … {en:Two. Can I have the fish soup and a glass of water, please?} … {en:Three. Shh! Please be quiet. People are reading.}", fyll(["1: ________________", "2: ________________", "3: ________________"]), "1: på stasjonen ({en:at the station}) · 2: på kafé eller restaurant ({en:at a café}) · 3: på biblioteket ({en:at the library})"),
      Lytt(2, "Hør på meldingen på stasjonen, og fyll ut.", "{en:Good afternoon. The next train to Chester is at ten past four from platform two. The train to London is late. It leaves at quarter to five from platform one. There is no café on the London train today.}", rutenett(["Tog til", "Klokka", "Plattform"], [["Chester", "", ""], ["London", "", ""]], { h: 2 }), "Chester: 4.10 (16.10), plattform 2. London: 4.45 (16.45), plattform 1."),
      Lytt(3, "Hvilket troll er fetteren til Gerald? Hør, og skriv tallet.", "{en:My cousin looks a lot like me. He has the same hair, and he doesn't wear glasses. He usually has a big smile, but not today. Today he's sad, because he's wearing his sister's hat.}", fire() + fyll(["Tallet er ______"]), "Tallet er 4: uten briller, trist og med hatt."),
      Lytt(4, "En venn ringer. Hva blir avtalen? Skriv dag, klokkeslett, sted og hva du må ta med.", "{en:Hi, it's Ben! Do you want to go swimming on Friday? No, wait, I have football on Friday. Let's go on Saturday instead. The pool opens at ten, but it's always full then, so let's meet at half past eleven. Don't come to the pool. Meet me at the bus stop. You don't need any money, but bring a towel. Bye!}", fyll(["Dag: ________________", "Klokka: ________________", "Sted: ________________", "Ta med: ________________"]), "Lørdag ({en:Saturday}), 11.30, på bussholdeplassen ({en:the bus stop}), et håndkle ({en:a towel}). Ikke penger."),
      Lytt(5, "Hør på historien to ganger. Svar på engelsk. Noen av svarene må du tenke deg til.\n\na) {en:What was in the box?}\n\nb) {en:Why was Grandad's jumper too small in the end?}\n\nc) {en:How did Grandad feel about it, do you think?}", "{en:There was a big box in Grandad's living room. “Don't open it,” he said. In the night the box made a noise. Scratch, scratch. Lucy looked through the hole in the lid. Two green eyes looked back at her. In the morning the lid was open and the box was empty. Grandad's best jumper wasn't on the chair. They found it behind the sofa. It was warm, and it was full of small, soft, sleeping things. One, two, three, four, five. “Well,” said Grandad, “it was too small for me. Now it's too small for all of us!” And he went to buy some fish.}", "", "a) {en:A cat.} (Vi får det ikke vite rett ut, men hun hadde grønne øyne, klorte og fikk unger.) b) {en:Because the cat and her five kittens were sleeping in it.} c) {en:I think he was happy, because he made a joke and went to buy fish for the cat.}", { linjer: 5 }),
      Skriv(5, "Lag en lytteoppgave selv! Skriv en melding med minst tre opplysninger og én felle ({en:no, sorry … / but … / instead …}). Les den for noen, og sjekk om de gikk i fella.", 6, "{en:Hello, everybody! The museum closes at five today. No, sorry, at six! The dinosaurs are on the first floor. You can touch the bones, but you can't climb on them. The shop doesn't sell sweets, but it sells socks with dinosaurs on them.}")
    ] }
    ],
    sam: ["Ordboka følger alfabetet og har bare grunnformen: {en:went} står under {en:go}.", "Velg betydningen som passer i *din* setning, ikke bare den første.", "Falske venner: {en:gift} er gave, {en:rare} er sjelden, og {en:chef} er kokk.", "Ukjente ord: Se etter forklaringen, naboordene, delene og ord som ligner.", "Fortellinger: {en:Who? Where? What happens?} Noen svar må du tenke deg til.", "Faktatekster: Se på formen, let etter det du trenger, og spør hvem som har skrevet det.", "Lytting: Pass på {en:but, not} og {en:instead}. Spør når du ikke forstår."] }
  ]);
}];
