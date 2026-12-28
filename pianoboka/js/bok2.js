/* ============================================================
   Pianoboka: kapittel 8–14 (se bok.js for hvordan leksjonene skrives)
   ============================================================ */
(() => {
const RENT = { farger: false, bokstaver: false }, BARE = { farger: false, bokstaver: false, rad: false };
const ettN = (n, h, tekst) => [tekst, "klaver", { spill: `${n}:1.5 ${n}:1.5`, h, ark: true }];

/* ==================== 8 Spill etter noter ==================== */
kap("k8", { t: "Spill etter noter", u: "Begge nøklene på en gang", c: "#1fb5a8", m: "Bladmedaljen", mc: "#7fded5", pr: "velge spill på spillkvelden" });
lek("k8-system", "Det store notesystemet", "", [
  ["Klammen til venstre binder linjene sammen. Høyre hånd leser øverst, venstre hånd nederst.", "ark", { h: "C4 E4 G4 E4", v: "C3:2 G3:2", skjul: false }],
  ["Fra nå av er notene hovedsaken. Fargeraden er borte, men du kan slå den på under «Valg».", "dyr", { l: ["fugl", "bjorn"], toner: "C4 C3" }]
], { type: "les", noekkel: "b", system: true, toner: "C3 D3 E3 F3 G3 C4 D4 E4 F4 G4", runder: 10, si: "Øverst eller nederst? Finn riktig tangent med riktig hånd." });
lek("k8-bytte", "Hendene bytter", "", [
  ["Øynene må hoppe mellom linjene. Se etter hvor den neste noten kommer.", "ark", { h: H5("C D E:2") + " | r:4", v: "r:4 | " + V5("G F E:2"), skjul: false, takt: "4/4" }]
], { type: "spill", h: `${H5("C E G:2")} | r:4 | ${H5("F E D:2")} | r:4 | ${H5("E D")} r:2 | ${H5("C:4")}`, v: `r:4 | ${V5("G E C:2")} | r:4 | ${V5("D E F:2")} | r:2 ${V5("G F")} | ${V5("E:4")}`, tempo: 80, si: "Fuglen og bjørnen bytter på. Følg notene på begge linjene." });
lek("k8-sammen", "Rett over hverandre", "", [
  ["Noter som står rett over hverandre, spilles samtidig. Les nedenfra og opp.", "ark", { h: "E4:2 G4:2", v: "C3:2 E3:2", skjul: false }]
], { type: "spill", h: H5("C:2 E:2 | G:2 E:2 | F:2 D:2 | C:4"), v: V5("C:2 G:2 | E:2 C:2 | D:2 G:2 | C:4"), tempo: 72, si: "To noter om gangen. Les først den nederste, så den øverste." });
lek("k8-gjoken", "Gjøken og bjørnen", "", [["Bjørnen passer på eneren i hver takt. Dum, ta, ta.", "puls", { takt: 3, bpm: 108 }]], spiller("gjoken-bass", { si: "Tre-takt med begge hender. Bjørnen spiller på slag nummer én." }));
lek("k8-forst", "Se først, spill etterpå", "", [
  ["Før en pianist spiller, ser hen over notene. Hvilken takt? Hvilke noter starter det med?", "ark", { h: H5("E F G:2") , v: V5("C:4"), takt: "4/4", skjul: false }],
  ["Se også etter steder som er like. Da har du mindre å lære!", "ark", { h: H5("C D E C | C D E C"), takt: "4/4", skjul: false }]
], [{ type: "quiz", si: "Se på notene og svar.", q: [
  { s: "Hvor mange slag er det i takten?", b: notebilde({ takt: "3/4", h: H5("C E G | E:3") }, { utenTakt: false }), v: ["3", "4", "2"], f: "Ja, det øverste tallet er 3." },
  { s: "Hvilken note starter det på?", b: notebilde({ takt: "4/4", h: H5("G E C E") }, { utenTakt: false }), v: ["G", "E", "C"], f: "Ja, G på linje to." },
  { s: "Er de to taktene like?", b: notebilde({ takt: "4/4", h: H5("C D E C | C D E C") }, { utenTakt: false }), fast: true, v: ["Ja, helt like", "Nei"], f: "Ja! Da trenger du bare å lære den ene." },
  { s: "Hva gjør hendene på første slag?", b: notebilde({ takt: "4/4", h: H5("E D C:2"), v: V5("C:4") }, { utenTakt: false }), v: ["Spiller samtidig", "Venter begge to", "Bare høyre spiller"], f: "Ja, notene står rett over hverandre." }] },
  { type: "spill", h: H5("C D E C | C D E C | E F G:2 | E F G:2"), v: V5("C:4 | C:4 | C:2 G:2 | C:2 G:2"), tempo: 80, si: "Fader Jakob begynner slik. Se hvilke takter som er like!" }]);
lek("k8-lisa", "Lisa med begge hender", "", [["Venstre hånd har fått en ny tone, F. Se etter den på linjen mellom prikkene.", "ark", { v: "C3:2 F3:2 | G3:2 C3:2", skjul: false }]], spiller("lisa-skolen-bass", { si: "Øv gjerne én hånd om gangen først." }));
lek("k8-deler", "Øv i små deler", "", [
  ["Lange sanger lærer du bit for bit. Fire takter om gangen er nok.", "dyr", { l: ["ugle"], stort: "1 · 2 · 3" }],
  ["Trykk på «Valg» og «Øv på» for å bytte del. Nå starter vi med del 1.", "ark", { h: "C4 C4 G4 G4 A4 A4 G4:2", takt: "4/4", skjul: false }]
], spiller("blinke-bass", { del: 0, si: "Vi øver én del om gangen. Til slutt setter du dem sammen." }));
lek("k8-blad", "Rett fra bladet", "", [
  ["Å spille fra bladet er å spille noe du aldri har hørt før. Ta det sakte, og ikke stopp for å rette.", "dyr", { l: ["ugle", "rev"] }]
], [{ type: "spill", h: H5("C E D F | E:2 C:2 | G F E D | C:4"), tempo: 72, vis: BARE, si: "Melodi 1. Se på den først, og spill sakte." }, { type: "spill", v: V5("G E F D | E:2 C:2 | C D E F | G:4"), tempo: 72, vis: BARE, si: "Melodi 2 er for venstre hånd." }, { type: "spill", h: H5("E:2 G:2 | F:2 D:2 | E D C:2"), v: V5("C:4 | G:4 | C:4"), tempo: 72, vis: BARE, si: "Melodi 3 er for begge hender." }]);
lek("k8-hvilke", "Noter for ørene", "", [["Hør på melodien, og finn notene som passer. Går den opp? Hopper den?", "ark", { h: "C4 E4 G4 E4", skjul: true }]], { type: "hor", sp: "noter", fra: ["C4 D4 E4 F4 G4:2", "G4 F4 E4 D4 C4:2", "C4 E4 G4 E4 C4:2", "E4 D4 C4 D4 E4:2", "G4 G4 A4 A4 G4:2", "C4 C4 G4 G4 C4:2"], farger: false, runder: 6 });
lek("k8-farvel", "Farvel, vinter med bjørn", "", [["Samme sang som før, men nå med begge hender og svarte noter.", "puls", { takt: 3, bpm: 96 }]], spiller("farvel-vinter-bass", { vis: BARE, si: "Les begge linjene. Nedover i bassen, oppover i melodien." }));
lek("k8-takt", "London Bridge i takt", "", [["Nå spiller du etter noter og i takt på en gang. Start sakte.", "puls", { bpm: 84 }]], { type: "takt", s: "london-bridge-bass", fart: .6, si: "Velg «Sakte» under «Valg» først. Så kan du øke farten." });
lek("k8-saints", "When the Saints", "opptakt", [
  ["Noen sanger begynner før den første taktstreken. Det heter opptakt.", "ark", { h: "r:1 C4 E4 F4 | G4:4", takt: "4/4", skjul: false }],
  ["Tell en, og begynn på to: (en) Oh, when the …", "puls", { slag: [0, 1, 1, 1], bpm: 92 }]
], spiller("saints-bass", { si: "Sangen begynner midt i takten, på slag to." }));
lek("k8-jakt", "Notejakten", "", [["Hvor mange noter klarer du på 45 sekunder? Du konkurrerer bare med deg selv.", "dyr", { l: ["katt"], stort: "45" }]], { type: "les", sek: 45, noekkel: "b", toner: "C3 D3 E3 F3 G3 C4 D4 E4 F4 G4", navn: "k8", si: "Trykk «Start», og finn så mange noter du kan." });
prove("Prøve: Etter noter", [
  { type: "les", noekkel: "b", system: true, toner: "C3 D3 E3 F3 G3 A3 C4 D4 E4 F4 G4 A4 B4 C5", runder: 10 }, { type: "spill", h: H5("G E C E | F D F:2 | E G F D | C:4"), v: V5("C:2 G:2 | D:2 G:2 | C:2 G:2 | C:4"), tempo: 76, vis: BARE, si: "Se på notene først. Spill så rolig fra start til slutt." }]);

/* ==================== 9 Nye steder for hendene ==================== */
kap("k9", { t: "Nye steder for hendene", u: "Hendene flytter på seg", c: "#ff7ab0", m: "Reisemedaljen", mc: "#ffa9cc", pr: "en utflukt barnet velger" });
lek("k9-midt", "To tomler på samme sted", "", [
  ["Nå flytter bjørnen opp. Begge tomlene møtes ved midterste C.", "klaver", { spill: "C4@1:2 r:2", v: "r:2 B3@1:2", ark: true }],
  ["Venstre hånd: B med tommelen, så A, G og F nedover.", "klaver", { spill: "B3@1 A3@2 G3@3 F3@4:2", h: "v", ark: true }]
], { type: "spill", h: "r:4 | C4@1 D4@2 E4@3:2 | r:4 | C4@1 E4@3 D4@2 C4@1 | r:2 D4@2:2 | C4@1:4", v: "G3@3 A3@2 B3@1:2 | r:4 | B3@1 A3@2 G3@3:2 | r:4 | G3@3 B3@1 r:2 | r:4", tempo: 80, si: "Hendene deler på melodien. Tomlene bor side om side på B og C." });
lek("k9-gstilling", "Fuglen flytter til G", "D5 fortegn", [
  ["Løft hånda, og sett tommelen på G. Nå bor fingrene på G, A, B, C og D.", "klaver", { spill: HG("G A B C D:2"), ark: true }],
  ettN("D5@5", "h", "Høy D sitter på linje nummer fire."),
  ["Ser du tegnet ♯ ved nøkkelen? Det handler om F. Denne sangen har ingen F, så det lærer du i neste kapittel.", "ark", { h: "G4 A4 B4 C5", toneart: 1, skjul: false }]
], spiller("geita-paa-fjellet", { si: "Tommelen bor på G. Klatre opp i fjellet med geita!" }));
lek("k9-gbjorn", "Bjørnen flytter til G", "", [
  ["Lillefingeren på dyp G, tommelen på D.", "klaver", { spill: VG("G A B C D:2"), h: "v", ark: true }]
], { type: "spill", v: VG("G B D B | C A C:2 | D C B A | G:2 D:2 | G B D B | C A D:2 | D C B A | G:4"), tempo: 84, si: "Bjørnen har flyttet til G. Lillefingeren holder vakt." });
lek("k9-gbegge", "Begge hender i G", "", [
  ["Begge hendene bor i G nå. Høyre tommel på G, venstre lillefinger på dyp G.", "klaver", { spill: HG("G B D:2"), v: VG("G:2 D:2"), ark: true }]
], { type: "spill", h: HG("G A B G | C:2 A:2 | D C B A | G:4 | B B C D | D C B A | G A B A | G:4"), v: VG("G:4 | A:2 D:2 | D:4 | G:4 | G:4 | G:2 D:2 | D:4 | G:4"), tempo: 84, si: "Nytt sted, samme fingre. Se på den første noten i hver hånd." });
lek("k9-flytt", "Hånda på reise", "", [
  ["Midt i en sang må hånda noen ganger flytte. Se på neste sted før du løfter!", "klaver", { spill: "C4@1 D4@2 E4@3:2 G4@1 A4@2 B4@3:2", ark: true }],
  ["Løft, fly og land mykt. Bruk pausen til å flytte.", "hopp", { toner: "C4 G4 C4 G4" }]
], { type: "spill", h: "C4@1 D4@2 E4@3 r:1 | G4@1 A4@2 B4@3 r:1 | C5@4 B4@3 A4@2 G4@1 | r:2 E4@3 D4@2 | C4@1 D4@2 E4@3 r:1 | G4@1 A4@2 B4@3 r:1 | C5@4:2 G4@1:2 | C5@4:4", tempo: 76, si: "Bruk pausene til å flytte hånda. Se på neste sted først." });
lek("k9-old", "Bonden og dyrene", "", [
  ["Hånda ligger i G, men strekker seg ned til E og D.", "klaver", { spill: "G4@4 G4@4 G4@4 D4@1 E4@2 E4@2 D4@1:2", ark: true }]
], spiller("old-macdonald", { si: "På gården er det mange dyr. Se etter hoppet ned til D." }));
lek("k9-hink", "Hinkerytmen", "1/16 1/8.", [
  ["To streker gjør noten dobbelt så rask som en åttedel. Den heter sekstendedel. Fire av dem får plass i ett slag.", "verdi", { d: [1, .5, .5, .25, .25, .25, .25], ord: ["ta", "ti", "ti", "ri", "ri", "ri", "ri"], bpm: 60 }],
  ["Sett en prikk på den første, og la den andre være kort. Laang-ko, laang-ko! Som når du hinker.", "verdi", { d: [.75, .25, .75, .25, 1, 1], ord: ["laang", "ko", "laang", "ko", "ta", "ta"], bpm: 62 }]
], { type: "rytme", m: ["1 1 .75 .25 1", ".75 .25 .75 .25 1 1", "1 .75 .25 2 | .75 .25 1 .75 .25 1"], bpm: 62, si: "Hink med hånda: lang-kort, lang-kort. Hør først!" });
lek("k9-kryss", "Pekefinger over tommel", "", [
  ["Vil du ned til B når tommelen står på C? Legg pekefingeren over tommelen!", "klaver", { spill: "E4@3 D4@2 C4@1 B3@2 C4@1:2", ark: true }],
  ["B under midterste C skriver vi under hjelpestreken.", "ark", { h: "C4:2 B3:2", skjul: false }]
], [{ type: "spill", h: "C4@1 B3@2 C4@1:2 | D4@2 C4@1 B3@2:2 | C4@1 D4@2 E4@3 D4@2 | C4@1 B3@2 C4@1:2", tempo: 72, si: "Tommelen blir liggende, og pekefingeren kryper over." }, spiller("kjerringa", { si: "Kjerringa med staven. Pekefingeren går over tommelen når du skal ned til B." })]);
lek("k9-susanna", "Oh! Susanna", "", [
  ["En glad reisesang fra Amerika. Den begynner med en rask opptakt.", "ark", { h: "G4:.5 A4:.5 | B4 D5 D5:1.5 E5:.5", takt: "4/4", opptakt: 1, skjul: false }]
], spiller("susanna", { si: "Hånda bor i G og strekker seg opp til E." }));
lek("k9-seks", "Vuggetakt", "6/8", [
  ["I 6/8 teller vi seks raske slag, tre og tre. En-to-tre, fire-fem-seks.", "puls", { takt: 3, n: 6, bpm: 168, runder: 3 }],
  ["Du kjenner to store vugg i hver takt, som en båt på bølgene.", "verdi", { d: [.5, .5, .5, 1.5], ord: ["en", "to", "tre", "fire-fem-seks"] }]
], spiller("ro-baaten", { si: "Ro, ro, ro din båt! Kjenn to store vugg i hver takt." }));
lek("k9-fola", "Fola, fola Blakken", "", [["En rolig sang om en sliten hest. Klapp den mykt.", "dyr", { l: ["rev"], stort: "🐴" }]], spiller("fola-blakken-bass", { si: "Rolig og snilt. Blakken er trøtt." }));
lek("k9-alouette", "Alouette", "", [["En fransk sang om en lerke. Rytmen lang-kort kommer om og om igjen.", "verdi", { d: [1.5, .5, 1, 1], ord: ["laaang", "kort", "ta", "ta"] }]], spiller("alouette-bass", { si: "Begge hendene bor i G. Se på rytmen lang-kort." }));
lek("k9-jakob", "Fader Jakob i G", "", [["Du kan flytte en hel sang! Fader Jakob høres lik ut når den begynner på G.", "klaver", { spill: HG("G A B G G A B G"), ark: true }]], spiller("fader-jakob-bass", { si: "Samme sang, nytt sted. Det heter å transponere." }));
prove("Prøve: Finn riktig sted", [
  { type: "les", noekkel: "b", toner: "G2 A2 B2 C3 D3 G4 A4 B4 C5 D5", runder: 8 }, { type: "spill", h: HG("G A B D | C B A:2 | B C D B | G:4"), v: VG("G:4 | D:4 | G:2 D:2 | G:4"), tempo: 80, vis: BARE, si: "Hvor skal hendene ligge? Se på de første notene." }]);

/* ==================== 10 Svarte tangenter ==================== */
kap("k10", { t: "Svarte tangenter", u: "Kryss, b og oppløsningstegn", c: "#5a5480", m: "Svart belte", mc: "#9b94c4", pr: "sove i telt i stua" });
lek("k10-nabo", "Helt og halvt", "", [
  ["Fra en tangent til den aller nærmeste er et halvt trinn. Svarte teller også!", "klaver", { fra: "F4", til: "F#4", omr: ["C4", "B4"] }],
  ["To halve blir et helt. Fra F til G er et helt trinn, fordi det er en svart imellom.", "klaver", { fra: "F4", til: "G4", omr: ["C4", "B4"] }],
  ["Fra E til F er det ingen svart. Da er det bare et halvt trinn.", "klaver", { fra: "E4", til: "F4", omr: ["C4", "B4"] }]
], { type: "quiz", si: "Er det en tangent imellom?", q: [["C4", "D4", 1], ["E4", "F4", 0], ["G4", "G#4", 0], ["A4", "B4", 1], ["B4", "C5", 0], ["F4", "G4", 1]].map(([a, b, r]) => ({ s: `Fra ${MUSIKK.vis(a)} til ${MUSIKK.vis(b)}: halvt eller helt trinn?`, b: () => SCENER.mini("C4", "C5", [a, b]), fast: true, r, v: ["Halvt trinn", "Helt trinn"], f: r ? "Ja, det er en tangent imellom." : "Ja, de er naboer.", hint: "Ligger det en tangent imellom? Da er det et helt trinn." })) });
lek("k10-kryss", "Krysset: et halvt trinn opp", "♯", [
  ["Tegnet ♯ heter kryss. Det betyr: et halvt trinn opp, til høyre.", "symbol", { l: [["♯", "halvt trinn opp"]] }],
  ["F med kryss heter fiss. Det er den første av de svarte trillingene.", "klaver", { fra: "F4", til: "F#4", omr: ["C4", "B4"] }],
  ettN("F#4", "h", "Krysset står rett foran noten.")
], { type: "les", toner: "E4 F4 F#4 G4", runder: 8, si: "Ser du kryss? Da er det den svarte tangenten til høyre." });
lek("k10-fiss", "Fiss på tur", "", [
  ["I G-stilling kan tommelen gå ned til fiss og hjem til G.", "klaver", { spill: "G4@2 F#4@1 G4@2 A4@3 B4@4 A4@3 G4@2:2", ark: true }]
], { type: "spill", h: "G4@2 F#4@1 G4@2:2 | A4@3 G4@2 F#4@1:2 | G4@2 A4@3 B4@4 C5@5 | B4@4 A4@3 G4@2:2 | F#4@1 G4@2 A4@3 F#4@1 | G4@2:4", tempo: 80, si: "Tommelen tar fiss, pekefingeren tar G." });
lek("k10-fast", "Faste fortegn", "", [
  ["Står krysset helt først ved nøkkelen, gjelder det hele sangen. Da er alle F-er fiss!", "ark", { h: "G4 F#4 G4 A4", toneart: 1, skjul: false }],
  ["Ett fast kryss betyr at sangen ofte bor i G-dur. Den kommer hjem til G.", "symbol", { l: [["♯", "alle F blir fiss"], ["G", "hjemme"]], toner: ["F#4", "G4"] }]
], [{ type: "les", toneart: 1, toner: "D4 F#4 G4 A4 B4", runder: 6, si: "Krysset står ved nøkkelen. Husk det når du ser F!" }, spiller("paal", { si: "Pål sine høner. Husk krysset ved nøkkelen: F er fiss." })]);
lek("k10-yankee", "Yankee Doodle", "", [["En rask og morsom sang. Finn stedene med fiss før du spiller.", "ark", { h: "G4 F#4 E4 D4", toneart: 1, skjul: false }]], spiller("yankee", { si: "Marsjer av sted! Krysset ved nøkkelen gjelder hele veien." }));
lek("k10-b", "Bess: et halvt trinn ned", "♭", [
  ["Tegnet ♭ betyr: et halvt trinn ned, til venstre.", "symbol", { l: [["♭", "halvt trinn ned"]] }],
  ["B med ♭ heter bess. Det er den siste av de svarte trillingene.", "klaver", { fra: "B4", til: "Bb4", omr: ["C4", "B4"] }],
  ettN("Bb4", "h", "Bess skrives på samme linje som B, men med tegnet foran.")
], { type: "les", toner: "G4 A4 Bb4 B4 C5", runder: 8, si: "Er det B, eller er det bess med tegnet foran?" });
lek("k10-hurra", "Hurra for deg", "", [
  ["Når ♭ står ved nøkkelen, er alle B-er blitt bess. Sangen bor i F-dur.", "ark", { h: "F4 G4 A4 Bb4 C5", toneart: -1, skjul: false }],
  ["Bursdagssangen! Lær den, så kan du spille når noen fyller år.", "dyr", { l: ["katt", "rev", "frosk"], toner: "C4 F4 F4 F4", ms: 350 }]
], spiller("hurra", { si: "Hurra! Husk at B er blitt til bess." }));
lek("k10-giss", "Giss og de andre", "", [
  ["Alle tonene kan få kryss. Vi legger bare til «-iss»: ciss, diss, fiss, giss, aiss.", "klaver", { lys: "C#4 D#4 F#4 G#4 A#4", omr: ["C4", "B4"], ms: 650 }],
  ["Og med ♭ sier vi dess, ess, gess, ass og bess.", "klaver", { lys: "Db4 Eb4 Gb4 Ab4 Bb4", omr: ["C4", "B4"], ms: 650 }]
], { type: "navn", toner: "C#4 D#4 F#4 G#4 Eb4 Ab4 Bb4", oktav: false, runder: 9, omr: ["C4", "B4"], navn: true, hint: m => "Finn den hvite først. ♯ er til høyre, ♭ er til venstre.", si: "♯ er til høyre for den hvite. ♭ er til venstre." });
lek("k10-navn", "Én tangent, to navn", "", [
  ["Fiss og gess er samme tangent! Det kommer an på om du kommer nedenfra eller ovenfra.", "klaver", { fra: "F4", til: "F#4", omr: ["C4", "B4"], gjenta: false }],
  ["Kommer du fra G og går ned, heter den gess.", "klaver", { fra: "G4", til: "Gb4", omr: ["C4", "B4"], gjenta: false }]
], { type: "par", par: [["♯", "F", "G"], ["♯", "C", "D"], ["♯", "G", "A"], ["♯", "D", "E"], ["♯", "A", "B"]].map(([, a, b]) => [`<span class="ak">${a}♯</span>`, `<span class="ak g">${b}♭</span>`]), si: "Finn de to navnene på samme svarte tangent. F♯ og G♭ hører sammen." });
lek("k10-hvit", "Tilbake til hvit", "♮", [
  ["Tegnet ♮ heter oppløsningstegn. Det tar bort krysset eller ♭-en igjen.", "symbol", { l: [["♯", "opp"], ["♭", "ned"], ["♮", "hvit igjen"]], toner: ["F#4", "Bb4", "F4"] }],
  ["Fiss, og så vanlig F med ♮ foran.", "ark", { h: "F#4 G4 F4 E4", skjul: false, valg: { bokstaver: true } }]
], { type: "spill", h: "E4@1 F4@2 F#4@3 G4@4 | G4@4 F#4@3 F4@2 E4@1 | A4@5 G4@4 F#4@3 G4@4 | E4@1 F4@2 G4@4:2 | G4@4 F#4@3 G4@4 F4@2 | E4@1:4", tempo: 72, si: "Se på tegnet foran F. Kryss er svart, ♮ er hvit. Et tegn gjelder ut takten." });
lek("k10-krom", "Alle tangentene", "", [
  ["Nå går vi på alle tangentene, svarte og hvite. Det heter en kromatisk skala.", "klaver", { spill: "C4@1 C#4@3 D4@1 D#4@3 E4@1 F4@2 F#4@3 G4@1", bpm: 130, tommel: false }],
  ["Langfingeren tar de svarte. Tommelen tar nesten alle de hvite.", "hand", { h: "h", lys: [1, 3], runder: 4, ms: 420 }]
], { type: "spill", h: "C4@1 C#4@3 D4@1 D#4@3 | E4@1 F4@2 F#4@3 G4@1 | G#4@3 A4@1 A#4@3 B4@1 | C5@2:4", tempo: 84, si: "Som en liten maur på alle tangentene. Langfinger på de svarte." });
lek("k10-dovre", "I Dovregubbens hall", "", [
  ["Trollene lister seg fram i mørket. Grieg laget musikken til Peer Gynt.", "dyr", { l: ["bjorn", "ugle"], toner: "A2 B2 C3 D3 E3 C3 E3", ms: 260 }],
  ["Venstre hånd spiller alene, og her er det mange fortegn. Ta det sakte først.", "ark", { v: "E3 D#3 E3 r:1 D3 A#2 D3:2", skjul: false, valg: { bokstaver: true } }]
], spiller("dovre", { fart: .6, si: "Snik deg fram! Ta én del om gangen under «Valg»." }));
lek("k10-troll", "Trollhagen", "", [
  ["Her er det bare svarte tangenter. Seks kryss ved nøkkelen!", "klaver", { lys: "C#4 D#4 F#4 G#4 A#4", omr: ["C4", "B4"], ms: 500 }],
  ["Med bare svarte tangenter låter alt litt magisk.", "dyr", { l: ["ugle", "frosk"], toner: "F#4 G#4 A#4 G#4", ms: 420 }]
], spiller("trollhagen", { si: "Bare svarte tangenter. Finn tvillingene og trillingene først." }));
prove("Prøve: Svart på hvitt", [
  { type: "les", toner: "F4 F#4 G4 G#4 Bb4 B4", runder: 8 }, { type: "spill", toneart: 1, h: "G4@2 A4@3 F#4@1 G4@2 | B4@4 A4@3 G4@2:2 | A4@3 F#4@1 G4@2 A4@3 | G4@2:4", tempo: 80, vis: BARE, si: "Se på nøkkelen først. Hva betyr krysset?" }]);

/* ==================== 11 Intervaller og gehør ==================== */
kap("k11", { t: "Avstander og ører", u: "Hør hvor langt det er", c: "#ffb020", m: "Øremedaljen", mc: "#ffd27a", pr: "høre på favorittmusikken høyt" });
lek("k11-oppned", "Opp, ned eller likt", "", [["Lukk øynene og lytt. Går tonene opp, ned eller står de stille?", "hopp", { toner: "C4 E4 G4 E4 C4" }]], { type: "hor", sp: ["oppned", "tre"], runder: 8 });
lek("k11-ters", "Ters: hopp over én", "", [
  ["Avstanden mellom to toner heter et intervall. C til D er en sekund.", "hopp", { toner: "C4 D4 E4 F4" }],
  ["C til E er en ters. Vi hopper over én hvit tangent. Tell tonene: C, D, E er tre!", "hopp", { toner: "C4 E4 F4 A4" }],
  ["På arket går en ters fra linje til linje, eller fra mellomrom til mellomrom.", "ark", { h: "C4 E4 F4 A4 E4 G4", skjul: false }]
], { type: "spill", h: "C4@1 E4@3 D4@2 F4@4 | E4@3 G4@5 F4@4 D4@2 | C4@1+E4@3:2 D4@2+F4@4:2 | E4@3+G4@5:2 D4@2+F4@4:2 | C4@1+E4@3:4", tempo: 72, si: "Terser hver for seg, og så to toner samtidig." });
lek("k11-kvint", "Kvint: hele hånda", "", [
  ["Fra tommel til lillefinger er en kvint. C, D, E, F, G er fem toner.", "hopp", { toner: "C4 G4 C4 G4" }],
  ["En kvint låter stor og åpen, som et fjell.", "klaver", { spill: "C4@1+G4@5:2 D4@1+A4@5:2 C4@1+G4@5:2", ark: true }]
], { type: "spill", h: "C4@1 G4@5 C4@1 G4@5 | C4@1+G4@5:2 D4@1+A4@5:2 | E4@1+B4@5:2 D4@1+A4@5:2 | C4@1+G4@5:4", tempo: 72, si: "Tommelen og lillefingeren holder fast avstand mens hånda flytter." });
lek("k11-oktav", "Oktav: samme navn", "", [
  ["Fra C til neste C er en oktav. Åtte toner! De låter nesten likt.", "klaver", { lys: "C3 C4 C5", omr: ["C3", "C5"], ms: 800 }],
  ["Med en hånd på hver kan du spille sangen i oktaver.", "klaver", { spill: H5("C D E C"), v: V5("C D E C"), ark: true }]
], { type: "spill", h: H5("C D E C | C D E C | E F G:2 | E F G:2"), v: V5("C D E C | C D E C | E F G:2 | E F G:2"), tempo: 72, si: "Fader Jakob i oktaver. Samme navn i begge hender, men ikke samme finger!" });
lek("k11-hvor", "Hvor langt var hoppet?", "", [
  ["Ters: «ku-ku». Kvint: «blin-ke, blin-ke». Oktav: et kjempehopp.", "hopp", { toner: "C4 E4 C4 G4 C4 C5", ms: 750 }]
], { type: "hor", sp: "intervall", runder: 8, si: "Er det en ters, en kvint eller en oktav?" });
lek("k11-se", "Se hvor langt det er", "", [
  ["Flinke notelesere ser avstanden, ikke hver note. Linje til neste linje er alltid en ters.", "ark", { h: "E4 G4 G4 B4 F4 A4", skjul: false }]
  , ["Tell navnene fra den nederste til den øverste, og ta med begge.", "symbol", { l: [["1–2–3", "ters"], ["1–5", "kvint"], ["1–8", "oktav"]], toner: [["C4", "E4"], ["C4", "G4"], ["C4", "C5"]], ms: 1000 }]
], { type: "quiz", si: "Hvilket intervall ser du?", q: [["C4 E4", 0], ["C4 G4", 1], ["C4 C5", 2], ["F4 A4", 0], ["D4 A4", 1], ["G4 B4", 0], ["E4 B4", 1]].map(([n, r]) => ({ s: "Ters, kvint eller oktav?", b: notebilde(n), fast: true, r, v: ["Ters", "Kvint", "Oktav"], hint: "Tell navnene, også den første. Tre er en ters, fem er en kvint." })) });
lek("k11-herm", "Hermegåsa hopper", "", [["Nå hopper hermegåsa også. Ingen noter å se på, bare lyd!", "dyr", { l: ["sau"], toner: "C4 E4 D4 G4", ms: 450 }]], { type: "herm", toner: "C4 D4 E4 F4 G4", hopp: true, lengder: [3, 3, 4, 4, 5], vis: 0, si: "Hør, og spill det samme. Notene kommer fram når du har funnet dem." });
lek("k11-sang", "Hvilken sang er det?", "", [["Du får høre begynnelsen på en sang du har spilt. Kjenner du den igjen?", "dyr", { l: ["ugle", "fugl"], toner: "E4 D4 C4", ms: 420 }]], { type: "hor", sp: "sang", fra: ["lille-lam", "ode", "blinke", "fader-jakob", "maaneskinn", "varme-boller", "gjoken", "saints", "london-bridge", "bjornen-sover"], runder: 6 });
lek("k11-rytmeherm", "Herm rytmen også", "", [["Nå må du huske både tonene og rytmen.", "verdi", { d: [.5, .5, 1, 2], ord: ["ti", "ti", "ta", "ta-a"] }]], { type: "herm", fraser: [H5("C C E:2"), H5("G:.5 G:.5 E C:2"), H5("E F G E"), H5("C:.5 D:.5 E:.5 F:.5 G:2"), H5("G E:.5 E:.5 C:2")], vis: 1, bpm: 80, si: "Hør på hele frasen, og spill den etterpå." });
lek("k11-hode", "Spill det du husker", "", [["Du kan «Lille lam». Klarer du begynnelsen uten å se notene?", "dyr", { l: ["sau"], stort: "?" }]], { type: "herm", fraser: [H5("E D C D | E E E:2"), H5("D D D:2 | E G G:2"), H5("E D C D | E E E E"), H5("D D E D | C:4")], vis: 0, bpm: 92, si: "Lille lam på gehør, bit for bit. Trykk «Hør igjen» så ofte du vil." });
prove("Prøve: Store ører", [{ type: "hor", sp: ["intervall", "skritthopp", "tre"], runder: 6 }, { type: "herm", toner: "C4 D4 E4 F4 G4", hopp: true, lengder: [3, 4, 4], vis: 0 }]);

/* ==================== 12 Akkorder ==================== */
kap("k12", { t: "Akkorder", u: "Tre toner på en gang", c: "#ff4f3b", m: "Akkordmedaljen", mc: "#ff9a8c", pr: "taco eller pizza" });
const A = { C: "C3@5 E3@3 G3@1", F: "C3@5 F3@2 A3@1", G7: "B2@5 F3@2 G3@1", Am: "C3@5 E3@3 A3@1", G: "B2@5 D3@4 G3@1", Dm: "D3@5 F3@3 A3@1", Em: "B2@5 E3@2 G3@1" }, ak = (...l) => l.map(n => [n, A[n]]), kl = (n, d = 2) => A[n].split(" ").join("+") + ":" + d;
lek("k12-tre", "Tre toner sammen", "akkord", [
  ["Når tre toner klinger sammen, blir det en akkord.", "klaver", { spill: "C4@1 E4@3 G4@5 C4@1+E4@3+G4@5:3", ark: true }],
  ["Spill en, hopp over en, spill en, hopp over en, spill en. Det er en C-akkord!", "hopp", { toner: "C4 E4 G4" }]
], { type: "akkord", hand: "h", akk: [["C", "C4@1 E4@3 G4@5"], ["C", "C4@1 E4@3 G4@5"], ["C", "C4@1 E4@3 G4@5"]], si: "C, E og G med finger 1, 3 og 5. Trykk alle tre." });
lek("k12-venstre", "Bjørnens C-akkord", "", [
  ["Venstre hånd bruker finger 5, 3 og 1.", "klaver", { spill: kl("C") + " " + kl("C"), h: "v", ark: true }],
  ["La armen falle mykt ned, så alle tre tonene kommer likt.", "hand", { h: "v", lys: [5, 3, 1], ms: 500, runder: 2 }]
], [{ type: "akkord", akk: ak("C", "C", "C") }, { type: "spill", v: `${kl("C")} ${kl("C")} | ${kl("C", 4)} | ${kl("C")} ${kl("C")} | ${kl("C", 4)}`, tempo: 72, si: "C-akkorden i lange toner." }]);
lek("k12-hor", "Én eller mange?", "", [["Hør forskjellen: først én tone, så en akkord.", "klaver", { spill: "C4@1:2 C4@1+E4@3+G4@5:2", ark: true }]], { type: "hor", sp: "enflere", runder: 6 });
lek("k12-f", "F-akkorden", "", [
  ["Lillefingeren blir på C. De andre flytter seg ett skritt opp: F og A.", "klaver", { spill: `${kl("C")} ${kl("F")} ${kl("C")}`, h: "v", ark: true }],
  ["Tonene er C, F og A. Akkorden heter F, for F er sjefen.", "symbol", { l: [["F", "C + F + A"]], toner: [["C3", "F3", "A3"]] }]
], { type: "akkord", akk: ak("F", "C", "F", "C", "F") });
lek("k12-g7", "G7-akkorden", "", [
  ["Nå blir tommelen på G. Lillefingeren går ned til B, og pekefingeren tar F.", "klaver", { spill: `${kl("C")} ${kl("G7")} ${kl("C")}`, h: "v", ark: true }],
  ["G7 vil alltid hjem til C. Hør, så spent den låter!", "symbol", { l: [["G7", "spent"], ["C", "hjemme"]], ms: 1500, toner: [["B2", "F3", "G3"], ["C3", "E3", "G3"]] }]
], { type: "akkord", akk: ak("G7", "C", "G7", "C", "G7", "C") });
lek("k12-bytte", "Hører du byttet?", "", [["Noen ganger bytter akkorden, og noen ganger blir den.", "klaver", { spill: `${kl("C")} ${kl("C")} ${kl("C")} ${kl("G7")}`, h: "v" }]], { type: "hor", sp: "bytte", runder: 6 });
lek("k12-cfg", "Tre gode venner", "", [
  ["C, F og G7 kan følge nesten alle barnesanger i verden.", "klaver", { spill: `${kl("C")} ${kl("F")} ${kl("G7")} ${kl("C")}`, h: "v", ark: true }],
  ["Bytt så rolig du vil. Finn tonen som blir liggende.", "hand", { h: "v", lys: [5, 1], ms: 700, runder: 2 }]
], [{ type: "akkord", akk: ak("C", "F", "C", "G7", "C") }, { type: "spill", v: `${kl("C", 4)} | ${kl("F", 4)} | ${kl("C", 4)} | ${kl("G7", 4)} | ${kl("C", 4)} | ${kl("F", 4)} | ${kl("G7", 4)} | ${kl("C", 4)}`, akk: "C | F | C | G7 | C | F | G7 | C", tempo: 80, si: "Åtte takter med lange akkorder." }]);
lek("k12-uten", "Uten hjelp", "", [["Nå lyser ikke tangentene. Les akkordnavnet, og husk grepet.", "symbol", { l: [["C", "C E G"], ["F", "C F A"], ["G7", "B F G"]], toner: [["C3", "E3", "G3"], ["C3", "F3", "A3"], ["B2", "F3", "G3"]], ms: 1200 }], ["Se hvor lite hånda flytter seg fra grep til grep.", "klaver", { spill: `${kl("C")} ${kl("F")} ${kl("C")} ${kl("G7")}`, h: "v", ark: true }]], { type: "akkord", hjelp: false, akk: ak("C", "G7", "F", "C", "F", "G7", "C"), hint: "Tenk: C er C, E, G. F er C, F, A. G7 er B, F, G." });
lek("k12-lam", "Lille lam med akkorder", "", [["Fuglen synger, og bjørnen spiller hele akkorder. Øv bjørnen først!", "klaver", { spill: H5("E D C D"), v: kl("C", 4), ark: true }]], spiller("lille-lam-akkord", { hender: "v", si: "Start med venstre hånd. Trykk så på begge over tangentene." }));
lek("k12-flytt", "Samme form, nytt sted", "", [
  ["Behold formen på hånda, og flytt den. 1, 3, 5 fra F gir F-akkorden.", "klaver", { spill: "C4@1+E4@3+G4@5:2 F4@1+A4@3+C5@5:2 G4@1+B4@3+D5@5:2", ark: true }],
  ["Tonen under tommelen er grunntonen. Den gir akkorden navn.", "symbol", { l: [["C", "C E G"], ["F", "F A C"], ["G", "G B D"]], toner: [["C4", "E4", "G4"], ["F4", "A4", "C5"], ["G4", "B4", "D5"]], ms: 1100 }]
], { type: "akkord", hand: "h", akk: [["C", "C4@1 E4@3 G4@5"], ["F", "F4@1 A4@3 C5@5"], ["G", "G4@1 B4@3 D5@5"], ["F", "F4@1 A4@3 C5@5"], ["C", "C4@1 E4@3 G4@5"]] });
lek("k12-am", "Am: en mørk akkord", "", [
  ["Flytt tommelen fra G til A. Da blir C til A-moll, som skrives Am.", "klaver", { spill: `${kl("C")} ${kl("Am")} ${kl("C")} ${kl("Am")}`, h: "v", ark: true }],
  ["Den låter litt tristere. Mer om det i kapittel 15.", "stemning", { slag: "moll" }]
], { type: "akkord", akk: ak("Am", "C", "Am", "F", "Am") });
lek("k12-fire", "Fire akkorder i ring", "", [
  ["C, Am, F, G7. Veldig mange sanger på radioen går i akkurat denne ringen.", "klaver", { spill: `${kl("C")} ${kl("Am")} ${kl("F")} ${kl("G7")}`, h: "v", ark: true, igjen: true }],
  ["Ringen går rundt og rundt. Etter G7 er du klar for C igjen.", "symbol", { l: [["C", "hjem"], ["Am", "mørkere"], ["F", "på tur"], ["G7", "på vei hjem"]], toner: [["C3", "E3", "G3"], ["C3", "E3", "A3"], ["C3", "F3", "A3"], ["B2", "F3", "G3"]], ms: 1000 }]
], [{ type: "akkord", akk: ak("C", "Am", "F", "G7") }, { type: "spill", v: [1, 2].map(() => `${kl("C")} ${kl("C")} | ${kl("Am")} ${kl("Am")} | ${kl("F")} ${kl("F")} | ${kl("G7")} ${kl("G7")}`).join(" | ") + ` | ${kl("C", 4)}`, akk: "C | Am | F | G7 | C | Am | F | G7 | C", tempo: 88, si: "Rundt og rundt i ringen, to akkorder i hver takt." }]);
lek("k12-brutt", "Bølgeakkorder", "", [
  ["Du kan spille tonene én og én også. Det heter en brutt akkord.", "klaver", { spill: "C3@5 G3@1 E3@3 G3@1 C3@5 A3@1 F3@2 A3@1", h: "v", ark: true }],
  ["Mønsteret er: nederst, øverst, midten, øverst. Som bølger.", "symbol", { l: [["↓", "nederst"], ["↑", "øverst"], ["·", "midten"], ["↑", "øverst"]], toner: ["C3", "G3", "E3", "G3"], ms: 500 }]
], { type: "spill", h: "E4@3:4 | F4@4:4 | E4@3:4 | D4@2:4 | E4@3:2 G4@5:2 | A4@5:2 F4@3:2 | D4@2:2 F4@4:2 | E4@3:4", v: "C3@5 G3@1 E3@3 G3@1 | C3@5 A3@1 F3@2 A3@1 | C3@5 G3@1 E3@3 G3@1 | B2@5 G3@1 F3@2 G3@1 | C3@5 G3@1 E3@3 G3@1 | C3@5 A3@1 F3@2 A3@1 | B2@5 G3@1 F3@2 G3@1 | C3@5+E3@3+G3@1:4", akk: "C | F | C | G7 | C | F | G7 | C", tempo: 96, si: "Venstre hånd bølger, og høyre hånd synger lange toner." });
lek("k12-vals", "Kattevalsen", "", [
  ["Oom-pa-pa! Først den dypeste tonen, så resten av akkorden to ganger.", "klaver", { spill: "C3@5 E3@3+G3@1 E3@3+G3@1 C3@5 F3@2+A3@1 F3@2+A3@1", h: "v", ark: true, bpm: 110 }]
], spiller("kattevalsen", { hender: "v", si: "Øv bjørnens oom-pa-pa først. Så kan katten danse." }));
prove("Prøve: Akkordmester", [{ type: "akkord", hjelp: false, akk: ak("C", "F", "G7", "Am", "C") }, { type: "hor", sp: ["enflere", "bytte"], runder: 4 }, { type: "spill", h: H5("E G E C | D F D:2 | E G E C | D D C:2"), v: `${kl("C", 4)} | ${kl("G7", 4)} | ${kl("C", 4)} | ${kl("G7")} ${kl("C")}`, akk: "C | G7 | C | G7 C", tempo: 76, si: "Melodi og akkorder sammen." }]);

/* ==================== 13 Sanger med akkorder ==================== */
kap("k13", { t: "Sanger med akkorder", u: "Bli bandet selv", c: "#2f8cff", m: "Allsangmedaljen", mc: "#8fc0ff", pr: "ha allsang med hele familien" });
lek("k13-besifring", "Bokstaver over notene", "", [
  ["Bokstavene over notene heter besifring. De forteller hvilken akkord du skal spille.", "ark", { h: H5("C E G E | D F D:2"), v: `${kl("C", 4)} | ${kl("G7", 4)}`, akk: "C | G7", takt: "4/4", skjul: false }],
  ["Står det ingenting nytt, fortsetter du med den samme akkorden.", "symbol", { l: [["C", "spill C"], ["G7", "bytt til G7"]] }]
], { type: "quiz", si: "Kan du besifring?", q: [
  { s: "Hva betyr C over notene?", v: ["Spill en C-akkord", "Spill bare tonen C", "Stopp"], f: "Ja, hele akkorden." }, { s: "Hvilke toner er i C-akkorden?", v: ["C, E, G", "C, D, E", "C, F, A"], f: "Ja, C, E og G." },
  { s: "Hva betyr liten m, som i Am?", v: ["Moll", "Musikk", "Midten"], f: "Ja, moll." }, { s: "Hvilken akkord vil hjem til C?", v: ["G7", "Am", "F"], f: "Ja, G7 er spent og vil hjem." }] });
lek("k13-maane", "I måneskinnet", "", [["En rolig nattsang med akkorder. Lær akkordene først.", "ark", { v: `${kl("C", 4)} | ${kl("G7", 4)}`, akk: "C | G7", takt: "4/4", skjul: false }]], { type: "spill", h: SANGER.maaneskinn.h, v: [1, 2].map(() => `${kl("C", 4)} | ${kl("C")} ${kl("G7")} | ${kl("C")} ${kl("G7")} | ${kl("C", 4)}`).join(" | "), akk: "C | C G7 | C G7 | C | C | C G7 | C G7 | C", tempo: 84, hender: "v", si: "Venstre hånd først. Så begge." });
lek("k13-blinke", "Blinke, blinke med akkorder", "", [["Nå bytter akkorden to ganger i noen takter. Se på besifringen.", "ark", { h: "C4:2 G4:2 | A4:2 G4:2", akk: "C | F C", takt: "4/4", skjul: false }]], spiller("blinke-akkord", { hender: "v", si: "C, F og G7. De tre gode vennene." }));
lek("k13-ode", "Ode til gleden med akkorder", "", [["Beethoven med hele akkorder. Hør hvor stort det blir!", "klaver", { spill: H5("E E F G"), v: kl("C", 4), ark: true }]], spiller("ode-akkord", { hender: "v", si: "Lange akkorder under melodien." }));
lek("k13-komp", "Tre måter å kompe på", "", [
  ["Du kan holde akkorden lenge …", "klaver", { spill: `${kl("C", 4)}`, h: "v", ark: true }],
  ["… eller spille bass og akkord: dum-tsj, dum-tsj …", "klaver", { spill: "C3@5 E3@3+G3@1 C3@5 E3@3+G3@1", h: "v", ark: true }],
  ["… eller la den bølge.", "klaver", { spill: "C3@5 G3@1 E3@3 G3@1", h: "v", ark: true }]
], { type: "spill", h: H5("G G E:2 | F F D:2 | G G E:2 | F D C:2 | G G E:2 | F D C:2"), v: `${kl("C", 4)} | ${kl("G7", 4)} | C3@5 E3@3+G3@1 C3@5 E3@3+G3@1 | B2@5 F3@2+G3@1 C3@5 E3@3+G3@1 | C3@5 G3@1 E3@3 G3@1 | B2@5 G3@1 C3@5:2`, akk: "C | G7 | C | G7 C | C | G7 C", tempo: 80, hender: "v", si: "Tre komp etter hverandre: lange, dum-tsj og bølger." });
lek("k13-dypt", "Helt nederst i bassen", "F2 E2", [
  ["Akkordene i G trenger dype toner. F bor rett under den nederste linjen.", "ark", { v: "A2 G2 F2:2", bpm: 72 }],
  ["Enda ett skritt ned er E, på sin egen lille strek.", "ark", { v: "G2 F2 E2:2", bpm: 72 }]
], { type: "les", noekkel: "v", toner: "E2 F2 G2 A2 B2 C3", runder: 9, vis: { bokstaver: false, farger: false }, si: "Ned i dypet med bjørnen. Hvilken note er det?" });
lek("k13-gdur", "Akkorder i G", "", [
  ["I G-dur heter vennene G, C og D7. Se på formen: Den er helt lik!", "klaver", { spill: "G2@5+B2@3+D3@1:2 G2@5+C3@2+E3@1:2 F#2@5+C3@2+D3@1:2 G2@5+B2@3+D3@1:2", h: "v", ark: true }],
  ["Lillefingeren går ned til fiss på D7.", "symbol", { l: [["G", "G B D"], ["C", "G C E"], ["D7", "Fiss C D"]], toner: [["G2", "B2", "D3"], ["G2", "C3", "E3"], ["F#2", "C3", "D3"]], ms: 1100 }]
], { type: "akkord", toneart: 1, akk: [["G", "G2@5 B2@3 D3@1"], ["C", "G2@5 C3@2 E3@1"], ["G", "G2@5 B2@3 D3@1"], ["D7", "F#2@5 C3@2 D3@1"], ["G", "G2@5 B2@3 D3@1"]] });
lek("k13-old", "Bonden og dyrene med akkorder", "", [["Syng med på dyrelydene mens du spiller!", "dyr", { l: ["sau", "katt", "bjorn"], toner: "G4 G4 G4 D4", ms: 380 }]], { type: "spill", toneart: 1, h: SANGER["old-macdonald"].h, v: "G G | C G | G D | G G | G G | C G | G D | G G | G G | G G | G G | G G | G G | C G | G D | G G".replace(/[GCD]/g, x => ({ G: "G2@5+B2@3+D3@1:2", C: "G2@5+C3@2+E3@1:2", D: "F#2@5+C3@2+D3@1:2" })[x]), akk: "G | C G | G D7 | G | G | C G | G D7 | G | G | G | G | G | G | C G | G D7 | G", tempo: 100, hender: "v", si: "Akkordene G, C og D7. Lær bondens hånd først." });
lek("k13-bursdag", "Gratulerer med dagen", "", [["Alle kan denne! Spill den i neste bursdag.", "dyr", { l: ["katt", "rev", "fugl"], toner: "C4 C4 D4 C4 F4 E4", ms: 380 }]], spiller("bursdag-akkord", { hender: "v", si: "Bursdagssangen med akkorder. Den har opptakt." }));
lek("k13-per", "Per Spelmann", "", [["Per Spelmann hadde ei eneste ku. Den byttet han bort i en fele!", "puls", { takt: 3, bpm: 126 }]], spiller("per-spelmann-akkord", { hender: "v", si: "En rask vals. Dum-tsj-tsj i venstre hånd." }));
lek("k13-susanna", "Oh! Susanna med akkorder", "", [["Dum-tsj, dum-tsj. Venstre hånd er banjoen.", "puls", { takt: 2, bpm: 110 }]], spiller("susanna-akkord", { hender: "v", si: "Gladlåt! Venstre hånd holder pulsen." }));
lek("k13-amazing", "Amazing Grace", "", [["En av verdens mest kjente sanger. Rolig og stor.", "puls", { takt: 3, bpm: 84 }]], spiller("amazing-akkord", { hender: "v", si: "La akkordene klinge lenge." }));
lek("k13-egen", "Bandet spiller for deg", "", [["Siden spiller C, Am, F og G. Du lager melodien oppå!", "klaver", { spill: `${kl("C")} ${kl("Am")} ${kl("F")} ${kl("G7")}`, h: "v" }], ["Bruk tangentene med prikk. Prøv korte og lange toner.", "klaver", { spill: "E4@3 G4@5 A4@5:2 G4@4 E4@2 D4@1:2" }]], { type: "lag", komp: "pop", toner: "C4 D4 E4 G4 A4 C5", omr: ["C4", "C5"], min: 8, navn: "Min poplåt", tips: "Tips: Spill samme lille melodi to ganger. Da blir den lett å huske." });
prove("Prøve: Du er bandet", [{ type: "akkord", hjelp: false, akk: ak("C", "F", "G7", "C") }, { type: "spill", h: H5("E:2 E F | G:2 E:2 | F:2 D:2 | C:4 | G F E D | E D C:2"), v: `${kl("C", 4)} | ${kl("C", 4)} | ${kl("G7", 4)} | ${kl("C", 4)} | ${kl("C")} ${kl("G7")} | ${kl("G7")} ${kl("C")}`, akk: "C | C | G7 | C | C G7 | G7 C", tempo: 80, vis: BARE, si: "Melodi og akkorder fra bladet." }]);

/* ==================== 14 Skalaer ==================== */
kap("k14", { t: "Skalaer", u: "Åtte toner opp og ned", c: "#7ac943", m: "Skalamedaljen", mc: "#b5e08c", pr: "klatretur eller lekeplass" });
const Cn = "C4@1 D4@2 E4@3 F4@1 G4@2 A4@3 B4@4 C5@5", Cned = "C5@5 B4@4 A4@3 G4@2 F4@1 E4@3 D4@2 C4@1";
lek("k14-oppskrift", "Oppskriften på dur", "", [
  ["En skala er en trapp med åtte trinn. Fra C til C, bare hvite tangenter.", "klaver", { spill: "C4 D4 E4 F4 G4 A4 B4 C5", hand: false, buer: true, bpm: 100 }],
  ["Oppskriften er: helt, helt, halvt, helt, helt, helt, halvt.", "symbol", { l: [["1", "helt"], ["1", "helt"], ["½", "halvt"], ["1", "helt"], ["1", "helt"], ["1", "helt"], ["½", "halvt"]], ms: 450, toner: ["D4", "E4", "F4", "G4", "A4", "B4", "C5"] }]
], { type: "skala", toner: Cn, si: "Bygg C-dur etter oppskriften. 1 er et helt trinn, ½ er et halvt." });
lek("k14-tommel", "Tommelen smyger under", "", [
  ["Du har bare fem fingre, men skalaen har åtte toner. Trikset er tommelen!", "klaver", { spill: "C4@1 D4@2 E4@3 F4@1:2", ark: true, bpm: 60 }],
  ["C, D, E med 1, 2, 3. Så smyger tommelen under og tar F.", "klaver", { spill: "E4@3 F4@1 E4@3 F4@1", bpm: 60 }]
], { type: "spill", h: "C4@1 D4@2 E4@3 F4@1 | F4@1 E4@3 D4@2 C4@1 | E4@3 F4@1 E4@3 F4@1 | C4@1 D4@2 E4@3 F4@1 | G4@2:4", tempo: 66, si: "Tommelen under når du går opp. Langfingeren over når du går ned." });
lek("k14-c", "C-dur opp", "", [["Tre fingre, tommel under, og så fem fingre til toppen.", "klaver", { spill: Cn, ark: true, bpm: 84 }]], { type: "spill", h: Cn, tempo: 72, si: "1, 2, 3, tommel under, 1, 2, 3, 4, 5." });
lek("k14-ned", "C-dur ned", "", [["På vei ned er det langfingeren som går over tommelen.", "klaver", { spill: Cned, ark: true, bpm: 84 }]], { type: "spill", h: "C5@5 B4@4 A4@3 G4@2 | F4@1 E4@3 D4@2 C4@1 | C4@1 D4@2 E4@3 F4@1 | G4@2 A4@3 B4@4 C5@5 | C5@5 B4@4 A4@3 G4@2 | F4@1 E4@3 D4@2 C4@1", tempo: 76, si: "Ned, opp og ned igjen. Langfingeren over tommelen på E." });
lek("k14-v", "C-dur med venstre", "", [["Venstre hånd går 5, 4, 3, 2, 1. Så går langfingeren over tommelen.", "klaver", { spill: "C3@5 D3@4 E3@3 F3@2 G3@1 A3@3 B3@2 C4@1", h: "v", ark: true, bpm: 84 }]], { type: "spill", v: "C3@5 D3@4 E3@3 F3@2 | G3@1 A3@3 B3@2 C4@1 | C4@1 B3@2 A3@3 G3@1 | F3@2 E3@3 D3@4 C3@5", tempo: 72, si: "Langfingeren over på vei opp. Tommelen under på vei ned." });
lek("k14-ctog", "Skalatoget i C", "", [["Nå blir skalaen til musikk. Tøff, tøff!", "puls", { bpm: 100 }]], spiller("skalatoget-c", { si: "Toget går opp og ned skalaen. Pass på tommelen!" }));
lek("k14-g", "G-dur", "F5 G5", [
  ["Starter du på G, må den sjuende tonen være fiss. Ellers stemmer ikke oppskriften!", "klaver", { spill: "G4 A4 B4 C5 D5 E5 F#5 G5", hand: false, buer: true, bpm: 100 }],
  ["Derfor har G-dur ett kryss ved nøkkelen.", "ark", { h: "G4 A4 B4 C5 D5 E5 F#5 G5", toneart: 1, skjul: true }]
], [{ type: "skala", toneart: 1, toner: "G4@1 A4@2 B4@3 C5@1 D5@2 E5@3 F#5@4 G5@5", si: "Bygg G-dur etter samme oppskrift." }, { type: "spill", toneart: 1, h: "G4@1 A4@2 B4@3 C5@1 | D5@2 E5@3 F#5@4 G5@5 | G5@5 F#5@4 E5@3 D5@2 | C5@1 B4@3 A4@2 G4@1", tempo: 80, si: "Samme fingre som i C-dur, men med fiss." }]);
lek("k14-gtog", "Skalatoget i G", "", [["Samme tog, ny stasjon. Husk krysset!", "ark", { h: "G4 A4 B4 C5", toneart: 1, skjul: false }]], spiller("skalatoget-g", { si: "Toget starter på G." }));
lek("k14-f", "F-dur", "", [
  ["Starter du på F, må den fjerde tonen være bess. Da kommer ♭ ved nøkkelen.", "klaver", { spill: "F4 G4 A4 Bb4 C5 D5 E5 F5", hand: false, buer: true, bpm: 100 }],
  ["Her smyger tommelen under etter ringfingeren: 1, 2, 3, 4, tommel under!", "klaver", { spill: "F4@1 G4@2 A4@3 Bb4@4 C5@1 D5@2 E5@3 F5@4", toneart: -1, ark: true, bpm: 84 }]
], [{ type: "skala", toneart: -1, toner: "F4@1 G4@2 A4@3 Bb4@4 C5@1 D5@2 E5@3 F5@4", si: "Bygg F-dur etter oppskriften." }, { type: "spill", toneart: -1, h: "F4@1 G4@2 A4@3 Bb4@4 | C5@1 D5@2 E5@3 F5@4 | F5@4 E5@3 D5@2 C5@1 | Bb4@4 A4@3 G4@2 F4@1", tempo: 80, si: "Fire fingre før tommelen denne gangen." }]);
lek("k14-ftog", "Skalatoget i F", "", [["Toget kjører over fjellet. Bess på den svarte tangenten.", "ark", { h: "F4 G4 A4 Bb4 C5", toneart: -1, skjul: false }]], spiller("skalatoget-f", { si: "Toget starter på F. Alle B-er er bess." }));
lek("k14-d", "D-dur", "", [
  ["D-dur trenger to kryss: fiss og ciss.", "klaver", { spill: "D4 E4 F#4 G4 A4 B4 C#5 D5", hand: false, buer: true, bpm: 100 }],
  ["De to kryssene står ved nøkkelen. Fingrene er de samme som i C-dur og G-dur.", "ark", { h: "D4 E4 F#4 G4 A4 B4 C#5 D5", toneart: 2 }]
], [{ type: "skala", toneart: 2, toner: "D4@1 E4@2 F#4@3 G4@1 A4@2 B4@3 C#5@4 D5@5", si: "Bygg D-dur. Du får bruk for to svarte tangenter." }, { type: "spill", toneart: 2, h: "D4@1 E4@2 F#4@3 G4@1 | A4@2 B4@3 C#5@4 D5@5 | D5@5 C#5@4 B4@3 A4@2 | G4@1 F#4@3 E4@2 D4@1", tempo: 80, si: "To kryss ved nøkkelen: F er fiss, og C er ciss." }]);
lek("k14-dtog", "Skalatoget i D", "", [["Siste stasjon! To kryss, og full fart.", "puls", { bpm: 112 }]], spiller("skalatoget-d", { si: "Toget starter på D. Husk fiss og ciss." }));
lek("k14-hoyt", "Høyt over linjene", "A5 B5 C6 D6", [
  ["Over linjene får notene egne hjelpestreker, akkurat som C under linjene.", "ark", { h: "F5 G5 A5 B5 C6", bpm: 72 }],
  ["Høy A sitter på den første streken, og høy C på den andre. B er mellom dem.", "ark", { h: "A5:2 C6:2 B5:2 C6:2", bpm: 84 }]
], { type: "les", noekkel: "h", toner: "F5 G5 A5 B5 C6 D6", runder: 9, vis: { bokstaver: false, farger: false }, si: "Fuglen flyr høyt! Hvilken note er det?" });
lek("k14-mot", "Hver sin vei", "", [
  ["Når hendene går hver sin vei, bruker de samme finger samtidig. Lurt!", "klaver", { spill: "C4@1 D4@2 E4@3 F4@1", v: "C3@1 B2@2 A2@3 G2@1", ark: true, bpm: 72 }]
], { type: "spill", h: "C4@1 D4@2 E4@3 F4@1 | G4@2:4 | G4@2 F4@1 E4@3 D4@2 | C4@1:4", v: "C3@1 B2@2 A2@3 G2@1 | F2@2:4 | F2@2 G2@1 A2@3 B2@2 | C3@1:4", tempo: 66, si: "Tomlene starter på hver sin C. Hendene går ut og inn igjen, som et speil." });
lek("k14-mangler", "Hva mangler?", "", [["Husk oppskriften, så finner du tonen som mangler i skalaen.", "symbol", { l: [["1", "helt"], ["1", "helt"], ["½", "halvt"], ["1", "helt"], ["1", "helt"], ["1", "helt"], ["½", "halvt"]], ms: 350 }], ["Er det langt mellom to toner, mangler det en imellom.", "klaver", { spill: "C4 D4 E4 G4 A4 B4 C5", hand: false, buer: true, bpm: 110 }]], { type: "quiz", si: "Hvilken tone mangler?", q: [
  { s: "C, D, E, …, G, A, B, C", v: ["F", "Fiss", "Bess"], f: "Ja, F. Halvt trinn etter E." }, { s: "G, A, B, C, D, E, …, G", v: ["Fiss", "F", "Giss"], f: "Ja, fiss. G-dur har ett kryss." }, { s: "F, G, A, …, C, D, E, F", v: ["Bess", "B", "Giss"], f: "Ja, bess. F-dur har én ♭." }, { s: "D, E, …, G, A, B, ciss, D", v: ["Fiss", "F", "Diss"], f: "Ja, fiss." },
  { s: "Hvor mange kryss har C-dur?", v: ["Ingen", "Ett", "To"], f: "Ja, bare hvite tangenter." }, { s: "Hvilken dur har ett kryss?", v: ["G-dur", "F-dur", "C-dur"], f: "Ja, G-dur." }] });
lek("k14-takt", "Skala i takt", "", [["Jevne toner, som perler på en snor. Ikke raskere enn du klarer jevnt!", "puls", { bpm: 88 }]], { type: "takt", h: "C4@1 D4@2 E4@3 F4@1 | G4@2 A4@3 B4@4 C5@5 | C5@5 B4@4 A4@3 G4@2 | F4@1 E4@3 D4@2 C4@1", tempo: 92, si: "C-dur opp og ned sammen med metronomen." });
prove("Prøve: Skalamester", [{ type: "skala", toneart: 1, toner: "G4@1 A4@2 B4@3 C5@1 D5@2 E5@3 F#5@4 G5@5" }, { type: "spill", h: "C4@1 D4@2 E4@3 F4@1 | G4@2 A4@3 B4@4 C5@5 | C5@5 B4@4 A4@3 G4@2 | F4@1 E4@3 D4@2 C4@1", tempo: 84, vis: { farger: false, bokstaver: false, rad: false, finger: false }, si: "C-dur opp og ned, uten fingertall." }]);
})();
