/* Engelsk 4, kapittel 4: Half eight (torsdag 8. oktober). Koden er 544. Bommen: half eight er 8.30, ikke halv åtte. */
BOKER["engelsk-4"].mer = [...(BOKER["engelsk-4"].mer || []), () => {
  const V = BOKER["engelsk-4"].verktoy(), { en, fig, klipp, bg, G, C, R, P, E, TX, EM, S, HV, RO, BL, GR, GU, FF, hvem, gerald, koffert, urskive, vogn, lok, spor, perrong, stskilt, hengeur, hvelv, boksen, scene, foto, si, nr, serie, rute, prat, boks, lin, kort, samtale, epost, melding, notat, plakat, skilt, ep, saken, rutenett, fyll, setninger, fet, O, Skriv, Lytt, Par, Bygg, Sorter, Rekke, Ring, vits } = V;
  const ur = (t, m, x = "") => fig(200, 200, G(100, 100, 1, urskive(88, t === null ? {} : { t, m })) + x, t === null ? "En urskive uten visere" : `Klokka er ${t}.${String(m).padStart(2, "0")}`, 190);
  // Den store klokka: past til høyre, to til venstre
  const storUr = () => { const p = (m, r) => [500 + Math.sin(m * Math.PI / 30) * r, 230 - Math.cos(m * Math.PI / 30) * r]; return fig(1000, 460, '<rect width="1000" height="460" rx="22" fill="#eef4ea"/>' + '<path d="M500 60A170 170 0 0 1 500 400Z" fill="#bfe0c4"/><path d="M500 60A170 170 0 0 0 500 400Z" fill="#f6d5a8"/>' + C(500, 230, 170, "none", 7) + [...Array(12)].map((_, i) => { const q = p((i + 1) * 5, 142); return TX(q[0], q[1] + 11, i + 1, { s: 30 }); }).join("") + TX(576, 240, "PAST", { s: 34, f: "#1f6b4a" }) + TX(424, 240, "TO", { s: 34, f: "#8a4a12" }) + C(500, 230, 7, S, 0)
    + [[0, "o'clock"], [5, "five past"], [10, "ten past"], [15, "quarter past"], [20, "twenty past"], [25, "twenty-five past"], [30, "half past"], [35, "twenty-five to"], [40, "twenty to"], [45, "quarter to"], [50, "ten to"], [55, "five to"]].map(([m, t]) => { const q = p(m, 192), w = t.length * 13.5 / 2, dx = m === 0 || m === 30 ? 0 : m < 30 ? w : -w; return TX(q[0] + dx, q[1] + (m === 0 ? 2 : m === 30 ? 16 : 9), t, { s: 26 }); }).join(""), "Urskive. Høyre side heter past, venstre side heter to. Nederst står half past, øverst o'clock.", 950); };
  // Stasjonen i Crewe om kvelden
  const crewe = (b, h, t, m, inni = "", o = {}) => hvelv(b, h, "#4a567f") + (o.spor === false ? "" : spor(b, h - 92)) + (o.tog || "") + perrong(b, h, h - 66) + G(b * .5, 84, .8, hengeur(t, m, 50)) + inni;
  const stripe = del => serie([
    rute((b, h) => crewe(b, h, 7, 30, G(70, h - 6, .92, hvem("leo", { munn: "lukket" })) + G(140, h - 6, .92, hvem("mira")) + G(352, h - 6, .92, hvem("una", { munn: "smil" })) + G(424, h - 6, .7, koffert({ lapp: false })) + G(290, h - 6, .78, hvem("mamma", { munn: "ler" }))), "Half eight! We are here.\nWhere are they?"),
    rute((b, h) => crewe(b, h, 8, 0, G(90, h - 6, .92, hvem("leo", { munn: "o" })) + G(175, h - 6, .88, hvem("omar", { munn: "trist" })) + G(330, h - 6, .92, hvem("una", { munn: "trist" })) + G(405, h - 6, .7, koffert({ lapp: false }))), "It is cold. Nobody comes.\nLeo sneezes eleven times."),
    rute((b, h) => crewe(b, h, 8, 20, "", { tog: G(b * .42, h - 88, 1, vogn(300, { vindu: 3 })) + G(b * .42 + 330, h - 88, 1, vogn(300, { vindu: 3 })) }) + G(80, h - 6, .92, hvem("mira", { munn: "trist" })) + G(390, h - 6, .92, hvem("una", { munn: "trist" })) + G(330, h - 6, .7, koffert({ lapp: false })), "The last train to York is here.\n“Let's go,” says Tone."),
    rute((b, h) => `<rect width="${b}" height="${h}" fill="#4a567f"/>` + spor(b, h - 40) + G(110, h - 38, 1.25, vogn(400, { vindu: 3, stripe: BL })) + G(b - 60, 96, .84, hengeur(8, 29, 50)) + si(130, 14, "Look!", { s: 26, til: [20, 40] }) + G(b - 90, h - 38, 1.05, lok()), "8.29. Their train starts.\nAnother train comes in."),
    rute((b, h) => `<rect width="${b}" height="${h}" fill="#2f3b57"/>` + R(34, 22, b - 68, h - 44, "#bfe0f2", 24, 7) + P(`M${b * .62} ${h - 26}C${b * .62} ${h - 90} ${b * .56} ${h - 120} ${b * .5} ${h - 128}`, "none", 32) + P(`M${b * .62} ${h - 26}C${b * .62} ${h - 90} ${b * .56} ${h - 120} ${b * .5} ${h - 128}`, "none", 25, 'style="stroke:#c93a2b"') + G(b * .47, h - 40, 1.14, gerald({ munn: "ler", v: [-60, -108], h: [60, -112] })) + G(b - 74, 74, .62, hengeur(8, 30, 50)), "Half past eight. In the window\nthere is a troll. He is waving!"),
    rute((b, h) => `<rect width="${b}" height="${h}" fill="#e9edf5"/>` + R(30, 20, b - 60, h - 38, "#4a567f", 24, 7) + G(120, h - 20, 1.2, hvem("leo", { munn: "o" })) + G(235, h - 20, 1.2, hvem("una", { munn: "o", v: [-40, -120], h: [40, -120] })) + G(350, h - 20, 1.2, hvem("mira", { munn: "o" })) + si(235, 10, "GERALD!", { s: 32, til: [0, 26] }), "Too late. One train goes north.\nOne train goes south.")
  ].slice(...(del ? [4] : [0, 4])), { kol: 2, h: 330, fra: del ? 5 : 1 });
  const avgang = l => `<div style="background:#1d1a2f;color:#ffd34d;border-radius:.6em;padding:.6em 1em .8em;break-inside:avoid;font-variant-numeric:tabular-nums"><table style="width:100%;border-collapse:collapse;color:#ffd34d;line-height:1.7"><tr style="color:#fff"><th style="text-align:left">${T(en("Time"))}</th><th style="text-align:left">${T(en("To"))}</th><th style="text-align:right">${T(en("Platform"))}</th></tr>${l.map(q => `<tr><td>${q[0]}</td><td>${T(en(q[1]))}</td><td style="text-align:right">${q[2]}</td></tr>`).join("")}</table></div>`;

  return fet([
  { navn: "Half eight",
    f: scene(1000, 440, crewe(1000, 440, 7, 25, G(120, 432, 1.1, hvem("leo", { munn: "smil" })) + G(230, 432, 1.1, hvem("mira", { munn: "ler" })) + G(345, 434, 1.05, hvem("omar", { munn: "smil" })) + G(640, 432, .92, hvem("mamma", { munn: "ler", h: [48, -178] })) + G(760, 432, 1.1, hvem("una", { munn: "smil", se: -1.6 })) + G(872, 434, .94, koffert({ lapp: false })), {}) + G(150, 120, 1, stskilt("Crewe")), "Vennene venter under den store klokka på stasjonen i Crewe"),
    laer: ["Si, lese og skrive tall til tusen", "Bruke {en:first}, {en:second}, {en:third} og resten av rekka", "Si klokkeslett med {en:past} og {en:to}", "Lese rutetider og forstå {en:am} og {en:pm}"],
    inn: ["Et tall er et tall, tenker du kanskje. Fem er fem, og halv åtte er halv åtte.\n\nMen nei. Torsdag kveld skal vennene endelig møte eieren av den gule kofferten. Stedet er helt tydelig. Tidspunktet er helt tydelig. Alle kommer. Og likevel går det galt."],
    del: [
    /* ---------- 4A ---------- */
    { navn: "Tall til tusen", ferd: ["e4-tall"], antall: [1, 0, 0, 1, 0], inn: [
      ep("Five, double four?", "On the train to Crewe, Thursday 8 October", `Layla waves until the train is gone. She waves with a drumstick.

Leo has a scarf round his neck and a cup of tea in his hand. He isn't talking. It's very quiet.

*Ping.* There is a new message.

“It's from the owner!” says Una. “Listen: *You want to know more about me. OK! You can open the little box now. But first you must find the number.*”

Omar puts the box on the table. The lock has three small wheels with numbers on them.

*It's more than five hundred.*
*It's less than five hundred and fifty.*
*The last two digits are the same.*
*Add all three digits together, and you get thirteen.*

“This is my kind of message,” says Omar. He takes out a pencil.

Mira looks out of the window. Una looks at the lock. Leo drinks his tea.

One minute later Omar turns the first wheel. Then he turns the second and the third.

*Click!*`, "drumstick;trommestikke|neck;hals (utenpå)|quiet;stille|wheel;hjul|more than;mer enn|less than;mindre enn|digit;siffer|the same;like|add together;legge sammen|turn;vri", fig(1000, 220, '<rect width="1000" height="220" rx="18" fill="#eef4ea"/>' + G(210, 194, 2.1, boksen("???")) + [0, 1, 2].map(i => R(450 + i * 170, 40, 140, 140, HV, 18, 5) + TX(520 + i * 170, 142, "?", { s: 90, f: FF })).join(""), "En liten treboks med hengelås. Koden har tre siffer.", 850)),
      { tenk: "Hva er koden? Prøv selv før du leser videre.", svar: "544. Tallet er mellom 500 og 550, og de to siste sifrene er like: 500, 511, 522, 533 eller 544. Bare 5 + 4 + 4 blir 13.", linjer: 2 },
      "For å løse gåten måtte Omar kunne store tall på engelsk. De er bygd nesten som på norsk:",
      { tab: [["Tall", "På engelsk"], ["300", "{en:three hundred}"], ["342", "{en:three hundred **and** forty-two}"], ["305", "{en:three hundred **and** five}"], ["1000", "{en:one thousand} eller {en:a thousand}"]] },
      { regel: "Etter {en:hundred} sier britene {en:**and**} før resten av tallet.\n\nTiere og enere får bindestrek: {en:forty-two}. Pass på stavemåten: {en:four}, men {en:**for**ty}, uten u.", navn: "Hundre OG noe" },
      { feil: "{en:five hundreds and forty}", rett: "{en:five hundred and forty} Vi sier «fem hundre» på norsk også, ikke «fem hundreer». {en:Hundred} får ingen s når det står et tall foran." },
      { eks: "Skriv 678 med bokstaver på engelsk.", los: ["**Hundrerne først:** {en:six hundred}", "**Så limordet:** {en:six hundred and}", "**Tiere og enere til slutt:** {en:six hundred and seventy-eight}"] },
      { visste: "Når britene leser opp en kode eller et telefonnummer, sier de ett siffer om gangen. Er to like etter hverandre, sier de {en:double}. Koden på boksen blir {en:five, double four}. Og null kaller de ofte {en:oh}, akkurat som bokstaven O.", navn: "Double four" },
      "### I boksen\n\nInni lå det et lite, rødt silketørkle og en lapp.",
      { f: notat("", ["S 10/10 · 7.30 · L.T.", "Don't forget the egg!"]), t: "Lappen i boksen" },
      { f: prat([["mamma", "S got ten out of ten!", { munn: "smil" }], ["mira", "No, it's a date! The tenth of October."], ["omar", "S is for Saturday!", { munn: "ler" }], ["una", "At 7.30? What a pity! That's when our show starts.", { munn: "trist" }]], { s: 27, bakke: "#8d8792", himmel: "#e6eaf2" }), t: "{en:What a pity!} betyr «Så synd!» Men hva er {en:L.T.}? {en:London Train? Lost Troll? Long Trousers?} Ingen vet." },
      "### Første, andre, tredje\n\nMira leste {en:10/10} som {en:the tenth of October}. I datoer og rekkefølger bruker engelsk egne tallord. De tre første må du bare lære. Resten får {en:**-th**}.",
      { tab: [["1.–4.", "5.–8.", "9.–12.", "Større"], ["{en:1st first}", "{en:5th fifth}", "{en:9th ninth}", "{en:20th twentieth}"], ["{en:2nd second}", "{en:6th sixth}", "{en:10th tenth}", "{en:21st twenty-first}"], ["{en:3rd third}", "{en:7th seventh}", "{en:11th eleventh}", "{en:22nd twenty-second}"], ["{en:4th fourth}", "{en:8th eighth}", "{en:12th twelfth}", "{en:30th thirtieth}"]], t: "Der vi skriver punktum (4.), skriver engelsk de to siste bokstavene i ordet ({en:4th})." },
      { les: "Thirty days", av: "Et gammelt rim som hjelper folk å huske månedene", dikt: true, tekst: `{en:Thirty days have September,}
{en:April, June and November.}
{en:All the rest have thirty-one,}
{en:except for February alone:}
{en:it has twenty-eight days clear,}
{en:and twenty-nine in each leap year.}` },
      { gjor: "Alle skriver et tall mellom 100 og 1000 på en lapp og fester den på ryggen til en annen. Still spørsmål til du finner ditt eget tall: {en:Is it more than five hundred? Is the last digit a three?} De andre svarer bare {en:yes} eller {en:no}. Sett dere til slutt i rekkefølge, og si: {en:I'm first. I'm second …}", navn: "Tall på ryggen" }
    ], oppg: [
      Par(1, "Trekk strek.", "412;four hundred and twelve|420;four hundred and twenty|214;two hundred and fourteen|240;two hundred and forty|402;four hundred and two"),
      O(2, "Skriv tallene med bokstaver på engelsk.", fyll(["208 ____________________", "350 ____________________", "999 ____________________"]), "a) {en:two hundred and eight} b) {en:three hundred and fifty} c) {en:nine hundred and ninety-nine}"),
      O(2, "Skriv datoen slik du sier den.", fyll(["1/5: the ____________ of May", "3/12: the ____________ of December", "20/2: the ____________ of February"]), "a) {en:first} b) {en:third} c) {en:twentieth}"),
      Lytt(3, "Skriv tallene du hører, med siffer.", "a) {en:one hundred and sixteen} … b) {en:six hundred and fifty} … c) {en:eight hundred and four} … d) {en:three hundred and thirteen} … e) {en:nine hundred and seventy-one}.", fyll(["________", "________", "________", "________", "________"]), "a) 116 b) 650 c) 804 d) 313 e) 971"),
      O(3, "Hvilken plass kom de på? Les, og skriv {en:first, second, third, fourth}.\n\n> {en:Four snails had a race. Speedy was faster than Pebble. Turbo was slower than Pebble, but he wasn't last. Sleepy stopped to eat a leaf.}", fyll(["Speedy: ____________", "Pebble: ____________", "Turbo: ____________", "Sleepy: ____________"]), "{en:Speedy: first · Pebble: second · Turbo: third · Sleepy: fourth}"),
      O(4, "Knekk disse to låsene også.\n\na) {en:It's between two hundred and three hundred. The three digits are three numbers in a row, for example 5, 6, 7. The biggest digit is last.}\n\nb) {en:It's less than two hundred. It's the same number when you read it backwards. The digit in the middle is nine.}", "", "a) 234 b) 191", { linjer: 2 }),
      Skriv(5, "Lag din egen gåte om en kode med tre siffer. Skriv tre eller fire ledetråder på engelsk. Bruk {en:more than}, {en:less than} og {en:digit}. Prøv den på noen, og sjekk at bare *ett* tall passer.", 5, "{en:It's more than eight hundred, but less than nine hundred. The first and the last digit are the same. Add the three digits together, and you get twenty.} (Svaret er 848, for 8 + 4 + 8 = 20.)")
    ] },
    /* ---------- 4B ---------- */
    { navn: "Hva er klokka?", ferd: ["e4-klokka"], antall: [1, 0, 1, 0, 1], inn: [
      "I dag er det alvor. Denne beskjeden kom onsdag kveld:",
      { f: melding("We change trains at Crewe on Thursday evening.\nMeet us under the big clock at half eight!\nWe have ten minutes. Gerald is very excited.\nThe Owner", "Videresendt av Mrs Pocket") },
      "«{en:Half eight}», sier Tone. «Det er lett. *Halv åtte!*» De tar et tidlig tog for å være helt sikre. Klokka 7.10 står de under den store klokka i Crewe.",
      { f: stripe(0) }, { f: stripe(1), t: "{en:Sneeze} er å nyse, {en:nobody} er ingen, {en:north} er nord, og {en:south} er sør." },
      "Tone har heldigvis en plan. Tidligere i dag skrev Mrs Pocket: {en:The owner is a lovely person. They stayed with me in York.}\n\n«Hør her!» sier Tone og leser høyt i full fart: “{en:They stay with me in York!}” «Da drar vi til York, og så banker vi på.» Omar rynker panna, men toget går.",
      { tenk: "Se nøye på rute 5. Hva får vi vite om den som holder Gerald?", svar: "Den som holder Gerald, har rød genser. Husker du hvem som hadde rød genser på kafeen i Edinburgh?" },
      "Hva skjedde? Det er det samme som når vi sier «halv». På norsk er *halv åtte* en halvtime **før** åtte. Når britene sier {en:half eight}, har de bare hoppet over et lite ord. De mener {en:half **past** eight}: en halvtime **etter** åtte.",
      { rad: [{ f: ur(7, 30), t: "norsk: **halv åtte**\n\n{en:half past seven}" }, { f: ur(8, 30), t: "norsk: **halv ni**\n\n**{en:half past eight}** eller {en:half eight}" }] },
      { regel: "{en:Half past eight} betyr «halv ni». Tenk: *en halvtime over åtte*.\n\nSier noen bare {en:half eight}, mener de også 8.30. Er du usikker, kan du spørre: {en:Do you mean eight thirty?}", navn: "Halv-fella" },
      "### Past og to\n\nPå engelsk deler vi klokka i to. På høyre side går viseren *bort fra* timen: {en:**past**}. På venstre side går den *mot* neste time: {en:**to**}.",
      { f: storUr() },
      { feil: "Klokka er 3.20. {en:It's ten to half past three.}", rett: "{en:It's twenty past three.} «Ti på halv fire» går ikke an på engelsk. Du teller alltid fra den hele timen: 20 minutter *over* tre." },
      { eks: "Hva er 6.45 på engelsk?", los: ["Er minuttviseren på høyre eller venstre side? Den peker på 9, altså venstre: {en:to}.", "Hvor langt er det igjen til neste time? Et kvarter: {en:quarter}.", "Hvilken time kommer? Sju. {en:It's quarter to seven.}"] },
      "### am og pm\n\nBritene bruker sjelden «klokka 19» når de snakker. De sier {en:seven o'clock} både morgen og kveld. For å vise forskjellen kan de legge til to bokstaver:",
      { tab: [["", "Når", "Eksempel"], ["{en:am}", "fra midnatt til klokka 12 om dagen", "{en:7 am}: frokost"], ["{en:pm}", "fra klokka 12 om dagen til midnatt", "{en:7 pm}: kveld"]], t: "{en:Noon} er klokka tolv midt på dagen, og {en:midnight} er midnatt. På togtavler brukes 24-timersklokka, slik som i Norge." },
      { f: avgang([["18.52", "Chester", "9"], ["19.09", "London", "5"], ["19.34", "Llandudno", "6"], ["20.29", "York", "11"], ["20.36", "Shrewsbury", "3"]]), t: "Avgangstavla i Crewe. {en:Platform} er spor eller perrong." },
      { ...vits("Why did the boy throw the clock out of the window?", "He wanted to see time fly!", "{en:Time flies} betyr at tida går fort. Men {en:fly} er jo også å fly.") },
      { snakk: "Den ene tegner en klokke i lufta med armene: Den korte armen er timeviseren, og den lange er minuttviseren. Den andre sier hva klokka er på engelsk. Fortell så om dagen deres: {en:I get up at quarter to seven. What about you?}", navn: "Klokkekroppen" },
      { f: saken(4, "Thursday 8 October", "Crewe", ["The number is 544.", "The note says S 10/10, 7.30, L.T.", "The person with Gerald has a red jumper.", "Half eight is 8.30!"], [["Mira", "The owner is busy on Saturday too."], ["Omar", "L.T. is a place. But where?"], ["Leo", "(can't talk, but he is drawing a spy)"], ["Una", "Gerald looked happy. I'm glad. And a bit angry."]], "Hva kan {en:L.T.} være? Kikk på billetten først i boka hvis du vil ha et hint.") }
    ], oppg: [
      Par(1, "Trekk strek.", "half past four;4.30|quarter past four;4.15|quarter to four;3.45|ten to four;3.50|twenty past four;4.20"),
      O(2, "Tegn viserne.", `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.8em;max-width:34em">${["half past ten", "quarter to two", "five past nine"].map(t => `<div style="text-align:center">${ur(null)}<p style="margin:.2em 0 0;font-weight:700">${T(en(t))}</p></div>`).join("")}</div>`, "a) 10.30: timeviseren midt mellom 10 og 11, minuttviseren på 6. b) 1.45: timeviseren nesten på 2, minuttviseren på 9. c) 9.05: timeviseren litt forbi 9, minuttviseren på 1."),
      O(2, "Skriv {en:am} eller {en:pm}.", fyll(["I have breakfast at 7 ______.", "The stars come out at 9 ______.", "School starts at 8.30 ______.", "We have dinner at 5 ______."]), "a) {en:am} b) {en:pm} c) {en:am} d) {en:pm}"),
      O(3, "Se på avgangstavla i Crewe. Klokka er {en:twenty past seven} om kvelden.\n\na) {en:Which train is next, and where does it go?}\n\nb) {en:What time does the train to York leave? Write it in words.}\n\nc) {en:How many minutes are there between the train to York and the train to Shrewsbury?}", "", "a) {en:The 19.34 to Llandudno.} b) {en:Twenty-nine minutes past eight.} (eller {en:eight twenty-nine}) c) {en:Seven minutes.}", { linjer: 3 }),
      Lytt(3, "Fire venner forteller når noe skjer. Skriv klokkeslettet med tall.", "a) {en:Football starts at half past five.} … b) {en:I get up at quarter to seven.} … c) {en:The film is at twenty past eight.} … d) {en:Can you come at half three?}", fyll(["football: ________", "get up: ________", "film: ________", "come: ________"]), "a) 5.30 b) 6.45 c) 8.20 d) 3.30"),
      O(4, "Tone skriver til en venn. Rett det som er feil. Tallene i parentes er riktige.\n\n{en:We get up at half seven (6.30). The bus leaves at ten to half eight (7.20). We eat lunch at quarter past twelve (12.15).}", "", "{en:We get up at half past six. The bus leaves at twenty past seven.} Den siste setningen er riktig.", { linjer: 3 }),
      Skriv(5, "Skriv en ny beskjed til eieren, så tydelig at ingen kan misforstå. Ta med dag, dato, klokkeslett på to måter, sted og hva dere har med.", 5, "{en:Dear Owner, We saw Gerald! Let's try again. Meet us on Friday the ninth of October at quarter past four (4.15 pm). We'll be in York, at the Lost Property Office. We have your suitcase and your very long sock.}")
    ] }
    ],
    sam: ["342 er {en:three hundred **and** forty-two}. {en:Hundred} får ikke s.", "{en:First, second, third} må du huske. Resten slutter på {en:-th}: {en:fourth, tenth, twentieth}.", "{en:Past} er etter hel time, {en:to} er før hel time.", "{en:Half past eight} og {en:half eight} er begge 8.30, altså halv ni.", "3.20 er {en:twenty past three}, aldri «ti på halv».", "{en:am} er før klokka tolv om dagen, {en:pm} er etter."] }
  ]);
}];
