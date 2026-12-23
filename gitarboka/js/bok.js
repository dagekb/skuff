/* ============================================================
   Gitarboka: kapitlene og leksjonene

   Hver leksjon har en fast id. Endres den, mistes stjernene.
     t    tittelen på flisen
     steg [[tekst, [scene, valg]], …]   animerte forklaringer (se scener.js)
     ov   øvelsen (se ovelser.js), eller en liste med flere
   Teksten er kort og lett, så et barn kan lese den selv. Den leses
   også høyt. Akkorder i ov og scener står med engelske navn («Bm»).
   ============================================================ */
const KAPITLER = [
  { id: "k1", t: "Bli kjent med gitaren", om: "Delene, strengene, hendene og stemmingen.", f: "#ffd23f", dyr: ["rev", "#ff8a3c", null, "gitar"], l: [
    { id: "delene", t: "Delene på gitaren", steg: [
      ["Dette er en gitar. Den har <b>hode</b>, <b>hals</b> og <b>kropp</b>, akkurat som deg!", ["gitar", { del: ["hode", "hals", "kropp"] }]],
      ["<b>Strengene</b> går fra hodet til <b>stolen</b>. Lyden blir stor inni kroppen og kommer ut av <b>lydhullet</b>.", ["gitar", { del: ["strenger", "stol", "lydhull"] }]],
      ["På hodet sitter <b>stemmeskruene</b>. Med dem gjør vi tonen høyere eller lavere.", ["gitar", { del: ["skruer"] }]],
      ["På halsen ligger små metallstriper. De heter <b>båndstaver</b>. Den hvite biten øverst heter <b>salen</b>.", ["gitar", { del: ["baandstav", "sal"] }]]],
      ov: { type: "finn", hva: "del" } },
    { id: "sitte", t: "Sitt godt", steg: [
      ["Sett deg på en stol. Sett <b>begge føttene</b> i gulvet.", ["sitte", { lys: "fot" }]],
      ["Sett gitaren på låret. Halsen peker <b>litt oppover</b>.", ["sitte", { lys: "hals" }]],
      ["Vær rett i <b>ryggen</b>, og senk <b>skuldrene</b>. Pust rolig.", ["sitte", { lys: "skuldre" }]],
      ["Ikke krøk deg over gitaren. La gitaren komme til deg!", ["sitte", { begge: true }]]],
      ov: { type: "quiz", sp: [
        { q: "Hvor skal føttene være?", a: ["I gulvet", "Under stolen", "På bordet"], f: "Ja! Da sitter du støtt.", scene: ["sitte", { lys: "fot" }] },
        { q: "Hvordan skal ryggen være?", a: ["Rett og myk", "Krum", "Stiv som en planke"], f: "Rett og myk. Da blir du ikke sliten." },
        { q: "Hvor peker halsen?", a: ["Litt oppover", "Ned i gulvet", "Rett i taket"], f: "Riktig! Da når hånda lett fram.", scene: ["sitte", { lys: "hals" }] },
        { q: "Du blir vond i fingrene. Hva gjør du?", a: ["Tar en pause", "Trykker enda hardere", "Slutter å spille gitar"], f: "Ja. Det er vanlig å bli litt øm i starten. Fem minutter hver dag er best!" }] } },
    { id: "strengene", t: "De seks strengene", steg: [
      ["Gitaren har <b>seks strenger</b>. Den tykke har den dypeste lyden. Den tynne har den lyseste.", ["strenger", {}]],
      ["Strengene heter <b>E, A, D, G, H, E</b>. Husk elefanten!", ["kort", { l: [["E", "Elefanten"], ["A", "Albert"], ["D", "Danser"], ["G", "Gjerne"], ["H", "Hele"], ["E", "Ettermiddagen"]] }]],
      ["Slik ser du halsen når du selv spiller og titter ned. Den tykke strengen er <b>nærmest deg</b>, nederst på bildet.", ["strenger", { liste: [6, 1], ord: { 6: "tykk, nærmest deg", 1: "tynn, nærmest gulvet" }, runder: 2 }]]],
      ov: { type: "finn", hva: "streng", n: 8 } },
    { id: "nummer", t: "Strengene har nummer", steg: [
      ["Strengene har også nummer. Den <b>tynneste er nummer 1</b>. Den <b>tykkeste er nummer 6</b>.", ["strenger", { liste: [1, 2, 3, 4, 5, 6], ord: { 1: "er streng 1", 2: "er streng 2", 3: "er streng 3", 4: "er streng 4", 5: "er streng 5", 6: "er streng 6" } }]],
      ["To strenger heter E: nummer 1 og nummer 6. Vi sier <b>lys E</b> og <b>dyp E</b>.", ["strenger", { liste: [1, 6], ord: { 1: "lys E, streng 1", 6: "dyp E, streng 6" }, runder: 2 }]]],
      ov: { type: "quiz", sp: [
        { q: "Hvilket nummer har den tynneste strengen?", a: ["1", "6", "3"], f: "Riktig! Tynnest er nummer 1." },
        { q: "Hva heter streng 6?", a: ["Dyp E", "Lys E", "G"], f: "Ja! Den tykkeste er dyp E.", scene: ["strenger", { liste: [6], ord: { 6: "" }, runder: 1 }] },
        { q: "Hva heter streng 2?", a: ["H", "A", "D"], f: "H er streng 2." , hint: "Tell fra den tynneste: E, H, G, D, A, E." },
        { q: "Hva heter streng 5?", a: ["A", "G", "H"], f: "A er nest tykkest." , hint: "Elefanten Albert …" },
        { q: "Hvilken streng heter G?", a: ["Streng 3", "Streng 5", "Streng 1"], f: "Ja! G er nummer 3." },
        { q: "Hør! Er strengen dyp eller lys?", a: ["Dyp", "Lys"], fast: true, lyd: [["E2", 0]], f: "Det var dyp E." }] } },
    { id: "plekter", t: "Hold plekteret", steg: [
      ["Et <b>plekter</b> er en liten plate som slår på strengene. Legg det på siden av pekefingeren.", ["plekter", { steg: 1 }]],
      ["Legg <b>tommelen</b> oppå. Bare tuppen skal stikke ut.", ["plekter", { steg: 2 }]],
      ["Hold <b>løst</b>, som om du holder en liten fugl. Da blir lyden myk.", ["plekter", { steg: 3 }]],
      ["Dra plekteret over alle strengene. Her ser du gitaren <b>forfra</b>, så ned er ned.", ["nedopp", { liste: ["ned"], navn: "Em" }]]],
      ov: { type: "dra", l: ["ned", "ned", "ned", "ned", "ned", "ned"] } },
    { id: "stemme", t: "Stem gitaren", steg: [
      ["En gitar blir litt <b>sur</b> av seg selv. Derfor stemmer vi den <b>hver gang</b> vi skal spille.", ["sitte", { pynt: "hodetelefon" }]],
      ["<b>Stram</b> skruen, og tonen går <b>opp</b>. <b>Slakk</b> skruen, og tonen går <b>ned</b>.", ["skrue", {}]],
      ["Vri bare <b>litt</b> om gangen, og spill på strengen hele tiden. Vet du ikke veien? Hør om tonen går opp eller ned.", ["skrue", { retning: "stram" }]],
      ["I <b>verktøykassa</b> ligger et stemmeapparat som hører på gitaren din. Nåla skal stå rett opp.", ["kort", { l: [["1", "Slå på mikrofonen"], ["2", "Spill én streng"], ["3", "Vri til nåla blir grønn"]] }]]],
      ov: { type: "stem" } },
    { id: "fingrene", t: "Fingrene har nummer", steg: [
      ["Fingrene på halsen har nummer. <b>1</b> er pekefingeren, <b>2</b> langfingeren, <b>3</b> ringfingeren og <b>4</b> lillefingeren.", ["hand", { lys: ["1", "2", "3", "4"] }]],
      ["Tommelen har ikke nummer. Den hviler <b>bak på halsen</b>.", ["hand", { lys: ["t"] }]],
      ["Stå på <b>fingertuppen</b>. Lag en rund finger, som en liten bro.", ["bue", {}]]],
      ov: { type: "finn", hva: "finger" } },
    { id: "baandene", t: "Båndene", steg: [
      ["Rommene mellom båndstavene heter <b>bånd</b>. Bånd 1 er nærmest hodet.", ["hals", { hand: false, vis: false, merk: [[3, 1, "ro", "1"], [3, 2, "ro", "2"], [3, 3, "ro", "3"], [3, 4, "ro", "4"]], tekst: "Bånd 1, 2, 3 og 4" }]],
      ["Trykk ned en streng i et bånd, og tonen blir <b>lysere</b>. Jo nærmere kroppen, jo lysere.", ["hals", { toner: [[1, 0, 0], [1, 1, 1], [1, 2, 2], [1, 3, 3]], fart: 1200 }]],
      ["Trykk <b>tett ved båndstaven</b>. Da trenger du nesten ikke krefter.", ["feilrett", {}]]],
      ov: { type: "finn", hva: "sted", steder: [[1, 1], [1, 3], [2, 1], [3, 2], [6, 3], [5, 2], [4, 2], [2, 3]] } }] },

  { id: "k2", t: "Løse strenger og takt", om: "Tell, slå og les dine første toner.", f: "#6cd0ff", dyr: ["bjorn", "#b07a4a", "#e8c49a", "hodetelefon"], l: [
    { id: "takt-fire", t: "Tell til fire", steg: [
      ["All musikk har en <b>puls</b>, som et hjerte. Vi teller den: <b>1, 2, 3, 4</b>.", ["lengder", { l: [1, 1, 1, 1], tekst: "Én tone på hvert tall." }]],
      ["Tramp med foten mens du teller. Da holder du <b>takten</b>.", ["figur", { pynt: "hatt" }]],
      ["Slå når klossen treffer streken. Ikke for tidlig, ikke for sent!", ["lengder", { l: [1, 1, 1, 1, 1, 1, 1, 1], bpm: 90 }]]],
      ov: { type: "rytme", m: [1, 1, 1, 1], bpm: 76, runder: 4 } },
    { id: "tykke", t: "Elefanten går", steg: [
      ["De to tykkeste strengene er <b>E</b> og <b>A</b>. De høres ut som en elefant som går.", ["strenger", { liste: [6, 6, 5, 5], ord: { 6: "streng 6", 5: "streng 5" }, runder: 2, fart: 800 }]],
      ["En <b>løs</b> streng spiller vi uten å trykke noe sted. Tallet i taben er da <b>0</b>.", ["noter", { id: "elefant", antall: 9 }]]],
      ov: { type: "melodi", sang: "elefant" } },
    { id: "tynne", t: "Regndråper", steg: [
      ["De tre tynneste strengene er <b>E</b>, <b>H</b> og <b>G</b>. De høres ut som regn.", ["strenger", { liste: [1, 2, 3], ord: { 1: "streng 1", 2: "streng 2", 3: "streng 3" }, runder: 2 }]],
      ["La plekteret stoppe mot <b>neste streng</b> hver gang. Da treffer du bare én.", ["noter", { id: "regndraaper", antall: 7 }]]],
      ov: { type: "melodi", sang: "regndraaper" } },
    { id: "tab", t: "Slik leser du tab", steg: [
      ["<b>Tab</b> er gitarens eget kart. Hver linje er en streng. Den <b>øverste linjen er den tynneste</b> strengen.", ["tab", { toner: [[1, 0, 0], [2, 0, 0], [3, 0, 0], [6, 0, 0]] }]],
      ["Tallet sier hvilket <b>bånd</b> du skal trykke i. <b>0</b> betyr løs streng.", ["tab", {}]],
      ["Les fra venstre mot høyre, som i en bok. Tall <b>oppå hverandre</b> spilles samtidig.", ["noter", { noter: "E4 G4 C4 E3+G3+C4:2", tab: true, tekst: "Sist kommer tre toner på en gang." }]]],
      ov: { type: "finn", hva: "tab", steder: [[1, 0], [1, 3], [2, 1], [6, 0], [5, 3], [3, 2], [6, 3], [2, 3]] } },
    { id: "lengder", t: "Lange og korte toner", steg: [
      ["Noen toner er <b>lange</b>. Noen er <b>korte</b>. Notene viser hvor lenge de varer.", ["lengder", { l: [4, 2, 2, 1, 1, 1, 1] }]],
      ["En <b>helnote</b> varer fire slag. En <b>halvnote</b> varer to. En <b>fjerdedel</b> varer ett.", ["noter", { noter: "E4:4 E4:2 E4:2 E4 E4 E4 E4", tab: false, navn: false, tekst: "Hel, halve og fjerdedeler" }]]],
      ov: { type: "rytme", m: [1, 1, 2, 2, 1, 1, 4], bpm: 80, runder: 2 } },
    { id: "klokkene", t: "Noter på linjer", steg: [
      ["Noter er prikker på <b>fem linjer</b>. Høyt oppe er lyst. Langt nede er dypt.", ["noter", { noter: "E3 G3 B3 E4 G4:2 E4:2", tab: false }]],
      ["Under notene ser du <b>taben</b> til de samme tonene. Du kan lese det du liker best.", ["noter", { id: "klokker", antall: 8 }]]],
      ov: { type: "melodi", sang: "klokker" } },
    { id: "pause", t: "Stopp og gå", steg: [
      ["Musikk har også <b>stillhet</b>. Det heter <b>pause</b>. Du teller videre inni hodet.", ["lengder", { l: [1, -1, 1, -1, 1, 1, 1, -1] }]],
      ["Legg hånda lett på strengene, så blir det <b>helt stille</b>.", ["noter", { id: "stopp-gaa", antall: 8 }]]],
      ov: { type: "melodi", sang: "stopp-gaa" } },
    { id: "og", t: "Og-slagene", steg: [
      ["Vi kan dele et slag i <b>to like deler</b>. Da teller vi <b>1 og 2 og 3 og 4 og</b>.", ["lengder", { l: [.5, .5, .5, .5, 1, 1] }]],
      ["De korte tonene heter <b>åttedeler</b>. To åttedeler er like lange som én fjerdedel.", ["noter", { noter: "E4 E4 E4:.5 E4:.5 E4", tab: false, navn: false }]]],
      ov: { type: "rytme", m: [1, 1, .5, .5, 1, 1, .5, .5, .5, .5, 1], bpm: 72, runder: 2 } }] },

  { id: "k3", t: "De første melodiene", om: "Fingrene på halsen, og ekte sanger.", f: "#7fe08a", dyr: ["katt", "#ffb347", null, "solbriller"], l: [
    { id: "pekefinger", t: "Hei, pekefinger!", steg: [
      ["Sett <b>pekefingeren</b> på streng 1, i bånd 1. Nå får du tonen <b>F</b>.", ["hals", { toner: [[1, 0, 0], [1, 1, 1]], runder: 2 }]],
      ["Trykk tett ved båndstaven, med tuppen av fingeren.", ["feilrett", {}]],
      ["Hører du surring? Flytt fingeren litt <b>nærmere staven</b>.", ["bue", {}]]],
      ov: { type: "melodi", sang: "forste-finger" } },
    { id: "trappa", t: "Opp trappa", steg: [
      ["På streng 1 bor <b>E, F og G</b>. Løs, bånd 1 og bånd 3.", ["hals", { toner: [[1, 0, 0], [1, 1, 1], [1, 3, 3]], runder: 2 }]],
      ["Én finger til hvert bånd: <b>finger 1 i bånd 1</b> og <b>finger 3 i bånd 3</b>.", ["hand", { lys: ["1", "3"] }]]],
      ov: { type: "melodi", sang: "trappa" } },
    { id: "fuglen", t: "Fuglen på tråden", steg: [
      ["På streng 2 bor <b>H, C og D</b>. Det er de samme fingrene, bare på neste streng.", ["hals", { toner: [[2, 0, 0], [2, 1, 1], [2, 3, 3]], runder: 2 }]],
      ["La fingeren <b>ligge</b> til du skal spille neste tone. Da henger tonene sammen.", ["noter", { id: "fuglen", antall: 6 }]]],
      ov: { type: "melodi", sang: "fuglen" } },
    { id: "varme-boller", t: "Varme boller", steg: [
      ["Din første sang! Den har bare <b>tre toner</b>: E, D og C.", ["hals", { toner: [[1, 0, 0], [2, 3, 3], [2, 1, 1]], runder: 2, fart: 900 }]],
      ["Hør hvordan den går. Følg den gule markøren.", ["noter", { id: "varme-boller" }]]],
      ov: { type: "melodi", sang: "varme-boller" } },
    { id: "lille-lam", t: "Lille lam", steg: [
      ["Samme toner som i Varme boller, og så en <b>G</b> på toppen.", ["hals", { toner: [[2, 1, 1], [2, 3, 3], [1, 0, 0], [1, 3, 3]], runder: 2, fart: 900 }]],
      ["Øv på én linje om gangen. Når den sitter, tar du neste.", ["noter", { id: "lille-lam", antall: 13 }]]],
      ov: { type: "melodi", sang: "lille-lam" } },
    { id: "ode", t: "Ode til gleden", steg: [
      ["Beethoven laget denne for 200 år siden. Da kunne han nesten <b>ikke høre</b>!", ["noter", { id: "ode", antall: 15 }]],
      ["Se etter tonen med <b>prikk</b>. Prikken gjør tonen halvannen gang så lang.", ["lengder", { l: [1.5, .5, 2], tekst: "Lang, kort, lang" }]]],
      ov: { type: "melodi", sang: "ode" } },
    { id: "lille-hans", t: "Lille Hans", steg: [
      ["Nå <b>hopper</b> vi mellom tonene. Se på neste tone mens du spiller denne.", ["noter", { id: "lille-hans", antall: 12 }]]],
      ov: { type: "melodi", sang: "lille-hans" } },
    { id: "lisa", t: "Lisa gikk til skolen", steg: [
      ["Streng 3 er <b>G</b>. I bånd 2 ligger <b>A</b>. Den tar du med <b>langfingeren</b>.", ["hals", { toner: [[3, 0, 0], [3, 2, 2], [2, 0, 0], [2, 1, 1], [2, 3, 3], [1, 0, 0]], fart: 900 }]],
      ["Seks toner går som en trapp oppover. Kjenner du sangen?", ["noter", { id: "lisa", antall: 11 }]]],
      ov: { type: "melodi", sang: "lisa" } },
    { id: "stjerne", t: "Stjerne liten", steg: [
      ["Denne sangen kan du nok fra før! Den er lett å synge mens du spiller.", ["noter", { id: "stjerne", antall: 14 }]],
      ["Slutten er <b>helt lik</b> starten. Da har du bare to deler å lære.", ["kort", { l: [["A", "Stjerne liten, stjerne klar"], ["B", "Høyt på himmelbuen blå"], ["A", "Stjerne liten, en gang til"]] }]]],
      ov: { type: "melodi", sang: "stjerne" } },
    { id: "fader-jakob", t: "Fader Jakob", steg: [
      ["Alt i denne sangen kommer <b>to ganger</b>. Kan dere være to, kan den ene starte litt senere!", ["noter", { id: "fader-jakob", antall: 14 }]],
      ["Midt i sangen kommer raske åttedeler. Øv dem <b>sakte</b> først.", ["lengder", { l: [.5, .5, .5, .5, 1, 1], tekst: "1 og 2 og 3, 4" }]]],
      ov: { type: "melodi", sang: "fader-jakob" } },
    { id: "bjornen", t: "Bjørnen i kjelleren", steg: [
      ["Nå skal vi ned i kjelleren, til de <b>tykke</b> strengene. Her må du trykke litt mer.", ["hals", { toner: [[6, 0, 0], [6, 1, 1], [6, 3, 3], [5, 0, 0], [5, 2, 2], [5, 3, 3]], fart: 850 }]],
      ["Rund håndleddet litt fram, så når fingrene helt over.", ["bue", { bare: "rett" }]]],
      ov: { type: "melodi", sang: "bjornen" } },
    { id: "jingle", t: "Jingle Bells", steg: [
      ["En juleklassiker fra 1857. Den starter med <b>tre like toner</b>.", ["noter", { id: "jingle", antall: 11 }]],
      ["Slå på <b>Løkke</b> når du spiller med, og øv på det som er vanskelig.", ["kort", { l: [["1", "Velg to takter"], ["2", "Spill dem sakte, mange ganger"], ["3", "Skru opp farten litt og litt"]] }]]],
      ov: { type: "melodi", sang: "jingle" } }] },

  { id: "k4", t: "De første akkordene", om: "Mange toner på en gang, med små grep.", f: "#ff9ac2", dyr: ["panda", "#ffffff", null, "gitar"], l: [
    { id: "forste-akkord", t: "Din første akkord", steg: [
      ["En <b>akkord</b> er flere toner som klinger <b>samtidig</b>. Et <b>grep</b> er måten du holder fingrene på.", ["grep", { navn: "Em", slutt: "Dette er <b class='stor'>Em</b>" }]],
      ["Em trenger bare <b>to fingre</b>. Sett dem ned, og slå på alle strengene.", ["nedopp", { liste: ["ned"], navn: "Em" }]]],
      ov: { type: "grep", grep: ["Em"] } },
    { id: "diagram", t: "Akkordtegningen", steg: [
      ["Dette er et kart over halsen, som om gitaren <b>står</b> foran deg. Strekene nedover er <b>strengene</b>. Den tykke er til venstre.", ["diagram", { navn: "Em", lys: "strenger", tekst: "E · A · D · G · H · E" }]],
      ["Strekene på tvers er <b>båndstavene</b>. Den tykke streken øverst er <b>salen</b>.", ["diagram", { navn: "Em", lys: "baand", tekst: "Bånd 1 er øverst." }]],
      ["Prikkene viser <b>hvor</b> fingrene skal stå. Tallet sier <b>hvilken</b> finger.", ["diagram", { navn: "C", lys: "prikker", tekst: "Finger 1, 2 og 3" }]],
      ["<b>O</b> betyr løs streng. <b>X</b> betyr at strengen ikke skal klinge.", ["diagram", { navn: "D7", lys: "ox", tekst: "X = ikke spill. O = løs." }]]],
      ov: { type: "quiz", sp: [
        { q: "Hvor mange fingre trenger du her?", a: ["2", "3", "4"], fast: true, r: 0, scene: ["diagram", { navn: "Em", lys: "prikker" }], f: "To fingre. Det er Em!" },
        { q: "Hva betyr X over en streng?", a: ["Ikke spill den", "Spill den to ganger", "Trykk hardt"], scene: ["diagram", { navn: "D7", lys: "ox" }], f: "Riktig. Den strengen skal være stille." },
        { q: "Hva betyr O over en streng?", a: ["Løs streng", "Ikke spill den", "Bruk tommelen"], scene: ["diagram", { navn: "C", lys: "ox" }], f: "Ja! Den klinger uten finger." },
        { q: "Hvilken finger er i bånd 1 her?", a: ["Pekefingeren (1)", "Langfingeren (2)", "Ringfingeren (3)"], fast: true, scene: ["diagram", { navn: "C", lys: "prikker" }], f: "Pekefingeren er nummer 1." },
        { q: "Hvilken streng er til venstre på tegningen?", a: ["Den tykkeste", "Den tynneste"], scene: ["diagram", { navn: "Em", lys: "strenger" }], f: "Ja, dyp E er til venstre." }] } },
    { id: "klinger", t: "Klinger alle?", steg: [
      ["Er en streng <b>stum</b>? Da ligger kanskje en finger borti den.", ["bue", {}]],
      ["Sett <b>tommelen</b> bak på halsen, og stå høyt på fingertuppene.", ["bue", { bare: "rett" }]],
      ["Spill <b>én streng om gangen</b>, og hør etter. Rett på én finger om gangen.", ["grep", { navn: "Em", enOgEn: true, slutt: "Alle klinger!" }]]],
      ov: { type: "grep", grep: ["Em"], enOgEn: true } },
    { id: "lille-c", t: "Lille C", steg: [
      ["Små hender trenger små grep. <b>Lille C</b> har bare <b>én finger</b>.", ["grep", { navn: "C/lett", slutt: "Dette er <b class='stor'>lille C</b>" }]],
      ["Slå bare på de <b>tre tynneste</b> strengene. Det er en ekte C, bare mindre.", ["diagram", { navn: "C/lett", lys: "ox", tekst: "De tykke strengene hviler." }]]],
      ov: { type: "grep", grep: ["C/lett"] } },
    { id: "lille-g", t: "Lille G og lille G7", steg: [
      ["<b>Lille G</b>: ringfingeren på streng 1, bånd 3. Slå på fire strenger.", ["grep", { navn: "G/lett", slutt: "Dette er <b class='stor'>lille G</b>" }]],
      ["<b>Lille G7</b>: pekefingeren på streng 1, bånd 1. Slå på tre strenger.", ["grep", { navn: "G7/lett", slutt: "Dette er <b class='stor'>lille G7</b>" }]]],
      ov: { type: "grep", grep: ["G/lett", "G7/lett", "G/lett", "C/lett", "G7/lett", "C/lett"] } },
    { id: "lille-am", t: "Lille Am", steg: [
      ["<b>Am</b> høres litt trist ut. Den lille <b>m</b>-en betyr <b>moll</b>.", ["grep", { navn: "Am/lett", slutt: "Dette er <b class='stor'>lille Am</b>" }]],
      ["Hør: Først <b>C</b>, så <b>Am</b>. Kjenner du forskjellen?", ["bytte", { fra: "C/lett", til: "Am/lett", anker: [1], tekst: "Pekefingeren kan bli liggende!" }]]],
      ov: { type: "grep", grep: ["Am/lett", "C/lett", "Am/lett", "Em"] } },
    { id: "d-sju", t: "D7, en trekant", steg: [
      ["<b>D7</b> er en liten trekant med tre fingre. Den høres ut som den <b>vil videre</b>.", ["grep", { navn: "D7", slutt: "Dette er <b class='stor'>D7</b>" }]],
      ["Etter D7 vil øret gjerne ha <b>G</b>. Hør!", ["bytte", { fra: "D7", til: "G/lett", tekst: "D7 → G. Ahh, hjemme!" }]]],
      ov: { type: "grep", grep: ["D7", "G/lett", "D7", "G/lett"] } },
    { id: "em-dans", t: "Em-dans", steg: [
      ["Hold <b>Em</b>, og slå <b>én gang på hvert slag</b>: 1, 2, 3, 4.", ["slag", { monster: "fire", navn: "Em" }]],
      ["La hånda svinge fra <b>albuen og håndleddet</b>, som om du rister vann av fingrene.", ["nedopp", { liste: ["ned"], fart: 900 }]]],
      ov: { type: "sang", sang: "runde-em" } },
    { id: "ro-baaten", t: "Ro, ro, ro en båt", steg: [
      ["Denne sangen trenger bare <b>én akkord</b>: G. Syng og slå!", ["grep", { navn: "G/lett" }]],
      ["Den gynger som en båt: <b>1</b>-2-3, <b>4</b>-5-6. Slagene på 1 og 4 er tyngst.", ["slag", { monster: "seks-atte", navn: "G/lett", bpm: 76 }]]],
      ov: { type: "sang", sang: "row", lett: true } }] },

  { id: "k5", t: "Bytte mellom akkorder", om: "Hemmeligheten bak alle sanger.", f: "#ffb35c", dyr: ["mus", "#c9c3dc", null, "lue"], l: [
    { id: "bytte-sakte", t: "Sakte er raskest", steg: [
      ["Å bytte grep er det <b>vanskeligste</b> i starten. Alle strever med det. Det går over!", ["bytte", { fra: "Em", til: "Am", ms: 900, fart: 2600 }]],
      ["<b>1.</b> Løft fingrene bare litt. <b>2.</b> Flytt dem sammen. <b>3.</b> Sett dem ned samtidig.", ["kort", { l: [["1", "Løft litt"], ["2", "Flytt sammen"], ["3", "Land samtidig"]] }]]],
      ov: { type: "grep", grep: ["Em", "Am", "Em", "Am"] } },
    { id: "anker", t: "Ankerfingeren", steg: [
      ["Noen fingre kan <b>bli liggende</b> når du bytter. De er som et anker.", ["bytte", { fra: "C", til: "Am", anker: [1, 2], tekst: "Finger 1 og 2 blir. Bare finger 3 flytter seg." }]],
      ["Nå prøver du store <b>C</b> og store <b>Am</b>. Er det for langt? Bruk de små grepene i akkordboka.", ["grep", { navn: "C" }]]],
      ov: { type: "grep", grep: ["Am", "C", "Am", "C"] } },
    { id: "luftbytte", t: "Bytt i lufta", steg: [
      ["Du kan øve <b>uten lyd</b>. Ta grepet, slipp det, og ta det igjen. Fingrene husker veien.", ["bytte", { fra: "Em", til: "C/lett", ms: 420, fart: 1500 }]],
      ["Prøv i 30 sekunder. Trykk på knappen hver gang grepet sitter.", ["kort", { l: [["30", "sekunder"], ["Em", "så lille C"], ["★", "slå din egen rekord"]] }]]],
      ov: { type: "bytte", par: ["Em", "C/lett"], sek: 30, maal: [4, 9] } },
    { id: "to-akkorder", t: "London Bridge", steg: [
      ["Mange sanger har bare <b>to akkorder</b>. Her er det lille C og lille G7.", ["bytte", { fra: "C/lett", til: "G7/lett", tekst: "Pekefingeren flytter seg én streng." }]],
      ["Se på akkorden som står som <b>neste</b>, og gjør deg klar i god tid.", ["slag", { monster: "fire", navn: "C/lett", bpm: 80 }]]],
      ov: { type: "sang", sang: "london", lett: true } },
    { id: "ett-minutt", t: "Ett minutt", steg: [
      ["Slik øver mange gitarister: Bytt fram og tilbake i <b>ett minutt</b>, og tell byttene.", ["bytte", { fra: "Em", til: "Am", fart: 1300, ms: 380 }]],
      ["Gjør det <b>hver dag</b>, og skriv opp rekorden. Da ser du at du blir bedre!", ["kort", { l: [["10", "bytter: god start"], ["30", "bytter: klar for sanger"], ["60", "bytter: racer!"]] }]]],
      ov: { type: "bytte", par: ["Em", "Am"], sek: 60, maal: [8, 20] } },
    { id: "tre-bytter", t: "Tre akkorder på rad", steg: [
      ["Nå blir det tre akkorder: <b>G</b>, <b>C</b> og <b>D7</b>. Med dem kan du spille hundrevis av sanger.", ["familie", { rot: "G", lys: [0, 3, 4], rekke: [0, 3, 4, 0], tekst: "De passer sammen. I kapittel 11 lærer du hvorfor." }]],
      ["Klarer du ikke bytte i tide? Slå på <b>løse strenger</b> mens du flytter. Takten er viktigst!", ["slag", { monster: "fire", navn: "G/lett" }]]],
      ov: { type: "sang", akk: "G G C C G G D7 D7 G C D7 G", lett: true, tempo: 76 } },
    { id: "bytte-midt", t: "Bytt midt i takten", steg: [
      ["Av og til kommer <b>to akkorder i samme takt</b>. Da får hver av dem to slag.", ["lengder", { l: [2, 2, 2, 2], tekst: "To slag på hver" }]],
      ["Bytt på <b>3</b>. Tenk på neste grep allerede på 2.", ["bytte", { fra: "Am/lett", til: "C/lett", anker: [1], fart: 1400, ms: 380 }]]],
      ov: { type: "sang", akk: "Em Em Am:2 C:2 Em Am:2 C:2 Em:2 Am:2 G:2 D7:2 Em", lett: true, tempo: 72 } }] },

  { id: "k6", t: "Slagmønstre", om: "Hånda som får folk til å danse.", f: "#b79bff", dyr: ["frosk", "#4fcf7a", null, "solbriller"], l: [
    { id: "ned-opp", t: "Ned og opp", steg: [
      ["Etter et slag <b>ned</b> må hånda <b>opp</b> igjen. Slå på strengene på veien opp også!", ["nedopp", {}]],
      ["Ned på tallene, opp på «og»: <b>1 og 2 og 3 og 4 og</b>.", ["slag", { monster: "aattedeler", bpm: 66 }]],
      ["På vei opp treffer du bare de <b>tynneste</b> strengene. Det er helt riktig.", ["nedopp", { liste: ["opp"] }]]],
      ov: [{ type: "dra", l: ["ned", "opp", "ned", "opp", "ned", "opp", "ned", "opp"] }, { type: "sang", akk: "Em Em Am Am Em Em", monster: "aattedeler", tempo: 66 }] },
    { id: "ned-ned-opp", t: "Ned, ned-opp", steg: [
      ["<b>Ned</b>, <b>ned-opp</b>, <b>ned</b>, <b>ned-opp</b>. Si det høyt før du spiller!", ["slag", { monster: "ned-ned-opp" }]],
      ["Hånda går <b>hele tiden</b>, som en pendel. På «og» etter 1 går den opp uten å treffe.", ["slag", { monster: "ned-ned-opp", bpm: 56, tekst: "Se på hånda: den stopper aldri." }]]],
      ov: { type: "sang", akk: "G G C C D7 D7 G G", monster: "ned-ned-opp", tempo: 76 } },
    { id: "leirbaal", t: "Leirbålet", steg: [
      ["Dette er det mest brukte mønsteret i verden: <b>ned, ned-opp, opp, ned-opp</b>.", ["slag", { monster: "leirbaal", bpm: 60 }]],
      ["På <b>3</b> går hånda ned uten å treffe. Det er trikset! La hånda gå likevel.", ["slag", { monster: "leirbaal", bpm: 50, tekst: "Den grå pila er et luftslag." }]]],
      ov: [{ type: "sang", akk: "Em Em Em Em", monster: "leirbaal", tempo: 66 }, { type: "sang", sang: "leirbaal" }] },
    { id: "vals", t: "Vals", steg: [
      ["I en <b>vals</b> teller vi til <b>tre</b>. Slaget på 1 er tungt. De to andre er lette.", ["slag", { monster: "vals", navn: "G", bpm: 90 }]],
      ["Den dype strengen på 1 heter <b>basstonen</b>. Så kommer de lyse strengene.", ["lengder", { l: [1, 1, 1, 1, 1, 1], takt: 3, tekst: "1, 2, 3, 1, 2, 3" }]]],
      ov: { type: "sang", akk: "G G C C D7 D7 G G", takt: "3/4", monster: "vals", tempo: 84 } },
    { id: "bass-slag", t: "Bass og slag", steg: [
      ["Spill én dyp streng, så resten: <b>bom, tsjikk, bom, tsjikk</b>. Som et tog!", ["slag", { monster: "bass", navn: "G", bpm: 84 }]]],
      ov: { type: "sang", akk: "G G C G D7 D7 G G", monster: "bass", tempo: 88 } },
    { id: "ballade", t: "Rolig ballade", steg: [
      ["Rolige sanger trenger <b>luft</b>. La det første slaget klinge lenge.", ["slag", { monster: "ballade", navn: "Am", bpm: 60 }]]],
      ov: { type: "sang", akk: "Am Am C C Em Em Am Am", monster: "ballade", tempo: 66 } },
    { id: "palmdemp", t: "Dempet motor", steg: [
      ["Legg <b>siden av hånda</b> lett på strengene, helt inntil stolen. Lyden blir kort og tett, som en motor.", ["nedopp", { demp: true, liste: ["ned"], navn: "E5", fart: 800 }]],
      ["For langt fra stolen blir det helt dødt. For nær blir det ikke dempet. <b>Let</b> til du finner stedet.", ["slag", { monster: "demp", navn: "E5" }]]],
      ov: { type: "sang", akk: "E5 E5 A5 A5 E5 E5", monster: "demp", tempo: 92 } },
    { id: "tsjakk", t: "Tsjakk!", steg: [
      ["På 2 og 4 <b>slipper</b> du trykket på strengene, og slår likevel. Da sier det <b>tsjakk</b>, som en tromme.", ["slag", { monster: "tsjakk", navn: "Am", bpm: 80 }]],
      ["Ikke løft fingrene helt av. Bare <b>hvil</b> dem på strengene.", ["hvile", { navn: "Am" }]]],
      ov: { type: "sang", akk: "Am Am Em Em Am Am", monster: "tsjakk", tempo: 84 } }] },

  { id: "k7", t: "Sanger med tre akkorder", om: "Syng og spill for andre.", f: "#ff8f7a", dyr: ["love", "#ffc23a", "#d9781e", "hatt"], l: [
    { id: "bonden", t: "Bonden og dyrene", steg: [
      ["Først det viktigste: <b>Hold takten</b>, også når noe blir feil. Ingen merker et lite feilslag!", ["figur", { pynt: "hatt" }]],
      ["Denne sangen har G, C og D7. Teksten står under akkordene.", ["bytte", { fra: "G/lett", til: "C/lett", tekst: "Lille G og lille C" }]]],
      ov: { type: "sang", sang: "bonden", lett: true } },
    { id: "noa", t: "Gubben Noa", steg: [
      ["Bare C og G7. Sangen har <b>tre deler</b>, og den første og siste er like.", ["bytte", { fra: "C", til: "G7", tekst: "Store grep. De små går også fint." }]]],
      ov: { type: "sang", sang: "noa", lett: true } },
    { id: "bursdag", t: "Bursdagssangen", steg: [
      ["Denne får du bruk for <b>hvert år</b>! Den er en vals, så tell til tre.", ["slag", { monster: "vals", navn: "G", bpm: 90 }]],
      ["Sangen starter <b>før</b> eneren. Det heter <b>opptakt</b>. Begynn å slå på det første tunge ordet.", ["noter", { id: "bursdag", antall: 6 }]]],
      ov: { type: "sang", sang: "bursdag" } },
    { id: "saints", t: "When the Saints", steg: [
      ["En glad sang fra New Orleans. Her bruker vi <b>ned, ned-opp</b>.", ["slag", { monster: "ned-ned-opp", navn: "G", bpm: 90 }]],
      ["Her kommer <b>G7</b> rett før C. Den gir litt ekstra fart.", ["bytte", { fra: "G7", til: "C" }]]],
      ov: { type: "sang", sang: "saints" } },
    { id: "amazing", t: "Amazing Grace", steg: [
      ["Langsomt og fint. La hver akkord <b>klinge ut</b> før du bytter.", ["slag", { monster: "vals", navn: "G", bpm: 72 }]]],
      ov: { type: "sang", sang: "amazing" } },
    { id: "glade-jul", t: "Glade jul", steg: [
      ["Denne ble spilt på <b>gitar</b> første gang, julaften 1818! Den gynger i seks.", ["slag", { monster: "seks-atte", navn: "C", bpm: 60 }]],
      ["Her trenger du <b>F</b>. Bruk <b>lille F</b>: pekefingeren trykker to strenger.", ["grep", { navn: "F/lett", slutt: "Dette er <b class='stor'>lille F</b>" }]]],
      ov: { type: "sang", sang: "glade-jul", lett: true } },
    { id: "egen-sang", t: "Lag din egen sang", steg: [
      ["Nå er <b>du</b> komponist! Velg fire akkorder, og finn et slagmønster du liker.", ["familie", { rot: "G", lys: [0, 1, 3, 4, 5], rekke: [0, 5, 3, 4, 0], tekst: "Disse passer godt sammen." }]],
      ["Et godt triks: <b>Start og slutt</b> med samme akkord. Så synger du det du vil oppå.", ["kort", { l: [["G", "hjemme"], ["Em", "litt trist"], ["C", "ut på tur"], ["D7", "snart hjemme"]] }]]],
      ov: { type: "lag" } }] },

  { id: "k8", t: "Store grep og kapo", om: "Alle strengene, full lyd.", f: "#5fd8c4", dyr: ["ugle", "#9b7653", null, "krone"], l: [
    { id: "store-e", t: "E, Em, A og Am", steg: [
      ["<b>E</b> og <b>Em</b> skiller bare <b>én finger</b>. Løft pekefingeren, og glad blir trist.", ["bytte", { fra: "E", til: "Em", tekst: "Dur og moll er naboer." }]],
      ["<b>Am</b> er samme form som E, bare flyttet én streng ned mot gulvet.", ["bytte", { fra: "E", til: "Am" }]]],
      ov: { type: "grep", grep: ["Em", "E", "Am", "A"] } },
    { id: "store-d", t: "D og Dm", steg: [
      ["<b>D</b> er en trekant på de tynne strengene. Start på <b>streng 4</b>, den er løs.", ["grep", { navn: "D" }]],
      ["<b>Dm</b> er den vemodige søsteren til D.", ["grep", { navn: "Dm" }]]],
      ov: { type: "grep", grep: ["D", "Dm", "D", "Dm"] } },
    { id: "store-c", t: "Store C", steg: [
      ["Nå blir lille C stor. Finger <b>3, 2 og 1</b> står som en trapp.", ["grep", { navn: "C", enOgEn: true }]],
      ["Streng 6 skal <b>ikke</b> klinge. Tuppen av ringfingeren kan ta lett borti den, så blir den stum.", ["diagram", { navn: "C", lys: "ox", tekst: "X på den tykkeste strengen" }]]],
      ov: { type: "grep", grep: ["C"], enOgEn: true } },
    { id: "store-g", t: "Store G", steg: [
      ["<b>G</b> bruker alle seks strengene. Hør så stor den er!", ["grep", { navn: "G", enOgEn: true }]],
      ["Strekk fingrene rolig. Får du det ikke til i dag, prøver du igjen i morgen.", ["bue", { bare: "rett" }]]],
      ov: { type: "grep", grep: ["G", "C", "G", "D"] } },
    { id: "sjuere", t: "Akkorder med 7", steg: [
      ["Et <b>7-tall</b> gir spenning. Akkorden vil videre. Hør <b>H7</b> gå til Em.", ["bytte", { fra: "B7", til: "Em" }]],
      ["<b>A7</b> og <b>E7</b> har bare to fingre. De er gode å hvile på.", ["bytte", { fra: "A7", til: "E7" }]]],
      ov: { type: "grep", grep: ["A7", "D7", "E7", "B7"] } },
    { id: "minutt-gd", t: "Ett minutt: G og D", steg: [
      ["G og D er venner i mange sanger. Her er <b>ringfingeren</b> veiviseren: Sett den ned først.", ["bytte", { fra: "G", til: "D", fart: 1700 }]]],
      ov: { type: "bytte", par: ["G", "D"], sek: 60, maal: [10, 25] } },
    { id: "sommerferie", t: "Sommerferie", steg: [
      ["<b>D, A og G</b> er en ny familie. Her er tonen D <b>hjemme</b>.", ["familie", { rot: "D", lys: [0, 3, 4], rekke: [0, 4, 3, 0] }]]],
      ov: { type: "sang", sang: "sommer" } },
    { id: "nattoget", t: "Nattoget", steg: [
      ["Fem store grep og leirbålmønsteret. Dette låter som en <b>ekte låt</b>!", ["slag", { monster: "leirbaal", navn: "Em", bpm: 70 }]]],
      ov: { type: "sang", sang: "nattog" } },
    { id: "kapo", t: "Hva er en kapo?", steg: [
      ["En <b>kapo</b> er en klype du setter over alle strengene. Den blir som en ny sal.", ["kapo", { b: 2 }]],
      ["Da kan du bruke <b>de samme grepene</b>, men alt blir lysere. Fint når sangen er for dyp å synge.", ["flytt", { akk: ["G", "C", "D"], steg: 2, tekst: "Kapo i bånd 2: du griper G, men det klinger A." }]]],
      ov: { type: "quiz", sp: [
        { q: "Hva gjør en kapo?", a: ["Gjør alle strengene lysere", "Gjør gitaren høyere i volum", "Stemmer gitaren"], f: "Ja! Hvert bånd gjør alt en halv tone lysere.", scene: ["kapo", { b: 3 }] },
        { q: "Hvor setter du den?", a: ["Rett bak en båndstav", "Midt på lydhullet", "På stemmeskruene"], f: "Tett ved staven, akkurat som en finger." },
        { q: "Du griper G med kapo i bånd 2. Hva klinger det?", a: ["A", "G", "F"], hint: "To bånd opp fra G: Giss, så …", f: "Riktig! G + to halvtoner = A." },
        { q: "Sangen er for dyp å synge. Hva gjør du?", a: ["Setter på kapo", "Slakker strengene", "Synger ikke"], f: "Ja. Prøv kapo i bånd 2, 3 eller 4." }] } },
    { id: "kapo-sang", t: "O jul med din glede", steg: [
      ["Nå spiller vi med <b>kapo i bånd 2</b>. Grepene er de samme som før. Har du ikke kapo, går det fint uten.", ["kapo", { b: 2, navn: "C" }]]],
      ov: { type: "sang", sang: "ojul", kapo: 2 } }] },

  { id: "k9", t: "Fingerspill", om: "Legg bort plekteret, og la fingrene danse.", f: "#8fc7ff", dyr: ["kanin", "#ffffff", null, "blomst"], l: [
    { id: "pima", t: "p, i, m og a", steg: [
      ["Fingrene som plukker har bokstaver: <b>p</b> er tommelen, <b>i</b> pekefingeren, <b>m</b> langfingeren og <b>a</b> ringfingeren.", ["hand", { sett: "pima", lys: ["p", "i", "m", "a"] }]],
      ["Bokstavene er spanske: <b>pulgar, índice, medio, anular</b>. Spanske gitarister har brukt dem lenge.", ["kort", { l: [["p", "pulgar"], ["i", "índice"], ["m", "medio"], ["a", "anular"]] }]],
      ["Tommelen tar de <b>tykke</b> strengene. De andre har hver sin tynne streng: i på G, m på H og a på E.", ["plukk", { id: "arp-em", antall: 4, fart: 900 }]]],
      ov: { type: "finn", hva: "pima" } },
    { id: "bolger", t: "Bølger på stranda", steg: [
      ["Når vi spiller tonene i en akkord <b>én og én</b>, heter det <b>arpeggio</b>.", ["plukk", { id: "arp-em", antall: 4, fart: 620 }]],
      ["Hold grepet hele tiden, og la tonene <b>flyte</b> inn i hverandre.", ["noter", { id: "arp-em", antall: 8, tekst: "p, i, m, a" }]]],
      ov: { type: "melodi", sang: "arp-em" } },
    { id: "karusellen", t: "Karusellen", steg: [
      ["Nå går fingrene opp og <b>ned igjen</b>: p, i, m, a, m, i.", ["plukk", { id: "arp-pimami", antall: 6 }]],
      ["Seks toner går rundt og rundt, som en karusell. Ta det sakte og <b>helt jevnt</b>.", ["lengder", { l: [.5, .5, .5, .5, .5, .5], takt: 3, tekst: "p i m a m i" }]]],
      ov: { type: "melodi", sang: "arp-pimami" } },
    { id: "to-og-to", t: "To og to", steg: [
      ["Tommelen spiller først. Så <b>klemmer</b> i, m og a tre strenger på en gang.", ["plukk", { id: "arp-klem", antall: 3, fart: 700 }]],
      ["Det er en vals: <b>bom</b>, klem, klem.", ["noter", { id: "arp-klem", antall: 6 }]]],
      ov: { type: "melodi", sang: "arp-klem" } },
    { id: "regn", t: "Regn på ruta", steg: [
      ["Åtte toner i hver takt: <b>p i m a m i m i</b>. Hør så fint det regner!", ["plukk", { id: "arp-regn", antall: 8, fart: 420 }]]],
      ov: { type: "melodi", sang: "arp-regn" } },
    { id: "tommelen", t: "Tommelen på tur", steg: [
      ["Nå <b>vandrer</b> tommelen mellom to tykke strenger, mens fingrene plukker oppå.", ["plukk", { id: "arp-tommel", antall: 8, fart: 520 }]],
      ["Øv tommelen <b>alene</b> først. Den skal gå som en klokke.", ["kort", { l: [["1", "Bare tommelen"], ["2", "Bare fingrene"], ["3", "Sammen, veldig sakte"]] }]]],
      ov: { type: "melodi", sang: "arp-tommel" } },
    { id: "aura", t: "Aura Lee", steg: [
      ["En gammel kjærlighetssang fra 1861. Spill melodien med <b>i og m</b> annenhver gang.", ["noter", { id: "aura", antall: 14 }]]],
      ov: { type: "melodi", sang: "aura" } },
    { id: "greensleeves", t: "Greensleeves", steg: [
      ["Mer enn <b>400 år</b> gammel, fra England. Den er i moll og gynger i seks.", ["noter", { id: "greensleeves", antall: 14 }]],
      ["Se opp for <b>♯</b>. Det betyr at tonen er en halv tone høyere.", ["hals", { toner: [[1, 0, 0], [1, 1, 1], [1, 2, 2]], fart: 1200 }]]],
      ov: { type: "melodi", sang: "greensleeves" } }] },

  { id: "k10", t: "Skalaer, blues og riff", om: "Sett deg inn i rockebilen.", f: "#ffd84d", dyr: ["rev", "#ff8a3c", null, "elgitar"], l: [
    { id: "skala-c", t: "C-durskalaen", steg: [
      ["En <b>skala</b> er en trapp av toner. Denne går fra C til C.", ["trapp", { rot: "C3" }]],
      ["Én finger til hvert bånd. Da slipper hånda å flytte seg.", ["hals", { toner: [[5, 3, 3], [4, 0, 0], [4, 2, 2], [4, 3, 3], [3, 0, 0], [3, 2, 2], [2, 0, 0], [2, 1, 1]], fart: 700 }]]],
      ov: { type: "melodi", sang: "skala-c" } },
    { id: "pent-em", t: "Fem magiske toner", steg: [
      ["<b>Pentatonskalaen</b> har bare <b>fem toner</b>. Alt du spiller med dem, låter bra!", ["trapp", { rot: "E2", trinn: [3, 2, 2, 3, 2], opp: true, tekst: "E, G, A, H og D" }]],
      ["Her er hele boksen i Em. Den er lett, for mange av tonene er løse strenger.", ["hals", { hand: false, vis: false, merk: [[6, 0, "ro"], [6, 3, "ro"], [5, 0, "ro"], [5, 2, "ro"], [4, 0, "ro"], [4, 2, "ro"], [3, 0, "ro"], [3, 2, "ro"], [2, 0, "ro"], [2, 3, "ro"], [1, 0, "ro"], [1, 3, "ro"]], tekst: "To toner på hver streng" }]]],
      ov: { type: "melodi", sang: "pent-em" } },
    { id: "traktorblues", t: "Traktorblues", steg: [
      ["Et <b>riff</b> er en kort bit som gjentas. Hele låta er bygget rundt den.", ["noter", { id: "blues", antall: 8 }]]],
      ov: { type: "melodi", sang: "blues" } },
    { id: "hammer", t: "Hakkespetten", steg: [
      ["<b>Hammer-on</b>: Slå én gang, og hamre en finger ned på strengen. Du får en ny tone gratis!", ["hammer", { s: 1, til: 3 }]],
      ["I noten står det en <b>h</b> under den tonen du hamrer.", ["noter", { id: "hamre", antall: 6 }]]],
      ov: { type: "melodi", sang: "hamre" } },
    { id: "pull", t: "Sklia", steg: [
      ["<b>Pull-off</b> er omvendt: Slå på tonen, og <b>napp</b> fingeren av strengen.", ["hammer", { type: "p", s: 1, til: 3 }]],
      ["I noten står det en <b>p</b>. Dra fingeren litt <b>nedover</b> når du slipper.", ["noter", { id: "trekke", antall: 6 }]]],
      ov: { type: "melodi", sang: "trekke" } },
    { id: "kraftakkord", t: "Kraftakkorder", steg: [
      ["En <b>kraftakkord</b> har bare to ulike toner. Den er verken glad eller trist, bare <b>sterk</b>!", ["grep", { navn: "E5" }]],
      ["Formen kan <b>flyttes</b> dit du vil på halsen. Navnet følger pekefingeren.", ["bytte", { fra: "G5", til: "A5", tekst: "Samme form, nytt sted" }]]],
      ov: { type: "grep", grep: ["E5", "A5", "G5", "D5"] } },
    { id: "boogie", t: "Boogie i A", steg: [
      ["Dette er <b>motoren</b> i all rock: Hold én streng løs, og flytt fingeren mellom bånd 2 og 4.", ["noter", { id: "boogie", antall: 8 }]]],
      ov: { type: "melodi", sang: "boogie" } },
    { id: "bluesrunde", t: "Tolv takter blues", steg: [
      ["Blues går i ring på <b>tolv takter</b>, med tre akkorder: E7, A7 og H7.", ["kort", { l: [["4", "takter hjemme på E7"], ["2 + 2", "takter A7 og E7"], ["4", "H7, A7, E7, H7"]] }]],
      ["Kan du runden, kan du spille med <b>hvem som helst</b> i hele verden.", ["slag", { monster: "aattedeler", navn: "E7", bpm: 84 }]]],
      ov: { type: "sang", sang: "bluesrunde" } },
    { id: "solo", t: "Blå katt på taket", steg: [
      ["En <b>solo</b> er å fortelle noe uten ord. Bruk de fem tonene, og ta gode <b>pauser</b>.", ["noter", { id: "blues-solo", antall: 10 }]],
      ["Etterpå kan du finne på din egen, mens akkordene går. Alle tonene i boksen passer!", ["figur", { pynt: "solbriller" }]]],
      ov: { type: "melodi", sang: "blues-solo" } },
    { id: "dovregubben", t: "Dovregubbens hall", steg: [
      ["Edvard Grieg laget denne om troll! Den lister seg på tå i starten, og blir <b>raskere og raskere</b>.", ["noter", { id: "dovre", antall: 14 }]],
      ["Start på 60 prosent fart. Øk litt for hver gang, akkurat som trollene.", ["kort", { l: [["60 %", "trollene lister seg"], ["80 %", "de går"], ["120 %", "de løper!"]] }]]],
      ov: { type: "melodi", sang: "dovre" } }] },

  { id: "k11", t: "Barré og musikkens hemmeligheter", om: "Hvorfor alt henger sammen.", f: "#ff9f80", dyr: ["love", "#ffc23a", "#d9781e", "krone"], l: [
    { id: "lille-f", t: "Fra lille F til større F", steg: [
      ["<b>Barré</b> betyr at én finger trykker på <b>flere strenger</b>. Vi starter med to.", ["grep", { navn: "F/lett" }]],
      ["Så legger vi til én streng. <b>Vri pekefingeren</b> litt på siden, der den er hard.", ["grep", { navn: "F/lett2" }]]],
      ov: { type: "grep", grep: ["F/lett", "F/lett2", "C", "F/lett2"] } },
    { id: "store-f", t: "Hele F", steg: [
      ["Nå ligger pekefingeren over <b>alle seks</b>. Resten er bare grepet E, flyttet ett bånd.", ["grep", { navn: "F/barre", enOgEn: true }]],
      ["Dette er tungt for <b>alle</b>. La vekten av armen hjelpe, og ikke klem med tommelen. Et par uker, så sitter det.", ["kort", { l: [["1", "Tett ved båndstaven"], ["2", "Litt på siden av fingeren"], ["3", "Armen drar, tommelen hviler"]] }]]],
      ov: { type: "grep", grep: ["F/barre"], enOgEn: true } },
    { id: "hm", t: "Hm", steg: [
      ["<b>Hm</b> er grepet Am, flyttet <b>to bånd</b> opp, med barré i bånd 2.", ["grep", { navn: "Bm" }]],
      ["Øv på den lille varianten først, om hånda er liten.", ["grep", { navn: "Bm/lett" }]]],
      ov: { type: "grep", grep: ["Bm/lett", "Bm", "D", "Bm"] } },
    { id: "flyttbar", t: "Ett grep, tolv akkorder", steg: [
      ["Det beste med barré: Du kan <b>flytte</b> hele grepet. Én form gir tolv akkorder!", ["flyttform", { liste: ["F", "G", "A"] }]],
      ["Navnet bestemmes av tonen på den <b>tykkeste</b> strengen, der pekefingeren er.", ["hals", { hand: false, vis: false, til: 8, merk: [[6, 1, "ro", "F"], [6, 3, "ro", "G"], [6, 5, "ro", "A"], [6, 7, "ro", "H"], [6, 8, "ro", "C"]], tekst: "Tonene på streng 6" }]]],
      ov: [{ type: "finn", hva: "sted", navnTone: true, til: 8, steder: [[6, 1], [6, 3], [6, 5], [6, 7], [6, 8]] }, { type: "grep", grep: ["F/barre", "G/barre", "A/barre"], til: 8 }] },
    { id: "dur-moll", t: "Glad eller trist?", steg: [
      ["En akkord bygges av <b>tre toner</b>. Avstanden mellom dem bestemmer om den er glad eller trist.", ["klosser", {}]],
      ["<b>Dur</b>: 4 små steg, så 3. <b>Moll</b>: 3 små steg, så 4. Bare den midterste flytter seg.", ["bytte", { fra: "E", til: "Em", tekst: "Én finger skiller dem." }]]],
      ov: { type: "quiz", sp: [["C", "dur"], ["Am", "moll"], ["G", "dur"], ["Em", "moll"], ["Dm", "moll"], ["D", "dur"]].map(([a, x]) => ({ q: "Hør! Er akkorden dur eller moll?", a: ["Dur (glad)", "Moll (trist)"], fast: true, r: x === "dur" ? 0 : 1, lyd: { akk: a }, f: "Ja, det var " + (a.endsWith("m") ? a.slice(0, -1) + "-moll" : a + "-dur") + ".", hint: "Hør en gang til. Synk ned i den." })) } },
    { id: "tonetrapp", t: "Tonetrappa", steg: [
      ["Fra ett bånd til det neste er det en <b>halv tone</b>. To bånd er en <b>hel tone</b>.", ["hals", { toner: [[1, 0, 1], [1, 1, 1], [1, 2, 1], [1, 3, 1]], fart: 900, finger: false }]],
      ["Durskalaen har alltid samme trapp: <b>hel, hel, halv, hel, hel, hel, halv</b>.", ["trapp", { rot: "G2", tekst: "1, 1, ½, 1, 1, 1, ½" }]],
      ["Prøv selv på gitaren: G-dur på fire strenger.", ["noter", { id: "skala-g", antall: 8 }]]],
      ov: { type: "melodi", sang: "skala-g" } },
    { id: "familien", t: "Akkordfamilien", steg: [
      ["Bygg en akkord på <b>hvert trinn</b> i skalaen, og du får en hel familie. Den har tre glade og tre triste, og en rar.", ["familie", { rot: "G", lys: [0, 1, 2, 3, 4, 5, 6], rekke: [0, 1, 2, 3, 4, 5, 6, 0] }]],
      ["Trinn <b>1, 4 og 5</b> er de tre sjefene. Derfor passer G, C og D så godt sammen.", ["familie", { rot: "G", lys: [0, 3, 4], rekke: [0, 3, 4, 0] }]],
      ["I C-dur blir det <b>C, F og G</b>. Samme mønster, nytt sted.", ["familie", { rot: "C", lys: [0, 3, 4], rekke: [0, 3, 4, 0] }]]],
      ov: { type: "quiz", sp: [
        { q: "Hvilke tre trinn er sjefene?", a: ["1, 4 og 5", "1, 2 og 3", "2, 4 og 6"], f: "Ja! 1, 4 og 5 er i tusenvis av sanger." },
        { q: "Du spiller i G. Hvilke tre passer best?", a: ["G, C og D", "G, B og Fm", "G, E og Ass"], f: "Riktig. Trinn 1, 4 og 5.", scene: ["familie", { rot: "G", lys: [0, 3, 4] }] },
        { q: "Du spiller i C. Hvilke tre passer best?", a: ["C, F og G", "C, D og E", "C, H og A"], hint: "Tell på skalaen: C, D, E, F, G …", f: "C er 1, F er 4 og G er 5." },
        { q: "Hvilken akkord er den vemodige naboen til C?", a: ["Am", "Fm", "Hm"], f: "Trinn 6 i C-dur er Am. De deler to toner." },
        { q: "Hør! Slutter det hjemme?", a: ["Ja, hjemme", "Nei, det vil videre"], fast: true, r: 0, lyd: { akker: ["G", "C", "D", "G"] }, f: "Ja. G er hjemme." },
        { q: "Hør! Slutter det hjemme?", a: ["Ja, hjemme", "Nei, det vil videre"], fast: true, r: 1, lyd: { akker: ["G", "C", "G", "D7"] }, f: "D7 vil videre til G." }] } },
    { id: "transponer", t: "Flytt en sang", steg: [
      ["Er sangen for lys eller for dyp? <b>Transponer</b> den: Flytt alle akkordene like mange steg.", ["flytt", { akk: ["G", "C", "D"], steg: 5, tekst: "Fra G-dur til C-dur: fem halvtoner opp" }]],
      ["Avstandene mellom akkordene er de <b>samme</b>. Derfor kjenner vi igjen sangen.", ["flytt", { akk: ["C", "Am", "F", "G"], steg: 2, tekst: "Fra C-dur til D-dur: to halvtoner opp" }]]],
      ov: { type: "quiz", sp: [
        { q: "Flytt C to halvtoner opp. Hva får du?", a: ["D", "E", "F"], hint: "C, Ciss, …", f: "Riktig! C, Ciss, D." },
        { q: "Flytt E én halvtone opp. Hva får du?", a: ["F", "Fiss", "D"], f: "Ja! Mellom E og F er det bare en halv tone." },
        { q: "Sangen går G, C, D. Alt skal to halvtoner opp. Hva blir det?", a: ["A, D, E", "A, C, E", "F, H, C"], f: "Akkurat! Hver akkord flyttes like langt.", scene: ["flytt", { akk: ["G", "C", "D"], steg: 2 }] },
        { q: "Am skal to halvtoner opp. Hva får du?", a: ["Hm", "H", "Cm"], hint: "Moll forblir moll.", f: "Ja! A blir H, og moll er fortsatt moll." }] } },
    { id: "havet", t: "Havet om vinteren", steg: [
      ["Her får du bruk for <b>F</b> i en rolig ballade. Bruk lille F om du vil.", ["bytte", { fra: "Am", til: "F/lett2", anker: [], fart: 2100 }]]],
      ov: { type: "sang", sang: "havet", grep: { F: "F/lett2" } } },
    { id: "elise", t: "Til Elise", steg: [
      ["Beethoven igjen! Denne er egentlig for <b>piano</b>, men den er nydelig på gitar.", ["noter", { id: "elise", antall: 17 }]],
      ["Bruk <b>løkke</b> på de tre første taktene. Når de sitter, kan du nesten hele.", ["hals", { toner: [[1, 0, 0], [2, 4, 4], [1, 0, 0], [2, 4, 4], [1, 0, 0], [2, 0, 0], [2, 3, 3], [2, 1, 1], [3, 2, 2]], fart: 520 }]]],
      ov: { type: "melodi", sang: "elise" } },
    { id: "kanon", t: "Pachelbels kanon", steg: [
      ["Den siste leksjonen! Åtte akkorder i ring, laget for over <b>300 år</b> siden. Du finner dem igjen i masse musikk.", ["familie", { rot: "G", lys: [0, 1, 2, 3, 4, 5], rekke: [0, 4, 5, 2, 3, 0, 3, 4], tekst: "1, 5, 6, 3, 4, 1, 4, 5" }]],
      ["Nå kan du akkorder, fingerspill og melodi. <b>Du er gitarist!</b>", ["figur", { pynt: "krone", toner: ["G3", "B3", "D4", "G4", "B4"] }]]],
      ov: [{ type: "melodi", sang: "arp-kanon" }, { type: "sang", sang: "kanon", grep: { Bm: "Bm7" } }] }] }
];
const LEKSJONER = KAPITLER.flatMap((k, i) => k.l.map((l, j) => Object.assign(l, { kap: i, nr: j + 1 }))).map((l, i) => Object.assign(l, { i }));
if (typeof module !== "undefined") module.exports = { KAPITLER, LEKSJONER }; else Object.assign(window, { KAPITLER, LEKSJONER });
