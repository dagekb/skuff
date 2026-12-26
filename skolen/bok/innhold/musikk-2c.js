/* Musikk 2, kapittel 3: styrke, klang og form (november). Rammen og tegnesakene står i musikk-2.js.
   Spor 3: lyden er svak, så dåsen er laget for noen som er nær. I lokket er det malt et vindu med et lys. */
BOKER["musikk-2"].mer = [...(BOKER["musikk-2"].mer || []), () => {
const { S, P, C, E, R, G, TX, TL, FA, I, strek, flate, rekt, inst, pp, havvindu, dasen, kile, stoff, sporene, O, kort, kobl, rader, boksene, visa, scene, bilde, ark, rute, tegn } = BOKER["musikk-2"].v();
const lykt = (x, y, s = 1, snu = 0) => G(x, y, s, P("M14 -16L230 -92V92L14 16Z", "#fff3b0", 0) + R(-70, -13, 70, 26, "#3f4e80", 6, 3) + P("M0 -13L18 -22V22L0 13Z", "#8a93a8", 3) + C(-34, 0, 5, FA.rod, 2), { snu });
const stromlos = () => scene(1000, 560, [
  rekt(0, 0, 1000, 560, "#39406a"), rekt(0, 430, 1000, 130, "#2b2f52"), strek("M0 430H1000", S, 2.4),
  havvindu(620, 50, 300, 210, { ute: "#1d2748", vann: "#22406a", natt: true }),
  P("M150 330L560 220V470L150 372Z", "#f6e6a4", 0, 'fill-opacity=".45"'),
  R(60, 60, 220, 150, "#4b5386", 6, 3), TX(170, 146, "🧸", { s: 64 }),
  R(420, 410, 260, 16, "#8a5630", 4), strek("M440 426V520M660 426V520", S, 10), G(550, 410, .72, dasen(1)),
  G(230, 540, 1.6, pp("leo", { munn: "o", v: [-34, -72], h: [34, -96], over: R(30, -106, 34, 16, "#3f4e80", 4, 2.6) })),
  G(780, 540, 1.6, pp("una", { munn: "ler", v: [-64, -86], h: [36, -70] })),
  G(930, 550, .95, pp("selma", { munn: "o", v: [-46, -40], h: [40, -110] }))
].join(""), "Det er mørkt på rommet til Una. Leo lyser med ei lommelykt på spilledåsen, og Una sveiver. Utenfor vinduet sitter en mann på brygga i månelyset og plystrer to toner, først en lys og så en mørk");
const stormen = () => ark(1000, 250, [["🌬️", "svak", "svakt sus"], ["🌊", "opp", "sterkere og\nsterkere"], ["⚡", "sterk", "brak!"], ["😴", "ned", "svakere og\nsvakere"]].map(([e, k, t], i) => {
  const x = 125 + i * 250; return R(x - 118, 6, 236, 238, "#fff", 16, 2.4) + TX(x, 74, e, { s: 56 }) + kile(k, x, 126, 200, 60) + TL(x, 190, t, { s: 27, lh: 30 }); }).join(""), "Fire bilder med vind, bølger, lyn og søvn, og et tegn for styrke under hvert");
const kammer = () => { const kam = R(-84, -14, 168, 22, "#d8432a", 6, 3) + Array.from({ length: 13 }, (_, i) => strek(`M${-78 + i * 13} 8V40`, "#d8432a", 6)).join("");
  return ark(1000, 250, [0, 1].map(i => { const x = 250 + i * 500; return R(x - 240, 6, 480, 238, "#fbfdff", 16, 2.4)
    + (i ? R(x - 210, 166, 420, 20, "#c98f55", 4) + strek(`M${x - 180} 186V236M${x + 180} 186V236`, S, 10) + G(x + 66, 92, 1, kam, { snu: -64 }) : G(x, 100, 1, kam))
    + TX(x - 150, 44, i ? "mot bordet" : "i lufta", { s: 30 }); }).join(""), "Til venstre holdes en kam i lufta. Til høyre hviler enden av kammen mot et bord"); };
const teppe = () => scene(1000, 470, [
  rekt(0, 0, 1000, 470, "#e9f0e4"), rekt(0, 390, 1000, 80, "#cdb78e"), strek("M0 390H1000", S, 2.4), strek("M30 70H560", S, 5),
  G(300, 392, 1.2, pp("tiril", { munn: "ler", v: [-60, -190], h: [60, -190] })),
  P("M60 72H540V372Q500 392 460 372T380 372T300 372T220 372T140 372T60 372Z", "#7a5bd0", 3),
  ...[110, 300, 490].map(x => R(x - 7, 56, 14, 34, "#dda86c", 3, 2.4)),
  ...[140, 230, 320, 410].map((x, i) => strek(`M${x} 100V350`, "#6447b8", 4)),
  ...[["klirr!", 150, 170, -8], ["rits!", 300, 250, 6], ["tokk!", 440, 160, 4]].map(([t, x, y, v]) => G(x, y, 1, R(-70, -34, 140, 52, "#fff", 12, 2.6) + TX(0, 2, t, { s: 32 }), { snu: v })),
  G(660, 450, 1.35, pp("mira", { oye: "lukket", munn: "rolig", v: [-34, -120], h: [40, -66] })),
  G(790, 455, 1.35, pp("omar", { oye: "lukket", munn: "o", v: [-44, -62], h: [40, -62] })),
  G(920, 460, .95, pp("selma", { oye: "lukket", munn: "smil", v: [-46, -40], h: [44, -44] }))
].join(""), "Læreren Tiril står bak et teppe som henger på ei snor. Fra teppet kommer lydordene klirr, rits og tokk. Mira, Omar og Selma lytter med lukkede øyne");
const strikkegitar = () => ark(1000, 300, [
  R(90, 70, 520, 180, "#c98f55", 10, 4), R(200, 110, 300, 100, "#5a3a1e", 8, 3),
  ...[["#d8432a", 12], ["#2f6fd0", 8], ["#1b7f3b", 4]].map(([f, w], i) => strek(`M82 ${130 + i * 30}H618`, S, w + 3) + strek(`M82 ${130 + i * 30}H618`, f, w)),
  TX(790, 124, "tykk strikk", { s: 30, a: "middle" }), TX(790, 164, "middels strikk", { s: 30 }), TX(790, 204, "tynn strikk", { s: 30 }),
  strek("M690 116H630M670 156H630M700 196H630", S, 3), TX(350, 40, "eske uten lokk", { s: 30 })
].join(""), "En eske uten lokk med tre strikker rundt: en tykk, en middels og en tynn");
const smorbrod = () => scene(1000, 380, [
  rekt(0, 0, 1000, 380, "#fdeedd"), rekt(0, 270, 1000, 110, "#dca86c"), strek("M0 270H1000", S, 2.4),
  G(130, 400, 1.5, pp("omar", { munn: "ler", v: [-40, -60], h: [56, -84] })), G(870, 376, 1.35, pp("tiril", { munn: "ler", v: [-62, -120], h: [36, -92] })),
  ...[["🍞", "A", "brød"], ["🧀", "B", "ost"], ["🍞", "A", "brød"]].map(([e, a, t], i) => { const x = 360 + i * 140; return R(x - 60, 60, 120, 220, "#fff", 14, 2.6) + TX(x, 144, e, { s: 72 }) + TX(x, 212, a, { s: 56, f: a === "A" ? "#2f6fd0" : "#c0341d" }) + TX(x, 256, t, { s: 28 }); })
].join(""), "Omar har laget en matpakke: brød, ost, brød. Over delene står bokstavene A, B og A");
const dasensform = () => ark(1000, 170, ["musikk", "stille", "musikk", "stille"].map((t, i) => { const x = 6 + i * 249; return R(x, 6, 240, 100, i % 2 ? "#eef1f6" : "#ffe08a", 14, 2.6) + (i % 2 ? TX(x + 120, 70, "🤫", { s: 48 }) : TX(x + 120, 72, "🎵", { s: 50 })) + TX(x + 120, 146, t + ": 8 slag", { s: 27 }); }).join(""), "Fire ruter: musikk i åtte slag, stille i åtte slag, musikk i åtte slag, stille i åtte slag");
return [
{ navn: "Sterkt, svakt og ulikt", f: stromlos(), laer: ["høre og vise når musikken blir sterkere eller svakere", "høre hva en lyd er laget av", "finne deler i musikken som kommer igjen", "kjenne forskjell på vers og refreng"],
  inn: ["Novemberstormen har gått hjem. Den tok med seg strømmen.\n\nLeo er på besøk hos Una. Kjøleskapet tier. Ovnen tier. Det er så stille at de kan høre Selma blunke.\n\n«Nå!» hvisker Una. Hun sveiver på spilledåsen. I dag fyller den hele rommet."],
del: [
{ navn: "Fra hvisking til brøl", ferd: ["mu2-dynamikk"], km: "KM13714", antall: [0, 1, 0, 1, 0],
  inn: ["«Hvor langt unna kan vi høre den?» spør Leo. Han går baklengs mens Una sveiver. Ett skritt. To skritt. Tre. Etter sju skritt står han ute i gangen og hører ingenting.\n\n«Rart», sier Una. «Hvem lager musikk som bare høres i ett rom?»",
    "Hvor sterk eller svak en lyd er, kaller vi **styrke**. Du kan synge den samme sangen som ei mus og som en løve. Tonene er de samme. Styrken er ulik.\n\nVi kan tegne styrke. Smalt betyr svakt. Bredt betyr sterkt.",
    { rad: [{ f: ark(300, 110, kile("opp", 150, 55, 270, 90), "Et tegn som blir bredere og bredere"), t: "**litt etter litt sterkere**" }, { f: ark(300, 110, kile("ned", 150, 55, 270, 90), "Et tegn som blir smalere og smalere"), t: "**litt etter litt svakere**" }, { f: ark(300, 110, kile("bratt", 150, 55, 270, 90), "Et tegn som er smalt og plutselig blir bredt"), t: "**brått sterkt**" }] },
    { eks: "Leo lager stormen om igjen med stemmen.", f: stormen(), los: ["Først et svakt sus. Tegnet er smalt.", "Så blåser det opp. Tegnet blir bredere og bredere.", "Brak! Nå er det bredt hele veien.", "Til slutt gir vinden seg. Tegnet blir smalere, til det er borte."], navn: "En storm i fire deler" },
    visa("fiskeskjaer", { b: 760, t: "Pulsen er jevn, som årene i en båt." }),
    { gjor: "**Slik gjør dere:** Sitt på gulvet to og to med fotsålene mot hverandre. Hold hender, og ro fram og tilbake til pulsen.\n\n1. **Stille sjø:** Syng så svakt dere kan.\n2. **Det blåser opp:** Syng litt sterkere for hver linje.\n3. **Storm:** Syng sterkt, men ikke rop.\n4. **Hjem igjen:** Litt etter litt svakere.\n\nPass på: Pulsen er like rolig hele tiden!", navn: "Ro i storm" },
    { feil: "Sterk musikk går fort, og svak musikk går sakte.", rett: "Styrke og fart er to ulike ting. Musa piler svakt og fort. Elefanten tramper sterkt og sakte." },
    { gjor: "**Du trenger** en kam og et bord.\n\n1. Hold kammen i lufta. Dra neglen over én av tennene. Lytt.\n2. Sett enden av kammen mot bordet. Dra én gang til.\n3. Når er lyden sterkest?\n\nPrøv også mot ei pute, et vindu og en pappeske.", navn: "Kam på bord", f: kammer() },
    { tenk: "Hvorfor høres spilledåsen sterkere på trebordet enn på ei pute?", svar: "Bordet svinger med, og det er mye større enn dåsen. Da får mer luft fart, og lyden blir sterkere. Puta er myk og stopper svingningene." },
    { visste: "Veldig sterk lyd kan skade ørene. Piper eller suser det i ørene etterpå, var det for sterkt. Skru ned, gå lenger unna, eller bruk hørselvern." }],
  oppg: [
    O(1, "Sett dyrene i rekke fra **svakest** til **sterkest** stemme. Skriv 1, 2 og 3.", kort([["🦁", "løve"], ["🐁", "mus"], ["🐈", "katt"]], { rute: true, h: 230, bs: 1 }), "Mus 1, katt 2, løve 3."),
    O(3, "Hvilket tegn passer? Trekk strek.", kobl([["en buss kommer nærmere", [() => kile("ned", 0, 0, 200, 62)]], ["en buss kjører bort", [() => kile("bratt", 0, 0, 200, 62)]], ["noen smeller igjen ei dør", [() => kile("opp", 0, 0, 200, 62)]]], [2, 0, 1], { h: 112, bs: 1, vb: 480 }), "Bussen kommer nærmere: bredere og bredere. Bussen kjører bort: smalere og smalere. Døra smeller: først smalt, og så plutselig bredt."),
    O(5, "Lag en lydhistorie om natta. Tegn styrken med en strek som blir smal og bred. Skriv eller tegn hva som skjer under. Framfør den for noen.", ark(1000, 260, R(6, 6, 988, 130, "#fbfdff", 14, 2.4) + strek("M20 71H980", "#dfe5f0", 2, 'stroke-dasharray="10 8"') + R(6, 146, 988, 108, "#fff", 14, 2.4), "Et tomt felt til styrketegn og et tomt felt til tegninger"), "", { fri: true })] },
{ navn: "Hva er lyden laget av?", ferd: ["mu2-klang"], km: "KM13714", antall: [1, 0, 1, 0, 0],
  inn: ["Tiril har hengt opp et teppe i klasserommet. Hun står bak det. Trodde hun. Alle ser skoene.\n\n«Lukk øynene!» roper hun. «Hva er dette?»",
    { f: teppe(), t: "Klirr! Rits! Tokk! Hva tror du hun holder på med?" },
    "«Ei skje mot et glass», sier Mira. «Papir som rives.» Omar er sikker på den siste: «Du banket deg i hodet med ei treskje.»\n\nHvordan kunne de vite det? Hver ting har sin egen lyd. Den kaller vi **klang**. Du kjenner stemmen til bestevennen din uten å se. Det er klangen du kjenner igjen.",
    { rad: [["tre", "**tre** klapper"], ["metall", "**metall** plinger"], ["skinn", "**skinn** drønner"], ["streng", "**strenger** synger"], ["luft", "**luft** blåser"]].map(([k, t]) => ({ f: ark(180, 150, G(90, 78, 1.1, stoff(k)()), { tre: "Noe av tre", metall: "Noe av metall", skinn: "Ei tromme med skinn", streng: "Strenger", luft: "Luft som blåses" }[k]), t })) },
    ...visa("spillemann", { b: 720, delt: "Vis med hendene hvordan spillemannen spiller. Piano først!", t: "Notene er for en voksen som spiller. Alle kan synge og late som de spiller." }),
    { gjor: "**Slik gjør dere:** Stå i ring med én spillemann i midten. Spillemannen velger et instrument og viser hvordan det spilles. Alle hermer og lager lyden på «tralala». Så velger spillemannen en ny. Der det står «…», synger dere resten som i vers 1.", navn: "Spillemannen" },
    { eks: "Hva er det som lager lyden i et piano?", f: ark(1000, 190, inst("piano", 160, 95, 190, 180) + TX(330, 82, "tangent", { s: 30 }) + strek("M400 72h70m-14 -12l14 12l-14 12", S, 4) + TX(560, 82, "hammer", { s: 30 }) + strek("M630 72h70m-14 -12l14 12l-14 12", S, 4) + TX(790, 82, "streng", { s: 30 }) + strek("M730 120q15 -16 30 0t30 0t30 0t30 0", "#d8432a", 5), "Et piano, og ordene tangent, hammer og streng med piler mellom"), los: ["Pianoet er av tre, men det er ikke treet som synger.", "Når du slår ned en tangent, slår en liten hammer på strenger inni.", "Strengene svinger. Pianoet lager lyd med **strenger**."], navn: "Titt inni" },
    { gjor: "**Du trenger** en eske uten lokk og tre strikker: tykk, middels og tynn.\n\n1. Sett strikkene rundt esken.\n2. Knips på dem. Hvilken er mørkest?\n3. Stram den tynne strikken med en finger mens du knipser. Hva skjer med tonen?\n4. Ta strikkene av esken, og hold en av dem mellom fingrene. Knips. Hvor ble lyden av?", navn: "Eskegitar", f: strikkegitar() },
    "Strikken er tynn og får ikke tak i så mye luft. Esken er stor og full av luft. Derfor hjelper den til. Slik er det med gitarer og feler også. Og med spilledåsen: Kammen er av **metall**, men esken er av **tre**. Tonene er blanke som små bjeller, og litt varme.\n\nI denne visa bytter en mann bort den eneste kua si for å få ei fele. Angrer han? Ikke i det hele tatt.",
    ...visa("per_spelmann", { b: 780, delt: "«Bytte bort» er å gi noe og få noe annet igjen. «Let» betyr at fela hørtes. «Gret» betyr gråt.", t: "Vals: Tell én, to, tre." }),
    { snakk: "Hvilken klang liker du best: tre, metall, skinn, strenger eller luft? Hva ville **du** byttet bort for et instrument?" }],
  oppg: [
    O(2, "Gå på lydjakt hjemme. Bank **lett** med ei treskje. Skriv eller tegn én ting for hver klang.", rader([[stoff("tre", .7), "tre:"], [stoff("metall", .7), "metall:"], [stoff("streng", .7), "strenger eller strikk:"], [stoff("luft", .7), "luft:"]], { h: 96, alt: "Fire rader med plass til å skrive" }), "For eksempel: Tre: fjøl. Metall: kasserolle. Strikk: hårstrikk rundt en kopp. Luft: blås over en flaske.", { fri: true }),
    O(4, "Lag lyden av en regnværsdag med ting du finner. Hva bruker du til dette?\n- små dråper\n- mye regn\n- en dør som knirker", "", "For eksempel: a) fingernegler på et glass, b) ris i en boks, c) en stol som knirker.", { linjer: 2 }),
    O(5, "Finn opp et instrument som ingen har laget før. Tegn det, og gi det et navn. Hva er lyden laget av: tre, metall, skinn, strenger eller luft?", F.folk.tegn(240), "", { fri: true })] },
{ navn: "Det som kommer igjen", ferd: ["mu2-form"], km: "KM13714", antall: [1, 0, 1, 1, 0],
  inn: ["Matpause! Omar har brød, ost, brød. «Se der», sier Tiril. «Du har pakket med deg en ABA.» Så tar hun en bit av B-en.",
    { f: smorbrod(), t: "Delene som er like, får samme bokstav." },
    "Musikk er også satt sammen av deler. Den første delen kaller vi **A**. Kommer det noe nytt, kaller vi det **B**. Hører vi den første delen igjen, skriver vi A en gang til. Planen for delene heter **form**.",
    { gjor: "**Slik gjør dere:** Én er bjørnen og ligger i midten med lukkede øyne. De andre går rundt i ring.\n\n1. **A:** Gå mens dere synger.\n2. **B:** Stå stille, og syng svakere.\n3. **A:** Gå igjen, enda svakere.\n4. Da våkner bjørnen og prøver å ta en! Den som blir tatt, er bjørn neste gang.", navn: "Bjørnen sover" },
    visa("bjornen_sover", { b: 640, t: "Første linje er A. Så kommer B, og så A igjen, med nye ord." }),
    { eks: "Finn formen i «Bjørnen sover».", f: ark(1000, 150, [["A", "Bjørnen sover …"], ["B", "Den er ikke farlig …"], ["A", "Men man kan jo …"]].map(([a, t], i) => R(6 + i * 332, 6, 324, 138, a === "A" ? "#ffe08a" : "#bfe0f5", 14, 2.6) + TX(168 + i * 332, 72, a, { s: 56 }) + TX(168 + i * 332, 120, t, { s: 29 })).join(""), "Tre ruter: A, B og A, med starten på hver del av sangen"), los: ["Syng «Bjørnen sover, bjørnen sover, i sitt lune hi». Det er **A**.", "«Den er ikke farlig …» har en ny melodi. Det er **B**.", "«Men man kan jo …» har nye ord, men melodien er den samme som i starten. Det er **A** igjen.", "Formen er **A B A**."], navn: "Hør på melodien, ikke på ordene" },
    "Mange sanger har **vers** og **refreng**. Verset forteller, og det har nye ord hver gang. Refrenget har de samme ordene hver gang. Det er der alle synger med.",
    { gjor: "**Slik gjør dere:** Rydd mens dere synger verset. Når refrenget kommer, stopper alle og klapper på «Rydd, rydd, rydd!». Syng «Stille som ei mus!» nesten uten lyd. Syng refrenget etter begge versene. Er rommet ryddig nå?", navn: "Rydd med refreng" },
    { feil: "Når ordene er nye, er det en ny del.", rett: "Hør på melodien. Er den lik, er det samme del, selv om ordene er nye. Vers 1 og vers 2 har samme melodi." },
    visa("hver_ting_har_sitt_hus", { b: 760, t: "Verset er de fire første linjene. Refrenget begynner på «Rydd, rydd, rydd!»." }),
    "Una vil tegne formen til spilledåsen. Hun sveiver to runder. Musikk. Stille. Musikk. Stille.",
    { f: dasensform(), t: "Spilledåsen, to runder. Hver del varer i åtte slag." },
    { les: "I lokket", av: "Les selv", dikt: true, tekst: "Mira ser på lokket.\nDer er det malt et vindu.\nI vinduet står et lys.\nDet er natt på bildet.\n«Noen sitter bak det lyset», sier Mira.\n«Noen som er oppe når alle sover.»" },
    { tenk: "Hva ville skje med formen hvis vi tok bort alle de stille delene?", svar: "Da ble det bare A, A, A. Stillheten er en egen del. Den er med i planen, akkurat som et refreng." }],
  oppg: [
    O(2, "Skriv **A** eller **B** under hver del. Den første er alltid A.", ark(1000, 330, [["🍎", "🍌", "🍎"], ["🌲", "🌲", "⭐"], ["🎩", "🧦", "🎩", "🧦"]].map((l, j) => (j ? strek(`M20 ${j * 110}H980`, "#e3e6ef", 2) : "") + TX(20, j * 110 + 66, "abc"[j] + ")", { s: 32, a: "start" }) + l.map((e, i) => TX(150 + i * 210, j * 110 + 76, e, { s: 62 }) + rute(196 + i * 210, j * 110 + 24, 62)).join("")).join(""), "Tre rader med like og ulike bilder og en rute etter hvert bilde"), "a) A B A. b) A A B. c) A B A B."),
    O(5, "Lag en rytme med formen A B A. Tegn A i den første og den siste ruta og B i midten. Klapp den.", ark(1000, 200, ["A", "B", "A"].map((t, i) => R(6 + i * 332, 6, 324, 188, "#fff", 16, 2.6) + TX(40 + i * 332, 50, t, { s: 40, f: t === "A" ? "#2f6fd0" : "#c0341d" })).join(""), "Tre tomme ruter merket A, B og A"), "", { fri: true })] }],
  sam: ["**Styrke** er hvor sterk eller svak lyden er. Den kan endre seg litt etter litt eller brått.", "**Klang** er det som gjør at vi hører forskjell på tre, metall, skinn, strenger og luft.", "**Form** er planen for delene. Like deler får samme bokstav, som i A B A.", "**Verset** får nye ord. **Refrenget** har de samme ordene hver gang.", "**Spor 3:** Spilledåsen er så svak at bare den som er nær, kan høre den. I lokket er det malt et vindu med et lys."],
  samf: sporene(3) }];
}];
