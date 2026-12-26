/* Musikk 2, kapittel 5: fortell med musikk (mars). Rammen og tegnesakene står i musikk-2.js.
   Her finner Una ut at spilledåsen spør. Asta kjenner dåsen igjen og venter på ett bestemt svar, men har ikke ord til å si hvem som har det. */
BOKER["musikk-2"].mer = [...(BOKER["musikk-2"].mer || []), () => {
const { S, P, C, E, R, G, TX, TL, FA, DLYD, inni, inst, strek, flate, rekt, pp, hd, havvindu, himmel, Q, dasen, rull, tomrull, RU, TR, kile, sporene, O, kort, kobl, rader, boksene, prat, sang, visa, scene, boble, bilde, ark, rute, tre, mus, notene } = BOKER["musikk-2"].v();
const LM = (l, t) => ({ f: `<div style="display:flex;gap:.4em;justify-content:center">${l.map(k => F.lydmerke(k, { b: 74 })).join("")}</div>`, t });
const tavla = () => scene(1000, 580, [
  rekt(0, 0, 1000, 580, "#ece4f5"), rekt(0, 450, 1000, 130, "#c9a27a"), strek("M0 450H1000", S, 2.4),
  R(30, 40, 610, 200, "#dda86c", 8, 4), inni(sporene(5), 40, 54, 590, 172),
  havvindu(700, 50, 260, 210, { ute: "#cfe0ee", vann: "#5a92b5" }),
  G(140, 560, 1.55, pp("leo", { munn: "rolig", v: [-34, -50], h: [44, -118] })), G(300, 566, 1.5, pp("omar", { munn: "rolig", v: [-44, -62], h: [44, -62] })),
  R(410, 440, 220, 16, "#8a5630", 4), strek("M430 456V560M610 456V560", S, 10), G(520, 440, .66, dasen(1)),
  G(730, 562, 1.55, pp("una", { munn: "rolig", v: [-46, -76], h: [34, -50] })), G(850, 562, 1.5, pp("mira", { munn: "rolig", v: [-36, -50], h: [30, -96] })), G(950, 570, .85, pp("selma", { munn: "o", v: [-46, -40], h: [46, -40] }))
].join(""), "Barna har hengt opp fem spor på en tavle. Spilledåsen står på et bord. Utenfor vinduet sitter en mann på brygga og plystrer to toner, først en lys og så en mørk");
const sporsvar = () => ark(1000, 230, [["Spørsmål", "C D E G", "#fff1cf", "stopper på G"], ["Svar", "G E D C", "#eaf6ee", "går hjem til C"]].map(([t, l, f, u], i) => { const x = 6 + i * 500; return R(x, 6, 488, 218, f, 18, 2.6) + TX(x + 244, 48, t, { s: 32 }) + TR(l, x + 124, 106, 34) + TX(x + 244, 192, u, { s: 29, v: 600 }); }).join(""), "Et spørsmål, C D E G, som stopper på G, og et svar, G E D C, som går hjem til C");
const dyra = () => ark(1000, 330, [
  R(6, 6, 488, 318, "#e8ecf6", 18, 2.6), TX(250, 170, "🐘", { s: 150 }), TL(250, 230, ["mørk, tung", "og langsom"], { s: 32, lh: 40 }),
  R(506, 6, 488, 318, "#fff6dc", 18, 2.6), TX(750, 150, "🐁", { s: 74 }), TL(750, 230, ["lys, svak", "og rask"], { s: 32, lh: 40 })
].join(""), "En stor elefant med ordene mørk, tung og langsom, og ei lita mus med ordene lys, svak og rask");
const regnet = () => ark(1000, 190, [["🌬️", "gni hendene"], ["💧", "bank med\nto fingre"], ["🌧️", "bank med alle\nfingrene"], ["⛈️", "tramp!"], ["🌈", "så bakover\ntil det er stille"]].map(([e, t], i) => { const x = 100 + i * 200; return R(x - 94, 6, 188, 178, "#fff", 14, 2.4) + TX(x, 82, e, { s: 58 }) + TL(x, 124, t, { s: 23, lh: 27 }); }).join(""), "Regnvær i fem ruter: gni hendene, bank med to fingre, bank med alle fingrene, tramp, og så bakover til det er stille");
const besok = () => scene(1000, 470, [
  rekt(0, 0, 1000, 470, "#f7ead7"), rekt(0, 380, 1000, 90, "#c9a27a"), strek("M0 380H1000", S, 2.4),
  havvindu(60, 50, 280, 200, { ute: "#cfe0ee", vann: "#5a92b5" }), R(40, 262, 320, 16, "#fff", 4, 3), G(200, 262, .52, dasen(1)),
  R(400, 210, 150, 200, "#5b8f7a", 28, 3), G(475, 436, 1.6, pp("asta", { sitt: true, munn: "ler", v: [-62, -84], h: [36, -46] })),
  G(640, 452, 1.4, pp("una", { munn: "smil", v: [-34, -50], h: [34, -50] })), G(750, 456, 1.4, pp("omar", { munn: "o", v: [-44, -62], h: [44, -62] })), G(860, 452, 1.4, pp("mira", { munn: "smil", v: [-34, -50], h: [34, -50] })), G(950, 460, .85, pp("selma", { munn: "o", v: [-46, -40], h: [46, -110] }))
].join(""), "Asta sitter ved vinduet på Solgløtt og ler. Hun har satt spilledåsen i vinduskarmen. Ute på brygga sitter en mann og fisker");
const plakat = () => ark(1000, 400, [
  R(150, 8, 700, 384, "#fff8ea", 8, 4), C(500, 30, 9, FA.rod, 2.4), TL(500, 92, ["Dåsen vår spør.", "Kan DU svare?"], { s: 50, lh: 60, f: "#c0341d" }), G(260, 352, .62, dasen(1)),
  TL(380, 218, ["Små, lyse toner av metall.", "Hopper opp og ned.", "Slutter på en tone som venter."], { s: 27, a: "start", v: 600, lh: 38 }), TL(380, 346, ["Vårkonserten på skolen"], { s: 32, a: "start" })
].join(""), "En plakat: Dåsen vår spør. Kan du svare? Små, lyse toner av metall. Hopper opp og ned. Slutter på en tone som venter. Vårkonserten på skolen");
const lytt = (id, t) => F.lyd(F.sangstykke(id, {}), { t });
return [
{ navn: "Fortell med musikk", f: tavla(), laer: ["spørre og svare med toner og rytmer", "lage musikk som ligner på dyr, vær og en historie", "fortelle hva musikken gjør, og si hvorfor du liker den"],
  inn: ["I mars er alle fem sporene på plass. De henger på en tavle hjemme hos Una. Leo har sett på dem i en time.\n\n«Glatt valse. Slutter på D. Svak lyd. Asta som venter. To vinduer», leser han. «Det er som å ha fem brikker fra fem puslespill.»",
    { snakk: "Hva tror du? Les sporene en gang til før dere går videre. Hvorfor er spilledåsen stille halve tiden?" }],
del: [
{ navn: "Når musikken snakker", ferd: ["mu2-svar"], km: "KM13713 KM13714", antall: [1, 0, 1, 0, 0],
  inn: ["«Har vi en stemme?» roper Tiril.\n\n«Vi har en stemme!» svarer hele 2B. Slik begynner musikktimen. Én roper, og alle svarer i samme rytme. Selma svarer alltid litt for sent.",
    { ...visa("har_vi_en_stemme", { noter: false }), f: prat([["tiril", "Har vi en stemme?", { munn: "o" }], ["mira", "Vi har en stemme!", { munn: "ler" }]], { h: 280, z: 32, alt: "Tiril roper et spørsmål, og Mira svarer" }), t: "Annenhver linje: én roper, og alle svarer." },
    { gjor: "**Slik gjør dere:** Én roper spørsmålet, og alle svarer i samme rytme. Bruk lys stemme på «høyere» og mørk stemme på «lavere». Det siste svaret sier dere uten lyd. Bare munnen beveger seg.\n\nLag flere spørsmål! «Kan den bli raskere?»", navn: "Rop og svar" },
    "Musikk kan også **spørre** uten ord. Når du spør om noe, går stemmen din ofte litt opp på slutten. I musikk stopper spørsmålet på en tone som ikke er hjemme. Da venter vi på mer. **Svaret** ligner på spørsmålet og går hjem til C.",
    { f: sporsvar(), t: "Spill spørsmålet først. Vent litt. Spill så svaret." },
    { eks: "Lag et svar til Omar. Han spiller C, D, E, G.", los: ["**Lytt** til hele spørsmålet. Det har fire toner, ett slag på hver.", "Bruk **samme rytme**: fire toner, ett slag på hver.", "Begynn der Omar slapp: på G.", "Gå **hjem**: G, E, D, C."], navn: "Slik svarer Mira" },
    "Når vi finner på musikken mens vi spiller, **improviserer** vi. Alle svar er gode svar. Bommer du, spiller du bare videre.",
    { gjor: "**Slik gjør dere:** Sitt to og to. Den ene klapper en rytme på fire slag. Den andre svarer med fire slag. Ikke stopp mellom dem! Hold pulsen med foten hele veien.\n\nPrøv så med stemmen, på «du-du». Kan dere snakke sammen i ett helt minutt uten ett eneste ord?", navn: "Samtale uten ord" },
    "Nå må du høre hva som skjer i 2B. Una har satt spilledåsen på kateteret. Hun sveiver. Dåsen spiller, og så blir det stille. Akkurat da har Selma endelig tenkt ferdig:\n\n«ØØØØ!»\n\nAlle ler. Bare ikke Una. Hun ser på dåsen. «En gang til», sier hun, og sveiver. E, G, E, G. F-E, F-E, D. Stille.",
    { les: "Una skjønner det", av: "Les selv", dikt: true, tekst: "«Selma svarte», sier Una.\n«Selma svarte der det er stille!»\nHun ser på de andre.\n«Dåsen er ikke ødelagt.\nDen er bare halvferdig snakket.\nDen **spør**!»" },
    { f: rull(Q, { n: 16, navn: true, h: 36, tom: "?", alt: "Melodien i åtte ruter, og så åtte tomme ruter med et spørsmålstegn" }), t: "Først spør dåsen i åtte slag. Så venter den i åtte slag." },
    { f: F.lyd(DLYD, { t: "Hør spilledåsen spørre" }) },
    { tab: [["Spor", "Hva det betyr"], ["1. Stille like lenge som musikken", "Det er plass til et svar."], ["2. Slutter på D", "Det er et spørsmål. Det er ikke hjemme."], ["3. Svak lyd, og et vindu i lokket", "Den som skal svare, er nær."], ["4. Asta venter", "Hun kjenner spørsmålet!"], ["5. To vinduer som ser på hverandre", "Kanskje en dåse i hvert?"]], t: "Nå passer brikkene sammen." },
    "«Da finnes det en dåse til», sier Omar. «En som **svarer**.»\n\nSamme ettermiddag går de til Solgløtt. Una setter dåsen i fanget til Asta. Asta stryker over lokket. Så begynner hun å le. Hun sveiver selv, og når det blir stille, peker hun på barna: Svar, da!",
    { f: besok(), t: "Asta har satt dåsen i vinduet, med lokket mot sjøen." },
    "Omar synger et svar. Asta ler og rister på hodet. Mira prøver. Leo prøver. Selma prøver to ganger. Asta rister på hodet til alle.\n\n«Men svarene våre er jo fine», sier Leo.\n\n«Ja», sier Una. «Men hun venter på **ett**.»\n\nHvem hadde den andre dåsen? Asta åpner munnen for å si navnet. Det kommer ikke. Hun ser ut av vinduet i stedet, på brygga og måkene og en mann med fiskestang.\n\nNår barna skal gå, legger hun dåsen i hendene til Una og peker mot døra. Let videre!",
    { tenk: "Hvorfor er ikke Asta fornøyd med de fine svarene?", svar: "Hun kjenner spørsmålet fra før. Da venter hun nok på svaret hun kjenner, og ikke på et nytt." }],
  oppg: [
    O(2, "Spørsmål eller svar? Skriv **?** hvis melodien venter, og **!** hvis den er hjemme på C.", ark(1000, 400, ["C E D C", "E F G G", "G F E D", "D E D C"].map((l, i) => (i ? strek(`M20 ${i * 100}H980`, "#e3e6ef", 2) : "") + TX(20, i * 100 + 62, "abcd"[i] + ")", { s: 32, a: "start" }) + TR(l, 130, i * 100 + 50, 34) + rute(890, i * 100 + 18, 64)).join(""), "Fire korte melodier med en tom rute etter hver"), "a) ! b) ? c) ? d) ! Melodi a og d slutter på C."),
    O(4, "Skriv et svar til hvert spørsmål. Bruk like mange toner, og gå hjem til C.", ark(1000, 220, ["E D E G", "C E G F"].map((l, i) => (i ? strek("M20 110H980", "#e3e6ef", 2) : "") + TX(20, i * 110 + 66, "ab"[i] + ")", { s: 32, a: "start" }) + TR(l, 120, i * 110 + 54, 34) + TX(476, i * 110 + 68, "→", { s: 44 }) + TR("_ _ _ C", 580, i * 110 + 54, 34)).join(""), "To spørsmål med fire toner, og plass til et svar som slutter på C"), "For eksempel: a) E, D, D, C. b) F, E, D, C. Det finnes mange gode svar.", { fri: true }),
    O(5, "Lag **ditt** svar til spilledåsen. Du har åtte slag. Sett prikker i rutene. Syng spørsmålet først, og så svaret ditt.", tomrull(8, { h: 44 }), "Alle svar er gode. Slutter ditt på C, kjennes det ferdig.", { fri: true })] },
{ navn: "Elefant, mus og torden", ferd: ["mu2-musikkbilder"], km: "KM13715 KM13713", antall: [1, 1, 0, 1, 0],
  inn: ["Omar setter seg ved pianoet. «Gjett dyret!» Han slår på de mørkeste tangentene, tungt og sakte. DUNK. DUNK. DUNK.\n\n«Elefant!» roper Mira. «Tiril på vei til lærerrommet!» roper Leo.",
    { f: dyra(), t: "Musikk kan ligne på noe, helt uten ord." },
    "Musikk kan male bilder i hodet. Da velger vi toner, tempo og styrke som **ligner** på det vi tenker på. Noe stort får ofte mørke toner. Noe lite får lyse. Noe skummelt lister seg svakt, og så kommer det et brak.",
    { regel: "Tenk på et dyr eller et vær, og spør:\n\n- Er det **lyst** eller **mørkt**?\n- Er det **raskt** eller **langsomt**?\n- Er det **sterkt** eller **svakt**?\n- Går det i små trinn, eller hopper det?", navn: "Mal med musikk" },
    { gjor: "**Slik gjør dere:** La tommel og pekefinger klatre oppover på «klatret». La fingrene drysse ned som regn. Lag ei stor sol med armene. I vers 2 er det vinden som kommer. Spill gjerne regnet på bordet og sola på et glass som klinger.", navn: "Petter klatrer" },
    visa("petter_edderkopp", { b: 700, t: "Hør på «opp steg solen»: Der er tonene lysest." }),
    { eks: "Lag musikk til ei mus som møter en katt.", f: ark(1000, 170, [["🐁", "lett og raskt"], ["🐈", "sakte, mørkt,\nlitt sterkere"], ["🤫", "helt stille"], ["🏃", "raskt av sted!"]].map(([e, t], i) => { const x = 125 + i * 250; return R(x - 118, 6, 236, 158, "#fff", 14, 2.4) + TX(x, 74, e, { s: 56 }) + TL(x, 116, t, { s: 24, lh: 29 }); }).join(""), "Fire ruter: mus, katt, stille og flukt"), los: ["Musa: lyse toner, svakt og raskt. Bank med én negl.", "Katten kommer: mørke toner, sakte, litt etter litt sterkere.", "De ser på hverandre: **pause**. Stillhet er veldig spennende.", "Musa løper: lyse toner igjen, så raskt du kan. Smekk! Der var hullet."], navn: "En liten historie" },
    "Edvard Grieg fra Bergen lagde musikk til et teaterstykke for omtrent 150 år siden. Et av stykkene heter «I Dovregubbens hall». Gutten Peer har havnet inne i fjellet hos trollene.",
    { f: lytt("dovregubbens_hall", "Hør starten av «I Dovregubbens hall»"), t: "Hør etter: Det begynner svakt, mørkt og sakte, som noen som lister seg. Hele stykket blir raskere og sterkere, til det braker." },
    { gjor: "Legg fram et ark og fargestifter. Hør musikken én gang med lukkede øyne. Hør den en gang til mens du tegner. Tegn det du ser for deg, eller bare streker som passer.\n\nHeng opp tegningene ved siden av hverandre. De blir helt ulike, og ingen av dem er feil.", navn: "Tegn det du hører" },
    { snakk: "Hva i musikken fikk deg til å tegne det du tegnet? Var det tempoet, styrken eller tonene?" },
    { gjor: "**Slik gjør dere:** Noen synger, og resten lager været.\n\n1. Begynn helt stille. Gni hendene mot hverandre.\n2. En leder viser neste rute. Én etter én bytter dere.\n3. Når alle tramper, er det torden.\n4. Gå bakover gjennom rutene, til det er stille.", navn: "Regnvær med hendene", f: regnet() },
    visa("plask_i_en_pytt", { b: 660, t: "Sangen gynger, som når du hopper fra pytt til pytt." })],
  oppg: [
    O(3, "Hvordan skal musikken være? Sett kryss for ett ord i hver rute.", ark(1000, 300, ["", "lys", "mørk", "rask", "langsom", "sterk", "svak"].map((t, i) => i ? TX(250 + i * 112 - 40, 40, t, { s: 26 }) : "").join("") + [["🐻", "bjørn"], ["🦋", "sommerfugl"]].map(([e, t], j) => { const y = 60 + j * 120; return R(6, y, 988, 112, j ? "#fff" : "#f3f8fd", 14, 2.2) + TX(66, y + 76, e, { s: 58 }) + TX(110, y + 66, t, { s: 27, a: "start" }) + [1, 2, 3, 4, 5, 6].map(i => rute(250 + i * 112 - 70, y + 26, 58)).join("") + [2, 4].map(i => strek(`M${250 + i * 112 + 16} ${y + 14}v84`, "#a9b1c4", 2.4)).join(""); }).join(""), "En tabell med bjørn og sommerfugl og seks ord å krysse av for"), "For eksempel: Bjørn: mørk, langsom, sterk. Sommerfugl: lys, rask, svak. Har du valgt noe annet, må du kunne si hvorfor."),
    O(5, "Lag en lydfortelling med fire bilder. Tegn det som skjer øverst. Skriv eller tegn lyden under. Hva bruker du til å lage lyden?", ark(1000, 380, [0, 1, 2, 3].map(i => R(6 + i * 249, 6, 240, 230, "#fff", 12, 2.4) + R(6 + i * 249, 246, 240, 128, "#f3f8fd", 12, 2.4) + TX(30 + i * 249, 42, i + 1, { s: 28 })).join(""), "Fire tomme ruter til tegninger og fire til lyder"), "", { fri: true })] },
{ navn: "Jeg liker den fordi …", ferd: ["mu2-ord"], km: "KM13714 KM13715", antall: [1, 0, 1, 0, 0],
  inn: ["Una og Leo krangler på bussen. Una vil høre noe rolig. Leo vil høre en marsj.\n\n«Din er kjedelig!»\n\n«Din er **bråkete**!»\n\n«Stopp en hal», sier Tiril. «Dere har sagt hva dere **ikke** liker. Hva **gjør** musikken, da?»",
    "Ingen musikk er feil å like. Folk liker ulike ting, og det kan forandre seg. Men hvis du sier **hvorfor**, kan den andre høre det du hører. Da trenger du ord for musikk. Du har lært dem alle sammen.",
    { tab: [["Ord", "Spør deg selv"], ["**tempo**", "Går den raskt eller langsomt?"], ["**styrke**", "Er den sterk eller svak? Endrer den seg?"], ["**klang**", "Hvilke instrumenter eller stemmer hører jeg?"], ["**rytme**", "Korte slag, lange slag? Marsj eller vals?"], ["**melodi**", "Går den i trinn, eller hopper den?"], ["**form**", "Hva kommer igjen?"]] },
    { regel: "«Jeg liker den **fordi** …»\n\n- fordi pulsen er så tydelig at føttene går av seg selv.\n- fordi den er svak og langsom, og da blir jeg rolig.\n- fordi den minner meg om bestemor.", navn: "Si fordi" },
    "Her er sangen til Una.",
    { gjor: "**Slik gjør dere:** Syng sakte og svakt. Åpne og lukk hendene som små stjerner, ett blink på hvert slag. Prøv så å synge den som en rask marsj. Er det fremdeles en god natta-sang?", navn: "Blinkestjerner" },
    visa("blinke_stjerne", { b: 760, t: "Formen er A B A. Hør at starten kommer igjen til slutt." }),
    "Her er sangen til Leo. Den synges i mange barnetog 17. mai. Teksten er fra 1841, så noen ord er rare. «En alen» er et gammelt mål, litt over 60 centimeter.",
    ...visa("vi_ere_en_nasjon", { b: 760, delt: "Tekst til marsj: Tell én, to, én, to mens dere går.", t: "Tromma går på hvert slag. Notene er for en voksen som spiller." }),
    { gjor: "**Slik gjør dere:** Gå på rekke i takt. Trommeslageren går først og slår jevnt. Venstre fot på det tunge slaget. Vift med noe!", navn: "Barnetog" },
    { eks: "Leo hører på sangen til Una. Hva kan han si?", los: ["**Tempo:** «Den går langsomt.»", "**Melodi:** «Den hopper opp, og så går den ned.»", "**Form:** «Starten kommer igjen til slutt.»", "**Fordi:** «Den er fin, fordi slutten kommer hjem.»"], navn: "Leo prøver igjen" },
    { feil: "Den er bra. Den er dårlig.", rett: "Det sier hva du mener, men ikke hva du hører. Legg til «fordi», og bruk et ord for musikk." },
    "Ordene skal snart komme til nytte. For 2B har en plan: På **vårkonserten** kommer nesten hele Havna. Kanskje en av dem har hørt melodien før? De lager en plakat. Men hvordan forteller man om en melodi på et ark?",
    { f: plakat(), t: "Plakaten henger på butikken, på biblioteket og nede ved brygga." },
    "På veien hjem nynner Una på en ny sang. Marsjen til Leo fikk føttene til å gå. Denne er så rolig at hun nesten sovner. Hun liker begge to, og hun vet hvorfor.",
    visa("maaneskinn", { b: 700, maks: 590, t: "Prøv å synge den så svakt at ingen båter våkner." }),
    { gjor: "**Slik gjør dere:** Vugg fra side til side, ett vugg på hver takt. Én lager bølger ved å dra hånda sakte over bordet. Til slutt sier alle «sukk» på ordentlig.", navn: "Båter i måneskinn" }],
  oppg: [
    O(2, "Finn ordene som er motsatt av hverandre. Trekk strek.", kobl([["raskt", "svakt"], ["sterkt", "mørkt"], ["lyst", "langt"], ["kort", "langsomt"]], [0, 1, 2, 3], { h: 74 }), "Raskt og langsomt, sterkt og svakt, lyst og mørkt, kort og langt."),
    O(4, "Velg en sang du liker. Fyll ut.", rader([["🎵", "Sangen heter:"], ["🐇", "Tempo:"], ["📢", "Styrke:"], ["👂", "Jeg hører:"], ["💛", "Jeg liker den fordi:"]], { h: 92, alt: "Fem rader med plass til å skrive" }), "", { fri: true }),
    O(5, "Spør en voksen om en sang de liker, og hør den sammen. Skriv ett ord dere begge valgte, og ett ord der dere var uenige.", "", "", { linjer: 3 })] }],
  sam: ["Et **spørsmål** i musikk stopper på en tone som venter. Et **svar** ligner på spørsmålet og går hjem.", "Å **improvisere** er å finne på musikken mens du spiller.", "Musikk kan ligne på dyr, vær og historier. Vi velger lyst eller mørkt, raskt eller langsomt, sterkt eller svakt.", "Si hva du liker, og si **fordi**.", "**Gåten:** Spilledåsen er ikke ødelagt. Den spør, og den venter på et svar. Hvem har svaret?"] }];
}];
