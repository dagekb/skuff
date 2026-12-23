/* Engelsk 5, kapittel 2. Tegningene og hjelperne kommer fra engelsk-5.js (BOKER["engelsk-5"].verktoy()). */
BOKER["engelsk-5"].mer = [...(BOKER["engelsk-5"].mer || []), () => {
  const { FJORD, LYSVANN, GUL, FAG, GRONN, MORK, GRAA, ROD, TRE, p, s, c, el, r, g, tx, fig, byste, figur, klapp, kamera, bom, jolle, morris, fjord, brygge, boblen, maake, Les, Spm, pratDel, skilt, klar, O, W, ut } = BOKER["engelsk-5"].verktoy();
  const aapning = () => fig(1000, 520, fjord(1000, 520, 250) + c(130, 70, 34, "#fff3c9") + g(700, 356, .62, morris({ stovler: false })) + p("M520 340C600 330 760 332 860 344V380H520Z", FJORD) + s("M540 344q18 -8 36 0t36 0M700 346q18 -8 36 0t36 0", LYSVANN, 4) + boblen(560, 318, .8)
    + brygge(-20, 410, 1040, 6) + r(-20, 414, 1040, 110, "#6f4a2c") + r(-20, 396, 1040, 24, TRE) + s("M-20 450H1020M-20 486H1020", "#5a3a20", 4)
    + g(430, 408, .98, figur("amara", { h: [44, -190], munn: "o" })) + g(476, 200, .9, r(-11, -8, 22, 30, GUL, 5) + s("M-9 -8Q0 -24 9 -8M-13 -8H13M-13 22H13", MORK, 4)) + g(268, 408, .9, kamera()) + g(212, 410, .92, figur("anjali", { h: [40, -150] })) + g(90, 410, .92, figur("andre", { v: [30, -196], h: [44, -206] })) + g(150, 214, 1, bom(196, -76)) + g(640, 412, .96, figur("theo", { v: [-26, -118], h: [26, -118] })) + g(592, 268, .34, klapp(["4", "9", "1"], { aapen: 20 })) + g(800, 412, .92, figur("dot", { v: [-52, -196], munn: "ler" })) + p("M744 222L684 194V276L744 248Z", "#f6f1e6") + r(742, 218, 15, 34, ROD, 4) + g(930, 412, .96, figur("elle", { v: [-12, -190], h: [12, -190], oye: "lukket" })) + r(912, 204, 15, 26, MORK, 5) + r(933, 204, 15, 26, MORK, 5), "Et filmopptak på en brygge. En jente i blå jakke løfter ei lykt. I vannet foran henne er det et grønt monster, og bak monsteret stiger det bobler. Rundt henne står folk med kamera, mikrofon, klappbrett og ropert.", 1000);
  const sregel = () => { const rute = (x, y, b, t, f = "#fff8ee", h = 62) => r(x, y, b, h, f, 10, `stroke="${MORK}" stroke-width="2.4"`) + t.map((q, i) => tx(x + b / 2, y + h / 2 + 7 + (i - (t.length - 1) / 2) * 24, q, { s: 20, f: f === FAG ? "#fff" : MORK, v: i && f === FAG ? 500 : 700 })).join(""), pl = (x1, y1, x2, y2, t, tx1, ty1) => s(`M${x1} ${y1}L${x2} ${y2}`, MORK, 3) + (t ? tx(tx1, ty1, t, { s: 18, f: FJORD }) : "");
    return fig(900, 400, r(0, 0, 900, 400, "#eef4f5") + pl(300, 72, 300, 130, "nei", 324, 108) + pl(300, 192, 300, 250, "nei", 324, 228) + pl(300, 312, 300, 336) + pl(540, 41, 620, 41, "ja", 580, 32) + pl(540, 161, 620, 161, "ja", 580, 152) + pl(540, 281, 620, 281, "ja", 580, 272)
      + rute(60, 10, 480, ["Er det have, do eller go?"]) + rute(60, 130, 480, ["Slutter det på s-lyd: -s, -sh, -ch, -x, -z?"]) + rute(60, 250, 480, ["Slutter det på konsonant + y?"]) + rute(620, 10, 250, ["has, does, goes"], FAG) + rute(620, 130, 250, ["+ es", "she washes"], FAG) + rute(620, 250, 250, ["y → ies", "she carries"], FAG) + rute(160, 334, 280, ["+ s: she sings"], FAG, 54), "Tre spørsmål etter hverandre. Er det have, do eller go: has, does, goes. Slutter det på en s-lyd: legg til es. Slutter det på konsonant og y: bytt y med ies. Ellers: legg til s.", 700); };
  const ofteskala = () => fig(900, 170, r(0, 0, 900, 170, "#fdf8ee") + [["always", "alltid", 10], ["usually", "vanligvis", 8], ["often", "ofte", 6], ["sometimes", "av og til", 3], ["never", "aldri", 0]].map(([a, b, n], i) => { const x = 92 + i * 179; return tx(x, 40, a, { s: 25, f: FAG }) + tx(x, 66, b, { s: 18, v: 500 }) + [...Array(10)].map((_, k) => r(x - 70 + (k % 5) * 29, 86 + (k > 4 ? 36 : 0), 24, 30, k < n ? FJORD : "#e2ddd0", 5)).join(""); }).join(""), "Fem ord med ti ruter under. Always har ti fylte ruter, usually åtte, often seks, sometimes tre og never ingen.", 760);
  const vane = v => fig(400, 230, r(0, 0, 400, 230, v ? "#f7e4e6" : "#e3eef2") + g(8, 22, 1.22, byste("andre")) + `<text x="188" y="214" font-size="58" text-anchor="middle">${v ? "🍵" : "☕"}</text>` + (v ? ["M", "T", "W", "T", "F"].map((d, i) => r(238 + i * 31, 70, 28, 50, "#fff", 4) + tx(252 + i * 31, 90, d, { s: 16 }) + s(`M${244 + i * 31} 104l6 7l10 -14`, GRONN, 4)).join("") : c(310, 92, 40, "#fff", `stroke="${MORK}" stroke-width="4"`) + s("M310 92V66M310 92L328 100", MORK, 5) + tx(310, 162, "now", { s: 24, f: FAG })), v ? "Andre med en kopp te. En uke med fem avkryssede dager." : "Andre med en kopp kaffe. En klokke og ordet now.", 330);
  const settet = () => fig(1000, 470, fjord(1000, 470, 170) + r(0, 210, 1000, 260, "#8b6240") + s("M0 262H1000M0 316H1000M0 372H1000M0 428H1000", "#74502f", 4)
    + g(110, 330, .86, figur("dot", { h: [52, -196], munn: "ler" })) + p("M166 150L222 124V198L166 176Z", "#f6f1e6") + r(154, 146, 14, 32, ROD, 4) + g(300, 320, .84, figur("andre", { v: [28, -196], h: [44, -204], oye: "lukket" })) + g(356, 146, .9, bom(150, -70)) + g(870, 330, .86, figur("maeve", { v: [-20, -118], h: [20, -118] })) + p("M826 196H914C914 236 894 246 870 246C846 246 826 236 826 196Z", "#e9f1f5") + el(870, 196, 44, 8, "#8fb95f") + s("M856 182q-6 -10 0 -18M880 182q-6 -10 0 -18", MORK, 2.6)
    + g(560, 446, .5, morris()) + g(478, 446, .86, figur("tama", { h: [38, -108], v: [-22, -88] })) + s("M516 318C530 304 546 318 552 336", "#fff", 2.5) + g(690, 436, .9, figur("theo", { gaa: true, v: [-46, -150], h: [46, -150], munn: "o" })) + s("M748 330H800M752 352H812M748 374H796", "#d8b48c", 4)
    + g(90, 456, .8, figur("elle", { v: [-12, -190], h: [12, -190], oye: "lukket" })) + r(73, 280, 14, 24, MORK, 5) + r(93, 280, 14, 24, MORK, 5) + r(884, 398, 74, 54, "#c79a5e", 4) + s("M884 420H958", "#a37a43", 3) + g(920, 398, .9, maake(0, -12)) + g(258, 456, .84, figur("amara", { v: [-16, -128], h: [16, -128], se: 0, oye: "lukket" })) + p("M228 330L258 340L288 330V372L258 382L228 372Z", "#fff") + s("M258 340V382", GRAA, 3), "Åtte personer på en brygge. Alle gjør noe: roper i en ropert, holder en mikrofon, syr på et grønt monster, løper, bærer ei skål suppe, ser i en kikkert og leser. Ei måke sitter på en kasse.", 1000);
  const doflytt = () => fig(900, 300, r(0, 0, 900, 300, "#fdf8ee") + [["You", "", "like", " fish."], ["She", "", "likes", " fish."]].map((q, i) => { const x = 60 + i * 450; return tx(x + 66, 74, q[0], { s: 34, a: "start" }) + tx(x + 160, 74, q[2].replace(/s$/, ""), { s: 34, a: "start", f: FJORD }) + (i ? tx(x + 226, 74, "s", { s: 34, a: "start", f: FAG, v: 850 }) : "") + tx(x + (i ? 252 : 234), 74, "fish.", { s: 34, a: "start" }) + tx(x - 10, 234, i ? "Doe" : "Do", { s: 34, a: "start", f: GRONN }) + (i ? tx(x + 64, 234, "s", { s: 34, a: "start", f: FAG, v: 850 }) : "") + tx(x + (i ? 94 : 48), 234, i ? "she" : "you", { s: 34, a: "start" }) + tx(x + (i ? 172 : 126), 234, "like", { s: 34, a: "start", f: FJORD }) + tx(x + (i ? 244 : 200), 234, "fish?", { s: 34, a: "start" }); }).join("") + s("M744 88C740 160 600 130 584 200", FAG, 4, 'stroke-dasharray="9 8"') + p("M578 206L574 186L596 190Z", FAG) + s("M450 30V270", "#e2d6bd", 3) + tx(230, 284, "Sett Do foran.", { s: 18, v: 500 }) + tx(675, 284, "S-en flytter til Does.", { s: 18, v: 500 }), "You like fish blir Do you like fish? She likes fish blir Does she like fish? En pil viser at s-en flytter fra likes til does.", 760);
  const edlyder = () => fig(900, 190, [["som t", "etter p, k, s, sh, ch, f", ["asked → ask't", "stopped → stop't"], FJORD], ["som d", "etter de fleste andre", ["pulled → pull'd", "tied → ty'd"], GRONN], ["ekstra stavelse", "etter t og d", ["wait-ed", "need-ed"], FAG]].map(([a, b, l, f], i) => r(6 + i * 299, 4, 290, 182, "#f6f1e6", 12) + r(6 + i * 299, 4, 290, 48, f, 12) + r(6 + i * 299, 30, 290, 22, f) + tx(151 + i * 299, 38, a, { s: 24, f: "#fff" }) + tx(151 + i * 299, 80, b, { s: 18, v: 500 }) + l.map((q, k) => tx(151 + i * 299, 120 + k * 36, q, { s: 25 })).join("")).join(""), "Tre måter å uttale -ed på. Som t: asked, stopped. Som d: pulled, tied. Ekstra stavelse: waited, needed.", 780);
  const stranda = () => fig(900, 330, g(0, -70, 1, fjord(900, 400, 150, { tid: "kveld" }) + p("M0 270C160 244 360 262 560 290C700 310 820 300 900 316V400H0Z", "#e3cf9f") + s("M0 268C160 242 360 260 560 288C700 308 820 298 900 314", "#fff8", 5) + g(470, 338, 1.35, jolle()) + g(196, 356, .86, figur("ebbe", { v: [-30, -104], h: [44, -118], munn: "rolig", se: 3 })) + g(268, 304, 1, p("M-22 0H22L16 44H-16Z", "#8fa3b0") + el(0, 0, 22, 6, "#5f7482") + s("M-22 0C-20 -34 20 -34 22 0", "#5f7482", 3)) + [[80, 372], [330, 384], [650, 372], [740, 354], [830, 376], [600, 388]].map(([x, y]) => p(`M${x - 12} ${y + 6}Q${x} ${y - 13} ${x + 12} ${y + 6}Z`, "#7b8ca0")).join("") + maake(724, 268, .9)), "Ebbe står på stranda om kvelden med ei bøtte i hånda og ser på robåten Dolly, som er dratt opp på land.", 760);
  return ut([
{ navn: "Action!", f: aapning(), laer: ["Fortelle hva folk pleier å gjøre, med <-s> på verbet når det trengs", "Fortelle hva som skjer akkurat nå, med to ord: <is running>", "Stille spørsmål og si nei med <do, does, don't> og <doesn't>", "Fortelle om noe som er ferdig, med <-ed, was> og <were>"], inn: [
  "Torsdag er første dag med kamera. Alle er på brygga før klokka åtte. Dot har på seg to luer, for det er kaldt, og fordi hun glemte at hun hadde en på.\n\nPå et filmopptak er det nesten bare **verb** som blir ropt. <Sit! Stand! Look! Run! Wait! Cut!> Verbet er motoren i setningen: Tar du det bort, står alt stille. Derfor handler hele dette kapitlet om verb.",
  { f: skilt([["Quiet, please!", "Stille!"], ["Sound?", "Er lyden klar?"], ["Rolling!", "Kamera går!"], ["Scene four, take one!", "Scene fire, forsøk én!"], ["Action!", "Vær så god, begynn!"], ["Cut!", "Stopp!"]], { f: MORK }), t: "Slik lyder det før hver eneste scene. Les det høyt, og klapp på <take one>." },
  "Du skal lære fire måter å bruke verbet på. Tenk på dem som fire kameraer som ser den samme handlingen på hver sin måte.",
  { tab: [["Kamera", "Hva det viser", "Eksempel med <wave> (vinke)"], ["**Hver dag**", "Det noen pleier å gjøre", "<Dot waves every morning.>"], ["**Akkurat nå**", "Det som skjer mens du ser på", "<Look! Dot is waving!>"], ["**Spørsmål og nei**", "Det du lurer på, og det som ikke er slik", "<Does Dot wave? No, she doesn't.>"], ["**Ferdig**", "Det som er over", "<Dot waved yesterday.>"]] }
], del: [
  { navn: "Hver dag", ferd: ["e5-presens"], km: "KM13370 KM13360", inn: [
    "Yasmin skriver for skoleavisa. Denne uka har hun fulgt etter Theo med notatbok. Se nøye på verbene hennes. Det er noe som går igjen.",
    Les("A day in the life of Theo", "Av Yasmin, i skoleavisa *Fjordposten*.", `In Skjellvika Theo **lives** in a caravan. He **shares** it with his grandmother, and she **snores**. He **gets** up at half past six, because Dot **sings** when she **makes** tea. She **makes** very bad tea.

      At seven he **carries** the clapperboard down to the pier. He always **forgets** something. One day it is his hat, and the next day it is his lunch. Then he **runs** back, and Maeve **gives** him a sandwich. She always **has** one ready.

      When the camera **starts**, Theo has the most important job in the world. That's what he **says**. He **holds** the clapperboard in front of the camera. He **reads** the number, **claps** and **jumps** away. It **takes** four seconds. Then he **waits** for an hour.

      After lunch he **does** schoolwork in the food van. His teacher in Leeds **sends** him maths by e-mail, and Andre **helps** him with fractions. In the evening he **plays** cards with Tama. Tama never **wins**, but he **smiles** a lot.

      Theo **goes** to bed at nine. He **brushes** his teeth, **switches** off the light and **listens** to the sea. “Sometimes something **splashes** out there,” he says. “Something big. Granny **says** that it's only the waves.”`, "share = dele; snore = snorke; carry = bære; clapperboard = klappbrett; forget = glemme; ready = klar; fractions = brøk; switch off = slå av; splash = plaske; waves = bølger"),
    Spm(["Hvor lang tid tar jobben til Theo foran kameraet?", "Fire sekunder. Så venter han i en time."], ["Hva sier teksten om Tama når han taper?", "At han smiler mye. Han bryr seg altså ikke om å tape."], ["Hva har alle verbene med tykk skrift til felles?", "De slutter på <-s>."]),
    "### Den lille s-en\n\nPå norsk er verbet likt for alle: jeg synger, hun synger, de synger. På engelsk er det likt for **nesten** alle. Bare når det er <he>, <she> eller <it>, eller noe du kan bytte ut med ett av de ordene, får verbet en <-s>.",
    { tab: [["Hvem", "Verb", "Hvem", "Verb"], ["<I>", "<sing>", "<we>", "<sing>"], ["<you>", "<sing>", "<you>", "<sing>"], ["<he, she, it>", "<sing**s**>", "<they>", "<sing>"]], t: "Seks plasser, og bare én av dem har <-s>." },
    { eks: "Skal det være <-s>? a) <The waves ____ (make) a lot of noise.> b) <My neighbour ____ (make) boats.>", los: ["Finn hvem som gjør det, og bytt det ut med et lite ord.", "Den første: <The waves> = bølgene = <they>. Da er det ingen <-s>: <The waves make a lot of noise.>", "Den andre: <My neighbour> = én person = <he> eller <she>. Da skal det være <-s>: <My neighbour makes boats.>"] },
    { feil: "<My sister play the drums.> · <Everybody know that.>", rett: "<My sister play**s** the drums.> · <Everybody know**s** that.> <My sister> er <she>. Og <everybody> og <nobody> regnes som én person på engelsk, selv om det kan være mange. Tenk «hver kropp»: <every body>.", navn: "Cut!" },
    "### Når s ikke er nok\n\nPrøv å si <wash> med en s rett etter. Det går nesten ikke. Derfor skyter engelsk inn en e, og ordet får en stavelse til. Og ord på <-y> har sin egen regel.",
    { f: sregel(), t: "Tre spørsmål, og du vet hvordan ordet skal skrives." },
    { tab: [["Bare -s", "-es", "Konsonant + y: -ies", "Vokal + y: bare -s", "Helt egne"], ["<runs>", "<washes>", "<carr**y** → carr**ies**>", "<pl**ay** → plays>", "<have → **has**>"], ["<takes>", "<watches>", "<stud**y** → stud**ies**>", "<s**ay** → says>", "<do → **does**>"], ["<hides>", "<misses, fixes>", "<fl**y** → fl**ies**>", "<b**uy** → buys>", "<go → **goes**>"]], t: "<Says> uttales /sez/ og <does> /daz/. De ser ut som de skal høres annerledes ut." },
    "### Hvor ofte?\n\nVaner trenger ofte et lite ord som sier *hvor* fast vanen er. Det står rett foran hovedverbet: <He **always** forgets something.>",
    { f: ofteskala(), t: "Fra hver eneste gang til aldri." },
    { regel: "Vaner og fakta: grunnformen av verbet. Er det <he, she> eller <it>, legger du til <-s>.\n\nEtter <-s, -sh, -ch, -x> og <-o>: <-es>. Konsonant + y: bytt y med <-ies>.", navn: "Husk" },
    { snakk: "**Fire løgner og en sannhet.** Fortell fem ting om en person i familien din eller en venn, med <always, often> eller <never>. Bare **én** er sann!\n\n- <My uncle always sleeps in the garage.>\n- <My cousin never eats bread.>\n\nDen andre gjetter hvilken. Hør etter s-en! Glemmer du den, får den andre et ekstra gjett.", navn: "To og to" }
  ], oppg: [
    O(1, "Skriv verbet riktig.\n\na) Amara ______ (love) the sea. b) We ______ (start) at eight. c) Tama ______ (sew) every day. d) I ______ (need) a hat.", "a) <loves> b) <start> c) <sews> d) <need>"),
    O(2, "Skriv formen etter <she>.\n\na) <catch> b) <cry> c) <enjoy> d) <go> e) <miss> f) <have>", "a) <catches> b) <cries> c) <enjoys> d) <goes> e) <misses> f) <has>"),
    O(3, "Skriv om teksten så den handler om Maeve: <I get up at five. I make porridge for ten people. I wash fifty cups every day, and I never complain. I have a radio in the van.> (<complain> = klage)", "<Maeve gets up at five. She makes porridge for ten people. She washes fifty cups every day, and she never complains. She has a radio in the van.>", { linjer: 5, bred: true }),
    W(4, "Velg et dyr. Skriv fem setninger om hva det pleier å gjøre, uten å si hvilket dyr det er. Bruk <it>. La en annen gjette.", 5, "<It sleeps all day. It never drinks coffee. It carries its house on its back. It hides when the weather is dry. It moves very slowly.> (En snegl, <a snail>.)"),
    W(5, "Skriv <A day in the life of …> i skriveboka om en voksen med en jobb du kjenner til. Minst åtte setninger, minst to av ordene fra skalaen, og én ting som får leseren til å smile.", 0, "<A day in the life of my grandfather. He drives the school bus. He gets up at five and always checks the tyres first. He knows the names of all the children. He never drives fast, and he often stops for sheep. He tells the same joke every Friday. Nobody laughs, but everybody smiles. In the evening he watches films about buses.>")
  ] },

  { navn: "Akkurat nå", ferd: ["e5-ing"], km: "KM13370 KM13360 KM13362", inn: [
    Les("Take nine", "Fortellingen om *The Thing in the Fjord*, del 2. Torsdag 15. april.", `The sun is shining, but the wind is cold. Everybody is waiting.

      Amara is standing on the pier in her blue coat. She is Captain Nell, and Captain Nell isn't afraid of anything. In front of her, something big and green is moving in the water. It is Morris. Ebbe is in the front, and Yasmin is in the back. Tama is standing next to them. The water isn't deep there, and he never leaves them alone.

      “Quiet, please! Sound?”

      “Sound is running,” says Andre.

      “Camera?”

      “Rolling,” says Anjali.

      “Scene four, take one!” says Theo. *Clap!*

      “ACTION!”

      **Take one.** Morris is walking in the wrong direction. “Cut!”

      **Take two.** A seagull is sitting on Amara's head. “Cut!”

      **Take three.** A phone is ringing. It is Dot's phone. “Cut! Sorry, everybody.”

      **Take four, five and six.** Yasmin is laughing. When Yasmin laughs, the monster's bottom shakes.

      **Take seven.** Theo drops the clapperboard into the water.

      **Take eight.** It is perfect! But Anjali isn't filming. She is changing the battery.

      “Take nine,” says Dot very quietly. “Nobody moves. Nobody laughs. Nobody rings me.”

      Morris comes closer and closer. Amara lifts her lamp. “Who's there?” she calls. Everybody is holding their breath.

      Then something happens behind Morris, where the water is deep and black. Big bubbles are coming up. *Blub. Blub. Blub.*

      “Cut! Wonderful!” shouts Dot. “I LOVE the bubbles! Ebbe, how are you making them?”

      Ebbe puts his head out of the monster. He looks at Yasmin. Yasmin looks at him.

      “He isn't making any bubbles,” she says. “And I'm not making them.”

      Everybody looks at the fjord. The water is flat and quiet again.`, "deep = dyp; leave alone = la være alene; direction = retning; seagull = måke; bottom = bak, rumpe; shake = riste; drop = miste; change = bytte; closer = nærmere; hold your breath = holde pusten; bubble = boble; flat = flat"),
    Spm(["Hva går galt i forsøk åtte?", "Alt er perfekt, men Anjali filmer ikke. Hun bytter batteri."], ["Hvorfor rister rumpa på monsteret?", "Fordi Yasmin er inni den og ler."], ["Dot tror at Ebbe lager boblene. Hvordan vet vi at det ikke stemmer?", "Yasmin sier det, og hun er selv inni monsteret. Boblene kommer også bak Morris, der det er dypt."]),
    "### Alltid to ord\n\nPå norsk sier vi «Amara står på brygga» enten hun pleier det eller gjør det nå. Vi kan legge til «akkurat nå», men verbet er det samme. Engelsk har en egen form for det som skjer mens du ser på: <am, is> eller <are> **og** verbet med <-ing>.",
    { tab: [["", "Skjer nå", "Skjer ikke nå", "Er det slik nå?"], ["<I>", "<I'm waiting>", "<I'm not waiting>", "<Am I waiting?>"], ["<he, she, it>", "<she's waiting>", "<she isn't waiting>", "<Is she waiting?>"], ["<we, you, they>", "<they're waiting>", "<they aren't waiting>", "<Are they waiting?>"]], t: "<I'm> = <I am>, <she's> = <she is>, <they're> = <they are>." },
    { feil: "<Look! She running!> · <Look! She is run!>", rett: "<Look! She is running!> Det må være to ord, og begge må gjøre jobben sin. Mangler <is>, mangler halve verbet.", navn: "Cut!" },
    "### Vane eller nå?\n\nSe på forsøk fire til seks en gang til: <Yasmin **is laughing**. When Yasmin **laughs**, the monster's bottom shakes.> Den første setningen er *nå*. Den andre sier hva som *alltid* skjer. Forskjellen er like viktig på engelsk som forskjellen på «går» og «gikk» er på norsk.",
    { rad: [{ f: vane(1), t: "**Pleier:** <Andre drinks tea every day.>" }, { f: vane(0), t: "**Nå:** <Andre is drinking coffee today.>" }] },
    { tab: [["Ord som peker på vanen", "Ord som peker på nå"], ["<every day, every Monday>", "<now, right now>"], ["<always, often, usually, never>", "<at the moment>"], ["<on Fridays, in the summer>", "<Look! Listen!>"]] },
    { feil: "<I'm going to school every day.> · <I am understanding you.>", rett: "<I go to school every day.> Det er en vane, og da er det ingen <-ing>. · <I understand you.> Noen verb handler om det som foregår i hodet: <know, understand, like, want, need, believe>. De får nesten aldri <-ing>, selv om det er nå.", navn: "Cut!" },
    "### Skriv det riktig",
    { tab: [["Hva slags ord", "Hva du gjør", "Eksempel"], ["De fleste", "legg til <-ing>", "<wait → waiting, play → playing>"], ["Stum e til slutt", "ta bort e-en", "<make → making, shine → shining>"], ["Kort vokal + én konsonant", "doble konsonanten", "<run → running, sit → sitting>"], ["To vokaler eller to konsonanter", "ikke doble", "<look → looking, jump → jumping>"], ["<-ie>", "bytt med <-y>", "<lie → lying, die → dying>"]], t: "Er ordet lengre og trykket ligger først, dobler du som regel ikke: <open → opening, listen → listening>." },
    { eks: "Hvorfor heter det <swimming> med to m-er, men <cleaning> med én n?", los: ["Se på vokalen foran den siste konsonanten.", "<Swim>: én kort vokal (i) og én konsonant (m). Da dobler vi: <swimming>. Samme grunn som når vi skriver «svømme» med to m-er på norsk.", "<Clean>: to vokaler (ea) og lang lyd. Da dobler vi ikke: <cleaning>."] },
    "### Hva skjer på settet?\n\nHer er brygga i en pause torsdag formiddag. Alle gjør noe.",
    { f: settet(), t: "<What is happening?>" },
    { tenk: "Skriv fem setninger om bildet på engelsk. Bruk <is …ing> eller <are …ing>.", linjer: 5, svar: "For eksempel: <Dot is shouting into a megaphone. Andre is holding a microphone. Tama is sewing the monster. Theo is running. Maeve is carrying soup. Elle is looking through binoculars. Amara is reading. A seagull is sitting on a box.>" },
    { snakk: "**Freeze!** Den ene spiller en handling uten ord (<brushing your teeth, driving a bus, looking for your keys>). Den andre filmer med hendene og gjetter: <Are you driving a car?> Svar bare <Yes, I am> eller <No, I'm not>.\n\nKlarer dere fem handlinger på to minutter?", navn: "To og to" },
    { visste: "Klappbrettet har en jobb. Bildet og lyden tas opp hver for seg. Når Theo klapper, kan den som klipper, se nøyaktig når brettet lukkes, og høre nøyaktig når det smeller. Da er det lett å legge lyden på riktig sted.", navn: "Behind the scenes" }
  ], oppg: [
    O(1, "Skriv verbet med <-ing>.\n\na) <wait> b) <make> c) <run> d) <write> e) <sit> f) <play>", "a) <waiting> b) <making> c) <running> d) <writing> e) <sitting> f) <playing>"),
    O(2, "Skriv det som mangler. Alt skjer akkurat nå.\n\na) Amara ______ (stand) on the pier. b) The seagulls ______ (scream). c) I ______ (hold) the lamp. d) Dot ______ (not smile).", "a) <is standing> b) <are screaming> c) <am holding> d) <isn't smiling> / <is not smiling>"),
    O(3, "Vane eller nå? Velg riktig form.\n\na) Listen! Dot (sings / is singing) again. b) She (sings / is singing) every morning. c) We usually (eat / are eating) at half past twelve. d) Be quiet! Andre (listens / is listening).", "a) <is singing> b) <sings> c) <eat> d) <is listening>"),
    O(4, "Hva er galt? Skriv setningene riktig.\n\na) <Theo looking for his hat.> b) <I'm writeing a letter.> c) <We are always eating soup on Mondays.> d) <Do you listening to me?>", "a) <Theo is looking for his hat.> b) <I'm writing a letter.> c) <We always eat soup on Mondays.> d) <Are you listening to me?>", { linjer: 4 }),
    W(4, "Skriv take ti: Noe nytt går galt! Fire setninger på engelsk, minst tre av dem med <-ing>. Slutt med <Cut!>", 4, "<Take ten. Amara is lifting her lamp. Morris is coming closer. A small boat is sailing into the picture, and an old man is waving at the camera. “Good morning!” he shouts. Cut!>"),
    W(5, "Sett deg et sted i fem minutter og skriv ned alt som skjer, på engelsk, som om du var et filmkamera. Bare det du ser og hører: ingen <I think>. Skriv i skriveboka.", 0, "<A bus is coming. Two girls are sharing a bag of apples. A dog is waiting outside the shop. It is looking at the door. Nobody is coming. Now the door is opening, and the dog is dancing.>")
  ] },

  { navn: "Spørsmål til Andre", ferd: ["e5-do"], km: "KM13370 KM13360 KM13358", inn: [
    "Andre sitter for seg selv ute på brygga med store hodetelefoner. Han sier ikke stort. Elle liker folk som ikke sier stort, så hun går bort til ham med notatboka si.",
    ...pratDel([["elle", "Hi, Andre. Do you have five minutes?"], ["andre", "I have ten. Sit down."], ["elle", "What do you do?"], ["andre", "I listen. That's my job. I don't look at things. I listen to them."], ["elle", "What does the fluffy thing on your microphone do?", "Hva gjør den lodne greia på mikrofonen din?"], ["andre", "It stops the wind. We call it a dead cat."], ["elle", "A dead cat?!"], ["andre", "Don't worry. It isn't a cat, and it isn't dead."], ["elle", "Does everything make a sound?"], ["andre", "Everything that moves. Snow makes a sound. Do you hear your jacket? It talks all the time."], ["elle", "Do you like music?"], ["andre", "I love opera. But most of all I love silence. People don't listen to silence. They don't have time."], ["elle", "Do you hear anything strange here in Skjellvika?"], ["andre", "Yes. I do. Does the church ring its bell at night?", "Ja, det gjør jeg. Ringer kirken med klokka om natta?"], ["elle", "No, it doesn't. We don't have a church."], ["andre", "Hm.", ""]], 6),
    Spm(["Hva er <a dead cat>?", "Et lodent trekk på mikrofonen som stopper vinden."], ["Hva liker Andre aller best?", "Stillhet (<silence>)."], ["Hvorfor sier Andre <Hm> til slutt?", "Han har hørt en klokke om natta, men det finnes ingen kirke. Hva er det da han hører?"]),
    "### Engelsk snur ikke, engelsk setter til\n\nPå norsk lager vi spørsmål ved å snu: «Du hører noe» blir «Hører du noe?». Gjør du det på engelsk, blir det <Hear you something?>. Slik kunne folk faktisk spørre på Shakespeares tid, for over fire hundre år siden. I dag henter engelsk et hjelpeverb og setter det **foran**. Resten av setningen får stå i fred.",
    { f: doflytt(), t: "Med <he, she, it> flytter s-en fra verbet til <does>. Det er bare én s, og den kan ikke være to steder." },
    { feil: "<Does she likes fish?> · <She doesn't likes fish.>", rett: "<Does she like fish?> · <She doesn't like fish.> S-en har flyttet til <does>. Verbet står igjen i grunnformen.", navn: "Cut!" },
    { tab: [["", "Spørsmål", "Kort svar ja", "Kort svar nei"], ["<I, you, we, they>", "<Do you swim?>", "<Yes, I do.>", "<No, I don't.>"], ["<he, she, it>", "<Does it swim?>", "<Yes, it does.>", "<No, it doesn't.>"]], t: "Bare <Yes> eller <No> kan høres avvisende ut. Med <I do> eller <I don't> bak blir det vennlig." },
    "### Spørreordet står først\n\nTrenger du mer enn ja eller nei, setter du et spørreord aller først. Etterpå er alt som før: **spørreord + do/does + hvem + verb**.",
    { tab: [["Spørreord", "Norsk", "Eksempel"], ["<What>", "hva", "<What do you want?>"], ["<Where>", "hvor", "<Where does Dot live?>"], ["<When>", "når", "<When do they start?>"], ["<Why>", "hvorfor", "<Why do you whisper?>"], ["<Who>", "hvem", "<Who do you know here?>"], ["<How>", "hvordan", "<How does it work?>"], ["<How often>", "hvor ofte", "<How often do you practise?>"]], t: "Mange blander <who> (hvem) og <where> (hvor). <Who> uttales /hu/, uten w." },
    { eks: "Lag spørsmålet på engelsk: «Hvor bor Maeve?»", los: ["Finn spørreordet: hvor = <Where>.", "Finn hvem det gjelder: <Maeve> = <she>. Da er hjelpeverbet <does>.", "Verbet i grunnform: <live>. Sett sammen: <Where does Maeve live?>", "Sjekk s-ene: Det er én, og den er i <does>."] },
    "### Noen klarer seg alene\n\nTre slags verb trenger ikke hjelp av <do>: **<am, is, are>**, **<can>** og verb med **<-ing>**. De snus som på norsk, og de tar <not> selv.",
    { tab: [["Setning", "Spørsmål", "Nei"], ["<She is cold.>", "<Is she cold?>", "<She isn't cold.>"], ["<He can swim.>", "<Can he swim?>", "<He can't swim.>"], ["<They are filming.>", "<Are they filming?>", "<They aren't filming.>"]] },
    { feil: "<Do you are tired?> · <I don't can come.>", rett: "<Are you tired?> · <I can't come.> <Am, is, are> og <can> skal aldri ha <do> ved siden av seg.", navn: "Cut!" },
    { regel: "1. Er det <am, is, are> eller <can> i setningen? Snu.\n2. Hvis ikke: Sett <do> foran. Er det <he, she, it>, blir det <does>, og verbet mister s-en.\n3. Nei: <don't> eller <doesn't> + grunnform.", navn: "Husk" },
    { snakk: "**Den mystiske gjesten.** Den ene er en gjest på campingplassen med en hemmelig jobb (tenk på en!). Den andre er Ebbe, og i dag tør han å spørre.\n\n- <Do you work at night?>\n- <Do you use your hands?>\n- <Does your job make people happy?>\n- <Where do you work?>\n\nGjesten svarer med korte svar: <Yes, I do. No, it doesn't.> Gjett jobben på under ti spørsmål.", navn: "Rollespill" }
  ], oppg: [
    O(1, "<Do> eller <does>?\n\na) ______ you like opera? b) ______ Theo snore? c) ______ your friends live here? d) What ______ this word mean?", "a) <Do> b) <Does> c) <Do> d) <does>"),
    O(2, "Skriv at det **ikke** er slik.\n\na) <I drink coffee.> b) <Andre talks a lot.> c) <They have a church.> d) <Maeve is tired.>", "a) <I don't drink coffee.> b) <Andre doesn't talk a lot.> c) <They don't have a church.> d) <Maeve isn't tired.>", { linjer: 4 }),
    O(3, "Her er svarene. Hva var spørsmålene?\n\na) <Tama comes from Wellington.> (Where …) b) <We eat lunch at half past twelve.> (When …) c) <She plays the harp.> (What …)", "a) <Where does Tama come from?> b) <When do you eat lunch?> / <When do we eat lunch?> c) <What does she play?> / <What instrument does she play?>", { linjer: 3 }),
    O(4, "Fire av setningene har feil. Finn dem, og skriv dem riktig.\n\na) <Does he knows you?> b) <Where do they live?> c) <Are you like cheese?> d) <She don't sleep.> e) <Can you help me?> f) <Speak you English?>", "a) <Does he know you?> c) <Do you like cheese?> d) <She doesn't sleep.> f) <Do you speak English?> (b og e er riktige.)", { linjer: 4 }),
    W(4, "Skriv seks spørsmål du vil stille en i filmlaget. Bruk minst fire ulike spørreord, og både <do> og <does>. Bytt med en annen, og svar på hverandres spørsmål som om dere var den personen. Skriv i skriveboka.", 0, "<To Tama: How do you make a monster? What do you do when it breaks? Where do you buy green paint? Does Morris have a mother? Why does he have three eyes? How often do you wash him?>"),
    O(5, "Sammenlign: <Who does Dot call?> og <Who calls Dot?> Hva spør de to setningene om? Hvorfor har den andre ikke <does>?", "Den første: Hvem ringer Dot til? Den andre: Hvem er det som ringer Dot? I den andre er <who> selv den som gjør noe (subjektet). Da står ordene i vanlig rekkefølge, uten <does>.", { linjer: 4 })
  ] },

  { navn: "Det som er over", ferd: ["e5-fortid"], antall: [1, 2, 1, 1, 1], km: "KM13370 KM13360 KM13366", inn: [
    "Ebbe tør fremdeles ikke å snakke engelsk. Men han har begynt å *skrive* engelsk, i en blå notatbok som ingen vet om. Fredag kveld skrev han dette:",
    { f: stranda() },
    Les("No hole", "Fortellingen om *The Thing in the Fjord*, del 3. Fredag 16. april.", `I can't say it in English, but I can write it.

      Yesterday I **looked** at Dolly again. She **was** full of water, and it **was** the third time this week. I **emptied** her with a bucket. It **was** hard work. My arms **were** tired and my boots **were** wet.

      Then I **pulled** her up on the beach and **checked** every plank. I **looked** for a hole. I **looked** for a long time. There **wasn't** a hole.

      I **asked** my dads. They **weren't** very interested. “Rain,” **answered** Lars. But it **didn't** rain yesterday.

      So I **decided** to test her. In the evening I **pushed** Dolly back into the water and **tied** her to the pier. I **touched** the bottom with my hand. It **was** dry. I **waited** until ten o'clock, but nothing **happened**.

      This morning I **hurried** down to the pier. Dolly **was** half full of water again! And there **was** something new. The seat in the middle **was** cracked.

      I think somebody **used** our boat in the night. Somebody very, very heavy. But who climbs into a rowing boat in the dark?

      PS: The boat **smelled** of fish. But it is a fishing boat, so that's OK.`, "empty = tømme; bucket = bøtte; plank = bordplanke; interested = interessert; decide = bestemme seg; tie = knyte fast; touch = ta på; dry = tørr; nothing = ingenting; seat = sete, benk; cracked = sprukket; heavy = tung; smell of = lukte av", { bred: true }),
    Spm(["Hvordan vet Ebbe at båten ikke lekker?", "Han sjekket hver planke og fant ikke noe hull. Bunnen var også tørr til klokka ti om kvelden."], ["Hva tror han har skjedd?", "At noen som er veldig tung, har vært i båten om natta."], ["Hva er nytt ved båten fredag morgen?", "Benken i midten er sprukket."]),
    { tenk: "Hvem eller hva kan det være? Skriv gjettet ditt på engelsk, med ett bevis fra tekstene så langt. Du får vite svaret i kapittel 5.", linjer: 3, svar: "Her finnes det ikke noe fasitsvar ennå. For eksempel: <I think it is a big animal, because the boat smelled of fish.>" },
    "### Én form for alle\n\nEtter alt bryet med <-s> i presens kommer det en god nyhet. I fortid er verbet likt for **alle**: <I waited, she waited, they waited>. De fleste verb får bare <-ed>.",
    { tab: [["Hva slags ord", "Hva du gjør", "Eksempel"], ["De fleste", "legg til <-ed>", "<look → looked>"], ["Slutter på e", "legg til <-d>", "<use → used, decide → decided>"], ["Konsonant + y", "<-ied>", "<empty → emptied, hurry → hurried>"], ["Kort vokal + én konsonant", "doble, så <-ed>", "<stop → stopped, drop → dropped>"]], t: "Mønstrene er de samme som for <-s> og <-ing>. Lærer du dem én gang, får du dem tre ganger. Også her: <open → opened>, med én n." },
    "### Hør forskjellen\n\nEndelsen skrives likt, men den høres ut på tre måter. Stort sett sier du **ikke** e-en.",
    { f: edlyder(), t: "Bare etter t og d får ordet en stavelse til." },
    "### Was og were\n\nVerbet <be> går sine egne veier. Det er det eneste verbet i engelsk med **to** former i fortid.",
    { tab: [["Hvem", "Fortid", "Ikke"], ["<I, he, she, it>", "<was>", "<wasn't>"], ["<you, we, they>", "<were>", "<weren't>"]], t: "Er det snakk om én (men ikke <you>), er det <was>. Ellers er det <were>." },
    { feil: "<We was at the beach.> · <I was play football yesterday.>", rett: "<We **were** at the beach.> · <I **played** football yesterday.> På norsk sier vi «var», og så ligger det nært å sette <was> foran alt. Men har du allerede et verb med <-ed>, trenger du ikke noe mer.", navn: "Cut!" },
    "### Si nei, og spørre\n\nNå kommer <do> tilbake, i fortidsdrakt: **<did>**. Det er likt for alle. Og akkurat som s-en flyttet til <does>, flytter fortiden til <did>. Verbet står igjen i grunnformen.",
    { tab: [["Det skjedde", "Det skjedde ikke", "Skjedde det?"], ["<It rained.>", "<It didn't rain.>", "<Did it rain?>"], ["<They called.>", "<They didn't call.>", "<Did they call?>"], ["<She was tired.>", "<She wasn't tired.>", "<Was she tired?>"]], t: "Siste linje har <be>. Da snur du, og bruker ikke <did>." },
    { eks: "Skriv i fortid: <Theo carries the bucket. He doesn't drop it.>", los: ["<Carries> er verbet <carry>. Konsonant + y gir <-ied>: <Theo carried the bucket.> S-en er borte.", "<Doesn't> blir <didn't>. Verbet etterpå er allerede i grunnform, og det skal det fortsette med: <He didn't drop it.>"] },
    "### Noen få har egne former\n\nNoen av de aller vanligste verbene nekter å følge regelen. Dem lærer du mer om neste år. Disse møter du i denne boka:",
    { tab: [["Nå", "Fortid", "Nå", "Fortid"], ["<go>", "<went>", "<say>", "<said> /sed/"], ["<have>", "<had>", "<see>", "<saw>"], ["<come>", "<came>", "<make>", "<made>"], ["<find>", "<found>", "<think>", "<thought> /thååt/"]] },
    "Tidsordene hjelper deg å høre at noe er over: <yesterday, last week, last night, in 2019>. Ordet <ago> betyr «for … siden», og det står **bak** tida: <two days ago>.",
    Les("When films were silent", "Om de første kinoene.", `A hundred years ago, films were silent. The actors opened and closed their mouths, but there was no sound. The words were on cards between the pictures, and people in the cinema helped each other to read them.

      But the cinema wasn't quiet! A pianist played all the time. She watched the film and followed it with her fingers. When a man chased a thief, she played fast. When two people kissed, she played slowly.

      In 1927 the film “The Jazz Singer” changed everything. For the first time in a long film, people in the cinema listened to an actor's voice. Soon everybody wanted films with sound. The pianists closed their pianos and looked for new jobs.`, "silent = stum, uten lyd; actor = skuespiller; follow = følge; chase = jage; thief = tyv; kiss = kysse; voice = stemme"),
    Spm(["Hvordan fikk publikum vite hva skuespillerne sa?", "Ordene sto på kort mellom bildene."], ["Hvorfor ble det slutt på jobben til pianistene?", "Fordi filmene fikk lyd."], ["Finn fem verb med <-ed> i teksten. Hvilke av dem har en ekstra stavelse når du sier dem?", "For eksempel <opened, closed, helped, played, watched, followed, chased, kissed, changed, listened, wanted, looked>. Bare <wanted> har en ekstra stavelse."]),
    { snakk: "**Yesterday.** Fortell om dagen din i går i ett minutt. Bruk minst seks verb med <-ed>: <I walked … I watched … I played … I helped … I talked … I cleaned …> Den andre holder opp en finger for hvert verb, og spør om én ting til slutt: <Did you …?>", navn: "Screen test" }
  ], oppg: [
    O(1, "<Was> eller <were>?\n\na) The water ______ cold. b) We ______ tired. c) My boots ______ wet. d) I ______ late.", "a) <was> b) <were> c) <were> d) <was>"),
    O(2, "Skriv i fortid.\n\na) <wait> b) <use> c) <stop> d) <carry> e) <play> f) <clean>", "a) <waited> b) <used> c) <stopped> d) <carried> e) <played> f) <cleaned>"),
    O(3, "Anjali skrev loggen for torsdag i en fart. Sett verbene i fortid.\n\na) We ______ (start) at half past eight. b) The seagulls ______ (be) very loud. c) Theo ______ (drop) the clapperboard. d) We ______ (not finish) before four.", "a) <started> b) <were> c) <dropped> d) <didn't finish>"),
    O(3, "Hvordan høres <-ed> ut: /t/, /d/ eller en ekstra stavelse?\n\na) <asked> b) <decided> c) <called> d) <washed> e) <shouted> f) <opened>", "a) /t/ b) ekstra c) /d/ d) /t/ e) ekstra f) /d/"),
    O(4, "Rett feilene.\n\na) <Did you watched the film?> b) <We didn't was there.> c) <She was walk home.> d) <It happened ago three days.>", "a) <Did you watch the film?> b) <We weren't there.> c) <She walked home.> d) <It happened three days ago.>", { linjer: 4 }),
    W(4, "Skriv en side i din egen notatbok om noe rart som skjedde. Det kan være sant eller oppdiktet. Minst åtte setninger, og minst seks verb i fortid. Slutt med et spørsmål. Skriv i skriveboka.", 0, "<Last night I was alone in the kitchen. The radio was off. Suddenly it started to play music. I turned it off, but it started again. I looked under the table and behind the door. Nobody was there. Then I noticed our cat. She was on the sofa, and the remote control was under her foot. She looked very pleased. Does she like jazz?>"),
    W(5, "Skriv om <When films were silent> så den handler om noe annet som var annerledes før i tida: telefoner, skoler, vintrer eller leker. Spør gjerne en voksen først. Bruk <ago, there was/were> og <didn't have>.", 0, "<Forty years ago, people didn't have phones in their pockets. The telephone was on the wall in the hall, and everybody listened when you talked. My aunt walked to the phone box when she wanted to talk to her boyfriend. When nobody answered, she tried again the next day.>")
  ] }
], sam: [
  "Vaner: <I sing, she sing**s**>. Bare <he, she, it> får <-s>. Husk <-es> etter s-lyder, og <-ies> etter konsonant + y.",
  "Akkurat nå: <am/is/are> + <-ing>. Alltid to ord: <She is singing.>",
  "Spørsmål og nei: <Do you …? Does she …? I don't … She doesn't …> S-en flytter til <does>.",
  "<Am, is, are> og <can> trenger ikke <do>: <Are you …? Can she …?>",
  "Ferdig: <-ed> for alle. <Was> for én, <were> for flere og for <you>.",
  "Nei i fortid: <didn't> + grunnform. <It didn't rain.>",
  "Skrivemåten følger samme mønster i alle tre: stum e faller bort eller får bare <-d>, kort vokal gir dobbel konsonant, og y blir til i."
], samf: klar(2, ["What do you usually do after school?", "Look out of the window. What is happening?", "Ask a friend three questions with “do” or “does”.", "What did you do yesterday? Say four things.", "Ebbe looked at Dolly on Friday morning. What was wrong?"]) }
  ]);
}];
