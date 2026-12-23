/* Engelsk 5, kapittel 5. Tegningene og hjelperne kommer fra engelsk-5.js (BOKER["engelsk-5"].verktoy()). */
BOKER["engelsk-5"].mer = [...(BOKER["engelsk-5"].mer || []), () => {
  const { FJORD, GUL, FAG, GRONN, MORK, GRAA, ROD, p, s, c, el, r, g, tx, klipp, fig, jolle, morris, boks, ordhjelp, Les, Spm, ark, klar, O, W, ut } = BOKER["engelsk-5"].verktoy();
  const strimmel = (x, y, l, b = 150, h = 92) => r(x - 14, y - 22, l.length * (b + 12) + 16, h + 44, "#141821", 4) + [...Array(Math.floor((l.length * (b + 12) + 6) / 26))].map((_, i) => r(x - 6 + i * 26, y - 15, 13, 9, "#e9e4d6", 2) + r(x - 6 + i * 26, y + h + 6, 13, 9, "#e9e4d6", 2)).join("") + l.map((q, i) => g(x + i * (b + 12), y, 1, klipp(r(0, 0, b, h, "#000"), q(b, h)))).join("");
  const vannrute = (inni, tid = "dag") => (b, h) => r(0, 0, b, h, tid === "natt" ? "#16323e" : "#a7cfd6") + r(0, h * .5, b, h * .5, tid === "natt" ? "#0c232c" : FJORD) + inni;
  const aapning = () => fig(1000, 500, r(0, 0, 1000, 500, "#3b4250") + r(0, 330, 1000, 170, "#7b573a") + r(0, 330, 1000, 10, "#8f6a49")
    + r(600, 40, 340, 214, "#141821", 12) + g(616, 56, 1, klipp(r(0, 0, 308, 182, "#000", 4), r(0, 0, 308, 182, "#0e2c37") + p("M0 60C60 48 120 72 180 58C230 48 270 66 308 56V182H0Z", "#1d4a59") + g(84, 150, .56, morris({ stovler: false })) + [[190, 84, 11], [214, 104, 7], [204, 60, 8], [230, 76, 5]].map(([x, y, q]) => c(x, y, q, "none", 'stroke="#cfe8ee" stroke-width="2.4"')).join("") + tx(292, 26, "TAKE 9", { s: 17, f: "#fff", a: "end" }))) + r(752, 254, 36, 60, "#141821") + r(696, 312, 148, 18, "#141821", 6)
    + g(24, 126, 1, "") + strimmel(38, 60, [vannrute(g(76, 60, .3, jolle({ vann: true }))), vannrute([[60, 60, 9], [80, 44, 7], [98, 62, 6], [72, 26, 5]].map(([x, y, q]) => c(x, y, q, "none", 'stroke="#fff" stroke-width="2.4"')).join("")), vannrute(tx(75, 74, "BONG", { s: 24, f: "#8fd0d8", v: 850 }), "natt")]) + strimmel(38, 212, [(b, h) => r(0, 0, b, h, "#e8d7ae") + [[20, 30], [52, 56], [84, 26], [112, 60], [128, 32], [34, 74], [92, 78]].map(([x, y], i) => p(`M${x - 13} ${y + 8}Q${x} ${y - 16} ${x + 13} ${y + 8}Z`, i % 2 ? "#7b8ca0" : "#5a6b80") + s(`M${x} ${y + 7}V${y - 5}M${x - 6} ${y + 7}L${x - 3} ${y - 2}M${x + 6} ${y + 7}L${x + 3} ${y - 2}`, "#fff9", 1.4)).join(""), (b, h) => r(0, 0, b, h, "#cdd8d2") + r(28, 20, 94, 54, "#fff8e2", 2) + s("M28 20L75 52L122 20", "#c9b88a", 2) + tx(75, 68, "WHOSE?", { s: 15 }), (b, h) => r(0, 0, b, h, "#3b4250") + tx(75, 66, "?", { s: 58, f: GUL, v: 850 })])
    + g(150, 392, 1, r(0, 0, 200, 78, "#28518c", 6, 'transform="rotate(-5)"') + r(14, 12, 172, 54, "#f6f1e6", 3, 'transform="rotate(-5)"') + s("M26 24l140 -12M27 38l120 -10M28 52l134 -12", "#8d9bb0", 2.4)) + g(470, 398, 1, c(0, 40, 21, "none", `stroke="${ROD}" stroke-width="9"`) + c(52, 48, 21, "none", `stroke="${ROD}" stroke-width="9"`) + p("M12 24L86 -26L92 -16L22 36Z", "#c9cfd8") + p("M44 30L2 -40L12 -44L58 26Z", "#aeb6c2") + c(34, 14, 5, MORK)) + g(690, 372, 1, el(60, 86, 74, 12, "#5b3f29") + p("M14 22H106L98 80Q60 94 22 80Z", "#f6f1e6") + s("M104 34C132 30 132 66 100 62", "#f6f1e6", 9) + el(60, 22, 46, 10, "#8a5a2c")), "Klipperommet: en skjerm med monsteret Morris og bobler bak det, og to filmstrimler med en båt full av vann, bobler, ordet BONG, tomme skjell, en konvolutt der det står WHOSE, og et spørsmålstegn. På bordet ligger ei saks og ei blå notatbok.", 1000);
  const lag3 = () => fig(900, 250, [["PÅ linja", "Svaret står der.\nPek på det.", "Where is the\ncutting room?", FJORD, 0], ["MELLOM linjene", "Teksten gir spor.\nDu tenker resten.", "How does Dot\nfeel?", FAG, 1], ["BAK linjene", "Svaret er i deg.\nHva mener du?", "What would\nyou do?", GRONN, 2]].map(([a, b, d, f, i]) => { const x = 6 + i * 299; return r(x, 4, 290, 242, "#fdf8ee", 12, `stroke="${f}" stroke-width="3"`) + r(x, 4, 290, 48, f, 12) + r(x, 34, 290, 18, f) + tx(x + 145, 37, a, { s: 23, f: "#fff" }) + b.split("\n").map((t, j) => tx(x + 145, 92 + j * 28, t, { s: 21, v: 600 })).join("") + r(x + 24, 142, 242, 86, "#fff", 10) + d.split("\n").map((t, j) => tx(x + 145, 178 + j * 28, t, { s: 21, f, v: 750 })).join(""); }).join(""), "Tre slags spørsmål: på linja, mellom linjene og bak linjene.", 760);
  const avsnitt = t => `<p style="margin:0">${T(`{en:${t}}`)}</p>`;
  const faktakort = l => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:.7em">${l.map(([a, b, t]) => boks(`<p style="margin:0 0 .3em"><b style="font-family:var(--bhode);font-size:1.12em">${T(`{en:${a}}`)}</b> <span style="color:#566074">${b}</span></p>${avsnitt(t)}`)).join("")}</div>`;
  const sporskjema = l => { const th = 'style="border:1px solid var(--strek);background:var(--fl);padding:.25em .4em;font-family:var(--bhode);font-size:.8em"', td = 'style="border:1px solid var(--strek);padding:.28em .6em"'; return `<table style="width:calc(100% - 3px);border-collapse:collapse;margin:.3em 1px"><tr><th ${th}></th>${["grey seal", "basking shark", "killer whale", "walrus"].map(q => `<th ${th}>${T(`{en:${q}}`)}</th>`).join("")}</tr>${l.map(q => `<tr><td ${td}>${T(`{en:${q}}`)}</td>${"1234".split("").map(() => `<td ${td}></td>`).join("")}</tr>`).join("")}</table>`; };
  const kildekort = l => `<div style="display:grid;gap:.6em">${l.map(([a, b, t, f]) => `<div style="display:flex;gap:.8em;break-inside:avoid;border:1.5px solid ${f};border-radius:.5em;padding:.5em .9em .55em .7em;background:var(--kort)"><b style="flex:none;width:1.7em;height:1.7em;line-height:1.7em;text-align:center;border-radius:50%;background:${f};color:#fff;font-family:var(--bhode)">${a}</b><div><b style="font-family:var(--bhode);font-size:.9em">${T(`{en:${b}}`)}</b><p style="margin:.1em 0 0">${T(`{en:${t}}`)}</p></div></div>`).join("")}</div>`;
  const kilder = () => kildekort([["A", "SeaMonster_99, a comment under a video", "“It's 20 metres long and it eats dogs!!! My cousin's friend took a photo, but then he lost his phone. Share this before they delete it!”", ROD], ["B", "The Monster Shop, an advert", "“The Skjellvika Monster is REAL! Everybody is talking about it. Buy the T-shirt today, only 249 kroner. Tomorrow it may be too late.”", "#8a6a1c"], ["C", "Dr Ingrid Moe, marine biologist, in an interview", "“I have not seen the animal myself. But I have listened to the sound, and I have measured the hair. Both of them fit a walrus. I don't know how it came here, and I can't say how old it is.”", GRONN]]);
  const treff = () => kildekort([["1", "WALRUS QUIZ!!! · funfunquiz · advert", "“How heavy is a walrus? You will NOT believe the answer! Click here and win a phone.”", ROD], ["2", "Walrus · Arctic Animal Museum · updated this year", "“A big male can weigh more than 1,000 kilos. The females are smaller. Written by the biologists at the museum.”", GRONN], ["3", "Ask Anybody · question page", "“My uncle saw a walrus once. He thinks it was about five tonnes. Or maybe six.”", "#8a6a1c"], ["4", "Journal of Polar Science · 31 pages", "“Estimating body mass in Atlantic walruses from aerial photographs: methods and results.”", FJORD]]);
  const apostrof = () => fig(900, 150, [["IT IS", "IT", "S", "i"], ["DO NOT", "DON", "T", "o"], ["WE ARE", "WE", "RE", "a"], ["I WILL", "I", "LL", "wi"]].map(([a, b, d, u], i) => { const x = 8 + i * 224; return r(x, 6, 212, 138, i % 2 ? "#eef4f5" : "#fdf8ee", 12) + tx(x + 106, 44, a.toLowerCase().replace(/^i\b/, a === "I WILL" ? "I" : "i"), { s: 25, f: GRAA, v: 650 }) + s(`M${x + 106} 56v18m-7 -7l7 8l7 -8`, GRAA, 3) + `<text x="${x + 106}" y="116" text-anchor="middle" font-size="38" font-weight="800" fill="${MORK}">${a === "I WILL" ? "I" : b.toLowerCase()}<tspan fill="${FAG}">'</tspan>${d.toLowerCase()}</text>`; }).join(""), "it is blir it's, do not blir don't, we are blir we're, I will blir I'll.", 760);
  const trappa = () => fig(900, 240, r(0, 0, 900, 240, "#eef4f5") + [["1", "Three words", "tenk", FJORD], ["2", "Take one", "skriv i vei", "#8a6a1c"], ["3", "Two stars\nand a wish", "la noen lese", GRONN], ["4", "Take two", "gjør det bedre", FAG]].map(([n, a, b, f], i) => { const x = 20 + i * 218, y = 150 - i * 34; return r(x, y, 206, 240 - y, f, 6) + c(x + 34, y - 26, 21, f) + tx(x + 34, y - 18, n, { s: 25, f: "#fff" }) + a.split("\n").map((t, j) => tx(x + 103, y + 32 + j * 25, t, { s: 23, f: "#fff" })).join("") + tx(x + 103, y + 32 + a.split("\n").length * 25 + 2, b, { s: 18, f: "#ffffffd0", v: 550 }); }).join(""), "Fire trappetrinn: tre ord, take one, two stars and a wish, take two.", 760);
  const limet = () => fig(900, 262, [["and", "legger til", "I ate the soup", "I drank the tea.", FJORD], ["but", "snur om", "I ate the soup", "I'm still hungry.", ROD], ["because", "grunnen", "I ate the soup", "I was cold.", GRONN], ["so", "det som følger", "I was cold,", "I ate the soup.", "#8a6a1c"], ["or", "velg én", "Do you want soup", "do you want bread?", FAG]].map(([l, b, u, v, f], i) => { const y = 4 + i * 52; return r(4, y, 892, 46, i % 2 ? "#fdf8ee" : "#f4f1ea", 8) + tx(300, y + 31, u + (l === "but" ? "," : ""), { s: 22, a: "end", v: 600 }) + r(314, y + 5, 128, 36, f, 18) + tx(378, y + 31, l, { s: 23, f: "#fff" }) + tx(456, y + 31, v, { s: 22, a: "start", v: 600 }) + tx(882, y + 30, b, { s: 18, a: "end", f, v: 700 }); }).join(""), "and legger til, but snur om, because gir grunnen, so sier hva som følger, or lar deg velge.", 760);
  return ut([
{ navn: "The cutting room", f: aapning(), laer: ["Finne svar som står i teksten, og svar som gjemmer seg mellom linjene", "Lese faktatekster raskt og finne akkurat det du trenger", "Spørre: Hvem sier dette, og hvordan vet de det?", "Stor bokstav, apostrof og ordene som nesten alle skriver feil", "Planlegge, skrive og forbedre dine egne tekster"], inn: [
  "Når en film er tatt opp, er den ikke ferdig. Den er en haug med biter. I klipperommet, <the cutting room>, blir bitene sett på om igjen og om igjen. Noen kastes. Noen flyttes. Og av og til oppdager noen noe i bakgrunnen som ingen så da det skjedde.\n\nÅ lese og skrive er omtrent som å klippe. Du ser etter, du leter, du flytter, og du prøver på nytt. Regissører sier <Take two!> uten å bli flaue. Det kan du også gjøre.",
  { gjor: "Før du leser videre: Lag en liste over alt det rare som har skjedd i Skjellvika. Bla tilbake hvis du må. Skriv på engelsk, bare stikkord: <water in Dolly, …> Hvor mange spor finner du? Ta vare på lista. Du får bruk for den i dette kapitlet.", navn: "Take two: Gå gjennom sporene" }
], del: [
  { navn: "Les som en detektiv", ferd: ["e5-lesing"], km: "KM13363 KM13362", antall: [1, 0, 0, 0, 1], inn: [
    { tab: [["Når", "Hva gjør du?", "Spør deg selv"], ["**Før**", "Se på tittel, bilder og hva slags tekst det er.", "<What is this about? What do I know already?>"], ["**Mens**", "Les hele. Ikke stopp ved hvert ukjent ord.", "<Who? Where? What is happening?>"], ["**Etter**", "Les en gang til. Nå leter du.", "<How do I know that? Where does it say so?>"]], t: "Tre runder er raskere enn én runde med ordbok i den andre hånda." },
    Les("What the camera saw", "Fortellingen om *The Thing in the Fjord*, del 6. Torsdag 22. april.", `It is raining. The film team is sitting in the cutting room. The cutting room is really the campsite laundry, so there is one table, one big screen and two washing machines.

      “Tomorrow is our last day,” says Dot. “And we don't have an ending.”

      Nobody has a good idea. Captain Elisapee isn't there. She is in town to buy a new part for her engine.

      “Let's look at take nine again,” says Anjali.

      Morris comes closer and closer. Amara lifts her lamp. Behind Morris, the bubbles come up.

      “Stop!” says Ebbe.

      It is only one word, but everybody turns round.

      “Can you go back? And … make it bigger?”

      Anjali goes back. She makes the picture bigger. Under the water, behind Morris, there are two long white lines.

      “That's only the light,” says Theo.

      “Light isn't as straight as that,” says Anjali. “And what is this?” Above the white lines there is something that looks like an old broom.

      One of the washing machines stops. It is very quiet.

      “Water in the boat,” says Elle, and she counts on her fingers. “Shells. Bubbles. A bell. A hair. And now a broom.”

      “I was in that water,” says Yasmin slowly. “My FEET were in that water.”

      Dot takes off her glasses. She cleans them for a long time. “I only write about monsters,” she says at last, “because I don't believe in them.”

      Then the door opens. It is Lars, and he is wet from top to toe.

      “It's Dolly!” he says. “She's gone!”

      They run down to the pier in the rain. At the end of the rope there is no boat. They look down. The water is clear, and there she is: a small white boat on the bottom of the sea.

      And from the pier, a thin line of bubbles is moving slowly away.`, "laundry = vaskerom; washing machine = vaskemaskin; ending = slutt; part = del; engine = motor; straight = rett; broom = kost; count = telle; at last = til slutt; from top to toe = fra topp til tå; rope = tau; clear = klart; bottom = bunn"),
    "### Tre slags svar\n\nNoen spørsmål kan du svare på med fingeren: Du peker på setningen der svaret står. Andre svar står ikke noe sted, men teksten gir deg spor. Og noen svar finnes bare i hodet ditt.",
    { f: lag3(), t: "Skriv svaret, og si hvor du fant det: <It says so here. / I think so because … / In my opinion …>" },
    { eks: "Er Dot sikker på at det ikke finnes noe monster?", los: ["Står det i teksten? Hun *sier* at hun ikke tror på monstre.", "Se på hva hun *gjør*: <She cleans them for a long time.> Hun trenger tid. Hun ser ikke på de andre.", "Tenk: Hvorfor bruker folk lang tid på å pusse briller? Ofte fordi de er usikre og ikke vil vise det.", "Svar: Nei, hun er ikke så sikker lenger. <I think so because she cleans her glasses for a long time.>"] },
    Spm(["Hvor er klipperommet egentlig? (På linja)", "I vaskerommet på campingplassen (<the campsite laundry>)."], ["Hvilke spor teller Elle opp? (På linja)", "Vann i båten, skjell, bobler, ei klokke, et hår og en kost."], ["Hvorfor sier Yasmin <My FEET were in that water>? (Mellom linjene)", "Hun skjønner at hun sto ute i vannet mens det var noe stort like bak henne. Hun blir redd."], ["Hvem kunne kanskje ha hjulpet dem, men er ikke der? Hvorfor tror du det? (Mellom linjene)", "Kaptein Elisapee. Hun kan mye om havet, og båten hennes har navn etter et dyr."], ["Hva ville du gjort hvis du så den siste boblerekka? (Bak linjene)", "Ditt eget svar."]),
    "### Når du møter et ukjent ord\n\nVoksne som leser på engelsk, møter også ord de ikke kan. De slår nesten aldri opp. De gjør dette:",
    { regel: "1. **Les videre** til punktum. Ofte forklarer resten av setningen ordet.\n2. **Se på ordet.** Likner det på noe? Er det satt sammen av to? <Wash + ing + machine>.\n3. **Gjett** hva slags ord det må være: en ting, noe man gjør, noe man er?\n4. **Er det viktig?** Hvis ikke: glem det. Hvis ja: slå opp.", navn: "Fire forsøk" },
    { eks: "Hva betyr *famished* i <Tama had no breakfast. He was so famished that he ate six sandwiches>?", los: ["Setningen før sier at han ikke har spist frokost.", "<So … that> betyr «så … at», og han spiste seks smørbrød. Ordet må fortelle hvordan han *var*.", "Da passer «sulten». <Famished> betyr skrubbsulten. Du klarte det uten ordbok."] },
    { snakk: "**Fortell videre.** Velg ei bok, en film, en serie eller et spill du liker. Fortell om historien på ett minutt uten å røpe slutten: <It's about a … who … The problem is that … I like it because … You should read it if you like …> Den som lytter, stiller to spørsmål og sier til slutt: <I'd like to read it / It's not for me, because …>", navn: "To og to" },
    "### Begynnelsen på en berømt bok\n\nDette er starten på ei av verdens mest solgte barnebøker. Beatrix Potter skrev den først som et brev til en gutt som var syk. Flere bokforlag sa nei, så hun trykte den selv.",
    Les("The Tale of Peter Rabbit", "Av Beatrix Potter, 1902. De første sidene.", `Once upon a time there were four little Rabbits, and their names were – Flopsy, Mopsy, Cotton-tail, and Peter.

      They lived with their Mother in a sand-bank, underneath the root of a very big fir-tree.

      “Now, my dears,” said old Mrs. Rabbit one morning, “you may go into the fields or down the lane, but don't go into Mr. McGregor's garden: your Father had an accident there; he was put in a pie by Mrs. McGregor.”

      “Now run along, and don't get into mischief. I am going out.”

      Then old Mrs. Rabbit took a basket and her umbrella, and went through the wood to the baker's. She bought a loaf of brown bread and five currant buns.

      Flopsy, Mopsy, and Cotton-tail, who were good little bunnies, went down the lane to gather blackberries:

      But Peter, who was very naughty, ran straight away to Mr. McGregor's garden, and squeezed under the gate!`, "once upon a time = det var en gang; root = rot; fir-tree = gran; may = her: får lov til; lane = smal vei; pie = pai; mischief = ugagn; took = tok; went = gikk; bought = kjøpte; currant buns = rosinboller; gather = plukke; naughty = ulydig; squeeze = presse seg"),
    Spm(["Hva skjedde med faren til kaninene?", "Han ble puttet i en pai av Mrs. McGregor."], ["Potter forteller det grusomste i hele historien helt rolig, midt i en setning. Hvorfor tror du hun gjør det?", "For eksempel fordi det blir både morsomt og litt skummelt, og fordi mora vil si det uten å skremme for mye."], ["Hva tror du skjer på neste side? Hva får deg til å tro det?", "Peter kommer nok til å møte Mr. McGregor. Advarselen til mora er et spor."])
  ], oppg: [
    O(2, "Gjett hva de merkede ordene betyr. Skriv hva som hjalp deg.\n\na) <It was **pouring** down, and in two minutes we were wet to the skin.> b) <The baby is asleep, so please **tiptoe** past the door.> c) <The dog **wagged** its tail when it saw me.>", "a) øsregne: De ble våte til skinnet på to minutter. b) gå på tå: Babyen sover, og ordet inneholder <toe>. c) logret: Det er noe en glad hund gjør med halen.", { linjer: 3 }),
    O(3, "Les, og skriv P (på linja), M (mellom linjene) eller B (bak linjene) ved hvert spørsmål: <Mum looks at the clock. She looks at the door. The soup is getting cold.>\n\na) Hva blir kaldt? b) Hvordan har mamma det? c) Hva burde den som er sen, ha gjort?", "a) P (suppa) b) M (hun er urolig eller irritert, for hun ser på klokka og døra) c) B, for eksempel ringt og sagt fra"),
    O(4, "Les, og svar på det som ikke står der: <Theo comes home. His shoes are wet, his jumper is on inside out, and there is a fish in his pocket. “How was your quiet afternoon with a book?” asks Dot. “Very nice,” says Theo.>\n\na) Hvor har Theo vært? b) Tror Dot på ham? Hvordan vet du det?", "a) Ved sjøen, og sannsynligvis uti. b) Nei. Hun spør om boka, men hun kan jo se de våte skoene og fisken. Hun erter ham.", { linjer: 4 }),
    W(5, "Skriv en liten scene på engelsk der en person er sint, redd eller forelsket, uten å bruke noen av de ordene. Leseren skal se det på det personen *gjør*. Skriv i skriveboka, og la noen gjette.", 0, "<Mia puts her cup on the table. It makes a loud sound. “It's fine,” she says. She doesn't look at him. “It's only my birthday.” Then she closes the door, not very quietly.> (Hun er sint og skuffet.)")
  ] },

  { navn: "Hvem er The Thing?", ferd: ["e5-fakta"], km: "KM13363 KM13362 KM13365", antall: [1, 0, 0, 0, 1], inn: [
    "Elle har hentet ei bok om havdyr. Hun leser ikke for å kose seg. Hun *leter*.",
    { tab: [["Måte", "Slik gjør du", "Når bruker du det?"], ["**Skumme** <(skim)>", "La øynene gli over. Se på overskrifter og bilder.", "Hva handler teksten om?"], ["**Lete** <(scan)>", "Let etter ett ord eller ett tall. Hopp over resten.", "Hvor stor er den?"], ["**Lese nøye**", "Les hver setning. Noter.", "Du skal lære noe."]] },
    { f: faktakort([["Grey seal", "havert", "Grey seals live on both sides of the North Atlantic. A big male can be more than two metres long and weigh up to 300 kilos. They eat fish, squid and crabs. They swallow small fish whole. Their whiskers are long, thin and easy to bend. Grey seals sleep on rocks, or in the water with only their nose above it. On land they moan and howl like bad singers."], ["Basking shark", "brugde", "The basking shark is the second biggest fish in the world. It is often eight metres long. It swims slowly with its mouth open and eats plankton, tiny animals in the water. Its teeth are only a few millimetres long. It is a fish, so it doesn't need to come up for air, and it can't rest on land. It has no hair at all."]]) },
    { f: faktakort([["Killer whale", "spekkhogger", "The killer whale is really the biggest dolphin in the world. It can be eight metres long and weigh more than six tonnes. In Norway killer whales often hunt herring. They work together and have big, strong teeth. They live in family groups and talk to each other with clicks and whistles. A killer whale can't rest on land."], ["Walrus", "(finn det norske ordet selv)", "Walruses live in the Arctic. A big male can weigh as much as a car. Walruses eat thousands of clams in one meal. They suck out the soft part and leave the empty shells on the sea floor. Both males and females have two long tusks. They have hundreds of stiff whiskers. They climb up on ice, rocks and other things to sleep. In winter and spring the males sing under water. They knock, and they make a sound like a bell."]]) },
    { f: ordhjelp("squid = blekksprut; swallow = svelge; whiskers = værhår; moan = stønne; howl = ule; plankton = plankton, bitte små dyr og planter i sjøen; herring = sild; hunt = jakte på; clicks and whistles = klikk og plystring; clams = skjell; suck = suge; tusks = støttenner; stiff = stiv; the Arctic = Arktis; tonne = tonn", { bred: true }) },
    { tenk: "**Løs gåten.** Skriv et kryss når dyret passer med sporet. Hvilket dyr har kryss på alle linjene?", f: sporskjema(["thousands of empty shells", "two long white lines", "a hair as stiff as plastic", "knocks and a sound like a bell", "it sleeps on boats and piers", "it can sink a rowing boat"]), svar: "<Walrus>, hvalross, får kryss på alle. Haverten kan også ligge på ei brygge, men den har tynne værhår som bøyer seg lett, spiser fisk og har ikke støttenner. Brugda og spekkhoggeren kommer aldri opp for å hvile. (Tung nok til å senke en robåt er alle fire.)" },
    { tenk: "Lag setningen som forklarer hvordan du vet det: <I think The Thing is a … because …>", linjer: 2, svar: "<I think The Thing is a walrus because walruses eat clams, have two long tusks and make a sound like a bell.>" },
    "Skrev du ned svaret? Bra. Nå kan du lese hva som skjedde.",
    Les("I know that song", "Fortellingen om *The Thing in the Fjord*, del 7. Fredag 23. april.", `It is the last day. The sun is shining, and there is almost no wind. Captain Elisapee is back, and Dot has made her the cup of tea that she promised.

      “You must listen to this,” says Andre, and he gives her the headphones.

      *Knock. Knock. Knock-knock-knock. BONG.*

      Captain Elisapee puts down her cup. She listens for a long time. Then she starts to laugh, and she laughs until she has to dry her eyes.

      “That's no monster,” she says. “I know that song! My grandfather and I listened to it through the bottom of his boat. That's *aiviq*.”

      “Like … your boat?” says Ebbe.

      “Like my boat! In English it's a walrus. A young male, I think. He's singing for the girls. But there are no girls here, poor boy. He is very far from home.”

      “A walrus!” shouts Yasmin. “*En HVALROSS!*”

      Everybody is talking at the same time now. The shells! The hair! The seat in Dolly!

      “Of course he needs a bed,” says Elle. “And Morris was the softest bed in the fjord.”

      “Where is Amara?” asks Ebbe.

      It is suddenly quiet. Dot looks at her watch. “She's on the floating pier,” she says. “She wanted to practise alone.”

      Ebbe looks out of the window. Amara is standing with her back to the sea, reading from her script. Behind her there is a big brown rock. There was no rock there yesterday.

      The rock opens one eye.

      Ebbe runs. Yasmin isn't with him. Nobody can say it for him. He stops where the beach begins, fills his lungs and shouts louder than he has ever shouted in his life.

      “AMARA! DON'T RUN! WALK SLOWLY! THERE'S A WALRUS BEHIND YOU!”

      Amara turns her head very, very slowly. The walrus looks at her. Then he sneezes.

      One step. Two steps. Ten steps. When she reaches the beach, her knees are talking.

      “Ebbe,” she says. “You shouted. In English.”

      “Yes,” says Ebbe. “I noticed.”

      “Nobody goes any closer,” says Captain Elisapee behind them. “He is tired, and that is his bed. We are the guests here.”

      “Anjali,” whispers Dot. “Please tell me that you're filming.”

      “From here,” whispers Anjali. “With the very long lens.”`, "promise = love; bottom = bunn; male = hann; poor boy = stakkars gutt; far from home = langt hjemmefra; floating pier = flytebrygge; practise = øve; script = manus; fill his lungs = fylle lungene; sneeze = nyse; reach = nå fram til; notice = legge merke til; guests = gjester; lens = linse"),
    Spm(["Hvordan kjenner Elisapee igjen lyden?", "Hun hørte den gjennom bunnen av båten til bestefaren sin da hun var liten."], ["Hvorfor synger hvalrossen?", "Den er en ung hann som synger for hunnene. Men det er ingen av dem der."], ["Hva er spesielt med at det er Ebbe som roper?", "Han har vært stille på engelsk hele tida, og Yasmin er ikke der til å hjelpe. Nå er det han som må si det, og han gjør det."], ["Hva mener forfatteren med <her knees are talking>? Hvor har du møtt det før?", "Knærne skjelver av redsel. Måka sier det samme til kaptein Nell i manuset."]),
    { visste: "Hvalrosser lever ved Svalbard, men av og til svømmer en av dem helt ned til fastlandet. Sommeren 2022 sov hvalrossen Freya i småbåter langs kysten, og flere av dem sank. Mange gikk altfor nær for å ta bilder. Til slutt ble hun avlivet, fordi myndighetene mente at det kunne gå galt. Derfor: Ser du et stort, vilt dyr som hviler, så hold god avstand, hold hunden i bånd og si fra til en voksen. Dyret trenger ro, ikke bilder.", navn: "Behind the scenes" },
    "### Hvem sier det?\n\nMens Skjellvika lurte på hva som var i fjorden, begynte folk å skrive om det. Her er tre tekster. Alle vil at du skal tro på dem. Men de kan ikke ha rett alle sammen.",
    { f: kilder() },
    { tab: [["Spør", "Fordi"], ["<Who says it?>", "Har personen navn? Vet vedkommende noe om saken?"], ["<How do they know?>", "Så de det selv? Har de målt, eller bare hørt om det?"], ["<What do they want?>", "Vil de forklare noe, eller vil de selge noe eller få klikk?"], ["<Do others say the same?>", "To kilder som ikke kjenner hverandre, er bedre enn én."]] },
    { tenk: "Hvilken av de tre ville du brukt i en skoletekst? Gi to grunner. Hva kan være sant i de to andre?", linjer: 3, svar: "Den fra havforskeren: Hun har navn og kunnskap, hun sier hvordan hun vet det, og hun sier fra om det hun ikke vet. I de to andre er det sant at det er noe stort i fjorden, men resten er overdrevet eller laget for å selge." },
    "### Velg kilde til *din* tekst\n\nElle skal skrive et faktakort om hvalrossen. Hun søker på <How much does a walrus weigh?> og får fire treff. En god kilde må være til å stole på. Men den må også passe til det *du* skal bruke den til. Kan du ikke lese den, hjelper den deg ikke.",
    { f: treff(), t: "Fire treff. Sidene er oppdiktet, men slike finnes det mange av." },
    { tenk: "Hvilket treff bør Elle velge til faktakortet? Forklar hvorfor hun ikke velger de tre andre.", linjer: 4, svar: "Treff 2: Det er skrevet av folk som kan noe om dyret, det er nytt, og det er lett å forstå. Treff 1 vil bare ha klikk. Treff 3 er en onkel som gjetter. Treff 4 er sikkert til å stole på, men altfor vanskelig til et faktakort i femte klasse." }
  ], oppg: [
    O(1, "Let i de fire faktatekstene. Skriv bare svaret.\n\na) Hva heter spekkhogger på engelsk? b) Hvilket dyr er en fisk? c) Hvor mye kan en havert veie? d) Hva spiser hvalrossen?", "a) <killer whale> b) <the basking shark>, brugda c) <up to 300 kilos> d) <clams>, skjell", { linjer: 4 }),
    O(2, "Sant eller usant? Rett de som er usanne, på engelsk.\n\na) <The killer whale is a big fish.> b) <Only male walruses have tusks.> c) <A basking shark eats very small animals.> d) <A grey seal can sleep in the water.>", "a) Usant: <The killer whale is a dolphin.> b) Usant: <Both males and females have tusks.> c) Sant. d) Sant.", { linjer: 3 }),
    O(3, "Du leser om brugda i to gode kilder. Den ene sier <It is often eight metres long.> Den andre sier <It can be up to twelve metres long.>\n\na) Kan begge ha rett? Forklar. b) Hvordan kan du skrive det i din egen tekst, på engelsk?", "a) Ja. <Often> sier hva som er vanlig, og <up to> sier hvor stor den aller største kan bli. b) For eksempel: <The basking shark is often eight metres long, but the biggest ones can be twelve metres.>", { linjer: 4 }),
    O(4, "Hvilke spørsmål bør du stille før du tror på dette? Skriv minst tre på engelsk: <Scientists say that children who eat chocolate every day are better at English.>", "For eksempel: <Who are the scientists? How many children did they ask? Who paid for it? Is it a chocolate company? Do other people say the same?>", { linjer: 4 }),
    W(5, "Skriv et faktakort om et dyr du liker, på samme måte som i boka. Minst sju setninger: hvor det lever, hvor stort det er, hva det spiser, og noe få vet. Bruk minst to kilder. Skriv nederst hvilke, og hvorfor du valgte akkurat dem. Bruk skriveboka.", 0, "<The puffin lives by the sea in the north. It is about 30 centimetres long. It eats small fish. It can carry many fish in its beak at the same time. Puffins make their nests in holes in the ground. In winter they live far out at sea. In spring their beaks get bright colours. Sources: a bird book from the library and the website of a zoo. I chose them because people who work with animals wrote them.>")
  ] },

  { navn: "Små prikker, store bokstaver", ferd: ["e5-staving"], km: "KM13360 KM13359", inn: [
    "Yasmin skriver raskere enn hun tenker. *Fjordposten* skal ut mandag, og artikkelen om hvalrossen er ferdig på elleve minutter. Den er full av gode ord. Den er også full av feil. Hun vet det selv: «Jeg retter etterpå. Først må det *ut*.»\n\nDet er en god måte å jobbe på, så lenge du husker etterpå.",
    "### Stor bokstav: mer enn på norsk\n\nEngelsk bruker stor bokstav på mange ord som er små på norsk.",
    { tab: [["Stor bokstav på engelsk", "Eksempel", "Norsk"], ["dager og måneder", "<on Monday, in April>", "på mandag, i april"], ["språk og folk", "<She speaks Norwegian. He is Jamaican.>", "norsk, jamaicansk"], ["«jeg», alltid", "<Theo and I>", "Theo og jeg"], ["tittel foran navn", "<Mr Hussain, Captain Nell, Grandma>", "kaptein Nell"], ["høytider", "<Christmas, Easter, Eid>", "jul, påske, id"], ["viktige ord i titler", "<The Thing in the Fjord>", "bare det første"]], t: "Årstidene er små på begge språk: <spring, summer, autumn, winter>." },
    { feil: "<on friday i spoke english with a canadian captain>", rett: "<On **F**riday **I** spoke **E**nglish with a **C**anadian captain.> Fem store bokstaver og ett punktum.", navn: "Cut!" },
    "### Apostrofen: her mangler noe\n\nDen lille kroken forteller at en bokstav har falt ut. To ord har krøpet sammen til ett.",
    { f: apostrof(), t: "Kroken står der bokstaven *var*, ikke mellom ordene: <didn't>, aldri <did'nt>." },
    { tab: [["Ord med krok", "Lang form", "Må ikke blandes med"], ["<it's>", "<it is>", "<its> = dens/dets"], ["<you're>", "<you are>", "<your> = din/ditt/dine"], ["<they're>", "<they are>", "<their> = deres, <there> = der"], ["<who's>", "<who is>", "<whose> = hvem sin"]], t: "Er du i tvil? Si den lange formen. Passer den, skal kroken være med." },
    { feil: "<Two walrus's. Fresh fish and chip's.>", rett: "<Two walruses. Fresh fish and chips.> Husker du grønnsakhandleren fra kapittel 3? Flertall skal **aldri** ha apostrof, uansett hva ordet slutter på.", navn: "Cut!" },
    "### Ordene alle snubler i\n\nEngelsk staving er vanskelig for engelske barn også. Trikset er ikke å øve på alt. Trikset er å vite *hvor* i ordet det pleier å gå galt.",
    { tab: [["Ord", "Snublestedet", "Husketips"], ["<because>", "au, ikke o", "<**B**ig **e**lephants **c**an **a**lways **u**nderstand **s**mall **e**lephants.>"], ["<friend>", "ie", "<A fri**end** to the **end**.>"], ["<believe>", "ie", "<Never be**lie**ve a **lie**.>"], ["<tomorrow>", "én m, to r-er", "<Tom + or + row>"], ["<different>", "to f-er, og en e du ikke hører", "Si den overdrevet: /diff-ER-ent/"], ["<Wednesday>", "en d du ikke hører", "Si /WED-nes-dei/ inni deg."], ["<beautiful>", "eau", "<Be a U-tiful person!>"], ["<which>", "wh, og ingen t", "<Which witch?>"], ["<could, would, should>", "ould", "<**O** **u** **l**ucky **d**uck!>"]] },
    { regel: "**Se** på ordet. Hvor er snublestedet?\n**Si** det høyt, og si snublestedet overdrevet.\n**Dekk** det til.\n**Skriv** det.\n**Sjekk**, bokstav for bokstav. Feil? Ta det en gang til i morgen, ikke ti ganger på rad nå.", navn: "Se, si, dekk, skriv, sjekk" },
    { tab: [["Storbritannia", "USA", "Norsk"], ["<colour, favourite>", "<color, favorite>", "farge, favoritt"], ["<centre, theatre, metre>", "<center, theater, meter>", "senter, teater, meter"], ["<grey>", "<gray>", "grå"], ["<travelling>", "<traveling>", "reiser"], ["<a practice, to practise>", "<a practice, to practice>", "en øving, å øve"]], t: "Begge deler er riktig. Velg den ene, og hold deg til den i hele teksten. Denne boka er britisk." },
    "### Hermetegn, komma og spørsmålstegn\n\nNår noen snakker i en engelsk tekst, står kommaet eller punktumet **inne i** hermetegnene: <“He is tired,” says Elisapee.> Hermetegnene er høye krøller, ikke vinkler som på norsk. Husk også at et spørsmål alltid trenger <?>, selv i en kort melding.",
    { f: ark("FJORDPOSTEN, first draft, by Yasmin", ["**WALRUS IN SKJELLVIKA!**", "On friday morning there was a walrus on the floating pier in Skjellvika. It was asleep, and it didnt move for three hours.", "“It is a young male,” says captain Elisapee. She is from Canada and speaks inuktitut, english and french.", "I asked her if it was dangerous. “Not if you keep your distance, she says.", "The film team is very happy, becouse now they have a real monster. Dot has a new freind. “Its the best day of my life,” she says.", "Do you want to see the film. Come to the premiere on 5 june!"], { f: FJORD }), t: "Førsteutkastet til Yasmin." },
    { tenk: "Finn de tolv feilene i artikkelen, og skriv ordene eller tegnene riktig.", linjer: 5, svar: "1 <Friday> 2 <didn't> 3 <Captain> 4 <Inuktitut> 5 <English> 6 <French> 7 <“Not if you keep your distance,”> (hermetegn til slutt) 8 <because> 9 <friend> 10 <“It's …”> 11 <Do you want to see the film?> 12 <June>." },
    { snakk: "**Ghost.** Første spiller sier en bokstav. Neste legger til en, slik at det *kan* bli et engelsk ord. Den som fullfører et ord på minst fire bokstaver, får en strek. Tror du at den andre bløffer? Si <What's your word?>\n\nEksempel: w – wa – wal – walr … Stavingen skjer på engelsk: /DABB-øl-ju, ei, el, aa/.", navn: "Stavespill" }
  ], oppg: [
    O(2, "Skriv den korte formen.\n\na) <I am> b) <do not> c) <we are> d) <is not> e) <cannot> f) <they are>", "a) <I'm> b) <don't> c) <we're> d) <isn't> (eller <'s not>) e) <can't> f) <they're>", { linjer: 3 }),
    O(3, "Velg riktig ord.\n\na) <(Its / It's) raining again.> b) <The dog hurt (its / it's) paw.> c) <Is this (your / you're) jacket?> d) <(Their / They're / There) late today.> e) <(Whose / Who's) at the door?>", "a) <It's> b) <its> c) <your> d) <They're> e) <Who's>"),
    O(4, "Rett teksten. Den har ti feil: <my freind lives in oslo. she speaks norwegian and spanish. shes coming on sunday>", "<My friend lives in Oslo. She speaks Norwegian and Spanish. She's coming on Sunday.> Åtte store eller gale bokstaver: <My, friend, Oslo, She, Norwegian, Spanish, She's> og <Sunday>. I tillegg mangler apostrofen i <She's> og det siste punktumet.", { linjer: 4 }),
    W(5, "Velg tre engelske ord *du* ofte skriver feil. Lag et husketips til hvert: et rim, en tegning eller en rar setning. Heng dem opp der du ser dem hver dag.", 5, "<Enough>: Tenk «e-no-ugh», og lag lyden <ugh!> når du har fått nok. <People>: Si /PE-O-ple/ inni deg.")
  ] },

  { navn: "Take two!", ferd: ["e5-skriv"], km: "KM13366 KM13367 KM13359", antall: [1, 1, 1, 1, 1], inn: [
    "De fleste tror at gode forfattere skriver riktig med en gang. Det gjør de ikke. De skriver noe dårlig, og så gjør de det bedre. Forskjellen på en tekst og en *god* tekst heter <take two>.",
    { f: trappa(), t: "Fire trinn. De fleste hopper over det første og det siste." },
    "### Trinn 1: Tre ord på en lapp\n\nIkke start med en setning. Start med tre ord. De skal si hva teksten *må* handle om. Skriv så hva du vil si om hvert av dem. Nå har du tre avsnitt, og du har ikke skrevet noe ennå.",
    { f: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(11em,1fr));gap:.7em;break-inside:avoid">${[["hungry", "He is far from home. No breakfast. Fish? No, clams!"], ["boat", "Finds a little white boat. Climbs in. It is a good bed."], ["wet", "The boat sinks. He wakes up. Where can he sleep now?"]].map(([a, b]) => `<div style="background:#fdecc0;color:#1d2433;padding:.6em .8em;border-radius:.2em;box-shadow:0 1px 3px #0003"><b style="font-family:var(--bhode);font-size:1.1em">${T(`{en:${a}}`)}</b><p style="margin:.2em 0 0">${T(`{en:${b}}`)}</p></div>`).join("")}</div>`, t: "Lappen til Elle. Hun vil skrive om natta sett fra hvalrossen." },
    "### Trinn 2: Skriv i vei\n\nSkriv uten å stoppe. Mangler du et ord, så skriv det på norsk med en strek under, og gå videre. Det viktigste er å komme til slutten. **Tidsord** hjelper leseren å følge med:",
    { tab: [["Start", "Så", "Plutselig", "Til slutt"], ["<First, …>", "<Then …>", "<Suddenly …>", "<In the end …>"], ["<One night …>", "<After that …>", "<At that moment …>", "<Finally, …>"]] },
    Les("A bed for one", "Av Elle, 11 år. Ferdig utgave.", `**One night** a young walrus was very tired. He was far from home, and his stomach was full of clams.

      **First** he tried to sleep on a rock, but the rock was too hard. **Then** he tried to sleep in the water, but the water was too deep. **After that** he looked around. Next to the pier there was a little white boat. It was the right size, and it was almost the right colour.

      He climbed in **and** closed his eyes. The boat said “crack”, **but** the walrus didn't listen, **because** he was asleep already.

      **Suddenly** his bed was full of water. The walrus opened one eye. “That's strange,” he thought. “This happens every night.”`, "tired = trøtt; stomach = mage; deep = dyp; size = størrelse; climb in = klatre oppi; already = allerede"),
    Spm(["Hvilke tre steder prøver hvalrossen å sove?", "På en stein, i vannet og i den lille hvite båten."], ["Hvorfor er slutten morsom?", "Hvalrossen skjønner ikke at det er han selv som får båten til å synke, og han gjør det hver natt."], ["Hvordan ser du at teksten er skrevet etter lappen? Finn igjen de tre ordene.", "Første avsnitt handler om maten (mett, ikke sulten: Hun ombestemte seg underveis), andre om båten, og siste om at det blir vått."]),
    "### Lim: and, but, because, so, or\n\nKorte setninger er bra. Men mange korte setninger på rad høres ut som en robot. Da trenger du lim.",
    { f: limet(), t: "Hvert lim sier noe om hvordan setningene hører sammen." },
    { eks: "Gjør robotteksten bedre: <Theo was cold. He forgot his jacket. Maeve gave him soup. He was happy.>", los: ["Hva hører sammen? Han var kald *fordi* han glemte jakka: <Theo was cold because he forgot his jacket.>", "Suppa gjorde *at* han ble glad: <Maeve gave him soup, so he was happy again.>", "Skal alle setningene limes? Nei. La gjerne én være kort: <Theo was cold because he forgot his jacket. Then Maeve gave him soup. Life was good again.>"] },
    { feil: "<I like films, because they are fun, because you can laugh, because …>", rett: "Ett lim per setning er nok. Sett punktum, og begynn på nytt: <I like films because they are fun. You can laugh and forget everything else.>", navn: "Cut!" },
    "### Hvem skriver du til?\n\nDet samme budskapet må pakkes inn på ulike måter. Til en venn kan du skrive som du snakker. Til en du ikke kjenner, må du være litt mer pyntet.",
    { tab: [["", "Til en venn", "Til en du ikke kjenner"], ["Hilsen", "<Hi Mei! / Hey!>", "<Dear Ms Khan, / Dear Sir or Madam,>"], ["Be om noe", "<Can you …?>", "<Could you please …? / I would like to …>"], ["Kortformer", "<I'm, can't, it's>", "<I am, cannot, it is>"], ["Slutt", "<See you! / Love, …>", "<Best wishes, … / Kind regards, …>"], ["Navn", "fornavn", "for- og etternavn"]], t: "Mr brukes til en mann, Ms til en kvinne. Vet du ikke, så skriv hele navnet: Dear Sam Khan." },
    "### Trinn 3: To stjerner og et ønske\n\nTheo skal skrive invitasjonen til premieren. Han har laget et utkast, og Yasmin leser det. Regelen er **to stjerner og et ønske**: to ting som er bra, og én ting som kan bli bedre. Det må være noe forfatteren kan *gjøre* noe med. «Bra!» hjelper ingen, og «dårlig» hjelper enda mindre.",
    { f: ark("TAKE ONE, by Theo", ["Hi! We have a party. It is a film. You must come. There is food. It is on Saturday. There is a surprise. Bye."], { f: GRAA }) },
    { f: ark("TWO STARS AND A WISH, by Yasmin", ["⭐ I like the surprise. Now I really want to know what it is.", "⭐ Your sentences are correct.", "💛 I wish I knew WHERE it is, and WHEN. What time? Do I need to bring anything? And “You must come” sounds like a police officer."], { f: "#8a6a1c", bunn: "#fff9e6" }) },
    { f: ark("TAKE TWO, by Theo", ["**You are invited to the premiere of “THE THING IN THE FJORD”!**", "**Where:** the boat house in Skjellvika", "**When:** Saturday 5 June at 6 pm", "**Bring:** a warm jumper and a big appetite. Maeve is making soup and soda bread for everybody.", "We would love you to come, because the film is about us all. There is also a surprise. It has two very long teeth, but it isn't dangerous if you sit still.", "Please tell us before Wednesday if you can come.", "Best wishes, Theo and Wobbly Pictures"], { f: FAG }), t: "<Appetite> = matlyst." },
    { tenk: "Hva har Theo gjort med tilbakemeldingen? Finn minst fire forandringer.", linjer: 4, svar: "Han har skrevet hvor, når og hva man skal ta med. Han har byttet ut <You must come> med <We would love you to come, because …>. Han har beholdt overraskelsen og gjort den mer spennende. Han har limt setninger sammen, og han har en høflig slutt." },
    { regel: "- Er alle spørsmålene leseren har, besvart: <who, what, where, when, why>?\n- Har hver setning stor bokstav og punktum?\n- Har verbet **-s** etter <he, she, it>?\n- Er alle verbene i samme tid?\n- Har jeg limt noe med <because, so, but>?\n- Har jeg lest det **høyt**?", navn: "Trinn 4: Sjekklista før du leverer" },
    { snakk: "**Skriveverksted.** Bytt tekster dere har skrevet i dette kapitlet. Gi hverandre to stjerner og et ønske på engelsk:\n\n- <I like the part where …>\n- <My favourite word is …>\n- <I would like to know more about …>\n- <I don't understand this sentence. Can you explain it?>\n\nVelg selv hva du vil gjøre med ønsket. Det er *din* tekst.", navn: "To og to" }
  ], oppg: [
    O(1, "Sett inn <and, but, because, so> eller <or>.\n\na) <I like fish, ___ I don't like shrimps.> b) <We stayed inside ___ it was raining.> c) <Do you want tea ___ coffee?> d) <I was tired, ___ I went to bed.> e) <She has a dog ___ two cats.>", "a) <but> b) <because> c) <or> d) <so> e) <and>"),
    O(3, "Lim setningene sammen til to eller tre gode setninger: <Amara is afraid of seagulls. She works by the sea. One of them took her sandwich. She was hungry all day.>", "For eksempel: <Amara is afraid of seagulls, but she works by the sea. One day one of them took her sandwich, so she was hungry all day.>", { linjer: 4 }),
    W(4, "Skriv en e-post på engelsk til Wobbly Pictures. Du kjenner dem ikke. Fortell hvem du er, still to spørsmål om filmen, og be om noe høflig. Skriv i skriveboka.", 0, "<Dear Wobbly Pictures, My name is Samir Olsen, and I am ten years old. I live in Norway, and I love films. How many people do you need to make a film? Is the green monster heavy? I would like to visit you one day. Could you please send me a picture of Morris? Best wishes, Samir Olsen>"),
    W(5, "Skriv ei fortelling på minst 80 ord der hovedpersonen er et dyr som misforstår noe mennesker gjør. Bruk trinnene: tre ord, utkast, to stjerner og et ønske fra en annen, og ny utgave. Ta vare på **begge** utgavene, og fortell hva du forandret.", 0, "Se «A bed for one». Det viktigste er at utgave to er annerledes enn utgave én, og at du kan si hvorfor.")
  ] }
], sam: [
  "Les i tre runder: se, les, let. Noen svar står **på** linja, noen **mellom** linjene, og noen finner du i deg selv.",
  "Ukjent ord? Les videre, se på ordet, gjett. Slå opp bare når det er viktig.",
  "Spør om alt du leser: <Who says it? How do they know? What do they want?>",
  "Velg kilder som er til å stole på, og som passer til det du skal skrive.",
  "Stor bokstav på <I>, dager, måneder, språk og folk.",
  "Apostrofen viser at noe mangler: <it's = it is>. Aldri apostrof i vanlig flertall.",
  "Skriv i fire trinn: tre ord, utkast, to stjerner og et ønske, ny utgave.",
  "Lim setninger med <and, but, because, so, or>, men la noen være korte."
], samf: klar(5, ["Tell the story of the walrus in five sentences.", "Spell “because”, “friend” and “tomorrow”.", "What is the difference between “its” and “it's”?", "How do you know that a text is true? Name two questions.", "Give a friend two stars and a wish."]) }
  ]);
}];
