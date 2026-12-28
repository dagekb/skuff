/* ============================================================
   Pianoboka: kapittel 15–20 (se bok.js for hvordan leksjonene skrives)
   ============================================================ */
(() => {
const BARE = { farger: false, bokstaver: false, rad: false };
const A = { C: "C3@5 E3@3 G3@1", F: "C3@5 F3@2 A3@1", G7: "B2@5 F3@2 G3@1", Am: "A2@5 C3@3 E3@1", Dm: "A2@5 D3@2 F3@1", E: "G#2@5 B2@3 E3@1", Em: "B2@5 E3@2 G3@1" }, ak = (...l) => l.map(n => [n, A[n]]), kl = (n, d = 2) => A[n].split(" ").join("+") + ":" + d;
const T3 = (a, b, c) => `${a}4@1 ${b}4@3 ${c}4@5`;

/* ==================== 15 Dur og moll ==================== */
kap("k15", { t: "Dur og moll", u: "Lys og mørk musikk", c: "#6b7ba0", m: "Stemningsmedaljen", mc: "#aab6d3", pr: "lage en hytte av pledd" });
lek("k15-hor", "Sol og regn", "", [
  ["Dur låter lyst og glad. Som sol!", "stemning", { slag: "dur" }],
  ["Moll låter mørkere. Litt trist, litt spennende. Som regn!", "stemning", { slag: "moll" }]
], { type: "hor", sp: "durmoll", runder: 8 });
lek("k15-tonen", "Én tone gjør forskjellen", "", [
  ["Ta en C-akkord. Flytt bare tonen i midten et halvt trinn ned.", "klaver", { fra: "E4", til: "Eb4", omr: ["C4", "G4"] }],
  ["Nå er det C-moll! Vi skriver Cm. C og G er de samme.", "klaver", { spill: "C4@1+E4@3+G4@5:2 C4@1+Eb4@3+G4@5:2", ark: true }]
], { type: "akkord", hand: "h", akk: [["C", T3("C", "E", "G")], ["Cm", T3("C", "Eb", "G")], ["F", "F4@1 A4@3 C5@5"], ["Fm", "F4@1 Ab4@3 C5@5"], ["G", "G4@1 B4@3 D5@5"], ["Gm", "G4@1 Bb4@3 D5@5"]], hint: "Bare tonen i midten flytter seg.", si: "Dur, moll, dur, moll. Bare langfingeren flytter seg." });
lek("k15-lam", "Et trist lam", "", [
  ["Hva skjer med Lille lam hvis vi bytter E med ess? Lammet har gått seg vill i tåka!", "klaver", { spill: "Eb4@3 D4@2 C4@1 D4@2 Eb4@3 Eb4@3 Eb4@3:2", ark: true }]
], { type: "spill", toneart: -3, h: "Eb4@3 D4@2 C4@1 D4@2 | Eb4@3 Eb4@3 Eb4@3:2 | D4@2 D4@2 D4@2:2 | Eb4@3 G4@5 G4@5:2 | Eb4@3 D4@2 C4@1 D4@2 | Eb4@3 Eb4@3 Eb4@3 Eb4@3 | D4@2 D4@2 Eb4@3 D4@2 | C4@1:4", tempo: 76, si: "Lille lam i moll. Langfingeren bor på den svarte tangenten nå." });
lek("k15-am", "Am, Dm og E", "", [
  ["A-moll har sine tre venner også: Am, Dm og E.", "klaver", { spill: `${kl("Am")} ${kl("Dm")} ${kl("E")} ${kl("Am")}`, h: "v", ark: true }],
  ["E-akkorden har giss i seg. Den lengter hjem til Am.", "symbol", { l: [["E", "spent"], ["Am", "hjemme"]], ms: 1500, toner: [["G#2", "B2", "E3"], ["A2", "C3", "E3"]] }]
], { type: "akkord", akk: ak("Am", "Dm", "Am", "E", "Am"), hint: "Se på notene, og finn dem én for én." });
lek("k15-skala", "A-moll", "", [
  ["A-moll bruker de samme hvite tangentene som C-dur, men starter på A.", "klaver", { spill: "A3 B3 C4 D4 E4 F4 G4 A4", hand: false, buer: true, bpm: 100 }],
  ["Oppskriften er en annen: helt, halvt, helt, helt, halvt, helt, helt.", "symbol", { l: [["1", "helt"], ["½", "halvt"], ["1", "helt"], ["1", "helt"], ["½", "halvt"], ["1", "helt"], ["1", "helt"]], ms: 400 }]
], { type: "skala", slag: "moll", toner: "A3@1 B3@2 C4@3 D4@1 E4@2 F4@3 G4@4 A4@5", si: "Bygg A-moll. Bare hvite tangenter, men ny oppskrift." });
lek("k15-giss", "Giss gir spenning", "", [
  ["Når tone nummer sju blir giss, vil den så gjerne opp til A. Hør!", "klaver", { spill: "E4 F4 G#4 A4:2", hand: false }],
  ["Dette heter harmonisk moll. Den låter nesten som et eventyr.", "klaver", { spill: "A3@1 B3@2 C4@3 D4@1 E4@2 F4@3 G#4@4 A4@5", bpm: 100, ark: true }]
], { type: "skala", slag: "harm", toner: "A3@1 B3@2 C4@3 D4@1 E4@2 F4@3 G#4@4 A4@5", si: "Bygg harmonisk A-moll. Mellom F og giss er det halvannet trinn!" });
lek("k15-snoen", "Snøen daler", "", [["Stille, stille snø. Spill så mykt du kan.", "stemning", { slag: "moll" }]], spiller("snoen-daler", { si: "En rolig vintersang i A-moll. Øv én hånd først." }));
lek("k15-scar", "Scarborough Fair", "", [["En gammel engelsk sang om et marked langt borte. Den er verken helt dur eller helt moll.", "puls", { takt: 3, bpm: 100 }]], spiller("scarborough-bass", { si: "Som å gå på en lang vei i tåke." }));
lek("k15-green", "Greensleeves", "bindebue", [["En bue mellom to like noter heter bindebue. Spill bare den første, og hold helt til den andre er ferdig.", "ark", { h: "A4:2.5 B4:.5 | C5:2.5 D5:.5", takt: "6/8", bpm: 70 }], ["Denne er over 400 år gammel! Den vugger i 6/8.", "puls", { takt: 3, n: 6, bpm: 150, runder: 3 }]], spiller("greensleeves-bass", { si: "Se etter fiss og giss. Fortegnene gjelder ut takten." }));
lek("k15-kalinka", "Kalinka", "", [["En russisk sang om et bær. Den starter sakte og blir raskere og raskere!", "tempo", { l: [["🐢", "Sakte", 70], ["🐇", "Fort", 150]] }]], spiller("kalinka-bass", { si: "Start sakte. Når du kan den, øker du farten litt hver gang." }));
lek("k15-lag", "Lag et eventyr", "", [
  ["Siden spiller mørke akkorder. Hva skjer i eventyret ditt? Kommer det et troll?", "dyr", { l: ["ugle", "bjorn"], toner: "A3 C4 E4 G#4", ms: 380 }],
  ["Giss gjør det skummelt. A er hjemme.", "klaver", { spill: "E4 F4 G#4 A4:2", hand: false }]
], { type: "lag", komp: "moll", toner: "A3 B3 C4 D4 E4 F4 G#4 A4", omr: ["A3", "B4"], min: 8, navn: "Mitt eventyr", tips: "Tips: Begynn lavt og stille. Slutt på A." });
prove("Prøve: Dur eller moll?", [{ type: "hor", sp: "durmoll", runder: 6 }, { type: "skala", slag: "moll", toner: "A3@1 B3@2 C4@3 D4@1 E4@2 F4@3 G4@4 A4@5" }, { type: "spill", h: "A3@1 C4@3 E4@5 C4@3 | D4@4 C4@3 B3@2:2 | A3@1 C4@3 E4@5 E4@5 | D4@4 B3@2 A3@1:2", tempo: 80, vis: BARE, si: "En liten melodi i A-moll." }]);

/* ==================== 16 Uttrykk ==================== */
kap("k16", { t: "Uttrykk", u: "Spill så noen kjenner det", c: "#d8322a", m: "Hjertemedaljen", mc: "#ff8f88", pr: "en rolig kveld med favorittfilmen" });
lek("k16-fp", "Forte og piano", "f p", [
  ["Musikere bruker italienske ord. Piano betyr svakt, og forte betyr sterkt.", "symbol", { l: [["<i>p</i>", "piano: svakt"], ["<i>f</i>", "forte: sterkt"]], toner: ["C4", "C4"], styrke: [.15, 1], ms: 1200 }],
  ["Instrumentet heter egentlig pianoforte, fordi det kan begge deler!", "bolger", { l: [["piano", "mus", "E4", .15, 60, 1.2], ["forte", "love", "E4", 1, 60, 1.2]] }]
], { type: "styrke", h: H5("C D E C | C D E C | E F G:2 | E F G:2"), slag: "p p p p f f f f p p p f f f".split(" "), dyn: [[0, "p"], [4, "f"], [8, "p"], [12, "f"]], si: "Trykk øverst på tangenten for svakt, og nederst for sterkt." });
lek("k16-fire", "Fire styrker", "mf mp", [
  ["Mellom p og f finnes mezzopiano og mezzoforte. Mezzo betyr halvt.", "symbol", { l: [["<i>p</i>", "svakt"], ["<i>mp</i>", "litt svakt"], ["<i>mf</i>", "litt sterkt"], ["<i>f</i>", "sterkt"]], toner: ["G4", "G4", "G4", "G4"], styrke: [.14, .34, .6, 1] }],
  ["Fra svakest til sterkest: p, mp, mf, f.", "kile", {}]
], { type: "quiz", si: "Kan du tegnene?", q: [
  { s: "Hva betyr <i>p</i>?", v: ["Svakt", "Sterkt", "Pause"], f: "Ja, piano er svakt." }, { s: "Hva betyr <i>f</i>?", v: ["Sterkt", "Fort", "Ferdig"], f: "Ja, forte er sterkt." }, { s: "Hvilken er sterkest?", v: ["<i>f</i>", "<i>mf</i>", "<i>mp</i>"], f: "Ja! f er sterkere enn mf." },
  { s: "Hvilken er svakest?", v: ["<i>p</i>", "<i>mp</i>", "<i>mf</i>"], f: "Ja, p er svakest av dem." }, { s: "En vuggesang skal helst være …", v: ["<i>p</i>", "<i>f</i>"], f: "Ja, svakt, ellers våkner alle." }] });
lek("k16-opp", "Sterkere og sterkere", "crescendo", [["Tegnet åpner seg som en munn. Da spiller du litt sterkere for hver tone.", "kile", {}], ["Øverst på tangenten er det svakt. Flytt fingeren litt lenger ned for hver tone.", "klaver", { spill: H5("C D E F G:2"), styrke: [.15, .3, .5, .75, 1], ark: true }]], { type: "styrke", h: H5("C D E F | G:4 | C D E F | G:4"), slag: "p opp opp opp opp p opp opp opp opp".split(" "), kile: [[0, 5, "opp"], [8, 13, "opp"]], si: "Start svakt, øverst på tangenten. Gå litt lenger ned for hver tone." });
lek("k16-ned", "Svakere og svakere", "diminuendo", [["Tegnet lukker seg. Musikken går langt, langt bort.", "kile", { ned: true, toner: [67, 65, 64, 62, 60] }], ["Begynn nederst på tangenten. Flytt fingeren litt lenger opp for hver tone.", "klaver", { spill: H5("G F E D C:2"), styrke: [1, .75, .5, .3, .15], ark: true }]], { type: "styrke", h: H5("G F E D | C:4 | G F E D | C:4"), slag: "f ned ned ned ned f ned ned ned ned".split(" "), kile: [[0, 5, "ned"], [8, 13, "ned"]], si: "Start sterkt, nederst på tangenten. Gå litt lenger opp for hver tone." });
lek("k16-leg", "Legato: tonene holder hender", "legato", [
  ["Legato betyr bundet. Hold tonen til du trykker den neste, så det ikke blir hull.", "ark", { h: H5("C D E F G:2"), bue: [[0, 4]], skjul: false }],
  ["Buen over notene viser at de hører sammen. Gå fra finger til finger, som når du går.", "hand", { h: "h", ms: 480, runder: 2 }]
], { type: "anslag", h: H5("C D E F | G F E D | C E G E | C:4"), bue: [[0, 7], [8, 12]], slag: "bbbbbbbbbbbbl".split(""), sek: .8, si: "Trykk neste tangent før du slipper den forrige." });
lek("k16-stac", "Staccato: varme tangenter", "staccato", [
  ["Staccato betyr kort. Tangenten er brennvarm! Trykk og slipp med en gang.", "ark", { h: H5("C E G E C:2"), stak: true, skjul: false }],
  ["Prikken over eller under noten betyr staccato. Prikken bak noten betyr noe annet: lengre.", "symbol", { l: [["♩̣", "kort"], ["♩.", "lengre"]] }]
], { type: "anslag", h: H5("C E G E | F D F D | G G E E | C:4"), stak: true, slag: "kkkkkkkkkkkkl".split(""), si: "Korte hopp på varme tangenter. Den siste er lang." });
lek("k16-hor", "Hvordan spilles det?", "", [["Hør etter: Er det bundet eller kort? Svakt eller sterkt?", "ark", { h: H5("C D E F G"), stak: true, skjul: false }]], { type: "hor", sp: ["legstac", "sterksvak", "tempo"], runder: 9 });
lek("k16-tempo", "Tempo på italiensk", "tempoord", [["Også farten har egne ord. Largo er bredt og sakte, andante er gående, allegro er raskt.", "tempo", {}]], [{ type: "par", par: [["🐢", "Largo"], ["🚶", "Andante"], ["🐇", "Allegro"], ["<i>p</i>", "svakt"], ["<i>f</i>", "sterkt"], ["♩̣", "staccato"]].map(([a, b]) => [`<span class="ak stor">${a}</span>`, `<span class="ak">${b}</span>`]), si: "Finn tegnet og ordet som hører sammen." }, { type: "hor", sp: "tempo", runder: 4 }]);
lek("k16-maur", "Maurmarsjen", "", [["Tusen maur marsjerer. Lett og kort! Venstre hånd er føttene deres.", "puls", { takt: 2, bpm: 110, runder: 3 }]], spiller("maurmarsjen", { si: "Lette, korte toner. Marsj i to-takt." }));
lek("k16-haydn", "Overraskelsen", "", [
  ["Haydn laget en stille melodi med et kjempebrak i, så publikum skulle skvette!", "symbol", { l: [["<i>p</i>", "liste seg"], ["<i>f</i>", "BANG!"]], toner: ["C4", ["G2", "D3", "G3", "B3", "G4"]], styrke: [.15, 1], ms: 1500 }]
], spiller("haydn-full", { si: "List deg stille fram … til braket kommer." }));
lek("k16-rit", "Senk farten til slutt", "ritardando", [
  ["Mot slutten kan du bli litt langsommere, som en sykkel som ruller mot døra. Det heter ritardando.", "tempo", { l: [["🚲", "Vanlig fart", 110], ["🏠", "Ritardando", 62]] }]
], spiller("aura-lee-bass", { si: "Syng med fingrene, og senk farten i de siste to taktene." }));
lek("k16-pedal", "Pedalen", "pedal", [
  ["Den høyre pedalen løfter alle demperne. Da klinger strengene videre selv om du slipper.", "hammer", { pedal: true }],
  ["Bytter akkorden, må pedalen opp og ned igjen. Ellers blir det grøt!", "symbol", { l: [["⤓", "pedal ned"], ["⤒", "pedal opp"]] }]
], { type: "pedal", h: "r:2 C4@1 E4@3 | r:2 C4@1 F4@4 | r:2 B3@1 F4@5 | r:2 C4@1 E4@3:1", v: "C3@5 G3@1 r:2 | C3@5 A3@1 r:2 | B2@5 G3@1 r:2 | C3@5 G3@1 r:2", ped: [[0, "ned"], [4, "opp"], [4, "ned"], [8, "opp"], [8, "ned"], [12, "opp"], [12, "ned"], [16, "opp"]], tempo: 80, si: "Pedalen er knappen under tangentene. Ned, fire toner, opp og ned igjen." });
lek("k16-puste", "Musikken puster", "", [
  ["Musikk har setninger, akkurat som når vi snakker. Løft hånda litt og pust mellom dem.", "ark", { h: H5("E F G:2 | E D C:2"), bue: [[0, 2], [4, 6]], takt: "4/4", skjul: false }]
], spiller("amazing-bass", { si: "Pust sammen med musikken. Hver bue er én setning." }));
lek("k16-morgen", "Morgenstemning", "", [["Sola står opp i Griegs musikk. Start stille, og la lyset vokse.", "kile", { toner: [67, 64, 62, 60, 62] }]], spiller("morgen", { si: "Mykt og bundet. Bølgene vugger i 6/8." }));
prove("Prøve: Spill med følelse", [
  { type: "hor", sp: ["legstac", "sterksvak"], runder: 4 }, { type: "anslag", h: H5("C D E F | G E C:2"), slag: "bbblkkl".split(""), sek: .7, si: "Først bundet, så korte. Siste er lang." }, { type: "styrke", h: H5("C D E F G F E D C:2"), slag: "p opp opp opp opp ned ned ned ned".split(" "), kile: [[0, 4, "opp"], [4.5, 9, "ned"]], si: "Voks mot toppen, og bli borte igjen." }]);

/* ==================== 17 Jul ==================== */
kap("k17", { t: "Jul ved pianoet", u: "Sanger til juletreet", c: "#1f9d55", m: "Julestjernen", mc: "#ffcf3f", pr: "pepperkaker og kakao" });
lek("k17-jingle", "Jingle Bells", "", [["Bjellene klinger på sleden! Refrenget bruker bare fem toner.", "dyr", { l: ["rev", "pingvin"], toner: "E4 E4 E4 E4 E4 E4", ms: 330 }]], spiller("jingle", { si: "Bjeller i farta! Alle fem fingrene er hjemme på C." }));
lek("k17-jingle2", "Jingle Bells med bjørn", "", [["Nå kommer bjørnen på besøk i sleden.", "dyr", { l: ["bjorn", "pingvin"], toner: "C3 E4 E4 C3 E4 E4", ms: 330 }]], spiller("jingle-bass", { si: "Bassen spiller på den første tonen i takten." }));
lek("k17-enebaer", "Så går vi rundt", "", [["Hold hender, og gå rundt treet. En, to, en, to.", "puls", { takt: 2, bpm: 104, runder: 3 }]], spiller("enebaer", { si: "Så går vi rundt om en enebærbusk. Lett og muntert." }));
lek("k17-rytme", "Klapp jula inn", "", [["Kjenner du igjen rytmen i «Bjelleklang»? Kort, kort, lang!", "verdi", { d: [1, 1, 2, 1, 1, 2], ord: ["bjel", "le", "klang", "bjel", "le", "klang"] }], ["Tell med i takten: en, to, tre-fire.", "puls", { bpm: 96 }]], { type: "rytme", m: ["1 1 2 | 1 1 2 | 1 1 1.5 .5 | 4", ".5 .5 1 .5 .5 1 | 1 1 2", "1.5 .5 1 1 | 2 2 | .5 .5 .5 .5 1 1 | 4"], bpm: 92 });
lek("k17-glade", "Glade jul", "", [["En stille sang fra Østerrike. Første gang ble den sunget til gitar, julaften 1818.", "puls", { takt: 3, n: 6, bpm: 120, runder: 2 }]], spiller("glade-jul-bass", { si: "Rolig og mykt. Rytmen er lang-kort-lang, som en vugge." }));
lek("k17-julekveld", "Jeg er så glad", "", [["«Jeg er så glad hver julekveld» er en norsk julesang. Marie Wexelsen skrev teksten.", "dyr", { l: ["mus", "katt"], toner: "G4 E4 G4 C5", ms: 420 }]], spiller("julekveld-bass", { si: "Tenk på alle lysene på treet." }));
lek("k17-onske", "En god jul til alle", "", [["Engelske barn gikk fra dør til dør og ønsket god jul med denne.", "puls", { takt: 3, bpm: 132, runder: 3 }]], spiller("onske-bass", { si: "Glad og rask vals. Den har opptakt." }));
lek("k17-ojul", "O jul med din glede", "", [["«Vi klapper i hendene, vi synger og vi ler.» Husk å klappe!", "dyr", { l: ["frosk", "rev", "katt"], toner: "C4 E4 G4 C5", ms: 330 }]], spiller("ojul-bass", { si: "Syng, spill og klapp." }));
lek("k17-joy", "Joy to the World", "", [["Begynnelsen er en hel C-dur-skala nedover! Bare med en spesiell rytme.", "klaver", { spill: "C5:1 B4:.75 A4:.25 G4:1.5 F4:.5 E4 D4 C4:2", hand: false, bpm: 80, ark: true }]], spiller("joy-bass", { si: "Skalaen ned, og så opp igjen. Stort og festlig!" }));
lek("k17-hvilken", "Hvilken julesang?", "", [["Hør begynnelsen, og gjett sangen.", "dyr", { l: ["ugle", "pingvin"], toner: "E4 E4 E4", ms: 330 }]], { type: "hor", sp: "sang", fra: ["jingle", "enebaer", "glade-jul-bass", "julekveld-bass", "onske-bass", "ojul-bass", "joy-bass"], runder: 6 });
lek("k17-tannenbaum", "O Tannenbaum", "", [["En sang til juletreet, som er grønt både sommer og vinter.", "puls", { takt: 3, bpm: 96 }]], spiller("tannenbaum-akkord", { si: "Rolig vals med opptakt. Husk fiss i G-dur." }));
lek("k17-hall", "Deck the Halls", "", [["Pynt huset! «Fa la la la la» er den morsomste delen.", "puls", { bpm: 126 }]], spiller("hall-full", { si: "Rask og munter. Ta «fa la la» sakte først." }));
prove("Prøve: Julekonsert", [{ type: "hor", sp: "sang", fra: ["jingle", "enebaer", "glade-jul-bass", "ojul-bass", "joy-bass"], runder: 3 }, spiller("deilig-jorden-bass", { si: "Deilig er jorden. En ny julesang til prøven. Øv gjerne i deler." })]);

/* ==================== 18 Boogie, blues og swing ==================== */
kap("k18", { t: "Boogie, blues og swing", u: "Musikk som svinger", c: "#7a4b2a", m: "Bluesmedaljen", mc: "#c99a6b", pr: "dansefest i stua" });
lek("k18-swing", "Lang-kort: det svinger", "swing", [
  ["I swing er de raske notene ikke like lange. Den første er lang, den andre kort. Du-ba, du-ba!", "verdi", { d: [1, .5, 1, .5], ord: ["duuu", "ba", "duuu", "ba"], bpm: 130 }],
  ["Knips på to og fire. Da begynner det å svinge!", "puls", { slag: [0, 1, 0, 1], bpm: 100, runder: 3 }]
], { type: "rytme", swing: true, m: [".5 .5 .5 .5 1 1", ".5 .5 1 .5 .5 1 | .5 .5 .5 .5 2", "1 .5 .5 1 .5 .5 | 1 1 2"], bpm: 92, si: "Notene ser vanlige ut, men spilles lang-kort. Hør først!" });
lek("k18-bass", "Boogiebassen", "", [
  ["Boogie begynner i venstre hånd. C, E, G, A og ned igjen. Som et tog!", "klaver", { spill: "C3@5 E3@3 G3@2 A3@1 G3@2 E3@3", h: "v", ark: true, bpm: 130 }]
], { type: "spill", v: "C3@5 E3@3 G3@2 A3@1 | G3@2 E3@3 C3@5:2 | C3@5 E3@3 G3@2 A3@1 | C4@1 A3@2 G3@2 E3@3 | C3@5:4", tempo: 116, si: "Venstre hånd går som et tog. Jevnt og trutt." });
lek("k18-tolv", "Tolv takter", "tolvtakter", [
  ["Bluesen har en fast form med tolv takter. C, F, C, G, F, C.", "blues"],
  ["Først fire takter C. Så to F og to C. Så G, F, C, C.", "blues"]
], [{ type: "spill", v: "C3@5:2 G3@1:2 | C3@5:2 G3@1:2 | C3@5:2 G3@1:2 | C3@5:2 G3@1:2 | F2@5:2 C3@1:2 | F2@5:2 C3@1:2 | C3@5:2 G3@1:2 | C3@5:2 G3@1:2 | G2@5:2 D3@1:2 | F2@5:2 C3@1:2 | C3@5:2 G3@1:2 | C3@5:4", akk: "C | C | C | C | F | F | C | C | G | F | C | C", tempo: 108, si: "Hele bluesen med bare to toner i hver takt." }, { type: "quiz", si: "Kan du bluesen?", q: [{ s: "Hvor mange takter er en vanlig blues?", v: ["12", "8", "4"], f: "Ja, tolv." }, { s: "Hvilke tre akkorder bruker blues i C?", v: ["C, F og G", "C, Am og Dm", "Bare C"], f: "Ja, C, F og G." }, { s: "Hvilken akkord kommer etter fire takter C?", v: ["F", "G", "Am"], f: "Ja, F i to takter." }] }]);
lek("k18-boogie", "Første boogie", "", [["Boogiebass i venstre, og korte svar i høyre.", "blues"]], spiller("forste-boogie", { hender: "v", si: "Venstre hånd først, til den går av seg selv. Så begge." }));
lek("k18-blaa", "Den blå tonen", "bluestone", [
  ["Bytt E med ess, så låter det blått! Slike toner heter blå toner.", "klaver", { fra: "E4", til: "Eb4", omr: ["C4", "G4"] }],
  ["Bluesskalaen har seks toner: C, ess, F, fiss, G og bess.", "klaver", { spill: "C4@1 Eb4@2 F4@3 F#4@4 G4@1 Bb4@2 C5@3", bpm: 110, ark: true }]
], { type: "skala", slag: "blues", toner: "C4@1 Eb4@2 F4@3 F#4@4 G4@1 Bb4@2 C5@3", si: "Bygg bluesskalaen. Tallene viser hvor langt du skal gå." });
lek("k18-riff", "Et kult riff", "", [["Et riff er en liten bit som kommer om og om igjen. Dette sitter fort!", "klaver", { spill: "C4@1 Eb4@3:.5 E4@3:.5 G4@5 r:1", bpm: 100, ark: true, igjen: true }]], { type: "spill", swing: 1, h: "C4@1 Eb4@2:.5 E4@3:.5 G4@5 r:1 | C4@1 Eb4@2:.5 E4@3:.5 C4@1 r:1 | C4@1 Eb4@2:.5 E4@3:.5 G4@5 A4@5 | G4@4 E4@2 C4@1:2", tempo: 96, si: "Fra den blå ess og rett opp til E. Så sier du: kult!" });
lek("k18-synkope", "Midt imellom", "synkope", [
  ["En synkope kommer mellom slagene, der du ikke venter den. Kort, laaang, kort.", "verdi", { d: [.5, 1, .5, 2], ord: ["og", "TAAA", "og", "ta-a"], bpm: 84 }],
  ["Tell «en og to og». Den lange starter på det første «og».", "verdi", { d: [.5, 1, .5, 1, 1], ord: ["en", "og-to", "og", "tre", "fire"], bpm: 72 }]
], { type: "rytme", m: [".5 1 .5 1 1", ".5 1 .5 2 | .5 1 .5 2", "1 .5 1 .5 1 | .5 1 .5 2"], bpm: 80, si: "Kort, lang, kort. Fortsett å telle inni deg." });
lek("k18-svar", "Rop og svar", "", [["I blues roper én, og en annen svarer. Jeg roper, du svarer!", "dyr", { l: ["frosk", "rev"], toner: "C4 Eb4 F4 G4", ms: 330 }]], { type: "herm", bpm: 92, vis: 1, fraser: ["C4@1 Eb4@2 C4@1:2", "G4@5 F4@4 Eb4@2 C4@1", "C4@1:.5 Eb4@2:.5 F4@4 G4@5:2", "G4@5:.5 G4@5:.5 F4@4 Eb4@2 C4@1", "C4@1 Eb4@2:.5 E4@3:.5 G4@5:2"], si: "Hør ropet, og svar med det samme." });
lek("k18-frosk", "Froskeblues", "", [["Kvekk! En hel blues om en frosk som ikke gidder å hoppe.", "dyr", { l: ["frosk"], toner: "C4 Eb4 F4 Eb4 C4", ms: 360 }]], spiller("froskeblues", { si: "Lat og tung. Tolv takter." }));
lek("k18-saints", "When the Saints", "", [["Tidlig jazz fra New Orleans. Hele byen marsjerer!", "puls", { bpm: 120 }]], spiller("saints-akkord", { si: "Med akkorder og godt humør." }));
lek("k18-swingkatt", "Swingkatten", "", [["Katten knipser med halen på to og fire. En-TO-tre-FIRE.", "puls", { slag: [0, 1, 0, 1], bpm: 112 }]], spiller("swingkatten", { si: "Swing: lang-kort i de raske notene." }));
lek("k18-tog", "Togboogie", "", [["Siste boogie! Toget går fortere og fortere. Start sakte.", "blues"]], spiller("togboogie", { hender: "v", si: "Lær bassen helt utenat først." }));
lek("k18-lag", "Din egen blues", "", [["Siden spiller tolv takter blues. Du finner på!", "blues"], ["Bruk tonene med prikk: C, ess, F, fiss, G og bess. Alt låter kult.", "klaver", { spill: "C4@1 Eb4@2 F4@3 G4@1 Bb4@2 G4@1 F4@3 Eb4@2 C4@1", bpm: 130 }]], { type: "lag", komp: "blues", toner: "C4 Eb4 F4 F#4 G4 Bb4 C5", omr: ["C4", "C5"], min: 10, navn: "Min blues", tips: "Tips: Spill et lite riff. Vent. Spill det igjen." });
prove("Prøve: Svinger det?", [{ type: "rytme", swing: true, m: [".5 .5 1 .5 .5 1 | .5 1 .5 2"], bpm: 88 }, { type: "skala", slag: "blues", toner: "C4@1 Eb4@2 F4@3 F#4@4 G4@1 Bb4@2 C5@3" }, { type: "spill", swing: 1, h: "C4@1 Eb4@2:.5 E4@3:.5 G4@5:2 | F4@4 Eb4@2 C4@1:2 | G4@5:.5 F4@4:.5 Eb4@2 C4@1:2", v: "C3@5 E3@3 G3@2 A3@1 | F3@5 A3@3 C4@1 A3@3 | C3@5 G3@1 C3@5:2", tempo: 100, vis: BARE, si: "Et lite blueskor med begge hender." }]);

/* ==================== 19 Klassiske perler ==================== */
kap("k19", { t: "Klassiske perler", u: "Musikk som har levd i hundrevis av år", c: "#a87bd1", m: "Mestermedaljen", mc: "#d3b4ef", pr: "gå på en konsert sammen" });
// Noe nytt i takten eller notene som må forklares først
const NYTT = {
  "k19-elise": ["3/8", ["Taktarten er 3/8: tre åttedeler i hver takt. De fleste notene er sekstendedeler, to på hvert slag.", "ark", { h: "E5:.25 D#5:.25 | E5:.25 D#5:.25 E5:.25 B4:.25 D5:.25 C5:.25 | A4:1.5", takt: "3/8", opptakt: .5, bpm: 44 }]],
  "k19-maane": ["12/8", ["Taktarten er 12/8: fire store slag, og tre små toner på hvert.", "ark", { h: "E4:.5 A4:.5 C5:.5 E4:.5 A4:.5 C5:.5 E4:.5 A4:.5 C5:.5 E4:.5 A4:.5 C5:.5", takt: "12/8", bpm: 80 }]]
};
// id, tittel, sang, forklaring, scene, valg, det barnet skal gjøre
[
  ["k19-largo", "Dvořák: Largo", "largo", "Dvořák skrev dette da han bodde i Amerika og lengtet hjem.", "puls", { bpm: 60 }, "Så rolig du klarer. Tell inni deg."],
  ["k19-ode", "Beethoven: Ode til gleden", "ode-full", "Da Beethoven laget denne, kunne han nesten ikke høre. Musikken var inni hodet hans.", "klaver", { spill: H5("E E F G"), ark: true }, "Du kan melodien. Nå er venstre hånd med for fullt."],
  ["k19-brahms", "Brahms: Vuggevise", "brahms-bass", "Brahms laget den til en venn som hadde fått en baby.", "puls", { takt: 3, bpm: 72 }, "Mykt og bundet. Ingen skal våkne!"],
  ["k19-kanon", "Pachelbel: Kanon", "kanon-bass", "De samme basstonene går om og om igjen, mens melodien vokser oppå.", "klaver", { spill: "C3 G2 A2 E2 F2 C2 F2 G2", hand: false, bpm: 90 }, "Lær basstonene først. De er like hele veien."],
  ["k19-svane", "Tsjajkovskij: Svanesjøen", "svanesjoen", "En ballett om en prinsesse som er forvandlet til en svane.", "stemning", { slag: "moll" }, "La melodien gli som en svane over vannet."],
  ["k19-vaaren", "Vivaldi: Våren", "vaaren", "Vivaldi malte årstidene med musikk. Hør, fuglene synger igjen!", "dyr", { l: ["fugl"], toner: "C5 E5 E5 E5 D5 C5 G5", ms: 260 }, "Lett og glad, som den første varme dagen."],
  ["k19-cancan", "Offenbach: Can-can", "cancan", "En vill dans med høye spark. Den skal gå fort, men lær den sakte!", "tempo", { l: [["🐢", "Slik øver vi", 80], ["💃", "Slik danser de", 180]] }, "Sakte først. Fart kommer av seg selv."],
  ["k19-dovre", "Grieg: I Dovregubbens hall", "dovre-full", "Trollene kommer nærmere og nærmere. Musikken blir sterkere og raskere hele tiden.", "kile", { toner: [57, 59, 60, 62, 64] }, "Start stille og sakte. Slutt med brak!"],
  ["k19-preludium", "Bach: Preludium i C", "preludium", "Bach laget et helt stykke av bare brutte akkorder. Hver takt er én akkord.", "klaver", { spill: "C4 E4 G4 C5 E5 G4 C5 E5", hand: false, bpm: 160 }, "Finn akkorden i hver takt, så husker du lettere."],
  ["k19-nachtmusik", "Mozart: En liten nattmusikk", "nachtmusik", "Mozart skrev musikk til hagefester. Denne er en av dem alle kjenner.", "dyr", { l: ["katt", "rev"], toner: "G4 D4 G4 D4 G4 D4 G4 B4 D5", ms: 230 }, "Klar og tydelig, som et rop over hagen."],
  ["k19-donau", "Strauss: An der schönen blauen Donau", "donau", "En vals om en stor elv. I Wien danser de til den nyttårsaften.", "puls", { takt: 3, bpm: 140, runder: 3 }, "En-to-tre! La melodien svaie."],
  ["k19-menuett", "Petzold: Menuett i G", "menuett-full", "Bachs familie hadde den i noteboka si. Lenge trodde alle at Bach hadde laget den.", "puls", { takt: 3, bpm: 108 }, "Lett dans i tre-takt. Ta fire takter om gangen."],
  ["k19-elise", "Beethoven: Für Elise", "elise-full", "Ingen vet helt sikkert hvem Elise var. Men alle kjenner sangen hennes.", "klaver", { spill: "E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4", hand: false, bpm: 120 }, "E og diss vugger fram og tilbake. Stille og mykt."],
  ["k19-entertainer", "Joplin: The Entertainer", "entertainer", "Ragtime betyr «fillete takt». Melodien kommer hele tiden mellom slagene.", "verdi", { d: [.5, 1, .5, 1, 1], ord: ["og", "TA", "og", "ta", "ta"] }, "Ikke for fort! Det sa Joplin selv også."],
  ["k19-gymnopedie", "Satie: Gymnopédie nr. 1", "gymnopedie", "Langsom og litt drømmende. Akkordene svever.", "puls", { takt: 3, bpm: 66 }, "Pedal, god tid og myke hender."],
  ["k19-maane", "Beethoven: Måneskinnssonaten", "maaneskinnssonaten", "Navnet kom etter at Beethoven var død. En dikter syntes den lignet på måneskinn over vann.", "stemning", { slag: "moll" }, "Tre og tre toner, helt jevnt, som bølger i mørket."],
  ["k19-fransk", "Tsjajkovskij: Gammel fransk sang", "gammel-fransk", "Tsjajkovskij laget et helt album med små stykker for barn. Denne sangen er med der.", "stemning", { slag: "moll" }, "Rolig og litt trist. Husk de to ♭-ene: bess og ess."],
  ["k19-mozart", "Mozart: Sonate i C", "mozart", "Mozart skrev at sonaten var for nybegynnere. Han var nok litt streng!", "klaver", { spill: "C5:2 E5 G5 B4:1.5 C5:.25 D5:.25 C5", hand: false, bpm: 120, ark: true }, "Venstre hånd er bølgeakkordene du kan fra kapittel 12."]
].forEach(([id, t, s, tekst, sc, p, si]) => lek(id, t, NYTT[id] ? NYTT[id][0] : "", [[tekst, sc, p], ...(NYTT[id] ? [NYTT[id][1]] : [])], spiller(s, { si })));
lek("k19-hvem", "Hvem laget den?", "", [["Husker du hvem som laget hva?", "dyr", { l: ["ugle"], stort: "?" }], ["Tenk på sangen inni deg. Da kommer ofte navnet også.", "ark", { h: "E4 E4 F4 G4 | G4 F4 E4 D4", bpm: 110 }]], { type: "quiz", si: "Hvem laget musikken?", q: [["ode", "Ode til gleden", "Beethoven", "Grieg", "Satie"], ["morgen", "Morgenstemning", "Grieg", "Mozart", "Bach"], ["preludium", "Preludium i C", "Bach", "Joplin", "Grieg"], ["vaaren", "Våren", "Vivaldi", "Beethoven", "Satie"], ["entertainer", "The Entertainer", "Joplin", "Bach", "Haydn"], ["svanesjoen", "Svanesjøen", "Tsjajkovskij", "Vivaldi", "Mozart"]].map(([s, t, ...v]) => ({ s: `Hvem laget «${t}»?`, v, f: `Ja, ${v[0]}!`, lyd: () => { if (SANGER[s]) return OVELSE.avspill(MUSIKK.utdrag(MUSIKK.tolk(SANGER[s]), { til: 2 }), { bpm: SANGER[s].tempo }); } })) });
prove("Prøve: Klassisk mester", [{ type: "hor", sp: "sang", fra: ["ode", "largo", "vaaren", "svanesjoen", "cancan", "nachtmusik", "donau", "elise"], runder: 4 }, spiller("pomp", { si: "Elgar laget denne marsjen til fest og stor stas. Rak rygg!" })]);

/* ==================== 20 Lag din egen musikk ==================== */
kap("k20", { t: "Lag din egen musikk", u: "Nå er du komponisten", c: "#ff5ea8", m: "Komponistmedaljen", mc: "#ffcf3f", pr: "holde konsert for besteforeldre" });
lek("k20-svart", "Bare svarte tangenter", "", [["Bruk bare de svarte tangentene. Da passer alle tonene sammen, uansett hva du gjør!", "klaver", { lys: "F#4 G#4 A#4 C#5 D#5", omr: ["C4", "E5"], ms: 450 }], ["Trykk «Ta opp», spill, og trykk «Ferdig». Så kan du høre og lagre den.", "symbol", { l: [["●", "Ta opp"], ["♪", "Spill"], ["■", "Ferdig"], ["★", "Lagre"]], toner: ["F#4", "G#4", "A#4", "C#5"] }]], { type: "lag", komp: "svart", toner: "F#4 G#4 A#4 C#5 D#5", omr: ["C4", "E5"], min: 8, navn: "Svart magi", tips: "Lukk øynene en stund, og bare lytt." });
lek("k20-tre", "Tre toner er nok", "", [["Mange kjente sanger bruker bare noen få toner. Rytmen gjør dem morsomme!", "klaver", { spill: H5("C C:.5 D:.5 E C E:.5 D:.5 C:2"), ark: true }], ["De samme tre tonene med en annen rytme blir en helt ny melodi.", "klaver", { spill: H5("E:.5 E:.5 D C:.5 C:.5 E:2"), ark: true }]], { type: "lag", toner: "C4 D4 E4", omr: ["C4", "G4"], min: 8, navn: "Tretoner", tips: "Bare C, D og E. Spill noen lange og noen korte." });
lek("k20-svar", "Spørsmål og svar", "", [
  ["En melodi kan stille et spørsmål. Da slutter den på en tone som ikke er hjemme, som G.", "klaver", { spill: H5("C D E G:2"), ark: true }],
  ["Svaret kommer hjem til C.", "klaver", { spill: H5("G F D C:2"), ark: true }]
], [{ type: "herm", fraser: [H5("C D E:.5 F:.5 G"), H5("G F E:.5 D:.5 C")], vis: 2, bpm: 84, si: "Først spørsmålet, så svaret." }, { type: "lag", toner: "C4 D4 E4 F4 G4", omr: ["C4", "G4"], min: 8, navn: "Spørsmål og svar", tips: "Spill et spørsmål som slutter på G. Pust. Spill et svar som slutter på C." }]);
lek("k20-tema", "Samme sang, nye klær", "", [
  ["Mozart tok «Blinke, blinke» og lagde tolv nye utgaver. Det heter variasjoner.", "klaver", { spill: "C4@1 C4@1 G4@4 G4@4 A4@5 A4@5 G4@4:2", ark: true }],
  ["Du kan doble tonene, lage den i moll eller pynte den.", "klaver", { spill: "C4:.5 C4:.5 C4:.5 C4:.5 G4:.5 G4:.5 G4:.5 G4:.5 A4:.5 A4:.5 A4:.5 A4:.5 G4:2", hand: false, ark: true }]
], [{ type: "spill", h: "C4@1 C4@1 G4@4 G4@4 | A4@5 A4@5 G4@4:2 | C4@1:.5 C4@1:.5 C4@1:.5 C4@1:.5 G4@4:.5 G4@4:.5 G4@4:.5 G4@4:.5 | A4@5:.5 A4@5:.5 A4@5:.5 A4@5:.5 G4@4:2 | C4@1:.5 E4@3:.5 C4@1:.5 E4@3:.5 G4@4:.5 A4@5:.5 G4@4:.5 A4@5:.5 | A4@5:.5 G4@4:.5 F4@3:.5 A4@5:.5 G4@4:2", tempo: 88, si: "Temaet, en rask utgave og en pyntet utgave." }, { type: "lag", toner: "C4 D4 E4 F4 G4 A4", omr: ["C4", "B4"], min: 8, navn: "Min stjerne", tips: "Spill «Blinke, blinke» på din egen måte." }]);
lek("k20-vals", "Din egen vals", "", [["Siden spiller oom-pa-pa. Du lager dansen.", "puls", { takt: 3, bpm: 120, runder: 3 }], ["En lang tone på eneren gir danserne tid til å svinge seg.", "ark", { h: "E4:2 F4 | G4:2 E4 | F4 E4 D4 | C4:3", takt: "3/4", bpm: 130 }]], { type: "lag", komp: "vals", toner: "C4 D4 E4 F4 G4 A4 B4 C5", omr: ["C4", "C5"], min: 9, navn: "Min vals", tips: "La melodien lande på eneren. Akkordene er C, F, G7 og C." });
lek("k20-bilde", "Mal et bilde med lyd", "", [
  ["Lave toner kan være torden. Høye toner kan være stjerner. Hva vil du male?", "bolger", { l: [["Torden", "bjorn", "C2", 1, 80, 1.5], ["Stjerner", "fugl", "C6", .5, 20, 1.2]] }],
  ["Bruk alt du kan: sterkt og svakt, kort og langt, høyt og lavt.", "symbol", { l: [["<i>f</i>", "sterkt"], ["<i>p</i>", "svakt"], ["♩̣", "kort"], ["𝅝", "langt"]], toner: ["C3", "G5", "E5", "C4"], styrke: [1, .15, .5, .5] }]
], { type: "lag", omr: ["C2", "C6"], min: 8, navn: "Mitt bilde", tips: "Velg et bilde: et uvær, et romskip, en skog om natta. Spill det!" });
lek("k20-akkorder", "Velg dine egne akkorder", "", [["Fire akkorder etter hverandre kan bli en hel sang. Hvilke vil du ha?", "symbol", { l: [["C", ""], ["Am", ""], ["F", ""], ["G7", ""]], toner: [["C3", "E3", "G3"], ["A2", "C3", "E3"], ["F2", "A2", "C3"], ["G2", "B2", "F3"]], ms: 1200 }], ["Prøv å begynne og slutte på C. Da føles det som å komme hjem.", "stemning", { slag: "dur" }]], { type: "velgakk", si: "Trykk på rutene for å bytte akkord. Hør, og bytt til du er fornøyd." });
lek("k20-form", "Vers og refreng", "", [
  ["De fleste sanger har deler. Verset forteller, og refrenget er den delen alle synger med på.", "symbol", { l: [["A", "vers"], ["B", "refreng"], ["A", "vers"], ["B", "refreng"]], toner: ["C4", "G4", "C4", "G4"] }],
  ["Hør forskjellen! Verset er lavt og rolig. Refrenget er høyere og sterkere.", "ark", { h: "C4 D4 E4 C4 | D4 E4 D4:2 | G4 A4 G4 E4 | G4 E4 C4:2", bpm: 108 }]
], [{ type: "quiz", si: "Hvordan er sanger bygd opp?", q: [{ s: "Hva kaller vi delen alle synger med på?", v: ["Refreng", "Vers", "Pause"], f: "Ja, refrenget." }, { s: "Lille lam: A A B … hva betyr B?", v: ["En ny melodi", "En feil", "En pause"], f: "Ja, B er noe nytt." }, { s: "Hvorfor gjentar vi ting i musikk?", v: ["Så vi husker det", "Fordi vi har glemt det"], f: "Ja! Da blir den lett å synge." }] }, { type: "lag", komp: "pop", toner: "C4 D4 E4 F4 G4 A4 B4 C5", omr: ["C4", "C5"], min: 16, navn: "Min sang", tips: "Lag en liten del A. Lag en del B som er høyere. Spill A en gang til." }]);
lek("k20-bukk", "Bukk og smil", "", [["Snart er det konsert! Gå rolig fram, bukk, sett deg og pust. Så begynner du.", "konsert"], ["Går det galt? Bare fortsett! Publikum merker det nesten aldri.", "dyr", { l: ["love", "rev", "frosk"], toner: "C4 E4 D4 G4 C5", ms: 300 }]], { type: "quiz", si: "Er du klar for scenen?", q: [
  { s: "Hva gjør du før du begynner?", v: ["Puster rolig og tenker på de første tonene", "Løper av scenen", "Spiller så fort du kan"], f: "Ja! Hør begynnelsen inni deg." }, { s: "Du spiller en feil tone. Hva gjør du?", v: ["Fortsetter som om ingenting har hendt", "Starter helt på nytt", "Sier unnskyld høyt"], f: "Ja! Nesten ingen merker det." },
  { s: "Hva gjør du når du er ferdig?", v: ["Reiser deg, bukker og smiler", "Gjemmer deg under pianoet"], f: "Ja! Og så klapper alle." }, { s: "Hvordan øver du best til konsert?", v: ["Litt hver dag", "Alt på en gang kvelden før"], f: "Ja, litt hver dag." }] });
prove("Konserten", { type: "konsert", si: "Velg tre sanger du er stolt av. Så spiller du dem for publikum!" });
BOK.kap[BOK.kap.length - 1].prove.konsert = true;
})();
BOK.fyllUt();
