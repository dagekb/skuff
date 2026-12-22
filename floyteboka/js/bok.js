/* ============================================================
   Boka: kapitler og leksjoner

   L("id", "Tittel", [steg], øving, {lar: [nye toner]})
     id    er fast. Endres den, mister man stjernene.
     steg  ["scene", {valg}, "tekst"]  (scenene ligger i scener.js). Teksten
           kan være en funksjon av fingersettingen (barokk/tysk).
     øving {type: "sang", s}   sang fra sanger.js
           {type: "duett", s, kanon}  siden spiller den andre stemmen
           {type: "pust", sek, n}  {type: "rytme", m: [lengder], takt, bpm}
           {type: "gehor", toner, lengde, runder}
           {type: "kort", toner, slag: "navn" | "grep" | "begge", runder}
           {type: "quiz", q}  {type: "finn"}  {type: "tett", l}  {type: "system"}
           {type: "impro", toner, akk}
   Setningene er korte og enkle, for barnet leser dem selv (eller hører dem).
   ============================================================ */
const BOK = (() => {
  const L = (id, t, steg, ov, x = {}) => ({ id, t, steg, ov, ...x });
  const sang = (s, x) => ({ type: "sang", s, ...x });
  const kap = [
    { t: "Bli kjent", u: "Delene, hendene og pusten", l: [
      L("k1-hei", "Hei, fløyte!", [
        ["hei", { fig: "begge" }, "Hei! Jeg er Pip. Dragen heter Damp. Vi skal lære å spille fløyte!"],
        ["del", { del: "munn" }, "Dette er munnstykket. Her blåser du."],
        ["del", { del: "vindu" }, "Her er vinduet. Der blir lyden til. Ikke dekk det."],
        ["del", { del: "hull" }, "Her er hullene. Dem skal fingrene dekke."],
        ["del", { del: "bak" }, "Bak er det ett hull til. Det er til tommelen."],
        ["del", { del: "fot" }, "Helt nederst er foten. Nå kan du alle delene!"]], { type: "finn" }),
      L("k1-stell", "Sett sammen og stell", [
        ["monter", {}, "Vri delene rolig sammen. Ikke dytt hardt."],
        ["stell", { hva: "varm" }, "Varm fløyta i hendene først. Da får den finere lyd."],
        ["stell", { hva: "tork" }, "Fløyta blir våt inni. Tørk den når du er ferdig."],
        ["stell", { hva: "boks" }, "Legg den i posen. Ikke la den ligge i sola."]],
        { type: "quiz", q: [
          { s: "Hva gjør du før du spiller?", v: ["Varmer fløyta i hendene", "Legger den i fryseren"], r: 0 },
          { s: "Hvordan setter du sammen delene?", v: ["Slår dem sammen", "Vrir dem rolig"], r: 1 },
          { s: "Hvorfor er fløyta våt inni etterpå?", v: ["Pusten din er fuktig", "Den har grått"], r: 0 },
          { s: "Hva gjør du når du er ferdig?", v: ["Tørker den inni", "Vasker den i bekken"], r: 0 }] }),
      L("k1-hold", "Hold fløyta", [
        ["hold", {}, "Sitt eller stå rett. Fløyta peker skrått ned foran deg."],
        ["hold", { feil: "krum" }, "Ikke heng med hodet. Da får lufta for liten plass."],
        ["hold", { feil: "skrå" }, "Ikke hold den ut til siden. Det er en annen slags fløyte."],
        ["hender", {}, "Venstre hånd er alltid øverst. Høyre hånd er nederst."],
        ["hender", {}, "Slik er det for alle, også for deg som skriver med venstre hånd. Hullene er laget for det."]],
        { type: "quiz", q: [
          { s: "Hvilken hånd er øverst?", v: ["Høyre", "Venstre"], r: 1, sc: ["hender", {}] },
          { s: "Er dette rett?", v: ["Ja", "Nei"], r: 1, sc: ["hold", { feil: "krum", stille: 1 }] },
          { s: "Er dette rett?", v: ["Ja", "Nei"], r: 0, sc: ["hold", { stille: 1 }] },
          { s: "Er dette rett?", v: ["Ja", "Nei"], r: 1, sc: ["hold", { feil: "skrå", stille: 1 }] }] }),
      L("k1-pust", "Pust på suppa", [
        ["pust", { t: "inn" }, "Pust inn så magen blir stor. Pust rolig ut igjen."],
        ["pust", { t: "suppe" }, "Tenk at du blåser på varm suppe. Så rolig skal du blåse."],
        ["pust", { t: "hard" }, "Å nei! Damp blåser for hardt. Da skriker fløyta."],
        ["pust", { t: "myk" }, "Nå blåser Damp mykt. Så fint!"],
        ["pust", { t: "lys" }, "Prøv på hånden din. Kjenner du en varm, jevn pust?"]], { type: "pust", sek: 3, n: null }),
      L("k1-tunge", "Si «du»", [
        ["tunge", { t: "du" }, "Si «du, du, du». Kjenner du tungen bak tennene?"],
        ["tunge", { t: "du" }, "Gjør det samme inn i fløyta, men uten stemme. Tungen starter tonen."],
        ["tunge", { t: "stakkato" }, "Tungen kan stoppe tonen også. Da sier vi «dut»."]], { type: "rytme", m: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2, 2], takt: 4, bpm: 72 }),
      L("k1-pip", "Hvorfor piper den?", [
        ["pip", { n: "G4", f: 3 }, "Hører du et pip? Da er det et hull som ikke er tett."],
        ["pip", { n: "G4", f: 2 }, "Bruk den myke puta på fingeren. Legg den flatt på hullet."],
        ["pip", { n: "A4", f: 0 }, "Sjekk tommelen også. Den er lett å glemme!"],
        ["pust", { t: "hard" }, "Den piper også hvis du blåser for hardt."]], { type: "tett", l: [["G4", 3], ["A4", 2], ["B4", 0], ["G4", 1], ["E4", 5], ["D4", 6]] }),
      L("k1-system", "Hvilken fløyte har du?", [
        ["system", {}, "Det finnes to slags fløyter. Se på hull 4 og hull 5. Hvilket er minst?"],
        ["system", {}, "Er hull 4 minst, er fløyta barokk. Er hull 5 minst, er den tysk."],
        ["system", {}, "På mange fløyter står det en B eller en G bak. B er barokk. G er tysk."]], { type: "system" })] },

    { t: "Tre toner: H, A og G", u: "De første sangene", l: [
      L("k2-h", "Tonen H", [
        ["grep", { n: "B4" }, "Tommelen bak og finger 1 foran. Det er tonen H!"],
        ["note", { n: ["B4"] }, "Slik ser H ut. Den bor på streken i midten."],
        ["pust", { t: "suppe" }, "Blås mykt som på suppa, og si «du»."]], sang("h_dans"), { lar: ["B4"] }),
      L("k2-regn", "Regndråper", [
        ["lengde", { d: [1, 1, 1, 1] }, "Svarte noter er korte. De varer ett slag."],
        ["lengde", { d: [2, 2] }, "Hvite noter er lange. Tell til to."]], sang("regn")),
      L("k2-a", "Tonen A", [
        ["grep", { n: "A4" }, "Legg ned finger 2 også. Da får du A."],
        ["note", { n: ["A4"] }, "A bor i rommet rett under H."],
        ["pip", { n: "A4", f: 2 }, "Piper det? Kjenn etter at finger 2 dekker hele hullet."]], sang("a_sang"), { lar: ["A4"] }),
      L("k2-ha", "To venner", [
        ["bytte", { a: "B4", b: "A4" }, "Fra H til A: bare finger 2 flytter seg."],
        ["note", { n: ["B4", "A4", "B4"] }, "Når noten går ned, blir tonen mørkere."]], sang("to_venner")),
      L("k2-g", "Tonen G", [
        ["grep", { n: "G4" }, "Legg ned finger 3. Tommel, 1, 2 og 3 gir G."],
        ["note", { n: ["G4"] }, "G bor på streken der notenøkkelen krøller seg."],
        ["pip", { n: "G4", f: 3 }, "Finger 3 er ofte litt slapp. Hjelp den på plass."]], sang("g_sang"), { lar: ["G4"] }),
      L("k2-trapp", "Trappen", [
        ["skala", { n: ["G4", "A4", "B4"] }, "Opp trappen: løft én finger for hvert trinn."],
        ["bytte", { a: "A4", b: "G4" }, "Når flere hull er dekket, må lufta gå lenger. Da blir tonen mørkere."]], sang("trapp")),
      L("k2-kort", "Kjenner du notene?", [
        ["note", { n: ["G4", "A4", "B4"] }, "Se godt på de tre notene. Nå skal du kjenne dem igjen!"]], { type: "kort", toner: ["G4", "A4", "B4"], slag: "begge", runder: 8 }),
      L("k2-lam", "Lille lam", [
        ["note", { n: ["B4", "A4", "G4", "A4"] }, "Sangen begynner slik. Hør først, og spill etterpå."],
        ["tempo", {}, "Øv sakte først. Da går det fort etterpå!"]], sang("lam")),
      L("k2-gehor", "Hermegåsa", [
        ["hei", { fig: "pip" }, "Hermegåsa gjør som deg. Nå skal du herme etter meg!"]], { type: "gehor", toner: ["G4", "A4", "B4"], lengde: 2, runder: 5 }),
      L("k2-maane", "I måneskinnet", [
        ["note", { n: ["G4", "G4", "G4", "A4", "B4:2", "A4:2"] }, "En gammel sang fra Frankrike. Du kan alle tonene!"]], sang("maane"))] },

    { t: "Lange og korte", u: "Takt, pauser og lengder", l: [
      L("k3-lengde", "Kort og lang", [
        ["lengde", { d: [1, 1, 2] }, "Én strek og svart hode: ett slag. Hvitt hode: to slag."],
        ["lengde", { d: [4] }, "En note uten strek er lengst. Den varer fire slag."]], sang("lengde")),
      L("k3-pause", "Stille som en mus", [
        ["lengde", { d: [1, -1, 1, -1] }, "Krøllen er en pause. Da er du helt stille."],
        ["tunge", { t: "stakkato" }, "Stopp lufta med tungen når pausen kommer."]], sang("stille")),
      L("k3-takt", "En, to, tre, fire", [
        ["takt", { t: 4 }, "Vi teller til fire. Den første er sterkest."],
        ["note", { n: ["B4", "B4", "A4", "A4", "G4:4"] }, "Strekene deler sangen i takter. Tallene foran sier: fire slag i hver."]], { type: "rytme", m: [1, 1, 1, 1, 2, 2, 1, 1, 2, 4, 1, 1, 1, 1, 4], takt: 4, bpm: 80 }),
      L("k3-vals", "Lille vals", [
        ["takt", { t: 3 }, "I en vals teller vi til tre. En, to, tre. En, to, tre."],
        ["lengde", { d: [3], takt: 3 }, "En prikk gjør noten lengre. Denne varer tre slag."]], sang("vals")),
      L("k3-atte", "Varme brød", [
        ["lengde", { d: [.5, .5, 1, .5, .5, 1] }, "To små får plass på ett slag. De holder hverandre i hånden."]], sang("boller")),
      L("k3-pust", "Hold den lenge", [
        ["pust", { t: "inn" }, "Fyll magen med luft. Skuldrene skal være rolige."],
        ["styrke", { t: "jevn" }, "Blås like mye hele tiden. Da seiler båten rett fram."]], { type: "pust", sek: 5, n: "B4" }),
      L("k3-rytme", "Rytmetoget", [
        ["lengde", { d: [1, .5, .5, 1, 1] }, "Nå kommer notene på skinner. Trykk eller blås akkurat når de er framme."]], { type: "rytme", m: [1, .5, .5, 1, 1, 2, 1, 1, .5, .5, .5, .5, 1, 1, 2, 2, .5, .5, 1, 2], takt: 4, bpm: 84 })] },

    { t: "Høy C og høy D", u: "Nå har du fem toner", l: [
      L("k4-c", "Høy C", [
        ["grep", { n: "C5" }, "Tommel og finger 2. Finger 1 skal være oppe!"],
        ["bytte", { a: "A4", b: "C5" }, "Fra A til høy C: løft finger 1."],
        ["note", { n: ["C5"] }, "Høy C bor i rommet rett over H."]], sang("c_sang"), { lar: ["C5"] }),
      L("k4-vippe", "Vippen", [
        ["bytte", { a: "B4", b: "C5" }, "Vippen! Finger 1 går opp mens finger 2 går ned."],
        ["tempo", {}, "Gjør det sakte ti ganger. Fingrene må bli venner."]], sang("kryss")),
      L("k4-d", "Høy D", [
        ["grep", { n: "D5" }, "Bare finger 2 er nede. Tommelen er av!"],
        ["bytte", { a: "C5", b: "D5" }, "Fra C til D: ta bort tommelen. Ikke langt, bare litt."],
        ["hold", {}, "Høyre tommel holder fløyta oppe. Da mister du den ikke."]], sang("d_sang"), { lar: ["D5"] }),
      L("k4-gjok", "Gjøken", [
        ["note", { n: ["D5", "B4", "r"], takt: "3/4" }, "Hører du gjøken? Den sier «kuk-kuk» med D og H."],
        ["bytte", { a: "D5", b: "B4" }, "Her bytter tommel, 1 og 2 på likt."]], sang("gjok")),
      L("k4-bie", "Summ, summ", [
        ["skala", { n: ["G4", "A4", "B4", "C5", "D5"] }, "Fem toner på rad. Bien flyr opp og ned."]], sang("bie")),
      L("k4-kort", "Fem noter", [
        ["note", { n: ["G4", "A4", "B4", "C5"] }, "Strek, rom, strek, rom. Notene bytter på."]], { type: "kort", toner: ["G4", "A4", "B4", "C5", "D5"], slag: "begge", runder: 10 }),
      L("k4-vinter", "Farvel, vinter", [
        ["takt", { t: 3 }, "Tre slag igjen. Den lange tonen varer hele takten."]], sang("vinter")),
      L("k4-prikk", "Ode til gleden", [
        ["lengde", { d: [1.5, .5, 2] }, "Prikken gir litt ekstra: ett og et halvt slag. Så en rask, liten tone."],
        ["hei", { fig: "damp" }, "Beethoven laget denne da han var helt døv. Han hørte den inni hodet."]], sang("gleden1")),
      L("k4-gehor", "Hermegåsa igjen", [
        ["hei", { fig: "pip" }, "Nå hermer du tre toner. Lytt: går de opp eller ned?"]], { type: "gehor", toner: ["G4", "A4", "B4", "C5", "D5"], lengde: 3, runder: 5 }),
      L("k4-helgener", "When the Saints", [
        ["note", { n: ["G4", "B4", "C5", "D5:4"] }, "Sangen starter før den første takten. Det heter opptakt."],
        ["lengde", { d: [4] }, "Hold den lange tonen helt ut. Pust etterpå."]], sang("helgener")),
      L("k4-bjeller", "Bjelleklang", [
        ["note", { n: ["B4", "B4", "B4:2"] }, "Kort, kort, lang. Kjenner du den igjen?"],
        ["bytte", { a: "D5", b: "G4" }, "Et stort hopp! Tell til tre og flytt alle fingrene på likt."]], sang("bjeller"))] },

    { t: "Høyre hånd er med", u: "E, D, lav C og F", l: [
      L("k5-e", "Tonen E", [
        ["hender", {}, "Nå skal høyre hånd få være med!"],
        ["grep", { n: "E4" }, "Venstre hånd blir liggende. Legg ned finger 4 og 5."],
        ["note", { n: ["E4"] }, "E bor på den nederste streken."],
        ["pust", { t: "myk" }, "Lave toner liker myk pust. Blås enda litt roligere."]], sang("e_sang"), { lar: ["E4"] }),
      L("k5-d", "Lav D", [
        ["grep", { n: "D4" }, "Legg ned finger 6. Den dekker to små hull på en gang."],
        ["bytte", { a: "E4", b: "D4" }, "Fra E til D: bare finger 6 flytter seg."],
        ["note", { n: ["D4"] }, "D henger rett under den nederste streken."]], sang("d_lav"), { lar: ["D4"] }),
      L("k5-gaard", "Bondegården", [
        ["note", { n: ["G4", "G4", "G4", "D4"] }, "Fra G til D: legg ned 4, 5 og 6 på likt."],
        ["pip", { n: "D4", f: 5 }, "Piper det? Ofte er det finger 5 som ikke er helt på plass."]], sang("gaard")),
      L("k5-c", "Lav C", [
        ["grep", { n: "C4" }, "Alle fingrene ned! Finger 7 er lillefingeren."],
        ["note", { n: ["C4"] }, "Lav C har sin egen lille strek."],
        ["pust", { t: "myk" }, "Dette er den mørkeste tonen. Blås så mykt du kan."]], sang("c_lav"), { lar: ["C4"] }),
      L("k5-f", "Tonen F", [
        ["grep", { n: "F4" }, s => s === "tysk" ? "F på tysk fløyte: tommel, 1, 2, 3 og 4." : "F på barokk fløyte: tommel, 1, 2, 3, 4, 6 og 7. Finger 5 er oppe!"],
        ["bytte", { a: "E4", b: "F4" }, s => s === "tysk" ? "Fra E til F: løft finger 5." : "Fra E til F: løft finger 5, og legg ned 6 og 7."],
        ["note", { n: ["F4"] }, "F bor i det nederste rommet."]], sang("f_sang"), { lar: ["F4"] }),
      L("k5-ender", "Alle små andunger", [
        ["skala", { n: ["C4", "D4", "E4", "F4", "G4"] }, "Andungene går opp trappen, ett trinn av gangen."]], sang("ender")),
      L("k5-stjerne", "Stjernesangen", [
        ["bytte", { a: "C4", b: "G4" }, "Fra C til G: hele høyre hånd løfter seg på likt."]], sang("stjerne")),
      L("k5-lisa", "Lisa gikk til skolen", [
        ["bytte", { a: "G4", b: "E4" }, "G og E er naboer med ett trinn mellom. 4 og 5 ned."]], sang("lisa")),
      L("k5-kort", "De lave notene", [
        ["note", { n: ["C4", "D4", "E4", "F4"] }, "Se på hvor notene bor. C har egen strek."]], { type: "kort", toner: ["C4", "D4", "E4", "F4", "G4"], slag: "begge", runder: 10 }),
      L("k5-bro", "London Bridge", [
        ["lengde", { d: [1.5, .5, 1, 1] }, "Her er den lange med prikk igjen. Lang og kort."]], sang("bro")),
      L("k5-edderkopp", "Lille Petter Edderkopp", [
        ["skala", { n: ["C4", "E4", "G4", "C5"] }, "Edderkoppen klatrer fra lav C helt opp til høy C."]], sang("edderkopp"))] },

    { t: "Fiss og B", u: "Tonene midt imellom", l: [
      L("k6-fiss", "Tonen Fiss", [
        ["fortegn", { t: "#" }, "Dette tegnet heter kryss. Det løfter tonen litt. F blir Fiss."],
        ["grep", { n: "F#4" }, s => s === "tysk" ? "Fiss på tysk fløyte: 1, 2, 3, 5, 6 og 7. Finger 4 er oppe." : "Fiss på barokk fløyte: 1, 2, 3, 5 og 6. Finger 4 er oppe."],
        ["bytte", { a: "G4", b: "F#4" }, "Fra G til Fiss: legg ned fingrene på likt."]], sang("fiss_sang"), { lar: ["F#4"] }),
      L("k6-kjerringa", "Kjerringa med staven", [
        ["note", { n: ["F#4", "G4", "F#4", "G4"], toneart: 1 }, "Står krysset helt foran, gjelder det alle F-ene i sangen."],
        ["lengde", { d: [.75, .25, .75, .25, 1], takt: 3 }, "Hinke, hinke! Lang og kort, lang og kort."]], sang("kjerringa")),
      L("k6-yankee", "Yankee Doodle", [
        ["tunge", { t: "du" }, "Mange raske toner. Tungen sier «du» til hver av dem."]], sang("yankee")),
      L("k6-julekveld", "Jeg er så glad hver julekveld", [
        ["hei", { fig: "begge" }, "Denne sangen gynger. Lang og kort, lang og kort, som en vugge."],
        ["note", { n: ["D4:.5", "G4", "G4:.5", "B4:.75", "A4:.25", "G4:.5"], takt: "6/8", toneart: 1 }, "6/8 betyr to gyng i hver takt."]], sang("julekveld")),
      L("k6-b", "Tonen B", [
        ["fortegn", { t: "b" }, "Dette tegnet heter b. Det senker tonen litt. H blir til B."],
        ["grep", { n: "Bb4" }, "Tommel, 1, 3 og 4. Finger 2 er oppe."],
        ["bytte", { a: "A4", b: "Bb4" }, "Fra A til B: løft 2, og legg ned 3 og 4."]], sang("b_sang"), { lar: ["Bb4"] }),
      L("k6-jakob", "Fader Jakob", [
        ["note", { n: ["F4", "G4", "A4", "F4"], toneart: -1 }, "Står b-en foran, blir alle H-er til B."]], sang("jakob")),
      L("k6-bjorn", "Bjørnen sover", [
        ["hei", { fig: "damp" }, "Hysj! Bjørnen sover. Spill mykt, så den ikke våkner."]], sang("bjorn")),
      L("k6-gehor", "Kryss eller ikke?", [
        ["fortegn", { t: "#" }, "Hør nøye. Fiss er bitte litt lysere enn F."]], { type: "gehor", toner: ["D4", "E4", "F#4", "G4", "A4"], lengde: 3, runder: 5 }),
      L("k6-maane", "Hele I måneskinnet", [
        ["note", { n: ["A4", "G4", "F#4", "E4", "D4:4"], toneart: 1 }, "I midten går sangen ned til lav D. Pust før du begynner på den delen."]], sang("maane2")),
      L("k6-betlehem", "Et barn er født i Betlehem", [
        ["bytte", { a: "D4", b: "G4" }, "Sangen starter med et hopp fra D til G."]], sang("betlehem")),
      L("k6-konge", "Kong Wenceslas", [
        ["hei", { fig: "begge" }, "Denne melodien er over 400 år gammel. Marsj gjennom snøen!"]], sang("konge"))] },

    { t: "Hele C-dur", u: "Skalaen og store sanger", l: [
      L("k7-skala", "C-durskalaen", [
        ["skala", { n: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"] }, "Åtte trinn fra lav C til høy C. Det heter en skala."],
        ["bytte", { a: "B4", b: "C5" }, "Pass på vippen helt på toppen!"]], sang("skala_c")),
      L("k7-trampoline", "Trampolinen", [
        ["skala", { n: ["C4", "E4", "G4", "C5"] }, "Hopp over noen trinn: C, E, G. Det heter en treklang."]], sang("trampoline")),
      L("k7-fugler", "Alle fugler", [
        ["skala", { n: ["C4", "E4", "G4", "C5"] }, "Sangen begynner med trampolinen."]], sang("fugler")),
      L("k7-ro", "Ro, ro, ro din båt", [
        ["hei", { fig: "pip" }, "Båten gynger. Kjenner du to gyng i hver takt?"],
        ["note", { n: ["C5:.5", "C5:.5", "C5:.5", "G4:.5", "G4:.5", "G4:.5"], takt: "6/8" }, "Plask, plask, plask! Tre raske på hvert gyng."]], sang("ro")),
      L("k7-pust", "Åtte sekunder", [
        ["pust", { t: "inn" }, "Fyll magen helt. Slipp ut lufta sakte, som en liten bekk."]], { type: "pust", sek: 8, n: "G4" }),
      L("k7-verden", "Joy to the World", [
        ["skala", { n: ["C5", "B4", "A4", "G4", "F4", "E4", "D4", "C4"] }, "Hele skalaen, men ovenfra og ned! Da blir det en julesang."]], sang("verden")),
      L("k7-kort", "Alle notene i C-dur", [
        ["note", { n: ["C4", "E4", "G4", "B4"] }, "Noen noter bor på strek, andre i rom. Ta deg god tid."]], { type: "kort", toner: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], slag: "begge", runder: 12 }),
      L("k7-onske", "We Wish You a Merry Christmas", [
        ["takt", { t: 3 }, "En engelsk julesang i tretakt. Den første er sterkest."]], sang("onske")),
      L("k7-rytme", "Rytmetoget kjører fort", [
        ["lengde", { d: [1.5, .5, 1, 1] }, "Nå er prikken med. Lang, kort, kort, kort."]], { type: "rytme", m: [1.5, .5, 1, 1, 1, .5, .5, 2, 1.5, .5, 1.5, .5, 1, 1, 2, .5, .5, .5, .5, 1, 1, 1.5, .5, 2], takt: 4, bpm: 92 })] },

    { t: "Høye toner", u: "Den lille månen bak", l: [
      L("k8-e", "Høy E", [
        ["oktav", {}, "Inni fløyta lager lufta bølger. To små bølger gir en høy tone."],
        ["tommel", {}, "Bøy tommelen, så hullet får en liten åpning. Den ser ut som en måne."],
        ["grep", { n: "E5" }, "Som lav E, men med en liten måne bak."],
        ["pust", { t: "suppe" }, "Blås litt friskere, men ikke hardt."]], sang("e_hoy"), { lar: ["E5"] }),
      L("k8-susanna", "Oh! Susanna", [
        ["bytte", { a: "D5", b: "E5" }, "Fra D til høy E: mange fingre ned på likt. Øv på bare dette først."]], sang("susanna")),
      L("k8-arme", "Her kommer dine arme små", [
        ["note", { n: ["D5", "D5", "E5", "E5"], toneart: 1 }, "Midt i sangen er det to høye E-er. Husk månen!"]], sang("arme")),
      L("k8-f", "Høy F", [
        ["grep", { n: "F5" }, s => s === "tysk" ? "Månen bak, og 1, 2, 3 og 4 foran." : "Månen bak, og 1, 2, 3, 4 og 6 foran. Finger 7 er oppe."],
        ["note", { n: ["F5"] }, "Høy F bor på den øverste streken."],
        ["bytte", { a: "E5", b: "F5" }, "Tommelen holder månen helt i ro."]], sang("f_hoy"), { lar: ["F5"] }),
      L("k8-gladejul", "Glade jul", [
        ["hei", { fig: "begge" }, "Spill den mykt og rolig. Den høye F-en er toppen av sangen."]], sang("gladejul")),
      L("k8-g", "Høy G", [
        ["grep", { n: "G5" }, "Som lav G, men med månen bak."],
        ["bytte", { a: "G4", b: "G5" }, "Bare tommelen flytter seg. Hør så høyt den hopper!"],
        ["note", { n: ["G5"] }, "Høy G sitter oppå den øverste streken."]], sang("g_hoy"), { lar: ["G5"] }),
      L("k8-deilig", "Deilig er jorden", [
        ["note", { n: ["C5:2", "F5", "D5", "C5:2", "Bb4", "A4"], toneart: -1 }, "Her er toppen av sangen: høy F. Pust godt før den."]], sang("deilig")),
      L("k8-a", "Høy A", [
        ["grep", { n: "A5" }, "Som lav A, men med månen bak."],
        ["note", { n: ["A5"] }, "Høy A har sin egen strek over de andre."],
        ["styrke", { t: "jevn" }, "Tenk høyt inni hodet før du blåser. Det hjelper!"]], sang("a_hoy"), { lar: ["A5"] }),
      L("k8-jul", "Nå er det jul igjen", [
        ["tempo", {}, "Denne danser vi til! Begynn sakte, så kan du skru opp farten."]], sang("juligjen")),
      L("k8-h", "Raketten: høy H og høyeste C", [
        ["grep", { n: "B5" }, "Høy H: månen bak, og 1, 2, 4 og 5."],
        ["grep", { n: "C6" }, "Høyeste C: månen bak, og 1, 4 og 5."],
        ["bytte", { a: "B5", b: "C6" }, "Fra høy H til høyeste C: løft bare finger 2."]], sang("rakett"), { lar: ["B5", "C6"] }),
      L("k8-tooktaver", "To oktaver!", [
        ["skala", { n: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5", "F5", "G5", "A5", "B5", "C6"] }, "Femten trinn! Fra den laveste C-en til den høyeste."]], sang("tooktaver")),
      L("k8-kort", "De høye notene", [
        ["note", { n: ["D5", "E5", "F5", "G5"] }, "Nå er vi øverst på notearket."]], { type: "kort", toner: ["C5", "D5", "E5", "F5", "G5", "A5", "B5", "C6"], slag: "begge", runder: 12 })] },

    { t: "Musikk med følelser", u: "Mykt, hoppende og levende", l: [
      L("k9-legato", "Aura Lee", [
        ["tunge", { t: "legato" }, "Si «du» bare på den første tonen. La lufta gå videre på de neste."],
        ["pust", { t: "myk" }, "Det heter legato. Tonene glir som på is."]], sang("aura")),
      L("k9-amazing", "Amazing Grace", [
        ["tunge", { t: "legato" }, "De raske tonene henger sammen. Ett «du» på to toner."]], sang("amazing")),
      L("k9-stakkato", "Overraskelsen", [
        ["tunge", { t: "stakkato" }, "Korte, spretne toner heter stakkato. Tenk «dut, dut, dut»."],
        ["ekko", {}, "Haydn gjemte et stort smell i musikken, så de som sov, skulle våkne!"]], sang("haydn")),
      L("k9-styrke", "Sterkt og svakt", [
        ["styrke", { t: "hard" }, "Blåser du hardt, svinger lufta fortere. Da blir tonen for høy og falsk."],
        ["styrke", { t: "svak" }, "Blåser du for svakt, synker tonen."],
        ["ekko", {}, "Lag ekko med litt mer og litt mindre luft. Bare litt!"]], sang("ekko")),
      L("k9-pust", "Ti sekunder", [
        ["styrke", { t: "jevn" }, "Hold tonen helt rett i ti sekunder. Se på pila mens du blåser."]], { type: "pust", sek: 10, n: "A4" }),
      L("k9-vibrato", "Largo med vibrato", [
        ["vibrato", {}, "Si «ho, ho, ho» i magen uten lyd. Da bølger tonen."],
        ["hei", { fig: "damp" }, "Bruk det på de lange tonene. Da synger fløyta."]], sang("largo")),
      L("k9-morgen", "Morgenstemning", [
        ["hei", { fig: "pip" }, "Grieg laget musikk om sola som står opp. Begynn svakt, og la den vokse."]], sang("morgen")),
      L("k9-dovre", "I Dovregubbens hall", [
        ["tunge", { t: "stakkato" }, "Trollene lister seg. Korte toner!"],
        ["tempo", {}, "Så løper de! Prøv å skru opp farten for hver gang."]], sang("dovre"))] },

    { t: "Skalaer og to stemmer", u: "Spill sammen med siden", l: [
      L("k10-gdur", "G-durskalaen", [
        ["grep", { n: "F#5" }, s => s === "tysk" ? "Høy Fiss: månen bak, og 1, 2, 3, 5 og 7." : "Høy Fiss: månen bak, og 1, 2, 3 og 5."],
        ["skala", { n: ["G4", "A4", "B4", "C5", "D5", "E5", "F#5", "G5"] }, "G-dur begynner på G og har ett kryss: Fiss."]], sang("gdur"), { lar: ["F#5"] }),
      L("k10-fdur", "F-durskalaen", [
        ["skala", { n: ["F4", "G4", "A4", "Bb4", "C5", "D5", "E5", "F5"] }, "F-dur begynner på F og har én b: tonen B."]], sang("fdur")),
      L("k10-hall", "Deck the Halls", [
        ["note", { n: ["A4:.5", "B4:.5", "C5", "D5:.5", "E5:.5", "F5"], toneart: -1 }, "Her står det et tegn som opphever b-en. Da spiller du H likevel."]], sang("hall")),
      L("k10-ciss", "Ciss og D-dur", [
        ["grep", { n: "C#5" }, "Høy Ciss: finger 1 og 2. Tommelen er av."],
        ["skala", { n: ["D4", "E4", "F#4", "G4", "A4", "B4", "C#5", "D5"] }, "D-dur har to kryss: Fiss og Ciss."]], sang("ddur"), { lar: ["C#5"] }),
      L("k10-busk", "Rundt en enebærbusk", [
        ["grep", { n: "C#4" }, "Lav Ciss: alle ned, men finger 7 dekker bare det store hullet."]], sang("busk"), { lar: ["C#4"] }),
      L("k10-himmel", "Deilig er den himmel blå", [
        ["skala", { n: ["D4", "E4", "F#4", "G4", "A4"] }, "Sangen går rolig opp de fem første trinnene i D-dur."]], sang("himmel")),
      L("k10-krabbe", "Krabben", [
        ["grep", { n: "Eb4" }, "Ess: som lav D, men finger 6 dekker bare det store hullet."],
        ["grep", { n: "G#4" }, "Giss: tommel, 1, 2, 4 og 5, og finger 6 på bare det store hullet."],
        ["skala", { n: ["C4", "C#4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "G#4", "A4"] }, "Nå tar vi alle de små trinnene. Sidelengs som en krabbe!"]], sang("krabbe"), { lar: ["Eb4", "G#4"] }),
      L("k10-impro", "Finn på selv!", [
        ["impro", { n: ["G4", "A4", "B4", "D5", "E5"] }, "Fem toner som alltid passer sammen. Spill dem i den rekkefølgen du vil!"],
        ["duett", {}, "Siden spiller under. Du finner på. Ingenting er feil!"]], { type: "impro", toner: ["G4", "A4", "B4", "D5", "E5"], akk: ["G", "Em", "C", "D"] }),
      L("k10-duett", "To fugler", [
        ["duett", {}, "Nå er vi to! Du spiller den lyse stemmen. Damp spiller den mørke."]], { type: "duett", s: "to_fugler" }),
      L("k10-bass", "Den dype fuglen", [
        ["duett", {}, "Nå bytter vi. Du spiller den dype, og Pip spiller den lyse."]], { type: "duett", s: "bass" }),
      L("k10-kanon", "Fader Jakob som kanon", [
        ["duett", {}, "I en kanon spiller alle det samme, men de begynner ikke på likt."],
        ["takt", { t: 4 }, "Du begynner. Damp kommer etter to takter. Ikke la deg lure!"]], { type: "duett", s: "jakob", kanon: 1 }),
      L("k10-rokanon", "Ro, ro som kanon", [
        ["duett", {}, "To båter på samme elv. Den andre båten starter litt etter deg."]], { type: "duett", s: "ro", kanon: 1 })] },

    { t: "Konserten", u: "De store stykkene", l: [
      L("k11-menuett", "Menuett i G", [
        ["takt", { t: 3 }, "En fin dans fra et slott. Tre slag i takten."],
        ["note", { n: ["D5", "G4:.5", "A4:.5", "B4:.5", "C5:.5"], takt: "3/4", toneart: 1 }, "Øv på to takter av gangen. Trykk på en note for å begynne der."]], sang("menuett")),
      L("k11-green", "Greensleeves", [
        ["skala", { n: ["E4", "F#4", "G#4", "A4"] }, "Her trenger du Giss, Fiss og F. Se nøye på fortegnene."],
        ["tunge", { t: "legato" }, "Mykt og gyngende, nesten som en vuggesang."]], sang("greensleeves")),
      L("k11-vaaren", "Våren", [
        ["hei", { fig: "pip" }, "Vivaldi skrev musikk om fugler, bekker og torden. Dette er våren!"],
        ["tempo", {}, "De raske tonene øver du på alene. Bruk løkka, og skru farten ned."]], sang("vaaren")),
      L("k11-kanon", "Pachelbels kanon", [
        ["duett", {}, "En av verdens mest kjente kanoner. Damp kommer etter fire takter."],
        ["styrke", { t: "jevn" }, "Lange toner med rolig pust. Lytt til den andre stemmen."]], { type: "duett", s: "kanon", kanon: 1 }),
      L("k11-gleden", "Finalen: Ode til gleden", [
        ["hold", {}, "Stå rett, pust rolig, og smil til dem som hører på."],
        ["duett", {}, "Du spiller melodien. Damp spiller andrestemmen. Dette er en ordentlig konsert!"],
        ["hei", { fig: "begge" }, "Husk å bukke når du er ferdig. Bravo!"]], { type: "duett", s: "gleden" })] }
  ];
  // Leksjoner med ett steg får ett til, som viser hvordan øvingen går.
  const ekstra = ov => ({
    sang: ["hor", { s: ov.s }, "Hør på begynnelsen først. Følg notene med øynene."],
    kort: ["kort", { n: ov.toner }, "Du får se en note eller et grep. Trykk på det som passer sammen."],
    gehor: ["gehor", { n: ov.toner }, "Først spiller Pip. Så er det din tur å spille det samme."],
    rytme: ["takt", { t: ov.takt }, "Tell inni deg hele tiden. Da treffer du bedre."],
    pust: ["styrke", { t: "jevn" }, "Blås like mye hele tiden. Da seiler båten rett fram."],
    duett: ["hor", { s: ov.s }, "Hør på din stemme først. Følg notene med øynene."]
  })[ov.type];
  const alle = [];
  kap.forEach(k => k.l.forEach(l => { if (l.steg.length === 1 && ekstra(l.ov)) l.steg.push(ekstra(l.ov)); }));
  kap.forEach((k, ki) => k.l.forEach((l, li) => { l.ki = ki; l.li = li; l.i = alle.length; alle.push(l); }));
  // Tonene man har lært til og med leksjon i.
  const laert = i => { const s = new Set(); alle.slice(0, i + 1).forEach(l => (l.lar || []).forEach(n => s.add(n))); return [...s]; };
  return { kap, alle, laert };
})();
window.BOK = BOK;
